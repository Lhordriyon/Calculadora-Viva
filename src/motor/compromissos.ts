/**
 * O compromisso entre pessoas (I-546, a chave de Joana): `cmp<entrada>`. O que quem joga prometeu a alguém, pelo número
 * da pessoa (`Entidade.pessoa`), com a casa em que foi prometido, a entrada que o fez, o prazo e o trato, que diz como
 * acaba. A promessa segue a pessoa quando ela muda de papel; o papel ("colega") só diz quem está nele hoje. Quem chega
 * na vaga não herda nada.
 *
 * - `troca`: a pessoa fechou a casa por você numa noite; acaba quando você devolve a noite, ou diz que não dá;
 * - `ensino`: você começou a ensinar quem aprende; acaba quando ela fecha sozinha, ou quando você desiste.
 *
 * A autoridade é outra coisa: `eu.tem_a_chave` é da casa, e cai na hora em que se sai dela. Quem sai fica devendo, sem a chave.
 *
 * Quem aprende (`aprendiz`) segue a vida dela: fica na casa, vai para a porta do outro lado, muda de cidade ou morre. O
 * reencontro, anos depois, é o do que aconteceu de verdade (`cenaDoReencontro`).
 */
import { bensDe, compromissosCom, compromissosDe, entradaQueDefiniu, idadeDe, papelDaPessoa, quemFechava } from './campos.ts';
import { defBem } from './bens.ts';
import type { Conteudo } from './conteudo.ts';
import { idLivre } from './contratos.ts';
import { pessoaDoTrabalho } from './familia.ts';
import { definirTexto, ganhar, lancar, novaEntrada, perder, somar } from './livro.ts';
import { chegar, partir } from './pessoas.ts';
import { aleatorio, inteiro } from './rng.ts';
import type { Entidade, EstadoVida, Mudanca } from './tipos.ts';

export type Trato = 'troca' | 'ensino';
export type Fecho = 'feito' | 'recusado' | 'saiu' | 'morreu' | 'vencido';

/** A noite do coral, em minutos (a conta que a cena mostra; um teste confere o texto com ela). */
export const NOITE = { coral: 40, fechar: 25, juntos: 35, entregar: 5, pedir: 5, onibus: 22, taxi: 12 } as const;
export const PRECO_DO_TAXI = 18;
export type Saida = 'taxi' | 'onibus' | 'troca' | 'troca_negada' | 'ensinar';
/** Quantos minutos depois do começo do coral se chega (negativo é antes). */
export function atraso(saida: Saida): number {
  const casa = { taxi: NOITE.fechar, onibus: NOITE.fechar, troca: NOITE.entregar, troca_negada: NOITE.pedir + NOITE.fechar, ensinar: NOITE.juntos }[saida];
  return casa + (saida === 'taxi' ? NOITE.taxi : NOITE.onibus) - NOITE.coral;
}

/** A cena que cobra cada trato, e como se diz o que se deve. */
export const CENA_DO_TRATO: Record<Trato, string> = { troca: 'a_noite_que_voce_deve', ensino: 'a_primeira_noite_sozinha' };
export const CHAVE = 'a_chave_no_bolso';
const REENCONTROS = ['a_ordem_da_casa', 'a_porta_do_outro_lado', 'a_foto_de_uma_porta', 'a_chave_de_volta', 'ninguem_ensinou'] as const;

/** Onde alguém fecha a porta no fim do dia: as profissões com casa, chave e hora de fechar. */
const COM_PORTA: ReadonlySet<string> = new Set(['vendedor', 'garcom', 'cozinheiro', 'cabeleireiro', 'mecanico', 'administrativo', 'caixa', 'costureira', 'eletricista', 'operario', 'professor', 'contador', 'veterinario', 'chef', 'mecanico_de_baterias']);
const CHANCE_DA_CHAVE = 0.25;
/** Quem divide a mesa há menos que isto ainda não fecha a casa sozinho. */
const ANOS_PARA_FECHAR = 2;
/** Os anos em que a cena do trato espera a vez depois do prazo; passando deles, a promessa vence. */
const FOLGA_DO_PRAZO = 3;
/** O ano de quem aprendeu: mudar de porta (mais para quem já fecha sozinho e para quem guarda mágoa, menos para quem gosta de quem ensinou), de cidade, morrer. */
const VIDA_DELA = { concorrente: 0.02, concorrenteSabendo: 0.06, magoa: 20, porMagoa: 1.6, longe: 0.03, morte: 0.006 } as const;

/** A casa em que se trabalha hoje: o ofício e a cidade. */
export const casaDe = (e: EstadoVida): string => {
  const trabalho = e.entidades['eu']!.t['ocupacao'];
  return trabalho ? `${trabalho}@${e.entidades['lugar']?.nome ?? ''}` : '';
};

/** Abre a promessa com a pessoa do papel e marca a cena que a cobra. */
export function abrirCompromisso(e: EstadoVida, reg: Mudanca[], trato: Trato, papel: string, anos: number, origem: number): void {
  const quem = e.entidades[papel];
  if (!quem || quem.vivo === false || quem.pessoa === undefined) return;
  const id = idLivre(e, `cmp${origem}`);
  e.entidades[id] = { id, tipo: 'compromisso', nome: quem.nome, nascimento: e.ano, vivo: true, n: {}, t: {}, q: {} };
  definirTexto(e, reg, id, 'com', String(quem.pessoa));
  definirTexto(e, reg, id, 'casa', casaDe(e));
  definirTexto(e, reg, id, 'trato', trato);
  definirTexto(e, reg, id, 'origem', String(origem));
  somar(e, reg, id, 'prazo', e.ano + anos);
  e.agenda.push({ evento: CENA_DO_TRATO[trato], ano: e.ano + anos, origem, ator: papel });
}

/** Fecha, com o motivo no livro, e sai do estado. */
export function fecharCompromisso(e: EstadoVida, reg: Mudanca[], x: Entidade, fecho: Fecho): void {
  if (x.n['prazo']) somar(e, reg, x.id, 'prazo', -x.n['prazo'], fecho);
  for (const campo of ['com', 'casa', 'trato', 'origem']) definirTexto(e, reg, x.id, campo, '', fecho);
  delete e.entidades[x.id];
}

/** O reencontro que o que aconteceu com ela pede. */
export function cenaDoReencontro(e: EstadoVida): (typeof REENCONTROS)[number] {
  const ela = e.entidades['aprendiz'];
  if (!ela || ela.q['faleceu']) return 'a_chave_de_volta';
  if (!ela.q['sabe_fechar']) return 'ninguem_ensinou';
  return ela.t['destino'] === 'concorrente' ? 'a_porta_do_outro_lado' : ela.t['destino'] === 'longe' ? 'a_foto_de_uma_porta' : 'a_ordem_da_casa';
}

/** O ano dos compromissos: a chave que ficou na casa, a vida de quem aprendeu, a promessa que perdeu a pessoa e a noite do coral. */
export function anoDosCompromissos(e: EstadoVida, c: Conteudo, reg: Mudanca[]): void {
  aChaveEDaCasa(e, reg);
  anoDeQuemAprende(e, reg);
  promessasSemPessoa(e, reg);
  aNoiteDoCoral(e, c, reg);
}

/** Quem sai da casa devolve a chave na hora (carreira.ts › largarEmprego, mudanca.ts); aqui, quem foi demitido ou se aposentou. */
function aChaveEDaCasa(e: EstadoVida, reg: Mudanca[]): void {
  const eu = e.entidades['eu']!;
  if (eu.q['tem_a_chave'] && (!eu.t['ocupacao'] || (eu.n['renda'] ?? 0) <= 0)) perder(e, reg, 'eu', 'tem_a_chave', 'trabalho');
}

function anoDeQuemAprende(e: EstadoVida, reg: Mudanca[]): void {
  const ela = e.entidades['aprendiz'];
  if (!ela) return;
  const reencontro = e.agenda.find((a) => (REENCONTROS as readonly string[]).includes(a.evento));
  // Antes da noite do coral, ela só está ali; depois do reencontro, a vida dela é dela.
  if (!reencontro) {
    if (!e.agenda.some((a) => a.evento === CHAVE) && compromissosCom(e, 'aprendiz').length === 0) partir(e, 'aprendiz', reg);
    return;
  }
  if (ela.vivo !== false) {
    const sorte = aleatorio(e.rng);
    const magoa = (ela.n['magoa'] ?? 0) >= VIDA_DELA.magoa ? VIDA_DELA.porMagoa : 1;
    const outraPorta = (ela.q['sabe_fechar'] ? VIDA_DELA.concorrenteSabendo : VIDA_DELA.concorrente) * magoa * (1.5 - ((ela.n['vinculo'] ?? 40) + (ela.n['confianca'] ?? 60)) / 200);
    if (sorte < VIDA_DELA.morte) {
      // Quem ainda trabalha lá fica sabendo na hora; quem saiu, só quando a chave volta (a entrada fica no livro, calada).
      const h = novaEntrada(e, { tipo: 'npc', causa: 'regra', ref: 'regra:aprendiz_morreu', ator: 'aprendiz', texto: `${ela.nome}, do trabalho, morreu aos ${idadeDe(e, ela)} anos. Ninguém quis tirar o casaco do cabide.`, resumo: `${ela.nome}, do trabalho, morreu` });
      if (!e.entidades['eu']!.q['tem_a_chave']) h.calada = true;
      const seu: Mudanca[] = [];
      ela.vivo = false;
      ela.morte = e.ano;
      ganhar(e, seu, 'aprendiz', 'faleceu', h.id);
      lancar(e, h, seu);
      // Sem ela, o reencontro é com a chave: a família a devolve um ou dois anos depois.
      reencontro.evento = 'a_chave_de_volta';
      reencontro.ano = e.ano + inteiro(e.rng, 1, 2);
      delete reencontro.ator;
      return;
    } else if ((ela.t['destino'] ?? 'casa') === 'casa') {
      const onde = sorte < VIDA_DELA.morte + outraPorta ? 'concorrente' : sorte < VIDA_DELA.morte + outraPorta + VIDA_DELA.longe ? 'longe' : '';
      if (onde) definirTexto(e, reg, 'aprendiz', 'destino', onde, 'trabalho');
    }
  }
  if (ela.vivo !== false && reencontro.ano <= e.ano) reencontro.evento = cenaDoReencontro(e);
}

/** A pessoa que saiu da vida, ou morreu, leva a promessa: sem ela, ninguém a cobra, e a linha diz que ficou por fazer. */
function promessasSemPessoa(e: EstadoVida, reg: Mudanca[]): void {
  for (const x of compromissosDe(e)) {
    const papel = papelDaPessoa(e, x.t['com']);
    const viva = papel !== undefined && e.entidades[papel]!.vivo !== false;
    if (viva && e.ano <= (x.n['prazo'] ?? e.ano) + FOLGA_DO_PRAZO) continue;
    const cena = CENA_DO_TRATO[x.t['trato'] as Trato];
    const origem = Number(x.t['origem']);
    e.agenda = e.agenda.filter((a) => a.evento !== cena || a.origem !== origem);
    if (viva || x.t['trato'] !== 'troca') {
      fecharCompromisso(e, reg, x, viva ? 'vencido' : papel ? 'morreu' : 'saiu');
      continue;
    }
    const h = novaEntrada(e, {
      tipo: 'npc',
      causa: 'regra',
      ref: 'regra:promessa_ficou',
      texto: papel ? `${x.nome} morreu antes de você devolver aquela noite. A conta ficou aberta, e não tem mais a quem pagar.` : `${x.nome} seguiu a vida em outro lugar, e a noite que você devia ficou devendo.`,
      resumo: `ficou devendo uma noite a ${x.nome}`,
    });
    h.causas = [origem];
    const seu: Mudanca[] = [];
    fecharCompromisso(e, seu, x, papel ? 'morreu' : 'saiu');
    somar(e, seu, 'eu', 'felicidade', -1);
    lancar(e, h, seu);
  }
}

/** A noite do coral: uma vez na vida, para quem fecha uma casa, tem a mãe por perto e vai de ônibus. */
function aNoiteDoCoral(e: EstadoVida, c: Conteudo, reg: Mudanca[]): void {
  const eu = e.entidades['eu']!;
  const mae = e.entidades['mae'];
  const colega = e.entidades['colega'];
  if (e.idade < 19 || e.idade > 52 || !COM_PORTA.has(eu.t['carreira'] ?? '') || !colega || colega.vivo === false) return;
  if (e.vistos[CHAVE] || e.agenda.some((a) => a.evento === CHAVE)) return;
  if (!mae || mae.vivo === false || idadeDe(e, mae) > 80 || ['ausente', 'rompido', 'mora_longe', 'doente', 'em_repouso'].some((q) => mae.q[q]) || eu.q['mora_fora']) return;
  if (bensDe(e).some((b) => defBem(c, b.t['item'])?.categoria === 'veiculo')) return;
  if (aleatorio(e.rng) >= CHANCE_DA_CHAVE) return;
  const emprego = entradaQueDefiniu(e, 'eu', 'ocupacao');
  if (!eu.q['tem_a_chave']) ganhar(e, reg, 'eu', 'tem_a_chave', emprego, 'trabalho');
  const chegou = e.ocupacoes?.findLast((o) => o.papel === 'colega')?.desde;
  const anoEmQueChegou = e.historico.find((h) => h.id >= (chegou ?? Infinity))?.ano ?? e.ano;
  if (e.ano - anoEmQueChegou >= ANOS_PARA_FECHAR && !colega.q['sabe_fechar']) ganhar(e, reg, 'colega', 'sabe_fechar', null, 'trabalho');
  if (!e.entidades['aprendiz']) {
    const ela = pessoaDoTrabalho(e, c, 'aprendiz', eu.t['ocupacao'] ?? '');
    ela.nascimento = e.ano - inteiro(e.rng, 18, 21);
    // O corpo dela só conta quando ela passa a ser da sua vida (vira amiga); aqui, nenhuma decisão o lê.
    delete ela.n['saude'];
    chegar(e, 'aprendiz', ela, reg);
  }
  e.agenda.push({ evento: CHAVE, ano: e.ano, origem: emprego, ator: 'colega' });
}

/** A resposta de quem joga à proposta da equipe (I-555), para quem aprendeu a fechar com você, se essa pessoa a trouxe. */
export function responderAEquipe(e: EstadoVida, reg: Mudanca[], como: 'vendeu' | 'preterida' | 'ouvida', origem: number): void {
  if (como === 'vendeu') ganhar(e, reg, 'eu', 'vendeu_a_equipe', origem);
  const papel = quemFechava(e);
  if (!papel) return;
  somar(e, reg, papel, 'vinculo', { vendeu: 12, preterida: -6, ouvida: 2 }[como]);
  if (como === 'vendeu') somar(e, reg, papel, 'confianca', 8);
  if (como === 'preterida') somar(e, reg, papel, 'magoa', 8);
}

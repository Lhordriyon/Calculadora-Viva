/**
 * Gente com planos (I-222). Cada adulto perto de quem joga quer alguma coisa que combina com o jeito dele, com o bolso,
 * com o país e com o que ele acha de quem joga; junta dinheiro, tenta e consegue ou não. Quem joga pode ajudar, e a
 * ajuda pesa. Quem é dono da concorrente também tem plano, e o plano dele é você.
 *
 * E uma ajuda a outra: quem tem dinheiro sobrando e gosta de dar banca o plano de alguém da família, sem perguntar a quem
 * joga. O fim do plano volta: quem conseguiu chama você, quem não conseguiu aparece (as histórias de `57-vontade.json`).
 *
 * Na pessoa: `ft_plano` é o que ela quer, `fr_plano_ano` quando começou, `fr_plano_ajuda` quanto recebeu de quem joga.
 */
import { indiceDeSalarios, patrimonioTotal } from './campos.ts';
import { cenaRecente, inedito } from './inedito.ts';
import type { Conteudo } from './conteudo.ts';
import { contexto } from './contexto.ts';
import { acertarNome } from './frase.ts';
import { faltaNaMao } from './bolso.ts';
import { movimentar } from './economia.ts';
import type { DefPlano } from './esquema.ts';
import { definirNumero, definirTexto, lancar, novaEntrada, perder, somar } from './livro.ts';
import { AJUDA_ENTRE_ELES, ANOS_DO_MESMO_PLANO, ENTRE_VOLTAS_DE_PLANO, VOLTA_DA_RENDA, VOLTA_DO_PLANO, VONTADE_DE_COMECAR } from './regras.ts';
import { convivem } from './relacoes.ts';
import { aleatorio, sortear } from './rng.ts';
import { formatarDinheiro as reais, renderizar } from './texto.ts';
import type { Entidade, Entrada, EstadoVida, Mudanca } from './tipos.ts';

const COM_PLANO = /^(mae|pai|avo|irmao|filho|amigo|amor|ex)\d*$/;
/** O que se consegue mais de uma vez na vida: a saúde, a conta em dia, as pazes, a viagem. */
const DE_NOVO: ReadonlySet<string> = new Set(['corpo', 'poupar', 'perdoar', 'trilha']);
/** As cenas em que alguém volta para contar como acabou o plano dele. */
const VOLTAS_DE_PLANO = ['o_brinde_na_cozinha', 'o_plano_na_mesa_da_cozinha', 'o_convite_de_quem_conseguiu', 'a_volta_de_quem_tentou'];
const papelDe = (id: string): string => id.replace(/\d+$/, '');
const idadeDe = (e: EstadoVida, x: Entidade): number => e.ano - (x.nascimento ?? e.ano);

export const planoDe = (c: Conteudo, x: Entidade): DefPlano | undefined => c.frentes.planos.find((p) => p.id === x.t['ft_plano']);
export const custoDoPlano = (e: EstadoVida, p: DefPlano): number => Math.round(p.custo * indiceDeSalarios(e));
export const terminaEm = (p: DefPlano, x: Entidade): number => (x.n['fr_plano_ano'] ?? 0) + p.anos;

/** Profissão que já pede faculdade: a mãe arquiteta não "passa no vestibular" aos quarenta (I-505). */
const COM_DIPLOMA = /^(médic|advogad|engenheir|juiz|juíz|cirurgi|arquitet|contador|professor|analista de sistemas|farmac|jornalista|dentista|enfermeir|psicólog|veterinári|economista|pesquisador|cientista|promotor|procurador)/;
/** O diploma já veio (a formatura do filho, um trabalho que o plano dá) ou já está marcado para ele. */
const jaTemDiploma = (e: EstadoVida, p: DefPlano, x: Entidade): boolean =>
  Boolean(e.vistos[`filho_formatura#${x.id}`]) ||
  e.agenda.some((a) => a.evento === 'filho_formatura' && a.ator === x.id) ||
  COM_DIPLOMA.test(x.t['ocupacao'] ?? '') ||
  (p.ocupacao ?? []).some((par) => par.includes(x.t['ocupacao'] ?? '') || par.includes(x.t['ft_trabalho'] ?? ''));

/** Os planos que esta pessoa já terminou (o fim do resumo diz qual), do mais novo para o mais velho, lidos do livro. */
function planosPassados(e: EstadoVida, x: Entidade): Entrada[] {
  return e.historico.filter((h) => h.ator === x.id && h.ano >= (x.nascimento ?? 0) && (h.ref === 'regra:plano_deu' || h.ref === 'regra:plano_nao')).reverse();
}

/** O que quem reina ainda pode querer: o corpo, a música, a viagem, o perdão. */
const DE_QUEM_REINA: ReadonlySet<string> = new Set(['corpo', 'musica', 'trilha', 'perdoar']);

/** Quantas entradas da casa é preciso ter para que ninguém da casa precise juntar uma. */
const FORTUNA_DE_CASA = 40;
/** O par e os filhos de quem tem uma fortuna, e a família de berço muito rico, não juntam moeda para a entrada da casa (I-510). */
function temQuemPague(e: EstadoVida, x: Entidade, custo: number): boolean {
  const papel = papelDe(x.id);
  if (papel === 'filho' || papel === 'amor') return patrimonioTotal(e) >= FORTUNA_DE_CASA * custo;
  return (papel === 'mae' || papel === 'pai' || papel === 'irmao' || papel === 'avo') && (e.entidades['eu']!.n['classe_origem'] ?? 0) >= 5;
}

/** A casa que o pai comprou é da mãe também: ela não pede ao banco, quinze anos depois, o financiamento da primeira (I-515). */
function casaDoCasal(e: EstadoVida, x: Entidade): boolean {
  const outro = x.id === 'mae' ? e.entidades['pai'] : x.id === 'pai' ? e.entidades['mae'] : undefined;
  if (!outro || outro.q['ausente'] || x.q['ausente'] || e.entidades['eu']!.q['pais_separados']) return false;
  return outro.t['ft_plano'] === 'casa' || e.historico.some((h) => h.ator === outro.id && h.ref === 'regra:plano_deu' && h.ano >= (outro.nascimento ?? 0) && h.resumo?.endsWith('comprar a casa própria'));
}

/** O quanto um plano serve a esta pessoa agora: o jeito, a idade, o bolso, o emprego do país e a relação com quem joga. */
function vontadeDe(e: EstadoVida, p: DefPlano, x: Entidade, passados: Entrada[]): number {
  if (!p.papeis.includes(papelDe(x.id))) return 0;
  // Quem conseguiu não quer de novo a mesma coisa, e quem não conseguiu leva um tempo para tentar outra vez.
  const antes = passados.find((h) => h.resumo?.endsWith(p.quer));
  if (antes && (e.ano - antes.ano < ANOS_DO_MESMO_PLANO || (antes.ref === 'regra:plano_deu' && !DE_NOVO.has(p.id)))) return 0;
  // Quem está no trono ou manda no Regime não junta para a casa própria nem vai à prefeitura pedir ônibus.
  if ((x.q['monarca'] || x.q['ditador']) && !DE_QUEM_REINA.has(p.id)) return 0;
  const idade = idadeDe(e, x);
  if (idade < p.idade[0] || idade > p.idade[1] || x.t['ft_feito'] === p.id) return 0;
  const n = e.entidades['pais']?.n ?? {};
  // Quem tem de sobra não junta para a casa, nem abre a primeira loja sendo dono de uma rede.
  const sobra = (x.n['dinheiro'] ?? 0) / custoDoPlano(e, p);
  if ((p.id === 'poupar' || p.id === 'casa') && temQuemPague(e, x, custoDoPlano(e, p))) return 0;
  if (p.id === 'poupar' && sobra >= 6) return 0;
  if (p.id === 'casa' && (sobra >= 4 || (x.n['renda'] ?? 0) >= 2 * custoDoPlano(e, p))) return 0;
  if (p.id === 'casa' && casaDoCasal(e, x)) return 0;
  if (p.id === 'oficina' && (x.q['dono_do_negocio'] || /^don[oa] d/.test(x.t['ocupacao'] ?? ''))) return 0;
  // Quem já tem diploma não volta ao primeiro dia de aula, e o filho que ainda vai se formar já está na faculdade dele.
  if (p.id === 'faculdade' && jaTemDiploma(e, p, x)) return 0;
  let v = p.tracos.includes(x.t['traco'] ?? '') ? 3 : 1;
  // Cada pessoa quer a sua coisa: o plano que outra pessoa da roda tem, ou acabou de ter, puxa menos (numa vida lida, sete resolveram cuidar da saúde).
  if (p.id !== 'perdoar') v /= 1 + Object.values(e.entidades).filter((y) => y !== x && y.tipo === 'pessoa' && (y.t['ft_plano'] === p.id || y.t['ft_feito'] === p.id)).length;
  const magoa = x.n['magoa'] ?? 0;
  if (p.id === 'perdoar') return magoa >= 20 ? 4 * v : 0;
  if (p.id === 'mudar') v *= 0.6 + magoa / 30;
  if (p.id === 'musica') v *= 0.5;
  if (p.id === 'corpo') v *= (x.n['saude'] ?? 70) < 55 ? 3 : 0.7;
  if (p.id === 'poupar') v *= (x.n['dinheiro'] ?? 0) < custoDoPlano(e, p) ? 1.8 : 0.2;
  if (p.id === 'faculdade' || p.id === 'oficina') v *= (n['desemprego'] ?? 9) > 11 ? 1.6 : 1;
  if (p.id === 'faculdade') v *= idade < 30 ? 1.8 : 0.7;
  if (p.id === 'bairro') v *= (n['violencia'] ?? 22) > 24 ? 1.7 : 0.8;
  if (p.id === 'politica') v *= (n['aprovacao'] ?? 50) < 40 ? 1.8 : 0.6;
  if (p.id === 'casa') v *= (x.n['dinheiro'] ?? 0) > custoDoPlano(e, p) * 0.3 ? 1.6 : 0.8;
  if (p.ocupacao && x.q['aposentado']) return 0;
  return v;
}

/** Os planos que esta pessoa pode ter agora. */
export function mesaDePlanos(e: EstadoVida, c: Conteudo, x: Entidade): DefPlano[] {
  const passados = planosPassados(e, x);
  return c.frentes.planos.filter((p) => vontadeDe(e, p, x, passados) > 0);
}

/** A chance de dar certo, com o que pesa nela (a tela mostra). */
export function chanceDoPlano(e: EstadoVida, p: DefPlano, x: Entidade): number {
  const custo = custoDoPlano(e, p);
  const bolso = Math.min(1, Math.max(0, x.n['dinheiro'] ?? 0) / custo);
  const ajuda = Math.min(1, (x.n['fr_plano_ajuda'] ?? 0) / custo);
  const crescimento = e.entidades['pais']?.n['crescimento'] ?? 2;
  const v = 0.3 + 0.25 * bolso + 0.25 * ajuda + (p.tracos.includes(x.t['traco'] ?? '') ? 0.12 : 0) + Math.max(-0.1, Math.min(0.1, (crescimento - 1.5) * 0.03)) + ((x.n['saude'] ?? 70) < 40 ? -0.15 : 0);
  return Math.max(0.05, Math.min(0.95, v));
}

/** Quantas vezes o custo do plano a pessoa tem quando dinheiro não é o problema. */
const DINHEIRO_DE_SOBRA = 6;

/** As frases que servem para esta pessoa: a do dinheiro curto não é de quem tem de sobra, e a corrida não é de quem fez 80. */
function queCabem(e: EstadoVida, p: DefPlano, x: Entidade, lista: DefPlano['comeco'] | DefPlano['deu'] | DefPlano['nao']): string[] {
  const sobra = (x.n['dinheiro'] ?? 0) >= DINHEIRO_DE_SOBRA * custoDoPlano(e, p);
  return lista.flatMap((f) => (typeof f === 'string' ? [f] : ('ate' in f ? idadeDe(e, x) <= f.ate : !sobra) ? [f.texto] : []));
}

/** Uma das frases, pelo sorteio da vida. */
const uma = <T>(e: EstadoVida, lista: readonly T[]): T => lista[Math.floor(aleatorio(e.rng) * lista.length)]!;

/** O que a pessoa queria, para quem não leu o começo do plano. */
const QUERIA: readonly { frase: string; marca: string }[] = [
  { frase: '{ator.quem} queria {quer}.', marca: ' queria ' },
  { frase: '{ator.quem} cismou de {quer}.', marca: ' cismou de ' },
  { frase: 'Fazia tempo que {ator.quem} falava em {quer}.', marca: 'Fazia tempo que ' },
  { frase: 'O plano de {ator} era {quer}.', marca: 'O plano de ' },
  { frase: '{ator.quem} passou uns anos tentando {quer}.', marca: ' passou uns anos tentando ' },
  { frase: 'Todo mundo sabia que {ator.quem} sonhava em {quer}.', marca: 'Todo mundo sabia que ' },
  { frase: 'Havia anos que {ator.quem} prometia {quer}.', marca: 'Havia anos que ' },
  { frase: '{ator.quem} tinha jurado {quer}.', marca: ' tinha jurado ' },
  { frase: 'No Natal, {ator.quem} tinha prometido {quer}.', marca: 'No Natal, ' },
  { frase: 'De uns tempos para cá, {ator.quem} só falava em {quer}.', marca: 'De uns tempos para cá, ' },
];

/** O começo da frase que faz mais tempo que não aparece: "Todo mundo sabia que…" abria quatro notícias em cinco anos (I-499). */
function queria(e: EstadoVida): string {
  const lidas = e.historico.filter((h) => !h.calada && (h.ref === 'regra:plano_deu' || h.ref === 'regra:plano_nao')).slice(-QUERIA.length + 3).map((h) => h.texto);
  return uma(e, QUERIA.filter((q) => !lidas.some((x) => x.includes(q.marca)))).frase;
}

/** Depois de "sua ex Helena queria…", a frase seguinte não repete o nome. */
const falandoDeQuem = (frase: string): string =>
  frase.replace(/^\{ator\.quem\} /, '{ator:Ele|Ela} ').replace(/ de \{ator\}(?= |,|\.)/, ' {ator:dele|dela}').replace(/ a \{ator\}(?= |,|\.)/, ' a {ator:ele|ela}');

/** O resumo entra no meio do porquê ("Porque aos 17, seu pai resolveu…"): sem a maiúscula. */
const resume = (e: EstadoVida, modelo: string, papel: string): string => renderizar(modelo, contexto(e, { ator: papel }));
function escreve(e: EstadoVida, modelo: string, papel: string): string {
  return acertarNome(renderizar(modelo, contexto(e, { ator: papel })));
}

export function anoDasAmbicoes(e: EstadoVida, c: Conteudo): void {
  if (e.idade < 14) return;
  let contou = 0;
  for (const x of Object.values(e.entidades)) {
    if (x.tipo !== 'pessoa' || x.vivo === false || x.q['ausente'] || !COM_PLANO.test(x.id) || idadeDe(e, x) < 16) continue;
    const p = planoDe(c, x);
    const reg: Mudanca[] = [];
    if (!p) {
      if (aleatorio(e.rng) > VONTADE_DE_COMECAR) continue;
      const passados = planosPassados(e, x);
      const mesa = c.frentes.planos.map((y) => ({ y, v: vontadeDe(e, y, x, passados) * (0.6 + 0.8 * aleatorio(e.rng)) })).filter((y) => y.v > 0).sort((a, b) => b.v - a.v);
      const novo = mesa[0]?.y;
      if (!novo) continue;
      definirTexto(e, reg, x.id, 'ft_plano', novo.id);
      definirNumero(e, reg, x.id, 'fr_plano_ano', e.ano);
      definirNumero(e, reg, x.id, 'fr_plano_ajuda', 0);
      // Só quem é próximo conta o plano na mesa; do resto, a folha Família mostra.
      const perto = (x.n['vinculo'] ?? 0) >= 72 && contou === 0 && aleatorio(e.rng) < 0.5;
      if (perto) contou++;
      // Quem contou o plano falou com você (quem está tomando coragem para fazer as pazes, ainda não).
      if (perto && novo.id !== 'perdoar' && (x.n['sem_contato'] ?? 0) > 0) definirNumero(e, reg, x.id, 'sem_contato', 0, 'relacao');
      lancar(e, novaEntrada(e, { tipo: 'npc', causa: 'regra', ref: 'regra:plano_comeca', ator: x.id, texto: inedito(e, () => escreve(e, uma(e, queCabem(e, novo, x, novo.comeco)), x.id)), resumo: resume(e, `{ator.quem} resolveu ${novo.quer}`, x.id), ...(perto ? {} : { calada: true as const }) }), reg);
      continue;
    }
    if (e.ano < terminaEm(p, x)) {
      contou += alguemAjuda(e, c, p, x, contou === 0);
      continue;
    }
    const custo = custoDoPlano(e, p);
    const certo = aleatorio(e.rng) < chanceDoPlano(e, p, x);
    const gasto = Math.min(custo, Math.max(0, x.n['dinheiro'] ?? 0)) * (certo ? 1 : 0.6);
    if (gasto >= 1) somar(e, reg, x.id, 'dinheiro', -Math.round(gasto), 'plano', 'mercado');
    const causas = ultimaAjuda(e, x);
    // A ajuda de quem joga; a de outra pessoa da família conta na chance, mas não é sua.
    const ajuda = causas.length;
    if (certo) {
      if (p.ganho > 0) somar(e, reg, x.id, 'dinheiro', Math.round(custo * p.ganho), 'plano', 'mercado');
      // Quem abriu a loja estando sem trabalho deixou de estar: antes, meses depois, lia-se que arrumou emprego "de novo".
      if (p.ocupacao && x.q['desempregado']) {
        perder(e, reg, x.id, 'desempregado', 'plano');
        somar(e, reg, x.id, 'renda', Math.round((x.n['renda'] ?? 0) * VOLTA_DA_RENDA), 'plano');
      }
      if (p.ocupacao) {
        const trabalho = sortear(e.rng, p.ocupacao)[x.genero === 'f' ? 1 : 0];
        // Pai, mãe e irmãos têm emprego que o país atinge (trabalho.ts); o dos outros aparece na folha Família.
        if (/^(mae|pai|irmao)/.test(x.id)) {
          definirTexto(e, reg, x.id, 'ocupacao', trabalho);
          definirTexto(e, reg, x.id, 'setor', p.setor ?? 'servicos');
        } else definirTexto(e, reg, x.id, 'ft_trabalho', trabalho);
      }
      for (const k of ['vinculo', 'saude', 'magoa'] as const) if (p.efeito[k]) somar(e, reg, x.id, k, p.efeito[k]!, 'plano');
      if (p.efeito.violencia) somar(e, reg, 'pais', 'violencia', p.efeito.violencia, 'plano');
      if (ajuda > 0) somar(e, reg, x.id, 'vinculo', 6, 'plano');
      if (p.id === 'perdoar' && x.q['rompido']) perder(e, reg, x.id, 'rompido', 'plano');
    } else somar(e, reg, x.id, 'saude', -2, 'plano');
    definirTexto(e, reg, x.id, 'ft_plano', '');
    definirTexto(e, reg, x.id, 'ft_feito', p.id);
    definirNumero(e, reg, x.id, 'fr_plano_ajuda', 0);
    const lista: readonly string[] = queCabem(e, p, x, certo ? p.deu : p.nao);
    const comeco = e.historico.findLast((h) => h.ref === 'regra:plano_comeca' && h.ator === x.id && h.ano === x.n['fr_plano_ano']);
    // Quem leu o começo do plano vê o porquê embaixo; quem não leu precisa saber o que a pessoa queria.
    const contado = comeco !== undefined && !comeco.calada;
    const desfecho = inedito(e, () => escreve(e, contado ? uma(e, lista) : `${queria(e).replace('{quer}', p.quer)} ${falandoDeQuem(uma(e, lista))}`, x.id));
    // Um desfecho por ano na linha do tempo; o de quem recebeu ajuda sempre aparece.
    const mostra = ajuda > 0 || (contou === 0 && (x.n['vinculo'] ?? 0) >= 50);
    if (mostra) contou++;
    // Quem contou como foi falou com você.
    if (mostra && p.id !== 'perdoar' && (x.n['sem_contato'] ?? 0) > 0) definirNumero(e, reg, x.id, 'sem_contato', 0, 'relacao');
    const fim = novaEntrada(e, {
      tipo: 'npc',
      causa: 'regra',
      ref: certo ? 'regra:plano_deu' : 'regra:plano_nao',
      ator: x.id,
      texto: `${desfecho}${ajuda > 0 ? (certo ? ' A sua ajuda estava em cada pedaço.' : ' A sua ajuda não bastou, mas ninguém esqueceu dela.') : ''}`,
      resumo: resume(e, `{ator.quem} ${certo ? 'conseguiu' : 'tentou e não conseguiu'} ${p.quer}`, x.id),
      ...(causas.length > 0 ? { causas } : contado ? { causas: [comeco.id] } : {}),
      ...(mostra ? {} : { calada: true as const }),
    });
    lancar(e, fim, reg);
    // Quem já se formou não joga o capelo de novo.
    if (certo && p.id === 'faculdade') e.agenda = e.agenda.filter((a) => !(a.evento === 'filho_formatura' && a.ator === x.id));
    // O que aparece na história volta no ano seguinte, com o fim do plano de causa.
    // Quem divide a casa com você não aparece sem avisar nem convida para conhecer a própria cozinha.
    const emCasa = x.id === 'amor' && convivem(e, x.id, x);
    const volta = emCasa ? (certo ? 'o_brinde_na_cozinha' : 'o_plano_na_mesa_da_cozinha') : certo ? 'o_convite_de_quem_conseguiu' : 'a_volta_de_quem_tentou';
    // Nem quem mora na mesma casa (a mãe de quem ainda não saiu) toca a campainha com uma mala.
    const jaEstaEmCasa = volta === 'a_volta_de_quem_tentou' && convivem(e, x.id, x) && x.id !== 'amigo';
    if (mostra && !jaEstaEmCasa && c.porId.has(volta) && !x.q['rompido'] && (x.n['magoa'] ?? 0) < 45 && !e.vistos[`${volta}#${x.id}`] && !e.agenda.some((a) => a.evento === volta) && !cenaRecente(e, VOLTAS_DE_PLANO, ENTRE_VOLTAS_DE_PLANO) && aleatorio(e.rng) < VOLTA_DO_PLANO)
      e.agenda.push({ evento: volta, ano: e.ano + 1, origem: fim.id, ator: x.id });
  }
  aRivalAge(e);
}

/** A última ajuda de quem joga a este plano. */
function ultimaAjuda(e: EstadoVida, x: Entidade): number[] {
  const desde = x.n['fr_plano_ano'] ?? e.ano;
  for (let i = e.historico.length - 1; i >= 0 && e.historico[i]!.ano >= desde; i--) if (e.historico[i]!.ref === 'frente:apoiar' && e.historico[i]!.ator === x.id) return [e.historico[i]!.id];
  return [];
}

/** Quem é da mesma casa que quem: a família de sangue de quem joga, e o par com os filhos. */
const FAMILIA = /^(mae|pai|avo|irmao|filho|amor)\d*$/;
const GOSTA_DE_DAR = ['generoso', 'carinhoso', 'devoto'];

/** Alguém da família banca parte do plano de outro, com o próprio dinheiro. Devolve 1 se a cena apareceu. */
function alguemAjuda(e: EstadoVida, c: Conteudo, p: DefPlano, x: Entidade, cabe: boolean): number {
  if (p.id === 'perdoar' || !FAMILIA.test(x.id) || (x.n['fr_plano_ajuda'] ?? 0) > 0 || aleatorio(e.rng) > AJUDA_ENTRE_ELES) return 0;
  // Quem tem o dinheiro do plano não precisa de vaquinha.
  const falta = Math.min(faltaNoPlano(e, c, x), Math.max(0, custoDoPlano(e, p) - (x.n['dinheiro'] ?? 0)));
  const quem = Object.values(e.entidades)
    .filter((y) => y.tipo === 'pessoa' && y !== x && y.vivo !== false && !y.q['ausente'] && FAMILIA.test(y.id) && (y.id.startsWith('amor') || x.id.startsWith('amor') ? /^(amor|filho)/.test(y.id) && /^(amor|filho)/.test(x.id) : true) && idadeDe(e, y) >= 21 && (y.n['dinheiro'] ?? 0) >= falta * (GOSTA_DE_DAR.includes(y.t['traco'] ?? '') ? 1 : 3))
    .sort((a, b) => (b.n['dinheiro'] ?? 0) - (a.n['dinheiro'] ?? 0))[0];
  const valor = Math.round(falta * 0.6);
  if (!quem || valor < 100) return 0;
  const reg: Mudanca[] = [];
  somar(e, reg, quem.id, 'dinheiro', -valor, 'apoio', x.id);
  somar(e, reg, x.id, 'dinheiro', valor, 'apoio', quem.id);
  somar(e, reg, x.id, 'fr_plano_ajuda', valor);
  const comeco = e.historico.findLast((h) => h.ref === 'regra:plano_comeca' && h.ator === x.id);
  const mostra = cabe && (x.n['vinculo'] ?? 0) >= 50;
  const cenas = [
    `${quem.nome} pôs ${reais(valor)} no plano de ${x.nome} e pediu segredo. Durou até o almoço de domingo.`,
    ...((quem.n['dinheiro'] ?? 0) < 20 * valor ? [`${quem.nome} vendeu o que estava parado e deu ${reais(valor)} para ${x.nome} ${p.quer}. Disse que era empréstimo, rindo.`] : [`${quem.nome} mandou ${reais(valor)} para ${x.nome} ${p.quer} e escreveu "mesada" na mensagem. ${x.nome} não achou graça e aceitou.`]),
    `${x.nome} achou ${reais(valor)} num envelope sem nome. Por fora, só "para o plano". A letra de ${quem.nome} todo mundo conhece.`,
  ];
  lancar(e, novaEntrada(e, { tipo: 'npc', causa: 'regra', ref: 'regra:um_ajuda_o_outro', ator: x.id, texto: inedito(e, () => acertarNome(uma(e, cenas))), resumo: `${quem.nome} ajudou ${x.nome} ${p.quer}`, ...(comeco ? { causas: [comeco.id] } : {}), ...(mostra ? {} : { calada: true as const }) }), reg);
  return mostra ? 1 : 0;
}

/** A última coisa que você fez e que magoou esta pessoa. */
function oQueMagoou(e: EstadoVida, id: string): number[] {
  const h = e.historico.findLast((x) => (x.causa === 'escolha' || x.causa === 'acao') && x.mudancas?.some((m) => m.c === `${id}.magoa` && (m.d ?? 0) > 0));
  return h ? [h.id] : [];
}

/** De quantos em quantos anos a concorrência é notícia. */
const ANOS_ENTRE_AS_DA_RIVAL = 4;

/** Quem recebe o cliente num ponto, quem estoca e carrega, quem vende uma coisa que se pega na mão. */
const DE_PORTA = ['comercio', 'servicos', 'saude', 'educacao', 'cultura'] as const;
const DE_CARGA = ['comercio', 'industria', 'agro', 'transporte', 'construcao'] as const;
const DE_PRODUTO = ['comercio', 'industria', 'agro', 'cultura'] as const;

/** Quem é dono da concorrente olha o que você fez no ano e responde: copia, corteja o seu cliente ou recua. */
function aRivalAge(e: EstadoVida): void {
  const r = e.entidades['rival'];
  const emp = e.entidades['empresa'];
  if (!r || r.vivo === false || !emp || emp.vivo === false || emp.n['concorrente'] === undefined || aleatorio(e.rng) > 0.22) return;
  const reg: Mudanca[] = [];
  const magoa = r.n['magoa'] ?? 0;
  const forte = (emp.n['qualidade'] ?? 50) + (emp.n['marca'] ?? 50) > 2 * (emp.n['concorrente'] ?? 50) + 10;
  let texto: string;
  let resumo: string;
  let causas: number[] = [];
  // A mesma cena só volta depois das outras (I-265): sai a que esta vida ainda não leu.
  // A cena de vitrine é de quem tem vitrine, e a de caminhão, de quem carrega: a transportadora não perdia cliente com a sacola na mão.
  const ramo = emp.t['setor'] ?? '';
  const cena = (...cenas: (string | readonly [readonly string[], string])[]): string => inedito(e, () => uma(e, cenas.flatMap((x) => (typeof x === 'string' ? [x] : x[0].includes(ramo) ? [x[1]] : []))));
  const ela = r.genero === 'f';
  const cauteloso = ['mao_fechada', 'rigido', 'fragil'].includes(r.t['traco'] ?? '');
  if (magoa >= 25) {
    somar(e, reg, 'empresa', 'concorrente', 3, 'rival');
    somar(e, reg, 'empresa', 'marca', -Math.min(2, emp.n['marca'] ?? 0), 'rival');
    texto = cena(
      `${r.nome} contou para os seus clientes uma versão da história em que você é o problema ${ela ? 'dela' : 'dele'}. Alguns acreditaram.`,
      `Um cliente antigo perguntou se era verdade o que ${r.nome} anda dizendo. Não era. Ele já tinha assinado com ${ela ? 'ela' : 'ele'}.`,
      `${r.nome} respondeu às avaliações da sua empresa, uma por uma, com o telefone ${ela ? 'dela' : 'dele'} no fim.`,
      `No almoço do setor, ${r.nome} contou a briga de vocês como piada. Riram. Dois compradores pararam de ligar para você.`,
      `${r.nome} contratou a pessoa que mais sabia dos seus preços. Na primeira semana, todos os dela ficaram um real abaixo.`,
      [DE_CARGA, `Alguém mandou para a imprensa uma foto antiga do seu depósito alagado. A foto era de ${r.nome}, que estava lá naquele dia, ajudando.`],
    );
    resumo = `${r.nome} falou mal da sua empresa`;
    // O que magoou é a causa, e não a última licitação.
    causas = oQueMagoou(e, r.id);
  } else if (forte && cauteloso) {
    somar(e, reg, 'empresa', 'concorrente', -3, 'rival');
    texto = cena(
      `${r.nome} fechou uma filial e culpou o mercado. O mercado, no caso, é você.`,
      [DE_CARGA, `${r.nome} desistiu da entrega no mesmo dia. O aviso na porta diz "por enquanto" há três meses.`],
      [DE_CARGA, `${r.nome} vendeu dois caminhões. Um deles agora trabalha para você, com a marca antiga aparecendo por baixo da tinta.`],
      `${r.nome} tirou a sua empresa da reunião de segunda. Agora só fala da própria casa, que tem goteira.`,
      `${r.nome} aumentou o preço sem alarde. Os clientes ${ela ? 'dela' : 'dele'} notaram antes do fim do dia, e você também.`,
      `${r.nome} apagou o letreiro às seis, uma hora mais cedo. “Economia”, disse ao vizinho, que também já compra de você.`,
      `${r.nome} mandou embora três pessoas numa sexta. Na segunda, as três deixaram currículo na sua portaria.`,
      `${r.nome} devolveu a sala do segundo andar. A placa de “aluga-se” tapou o nome da empresa ${ela ? 'dela' : 'dele'}.`,
    );
    resumo = `${r.nome} recuou diante da sua empresa`;
  } else if (forte) {
    somar(e, reg, 'empresa', 'concorrente', 4, 'rival');
    texto = cena(
      [DE_PRODUTO, `${r.nome} copiou o que você faz melhor: o mesmo prazo, a mesma embalagem, quase o mesmo sorriso. Copiar também é elogio.`],
      [['industria', 'tecnologia'], `${r.nome} comprou o seu produto, desmontou numa mesa e chamou a equipe inteira para olhar. Em seis meses, tinha um igual.`],
      [DE_PRODUTO, `${r.nome} contratou o seu fornecedor de embalagem e pediu "a mesma, noutra cor". A cor é quase a mesma.`],
      `${r.nome} copiou o que você faz melhor: o mesmo prazo, a mesma proposta, quase o mesmo sorriso. Copiar também é elogio.`,
      `${r.nome} pôs no ar uma campanha com a sua frase, trocando duas palavras. Uma delas era melhor que a sua.`,
      `${r.nome} mandou o filho estagiar na sua empresa, com outro sobrenome no crachá. Ele aprendeu bem, e rápido.`,
      [['industria', 'tecnologia', 'comercio'], `O produto novo de ${r.nome} saiu com o mesmo defeito do seu. Era o defeito que os clientes gostavam.`],
      `${r.nome} pintou a fachada da cor da sua. O carteiro já errou duas vezes.`,
      `Na feira do setor, ${r.nome} tirou foto do seu estande com o celular na altura do peito. No ano seguinte, o ${ela ? 'dela' : 'dele'} tinha a mesma planta no mesmo canto.`,
      [DE_PORTA, `${r.nome} contratou quem treinava a sua equipe. Agora os dois lados do balcão dizem “bom dia” do mesmo jeito.`],
      `O manual de atendimento de ${r.nome} vazou na internet. A página doze era a sua, com o seu erro de digitação.`,
    );
    resumo = `${r.nome} copiou a sua empresa`;
  } else {
    somar(e, reg, 'empresa', 'concorrente', 2, 'rival');
    texto = cena(
      [DE_PORTA, `${r.nome} abriu um ponto bem na frente do seu. A vitrine dá para a sua porta, de propósito.`],
      `${r.nome} ligou para os seus vinte maiores clientes na mesma semana. Quatro aceitaram conversar.`,
      [DE_PORTA, `${r.nome} passou a abrir uma hora antes de você. Quem chega cedo agora compra lá.`],
      `${r.nome} ofereceu o primeiro mês de graça a quem saísse da sua empresa. Saiu gente que você conhecia pelo nome.`,
      `${r.nome} patrocinou a festa do bairro, com faixa e som. A sua empresa foi convidada a assistir.`,
      [['comercio', 'industria', 'transporte'], `${r.nome} pôs o entregador para esperar na porta do seu cliente, com o pacote pronto, antes de o cliente pedir.`],
      `${r.nome} pagou à vista um contrato que você ia pagar em três vezes. O fornecedor pediu desculpas, sorrindo.`,
      [DE_PORTA, `${r.nome} ficou com o ponto da esquina, o que você namorava desde o começo. Mandou o café da inauguração para você, em copo de papel.`],
      `${r.nome} decorou o aniversário dos seus melhores clientes. Você descobriu por um deles, que mostrou o bolo.`,
      `${r.nome} contratou o seu melhor vendedor. Ele se despediu de você com um abraço comprido e a lista de telefones na cabeça.`,
      `${r.nome} fechou com a prefeitura o contrato que era seu. Na foto da assinatura, a caneta era da sua empresa.`,
      [['comercio'], `${r.nome} começou a atender no domingo. O seu cliente mais fiel pediu desculpas na segunda, com a sacola ${ela ? 'dela' : 'dele'} na mão.`],
    );
    resumo = `${r.nome} avançou sobre a sua clientela`;
  }
  // A briga corre todo ano; a notícia dela, de tempos em tempos (a de quem está magoado, sempre: tem causa).
  const falada = e.historico.findLast((h) => h.ref === 'regra:rival_age' && !h.calada);
  const calada = magoa < 25 && falada !== undefined && e.ano - falada.ano < ANOS_ENTRE_AS_DA_RIVAL;
  lancar(e, novaEntrada(e, { tipo: 'npc', causa: 'regra', ref: 'regra:rival_age', ator: 'rival', texto, resumo, ...(causas.length > 0 ? { causas } : {}), ...(calada ? { calada: true as const } : {}) }), reg);
}

// ---------------------------------------------------------------- a ajuda de quem joga

/** O que falta para o plano caber no bolso da pessoa. */
export function faltaNoPlano(e: EstadoVida, c: Conteudo, x: Entidade): number {
  const p = planoDe(c, x);
  return p ? Math.max(0, Math.round(custoDoPlano(e, p) - (x.n['fr_plano_ajuda'] ?? 0))) : 0;
}
export function motivoDoApoio(e: EstadoVida, c: Conteudo, quem: string): string | null {
  const x = e.entidades[quem];
  if (!x || x.tipo !== 'pessoa' || x.vivo === false || !planoDe(c, x)) return 'essa pessoa não tem um plano em curso';
  if (e.idade < 16) return 'só a partir dos 16 anos';
  const falta = faltaNoPlano(e, c, x);
  if (falta < 1) return 'você já ajudou com tudo o que o plano custa';
  if ((x.n['magoa'] ?? 0) >= 60) return `${x.nome} não aceita nada de você agora`;
  return faltaNaMao(e, falta);
}
export function apoiar(e: EstadoVida, c: Conteudo, reg: Mudanca[], quem: string): { texto: string; resumo: string } {
  const x = e.entidades[quem]!;
  const p = planoDe(c, x)!;
  const falta = faltaNoPlano(e, c, x);
  movimentar(e, reg, { dinheiro: -falta, contraparte: quem }, 'eu', 'apoio');
  somar(e, reg, quem, 'dinheiro', falta, 'apoio', 'eu');
  somar(e, reg, quem, 'fr_plano_ajuda', falta);
  somar(e, reg, quem, 'vinculo', 5);
  somar(e, reg, quem, 'confianca', 4);
  return { texto: `Você deu ${reais(falta)} para ${x.nome} ${p.quer.replace('com você', 'com você, o que é um jeito estranho de pagar por uma conversa')}. Agora depende ${x.genero === 'f' ? 'dela' : 'dele'}, e de um pouco de sorte.`, resumo: `ajudou ${x.nome} a ${p.quer}` };
}

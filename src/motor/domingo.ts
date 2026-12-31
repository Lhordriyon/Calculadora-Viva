/**
 * O domingo que ninguém vende (I-561): um dia da semana guardado para descansar, jogar, pintar ou ajudar alguém. Quem
 * vem, vem porque quis; vira tradição quando outra pessoa chama. Ninguém paga por ele, e recusar dinheiro não tira
 * nada. Se a última pessoa sai, o combinado acaba com ela, sem culpa.
 */
import { chamaPara, idadeDe } from './campos.ts';
import { FILHOS, IRMAOS } from './constantes.ts';
import type { Conteudo } from './conteudo.ts';
import { decidir } from './decisao.ts';
import { definirTexto, ganhar, lancar, novaEntrada, perder, somar } from './livro.ts';
import { convivem } from './relacoes.ts';
import type { Entidade, EstadoVida, Mudanca } from './tipos.ts';

const GUARDA = 'guarda_o_domingo';
const VEM = 'no_domingo';
const TRADICAO = 'domingo_tradicao';
const FAIXA = 'domingo_com_faixa';
const CENA = { livre: 'o_domingo_livre', oferta: 'o_patrocinio_do_domingo', outro: 'quem_chamou_foi_outro', ultimo: 'o_ultimo_que_vinha' } as const;
/** Quem pode vir, na ordem em que se chama. */
const GENTE = ['amor', ...FILHOS, ...IRMAOS, 'amigo'] as const;
const QUANTOS = 3;
/** O bem que faz por ano: acompanhado, sozinho, e com uma faixa de loja no fundo. */
const BEM = { junto: 0.6, sozinho: 0.3, faixa: 0.3 } as const;
/** Por ano, a chance de quem vem parar de vir: o adolescente mais, com a faixa mais, com mágoa mais. */
const PARAR = { comum: 0.04, adolescente: 0.1, faixa: 0.08, magoa: 0.15 } as const;
/** Por ano: a chance de aparecer alguém querendo pagar, e a de outra pessoa chamar; e depois de quantos anos. */
const OFERTA = { chance: 0.25, anos: 2 } as const;
const OUTRO_CHAMA = { chance: 0.3, anos: 3 } as const;

/** Por ano, com alguém em casa que gosta de você: a chance de um domingo sem nada marcado virar o que alguém quer repetir. */
const PRIMEIRO = { chance: 0.02, de: 24, ate: 74, vinculo: 60 } as const;

const podeVir = (e: EstadoVida, en: Entidade | undefined): en is Entidade =>
  Boolean(en) && en!.vivo !== false && idadeDe(e, en!) >= 5 && !['mora_longe', 'rompido', 'encerrou', 'ausente', 'em_repouso'].some((q) => en!.q[q]);
const quemVem = (e: EstadoVida): string[] => GENTE.filter((id) => e.entidades[id]?.q[VEM]);
const juntar = (nomes: string[]): string => (nomes.length < 2 ? (nomes[0] ?? '') : `${nomes.slice(0, -1).join(', ')} e ${nomes.at(-1)}`);

/** Guardar o domingo: para o que a pessoa da cena chamou, ou só para descansar. Vem quem quer. Devolve quem veio, com nome. */
export function guardarDomingo(e: EstadoVida, c: Conteudo, reg: Mudanca[], como: 'dele' | 'descanso', ator: string | undefined, origem: number): string {
  const chamou = ator ? e.entidades[ator] : undefined;
  definirTexto(e, reg, 'eu', 'domingo', como === 'descanso' || !chamou ? 'descanso' : chamaPara(chamou));
  ganhar(e, reg, 'eu', GUARDA, origem);
  const vieram = [...new Set([...(ator ? [ator] : []), ...GENTE])]
    .filter((id) => podeVir(e, e.entidades[id]) && (id === ator || decidir(e, c, id, 'aceitar').chance >= 0.6))
    .slice(0, QUANTOS);
  for (const id of vieram) ganhar(e, reg, id, VEM, origem);
  return juntar(vieram.map((id) => e.entidades[id]!.nome));
}

/** O combinado acaba: ninguém fica devendo. */
export function fecharDomingo(e: EstadoVida, reg: Mudanca[]): void {
  for (const id of quemVem(e)) perder(e, reg, id, VEM);
  for (const q of [GUARDA, TRADICAO, FAIXA]) perder(e, reg, 'eu', q);
}

/** O primeiro domingo vem de casa: quem mora com você e gosta de você pede para repetir, uma vez na vida (I-561). */
function oPrimeiroDomingo(e: EstadoVida, c: Conteudo, sorte: () => number): void {
  if (e.idade < PRIMEIRO.de || e.idade > PRIMEIRO.ate || !c.porId.has(CENA.livre) || e.agenda.some((a) => a.evento === CENA.livre)) return;
  if (Object.keys(e.vistos).some((k) => k.split('#')[0] === CENA.livre)) return;
  const quem = (['filho', 'amor'] as const).find((id) => podeVir(e, e.entidades[id]) && idadeDe(e, e.entidades[id]!) >= 6 && convivem(e, id, e.entidades[id]!) && (e.entidades[id]!.n['vinculo'] ?? 0) >= PRIMEIRO.vinculo);
  if (quem && sorte() < PRIMEIRO.chance) e.agenda.push({ evento: CENA.livre, ano: e.ano, origem: null, ator: quem });
}

/** O ano do domingo: faz bem, junta quem vem, e cada pessoa pode parar de vir. */
export function anoDoDomingo(e: EstadoVida, c: Conteudo, sorte: () => number): void {
  const eu = e.entidades['eu']!;
  const guarda = eu.q[GUARDA];
  if (!guarda) return oPrimeiroDomingo(e, c, sorte);
  if (guarda.ano >= e.ano) return;
  const h = novaEntrada(e, { tipo: 'regra', causa: 'regra', ref: 'domingo', texto: '', calada: true, ...(guarda.causa !== null ? { causas: [guarda.causa] } : {}) });
  const reg: Mudanca[] = [];
  const vinham = quemVem(e);
  let desistiu: string | undefined;
  for (const id of vinham) {
    const en = e.entidades[id]!;
    const idade = idadeDe(e, en);
    const chance = PARAR.comum + (idade >= 13 && idade < 18 ? PARAR.adolescente : 0) + (eu.q[FAIXA] ? PARAR.faixa : 0) + ((en.n['magoa'] ?? 0) >= 15 ? PARAR.magoa : 0);
    const saiuDaVida = !podeVir(e, en);
    if (!saiuDaVida && sorte() >= chance) {
      somar(e, reg, id, 'vinculo', 1);
      continue;
    }
    perder(e, reg, id, VEM);
    if (!saiuDaVida) desistiu = id;
  }
  const ficaram = quemVem(e);
  const agendar = (evento: string, ator?: string): void => {
    if (c.porId.has(evento) && !e.agenda.some((a) => a.evento === evento)) e.agenda.push({ evento, ano: e.ano, origem: guarda.causa, ...(ator ? { ator } : {}) });
  };
  if (vinham.length > 0 && ficaram.length === 0) {
    // Quem parou de vir avisa, e a cena pergunta o que fazer do dia. Quem morreu ou foi para longe leva o combinado: nada a cobrar.
    if (desistiu) agendar(CENA.ultimo, desistiu);
    else fecharDomingo(e, reg);
  } else {
    somar(e, reg, 'eu', 'felicidade', eu.q[FAIXA] ? BEM.faixa : ficaram.length > 0 ? BEM.junto : BEM.sozinho);
    const anos = e.ano - guarda.ano;
    if (anos >= OUTRO_CHAMA.anos && !eu.q[TRADICAO] && !e.vistos[CENA.outro]) {
      const quem = ficaram.find((id) => idadeDe(e, e.entidades[id]!) >= 10 && (e.entidades[id]!.n['vinculo'] ?? 0) >= 60);
      if (quem && sorte() < OUTRO_CHAMA.chance) agendar(CENA.outro, quem);
    } else if (anos >= OFERTA.anos && !eu.q[FAIXA] && !e.vistos[CENA.oferta] && sorte() < OFERTA.chance) agendar(CENA.oferta);
  }
  if (reg.length > 0) lancar(e, h, reg);
}

/** Quem herda e vinha ao domingo que virou tradição continua com ele: devolve para que o dia é guardado. */
export function domingoQueFica(antiga: EstadoVida, quem: Entidade | undefined): string | undefined {
  const eu = antiga.entidades['eu']!;
  return quem?.q[VEM] && eu.q[GUARDA] && eu.q[TRADICAO] ? eu.t['domingo'] : undefined;
}

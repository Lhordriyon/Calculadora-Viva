/**
 * Doxa, a crença comum: o quanto o país acredita em quem manda e nas regras (`pais.crenca`, de 0 a 100). Não é a fé de
 * ninguém. Anda devagar, no máximo `DOXA.passo` por ano, na direção do que as pessoas veem: a aprovação, os preços, o
 * medo, a pobreza e a escola; a queda de quem joga por escândalo pesa também. Quem está no poder ganha voto num país que
 * acredita; quem vem de fora ganha num país que cansou. Na epidemia, quem não acredita no posto não vai ao posto.
 */
import type { Conteudo } from './conteudo.ts';
import { contexto } from './contexto.ts';
import { povoNaCrenca } from './ethnos.ts';
import { moraFora } from './fora.ts';
import { inedito } from './inedito.ts';
import { definirNumero, lancar, novaEntrada } from './livro.ts';
import { DOXA } from './regras.ts';
import { comRamo, sortear } from './rng.ts';
import { capitalizar, renderizar } from './texto.ts';
import type { Entrada, EstadoVida, Mudanca } from './tipos.ts';

export const crencaDe = (e: EstadoVida): number => 50 + (e.entidades['pais']?.n['crenca'] ?? 0);

/** O que pesa contra a crença (positivo) ou a favor dela (negativo), por assunto. */
function pesosDaCrenca(e: EstadoVida): Record<Motivo, number> {
  const n = e.entidades['pais']?.n ?? {};
  return {
    aprovacao: (50 - (n['aprovacao'] ?? 50)) * 1.1,
    inflacao: ((n['inflacao'] ?? 4) - 4) * 3,
    violencia: ((n['violencia'] ?? 22) - 20) * 1.2,
    pobreza: ((n['pobreza'] ?? 25) - 22) * 0.8,
    escandalo: quedaRecente(e) ? DOXA.escandalo : 0,
  };
}

type Motivo = keyof Conteudo['mundo']['crenca']['cansou'];
const quedaRecente = (e: EstadoVida): Entrada | undefined => e.historico.findLast((h) => (h.ref === 'queda_do_cargo' || h.ref === 'queda_do_trono') && e.ano - h.ano <= DOXA.memoria);

/** Para onde a crença vai, pelo que o país vê hoje. */
export function alvoDaCrenca(e: EstadoVida): number {
  const contra = Object.values(pesosDaCrenca(e)).reduce((a, b) => a + b, 0);
  const alvo = 50 - contra + ((e.entidades['pais']?.n['educacao'] ?? 50) - 55) * 0.4 + povoNaCrenca(e);
  return Math.max(0, Math.min(100, alvo));
}

/**
 * A crença vira notícia quando muda de lado (I-493): o país cansa, volta a acreditar, ou o cansaço passa. Diz o que mais
 * pesou e aponta a causa: a queda de quem joga, ou a posse de quem governa. Antes, ela andava calada, e a cena dela
 * chegava a uma vida em cinquenta.
 */
export function noticiaDaCrenca(e: EstadoVida, c: Conteudo): void {
  if (!e.entidades['pais'] || moraFora(e) || e.idade < 14) return;
  const v = crencaDe(e);
  const ultima = e.historico.findLast((h) => h.ref?.startsWith('crenca:'));
  const antes = ultima?.ref?.slice('crenca:'.length);
  const agora = v < DOXA.cansou ? 'cansou' : v > DOXA.acredita ? 'acredita' : antes === 'cansou' && v >= DOXA.passou ? 'passou' : undefined;
  if (!agora || agora === antes || (ultima && e.ano - ultima.ano < DOXA.entreNoticias)) return;
  const pesos = Object.entries(pesosDaCrenca(e)) as [Motivo, number][];
  const motivo = pesos.sort((a, b) => b[1] - a[1])[0]![0];
  const causa = agora === 'cansou' && motivo === 'escandalo' ? quedaRecente(e) : agora !== 'cansou' || motivo === 'aprovacao' ? e.historico.findLast((h) => h.ref?.startsWith('governo:')) : undefined;
  const textos = agora === 'cansou' ? c.mundo.crenca.cansou[motivo] : c.mundo.crenca[agora];
  const h = novaEntrada(e, {
    tipo: 'mundo',
    causa: 'regra',
    ref: `crenca:${agora}`,
    texto: comRamo(e, `${e.ano}:crenca:texto`, () => inedito(e, () => capitalizar(renderizar(sortear(e.rng, textos), contexto(e))))),
    ...(causa ? { causas: [causa.id] } : {}),
  });
  lancar(e, h, []);
}

export function anoDaCrenca(e: EstadoVida, reg: Mudanca[]): void {
  if (!e.entidades['pais']) return;
  const agora = crencaDe(e);
  const passo = Math.max(-DOXA.passo, Math.min(DOXA.passo, (alvoDaCrenca(e) - agora) * 0.2));
  if (Math.abs(passo) >= 0.05) definirNumero(e, reg, 'pais', 'crenca', Math.round((agora + passo) * 10) / 10, 'crenca');
}

/** O que a crença soma à eleição: a favor de quem já tem cargo, ou de quem vem de fora. */
export const crencaNoVoto = (e: EstadoVida, temCargo: boolean): number => ((crencaDe(e) - 50) / DOXA.noVoto) * (temCargo ? 1 : -1);

export const fraseDaCrenca = (e: EstadoVida): string =>
  crencaDe(e) < DOXA.cansou ? 'O país cansou. Quem vem de fora ganha voto, e pouca gente vai ao posto quando mandam.'
    : crencaDe(e) > DOXA.acredita ? 'O país acredita. Quem está no cargo sai na frente.'
      : 'O país desconfia, como de costume.';

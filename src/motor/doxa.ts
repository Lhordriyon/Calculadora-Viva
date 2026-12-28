/**
 * Doxa, a crença comum: o quanto o país acredita em quem manda e nas regras (`pais.crenca`, de 0 a 100). Não é a fé de
 * ninguém. Anda devagar, no máximo `DOXA.passo` por ano, na direção do que as pessoas veem: a aprovação, os preços, o
 * medo, a pobreza e a escola; a queda de quem joga por escândalo pesa também. Quem está no poder ganha voto num país que
 * acredita; quem vem de fora ganha num país que cansou. Na epidemia, quem não acredita no posto não vai ao posto.
 */
import { povoNaCrenca } from './ethnos.ts';
import { definirNumero } from './livro.ts';
import { DOXA } from './regras.ts';
import type { EstadoVida, Mudanca } from './tipos.ts';

export const crencaDe = (e: EstadoVida): number => 50 + (e.entidades['pais']?.n['crenca'] ?? 0);

/** Para onde a crença vai, pelo que o país vê hoje. */
export function alvoDaCrenca(e: EstadoVida): number {
  const n = e.entidades['pais']?.n ?? {};
  const escandalo = e.historico.some((h) => (h.ref === 'queda_do_cargo' || h.ref === 'queda_do_trono') && e.ano - h.ano <= DOXA.memoria) ? DOXA.escandalo : 0;
  const alvo =
    50 + ((n['aprovacao'] ?? 50) - 50) * 1.1 - ((n['inflacao'] ?? 4) - 4) * 3 - ((n['violencia'] ?? 22) - 20) * 1.2 - ((n['pobreza'] ?? 25) - 22) * 0.8 + ((n['educacao'] ?? 50) - 55) * 0.4 - escandalo + povoNaCrenca(e);
  return Math.max(0, Math.min(100, alvo));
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
  crencaDe(e) < 38 ? 'O país cansou. Quem vem de fora ganha voto, e pouca gente vai ao posto quando mandam.'
    : crencaDe(e) > 62 ? 'O país acredita. Quem está no cargo sai na frente.'
      : 'O país desconfia, como de costume.';

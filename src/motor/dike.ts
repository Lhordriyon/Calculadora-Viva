/**
 * Dike (I-294): todo crime deixa rastro (`eu.rastro`, de 0 a 100), e a chance de ser pego sobe com ele e com os anos.
 * O papel não some: enquanto o crime está quente, o rastro cresce um pouco por ano; depois da prescrição sem crime novo,
 * ele se apaga devagar. Quem é pego recebe a intimação, com o crime que mais pesou de causa.
 */
import type { Conteudo } from './conteudo.ts';
import { somar } from './livro.ts';
import { DIKE } from './regras.ts';
import { aleatorio } from './rng.ts';
import type { Entrada, EstadoVida, Mudanca } from './tipos.ts';

export const INTIMACAO = 'a_intimacao';
/** O aviso antes da intimação: quem já tem rastro para isso percebe que alguém está olhando, uma vez na vida (I-506). */
export const AVISO = 'o_carro_branco_na_esquina';

/** As entradas que deixaram rastro (as decisões, não o ano que passa) desde a última vez que ele foi a zero. */
export function crimesDe(e: EstadoVida): { entrada: Entrada; peso: number }[] {
  const crimes: { entrada: Entrada; peso: number }[] = [];
  let soma = 0;
  for (const h of e.historico) {
    const d = (h.mudancas ?? []).filter((m) => m.c === 'eu.rastro').reduce((s, m) => s + (m.d ?? 0), 0);
    if (d === 0) continue;
    soma += d;
    if (soma <= 0.01) crimes.length = 0;
    else if (d > 0 && h.tipo !== 'regra') crimes.push({ entrada: h, peso: d });
  }
  return crimes;
}

/** Quanto os crimes que ainda têm rastro puseram no bolso de quem joga. */
export const rendeuDosCrimes = (e: EstadoVida): number =>
  crimesDe(e).reduce((s, x) => s + (x.entrada.mudancas ?? []).reduce((t, m) => t + (m.c === 'eu.dinheiro' ? Math.max(0, m.d ?? 0) : 0), 0), 0);

/** A chance de a intimação chegar neste ano. */
export const chanceDeSerPego = (e: EstadoVida): number => Math.min(DIKE.teto, DIKE.porPonto * (e.entidades['eu']?.n['rastro'] ?? 0));

/** A qualidade de quem está preso: enquanto ela dura, só chega o que é de lá dentro (storylets.ts › elegivel). */
export const NA_PRISAO = 'na_prisao';
/** A cena da soltura. */
export const SOLTURA = 'a_porta_abre';
/** Depois de tantos anos, a porta abre mesmo que a agenda tenha perdido a soltura no caminho. */
const PENA_MAIOR = 6;

/** Ninguém fica preso para sempre: se a soltura marcada se perdeu (a fila a adiou até cair), o motor marca outra. */
export function anoDaPena(e: EstadoVida, c: Conteudo): void {
  const pena = e.entidades['eu']!.q[NA_PRISAO];
  if (!pena || !c.porId.has(SOLTURA) || e.agenda.some((a) => a.evento === SOLTURA)) return;
  if (e.ano - pena.ano >= PENA_MAIOR) e.agenda.push({ evento: SOLTURA, ano: e.ano, origem: pena.causa });
}

export function anoDoRastro(e: EstadoVida, c: Conteudo, reg: Mudanca[]): void {
  const rastro = e.entidades['eu']!.n['rastro'] ?? 0;
  if (rastro <= 0) return;
  const crimes = crimesDe(e);
  const ultimo = crimes.at(-1);
  if (!ultimo || e.ano - ultimo.entrada.ano >= DIKE.prescreve) {
    somar(e, reg, 'eu', 'rastro', -Math.min(rastro, DIKE.apaga), 'rastro');
    return;
  }
  if (aleatorio(e.rng) < chanceDeSerPego(e) && c.porId.has(INTIMACAO) && !e.agenda.some((a) => a.evento === INTIMACAO)) {
    const maior = crimes.reduce((a, b) => (b.peso > a.peso ? b : a));
    e.agenda.push({ evento: INTIMACAO, ano: e.ano, origem: maior.entrada.id });
    return;
  }
  if (rastro >= DIKE.rastroDoAviso && e.idade >= 20 && !e.vistos[AVISO] && !e.vistos[INTIMACAO] && c.porId.has(AVISO) && !e.agenda.some((a) => a.evento === AVISO || a.evento === INTIMACAO) && aleatorio(e.rng) < DIKE.avisa) {
    e.agenda.push({ evento: AVISO, ano: e.ano, origem: crimes.reduce((a, b) => (b.peso > a.peso ? b : a)).entrada.id });
  }
  somar(e, reg, 'eu', 'rastro', Math.min(100 - rastro, DIKE.cresce), 'rastro');
}

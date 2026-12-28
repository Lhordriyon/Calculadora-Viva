/**
 * Krisis, o cansaço: quantas vezes quem joga passou por uma história sem dar tempo de ler. Só mede e guarda o porquê; o
 * diretor diminui a chance daquela história para aquele jogador, nunca a zero. O sinal vem no comando da escolha, que a
 * gravação guarda: a mesma partida, refeita, dá a mesma vida. Só existe com a observação ligada (Aidos).
 */
import { KRISIS } from './regras.ts';
import type { EstadoVida, MemoriaJogador } from './tipos.ts';

/** Respondeu antes de dar para ler? Conta o tamanho do texto, com um teto para o texto longo. */
export const semLer = (ms: number, texto: string): boolean => ms < Math.min(KRISIS.tetoMs, texto.length * KRISIS.msPorLetra);

/** O quanto a chance de uma história encolhe para quem já passou por ela correndo. */
export function fatorDoCansaco(memoria: MemoriaJogador | undefined, instancia: string): number {
  const n = memoria?.pressa?.[instancia] ?? 0;
  return n < KRISIS.vezes ? 1 : Math.max(KRISIS.piso, KRISIS.fator ** (n - KRISIS.vezes + 1));
}

/** A conta de uma vida que acabou: a pressa soma um, e ler com calma zera. */
export function pressasDepoisDe(antes: Record<string, number> | undefined, vida: EstadoVida): Record<string, number> {
  const saida = { ...(antes ?? {}) };
  for (const h of vida.historico) {
    if (!h.escolha || !h.instancia || h.tipo === 'acao') continue;
    if (h.pressa) saida[h.instancia] = (saida[h.instancia] ?? 0) + 1;
    else delete saida[h.instancia];
  }
  return saida;
}

/** O que cansou quem joga, do mais para o menos: a história e quantas vezes ela foi pulada. */
export function oQueCansou(memoria: MemoriaJogador | undefined): { instancia: string; vezes: number }[] {
  return Object.entries(memoria?.pressa ?? {})
    .filter(([, n]) => n >= KRISIS.vezes)
    .map(([instancia, vezes]) => ({ instancia, vezes }))
    .sort((a, b) => b.vezes - a.vezes);
}

/** Esquece o que cansou (quem joga apagou a observação): as histórias voltam à chance de todo mundo. */
export function semPressa(m: MemoriaJogador): MemoriaJogador {
  return { vidas: m.vidas, recencia: m.recencia, acoes: m.acoes };
}

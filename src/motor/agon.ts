/**
 * Agon, o ritmo da vida: dosa quantas histórias chegam e quais ganham a vez, pelo que os últimos anos foram e pelo jeito
 * recente de quem joga. Só mexe na vez das histórias, nunca no resultado de uma. Lê o recente e muda devagar: cada
 * ajuste tem teto, e o que ele lê está no livro, então a mesma vida dá o mesmo ritmo.
 */
import type { Storylet } from './esquema.ts';
import { AGON, PESO_DO_ANO_PESADO, RESPIRO_LEVE, RESPIRO_PESADO, ritmo } from './regras.ts';
import type { EstadoVida } from './tipos.ts';

/** Anos seguidos, até o ano passado, sem nenhuma história que pedisse uma decisão. */
export function anosDeCalmaria(e: EstadoVida): number {
  for (let i = e.historico.length - 1; i >= 0; i--) {
    const h = e.historico[i]!;
    if (e.idade - h.idade > AGON.calmaria + AGON.memoria) break;
    if (h.escolha && h.idade < e.idade) return e.idade - 1 - h.idade;
  }
  return Math.min(e.idade, AGON.calmaria + AGON.memoria);
}

/** Das últimas decisões (até doze, dos últimos anos), a parte respondida sem dar tempo de ler. */
export function pressaRecente(e: EstadoVida): number {
  let decisoes = 0;
  let depressa = 0;
  for (let i = e.historico.length - 1; i >= 0 && decisoes < AGON.decisoes; i--) {
    const h = e.historico[i]!;
    if (e.idade - h.idade > AGON.anosDaPressa) break;
    if (!h.escolha) continue;
    decisoes++;
    if (h.pressa) depressa++;
  }
  return decisoes < AGON.minimo ? 0 : depressa / decisoes;
}

/** A chance de o ano ter história: a da idade, mais um pouco a cada ano de calmaria, menos quando quem joga tem pressa. */
export function ritmoDaIdade(e: EstadoVida): number {
  const calma = Math.max(0, anosDeCalmaria(e) - AGON.calmaria + 1) * AGON.porAnoCalmo;
  return Math.min(AGON.teto, ritmo(e.idade) + Math.min(AGON.maximo, calma)) * (1 - AGON.menosComPressa * pressaRecente(e));
}

/** Para quem tem pressa, a história urgente ou que muda a vida passa na frente da miúda. */
function ritmoDaPressa(s: Storylet, e: EstadoVida): number {
  const p = pressaRecente(e);
  if (p <= 0) return 1;
  return (s.tensao ?? 1) > 1 || Math.abs(leveza(s)) >= 3 ? 1 + 0.5 * p : 1 - 0.3 * p;
}

/**
 * O ritmo (missão Ω6, I-128): depois de um ano pesado (a felicidade que o que aconteceu tirou passou de
 * `regras.ts › PESO_DO_ANO_PESADO`), a vida respira: as histórias leves ganham a vez e as pesadas esperam. A leveza
 * de um storylet é a média da felicidade que os desfechos dele dão.
 */
const LEVEZA = new WeakMap<Storylet, number>();
function leveza(s: Storylet): number {
  let v = LEVEZA.get(s);
  if (v === undefined) {
    const blocos = [s.efeitos, s.sucesso?.efeitos, s.fracasso?.efeitos, ...(s.escolhas ?? []).flatMap((x) => [x.efeitos, x.resultado?.efeitos, x.sucesso?.efeitos, x.fracasso?.efeitos])];
    const fel = blocos.flatMap((b) => (b && typeof b.felicidade === 'number' ? [b.felicidade] : b ? [0] : []));
    v = fel.length > 0 ? fel.reduce((a, b) => a + b, 0) / fel.length : 0;
    LEVEZA.set(s, v);
  }
  return v;
}

/** A felicidade que o ano passado tirou, no que aconteceu (sem a deriva do ano); guardada pela última entrada do livro. */
const PESO_DO_ANO = new WeakMap<object, number>();
export function pesoDoAnoPassado(e: EstadoVida): number {
  const ultima = e.historico[e.historico.length - 1];
  if (!ultima) return 0;
  const pronto = PESO_DO_ANO.get(ultima);
  if (pronto !== undefined) return pronto;
  let perdeu = 0;
  for (let i = e.historico.length - 1; i >= 0; i--) {
    const h = e.historico[i]!;
    if (h.idade < e.idade - 1) break;
    if (h.idade !== e.idade - 1 || h.tipo === 'regra') continue;
    for (const m of h.mudancas ?? []) if (m.c === 'eu.felicidade' && (m.d ?? 0) < 0) perdeu -= m.d!;
  }
  PESO_DO_ANO.set(ultima, perdeu);
  return perdeu;
}

/** O quanto a vez de uma história cresce ou encolhe este ano, pelo que os últimos anos foram. */
export function ritmoDaHistoria(s: Storylet, e: EstadoVida): number {
  if (pesoDoAnoPassado(e) < PESO_DO_ANO_PESADO) return ritmoDaPressa(s, e);
  const l = leveza(s);
  return l >= 1 ? RESPIRO_LEVE : l <= -2 ? RESPIRO_PESADO : 1;
}

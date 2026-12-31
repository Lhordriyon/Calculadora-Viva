import { PES } from './base.ts';
import { sombra } from './moveis.ts';
import type { Quadro } from './quadro.ts';

export interface Ator {
  desenho: Quadro;
  x: number;
  /** Mais para trás (menor) ou mais para a frente. */
  y?: number;
  espelho?: boolean;
}
export function porGente(q: Quadro, atores: readonly Ator[]): Quadro {
  for (const a of [...atores].sort((x, y) => (x.y ?? 0) - (y.y ?? 0))) {
    sombra(q, a.x, PES + (a.y ?? 0), 14, 13);
    q.colar(a.desenho, a.x - 20, PES + (a.y ?? 0) - a.desenho.h + 2, a.espelho);
  }
  return q;
}

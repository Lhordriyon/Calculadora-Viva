import type { Rostos, Tracos } from '../arte/elenco.ts';

/**
 * Os rostos já vistos neste aparelho, à parte do save: quem era filho numa vida joga a outra com a mesma cara. Sem o
 * armazenamento, cada rosto se refaz do nome e do ano de nascimento.
 */
const CHAVE = 'trajetoria.rostos';
const LIMITE = 400;
function ler(): Rostos {
  try {
    const x: unknown = JSON.parse(localStorage.getItem(CHAVE) ?? '[]');
    return new Map(Array.isArray(x) ? (x as [string, Tracos][]).filter((p) => Array.isArray(p) && typeof p[0] === 'string' && typeof p[1]?.pele === 'number') : []);
  } catch {
    return new Map();
  }
}
export const rostos: Rostos = ler();
let gravados = rostos.size;
export function gravarRostos(): void {
  if (rostos.size === gravados) return;
  gravados = rostos.size;
  try {
    localStorage.setItem(CHAVE, JSON.stringify([...rostos].slice(-LIMITE)));
  } catch {
    // Sem espaço: o rosto se refaz na próxima vez.
  }
}

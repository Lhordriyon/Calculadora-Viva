import { PALETA, VAZIO, type Quadro } from '../arte/quadro.ts';

const RGB = PALETA.map((c) => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)] as const);
/** Leva o desenho para o canvas, um ponto do desenho para um ponto do canvas; a escala inteira é do CSS. */
export function pintar(tela: HTMLCanvasElement, q: Quadro): void {
  if (tela.width !== q.w || tela.height !== q.h) {
    tela.width = q.w;
    tela.height = q.h;
  }
  const g = tela.getContext('2d');
  if (!g) return;
  const im = g.createImageData(q.w, q.h);
  const p = q.p;
  for (let i = 0; i < p.length; i++) {
    const c = p[i]!;
    if (c === VAZIO) continue;
    const [r, v, b] = RGB[c]!;
    const j = i * 4;
    im.data[j] = r;
    im.data[j + 1] = v;
    im.data[j + 2] = b;
    im.data[j + 3] = 255;
  }
  g.putImageData(im, 0, 0);
  // Quando a cena é mais alta que o desenho, o céu (ou a parede) continua, e não uma faixa preta. Só atrás da cena: o retrato e a vitrine ficam sobre texto.
  const alto = p[q.w >> 1]!; const pai = tela.closest<HTMLElement>('.cena, .vista');
  if (pai && alto !== VAZIO && pai.style.backgroundColor !== `rgb(${RGB[alto]!.join(', ')})`) pai.style.backgroundColor = `rgb(${RGB[alto]!.join(', ')})`;
}
/** Quantos pontos de verdade da tela valem um ponto do desenho, para nunca borrar. */
export const pontosDaTela = (): number => (typeof devicePixelRatio === 'number' && devicePixelRatio > 0 ? devicePixelRatio : 1);
export const semMovimento = (): boolean => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

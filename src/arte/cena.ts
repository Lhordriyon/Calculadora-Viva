import { Quadro, sorte } from './quadro.ts';
import { abajur, estante, janela, planta, quadroNaParede, sofa, sombra, televisao } from './moveis.ts';

/** O tamanho em que toda cena é desenhada; a tela mostra o miolo, encostado embaixo. */
export const LARGURA = 200;
export const ALTURA = 160;
/** Onde a parede encontra o chão, e onde ficam os pés de quem está na frente. */
export const RODAPE = 116;
export const PES = 150;

/** O céu com nuvens que andam e os prédios da cidade, para dentro de uma janela ou ao fundo. */
export function horizonte(o: Quadro, t: number, semente: number, noite: boolean): void {
  for (let k = 0; k < 3; k++) {
    const x = ((sorte(semente, `n${k}`) * o.w * 2 + t / 6) % (o.w + 24)) - 12;
    const y = 4 + k * 5;
    o.elipse(x, y, 6, 2, noite ? 26 : 6);
    o.elipse(x + 5, y + 1, 5, 1, noite ? 26 : 6);
  }
  let x = -2;
  for (let k = 0; x < o.w; k++) {
    const w = 7 + Math.floor(sorte(semente, `w${k}`) * 7);
    const h = Math.round(o.h * (0.25 + sorte(semente, `h${k}`) * 0.45));
    o.ret(x, o.h - h, w, h, noite ? 1 : [27, 4, 26][k % 3]!);
    for (let j = 2; j < h - 1; j += 3) for (let i = 1; i < w - 1; i += 2) if (sorte(semente, `${k}${i}${j}`) < (noite ? 0.5 : 0.35)) o.px(x + i, o.h - h + j, noite ? 19 : 28);
    x += w;
  }
}

/** A sala de uma casa de classe média: a prova do estilo. */
export function sala(t: number, semente: number): Quadro {
  const q = new Quadro(LARGURA, ALTURA, 9);
  // a parede, com a luz que cai do teto
  q.ret(0, 0, LARGURA, RODAPE, 8);
  for (let x = 4; x < LARGURA; x += 12) q.ret(x, 0, 1, RODAPE, 9);
  q.ret(0, 0, LARGURA, 26, 9);
  for (let y = 26; y < 30; y++) q.trama(0, y, LARGURA, 1, 9);
  // o rodapé e o chão de tábua
  q.ret(0, RODAPE - 5, LARGURA, 5, 6);
  q.ret(0, RODAPE - 1, LARGURA, 1, 4);
  q.ret(0, RODAPE, LARGURA, ALTURA - RODAPE, 11);
  for (let y = RODAPE, k = 0; y < ALTURA; y += 6 + k, k++) {
    q.ret(0, y, LARGURA, 1, 12);
    for (let x = (k * 37) % 50; x < LARGURA; x += 50) q.ret(x, y, 1, 6 + k, 12);
  }
  q.ret(0, RODAPE, LARGURA, 2, 13);
  janela(q, 76, 40, 48, 42, 28, t, 17, (o) => horizonte(o, t, semente, false));
  // a luz da janela no chão
  for (let j = 0; j < 14; j++) q.trama(82 - j, RODAPE + 4 + j, 40, 1, 10);
  quadroNaParede(q, 30, 48, 20, 16, 2);
  quadroNaParede(q, 34, 70, 14, 12, 0);
  estante(q, 156, RODAPE + 4, 30, 70, 7);
  televisao(q, 126, RODAPE + 6, t, 30);
  sofa(q, 26, RODAPE + 12, 74, 29, 21, 27);
  abajur(q, 10, RODAPE + 8, true);
  planta(q, 100, RODAPE + 8, t);
  // o tapete
  for (let j = 0; j < 18; j++) { const m = 74 - Math.abs(j - 9) * 1.5; q.ret(100 - m, PES - 13 + j, m * 2, 1, j < 2 || j > 15 ? 15 : j % 5 === 0 ? 17 : 16); }
  return q;
}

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

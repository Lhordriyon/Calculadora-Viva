import { Quadro, VAZIO } from './quadro.ts';

/** Um objeto com contorno próprio: desenha solto e cola na cena. */
export function objeto(q: Quadro, x: number, y: number, w: number, h: number, desenhar: (o: Quadro) => void): void {
  const o = new Quadro(w + 2, h + 2);
  const dentro = new Quadro(w, h);
  desenhar(dentro);
  o.colar(dentro, 1, 1);
  o.contorno();
  q.colar(o, x - 1, y - 1);
}
/** A sombra no chão, embaixo do que está de pé. */
export function sombra(q: Quadro, cx: number, y: number, rx: number, c = 1): void {
  for (let j = -2; j <= 2; j++) {
    const m = Math.round(rx * Math.sqrt(1 - (j / 3) ** 2));
    for (let i = -m; i <= m; i++) if ((i + j) % 2 === 0 || Math.abs(i) < m * 0.7) q.px(cx + i, y + j, c);
  }
}

export function sofa(q: Quadro, x: number, chao: number, w: number, cor: number, somb: number, luz: number): void {
  objeto(q, x, chao - 28, w, 28, (o) => {
    o.ret(4, 0, w - 8, 18, cor);
    o.ret(4, 0, w - 8, 2, luz);
    o.ret(w >> 1, 2, 1, 15, somb);
    o.ret(0, 7, 8, 18, cor);
    o.ret(w - 8, 7, 8, 18, somb);
    o.ret(1, 7, 6, 2, luz);
    o.ret(w - 7, 7, 6, 2, cor);
    o.ret(8, 15, w - 16, 6, luz);
    o.ret(8, 20, w - 16, 5, somb);
    o.ret(w >> 1, 15, 1, 5, cor);
    o.ret(2, 25, 4, 3, 13);
    o.ret(w - 6, 25, 4, 3, 13);
  });
}
export function abajur(q: Quadro, x: number, chao: number, aceso: boolean): void {
  objeto(q, x, chao - 58, 18, 58, (o) => {
    for (let j = 0; j < 14; j++) o.ret(4 - (j >> 2), j, 10 + (j >> 2) * 2, 1, aceso ? (j < 3 ? 19 : 20) : 9);
    o.ret(8, 14, 2, 40, 12);
    o.ret(4, 54, 10, 4, 13);
  });
}
export function estante(q: Quadro, x: number, chao: number, w: number, h: number, enfeites: number): void {
  objeto(q, x, chao - h, w, h, (o) => {
    o.ret(0, 0, w, h, 12);
    const n = Math.floor(h / 17);
    for (let k = 0; k < n; k++) {
      const y = 2 + k * 17;
      o.ret(2, y, w - 4, 14, 14);
      let i = 3;
      let t = k * 3;
      while (i < w - 5) {
        t++;
        const vaso = (t * 7 + k) % 9 === 0;
        if (vaso) { o.ret(i + 1, y + 9, 4, 5, 17); o.ret(i, y + 5, 6, 4, 23); i += 7; continue; }
        const l = 2 + ((t * 5) % 2);
        const alt = 8 + ((t * 7) % 5);
        if (t * 13 % 10 < enfeites) { o.ret(i, y + 14 - alt, l, alt, [16, 26, 22, 19, 30, 29, 5, 18][t % 8]!); o.px(i, y + 16 - alt, 6); }
        i += l + ((t * 3) % 5 === 0 ? 2 : 0);
      }
      o.ret(0, y + 14, w, 2, 11);
    }
  });
}
export function quadroNaParede(q: Quadro, x: number, y: number, w: number, h: number, tema: number): void {
  objeto(q, x, y, w, h, (o) => {
    o.ret(0, 0, w, h, [12, 19, 1, 5][tema % 4]!);
    o.ret(2, 2, w - 4, h - 4, 28);
    if (tema % 3 === 0) { o.ret(2, h - 6, w - 4, 4, 22); o.elipse(w >> 1, h - 7, 4, 3, 23); o.ret(w - 6, 4, 2, 2, 19); }
    else if (tema % 3 === 1) { o.ret(2, 2, w - 4, h - 4, 17); o.ret(2, h - 5, w - 4, 3, 26); o.ret((w >> 1) - 1, 5, 3, h - 8, 20); }
    else { o.ret(2, 2, w - 4, h - 4, 20); for (let i = 0; i < 3; i++) { o.elipse(4 + i * 4, h - 6, 1, 1, 9 + i * 2); o.ret(3 + i * 4, h - 4, 3, 2, [16, 26, 22][i]!); } }
  });
}
export function planta(q: Quadro, x: number, chao: number, t: number, grande = true): void {
  const h = grande ? 40 : 22;
  objeto(q, x, chao - h, 26, h, (o) => {
    const v = Math.round(Math.sin(t / 5));
    o.ret(7, h - 12, 12, 2, 17);
    o.ret(8, h - 10, 10, 10, 16);
    o.ret(15, h - 10, 3, 10, 15);
    for (const [dx, dy, c] of [[-9, 6, 22], [9, 8, 21], [-6, 0, 23], [6, -1, 22], [0, -4, 23]] as const) {
      const px = 13 + dx + v;
      const py = Math.round(h * 0.28) + dy;
      o.linha(13, h - 12, px, py, 21);
      o.elipse(px, py, 3, 4, c);
      o.px(px - 1, py - 2, 24);
    }
  });
}
export function televisao(q: Quadro, x: number, chao: number, t: number, w = 40): void {
  objeto(q, x, chao - 14, w + 8, 14, (o) => {
    o.ret(0, 0, w + 8, 12, 12);
    o.ret(0, 0, w + 8, 2, 11);
    o.ret(2, 4, (w >> 1) + 1, 6, 13);
    o.ret((w >> 1) + 5, 4, (w >> 1) + 1, 6, 13);
    o.ret(3, 12, 3, 2, 14);
    o.ret(w + 2, 12, 3, 2, 14);
  });
  objeto(q, x + 4, chao - 14 - Math.round(w * 0.62) - 1, w, Math.round(w * 0.62), (o) => {
    const h = Math.round(w * 0.62);
    o.ret(0, 0, w, h, 1);
    const c = [27, 28, 22, 18][Math.floor(t / 7) % 4]!;
    o.ret(2, 2, w - 4, h - 5, c);
    o.ret(2, h - 9, w - 4, 6, [23, 26, 23, 16][Math.floor(t / 7) % 4]!);
    o.elipse(8 + (t % (w - 16)), h - 11, 2, 3, 20);
    o.px(w - 4, h - 2, t % 8 < 4 ? 16 : 15);
  });
}
/** A janela com o céu da hora, a cidade e a cortina que mexe. */
export function janela(q: Quadro, x: number, y: number, w: number, h: number, ceu: number, t: number, cortina: number, fora: (o: Quadro) => void): void {
  objeto(q, x, y, w, h, (o) => {
    o.ret(0, 0, w, h, 6);
    const v = new Quadro(w - 4, h - 4, ceu);
    fora(v);
    o.colar(v, 2, 2);
    o.ret((w >> 1) - 1, 0, 2, h, 6);
    o.ret(0, (h * 0.55) | 0, w, 1, 5);
    o.ret(0, h - 2, w, 2, 5);
  });
  if (cortina === VAZIO) return;
  const s = cortina === 6 ? 5 : cortina - 1;
  q.ret(x - 6, y - 4, w + 12, 2, 13);
  for (const d of [-1, 1]) for (let j = 0; j < h + 6; j++) {
    const larg = 9 - Math.round(Math.sin(j / 12) * 2) + Math.round(Math.sin(t / 6 + j / 9) * 0.8);
    const x0 = d < 0 ? x - 5 : x + w + 5 - larg;
    for (let i = 0; i < larg; i++) q.px(x0 + i, y - 2 + j, i % 3 === 2 ? s : cortina);
    q.px(d < 0 ? x0 + larg : x0 - 1, y - 2 + j, 0);
  }
}

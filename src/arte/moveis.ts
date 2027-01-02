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

/** Na casa de quem joga, o sofá é sempre o dela (`q.sofa`): a cor pedida vale para a casa dos outros. */
export function sofa(q: Quadro, x: number, chao: number, w: number, cor0: number, somb0: number, luz0: number): void {
  const [cor, somb, luz] = q.sofa ?? [cor0, somb0, luz0];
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
export function cama(q: Quadro, x: number, chao: number, w: number, cor: number, somb: number, luxo = 0): void {
  objeto(q, x, chao - (luxo ? 40 : 26), w, luxo ? 40 : 26, (o) => {
    const h = o.h;
    o.ret(0, 0, 5, h, luxo ? 19 : 12);
    if (luxo) { o.ret(0, 0, 5, h, 12); o.ret(1, 2, 3, h - 8, 15); }
    o.ret(w - 4, h - 16, 4, 16, 12);
    o.ret(5, h - 13, w - 9, 9, cor);
    o.ret(5, h - 6, w - 9, 3, somb);
    o.ret(6, h - 18, 14, 6, 6);
    o.ret(6, h - 13, 14, 1, 5);
    for (let i = 24; i < w - 6; i += 7) o.ret(i, h - 12, 1, 6, somb);
  });
}
export function colchao(q: Quadro, x: number, chao: number, w: number): void {
  objeto(q, x, chao - 11, w, 11, (o) => {
    o.ret(0, 2, w, 9, 5);
    for (let i = 3; i < w; i += 6) o.ret(i, 2, 1, 9, 27);
    o.ret(2, 0, 13, 4, 6);
    o.ret(18, 1, w - 22, 5, 16);
    o.ret(18, 5, w - 22, 1, 15);
  });
}
/** A lâmpada que pende do teto, com o fio que balança. */
export function lampada(q: Quadro, x: number, t: number, acesa: boolean, comp = 34): void {
  const b = Math.round(Math.sin(t / 9) * 2);
  q.linha(x, 0, x + b, comp, 0);
  q.ret(x + b - 1, comp, 3, 3, 2);
  q.elipse(x + b, comp + 5, 3, 3, acesa ? 20 : 4);
  if (acesa) { q.px(x + b - 1, comp + 4, 6); for (let k = 0; k < 8; k++) { const a = (k * Math.PI) / 4; q.px(Math.round(x + b + Math.cos(a) * 7), Math.round(comp + 5 + Math.sin(a) * 7), 19); } }
}
export function geladeira(q: Quadro, x: number, chao: number, cor: number, somb: number): void {
  objeto(q, x, chao - 48, 22, 48, (o) => {
    o.ret(0, 0, 22, 46, cor); o.ret(19, 0, 3, 46, somb); o.ret(0, 17, 22, 1, 0); o.ret(3, 6, 2, 7, 3); o.ret(3, 21, 2, 10, 3);
    o.ret(10, 5, 4, 3, 16); o.ret(9, 24, 5, 6, 20); o.ret(10, 25, 3, 1, 26); o.ret(2, 46, 4, 2, 1); o.ret(16, 46, 4, 2, 1);
  });
}
export function fogao(q: Quadro, x: number, chao: number, t: number): void {
  objeto(q, x, chao - 26, 24, 26, (o) => {
    o.ret(0, 4, 24, 20, 5); o.ret(20, 4, 4, 20, 4); o.ret(3, 11, 16, 10, 1); o.ret(5, 13, 12, 6, 18); o.trama(5, 13, 12, 6, 19); for (let i = 3; i < 20; i += 5) o.ret(i, 6, 2, 2, 16);
    o.ret(13, 0, 9, 4, 3); o.ret(12, 0, 11, 1, 4); o.ret(1, 24, 3, 2, 1); o.ret(19, 24, 3, 2, 1);
  });
  fumaca(q, x + 17, chao - 30, t, 5);
}
export function fumaca(q: Quadro, x: number, y: number, t: number, n: number, cor = 5): void {
  for (let k = 0; k < n; k++) {
    const v = ((t / 2 + k * 7) % 24) | 0;
    q.elipse(x + Math.round(Math.sin((v + k * 3) / 4) * 3), y - v, v < 12 ? 1 : 2, v < 12 ? 1 : 2, v > 18 ? 4 : cor);
  }
}
export function filtro(q: Quadro, x: number, chao: number): void {
  objeto(q, x, chao - 40, 16, 40, (o) => { o.ret(1, 18, 14, 2, 12); o.ret(2, 20, 2, 20, 12); o.ret(12, 20, 2, 20, 12); o.ret(3, 0, 10, 2, 11); o.ret(2, 2, 12, 16, 17); o.ret(11, 2, 3, 16, 16); o.ret(2, 9, 12, 1, 15); o.ret(7, 14, 3, 2, 19); });
}
export function tvDeTubo(q: Quadro, x: number, chao: number, t: number): void {
  objeto(q, x, chao - 14, 30, 14, (o) => { o.ret(0, 0, 30, 4, 11); o.ret(2, 4, 3, 10, 12); o.ret(25, 4, 3, 10, 12); });
  objeto(q, x + 3, chao - 36, 24, 21, (o) => { o.ret(0, 0, 24, 21, 12); o.ret(2, 2, 15, 15, [27, 28, 4, 27][Math.floor(t / 6) % 4]!); o.trama(2, 2 + (t % 13), 15, 2, 5); o.ret(19, 4, 3, 2, 19); o.ret(19, 9, 3, 2, 5); });
  q.linha(x + 14, chao - 38, x + 6, chao - 48, 0); q.linha(x + 15, chao - 38, x + 24, chao - 47, 0);
}
export function lustre(q: Quadro, x: number, t: number, aceso: boolean): void {
  q.ret(x, 0, 1, 22, 18);
  objeto(q, x - 18, 22, 37, 18, (o) => {
    o.ret(16, 0, 5, 6, 19); for (let i = 0; i < 3; i++) o.ret(12 - i * 5, 6 + i * 2, 13 + i * 10, 2, i % 2 ? 18 : 19);
    for (let i = 0; i < 7; i++) { o.ret(3 + i * 5, 2 + Math.abs(3 - i), 2, 4, aceso ? ((t + i) % 9 === 0 ? 6 : 20) : 4); o.px(3 + i * 5, 13 + (i % 2), 28); o.px(4 + i * 5, 14 + (i % 2), 28); }
  });
}
export function coluna(q: Quadro, x: number, chao: number, cor = 6, ouro = false): void {
  objeto(q, x, 0, 16, chao, (o) => { o.ret(2, 0, 12, chao, cor); o.ret(10, 0, 4, chao, cor === 6 ? 5 : cor - 1); for (let i = 4; i < 10; i += 3) o.ret(i, 8, 1, chao - 16, 5); o.ret(0, 0, 16, 6, ouro ? 19 : 5); o.ret(0, chao - 7, 16, 7, ouro ? 19 : 5); o.ret(0, chao - 2, 16, 2, ouro ? 18 : 4); });
}
export function trono(q: Quadro, x: number, chao: number): void {
  objeto(q, x, chao - 56, 34, 56, (o) => { o.ret(3, 4, 28, 50, 19); o.ret(6, 8, 22, 30, 16); o.trama(8, 10, 18, 26, 15, 3); o.ret(0, 30, 6, 24, 19); o.ret(28, 30, 6, 24, 18); o.ret(6, 38, 22, 6, 17); o.ret(6, 44, 22, 10, 15); for (const i of [4, 16, 28]) o.ret(i, 0, 3, 5, 20); });
}
export function lareira(q: Quadro, x: number, chao: number, t: number): void {
  objeto(q, x, chao - 46, 44, 46, (o) => {
    o.ret(0, 0, 44, 5, 12); o.ret(3, 5, 38, 41, 5); o.trama(3, 5, 38, 41, 4, 3); o.ret(10, 16, 24, 30, 0);
    for (let i = 0; i < 10; i++) { const h = 6 + Math.round((Math.sin(t / 2 + i * 1.7) + 1) * 5); o.ret(12 + i * 2, 44 - h, 2, h, 18); o.ret(12 + i * 2, 44 - (h >> 1), 2, h >> 1, 19); }
    o.ret(12, 43, 20, 3, 13);
  });
}
export function escada(q: Quadro, x: number, chao: number): void {
  for (let i = 0; i < 9; i++) { q.ret(x + i * 5, chao - 6 - i * 8, 60 - i * 5, 8, i % 2 ? 5 : 6); q.ret(x + i * 5, chao - 6 - i * 8, 60 - i * 5, 1, 0); q.ret(x + i * 5 + 5, chao - 5 - i * 8, 34, 7, 16); }
  for (let i = 0; i < 9; i += 2) q.ret(x + i * 5 + 1, chao - 26 - i * 8, 2, 21, 18);
  q.linha(x, chao - 27, x + 45, chao - 99, 19); q.linha(x, chao - 26, x + 45, chao - 98, 18);
}
export function mesa(q: Quadro, x: number, chao: number, w: number, em: 'cafe' | 'papel' | 'bolo' | 'nada' = 'cafe'): void {
  objeto(q, x, chao - 24, w, 24, (o) => { o.ret(0, 6, w, 4, 11); o.ret(0, 9, w, 1, 12); o.ret(3, 10, 3, 14, 12); o.ret(w - 6, 10, 3, 14, 12); if (em === 'cafe') { o.ret(6, 2, 5, 4, 6); o.ret(w - 14, 0, 7, 6, 16); } if (em === 'papel') { o.ret(5, 4, 10, 2, 6); o.ret(w - 12, 3, 6, 3, 26); } if (em === 'bolo') { o.ret((w >> 1) - 7, 1, 15, 5, 31); o.ret((w >> 1) - 7, 1, 15, 1, 6); o.ret(w >> 1, 0, 1, 2, 19); } });
}
export function piano(q: Quadro, x: number, chao: number): void {
  objeto(q, x, chao - 40, 50, 40, (o) => { o.ret(0, 12, 50, 14, 1); o.linha(8, 12, 44, 0, 1); for (let i = 0; i < 12; i++) o.linha(8 + i * 3, 12, 44, 1 + i, 1); o.ret(0, 20, 50, 4, 6); for (let i = 2; i < 50; i += 4) o.ret(i, 20, 2, 2, 0); o.ret(4, 26, 3, 14, 1); o.ret(43, 26, 3, 14, 1); });
}
export function vaso(q: Quadro, x: number, chao: number, cor = 27): void {
  objeto(q, x, chao - 26, 14, 26, (o) => { o.elipse(6, 17, 6, 8, cor); o.ret(4, 5, 5, 6, cor); o.ret(3, 4, 7, 2, cor + 1); o.ret(9, 12, 2, 10, cor - 1); for (const [i, j, c] of [[3, 2, 16], [7, 0, 17], [10, 3, 31]] as const) { o.elipse(i, j, 1, 1, c); } });
}
export function porta(q: Quadro, x: number, chao: number, cor: number, somb: number, vidro = false): void {
  objeto(q, x, chao - 64, 30, 64, (o) => { o.ret(0, 0, 30, 64, somb); o.ret(3, 3, 24, 61, cor); if (vidro) { o.ret(6, 6, 18, 54, 28); o.linha(8, 20, 18, 10, 6); } else { o.ret(6, 8, 7, 20, somb); o.ret(17, 8, 7, 20, somb); o.ret(6, 34, 7, 22, somb); o.ret(17, 34, 7, 22, somb); } o.ret(24, 34, 2, 3, 19); });
}
/** As tábuas do chão, os ladrilhos ou o mármore. */
export function chao(q: Quadro, y0: number, tipo: 'tabua' | 'ladrilho' | 'marmore' | 'cimento' | 'carpete' | 'terra' | 'grama' | 'asfalto', c: number, s: number): void {
  q.ret(0, y0, q.w, q.h - y0, c);
  if (tipo === 'tabua') for (let y = y0, k = 0; y < q.h; y += 6 + k, k++) { q.ret(0, y, q.w, 1, s); for (let x = (k * 37) % 50; x < q.w; x += 50) q.ret(x, y, 1, 6 + k, s); }
  else if (tipo === 'ladrilho' || tipo === 'marmore') { const n = tipo === 'marmore' ? 26 : 14; for (let y = y0, k = 0; y < q.h; k++) { const h = 6 + k * 2; for (let i = -14; i < 15; i++) { const a = 100 + i * n * (1 + (y - y0) / 60); const b = 100 + (i + 1) * n * (1 + (y - y0) / 60); if ((i + k) % 2 === 0) q.ret(Math.round(a), y, Math.round(b - a), h, s); } y += h; } }
  else if (tipo === 'terra' || tipo === 'grama' || tipo === 'cimento') for (let k = 0; k < 90; k++) { const x = (k * 53) % q.w; const y = y0 + 3 + ((k * 29) % (q.h - y0 - 3)); if (tipo === 'grama') { q.px(x, y, s); q.px(x + 1, y - 1, s); q.px(x + 2, y, s); } else q.ret(x, y, 1 + (k % 3), 1, s); }
  else if (tipo === 'carpete') { q.trama(0, y0, q.w, q.h - y0, s, 3); }
  q.ret(0, y0, q.w, 1, 1);
}
/** O papel de parede. */
export function parede(q: Quadro, h: number, tipo: 'listra' | 'lisa' | 'tijolo' | 'azulejo' | 'painel' | 'descascada', c: number, s: number): void {
  q.ret(0, 0, q.w, h, c);
  if (tipo === 'listra') for (let x = 4; x < q.w; x += 12) q.ret(x, 0, 1, h, s);
  if (tipo === 'tijolo') for (let y = 0; y < h; y += 6) for (let x = ((y / 6) % 2) * 7; x < q.w; x += 14) { q.ret(x, y, 14, 1, s); q.ret(x, y, 1, 6, s); }
  // O reboco caiu em três lugares, e o tijolo aparece.
  if (tipo === 'descascada') { for (const [cx, cy, r] of [[18, 92, 15], [150, 40, 18], [74, 24, 10], [186, 100, 13]] as const) for (let y = cy - r; y < cy + r; y++) for (let x = cx - r - 6; x < cx + r + 6; x++) { const d = Math.hypot((x - cx) / 1.4, y - cy) + ((x * 7 + y * 13) % 5) / 2; if (d < r && y < h) q.px(x, y, y % 5 === 0 || (x + (Math.floor(y / 5) % 2) * 6) % 12 === 0 ? 10 : 16); else if (d < r + 1.5 && y < h) q.px(x, y, s); } q.linha(120, 18, 112, 40, s); q.linha(112, 40, 118, 58, s); }
  if (tipo === 'azulejo') { for (let y = 0; y < h; y += 10) q.ret(0, y, q.w, 1, s); for (let x = 0; x < q.w; x += 10) q.ret(x, 0, 1, h, s); }
  if (tipo === 'painel') for (let x = 0; x < q.w; x += 34) { q.ret(x + 3, 34, 28, h - 48, s); q.ret(x + 5, 36, 24, h - 52, c); }
  q.ret(0, 0, q.w, 14, s);
  for (let y = 14; y < 18; y++) q.trama(0, y, q.w, 1, s);
}

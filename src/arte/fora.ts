import { escrever } from './letras.ts';
import { objeto } from './moveis.ts';
import { sorte, type Quadro } from './quadro.ts';

/** O céu inteiro, em faixas, com sol ou lua e nuvens que andam. */
export function ceu(q: Quadro, h: number, t: number, noite: boolean, tom: 'claro' | 'tarde' | 'cinza' | 'quente' = 'claro'): void {
  const [a, b, c] = noite ? [25, 25, 26] : tom === 'tarde' ? [31, 17, 19] : tom === 'cinza' ? [4, 5, 5] : tom === 'quente' ? [27, 28, 20] : [27, 28, 28];
  const f = [Math.round(h * 0.38), Math.round(h * 0.72)] as const;
  q.ret(0, 0, q.w, f[0], a); q.ret(0, f[0], q.w, f[1] - f[0], b); q.ret(0, f[1], q.w, h - f[1], c);
  for (let i = 0; i < 4; i++) { q.trama(0, f[0] + i, q.w, 1, a, i < 2 ? 2 : 3); if (b !== c) q.trama(0, f[1] + i, q.w, 1, b, i < 2 ? 2 : 3); }
  if (noite) { for (let i = 0; i < 46; i++) { const x = Math.floor(sorte(i, 'ex') * q.w); const y = Math.floor(sorte(i, 'ey') * h * 0.8); if ((t + i * 5) % 40 > 3) q.px(x, y, i % 5 ? 28 : 6); } q.elipse(138, 40, 7, 7, 20); q.elipse(141, 38, 6, 6, 25); }
  else if (tom !== 'cinza') { q.elipse(140, 40, 8, 8, 19); q.elipse(140, 40, 6, 6, 20); }
  const cor = noite ? 26 : tom === 'cinza' ? 3 : 6;
  for (let k = 0; k < 4; k++) { const x = ((sorte(k, 'nv') * 260 + (t * (k + 2)) / 14) % 260) - 30; const y = 26 + k * 9; nuvem(q, Math.round(x), y, cor, noite || tom === 'cinza' ? cor : 5); }
}
export function nuvem(q: Quadro, x: number, y: number, c: number, s: number): void {
  q.elipse(x, y, 9, 3, c); q.elipse(x - 3, y - 3, 5, 3, c); q.elipse(x + 4, y - 2, 5, 3, c); q.ret(x - 8, y + 2, 17, 1, s);
}
export function morro(q: Quadro, cx: number, chao: number, rx: number, h: number, c: number): void {
  for (let x = -rx; x <= rx; x++) { const a = Math.round(h * Math.cos((x / rx) * (Math.PI / 2)) + Math.sin((cx + x) / 5) * 1.5); if (a > 0) q.ret(cx + x, chao - a, 1, a, c); }
}
export function pico(q: Quadro, cx: number, chao: number, rx: number, h: number, c: number, s: number, neve = true): void {
  for (let x = -rx; x <= rx; x++) { const a = Math.round(h * (1 - Math.abs(x) / rx) + Math.sin((cx + x) * 1.3) * 1.5); if (a <= 0) continue; q.ret(cx + x, chao - a, 1, a, x > 0 ? s : c); if (neve) { const n = Math.min(a, Math.max(0, a - h * 0.62 + Math.sin(x) * 3)); if (n > 0) q.ret(cx + x, chao - a, 1, Math.round(n), x > 0 ? 5 : 6); } }
}
export function arvore(q: Quadro, x: number, chao: number, t: number, tipo: 'copa' | 'pinheiro' | 'palmeira' | 'ipe' | 'cerejeira' | 'cacto' | 'baoba' = 'copa', k = 1): void {
  const b = Math.round(Math.sin((t + x) / 10));
  if (tipo === 'palmeira') { objeto(q, x - 18, chao - 58 * k, 38, 58 * k, (o) => { for (let j = 0; j < o.h - 12; j++) o.ret(17 + Math.round(Math.sin(j / 14) * 3) + (j < 12 ? b : 0), 12 + j, 3, 1, j % 4 ? 12 : 13); for (const [dx, dy] of [[-15, 4], [-12, -7], [0, -10], [12, -7], [15, 4], [-8, 9], [9, 9]] as const) { for (let i = 0; i <= 10; i++) { const u = i / 10; o.ret(Math.round(18 + b + dx * u), Math.round(12 + dy * u + u * u * 5), 3, 2, i % 3 ? 22 : 23); } } o.elipse(17, 14, 2, 2, 12); }); return; }
  if (tipo === 'pinheiro') { objeto(q, x - 12, chao - 46 * k, 25, Math.round(46 * k), (o) => { o.ret(11, o.h - 7, 3, 7, 12); for (let j = 0; j < o.h - 7; j++) { const w = 1 + ((j % 11) * 0.45 + j * 0.2); o.ret(Math.round(12 - w), j, Math.round(w * 2) + 1, 1, j % 11 > 8 ? 21 : 22); } }); return; }
  if (tipo === 'cacto') { objeto(q, x - 9, chao - 30, 19, 30, (o) => { o.ret(7, 2, 5, 28, 22); o.ret(8, 1, 3, 2, 22); o.ret(0, 10, 3, 9, 22); o.ret(0, 17, 8, 3, 22); o.ret(15, 6, 3, 9, 22); o.ret(11, 13, 7, 3, 22); o.ret(8, 3, 1, 26, 23); }); return; }
  if (tipo === 'baoba') { objeto(q, x - 26, chao - 52, 53, 52, (o) => { o.ret(20, 16, 13, 36, 12); o.ret(18, 44, 17, 8, 12); o.ret(29, 16, 4, 36, 13); o.linha(24, 18, 8, 8, 12); o.linha(28, 18, 44, 7, 12); for (const [i, j, r] of [[10, 8, 9], [26, 6, 11], [42, 8, 9]] as const) { o.elipse(i + b, j, r, 4, 22); o.elipse(i + b - 2, j - 1, r - 4, 2, 23); } }); return; }
  const [c, l] = tipo === 'ipe' ? [19, 20] : tipo === 'cerejeira' ? [31, 6] : [22, 23];
  objeto(q, x - 16, chao - 44 * k, 33, Math.round(44 * k), (o) => { o.ret(14, 18, 5, o.h - 18, 12); o.ret(17, 18, 2, o.h - 18, 13); for (const [i, j, r] of [[9, 15, 8], [23, 15, 8], [16, 8, 9], [16, 18, 9]] as const) o.elipse(i + b, j, r, r - 1, c); for (const [i, j] of [[10, 9], [18, 4], [24, 11], [14, 14]] as const) o.elipse(i + b, j, 3, 2, l); });
}
export function predio(q: Quadro, x: number, chao: number, w: number, h: number, c: number, s: number, noite: boolean, semente: number, topo: 'reto' | 'antena' | 'agua' = 'reto'): void {
  if (topo === 'antena') { q.linha(x + (w >> 1), chao - h - 10, x + (w >> 1), chao - h, 0); q.px(x + (w >> 1), chao - h - 11, 16); }
  if (topo === 'agua') { q.ret(x + 3, chao - h - 7, 9, 7, 0); q.ret(x + 4, chao - h - 6, 7, 6, 27); }
  objeto(q, x, chao - h, w, h, (o) => {
    o.ret(0, 0, w, h, c); o.ret(w - 3, 0, 3, h, s); o.ret(0, 0, w, 2, s);
    for (let j = 5; j < h - 6; j += 6) for (let i = 3; i < w - 5; i += 5) o.ret(i, j, 3, 3, noite ? (sorte(semente + x, `${i}${j}`) < 0.55 ? 19 : 1) : sorte(semente + x, `${i}${j}`) < 0.2 ? 6 : 28);
  });
}
export function casinha(q: Quadro, x: number, chao: number, w: number, c: number, s: number, telha: number, noite: boolean, h = 24, telhado: 'duas' | 'reto' | 'alto' | 'neve' = 'duas'): void {
  const th = telhado === 'reto' ? 3 : telhado === 'alto' ? 18 : 11;
  objeto(q, x - 2, chao - h - th, w + 5, h + th, (o) => {
    o.ret(2, th, w, h, c); o.ret(w - 1, th, 3, h, s);
    for (let j = 0; j < th; j++) { const r = telhado === 'reto' ? 0 : Math.round((1 - j / th) * (w / 2)); o.ret(r, j, w + 4 - r * 2, 1, telhado === 'neve' ? (j < th - 3 ? 6 : 5) : j % 3 === 2 ? telha - 1 : telha); }
    o.ret(w >> 1, th + h - 14, 8, 14, 12); o.px((w >> 1) + 6, th + h - 7, 19);
    if (w > 18) { o.ret(5, th + 6, 7, 7, 6); o.ret(6, th + 7, 5, 5, noite ? 19 : 27); }
    if (w > 28) { o.ret(w - 9, th + 6, 7, 7, 6); o.ret(w - 8, th + 7, 5, 5, noite ? 19 : 27); }
  });
}
export function poste(q: Quadro, x: number, chao: number, noite: boolean, antigo = false): void {
  q.ret(x, chao - 52, 2, 52, 0); if (antigo) { q.ret(x - 3, chao - 60, 8, 9, 0); q.ret(x - 2, chao - 59, 6, 7, noite ? 20 : 5); } else { q.ret(x, chao - 53, 12, 2, 0); q.ret(x + 8, chao - 51, 5, 2, noite ? 20 : 5); if (noite) for (let j = 0; j < 40; j += 2) q.trama(x + 8 - (j >> 2), chao - 48 + j, 6 + (j >> 1), 1, 20, 4); }
}
export function carro(q: Quadro, x: number, chao: number, c: number, s: number, espelho = false, tipo: 'carro' | 'onibus' | 'caminhao' | 'moto' | 'policia' | 'esporte' | 'charrete' | 'calhambeque' | 'redondo' | 'capsula' = 'carro'): void {
  const w = tipo === 'onibus' ? 62 : tipo === 'caminhao' ? 58 : tipo === 'moto' ? 22 : 40;
  const h = tipo === 'onibus' ? 28 : tipo === 'caminhao' ? 30 : tipo === 'esporte' ? 12 : tipo === 'calhambeque' ? 22 : 16;
  objeto(q, Math.round(x), chao - h, w, h, (o) => {
    const m = (i: number, l: number): number => (espelho ? w - i - l : i);
    const r = (i: number, j: number, l: number, a: number, k: number): void => o.ret(m(i, l), j, l, a, k);
    if (tipo === 'onibus') { r(0, 0, 62, 24, c); r(0, 15, 62, 3, s); for (let i = 3; i < 48; i += 9) r(i, 4, 7, 8, 28); r(52, 4, 8, 14, 28); r(0, 0, 62, 2, 6); }
    else if (tipo === 'caminhao') { r(0, 0, 40, 25, 5); r(0, 0, 40, 2, 6); r(6, 8, 28, 6, c); r(42, 8, 16, 17, c); r(47, 11, 9, 6, 28); }
    else if (tipo === 'moto') { r(4, 6, 13, 4, c); r(2, 4, 8, 3, 1); r(15, 1, 2, 8, 4); }
    else if (tipo === 'charrete') { r(4, 2, 20, 9, 12); r(4, 2, 20, 2, 11); r(24, 8, 16, 1, 13); }
    else if (tipo === 'calhambeque') { r(4, 0, 20, 2, 1); r(6, 2, 2, 8, 1); r(21, 2, 2, 8, 1); r(4, 9, 22, 9, c); r(25, 11, 13, 7, c); r(4, 15, 34, 2, s); r(37, 11, 2, 3, 20); }
    else if (tipo === 'redondo') { o.elipse(espelho ? 21 : 18, 9, 16, 8, c); r(1, 9, 38, 4, c); r(1, 12, 38, 1, s); r(9, 3, 7, 5, 28); r(18, 3, 8, 5, 28); r(37, 8, 2, 2, 20); }
    else if (tipo === 'capsula') { o.elipse(20, 8, 18, 7, 6); r(3, 9, 34, 4, c); r(8, 3, 24, 6, 28); r(19, 2, 1, 7, 6); r(36, 9, 3, 1, 19); }
    else { r(0, h - 10, 40, 7, c); r(0, h - 5, 40, 2, s); r(8, 0, 21, h - 9, c); r(10, 1, 8, h - 10, 28); r(20, 1, 7, h - 10, 28); r(38, h - 9, 2, 2, 20); r(0, h - 9, 2, 2, 16); if (tipo === 'policia') { r(0, h - 8, 40, 3, 6); r(15, 0, 4, 1, 16); r(19, 0, 4, 1, 26); } }
    for (const i of tipo === 'moto' ? [3, 18] : [8, w - 9]) { o.elipse(espelho ? w - 1 - i : i, h - 4, 3, 3, 0); o.px(espelho ? w - 1 - i : i, h - 4, 5); }
  });
}
/** Quem passa ao fundo: pequeno, andando, sem ser ninguém. */
export function passante(q: Quadro, x: number, chao: number, t: number, semente: number): void {
  const c = [16, 27, 23, 30, 19, 29, 6][semente % 7]!; const p = [8, 10, 11, 12, 13][semente % 5]!; const k = Math.floor(t / 2) % 2;
  const xx = Math.round(x);
  q.ret(xx - 1, chao - 21, 7, 13, 0); q.ret(xx, chao - 23, 5, 5, 0); q.ret(xx + 1, chao - 22, 3, 4, p); q.ret(xx, chao - 24, 5, 2, semente % 3 ? 1 : 12); q.ret(xx, chao - 18, 5, 8, c);
  q.ret(xx + (k ? 0 : 1), chao - 10, 2, 10 - (k ? 2 : 0), 1); q.ret(xx + (k ? 4 : 3), chao - 10, 2, 10 - (k ? 0 : 2), 1);
}
export function gentePassando(q: Quadro, chao: number, t: number, semente: number, n: number): void {
  for (let k = 0; k < n; k++) { const v = 0.35 + sorte(semente, `v${k}`) * 0.4; const ida = k % 2 === 0; const x = ((sorte(semente, `p${k}`) * 240 + t * v) % 240) - 20; passante(q, ida ? x : 200 - x, chao + (k % 3), t + k, Math.floor(sorte(semente, `q${k}`) * 90)); }
}
export function calcada(q: Quadro, y: number, c = 5, s = 4): void {
  q.ret(0, y, q.w, 14, c); for (let x = 0; x < q.w; x += 18) q.ret(x, y, 1, 14, s); q.ret(0, y, q.w, 1, 0); q.ret(0, y + 14, q.w, 2, s); q.ret(0, y + 16, q.w, q.h - y - 16, 2); q.ret(0, y + 16, q.w, 1, 0); for (let x = 8; x < q.w; x += 34) q.ret(x, y + 32, 16, 2, 19);
}
export function letreiro(q: Quadro, x: number, y: number, texto: string, c: number, fundo: number): void {
  const w = texto.length * 4 + 5; objeto(q, x, y, w, 11, (o) => { o.ret(0, 0, w, 11, fundo); escrever(o, 3, 3, texto, c); });
}

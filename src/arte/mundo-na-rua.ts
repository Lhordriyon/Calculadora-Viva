import type { Ctx } from './base.ts';
import * as f from './fora.ts';
import { escrever } from './letras.ts';
import * as m from './moveis.ts';
import { sorte, type Quadro } from './quadro.ts';

/** O que o país e a terra estão vivendo neste ano, visto da calçada. */
export interface Sinais {
  terra?: 'seca' | 'cheia' | 'safra' | 'epidemia';
  fase?: 'expansao' | 'recessao' | 'crise';
  eleicao?: boolean;
  guerra?: boolean;
  chuva?: boolean;
}
export const SINAIS = ['chuva', 'cheia', 'seca', 'safra', 'epidemia', 'expansao', 'recessao', 'crise', 'eleicao', 'guerra'] as const;

const placa = (q: Quadro, x: number, y: number, s: string, c: number, fundo: number): void => { const w = s.length * 4 + 5; m.objeto(q, x, y, w, 11, (o) => { o.ret(0, 0, w, 11, fundo); escrever(o, 3, 3, s, c); }); };

/** Vem depois da rua e antes das pessoas. Tudo fica na faixa que o celular mostra: da linha 64 para baixo, entre 28 e 172. */
export function oMundoNaRua(q: Quadro, s: Sinais, x: Ctx): void {
  const { t, noite } = x;
  if (s.terra === 'seca') {
    // O céu amarela, o chão racha e a poeira roda.
    for (let j = 0; j < 112; j++) for (let i = (j % 2); i < q.w; i += 2) { const c = q.ler(i, j); if (c === 27 || c === 28) q.px(i, j, 20); }
    for (let k = 0; k < 9; k++) { const a = 30 + Math.floor(sorte(k, 'rx') * 140); const b = 134 + Math.floor(sorte(k, 'ry') * 22); q.linha(a, b, a + 5, b + 2, 0); q.linha(a + 5, b + 2, a + 3, b + 6, 0); q.linha(a + 5, b + 2, a + 10, b + 3, 0); }
    { const a = ((t * 1.4) % 220) - 10; for (let k = 0; k < 10; k++) { const g = t / 2 + k; q.px(Math.round(a + Math.cos(g) * (2 + k * 0.7)), 150 - k * 3, k % 2 ? 9 : 10); q.px(Math.round(a + 1 + Math.cos(g + 2) * (2 + k * 0.7)), 150 - k * 3, 10); } }
    m.objeto(q, 34, 112, 14, 16, (o) => { o.ret(0, 0, 14, 16, 27); o.ret(0, 0, 14, 2, 28); o.ret(11, 0, 3, 16, 26); o.ret(3, 9, 6, 1, 6); });
  }
  if (s.terra === 'cheia') {
    // A água sobe até a calçada.
    for (let j = 136; j < q.h; j++) for (let i = 0; i < q.w; i++) if (j > 139 || (i + j + (t >> 1)) % 3) q.px(i, j, j % 5 === 0 ? 27 : 26);
    for (let k = 0; k < 14; k++) q.ret(Math.round((k * 31 + t * (0.6 + (k % 3) * 0.3)) % 220) - 10, 138 + ((k * 7) % 20), 8, 1, 28);
    { const a = Math.round(((t * 0.7) % 240) - 20); m.objeto(q, a, 140 + Math.round(Math.sin(t / 5)), 26, 9, (o) => { for (let j = 0; j < 5; j++) o.ret(j, 4 + j, 26 - j * 2, 1, 12); o.ret(0, 4, 26, 1, 11); o.ret(8, 0, 3, 4, 16); o.ret(14, 1, 3, 3, 19); }); }
  }
  if (s.terra === 'safra') {
    // A feira transborda.
    m.objeto(q, 32, 108, 30, 20, (o) => { for (const [i, j, c] of [[0, 10, 12], [10, 10, 12], [20, 10, 12], [5, 0, 11], [15, 0, 11]] as const) { o.ret(i, j, 10, 10, c); o.ret(i, j, 10, 1, 13); o.ret(i + 1, j + 1, 8, 3, [16, 18, 23, 19, 17][(i + j) % 5]!); for (let k = 2; k < 9; k += 3) o.px(i + k, j + 2, 6); } });
    placa(q, 34, 94, 'SAFRA', 6, 22);
  }
  if (s.terra === 'epidemia') {
    // A tenda do posto, a fila e a faixa.
    m.objeto(q, 30, 96, 34, 32, (o) => { for (let j = 0; j < 10; j++) o.ret(17 - j * 1.7, j, Math.round(j * 3.4) + 1, 1, j % 3 ? 6 : 5); o.ret(1, 10, 2, 22, 4); o.ret(31, 10, 2, 22, 4); o.ret(3, 10, 28, 3, 6); o.ret(15, 15, 4, 12, 16); o.ret(11, 19, 12, 4, 16); });
    for (let k = 0; k < 3; k++) { f.passante(q, 70 + k * 9, 127, 0, k * 13 + 5); q.ret(71 + k * 9, 107, 3, 2, 6); }
  }
  if (s.fase === 'crise' || s.fase === 'recessao') {
    // A porta fechou: a placa de aluga, a porta de aço e o papel no vento.
    const duas = s.fase === 'crise';
    m.objeto(q, 34, 100, 22, 27, (o) => { o.ret(0, 0, 22, 27, 3); for (let j = 1; j < 27; j += 3) o.ret(0, j, 22, 1, 2); o.ret(9, 23, 4, 3, 19); });
    placa(q, 33, 88, 'ALUGA', 16, 6);
    if (duas) { m.objeto(q, 138, 100, 22, 27, (o) => { o.ret(0, 0, 22, 27, 3); for (let j = 1; j < 27; j += 3) o.ret(0, j, 22, 1, 2); o.linha(3, 5, 18, 22, 12); o.linha(18, 5, 3, 22, 12); }); placa(q, 136, 88, 'VENDE', 16, 6); }
    for (let k = 0; k < (duas ? 6 : 3); k++) { const a = Math.round((k * 47 + t * (1.1 + k * 0.2)) % 230) - 10; const b = 128 + ((k * 11) % 24) + Math.round(Math.sin(t / 3 + k) * 2); q.ret(a, b, 3, 2, 6); q.px(a + 1, b + 2, 5); }
  }
  if (s.fase === 'expansao') {
    // A obra nova: o guindaste que gira, o prédio que sobe e a faixa.
    m.objeto(q, 128, 78, 30, 50, (o) => { o.ret(0, 0, 30, 50, 4); for (let j = 4; j < 50; j += 9) { o.ret(0, j, 30, 1, 3); for (let i = 3; i < 28; i += 8) o.ret(i, j + 2, 5, 5, noite ? 19 : 2); } for (let i = 0; i < 30; i += 5) o.ret(i, 0, 1, 50, 12); });
    q.ret(120, 60, 2, 68, 19); q.ret(120, 60, 2, 68, 0); q.ret(121, 60, 1, 68, 19);
    { const g = Math.sin(t / 20) * 20; q.linha(101, 64, 121 + 34, 64, 0); q.linha(101, 65, 121 + 34, 65, 19); const px = Math.round(138 + g); q.linha(px, 66, px, 80, 0); m.objeto(q, px - 4, 80, 8, 6, (o) => o.ret(0, 0, 8, 6, 12)); }
    placa(q, 131, 66, 'OBRA', 1, 19);
  }
  if (s.eleicao) {
    // As bandeirinhas de campanha, o carro de som e os santinhos no chão.
    for (let i = 0; i < q.w; i += 7) { const y = 68 + Math.round(Math.sin(i / 32) * 4) + (((t >> 2) + i) % 14 === 0 ? 1 : 0); q.linha(i, y, i + 7, 68 + Math.round(Math.sin((i + 7) / 32) * 4), 0); for (let j = 0; j < 5; j++) q.ret(i + 1 + (j >> 1), y + 1 + j, 5 - j, 1, [16, 19, 27, 23][(i / 7) % 4]!); }
    for (let k = 0; k < 12; k++) q.ret(30 + Math.floor(sorte(k, 'sx') * 140), 132 + Math.floor(sorte(k, 'sy') * 24), 3, 2, k % 3 ? 6 : 20);
    { const a = Math.round(((t * 1.1) % 300) - 60); f.carro(q, a, 146, 6, 5); m.objeto(q, a + 8, 121, 22, 9, (o) => { o.ret(0, 2, 8, 6, 2); o.ret(8, 0, 3, 9, 3); o.ret(11, 2, 8, 6, 2); o.ret(19, 0, 3, 9, 3); }); if ((t >> 1) % 2) { q.px(a + 34, 122, 0); q.px(a + 36, 125, 0); q.px(a + 34, 128, 0); } }
  }
  if (s.guerra) {
    // Os aviões em formação, os sacos de areia e o holofote.
    for (let k = 0; k < 3; k++) { const a = Math.round(((t * 2.6) % 320) - 60) - k * 16; m.objeto(q, a, 68 + k * 7, 16, 6, (o) => { o.ret(0, 2, 16, 2, 2); o.ret(6, 0, 4, 6, 2); o.ret(0, 0, 3, 3, 2); }); }
    m.objeto(q, 30, 116, 36, 12, (o) => { for (let j = 0; j < 3; j++) for (let i = j * 3; i < 36 - j * 3; i += 9) { o.ret(i, 8 - j * 4, 9, 4, 10); o.ret(i, 8 - j * 4, 9, 1, 9); } });
    if (noite) for (let j = 0; j < 60; j++) q.trama(Math.round(150 - j * (0.5 + Math.sin(t / 14) * 0.5)) - (j >> 3), 124 - j, 4 + (j >> 2), 1, 20, 3);
  }
  if (s.chuva || s.terra === 'cheia') {
    // A chuva na frente de tudo, e as poças.
    if (s.terra !== 'cheia') for (let k = 0; k < 6; k++) { const a = 34 + Math.floor(sorte(k, 'px') * 130); const b = 136 + Math.floor(sorte(k, 'py') * 20); q.ret(a, b, 10, 1, 27); q.ret(a + 2, b + 1, 6, 1, 27); if ((t + k * 3) % 9 < 2) q.ret(a + 3, b - 1, 4, 1, 28); }
    for (let k = 0; k < 120; k++) { const a = Math.floor(sorte(k, 'cx') * 230) - 10; const b = (Math.floor(sorte(k, 'cy') * 170) + t * 11) % 170; const i = a - (b >> 3); q.px(i, b, k % 4 ? 28 : 6); q.px(i, b + 1, 28); q.px(i - 1, b + 2, 28); q.px(i - 1, b + 3, 27); }
  }
}

import type { Ctx } from './base.ts';
import { BANDEIRAS } from './bandeiras.ts';
import * as f from './fora.ts';
import * as m from './moveis.ts';
import { Quadro, sorte } from './quadro.ts';

/** Os conjuntos de paisagem e arquitetura: todo país cai em um deles. */
export const CONJUNTOS = ['norte', 'caribe', 'andes', 'mediterraneo', 'europa_do_norte', 'europa_do_leste', 'deserto', 'savana', 'sul_da_asia', 'extremo_oriente', 'pacifico'] as const;
export type Conjunto = (typeof CONJUNTOS)[number];
const MEDITERRANEO = 'ESP PRT ITA GRC CYP HRV MLT SMR MCO VAT AND ALB MNE';
const LESTE = 'LVA EST LTU POL CZE SVK HUN ROU SVN MKD BGR MDA UKR SRB RUS BLR BIH GEO ARM';
const SECO = 'MAR DZA LBY EGY TUN NER MRT TCD SDN MLI';
export function conjuntoDe(iso: string, regiao: string): Conjunto {
  if (iso === 'CAN' || iso === 'USA') return 'norte';
  if (MEDITERRANEO.includes(iso)) return 'mediterraneo';
  if (LESTE.includes(iso)) return 'europa_do_leste';
  if (SECO.includes(iso)) return 'deserto';
  return ({ norte: 'caribe', sul: 'andes', europa: 'europa_do_norte', oriente: 'deserto', saara: 'savana', austral: 'savana', asia: 'sul_da_asia', extremo: 'extremo_oriente', oceania: 'pacifico' } as Record<string, Conjunto>)[regiao] ?? 'europa_do_norte';
}

const COR: Record<string, number> = { r: 16, m: 15, w: 6, b: 26, B: 25, g: 22, G: 23, y: 19, o: 18, k: 0, s: 27, l: 28, p: 30, c: 29, n: 12, a: 5 };
/** A bandeira em 24 × 16, da receita: as faixas (h ou v), e por cima o triângulo, a cruz, o cantão, o disco e a estrela. */
export function bandeira(iso: string): Quadro {
  const q = new Quadro(24, 16, 6);
  const [base = 'h:w', ...por] = (BANDEIRAS[iso] ?? 'h:gyb').split(' ');
  const [jeito, cores = 'w'] = base.split(':');
  const n = cores.length;
  if (jeito === 'v') [...cores].forEach((c, i) => q.ret(Math.round((i * 24) / n), 0, Math.ceil(24 / n), 16, COR[c]!));
  else if (jeito === 'd') for (let j = 0; j < 16; j++) for (let i = 0; i < 24; i++) q.px(i, j, COR[cores[Math.min(n - 1, Math.floor(((i + (15 - j) * 1.5) / 47) * n))]!]!);
  else [...cores].forEach((c, i) => q.ret(0, Math.round((i * 16) / n), 24, Math.ceil(16 / n), COR[c]!));
  for (const p of por) {
    const k = p[0]!; const c = COR[p[1]!] ?? 6; const c2 = COR[p[2] ?? ''] ?? c;
    if (k === 't') for (let j = 0; j < 16; j++) q.ret(0, j, 10 - Math.round(Math.abs(j - 7.5) * 1.25), 1, c);
    if (k === '+') { q.ret(7, 0, 4, 16, c); q.ret(0, 6, 24, 4, c); if (p[2]) { q.ret(8, 0, 2, 16, c2); q.ret(0, 7, 24, 2, c2); } }
    if (k === 'x') { q.ret(10, 0, 4, 16, c); q.ret(0, 6, 24, 4, c); }
    if (k === 'q') { q.ret(10, 3, 4, 10, c); q.ret(7, 6, 10, 4, c); }
    if (k === 'c') { q.ret(0, 0, 11, 8, c); if (p[2]) for (let i = 0; i < 9; i++) q.px(1 + (i % 3) * 4, 1 + Math.floor(i / 3) * 3, c2); }
    if (k === 'u') { q.ret(0, 0, 11, 8, 25); q.linha(0, 0, 10, 7, 6); q.linha(10, 0, 0, 7, 6); q.ret(4, 0, 3, 8, 6); q.ret(0, 3, 11, 2, 6); q.ret(5, 0, 1, 8, 16); q.ret(0, 4, 11, 1, 16); }
    if (k === 'o') q.elipse(12, 8, 4, 4, c);
    if (k === 'O') q.elipse(9, 8, 4, 4, c);
    if (k === '*') { const x = p[2] && COR[p[2]] === undefined ? Number(p[2]) * 3 : 12; q.px(x, 5, c); q.ret(x - 2, 6, 5, 1, c); q.ret(x - 1, 7, 3, 1, c); q.px(x - 1, 8, c); q.px(x + 1, 8, c); }
    if (k === 'L') { const x = p[2] ? 5 : 11; const f0 = q.recorte(0, 0, 24, 16); q.elipse(x, 8, 4, 4, c); for (let j = 4; j < 13; j++) for (let i = x; i < x + 6; i++) if (((i - x - 2) / 3.6) ** 2 + ((j - 8) / 3.6) ** 2 <= 1) q.px(i, j, f0.ler(i, j)); q.ret(x + 4, 7, 2, 2, c); }
    if (k === '|') q.ret(0, 0, 7, 16, c);
    if (k === '/') { for (let i = 0; i < 24; i++) q.ret(i, 13 - Math.round(i * 0.62), 1, 5, c); if (p[2]) for (let i = 0; i < 24; i++) q.ret(i, 14 - Math.round(i * 0.62), 1, 3, c2); }
    if (k === 'X') for (let i = 0; i < 24; i++) { q.ret(i, Math.round((i * 15) / 23) - 1, 1, 3, c); q.ret(i, 15 - Math.round((i * 15) / 23) - 1, 1, 3, c); }
    if (k === '=') { q.ret(0, 7, 24, 2, c); }
    if (k === 'D') { for (let j = 0; j < 13; j++) { const w = Math.round((6.5 - Math.abs(j - 6)) * 1.7); q.ret(12 - w, 2 + j, w * 2, 1, 19); } q.elipse(12, 8, 3, 3, 26); q.ret(9, 7, 6, 1, 6); }
    if (k === 'F') { q.ret(9, 4, 7, 7, c); q.ret(11, 2, 3, 11, c); q.px(9, 3, c); q.px(15, 3, c); }
  }
  return q;
}

/** O que cada país tem na rua que o vizinho não tem. */
const DETALHES = ['barco', 'chafariz', 'bicicletas', 'feira', 'estatua', 'torre', 'vaso', 'bonde', 'cavalo', 'musica', 'moinho', 'farol', 'fruta', 'guardasol', 'arco', 'relogio'] as const;
export function detalheDe(iso: string, conjunto: Conjunto): (typeof DETALHES)[number] {
  const irmaos = Object.keys(BANDEIRAS).sort();
  return DETALHES[(irmaos.indexOf(iso) * 5 + CONJUNTOS.indexOf(conjunto) * 3 + 160) % DETALHES.length]!;
}
function detalhe(q: Quadro, d: (typeof DETALHES)[number], x: number, y: number, t: number): void {
  const o = (w: number, h: number, g: (o: Quadro) => void): void => m.objeto(q, x - (w >> 1), y - h, w, h, g);
  switch (d) {
    case 'barco': o(30, 22, (k) => { k.ret(2, 16, 26, 4, 12); k.ret(4, 20, 22, 2, 13); k.ret(14, 0, 1, 16, 12); for (let j = 0; j < 13; j++) k.ret(16, 1 + j, 2 + (j >> 1), 1, 6); }); break;
    case 'chafariz': o(30, 14, (k) => { k.ret(0, 6, 30, 8, 4); k.ret(2, 6, 26, 3, 28); k.ret(13, 0, 4, 6, 5); }); for (let i = 0; i < 9; i++) { const a = (t + i * 3) % 12; q.ret(x + Math.round((i - 4) * a * 0.24), y - 15 - Math.round(a * 1.4 - a * a * 0.11), 1, 2, 28); } break;
    case 'bicicletas': for (const i of [-9, 5]) { q.elipse(x + i, y - 4, 4, 4, 0); q.elipse(x + i, y - 4, 3, 3, 5); q.elipse(x + i + 9, y - 4, 4, 4, 0); q.elipse(x + i + 9, y - 4, 3, 3, 5); q.linha(x + i, y - 4, x + i + 4, y - 10, i < 0 ? 16 : 26); q.linha(x + i + 4, y - 10, x + i + 9, y - 4, i < 0 ? 16 : 26); } break;
    case 'feira': o(34, 26, (k) => { for (let i = 0; i < 34; i += 6) { k.ret(i, 0, 3, 8, 16); k.ret(i + 3, 0, 3, 8, 6); } k.ret(1, 8, 2, 18, 12); k.ret(31, 8, 2, 18, 12); k.ret(3, 16, 28, 10, 11); for (let i = 5; i < 30; i += 5) k.elipse(i, 15, 2, 2, [18, 16, 23, 19, 31][i % 5]!); }); break;
    case 'estatua': o(16, 40, (k) => { k.ret(0, 28, 16, 12, 4); k.ret(4, 10, 8, 18, 22); k.elipse(8, 6, 3, 3, 22); k.linha(11, 12, 15, 2, 22); k.ret(5, 12, 2, 14, 23); }); break;
    case 'torre': o(16, 60, (k) => { for (let j = 0; j < 60; j++) { const w = 1 + j * j * 0.0021; k.ret(Math.round(8 - w), j, 2, 1, 3); k.ret(Math.round(7 + w), j, 2, 1, 3); if (j % 6 === 0) k.ret(Math.round(8 - w), j, Math.round(w * 2), 1, 3); } }); break;
    case 'vaso': m.vaso(q, x - 12, y, 18); m.vaso(q, x + 3, y, 27); break;
    case 'bonde': o(46, 28, (k) => { k.ret(0, 4, 46, 20, 19); k.ret(0, 16, 46, 3, 16); for (let i = 3; i < 42; i += 8) k.ret(i, 7, 6, 7, 28); k.ret(4, 2, 38, 2, 12); for (const i of [9, 36]) k.elipse(i, 25, 2, 2, 1); k.linha(23, 0, 28, 3, 0); }); break;
    case 'cavalo': o(34, 28, (k) => { k.ret(8, 10, 18, 9, 11); k.ret(22, 2, 6, 12, 11); k.ret(26, 3, 7, 5, 11); k.ret(22, 1, 2, 9, 13); for (const i of [8, 12, 20, 24]) k.ret(i, 19, 2, 9 - ((t >> 3) + i) % 2, 12); k.ret(5, 10, 3, 10, 13); k.px(29, 4, 0); }); break;
    case 'musica': f.passante(q, x - 8, y, 0, 3); o(14, 18, (k) => { k.elipse(5, 12, 5, 5, 18); k.elipse(5, 12, 1, 1, 0); k.linha(7, 8, 13, 0, 12); }); q.ret(x + 10 + ((t >> 1) % 6), y - 26 - (t % 14), 2, 3, 0); break;
    case 'moinho': o(20, 40, (k) => { for (let j = 10; j < 40; j++) k.ret(6 - Math.floor(j / 9), j, 8 + Math.floor(j / 9) * 2, 1, 6); for (let j = 0; j < 10; j++) k.ret(8 - (j >> 1), j, 4 + j, 1, 12); }); for (let i = 0; i < 4; i++) { const a = t / 10 + (i * Math.PI) / 2; for (const e of [0, 1]) q.linha(x + e, y - 30, Math.round(x + Math.cos(a) * 16) + e, Math.round(y - 30 + Math.sin(a) * 16), 11); } break;
    case 'farol': o(18, 54, (k) => { for (let j = 12; j < 54; j++) k.ret(5 - Math.floor(j / 14), j, 9 + Math.floor(j / 14) * 2, 1, Math.floor(j / 8) % 2 ? 16 : 6); k.ret(4, 4, 11, 8, (t >> 3) % 2 ? 20 : 19); k.ret(5, 0, 9, 4, 1); }); break;
    case 'fruta': o(30, 16, (k) => { k.ret(0, 6, 30, 10, 11); k.ret(14, 6, 2, 10, 12); for (let i = 3; i < 29; i += 5) k.elipse(i, 5, 2, 3, i < 14 ? 18 : 23); }); break;
    case 'guardasol': o(30, 30, (k) => { for (let j = 0; j < 9; j++) k.ret(14 - Math.round(Math.sqrt(j) * 4.6), j, Math.round(Math.sqrt(j) * 9.2) + 2, 1, j % 4 < 2 ? 29 : 6); k.ret(14, 9, 2, 21, 12); k.ret(6, 20, 18, 2, 11); }); break;
    case 'arco': o(44, 46, (k) => { k.ret(0, 0, 44, 46, 9); k.ret(0, 0, 44, 4, 10); k.ret(0, 10, 44, 2, 10); const v = k.recorte(0, 0, 44, 46); v.p.fill(255); for (let j = 18; j < 46; j++) { const w = j < 28 ? Math.round(Math.sqrt(100 - (28 - j) ** 2)) : 10; for (let i = -w; i < w; i++) k.p[j * 44 + 22 + i] = 255; } }); break;
    default: o(12, 48, (k) => { k.ret(4, 12, 4, 36, 21); k.elipse(6, 6, 5, 5, 21); k.elipse(6, 6, 4, 4, 6); k.linha(6, 6, 6, 3, 0); k.linha(6, 6, 8, 7, 0); });
  }
}

export function pais(q: Quadro, iso: string, regiao: string, x: Ctx): void {
  const { t, noite, semente } = x;
  const c = conjuntoDe(iso, regiao);
  const s = (a: string): number => sorte(iso, a);
  switch (c) {
    case 'norte': f.ceu(q, 114, t, noite); for (let k = 0; k < 11; k++) f.predio(q, k * 19 - 4, 114, 19, 40 + Math.floor(s(`a${k}`) * 46), [27, 15, 4, 29][k % 4]!, [26, 13, 3, 21][k % 4]!, noite, semente + k, k % 4 === 0 ? 'antena' : 'reto'); if (iso === 'CAN') for (let i = 0; i < 5; i++) f.arvore(q, 14 + i * 42, 120, t, 'pinheiro', 1); f.calcada(q, 114); f.carro(q, ((t * 2) % 300) - 60, 146, 19, 18); break;
    case 'caribe': f.ceu(q, 80, t, noite); q.ret(0, 78, 200, 18, 29); for (let i = 0; i < 16; i++) q.ret((i * 41 + t) % 200, 80 + ((i * 5) % 14), 8, 1, 28); { let a = -4; for (let k = 0; a < 200; k++) { const w = 24 + Math.floor(s(`w${k}`) * 10); const p = [[31, 30], [19, 18], [28, 27], [23, 22], [17, 16]][(k + Math.floor(s('p') * 5)) % 5]!; f.casinha(q, a, 116, w, p[0]!, p[1]!, k % 2 ? 16 : 18, noite, 28, 'reto'); a += w + 5; } } f.calcada(q, 116, 9, 10); f.arvore(q, 24, 122, t, 'palmeira'); f.arvore(q, 176, 122, t, 'palmeira'); f.carro(q, ((t * 1.3) % 300) - 60, 146, 28, 27); break;
    case 'andes': f.ceu(q, 112, t, noite); f.pico(q, 36, 110, 60, 66, 4, 3); f.pico(q, 110, 110, 70, 78, 4, 3); f.pico(q, 180, 110, 60, 58, 4, 3); { let a = -4; for (let k = 0; a < 200; k++) { const w = 26 + Math.floor(s(`w${k}`) * 10); f.casinha(q, a, 116, w, [9, 6, 10][k % 3]!, [10, 5, 11][k % 3]!, 16, noite, 22); a += w + 4; } } m.chao(q, 116, 'cimento', 9, 10); break;
    case 'mediterraneo': f.ceu(q, 90, t, noite); q.ret(0, 84, 200, 12, 26); f.morro(q, 60, 112, 110, 46, 22); for (let k = 0; k < 18; k++) { const a = Math.floor(s(`x${k}`) * 180); const y = 78 + (k >> 1) * 4; f.casinha(q, a, y, 16, 6, 5, iso === 'GRC' || iso === 'CYP' ? 27 : 16, noite, 13, iso === 'GRC' || iso === 'CYP' ? 'reto' : 'duas'); } for (const i of [18, 60, 150, 184]) m.objeto(q, i, 76, 9, 42, (o) => { for (let j = 0; j < 38; j++) o.ret(4 - Math.round(Math.sin((j / 38) * Math.PI) * 3), j, 1 + Math.round(Math.sin((j / 38) * Math.PI) * 6), 1, 21); o.ret(4, 38, 2, 4, 12); }); m.chao(q, 116, 'ladrilho', 20, 9); break;
    case 'europa_do_norte': f.ceu(q, 112, t, noite, 'cinza'); { let a = -4; for (let k = 0; a < 200; k++) { const w = 20 + Math.floor(s(`w${k}`) * 6); const p = [[15, 13], [18, 16], [6, 5], [26, 25], [22, 21], [10, 11]][(k + Math.floor(s('p') * 6)) % 6]!; f.casinha(q, a, 112, w, p[0]!, p[1]!, 3, noite, 40 + Math.floor(s(`h${k}`) * 14), 'alto'); q.ret(a + 6, 78, 7, 8, 6); q.ret(a + 7, 79, 5, 6, noite ? 19 : 28); a += w + 3; } } q.ret(0, 112, 200, 12, 26); for (let i = 0; i < 14; i++) q.ret((i * 29 + (t >> 1)) % 200, 114 + ((i * 3) % 9), 7, 1, 28); f.calcada(q, 124, 5, 4); break;
    case 'europa_do_leste': f.ceu(q, 112, t, noite, 'cinza'); for (const i of [0, 30, 150, 178]) f.predio(q, i, 114, 28, 56, 5, 4, noite, semente + i); m.objeto(q, 66, 44, 78, 70, (o) => { o.ret(0, 40, 78, 30, 6); for (const [i, k, h] of [[8, 16, 18], [31, 27, 0], [55, 19, 18]] as const) { o.ret(i + 3, h + 18, 12, 60, 6); for (let j = 0; j < 17; j++) { const w = j < 6 ? j * 0.4 : Math.sin(((j - 5) / 13) * Math.PI) * 8 + 1; o.ret(Math.round(i + 9 - w), h + j, Math.round(w * 2) + 1, 1, j % 4 === 0 ? 19 : k); } o.ret(i + 7, h + 26, 4, 9, noite ? 19 : 26); } o.ret(34, 54, 11, 16, 12); }); m.chao(q, 114, 'cimento', 6, 5); for (let i = 0; i < 40; i++) q.px((i * 37 + Math.round(Math.sin((t + i) / 6) * 3)) % 200, (i * 23 + t) % 150, 6); break;
    case 'deserto': f.ceu(q, 100, t, noite, 'quente'); f.morro(q, 40, 116, 90, 40, 19); f.morro(q, 150, 116, 100, 50, 18); if (iso === 'EGY') for (const [a, h] of [[70, 40], [120, 52]] as const) f.pico(q, a, 110, h, h, 20, 19, false); if (['ARE', 'QAT', 'KWT', 'BHR', 'SAU', 'ISR'].includes(iso)) for (let k = 0; k < 7; k++) f.predio(q, 40 + k * 18, 112, 14, 36 + Math.floor(s(`a${k}`) * 44), 28, 27, noite, semente + k, k % 2 ? 'antena' : 'reto'); { let a = -4; for (let k = 0; a < 200; k++) { const w = 26 + Math.floor(s(`w${k}`) * 12); m.objeto(q, a, 84 + Math.floor(s(`y${k}`) * 14), w, 40, (o) => { o.ret(0, 0, w, 40, k % 2 ? 9 : 10); for (let i = 0; i < w; i += 6) o.ret(i, 0, 3, 3, k % 2 ? 10 : 11); o.ret(5, 10, 5, 7, 13); o.ret(w - 10, 10, 5, 7, 13); }); a += w - 2; } } m.chao(q, 116, 'cimento', 20, 9); f.arvore(q, 22, 124, t, 'palmeira'); { const a = Math.round(230 - ((t * 0.6) % 280)); m.objeto(q, a, 98, 34, 28, (o) => { o.ret(6, 8, 20, 9, 10); o.elipse(16, 7, 5, 5, 10); o.ret(2, 3, 4, 10, 10); o.ret(0, 2, 6, 4, 10); for (const i of [7, 11, 21, 24]) o.ret(i, 17, 2, 11, 11); o.ret(11, 4, 10, 4, 16); }); } break;
    case 'savana': f.ceu(q, 104, t, noite, 'tarde'); if (s('z') < 0.55) for (let k = 0; k < 8; k++) f.predio(q, 20 + k * 21, 106, 16, 22 + Math.floor(s(`a${k}`) * 34), [6, 27, 9][k % 3]!, [5, 26, 10][k % 3]!, noite, semente + k); else f.pico(q, 130, 106, 90, 50, 30, 1, s('n') < 0.3); m.chao(q, 102, 'grama', 19, 18); for (const [a, k] of [[30, 1], [88, 2], [168, 3]] as const) m.objeto(q, a - 15, 86, 31, 32, (o) => { o.ret(4, 14, 23, 18, 10); o.ret(12, 20, 7, 12, 13); for (let j = 0; j < 14; j++) o.ret(15 - j, j, j * 2 + 1, 1, j % 3 ? 18 : 11); o.ret(4, 16, 23, 1, k % 2 ? 16 : 6); }); f.arvore(q, 130, 120, t, 'baoba'); m.chao(q, 118, 'terra', 10, 11); break;
    case 'sul_da_asia': f.ceu(q, 110, t, noite, 'quente'); f.pico(q, 60, 112, 90, 74, 27, 26); f.pico(q, 160, 112, 80, 60, 27, 26); { let a = -6; for (let k = 0; a < 200; k++) { const w = 32; const p = [[18, 16], [31, 30], [19, 18], [29, 21]][(k + Math.floor(s('p') * 4)) % 4]!; m.objeto(q, a, 64 + (k % 2) * 8, w, 54, (o) => { o.ret(0, 6, w, 48, p[0]!); for (let i = 0; i < w; i += 5) o.ret(i, 3, 3, 3, p[1]!); o.elipse(16, 6, 6, 6, 6); for (const i of [4, 18]) { o.elipse(i + 5, 20, 4, 5, p[1]!); o.ret(i + 1, 20, 9, 9, p[1]!); o.ret(i + 3, 20, 5, 8, noite ? 19 : 25); } o.ret(11, 36, 11, 18, 12); }); a += w + 2; } } for (let i = 0; i < 20; i++) { const y = 70 + Math.round(Math.sin(i / 3) * 5); m.objeto(q, i * 10, y, 6, 6, (o) => o.ret(0, 0, 6, 6, [16, 6, 23, 19, 26][i % 5]!)); } m.chao(q, 118, 'ladrilho', 9, 10); break;
    case 'extremo_oriente': f.ceu(q, 110, t, noite, noite ? 'claro' : 'tarde'); if (s('v') < 0.6) f.pico(q, 100, 112, 90, 66, 27, 26); for (let k = 0; k < 4; k++) f.predio(q, [0, 24, 154, 178][k]!, 114, 22, 50 + Math.floor(s(`a${k}`) * 26), [2, 25, 3, 30][k]!, 1, true, semente + k); m.objeto(q, 72, 38, 60, 78, (o) => { for (let k = 0; k < 4; k++) { const w = 26 + k * 10; const y = k * 18; o.ret(30 - (w >> 1) + 4, y + 7, w - 8, 12, k % 2 ? 6 : 8); for (let j = 0; j < 7; j++) o.ret(30 - (w >> 1) + 4 - Math.round(j * 0.7), y + j, w - 8 + Math.round(j * 1.4), 1, 16); o.ret(30 - (w >> 1), y + 6, 2, 1, 16); for (let i = 0; i < w - 14; i += 7) o.ret(30 - (w >> 1) + 7 + i, y + 10, 4, 6, noite ? 19 : 12); } }); for (const [i, y, k] of [[14, 74, 31], [36, 66, 29], [160, 70, 19], [182, 80, 16]] as const) m.objeto(q, i, y, 9, 26, (o) => { o.ret(0, 0, 9, 26, k); for (let j = 3; j < 24; j += 6) { o.ret(2, j, 5, 1, 6); o.ret(4, j - 1, 1, 4, 6); o.ret(2, j + 2, 5, 1, (t >> 2) % 5 === j % 5 ? k : 6); } }); f.arvore(q, 52, 122, t, 'cerejeira'); f.arvore(q, 148, 120, t, 'cerejeira'); m.chao(q, 116, 'cimento', 4, 3); for (let i = 0; i < 14; i++) q.ret((i * 31 + (t >> 1) + Math.round(Math.sin((t + i * 9) / 7) * 4)) % 200, (i * 27 + t) % 140, 2, 1, 31); break;
    default: f.ceu(q, 84, t, noite); if (s('v') < 0.6) { f.pico(q, 130, 86, 60, 48, 22, 21, false); m.fumaca(q, 130, 38, t, 6); } else for (let k = 0; k < 5; k++) f.predio(q, 80 + k * 18, 86, 15, 24 + Math.floor(s(`a${k}`) * 24), 6, 5, noite, semente + k); q.ret(0, 84, 200, 34, 29); for (let i = 0; i < 26; i++) q.ret((i * 37 + (t >> 1)) % 200, 87 + ((i * 7) % 28), 9, 1, 28); for (const a of [10, 58, 146]) { for (const i of [a + 5, a + 24]) q.ret(i, 98, 2, 18, 12); f.casinha(q, a, 104, 30, 11, 12, 19, noite, 14, 'alto'); } q.ret(0, 116, 200, 2, 6); q.ret(0, 118, 200, 42, 20); m.chao(q, 118, 'cimento', 20, 9); f.arvore(q, 28, 128, t, 'palmeira'); f.arvore(q, 178, 126, t, 'palmeira');
  }
  detalhe(q, detalheDe(iso, c), 42 + Math.floor(s('dx') * 18), 134, t);
  f.gentePassando(q, 128, t, semente + 3, 3);
  // A bandeira no mastro, com o vento.
  q.ret(141, 64, 4, 64, 0); q.ret(142, 65, 2, 62, 5); q.px(142, 64, 19);
  const b = bandeira(iso);
  for (let i = 0; i < 24; i++) { const d = Math.round(Math.sin((t + i * 1.4) / 4) * (0.4 + i / 14)); q.ret(145 + i, 66 + d, 1, 18, 0); for (let j = 0; j < 16; j++) q.px(145 + i, 67 + d + j, b.ler(i, j)); }
  q.ret(169, 66 + Math.round(Math.sin((t + 33) / 4) * 2), 1, 18, 0);
}

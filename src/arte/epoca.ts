import type { Ctx } from './base.ts';
import * as f from './fora.ts';
import * as m from './moveis.ts';
import { Quadro, sorte, VAZIO } from './quadro.ts';

/** As onze épocas do jogo (mundo.json › erasDeAntes e eras), cada uma com a sua luz, o seu aparelho, a sua parede e a sua rua. */
export const EPOCAS = ['vela', 'imperio', 'lampiao', 'chamines', 'botoes', 'telas', 'maquinas', 'corpo', 'luz', 'silencio', 'ceu'] as const;
export type Epoca = (typeof EPOCAS)[number];

const anel = (o: Quadro, x: number, y: number, r: number, c: number): void => { for (let k = 0; k < 24; k++) { const a = (k * Math.PI) / 12; o.px(Math.round(x + Math.cos(a) * r), Math.round(y + Math.sin(a) * r), c); } };
const chama = (q: Quadro, x: number, y: number, t: number): void => { const d = t % 6 < 3 ? 0 : 1; q.ret(x, y + 1, 3, 4, 18); q.ret(x + d, y - 1, 2, 4, 19); q.px(x + 1, y + 2, 20); };
const comoda = (q: Quadro, x: number, chao: number, w: number): void => m.objeto(q, x, chao - 22, w, 22, (o) => { o.ret(0, 0, w, 20, 12); o.ret(0, 0, w, 2, 10); o.ret(3, 5, w - 6, 5, 11); o.ret(3, 12, w - 6, 5, 11); o.ret(w >> 1, 7, 2, 1, 19); o.ret(w >> 1, 14, 2, 1, 19); o.ret(2, 20, 3, 2, 13); o.ret(w - 5, 20, 3, 2, 13); });

/** O que junta a família na sala: o castiçal, o relógio, o gramofone, o rádio, a TV de tubo, a tela, e o que vem depois dela. */
export function aparelho(q: Quadro, e: Epoca, x: number, chao: number, t: number, w = 32): void {
  switch (e) {
    case 'vela':
      comoda(q, x, chao, 36); m.objeto(q, x + 5, chao - 28, 14, 6, (o) => { o.ret(0, 1, 14, 5, 15); o.ret(1, 0, 12, 2, 6); });
      m.objeto(q, x + 24, chao - 40, 5, 18, (o) => { o.ret(1, 4, 3, 11, 6); o.ret(0, 15, 5, 3, 19); }); chama(q, x + 25, chao - 41, t); break;
    case 'imperio':
      m.objeto(q, x + 6, chao - 64, 20, 64, (o) => { o.ret(0, 4, 20, 60, 12); o.ret(3, 0, 14, 4, 11); o.elipse(10, 14, 7, 7, 20); o.linha(10, 14, 10, 9, 0); o.linha(10, 14, 10 + Math.round(Math.sin(t / 30) * 4), 14 - Math.round(Math.cos(t / 30) * 4), 0); o.ret(5, 26, 10, 26, 14); const p = Math.round(Math.sin(t / 3) * 3); o.linha(10, 26, 10 + p, 44, 19); o.elipse(10 + p, 45, 2, 2, 19); }); break;
    case 'lampiao':
      comoda(q, x, chao, 34); m.objeto(q, x + 3, chao - 32, 20, 10, (o) => { o.ret(0, 3, 20, 7, 11); o.ret(2, 1, 14, 2, 0); o.px(4 + (t % 8), 1, 19); });
      m.objeto(q, x + 14, chao - 58, 22, 28, (o) => { for (let j = 0; j < 16; j++) { const l = 11 - Math.round(j * 0.55); o.ret(11 - l, j, l * 2, 1, j % 3 ? 19 : 18); } o.elipse(11, 4, 5, 3, 12); o.ret(6, 15, 3, 12, 18); });
      for (let k = 0; k < 2; k++) { const a = (t + k * 10) % 20; q.px(x + 18 + Math.round(Math.sin(a / 2) * 3), chao - 62 - a, 0); q.ret(x + 17 + Math.round(Math.sin(a / 2) * 3), chao - 60 - a, 2, 2, 0); } break;
    case 'chamines':
      comoda(q, x, chao, 36); m.objeto(q, x + 3, chao - 42, 30, 20, (o) => { o.ret(1, 0, 28, 20, 11); o.ret(0, 3, 30, 17, 11); for (let j = 4; j < 15; j += 2) o.ret(3, j, 13, 1, 13); o.ret(19, 4, 8, 6, 20); o.ret(20 + (Math.floor(t / 5) % 6), 4, 1, 6, 16); o.elipse(20, 15, 2, 2, 19); o.elipse(26, 15, 2, 2, 19); });
      for (let k = 0; k < 2; k++) { const a = (t + k * 10) % 20; q.ret(x + 30 + Math.round(Math.sin(a / 2) * 3), chao - 46 - a, 2, 2, 0); q.px(x + 31 + Math.round(Math.sin(a / 2) * 3), chao - 48 - a, 0); } break;
    case 'botoes': m.tvDeTubo(q, x, chao, t); m.objeto(q, x + 30, chao - 12, 16, 12, (o) => { o.ret(0, 0, 16, 12, 1); o.ret(2, 2, 12, 4, 3); o.ret(2, 8, 4, 2, 16); o.ret(8, 8, 6, 2, t % 8 < 4 ? 23 : 22); }); break;
    case 'telas': m.televisao(q, x, chao, t, w); break;
    case 'maquinas':
      m.televisao(q, x, chao, t, w); { const p = Math.abs(((t * 0.8) % 80) - 40); m.objeto(q, Math.round(x - 34 + p), chao + 16, 15, 6, (o) => { o.ret(1, 1, 13, 4, 2); o.ret(3, 0, 9, 1, 4); o.px(7, 2, t % 8 < 4 ? 23 : 28); }); } break;
    case 'corpo':
      m.objeto(q, x, chao - 60, 30, 60, (o) => { o.ret(0, 0, 30, 60, 6); o.ret(3, 3, 24, 48, 28); o.elipse(15, 14, 5, 5, 27); o.ret(10, 20, 11, 16, 27); o.ret(11, 36, 4, 13, 27); o.ret(17, 36, 4, 13, 27); o.ret(3, 4 + (t % 46), 24, 1, 23); o.ret(16, 23, 3, 3, t % 8 < 4 ? 16 : 17); o.ret(4, 54, 12, 2, 23); }); break;
    case 'luz':
      m.objeto(q, x + 2, chao - 12, 30, 12, (o) => { o.ret(0, 0, 30, 12, 5); o.ret(4, 2, 22, 3, 20); }); for (let j = 0; j < 34; j++) q.trama(x + 17 - 4 - (j >> 2), chao - 14 - j, 8 + (j >> 1), 1, 20, 3);
      { const a = t / 5; for (let k = 0; k < 9; k++) { const y = chao - 46 + k * 3; const r = Math.round(9 * Math.sin(((k + 1) * Math.PI) / 10)); q.ret(x + 17 - r, y, r * 2, 2, k % 2 ? 18 : 19); q.ret(x + 17 + Math.round(Math.cos(a + k / 3) * r) - 1, y, 3, 2, 6); } } break;
    case 'silencio':
      m.objeto(q, x, chao - 46, 36, 46, (o) => { o.ret(0, 0, 36, 46, 4); o.ret(2, 2, 32, 30, 29); o.elipse(18, 17, 9, 9, 28); for (let k = 0; k < 3; k++) { const y = 8 + ((k * 9 + (t >> 1)) % 24); o.ret(6 + k * 9, y, 5, 2, 6); } o.ret(2, 32, 32, 12, 21); for (let i = 4; i < 32; i += 5) o.elipse(i, 32, 3, 3, i % 2 ? 23 : 22); }); break;
    default:
      m.objeto(q, x + 6, chao - 10, 24, 10, (o) => { o.ret(0, 2, 24, 8, 2); o.ret(4, 0, 16, 2, 28); }); q.elipse(x + 18, chao - 32, 9, 9, 0); q.elipse(x + 18, chao - 32, 8, 8, 17); q.elipse(x + 16, chao - 35, 4, 3, 18); q.ret(x + 13, chao - 29, 10, 1, 16);
      for (const [r, v, c] of [[15, 6, 28], [20, 11, 19]] as const) { const a = t / v; q.elipse(Math.round(x + 18 + Math.cos(a) * r), Math.round(chao - 32 + Math.sin(a) * r * 0.45), 2, 2, c); }
  }
}

/** A luz do teto na época: a vela e o lampião penduram, a lâmpada chega, e depois o teto inteiro acende. */
export function luzDoTeto(q: Quadro, e: Epoca, x: number, t: number, acesa: boolean, comp = 34): void {
  if (e === 'vela' || e === 'imperio') { q.ret(x, 0, 1, comp - 6, 12); m.objeto(q, x - 9, comp - 6, 19, 5, (o) => { o.ret(0, 2, 19, 3, 12); o.ret(2, 0, 3, 3, 6); o.ret(14, 0, 3, 3, 6); }); if (acesa) { chama(q, x - 7, comp - 11, t); chama(q, x + 5, comp - 11, t + 3); } return; }
  if (e === 'lampiao') { q.linha(x, 0, x, comp - 6, 0); m.objeto(q, x - 5, comp - 6, 11, 16, (o) => { o.ret(3, 0, 5, 3, 18); o.ret(1, 3, 9, 9, acesa ? 20 : 28); o.ret(0, 12, 11, 4, 16); }); if (acesa) chama(q, x - 1, comp, t); return; }
  if (EPOCAS.indexOf(e) < 7) return m.lampada(q, x, t, acesa, comp);
  m.objeto(q, x - 26, 24, 52, 4, (o) => o.ret(0, 0, 52, 4, acesa ? 6 : 4)); if (acesa) for (let j = 0; j < 12; j++) q.trama(x - 26 - j, 29 + j, 52 + j * 2, 1, 20, 4);
}

/** Os lugares livres na parede de cada uma das dez casas. O primeiro é do objeto da época; os outros, do que a pessoa comprou. */
export const VAGAS: readonly (readonly (readonly [number, number])[])[] = [
  [[118, 70], [140, 70], [62, 82], [84, 82], [164, 70]], [[36, 80], [58, 80], [80, 80], [102, 80], [60, 54]], [[116, 66], [36, 76], [58, 76], [92, 78], [12, 76]], [[140, 66], [34, 74], [58, 74], [98, 84], [10, 74]], [[132, 66], [52, 66], [31, 66], [54, 46], [31, 46]],
  [[146, 74], [52, 62], [75, 62], [75, 84]], [[82, 62], [14, 62], [37, 62], [60, 62], [37, 82], [60, 82]], [[92, 70], [24, 64], [126, 63], [24, 84]], [[74, 64], [27, 64], [50, 64], [27, 84], [50, 84]], [[118, 63], [63, 63], [118, 85], [64, 85], [90, 52]],
];
/** Um objeto pequeno na parede, que só existe naquela época. */
export function paredeDaEpoca(q: Quadro, e: Epoca, nivel: number, t: number): void {
  const v = VAGAS[nivel]?.[0];
  if (!v) return;
  const [x, y] = v;
  if (e === 'vela') { m.objeto(q, x + 3, y + 6, 9, 10, (o) => { o.ret(3, 0, 3, 6, 6); o.ret(0, 6, 9, 4, 18); }); chama(q, x + 6, y + 2, t); return; }
  m.objeto(q, x, y, 16, 18, (o) => {
    switch (e) {
      case 'imperio': o.elipse(8, 9, 7, 8, 19); o.elipse(8, 9, 5, 6, 12); o.elipse(8, 7, 2, 3, 9); o.ret(5, 11, 7, 4, 1); break;
      case 'lampiao': o.ret(2, 0, 12, 12, 12); o.elipse(8, 6, 4, 4, 6); o.linha(8, 6, 8, 3, 0); o.linha(8, 6, 10, 6, 0); o.elipse(8 + Math.round(Math.sin(t / 3) * 3), 15, 2, 2, 19); break;
      case 'chamines': o.ret(0, 0, 16, 18, 6); o.ret(0, 0, 16, 5, 16); for (let j = 7; j < 17; j += 3) for (let i = 2; i < 14; i += 3) o.ret(i, j, 2, 1, j === 13 && i === 8 ? 16 : 3); break;
      case 'botoes': o.ret(0, 0, 16, 18, 30); o.elipse(8, 7, 4, 4, 19); o.ret(3, 12, 10, 2, 6); o.ret(5, 15, 6, 1, 31); break;
      case 'telas': o.ret(0, 0, 16, 18, 6); o.ret(2, 2, 12, 11, 27); o.elipse(6, 9, 2, 3, 9); o.elipse(11, 9, 2, 3, 11); o.ret(2, 11, 12, 2, 22); break;
      case 'maquinas': o.elipse(8, 9, 7, 7, 1); anel(o, 8, 9, 5, [28, 27, 31, 28][Math.floor(t / 3) % 4]!); o.ret(7, 8, 2, 2, 6); break;
      case 'corpo': o.ret(0, 0, 16, 18, 1); { for (let i = 0; i < 14; i++) o.px(1 + i, 8 + (((i + t) % 12) === 4 ? -4 : ((i + t) % 12) === 5 ? 3 : 0), 23); o.ret(3, 13, 4, 2, 16); o.ret(9, 13, 4, 2, 28); } break;
      case 'luz': o.ret(0, 0, 16, 18, 25); for (let j = 0; j < 18; j += 6) for (let i = 0; i < 16; i += 5) o.ret(i + 1, j + 1, 4, 4, (i + j + (t >> 1)) % 9 < 3 ? 27 : 26); break;
      case 'silencio': o.ret(0, 0, 16, 18, 12); for (let k = 0; k < 9; k++) o.elipse(2 + (k % 3) * 6, 3 + Math.floor(k / 3) * 6, 3, 3, [22, 23, 24][k % 3]!); o.px(5, 8, 31); o.px(12, 13, 19); break;
      default: o.elipse(8, 9, 7, 8, 4); o.elipse(8, 9, 5, 6, 0); o.px(5, 6, 6); o.px(11, 12, 28); o.px(10, 5, 6); o.elipse(8, 13, 4, 3, 27); break;
    }
  });
}

/** Desenha só onde ainda é céu: do alto de cada coluna até o primeiro contorno, o que chega fica atrás das casas. */
function noCeu(q: Quadro, ate: number, desenhar: (o: Quadro) => void): void {
  const o = new Quadro(q.w, ate);
  desenhar(o);
  for (let x = 0; x < q.w; x++) for (let y = 0; y < ate; y++) { const c = q.ler(x, y); if (c === 0 || (c >= 7 && c <= 16) || (c >= 21 && c <= 24)) break; const n = o.ler(x, y); if (n !== VAZIO) q.px(x, y, n); }
}

/** O que passa no céu de cada época. Vem depois da cidade e fica atrás dela. */
export function ceuDaEpoca(q: Quadro, e: Epoca, x: Ctx): void {
  const { t, noite } = x;
  const anda = (v: number, w: number, d = 0): number => Math.round(((t * v + d) % (q.w + w * 2)) - w);
  const atras = e === 'chamines' || e === 'luz' || e === 'ceu';
  const pintar = (o: Quadro): void => {
    switch (e) {
      case 'vela': for (let k = 0; k < 5; k++) { const a = anda(0.6, 20, k * 13); const y = 68 + ((k * 7) % 16); const b = (t + k) % 6 < 3 ? -1 : 1; o.linha(a, y, a - 3, y + b * 2, 1); o.linha(a, y, a + 3, y + b * 2, 1); } break;
      case 'imperio': { const a = anda(0.4, 24); m.objeto(o, a, 62 + Math.round(Math.sin(t / 10) * 2), 22, 30, (b) => { for (let i = -10; i <= 10; i++) { const h = Math.round(10 * Math.sqrt(1 - (i / 11) ** 2)); b.ret(11 + i, 10 - h, 1, h * 2, [16, 6, 19][Math.floor((i + 12) / 4) % 3]!); } b.linha(5, 18, 9, 24, 13); b.linha(17, 18, 13, 24, 13); b.ret(8, 24, 7, 6, 11); }); break; }
      case 'lampiao': { const a = anda(0.5, 60); m.objeto(o, a, 66, 58, 18, (b) => { b.elipse(29, 7, 28, 7, 5); b.ret(4, 7, 50, 2, 4); b.ret(0, 2, 6, 11, 16); b.ret(22, 14, 14, 4, 12); for (let i = 24; i < 35; i += 4) b.ret(i, 15, 2, 2, 20); }); break; }
      case 'chamines': for (const [a, h] of [[50, 48], [100, 54], [150, 46]] as const) { m.objeto(o, a, 112 - h, 9, h, (b) => { b.ret(0, 0, 9, h, 16); b.ret(6, 0, 3, h, 15); b.ret(0, 3, 9, 3, 6); }); for (let k = 0; k < 5; k++) { const s = (t + k * 8) % 40; o.elipse(a + 5 + Math.round(s * 0.5), 110 - h - Math.round(s * 0.5), 2 + (s >> 3), 2 + (s >> 4), noite ? 2 : 3); } } break;
      case 'botoes': { const a = anda(1.1, 80); m.objeto(o, a + 46, 66, 24, 12, (b) => { b.ret(2, 5, 20, 4, 16); b.ret(8, 2, 9, 2, 6); b.ret(8, 9, 9, 2, 6); b.ret(1, 1, 4, 6, 16); b.ret(23, t % 2 ? 3 : 5, 1, 6, 5); }); o.linha(a + 38, 73, a + 46, 73, 0); m.objeto(o, a, 68, 38, 10, (b) => { b.ret(0, 0, 38, 10, 20); for (let i = 3; i < 34; i += 6) b.ret(i, 3 + (i % 2), 4, 4, 16); }); break; }
      case 'telas': { const a = anda(1.6, 60); for (let i = 0; i < 40; i++) o.trama(a - i, 73, 1, 2, 6, 2 + (i >> 4)); m.objeto(o, a, 68, 26, 10, (b) => { b.ret(3, 4, 21, 4, 6); b.ret(1, 0, 4, 5, 26); b.ret(10, 7, 8, 3, 4); }); break; }
      case 'maquinas': for (let k = 0; k < 3; k++) { const a = anda(0.9 + k * 0.3, 20, k * 80); const y = 66 + k * 10 + Math.round(Math.sin(t / 5 + k)); m.objeto(o, a, y, 17, 13, (b) => { b.ret(0, t % 2, 6, 1, 3); b.ret(11, (t + 1) % 2, 6, 1, 3); b.ret(2, 2, 13, 3, 1); b.ret(5, 6, 7, 6, 10); b.ret(8, 6, 1, 6, 19); }); } break;
      case 'corpo': for (let k = 0; k < 2; k++) { const a = anda(1.3, 30, k * 130); m.objeto(o, a, 66 + k * 16, 28, 14, (b) => { b.ret(2, 3, 24, 10, 6); b.ret(18, 4, 8, 5, 28); b.ret(8, 5, 6, 2, 16); b.ret(10, 3, 2, 6, 16); b.ret(0, t % 2, 10, 1, 3); b.ret(17, (t + 1) % 2, 10, 1, 3); b.ret(3, 12, 3, 1, t % 4 < 2 ? 16 : 27); }); } break;
      case 'luz': for (const [a, h, r] of [[52, 44, 13], [100, 50, 15], [148, 42, 12]] as const) { o.ret(a, 112 - h, 2, h, 6); o.ret(a + 2, 112 - h, 1, h, 4); for (let k = 0; k < 3; k++) { const g = t / 6 + (k * Math.PI * 2) / 3; const px = Math.round(a + Math.cos(g) * r); const py = Math.round(112 - h + Math.sin(g) * r); o.linha(a, 112 - h, px, py, 6); o.linha(a + 1, 112 - h, px + 1, py, 5); } o.elipse(a, 112 - h, 2, 2, 4); } break;
      case 'silencio': o.linha(0, 64, q.w, 76, 1); for (let k = 0; k < 3; k++) { const a = anda(0.6, 16, k * 78); m.objeto(o, a, 67 + Math.round((a * 12) / 200), 18, 14, (b) => { b.ret(8, 0, 2, 4, 2); b.ret(0, 4, 18, 10, [16, 19, 29][k]!); b.ret(2, 6, 14, 4, 28); }); } break;
      default: { for (let y = 0; y < 112; y++) { o.px(140, y, 6); o.px(142, y, 6); if (y % 6 === 0) o.px(141, y, 28); } const s = (t * 0.8) % 120; m.objeto(o, 135, Math.round(108 - s), 12, 9, (b) => { b.ret(0, 0, 12, 9, 19); b.ret(2, 2, 8, 3, 28); }); o.elipse(64, 80, 11, 11, noite ? 6 : 5); o.elipse(60, 76, 3, 3, 4); o.elipse(69, 85, 2, 2, 4); for (const [i, j] of [[62, 85], [66, 77], [71, 79]] as const) o.ret(i, j, 2, 1, (t + i) % 9 < 6 ? 19 : 18); o.ret(52, 81, 26, 1, 28); }
    }
  };
  if (atras) noCeu(q, 112, pintar); else pintar(q);
}

/** O que está na calçada em cada época, dos dois lados de quem está na cena. */
export function calcadaDaEpoca(q: Quadro, e: Epoca, x: Ctx): void {
  const { t, noite, semente } = x;
  switch (e) {
    case 'vela': m.objeto(q, 138, 96, 30, 28, (o) => { o.ret(5, 9, 18, 9, 4); o.ret(20, 3, 5, 10, 4); o.ret(23, 4, 6, 4, 4); o.ret(21, 0, 1, 4, 3); o.ret(24, 0, 1, 4, 3); for (const k of [6, 10, 17, 21]) o.ret(k, 18, 2, 10, 3); o.ret(7, 5, 13, 9, 11); o.ret(7, 5, 13, 1, 12); o.ret(3, 9 + (t % 8 < 4 ? 0 : 1), 2, 7, 3); }); break;
    case 'imperio': f.poste(q, 50, 126, noite, true); f.poste(q, 150, 126, noite, true); break;
    case 'lampiao': { const a = Math.round(((t * 1.1) % 330) - 90); m.objeto(q, a, 100, 74, 34, (o) => { o.ret(2, 4, 70, 26, 22); o.ret(0, 2, 74, 3, 20); o.ret(2, 20, 70, 2, 19); for (let i = 5; i < 66; i += 11) { o.ret(i, 8, 8, 10, noite ? 20 : 28); o.ret(i + 2, 11, 4, 7, [11, 8, 13][(i >> 3) % 3]!); } o.ret(35, 0, 2, 3, 1); o.elipse(14, 31, 3, 3, 0); o.elipse(60, 31, 3, 3, 0); }); q.linha(0, 84, q.w, 84, 0); q.linha(a + 36, 101, a + 40, 85, 0); break; }
    case 'chamines': f.poste(q, 46, 126, noite); q.linha(0, 74, 46, 76, 0); q.linha(46, 76, 200, 70, 0); m.objeto(q, 136, 94, 26, 32, (o) => { o.ret(0, 0, 26, 7, 16); o.ret(2, 7, 22, 25, 22); o.ret(4, 9, 18, 9, 6); for (let i = 5; i < 20; i += 5) o.ret(i, 10, 4, 6, [20, 5, 28][(i / 5 - 1) % 3]!); o.ret(4, 20, 18, 9, 21); }); break;
    case 'botoes': m.objeto(q, 142, 92, 15, 36, (o) => { o.ret(6, 12, 3, 24, 3); o.elipse(7, 7, 7, 7, 18); o.elipse(8, 9, 5, 5, 1); o.ret(6, 7, 4, 6, 26); }); break;
    case 'telas': m.objeto(q, 132, 88, 30, 38, (o) => { o.ret(0, 0, 30, 4, 2); o.ret(2, 4, 2, 34, 3); o.ret(12, 6, 16, 26, 1); o.ret(13, 7, 14, 24, [27, 31, 19, 23][Math.floor(t / 16) % 4]!); o.elipse(20, 16, 4, 4, 6); o.ret(15, 24, 10, 2, 6); }); break;
    case 'maquinas': { const a = Math.round(((t * 0.8) % 250) - 24); m.objeto(q, a, 108, 20, 17, (o) => { o.ret(0, 3, 20, 10, 6); o.ret(0, 9, 20, 2, 18); o.ret(14, 5, 5, 3, 1); o.px(16, 6, 28); o.ret(4, 0, 1, 3, 2); o.ret(3, 0, 4, 2, 16); for (const i of [3, 9, 15]) o.elipse(i, 14, 2, 2, 1); }); break; }
    case 'corpo': { const a = ((t * 1.6) % 250) - 24; f.passante(q, a, 126, t * 2, semente + 1); for (const i of [0, 4]) q.ret(Math.round(a) + i, 118, 2, 8, 28); m.objeto(q, 140, 92, 20, 34, (o) => { o.ret(0, 0, 20, 26, 6); o.ret(3, 3, 14, 14, 23); o.ret(8, 5, 4, 10, 6); o.ret(5, 8, 10, 4, 6); o.ret(8, 26, 4, 8, 3); }); break; }
    case 'luz': for (const a of [48, 152]) { q.ret(a, 88, 2, 38, 0); m.objeto(q, a - 11, 80, 24, 9, (o) => { o.ret(0, 0, 24, 9, 25); for (let i = 1; i < 23; i += 6) { o.ret(i, 1, 5, 3, 26); o.ret(i, 5, 5, 3, (i + t) % 11 < 3 ? 28 : 27); } }); if (noite) for (let j = 0; j < 34; j += 2) q.trama(a - 4 - (j >> 2), 92 + j, 10 + (j >> 1), 1, 20, 3); } break;
    case 'silencio': m.chao(q, 131, 'grama', 23, 22); for (let k = 0; k < 16; k++) { const a = Math.floor(sorte(k, 'jx') * q.w); const b = 134 + Math.floor(sorte(k, 'jy') * 22); q.ret(a, b, 2, 3, 22); q.ret(a - 1, b - 2 + (((t >> 3) + k) % 2), 4, 2, [16, 19, 31, 6, 30][k % 5]!); } f.arvore(q, 44, 130, t, 'ipe', 1); f.arvore(q, 158, 130, t, 'cerejeira'); break;
    default: for (let k = 0; k < 3; k++) { const a = Math.round(((t * (1.5 + k * 0.4) + k * 90) % 280) - 40); m.objeto(q, a, 68 + k * 11 + Math.round(Math.sin(t / 8 + k) * 2), 24, 9, (o) => { o.elipse(12, 5, 11, 3, [6, 31, 29][k]!); o.elipse(12, 3, 5, 3, 28); o.ret(3, 7, 3, 1, 19); o.ret(18, 7, 3, 1, 19); }); }
  }
}
/** O que anda na rua. De ruas quietas em diante, não anda carro. */
export const carroDaEpoca = (e: Epoca, k: number): NonNullable<Parameters<typeof f.carro>[6]> | null =>
  e === 'vela' || e === 'imperio' ? (k ? null : 'charrete') : e === 'lampiao' ? (k ? null : 'calhambeque') : e === 'chamines' ? (k === 1 ? 'onibus' : 'redondo') : e === 'silencio' || e === 'ceu' ? null : ['maquinas', 'corpo', 'luz'].includes(e) ? (k === 1 ? 'onibus' : 'capsula') : k === 1 ? 'onibus' : 'carro';

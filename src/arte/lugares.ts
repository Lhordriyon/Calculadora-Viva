import { EPOCAS, type Epoca } from './epoca.ts';
import { type Ctx, horizonte, LARGURA, RODAPE } from './base.ts';
import * as f from './fora.ts';
import { escrever, larguraDe } from './letras.ts';
import * as m from './moveis.ts';
import type { Quadro } from './quadro.ts';

/** Os cenários de trabalho, um para cada família de ofício, e os outros lugares por onde uma vida passa. */
const placa = (q: Quadro, x: number, y: number, s: string, c: number, fundo: number): void => { const w = larguraDe(s) + 8; m.objeto(q, x - (w >> 1), y, w, 11, (o) => { o.ret(0, 0, w, 11, fundo); escrever(o, 4, 3, s, c); }); };
const cidadeNaJanela = (x: Ctx) => (o: Quadro): void => horizonte(o, x.t, x.semente, x.noite, x.cidade);
const ceuDe = (x: Ctx): number => (x.noite ? 25 : 28);
const relogio = (q: Quadro, cx: number, cy: number, t: number): void => { q.elipse(cx, cy, 8, 8, 0); q.elipse(cx, cy, 7, 7, 6); const a = t / 60; q.linha(cx, cy, Math.round(cx + Math.sin(a) * 5), Math.round(cy - Math.cos(a) * 5), 0); q.linha(cx, cy, cx + 3, cy + 1, 16); };
const computador = (q: Quadro, x: number, chao: number, t: number, era: Epoca): void => {
  m.objeto(q, x, chao - 40, 46, 40, (o) => { o.ret(0, 18, 46, 4, 10); o.ret(2, 22, 42, 18, 12); o.ret(4, 24, 14, 6, 11); o.ret(4, 32, 14, 6, 11); o.ret(10, 27, 3, 1, 19); });
  const n = EPOCAS.indexOf(era);
  if (n < 2) { m.objeto(q, x + 8, chao - 27, 18, 5, (o) => { o.ret(0, 1, 18, 4, 6); o.ret(3, 2, 10, 1, 3); }); m.objeto(q, x + 31, chao - 30, 7, 8, (o) => o.ret(0, 2, 7, 6, 25)); q.linha(x + 35, chao - 30, x + 41, chao - 42, 6); q.linha(x + 36, chao - 30, x + 42, chao - 41, 5); }
  else if (n === 4) { m.objeto(q, x + 9, chao - 44, 26, 21, (o) => { o.ret(0, 0, 26, 18, 9); o.ret(3, 2, 20, 13, 1); for (let j = 0; j < 4; j++) o.ret(4, 4 + j * 3, 4 + ((j * 5 + (t >> 3)) % 12), 1, 23); o.ret(7, 18, 12, 3, 10); }); }
  else if (n >= 8) { m.objeto(q, x + 14, chao - 25, 18, 3, (o) => o.ret(0, 0, 18, 3, 28)); for (let j = 0; j < 20; j++) q.trama(x + 9, chao - 47 + j, 28, 1, 28, 2); for (let i = 0; i < 6; i++) { const h = 4 + ((i * 7 + (t >> 2)) % 11); q.ret(x + 11 + i * 4, chao - 29 - h, 3, h, [29, 23, 19, 31, 27, 18][i]!); } }
  else if (n < 4) m.objeto(q, x + 12, chao - 34, 20, 13, (o) => { o.ret(0, 4, 20, 9, 1); o.ret(4, 0, 12, 5, 6); for (let i = 3; i < 17; i += 3) o.ret(i, 8, 2, 1, 5); });
  else { m.objeto(q, x + 10, chao - 42, 24, 18, (o) => { o.ret(0, 0, 24, 18, 2); o.ret(2, 2, 20, 12, 25); for (let j = 0; j < 4; j++) o.ret(3, 3 + j * 3, 5 + ((j * 7 + (t >> 3)) % 12), 1, [28, 23, 19, 28][j]!); }); q.ret(x + 20, chao - 24, 4, 2, 2); m.objeto(q, x + 36, chao - 27, 5, 5, (o) => o.ret(0, 0, 5, 5, 16)); }
};
const prateleira = (q: Quadro, x: number, chao: number, w: number, h: number, s: number, antiga = false): void => m.objeto(q, x, chao - h, w, h, (o) => { if (antiga) { o.ret(0, 0, w, h, 12); for (let j = 0; j < h - 8; j += 14) { o.ret(1, j + 1, w - 2, 12, 11); for (let i = 2; i < w - 6; i += 7) { const k = (i * 7 + j * 3 + s) % 5; if (k === 0) { o.ret(i, j + 5, 5, 8, 6); o.ret(i + 1, j + 3, 3, 2, 12); } else if (k === 1) { o.ret(i, j + 7, 6, 6, 10); o.ret(i, j + 7, 6, 1, 9); } else if (k === 2) { o.ret(i + 1, j + 4, 3, 9, 22); o.ret(i + 2, j + 2, 1, 2, 22); } else if (k === 3) { o.elipse(i + 3, j + 9, 3, 4, 18); o.ret(i + 2, j + 4, 3, 2, 12); } else o.ret(i, j + 9, 6, 4, [16, 26, 6][(i + j) % 3]!); } o.ret(0, j + 13, w, 2, 13); } return; } o.ret(0, 0, w, h, 5); for (let j = 0; j < h - 8; j += 14) { o.ret(1, j + 1, w - 2, 12, 3); for (let i = 2; i < w - 4; i += 5) { const k = (i * 7 + j * 3 + s) % 11; const a = 5 + (k % 5); o.ret(i, j + 13 - a, 4, a, [16, 19, 23, 27, 31, 18, 29, 6, 17, 22, 26][k]!); o.ret(i + 1, j + 14 - (a >> 1) - 1, 2, 1, 6); } o.ret(0, j + 13, w, 2, 4); } });
const maca = (q: Quadro, x: number, chao: number): void => m.objeto(q, x, chao - 26, 62, 26, (o) => { o.ret(0, 6, 62, 8, 6); o.ret(0, 12, 62, 2, 28); o.ret(1, 2, 14, 6, 28); o.ret(18, 4, 42, 5, 27); o.ret(3, 14, 2, 10, 4); o.ret(56, 14, 2, 10, 4); o.elipse(4, 24, 1, 1, 1); o.elipse(57, 24, 1, 1, 1); });
const monitor = (q: Quadro, x: number, y: number, t: number): void => m.objeto(q, x, y, 34, 22, (o) => { o.ret(0, 0, 34, 22, 3); o.ret(2, 2, 30, 16, 1); let a = 11; for (let i = 0; i < 28; i++) { const f0 = (i + t * 2) % 14; const b = f0 === 4 ? 6 : f0 === 5 ? 15 : f0 === 6 ? 9 : 11; o.linha(3 + i, a, 3 + i + (a === b ? 0 : 0), b, 23); a = b; } o.ret(26, 4, 3, 3, (t >> 2) % 2 ? 16 : 15); });

type Desenho = (q: Quadro, x: Ctx) => void;
/** Antes de 1930: sem motor na rua, sem tela, sem gás encanado. */
const deAntes = (x: Ctx): boolean => EPOCAS.indexOf(x.era) < 3;
const fogaoALenha = (q: Quadro, x: number, chao: number, t: number): void => m.objeto(q, x, chao - 30, 50, 30, (o) => { o.ret(0, 4, 50, 26, 12); for (let j = 8; j < 30; j += 6) o.ret(0, j, 50, 1, 11); for (let i = 6 + ((0) % 2) * 6; i < 50; i += 12) o.ret(i, 4, 1, 26, 11); o.ret(0, 0, 50, 5, 3); o.ret(16, 14, 18, 12, 0); o.ret(18, 16, 14, 10, (t >> 1) % 2 ? 18 : 19); o.ret(21 + ((t >> 1) % 3) * 2, 18, 4, 8, 16); o.elipse(12, 0, 6, 3, 1); o.elipse(36, 0, 7, 3, 2); });
const sacas = (q: Quadro, x: number, chao: number): void => { for (const [i, j, c] of [[0, 0, 10], [15, 0, 9], [7, -10, 10]] as const) m.objeto(q, x + i, chao - 13 + j, 15, 13, (o) => { o.elipse(7, 7, 7, 6, c); o.ret(5, 0, 5, 3, c); o.ret(5, 2, 5, 1, 12); o.ret(4, 7, 7, 1, 11); }); };

/** O bar sem a mesa da cerveja: o da roda de samba, em que criança também canta. */
export const salaoDoBar = (q: Quadro, x: Ctx): void => {
  m.parede(q, RODAPE, 'azulejo', 23, 22); q.ret(0, 0, LARGURA, 62, 20); m.chao(q, RODAPE, 'ladrilho', 16, 9); q.ret(20, 58, 78, 3, 12); for (let i = 0; i < 12; i++) m.objeto(q, 23 + i * 6, 44, 4, 14, (o) => { o.ret(1, 0, 2, 5, [22, 11, 28][i % 3]!); o.ret(0, 5, 4, 9, [22, 11, 28][i % 3]!); o.ret(0, 8, 4, 3, 6); }); placa(q, 140, 34, 'BAR DO ZÉ', 20, 15); m.tvDeTubo(q, 154, 84, x.t);
  m.objeto(q, 14, RODAPE - 26, 92, 32, (o) => { o.ret(0, 0, 92, 5, 11); o.ret(0, 5, 92, 27, 12); for (let i = 4; i < 90; i += 14) o.ret(i, 9, 10, 18, 13); }); m.lampada(q, 84, x.t, true, 22);
};

export const LUGARES = {
  // ---- os dezesseis cenários de trabalho
  loja: (q, x) => {
    m.parede(q, RODAPE, 'lisa', 20, 19); m.chao(q, RODAPE, 'ladrilho', 6, 5); prateleira(q, 12, RODAPE + 2, 56, 72, 1, deAntes(x)); prateleira(q, 74, RODAPE + 2, 50, 72, 5, deAntes(x));
    placa(q, 100, 26, x.epoca === 'antiga' ? 'ARMAZÉM' : 'OFERTA', 6, 16);
    m.objeto(q, 132, RODAPE - 24, 54, 34, (o) => { o.ret(0, 6, 54, 28, 27); o.ret(0, 6, 54, 3, 6); o.ret(0, 28, 54, 6, 26); o.ret(8, 0, 14, 7, 2); o.ret(10, 1, 10, 3, (x.t >> 3) % 2 ? 23 : 22); });
    if (deAntes(x)) { q.ret(134, RODAPE - 30, 52, 13, 0); m.objeto(q, 150, RODAPE - 38, 22, 21, (o) => { o.ret(10, 2, 2, 18, 3); o.ret(4, 18, 14, 3, 3); const d = Math.round(Math.sin(x.t / 9) * 2); o.linha(2, 5 + d, 19, 5 - d, 3); o.ret(0, 11 + d, 6, 2, 19); o.ret(15, 11 - d, 6, 2, 19); o.linha(2, 5 + d, 2, 11 + d, 3); o.linha(19, 5 - d, 19, 11 - d, 3); }); q.ret(132, RODAPE - 18, 54, 28, 12); q.ret(132, RODAPE - 18, 54, 3, 13); sacas(q, 34, RODAPE + 30); return; }
    const p = x.t % 40; q.ret(134 + p, RODAPE - 21, 5, 4, 18); q.ret(134 + ((p + 20) % 40), RODAPE - 22, 4, 5, 23);
  },
  cozinha: (q, x) => {
    m.parede(q, RODAPE, 'azulejo', 6, 28); m.chao(q, RODAPE, 'ladrilho', 5, 2); if (deAntes(x)) { fogaoALenha(q, 28, RODAPE + 6, x.t); m.objeto(q, 156, RODAPE - 44, 30, 50, (o) => { o.ret(0, 0, 30, 50, 12); o.ret(0, 0, 30, 3, 13); for (const j of [5, 27]) { o.ret(3, j, 11, 19, 11); o.ret(16, j, 11, 19, 11); o.px(12, j + 9, 19); o.px(17, j + 9, 19); } }); } else { m.fogao(q, 26, RODAPE + 6, x.t); m.fogao(q, 52, RODAPE + 6, x.t + 11); m.geladeira(q, 160, RODAPE + 6, 5, 4); }
    m.objeto(q, 24, 34, 58, 16, (o) => { for (let j = 0; j < 16; j++) o.ret(12 - Math.round(j * 0.7), j, 34 + Math.round(j * 1.5), 1, j > 12 ? 3 : 4); });
    q.ret(92, 54, 58, 2, 3); for (let i = 0; i < 5; i++) { const a = 96 + i * 11; q.ret(a + 2, 56, 1, 4, 3); q.elipse(a + 2, 64, 4, 4, i % 2 ? 2 : 18); q.elipse(a + 2, 64, 2, 2, i % 2 ? 3 : 19); }
    m.mesa(q, 98, RODAPE + 10, 52, 'nada'); q.elipse(110, RODAPE - 9, 6, 2, 6); q.elipse(110, RODAPE - 11, 4, 2, 17); q.elipse(132, RODAPE - 9, 6, 2, 6); q.elipse(132, RODAPE - 11, 4, 2, 23); m.fumaca(q, 110, RODAPE - 14, x.t, 3);
    if (x.t % 24 < 5) for (let i = 0; i < 6; i++) q.ret(60 + i * 2, RODAPE - 24 - ((i * 5 + x.t) % 9), 2, 6, i % 2 ? 18 : 19);
  },
  obra: (q, x) => {
    f.ceu(q, RODAPE, x.t, x.noite); f.predio(q, 8, RODAPE, 26, 58, 4, 3, x.noite, 3); m.chao(q, RODAPE, 'terra', 11, 12);
    m.objeto(q, 104, 34, 70, 82, (o) => { for (let j = 0; j < 82; j += 20) { o.ret(0, j, 70, 4, 4); o.ret(0, j + 3, 70, 1, 3); } for (let i = 0; i < 70; i += 22) o.ret(i, 0, 4, 82, 5); for (let y = 44; y < 60; y += 4) for (let i = 4; i < 22; i += 6) o.ret(i + (y % 8 ? 2 : 0), y, 5, 3, 16); });
    const a = Math.round(Math.sin(x.t / 14) * 22); q.ret(64, 26, 3, 90, 19); for (let j = 28; j < 116; j += 6) q.linha(64, j, 66, j + 5, 18); q.ret(28, 26, 86, 3, 19); q.linha(88 + a, 29, 88 + a, 62, 0); m.objeto(q, 80 + a, 62, 17, 5, (o) => o.ret(0, 0, 17, 5, 4));
    for (const i of [18, 150]) m.objeto(q, i, RODAPE + 2, 12, 14, (o) => { for (let j = 0; j < 12; j++) o.ret(6 - (j >> 1), j, 1 + j, 1, j % 5 > 2 ? 6 : 18); o.ret(0, 12, 12, 2, 18); });
  },
  fabrica: (q, x) => {
    m.parede(q, RODAPE, 'tijolo', 12, 13); m.chao(q, RODAPE, 'cimento', 3, 2); for (const i of [20, 84, 148]) m.janela(q, i, 32, 32, 24, ceuDe(x), x.t, 255, cidadeNaJanela(x));
    for (const [cx, cy, r, v] of [[42, 80, 13, 1], [62, 90, 8, -1.6]] as const) { q.elipse(cx, cy, r, r, 0); q.elipse(cx, cy, r - 1, r - 1, 4); for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4 + (x.t / 8) * v; q.ret(Math.round(cx + Math.cos(a) * r) - 1, Math.round(cy + Math.sin(a) * r) - 1, 3, 3, 3); } q.elipse(cx, cy, r >> 2, r >> 2, 1); }
    m.objeto(q, 0, RODAPE - 12, 200, 14, (o) => { o.ret(0, 0, 200, 5, 2); for (let i = 0; i < 210; i += 10) o.elipse(((i + x.t) % 210) - 5, 8, 3, 3, 4); o.ret(0, 11, 200, 3, 1); });
    for (let i = 0; i < 5; i++) { const a = ((i * 44 + x.t) % 230) - 14; m.objeto(q, a, RODAPE - 24, 13, 12, (o) => { o.ret(0, 0, 13, 12, 11); o.ret(5, 0, 3, 12, 10); }); }
    m.fumaca(q, 128, 74, x.t, 5, 4); if (deAntes(x)) m.objeto(q, 114, 70, 30, 36, (o) => { o.ret(0, 6, 30, 30, 2); o.elipse(15, 7, 15, 6, 2); o.elipse(15, 7, 13, 4, 3); for (const i of [2, 27]) for (let j = 10; j < 34; j += 6) o.px(i, j, 4); o.elipse(15, 16, 5, 5, 6); o.linha(15, 16, 15 + Math.round(Math.cos(x.t / 7) * 3), 16 - Math.abs(Math.round(Math.sin(x.t / 7) * 3)), 16); o.ret(8, 25, 14, 9, 0); o.ret(10, 27, 10, 7, (x.t >> 1) % 2 ? 18 : 19); o.ret(12 + ((x.t >> 1) % 3) * 2, 29, 3, 5, 16); }); else m.objeto(q, 116, 76, 26, 30, (o) => { o.ret(0, 0, 26, 30, 22); o.ret(4, 5, 18, 8, 1); o.ret(6, 7, 4 + ((x.t >> 2) % 10), 3, 23); o.ret(5, 18, 4, 4, (x.t >> 3) % 2 ? 16 : 15); o.ret(13, 18, 4, 4, 19); });
  },
  oficina: (q, x) => {
    m.parede(q, RODAPE, 'lisa', 26, 25); m.chao(q, RODAPE, 'cimento', 4, 3); q.elipse(120, RODAPE + 26, 22, 4, 2);
    m.objeto(q, 16, 34, 52, 34, (o) => { o.ret(0, 0, 52, 34, 11); for (let i = 0; i < 6; i++) { o.ret(5 + i * 8, 5, 2, 12 + (i % 3) * 4, 5); o.ret(4 + i * 8, 4, 4, 4, i % 2 ? 16 : 5); } });
    if (deAntes(x)) {
      // A ferraria: a forja acesa, a bigorna e a roda da carroça esperando o aro.
      m.objeto(q, 108, RODAPE - 44, 40, 50, (o) => { o.ret(0, 16, 40, 34, 12); for (let j = 20; j < 50; j += 6) o.ret(0, j, 40, 1, 11); for (let j = 0; j < 16; j++) o.ret(8 - (j >> 1), j, 24 + j, 1, 3); o.ret(8, 24, 24, 14, 0); o.ret(10, 26, 20, 12, (x.t >> 1) % 2 ? 18 : 16); for (let i = 0; i < 4; i++) o.ret(12 + i * 5, 30 - ((x.t + i * 3) % 5), 3, 8, 19); });
      m.fumaca(q, 128, RODAPE - 46, x.t, 5, 3);
      m.objeto(q, 150, RODAPE - 6, 26, 16, (o) => { o.ret(2, 0, 22, 5, 3); o.ret(0, 1, 5, 3, 3); o.ret(8, 5, 10, 5, 2); o.ret(4, 10, 18, 6, 12); });
      m.objeto(q, 70, RODAPE - 20, 30, 30, (o) => { o.elipse(15, 15, 14, 14, 0); o.elipse(15, 15, 13, 13, 12); o.elipse(15, 15, 10, 10, 26); for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4; o.linha(15, 15, Math.round(15 + Math.cos(a) * 11), Math.round(15 + Math.sin(a) * 11), 12); } o.elipse(15, 15, 2, 2, 3); });
      if (x.t % 16 < 6) for (let i = 0; i < 7; i++) q.px(156 + ((i * 7 + x.t * 3) % 15), RODAPE - 14 + ((i * 5 + x.t) % 8), i % 2 ? 19 : 20);
      placa(q, 132, 28, 'FERRARIA', 19, 1);
      return;
    }
    const s = Math.round((Math.sin(x.t / 20) + 1) * 4); q.ret(100, 50, 4, RODAPE - 50, 3); q.ret(158, 50, 4, RODAPE - 50, 3); q.ret(98, RODAPE - 24 - s, 66, 3, 19); f.carro(q, 111, RODAPE - 24 - s, 16, 15);
    for (const [i, k] of [[24, 0], [24, 1], [40, 0]] as const) { q.elipse(i + 8, RODAPE - 6 - k * 8, 9, 5, 0); q.elipse(i + 8, RODAPE - 7 - k * 8, 7, 3, 2); q.elipse(i + 8, RODAPE - 7 - k * 8, 3, 1, 0); }
    if (x.t % 16 < 6) for (let i = 0; i < 7; i++) q.px(130 + ((i * 7 + x.t * 3) % 17), RODAPE - 10 + ((i * 5 + x.t) % 10), i % 2 ? 19 : 20); placa(q, 132, 28, 'OFICINA', 19, 1);
  },
  escritorio: (q, x) => {
    m.parede(q, RODAPE, 'lisa', 28, 27); m.chao(q, RODAPE, 'carpete', 3, 2); m.janela(q, 66, 28, 72, 46, ceuDe(x), x.t, 255, cidadeNaJanela(x)); computador(q, 18, RODAPE + 6, x.t, x.era); computador(q, 138, RODAPE + 6, x.t + 30, x.era); relogio(q, 40, 46, x.t); m.planta(q, 100, RODAPE + 4, x.t, false);
    m.objeto(q, 148, 38, 30, 24, (o) => { o.ret(0, 0, 30, 24, 6); for (const [i, j, c] of [[3, 3, 19], [11, 3, 31], [19, 4, 23], [4, 12, 28], [13, 13, 19]] as const) o.ret(i, j, 6, 6, c); });
  },
  hospital: (q, x) => {
    m.parede(q, RODAPE, 'lisa', 6, 5); q.ret(0, RODAPE - 40, LARGURA, 40, 28); q.ret(0, RODAPE - 41, LARGURA, 2, 29); m.chao(q, RODAPE, 'ladrilho', 6, 5); m.janela(q, 84, 34, 34, 30, ceuDe(x), x.t, 6, cidadeNaJanela(x)); maca(q, 20, RODAPE + 10); if (!deAntes(x)) monitor(q, 26, 52, x.t);
    if (deAntes(x)) m.objeto(q, 64, RODAPE - 20, 22, 26, (o) => { o.ret(0, 6, 22, 3, 12); o.ret(2, 9, 2, 17, 12); o.ret(18, 9, 2, 17, 12); o.elipse(11, 4, 8, 3, 6); o.elipse(11, 3, 6, 2, 27); o.ret(15, 0, 4, 6, 28); }); else {
    q.ret(78, 44, 1, RODAPE - 38, 3); q.ret(74, 44, 9, 1, 3); m.objeto(q, 73, 46, 7, 12, (o) => { o.ret(0, 0, 7, 12, 6); o.ret(0, 4 + ((x.t >> 5) % 5), 7, 7, 17); }); q.linha(76, 58, 72, 92, 16); }
    m.porta(q, 146, RODAPE + 1, 6, 5); m.objeto(q, 128, 40, 13, 13, (o) => { o.ret(0, 0, 13, 13, 6); o.ret(5, 2, 3, 9, 16); o.ret(2, 5, 9, 3, 16); });
  },
  escola: (q, x) => {
    m.parede(q, RODAPE, 'lisa', 20, 19); m.chao(q, RODAPE, 'tabua', 10, 11); m.objeto(q, 44, 30, 96, 48, (o) => { o.ret(0, 0, 96, 48, 11); o.ret(3, 3, 90, 40, 22); o.ret(3, 3, 90, 2, 21); escrever(o, 10, 11, '2+2:4', 6, 2); escrever(o, 58, 10, 'ABC', 20); o.linha(58, 22, 84, 22, 6); o.elipse(70, 32, 6, 6, 5); o.elipse(70, 32, 5, 5, 22); o.ret(8, 44, 10, 2, 6); });
    m.janela(q, 150, 32, 32, 40, ceuDe(x), x.t, 255, cidadeNaJanela(x)); relogio(q, 28, 42, x.t);
    for (const i of [14, 54, 138]) m.objeto(q, i, RODAPE - 16, 28, 24, (o) => { o.ret(0, 4, 28, 4, 10); o.ret(3, 8, 2, 16, 3); o.ret(23, 8, 2, 16, 3); o.ret(5, 1, 9, 3, i === 54 ? 16 : 27); });
    m.objeto(q, 98, RODAPE - 20, 34, 24, (o) => { o.ret(0, 4, 34, 20, 12); o.ret(0, 4, 34, 3, 11); o.elipse(27, 2, 2, 2, 16); o.ret(4, 1, 10, 3, 26); });
  },
  quartel: (q, x) => {
    m.parede(q, RODAPE, 'lisa', 27, 26); q.ret(0, RODAPE - 30, LARGURA, 30, 25); m.chao(q, RODAPE, 'ladrilho', 4, 3); m.objeto(q, 130, 34, 50, 82, (o) => { o.ret(0, 0, 50, 82, 1); for (let i = 3; i < 50; i += 7) o.ret(i, 0, 3, 82, 4); o.ret(0, 36, 50, 4, 4); });
    m.objeto(q, 24, 34, 44, 30, (o) => { o.ret(0, 0, 44, 30, 11); o.ret(2, 2, 40, 26, 9); o.ret(5, 5, 8, 10, 6); o.ret(17, 5, 8, 10, 6); o.ret(29, 6, 9, 9, 19); o.linha(9, 10, 33, 20, 16); o.ret(16, 18, 10, 7, 28); }); computador(q, 26, RODAPE + 6, x.t, x.era);
    const g = x.t % 8 < 4; q.ret(92, 30, 16, 5, 0); q.ret(93, 31, 7, 3, g ? 16 : 15); q.ret(100, 31, 7, 3, g ? 26 : 28); placa(q, 100, 42, x.epoca === 'antiga' ? 'GUARDA' : 'POLÍCIA', 6, 25);
  },
  tribunal: (q, x) => {
    m.parede(q, RODAPE, 'painel', 12, 13); m.chao(q, RODAPE, 'carpete', 16, 15); m.coluna(q, 14, RODAPE + 1); m.coluna(q, 170, RODAPE + 1);
    q.ret(99, 30, 3, 26, 19); q.ret(82, 32, 37, 2, 19); const b = Math.round(Math.sin(x.t / 12) * 2); for (const [i, k] of [[83, b], [117, -b]] as const) { q.linha(i, 34, i - 5, 44 + k, 18); q.linha(i, 34, i + 5, 44 + k, 18); q.ret(i - 6, 44 + k, 13, 2, 19); }
    m.objeto(q, 46, RODAPE - 44, 108, 46, (o) => { o.ret(0, 0, 108, 6, 11); o.ret(3, 6, 102, 40, 12); for (let i = 8; i < 100; i += 24) { o.ret(i, 12, 18, 28, 13); o.ret(i + 2, 14, 14, 24, 12); } }); m.objeto(q, 126, RODAPE - 50, 14, 6, (o) => { o.ret(0, 3, 14, 3, 13); o.ret(5, 0, 8, 3, 11); });
  },
  laboratorio: (q, x) => {
    m.parede(q, RODAPE, 'azulejo', 6, 5); m.chao(q, RODAPE, 'ladrilho', 28, 6); m.objeto(q, 10, RODAPE - 26, 180, 30, (o) => { o.ret(0, 0, 180, 4, 5); o.ret(2, 4, 176, 26, 29); for (let i = 6; i < 170; i += 30) { o.ret(i, 8, 24, 18, 21); o.ret(i + 10, 11, 5, 2, 5); } });
    for (const [i, c] of [[24, 23], [44, 31], [64, 27], [128, 19]] as const) { m.objeto(q, i, RODAPE - 44, 15, 18, (o) => { o.ret(5, 0, 5, 7, 28); for (let j = 0; j < 11; j++) o.ret(5 - (j >> 1), 7 + j, 5 + j, 1, j > 3 ? c : 28); }); const y = (x.t + i) % 12; q.px(i + 6, RODAPE - 30 - y, 6); q.px(i + 8, RODAPE - 28 - ((y + 5) % 12), 6); }
    m.objeto(q, 88, RODAPE - 50, 24, 25, (o) => { o.ret(4, 22, 18, 3, 1); o.ret(18, 6, 3, 17, 3); o.ret(8, 0, 6, 14, 5); o.ret(7, 14, 8, 3, 2); o.ret(6, 18, 12, 2, 4); }); m.objeto(q, 148, 34, 34, 28, (o) => { o.ret(0, 0, 34, 28, 1); for (let i = 0; i < 28; i++) { const a = Math.sin((i + x.t / 2) / 3) * 8; o.px(3 + i, Math.round(14 + a), 23); o.px(3 + i, Math.round(14 - a), 31); if (i % 4 === 0) o.linha(3 + i, Math.round(14 + a), 3 + i, Math.round(14 - a), 3); } }); placa(q, 60, 34, 'PESQUISA', 6, 29);
  },
  banco: (q, x) => {
    if (deAntes(x)) {
      m.parede(q, RODAPE, 'painel', 12, 11); m.chao(q, RODAPE, 'marmore', 4, 3);
      m.objeto(q, 24, RODAPE - 44, 70, 52, (o) => { o.ret(0, 24, 70, 28, 12); o.ret(0, 24, 70, 3, 13); o.ret(0, 0, 70, 3, 19); for (let i = 1; i < 70; i += 5) o.ret(i, 3, 1, 21, 19); o.ret(26, 12, 18, 12, 0); o.ret(27, 13, 16, 11, 11); });
      m.objeto(q, 122, RODAPE - 40, 44, 46, (o) => { o.ret(0, 0, 44, 46, 3); o.ret(3, 3, 38, 40, 2); o.elipse(22, 22, 9, 9, 4); const a = x.t / 12; for (let i = 0; i < 4; i++) o.linha(22, 22, Math.round(22 + Math.cos(a + (i * Math.PI) / 2) * 8), Math.round(22 + Math.sin(a + (i * Math.PI) / 2) * 8), 19); o.ret(36, 10, 3, 6, 19); o.ret(36, 30, 3, 6, 19); });
      placa(q, 134, 62, 'CASA BANCÁRIA', 19, 1);
      return;
    }
    m.parede(q, RODAPE, 'lisa', 1, 0); m.chao(q, RODAPE, 'marmore', 4, 3); m.objeto(q, 24, 28, 152, 46, (o) => { o.ret(0, 0, 152, 46, 25); for (let j = 8; j < 46; j += 9) o.ret(0, j, 152, 1, 26); let a = 30; for (let i = 0; i < 150; i++) { const k = i + (x.t >> 1); const n = Math.round(24 - i * 0.07 + Math.sin(k / 6) * 6 + Math.sin(k / 2.3) * 3); if (i) o.linha(i, a, i, n, n <= a ? 23 : 16); a = n; } });
    q.ret(0, 78, LARGURA, 9, 0); const s = 'ALTA +2%  DOLAR -1%  JUROS 9%  '; escrever(q, -((x.t * 2) % (s.length * 4)), 80, s + s + s, 19); computador(q, 22, RODAPE + 8, x.t, x.era); computador(q, 134, RODAPE + 8, x.t + 20, x.era);
  },
  palco: (q, x) => {
    q.ret(0, 0, LARGURA, RODAPE, 30); for (let i = 0; i < LARGURA; i += 9) q.ret(i, 0, 4, RODAPE, 1); m.chao(q, RODAPE, 'tabua', 12, 13); for (const [cx, k] of [[50, 0], [100, 20], [150, 40]] as const) { const a = Math.sin((x.t + k) / 12) * 26; for (let j = 0; j < 100; j++) { const w = 3 + j * 0.16; q.trama(Math.round(cx + (a * j) / 100 - w), 18 + j, Math.round(w * 2), 1, [20, 28, 31][k / 20]!); } m.objeto(q, cx - 6, 8, 13, 10, (o) => { o.ret(0, 0, 13, 10, 2); o.ret(2, 7, 9, 3, 20); }); }
    for (const i of [8, 168]) m.objeto(q, i, RODAPE - 38, 24, 42, (o) => { o.ret(0, 0, 24, 42, 1); o.elipse(12, 11, 7, 7, 3); o.elipse(12, 11, 3 + ((x.t >> 1) % 2), 3, 2); o.elipse(12, 29, 9, 9, 3); o.elipse(12, 29, 4 + ((x.t >> 1) % 2), 4, 2); }); q.ret(100, RODAPE - 28, 1, 34, 4); q.elipse(100, RODAPE - 30, 2, 3, 3);
  },
  estadio: (q, x) => {
    f.ceu(q, 60, x.t, x.noite); q.ret(0, 46, LARGURA, 48, 3); for (let j = 0; j < 7; j++) for (let i = 0; i < 52; i++) { const o = Math.sin((x.t - i * 2) / 6) > 0.7 ? 2 : 0; q.ret(i * 4 + (j % 2) * 2 - 2, 48 + j * 6 - o, 3, 4, [16, 19, 6, 23, 27, 11, 1][(i * 5 + j * 3) % 7]!); } if (deAntes(x)) { q.ret(0, 92, LARGURA, 10, 12); for (let i = 0; i < LARGURA; i += 9) q.ret(i, 92, 1, 10, 11); } else { q.ret(0, 92, LARGURA, 10, 26); escrever(q, 12, 95, 'GOL!  TRAJETÓRIA  GOL!  VAI  GOL!', 6); } m.chao(q, 102, 'grama', 23, 22); for (let i = 0; i < LARGURA; i += 40) q.trama(i, 103, 20, 57, 22, 3); q.ret(0, 112, LARGURA, 1, 6);
    if (!deAntes(x)) for (const i of [20, 176]) { q.ret(i, 16, 3, 80, 4); m.objeto(q, i - 8, 14, 19, 11, (o) => { o.ret(0, 0, 19, 11, 2); for (let k = 0; k < 4; k++) for (let l = 0; l < 2; l++) o.ret(2 + k * 4, 2 + l * 4, 3, 3, 20); }); } m.objeto(q, 72, 72, 56, 36, (o) => { o.ret(0, 0, 56, 2, 6); o.ret(0, 0, 2, 36, 6); o.ret(54, 0, 2, 36, 6); for (let k = 5; k < 54; k += 5) o.ret(k, 2, 1, 30, 5); for (let k = 6; k < 32; k += 5) o.ret(2, k, 52, 1, 5); });
    const b = Math.abs(Math.sin(x.t / 6)) * 14; q.elipse(146, Math.round(RODAPE + 24 - b), 3, 3, 0); q.elipse(146, Math.round(RODAPE + 24 - b), 2, 2, 6);
  },
  roca: (q, x) => {
    f.ceu(q, RODAPE, x.t, x.noite, 'quente'); f.morro(q, 40, 88, 60, 22, 22); f.morro(q, 150, 88, 70, 30, 21); m.chao(q, 88, 'grama', 23, 22); for (let j = 0; j < 5; j++) { const y = 94 + j * 9; q.ret(0, y, LARGURA, 4, 12); for (let i = 4 - j * 2; i < LARGURA; i += 13 + j) { const b = Math.round(Math.sin((x.t + i) / 8)); q.ret(i, y - 5 - j, 2, 7 + j, 22); q.ret(i - 2 + b, y - 5 - j, 6, 2, 23); q.px(i + b, y - 7 - j, 19); } } m.chao(q, 138, 'terra', 11, 12);
    f.casinha(q, 14, 92, 34, 6, 5, 16, x.noite); f.arvore(q, 172, 98, x.t); m.objeto(q, 118, 54, 14, 40, (o) => { o.ret(6, 8, 3, 32, 4); }); for (let i = 0; i < 6; i++) { const a = x.t / 6 + (i * Math.PI) / 3; q.linha(125, 60, Math.round(125 + Math.cos(a) * 11), Math.round(60 + Math.sin(a) * 11), 5); }
  },
  estrada: (q, x) => {
    f.ceu(q, 96, x.t, x.noite); f.morro(q, 50, 96, 80, 26, 22); f.morro(q, 160, 96, 70, 20, 23); for (let i = 0; i < 5; i++) f.arvore(q, Math.round(230 - ((x.t * 1.5 + i * 52) % 260)), 100, x.t, i % 2 ? 'copa' : 'ipe', 1); q.ret(0, 98, LARGURA, 6, 23);
    if (deAntes(x)) {
      m.chao(q, 104, 'terra', 10, 11); for (let i = 0; i < 9; i++) { q.ret(Math.round(220 - ((x.t * 2 + i * 31) % 270)), 118, 10, 1, 12); q.ret(Math.round(226 - ((x.t * 2 + i * 31) % 270)), 132, 10, 1, 12); }
      // O carro de boi: a junta na frente, a carga atrás, a roda que range.
      const a = 66 + Math.round(Math.sin(x.t / 9) * 2); const p = (x.t >> 2) % 2;
      for (const i of [44, 62]) m.objeto(q, a + i, 108, 20, 16, (o) => { o.ret(2, 3, 15, 8, i === 44 ? 6 : 10); o.ret(15, 1, 5, 6, i === 44 ? 6 : 10); o.px(19, 0, 5); o.px(16, 0, 5); o.px(18, 3, 0); o.ret(3 + p, 11, 2, 5, 3); o.ret(13 - p, 11, 2, 5, 3); o.ret(0, 4, 2, 5, 3); });
      q.linha(a + 34, 116, a + 64, 114, 12);
      m.objeto(q, a, 98, 38, 28, (o) => { o.ret(0, 12, 38, 6, 12); o.ret(2, 4, 34, 8, 10); o.ret(2, 4, 34, 1, 9); for (const i of [2, 18, 35]) o.ret(i, 0, 1, 12, 12); o.elipse(14, 20, 8, 8, 0); o.elipse(14, 20, 7, 7, 12); o.elipse(14, 20, 5, 5, 11); const g = x.t / 5; for (let i = 0; i < 4; i++) o.linha(14, 20, Math.round(14 + Math.cos(g + (i * Math.PI) / 2) * 6), Math.round(20 + Math.sin(g + (i * Math.PI) / 2) * 6), 12); });
      return;
    }
    q.ret(0, 104, LARGURA, 56, 2); q.ret(0, 104, LARGURA, 1, 0); for (let i = 0; i < 8; i++) q.ret(Math.round(220 - ((x.t * 4 + i * 34) % 270)), 124, 16, 2, 19); q.ret(0, 142, LARGURA, 1, 6);
    f.carro(q, 118 + Math.round(Math.sin(x.t / 9) * 2), 122 - (x.t % 6 === 0 ? 1 : 0), 26, 25, false, 'caminhao'); f.carro(q, ((x.t * 2) % 320) - 60, 134, 16, 15, false, x.epoca === 'antiga' ? 'charrete' : 'moto');
  },
  // ---- quem manda e quem voa
  gabinete: (q, x) => {
    m.parede(q, RODAPE, 'painel', 11, 12); m.chao(q, RODAPE, 'carpete', 22, 21); m.janela(q, 66, 26, 68, 62, ceuDe(x), x.t, 16, (o) => { horizonte(o, x.t, x.semente, x.noite, x.cidade); o.ret(0, o.h - 8, o.w, 8, 22); }); m.estante(q, 14, RODAPE + 2, 30, 74, 3);
    q.ret(160, 38, 2, 80, 19); const b = Math.round(Math.sin(x.t / 9)); m.objeto(q, 162, 40, 24, 34, (o) => { for (let j = 0; j < 34; j++) o.ret(0, j, 20 + b - Math.round(Math.sin(j / 6) * 2), 1, 22); o.elipse(10, 14, 7, 6, 19); o.elipse(10, 14, 4, 4, 26); });
    m.objeto(q, 60, RODAPE - 24, 80, 32, (o) => { o.ret(0, 0, 80, 5, 12); o.ret(3, 5, 74, 27, 13); o.ret(8, 9, 28, 19, 12); o.ret(44, 9, 28, 19, 12); }); q.ret(76, RODAPE - 28, 12, 4, 6); m.objeto(q, 114, RODAPE - 32, 9, 8, (o) => { o.ret(0, 2, 9, 6, 16); o.ret(0, 0, 9, 3, 15); });
  },
  orbita: (q, x) => {
    q.ret(0, 0, LARGURA, 160, 0); for (let i = 0; i < 90; i++) q.px((i * 47 + (x.t >> 3)) % 200, (i * 31) % 116, i % 6 ? 27 : 6); q.elipse(100, 150, 120, 60, 26); q.elipse(100, 153, 118, 60, 27); for (let i = 0; i < 9; i++) q.elipse(((i * 41 + (x.t >> 2)) % 220) - 10, 104 + ((i * 7) % 14), 14, 3, i % 3 ? 22 : 6);
    m.objeto(q, 0, 0, 200, 22, (o) => { o.ret(0, 0, 200, 22, 4); for (let i = 0; i < 200; i += 25) o.ret(i, 0, 1, 22, 3); }); for (const i of [0, 184]) m.objeto(q, i, 20, 16, 96, (o) => { o.ret(0, 0, 16, 96, 4); for (let j = 6; j < 90; j += 12) o.ret(5, j, 6, 6, (x.t + j) % 24 < 12 ? 23 : 16); }); m.chao(q, RODAPE, 'carpete', 5, 4);
  },
  // ---- por onde a vida passa
  velorio: (q, x) => {
    m.parede(q, RODAPE, 'lisa', 3, 2); m.chao(q, RODAPE, 'ladrilho', 4, 3); m.janela(q, 84, 24, 32, 38, 26, x.t, 30, (o) => { for (let i = 0; i < 12; i++) o.ret((i * 7) % o.w, (i * 11 + x.t * 2) % o.h, 1, 4, 28); });
    m.objeto(q, 58, RODAPE - 30, 84, 32, (o) => { o.ret(6, 20, 72, 12, 13); o.ret(0, 6, 84, 15, 12); o.ret(0, 6, 84, 3, 11); o.ret(6, 0, 72, 7, 11); o.ret(8, 2, 68, 2, 10); for (const i of [14, 42, 66]) o.ret(i, 12, 7, 2, 19); });
    for (const i of [36, 158]) { q.ret(i, RODAPE - 44, 3, 46, 19); q.ret(i - 4, RODAPE + 1, 11, 2, 18); q.ret(i, RODAPE - 52, 3, 8, 6); q.elipse(i + 1, RODAPE - 56 + ((x.t >> 2) % 2), 2, 3, 18); q.px(i + 1, RODAPE - 55, 20); }
    for (const i of [22, 172]) { m.objeto(q, i - 13, RODAPE - 50, 27, 27, (o) => { for (let k = 0; k < 14; k++) { const a = (k * Math.PI) / 7; o.elipse(Math.round(13 + Math.cos(a) * 9), Math.round(13 + Math.sin(a) * 9), 3, 3, [16, 6, 31, 22][k % 4]!); } }); }
  },
  prisao: (q, x) => {
    m.parede(q, RODAPE, 'tijolo', 3, 2); m.chao(q, RODAPE, 'cimento', 2, 1); m.janela(q, 88, 32, 24, 18, ceuDe(x), x.t, 255, () => undefined); for (const i of [92, 97, 102, 107]) q.ret(i, 34, 2, 14, 0); if (!x.noite) for (let j = 0; j < 70; j++) q.trama(86 + (j >> 1), 50 + j, 28, 1, 5, 4);
    m.objeto(q, 14, RODAPE - 48, 62, 54, (o) => { for (const j of [4, 32]) { o.ret(0, j + 6, 62, 4, 4); o.ret(2, j, 58, 6, 5); o.ret(4, j - 2, 12, 5, 6); } o.ret(0, 0, 3, 54, 4); o.ret(59, 0, 3, 54, 4); }); m.objeto(q, 158, RODAPE - 12, 16, 20, (o) => { o.ret(2, 8, 12, 12, 5); o.ret(0, 5, 16, 4, 6); });
    for (let i = 0; i < 14; i++) q.ret(122 + (i % 5) * 4 + Math.floor(i / 5) * 24 - (Math.floor(i / 10) * 24), 64 + Math.floor(i / 10) * 12, 1, 7, 5); q.linha(120, 71, 140, 64, 5);
  },
  praia: (q, x) => {
    f.ceu(q, 84, x.t, x.noite, x.noite ? 'claro' : 'tarde'); q.ret(0, 80, LARGURA, 28, 26); for (let i = 0; i < 26; i++) q.ret((i * 31 + (x.t >> 1) * (1 + (i % 2))) % 200, 83 + ((i * 5) % 22), 9, 1, 27); const o = Math.round(Math.sin(x.t / 10) * 4); for (let i = 0; i < LARGURA; i++) q.ret(i, 106 + o + Math.round(Math.sin(i / 9) * 2), 1, 4, 6); q.ret(0, 110 + o, LARGURA, 60, 20); q.ret(0, 112 + o, LARGURA, 3, 10); m.chao(q, 116 + o, 'cimento', 20, 9);
    f.arvore(q, 24, 128, x.t, 'palmeira'); f.arvore(q, 182, 122, x.t, 'palmeira'); m.objeto(q, 132, 74, 40, 46, (q2) => { for (let j = 0; j < 14; j++) { const w = Math.round(Math.sqrt(1 - ((14 - j) / 14) ** 2) * 20); for (let i = -w; i < w; i++) q2.px(20 + i, j, Math.floor((i + 20) / 8) % 2 ? 6 : 16); } q2.ret(19, 14, 2, 32, 5); }); m.objeto(q, 60 + ((x.t >> 3) % 60), 74, 22, 12, (b) => { b.ret(0, 9, 22, 3, 12); b.ret(10, 0, 1, 9, 12); for (let j = 0; j < 8; j++) b.ret(11, j, j + 1, 1, 6); });
  },
  // O São João: a noite, as bandeirinhas de barraca a barraca, a fogueira e o milho.
  arraial: (q, x) => {
    f.ceu(q, RODAPE, x.t, true); q.ret(0, RODAPE, LARGURA, 60, 12); for (let i = 0; i < 60; i++) q.ret((i * 47) % LARGURA, RODAPE + 3 + ((i * 23) % 42), 3, 1, 11);
    const barraca = (bx: number, s: string, c: number): void => m.objeto(q, bx, RODAPE - 46, 50, 48, (o) => { for (let i = 0; i < 50; i += 10) { o.ret(i, 0, 5, 12, c); o.ret(i + 5, 0, 5, 12, 6); } o.ret(2, 12, 3, 36, 11); o.ret(45, 12, 3, 36, 11); o.ret(5, 12, 40, 14, 20); escrever(o, 25 - (larguraDe(s) >> 1), 17, s, 16); o.ret(0, 30, 50, 4, 10); o.ret(2, 34, 46, 14, 11); for (let i = 7; i < 44; i += 7) { o.ret(i, 27, 5, 3, 19); o.px(i + 2, 27, 20); } });
    barraca(8, 'MILHO', 16); barraca(142, 'PAMONHA', 23);
    for (const [y, d] of [[36, 9], [54, 13]] as const) for (let i = 0; i < 17; i++) { const b = y + Math.round(Math.sin((i / 16) * Math.PI) * d); q.ret(i * 12, b, 12, 1, 5); const c = [16, 19, 23, 27, 31][(i + y) % 5]!; q.ret(i * 12 + 3, b + 1, 7, 6, c); q.ret(i * 12 + 3, b + 7, 2, 2, c); q.ret(i * 12 + 8, b + 7, 2, 2, c); }
    for (let j = 0; j < 26; j++) q.trama(100 - 14 - j, RODAPE - 8 + j, 28 + j * 2, 1, 18, 4);
    for (const [a, b] of [[-15, 15], [15, -15], [-9, 9]] as const) { q.linha(100 + a, RODAPE + 9, 100 + b, RODAPE - 1, 12); q.linha(100 + a, RODAPE + 10, 100 + b, RODAPE, 11); }
    for (let i = -8; i <= 8; i++) { const h = Math.round((9 - Math.abs(i)) * 2.4 + Math.sin(x.t / 2 + i * 1.7) * 4); if (h > 0) { q.ret(100 + i, RODAPE + 2 - h, 1, h, 16); q.ret(100 + i, RODAPE + 2 - Math.round(h * 0.7), 1, Math.round(h * 0.7), 18); q.ret(100 + i, RODAPE + 2 - Math.round(h * 0.35), 1, Math.round(h * 0.35), 20); } }
    for (let i = 0; i < 6; i++) { const k = (x.t * 2 + i * 13) % 60; q.px(100 + Math.round(Math.sin(i * 2 + k / 8) * 12), RODAPE - 20 - k, k % 3 ? 19 : 18); }
  },
  festa: (q, x) => {
    m.parede(q, RODAPE, 'lisa', 30, 1); m.chao(q, RODAPE, 'tabua', 12, 13); for (let i = 0; i < 13; i++) { const y = 26 + Math.round(Math.sin((i / 12) * Math.PI) * 12); q.ret(8 + i * 15, y - 2, 15, 1, 5); for (let j = 0; j < 8; j++) q.ret(10 + i * 15 + (j >> 1), y + j, 9 - j, 1, [16, 19, 23, 27, 31][i % 5]!); }
    for (const [i, c] of [[24, 16], [40, 19], [168, 27], [180, 31]] as const) { const b = Math.round(Math.sin((x.t + i) / 9) * 2); q.linha(i, 74, i + 2, RODAPE, 5); m.objeto(q, i - 7 + b, 52, 15, 20, (o) => { o.elipse(7, 8, 6, 8, c); o.ret(4, 3, 2, 4, 6); o.ret(6, 17, 3, 2, c); }); } for (let i = 0; i < 26; i++) q.ret((i * 37 + (x.t >> 2)) % 200, (i * 23 + x.t) % 116, 2, 2, [16, 19, 23, 27, 31, 6][i % 6]!); m.mesa(q, 72, RODAPE + 8, 56, 'bolo'); m.lampada(q, 100, x.t, true, 20);
  },
  bar: (q, x) => { salaoDoBar(q, x); m.mesa(q, 124, RODAPE + 8, 34, 'nada'); for (const i of [132, 146]) m.objeto(q, i, RODAPE - 22, 6, 12, (o) => { o.ret(0, 2, 6, 10, 19); o.ret(0, 0, 6, 4, 6); }); },
  faculdade: (q, x) => {
    f.ceu(q, RODAPE, x.t, x.noite); m.chao(q, RODAPE, 'grama', 23, 22); m.objeto(q, 34, 46, 132, 72, (o) => { o.ret(0, 22, 132, 50, 8); for (let j = 0; j < 22; j++) o.ret(66 - j * 3, j, j * 6, 1, j > 18 ? 5 : 6); for (let i = 8; i < 130; i += 20) { o.ret(i, 26, 8, 40, 6); o.ret(i + 6, 26, 2, 40, 5); } o.ret(56, 40, 20, 32, 12); o.ret(0, 66, 132, 6, 5); escrever(o, 45, 14, 'FACULDADE', 1); }); for (let j = 0; j < 40; j++) q.ret(84 - (j >> 1), 118 + j, 32 + j, 1, 9); f.arvore(q, 20, 124, x.t); f.arvore(q, 182, 122, x.t, 'ipe'); f.gentePassando(q, 132, x.t, x.semente, 3);
  },
  aeroporto: (q, x) => {
    m.parede(q, RODAPE, 'lisa', 5, 4); m.chao(q, RODAPE, 'marmore', 6, 5); m.janela(q, 14, 24, 172, 66, ceuDe(x), x.t, 255, (o) => { o.ret(0, o.h - 14, o.w, 14, 3); o.ret(0, o.h - 7, o.w, 1, 19); const a = 30 + Math.round(((x.t * 1.4) % 240) - 60); o.ret(a, o.h - 24, 60, 10, 6); o.ret(a, o.h - 18, 60, 2, 26); o.linha(a, o.h - 24, a - 6, o.h - 38, 16); o.linha(a + 2, o.h - 24, a - 3, o.h - 38, 16); o.linha(a + 4, o.h - 24, a, o.h - 38, 16); for (let i = 6; i < 52; i += 5) o.ret(a + i, o.h - 22, 2, 2, 27); o.ret(a + 24, o.h - 16, 18, 3, 4); });
    placa(q, 100, 28, 'EMBARQUE', 19, 0); for (const i of [22, 132]) m.objeto(q, i, RODAPE - 14, 46, 22, (o) => { o.ret(0, 0, 46, 9, 26); o.ret(0, 9, 46, 5, 25); o.ret(4, 14, 2, 8, 3); o.ret(40, 14, 2, 8, 3); }); m.objeto(q, 84, RODAPE - 6, 16, 22, (o) => { o.ret(5, 0, 6, 5, 3); o.ret(0, 5, 16, 15, 16); o.ret(3, 5, 1, 15, 15); o.ret(12, 5, 1, 15, 15); });
  },
} as const satisfies Record<string, Desenho>;
export type NomeLugar = keyof typeof LUGARES;

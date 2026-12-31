import { type Ctx, PES } from './base.ts';
import { casa } from './casa.ts';
import type { Epoca } from './epoca.ts';
import * as f from './fora.ts';
import { pessoa, type Aparencia } from './gente.ts';
import { escrever, larguraDe } from './letras.ts';
import { LUGARES, type NomeLugar } from './lugares.ts';
import * as m from './moveis.ts';
import { bandeira } from './pais.ts';
import { Quadro, sorte } from './quadro.ts';

/** Os doze momentos que param a vida e tomam a tela inteira. A ordem é a de quem passa na frente quando dois caem no mesmo ano. */
export const MOMENTOS = ['morte', 'prisao', 'falencia', 'casamento', 'filho', 'luto', 'posse', 'formatura', 'fama', 'milhao', 'partida', 'aposentadoria'] as const;
export type Momento = (typeof MOMENTOS)[number];
/** A tela do momento: 200 de largura (o celular mostra os 160 do meio) por 220, com os pés na linha 210. */
export const ALTURA_DO_MOMENTO = 220;
const CIMA = ALTURA_DO_MOMENTO - 160;
const PISO = CIMA + PES;

export interface Elenco {
  eu: Aparencia;
  /** O par no casamento e no nascimento. */
  par?: Aparencia | undefined;
  /** O bebê que chegou. */
  bebe?: Aparencia | undefined;
  /** O rosto de quem morreu, no retrato. */
  foto?: Quadro | undefined;
  /** O primeiro nome de quem joga, para o letreiro. */
  nome: string;
  /** O país para onde se vai. */
  iso?: string | undefined;
  nivel: number;
  era: Epoca;
  semente: number;
}

const ctx = (t: number, e: Elenco, noite = false): Ctx => ({ t, semente: e.semente % 1000, noite, nivel: e.nivel, epoca: 'hoje', era: e.era, ligado: (_, p) => p, canal: () => 0 });
/** O lugar pronto, colado embaixo: a faixa de cima fica para o que só este momento tem. */
const lugar = (q: Quadro, nome: NomeLugar | 'casa', x: Ctx): void => { const o = new Quadro(200, 160, 9); if (nome === 'casa') casa(o, x); else LUGARES[nome](o, x); q.colar(o, 0, CIMA); };
const gente = (q: Quadro, a: Aparencia, x: number, t: number, g: { acena?: boolean; fala?: boolean; sobe?: number; espelho?: boolean; fase?: number } = {}): void => {
  const k = t + (g.fase ?? 0);
  const p = pessoa(a, { pisca: k % 27 === 0, respira: (k >> 3) % 2, ...(g.acena ? { acena: true } : {}), ...(g.fala ? { fala: true } : {}) });
  m.sombra(q, x, PISO, 14, 13);
  q.colar(p, x - (p.w >> 1), PISO + 2 - p.h - (g.sobe ?? 0), g.espelho ?? false);
};
/** A faixa de cima: o fundo escuro, com o nome do momento em letras de luz. */
const faixa = (q: Quadro, titulo: string, t: number, c: number, fundo = 1, luz = 19): void => {
  q.ret(0, 0, 200, CIMA, fundo);
  for (let j = 0; j < CIMA; j += 2) q.trama(0, j, 200, 1, 0, 2 + (j >> 4));
  const w = larguraDe(titulo, 2);
  const x = 100 - (w >> 1);
  q.ret(x - 7, 30, w + 14, 20, 0); q.ret(x - 6, 31, w + 12, 18, c);
  for (let i = 0; i < w + 14; i += 5) { const acesa = (i / 5 + (t >> 1)) % 3 === 0; q.px(x - 7 + i, 29, acesa ? 6 : luz); q.px(x - 7 + i, 50, acesa ? 6 : luz); }
  escrever(q, x, 35, titulo, 6, 2);
};
const CORES_DE_FESTA = [16, 19, 23, 27, 31, 6] as const;
const confete = (q: Quadro, t: number, n: number, y0 = 0, y1 = ALTURA_DO_MOMENTO, cores: readonly number[] = CORES_DE_FESTA): void => { for (let i = 0; i < n; i++) { const x = Math.floor(sorte(i, 'cx') * 200) + Math.round(Math.sin((t + i * 7) / 6) * 3); const y = y0 + ((Math.floor(sorte(i, 'cy') * (y1 - y0)) + t * (2 + (i % 3))) % (y1 - y0)); q.ret(x, y, (i + (t >> 1)) % 2 ? 2 : 1, 2, cores[i % cores.length]!); } };
const estrelas = (q: Quadro, t: number, n: number, h: number): void => { for (let i = 0; i < n; i++) if ((t + i * 5) % 23 > 2) q.px(Math.floor(sorte(i, 'ex') * 200), Math.floor(sorte(i, 'ey') * h), i % 4 ? 6 : 20); };
/** A plateia de costas, na frente de tudo: cabeças, braços e um celular que pisca. */
const plateia = (q: Quadro, t: number, y: number, n = 9): void => { for (let i = 0; i < n; i++) { const x = 22 + i * 19 + Math.floor(sorte(i, 'px') * 6); const sobe = Math.round(Math.abs(Math.sin((t + i * 4) / 5)) * 4); q.elipse(x, y + 4, 6, 6, 0); q.elipse(x, y + 4, 5, 5, [14, 13, 12, 2, 11][i % 5]!); q.ret(x - 8, y + 9, 16, 12, 0); q.ret(x - 7, y + 10, 14, 11, [25, 15, 21, 30, 2][i % 5]!); if (i % 2) { q.ret(x + 6, y - 6 - sobe, 3, 16, 0); q.ret(x + 5, y - 10 - sobe, 5, 6, (t + i) % 9 < 2 ? 6 : 2); } else { q.linha(x - 7, y + 10, x - 11, y - 2 - sobe, 0); q.linha(x - 6, y + 10, x - 10, y - 2 - sobe, 9); } } };

const PINTAR: Record<Momento, (q: Quadro, t: number, e: Elenco) => void> = {
  casamento: (q, t, e) => {
    f.ceu(q, CIMA + 116, t, false, 'tarde'); m.chao(q, CIMA + 116, 'grama', 23, 22); q.ret(86, CIMA + 116, 28, 44, 16); q.ret(88, CIMA + 116, 24, 44, 17);
    for (const i of [4, 168]) f.arvore(q, i + 14, CIMA + 122, t, 'cerejeira');
    // O arco de flores, os sinos que balançam e as bandeirinhas.
    for (let a = 0; a <= 40; a++) { const g = Math.PI * (a / 40); const x = Math.round(100 - Math.cos(g) * 46); const y = Math.round(CIMA + 116 - Math.sin(g) * 78); q.elipse(x, y, 5, 5, 22); q.elipse(x, y, 3, 3, [31, 6, 17, 20][a % 4]!); }
    for (const [x, fase] of [[84, 0], [116, 9]] as const) { const d = Math.round(Math.sin((t + fase) / 4) * 4); q.linha(x, 14, x + d, 26, 0); m.objeto(q, x + d - 6, 24, 13, 13, (o) => { for (let j = 0; j < 10; j++) o.ret(6 - Math.min(5, 1 + (j >> 1)), j, Math.min(5, 1 + (j >> 1)) * 2 + 1, 1, 19); o.ret(0, 9, 13, 2, 18); o.px(6 + Math.sign(d), 12, 12); }); }
    for (let i = 0; i < 200; i += 9) { const y = 50 + Math.round(Math.sin(i / 30) * 5); for (let j = 0; j < 6; j++) q.ret(i + (j >> 1), y + j, 7 - j, 1, CORES_DE_FESTA[(i / 9) % 5]!); }
    for (const [x, mulher, s] of [[38, true, 'c1'], [162, false, 'c2']] as const) gente(q, { ...e.eu, ...figuranteDe(s, mulher) }, x, t, { acena: (t >> 2) % 2 === 0, espelho: x > 100, fase: x });
    const perto = Math.max(0, 12 - t) * 4;
    gente(q, e.eu, 86 - perto, t, { sobe: t > 14 && t % 12 < 3 ? 2 : 0 });
    if (e.par) gente(q, e.par, 114 + perto, t, { espelho: true, fase: 11, sobe: t > 14 && (t + 6) % 12 < 3 ? 2 : 0 });
    if (t > 12) for (let i = 0; i < 5; i++) { const y = PISO - 80 - ((t * 2 + i * 13) % 60); const x = 100 + Math.round(Math.sin((t + i * 9) / 5) * (6 + i * 3)); q.ret(x - 2, y, 2, 2, 16); q.ret(x + 1, y, 2, 2, 16); q.ret(x - 2, y + 1, 5, 2, 16); q.ret(x - 1, y + 3, 3, 1, 16); q.px(x, y + 4, 16); }
    confete(q, t, 46, 0, ALTURA_DO_MOMENTO, [31, 6, 17, 20, 6]);
  },
  prisao: (q, t, e) => {
    lugar(q, 'prisao', ctx(t, e, true)); q.ret(0, 0, 200, CIMA, 2); for (let j = 0; j < CIMA; j += 8) { q.ret(0, j, 200, 1, 1); for (let i = (j % 16 ? 0 : 10); i < 200; i += 20) q.ret(i, j, 1, 8, 1); }
    // O holofote varre o muro, e a sirene gira.
    { const a = 100 + Math.sin(t / 9) * 70; for (let j = 0; j < CIMA; j++) q.trama(Math.round(a - j * 0.5) - 6, j, 12 + j, 1, 20, 3); }
    m.objeto(q, 92, 22, 16, 12, (o) => { o.ret(2, 4, 12, 8, 0); o.ret(3, 5, 10, 6, (t >> 1) % 2 ? 16 : 15); o.ret(0, 10, 16, 2, 3); if ((t >> 1) % 2) { o.ret(5, 0, 6, 3, 17); } });
    gente(q, e.eu, 74, t, {});
    // As grades fecham na frente de tudo.
    const fecha = Math.min(1, t / 10); const meio = Math.round(100 * fecha);
    for (const lado of [0, 1]) { const x0 = lado ? 200 - meio : meio - 100; for (let i = 6; i < 100; i += 22) { q.ret(x0 + i, CIMA + 10, 5, 150, 0); q.ret(x0 + i + 1, CIMA + 10, 3, 150, 4); q.ret(x0 + i + 1, CIMA + 10, 1, 150, 5); } q.ret(x0, CIMA + 10, 100, 6, 0); q.ret(x0, CIMA + 11, 100, 4, 3); q.ret(x0, CIMA + 96, 100, 6, 0); q.ret(x0, CIMA + 97, 100, 4, 3); }
    if (fecha === 1) { m.objeto(q, 94, CIMA + 88, 13, 20, (o) => { o.ret(0, 6, 13, 14, 0); o.ret(1, 7, 11, 12, 19); o.ret(3, 0, 7, 8, 0); o.ret(5, 2, 3, 5, 2); o.ret(6, 11, 2, 4, 0); }); if (t < 14) for (let i = 0; i < 8; i++) q.px(100 + Math.round(Math.cos(i) * (t - 8) * 3), CIMA + 98 + Math.round(Math.sin(i) * (t - 8) * 3), 20); }
  },
  fama: (q, t, e) => {
    lugar(q, 'palco', ctx(t, e)); faixa(q, e.nome.slice(0, 11), t, 15, 1, 19);
    for (const [x, fase] of [[30, 0], [170, 20]] as const) { const a = Math.sin((t + fase) / 7) * 40; for (let j = 0; j < 150; j++) q.trama(Math.round(x + (100 - x + a) * (j / 150)) - 2 - (j >> 4), CIMA - 10 + j, 5 + (j >> 3), 1, 20, 3); }
    gente(q, e.eu, 100, t, { acena: (t >> 3) % 2 === 0, fala: true, sobe: 22 + (t % 16 < 3 ? 3 : 0) });
    for (let i = 0; i < 4; i++) if ((t + i * 5) % 11 < 2) { const x = 30 + Math.floor(sorte(i + (t >> 3), 'fx') * 140); const y = CIMA + 60 + Math.floor(sorte(i + (t >> 3), 'fy') * 60); q.ret(x - 4, y, 9, 1, 6); q.ret(x, y - 4, 1, 9, 6); q.ret(x - 1, y - 1, 3, 3, 20); }
    confete(q, t, 30, CIMA, ALTURA_DO_MOMENTO, [19, 20, 6]);
    plateia(q, t, ALTURA_DO_MOMENTO - 22);
  },
  falencia: (q, t, e) => {
    lugar(q, 'escritorio', ctx(t, e, true)); q.ret(0, 0, 200, CIMA, 1);
    // O gráfico despenca na parede de cima.
    q.ret(28, 16, 144, 40, 0); q.ret(29, 17, 142, 38, 25); for (let j = 24; j < 54; j += 9) q.ret(29, j, 142, 1, 26);
    { let a = 22; const ate = Math.min(140, t * 6); for (let i = 0; i < ate; i++) { const n = Math.round(22 + (i / 140) ** 2 * 26 + Math.sin(i / 5) * 3); q.linha(29 + i, a, 30 + i, n, 16); q.linha(29 + i, a + 1, 30 + i, n + 1, 15); a = n; } if (ate >= 140 && (t >> 2) % 2) { q.ret(164, 47, 5, 5, 16); } }
    for (const [x, y] of [[34, 22], [150, 18]] as const) m.objeto(q, x, PISO - y, 22, 18, (o) => { o.ret(0, 4, 22, 14, 11); o.ret(0, 4, 22, 2, 10); o.ret(9, 4, 4, 14, 20); o.ret(2, 0, 8, 5, 10); o.ret(12, 1, 8, 4, 10); });
    gente(q, { ...e.eu, estado: 'exausto' }, 100, t, {});
    for (let i = 0; i < 12; i++) { const x = (Math.floor(sorte(i, 'ax') * 200) + t * (1 + (i % 3))) % 210 - 5; const y = CIMA + 20 + ((Math.floor(sorte(i, 'ay') * 150) + t * 2 + Math.round(Math.sin((t + i * 9) / 4) * 4)) % 150); q.ret(x, y, 6, 7, 0); q.ret(x + 1, y + 1, 4, 5, 6); q.ret(x + 2, y + 2, 2, 1, 4); q.ret(x + 2, y + 4, 2, 1, 4); }
    // A placa de FECHADO balança na frente.
    { const d = Math.round(Math.sin(t / 5) * 3); q.linha(86, CIMA + 2, 78 + d, CIMA + 16, 0); q.linha(114, CIMA + 2, 122 + d, CIMA + 16, 0); m.objeto(q, 68 + d, CIMA + 16, 64, 17, (o) => { o.ret(0, 0, 64, 17, 16); o.ret(2, 2, 60, 13, 6); escrever(o, 6, 4, 'FECHADO', 16, 2); }); }
  },
  morte: (q, t, e) => {
    lugar(q, 'casa', ctx(t, e, true)); for (let j = CIMA; j < ALTURA_DO_MOMENTO; j++) q.trama(j % 2, j, 200, 1, 1, 2);
    q.ret(0, 0, 200, CIMA, 25); for (let j = CIMA - 24; j < CIMA; j += 2) q.trama(0, j, 200, 1, 1, 2 + ((CIMA - j) >> 3)); estrelas(q, t, 50, CIMA - 6);
    q.elipse(150, 30, 11, 11, 20); q.elipse(146, 28, 10, 10, 25);
    // A vela acesa no chão e a luz dela.
    for (let i = 0; i < 5; i++) q.elipse(60, PISO - 14, 26 - i * 5, 18 - i * 3, [13, 12, 11, 18, 19][i]!);
    m.objeto(q, 56, PISO - 22, 9, 24, (o) => { o.ret(2, 8, 5, 14, 6); o.ret(0, 21, 9, 3, 19); o.elipse(4, 4 + ((t >> 2) % 2), 2, 3, 18); o.px(4, 5, 20); });
    // Quem vai sobe devagar: primeiro inteiro, depois só a luz.
    const sobe = Math.max(0, Math.min(170, (t - 14) * 1.5));
    const p = pessoa(e.eu, { respira: 0 });
    const x0 = 100 - (p.w >> 1); const y0 = PISO + 2 - p.h - Math.round(sobe);
    if (sobe === 0) { m.sombra(q, 100, PISO, 14, 0); q.colar(p, x0, y0, false); } else for (let j = 0; j < p.h; j++) for (let i = 0; i < p.w; i++) { const c = p.ler(i, j); if (c === 255) continue; const borda = p.ler(i - 1, j) === 255 || p.ler(i + 1, j) === 255 || p.ler(i, j - 1) === 255 || p.ler(i, j + 1) === 255; q.px(x0 + i, y0 + j, borda ? 6 : c === 0 ? 27 : (i + j + (t >> 2)) % 2 ? 28 : 6); }
    for (let i = 0; i < 18; i++) { const y = PISO - 10 - ((t * 2 + i * 15) % 200); q.px(100 + Math.round(Math.sin((t + i * 11) / 6) * (8 + (i % 5) * 4)), y, i % 3 ? 20 : 6); }
  },
  filho: (q, t, e) => {
    lugar(q, 'hospital', ctx(t, e)); faixa(q, 'CHEGOU', t, 29, 1, 31);
    // O móbile gira em cima do berço.
    { const cx = 100; q.linha(cx, CIMA + 44, cx, CIMA + 56, 3); for (let i = 0; i < 4; i++) { const a = t / 5 + (i * Math.PI) / 2; const x = Math.round(cx + Math.cos(a) * 14); q.linha(cx, CIMA + 56, x, CIMA + 62, 3); q.elipse(x, CIMA + 66 + Math.round(Math.sin(a) * 2), 3, 3, [19, 31, 27, 23][i]!); } }
    m.objeto(q, 80, PISO - 30, 40, 32, (o) => { o.ret(0, 6, 40, 3, 6); o.ret(0, 22, 40, 5, 6); for (let i = 0; i < 40; i += 5) o.ret(i, 6, 2, 22, 6); o.ret(2, 14, 36, 8, 28); o.ret(1, 27, 3, 5, 5); o.ret(36, 27, 3, 5, 5); });
    if (e.bebe) { const b = pessoa(e.bebe, { pisca: t % 19 === 0, respira: (t >> 2) % 2 }); q.colar(b, 100 - (b.w >> 1), PISO - 20 - b.h + Math.round(Math.abs(Math.sin(t / 4)) * 2), false); for (let i = 0; i < 40; i += 5) q.ret(80 + i, PISO - 16, 2, 10, 6); q.ret(80, PISO - 8, 40, 5, 6); }
    gente(q, e.eu, e.par ? 56 : 62, t, { acena: (t >> 3) % 3 === 0 });
    if (e.par) gente(q, e.par, 146, t, { espelho: true, fase: 9 });
    for (let i = 0; i < 6; i++) { const y = PISO - 50 - ((t * 2 + i * 21) % 110); const x = 100 + Math.round(Math.sin((t + i * 9) / 5) * (10 + i * 4)); q.ret(x - 2, y, 2, 2, 31); q.ret(x + 1, y, 2, 2, 31); q.ret(x - 2, y + 1, 5, 2, 31); q.ret(x - 1, y + 3, 3, 1, 31); q.px(x, y + 4, 31); }
  },
  luto: (q, t, e) => {
    lugar(q, 'velorio', ctx(t, e)); q.ret(0, 0, 200, CIMA, 2);
    // A chuva na faixa de cima, e o retrato de quem foi, com a fita preta.
    for (let i = 0; i < 60; i++) { const x = Math.floor(sorte(i, 'lx') * 200); const y = (Math.floor(sorte(i, 'ly') * CIMA) + t * 5) % CIMA; q.ret(x, y, 1, 4, 3); }
    m.objeto(q, 78, 18, 44, 50, (o) => { o.ret(0, 0, 44, 50, 0); o.ret(1, 1, 42, 48, 12); o.ret(4, 4, 36, 42, 5); if (e.foto) { for (let j = 0; j < e.foto.h; j++) for (let i = 0; i < e.foto.w; i++) { const c = e.foto.ler(i, j); if (c !== 255) o.ret(6 + i * 2, 8 + j * 2, 2, 2, c); } } for (let i = 0; i < 12; i++) { o.px(32 + i, 4 + i, 0); o.px(33 + i, 4 + i, 0); o.px(34 + i, 4 + i, 0); } });
    for (const [x, fase] of [[62, 0], [138, 5]] as const) { q.ret(x, 44, 3, 26, 6); q.elipse(x + 1, 39 + ((t + fase) >> 2) % 2, 2, 3, 18); q.px(x + 1, 40, 20); }
    gente(q, { ...e.eu, roupa: 'luto', estado: 'luto' }, 100, t, {});
    for (let i = 0; i < 7; i++) { const y = CIMA + 20 + ((t + i * 23) % 130); const x = 30 + i * 22 + Math.round(Math.sin((t + i * 7) / 6) * 4); q.ret(x, y, 2, 2, 6); q.px(x + 1, y + 2, 5); }
  },
  posse: (q, t, e) => {
    f.ceu(q, CIMA + 116, t, false); for (let k = 0; k < 6; k++) f.predio(q, k * 36 - 6, CIMA + 116, 34, 60 + Math.floor(sorte(k, 'ph') * 30), [6, 5, 4][k % 3]!, [5, 4, 3][k % 3]!, false, k, 'reto');
    m.objeto(q, 46, CIMA + 60, 108, 58, (o) => { for (let j = 0; j < 14; j++) o.ret(54 - j * 4, j, j * 8, 1, 6); o.ret(0, 14, 108, 4, 5); for (let i = 6; i < 104; i += 16) { o.ret(i, 18, 7, 40, 6); o.ret(i + 5, 18, 2, 40, 5); } });
    f.calcada(q, CIMA + 116); q.ret(0, CIMA + 124, 200, 40, 16); q.ret(0, CIMA + 124, 200, 2, 19);
    for (let i = 0; i < 200; i += 9) { const y = 30 + Math.round(Math.sin(i / 30) * 6); for (let j = 0; j < 6; j++) q.ret(i + (j >> 1), y + j, 7 - j, 1, [23, 19, 27, 6][(i / 9) % 4]!); }
    // O palanque, o púlpito e o microfone.
    q.ret(40, PISO - 30, 120, 34, 0); q.ret(41, PISO - 29, 118, 33, 12); q.ret(41, PISO - 29, 118, 3, 11); for (let i = 44; i < 158; i += 12) q.ret(i, PISO - 22, 9, 26, [23, 19, 27][((i - 44) / 12) % 3]!);
    gente(q, e.eu, 100, t, { acena: (t >> 3) % 2 === 0, fala: true, sobe: 30 });
    m.objeto(q, 84, PISO - 56, 32, 30, (o) => { o.ret(0, 4, 32, 26, 12); o.ret(0, 4, 32, 3, 11); o.ret(11, 12, 10, 10, 19); o.ret(15, 0, 1, 5, 3); o.ret(13, 0, 5, 2, 0); });
    confete(q, t, 60, 0, ALTURA_DO_MOMENTO, [23, 19, 27, 6]);
    plateia(q, t, ALTURA_DO_MOMENTO - 20);
  },
  formatura: (q, t, e) => {
    lugar(q, 'faculdade', ctx(t, e)); f.ceu(q, CIMA, t, false);
    for (let i = 0; i < 200; i += 9) { const y = 36 + Math.round(Math.sin(i / 30) * 5); for (let j = 0; j < 6; j++) q.ret(i + (j >> 1), y + j, 7 - j, 1, [25, 19, 6][(i / 9) % 3]!); }
    for (const [x, mulher, s] of [[40, true, 'f1'], [160, false, 'f2']] as const) gente(q, { ...e.eu, ...figuranteDe(s, mulher), roupa: 'beca' }, x, t, { acena: (t >> 2) % 2 === 0, espelho: x > 100, fase: x });
    gente(q, { ...e.eu, roupa: 'beca' }, 100, t, { acena: (t >> 3) % 2 === 0, sobe: t % 14 < 3 ? 3 : 0 });
    // Os capelos sobem e descem.
    for (let i = 0; i < 6; i++) { const k = (t + i * 5) % 24; const y = PISO - 80 - Math.round(60 * Math.sin((k / 24) * Math.PI)); const x = 30 + i * 28 + Math.round(k * (i % 2 ? 0.5 : -0.5)); m.objeto(q, x - 6, y, 13, 8, (o) => { o.ret(0, 2, 13, 3, 0); o.ret(1, 3, 11, 1, 2); o.ret(3, 5, 7, 3, 0); o.ret(11, 3, 1, 5, 19); }); }
    confete(q, t, 40, 0, ALTURA_DO_MOMENTO, [25, 19, 6, 27]);
  },
  milhao: (q, t, e) => {
    lugar(q, 'banco', ctx(t, e)); q.ret(0, 0, 200, CIMA, 0);
    gente(q, e.eu, 100, t, { acena: t > 16 && (t >> 2) % 2 === 0, sobe: t > 16 && t % 10 < 3 ? 3 : 0 });
    for (let i = 0; i < 34; i++) { const x = Math.floor(sorte(i, 'mx') * 196); const y = (Math.floor(sorte(i, 'my') * ALTURA_DO_MOMENTO) + t * (4 + (i % 3))) % ALTURA_DO_MOMENTO; const w = [5, 3, 1, 3][(t + i) % 4]!; q.ret(x + ((5 - w) >> 1) - 1, y - 1, w + 2, 7, 0); q.ret(x + ((5 - w) >> 1), y, w, 5, 19); if (w > 2) q.ret(x + 2, y + 1, 1, 3, 18); }
    // O contador gira até o milhão.
    { const v = Math.min(1_000_000, Math.round((t / 16) ** 3 * 1_000_000)); const s = v.toLocaleString('pt-BR'); const w = larguraDe(s, 2); q.ret(100 - (w >> 1) - 6, 32, w + 12, 20, 21); q.ret(100 - (w >> 1) - 5, 33, w + 10, 18, 0); escrever(q, 100 - (w >> 1), 37, s, v >= 1_000_000 && (t >> 1) % 2 ? 20 : 23, 2); }
    for (let i = 0; i < 9; i++) m.objeto(q, 26 + i * 17, ALTURA_DO_MOMENTO - 8 - (i % 3) * 3, 12, 12, (o) => { for (let j = 0; j < 12; j += 3) { o.ret(0, j, 12, 3, 0); o.ret(1, j, 10, 2, 19); o.ret(2, j, 3, 1, 20); } });
  },
  partida: (q, t, e) => {
    lugar(q, 'aeroporto', ctx(t, e)); f.ceu(q, CIMA, t, false, 'tarde');
    // O avião sobe na faixa de cima, e a bandeira de lá espera no painel.
    { const k = (t * 3) % 300; const x = k - 40; const y = 46 - Math.round(k * 0.12); m.objeto(q, x, y, 40, 16, (o) => { o.ret(4, 6, 32, 6, 6); o.ret(34, 7, 5, 4, 6); o.ret(4, 10, 32, 2, 26); o.linha(4, 6, 0, 0, 16); o.linha(5, 6, 1, 0, 16); o.linha(6, 6, 2, 0, 16); o.ret(16, 10, 12, 5, 4); for (let i = 10; i < 34; i += 4) o.px(i, 8, 27); }); for (let i = 1; i < 6; i++) q.trama(x - i * 9, y + 8 + i, 8, 2, 6, 2 + i); }
    if (e.iso) { const b = bandeira(e.iso); m.objeto(q, 126, CIMA + 44, 30, 22, (o) => { o.ret(0, 0, 30, 22, 0); o.ret(1, 1, 28, 20, 2); o.colar(b, 3, 3, false); }); }
    gente(q, e.eu, 88, t, { acena: (t >> 2) % 2 === 0 });
    m.objeto(q, 108, PISO - 20, 16, 22, (o) => { o.ret(5, 0, 6, 5, 3); o.ret(0, 5, 16, 15, 0); o.ret(1, 6, 14, 13, 16); o.ret(4, 6, 1, 13, 15); o.ret(11, 6, 1, 13, 15); o.ret(2, 20, 3, 2, 0); o.ret(11, 20, 3, 2, 0); });
  },
  aposentadoria: (q, t, e) => {
    lugar(q, 'praia', ctx(t, e)); f.ceu(q, CIMA + 84, t, false, 'tarde');
    // O sol desce, e o relógio de ponto fica para trás.
    { const y = Math.min(CIMA + 70, 20 + t); q.elipse(100, y, 16, 16, 18); q.elipse(100, y, 13, 13, 19); for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4 + t / 20; q.linha(Math.round(100 + Math.cos(a) * 19), Math.round(y + Math.sin(a) * 19), Math.round(100 + Math.cos(a) * 24), Math.round(y + Math.sin(a) * 24), 19); } }
    q.ret(0, CIMA + 80, 200, 28, 26); for (let i = 0; i < 26; i++) q.ret((i * 31 + (t >> 1) * (1 + (i % 2))) % 200, CIMA + 83 + ((i * 5) % 22), 9, 1, i % 4 ? 27 : 18);
    for (let i = 0; i < 3; i++) { const x = (t * 2 + i * 70) % 240 - 20; const y = 30 + i * 12 + Math.round(Math.sin((t + i * 9) / 4) * 2); const a = (t >> 1) % 2 ? 2 : -2; q.linha(x, y, x + 5, y + a, 0); q.linha(x + 5, y + a, x + 10, y, 0); }
    // A rede entre as palmeiras e o chapéu.
    for (let i = 0; i <= 40; i++) { const y = PISO - 40 + Math.round(Math.sin((i / 40) * Math.PI) * 12); q.ret(132 + i, y, 1, 3, 6); if (i % 4 === 0) q.ret(132 + i, y + 3, 1, 3, 16); }
    gente(q, e.eu, 84, t, { acena: (t >> 3) % 2 === 0 });
  },
};

/** Um rosto qualquer para quem aplaude ao fundo: os traços vêm da semente, não de quem joga. */
function figuranteDe(semente: string, mulher: boolean): Partial<Aparencia> {
  const s = (a: string): number => sorte(semente, a);
  return { mulher, pele: Math.floor(s('p') * 8), rosto: Math.floor(s('r') * 6), cabelo: mulher ? 5 + Math.floor(s('c') * 7) : 1 + Math.floor(s('c') * 4), corCabelo: Math.floor(s('k') * 4), barba: 0, oculos: s('o') < 0.2, idade: 24 + Math.floor(s('i') * 30), roupa: mulher ? 'florido' : 'social', estado: 'feliz' };
}

export function pintarMomento(q: Quadro, momento: Momento, t: number, e: Elenco): void {
  PINTAR[momento](q, t, e);
}

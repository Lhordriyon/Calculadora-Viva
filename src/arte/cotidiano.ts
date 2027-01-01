import { reservaDaFamilia } from '../motor/bolso.ts';
import { RESERVA_QUE_SEGURA } from '../motor/regras.ts';
import type { EstadoVida } from '../motor/tipos.ts';
import { posar, type Juntas, type Pose } from './corpo.ts';
import { CORES_DE_ROUPA } from './elenco.ts';
import type { Aparencia } from './gente.ts';
import { escrever } from './letras.ts';
import { objeto } from './moveis.ts';
import { sorte, type Quadro } from './quadro.ts';

/**
 * O que cada um está fazendo em casa. Ninguém fica em fila, de frente, esperando: a criança brinca no chão, a avó tricota,
 * o pai varre, e quem joga faz o que as escolhas dele puseram na vida (a bola, o livro, o celular, o violão).
 */
type Fazer = (q: Quadro, a: Aparencia, x: number, y: number, t: number, oi: boolean) => Juntas;
const onda = (t: number, passo = 2): number => [0, 1, 0, -1][Math.floor(t / passo) % 4]!;
const acena = (t: number): readonly [number, number] => [140, (t >> 1) % 2 ? 150 : 185];
/** Quem recebe o toque olha para cá, sorri e acena. */
const por = (q: Quadro, a: Aparencia, x: number, y: number, t: number, oi: boolean, pose: Pose): Juntas =>
  posar(q, a, !oi && a.triste && ['riso', 'sorriso', undefined].includes(pose.rosto?.expr) ? { ...pose, queixo: pose.queixo ?? [0, 2], rosto: { ...pose.rosto, expr: 'serio', olha: 1, pisca: (t + x) % 29 === 0 } } : oi ? { ...pose, cabeca: 0, bracos: [pose.bracos?.[0] ?? [-10, 0], acena(t)], maosNoRosto: false, rosto: { expr: 'riso', fala: t % 4 < 2 } } : { ...pose, rosto: { ...pose.rosto, pisca: pose.rosto?.pisca ?? (t + x) % 29 === 0 } }, x, y);
const NO_CHAO_SENTADO: Pose = { quadril: 4, pernasNaFrente: true, pernas: [[-64, 50], [64, -50]] };
const NA_CADEIRA: Pose = { quadril: 15, pernasNaFrente: true, pernas: [[-16, 0], [16, 0]] };
const cadeira = (q: Quadro, x: number, y: number, c = 12, s = 2): void => objeto(q, x - 12, y - 34, 24, 34, (o) => { o.ret(0, 0, 3, 34, c); o.ret(21, 0, 3, 34, c); o.ret(3, 2, 18, 4, c); o.ret(3, 9, 18, 4, c); o.ret(0, 20, 24, 4, c); o.ret(0, 23, 24, 1, s); });

const blocos: Fazer = (q, a, x, y, t, oi) => {
  const n = 2 + (Math.floor(t / 14) % 4);
  const cai = n === 5 && t % 14 > 9;
  const j = por(q, a, x, y, t, oi, { ...NO_CHAO_SENTADO, bracos: [[-20, 30], cai ? [110, 150] : [60, 90]], rosto: { vira: 2, olha: 1, expr: cai ? 'susto' : 'foco' } });
  for (let i = 0; i < n; i++) objeto(q, cai ? x + 14 + i * 5 : x + 17, cai ? y - 5 : y - 5 - i * 6, 6, 6, (o) => o.ret(0, 0, 6, 6, [16, 19, 27, 23, 30][i]!));
  return j;
};
const desenha: Fazer = (q, a, x, y, t, oi) => {
  const j = por(q, a, x, y, t, oi, { ...NO_CHAO_SENTADO, tronco: 8, bracos: [[-20, 40], [40, 40 + onda(t) * 16]], rosto: { vira: 2, olha: 1, expr: t % 40 < 30 ? 'lingua' : 'sorriso' } });
  objeto(q, x + 8, y - 4, 19, 7, (o) => { o.ret(0, 0, 19, 7, 6); const n = (t >> 2) % 14; for (let i = 0; i < n; i++) o.px(3 + i, 3 + Math.round(Math.sin(i * 0.9) * 2), [16, 27, 23][i % 3]!); });
  for (const [i, c] of [16, 19, 27].entries()) q.ret(x - 24 + i * 4, y - 1 + (i % 2), 3, 1, c);
  return j;
};
const aviao: Fazer = (q, a, x, y, t, oi) => {
  const d = Math.cos(t / 9) >= 0 ? 1 : -1; const nx = x + Math.round(Math.sin(t / 9) * 9); const p = onda(t, 1);
  const j = por(q, a, nx, y, t, oi, { lado: d, tronco: 14 * d, pernas: [[30 * p, -20], [-30 * p, 20]], bracos: [[-88, -92], [88, 92]], rosto: { vira: 3 * d, expr: 'riso' } });
  for (let i = 0; i < 2; i++) q.ret(nx - d * (22 + ((t + i * 3) % 6)), y - 18 + i * 7, 5, 1, 6);
  return j;
};
const chocalho: Fazer = (q, a, x, y, t, oi) => {
  const j = por(q, a, x, y, t, oi, { ...NO_CHAO_SENTADO, bracos: [[-30, 20], [80, 130 + onda(t, 1) * 30]], rosto: { vira: 1, expr: t % 30 < 20 ? 'riso' : 'sorriso' } });
  if (!oi) { const [mx, my] = j.maos[1]; objeto(q, mx - 2, my - 7, 6, 6, (o) => { o.elipse(3, 3, 3, 3, 19); o.ret(1, 3, 4, 1, 16); }); }
  return j;
};
const engatinha: Fazer = (q, a, x, y, t, oi) => {
  const d = Math.cos(t / 14) >= 0 ? 1 : -1; const nx = x + Math.round(Math.sin(t / 14) * 12); const p = onda(t, 2);
  return por(q, a, nx, y, t, oi, { lado: d, tronco: 62 * d, quadril: 9, pernas: [[30 * p * d, -84 * d], [-30 * p * d, -84 * d]], bracos: [[18 * p, 6], [-18 * p, 6]], rosto: { vira: 2 * d, expr: 'sorriso' } });
};
const corda: Fazer = (q, a, x, y, t, oi) => {
  const f = (t % 6) / 6; const alto = Math.max(0, Math.round(Math.sin(f * Math.PI * 2) * 6));
  const j = por(q, a, x, y - alto, t, oi, { pernas: [[-6, 0], [6, 0]], bracos: [[-40, -70], [40, 70]], rosto: { expr: 'riso' } });
  const g = f * Math.PI * 2; const r = Math.cos(g - Math.PI / 2 + Math.PI) * 30;
  if (!oi) for (let i = 0; i <= 24; i++) { const u = i / 24; q.px(Math.round(j.maos[0][0] + (j.maos[1][0] - j.maos[0][0]) * u), Math.round(Math.min(y + 1, j.maos[0][1] + Math.sin(u * Math.PI) * r)), 16); }
  return j;
};
const embaixadinha: Fazer = (q, a, x, y, t, oi) => {
  const f = (t % 10) / 10; const chuta = f < 0.25;
  const j = por(q, a, x, y, t, oi, { pernas: [[-6, 0], chuta ? [50, 30] : [8, 0]], bracos: [[-50, -70], [50, 70]], rosto: { vira: 1, olha: 1, expr: 'foco' } });
  const by = y - 16 - Math.round(Math.sin(f * Math.PI) * 22);
  objeto(q, x + 15, by, 8, 8, (o) => { o.elipse(4, 4, 3, 3, 6); o.px(3, 3, 1); o.px(5, 5, 1); o.px(5, 2, 1); });
  return j;
};
const celular: Fazer = (q, a, x, y, t, oi) => {
  const j = por(q, a, x, y, t, oi, { ...NO_CHAO_SENTADO, bracos: [[-24, 120], [24, -120]], rosto: { olha: 1, expr: (t >> 4) % 3 === 0 ? 'riso' : 'serio' } });
  if (!oi) objeto(q, x - 3, j.maos[1][1] - 7, 7, 10, (o) => { o.ret(0, 0, 7, 10, 1); o.ret(1, 1, 5, 7, [27, 28, 31, 23][(t >> 3) % 4]!); });
  return j;
};
const livro: Fazer = (q, a, x, y, t, oi) => {
  const j = por(q, a, x, y, t, oi, { ...NO_CHAO_SENTADO, bracos: [[-34, 80], [34, -80]], rosto: { olha: 1, expr: (t >> 5) % 3 === 1 ? 'susto' : (t >> 5) % 3 === 2 ? 'sorriso' : 'foco' } });
  const vira = t % 30 < 4;
  objeto(q, x - 9, j.maos[0][1] - 4, 19, 9, (o) => { o.ret(0, 0, 19, 9, 16); o.ret(1, 0, 8, 7, 6); o.ret(10, 0, 8, 7, 6); for (const k of [2, 4]) { o.ret(2, k, 6, 1, 3); o.ret(11, k, 6, 1, 3); } if (vira) o.ret(7, 0, 5, 7, 20); });
  return j;
};
const licao: Fazer = (q, a, x, y, t, oi) => {
  cadeira(q, x, y);
  const j = por(q, a, x, y, t, oi, { ...NA_CADEIRA, bracos: [[-46, 158], [40, 30 + onda(t) * 10]], maosNoRosto: true, rosto: { vira: 1, olha: 1, expr: (t >> 4) % 4 === 3 ? 'sono' : 'foco' } });
  objeto(q, x - 20, y - 21, 42, 21, (o) => { o.ret(0, 0, 42, 4, 11); o.ret(0, 3, 42, 1, 12); o.ret(2, 4, 3, 17, 12); o.ret(37, 4, 3, 17, 12); });
  objeto(q, x - 2, y - 24, 15, 4, (o) => { o.ret(0, 0, 15, 4, 6); o.ret(2, 1, 5, 1, 26); o.ret(9, 1, 4, 1, 26); });
  return j;
};
const violao: Fazer = (q, a, x, y, t, oi) => {
  cadeira(q, x, y);
  const j = por(q, a, x, y, t, oi, { ...NA_CADEIRA, rosto: { vira: 1, expr: (t >> 3) % 3 ? 'sorriso' : 'riso' } });
  objeto(q, x - 11, y - 30, 32, 15, (o) => { o.elipse(7, 8, 6, 6, 11); o.elipse(15, 7, 4, 5, 11); o.elipse(9, 8, 2, 2, 1); for (let i = 0; i < 13; i++) o.ret(18 + i, 6 - (i >> 2), 1, 2, 12); o.ret(29, 1, 3, 4, 2); });
  const [cx, cy] = [x - 3 + onda(t, 1) * 2, y - 21]; objeto(q, cx, cy, 5, 4, (o) => o.ret(0, 0, 5, 4, pele(a)));
  nota(q, x + 14, y - 46, t); nota(q, x - 18, y - 42, t + 9);
  return j;
};
const pele = (a: Aparencia): number => 7 + a.pele;
const nota = (q: Quadro, x: number, y: number, t: number): void => { const k = t % 18; q.ret(x + (k >> 3), y - (k >> 1), 1, 5, 1); q.ret(x - 2 + (k >> 3), y + 4 - (k >> 1), 3, 2, 1); q.ret(x + (k >> 3), y - (k >> 1), 3, 1, 1); };
const danca: Fazer = (q, a, x, y, t, oi) => {
  const p = onda(t, 3);
  const j = por(q, a, x + p * 2, y - (p === 0 ? 1 : 0), t, oi, { tomba: p * 2, pernas: [[-10 - 8 * p, 0], [10 - 8 * p, 0]], bracos: p > 0 ? [[-150, -170], [50, 110]] : [[-50, -110], [150, 170]], rosto: { vira: p, expr: 'riso' } });
  const [cx, cy] = j.cabeca; for (const d of [-1, 1]) objeto(q, cx + d * 12 - 2, cy - 2, 4, 7, (o) => o.ret(0, 0, 4, 7, 16)); nota(q, x + 20, y - 40, t);
  return j;
};
const cafe: Fazer = (q, a, x, y, t, oi) => {
  cadeira(q, x, y);
  const bebe = t % 36 < 9;
  const j = por(q, a, x, y, t, oi, { ...NA_CADEIRA, bracos: [[-30, 40], bebe ? [50, 158] : [46, 96]], maosNoRosto: bebe, rosto: { olha: bebe ? 1 : 0, expr: bebe ? 'serio' : 'sorriso' } });
  if (!oi) { const [mx, my] = j.maos[1]; objeto(q, mx - 3, my - 5, 7, 6, (o) => { o.ret(0, 0, 6, 6, 6); o.ret(1, 0, 4, 1, 12); o.ret(6, 2, 1, 2, 5); }); if (!bebe) for (let i = 0; i < 3; i++) q.px(mx + ((t >> 2) + i) % 2, my - 8 - i * 2, 6); }
  return j;
};
const varre: Fazer = (q, a, x, y, t, oi) => {
  const p = onda(t, 3); const nx = x + p * 2;
  const j = por(q, a, nx, y, t, oi, { lado: 1, tronco: 8, pernas: [[-12, 0], [12, 0]], bracos: [[40, 60], [26 + 8 * p, 50]], rosto: { vira: 2, olha: 1, expr: 'serio' } });
  const [mx, my] = j.maos[1]; const px = x + 20 + p * 5;
  for (const d of [0, 1]) q.linha(mx - 3 + d, my - 16, px + d, y - 8, d ? 12 : 11);
  objeto(q, px - 5, y - 8, 12, 8, (o) => { for (let i = 0; i < 8; i++) o.ret(3 - (i >> 1), i, 6 + i - (i & 1), 1, i < 2 ? 16 : 19); });
  for (let i = 0; i < 3; i++) q.px(px + 9 + ((t + i * 3) % 7), y - 1 - ((t + i) % 3), 3);
  return j;
};
const dobra: Fazer = (q, a, x, y, t, oi) => {
  const abre = t % 24 < 12;
  const j = por(q, a, x, y, t, oi, { bracos: abre ? [[-60, 110], [60, -110]] : [[-30, 70], [30, -70]], rosto: { olha: 1, expr: 'sorriso' } });
  if (!oi) objeto(q, x - (abre ? 9 : 6), j.maos[0][1] - 2, abre ? 19 : 13, abre ? 14 : 6, (o) => { o.ret(0, 0, 19, 14, 27); o.ret(0, 3, 19, 2, 6); if (abre) o.ret(7, 0, 5, 2, 26); });
  objeto(q, x + 15, y - 12, 18, 12, (o) => { o.ret(0, 4, 18, 8, 19); for (let i = 1; i < 18; i += 3) o.ret(i, 5, 1, 6, 11); o.ret(2, 0, 7, 4, 16); o.ret(9, 1, 7, 3, 6); });
  return j;
};
const jornal: Fazer = (q, a, x, y, t, oi) => {
  cadeira(q, x, y);
  const j = por(q, a, x, y, t, oi, { ...NA_CADEIRA, bracos: [[-54, 120], [54, -120]], rosto: { olha: 1, expr: (t >> 5) % 2 ? 'serio' : 'susto' } });
  const fy = j.cabeca[1] + 9;
  if (!oi) objeto(q, x - 15, fy, 31, 18, (o) => { o.ret(0, 0, 31, 18, 5); o.ret(15, 0, 1, 18, 4); o.ret(2, 2, 11, 3, 1); o.ret(18, 2, 11, 6, 3); for (let i = 7; i < 17; i += 2) { o.ret(2, i, 11, 1, 3); if (i > 8) o.ret(18, i, 11, 1, 3); } });
  return j;
};
/** Quem está sem trabalho: a página dos classificados, um círculo vermelho e outro riscado. */
const classificados: Fazer = (q, a, x, y, t, oi) => {
  cadeira(q, x, y); const marca = t % 60 > 30;
  const j = por(q, a, x, y, t, oi, { ...NA_CADEIRA, queixo: [0, 3], bracos: [[-54, 120], [54, marca ? -96 : -120]], rosto: { olha: 1, expr: 'dor', pisca: t % 40 > 34 } });
  if (!oi) objeto(q, x - 15, j.cabeca[1] + 11, 31, 18, (o) => { o.ret(0, 0, 31, 18, 5); escrever(o, 4, 2, 'VAGAS', 1); for (let i = 9; i < 17; i += 2) { o.ret(2, i, 11, 1, 3); o.ret(18, i, 11, 1, 3); } o.linha(2, 9, 13, 13, 16); if (marca) { o.ret(17, 8, 13, 1, 16); o.ret(17, 12, 13, 1, 16); o.ret(17, 8, 1, 5, 16); o.ret(29, 8, 1, 5, 16); } });
  return j;
};
const telefona: Fazer = (q, a, x, y, t, oi) => {
  const nx = x + Math.round(Math.sin(t / 16) * 6); const p = onda(t, 2);
  const j = por(q, a, nx, y, t, oi, { pernas: [[-6 - 5 * p, 0], [6 - 5 * p, 0]], bracos: [[-50, -96 - 16 * p], [50, 172]], maosNoRosto: true, rosto: { vira: -1, fala: !oi && t % 5 < 3 } });
  if (!oi) { const [cx, cy] = j.cabeca; objeto(q, cx + 11, cy - 5, 4, 10, (o) => { o.ret(0, 0, 4, 10, 1); o.ret(0, 2, 1, 6, 27); }); }
  return j;
};
const trico: Fazer = (q, a, x, y, t, oi) => {
  const b = onda(t, 5);
  objeto(q, x - 16, y - 40, 32, 40, (o) => { o.ret(4, 2, 24, 22, 12); for (let i = 7; i < 26; i += 4) o.ret(i, 4, 2, 18, 11); o.ret(2, 24, 28, 3, 12); o.ret(5, 27, 2, 9, 2); o.ret(25, 27, 2, 9, 2); for (let i = 0; i < 32; i++) o.ret(i, 38 - Math.round(Math.abs(i - 16) ** 2 / 70), 1, 2, 2); });
  const j = por(q, a, x, y, t, oi, { ...NA_CADEIRA, tomba: b, bracos: [[-36, 96], [36, -96]], rosto: { olha: 1, expr: 'sorriso' } });
  if (!oi) { const my = j.maos[0][1]; const k = (t >> 1) % 2; q.linha(x - 7, my - 5 - k, x + 3, my + 2, 5); q.linha(x + 8, my - 4 + k, x - 2, my + 2, 5); objeto(q, x - 7, my + 1, 14, 9, (o) => { for (let i = 0; i < 9; i++) o.ret(0, i, 14, 1, (i >> 1) % 2 ? 16 : 19); }); q.linha(x + 7, my + 6, x + 18, y - 3, 16); }
  objeto(q, x + 16, y - 7, 8, 8, (o) => { o.elipse(4, 4, 4, 4, 16); o.linha(1, 3, 6, 6, 15); o.linha(2, 6, 6, 2, 15); });
  return j;
};
const rega: Fazer = (q, a, x, y, t, oi) => {
  const j = por(q, a, x - 6, y, t, oi, { lado: 1, bracos: [[-10, 0], [70, 84]], rosto: { vira: 2, olha: 1, expr: 'sorriso' } });
  objeto(q, x + 15, y - 8, 12, 8, (o) => { o.ret(0, 0, 12, 2, 18); o.ret(1, 2, 10, 6, 10); });
  const cresce = 9 + (Math.floor(t / 30) % 3) * 2; q.ret(x + 20, y - 8 - cresce, 2, cresce, 22); for (let i = 0; i < cresce; i += 4) { q.elipse(x + 17, y - 10 - i, 3, 1, 23); q.elipse(x + 24, y - 12 - i, 3, 1, 23); } q.elipse(x + 20, y - 10 - cresce, 2, 2, 31); q.px(x + 20, y - 10 - cresce, 19);
  if (!oi) { const [mx, my] = j.maos[1]; objeto(q, mx - 4, my - 3, 14, 8, (o) => { o.ret(0, 1, 8, 7, 26); o.linha(8, 5, 12, 1, 27); o.ret(11, 0, 3, 2, 27); }); for (let i = 0; i < 4; i++) q.px(mx + 10 + (i % 2), my - 1 + ((t + i * 3) % 12), 28); }
  return j;
};
const cochila: Fazer = (q, a, x, y, t, oi) => {
  cadeira(q, x, y);
  const j = por(q, a, x, y, t, oi, { ...NA_CADEIRA, tomba: 3, queixo: [1, 2], bracos: [[-14, 30], [14, -30]], rosto: { pisca: true, expr: 'sono' } });
  if (!oi) for (let i = 0; i < 2; i++) { const v = (t + i * 11) % 22; escrever(q, x + 10 + (v >> 2), y - 46 - (v >> 1), 'Z', 26, 1 + (v > 11 ? 1 : 0)); }
  return j;
};

/** O que a escolha de quem joga pôs na rotina: a marca e o que se vê. */
const DA_ESCOLHA: readonly (readonly [string, Fazer, number, number])[] = [
  ['boleiro', embaixadinha, 7, 40], ['leitura_na_infancia', livro, 3, 90], ['telas_cedo', celular, 2, 30], ['sedentario', celular, 7, 60], ['musica_cedo', danca, 3, 13], ['musico', violao, 13, 90], ['criador_conteudo', celular, 13, 50], ['cursando', licao, 17, 40],
];
const COM_APARELHO: readonly Fazer[] = [celular, danca, telefona];
const FORMAIS: readonly string[] = ['terno', 'blazer', 'linho', 'gala', 'policia', 'obra', 'mecanico', 'jaleco', 'toga', 'escolar'];

function listaDa(idade: number, rica = false): readonly Fazer[] {
  if (idade < 2) return [chocalho, engatinha];
  if (idade < 6) return [blocos, desenha, aviao];
  if (idade < 12) return [aviao, desenha, corda, livro, licao];
  if (idade < 18) return [celular, danca, licao, livro];
  if (rica && idade < 60) return [cafe, telefona, jornal, danca];
  if (idade < 60) return [cafe, varre, telefona, jornal, dobra, rega];
  return [trico, cafe, rega, jornal, cochila];
}
export const AFAZERES: Readonly<Record<string, Fazer>> = { blocos, desenha, aviao, chocalho, engatinha, corda, embaixadinha, celular, livro, licao, violao, danca, cafe, varre, dobra, jornal, telefona, trico, rega, cochila };
export type Rotina = (q: Quadro, a: Aparencia, x: number, y: number, t: number, oi: boolean) => Juntas;
/** Uma coisa diferente para cada pessoa da sala, e outra no ano seguinte. */
export function rotinas(vida: EstadoVida, gente: readonly { id: string; ap: Aparencia }[]): Map<string, { faz: Rotina; ap: Aparencia }> {
  const usadas = new Set<Fazer>();
  const mapa = new Map<string, { faz: Rotina; ap: Aparencia }>();
  const rica = vida.idade < 18 && (vida.entidades['eu']!.n['classe_origem'] ?? 0) >= 5;
  const q = vida.entidades['eu']!.q;
  // O rosto da casa: sem emprego ou com alguém a menos, ninguém sorri no seu canto.
  const pesado = vida.idade < 18 && Object.values(vida.entidades).some((p) => (['mae', 'pai'].includes(p.id) && p.vivo !== false && !p.q['ausente'] && p.q['desempregado'] && vida.ano - p.q['desempregado'].ano < 2 && p.q['desempregado'].idade > 0) || (['mae', 'pai', 'avo', 'irmao'].includes(p.id) && p.vivo === false && p.morte !== undefined && vida.ano - p.morte < 1));
  const alegres: readonly Fazer[] = [danca, violao, corda, embaixadinha];
  for (const { id, ap: como } of gente) {
    const perdeu = vida.entidades[id]?.q['desempregado'];
    // O jornal dos classificados é do começo: quem está parado há anos já faz outra coisa da vida.
    const parado = id !== 'eu' && perdeu !== undefined && vida.ano - perdeu.ano < 2 && vida.entidades[id]?.q['desempregado'] !== undefined && vida.entidades[id]!.q['desempregado']!.idade > 0 && como.idade >= 18 && reservaDaFamilia(vida) < RESERVA_QUE_SEGURA;
    const ap = pesado || (id === 'eu' && (vida.entidades['eu']!.n['felicidade'] ?? 50) < 35) ? { ...como, triste: true } : como;
    const daEscolha = id === 'eu' && vida.idade % 3 !== 1 ? DA_ESCOLHA.filter(([m, , de, ate]) => (q[m]?.v ?? 0) > 0 && vida.idade >= de && vida.idade <= ate).map((x) => x[1]) : [];
    const lista = (daEscolha.length ? daEscolha : listaDa(ap.idade, rica)).filter((f) => !usadas.has(f));
    const todas = (lista.length ? lista : listaDa(ap.idade, rica)).filter((f) => (vida.ano > 1995 || !COM_APARELHO.includes(f)) && !(pesado && alegres.includes(f)));
    // Quem está doente fica no seu canto: o pai saía do hospital dançando de fone.
    const faz = id !== 'eu' && ap.estado === 'doente' && ap.idade >= 4 ? cochila : parado && !usadas.has(classificados) ? classificados : todas[(vida.ano + Math.floor(sorte(`${id}${vida.semente}`, 'rotina') * 7)) % todas.length] ?? cochila;
    usadas.add(faz);
    // Ninguém varre a sala de terno: em casa, a roupa é a de casa.
    mapa.set(id, { faz, ap: FORMAIS.includes(ap.roupa) && ap.estado !== 'luto' ? { ...ap, roupa: ap.idade < 14 ? 'listrada' : sorte(id, 'casa') < 0.5 ? 'camiseta' : 'polo', tinta: CORES_DE_ROUPA[Math.floor(sorte(`${id}${vida.ano >> 1}`, 'cor') * CORES_DE_ROUPA.length)] } : ap });
  }
  return mapa;
}
/** Onde cada um fica quando a casa está viva: quem joga na frente, e espaço para cada um fazer o seu. */
export const ESPALHADOS: readonly (readonly (readonly [number, number])[])[] = [
  [[100, 4]], [[74, 5], [130, 0]], [[100, 8], [48, -2], [150, -2]], [[84, 9], [38, -3], [126, -5], [162, 4]], [[100, 9], [68, -6], [132, -6], [36, 4], [164, 4]],
];

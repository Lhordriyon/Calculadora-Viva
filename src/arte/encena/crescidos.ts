import { escrever } from '../letras.ts';
import { chao, objeto, parede, sofa } from '../moveis.ts';
import { posar, type Juntas, type Pose } from '../corpo.ts';
import { RODAPE } from '../base.ts';
import { ceu } from '../fora.ts';
import { quintal } from './telhas2.ts';
import type { Quadro } from '../quadro.ts';
import type { Aparencia } from '../gente.ts';
import { balao, camaDeLado, cozinha, naCadeira, nuvemDePensar, quarto, relogioDeParede } from './lugares.ts';
import { adulto, alguem, balanco, entre, gente, gota, sala, toque, vai, type Cenario, type Toque } from './pecas.ts';

const SENTA: Pose = { pernasNaFrente: true, quadril: 5, pernas: [[-66, 32], [66, -32]] };
const DANCA: Pose[] = [{ bracos: [[-150, -170], [70, 130]], pernas: [[-20, 10], [24, -10]], tronco: 8 }, { bracos: [[-70, -130], [150, 170]], pernas: [[-24, 10], [20, -10]], tronco: -8 }];
/** O celular de perto, com a conversa desenhada dentro. */
function celular(q: Quadro, x: number, y: number, tela: (o: Quadro) => void, fundo = 28): void {
  objeto(q, x, y, 46, 78, (o) => { o.ret(2, 0, 42, 78, 1); o.ret(0, 2, 46, 74, 1); o.ret(3, 5, 40, 66, fundo); o.ret(18, 2, 10, 1, 3); o.ret(20, 73, 6, 2, 3); tela(o); });
}
const mesaLonga = (q: Quadro, x: number, y: number, w: number): void => objeto(q, x, y, w, 26, (o) => { o.ret(0, 0, w, 4, 11); o.ret(0, 3, w, 2, 12); o.ret(4, 5, 4, 21, 12); o.ret(w - 8, 5, 4, 21, 12); });

/** O capuz de dinossauro: por trás da cabeça, os espinhos; por cima, os dentes de feltro. */
export function dino(q: Quadro, a: Aparencia, pose: Pose, x: number, y: number): Juntas {
  const verde: Aparencia = { ...a, roupa: alguem('dino', a.idade, a.mulher, 'moletom').roupa, tinta: [23, 22] };
  for (const mais of [1, 0]) for (let k = 0; k < 9; k++) q.elipse(x + 6 + k * 2.4, y - 11 + k * 0.9, 5 - k * 0.5 + mais, 5 - k * 0.5 + mais, mais ? 0 : k % 3 === 2 ? 22 : 23);
  const j = posar(q, verde, pose, x, y);
  const [cx, cy] = j.cabeca;
  for (let i = -17; i <= 17; i++) { const alto = Math.round(Math.sqrt(1 - (i / 18) ** 2) * 19); for (let k = 0; k <= alto; k++) { const yy = cy - k + 2; if (Math.abs(i) < 11 && k < 8) continue; q.px(cx + i, yy, Math.abs(i) === 17 || k === alto ? 0 : i > 7 ? 22 : 23); } }
  for (const i of [-9, -3, 3, 9]) { const h = Math.round(Math.sqrt(1 - (i / 18) ** 2) * 19); q.ret(cx + i - 2, cy - h - 1, 5, 3, 19); q.ret(cx + i - 1, cy - h - 3, 3, 2, 19); q.px(cx + i, cy - h - 4, 18); }
  for (const i of [-8, -4, 0, 4, 8]) { q.ret(cx + i - 1, cy - 6, 3, 1, 6); q.px(cx + i, cy - 5, 6); }
  for (const i of [-12, 12]) { q.elipse(cx + i, cy - 9, 2, 2, 6); q.px(cx + i, cy - 9, 0); }
  return j;
}
const baloes = (q: Quadro, t: number, c: readonly number[]): void => c.forEach((cor, i) => { const x = 28 + i * (148 / Math.max(1, c.length - 1)); const y = 72 + (i % 2) * 7 + Math.round(Math.sin(t / 7 + i)); q.linha(Math.round(x), y + 8, Math.round(x) + 1, y + 20, 6); q.elipse(Math.round(x), y, 6, 7, 0); q.elipse(Math.round(x), y, 5, 6, cor); q.ret(Math.round(x) - 3, y - 4, 2, 2, 6); });
function bolo(q: Quadro, x: number, y: number, cor: number, t: number): void {
  objeto(q, x - 14, y - 20, 29, 20, (o) => { o.ret(0, 9, 29, 11, 13); o.ret(0, 9, 29, 4, cor); for (let i = 2; i < 29; i += 6) o.ret(i, 13, 2, 3, cor); o.ret(5, 2, 19, 7, 6); o.ret(5, 2, 19, 2, cor); });
  q.ret(x, y - 25, 2, 6, 27); q.px(x, y - 27 - (t % 4 > 1 ? 1 : 0), 19); q.px(x + 1, y - 27, 18);
}
/** O tema do aniversário: o rugido na porta, a camisa do time ou o voo do sofá. */
export const festaTema: Cenario = (q, e) => {
  const { t } = e;
  const toques: Toque[] = [];
  const eu: Aparencia = { ...e.eu, estado: 'saudavel' };
  const { papel, ap: mae } = adulto(e);
  if (e.quando === 'antes') {
    const noQuintal = /quintal/.test(e.texto ?? ''), noSalao = /salão/.test(e.texto ?? '');
    if (noQuintal) quintal(q, t, false, e.ctx.nivel); else sala(q, e, 0);
    if (noSalao) { q.ret(0, 0, q.w, 96, 28); q.ret(0, 94, q.w, 3, 27); objeto(q, 62, 54, 76, 12, (o) => { o.ret(0, 0, 76, 12, 30); escrever(o, 5, 3, 'SALÃO DE FESTAS', 20); }); for (let i = 0; i < 5; i++) objeto(q, 146, 148 - i * 5, 22, 6, (o) => o.ret(0, 0, 22, 6, i % 2 ? 5 : 6)); }
    if (noQuintal) { for (let i = 0; i < 22; i++) { const x = i * 9 + 2, y = 58 + Math.round(Math.sin((i / 21) * Math.PI) * 9); q.linha(x, y, x + 9, 58 + Math.round(Math.sin(((i + 1) / 21) * Math.PI) * 9), 1); for (let k = 0; k < 5; k++) q.ret(x + 1, y + 1 + k, 6 - k, 1, [16, 19, 27, 31][i % 4]!); } objeto(q, 24, 136, 30, 18, (o) => { o.ret(0, 0, 30, 4, 6); o.ret(3, 4, 3, 14, 4); o.ret(24, 4, 3, 14, 4); }); objeto(q, 27, 124, 15, 12, (o) => { o.ret(0, 4, 15, 8, 12); o.ret(0, 2, 15, 3, 31); o.ret(7, 0, 1, 2, 19); }); objeto(q, 45, 119, 7, 17, (o) => { o.ret(2, 0, 3, 4, 16); o.ret(0, 4, 7, 13, 23); o.ret(0, 8, 7, 4, 6); }); }
    const qual = Math.floor(t / 14) % 3;
    // A festa de quem pode: o mágico tira o coelho da cartola enquanto a piscina de bolinha enche.
    if (/mágico/.test(e.texto ?? '')) {
      const sai = Math.min(9, Math.max(0, (t % 40) - 10)); const mg = gente(q, alguem('magico da festa', 38, false, 'terno'), { bracos: [[-44, 60], [44, -60]], rosto: { vira: 1, olha: 1, expr: 'riso' } }, 38, 156); const cx = 38; const cy = mg.maos[0][1] + 1;
      if (sai > 0) objeto(q, cx - 4, cy - 4 - sai, 9, sai + 5, (o) => { o.ret(0, 0, 3, 5, 31); o.ret(6, 0, 3, 5, 31); o.px(1, 2, 16); o.px(7, 2, 16); o.ret(0, 4, 9, 12, 31); o.px(2, 6, 0); o.px(6, 6, 0); o.ret(4, 8, 1, 1, 16); });
      objeto(q, cx - 9, cy, 19, 13, (o) => { o.ret(0, 0, 19, 3, 3); o.ret(3, 3, 13, 10, 2); o.ret(3, 9, 13, 2, 16); });
      toques.push(toque('', 38, 156, mg, 'Ele subiu no preço. O coelho, digo.'));
      for (let i = 0; i < 46; i++) q.elipse(94 + ((i * 17) % 38), 148 - ((i * 7) % 13) - (Math.floor(t / 4 + i) % 9 === 0 ? 2 : 0), 3, 3, [16, 19, 27, 23, 31][i % 5]!); q.ret(90, 148, 46, 8, 27); q.ret(90, 148, 46, 2, 28);
    }
    const jm = gente(q, mae, { lado: -1, bracos: [[-40, -60], [-54, -100]], rosto: { vira: -3, olha: 1, expr: t % 40 < 28 ? 'foco' : 'sorriso' } }, 146, 152);
    const [x, y] = jm.maos[1]; objeto(q, x - 9, y - 12, 15, 20, (o) => { o.ret(0, 0, 15, 20, 6); for (let i = 0; i < 5; i++) { o.moldura(2, 2 + i * 3, 2, 2, 3); o.ret(6, 3 + i * 3, 7 - (i % 3), 1, 26); } });
    const j = gente(q, eu, { bracos: [[-16, 30], [40, 165]], maosNoRosto: true, rosto: { vira: -1, olha: -1, expr: 'foco' } }, 74, 153);
    nuvemDePensar(q, 76, 82, 32, 17, [j.cabeca[0] + 2, j.cabeca[1] - 20], () => {
      if (qual === 0) { q.elipse(76, 86, 11, 6, 23); q.ret(84, 73, 5, 12, 23); q.ret(84, 71, 12, 6, 23); q.px(90, 73, 0); q.ret(90, 77, 6, 1, 6); for (const k of [68, 73, 78]) q.ret(k, 78, 3, 3, 19); for (const k of [70, 80]) q.ret(k, 90, 4, 5, 22); q.linha(66, 86, 56, 82, 23); q.linha(66, 88, 56, 82, 23); }
      if (qual === 1) { q.elipse(76, 82, 11, 11, 0); q.elipse(76, 82, 10, 10, 6); q.elipse(76, 82, 3, 3, 1); for (const a of [0, 72, 144, 216, 288]) { const r = ((a - 90) * Math.PI) / 180; q.linha(76 + Math.round(Math.cos(r) * 4), 82 + Math.round(Math.sin(r) * 4), 76 + Math.round(Math.cos(r) * 8), 82 + Math.round(Math.sin(r) * 8), 1); q.elipse(76 + Math.round(Math.cos(r) * 9), 82 + Math.round(Math.sin(r) * 9), 1, 1, 1); } }
      if (qual === 2) { for (let k = 0; k < 20; k++) q.ret(76 - 4 - (k >> 1), 72 + k, 8 + k, 1, k % 7 === 6 ? 15 : 16); q.ret(70, 70, 12, 3, 19); q.elipse(76, 82, 4, 4, 19); q.ret(75, 79, 2, 6, 15); q.ret(75, 79, 3, 2, 15); }
    });
    toques.push(toque('eu', 74, 153, j, ['Roar?', 'Gol?', 'Voar?'][qual]!), toque(papel, 146, 152, jm, 'Decide logo, que a loja fecha às seis!'));
    return toques;
  }
  sala(q, e, 0);
  if (e.escolha === 0) {
    baloes(q, t, [23, 19, 24, 19, 23]);
    objeto(q, 24, 74, 34, 74, (o) => { o.ret(0, 0, 34, 74, 12); o.ret(4, 4, 26, 70, 28); o.ret(4, 52, 26, 22, 23); });
    const ruge = t % 16 < 9;
    const primos = [alguem('primo que chorou um', 4, false, 'listrada'), alguem('primo que chorou dois', 5, true, 'camiseta')];
    primos.forEach((a, i) => { const x = 46 - i * 20 + (ruge ? -3 : 0); const jj = gente(q, a, { lado: 1, tronco: ruge ? -16 : 0, bracos: [[60, 120], [80, 130]], rosto: { vira: 3, expr: t > 8 + i * 10 ? 'choro' : 'susto' } }, x, 150 + i * 4, false, 9); if (!i) toques.push(toque('', x, 150, jj, 'MÃE! TEM UM BICHO AQUI!')); });
    const j = dino(q, eu, { tronco: ruge ? -8 : 0, bracos: ruge ? [[-120, -60], [-100, -50]] : [[-60, -90], [50, 90]], pernas: [[-16, 0], [16, 0]], rosto: { vira: -3, expr: ruge ? 'raiva' : 'riso' } }, 104, 152);
    if (ruge) balao(q, 108, 62, 'ROAAAR!', 22, 2);
    mesaLonga(q, 128, 128, 46); bolo(q, 151, 129, 23, t);
    toques.push(toque('eu', 104, 152, j, 'ROAAAR! Oi, tia. ROAAAR!'), { x: 134, y: 100, w: 36, h: 30, fala: 'Cinco minutos até alguém meter o dedo.' });
    return toques;
  }
  if (e.escolha === 1) {
    baloes(q, t, [16, 6, 16, 6, 16]);
    const camisa = (a: Aparencia): Aparencia => ({ ...a, roupa: alguem('camisa do time', a.idade, a.mulher, 'camiseta').roupa, tinta: [16, 15] });
    const pulo = Math.abs(balanco(t, 1)) * 5;
    const torcida = [['mae', mae, 50], ['pai', e.quem('pai') ?? alguem('tio do rival', 40, false, 'camiseta'), 152]] as [string, Aparencia, number][];
    for (const [p, a, x] of torcida) { const jj = gente(q, camisa(a), { bracos: [[-150, -165], [150, 165]], rosto: { vira: x < 100 ? 2 : -2, expr: 'riso' } }, x, 148); q.ret(x - 2, jj.cabeca[1] + 19, 2, 7, 6); q.ret(x + 1, jj.cabeca[1] + 19, 3, 7, 6); q.px(x + 2, jj.cabeca[1] + 21, 16); q.ret(x + 2, jj.cabeca[1] + 21, 1, 3, 16); objeto(q, x - 17, jj.maos[0][1] - 13, 36, 8, (o) => { o.ret(0, 0, 36, 8, 16); for (let i = 0; i < 36; i += 8) o.ret(i, 0, 4, 8, 6); }); toques.push(toque(p, x, 148, jj, p === 'mae' ? 'É CAMPEÃO! Campeão de quê? Sei lá!' : 'Eu torço para o rival. Hoje não.')); }
    mesaLonga(q, 70, 130, 60);
    const j = gente(q, camisa(eu), { bracos: [[-130, -160], [130, 160]], pernas: [[-20, 10], [20, -10]], rosto: { expr: 'riso' } }, 84, 153 - pulo);
    q.ret(83, j.cabeca[1] + 17, 3, 1, 6); q.ret(85, j.cabeca[1] + 17, 1, 5, 6);
    bolo(q, 114, 131, 16, t);
    toques.push(toque('eu', 84, 153, j, 'GOOOL! Foi gol?'));
    return toques;
  }
  const capa = (x: number, y: number, k: number): void => { for (let i = 0; i < 24; i++) { const o = Math.round(Math.sin((i + t * 2) / 4) * 2); q.ret(x - i - 1, y + o - 1 + (i >> 2), 1, 9 + (i >> 1) + 2, 0); q.ret(x - i, y + o + (i >> 2), 1, 9 + (i >> 1), i % 9 > 6 ? 15 : 16); } void k; };
  baloes(q, t, [16, 19, 27, 19, 16]);
  sofa(q, 26, 148, 62, 26, 25, 27);
  const heroi: Aparencia = { ...eu, roupa: alguem('heroi', eu.idade, eu.mulher, 'moletom').roupa, tinta: [26, 25] };
  if (e.certo || t < 14) {
    const k = e.certo ? (t % 40) / 30 : t / 14;
    const v = Math.min(1, k); const x = vai(62, e.certo ? 138 : 124, v); const y = vai(122, 150, v) - Math.sin(v * Math.PI) * (e.certo ? 34 : 20);
    const voa = v < 1;
    if (voa) capa(x + 1, y - 30, 0);
    const j = posar(q, heroi, voa ? { lado: 1, tronco: 62, bracos: [[92, 92], [96, 96]], pernas: [[-70, -84], [-60, -76]], rosto: { vira: 2, expr: 'riso' } } : { bracos: [[-38, 52], [38, -52]], rosto: { expr: 'riso' } }, x, y);
    const plateia = [[mae, 152, 'susto', papel], [alguem('tia da festa', 51, true, 'florido'), 172, 'riso', '']] as const;
    for (const [a, px, ex, p] of plateia) { const jj = gente(q, a, { lado: -1, bracos: [[-90, -140], [-80, -120]], rosto: { vira: -3, expr: voa ? 'susto' : ex } }, px, 142, false, 9); toques.push(toque(p, px, 142, jj, p ? 'DESCE DAÍ! …voou mesmo?' : 'Eu vi. Voou. Eu juro.')); }
    if (voa && e.certo) for (let i = 0; i < 4; i++) q.ret(Math.round(x) - 46 - i * 5, Math.round(y) - 40 + i * 8, 10, 1, 6);
    toques.push({ x: Math.round(x) - 20, y: Math.round(y) - 50, w: 40, h: 50, quem: 'eu', fala: 'PARA O ALTO! E PARA O TAPETE!' }); void j;
    return toques;
  }
  mesaLonga(q, 128, 128, 46); bolo(q, 156, 129, 16, t);
  const j = gente(q, heroi, { ...SENTA, bracos: [[-40, 60], [50, 168]], maosNoRosto: true, rosto: { vira: 0, olha: -1, expr: t < 40 ? 'choro' : 'sorriso' } }, 106, 153);
  for (let i = 0; i < 10; i++) q.ret(88 - i, 138 + (i >> 1), 2, 14 - (i >> 1), 16);
  q.elipse(j.cabeca[0] + 5, j.cabeca[1] - 13, 4, 3, 0); q.elipse(j.cabeca[0] + 5, j.cabeca[1] - 13, 3, 2, 17);
  for (let i = 0; i < 3; i++) { const a = t / 4 + i * 2.1; const x = Math.round(j.cabeca[0] + Math.cos(a) * 16); const y = Math.round(j.cabeca[1] - 20 + Math.sin(a) * 4); q.ret(x - 1, y, 3, 1, 19); q.ret(x, y - 1, 1, 3, 19); }
  const jm = gente(q, mae, { lado: 1, bracos: [[50, 84], [60, 92]], rosto: { vira: 3, olha: 1, expr: 'foco' } }, 56, 152);
  objeto(q, jm.maos[1][0], jm.maos[1][1] - 9, 9, 14, (o) => { o.ret(0, 0, 9, 14, 1); o.ret(1, 1, 7, 11, 28); }); if (t % 12 < 2) { q.elipse(jm.maos[1][0] + 12, jm.maos[1][1] - 6, 6, 6, 6); q.elipse(jm.maos[1][0] + 12, jm.maos[1][1] - 6, 3, 3, 20); }
  toques.push(toque('eu', 106, 153, j, 'Herói também cai. Dói igual.'), toque(papel, 56, 152, jm, 'Deixa eu ver o galo. Sorri! Essa vai para o álbum.'));
  return toques;
};

export function radio(q: Quadro, x: number, y: number, t: number, sem: boolean, toca: boolean): void {
  objeto(q, x - 18, y - 24, 36, 24, (o) => { o.ret(2, 0, 32, 24, 11); o.ret(0, 3, 36, 19, 11); o.ret(2, 20, 32, 2, 12); o.ret(4, 5, 17, 13, 13); for (let i = 5; i < 20; i += 2) o.ret(i, 6, 1, 11, 10); o.ret(23, 5, 10, 5, toca ? 20 : 9); o.ret(toca ? 25 + ((t >> 3) % 5) : 27, 5, 1, 5, 16); o.elipse(25, 15, 2, 2, 19); if (sem) { o.px(31, 15, 0); o.px(32, 15, 3); } else o.elipse(31, 15, 2, 2, 19); });
  if (toca) for (let i = 0; i < 3; i++) { const v = (t + i * 7) % 21; const nx = x - 12 + i * 11 + Math.round(Math.sin(v / 3) * 2); q.ret(nx, y - 30 - v, 2, 2, 0); q.ret(nx + 2, y - 35 - v, 1, 6, 0); q.ret(nx + 2, y - 35 - v, 3, 1, 0); }
}
/** O rádio em que ninguém mexe: a bola, o botão que rola e três jeitos de encarar a avó. */
export const radioDaAvo: Cenario = (q, e) => {
  const { t } = e;
  const toques: Toque[] = [];
  const avo = e.quem('avo') ?? alguem('dona do radio', 68, true, 'florido');
  const comoda = (x: number): void => objeto(q, x, 112, 52, 34, (o) => { o.ret(0, 0, 52, 4, 11); o.ret(2, 4, 48, 28, 12); for (const y of [7, 19]) { o.ret(5, y, 42, 10, 11); o.ret(23, y + 4, 6, 2, 19); } });
  const samambaia = (x: number, treme = 0): void => {
    q.linha(x, 40, x, 72, 12);
    objeto(q, x - 8, 78, 17, 11, (o) => { o.ret(0, 0, 17, 3, 18); o.ret(1, 3, 15, 5, 10); o.ret(3, 8, 11, 3, 11); });
    for (let i = -4; i <= 4; i++) for (let k = 0; k < 15; k++) { const px = x + Math.round(i * k * 0.32) + (k > 8 ? treme : 0); const py = 78 - Math.round(Math.sin((k / 14) * 2.6) * (11 - Math.abs(i))) + (k > 9 ? (k - 9) * Math.abs(i) * 0.5 : 0); q.ret(px, Math.round(py), 2, 2, (k + i) % 3 ? 23 : 22); q.px(px + (k % 2 ? 2 : -1), Math.round(py) + 1, 24); }
  };
  if (e.quando === 'antes') {
    sala(q, e, 0);
    // a janela do quintal, com a avó no varal
    objeto(q, 112, 58, 62, 48, (o) => { o.ret(0, 0, 62, 48, 6); o.ret(3, 3, 56, 42, 28); o.ret(3, 32, 56, 13, 23); o.linha(3, 14, 58, 14, 4); for (const [x, c] of [[6, 16], [18, 6], [46, 27]] as const) { o.ret(x, 14, 10, 13, c); o.ret(x, 14, 10, 1, 19); } o.elipse(37, 21, 5, 5, 4); o.ret(33, 26, 9, 15, 19); o.ret(31, 17 - (t % 8 > 3 ? 1 : 0), 2, 8, 9); o.ret(3, 23, 56, 1, 6); o.ret(30, 3, 2, 42, 6); });
    comoda(28); samambaia(92);
    const cai = Math.min(1, (t % 60) / 8);
    // o rádio caiu de lado, no chão
    objeto(q, 76, 126, 24, 28, (o) => { o.ret(0, 2, 24, 26, 11); o.ret(2, 4, 3, 22, 12); o.ret(6, 5, 13, 13, 13); for (let i = 6; i < 18; i += 2) o.ret(6, i, 13, 1, 10); o.ret(6, 20, 5, 6, 9); o.ret(15, 21, 4, 4, 19); });
    const bx = Math.round(66 - cai * 20); q.elipse(bx, 150, 5, 5, 0); q.elipse(bx, 150, 4, 4, 6); q.ret(bx - 1, 149, 3, 3, 1);
    const rx = Math.round(104 + cai * 12); q.elipse(rx, 154, 3, 3, 0); q.elipse(rx, 154, 2, 2, 19); q.px(rx + (t % 4 > 1 ? 1 : 0), 153, 18);
    const j = gente(q, e.eu, { bracos: [[-50, 150], [50, -150]], maosNoRosto: true, rosto: { vira: -3, olha: 1, expr: 'susto' } }, 144, 153);
    toques.push(toque('eu', 144, 153, j, 'Foi a bola! Eu só… chutei ela.'), { x: 76, y: 124, w: 26, h: 30, fala: '…crec.' }, { x: 112, y: 58, w: 62, h: 46, quem: 'avo', fala: '(Canta, no quintal, sem saber.)' });
    return toques;
  }
  if (e.escolha === 0) {
    if (t < 38) {
      ceu(q, 96, t, false, 'tarde'); q.ret(0, 88, q.w, 22, 9); q.ret(0, 88, q.w, 1, 12); q.ret(0, 108, q.w, 52, 23); for (let i = 0; i < 40; i++) q.ret((i * 47) % 200, 112 + ((i * 31) % 44), 1, 2, 22);
      for (const x of [26, 172]) q.ret(x, 70, 3, 64, 12); q.linha(26, 76, 172, 76, 5);
      for (const [x, c, s] of [[36, 6, 5], [56, 16, 15], [150, 27, 26]] as const) objeto(q, x, 76 + (balanco(t + x, 3) ? 1 : 0), 16, 24, (o) => { o.ret(0, 0, 16, 6, c); o.ret(3, 6, 10, 18, c); o.ret(3, 20, 10, 2, s); o.ret(2, 0, 2, 3, 19); o.ret(12, 0, 2, 3, 19); });
      const ja = gente(q, avo, { lado: -1, bracos: [[-150, -165], [-140, -160]], rosto: { vira: -2, olha: t > 18 ? 1 : -1, expr: 'serio' } }, 134, 150);
      objeto(q, 120, 76, 16, 22, (o) => { o.ret(0, 0, 16, 6, 24); o.ret(3, 6, 10, 16, 24); });
      const j = gente(q, e.eu, { lado: 1, tronco: 6, bracos: [[30, 60], [40, 80]], rosto: { vira: 2, olha: 1, expr: 'vergonha' } }, 72, 152);
      radio(q, j.maos[1][0] + 6, 150, t, true, false);
      toques.push(toque('avo', 134, 150, ja, t > 18 ? '“Era do ano em que eu casei.”' : '(Prende mais uma camisa. E outra.)'), toque('eu', 72, 152, j, 'Vó… o rádio…'));
      return toques;
    }
    sala(q, e, 0); samambaia(40);
    const ja = naCadeira(q, avo, 140, 148, { bracos: [[-64, -84], [30, -50]], rosto: { vira: -2, olha: 1, expr: 'sorriso' } });
    const j = naCadeira(q, e.eu, 60, 148, { bracos: [[-30, 60], [64, 84]], rosto: { vira: 2, olha: 1, expr: t > 60 ? 'riso' : 'foco' } });
    mesaLonga(q, 30, 130, 140); radio(q, 100, 131, t, false, t > 56);
    objeto(q, j.maos[1][0] - 2, j.maos[1][1] - 9, 7, 12, (o) => { o.ret(0, 3, 7, 9, 6); o.ret(2, 0, 3, 3, 16); o.ret(0, 6, 7, 3, 26); });
    if (t > 56 && t % 18 < 10) balao(q, 100, 64, 'XIIII', 3, 1);
    toques.push(toque('avo', 140, 148, ja, 'Chiado é tempero. Escuta: agora ela conta que ele é o pai.'), toque('eu', 60, 148, j, 'Ficou melhor que antes. Quase.'));
    return toques;
  }
  if (e.escolha === 1) {
    if (t < 38) {
      sala(q, e, 0); comoda(112); radio(q, 138, 113, t, true, false); samambaia(92, t < 14 ? balanco(t, 1) : 0);
      const k = entre(t, 12, 38); const p = balanco(t, 3);
      const x = Math.round(vai(74, 40, k));
      const j = gente(q, e.eu, t < 12 ? { bracos: [[-20, 20], [150, 170]], rosto: { vira: 2, olha: -1, expr: 'foco' } } : { lado: -1, tronco: -12, pernas: [[30 * p, 40], [-30 * p, 10]], bracos: [[-60, -120], [-50, -110]], rosto: { vira: t % 20 < 10 ? -3 : 3, expr: t % 20 < 10 ? 'vergonha' : 'susto' } }, x, 152);
      if (t < 10) { const y = vai(70, 82, t / 10); q.elipse(91, Math.round(y), 2, 2, 19); }
      toques.push(toque('eu', x, 152, j, 'Na ponta do pé. Ninguém viu. A samambaia viu.'), { x: 76, y: 66, w: 32, h: 26, fala: '(Um botão entre as folhas.)' });
      return toques;
    }
    // de noite: o dedo no lugar do botão
    sala(q, e, 0);
    comoda(112); radio(q, 138, 113, t, true, true); samambaia(48);
    const ja = gente(q, avo, { lado: 1, bracos: [[20, 30], [92, 100]], rosto: { vira: 3, olha: 1, expr: 'serio', pisca: t % 22 === 0 } }, 96, 152);
    escurece(q, 130, 100, 42);
    toques.push(toque('avo', 96, 152, ja, '(Passa o dedo onde faltava o botão. Não pergunta nada.)'), { x: 32, y: 66, w: 32, h: 26, fala: '(Se ela regar agora, aparece.)' });
    return toques;
  }
  cozinha(q, e, false);
  const irmao = e.quem('irmao') ?? alguem('irmao sem sobremesa', e.eu.idade + 2, false, 'camiseta');
  const ji = naCadeira(q, irmao, 62, 148, { bracos: [[-50, 110], [50, -110]], rosto: { vira: 3, olha: 0, expr: 'raiva', pisca: t % 50 === 0 } });
  const ja = naCadeira(q, avo, 100, 142, { bracos: [[-30, 60], [30, -60]], rosto: { vira: -3, olha: 1, expr: 'serio' } });
  const come = t % 24 < 8;
  const j = naCadeira(q, e.eu, 140, 148, { bracos: [[-30, 60], come ? [40, 168] : [40, 50]], maosNoRosto: come, rosto: { vira: t % 48 < 30 ? 1 : -3, olha: 1, expr: 'vergonha' } });
  gota(q, j.cabeca[0] + 13, j.cabeca[1] - 7, t);
  mesaLonga(q, 38, 130, 126);
  const pudim = (x: number): void => objeto(q, x - 8, 119, 17, 12, (o) => { o.ret(0, 9, 17, 3, 6); o.ret(3, 1, 11, 8, 19); o.ret(3, 0, 11, 3, 12); });
  pudim(92); pudim(120); objeto(q, 54, 127, 17, 4, (o) => { o.ret(0, 1, 17, 3, 6); });
  toques.push(toque('irmao', 62, 148, ji, `Dia ${1 + (Math.floor(t / 24) % 7)} de 7. Eu não esqueço.`), toque('avo', 100, 142, ja, 'Quem quebra não come pudim.'), toque('eu', 140, 148, j, '(O pudim desceu feito pedra.)'));
  return toques;
};

const luzes = (q: Quadro, t: number): void => { for (const [x, c, f] of [[40, 30, 0], [100, 16, 3], [160, 26, 6]] as const) { const d = Math.round(Math.sin((t + f) / 4) * 26); for (let y = 40; y < 118; y++) { const k = (y - 40) / 78; const w = Math.round(3 + k * 12); for (let i = -w; i < w; i++) if ((i + y) % 2 === 0) q.px(Math.round(x + d * k) + i, y, c); } } q.linha(100, 30, 100, 56, 3); q.elipse(100, 64, 8, 8, 0); q.elipse(100, 64, 7, 7, 4); for (let i = 0; i < 9; i++) q.ret(95 + (i % 3) * 4, 60 + Math.floor(i / 3) * 4, 2, 2, (i + t) % 3 ? 6 : 27); };
/** A festa de sábado: escondida, permitida ou vista pelo celular. */
export const festaEscondida: Cenario = (q, e) => {
  const { t } = e;
  const toques: Toque[] = [];
  const amigo = e.quem('amigo') ?? alguem('amigo da festa', e.eu.idade, true, 'regata');
  const mae = e.quem('mae') ?? adulto(e).ap;
  const pista = (certa: boolean): Juntas => {
    parede(q, RODAPE, 'lisa', 25, 1); chao(q, RODAPE, 'ladrilho', 2, 1); luzes(q, t);
    [0, 1, 2].forEach((i) => gente(q, alguem(`da festa ${i}`, 17, i % 2 === 0, (['regata', 'camiseta', 'florido'] as const)[i]!), { ...DANCA[((t >> 2) + i) % 2]!, rosto: { expr: 'riso' } }, [34, 66, 168][i]!, 130, false, 9));
    const ja = gente(q, amigo, { ...DANCA[((t >> 2) + 1) % 2]!, rosto: { vira: -2, expr: 'riso' } }, 136, 150 - (t % 4 > 1 ? 2 : 0));
    toques.push(toque('amigo', 136, 150, ja, 'ESSA É A MELHOR MÚSICA DO MUNDO! QUAL É?'));
    return gente(q, e.eu, certa ? { bracos: [[-40, 30], [60, 160]], maosNoRosto: true, rosto: { vira: 2, expr: 'vergonha' } } : { ...DANCA[(t >> 2) % 2]!, rosto: { vira: 2, expr: 'riso' } }, 98, 152 - (certa || t % 4 < 2 ? 0 : 2));
  };
  if (e.quando === 'antes') {
    quarto(q, e); camaDeLado(q, 26, 142, 70, 26);
    const ja = naCadeira(q, amigo, 64, 148, { bracos: [[-30, 50], [60, 130]], rosto: { vira: 3, expr: 'riso' } }, 16);
    celular(q, 82, 62, (o) => { o.ret(3, 5, 40, 66, 30); escrever(o, 8, 12, 'FESTA', 19, 1); escrever(o, 8, 22, 'SÁBADO', 6, 1); escrever(o, 14, 32, '22:00', 6, 1); for (let i = 0; i < 6; i++) { const h = 4 + ((t + i * 3) % 7) * 2; o.ret(8 + i * 5, 62 - h, 3, h, [16, 19, 24, 27, 31, 18][i]!); } }, 30);
    const j = gente(q, e.eu, { bracos: [[-30, 50], [40, 165]], maosNoRosto: true, rosto: { vira: t % 40 < 24 ? -3 : 3, olha: 0, expr: t % 40 < 24 ? 'sorriso' : 'vergonha' } }, 150, 152);
    toques.push(toque('amigo', 64, 148, ja, 'Para todo mundo, a gente está estudando. Matemática.'), toque('eu', 150, 152, j, 'E se a minha mãe ligar?'), { x: 82, y: 62, w: 46, h: 60, fala: 'De quem é a casa? Ninguém sabe.' });
    return toques;
  }
  if (e.escolha === 0) {
    if (t < 44) { const j = pista(false); toques.push(toque('eu', 98, 152, j, 'EU ESTOU ESTUDANDO MUITO!')); return toques; }
    // seis da manhã, de meia, com o tênis na mão
    parede(q, RODAPE, 'lisa', 30, 25); chao(q, RODAPE, 'tabua', 12, 13); objeto(q, 24, 58, 40, 36, (o) => { o.ret(0, 0, 40, 36, 6); o.ret(3, 3, 34, 30, 18); o.ret(3, 3, 34, 12, 17); o.elipse(20, 22, 5, 5, 20); o.ret(3, 23, 34, 10, 25); o.ret(19, 3, 2, 30, 6); });
    relogioDeParede(q, 88, 72, 360);
    sofa(q, 106, 146, 72, 26, 25, 27);
    const jm = naCadeira(q, mae, 146, 150, { tomba: 4, bracos: [[-30, 60], [20, -20]], rosto: { vira: -2, olha: 1, expr: 'sono', pisca: true } }, 17);
    if (t % 20 < 12) escrever(q, 158, 92 - ((t % 20) >> 2), 'Z', 6, 1);
    if (t % 20 > 5) escrever(q, 164, 84 - ((t % 20) >> 2), 'Z', 6, 2);
    const p = Math.floor((t - 44) / 7) % 2 ? 1 : -1; const x = Math.round(vai(30, 84, entre(t, 44, 90)));
    const j = gente(q, e.eu, { lado: 1, tronco: 10, pernas: [[-22 * p, -10], [34 * p, p > 0 ? 60 : 0]], bracos: [[-50, -70], [64, 110]], descalco: true, rosto: { vira: 3, expr: t % 30 < 20 ? 'foco' : 'susto' } }, x, 153);
    const [mx, my] = j.maos[1]; objeto(q, mx - 3, my, 14, 7, (o) => { o.ret(0, 0, 6, 5, 16); o.ret(0, 2, 13, 3, 16); o.ret(0, 5, 14, 2, 6); });
    toques.push(toque('eu', x, 153, j, '(Essa tábua range. Essa também.)'), toque('mae', 146, 150, jm, '…zzz… estudou… zzz…'));
    return toques;
  }
  if (e.escolha === 1 && e.certo) {
    const j = pista(true); const [x, y] = j.maos[1]; objeto(q, x - 3, y - 11, 8, 14, (o) => { o.ret(0, 0, 8, 14, 1); o.ret(1, 1, 6, 11, 24); });
    const n = 1 + (Math.floor(t / 20) % 3); if (t % 4 < 3) balao(q, 98, 78, `MAE ${n}/3`, 16, 1);
    toques.push(toque('eu', 98, 152, j, ['Oi, mãe. Sim. Água. Sim.', 'Oi, mãe. De novo. Estou ótim{o|a}.'.replace('{o|a}', e.eu.mulher ? 'a' : 'o'), 'MÃE. Faltam dez minutos.'][n - 1]!));
    return toques;
  }
  if (e.escolha === 1) {
    quarto(q, e); camaDeLado(q, 26, 142, 88, 26);
    const jm = gente(q, mae, { bracos: [[-30, 84], [30, -84]], rosto: { vira: -3, olha: 1, expr: 'serio' } }, 148, 150);
    const j = posar(q, e.eu, { quadril: 20, pernasNaFrente: true, pernas: [[-20, 10], [20, -10]], bracos: [[-44, 84], [44, -84]], rosto: { vira: -4, olha: 1, expr: 'raiva' } }, 82, 146);
    balao(q, 142, 64, 'NÃO.', 16, 2);
    toques.push(toque('mae', 148, 150, jm, 'Não. E “todo mundo vai” não é argumento.'), { x: 66, y: 90, w: 32, h: 56, quem: 'eu', fala: 'Todo mundo vai. TODO. MUNDO.' }); void j;
    return toques;
  }
  quarto(q, e, true); camaDeLado(q, 26, 142, 84, 26);
  q.elipse(82, 110, 26, 22, 26);
  const j = posar(q, e.eu, { quadril: 20, pernasNaFrente: true, pernas: [[-30, 20], [30, -20]], bracos: [[-30, 110], [50, 140]], rosto: { vira: 2, olha: 1, expr: 'serio', pisca: t % 25 === 0 } }, 72, 146);
  const s = Math.floor(t / 16) % 3;
  celular(q, 104, 62, (o) => { for (let i = 0; i < 3; i++) o.ret(5 + i * 13, 8, 11, 1, i <= s ? 6 : 3); o.ret(3, 11, 40, 60, [30, 16, 26][s]!); for (let i = 0; i < 4; i++) { const x = 9 + i * 10; const y = 40 + (((t >> 1) + i) % 2) * 4; o.elipse(x, y, 4, 4, [9, 12, 8, 11][i]!); o.ret(x - 4, y + 5, 9, 26, [19, 6, 24, 31][(i + s) % 4]!); o.linha(x - 4, y + 7, x - 6, y - 6, 9); o.linha(x + 4, y + 7, x + 6, y - 6, 9); } for (let i = 0; i < 9; i++) o.px(6 + ((i * 13 + t) % 36), 15 + ((i * 7 + t) % 20), 19); }, 1);
  toques.push({ x: 56, y: 88, w: 34, h: 58, quem: 'eu', fala: 'Nem queria ir. (Passa para o próximo.)' }, { x: 104, y: 62, w: 46, h: 78, quem: 'amigo', fala: 'VOCÊ TINHA QUE ESTAR AQUI!' }); void j;
  return toques;
};

/** O escuro: fora da luz da vela, cada cor vira a sombra dela. */
const SOMBRA: Readonly<Record<number, number>> = { 1: 1, 2: 1, 3: 2, 4: 3, 5: 3, 6: 4, 7: 11, 8: 11, 9: 12, 10: 12, 11: 13, 12: 13, 13: 1, 14: 1, 15: 1, 16: 15, 17: 15, 18: 12, 19: 12, 20: 11, 21: 1, 22: 21, 23: 21, 24: 22, 25: 1, 26: 25, 27: 26, 28: 26, 29: 21, 30: 25, 31: 30 };
function escurece(q: Quadro, cx: number, cy: number, r: number): void {
  for (let y = 0; y < q.h; y++) for (let x = 0; x < q.w; x++) { const d = Math.hypot(x - cx, (y - cy) * 1.15); if (d < r || (d < r + 7 && (x + y) % 2 === 0)) continue; const i = y * q.w + x; const c = q.p[i]!; q.p[i] = SOMBRA[c] ?? c; if (d > r + 26) q.p[i] = SOMBRA[q.p[i]!] ?? q.p[i]!; }
}
const vela = (q: Quadro, x: number, y: number, t: number): void => { q.ret(x - 3, y - 2, 7, 2, 4); q.ret(x - 1, y - 11, 3, 9, 6); q.px(x + 2, y - 8, 5); const f = t % 4 > 1 ? 1 : 0; q.ret(x - 1 + f, y - 17, 2, 5, 18); q.ret(x - 1, y - 15, 3, 3, 19); q.px(x, y - 14, 20); };
/** Faltou luz no sábado: a mesa, a vela e o baralho (ou só a conversa), com o resto da casa no escuro. */
export const noEscuro: Cenario = (q, e) => {
  const { t } = e; const cartas = /baralho/.test(e.texto ?? '');
  const ap = e.ator ? e.quem(e.ator) : undefined; const par = ap ? { papel: e.ator!, ap } : adulto(e);
  sala(q, e, 0);
  const jp = naCadeira(q, par.ap, 138, 148, { bracos: [[-64, cartas ? -120 : -70], [60, 110]], rosto: { vira: -2, olha: cartas && t % 30 < 16 ? 1 : 0, expr: t % 30 < 16 ? 'serio' : 'riso', fala: t % 12 < 6 } }, 15);
  const j = naCadeira(q, e.eu, 66, 148, { bracos: [[-60, -110], [60, cartas ? 120 : 70]], rosto: { vira: 2, olha: cartas && t % 30 > 18 ? 1 : 0, expr: 'riso', fala: t % 12 > 7 } });
  mesaLonga(q, 42, 130, 118);
  if (cartas) {
    for (const [m, lado] of [[j.maos[1], 1], [jp.maos[0], -1]] as const) for (let i = 0; i < 4; i++) objeto(q, Math.round(m[0]) - 6 + i * 3 * lado, Math.round(m[1]) - 9 + Math.abs(i - 1), 7, 10, (o) => { o.ret(0, 0, 7, 10, 6); o.ret(1, 1, 5, 8, 16); });
    for (let i = 0; i < 3; i++) { q.ret(92 + i * 7, 127 - i, 9, 3, 0); q.ret(93 + i * 7, 127 - i, 7, 2, 6); q.px(96 + i * 7, 127 - i, i % 2 ? 1 : 16); }
  }
  vela(q, 120, 130, t); escurece(q, 104, 110, 50 + (t % 5 === 0 ? 1 : 0));
  return [toque('eu', 66, 148, j, cartas ? 'Bati! …Espera, isso é um seis ou um nove?' : 'Dá para ouvir até a geladeira pensando.'), toque(par.papel, 138, 148, jp, cartas ? 'No escuro, tudo é coringa.' : 'Quando eu era criança, era assim toda noite.'), { x: 112, y: 108, w: 16, h: 22, fala: 'Fff… quase apagou.' }];
};
/** Cortaram a luz: o elefante na parede, as três moedas ou o fio do poste. */
export const noiteDaVela: Cenario = (q, e) => {
  const { t } = e;
  const toques: Toque[] = [];
  const papel = e.eu.idade > 24 && e.quem('filho') ? 'filho' : 'irmao';
  const pequeno = e.quem(papel) ?? alguem('pequeno da vela', 7, false, 'listrada');
  sala(q, e, 0);
  const conta = (x: number, y: number): void => objeto(q, x, y, 17, 12, (o) => { o.ret(0, 0, 17, 12, 6); o.ret(0, 0, 17, 3, 16); escrever(o, 3, 5, 'LUZ', 16); });
  if (e.quando === 'depois' && e.escolha === 2) {
    const acesa = t > 12 && t % 11 > 2 && t % 17 !== 5;
    objeto(q, 32, 58, 50, 46, (o) => { o.ret(0, 0, 50, 46, 6); o.ret(3, 3, 44, 40, 25); o.ret(22, 6, 4, 37, 12); o.ret(12, 10, 24, 3, 12); o.linha(3, 14, 13, 11, 0); o.linha(35, 11, 47, 15, 0); o.linha(30, 13, 44, 42, 16); if (acesa) for (const [x, y] of [[29, 9], [32, 14], [26, 15]] as const) o.px(x + (t % 3), y, 19); });
    q.linha(99, 0, 99, 60, 1); q.elipse(99, 66, 6, 7, 0); q.elipse(99, 66, 5, 6, acesa ? 20 : 3);
    const j = gente(q, e.eu, { lado: -1, bracos: [[-90, -120], [-60, -100]], rosto: { vira: t % 30 < 20 ? -3 : 3, expr: t % 30 < 20 ? 'susto' : 'vergonha' } }, 80, 152);
    const jp = gente(q, pequeno, { lado: -1, bracos: [[-20, 10], [-30, -40]], rosto: { vira: -3, olha: -1, expr: 'serio' } }, 134, 152);
    if (!acesa) escurece(q, 84, 104, 56);
    if (t > 30 && t % 40 < 30) balao(q, 134, 78, '?', 0, 2);
    toques.push(toque('eu', 80, 152, j, 'Não. É… emprestado.'), toque(papel, 134, 152, jp, 'Agora a gente é ladrão?'), { x: 32, y: 58, w: 50, h: 46, fala: 'Bzzz. Tec. Bzzz.' });
    return toques;
  }
  const elefante = e.quando === 'depois' && e.escolha === 0;
  if (elefante) {
    // a sombra na parede: elefante, cachorro e, no fim, quem está rindo
    const qual = Math.floor(t / 22) % 3; const s = 12; const b = balanco(t, 2);
    if (qual === 0) { q.elipse(98, 84, 22, 14, s); q.elipse(76, 78, 11, 10, s); q.elipse(84, 76, 8, 10 + b, 13); for (let k = 0; k < 20; k++) q.ret(65 - Math.round(Math.sin(k / 7) * 5) + (k > 12 ? b : 0), 82 + k, 5 - (k >> 3), 1, s); for (const x of [84, 94, 104, 112]) q.ret(x, 92, 6, 14, s); q.px(72, 76, 20); }
    if (qual === 1) { q.elipse(92, 84, 18, 12, s); q.ret(68, 82 + Math.max(0, b), 18, 5, s); q.ret(68, 76, 18, 5, s); q.ret(98, 66, 7, 12, s); q.ret(100, 90, 14, 16, s); q.px(88, 78, 20); }
    if (qual === 2) { const j = posar(q, { ...pequeno }, { bracos: [[-90, -130], [90, 130]], pernas: [[-22, 0], [22, 0]], rosto: { expr: 'riso' } }, 92, 112); for (let y = 54; y < 113; y++) for (let x = 60; x < 124; x++) { void j; const d = q.p[y * q.w + x]!; const base = q.p[y * q.w + 4]!; if (d !== base && y < 112) q.px(x, y, s); } }
  }
  const verdade = e.quando === 'depois' && e.escolha === 1;
  const jp = naCadeira(q, pequeno, verdade ? 134 : 136, 148, elefante ? { bracos: [[-120, -150], [120, 150]], rosto: { vira: -3, olha: -1, expr: 'riso' } } : verdade ? { bracos: [[-64, -84], [30, -60]], rosto: { vira: -2, olha: 1, expr: 'foco' } } : { bracos: [[-64, -120], [60, 110]], rosto: { vira: -3, olha: 0, expr: 'riso' } }, 15);
  const j = naCadeira(q, e.eu, 66, 148, elefante ? { bracos: [[60, 120], [70, 130]], rosto: { vira: 2, olha: -1, expr: 'riso' } } : { bracos: [[-30, 60], [44, 60]], rosto: { vira: verdade ? 3 : t % 50 < 34 ? 3 : 0, olha: 1, expr: verdade ? 'serio' : 'sorriso' } });
  mesaLonga(q, 42, 130, 118);
  if (elefante) { const [x, y] = j.maos[1]; q.ret(x, y - 4, 7, 3, 7 + e.eu.pele); q.ret(x + 5, y - 2, 3, 5, 7 + e.eu.pele); }
  vela(q, 102, 130, t);
  if (e.quando === 'antes') conta(76, 124);
  if (verdade) { conta(80, 122); const n = Math.min(3, Math.floor(t / 9)); for (let i = 0; i < n; i++) { q.elipse(81 + i * 7, 119, 3, 3, 0); q.elipse(81 + i * 7, 119, 2, 2, 19); } if (n === 3) objeto(q, 110, 119, 30, 11, (o) => { o.ret(0, 0, 30, 11, 20); escrever(o, 2, 3, 'PRA LUZ', 26); }); }
  escurece(q, 102, 112, (elefante ? 50 : 42) + (t % 5 === 0 ? 1 : 0));
  toques.push(toque(papel, 136, 148, jp, elefante ? 'AGORA EU! Faz eu!' : verdade ? '“Quanto falta? E se eu vender o patinete?”' : 'Por que a gente não faz isso toda noite?'), toque('eu', 66, 148, j, elefante ? 'Prruuuu!' : verdade ? 'Falta um pouco. Mas falta junto.' : '(Porque hoje não teve escolha.)'), { x: 74, y: 116, w: 24, h: 14, fala: 'Última via. Em vermelho.' });
  return toques;
};

/** O teto do quarto e a pergunta: o que você quer da vida? */
export const sonho: Cenario = (q, e) => {
  const { t } = e;
  const toques: Toque[] = [];
  const deitado = (dorme: boolean): Juntas => gente(q, e.eu, { tronco: -90, cabeca: -90, quadril: 5, lado: 0, bracos: dorme ? [[-90, -120], [-60, -100]] : [[-130, -40], [-60, 20]], pernas: dorme ? [[80, 110], [70, 120]] : [[90, 90], [140, 40]], rosto: { expr: dorme ? 'sono' : 'serio', pisca: dorme || t % 27 === 0 } }, 118, 147, false, 0);
  if (e.quando === 'antes') {
    quarto(q, e);
    const j = deitado(false);
    const qual = Math.floor(t / 16) % 3;
    nuvemDePensar(q, 88, 92, 52, 20, [j.cabeca[0], j.cabeca[1] - 20], () => {
      // As três ideias ao mesmo tempo, cada uma pulando na sua vez: a escolha é de quem joga.
      const y = (i: number): number => 82 - (qual === i && t % 4 < 2 ? 2 : 0);
      objeto(q, 46, y(0), 24, 22, (o) => { o.ret(0, 18, 24, 4, 12); for (let k = 0; k < 18; k++) o.ret(12 - (k >> 1), k, (k >> 1) * 2 + 1, 1, 20); o.elipse(12, 9, 2, 2, 9); o.ret(10, 11, 5, 7, 16); });
      objeto(q, 77, y(1), 24, 22, (o) => { for (const [x, h, c] of [[0, 14, 27], [7, 22, 25], [16, 17, 26]] as const) { o.ret(x, 22 - h, 8, h, c); for (let k = 24 - h; k < 20; k += 4) { o.ret(x + 1, k, 2, 2, 19); o.ret(x + 5, k, 2, 2, 19); } } });
      objeto(q, 108, y(2), 26, 22, (o) => { o.elipse(13, 9, 7, 6, 26); o.ret(0, 9, 26, 3, 26); o.ret(2, 12, 22, 7, 27); for (let x = 3; x < 24; x += 5) o.ret(x, 12, 2, 7, 6); o.ret(0, 19, 26, 3, 4); o.ret(13, 0, 1, 4, 2); o.ret(14, 0, 5, 3, 23); });
    });
    toques.push({ x: 54, y: 128, w: 110, h: 28, quem: 'eu', fala: ['Palco. Luz. O meu nome.', 'O meu sobrenome, bem grande.', 'E se fosse eu lá dentro?'][qual]! });
    return toques;
  }
  if (e.escolha === 0) {
    if (t < 36) {
      q.ret(0, 0, q.w, q.h, 30); for (let i = 0; i < 9; i++) q.ret(0, 20 + i * 18, q.w, 1, 25);
      objeto(q, 30, 46, 138, 130, (o) => { o.ret(0, 0, 138, 130, 6); for (let y = 12; y < 126; y += 9) o.ret(0, y, 138, 1, 28); o.ret(14, 0, 1, 130, 17); for (let y = 6; y < 126; y += 12) o.elipse(6, y, 2, 2, 30); });
      const ate = Math.min(1, t / 26); let x = 60; let y = 104;
      for (let i = 0; i < 80 * ate; i++) { const nx = 60 + i; const ny = 104 + Math.round(Math.sin(i / 4.1) * (16 - i * 0.14)); for (const d of [0, 1]) q.linha(x, y + d, nx, ny + d, 16); x = nx; y = ny; }
      if (ate === 1) { const P = [[150, 78], [154, 88], [164, 88], [156, 95], [159, 105], [150, 99], [141, 105], [144, 95], [136, 88], [146, 88], [150, 78]] as const; for (let i = 0; i < 10; i++) { q.linha(P[i]![0], P[i]![1], P[i + 1]![0], P[i + 1]![1], 19); q.linha(P[i]![0], P[i]![1] + 1, P[i + 1]![0], P[i + 1]![1] + 1, 18); } }
      else { q.linha(x + 1, y - 1, x + 16, y - 18, 0); for (const d of [0, 1, 2]) q.linha(x + 2 + d, y - 2, x + 17 + d, y - 19, 31); q.elipse(x + 18, y - 4, 10, 9, 0); q.elipse(x + 18, y - 4, 9, 8, 7 + e.eu.pele); q.ret(x + 22, y + 2, 60, 15, 7 + e.eu.pele); }
      toques.push({ x: 50, y: 70, w: 110, h: 60, quem: 'eu', fala: 'Com a estrelinha no fim. Tem que ter a estrelinha.' });
      return toques;
    }
    quarto(q, e); camaDeLado(q, 26, 142, 60, 26);
    objeto(q, 92, 58, 32, 76, (o) => { o.ret(0, 0, 32, 76, 11); o.ret(3, 3, 26, 70, 28); gente(o, e.eu, { lado: -1, bracos: [[-120, -150], [30, 120]], rosto: { vira: -2, expr: 'riso' } }, 17, 74, false, 0); for (const [x, w] of [[0, 3], [29, 3]] as const) o.ret(x, 0, w, 76, 11); o.linha(6, 30, 20, 10, 6); });
    const d = DANCA[(t >> 3) % 2]!;
    const j = gente(q, e.eu, { bracos: [(t >> 3) % 2 ? [-150, -170] : [-60, -110], [50, 160]], ...(d.tronco ? { tronco: d.tronco } : {}), maosNoRosto: true, pernas: [[-20, 6], [20, -6]], rosto: { vira: 2, expr: 'riso' } }, 138, 152);
    const [x, y] = j.maos[1]; objeto(q, x - 10, y - 4, 7, 8, (o) => { o.ret(0, 0, 7, 8, 12); for (let i = 0; i < 8; i += 2) o.ret(0, i, 2, 1, 20); });
    for (let i = 0; i < 5; i++) if ((t + i * 3) % 10 < 5) { const sx = 110 + i * 14; const sy = 72 + ((i * 23) % 30); q.ret(sx - 1, sy, 3, 1, 19); q.ret(sx, sy - 1, 1, 3, 19); }
    toques.push(toque('eu', 138, 152, j, 'Obrigad{o|a}, Brasil! (A escova concorda.)'.replace('{o|a}', e.eu.mulher ? 'a' : 'o')));
    return toques;
  }
  if (e.escolha === 1) {
    q.ret(0, 0, q.w, q.h, 11); for (let y = 0; y < 160; y += 26) q.ret(0, y, q.w, 1, 12);
    objeto(q, 30, 48, 140, 130, (o) => { o.ret(0, 0, 140, 130, 6); escrever(o, 8, 18, 'MATEMÁTICA', 2, 1); escrever(o, 8, 32, '1) 3X + 7 = 22', 2, 1); o.ret(8, 44, 50, 1, 4); escrever(o, 8, 54, '2) 9 X 8 = ?', 2, 1); o.ret(8, 66, 50, 1, 4); escrever(o, 8, 76, '3)', 2, 1); });
    const k = Math.min(1, t / 40); const c = 26;
    const tr: readonly (readonly [number, number, number, number])[] = [[108, 112, 108, 78], [108, 78, 120, 78], [120, 78, 120, 112], [120, 90, 132, 90], [132, 90, 132, 112], [104, 112, 156, 112], [132, 98, 146, 98], [146, 98, 146, 112], [114, 70, 120, 62], [120, 62, 126, 70]];
    const n = tr.length * k; let px = 108; let py = 112;
    tr.forEach(([a, b, x, y], i) => { const f = Math.max(0, Math.min(1, n - i)); if (!f) return; px = Math.round(vai(a, x, f)); py = Math.round(vai(b, y, f)); q.linha(a, b, px, py, c); q.linha(a + 1, b, px + 1, py, c); });
    if (k === 1) { for (const [x, y] of [[111, 84], [115, 84], [111, 92], [115, 92], [124, 96], [128, 96], [136, 103], [141, 103]] as const) q.ret(x, y, 2, 3, 19); for (let i = 0; i < 64; i++) { const a = (i / 64) * Math.PI * 2; q.px(Math.round(130 + Math.cos(a) * 33), Math.round(90 + Math.sin(a) * 32), 16); } escrever(q, 112, 118, 'E CIA', 16, 1); }
    else { q.linha(px + 1, py - 1, px + 16, py - 18, 0); for (const d of [0, 1, 2]) q.linha(px + 2 + d, py - 2, px + 17 + d, py - 19, 19); q.elipse(px + 18, py - 4, 10, 9, 0); q.elipse(px + 18, py - 4, 9, 8, 7 + e.eu.pele); q.ret(px + 22, py + 2, 70, 15, 7 + e.eu.pele); }
    toques.push({ x: 96, y: 60, w: 70, h: 60, quem: 'eu', fala: 'O que vende? Detalhe. Depois eu vejo.' }, { x: 34, y: 60, w: 60, h: 60, fala: 'Faltam três contas. E dez minutos.' });
    return toques;
  }
  if (e.escolha === 2) {
    sala(q, e, 0);
// Onde não tem TV, o jornal das oito sai do rádio de pilha.
    const semTV = e.ctx.nivel === 0 || e.ctx.semTV === true;
    if (semTV) { objeto(q, 126, 128, 42, 26, (o) => { o.ret(0, 0, 42, 4, 10); o.ret(4, 4, 4, 22, 12); o.ret(34, 4, 4, 22, 12); }); q.linha(158, 108, 166, 86, 3); objeto(q, 130, 108, 34, 20, (o) => { o.ret(0, 0, 34, 20, 16); o.elipse(9, 11, 6, 6, 2); for (let y = 7; y < 16; y += 2) o.ret(5, y, 9, 1, 4); o.ret(18, 4, 13, 5, 20); o.ret(20 + (t % 9), 4, 1, 5, 15); o.elipse(22, 14, 2, 2, 6); o.elipse(28, 14, 2, 2, 6); }); for (let i = 0; i < 3; i++) { const k = (t + i * 4) % 12; q.ret(126 - k, 112 - k, 1, 6 + k, 19); } }
    else objeto(q, 124, 92, 50, 52, (o) => { o.ret(0, 38, 50, 14, 12); o.ret(0, 0, 50, 38, 1); o.ret(2, 2, 46, 33, 27); o.elipse(24, 14, 6, 7, 9); o.ret(18, 6, 12, 5, 2); o.ret(15, 21, 18, 9, 1); o.ret(23, 21, 2, 7, 16); o.ret(22, 17, 4, t % 4 > 1 ? 2 : 1, 15); o.ret(2, 29, 46, 6, 16); escrever(o, 5, 30, 'JORNAL', 6); });
    if (semTV) objeto(q, 38, 128, 28, 24, (o) => { o.ret(0, 0, 28, 4, 11); o.ret(3, 4, 3, 20, 12); o.ret(22, 4, 3, 20, 12); });
    else sofa(q, 26, 146, 60, 26, 25, 27);
    const { papel, ap } = adulto(e);
    const jm = naCadeira(q, ap, 52, 150, { bracos: [[-30, 60], [30, -60]], rosto: { vira: 3, expr: t % 40 < 20 ? 'susto' : 'riso' } }, 17);
    const j = gente(q, e.eu, { lado: 1, tronco: 6, pernas: [[-16, -4], [18, 4]], bracos: [[-38, 52], t % 8 < 4 ? [96, 92] : [84, 100]], rosto: { vira: 3, expr: 'raiva', fala: t % 4 < 2 } }, 96, 152);
    if (t % 24 < 16) balao(q, 92, 72, 'DISCORDO!', 16, 1);
    toques.push(toque('eu', 96, 152, j, 'Com esse dinheiro dava para fazer a ponte duas vezes!'), toque(papel, 52, 150, jm, 'Desde quando você vê jornal?'), { x: 124, y: 86, w: 50, h: 44, fala: '“…e agora, a previsão do tempo.”' });
    return toques;
  }
  quarto(q, e, true);
  const j = deitado(true); void j;
  const { papel, ap } = adulto(e);
  const cobre = entre(t, 20, 40);
  if (t > 14) { const jm = gente(q, ap, { lado: -1, tronco: -26, bracos: [[-40, -30], [-30, -20]], rosto: { vira: -3, olha: 1, expr: 'sorriso' } }, Math.round(vai(190, 158, entre(t, 14, 24))), 136); toques.push(toque(papel, 158, 136, jm, 'No chão. Com uma cama do lado.')); }
  if (cobre > 0) { const w = Math.round(64 * cobre); objeto(q, 104, 137, Math.max(6, w), 16, (o) => { o.ret(0, 0, o.w, o.h, 30); for (let i = 3; i < o.w; i += 9) o.ret(i, 2, 2, 12, 31); }); }
  for (let i = 0; i < 3; i++) { const v = (t + i * 8) % 24; escrever(q, 58 - i * 5 + (v >> 2), 124 - v - i * 4, 'Z', 27, v > 12 ? 2 : 1); }
  toques.push({ x: 54, y: 130, w: 60, h: 24, quem: 'eu', fala: '(Zzz. A vida que espere.)' });
  return toques;
};

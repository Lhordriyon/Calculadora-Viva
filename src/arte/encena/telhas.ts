/** O que a criança apronta pelo botão Agir, e a volta: o ônibus com a catraca, a venda, o papagaio, o trote, o cabelo. */
import { carro, casinha, ceu } from '../fora.ts';
import type { Aparencia } from '../gente.ts';
import { escrever, larguraDe } from '../letras.ts';
import { chao, janela, objeto, parede, sofa } from '../moveis.ts';
import type { Quadro } from '../quadro.ts';
import { balao, naCadeira, nuvemDePensar } from './lugares.ts';
import { chocolate } from './mercado.ts';
import { adulto, alguem, balanco, coracao, costas, entre, gente, gota, sala, toque, vai, type Cenario, type Encenada, type Toque } from './pecas.ts';

const avoDe = (e: Encenada): { papel: string; ap: Aparencia } => adulto(e, ['avo', 'mae', 'pai']);
export const calcadao = (q: Quadro, t: number, tom: 'claro' | 'tarde' = 'claro'): void => { ceu(q, 104, t, false, tom); casinha(q, 30, 112, 50, 20, 9, 16, false, 32); casinha(q, 92, 112, 46, 28, 27, 16, false, 28); casinha(q, 170, 112, 52, 24, 23, 16, false, 32); q.ret(0, 110, q.w, 50, 5); q.ret(0, 110, q.w, 2, 3); for (let x = 12; x < 200; x += 28) q.ret(x, 112, 1, 36, 4); q.ret(0, 130, q.w, 1, 4); q.ret(0, 148, q.w, 12, 3); q.ret(0, 148, q.w, 2, 6); };

// ---- o ônibus por dentro
const cobrador = (): Aparencia => ({ ...alguem('cobrador da linha', 41, false, 'social'), barba: 2, oculos: false });
/** O ônibus por dentro: a cidade passando nas janelas, a barra amarela, os bancos. */
export function dentroDoOnibus(q: Quadro, t: number): void {
  const treme = t % 9 === 0 ? 1 : 0;
  q.ret(0, 0, q.w, 120, 5); q.ret(0, 50, q.w, 3, 3);
  objeto(q, 0, 56, 200, 40, (o) => {
    o.ret(0, 0, 200, 40, 28);
    for (let i = -1; i < 7; i++) { const x = i * 40 - ((t * 5) % 40); const c = [20, 31, 24, 27][(i + 4 + Math.floor((t * 5) / 40)) % 4]!; o.ret(x, 10 + ((i * 7) & 7), 32, 32, c); o.ret(x + 5, 18, 7, 8, 1); o.ret(x + 19, 18, 7, 8, 1); o.ret(x, 8 + ((i * 7) & 7), 32, 3, 16); }
    for (let x = 0; x < 200; x += 50) o.ret(x, 0, 5, 40, 3);
  });
  q.ret(0, 97, q.w, 23, 26); q.ret(0, 97, q.w, 2, 27); q.ret(0, 120, q.w, 40, 3); for (let x = 0; x < 200; x += 8) q.ret(x, 120, 1, 40, 2); q.ret(0, 120, q.w, 2, 1);
  q.ret(0, 62 + treme, q.w, 2, 19); q.ret(0, 64 + treme, q.w, 1, 18); for (const x of [60, 172]) { q.ret(x, 62, 3, 90, 19); q.ret(x + 2, 62, 1, 90, 18); }
}
/** A catraca: o poste, os três braços e o número de quem já passou. */
function catraca(q: Quadro, x: number, y: number, gira: number): void {
  objeto(q, x - 9, y - 34, 18, 35, (o) => { o.ret(0, 0, 18, 35, 3); o.ret(0, 0, 18, 3, 5); o.ret(3, 6, 12, 8, 1); escrever(o, 4, 8, '204', 22); o.ret(2, 18, 14, 14, 4); });
  for (let i = 0; i < 3; i++) { const a = gira + (i * Math.PI * 2) / 3; const [dx, dy] = [Math.cos(a) * 19, Math.sin(a) * 9]; for (const k of [0, 1, 2]) q.linha(x, y - 27 + k, Math.round(x + dx), Math.round(y - 23 + dy + k), k === 1 ? 6 : 1); }
  q.elipse(x, y - 26, 4, 4, 1); q.elipse(x, y - 26, 2, 2, 5);
}
/** O cobrador na cadeira alta, atrás da gaveta do troco. */
function caixaDoCobrador(q: Quadro, e: Encenada, dorme: boolean, aponta: boolean): ReturnType<typeof gente> {
  const j = naCadeira(q, cobrador(), 132, 138, dorme ? { bracos: [[-20, 40], [20, -40]], tomba: 3, queixo: [2, 3], rosto: { vira: 1, expr: 'sono' } } : aponta ? { bracos: [[-84, -96], [30, 40]], rosto: { vira: -2, olha: 0, expr: 'susto', fala: e.t % 5 < 3 } } : { bracos: [[-40, 60], [40, -60]], rosto: { vira: -2, olha: 0, expr: 'riso', fala: e.t % 7 < 4 } }, 22);
  objeto(q, 114, 122, 38, 30, (o) => { o.ret(0, 0, 38, 30, 4); o.ret(0, 0, 38, 4, 5); o.ret(3, 7, 32, 7, 2); for (let i = 0; i < 5; i++) { o.ret(5 + i * 6, 9, 4, 3, [19, 4, 18, 19, 6][i]!); } o.ret(3, 18, 32, 1, 3); });
  return j;
}
export const pularACatraca: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = []; dentroDoOnibus(q, t);
  const senhora = alguem('senhora do banco da frente', 66, true, 'florido'); const menino = alguem('menino que bateu palma', 7, false, 'listrada');
  if (e.quando === 'antes') {
    const jc = caixaDoCobrador(q, e, true, false); catraca(q, 92, 152, 0.5); const d = t % 26 < 13;
    const j = gente(q, e.eu, { lado: 1, tronco: 6, bracos: [[-20, 30], [50, 80]], rosto: { vira: d ? 3 : -2, olha: d ? 1 : 0, expr: 'foco' } }, 48, 153); gota(q, j.cabeca[0] - 12, j.cabeca[1] - 5, t);
    balao(q, 150, 74, 'ZZZ', 26, 1); toques.push(toque('eu', 48, 153, j, '(Lanche ou passagem. Lanche ou passagem.)'), toque('', 132, 138, jc, 'Zzz… troco pra cinquenta… zzz.'), { x: 76, y: 116, w: 32, h: 38, fala: 'Clec. (Ela canta quando gira.)' }); return toques;
  }
  if (e.escolha === 0 && e.certo) {
    const jm = naCadeira(q, menino, 164, 152, { bracos: t % 4 < 2 ? [[-40, 70], [40, -70]] : [[-60, 30], [60, -30]], rosto: { vira: -2, olha: -1, expr: 'riso' } }); const js = naCadeira(q, senhora, 30, 150, { bracos: [[-30, 60], [30, -60]], rosto: { vira: -3, olha: -1, expr: t % 30 < 20 ? 'serio' : 'sorriso' } });
    caixaDoCobrador(q, e, true, false); const k = t % 40 < 30 ? entre(t % 40, 2, 20) : 1; const voando = k > 0.02 && k < 0.98; const x = Math.round(vai(62, 110, k)); const alto = Math.round(Math.sin(k * Math.PI) * 30);
    catraca(q, 88, 152, 0.5);
    const j = gente(q, e.eu, voando ? { lado: 1, tronco: 14, quadril: 16 + alto, pernas: [[78, 84], [96, 70]], bracos: [[8, 10], [120, 140]], rosto: { vira: 3, olha: 1, expr: 'riso' } } : { lado: 1, bracos: [[-130, -160], [130, 160]], rosto: { vira: 2, expr: 'riso' } }, x, 154, false, voando ? 8 : 11);
    balao(q, 158, 72, 'CLAP!', 26, 1); toques.push(toque('eu', x, 154, j, 'Como quem nasceu para isso.'), toque('', 164, 152, jm, 'De novo! Faz de novo!'), toque('', 30, 150, js, '(Não vi nada. Que dia bonito lá fora.)')); return toques;
  }
  if (e.escolha === 0) {
    const jc = caixaDoCobrador(q, e, false, true); const js = naCadeira(q, senhora, 30, 148, { bracos: [[-50, -150], [30, 40]], maosNoRosto: true, rosto: { vira: 2, olha: 1, expr: 'susto' } }); catraca(q, 96, 150, 0.5 + Math.sin(t / 3) * 0.2);
    const j = gente(q, e.eu, { lado: -1, tronco: -92, quadril: 7, pernas: [[86, 60 + balanco(t, 3) * 8], [104, 130]], bracos: [[-96, -110], [-60, -100]], rosto: { vira: -3, expr: t % 24 < 14 ? 'dor' : 'vergonha' } }, 78, 157); for (let i = 0; i < 3; i++) { const a = t / 4 + i * 2.1; q.ret(Math.round(j.cabeca[0] + Math.cos(a) * 16), Math.round(j.cabeca[1] - 15 + Math.sin(a) * 4), 2, 2, 19); }
    balao(q, 128, 62, 'PAGA DUAS!', 16, 1); toques.push({ x: 40, y: 134, w: 60, h: 24, quem: 'eu', fala: 'O pé ficou. Eu também.' }, toque('', 132, 138, jc, 'A sua e a da vergonha!'), toque('', 30, 148, js, 'Machucou, criatura?')); return toques;
  }
  const jc = caixaDoCobrador(q, e, false, false); const k = entre(t, 0, 26); const x = Math.round(vai(66, 92, k)); gente(q, e.eu, { lado: 1, tronco: 42, quadril: 11, pernasNaFrente: true, pernas: [[70, -50], [100, -20]], bracos: [[60, 90], [84, 100 + balanco(t, 2) * 20]], rosto: { vira: 3, olha: -1, expr: 'riso', fala: t % 6 < 4 } }, x, 156); catraca(q, 88, 152, 0.5);
  balao(q, 84, 66, 'QUE TIMAÇO!', 22, 1); toques.push({ x: x - 16, y: 116, w: 46, h: 40, quem: 'eu', fala: 'E aquele gol no fim? (Passei.)' }, toque('', 132, 138, jc, 'Aquele time era poesia. Aquele time…')); return toques;
};

const fiscal = (): Aparencia => ({ ...cobrador(), idade: 46, roupa: 'policia' });
export function pontoDeOnibus(q: Quadro, t: number): void {
  calcadao(q, t); carro(q, 210 - ((t * 2) % 300), 158, 27, 26, true, 'carro');
  objeto(q, 20, 62, 74, 66, (o) => { o.ret(0, 0, 74, 6, 26); o.ret(0, 6, 74, 2, 25); o.ret(3, 8, 3, 58, 3); o.ret(68, 8, 3, 58, 3); o.ret(8, 10, 58, 34, 28); o.linha(12, 40, 30, 12, 6); o.linha(17, 40, 35, 12, 6); o.ret(8, 50, 58, 4, 11); o.ret(8, 54, 58, 1, 12); o.ret(12, 55, 3, 11, 3); o.ret(59, 55, 3, 11, 3); });
  objeto(q, 104, 62, 16, 18, (o) => { o.ret(0, 0, 16, 18, 26); o.ret(3, 3, 10, 7, 6); o.ret(4, 4, 8, 3, 28); o.ret(4, 11, 2, 2, 1); o.ret(10, 11, 2, 2, 1); }); q.ret(111, 80, 2, 52, 3);
}
const prancheta = (q: Quadro, x: number, y: number, t: number, escreve: boolean): void => objeto(q, x - 8, y - 12, 17, 21, (o) => { o.ret(0, 0, 17, 21, 11); o.ret(2, 3, 13, 16, 6); o.ret(5, 0, 7, 3, 3); for (let i = 0; i < 5; i++) o.ret(4, 6 + i * 3, escreve && i === 3 ? Math.min(9, (t >> 1) % 14) : i < 3 ? 9 : 0, 1, i === 3 ? 16 : 3); });
export const oCobradorLembra: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = []; pontoDeOnibus(q, t);
  if (e.quando === 'antes') {
    const d = t < 16; const jf = gente(q, fiscal(), { bracos: [[-40, 50], [50, d ? 40 : 166]], maosNoRosto: !d, rosto: { vira: -2, olha: 0, expr: d ? 'serio' : 'foco' } }, 138, 152); prancheta(q, jf.maos[0][0], jf.maos[0][1], t, false);
    if (!d) nuvemDePensar(q, 92, 72, 30, 15, [126, 94], () => { q.ret(89, 64, 7, 16, 3); for (const [a, b] of [[-15, 4], [15, 4], [0, -9]] as const) q.linha(92, 71, 92 + a, 71 + b, 1); q.elipse(92, 71, 2, 2, 1); }); const j = gente(q, e.eu, { bracos: [[-30, 40], [30, -40]], rosto: { vira: 2, olha: 0, expr: 'susto' } }, 70, 153); gota(q, j.cabeca[0] - 12, j.cabeca[1] - 4, t);
    toques.push(toque('eu', 70, 153, j, '(É ele. De quepe.)'), toque('', 138, 152, jf, 'Essa cara… eu conheço essa cara.')); return toques;
  }
  if (e.escolha === 0) {
    const jf = gente(q, fiscal(), { bracos: [[-70, -84], [30, 40]], rosto: { vira: -2, olha: 0, expr: 'riso', fala: t % 7 < 4 } }, 126, 152); const j = gente(q, e.eu, { lado: 1, bracos: [[40, 80], [70, 84]], rosto: { vira: 2, olha: 1, expr: 'sorriso' } }, 84, 153);
    for (let i = 0; i < 3; i++) { const v = (t + i * 5) % 15; if (v < 9) { q.ret(104, 117 + v, 3, 2, 19); q.px(104, 117 + v, 20); } } for (let i = 0; i < 3; i++) { q.ret(101, 130 - i * 2, 8, 2, i % 2 ? 18 : 19); } balao(q, 138, 70, 'JUROS?', 26, 1);
    toques.push(toque('eu', 84, 153, j, 'Uma, duas… com essa, quatro.'), toque('', 126, 152, jf, 'Vinte anos de linha. Ninguém nunca voltou.')); return toques;
  }
  const jf = gente(q, fiscal(), { bracos: [[-50, 60], [44, -60]], rosto: { vira: -2, olha: 0, expr: 'serio' } }, 136, 152); prancheta(q, 136, 128, t, true); const j = gente(q, e.eu, { lado: -1, bracos: [[-20, 20], [24, -24]], queixo: [0, -2], rosto: { vira: -3, olha: -1, expr: 'foco' } }, 64, 153); for (let i = 0; i < 2; i++) { const v = (t + i * 11) % 22; q.elipse(44 - (v >> 1), 92 - v, 2, 1, 30); q.ret(45 - (v >> 1), 85 - v, 1, 7, 30); }
  toques.push(toque('eu', 64, 153, j, '(Assobiando. Nunca vi. Quem?)'), toque('', 136, 152, jf, 'A-han. Anotado.')); return toques;
};

// ---- a venda do bairro
const dono = (_: Encenada, mais = 0): Aparencia => ({ ...alguem('dono da venda', 58 + mais, false, 'polo'), tinta: [27, 26] as const, oculos: mais > 0, barba: 3 });
export function venda(q: Quadro): void {
  parede(q, 116, 'lisa', 20, 9); chao(q, 116, 'ladrilho', 16, 15);
  for (const y of [70, 94]) { q.ret(22, y, 156, 3, 11); q.ret(22, y + 3, 156, 1, 12); }
  for (let i = 0; i < 17; i++) { const y = i % 2 ? 70 : 94; const x = 26 + (i >> 1) * 18; const c = [16, 27, 23, 18, 31, 21, 19, 6][i % 8]!; objeto(q, x, y - 13, 10, 13, (o) => { o.ret(0, 0, 10, 13, c); o.ret(0, 4, 10, 4, 6); o.ret(2, 5, 6, 1, 1); }); }
}
export function balcao(q: Quadro, x: number, w: number): void { objeto(q, x, 118, w, 40, (o) => { o.ret(0, 0, w, 5, 10); o.ret(0, 5, w, 2, 12); o.ret(2, 7, w - 4, 33, 11); for (let i = 8; i < w - 6; i += 14) o.ret(i, 10, 1, 28, 12); }); }
const balanca = (q: Quadro, x: number, y: number, t: number): void => { q.ret(x - 8, y - 3, 17, 3, 3); q.ret(x - 1, y - 16, 3, 13, 4); q.linha(x - 11, y - 15 + balanco(t, 4), x + 11, y - 15 - balanco(t, 4), 1); q.elipse(x - 11, y - 11 + balanco(t, 4), 5, 2, 19); q.ret(x - 14, y - 16 + balanco(t, 4), 7, 4, 6); q.elipse(x + 11, y - 11 - balanco(t, 4), 5, 2, 19); q.ret(x + 9, y - 15 - balanco(t, 4), 5, 4, 2); };
const caderno = (q: Quadro, x: number, y: number, linhas: readonly (readonly [string, boolean])[]): void => objeto(q, x, y, 56, 14 + linhas.length * 11, (o) => { const h = 14 + linhas.length * 11; o.ret(0, 0, 56, h, 20); o.ret(0, 0, 5, h, 16); escrever(o, 12, 4, 'FIADO', 16); linhas.forEach(([s, riscado], i) => { escrever(o, 9, 14 + i * 11, s, 26); o.ret(8, 21 + i * 11, 44, 1, 9); if (riscado) o.ret(8, 16 + i * 11, 42, 2, 16); }); });
export const levarDaVenda: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = [];
  if (e.quando === 'depois' && e.escolha === 0 && e.certo) {
    ceu(q, 104, t, false, 'tarde'); q.ret(0, 112, q.w, 48, 12); for (let i = 0; i < 40; i++) q.ret((i * 47) % 200, 116 + ((i * 23) % 42), 3, 1, 11);
    objeto(q, 58, 58, 130, 62, (o) => { o.ret(0, 0, 130, 62, 11); for (let y = 0; y < 62; y += 7) { o.ret(0, y, 130, 1, 9); for (let x = (y % 14) ? 0 : 8; x < 130; x += 16) o.ret(x, y, 1, 7, 9); } o.ret(0, 0, 130, 3, 5); }); q.ret(24, 74, 3, 42, 6); q.ret(24, 74, 22, 3, 6);
    const d = t % 20 < 10; const j = gente(q, e.eu, { quadril: 8, pernasNaFrente: true, pernas: [[-70, 40], [70, -40]], bracos: [[-30, 130], [30, -130]], maosNoRosto: true, rosto: { vira: d ? 3 : -3, olha: 0, expr: 'vergonha', fala: t % 4 < 2 } }, 116, 152); chocolate(q, 110, j.cabeca[1] + 9, true); gota(q, j.cabeca[0] + 13, j.cabeca[1] - 6, t);
    toques.push(toque('eu', 116, 152, j, '(Não está com gosto de nada.)')); return toques;
  }
  venda(q);
  if (e.quando === 'antes') {
    const jd = costas(q, dono(e), 146, 138); balcao(q, 104, 80); balanca(q, 124, 118, t); objeto(q, 40, 106, 44, 24, (o) => { o.ret(0, 4, 44, 20, 12); for (let i = 0; i < 5; i++) { o.ret(2 + i * 8, 0, 7, 12, [12, 16, 18, 12, 30][i]!); o.ret(3 + i * 8, 3, 5, 3, 20); } o.ret(0, 12, 44, 12, 11); });
    const d = t % 30 < 15; const j = gente(q, e.eu, { lado: 1, bracos: [[-20, 30], [d ? 40 : 62, d ? 70 : 88]], rosto: { vira: 3, olha: d ? 0 : 1, expr: 'foco' } }, 46, 154); gota(q, j.cabeca[0] - 12, j.cabeca[1] - 5, t);
    toques.push(toque('eu', 46, 154, j, '(Cabe direitinho no bolso.)'), { x: 130, y: 86, w: 32, h: 40, quem: '', fala: 'Duzentas… duzentas e cinquenta gramas…' }, { x: jd.cabeca[0] + 18, y: 100, w: 20, h: 18, fala: '(A balança não desconfia.)' }); return toques;
  }
  if (e.escolha === 0) {
    const jd = gente(q, dono(e), { lado: 1, bracos: [[70, 90], [60, 84]], rosto: { vira: 3, olha: 1, expr: 'serio', fala: t % 8 < 4 } }, 146, 134); balcao(q, 104, 80); balanca(q, 168, 118, t); const j = gente(q, e.eu, { lado: 1, bracos: [[-20, 20], [66, 92]], rosto: { vira: 2, olha: 1, expr: 'vergonha' } }, 62, 154); chocolate(q, j.maos[1][0] - 4, j.maos[1][1] - 6, false);
    balao(q, 112, 64, 'PÕE DE VOLTA.', 16, 1); toques.push(toque('eu', 62, 154, j, 'Eu ia… eu só estava…'), toque('', 146, 134, jd, 'Tem espelho na prateleira, filhote.')); return toques;
  }
  const jd = gente(q, dono(e), { bracos: [[-44, 64], [44, -60]], rosto: { vira: -1, olha: 1, expr: 'sorriso' } }, 142, 134); balcao(q, 104, 80); objeto(q, 126, 112, 26, 7, (o) => { o.ret(0, 0, 26, 7, 20); o.ret(12, 0, 2, 7, 9); o.ret(3, 2, 7, 1, 26); }); caderno(q, 30, 56, [['DONA LIA', false], ['SEU NICO', false], [t > 14 ? 'VOCÊ' : '', false]]);
  const j = gente(q, e.eu, { bracos: [[-24, 20], [24, -20]], rosto: { vira: 2, olha: 1, expr: 'vergonha' } }, 88, 155); toques.push(toque('eu', 88, 155, j, 'Depois eu passo aí. (Não passo.)'), toque('', 142, 134, jd, 'Aqui está. Embaixo do seu Nico.')); return toques;
};
export const oDonoDaquelaVenda: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = []; venda(q); const velho = { ...dono(e, 12), corCabelo: dono(e, 12).corCabelo };
  if (e.quando === 'antes') {
    const jd = gente(q, velho, { bracos: [[-36, 20], [36, -20]], rosto: { vira: -2, olha: 0, expr: 'serio' } }, 136, 134); balcao(q, 96, 88); const aviso = /filhote/.test(e.texto ?? '') ? 'O ÚLTIMO' : /crédito/.test(e.texto ?? '') ? 'FIADO SÓ COM FICHA' : /quartinho/.test(e.texto ?? '') ? 'ALUGO QUARTINHO' : 'AJUDANTE'; const la = larguraDe(aviso) + 12; objeto(q, 136 - (la >> 1), 62, la, 15, (o) => { o.ret(0, 0, la, 15, 6); escrever(o, 6, 5, aviso, 16); }); if (aviso === 'O ÚLTIMO') objeto(q, 104, 98, 26, 21, (o) => { o.elipse(13, 8, 6, 6, 18); o.ret(5, 4, 3, 8, 12); o.ret(18, 4, 3, 8, 12); o.ret(10, 7, 2, 2, 0); o.ret(15, 7, 2, 2, 0); o.elipse(13, 11, 3, 2, 20); o.ret(12, 10, 3, 1, 0); o.ret(0, 13, 26, 8, 10); o.ret(0, 13, 26, 2, 9); }); else if (aviso.startsWith('FIADO')) objeto(q, 110, 106, 16, 12, (o) => { o.ret(0, 0, 16, 12, 20); for (let i = 0; i < 3; i++) o.ret(2, 2 + i * 3, 11 - i, 1, 3); }); else if (aviso.startsWith('ALUGO')) objeto(q, 110, 110, 14, 7, (o) => { o.elipse(3, 3, 3, 3, 19); o.px(3, 3, 0); o.ret(6, 3, 8, 2, 19); o.ret(11, 4, 2, 3, 19); }); const j = gente(q, e.eu, { bracos: [[-30, 50], [30, -50]], rosto: { vira: 2, olha: 1, expr: 'vergonha' } }, 62, 154); gota(q, j.cabeca[0] - 12, j.cabeca[1] - 4, t);
    toques.push(toque('eu', 62, 154, j, '(Ele lembra. Será que ele lembra?)'), toque('', 136, 134, jd, 'Pois não.')); return toques;
  }
  if (e.escolha === 0) {
    const jd = gente(q, velho, { bracos: [[-64, -80], [30, 40]], rosto: { vira: -2, olha: 0, expr: 'sorriso', fala: t % 8 < 4 } }, 150, 134); balcao(q, 96, 88); for (let i = 0; i < 4; i++) { q.elipse(104 + i * 5, 116 - (i % 2), 2, 1, 19); } caderno(q, 78, 58, [['SEU NICO', true], ['VOCÊ', true]]); const j = gente(q, e.eu, { lado: 1, bracos: [[-20, 30], [70, 90]], rosto: { vira: 2, olha: 0, expr: t % 30 < 15 ? 'choro' : 'sorriso' } }, 62, 154);
    toques.push(toque('eu', 62, 154, j, 'O senhor já tinha riscado…'), toque('', 150, 134, jd, 'Criança eu não cobro.')); return toques;
  }
  const jd = gente(q, velho, { bracos: [[-44, 64], [44, -60]], rosto: { vira: 0, olha: 1, expr: 'serio', fala: t % 12 < 5 } }, 146, 134); balcao(q, 96, 88); objeto(q, 132, 111, 26, 7, (o) => { o.ret(0, 0, 26, 7, 20); o.ret(12, 0, 2, 7, 9); }); const p = balanco(t, 3) * 12; const j = gente(q, e.eu, { lado: -1, tronco: -6, pernas: [[p, 0], [-p, 0]], bracos: [[-10, -10], [10, 10]], rosto: { vira: -3, olha: 1, expr: 'vergonha' } }, 58, 154);
  toques.push(toque('eu', 58, 154, j, '(Ela sempre pagou tudo.)'), toque('', 146, 134, jd, 'Lembrança à sua mãe.')); return toques;
};

// ---- o papagaio da avó
export function papagaio(q: Quadro, x: number, y: number, t: number, fala: boolean, coberto = false): void {
  q.ret(x - 1, y - 40, 2, 8, 3); q.ret(x - 1, y, 2, 1, 3);
  objeto(q, x - 16, y - 34, 32, 36, (o) => {
    if (coberto) { o.ret(0, 0, 32, 36, 6); for (let i = 0; i < 4; i++) { o.ret(i * 8 + 2, 0, 3, 36, 27); o.ret(0, i * 9 + 3, 32, 2, 27); } return; }
    o.ret(0, 0, 32, 36, 28); o.ret(4, 26, 24, 2, 11); const b = t % 10 < 5 ? 0 : 1;
    o.ret(11, 8 + b, 10, 18, 22); o.ret(11, 8 + b, 10, 3, 24); o.ret(18, 14 + b, 4, 11, 21); o.ret(13, 24 + b, 3, 8, 16); o.ret(17, 24 + b, 2, 9, 26); o.ret(10, 11 + b, 3, 3, 6); o.ret(11, 12 + b, 1, 1, 0); o.ret(6, 13 + b, 5, fala && t % 4 < 2 ? 2 : 4, 19); if (fala && t % 4 < 2) o.ret(7, 17 + b, 4, 2, 18);
    for (let i = 0; i < 32; i += 5) o.ret(i, 0, 1, 34, 3); o.ret(0, 33, 32, 3, 12); o.ret(0, 0, 32, 2, 12);
  });
}
export function salaDaAvo(q: Quadro, e: Encenada): void { sala(q, { ...e, ctx: { ...e.ctx, trailer: false } }, 0); objeto(q, 26, 60, 24, 18, (o) => { o.ret(0, 0, 24, 18, 12); o.ret(2, 2, 20, 14, 28); o.elipse(12, 9, 5, 5, 8); o.ret(7, 13, 10, 3, 16); }); }
export const palavraoNoPapagaio: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = []; const { papel, ap } = avoDe(e); salaDaAvo(q, e);
  if (e.quando === 'antes') {
    janela(q, 112, 58, 62, 46, 28, t, 20, (o) => { o.ret(0, 0, 62, 30, 28); o.ret(0, 30, 62, 16, 23); o.linha(0, 10, 62, 12, 1); for (let i = 0; i < 4; i++) o.ret(4 + i * 14, 11 + ((t >> 2) + i) % 2, 9, 12, [6, 31, 19, 27][i]!); gente(o, ap, { lado: 1, bracos: [[20, 30], [130, 150]], rosto: { vira: 2, olha: -1 } }, 42, 66, false, 0); });
    papagaio(q, 92, 112, t, false); const j = gente(q, e.eu, { lado: 1, bracos: [[-20, 30], [60, 150]], rosto: { vira: 2, olha: -1, expr: 'riso', fala: t % 5 < 3 } }, 58, 153); toques.push(toque('eu', 58, 153, j, 'Repete comigo…'), { x: 76, y: 78, w: 34, h: 36, fala: '(Olho redondo. Aprendendo.)' }, { x: 114, y: 60, w: 58, h: 42, quem: papel, fala: 'Que silêncio é esse aí dentro?' }); return toques;
  }
  if (e.escolha === 0) {
    papagaio(q, 64, 112, t, true); balao(q, 64, 58, '!#$%&!', 16, 1); objeto(q, 144, 138, 28, 18, (o) => { o.ret(0, 0, 28, 4, 11); o.ret(3, 4, 3, 14, 12); o.ret(22, 4, 3, 14, 12); }); const u = t % 6 < 3 ? 0 : 4;
    const ja = gente(q, ap, { quadril: 20 + u, pernasNaFrente: true, pernas: [[-4, 0], [70, -40]], bracos: [[-20, 60], [30, -30]], rosto: { vira: 1, olha: 1, expr: 'dor' } }, 128, 152); const j = gente(q, e.eu, { bracos: [[-40, 140], [40, -140]], maosNoRosto: true, rosto: { vira: 2, olha: 0, expr: 'riso' } }, 88, 155);
    toques.push(toque(papel, 128, 152, ja, 'Ai, meu dedinho! …Quem foi que falou isso?'), toque('eu', 88, 155, j, '(Dicção perfeita.)'), { x: 48, y: 78, w: 34, h: 36, fala: '#@!%! Bom dia!' }); return toques;
  }
  papagaio(q, 66, 112, t, true); balao(q, 66, 58, 'TRIIIM!', 26, 1); const p = balanco(t, 1) * 30; const ja = gente(q, ap, { lado: 1, tronco: 12, pernas: [[p, p - 26], [-p, -p - 26]], bracos: [[-p - 20, -p + 40], [70, 84]], rosto: { vira: 3, olha: 0, expr: 'susto' } }, 112, 152); gota(q, ja.cabeca[0] - 12, ja.cabeca[1] - 5, t); objeto(q, 146, 126, 30, 30, (o) => { o.ret(3, 0, 24, 12, 16); o.ret(0, 0, 30, 4, 15); o.elipse(15, 7, 4, 4, 6); o.ret(0, 12, 30, 3, 11); o.ret(4, 15, 3, 15, 12); o.ret(23, 15, 3, 15, 12); });
  const j = gente(q, e.eu, { lado: 1, bracos: [[-20, 20], [24, -150]], maosNoRosto: true, rosto: { vira: 2, olha: 0, expr: 'riso' } }, 36, 155); toques.push(toque(papel, 112, 152, ja, 'Já vai! Já vai! …Alô? Alô?'), toque('eu', 36, 155, j, '(Décima primeira vez.)'), { x: 50, y: 78, w: 34, h: 36, fala: 'Triiim. Triiim.' }); return toques;
};
/** O que aprendeu a tocar: a visita procura o próprio telefone, e a ligação é do papagaio. */
export const oPapagaioAtende: Cenario = (q, e) => {
  const { t } = e; const { papel, ap } = avoDe(e); salaDaAvo(q, e); const visita = alguem('gerente do banco em visita', 49, true, 'blazer'); const toca = t % 16 < 11; const treme = toca ? (t % 4 < 2 ? 1 : -1) : 0;
  const aparelhinho = (x: number, y: number): void => objeto(q, x, y, 7, 11, (o) => { o.ret(0, 0, 7, 11, 1); o.ret(1, 1, 5, 7, toca ? 28 : 2); });
  if (e.quando === 'depois' && e.escolha === 0) {
    // A gaiola no colo da visita, com o ouvido na grade.
    sofa(q, 84, 148, 84, 26, 25, 27); const jv = naCadeira(q, visita, 128, 146, { tronco: -10, bracos: [[-60, -40], [-20, -70]], rosto: { vira: -3, olha: -1, expr: t % 30 < 16 ? 'serio' : 'susto', fala: t % 30 < 8 } }); papagaio(q, 98, 128, t, true); balao(q, 84, 62, 'BOM DIA', 22, 1);
    const ja = gente(q, ap, { bracos: [[-46, 168], [46, -168]], rosto: { vira: -1, expr: 'riso', fala: t % 4 < 2 } }, 166, 153); const j = gente(q, e.eu, { lado: 1, bracos: [[-20, 20], [70, 84]], rosto: { vira: 2, olha: 1, expr: 'sorriso', fala: t % 12 < 4 } }, 50, 153);
    return [toque('eu', 50, 153, j, 'É da agência. Parece urgente.'), toque('', 128, 146, jv, 'Alô? Quem fala? …Bom dia!'), toque(papel, 166, 153, ja, 'Ai, minha barriga!')];
  }
  if (e.quando === 'depois') {
    // A bolsa virada no tapete, e ela de quatro, atrás do toque.
    papagaio(q, 52 + treme, 104, t, toca); if (toca) balao(q, 62, 50, 'TRIIIM!', 26, 1); sofa(q, 122, 148, 60, 26, 25, 27);
    const jv = gente(q, visita, { lado: 1, quadril: 6, tronco: 62, pernas: [[-20, -70], [-30, -80]], bracos: [[60, 20 + balanco(t, 2) * 14], [90, 50]], rosto: { vira: 3, olha: 1, expr: 'dor' } }, 98, 153); objeto(q, 126, 144, 20, 12, (o) => { o.ret(0, 0, 20, 12, 12); o.ret(3, 2, 14, 7, 1); }); for (let i = 0; i < 4; i++) q.ret(118 + i * 9, 155 + (i % 2), 5, 3, [16, 6, 31, 19][i]!);
    const j = gente(q, e.eu, { bracos: [[20, -30], [-20, 30]], bracosAtras: true, rosto: { vira: 1, olha: -1, expr: 'sorriso' } }, 30, 154); const ja = gente(q, ap, { bracos: [[-36, 74], [36, -74]], rosto: { vira: -2, olha: 1, expr: 'serio' } }, 168, 152);
    return [toque('eu', 30, 154, j, '(Nove. Dez. Onze toques.)'), toque('', 98, 150, jv, 'Está tocando AQUI embaixo!'), toque(papel, 168, 152, ja, 'Que coisa. O meu está mudo.')];
  }
  sofa(q, 92, 148, 74, 26, 25, 27); papagaio(q, 88 + treme, 106, t, toca); if (toca) balao(q, 88, 54, 'TRIIIM!', 26, 1);
  const jv = naCadeira(q, visita, 144, 146, { bracos: [[-30, 60], [60, 150]], rosto: { vira: -1, olha: -1, expr: 'susto', fala: t % 6 < 3 } }); aparelhinho(jv.maos[1][0] - 3, jv.maos[1][1] - 8); objeto(q, 112, 136, 18, 13, (o) => { o.ret(0, 3, 18, 10, 12); o.ret(5, 0, 8, 3, 11); o.ret(8, 6, 2, 3, 19); });
  const ja = gente(q, ap, { lado: 1, tronco: 6, bracos: [[-30, 30], [60, 70]], rosto: { vira: -3, olha: 0, expr: 'susto' } }, 176, 153); const j = gente(q, e.eu, { bracos: [[-20, 20], [20, -20]], rosto: { vira: 2, olha: 0, expr: 'vergonha' } }, 46, 154);
  return [toque('', 144, 146, jv, 'Alô? Alô? Não completa!'), toque(papel, 176, 153, ja, 'Deixa que eu aten… espera aí.'), toque('eu', 46, 154, j, '(É a cobrar.)')];
};
export const oPapagaioFala: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = []; const { papel, ap } = avoDe(e); salaDaAvo(q, e); const visita = alguem('visita importante', 52, true, 'blazer');
  sofa(q, 92, 148, 74, 26, 25, 27); const poe = e.quando === 'antes' || e.escolha === 0;
  const jv = naCadeira(q, visita, 144, 146, e.quando === 'antes' ? { bracos: [[-30, 60], [40, -120]], rosto: { vira: -2, olha: -1, expr: 'susto' } } : e.escolha === 0 ? { tronco: 4, bracos: [[-40, 60], [50, -60]], rosto: { vira: -1, olha: -1, expr: 'riso', fala: t % 4 < 2 } } : { bracos: [[-30, 60], [40, -60]], rosto: { vira: -2, olha: 0, expr: 'serio' } }); objeto(q, jv.maos[1][0] - 4, jv.maos[1][1] - 4, 9, 7, (o) => { o.ret(0, 0, 9, 6, 6); o.ret(1, 1, 7, 1, 12); });
  papagaio(q, 88, 106, t, poe, e.quando === 'depois' && e.escolha === 1); if (e.quando === 'antes') balao(q, 88, 54, '!#$%&!', 16, 1);
  if (e.quando === 'antes') { const ja = gente(q, ap, { bracos: [[-50, 150], [50, -150]], maosNoRosto: true, rosto: { vira: 1, olha: 0, expr: 'susto' } }, 112, 152); const j = gente(q, e.eu, { bracos: [[-20, 20], [20, -20]], rosto: { vira: 2, olha: 0, expr: 'vergonha' } }, 46, 154); toques.push(toque('', 144, 146, jv, 'O que foi que esse bicho disse?'), toque(papel, 112, 152, ja, 'Ele… ele veio assim da loja.'), toque('eu', 46, 154, j, '(Dicção perfeita. Infelizmente.)')); return toques; }
  if (e.escolha === 0) { const ja = gente(q, ap, { lado: -1, bracos: [[-70, -84], [-40, -60]], rosto: { vira: -2, olha: 1, expr: 'serio' } }, 100, 153); const j = gente(q, e.eu, { bracos: [[-30, 30], [40, 160]], rosto: { vira: 1, olha: 0, expr: t % 20 < 8 ? 'dor' : 'vergonha' } }, 56, 155); objeto(q, 30, 138, 18, 12, (o) => { o.ret(0, 4, 18, 8, 9); o.ret(0, 2, 18, 3, 12); o.ret(0, 7, 18, 1, 20); }); balao(q, 140, 62, 'HAHAHA', 26, 1); toques.push(toque('eu', 56, 155, j, 'Fui eu. …Ai!'), toque(papel, 100, 153, ja, 'Come o bolo e fica quieto.'.replace('quieto', e.eu.mulher ? 'quieta' : 'quieto')), toque('', 144, 146, jv, 'Água! Alguém me traz uma água!')); return toques; }
  const ja = gente(q, ap, { bracos: [[-40, 60], [40, -60]], rosto: { vira: 2, olha: 0, expr: 'serio', fala: t % 12 < 5 } }, 112, 152); const j = gente(q, e.eu, { bracos: [[20, -30], [-20, 30]], bracosAtras: true, queixo: [0, -2], rosto: { vira: -1, olha: -1, expr: 'foco' } }, 46, 154); toques.push(toque('eu', 46, 154, j, '(Bonito, esse teto.)'), toque(papel, 112, 152, ja, 'Papagaio só repete o que ouve.'), { x: 72, y: 72, w: 34, h: 36, fala: '(Abafado) …dia!' }); return toques;
};

// ---- o trote
export const fone = (q: Quadro, x: number, y: number): void => { q.ret(x - 2, y - 7, 4, 15, 15); q.ret(x - 3, y - 8, 6, 4, 16); q.ret(x - 3, y + 5, 6, 4, 16); };
export const aparelho = (q: Quadro, x: number, y: number, t: number, toca: boolean): void => { const s = toca && t % 4 < 2 ? 1 : 0; objeto(q, x - 12 + s, y - 12, 24, 13, (o) => { o.ret(2, 2, 20, 11, 16); o.ret(0, 9, 24, 4, 15); o.elipse(12, 7, 4, 4, 6); o.elipse(12, 7, 1, 1, 16); }); if (toca) { q.linha(x - 17, y - 12, x - 14, y - 9, 16); q.linha(x + 17, y - 12, x + 14, y - 9, 16); fone(q, x + s, y - 13); } };
export const mesinha = (q: Quadro, x: number): void => objeto(q, x - 15, 130, 30, 24, (o) => { o.ret(0, 0, 30, 4, 10); o.ret(0, 3, 30, 1, 12); o.ret(3, 4, 3, 20, 12); o.ret(24, 4, 3, 20, 12); });
const chuvaNaJanela = (q: Quadro, e: Encenada): void => { janela(q, 30, 56, 48, 36, 4, e.t, 20, (o) => { o.ret(0, 0, 48, 36, 4); o.ret(0, 26, 48, 10, 3); for (let i = 0; i < 16; i++) { const y = (i * 13 + e.t * 3) % 40; o.linha((i * 17) % 48, y, ((i * 17) % 48) - 2, y + 4, 28); } }); };
const senhoraDoTrote = (): Aparencia => ({ ...alguem('senhora do trote', 72, true, 'florido'), oculos: true });
export const troteNoTelefone: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = []; sala(q, e, 0); chuvaNaJanela(q, e);
  const lista = (x: number): void => objeto(q, x, 145, 32, 11, (o) => { o.ret(0, 0, 32, 11, 19); o.ret(1, 1, 14, 9, 20); o.ret(17, 1, 14, 9, 20); for (let i = 0; i < 4; i++) { o.ret(3, 2 + i * 2, 10, 1, 3); o.ret(19, 2 + i * 2, 10, 1, i === 1 ? 16 : 3); } });
  mesinha(q, 156); 
  if (e.quando === 'antes') {
    aparelho(q, 156, 130, t, false); lista(48); const j = gente(q, e.eu, { quadril: 8, pernasNaFrente: true, pernas: [[-70, 40], [70, -40]], bracos: [[-40, 20], [64, 168]], maosNoRosto: true, rosto: { vira: 1, olha: 0, expr: 'riso' } }, 108, 152); fone(q, j.cabeca[0] + 13, j.cabeca[1] + 2); q.linha(j.cabeca[0] + 14, j.cabeca[1] + 12, 146, 128, 1); balao(q, 156, 92, 'TUUU...', 3, 1);
    toques.push(toque('eu', 108, 152, j, 'Está chamando! Está chamando!'), { x: 48, y: 142, w: 34, h: 16, fala: 'Página 212. Sobrenome: melhor de todos.' }); return toques;
  }
  if (e.escolha === 0) {
    aparelho(q, 156, 130, t, false); q.linha(146, 128, 142, 146, 1); fone(q, 142, 150); const g = t % 8 < 4; const j = gente(q, e.eu, { lado: 1, tronco: -88, quadril: 7, pernas: [[g ? 120 : 150, g ? 40 : 100], [g ? 160 : 110, g ? 110 : 40]], bracos: [[30, 110], [20, 120]], rosto: { vira: 1, expr: 'riso', fala: t % 4 < 2 } }, 94, 156); q.ret(j.cabeca[0] - 8, j.cabeca[1] - 12, 2, 3, 27);
    nuvemDePensar(q, 124, 78, 40, 18, [92, 130], () => { const x = 110 + ((t * 2) % 26); const a = t % 4 < 2 ? 2 : -2; objeto(q, x, 62, 15, 26, (o) => { o.ret(0, 0, 15, 26, 6); o.ret(0, 9, 15, 1, 3); o.ret(11, 3, 1, 4, 3); o.ret(11, 12, 1, 6, 3); }); q.linha(x + 4, 88, x + 4 - a, 93, 1); q.linha(x + 10, 88, x + 10 + a, 93, 1); q.ret(x + 2 - a, 93, 4, 2, 16); q.ret(x + 9 + a, 93, 4, 2, 16); });
    toques.push({ x: 54, y: 128, w: 70, h: 30, quem: 'eu', fala: 'Então corre atrás dela! Hahaha!' }, { x: 96, y: 62, w: 56, h: 34, fala: '(A geladeira, em fuga.)' }); return toques;
  }
  aparelho(q, 156, 130, t, false); const j = gente(q, e.eu, { bracos: [[-40, 40], [64, 168]], maosNoRosto: true, rosto: { vira: 1, olha: 1, expr: 'vergonha' } }, 118, 154); fone(q, j.cabeca[0] + 13, j.cabeca[1] + 2); q.linha(j.cabeca[0] + 14, j.cabeca[1] + 12, 146, 128, 1); gota(q, j.cabeca[0] - 13, j.cabeca[1] - 4, t);
  q.ret(22, 52, 76, 70, 0); objeto(q, 23, 53, 74, 68, (o) => { o.ret(0, 0, 74, 68, 31); o.ret(0, 54, 74, 14, 11); const u = t % 8 < 4 ? 5 : 0; gente(o, senhoraDoTrote(), { quadril: 21 + u, bracos: [[-150, -165], [60, 166]], maosNoRosto: true, rosto: { expr: 'riso', fala: t % 4 < 2 } }, 22, 66, false, 0); gente(o, alguem('marido da senhora', 75, false, 'gasta'), { bracos: [[-50, 40], [50, -40]], rosto: { vira: -2, expr: 'susto' } }, 54, 68, false, 0); });
  toques.push(toque('eu', 118, 154, j, 'O prêmio… chega pelo correio. Tchau!'), { x: 24, y: 54, w: 72, h: 66, fala: 'GANHEI! Velho, eu GANHEI! Posso mandar um abraço pra comadre?' }); return toques;
};
export const aSenhoraDoTrote: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = []; sala(q, e, 0); mesinha(q, 46); const triste = e.quando === 'depois' && e.escolha === 1;
  // do outro lado da linha, a casa dela
  q.ret(100, 50, 84, 108, 0); objeto(q, 102, 51, 80, 106, (o) => { o.ret(0, 0, 80, 106, triste ? 4 : 20); for (let i = 0; i < 80; i += 10) o.ret(i, 0, 2, 78, triste ? 3 : 9); o.ret(0, 78, 80, 28, 11); o.ret(0, 76, 80, 2, 12); o.ret(6, 10, 18, 15, 12); o.ret(8, 12, 14, 11, 28); o.elipse(15, 17, 3, 3, 8); objeto(o, 52, 52, 22, 34, (g) => { g.ret(0, 0, 22, 34, 6); g.ret(0, 11, 22, 1, 3); g.ret(3, 4, 1, 5, 3); g.ret(3, 15, 1, 8, 3); }); });
  const js = naCadeira(q, senhoraDoTrote(), 130, 150, triste ? { bracos: [[-30, 50], [30, -50]], rosto: { vira: 0, olha: 1, expr: 'serio' } } : { bracos: [[-30, 50], [60, 168]], maosNoRosto: true, rosto: { vira: -1, olha: 0, expr: e.quando === 'antes' ? 'sorriso' : 'riso', fala: t % 6 < 3 } }); if (!triste) fone(q, js.cabeca[0] + 13, js.cabeca[1] + 2);
  if (e.quando === 'antes') { aparelho(q, 46, 130, t, t < 10); const j = gente(q, e.eu, { bracos: [[-64, -168], [30, 40]], maosNoRosto: true, rosto: { vira: 1, olha: 0, expr: 'susto' } }, 76, 154); fone(q, j.cabeca[0] - 13, j.cabeca[1] + 2); gota(q, j.cabeca[0] + 11, j.cabeca[1] - 7, t); balao(q, 138, 58, 'E A GELADEIRA?', 16, 1); toques.push(toque('eu', 76, 154, j, '(Ela tem identificador. Ela TEM identificador.)'), toque('', 130, 150, js, 'Oi, meu bem! Achei você!')); return toques; }
  if (e.escolha === 0) { aparelho(q, 46, 130, t, false); sofa(q, 28, 152, 66, 26, 25, 27); const j = naCadeira(q, e.eu, 66, 150, { bracos: [[-64, -168], [30, -40]], maosNoRosto: true, pernas: [[-16, 0], [30, 50 + balanco(t, 2) * 14]], rosto: { vira: 1, olha: 0, expr: 'riso', fala: t % 6 > 2 } }); fone(q, j.cabeca[0] - 13, j.cabeca[1] + 2); if (t > 10) coracao(q, 98, 100 - ((t >> 1) % 14), 16); balao(q, 64, 66, 'QUINTA-FEIRA', 26, 1); toques.push(toque('eu', 66, 150, j, 'A escola vai bem. E a geladeira, voltou?'), toque('', 130, 150, js, 'Voltou nada! Está em Santos!')); return toques; }
  aparelho(q, 46, 130, t, false); fone(q, 46, 118); const j = gente(q, e.eu, { bracos: [[-30, 30], [30, -30]], rosto: { vira: -2, olha: 1, expr: 'serio' } }, 76, 154); balao(q, 62, 78, 'TU... TU...', 3, 1); toques.push(toque('eu', 76, 154, j, '(A casa ficou quieta.)'), toque('', 130, 150, js, '…Deve ter caído a linha.')); return toques;
};

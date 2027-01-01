import { ceu } from '../fora.ts';
import { escrever, larguraDe } from '../letras.ts';
import { objeto, parede, chao as piso } from '../moveis.ts';
import { sorte, type Quadro } from '../quadro.ts';
import { posar } from '../corpo.ts';
import type { Aparencia } from '../gente.ts';
import { adulto, alguem, balanco, caramelo, entre, gente, gota, toque, vai, type Cenario, type Encenada, type Toque } from './pecas.ts';

/** A rua inclinada: quanto o chão desce a cada ponto para a direita. */
const QUEDA = 0.34;
export const noChao = (x: number): number => 92 + x * QUEDA;
const PLACAS = ['PADARIA', 'BANCA', 'SEU ZÉ', 'CHAVES', 'SALÃO'];

/** As casas da ladeira, uma mais baixa que a outra, passando para trás quando alguém desce. */
export function rua(q: Quadro, anda: number, t: number): void {
  ceu(q, 160, t, false, 'claro');
  // a cidade lá embaixo, que quase não se mexe
  for (let i = 0; i < 12; i++) { const x = 96 + i * 10 - Math.round((anda / 30) % 10); const h = 10 + Math.floor(sorte(i, 'cid') * 22); q.ret(x, 92 - h + i * 2, 9, 70, i % 2 ? 27 : 4); for (let j = 3; j < h; j += 4) q.px(x + 3, 92 - h + i * 2 + j, 6); }
  for (let m = Math.floor(anda / 54) - 1; m * 54 - anda < q.w + 10; m++) {
    const x = m * 54 - anda;
    const s = (a: string): number => sorte(m, a);
    const base = Math.round(noChao(x + 46));
    const alto = 46 + Math.floor(s('h') * 16);
    const [c, cs] = [[17, 16], [20, 19], [23, 22], [31, 30], [28, 27], [18, 16], [6, 4]][Math.floor(s('c') * 7)]!;
    const topo = Math.round(noChao(x)) - alto;
    q.ret(x, topo, 52, base - topo, c!); q.ret(x + 48, topo, 4, base - topo, cs!); q.ret(x + 52, topo, 1, base - topo, 1);
    if (s('t') < 0.55) for (let j = 0; j < 7; j++) q.ret(x - 2 + j, topo - j, 56 - j * 2, 1, j % 3 === 2 ? 15 : 16); else { q.ret(x, topo - 3, 52, 3, 4); q.ret(x + 30, topo - 13, 14, 10, 26); q.ret(x + 30, topo - 13, 14, 2, 27); }
    q.moldura(x + 6, topo + 10, 14, 13, 28, 12); q.ret(x + 12, topo + 11, 2, 11, 12); q.ret(x + 5, topo + 23, 16, 2, 5);
    if (s('v') < 0.5) for (let k = 0; k < 4; k++) q.px(x + 7 + k * 4, topo + 22 - (k % 2), [16, 19, 31, 16][k]!);
    if (s('p') < 0.55) { const nome = PLACAS[Math.abs(m) % PLACAS.length]!; const w = larguraDe(nome) + 6; q.moldura(x + 24, topo + 9, Math.min(w, 34), 9, 1, 0); escrever(q, x + 27, topo + 11, nome, 19); q.ret(x + 24, topo + 20, 25, 5, 16); for (let i = 0; i < 25; i += 6) q.ret(x + 24 + i, topo + 20, 3, 5, 6); }
    const porta = Math.round(noChao(x + 38));
    q.moldura(x + 28, porta - 24, 13, 25, [12, 26, 21][Math.abs(m) % 3]!, 0); q.px(x + 38, porta - 12, 19);
    q.ret(x + 26, porta, 17, 3, 5);
  }
  // o paralelepípedo, em fiadas que acompanham a descida
  for (let x = 0; x < q.w; x++) {
    const y0 = Math.round(noChao(x));
    for (let y = y0; y < q.h; y++) {
      const d = y - y0;
      if (d < 7) { q.px(x, y, d === 0 ? 1 : d === 6 ? 2 : 5); continue; }
      const fiada = Math.floor((d - 7) / 6);
      const col = x + Math.round(anda) + fiada * 7;
      q.px(x, y, (d - 7) % 6 === 0 || col % 14 === 0 ? 2 : sorte(Math.floor(col / 14), `f${fiada}`) < 0.3 ? 4 : 3);
    }
  }
}
/** O carrinho de rolimã na ladeira: a tábua, o eixo de corda e as rodinhas de aço soltando faísca. */
export function tabua(q: Quadro, x: number, y: number, t: number, correndo: boolean, reto = false): void {
  const k = reto ? 0 : QUEDA;
  for (let i = -24; i <= 24; i++) { const yy = Math.round(y + i * k); q.ret(x + i, yy - 1, 1, 1, 0); q.ret(x + i, yy, 1, 3, i % 12 === 0 ? 12 : 18); q.ret(x + i, yy + 2, 1, 1, 11); q.ret(x + i, yy + 3, 1, 1, 0); }
  for (const i of [-17, 17]) {
    const yy = Math.round(y + i * k) + 6;
    q.elipse(x + i, yy, 3, 3, 0); q.elipse(x + i, yy, 2, 2, 4); q.px(x + i + (t % 2 && correndo ? 1 : 0), yy - (t % 4 > 1 && correndo ? 1 : 0), 6);
    if (correndo) for (let f = 0; f < 4; f++) { const v = (t * 2 + f * 3 + i) % 8; q.px(x + i - 3 - v, yy + 2 - (v >> 1) + (f % 2), f % 2 ? 20 : 18); }
  }
}
export const vento = (q: Quadro, t: number): void => { for (let i = 0; i < 9; i++) { const x = 210 - ((t * 17 + i * 41) % 250); const y = 40 + i * 12; for (let k = 0; k < 20; k++) q.px(x + k, Math.round(y + (x + k) * QUEDA * 0.6), i % 3 ? 6 : 28); } };

const turma = (e: Encenada): { amigo: Aparencia; outra: Aparencia; menor: Aparencia } => ({ amigo: e.quem('amigo') ?? alguem('bruninho da ladeira', 12, false, 'regata'), outra: alguem('menina da ladeira', 12, true, 'camiseta'), menor: alguem('o menor da rua', 7, false, 'gasta') });

/** A banca de fruta no pé da ladeira, onde toda descida mal calculada termina. */
function banca(q: Quadro, x: number, y: number, caiu: boolean, t: number): void {
  objeto(q, x, y - 44, 44, 44, (o) => { for (let i = 0; i < 44; i += 8) { o.ret(i, 0, 4, 9, 22); o.ret(i + 4, 0, 4, 9, 6); } o.ret(2, 9, 2, 35, 12); o.ret(40, 9, 2, 35, 12); o.ret(0, 26, 44, 12, 12); o.ret(0, 26, 44, 2, 10); for (let k = 0; k < 6; k++) o.elipse(5 + k * 7, 23, 3, 3, [16, 18, 22][k % 3]!); });
  if (caiu) for (let k = 0; k < 9; k++) { const v = Math.min(t, 10 + k); const fx = x - 2 - v * (1 + (k % 4)) * 0.8 + k * 5; const fy = y - 18 + Math.min(18 + (k % 3) * 3, ((v * v) >> 2) - (k % 3) * 2); q.elipse(Math.round(fx), Math.round(fy), 2, 2, [16, 18, 23][k % 3]!); q.px(Math.round(fx) - 1, Math.round(fy) - 1, 20); }
}

/** A ladeira: descer de cabeça, descer freando com o chinelo, ou deixar outro ser o piloto. */
export const ladeira: Cenario = (q, e) => {
  const { t } = e;
  const { amigo, outra, menor } = turma(e);
  const eu = { ...e.eu, estado: 'saudavel' as const };
  const toques: Toque[] = [];
  const emPe = (a: Aparencia, x: number, pose: Parameters<typeof gente>[2], quem: string, fala: string): void => { const y = Math.round(noChao(x)) + 20; const j = gente(q, a, pose, x, y); toques.push(toque(quem, x, y, j, fala)); };
  const deBrucos = (a: Aparencia, x: number, y: number, expr: 'riso' | 'susto' | 'foco'): void => { posar(q, a, { lado: 1, tronco: 109, quadril: 8, pernas: [[-71, -71], [-69, -80]], bracos: [[100, 112], [96, 108]], queixo: [3, 1], rosto: { vira: 4, expr } }, x, y + 2); };
  const sentado = (a: Aparencia, x: number, y: number, expr: 'riso' | 'susto' | 'foco', pe = 0): void => { posar(q, a, { lado: 1, tronco: 4, quadril: 5, pernasNaFrente: true, pernas: [[104, 96], [98 - pe, 70 - pe]], bracos: [[56, 104], [52, 100]], rosto: { vira: 3, expr } }, x, y + 2); };

  if (e.quando === 'antes') {
    rua(q, 0, t);
    const y = Math.round(noChao(96)) + 24;
    emPe(amigo, 44, { lado: 1, tronco: 10, bracos: [[74, 96], [66, 92]], rosto: { vira: 3, expr: 'riso', pisca: t % 25 === 0 } }, 'amigo', 'Freio pra quê? É só descer!');
    emPe(menor, 152, { bracos: [[-150 + balanco(t, 2) * 14, -165], [150 - balanco(t, 2) * 14, 165]], rosto: { vira: -3, expr: 'riso' } }, '', 'Vai! Vai! Vai!');
    tabua(q, 96, y, t, false);
    sentado(eu, 92, y, t % 30 < 20 ? 'foco' : 'susto');
    gota(q, 78, y - 46, t);
    toques.push({ x: 74, y: y - 52, w: 40, h: 56, quem: 'eu', fala: 'Lá de baixo não parecia tão alto.' });
    return toques;
  }
  const quem = e.escolha === 2 ? amigo : eu;
  const fim = e.escolha === 0 && e.certo ? 34 : 30;
  if (t < fim) {
    // a descida
    rua(q, 20 + t * 11, t);
    vento(q, t);
    const pula = t % 7 === 0 ? 2 : 0;
    const x = 92 + Math.round(Math.sin(t / 3) * 5);
    const y = Math.round(noChao(x)) + 26 - pula;
    const xc = 214 - t * 11;
    if (xc > -20 && e.escolha !== 2) caramelo(q, xc, Math.round(noChao(Math.max(0, xc))) + 8, 'pula', t, true);
    tabua(q, x, y, t, true);
    const fala = quem === amigo ? 'SAI DA FREEENTE!' : e.escolha === 0 ? 'UHUUUU!' : 'Freia, chinelo! FREIA!';
    if (e.escolha === 1) {
      sentado(eu, x - 4, y, t % 12 < 7 ? 'foco' : 'susto', 24);
      for (let k = 0; k < 7; k++) { const v = (t + k * 2) % 12; q.elipse(x + 8 - v * 4, y + 8 - v, 1 + (v >> 2), 1 + (v >> 2), v < 4 ? 18 : v < 8 ? 4 : 5); }
    } else deBrucos(quem, x - 2, y, e.escolha === 2 ? 'susto' : t < 20 ? 'riso' : 'susto');
    toques.push({ x: x - 26, y: y - 34, w: 54, h: 40, quem: e.escolha === 2 ? 'amigo' : 'eu', fala });
    return toques;
  }
  const d = t - fim;
  if (e.escolha === 0 && e.certo) {
    // a volta olímpica: a rua sobe carregando o carrinho, com você em cima
    rua(q, 394 - d * 2 > 0 ? 394 - d * 2 : 0, t);
    const p = balanco(t, 2);
    const b = t % 4 < 2 ? 0 : 1;
    const leva = (a: Aparencia, x: number, quemE: string, fala: string): void => { const y = Math.round(noChao(x)) + 30; const j = gente(q, a, { pernas: [[14 * p, 0], [-14 * p, 0]], bracos: [[-158, -178], [158, 178]], rosto: { vira: -2, expr: 'riso' } }, x, y); toques.push(toque(quemE, x, y, j, fala)); };
    const topo = 104 + b;
    posar(q, eu, { pernasNaFrente: true, quadril: 5, pernas: [[-70, 40], [70, -40]], bracos: [[-140 + p * 10, -165], [140 - p * 10, 165]], rosto: { expr: 'riso' } }, 100, topo + 3);
    leva(amigo, 78, 'amigo', 'De novo! De novo!'); leva(outra, 122, '', 'Agora é a minha vez.');
    tabua(q, 100, topo + 1, t, false);
    emPe(menor, 160, { bracos: [[-150, -165], [150, 165]], pernas: [[-10, 0], [10 + p * 8, 0]], rosto: { vira: -3, expr: 'riso' } }, '', 'Cam-pe-ão!');
    toques.push({ x: 82, y: 56, w: 36, h: 46, quem: 'eu', fala: 'Nem precisei de freio.' });
    return toques;
  }
  if (e.escolha === 0) {
    if (d < 14) {
      // o voo por cima do meio-fio
      rua(q, 370, t);
      banca(q, 146, 148, false, 0);
      tabua(q, 72, Math.round(noChao(72)) + 26, t, false);
      const k = d / 14;
      const x = Math.round(vai(78, 138, k));
      const y = Math.round(vai(112, 118, k) - Math.sin(k * Math.PI) * 52);
      posar(q, eu, { lado: 1, tronco: 90 + d * 6, quadril: 6, pernas: [[-120 + d * 8, -80], [-70, -100 + d * 6]], bracos: [[130, 150], [60, 40]], rosto: { vira: 3, expr: 'susto' } }, x, y + 20);
      return toques;
    }
    return gesso(q, e, d - 14);
  }
  if (e.escolha === 1) {
    rua(q, 360, t);
    emPe(amigo, 52, { lado: 1, tronco: 20, bracos: [[30, 10], [26, 8]], rosto: { vira: 3, expr: 'riso' } }, 'amigo', 'Tá saindo FUMAÇA!');
    emPe(menor, 150, { lado: -1, bracos: [[-96, -96], [-20, -10]], rosto: { vira: -3, expr: 'susto' } }, '', 'Dá pra ver do outro lado!');
    const pulo = Math.round(Math.abs(Math.sin(t / 2.5)) * 6); const y = Math.round(noChao(100)) + 24 - pulo;
    tabua(q, 158, Math.round(noChao(158)) + 24, 0, false);
    const j = gente(q, eu, { descalco: true, bracos: [[-70, -50], [60, 176]], pernas: [[-4, 0], [62, -74]], rosto: { vira: 2, olha: -1, expr: 'susto' } }, 100, y);
    const [mx, my] = j.maos[1];
    objeto(q, mx - 4, my - 22, 10, 21, (o) => { o.elipse(4.5, 5, 4, 5, 27); o.elipse(4.5, 15, 4, 5, 27); o.ret(1, 6, 8, 9, 27); o.ret(2, 4, 1, 5, 25); o.ret(7, 4, 1, 5, 25); o.px(4, 3, 25); });
    q.elipse(mx, my - 7, 2, 2, 28); q.px(mx - 2, my - 9, 0); q.px(mx + 2, my - 6, 0);
    for (let k = 0; k < 4; k++) { const v = (t + k * 4) % 16; q.elipse(mx + Math.round(Math.sin((v + k) / 2) * 2), my - 24 - v, 1 + (v >> 3), 1 + (v >> 3), 4); }
    toques.push(toque('eu', 100, y, j, 'Chegou. O pé chegou também.'));
    return toques;
  }
  // o amigo dentro da banca de fruta
  rua(q, 370, t);
  banca(q, 128, 150, true, d);
  const ya = 150;
  const ja = gente(q, amigo, { pernasNaFrente: true, quadril: 4, pernas: [[-74, -60], [72, 64]], bracos: [[-30, -10], [30, 10]], rosto: { expr: t % 30 < 18 ? 'vergonha' : 'riso', pisca: t % 13 === 0 } }, 120, ya);
  const [cx, cy] = ja.cabeca;
  // a melancia virou capacete
  q.elipse(cx, cy - 8, 11, 5, 0); q.elipse(cx, cy - 8, 10, 4, 22); q.ret(cx - 10, cy - 7, 21, 3, 22); q.ret(cx - 10, cy - 4, 21, 1, 16); for (const i of [-6, 0, 6]) q.ret(cx + i, cy - 12, 2, 7, 21); for (const i of [-8, -3, 4, 8]) q.ret(cx + i, cy - 3, 2, 2 + ((t + i) % 5 === 0 ? 1 : 0), 16);
  toques.push(toque('amigo', 120, ya, ja, 'Tá doce.'));
  const ri = e.t % 40 < 26;
  emPe(eu, 62, { lado: 1, tronco: ri ? 22 : 8, bracos: [[40, -30], [34, -40]], rosto: { vira: 3, expr: ri ? 'riso' : 'susto' } }, 'eu', 'Você… está… hahaha… bem?');
  return toques;
};

/** O braço quebrado: a maca do posto, o gesso novo e a fila para assinar. */
function gesso(q: Quadro, e: Encenada, d: number): Toque[] {
  const { t } = e;
  const { amigo, outra } = turma(e);
  const toques: Toque[] = [];
  parede(q, 112, 'azulejo', 6, 5); piso(q, 112, 'ladrilho', 28, 6); q.ret(0, 78, q.w, 3, 29);
  objeto(q, 20, 58, 26, 18, (o) => { o.ret(0, 0, 26, 18, 6); o.ret(11, 3, 4, 12, 16); o.ret(7, 7, 12, 4, 16); });
  objeto(q, 140, 50, 34, 26, (o) => { o.ret(0, 0, 34, 26, 1); o.ret(2, 2, 30, 22, 25); o.linha(8, 5, 15, 14, 6); o.linha(9, 5, 16, 14, 5); o.linha(18, 14, 27, 20, 6); o.linha(18, 15, 27, 21, 5); o.px(17, 12, 16); o.px(16, 15, 16); });
  objeto(q, 66, 116, 72, 28, (o) => { o.ret(0, 0, 72, 9, 6); o.ret(0, 6, 72, 3, 5); o.ret(0, 0, 14, 7, 28); o.ret(4, 9, 3, 19, 4); o.ret(65, 9, 3, 19, 4); o.ret(4, 20, 64, 2, 3); });
  const { papel, ap: dono } = adulto(e);
  const jm = gente(q, dono, { lado: 1, bracos: [[-30, 50], [34, -46]], rosto: { vira: 3, olha: 1, expr: d % 40 < 24 ? 'raiva' : 'vergonha' } }, 48, 148);
  toques.push(toque(papel, 48, 148, jm, 'O médico disse trinta dias. Eu digo trinta ANOS sem ladeira.'));
  const j = gente(q, { ...e.eu, estado: 'saudavel' }, { pernasNaFrente: true, quadril: 24, pernas: [[-30 + balanco(t, 3) * 6, 4], [30 - balanco(t, 3) * 6, -4]], bracos: [[-16, 20], [44, -70]], rosto: { vira: 2, expr: d % 32 < 20 ? 'sorriso' : 'dor' } }, 100, 142, false, 0);
  // o gesso e a tipoia, por cima do braço
  const [mx, my] = j.maos[1];
  objeto(q, mx - 2, my - 3, 15, 8, (o) => { o.ret(0, 1, 15, 6, 6); o.ret(1, 0, 13, 8, 6); o.ret(1, 6, 13, 2, 5); o.ret(3, 2, 2, 1, 16); o.px(4, 3, 16); o.ret(8, 3, 3, 1, 26); o.px(11, 2, 26); });
  q.linha(mx + 11, my - 4, j.cabeca[0] + 5, j.cabeca[1] + 11, 27);
  curativo(q, j.cabeca[0], j.cabeca[1] + 8);
  toques.push(toque('eu', 100, 142, j, 'Deixa espaço aí para a assinatura de todo mundo.'));
  const k = entre(d, 6, 20);
  const xa = Math.round(vai(196, 136, k));
  const ja = gente(q, amigo, { lado: -1, tronco: -10, pernas: d < 20 ? [[20 * balanco(t, 1), 8], [-20 * balanco(t, 1), -8]] : [[4, 0], [-4, 0]], bracos: [[-40, -70], [-66, -84 + (t % 4 < 2 ? 5 : 0)]], rosto: { vira: -3, olha: 1, expr: 'foco' } }, xa, 149);
  q.linha(ja.maos[1][0], ja.maos[1][1], ja.maos[1][0] - 5, ja.maos[1][1] - 3, 26);
  toques.push(toque('amigo', xa, 149, ja, 'Vou escrever: "para o piloto mais burro do bairro".'));
  const xo = Math.round(vai(220, 166, k));
  const jo = gente(q, outra, { lado: -1, bracos: [[-10, -30], [-20, -60]], rosto: { vira: -3, expr: 'sorriso' } }, xo, 147);
  toques.push(toque('', xo, 147, jo, 'Depois de mim. Eu trouxe canetinha.'));
  return toques;
}
/** O curativo no queixo, que um dia vira cicatriz. */
export function curativo(q: Quadro, x: number, y: number): void {
  q.ret(x - 4, y - 1, 9, 4, 0); q.ret(x - 3, y, 7, 2, 8); q.ret(x - 1, y, 3, 2, 6);
}

import { posar } from '../corpo.ts';
import { ceu, arvore } from '../fora.ts';
import { escrever } from '../letras.ts';
import { objeto } from '../moveis.ts';
import { sorte, Quadro } from '../quadro.ts';
import { adulto, balanco, caramelo, coracao, entre, gente, sala, toque, vai, type Cenario, type Encenada, type Toque } from './pecas.ts';

const MURO = 112;
/** A frente da casa: o muro e o portão dizem quanto dinheiro mora ali. */
export function frente(q: Quadro, e: Encenada, noite: boolean, aberto: number, cimento = false): void {
  const { nivel } = e.ctx;
  const { t } = e;
  ceu(q, MURO, t, noite, 'claro');
  const rico = nivel >= 7;
  const pobre = nivel <= 2;
  const [p, ps] = nivel >= 9 ? [6, 5] : rico ? [5, 4] : nivel >= 5 ? [20, 9] : pobre ? [17, 16] : [28, 27];
  // a casa por trás do muro
  if (rico) {
    q.ret(30, 20, 140, 82, 6); q.ret(30, 20, 140, 4, 5); for (let i = 0; i < 6; i++) { q.moldura(40 + i * 22, 34, 13, 20, noite ? 19 : 28, 4); q.moldura(40 + i * 22, 62, 13, 20, noite && i % 2 ? 25 : noite ? 19 : 28, 4); }
    for (let j = 0; j < 12; j++) q.ret(24 + j, 20 - j, 152 - j * 2, 1, nivel >= 9 ? 19 : 2);
  } else {
    q.ret(34, 44, 112, 60, p!); q.ret(140, 44, 6, 60, ps!);
    for (let j = 0; j < 22; j++) { q.ret(28 + j, 44 - j, 124 - j * 2, 1, j % 4 === 3 ? 15 : pobre ? 11 : 16); }
    q.moldura(48, 56, 24, 20, noite ? 19 : 28, 12); q.ret(59, 57, 2, 18, 12); q.ret(46, 77, 28, 3, 5);
    objeto(q, 104, 58, 20, 46, (o) => { o.ret(0, 0, 20, 46, 12); o.ret(2, 2, 16, 42, 11); o.ret(15, 24, 2, 3, 19); });
    if (!pobre) arvore(q, 166, 104, t, 'ipe');
    else { q.linha(146, 60, 196, 54, 1); for (const [i, c] of [[152, 6], [164, 27], [177, 17]] as const) { q.ret(i, 59 - Math.round((i - 146) * 0.12), 9, 12 + (t >> 3) % 2, c); } }
  }
  // o quintal, entre a casa e o portão
  q.ret(0, 100, q.w, 12, pobre ? 12 : rico ? 22 : 11); q.ret(0, 100, q.w, 1, pobre ? 13 : rico ? 21 : 12);
  // o muro
  const alto = rico ? 46 : pobre ? 26 : 32;
  const topo = MURO - alto + 8;
  for (const [x0, w] of [[0, 62], [118, 82]] as const) {
    q.ret(x0, topo, w, alto - 4, pobre ? 10 : rico ? 6 : 20);
    if (pobre) for (let j = 0; j < alto - 4; j += 5) { q.ret(x0, topo + j + 4, w, 1, 12); for (let i = (j % 2) * 5; i < w; i += 11) q.ret(x0 + i, topo + j, 1, 4, 12); }
    else for (let i = 0; i < 40; i++) q.px(x0 + Math.floor(sorte(i, `a${x0}`) * w), topo + Math.floor(sorte(i, `b${x0}`) * (alto - 6)), rico ? 5 : 9);
    q.ret(x0, topo - 3, w, 3, rico ? 4 : pobre ? 11 : 16); q.ret(x0, topo - 4, w, 1, 0); q.ret(x0, topo + alto - 5, w, 1, 1);
    if (rico) for (let i = 3; i < w; i += 7) { q.elipse(x0 + i, topo - 7, 5, 4, 22); q.px(x0 + i - 1, topo - 9, 23); }
  }
  if (nivel >= 9) objeto(q, 45, topo + 4, 14, 15, (o) => { o.ret(0, 0, 14, 11, 16); o.ret(1, 11, 12, 2, 16); o.ret(3, 13, 8, 2, 16); o.ret(3, 5, 8, 4, 19); for (const i of [3, 6, 9]) o.ret(i, 3, 2, 2, 19); });
  else objeto(q, 48, topo + 6, 10, 7, (o) => { o.ret(0, 0, 10, 7, 25); escrever(o, 2, 1, '42', 6); });
  // o portão, que abre para dentro
  const cor = nivel >= 9 ? 19 : rico ? 1 : pobre ? 15 : 21;
  const larg = Math.round(28 * (1 - aberto * 0.72));
  for (const lado of [0, 1]) {
    const x0 = lado ? 118 - larg : 62;
    for (let i = 0; i <= larg; i += Math.max(2, Math.round(larg / 6))) q.ret(x0 + Math.min(i, larg - 1), topo - 4, 2, alto + 2, cor);
    for (const j of [0, Math.round(alto * 0.45), alto - 4]) q.ret(x0, topo - 2 + j, larg, 2, cor);
  }
  q.ret(60, topo - 8, 4, alto + 8, pobre ? 11 : 4); q.ret(116, topo - 8, 4, alto + 8, pobre ? 11 : 4);
  // a calçada, a guia e a rua
  q.ret(0, MURO, q.w, 32, noite ? 3 : 4); q.ret(0, MURO, q.w, 1, 1);
  for (let x = 0; x < q.w; x += 26) q.linha(x + 8, MURO + 1, x - 2, MURO + 31, noite ? 2 : 3);
  q.ret(0, MURO + 15, q.w, 1, noite ? 2 : 3);
  if (cimento) { q.ret(86, MURO + 16, 62, 15, 5); q.ret(86, MURO + 16, 62, 1, 6); }
  q.ret(0, 144, q.w, 3, 5); q.ret(0, 147, q.w, 1, 1); q.ret(0, 148, q.w, 12, 2);
}
export function chuva(q: Quadro, t: number): void {
  for (let i = 0; i < 46; i++) { const y = (sorte(i, 'y') * 160 + t * 9) % 160; const x = (sorte(i, 'x') * 220 - y * 0.25 + 220) % 220; q.linha(Math.round(x), Math.round(y), Math.round(x) - 1, Math.round(y) + 5, 28); }
  for (let i = 0; i < 9; i++) if ((t + i * 3) % 6 < 2) { const x = Math.floor(sorte(i, 'p') * 200); const y = 116 + Math.floor(sorte(i, 'q') * 40); q.px(x - 1, y - 1, 28); q.px(x + 1, y - 1, 28); q.px(x, y, 28); }
}
export function pegadas(q: Quadro, x: number, y: number, cor = 3): void {
  for (const [i, j] of [[0, 0], [13, -4], [26, 1], [39, -3]] as const) { q.ret(x + i, y + j, 4, 3, cor); q.px(x + i - 1, y + j - 2, cor); q.px(x + i + 1, y + j - 3, cor); q.px(x + i + 3, y + j - 2, cor); }
}
const pao = (q: Quadro, x: number, y: number): void => objeto(q, x - 4, y - 3, 9, 5, (o) => { o.ret(1, 0, 7, 5, 18); o.ret(0, 1, 9, 3, 18); o.ret(2, 1, 1, 2, 20); o.ret(5, 1, 1, 2, 20); });
const AGACHA = { lado: 1 as const, tronco: 18, quadril: 7, pernas: [[95, -35], [70, -30]] as [[number, number], [number, number]], pernasNaFrente: true };

/** O caramelo no portão: o pão dividido, o contrabando para dentro de casa, ou o portão fechado numa noite de chuva. */
export const caramelada: Cenario = (q, e) => {
  const { t } = e;
  const { papel, ap: dono } = adulto(e);
  const toques: Toque[] = [];
  const cao = (x: number, y: number, fala = 'Au!'): void => { toques.push({ x: x - 18, y: y - 34, w: 38, h: 36, fala }); };
  if (e.quando === 'antes') {
    frente(q, e, false, 1);
    const j = gente(q, e.eu, { lado: 1, bracos: [[10, 24], [30, 76]], rosto: { vira: 3, olha: 1, pisca: t % 27 === 0, expr: 'susto' } }, 76, 138);
    pao(q, j.maos[1][0] + 3, j.maos[1][1]);
    caramelo(q, 124, 140, 'senta', t, true);
    toques.push(toque('eu', 76, 138, j, 'Você veio atrás do pão ou de mim?'));
    cao(124, 140);
    return toques;
  }
  if (e.escolha === 0) {
    frente(q, e, false, 1);
    if (t < 26) {
      const j = gente(q, e.eu, { ...AGACHA, bracos: [[50, 70], [64, 88]], rosto: { vira: 3, olha: 1, expr: 'sorriso' } }, 80, 140);
      if (t < 20) pao(q, j.maos[1][0] + 4, j.maos[1][1] + 2);
      caramelo(q, 120, 141, 'come', t, true);
      if (t > 8) coracao(q, 101, 92 - ((t >> 1) % 6));
      toques.push(toque('eu', 80, 140, j, 'Metade minha, metade sua.'));
      cao(120, 141, 'Nhac.');
    } else {
      // ele vai, e olha para trás
      const k = Math.min(1, (t - 26) / 20);
      const parou = t > 46;
      const j = gente(q, e.eu, { bracos: [[-8, -4], [150, 168 + balanco(t, 2) * 18]], rosto: { vira: 3, expr: 'sorriso' } }, 78, 139);
      const x = Math.round(vai(122, 160, k));
      caramelo(q, x, 142, parou ? 'senta' : 'anda', t, parou);
      toques.push(toque('eu', 78, 139, j, 'Tchau! Amanhã tem mais.'));
      cao(x, 142, 'Au. (Amanhã, então.)');
    }
    return toques;
  }
  if (e.escolha === 1) {
    if (t < 20) {
      // o contrabando: o cachorro por baixo do casaco, e o rabo de fora
      frente(q, e, false, 1);
      const p = balanco(t, 2);
      const x = Math.round(vai(112, 86, t / 20));
      caramelo(q, x + 22, 142, 'anda', t, true, { triste: true });
      objeto(q, x + 10, 116, 24, 15, (o) => { o.ret(3, 0, 18, 3, 27); o.ret(0, 3, 24, 9, 26); o.ret(0, 10, 24, 5, 25); for (let i = 2; i < 24; i += 6) o.ret(i, 4, 2, 10, 27); });
      const j = gente(q, e.eu, { lado: -1, tronco: -12, pernas: [[24 * p, 10], [-24 * p, -30]], bracos: [[-30, 20], [50, 70]], rosto: { vira: t % 12 < 6 ? 4 : -4, expr: 'foco' } }, x, 141);
      toques.push(toque('eu', x, 141, j, 'Shhh. Você é uma mochila.'));
      return toques;
    }
    if (e.certo) {
      // o melhor lugar do sofá
      sala(q, e);
      objeto(q, 52, 104, 84, 42, (o) => { o.ret(4, 0, 76, 24, 22); o.ret(4, 0, 76, 3, 23); o.ret(0, 10, 9, 28, 22); o.ret(75, 10, 9, 28, 21); o.ret(9, 22, 66, 9, 23); o.ret(9, 31, 66, 7, 21); o.ret(41, 22, 1, 9, 22); o.ret(3, 38, 5, 4, 13); o.ret(76, 38, 5, 4, 13); });
      caramelo(q, 106, 130, 'deita', t, false, { coleira: true });
      const j = gente(q, e.eu, { lado: 1, tronco: 26, quadril: 9, pernasNaFrente: true, pernas: [[85, 5], [80, 0]], bracos: [[62, 80], [72, 95]], rosto: { vira: 3, expr: 'riso' } }, 78, 137, false, 0);
      coracao(q, 96 + balanco(t, 3) * 2, 84 - ((t >> 1) % 9));
      const jm = gente(q, dono, { lado: -1, bracos: [[-44, 70], [-40, 66]], rosto: { vira: -3, olha: 1, expr: t % 40 < 24 ? 'serio' : 'sorriso', pisca: t % 21 === 0 } }, 160, 148);
      toques.push(toque('eu', 78, 137, j, 'Ele já sabe sentar! Está sentado!'), toque(papel, 160, 148, jm, 'No sofá não. Só hoje. Só esse pedaço.'));
      cao(106, 132);
      return toques;
    }
    // perdeu a discussão: a grade no meio
    frente(q, e, false, 0);
    const jm = gente(q, dono, { lado: -1, bracos: [[-20, -40], [-62, -74]], rosto: { vira: -3, olha: 1, expr: 'vergonha' } }, 66, 138);
    const j = gente(q, e.eu, { lado: 1, tronco: 6, bracos: [[95, 130], [80, 120]], rosto: { vira: 3, olha: 1, expr: 'choro' } }, 44, 142);
    const x = Math.round(vai(118, 162, entre(t, 20, 60)));
    caramelo(q, x, 142, t > 60 ? 'senta' : 'anda', t, t > 60, { triste: true });
    toques.push(toque('eu', 44, 142, j, 'Mas ele não tem ninguém!'), toque(papel, 66, 138, jm, 'Vem. A minha irmã tem quintal. Ele vai ficar bem lá.'));
    cao(x, 142, '…');
    return toques;
  }
  // o portão fechado: a noite inteira de chuva, e de manhã só a prova de que ele esteve ali
  if (t < 30) {
    frente(q, e, true, 0);
    // você na janela acesa
    const alta = e.ctx.nivel >= 7;
    const [jx, jy] = alta ? [75, 42] : [46, 50];
    q.moldura(jx, jy, 30, 30, 19, 12);
    const dentro = new Quadro(q.w, q.h);
    const j = posar(dentro, e.eu, { bracos: [[-30, 160], [30, -160]], rosto: { vira: 3, olha: 1, expr: 'vergonha' } }, jx + 15, jy + 48);
    q.colar(dentro.recorte(jx + 1, jy - 4, 28, 33), jx + 1, jy - 4);
    q.ret(jx - 2, jy + 29, 34, 3, 12);
    caramelo(q, 110, 140, 'dorme', t, false, { triste: true });
    chuva(q, t);
    toques.push(toque('eu', jx + 15, jy + 42, j, 'Ele ainda está lá.'));
    cao(110, 140, '…');
    return toques;
  }
  frente(q, e, false, 1, true);
  pegadas(q, 92, 138);
  const j = gente(q, e.eu, { ...AGACHA, bracos: [[30, 20], [52, 40]], rosto: { vira: 2, olha: 2, expr: 'vergonha' } }, 74, 141);
  toques.push(toque('eu', 74, 141, j, 'Cabe certinho no meu dedo.'));
  return toques;
};

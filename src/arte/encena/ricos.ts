/** A infância de quem nasceu com dinheiro de sobra: a aula de etiqueta, o carro na porta da escola, e o que cada escolha traz de volta. */
import { arvore, casinha, ceu } from '../fora.ts';
import type { Aparencia } from '../gente.ts';
import { escrever } from '../letras.ts';
import { objeto } from '../moveis.ts';
import { Quadro, VAZIO } from '../quadro.ts';
import { balao, escolar, naCadeira, patio } from './lugares.ts';
import { calcadao } from './telhas.ts';
import { adulto, alguem, balanco, gente, gota, sala, toque, type Cenario, type Encenada, type Toque } from './pecas.ts';

export const salao = (q: Quadro, e: Encenada): void => sala(q, { ...e, ctx: { ...e.ctx, nivel: 9, trailer: false } }, 0);
/** A mesa de toalha comprida, com a barra dourada. */
export const mesaNobre = (q: Quadro, x: number, y: number, w: number): void => objeto(q, x, y, w, 30, (o) => { o.ret(0, 0, w, 30, 6); for (let i = 6; i < w; i += 11) o.ret(i, 6, 2, 22, 5); o.ret(0, 4, w, 2, 19); o.ret(0, 28, w, 2, 19); });
export const garfo = (q: Quadro, x: number, y: number, h: number): void => { q.ret(x, y, 1, h, 3); q.ret(x - 1, y, 3, 1, 3); q.ret(x - 1, y - 3, 1, 3, 3); q.ret(x + 1, y - 3, 1, 3, 3); };
const bola = (q: Quadro, x: number, y: number): void => { q.elipse(x, y, 4, 4, 0); q.elipse(x, y, 3, 3, 6); q.ret(x - 1, y - 1, 2, 2, 1); };
export const quepe = (q: Quadro, x: number, y: number): void => { q.ret(x - 11, y - 6, 22, 7, 0); q.ret(x - 10, y - 5, 20, 4, 2); q.ret(x - 10, y - 2, 20, 2, 19); q.ret(x - 12, y, 25, 2, 0); };
/** O carro comprido da família, de lado. Quem vai dentro aparece nas janelas, desenhado antes. */
export function carrao(q: Quadro, x: number, y: number, t: number, e: Encenada, mais: { dentro?: (o: Quadro) => void; anda?: boolean; porta?: boolean } = {}): void {
  const k = mais.anda && t % 4 > 1 ? -1 : 0;
  q.ret(x + 18, y - 20 + k, 62, 20, 0); q.ret(x + 20, y - 18 + k, 58, 18, 2); q.ret(x + 23, y - 15 + k, 24, 15, 27); q.ret(x + 51, y - 15 + k, 24, 15, 27);
  if (mais.dentro) ate(q, y + 1, mais.dentro);
  for (const a of [20, 47, 75]) q.ret(x + a, y - 18 + k, 3, 18, 2);
  objeto(q, x, y + k, 100, 18, (o) => { o.ret(0, 0, 100, 18, 1); o.ret(2, 1, 96, 3, 3); o.ret(0, 9, 100, 1, 19); o.ret(95, 4, 5, 4, 20); o.ret(0, 4, 4, 4, 16); o.ret(48, 2, 1, 15, 0); o.ret(40, 6, 5, 1, 5); o.ret(68, 6, 5, 1, 5); });
  for (const a of [18, 80]) { q.elipse(x + a, y + 18, 8, 8, 0); q.elipse(x + a, y + 18, 4, 4, 5); const r = mais.anda ? t * 0.9 : 0; q.linha(x + a, y + 18, x + a + Math.round(Math.cos(r) * 3), y + 18 + Math.round(Math.sin(r) * 3), 2); }
  if (mais.porta) objeto(q, x + 76, y - 18, 11, 36, (o) => { o.ret(0, 0, 11, 36, 1); o.ret(2, 2, 7, 14, 27); o.ret(0, 27, 11, 1, 19); });
  if (e.marca('principe')) { q.ret(x + 94, y - 12 + k, 1, 12, 3); q.ret(x + 95, y - 12 + k, 9, 6, 16); q.ret(x + 98, y - 10 + k, 3, 2, 19); }
}
/** Desenha só o que fica acima de uma linha: quem vai no carro não tem pé embaixo dele. */
function ate(q: Quadro, y: number, desenha: (o: Quadro) => void): void { const o = new Quadro(q.w, q.h, VAZIO); desenha(o); for (let i = 0; i < y * q.w; i++) if (o.p[i] !== VAZIO) q.p[i] = o.p[i]!; }
const deGala = (a: Aparencia): Aparencia => ({ ...a, roupa: a.mulher ? 'gala' : 'terno' });
const motorista = (): Aparencia => alguem('motorista da familia', 61, false, 'terno');
const colega = (e: Encenada, n: number): Aparencia => escolar(alguem(`colega do pátio ${n}`, e.eu.idade, n % 2 === 0, 'escolar'), e);
export const mochila = (q: Quadro, x: number, y: number, cor = 16): void => objeto(q, x, y, 13, 18, (o) => { o.ret(0, 0, 13, 18, cor); o.ret(0, 0, 13, 5, 15); o.ret(3, 9, 7, 6, 15); });
export const tenis = (q: Quadro, x: number, y: number): void => objeto(q, x, y, 11, 6, (o) => { o.ret(0, 0, 5, 6, 27); o.ret(0, 2, 11, 3, 27); o.ret(0, 5, 11, 1, 6); });
/** O jardim do palácio: a cerca-viva, a fonte e as janelas altas lá atrás. */
export function jardim(q: Quadro, t: number): void {
  ceu(q, 92, t, false); objeto(q, 0, 44, 200, 48, (o) => { o.ret(0, 0, 200, 48, 20); o.ret(0, 0, 200, 4, 19); for (let i = 8; i < 200; i += 24) { o.ret(i, 10, 12, 26, 26); o.ret(i + 1, 11, 10, 12, 27); o.ret(i - 2, 36, 16, 2, 9); } });
  q.ret(0, 90, 200, 14, 21); for (let i = 0; i < 200; i += 8) q.elipse(i + 4, 91, 5, 4, i % 16 ? 22 : 21); q.ret(0, 104, 200, 56, 23); for (let i = 0; i < 44; i++) q.ret((i * 37) % 200, 108 + ((i * 23) % 48), 2, 1, i % 3 ? 22 : 24);
}
const filho = (e: Encenada): Aparencia => ({ ...alguem('filho do jardineiro', e.eu.idade, false, 'camiseta'), tinta: [19, 18] as const });

export const etiquetaReal: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = []; const prof = alguem('professora de etiqueta', 63, true, 'blazer');
  if (e.quando === 'antes') {
    salao(q, e);
    // A janela por onde a tarde de verdade acontece.
    objeto(q, 24, 56, 50, 44, (o) => { o.ret(0, 0, 50, 44, 19); o.ret(3, 3, 44, 38, 27); o.ret(3, 28, 44, 13, 23); });
    const s = Math.abs(Math.sin(t / 5)); bola(q, 62, Math.round(92 - s * 24));
    const a = gente(q, filho(e), { bracos: [[-60, -90], [60, 90]], pernas: [[0, 0], [t % 10 < 5 ? 60 : 10, 20]], rosto: { vira: 2, olha: -1, expr: 'riso' } }, 44, 112, false, 0); toques.push(toque('', 44, 112, a, 'Dez! Onze! Doze embaixadinhas!'));
    q.ret(24, 100, 50, 14, 16); q.ret(22, 97, 54, 4, 0); q.ret(23, 98, 52, 2, 19); q.ret(24, 110, 50, 2, 15);
    const jp = gente(q, prof, { lado: -1, bracos: [[-70, -84 + balanco(t, 3) * 8], [40, -60]], rosto: { vira: -2, olha: 1, expr: 'serio', fala: t % 8 < 4 } }, 152, 150); const [x, y] = jp.maos[0]; q.linha(x, y, x - 16, y + 8, 11); q.linha(x, y + 1, x - 16, y + 9, 12);
    const j = naCadeira(q, e.eu, 98, 141, { bracos: [[-40, 50], [40, -50]], rosto: { vira: t % 26 < 15 ? -3 : 1, olha: 0, expr: t % 26 < 15 ? 'sorriso' : 'foco' } }, 14);
    mesaNobre(q, 62, 126, 74); q.elipse(99, 125, 10, 3, 0); q.elipse(99, 125, 9, 2, 27); for (let i = 0; i < 5; i++) garfo(q, 68 + i * 4, 119 - (i % 2), 7); for (const k of [114, 119, 124]) q.ret(k, 117, 1, 9, 4);
    toques.push(toque('eu', 98, 141, j, 'Esse é o de peixe. Ou é o de coçar?'), toque('', 152, 150, jp, 'De fora para dentro. E o cotovelo não dança.'), { x: 64, y: 112, w: 26, h: 16, fala: 'Cinco garfos. Para uma boca só.' });
    return toques;
  }
  if (e.escolha === 0) {
    salao(q, e); q.ret(20, 148, 160, 12, 16); q.ret(20, 148, 160, 1, 19);
    const f = t % 24 < 14; const emb = alguem('embaixador de longe', 58, false, 'terno');
    const ja = gente(q, emb, { lado: -1, tronco: f ? -26 : -4, bracos: [[f ? -30 : -14, f ? 40 : 10], [30, -50]], rosto: { vira: -2, olha: 1, expr: 'sorriso' } }, 142, 152);
    const j = gente(q, deGala(e.eu), { lado: 1, tronco: f ? 24 : 2, pernas: [[-16, 10], [20, 0]], bracos: [[-50, -70], [f ? 40 : 14, f ? -40 : 10]], rosto: { vira: 2, olha: 1, expr: 'sorriso' } }, 74, 152);
    const fala = ['BONJOUR', 'HELLO', 'BUENAS', 'NAMASTÊ'][Math.floor(t / 14) % 4]!; balao(q, 84, 76, fala, 26, 1);
    // A bicicleta de presente, com a fita ainda no guidão.
    for (const x of [28, 48]) { q.elipse(x, 142, 7, 7, 0); q.elipse(x, 142, 6, 6, 5); q.px(x, 142, 0); } q.linha(28, 142, 36, 130, 22); q.linha(36, 130, 48, 142, 22); q.linha(48, 142, 45, 126, 22); q.ret(42, 125, 7, 2, 1); q.ret(33, 128, 6, 2, 1); q.ret(44, 127, 4, 4, 31); q.px(43, 132, 31); q.px(48, 132, 31);
    toques.push(toque('eu', 74, 152, j, 'Encantad' + (e.eu.mulher ? 'a' : 'o') + '. Enchanté. Delighted.'), toque('', 142, 152, ja, 'Que criança! Parece um tratado.'), { x: 20, y: 122, w: 36, h: 28, fala: '(A fita ainda está no guidão. Faz um ano.)' });
    return toques;
  }
  jardim(q, t);
  const p = balanco(t, 1); const bx = 92 + Math.round(Math.sin(t / 6) * 22);
  const jf = gente(q, filho(e), { lado: -1, pernas: [[-30 * p, 10], [30 * p, 10]], bracos: [[-60, -80], [50, 70]], rosto: { vira: -2, olha: 0, expr: 'riso' } }, 128, 150);
  const g = gente(q, alguem('seguranca um', 38, false, 'terno'), { lado: 1, tronco: 16, pernas: [[34 * p, 20], [-34 * p, 20]], bracos: [[60, 90], [80, 96]], rosto: { vira: 3, olha: 0, expr: 'susto' } }, 30 + (t % 8 < 4 ? 2 : 0), 148); gota(q, g.cabeca[0] - 13, g.cabeca[1] - 6, t);
  gente(q, alguem('seguranca dois', 46, false, 'terno'), { lado: 1, tronco: 34, pernas: [[-28 * p, 0], [28 * p, 0]], bracos: [[30, 40], [40, 50]], rosto: { vira: 2, olha: 1, expr: 'dor' } }, 160, 140);
  const j = gente(q, e.eu, { lado: 1, pernas: [[-26, 0], [70, 10]], bracos: [[-110, -130], [90, 60]], rosto: { vira: 2, olha: 1, expr: 'riso' } }, 78, 152); q.ret(j.pes[0][0] - 1, 138, 3, 3, 16); bola(q, bx + 14, 148 - Math.abs(Math.round(Math.cos(t / 6) * 16)));
  toques.push(toque('eu', 78, 152, j, 'Passa! Passa! O segurança não sabe marcar!'), toque('', 128, 150, jf, 'Olha o carrinho do de terno!'), toque('', 30, 148, g, 'Alteza… o joelho… a agenda…'));
  return toques;
};
/** O jantar do embaixador que pegou o garfo errado. */
export const garfoDoJantar: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = []; salao(q, e);
  const emb = alguem('embaixador de longe', 64, false, 'terno'); const { papel, ap } = adulto(e); const gala = deGala(e.eu);
  for (const x of [36, 164]) { q.ret(x, 62, 1, 20, 19); for (const d of [-5, 0, 5]) { q.ret(x + d, 58, 1, 5, 6); q.px(x + d, 56 - (t % 4 > 1 ? 1 : 0), 18); } q.ret(x - 6, 63, 13, 1, 19); }
  const antes = e.quando === 'antes'; const errado = !antes && e.escolha === 0; const k = errado && t > 10;
  const jm = naCadeira(q, deGala(ap), 48, 139, { bracos: [[-40, 50], k ? [50, 158] : [40, -50]], rosto: { vira: antes ? 3 : 2, olha: antes ? 1 : 0, expr: antes ? 'susto' : 'riso' } }, 12);
  const j = naCadeira(q, gala, 96, 139, { bracos: [[-40, 50], errado ? [50, 158] : antes ? [40, -50] : [50, 130]], tronco: !antes && !errado ? 14 : 0, rosto: { vira: 2, olha: 0, expr: antes ? (t % 30 < 16 ? 'foco' : 'susto') : errado ? 'riso' : 'sorriso', fala: !antes && !errado && t % 6 < 3 } }, 12);
  const je = naCadeira(q, emb, 146, 139, { bracos: [[-50, antes || k ? -158 : 50], [40, -50]], rosto: { vira: -2, olha: antes ? 1 : 0, expr: antes ? 'vergonha' : 'riso' } }, 12);
  mesaNobre(q, 24, 126, 152); for (const x of [48, 96, 146]) { q.elipse(x, 125, 9, 3, 0); q.elipse(x, 125, 8, 2, 27); q.ret(x - 3, 123, 7, 2, 18); for (let i = 0; i < 3; i++) garfo(q, x - 20 + i * 4, 121, 6); }
  const naMao = (m: readonly [number, number], grande: boolean): void => { garfo(q, m[0], m[1] - (grande ? 12 : 8), grande ? 14 : 8); if (grande) { q.ret(m[0] - 3, m[1] - 15, 7, 1, 3); q.ret(m[0] - 3, m[1] - 18, 1, 4, 3); q.ret(m[0] + 3, m[1] - 18, 1, 4, 3); } };
  if (antes) { naMao(je.maos[0], true); gota(q, je.cabeca[0] + 13, je.cabeca[1] - 6, t); toques.push(toque('eu', 96, 139, j, '(Esse é o da salada de fruta. Ele não sabe.)'), toque(papel, 48, 139, jm, '(Ninguém olha. NINGUÉM olha.)'), toque('', 146, 139, je, '(Era este? Era o outro. Eles viram.)')); return toques; }
  if (errado) { naMao(j.maos[1], true); if (k) { naMao(jm.maos[1], true); naMao(je.maos[0], true); } toques.push(toque('eu', 96, 139, j, 'Peixe com garfo de fruta. Por que não?'), toque(papel, 48, 139, jm, 'Se perguntarem, sempre foi assim.'), toque('', 146, 139, je, 'Na minha terra, isso é amizade.')); return toques; }
  objeto(q, 104, 60, 20, 28, (o) => { o.ret(0, 0, 20, 28, 19); o.ret(2, 2, 16, 24, 6); }); garfo(q, 114, 68, 16);
  toques.push(toque('eu', 96, 139, j, '(O terceiro. De fora para dentro.)'), toque('', 146, 139, je, 'Obrigado. Você salvou o peixe.'), toque(papel, 48, 139, jm, '(De quem será que puxou isso?)'), { x: 102, y: 58, w: 24, h: 32, fala: 'O garfo que ele mandou, com dedicatória.' });
  return toques;
};
/** O filho do jardineiro volta ao portão: falta um no time. */
export const golDoMuro: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = []; const am = filho(e); const p = balanco(t, 1);
  if (e.quando === 'antes') {
    ceu(q, 104, t, false); q.ret(0, 104, 200, 56, 5); q.ret(0, 104, 200, 2, 3);
    for (const x of [18, 150]) objeto(q, x, 52, 20, 94, (o) => { o.ret(0, 0, 20, 94, 20); o.ret(0, 0, 20, 6, 19); o.ret(4, 14, 12, 70, 9); });
    for (let x = 42; x < 150; x += 9) { q.ret(x, 62, 2, 82, 1); q.ret(x, 58, 2, 4, 19); } q.ret(38, 72, 112, 2, 1); q.ret(38, 128, 112, 2, 1); q.elipse(95, 88, 9, 9, 0); q.elipse(95, 88, 8, 8, 19); q.ret(90, 84, 10, 7, 16); for (const x of [90, 94, 98]) q.ret(x, 81, 2, 3, 16);
    const jg = gente(q, { ...alguem('guarda do portao', 41, false, 'policia') }, { bracos: [[-14, 10], [24, -40]], rosto: { vira: -2, olha: 1, expr: 'serio', fala: t % 10 < 4 } }, 152, 152); const [gx, gy] = [jg.cabeca[0], jg.cabeca[1]]; q.ret(gx - 10, gy - 22, 20, 12, 0); q.ret(gx - 9, gy - 21, 18, 10, 1); q.ret(gx - 9, gy - 13, 18, 2, 19);
    const ja = gente(q, am, { bracos: [[-50, 60], [60, 130]], rosto: { vira: 2, olha: -1, expr: 'riso', fala: t % 10 > 5 } }, 108, 153); bola(q, ja.maos[0][0] - 1, ja.maos[0][1] - 3);
    const j = gente(q, e.eu, { bracos: [[-120, -150], [30, 40]], rosto: { vira: 2, olha: 0, expr: 'riso' } }, 56, 153);
    toques.push(toque('eu', 56, 153, j, 'É comigo! O assunto é comigo!'), toque('', 108, 153, ja, 'Assunto: falta um.'), toque('', 152, 152, jg, 'Audiência só com requerimento. De chuteira, não.'));
    return toques;
  }
  if (e.escolha === 0) {
    ceu(q, 90, t, false); casinha(q, 6, 92, 40, 19, 18, 16, false, 30); casinha(q, 120, 92, 44, 23, 22, 15, false, 34); q.ret(0, 90, 200, 70, 11); for (let i = 0; i < 40; i++) q.ret((i * 41) % 200, 94 + ((i * 29) % 62), 4, 1, i % 2 ? 12 : 10); q.elipse(98, 150, 34, 7, 12); q.elipse(98, 149, 28, 5, 13);
    objeto(q, 158, 92, 30, 40, (o) => { o.ret(0, 0, 30, 3, 6); o.ret(0, 0, 3, 40, 6); o.ret(27, 0, 3, 40, 6); }); objeto(q, 66, 60, 40, 18, (o) => { o.ret(0, 0, 40, 18, 21); escrever(o, 5, 4, '4 X 1', 6, 1); });
    const jz = gente(q, alguem('zagueiro da rua', e.eu.idade + 1, false, 'listrada'), { lado: -1, tronco: -20, pernas: [[-70, 0], [20, 10]], bracos: [[-80, -90], [60, 80]], rosto: { vira: -2, expr: 'foco' } }, 136, 150);
    const j = gente(q, e.eu, { lado: 1, tronco: 14, pernas: [[34 * p, 10], [-34 * p, 20]], bracos: [[-70, -90], [70, 90]], rosto: { vira: 2, olha: 1, expr: 'riso' } }, 92, 149); for (const [a, b] of [[-5, 16], [3, 20], [-2, 24], [5, 28], [-7, 2]] as const) q.ret(j.cabeca[0] + a, j.cabeca[1] + b, 3, 2, 13);
    const ja = gente(q, am, { bracos: [[-130, -150], [130, 150]], rosto: { vira: 2, expr: 'riso', fala: true } }, 42, 152); bola(q, 114, 146 - Math.abs(p) * 4);
    toques.push(toque('eu', 92, 149, j, 'Ele me deu uma canelada! Uma de VERDADE!'), toque('', 42, 152, ja, 'Aqui ninguém é alteza, não. Corre!'), toque('', 136, 150, jz, 'Desculpa, majest… desculpa nada. Bola!'));
    return toques;
  }
  jardim(q, t); const v = (t * 3) % 60; const volta = v > 32;
  objeto(q, 148, 66, 34, 84, (o) => { o.ret(4, 62, 26, 22, 5); o.ret(0, 80, 34, 4, 3); o.ret(10, 24, 15, 38, 4); o.elipse(17, 14, 8, 9, 4); o.ret(8, 2, 19, 5, 4); for (const k of [8, 15, 22]) o.ret(k, 0, 3, 3, 4); o.ret(3, 26, 8, 5, 4); o.ret(24, 20, 8, 5, 4); o.ret(13, 13, 2, 2, 2); o.ret(19, 13, 2, 2, 2); o.ret(13, 19, 9, 2, 3); o.ret(10, 26, 3, 36, 3); }); mochila(q, 118, 132, 26);
  const j = gente(q, e.eu, { bracos: [[-100, -40], [100, 40]], maosNoRosto: true, rosto: { vira: 2, olha: -1, expr: 'susto' } }, 68, 153);
  const ja = gente(q, am, { lado: 1, pernas: [[-24, 0], [v < 14 ? 76 : 20, 10]], bracos: [[-80, -100], [70, 60]], rosto: { vira: 2, olha: 0, expr: volta ? 'susto' : 'foco' } }, 36, 152);
  bola(q, volta ? 150 - (v - 32) * 2 : 48 + Math.round(v * 3.1), volta ? 96 + (v - 32) : 146 - Math.round(v * 1.6)); if (volta && v < 44) balao(q, 122, 74, 'DEFENDEU!', 16, 1);
  toques.push(toque('eu', 68, 153, j, 'Bisavô! Não era para pegar!'), toque('', 36, 152, ja, 'Seu bisavô é bom, hein.'), { x: 146, y: 64, w: 38, h: 86, fala: 'Aqui jaz o ângulo esquerdo.' });
  return toques;
};
/** O motorista de quepe na porta da escola. */
export const carroNaPorta: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = []; const eu = escolar(e.eu, e); const mot = motorista();
  if (e.quando === 'antes') {
    patio(q, e); q.ret(0, 140, 200, 20, 2); q.ret(0, 138, 200, 3, 5); carrao(q, 64, 122, t, e, { dentro: (o) => gente(o, eu, { bracos: [[-60, 150], [60, -150]], rosto: { vira: -2, olha: 1, expr: 'vergonha' } }, 99, 148, false, 0) });
    for (const [x, n] of [[30, 1], [50, 2]] as const) { const jj = gente(q, colega(e, n), { bracos: [[-20, 20], [20, -20]], rosto: { vira: 2, olha: 0, expr: 'susto', fala: n === 1 && t % 20 < 10 } }, x, 138 + n * 7); toques.push(toque('', x, 138 + n * 7, jj, n === 1 ? 'É casamento de quem?' : 'Tem frigobar?')); } bola(q, 44, 152);
    const jm = gente(q, mot, { lado: -1, tronco: -18, bracos: [[-60, -84], [30, -60]], rosto: { vira: -2, olha: 1, expr: 'sorriso' } }, 168, 151); quepe(q, jm.cabeca[0], jm.cabeca[1] - 9);
    if (t % 30 < 16) balao(q, 50, 84, 'OOOH!', 16, 1);
    toques.push({ x: 84, y: 98, w: 30, h: 26, quem: 'eu', fala: '(Chão, pode abrir. Agora.)' }, toque('', 168, 151, jm, 'Tenha um excelente ditado.'), { x: 64, y: 104, w: 60, h: 40, fala: 'Tem frigobar. Com suco de caixinha.' });
    return toques;
  }
  if (e.escolha === 0) {
    calcadao(q, t); q.ret(0, 142, 200, 18, 2); const p = balanco(t, 2); const jm = { topo: 30 };
    carrao(q, 2, 128, t, e, { anda: true, dentro: (o) => { const a = gente(o, mot, { rosto: { vira: 2, olha: 0, expr: 'serio' } }, 66, 151, false, 0); quepe(o, a.cabeca[0], a.cabeca[1] - 9); } }); for (let i = 0; i < 3; i++) q.px(104 + ((t + i * 3) % 9), 134 + i, 20);
    const j = gente(q, eu, { lado: 1, tronco: 8, pernas: [[22 * p, 6], [-22 * p, 6]], bracos: [[-16 * p, 20], [40, 150]], rosto: { vira: 2, olha: 0, expr: t % 30 < 18 ? 'foco' : 'vergonha' } }, 142, 153); mochila(q, j.cabeca[0] - 21, j.cabeca[1] + 10); balao(q, 92, 84, '10 KM/H', 26, 1);
    toques.push(toque('eu', 142, 153, j, 'Não olha para trás. Não olha para trás.'), { ...toque('', 66, 128, jm, 'Só estou passando por aqui. Devagar.'), h: 34 });
    return toques;
  }
  if (e.escolha === 1) {
    patio(q, e); q.ret(0, 138, 200, 22, 2); const pula = (i: number): number => (Math.floor(t / 2 + i) % 3 === 0 ? 2 : 0);
    [[56, 3], [78, 4], [100, 5], [122, 6]].forEach(([x, n], i) => { let jj = { topo: 50 }; ate(q, 120, (o) => { jj = gente(o, colega(e, n!), { bracos: i % 2 ? [[-140, -160], [140, 160]] : [[-30, 20], [130, 150]], rosto: { vira: i % 2 ? 1 : -1, expr: 'riso', fala: (t + i * 2) % 6 < 3 } }, x!, 118 - pula(i), false, 0); }); toques.push(toque('', x!, 118, jj, ['Vai mais para lá!', 'Tem gente no meu colo!', 'Sou o sétimo ou o oitavo?', 'Liga o som!'][i]!)); });
    carrao(q, 38, 120, t, e, { anda: true, dentro: (o) => { gente(o, colega(e, 7), { rosto: { vira: -2, expr: 'riso' } }, 71, 143, false, 0); const a = gente(o, eu, { rosto: { vira: 1, expr: 'riso' } }, 101, 143, false, 0); toques.push({ x: 88, y: 102, w: 28, h: 20, quem: 'eu', fala: 'Cabe mais um! Cabe sempre mais um!' }); void a; } });
    const jm = gente(q, mot, { bracos: [[-30, 30], [60, 130 + balanco(t, 2) * 10]], rosto: { vira: -2, olha: 0, expr: 'susto' } }, 164, 154); quepe(q, jm.cabeca[0], jm.cabeca[1] - 9); balao(q, 150, 84, `${1 + (Math.floor(t / 3) % 9)}…`, 16, 1); tenis(q, 20, 148);
    toques.push(toque('', 164, 154, jm, 'Sete… oito… De quem é esse tênis?'), { x: 16, y: 144, w: 20, h: 14, fala: '(Um pé só. O esquerdo.)' });
    return toques;
  }
  patio(q, e); q.ret(0, 140, 200, 20, 2); q.ret(0, 138, 200, 3, 5); carrao(q, 96, 120, t, e, { porta: true });
  const bate = t % 4 < 2 ? 0 : 14; for (const [x, n] of [[28, 1], [50, 2], [74, 8]] as const) { const jj = gente(q, colega(e, n), { bracos: [[-30 - bate, 70 + bate], [30 + bate, -70 - bate]], rosto: { vira: 2, olha: 0, expr: 'riso' } }, x, 136 + (n % 3) * 3); toques.push(toque('', x, 138, jj, 'Majestade! A merenda de hoje é arroz!')); }
  const jm = gente(q, mot, { lado: -1, tronco: -20, bracos: [[-60, -84], [30, -60]], rosto: { vira: -2, olha: 1, expr: 'sorriso' } }, 176, 150, false, 0); quepe(q, jm.cabeca[0], jm.cabeca[1] - 9);
  const j = gente(q, eu, { lado: -1, bracos: [[-20, -10], [20, 10]], rosto: { vira: -2, olha: 1, expr: 'vergonha' } }, 124, 155); toques.push(toque('eu', 124, 155, j, '(Não é elogio. Não é elogio.)'), toque('', 176, 150, jm, 'Até o meio-dia. Estarei aqui. Bem aqui.'));
  return toques;
};
/** O último dia do motorista. */
export const motoristaSemQuepe: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = []; const mot = { ...motorista(), idade: 68 }; calcadao(q, t); q.ret(0, 142, 200, 18, 2);
  if (e.quando === 'antes') {
    carrao(q, -2, 124, t, e); const jm = gente(q, mot, { bracos: [[-30, 40], [30, -90]], rosto: { vira: 2, olha: 1, expr: t % 30 < 18 ? 'sorriso' : 'choro' } }, 110, 153); quepe(q, 108, 140);
    const j = gente(q, e.eu, { bracos: [[-20, 20], [30, 40]], rosto: { vira: -2, olha: 0, expr: 'serio' } }, 146, 154); toques.push(toque('eu', 146, 154, j, 'Último dia? Último MESMO?'), toque('', 110, 153, jm, 'Foi nesta esquina que eu aprendi a andar devagar.'));
    return toques;
  }
  if (e.escolha === 0) {
    carrao(q, 46, 122, t, e, { anda: true, dentro: (o) => { gente(o, mot, { rosto: { vira: 2, olha: 0, expr: 'riso' } }, 110, 145, false, 0); const a = gente(o, e.eu, { rosto: { vira: t % 20 < 10 ? 2 : 0, expr: 'riso', fala: t % 6 < 3 } }, 80, 145, false, 0); quepe(o, a.cabeca[0], a.cabeca[1] - 9); } }); balao(q, 142, 78, '80 KM/H', 16, 1);
    for (let i = 0; i < 5; i++) { const k = (t * 4 + i * 11) % 44; q.ret(44 - k, 126 + i * 5, 9, 1, 6); } toques.push({ x: 64, y: 98, w: 30, h: 26, quem: 'eu', fala: 'O quepe agora é meu!' }, { x: 96, y: 98, w: 30, h: 26, fala: 'Segura! Hoje eu não estou de serviço.' });
    return toques;
  }
  carrao(q, 30, 122, t, e, { porta: true }); const f = t % 26 < 14;
  const j = gente(q, e.eu, { lado: -1, tronco: f ? -18 : -4, bracos: [[-60, -84], [30, -60]], rosto: { vira: -2, olha: 1, expr: 'sorriso' } }, 160, 153); quepe(q, j.cabeca[0], j.cabeca[1] - 9);
  const jm = gente(q, mot, { bracos: [[-40, 60], [50, 160]], maosNoRosto: true, rosto: { vira: 2, olha: 1, expr: 'choro' } }, 126, 154); toques.push(toque('eu', 160, 153, j, 'O senhor tenha um excelente ditado.'), toque('', 126, 154, jm, 'Quarenta anos abrindo… e é a primeira vez que abrem.'));
  return toques;
};
/** A greve de ônibus, e a turma no portão de quem tem carro. */
export const greveDoOnibus: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = []; const eu = escolar(e.eu, e); const mot = motorista(); const p = balanco(t, 2);
  if (e.quando === 'antes') {
    ceu(q, 100, t, false); arvore(q, 20, 126, t, 'copa', 0.6); q.ret(0, 100, 200, 60, 5); objeto(q, 120, 50, 80, 92, (o) => { o.ret(0, 0, 80, 92, 20); o.ret(0, 0, 80, 7, 19); o.ret(14, 22, 44, 70, 12); o.ret(17, 25, 18, 67, 10); o.ret(37, 25, 18, 67, 10); o.ret(31, 58, 2, 4, 19); o.ret(39, 58, 2, 4, 19); });
    [[28, 3], [52, 4], [76, 5]].forEach(([x, n], i) => { const jj = gente(q, colega(e, n!), { bracos: i === 2 ? [[-30, 40], [70, 120]] : [[-20, 20], [20, -20]], rosto: { vira: 2, olha: 0, expr: i === 1 ? 'riso' : 'serio', fala: i === 2 && t % 8 < 4 } }, x!, 146 + (i % 2) * 7); mochila(q, x! - 22, 118 + (i % 2) * 7, [26, 22, 30][i]!); if (i === 2) tenis(q, jj.maos[1][0] - 2, jj.maos[1][1] - 7); toques.push(toque('', x!, 150, jj, ['Não tem ônibus nem para a professora.', 'A prova é às oito.', 'Esse tênis é seu? É meu. Guardei o outro pé.'][i]!)); });
    const j = gente(q, { ...eu, estado: 'saudavel' }, { bracos: [[-50, 158], [30, 40]], maosNoRosto: true, rosto: { vira: -2, olha: 0, expr: 'susto' } }, 146, 153); balao(q, 84, 82, 'DIM-DOM', 26, 1); toques.push(toque('eu', 146, 153, j, 'Gente… são seis e meia.')); return toques;
  }
  if (e.escolha === 0) {
    ceu(q, 100, t, false); for (let i = 0; i < 4; i++) { const x = ((i * 62 - t * 2) % 248 + 248) % 248 - 48; casinha(q, x, 112, 46, [20, 9, 27, 31][i]!, 11, 16, false, 40); } q.ret(0, 112, 200, 48, 2); q.ret(0, 112, 200, 6, 5); for (let i = 0; i < 5; i++) q.ret(((i * 48 - t * 4) % 240 + 240) % 240 - 20, 150, 22, 2, 6);
    [[62, 3], [84, 4], [106, 5], [126, 9]].forEach(([x, n], i) => { let jj = { topo: 50 }; ate(q, 118, (o) => { jj = gente(o, colega(e, n!), { bracos: i % 2 ? [[-150, -165], [60, 130]] : [[-30, 20], [130, 150]], rosto: { vira: 2, expr: 'riso', fala: (t + i * 2) % 6 < 3 } }, x!, 116 - (Math.floor(t / 2 + i) % 3 === 0 ? 2 : 0), false, 0); }); toques.push(toque('', x!, 116, jj, ['Capital da Austrália! Alguém!', 'É Sydney? Não é Sydney!', 'Estou estudando com o pé de alguém na cara.', 'Mais rápido, moço!'][i]!)); });
    carrao(q, 44, 118, t, e, { anda: true, dentro: (o) => { gente(o, eu, { rosto: { vira: 2, expr: 'riso' } }, 78, 141, false, 0); const a = gente(o, mot, { rosto: { vira: 2, olha: 0, expr: 'foco' } }, 108, 141, false, 0); quepe(o, a.cabeca[0], a.cabeca[1] - 9); } }); toques.push({ x: 64, y: 98, w: 28, h: 22, quem: 'eu', fala: 'Nove! Conta de novo! Nove!' }, { x: 94, y: 96, w: 28, h: 24, fala: 'Quem for o esquerdo do tênis, levanta a mão.' });
    return toques;
  }
  calcadao(q, t); [[40, 3], [70, 4], [100, 5]].forEach(([x, n], i) => { const s = i % 2 ? -p : p; const jj = gente(q, colega(e, n!), { lado: 1, pernas: [[22 * s, 6], [-22 * s, 6]], bracos: [[-20 * s, 20], [20 * s, 30]], rosto: { vira: 2, olha: 0, expr: i === 1 ? 'riso' : 'sorriso', fala: (t + i * 3) % 8 < 4 } }, x!, 148 + (i % 2) * 5); mochila(q, jj.cabeca[0] - 20, jj.cabeca[1] + 10, [26, 22, 30][i]!); toques.push(toque('', x!, 150, jj, ['Minha mochila pesa mais que eu.', 'Capital da França? Essa eu sei!', 'Falta quanto? E agora?'][i]!)); });
  const j = gente(q, eu, { lado: 1, pernas: [[-24 * p, 6], [24 * p, 6]], bracos: [[-20, 20], [130, 160]], rosto: { vira: -2, olha: 0, expr: 'riso', fala: t % 8 < 4 } }, 136, 154); const [x, y] = j.maos[1]; q.ret(x, y - 20, 1, 22, 12); objeto(q, x + 1, y - 20, 27, 11, (o) => { o.ret(0, 0, 27, 11, 6); escrever(o, 3, 2, 'PROVA', 16); });
  const jm = gente(q, mot, { lado: 1, pernas: [[20 * p, 4], [-20 * p, 4]], bracos: [[-20, 20], [50, 110]], rosto: { vira: 2, olha: 1, expr: 'vergonha' } }, 16, 150); quepe(q, jm.cabeca[0], jm.cabeca[1] - 9); tenis(q, jm.maos[1][0], jm.maos[1][1] - 6);
  toques.push(toque('eu', 136, 154, j, 'Quem errar a capital paga a pipoca!'), toque('', 16, 150, jm, 'Eu só vim… devolver… o tênis.')); return toques;
};

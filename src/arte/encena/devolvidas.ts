/** O que a infância devolve: o prato da vizinha, o risco no batente, a ficha da biblioteca, os gibis, a ceia dos dois, a caixa de cartões, o segundo bolo e a janela das seis. */
import type { Aparencia } from '../gente.ts';
import { RODAPE } from '../base.ts';
import { posar } from '../corpo.ts';
import { casinha, ceu } from '../fora.ts';
import { escrever } from '../letras.ts';
import { chao, mesa, objeto, parede } from '../moveis.ts';
import type { Quadro } from '../quadro.ts';
import { balao, camaDeLado, cozinha, escolar, naCadeira, patio, quarto, relogioDeParede } from './lugares.ts';
import { adulto, alguem, balanco, cadeira, coracao, costas, entre, gente, gota, sala, toque, vai, type Cenario, type Toque } from './pecas.ts';

/** O prato da flor azul, com ou sem comida. */
const pratoAzul = (q: Quadro, x: number, y: number, cheio: boolean, t = 0): void => {
  objeto(q, x - 11, y - 8, 22, 9, (o) => { if (cheio) { o.elipse(8, 4, 5, 3, 6); o.elipse(14, 5, 4, 2, 12); o.elipse(11, 2, 3, 2, 6); o.ret(10, 1, 3, 2, 19); } o.ret(0, 5, 22, 3, 6); o.ret(3, 8, 16, 1, 4); for (const a of [3, 10, 17]) o.ret(a, 6, 2, 1, 26); });
  if (cheio) for (let i = 0; i < 2; i++) q.px(x - 4 + i * 8 + balanco(t + i * 3, 3), y - 13 - ((t + i * 6) % 10), 5);
};
const vizinhaDaFrente = (): Aparencia => alguem('a vizinha da panela', 58, true, 'florido');

/** O prato da vizinha volta: a panela que "sobrava" agora é a sua. */
export const oPratoDaVizinha: Cenario = (q, e) => {
  const { t } = e; const viz = vizinhaDaFrente();
  if (e.quando === 'antes') {
    ceu(q, 110, t, true); casinha(q, 104, 128, 78, 31, 30, 16, false, 52); q.ret(0, 126, q.w, 34, 3); q.ret(0, 126, q.w, 2, 4);
    objeto(q, 110, 88, 22, 20, (o) => { o.ret(0, 0, 22, 20, 12); o.ret(2, 2, 18, 16, 1); o.ret(10, 2, 2, 16, 12); }); objeto(q, 138, 88, 20, 38, (o) => { o.ret(0, 0, 20, 38, 11); o.ret(2, 2, 16, 36, 12); o.ret(15, 20, 2, 3, 19); });
    const j = gente(q, e.eu, { lado: 1, bracos: [[40, 86], [56, 92]], rosto: { vira: 3, olha: t % 30 < 12 ? 1 : 0, expr: 'serio' } }, 66, 152); pratoAzul(q, j.maos[1][0], j.maos[1][1], false);
    return [toque('eu', 66, 152, j, 'Todo dia ela dizia que tinha sobrado.'), { x: 108, y: 84, w: 26, h: 26, fala: '(Escuro. A essa hora tinha cheiro de alho.)' }, { x: 138, y: 88, w: 20, h: 38, fala: '(A porta está só encostada.)' }];
  }
  if (e.escolha === 2) {
    sala(q, e, 0); objeto(q, 126, 70, 40, 64, (o) => { o.ret(0, 0, 40, 64, 11); o.ret(4, 4, 32, 60, 28); o.ret(4, 44, 32, 20, 4); });
    const k = entre(t, 2, 18); const x = Math.round(vai(150, 138, k)); const jv = gente(q, viz, { lado: -1, bracos: [[-50, -88], [-58, -92]], rosto: { vira: -3, olha: 1, expr: 'riso', fala: t % 7 < 4 } }, x, 146); pratoAzul(q, jv.maos[1][0], jv.maos[1][1], true, t);
    const j = gente(q, e.eu, { lado: 1, bracos: [[-20, 20], t > 20 ? [50, 84] : [20, -20]], rosto: { vira: 3, olha: 0, expr: t > 20 ? 'sorriso' : 'vergonha' } }, 78, 152); if (t > 10) balao(q, 128, 68, 'SOBROU!', 16, 1);
    return [toque('eu', 78, 152, j, '(O prato ficou aqui. E ela trouxe outro.)'), toque('', x, 146, jv, 'Estou de pé, ué. Come que esfria.')];
  }
  parede(q, RODAPE, 'lisa', 31, 30); chao(q, RODAPE, 'tabua', 10, 11); objeto(q, 30, 62, 26, 22, (o) => { o.ret(0, 0, 26, 22, 12); o.ret(2, 2, 22, 18, 20); o.elipse(13, 11, 5, 5, 27); o.elipse(13, 11, 2, 2, 19); });
  objeto(q, 140, 96, 34, 50, (o) => { o.ret(0, 0, 34, 50, 11); o.ret(3, 3, 28, 30, 12); o.ret(0, 0, 34, 2, 10); }); const jv = gente(q, { ...viz, roupa: 'listrada', tinta: [28, 27] }, { bracos: e.escolha === 1 ? [[-84, -80], [30, -60]] : [[-60, -76], [30, -60]], rosto: { vira: -3, olha: 1, expr: e.escolha === 1 ? 'sorriso' : t % 24 < 12 ? 'riso' : 'sorriso', fala: t % 8 < 4 } }, 124, 146, false, 0);
  objeto(q, 100, 130, 72, 24, (o) => { o.ret(0, 0, 72, 20, 16); o.ret(0, 0, 72, 5, 6); for (let i = 5; i < 70; i += 11) { o.ret(i, 9, 4, 4, 19); o.ret(i + 5, 14, 3, 3, 15); } o.ret(0, 20, 72, 4, 12); });
  const j = gente(q, e.eu, { lado: 1, bracos: [[46, 80], [64, 88]], rosto: { vira: 3, olha: 0, expr: e.escolha === 1 ? 'serio' : 'sorriso', fala: e.escolha === 0 && t % 8 > 4 } }, 66, 152);
  pratoAzul(q, Math.round((j.maos[1][0] + jv.maos[0][0]) / 2), j.maos[1][1] + 1, e.escolha === 0, t); if (e.escolha === 0) coracao(q, 92, 84 - (t % 14), 16);
  return [toque('eu', 66, 152, j, e.escolha === 0 ? 'Sobrou.' : 'Está lavado. Duas vezes.'), toque('', 124, 146, jv, e.escolha === 0 ? '(Ri e tosse. Tosse e ri.)' : 'Prato que volta vazio dá azar. Fica.')];
};

/** O batente com um risco para cada ano. Devolve a altura do risco novo. */
const batente = (q: Quadro, x: number, n: number, alto: number): void => {
  objeto(q, x, 52, 50, 82, (o) => { o.ret(0, 0, 50, 82, 10); o.ret(8, 7, 34, 75, 28); o.ret(8, 58, 34, 24, 4); o.ret(0, 0, 50, 2, 9); });
  for (let i = 0; i < n; i++) { q.ret(x + 1, alto + 6 + i * 6, 6, 1, 1); q.px(x + 3, alto + 4 + i * 6, 26); }
};
export const oRiscoNoBatente: Cenario = (q, e) => {
  const { t } = e; const { papel, ap } = adulto(e); sala(q, e, 0); const depois = e.quando === 'depois'; const px = 92; const sobe = depois && e.escolha === 1;
  const livro = (x: number, y: number): void => objeto(q, x - 11, y - 5, 22, 5, (o) => { o.ret(0, 0, 22, 5, 16); o.ret(1, 2, 20, 2, 6); });
  if (sobe) {
    batente(q, px, 4, 92); objeto(q, 66, 134, 24, 20, (o) => { o.ret(0, 0, 24, 4, 10); o.ret(2, 4, 3, 16, 12); o.ret(19, 4, 3, 16, 12); });
    const ja = gente(q, ap, { lado: 1, bracos: [[-8, 0], [8, 0]], rosto: { vira: -2, olha: -1, expr: 'riso' } }, 112, 150); const alto = 150 - ja.topo; livro(112, alto + 1);
    const j = gente(q, e.eu, { lado: 1, bracos: [[-20, 20], [112, 104]], rosto: { vira: 3, olha: 0, expr: 'foco' } }, 78, 134, false, 0); q.linha(j.maos[1][0], j.maos[1][1], j.maos[1][0] + 7, j.maos[1][1] - 2, 19); if (t > 12) q.ret(px + 1, alto + 1, 6, 2, 16);
    return [toque('eu', 78, 134, j, 'Calcanhar no chão. Regra é regra.'), toque(papel, 112, 150, ja, 'E eu já parei de crescer, viu?'), { x: px, y: alto - 4, w: 10, h: 10, fala: 'O risco a passar.' }];
  }
  const ponta = !depois && t % 30 > 14 ? 4 : depois && t < 14 ? 5 : 0; batente(q, px, 4, 100);
  const j = gente(q, e.eu, { bracos: [[-8, 0], [8, 0]], pernas: [[-2, 0], [2, 0]], rosto: { vira: 0, olha: -1, expr: ponta ? 'foco' : depois ? 'vergonha' : 'serio' } }, 112, 151 - ponta); const alto = 151 - ponta - j.topo; livro(112, alto + 1); if (ponta) { q.ret(106, 150, 3, 1, 6); q.ret(114, 150, 3, 1, 6); }
  const ja = gente(q, ap, { lado: -1, bracos: [[-96, -104], [20, 30]], rosto: { vira: -3, olha: depois && t < 20 ? 1 : 0, expr: depois ? 'riso' : 'foco', fala: depois && t % 7 < 4 } }, 150, 150); q.linha(ja.maos[0][0], ja.maos[0][1], ja.maos[0][0] - 6, ja.maos[0][1] + 1, 19);
  if (depois && t >= 14) q.ret(px + 1, alto + 1, 6, 2, 16); if (depois && t < 24) balao(q, 150, 64, 'CALCANHAR!', 16, 1);
  return [toque('eu', 112, 150, j, ponta ? '(Ninguém viu. Ninguém viu.)' : '(Respirar fundo conta?)'), toque(papel, 150, 150, ja, depois ? 'Calcanhar no chão!' : 'Queixo reto. Não respira.'), { x: px, y: 96, w: 10, h: 36, fala: 'Cinco anos. Seis anos. Sete.' }];
};

/** A estante da escola, com mais ou menos livros. */
const prateleiras = (q: Quadro, x: number, w: number, cheias: number): void => objeto(q, x, 54, w, 76, (o) => { o.ret(0, 0, w, 76, 12); for (let k = 0; k < 4; k++) { o.ret(3, 3 + k * 18, w - 6, 15, 1); if (k < cheias) for (let i = 4; i < w - 7; i += 4) { const h = 9 + ((i * 7 + k * 5) % 5); o.ret(i, 18 + k * 18 - h, 3, h, [16, 27, 22, 19, 30, 6][(i + k * 3) % 6]!); } } });
const fichaDe = (q: Quadro, x: number, y: number, t: number): void => objeto(q, x, y, 38, 56, (o) => { o.ret(0, 0, 38, 56, 20); o.ret(0, 0, 38, 8, 16); escrever(o, 9, 2, 'FICHA', 6); for (let i = 0; i < 10; i++) { o.ret(4, 12 + i * 4, 18, 1, 26); o.ret(26, 12 + i * 4, 8, 2, i === (t >> 2) % 10 ? 16 : 3); } });
export const aFichaDaBiblioteca: Cenario = (q, e) => {
  const { t } = e; const bib = alguem('a bibliotecaria da escola', 56, true, 'gasta'); const eu = escolar(e.eu, e); const depois = e.quando === 'depois';
  if (depois && e.escolha === 0) {
    patio(q, e); const turma = [0, 1, 2].map((i) => gente(q, escolar(alguem(`turma da ficha ${i}`, e.eu.idade, i === 1, 'escolar'), e), { bracos: t % 12 < 6 === (i === 1) ? [[-20, 20], [60, 120]] : [[-20, 20], [20, -20]], rosto: { vira: -2, olha: 0, expr: i === 2 ? 'susto' : 'riso' } }, 112 + i * 25, 148 + (i % 2) * 4));
    const j = gente(q, eu, { lado: 1, bracos: [[30, 80], [60, 88]], rosto: { vira: 2, olha: 1, expr: 'serio', fala: t % 5 < 3 } }, 54, 152); objeto(q, j.maos[1][0] + 2, j.maos[1][1] - 22, 22, 28, (o) => { o.ret(0, 0, 22, 28, 20); o.ret(0, 0, 22, 4, 16); for (let i = 0; i < 5; i++) o.ret(3, 7 + i * 4, 15, 1, 26); });
    const n = Math.min(99, 12 + Math.floor(t / 3)); balao(q, 128, 68, `${n} NOMES`, 26, 1); return [toque('eu', 54, 152, j, '“…devolvido. Retirado. Devolvido. Retirado…”'), toque('', 112, 148, turma[0]!, 'Onde é que assina?'), toque('', 162, 148, turma[2]!, 'A gente TEM biblioteca?')];
  }
  if (depois && e.escolha === 1) {
    sala(q, e, 0); const n = Math.min(4, 1 + Math.floor(t / 10)); prateleiras(q, 24, 50, n); objeto(q, 92, 58, 72, 15, (o) => { o.ret(0, 0, 72, 15, 6); escrever(o, 6, 5, 'BIBLIOTECA', 26); });
    const cr = alguem('leitor da rua', 7, false, 'listrada'); const jc = gente(q, cr, { lado: -1, bracos: [[-64, -90], [20, 20]], rosto: { vira: -3, olha: 0, expr: 'vergonha' } }, 158, 151); const [bx, by] = jc.maos[0]; q.elipse(bx - 2, by, 3, 3, 10); q.px(bx - 3, by, 1); q.px(bx - 1, by + 1, 1);
    const j = gente(q, e.eu, { lado: 1, bracos: [[-20, 20], [60, 92]], rosto: { vira: 3, olha: 0, expr: 'serio', fala: t % 8 < 4 } }, 102, 152); return [toque('eu', 102, 152, j, 'Um dia de atraso. Um biscoito.'), toque('', 158, 151, jc, 'É o meu último…'), { x: 24, y: 54, w: 50, h: 76, fala: 'Doze viagens de carrinho de feira.' }];
  }
  parede(q, RODAPE, 'lisa', 20, 9); chao(q, RODAPE, 'ladrilho', 5, 4); prateleiras(q, 24, 44, depois ? 0 : 2); if (!depois) for (const [x, y] of [[34, 136], [56, 140]] as const) objeto(q, x - 11, y - 14, 24, 17, (o) => { o.ret(0, 0, 24, 17, 10); o.ret(0, 0, 24, 2, 9); o.ret(10, 2, 4, 15, 9); });
  const jb = gente(q, bib, { lado: -1, bracos: depois ? [[-60, -84], [20, 30]] : [[-70, -96], [20, 30]], rosto: { vira: -3, olha: 0, expr: depois ? 'choro' : 'serio', fala: !depois && t % 9 < 4 } }, 156, 150);
  if (!depois) { fichaDe(q, 106, 72, t); const j = gente(q, eu, { lado: 1, bracos: [[-20, 20], [34, 150]], maosNoRosto: true, rosto: { vira: 2, olha: -1, expr: 'susto' } }, 88, 152); return [toque('eu', 88, 152, j, 'Isso tudo sou eu?'), toque('', 156, 150, jb, 'Frente, verso e um papel colado.'), { x: 24, y: 54, w: 44, h: 76, fala: '(Metade já foi para a caixa.)' }]; }
  const j = gente(q, eu, { lado: 1, bracos: [[40, 84], [58, 88]], rosto: { vira: 2, olha: 1, expr: 'sorriso' } }, 92, 152); objeto(q, 102, 62, 46, 34, (o) => { o.ret(0, 0, 46, 34, 20); o.ret(0, 0, 46, 5, 16); escrever(o, 4, 9, 'DEVOLVER:', 3); escrever(o, 9, 17, 'QUANDO', 26); escrever(o, 9, 25, 'QUISER', 26); }); objeto(q, j.maos[1][0] - 2, j.maos[1][1] - 9, 9, 12, (o) => { o.ret(0, 0, 9, 12, 20); o.ret(0, 0, 9, 3, 16); });
  return [toque('eu', 92, 152, j, '(Quando quiser é nunca.)'), toque('', 156, 150, jb, 'É alergia. A poeira dos livros.')];
};

/** O boneco desenhado no canto da página, que corre quando se folheia. */
const bonequinho = (o: Quadro, x: number, y: number, t: number): void => { const k = t % 16; if (k > 12) { o.ret(x - 4, y + 7, 9, 2, 1); o.elipse(x + 6, y + 7, 2, 2, 1); return; } const p = k % 2 ? 3 : -3; o.elipse(x, y, 2, 2, 1); o.ret(x, y + 2, 1, 5, 1); o.linha(x, y + 3, x + p, y + 5, 1); o.linha(x, y + 3, x - p, y + 4, 1); o.linha(x, y + 6, x + p, y + 10, 1); o.linha(x, y + 6, x - p, y + 10, 1); };
export const osGibisDoPrimo: Cenario = (q, e) => {
  const { t } = e; const primo = alguem('o primo dos gibis', e.eu.idade + 3, false, 'moletom'); const depois = e.quando === 'depois'; quarto(q, e, false);
  const pilha = (x: number, n: number): void => { for (let i = 0; i < n; i++) objeto(q, x - 11 + (i % 2), 149 - i * 4, 22, 5, (o) => { o.ret(0, 0, 22, 5, [16, 27, 22, 19, 30][i % 5]!); o.ret(1, 2, 20, 1, 6); }); };
  if (!depois) {
    pilha(96, 7); const j = gente(q, e.eu, { bracos: [[-20, 20], [70, 100]], rosto: { vira: 2, olha: 1, expr: 'vergonha' } }, 62, 152); const jp = gente(q, primo, { lado: -1, bracos: [[-50, -70], [34, -60]], rosto: { vira: -3, olha: 1, expr: 'serio', fala: t % 9 < 4 } }, 138, 152);
    return [toque('eu', 62, 152, j, '(Os cantos. Ele vai ver os cantos.)'), toque('', 138, 152, jp, 'Era uma semana, hein. Faz ANOS.'), { x: 84, y: 120, w: 26, h: 34, fala: 'Na ordem. E desenhados.' }];
  }
  if (e.escolha === 0) {
    objeto(q, 66, 62, 66, 44, (o) => { o.ret(0, 0, 66, 44, 1); o.ret(2, 2, 30, 40, 6); o.ret(34, 2, 30, 40, 6); o.ret(5, 5, 24, 16, 27); o.ret(5, 24, 11, 15, 19); o.ret(18, 24, 11, 15, 16); o.ret(37, 5, 24, 14, 22); bonequinho(o, 47 + (t % 16 > 12 ? 2 : (t % 16) - 6), 26, t); });
    const j = gente(q, e.eu, { lado: 1, bracos: [[20, 60], [80, 130]], rosto: { vira: 2, olha: 0, expr: 'riso' } }, 62, 153); const jp = gente(q, primo, { lado: -1, bracos: [[-84, -130], [-20, -60]], rosto: { vira: -2, olha: -1, expr: t % 16 > 12 ? 'riso' : 'susto' } }, 128, 153);
    return [toque('eu', 62, 153, j, 'Espera. Agora ele cai.'), toque('', 128, 153, jp, 'De novo. Mais devagar.'), { x: 66, y: 62, w: 66, h: 44, fala: 'Frrrrrp!' }];
  }
  const jp = naCadeira(q, primo, 128, 146, { bracos: [[-40, -100], [40, 100]], rosto: { vira: 0, olha: 1, expr: t % 30 < 20 ? 'foco' : 'riso' } }, 7); objeto(q, 109, 112, 38, 26, (o) => { o.ret(0, 0, 38, 26, 6); o.ret(18, 0, 2, 26, 4); escrever(o, 2, 4, 'CAPI', 16); escrever(o, 22, 4, 'TÃO', 16); o.ret(6, 13, 6, 8, 27); o.elipse(9, 11, 2, 2, 9); o.ret(24, 12, 9, 9, 19); }); pilha(168, 5);
  const j = gente(q, e.eu, { bracos: [[-30, 150], [30, -150]], maosNoRosto: true, rosto: { vira: 3, olha: 0, expr: 'foco' } }, 68, 153); if (t > 16) balao(q, 128, 74, 'TEM O 2?', 26, 1);
  return [toque('eu', 68, 153, j, '(Ele está na página do vulcão. Não respira.)'), toque('', 128, 146, jp, 'E o vulcão era O TIO DELE?')];
};

const ave = (q: Quadro, x: number, y: number, t: number): void => { objeto(q, x - 17, y - 14, 34, 16, (o) => { o.ret(0, 13, 34, 3, 5); o.elipse(16, 8, 11, 6, 10); o.elipse(14, 6, 7, 3, 9); o.ret(26, 5, 6, 4, 10); o.ret(31, 4, 3, 6, 6); }); for (let i = 0; i < 3; i++) q.px(x - 8 + i * 8 + balanco(t + i, 3), y - 18 - ((t + i * 5) % 10), 5); };
const pinheiro = (q: Quadro, x: number, chaoY: number, t: number): void => objeto(q, x - 14, chaoY - 52, 28, 52, (o) => { o.ret(12, 44, 4, 8, 11); for (let i = 0; i < 44; i++) { const w = 2 + Math.round((i % 15) * 0.5 + i * 0.3); o.ret(14 - w, i + 2, w * 2, 1, i % 15 > 11 ? 21 : 22); } for (let i = 0; i < 9; i++) o.ret(14 - 6 + ((i * 7) % 13), 10 + i * 4, 2, 2, (t + i * 3) % 8 < 5 ? [16, 19, 27][i % 3]! : 20); o.ret(12, 0, 4, 4, 19); });
/** A ceia dos dois na mesma mesa: a mãe de um lado, o pai do outro, e o peru sem lado. */
export const aCeiaDosDois: Cenario = (q, e) => {
  const { t } = e; const mae = e.quem('mae') ?? alguem('mae do natal', 42, true, 'florido'); const pai = e.quem('pai') ?? alguem('pai do natal', 44, false, 'camiseta');
  if (e.quando === 'depois' && e.escolha === 1) {
    cozinha(q, e, false); const jm = gente(q, mae, { lado: 1, bracos: [[50 + balanco(t, 2) * 10, 88], [66, 92]], rosto: { vira: t % 30 < 16 ? 2 : 3, olha: 1, expr: t % 30 < 16 ? 'serio' : 'sorriso' } }, 116, 150); const [mx, my] = jm.maos[1]; q.elipse(mx + 3, my - 1, 6, 6, 6); q.elipse(mx + 3, my - 1, 3, 3, 5);
    const jp = gente(q, pai, { lado: -1, bracos: [[-60, -88], [-50 + balanco(t, 2) * 10, -96]], rosto: { vira: -2, olha: 1, expr: t % 30 > 16 ? 'sorriso' : 'serio' } }, 158, 150); const [px, py] = jp.maos[0]; objeto(q, px - 5, py - 5, 11, 14, (o) => { o.ret(0, 0, 11, 14, 6); o.ret(0, 3, 11, 2, 16); });
    objeto(q, 22, 70, 46, 84, (o) => { o.ret(0, 0, 46, 84, 11); o.ret(5, 5, 36, 79, 20); }); const j = gente(q, e.eu, { lado: 1, bracos: [[-20, 20], [60, 150]], rosto: { vira: 3, olha: 0, expr: 'sorriso' } }, 48, 153); return [toque('eu', 48, 153, j, '(Nenhum prato quebrado. Ainda.)'), toque('mae', 116, 150, jm, 'Esse você já secou.'), toque('pai', 158, 150, jp, 'Esse você lavou duas vezes.')];
  }
  const depois = e.quando === 'depois'; sala(q, e, 0); relogioDeParede(q, 100, 68, depois ? 0 : 660); pinheiro(q, 180, 128, t); cadeira(q, 42, 150); cadeira(q, 158, 150, true); const passa = depois ? Math.round(Math.sin(t / 7) * 26) : 0;
  const jm = naCadeira(q, mae, 46, 146, { bracos: [[-20, 60], [40, 80]], rosto: depois ? { vira: 2, olha: 0, expr: 'riso' } : { vira: t % 40 < 24 ? -2 : 1, olha: 1, expr: 'serio' } }); const jp = naCadeira(q, pai, 154, 146, { bracos: [[-40, -80], [20, -60]], rosto: depois ? { vira: -2, olha: 0, expr: 'riso' } : { vira: t % 40 < 24 ? 2 : -1, olha: 1, expr: 'serio' } });
  const j = naCadeira(q, e.eu, 100, 144, { bracos: depois ? [[-60, passa < 0 ? -100 : -70], [60, passa > 0 ? 100 : 70]] : [[-20, 30], [20, -30]], rosto: { vira: depois ? (passa < 0 ? -2 : 2) : t % 24 < 12 ? -3 : 3, olha: 0, expr: depois ? 'sorriso' : 'susto' } });
  objeto(q, 30, 130, 140, 24, (o) => { o.ret(0, 0, 140, 12, 16); o.ret(0, 0, 140, 3, 6); for (let i = 4; i < 138; i += 12) o.ret(i, 7, 4, 2, 19); o.ret(6, 12, 4, 12, 12); o.ret(130, 12, 4, 12, 12); }); ave(q, 100, 130, t); if (depois) objeto(q, 94 + passa * 1.3 + (passa < 0 ? -18 : 18) | 0, 121, 14, 9, (o) => { o.ret(0, 4, 14, 5, 27); o.elipse(7, 4, 6, 3, 6); });
  return [toque('eu', 100, 144, j, depois ? 'O arroz chegou ao outro lado. Sem feridos.' : '(Ninguém combinou o que fazer com as mãos.)'), toque('mae', 46, 146, jm, depois ? 'O pescoço é MEU.' : 'O peru está bom. Seco, mas bom.'), toque('pai', 154, 146, jp, depois ? 'Tanta briga, e era pelo pescoço.' : 'Eu não disse que estava seco.')];
};

const cartao = (q: Quadro, x: number, y: number, n: string, c: number): void => objeto(q, x - 8, y - 10, 17, 21, (o) => { o.ret(0, 0, 17, 21, 6); o.ret(1, 1, 15, 12, c); escrever(o, n.length > 1 ? 5 : 7, 5, n, 6); for (const k of [15, 17]) o.ret(3, k, 11, 1, 3); });
/** A caixa de sapato com um cartão para cada aniversário em que o pai não veio. */
export const aCaixaDeCartoes: Cenario = (q, e) => {
  const { t } = e; const caixa = (x: number, y: number, aberta: boolean): void => { objeto(q, x - 18, y - 16, 36, 17, (o) => { o.ret(0, 0, 36, 17, 11); o.ret(0, 0, 36, 3, 9); escrever(o, 8, 7, 'PAI', 6); }); if (!aberta) objeto(q, x - 20, y - 20, 40, 6, (o) => { o.ret(0, 0, 40, 6, 10); o.ret(0, 0, 40, 2, 9); }); };
  const cores = [16, 27, 22, 30, 18, 29, 31, 26];
  if (e.quando === 'antes') {
    quarto(q, e, false); const j = posar(q, e.eu, { quadril: 5, pernasNaFrente: true, pernas: [[-66, 32], [66, -32]], bracos: [[-20, 30], [70, 60]], rosto: { vira: 2, olha: 1, expr: 'susto' } }, 72, 153); for (let i = 0; i < 5; i++) cartao(q, 98 + i * 8, 130 - (i === (t >> 3) % 5 ? 4 : 0), `${i + 1}`, cores[i]!); caixa(116, 152, true);
    return [toque('eu', 72, 153, j, 'Um por ano. Nenhum com selo.'), { x: 92, y: 116, w: 48, h: 38, fala: '“Feliz aniversário.” “Feliz aniversário.” “Feliz…”' }];
  }
  if (e.escolha === 0) {
    quarto(q, e, true); for (let i = 0; i < 8; i++) { const k = Math.min(7, Math.floor(t / 5)); if (i <= k) cartao(q, 32 + i * 19, 142 + (i % 2) * 6, `${i + 1}`, cores[i]!); }
    const j = posar(q, e.eu, { quadril: 20, pernasNaFrente: true, pernas: [[-20, 0], [20, 0]], bracos: [[-40, 60], [64, 96]], rosto: { vira: 2, olha: 1, expr: t > 40 ? 'choro' : 'serio' } }, 84, 134); camaDeLado(q, 40, 124, 78, 26); const [x, y] = j.maos[1]; cartao(q, x + 4, y - 5, `${Math.min(8, 1 + Math.floor(t / 5))}`, cores[Math.min(7, Math.floor(t / 5))]!); if (t > 40) gota(q, j.cabeca[0] + 8, j.cabeca[1] + 1, t);
    return [toque('eu', 84, 134, j, 'No de sete ele escreveu oito. Passou perto.'), { x: 24, y: 130, w: 150, h: 26, fala: '(Todos os anos, no chão do quarto.)' }];
  }
  if (e.escolha === 1) {
    const pai = e.quem('pai') ?? alguem('pai que voltou', e.eu.idade + 27, false, 'polo'); parede(q, RODAPE, 'listra', 11, 12); q.ret(100, 0, 100, RODAPE, 26); chao(q, RODAPE, 'tabua', 11, 12); q.ret(99, 0, 3, 160, 0);
    const fone = (m: readonly [number, number], lado: number): void => { q.ret(m[0] - 2 + lado, m[1] - 8, 5, 10, 1); q.ret(m[0] - 1 + lado, m[1] - 7, 3, 6, 28); };
    const j = gente(q, e.eu, { bracos: [[-20, 20], [50, 168]], rosto: { vira: 2, olha: 1, expr: 'serio' } }, 52, 152); fone(j.maos[1], -1); const jp = gente(q, pai, { bracos: [[-50, -168], [34, 60]], rosto: { vira: -2, olha: 1, expr: t % 40 < 24 ? 'choro' : 'sorriso' } }, 150, 152); fone(jp.maos[0], 1); const [cx, cy] = jp.maos[1]; cartao(q, cx, cy, '?', 16); if (t % 20 < 12) { balao(q, 52, 66, '...', 3, 1); balao(q, 150, 66, '...', 3, 1); }
    return [toque('eu', 52, 152, j, '(Ele respira alto no telefone. Eu também.)'), toque('pai', 150, 152, jp, '“Parabéns atrasado.” É. Parabéns.')];
  }
  quarto(q, e, false); objeto(q, 104, 72, 48, 80, (o) => { o.ret(0, 0, 48, 80, 11); o.ret(3, 4, 20, 72, 10); o.ret(25, 4, 20, 72, 10); o.ret(19, 38, 2, 6, 19); o.ret(27, 38, 2, 6, 19); }); caixa(128, 72, false); const k = entre(t, 2, 16);
  const j = gente(q, e.eu, { lado: 1, bracos: k < 1 ? [[104, 120], [112, 128]] : [[-20, 20], [20, -20]], rosto: { vira: 2, olha: -1, expr: 'serio' } }, Math.round(vai(92, 72, k)), 153); return [toque('eu', Math.round(vai(92, 72, k)), 153, j, 'Eu contei sem abrir. Não falta nenhum.'), { x: 108, y: 50, w: 42, h: 24, quem: 'pai', fala: '(A caixa não vai a lugar nenhum.)' }];
};

const bolo = (q: Quadro, x: number, y: number, fatias = 0): void => objeto(q, x - 12, y - 14, 25, 15, (o) => { for (let i = 0; i < 22 - fatias * 7; i++) { const d = Math.round(i * 0.2); o.ret(1 + i, 1 + d, 1, 12 - d, i % 2 ? 10 : 13); o.ret(1 + i, 1 + d, 1, 3, 31); } o.ret(0, 12, 25, 3, 5); });
/** O segundo domingo: o pai trouxe um bolo torto e espera que alguém diga onde é o lugar dele. */
export const oSegundoBolo: Cenario = (q, e) => {
  const { t } = e; const pai = e.quem('pai') ?? alguem('pai que voltou', e.eu.idade + 27, false, 'polo');
  if (e.quando === 'antes') {
    sala(q, e, 0); objeto(q, 124, 66, 44, 68, (o) => { o.ret(0, 0, 44, 68, 11); o.ret(4, 4, 36, 64, 28); o.ret(4, 48, 36, 20, 4); }); mesa(q, 34, 150, 50, 'nada'); const jp = gente(q, pai, { lado: -1, bracos: [[-54, -84], [-60, -88]], rosto: { vira: t % 30 < 14 ? -3 : -1, olha: 1, expr: 'vergonha' } }, 146, 146); bolo(q, jp.maos[1][0] - 4, jp.maos[1][1]);
    const j = gente(q, e.eu, { lado: 1, bracos: [[-20, 20], [20, -20]], rosto: { vira: 3, olha: 0, expr: 'serio' } }, 98, 152); return [toque('pai', 146, 146, jp, '(Ele nunca sabe onde pôr os pés.)'), toque('eu', 98, 152, j, 'Esse foi você que fez. Dá para ver.')];
  }
  if (e.escolha === 0) {
    sala(q, e, 82); const solta = t > 24; cadeira(q, 138, 150, true); const jp = naCadeira(q, pai, solta ? 134 : 130, 146, { tronco: solta ? 4 : -8, bracos: solta ? [[-30, 60], [40, 60]] : [[-20, -30], [20, 30]], rosto: { vira: -2, olha: 0, expr: solta ? 'riso' : 'vergonha' } }); const j = naCadeira(q, e.eu, 82, 146, { bracos: [[-30, 50], solta ? [40, 140] : [84, 90]], rosto: { vira: 2, olha: 0, expr: solta ? 'riso' : 'sorriso' } }); mesa(q, 78, 152, 54, 'nada'); bolo(q, 106, 132, solta ? 2 : 0);
    return [toque('eu', 82, 146, j, solta ? 'Encosta. A cadeira não morde.' : 'Ali. Do meu lado.'), toque('pai', 134, 146, jp, solta ? 'Está solado, não está?' : '(Senta na beirada, como visita.)')];
  }
  ceu(q, 100, t, false, 'tarde'); for (const [x, c, d] of [[8, 20, 9], [70, 31, 30], [140, 23, 22]] as const) casinha(q, x, 122, 50, c, d, 16, false, 36); q.ret(0, 120, q.w, 20, 4); q.ret(0, 120, q.w, 2, 5); q.ret(0, 140, q.w, 20, 2); q.ret(0, 140, q.w, 2, 5);
  const fala = t % 30 < 18; const j = naCadeira(q, e.eu, 74, 148, { bracos: [[-30, 50], [40, 150]], rosto: { vira: 2, olha: 0, expr: 'serio', fala: t % 6 < 2 } }, 9); const jp = naCadeira(q, pai, 126, 148, { bracos: [[-30, -60], fala ? [60, 120] : [20, -40]], rosto: { vira: -1, olha: 1, expr: fala ? 'serio' : 'vergonha', fala: fala && t % 6 < 3 } }, 11); bolo(q, 100, 142, 1);
  return [toque('eu', 74, 148, j, 'E no meu aniversário de seis?'), toque('pai', 126, 148, jp, 'Numa pensão. Com o telefone na mão.')];
};

/** A janela das seis, do outro lado: agora quem entra de tênis na mão é quem um dia viu você entrar. */
export const aJanelaDasSeis: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = []; const ir = e.ator ?? 'irmao'; const ap = e.quem(ir) ?? e.quem('irmao') ?? alguem('irmao que viu', 13, false, 'listrada'); const tenis = (x: number, y: number): void => { q.ret(x, y, 9, 4, 27); q.ret(x, y + 3, 11, 2, 6); q.ret(x, y - 2, 4, 2, 27); };
  if (e.quando === 'antes') {
    quarto(q, e, true); q.ret(126, 54, 46, 46, 0); q.ret(128, 56, 42, 42, 18); q.ret(128, 56, 42, 14, 30); q.ret(128, 70, 42, 10, 17); q.elipse(150, 92, 8, 8, 19); q.ret(128, 92, 42, 6, 25); q.ret(122, 98, 54, 5, 11);
    const ji = gente(q, ap, { lado: -1, tronco: -30, quadril: 46, pernas: [[-60, 20], [80, 100]], bracos: [[-70, -40], [-40, -60]], rosto: { vira: -3, olha: 0, expr: 'susto' } }, 146, 152, false, 0); tenis(ji.maos[0][0] - 9, ji.maos[0][1] + 2); gota(q, ji.cabeca[0] - 11, ji.cabeca[1] - 8, t);
    objeto(q, 30, 130, 66, 22, (o) => { o.ret(0, 0, 66, 8, 6); o.ret(0, 7, 66, 10, 22); o.ret(3, 17, 4, 5, 12); o.ret(59, 17, 4, 5, 12); }); const j = naCadeira(q, e.eu, 64, 142, { bracos: [[-50, 80], [50, -80]], rosto: { vira: 2, olha: 0, expr: 'sorriso' } }, 12);
    return [toque('eu', 64, 142, j, 'A planta estava com sede?'), toque(ir, 146, 134, ji, 'Eu… fui… Ah, você sabe aonde eu fui.')];
  }
  if (e.escolha === 0) {
    cozinha(q, e, false); costas(q, ap, 142, 150, [[-25, 150], [25, -150]]); for (let i = 0; i < 6; i++) q.elipse(128 + ((i * 9 + t) % 28), 96 - ((t + i * 6) % 20), 2, 2, i % 2 ? 6 : 28); for (let i = 0; i < 5; i++) objeto(q, 160, 94 - i * 4, 18, 5, (o) => { o.ret(0, 0, 18, 5, i % 2 ? 6 : 28); });
    cadeira(q, 70, 152); const j = naCadeira(q, e.eu, 74, 148, { bracos: [[-50, -165], [50, 165]], rosto: { vira: 1, olha: 0, expr: 'sorriso' } }); toques.push(toque('eu', 74, 148, j, '(Não disse nada. É assim que se faz.)'), { x: 124, y: 106, w: 36, h: 46, quem: ir, fala: 'Falta muito? Só me diz se falta muito.' }); return toques;
  }
  quarto(q, e, e.escolha === 1);
  if (e.escolha === 1) {
    const p = entre(t % 48, 4, 30); const x = Math.round(vai(150, 104, p)); const range = t % 48 > 30; for (const k of [0, 1, 2, 3]) q.ret(84 + k * 24, 152, 20, 3, k === 1 ? (range ? 16 : 19) : 12);
    const ji = gente(q, ap, { lado: -1, pernas: [[30, -60], [-4, 0]], bracos: [[-100, -60], [100, 60]], rosto: { vira: -2, olha: 1, expr: range ? 'susto' : 'foco' } }, x, 152); if (range) balao(q, x, 74, 'NHEEEC', 16, 1); const j = gente(q, e.eu, { lado: 1, bracos: [[-20, 20], [70, 60]], rosto: { vira: 3, olha: 1, expr: range ? 'riso' : 'foco' } }, 56, 152);
    return [toque('eu', 56, 152, j, range ? 'Ah. Tem o quarto taco.' : 'O terceiro, da direita. Pula.'), toque(ir, x, 152, ji, 'Você NUNCA falou do quarto.'), { x: 84, y: 148, w: 92, h: 10, fala: 'Nheec.' }];
  }
  const j = posar(q, e.eu, { quadril: 5, pernasNaFrente: true, pernas: [[-66, 32], [66, -32]], bracos: [[-20, 30], [44, 150]], rosto: { vira: 2, olha: 1, expr: 'riso' } }, 70, 154); const ji = posar(q, ap, { quadril: 5, pernasNaFrente: true, pernas: [[-66, 32], [66, -32]], bracos: [[-44, -150], [20, -30]], rosto: { vira: -2, olha: 1, expr: t % 30 < 16 ? 'riso' : 'serio', fala: t % 7 < 3 } }, 122, 154); bolo(q, 97, 154, 1); tenis(146, 150);
  return [toque('eu', 70, 154, j, 'Onze horas? O som acabou às ONZE?'), toque(ir, 122, 154, ji, 'E tinha um menino chorando no banheiro. Era eu. Brincadeira. Era o dono.')];
};

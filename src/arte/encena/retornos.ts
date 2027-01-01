import { arvore, ceu } from '../fora.ts';
import { escrever } from '../letras.ts';
import { geladeira, objeto, parede, chao as piso, fumaca } from '../moveis.ts';
import { posar } from '../corpo.ts';
import { RODAPE } from '../base.ts';
import { Quadro, sorte } from '../quadro.ts';
import type { Aparencia } from '../gente.ts';
import { aFoto, aLista, aMarcaDoCarrinho, oCarrinho, oChinelo, oDesenho } from './lembrancas.ts';
import { noChao, rua, tabua, vento } from './ladeira.ts';
import { corredor } from './mercado.ts';
import { frente, pegadas } from './portao.ts';
import { mao } from './voltas.ts';
import { adulto, alguem, balanco, caramelo, coracao, entre, gente, gota, sala, toque, vai, type Cenario, type Encenada, type Toque } from './pecas.ts';

/** O desenho da parede, ampliado sem borrar: cada ponto vira um quadrado de `k`. */
function ampliar(q: Quadro, x: number, y: number, w: number, h: number, k: number, desenho: (o: Quadro) => void): void {
  const o = new Quadro(w, h);
  desenho(o);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const c = o.ler(i, j); if (c !== 255) q.ret(x + i * k, y + j * k, k, k, c); }
}
const SENTA = { pernasNaFrente: true, quadril: 5, pernas: [[-66, 32], [66, -32]] as [[number, number], [number, number]] };
const AGACHA = { lado: 1 as const, tronco: 18, quadril: 7, pernas: [[95, -35], [70, -30]] as [[number, number], [number, number]], pernasNaFrente: true };

/** A cama vista do pé: a cabeceira, o travesseiro, quem está nela e a colcha por cima. */
function naCama(q: Quadro, x: number, quem: () => void, cor = 30): void {
  objeto(q, x - 27, 92, 54, 30, (o) => { o.ret(0, 0, 54, 30, 12); o.ret(2, 2, 50, 26, 11); o.ret(0, 0, 54, 2, 10); });
  objeto(q, x - 18, 100, 36, 14, (o) => { o.ret(0, 0, 36, 14, 6); o.ret(0, 11, 36, 3, 5); });
  quem();
  objeto(q, x - 29, 124, 58, 30, (o) => {
    o.ret(0, 0, 58, 26, cor); o.ret(0, 0, 58, 5, 6); o.ret(0, 5, 58, 1, 4);
    for (let j = 9; j < 26; j += 7) for (let i = (j % 2) * 4 + 3; i < 56; i += 9) { o.ret(i, j, 3, 3, 31); o.px(i + 1, j + 1, 19); }
    o.ret(0, 26, 58, 4, 12);
  });
}
/** A febre: o pano molhado na testa e o calor subindo. */
function febre(q: Quadro, [x, y]: readonly [number, number], t: number): void {
  objeto(q, x - 7, y - 7, 14, 5, (o) => { o.ret(0, 0, 14, 5, 28); o.ret(0, 3, 14, 2, 27); });
  for (const d of [-16, 16]) for (let k = 0; k < 9; k++) q.ret(x + d + Math.round(Math.sin((k + t) / 2) * 1.5), y + 3 - k - ((t >> 1) % 4), 2, 1, k > 6 ? 18 : 17);
}
const limao = (q: Quadro, x: number, y: number): void => { q.elipse(x, y, 3, 2, 23); q.px(x - 1, y - 1, 24); q.px(x + 3, y, 22); };

/** A mãe de febre, a geladeira com um limão, e a lista desenhada aos dois anos. */
export const listaDeNovo: Cenario = (q, e) => {
  const { t } = e;
  const { papel, ap } = adulto(e);
  const toques: Toque[] = [];
  const mae: Aparencia = { ...ap, estado: 'saudavel', roupa: 'listrada' };
  // O quarto dela e a cozinha, com a parede no meio: a geladeira não fica do lado da cama.
  const casa = (): void => {
    sala(q, e, 0);
    const c = new Quadro(q.w - 104, RODAPE, 6); parede(c, RODAPE, 'azulejo', 6, 28); q.colar(c, 104, 0);
    objeto(q, 98, -2, 6, RODAPE + 6, (o) => { o.ret(0, 0, 6, RODAPE + 6, 12); o.ret(1, 0, 2, RODAPE + 6, 11); });
  };
  const quarto = (acordada: 'febre' | 'come' | 'toma'): void => {
    naCama(q, 60, () => {
      const j = posar(q, mae, acordada === 'febre'
        ? { tomba: 3, bracos: [[-20, 20], [20, -20]], rosto: { vira: 2, expr: 'dor', pisca: t % 18 < 11 } }
        : acordada === 'toma' ? { bracos: [[-20, 20], [20, -20]], rosto: { vira: 2, expr: t % 28 < 14 ? 'foco' : 'sorriso' } }
        : { bracos: [[-30, 60], [40, t % 14 < 7 ? 168 : 120]], maosNoRosto: true, rosto: { vira: 2, expr: 'riso' } }, 60, 150);
      if (acordada === 'febre') febre(q, j.cabeca, t);
      else if (acordada === 'come') objeto(q, j.maos[1][0] - 2, j.maos[1][1] - 6, 6, 7, (o) => { o.ret(0, 0, 6, 7, 13); o.ret(1, 1, 2, 2, 12); o.ret(0, 5, 6, 2, 16); });
      toques.push({ x: 42, y: j.cabeca[1] - 12, w: 36, h: 46, quem: papel, fala: acordada === 'febre' ? 'Não precisa… eu já levanto. Já, já.' : acordada === 'toma' ? 'Hmm. Está… quente.' : `Você foi ${e.eu.mulher ? 'sozinha' : 'sozinho'}, e voltou com troco?` });
    });
  };
  const lista = (x: number, y: number): void => ampliar(q, x, y, 18, 20, 1, aLista);
  if (e.quando === 'antes') {
    casa(); lista(110, 66);
    quarto('febre');
    // a geladeira aberta: a água, o limão e a luz
    geladeira(q, 146, 148, 5, 4);
    objeto(q, 148, 102, 17, 44, (o) => { o.ret(0, 0, 17, 44, 20); for (const y of [13, 27]) o.ret(0, y, 17, 1, 4); o.ret(3, 3, 5, 10, 28); o.ret(4, 2, 3, 2, 26); });
    limao(q, 158, 126);
    objeto(q, 168, 101, 8, 46, (o) => { o.ret(0, 0, 8, 46, 6); o.ret(5, 0, 3, 46, 4); o.ret(1, 10, 5, 1, 4); o.ret(1, 26, 5, 1, 4); });
    const j = gente(q, e.eu, { lado: 1, tronco: 6, bracos: [[10, 20], [20, 130]], rosto: { vira: t % 40 < 24 ? 3 : -3, olha: t % 40 < 24 ? 0 : -1, expr: 'susto' } }, 122, 150);
    toques.push(toque('eu', 122, 150, j, 'Água. E um limão. Um.'), { x: 110, y: 66, w: 18, h: 20, fala: 'A banana, o pão e o chocolate riscado.' });
    return toques;
  }
  if (e.escolha === 0) {
    if (t < 44) {
      corredor(q, t * 3);
      const p = balanco(t, 1);
      const j = gente(q, e.eu, { lado: 1, tronco: 6, pernas: [[26 * p, 8], [-26 * p, -20]], bracos: [[-16 * p, 10], [66, 110]], rosto: { vira: 3, olha: 1, expr: 'foco' } }, 92, 149 - (t % 4 > 1 ? 1 : 0));
      ampliar(q, j.maos[1][0] - 2, j.maos[1][1] - 18, 18, 20, 1, aLista);
      // a cestinha, mais pesada do que parecia
      objeto(q, j.maos[0][0] - 12, j.maos[0][1] - 4, 20, 15, (o) => { o.ret(0, 5, 20, 10, 16); for (let i = 3; i < 20; i += 4) o.ret(i, 6, 1, 8, 15); o.ret(2, 1, 6, 5, 19); o.ret(9, 2, 9, 4, 10); o.ret(0, 5, 20, 1, 17); });
      toques.push(toque('eu', 92, 149, j, 'Banana, pão… e essa parte eu não risco mais.'));
      return toques;
    }
    sala(q, e, 0); lista(98, 74); quarto('come');
    const j = gente(q, e.eu, { ...SENTA, bracos: [[-26, 50], t % 16 < 8 ? [60, 168] : [50, 110]], maosNoRosto: true, rosto: { vira: -2, olha: -1, expr: 'riso' } }, 118, 151);
    objeto(q, j.maos[1][0] - 2, j.maos[1][1] - 5, 6, 7, (o) => { o.ret(0, 0, 6, 7, 13); o.ret(0, 5, 6, 2, 16); });
    // o pedaço de amanhã, sozinho no prato
    objeto(q, 140, 144, 22, 7, (o) => { o.ret(0, 3, 22, 3, 6); o.ret(3, 5, 16, 2, 5); if (t < 70) { o.ret(8, 0, 6, 4, 13); o.ret(9, 0, 2, 1, 11); } });
    toques.push(toque('eu', 118, 151, j, t < 70 ? 'Esse é o de amanhã. Ninguém mexe.' : 'Já é quase amanhã.'), { x: 138, y: 138, w: 26, h: 16, fala: t < 70 ? 'O pedaço de amanhã.' : 'Só o prato.' });
    return toques;
  }
  if (t < 30) {
    // a cozinha: o banquinho, a panela grande demais e um limão só
    sala(q, e, 0); lista(52, 74);
    objeto(q, 104, 118, 44, 34, (o) => { o.ret(0, 0, 44, 34, 5); o.ret(0, 0, 44, 3, 3); o.ret(6, 12, 32, 17, 1); o.ret(9, 15, 26, 11, 18); o.trama(9, 15, 26, 11, 19); for (let i = 6; i < 40; i += 8) o.ret(i, 6, 3, 3, 16); });
    fumaca(q, 126, 96, t, 6);
    objeto(q, 110, 102, 32, 17, (o) => { o.ret(2, 0, 28, 17, 4); o.ret(2, 0, 28, 3, 28); o.ret(0, 4, 3, 3, 1); o.ret(29, 4, 3, 3, 1); o.ret(25, 3, 5, 14, 3); });
    objeto(q, 70, 138, 26, 14, (o) => { o.ret(0, 0, 26, 4, 11); o.ret(2, 4, 3, 10, 12); o.ret(21, 4, 3, 10, 12); });
    const g = balanco(t, 2);
    const j = gente(q, e.eu, { lado: 1, tronco: 8, bracos: [[70, 110], [84 + g * 8, 96 + g * 10]], rosto: { vira: 3, olha: 1, expr: 'foco' } }, 84, 138, false, 0);
    q.linha(j.maos[1][0], j.maos[1][1], 124 + g * 4, 104, 11); q.linha(j.maos[1][0], j.maos[1][1] + 1, 124 + g * 4, 105, 12);
    limao(q, 128 + g * 4, 101);
    gota(q, 74, 90, t);
    toques.push(toque('eu', 84, 138, j, 'Falta alguma coisa. Deve ser mais limão.'));
    return toques;
  }
  sala(q, e, 0); lista(98, 74); quarto('toma');
  const da = t % 28 < 14; const j = gente(q, e.eu, { lado: -1, tronco: -8, bracos: [[-40, -84], [da ? -84 : -50, da ? -98 : -80]], rosto: { vira: -3, olha: da ? 0 : 1, expr: da ? 'foco' : 'riso' } }, 104, 150);
  // A tigela na mão de quem fez, e a colher que atravessa até a boca de quem está de cama.
  const [bx, by] = j.maos[0]; objeto(q, bx - 9, by - 4, 17, 9, (o) => { o.ret(0, 0, 17, 3, 24); o.ret(0, 2, 17, 4, 6); o.ret(4, 6, 9, 3, 5); }); fumaca(q, bx, by - 10, t, 3);
  const [cx, cy] = j.maos[1]; if (da) { q.linha(cx, cy, 67, 117, 4); q.ret(63, 115, 5, 3, 24); }
  toques.push(toque('eu', 108, 150, j, 'Ficou bom? Fala a verdade. Não, mente.'));
  return toques;
};

const visita = (e: Encenada): Aparencia => alguem(`visita ${e.ctx.semente}`, 58, true, 'social');
/** O tapete grande no meio da sala, com a mancha onde sempre esteve. */
function tapete(q: Quadro, mancha: boolean): void {
  for (let j = 0; j < 26; j++) { const w = 74 - Math.abs(j - 13) * 1.3; q.ret(Math.round(100 - w), 130 + j, Math.round(w * 2), 1, j < 2 || j > 23 ? 19 : j % 8 === 0 ? 20 : 29); }
  if (!mancha) return;
  q.elipse(98, 145, 13, 5, 13); q.elipse(94, 143, 8, 3, 12); q.elipse(112, 148, 4, 2, 13); q.ret(82, 149, 4, 2, 13); q.ret(114, 141, 2, 2, 13);
}
/** O sofá de frente, para quem está de visita. */
function sofazinho(q: Quadro, x: number): void {
  objeto(q, x - 24, 100, 48, 40, (o) => { o.ret(2, 0, 44, 24, 16); o.ret(2, 0, 44, 3, 17); o.ret(0, 12, 8, 26, 16); o.ret(40, 12, 8, 26, 15); o.ret(8, 22, 32, 8, 17); o.ret(8, 30, 32, 7, 15); o.ret(3, 37, 4, 3, 13); o.ret(41, 37, 4, 3, 13); });
}
const bolo = (q: Quadro, x: number, y: number, fatias: number): void => {
  objeto(q, x - 11, y - 7, 22, 10, (o) => { o.ret(0, 7, 22, 2, 6); o.ret(4, 9, 14, 1, 5); for (let i = 0; i < fatias; i++) { o.ret(2 + i * 9, 1, 8, 6, 18); o.ret(2 + i * 9, 1, 8, 2, 13); o.ret(2 + i * 9, 4, 8, 1, 20); o.px(5 + i * 9, 0, 16); } });
};
/** A visita que chega sem avisar, com a mancha de chocolate no meio do tapete. */
export const visitaETapete: Cenario = (q, e) => {
  const { t } = e;
  const { papel, ap: mae } = adulto(e);
  const v = visita(e);
  const toques: Toque[] = [];
  sala(q, e, 84);
  if (e.quando === 'antes') {
    tapete(q, true);
    const jv = gente(q, v, { bracos: [[-8, -4], [26, 100]], rosto: { vira: -2, expr: 'riso', pisca: t % 23 === 0 } }, 158, 146);
    objeto(q, jv.maos[1][0] - 2, jv.maos[1][1], 11, 10, (o) => { o.ret(0, 3, 11, 7, 15); o.ret(0, 3, 11, 2, 16); o.ret(3, 0, 5, 1, 15); o.ret(3, 0, 1, 3, 15); o.ret(7, 0, 1, 3, 15); o.px(5, 5, 19); });
    const jm = gente(q, mae, { bracos: [[-50, 150], [20, 40]], rosto: { vira: -3, olha: 1, expr: 'vergonha' } }, 126, 138);
    const j = gente(q, e.eu, { lado: 1, bracos: [[-10, 20], [14, 30]], rosto: { vira: 2, olha: 1, expr: t % 30 < 18 ? 'susto' : 'vergonha' } }, 58, 149);
    if (t % 30 < 18) { q.ret(97, 120, 3, 9, 16); q.ret(97, 131, 3, 3, 16); }
    toques.push(toque(papel, 126, 138, jm, '(Com os olhos:) Faz alguma coisa.'), toque('', 158, 146, jv, 'Que sala linda! Posso ver de perto?'), toque('eu', 58, 149, j, '(Com os olhos:) Fazer o quê?'), { x: 82, y: 138, w: 36, h: 14, fala: 'Chocolate. De uns anos atrás.' });
    return toques;
  }
  sofazinho(q, 150);
  tapete(q, e.escolha === 1);
  if (e.escolha === 0) {
    const mais = t >= 40 ? 2 : t >= 20 ? 1 : 0;
    const jv = posar(q, v, { quadril: 14, pernasNaFrente: true, pernas: [[-14, 0], [14, 0]], bracos: [[-30, 50], t % 18 < 9 ? [50, 165] : [40, 110]], maosNoRosto: true, rosto: { vira: -2, expr: 'sorriso' } }, 150, 142);
    q.ret(jv.maos[1][0] - 2, jv.maos[1][1] - 4, 5, 4, 18); q.ret(jv.maos[1][0] - 2, jv.maos[1][1] - 4, 5, 1, 13);
    const chega = entre(t, 8, 18);
    const jm = gente(q, mae, { lado: 1, tronco: mais ? 20 : 4, bracos: [[50, 76], [58, 84]], rosto: { vira: 3, olha: 1, expr: 'sorriso' } }, Math.round(vai(26, 58, chega)), 147);
    if (!mais) bolo(q, jm.maos[1][0] + 8, jm.maos[1][1], 1);
    const j = gente(q, e.eu, { ...SENTA, bracos: mais ? [[-30, 120], [30, -120]] : [[-24, -10], [24, 10]], rosto: { vira: mais ? -1 : 1, expr: mais === 2 ? 'riso' : mais ? 'sorriso' : 'vergonha' } }, 98, 150, false, 18);
    if (mais) bolo(q, 98, 142, mais);
    else gota(q, 110, 102, t);
    toques.push(toque('eu', 98, 150, j, mais ? 'Aqui está bom. Ótimo, aliás.' : 'Bolo? Hoje não. Não posso levantar.'), toque(papel, 58, 147, jm, 'Esse é pelo sacrifício.'), toque('', 150, 142, jv, 'Que criança comportada!'));
    return toques;
  }
  const ri = t > 34;
  const jv = posar(q, v, { quadril: 14, pernasNaFrente: true, pernas: [[-14, 0], [14 + balanco(t, 2) * 6, 0]], bracos: [[-30, 50], [40, -150]], rosto: { vira: -2, expr: 'riso' }, tronco: balanco(t, 2) * 3 }, 150, 142);
  for (const d of [-7, 8]) { const k = (t + d) % 8; q.px(jv.cabeca[0] + d, jv.cabeca[1] + 2 + Math.abs(k), 28); }
  const jm = gente(q, mae, ri ? { bracos: [[-26, 60], [30, -60]], tronco: balanco(t, 2) * 2, rosto: { vira: 1, expr: 'riso' } } : { bracos: [[-40, 170], [40, -170]], maosNoRosto: true, rosto: { expr: 'vergonha' } }, 60, 142);
  const g = balanco(t, 2) * 14;
  const j = gente(q, e.eu, { bracos: [[-96 - g, -130], [34 + g, 20]], rosto: { vira: 2, expr: 'riso' } }, 92, 153);
  toques.push(toque('eu', 92, 153, j, 'Aí eu escondi no short. No SHORT!'), toque('', 150, 142, jv, 'Para! Para que eu não aguento!'), toque(papel, 60, 142, jm, ri ? 'Foi pior do que isso. Conta do short.' : 'Eu quero um buraco.'));
  return toques;
};

/** O quintal: o muro, o tanque, o varal com a roupa da semana e a grama. */
function quintal(q: Quadro, t: number, caiu: boolean): void {
  ceu(q, 100, t, false, 'claro');
  arvore(q, 30, 104, t, 'copa');
  q.ret(0, 84, q.w, 22, 20); q.ret(0, 82, q.w, 2, 16); for (let i = 0; i < 30; i++) q.px(Math.floor(sorte(i, 'mx') * 200), 86 + Math.floor(sorte(i, 'my') * 17), 9);
  q.ret(0, 105, q.w, 55, 23); for (let i = 0; i < 70; i++) { const x = Math.floor(sorte(i, 'gx') * 200); const y = 108 + Math.floor(sorte(i, 'gy') * 50); q.ret(x, y, 1, 2, i % 3 ? 22 : 24); }
  objeto(q, 146, 92, 34, 30, (o) => { o.ret(0, 0, 34, 12, 5); o.ret(3, 2, 14, 7, 27); o.ret(3, 2, 14, 2, 28); for (let i = 20; i < 32; i += 3) o.ret(i, 2, 1, 8, 3); o.ret(4, 12, 26, 18, 4); o.ret(4, 12, 26, 2, 3); });
  const roupas = [[6, 12, 15], [27, 10, 12], [17, 13, 16], [19, 9, 10], [31, 12, 14]] as const;
  q.ret(40, 62, 3, 62, 12); q.ret(134, 62, 3, caiu ? 62 : 62, 12);
  if (!caiu) { q.linha(41, 66, 88, 71, 1); q.linha(88, 71, 135, 66, 1); }
  else { q.linha(41, 66, 60, 132, 1); q.linha(60, 132, 128, 148, 1); }
  let x = 48;
  roupas.forEach(([c, w, h], i) => {
    const b = Math.round(Math.sin((t + i * 5) / 5) * 2);
    const y = caiu ? 138 + (i % 3) * 5 : 69 + (i === 2 ? 2 : 0);
    if (!caiu) { for (let j = 0; j < h; j++) q.ret(x + Math.round((b * j) / h), y + j, w, 1, j === 0 ? 0 : c); q.ret(x + 1, y - 1, 2, 3, 19); q.ret(x + w - 3, y - 1, 2, 3, 19); }
    else if (i !== 2) objeto(q, x, y, w + 4, 6, (o) => { o.ret(0, 2, w + 4, 4, c); o.ret(2, 0, w, 3, c); });
    x += w + 5;
  });
}
/** O reencontro no quintal da tia: o caramelo que não pôde ficar. */
export const quintalDaTia: Cenario = (q, e) => {
  const { t } = e;
  const toques: Toque[] = [];
  const cao = (x: number, fala: string): void => { toques.push({ x: x - 20, y: 112, w: 42, h: 40, fala }); };
  const tia = alguem('tia do quintal', 47, true, 'florido');
  const caiu = e.quando === 'depois' && e.escolha === 0 && t >= 12;
  quintal(q, t, caiu);
  const papel = (x: number, y: number, mordido: boolean): void => { objeto(q, x, y, 20, 16, (o) => { oDesenho(o); if (mordido) { o.elipse(19, 15, 6, 5, 255); o.elipse(12, 16, 3, 2, 255); } }); };
  if (e.quando === 'antes') {
    const sai = Math.round(vai(150, 126, entre(t, 4, 20)));
    caramelo(q, sai, 148, t < 20 ? 'anda' : 'senta', t, true);
    const j = gente(q, e.eu, { lado: 1, bracos: [[-10, 10], [40, 84]], rosto: { vira: 3, olha: 1, expr: t < 20 ? 'susto' : 'sorriso' } }, 74, 149);
    papel(j.maos[1][0] - 2, j.maos[1][1] - 14, false);
    if (t > 26) for (let k = 0; k < 3; k++) if ((t >> 2) % 4 > k) q.elipse(sai - 2 + k * 6, 100, 1, 1, 1);
    toques.push(toque('eu', 74, 149, j, 'É você? Você… cresceu.')); cao(sai, 'Snif. Snif. (Eu conheço essa mão.)');
    return toques;
  }
  if (e.escolha === 0) {
    if (!caiu) {
      const j = gente(q, e.eu, { lado: 1, bracos: [[-10, 10], [60, 84]], rosto: { vira: 3, expr: 'susto' } }, 74, 149);
      caramelo(q, Math.round(vai(126, 92, t / 12)), 146 - Math.round(Math.sin((t / 12) * Math.PI) * 10), 'pula', t, true);
      toques.push(toque('eu', 74, 149, j, 'Calma, cal—'));
      return toques;
    }
    // no chão: você, o varal e um balde
    objeto(q, 134, 138, 20, 13, (o) => { o.ret(4, 0, 16, 13, 26); o.ret(0, 1, 4, 11, 27); o.ret(8, 0, 2, 13, 25); });
    for (let k = 0; k < 5; k++) q.elipse(128 - k * 4, 151 + (k % 2), 5, 1, 28);
    const jt = gente(q, tia, { bracos: [[-130, -160], [130, 160]], rosto: { vira: -2, expr: t % 30 < 15 ? 'susto' : 'riso' } }, 164, 138);
    const j = gente(q, e.eu, { tronco: -84, cabeca: -90, quadril: 5, pernas: [[100, 60 + balanco(t, 2) * 14], [78, 110]], bracos: [[30, 110], [60, 140]], rosto: { expr: 'riso' } }, 84, 153, false, 22);
    caramelo(q, j.cabeca[0] + 34, 142, 'come', t, true);
    coracao(q, 74, 104 - ((t >> 1) % 9)); if (t % 12 > 5) coracao(q, 90, 98 - ((t >> 1) % 7), 17);
    toques.push({ x: 50, y: 136, w: 60, h: 20, quem: 'eu', fala: 'Tá bom! Tá bom! Eu também senti!' }, toque('', 164, 138, jt, 'Ele nunca fez isso com ninguém!')); cao(j.cabeca[0] + 34, 'AU! AU! AU! (Você demorou.)');
    return toques;
  }
  const comeu = t >= 22;
  const g = comeu ? 0 : Math.round(vai(126, 112, entre(t, 2, 14)));
  const j = gente(q, e.eu, comeu ? { lado: 1, bracos: [[10, 30], [58, 100]], rosto: { vira: 3, expr: t % 36 < 14 ? 'susto' : 'riso' } } : { ...AGACHA, bracos: [[50, 76], [64, 92]], rosto: { vira: 3, olha: 1, expr: 'sorriso' } }, 72, 150);
  papel(j.maos[1][0] - 2, j.maos[1][1] - 14, comeu);
  caramelo(q, comeu ? 126 : g + 8, 149, comeu ? 'senta' : 'anda', t, true);
  if (comeu && t < 60) for (let k = 0; k < 4; k++) q.ret(108 + k * 4, 120 + ((t * 2 + k * 9) % 30), 2, 2, k % 2 ? 6 : 10);
  const jt = gente(q, tia, { bracos: [[-20, 60], [20, -60]], rosto: { vira: -2, expr: 'riso' } }, 166, 138);
  toques.push(toque('eu', 72, 150, j, comeu ? 'Isso era para guardar!' : 'Olha. Este é você. Este sou eu não.'), toque('', 166, 138, jt, 'Come o jornal também.')); cao(comeu ? 126 : g, comeu ? 'Nhoc. (Faltou sal.)' : 'Snif.');
  return toques;
};

/** O entulho da calçada quebrada, da altura do tornozelo. */
function entulho(q: Quadro, x0: number, x1: number): void {
  q.ret(x0, 113, x1 - x0, 31, 11); for (let i = 0; i < 40; i++) q.px(x0 + Math.floor(sorte(i, 'ex') * (x1 - x0)), 114 + Math.floor(sorte(i, 'ey') * 29), i % 2 ? 12 : 10);
  for (let i = 0; i < 9; i++) { const x = x0 + 4 + Math.floor(sorte(i, 'px') * (x1 - x0 - 16)); const y = 118 + Math.floor(sorte(i, 'py') * 20); objeto(q, x, y, 10, 6, (o) => { o.ret(1, 0, 8, 6, 4); o.ret(0, 2, 10, 3, 4); o.ret(1, 4, 8, 2, 3); }); }
  for (let y = 113; y < 144; y++) q.ret(x0 + Math.round(sorte(y, 'q') * 4) - 3, y, 2, 1, 1);
}
/** O pedreiro, a marreta e as quatro patas que alguém deixou no cimento fresco. */
export const patasNaCalcada: Cenario = (q, e) => {
  const { t } = e;
  const toques: Toque[] = [];
  const pedreiro = alguem('pedreiro da calcada', 44, false, 'regata');
  const capacete = ([x, y]: readonly [number, number]): void => { q.elipse(x, y - 7, 9, 5, 0); q.elipse(x, y - 7, 8, 4, 19); q.ret(x - 9, y - 4, 19, 2, 18); };
  const marreta = (x: number, y: number, cima: boolean): void => { q.linha(x, y, cima ? x - 9 : x - 6, cima ? y - 17 : y + 15, 11); q.linha(x + 1, y, cima ? x - 8 : x - 5, cima ? y - 17 : y + 15, 12); objeto(q, x - (cima ? 17 : 14), cima ? y - 24 : y + 13, 16, 8, (o) => { o.ret(0, 0, 16, 8, 3); o.ret(0, 0, 16, 2, 4); }); };
  const patas = (x: number, y: number): void => { q.ret(x - 6, y - 12, 62, 22, 5); q.ret(x - 6, y - 12, 62, 1, 6); pegadas(q, x, y, 2); };
  if (e.quando === 'antes' || (e.escolha === 0 && t < 26)) {
    const salva = e.quando === 'depois';
    frente(q, e, false, 1); entulho(q, 122, 200); patas(62, 136);
    const jp = gente(q, pedreiro, { lado: -1, tronco: salva ? 4 : 10, bracos: [[-150, -178], [-140, -170]], rosto: { vira: -3, expr: salva ? 'susto' : 'foco' } }, 146, 146);
    capacete(jp.cabeca); marreta(jp.maos[0][0], jp.maos[0][1], true);
    const j = gente(q, e.eu, salva ? { bracos: [[-88, -92], [88, 92]], rosto: { vira: 3, expr: 'raiva' } } : { lado: 1, tronco: 10, bracos: [[60, 80], [70, 96]], rosto: { vira: 3, expr: 'susto' } }, salva ? 100 : 46, salva ? 147 : 143);
    toques.push(toque('eu', salva ? 100 : 46, 147, j, salva ? 'Essa parte não!' : 'ESPERA!'), toque('', 146, 146, jp, salva ? `${e.eu.mulher ? 'Menina' : 'Menino'}, eu tenho horário.` : 'Opa! Sai da frente que voa pedra.'), { x: 58, y: 124, w: 60, h: 20, fala: 'Quatro patas, indo embora.' });
    return toques;
  }
  const nova = (): void => { frente(q, e, false, 1); q.ret(0, 113, q.w, 31, 5); for (let x = 20; x < q.w; x += 44) q.ret(x, 113, 1, 31, 4); q.ret(0, 128, q.w, 1, 4); };
  if (e.escolha === 0) {
    nova(); q.ret(62, 122, 66, 22, 4); q.ret(62, 122, 66, 1, 1); q.ret(62, 122, 1, 22, 1); q.ret(127, 122, 1, 22, 1); pegadas(q, 72, 136, 2);
    const jp = gente(q, pedreiro, { bracos: [[-26, 50], [30, 168]], maosNoRosto: true, rosto: { vira: -2, olha: 1, expr: 'serio' } }, 154, 146); capacete(jp.cabeca);
    // desvia para não pisar
    const k = Math.min(1, (t - 26) / 20); const x = Math.round(vai(150, 42, k)); const pulo = Math.round(Math.sin(k * Math.PI) * 20);
    const j = gente(q, e.eu, k < 1 ? { lado: -1, pernas: [[-70, -20], [50, 10]], bracos: [[-100, -120], [90, 120]], rosto: { vira: -3, expr: 'foco' } } : { bracos: [[-10, -6], [30, 60]], rosto: { vira: 2, olha: 1, expr: 'sorriso' } }, x, 149 - pulo, false, pulo > 4 ? 7 : 12);
    toques.push(toque('eu', x, 149, j, 'Aqui não se pisa.'), toque('', 154, 146, jp, 'Ficou torto. Mas ficou.'), { x: 62, y: 122, w: 66, h: 22, fala: 'O pedaço velho, no meio do novo.' });
    return toques;
  }
  if (t < 26) {
    nova(); patas(70, 136);
    const jp = gente(q, pedreiro, { lado: 1, rosto: { vira: 4, expr: 'serio' }, bracos: [[-20, 30], [20, -30]] }, 158, 144); capacete(jp.cabeca);
    q.px(jp.cabeca[0] + 13, jp.cabeca[1] - 2 - (t % 4), 1); q.px(jp.cabeca[0] + 15, jp.cabeca[1] - 5 - (t % 4), 1);
    const j = gente(q, e.eu, { ...AGACHA, lado: -1, tronco: -24, pernas: [[-95, 35], [-70, 30]], bracos: [[-30, -20], [-36, -24]], rosto: { vira: -3, olha: 1, expr: 'foco' } }, 130, 148);
    toques.push(toque('eu', 130, 148, j, 'Gelado!'), toque('', 158, 144, jp, '(Assobia, olhando para o outro lado.)'));
    return toques;
  }
  // de perto: a mão ao lado das patas, e a data que o pedreiro pôs
  q.ret(0, 0, q.w, q.h, 5); for (let i = 0; i < 240; i++) q.px(Math.floor(sorte(i, 'cx') * 200), Math.floor(sorte(i, 'cy') * 160), i % 3 ? 4 : 6);
  for (const [x, y] of [[32, 142], [52, 118], [78, 142], [98, 118]] as const) { q.elipse(x, y, 8, 6, 3); q.elipse(x, y + 1, 7, 5, 2); for (const [i, j] of [[-8, -8], [-3, -12], [3, -12], [8, -8]] as const) { q.elipse(x + i, y + j, 2.4, 3, 3); q.elipse(x + i, y + j + 1, 1.6, 2, 2); } }
  mao(q, 148, 130, 2.5, 3); mao(q, 149, 131, 2.2, 2);
  const risca = Math.min(5, Math.floor((t - 26) / 5)); escrever(q, 76, 70, '12/05'.slice(0, risca), 2, 2);
  if (risca < 5) { q.linha(76 + risca * 8, 80, 88 + risca * 8, 66, 18); q.linha(77 + risca * 8, 80, 89 + risca * 8, 66, 10); }
  toques.push({ x: 116, y: 92, w: 66, h: 60, quem: 'eu', fala: 'A minha é a de cinco dedos.' }, { x: 22, y: 108, w: 86, h: 42, fala: 'Indo para o mesmo lado.' });
  return toques;
};

const vizinha = (e: Encenada): Aparencia => alguem(['vizinha e', 'vizinha g', 'vizinha j', 'vizinha u'][e.ctx.semente % 4]!, 8, true, 'florido');
function bola(q: Quadro, x: number, y: number, t: number): void { q.elipse(x, y, 6, 6, 0); q.elipse(x, y, 5, 5, 6); const g = (t >> 1) % 3; q.ret(x - 2 + g, y - 2, 3, 3, 1); q.px(x - 4, y + 2, 1); q.px(x + 4, y + 1 - g, 1); }
/** O carrinho na parede, e quem ainda cabe nele. */
export const vizinhaECarrinho: Cenario = (q, e) => {
  const { t } = e;
  const nina = vizinha(e);
  const toques: Toque[] = [];
  const parado = (marca: boolean): void => { sala(q, e, 140); ampliar(q, 80, 66, 15, 25, 2, marca ? aMarcaDoCarrinho : oCarrinho); };
  if (e.quando === 'antes') {
    parado(false);
    const j = gente(q, e.eu, { ...SENTA, bracos: [[-24, 60], [24, -60]], rosto: { vira: 3, olha: 0, expr: 'sorriso' } }, 46, 150);
    const jn = gente(q, nina, { lado: -1, bracos: [[-30, -100], [-120, -130]], rosto: { vira: -2, olha: -1, expr: t % 36 < 20 ? 'susto' : 'riso' } }, 130, 149);
    bola(q, 148, 147, 0);
    toques.push(toque('eu', 46, 150, j, 'Ele? Ele já desceu mais rápido que bicicleta.'), toque('', 130, 149, jn, 'Ele ainda desce?'), { x: 80, y: 66, w: 30, h: 50, fala: 'Falta uma roda. Não, está atrás.' });
    return toques;
  }
  if (e.escolha === 0) {
    if (t < 34) {
      rua(q, 20 + t * 10, t); vento(q, t);
      const x = 98 + Math.round(Math.sin(t / 3) * 4); const y = Math.round(noChao(x)) + 26 - (t % 7 === 0 ? 2 : 0);
      tabua(q, x, y, t, true);
      posar(q, nina, { lado: 1, tronco: -6, quadril: 5, pernasNaFrente: true, pernas: [[80, 80], [76, 70]], bracos: [[130, 165], [140 + balanco(t, 1) * 12, 170]], rosto: { vira: 3, expr: 'riso' } }, x - 15, y - 3);
      posar(q, e.eu, { lado: 1, tronco: -8, quadril: 5, pernasNaFrente: true, pernas: [[140, 20], [132, 10]], bracos: [[50, 80], [46, 76]], rosto: { vira: 3, expr: t % 12 < 8 ? 'susto' : 'dor' } }, x + 6, y + 3);
      toques.push({ x: x - 30, y: y - 40, w: 26, h: 40, fala: 'AAAAAAAAH!' }, { x: x - 4, y: y - 46, w: 34, h: 50, quem: 'eu', fala: 'MEUS JOELHOS!' });
      return toques;
    }
    rua(q, 360, t);
    const y = (x: number): number => Math.round(noChao(x)) + 22;
    tabua(q, 58, y(58) + 4, t, false);
    const j = gente(q, e.eu, { lado: -1, tronco: -34, pernas: [[-16, 20], [14, 20]], bracos: [[-20, 20], [-10, 30]], rosto: { vira: -2, expr: 'dor' } }, 138, y(138) - 6);
    const jn = gente(q, nina, { bracos: [[-20, 60], [124, 150]], rosto: { vira: 2, expr: 'riso' } }, 90, y(90));
    toques.push(toque('eu', 138, y(138) - 6, j, 'De novo? Meus joelhos votam não.'), toque('', 90, y(90), jn, 'De. Novo.'));
    return toques;
  }
  if (t < 28) {
    parado(true);
    objeto(q, 92, 138, 52, 12, (o) => { o.ret(0, 2, 52, 5, 10); o.ret(0, 2, 52, 1, 9); for (const i of [6, 40]) { o.elipse(i + 2, 8, 3, 3, 4); o.px(i + 2, 8, 1); } o.ret(44, 0, 6, 9, 1); });
    const bate = t % 6 < 3;
    const j = gente(q, e.eu, { ...AGACHA, bracos: [[50, 70], bate ? [70, 80] : [120, 150]], rosto: { vira: 3, olha: 1, expr: 'foco' } }, 74, 150);
    const [mx, my] = j.maos[1]; q.linha(mx, my, mx + 9, my - 4, 11); objeto(q, mx + 7, my - 8, 5, 9, (o) => o.ret(0, 0, 5, 9, 3));
    if (bate) for (const d of [-4, 0, 4]) q.px(mx + 13 + d, my + 4 - Math.abs(d), 20);
    const jn = gente(q, nina, { bracos: [[-40, 150], [40, -150]], rosto: { vira: -2, olha: 1, expr: 'sorriso' } }, 156, 148);
    toques.push(toque('eu', 74, 150, j, 'Pneu. Dois pregos. Eu devia ter pensado nisso antes.'), toque('', 156, 148, jn, 'E pra que serve parar?'));
    return toques;
  }
  parado(true);
  const x = Math.round(vai(112, 140, entre(t, 28, 44)));
  const p = t < 44 ? balanco(t, 1) : 0;
  const jn = gente(q, nina, { pernas: [[16 * p, 0], [-16 * p, 0]], bracos: [[-150, -172], [150, 172]], rosto: { vira: -2, expr: 'riso' } }, x, 150);
  tabua(q, x, jn.maos[0][1] - 7, t, false, true);
  const j = gente(q, e.eu, { bracos: [[-10, -6], [150, 168 + balanco(t, 2) * 14]], rosto: { vira: t % 50 < 30 ? 3 : 1, olha: t % 50 < 30 ? 0 : -1, expr: 'sorriso' } }, 62, 149);
  toques.push(toque('eu', 62, 149, j, 'O freio é esse aí atrás. USA o freio.'), toque('', x, 150, jn, 'Meu! É meu! MÃE, É MEU!'), { x: 80, y: 66, w: 30, h: 50, fala: 'A parede lembra o formato.' });
  return toques;
};

/** A sala de aula em dia de feira: a lousa, a faixa e os objetos com história. */
function feira(q: Quadro, t: number): void {
  parede(q, RODAPE, 'lisa', 20, 9); piso(q, RODAPE, 'ladrilho', 5, 4); q.ret(0, 96, q.w, 20, 24); q.ret(0, 95, q.w, 1, 22);
  objeto(q, 44, 50, 112, 26, (o) => { o.ret(0, 0, 112, 26, 11); o.ret(3, 3, 106, 20, 21); escrever(o, 18, 9, 'OBJETO COM HISTÓRIA', 6); o.ret(18, 17, 75, 1, 19); });
  for (let i = 0; i < 13; i++) { const b = (i + (t >> 3)) % 2; for (let j = 0; j < 7; j++) q.ret(i * 16 + (j >> 1), 44 + j + b, 12 - j, 1, [16, 19, 27, 23][i % 4]!); }
}
const medalha = (o: Quadro): void => { o.ret(2, 0, 2, 6, 16); o.ret(6, 0, 2, 6, 26); o.elipse(5, 9, 4, 4, 19); o.px(4, 8, 20); };
const relogio = (o: Quadro): void => { o.elipse(6, 7, 5, 5, 19); o.elipse(6, 7, 3, 3, 6); o.ret(6, 5, 1, 3, 0); o.ret(6, 7, 2, 1, 0); o.ret(5, 0, 3, 2, 18); };
/** O chinelo furado na feira da escola. */
export const feiraDoChinelo: Cenario = (q, e) => {
  const { t } = e;
  const toques: Toque[] = [];
  const turma = [alguem('feira um', e.eu.idade, true, 'camiseta'), alguem('feira dois', e.eu.idade, false, 'listrada'), alguem('feira tres', e.eu.idade, true, 'moletom')];
  const mesa = (): void => {
    objeto(q, 28, 122, 144, 30, (o) => { o.ret(0, 0, 144, 5, 11); o.ret(0, 4, 144, 2, 12); o.ret(4, 6, 136, 18, 26); o.ret(4, 6, 136, 2, 27); for (let i = 10; i < 136; i += 12) o.ret(i, 8, 1, 16, 25); o.ret(6, 24, 4, 6, 12); o.ret(134, 24, 4, 6, 12); });
    objeto(q, 42, 108, 11, 14, medalha); objeto(q, 68, 109, 13, 13, relogio);
    objeto(q, 144, 108, 16, 14, (o) => { o.ret(0, 0, 16, 14, 6); o.linha(2, 9, 6, 4, 26); o.linha(6, 4, 8, 9, 26); o.linha(8, 9, 13, 5, 26); o.ret(2, 11, 12, 1, 26); });
  };
  feira(q, t);
  if (e.quando === 'antes') {
    const jc = gente(q, turma[1]!, { rosto: { vira: 3, expr: 'susto' } }, 62, 128, false, 0);
    const jd = gente(q, turma[2]!, { bracos: [[-20, 20], [20, 160]], maosNoRosto: true, rosto: { vira: -3, olha: 1, expr: 'riso' } }, 152, 128, false, 0);
    const j = gente(q, e.eu, { bracos: [[-10, -4], [20, 60]], rosto: { vira: t % 40 < 20 ? 2 : -2, olha: 1, expr: 'vergonha' } }, 106, 128, false, 0);
    mesa(); ampliar(q, 102, 102, 10, 20, 1, oChinelo);
    if (t % 20 < 10) for (const i of [0, 1, 2]) q.px(100 - i * 2, 100 - i, 18);
    toques.push(toque('eu', 106, 124, j, 'O meu é… esse.'), toque('', 62, 124, jc, 'Meu bisavô usou este aqui na estação.'), toque('', 152, 124, jd, 'Isso é um chinelo?'));
    return toques;
  }
  if (e.escolha === 0) {
    objeto(q, 88, 126, 24, 24, (o) => { o.ret(0, 0, 24, 4, 18); o.ret(2, 4, 3, 20, 3); o.ret(19, 4, 3, 20, 3); o.ret(2, 12, 20, 2, 3); });
    const curva = balanco(t, 3);
    const j = gente(q, e.eu, { tronco: curva * 16, pernas: [[-16 - curva * 6, 0], [16 - curva * 6, 0]], bracos: [[-110, -120], [150, 175]], rosto: { vira: 1, expr: 'riso' } }, 100, 127, false, 0);
    ampliar(q, j.maos[1][0] - 4, j.maos[1][1] - 18, 10, 20, 1, oChinelo);
    const ps = [[46, 150, 2], [150, 149, -2], [172, 154, -3], [26, 155, 3]] as const;
    ps.forEach(([x, y, v], i) => { const a = i === 3 ? turma[0]! : turma[i]!; const bate = (t + i * 2) % 4 < 2; const jj = gente(q, a, t > 30 ? { bracos: bate ? [[-60, 110], [60, -110]] : [[-70, 60], [70, -60]], rosto: { vira: v, expr: 'riso' } } : { bracos: [[-20, 30], [20, -30]], rosto: { vira: v, olha: -1, expr: 'susto' } }, x, y); toques.push(toque('', x, y, jj, i === 1 ? 'O relógio do meu bisavô nunca fez curva.' : t > 30 ? 'De novo a parte da curva!' : 'E aí? E AÍ?')); });
    toques.push(toque('eu', 100, 127, j, 'E o chinelo soltando FUMAÇA!'));
    return toques;
  }
  // arte: a moldura, a plaquinha, a luz e o silêncio
  for (let y = 62; y < 138; y++) { const w = 8 + (y - 62) * 0.34; for (let x = -Math.round(w); x <= w; x++) if ((x + y) % 2 === 0) q.px(100 + x, y, 20); }
  objeto(q, 84, 132, 32, 22, (o) => { o.ret(0, 0, 32, 22, 6); o.ret(26, 0, 6, 22, 5); o.ret(0, 0, 32, 2, 5); o.ret(6, 8, 18, 8, 20); for (const y of [10, 12, 14]) o.ret(8, y, 14 - (y - 10) * 2, 1, 2); });
  ampliar(q, 90, 90, 10, 20, 2, oChinelo);
  const pensa = t % 60 < 40;
  const prof = alguem('professora de artes', 41, true, 'florido');
  const jp = gente(q, prof, { lado: -1, bracos: pensa ? [[-20, -80], [-30, -160]] : [[-150, -170], [-140, -165]], maosNoRosto: pensa, rosto: { vira: -3, expr: pensa ? 'foco' : 'riso' } }, 148, 149);
  if (pensa) for (let k = 0; k < 3; k++) { if ((t >> 2) % 4 > k) q.elipse(143 + k * 6, jp.cabeca[1] - 17, 1, 1, 1); } else { objeto(q, 126, 74, 22, 18, (o) => { o.ret(0, 0, 22, 18, 16); escrever(o, 3, 4, '10', 6, 2); }); }
  const j = gente(q, e.eu, { bracos: [[-20, 60], [20, -60]], rosto: { vira: 3, olha: 0, expr: pensa ? 'serio' : 'riso', pisca: t % 21 === 0 } }, 52, 150);
  toques.push(toque('eu', 52, 150, j, 'Freio, borracha sobre ladeira.'), toque('', 148, 149, jp, pensa ? '…' : 'O furo. O FURO é a obra.'), { x: 88, y: 88, w: 24, h: 44, fala: 'Freio, borracha sobre ladeira.' });
  return toques;
};

const melancia = (q: Quadro, x: number, y: number): void => { q.elipse(x, y, 13, 9, 0); q.elipse(x, y, 12, 8, 22); for (const d of [-8, -3, 2, 7]) q.linha(x + d, y - 6, x + d + (d > 0 ? 2 : -2), y + 3, 21); q.ret(x - 13, y + 3, 27, 7, 255); };
/** A foto da melancia, e a pergunta que demorou a chegar. */
export const dividaDaMelancia: Cenario = (q, e) => {
  const { t } = e;
  const toques: Toque[] = [];
  const amigo = e.quem('amigo') ?? alguem('bruninho da ladeira', e.eu.idade, false, 'regata');
  // a foto guarda a cara de quem estava embaixo da melancia
  const retrato = (a: Aparencia) => (o: Quadro): void => { aFoto(o); for (let y = 0; y < o.h; y++) for (let x = 0; x < o.w; x++) if (o.ler(x, y) === 9) o.px(x, y, 7 + a.pele); };
  const quarto = (duas: boolean): void => { sala(q, e, 142); ampliar(q, duas ? 62 : 82, 66, 17, 18, 2, retrato(amigo)); if (duas) ampliar(q, 102, 66, 17, 18, 2, retrato(e.eu)); };
  if (e.quando === 'antes') {
    quarto(false);
    const vira = t % 44 > 24;
    const ja = gente(q, amigo, vira ? { bracos: [[-20, 60], [20, -60]], rosto: { vira: 3, expr: 'serio' } } : { bracos: [[-16, 20], [16, -20]], rosto: { costas: true } }, 88, 149);
    const j = gente(q, e.eu, { ...SENTA, bracos: [[-28, 50], [28, -50]], rosto: { vira: -3, olha: vira ? 0 : 1, expr: vira ? 'susto' : 'vergonha' } }, 138, 151);
    if (vira) gota(q, 150, 108, t);
    toques.push(toque('amigo', 88, 149, ja, 'Você sabia da banca.'), toque('eu', 138, 151, j, 'Sabia… do quê?'), { x: 82, y: 66, w: 34, h: 36, fala: 'Ninguém na foto está olhando para a câmera.' });
    return toques;
  }
  if (e.escolha === 0) {
    quarto(false);
    const da = t % 48 < 24;
    const ja = gente(q, amigo, { ...SENTA, bracos: [[-26, 50], da ? [70, 90] : [40, 168]], maosNoRosto: !da, rosto: { vira: da ? 2 : 1, olha: 1, expr: t > 40 ? 'sorriso' : 'serio' } }, 78, 151);
    const j = gente(q, e.eu, { ...SENTA, bracos: [da ? [-70, -90] : [-40, -168], [26, -50]], maosNoRosto: !da, rosto: { vira: -2, olha: 1, expr: t > 40 ? 'sorriso' : 'vergonha' } }, 122, 151);
    objeto(q, 93, 140, 15, 13, (o) => { o.ret(0, 2, 15, 11, 16); o.ret(0, 5, 15, 4, 19); o.ret(1, 0, 13, 2, 15); o.ret(4, 0, 6, 2, 11); });
    for (const m of [ja.maos[1], j.maos[0]]) { q.elipse(m[0], m[1] - 2, 3, 3, 0); q.elipse(m[0], m[1] - 2, 2, 2, 10); q.px(m[0], m[1] - 2, 13); }
    for (let k = 0; k < 5; k++) q.px(82 + k * 9, 154 + (k % 2), 10);
    toques.push(toque('amigo', 78, 151, ja, 'Eu também sabia. Fui porque você pediu.'), toque('eu', 122, 151, j, '(Não fala nada. Passa o biscoito.)'));
    return toques;
  }
  if (t < 50) {
    // a feira: a lona, as frutas, meia melancia na cabeça e a foto
    ceu(q, 110, t, false, 'claro'); q.ret(0, 110, q.w, 50, 4); for (let i = 0; i < 24; i++) q.ret(Math.floor(sorte(i, 'fx') * 190), 114 + Math.floor(sorte(i, 'fy') * 44), 8, 1, 3);
    for (const [x0, c] of [[-10, 16], [66, 22], [142, 26]] as const) {
      for (let i = 0; i < 68; i += 8) { q.ret(x0 + i, 64, 4, 12, c); q.ret(x0 + i + 4, 64, 4, 12, 6); q.ret(x0 + i, 76, 4, 2, c); }
      q.ret(x0 + 2, 76, 2, 42, 12); q.ret(x0 + 64, 76, 2, 42, 12); q.ret(x0, 104, 68, 14, 12); q.ret(x0, 104, 68, 2, 10);
      for (let i = 0; i < 9; i++) { const f = [[22, 23], [16, 17], [18, 19]][(i + c) % 3]!; q.elipse(x0 + 6 + i * 7, 101, 4, 4, f[0]!); q.px(x0 + 5 + i * 7, 99, f[1]!); }
    }
    const feirante = alguem('feirante da melancia', 52, false, 'polo');
    gente(q, feirante, { bracos: [[-30, 50], [30, -50]], rosto: { vira: -2, expr: t % 20 < 10 ? 'susto' : 'riso' } }, 158, 136, false, 9);
    const j = gente(q, e.eu, { bracos: [[-96, -110], [96, 110]], rosto: { vira: -1, expr: 'riso' } }, 112, 153);
    melancia(q, j.cabeca[0], j.cabeca[1] - 7);
    for (let k = 0; k < 2; k++) { const v = (t + k * 5) % 14; q.px(j.cabeca[0] - 9 + k * 17, j.cabeca[1] + v, 16); }
    const ja = gente(q, amigo, { lado: 1, bracos: [[70, 130], [74, 128]], rosto: { vira: 3, expr: 'riso' } }, 56, 153);
    objeto(q, ja.maos[1][0] - 1, ja.maos[1][1] - 6, 7, 10, (o) => { o.ret(0, 0, 7, 10, 1); o.ret(1, 1, 3, 8, 28); });
    const f = t % 24; if (f > 18 && f < 21) for (let k = 0; k < 12; k++) { const a = (k * Math.PI) / 6; q.linha(ja.maos[1][0] + 6, ja.maos[1][1] - 3, ja.maos[1][0] + 6 + Math.round(Math.cos(a) * 11), ja.maos[1][1] - 3 + Math.round(Math.sin(a) * 11), k % 2 ? 6 : 20); }
    toques.push(toque('eu', 112, 153, j, 'Anda! Está escorrendo!'), toque('amigo', 56, 153, ja, 'Mais uma. Essa saiu tremida. De propósito.'));
    return toques;
  }
  quarto(true);
  const ja = gente(q, amigo, { bracos: [[-10, -4], [70, 96]], rosto: { costas: true } }, 82, 149);
  const j = gente(q, e.eu, { bracos: [[-70, -96], [10, 4]], rosto: { costas: true } }, 112, 149);
  toques.push(toque('amigo', 82, 149, ja, 'A minha ficou melhor.'), toque('eu', 112, 149, j, 'A minha tem caroço.'));
  return toques;
};

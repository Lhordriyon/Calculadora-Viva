import type { Quadro } from '../quadro.ts';
import { sombra } from '../moveis.ts';
import { caramelo } from './pecas.ts';
import { mao } from './voltas.ts';

/** O que a infância deixa para trás e dá para ver depois: na parede da sala, no tapete e na calçada. */
export const LEMBRANCAS = ['mao_de_chocolate', 'lista_desenhada', 'mancha_no_tapete', 'desenho_do_caramelo', 'carrinho_na_parede', 'chinelo_furado', 'foto_da_melancia', 'caramelo_da_rua', 'patas_na_calcada'] as const;

export const aLista = (o: Quadro): void => {
    o.ret(0, 0, 18, 20, 6); o.ret(0, 19, 18, 1, 4); o.ret(7, 0, 4, 2, 16);
    o.linha(3, 7, 6, 8, 19); o.linha(6, 8, 10, 6, 19); o.linha(3, 6, 6, 7, 20); o.px(11, 5, 12);
    o.elipse(7, 11, 4, 1, 10); o.px(5, 10, 9); o.px(8, 10, 9);
    o.ret(4, 14, 8, 4, 13); o.ret(6, 14, 1, 4, 12); o.ret(9, 14, 1, 4, 12); o.linha(2, 13, 14, 18, 16); o.linha(2, 18, 14, 13, 16);
  };
export const oDesenho = (o: Quadro): void => {
    o.ret(0, 0, 20, 16, 6); o.ret(0, 15, 20, 1, 4); o.ret(8, 0, 4, 2, 19); o.ret(1, 12, 18, 1, 23);
    o.ret(5, 7, 8, 4, 10); o.ret(12, 4, 5, 4, 10); o.ret(16, 6, 2, 1, 0); o.ret(12, 3, 2, 3, 12); o.px(14, 5, 0); o.linha(5, 7, 2, 4, 10); for (const i of [5, 7, 10, 12]) o.ret(i, 11, 1, 2, 12);
    o.px(3, 3, 19); o.px(2, 2, 19); o.px(4, 2, 19);
  };
export const oCarrinho = (o: Quadro): void => { o.ret(3, 0, 9, 25, 10); o.ret(3, 0, 2, 25, 9); o.ret(7, 1, 1, 23, 11); for (const j of [3, 18]) { o.ret(0, j, 15, 2, 12); o.elipse(1, j + 1, 1, 2, 4); o.elipse(13, j + 1, 1, 2, 4); } o.ret(5, 9, 5, 6, 16); o.ret(7, 10, 1, 4, 6); o.px(6, 11, 6); };
export const aMarcaDoCarrinho = (o: Quadro): void => { o.ret(3, 0, 9, 1, 3); o.ret(3, 24, 9, 1, 3); o.ret(3, 0, 1, 25, 3); o.ret(11, 0, 1, 25, 3); o.ret(0, 3, 3, 3, 3); o.ret(12, 3, 3, 3, 3); o.ret(0, 18, 3, 3, 3); o.ret(12, 18, 3, 3, 3); o.px(7, 0, 0); };
export const oChinelo = (o: Quadro): void => { o.ret(1, 0, 8, 20, 27); o.ret(0, 3, 10, 7, 27); o.ret(1, 18, 8, 2, 26); o.linha(4, 4, 1, 9, 16); o.linha(5, 4, 8, 9, 16); o.elipse(5, 15, 2, 2, 0); o.px(4, 14, 13); o.ret(4, 1, 2, 1, 3); };
export const aFoto = (o: Quadro): void => { o.ret(0, 0, 17, 18, 6); o.ret(2, 2, 13, 11, 28); o.ret(5, 8, 7, 5, 9); o.ret(3, 4, 11, 3, 22); o.ret(4, 6, 9, 2, 16); o.px(6, 9, 0); o.px(10, 9, 0); o.ret(7, 11, 3, 1, 15); o.ret(6, 7, 1, 1, 0); o.ret(9, 7, 1, 1, 0); };

type Pendura = (w: number, h: number, desenho: (o: Quadro) => void, solto?: boolean) => void;

/** O que fica na parede: cada coisa no próprio prego. O número 2 é a lembrança que mudou (o carrinho dado, a segunda foto). */
export function naParedeDaInfancia(tem: ReadonlySet<string>, pendura: Pendura, velha: number): void {
  // Depois do dia de pintar, a mão mora no quadrado da tinta antiga, que ninguém cobriu.
  if (tem.has('mao_de_chocolate')) { if (tem.has('em_volta')) pendura(22, 24, (o) => { o.ret(0, 0, 22, 24, velha); o.ret(0, 0, 22, 1, 27); o.ret(21, 0, 1, 24, 27); mao(o, 10, 16, 0.72, 13); }, true); else pendura(18, 18, (o) => mao(o, 8, 13, 0.72, 13), true); }
  if (tem.has('lista_desenhada')) pendura(18, 20, aLista);
  if (tem.has('desenho_do_caramelo')) pendura(20, 16, oDesenho);
  if (tem.has('carrinho_na_parede')) pendura(15, 25, oCarrinho);
  if (tem.has('carrinho_na_parede2')) pendura(15, 25, aMarcaDoCarrinho, true);
  if (tem.has('chinelo_furado')) pendura(10, 20, oChinelo);
  if (tem.has('foto_da_melancia') || tem.has('foto_da_melancia2')) pendura(17, 18, aFoto);
  if (tem.has('foto_da_melancia2')) pendura(17, 18, aFoto);
}

/** O caramelo da rua, já velho, dorme na frente de todo mundo. */
export function dormindoNaSala(q: Quadro, t: number): void {
  sombra(q, 104, 159, 15, 13); caramelo(q, 104, 159, 'dorme', t, false, { velho: true });
  if (t % 24 < 14) { const y = 138 - ((t % 24) >> 1); q.ret(124, y, 4, 1, 6); q.px(126, y + 1, 6); q.px(125, y + 2, 6); q.ret(124, y + 3, 4, 1, 6); }
}

/** A mancha de chocolate no tapete, no meio da sala, para sempre. */
export function noTapete(q: Quadro, tem: ReadonlySet<string>): void {
  if (!tem.has('mancha_no_tapete')) return;
  q.elipse(121, 152, 8, 2, 12); q.elipse(119, 152, 6, 2, 13); q.ret(130, 150, 3, 1, 13); q.px(111, 154, 13); q.px(134, 153, 12);
}

/** A calçada guarda quatro patas (e, às vezes, a sua mão); o caramelo da rua guarda a vaga dele. */
export function naCalcada(q: Quadro, tem: ReadonlySet<string>, t: number): void {
  if (tem.has('patas_na_calcada') || tem.has('patas_na_calcada2')) {
    for (let i = 0; i < 4; i++) { const x = 22 + i * 9; const y = 147 + (i % 2) * 3; q.ret(x, y, 3, 2, 2); q.px(x - 1, y - 1, 2); q.px(x + 1, y - 2, 2); q.px(x + 3, y - 1, 2); }
    if (tem.has('patas_na_calcada2')) mao(q, 64, 151, 0.5, 2);
  }
  if (tem.has('caramelo_da_rua')) { sombra(q, 168, 150, 13, 13); caramelo(q, 168, 150, 'senta', t, true); }
}

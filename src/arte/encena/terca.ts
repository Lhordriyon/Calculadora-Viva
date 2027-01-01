import { RODAPE } from '../base.ts';
import { casinha, ceu } from '../fora.ts';
import { escrever } from '../letras.ts';
import { chao, objeto, parede } from '../moveis.ts';
import type { Quadro } from '../quadro.ts';
import { balao, camaDeLado, cozinha, escolar, naCadeira, patio, quarto } from './lugares.ts';
import { adulto, alguem, balanco, coracao, gente, gota, sala, toque, type Cenario, type Encenada , type Toque } from './pecas.ts';

/** Quem ficou sem trabalho: a mãe ou o pai, o que a vida disser; no desenho, quem cuida. */
const quem = (e: Encenada) => adulto(e, e.ator ? [e.ator, 'mae', 'pai', 'avo'] : undefined);
const mesa = (q: Quadro, x: number, y: number, w: number): void => objeto(q, x, y, w, 24, (o) => { o.ret(0, 0, w, 4, 11); o.ret(0, 3, w, 2, 12); o.ret(4, 5, 4, 19, 12); o.ret(w - 8, 5, 4, 19, 12); });
const cracha = (mulher: boolean) => (o: Quadro): void => { o.ret(0, 0, 34, 20, 10); o.ret(1, 1, 32, 18, 20); escrever(o, 2, 3, mulher ? 'GOLEIRA' : 'GOLEIRO', 16); o.elipse(7, 13, 3, 3, 9); o.px(6, 13, 0); o.px(8, 13, 0); o.ret(13, 11, 13, 1, 26); o.ret(13, 14, 9, 1, 26); };
/** O pote com as moedas: o que já tem dentro é o que se juntou. */
const pote = (q: Quadro, x: number, y: number, cheio: number): void => objeto(q, x, y, 18, 23, (o) => { o.ret(1, 4, 16, 19, 28); o.ret(0, 0, 18, 4, 16); for (let i = 0; i < cheio; i++) o.ret(3 + (i % 4) * 3, 19 - (i >> 2) * 3, 3, 2, i % 3 ? 19 : 18); o.ret(2, 5, 1, 16, 6); });
const pizza = (q: Quadro, x: number, y: number, comeram: number): void => objeto(q, x, y, 46, 13, (o) => { o.elipse(23, 7, 22, 6, 11); o.elipse(23, 6, 20, 5, 19); for (let i = 0; i < 9; i++) o.ret(6 + i * 4, 4 + (i % 3) * 2, 3, 2, i < 5 ? 16 : 22); if (comeram) { for (let i = 0; i < 13; i++) o.ret(23 + i, 6, 22 - i, 1 + (i >> 2), 6); } });

/** Terça, duas da tarde, e a caixa do trabalho em cima da mesa. */
export const tercaEmCasa: Cenario = (q, e) => {
  const { t } = e; const { papel, ap } = quem(e); const caido = { ...ap, estado: 'exausto' as const };
  if (e.quando === 'antes') {
    cozinha(q, e, false);
    objeto(q, 66, 74, 24, 21, (o) => { o.ret(0, 0, 24, 21, 6); o.ret(0, 0, 24, 7, 16); escrever(o, 4, 1, 'TER', 6); escrever(o, 4, 10, '14H', 2); });
    const suspira = t % 40 > 28; const jm = naCadeira(q, caido, 126, 148, { queixo: [0, suspira ? 4 : 2], bracos: [[-50, 158], [30, -70]], maosNoRosto: true, rosto: { vira: -1, olha: 1, pisca: suspira, expr: 'dor' } });
    mesa(q, 78, 130, 84);
    objeto(q, 84, 110, 31, 21, (o) => { o.ret(0, 5, 31, 16, 10); o.ret(0, 5, 31, 2, 9); o.ret(3, 12, 10, 3, 12); o.ret(4, 0, 8, 6, 16); o.ret(12, 2, 2, 3, 16); o.ret(18, 1, 2, 5, 22); o.ret(15, 0, 4, 2, 23); o.ret(20, 1, 5, 2, 23); o.ret(22, 3, 7, 3, 4); });
    const j = gente(q, escolar(e.eu, e), { lado: 1, bracos: [[-14, 20], [20, 40]], rosto: { vira: 3, olha: t % 44 < 24 ? 0 : 1, expr: 'susto' } }, 48, 153); objeto(q, 24, 138, 15, 16, (o) => { o.ret(0, 2, 15, 14, 26); o.ret(3, 0, 9, 3, 25); o.ret(3, 9, 9, 5, 27); });
    return [toque('eu', 48, 153, j, 'Hoje é feriado?'), toque(papel, 126, 148, jm, 'Chegou cedo… Não, quem chegou cedo fui eu.'), { x: 84, y: 108, w: 32, h: 24, fala: 'Doze anos de trabalho cabem numa caixa de sabão em pó.' }];
  }
  if (e.escolha === 0) {
    patio(q, e); const vende = t % 24; const c = gente(q, { ...escolar(alguem('freguesa do brigadeiro', e.eu.idade, true, 'escolar'), e) }, { lado: -1, bracos: [[-62, -84], [10, 20]], rosto: { vira: -2, olha: 1, expr: 'riso' } }, 156, 150); const d = gente(q, { ...escolar(alguem('fregues dois', e.eu.idade, false, 'escolar'), e) }, { lado: -1, bracos: [[-10, 20], [40, 150]], maosNoRosto: true, rosto: { vira: -1, expr: 'riso' } }, 178, 144);
    const j = gente(q, escolar(e.eu, e), { bracos: [[-40, -70], [66, 88]], rosto: { vira: 2, expr: 'sorriso', fala: t % 6 < 3 } }, 68, 152); objeto(q, 80, 132, 54, 22, (o) => { o.ret(0, 0, 54, 4, 6); o.ret(0, 4, 54, 18, 10); escrever(o, 11, 10, 'R$ 2', 16, 1); });
    const sobra = Math.max(2, 10 - (t >> 4)); for (let i = 0; i < sobra; i++) { q.elipse(86 + (i % 5) * 9, 129 - (i > 4 ? 5 : 0), 3, 3, 0); q.elipse(86 + (i % 5) * 9, 129 - (i > 4 ? 5 : 0), 2, 2, 13); q.px(85 + (i % 5) * 9, 127 - (i > 4 ? 5 : 0), i % 2 ? 16 : 19); }
    if (vende < 14) { const k = vende / 14; q.elipse(Math.round(140 - k * 62), Math.round(112 - Math.sin(k * Math.PI) * 18), 3, 3, 18); q.elipse(Math.round(140 - k * 62), Math.round(112 - Math.sin(k * Math.PI) * 18), 2, 2, 19); }
    return [toque('eu', 68, 152, j, 'Dois reais. Fiado só para maior de noventa anos, com os pais.'), toque('', 156, 150, c, 'Tem de colher?'), toque('', 178, 144, d, 'Mmmf.')];
  }
  if (e.escolha === 1) {
    sala(q, e, 0); const jm = naCadeira(q, ap, 124, 148, { bracos: [[-60, -88 - balanco(t, 4) * 8], [30, -60]], rosto: { vira: -2, olha: 1, expr: 'serio', fala: t % 6 < 2 } }); const j = naCadeira(q, e.eu, 62, 148, { tronco: 4, bracos: [[-20, 60], [46, 110]], rosto: { vira: 2, olha: 1, expr: 'foco' } }); mesa(q, 38, 130, 112);
    objeto(q, 64, 82, 54, 48, (o) => { o.ret(0, 0, 54, 48, 20); o.ret(0, 0, 54, 2, 16); const linhas: readonly (readonly [string, string])[] = [['LUZ', '140'], ['GÁS', '110'], ['ALUGUEL', '900'], ['FEIRA', '?']]; linhas.slice(0, 1 + Math.min(3, t >> 3)).forEach(([a, b], i) => { escrever(o, 3, 6 + i * 10, a, 2); escrever(o, 39, 6 + i * 10, b, 16); o.ret(2, 13 + i * 10, 50, 1, 27); }); });
    return [toque('eu', 62, 148, j, 'E se a gente tirar o gás e comer biscoito?'), toque(papel, 124, 148, jm, 'Esta linha é a luz. Esta é a teimosia.'), { x: 64, y: 82, w: 54, h: 48, fala: 'A FEIRA está com um ponto de interrogação.' }];
  }
  if (e.escolha === 2) {
    quarto(q, e); const k = Math.min(1, t / 26); const j = naCadeira(q, escolar(e.eu, e), 82, 146, { tronco: 10, bracos: [k < 0.5 ? [-60, -96] : [-20, 50], [34, 30]], rosto: { vira: 1, olha: 1, expr: t % 40 < 26 ? 'vergonha' : 'choro' } });
    objeto(q, 92, 139, 24, 13, (o) => { o.ret(0, 4, 24, 9, 16); o.ret(0, 10, 24, 3, 6); o.ret(2, 1, 9, 4, 1); o.ret(13, 5, 7, 2, 6); });
    // O bilhete inteiro, depois dobrado em quatro, depois dentro do tênis.
    if (k < 0.5) objeto(q, 32, j.maos[0][1] - 20, 40, 24, (o) => { o.ret(0, 0, 40, 24, 6); escrever(o, 4, 3, 'PASSEIO', 26); o.elipse(30, 16, 5, 5, 25); o.ret(22, 16, 17, 1, 19); escrever(o, 4, 13, '40', 16); });
    else objeto(q, Math.round(124 - k * 22), Math.round(104 + k * 32), 13, 8, (o) => { o.ret(0, 0, 13, 8, 6); o.ret(6, 0, 1, 8, 4); o.ret(0, 4, 13, 1, 4); });
    if (t > 34) { ceu(q, 0, t, false); objeto(q, 104, 62, 62, 34, (o) => { o.ret(0, 0, 62, 34, 28); o.ret(0, 24, 62, 10, 4); o.ret(4, 8, 48, 17, 19); for (let i = 0; i < 4; i++) { o.ret(8 + i * 11, 11, 8, 6, 27); o.elipse(12 + i * 11, 15, 2, 2, 9); } o.elipse(15, 26, 3, 3, 1); o.elipse(42, 26, 3, 3, 1); }); }
    return [toque('eu', 82, 146, j, 'Dor de barriga. Muita. Pode ir, gente.'), { x: 92, y: 138, w: 26, h: 14, fala: 'Número 34. Cabe um pé e um segredo.' }];
  }
  ceu(q, 96, t, false, 'claro'); casinha(q, 18, 100, 46, 20, 9, 16, false); casinha(q, 142, 100, 42, 28, 27, 12, false); q.ret(0, 98, q.w, 62, 11); for (let i = 0; i < 40; i++) q.ret((i * 53) % 200, 102 + ((i * 29) % 56), 3, 1, 12);
  objeto(q, 104, 82, 72, 58, (o) => { o.ret(0, 0, 72, 3, 6); o.ret(0, 0, 3, 58, 6); o.ret(69, 0, 3, 58, 6); for (let x = 9; x < 69; x += 6) for (let y = 5; y < 56; y += 3) o.px(x, y, 5); });
  const f = (t % 26) / 26; const gol = f > 0.55; const jm = gol ? gente(q, ap, { tronco: -74, cabeca: -90, quadril: 10, pernas: [[70, 90], [50, 80]], bracos: [[-130, -150], [-100, -110]], rosto: { expr: 'susto' } }, 152, 144) : gente(q, ap, { pernas: [[-22, 10], [22, -10]], bracos: [[-80, -110], [80, 110]], rosto: { vira: -2, olha: 1, expr: 'foco' } }, 140, 144);
  if (!gol) { objeto(q, 123, jm.cabeca[1] + 14, 34, 20, cracha(ap.mulher)); }
  const j = gente(q, e.eu, { lado: 1, pernas: [[-10, 0], f < 0.3 ? [60, 40] : [10, 0]], bracos: gol ? [[-110, -120], [110, 120]] : [[-50, -70], [50, 70]], rosto: { vira: 3, expr: gol ? 'riso' : 'foco' } }, 56, 152);
  const b = Math.min(1, f / 0.55); q.elipse(Math.round(74 + b * 42), Math.round(146 - b * 38), 5, 5, 0); q.elipse(Math.round(74 + b * 42), Math.round(146 - b * 38), 4, 4, 6); q.px(Math.round(74 + b * 42), Math.round(146 - b * 38), 1);
  if (gol) balao(q, 62, 72, 'NOVE!', 16, 2);
  return [toque('eu', 56, 152, j, 'Está em período de experiência.'), toque(papel, 142, 144, jm, 'Esse foi falta! Chama o sindicato!')];
};

/** O bilhete que ficou na palmilha: a cama, o tênis velho e, no sábado, a laje. */
export const bilheteNoTenis: Cenario = (q, e) => {
  const { t } = e; const { papel, ap } = quem(e);
  const bilhete = (x: number, y: number): void => objeto(q, x, y, 42, 27, (o) => { o.ret(0, 0, 42, 27, 6); o.ret(20, 0, 1, 27, 4); o.ret(0, 13, 42, 1, 4); escrever(o, 3, 3, 'EXCURSÃO', 26); escrever(o, 3, 17, 'R$ 40', 16); });
  if (e.quando === 'antes' || e.escolha === 0) {
    quarto(q, e); camaDeLado(q, 30, 146, 104, 26); const riem = e.quando === 'depois' && t > 30;
    const jm = naCadeira(q, ap, 82, 146, { queixo: [0, riem ? 0 : 2], bracos: [[-30, 60], [46, 120]], rosto: { vira: riem ? 3 : 1, olha: riem ? 0 : 1, expr: riem ? 'riso' : 'dor' } }, 20); bilhete(94, 92);
    if (e.quando === 'antes') objeto(q, 42, 142, 22, 12, (o) => { o.ret(0, 3, 22, 9, 16); o.ret(0, 9, 22, 3, 6); o.ret(2, 0, 9, 4, 1); o.ret(16, 7, 4, 3, 9); });
    const j = gente(q, e.eu, { lado: -1, bracos: [[-20, 50], [20, riem ? 40 : 150]], maosNoRosto: !riem, rosto: { vira: -3, olha: riem ? 0 : -1, expr: riem ? 'riso' : 'vergonha' } }, 154, 153); if (!riem) gota(q, j.cabeca[0] + 13, j.cabeca[1] - 6, t);
    return [toque(papel, 82, 146, jm, riem ? 'Mente igualzinho. Até a orelha mexe.' : 'Dois anos. Dentro do tênis.'), toque('eu', 154, 153, j, e.quando === 'antes' ? 'Isso aí… é de outro tênis.' : 'Era chato. Só tinha estrela.'), { x: 94, y: 92, w: 42, h: 27, fala: 'No verso, com lápis: “não precisa”.' }];
  }
  q.ret(0, 0, q.w, q.h, 25); for (let i = 0; i < 60; i++) { const x = (i * 71) % 200; const y = (i * 37) % 112; q.px(x, y, (t + i * 3) % 30 < 3 ? 25 : i % 4 ? 5 : 20); if (i % 11 === 0) { q.px(x + 1, y, 20); q.px(x - 1, y, 20); q.px(x, y - 1, 20); q.px(x, y + 1, 20); } }
  const pontos = [[62, 76], [78, 66], [92, 78], [110, 70], [124, 84], [106, 96]] as const; const n = Math.min(5, t >> 3); for (let i = 0; i < n; i++) q.linha(pontos[i]![0], pontos[i]![1], pontos[i + 1]![0], pontos[i + 1]![1], 27); for (const [x, y] of pontos) { q.elipse(x, y, 1, 1, 20); }
  const r = t % 70; if (r < 12) q.linha(176 - r * 4, 62 + r * 2, 184 - r * 4, 58 + r * 2, 6);
  q.ret(0, 120, q.w, 40, 3); q.ret(0, 120, q.w, 2, 4); for (let x = 0; x < 200; x += 40) q.ret(x, 122, 1, 38, 2); objeto(q, 30, 138, 142, 14, (o) => { o.ret(0, 0, 142, 14, 16); for (let i = 0; i < 142; i += 12) o.ret(i, 0, 5, 14, 20); });
  const jm = naCadeira(q, ap, 72, 150, { tronco: -18, queixo: [-2, -2], bracos: [[-60, -20], [126, 140 + balanco(t, 3) * 6]], rosto: { vira: 2, olha: -1, expr: 'sorriso', fala: t % 8 < 4 } }, 4); const j = naCadeira(q, e.eu, 126, 150, { tronco: -16, queixo: [-2, -2], bracos: [[-40, -10], [60, 20]], rosto: { vira: -1, olha: -1, expr: 'riso' } }, 4);
  return [toque(papel, 72, 150, jm, 'Aquela ali é a Panela de Pressão.'), toque('eu', 126, 150, j, 'Aquela ali é um avião.'), { x: 56, y: 60, w: 74, h: 42, fala: 'Constelação oficial desta laje.' }];
};

/** A padaria, e o papelão que caiu da carteira. */
export const crachaNaCarteira: Cenario = (q, e) => {
  const { t } = e; const { papel, ap } = quem(e);
  const renova = e.quando === 'depois' && e.escolha === 0;
  parede(q, RODAPE, 'lisa', 20, 9); chao(q, RODAPE, 'ladrilho', 6, 9); for (const y of [72, 90]) { q.ret(112, y, 74, 2, 12); for (let i = 0; i < 6; i++) objeto(q, 114 + i * 12, y - 8, 10, 8, (o) => { o.elipse(5, 5, 5, 3, i % 2 ? 10 : 18); o.linha(3, 3, 5, 6, 11); }); }
  objeto(q, 108, 112, 78, 44, (o) => { o.ret(0, 0, 78, 5, 11); o.ret(0, 5, 78, 39, 12); o.ret(4, 9, 70, 20, 28); for (let i = 0; i < 6; i++) o.elipse(10 + i * 11, 23, 4, 4, i % 2 ? 19 : 18); o.ret(4, 28, 70, 1, 6); escrever(o, 20, 34, 'PADARIA', 20); });
  if (renova) {
    const jm = gente(q, ap, { lado: 1, tronco: 10, bracos: [[-10, 20], [70, 76 + balanco(t, 1) * 5]], rosto: { vira: 2, olha: 1, expr: 'riso' } }, 86, 152); objeto(q, 106, 96, 30, 17, (o) => { o.ret(0, 0, 30, 17, 10); for (let i = 0; i < Math.min(20, t); i++) o.px(5 + i, 10 + Math.round(Math.sin(i) * 2), 26); });
    const j = gente(q, e.eu, { lado: 1, bracos: [[-10, 40], [36, 60]], rosto: { vira: 2, expr: 'riso', fala: t % 6 < 3 } }, 48, 154); objeto(q, 48, 131, 34, 20, cracha(ap.mulher));
    return [toque('eu', 48, 154, j, 'Multa de dez figurinhas. Raras.'), toque(papel, 86, 152, jm, 'E o décimo terceiro?')];
  }
  const finge = e.quando === 'depois'; const cai = Math.min(1, t / 10);
  const jm = gente(q, ap, { lado: finge ? 1 : 0, bracos: finge ? [[-20, 60], [30, 120]] : [[-40, 80], [44, -70]], rosto: { vira: finge ? 2 : -1, olha: 1, expr: finge ? 'vergonha' : 'susto' } }, 86, 152); objeto(q, jm.maos[1][0] - 7, jm.maos[1][1] - 5, 15, 10, (o) => { o.ret(0, 0, 15, 10, 12); o.ret(7, 0, 1, 10, 13); });
  if (!finge) objeto(q, 92, Math.round(108 + cai * 28), 34, 20, cracha(ap.mulher));
  const j = gente(q, e.eu, { lado: finge ? 1 : 1, bracos: [[-14, 20], [14, -20]], rosto: { vira: finge ? -3 : 3, olha: finge ? -1 : 1, expr: finge ? 'choro' : 'susto' } }, 46, 154); if (finge) { gota(q, j.cabeca[0] - 6, j.cabeca[1] + 2, t); coracao(q, 86, 84 - ((t >> 2) % 5)); }
  return [toque('eu', 46, 154, j, finge ? 'Nossa, que sonho bonito. De creme, né?' : 'Essa letra é minha.'), toque(papel, 86, 152, jm, finge ? '(Atrás da identidade. Onde sempre esteve.)' : 'Isso aqui… é documento.'), { x: 90, y: 104, w: 34, h: 54, fala: `GOLEIR${ap.mulher ? 'A' : 'O'}. TITULAR. Assinado: a diretoria.` }];
};

/** O pote que ninguém gastou. */
export const poteDeBrigadeiro: Cenario = (q, e) => {
  const { t } = e; const { papel, ap } = quem(e); const toques0: Toque[] = [];
  if (e.quando === 'depois' && e.escolha === 0) {
    sala(q, e, 0); const come = t > 24; const outros = ['pai', 'irmao', 'avo'].filter((p) => p !== papel).map((p) => [p, e.quem(p)] as const).filter((x) => x[1] && x[1].idade >= 3).slice(0, 2);
    outros.forEach(([p, a], i) => { const x = outros.length > 1 ? 84 + i * 26 : 97; const jo = gente(q, a!, { bracos: [[-40, 60], come ? [44, 158] : [50, 100]], maosNoRosto: come, rosto: { vira: i ? -1 : 1, olha: 1, expr: 'riso' } }, x, 138); toques0.push(toque(p, x, 138, jo, i ? 'Essa fatia já tinha dono.' : 'Quem fez a conta? Eu quero contratar.')); });
    const jm = naCadeira(q, ap, 128, 148, { bracos: [come ? [-40, -158] : [-62, -96], [20, -40]], maosNoRosto: come, rosto: { vira: -2, olha: 1, expr: 'riso' } }); const j = naCadeira(q, e.eu, 64, 148, { bracos: [[-20, 40], come ? [44, 158] : [60, 96]], maosNoRosto: come, rosto: { vira: 2, olha: 1, expr: 'riso' } }); mesa(q, 36, 130, 124); pizza(q, 74, 119, come ? 1 : 0);
    if (come) for (const [x, y] of [j.maos[1], jm.maos[0]]) objeto(q, x - 5, y - 4, 11, 8, (o) => { for (let i = 0; i < 8; i++) o.ret(i >> 1, i, 11 - i, 1, i < 2 ? 11 : 19); o.ret(4, 3, 2, 2, 16); }); pote(q, 141, 107, 0);
    return [toque('eu', 64, 148, j, 'O patrocínio é meu. A borda é minha.'), toque(papel, 128, 148, jm, 'Ao brigadeiro!'), { x: 74, y: 116, w: 46, h: 18, fala: 'Fronteira da calabresa. Respeite.' }, ...toques0];
  }
  cozinha(q, e, false); q.ret(74, 96, 34, 3, 12); pote(q, 82, 73, 14); if (t % 20 < 6) { q.px(103, 72, 20); q.px(105, 70, 6); q.px(80, 76, 20); }
  const conta = e.quando === 'depois'; const jm = gente(q, ap, { lado: conta ? 1 : -1, bracos: conta ? [[-120, -150], [60, 100 + balanco(t, 2) * 14]] : [[-112, -140], [14, -20]], rosto: { vira: conta ? 3 : -1, expr: conta ? 'riso' : 'sorriso', fala: t % 6 < 3 } }, 112, 152);
  const j = gente(q, e.eu, { lado: 1, bracos: [[-14, 20], conta ? [40, 158] : [20, 40]], maosNoRosto: conta, rosto: { vira: 3, olha: -1, expr: conta ? 'vergonha' : 'susto' } }, 54, 154); if (conta) { const v = gente(q, alguem('visita do pote', 58, true, 'florido'), { lado: -1, bracos: [[-40, -150], [40, 150]], rosto: { vira: -2, expr: 'riso' } }, 160, 152); balao(q, 132, 66, String(12 + (Math.floor(t / 10) % 9) * 12), 16, 2); return [toque('', 160, 152, v, 'Duzentos brigadeiros? Numa manhã?'), toque(papel, 112, 152, jm, `Duzentos! E sozinh${e.eu.mulher ? 'a' : 'o'}, deste tamanho!`), toque('eu', 54, 154, j, 'Foram doze.')]; }
  return [toque('eu', 54, 154, j, 'Vocês nem usaram?'), toque(papel, 112, 152, jm, 'Esse dinheiro não era para gastar. Era para olhar.'), { x: 80, y: 72, w: 24, h: 26, fala: 'Vinte e quatro reais. Conferidos uma vez por mês.' }];
};

/** A televisão da sala: a hora em que ela sai, a de papel que fica no lugar, a do vizinho pela janela, e a volta. */
import { EPOCAS } from '../epoca.ts';
import type { Aparencia } from '../gente.ts';
import { escrever } from '../letras.ts';
import { objeto, sofa } from '../moveis.ts';
import type { Quadro } from '../quadro.ts';
import { balao, escolar, naCadeira } from './lugares.ts';
import { adulto, alguem, balanco, coracao, entre, gente, gota, sala, toque, vai, type Cenario, type Encenada, type Toque } from './pecas.ts';

/** A novela, o jogo ou o chuvisco, conforme o que está passando. */
function tela(o: Quadro, x: number, y: number, w: number, h: number, t: number, passa: 'novela' | 'gol' | 'nada'): void {
  o.ret(x, y, w, h, passa === 'nada' ? 1 : passa === 'gol' ? 22 : 30);
  if (passa === 'gol') { o.ret(x, y + (h >> 1), w, 1, 6); const bx = x + 2 + ((t * 2) % (w - 4)); o.ret(bx, y + 3 + (t % 6), 2, 2, 6); }
  if (passa === 'novela') { o.ret(x + 3, y + h - 8, 7, 8, 16); o.elipse(x + 6, y + h - 11, 3, 3, 9); o.ret(x + w - 10, y + h - 8, 7, 8, 27); o.elipse(x + w - 7, y + h - 11, 3, 3, 12); if (t % 8 < 4) o.ret(x + (w >> 1) - 1, y + 2, 3, 3, 31); }
}
/** De 2000 em diante a televisão é fina; antes, é a caixa de tubo com os botões do lado. */
const fina = (e: Encenada): boolean => EPOCAS.indexOf(e.ctx.era) >= EPOCAS.indexOf('telas');
function aparelho(q: Quadro, e: Encenada, x: number, y: number, passa: 'novela' | 'gol' | 'nada' = 'nada'): void {
  if (fina(e)) objeto(q, x, y, 40, 30, (o) => { o.ret(0, 0, 40, 25, 1); tela(o, 2, 2, 36, 20, e.t, passa); o.px(36, 23, e.t % 8 < 4 ? 16 : 15); o.ret(17, 25, 6, 3, 1); o.ret(11, 28, 18, 2, 2); });
  else objeto(q, x, y, 40, 30, (o) => { o.ret(0, 0, 40, 30, 12); o.ret(0, 0, 40, 2, 11); tela(o, 3, 4, 26, 22, e.t, passa); o.ret(32, 6, 5, 2, 19); o.elipse(34, 14, 2, 2, 5); o.elipse(34, 21, 2, 2, 5); });
}
/** A televisão de papel: giz de cera, antena de palito e um canal só. */
export const tvDePapel = (q: Quadro, x: number, y: number): void => {
  q.linha(x + 13, y, x + 6, y - 9, 12); q.linha(x + 14, y, x + 21, y - 10, 12);
  objeto(q, x, y, 28, 21, (o) => { o.ret(0, 0, 28, 21, 6); o.ret(2, 2, 24, 17, 11); o.ret(4, 4, 15, 13, 28); o.elipse(8, 8, 2, 2, 19); o.ret(4, 13, 15, 4, 23); o.ret(12, 9, 1, 4, 0); o.ret(11, 8, 3, 1, 16); o.ret(21, 5, 3, 2, 16); o.ret(21, 9, 3, 2, 22); o.ret(21, 13, 3, 2, 26); });
};
/** O lugar dela: o quadrado claro na parede, o móvel vazio e a antena. */
function vazio(q: Quadro, x: number, comPapel: boolean): void {
  objeto(q, x - 3, 104, 46, 18, (o) => { o.ret(0, 0, 46, 4, 11); o.ret(0, 4, 46, 2, 12); o.ret(3, 6, 4, 12, 12); o.ret(39, 6, 4, 12, 12); });
  q.ret(x + 2, 70, 36, 30, 6); q.trama(x + 2, 70, 36, 30, 5, 4);
  if (comPapel) tvDePapel(q, x + 6, 76);
  else { q.linha(x + 18, 103, x + 10, 92, 3); q.linha(x + 21, 103, x + 30, 91, 3); q.ret(x + 15, 101, 9, 3, 1); }
}
const visita = (e: Encenada): Aparencia => escolar(alguem('colega do trabalho de ciencias', e.eu.idade, !e.eu.mulher, 'escolar'), e);

export const aTvFoiEmbora: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = []; const { papel, ap } = adulto(e); sala(q, e, 0);
  if (e.quando === 'antes') {
    const p = balanco(t, 3) * 12; const k = Math.round(Math.sin(t / 4) * 2); vazio(q, 88, false);
    const homem = (n: number): Aparencia => alguem(`quem leva a tv ${n}`, 38 + n * 9, false, 'camiseta');
    const j1 = gente(q, homem(1), { lado: -1, pernas: [[p, 0], [-p, 0]], bracos: [[-70, -84], [-66, -80]], rosto: { vira: -2, olha: 1, expr: 'foco' } }, 74 + k, 152);
    const j2 = gente(q, homem(2), { lado: 1, pernas: [[-p, 0], [p, 0]], bracos: [[70, 84], [66, 80]], rosto: { vira: 2, olha: 1, expr: 'foco' } }, 22 + k, 152);
    aparelho(q, e, 28 + k, 112 + (t % 6 < 3 ? 0 : 1)); q.linha(34 + k, 142, 26 + k, 156, 1); q.ret(24 + k, 155, 4, 2, 1);
    const ja = gente(q, ap, { lado: -1, bracos: [[-60, -140 + balanco(t, 4) * 10], [20, -20]], rosto: { vira: -2, olha: 0, expr: 'sorriso' } }, 148, 148);
    const j = gente(q, e.eu, { lado: -1, bracos: [[-54, -70], [20, -20]], rosto: { vira: -3, olha: 0, expr: 'susto' } }, 116, 154); gota(q, ja.cabeca[0] + 12, ja.cabeca[1] - 4, t);
    toques.push(toque('', 74, 152, j1, 'Cuidado com o degrau. Essa pesa.'), toque('', 22, 152, j2, 'Patrão, ainda pega bem?'), toque(papel, 148, 148, ja, 'Foi passear. …Volta gorda, ela.'), toque('eu', 116, 154, j, 'A antena ficou. Ela vai voltar para buscar a antena?')); return toques;
  }
  if (e.escolha === 0) {
    vazio(q, 84, true); sofa(q, 26, 150, 58, 26, 25, 27);
    const ja = naCadeira(q, ap, 44, 148, { bracos: [[-30, 50], [40, 150]], maosNoRosto: true, rosto: { vira: 2, olha: -1, expr: t % 40 < 26 ? 'sorriso' : 'riso' } });
    const j = gente(q, e.eu, { lado: -1, bracos: [[-110, -130 + balanco(t, 2) * 12], [30, 40]], rosto: { vira: -2, expr: 'riso', fala: t % 6 < 4 } }, 154, 152); balao(q, 155, 88, 'BOA NOITE!', 26, 1);
    if (t > 20) coracao(q, 66, 92 - ((t >> 1) % 10), 16);
    toques.push(toque(papel, 44, 148, ja, 'Aumenta um pouquinho.'), toque('eu', 154, 152, j, 'E agora, o tempo: amanhã faz domingo.'), { x: 88, y: 68, w: 32, h: 32, fala: 'Tem um canal. Passa tudo nele.' }); return toques;
  }
  if (e.escolha === 1) {
    vazio(q, 24, false); objeto(q, 104, 52, 66, 50, (o) => { o.ret(0, 0, 66, 50, 12); o.ret(3, 3, 60, 44, 25); o.ret(9, 14, 48, 33, 1); o.ret(13, 18, 40, 29, 20); tela(o, 22, 25, 22, 15, t, 'novela'); o.ret(20, 23, 26, 2, 12); o.ret(20, 40, 26, 2, 12); o.ret(32, 3, 2, 44, 12); });
    const jp = gente(q, ap, { lado: 1, bracos: [[-20, 20], [60, 166]], maosNoRosto: true, rosto: { vira: 2, olha: -1, expr: 'foco' } }, 150, 152); const j = gente(q, e.eu, { lado: 1, bracos: [[-20, 30], [60, 160]], maosNoRosto: true, rosto: { vira: 2, olha: -1, expr: t % 30 < 20 ? 'foco' : 'susto' } }, 112, 154);
    balao(q, 62, 78, 'SHHH', 3, 1);
    toques.push(toque(papel, 150, 152, jp, 'Ele vai contar que o filho é dele. Escuta.'), toque('eu', 112, 154, j, 'Aquela é a nossa. Conheço o chiado.')); return toques;
  }
  vazio(q, 82, false); const ja = gente(q, ap, { lado: -1, bracos: [[-20, 20], [20, -20]], rosto: { vira: -2, olha: 0, expr: t % 36 < 24 ? 'serio' : 'sorriso' } }, 148, 150);
  const j = gente(q, e.eu, { lado: 1, queixo: [0, t % 36 < 24 ? -2 : 1], bracos: [[-40, 60], [40, -60]], rosto: { vira: t % 36 < 24 ? -2 : 2, olha: t % 36 < 24 ? -1 : 0, expr: t % 36 < 24 ? 'sorriso' : 'vergonha' } }, 48, 153);
  toques.push(toque('eu', 48, 153, j, 'Só passava coisa chata. (Passava o desenho das cinco.)'), toque(papel, 148, 150, ja, '(Fez que acreditou. Muito bem feito.)')); return toques;
};

export const oCanalUnico: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = []; const col = visita(e); sala(q, e, 0);
  if (e.quando === 'antes') {
    vazio(q, 84, true); const jc = gente(q, col, { lado: 1, bracos: [[-20, 30], [70, 100]], rosto: { vira: 2, olha: -1, expr: 'susto' } }, 58, 152); const j = gente(q, e.eu, { lado: -1, bracos: [[-20, 30], [40, 160]], maosNoRosto: true, rosto: { vira: -2, olha: 1, expr: 'vergonha' } }, 150, 152);
    balao(q, 46, 86, 'QUE CANAL?', 26, 1); gota(q, j.cabeca[0] - 12, j.cabeca[1] - 4, t);
    toques.push(toque('', 58, 152, jc, '(Não está rindo. Está olhando de verdade.)'), toque('eu', 150, 152, j, '(Por que eu não fechei a porta da sala?)'), { x: 88, y: 66, w: 32, h: 34, fala: 'O giz desbotou. O canal é o mesmo.' }); return toques;
  }
  if (e.escolha === 0) {
    // o jornal: a cabeça de quem joga dentro da moldura de papel
    sofa(q, 118, 152, 54, 26, 25, 27); const jc = naCadeira(q, col, 146, 150, { bracos: [[-40, 60], [40, t % 8 < 4 ? -60 : -90]], rosto: { vira: -2, olha: 0, expr: 'riso', fala: t % 8 < 4 } });
    const j = gente(q, e.eu, { bracos: [[-60, -140], [60, 140]], rosto: { vira: t % 30 < 15 ? 2 : -1, expr: 'riso', fala: t % 6 < 4 } }, 64, 152);
    const [cx, cy] = j.cabeca; for (const [x, y, w, h] of [[-26, -24, 52, 6], [-26, 16, 52, 6], [-26, -24, 6, 46], [18, -24, 8, 46]] as const) q.ret(cx + x, cy + y, w, h, 11); q.ret(cx - 27, cy - 25, 54, 1, 0); q.ret(cx - 27, cy + 22, 54, 1, 0); q.ret(cx - 27, cy - 25, 1, 48, 0); q.ret(cx + 26, cy - 25, 1, 48, 0); for (const [d, k] of [[-14, 16], [-4, 22], [6, 26]] as const) q.ret(cx + 20, cy + d, 4, 4, k);
    q.linha(cx, cy - 25, cx - 9, cy - 38, 12); q.linha(cx + 1, cy - 25, cx + 10, cy - 39, 12);
    toques.push(toque('eu', 64, 152, j, 'Urgente: a lição de ciências continua sem ser feita.'), toque('', 146, 150, jc, 'Agora o comercial! Faz o comercial!')); return toques;
  }
  const k = entre(t, 6, 30); vazio(q, 84, k < 0.3); const jc = gente(q, col, { lado: 1, bracos: [[-20, 20], [20, -20]], rosto: { vira: 2, olha: 1, expr: 'vergonha' } }, 48, 152);
  const j = gente(q, e.eu, { lado: -1, bracos: [[-64, -96], [-30, -60]], rosto: { vira: -2, olha: 1, expr: 'serio' } }, 142, 152); if (k >= 0.3) objeto(q, j.maos[0][0] - 7, j.maos[0][1] - 6, 15, 11, (o) => { o.ret(0, 0, 15, 11, 6); o.ret(0, 5, 15, 1, 4); o.ret(2, 2, 5, 3, 28); o.ret(9, 7, 4, 3, 11); });
  toques.push(toque('eu', 142, 152, j, '(Dobrou em quatro. Com cuidado.)'), toque('', 48, 152, jc, 'Eu não ia contar para ninguém…')); return toques;
};

export const oSofaDoVizinho: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = []; const { papel, ap } = adulto(e); const viz = alguem('vizinho que comprou a tv', 57, false, 'regata');
  if (e.quando === 'antes' || e.escolha === 1) {
    const ouve = e.quando === 'depois'; sala(q, e, 0); vazio(q, 22, false);
    objeto(q, 98, 50, 72, 54, (o) => {
      o.ret(0, 0, 72, 54, 12); o.ret(3, 3, 66, 48, 25); tela(o, 44, 24, 24, 16, t, 'gol'); o.ret(42, 22, 28, 2, 12); o.ret(42, 40, 28, 2, 12);
      // o vizinho debruçado na janela dele: a moldura corta o corpo
      if (!ouve) gente(o, viz, { bracos: [[-40, 60], [60, t % 6 < 3 ? 150 : 176]], rosto: { vira: -1, olha: 1, expr: 'riso', fala: true } }, 20, 76, false, 0);
      o.ret(0, 51, 72, 3, 11);
    });
    if (!ouve) { balao(q, 66, 70, 'CABE MAIS TRÊS!', 26, 1); toques.push({ x: 100, y: 62, w: 38, h: 40, fala: 'Final é final! Traz a pipoca!' }); }
    const j = gente(q, e.eu, { lado: 1, bracos: ouve ? [[-130, -160], [130, 160]] : [[-20, 20], [40, 60]], rosto: { vira: 2, olha: -1, expr: ouve ? 'riso' : 'susto' } }, 80, 152); const ja = gente(q, ap, { lado: 1, bracos: ouve ? [[-120, -160], [120, 160]] : [[-20, 30], [50, 160]], maosNoRosto: !ouve, rosto: { vira: 2, olha: -1, expr: ouve ? 'riso' : 'vergonha' } }, 40, 150);
    if (ouve) balao(q, 76, 72, 'GOOOL!', 16, 2);
    toques.push(toque('eu', 80, 152, j, ouve ? 'O grito chegou antes da imagem!' : 'Dá para ir de meia?'), toque(papel, 40, 150, ja, ouve ? 'Eu vi pelo barulho. Foi bonito.' : 'É a nossa. A dele era menor.')); return toques;
  }
  sala(q, { ...e, ctx: { ...e.ctx, nivel: 1 } }, 0); objeto(q, 62, 66, 62, 44, (o) => { if (fina(e)) { o.ret(0, 0, 62, 38, 1); tela(o, 2, 2, 58, 32, t, 'gol'); o.ret(27, 38, 8, 4, 1); o.ret(19, 42, 24, 2, 2); return; } o.ret(0, 0, 62, 44, 12); o.ret(0, 0, 62, 2, 11); tela(o, 4, 5, 44, 34, t, 'gol'); o.ret(52, 8, 6, 3, 19); o.elipse(55, 20, 3, 3, 5); o.elipse(55, 31, 3, 3, 5); });
  const pula = (n: number): number => Math.abs(balanco(t + n, 2)) * 4; const fest = (d: number): readonly [readonly [number, number], readonly [number, number]] => [[-140 + d, -165], [140 - d, 165]];
  const jv = gente(q, viz, { bracos: fest(6), rosto: { vira: 1, expr: 'riso', fala: true } }, 40, 148 - pula(1)); const ja = gente(q, ap, { bracos: fest(0), rosto: { vira: -1, expr: 'riso' } }, 148, 148 - pula(3)); const j = gente(q, e.eu, { bracos: fest(10), rosto: { vira: 0, expr: 'riso', fala: true } }, 94, 155 - pula(0));
  for (let i = 0; i < 10; i++) q.ret(36 + ((i * 29 + t * 3) % 130), 112 + ((i * 17 + t * 2) % 36), 2, 2, i % 2 ? 20 : 6);
  toques.push(toque('', 40, 148, jv, 'Ela pega melhor aqui, né? …Desculpa.'), toque(papel, 148, 148, ja, 'Está em boa casa.'), toque('eu', 94, 155, j, 'O risco na beirada ainda é o que eu fiz!')); return toques;
};

/** A televisão que voltou, na mesa dela: a mesma nos dois momentos da história. */
export const aTvNova = (q: Quadro, e: Encenada, passa: 'novela' | 'gol' | 'nada'): void => { aparelho(q, e, 128, 78, passa); objeto(q, 122, 108, 52, 14, (o) => { o.ret(0, 0, 52, 4, 11); o.ret(3, 4, 4, 10, 12); o.ret(45, 4, 4, 10, 12); }); if (!fina(e)) { q.linha(146, 78, 138, 66, 3); q.linha(149, 78, 158, 65, 3); } };
/** A de papel em cima, na moldura, e a nova embaixo, no móvel. */
export const asDuasTvs = (q: Quadro, e: Encenada): void => { objeto(q, 82, 64, 36, 28, (o) => { o.ret(0, 0, 36, 28, 19); o.ret(2, 2, 32, 24, 5); }); tvDePapel(q, 86, 67); aparelho(q, e, 80, 96, 'novela'); objeto(q, 72, 126, 56, 20, (o) => { o.ret(0, 0, 56, 18, 12); o.ret(0, 0, 56, 3, 11); o.ret(4, 6, 22, 9, 13); o.ret(30, 6, 22, 9, 13); o.ret(4, 18, 4, 2, 14); o.ret(48, 18, 4, 2, 14); }); };

export const aTvVoltou: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = []; const { papel, ap } = adulto(e); sala(q, e, 0);
  if (e.quando === 'antes') {
    vazio(q, 92, e.marca('tv_de_papel')); const ja = gente(q, ap, { lado: 1, tronco: 6, pernas: [[-10, 0], [12, 0]], bracos: [[30, 66], [66, 80]], rosto: { vira: 2, olha: 0, expr: 'riso' } }, 44, 150);
    objeto(q, 54, 112, 44, 36, (o) => { o.ret(0, 0, 44, 36, 10); o.ret(0, 0, 44, 3, 9); o.ret(19, 0, 6, 36, 20); escrever(o, 5, 12, 'FRÁGIL', 16, 1); o.ret(5, 22, 10, 8, 11); });
    const j = gente(q, e.eu, { bracos: [[-130, -160 + balanco(t, 1) * 14], [130, 160 - balanco(t, 1) * 14]], rosto: { vira: -2, expr: 'riso' } }, 148, 153 - Math.abs(balanco(t, 2)) * 4);
    toques.push(toque(papel, 44, 150, ja, 'Dez vezes sem juros. E sem comentários.'), toque('eu', 148, 153, j, 'Do tamanho do quadrado!')); return toques;
  }
  if (e.escolha === 2) {
    // a de papel em cima, na moldura; a nova embaixo, no móvel
    asDuasTvs(q, e);
    const ja = gente(q, ap, { lado: 1, bracos: [[-20, 20], [84, 110]], rosto: { vira: 2, olha: -1, expr: 'riso' } }, 50, 152); const j = gente(q, e.eu, { lado: -1, bracos: [[-120, -150], [20, -20]], rosto: { vira: -2, olha: -1, expr: 'sorriso' } }, 148, 153); if (t > 14) coracao(q, 128, 84 - ((t >> 1) % 10), 16);
    toques.push(toque(papel, 50, 152, ja, 'Um pouquinho mais para a esquerda. Aí.'), toque('eu', 148, 153, j, 'Essa não tem prestação.'), { x: 82, y: 62, w: 36, h: 30, fala: 'Continua pegando um canal só.' }); return toques;
  }
  aTvNova(q, e, e.escolha === 0 ? 'gol' : 'novela');
  sofa(q, 28, 152, 84, 26, 25, 27); const ja = naCadeira(q, ap, 50, 150, { bracos: [[-40, 60], e.escolha === 1 ? [70, 90] : [40, 160]], maosNoRosto: e.escolha === 0, rosto: { vira: 2, olha: -1, expr: e.escolha === 0 ? 'susto' : 'sorriso' } }); const j = naCadeira(q, e.eu, 88, 150, { bracos: [[-30, 60], e.escolha === 0 ? [70, 90] : [30, -60]], rosto: { vira: 2, olha: -1, expr: 'riso' } });
  const [mx, my] = e.escolha === 1 ? ja.maos[1] : j.maos[1]; objeto(q, mx - 2, my - 3, 9, 5, (o) => { o.ret(0, 0, 9, 5, 1); o.ret(2, 2, 2, 1, 16); o.ret(5, 2, 2, 1, 6); });
  if (e.escolha === 0) for (let i = 0; i < 3; i++) { const r = vai(6, 26, ((t + i * 5) % 15) / 15); q.linha(Math.round(126 - r), Math.round(86 - r / 3), Math.round(126 - r), Math.round(98 + r / 3), 16); } else coracao(q, 70, 92 - ((t >> 1) % 10), 16);
  toques.push(toque(papel, 50, 150, ja, e.escolha === 0 ? 'ABAIXA ISSO! …Que saudade de gritar isso.' : 'Vê se essa moça não é a mesma de antes.'), toque('eu', 88, 150, j, e.escolha === 0 ? 'O QUÊ?' : 'É. Agora ela é a vilã.'), { x: 128, y: 70, w: 42, h: 40, fala: 'Cheiro de coisa nova e dez parcelas.' }); return toques;
};

import { geladeira, objeto, parede, chao as piso } from '../moveis.ts';
import type { Quadro } from '../quadro.ts';
import { coresDoCabelo, type Aparencia } from '../gente.ts';
import { balao, camaDeLado, naCadeira, quarto } from './lugares.ts';
import { adulto, alguem, balanco, coracao, gente, sala, toque, type Cenario, type Encenada, type Toque } from './pecas.ts';
import { escrever } from '../letras.ts';
import { RODAPE } from '../base.ts';

const BOCA_VERDE = 23;
/** De quem é a doença: a pessoa da cena, ou o adulto que houver. */
const doCaso = (e: Encenada): { papel: string; ap: Aparencia } => adulto(e, [e.ator ?? 'mae', 'mae', 'pai', 'avo']);
/** O quarto 204: o soro que pinga, o aparelho que desenha o coração e a bandeja do almoço. */
function quarto204(q: Quadro, t: number, aflito: boolean): void {
  parede(q, RODAPE, 'lisa', 28, 27); q.ret(0, 90, q.w, 2, 29); piso(q, RODAPE, 'ladrilho', 5, 4);
  objeto(q, 26, 62, 22, 11, (o) => { o.ret(0, 0, 22, 11, 6); escrever(o, 5, 3, '204', 26); });
  objeto(q, 92, 64, 34, 22, (o) => { o.ret(0, 0, 34, 22, 2); o.ret(2, 2, 30, 18, 0); const v = aflito ? 2 : 1; const alt = (i: number): number => { const k = (i + t * v) % 14; return 11 - (k === 5 ? 6 : k === 6 ? -4 : 0); }; for (let i = 0; i < 28; i++) o.linha(2 + i, alt(i), 3 + i, alt(i + 1), aflito ? 16 : 24); });
  q.ret(138, 62, 2, 70, 3); q.ret(132, 62, 14, 2, 3); objeto(q, 130, 65, 12, 17, (o) => { o.ret(0, 0, 12, 17, 28); o.ret(1, 5, 10, 11, 6); }); q.px(136, 83 + (t % 10), 26); q.linha(136, 94, 122, 124, 5);
}
/** Quem está na cama: sentado, encostado no travesseiro, com o lençol até a cintura. */
function deitado(q: Quadro, quem: Aparencia, pose: Parameters<typeof gente>[2], x = 112, emCasa = false): ReturnType<typeof gente> {
  objeto(q, x - 27, 96, 54, 32, (o) => { const [a, b, c] = emCasa ? [12, 11, 10] : [4, 5, 6]; o.ret(0, 0, 54, 32, a); o.ret(3, 3, 48, 26, b); o.ret(0, 0, 54, 2, c); });
  objeto(q, x - 18, 103, 36, 15, (o) => { o.ret(0, 0, 36, 15, 6); o.ret(0, 12, 36, 3, 5); });
  const j = gente(q, emCasa ? quem : { ...quem, roupa: 'hospital', tinta: undefined }, pose, x, 149, false, 0);
  objeto(q, x - 29, 133, 58, 21, (o) => { o.ret(0, 0, 58, 17, emCasa ? 27 : 28); o.ret(0, 0, 58, 5, 6); for (let i = 6; i < 56; i += 10) o.ret(i, 7, 2, 9, emCasa ? 25 : 27); o.ret(0, 17, 58, 4, emCasa ? 12 : 4); });
  return j;
}
const gelatina = (q: Quadro, x: number, y: number, t: number, inteira = true): void => { const b = balanco(t, 2); q.ret(x - 8, y + 6, 17, 2, 0); q.ret(x - 7, y + 6, 15, 1, 6); objeto(q, x - 5 + Math.round(b), y - 1, 11, 7, (o) => { o.ret(1, 0, 9, 2, 24); o.ret(0, 2, 11, 5, 23); if (!inteira) { o.ret(6, 0, 5, 4, 255); } o.px(2, 1, 6); }); };
const verde = (q: Quadro, [x, y]: readonly [number, number]): void => { q.ret(x - 4, y + 5, 2, 2, BOCA_VERDE); q.ret(x + 3, y + 5, 2, 2, BOCA_VERDE); };

export const gelatinaDoQuarto: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = [];
  const { papel: quem, ap: doente } = doCaso(e);
  if (e.quando === 'antes') {
    quarto204(q, t, false);
    const jd = deitado(q, doente, { bracos: [[-30, 60], [-20, t % 30 < 12 ? 150 : 40]], rosto: { vira: -2, expr: t % 40 < 24 ? 'sorriso' : 'foco' } });
    mesaDeCama(q); gelatina(q, 156, 126, t);
    const j = gente(q, e.eu, { bracos: [[-26, 50], [26, -50]], rosto: { vira: 2, olha: 1, expr: t % 30 < 18 ? 'serio' : 'susto' } }, 52, 152);
    toques.push(toque('eu', 52, 152, j, 'É só um cano. Não dói, né?'), toque(quem, 112, 149, jd, 'Aqui tem ar-condicionado. Estou ótimo.'.replace('ótimo', doente.mulher ? 'ótima' : 'ótimo')), { x: 146, y: 120, w: 20, h: 16, fala: 'Treme sozinha. Ninguém sabe o sabor.' });
    return toques;
  }
  if (e.escolha === 0) {
    quarto204(q, t, false);
    const jd = deitado(q, doente, { cabeca: 0, bracos: [[-50, -40], [20, -30]], rosto: { expr: 'sono' } });
    for (let i = 0; i < 2; i++) { const k = (t + i * 10) % 20; escrever(q, jd.cabeca[0] + 12 + (k >> 1), jd.cabeca[1] - 12 - k, 'Z', 6, i ? 1 : 2); }
    const j = naCadeira(q, e.eu, 58, 151, { bracos: [[-36, 92], [50, 40]], rosto: { vira: 1, olha: 1, expr: 'foco', fala: t % 6 < 3 } }, 15);
    objeto(q, j.cabeca[0] - 11, j.cabeca[1] + 14, 22, 13, (o) => { o.ret(0, 0, 22, 13, 27); o.ret(1, 1, 20, 10, 6); o.ret(10, 0, 2, 13, 27); for (let i = 0; i < 3; i++) { o.ret(3, 3 + i * 3, 5, 1, 4); o.ret(14, 3 + i * 3, 5, 1, 4); } });
    const vizinho = gente(q, { ...alguem('senhor da janela do hospital', 71, false, 'hospital') }, { bracos: [[-20, 110], [20, -20]], rosto: { vira: -3, olha: 1, expr: 'sorriso' } }, 166, 152, false, 9);
    toques.push(toque('eu', 58, 151, j, '“Hélio. Dois prótons. Não faz nada.”'), toque(quem, 112, 149, jd, 'Zzz… dois prótons…'), toque('', 166, 152, vizinho, 'E o ferro? Me disseram que eu não tenho.'));
    return toques;
  }
  if (e.escolha === 1) {
    const apita = t % 24 > 11; quarto204(q, t, apita);
    const jd = deitado(q, doente, { tronco: balanco(t, 1) * 4, bracos: [[-60, 130], [60, -130]], rosto: { expr: 'riso' } }); verde(q, jd.cabeca);
    const j = gente(q, e.eu, { bracos: [[-30, 90], [70, 80]], rosto: { vira: 1, expr: t % 16 < 9 ? 'lingua' : 'riso' } }, 62, 152); verde(q, j.cabeca);
    gelatina(q, j.maos[1][0] + 4, j.maos[1][1] - 6, t, false);
    if (apita) { balao(q, 76, 74, 'BIP!', 16, 1); const jf = gente(q, alguem('enfermeira do 204', 36, true, 'jaleco'), { lado: -1, tronco: -10, pernas: [[30, -20], [-30, -10]], bracos: [[-80, -60], [40, 60]], rosto: { vira: -3, expr: 'susto' } }, 168, 152, false, 9); toques.push(toque('', 168, 152, jf, 'O que é isso na boca de vocês?')); }
    toques.push(toque('eu', 62, 152, j, 'Tem gosto de COPO!'), toque(quem, 112, 149, jd, 'Para… os pontos… para!'));
    return toques;
  }
  // Da porta, o quarto fica longe: quem está na cama aparece pequeno, no fim do corredor de luz.
  parede(q, RODAPE, 'lisa', 5, 4); piso(q, RODAPE, 'ladrilho', 4, 3);
  objeto(q, 70, 46, 86, 78, (o) => {
    o.ret(0, 0, 86, 78, 12); o.ret(4, 4, 78, 74, 28); o.ret(4, 58, 78, 20, 6);
    o.ret(38, 36, 34, 18, 4); o.ret(41, 32, 12, 9, 6); o.ret(40, 44, 32, 10, 6); o.ret(40, 47, 32, 7, 27); o.ret(38, 54, 3, 8, 3); o.ret(69, 54, 3, 8, 3);
    o.elipse(48, 33, 5, 5, 7 + doente.pele); o.ret(43, 27, 11, 4, coresDoCabelo(doente)[0]!); if (doente.mulher) o.ret(53, 29, 3, 9, coresDoCabelo(doente)[0]!); o.px(46, 33, 0); o.px(50, 33, 0);
    o.ret(44, 39, 9, 6, 29); const a = t % 12 < 6 ? 0 : 3; o.ret(54 + a, 30, 3, 10, 7 + doente.pele);
    o.ret(64, 12, 1, 42, 3); o.ret(61, 13, 7, 10, 6); o.px(64, 25 + (t % 12), 27);
  });
  objeto(q, 160, 76, 18, 11, (o) => { o.ret(0, 0, 18, 11, 6); escrever(o, 3, 3, '204', 26); });
  const j = gente(q, e.eu, { bracos: [[-20, 30], [24, t % 24 < 10 ? 130 : 20]], rosto: { vira: 2, olha: 0, expr: 'choro' } }, 50, 153);
  const n = Math.min(112, 100 + Math.floor(t / 4)); objeto(q, 24, 74, 30, 14, (o) => { o.ret(0, 0, 30, 14, 6); escrever(o, 15 - 6, 5, String(n), 27); }); q.ret(40, 88, 3, 3, 0);
  toques.push(toque('eu', 50, 153, j, `${n}… se eu parar de contar, alguma coisa acontece.`), { x: 74, y: 50, w: 78, h: 72, quem, fala: '(Um aceno, lá do fundo.)' });
  return toques;
};
function mesaDeCama(q: Quadro): void { objeto(q, 144, 133, 26, 20, (o) => { o.ret(0, 0, 26, 3, 6); o.ret(11, 3, 4, 14, 3); o.ret(4, 17, 18, 3, 3); }); }

/** A cadeira troca de lado: a febre é de quem joga, a gelatina veio junto. */
export const suaVezDeDeitar: Cenario = (q, e) => {
  const { t } = e; const { papel: quem, ap } = doCaso(e); const toques: Toque[] = [];
  quarto(q, e, true);
  const eu: Aparencia = { ...e.eu, roupa: 'listrada', tinta: [28, 27] };
  if (e.quando === 'depois' && e.escolha === 1) {
    const vez = Math.floor(t / 10) % 2;
    const jd = deitado(q, eu, { bracos: vez ? [[-30, 60], [30, -60]] : [[-30, 60], [50, -140]], rosto: { vira: 2, olha: 1, expr: vez ? 'riso' : 'lingua' } }, 66, true); verde(q, jd.cabeca);
    objeto(q, jd.cabeca[0] - 6, jd.cabeca[1] - 8, 13, 5, (o) => { o.ret(0, 0, 13, 5, 28); o.ret(0, 3, 13, 2, 27); });
    const j = naCadeira(q, ap, 124, 152, { bracos: vez ? [[-40, 150], [24, -40]] : [[-70, -60], [24, -40]], rosto: { vira: -2, olha: 1, expr: vez ? 'lingua' : 'sorriso' } }, 15);
    verde(q, j.cabeca); gelatina(q, 92, 126, t, false); coracao(q, 95, 104 - (t % 16), 16);
    return [toque('eu', 66, 149, jd, vez ? 'Você primeiro. Engole.' : 'Ainda tem gosto de copo.'), toque(quem, 124, 152, j, 'Não vou ser quem para primeiro.')];
  }
  const dorme = e.quando === 'depois' && e.escolha === 0 && t > 26; let cab: [number, number] = [60, 124];
  camaDeLado(q, 30, 146, 82, 27, () => { const d = gente(q, eu, { tronco: -90, cabeca: -90, quadril: 24, pernas: [[90, 90], [90, 90]], bracos: [[90, 90], [90, 90]], rosto: { expr: dorme ? 'sono' : e.quando === 'antes' ? 'dor' : 'sorriso' } }, 88, 150, false, 0); cab = [d.cabeca[0], d.cabeca[1]]; });
  if (e.quando === 'antes') for (const d of [-6, 0, 6]) for (let k = 0; k < 7; k++) q.px(cab[0] + d + Math.round(Math.sin((k + t) / 2)), cab[1] - 14 - k, k > 4 ? 18 : 17);
  objeto(q, cab[0] - 4, cab[1] - 9, 12, 5, (o) => { o.ret(0, 0, 12, 5, 28); o.ret(0, 3, 12, 2, 27); });
  if (e.quando === 'antes') {
    const j = naCadeira(q, ap, 138, 152, { bracos: [[-76, -84], [24, -40]], rosto: { vira: -3, olha: 1, expr: 'sorriso' } }, 15); gelatina(q, j.maos[0][0] - 4, j.maos[0][1] - 6, t);
    return [{ x: 36, y: 112, w: 74, h: 36, quem: 'eu', fala: 'O teto está respirando.' }, toque(quem, 138, 152, j, 'Trouxe a verde. É tradição.')];
  }
  {
    const j = naCadeira(q, ap, 138, 152, { bracos: [[-50, -70], [50, -96 + balanco(t, 2) * 10]], rosto: { vira: -1, olha: 1, expr: dorme ? 'sorriso' : 'riso', fala: !dorme && t % 4 < 2 } }, 15);
    const o0 = Math.min(40, 8 + t); objeto(q, j.maos[0][0] - 6, j.maos[0][1] - 4, 13, o0, (o) => { o.ret(0, 0, 13, o0, 6); for (let i = 2; i < o0 - 1; i += 2) o.ret(2, i, 8 + ((i * 3) % 3), 1, 4); });
    if (dorme) { const k = t % 20; escrever(q, cab[0] + 4 + (k >> 1), cab[1] - 14 - k, 'Z', 6, 2); }
    toques.push({ x: 36, y: 112, w: 74, h: 36, quem: 'eu', fala: dorme ? 'Zzz…' : 'Faz a voz do vilão de novo.' }, toque(quem, 138, 152, j, dorme ? '(E ainda faltava o verso da bula.)' : '“Efeitos… RAROS!” Tchan, tchan.')); return toques;
  }
};

/** A louça e a frase: o pano que para no meio do prato. */
export const portaDo204: Cenario = (q, e) => {
  const { t } = e; const { papel: quem, ap } = doCaso(e);
  sala(q, e, 0); geladeira(q, 8, RODAPE + 10, 6, 5);
  objeto(q, 62, 112, 88, 40, (o) => { o.ret(0, 0, 88, 5, 5); o.ret(0, 5, 88, 35, 11); for (let i = 3; i < 84; i += 22) { o.ret(i, 9, 18, 27, 10); o.ret(i + 14, 20, 2, 4, 2); } o.ret(30, 0, 30, 4, 3); });
  q.ret(104, 96, 2, 16, 3); q.ret(97, 96, 8, 2, 3); if (e.quando === 'antes' || t % 30 < 16) q.ret(97, 98 + (t % 3), 1, 12, 28);
  for (let i = 0; i < 4; i++) objeto(q, 72 + i * 5, 99, 4, 13, (o) => o.ret(0, 0, 4, 13, i % 2 ? 6 : 28));
  const prato = (x: number, y: number): void => { q.elipse(x, y, 7, 7, 0); q.elipse(x, y, 6, 6, 6); q.elipse(x, y, 3, 3, 5); };
  const abraca = e.quando === 'depois' && e.escolha === 0; const foge = e.quando === 'depois' && e.escolha === 1;
  const ja = gente(q, ap, { bracos: abraca ? [[-20, 30], [74, 30]] : [[-30, 90], [30, -90]], rosto: { vira: 3, olha: foge ? 0 : 1, expr: abraca ? 'sorriso' : foge ? 'serio' : 'sorriso', fala: e.quando === 'antes' && t % 8 < 4 } }, abraca ? 88 : 78, 153);
  if (!abraca) prato(78, 133);
  const esfrega = abraca || e.quando === 'antes' && t < 10 ? balanco(t, 1) * 4 : 0;
  const j = gente(q, e.eu, { bracos: [[-36, 92], [36, -92]], rosto: { vira: abraca ? -2 : foge ? 2 : -3, olha: foge ? 0 : 1, expr: abraca ? 'choro' : foge ? 'vergonha' : 'susto' } }, 124, 153);
  prato(124, 135); objeto(q, 119 + Math.round(esfrega), 134, 11, 11, (o) => { o.ret(0, 0, 11, 11, 16); o.ret(3, 0, 2, 11, 6); o.ret(0, 4, 11, 2, 6); });
  if (foge) { const k = t % 40; if (k < 26) { objeto(q, 138, 78, 30, 16, (o) => { o.ret(0, 0, 30, 16, 6); escrever(o, 9, 5, '112', 27); }); q.ret(138, 95, 3, 3, 0); } }
  if (abraca) coracao(q, 108, 96 - (t % 18), 16);
  return [toque('eu', 124, 153, j, abraca ? 'Este prato está MUITO seco.' : foge ? '(Cento e doze gotas.)' : '…'), toque(quem, abraca ? 88 : 78, 153, ja, abraca ? 'Eu também tive. Por isso acenei.' : foge ? 'Tudo bem. Passa o copo.' : 'Não é bronca. É só que eu vi.')];
};

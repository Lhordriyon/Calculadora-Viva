import { escrever, larguraDe } from '../letras.ts';
import { objeto } from '../moveis.ts';
import { casinha, ceu } from '../fora.ts';
import type { Quadro } from '../quadro.ts';
import type { Aparencia } from '../gente.ts';
import { balao, cozinha, escolar, naCadeira, nuvemDePensar, patio, quarto, salaDeAula } from './lugares.ts';
import { adulto, alguem, balanco, entre, gente, gota, sala, toque, vai, type Cenario, type Toque } from './pecas.ts';

const folha = (q: Quadro, x: number, y: number, assinada: boolean, t = 99): void => objeto(q, x, y, 30, 36, (o) => { o.ret(0, 0, 30, 36, 6); escrever(o, 1, 3, 'BOLETIM', 2); escrever(o, 4, 11, 'MAT', 2); escrever(o, 20, 11, '3', 16); o.ret(4, 19, 18, 1, 4); o.ret(3, 32, 24, 1, 3); if (assinada) for (let i = 0; i < Math.min(22, t); i++) o.px(4 + i, 28 + Math.round(Math.sin(i * 0.9) * 2.4), 26); });
/** A reunião em que a professora elogia a assinatura. */
export const boletimVolta: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = []; const mae = e.quem('mae') ?? adulto(e).ap; const eu = escolar(e.eu, e);
  const profe = alguem('professora da reuniao', 46, true, 'professor');
  if (e.quando === 'antes') {
    salaDeAula(q, e, ['REUNIÃO', 'DE PAIS E MESTRES']);
    const jp = gente(q, profe, { lado: 1, bracos: [[-20, 20], [70, 110]], rosto: { vira: 2, expr: 'sorriso', fala: t % 6 < 3 } }, 50, 150); folha(q, 66, jp.maos[1][1] - 26, true);
    const vira = t > 22; const jm = gente(q, mae, { lado: 0, bracos: [[-20, 40], [20, -40]], rosto: { vira: vira ? 3 : -3, olha: vira ? 1 : 0, expr: vira ? 'raiva' : 'susto' } }, 120, 150);
    const j = gente(q, eu, { queixo: [0, vira ? 4 : 1], bracos: [[-30, 60], [30, -60]], rosto: { vira: 2, olha: vira ? -1 : 0, expr: vira ? 'vergonha' : 'susto' } }, 158, 154); gota(q, j.cabeca[0] + 13, j.cabeca[1] - 7, t); gota(q, j.cabeca[0] - 13, j.cabeca[1] - 4, t + 4);
    if (vira) balao(q, 120, 76, '...', 2, 2);
    toques.push(toque('', 50, 150, jp, 'Que letra caprichada a da senhora!'), toque('mae', 120, 150, jm, 'Que assinatura?'), toque('eu', 158, 154, j, '(Procura uma janela. É no térreo. Dá.)'), { x: 64, y: 96, w: 34, h: 38, fala: 'O S ficou bom. O resto entregou.' });
    return toques;
  }
  if (e.escolha === 0) {
    ceu(q, 100, t, false, 'tarde'); for (const [x, w, c] of [[14, 50, 9], [70, 44, 28], [120, 60, 24]] as const) casinha(q, x, 126, w, c, 12, 16, true, 44); q.ret(0, 124, q.w, 36, 4); q.ret(0, 124, q.w, 2, 5); q.ret(0, 150, q.w, 10, 2);
    const para = t > 48; const p = para ? 0 : balanco(t, 2); const jm = gente(q, mae, { lado: para ? -1 : 1, pernas: [[18 * p, 0], [-18 * p, 0]], bracos: para ? [[-50, -80], [20, 30]] : [[10, 20], [14, 20]], rosto: { vira: para ? -3 : 3, olha: para ? 1 : 0, expr: 'serio', fala: para && t % 6 < 3 } }, 122, 148);
    const j = gente(q, eu, { lado: 1, queixo: [0, 2], pernas: [[16 * p, 0], [-16 * p, 0]], bracos: [[10, 20], [30, 40]], rosto: { vira: 3, olha: para ? -1 : 1, expr: para ? 'choro' : 'vergonha' } }, 76, 150);
    if (!para) balao(q, 122, 74, '.'.repeat(1 + (Math.floor(t / 12) % 3)), 2, 2);
    toques.push(toque('mae', 122, 148, jm, para ? 'Nota a gente recupera. Assinatura, eu só tenho uma.' : '(Dois quarteirões assim.)'), toque('eu', 76, 150, j, 'Fui eu, mãe. Treinei três dias.'));
    return toques;
  }
  if (e.certo) {
    salaDeAula(q, e, ['REUNIÃO', 'DE PAIS E MESTRES']);
    const jm = gente(q, mae, { lado: -1, tronco: -8, bracos: [[-84, -92 - balanco(t, 1) * 8], [30, 60]], rosto: { vira: -3, expr: 'raiva', fala: t % 5 < 3 } }, 106, 150);
    const jp = gente(q, profe, { bracos: [[-40, -140], [40, 140]], rosto: { vira: 2, expr: 'susto' } }, 52, 150); folha(q, 62, 108, true);
    const j = gente(q, eu, { bracosAtras: true, bracos: [[-12, 30], [12, -30]], rosto: { vira: 3, olha: -1, expr: 'sorriso' } }, 156, 154); const k = t % 20; q.ret(j.cabeca[0] + 12 + (k >> 1), j.cabeca[1] + 2 - (k >> 1), 1, 5, 1); q.ret(j.cabeca[0] + 10 + (k >> 1), j.cabeca[1] + 6 - (k >> 1), 3, 2, 1);
    toques.push(toque('mae', 106, 150, jm, 'A senhora está dizendo que eu não sei a minha letra?'), toque('', 52, 150, jp, 'Mas… mas… a senhora assinou…'), toque('eu', 156, 154, j, '(Assobia. Olha o teto. Assobia.)')); return toques;
  }
  cozinha(q, e, false);
  const jm = naCadeira(q, mae, 72, 148, { bracos: [[-40, 60], [40, 90]], rosto: { vira: t % 40 < 20 ? -1 : 1, olha: 1, expr: 'raiva' } });
  const j = gente(q, e.eu, { queixo: [0, 4], bracos: [[-30, 60], [30, -60]], rosto: { vira: -3, olha: 1, expr: 'vergonha' } }, 158, 153); gota(q, j.cabeca[0] + 13, j.cabeca[1] - 6, t);
  objeto(q, 30, 130, 108, 24, (o) => { o.ret(0, 0, 108, 4, 11); o.ret(0, 3, 108, 2, 12); o.ret(4, 5, 4, 19, 12); o.ret(100, 5, 4, 19, 12); });
  folha(q, 88, 94, true); objeto(q, 120, 96, 28, 34, (o) => { o.ret(0, 0, 28, 34, 20); for (let y = 6; y < 32; y += 5) o.ret(2, y, 24, 1, 27); for (let r = 0; r < 4; r++) for (let i = 0; i < 20; i++) o.px(4 + i, 9 + r * 6 + Math.round(Math.sin(i * 0.9) * 2), 26); });
  const lx = t % 40 < 20 ? 102 : 134; objeto(q, lx - 8, 112, 18, 18, (o) => { o.moldura(3, 1, 10, 10, 19, 28); o.linha(11, 11, 16, 16, 12); o.linha(12, 11, 17, 16, 12); });
  toques.push(toque('mae', 72, 148, jm, 'Engraçado. O mesmo S. A mesma cauda no A.'), toque('eu', 158, 153, j, 'Letra de família, mãe. É genético.'), { x: 88, y: 94, w: 62, h: 36, fala: 'Um boletim, um caderno, uma letra só.' });
  return toques;
};

/** O curso que a família escolheu: o texto diz qual, e o desenho veste. */
export const cursoDaFamilia = (e: { texto?: string | undefined }): 'medicina' | 'direito' | 'engenharia' => /direito|balança/.test(e.texto ?? '') ? 'direito' : /engenharia|capacete/.test(e.texto ?? '') ? 'engenharia' : 'medicina';
/** O jaleco três números maior que o futuro. */
export const pressao: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = []; const { papel, ap } = adulto(e);
  const curso = cursoDaFamilia(e); const vestida: Aparencia = curso === 'medicina' ? { ...e.eu, roupa: 'jaleco', tinta: [6, 5] } : { ...e.eu, roupa: curso === 'direito' ? 'terno' : 'obra' };
  if (e.quando === 'antes') {
    sala(q, e, 0);
    objeto(q, 30, 58, 62, 40, (o) => { o.ret(0, 0, 62, 40, 6); escrever(o, 4, 4, 'O SEU FUTURO', 26); ['ESCOLA', 'FACULDADE', 'DOUTOR', 'NETOS'].forEach((s, i) => { o.ret(5, 13 + i * 7, 3, 3, i < 1 + (Math.floor(t / 8) % 5) ? 23 : 5); escrever(o, 11, 12 + i * 7, s, 2); }); });
    const jm = gente(q, ap, { lado: 1, bracos: [[20, 40], [84, 90]], rosto: { vira: 3, expr: 'riso', fala: t % 6 < 3 } }, 76, 152);
    const j = gente(q, e.eu, { bracos: [[-80, -96], [80, 96]], rosto: { vira: -2, olha: t % 30 < 20 ? 1 : -1, expr: 'susto' } }, 128, 153);
    if (curso === 'direito') objeto(q, 111, j.cabeca[1] + 11, 34, 34, (o) => { o.ret(0, 0, 34, 34, 1); o.ret(0, 0, 7, 24, 2); o.ret(27, 0, 7, 24, 2); for (let i = 0; i < 9; i++) o.ret(17 - Math.round((9 - i) * 0.7), i, Math.round((9 - i) * 1.4) + 1, 1, 6); o.ret(16, 2, 3, 14, 16); o.ret(15, 1, 5, 3, 16); o.ret(16, 18, 1, 16, 2); });
    else if (curso === 'engenharia') { objeto(q, 111, j.cabeca[1] + 11, 34, 34, (o) => { o.ret(0, 0, 34, 34, 18); o.ret(0, 0, 7, 24, 27); o.ret(27, 0, 7, 24, 27); o.ret(7, 14, 20, 3, 20); o.ret(7, 24, 20, 3, 20); o.ret(10, 0, 3, 14, 20); o.ret(21, 0, 3, 14, 20); o.ret(16, 0, 2, 34, 1); }); const [hx, hy] = j.cabeca; objeto(q, hx - 13, hy - 19, 27, 13, (o) => { o.elipse(13, 10, 11, 9, 19); o.ret(0, 9, 27, 3, 18); o.ret(12, 1, 3, 9, 20); }); }
    else objeto(q, 111, j.cabeca[1] + 11, 34, 34, (o) => { o.ret(0, 0, 34, 34, 6); o.ret(0, 0, 7, 24, 5); o.ret(27, 0, 7, 24, 5); o.ret(16, 2, 1, 32, 4); o.ret(20, 9, 7, 6, 28); o.ret(11, 0, 11, 4, 28); });
    if (curso === 'medicina') objeto(q, j.cabeca[0] - 9, j.cabeca[1] + 9, 19, 12, (o) => { o.linha(0, 0, 4, 7, 3); o.linha(18, 0, 14, 7, 3); o.ret(4, 7, 11, 1, 3); o.elipse(9, 9, 2, 2, 5); });
    toques.push(toque(papel, 76, 152, jm, 'Olha que lindo! Só falta crescer dentro!'), toque('eu', 128, 153, j, '(Alguém perguntou? Ninguém perguntou.)'), { x: 30, y: 58, w: 62, h: 40, fala: 'Tem até “NETOS” no plano.' });
    return toques;
  }
  if (e.escolha === 0) {
    quarto(q, e); const j = naCadeira(q, vestida, 82, 148, { bracos: [[-46, 158], [44, 34 + balanco(t, 2) * 8]], maosNoRosto: true, rosto: { vira: 1, olha: 1, expr: t % 50 < 34 ? 'serio' : 'sono' } });
    objeto(q, 42, 130, 96, 24, (o) => { o.ret(0, 0, 96, 4, 11); o.ret(0, 3, 96, 2, 12); o.ret(4, 5, 4, 19, 12); o.ret(88, 5, 4, 19, 12); });
    objeto(q, 88, 112, 48, 19, (o) => { o.ret(0, 0, 48, 19, 26); o.ret(3, 4, 42, 11, 6); const nome = curso.toUpperCase(); escrever(o, 24 - Math.round(larguraDe(nome) / 2), 7, nome, 26); }); objeto(q, 48, 116, 20, 15, (o) => { o.ret(0, 0, 20, 5, 16); o.ret(2, 5, 18, 5, 23); o.ret(0, 10, 20, 5, 27); });
    toques.push(toque('eu', 82, 148, j, 'Doutor. Douto-tor. …Combina com alguém. Comigo, não sei.')); return toques;
  }
  const paz = t > 44; sala(q, e, paz ? 82 : 0); objeto(q, 24, 118, 66, 32, (o) => { o.ret(0, 4, 66, 28, 30); o.ret(3, 0, 60, 18, 31); o.ret(0, 12, 6, 18, 29); o.ret(60, 12, 6, 18, 29); });
  const jm = paz ? gente(q, ap, { lado: 1, bracos: [[50, 84], [60, 88]], rosto: { vira: 3, olha: 1, expr: 'vergonha', fala: t % 8 < 3 } }, 84, 152) : naCadeira(q, ap, 56, 148, { bracos: [[-44, 84], [44, -84]], rosto: { vira: -3, olha: -1, expr: 'serio' } }, 19);
  const j = gente(q, e.eu, { lado: paz ? -1 : 0, bracos: paz ? [[-50, -84], [20, 30]] : [[-20, 20], [20, -20]], rosto: { vira: -3, expr: paz ? 'sorriso' : 'serio' } }, 140, 152);
  if (paz) { const [x, y] = jm.maos[1]; objeto(q, x - 3, y - 11, 20, 12, (o) => { o.ret(0, 9, 20, 3, 6); o.ret(2, 2, 15, 7, 19); o.ret(2, 0, 15, 3, 12); }); } else { objeto(q, 104, 62, 44, 26, (o) => { o.ret(0, 0, 44, 26, 6); o.ret(0, 0, 44, 6, 16); for (let i = 0; i < 7; i++) { o.ret(3 + i * 6, 12, 4, 6, 5); if (i < Math.floor(t / 6)) { o.linha(3 + i * 6, 12, 6 + i * 6, 17, 16); o.linha(6 + i * 6, 12, 3 + i * 6, 17, 16); } } }); }
  toques.push(toque(papel, paz ? 84 : 56, 150, jm, paz ? 'Você… quer bolo?' : '(Nada. Há seis dias, nada.)'), toque('eu', 140, 152, j, paz ? 'De quê? …Quero. De tudo.' : 'Eu escolho. Um dia eu descubro o quê.'));
  return toques;
};

/** A marquinha no braço: a toalha, o tubarão ou o colo de quem lembra. */
export const marquinha: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = []; const marca = (x: number, y: number): void => { q.ret(x - 2, y - 2, 5, 4, 17); q.ret(x - 1, y - 1, 3, 2, 31); };
  if (e.escolha === 2 && e.quando === 'depois') {
    sala(q, e, 84); objeto(q, 44, 116, 96, 34, (o) => { o.ret(0, 4, 96, 30, 30); o.ret(3, 0, 90, 18, 31); o.ret(0, 12, 6, 20, 29); o.ret(90, 12, 6, 20, 29); }); const mae = e.quem('mae') ?? adulto(e).ap;
    const jm = naCadeira(q, mae, 76, 148, { bracos: [[-20, 40], [60, 92]], rosto: { vira: 2, olha: 1, expr: t % 50 < 34 ? 'serio' : 'choro', fala: t % 6 < 2 } }, 18); const j = naCadeira(q, e.eu, 112, 148, { bracos: [[-50, -92], [20, -30]], rosto: { vira: -2, olha: 1, expr: 'sorriso' } }, 18); marca(j.maos[0][0] + 6, j.maos[0][1] - 2);
    toques.push(toque('mae', 76, 148, jm, 'Seis horas. Eu contei os azulejos. Eram duzentos e doze.'), toque('eu', 112, 148, j, 'E eu? Chorei?')); return toques;
  }
  patio(q, e); const eu = escolar(e.eu, e); const conta = e.quando === 'depois'; const tub = conta && e.escolha === 1;
  const a1 = escolar(alguem('colega da marca um', e.eu.idade, true, 'escolar'), e); const a2 = escolar(alguem('colega da marca dois', e.eu.idade, false, 'escolar'), e);
  const j = gente(q, eu, { bracos: [[-30, 60], conta ? [70 + balanco(t, 2) * 10, 120] : [76, 84]], rosto: { vira: 2, expr: conta ? 'riso' : 'serio', fala: conta && t % 5 < 3 } }, 72, 153); marca(Math.round((j.maos[1][0] + 82) / 2), Math.round((j.maos[1][1] + 128) / 2));
  const k1 = gente(q, a1, { lado: -1, bracos: [conta ? [-130, -160] : [-76, -84], [20, 30]], rosto: { vira: -2, olha: conta ? 0 : 1, expr: tub ? 'susto' : conta ? 'riso' : 'susto' } }, 122, 150); const k2 = gente(q, a2, { lado: -1, bracos: [[-30, -60], [20, 30]], rosto: { vira: -2, olha: conta ? 0 : 1, expr: tub ? 'susto' : conta ? 'riso' : 'serio' } }, 156, 154);
  if (!conta) balao(q, 104, 80, 'O QUE FOI ISSO?', 26, 1);
  else nuvemDePensar(q, 100, 78, 48, 18, [84, 102], () => {
    if (tub) { const d = Math.round(Math.sin(t / 3) * 3); for (let x = 58; x < 142; x++) q.ret(x, 87 + Math.round(Math.sin((x + t) / 4) * 1.5), 1, 7, 27); for (let i = 0; i < 24; i++) q.ret(100 + i, 82 + d - Math.round(Math.sin((i / 24) * Math.PI) * 6), 1, Math.round(Math.sin((i / 24) * Math.PI) * 11) + 1, 3); q.linha(111, 76 + d, 115, 69 + d, 3); q.linha(112, 76 + d, 115, 69 + d, 3); q.linha(113, 76 + d, 115, 69 + d, 3); q.px(104, 80 + d, 0); for (let i = 0; i < 4; i++) q.px(102 + i * 2, 84 + d, 6); q.elipse(76, 78, 4, 4, 10); q.ret(73, 82, 7, 6, 16); q.linha(79, 82, 88, 76, 10); q.ret(70, 74, 9, 2, 1); }
    else { q.ret(72, 84, 48, 2, 12); q.ret(76, 86, 2, 8, 12); q.ret(114, 86, 2, 8, 12); for (let y = 82; y < 92; y++) q.ret(70 - ((t >> 1) % 4), y, 14, 1, y % 4 < 2 ? 16 : 6); q.elipse(62, 84, 5, 5, 10); q.ret(58, 89, 8, 5, 27); const c = Math.min(8, t % 20); q.ret(94 - c * 2, 72 + c, 7, 11, 16); q.ret(96 - c * 2, 69 + c, 3, 3, 2); if (c > 4) for (let i = 0; i < 4; i++) q.px(90 - c * 2 - i, 80 + i * 2, 12); }
  });
  toques.push(toque('eu', 72, 153, j, tub ? 'Um tubarão PEQUENO. Não vou mentir.' : conta ? 'Eu só queria ver o que tinha em cima!' : 'Essa aqui? Essa tem história.'), toque('', 122, 150, k1, tub ? 'Tubarão?! Na pracinha?!' : conta ? 'Você não mudou NADA.' : 'Doeu?'), toque('', 156, 154, k2, tub ? 'Meu primo jura que viu.' : 'Posso encostar?'));
  return toques;
};

/** A vizinha que fez o seu curativo, com o pé do tamanho de um melão. */
export const vizinha: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = []; const viz = alguem('vizinha enfermeira', 62, true, 'florido');
  const casa = (): void => { sala(q, e, 84); objeto(q, 104, 104, 34, 46, (o) => { o.ret(0, 0, 34, 30, 23); o.ret(3, 3, 28, 16, 24); o.ret(0, 20, 34, 12, 22); o.ret(3, 32, 4, 14, 12); o.ret(27, 32, 4, 14, 12); }); objeto(q, 72, 138, 22, 12, (o) => { o.ret(0, 0, 22, 5, 16); o.ret(2, 5, 3, 7, 12); o.ret(17, 5, 3, 7, 12); }); };
  const pe = (faixa: number): void => { objeto(q, 72, 125, 18, 15, (o) => { o.elipse(9, 7, 9, 7, 17); for (let i = 0; i < faixa; i++) { o.ret(1 + i * 4, 0, 3, 15, i % 2 ? 5 : 6); } }); if (!faixa) for (let i = 0; i < 3; i++) { const a = (i - 1) * 0.6; const k = 12 + (t % 6); q.px(81 + Math.round(Math.sin(a) * k), 130 - Math.round(Math.cos(a) * k), 16); } };
  const sentada = (expr: 'dor' | 'riso' | 'sorriso' | 'serio'): ReturnType<typeof naCadeira> => naCadeira(q, viz, 121, 148, { pernas: [[-88, -88], [14, 0]], bracos: [[-30, 30], [30, -30]], rosto: { vira: -2, olha: 1, expr, fala: t % 7 < 3 } }, 20);
  if (e.quando === 'antes' || e.escolha === 0) {
    casa(); const faz = e.quando === 'depois'; const n = faz ? Math.min(4, Math.floor(t / 10)) : 0; const jv = sentada(faz ? 'serio' : 'dor'); pe(n);
    const p = balanco(t, 2); const j = faz ? naCadeira(q, e.eu, 50, 152, { bracos: [[20, 60 + p * 10], [70, 96 + p * 14]], rosto: { vira: 2, olha: 1, expr: 'lingua' } }, 7) : gente(q, e.eu, { lado: 1, bracos: [[-10, 10], [40, 150]], maosNoRosto: true, rosto: { vira: 3, olha: 1, expr: 'susto' } }, 46, 153);
    if (faz) { const [x, y] = j.maos[1]; objeto(q, x, y - 4, 8, 8, (o) => { o.elipse(4, 4, 4, 4, 6); o.elipse(4, 4, 1, 1, 4); }); q.linha(x + 7, y - 2, 80, 126, 6); }
    toques.push(toque('', 121, 148, jv, faz ? 'Mais firme. E sem pasta de dente!' : 'Você não chorou, sabia? Seis horas, e nada.'), toque('eu', faz ? 50 : 46, 153, j, faz ? 'Ficou torto. Torto segura?' : 'Isso é um pé?!')); return toques;
  }
  if (e.escolha === 1) {
    casa(); const jv = sentada(t > 26 ? 'riso' : 'sorriso'); pe(3); const k = entre(t, 0, 18); const x = Math.round(vai(18, 50, k)); const j = gente(q, e.eu, { lado: 1, pernas: k < 1 ? [[14 * balanco(t, 2), 0], [-14 * balanco(t, 2), 0]] : [[-5, 0], [5, 0]], bracos: [[50, 84], [60, 88]], rosto: { vira: 3, expr: 'sorriso' } }, x, 153);
    const [a, b] = j.maos[1]; objeto(q, a - 4, b - 15, 24, 15, (o) => { o.ret(0, 12, 24, 3, 6); o.ret(2, 3, 20, 9, 11); o.ret(2, 2, 20, 4, 2); if (t > 26) o.ret(15, 2, 7, 10, 19); }); toques.push(toque('', 121, 148, jv, 'Demorou, hein? Treze anos.'), toque('eu', x, 153, j, 'De chocolate. Como desculpa, serve?')); return toques;
  }
  cozinha(q, e, true); const mae = e.quem('mae') ?? adulto(e).ap; const jm = gente(q, mae, { lado: -1, bracos: [[-60, -84], [20, 40]], rosto: { vira: -2, expr: 'sorriso', fala: t % 6 < 3 } }, 130, 152); const j = naCadeira(q, e.eu, 68, 148, { bracos: [[-20, 110], [30, -120]], rosto: { vira: 2, olha: 0, expr: t > 20 ? 'vergonha' : 'serio' } });
  if (t > 14) balao(q, 118, 74, 'UM BEIJO NO BRACINHO', 30, 1);
  toques.push(toque('mae', 130, 152, jm, 'Ela perguntou se você ainda puxa toalha.'), toque('eu', 68, 148, j, 'Era só dizer melhoras, mãe…')); return toques;
};

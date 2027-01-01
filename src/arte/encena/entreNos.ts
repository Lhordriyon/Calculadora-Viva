import { escrever } from '../letras.ts';
import { chao, objeto, parede } from '../moveis.ts';
import { posar } from '../corpo.ts';
import { RODAPE } from '../base.ts';
import { carro, casinha, ceu } from '../fora.ts';
import { Quadro } from '../quadro.ts';
import { retrato, type Aparencia } from '../gente.ts';
import { balao, camaDeLado, cozinha, escolar, naCadeira, nuvemDePensar, quarto, relogioDeParede, salaDeAula } from './lugares.ts';
import { adulto, alguem, balanco, entre, gente, gota, sala, toque, vai, type Cenario, type Encenada, type Toque } from './pecas.ts';

const mesa = (q: Quadro, x: number, y: number, w: number): void => objeto(q, x, y, w, 24, (o) => { o.ret(0, 0, w, 4, 11); o.ret(0, 3, w, 2, 12); o.ret(4, 5, 4, 19, 12); o.ret(w - 8, 5, 4, 19, 12); });
const sofa = (q: Quadro, x: number, y: number, w: number): void => objeto(q, x, y - 30, w, 30, (o) => { o.ret(0, 4, w, 26, 30); o.ret(3, 0, w - 6, 16, 31); o.ret(6, 15, w - 12, 8, 31); o.ret(w >> 1, 0, 1, 23, 30); o.ret(0, 10, 6, 18, 29); o.ret(w - 6, 10, 6, 18, 29); });
/** O rabisco de quem está com raiva. */
const rabisco = (q: Quadro, x: number, y: number, t: number, cor = 1): void => { let [a, b] = [x, y]; for (let i = 1; i < 12; i++) { const k = i * 2.4 + (t >> 1) % 2; const nx = x + Math.round(Math.cos(k) * (4 + i * 0.7)); const ny = y + Math.round(Math.sin(k) * (3 + i * 0.4)); q.linha(a, b, nx, ny, cor); a = nx; b = ny; } };
const oIrmao = (e: Encenada): { papel: string; ap: Aparencia } => { for (const p of ['irmao', 'irmao2', 'irmao3', 'irmao4']) { const ap = e.quem(p); if (ap) return { papel: p, ap }; } return { papel: 'irmao', ap: alguem('irmao da briga', e.eu.idade + 2, !e.eu.mulher, 'listrada') }; };

/** A porta que bate, a fita no chão do quarto e o biscoito partido ao meio. */
export const brigaIrmao: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = []; const { papel, ap } = oIrmao(e);
  if (e.quando === 'antes') {
    sala(q, e, 0);
    // O motivo está na mão dos dois: o que o texto diz é o que eles puxam.
    const x = e.texto ?? ''; const motivo = /roupa/.test(x) ? 'roupa' : /carregador/.test(x) ? 'fio' : /tabela/.test(x) ? 'tabela' : /apelido/.test(x) ? 'apelido' : /pote/.test(x) ? 'pote' : 'controle';
    const puxa = Math.round(Math.sin(t / 3) * 5); const c = 100 + puxa;
    if (motivo === 'controle') objeto(q, 76, 66, 48, 32, (o) => { o.ret(0, 0, 48, 32, e.ctx.nivel <= 2 ? 12 : 1); o.ret(2, 2, 44, 26, [27, 31, 23, 19][(t >> 2) % 4]!); if (t % 8 < 4) for (let i = 0; i < 26; i += 3) o.ret(2, 2 + i, 44, 1, 6); else { o.elipse(24, 15, 7, 7, 20); o.px(21, 13, 0); o.px(27, 13, 0); } o.ret(18, 30, 12, 2, 2); });
    if (/vizinho bateu/.test(x) && t % 32 > 18) balao(q, 136, 74, 'TOC TOC!', 2, 1);
    const j = gente(q, e.eu, { lado: 1, tronco: -12, pernas: [[-10, 0], [26, 0]], bracos: [[70, 92], [72, 90]], rosto: { vira: 3, expr: 'raiva', fala: t % 6 < 3 } }, 64 + puxa, 153);
    const ji = gente(q, ap, { lado: -1, tronco: 12, pernas: [[-26, 0], [10, 0]], bracos: [[-72, -90], [-70, -92]], rosto: { vira: -3, expr: 'raiva', fala: t % 6 > 2 } }, 136 + puxa, 153);
    const my = j.maos[1][1];
    if (motivo === 'controle') objeto(q, c - 21, my - 4, 42, 9, (o) => { o.ret(0, 0, 42, 9, 1); o.ret(3, 3, 3, 3, 16); for (let i = 9; i < 38; i += 4) { o.ret(i, 2, 2, 2, 5); o.ret(i, 5, 2, 2, 4); } });
    if (motivo === 'roupa') objeto(q, c - 18, my - 4, 36, 22, (o) => { o.ret(0, 0, 36, 7, 19); o.ret(8, 0, 20, 22, 19); o.ret(14, 0, 8, 3, 9); o.elipse(20, 13, 5, 4, 12); o.elipse(15, 17, 2, 2, 13); });
    if (motivo === 'pote') objeto(q, c - 16, my - 15, 33, 24, (o) => { o.ret(0, 0, 33, 4, 27); o.ret(2, 4, 29, 20, 28); o.ret(4, 9, 25, 9, 20); escrever(o, 7, 11, 'MEU!', 16); o.ret(5, 20, 8, 2, 13); });
    if (motivo === 'fio') { for (let i = -18; i < 19; i++) q.ret(c + i, my + Math.round(Math.sin((i + t) / 4) * 1.5), 1, 2, 6); objeto(q, c - 5, my - 5, 11, 11, (o) => { o.ret(0, 0, 11, 11, 6); o.ret(4, 3, 3, 5, 19); }); }
    if (motivo === 'tabela') objeto(q, c - 17, my - 16, 34, 26, (o) => { o.ret(0, 0, 34, 26, 6); escrever(o, 4, 2, 'LOUÇA', 26); for (let y = 9; y < 25; y += 5) { o.ret(2, y, 30, 1, 4); o.ret(25, y + 1, 4, 3, y < 20 ? 16 : 5); } });
    if (motivo === 'apelido') { rabisco(q, 64 + puxa, j.cabeca[1] - 22, t); balao(q, 130, my - 52, 'PIPOCA!', 30, 1); }
    toques.push(toque('eu', 64, 153, j, 'Você COMEÇOU! Você sempre começa!'), toque(papel, 136, 153, ji, 'Eu? EU?! Olha quem fala!'), { x: 136, y: 58, w: 44, h: 20, fala: 'O vizinho, na parede: “Ô DE CASA!”' });
    return toques;
  }
  if (e.escolha === 0) {
    cozinha(q, e, false);
    const k = entre(t, 4, 24); const come = t > 30;
    const j = naCadeira(q, e.eu, 62, 148, { bracos: [[-20, 20], come ? [44, 160] : [60, 100]], maosNoRosto: come, rosto: { vira: 2, olha: come ? 0 : 1, expr: come ? 'sorriso' : 'foco' } });
    const ji = naCadeira(q, ap, 138, 148, { bracos: [come ? [-44, -160] : [-60, -100], [20, -20]], maosNoRosto: come, rosto: { vira: -2, olha: come ? 0 : 1, expr: come ? 'riso' : 'serio' } });
    mesa(q, 34, 126, 132);
    const metade = (x: number, y: number, w: number): void => objeto(q, x, y, w, 9, (o) => { for (let i = 0; i < w; i++) { const h = Math.max(3, Math.round(Math.sqrt(1 - ((i - (w - 1) / 2) / (w / 2)) ** 2) * 9)); o.ret(i, 9 - h, 1, h, 10); o.px(i, 9 - h, 9); } for (let i = 2; i < w - 1; i += 3) o.px(i, 4 + (i % 3), 2); });
    if (come) { const [x, y] = j.maos[1]; metade(x - 3, y - 7, 6); const [a, b] = ji.maos[0]; metade(a - 5, b - 9, 11); for (let i = 0; i < 6; i++) q.px(90 + i * 4, 123 + (i % 2), 10); }
    else { metade(Math.round(vai(97, 78, k)), 115, 8); metade(Math.round(vai(103, 112, k)), 115, 13); }
    toques.push(toque('eu', 62, 148, j, 'Um parte, o outro escolhe. Lei internacional.'), toque(papel, 138, 148, ji, 'Escolho esse. Por acaso é o maior.'));
    return toques;
  }
  if (e.escolha === 1) {
    quarto(q, e, t > 50);
    for (let y = 118; y < 160; y += 6) q.ret(99 - ((y - 118) >> 3), y, 5, 4, (y >> 1) % 2 ? 19 : 1);
    q.ret(98, 60, 4, 56, 19); for (let y = 60; y < 116; y += 8) q.ret(98, y, 4, 4, 1);
    const j = gente(q, e.eu, { lado: -1, bracos: [[-44, 80], [-40, 84]], rosto: { vira: -3, expr: 'raiva', olha: t % 30 < 8 ? 1 : 0 } }, 62, 152);
    const ji = gente(q, ap, { lado: 1, bracos: [[44, -80], [40, -84]], rosto: { vira: 3, expr: 'serio', pisca: t % 20 < 10 } }, 138, 152);
    objeto(q, 104, 146, 13, 8, (o) => { o.ret(0, 0, 13, 8, 26); o.ret(4, 2, 5, 4, 20); }); 
    toques.push(toque('eu', 62, 152, j, 'Alguém avisa que passou da faixa?'), toque(papel, 138, 152, ji, '(Não está ouvindo ninguém. Com muito talento.)'), { x: 92, y: 118, w: 14, h: 40, fala: 'Fronteira. Meia conta como invasão.' });
    return toques;
  }
  sala(q, e, 0); sofa(q, 30, 150, 78);
  const j = posar(q, e.eu, { quadril: 20, pernasNaFrente: true, pernas: [[-30, 20], [30, -20]], bracos: [[-80, -120], [60, 110 + (t % 10 < 3 ? 14 : 0)]], rosto: { vira: 2, expr: t % 50 < 30 ? 'riso' : 'lingua' } }, 66, 148);
  const [mx, my] = j.maos[1]; objeto(q, mx - 2, my - 8, 5, 11, (o) => { o.ret(0, 0, 5, 11, 1); o.px(2, 2, 16); o.px(1, 5, 6); o.px(3, 5, 6); });
  objeto(q, 138, 128, 24, 22, (o) => { o.ret(0, 0, 24, 4, 19); o.ret(2, 4, 3, 18, 18); o.ret(19, 4, 3, 18, 18); });
  const ji = posar(q, ap, { quadril: 20, pernas: [[-16, 0], [16, 0]], bracos: [[-20, 20], [20, -20]], rosto: { costas: t % 60 < 44, expr: 'raiva' } }, 150, 148);
  if (t % 60 < 44) rabisco(q, 150, ji.cabeca[1] - 24, t, 16);
  toques.push({ x: 50, y: 92, w: 34, h: 58, quem: 'eu', fala: 'O controle é meu. Por lei e por sentença.' }, { x: 134, y: 88, w: 32, h: 60, quem: papel, fala: 'Aproveita. Irmão tem memória.' });
  return toques;
};

/** Duas pessoas com razão, um jantar que esfria e uma calçada. */
export const brigaEmCasa: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = []; const { papel, ap } = adulto(e);
  if (e.quando === 'antes') {
    sala(q, e, 82);
    const jm = gente(q, ap, { lado: 1, tronco: 6, bracos: [[-40, -150], [80, 92 + balanco(t, 2) * 8]], rosto: { vira: 3, expr: 'raiva', fala: t % 6 < 4 } }, 58, 152);
    const j = gente(q, e.eu, { lado: -1, bracos: [[-44, 80], [-40, 84]], rosto: { vira: t % 40 < 26 ? 2 : -3, olha: -1, expr: 'raiva' } }, 142, 152);
    const n = Math.min(4, 1 + Math.floor((t % 48) / 12)); for (let i = 0; i < n; i++) rabisco(q, 84 + i * 13, jm.cabeca[1] - 16 - (i % 2) * 7, t + i, i % 2 ? 16 : 1);
    objeto(q, 92, 150, 14, 6, (o) => { o.ret(0, 0, 14, 6, 1); o.px(3, 2, 16); o.px(7, 2, 6); o.px(10, 2, 6); });
    toques.push(toque(papel, 58, 152, jm, 'E outra coisa! E tem mais uma!'), toque('eu', 142, 152, j, '(Olha para o teto. Com estilo.)'), { x: 90, y: 148, w: 18, h: 9, fala: 'O controle. Foi aqui que tudo começou.' });
    return toques;
  }
  if (e.escolha === 0) {
    sala(q, e, 0); relogioDeParede(q, 100, 72, 960 + t * 4);
    const jm = naCadeira(q, ap, 52, 148, { bracos: [[-44, 84], [44, -84]], rosto: { vira: 3, expr: 'raiva', fala: t % 20 < 6 } });
    const j = naCadeira(q, e.eu, 148, 148, { bracos: [[-44, 84], [44, -84]], rosto: { vira: -3, expr: 'raiva', fala: t % 20 > 9 && t % 20 < 16 } });
    mesa(q, 62, 126, 76);
    for (const x of [72, 112]) objeto(q, x, 120, 17, 6, (o) => { o.ret(0, 4, 17, 2, 5); o.ret(2, 1, 13, 3, 20); o.ret(5, 0, 6, 2, 11); }); if (t < 40) for (const x of [80, 120]) for (let i = 0; i < 3; i++) q.px(x + ((t >> 2) + i) % 2, 117 - i * 2, 6);
    const raio = 84 + ((t * 3) % 32); q.ret(raio, 98, 4, 1, 16); q.ret(116 - ((t * 3) % 32), 104, 4, 1, 16);
    toques.push(toque(papel, 52, 148, jm, 'Eu tenho razão.'), toque('eu', 148, 148, j, 'Eu também tenho razão.'), { x: 70, y: 116, w: 62, h: 12, fala: 'O arroz esfriou primeiro. Também tinha razão.' });
    return toques;
  }
  if (e.escolha === 1) {
    quarto(q, e, true); camaDeLado(q, 30, 146, 104, 27);
    const j = posar(q, e.eu, { tronco: -90, cabeca: -90, quadril: 24, pernas: [[90, 90], [90, 90]], bracos: [[60, 120], [40, 100]], rosto: { expr: t % 50 < 34 ? 'raiva' : 'choro', pisca: t % 26 === 0 } }, 84, 146);
    rabisco(q, 60, j.cabeca[1] - 26 - ((t >> 2) % 2), t, 16); rabisco(q, 74, j.cabeca[1] - 36, t + 4, 5);
    objeto(q, 150, 132, 26, 16, (o) => { o.ret(0, 0, 26, 3, 11); o.ret(3, 3, 3, 13, 12); o.ret(20, 3, 3, 13, 12); }); 
    toques.push({ x: 40, y: 104, w: 84, h: 42, quem: 'eu', fala: '(Ensaia a resposta perfeita. Três horas depois.)' });
    return toques;
  }
  ceu(q, 100, t, false, 'tarde'); casinha(q, 16, 126, 56, 31, 30, 29, true, 46); casinha(q, 78, 126, 46, 23, 22, 12, true, 40); casinha(q, 130, 126, 54, 17, 16, 25, true, 48);
  q.ret(0, 124, q.w, 36, 4); q.ret(0, 124, q.w, 2, 5); q.ret(0, 146, q.w, 14, 2);
  const amigo = /quarteirão/.test(e.resultado ?? '') ? undefined : e.quem('amigo');
  if (amigo) {
    const j = naCadeira(q, e.eu, 76, 148, { bracos: [[-20, 20], [44, 30]], rosto: { vira: 2, expr: t % 40 < 18 ? 'serio' : 'sorriso', fala: t % 40 < 18 && t % 5 < 3 } }, 9);
    const ja = naCadeira(q, amigo, 120, 148, { bracos: [[-90, -96], [20, 40]], rosto: { vira: -2, expr: t % 40 < 18 ? 'serio' : 'riso' } }, 9);
    for (const [x, c] of [[94, 16], [104, 19]] as const) objeto(q, x, 136, 6, 12, (o) => { o.ret(0, 2, 6, 10, c); o.ret(2, 0, 2, 2, 6); });
    toques.push(toque('eu', 76, 148, j, 'E aí ela falou do meu cabelo. DO CABELO.'.replace('ela', ap.mulher ? 'ela' : 'ele')), toque('amigo', 120, 148, ja, 'Seu cabelo é ótimo. De longe.'));
    return toques;
  }
  const x = 30 + ((t * 2) % 150); const p = balanco(t, 2);
  const j = gente(q, e.eu, { lado: 1, pernas: [[22 * p, 0], [-22 * p, 0]], bracos: [[16, 50], [16, 50]], rosto: { vira: 3, olha: 1, expr: (t >> 5) % 2 ? 'sorriso' : 'serio' } }, x, 152);
  toques.push(toque('eu', x, 152, j, 'Mais uma volta. Aí eu volto.'));
  return toques;
};

/** O sofá que ficou grande demais, a mochila de sexta e os quatro pratos. */
export const separacao: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = [];
  const mae = e.quem('mae') ?? alguem('mae da separacao', e.eu.idade + 28, true, 'florido'); const pai = e.quem('pai') ?? alguem('pai da separacao', e.eu.idade + 30, false, 'polo');
  if (e.quando === 'antes') {
    sala(q, e, 0);
    const racha = Math.min(20, t); objeto(q, 86, 62, 28, 24, (o) => { o.ret(0, 0, 28, 24, 12); o.ret(2, 2, 24, 20, 20); for (const [x, c, h] of [[7, 16, 9], [14, 27, 6], [20, 26, 10]] as const) { o.elipse(x, 19 - h, 2, 2, 10); o.ret(x - 2, 21 - h, 5, h - 1, c); } let px = 11; for (let y = 2; y < racha + 2; y++) { px += y % 3 === 0 ? 1 : y % 3 === 1 ? -1 : 0; o.px(px, y, 0); } });
    sofa(q, 24, 150, 152); const k = entre(t, 4, 40);
    const jm = posar(q, mae, { quadril: 19, pernasNaFrente: true, pernas: [[-14, 0], [14, 0]], bracos: [[-20, 50], [20, -50]], rosto: { vira: -1, olha: 1, expr: 'serio', fala: t % 24 < 5 } }, Math.round(vai(66, 46, k)), 148);
    const jp = posar(q, pai, { quadril: 19, pernasNaFrente: true, pernas: [[-14, 0], [14, 0]], bracos: [[-20, 50], [20, -50]], rosto: { vira: 1, olha: 1, expr: 'vergonha' } }, Math.round(vai(134, 154, k)), 148);
    const j = posar(q, e.eu, { quadril: 19, pernasNaFrente: true, pernas: [[-12, 10], [12, -10]], bracos: [[-16, 10], [16, -10]], rosto: { vira: t % 30 < 15 ? -3 : 3, expr: 'susto' } }, 100, 148);
    toques.push(toque('mae', 48, 148, jm, 'Não é culpa sua. De ninguém.'), toque('pai', 152, 148, jp, 'Nada vai mudar, tá?'), toque('eu', 100, 148, j, '(Conta as almofadas. Sobraram duas.)'), { x: 86, y: 62, w: 28, h: 24, fala: 'A foto da praia. Ninguém mexeu nela ainda.' });
    return toques;
  }
  if (e.escolha === 0) {
    ceu(q, 96, t, false); const nobre = e.ctx.nivel >= 7; if (nobre) { objeto(q, 0, 50, 128, 78, (o) => { o.ret(0, 0, 128, 78, 20); o.ret(0, 0, 128, 5, 19); for (let i = 26; i < 128; i += 30) if (i < 60 || i > 90) { o.ret(i, 14, 14, 30, 26); o.ret(i + 1, 15, 12, 13, 27); } o.ret(62, 30, 42, 48, 6); o.ret(62, 30, 42, 3, 19); }); for (let i = 130; i < 200; i += 10) q.ret(i, 92, 2, 36, 1); q.ret(128, 98, 72, 2, 19); } else casinha(q, 18, 130, 84, 20, 9, 16, false, 62); q.ret(0, 126, q.w, 34, 4); q.ret(0, 126, q.w, 2, 5); q.ret(0, 148, q.w, 12, 2);
    objeto(q, 72, 92, 22, 36, (o) => { o.ret(0, 0, 22, 36, 1); o.ret(2, 2, 18, 34, 19); });
    const jm = gente(q, mae, { bracos: [[-20, 20], [140, t % 8 < 4 ? 160 : 185]], rosto: { vira: 2, expr: t % 40 < 24 ? 'sorriso' : 'choro' } }, 52, 146);
    const k = entre(t, 10, 50); const p = k < 1 && k > 0 ? balanco(t, 2) : 0; carro(q, 148, 138, nobre ? 1 : 26, nobre ? 2 : 25);
    const jp = gente(q, pai, { lado: -1, bracos: [[-70, -100], [20, 20]], rosto: { vira: -3, expr: 'sorriso' } }, 142, 144);
    const x = Math.round(vai(80, 106, k)); const j = gente(q, e.eu, { lado: 1, pernas: [[16 * p, 0], [-16 * p, 0]], bracos: [[20, 30], [40, 130]], rosto: { vira: t % 30 < 12 ? -3 : 3, expr: 'serio' } }, x, 154);
    objeto(q, x - 15, j.cabeca[1] + 12, 9, 15, (o) => { o.ret(0, 0, 9, 15, 16); o.ret(1, 8, 7, 5, 15); });
    toques.push(toque('mae', 52, 146, jm, 'Domingo às seis! Escova de dente!'), toque('pai', 142, 144, jp, 'Comprei o cereal errado de novo.'), toque('eu', x, 154, j, 'A mochila já sabe o caminho.'));
    return toques;
  }
  cozinha(q, e, true);
  objeto(q, 92, 58, 44, 33, (o) => { o.ret(0, 0, 44, 33, 6); o.ret(0, 0, 44, 7, 16); escrever(o, 14, 1, 'MENU', 6); ['OVO', 'ARROZ', 'OVO', 'OMELETE'].forEach((s, i) => escrever(o, 4, 9 + i * 6, s, 2)); });
  const jp = gente(q, { ...pai, roupa: alguem('avental', 40, false, 'cozinha').roupa }, { lado: -1, bracos: [[-66, -96 + balanco(t, 2) * 14], [-20, -40]], rosto: { vira: -2, expr: t % 40 < 20 ? 'foco' : 'susto' } }, 78, 148);
  for (let i = 0; i < 5; i++) { const k = (t + i * 6) % 30; q.elipse(44 + Math.round(Math.sin(k / 4) * 3), 100 - k, 2 + (k >> 3), 2 + (k >> 3), i % 2 ? 4 : 3); }
  const j = naCadeira(q, e.eu, 142, 150, { bracos: [[-30, 50], [50, 168]], maosNoRosto: true, rosto: { vira: 1, expr: t % 40 < 20 ? 'riso' : 'serio', fala: t % 6 < 2 } });
  objeto(q, j.cabeca[0] + 11, j.cabeca[1] - 5, 4, 10, (o) => { o.ret(0, 0, 4, 10, 1); o.ret(0, 2, 1, 6, 27); });
  mesa(q, 112, 130, 62); objeto(q, 120, 124, 18, 6, (o) => { o.ret(0, 4, 18, 2, 5); o.ret(2, 1, 14, 3, 6); o.elipse(9, 2, 3, 1, 19); });
  toques.push(toque('pai', 78, 148, jp, 'Hoje é especial: omelete com… ovo.'), toque('eu', 142, 150, j, 'Comi, mãe. Comi. Sim, verdura também.'), { x: 92, y: 58, w: 44, h: 33, fala: 'Quatro pratos. Rodízio de quatro dias.' });
  return toques;
};

/** A cadeira vazia. O que cada um faz com ela. */
export const lutoCedo: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = [];
  const { papel, ap } = adulto(e); const preto = (a: Aparencia): Aparencia => { const v = alguem('luto', 40, a.mulher, 'luto'); return { ...a, roupa: v.roupa, tinta: v.tinta }; }; const deLuto = preto(ap);
  if (e.quando === 'antes') {
    sala(q, e, 84);
    // O retrato de quem partiu, as flores, as duas velas: é disto que a casa está cheia.
    objeto(q, 78, 124, 44, 30, (o) => { o.ret(0, 0, 44, 30, 6); o.ret(0, 0, 44, 3, 5); for (let i = 3; i < 44; i += 8) o.ret(i, 3, 2, 27, 5); });
    objeto(q, 86, 92, 28, 32, (o) => { o.ret(0, 0, 28, 32, 12); o.ret(2, 2, 24, 28, 19); o.ret(4, 4, 20, 24, 28); const f = new Quadro(20, 24, 28); f.colar(retrato(e.partiu ?? alguem('quem partiu', 66, true, 'florido'), {}), -6, -7, false); o.colar(f, 4, 4, false); for (let i = 0; i < 9; i++) o.ret(19 + i, i, 3, 1, 0); });
    for (const x of [80, 118]) { q.ret(x - 1, 114, 4, 11, 6); q.ret(x, 110 - ((t + x) % 3 > 1 ? 1 : 0), 2, 4, 19); q.px(x, 112, 18); }
    for (const [x, c] of [[86, 31], [91, 6], [96, 19], [103, 31], [109, 6], [114, 30]] as const) { q.elipse(x, 124, 3, 3, 0); q.elipse(x, 124, 2, 2, c); q.ret(x, 127, 1, 4, 22); }
    // quem é da casa está no velório; a visita só completa a sala
    const daCasa = ['pai', 'mae', 'irmao', 'irmao2', 'avo'].filter((p) => p !== papel && e.quem(p));
    for (const [x, k, m, i] of [[34, 'visita um', true, 0], [170, 'visita dois', false, 1]] as const) gente(q, preto(e.quem(daCasa[i] ?? '') ?? alguem(k, 50, m, 'luto')), { bracos: [[-20, 50], [20, -50]], rosto: { vira: x < 100 ? 2 : -2, olha: 1, expr: 'serio', fala: (t + x) % 30 < 6 } }, x, 142);
    const j = gente(q, preto(e.eu), { bracos: [[-12, 10], [12, -10]], rosto: { vira: t % 50 < 30 ? 3 : 0, expr: t % 50 < 30 ? 'serio' : 'choro' } }, 62, 154);
    const jm = gente(q, deLuto, { lado: -1, bracos: [[-40, -160], [20, 30]], maosNoRosto: true, rosto: { vira: -2, olha: 1, expr: 'choro' } }, 138, 152);
    toques.push(toque('eu', 62, 154, j, 'Ninguém senta ali. Eu também não.'), toque(papel, 138, 152, jm, 'Vem cá. Fica aqui comigo.'), { x: 84, y: 90, w: 32, h: 60, fala: 'Escolheram a foto em que você também estava. Cortaram você.' });
    return toques;
  }
  if (e.escolha === 0) {
    quarto(q, e, true); let j = { cabeca: [56, 126] as readonly number[] } as { cabeca: readonly [number, number] };
    // Deitada de verdade: a cabeça no travesseiro, o corpo embaixo da coberta e o casaco apertado no peito.
    camaDeLado(q, 30, 146, 104, 26, () => { j = posar(q, { ...e.eu, roupa: 'listrada', tinta: [28, 27], estado: 'saudavel' }, { tronco: -90, cabeca: -90, quadril: 12, pernas: [[90, 90], [90, 90]], bracos: [[60, 110], [60, 130]], rosto: { pisca: t > 24, expr: t > 24 ? 'sorriso' : 'choro' } }, 84, 146); });
    objeto(q, j.cabeca[0] + 11, j.cabeca[1] - 9, 24, 17, (o) => { o.ret(0, 3, 24, 14, 27); o.ret(0, 7, 24, 2, 6); o.ret(0, 13, 24, 2, 6); o.ret(4, 0, 6, 4, 28); o.ret(14, 0, 6, 4, 28); });
    for (let i = 0; i < 4; i++) { const k = (t + i * 8) % 32; q.px(j.cabeca[0] + 20 + Math.round(Math.sin(k / 4 + i) * 5), j.cabeca[1] - 10 - k, 19); }
    toques.push({ x: 40, y: 104, w: 84, h: 42, quem: 'eu', fala: 'Ainda tem o cheiro. Não lava. Por favor.' });
    return toques;
  }
  if (e.escolha === 1) {
    cozinha(q, e, true);
    objeto(q, 52, 134, 22, 16, (o) => { o.ret(0, 0, 22, 4, 11); o.ret(2, 4, 3, 12, 12); o.ret(17, 4, 3, 12, 12); });
    const j = gente(q, e.eu, { lado: -1, bracos: [[-62, -92 + balanco(t, 2) * 14], [-10, 0]], rosto: { vira: -2, olha: 1, expr: 'foco' } }, 63, 134);
    for (let i = 0; i < 4; i++) { const k = (t + i * 7) % 28; q.px(42 + Math.round(Math.sin(k / 3) * 3), 100 - k, 6); q.px(44 + Math.round(Math.sin(k / 3) * 3), 99 - k, 6); }
    const jm = naCadeira(q, deLuto, 138, 148, { bracos: [[-46, 158], [46, -158]], maosNoRosto: true, rosto: { olha: 1, pisca: t % 20 < 12, expr: 'choro' } });
    mesa(q, 106, 130, 66); objeto(q, 116, 123, 20, 7, (o) => { o.ret(0, 5, 20, 2, 5); o.ret(2, 1, 16, 4, 6); o.ret(6, 0, 7, 2, 20); });
    toques.push(toque('eu', 63, 134, j, 'Dois dedos de água acima do arroz. Ninguém me ensinou. Eu lembrei.'), toque(papel, 138, 148, jm, 'Você já comeu? …Você que fez?'));
    return toques;
  }
  if (e.escolha === 2) {
    const limpa = Math.min(1, t / 60); salaDeAula(q, e, ['AULA DE HOJE', '7 X 8 = 56']);
    q.ret(23, 55, Math.floor(limpa * 98), 28, e.ctx.nivel >= 5 ? 6 : 21);
    const x = Math.round(23 + limpa * 98); const j = gente(q, escolar(e.eu, e), { lado: 1, pernas: [[-4, 0], [4, 0]], bracos: [[20, 20], [120 + balanco(t, 2) * 14, 150]], rosto: { vira: 2, olha: -1, expr: limpa < 1 ? 'foco' : 'sorriso' } }, Math.max(36, x - 8), 138);
    const [mx, my] = j.maos[1]; objeto(q, mx - 4, my - 4, 11, 6, (o) => { o.ret(0, 0, 11, 3, 11); o.ret(0, 3, 11, 3, 6); }); for (let i = 0; i < 6; i++) q.px(mx - 5 + i * 3, my + 4 + ((t + i * 5) % 24), 6);
    const jp = gente(q, alguem('professora da lousa', 44, true, 'professor'), { lado: -1, bracos: [[-20, 50], [20, -50]], rosto: { vira: -2, expr: 'sorriso' } }, 166, 150);
    toques.push(toque('eu', Math.max(36, x - 8), 138, j, 'Amanhã também?'), toque('', 166, 150, jp, 'Amanhã também. O ano inteiro.'));
    return toques;
  }
  parede(q, RODAPE, 'azulejo', 28, 27); chao(q, RODAPE, 'ladrilho', 5, 4);
  // o espelho conta a verdade: lá dentro, ninguém sorri
  objeto(q, 66, 52, 68, 56, (o) => { o.ret(0, 0, 68, 56, 11); o.ret(3, 3, 62, 50, 27); });
  const dentro = gente(q, e.eu, { bracos: [[-12, 0], [12, 0]], rosto: { expr: 'choro' } }, 84, 121); void dentro;
  q.ret(63, 105, 74, 4, 12); parede(q, 0, 'lisa', 28, 27); for (let y = 109; y < RODAPE; y++) q.ret(0, y, q.w, 1, y % 8 === 0 ? 27 : 28);
  objeto(q, 58, 112, 84, 36, (o) => { o.ret(0, 0, 84, 6, 6); o.ret(30, 0, 24, 3, 5); o.ret(4, 6, 76, 30, 26); o.ret(41, 6, 1, 30, 25); o.ret(36, 18, 3, 4, 19); o.ret(44, 18, 3, 4, 19); });
  const ok = t % 40 < 26; const j = gente(q, e.eu, { bracos: [[-20, 20], [20, -20]], rosto: { vira: -1, expr: ok ? 'riso' : 'serio' } }, 120, 154);
  if (ok) balao(q, 152, 74, 'TUDO BEM!', 26, 1); gota(q, 84 - 6, 86, t);
  toques.push(toque('eu', 120, 154, j, '“Tudo bem?” “Tudo ótimo!” (De novo, mais natural.)'), { x: 68, y: 54, w: 36, h: 50, fala: 'O espelho não ensaiou.' });
  return toques;
};

/** A criança que não quer dormir, e as três técnicas da casa. */
export const historiasOuTelas: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = []; const { papel, ap } = adulto(e, ['mae', 'avo', 'pai']);
  const pijama: Aparencia = { ...e.eu, roupa: 'listrada', tinta: [28, 27] };
  const naCama = (rosto: NonNullable<Parameters<typeof posar>[2]['rosto']>): void => { posar(q, pijama, { tronco: -90, cabeca: -90, quadril: 24, pernas: [[90, 90], [90, 90]], bracos: [[90, 90], [90, 90]], rosto }, 70, 146); objeto(q, 60, 124, 52, 20, (o) => { o.ret(0, 0, 52, 20, 30); o.ret(0, 0, 52, 4, 6); for (let x = 6; x < 52; x += 11) o.ret(x, 9, 4, 4, 19); }); };
  quarto(q, e, true); camaDeLado(q, 26, 146, 90, 30);
  if (e.quando === 'antes') {
    const y = Math.abs(balanco(t, 1)) * 8; const j = gente(q, pijama, { pernas: y ? [[-30, 30], [30, -30]] : [[-8, 0], [8, 0]], bracos: [[-140, -165], [140, 165]], rosto: { expr: 'riso' } }, 70, 130 - y);
    const jm = gente(q, ap, { lado: -1, bracos: [[-60, -84], [-20, 20]], rosto: { vira: -2, olha: -1, expr: t % 30 < 20 ? 'sono' : 'susto' } }, 138, 152);
    objeto(q, jm.maos[0][0] - 8, jm.maos[0][1] - 9, 15, 12, (o) => { o.ret(0, 0, 15, 12, 16); o.ret(3, 3, 9, 5, 19); }); balao(q, 106, 70, 'NÃO!', 16, 2);
    toques.push(toque('eu', 70, 130, j, 'Não tô com sono! NÃO TÔ!'), toque(papel, 138, 152, jm, 'São dez horas. Da noite. Da minha vida.'));
    return toques;
  }
  if (e.escolha === 0) {
    naCama({ expr: t % 40 < 24 ? 'riso' : 'susto' });
    const jm = naCadeira(q, ap, 134, 150, { bracos: [[-54, 110], [54, -110]], rosto: { vira: -2, olha: t % 30 < 20 ? 1 : 0, fala: t % 5 < 3 } });
    objeto(q, 122, jm.maos[0][1] - 4, 25, 12, (o) => { o.ret(0, 0, 25, 12, 16); o.ret(1, 0, 11, 10, 6); o.ret(13, 0, 11, 10, 6); o.ret(3, 2, 7, 4, 27); o.ret(15, 3, 7, 1, 3); o.ret(15, 6, 7, 1, 3); });
    nuvemDePensar(q, 78, 80, 42, 16, [122, 104], () => { const d = Math.round(Math.sin(t / 5) * 2); q.ret(50, 78, 16, 14, 5); for (const x of [50, 56, 62]) q.ret(x, 74, 4, 5, 5); q.ret(56, 85, 4, 7, 12); q.elipse(88, 82 + d, 9, 5, 23); q.ret(96, 74 + d, 7, 7, 23); q.px(101, 76 + d, 0); q.ret(82, 74 + d, 3, 4, 22); q.ret(88, 73 + d, 3, 4, 22); if (t % 12 < 6) { q.ret(104, 78 + d, 5, 2, 18); q.ret(108, 77 + d, 4, 4, 19); } });
    toques.push({ x: 30, y: 112, w: 80, h: 34, quem: 'eu', fala: 'Você pulou a página do dragão.' }, toque(papel, 134, 150, jm, '“…e o dragão, que só queria companhia…”'));
    return toques;
  }
  if (e.escolha === 1) {
    for (let y = 0; y < 160; y++) for (let x = 0; x < 200; x++) { const d = Math.hypot((x - 46) / 1.3, y - 118); if (d > 40 || (d > 32 && (x + y) % 2)) q.p[y * 200 + x] = (y >> 1) % 2 && d < 60 && (x + y) % 2 ? 25 : 0; }
    camaDeLado(q, 26, 146, 90, 25); naCama({ expr: 'serio', olha: 0 });
    const c = [27, 31, 19, 23][(t >> 2) % 4]!; objeto(q, 58, 98, 12, 19, (o) => { o.ret(0, 0, 12, 19, 1); o.ret(1, 2, 10, 14, c); o.elipse(6, 9, 3, 3, 6); o.px(5, 8, 0); o.px(7, 8, 0); });
    for (let i = 0; i < 6; i++) q.ret(54 - i * 3, 104 + ((t + i) % 4) * 2, 2, 1, c);
    for (let i = 0; i < 2; i++) { const k = (t + i * 9) % 18; q.ret(74 + k, 96 - (k >> 1), 1, 5, 6); q.ret(72 + k, 100 - (k >> 1), 3, 2, 6); }
    toques.push({ x: 30, y: 98, w: 80, h: 48, quem: 'eu', fala: '♪ La la la… (sem piscar)'.replace('♪ ', '') }, { x: 56, y: 96, w: 16, h: 22, fala: 'Próximo episódio em 3, 2, 1.' });
    return toques;
  }
  naCama({ pisca: t > 26, expr: t > 26 ? 'sorriso' : 'sono' });
  const avo = e.quem('avo') ?? ap; const ja = naCadeira(q, avo, 134, 150, { tomba: balanco(t, 5), bracos: [[-60, -84 + balanco(t, 4) * 8], [20, -40]], rosto: { vira: -2, olha: 1, fala: t % 8 < 4 } });
  for (let i = 0; i < 3; i++) { const k = (t + i * 11) % 33; const x = 120 - k * 2; const y = 84 - Math.round(Math.sin(k / 4) * 6) - (k >> 2); q.ret(x, y, 1, 6, 6); q.ret(x - 3, y + 5, 4, 2, 6); if (i % 2) q.ret(x, y, 4, 1, 6); }
  if (t > 30) { const k = t % 20; escrever(q, 48 + (k >> 2), 100 - k, 'Z', 28, 1 + (k > 10 ? 1 : 0)); }
  toques.push({ x: 30, y: 112, w: 80, h: 34, quem: 'eu', fala: '(Um pé ainda balança no ritmo.)' }, toque('avo', 134, 150, ja, 'Nana, neném… que amanhã tem mais.'));
  return toques;
};

/** O chiado na noite fria, a bombinha e a bacia de vapor. */
export const peitoChiando: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = []; const { papel, ap } = adulto(e);
  if (e.quando === 'antes') {
    quarto(q, e, true); for (let i = 0; i < 8; i++) q.px(132 + ((i * 7 + (t >> 1)) % 34), 60 + ((i * 11 + t) % 32), 6);
    camaDeLado(q, 30, 148, 84, 27); q.ret(56, 133, 30, 2, 26); const tosse = t % 20 < 6;
    const j = posar(q, e.eu, { quadril: 11, pernasNaFrente: true, pernas: [[-60, 60], [60, -60]], tronco: tosse ? 10 : 0, bracos: [[-36, 110], [36, -110]], rosto: { expr: tosse ? 'dor' : 'choro' } }, 70, 146);
    for (let i = 0; i < 3; i++) { const k = (t + i * 5) % 15; q.linha(86 + k, j.cabeca[1] + 12 - i * 5, 89 + k, j.cabeca[1] + 10 - i * 5, 28); q.linha(89 + k, j.cabeca[1] + 10 - i * 5, 92 + k, j.cabeca[1] + 12 - i * 5, 28); }
    if (tosse) balao(q, 96, 76, 'COF! COF!', 16, 1); else balao(q, 96, 76, 'XIIII...', 26, 1);
    const jm = gente(q, ap, { lado: -1, tronco: -14, bracos: [[-64, -84], [-30, -60]], rosto: { vira: -3, olha: 1, expr: 'susto' } }, 128, 152);
    toques.push(toque('eu', 70, 146, j, '(O peito apita quando respira.)'), toque(papel, 128, 152, jm, 'Calma. Puxa devagar. Comigo.'));
    return toques;
  }
  if (e.escolha === 0) {
    parede(q, RODAPE, 'lisa', 6, 5); q.ret(0, 96, q.w, 20, 24); chao(q, RODAPE, 'ladrilho', 5, 4);
    objeto(q, 100, 52, 46, 40, (o) => { o.ret(0, 0, 46, 40, 20); const s = t % 20 < 10 ? 1 : 0; for (const d of [-1, 1]) { o.elipse(23 + d * 10, 23, 7 + s, 11 + s, 17); o.elipse(23 + d * 10, 23, 4 + s, 7 + s, 31); } o.ret(22, 4, 3, 14, 16); o.linha(23, 17, 16, 22, 16); o.linha(24, 17, 31, 22, 16); });
    objeto(q, 44, 126, 54, 24, (o) => { o.ret(0, 0, 54, 7, 27); o.ret(4, 7, 4, 17, 3); o.ret(46, 7, 4, 17, 3); });
    const puxa = t % 24 < 12; const j = posar(q, e.eu, { quadril: 26, pernasNaFrente: true, pernas: [[-16, 0], [16, 0]], bracos: [[-20, 20], puxa ? [48, 150] : [60, 100]], maosNoRosto: puxa, rosto: { vira: 2, olha: 0, expr: puxa ? 'foco' : 'riso' } }, 70, 150);
    const [mx, my] = j.maos[1]; objeto(q, mx - 4, my - 8, 8, 11, (o) => { o.ret(3, 0, 4, 7, 5); o.ret(0, 6, 8, 4, 27); }); if (!puxa) for (let i = 0; i < 4; i++) q.px(mx - 2 + i * 2, my - 12 - ((t + i) % 5), 6);
    // No colo de quem trouxe; a pediatra ao lado do cartaz, com a vareta no balão preguiçoso.
    const jc = gente(q, ap, { bracos: [[-10, 20], [64, 96]], rosto: { vira: 2, olha: 1, expr: 'sorriso' } }, 36, 152); toques.push(toque(papel, 36, 152, jc, 'Um, dois, três… puxa.'));
    const jm = gente(q, alguem('pediatra do posto', 39, true, 'jaleco'), { lado: -1, bracos: [[-104, -124], [20, 30]], rosto: { vira: -2, expr: 'sorriso', fala: t % 6 < 3 } }, 160, 150); q.linha(jm.maos[0][0], jm.maos[0][1], 128, 80, 11); q.linha(jm.maos[0][0], jm.maos[0][1] + 1, 128, 81, 12);
    toques.push(toque('eu', 70, 150, j, 'Sopra a vela… cheira a flor…'), toque('', 156, 150, jm, 'Aqui moram dois balões. Este é preguiçoso.'), { x: 100, y: 52, w: 46, h: 40, fala: 'Os dois balões. O da esquerda precisa de ajuda.' });
    return toques;
  }
  cozinha(q, e, true); const avo = e.quem('avo') ?? alguem('vo do cha', 68, true, 'florido');
  const j = naCadeira(q, e.eu, 82, 148, { bracos: [[-36, 60], [36, -60]], rosto: { olha: 1, expr: t % 30 < 20 ? 'serio' : 'lingua' } });
  objeto(q, j.cabeca[0] - 16, j.cabeca[1] - 14, 32, 13, (o) => { o.ret(2, 0, 28, 13, 6); o.ret(0, 4, 32, 9, 6); for (let x = 3; x < 30; x += 7) o.ret(x, 2, 3, 11, 16); });
  mesa(q, 48, 130, 76); objeto(q, 66, 121, 32, 9, (o) => { o.ret(0, 0, 32, 3, 28); o.ret(2, 3, 28, 6, 27); });
  for (let i = 0; i < 8; i++) { const k = (t + i * 4) % 30; q.elipse(70 + i * 3 + Math.round(Math.sin(k / 3 + i) * 3), 118 - k, 1 + (k >> 4), 1 + (k >> 4), i % 2 ? 6 : 28); }
  objeto(q, 104, 120, 11, 10, (o) => { o.ret(0, 0, 9, 10, 23); o.ret(9, 2, 2, 5, 22); o.ret(1, 0, 7, 2, 21); });
  const ja = gente(q, avo, { lado: -1, bracos: [[-64, -96 + balanco(t, 3) * 8], [-20, 30]], rosto: { vira: -2, olha: 1, expr: 'sorriso' } }, 144, 152);
  toques.push(toque('eu', 82, 148, j, 'Tem gosto de mato.'), toque('avo', 144, 152, ja, 'É mato. Mas é mato dos bons.'), { x: 102, y: 118, w: 14, h: 12, fala: 'Guaco, eucalipto e mais um que ela não conta.' });
  return toques;
};

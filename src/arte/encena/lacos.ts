/** O que volta da família e da rua: a babá, a mãe que trabalha, a peneira, os dois Natais, o bolo da vó e o irmão que viu. */
import { casinha, ceu } from '../fora.ts';
import { escrever } from '../letras.ts';
import { chao, objeto, parede } from '../moveis.ts';
import type { Quadro } from '../quadro.ts';
import { balao, cozinha, escolar, naCadeira, nuvemDePensar, quarto } from './lugares.ts';
import { adulto, alguem, balanco, coracao, costas, entre, gente, gota, grito, sala, toque, vai, type Cenario, type Toque } from './pecas.ts';

const mesaDe = (q: Quadro, x: number, y: number, w: number, c = 11, s = 12): void => objeto(q, x, y, w, 26, (o) => { o.ret(0, 0, w, 4, c); o.ret(0, 3, w, 2, s); o.ret(4, 5, 4, 21, s); o.ret(w - 8, 5, 4, 21, s); });
const peru = (q: Quadro, x: number, y: number, t: number, quente = true): void => { objeto(q, x - 13, y - 11, 26, 13, (o) => { o.ret(0, 10, 26, 3, 5); o.elipse(13, 6, 9, 5, 18); o.ret(8, 3, 8, 2, 19); o.ret(1, 5, 5, 3, 18); o.ret(0, 4, 2, 2, 6); o.ret(20, 5, 5, 3, 18); o.ret(24, 4, 2, 2, 6); }); if (quente) for (const i of [-5, 1, 6]) q.px(x + i, y - 13 - ((t + i * 3) % 9 + 9) % 9, 6); };
const arvoreDeNatal = (q: Quadro, x: number, chaoY: number, t: number): void => objeto(q, x - 16, chaoY - 52, 32, 52, (o) => { o.ret(14, 44, 5, 8, 12); for (let k = 0; k < 3; k++) for (let j = 0; j < 16; j++) { const w = 4 + j + k * 2; o.ret(16 - (w >> 1), 5 + k * 12 + j, w, 1, j > 13 ? 21 : 22); } o.ret(14, 1, 5, 5, 19); for (const [i, j] of [[16, 12], [12, 22], [20, 24], [9, 34], [17, 35], [23, 36], [14, 29]] as const) o.ret(i, j, 2, 2, (i + j + (t >> 2)) % 3 ? 16 : 19); });

export const babaFoi: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = []; const baba = alguem('baba em tempo integral', 44, true, 'florido'); const { papel, ap } = adulto(e);
  if (e.quando === 'antes') {
    sala(q, e, 0); objeto(q, 124, 54, 40, 76, (o) => { o.ret(0, 0, 40, 76, 12); o.ret(3, 3, 34, 73, 28); o.ret(3, 50, 34, 26, 4); o.elipse(28, 14, 4, 4, 20); }); q.ret(166, 62, 12, 62, 11); q.ret(168, 92, 2, 3, 19);
    const jb = gente(q, baba, { lado: -1, tronco: -14, bracos: [[-50, -70], [-40, -60]], rosto: { vira: -2, olha: 1, expr: 'choro' } }, 128, 148); objeto(q, 146, 132, 24, 17, (o) => { o.ret(0, 3, 24, 14, 30); o.ret(8, 0, 8, 4, 19); o.ret(3, 3, 2, 14, 19); o.ret(19, 3, 2, 14, 19); });
    const j = gente(q, e.eu, { lado: 1, bracos: [[74, 84], [64, 80]], rosto: { vira: 3, olha: -1, expr: 'choro', fala: t % 6 < 3 } }, 106, 152); for (const [x, y] of [[j.cabeca[0] + 9, j.cabeca[1]], [jb.cabeca[0] - 9, jb.cabeca[1]]] as const) gota(q, x, y, t + x);
    const jm = gente(q, ap, { lado: 1, bracos: [[10, 20], [50, 150]], maosNoRosto: true, rosto: { vira: 3, olha: 1, expr: 'vergonha' } }, 50, 148);
    toques.push(toque('', 128, 148, jb, 'Você come tudo, viu? E dorme de meia.'), toque('eu', 106, 152, j, 'Não vai! NÃO VAI!'), toque(papel, 50, 148, jm, '(Ela sabia a música de dormir. Eu não sei.)')); return toques;
  }
  if (e.escolha === 0) {
    ceu(q, 110, t, false, 'tarde'); objeto(q, 20, 60, 60, 64, (o) => { o.ret(0, 0, 60, 64, 20); o.ret(0, 0, 60, 6, 26); o.ret(16, 24, 28, 40, 2); escrever(o, 12, 11, 'ESCOLA', 26); }); casinha(q, 130, 124, 44, 31, 30, 16, false, 34); q.ret(0, 122, q.w, 38, 4); q.ret(0, 122, q.w, 2, 5);
    objeto(q, 92, 58, 32, 30, (o) => { o.ret(0, 0, 32, 30, 6); o.ret(0, 0, 32, 8, 16); escrever(o, 7, 2, 'SEXTA', 6); coracao(o, 16, 15, 16); });
    const k = entre(t, 0, 22); const x = Math.round(vai(54, 102, k)); const chega = k >= 1; const p = balanco(t, 1); const jm = gente(q, ap, { lado: -1, tronco: chega ? -12 : 0, bracos: chega ? [[-60, -80], [-50, -70]] : [[-80, -60], [-100, -80]], rosto: { vira: -3, olha: 1, expr: 'riso' } }, 128, 150);
    const j = gente(q, escolar(e.eu, e), { lado: 1, pernas: chega ? [[-4, 0], [6, 0]] : [[40 * p, -20], [-40 * p, -20]], bracos: [[80, 90], [95, 100]], rosto: { vira: 3, expr: 'riso' } }, x, 152); q.ret(x - 16, j.cabeca[1] + 12, 8, 14, 16); q.ret(x - 16, j.cabeca[1] + 15, 8, 2, 19);
    toques.push(toque(papel, 128, 150, jm, 'É sexta! Saí mais cedo. Saí correndo.'), toque('eu', x, 152, j, 'Você VEIO!'), { x: 92, y: 58, w: 32, h: 30, fala: 'Sexta é dela.' }); return toques;
  }
  sala(q, e, 0); const nova = alguem('a baba nova', 30, true, 'social'); const jn = gente(q, nova, { bracos: [[-20, 60], [30, 120]], pernas: [[-2, 0], [2, 0]], rosto: { vira: 2, olha: 1, expr: 'serio' } }, 146, 148); objeto(q, jn.maos[1][0] - 9, jn.maos[1][1] - 10, 16, 20, (o) => { o.ret(0, 0, 16, 20, 11); o.ret(2, 3, 12, 15, 6); for (let i = 0; i < 4; i++) { o.ret(3, 5 + i * 3, 2, 2, i < Math.floor(t / 8) % 5 ? 23 : 4); o.ret(6, 5 + i * 3, 7, 1, 4); } });
  objeto(q, 66, 62, 46, 32, (o) => { o.ret(0, 0, 46, 32, 6); o.ret(2, 26, 42, 4, 23); for (const [x, h, c] of [[16, 16, 30], [28, 10, 26]] as const) { o.elipse(x, 25 - h, 3, 3, 10); o.ret(x - 2, 28 - h, 5, h - 2, c); } o.ret(19, 18, 8, 1, 10); o.elipse(40, 5, 3, 3, 19); coracao(o, 7, 8, 16); });
  const j = gente(q, e.eu, { quadril: 4, pernasNaFrente: true, pernas: [[-50, -10], [50, 10]], bracos: [[-20, 60], [20, -60]], rosto: { vira: t % 40 < 26 ? -2 : 1, olha: -1, expr: 'vergonha' } }, 92, 152); for (let i = 0; i < 4; i++) objeto(q, 116 + i * 5, 150 - i * 2, 4, 4, (o) => o.ret(0, 0, 4, 4, [16, 26, 19, 23][i]!)); q.px(88, 62, 16);
  toques.push(toque('', 146, 148, jn, 'Banho: feito. Lanche: feito. Cantar não está na lista.'), toque('eu', 92, 152, j, 'A outra cantava.'), { x: 66, y: 62, w: 46, h: 32, fala: 'Você e ela, de giz de cera. Ninguém tirou da parede.' }); return toques;
};

export const maeTrabalha: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = []; const mae = e.quem('mae') ?? adulto(e).ap; const pronta = { ...mae, roupa: 'blazer' as const, tinta: undefined };
  if (e.quando === 'antes') {
    sala(q, e, 0); objeto(q, 124, 56, 42, 84, (o) => { o.ret(0, 0, 42, 84, 12); o.ret(3, 3, 36, 76, 28); o.linha(8, 30, 20, 10, 6); o.linha(10, 36, 26, 10, 6); });
    const jm = gente(q, pronta, { lado: 0, bracos: [[-44, 70 + balanco(t, 3) * 6], [44, -70]], rosto: { vira: -2, olha: 1, expr: t % 40 < 26 ? 'vergonha' : 'sorriso', fala: t % 7 < 3 } }, 112, 150); q.ret(jm.cabeca[0] + 9, jm.cabeca[1] + 14, 5, 6, 6); q.px(jm.cabeca[0] + 11, jm.cabeca[1] + 16, 16);
    const j = gente(q, escolar(e.eu, e), { lado: 1, bracos: [[10, 10], [30, 110]], rosto: { vira: 3, olha: -1, expr: 'serio' } }, 60, 152); q.ret(44, j.cabeca[1] + 12, 9, 15, 16); q.ret(44, j.cabeca[1] + 16, 9, 2, 19); objeto(q, 160, 136, 16, 14, (o) => { o.ret(0, 3, 16, 11, 11); o.ret(5, 0, 6, 4, 12); });
    toques.push(toque('mae', 112, 150, jm, 'Ficou estranho? A etiqueta ainda está aqui. O que você acha?'), toque('eu', 60, 152, j, '(Ela está bonita. Ela está com cara de quem sai.)')); return toques;
  }
  if (e.escolha === 0) {
    cozinha(q, e, true); const j = naCadeira(q, e.eu, 66, 146, { bracos: [[-30, 60], [50, 140]], rosto: { vira: 2, olha: 0, expr: 'riso' } }); const g = balanco(t, 2); const jm = naCadeira(q, pronta, 122, 146, { bracos: [[-80 - g * 20, -140], [80 + g * 20, 150]], rosto: { vira: -2, olha: 0, expr: 'riso', fala: t % 4 < 3 } }); mesaDe(q, 44, 128, 102);
    for (const x of [66, 122]) objeto(q, x - 11, 121, 22, 8, (o) => { o.ret(0, 5, 22, 3, 6); o.ret(4, 2, 13, 4, x === 66 ? 18 : 23); }); nuvemDePensar(q, 94, 74, 34, 14, [118, 96], () => { q.ret(78, 72, 14, 12, 3); q.ret(80, 74, 10, 6, 28); for (let i = 0; i < 4; i++) q.ret(98 + i * 2, 84 - ((t >> 1) % 9) - i * 3, 8, 2, i % 2 ? 6 : 5); q.ret(98, 76, 12, 9, 2); q.px(108, 78, 16); });
    toques.push(toque('mae', 122, 146, jm, 'Aí a impressora cuspiu cento e quarenta folhas. Em branco!'), toque('eu', 66, 146, j, 'E o seu chefe?! Ele VIU?!'), { x: 66, y: 60, w: 58, h: 30, fala: 'A impressora ganhou nome. É Cleide.' }); return toques;
  }
  sala(q, e, 0); q.ret(140, 60, 22, 2, 12); q.linha(151, 62, 151, 66, 3); q.linha(151, 66, 141, 72, 3); q.linha(151, 66, 161, 72, 3); objeto(q, 138, 70, 27, 42, (o) => { o.ret(4, 0, 19, 40, 26); o.ret(0, 2, 5, 28, 25); o.ret(22, 2, 5, 28, 25); o.ret(11, 0, 5, 18, 6); o.ret(13, 20, 1, 1, 19); o.ret(17, 30, 6, 7, 6); });
  objeto(q, 36, 114, 92, 36, (o) => { o.ret(0, 4, 92, 32, 30); o.ret(3, 0, 86, 20, 31); o.ret(0, 14, 6, 20, 29); o.ret(86, 14, 6, 20, 29); }); const jm = naCadeira(q, mae, 92, 148, { bracos: [[-64, -84], [30, -50]], rosto: { vira: t % 44 < 22 ? 3 : -2, olha: t % 44 < 22 ? -1 : 1, expr: t % 44 < 22 ? 'serio' : 'sorriso' } }, 17); const j = naCadeira(q, e.eu, 64, 148, { bracos: [[20, 60], [70, 86]], tomba: 4, rosto: { vira: 2, pisca: t % 30 < 20, expr: 'sorriso' } }, 17); q.ret(150, 112 - ((t >> 3) % 2), 1, 1, 5);
  toques.push(toque('mae', 92, 148, jm, 'Claro que eu fico. …Claro.'), toque('eu', 64, 148, j, 'Promete?'), { x: 136, y: 58, w: 32, h: 56, fala: 'O blazer ficou com a etiqueta.' }); return toques;
};

const campinho = (q: Quadro, t: number): void => { ceu(q, 88, t, false, 'quente'); for (let i = 0; i < 6; i++) casinha(q, i * 36 - 8, 88, 34, [17, 9, 28, 24, 31, 20][i]!, [16, 10, 27, 23, 30, 9][i]!, 16, false, 20); for (let x = 0; x < 200; x += 6) q.linha(x, 78, x + 6, 94, 3); for (let x = 0; x < 200; x += 6) q.linha(x + 6, 78, x, 94, 3); q.ret(0, 77, q.w, 1, 2); q.ret(0, 94, q.w, 66, 10); q.ret(0, 94, q.w, 1, 12); for (let i = 0; i < 90; i++) q.ret((i * 47) % 200, 97 + ((i * 29) % 62), 2, 1, i % 3 ? 9 : 23); q.ret(0, 146, q.w, 1, 8); };
const bola = (q: Quadro, x: number, y: number, t: number): void => { q.elipse(x, y, 5, 5, 0); q.elipse(x, y, 4, 4, 6); const g = t % 4; q.ret(x - 1 + (g === 1 ? 1 : 0), y - 1 + (g === 2 ? 1 : 0), 2, 2, 1); q.px(x - 3, y + 1, 2); q.px(x + 3, y - 1, 2); };
const trave = (q: Quadro, rede = 0): void => { for (let i = 0; i < 46; i += 5) { q.linha(130 + i, 76, 130 + i + (i > 15 && i < 32 ? rede : 0), 122, 5); q.linha(130, 78 + i, 176, 78 + i, 5); } q.ret(128, 73, 50, 3, 6); q.ret(128, 73, 3, 50, 6); q.ret(175, 73, 3, 50, 6); q.ret(128, 76, 50, 1, 2); };

export const peneira: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = []; const eu = { ...e.eu, roupa: 'atleta' as const, tinta: [16, 15] as const }; const ol = { ...alguem('olheiro da peneira', 58, false, 'linho'), cabelo: 0, barba: 1, pele: 3 }; campinho(q, t);
  const olheiro = (x: number, expr: 'serio' | 'susto' | 'sono' | 'sorriso', escreve = false) => { const j = gente(q, ol, { lado: -1, bracos: [[-50, escreve ? -100 - balanco(t, 1) * 6 : -110], [-36, -90]], rosto: { vira: -3, olha: escreve ? 1 : 0, expr } }, x, 132); q.ret(j.cabeca[0] - 13, j.cabeca[1] - 9, 24, 2, 11); q.ret(j.cabeca[0] - 8, j.cabeca[1] - 14, 15, 6, 8); q.ret(j.cabeca[0] - 8, j.cabeca[1] - 10, 15, 2, 12); const [a, b] = j.maos[0]; objeto(q, a - 6, b - 9, 11, 13, (o) => { o.ret(0, 0, 11, 13, escreve ? 9 : 11); o.ret(1, 2, 9, 10, escreve ? 10 : 6); for (let i = 0; i < (escreve ? Math.min(3, Math.floor(t / 8)) : 2); i++) o.ret(2, 4 + i * 3, 7, 1, 2); }); return j; };
  if (e.quando === 'antes') {
    const jo = olheiro(158, 'serio'); const n = gente(q, { ...alguem('boleiro dois', e.eu.idade, false, 'atleta'), tinta: [16, 15] }, { bracos: [[-40, 60], [40, -60]], pernas: [[-20 + balanco(t, 2) * 10, 0], [20, 0]], rosto: { vira: 2, expr: 'serio' } }, 40, 136); const j = gente(q, eu, { bracos: [[-20, 30], [46, -96]], pernas: [[-10, 0], [12, 0]], rosto: { vira: 2, olha: 0, expr: 'susto' } }, 92, 152); bola(q, 108, 149, 0);
    const pulsa = t % 8 < 3 ? 1 : 0; { const [cx, cy, r] = [j.cabeca[0], j.cabeca[1] + 20, 4 + pulsa]; for (const g of [1, 0]) { q.elipse(cx - r + 1, cy - 2, r + g, r + g, g ? 0 : 16); q.elipse(cx + r - 1, cy - 2, r + g, r + g, g ? 0 : 16); for (let y = 0; y <= r * 2 - 1 + g; y++) { const w = Math.round((r * 2 - 1) * (1 - y / (r * 2))) + g; q.ret(cx - w, cy + y, w * 2 + 1, 1, g ? 0 : 16); } } q.ret(cx - r, cy - 4, 2, 2, 6); } if (pulsa) grito(q, j.cabeca[0], j.cabeca[1] + 18, t, 19); balao(q, 132, 62, 'PRIII!', 2, 1);
    toques.push(toque('eu', 92, 152, j, 'Tum-tum. Tum-tum. Tum-TUM.'), toque('', 158, 132, jo, '(Anotou uma coisa. Era a lista do mercado.)'), toque('', 40, 136, n, 'Aquele ali é o homem. Não olha. NÃO OLHA.')); return toques;
  }
  if (e.escolha === 0) {
    const k = entre(t, 20, 60); for (const i of [0, 1]) { const p = balanco(t + i, 2); gente(q, { ...alguem(`levado ${i}`, e.eu.idade, false, 'atleta'), tinta: [16, 15] }, { lado: 1, pernas: [[16 * p, 0], [-16 * p, 0]], bracos: [[10, 20], [-10, 20]], rosto: { vira: 3, expr: 'riso' } }, Math.round(vai(118, 142, k)) + i * 20, 130); } const jo = olheiro(176, 'serio');
    const p = Math.abs(balanco(t, 2)); const alto = (t * 2) % 24; const y = 118 - Math.round(Math.sin((alto / 24) * Math.PI) * 30); const j = gente(q, eu, { pernas: [[-6, 0], [alto < 4 || alto > 20 ? 70 : 12, alto < 4 || alto > 20 ? 30 : 0]], bracos: [[-80, -100], [80, 100]], rosto: { vira: 2, olha: -1, expr: 'riso' } }, 70, 152 - p); bola(q, 88, y + 14, t); escrever(q, 34, 106, `${14 + (Math.floor(t / 12) % 30)}`, 6, 2);
    toques.push(toque('eu', 70, 152, j, 'Quinze! Dezesseis! Quem está olhando? Ninguém? Dezessete!'), toque('', 160, 132, jo, 'Você e você. O das embaixadas… se diverte.')); return toques;
  }
  if (e.certo) {
    trave(q, 5); const g = alguem('goleiro da peneira', 14, false, 'moletom'); gente(q, g, { lado: -1, tronco: -70, quadril: 9, pernas: [[70, 90], [60, 90]], bracos: [[-120, -110], [-140, -130]], rosto: { vira: -2, expr: 'dor' } }, 142, 138); bola(q, 158, 108 + (t % 6 < 3 ? 0 : 1), 0); const p = Math.abs(balanco(t, 1)) * 8; const j = gente(q, eu, { bracos: [[-150, -165], [150, 165]], pernas: [[-24, -10], [24, 10]], rosto: { expr: 'riso', fala: true } }, 78, 152 - p); grito(q, j.cabeca[0], j.cabeca[1] - 4, t, 19);
    const jo = gente(q, ol, { lado: 1, bracos: [[50, 100], [40, 90 + balanco(t, 1) * 8]], rosto: { vira: 3, olha: 1, expr: 'susto' } }, 38, 134); q.ret(jo.cabeca[0] - 11, jo.cabeca[1] - 9, 24, 2, 11); q.ret(jo.cabeca[0] - 7, jo.cabeca[1] - 14, 15, 6, 8); const [a, b] = jo.maos[1]; objeto(q, a - 2, b - 8, 16, 13, (o) => { o.ret(0, 0, 16, 13, 9); for (let i = 0; i < Math.min(3, Math.floor(t / 7)); i++) o.ret(2, 3 + i * 3, 11, 1, 2); });
    toques.push(toque('eu', 78, 152, j, 'FOI TORTO MAS FOI!'), toque('', 38, 134, jo, 'Como escreve o seu nome? Este papel é do pão, não repara.')); return toques;
  }
  trave(q); const jo = olheiro(44, 'sono'); const r = Math.min(60, t * 2); bola(q, 118 + r, 150, t); const j = gente(q, eu, { lado: 1, tronco: 88, quadril: 6, pernas: [[-80, -100 + balanco(t, 2) * 6], [-70, -60]], bracos: [[150, 130], [110, 90]], rosto: { vira: 2, olha: -1, expr: 'dor' } }, 88, 152); for (let i = 0; i < 8; i++) q.px(76 + ((i * 11 + t) % 44), 148 - ((i * 5 + t) % 10), 9);
  toques.push({ x: 70, y: 124, w: 62, h: 30, quem: 'eu', fala: 'A bola me passou a perna.' }, toque('', 44, 132, jo, '(Bocejou. Olhou o relógio. Era cebola que faltava.)')); void j; return toques;
};

export const doisNatais: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = []; const mae = e.quem('mae') ?? alguem('mae do natal', 42, true, 'florido'); const pai = e.quem('pai') ?? alguem('pai do natal', 44, false, 'camiseta');
  const gorro = (c: readonly [number, number]): void => { for (let i = 0; i < 9; i++) q.ret(c[0] - 9 + i, c[1] - 11 - i, 18 - i * 2, 1, 16); q.ret(c[0] - 10, c[1] - 10, 20, 3, 6); q.elipse(c[0] + 1, c[1] - 21, 2, 2, 6); };
  if (e.quando === 'antes') {
    parede(q, 116, 'lisa', 20, 9); q.ret(100, 0, 100, 116, 27); chao(q, 116, 'tabua', 10, 11); q.ret(99, 0, 3, 160, 0); arvoreDeNatal(q, 32, 128, t); arvoreDeNatal(q, 172, 128, t + 5); escrever(q, 52, 62, '22:00', 16, 1); escrever(q, 128, 62, '00:00', 26, 1);
    const jm = gente(q, mae, { lado: 1, bracos: [[60, 84], [70, 88]], rosto: { vira: 3, expr: 'sorriso', fala: t % 8 < 4 } }, 62, 148); peru(q, 82, 116, t); const jp = gente(q, pai, { lado: -1, bracos: [[-60, -84], [-70, -88]], rosto: { vira: -3, expr: 'sorriso', fala: t % 8 > 3 } }, 142, 148); peru(q, 122, 116, t, false); gorro(jm.cabeca); gorro(jp.cabeca);
    const j = gente(q, e.eu, { bracos: [[-60, -84], [60, 84]], rosto: { vira: t % 24 < 12 ? -3 : 3, olha: 0, expr: 'susto' } }, 101, 155);
    toques.push(toque('mae', 62, 148, jm, 'Às dez, hein? O seu prato já está feito.'), toque('pai', 142, 148, jp, 'À meia-noite! Eu requento o peru. É o mesmo peru.'), toque('eu', 101, 155, j, '(Dois perus. Um estômago.)')); return toques;
  }
  if (e.escolha === 0) {
    ceu(q, 120, t, true); objeto(q, 30, 60, 84, 66, (o) => { o.ret(0, 0, 84, 66, 6); o.ret(0, 0, 84, 16, 16); escrever(o, 14, 5, 'FARMÁCIA 24H', 6); o.ret(6, 22, 42, 30, 28); for (let i = 0; i < 4; i++) for (let k = 0; k < 2; k++) o.ret(9 + i * 9, 27 + k * 13, 6, 9, [16, 23, 27, 19][(i + k) % 4]!); o.ret(54, 22, 24, 44, 28); o.ret(65, 22, 2, 44, 4); }); objeto(q, 120, 64, 14, 14, (o) => { o.ret(5, 0, 4, 14, t % 10 < 7 ? 23 : 21); o.ret(0, 5, 14, 4, t % 10 < 7 ? 23 : 21); }); q.ret(0, 124, q.w, 36, 3); q.ret(0, 124, q.w, 2, 4);
    const j = gente(q, e.eu, { bracos: [[-46, 60], [50, 140]], rosto: { vira: 2, olha: 1, expr: 'dor' } }, 124, 152); gorro(j.cabeca); objeto(q, j.cabeca[0] - 11, j.cabeca[1] + 17, 23, 15, (o) => { o.elipse(11, 7, 11, 7, e.eu.tinta?.[0] ?? 23); o.ret(5, 2, 6, 2, 6); }); const [x, y] = j.maos[1]; objeto(q, x - 4, y - 12, 10, 13, (o) => { o.ret(0, 0, 10, 13, 28); o.ret(1, 4, 8, 8, 6); }); for (let i = 0; i < 5; i++) q.px(x - 2 + ((i * 3) % 7), y - 10 - ((t + i * 5) % 16), 6); if (t % 40 > 30) balao(q, 150, 90, 'BURP', 22, 1);
    toques.push(toque('eu', 124, 152, j, 'O peru de cá e o peru de lá se encontraram. Aqui dentro.'), { x: 30, y: 60, w: 84, h: 60, fala: 'A fila tem mais três filhos de pais separados.' }); return toques;
  }
  sala(q, e, 82); arvoreDeNatal(q, 166, 130, t); const am = [alguem('amigo do natal um', e.eu.idade, true, 'listrada'), alguem('amigo do natal dois', e.eu.idade, false, 'moletom')]; const ja = am.map((a, i) => naCadeira(q, a, [48, 132][i]!, 144, { bracos: [[-40, 70], t % 10 < 5 === (i === 0) ? [50, 150] : [30, 80]], rosto: { vira: i ? -2 : 2, expr: 'riso', fala: t % 9 < 4 } })); const j = naCadeira(q, e.eu, 90, 144, { bracos: [[-40, 60], [44, 130]], rosto: { vira: 1, olha: 1, expr: t % 40 < 26 ? 'riso' : 'vergonha' } }); gorro(j.cabeca); mesaDe(q, 32, 128, 118);
  objeto(q, 70, 120, 42, 10, (o) => { o.elipse(21, 5, 20, 4, 18); o.elipse(21, 4, 17, 3, 19); for (const i of [9, 17, 25, 32]) o.ret(i, 3, 3, 2, 16); }); const [hx, hy] = j.maos[1]; objeto(q, hx - 3, hy - 10, 8, 13, (o) => { o.ret(0, 0, 8, 13, 1); o.ret(1, 1, 6, 10, 28); }); if (t > 14) { balao(q, 120, 60, 'MÃE: TÁ BOM', 31, 1); if (t > 28) balao(q, 126, 76, 'PAI: OK.', 26, 1); }
  toques.push(toque('eu', 90, 144, j, '“Ok” com ponto. Ele usou ponto.'), toque('', 48, 144, ja[0]!, 'Meu amigo secreto é… metido a engraçado!'), toque('', 132, 144, ja[1]!, 'Passa a de calabresa. Ninguém pergunta nada aqui.')); return toques;
};

export const receitaDaVo: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = []; const avo = e.quem('avo') ?? alguem('avo da receita', 70, true, 'florido'); cozinha(q, e, false);
  const tigela = (x: number, y: number, c = 28): void => objeto(q, x - 15, y - 13, 30, 14, (o) => { for (let i = 0; i < 12; i++) o.ret(Math.round(i * 0.6), 2 + i, 30 - Math.round(i * 1.2), 1, i < 2 ? 6 : c); o.ret(3, 0, 24, 3, 19); });
  const fuba = (x: number, y: number): void => objeto(q, x, y - 20, 15, 20, (o) => { o.ret(0, 0, 15, 20, 19); o.ret(0, 5, 15, 8, 16); escrever(o, 0, 7, 'FUB', 6); });
  if (e.quando === 'antes') {
    const ja = gente(q, avo, { lado: -1, bracos: [[-100, -130], [30, 60]], rosto: { vira: -2, olha: 1, expr: 'serio', fala: t % 6 < 3 } }, 134, 148); const j = gente(q, e.eu, { quadril: 30, bracos: [[-40, 70], [40, -70]], rosto: { vira: 2, olha: 0, expr: 'susto' } }, 74, 150, false, 0); mesaDe(q, 48, 128, 104); objeto(q, 62, 146, 24, 8, (o) => o.ret(0, 0, 24, 8, 16)); tigela(92, 128); fuba(50, 128); for (const x of [132, 139]) q.elipse(x, 125, 3, 3, 8);
    objeto(q, 104, 58, 50, 28, (o) => { o.ret(0, 0, 50, 28, 20); escrever(o, 4, 3, 'BOLO DA VÓ', 15); for (let i = 0; i < 3; i++) { o.ret(4, 12 + i * 5, [34, 26, 12][i]!, 1, 12); } escrever(o, 34, 19, '+ ?', 16); });
    toques.push(toque('avo', 128, 148, ja, 'Sua tia tentou onze vezes. Lava essa mão.'), toque('eu', 74, 148, j, 'Por que o último ingrediente está riscado?'), { x: 104, y: 58, w: 50, h: 28, fala: 'Três ovos, fubá, leite e… um borrão.' }); return toques;
  }
  if (e.escolha === 0) {
    const pronto = t > 46; const g = balanco(t, 1); const ja = gente(q, avo, { lado: -1, bracos: pronto ? [[-30, -160], [20, 40]] : [[-84, -70], [20, 40]], maosNoRosto: pronto, rosto: { vira: -3, olha: 1, expr: 'sorriso' } }, 130, 148); const j = gente(q, e.eu, { quadril: 30, bracos: pronto ? [[-140, -160], [140, 160]] : [[-40, 60], [60, 100 + g * 16]], rosto: { vira: 2, olha: pronto ? 0 : 1, expr: pronto ? 'riso' : 'lingua' } }, 78, 150, false, 0); mesaDe(q, 48, 128, 104);
    if (!pronto) { tigela(98, 128); const [x, y] = j.maos[1]; q.linha(x, y, 98 + g * 5, 117, 12); const k = t % 16; for (let i = 0; i < 3; i++) q.ret(ja.maos[0][0] + i * 3 - 3, Math.min(114, ja.maos[0][1] + 3 + k + i * 2), 2, 2, 13); } else { objeto(q, 84, 110, 34, 18, (o) => { o.ret(0, 4, 34, 14, 19); o.ret(0, 2, 34, 4, 18); o.ret(3, 0, 28, 3, 12); for (let i = 0; i < 5; i++) o.px(5 + i * 6, 11, 13); }); for (const x of [92, 101, 110]) q.px(x, 106 - ((t + x) % 12), 6); }
    toques.push(toque('avo', 130, 148, ja, pronto ? 'Cravo? Que cravo? Eu não pus cravo.' : 'Mexe com o braço, não com a pressa.'), toque('eu', 78, 148, j, pronto ? 'CRESCEU! É O CRAVO! EU VI!' : 'O que você jogou aí? Vó? O que foi isso?')); return toques;
  }
  const ja = gente(q, avo, { bracos: [[-30, 50], [30, -50]], rosto: { vira: 3, olha: -1, expr: 'sorriso' } }, 132, 148); const j = gente(q, e.eu, { quadril: 30, bracos: [[-70, -50], [50, t % 8 < 4 ? 152 : 120]], maosNoRosto: true, rosto: { vira: 1, olha: 1, expr: t % 8 < 4 ? 'lingua' : 'riso' } }, 84, 150, false, 0); for (const [x, y] of [[-7, 4], [6, 6], [-3, 8], [8, -2], [-9, -3]] as const) q.ret(j.cabeca[0] + x, j.cabeca[1] + y, 3, 2, 19); const [x, y] = j.maos[1]; q.linha(x, y, x - 3, y - 8, 12); q.elipse(x - 3, y - 9, 3, 3, 19); mesaDe(q, 48, 128, 104); objeto(q, 88, 115, 30, 14, (o) => { for (let i = 0; i < 12; i++) o.ret(Math.round(i * 0.6), 2 + i, 30 - Math.round(i * 1.2), 1, i < 2 ? 6 : 28); o.ret(6, 0, 7, 2, 19); }); nota(q, 148, 84 - (t % 8));
  toques.push(toque('avo', 132, 148, ja, '(Assobia e olha a janela. Cadê a massa? Sumiu.)'), toque('eu', 84, 148, j, 'Que massa?')); return toques;
};
const nota = (q: Quadro, x: number, y: number): void => { q.ret(x, y, 1, 7, 2); q.ret(x + 1, y, 3, 2, 2); q.ret(x - 2, y + 6, 3, 2, 2); };

export const irmaoViu: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = []; const ir = e.quem('ator') ?? e.quem('irmao') ?? alguem('irmao que viu', 11, false, 'listrada'); const tenis = (x: number, y: number): void => { q.ret(x, y, 9, 4, 16); q.ret(x, y + 3, 11, 2, 6); q.ret(x, y - 2, 4, 2, 16); };
  if (e.quando === 'antes') {
    quarto(q, e, true); q.ret(126, 54, 46, 46, 0); q.ret(128, 56, 42, 42, 18); q.ret(128, 56, 42, 14, 30); q.ret(128, 70, 42, 10, 17); q.elipse(150, 92, 8, 8, 19); q.ret(128, 92, 42, 6, 25); q.ret(122, 98, 54, 5, 11);
    const j = gente(q, e.eu, { lado: -1, tronco: -30, quadril: 46, pernas: [[-60, 20], [80, 100]], bracos: [[-70, -40], [-40, -60]], rosto: { vira: -3, olha: 0, expr: 'susto' } }, 146, 152, false, 0); tenis(j.maos[0][0] - 9, j.maos[0][1] + 2); gota(q, j.cabeca[0] - 11, j.cabeca[1] - 8, t);
    objeto(q, 30, 130, 66, 22, (o) => { o.ret(0, 0, 66, 8, 6); o.ret(0, 7, 66, 10, 26); o.ret(3, 17, 4, 5, 12); o.ret(59, 17, 4, 5, 12); }); const ji = naCadeira(q, ir, 64, 142, { bracos: [[-30, 70], [30, -70]], rosto: { vira: 2, olha: 0, expr: 'sorriso' } }, 12); if (t % 30 < 6) { const [x, y] = ji.cabeca; q.ret(x + 7, y + 6, 1, 3, 20); q.ret(x + 6, y + 7, 3, 1, 20); }
    toques.push(toque('irmao', 64, 142, ji, '(Sorri. Só sorri. Por um tempo enorme.)'), toque('eu', 146, 134, j, 'Eu… fui… regar a planta.')); return toques;
  }
  if (e.escolha === 0) {
    cozinha(q, e, false); const ji = naCadeira(q, ir, 62, 146, { bracos: [[-30, 60], t % 6 < 3 ? [50, 152] : [44, 90]], rosto: { vira: 2, olha: 0, expr: 'riso' } }); mesaDe(q, 34, 128, 62); for (let i = 0; i < 4; i++) objeto(q, 40 + (i % 2) * 2, 122 - i * 4, 16, 6, (o) => { o.ret(0, 4, 16, 2, 6); o.ret(3, 0, 10, 4, 12); }); objeto(q, 72, 119, 16, 10, (o) => { o.ret(0, 7, 16, 3, 6); o.ret(3, 1, 10, 6, 11); o.ret(3, 0, 10, 2, 13); });
    const jc = costas(q, e.eu, 140, 150, [[-25, 150], [25, -150]]); for (let i = 0; i < 6; i++) objeto(q, 158, 92 - i * 4, 18, 5, (o) => { o.ret(0, 0, 18, 5, i % 2 ? 6 : 28); }); for (let i = 0; i < 6; i++) q.elipse(124 + ((i * 9 + t) % 28), 96 - ((t + i * 6) % 20), 2, 2, i % 2 ? 6 : 28);
    toques.push(toque('irmao', 62, 146, ji, 'Faltou a panela. E amanhã é mousse.'), { x: 122, y: 106, w: 36, h: 46, quem: 'eu', fala: 'Duas semanas. Eu dancei três músicas.' }); void jc; return toques;
  }
  quarto(q, e);
  if (e.escolha === 1) {
    const jc = gente(q, ir, { lado: 1, bracos: [[-40, -150], [60, 150]], rosto: { vira: 3, olha: 0, expr: 'sorriso', fala: t % 6 < 3 } }, 124, 150, true); q.elipse(160, 112, 17, 17, 0); q.elipse(160, 112, 16, 16, 20); { const c = 7 + ir.pele; for (const [de, para] of [[155, 165], [165, 155]] as const) for (let i = 0; i < 15; i++) { const x = Math.round(vai(de, para, i / 14)); q.ret(x - 3, 114 - i, 6, 1, 0); q.ret(x - 2, 114 - i, 4, 1, c); } q.ret(151, 113, 18, 12, 0); q.ret(152, 113, 16, 11, c); q.ret(156, 117, 1, 6, 12); q.ret(161, 117, 1, 6, 12); q.ret(149, 117, 4, 4, c); } if (t % 12 < 6) grito(q, 158, 104, t, 19);
    const j = gente(q, e.eu, { lado: 1, tronco: 10, bracos: [[10, 30], [88, 92 + balanco(t, 1) * 6]], rosto: { vira: 3, expr: 'raiva', fala: t % 5 < 3 } }, 74, 152); nuvemDePensar(q, 62, 76, 22, 10, [72, 98], () => { q.ret(50, 74, 10, 9, 18); q.ret(48, 71, 14, 3, 11); q.linha(66, 72, 74, 80, 16); q.linha(74, 72, 66, 80, 16); });
    toques.push(toque('eu', 74, 152, j, 'E o vaso da sala? Quem foi? HEIN?'), toque('irmao', 124, 150, jc, 'Juro. Juro juradinho.'), { x: 146, y: 96, w: 24, h: 30, fala: 'Dedos cruzados. Atrás das costas.' }); return toques;
  }
  if (e.certo) { const k = t % 20; const bate = k < 5; const ji = gente(q, ir, { lado: -1, bracos: [[bate ? -130 : -100, bate ? -140 : -150], [20, 30]], rosto: { vira: -3, expr: 'riso' } }, 118, 152); const j = gente(q, e.eu, { lado: 1, bracos: [[-20, -30], [bate ? 130 : 100, bate ? 140 : 150]], rosto: { vira: 3, expr: 'riso' } }, 82, 152); if (bate) grito(q, 100, Math.min(ji.maos[0][1], j.maos[1][1]) - 2, t, 19); tenis(44, 148); toques.push(toque('eu', 82, 152, j, 'Você não viu nada.'), toque('irmao', 118, 152, ji, 'Nada. Nem a janela, nem você, nem a janela.')); return toques; }
  objeto(q, 104, 104, 46, 48, (o) => { o.ret(0, 0, 46, 48, 30); o.ret(4, 4, 38, 30, 31); o.ret(0, 20, 8, 26, 30); o.ret(38, 20, 8, 26, 30); o.ret(0, 0, 46, 3, 19); }); const ji = naCadeira(q, ir, 127, 146, { bracos: [[-40, 60], [50, 140]], rosto: { vira: -2, olha: 1, expr: 'serio' } }, 18); const g = balanco(t, 3); const j = gente(q, e.eu, { lado: 1, tronco: 26 + g * 4, bracos: [[50, 84], [60, 88]], rosto: { vira: 3, olha: -1, expr: 'sorriso' } }, 74, 152); const [x, y] = j.maos[1]; objeto(q, x - 4, y - 12, 24, 13, (o) => { o.ret(0, 11, 24, 2, 3); o.ret(3, 3, 6, 8, 18); o.ret(12, 6, 9, 5, 11); }); gota(q, j.cabeca[0] - 12, j.cabeca[1] - 4, t);
  toques.push(toque('eu', 74, 152, j, 'Mais suco? Almofada? Você emagreceu?'), toque('irmao', 127, 146, ji, 'Estou pensando. Pensar dá sede.')); return toques;
};

const biscoito = (q: Quadro, x: number, y: number, pedaco: 'inteiro' | 'maior' | 'menor' | 'mordido' = 'inteiro'): void => {
  const de = pedaco === 'menor' ? 2 : -6; const ate = pedaco === 'maior' ? 2 : 6;
  for (let i = de; i <= ate; i++) { const h = Math.round(Math.sqrt(Math.max(0, 40 - i * i)) * 0.82); if (pedaco === 'mordido' && i > 2) continue; q.ret(x + i, y - h - 1, 1, 2 * h + 3, 0); q.ret(x + i, y - h, 1, 2 * h + 1, 11); }
  for (const [i, j] of [[-3, -2], [-1, 2], [3, -1], [1, -3], [4, 2], [-4, 1]] as const) if (i >= de && i <= ate && !(pedaco === 'mordido' && i > 1)) q.ret(x + i, y + j, 2, 1, 1);
};

export const ultimoBiscoito: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = []; const ir = e.quem('ator') ?? e.quem('irmao') ?? alguem('irmao do biscoito', 15, false, 'listrada');
  cozinha(q, e, false);
  const prato = (x: number): void => objeto(q, x - 15, 121, 30, 8, (o) => { o.ret(0, 2, 30, 4, 6); o.ret(4, 5, 22, 2, 5); });
  const migalhas = (x: number): void => { for (const [i, c] of [[-9, 11], [-5, 12], [4, 11], [8, 13]] as const) q.px(x + i, 123, c); };
  if (e.quando === 'antes') {
    const k = entre(t, 0, 20); const x = Math.round(vai(118, 88, k));
    const ji = naCadeira(q, ir, 142, 146, { lado: -1, tronco: -8 - 10 * k, bracos: [[-62 - 14 * k, -78], [-40, -70]], rosto: { vira: -2, olha: t % 40 < 24 ? 0 : 1, expr: 'sorriso', fala: t % 6 < 3 } });
    const j = naCadeira(q, e.eu, 58, 146, { bracos: [[-20, 60], [34, 60]], rosto: { vira: 2, olha: t % 30 < 18 ? 1 : 0, expr: k < 1 ? 'serio' : 'sorriso' } });
    mesaDe(q, 42, 128, 116); prato(x); biscoito(q, x, 117);
    // a mesma lembrança, dos dois: a porta que bateu duas vezes
    nuvemDePensar(q, 100, 74, 27, 15, [k < 1 ? 128 : 74, 98], () => { q.ret(92, 62, 15, 24, 12); q.ret(94, 64, 11, 22, t % 10 < 5 ? 11 : 13); q.ret(102, 75, 2, 2, 19); if (t % 10 < 5) { grito(q, 84, 72, t, 16); grito(q, 115, 72, t, 16); } });
    toques.push(toque('irmao', 142, 146, ji, 'Vai, antes que vire guerra.'), toque('eu', 58, 146, j, '(Foi esse prato. Foi essa mesa.)'), { x: x - 15, y: 106, w: 30, h: 22, fala: 'O último. É sempre o último.' }); return toques;
  }
  if (e.escolha === 0) {
    const ji = naCadeira(q, ir, 136, 146, { lado: -1, bracos: [[-44, -128], [-20, -60]], rosto: { vira: -2, olha: t % 36 < 18 ? 1 : 0, expr: 'riso' } });
    const j = naCadeira(q, e.eu, 64, 146, { lado: 1, bracos: [[20, 60], [44, 128]], rosto: { vira: 2, olha: 0, expr: t % 36 < 18 ? 'serio' : 'sorriso' } });
    mesaDe(q, 42, 128, 116); prato(100); migalhas(100); biscoito(q, ji.maos[0][0], ji.maos[0][1] - 4, 'maior'); biscoito(q, j.maos[1][0] - 2, j.maos[1][1] - 4, 'menor');
    toques.push(toque('irmao', 136, 146, ji, 'Foi no olho. Partiu certinho.'), toque('eu', 64, 146, j, 'Certinho. Sei.'), { x: 85, y: 112, w: 30, h: 16, fala: 'Só migalha. Ninguém brigou por elas.' }); return toques;
  }
  if (e.escolha === 1) {
    const j = naCadeira(q, e.eu, 64, 146, { lado: 1, bracos: [[20, 50], [30, 108]], rosto: { vira: 3, olha: 0, expr: 'sorriso', fala: t % 4 < 2 } });
    const ji = naCadeira(q, ir, 136, 146, { lado: -1, bracos: [[-30, -60], [-40, -100]], rosto: { vira: -3, olha: 0, expr: t % 44 < 20 ? 'susto' : 'riso' } });
    mesaDe(q, 42, 128, 116); prato(100); migalhas(100); biscoito(q, j.maos[1][0], j.maos[1][1] - 3, 'mordido'); for (let i = 0; i < 4; i++) q.px(j.cabeca[0] + 6 + i * 3, j.cabeca[1] + 10 + ((t + i * 3) % 14), 11);
    nuvemDePensar(q, 126, 74, 27, 15, [134, 98], () => { arvoreDeNatalPequena(q, 114, 86, t); peru(q, 138, 86, t, false); q.linha(130, 68, 146, 68, 16); q.ret(144, 66, 2, 5, 16); });
    toques.push(toque('eu', 64, 146, j, 'Hmmm. Hmmmmmm.'), toque('irmao', 136, 146, ji, 'No Natal tem volta. Anota aí.')); return toques;
  }
  const ji = gente(q, ir, { lado: -1, bracos: [[-78, -88], [-30, -60]], rosto: { vira: -2, olha: t % 40 < 20 ? 1 : 0, expr: 'sorriso', fala: t % 7 < 3 } }, 138, 146);
  const j = naCadeira(q, e.eu, 64, 146, { lado: 1, bracos: [[-20, 50], [30, 60]], rosto: { vira: 3, olha: 0, expr: 'vergonha' } });
  mesaDe(q, 42, 128, 116); prato(78); biscoito(q, 78, 117); const [mx, my] = ji.maos[0];
  objeto(q, mx - 12, my - 9, 16, 15, (o) => { o.ret(3, 0, 8, 2, 2); o.ret(2, 2, 10, 12, 16); o.ret(2, 11, 10, 3, 15); o.ret(12, 4, 4, 2, 2); o.ret(14, 5, 2, 6, 2); o.ret(0, 3, 3, 3, 16); });
  const xic = mx - 13; for (let y = my - 5; y < 120; y += 1) q.ret(xic + ((y + t) % 5 === 0 ? 1 : 0), y, 2, 1, 12);
  objeto(q, xic - 6, 119, 14, 10, (o) => { o.ret(0, 0, 11, 9, 6); o.ret(1, 1, 9, 2, 12); o.ret(11, 2, 3, 5, 6); }); for (const i of [-3, 2]) q.px(xic + i, 116 - ((t + i * 4) % 10 + 10) % 10, 6);
  toques.push(toque('irmao', 138, 146, ji, 'Que briga? Toma, está quente.'), toque('eu', 64, 146, j, 'Aquela. Você sabe qual.'), { x: xic - 8, y: 112, w: 18, h: 18, fala: 'Com o açúcar do jeito que você gosta.' }); return toques;
};
function arvoreDeNatalPequena(q: Quadro, x: number, chaoY: number, t: number): void { for (let j = 0; j < 20; j++) { const w = 1 + Math.floor((j % 10) * 0.8) + (j > 9 ? 3 : 0); q.ret(x - w, chaoY - 23 + j, w * 2, 1, j % 10 > 7 ? 21 : 22); } q.ret(x - 1, chaoY - 3, 3, 3, 12); q.ret(x - 1, chaoY - 25, 2, 2, 19); for (const [i, j] of [[-3, 8], [3, 12], [-5, 18], [5, 19], [0, 15]] as const) q.px(x + i, chaoY - 23 + j, (i + (t >> 2)) % 2 ? 16 : 19); }

const lencol = (q: Quadro, x: number, w: number, t: number, c: number, y = 68, h = 62): void => { for (let i = 0; i < w; i++) { const b = Math.round(Math.sin((i + t * 1.2) / 6) * 2); q.ret(x + i, y, 1, h + b, i === 0 || i === w - 1 ? 0 : (i + b) % 9 === 0 ? 5 : c); q.px(x + i, y + h + b, 0); } q.ret(x + 3, y - 3, 2, 6, 11); q.ret(x + w - 5, y - 3, 2, 6, 11); };
const samambaia = (q: Quadro, x: number, y: number, t: number, mexe = false): void => { const g = mexe ? balanco(t, 2) * 3 : 0; for (let k = -3; k <= 3; k++) for (let i = 0; i < 11; i++) q.ret(x + Math.round(k * i * 0.5 + g * (i / 11)), y - 9 - Math.round(Math.sin((i / 11) * 2.4) * (9 - Math.abs(k))), 2, 2, i % 3 ? 23 : 24); objeto(q, x - 8, y - 10, 16, 12, (o) => { o.ret(0, 0, 16, 4, 17); o.ret(2, 4, 12, 8, 17); o.ret(2, 4, 2, 8, 18); }); };
const radio = (q: Quadro, x: number, y: number, comBotao: boolean, t: number): void => { objeto(q, x, y, 30, 18, (o) => { o.ret(0, 0, 30, 18, 12); o.ret(2, 2, 15, 14, 9); for (let i = 3; i < 15; i += 2) o.ret(3, i, 13, 1, 12); o.ret(19, 2, 9, 5, 20); o.ret(21 + (comBotao ? (t >> 2) % 5 : 0), 2, 1, 5, 16); o.ret(20, 9, 7, 7, 1); if (comBotao) { o.ret(21, 10, 5, 5, 19); o.ret(23, 10, 1, 3, 12); } }); q.linha(x + 4, y, x - 4, y - 14, 3); };

export const contaramDoRadio: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = []; const vo = e.quem('ator') ?? e.quem('avo') ?? alguem('avo do varal', 68, true, 'florido');
  ceu(q, 100, t, false, 'claro'); q.ret(0, 84, q.w, 34, 9); for (let y = 84; y < 118; y += 7) for (let x = (y % 2) * 8; x < 200; x += 16) { q.ret(x, y, 1, 7, 12); q.ret(x - 8, y + 6, 16, 1, 12); } q.ret(0, 82, q.w, 3, 11); q.ret(0, 118, q.w, 42, 22); for (let i = 0; i < 60; i++) q.ret((i * 53) % 200, 120 + ((i * 31) % 38), 1, 3, i % 2 ? 23 : 21); q.ret(0, 66, q.w, 1, 2);
  if (e.quando === 'antes') {
    const n = Math.min(3, 1 + Math.floor(t / 10)); for (let i = 0; i < n; i++) lencol(q, 66 + i * 38, 35, t + i * 9, [28, 20, 6][i]!, 68, 50 - i * 2);
    
    const jv = gente(q, vo, { lado: 0, bracos: [[-120, -160], [120, 160]], rosto: { vira: -2, olha: t % 36 < 20 ? 0 : 1, expr: 'serio', pisca: t % 30 < 2 } }, 42 + n * 37, 150); samambaia(q, 172, 157, t); q.ret(177, 146, 3, 3, 19); if (t % 16 < 6) { q.ret(178, 141, 1, 3, 20); q.ret(177, 142, 3, 1, 20); }
    const j = gente(q, e.eu, { lado: 1, bracos: [[30, 80], [50, 90]], rosto: { vira: t % 36 < 20 ? 3 : -2, olha: -1, expr: 'vergonha' } }, 44, 152); objeto(q, 34, 126, 30, 16, (o) => { o.ret(0, 4, 30, 12, 11); o.ret(0, 7, 30, 1, 12); o.ret(0, 11, 30, 1, 12); o.ret(3, 0, 24, 5, 6); }); gota(q, j.cabeca[0] + 13, j.cabeca[1] - 6, t);
    toques.push(toque('avo', 42 + n * 37, 150, jv, '…'), toque('eu', 44, 152, j, '(Três lençóis. Nenhuma palavra.)'), { x: 154, y: 130, w: 30, h: 30, fala: 'A samambaia também sabe.' }); return toques;
  }
  if (e.escolha === 0) {
    lencol(q, 146, 44, t, 6, 68, 44); mesaDe(q, 88, 134, 56); radio(q, 112, 116, t > 14, t);
    const jv = gente(q, vo, { lado: -1, tronco: -8, bracos: [[-40, t > 14 ? -100 : -70 - balanco(t, 2) * 20], [-30, -60]], rosto: { vira: -2, olha: 1, expr: t > 14 ? 'sorriso' : 'serio' } }, 158, 152); if (t <= 14) { q.ret(jv.maos[0][0] - 3, jv.maos[0][1] - 2, 4, 4, 19); }
    const k = entre(t, 0, 10); const j = gente(q, e.eu, { lado: 1, bracos: [[10, 20], [60, 70]], rosto: { vira: 3, olha: 1 - k > 0.5 ? 1 : 0, expr: t > 14 ? 'riso' : 'vergonha' } }, 64, 152); for (const i of [0, 1, 2]) q.px(j.maos[1][0] - i * 2, j.maos[1][1] + 2 + i, 12); samambaia(q, 26, 150, t, t < 8);
    if (t > 14) for (const i of [0, 1, 2]) { const s = (t + i * 7) % 21; const x = 126 + i * 9 - 9 + Math.round(Math.sin((s + i) / 3) * 2); const y = 112 - s * 2; if (y > 58) { q.ret(x, y, 3, 3, [16, 26, 30][i]!); q.ret(x + 3, y - 6, 1, 8, [16, 26, 30][i]!); } }
    toques.push(toque('avo', 158, 152, jv, 'Rádio se conserta.'), toque('eu', 64, 152, j, 'E o resto?'), { x: 110, y: 112, w: 34, h: 22, fala: 'Trrr… "…e agora, para quem ama…" Pegou!' }); return toques;
  }
  for (const [i, c] of [[0, 28], [1, 20], [2, 6]] as const) lencol(q, 8 + i * 62, 56, t + i * 8, c, 68, 42);
  const jv = gente(q, vo, { lado: -1, bracos: [[-78, -88], [40, 20]], rosto: { vira: -3, olha: 0, expr: 'serio', fala: t % 8 < 3 } }, 124, 152); const j = gente(q, e.eu, { lado: 1, bracos: [[-10, 20], [72, 84]], rosto: { vira: 2, olha: t % 40 < 26 ? 1 : 0, expr: 'vergonha' } }, 74, 152);
  const [mx, my] = jv.maos[0]; q.ret(mx - 5, my - 2, 7, 2, 11); q.ret(mx - 5, my + 1, 7, 2, 12); q.ret(mx - 1, my - 2, 1, 5, 3);
  toques.push(toque('avo', 124, 152, jv, 'Quebrar, eu sei. Estou falando de esconder.'), toque('eu', 74, 152, j, '…Foi sem querer.'), { x: mx - 9, y: my - 8, w: 16, h: 16, fala: 'O último prendedor. Era para você.' }); return toques;
};

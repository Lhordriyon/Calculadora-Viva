/** O que volta antes dos 18: o banco do recreio, a catapora da turma, o ônibus perdido, os óculos sem lente e a festa na sala. */
import { casinha, ceu, poste } from '../fora.ts';
import type { Aparencia } from '../gente.ts';
import { escrever } from '../letras.ts';
import { chao, objeto, parede } from '../moveis.ts';
import { RODAPE } from '../base.ts';
import { type Quadro, VAZIO } from '../quadro.ts';
import { balao, carteira, cozinha, escolar, naCadeira, patio, salaDeAula } from './lugares.ts';
import { adulto, alguem, balanco, caramelo, coracao, entre, gente, gota, sala, toque, type Cenario, type Encenada, type Toque } from './pecas.ts';

const banco = (q: Quadro, x: number, y: number, w = 62): void => objeto(q, x - (w >> 1), y - 13, w, 15, (o) => { o.ret(0, 0, w, 4, 11); o.ret(0, 3, w, 2, 12); o.ret(5, 5, 4, 10, 3); o.ret(w - 9, 5, 4, 10, 3); });
const lancheira = (q: Quadro, x: number, y: number, c: number): void => objeto(q, x - 8, y - 11, 17, 12, (o) => { o.ret(0, 2, 17, 10, c); o.ret(0, 2, 17, 2, 6); o.ret(6, 0, 5, 2, 1); o.ret(7, 5, 3, 3, 19); });
const pao = (q: Quadro, x: number, y: number): void => { q.ret(x - 4, y - 3, 8, 2, 11); q.ret(x - 4, y - 1, 8, 1, 23); q.ret(x - 4, y, 8, 2, 10); };
const pintas = (q: Quadro, [x, y]: readonly [number, number], t: number): void => { for (const [a, b] of [[-6, -3], [4, -4], [-3, 4], [6, 2], [0, -6], [-8, 2]] as const) q.ret(x + a, y + b, 2, 2, (t >> 3) % 2 ? 16 : 15); };
const turma = (e: Encenada, n: number): Aparencia => escolar({ ...alguem(`volta da turma ${n}`, e.eu.idade, n % 2 === 0, 'escolar'), oculos: false } as Aparencia, e);

export const oBancoDoRecreio: Cenario = (q, e) => {
  const { t } = e; const eu = escolar(e.eu, e); const novo = turma(e, 1); const toques: Toque[] = []; patio(q, e);
  // a bola e o barulho dos outros, lá atrás
  const junto = e.quando === 'depois' && e.escolha !== 2;
  for (const n of [4, 5]) { const x = (junto ? [32, 62] : [94, 172])[n - 4]! + Math.round(Math.sin((t + n * 9) / 7) * 4); gente(q, turma(e, n), { bracos: [[-40, -60], [40, 60]], rosto: { vira: n % 2 ? 2 : -2, expr: 'riso' } }, x, 136 + (n % 2) * 3, false, 8); }
  banco(q, 128, 148);
  // o bebedouro é a desculpa: sem ele na cena, a ida e a volta não têm motivo
  if (e.quando === 'depois' && e.escolha === 2) objeto(q, 24, 116, 17, 32, (o) => { o.ret(0, 4, 17, 6, 4); o.ret(1, 4, 15, 2, 6); o.ret(3, 10, 11, 22, 27); o.ret(5, 14, 7, 9, 28); o.ret(11, 0, 2, 5, 3); o.ret(7, 0, 5, 2, 3); for (let i = 0; i < 3; i++) o.px(7, 2 + ((t + i) % 3), 28); });
  if (e.quando === 'antes' || e.escolha === 2) {
    const passou = e.quando === 'depois'; const k = passou ? t % 60 : 0; const ida = k < 30 ? k / 30 : 2 - k / 30;
    const jn = naCadeira(q, novo, 134, 148, { bracos: [[-26, 60], [26, -60]], rosto: { vira: 0, olha: 1, expr: passou ? 'choro' : 'vergonha' } }); lancheira(q, 134, 136, 28);
    const x = passou ? Math.round(46 + ida * 48) : 60; const p = passou ? balanco(t, 2) * 14 : 0;
    const j = gente(q, eu, { lado: passou ? (k < 30 ? 1 : -1) : 0, ...(passou ? { pernas: [[p, -p], [-p, p]] as [[number, number], [number, number]] } : {}), bracos: [[-20, 20], passou ? [24, 40] : [50, 120]], rosto: { vira: passou ? (k < 30 ? 3 : -3) : 2, olha: passou ? 1 : 0, expr: passou ? 'vergonha' : 'serio' } }, x, 153);
    if (!passou) { const [mx, my] = j.maos[1]; pao(q, mx, my - 2); }
    toques.push(toque('eu', x, 153, j, passou ? '(Agora eu vou. Agora. Depois da água eu vou.)' : '(Aquela ripa do meio belisca. Eu lembro.)'), toque('', 134, 148, jn, passou ? '…' : '(Se eu mastigar devagar, dá até o sinal.)')); return toques;
  }
  const dividiu = e.escolha === 0; const morde = t % 20 < 10; banco(q, 118, 148, 90);
  const j = naCadeira(q, eu, 94, 148, { bracos: dividiu ? [[-26, 40], [64, 84]] : [[-30, 50], morde ? [50, 166] : [30, -40]], maosNoRosto: !dividiu && morde, rosto: { vira: dividiu ? 2 : 0, olha: dividiu ? 1 : 0, expr: dividiu ? 'sorriso' : 'serio' } });
  const jn = naCadeira(q, novo, 138, 148, { bracos: dividiu ? [[-64, -84], [26, -40]] : [[-30, 50], !morde ? [50, 166] : [30, -40]], maosNoRosto: !dividiu && !morde, rosto: { vira: dividiu ? -2 : 0, olha: 0, expr: dividiu ? 'riso' : 'serio' } });
  if (dividiu) { pao(q, 112, 126); pao(q, 120, 124); lancheira(q, 116, 138, 28); if (t > 16) coracao(q, 116, 104 - ((t >> 1) % 10), 16); } else lancheira(q, 116, 138, 16);
  toques.push(toque('eu', 94, 148, j, dividiu ? 'Esse aqui tem mais recheio. Pega.' : '(Nhoc.)'), toque('', 138, 148, jn, dividiu ? 'Eu trouxe o meu. …Mas aceito.' : '(Nhoc.)')); return toques;
};

export const aCataporaDaTurma: Cenario = (q, e) => {
  const { t } = e; const eu = escolar(e.eu, e); const doente = turma(e, 1); const toques: Toque[] = []; const depois = e.quando === 'depois';
  salaDeAula(q, e, ['CIÊNCIAS', 'O CORPO']);
  const longe = (x0: number, susto: boolean): void => { [7, 9].forEach((n, i) => { const j = gente(q, turma(e, n), { bracos: susto ? [[-60, -150], [60, 150]] : [[-30, 20], [30, -20]], maosNoRosto: susto, rosto: { vira: -3, olha: 0, expr: susto ? 'susto' : 'riso', fala: t % 7 === i } }, x0 + i * 24, 138 + i * 6, false, 8); toques.push(toque('', x0 + i * 24, 138, j, ['Eu vi primeiro! Piscou em bolinha!', 'Meu lápis ficou lá. Adeus, lápis.'][i]!)); }); };
  if (depois && e.escolha === 2) {
    const jd = naCadeira(q, doente, 66, 142, { bracos: [[-30, 60], [40, 20 + balanco(t, 4) * 14]], rosto: { vira: 0, olha: 1, expr: 'choro' } }); pintas(q, jd.cabeca, t); carteira(q, 66, 152); for (let i = 0; i < 4; i++) q.ret(54 + i * 5, 126, 2, 1, [16, 26, 22, 19][i]!);
    const j = gente(q, eu, { bracos: [[-20, 20], [20, -20]], rosto: { vira: -3, olha: 1, expr: 'vergonha' } }, 110, 152); gota(q, j.cabeca[0] + 12, j.cabeca[1] - 6, t); longe(146, true);
    toques.push(toque('', 66, 142, jd, '(Azul. Verde. O amarelo caiu no chão.)'), toque('eu', 110, 152, j, '(Eu já tive. Não pega. Eu sei que não pega.)')); return toques;
  }
  longe(144, !depois);
  if (!depois) {
    const coca = t % 10 < 5; const jd = naCadeira(q, doente, 54, 142, { bracos: [coca ? [-60, -160] : [-50, -130], [30, -60]], maosNoRosto: true, rosto: { vira: 2, olha: 0, expr: 'vergonha' } }); pintas(q, jd.cabeca, t); carteira(q, 54, 152);
    const j = naCadeira(q, eu, 96, 142, { bracos: [[-30, 60], [30, -60]], rosto: { vira: -2, olha: 0, expr: 'serio' } }); carteira(q, 96, 152);
    toques.push(toque('', 54, 142, jd, 'Coça. Coça MUITO.'), toque('eu', 96, 142, j, 'Ih. Eu conheço essas bolinhas.')); return toques;
  }
  if (e.escolha === 0) {
    const jd = naCadeira(q, doente, 54, 142, { bracos: [[-60, -140], [60, 140]], rosto: { vira: 2, olha: 0, expr: 'sorriso' } }); pintas(q, jd.cabeca, t); for (const [x, y] of jd.maos) objeto(q, x - 4, y - 9, 9, 13, (o) => { o.ret(0, 0, 9, 13, 16); o.ret(0, 9, 9, 2, 6); o.ret(0, 4, 9, 2, 19); }); carteira(q, 54, 152);
    const j = gente(q, eu, { bracos: [[-40, 60], [70, 150 + balanco(t, 3) * 8]], rosto: { vira: -1, olha: -1, expr: 'foco', fala: t % 5 < 3 } }, 102, 150); const [x, y] = j.maos[1]; objeto(q, x - 4, y - 13, 9, 15, (o) => { o.ret(0, 0, 9, 15, 26); o.ret(0, 10, 9, 2, 6); });
    toques.push(toque('', 54, 142, jd, 'Parece um fantoche. Dois fantoches.'), toque('eu', 102, 150, j, 'Passo um: a meia. Passo dois: NÃO PENSAR nisso.')); return toques;
  }
  // a girafa de canetinha, no quadro e na bochecha
  const jd = naCadeira(q, doente, 54, 142, { bracos: [[-30, 50], [30, -50]], rosto: { vira: 0, olha: 1, expr: 'riso' } }); pintas(q, jd.cabeca, 0); const [cx, cy] = jd.cabeca; const k = Math.min(5, Math.floor(t / 4)); const pts = [[-9, 3], [-7, 6], [-4, 5], [3, 8], [7, 6], [9, 3]] as const; for (let i = 0; i < k; i++) q.linha(cx + pts[i]![0], cy + pts[i]![1], cx + pts[i + 1]![0], cy + pts[i + 1]![1], 30); carteira(q, 54, 152);
  const j = gente(q, eu, { lado: -1, bracos: [[-82, -96 + balanco(t, 2) * 5], [30, 50]], rosto: { vira: -3, olha: 0, expr: 'lingua' } }, 92, 150); const [mx, my] = j.maos[0]; q.linha(mx, my, mx - 7, my - 2, 30); q.ret(mx - 1, my - 1, 4, 3, 30);
  objeto(q, 106, 90, 26, 32, (o) => { o.ret(0, 0, 26, 32, 6); o.ret(14, 4, 4, 15, 19); o.ret(6, 17, 12, 7, 19); o.ret(14, 2, 8, 5, 19); o.ret(7, 24, 2, 6, 12); o.ret(15, 24, 2, 6, 12); o.px(19, 3, 1); for (const [a, b] of [[15, 8], [16, 13], [8, 19], [12, 21], [15, 19]] as const) o.ret(a, b, 2, 2, 12); });
  toques.push(toque('', 54, 142, jd, 'Faz cosquinha! Ficou o quê?'), toque('eu', 92, 150, j, 'Calma. Falta o pescoço, que é comprido.'), { x: 105, y: 89, w: 28, h: 34, fala: 'A girafa. Vinte e três pontos, nenhum coçado.' }); return toques;
};

const ruaDaEscola = (q: Quadro, t: number, anda: number): void => { ceu(q, 100, t, false, 'claro'); const d = Math.floor(anda) % 48; for (let i = -1; i < 6; i++) casinha(q, i * 48 - d, 108, 42, [20, 28, 31, 24][(i + 4 + Math.floor(anda / 48)) % 4]!, 12, 16, false, 28); q.ret(0, 108, q.w, 52, 4); q.ret(0, 108, q.w, 3, 6); q.ret(0, 111, q.w, 12, 5); q.ret(0, 123, q.w, 2, 2); for (let i = -1; i < 7; i++) q.ret(i * 32 - (Math.floor(anda * 1.4) % 32), 140, 16, 2, 19); };
const onibus = (q: Quadro, x: number, y: number, t: number, aberta: boolean): void => {
  objeto(q, x, y - 50, 84, 48, (o) => { o.ret(0, 0, 84, 42, 19); o.ret(0, 0, 84, 3, 20); o.ret(0, 24, 84, 4, 1); for (let i = 0; i < 3; i++) { o.ret(4 + i * 17, 7, 14, 13, 1); o.ret(5 + i * 17, 8, 12, 11, 28); o.ret(8 + i * 17, 12, 6, 7, [11, 8, 13][i]!); o.ret(7 + i * 17, 10, 8, 3, [1, 12, 1][i]!); } o.ret(58, 6, 14, 34, 1); o.ret(59, 7, 12, 32, aberta ? 2 : 28); if (!aberta) o.ret(65, 7, 1, 32, 1); o.ret(75, 8, 8, 13, 28); escrever(o, 8, 31, 'ESCOLAR', 16); o.ret(0, 38, 84, 4, 18); });
  for (const r of [16, 70]) { q.elipse(x + r, y - 5, 7, 7, 0); q.elipse(x + r, y - 5, 5, 5, 2); q.elipse(x + r, y - 5, 2, 2, 5); } for (let i = 0; i < 3; i++) q.elipse(x - 5 - i * 6 - ((t >> 1) % 4), y - 7 - i * 3, 2 + i, 2 + i, 5);
};
export const oOnibusDaEscola: Cenario = (q, e) => {
  const { t } = e; const eu = escolar(e.eu, e); const toques: Toque[] = []; const corre = (x: number, y: number, cansado = true): ReturnType<typeof gente> => { const p = balanco(t, 1) * 30; const j = gente(q, eu, { lado: 1, tronco: 12, pernas: [[p, p - 26], [-p, -p - 26]], bracos: [[-p - 20, -p + 40], [p + 20, p + 70]], rosto: { vira: 3, olha: 0, expr: cansado ? 'dor' : 'riso' } }, x, y, false, 9); gota(q, j.cabeca[0] - 12, j.cabeca[1] - 6, t); return j; };
  if (e.quando === 'antes') {
    ruaDaEscola(q, t, t * 3); const foge = Math.round(entre(t, 0, 40) * 26); onibus(q, 98 + foge, 136, t, false);
    const sra = alguem('senhora da sacola', 68, true, 'florido'); const p = balanco(t, 2) * 12; const js = gente(q, sra, { lado: 1, pernas: [[p, 0], [-p, 0]], bracos: [[-10, 10], [14, 10]], rosto: { vira: 3, expr: 'sorriso' } }, 92, 142, false, 9); objeto(q, js.maos[1][0] - 5, js.maos[1][1], 12, 13, (o) => { o.ret(0, 0, 12, 13, 24); o.ret(3, -2, 2, 4, 21); o.ret(7, 0, 3, 3, 16); });
    caramelo(q, 118, 154, 'anda', t); const j = corre(50, 153); toques.push(toque('eu', 50, 153, j, 'Espe… ra… Espera eu… respirar.'), toque('', 92, 142, js, 'Bom dia, meu bem! Força!'), { x: 100, y: 134, w: 36, h: 22, fala: '(Mancando. E sorrindo.)' }); return toques;
  }
  if (e.escolha === 0) {
    ruaDaEscola(q, t, 20); onibus(q, 86, 136, t, true); const mot = alguem('motorista do escolar', 52, false, 'polo'); const c = t % 6 < 3; const jm = gente(q, mot, { bracos: c ? [[-30, 80], [30, -80]] : [[-50, 60], [50, -60]], rosto: { vira: -2, expr: 'riso', fala: t % 8 < 4 } }, 152, 150);
    const j = gente(q, eu, { tronco: 10, bracos: [[-26, 14], [150, 168]], rosto: { vira: 2, olha: 0, expr: t % 20 < 12 ? 'dor' : 'riso' } }, 58, 152); const [x, y] = j.maos[1]; objeto(q, x - 5, y - 8, 14, 8, (o) => { o.ret(0, 3, 14, 4, 16); o.ret(0, 0, 7, 4, 16); o.ret(0, 6, 14, 2, 6); }); gota(q, j.cabeca[0] - 12, j.cabeca[1] - 6, t); gota(q, j.cabeca[0] + 12, j.cabeca[1] - 3, t + 4);
    if (c) balao(q, 112, 70, 'CLAP CLAP', 26, 1); toques.push(toque('eu', 58, 152, j, 'Che… guei.'), toque('', 152, 150, jm, 'Sobe, campeão! Devagar, respira!'.replace('campeão', e.eu.mulher ? 'campeã' : 'campeão'))); return toques;
  }
  if (e.escolha === 1) {
    ruaDaEscola(q, t, t * 1.2); const p = balanco(t, 3) * 16; poste(q, 166 - (Math.floor(t * 1.2) % 150), 110, false);
    const j = gente(q, eu, { lado: 1, pernas: [[p, 0], [-p, 0]], bracos: [[-p, 10], [40, 70]], rosto: { vira: 2, olha: 1, expr: 'riso', fala: t % 24 < 8 } }, 74, 152, false, 9); caramelo(q, 114, 154, 'anda', t); balao(q, 98, 76, ['BISTECA?', 'DOUTOR?', 'BOLINHO!'][Math.floor(t / 24) % 3]!, 26, 1);
    toques.push(toque('eu', 74, 152, j, 'Você tem cara de Bolinho. Tem, sim.'), { x: 94, y: 130, w: 42, h: 26, fala: 'Au. (Aceito Bolinho.)' }); return toques;
  }
  salaDeAula(q, e, ['REDAÇÃO', 'TEMA LIVRE']); const prof = alguem('professora da redacao', 44, true, 'social'); const jp = gente(q, prof, { lado: 0, bracos: [[-40, 70], [40, -70]], rosto: { vira: 2, olha: 0, expr: 'sorriso' } }, 42, 148); objeto(q, 32, 124, 20, 14, (o) => { o.ret(0, 0, 20, 14, 6); escrever(o, 6, 4, '9', 16); });
  const j = gente(q, eu, { bracos: [[-110, -140], [110, 140 + balanco(t, 2) * 10]], rosto: { vira: 2, olha: 0, expr: 'susto' } }, 92, 152); gota(q, j.cabeca[0] - 12, j.cabeca[1] - 6, t);
  objeto(q, 126, 72, 46, 78, (o) => { o.ret(0, 0, 46, 78, 12); o.ret(4, 4, 38, 74, 28); }); const mot = alguem('motorista do escolar', 52, false, 'polo'); const jm = gente(q, mot, { bracos: [[-64, -80], [30, 40]], rosto: { vira: -2, olha: 0, expr: 'serio' } }, 150, 149); const [x, y] = jm.maos[0]; objeto(q, x - 7, y - 2, 15, 20, (o) => { o.ret(0, 0, 15, 15, 26); o.ret(0, 0, 4, 20, 25); o.ret(11, 0, 4, 20, 25); o.ret(7, 1, 1, 13, 19); });
  balao(q, 92, 95, 'FOGO!', 16, 1); toques.push(toque('eu', 92, 152, j, 'As chamas iam até… oi, seu motorista.'), toque('', 42, 148, jp, 'O começo está ótimo. O fim entrou pela porta.'), toque('', 150, 149, jm, 'Alguém esqueceu um casaco no ônibus que pegou fogo?')); return toques;
};

/** Os óculos sem lente: dois aros, e o olho inteiro dentro. */
export const comAros = (q: Quadro, [x, y]: readonly [number, number], c: number): void => { for (const d of [-9, 1]) { q.ret(x + d, y - 2, 9, 1, c); q.ret(x + d, y + 5, 9, 1, c); q.ret(x + d, y - 2, 1, 8, c); q.ret(x + d + 8, y - 2, 1, 8, c); } };
export const osOculosSemLente: Cenario = (q, e) => {
  const { t } = e; const eu = { ...escolar(e.eu, e), oculos: false } as Aparencia; const amigo = escolar(e.quem('amigo') ?? alguem('amigo dos oculos', e.eu.idade, false, 'escolar'), e); const deles = { ...amigo, oculos: false } as Aparencia; const toques: Toque[] = []; const depois = e.quando === 'depois';
  patio(q, e);
  if (!depois || e.escolha === 2) {
    const guarda = depois; const ja = gente(q, deles, { bracos: [[-30, 40], guarda ? [70, 160] : [70, 84]], maosNoRosto: guarda, rosto: { vira: 2, olha: 0, expr: guarda ? 'vergonha' : 'riso', fala: !guarda && t % 6 < 3 } }, 62, 153); comAros(q, ja.cabeca, 19);
    const j = gente(q, eu, { bracos: guarda ? [[-40, 60], [30, -40]] : [[-50, -70], [20, 20]], rosto: { vira: -2, olha: guarda ? 1 : 0, expr: guarda ? 'vergonha' : 'susto' } }, 122, 153);
    if (guarda) objeto(q, 113, 133, 17, 8, (o) => { o.ret(0, 0, 17, 8, 30); o.ret(0, 0, 17, 2, 31); o.ret(14, 1, 2, 2, 19); }); else { const [x, y] = ja.maos[1]; objeto(q, x - 1, y - 9, 25, 11, (o) => { for (const d of [0, 14]) { o.elipse(d + 5, 5, 5, 5, 16); o.elipse(d + 5, 5, 3, 3, VAZIO); } o.ret(10, 4, 5, 2, 16); }); }
    toques.push(toque('amigo', 62, 153, ja, guarda ? 'Não, tudo bem. Tudo bem.' : 'Eu tirei as lentes com a colher. Ficou perfeito.'), toque('eu', 122, 153, j, guarda ? '(O estojo fechou. Fez um barulho enorme.)' : 'São… pra mim?')); return toques;
  }
  if (e.escolha === 1) {
    // a foto da turma
    parede(q, RODAPE, 'lisa', 27, 26); chao(q, RODAPE, 'tabua', 11, 12); const flash = t % 40 < 2; objeto(q, 24, 112, 152, 12, (o) => { o.ret(0, 0, 152, 12, 12); o.ret(0, 0, 152, 3, 11); });
    [2, 3, 5, 6].forEach((n, i) => { const x = [38, 66, 132, 160][i]!; const jn = gente(q, turma(e, n), { bracos: [[-14, 8], [14, -8]], rosto: { vira: 0, olha: 0, expr: 'sorriso' } }, x, 116, false, 1); toques.push(toque('', x, 116, jn, ['Xis!', 'Anda logo, está sol.', 'Quem empurrou?', 'Xiiis!'][i]!)); });
    const par = [[deles, 80, 19, 'amigo', 'Essa é a sem graça.'], [eu, 120, 16, 'eu', '(Sério. Mais sério.)']] as const; for (const [ap, x, c, quem, fala] of par) { const jj = gente(q, ap, { bracos: quem === 'eu' ? [[-16, 10], [60, 166]] : [[-60, -166], [16, -10]], maosNoRosto: true, rosto: { vira: 0, olha: 0, expr: 'serio' } }, x, 154); comAros(q, jj.cabeca, c); toques.push(toque(quem, x, 154, jj, fala)); }
    if (flash) q.trama(0, 40, q.w, 120, 6, 0); return toques;
  }
  const lugares = [[40, 132, 2, 26], [158, 132, 6, 22], [134, 140, 3, 30]] as const; lugares.forEach(([x, y, n, c], i) => { if (t < 6 + i * 6) return; const jn = gente(q, turma(e, n), { bracos: [[-30, 40], [30, -40]], rosto: { vira: x < 100 ? 2 : -2, expr: 'riso' } }, x, y, false, 9); comAros(q, jn.cabeca, c); toques.push(toque('', x, y, jn, ['Os meus são de arame de caderno.', 'Enxergo igual. Mas com classe.', 'Onde compra?'][i]!)); });
  const ja = gente(q, deles, { bracos: [[-30, 40], [100, 60]], rosto: { vira: 2, olha: 0, expr: 'riso', fala: t % 7 < 3 } }, 72, 154); comAros(q, ja.cabeca, 19); const j = gente(q, eu, { bracos: [[-100, -60], [50, 160]], maosNoRosto: true, rosto: { vira: -1, olha: 0, expr: 'riso' } }, 106, 154); comAros(q, j.cabeca, 16);
  toques.push(toque('amigo', 72, 154, ja, 'Olha em volta. Perderam a graça.'), toque('eu', 106, 154, j, 'O mundo fica mais… igual. Mas com moldura.')); return toques;
};

export const aFestaNaSala: Cenario = (q, e) => {
  const { t } = e; const { papel, ap: mae } = adulto(e, ['mae', 'avo', 'pai']); const toques: Toque[] = []; const depois = e.quando === 'depois';
  const jovem = (n: number): Aparencia => alguem(`festa na sala ${n}`, e.eu.idade, n % 2 === 0, n % 3 ? 'camiseta' : 'moletom');
  const bandeja = ([x, y]: readonly [number, number]): void => { objeto(q, x - 12, y - 3, 25, 3, (o) => o.ret(0, 0, 25, 3, 4)); for (let i = 0; i < 4; i++) { q.ret(x - 10 + i * 6, y - 8, 4, 5, 18); q.px(x - 8 + i * 6, y - 9, 11); } };
  const salao = (): void => { sala(q, e, 0); for (let i = 0; i < 11; i++) { const x = 12 + i * 18; const c = [16, 19, 22, 28, 31][(i + (t >> 2)) % 5]!; q.linha(x - 9, 60 + (i % 2 ? 0 : 4), x + 9, 60 + (i % 2 ? 4 : 0), 1); q.elipse(x, 64 + (i % 2) * 2, 2, 3, c); } objeto(q, 22, 92, 24, 42, (o) => { o.ret(0, 0, 24, 42, 1); const b = t % 6 < 3 ? 1 : 0; o.elipse(12, 12, 7 + b, 7 + b, 3); o.elipse(12, 12, 3, 3, 5); o.elipse(12, 30, 8 + b, 8 + b, 3); o.elipse(12, 30, 3, 3, 5); }); };
  const danca = (n: number, x: number, y: number): void => { const b = balanco(t + n * 3, 2); const jn = gente(q, jovem(n), { lado: 0, bracos: [[-120 + b * 30, -150], [60 - b * 30, 120]], rosto: { vira: n % 2 ? 2 : -2, expr: 'riso' } }, x + b * 2, y - Math.abs(b) * 2, false, 9); toques.push(toque('', x, y, jn, ['Sua mãe é demais.', 'Essa coxinha mudou a minha vida.', 'AUMENTA!', 'Quem é a DJ?'][n % 4]!)); };
  if (depois && e.escolha === 2) {
    cozinha(q, e); objeto(q, 58, 56, 30, 14, (o) => { o.ret(0, 0, 30, 14, 1); escrever(o, 5, 4, '02:14', 16); });
    const lava = balanco(t, 2); for (let i = 0; i < 7; i++) objeto(q, 44 + (i % 4) * 8, 124 - (i >> 2) * 9, 6, 8, (o) => { o.ret(0, 0, 6, 8, [16, 27, 19][i % 3]!); o.ret(0, 0, 6, 1, 6); });
    objeto(q, 38, 132, 44, 20, (o) => { o.ret(0, 0, 44, 4, 11); o.ret(3, 4, 4, 16, 12); o.ret(37, 4, 4, 16, 12); });
    const jm = gente(q, mae, { bracos: [[-40, 60 + lava * 14], [44, -60]], rosto: { vira: -2, olha: 0, expr: 'riso', fala: t % 9 < 4 } }, 140, 148); const j = gente(q, e.eu, { bracos: [[-44, 64], [44, -70 + lava * 12]], rosto: { vira: 2, olha: 0, expr: 'riso', fala: t % 9 > 5 } }, 102, 152); const [x, y] = j.maos[1]; objeto(q, x - 3, y - 7, 7, 9, (o) => { o.ret(0, 0, 7, 9, 27); o.ret(0, 0, 7, 1, 6); }); for (let i = 0; i < 6; i++) q.elipse(112 + ((i * 7) % 12), 108 - ((t + i * 5) % 18), 1 + (i % 2), 1 + (i % 2), 6);
    toques.push(toque(papel, 140, 148, jm, 'E aquele do boné? Comeu onze. Eu contei.'), toque('eu', 102, 152, j, 'Mãe! …Foram treze.'), { x: 40, y: 106, w: 40, h: 28, fala: 'Trinta e oito. Trinta e nove.' }); return toques;
  }
  salao();
  if (depois && e.escolha === 1) {
    objeto(q, 126, 66, 46, 66, (o) => { o.ret(0, 0, 46, 66, 12); o.ret(3, 3, 40, 63, 2); o.ret(24, 3, 19, 63, 11); o.ret(27, 32, 3, 3, 19); }); q.ret(130, 70, 19, 61, 20); const jm = gente(q, mae, { bracos: [[-20, 40], [40, -60]], rosto: { vira: -2, olha: 0, expr: t % 30 < 15 ? 'sorriso' : 'serio' } }, 140, 131, false, 1); q.ret(150, 69, 20, 62, 11); q.ret(150, 69, 1, 62, 1); q.ret(153, 100, 3, 3, 19);
    danca(2, 62, 146); danca(5, 174, 156); const b = balanco(t, 2); const j = gente(q, e.eu, { bracos: [[-150, -170 + b * 10], [150, 170 + b * 10]], rosto: { vira: 2, olha: t % 40 > 28 ? 1 : 0, expr: t % 40 > 28 ? 'vergonha' : 'riso' } }, 102, 154 - Math.abs(b) * 2);
    toques.push(toque('eu', 102, 154, j, 'MINHA festa! …A TV dela está muda?'), toque(papel, 140, 131, jm, '(Só estou vendo se tem gelo.)')); return toques;
  }
  if (depois) {
    danca(1, 58, 140); danca(4, 158, 140); const b = balanco(t, 2); const jm = gente(q, mae, { lado: 0, bracos: [[-130 + b * 20, -160], [90, 100 - b * 30]], rosto: { vira: -1, olha: 0, expr: 'riso' } }, 126 + b * 3, 150 - Math.abs(b) * 3);
    const j = gente(q, e.eu, { bracos: [[-40, 60], [70, 90]], rosto: { vira: 2, olha: 0, expr: t % 26 < 18 ? 'riso' : 'vergonha' } }, 84, 154); bandeja([j.maos[1][0], j.maos[1][1] - 1]); for (const [x, d] of [[108, 0], [146, 7]] as const) { const y = 92 - ((t + d) % 16); q.elipse(x, y, 2, 1, 30); q.ret(x + 1, y - 7, 1, 7, 30); }
    toques.push(toque(papel, 126, 150, jm, 'Essa eu dançava de SALTO!'), toque('eu', 84, 154, j, 'Gente, essa é… essa é a minha mãe.')); return toques;
  }
  danca(3, 62, 142); danca(2, 88, 138); const k = Math.round(entre(t, 0, 14) * 16); const jm = gente(q, mae, { lado: 0, bracos: [[-70, -90], [30, 40]], rosto: { vira: -2, olha: 0, expr: 'sorriso', fala: t % 8 < 4 } }, 174 - k, 150); bandeja([jm.maos[0][0], jm.maos[0][1] - 1]);
  const j = gente(q, e.eu, { bracos: [[-50, -150], [20, 20]], maosNoRosto: true, rosto: { vira: 2, olha: 0, expr: 'vergonha' } }, 106, 155); gota(q, j.cabeca[0] + 12, j.cabeca[1] - 6, t);
  toques.push(toque('eu', 106, 155, j, 'Você falou que ficava no quarto.'), toque(papel, 158, 150, jm, 'Não me viram. Quem quer coxinha?')); return toques;
};

/** O que a primeira infância traz de volta na escola: a leitura, a tela, a vacina, a fome, a música e o pulmão. */
import { casinha, ceu } from '../fora.ts';
import { escrever } from '../letras.ts';
import { chao, objeto, parede } from '../moveis.ts';
import type { Quadro } from '../quadro.ts';
import { balao, camaDeLado, carteira, escolar, naCadeira, patio, quarto, relogioDeParede, salaDeAula } from './lugares.ts';
import { adulto, alguem, costas, balanco, entre, gente, gota, grito, sala, toque, vai, type Cenario, type Encenada, type Toque } from './pecas.ts';

// Cada colega tem o seu cabelo: numa turma, dois iguais viram o mesmo boneco repetido.
const colega = (e: Encenada, n: number, mulher = n % 2 === 0) => escolar({ ...alguem(`colega da volta ${n}`, e.eu.idade, mulher, 'escolar'), cabelo: mulher ? 5 + ((n >> 1) % 7) : 1 + ((n >> 1) % 4), oculos: n % 5 === 0 }, e);
const rua = (q: Quadro, t: number): void => { ceu(q, 110, t, false, 'claro'); q.ret(0, 122, q.w, 38, 4); q.ret(0, 122, q.w, 2, 5); q.ret(0, 152, q.w, 8, 2); };
const livro = (q: Quadro, x: number, y: number, c: number): void => objeto(q, x - 11, y - 7, 23, 12, (o) => { o.ret(0, 0, 11, 11, c); o.ret(12, 0, 11, 11, c); o.ret(1, 1, 10, 8, 6); o.ret(12, 1, 10, 8, 6); for (let i = 3; i < 8; i += 2) { o.ret(2, i, 7, 1, 4); o.ret(14, i, 7, 1, 4); } });
const nota = (q: Quadro, x: number, y: number, c: number): void => { q.ret(x, y, 1, 7, c); q.ret(x + 1, y, 3, 2, c); q.ret(x - 2, y + 6, 3, 2, c); };
const pintas = (q: Quadro, x: number, y: number): void => { for (const [i, j] of [[-7, -2], [-4, 3], [6, 2], [3, -4], [8, -3], [-1, 5]] as const) q.ret(x + i, y + j, 2, 2, 16); };

export const leuAntes: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = []; const { papel, ap } = adulto(e);
  if (e.quando === 'antes') {
    rua(q, t); casinha(q, 8, 124, 40, 31, 30, 16, false, 40);
    objeto(q, 56, 62, 92, 62, (o) => { o.ret(0, 0, 92, 62, 9); o.ret(0, 20, 92, 7, 16); for (let i = 0; i < 92; i += 12) o.ret(i, 20, 6, 7, 6); o.ret(6, 32, 46, 22, 28); o.ret(6, 46, 46, 8, 11); for (let i = 0; i < 4; i++) { o.elipse(13 + i * 11, 45, 4, 3, 10); o.ret(11 + i * 11, 43, 3, 1, 9); } o.ret(64, 32, 20, 30, 12); o.ret(66, 34, 16, 24, 20); });
    q.ret(60, 65, 84, 15, 12); const n = Math.floor(t / 5) % 11; 'PADARIA'.split('').forEach((s, i) => escrever(q, 65 + i * 11, 67, s, i < n ? 19 : 11, 2));
    const j = gente(q, escolar(e.eu, e), { lado: 1, bracos: [[-20, 20], [104 + balanco(t, 2) * 4, 116]], rosto: { vira: 3, olha: -1, expr: 'sorriso', fala: t % 5 < 3 } }, 56, 150);
    const jm = gente(q, ap, { lado: -1, bracos: [[-30, 150], [20, 30]], maosNoRosto: true, rosto: { vira: -2, olha: 1, expr: 'susto' } }, 120, 150);
    const acompanha = /olha para o céu/.test(e.texto ?? '') ? null : e.quem('pai') && papel !== 'pai' && !/vizinha/.test(e.texto ?? '') ? { p: 'pai', a: e.quem('pai')! } : { p: '', a: alguem('vizinha da rua', 58, true, 'florido') };
    if (acompanha) { const jv = gente(q, acompanha.a, { lado: -1, bracos: [[-34, 50], [40, 160]], rosto: { vira: -3, olha: 0, expr: 'susto' } }, 156, 148); toques.push(toque(acompanha.p, 156, 148, jv, 'Eu é que não fui.')); }
    toques.push(toque('eu', 56, 150, j, n > 6 ? 'PA-DA-RI-A. Padaria!' : 'P… A… pa. D… A… da.'), toque(papel, 120, 150, jm, 'Quem te ensinou isso?!'), { x: 56, y: 62, w: 92, h: 20, fala: 'PÃO QUENTE ÀS CINCO. Você leu isso também.' });
    return toques;
  }
  if (e.escolha === 0) {
    parede(q, 116, 'lisa', 11, 12); chao(q, 116, 'tabua', 10, 11);
    for (const x of [14, 74, 134]) objeto(q, x, 46, 54, 72, (o) => { o.ret(0, 0, 54, 72, 12); for (let p = 0; p < 4; p++) { o.ret(3, 3 + p * 17, 48, 14, 13); for (let i = 0; i < 11; i++) { const k = (i * 7 + p * 5 + x) % 9; o.ret(4 + i * 4, 5 + p * 17 + (k % 4), 3, 12 - (k % 4), [16, 26, 19, 22, 30, 27, 18, 31, 6][k]!); } } });
    const n = Math.min(6, Math.floor(t / 7)); for (const [x, k] of [[52, n], [118, Math.max(0, n - 2)]] as const) for (let i = 0; i < k; i++) objeto(q, x - 11 + (i % 2) * 2, 148 - i * 6, 22, 7, (o) => { o.ret(0, 0, 22, 7, [16, 26, 19, 22, 30, 18][i]!); o.ret(2, 5, 20, 2, 6); });
    const j = gente(q, escolar(e.eu, e), { quadril: 4, pernasNaFrente: true, pernas: [[-60, -20], [60, 20]], bracos: [[-36, 80], [36, -80]], rosto: { vira: 0, olha: 1, expr: 'riso' } }, 86, 152); livro(q, j.maos[1][0] - 5, j.maos[1][1] + 1, 16);
    const bib = alguem('bibliotecaria da escola', 58, true, 'social'); const jb = gente(q, bib, { lado: -1, bracos: [[-70, -96], [20, 40]], rosto: { vira: -3, olha: 1, expr: 'sorriso' } }, 156, 150); livro(q, jb.maos[0][0] - 4, jb.maos[0][1] - 4, 19);
    toques.push(toque('eu', 86, 152, j, 'Só mais um capítulo. Só mais um livro.'), toque('', 156, 150, jb, 'Chegou ontem. Guardei para você.')); return toques;
  }
  quarto(q, e); const k = Math.floor(t / 9) % 3;
  const j = naCadeira(q, e.eu, 86, 148, { bracos: [[-34, 74], [34, -74]], rosto: { vira: 0, olha: 1, expr: k ? 'riso' : 'susto' } }, 6); livro(q, j.maos[1][0] - 6, j.maos[1][1] + 1, [16, 26, 19][k]!);
  const [x, y, s, c] = ([[52, 84, 'POW!', 16], [124, 102, 'SPLASH', 26], [62, 102, 'TCHAM', 30]] as const)[k]!; const r = 20 + (t % 9 < 2 ? 4 : 0);
  for (let a = 0; a < 12; a++) { const g = (a * Math.PI) / 6; for (let u = 0; u < r + (a % 2 ? 6 : 0); u++) q.ret(Math.round(x + Math.cos(g) * u * 1.3), Math.round(y + Math.sin(g) * u * 0.6), 4, 3, 19); }
  q.ret(x - 21, y - 6, 42, 13, 19); escrever(q, x - s.length * 4, y - 5, s, c, 2);
  for (let i = 0; i < 4; i++) objeto(q, 128 + (i % 2) * 3, 146 - i * 3, 20, 4, (o) => o.ret(0, 0, 20, 4, [26, 16, 23, 19][i]!));
  toques.push(toque('eu', 86, 148, j, 'O que quer dizer “POW”? Ah. Entendi.')); return toques;
};

export const naoPara: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = []; const eu = escolar(e.eu, e); const profe = alguem('professora da leitura', 34, true, 'professor');
  if (e.quando === 'antes') {
    salaDeAula(q, e, ['LEITURA', 'O BOI BEBE']);
    for (const [x, n] of [[68, 3], [128, 4]] as const) { const jc = naCadeira(q, colega(e, n), x, 126, { bracos: [[-30, 70], [30, -70]], rosto: { vira: 0, olha: 1, expr: 'serio' } }); livro(q, x, 112, 26); carteira(q, x, 134); toques.push(toque('', x, 126, jc, n === 3 ? 'O… boi… bebe…' : 'Profe, tem alguém no teto.')); }
    const jp = gente(q, profe, { lado: -1, bracos: [[-60, -130], [40, 150]], rosto: { vira: -2, olha: 1, expr: 'raiva' } }, 164, 140);
    const u = (t % 48) / 48; const x = Math.round(u < 0.5 ? vai(34, 146, u * 2) : vai(146, 34, u * 2 - 1)); const s = u < 0.5 ? 1 : -1; const pulo = Math.abs(balanco(t, 1)) * 7;
    for (let i = 1; i < 4; i++) for (const y of [124, 134, 144]) q.ret(x - s * (8 + i * 7), y + i, 5, 1, 6);
    const j = gente(q, eu, { lado: s as 1 | -1, pernas: [[46 * balanco(t, 1), -20], [-46 * balanco(t, 1), -20]], bracos: [[-70, -90], [80, 110]], rosto: { vira: 2 * s, expr: 'riso' } }, x, 154 - pulo);
    toques.push(toque('eu', x, 154, j, 'Cinco minutinhos! Eu já sento!'), toque('', 164, 140, jp, 'É a quarta vez hoje. São oito e dez.')); return toques;
  }
  if (e.escolha === 0) {
    const s = ['BA', 'BE', 'BI', 'BO', 'BU']; const n = Math.floor(t / 7) % 6; salaDeAula(q, e, ['']); s.forEach((a, i) => escrever(q, 27 + i * 19, 60, a, i < n ? 19 : 6, 2)); if (n > 4) escrever(q, 54, 78, 'MUITO BEM', 24); else q.ret(27 + n * 19, 73, 14, 2, 19);
    relogioDeParede(q, 168, 74, 960 + t / 3);
    const j = naCadeira(q, eu, 82, 140, { bracos: [[-30, 50], [60, 120]], rosto: { vira: 1, olha: -1, expr: n > 4 ? 'riso' : 'serio', fala: t % 7 < 3 } }); carteira(q, 82, 148); livro(q, 82, 122, 16);
    const jp = gente(q, profe, { lado: -1, bracos: [[-120, -140], [20, 30]], rosto: { vira: -2, olha: 0, expr: 'sorriso' } }, 130, 148); q.linha(jp.maos[0][0], jp.maos[0][1], Math.min(118, 35 + n * 19), 79, 11);
    toques.push(toque('eu', 82, 140, j, 'Ba… be… BOI! Era boi!'), toque('', 130, 148, jp, 'Devagar. Ninguém está correndo hoje.')); return toques;
  }
  salaDeAula(q, e, ['LEITURA', 'A CASA DA VACA']);
  for (const [x, n] of [[52, 5], [150, 6]] as const) { const jc = naCadeira(q, colega(e, n), x, 142, { bracos: [[-30, 70], [30, -70]], rosto: { vira: 0, olha: 1, expr: 'sorriso', fala: t % 6 < 3 } }); livro(q, x, 126, 23); carteira(q, x, 150); toques.push(toque('', x, 142, jc, 'A casa da vaca é na beira do rio…')); }
  const j = naCadeira(q, eu, 101, 142, { bracos: [[-30, 70], [30, -70]], rosto: { vira: t % 30 < 15 ? -2 : 2, olha: 1, expr: 'vergonha' } }); objeto(q, 90, 119, 23, 12, (o) => { o.ret(0, 0, 23, 12, 16); o.ret(1, 2, 21, 9, 6); for (let i = 0; i < 14; i++) o.px(3 + ((i * 5 + (t >> 2)) % 18), 3 + ((i * 3 + (t >> 3)) % 7), 2); }); carteira(q, 101, 150); gota(q, j.cabeca[0] + 13, j.cabeca[1] - 7, t);
  toques.push(toque('eu', 101, 142, j, '(Decorou a página inteira. A turma virou a página.)')); return toques;
};

export const surto: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = []; const { papel, ap } = adulto(e); const eu = escolar(e.eu, e);
  if (e.quando === 'antes') {
    rua(q, t); objeto(q, 40, 56, 118, 68, (o) => { o.ret(0, 0, 118, 68, 20); o.ret(0, 0, 118, 6, 26); for (const x of [8, 90]) { o.ret(x, 16, 20, 16, 26); o.ret(x + 1, 17, 18, 14, 2); } o.ret(44, 24, 30, 44, 12); for (let x = 46; x < 74; x += 5) o.ret(x, 26, 2, 42, 3); });
    objeto(q, 66, 68, 66, 24, (o) => { o.ret(0, 0, 66, 24, 6); o.ret(0, 0, 66, 2, 16); o.ret(0, 22, 66, 2, 16); escrever(o, 16, 5, 'FECHADA', 16); escrever(o, 14, 14, 'SARAMPO', 2); }); objeto(q, 94, 100, 9, 10, (o) => { o.moldura(2, 0, 5, 5, 3, 1); o.ret(0, 4, 9, 6, 19); });
    const jm = gente(q, ap, { bracos: [[-20, 20], [60, 110]], rosto: { vira: 2, olha: 1, expr: 'vergonha' } }, 62, 150); const [x, y] = jm.maos[1]; objeto(q, x - 4, y - 24, 34, 28, (o) => { o.ret(0, 0, 34, 28, 27); o.ret(2, 2, 30, 24, 6); escrever(o, 5, 4, 'VACINAS', 26); for (let i = 0; i < 8; i++) o.moldura(4 + (i % 4) * 7, 12 + (i >> 2) * 7, 6, 6, 4, 6); });
    const j = gente(q, eu, { bracos: [[-20, 20], [30, 60]], rosto: { vira: -2, olha: -1, expr: 'susto' } }, 122, 152); const v = colega(e, 9); const jv = gente(q, v, { bracos: [[-30, 60], [30, -60]], rosto: { vira: -2, expr: 'dor' } }, 160, 148); pintas(q, jv.cabeca[0], jv.cabeca[1] + 1); gota(q, jv.cabeca[0] + 12, jv.cabeca[1] - 6, t);
    toques.push(toque(papel, 62, 150, jm, '(Em branco. Todos os quadradinhos.)'), toque('eu', 122, 152, j, 'Não tem aula? …Por que ninguém está rindo?'), toque('', 160, 148, jv, 'Não encosta em mim. É sério.')); return toques;
  }
  if (e.escolha === 0) {
    parede(q, 116, 'azulejo', 6, 28); chao(q, 116, 'ladrilho', 5, 4); q.ret(0, 88, q.w, 3, 29);
    objeto(q, 30, 58, 64, 13, (o) => { o.ret(0, 0, 64, 13, 29); escrever(o, 5, 4, 'POSTO DE SAÚDE', 6); });
    const pic = entre(t, 6, 14); const ja = t > 30; for (let i = 0; i < 2; i++) { const jf = gente(q, alguem(`fila do posto ${i}`, i ? 8 : 40, i === 0, i ? 'camiseta' : 'florido'), { lado: -1, rosto: { vira: -3, expr: 'serio' } }, 150 + i * 26, 148); toques.push(toque('', 150 + i * 26, 148, jf, i ? 'Dói?' : 'Três horas de fila. Três.')); }
    const jm = gente(q, ap, { lado: -1, bracos: [[-40, -60], [30, 100]], rosto: { vira: -2, olha: 1, expr: 'vergonha' } }, 126, 150); objeto(q, jm.maos[1][0] - 3, jm.maos[1][1] - 9, 7, 12, (o) => { o.ret(0, 0, 7, 12, 1); o.ret(1, 1, 5, 9, t % 20 < 10 ? 16 : 5); });
    const j = naCadeira(q, e.eu, 92, 148, { bracos: [[-70, -76], ja ? [40, 150] : [20, -30]], rosto: { vira: ja ? 1 : 3, olha: ja ? 1 : 0, expr: ja ? 'sorriso' : 'dor' } }, 17); const enf = gente(q, { ...alguem('enfermeira do surto', 40, true, 'jaleco'), tinta: [6, 5] }, { lado: 1, bracos: [[20, 50], [vai(50, 78, pic), 88]], rosto: { vira: 3, olha: 1, expr: 'serio' } }, 50, 150);
    if (!ja) { const [x, y] = enf.maos[1]; q.ret(x, y - 1, 8, 3, 27); q.ret(x + 8, y, 5, 1, 3); if (pic > 0.9) grito(q, x + 13, y, t); } else { const [x, y] = j.maos[1]; q.ret(x, y - 4, 1, 7, 6); q.elipse(x, y - 7, 3, 3, 16); q.ret(j.maos[0][0] + 5, j.maos[0][1] - 1, 4, 3, 9); }
    toques.push(toque('eu', 92, 148, j, ja ? 'Nem doeu. …Doeu. Mas tem pirulito.' : 'Ai! AI! Já foi?'), toque(papel, 126, 150, jm, '(Apagar grupo “Mães que Pesquisam”? SIM.)'), toque('', 50, 150, enf, 'Antes tarde.')); return toques;
  }
  if (e.certo) {
    sala(q, e, 0); q.ret(70, 54, 72, 50, 0); q.ret(72, 56, 68, 46, 28); q.ret(72, 88, 68, 14, 4); casinha(q, 78, 90, 24, 31, 30, 16, false, 16); casinha(q, 110, 90, 26, 24, 23, 16, false, 16); const ax = 146 - ((t * 2) % 110); for (let i = 0; i < 34; i++) { const x = ax + i; if (x < 72 || x > 139) continue; q.ret(x, i < 7 ? 86 : 80, 1, i < 7 ? 12 : 18, 6); q.ret(x, 92, 1, 2, 16); if (i > 2 && i < 8) q.ret(x, 87, 1, 4, 27); if (i > 17 && i < 22) q.ret(x, 82, 1, 8, 16); if (i > 15 && i < 24) q.ret(x, 85, 1, 2, 16); if (i > 10 && i < 14) q.ret(x, 78, 1, 2, t % 4 < 2 ? 16 : 27); if ((i > 5 && i < 11) || (i > 24 && i < 30)) q.ret(x, 97, 1, 3, 0); } q.ret(105, 56, 2, 46, 6);
    const jm = costas(q, ap, 126, 148, 46); const j = costas(q, e.eu, 88, 152, 36);
    toques.push(toque('eu', 88, 152, j, 'Passou a ambulância. Não parou aqui.'), toque(papel, 126, 148, jm, 'Doze dias. Mais dois e acaba.')); return toques;
  }
  parede(q, 116, 'lisa', 28, 27); chao(q, 116, 'ladrilho', 5, 4); q.ret(0, 92, q.w, 2, 29);
  objeto(q, 118, 62, 32, 22, (o) => { o.ret(0, 0, 32, 22, 2); for (let i = 0; i < 28; i++) { const k = (i + t) % 14; o.px(2 + i, 11 - (k === 5 ? 6 : k === 6 ? -4 : 0), 24); } });
  q.ret(38, 62, 2, 66, 3); objeto(q, 32, 62, 13, 18, (o) => { o.ret(0, 0, 13, 18, 28); o.ret(1, 6, 11, 11, 20); }); q.px(39, 82 + (t % 9), 27); q.linha(39, 82, 66, 122, 5);
  const j = { cabeca: [78, 120] as [number, number] };
  camaDeLado(q, 54, 142, 96, 28, () => { const d = gente(q, { ...e.eu, roupa: 'hospital' }, { tronco: -90, cabeca: -90, quadril: 24, pernas: [[90, 90], [90, 90]], bracos: [[90, 90], [90, 90]], rosto: { expr: 'dor', pisca: t % 20 < 8 } }, 112, 146, false, 0); j.cabeca = [d.cabeca[0], d.cabeca[1]]; for (const [i, k] of [[4, 2], [8, 6], [2, 7], [9, 1], [5, 9], [12, 4]] as const) q.ret(d.cabeca[0] + i - 16, d.cabeca[1] + k - 5, 2, 2, 16); });
  const jm = naCadeira(q, ap, 160, 150, { bracos: [[-60, -100], [30, -40]], rosto: { vira: -3, olha: 1, expr: 'choro' } }, 15);
  toques.push({ x: 60, y: 108, w: 84, h: 34, quem: 'eu', fala: 'Está calor ou está frio?' }, toque(papel, 160, 150, jm, '(A caderneta está na bolsa. Em branco.)')); return toques;
};

export const crescer: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = []; const { papel, ap } = adulto(e); const med = { ...alguem('pediatra do posto', 44, true, 'jaleco'), tinta: [6, 5] as const };
  const curva = (x: number, y: number, sobe: number): void => objeto(q, x, y, 62, 42, (o) => { o.ret(0, 0, 62, 42, 6); for (let i = 6; i < 62; i += 8) o.ret(i, 0, 1, 42, 28); for (let i = 6; i < 42; i += 8) o.ret(0, i, 62, 1, 28); for (let i = 0; i < 56; i++) { o.px(3 + i, 30 - Math.round(Math.sqrt(i) * 3), 22); o.px(3 + i, 31 - Math.round(Math.sqrt(i) * 3), 22); } for (let i = 0; i < 44; i++) { const d = 39 - Math.round(Math.sqrt(i) * 1.6 + (i > 22 ? ((i - 22) * sobe) / 3 : 0)); o.ret(3 + i, d, 1, 2, 16); } });
  if (e.quando === 'antes') {
    parede(q, 116, 'azulejo', 6, 28); chao(q, 116, 'ladrilho', 5, 4); curva(30, 58, 0);
    objeto(q, 112, 66, 13, 84, (o) => { o.ret(0, 0, 13, 84, 19); for (let i = 3; i < 84; i += 5) o.ret(0, i, i % 3 ? 4 : 8, 1, 1); });
    const j = gente(q, e.eu, { bracos: [[-8, 0], [8, 0]], pernas: [[-2, 0], [2, 0]], rosto: { vira: 0, olha: -1, expr: 'serio' } }, 134, 150); const alto = 150 - j.topo; q.ret(110, alto - 1, 36, 2, 2); for (let x = 112; x < 158; x += 5) q.ret(x, alto - 16, 3, 1, 22); q.linha(154, alto - 14, 154, alto - 3, 16);
    const jm = gente(q, med, { lado: -1, bracos: [[-100, -120], [20, 40]], rosto: { vira: -2, olha: -1, expr: 'serio' } }, 92, 150); q.linha(jm.maos[0][0], jm.maos[0][1], 76, 92, 11);
    toques.push(toque('eu', 134, 150, j, '(Na ponta do pé. Ela viu.)'), toque('', 92, 150, jm, 'A linha verde é o esperado. Você está aqui, embaixo.'), { x: 30, y: 58, w: 60, h: 40, fala: 'A linha vermelha anda. Só que por baixo.' }); return toques;
  }
  if (e.escolha === 0) {
    parede(q, 116, 'lisa', 20, 9); chao(q, 116, 'ladrilho', 24, 23); q.ret(0, 96, q.w, 20, 27); curva(112, 54, 1);
    const n = Math.floor(t / 6) % 8; const c = colega(e, 2); const jc = naCadeira(q, c, 48, 142, { bracos: [[-20, 60], [40, 120]], rosto: { vira: 2, olha: 0, expr: 'susto' } }); const j = naCadeira(q, escolar(e.eu, e), 92, 142, { bracos: [[-30, 60], t % 4 < 2 ? [50, 150] : [40, 70]], rosto: { vira: 0, olha: 1, expr: t % 4 < 2 ? 'riso' : 'lingua' } });
    const mer = gente(q, alguem('merendeira da escola', 55, true, 'florido'), { lado: -1, bracos: [[-60, -90], [20, 30]], rosto: { vira: -3, olha: 1, expr: 'sorriso' } }, 152, 148); q.ret(mer.maos[0][0] - 12, mer.maos[0][1] - 1, 13, 2, 3); q.elipse(mer.maos[0][0] - 13, mer.maos[0][1] + 1, 3, 2, 12);
    objeto(q, 28, 128, 100, 26, (o) => { o.ret(0, 0, 100, 5, 6); o.ret(0, 4, 100, 2, 3); o.ret(8, 6, 4, 20, 3); o.ret(88, 6, 4, 20, 3); });
    objeto(q, 78, 117, 30, 12, (o) => { o.ret(0, 7, 30, 5, 27); if (n < 6) { o.elipse(10, 6, 8 - n, 5, 6); o.elipse(21, 7, 7 - (n >> 1), 4, 12); } o.ret(14, 4, 3, 4, 23); }); objeto(q, 40, 122, 18, 7, (o) => { o.ret(0, 3, 18, 4, 27); o.elipse(9, 3, 5, 2, 6); });
    toques.push(toque('eu', 92, 142, j, 'Pode repetir? Pode repetir o repetido?'), toque('', 48, 142, jc, 'Onde cabe tudo isso?'), toque('', 152, 148, mer, 'Come, que hoje tem carne moída.')); return toques;
  }
  patio(q, e); const eu = escolar(e.eu, e);
  for (let i = 0; i < 3; i++) { const x = 104 + i * 27 + Math.round(Math.sin(t / 8 + i) * 4); const p = balanco(t + i, 1); const jc = gente(q, colega(e, i + 11), { lado: 1, tronco: 10, pernas: [[46 * p, -30], [-46 * p, -30]], bracos: [[-46 * p, 60], [46 * p, 60]], rosto: { vira: 3, expr: 'riso' } }, x, 138 + i * 3 - Math.abs(p) * 2); toques.push(toque('', x, 140, jc, i === 1 ? 'Vem! Falta só uma volta!' : 'Corre!')); }
  // Corre, mas corre atrás: dá umas passadas, e o fôlego acaba antes da volta.
  const r = balanco(t, 3); const u = t % 56; const indo = u < 26; const pz = balanco(t, 2); const xe = Math.round(34 + Math.min(u, 26) * 0.9);
  const j = gente(q, eu, indo ? { lado: 1, tronco: 14, pernas: [[30 * pz, -16], [-30 * pz, -16]], bracos: [[-34 * pz, 50], [34 * pz, 50]], rosto: { vira: 3, olha: 0, expr: 'dor' } } : { lado: 1, tronco: 34 + r * 3, bracos: [[20, 10], [30, 6]], pernas: [[-10, 0], [14, 0]], rosto: { vira: 3, olha: 1, expr: 'dor' } }, xe, 152); gota(q, j.cabeca[0] + 13, j.cabeca[1] - 4, t); gota(q, j.cabeca[0] - 12, j.cabeca[1] - 2, t + 5);
  toques.push(toque('eu', xe, 152, j, 'Vai… indo… Eu… já… vou.')); void papel; void ap; return toques;
};

export const ouvido: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = []; const eu = escolar(e.eu, e); const prof = alguem('professor de musica', 50, false, 'professor');
  if (e.quando === 'antes') {
    salaDeAula(q, e, ['MÚSICA', 'LA LA LA']);
    for (const [x, n] of [[40, 21], [70, 22]] as const) { const jc = gente(q, colega(e, n), { bracos: [[-20, 30], [20, -30]], rosto: { vira: 2, expr: 'susto', fala: t % 4 < 2 } }, x, 146); for (let i = 0; i < 2; i++) { const y = 92 - ((t + i * 9 + n) % 18); nota(q, x - 6 + i * 12 + (t % 3), y, 3); } toques.push(toque('', x, 146, jc, 'LÁÁ… lé… li?')); }
    const j = gente(q, eu, { bracos: [[-46, -60], [46, 60]], queixo: [0, -1], rosto: { vira: 0, expr: 'riso', fala: true } }, 106, 152); for (let i = 0; i < 5; i++) { const k = (t + i * 7) % 35; nota(q, Math.round(106 + Math.sin(i * 2.1 + k / 7) * (10 + k * 0.7)), 104 - k, 19); if (k % 3 === 0) q.px(112 + i * 4, 100 - k, 20); }
    const jp = gente(q, prof, { lado: -1, bracos: [[-120, -150], [50, 150]], rosto: { vira: -2, olha: 1, expr: 'susto' } }, 154, 148); q.linha(jp.maos[0][0], jp.maos[0][1], jp.maos[0][0] - 9, jp.maos[0][1] - 8, 6);
    toques.push(toque('eu', 106, 152, j, 'Láááááá!'), toque('', 154, 148, jp, 'Parem todos. Você. De novo. Sozinho com a nota.')); return toques;
  }
  if (e.escolha === 0) {
    q.ret(0, 0, q.w, 160, 1); q.ret(0, 50, q.w, 72, 25); for (const x of [0, 168]) for (let i = 0; i < 32; i += 4) q.ret(x + i, 0, 4, 124, i % 8 ? 15 : 16); for (let i = 0; i < 200; i += 10) q.elipse(i, 50, 7, 6, 16); q.ret(0, 122, q.w, 20, 11); q.ret(0, 122, q.w, 2, 10);
    for (let y = 50; y < 126; y++) { const w = Math.round((y - 44) * 0.34); for (let x = 100 - w; x < 100 + w; x++) if ((x + y) % 2) q.px(x, y, 9); }
    q.ret(28, 114, 144, 9, 12); q.ret(28, 114, 144, 2, 10); q.ret(28, 122, 144, 1, 0);
    for (let i = 0; i < 4; i++) { const x = [42, 70, 130, 158][i]!; const p = balanco(t, 4) * 2; gente(q, colega(e, 30 + i), { bracos: [[-20, 50], [20, -50]], rosto: { vira: 0, expr: 'sorriso', fala: t % 6 < 3 } }, x + p, 117); }
    const j = gente(q, eu, { bracos: [[-46, -70], [46, 70]], rosto: { vira: 0, expr: 'riso', fala: t % 8 < 6 } }, 100, 138); for (let i = 0; i < 4; i++) { const k = (t + i * 10) % 40; nota(q, Math.round(100 + Math.sin(i * 1.9 + k / 8) * (16 + k)), 96 - k, 19); }
    for (const [x, pap] of [[44, 'pai'], [78, 'avo'], [122, 'mae'], [156, 'irmao']] as const) { const a = e.quem(pap) ?? alguem(`plateia do coral ${x}`, 40, x % 4 === 0, 'social'); const jc = costas(q, a, x, 172, 38); if (pap !== 'irmao') { gota(q, jc.cabeca[0] + 13, jc.cabeca[1], t + x); q.ret(jc.cabeca[0] - 15, jc.cabeca[1] - 1 - ((t >> 2) % 2), 6, 7, 6); } toques.push({ x: x - 14, y: 130, w: 28, h: 30, ...(e.quem(pap) ? { quem: pap } : {}), fala: pap === 'irmao' ? 'Acabou? Já pode bater palma?' : 'Não é choro. É o ar-condicionado.' }); }
    toques.push(toque('eu', 100, 136, j, '(Achou a família. Primeira fila. Todos chorando.)')); return toques;
  }
  parede(q, 116, 'azulejo', 28, 27); chao(q, 116, 'ladrilho', 6, 5); q.ret(64, 58, 3, 60, 3); q.ret(64, 58, 30, 3, 3); objeto(q, 86, 60, 18, 6, (o) => o.ret(0, 0, 18, 6, 4)); for (let i = 0; i < 14; i++) { const k = (t * 3 + i * 11) % 56; q.ret(86 + ((i * 5) % 18), 66 + k, 1, 4, i % 2 ? 27 : 6); }
  const j = gente(q, { ...e.eu, acessorio: 'nada' } as typeof e.eu, { bracos: [[-30, 60], [50, 160]], queixo: [0, -2], rosto: { vira: 0, expr: 'riso', fala: t % 7 < 5 } }, 96, 142); for (const [i, k] of [[-8, 5], [0, 6], [8, 5], [-4, 4], [5, 4]] as const) q.elipse(j.cabeca[0] + i, j.cabeca[1] - 13 - (k > 5 ? 2 : 0), k, k - 1, 6); const [hx, hy] = j.maos[1]; q.ret(hx - 2, hy - 9, 5, 9, 30); q.elipse(hx, hy - 11, 4, 3, 31);
  objeto(q, 58, 121, 82, 35, (o) => { for (let i = 0; i < 82; i += 8) { o.ret(i, 0, 4, 44, 27); o.ret(i + 4, 0, 4, 44, 6); } for (let i = 6; i < 80; i += 16) o.elipse(i, 20, 2, 2, 19); }); for (let i = 0; i < 4; i++) { const k = (t + i * 9) % 36; nota(q, 118 + i * 9 + Math.round(Math.sin(k / 5) * 3), 104 - k, 30); }
  toques.push(toque('eu', 96, 150, j, 'O chuveiro não chama para ensaio na quarta.'), { x: 130, y: 60, w: 46, h: 60, fala: 'O prédio inteiro já sabe a letra.' }); return toques;
};

export const asma: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = []; const eu = escolar(e.eu, e); const profe = alguem('professora de educacao fisica', 36, true, 'atleta');
  const banco = (x: number): void => objeto(q, x - 24, 138, 48, 15, (o) => { o.ret(0, 0, 48, 4, 10); o.ret(0, 4, 48, 2, 12); o.ret(5, 6, 4, 9, 3); o.ret(39, 6, 4, 9, 3); });
  const corre = (n: number, x: number, y: number): void => { const p = balanco(t + n, 1); const jc = gente(q, colega(e, n), { lado: 1, tronco: 10, pernas: [[46 * p, -30], [-46 * p, -30]], bracos: [[-46 * p, 60], [46 * p, 60]], rosto: { vira: 3, expr: 'riso' } }, x, y - Math.abs(p) * 2); toques.push(toque('', x, y, jc, 'Bora!')); };
  const bombinha = (j: { maos: readonly (readonly [number, number])[] }): void => { const [x, y] = j.maos[1] as [number, number]; objeto(q, x - 3, y - 9, 8, 11, (o) => { o.ret(0, 4, 8, 7, 27); o.ret(3, 0, 4, 5, 26); }); if (t % 16 < 7) for (let i = 0; i < 6; i++) q.px(x - 5 - ((i * 3 + t) % 8), y - 8 + (i % 4), 6); };
  if (e.quando === 'depois' && e.escolha === 0) {
    parede(q, 84, 'lisa', 28, 27); q.ret(0, 80, q.w, 6, 6); q.ret(0, 86, q.w, 74, 27); for (let y = 88; y < 160; y += 5) for (let x = 0; x < 200; x += 14) q.ret((x + ((t * 2 + y * 3) % 14)) | 0, y, 6, 1, 28); for (const y of [104, 142]) for (let x = 0; x < 200; x += 8) q.elipse(x + ((t >> 2) % 2), y, 3, 2, (x >> 3) % 2 ? 16 : 6);
    escrever(q, 76, 66, 'RAIA 2', 26, 2); const x = Math.round(40 + ((t * 1.6) % 120)); const p = t % 12 < 6;
    const j = gente(q, { ...e.eu, roupa: 'regata', tinta: [26, 25] }, { lado: 1, tronco: 16, bracos: p ? [[20, 20], [128, 104]] : [[-120, -100], [60, 80]], rosto: { vira: 3, olha: 0, expr: p ? 'riso' : 'serio' } }, x, 152, false, 0); const agua = j.cabeca[1] + 11;
    for (let i = -26; i < 27; i++) q.ret(x + i, agua + Math.round(Math.sin((i + t) / 3) * 1.4), 1, 158 - agua, 27); for (let y = agua + 5; y < 158; y += 5) q.ret(x - 20 + ((t + y * 3) % 30), y, 7, 1, 28); for (let i = -12; i < 20; i += 2) q.px(x + i, agua - 1 + ((i + t) % 3), 6);
    for (let i = 0; i < 14; i++) { const d = (i * 7 + t * 3) % 22; q.ret(x - 20 - d, agua - 2 - ((i * 5 + t) % 9), 2, 2, i % 2 ? 6 : 28); }
    for (let i = 0; i < 200; i += 8) q.elipse(i + ((t >> 2) % 2), 142, 3, 2, (i >> 3) % 2 ? 16 : 6);
    toques.push({ x: x - 34, y: 84, w: 70, h: 44, quem: 'eu', fala: 'Duas piscinas inteiras. Sem chiar.' }); return toques;
  }
  patio(q, e);
  if (e.quando === 'antes') { corre(41, 98 + Math.round((t * 1.5) % 90), 132); corre(42, 98 + Math.round((t * 1.5 + 45) % 90), 140); banco(64); const j = naCadeira(q, eu, 64, 142, { tronco: 6, bracos: [[-20, 40], [50, 158]], rosto: { vira: 1, olha: 1, expr: 'dor' } }); bombinha(j); balao(q, 64, 78, 'FIIIU', 27, 1); toques.push(toque('eu', 64, 142, j, 'Fiiiu… Espera… Fiiiu.')); return toques; }
  if (e.escolha === 1) {
    banco(70); const p = Math.abs(balanco(t, 2)); const j = gente(q, eu, { bracos: [[-150, -165 + p * 10], [150, 165 - p * 10]], rosto: { vira: 2, expr: 'riso', fala: t % 4 < 3 } }, 70, 140 - p * 4); q.ret(j.cabeca[0] - 9, j.cabeca[1] + 9, 19, 4, 16); q.ret(j.cabeca[0] + 5, j.cabeca[1] + 11, 5, 12, 19); for (const m of j.maos) for (let i = 0; i < 9; i++) q.linha(m[0], m[1], m[0] + Math.round(Math.cos(i * 0.7) * 6), m[1] + Math.round(Math.sin(i * 0.7) * 6) + (t % 2), i % 2 ? 16 : 19);
    balao(q, 92, 64, 'VAI TIME!', 16, 1); corre(43, 124 + Math.round(Math.sin(t / 6) * 6), 148); corre(44, 158 + Math.round(Math.cos(t / 6) * 6), 142); toques.push(toque('eu', 70, 140, j, 'É POR CIMA! POR CIMA! Ai, minha garganta.')); return toques;
  }
  // A turma marcha atrás do apito; no fim do ano, quem passa a linha correndo é você.
  const corrida = t % 120 > 64; const p = [1, 0.5, -1, -0.5][(t >> (corrida ? 0 : 1)) % 4]!; const x = corrida ? Math.round(60 + (t % 120 - 64) * 1.2) : 96; for (let i = 0; i < 200; i += 12) q.ret(i, 156, 7, 2, 6);
  const turma = (n: number, cx: number): void => { const k = p * (n % 2 ? 1 : -1); gente(q, colega(e, n), { lado: 1, tronco: corrida ? 0 : 4, pernas: corrida ? [[-8, 0], [8, 0]] : [[20 * k, 0], [-20 * k, 0]], bracos: corrida ? [[-150, -170], [150, 170]] : [[-20 * k, 10], [20 * k, 20]], rosto: { vira: 3, expr: 'riso' } }, cx, 148); };
  turma(45, 34); turma(46, 62); if (corrida) { q.ret(168, 128, 3, 30, 6); q.linha(168, 138, 196, 138, 16); }
  const j = gente(q, eu, { lado: 1, tronco: corrida ? 14 : 2, pernas: corrida ? [[48 * p, -40], [-48 * p, -40]] : [[20 * p, 0], [-20 * p, 0]], bracos: corrida ? [[-70 * p, -20], [70 * p, 90]] : [[-10, 20], [44, 158]], maosNoRosto: !corrida, rosto: { vira: 3, olha: 0, expr: corrida ? 'riso' : 'foco' } }, x, 154);
  const [cx, cy] = j.cabeca; if (corrida) { q.linha(cx - 2, cy + 10, cx + 5, cy + 19, 16); objeto(q, cx + 3, cy + 18, 8, 6, (o) => { o.ret(0, 0, 5, 6, 19); o.ret(5, 0, 3, 3, 18); }); for (let i = 0; i < 3; i++) q.ret(x - 26 - ((t + i * 4) % 9), 130 + i * 8, 7, 1, 6); } else { objeto(q, cx + 11, cy + 4, 9, 6, (o) => { o.ret(3, 0, 6, 6, 19); o.ret(0, 0, 4, 3, 18); }); if (t % 10 < 6) balao(q, x + 8, 64, 'PRIII!', 16, 1); }
  const jp = gente(q, profe, { lado: -1, bracos: [[-110, corrida ? -120 : -130], [30, 60]], rosto: { vira: -3, expr: 'sorriso' } }, corrida ? 176 : 150, 146);
  toques.push(toque('eu', x, 154, j, corrida ? 'INTEIRA! Eu corri a volta INTEIRA!' : 'Eu apito. Eu mando. Eu ando.'), toque('', 156, 148, jp, corrida ? 'Eu vi! Eu vi!' : 'No seu ritmo. Quem manda é o apito.')); return toques;
};

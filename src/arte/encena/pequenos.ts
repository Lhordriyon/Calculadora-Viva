import { EPOCAS } from '../epoca.ts';
import { escrever } from '../letras.ts';
import { chao, objeto, parede, sofa } from '../moveis.ts';
import { posar, type Juntas, type Pose } from '../corpo.ts';
import { RODAPE } from '../base.ts';
import { arvore, casinha, ceu } from '../fora.ts';
import type { Quadro } from '../quadro.ts';
import type { Aparencia } from '../gente.ts';
import { balao, camaDeLado, cozinha, naCadeira, quarto } from './lugares.ts';
import { adulto, alguem, balanco, coracao, entre, gente, grito, sala, toque, vai, type Cenario, type Toque } from './pecas.ts';

const SENTA: Pose = { pernasNaFrente: true, quadril: 5, pernas: [[-66, 32], [66, -32]] };
/** Quem é pequeno, no colo de quem está sentado em (x, chão). */
const noColo = (q: Quadro, a: Aparencia, x: number, y: number, pose: Pose = {}): Juntas => posar(q, a, { quadril: 18, pernasNaFrente: true, pernas: [[-30, 8], [30, -8]], ...pose }, x, y);

/** O boneco da campanha: um curativo gigante, com braços, pernas e um sorriso que não convence ninguém. */
function curativoGigante(q: Quadro, x: number, y: number, t: number): void {
  const a = balanco(t, 2) * 5;
  q.linha(x - 11, y - 34, x - 19, y - 26, 0); q.linha(x - 12, y - 34, x - 20, y - 26, 9);
  q.linha(x + 11, y - 36, x + 18, y - 48 + a, 0); q.linha(x + 11, y - 37, x + 18, y - 49 + a, 9); q.elipse(x + 19, y - 50 + a, 4, 4, 0); q.elipse(x + 19, y - 50 + a, 3, 3, 6);
  for (const d of [-5, 5]) { q.ret(x + d - 1, y - 10, 3, 9, 0); q.ret(x + d, y - 10, 1, 8, 9); q.ret(x + d - 3, y - 3, 8, 4, 0); q.ret(x + d - 2, y - 2, 6, 2, 16); }
  objeto(q, x - 12, y - 58, 25, 50, (o) => { o.ret(3, 0, 19, 50, 9); o.ret(0, 4, 25, 42, 9); o.ret(1, 2, 23, 46, 9); o.ret(3, 15, 19, 20, 6); for (const j of [5, 9, 41, 45]) for (let i = 5; i < 22; i += 4) o.px(i, j, 11); o.ret(7, 19, 3, 4, 0); o.ret(15, 19, 3, 4, 0); o.px(7, 19, 6); o.px(15, 19, 6); o.ret(7, 27, 11, 2, 15); o.ret(8, 29, 9, 1, 16); });
}
/** O posto: a fila, o boneco que acena, as duas picadas e o pirulito. */
export const vacina: Cenario = (q, e) => {
  const { t } = e;
  const toques: Toque[] = [];
  const eu: Aparencia = { ...e.eu, estado: 'saudavel' };
  const { papel, ap: mae } = adulto(e);
  const posto = (): void => { parede(q, RODAPE, 'lisa', 6, 5); q.ret(0, 88, q.w, 28, 28); q.ret(0, 87, q.w, 1, 27); chao(q, RODAPE, 'ladrilho', 5, 4); };
  if (e.quando === 'antes') {
    posto();
    objeto(q, 18, 58, 92, 15, (o) => { o.ret(0, 0, 92, 15, 26); escrever(o, 7, 5, 'DIA DE VACINA NO SUS', 6); });
    const fila = [alguem('fila da vacina um', 30, true, 'florido'), alguem('fila da vacina dois', 41, false, 'polo'), alguem('fila da vacina tres', 26, true, 'camiseta')];
    fila.forEach((a, i) => { const f = gente(q, a, { lado: 1, rosto: { vira: 2, pisca: (t + i * 7) % 24 === 0 } }, 88 - i * 26, 132, false, 9); if (!i) toques.push(toque('', 88, 132, f, 'A fila dobra a esquina duas vezes.')); });
    curativoGigante(q, 152, 150, t);
    toques.push({ x: 136, y: 90, w: 36, h: 60, fala: 'Oi, amiguinho! Não dói quase nada!' });
    const jm = gente(q, mae, { bracos: [[-20, 40], [60, 90]], rosto: { vira: 3, expr: 'sorriso' } }, 74, 156);
    const j = posar(q, eu, { quadril: 24, pernasNaFrente: true, pernas: [[-26, 6], [26, -6]], bracos: t % 24 < 12 ? [[-60, -80], [110, 140]] : [[-60, -80], [60, 80]], rosto: { vira: 3, expr: t % 24 < 12 ? 'choro' : 'susto' } }, 104, 152);
    toques.push(toque(papel, 74, 156, jm, 'Olha o bonequinho! Ele gosta de você.'), { x: 90, y: 96, w: 28, h: 40, quem: 'eu', fala: '…bicho…' }); void j;
    return toques;
  }
  if (e.escolha === 0) {
    posto();
    objeto(q, 30, 62, 30, 22, (o) => { o.ret(0, 0, 30, 22, 6); for (let i = 0; i < 5; i++) o.ret(4, 4 + i * 3, 12 - i * 2, 2, [16, 19, 23, 27, 30][i]!); o.elipse(22, 10, 5, 5, 31); });
    const picada = t < 30;
    objeto(q, 46, 130, 54, 24, (o) => { o.ret(0, 0, 54, 8, 27); o.ret(0, 6, 54, 3, 26); o.ret(3, 9, 3, 15, 3); o.ret(48, 9, 3, 15, 3); });
    const jm = naCadeira(q, mae, 62, 152, { bracos: [[-30, 40], [70, 96]], rosto: { vira: picada ? -3 : 3, olha: 1, pisca: picada && t > 8, expr: picada ? 'dor' : 'sorriso' } }, 18);
    const berra = t > 8 && picada;
    const jn = gente(q, alguem('enfermeira da campanha', 39, true, 'jaleco'), { lado: -1, tronco: -12, bracos: [[-40, -60], [-72, -86]], rosto: { vira: -3, olha: 1, expr: picada ? 'foco' : 'sorriso' } }, Math.round(vai(132, 126, entre(t, 0, 8))), 152);
    const j = noColo(q, eu, 88, 152, { quadril: 20, bracos: picada ? [[-30, 20], [66, 40]] : [[-30, 20], [70, 150]], rosto: { vira: picada ? 2 : 1, expr: berra ? 'choro' : picada ? 'susto' : 'sorriso' } });
    if (picada) { const [x, y] = jn.maos[1]; q.ret(x - 9, y - 2, 8, 4, 28); q.ret(x - 9, y - 3, 8, 1, 0); q.ret(x - 9, y + 2, 8, 1, 0); q.ret(x - 2, y - 2, 3, 4, 3); q.linha(x - 10, y, x - 14, y, 3); }
    else { const [x, y] = j.maos[1]; q.linha(x, y, x + 1, y - 7, 6); q.elipse(x + 1, y - 11, 5, 5, 0); q.elipse(x + 1, y - 11, 4, 4, 30); q.px(x, y - 13, 31); q.ret(x - 20, y + 6, 6, 4, 6); }
    if (berra) { grito(q, j.cabeca[0], j.cabeca[1] - 4, t); balao(q, 92, 72, 'BUAAA!', 16, 1, 0); }
    if (!picada) objeto(q, 24, 122, 20, 26, (o) => { o.ret(0, 0, 20, 26, 23); o.ret(2, 3, 16, 10, 6); escrever(o, 3, 6, 'VAC', 21); for (let i = 0; i < 6; i++) { o.ret(2 + (i % 3) * 6, 15 + (i > 2 ? 5 : 0), 4, 4, 6); o.px(3 + (i % 3) * 6, 17 + (i > 2 ? 5 : 0), 26); } });
    toques.push(toque(papel, 62, 152, jm, picada ? '(Quem fechou os olhos fui eu.)' : 'Caderneta em dia. Os dois choramos.'), { x: 74, y: 98, w: 30, h: 44, quem: 'eu', fala: berra ? 'BUÁÁÁ!' : 'Uva.' }, toque('', 128, 152, jn, picada ? 'Já foi a primeira! Falta… pronto.' : 'Sabor uva é só para quem berrou alto.'));
    return toques;
  }
  // o áudio de seis minutos, e a caderneta que fica em branco
  sala(q, e);
  sofa(q, 52, 146, 84, 26, 25, 27);
  const jm = naCadeira(q, mae, 80, 150, { bracos: [[-20, 40], [54, 150]], maosNoRosto: true, rosto: { vira: 2, expr: t % 40 < 24 ? 'susto' : 'serio' } }, 17);
  const [x, y] = jm.maos[1];
  objeto(q, x - 1, y - 11, 9, 15, (o) => { o.ret(0, 0, 9, 15, 1); o.ret(1, 1, 7, 12, 23); });
  objeto(q, 112, 72, 58, 20, (o) => { o.ret(0, 0, 58, 20, 24); o.ret(3, 5, 1, 9, 21); for (let i = 0; i < 5; i++) o.ret(3 + i, 5 + i, 1, 9 - i * 2, 21); for (let i = 0; i < 14; i++) { const h = 2 + Math.abs(Math.round(Math.sin(i * 1.7 + (i * 4 < t % 56 ? t : 0)) * 5)); o.ret(12 + i * 2, 9 - (h >> 1), 1, h, i * 4 < t % 56 ? 26 : 22); } escrever(o, 42, 12, '6:00', 21); });
  q.linha(114, 92, x + 6, y - 12, 24);
  const j = gente(q, eu, { ...SENTA, bracos: [[-50, 90], [50, -90]], rosto: { vira: -1, olha: 1, expr: 'sorriso' } }, 142, 153);
  objeto(q, 128, 143, 28, 13, (o) => { o.ret(0, 0, 28, 13, 23); o.ret(2, 2, 11, 9, 6); o.ret(15, 2, 11, 9, 6); for (let i = 0; i < 4; i++) { o.moldura(3 + (i % 2) * 5, 3 + (i >> 1) * 4, 4, 3, 4); o.moldura(16 + (i % 2) * 5, 3 + (i >> 1) * 4, 4, 3, 4); } });
  toques.push(toque(papel, 80, 150, jm, '“Quem mandou foi a cunhada de um médico.”'), toque('eu', 142, 153, j, '(Achou um caderno para rabiscar.)'), { x: 112, y: 72, w: 58, h: 20, fala: 'Seis minutos. Nenhuma fonte.' });
  return toques;
};

/** A despensa aberta: o que tem nela é a cena. */
function despensa(q: Quadro, x: number, y: number, cheia: number): void {
  objeto(q, x, y, 48, 54, (o) => {
    o.ret(0, 0, 48, 54, 12); o.ret(3, 3, 42, 48, 13); for (const j of [18, 34]) { o.ret(3, j, 42, 2, 11); }
    o.ret(17, 6, 19, 12, 19); o.ret(17, 6, 19, 3, 18); escrever(o, 19, 11, 'FUBÁ', 15);
    const potes: readonly (readonly [number, number, number, number, number])[] = [[5, 23, 9, 11, 6], [16, 23, 9, 11, 6], [27, 25, 8, 9, 13], [37, 25, 7, 9, 13], [5, 39, 10, 11, 16], [17, 41, 9, 9, 27], [28, 38, 8, 12, 6], [5, 8, 9, 10, 26]];
    for (const [i, j, w, h, c] of potes.slice(0, cheia)) { o.ret(i, j, w, h, c); o.ret(i, j + 3, w, 3, c === 6 ? 26 : 20); }
  });
}
/** O leite acabou. O pacote de fubá, o prato da vizinha ou a fila do cadastro. */
export const fomeNoFim: Cenario = (q, e) => {
  const { t } = e;
  const toques: Toque[] = [];
  const eu: Aparencia = { ...e.eu, estado: 'saudavel' };
  const { papel, ap: mae } = adulto(e);
  const cadeirinha = (x: number, tigela: boolean, pose: Pose): Juntas => {
    objeto(q, x - 15, 152 - 44, 30, 44, (o) => { o.ret(4, 0, 22, 24, 11); o.ret(6, 2, 18, 18, 10); o.ret(3, 24, 3, 20, 12); o.ret(24, 24, 3, 20, 12); o.ret(4, 36, 22, 2, 12); });
    const j = posar(q, eu, { quadril: 20, ...pose }, x, 152);
    objeto(q, x - 18, 129, 36, 7, (o) => { o.ret(0, 0, 36, 7, 10); o.ret(0, 5, 36, 2, 12); });
    if (tigela) objeto(q, x - 7, 124, 15, 7, (o) => { o.ret(0, 2, 15, 5, 27); o.ret(1, 0, 13, 3, 19); });
    return j;
  };
  if (e.quando === 'antes') {
    cozinha(q, e, false); despensa(q, 122, 84, 0);
    const pinga = t % 30;
    const jm = gente(q, mae, { lado: -1, bracos: [[-50, -60], [-80, -130]], rosto: { vira: -2, olha: -1, expr: 'serio' } }, 108, 150);
    const [x, y] = jm.maos[1];
    objeto(q, x - 5, y - 8, 10, 14, (o) => { o.ret(0, 0, 10, 14, 6); o.ret(0, 4, 10, 5, 26); o.ret(2, 12, 6, 2, 5); }); if (pinga < 14) q.ret(x, y + 7 + pinga, 1, 2, 6);
    const j = cadeirinha(62, false, { bracos: [[-60, -90], [60, 90]], rosto: { vira: 3, olha: -1, expr: 'serio', fala: t % 20 < 6 } });
    objeto(q, 55, 122, 9, 10, (o) => { o.ret(1, 3, 7, 7, 28); o.ret(2, 0, 5, 3, 18); });
    toques.push(toque(papel, 108, 150, jm, 'Tem mais uma gota. Calma que ela vem.'), toque('eu', 62, 152, j, 'Tetê?'), { x: 138, y: 88, w: 20, h: 16, fala: 'Fubá. Só fubá.' });
    return toques;
  }
  if (e.escolha === 0) {
    cozinha(q, e);
    const dia = Math.floor(t / 14) % 3;
    objeto(q, 92, 60, 34, 22, (o) => { o.ret(0, 0, 34, 22, 6); o.ret(0, 0, 34, 6, 16); escrever(o, [5, 3, 3][dia]!, 9, ['CAFÉ', 'ALMOÇO', 'JANTA'][dia]!.slice(0, 7), 1); });
    const leva = t % 14 < 7;
    const jm = gente(q, mae, { lado: -1, bracos: [[-40, -50], leva ? [-76, -92] : [-60, -60]], rosto: { vira: -3, olha: 1, expr: 'sorriso' } }, 122, 150);
    const j = cadeirinha(78, true, { bracos: [[-60, -80], [60, 80]], rosto: { vira: 2, olha: leva ? 0 : 1, expr: leva ? 'susto' : 'sorriso' } });
    const [x, y] = jm.maos[1]; q.linha(x, y, x - 8, y - 2, 4); q.ret(x - 12, y - 4, 5, 4, leva ? 19 : 4);
    toques.push(toque(papel, 122, 150, jm, ['De café, mingau!', 'De almoço… adivinha!', 'E de janta, surpresa: mingau.'][dia]!), toque('eu', 78, 152, j, 'Nhami.'));
    return toques;
  }
  if (e.escolha === 1) {
    sala(q, e, 0);
    objeto(q, 118, 62, 46, 84, (o) => { o.ret(0, 0, 46, 84, 12); o.ret(4, 4, 38, 80, 28); o.ret(4, 60, 38, 24, 4); o.ret(8, 30, 18, 30, 20); o.ret(6, 26, 22, 5, 16); o.ret(13, 44, 7, 16, 12); });
    const chega = entre(t, 0, 16);
    const jv = gente(q, alguem('vizinha da frente', 48, true, 'florido'), { lado: -1, bracos: [[-60, -84], [-66, -88]], rosto: { vira: -3, expr: 'sorriso' } }, Math.round(vai(142, 124, chega)), 150);
    const [x, y] = jv.maos[1];
    objeto(q, x - 15, y - 9, 20, 10, (o) => { o.ret(0, 6, 20, 3, 6); o.ret(3, 9, 14, 1, 5); o.ret(2, 1, 16, 5, 16); for (let i = 2; i < 18; i += 4) o.ret(i, 1, 2, 5, 6); });
    for (let k = 0; k < 2; k++) { const v = (t + k * 8) % 16; q.px(x - 9 + k * 6, y - 11 - v, 6); }
    const jm = gente(q, mae, { lado: 1, tronco: 4, bracos: [[40, 80], [56, 92]], rosto: { vira: 3, olha: 1, expr: t > 20 ? 'sorriso' : 'vergonha' } }, 80, 150);
    const j = gente(q, eu, { lado: 1, bracos: [[20, 30], [100, 130]], rosto: { vira: 3, olha: -1, expr: 'riso' } }, 50, 153);
    toques.push(toque('', 128, 150, jv, 'Sobrou, menina. Lá em casa sempre sobra.'), toque(papel, 80, 150, jm, '(Nunca sobrou.)'), toque('eu', 50, 153, j, 'Papá!'));
    return toques;
  }
  if (t < 46) {
    parede(q, RODAPE, 'lisa', 20, 9); q.ret(0, 92, q.w, 24, 23); chao(q, RODAPE, 'ladrilho', 5, 4);
    objeto(q, 50, 58, 100, 15, (o) => { o.ret(0, 0, 100, 15, 26); escrever(o, 14, 5, 'CADASTRO DA FAMÍLIA', 6); });
    const ja = gente(q, alguem('assistente social paciente', 44, true, 'professor'), { lado: -1, bracos: [[-50, -80], [-50, -70 - balanco(t, 1) * 12]], rosto: { vira: -2, olha: 1, expr: 'sorriso' } }, 142, 144, false, 0);
    const jm = gente(q, mae, { lado: 1, bracos: [[30, 90], [60, 84]], rosto: { vira: 3, olha: 0, expr: 'serio', fala: t % 6 < 3 } }, 84, 150);
    objeto(q, 104, 122, 72, 28, (o) => { o.ret(0, 0, 72, 4, 10); o.ret(0, 3, 72, 25, 11); o.ret(0, 26, 72, 2, 12); }); objeto(q, 116, 115, 20, 8, (o) => { o.ret(0, 2, 20, 6, 6); for (const k of [3, 5]) o.ret(3, k, Math.min(13, t >> 1), 1, 26); });
    for (const [i, x] of [[0, 30], [1, 12]] as const) gente(q, alguem(`fila do cadastro ${i}`, 35 + i * 20, i === 0, 'camiseta'), { lado: 1, rosto: { vira: 3 } }, x, 146, false, 9);
    const j = gente(q, eu, { ...SENTA, rosto: { vira: 1, expr: 'sono' } }, 60, 155);
    toques.push(toque('', 142, 144, ja, 'Sem pressa. Quantos moram na casa?'), toque(papel, 84, 150, jm, 'Trouxe até a certidão do meu avô.'), toque('eu', 60, 155, j, 'Cabô?'));
    return toques;
  }
  cozinha(q, e, false); despensa(q, 112, 60, Math.min(8, Math.floor((t - 46) / 3)));
  const jm = gente(q, mae, { bracos: [[-44, 60], [44, -60]], rosto: { vira: 2, expr: 'riso' } }, 96, 150);
  const j = cadeirinha(58, true, { bracos: [[-140, -160], [140, 160]], rosto: { vira: 2, expr: 'riso' } });
  if (t > 74) coracao(q, 78, 92 - ((t >> 1) % 6));
  toques.push(toque(papel, 96, 150, jm, 'Leite! Feijão! E ninguém pediu por favor: é direito.'), toque('eu', 58, 152, j, 'TETÊ!'), { x: 112, y: 60, w: 48, h: 54, fala: 'Cheia, pela primeira vez no mês.' });
  return toques;
};

const blocos = (q: Quadro, x: number, y: number, n: number): void => { for (let i = 0; i < n; i++) objeto(q, x + (i % 2) * 2, y - 9 - i * 8, 10, 9, (o) => { const c = [16, 19, 27, 23][i % 4]!; o.ret(0, 0, 10, 9, c); o.ret(2, 2, 6, 5, 6); escrever(o, 4, 2, 'ABCD'[i % 4]!, c); }); };
/** Quem fica com você: a reunião na cozinha e as quatro casas que saem dela. */
export const crecheOuVo: Cenario = (q, e) => {
  const { t } = e;
  const toques: Toque[] = [];
  const eu: Aparencia = { ...e.eu, estado: 'saudavel' };
  const mae = e.quem('mae') ?? adulto(e).ap;
  const avo = e.quem('avo') ?? alguem('vo da reuniao', 64, true, 'florido');
  if (e.quando === 'antes') {
    if (/sala de jantar/.test(e.texto ?? '')) sala(q, e, 84); else cozinha(q, e);
    const gentes = [['mae', mae, 62], ['avo', avo, 138]] as [string, Aparencia, number][];
    const pai = e.quem('pai'); if (pai) gentes.splice(1, 0, ['pai', pai, 100]);
    const vez = Math.floor(t / 12) % gentes.length;
    gentes.forEach(([papel, a, x], i) => { const f = i === vez; const j = naCadeira(q, a, x, 142, { bracos: f ? [[-60, -110 - balanco(t, 1) * 14], [60, 110 + balanco(t, 1) * 14]] : [[-34, 70], [34, -70]], rosto: { vira: i < vez ? 3 : i > vez ? -3 : 0, expr: f ? 'foco' : 'serio', fala: f && t % 4 < 2 } }, 14); toques.push(toque(papel, x, 142, j, papel === 'mae' ? 'Alguém tem que ficar, gente.' : papel === 'avo' ? 'E eu sou o quê? Enfeite?' : 'E se eu pedir o turno da noite?')); });
    objeto(q, 40, 122, 120, 26, (o) => { o.ret(0, 0, 120, 4, 11); o.ret(0, 3, 120, 2, 12); o.ret(5, 5, 4, 21, 12); o.ret(111, 5, 4, 21, 12); }); for (const x of [72, 112]) objeto(q, x, 115, 8, 7, (o) => { o.ret(0, 0, 7, 7, 6); o.ret(1, 1, 5, 1, 13); });
    const j = gente(q, eu, { ...SENTA, bracos: [[-40, 110], [40, -110]], rosto: { vira: -2 - Math.round(Math.abs(Math.sin(t / 6)) * 2), olha: -1, expr: 'sorriso' } }, 163, 157);
    toques.push(toque('eu', 163, 157, j, '(Olha para quem fala, sem perder uma palavra.)'));
    return toques;
  }
  if (e.escolha === 0) {
    parede(q, RODAPE, 'lisa', 20, 19); chao(q, RODAPE, 'ladrilho', 27, 28); q.ret(0, 100, q.w, 16, 23);
    for (let i = 0; i < 6; i++) { q.elipse(30 + i * 28, 72, 9, 9, [16, 27, 24, 31, 18, 30][i]!); q.elipse(30 + i * 28, 72, 5, 5, 20); q.px(28 + i * 28, 71, 0); q.px(32 + i * 28, 71, 0); q.ret(28 + i * 28, 74, 5, 1, 15); }
    const turma = [alguem('creche um', 2, false, 'listrada'), alguem('creche dois', 2, true, 'macacaozinho')];
    const atchim = t % 36 > 24;
    const ja = gente(q, turma[0]!, { ...SENTA, bracos: [[-70, -84], [20, 40]], rosto: { vira: -3, olha: 1, expr: 'riso' } }, 128, 148);
    const jb = gente(q, turma[1]!, { ...SENTA, bracos: atchim ? [[-50, 150], [50, -150]] : [[-50, 40], [50, -40]], maosNoRosto: atchim, rosto: { expr: atchim ? 'dor' : 'sorriso' } }, 46, 152);
    const j = gente(q, eu, { ...SENTA, bracos: [[-20, 20], [70, 84]], rosto: { vira: 3, olha: 1, expr: 'sorriso' } }, 86, 148);
    blocos(q, 102, 150, 3); objeto(q, Math.round(vai(j.maos[1][0], ja.maos[0][0], (Math.sin(t / 8) + 1) / 2)) - 4, j.maos[1][1] - 5, 9, 8, (o) => { o.ret(0, 0, 9, 8, 31); o.ret(2, 2, 5, 4, 6); });
    if (atchim) { for (let i = 0; i < 8; i++) q.px(52 + i * 3, 122 + ((i * 7) % 11), 23); balao(q, 52, 84, 'ATCHIM', 21, 1); }
    toques.push(toque('eu', 86, 148, j, 'Um pa mim, um pa você.'), toque('', 128, 148, ja, 'Meu. Nosso. Meu.'), toque('', 46, 152, jb, 'Atchim!'));
    return toques;
  }
  if (e.escolha === 1) {
    sala(q, e, 44);
    sofa(q, 40, 146, 76, 30, 25, 31);
    if (EPOCAS.indexOf(e.ctx.era) < EPOCAS.indexOf('telas')) objeto(q, 138, 118, 36, 30, (o) => { o.ret(0, 20, 36, 10, 12); o.ret(3, 0, 30, 21, 11); o.ret(5, 2, 20, 16, 1); o.ret(6, 3, 18, 14, 28); o.elipse(12, 8, 3, 4, 9); o.elipse(18, 8, 3, 4, 10); if (t % 16 < 8) o.ret(14, 12, 3, 1, 16); o.ret(28, 4, 3, 3, 19); o.ret(28, 9, 3, 3, 4); });
    else objeto(q, 136, 112, 42, 36, (o) => { o.ret(0, 0, 42, 24, 1); o.ret(2, 2, 38, 19, 28); o.elipse(14, 11, 4, 5, 9); o.elipse(27, 11, 4, 5, 10); if (t % 16 < 8) o.ret(19, 17, 4, 1, 16); o.ret(17, 24, 8, 3, 1); o.ret(2, 27, 38, 9, 12); o.ret(2, 27, 38, 2, 11); });
    const jv = naCadeira(q, avo, 74, 150, { bracos: [[-36, 70], [50, 100]], rosto: { vira: 2, olha: 1, expr: 'riso' } }, 17);
    const j = noColo(q, eu, 90, 150, { quadril: 20, bracos: [[-30, 20], [70, 150]], rosto: { vira: 2, expr: t % 20 < 10 ? 'riso' : 'sorriso' } });
    objeto(q, j.maos[1][0] - 2, j.maos[1][1] - 6, 9, 7, (o) => { o.ret(0, 0, 9, 7, 19); o.ret(0, 0, 9, 2, 10); });
    objeto(q, 116, 138, 22, 14, (o) => { o.ret(0, 6, 22, 2, 6); o.ret(3, 0, 16, 6, 19); o.ret(3, 0, 16, 2, 10); o.ret(13, 0, 6, 6, 255); o.ret(10, 8, 3, 6, 12); });
    toques.push(toque('avo', 74, 150, jv, 'Já sabe contar até dois! É um gênio!'), { x: 78, y: 104, w: 28, h: 40, quem: 'eu', fala: 'Dois! Dois! Dois!' }, { x: 138, y: 118, w: 36, h: 30, fala: '“Rodolfo, essa criança é sua!”' });
    return toques;
  }
  if (e.escolha === 2) {
    sala(q, e);
    const jb = gente(q, alguem('baba em tempo integral', 42, true, 'polo'), { lado: -1, bracos: [[-44, -100], [-40, -94 - balanco(t, 1) * 8]], rosto: { vira: -2, olha: 1, expr: 'foco' } }, 142, 150);
    objeto(q, jb.maos[0][0] - 9, jb.maos[0][1] - 12, 15, 17, (o) => { o.ret(0, 0, 15, 17, 11); o.ret(1, 2, 13, 14, 6); o.ret(5, 0, 5, 2, 3); for (let i = 0; i < 4; i++) o.ret(3, 4 + i * 3, Math.min(9, Math.max(0, (t >> 1) - i * 5)), 1, 26); });
    const j = gente(q, eu, { ...SENTA, bracos: [[-40, 70], [76, 90]], rosto: { vira: 2, olha: 0, expr: 'riso' } }, 82, 152);
    blocos(q, 96, 154, Math.min(4, 1 + Math.floor((t % 60) / 12)));
    objeto(q, 30, 64, 32, 50, (o) => { o.ret(0, 0, 32, 50, 1); o.ret(2, 3, 28, 42, 28); o.ret(4, 5, 20, 11, 6); o.ret(8, 10, 12, 4, 27); o.ret(9, 8, 10, 2, 19); o.ret(4, 18, 20, 9, 6); escrever(o, 7, 20, 'ZZZ', 26); if (t % 30 > 12) { o.ret(14, 30, 14, 11, 24); o.ret(18, 33, 2, 2, 16); o.ret(21, 33, 2, 2, 16); o.ret(18, 34, 5, 2, 16); o.ret(19, 36, 3, 1, 16); o.px(20, 37, 16); } });
    toques.push(toque('', 142, 150, jb, '“Dez e quinze: riu. Dez e vinte: riu de novo.”'), toque('eu', 82, 152, j, 'Ó! Ó a torre!'), { x: 30, y: 64, w: 32, h: 50, quem: 'mae', fala: '“Comeu? Dormiu? Falou de mim?”' });
    return toques;
  }
  sala(q, e, 44);
  const jm = gente(q, mae, { ...SENTA, bracos: t % 8 < 4 ? [[-44, 96], [44, -96]] : [[-60, 60], [60, -60]], rosto: { vira: -3, olha: 1, expr: 'riso' } }, 122, 152);
  const passo = Math.sin(t / 5) * 6;
  const j = gente(q, eu, { bracos: [[-100 - passo * 2, -120], [100 + passo * 2, 120]], pernas: [[-18 + passo, 0], [18 + passo, 0]], rosto: { vira: 3, expr: 'riso' } }, Math.round(70 + passo), 152);
  objeto(q, 150, 104, 28, 40, (o) => { o.ret(0, 8, 28, 4, 11); o.ret(3, 12, 3, 28, 12); o.ret(22, 12, 3, 28, 12); o.ret(6, 2, 14, 7, 6); o.ret(8, 0, 14, 7, 20); o.ret(10, 2, 8, 1, 16); o.ret(10, 4, 6, 1, 3); });
  const fala = ['BOLA', 'LUA', 'GATO'][Math.floor(t / 20) % 3]!; if (t % 20 < 14) balao(q, 74, 84, fala, 26, 2);
  toques.push(toque('mae', 122, 152, jm, 'Repete! Repete que eu quero ouvir de novo!'), toque('eu', 70, 152, j, 'Bó-la!'), { x: 150, y: 100, w: 28, h: 20, fala: 'Duas contas. Uma renda.' });
  return toques;
};

/** As bolinhas no rosto, nos braços e em todo lugar que coça. */
const pintas = (q: Quadro, [x, y]: readonly [number, number], so = 8): void => { for (const [i, j] of ([[-7, 2], [6, 4], [-3, 8], [8, -1], [2, 9], [-9, 6], [4, 1], [-5, -2]] as const).slice(0, so)) { q.ret(x + i, y + j, 2, 2, 16); q.px(x + i, y + j, 17); } };
/** Catapora: coçar escondido ou aguentar de meia na mão. */
export const catapora: Cenario = (q, e) => {
  const { t } = e;
  const toques: Toque[] = [];
  const eu: Aparencia = { ...e.eu, estado: 'saudavel' };
  const { papel, ap: mae } = adulto(e);
  if (e.quando === 'antes') {
    quarto(q, e);
    const coca = balanco(t, 1) * 14;
    camaDeLado(q, 34, 142, 86, 27);
    const j = posar(q, eu, { quadril: 19, pernasNaFrente: true, pernas: [[50, 50], [60, 60]], bracos: [[-50 + coca, 130 + coca], [50 - coca, -120]], maosNoRosto: t % 24 < 12, rosto: { vira: 1, expr: t % 24 < 12 ? 'dor' : 'raiva' } }, 74, 142);
    pintas(q, j.cabeca); for (const [x, y] of j.maos) q.ret(x + 2, y + 4, 2, 2, 16);
    objeto(q, 82, 128, 36, 15, (o) => { o.ret(0, 0, 36, 15, 27); o.ret(0, 0, 36, 3, 6); for (let i = 5; i < 34; i += 8) o.ret(i, 4, 2, 10, 26); });
    const jm = gente(q, mae, { lado: -1, tronco: -6, bracos: [[-30, -40], [-50, -140]], rosto: { vira: -3, olha: 1, expr: 'serio' } }, 142, 150);
    toques.push({ x: 58, y: 90, w: 34, h: 50, quem: 'eu', fala: 'Coça! Coça! COÇA!' }, toque(papel, 142, 150, jm, 'NÃO COÇA. Eu estou vendo daqui.'));
    return toques;
  }
  if (e.escolha === 0) {
    if (t < 40) {
      quarto(q, e, true); camaDeLado(q, 34, 142, 100, -1);
      // a cabana de cobertor com a lanterna dentro
      for (let i = 0; i < 58; i++) { const w = Math.round(10 + i * 0.62); const y = 79 + i; q.ret(84 - w - 1, y, w * 2 + 3, 1, 0); q.ret(84 - w, y, w * 2 + 1, 1, (i >> 2) % 3 ? 26 : 27); if (i > 5) { const k = Math.round((i - 5) * 0.56); q.ret(84 - k - 5, y, k * 2 + 11, 1, i > 30 ? 20 : 19); } } q.ret(73, 78, 23, 1, 0);
      const j = posar(q, eu, { quadril: 17, pernasNaFrente: true, pernas: [[70, 30], [-70, -30]], bracos: [[-40, 165 + balanco(t, 1) * 12], [30, 80]], maosNoRosto: true, rosto: { vira: 2, expr: 'riso' } }, 84, 142);
      pintas(q, j.cabeca);
      q.linha(103, 132, 98, 118, 19); q.ret(101, 130, 7, 4, 4);
      toques.push({ x: 66, y: 90, w: 36, h: 50, quem: 'eu', fala: '(Ahhh. Só essa. E essa.)' }, { x: 130, y: 58, w: 38, h: 36, fala: 'Três da manhã.' });
      return toques;
    }
    // o espelho
    parede(q, RODAPE, 'azulejo', 28, 6); chao(q, RODAPE, 'ladrilho', 6, 5);
    objeto(q, 66, 58, 68, 62, (o) => { o.ret(0, 0, 68, 62, 11); o.ret(3, 3, 62, 56, 28); o.linha(6, 26, 20, 8, 6); o.linha(50, 56, 62, 40, 6); });
    const espelho = posar(q, eu, { quadril: 20, bracos: [[-20, 20], [40, 168]], maosNoRosto: true, rosto: { olha: -1, expr: t % 30 < 16 ? 'serio' : 'sorriso' } }, 100, 138);
    const [x, y] = espelho.cabeca; q.elipse(x - 4, y - 6, 2, 2, 17); q.px(x - 4, y - 6, 15);
    objeto(q, 60, 118, 80, 38, (o) => { o.ret(0, 0, 80, 7, 6); o.ret(0, 6, 80, 2, 4); o.ret(4, 8, 72, 30, 27); o.ret(39, 8, 2, 30, 26); o.ret(34, 20, 2, 5, 19); o.ret(44, 20, 2, 5, 19); });
    if (t % 16 < 8) { q.linha(x - 16, y - 16, x - 8, y - 9, 16); q.ret(x - 11, y - 9, 4, 1, 16); q.ret(x - 8, y - 12, 1, 4, 16); }
    toques.push({ x: 82, y: 70, w: 36, h: 48, quem: 'eu', fala: 'Redondinha. Parece um botão.' });
    return toques;
  }
  sala(q, e, 0);
  const gato = /gato/.test(e.resultado ?? '');
  // Na casa que nunca teve televisão, o programa é o gato da vizinha na janela.
  if (gato) objeto(q, 124, 60, 48, 50, (o) => { o.ret(0, 0, 48, 50, 12); o.ret(3, 3, 42, 42, 28); o.ret(23, 3, 2, 42, 12); const r = Math.round(balanco(t, 2) * 3); o.elipse(30, 36, 8, 9, 2); o.elipse(30, 24, 6, 5, 2); o.ret(25, 17, 3, 4, 2); o.ret(33, 17, 3, 4, 2); o.px(28, 24, 23); o.px(32, 24, 23); o.linha(38, 42, 42 + (r >> 1), 32 - r, 2); o.linha(39, 42, 43 + (r >> 1), 32 - r, 2); o.ret(0, 45, 48, 5, 11); });
  else objeto(q, 124, 104, 50, 46, (o) => { o.ret(0, 34, 50, 12, 12); o.ret(2, 0, 46, 34, 1); o.ret(4, 2, 42, 29, 24); const x = 6 + (t % 30); o.ret(4, 24, 42, 7, 23); o.elipse(x + 3, 19, 5, 5, 18); o.px(x + 5, 17, 0); o.elipse(x + 1, 13, 2, 3, 18); const x2 = 6 + ((t + 14) % 30); o.ret(x2, 20, 6, 4, 27); o.px(x2 + 4, 21, 0); });
  sofa(q, 40, 146, 76, 23, 21, 24);
  const treme = t % 24 < 14 ? balanco(t, 1) : 0;
  const j = posar(q, eu, { quadril: 18, pernasNaFrente: true, pernas: [[-20, 0], [20, 0]], bracos: [[-50, -150], [50, 150]], rosto: { vira: 3, expr: t % 24 < 14 ? 'foco' : 'sorriso' } }, 78 + treme, 150);
  pintas(q, j.cabeca, Math.max(2, 8 - Math.floor(t / 14)));
  for (const [x, y] of j.maos) objeto(q, x - 5, y - 9, 11, 16, (o) => { o.elipse(5, 5, 4, 5, 16); o.ret(1, 5, 9, 11, 16); o.ret(1, 7, 9, 2, 6); o.ret(1, 11, 9, 2, 6); o.ret(1, 14, 9, 2, 19); o.ret(3, 1, 5, 2, 19); });
  const jm = gente(q, mae, { lado: 1, bracos: [[10, 20], [30, 60]], rosto: { vira: 3, olha: 1, expr: 'sorriso' } }, 42, 153);
  toques.push(toque('eu', 78, 150, j, 'Eu. Não. Vou. Coçar.'), toque(papel, 42, 153, jm, 'Que orgulho. Eu teria coçado.'), gato ? { x: 124, y: 60, w: 48, h: 50, fala: 'Ele também está se coçando. Isso não ajuda.' } : { x: 124, y: 104, w: 50, h: 34, fala: 'O mesmo desenho, pela quarta vez.' });
  return toques;
};

/** O portão da pré-escola, com a família puxando para os dois lados. */
export const preEscola: Cenario = (q, e) => {
  const { t } = e;
  const toques: Toque[] = [];
  const eu: Aparencia = { ...e.eu, estado: 'saudavel' };
  const { papel, ap: mae } = adulto(e);
  const amigo = e.quem('amigo') ?? alguem('massinha ao lado', 4, false, 'listrada');
  if (e.quando === 'antes') {
    ceu(q, 96, t, false); casinha(q, 30, 110, 140, 20, 9, 16, false, 40, 'reto');
    for (let i = 0; i < 5; i++) { q.moldura(38 + i * 26, 78, 17, 15, 28, 26); q.ret(38 + i * 26, 93, 17, 2, [16, 19, 23, 27, 31][i]!); }
    objeto(q, 62, 58, 76, 13, (o) => { o.ret(0, 0, 76, 13, 27); escrever(o, 10, 4, 'PRÉ-ESCOLA', 6, 1); for (const [x, c] of [[4, 19], [56, 16], [66, 24]] as const) o.elipse(x + 1, 6, 2, 2, c); });
    q.ret(0, 108, q.w, 52, 4); q.ret(0, 108, q.w, 1, 1); for (let x = 0; x < 200; x += 24) q.ret(x, 130, 1, 30, 3);
    const avo = e.quem('avo') ?? alguem('tia que acha cedo', 58, true, 'florido');
    const p = balanco(t, 3) * 4;
    const jm = gente(q, mae, { lado: 1, tronco: 8, bracos: [[-44, -50], [100, 120]], rosto: { vira: 2, expr: 'sorriso' } }, 132 + p, 152);
    const ja = gente(q, avo, { lado: -1, tronco: -8, bracos: [[-100, -130], [44, 50]], rosto: { vira: -2, expr: 'serio' } }, 66 + p, 152);
    const j = gente(q, eu, { tronco: p, bracos: [[-64, -66], [64, 66]], rosto: { vira: p > 0 ? 3 : -3, expr: t % 30 < 15 ? 'susto' : 'serio' } }, 99 + p, 153);
    for (const d of [-6, 5]) { q.ret(98 + p + d, 136, 2, 10, 15); q.px(98 + p + d, 140, 19); }
    toques.push(toque(papel, 132, 152, jm, 'Vai ser bom! Tem massinha!'), toque('avo', 66, 152, ja, 'Desse tamanhinho? Ainda nem sabe assoar o nariz.'), toque('eu', 99, 153, j, 'Ai, meus braços.'));
    return toques;
  }
  if (e.escolha === 0) {
    parede(q, RODAPE, 'lisa', 20, 9); q.ret(0, 96, q.w, 20, 27); chao(q, RODAPE, 'ladrilho', 24, 23);
    for (let i = 0; i < 7; i++) objeto(q, 26 + i * 22, 60 + (i % 2) * 5, 16, 14, (o) => { o.ret(0, 0, 16, 14, 6); o.elipse(8, 8, 4, 4, [16, 19, 23, 27, 31, 30, 18][i]!); o.linha(2, 12, 13, 12, 23); });
    const pr = gente(q, alguem('professora de trinta', 34, true, 'professor'), { bracos: [[-44, 50], [120, 150 + balanco(t, 2) * 14]], rosto: { vira: -2, olha: 1, expr: 'riso' } }, 158, 142, false, 9);
    const am = balanco(t, 1) * 10;
    const j = naCadeira(q, eu, 74, 148, { bracos: [[-40, 60 + am], [44, -60 - am]], rosto: { vira: 2, olha: 1, expr: 'riso' } }, 12);
    const ja = naCadeira(q, amigo, 120, 148, { bracos: [[-44, 60 - am], [40, -60 + am]], rosto: { vira: -2, olha: 1, expr: 'riso' } }, 12);
    objeto(q, 48, 132, 98, 22, (o) => { o.ret(0, 0, 98, 5, 19); o.ret(0, 4, 98, 2, 18); o.ret(6, 6, 4, 16, 16); o.ret(88, 6, 4, 16, 16); });
    // a massinha vira um bicho, com calma
    const n = Math.min(4, 1 + Math.floor(t / 10)); q.elipse(97, 129, 8, 4, 0); q.elipse(97, 129, 7, 3, 24); if (n > 1) { q.elipse(105, 123, 5, 4, 0); q.elipse(105, 123, 4, 3, 24); } if (n > 2) { q.px(106, 122, 0); q.ret(108, 124, 3, 1, 16); } if (n > 3) for (const x of [92, 96, 100]) q.ret(x, 123, 2, 3, 16);
    for (const [x, c] of [[64, 16], [128, 27], [136, 31]] as const) { q.elipse(x, 130, 4, 3, 0); q.elipse(x, 130, 3, 2, c); }
    toques.push(toque('eu', 74, 148, j, n > 3 ? 'É um jacaré. De verdade.' : 'Faz a perna!'), toque('amigo', 120, 148, ja, 'Falta o dente!'), toque('', 158, 142, pr, 'Enzo, desce. Ana, divide. Téo, isso não se come.'));
    return toques;
  }
  if (e.escolha === 1) {
    ceu(q, 90, t, false); objeto(q, 24, 62, 152, 34, (o) => { o.ret(0, 0, 152, 34, 6); for (let i = 0; i < 8; i++) { o.ret(3 + i * 19, 4, 15, 26, 28); o.linha(5 + i * 19, 20, 13 + i * 19, 8, 6); } }); objeto(q, 58, 64, 84, 11, (o) => { o.ret(0, 0, 84, 11, 26); escrever(o, 6, 3, 'LITTLE STARS SCHOOL', 6); });
    q.ret(0, 96, q.w, 64, 23); for (let i = 0; i < 40; i++) q.ret((i * 53) % 200, 98 + ((i * 29) % 60), 1, 2, 22);
    for (const y of [124, 142]) { q.ret(92, y, 84, 9, 13); q.ret(92, y, 84, 2, 12); for (let i = 0; i < 7; i++) { const x = 98 + i * 12; q.ret(x, y - 5, 1, 6, 22); q.elipse(x - 1, y - 6, 2, 2, 24); q.elipse(x + 2, y - 5, 2, 2, 23); if (i % 2) q.elipse(x, y - 2, 2, 2, 16); } }
    const uni = (a: Aparencia): Aparencia => ({ ...a, roupa: alguem('farda', a.idade, a.mulher, 'polo').roupa, tinta: [26, 25] });
    const j = gente(q, uni(eu), { lado: 1, tronco: 6, bracos: [[30, 60], [70, 84]], rosto: { vira: 2, olha: 1, expr: 'riso' } }, 74, 152);
    const [x, y] = j.maos[1]; objeto(q, x - 1, y - 7, 15, 12, (o) => { o.ret(0, 3, 9, 9, 29); o.linha(9, 8, 14, 3, 29); o.ret(12, 1, 3, 3, 28); o.ret(2, 0, 5, 2, 21); }); for (let k = 0; k < 6; k++) { const v = (t + k * 2) % 9; q.px(x + 14 + v, y - 3 + ((v * v) >> 2), 28); }
    const ja = gente(q, uni(alguem('little star', 4, true, 'polo')), { bracos: [[-40, 60], [40, -60]], rosto: { vira: 1, expr: 'sorriso' } }, 44, 148, false, 9);
    for (const p of j.pes) { q.linha(Math.round(p[0]), Math.round(p[1]), Math.round(p[0]) + 5, Math.round(p[1]) + 3, 6); q.px(Math.round(p[0]) + 6, Math.round(p[1]) + 2, 6); }
    if (t % 30 < 20) balao(q, 78, 84, 'PLEASE!', 26, 2);
    toques.push(toque('eu', 74, 152, j, 'Water, please! Ei, meu cadarço.'), toque('', 44, 148, ja, 'Circle time!'), { x: 92, y: 116, w: 84, h: 34, fala: 'Alface orgânica. Ninguém da turma come.' });
    return toques;
  }
  // mais um ano de quintal e colo
  ceu(q, 96, t, false); q.ret(0, 84, q.w, 30, 9); for (let y = 86; y < 114; y += 7) for (let x = (y % 2) * 6; x < 200; x += 13) q.ret(x, y, 11, 5, 10); q.ret(0, 112, q.w, 48, 23); for (let i = 0; i < 50; i++) q.ret((i * 47) % 200, 116 + ((i * 31) % 42), 1, 2, 22);
  arvore(q, 44, 124, t, 'copa');
  const b = Math.sin(t / 6) * 14;
  const bx = Math.round(112 + b); q.linha(106, 40, bx - 9, 134, 6); q.linha(120, 40, bx + 9, 134, 6); q.ret(40, 40, 140, 5, 12);
  const j = posar(q, eu, { quadril: 16, tronco: b * 0.6, pernasNaFrente: true, pernas: [[-20 + b, 20 + b], [20 + b, 20 + b]], bracos: [[-30, -170], [30, 170]], rosto: { expr: 'riso', vira: b > 0 ? 2 : -2 } }, bx, 152 - Math.round(Math.abs(b) / 4));
  q.ret(bx - 11, 136 - Math.round(Math.abs(b) / 4), 23, 3, 12);
  const jm = gente(q, mae, { lado: 1, bracos: [[50, 70], [70 + b, 84]], rosto: { vira: 3, olha: 1, expr: 'riso' } }, 78, 150);
  toques.push(toque('eu', bx, 152, j, 'MAIS ALTO!'), toque(papel, 78, 150, jm, 'A escola espera. Segura firme!'));
  return toques;
};

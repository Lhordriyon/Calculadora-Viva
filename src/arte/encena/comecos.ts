import { escrever } from '../letras.ts';
import { chao, objeto, parede } from '../moveis.ts';
import { posar, type Pose } from '../corpo.ts';
import { RODAPE } from '../base.ts';
import type { Quadro } from '../quadro.ts';
import type { Aparencia } from '../gente.ts';
import { balao, carteira, cozinha, escolar, naCadeira, patio, pracinha, relogioDeParede, salaDeAula } from './lugares.ts';
import { adulto, alguem, balanco, coracao, entre, gente, grito, sala, toque, vai, type Cenario, type Toque } from './pecas.ts';

const SENTA: Pose = { pernasNaFrente: true, quadril: 5, pernas: [[-66, 32], [66, -32]] };

/** O cadeirão do bebê, com a bandeja na frente. */
function cadeirao(q: Quadro, x: number, y: number, bebe: () => void, prato = true): void {
  objeto(q, x - 15, y - 44, 30, 44, (o) => { o.ret(4, 0, 22, 24, 31); o.ret(6, 2, 18, 18, 17); o.ret(3, 24, 3, 20, 12); o.ret(24, 24, 3, 20, 12); o.ret(4, 36, 22, 2, 12); });
  bebe();
  objeto(q, x - 18, y - 23, 36, 7, (o) => { o.ret(0, 0, 36, 7, 6); o.ret(0, 5, 36, 2, 5); });
  if (prato) objeto(q, x - 6, y - 27, 13, 6, (o) => { o.ret(0, 2, 13, 4, 27); o.ret(1, 0, 11, 3, 20); });
}
const confete = (q: Quadro, t: number): void => { for (let i = 0; i < 26; i++) { const y = 60 + ((t * 3 + i * 17) % 96); q.ret(24 + ((i * 37) % 152) + Math.round(Math.sin((t + i) / 3) * 3), y, 2, 2, [16, 19, 23, 27, 31][i % 5]!); } };

/** A primeira palavra: o cadeirão no meio, e o bolão da família em volta. */
export const primeiraPalavra: Cenario = (q, e) => {
  const { t } = e;
  const toques: Toque[] = [];
  const bebe: Aparencia = { ...e.eu, estado: 'saudavel' };
  sala(q, e, 84);
  const familia = [['mae', 'MAMÃE', e.quem('avo') ? 64 : 48], ['pai', 'PAPAI', 150], ['avo', 'VÓ', 34]] as const;
  const ali = familia.flatMap(([papel, palavra, x]) => { const a = e.quem(papel); return a ? [{ papel, palavra, x, a }] : []; });
  if (ali.length < 2) ali.push({ papel: '' as 'mae', palavra: 'ÁGUA' as 'VÓ', x: 150, a: alguem('vizinha do bolao', 44, true, 'florido') });
  const venceu = e.quando === 'depois' ? (['MAMÃE', 'PAPAI', 'VÓ'] as const)[e.escolha] : undefined;
  const falou = e.quando === 'depois' && t > 7;
  if (e.quando === 'depois' && e.escolha === 3 && t > 26) {
    // o "não" que pegou gosto: para o mingau, para o banho, para a câmera
    const qual = Math.floor((t - 26) / 18) % 3;
    const { ap: quem, papel } = adulto(e);
    const nega = balanco(t, 1) * 4;
    if (qual === 1) {
      objeto(q, 72, 124, 52, 24, (o) => { o.ret(0, 4, 52, 20, 27); o.ret(0, 4, 52, 3, 28); o.ret(4, 20, 44, 4, 26); });
      posar(q, bebe, { quadril: 9, tronco: nega, bracos: [[-120, -150], [120, 150]], rosto: { vira: nega, expr: 'raiva' } }, 98, 146);
      objeto(q, 72, 132, 52, 16, (o) => { o.ret(0, 0, 52, 16, 27); o.ret(4, 12, 44, 4, 26); });
      for (let i = 0; i < 9; i++) q.elipse(77 + i * 5, 131 - (i % 3), 3, 3, i % 2 ? 6 : 28);
    } else {
      cadeirao(q, 98, 150, () => posar(q, bebe, { quadril: 20, bracos: [[-70, -80], [70, 80]], rosto: { vira: nega, expr: 'raiva' } }, 98, 150), qual === 0);
    }
    const j = gente(q, quem, { lado: -1, bracos: [[-50, -84], [-60, -92]], rosto: { vira: -3, olha: 1, expr: t % 18 < 9 ? 'susto' : 'serio' } }, 146, 148);
    if (qual === 0) { q.linha(j.maos[1][0], j.maos[1][1], j.maos[1][0] - 12, j.maos[1][1] + 1, 4); q.ret(j.maos[1][0] - 17, j.maos[1][1] - 1, 6, 4, 20); }
    if (qual === 2) { objeto(q, j.maos[1][0] - 8, j.maos[1][1] - 10, 9, 14, (o) => { o.ret(0, 0, 9, 14, 1); o.ret(1, 1, 7, 11, 28); }); if (t % 9 < 2) q.elipse(j.maos[1][0] - 9, j.maos[1][1] - 7, 3, 3, 6); }
    balao(q, 86, 70, 'NÃO!', 16);
    toques.push({ x: 74, y: 96, w: 48, h: 54, quem: 'eu', fala: 'Não! Não. Não?' }, toque(papel, 146, 148, j, ['É de banana…', 'É só água…', 'Só uma foto…'][qual]!));
    return toques;
  }
  for (const f of ali) {
    const ganhou = falou && venceu === f.palavra;
    const perdeu = falou && !ganhou;
    const pulo = ganhou ? Math.abs(balanco(t, 1)) * 5 : 0;
    const dir = f.x < 98 ? 1 : -1;
    const j = gente(q, f.a, ganhou ? { bracos: [[-150, -170], [150, 170]], pernas: [[-14, 10], [14, -10]], rosto: { vira: dir * 2, expr: 'riso' } } : perdeu ? { bracos: [[-4, 0], [4, 0]], rosto: { vira: dir * 2, olha: 1, expr: e.escolha === 3 ? 'susto' : 'serio' } } : { tronco: dir * 8, bracos: [[-20, 40], [20, -40]], rosto: { vira: dir * 3, olha: 1, expr: (t >> 3) % 3 === 0 ? 'riso' : 'sorriso', pisca: (t + f.x) % 25 === 0 } }, f.x + (f.papel === 'avo' ? 0 : 0), (f.papel === 'avo' ? 155 : 146) - pulo, false);
    // o papel do bolão, com a aposta de cada um
    if (!ganhou) objeto(q, f.x - 11, j.maos[1][1] - 1, 23, 9, (o) => { o.ret(0, 0, 23, 9, perdeu ? 5 : 20); escrever(o, 12 - f.palavra.length * 2, 2, f.palavra, perdeu ? 3 : 15); });
    else coracao(q, f.x + 14, j.cabeca[1] - 10 - ((t >> 1) % 5));
    toques.push(toque(f.papel, f.x, 148, j, ganhou ? 'FALOU! Falou! Todo mundo ouviu!' : perdeu ? 'Eu ouvi outra coisa.' : `Fala “${f.palavra === 'VÓ' ? 'vó' : f.palavra === 'MAMÃE' ? 'mamãe' : f.palavra === 'PAPAI' ? 'papai' : 'água'}”. Fala.`));
  }
  const abre = e.quando === 'antes' ? t % 12 < 6 : falou;
  cadeirao(q, 98, 152, () => posar(q, bebe, { quadril: 20, bracos: falou ? [[-130, -150], [130, 150]] : [[-60, -30 - balanco(t, 2) * 30], [60, 30 + balanco(t, 2) * 30]], rosto: { vira: falou && e.escolha < 3 ? (['MAMÃE', 'VÓ'].includes(venceu ?? '') ? -3 : 3) : balanco(t, 9) * 2, expr: abre ? (e.escolha === 3 && falou ? 'raiva' : falou ? 'riso' : 'susto') : 'serio' } }, 98, 152));
  if (falou) { balao(q, 98, 72, venceu ? `${venceu}!` : 'NÃO!', venceu ? 26 : 16); if (venceu) confete(q, t); }
  else if (t % 12 < 6) balao(q, 98, 78, e.quando === 'antes' ? ['MMM', 'PA', 'GU'][Math.floor(t / 12) % 3]! : '...', 3, 1);
  toques.push({ x: 80, y: 100, w: 36, h: 50, quem: 'eu', fala: falou ? (venceu ? 'Hã? O que foi que eu disse?' : 'Não!') : 'Mmm… mmmm…' });
  return toques;
};

/** O café no ar: a toalha puxada, a garrafa, o pires, tudo em câmera lenta. */
export const acidenteEmCasa: Cenario = (q, e) => {
  const { t } = e;
  const toques: Toque[] = [];
  const eu: Aparencia = { ...e.eu, estado: 'saudavel' };
  const { papel, ap: mae } = adulto(e);
  const curativo = ([x, y]: readonly [number, number]): void => { objeto(q, x - 4, y - 5, 8, 6, (o) => { o.ret(0, 0, 8, 6, 6); o.ret(0, 2, 8, 1, 5); o.px(6, 1, 16); }); };
  if (e.quando === 'antes') {
    cozinha(q, e, false);
    const puxa = Math.min(1, (t % 48) / 12);
    const voo = t % 48 < 36 ? puxa : 1;
    const jm = gente(q, mae, { lado: -1, tronco: -12, bracos: [[-70, -100], [-84, -110]], pernas: [[-24, 10], [20, 0]], rosto: { vira: -3, expr: 'susto' } }, 158, 148);
    // a mesa e a toalha que escorrega
    objeto(q, 74, 124, 66, 28, (o) => { o.ret(0, 0, 66, 4, 11); o.ret(0, 3, 66, 2, 12); o.ret(4, 5, 4, 23, 12); o.ret(58, 5, 4, 23, 12); });
    const des = Math.round(voo * 20);
    for (let x = 74 - des; x < 138 - des; x++) { const fora = x < 74; const y = fora ? 124 + (74 - x) * 0.9 : 122; for (let j = 0; j < (fora ? 5 : 3); j++) q.px(x, Math.round(y) + j, (Math.floor((x + des) / 4) + (j >> 1)) % 2 ? 16 : 6); }
    const j = gente(q, eu, { lado: 1, tronco: -14, bracos: [[70, 96], [76, 100]], pernas: [[20, 10], [-16, -6]], rosto: { vira: 3, olha: -1, expr: voo > 0.6 ? 'susto' : 'riso' } }, 46, 152);
    // as coisas, paradas no ar
    const o1 = Math.round(voo * 14);
    objeto(q, 78 - o1, 98 - o1 + Math.round(voo * voo * 12), 12, 20, (o) => { o.ret(2, 4, 8, 16, 16); o.ret(3, 0, 6, 4, 1); o.ret(10, 7, 2, 8, 1); o.ret(3, 6, 2, 10, 17); });
    if (voo > 0.4) for (let k = 0; k < 9; k++) q.elipse(76 - o1 - k * 2, 100 - o1 + ((k * k) >> 2) + Math.round(voo * 6), k % 3 ? 1 : 2, 1, 13);
    objeto(q, 98 - o1, 112 - Math.round(voo * 16), 10, 7, (o) => { o.ret(0, 0, 8, 7, 6); o.ret(8, 2, 2, 3, 5); o.ret(1, 1, 6, 1, 13); });
    objeto(q, 114 - o1, 116 - Math.round(voo * 22), 13, 5, (o) => { o.ret(0, 1, 13, 3, 5); o.ret(3, 0, 7, 3, 18); });
    if (voo > 0.6) grito(q, jm.cabeca[0] - 8, jm.cabeca[1], t);
    toques.push(toque('eu', 46, 152, j, 'Ó! Voou!'), toque(papel, 158, 148, jm, 'NÃÃÃÃO!'), { x: 70, y: 86, w: 40, h: 34, fala: 'Café. Quente. Chegando.' });
    return toques;
  }
  if (e.escolha === 0) {
    // seis horas de banco azul
    parede(q, RODAPE, 'lisa', 6, 5); q.ret(0, 84, q.w, 32, 24); q.ret(0, 83, q.w, 1, 22); chao(q, RODAPE, 'ladrilho', 5, 4);
    relogioDeParede(q, 100, 72, t < 50 ? t * 9 : 450 + (t >> 3));
    objeto(q, 34, 64, 40, 14, (o) => { o.ret(0, 0, 40, 14, 1); escrever(o, 4, 5, `SENHA ${Math.min(99, 40 + (t >> 3))}`, 16); });
    objeto(q, 130, 60, 30, 20, (o) => { o.ret(0, 0, 30, 20, 6); o.ret(13, 3, 4, 14, 16); o.ret(8, 8, 14, 4, 16); });
    for (const x of [30, 62, 94, 126]) objeto(q, x, 116, 28, 26, (o) => { o.ret(1, 0, 26, 12, 26); o.ret(0, 12, 28, 5, 27); o.ret(3, 17, 2, 9, 3); o.ret(23, 17, 2, 9, 3); });
    naCadeira(q, alguem('espera um', 70, false, 'gasta'), 44, 148, { tomba: 3, rosto: { pisca: true, vira: -2 } });
    const chega = t > 50;
    const jm = naCadeira(q, mae, 76, 148, { bracos: [[-20, 50], [44, 100]], rosto: { vira: 2, olha: 1, pisca: !chega && t % 30 < 12, expr: chega ? 'sorriso' : 'serio' } });
    const j = naCadeira(q, eu, 106, 148, { pernas: [[-20 + balanco(t, 2) * 9, 0], [20 - balanco(t, 2) * 9, 0]], bracos: [[-20, 10], [40, -80]], rosto: { vira: chega ? 3 : -2, olha: chega ? 0 : 1, expr: chega ? 'sorriso' : t < 20 ? 'choro' : 'sono' } }, 14);
    curativo(j.maos[1]);
    if (chega) {
      const x = Math.round(vai(186, 144, entre(t, 50, 64)));
      const jn = gente(q, alguem('enfermeiro gentil', 33, false, 'jaleco'), { lado: -1, tronco: -10, bracos: [[-40, -60], [-60, -84]], rosto: { vira: -3, olha: 1, expr: 'sorriso' } }, x, 149);
      objeto(q, jn.maos[1][0] - 5, jn.maos[1][1] - 3, 9, 5, (o) => { o.ret(0, 0, 7, 5, 6); o.ret(7, 1, 2, 3, 16); o.ret(1, 2, 4, 1, 27); });
      toques.push(toque('', x, 149, jn, 'Campeão da noite. Vai arder menos que o café.'.replace('Campeão', eu.mulher ? 'Campeã' : 'Campeão')));
    }
    toques.push(toque(papel, 76, 148, jm, chega ? 'É a gente! É a gente!' : 'Falta pouco. Faltava pouco faz três horas.'), toque('eu', 106, 148, j, 'Cabô o dodói?'), { x: 34, y: 64, w: 40, h: 14, fala: 'A sua senha é a 47.' });
    return toques;
  }
  if (e.escolha === 1) {
    parede(q, RODAPE, 'lisa', 28, 27); chao(q, RODAPE, 'tabua', 9, 10); q.ret(0, 112, q.w, 4, 6);
    for (const [x, y, c] of [[38, 66, 20], [92, 62, 6], [150, 70, 20]] as const) { q.elipse(x, y, 9, 4, c); q.elipse(x + 4, y - 3, 5, 4, c); }
    objeto(q, 156, 84, 20, 40, (o) => { o.ret(0, 0, 20, 40, 6); for (let j = 4; j < 40; j += 9) { o.ret(1, j + 6, 18, 2, 5); o.ret(3, j, 4, 6, [16, 19, 23, 27][(j / 9) | 0]!); o.elipse(13, j + 3, 3, 3, [31, 27, 18, 23][(j / 9) | 0]!); } });
    objeto(q, 64, 124, 60, 26, (o) => { o.ret(0, 0, 60, 8, 29); o.ret(0, 6, 60, 3, 21); o.ret(2, 9, 56, 17, 6); o.ret(20, 9, 1, 17, 5); o.ret(40, 9, 1, 17, 5); });
    const jm = gente(q, mae, { lado: 1, bracos: [[30, 60], [50, 80]], rosto: { vira: 3, olha: 1, expr: 'sorriso' } }, 48, 148);
    const j = naCadeira(q, eu, 94, 140, { bracos: [[-30, 20], [70, 84]], rosto: { vira: 2, expr: t > 20 ? 'riso' : 'susto' } }, 15);
    curativo(j.maos[1]);
    const jd = gente(q, alguem('pediatra do plano', 46, true, 'jaleco'), { lado: -1, tronco: -8, bracos: [[-50, -74], [-62, -88]], rosto: { vira: -3, olha: 1, expr: 'sorriso' } }, 138, 149);
    if (t > 20) { const b = Math.round(Math.sin(t / 5) * 2); q.linha(j.maos[0][0], j.maos[0][1], j.maos[0][0] - 2 + b, 92, 1); q.elipse(j.maos[0][0] - 2 + b, 84, 7, 8, 0); q.elipse(j.maos[0][0] - 2 + b, 84, 6, 7, 16); q.ret(j.maos[0][0] - 5 + b, 79, 2, 3, 17); }
    toques.push(toque(papel, 48, 148, jm, 'Vinte minutos. E tem café. Não, obrigada, café não.'), toque('eu', 94, 140, j, 'Balão!'), toque('', 138, 149, jd, 'Essa pomada vem de longe. O preço também.'));
    return toques;
  }
  // a água da torneira e a vizinha que não aceitou nem o bolo
  cozinha(q, e, false);
    objeto(q, 100, 142, 26, 12, (o) => { o.ret(0, 0, 26, 4, 11); o.ret(2, 4, 3, 8, 12); o.ret(21, 4, 3, 8, 12); });
  const j = gente(q, eu, { lado: 1, bracos: [[30, 40], [92, 96]], rosto: { vira: 3, olha: 1, expr: t < 30 ? 'choro' : 'sorriso' } }, 112, 142, false, 0);
  for (let k = 93; k < j.maos[1][1]; k++) q.ret(127, k, 2, 1, (k + t) % 4 ? 28 : 6);
  for (let k = 0; k < 5; k++) { const v = (t + k * 3) % 7; q.px(125 + k * 2, j.maos[1][1] + 1 + v, 28); }
  const jv = gente(q, alguem('vizinha enfermeira', 52, true, 'florido'), { lado: -1, tronco: -6, bracos: [[-60, -80], [-70, -92]], rosto: { vira: -3, olha: 1, expr: 'serio' } }, 150, 150);
  const jm = gente(q, mae, { lado: 1, bracos: [[30, 84], [40, 92]], rosto: { vira: 3, expr: t < 40 ? 'susto' : 'sorriso' } }, 62, 150);
  if (t >= 40) objeto(q, jm.maos[1][0] - 2, jm.maos[1][1] - 9, 18, 10, (o) => { o.ret(0, 8, 18, 2, 6); o.ret(3, 1, 12, 7, 18); o.ret(3, 1, 12, 2, 13); });
  else objeto(q, jm.maos[1][0], jm.maos[1][1] - 3, 12, 5, (o) => { o.ret(0, 0, 10, 5, 6); o.ret(2, 1, 6, 2, 16); o.ret(10, 1, 2, 3, 27); });
  toques.push(toque('eu', 112, 142, j, t < 30 ? 'AAAAI!' : 'Tá geladinho.'), toque('', 150, 150, jv, t < 40 ? 'Guarda essa pasta de dente AGORA.' : 'Bolo nada. Volto amanhã para trocar.'), toque(papel, 62, 150, jm, t < 40 ? 'Mas a minha vó usava…' : 'Leva pelo menos um pedaço!'));
  return toques;
};

function balde(q: Quadro, x: number, y: number, alca = true): void {
  objeto(q, x - 6, y - 10, 13, 11, (o) => { o.ret(0, 0, 13, 3, 17); o.ret(1, 3, 11, 7, 16); o.ret(2, 10, 9, 1, 15); o.ret(3, 4, 2, 5, 17); o.ret(6, 5, 3, 3, 19); });
  if (alca) { q.linha(x - 6, y - 10, x - 3, y - 15, 6); q.linha(x - 3, y - 15, x + 3, y - 15, 6); q.linha(x + 3, y - 15, x + 6, y - 10, 6); }
}
/** O balde de areia: o castelo a quatro mãos, ou a alça arrebentada. */
export const baldeDaPracinha: Cenario = (q, e) => {
  const { t } = e;
  const toques: Toque[] = [];
  const eu: Aparencia = { ...e.eu, estado: 'saudavel' };
  const amigo = e.quem('amigo') ?? alguem('do balde', 3, false, 'listrada');
  pracinha(q, t, true, e.ctx.nivel);
  if (e.quando === 'antes') {
    const p = balanco(t, 2);
    const ja = gente(q, amigo, { lado: 1, pernas: [[16 * p, 0], [-16 * p, 0]], bracos: [[10, 20], [40, 60]], rosto: { vira: -2, olha: 0, expr: 'sorriso' } }, 132, 146);
    balde(q, ja.maos[1][0] + 2, ja.maos[1][1] + 12);
    const j = gente(q, eu, { ...SENTA, bracos: [[-30, 20], [84, 92]], rosto: { vira: 3, expr: t % 24 < 14 ? 'susto' : 'raiva' } }, 74, 148);
    q.elipse(j.maos[1][0] + 10, 149, 7, 3, 9); q.ret(j.maos[1][0] + 5, 148, 11, 1, 8);
    toques.push(toque('eu', 74, 148, j, 'Meu!'), toque('amigo', 132, 146, ja, 'Baldi.'));
    return toques;
  }
  if (e.escolha === 0) {
    const n = Math.min(4, 1 + Math.floor(t / 10));
    const torre = (x: number, y: number, h: number): void => { objeto(q, x - 7, y - h, 15, h, (o) => { o.ret(0, 3, 15, h - 3, 9); o.ret(12, 3, 3, h - 3, 10); for (const i of [0, 6, 12]) o.ret(i, 0, 3, 4, 9); o.ret(6, h - 6, 3, 6, 12); }); };
    if (n > 0) torre(100, 148, 18); if (n > 1) torre(84, 150, 14); if (n > 2) torre(116, 150, 14);
    if (n > 3) { torre(100, 133, 14); q.linha(100, 119, 100, 108, 12); const b = (t >> 1) % 2; q.ret(101, 108 + b, 8, 5, 16); q.ret(101, 110 + b, 8, 1, 19); }
    const a = balanco(t, 2) * 16;
    const j = gente(q, eu, { ...SENTA, bracos: [[-20, 30], [76 + a, 96]], rosto: { vira: 3, olha: n > 3 ? -1 : 1, expr: n > 3 ? 'riso' : 'foco' } }, 58, 151);
    const ja = gente(q, amigo, { ...SENTA, bracos: [[-76 + a, -96], [20, -30]], rosto: { vira: -3, olha: n > 3 ? -1 : 1, expr: n > 3 ? 'riso' : 'foco' } }, 142, 151);
    if (n < 4) balde(q, 100, 134 - Math.abs(a) / 2 - 8); else coracao(q, 100, 92 - ((t >> 1) % 6));
    toques.push(toque('eu', 58, 151, j, n > 3 ? 'Ca-te-lo!' : 'Mais areia!'), toque('amigo', 142, 151, ja, 'Eu moro em cima. Você, embaixo.'), { x: 76, y: 116, w: 48, h: 34, fala: 'Dura até a primeira chuva.' });
    return toques;
  }
  if (t < 24) {
    const f = balanco(t, 1) * 5;
    const j = gente(q, eu, { lado: 1, tronco: -20, pernas: [[30, 10], [-10, -4]], bracos: [[84, 92], [80, 90]], rosto: { vira: 3, expr: 'raiva' } }, 78 + f, 150);
    const ja = gente(q, amigo, { lado: -1, tronco: 20, pernas: [[-30, -10], [10, 4]], bracos: [[-84, -92], [-80, -90]], rosto: { vira: -3, expr: 'raiva' } }, 124 + f, 150);
    balde(q, 101 + f, 136);
    for (const d of [-12, 12]) q.ret(101 + f + d, 112 - (t % 3), 2, 4, 16);
    toques.push(toque('eu', 78, 150, j, 'MEU!'), toque('amigo', 124, 150, ja, 'MEEEEU!'));
    return toques;
  }
  // arrebentou: dois sentados no chão, e as mães do outro lado da pracinha
  const cai = Math.min(1, (t - 24) / 5);
  const { papel, ap: mae } = adulto(e);
  const jm = gente(q, mae, { bracos: [[-38, 52], [38, -52]], rosto: { vira: 4, expr: 'serio', pisca: t % 31 === 0 } }, 42, 128);
  const jo = gente(q, alguem('a outra mae da pracinha', 31, true, 'polo'), { bracos: [[-38, 52], [38, -52]], rosto: { vira: -4, expr: 'serio', pisca: t % 27 === 0 } }, 160, 128);
  if (t % 10 < 6) for (let x = 62; x < 144; x += 7) q.ret(x, jm.cabeca[1], 3, 1, 16);
  const chora = (a: Aparencia, x: number, v: number): ReturnType<typeof posar> => { const j = gente(q, a, { ...SENTA, bracos: [[-120 - balanco(t, 1) * 12, -150], [120 + balanco(t, 1) * 12, 150]], rosto: { vira: v, expr: 'choro' } }, x, 152); for (const d of [-9, 9]) for (let k = 0; k < 3; k++) { const u = (t + k * 3) % 9; q.px(j.cabeca[0] + d + Math.sign(d) * u, j.cabeca[1] + ((u * u) >> 3), 28); } return j; };
  const j = chora(eu, 72 - Math.round(cai * 4), 1); const ja = chora(amigo, 130 + Math.round(cai * 4), -1);
  balde(q, 100, 152, false); q.linha(86, 146, 92, 142, 6); q.linha(92, 142, 97, 145, 6);
  toques.push(toque('eu', 68, 152, j, 'BUÁÁÁ!'), toque('amigo', 134, 152, ja, 'BUÁÁÁ!'), toque(papel, 42, 128, jm, '(Sorri só com a boca.)'), toque('', 160, 128, jo, '“Criança, né?”'));
  return toques;
};

const biscoito = (q: Quadro, x: number, y: number, metade = false): void => { q.elipse(x, y, 5, 5, 0); q.elipse(x, y, 4, 4, 13); q.elipse(x, y, 3, 3, metade ? 6 : 12); if (metade) { q.px(x - 1, y - 1, 5); q.px(x + 1, y + 1, 5); } else for (const [i, j] of [[-2, 0], [1, -2], [1, 1]] as const) q.px(x + i, y + j, 11); };
/** O primeiro dia de escola: a mochila maior que você, e meia bolacha de amizade. */
export const primeiroDia: Cenario = (q, e) => {
  const { t } = e;
  const toques: Toque[] = [];
  const eu = escolar(e.eu, e);
  const amigo = escolar(e.quem('amigo') ?? alguem('carteira do lado', 6, true, 'escolar'), e);
  const mochila = (x: number, y: number): void => objeto(q, x - 13, y - 30, 27, 30, (o) => { o.ret(2, 2, 23, 28, 16); o.ret(4, 0, 19, 4, 16); o.ret(2, 26, 23, 4, 15); o.ret(6, 12, 15, 12, 17); o.ret(6, 12, 15, 2, 15); o.ret(12, 14, 3, 3, 19); o.elipse(13, 7, 3, 3, 19); o.px(12, 6, 0); o.px(14, 6, 0); });
  if (e.quando === 'antes') {
    salaDeAula(q, e, e.ctx.nivel >= 5 ? ['WELCOME', 'BEM-VINDOS'] : ['BOM DIA', 'A B C D E F']);
    const pr = gente(q, alguem('professora do primeiro dia', 38, true, 'professor'), { bracos: [[-10, -4], [130, 160 + balanco(t, 2) * 14]], rosto: { vira: 1, expr: 'sorriso' } }, 160, 148, false, 9);
    const j = naCadeira(q, eu, 68, 150, { bracos: [[-20, 20], [20, -20]], rosto: { vira: 3, olha: 1, expr: t % 30 < 16 ? 'susto' : 'vergonha' } }, 14);
    carteira(q, 68, 156); mochila(37, 155);
    const ja = naCadeira(q, amigo, 118, 150, { bracos: [[-84, -92], [20, -20]], rosto: { vira: -3, expr: 'riso', pisca: t % 23 === 0 } }, 14);
    carteira(q, 118, 156);
    biscoito(q, ja.maos[0][0] - 3, ja.maos[0][1] - 3, true); if (t % 16 < 8) { q.px(ja.maos[0][0] - 9, ja.maos[0][1] - 9, 20); q.px(ja.maos[0][0] + 3, ja.maos[0][1] - 10, 20); }
    toques.push(toque('eu', 68, 150, j, '…'), toque('amigo', 118, 150, ja, 'Essa metade tem mais recheio. Pega.'), toque('', 160, 148, pr, 'Bom diaaa! Cadê o bom dia?'));
    return toques;
  }
  patio(q, e);
  const turma = [alguem('fundao um', 6, false, 'escolar'), alguem('fundao dois', 6, true, 'escolar'), alguem('fundao tres', 7, false, 'escolar')].map((a, i) => escolar({ ...a, cabelo: [3, 9, 1][i]!, oculos: i === 2, pele: [5, 2, 6][i]!, corCabelo: [0, 3, 1][i]! }, e));
  if (e.escolha === 0) {
    turma.slice(0, 2).forEach((a, i) => { const x = Math.round(((t * 3 + i * 26) % 240) - 20); gente(q, a, { lado: 1, tronco: 10, pernas: [[34 * balanco(t, 1), 0], [-34 * balanco(t, 1), -30]], bracos: [[-40 * balanco(t, 1), 20], [40 * balanco(t, 1), 80]], rosto: { vira: 3, expr: 'riso' } }, x, 124, false, 8); });
    // o aperto de mão de sete passos
    const passo = Math.floor(t / 5) % 7;
    const P: readonly (readonly [Pose, Pose])[] = [
      [{ bracos: [[-6, -4], [120, 130]] }, { bracos: [[-120, -130], [6, 4]] }], [{ bracos: [[-6, -4], [70, 60]] }, { bracos: [[-70, -60], [6, 4]] }],
      [{ bracos: [[-40, 60], [100, 20]], tronco: 6 }, { bracos: [[-100, -20], [40, -60]], tronco: -6 }], [{ rosto: { costas: true }, bracos: [[-20, 20], [20, -20]] }, { rosto: { costas: true }, bracos: [[-20, 20], [20, -20]] }],
      [{ tronco: 14, bracos: [[-60, -90], [60, 20]], pernas: [[-20, 0], [40, 40]] }, { tronco: -14, bracos: [[-60, -20], [60, 90]], pernas: [[-40, -40], [20, 0]] }], [{ bracos: [[-150, 170], [150, 120]] }, { bracos: [[-150, -120], [150, -170]] }],
      [{ bracos: [[-110, -130], [84, 92]] }, { bracos: [[-84, -92], [110, 130]] }],
    ];
    const [a, b] = P[passo]!;
    const pulo = passo === 5 ? 7 : 0;
    const j = gente(q, eu, { ...a, rosto: { vira: 3, expr: 'riso', ...a.rosto } }, 84, 150 - pulo);
    const ja = gente(q, amigo, { ...b, rosto: { vira: -3, expr: 'riso', ...b.rosto } }, 118, 150 - pulo);
    if (t % 5 < 2 && passo !== 3) for (const g of [0, 60, 120, 180, 240, 300]) { const r = (g * Math.PI) / 180; q.linha(101 + Math.round(Math.cos(r) * 4), 118 + Math.round(Math.sin(r) * 4), 101 + Math.round(Math.cos(r) * 8), 118 + Math.round(Math.sin(r) * 8), 19); }
    balao(q, 101, 58, String(passo + 1), 16, 2);
    toques.push(toque('eu', 84, 150, j, 'Agora a do cotovelo!'), toque('amigo', 118, 150, ja, 'Não, primeiro é a voltinha!'));
    return toques;
  }
  // sozinho no banco, com dignidade e com lanche
  turma.forEach((a, i) => { const p = balanco(t + i, 1); const jj = gente(q, a, { bracos: [[-60 - p * 20, -100], [60 + p * 20, 100]], rosto: { vira: i === 2 ? -2 : 2, expr: 'riso' } }, 116 + i * 24, 124 + (i % 2) * 5 - Math.abs(p) * 3, false, 9); if (!i) toques.push(toque('', 116, 124, jj, 'Pega-pega! Não vale parede!')); });
  const ja = gente(q, amigo, { bracos: [[-70, -110], [60, 90]], rosto: { vira: 2, expr: 'riso' } }, 176, 132 - Math.abs(balanco(t, 1)) * 3, false, 9);
  objeto(q, 34, 136, 62, 16, (o) => { o.ret(0, 0, 62, 5, 11); o.ret(0, 4, 62, 2, 12); o.ret(5, 6, 4, 10, 12); o.ret(53, 6, 4, 10, 12); });
  const morde = t % 20 < 10;
  const j = naCadeira(q, eu, 58, 152, { bracos: [[-20, 20], morde ? [60, 165] : [50, 110]], maosNoRosto: morde, rosto: { vira: t % 60 < 40 ? 0 : 3, expr: 'serio', pisca: t % 20 === 9 } }, 15);
  objeto(q, j.maos[1][0] - 3, j.maos[1][1] - 5, 9, 6, (o) => { o.ret(0, 0, 9, 6, 20); o.ret(0, 2, 9, 1, 16); o.ret(0, 3, 9, 1, 23); });
  objeto(q, 74, 126, 17, 11, (o) => { o.ret(0, 2, 17, 9, 27); o.ret(5, 0, 7, 2, 26); o.ret(0, 6, 17, 1, 26); o.ret(7, 5, 3, 3, 19); });
  toques.push(toque('eu', 58, 152, j, 'O meu é de queijo. Muito bom. Ótimo.'), toque('amigo', 176, 132, ja, 'Ei! Vem! …Tá bom, não vem.'));
  return toques;
};

/** O balde da briga com a alça de arame: a remendada se vê de longe. */
function baldeRemendado(q: Quadro, x: number, y: number, cheio = false): void {
  balde(q, x, y, false); if (cheio) objeto(q, x - 5, y - 14, 11, 5, (o) => { o.elipse(5, 4, 5, 4, 9); });
  for (const [ax, ay, bx, by] of [[-6, -10, -5, -16], [-5, -16, 0, -19], [0, -19, 5, -15], [5, -15, 6, -10]] as const) { q.linha(x + ax, y + ay, x + bx, y + by, 3); q.linha(x + ax + 1, y + ay, x + bx + 1, y + by, 5); }
  q.ret(x + 6, y - 12, 4, 1, 5); q.ret(x + 9, y - 14, 1, 2, 5);
}
const castelinho = (q: Quadro, x: number, y: number): void => objeto(q, x - 7, y - 11, 15, 12, (o) => { o.ret(0, 4, 15, 8, 9); o.ret(1, 1, 3, 4, 9); o.ret(6, 1, 3, 4, 9); o.ret(11, 1, 3, 4, 9); o.ret(6, 8, 3, 4, 12); });
export const aAlcaDeArame: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = []; const eu: Aparencia = { ...e.eu, estado: 'saudavel' }; const amigo = e.quem('amigo') ?? alguem('do balde', e.eu.idade, false, 'listrada'); pracinha(q, t, true, e.ctx.nivel);
  if (e.quando === 'antes') {
    const ja = gente(q, amigo, { lado: -1, tronco: -8, bracos: [[-30, -40], [20, -20]], rosto: { vira: -2, olha: 1, expr: 'vergonha', pisca: t % 29 === 0 } }, 132, 148); baldeRemendado(q, 100, 152);
    const j = gente(q, eu, { bracos: [[-20, 20], [20, -20]], rosto: { vira: 2, olha: 1, expr: t % 40 < 20 ? 'serio' : 'susto' } }, 66, 150); toques.push(toque('eu', 66, 150, j, '(É o MEU balde. Com um arame.)'), toque('amigo', 132, 148, ja, 'Eu consertei. Foi meio torto.')); return toques;
  }
  if (e.escolha === 0) {
    const n = Math.min(4, 1 + Math.floor(t / 9)); for (let i = 0; i < n; i++) castelinho(q, [48, 152, 30, 170][i]!, [140, 140, 152, 152][i]!);
    const j = gente(q, eu, { ...SENTA, bracos: [[-30, 20], [60 + balanco(t, 2) * 16, 84]], rosto: { vira: 2, olha: 1, expr: 'riso' } }, 78, 148); const ja = gente(q, amigo, { ...SENTA, bracos: [[-60 - balanco(t, 2) * 16, -84], [30, -20]], rosto: { vira: -2, olha: 1, expr: 'riso' } }, 126, 148); baldeRemendado(q, 102, 152, true);
    toques.push(toque('eu', 78, 148, j, 'Mais! Falta a represa!'), toque('amigo', 126, 148, ja, 'O arame aguenta. Eu testei em casa.')); return toques;
  }
  // Cada um puxa de um lado, até cair.
  const caiu = t > 16; const d = caiu ? 0 : balanco(t, 1) * 3;
  const j = gente(q, eu, caiu ? { ...SENTA, bracos: [[-50, -30], [50, 30]], rosto: { vira: 2, expr: 'riso' } } : { lado: 1, tronco: -18, bracos: [[70, 84], [66, 80]], rosto: { vira: 3, olha: 1, expr: 'foco' } }, caiu ? 60 : 78 + d, 150); const ja = gente(q, amigo, caiu ? { ...SENTA, bracos: [[-50, -30], [50, 30]], rosto: { vira: -2, expr: 'riso' } } : { lado: -1, tronco: 18, bracos: [[-70, -84], [-66, -80]], rosto: { vira: -3, olha: 1, expr: 'foco' } }, caiu ? 142 : 124 + d, 150); baldeRemendado(q, 101 + d, caiu ? 152 : 138);
  toques.push(toque('eu', caiu ? 60 : 78, 150, j, caiu ? 'De novo! De novo!' : 'Hnnnngh!'), toque('amigo', caiu ? 142 : 124, 150, ja, caiu ? 'Meu bumbum!' : 'NÃO… VAI… SOLTAR!')); return toques;
};
export { baldeRemendado };

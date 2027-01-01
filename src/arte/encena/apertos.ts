import { escrever } from '../letras.ts';
import { chao, objeto } from '../moveis.ts';
import { RODAPE } from '../base.ts';
import { sorte, type Quadro } from '../quadro.ts';
import type { Aparencia } from '../gente.ts';
import { balao, camaDeLado, cozinha, escolar, naCadeira, patio, quarto, relogioDeParede } from './lugares.ts';
import { adulto, alguem, balanco, coracao, entre, gente, gota, toque, vai, type Cenario, type Toque } from './pecas.ts';

const tampo = (q: Quadro, x: number, y: number, w: number): void => objeto(q, x, y, w, 28, (o) => { o.ret(0, 0, w, 4, 11); o.ret(0, 3, w, 2, 12); o.ret(4, 5, 4, 23, 12); o.ret(w - 8, 5, 4, 23, 12); });
/** O prato, com o que ainda tem nele: de 0 (raspado) a 3. */
const prato = (q: Quadro, x: number, y: number, tem: number): void => objeto(q, x - 11, y - 8, 22, 9, (o) => { o.ret(0, 5, 22, 3, 6); o.ret(4, 8, 14, 1, 5); if (tem > 0) { o.ret(5, 5 - tem, 7, tem, 6); o.ret(12, 5 - tem, 5, tem, 13); o.px(8, 4 - tem, 24); } });
const colher = (q: Quadro, x: number, y: number, cheia: boolean): void => { q.linha(x, y, x - 1, y - 6, 4); q.ret(x - 2, y - 9, 3, 3, cheia ? 6 : 4); };

/** “Já comi.” A panela pequena, um prato só e a mãe em pé, encostada na pia. */
export const jaComi: Cenario = (q, e) => {
  const { t } = e;
  const { papel, ap: mae } = adulto(e, ['mae', 'avo', 'pai']);
  const toques: Toque[] = [];
  cozinha(q, e);
  q.ret(99, 0, 1, 68, 1); q.ret(94, 68, 11, 4, 16); q.elipse(99, 73, 2, 2, 20);
  if (e.quando === 'antes') {
    const jm = gente(q, mae, { bracos: [[-38, 52], [38, -52]], rosto: { vira: -3, olha: t % 40 < 20 ? 1 : 0, expr: 'sorriso', pisca: t % 27 === 0 } }, 146, 144);
    const j = naCadeira(q, e.eu, 78, 148, { bracos: [[-30, 60], [30, -60]], rosto: { vira: t % 40 < 20 ? 3 : 0, olha: t % 40 < 20 ? 0 : 1, expr: 'serio' } });
    tampo(q, 46, 128, 66); prato(q, 78, 129, 3);
    for (let k = 0; k < 2; k++) { const v = (t + k * 8) % 16; q.px(75 + k * 6 + Math.round(Math.sin(v / 2)), 119 - v, 5); }
    if (t % 40 > 26) { q.ret(134, 126, 3, 1, 17); q.ret(132, 130, 3, 1, 17); q.ret(155, 127, 3, 1, 17); }
    toques.push(toque(papel, 146, 144, jm, 'Já comi, já comi. Come antes que esfrie.'), toque('eu', 78, 148, j, '(A barriga que roncou não foi a minha.)'), { x: 30, y: 88, w: 17, h: 16, fala: 'Vazia. Limpa de colher.' });
    return toques;
  }
  const come = t % 16 < 8;
  if (e.escolha === 2) {
    const tem = Math.max(0, 3 - Math.floor(t / 16));
    const jm = gente(q, mae, { bracos: [[-30, 50], [40, -150]], maosNoRosto: true, rosto: { vira: -3, olha: 1, expr: 'sorriso', pisca: t % 27 === 0 } }, 146, 144);
    const j = naCadeira(q, e.eu, 78, 148, { bracos: [[-30, 60], tem && come ? [50, 168] : [40, -40]], maosNoRosto: tem > 0 && come, rosto: { vira: tem ? 1 : 3, olha: tem ? 1 : 0, expr: tem ? 'foco' : 'vergonha' } });
    tampo(q, 46, 128, 66); prato(q, 78, 129, tem); colher(q, j.maos[1][0], j.maos[1][1], come && tem > 0);
    toques.push(toque(papel, 146, 144, jm, tem ? 'Isso. Raspa tudo.' : 'Estava bom?'), toque('eu', 78, 148, j, tem ? 'Nhoc. Nhoc.' : 'Estava. (Estava.)'));
    return toques;
  }
  // os dois na mesa, com um prato no meio
  const juntos = e.escolha === 1;
  const ri = juntos && t > 26;
  const senta = entre(t, 4, 14);
  if (senta < 1) {
    const jm = gente(q, mae, { lado: -1, bracos: [[-16, 10], [16, 20]], rosto: { vira: -3, olha: 1, expr: 'vergonha' } }, Math.round(vai(146, 122, senta)), 146);
    toques.push(toque(papel, 130, 146, jm, juntos ? 'Sem fome? Você?' : 'Não precisava.'));
  } else {
    const jm = naCadeira(q, mae, 122, 148, { bracos: [come ? [-50, -168] : [-60, -84], [30, -60]], maosNoRosto: come, rosto: { vira: -2, olha: ri ? 0 : 1, expr: ri ? 'riso' : 'sorriso' } });
    toques.push(toque(papel, 122, 148, jm, juntos ? 'Duas mentiras e um arroz.' : 'E a escola? E o passarinho do vizinho?'));
    if (!juntos || come) colher(q, jm.maos[0][0], jm.maos[0][1], come);
  }
  const empurra = !juntos && t < 16;
  const j = naCadeira(q, e.eu, 74, 148, { bracos: [[-30, 60], empurra ? [66, 84] : !come ? [50, 168] : [60, 84]], maosNoRosto: !empurra && !come, rosto: { vira: juntos ? 2 : t % 50 < 30 ? -3 : 2, olha: ri ? 0 : 1, expr: ri ? 'riso' : juntos ? 'sorriso' : 'serio' } });
  tampo(q, 44, 128, 108);
  prato(q, Math.round(vai(74, 98, entre(t, 2, 14))), 129, Math.max(0, 3 - Math.floor(t / 34)));
  if (!empurra && (!juntos || !come)) colher(q, j.maos[1][0], j.maos[1][1], !come);
  if (ri) coracao(q, 98, 92 - ((t >> 1) % 7));
  toques.push(toque('eu', 74, 148, j, juntos ? 'Eu também já comi. De verdade. Quase.' : '(Olha para a parede. Mastiga devagar.)'), { x: 86, y: 120, w: 24, h: 12, fala: juntos ? 'Uma colher para dois.' : 'Metade para cada lado.' });
  return toques;
};

const SEU_JAIR = (): Aparencia => alguem('seu jair da venda', 58, false, 'social');
/** A venda do bairro: o balcão, a balança, as latas até o teto e o caderno. */
function venda(q: Quadro): void {
  q.ret(0, 0, q.w, RODAPE, 21); chao(q, RODAPE, 'ladrilho', 9, 10);
  for (let n = 0; n < 4; n++) {
    const y = 44 + n * 20;
    q.ret(20, y + 16, 160, 3, 12); q.ret(20, y + 16, 160, 1, 10);
    for (let i = 0; i < 19; i++) { const s = (a: string): number => sorte(`${n},${i}`, a); const c = [[16, 6], [19, 15], [26, 20], [23, 6], [4, 16], [18, 6]][Math.floor(s('c') * 6)]!; const x = 22 + i * 8; const b = y + 16;
      // Lata com tampa, garrafa com gargalo, pacote dobrado e vidro de bala: é venda, não é biblioteca.
      const tipo = (Math.floor(i / 3) + n) % 4;
      if (tipo === 0) { q.ret(x, b - 8, 7, 8, c[0]!); q.ret(x, b - 8, 7, 1, 5); q.ret(x, b - 5, 7, 3, 6); q.ret(x + 2, b - 4, 3, 1, c[1]!); }
      else if (tipo === 1) { q.ret(x + 1, b - 9, 5, 9, [21, 12, 28][i % 3]!); q.ret(x + 2, b - 13, 3, 4, [21, 12, 28][i % 3]!); q.ret(x + 2, b - 14, 3, 1, 16); q.ret(x + 1, b - 6, 5, 3, 20); }
      else if (tipo === 2) { q.ret(x, b - 10, 7, 10, c[0]!); q.ret(x + 1, b - 11, 5, 1, c[0]!); q.ret(x + 1, b - 7, 5, 4, c[1]!); }
      else { q.ret(x, b - 8, 7, 8, 28); q.ret(x + 1, b - 9, 5, 2, 16); for (let k = 0; k < 6; k++) q.ret(x + 1 + (k % 3) * 2, b - 6 + (k >> 1) * 2, 1, 1, [16, 19, 23][k % 3]!); } }
  }
  for (let i = 0; i < 5; i++) { q.linha(30 + i * 9, 40, 30 + i * 9, 56, 12); q.ret(28 + i * 9, 54, 5, 12, 15); }
}
const sacoDeArroz = (q: Quadro, x: number, y: number): void => objeto(q, x, y, 24, 18, (o) => { o.ret(1, 1, 22, 17, 6); o.ret(4, 0, 16, 2, 5); o.ret(1, 6, 22, 7, 26); escrever(o, 3, 7, 'ARROZ', 6); });
function balcao(q: Quadro, caderno: boolean, arroz: boolean, pirulito = false): void {
  objeto(q, 92, 112, 86, 40, (o) => { o.ret(0, 0, 86, 5, 10); o.ret(0, 4, 86, 2, 12); o.ret(3, 6, 80, 32, 11); for (let i = 6; i < 80; i += 15) { o.ret(i, 10, 12, 24, 12); o.ret(i + 1, 11, 10, 22, 11); } o.ret(0, 38, 86, 2, 13); });
  objeto(q, 150, 92, 24, 21, (o) => { o.ret(4, 8, 16, 13, 16); o.elipse(12, 14, 5, 5, 6); o.linha(12, 14, 15, 11, 0); o.ret(0, 4, 24, 3, 4); o.ret(10, 6, 4, 3, 3); });
  if (caderno) objeto(q, 122, 106, 24, 8, (o) => { o.ret(0, 2, 24, 5, 6); o.ret(11, 0, 2, 7, 5); o.ret(0, 6, 24, 2, 26); for (const y of [3, 5]) { o.ret(2, y, 7, 1, 27); o.ret(15, y, 7, 1, 27); } });
  if (arroz) { sacoDeArroz(q, 95, 95); if (pirulito) { q.linha(106, 96, 106, 89, 6); q.elipse(106, 86, 4, 4, 0); q.elipse(106, 86, 3, 3, 16); q.px(105, 85, 31); q.px(107, 87, 31); } }
}
/** “Minha mãe disse para pôr no caderno”, dito alto, dito baixo ou pago com dezoito caixas. */
export const fiado: Cenario = (q, e) => {
  const { t } = e;
  const toques: Toque[] = [];
  const fila = [alguem('fiado um', 46, true, 'florido'), alguem('fiado dois', 63, false, 'polo'), alguem('fiado tres', 29, true, 'camiseta')];
  venda(q);
  const jair = SEU_JAIR();
  if (e.quando === 'antes') {
    const jj = gente(q, jair, { bracos: [[-44, 60], [44, -60]], rosto: { vira: -3, olha: 1, expr: 'serio', fala: t % 8 < 4 } }, 134, 138, false, 0);
    balcao(q, true, false);
    fila.slice(0, 2).forEach((a, i) => { const x = 50 - i * 22; const f = gente(q, a, { lado: 1, bracos: [[-10, 10], [14, 80]], rosto: { vira: 3, olha: 1, expr: 'serio', pisca: (t + i * 9) % 25 === 0 } }, x, 144 + i * 4); toques.push(toque('', x, 146, f, i ? 'Anda a fila?' : 'Pode falar, meu bem.')); });
    const j = gente(q, e.eu, { lado: 1, tronco: 8, pernas: [[4, -20], [4, -20]], bracos: [[90, 110], [70, 150]], rosto: { vira: 3, olha: -1, expr: 'vergonha' } }, 80, 152);
    gota(q, j.cabeca[0] - 12, j.cabeca[1] - 6, t);
    if (t % 24 < 14) balao(q, 84, j.cabeca[1] - 36, '...', 3, 1);
    toques.push(toque('eu', 80, 152, j, '(baixinho) é pra pôr no…'), toque('', 134, 130, jj, 'FALA MAIS ALTO, QUE EU NÃO OUVI!'));
    return toques;
  }
  if (e.escolha === 0) {
    const jj = gente(q, jair, { bracos: [[-44, 60], [30, 20]], rosto: { vira: -3, olha: 1, expr: t < 16 ? 'susto' : 'sorriso' } }, 134, 138, false, 0);
    balcao(q, true, t > 14);
    fila.forEach((a, i) => { const ergue = t > 16 + i * 8; const x = [56, 34, 170][i]!; const y = [144, 150, 153][i]!; const f = gente(q, a, { bracos: ergue ? [[-10, -4], [150, 176]] : [[-10, -4], [10, 4]], rosto: { vira: x > 100 ? -3 : 3, olha: ergue ? 0 : 1, expr: ergue ? 'riso' : 'susto' } }, x, y); toques.push(toque('', x, y, f, ergue ? ['O meu também, seu Jair!', 'O meu está na página doze!', 'O meu é um caderno só meu!'][i]! : '…')); });
    const j = gente(q, e.eu, { bracos: t < 20 ? [[-96, -120], [96, 120]] : [[-30, 60], [30, -60]], rosto: { vira: t < 20 ? 2 : -2, expr: t < 20 ? 'foco' : 'riso' } }, 86, 153);
    if (t < 16) balao(q, 92, j.cabeca[1] - 42, 'NO CADERNO!', 16, 1);
    toques.push(toque('eu', 86, 153, j, 'É PRA PÔR NO CADERNO!'), toque('', 134, 130, jj, 'Calma, gente, um de cada vez.'), { x: 122, y: 104, w: 24, h: 10, fala: 'O caderno era de quase todo mundo.' });
    return toques;
  }
  if (e.escolha === 1) {
    relogioDeParede(q, 156, 60, Math.min(40, t));
    const vazio = t > 40;
    const jj = gente(q, jair, { tronco: vazio ? -6 : 0, bracos: vazio ? [[-70, -84], [30, 20]] : [[-44, 60], [44, -60]], rosto: { vira: vazio ? -3 : 0, olha: 1, expr: vazio ? 'sorriso' : 'serio' } }, 134, 138, false, 0);
    balcao(q, false, vazio, t > 48);
    if (!vazio) fila.slice(0, 3 - Math.floor(t / 14)).forEach((a, i) => { gente(q, a, { lado: 1, rosto: { vira: 3, pisca: (t + i * 7) % 21 === 0 } }, 82 - i * 17, 144 + i * 4); });
    const j = gente(q, e.eu, vazio ? { lado: 1, bracos: [[10, 20], [60, 110]], rosto: { vira: 3, olha: 0, expr: t > 48 ? 'riso' : 'sorriso' } } : { bracos: [[-26, 130], [26, -130]], rosto: { olha: 1, expr: 'foco', vira: 0 } }, vazio ? 78 : 38, 154);
    if (!vazio) objeto(q, j.maos[1][0] - 7, j.maos[1][1] - 12, 11, 13, (o) => { o.ret(0, 0, 11, 13, 16); o.ret(0, 0, 11, 2, 4); o.ret(0, 11, 11, 2, 4); o.ret(1, 4, 9, 5, 20); });
    toques.push(toque('eu', vazio ? 78 : 38, 154, j, vazio ? '(Ele não anotou o pirulito.)' : '“Conservar em local seco.”'), toque('', 134, 130, jj, vazio ? 'Caiu do céu, esse pirulito. Leva.' : 'Próximo!'));
    return toques;
  }
  const volta = t > 60;
  const jj = gente(q, jair, { bracos: volta ? [[-44, 60], [150, 170]] : [[-36, 52], [36, -52]], rosto: { vira: -3, olha: 1, expr: volta ? 'sorriso' : 'serio' } }, 134, 138, false, 0);
  balcao(q, false, false);
  const feitas = Math.min(18, Math.floor(t / 3.4) + 1);
  for (let i = 0; i < feitas; i++) objeto(q, 20 + (i % 3) * 14, 144 - Math.floor(i / 3) * 11, 14, 11, (o) => { o.ret(0, 0, 14, 11, 10); o.ret(0, 0, 14, 2, 9); o.ret(6, 0, 2, 11, 18); });
  const p = balanco(t, 1);
  if (!volta) {
    const x = Math.round(78 + Math.cos(t / 4) * 8);
    const j = gente(q, e.eu, { lado: -1, tronco: 10, pernas: [[22 * p, 0], [-22 * p, 0]], bracos: [[-80, -96], [-84, -100]], rosto: { vira: -2, expr: t % 12 < 8 ? 'foco' : 'dor' } }, x, 154);
    for (const k of [0, 1]) objeto(q, j.maos[1][0] - 13, j.maos[1][1] - 11 - k * 12, 17, 12, (o) => { o.ret(0, 0, 17, 12, 10); o.ret(0, 0, 17, 2, 9); o.ret(7, 0, 3, 12, 18); });
    gota(q, j.cabeca[0] + 11, j.cabeca[1] - 6, t);
    toques.push(toque('eu', x, 154, j, `${feitas}. Faltam ${18 - feitas}.`), toque('', 134, 130, jj, 'Aquela ali também. E aquela.'));
  } else {
    const j = gente(q, e.eu, { lado: -1, pernas: [[20 * p, 0], [-20 * p, 0]], bracos: [[-40, -80], [-30, -84]], rosto: { vira: -3, olha: -1, expr: 'sorriso' } }, Math.round(vai(112, 84, entre(t, 60, 84))), 155);
    sacoDeArroz(q, j.maos[1][0] - 12, j.maos[1][1] - 9);
    toques.push(toque('eu', 84, 154, j, 'Está pago.'), toque('', 134, 130, jj, 'Eu carregava sozinho. Mas não conta.'));
  }
  balao(q, 88, 60, String(feitas), 16, 2);
  return toques;
};

const boletim = (q: Quadro, x: number, y: number, k: 1 | 2 = 1): void => objeto(q, x, y, 14 * k, 17 * k, (o) => { o.ret(0, 0, 14 * k, 17 * k, 6); for (let i = 0; i < 3; i++) o.ret(2 * k, (3 + i * 3) * k, 7 * k, k, 4); escrever(o, k === 2 ? 12 : 6, k === 2 ? 21 : 10, '3', 16, k); });
/** O boletim com um número só: mostrado, falsificado ou estudado a dois pudins por mês. */
export const boletimNaMochila: Cenario = (q, e) => {
  const { t } = e;
  const toques: Toque[] = [];
  const mae = e.quem('mae') ?? adulto(e).ap;
  if (e.quando === 'antes') {
    quarto(q, e);
    camaDeLado(q, 26, 140, 52, 16);
    const j = gente(q, e.eu, { bracos: [[-18, 46], [20, -50]], bracosAtras: true, rosto: { vira: 3, olha: 0, expr: t % 30 < 18 ? 'vergonha' : 'susto' } }, 96, 150);
    boletim(q, 105, 124 + balanco(t, 3));
    gota(q, j.cabeca[0] - 12, j.cabeca[1] - 8, t);
    const jm = gente(q, mae, { lado: -1, bracos: [[-38, 30], [30, 60]], rosto: { vira: -3, olha: 1, expr: 'serio', pisca: t % 29 === 0 } }, 152, 150);
    toques.push(toque('eu', 96, 150, j, 'Nota? Que nota?'), toque('mae', 152, 150, jm, 'Saiu a nota de matemática?'), { x: 103, y: 122, w: 16, h: 20, fala: 'Um três, em vermelho.' });
    return toques;
  }
  if (e.escolha === 0) {
    if (!e.certo) {
      quarto(q, e); camaDeLado(q, 26, 140, 52, 16);
      const jm = gente(q, mae, { lado: -1, bracos: [[-60, -140], [-50, -150]], rosto: { vira: -2, olha: 1, expr: 'raiva' } }, 140, 150);
      boletim(q, jm.maos[1][0] - 8, jm.maos[1][1] - 12);
      const j = gente(q, e.eu, { bracos: [[-8, -2], [8, 2]], rosto: { vira: 1, olha: 1, expr: 'vergonha' } }, 92, 150);
      toques.push(toque('mae', 140, 150, jm, 'Três? TRÊS?'), toque('eu', 92, 150, j, 'Era de dez, pelo menos.'));
      return toques;
    }
    cozinha(q, e);
    for (let k = 0; k < 4; k++) { const v = (t / 2 + k * 6) % 20; q.elipse(38 + Math.sin((v + k) / 3) * 3, 84 - v, 2, 2, 5); }
    const g = balanco(t, 2);
    const jm = naCadeira(q, mae, 122, 148, { bracos: [[-74 - g * 6, -96], [30, -50]], rosto: { vira: -3, olha: 1, expr: 'sorriso' } });
    const j = naCadeira(q, e.eu, 78, 148, { bracos: [[-30, 60], [44 + g * 5, 40]], rosto: { vira: 1, olha: 1, expr: t % 40 < 28 ? 'foco' : 'riso' } });
    tampo(q, 46, 130, 108); objeto(q, 82, 124, 28, 9, (o) => { o.ret(0, 2, 28, 6, 6); o.ret(13, 0, 2, 7, 5); for (const y of [3, 5]) { o.ret(2, y, 9, 1, 26); o.ret(17, y, 6, 1, 26); } });
    q.linha(j.maos[1][0], j.maos[1][1], j.maos[1][0] + 5, j.maos[1][1] - 6, 19);
    balao(q, 100, 74, ['7+5?', '7+5=12', '9X8?', '9X8=72'][Math.floor(t / 14) % 4]!, 26, 2);
    toques.push(toque('mae', 122, 148, jm, 'E sete vezes oito? Sem olhar.'), toque('eu', 78, 148, j, 'Cinquenta e… seis!'));
    return toques;
  }
  if (e.escolha === 1) {
    if (t < 40) {
      // de perto: a assinatura que quase convence
      q.ret(0, 0, q.w, q.h, 11); for (let y = 0; y < 160; y += 22) q.ret(0, y, q.w, 1, 12);
      objeto(q, 34, 48, 132, 130, (o) => { o.ret(0, 0, 132, 130, 6); escrever(o, 10, 20, 'MATEMÁTICA', 2, 2); escrever(o, 102, 16, '3', 16, 4); o.elipse(107, 26, 15, 14, 255); o.ret(92, 12, 31, 29, 6); escrever(o, 102, 17, '3', 16, 4); for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2; o.ret(Math.round(107 + Math.cos(a) * 14), Math.round(27 + Math.sin(a) * 13), 2, 2, 16); } o.ret(10, 74, 112, 1, 3); escrever(o, 10, 78, 'RESPONSÁVEL', 3, 1); });
      const ate = Math.min(1, t / 32);
      let x = 48; let y = 116;
      for (let i = 0; i < 84 * ate; i++) { const nx = 48 + i; const ny = 114 + Math.round(Math.sin(i / 3.2) * (i < 20 ? 9 : 4) - Math.sin(i / 9) * 3); q.linha(x, y, nx, ny, 26); q.linha(x, y + 1, nx, ny + 1, 26); x = nx; y = ny; }
      q.linha(x + 1, y - 1, x + 20, y - 24, 0); for (const d of [0, 1, 2]) q.linha(x + 2 + d, y - 2, x + 22 + d, y - 26, 19); q.ret(x - 1, y - 2, 3, 3, 0);
      q.elipse(x + 20, y - 8, 11, 9, 0); q.elipse(x + 20, y - 8, 10, 8, 7 + e.eu.pele); for (const d of [0, 6, 12]) q.elipse(x + 11 + d, y - 12 - (d >> 1), 4, 4, 7 + e.eu.pele); q.ret(x + 26, y - 2, 60, 15, 7 + e.eu.pele);
      toques.push({ x: 40, y: 60, w: 120, h: 90, quem: 'eu', fala: 'O “a” dela tem uma voltinha. Ou é o “o”?' });
      return toques;
    }
    quarto(q, e, true); camaDeLado(q, 26, 140, 52, 26);
    const j = gente(q, e.eu, { lado: 1, tronco: 18, quadril: 7, pernas: [[95, -35], [70, -30]], pernasNaFrente: true, bracos: [[60, 50], [70, 60]], rosto: { vira: t % 30 < 20 ? 3 : -4, olha: t % 30 < 20 ? 1 : 0, expr: t % 30 < 20 ? 'foco' : 'susto' } }, 104, 150);
    objeto(q, 116, 122, 30, 30, (o) => { o.ret(2, 4, 26, 26, 26); o.ret(4, 0, 22, 6, 26); o.ret(6, 2, 18, 4, 0); o.ret(7, 15, 16, 12, 27); o.ret(13, 17, 4, 3, 19); });
    objeto(q, 126, 116, 9, 8, (o) => { o.ret(0, 0, 9, 8, 6); o.linha(0, 4, 9, 4, 4); o.linha(4, 0, 4, 8, 4); o.px(6, 2, 16); });
    objeto(q, 148, 146, 11, 6, (o) => { o.ret(0, 0, 11, 6, 10); o.ret(0, 2, 11, 1, 22); o.px(3, 1, 22); o.px(8, 4, 23); });
    toques.push(toque('eu', 104, 150, j, 'Dobrado em oito, não existe.'), { x: 146, y: 142, w: 15, h: 12, fala: 'Um lanche. De março.' });
    return toques;
  }
  quarto(q, e); 
  const irmao = e.quem('irmao') ?? alguem('irmao cumplice', e.eu.idade + 3, true, 'moletom');
  const come = t % 18 < 9;
  const ji = naCadeira(q, irmao, 126, 148, { bracos: [[-64, -96], come ? [40, 168] : [40, 60]], maosNoRosto: come, rosto: { vira: -2, olha: come ? 0 : 1, expr: come ? 'riso' : 'serio' } });
  const j = naCadeira(q, e.eu, 78, 148, { bracos: [[-40, 150], [44 + balanco(t, 2) * 5, 40]], maosNoRosto: true, rosto: { vira: 1, olha: 1, expr: 'foco' } });
  tampo(q, 46, 130, 110);
  objeto(q, 82, 125, 28, 8, (o) => { o.ret(0, 2, 28, 5, 6); o.ret(13, 0, 2, 7, 5); for (const y of [3, 5]) o.ret(2, y, 8, 1, 26); });
  for (const [x, cheio] of [[116, t < 40], [136, true]] as const) objeto(q, x, 120, 14, 11, (o) => { o.ret(0, 8, 14, 2, 6); if (cheio) { o.ret(2, 1, 10, 7, 19); o.ret(2, 0, 10, 2, 12); o.px(4, 3, 12); } });
  colher(q, ji.maos[1][0], ji.maos[1][1], come);
  toques.push(toque('irmao', 126, 148, ji, 'Errou. Mais um pudim.'), toque('eu', 78, 148, j, 'Isso é extorsão!'));
  return toques;
};

/** O gol do sapato dois números maior. */
export const sapatoGrande: Cenario = (q, e) => {
  const { t } = e;
  const toques: Toque[] = [];
  const eu = escolar(e.eu, e);
  const sapato = (x: number, y: number, k = 1): void => objeto(q, Math.round(x) - 8, Math.round(y) - 6, 17, 9, (o) => { o.ret(0, 0, 8, 6, 1); o.ret(0, 3, 16, 4, 1); o.ret(0, 7, 17, 2, 6); o.ret(8, 2, 3, 1, 6); if (k > 1) o.ret(1, 0, 5, 1, 6); });
  const gol = (rede: number): void => { q.ret(146, 92, 3, 42, 6); q.ret(146, 92, 46, 3, 6); for (let i = 0; i < 9; i++) q.linha(149 + i * 5, 95, 152 + i * 5 + (Math.abs(i - 2) < 2 ? rede : 0), 133, 5); for (let j = 0; j < 7; j++) q.ret(149, 97 + j * 6, 44, 1, 5); q.ret(145, 133, 48, 1, 5); };
  const bola = (x: number, y: number): void => { q.elipse(x, y, 5, 5, 0); q.elipse(x, y, 4, 4, 6); q.ret(x - 1, y - 1, 3, 3, 1); };
  const descalco = (pe: readonly [number, number]): void => { q.ret(Math.round(pe[0]) - 3, Math.round(pe[1]) - 2, 8, 4, 0); q.ret(Math.round(pe[0]) - 2, Math.round(pe[1]) - 2, 6, 3, 6); q.px(Math.round(pe[0]) + 2, Math.round(pe[1]) - 1, 7 + eu.pele); };
  const turma = [alguem('recreio um', 9, true, 'escolar'), alguem('recreio dois', 10, false, 'escolar'), alguem('recreio tres', 9, false, 'escolar')].map((a) => escolar(a, e));
  if (e.quando === 'antes') {
    patio(q, e);
    const k = (t % 40) / 16; const voa = Math.min(1, k);
    gol(voa >= 1 && t % 40 < 24 ? 3 : 0);
    gente(q, turma[1]!, { bracos: voa > 0.3 ? [[-100, -110], [-80, -90]] : [[-100, -120], [100, 120]], tronco: voa > 0.3 ? -46 : 0, pernas: voa > 0.3 ? [[-10, 0], [40, 50]] : [[-10, 0], [10, 0]], rosto: { vira: voa > 0.5 ? 3 : -3, expr: 'susto' } }, voa > 0.3 ? 146 : 156, 134, false, 9);
    const jt = gente(q, turma[0]!, { bracos: [[-30, 160], [30, -160]], maosNoRosto: true, rosto: { vira: 3, expr: voa > 0.4 ? 'riso' : 'susto' } }, 34, 134, false, 9);
    const j = gente(q, eu, { lado: 1, tronco: -16, pernas: [[-12, -6], [voa < 1 ? 78 : 30, voa < 1 ? 80 : 20]], bracos: [[-70, -60], [70, 50]], rosto: { vira: 3, expr: voa > 0.3 ? 'susto' : 'foco' } }, 78, 152);
    descalco(j.pes[1]);
    sapato(vai(96, 170, voa), vai(138, 106, voa) - Math.sin(voa * Math.PI) * 14, 2);
    bola(Math.round(vai(100, 116, voa)), 150);
    toques.push(toque('eu', 78, 152, j, 'O SAPATO!'), toque('', 34, 134, jt, 'O sapato entrou!'), { x: 108, y: 142, w: 16, h: 14, fala: 'A bola, não.' });
    return toques;
  }
  if (e.escolha === 0) {
    patio(q, e); gol(0);
    const p = balanco(t, 1);
    const x = 92 + Math.round(Math.sin(t / 7) * 26); const dir = Math.cos(t / 7) >= 0 ? 1 : -1;
    turma.forEach((a, i) => { const tx = x - dir * (24 + i * 17); const jj = gente(q, a, { lado: dir as 1 | -1, tronco: 10 * dir, pernas: [[30 * p, 0], [-30 * p, -20 * dir]], bracos: [[-130, -160], [130, 160]], rosto: { vira: 3 * dir, expr: 'riso' } }, tx, 146 + (i % 2) * 4, false, 9); if (!i) toques.push(toque('', tx, 146, jj, 'SA-PA-TO! SA-PA-TO!')); });
    const j = gente(q, eu, { lado: dir as 1 | -1, tronco: 12 * dir, pernas: [[34 * p, 0], [-34 * p, -24 * dir]], bracos: [[-92, -96], [92, 96]], rosto: { vira: 2 * dir, expr: 'riso' } }, x, 153 - Math.abs(p) * 3);
    descalco(j.pes[1]);
    sapato(170, 131, 2);
    if (t % 24 < 15) balao(q, x, 66, 'GOL!', 16, 2);
    toques.push(toque('eu', x, 153, j, 'O pé esquerdo está de meia. E daí?'), { x: 158, y: 122, w: 24, h: 16, fala: 'O artilheiro.' });
    return toques;
  }
  if (e.escolha === 1) {
    // o jornal na ponta do sapato, com as notícias do mundo
    quarto(q, e); camaDeLado(q, 26, 140, 62, 27);
    const j = gente(q, eu, { pernasNaFrente: true, quadril: 5, pernas: [[-66, 32], [66, -32]], bracos: [[-50, 110], [50, -110]], rosto: { vira: 0, olha: 1, expr: t % 44 < 30 ? 'foco' : 'susto' } }, 104, 150);
    const qual = Math.floor(t / 22) % 2;
    objeto(q, 88, 126, 32, 22, (o) => { o.ret(0, 0, 32, 22, 6); o.ret(0, 20, 32, 2, 5); escrever(o, 2, 2, qual ? 'ECLIPSE' : 'CHEIA', 0, 1); if (qual) { o.elipse(23, 13, 6, 6, 19); o.elipse(25, 12, 6, 6, 1); } else { for (let x = 14; x < 31; x++) o.ret(x, 13 + Math.round(Math.sin((x + t) / 2)), 1, 7, 27); o.ret(18, 10, 6, 4, 16); } for (const y of [9, 11, 13, 15, 17]) o.ret(2, y, 10, 1, 4); });
    sapato(136, 149, 2); objeto(q, 142, 138, 8, 6, (o) => { o.ret(0, 0, 8, 6, 5); o.ret(1, 2, 5, 1, 3); o.ret(1, 4, 4, 1, 3); });
    sapato(158, 152, 2);
    toques.push(toque('eu', 104, 150, j, qual ? 'Dia doze vai escurecer de tarde!' : 'O rio subiu três metros.'), { x: 128, y: 136, w: 40, h: 20, fala: 'Dois números maior. Duas páginas de jornal.' });
    return toques;
  }
  patio(q, e); gol(0);
  turma.forEach((a, i) => { const p = balanco(t + i * 2, 1); const jj = gente(q, a, { lado: i === 1 ? -1 : 1, tronco: 10, pernas: [[30 * p, 0], [-30 * p, -20]], bracos: [[-40 * p, 30], [40 * p, 80]], rosto: { vira: i === 1 ? -3 : 3, expr: 'riso' } }, 96 + i * 26, 130 + (i % 2) * 7, false, 9); if (!i) toques.push(toque('', 96, 130, jj, 'Quem bate a falta?')); });
  bola(112 + Math.round(Math.sin(t / 4) * 22), 142);
  objeto(q, 30, 138, 50, 15, (o) => { o.ret(0, 0, 50, 5, 11); o.ret(0, 4, 50, 2, 12); o.ret(4, 6, 4, 9, 12); o.ret(42, 6, 4, 9, 12); });
  const j = naCadeira(q, eu, 54, 154, { bracos: [[-36, 150], [36, -150]], tronco: 0, rosto: { vira: 2, olha: 0, expr: 'serio', pisca: t % 26 === 0 } }, 15);
  for (const [x, y] of j.pes) sapato(x, y, 2);
  toques.push(toque('eu', 54, 154, j, '(O pé balança dentro do sapato.)'));
  return toques;
};

/** A volta do “já comi”: quem cozinhou agora foi a criança, e o prato tapado é o da mãe. */
export const oPratoComPires: Cenario = (q, e) => {
  const { t } = e; const { papel, ap: mae } = adulto(e, ['mae', 'avo', 'pai']); const toques: Toque[] = [];
  const ovo = (x: number, y: number): void => { q.elipse(x, y, 6, 2, 6); q.ret(x - 2, y - 2, 4, 2, 19); };
  const pires = (x: number, y: number): void => objeto(q, x - 9, y - 11, 18, 6, (o) => { o.ret(2, 1, 14, 4, 27); o.ret(0, 4, 18, 2, 28); o.ret(7, 0, 4, 2, 28); });
  const bolsa = (x: number, y: number): void => { q.linha(x - 1, y - 16, x + 4, y, 15); objeto(q, x - 2, y, 15, 13, (o) => { o.ret(0, 0, 15, 13, 16); o.ret(0, 0, 15, 4, 15); o.ret(6, 3, 3, 3, 19); }); };
  cozinha(q, e); q.ret(99, 0, 1, 68, 1); q.ret(94, 68, 11, 4, 16); q.elipse(99, 73, 2, 2, 20);
  // as nove horas, no relógio
  objeto(q, 58, 58, 24, 13, (o) => { o.ret(0, 0, 24, 13, 1); escrever(o, 3, 4, '21:0' + Math.min(9, t >> 5), 16); });
  if (e.quando === 'antes') {
    const entrou = entre(t, 0, 10); const conta = t % 32 < 16;
    const jm = gente(q, mae, { lado: 0, bracos: [[-20, 20], conta ? [-20, -96] : [40, 150]], rosto: { vira: -3, olha: conta ? 1 : -1, expr: t < 10 ? 'sono' : 'susto' } }, Math.round(158 - entrou * 12), 148); bolsa(jm.cabeca[0] + 12, 118);
    const j = gente(q, e.eu, { lado: 0, bracos: [[-24, 20], [56, 70]], rosto: { vira: 2, olha: 0, expr: 'sorriso' } }, 40, 148);
    q.ret(j.cabeca[0] - 4, j.cabeca[1] + 13, 9, 15, 6); q.ret(j.cabeca[0] - 2, j.cabeca[1] + 20, 5, 4, 19);
    tampo(q, 58, 130, 66); prato(q, 74, 131, 3); ovo(74, 125); prato(q, 108, 131, 3); pires(108, 131);
    toques.push(toque('eu', 40, 148, j, 'O seu é o que está de chapéu.'), toque(papel, 146, 148, jm, 'Um, dois. Um… dois.'), { x: 97, y: 118, w: 23, h: 14, fala: 'Ainda está quente. Por pouco.' });
    return toques;
  }
  if (e.escolha === 2) {
    // o ovo na lâmpada, e a mãe no chão, de tanto rir
    const cai = (t % 48) / 48; objeto(q, 88, 64, 23, 15, (o) => { o.ret(2, 0, 19, 5, 6); o.ret(0, 3, 5, 9, 6); o.ret(17, 3, 6, 6, 6); o.ret(7, 1, 9, 5, 19); o.ret(9, 1, 3, 2, 20); }); q.ret(91, 76, 2, 2 + Math.round(cai * 10), 6);
    const ri = t % 6 < 3 ? 1 : 0;
    const jm = gente(q, mae, { quadril: 5, pernasNaFrente: true, pernas: [[-58, -20], [58, 20]], bracos: [[-30, 60], [30, -60]], rosto: { vira: -2, olha: 0, expr: 'riso', fala: ri === 1 } }, 142, 150 - ri);
    const j = gente(q, e.eu, { bracos: [[-20, 20], [150, 172]], rosto: { vira: 1, olha: -1, expr: t % 30 < 15 ? 'vergonha' : 'riso' } }, 46, 150);
    tampo(q, 66, 130, 50); prato(q, 92, 131, 3); ovo(92, 125);
    for (let k = 0; k < 3; k++) q.px(128 + k * 3, 112 - ((t + k * 3) % 8), 27);
    toques.push(toque('eu', 46, 150, j, 'Ele subiu. Eu só virei a frigideira.'), toque(papel, 142, 150, jm, 'Na LÂMPADA! Ai, a minha barriga.'), { x: 86, y: 62, w: 27, h: 26, fala: 'Ploc. Ainda não decidiu se cai.' });
    return toques;
  }
  const passa = e.escolha === 1; const come = t % 16 < 8; const dado = passa ? entre(t, 6, 22) : 0;
  const jm = naCadeira(q, mae, 128, 148, { bracos: passa ? [[-64, -84 + Math.round(dado * 10)], [30, -50]] : [[-30, 50], come ? [50, 168] : [40, -40]], maosNoRosto: !passa && come, rosto: { vira: passa ? -3 : 0, olha: passa ? 0 : -1, expr: passa ? 'serio' : 'choro', fala: passa && t % 5 < 2 } }, 15);
  const j = naCadeira(q, e.eu, 62, 148, { bracos: [[-30, 50], !passa && !come ? [50, 168] : [40, -40]], maosNoRosto: !passa && !come, rosto: { vira: 2, olha: passa ? 1 : 0, expr: passa ? 'vergonha' : 'sorriso' } });
  tampo(q, 44, 130, 102); prato(q, 66, 131, passa ? Math.round(dado * 3) : 3); prato(q, 122, 131, passa ? 3 - Math.round(dado * 1.4) : 3); if (!passa) { colher(q, j.maos[1][0], j.maos[1][1], !come); colher(q, jm.maos[1][0], jm.maos[1][1], come); } if (!passa) ovo(66, 125); ovo(122, 125);
  if (passa && dado > 0 && dado < 1) { const x = Math.round(118 - dado * 46); q.ret(x, 118 + Math.round(Math.sin(dado * Math.PI) * -6), 9, 3, 6); q.ret(x + 8, 117 + Math.round(Math.sin(dado * Math.PI) * -6), 8, 1, 4); }
  if (!passa && t > 20) coracao(q, 94, 100 - ((t >> 1) % 12), 16);
  toques.push(toque('eu', 62, 148, j, passa ? '(Ela sabia antes de eu terminar.)' : 'Ficou bom? Pode falar.'), toque(papel, 128, 148, jm, passa ? 'Essa frase é minha. Come.' : 'É a cebola. Está forte, essa cebola.'));
  return toques;
};

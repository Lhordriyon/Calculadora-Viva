import { escrever } from '../letras.ts';
import { objeto } from '../moveis.ts';
import { sorte, type Quadro } from '../quadro.ts';
import { adulto, alguem, balanco, carrinho, entre, gente, gota, grito, toque, vai, type Cenario, type Toque } from './pecas.ts';

const CHAO = 112;
/** O corredor do mercado: as prateleiras cheias, as etiquetas e o piso encerado. `anda` empurra tudo para o lado. */
export function corredor(q: Quadro, anda: number): void {
  q.ret(0, 0, q.w, CHAO, 20);
  q.ret(0, 0, q.w, 16, 5);
  for (let x = -((anda >> 1) % 50); x < q.w; x += 50) { q.ret(x + 8, 6, 30, 4, 6); q.ret(x + 8, 10, 30, 1, 20); }
  // as gôndolas: uma cor de fundo, três andares, e cada produto com a sua forma
  for (let m = Math.floor(anda / 62) - 1; m * 62 - anda < q.w; m++) {
    const x0 = m * 62 - anda;
    q.ret(x0, 22, 60, CHAO - 22, 3);
    q.ret(x0, 22, 60, 3, 16);
    q.ret(x0 + 60, 22, 2, CHAO - 22, 2);
    for (let n = 0; n < 4; n++) {
      const y = 28 + n * 21;
      q.ret(x0 + 1, y, 58, 18, 2);
      q.ret(x0, y + 18, 60, 3, 5);
      let i = 2;
      for (let p = 0; i < 53; p++) {
        const s = (a: string): number => sorte(`${m},${n},${p >> 1}`, a);
        const w = 5 + Math.floor(s('w') * 4);
        const h = 9 + Math.floor(s('h') * 7);
        const c = [[16, 15], [26, 25], [22, 21], [19, 18], [29, 21], [30, 1], [6, 4], [18, 16]][Math.floor(s('c') * 8)]!;
        const f = Math.floor(s('f') * 3);
        const x = x0 + i;
        const yy = y + 18 - h;
        if (f === 0) { q.ret(x, yy, w, h, c[0]!); q.ret(x + w - 1, yy, 1, h, c[1]!); q.ret(x + 1, yy + 3, w - 2, 3, 6); } // a caixa
        else if (f === 1) { q.ret(x, yy + 3, w, h - 3, c[0]!); q.ret(x + 1, yy, w - 3, 3, c[1]!); q.ret(x + 1, yy + 5, w - 2, 3, 20); q.ret(x + w - 1, yy + 3, 1, h - 3, c[1]!); } // a garrafa
        else { q.elipse(x + (w >> 1), y + 12, (w >> 1) + 0.5, 6, c[0]!); q.ret(x + 1, y + 11, w - 2, 3, 6); } // o pacote
        i += w + 1;
      }
      for (let e = 4; e < 56; e += 13) { q.ret(x0 + e, y + 18, 7, 3, 19); q.ret(x0 + e + 1, y + 19, 4, 1, 16); }
    }
  }
  for (let y = CHAO; y < q.h; y++) for (let x = 0; x < q.w; x++) {
    const d = (y - CHAO) / 6;
    const lin = Math.floor(Math.sqrt(d) * 2.6);
    const col = Math.floor((x - 100 + (anda % 48) * (1 + d / 6)) / (12 + d * 2) + 100);
    q.px(x, y, (lin + col) % 2 ? 6 : 5);
  }
  q.ret(0, CHAO, q.w, 1, 1); q.ret(0, CHAO + 1, q.w, 2, 4);
}
/** O expositor de chocolate, na altura exata dos olhos de quem tem três anos. */
function tentacao(q: Quadro, x: number, t: number, falta: boolean): void {
  objeto(q, x, 84, 28, 48, (o) => {
    o.ret(0, 0, 28, 48, 30); o.ret(0, 0, 28, 10, 19); escrever(o, 3, 2, 'CHOCO', 15);
    for (let n = 0; n < 3; n++) {
      o.ret(2, 12 + n * 12, 24, 10, 1);
      for (let k = 0; k < 4; k++) {
        if (falta && n === 1 && k === 2) continue;
        o.ret(3 + k * 6, 13 + n * 12, 4, 8, 13); o.ret(3 + k * 6, 16 + n * 12, 4, 5, [16, 27, 18][n]!); o.px(3 + k * 6, 13 + n * 12, 11);
      }
    }
  });
  if (!falta) { const b = (t >> 1) % 6; if (b < 3) { q.px(x + 16, 104 - b, 6); q.px(x + 18, 107, 20); q.ret(x + 15, 106, 1, 1, 20); } }
}
/** O caixa, com a fila que assiste. */
function fila(q: Quadro, t: number, olham: boolean): void {
  objeto(q, 158, 92, 46, 30, (o) => { o.ret(0, 6, 46, 24, 26); o.ret(0, 6, 46, 3, 1); o.ret(0, 9, 46, 2, 27); o.ret(8, 0, 12, 7, 2); o.ret(9, 1, 10, 4, 28); });
  const caixa = alguem('moca do caixa', 24, true, 'polo');
  const seu = alguem('senhor da fila', 66, false, 'social');
  const dona = alguem('dona da fila', 48, true, 'florido');
  const p = (k: number): { pisca: boolean; vira: number; expr?: 'susto' | 'riso' } => ({ pisca: (t + k) % 23 === 0, vira: olham ? -3 : 2, ...(olham && k === 7 ? { expr: 'susto' as const } : {}) });
  gente(q, caixa, { rosto: p(3), bracos: [[-20, 60], [20, -50]] }, 184, 108, false, 0);
  gente(q, seu, { rosto: p(11), bracos: [[-6, -4], [30, 120]] }, 160, 124, false, 10);
  gente(q, dona, { rosto: p(7), bracos: olham ? [[-30, 150], [10, 6]] : [[-6, 0], [8, 6]] }, 183, 131, false, 10);
}
export function chocolate(q: Quadro, x: number, y: number, mordido: boolean): void {
  objeto(q, x - 2, y - 8, 6, 9, (o) => { o.ret(0, 4, 6, 5, 16); o.ret(1, 6, 4, 1, 19); o.ret(0, 0, 6, 4, 13); o.px(1, 1, 11); if (mordido) { o.px(0, 0, 255); o.px(1, 0, 255); o.px(0, 1, 255); } });
}
/** O chocolate em volta da boca: três tons em nada, um bigode em tudo. */
function lambuzado(q: Quadro, [cx, cy]: readonly [number, number]): void {
  for (const [i, j, w] of [[-5, 5, 3], [3, 5, 3], [-4, 8, 2], [2, 9, 3], [-6, 3, 1], [6, 3, 1]] as const) q.ret(cx + i, cy + j, w, 1, 13);
}

/** A birra: o chão do mercado, o chocolate, a mãe e a fila inteira de testemunha. */
/** O segurança do Palácio, que aprendeu a olhar para o teto. */
const seguranca = (q: Quadro, t: number): void => { const j = gente(q, alguem('seguranca do palacio', 41, false, 'terno'), { bracosAtras: true, bracos: [[-20, 60], [20, -60]], rosto: { vira: 0, olha: -1, expr: 'serio', pisca: t % 23 === 0 } }, 160, 128, false, 8); q.ret(j.cabeca[0] - 7, j.cabeca[1] - 1, 15, 3, 0); };
export const birra: Cenario = (q, e) => {
  const { t } = e;
  const { papel, ap: mae } = adulto(e);
  const eu = { ...e.eu, estado: 'saudavel' as const };
  const toques: Toque[] = [];
  const esperneia = (x: number, forte: number): void => {
    const b = balanco(t, 1) * forte;
    const j = gente(q, eu, { tronco: -90, cabeca: -90, quadril: 5, pernas: [[115 + b * 30, 70 + b * 20], [75 - b * 30, 110 - b * 25]], bracos: [[-150 + b * 25, -170], [20 - b * 30, 60]], rosto: { expr: 'choro' } }, x, 143, false, 20);
    if (t % 6 < 4) grito(q, j.cabeca[0] - 2, j.cabeca[1] - 6, t);
    for (let k = 0; k < 3; k++) { const v = (t + k * 3) % 9; q.px(j.cabeca[0] + 2 - v, j.cabeca[1] - 4 - v + ((v * v) >> 3), 28); }
    toques.push({ x: x - 34, y: 113, w: 56, h: 34, quem: 'eu', fala: 'CHO-CO-LA-TEEE!' });
  };
  if (e.quando === 'antes' || (e.escolha === 0 && t < 16)) {
    const grita = e.quando === 'depois';
    corredor(q, 0);
    fila(q, t, true); if (e.marca('principe')) seguranca(q, t);
    tentacao(q, 42, t, false);
    carrinho(q, 132, 128, 0, false);
    const j = gente(q, mae, { bracos: [[-38, 52], [38, -52]], rosto: { vira: -3, olha: 1, expr: (t >> 4) % 3 === 2 ? 'vergonha' : 'raiva', pisca: t % 29 === 0 } }, 122, 130);
    toques.push(toque(papel, 122, 130, j, 'Levanta daí. Agora. Estou contando até três.'));
    esperneia(100, grita ? 1.5 : 1);
    return toques;
  }
  if (e.escolha === 0) {
    // venceu pelo grito: chocolate na mão, cara lambuzada, e a mãe que não olha para ninguém
    corredor(q, 0); fila(q, t, true); tentacao(q, 42, t, true);
    carrinho(q, 126, 140, 0, false);
    const jm = gente(q, mae, { bracos: [[-30, 168], [30, 40]], maosNoRosto: true, rosto: { vira: 2, expr: 'vergonha' } }, 116, 140);
    gota(q, 104, 78, t);
    toques.push(toque(papel, 116, 140, jm, 'Não olha para os lados. Só anda.'));
    const morde = t % 16 < 8;
    const je = gente(q, eu, { bracos: [[-10, 10], morde ? [70, 172] : [60, 110]], maosNoRosto: true, rosto: { vira: 1, expr: morde ? 'sorriso' : 'riso' } }, 84, 151);
    chocolate(q, je.maos[1][0], je.maos[1][1], true);
    lambuzado(q, [je.cabeca[0] + 1, je.cabeca[1]]);
    toques.push(toque('eu', 84, 151, je, 'Gostoso!'));
    return toques;
  }
  if (e.escolha === 1) {
    // a mãe vai embora; você corre; e o resto da compra é de dentro do carrinho
    const k = entre(t, 0, 14);
    const dentro = t >= 24;
    const anda = Math.max(0, t - 24) * 3;
    corredor(q, anda);
    if (!dentro) { fila(q, t, false); tentacao(q, 42, t, false); }
    const passo = balanco(t, 1);
    const xm = dentro ? 78 : Math.round(vai(100, 128, k));
    const jm = gente(q, mae, { lado: 1, tronco: 6, pernas: [[-22 * passo, -28 * passo], [22 * passo, 10 * passo]], bracos: [[62, 78], [56, 84]], rosto: { vira: 3, expr: dentro ? 'sorriso' : 'serio', pisca: t % 27 === 0 } }, xm, 144);
    toques.push(toque(papel, xm, 144, jm, dentro ? 'Arroz. Feijão. E você, quietinho aí.' : 'Tchau, hein? Eu vou indo.'));
    if (dentro) {
      let topo: Toque | null = null;
      carrinho(q, xm + 22, 144, t, true, () => {
        const j = gente(q, eu, { bracos: [[-130 + passo * 12, -160], [130 - passo * 12, 165]], rosto: { vira: 2, expr: 'riso' } }, xm + 36, 128 + (t % 4 === 0 ? -1 : 0), false, 0);
        topo = toque('eu', xm + 36, 128, j, 'Mais rápido!');
      });
      for (const [j, y] of [[0, 96], [5, 112], [11, 128]] as const) q.ret(((t * 7 + j * 30) % 60) - 20, y, 16, 1, 6);
      if (topo) toques.push(topo);
    } else {
      carrinho(q, xm + 22, 144, t, true);
      const xe = Math.round(vai(50, 96, entre(t, 6, 24)));
      if (t < 6) gente(q, eu, { pernasNaFrente: true, quadril: 4, pernas: [[-75, -60], [75, 60]], rosto: { vira: 3, expr: 'susto' } }, 78, 150);
      else { const j = gente(q, eu, { lado: 1, tronco: 14, pernas: [[-45 * passo, -70 * Math.abs(passo)], [45 * passo, 12]], bracos: [[70, 120], [95, 110]], rosto: { vira: 3, expr: 'susto' } }, xe, 151); toques.push(toque('eu', xe, 151, j, 'Peraí! Peraaaí!')); }
    }
    return toques;
  }
  // o chocolate escondido no short: primeiro ninguém viu; depois, chocolate derrete
  corredor(q, 0); tentacao(q, 42, t, true);
  if (t < 18) {
    fila(q, t, false);
    carrinho(q, 128, 138, 0, false);
    const jm = gente(q, mae, { rosto: { costas: true }, bracos: [[-20, -10], [60, 80]] }, 116, 138);
    toques.push(toque(papel, 116, 138, jm));
    const j = gente(q, eu, { bracos: [[-14, 30], [22, -40]], rosto: { vira: t % 10 < 5 ? -4 : 4, expr: 'foco' } }, 82, 151);
    if (t < 9) chocolate(q, j.maos[1][0], j.maos[1][1], false);
    toques.push(toque('eu', 82, 151, j, 'Eu? Nada.'));
  } else {
    fila(q, t, true);
    // ninguém viu: é a mãe que volta ao caixa e paga, e quem está no caixa só estende a mão
    const caixa = alguem('moca do caixa', 27, true, 'polo');
    const jc = gente(q, caixa, { lado: -1, bracos: [[-70, -84], [10, 6]], rosto: { vira: -2, olha: 1, expr: 'sorriso' } }, 142, 140); q.ret(jc.maos[0][0] - 7, jc.maos[0][1] - 3, 9, 5, 0); q.ret(jc.maos[0][0] - 6, jc.maos[0][1] - 2, 7, 3, 24);
    toques.push(toque('', 142, 140, jc, 'Precisa de sacola? …De um paninho?'));
    const jm = gente(q, mae, { lado: -1, tronco: -16, bracos: [[-30, -50], [-40, -60]], rosto: { vira: -3, olha: 1, expr: 'susto' } }, 112, 142);
    toques.push(toque(papel, 112, 142, jm, 'Moço, eu pago. Eu pago os dois.'));
    const j = gente(q, eu, { pernas: [[-16, -10], [16, 10]], bracos: [[-34, -30], [34, 30]], rosto: { vira: 2, expr: 'vergonha' } }, 82, 151);
    const y = j.pes[0][1];
    // a prova: a mancha que desce pela perna
    q.ret(79, y - 9, 7, 4, 13); q.ret(80, y - 5, 2, 3 + ((t >> 3) % 3), 13); q.ret(85, y - 5, 1, 4, 13); q.px(81, y - 9, 11); q.elipse(84, 153, 4, 1, 13);
    toques.push(toque('eu', 82, 151, j, 'Foi… a fralda.'));
  }
  return toques;
};

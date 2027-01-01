import { cabecaSolta, cabeloDeTras, faseDe, medidas, roupaPintada, troncoSolto, type Aparencia, type Gesto } from './gente.ts';
import { Quadro, VAZIO } from './quadro.ts';

/**
 * O corpo com juntas: a mesma pessoa de `gente.ts` (o rosto, o cabelo, a roupa) sentada, deitada, correndo, no colo.
 * Os ângulos são em graus. Braços e pernas: 0 é para baixo, 90 para a direita, 180 para cima, −90 para a esquerda.
 * Tronco: 0 é em pé, 90 é deitado com a cabeça para a direita.
 */
export interface Pose {
  tronco?: number;
  /** [ombro, cotovelo] do braço de trás (ou da esquerda) e do da frente (ou da direita). */
  bracos?: readonly [readonly [number, number], readonly [number, number]];
  /** [coxa, canela] da perna de trás (ou da esquerda) e da da frente. */
  pernas?: readonly [readonly [number, number], readonly [number, number]];
  /** De perfil, para a esquerda (−1) ou para a direita (1); 0 é de frente. */
  lado?: -1 | 0 | 1;
  /** A altura do quadril acima do chão; sem ela, o pé mais baixo encosta no chão. */
  quadril?: number;
  /** A cabeça em quartos de volta (90 deitada para a direita, −90 para a esquerda, 180 de ponta-cabeça). */
  cabeca?: 0 | 90 | -90 | 180;
  /** A cabeça tomba um pouco: pontos no alto, para a direita. */
  tomba?: number;
  /** O queixo fora do lugar do pescoço. */
  queixo?: readonly [number, number];
  rosto?: Gesto;
  descalco?: boolean;
  /** Nadando, no colo ou no alto: sem sombra no chão. */
  noAr?: boolean;
  /** Os braços passam por trás do corpo. */
  bracosAtras?: boolean;
  /** As pernas passam na frente do tronco (sentado de frente, agachado). */
  pernasNaFrente?: boolean;
  /** Os braços passam na frente da cabeça (mão no rosto). */
  maosNoRosto?: boolean;
}
export interface Juntas {
  maos: [[number, number], [number, number]];
  pes: [[number, number], [number, number]];
  cabeca: [number, number];
  topo: number;
}

const W = 130;
const H = 130;
const OX = 65;
const CHAO_Y = 104;
const sen = (g: number): number => Math.sin((g * Math.PI) / 180);
const cos = (g: number): number => Math.cos((g * Math.PI) / 180);

/** Cola a camada por cima, com uma linha escura onde ela passa na frente do que já estava desenhado. */
function por(q: Quadro, c: Quadro, borda = 0): void {
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
    const i = y * W + x;
    if (c.p[i] !== VAZIO) { q.p[i] = c.p[i]!; continue; }
    if (q.p[i] !== VAZIO && (c.p[i - 1] !== VAZIO || c.p[i + 1] !== VAZIO || c.p[i - W] !== VAZIO || c.p[i + W] !== VAZIO)) q.p[i] = borda;
  }
}
/** Um pedaço de membro: a cápsula entre dois pontos, com a sombra do lado de baixo. */
function gomo(q: Quadro, x0: number, y0: number, x1: number, y1: number, larg: number, cor: number, somb: number): void {
  const r = larg / 2;
  const dx = x1 - x0;
  const dy = y1 - y0;
  const n = dx * dx + dy * dy || 1;
  for (let y = Math.floor(Math.min(y0, y1) - r); y <= Math.max(y0, y1) + r; y++) for (let x = Math.floor(Math.min(x0, x1) - r); x <= Math.max(x0, x1) + r; x++) {
    const t = Math.max(0, Math.min(1, ((x - x0) * dx + (y - y0) * dy) / n));
    const ax = x - (x0 + dx * t);
    const ay = y - (y0 + dy * t);
    if (ax * ax + ay * ay <= r * r + 0.1) q.px(x, y, ax + ay > r * 0.75 ? somb : cor);
  }
}
/** Preenche o quadrilátero (a saia entre as duas coxas). */
function retalho(q: Quadro, p: readonly (readonly [number, number])[], cor: number, somb: number): void {
  const ys = p.map((a) => a[1]);
  for (let y = Math.floor(Math.min(...ys)); y <= Math.max(...ys); y++) {
    const xs: number[] = [];
    p.forEach((a, i) => {
      const b = p[(i + 1) % p.length]!;
      if ((a[1] <= y && b[1] > y) || (b[1] <= y && a[1] > y)) xs.push(a[0] + ((y - a[1]) * (b[0] - a[0])) / (b[1] - a[1]));
    });
    if (xs.length < 2) continue;
    const e = Math.round(Math.min(...xs));
    const d = Math.round(Math.max(...xs));
    q.ret(e, y, d - e + 1, 1, cor);
    q.ret(d - 1, y, 2, 1, somb);
  }
}

/** Desenha a pessoa na pose, com os pés no chão dado, e diz onde ficaram as mãos, os pés e a cabeça. */
export function posar(destino: Quadro, a: Aparencia, pose: Pose, x: number, chao: number, espelho = false): Juntas {
  const q = new Quadro(W, H);
  const k = medidas(a.idade);
  const f = faseDe(a.idade);
  const r = roupaPintada(a);
  const pele = 7 + a.pele;
  const somb = a.pele === 7 ? 0 : pele + 1;
  const lado = pose.lado ?? 0;
  const tr = pose.tronco ?? 0;
  const bracos = pose.bracos ?? [[-6, -4], [6, 4]];
  const pernas = pose.pernas ?? [[0, 0], [0, 0]];
  const larg = lado ? k.larg * 0.78 : k.larg;
  const coxa = Math.max(2.4, k.pernas * 0.5);
  const canela = Math.max(2, k.pernas - 2 - coxa);
  const bracoL = Math.max(4.2, k.tronco * 0.5);
  const wp = f === 0 ? 5 : k.larg <= 6 ? 4.6 : 5.4;
  const wb = f === 0 ? 3.6 : 4;

  // as pernas dizem a altura do quadril
  const perna = pernas.map(([c, n], i) => {
    const ox = lado ? (i ? 1 : -1) : (i ? 1 : -1) * (k.larg - 3.2);
    const j: [number, number] = [ox + sen(c) * coxa, cos(c) * coxa];
    return { ox, joelho: j, pe: [j[0] + sen(n) * canela, j[1] + cos(n) * canela] as [number, number], n };
  });
  const baixo = Math.max(...perna.map((p) => Math.max(p.pe[1] + 2, p.joelho[1] + 2)), 2);
  const qx = OX;
  const qy = CHAO_Y - (pose.quadril ?? baixo);
  const nx = qx + sen(tr) * k.tronco;
  const ny = qy - cos(tr) * k.tronco;

  const camada = (desenhar: (c: Quadro) => void, borda = 0): void => { const c = new Quadro(W, H); desenhar(c); por(q, c, borda); };
  const meiaPerna = r.corte === 'bebe' || r.baixo === 'calca' || r.baixo === 'longo' ? 1 : r.baixo === 'bermuda' ? 0.6 : 0;
  const desenhaPerna = (i: number): void => {
    const p = perna[i]!;
    camada((c) => {
      const cor = r.corte === 'bebe' ? r.cor : r.corBaixo;
      const cs = r.corte === 'bebe' ? r.sombra : r.sombraBaixo;
      const ax = qx + p.ox;
      const jx = qx + p.joelho[0];
      const jy = qy + p.joelho[1];
      const px = qx + p.pe[0];
      const py = qy + p.pe[1];
      gomo(c, jx, jy, px, py, wp - 0.6, meiaPerna === 1 ? cor : pele, meiaPerna === 1 ? cs : somb);
      gomo(c, ax, qy, jx, jy, wp, meiaPerna > 0 ? cor : pele, meiaPerna > 0 ? cs : somb);
      // o pé aponta para a frente de quem anda, ou para fora de quem está de frente
      const sap = pose.descalco ? pele : r.corte === 'bebe' ? r.detalhe : r.sapato;
      const ss = pose.descalco ? somb : sap === 6 ? 4 : sap;
      const dir = lado || (p.n > 25 ? 1 : p.n < -25 ? -1 : 0);
      if (dir) gomo(c, px, py, px + sen(p.n + 90 * dir) * 3.4, py + cos(p.n + 90 * dir) * 3.4, 3.4, sap, ss);
      else { c.ret(Math.round(px) - 2 - (i ? 0 : 1), Math.round(py) - 1, 6, 3, sap); c.ret(Math.round(px) - 2 - (i ? 0 : 1), Math.round(py) + 2, 6, 1, ss); }
    });
  };
  const maos: [[number, number], [number, number]] = [[0, 0], [0, 0]];
  const ombro = (i: number): [number, number] => {
    const d = (i ? 1 : -1) * (lado ? 1.5 : k.larg - 0.6);
    return [nx + cos(tr) * d - sen(tr) * 2.6, ny + sen(tr) * d + cos(tr) * 2.6];
  };
  const manga = r.corte === 'regata' ? 0 : r.corte === 'camiseta' || r.corte === 'vestido' || r.corte === 'colete' ? 0.8 : 2;
  const corManga = r.corte === 'colete' ? r.detalhe : r.cor;
  const desenhaBraco = (i: number): void => {
    const [o, c0] = bracos[i]!;
    const [ax, ay] = ombro(i);
    const jx = ax + sen(o) * bracoL;
    const jy = ay + cos(o) * bracoL;
    const mx = jx + sen(c0) * bracoL;
    const my = jy + cos(c0) * bracoL;
    maos[i] = [mx, my];
    camada((c) => {
      gomo(c, jx, jy, mx, my, wb - 0.4, manga >= 2 ? corManga : pele, manga >= 2 ? (r.corte === 'colete' ? 4 : r.sombra) : somb);
      gomo(c, ax, ay, jx, jy, wb, pele, somb);
      if (manga) gomo(c, ax, ay, ax + (jx - ax) * Math.min(1, manga), ay + (jy - ay) * Math.min(1, manga), wb + 0.4, corManga, r.corte === 'colete' ? 4 : r.sombra);
      gomo(c, mx, my, mx + sen(c0) * 1.2, my + cos(c0) * 1.2, wb, pele, somb);
    });
  };
  // O braço levantado passa na frente do cabelo; senão, some atrás da cabeça.
  const alto = (i: number): boolean => Math.abs(bracos[i]![0]) > 115;
  const gira = pose.cabeca ?? 0;
  const qxo = pose.queixo ?? [0, 0];
  const cabX = nx + sen(tr) * 1 + qxo[0];
  const cabY = ny - cos(tr) * 1 + qxo[1];
  const colaCabeca = (h: Quadro, borda: number): void => camada((c) => {
    for (let j = 0; j < h.h; j++) for (let i = 0; i < h.w; i++) {
      const v = h.p[j * h.w + i]!;
      if (v === VAZIO) continue;
      const dx = i - 22 + Math.round(((pose.tomba ?? 0) * (39 - j)) / 18);
      const dy = j - 39;
      const [u, w] = gira === 90 ? [-dy, dx] : gira === -90 ? [dy, -dx] : gira === 180 ? [-dx, -dy] : [dx, dy];
      c.px(Math.round(cabX) + u, Math.round(cabY) + w, v);
    }
  }, borda);

  if (!pose.rosto?.costas) colaCabeca(cabeloDeTras(a), 0);
  if (pose.bracosAtras) { desenhaBraco(0); desenhaBraco(1); } else if (lado) desenhaBraco(0);
  if (!pose.pernasNaFrente) { desenhaPerna(0); desenhaPerna(1); } else if (lado) desenhaPerna(0);
  if (r.baixo === 'saia' || r.baixo === 'longo') {
    const t = r.baixo === 'saia' ? 0.95 : 1;
    const ponta = (p: (typeof perna)[number]): [number, number] => (r.baixo === 'longo' ? [qx + p.pe[0], qy + p.pe[1] - 1] : [qx + p.ox + (p.joelho[0] - p.ox) * t, qy + p.joelho[1] * t]);
    const e = ponta(perna[0]!);
    const d = ponta(perna[1]!);
    camada((c) => retalho(c, [[qx - larg, qy - 1], [qx + larg, qy - 1], [Math.max(d[0], e[0]) + 3, Math.max(d[1], qy + 2)], [Math.min(d[0], e[0]) - 3, Math.max(e[1], qy + 2)]], r.corBaixo, r.sombraBaixo), r.sombraBaixo);
  }
  // o tronco: a roupa desenhada em pé, inclinada no ângulo da pose
  const tx = troncoSolto(a, pose.rosto?.costas);
  camada((c) => {
    const alcance = k.tronco + 6;
    for (let y = Math.floor(qy - alcance); y <= qy + alcance; y++) for (let xx = Math.floor(qx - alcance); xx <= qx + alcance; xx++) {
      const dx = xx - qx;
      const dy = y - qy;
      const u = dx * sen(tr) - dy * cos(tr);
      const v = (dx * cos(tr) + dy * sen(tr)) * (k.larg / larg);
      const linha = 3 + k.tronco - 1 - Math.round(u);
      if (linha < 0 || linha >= 3 + k.tronco || Math.abs(v) > k.larg + 1) continue;
      const cor = tx.ler(20 + Math.round(v), linha);
      if (cor !== VAZIO) c.px(xx, y, cor);
    }
  }, r.sombra);
  if (pose.pernasNaFrente) { if (!lado) desenhaPerna(0); desenhaPerna(1); }
  const naCara = (i: number): boolean => pose.maosNoRosto === true || alto(i);
  const frente = (cara: boolean): void => { for (const i of lado ? [1] : [0, 1]) if (naCara(i) === cara) desenhaBraco(i); };
  if (!pose.bracosAtras) frente(false);
  if (pose.rosto?.costas) colaCabeca(cabeloDeTras(a), 0);
  colaCabeca(cabecaSolta(a, pose.rosto ?? {}), 0);
  if (!pose.bracosAtras) frente(true);
  q.contorno();

  const esq = Math.round(x) - OX;
  const desce = Math.round(chao) - CHAO_Y;
  for (let y = 0; y < H; y++) for (let i = 0; i < W; i++) {
    const c = q.p[y * W + i]!;
    if (c !== VAZIO) destino.px(espelho ? Math.round(x) + OX - i : esq + i, desce + y, c);
  }
  const fora = ([mx, my]: readonly [number, number]): [number, number] => [Math.round(espelho ? x + OX - mx : x - OX + mx), Math.round(my + desce)];
  let topo = 0;
  while (topo < CHAO_Y && !q.p.subarray(topo * W, (topo + 1) * W).some((c) => c !== VAZIO)) topo++;
  const j: Juntas = { maos: [fora(maos[0]), fora(maos[1])], pes: [fora([qx + perna[0]!.pe[0], qy + perna[0]!.pe[1]]), fora([qx + perna[1]!.pe[0], qy + perna[1]!.pe[1]])], cabeca: fora([cabX + sen(tr) * 0, cabY - (gira === 0 ? 9 : 0)]), topo: CHAO_Y - topo };
  destino.cabecas?.push(j.cabeca);
  const pontas = [...j.maos, ...j.pes].map((a) => a[0]);
  destino.corpos?.push([Math.min(j.cabeca[0] - 15, ...pontas.map((a) => a - 5)), Math.max(j.cabeca[0] + 15, ...pontas.map((a) => a + 5))]);
  return j;
}

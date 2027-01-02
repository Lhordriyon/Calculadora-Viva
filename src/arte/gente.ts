import { Quadro, sorte, VAZIO } from './quadro.ts';
import { ROUPAS, type NomeRoupa, type Roupa } from './roupas.ts';

/** As fases do corpo: bebê, criança, adolescente, jovem, maduro, idoso e muito idoso. */
export const FASES = ['bebe', 'crianca', 'adolescente', 'jovem', 'maduro', 'idoso', 'muito_idoso'] as const;
export const ESTADOS = ['saudavel', 'doente', 'exausto', 'ferido', 'feliz', 'luto', 'preso', 'famoso'] as const;
export type Estado = (typeof ESTADOS)[number];

export interface Aparencia {
  /** 0 a 7, do mais claro ao mais escuro. */
  pele: number;
  rosto: number;
  cabelo: number;
  corCabelo: number;
  olhos: number;
  nariz: number;
  boca: number;
  barba: number;
  sardas: boolean;
  oculos: boolean;
  /** A queda da ladeira: no ano dela, o curativo e o gesso; depois, a cicatriz no queixo. */
  queda?: 'gesso' | 'cicatriz' | undefined;
  idade: number;
  mulher: boolean;
  roupa: NomeRoupa;
  /** A roupa de todo dia muda de cor de pessoa para pessoa. */
  tinta?: readonly [number, number] | undefined;
  estado: Estado;
  /** Os fios brancos que vão chegando: de 1 a 3, antes de a cabeça inteira ficar grisalha. */
  fios?: number;
  /** A casa está pesada: quem ficou sem trabalho, quem se foi. Ninguém ri no seu canto. */
  triste?: boolean;
}

export function faseDe(idade: number): number {
  return idade < 3 ? 0 : idade < 12 ? 1 : idade < 18 ? 2 : idade < 35 ? 3 : idade < 55 ? 4 : idade < 75 ? 5 : 6;
}

/** A meia largura do rosto, linha a linha, do alto da testa ao queixo. */
const ROSTOS = [
  [5, 7, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 8, 8, 7, 6, 4],
  [6, 8, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 9, 9, 7, 5],
  [7, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 8, 7],
  [6, 8, 9, 10, 10, 10, 10, 10, 9, 9, 9, 8, 8, 7, 6, 5, 4, 2],
  [5, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 7, 6, 5],
  [5, 7, 8, 8, 9, 9, 9, 10, 10, 10, 10, 9, 8, 8, 7, 6, 4, 3],
] as const;
/** Base, brilho e sombra de cada cor de cabelo. */
const CABELOS = [
  [1, 2, 0], [14, 13, 0], [13, 12, 14], [12, 11, 13], [11, 10, 12], [18, 19, 11], [19, 20, 10], [16, 17, 15], [30, 31, 1], [3, 4, 2], [5, 6, 4],
] as const;
export const COR_GRISALHO = 9;
export const COR_BRANCO = 10;
/** Quantas cores de cabelo nascem com a gente (as outras vêm da tinta ou da idade). */
export const CORES_DE_NASCENCA = 8;
export const N_CABELOS = 16;
/** A base, a luz e a sombra do cabelo, para quem é visto de costas. */
export const coresDoCabelo = (a: Aparencia): readonly number[] => CABELOS[a.corCabelo]!;
export const N_ROSTOS = ROSTOS.length;
const OLHOS = [1, 13, 11, 22, 26, 29] as const;

const CX = 20;
const CHAO = 71;
/** Pernas, tronco e recuo da cabeça por fase. */
const CORPO = [
  { pernas: 4, tronco: 8, larg: 6, cab: 0.86 },
  { pernas: 9, tronco: 11, larg: 6, cab: 0.92 },
  { pernas: 14, tronco: 14, larg: 7, cab: 1 },
  { pernas: 16, tronco: 16, larg: 8, cab: 1 },
  { pernas: 16, tronco: 16, larg: 9, cab: 1 },
  { pernas: 14, tronco: 16, larg: 9, cab: 1 },
  { pernas: 12, tronco: 15, larg: 8, cab: 1 },
] as const;

/** Pernas, tronco e ombro dos 3 aos 17: cresce todo ano, e estica de vez dos 12 aos 15. */
const CRESCE: readonly (readonly [number, number, number])[] = [
  [5, 8, 6], [5, 9, 6], [6, 9, 6], [7, 9, 6], [7, 10, 6], [8, 10, 6], [9, 10, 6], [9, 11, 6], [10, 11, 6],
  [12, 12, 6], [14, 12, 7], [15, 13, 7], [16, 14, 7], [16, 15, 8], [16, 16, 8],
];
/** As medidas do corpo na idade: a criança cresce ano a ano, e não de uma vez aos 12. */
export function medidas(idade: number): { pernas: number; tronco: number; larg: number } {
  const c = CRESCE[Math.floor(idade) - 3];
  return c ? { pernas: c[0], tronco: c[1], larg: c[2] } : CORPO[faseDe(idade)]!;
}

export interface Gesto {
  pisca?: boolean;
  /** 0 ou 1: o peito sobe. */
  respira?: number;
  /** Levanta o braço (o aceno de quem foi tocado). */
  acena?: boolean;
  fala?: boolean;
  /** Para onde o rosto vira: negativo à esquerda, positivo à direita (até 4 pontos). */
  vira?: number;
  /** Para onde olha: negativo para cima, positivo para baixo (até 2 pontos). */
  olha?: number;
  /** De costas: só o cabelo. */
  costas?: boolean;
  /** De perto, a criança tem rosto de criança: olho grande e mais baixo, sobrancelha curta, boca pequena. Aos 3 ela tinha o rosto dos 25. */
  miudo?: boolean;
  /** O que o rosto mostra neste instante, por cima do estado. */
  expr?: Expressao;
}
export const EXPRESSOES = ['sorriso', 'riso', 'susto', 'choro', 'raiva', 'foco', 'vergonha', 'dor', 'sono', 'lingua', 'serio'] as const;
export type Expressao = (typeof EXPRESSOES)[number];

/** A cabeça sozinha, em 44 × 52: o queixo fica em (22, 39). O corpo com juntas (corpo.ts) a põe onde a pose manda. */
export function cabecaSolta(a: Aparencia, g: Gesto = {}): Quadro {
  const q = new Quadro(44, 52);
  const pele = 7 + a.pele;
  cabeca(q, a, g, 22, 22, pele, a.pele === 7 ? 0 : pele + 1, ROUPAS[a.roupa], faseDe(a.idade));
  return q;
}
/** A bermuda é de criança: do sexto ano em diante, o uniforme e a listrada vêm com calça. */
function daIdade(a: Aparencia): Roupa {
  const r: Roupa = ROUPAS[a.roupa];
  return a.idade >= 12 && a.idade < 18 && (a.roupa === 'escolar' || a.roupa === 'listrada') ? { ...r, baixo: 'calca', corBaixo: 26, sombraBaixo: 25, sapato: a.roupa === 'escolar' ? 1 : 6 } : r;
}
/** A roupa como a pessoa a veste hoje, com a cor dela. */
export function roupaPintada(a: Aparencia): Roupa {
  const base: Roupa = daIdade(a);
  if (a.roupa === 'vestidinho' && a.tinta) return { ...base, cor: a.tinta[0], sombra: a.tinta[1], corBaixo: a.tinta[0], sombraBaixo: a.tinta[1] };
  return a.tinta && !base.cabeca ? { ...base, cor: a.tinta[0], sombra: a.tinta[1] } : base;
}
/** O tronco sozinho, sem braço nem perna, com o pescoço em cima: a textura que o corpo com juntas inclina. */
export function troncoSolto(a: Aparencia, costas = false): Quadro {
  const k = medidas(a.idade);
  const q = new Quadro(40, k.tronco + 6);
  const pele = 7 + a.pele;
  tronco(q, roupaPintada(a), k.larg, 3, 3 + k.tronco, pele, a.pele === 7 ? 0 : pele + 1, faseDe(a.idade), { costas }, a, false);
  return q;
}
/** O cabelo comprido que cai atrás dos ombros, no mesmo quadro da cabeça solta. */
export function cabeloDeTras(a: Aparencia): Quadro {
  const q = new Quadro(44, 52);
  atras(q, a, 22, 22);
  return q;
}

/** A pessoa de corpo inteiro, em 40 × 72, com os pés na última linha. */
export function pessoa(a: Aparencia, g: Gesto = {}): Quadro {
  const q = new Quadro(40, 73);
  const f = faseDe(a.idade);
  const k = medidas(a.idade);
  const pele = 7 + a.pele;
  const somb = a.pele === 7 ? 0 : pele + 1;
  const roupa: Roupa = roupaPintada(a);
  const sobe = g.respira ?? 0;
  const quadril = CHAO - k.pernas;
  const ombro = quadril - k.tronco - sobe;
  const curva = f === 6 ? 2 : 0;
  const cabTopo = ombro - 17;
  const cx = CX + curva;

  atras(q, a, cx, cabTopo);
  pernas(q, roupa, k.larg, quadril, k.pernas, pele, f);
  tronco(q, roupa, k.larg, ombro, quadril, pele, somb, f, g, a);
  if (a.queda === 'gesso') { const y = ombro + Math.round(k.tronco * 0.5); q.linha(cx - 4, ombro + 1, cx + 6, y, 27); q.ret(cx - 5, y, 12, 5, 6); q.ret(cx - 5, y + 4, 12, 1, 5); q.ret(cx - 3, y + 1, 2, 1, 16); q.ret(cx + 1, y + 2, 3, 1, 26); q.ret(cx + 7, y + 1, 2, 3, pele); }
  cabeca(q, a, g, cx, cabTopo, pele, somb, roupa, f);
  if (f === 6) {
    q.ret(6, ombro + 15, 1, CHAO - ombro - 15, 12);
    q.ret(4, ombro + 14, 4, 1, 12);
  }
  q.contorno();
  return q;
}

/** O retrato: a cabeça e os ombros, em 32 × 32, no fundo da cor que se pedir. */
export function retrato(a: Aparencia, g: Gesto = {}, fundo: number = VAZIO): Quadro {
  const f = faseDe(a.idade);
  const k = medidas(a.idade);
  const topo = CHAO - k.pernas - k.tronco - 17;
  // Quem é pequeno aparece mais embaixo no quadro: a cabeça sobe um pouco a cada fase, até os 12.
  const baixo = a.idade < 3 ? 5 : a.idade < 6 ? 4 : a.idade < 9 ? 3 : a.idade < 12 ? 2 : 0;
  const x = pessoa(a, f <= 1 ? { ...g, miudo: true } : g).recorte(4 + (f === 6 ? 2 : 0), topo - 6 - baixo, 32, 32);
  if (fundo === VAZIO) return x;
  const q = new Quadro(32, 32, fundo);
  q.colar(x, 0, 0);
  return q;
}

function pernas(q: Quadro, r: Roupa, larg: number, y: number, h: number, pele: number, f: number): void {
  const w = Math.max(3, larg - 2);
  if (r.corte === 'bebe') {
    q.ret(CX - 6, y - 1, 5, h, r.cor);
    q.ret(CX + 2, y - 1, 5, h, r.cor);
    q.ret(CX - 7, y + h - 2, 5, 3, r.detalhe);
    q.ret(CX + 3, y + h - 2, 5, 3, r.detalhe);
    return;
  }
  if (r.baixo === 'longo') {
    for (let j = 0; j < h; j++) {
      const m = larg - 1 + Math.round((j / h) * 4);
      q.ret(CX - m, y + j, m * 2 + 1, 1, r.corBaixo);
      q.px(CX - m + 3, y + j, r.sombraBaixo);
      q.ret(CX + m - 3, y + j, 3, 1, r.sombraBaixo);
    }
    q.ret(CX - larg, y + h, larg - 1, 1, r.sapato);
    q.ret(CX + 2, y + h, larg - 1, 1, r.sapato);
    return;
  }
  const calca = r.baixo === 'calca' ? h - 2 : r.baixo === 'bermuda' ? Math.ceil(h * 0.5) : 0;
  for (const [x, s] of [[CX - w, 0], [CX + 1, 1]] as const) {
    q.ret(x, y, w, h, pele);
    if (calca) {
      q.ret(x, y, w, calca, r.corBaixo);
      q.ret(s ? x + w - 1 : x + w - 1, y, 1, calca, r.sombraBaixo);
    }
    q.ret(x - (s ? 0 : 1), y + h - 2, w + 1, 3, r.sapato);
    if (f > 0) q.ret(x - (s ? 0 : 1), y + h, w + 1, 1, r.sapato === 6 ? 4 : r.sapato);
  }
  q.ret(CX, y, 1, 2, r.sombraBaixo);
  if (r.baixo === 'saia') for (let j = 0; j < Math.ceil(h * 0.55); j++) {
    const m = larg - 1 + Math.round(j * 0.5);
    q.ret(CX - m, y + j, m * 2 + 1, 1, r.corBaixo);
    q.ret(CX + m - 2, y + j, 2, 1, r.sombraBaixo);
    if (r.extra === 'flor' && j % 3 === 1) for (let i = -m + 1 + (j % 2); i < m - 1; i += 4) q.px(CX + i, y + j, r.detalhe);
  }
}

function tronco(q: Quadro, r: Roupa, larg: number, y0: number, y1: number, pele: number, somb: number, f: number, g: Gesto, a: Aparencia, comBracos = true): void {
  const h = y1 - y0;
  const cor = r.cor;
  const s = r.sombra;
  const manga = r.corte === 'regata' ? 0 : r.corte === 'camiseta' || r.corte === 'vestido' || r.corte === 'colete' ? Math.round(h * 0.35) : h - 3;
  const corManga = r.corte === 'colete' ? r.detalhe : cor;
  // o pescoço
  q.ret(CX - 3 + (f === 6 ? 1 : 0), y0 - 2, 7, 4, somb);
  // os braços
  const braco = (lado: -1 | 1, alto: boolean): void => {
    const x = lado < 0 ? CX - larg - 3 : CX + larg;
    if (alto) {
      for (let j = 0; j < h - 4; j++) q.ret(x + lado * Math.round(j * 0.35), y0 + 3 - j, 4, 1, j < manga ? corManga : pele);
      q.ret(x + lado * Math.round((h - 4) * 0.35), y0 + 6 - h, 4, 3, pele);
      return;
    }
    q.ret(x, y0 + 2, 4, h - 2, pele);
    if (manga) {
      q.ret(x, y0 + 2, 4, manga - 1, corManga);
      q.ret(lado < 0 ? x + 1 : x, y0 + 1, 3, 1, corManga);
      q.ret(lado < 0 ? x + 3 : x, y0 + 3, 1, manga - 2, r.corte === 'colete' ? 4 : s);
    }
    q.ret(x, y1 - 1, 4, 3, pele);
    q.px(lado < 0 ? x + 3 : x, y1 + 1, somb);
  };
  if (comBracos) {
    braco(-1, false);
    braco(1, g.acena === true);
  }
  // o corpo
  for (let j = 0; j < h; j++) {
    const m = larg - (j === 0 ? 2 : j === 1 ? 1 : 0) - (a.mulher && f >= 2 && f < 6 && j > 5 && j < h - 4 ? 1 : 0);
    q.ret(CX - m, y0 + j, m * 2 + 1, 1, cor);
    q.ret(CX + m - 1, y0 + j, 2, 1, s);
    if (j > h - 3) q.ret(CX - m, y0 + j, 1, 1, s);
  }
  const meio = (x: number, y: number, w: number, hh: number, c: number): void => q.ret(CX + x, y0 + y, w, hh, c);
  // De costas não há decote, botão nem cordão: só a listra, que dá a volta, e o capuz do moletom.
  if (g.costas) {
    if (r.extra === 'listras') for (let j = 3; j < h; j += 3) meio(-larg + 1, j, larg * 2 - 2, 1, r.detalhe);
    if (r.corte === 'moletom') { meio(-4, 0, 9, 4, s); meio(-3, 4, 7, 1, s); }
    return;
  }
  switch (r.corte) {
    case 'camiseta': case 'regata': case 'vestido':
      meio(-3, 0, 7, 1, pele); meio(-2, 1, 5, 1, pele); break;
    case 'camisa': case 'farda':
      meio(-3, 0, 3, 2, r.corte === 'farda' ? s : 6); meio(1, 0, 3, 2, r.corte === 'farda' ? s : 6); meio(0, 1, 1, 1, pele);
      for (let j = 4; j < h - 1; j += 3) meio(0, j, 1, 1, s);
      if (r.corte === 'farda') { meio(-6, 5, 4, 3, s); meio(3, 5, 3, 3, s); meio(-larg + 1, h - 2, larg * 2 - 1, 2, 0); meio(-1, h - 2, 3, 2, r.detalhe); }
      break;
    case 'terno': case 'jaleco':
      for (let j = 0; j < (r.corte === 'jaleco' ? h : 9); j++) { const m = r.corte === 'jaleco' ? 2 : Math.max(0, 3 - (j >> 1)); meio(-m, j, m * 2 + 1, 1, r.corte === 'jaleco' ? r.detalhe : 6); meio(-m - 1, j, 1, 1, s); meio(m + 1, j, 1, 1, s); }
      meio(-6, h - 6, 3, 1, s); meio(4, h - 6, 3, 1, s); break;
    case 'moletom':
      meio(-4, 0, 9, 2, s); meio(-2, 0, 5, 1, pele); meio(-2, 2, 1, 3, 6); meio(2, 2, 1, 3, 6); meio(-4, h - 6, 9, 4, s); break;
    case 'macacao':
      meio(-larg, 0, larg * 2 + 1, 5, r.detalhe); meio(-3, 0, 7, 1, pele); meio(-5, 0, 2, 5, cor); meio(4, 0, 2, 5, cor); meio(-3, 7, 6, 4, s); meio(-5, 4, 2, 1, 19); meio(4, 4, 2, 1, 19); break;
    case 'colete':
      meio(-2, 0, 5, 5, r.detalhe); meio(-1, 0, 3, 1, pele); if (r.cabeca === 'capacete') { meio(-larg, 6, larg * 2, 2, 20); } else for (let j = 5; j < h; j += 3) meio(0, j, 1, 1, 19); break;
    case 'bebe':
      meio(-2, 0, 5, 1, pele); meio(0, 3, 1, 1, r.detalhe); meio(0, 6, 1, 1, r.detalhe); break;
    case 'manto':
      meio(-4, 0, 9, 3, r.detalhe); meio(-1, 0, 3, h, s); meio(-larg, 0, 2, h, r.detalhe === 19 ? 6 : s); break;
    case 'traje':
      meio(-4, 0, 9, 2, 3); meio(-3, 5, 7, 5, 3); meio(-2, 6, 2, 1, 16); meio(1, 6, 2, 1, 23); meio(-2, 8, 5, 1, r.detalhe); break;
  }
  switch (r.extra) {
    case 'gravata': meio(0, 1, 1, 9, r.corte === 'farda' ? 1 : r.detalhe === 6 ? 16 : r.detalhe); meio(-1, 2, 3, 1, r.corte === 'farda' ? 1 : r.detalhe === 6 ? 16 : r.detalhe); meio(-1, 7, 3, 2, r.corte === 'farda' ? 1 : r.detalhe === 6 ? 16 : r.detalhe); break;
    case 'listras': for (let j = 3; j < h; j += 3) meio(-larg + 1, j, larg * 2 - 2, 1, r.detalhe); break;
    case 'xadrez': for (let j = 3; j < h; j += 4) meio(-larg + 1, j, larg * 2 - 2, 1, r.detalhe); for (let i = -larg + 2; i < larg; i += 4) for (let j = 3; j < h; j++) if (j % 2) meio(i, j, 1, 1, 1); break;
    case 'cracha': meio(-2, 1, 1, 6, 16); meio(-4, 7, 4, 4, 6); meio(-3, 8, 2, 1, 26); break;
    case 'colar': meio(-3, 1, 1, 1, 19); meio(3, 1, 1, 1, 19); meio(-2, 2, 5, 1, 19); meio(0, 3, 1, 2, 28); break;
    case 'faixa': for (let j = 0; j < h; j++) { const x = -larg + 2 + Math.round((j / h) * (larg * 2 - 4)); meio(x, j, 1, 1, 22); meio(x + 1, j, 1, 1, 19); meio(x + 2, j, 1, 1, 22); } break;
    case 'medalhas': for (let i = 0; i < 3; i++) { meio(-6 + i * 2, 4, 1, 1, [16, 26, 22][i]!); meio(-6 + i * 2, 5, 1, 2, 19); } break;
    case 'numero': meio(-1, 4, 1, 5, r.detalhe); meio(1, 4, 3, 5, r.detalhe); meio(2, 5, 1, 3, cor); break;
    case 'escudo': meio(-5, 4, 3, 3, r.detalhe); meio(-larg + 1, 0, 3, 1, r.detalhe); meio(larg - 3, 0, 3, 1, r.detalhe); break;
    case 'flor': if (r.corte === 'terno') { meio(-5, 4, 2, 2, 16); } else if (r.corte === 'vestido') for (let j = 4; j < h; j += 4) for (let i = -larg + 2 + (j % 3); i < larg - 1; i += 5) meio(i, j, 1, 1, r.detalhe); else { meio(-3, 5, 1, 1, r.detalhe); meio(3, 6, 1, 1, r.detalhe); } break;
    case 'avental': meio(-5, 5, 11, h - 5, 5); meio(-5, 5, 11, 1, 16); break;
    case 'remendo': meio(-4, h - 6, 4, 3, r.detalhe); meio(3, 4, 1, 3, s); break;
    case 'brilho': for (let j = 2; j < h; j += 3) for (let i = -larg + 1 + (j % 4); i < larg; i += 4) if (Math.abs(i) > 2) meio(i, j, 1, 1, r.detalhe); break;
    case 'estetoscopio': meio(-3, 0, 1, 6, 1); meio(3, 0, 1, 5, 1); meio(-3, 6, 3, 1, 1); meio(0, 7, 2, 2, 4); break;
    case 'mochila': meio(-5, 0, 2, h - 2, 1); meio(4, 0, 2, h - 2, 1); break;
    case 'grade': meio(-larg + 1, 5, larg * 2 - 2, 3, 6); for (let i = -4; i < 5; i += 2) meio(i, 6, 1, 1, 1); break;
  }
}

/** O olho de cada expressão; devolve falso quando é o de sempre. */
function olhoDaExpressao(q: Quadro, e: Expressao, x: number, y: number, l: number, longe: number, cor: number, risco: number): boolean {
  const w = 4 - longe;
  const x0 = l > 0 && longe ? x : x + (l < 0 ? longe : 0);
  switch (e) {
    case 'riso': // fechado para cima, de tanto rir
      q.ret(x0 + 1, y + 1, w - 2, 1, risco); q.px(x0, y + 2, risco); q.px(x0 + w - 1, y + 2, risco); return true;
    case 'choro': case 'dor': // apertado
      q.ret(x0, y + 2, w, 1, risco); q.px(l < 0 ? x0 : x0 + w - 1, y + 1, risco);
      if (e === 'choro') { q.ret(x0 + 1, y + 3, 1, 4, 28); q.px(x0 + 2, y + 4, 27); q.px(x0 + 1, y + 7, 28); }
      return true;
    case 'sono': q.ret(x0, y + 3, w, 1, risco); q.px(x0, y + 2, risco); return true;
    case 'susto': // arregalado, com a pupila pequena
      q.ret(x0, y - 1, w, 6, 6); q.ret(x0, y - 2, w, 1, risco); q.ret(x0 + (w > 3 ? 1 : 0), y + 1, 2, 2, 0); return true;
    case 'vergonha': // olha para baixo
      q.ret(x0, y + 1, w, 1, risco); q.ret(x0, y + 2, w, 2, 6); q.ret(x0 + 1, y + 3, 2, 1, cor); return true;
    case 'foco': case 'raiva':
      q.ret(x0, y + 1, w, 3, 6); q.ret(x0, y + 1, w, 1, risco); q.ret(l < 0 ? x0 + 1 : x0 + (w > 3 ? 1 : 0), y + 2, 2, 2, cor); q.px(l < 0 ? x0 + 1 : x0 + 1, y + 2, 0); return true;
    default: {
      if (!longe) return false;
      q.ret(x0, y, w, 4, 6); q.ret(x0, y, w, 1, risco); q.ret(x0 + 1, y + 1, 2, 3, cor); q.ret(x0 + 1, y + 2, 1, 1, 0); return true;
    }
  }
}
function sobrancelha(q: Quadro, e: Expressao, x: number, y: number, l: number, longe: number, c: number): void {
  const w = 4 - longe;
  const fora = l < 0 ? x : x + w - 1;
  const dentro = l < 0 ? x + w - 1 : x;
  if (e === 'susto') return q.ret(x, y - 4, w, 1, c);
  if (e === 'raiva' || e === 'foco') { q.ret(x, y - 1, w, 1, c); q.px(fora, y - 1, VAZIO === 255 ? q.ler(fora, y - 3) : c); q.px(fora, y - 2, c); return; }
  if (e === 'choro' || e === 'dor' || e === 'vergonha') { q.ret(Math.min(x + 1, x + w - 2), y - 2, 2, 1, c); q.px(dentro, y - 3, c); q.px(fora, y - 1, c); return; }
  q.ret(x, y - 2 - (e === 'riso' ? 1 : 0), w, 1, c);
}
function bocaDaExpressao(q: Quadro, e: Expressao, cx: number, by: number, labio: number): void {
  switch (e) {
    case 'sorriso': q.ret(cx - 2, by, 5, 1, labio); q.px(cx - 3, by - 1, labio); q.px(cx + 3, by - 1, labio); return;
    case 'riso': q.ret(cx - 4, by - 1, 9, 1, 15); q.ret(cx - 3, by, 7, 1, 6); q.ret(cx - 3, by + 1, 7, 1, 15); q.ret(cx - 2, by + 2, 5, 1, 17); q.ret(cx - 1, by + 3, 3, 1, 15); return;
    case 'susto': q.ret(cx - 1, by - 1, 3, 1, 15); q.ret(cx - 2, by, 5, 2, 0); q.ret(cx - 1, by + 2, 3, 1, 15); return;
    case 'choro': q.ret(cx - 3, by, 7, 1, 15); q.ret(cx - 3, by + 1, 7, 2, 0); q.ret(cx - 2, by + 2, 5, 1, 17); q.px(cx - 4, by + 2, 15); q.px(cx + 4, by + 2, 15); return;
    case 'dor': for (let i = -3; i <= 3; i++) q.px(cx + i, by + (i & 1 ? 1 : 0), labio); return;
    case 'raiva': q.ret(cx - 3, by, 7, 2, 6); q.ret(cx - 3, by - 1, 7, 1, 15); q.ret(cx - 3, by + 2, 7, 1, 15); q.px(cx - 1, by, 4); q.px(cx + 1, by + 1, 4); return;
    case 'lingua': q.ret(cx - 2, by, 5, 1, labio); q.ret(cx + 1, by + 1, 3, 2, 17); q.px(cx + 2, by + 3, 17); return;
    case 'vergonha': q.ret(cx - 1, by, 3, 1, labio); q.px(cx + 2, by + 1, labio); return;
    case 'sono': q.ret(cx - 1, by, 3, 2, 15); return;
    default: q.ret(cx - 2, by, 5, 1, labio);
  }
}

/** A nuca: o cabelo cobre a cabeça até o pescoço, e o chapéu continua lá. */
function deCostas(q: Quadro, a: Aparencia, cx: number, y: number, meia: (j: number) => number, r: Roupa, f: number, somb: number): void {
  const [b, l, s] = CABELOS[a.corCabelo]!;
  const raso = a.cabelo === 0;
  const ate = f === 0 ? 6 : raso ? 9 : a.cabelo === 1 || a.cabelo === 4 || a.cabelo === 12 ? 13 : 15;
  const folga = a.cabelo === 11 ? 3 : a.cabelo === 10 || a.cabelo === 13 ? 2 : 1;
  for (let j = f === 0 ? -1 : -3; j <= ate; j++) {
    const m = (j < 0 ? Math.max(3, meia(0) + 1 + j * 2) : meia(j)) + (raso ? 0 : folga) - (j === ate ? 2 : 0);
    q.ret(cx - m, y + j, m * 2 + 1, 1, b);
    q.ret(cx + m - 2, y + j, 3, 1, s);
    if (j > 1 && j < ate - 1 && j % 3 === 0) q.ret(cx - m + 2, y + j, 2, 1, l);
  }
  // As mechas descem, cada uma do seu tamanho, e a barra do cabelo não é reta: lisa, a nuca lia como capacete.
  if (!raso && f > 0) {
    const crespo = a.cabelo === 10 || a.cabelo === 11;
    for (let j = -1; j < ate; j++) for (let i = -9; i <= 7; i++) {
      if (Math.abs(i) > meia(Math.max(0, j)) - 1) continue;
      if (crespo ? (i * 2 + j * 3) % 7 === 0 : (a.cabelo !== 8 || j < 4) && (i + 9) % 4 === 1 && j > (a.cabelo === 8 ? 0 : 2) + ((i + 9) % 3) && j < ate - ((i + 9) % 5)) q.px(cx + i, y + j, crespo && (i + j) % 2 ? l : s);
    }
    for (let i = -7; i <= 7; i++) if (Math.abs(i) < meia(Math.min(ate, 17)) - 1 && (i + 9) % 4 > 1) q.px(cx + i, y + ate + 1, i > 2 ? s : b);
  }
  q.ret(cx - 5, y - 2, 6, 1, l);
  q.ret(cx - 4, y + 16, 9, 2, somb);
  if (a.cabelo === 9) { q.elipse(cx, y - 5, 5, 4, b); q.linha(cx - 3, y - 7, cx, y - 8, l); }
  if (a.cabelo === 8) { q.ret(cx - 2, y + 4, 5, 2, 16); for (let j = 6; j < 24; j++) q.ret(cx - 2 + Math.round(Math.sin(j / 5)), y + j, j > 20 ? 3 : 5, 1, j % 5 === 0 ? s : b); }
  if (a.cabelo === 6 || a.cabelo === 7) for (let j = 12; j < 27; j++) { const m = 9 - (j > 24 ? 2 : 0); q.ret(cx - m, y + j, m * 2 + 1, 1, b); q.ret(cx + m - 2, y + j, 3, 1, s); for (let i = -6; i <= 4; i += 4) if (j < 24 + (i & 3)) q.px(cx + i, y + j, s); }
  if (a.cabelo === 12) for (const d of [-1, 1]) for (let j = 8; j < 26; j++) q.ret(cx + d * 8 - 1, y + j, 3, 1, j === 24 ? 19 : j % 3 === 0 ? s : b);
  chapeu(q, r, cx, y);
}

/** O cabelo comprido que fica atrás do corpo. */
function atras(q: Quadro, a: Aparencia, cx: number, y: number): void {
  const [b, , s] = CABELOS[a.corCabelo]!;
  const v = a.cabelo;
  if (faseDe(a.idade) === 0) return;
  if (v === 6 || v === 7) for (let j = 4; j < 28; j++) {
    const m = 10 + (v === 7 ? (j % 6 < 3 ? 1 : 0) : 0) - (j > 25 ? 2 : 0);
    q.ret(cx - m, y + j, m * 2 + 1, 1, j > 17 ? s : b);
  }
  if (v === 8) for (let j = 2; j < 22; j++) { const x = cx + 9 + Math.round(Math.sin(j / 5) * 3); q.ret(x, y + j, j > 18 ? 2 : 4, 1, j % 5 === 0 ? s : b); }
  if (v === 11) q.elipse(cx, y + 5, 14, 12, b);
  if (v === 5) q.ret(cx - 10, y + 5, 21, 12, s);
}

function cabeca(q: Quadro, a: Aparencia, g: Gesto, cx: number, y: number, pele: number, somb: number, r: Roupa, f: number): void {
  const forma = ROSTOS[a.rosto]!;
  const n = forma.length;
  const doente = a.estado === 'doente';
  const base = pele;
  const meia = (j: number): number => forma[j]! + (f <= 1 && j > 8 && j < 16 ? 1 : 0);
  // as orelhas
  const vira = g.costas ? 0 : (g.vira ?? 0);
  for (const l of [-1, 1]) if (l * vira < 2) { q.ret(cx + l * (meia(9) + 1) - (l < 0 ? 0 : 0), y + 8, 1, 4, l > 0 ? somb : base); }
  for (let j = 0; j < n; j++) {
    const m = meia(j);
    q.ret(cx - m, y + j, m * 2 + 1, 1, base);
    q.ret(cx + m - (j > 11 ? 2 : 1), y + j, j > 11 ? 3 : 2, 1, somb);
    if (j === n - 1) q.ret(cx - m, y + j, m * 2 + 1, 1, somb);
  }
  if (g.costas) return deCostas(q, a, cx, y, meia, r, f, somb);
  const cabX = cx;
  const miudo = g.miudo === true && !g.expr;
  const oy = y + (miudo ? 9 : 8) + (g.olha ?? 0);
  const olho = OLHOS[a.olhos]!;
  const expr = g.expr;
  // Virado, o rosto anda para o lado e o olho de longe estreita.
  cx = cabX + vira;
  const cansado = a.estado === 'exausto' || doente;
  const by0 = oy + 6;
  const triste = a.estado === 'luto' || a.estado === 'preso';
  const contente = a.estado === 'feliz' || a.estado === 'famoso';
  for (const l of [-1, 1] as const) {
    const ex = cx + l * 5 - 1;
    const longe = l * vira >= 2 ? 1 : 0;
    if (expr && olhoDaExpressao(q, expr, ex - (l < 0 ? 1 : 0), oy, l, longe, olho, a.pele > 5 ? 0 : 1)) {
      // a expressão já desenhou o olho
    } else if (miudo && !g.pisca) {
      // Redondo e escuro, com o branco só no canto de fora e o brilho no alto: os dois olham para a frente.
      const alto = cansado ? 1 : 0;
      q.ret(ex - (l < 0 ? 1 : 0), oy + 2, 4, 2, 6);
      q.ret(ex, oy + alto, 3, 5 - alto, a.pele > 5 ? 0 : 1);
      // A íris só aparece quando é clara: escura, na linha de baixo, lia como olheira.
      if (a.olhos >= 3) q.ret(ex, oy + 3, 3, 1, olho);
      q.px(ex + 1, oy + 1 + alto, 6);
    } else if (g.pisca) {
      q.ret(ex - (l < 0 ? 1 : 0), oy + 2, 4, 1, a.pele > 5 ? 0 : 1);
    } else {
      const alto = cansado ? 1 : 0;
      q.ret(ex - (l < 0 ? 1 : 0), oy + alto, 4, 4 - alto, 6);
      q.ret(ex - (l < 0 ? 1 : 0), oy + alto, 4, 1, a.pele > 5 ? 0 : 1);
      q.ret(ex + (l < 0 ? 0 : 0), oy + 1, 2, 3, olho);
      q.ret(ex, oy + 2, 2, 1, 0);
      q.px(ex, oy + 1, cansado ? olho : 6);
      if (a.mulher && f >= 2) q.px(l < 0 ? ex - 2 : ex + 4, oy + alto, 1);
    }
    if (cansado) q.ret(ex - (l < 0 ? 1 : 0), oy + 4, 4, 1, a.pele > 5 ? 0 : somb);
    // a sobrancelha
    const [sob] = f >= 5 && a.corCabelo >= COR_GRISALHO ? [4] : [CABELOS[a.corCabelo]![2] === 0 ? 0 : CABELOS[a.corCabelo]![0]];
    const cs = a.pele > 5 && sob !== undefined && sob > 11 ? 0 : sob!;
    const cai = !expr && (triste || cansado) ? 1 : 0;
    if (expr) sobrancelha(q, expr, ex - (l < 0 ? 1 : 0), oy, l, longe, cs);
    else if (miudo) q.ret(ex, oy - 2, 2, 1, cs);
    else q.ret(ex - (l < 0 ? 1 : 0), oy - 2, 4, 1, cs);
    if (cai) { q.px(l < 0 ? ex - 1 : ex + 3, oy - 2, base); q.px(l < 0 ? ex - 1 : ex + 3, oy - 1, cs); }
    if (!a.mulher && f >= 3) q.ret(ex, oy - 3, 2, 1, cs);
    // as bochechas
    if (f <= 1 || contente || (a.mulher && f < 5)) q.ret(cx + l * 7 - (l < 0 ? 0 : 1), oy + 5, 2, 1, a.pele > 4 ? 15 : 17);
    if (f >= 5) { q.ret(cx + l * 8 - (l < 0 ? 0 : 1), oy + 1, 1, 2, somb); q.px(cx + l * 4, oy + 5, somb); q.px(cx + l * 5, oy + 6, somb); }
    if (f === 6) { q.ret(cx + l * 6 - 1, oy + 4, 3, 1, somb); q.px(cx + l * 6, oy + 7, somb); }
    if (f === 4) { q.ret(cx + l * 4 - (l < 0 ? 1 : 0), oy + 5, 2, 1, somb); q.px(cx + l * 4, by0, somb); }
  }
  if (f >= 4 && a.cabelo !== 4) q.ret(cx - 3, y + 5, 7, 1, somb);
  if (f >= 5) { q.ret(cx - 4, y + 4, 9, 1, somb); if (f === 6) q.ret(cx - 3, y + 2, 7, 1, somb); }
  if (a.sardas) for (const [i, j] of [[-7, 4], [-5, 5], [-8, 5], [4, 4], [6, 5], [7, 4]] as const) q.px(cx + i, oy + j, somb);
  // o nariz
  const nh = [2, 3, 2, 3, 1][a.nariz % 5]!;
  if (f === 0 || miudo) q.px(cx, oy + 4, somb);
  else { q.ret(cx, oy + 5 - nh, 1, nh, somb); q.ret(cx - (a.nariz % 2), oy + 5, 1 + (a.nariz % 3 === 0 ? 1 : 2), 1, somb); }
  // a boca
  const by = oy + 7;
  const labio = a.mulher && f >= 2 ? 16 : a.pele > 4 ? 14 : 15;
  if (expr && !g.fala) bocaDaExpressao(q, expr, cx, by, labio);
  else if (g.fala) { q.ret(cx - 2, by, 5, 2, 15); q.ret(cx - 1, by, 3, 1, 6); }
  else if (contente) { q.ret(cx - 3, by, 7, 1, 15); q.ret(cx - 2, by + 1, 5, 1, 6); q.px(cx - 4, by - 1, 15); q.px(cx + 4, by - 1, 15); q.ret(cx - 1, by + 2, 3, 1, 15); }
  else if (triste || cansado) { q.ret(cx - 2, by, 5, 1, labio); q.px(cx - 3, by + 1, labio); q.px(cx + 3, by + 1, labio); }
  else if (miudo) { q.ret(cx - 1, by - 1, 3, 1, labio); if (a.boca === 0) q.px(cx + 2, by - 2, labio); }
  else if (a.boca === 0) { q.ret(cx - 2, by, 5, 1, labio); q.px(cx + 3, by - 1, labio); }
  else if (a.boca === 1) { q.ret(cx - 2, by, 4, 1, labio); if (a.mulher) q.ret(cx - 1, by + 1, 3, 1, 17); }
  else { q.ret(cx - 2, by, 5, 1, labio); q.px(cx - 3, by - 1, labio); q.px(cx + 3, by - 1, labio); }
  if (a.queda === 'cicatriz') { q.px(cx - 4, y + n - 3, 17); q.px(cx - 3, y + n - 2, 6); q.px(cx - 2, y + n - 2, 17); q.px(cx - 4, y + n - 2, 6); }
  if (a.queda === 'gesso') { q.ret(cx - 4, y + n - 3, 8, 3, 8); q.ret(cx - 1, y + n - 3, 2, 3, 6); }
  // a barba
  if (!a.mulher && f >= 3 && a.barba) {
    const cb = CABELOS[a.corCabelo]![0];
    if (a.barba === 1) { const t = a.pele >= 6 ? 0 : a.pele + 9; q.ret(cx - 5, by - 1, 11, 1, t); q.ret(cx - 6, by, 3, 2, t); q.ret(cx + 4, by, 3, 2, t); q.ret(cx - 5, by + 2, 11, 1, t); }
    if (a.barba >= 2) q.ret(cx - 3, by - 1, 7, 1, cb);
    if (a.barba === 3) { for (let j = 13; j < n; j++) { const m = meia(j); q.ret(cx - m, y + j, 3, 1, cb); q.ret(cx + m - 2, y + j, 3, 1, cb); } q.ret(cx - 5, by + 2, 11, 2, cb); q.ret(cx - 3, y + n, 7, 1, cb); }
    if (a.barba === 4) q.ret(cx - 2, by + 2, 5, 3, cb);
  }
  const rx = cx;
  cx = cabX;
  cabelo(q, a, cx, y, meia, f);
  if ((a.oculos || f === 6) && a.estado !== 'famoso') for (const l of [-1, 1]) { const cx = rx; const x = cx + l * 5 - 3; q.ret(x, oy - 1, 6, 1, 1); q.ret(x, oy + 4, 6, 1, 1); q.ret(x - (l < 0 ? 0 : 0), oy, 1, 4, 1); q.ret(x + 5, oy, 1, 4, 1); q.px(cx, oy, 1); q.px(cx - 1, oy, 1); q.px(cx + 1, oy, 1); }
  // aos 40 e tantos, os primeiros fios brancos nas têmporas
  // O branco começa nas têmporas e sobe em mechas.
  if (a.fios) for (let i = -14; i <= 14; i++) {
    const tempora = Math.abs(i) >= 7; const mecha = a.fios > 1 && (i === -3 || i === -4) || a.fios > 2 && (i === 3 || i === 4 || i === 0);
    if (tempora || mecha) for (let j = tempora ? 3 - a.fios * 2 : -6; j < (tempora ? 12 : 3); j++) { const c = q.ler(cx + i, y + j); if (c !== 0 && (c === CABELOS[a.corCabelo]![0] || c === CABELOS[a.corCabelo]![1]) && (tempora ? (i + j + 40) % 3 !== 0 : (j + i + 40) % 5 !== 0)) q.px(cx + i, y + j, tempora && a.fios === 1 ? 3 : (i + j) % 4 ? 3 : 4); }
  }
  else if (f === 4 && a.idade >= 42 && a.corCabelo < CORES_DE_NASCENCA && a.cabelo !== 0) for (const d of [-1, 1]) for (let j = 4; j < 9; j++) if (j % 2 === 0) q.px(cx + d * meia(j), y + j, 4);
  chapeu(q, r, cx, y);
  // o estado, por cima de tudo
  switch (a.estado) {
    // O nariz vermelho, a febre na bochecha e o termômetro: amarelo com olheira roxa lia como surra.
    case 'doente': q.ret(cx - 1, oy + 4, 3, 2, 16); for (const l of [-1, 1]) q.ret(cx + l * 7 - 1, oy + 5, 3, 1, a.pele > 4 ? 16 : 17); q.linha(cx + 2, by, cx + 7, by - 2, 6); q.px(cx + 7, by - 2, 16); q.ret(cx - 8, oy - 4, 1, 2, 28); q.ret(cx + 8, oy - 3, 1, 2, 28); break;
    case 'exausto': q.ret(cx + 8, oy - 4, 1, 2, 28); q.px(cx + 8, oy - 2, 27); break;
    case 'ferido': q.ret(cx - 9, oy - 5, 19, 3, 6); q.ret(cx - 9, oy - 3, 19, 1, 5); q.ret(cx + 3, oy - 5, 3, 2, 16); q.linha(cx - 7, oy + 5, cx - 4, oy + 7, 16); q.ret(cx + 5, oy + 5, 4, 2, 5); break;
    case 'luto': q.ret(cx - 5, oy + 4, 1, 3, 28); q.px(cx + 5, oy + 4, 28); break;
    case 'preso': q.ret(cx - 5, by + 2, 11, 1, Math.min(14, 9 + a.pele)); break;
    case 'famoso': q.ret(cx - 8, oy, 17, 1, 0); q.ret(cx - 8, oy, 7, 4, 0); q.ret(cx + 2, oy, 7, 4, 0); q.linha(cx - 7, oy + 2, cx - 5, oy, 2); q.linha(cx + 3, oy + 2, cx + 5, oy, 2); break;
  }
}

function cabelo(q: Quadro, a: Aparencia, cx: number, y: number, meia: (j: number) => number, f: number): void {
  const [b, l, s] = CABELOS[a.corCabelo]!;
  /** O gorro de cabelo: acompanha a cabeça até a linha da testa de cada coluna. */
  const gorro = (alto: number, testa: (i: number) => number, lados: number, folga = 1): void => {
    for (let j = -alto; j < 18; j++) {
      const m = (j < 0 ? Math.max(2, meia(0) - (-j - 1) * 2 + 1) : meia(j)) + folga;
      for (let i = -m; i <= m; i++) {
        const beira = Math.abs(i) >= m - 1 - (folga > 1 ? 1 : 0);
        if (j <= testa(i) || (beira && j <= lados)) q.px(cx + i, y + j, beira && i > 0 ? s : b);
      }
    }
    for (let i = -5; i <= 1; i++) if (i !== -2) q.px(cx + i, y - Math.max(0, alto - 2) + (Math.abs(i + 2) > 2 ? 1 : 0), l);
  };
  if (f === 0) {
    q.ret(cx - 2, y - 2, 4, 2, b); q.px(cx + 2, y - 3, b); q.ret(cx - 5, y - 1, 10, 1, b); q.px(cx - 1, y - 2, l);
    return;
  }
  switch (a.cabelo) {
    // Cabelo raspado de gente nova é a cor do cabelo rala na pele; cinza é de quem já tem idade.
    case 0: if (a.pele < 5 && a.idade < 45) { for (let j = 0; j < 9; j++) { const m = meia(j); for (let i = -m; i <= m; i++) if ((j < 4 || Math.abs(i) >= m - 1) && (i + j) % 2 === 0) q.px(cx + i, y + j, b === 1 ? 12 : b); } return; } else { const t = a.pele >= 5 ? 0 : a.pele >= 3 ? 14 : 3; for (let j = 0; j < 8; j++) { const m = meia(j); if (j < 3) q.ret(cx - m, y + j, m * 2 + 1, 1, t); else { q.ret(cx - m, y + j, 2, 1, t); q.ret(cx + m - 1, y + j, 2, 1, t); } } q.ret(cx - 5, y, 6, 1, a.pele >= 5 ? 1 : a.pele >= 3 ? 13 : 4); return; }
    case 1: gorro(2, (i) => (Math.abs(i) > 6 ? 5 : 2 + (Math.abs(i * 3) % 2)), 7); return;
    case 2: gorro(3, (i) => (i < -3 ? 2 : i < 7 ? 3 + Math.floor((i + 3) / 4) : 6), 7); q.linha(cx - 4, y - 2, cx - 4, y + 1, s); return;
    case 3: gorro(3, (i) => (Math.abs(i) > 7 ? 5 : 1), 7); q.elipse(cx + 1, y - 3, 7, 3, b); q.linha(cx - 4, y - 4, cx + 3, y - 5, l); q.linha(cx - 5, y, cx + 7, y, s); return;
    case 4: gorro(2, () => 5, 11); for (let i = -7; i < 8; i += 3) q.ret(cx + i, y + 3, 1, 3, s); return;
    case 5: gorro(3, (i) => (i < 0 ? 5 : 4 - (i > 5 ? -2 : 0)), 16, 2); q.ret(cx - 9, y + 8, 1, 6, l); return;
    case 6: gorro(3, (i) => (Math.abs(i) < 2 ? 1 : Math.abs(i) < 5 ? 3 : 6), 17, 2); q.linha(cx, y - 3, cx, y + 1, s); q.ret(cx - 10, y + 6, 1, 9, l); return;
    case 7: gorro(3, (i) => (i < -2 ? 6 : i < 3 ? 3 : 5), 17, 2); for (let j = 4; j < 18; j += 4) { q.ret(cx - 12, y + j, 1, 2, b); q.ret(cx + 12, y + j, 1, 2, s); q.px(cx - 10, y + j, l); } return;
    case 8: gorro(3, (i) => (Math.abs(i) > 5 ? 5 : 2), 7); q.ret(cx + 8, y + 1, 3, 3, 16); return;
    case 9: gorro(2, (i) => (Math.abs(i) > 5 ? 5 : 2), 8); q.elipse(cx, y - 5, 5, 4, b); q.linha(cx - 3, y - 7, cx, y - 8, l); q.ret(cx - 3, y - 2, 7, 1, s); return;
    case 10: gorro(3, (i) => 3 + (Math.abs(i) % 3 === 0 ? 1 : 0), 9, 2); for (let i = -9; i <= 9; i += 3) { q.elipse(cx + i, y - 3 + Math.abs(i) / 3, 2, 2, b); q.px(cx + i - 1, y - 4 + Math.abs(i) / 3, l); q.px(cx + i + 1, y - 1 + Math.abs(i) / 3, s); } return;
    case 11: gorro(6, (i) => (Math.abs(i) > 6 ? 6 : 3), 11, 3); for (let j = -5; j < 9; j += 3) for (let i = -11; i < 12; i += 4) if (q.ler(cx + i, y + j) === b) q.px(cx + i + (j % 2), y + j, (i + j) % 3 === 0 ? l : s); return;
    case 12: gorro(2, (i) => (Math.abs(i) > 4 ? 4 : 1), 6); for (let i = -7; i <= 7; i += 3) q.linha(cx + i, y - 1, cx + i, y + 2, s); for (const d of [-1, 1]) for (let j = 6; j < 26; j++) { q.ret(cx + d * 10 - 1, y + j, 3, 1, j % 3 === 0 ? s : b); if (j === 24) q.ret(cx + d * 10 - 1, y + j, 3, 1, 19); } return;
    case 13: gorro(3, (i) => (Math.abs(i) > 4 ? 5 : 2), 8, 2); for (const i of [-11, -9, 9, 11]) for (let j = 4; j < 21 - Math.abs(i % 4); j++) q.ret(cx + i - 1, y + j, 2, 1, j % 4 === 0 ? l : i > 0 ? s : b); return;
    case 14: for (let j = 0; j < 8; j++) for (const d of [-1, 1]) q.ret(cx + d * meia(j) - (d > 0 ? 1 : 0), y + j, 2, 1, s); gorro(4, (i) => (Math.abs(i) < 6 ? 1 : -1), -1, 0); q.ret(cx - 4, y - 5, 9, 2, b); q.linha(cx - 3, y - 5, cx + 1, y - 5, l); return;
    case 15: for (let j = 3; j < 11; j++) { q.ret(cx - meia(j) - 1, y + j, 3, 1, b); q.ret(cx + meia(j) - 1, y + j, 3, 1, s); } q.ret(cx - 3, y + 1, 4, 1, a.pele > 5 ? 11 : 6); return;
  }
}

function chapeu(q: Quadro, r: Roupa, cx: number, y: number): void {
  switch (r.cabeca) {
    case 'capacete': q.elipse(cx, y - 1, 11, 7, 19); q.ret(cx - 13, y + 3, 27, 2, 18); q.ret(cx - 1, y - 8, 3, 9, 20); q.sobre(cx - 12, y + 5, 25, 3, VAZIO === 255 ? q.ler(cx - 12, y + 5) : 0); break;
    case 'bombeiro': q.elipse(cx, y - 1, 11, 7, 16); q.ret(cx - 13, y + 3, 27, 2, 15); q.ret(cx - 3, y - 4, 7, 6, 19); q.ret(cx - 1, y - 3, 3, 4, 16); break;
    case 'chef': q.ret(cx - 9, y - 2, 19, 5, 6); q.elipse(cx - 6, y - 6, 6, 5, 6); q.elipse(cx + 6, y - 6, 6, 5, 5); q.elipse(cx, y - 8, 6, 5, 6); q.ret(cx - 9, y + 2, 19, 1, 4); break;
    case 'palha': q.elipse(cx, y - 2, 8, 6, 19); q.ret(cx - 15, y + 2, 31, 2, 19); q.ret(cx - 14, y + 4, 29, 1, 10); q.ret(cx - 8, y, 17, 2, 16); for (let i = -13; i < 14; i += 3) q.px(cx + i, y + 2, 20); break;
    case 'quepe': q.elipse(cx, y - 2, 12, 4, r.cor === 6 ? 25 : r.cor); q.ret(cx - 10, y, 21, 3, r.sombra === 5 ? 1 : r.sombra); q.ret(cx - 8, y + 3, 17, 2, 0); q.ret(cx - 1, y - 2, 3, 3, 19); break;
    case 'bone': q.elipse(cx, y - 1, 10, 5, r.cor); q.ret(cx - 10, y + 2, 21, 2, r.sombra); q.ret(cx + 2, y + 4, 13, 2, r.sombra); q.ret(cx - 2, y - 3, 5, 3, 6); break;
    case 'coroa': q.ret(cx - 8, y - 2, 17, 4, 19); for (const i of [-8, -4, 0, 4, 8]) { q.ret(cx + i, y - 6, 1, 4, 19); q.px(cx + i, y - 7, 20); } q.ret(cx - 7, y - 3, 15, 1, 19); q.ret(cx - 8, y + 1, 17, 1, 18); q.ret(cx - 1, y - 1, 3, 2, 16); q.px(cx - 5, y, 27); q.px(cx + 5, y, 27); break;
    case 'beca': q.ret(cx - 9, y - 1, 19, 4, 1); for (let j = 0; j < 4; j++) q.ret(cx - 13 + j * 2, y - 5 + j, 27 - j * 4 + (j === 0 ? 0 : 0), 1, j === 0 ? 2 : 1); q.ret(cx - 14, y - 4, 29, 2, 1); q.linha(cx + 11, y - 3, cx + 11, y + 5, 19); q.ret(cx + 10, y + 5, 3, 3, 19); break;
    case 'veu': for (let j = 0; j < 30; j++) { const d = 12 + (j >> 2); q.trama(cx - d - 3, y + 3 + j, 5, 1, 6, 2); q.trama(cx + d - 1, y + 3 + j, 5, 1, 6, 2); } for (let i = -9; i < 10; i += 3) { q.ret(cx + i - 1, y - 2 - (Math.abs(i) < 7 ? 1 : 0), 3, 3, 6); q.px(cx + i, y - 1 - (Math.abs(i) < 7 ? 1 : 0), i % 2 ? 31 : 19); } break;
    case 'cartola': q.ret(cx - 8, y - 10, 17, 11, 1); q.ret(cx - 12, y, 25, 2, 1); q.ret(cx - 8, y - 2, 17, 2, 15); q.ret(cx - 6, y - 9, 2, 6, 2); break;
    case 'visor': { const a = q.recorte(cx - 9, y, 19, 18); q.elipse(cx, y + 7, 14, 13, 6); q.elipse(cx, y + 8, 11, 10, 25); for (let j = 0; j < 18; j++) for (let i = 0; i < 19; i++) { const c = a.ler(i, j); if (c !== VAZIO && ((i - 9) / 10) ** 2 + ((j - 8) / 9) ** 2 <= 1) q.px(cx - 9 + i, y + j, c); } q.linha(cx - 8, y + 1, cx - 5, y - 1, 28); q.ret(cx + 13, y + 6, 2, 5, 16); break; }
  }
}

const PELES = 8;
/** O rosto com que se nasce. Com pais, cada traço vem de um dos dois, e a pele fica entre as deles. */
export function herdar(semente: number | string, mulher: boolean, mae?: Aparencia, pai?: Aparencia): Omit<Aparencia, 'idade' | 'roupa' | 'estado' | 'tinta'> {
  const s = (x: string): number => sorte(semente, x);
  const de = (x: string): Aparencia | undefined => (mae && pai ? (s(`quem${x}`) < 0.5 ? mae : pai) : (mae ?? pai));
  const estilos = mulher ? [5, 6, 7, 8, 9, 10, 11, 12, 4, 13] : [1, 2, 3, 4, 10, 11, 14, 0, 13, 1, 2];
  const media = mae && pai ? (mae.pele + pai.pele) / 2 : (mae ?? pai)?.pele;
  const pele = media === undefined ? Math.floor(s('pele') * PELES) : Math.max(0, Math.min(7, Math.round(media + (s('pele') - 0.5) * 1.6)));
  const cores = pele >= 5 ? [0, 0, 1, 1, 2] : pele >= 3 ? [0, 1, 2, 3, 3] : [1, 2, 3, 4, 6, 7, 5];
  return {
    pele,
    rosto: s('rosto1') < 0.75 && de('rosto') ? de('rosto')!.rosto : Math.floor(s('rosto') * N_ROSTOS),
    // O corte é de cada um: mãe e filho com o mesmo cabelo viram a mesma pessoa em dois tamanhos.
    cabelo: [0, 1, 2, 3].map((k) => estilos[(Math.floor(s('cabelo') * estilos.length) + k * 3) % estilos.length]!).find((v) => v !== mae?.cabelo && v !== pai?.cabelo) ?? estilos[0]!,
    corCabelo: s('cor1') < 0.85 && de('cor') && de('cor')!.corCabelo < CORES_DE_NASCENCA ? de('cor')!.corCabelo : cores[Math.floor(s('cor') * cores.length)]!,
    olhos: s('olhos1') < 0.85 && de('olhos') ? de('olhos')!.olhos : pele >= 4 ? Math.floor(s('olhos') * 3) : Math.floor(s('olhos') * OLHOS.length),
    nariz: s('nariz1') < 0.8 && de('nariz') ? de('nariz')!.nariz : Math.floor(s('nariz') * 5),
    boca: s('boca1') < 0.7 && de('boca') ? de('boca')!.boca : Math.floor(s('boca') * 3),
    barba: mulher ? 0 : [0, 0, 1, 2, 3, 4][Math.floor(s('barba') * 6)]!,
    sardas: de('sardas') ? de('sardas')!.sardas && s('sardas') < 0.6 : pele < 3 && s('sardas') < 0.25,
    oculos: s('oculos') < 0.2,
    mulher,
  };
}

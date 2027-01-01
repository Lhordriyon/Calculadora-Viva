import { coresDoCabelo, type Aparencia } from '../gente.ts';
import { horizonte, RODAPE, type Ctx } from '../base.ts';
import { posar, type Juntas, type Pose } from '../corpo.ts';
import { figurante } from '../elenco.ts';
import * as m from '../moveis.ts';
import { corNova, trailer } from '../casa.ts';
import { objeto, sombra } from '../moveis.ts';
import { Quadro } from '../quadro.ts';
import { ROUPAS, type NomeRoupa } from '../roupas.ts';

/** O que a cena encenada sabe: quem está nela, o momento (antes ou depois da escolha) e o que se escolheu. */
export interface Encenada {
  /** Anda oito vezes por segundo, e começa do zero quando a cena começa ou a escolha acontece. */
  t: number;
  quando: 'antes' | 'depois';
  escolha: number;
  /** A escolha que dependia da sorte deu certo? */
  certo: boolean;
  eu: Aparencia;
  /** O papel de quem a história escolheu (`mae`, `pai`, `irmao2`…), quando ela escolhe alguém. */
  ator?: string | undefined;
  /** O texto da pergunta: a mesma história pode ter motivos diferentes, e o desenho segue o que está escrito. */
  texto?: string | undefined;
  /** O que a escolha causou, com as palavras da tela: a vaga que chamou, o lugar que apareceu. */
  resultado?: string | undefined;
  /** Quem a história perdeu, com o rosto que tinha: vai para o porta-retratos. */
  partiu?: Aparencia | undefined;
  /** A aparência de quem é da vida, pelo papel (`mae`, `pai`, `avo`, `amigo`…), se a pessoa está viva. */
  quem: (papel: string) => Aparencia | undefined;
  /** As marcas que a vida já deixou em quem joga. */
  marca: (nome: string) => boolean;
  /** O bicho da casa, de quatro, olhando para a direita. */
  bicho?: ((t: number, pula: boolean) => Quadro) | undefined;
  ctx: Ctx;
}
/** Uma parte da cena que responde ao toque: o retângulo e o que se ouve. */
export interface Toque { x: number; y: number; w: number; h: number; quem?: string; fala?: string }
export type Cenario = (q: Quadro, e: Encenada) => Toque[];

/** A pessoa na pose, com a sombra embaixo. */
export function gente(q: Quadro, a: Aparencia, pose: Pose, x: number, chao: number, espelho = false, sombraDe = 12): Juntas {
  if (sombraDe) sombra(q, Math.round(x), chao, sombraDe, 13);
  return posar(q, a, pose, x, chao, espelho);
}
export const alguem = (chave: string, idade: number, mulher: boolean, roupa: NomeRoupa): Aparencia => figurante(chave, idade, mulher, roupa);
/** O adulto que cuida: a mãe, o pai ou a avó, quem houver. Se a história escolheu um deles ("seu pai já decidiu"), é ele. */
export const adulto = (e: Encenada, ordem: readonly string[] = ['mae', 'pai', 'avo']): { papel: string; ap: Aparencia } => {
  for (const papel of e.ator && ordem.includes(e.ator) ? [e.ator, ...ordem] : ordem) { const ap = e.quem(papel); if (ap) return { papel, ap }; }
  return { papel: '', ap: alguem('cuidador', 34, true, 'polo') };
};
/** Onde a pessoa recebe o dedo. */
export const toque = (quem: string, x: number, chao: number, j: { topo: number }, fala?: string): Toque => ({ x: x - 15, y: chao - j.topo, w: 30, h: j.topo + 4, quem, ...(fala ? { fala } : {}) });
/** De 0 a 1 entre dois instantes, com a chegada macia. */
export const entre = (t: number, de: number, ate: number): number => { const k = Math.max(0, Math.min(1, (t - de) / (ate - de))); return k * k * (3 - 2 * k); };
export const vai = (a: number, b: number, k: number): number => a + (b - a) * k;
/** O vaivém: −1, 0, 1, 0, no passo pedido. */
export const balanco = (t: number, passo = 2): number => [0, 1, 0, -1][Math.floor(t / passo) % 4]!;

/** Os riscos de grito em volta da boca. */
export function grito(q: Quadro, x: number, y: number, t: number, cor = 16): void {
  const r = 12 + (t % 4) * 2;
  for (const g of [-70, -35, 0, 35, 70]) {
    const a = ((g - 90) * Math.PI) / 180;
    q.linha(Math.round(x + Math.cos(a) * r), Math.round(y + Math.sin(a) * r), Math.round(x + Math.cos(a) * (r + 4)), Math.round(y + Math.sin(a) * (r + 4)), cor);
  }
}
/** A cadeira de lado, com o encosto à esquerda: quem senta na mesa senta em alguma coisa. */
export const cadeira = (q: Quadro, x: number, chao: number, espelho = false): void => { const o = new Quadro(24, 36); o.ret(1, 0, 4, 36, 11); o.ret(1, 0, 4, 2, 10); o.ret(1, 18, 20, 4, 10); o.ret(1, 21, 20, 1, 12); o.ret(17, 22, 3, 14, 12); o.contorno(); q.colar(o, x - 12, chao - 35, espelho); };
export function coracao(q: Quadro, x: number, y: number, cor = 16): void {
  q.ret(x - 2, y, 2, 2, cor); q.ret(x + 1, y, 2, 2, cor); q.ret(x - 2, y + 1, 5, 2, cor); q.ret(x - 1, y + 3, 3, 1, cor); q.px(x, y + 4, cor); q.px(x - 1, y + 1, 6);
}
/** O suor ou a vergonha: a gota que escorre do lado da cabeça. */
export const gota = (q: Quadro, x: number, y: number, t: number): void => { const j = (t >> 1) % 5; q.px(x, y + j, 28); q.ret(x - 1, y + 1 + j, 3, 2, 27); q.px(x - 1, y + 1 + j, 28); };

/** O carrinho do mercado, de lado, com quem vai dentro desenhado antes da grade. */
export function carrinho(q: Quadro, x: number, chao: number, t: number, andando: boolean, dentro?: () => void): void {
  sombra(q, x + 15, chao, 19, 13);
  for (let j = 0; j < 17; j++) q.ret(x + 1 + Math.round(j * 0.25), chao - 29 + j, 31 - Math.round(j * 0.5), 1, j % 4 === 3 ? 3 : 4);
  for (const [i, c, a] of [[4, 22, 10], [11, 19, 13], [18, 17, 8], [24, 27, 11]] as const) if (!dentro || i > 17) objeto(q, x + i, chao - 20 - a + 8, 6, a, (o) => { o.ret(0, 0, 6, a, c); o.ret(0, 2, 6, 2, 6); });
  dentro?.();
  for (let i = 0; i <= 32; i += 4) q.linha(x + i, chao - 29, x + 4 + Math.round(i * 0.75), chao - 12, 2);
  for (const j of [0, 6, 11, 17]) q.ret(x + Math.round(j * 0.25), chao - 29 + j, 33 - Math.round(j * 0.45), 1, j === 0 ? 1 : 2);
  q.linha(x, chao - 29, x - 6, chao - 33, 1); q.ret(x - 9, chao - 34, 5, 2, 16);
  q.linha(x + 4, chao - 12, x + 3, chao - 5, 1); q.linha(x + 28, chao - 12, x + 29, chao - 5, 1); q.ret(x + 3, chao - 6, 27, 1, 1);
  for (const i of [5, 27]) { q.elipse(x + i, chao - 2, 2, 2, 0); q.px(x + i + (andando && t % 2 ? 1 : 0), chao - 3 + (andando && t % 4 > 1 ? 1 : 0), 5); }
}

/** O caramelo, virado para a direita: sentado, comendo, deitado, andando, de pé nas patas ou molhado de chuva. */
export function caramelo(q: Quadro, x: number, chao: number, pose: 'senta' | 'come' | 'deita' | 'anda' | 'pula' | 'dorme', t: number, espelho = false, mais: { velho?: boolean; coleira?: boolean; triste?: boolean } = {}): void {
  const o = new Quadro(46, 40);
  const [c, l, s] = [10, 9, 12];
  const focinho = mais.velho ? 5 : 8;
  const abana = mais.triste ? 0 : [0, 1, 2, 1][(t >> 1) % 4]!;
  const pisca = t % 25 === 0;
  const cabeca = (cx: number, cy: number, baixa = false): void => {
    o.elipse(cx, cy, 7, 6, c); o.ret(cx - 3, cy - 6, 5, 1, l);
    o.ret(cx + 4, cy, 7, 5, focinho); o.ret(cx + 9, cy, 3, 2, 0); o.ret(cx + 4, cy + 4, 6, 1, s);
    if (baixa) o.ret(cx - 8, cy - 4, 3, 7, s); else { o.ret(cx - 7, cy - 6, 4, 9, s); o.ret(cx - 6, cy + 2, 2, 2, s); o.ret(cx + 2, cy - 7, 3, 4, s); }
    if (pisca || pose === 'dorme') o.ret(cx + 1, cy - 1, 3, 1, 0);
    else { o.ret(cx + 1, cy - 2, 3, 3, 0); o.px(cx + 1, cy - 2, 6); if (mais.triste) { o.ret(cx, cy - 4, 2, 1, l); o.px(cx + 2, cy - 5, l); } }
    if (!mais.triste && pose !== 'come' && pose !== 'dorme' && t % 24 < 16) { o.ret(cx + 6, cy + 5, 3, 3 + ((t >> 1) % 2), 17); }
    if (mais.coleira) o.ret(cx - 6, cy + 6, 9, 2, 16);
  };
  if (pose === 'senta') {
    for (let k = 0; k < 9; k++) o.ret(3 + Math.round(k * 0.5) - (k < 5 ? abana : 0), 24 + k, 3, 2, c);
    o.elipse(13, 30, 8, 7, c); o.elipse(18, 23, 7, 9, c); o.elipse(21, 25, 4, 8, l);
    o.ret(7, 35, 10, 3, s); o.ret(20, 28, 4, 10, c); o.ret(25, 28, 3, 10, l); o.ret(20, 36, 9, 2, l); o.ret(12, 28, 1, 6, s);
    cabeca(24, 12);
  } else if (pose === 'deita' || pose === 'dorme') {
    const sobe = (t >> 3) % 2;
    o.elipse(16, 31 - sobe, 13, 7, c); o.elipse(18, 33, 9, 4, l); o.ret(4, 35, 9, 3, s); o.ret(26, 35, 11, 3, c); o.ret(34, 35, 4, 3, l);
    for (let k = 0; k < 8; k++) o.ret(1 + k, 30 + Math.round(Math.sin(k / 2) * 2) - (k < 4 ? abana : 0), 2, 3, c);
    cabeca(28, 29 - (pose === 'deita' ? 3 : 0), true);
  } else if (pose === 'pula') {
    for (let k = 0; k < 8; k++) o.ret(3 + k, 25 + k - abana, 3, 2, c);
    for (let k = 0; k < 20; k++) { o.ret(10 + Math.round(k * 0.5), 32 - k, 10, 2, c); o.ret(17 + Math.round(k * 0.5), 32 - k, 4, 2, l); }
    o.ret(10, 32, 4, 6, s); o.ret(15, 32, 4, 6, c); o.ret(14, 36, 6, 2, l);
    for (let k = 0; k < 9; k++) o.ret(27 + k, 19 - Math.round(k * 0.6) + (t % 4 > 1 ? 1 : 0), 3, 3, k > 6 ? l : c);
    cabeca(25, 9);
  } else {
    const a = pose === 'anda' ? balanco(t, 1) * 3 : 0;
    o.elipse(11, 25, 6, 6, c); o.ret(11, 19, 17, 12, c); o.elipse(28, 24, 6, 7, c); o.ret(10, 29, 18, 2, l);
    for (const [i, d, k] of [[9, a, s], [27, -a, s], [12, -a, c], [30, a, c]] as const) { for (let j = 0; j < 9; j++) o.ret(i + Math.round((d * j) / 9), 29 + j, 3, 1, j > 6 ? l : k); }
    for (let k = 0; k < 9; k++) o.ret(5 - Math.round(k * 0.45), 21 - k + (k > 4 ? abana - 1 : 0), 3, 2, c);
    if (pose === 'come') cabeca(33, 29 + ((t >> 1) % 2), true); else cabeca(34, 15);
  }
  if (mais.velho) o.sobre(20, 4, 4, 2, 5);
  o.contorno();
  sombra(q, x, chao, 15, 13);
  q.colar(o, x - 21, chao - 37, espelho);
}

/** A sala de perto, com a parede, o piso e a janela da casa que a família tem, e espaço para a cena acontecer. */
export function sala(q: Quadro, e: Encenada, janela = 92): void {
  const { nivel, noite, semente } = e.ctx;
  if (e.ctx.trailer) return trailer(q, e.t, janela > 0);
  const cores: readonly (readonly [Parameters<typeof m.parede>[2], number, number, Parameters<typeof m.chao>[2], number, number, number])[] = [
    ['descascada', 10, 11, 'cimento', 3, 2, 11], ['lisa', 20, 9, 'ladrilho', 5, 4, 9], ['lisa', 20, 9, 'ladrilho', 10, 11, 22], ['listra', 20, 9, 'tabua', 10, 11, 6], ['listra', 8, 9, 'tabua', 11, 12, 6],
    ['lisa', 20, 19, 'tabua', 10, 11, 6], ['lisa', 4, 3, 'marmore', 5, 6, 6], ['painel', 6, 5, 'marmore', 6, 9, 5], ['lisa', 6, 5, 'marmore', 8, 20, 5], ['painel', 16, 15, 'marmore', 6, 5, 19],
  ];
  const [tipo, c, s, piso, pc, ps, rodape] = cores[nivel] ?? cores[2]!;
  if (e.ctx.pintada) m.parede(q, RODAPE, 'lisa', ...corNova(nivel)); else m.parede(q, RODAPE, tipo, c, s);
  m.chao(q, RODAPE, piso, pc, ps);
  if (nivel === 2 && !e.ctx.pintada) { q.ret(0, RODAPE - 34, q.w, 2, 22); q.ret(0, RODAPE - 32, q.w, 32, 23); }
  q.ret(0, RODAPE - 4, q.w, 4, rodape); q.ret(0, RODAPE - 1, q.w, 1, 1);
  const grande = nivel >= 5;
  if (janela) m.janela(q, janela, grande ? 30 : 48, grande ? 46 : 32, grande ? 56 : 30, noite ? 25 : 28, e.t, nivel === 0 ? 255 : nivel >= 9 ? 19 : 20, (o) => horizonte(o, e.t, semente, noite, e.ctx.cidade));
}

/** Quem está de costas para nós: olhando pela janela ou na plateia. */
export function costas(q: Quadro, a: Aparencia, x: number, chao: number, alto: number): { cabeca: [number, number]; topo: number } {
  const [b = 1, l = 2, s = 0] = coresDoCabelo(a); const r = ROUPAS[a.roupa]; const [cor, som] = a.tinta ?? [r.cor, r.sombra]; const pele = 7 + a.pele;
  sombra(q, x, chao, 12, 13);
  objeto(q, x - 15, chao - alto, 30, alto, (o) => {
    const pe = Math.round(alto * 0.26);
    o.ret(9, alto - pe, 5, pe, r.corBaixo); o.ret(16, alto - pe, 5, pe, r.corBaixo); o.ret(8, alto - 3, 6, 3, r.sapato); o.ret(16, alto - 3, 6, 3, r.sapato);
    o.ret(8, 19, 14, alto - pe - 18, cor); o.ret(19, 20, 3, alto - pe - 19, som); o.ret(5, 20, 3, 11, cor); o.ret(22, 20, 3, 11, som); o.ret(5, 31, 3, 3, pele); o.ret(22, 31, 3, 3, pele);
    o.ret(12, 17, 6, 3, pele); o.ret(3, 9, 2, 4, pele); o.ret(25, 9, 2, 4, pele);
    o.elipse(15, 9, 11, 9, b); o.ret(8, 4, 8, 2, l); o.ret(7, 6, 3, 2, l); o.ret(9, 15, 12, 2, s); if (a.mulher) { o.ret(5, 10, 20, 12, b); o.ret(8, 12, 1, 9, s); o.ret(15, 12, 1, 9, s); o.ret(21, 12, 1, 9, s); }
  });
  return { cabeca: [x, chao - alto + 9], topo: alto };
}

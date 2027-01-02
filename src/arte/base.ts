import type { TipoCidade } from './cidade.ts';
import type { Epoca } from './epoca.ts';
import { Quadro, sorte } from './quadro.ts';

/** O tamanho em que toda cena é desenhada; a tela mostra o miolo, encostado embaixo. */
export const LARGURA = 200;
export const ALTURA = 160;
/** Onde a parede encontra o chão, e onde ficam os pés de quem está na frente. */
export const RODAPE = 116;
export const PES = 150;

/** Onde o que se vê da janela são telhados, e não prédios. */
const DE_TELHADOS: readonly TipoCidade[] = ['povoado', 'sertao', 'interior', 'ribeirinha', 'serra', 'ladeira'];

/** O céu com nuvens que andam e o que há na cidade onde se mora: os prédios, ou o morro, os telhados e a torre da igreja. */
export function horizonte(o: Quadro, t: number, semente: number, noite: boolean, onde?: TipoCidade): void {
  for (let k = 0; k < 3; k++) {
    const x = ((sorte(semente, `n${k}`) * o.w * 2 + t / 6) % (o.w + 24)) - 12;
    const y = 4 + k * 5;
    o.elipse(x, y, 6, 2, noite ? 26 : 6);
    o.elipse(x + 5, y + 1, 5, 1, noite ? 26 : 6);
  }
  if (onde && DE_TELHADOS.includes(onde)) return telhados(o, semente, noite, onde);
  let x = -2;
  for (let k = 0; x < o.w; k++) {
    const w = 7 + Math.floor(sorte(semente, `w${k}`) * 7);
    const h = Math.round(o.h * (0.25 + sorte(semente, `h${k}`) * 0.45));
    o.ret(x, o.h - h, w, h, noite ? 1 : [27, 4, 26][k % 3]!);
    for (let j = 2; j < h - 1; j += 3) for (let i = 1; i < w - 1; i += 2) if (sorte(semente, `${k}${i}${j}`) < (noite ? 0.5 : 0.35)) o.px(x + i, o.h - h + j, noite ? 19 : 28);
    x += w;
  }
}

/** O morro ao fundo, as casas de uma altura só, uma árvore e a igreja. */
function telhados(o: Quadro, semente: number, noite: boolean, onde: TipoCidade): void {
  const seco = onde === 'sertao';
  const morro = noite ? 1 : seco ? 10 : 22;
  const alto = onde === 'serra' || onde === 'ladeira' ? 0.5 : 0.32;
  for (let i = 0; i < o.w; i++) { const h = Math.round(o.h * alto * (0.55 + 0.45 * Math.sin(i / (o.w / 4) + (semente % 7)))) + 6; o.ret(i, o.h - h, 1, h, morro); }
  if (onde === 'ribeirinha') { o.ret(0, o.h - 15, o.w, 4, 26); for (let i = 2; i < o.w; i += 11) o.ret(i, o.h - 13, 5, 1, 28); }
  const igreja = Math.round(o.w * (0.25 + sorte(semente, 'igreja') * 0.4));
  for (let x = -3, k = 0; x < o.w; k++) {
    const w = 10 + Math.floor(sorte(semente, `cw${k}`) * 5);
    const h = 5 + Math.floor(sorte(semente, `ch${k}`) * 3);
    if (k % 3 === 2) { o.elipse(x + 4, o.h - 8, 4, 4, noite ? 21 : seco ? 23 : 21); o.ret(x + 4, o.h - 5, 1, 5, 12); x += 8; continue; }
    o.ret(x, o.h - h, w, h, noite ? 2 : [6, 20, 28, 9][Math.floor(sorte(semente, `cc${k}`) * 4)]!);
    for (let j = 0; j < 4; j++) o.ret(x - 1 + j, o.h - h - 1 - j, w + 2 - j * 2, 1, noite ? 0 : j % 2 ? 16 : 15);
    o.ret(x + 3, o.h - h + 2, 2, 2, noite ? 19 : 26); o.ret(x + w - 4, o.h - 4, 2, 4, 12);
    x += w + 1;
  }
  o.ret(igreja, o.h - 17, 6, 17, noite ? 3 : 6); o.ret(igreja + 2, o.h - 14, 2, 3, noite ? 19 : 26);
  for (let j = 0; j < 4; j++) o.ret(igreja + j - 1, o.h - 18 - j, Math.max(1, 8 - j * 2), 1, noite ? 0 : 15);
  o.ret(igreja + 2, o.h - 25, 1, 4, noite ? 5 : 0); o.ret(igreja + 1, o.h - 24, 3, 1, noite ? 5 : 0);
}

/** O que a cena sabe na hora de se desenhar. `t` anda oito vezes por segundo. */
export interface Ctx {
  t: number;
  semente: number;
  noite: boolean;
  /** O nível da casa, o tipo da cidade ou o conjunto do país. */
  nivel: number;
  /** O tamanho da época: antes de 1950, hoje ou o futuro. */
  epoca: 'antiga' | 'hoje' | 'futuro';
  /** A época do jogo: cada uma tem a sua luz, o seu aparelho e a sua rua. */
  era: Epoca;
  /** A cidade onde se mora, para a janela mostrar o lugar certo; sem ela (morando fora), prédios. */
  cidade?: TipoCidade;
  /** O que quem joga ligou ou desligou com o dedo. */
  ligado: (nome: string, padrao: boolean) => boolean;
  /** Quantas vezes o dedo tocou: a TV muda de canal. */
  canal: (nome: string) => number;
  /** O desenho da infância já está no primeiro prego: o objeto da época fica fora da parede. */
  paredeCheia?: boolean;
  /** O que as escolhas da infância penduraram na parede, da mais antiga para a mais nova (encena/mural.ts). */
  mural?: readonly string[];
  /** A sala foi pintada de novo (a mão na parede): a cor nova fica. */
  pintada?: boolean;
  /** O aperto da família, à vista: 1, as contas pelo chão; 2, o teto pinga. */
  aperto?: 0 | 1 | 2;
  /** A televisão foi vendida e ainda não voltou, ou nunca houve uma (bolso.ts › semTelevisao). */
  semTV?: boolean;
  /** A televisão de papel que quem joga desenhou no lugar da que foi vendida. */
  tvDePapel?: boolean;
  /** A família do circo mora no trailer. */
  trailer?: boolean;
}

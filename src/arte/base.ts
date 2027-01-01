import type { Epoca } from './epoca.ts';
import { Quadro, sorte } from './quadro.ts';

/** O tamanho em que toda cena é desenhada; a tela mostra o miolo, encostado embaixo. */
export const LARGURA = 200;
export const ALTURA = 160;
/** Onde a parede encontra o chão, e onde ficam os pés de quem está na frente. */
export const RODAPE = 116;
export const PES = 150;

/** O céu com nuvens que andam e os prédios da cidade, para dentro de uma janela ou ao fundo. */
export function horizonte(o: Quadro, t: number, semente: number, noite: boolean): void {
  for (let k = 0; k < 3; k++) {
    const x = ((sorte(semente, `n${k}`) * o.w * 2 + t / 6) % (o.w + 24)) - 12;
    const y = 4 + k * 5;
    o.elipse(x, y, 6, 2, noite ? 26 : 6);
    o.elipse(x + 5, y + 1, 5, 1, noite ? 26 : 6);
  }
  let x = -2;
  for (let k = 0; x < o.w; k++) {
    const w = 7 + Math.floor(sorte(semente, `w${k}`) * 7);
    const h = Math.round(o.h * (0.25 + sorte(semente, `h${k}`) * 0.45));
    o.ret(x, o.h - h, w, h, noite ? 1 : [27, 4, 26][k % 3]!);
    for (let j = 2; j < h - 1; j += 3) for (let i = 1; i < w - 1; i += 2) if (sorte(semente, `${k}${i}${j}`) < (noite ? 0.5 : 0.35)) o.px(x + i, o.h - h + j, noite ? 19 : 28);
    x += w;
  }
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
  /** O que quem joga ligou ou desligou com o dedo. */
  ligado: (nome: string, padrao: boolean) => boolean;
  /** Quantas vezes o dedo tocou: a TV muda de canal. */
  canal: (nome: string) => number;
  /** O que as escolhas da infância penduraram na parede, da mais antiga para a mais nova (encena/mural.ts). */
  mural?: readonly string[];
  /** A sala foi pintada de novo (a mão na parede): a cor nova fica. */
  pintada?: boolean;
  /** O aperto da família, à vista: 1, as contas pelo chão; 2, a TV foi vendida e o teto pinga. */
  aperto?: 0 | 1 | 2;
  /** A televisão de papel que quem joga desenhou no lugar da que foi vendida. */
  tvDePapel?: boolean;
  /** A família do circo mora no trailer. */
  trailer?: boolean;
}

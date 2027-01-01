/**
 * O painel do império (Carne e Osso, etapa 5): cinco torres numa noite, uma para cada coisa que o topo tem para perder.
 * A parte acesa é o que está de pé; a parte em ruína, com fumaça, é o que já foi. A altura de cada torre é o maior
 * tamanho que ela teve.
 */
import { escrever, larguraDe } from './letras.ts';
import { Quadro, sorte } from './quadro.ts';

export interface Torre {
  nome: string;
  /** De 0 a 1: quanto do maior tamanho ainda está de pé. */
  dePe: number;
  /** A torre existe (quem nunca teve pesquisa não tem a torre dela). */
  tem: boolean;
}

export const LARGURA_DO_PAINEL = 160;
export const ALTURA_DO_PAINEL = 90;
const CHAO = 74;
const ALTURA_MAXIMA = 50;
/** A parede, a sombra e a janela acesa de cada torre: países, pesquisas, fortuna, aliados, família. */
const CORES: readonly (readonly [number, number, number])[] = [[26, 25, 28], [29, 21, 24], [18, 12, 20], [30, 1, 31], [16, 15, 20]];

function icone(q: Quadro, i: number, x: number, y: number, t: number): void {
  if (i === 0) {
    // O globo.
    q.elipse(x, y, 5, 5, 0);
    q.elipse(x, y, 4, 4, 26);
    q.ret(x - 2, y - 2, 3, 2, 23);
    q.ret(x, y + 1, 3, 2, 23);
    q.px(x + 2, y - 3, 28);
  } else if (i === 1) {
    // O frasco, que borbulha.
    q.ret(x - 1, y - 5, 3, 4, 0);
    q.ret(x, y - 4, 1, 3, 5);
    q.ret(x - 4, y - 1, 9, 6, 0);
    q.ret(x - 3, y, 7, 4, 5);
    q.ret(x - 3, y + 2, 7, 2, 23);
    q.px(x - 1 + ((t >> 2) % 3), y + 1, 24);
  } else if (i === 2) {
    // As moedas.
    for (let k = 0; k < 3; k++) {
      q.ret(x - 4, y + 2 - k * 3, 9, 3, 0);
      q.ret(x - 3, y + 2 - k * 3, 7, 2, k === 2 && (t >> 3) % 2 === 0 ? 20 : 19);
    }
  } else if (i === 3) {
    // Duas pessoas lado a lado.
    for (const dx of [-3, 3]) {
      q.elipse(x + dx, y - 2, 2, 2, 0);
      q.px(x + dx, y - 2, 9);
      q.ret(x + dx - 2, y + 1, 5, 4, 0);
      q.ret(x + dx - 1, y + 1, 3, 3, dx < 0 ? 26 : 16);
    }
  } else {
    // A casa, com a luz acesa.
    q.ret(x - 5, y - 1, 11, 6, 0);
    q.ret(x - 4, y, 9, 4, 6);
    for (let k = 0; k < 5; k++) q.ret(x - 5 + k, y - 2 - k, 11 - k * 2, 1, 15);
    q.ret(x - 1, y + 1, 3, 3, (t >> 4) % 5 === 0 ? 18 : 19);
  }
}

/** O painel inteiro, no quadro `t` da animação. */
export function painelDoImperio(torres: readonly Torre[], t: number, semente = 'imperio'): Quadro {
  const q = new Quadro(LARGURA_DO_PAINEL, ALTURA_DO_PAINEL, 0);
  // A noite: três faixas e as estrelas que piscam.
  q.ret(0, 0, LARGURA_DO_PAINEL, 30, 0);
  q.ret(0, 30, LARGURA_DO_PAINEL, 26, 1);
  q.ret(0, 56, LARGURA_DO_PAINEL, CHAO - 56, 25);
  for (let i = 0; i < 26; i++) {
    const x = Math.floor(sorte(semente, `ex${i}`) * LARGURA_DO_PAINEL);
    const y = Math.floor(sorte(semente, `ey${i}`) * 50);
    if ((t + i * 5) % 23 !== 0) q.px(x, y, i % 4 === 0 ? 20 : 4);
  }
  // A lua.
  q.elipse(142, 13, 6, 6, 20);
  q.elipse(145, 11, 5, 5, 0);
  q.ret(0, CHAO, LARGURA_DO_PAINEL, ALTURA_DO_PAINEL - CHAO, 0);
  q.ret(0, CHAO, LARGURA_DO_PAINEL, 1, 2);
  const passo = LARGURA_DO_PAINEL / torres.length;
  torres.forEach((torre, i) => {
    const w = 20;
    const x = Math.round(passo * i + (passo - w) / 2);
    const [parede, sombra, janela] = CORES[i % CORES.length]!;
    const meio = x + (w >> 1);
    if (!torre.tem) {
      // O terreno vazio: a placa de quem nunca construiu ali.
      q.ret(x + 3, CHAO - 3, w - 6, 3, 2);
      q.ret(meio, CHAO - 9, 1, 6, 3);
      q.ret(meio - 3, CHAO - 12, 7, 4, 3);
    } else {
      const inteira = ALTURA_MAXIMA;
      const dePe = Math.max(torre.dePe > 0 ? 4 : 0, Math.round(inteira * Math.max(0, Math.min(1, torre.dePe))));
      const topo = CHAO - inteira;
      const corte = CHAO - dePe;
      // A ruína: o contorno do que a torre já foi, com os tijolos que sobraram.
      if (dePe < inteira) {
        for (let y = topo; y < corte; y++) {
          if ((y + i) % 2 === 0) {
            q.px(x, y, 15);
            q.px(x + w - 1, y, 15);
          }
        }
        for (let k = x; k < x + w; k += 2) q.px(k, topo, 15);
        for (let k = 0; k < 7; k++) {
          const rx = x + 2 + Math.floor(sorte(semente, `r${i}${k}`) * (w - 4));
          const ry = topo + 2 + Math.floor(sorte(semente, `s${i}${k}`) * Math.max(1, corte - topo - 3));
          q.px(rx, ry, 14);
        }
        // A fumaça sobe de onde quebrou.
        for (let k = 0; k < 3; k++) {
          const fase = (t + k * 7 + i * 3) % 21;
          const fy = corte - 2 - fase;
          if (fy > topo - 6 && dePe > 0) q.ret(meio - 4 + k * 4 + ((fase >> 2) % 2), fy, 2, 2, fase < 10 ? 3 : 2);
        }
        // A borda quebrada.
        for (let k = 0; k < w; k++) if (dePe > 0 && sorte(semente, `q${i}${k}`) < 0.5) q.px(x + k, corte - 1, sombra);
      }
      // O que está de pé: a parede, a sombra e as janelas, algumas acesas.
      if (dePe > 0) {
        q.ret(x, corte, w, dePe, 0);
        q.ret(x + 1, corte + 1, w - 2, dePe - 1, parede);
        q.ret(x + w - 5, corte + 1, 4, dePe - 1, sombra);
        for (let wy = corte + 3; wy < CHAO - 3; wy += 5) {
          for (let wx = x + 3; wx < x + w - 3; wx += 5) {
            const acesa = (Math.floor(sorte(semente, `j${i}${wx}${wy}`) * 9) + (t >> 4)) % 4 !== 0;
            q.ret(wx, wy, 3, 3, acesa ? janela : 0);
          }
        }
      } else {
        // Nada de pé: o entulho.
        q.ret(x + 2, CHAO - 2, w - 4, 2, 14);
        q.ret(x + 5, CHAO - 4, 6, 2, 13);
      }
      // No alto da torre inteira, a bandeira (que tremula) só enquanto ela não perdeu nada.
      if (dePe >= inteira) {
        q.ret(meio, topo - 8, 1, 8, 4);
        q.ret(meio + 1, topo - 8 + ((t >> 2) % 2), 5, 3, 19);
      }
    }
    icone(q, i, meio, 8 + (i % 2) * 2, t);
    const nome = torre.nome;
    escrever(q, Math.round(meio - larguraDe(nome) / 2), CHAO + 5, nome, torre.tem ? (torre.dePe >= 1 ? 19 : torre.dePe > 0.5 ? 5 : 17) : 3);
  });
  return q;
}

import { tvDePapel } from './encena/tv.ts';
import { type Ctx, horizonte, LARGURA, PES, RODAPE } from './base.ts';
import { aparelho as aparelhoDaEpoca, luzDoTeto, paredeDaEpoca } from './epoca.ts';
import * as m from './moveis.ts';
import type { Quadro } from './quadro.ts';

/** Os dez níveis de casa, do quarto alugado ao palácio. */
export const NIVEIS_DE_CASA = ['quarto alugado', 'quitinete', 'casa de telha', 'apartamento pequeno', 'apartamento', 'casa com quintal', 'cobertura', 'mansão', 'mansão de praia', 'palácio'] as const;

const tapete = (q: Quadro, c: number, s: number, l: number, meia = 74): void => {
  for (let j = 0; j < 18; j++) { const w = meia - Math.abs(j - 9) * 1.5; q.ret(Math.round(100 - w), PES - 13 + j, Math.round(w * 2), 1, j < 2 || j > 15 ? s : j % 5 === 0 ? l : c); }
};
const rodape = (q: Quadro, c: number, s: number): void => { q.ret(0, RODAPE - 5, LARGURA, 5, c); q.ret(0, RODAPE - 1, LARGURA, 1, s); };

/** O trailer do circo: a parede curva de lata, a janela redonda com a lona lá fora, a cortina e os cartazes. */
export function trailer(q: Quadro, t: number, janela = true): void {
  q.ret(0, 0, LARGURA, RODAPE, 28); for (let x = 0; x < LARGURA; x += 25) { q.ret(x, 0, 1, RODAPE, 27); for (let y = 8; y < RODAPE; y += 12) q.px(x + 2, y, 4); }
  for (let j = 0; j < 44; j++) { const w = Math.round(30 * (1 - Math.sqrt(Math.max(0, 1 - ((43 - j) / 44) ** 2)))); q.ret(0, j, w, 1, 4); q.ret(LARGURA - w, j, w, 1, 4); }
  q.ret(0, 84, LARGURA, 32, 16); q.ret(0, 82, LARGURA, 2, 19); for (let x = 4; x < LARGURA; x += 16) { q.ret(x + 3, 97, 3, 1, 19); q.ret(x + 4, 96, 1, 3, 19); }
  m.chao(q, RODAPE, 'tabua', 11, 12); q.ret(0, RODAPE - 1, LARGURA, 1, 1);
  if (!janela) return;
  m.objeto(q, 78, 40, 44, 40, (o) => { o.elipse(22, 20, 22, 20, 19); o.elipse(22, 20, 19, 17, 27); for (let j = 0; j < 20; j++) { const w = Math.round(3 + j * 0.85); for (let i = -w; i <= w; i++) { const dx = i; const y = 14 + j; if (((dx / 19) ** 2) + (((y - 20) / 17) ** 2) < 1) o.px(22 + dx, y, Math.floor((i + 40) / 5) % 2 ? 16 : 6); } } o.ret(22, 7, 1, 8, 2); o.ret(23, 7 + ((t >> 2) % 2), 6, 3, 19); });
}
/** A TV que foi vendida: o lugar dela na parede, mais claro, e a antena que ninguém quis. */
export function vendida(q: Quadro, x: number, chao: number, dePapel = false): void {
  m.objeto(q, x, chao - 14, 34, 14, (o) => { o.ret(0, 0, 34, 3, 11); o.ret(2, 3, 3, 11, 12); o.ret(29, 3, 3, 11, 12); }); for (let i = 0; i < 26; i += 2) { q.px(x + 4 + i, chao - 40, 5); q.px(x + 4 + i, chao - 19, 5); } for (let j = 0; j < 22; j += 2) { q.px(x + 3, chao - 40 + j, 5); q.px(x + 30, chao - 40 + j, 5); }
  if (dePapel) tvDePapel(q, x + 3, chao - 39);
  q.linha(x + 12, chao - 15, x + 6, chao - 26, 3); q.linha(x + 14, chao - 15, x + 21, chao - 27, 3); q.ret(x + 10, chao - 17, 7, 3, 1); q.linha(x + 30, chao - 4, x + 38, chao - 1, 1); q.ret(x + 38, chao - 2, 3, 2, 1);
}
/** O teto que pinga: a mancha, a gota e o balde. */
function goteira(q: Quadro, x: number, t: number): void {
  q.elipse(x, 34, 9, 4, 4); q.elipse(x + 3, 36, 5, 3, 3); const g = t % 16; if (g < 12) q.ret(x, 38 + g * 7, 1, 3, 27); else q.ret(x - 3, RODAPE + 1, 7, 1, 28);
  m.objeto(q, x - 7, RODAPE, 15, 13, (o) => { o.ret(0, 0, 15, 2, 28); o.ret(1, 2, 13, 11, 27); o.ret(11, 2, 2, 11, 26); });
}

/** A tinta do dia de pintar a sala: azul-claro, que nenhuma casa tem de começo. */
export const corNova = (_nivel: number): [number, number] => [28, 27];
/** O sofá de cada casa (a cor, a sombra e a luz): o da tela do ano é o mesmo de todas as cenas em casa. */
export const SOFAS: Readonly<Record<number, readonly [number, number, number]>> = { 0: [26, 25, 27], 1: [26, 25, 27], 2: [18, 16, 19], 3: [3, 2, 4], 4: [29, 21, 27], 5: [17, 16, 18], 6: [6, 4, 5], 7: [26, 25, 27], 8: [6, 5, 28], 9: [26, 25, 27] };
export function casa(q: Quadro, x: Ctx): void {
  const falta = x.aperto === 2 && x.nivel <= 5;
  const aparelho: typeof aparelhoDaEpoca = (o, era, px, chao, k, w) => (x.semTV && nivel <= 5 ? vendida(o, px, chao, x.tvDePapel) : aparelhoDaEpoca(o, era, px, chao, k, w));
  const { t, semente, noite, nivel } = x;
  const parede: typeof m.parede = (o, h, tipo, c, s) => (x.pintada ? m.parede(o, h, 'lisa', ...corNova(nivel)) : m.parede(o, h, tipo, c, s));
  const luz = x.ligado('luz', noite || nivel > 4);
  const ceu = noite ? 25 : 28;
  const ver = (o: Quadro): void => horizonte(o, t, semente, noite, x.cidade);
  const verde = (o: Quadro): void => { horizonte(o, t, semente, noite, x.cidade); o.ret(0, o.h - 14, o.w, 14, 22); for (let i = 0; i < o.w; i += 9) o.elipse(i, o.h - 14, 6, 6, (i / 9) % 2 ? 22 : 23); };
  const mar = (o: Quadro): void => { const y = Math.round(o.h * 0.55); o.ret(0, y, o.w, o.h - y, 26); for (let i = 0; i < 14; i++) o.ret((i * 23 + (t >> 1)) % o.w, y + 3 + ((i * 7) % (o.h - y - 5)), 6, 1, 28); o.elipse(o.w - 14, 12, 5, 5, noite ? 5 : 19); o.ret(0, o.h - 6, o.w, 6, 20); };
  const tv = x.canal('tv') * 9 + t;
  if (x.trailer) {
    trailer(q, t); m.cama(q, 8, RODAPE + 12, 52, 16, 15); aparelho(q, x.era === 'telas' ? 'botoes' : x.era, 142, RODAPE + 10, tv);
    m.objeto(q, 32, 46, 24, 32, (o) => { o.ret(0, 0, 24, 32, 20); o.ret(0, 0, 24, 9, 16); o.ret(3, 3, 18, 2, 6); o.elipse(12, 18, 6, 6, 6); o.elipse(12, 19, 2, 2, 16); o.px(9, 16, 0); o.px(15, 16, 0); o.ret(5, 27, 14, 2, 26); });
    m.objeto(q, 140, 46, 24, 32, (o) => { o.ret(0, 0, 24, 32, 26); o.ret(0, 23, 24, 9, 19); o.linha(4, 2, 9, 12, 6); o.linha(20, 2, 15, 12, 6); o.ret(8, 12, 9, 1, 6); o.elipse(12, 8, 2, 2, 9); o.ret(11, 13, 3, 6, 16); });
    for (let i = 0; i < 3; i++) q.elipse(106 + i * 9, RODAPE + 3 - (i === 1 ? 4 : 0), 4, 4, [19, 27, 23][i]!);
    tapete(q, 30, 25, 31, 50); luzDoTeto(q, x.era, 66, t, luz, 26);
  } else switch (nivel) {
    case 0:
      parede(q, RODAPE, 'descascada', 10, 11); m.chao(q, RODAPE, 'cimento', 3, 2);
      m.janela(q, 84, 46, 28, 26, ceu, t, 255, ver); m.colchao(q, 24, RODAPE + 14, 56); m.mesa(q, 128, RODAPE + 8, 30, 'cafe');
      m.objeto(q, 168, RODAPE - 6, 14, 14, (o) => { o.ret(0, 2, 14, 12, 26); o.ret(11, 2, 3, 12, 25); o.ret(0, 2, 14, 2, 28); });
      { const g = t % 14; if (g < 11) q.ret(174, 20 + g * 8, 1, 3, 28); else q.ret(172 + (g - 11), RODAPE - 6, 5 - (g - 11), 1, 28); }
      q.linha(30, 52, 74, 56, 0); for (const [i, k] of [[34, 16], [46, 27], [60, 19]] as const) { m.objeto(q, i, 54 + (i >> 4), 10, 13, (o) => { o.ret(0, 0, 10, 13, k); o.ret(8, 0, 2, 13, k - 1); }); }
      luzDoTeto(q, x.era, 104, t, luz, 28); break;
    case 1:
      parede(q, RODAPE, 'lisa', 20, 9); m.chao(q, RODAPE, 'ladrilho', 5, 4); rodape(q, 9, 10);
      m.janela(q, 82, 44, 34, 32, ceu, t, 23, ver); m.cama(q, 14, RODAPE + 14, 60, 27, 26); m.geladeira(q, 128, RODAPE + 6, 6, 5); m.fogao(q, 154, RODAPE + 6, t); m.quadroNaParede(q, 32, 58, 18, 14, 0);
      luzDoTeto(q, x.era, 112, t, luz, 30); break;
    case 2:
      /* creme em cima, a barra verde de tinta a óleo embaixo e o ladrilho de barro */ parede(q, RODAPE, 'lisa', 20, 9); m.chao(q, RODAPE, 'ladrilho', 10, 11); if (!x.pintada) { q.ret(0, RODAPE - 34, LARGURA, 2, 22); q.ret(0, RODAPE - 32, LARGURA, 32, 23); } rodape(q, 22, 21);
      m.janela(q, 78, 42, 36, 32, ceu, t, 20, verde); m.sofa(q, 24, RODAPE + 12, 62, 18, 16, 19); m.filtro(q, 118, RODAPE + 8); aparelho(q, x.era === 'telas' && nivel === 2 ? 'botoes' : x.era, 142, RODAPE + 10, tv); m.quadroNaParede(q, 118, 47, 20, 16, 2); m.quadroNaParede(q, 50, 58, 14, 12, 1);
      luzDoTeto(q, x.era, 128, t, luz, 26); break;
    case 3:
      parede(q, RODAPE, 'listra', 20, 9); m.chao(q, RODAPE, 'tabua', 10, 11); rodape(q, 6, 5);
      m.janela(q, 80, 42, 40, 38, ceu, t, 6, ver); m.sofa(q, 22, RODAPE + 12, 66, 3, 2, 4); aparelho(q, x.era, 130, RODAPE + 8, tv, 32); m.planta(q, 100, RODAPE + 8, t, false); m.quadroNaParede(q, 126, 47, 22, 16, 1); luzDoTeto(q, x.era, 124, t, luz, 24); tapete(q, 19, 18, 20, 60); break;
    case 4:
      parede(q, RODAPE, 'listra', 8, 9); m.chao(q, RODAPE, 'tabua', 11, 12); rodape(q, 6, 4);
      m.janela(q, 76, 40, 48, 42, ceu, t, 17, ver); m.quadroNaParede(q, 130, 47, 20, 16, 2); m.quadroNaParede(q, 34, 70, 14, 12, 0); m.estante(q, 156, RODAPE + 4, 30, 70, 7); aparelho(q, x.era, 126, RODAPE + 6, tv, 30); m.sofa(q, 26, RODAPE + 12, 74, 29, 21, 27); m.abajur(q, 10, RODAPE + 8, luz); m.planta(q, 100, RODAPE + 8, t); tapete(q, 16, 15, 17); break;
    case 5:
      parede(q, RODAPE, 'lisa', 20, 19); m.chao(q, RODAPE, 'tabua', 10, 11); rodape(q, 6, 4);
      m.janela(q, 106, 28, 34, 60, ceu, t, 23, verde); m.estante(q, 14, RODAPE + 4, 34, 72, 9); m.sofa(q, 138, RODAPE + 12, 56, 17, 16, 18); m.planta(q, 46, RODAPE + 10, t); m.quadroNaParede(q, 150, 48, 26, 20, 2); m.lustre(q, 100, t, luz); tapete(q, 22, 21, 23); break;
    case 6:
      parede(q, RODAPE, 'lisa', 4, 3); m.chao(q, RODAPE, 'marmore', 5, 6);
      m.janela(q, 106, 18, 68, 86, ceu, t, 255, ver); m.sofa(q, 20, RODAPE + 13, 86, 6, 4, 5); aparelho(q, x.era, 134, RODAPE + 10, tv, 44); m.planta(q, 108, RODAPE + 10, t); m.lustre(q, 60, t, luz); tapete(q, 1, 0, 2); break;
    case 7:
      parede(q, RODAPE, 'painel', 6, 5); m.chao(q, RODAPE, 'marmore', 6, 9); m.escada(q, 134, RODAPE + 4); m.coluna(q, 6, RODAPE + 2); m.coluna(q, 112, RODAPE + 2);
      m.lareira(q, 44, RODAPE + 4, t); m.quadroNaParede(q, 50, 30, 32, 26, 1); m.vaso(q, 96, RODAPE + 8, 27); m.lustre(q, 100, t, luz); tapete(q, 15, 1, 19); break;
    case 8:
      parede(q, RODAPE, 'lisa', 6, 5); m.chao(q, RODAPE, 'marmore', 8, 20); m.janela(q, 98, 16, 72, 90, ceu, t, 255, mar); m.coluna(q, 8, RODAPE + 2); m.coluna(q, 176, RODAPE + 2); m.piano(q, 128, RODAPE + 14); m.sofa(q, 28, RODAPE + 13, 72, 6, 5, 28); m.planta(q, 104, RODAPE + 8, t); m.lustre(q, 100, t, luz); tapete(q, 29, 21, 28); break;
    default:
      parede(q, RODAPE, 'painel', 16, 15); m.chao(q, RODAPE, 'marmore', 6, 5); m.coluna(q, 4, RODAPE + 2, 6, true); m.coluna(q, 50, RODAPE + 2, 6, true); m.coluna(q, 134, RODAPE + 2, 6, true); m.coluna(q, 180, RODAPE + 2, 6, true);
      m.janela(q, 24, 34, 22, 62, ceu, t, 255, verde); m.janela(q, 154, 34, 22, 62, ceu, t, 255, verde); m.trono(q, 83, RODAPE + 8); m.lustre(q, 100, t, luz); m.vaso(q, 68, RODAPE + 8, 27); m.vaso(q, 120, RODAPE + 8, 27);
      for (let j = 0; j < 44; j++) { const w = 18 + j * 0.9; q.ret(Math.round(100 - w), RODAPE + 1 + j, Math.round(w * 2), 1, 16); q.ret(Math.round(100 - w), RODAPE + 1 + j, 3, 1, 19); q.ret(Math.round(100 + w - 3), RODAPE + 1 + j, 3, 1, 18); }
  }
  if (falta && nivel > 0 && nivel <= 4) goteira(q, 112, t);
  if (x.era !== 'telas' && !x.trailer && !x.paredeCheia) paredeDaEpoca(q, x.era, nivel, t);
}

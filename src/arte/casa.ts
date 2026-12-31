import { type Ctx, horizonte, LARGURA, PES, RODAPE } from './base.ts';
import { aparelho, luzDoTeto, paredeDaEpoca } from './epoca.ts';
import * as m from './moveis.ts';
import type { Quadro } from './quadro.ts';

/** Os dez níveis de casa, do quarto alugado ao palácio. */
export const NIVEIS_DE_CASA = ['quarto alugado', 'quitinete', 'casa de telha', 'apartamento pequeno', 'apartamento', 'casa com quintal', 'cobertura', 'mansão', 'mansão de praia', 'palácio'] as const;

const tapete = (q: Quadro, c: number, s: number, l: number, meia = 74): void => {
  for (let j = 0; j < 18; j++) { const w = meia - Math.abs(j - 9) * 1.5; q.ret(Math.round(100 - w), PES - 13 + j, Math.round(w * 2), 1, j < 2 || j > 15 ? s : j % 5 === 0 ? l : c); }
};
const rodape = (q: Quadro, c: number, s: number): void => { q.ret(0, RODAPE - 5, LARGURA, 5, c); q.ret(0, RODAPE - 1, LARGURA, 1, s); };

export function casa(q: Quadro, x: Ctx): void {
  const { t, semente, noite, nivel } = x;
  const luz = x.ligado('luz', noite || nivel > 4);
  const ceu = noite ? 25 : 28;
  const ver = (o: Quadro): void => horizonte(o, t, semente, noite);
  const verde = (o: Quadro): void => { horizonte(o, t, semente, noite); o.ret(0, o.h - 14, o.w, 14, 22); for (let i = 0; i < o.w; i += 9) o.elipse(i, o.h - 14, 6, 6, (i / 9) % 2 ? 22 : 23); };
  const mar = (o: Quadro): void => { const y = Math.round(o.h * 0.55); o.ret(0, y, o.w, o.h - y, 26); for (let i = 0; i < 14; i++) o.ret((i * 23 + (t >> 1)) % o.w, y + 3 + ((i * 7) % (o.h - y - 5)), 6, 1, 28); o.elipse(o.w - 14, 12, 5, 5, noite ? 5 : 19); o.ret(0, o.h - 6, o.w, 6, 20); };
  const tv = x.canal('tv') * 9 + t;
  switch (nivel) {
    case 0:
      m.parede(q, RODAPE, 'descascada', 10, 11); m.chao(q, RODAPE, 'cimento', 3, 2);
      m.janela(q, 84, 46, 28, 26, ceu, t, 255, ver); m.colchao(q, 24, RODAPE + 14, 56); m.mesa(q, 128, RODAPE + 8, 30, 'cafe');
      m.objeto(q, 168, RODAPE - 6, 14, 14, (o) => { o.ret(0, 2, 14, 12, 26); o.ret(11, 2, 3, 12, 25); o.ret(0, 2, 14, 2, 28); });
      { const g = t % 14; if (g < 11) q.ret(174, 20 + g * 8, 1, 3, 28); else q.ret(172 + (g - 11), RODAPE - 6, 5 - (g - 11), 1, 28); }
      q.linha(30, 52, 74, 56, 0); for (const [i, k] of [[34, 16], [46, 27], [60, 19]] as const) { m.objeto(q, i, 54 + (i >> 4), 10, 13, (o) => { o.ret(0, 0, 10, 13, k); o.ret(8, 0, 2, 13, k - 1); }); }
      luzDoTeto(q, x.era, 104, t, luz, 28); break;
    case 1:
      m.parede(q, RODAPE, 'lisa', 20, 9); m.chao(q, RODAPE, 'ladrilho', 5, 4); rodape(q, 9, 10);
      m.janela(q, 82, 44, 34, 32, ceu, t, 23, ver); m.cama(q, 14, RODAPE + 14, 60, 27, 26); m.geladeira(q, 128, RODAPE + 6, 6, 5); m.fogao(q, 154, RODAPE + 6, t); m.quadroNaParede(q, 32, 58, 18, 14, 0);
      luzDoTeto(q, x.era, 112, t, luz, 30); break;
    case 2:
      m.parede(q, RODAPE, 'lisa', 23, 22); m.chao(q, RODAPE, 'ladrilho', 16, 15); q.ret(0, RODAPE - 34, LARGURA, 2, 22); q.ret(0, RODAPE - 32, LARGURA, 32, 22); rodape(q, 21, 21);
      m.janela(q, 78, 42, 36, 32, ceu, t, 20, verde); m.sofa(q, 24, RODAPE + 12, 62, 18, 16, 19); m.filtro(q, 118, RODAPE + 8); aparelho(q, x.era === 'telas' && nivel === 2 ? 'botoes' : x.era, 142, RODAPE + 10, tv); m.quadroNaParede(q, 26, 54, 20, 16, 2); m.quadroNaParede(q, 50, 58, 14, 12, 1);
      luzDoTeto(q, x.era, 128, t, luz, 26); break;
    case 3:
      m.parede(q, RODAPE, 'lisa', 28, 27); m.chao(q, RODAPE, 'tabua', 10, 11); rodape(q, 6, 5);
      m.janela(q, 80, 42, 40, 38, ceu, t, 6, ver); m.sofa(q, 22, RODAPE + 12, 66, 3, 2, 4); aparelho(q, x.era, 130, RODAPE + 8, tv, 32); m.planta(q, 100, RODAPE + 8, t, false); m.quadroNaParede(q, 34, 52, 22, 16, 1); luzDoTeto(q, x.era, 124, t, luz, 24); tapete(q, 19, 18, 20, 60); break;
    case 4:
      m.parede(q, RODAPE, 'listra', 8, 9); m.chao(q, RODAPE, 'tabua', 11, 12); rodape(q, 6, 4);
      m.janela(q, 76, 40, 48, 42, ceu, t, 17, ver); m.quadroNaParede(q, 30, 48, 20, 16, 2); m.quadroNaParede(q, 34, 70, 14, 12, 0); m.estante(q, 156, RODAPE + 4, 30, 70, 7); aparelho(q, x.era, 126, RODAPE + 6, tv, 30); m.sofa(q, 26, RODAPE + 12, 74, 29, 21, 27); m.abajur(q, 10, RODAPE + 8, luz); m.planta(q, 100, RODAPE + 8, t); tapete(q, 16, 15, 17); break;
    case 5:
      m.parede(q, RODAPE, 'lisa', 20, 19); m.chao(q, RODAPE, 'tabua', 10, 11); rodape(q, 6, 4);
      m.janela(q, 66, 28, 70, 74, ceu, t, 23, verde); m.estante(q, 14, RODAPE + 4, 34, 72, 9); m.sofa(q, 138, RODAPE + 12, 56, 17, 16, 18); m.planta(q, 46, RODAPE + 10, t); m.quadroNaParede(q, 150, 48, 26, 20, 2); m.lustre(q, 100, t, luz); tapete(q, 22, 21, 23); break;
    case 6:
      m.parede(q, RODAPE, 'lisa', 4, 3); m.chao(q, RODAPE, 'marmore', 5, 6);
      m.janela(q, 26, 18, 148, 86, ceu, t, 255, ver); m.sofa(q, 20, RODAPE + 13, 86, 6, 4, 5); aparelho(q, x.era, 134, RODAPE + 10, tv, 44); m.planta(q, 108, RODAPE + 10, t); m.lustre(q, 60, t, luz); tapete(q, 1, 0, 2); break;
    case 7:
      m.parede(q, RODAPE, 'painel', 6, 5); m.chao(q, RODAPE, 'marmore', 6, 9); m.escada(q, 134, RODAPE + 4); m.coluna(q, 6, RODAPE + 2); m.coluna(q, 112, RODAPE + 2);
      m.lareira(q, 44, RODAPE + 4, t); m.quadroNaParede(q, 50, 30, 32, 26, 1); m.vaso(q, 96, RODAPE + 8, 27); m.lustre(q, 100, t, luz); tapete(q, 15, 1, 19); break;
    case 8:
      m.parede(q, RODAPE, 'lisa', 6, 5); m.chao(q, RODAPE, 'marmore', 8, 20); m.janela(q, 30, 16, 140, 90, ceu, t, 255, mar); m.coluna(q, 8, RODAPE + 2); m.coluna(q, 176, RODAPE + 2); m.piano(q, 128, RODAPE + 14); m.sofa(q, 28, RODAPE + 13, 72, 6, 5, 28); m.planta(q, 104, RODAPE + 8, t); m.lustre(q, 100, t, luz); tapete(q, 29, 21, 28); break;
    default:
      m.parede(q, RODAPE, 'painel', 16, 15); m.chao(q, RODAPE, 'marmore', 6, 5); m.coluna(q, 4, RODAPE + 2, 6, true); m.coluna(q, 50, RODAPE + 2, 6, true); m.coluna(q, 134, RODAPE + 2, 6, true); m.coluna(q, 180, RODAPE + 2, 6, true);
      m.janela(q, 24, 34, 22, 62, ceu, t, 255, verde); m.janela(q, 154, 34, 22, 62, ceu, t, 255, verde); m.trono(q, 83, RODAPE + 8); m.lustre(q, 100, t, luz); m.vaso(q, 68, RODAPE + 8, 27); m.vaso(q, 120, RODAPE + 8, 27);
      for (let j = 0; j < 44; j++) { const w = 18 + j * 0.9; q.ret(Math.round(100 - w), RODAPE + 1 + j, Math.round(w * 2), 1, 16); q.ret(Math.round(100 - w), RODAPE + 1 + j, 3, 1, 19); q.ret(Math.round(100 + w - 3), RODAPE + 1 + j, 3, 1, 18); }
  }
  if (x.era !== 'telas') paredeDaEpoca(q, x.era, nivel, t);
}

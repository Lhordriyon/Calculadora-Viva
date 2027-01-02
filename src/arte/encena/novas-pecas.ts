/** O que as histórias que eram só texto têm em comum: o lugar pelo nome, o papel, a medalha, a mala, a caixa, a multidão de longe. */
import { ceu } from '../fora.ts';
import { cabecaSolta, type Expressao } from '../gente.ts';
import { escrever, larguraDe } from '../letras.ts';
import { LUGARES } from '../lugares.ts';
import { chao, objeto, parede } from '../moveis.ts';
import type { Quadro } from '../quadro.ts';
import { quemE, type Passo } from './kit.ts';

export type C = Parameters<Passo>[0];
type Ponto = readonly [number, number];
export const lugar = (c: C, nome: keyof typeof LUGARES, mais: Partial<C['e']['ctx']> = {}): void => { LUGARES[nome](c.q, { ...c.e.ctx, ...mais }); };
/** O vaivém de um passo, para o que balança. */
export const vem = (c: C, passo = 4): 0 | 1 => (c.t % (passo * 2) < passo ? 0 : 1);
export const diz = (c: C, r: RegExp): boolean => r.test(c.e.resultado ?? '') || r.test(c.e.texto ?? '');
/** Uma palavra que concorda com quem joga. */
export const oa = (c: C, o: string, a: string): string => (c.e.eu.mulher ? a : o);
export const medalha = (q: Quadro, [x, y]: Ponto, cor = 19): void => { const a = Math.round(x), b = Math.round(y); for (const d of [-4, 4]) q.linha(a + d, b + 9, a, b + 18, 16); q.elipse(a, b + 20, 5, 5, 0); q.elipse(a, b + 20, 4, 4, cor); q.ret(a - 1, b + 18, 2, 4, 6); };
/** Uma folha com o que está escrito nela. */
export const folhaCom = (q: Quadro, x: number, y: number, w: number, h: number, linhas: readonly (readonly [string, number])[], fundo = 6): void => objeto(q, Math.round(x), Math.round(y), w, h, (o) => { o.ret(0, 0, w, h, fundo); let j = 4; for (const [l, cor] of linhas) { if (l) escrever(o, Math.round((w - larguraDe(l)) / 2), j, l, cor); else for (let k = 0; k < 2; k++) o.ret(4, j + k * 3, w - 8 - k * 4, 1, 4); j += l ? 8 : 7; } });
export const mala = (q: Quadro, x: number, y: number, cor = 16, w = 24): void => objeto(q, x, y - 20, w, 20, (o) => { o.ret((w >> 1) - 4, 0, 8, 2, 1); o.ret((w >> 1) - 4, 0, 2, 4, 1); o.ret((w >> 1) + 2, 0, 2, 4, 1); o.ret(0, 4, w, 16, cor); o.ret(0, 10, w, 2, 1); o.ret(5, 4, 2, 16, 19); o.ret(w - 7, 4, 2, 16, 19); });
export const caixote = (q: Quadro, x: number, y: number, w = 26, h = 20, letra = ''): void => objeto(q, x, y - h, w, h, (o) => { o.ret(0, 0, w, h, 10); o.ret(0, 0, w, 4, 9); o.ret((w >> 1) - 2, 0, 4, h, 20); if (letra) { o.ret(Math.round((w - larguraDe(letra)) / 2) - 2, 8, larguraDe(letra) + 4, 8, 10); escrever(o, Math.round((w - larguraDe(letra)) / 2), 9, letra, 13); } });
export const balde = (q: Quadro, x: number, y: number, cor = 26, cheio = false): void => objeto(q, x, y - 13, 14, 13, (o) => { for (let j = 0; j < 13; j++) o.ret(j >> 2, j, 14 - (j >> 2) * 2, 1, j < 2 ? 5 : cor); if (cheio) o.ret(1, 1, 12, 2, 28); });
/** Gente de longe: só cabeças e ombros, numa fileira. */
export const plateia = (c: C, y: number, n = 12, braco = false): void => { for (let i = 0; i < n; i++) { const x = 6 + Math.round((i * 192) / n); const b = y + (i % 3) * 2 - ((c.t + i * 3) % 8 < 4 ? 0 : 1); const pele = [8, 10, 11, 12, 9][i % 5]!; c.q.elipse(x, b, 6, 6, 0); c.q.elipse(x, b, 5, 5, [1, 12, 11, 2][i % 4]!); c.q.ret(x - 9, b + 6, 18, 30, 0); c.q.ret(x - 8, b + 6, 16, 30, [16, 26, 22, 30, 18, 29][i % 6]!); if (braco && i % 2) { const k = (c.t + i) % 6 < 3 ? 0 : 3; c.q.ret(x + 6, b - 9 - k, 4, 16, 0); c.q.ret(x + 7, b - 8 - k, 2, 14, pele); } } };
export const sol = (q: Quadro, x: number, y: number, r = 10, cor = 19): void => { q.elipse(x, y, r, r, cor); q.elipse(x, y, r - 3, r - 3, 20); };
/** O cômodo de antes da luz elétrica: a parede caiada, o chão de tábua ou de terra, e a janela de madeira. */
export const caiada = (c: C, o: { noite?: boolean; terra?: boolean; rica?: boolean; janela?: number; fora?: 'noite' } = {}): void => {
  const { q } = c; const [cor, somb] = o.noite ? [13, 14] : o.rica ? [29, 21] : [20, 9];
  parede(q, 106, o.rica ? 'painel' : 'lisa', cor, somb); chao(q, 106, o.terra ? 'terra' : 'tabua', o.noite ? 13 : o.terra ? 10 : 11, o.noite ? 14 : 12);
  q.ret(0, 102, 200, 4, o.noite ? 14 : 12);
  const x = o.janela ?? 128, escuro = o.noite || o.fora === 'noite'; if (x <= 0) return;
  objeto(q, x, 54, 38, 36, (a) => { a.ret(0, 0, 38, 36, 12); a.ret(3, 3, 32, 30, escuro ? 25 : 28); if (escuro) { a.elipse(26, 11, 4, 4, 20); a.px(9, 9, 6); a.px(15, 18, 6); } else a.ret(3, 24, 32, 9, 22); a.ret(18, 3, 2, 30, 12); a.ret(3, 17, 32, 2, 12); });
};
/** A vela ou o lampião. A luz em volta (`r`) se desenha antes de quem está perto, para não cobrir rosto; com `r` zero, só o objeto. */
export const luzinha = (c: C, x: number, y: number, tipo: 'vela' | 'lampiao' = 'vela', r = 30): void => { const { q, t } = c; const k = r + (t % 6 < 3 ? 0 : 1); if (r > 0) for (let d = -k; d <= k; d += 1) { const w = Math.round(Math.sqrt(k * k - d * d)); q.trama(x - w, y + d, w * 2, 1, 19, 4); } if (tipo === 'vela') { objeto(q, x - 2, y, 5, 10, (o) => o.ret(0, 0, 5, 10, 20)); } else objeto(q, x - 5, y - 6, 11, 17, (o) => { o.ret(2, 0, 7, 2, 4); o.ret(1, 2, 9, 9, 28); o.ret(0, 11, 11, 6, 15); }); q.elipse(x, y - 3, 1, 3, 18); q.px(x, y - 3 - (t % 4 < 2 ? 1 : 0), 20); };
/** A rua de terra das cidades de antes, com casas de porta e janela. */
export const ruaAntiga = (c: C, o: { noite?: boolean; tarde?: boolean; seca?: boolean } = {}): void => {
  const { q, t } = c; ceu(q, 104, t, !!o.noite, o.tarde ? 'tarde' : o.seca ? 'quente' : 'claro');
  const cores = o.noite ? [2, 1, 2, 1] : o.seca ? [9, 8, 9, 8] : [6, 28, 20, 31];
  for (let i = 0; i < 4; i++) objeto(q, i * 52 - 8, 62, 50, 44, (a) => { a.ret(0, 6, 50, 38, cores[i]!); a.ret(0, 0, 50, 7, o.noite ? 13 : 15); for (let k = 0; k < 50; k += 5) a.ret(k, 0, 1, 7, o.noite ? 14 : 16); a.ret(7, 15, 12, 29, o.noite ? 14 : [22, 26, 15, 12][i]!); a.ret(27, 17, 15, 14, 12); a.ret(28, 18, 13, 12, o.noite ? (i % 2 ? 19 : 1) : [22, 26, 15, 12][i]!); a.ret(34, 18, 1, 12, 12); });
  chao(q, 106, 'terra', o.noite ? 13 : 10, o.noite ? 14 : 11); q.ret(0, 105, 200, 2, o.noite ? 1 : 4);
};
/** O rosto de alguém num retrato, num crachá ou numa foto: só a cabeça, dentro de uma moldura. */
export const retrato = (c: C, quem: string, x: number, y: number, fundo = 28, expr: Expressao = 'sorriso', legenda = '', cor = 1): void => { const { ap } = quemE(c, quem); const h = legenda ? 50 : 40; objeto(c.q, x, y, 38, h, (o) => { o.ret(0, 0, 38, h, 6); o.ret(3, 3, 32, 34, fundo); const k = cabecaSolta(ap, { vira: 0, expr }).recorte(6, 7, 32, 34); o.colar(k, 3, 3); o.ret(12, 35, 14, 2, [26, 16, 22][c.e.eu.idade % 3]!); if (legenda) escrever(o, Math.round((38 - larguraDe(legenda)) / 2), 41, legenda, cor); }); };
/** Duas estacas, para a placa da rua não ficar no ar. */
export const estacas = (q: Quadro, cx: number, y: number, chaoDela: number, meia = 14): void => { for (const d of [-meia, meia - 2]) { q.ret(cx + d - 1, y, 4, chaoDela - y, 0); q.ret(cx + d, y, 2, chaoDela - y, 12); } };
/** A sacola de mercado ou de feira. */
export const sacola = (q: Quadro, x: number, y: number, cor = 6, cheia = true): void => objeto(q, x - 8, y - 18, 17, 18, (o) => { o.ret(5, 0, 2, 5, cor); o.ret(10, 0, 2, 5, cor); o.ret(1, 5, 15, 13, cor); o.ret(1, 15, 15, 3, cor === 6 ? 5 : 1); if (cheia) { o.ret(6, 8, 5, 4, 23); } });
/** O sol do céu pronto some: a cena tem o sol dela, perto do horizonte. */
export const semSol = (q: Quadro): void => { const c = q.ler(104, 44); for (let y = 36; y < 58; y++) for (let x = 118; x < 156; x++) if (q.ler(x, y) === 19 || q.ler(x, y) === 20) q.px(x, y, y < 54 ? c : q.ler(104, y)); };
/** O boné, por cima do cabelo de quem o usa. */
export const bone = (q: Quadro, cabeca: Ponto, cor = 16, aba: 1 | -1 = -1): void => { const x = Math.round(cabeca[0]), y = Math.round(cabeca[1]) - 27; objeto(q, x - 16, y - 2, 33, 12, (o) => { for (let j = 0; j < 9; j++) { const w = 15 + Math.min(9, j * 2); o.ret(16 - (w >> 1), j, w, 1, cor); } o.ret(aba < 0 ? 0 : 16, 8, 17, 3, cor === 16 ? 15 : 25); o.ret(13, 3, 6, 4, 6); }); };

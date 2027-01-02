import { horizonte, RODAPE } from '../base.ts';
import { arvore, casinha, ceu } from '../fora.ts';
import { escrever, larguraDe } from '../letras.ts';
import { chao, janela, objeto, parede } from '../moveis.ts';
import { sorte, type Quadro } from '../quadro.ts';
import { posar } from '../corpo.ts';
import type { Aparencia } from '../gente.ts';
import { noQuarto } from './mural.ts';
import { SOFAS } from '../casa.ts';
import { alguem, sala, type Encenada } from './pecas.ts';

/** O balão de fala com letra grande, para a palavra que é a cena. */
export function balao(q: Quadro, cx: number, y: number, texto: string, cor = 0, k = 2, bico = 0): void {
  const w = larguraDe(texto, k) + 10;
  const h = 5 * k + 8;
  // No alto, à direita, ficam os botões: o balão para antes deles, e o bico se estica até quem fala.
  const x = Math.round(Math.max(24, Math.min((y < 84 ? 134 : 176) - w, cx - w / 2)));
  if (cx > x + w - 9) { bico = 1; cx = x + w - 9; }
  q.ret(x + 2, y, w - 4, h, 0); q.ret(x, y + 2, w, h - 4, 0); q.ret(x + 1, y + 1, w - 2, h - 2, 0);
  q.ret(x + 2, y + 1, w - 4, h - 2, 6); q.ret(x + 1, y + 2, w - 2, h - 4, 6);
  for (let i = 0; i < 6; i++) { q.ret(cx - 3 + (i >> 1) + bico * i, y + h - 1 + i, 7 - i, 1, 6); q.px(cx - 4 + (i >> 1) + bico * i, y + h - 1 + i, 0); q.px(cx + 4 - (i >> 1) + bico * i, y + h - 1 + i, 0); }
  escrever(q, x + 5, y + 4, texto, cor, k);
}
/** O balão do pensamento, com o que se imagina desenhado dentro. */
export function nuvemDePensar(q: Quadro, cx: number, cy: number, rx: number, ry: number, de: readonly [number, number], dentro: () => void): void {
  for (const mais of [1, 0]) for (const [i, j, r] of [[0, 0, 1], [-0.7, 0.25, 0.62], [0.7, 0.25, 0.62], [-0.4, -0.45, 0.62], [0.42, -0.42, 0.62]] as const) q.elipse(cx + i * rx, cy + j * ry, rx * r * (r === 1 ? 0.86 : 1) + mais, ry * r * (r === 1 ? 0.9 : 1) + mais, mais ? 0 : 6);
  for (const [u, r] of [[0.35, 3], [0.65, 2], [0.88, 1]] as const) { const x = cx + (de[0] - cx) * u; const y = cy + ry * 0.7 + (de[1] - cy - ry * 0.7) * u; q.elipse(x, y, r + 1, r + 1, 0); q.elipse(x, y, r, r, 6); }
  dentro();
}
/** O relógio de parede: a volta que os ponteiros deram é o tempo que passou. */
export function relogioDeParede(q: Quadro, x: number, y: number, minutos: number): void {
  q.elipse(x, y, 9, 9, 0); q.elipse(x, y, 8, 8, 16); q.elipse(x, y, 7, 7, 6);
  for (const [i, j] of [[0, -6], [6, 0], [0, 6], [-6, 0]] as const) q.px(x + i, y + j, 2);
  const g = (v: number, r: number, c: number): void => { const a = v * Math.PI * 2 - Math.PI / 2; q.linha(x, y, Math.round(x + Math.cos(a) * r), Math.round(y + Math.sin(a) * r), c); };
  g(minutos / 60, 6, 0); g(minutos / 720, 4, 0); q.px(x, y, 16);
}

/** A cozinha da casa: a pia, o fogão, o armário. Quanto menos dinheiro, menos coisa em cima. */
export function cozinha(q: Quadro, e: Encenada, panela = true): void {
  const { nivel } = e.ctx;
  sala(q, e, 0);
  const pobre = nivel <= 2;
  const [c, s] = pobre ? [11, 12] : nivel >= 6 ? [6, 5] : [29, 21];
  for (let y = 84; y < 100; y += 6) for (let x = 0; x < 200; x += 6) { q.ret(x, y, 5, 5, (x + y) % 12 ? 6 : 28); q.ret(x + 5, y, 1, 6, 5); q.ret(x, y + 5, 6, 1, 5); }
  // a bancada com a pia, e a água que pinga
  objeto(q, 112, 98, 62, 34, (o) => {
    o.ret(0, 0, 62, 5, pobre ? 4 : 5); o.ret(0, 4, 62, 1, 3); o.ret(2, 5, 58, 27, c); for (let i = 0; i < 4; i++) { o.ret(4 + i * 14, 8, 12, 21, s); o.ret(5 + i * 14, 9, 10, 19, c); o.ret(13 + i * 14, 16, 1, 4, 19); } o.ret(2, 32, 58, 2, 1);
  });
  q.ret(122, 98, 18, 3, 3); q.linha(132, 90, 132, 97, 3); q.ret(127, 89, 6, 2, 3); q.ret(127, 91, 1, 2, 3); const g = e.t % 10; if (g < 6) q.px(127, 93 + g, 28);
  if (!pobre) { objeto(q, 110, 62, 66, 18, (o) => { o.ret(0, 0, 66, 18, c); for (let i = 0; i < 4; i++) { o.ret(1 + i * 16, 2, 14, 14, s); o.ret(2 + i * 16, 3, 12, 12, c); } }); }
  else { q.ret(146, 78, 30, 2, 12); q.ret(150, 70, 6, 8, 19); q.ret(160, 72, 5, 6, 16); }
  // o fogão
  objeto(q, 28, 100, 30, 34, (o) => { o.ret(0, 3, 30, 31, nivel >= 6 ? 4 : 6); o.ret(0, 3, 30, 2, 3); o.ret(4, 13, 22, 14, 1); o.ret(6, 15, 18, 9, nivel ? 18 : 2); for (let i = 4; i < 28; i += 6) o.ret(i, 8, 2, 2, 16); o.ret(3, 1, 9, 2, 1); o.ret(18, 1, 9, 2, 1); });
  if (panela) { objeto(q, 31, 89, 14, 12, (o) => { o.ret(1, 2, 12, 10, 4); o.ret(0, 1, 14, 2, 3); o.ret(5, 0, 4, 1, 1); o.ret(11, 3, 2, 9, 3); }); }
}
/** O quarto de quem cresce: a cama, a escrivaninha, os pôsteres da idade. */
export function quarto(q: Quadro, e: Encenada, noite = false): void {
  const { nivel } = e.ctx; q.sofa = SOFAS[nivel];
  const cor = [10, 20, 8, 28, 20, 8, 4, 6, 6, 20][nivel] ?? 8;
  parede(q, RODAPE, nivel === 0 ? 'descascada' : 'listra', noite ? 25 : cor, noite ? 26 : [11, 9, 9, 27, 9, 9, 5, 5, 5, 9][nivel] ?? 9);
  if (nivel > 0) q.ret(0, RODAPE - 24, q.w, 2, noite ? 26 : 6);
  chao(q, RODAPE, nivel <= 1 ? 'cimento' : 'tabua', noite ? 2 : nivel <= 1 ? 3 : 11, noite ? 1 : nivel <= 1 ? 2 : 12);
  q.ret(0, RODAPE - 3, q.w, 3, noite ? 2 : 6);
  janela(q, 130, 58, 38, 36, noite ? 25 : 28, e.t, e.eu.idade < 12 ? 27 : 30, (o) => horizonte(o, e.t, e.ctx.semente, noite, e.ctx.cidade));
  if (noite) q.elipse(156, 68, 4, 4, 20);
  if (nivel >= 6) {
    for (let x = 4; x < q.w; x += 28) { q.ret(x, RODAPE - 22, 24, 18, noite ? 26 : 5); q.ret(x + 1, RODAPE - 21, 22, 16, noite ? 25 : 6); } q.ret(0, RODAPE - 25, q.w, 2, nivel >= 8 ? 19 : 11);
    const [c, s] = nivel >= 9 ? [16, 15] : nivel === 8 ? [26, 25] : [22, 21]; for (const x of [122, 168]) { q.ret(x, 52, 9, 48, 0); q.ret(x + 1, 52, 7, 47, noite ? s : c); for (const k of [2, 5]) q.ret(x + k, 54, 1, 44, noite ? 1 : s); q.ret(x, 78, 9, 2, 19); } q.ret(118, 49, 63, 4, 19);
    q.ret(16, 140, 168, 20, noite ? s : c); q.ret(16, 140, 168, 1, 19); q.ret(20, 143, 160, 1, 19);
  }
  noQuarto(q, e.ctx.mural ?? []);
}
/** A cama de lado, com a cabeceira à esquerda. */
export function camaDeLado(q: Quadro, x: number, y: number, w: number, cor: number, quem?: () => void): void {
  objeto(q, x, y - 22, 5, 26, (o) => { o.ret(0, 0, 5, 26, 12); o.ret(0, 0, 5, 2, 11); });
  objeto(q, x + 4, y - 10, w - 4, 14, (o) => { o.ret(0, 0, w - 4, 8, 6); o.ret(0, 7, w - 4, 4, 12); o.ret(w - 8, 10, 3, 4, 12); o.ret(1, 10, 3, 4, 12); });
  objeto(q, x + 6, y - 14, 18, 6, (o) => { o.ret(0, 0, 18, 6, 6); o.ret(0, 4, 18, 2, 5); });
  quem?.();
  if (cor >= 0) objeto(q, x + 26, y - 15, w - 28, 15, (o) => { o.ret(0, 0, w - 28, 15, cor); o.ret(0, 0, 5, 15, 6); for (let i = 9; i < w - 30; i += 8) o.ret(i, 1, 2, 13, cor === 16 ? 15 : 25); });
}

/** A escola de cada um: a municipal tem grade e mural; a cara tem horta e vidro. */
export function salaDeAula(q: Quadro, e: Encenada, quadro: readonly string[]): void {
  const rica = e.ctx.nivel >= 5;
  parede(q, RODAPE, 'lisa', rica ? 6 : 20, rica ? 5 : 9); chao(q, RODAPE, rica ? 'tabua' : 'ladrilho', rica ? 10 : 5, rica ? 11 : 4);
  q.ret(0, 98, q.w, 18, rica ? 28 : 23); q.ret(0, 97, q.w, 1, rica ? 27 : 22);
  // A lousa fica à esquerda: à direita, no celular, ficam os botões.
  objeto(q, 20, 52, 104, 40, (o) => { o.ret(0, 0, 104, 40, rica ? 4 : 11); o.ret(3, 3, 98, 34, rica ? 6 : 21); });
  quadro.forEach((l, i) => escrever(q, 72 - Math.round(larguraDe(l, i ? 1 : 2) / 2), 60 + i * 15, l, rica ? 26 : i ? 19 : 6, i ? 1 : 2));
  for (const [x, c] of [[134, 16], [150, 27], [166, 31]] as const) { q.ret(x, 74, 9, 12, 6); q.ret(x + 1, 76, 7, 5, c); q.ret(x + 2, 83, 5, 1, 3); q.px(x + 4, 74, 16); }
}
export function carteira(q: Quadro, x: number, y: number): void {
  objeto(q, x - 19, y - 24, 38, 26, (o) => { o.ret(0, 0, 38, 4, 10); o.ret(0, 3, 38, 2, 12); o.ret(4, 5, 30, 8, 11); o.ret(5, 13, 2, 13, 3); o.ret(31, 13, 2, 13, 3); });
}
/** O pátio do recreio. */
export function patio(q: Quadro, e: Encenada): void {
  const rica = e.ctx.nivel >= 5;
  ceu(q, 92, e.t, false, 'claro');
  q.ret(0, 62, q.w, 34, rica ? 6 : 20); q.ret(0, 60, q.w, 3, rica ? 27 : 26);
  for (let x = 6; x < 200; x += 34) { q.moldura(x, 68, 22, 15, 28, rica ? 4 : 26); q.ret(x + 10, 69, 2, 13, rica ? 4 : 26); q.linha(x + 2, 80, x + 8, 71, 6); }
  q.ret(0, 90, q.w, 6, 27);
  q.ret(0, 96, q.w, 64, rica ? 23 : 4); q.ret(0, 96, q.w, 1, 1);
  if (rica) for (let i = 0; i < 60; i++) q.ret(Math.floor(sorte(i, 'gx') * 200), 98 + Math.floor(sorte(i, 'gy') * 60), 1, 2, 22);
  else { for (let i = 0; i < 4; i++) q.moldura(64 + (i % 2) * 14, 104 + (i >> 1) * 12, 15, 13, 4, 6); q.linha(0, 140, 200, 140, 6); }
  if (rica) arvore(q, 176, 104, e.t, 'copa');
}
/** A pracinha com o tanque de areia. */
export function pracinha(q: Quadro, t: number, brinquedo = true, nivel = 0): void {
  ceu(q, 96, t, false, 'claro');
  casinha(q, 8, 94, 34, 20, 9, 16, false); casinha(q, 48, 94, 30, 28, 27, 16, false); casinha(q, 148, 94, 36, 17, 16, 15, false);
  q.ret(0, 92, q.w, 68, 23); for (let i = 0; i < 80; i++) q.ret(Math.floor(sorte(i, 'px') * 200), 95 + Math.floor(sorte(i, 'py') * 64), 1, 2, i % 3 ? 22 : 24);
  arvore(q, 104, 100, t, 'ipe');
  if (brinquedo) objeto(q, 142, 74, 42, 42, (o) => { o.ret(28, 4, 3, 38, 16); o.ret(39, 4, 3, 38, 16); for (let j = 10; j < 40; j += 7) o.ret(28, j, 14, 2, 19); for (let i = 0; i < 27; i++) o.ret(i, 38 - Math.round(i * 1.25), 2, 4, i % 6 < 3 ? 27 : 26); });
  // Quem mora no Palácio não vai à praça sozinho: o carro preto encosta, e alguém de terno finge que lê.
  if (nivel >= 7) {
    objeto(q, 8, 82, 62, 24, (o) => { o.ret(14, 0, 34, 10, 1); o.ret(17, 2, 13, 7, 27); o.ret(33, 2, 12, 7, 27); o.ret(0, 9, 62, 11, 1); o.ret(0, 9, 62, 1, 3); o.ret(57, 12, 4, 3, 20); o.ret(1, 12, 3, 3, 16); o.elipse(14, 19, 5, 4, 0); o.elipse(48, 19, 5, 4, 0); o.elipse(14, 19, 2, 2, 4); o.elipse(48, 19, 2, 2, 4); });
    posar(q, { ...alguem('seguranca da praca', 38, false, 'terno'), estado: 'saudavel', oculos: false }, { bracos: [[-44, 70], [44, -70]], rosto: { vira: t % 60 < 30 ? -3 : 3 } }, 80, 113);
  }
  // a areia
  for (let j = 0; j < 42; j++) { const w = 84 - Math.abs(j - 21) * 0.7; q.ret(Math.round(96 - w), 116 + j, Math.round(w * 2), 1, j < 2 || j > 39 ? 12 : 20); }
  for (let i = 0; i < 60; i++) q.px(24 + Math.floor(sorte(i, 'ax') * 146), 120 + Math.floor(sorte(i, 'ay') * 34), i % 2 ? 9 : 8);
}
/** Quem está sentado num banco ou numa cadeira, de frente. */
export const naCadeira = (q: Quadro, a: Aparencia, x: number, chaoY: number, pose: Parameters<typeof posar>[2] = {}, alto = 13): ReturnType<typeof posar> => posar(q, a, { quadril: alto, pernasNaFrente: true, pernas: [[-16, 0], [16, 0]], ...pose }, x, chaoY);
/** O uniforme, da mesma cor em todo mundo. */
export const escolar = (a: Aparencia, e: Encenada): Aparencia => ({ ...a, roupa: alguem('farda', a.idade, a.mulher, e.ctx.nivel >= 5 ? 'polo' : 'escolar').roupa, tinta: e.ctx.nivel >= 5 ? [26, 25] : [6, 5] });

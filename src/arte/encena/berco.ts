import { escrever } from '../letras.ts';
import { objeto } from '../moveis.ts';
import { figurante } from '../elenco.ts';
import { posar } from '../corpo.ts';
import { coresDoCabelo, type Aparencia } from '../gente.ts';
import type { Quadro } from '../quadro.ts';
import { balao, quarto } from './lugares.ts';
import { sofa } from '../moveis.ts';
import { adulto, balanco, coracao, entre, gente, sala, toque, vai, type Cenario, type Encenada } from './pecas.ts';

/** O irmão da cena, na idade que ele tem. */
const irmao = (e: Encenada, idade: number): Aparencia => e.quem(e.ator ?? 'irmao') ?? e.quem('irmao') ?? { ...figurante('irmao mais novo', idade, false, 'camiseta'), idade };
/** O berço: as grades, o lençol e um punho que aparece de vez em quando. */
function berco(q: Quadro, x: number, chao: number, t: number, b: Aparencia, chora: boolean): void {
  objeto(q, x - 27, chao - 42, 54, 42, (o) => { o.ret(0, 0, 54, 3, 11); o.ret(0, 0, 3, 42, 11); o.ret(51, 0, 3, 42, 11); o.ret(3, 22, 48, 14, 6); o.ret(3, 28, 48, 8, 20); o.ret(0, 36, 54, 3, 12); });
  const y = chao - 24 + (chora ? balanco(t, 1) : 0);
  // o macacão e os pés: sem eles, a cabeça no lençol parecia uma bola
  q.ret(x - 5, y - 4, 20, 10, 0); q.ret(x - 4, y - 3, 18, 8, 28); q.ret(x + 2, y - 3, 1, 8, 27); q.ret(x + 7, y + 1, 7, 1, 27); q.ret(x + 15, y - 4, 4, 4, 0); q.ret(x + 15, y - 3, 3, 2, 7 + b.pele); q.ret(x + 15, y + 2, 4, 4, 0); q.ret(x + 15, y + 3, 3, 2, 7 + b.pele);
  q.elipse(x - 10, y, 8, 7, 0); q.elipse(x - 10, y, 7, 6, 7 + b.pele);
  const [cb] = coresDoCabelo(b); q.ret(x - 13, y - 7, 7, 2, cb!); q.ret(x - 11, y - 9, 2, 3, cb!); q.px(x - 16, y + 1, 31); q.px(x - 5, y + 1, 31);
  q.ret(x - 14, y - 1, 2, 1, 0); q.ret(x - 8, y - 1, 2, 1, 0); if (chora) { q.ret(x - 13, y + 2, 5, 3, 15); q.px(x - 16, y + 1 + (t % 4), 28); q.px(x - 4, y + 1 + ((t + 2) % 4), 28); } else q.ret(x - 12, y + 3, 3, 1, 15);
  const sobe = t % 20 < 10 ? 5 : 0; q.ret(x + 8, y - 2 - sobe, 5, 8 + sobe, 0); q.ret(x + 9, y - 1 - sobe, 3, 7 + sobe, 7 + b.pele);
  for (const i of [x - 20, x - 1, x + 8, x + 17]) q.ret(i, chao - 39, 2, 34, 11);
  objeto(q, x - 9, chao - 76, 20, 17, (o) => { const g = Math.round(balanco(t, 6) * 2); o.ret(0, 0, 20, 2, 3); for (const [i, c] of [[2 + g, 19], [9, 27], [16 - g, 31]] as const) { o.ret(i, 2, 1, 6, 4); o.ret(i - 1, 8, 4, 4, c); } });
}
/** O desenho da família na geladeira, com ninguém olhando. */
const desenho = (q: Quadro, x: number, y: number): void => objeto(q, x, y, 24, 19, (o) => { o.ret(0, 0, 24, 19, 6); for (const [i, c, h] of [[3, 16, 9], [9, 27, 10], [16, 23, 6]] as const) { o.ret(i, 15 - h, 4, 4, 9); o.ret(i, 19 - h, 4, h - 5, c); } o.ret(17, 2, 4, 3, 19); });

export const bebeNovo: Cenario = (q, e) => {
  const { t } = e; const b = irmao(e, 1); const { papel, ap } = adulto(e); const ir = e.ator ?? 'irmao'; sala(q, e, 0); desenho(q, 32, 70);
  if (e.quando === 'antes') {
    const jm = gente(q, ap, { lado: 1, tronco: 12, bracos: [[-20, 30], [60, 40]], rosto: { vira: 3, expr: 'sorriso', fala: t % 8 < 4 } }, 92, 148); berco(q, 138, 152, t, b, false); coracao(q, 128, 72 - (t % 14), 31);
    const j = gente(q, e.eu, { bracos: [[-20, 20], [60, 140]], rosto: { vira: -1, olha: t % 30 < 15 ? -1 : 1, expr: 'serio' } }, 48, 154); q.linha(j.maos[1][0], j.maos[1][1], j.maos[1][0] + 2, j.maos[1][1] - 9, 5);
    return [toque('eu', 48, 154, j, 'Oi? Fui eu que fiz o desenho.'), toque(papel, 92, 148, jm, 'Cadê o bebê? Cadê? AQUI!'), { x: 112, y: 108, w: 54, h: 44, quem: ir, fala: 'Gu.' }];
  }
  if (e.escolha === 0) {
    const j = gente(q, e.eu, { lado: 1, tronco: 6, bracos: [[-20, 30], [80, 70 + balanco(t, 2) * 10]], rosto: { vira: 3, expr: 'sorriso', fala: t % 6 < 3 } }, 90, 154); berco(q, 138, 152, t, b, false);
    for (let i = 0; i < 2; i++) { const k = (t + i * 12) % 24; const x = 106 + k; const y = 100 - Math.round(Math.sin(k / 4) * 4) - (k >> 1); q.ret(x, y, 1, 6, 26); q.ret(x - 2, y + 5, 3, 2, 26); q.ret(x + 1, y, 3, 1, 26); }
    objeto(q, 58, 140, 15, 12, (o) => { o.ret(0, 2, 15, 9, 6); o.ret(0, 2, 15, 2, 28); o.ret(5, 6, 4, 2, 11); }); const jm = gente(q, ap, { bracos: [[-40, 150], [40, -150]], maosNoRosto: true, rosto: { vira: 2, expr: 'riso' } }, 32, 150);
    return [toque('eu', 90, 154, j, '“Dorme, neném, que a fralda está do lado errado…”'), toque(papel, 32, 150, jm, '(Ninguém respira. Está dormindo.)'), { x: 112, y: 108, w: 54, h: 44, quem: ir, fala: 'Zzz.' }];
  }
  if (e.escolha === 1) {
    const caiu = t > 10; berco(q, 150, 152, t, b, true); const jm = gente(q, ap, { lado: -1, tronco: -6, pernas: [[20, -10], [-20, 0]], bracos: [[-80, -70], [40, 60]], rosto: { vira: -3, expr: 'susto' } }, 112, 150);
    const j = gente(q, e.eu, { pernas: [[-8, 0], [8, 0]], bracos: caiu ? [[-130, -150 + balanco(t, 1) * 14], [130, 150 + balanco(t, 1) * 14]] : [[-20, 20], [80, 90]], rosto: { expr: caiu ? 'raiva' : 'serio', fala: t % 3 < 2 } }, 56, 154);
    if (!caiu) objeto(q, 78, 118 + t * 3, 9, 11, (o) => { o.ret(0, 0, 9, 11, 28); o.ret(1, 4, 7, 6, 27); }); else { q.elipse(84, 153, 12, 3, 28); for (const [x, y] of [[76, 150], [84, 148], [91, 151], [80, 155]] as const) q.ret(x, y, 3, 2, 6); balao(q, 62, 78, 'BUÁ!', 16, 2); }
    return [toque('eu', 56, 154, j, 'OLHA PRA MIIIIM!'), toque(papel, 112, 150, jm, 'O copo! O pé! Não pisa!'), { x: 124, y: 108, w: 54, h: 44, quem: ir, fala: 'BUÁÁÁ!' }];
  }
  const ri = t > 16; berco(q, 140, 152, t, b, false); const jm = gente(q, ap, { tronco: ri ? balanco(t, 1) * 5 : 0, bracos: ri ? [[-40, 150], [40, -150]] : [[-20, 20], [20, -20]], maosNoRosto: ri, rosto: { vira: -3, olha: 1, expr: ri ? 'riso' : 'susto' } }, 102, 150);
  const j = gente(q, e.eu, { bracos: [[-20, 20], [84, 92]], rosto: { vira: 3, olha: 1, expr: 'serio' } }, 52, 154);
  objeto(q, j.maos[1][0] - 2, j.maos[1][1] - 14, 15, 20, (o) => { o.ret(0, 0, 15, 20, 6); for (let i = 3; i < 17; i += 3) o.ret(2, i, 8 + ((i * 5) % 4), 1, 4); });
  return [toque('eu', 52, 154, j, 'Trouxe até a nota fiscal. Está no prazo.'), toque(papel, 102, 150, jm, ri ? 'Espera. Repete. Vou gravar.' : 'Devolver ONDE?'), { x: 114, y: 108, w: 54, h: 44, quem: ir, fala: 'Gu?' }];
};

/** A música do berço, cantada de volta, errada, por quem um dia dormiu com ela. */
export const musicaDoBerco: Cenario = (q, e) => {
  const { t } = e; const b = irmao(e, 5); const ir = e.ator ?? 'irmao'; quarto(q, e, true); const depois = e.quando === 'depois';
  objeto(q, 34, 100, 54, 32, (o) => { o.ret(0, 0, 54, 32, 12); o.ret(3, 3, 48, 26, 11); o.ret(0, 0, 54, 2, 10); }); objeto(q, 43, 106, 36, 14, (o) => { o.ret(0, 0, 36, 14, 6); o.ret(0, 11, 36, 3, 5); });
  const eu: Aparencia = { ...e.eu, roupa: 'listrada', tinta: [28, 27] };
  const j = gente(q, eu, { bracos: depois && e.escolha === 0 ? [[-30, 60], [60, -60]] : [[-30, 60], [30, -60]], rosto: { vira: 2, olha: 1, expr: depois ? e.escolha === 0 ? 'riso' : 'sono' : t % 30 < 15 ? 'choro' : 'serio', fala: depois && e.escolha === 0 && t % 6 < 3 } }, 61, 150, false, 0);
  objeto(q, 32, 134, 58, 20, (o) => { o.ret(0, 0, 58, 17, 27); o.ret(0, 0, 58, 5, 6); for (let i = 6; i < 56; i += 10) o.ret(i, 7, 2, 9, 25); o.ret(0, 17, 58, 3, 12); });
  const jb = gente(q, { ...b, roupa: 'listrada', tinta: [20, 19] }, { bracos: [[-60, -20], [20, -20 + balanco(t, 2) * 12]], rosto: { vira: -3, olha: 1, expr: 'sorriso', fala: t % 6 < 3 } }, 112, 153);
  for (let i = 0; i < 3; i++) { const k = (t + i * 9) % 27; const x = 104 - k; const y = 104 - Math.round(Math.sin(k / 4) * 4) - k; q.ret(x, y, 1, 6, i % 2 ? 19 : 28); q.ret(x - 2, y + 5, 3, 2, i % 2 ? 19 : 28); }
  if (depois && e.escolha === 1) escrever(q, 78, 98 - (t % 16), 'Z', 6, 2);
  return [toque('eu', 61, 150, j, depois ? e.escolha ? 'Zzz…' : '“…que a fralda está do lado errado!”' : 'Não estou chorando. É o travesseiro.'), toque(ir, 112, 153, jb, '“Dome, neném, que a falda…” É assim?')];
};

/** O copo no chão, outra vez: agora quem derrubou olha para você, esperando o que vem. */
export const copoDoIrmao: Cenario = (q, e) => {
  const { t } = e; const b = irmao(e, 4); const ir = e.ator ?? 'irmao'; const { papel, ap } = adulto(e); sala(q, e, 0); const depois = e.quando === 'depois'; sofa(q, 64, 128, 72, 26, 25, 27); desenho(q, 34, 72);
  q.elipse(100, 153, 13, 3, 28); for (const [x, y] of [[90, 150], [100, 147], [109, 151], [97, 155]] as const) q.ret(x, y, 3, 2, 6);
  const jm = depois && e.escolha === 1 ? undefined : gente(q, ap, { bracos: [[-60, 110], [60, -110]], rosto: { vira: depois ? -1 : 2, olha: 1, expr: depois ? 'riso' : 'serio' } }, 100, 136, false, 9);
  if (!depois) {
    const jb = gente(q, b, { bracos: [[-120, -140], [110, 130]], rosto: { vira: -3, olha: 1, expr: t % 20 < 12 ? 'sorriso' : 'susto' } }, 142, 152); const j = gente(q, e.eu, { bracos: [[-20, 20], [20, -20]], rosto: { vira: 3, expr: t % 30 < 18 ? 'susto' : 'vergonha' } }, 54, 153);
    return [toque('eu', 54, 153, j, 'Ué. Eu conheço essa cena.'), toque(ir, 142, 152, jb, 'Igual VOCÊ!'), ...(jm ? [toque(papel, 100, 136, jm, 'De quem será que aprendeu, hein?')] : [])];
  }
  if (e.escolha === 0) {
    const v = balanco(t, 2) * 10; const j = gente(q, e.eu, { lado: 1, quadril: 7, tronco: 24, pernas: [[80, -30], [60, -30]], pernasNaFrente: true, bracos: [[40 + v, 10], [50 + v, 20]], rosto: { vira: 3, olha: 1, expr: 'foco' } }, 66, 153); const jb = gente(q, b, { lado: -1, quadril: 5, tronco: -20, pernas: [[-80, 30], [-60, 30]], pernasNaFrente: true, bracos: [[-40 - v, -10], [-50 - v, -20]], rosto: { vira: -3, olha: 1, expr: 'foco' } }, 134, 152);
    objeto(q, 88 + Math.round(v / 3), 148, 15, 7, (o) => { o.ret(0, 0, 15, 7, 16); o.ret(0, 3, 15, 1, 6); }); return [toque('eu', 66, 153, j, 'Caco é comigo. Você seca.'), toque(ir, 134, 152, jb, 'Eu seco TUDO.'), ...(jm ? [toque(papel, 100, 136, jm, '(Não fala nada. Só olha.)')] : [])];
  }
  const p = entre(t, 4, 20); const jb = gente(q, b, { bracos: [[-20, 20], [20, -20]], rosto: { vira: -3, olha: 1, expr: t > 14 ? 'choro' : 'susto' } }, 142, 152); const j = gente(q, e.eu, { lado: -1, pernas: [[20 * balanco(t, 2), 0], [-20 * balanco(t, 2), 0]], bracos: [[-20, 40], [20, 40]], rosto: { vira: -3, olha: 1, expr: 'serio' } }, Math.round(vai(70, 42, p)), 153);
  return [toque('eu', Math.round(vai(70, 42, p)), 153, j, 'Não fui eu.'), toque(ir, 142, 152, jb, 'Mas… você fazia.')];
};

/** A caixa da devolução: a história do Natal chegou aos ouvidos de quem ia ser devolvido. */
export const caixaDaDevolucao: Cenario = (q, e) => {
  const { t } = e; const b = irmao(e, 6); const ir = e.ator ?? 'irmao'; quarto(q, e, false); const depois = e.quando === 'depois';
  const caixa = (x: number, y: number, fundo: boolean): void => fundo ? objeto(q, x - 24, y - 30, 48, 12, (o) => { o.ret(0, 0, 48, 12, 12); }) : objeto(q, x - 25, y - 25, 50, 26, (o) => { o.ret(0, 0, 50, 26, 10); o.ret(0, 0, 50, 2, 9); o.ret(22, 2, 6, 3, 18); escrever(o, 4, 7, 'DEVOLUÇÃO', 16); });
  if (!depois || e.escolha === 1) {
    const cx = 124; caixa(cx, 152, true); const jb = gente(q, b, { bracos: depois ? [[-130, -150], [130, 150]] : [[-20, 60], [20, -60]], rosto: { vira: -3, olha: 1, expr: depois ? 'riso' : 'serio' } }, cx, 147 - (depois ? Math.abs(balanco(t, 2)) * 4 : 0), false, 0); caixa(cx, 152, false);
    const selo = depois && t > 8; if (selo) { objeto(q, cx - 20, 139, 40, 12, (o) => { o.ret(0, 0, 40, 12, 6); escrever(o, 4, 4, 'RECUSADA', 16); }); }
    const j = gente(q, e.eu, { bracos: depois ? [[-20, 20], [84, 76]] : [[-40, 150], [20, -20]], maosNoRosto: !depois, rosto: { vira: 3, olha: 1, expr: depois ? 'riso' : 'susto' } }, 62, 153);
    return [toque('eu', 62, 153, j, depois ? 'Sem nota, não trocamos. Próximo!' : 'Quem te contou ISSO?'), toque(ir, cx, 147, jb, depois ? 'Então vou ter que FICAR?' : 'Vim me devolver. Trouxe lanche.')];
  }
  caixa(146, 152, true); caixa(146, 152, false);
  const j = posar(q, e.eu, { quadril: 5, pernasNaFrente: true, pernas: [[-66, 32], [66, -32]], bracos: [[-20, 30], [80, 30]], rosto: { vira: 2, olha: 1, expr: 'sorriso' } }, 68, 154); const jb = posar(q, b, { quadril: 5, pernasNaFrente: true, pernas: [[-66, 32], [66, -32]], tronco: -8, bracos: [[-80, -30], [20, -30]], rosto: { vira: -2, expr: t % 30 < 16 ? 'choro' : 'sorriso' } }, 98, 154); coracao(q, 84, 94 - (t % 18), 16);
  return [toque('eu', 68, 154, j, 'Eu nem sabia ler. Ia devolver onde?'), toque(ir, 98, 154, jb, 'Posso ficar com a caixa?')];
};

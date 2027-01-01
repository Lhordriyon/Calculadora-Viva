import { RODAPE } from '../base.ts';
import { escrever } from '../letras.ts';
import { retrato } from '../gente.ts';
import { geladeira, objeto } from '../moveis.ts';
import { Quadro } from '../quadro.ts';
import { carteira, cozinha, escolar, patio, quarto, salaDeAula } from './lugares.ts';
import { adulto, alguem, gente, gota, toque, type Cenario, type Encenada } from './pecas.ts';

const quemFoi = (e: Encenada) => e.partiu ?? alguem('quem partiu', 66, true, 'florido');
/** O retrato de quem partiu, na moldura com a fita. */
const moldura = (q: Quadro, e: Encenada, x: number, y: number): void => objeto(q, x, y, 24, 28, (o) => { o.ret(0, 0, 24, 28, 12); o.ret(2, 2, 20, 24, 28); const f = new Quadro(20, 24, 28); f.colar(retrato(quemFoi(e), {}), -6, -7, false); o.colar(f, 2, 2, false); });
/** A folha da redação, com a família de mãos dadas, e quem falta no meio dela. */
const folha = (q: Quadro, x: number, y: number, pequena = false): void => objeto(q, x, y, pequena ? 18 : 38, pequena ? 20 : 31, (o) => {
  o.ret(0, 0, 38, 31, 6); if (!pequena) { escrever(o, 5, 2, 'FAMÍLIA', 26); o.ret(3, 9, 32, 1, 28); }
  const passo = pequena ? 4 : 8; const chaoDaFolha = pequena ? 12 : 23;
  for (const [i, c, h] of [[0, 16, 10], [1, 27, 12], [2, 19, 7], [3, 30, 11]] as const) { const cx = (pequena ? 3 : 7) + i * passo; const alto = pequena ? h >> 1 : h; o.ret(cx - 1, chaoDaFolha - alto, 3, 3, 9); o.ret(cx - 1, chaoDaFolha - alto + 3, 3, alto - 2, c); if (i < 3) o.ret(cx + 2, chaoDaFolha - 2, passo - 3, 1, 9); }
  for (let i = pequena ? 15 : 25; i < (pequena ? 19 : 30); i += 2) o.ret(2, i, pequena ? 13 : 26, 1, 3); if (!pequena) o.ret(31, 27, 3, 2, 16);
});

/** A roupa de quem partiu, na frente do espelho: quase serve. */
export const mangaComprida: Cenario = (q, e) => {
  const { t } = e; const dele = quemFoi(e); const veste = { ...e.eu, roupa: dele.roupa, tinta: dele.tinta };
  // A manga passa da mão e a barra passa do quadril: é de gente maior.
  const sobra = (j: { maos: readonly (readonly [number, number])[] }, cor: number, som: number): void => { for (const [x, y] of j.maos) { q.ret(x - 3, y - 2, 7, 9, 0); q.ret(x - 2, y - 2, 5, 8, cor); q.ret(x + 1, y - 2, 2, 8, som); } };
  const [cor, som] = dele.tinta ?? [19, 18];
  if (e.quando === 'depois' && e.escolha === 0) {
    patio(q, e);
    for (const [x, n, m] of [[36, 1, true], [146, 2, false], [176, 7, true]] as const) gente(q, escolar(alguem(`quem ouviu a historia ${n}`, e.eu.idade, m, 'escolar'), e), { bracos: n === 2 ? [[-40, -150], [20, -20]] : [[-16, 20], [16, -20]], maosNoRosto: n === 2, rosto: { vira: x < 90 ? 2 : -2, expr: t % 40 > 16 ? 'riso' : 'serio' } }, x, 146);
    const conta = t % 40 > 16; const j = gente(q, veste, { bracos: [[-60, conta ? -110 : -70], [60, conta ? 110 : 70]], rosto: { expr: conta ? 'riso' : 'sorriso', fala: t % 6 < 4 } }, 92, 153); sobra(j, cor, som);
    return [toque('eu', 92, 153, j, 'Aí a panela voou. Voou mesmo. Pergunta para o teto.'), toque('', 150, 146, { ...j, topo: 110 }, 'Mentira!')];
  }
  quarto(q, e); moldura(q, e, 34, 72); q.ret(28, 101, 38, 3, 12);
  const mede = e.quando === 'depois';
  // O espelho devolve a criança dentro da roupa grande.
  objeto(q, 112, 62, 46, 88, (o) => {
    o.ret(0, 0, 46, 88, 12); o.ret(3, 3, 40, 80, 28); for (let i = 0; i < 22; i++) o.ret(6 + i, 30 - i, 3, 1, 6);
    const f = new Quadro(200, 160, 255); const r = gente(f, veste, { bracos: mede ? [[-8, 0], [8, 0]] : [[-50, -56], [50, 56]], rosto: { olha: 1, expr: mede ? 'foco' : t % 40 < 20 ? 'serio' : 'sorriso' } }, 100, 150, false, 0);
    for (const [x, y] of r.maos) { f.ret(x - 2, y - 2, 5, 8, cor); f.ret(x + 1, y - 2, 2, 8, som); }
    o.colar(f.recorte(81, 74, 38, 78), 4, 4, false);
    if (mede) { o.ret(5, 40, 10, 1, 1); o.ret(5, 46, 7, 1, 1); }
  });
  const j = gente(q, mede ? e.eu : veste, { lado: 1, bracos: mede ? [[-30, 70], [70, 96]] : [[-30, -30], [40, 44]], rosto: { vira: 3, olha: 0, expr: mede ? 'foco' : t % 40 < 20 ? 'serio' : 'sorriso' } }, 84, 154);
  if (!mede) sobra(j, cor, som);
  else { q.linha(j.maos[1][0], j.maos[1][1], j.maos[1][0] + 6, j.maos[1][1] - 5, 18); objeto(q, 46, 138, 26, 14, (o) => { o.ret(0, 0, 26, 14, cor); o.ret(0, 6, 26, 2, som); o.ret(11, 0, 4, 3, som); }); }
  return [toque('eu', 84, 154, j, mede ? 'Quatro dedos. Ano que vem, três.' : 'Ainda tem o cheiro. Aqui, no colarinho.'), { x: 34, y: 72, w: 24, h: 30, fala: 'Na foto, com a mesma roupa.' }, { x: 112, y: 62, w: 46, h: 88, fala: 'Da última vez, arrastava no chão.' }];
};

/** A redação com os verbos no presente. */
export const redacaoNoPresente: Cenario = (q, e) => {
  const { t } = e; const eu = escolar(e.eu, e); const { papel, ap } = adulto(e, ['mae', 'pai', 'avo'].filter((p) => p !== e.ator));
  if (e.quando === 'depois' && e.escolha === 1) {
    cozinha(q, e, false); geladeira(q, 150, 148, 6, 4); const cola = t > 24;
    if (cola) { q.ret(152, 101, 1, 1, 16); folha(q, 152, 102, true); q.ret(160, 101, 3, 2, 16); }
    const jm = gente(q, { ...ap, estado: 'saudavel' }, { lado: cola ? 1 : 0, bracos: cola ? [[-14, 20], [80, 100]] : [[-34, 50], [34, -50]], rosto: { vira: cola ? 3 : 0, olha: cola ? 0 : 1, expr: cola ? 'sorriso' : 'choro' } }, cola ? 120 : 104, 152); if (!cola) { folha(q, 85, 120); gota(q, jm.cabeca[0] + 12, jm.cabeca[1] + 2, t); }
    const j = gente(q, eu, { lado: 1, bracos: [[-16, 20], [20, -20]], rosto: { vira: 3, olha: cola ? 0 : -1, expr: cola ? 'sorriso' : 'serio' } }, 52, 154);
    return [toque('eu', 52, 154, j, 'A professora só mexeu nas vírgulas.'), toque(papel, cola ? 120 : 104, 152, jm, cola ? 'A conta de luz que espere.' : '(Lê. Vira a folha. Lê de novo.)'), { x: cola ? 150 : 85, y: cola ? 100 : 120, w: cola ? 22 : 38, h: cola ? 24 : 31, fala: '“Ronca. Gosta de bolo. Me espera.”' }];
  }
  salaDeAula(q, e, ['REDAÇÃO', 'MINHA FAMÍLIA']);
  if (e.quando === 'antes') {
    const prof = alguem('professora da redação', 44, true, 'professor'); const jp = gente(q, prof, { lado: -1, tronco: -8, bracos: [[-64, -80], [20, 30]], rosto: { vira: -2, olha: 1, expr: 'serio' } }, 150, 150);
    const j = gente(q, eu, { bracos: [[-24, 40], [30, -50]], rosto: { vira: 1, olha: 1, expr: 'serio' } }, 66, 148); carteira(q, 66, 152); folha(q, jp.maos[0][0] - 30, jp.maos[0][1] - 10);
    return [toque('eu', 66, 148, j, '(Ela leu. Ela leu até o fim.)'), toque('', 150, 150, jp, 'Duas vírgulas. O resto está certo.'), { x: 96, y: 108, w: 38, h: 31, fala: '“Gosta de bolo.” Gosta. No presente.' }];
  }
  const para = t % 44 > 30; const j = gente(q, eu, { bracos: [[-40, 60], [40, -60]], rosto: { olha: 1, expr: para ? 'choro' : 'foco', fala: !para && t % 6 < 3 } }, 72, 138); folha(q, 53, 118); if (para) gota(q, j.cabeca[0] + 13, j.cabeca[1] + 2, t);
  const ergue = t > 26; const c = gente(q, escolar(alguem('o que também roncava', e.eu.idade, false, 'escolar'), e), { lado: -1, bracos: [[-14, 10], ergue ? [150, 172] : [14, -10]], rosto: { vira: -3, expr: 'serio', fala: ergue && t % 6 < 3 } }, 136, 152);
  const d = gente(q, escolar(alguem('quem ouviu a redação', e.eu.idade, true, 'escolar'), e), { lado: -1, bracos: [[-30, 60], [14, -10]], rosto: { vira: -3, expr: 'serio' } }, 168, 152); q.ret(0, RODAPE, 1, 1, 0);
  return [toque('eu', 72, 138, j, '“Ron… ronca.”'), toque('', 136, 152, c, 'O meu também roncava.'), toque('', 168, 152, d, '(Não riu.)')];
};

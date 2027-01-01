/** A esquina para alugar: a porta de aço com o papel, a loja aberta, a banca na calçada e o dono que conta quem já tentou. */
import { casinha, ceu } from '../fora.ts';
import { escrever } from '../letras.ts';
import { objeto } from '../moveis.ts';
import type { Quadro } from '../quadro.ts';
import { balao, naCadeira } from './lugares.ts';
import { alguem, balanco, entre, gente, toque, type Cenario } from './pecas.ts';

/** O prédio da esquina, com a porta de aço aberta de 0 (fechada) a 1, e a placa da rua. */
function predio(q: Quadro, t: number, aberta: number, nome: string): void {
  ceu(q, 90, t, false, 'claro');
  casinha(q, 2, 112, 34, 17, 16, 15, false, 34); casinha(q, 168, 112, 34, 28, 27, 26, false, 30);
  objeto(q, 40, 50, 124, 64, (o) => {
    o.ret(0, 0, 124, 64, 20); o.ret(112, 0, 12, 64, 9); o.ret(0, 0, 124, 4, 11); o.ret(0, 58, 124, 6, 12);
    for (let i = 0; i < 124; i += 12) { o.ret(i, 10, 6, 6, 16); o.ret(i + 6, 10, 6, 6, 6); }
    o.ret(0, 16, 124, 1, 1);
    o.ret(10, 20, 62, 44, aberta > 0 ? 1 : 3);
    if (aberta > 0) { for (let k = 0; k < 3; k++) { o.ret(12, 30 + k * 11, 58, 2, 12); for (let i = 0; i < 9; i++) o.ret(13 + i * 6, 23 + k * 11, 5, 7, [16, 19, 22, 27, 30, 18][(i + k * 2) % 6]!); } o.ret(12, 54, 58, 10, 10); }
    const desce = Math.round(44 * (1 - aberta)); for (let y = 0; y < desce; y++) o.ret(10, 20 + y, 62, 1, y % 4 === 0 ? 3 : y % 4 === 1 ? 5 : 4);
    o.ret(82, 24, 24, 20, 1); o.ret(84, 26, 20, 16, aberta > 0 ? 20 : 27); o.linha(86, 40, 96, 28, 6);
    if (nome) { o.ret(20, 6, 84, 12, 26); escrever(o, 62 - Math.round(nome.length * 2), 9, nome, 6, 1); }
  });
  q.ret(0, 112, q.w, 48, 5); q.ret(0, 112, q.w, 1, 1); for (let x = 12; x < q.w; x += 28) q.ret(x, 113, 1, 28, 4); q.ret(0, 126, q.w, 1, 4);
  q.ret(0, 142, q.w, 3, 6); q.ret(0, 145, q.w, 15, 2);
  // a placa da rua, na quina
  q.ret(166, 74, 2, 44, 3); objeto(q, 156, 68, 22, 8, (o) => { o.ret(0, 0, 22, 8, 26); o.ret(3, 3, 16, 1, 6); });
}
const papel = (q: Quadro, x: number, y: number, solto: number): void => objeto(q, x, y, 38, 17, (o) => { o.ret(0, 0, 38, 17, 6); escrever(o, 3, 3, 'ALUGA-SE', 16, 1); o.ret(6, 11, 24, 1, 2); o.ret(0, 0, 3, 2, 19); if (!solto) o.ret(35, 0, 3, 2, 19); else o.ret(33, 0, 5, 3, 5); });

export const esquinaParaAlugar: Cenario = (q, e) => {
  const { t } = e;
  if (e.quando === 'antes') {
    predio(q, t, 0, ''); papel(q, 63, 84, t % 16 < 8 ? 1 : 0);
    // o balcão que só quem joga vê, no lugar certo
    const ve = t % 48 > 14;
    if (ve) { balao(q, 148, 66, 'AQUI!', 26, 1); }
    const j = gente(q, e.eu, { lado: -1, bracos: [[-70, -96 + balanco(t, 2) * 6], [30, -40]], rosto: { vira: -2, olha: -1, expr: ve ? 'sorriso' : 'foco' } }, 130, 150);
    return [toque('eu', 130, 150, j, 'O balcão fica ali. Sempre ficou.'), { x: 60, y: 82, w: 44, h: 22, fala: '“Aluga-se. Tratar com o dono. Ele atende.”' }];
  }
  if (e.escolha === 0) {
    const sobe = entre(t, 0, 14); predio(q, t, Math.max(0.15, sobe), sobe >= 1 ? 'ABERTO' : '');
    const j = gente(q, e.eu, { lado: 1, bracos: sobe < 1 ? [[-150, -170], [150, 170]] : [[-50, -70], [60, 130 + balanco(t, 1) * 14]], rosto: { vira: 1, olha: 0, expr: 'riso' } }, 62, 148);
    const entra = Math.round(entre(t, 14, 34) * 46);
    const jf = gente(q, alguem('freguesa da esquina', 57, true, 'florido'), { lado: -1, pernas: [[balanco(t, 1) * 14, 0], [-balanco(t, 1) * 14, 0]], bracos: [[-30, 40], [30, -40]], rosto: { vira: -2, expr: 'sorriso' } }, 178 - entra, 151);
    return [toque('eu', 62, 148, j, 'Bom dia! A senhora é a número um. Da história.'), toque('', 178 - entra, 151, jf, 'Tem banheiro?')];
  }
  if (e.escolha === 1) {
    predio(q, t, 0, ''); papel(q, 63, 78, 0);
    const j = naCadeira(q, e.eu, 92, 146, { bracos: [[-30, 60], [50, 100 + balanco(t, 2) * 10]], rosto: { vira: 1, olha: 0, expr: 'sorriso', fala: t % 8 < 4 } }, 15);
    objeto(q, 64, 126, 62, 22, (o) => { for (let i = 0; i < 62; i += 8) { o.ret(i, 0, 4, 12, 16); o.ret(i + 4, 0, 4, 12, 6); } o.ret(3, 12, 3, 10, 3); o.ret(56, 12, 3, 10, 3); });
    for (let i = 0; i < 6; i++) objeto(q, 68 + i * 9, 119, 7, 8, (o) => { o.ret(0, 0, 7, 8, [19, 22, 30, 27, 18, 16][i]!); o.ret(2, 2, 3, 2, 6); });
    const jf = gente(q, alguem('fregues da banca', 44, false, 'polo'), { lado: -1, bracos: [[-64, -84], [20, 40]], rosto: { vira: -2, olha: 1, expr: 'foco' } }, 150, 151);
    return [toque('eu', 92, 146, j, 'Loja? É aquela ali atrás. Por enquanto é aqui.'), toque('', 150, 151, jf, 'E esse aqui, quanto é?'), { x: 60, y: 76, w: 44, h: 22, fala: 'O papel continua lá, a um passo das suas costas.' }];
  }
  predio(q, t, 0, ''); papel(q, 51, 84, 0);
  const n = Math.min(3, 1 + Math.floor(t / 16));
  const jd = gente(q, alguem('dono da esquina', 66, false, 'social'), { lado: 1, bracos: [[-40, 60], [70, 150 - n * 6]], rosto: { vira: 2, olha: 0, expr: 'serio', fala: t % 6 < 3 } }, 66, 150);
  const j = gente(q, e.eu, { lado: -1, bracos: [[-50, -90], [44, 100 + balanco(t, 1) * 6]], rosto: { vira: -1, olha: 1, expr: 'foco' } }, 132, 150);
  const [mx, my] = j.maos[0]; objeto(q, mx - 6, my - 6, 16, 13, (o) => { o.ret(0, 0, 16, 13, 20); for (let i = 0; i < n; i++) o.ret(2, 2 + i * 3, 11, 1, 26); });
  balao(q, 112, 66, `FECHOU ${n}`, 16, 1);
  return [toque('', 66, 150, jd, 'Os três abriam ao meio-dia. A rua passa às sete.'), toque('eu', 132, 150, j, 'Sete. Da manhã. Sublinhado.')];
};

import { objeto } from '../moveis.ts';
import type { Quadro } from '../quadro.ts';
import { naCadeira, quarto } from './lugares.ts';
import { balanco, entre, gente, toque, vai, type Cenario } from './pecas.ts';

const mesa = (q: Quadro): void => objeto(q, 94, 128, 80, 26, (o) => { o.ret(0, 0, 80, 4, 10); o.ret(0, 3, 80, 2, 12); o.ret(4, 5, 4, 21, 12); o.ret(72, 5, 4, 21, 12); });
/** A máquina que responde: a tela com o cursor que não para e as linhas que vão aparecendo. */
const maquina = (q: Quadro, t: number, linhas: number, olho = true): void => objeto(q, 118, 92, 46, 36, (o) => {
  o.ret(0, 0, 46, 30, 2); o.ret(2, 2, 42, 26, 25); o.ret(18, 30, 10, 4, 3); o.ret(12, 33, 22, 3, 4);
  for (let i = 0; i < linhas; i++) o.ret(5, 5 + i * 4, [30, 24, 34, 20, 28][i % 5]!, 2, i === 2 ? 19 : 28);
  if (olho && t % 8 < 4) o.ret(5, 5 + linhas * 4, 3, 2, 6);
});
const papel = (q: Quadro, x: number, y: number, mancha: boolean): void => objeto(q, x, y, 22, 27, (o) => { o.ret(0, 0, 22, 27, 6); for (let i = 3; i < 24; i += 4) o.ret(3, i, 12 + ((i * 5) % 5), 1, 26); o.linha(4, 11, 15, 12, 16); if (mancha) { o.elipse(15, 20, 3, 3, 10); o.elipse(15, 20, 2, 2, 6); } });

/** A noite inteira numa folha, e a máquina que fez em um minuto. */
export const maquinaDaSala: Cenario = (q, e) => {
  const { t } = e; const depois = e.quando === 'depois';
  quarto(q, e, !depois || e.escolha === 0);
  if (!depois) {
    const n = Math.min(5, t >> 2); const j = naCadeira(q, e.eu, 72, 150, { queixo: [0, 1], bracos: [[-40, 60], [40, 110]], rosto: { vira: 3, olha: 0, expr: n > 2 ? 'susto' : 'serio' } });
    mesa(q); maquina(q, t, n); papel(q, 98, 103, true);
    for (const [x, y] of [[36, 148], [48, 153], [30, 155], [106, 154]] as const) { q.elipse(x, y, 4, 3, 0); q.elipse(x, y, 3, 2, 6); q.px(x, y, 4); }
    return [toque('eu', 72, 150, j, 'A terceira frase… essa eu queria ter escrito.'), { x: 118, y: 92, w: 46, h: 36, fala: '“Posso deixar mais triste, se você quiser.”' }, { x: 98, y: 103, w: 22, h: 27, fala: 'A noite inteira. Uma folha. Uma mancha.' }];
  }
  if (e.escolha === 0) {
    const p = Math.floor(t / 14) % 4; const j = naCadeira(q, e.eu, 72, 150, { bracos: [[-40, 70], [66, 84 + balanco(t, 1) * 8]], rosto: { vira: 3, olha: 1, expr: 'foco' } });
    mesa(q); maquina(q, t, 1 + p);
    // As perguntas vão pela tela; a boa volta acesa.
    for (let i = 0; i < 4; i++) { const k = (t + i * 11) % 44; const x = Math.round(vai(84, 126, k / 44)); const y = Math.round(92 - Math.sin((k / 44) * Math.PI) * 18); const c = i === p ? 19 : 28; q.ret(x, y, 4, 1, c); q.ret(x + 3, y + 1, 1, 2, c); q.ret(x + 1, y + 3, 2, 1, c); q.ret(x + 1, y + 5, 1, 1, c); }
    return [toque('eu', 72, 150, j, 'Não. Pergunta errada. De novo.'), { x: 118, y: 92, w: 46, h: 36, fala: '“Boa pergunta.” Ela diz isso para todo mundo.' }];
  }
  if (e.escolha === 1) {
    const chegou = t > 22; const j = gente(q, e.eu, { bracos: [[-34, 60], [34, -60]], rosto: { olha: 1, expr: chegou ? 'sorriso' : 'serio' } }, 76, 152); mesa(q); maquina(q, t, 0, false);
    if (!chegou) papel(q, 65, 131, true); else objeto(q, 62, 133, 28, 19, (o) => { o.ret(0, 0, 28, 19, 20); o.ret(13, 0, 1, 19, 10); o.ret(3, 5, 8, 1, 26); o.ret(3, 9, 7, 1, 26); o.ret(16, 5, 9, 1, 26); o.ret(16, 9, 5, 1, 26); o.px(23, 14, 16); });
    return [toque('eu', 76, 152, j, chegou ? 'Escreveram à mão. À MÃO.' : 'Vai com a mancha mesmo.'), { x: 62, y: 131, w: 28, h: 27, fala: chegou ? '“Dava para ouvir a sua voz.”' : 'O risco ficou. É de propósito, agora.' }];
  }
  const cobre = entre(t, 2, 12); const espia = t > 34; mesa(q); maquina(q, t, 2);
  objeto(q, 114, Math.round(vai(56, 88, cobre)), 54, 40, (o) => { o.ret(0, 0, 54, 36, 16); for (let i = 0; i < 54; i += 8) { o.ret(i, 0, 3, 36, 15); o.ret(i, 36, 5, 4, 16); } for (let y = 6; y < 36; y += 10) o.ret(0, y, 54, 2, 20); });
  if (espia && t % 20 < 12) q.trama(140, 124, 22, 4, 28, 2);
  const j = gente(q, e.eu, { lado: 1, tronco: espia ? 10 : 0, bracos: espia ? [[-20, 20], [66, 60]] : [[-60, 60], [60, -60]], rosto: { vira: 3, expr: espia ? 'vergonha' : 'serio' } }, 86, 152);
  return [toque('eu', 86, 152, j, espia ? 'Só uma pergunta. É sobre grão-de-bico.' : 'Boa noite. Para você.'), { x: 114, y: 88, w: 54, h: 40, fala: espia ? '(O pano brilhou um pouquinho.)' : 'Parece um papagaio dormindo.' }];
};

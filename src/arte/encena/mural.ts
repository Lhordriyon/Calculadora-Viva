import type { EstadoVida } from '../../motor/tipos.ts';
import { escrever, larguraDe } from '../letras.ts';
import { objeto } from '../moveis.ts';
import type { Quadro } from '../quadro.ts';

interface Peca { w: number; h: number; d: (o: Quadro) => void }
const papel = (w: number, h: number, d: (o: Quadro) => void, c = 6): Peca => ({ w, h, d: (o) => { o.ret(0, 0, w, h, c); o.ret((w >> 1) - 1, 0, 3, 2, 16); d(o); } });
const dupla = (o: Quadro, a: number, b: number): void => { for (const [x, c, k] of [[6, 9, a], [12, 12, b]] as const) { o.elipse(x, 8, 2, 2, c); o.ret(x - 2, 11, 5, 4, k); } };
const foto = (d: (o: Quadro) => void): Peca => ({ w: 19, h: 20, d: (o) => { o.ret(0, 0, 19, 20, 6); o.ret(2, 2, 15, 13, 28); d(o); } });
const palavra = (s: string): Peca => ({ w: larguraDe(s) + 8, h: 15, d: (o) => { const w = larguraDe(s) + 8; o.ret(0, 0, w, 15, 19); o.ret(2, 2, w - 4, 11, 6); escrever(o, 4, 5, s, 26); } });

/** O que cada escolha da infância pendura na parede de casa. A chave é a cena e a resposta. */
const PECAS: Readonly<Record<string, Peca>> = {
  'primeira_palavra#0': palavra('MAMÃE'), 'primeira_palavra#1': palavra('PAPAI'), 'primeira_palavra#2': palavra('VÓ'), 'primeira_palavra#3': palavra('NÃO!'),
  'vacina_no_posto#0': papel(15, 19, (o) => { o.ret(0, 0, 15, 19, 23); o.ret(2, 3, 11, 5, 6); for (let i = 0; i < 6; i++) { o.ret(2 + (i % 3) * 4, 10 + (i > 2 ? 4 : 0), 3, 3, 6); o.px(3 + (i % 3) * 4, 11 + (i > 2 ? 4 : 0), 26); } }),
  'balde_da_pracinha#0': foto((o) => { o.ret(2, 11, 15, 4, 20); o.ret(6, 6, 7, 7, 9); o.ret(4, 9, 3, 4, 9); o.ret(12, 9, 3, 4, 9); o.ret(9, 3, 1, 3, 12); o.ret(10, 3, 3, 2, 16); }),
  'pre_escola#0': papel(19, 16, (o) => { o.elipse(8, 10, 5, 3, 24); o.elipse(14, 7, 3, 2, 24); o.px(15, 6, 0); for (const x of [4, 7, 10]) o.ret(x, 6, 2, 2, 16); o.ret(4, 13, 2, 2, 23); o.ret(10, 13, 2, 2, 23); }),
  'o_garfo_do_jantar#1': { w: 15, h: 22, d: (o) => { o.ret(0, 0, 15, 22, 19); o.ret(2, 2, 11, 18, 6); o.ret(7, 9, 1, 9, 3); o.ret(5, 8, 5, 1, 3); for (const x of [5, 7, 9]) o.ret(x, 5, 1, 3, 3); } },
  'o_motorista_sem_quepe#0': { w: 24, h: 9, d: (o) => { o.ret(2, 0, 20, 6, 2); o.ret(2, 3, 20, 2, 19); o.ret(0, 7, 24, 2, 1); o.ret(2, 6, 20, 1, 1); } },
  'festa_tema#0': papel(20, 18, (o) => { o.elipse(8, 11, 5, 3, 23); o.ret(11, 4, 3, 7, 23); o.ret(11, 3, 7, 3, 23); o.px(15, 4, 0); for (const x of [4, 7, 10]) o.ret(x, 7, 2, 2, 19); o.ret(4, 13, 2, 3, 22); o.ret(10, 13, 2, 3, 22); o.linha(3, 11, 0, 9, 23); }),
  'festa_tema#1': { w: 24, h: 13, d: (o) => { for (let x = 0; x < 24; x++) { const k = Math.round(x * 0.26); o.ret(x, k, 1, 13 - k * 2, x % 8 < 4 ? 16 : 6); } o.ret(0, 0, 2, 13, 12); } },
  'festa_tema#2': { w: 18, h: 20, d: (o) => { o.ret(5, 0, 8, 2, 19); for (let y = 2; y < 20; y++) { const k = 4 + Math.round(y * 0.28); o.ret(9 - k, y, k * 2, 1, 16); } o.elipse(9, 10, 3, 3, 19); o.ret(8, 8, 2, 5, 15); } },
  'primeiro_dia_escola#0': foto((o) => { dupla(o, 6, 6); o.ret(8, 11, 3, 1, 19); }),
  'o_sapato_do_ano_que_vem#0': { w: 21, h: 15, d: (o) => { o.ret(0, 0, 21, 15, 12); o.ret(2, 2, 17, 11, 20); o.ret(4, 5, 5, 4, 1); o.ret(4, 7, 12, 3, 1); o.ret(4, 10, 13, 1, 6); } },
  'o_sapato_do_ano_que_vem#1': papel(18, 18, (o) => { o.ret(2, 3, 14, 2, 2); o.elipse(11, 11, 4, 4, 19); o.elipse(12, 10, 4, 4, 1); for (const y of [8, 11, 14]) o.ret(2, y, 4, 1, 4); }, 5),
  'o_radio_da_avo#0': foto((o) => { o.ret(4, 6, 12, 8, 11); o.ret(5, 8, 5, 4, 13); o.ret(11, 8, 3, 1, 20); o.ret(11, 10, 2, 2, 19); }),
  'a_noite_da_vela#0': papel(20, 16, (o) => { o.elipse(11, 8, 5, 4, 2); o.elipse(5, 7, 3, 3, 2); o.linha(2, 8, 2, 13, 2); for (const x of [8, 11, 14]) o.ret(x, 11, 2, 3, 2); o.px(4, 6, 19); }, 20),
  'o_boletim_na_mochila#0': papel(16, 19, (o) => { for (const y of [4, 7, 10]) o.ret(2, y, 8, 1, 4); escrever(o, 11, 12, '7', 23); }),
  'pre_escola#1': papel(23, 18, (o) => { escrever(o, 3, 5, 'HELLO', 26); for (let x = 3; x < 20; x += 4) { o.ret(x, 14, 1, 3, 23); o.px(x, 13, x % 3 ? 16 : 19); } }),
  'surto_no_bairro#0': papel(15, 19, (o) => { o.ret(0, 0, 15, 19, 23); o.ret(2, 3, 11, 5, 6); for (let i = 0; i < 6; i++) { o.ret(2 + (i % 3) * 4, 10 + (i > 2 ? 4 : 0), 3, 3, 6); o.px(3 + (i % 3) * 4, 11 + (i > 2 ? 4 : 0), i === 5 ? 16 : 26); } }),
  'mae_quer_voltar_a_trabalhar#0': papel(19, 18, (o) => { o.elipse(6, 7, 2, 2, 9); o.ret(4, 10, 5, 5, 31); o.ret(10, 10, 6, 5, 11); o.ret(12, 8, 2, 2, 11); o.ret(4, 15, 2, 2, 1); o.ret(7, 15, 2, 2, 1); }),
  'ouvido_para_musica#0': papel(20, 19, (o) => { for (const y of [5, 8, 11]) o.ret(2, y, 16, 1, 4); for (const [x, y, k] of [[4, 10, 16], [9, 7, 26], [14, 9, 23]] as const) { o.ret(x, y, 3, 2, k); o.ret(x + 2, y - 5, 1, 6, k); } o.ret(4, 15, 12, 1, 2); }),
  'vo_receita#0': { w: 19, h: 20, d: (o) => { o.ret(0, 0, 19, 20, 12); o.ret(2, 2, 15, 16, 20); o.ret(5, 5, 9, 4, 18); o.ret(5, 5, 9, 1, 19); o.ret(4, 9, 11, 1, 6); for (const y of [11, 13, 15]) o.ret(4, y, y === 15 ? 6 : 11, 1, 10); } },
  'asma_na_educacao_fisica#0': { w: 13, h: 18, d: (o) => { o.ret(3, 0, 7, 8, 27); o.ret(5, 0, 3, 8, 6); o.elipse(6, 12, 5, 5, 19); for (const y of [10, 13]) for (let x = 3; x < 10; x++) o.px(x, y + (x % 3 ? 0 : 1), 26); } },
  'o_que_voce_quer_da_vida#0': papel(22, 17, (o) => { let y = 9; for (let x = 2; x < 14; x++) { const n = 9 + Math.round(Math.sin(x / 1.4) * 3); o.linha(x, y, x + 1, n, 16); y = n; } o.ret(16, 7, 5, 1, 19); o.ret(18, 5, 1, 5, 19); o.px(17, 9, 19); o.px(19, 9, 19); }),
  'o_que_voce_quer_da_vida#1': papel(19, 18, (o) => { o.ret(4, 5, 5, 10, 26); o.ret(9, 8, 5, 7, 27); for (const y of [7, 10]) o.ret(5, y, 2, 1, 19); o.ret(2, 15, 15, 1, 2); }),
  'o_que_voce_quer_da_vida#2': papel(20, 17, (o) => { o.elipse(10, 8, 4, 3, 26); o.ret(3, 8, 15, 2, 26); for (let x = 4; x < 18; x += 3) o.ret(x, 10, 1, 4, 27); o.ret(3, 14, 15, 1, 4); o.ret(10, 2, 4, 2, 23); }),
  'festa_junina#0': foto((o) => { dupla(o, 6, 1); o.ret(4, 4, 5, 2, 6); o.ret(10, 4, 5, 2, 19); for (let x = 2; x < 17; x += 4) o.ret(x, 2, 2, 2, x % 8 === 2 ? 16 : 23); }),
  'aniversario_da_infancia#0': foto((o) => { o.ret(4, 9, 11, 6, 20); o.ret(4, 9, 11, 2, 11); for (const x of [6, 9, 12]) { o.ret(x, 6, 1, 3, 16); o.px(x, 5, 19); } }),
  'o_sapato_que_molha#1': papel(21, 18, (o) => { o.ret(3, 4, 6, 4, 1); o.ret(3, 7, 11, 3, 1); o.ret(2, 12, 13, 1, 4); o.linha(10, 11, 16, 5, 16); o.ret(16, 4, 3, 1, 16); }),
  'feira_ciencias#1': papel(17, 20, (o) => { o.ret(5, 4, 7, 5, 4); o.px(7, 6, 16); o.px(9, 6, 16); o.ret(4, 10, 9, 6, 26); o.ret(5, 16, 2, 2, 3); o.ret(10, 16, 2, 2, 3); }, 20),
  'feira_ciencias#2': { w: 13, h: 18, d: (o) => { o.ret(3, 0, 3, 8, 26); o.ret(7, 0, 3, 8, 6); o.elipse(6, 12, 5, 5, 19); o.ret(6, 9, 1, 6, 18); } },
  'aula_de_musica#0': papel(19, 19, (o) => { o.ret(2, 3, 15, 1, 16); for (let x = 4; x < 16; x += 3) o.ret(x, 6, 1, 10, 3); for (const y of [6, 9, 12, 15]) o.ret(4, y, 10, 1, 4); o.ret(6, 10, 2, 2, 26); o.ret(9, 7, 2, 2, 26); o.ret(12, 13, 2, 2, 26); }),
  'feira_de_ciencias#0': papel(18, 20, (o) => { o.ret(4, 3, 5, 9, 27); o.ret(5, 12, 3, 2, 27); o.px(6, 15, 26); o.ret(12, 10, 1, 7, 23); o.elipse(10, 10, 2, 1, 24); o.elipse(14, 9, 2, 1, 24); o.ret(9, 16, 7, 2, 11); }),
  'crianca_ansiosa#0': papel(18, 19, (o) => { o.elipse(9, 9, 6, 5, 24); o.px(7, 8, 0); o.px(11, 8, 0); o.ret(7, 11, 5, 1, 0); o.ret(4, 2, 1, 3, 1); o.ret(13, 2, 1, 3, 1); o.ret(4, 16, 10, 1, 26); }),
  'onze_passos_secos#0': papel(20, 18, (o) => { escrever(o, 3, 5, '19', 16); o.ret(13, 6, 4, 1, 18); o.ret(14, 5, 2, 4, 18); o.ret(3, 13, 14, 1, 4); }),
  'enem#0': papel(20, 17, (o) => { o.ret(0, 0, 20, 5, 23); o.ret(3, 7, 14, 1, 21); o.ret(3, 10, 9, 1, 3); o.elipse(15, 13, 2, 2, 16); }, 20),
  'enem#1': papel(20, 17, (o) => { o.ret(0, 0, 20, 5, 23); o.ret(3, 7, 14, 1, 21); escrever(o, 8, 10, '?', 16); }, 20),
};

/** As peças que esta infância já pendurou, da mais antiga para a mais nova: saem das escolhas que estão no livro. */
export function muralDe(vida: EstadoVida): readonly string[] {
  if (vida.idade > 21) return [];
  return vida.historico.flatMap((x) => {
    if (!x.escolha || !x.ref) return [];
    const k = `${x.ref}#${x.escolha.indice}`;
    // A carta da federal só vai para a parede de quem passou.
    if (x.ref === 'enem' && !vida.entidades['eu']!.q['cursando']) return [];
    return PECAS[k] ? [k] : [];
  });
}
export const pecaDoMural = (k: string): Peca | undefined => PECAS[k];

/** As mais novas lado a lado na parede do quarto, acima da cama. */
export function noQuarto(q: Quadro, mural: readonly string[]): void {
  let x = 28;
  mural.slice(-5).forEach((k, i) => { const p = PECAS[k]; if (!p || x + p.w > 126) return; objeto(q, x, 72 + (i % 2) * 5, p.w, p.h, p.d); x += p.w + 3; });
}

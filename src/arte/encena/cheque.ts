/** Os dezoito anos de quem nasceu rico: a mesa do café com três coisas em cima, e o canhoto que volta dois anos depois. */
import { escrever } from '../letras.ts';
import { janela, objeto } from '../moveis.ts';
import type { Quadro } from '../quadro.ts';
import { ato, type Palco } from './atos.ts';
import { primeiroEmprego } from './curso.ts';
import { cartaz, comodo, em, moldura, papel, passou, pratinho, senta } from './kit.ts';
import { corredor } from './mercado.ts';
import { balanco, type Cenario } from './pecas.ts';
import { mesaNobre, salao } from './ricos.ts';

const xicara = (q: Quadro, x: number, y: number, t: number): void => { q.ret(x - 7, y + 6, 15, 2, 5); objeto(q, x - 4, y, 11, 7, (o) => { o.ret(0, 0, 8, 7, 6); o.ret(0, 2, 8, 1, 19); o.ret(8, 2, 2, 3, 6); }); for (const i of [0, 3]) q.px(x - 2 + i, y - 2 - ((t + i * 3) % 8), 5); };
const cracha = (q: Quadro, x: number, y: number): void => { q.linha(x + 1, y - 8, x + 5, y, 16); q.linha(x + 10, y - 8, x + 6, y, 16); objeto(q, x, y, 12, 14, (o) => { o.ret(0, 0, 12, 14, 6); o.ret(0, 0, 12, 4, 26); o.ret(4, 5, 4, 4, 9); o.ret(2, 11, 8, 1, 3); }); };
const cheque = (q: Quadro, x: number, y: number, valor = ''): void => objeto(q, x, y, 36, 15, (o) => { o.ret(0, 0, 36, 15, 24); o.ret(0, 0, 36, 3, 22); if (valor) escrever(o, 4, 5, valor, 1); else o.ret(4, 7, 22, 1, 23); o.ret(18, 12, 14, 1, 22); });
const chave = (q: Quadro, x: number, y: number): void => { q.elipse(x, y, 4, 4, 0); q.elipse(x, y, 3, 3, 19); q.ret(x - 1, y - 1, 2, 2, 0); q.ret(x + 3, y - 1, 10, 3, 0); q.ret(x + 4, y, 8, 1, 19); q.ret(x + 9, y + 1, 2, 2, 19); };
const canhoto = (q: Quadro, x: number, y: number): void => objeto(q, x, y, 16, 15, (o) => { o.ret(0, 0, 16, 15, 24); o.ret(0, 0, 16, 3, 22); o.ret(3, 6, 9, 1, 1); o.ret(3, 9, 7, 1, 1); for (let i = 0; i < 15; i += 2) o.px(15, i, 6); });
/** A janela alta da sala, com a bicicleta encostada no muro. */
const jardimLaFora = (q: Quadro, t: number): void => { janela(q, 28, 56, 46, 40, 27, t, 16, (o) => { o.ret(0, 22, 46, 18, 23); o.ret(0, 16, 46, 9, 21); for (const x of [14, 31]) { o.elipse(x, 30, 6, 6, 1); o.elipse(x, 30, 4, 4, 23); } o.linha(14, 30, 20, 21, 16); o.linha(20, 21, 29, 21, 16); o.linha(20, 21, 23, 30, 16); o.linha(31, 30, 28, 18, 16); o.ret(25, 17, 6, 1, 1); }); };
/** Na mesa do café, um de cada lado: quem joga à esquerda, quem pôs a mesa à direita. */
const aMesa = (c: Palco, minha: string, dela: string, meu: Parameters<typeof senta>[3], braco: Parameters<typeof senta>[3], eu: Parameters<typeof senta>[4], ela: Parameters<typeof senta>[4]): void => {
  const { q, t } = c; salao(q, c.e); jardimLaFora(q, t); senta(c, 'eu', 66, meu, eu, minha, { alto: 18, olha: 1 }); senta(c, 'ator', 150, braco, ela, dela, { alto: 18, olha: 1 }); mesaNobre(q, 40, 124, 134);
};

export const cafeDosDezoito: Cenario = (q, e) => {
  if (e.quando === 'antes') return ato((c) => { aMesa(c, 'Posso escolher o pão de queijo?', 'Uma é sua. As outras voltam para a gaveta.', 'joelho', 'apontae', e.t % 30 < 20 ? 'foco' : 'vergonha', 'serio'); xicara(q, 54, 116, e.t); cracha(q, 68, 112); cheque(q, 82, 111); chave(q, 120, 118); c.toca(66, 104, 16, 22, 'O meu nome já está impresso. Quando foi que imprimiram?'); c.toca(82, 108, 34, 18, 'Em branco. Branco até demais.'); c.toca(116, 110, 18, 16, 'A chave do carro. O motorista vem junto.'); c.toca(28, 56, 46, 40, 'A bicicleta do jardineiro. Essa ninguém pôs na mesa.'); })(q, e);
  if (e.escolha === 0) return ato((c) => {
    const { t } = c; comodo(c, 20, 19, 'carpete', 26, 25); moldura(c, 102, 58, 72, 18, 11, (o) => escrever(o, 16, 6, 'FUNDAÇÃO', 19)); objeto(q, 138, 104, 36, 46, (o) => { o.ret(0, 0, 36, 46, 4); o.ret(0, 0, 36, 8, 2); o.ret(6, 12, 24, 3, 1); o.ret(28, 3, 4, 3, t % 8 < 4 ? 23 : 21); }); q.ret(146, 118, 20, Math.min(12, t % 22), 6);
    if (t < 34) { const b = t % 8 < 4; senta(c, 'eu', 84, [[-30, 50], [b ? 58 : 34, b ? 130 : 40]], 'foco', 'Duzentos e noventa e oito. Duzentos e noventa e nove.', { alto: 18, olha: 1, roupa: 'social' }); objeto(q, 44, 126, 84, 28, (o) => { o.ret(0, 0, 84, 5, 10); o.ret(0, 5, 84, 23, 12); }); for (let i = 0; i < 5; i++) papel(q, 58, 124 - i * 3, 20, 5); papel(q, 100, 124, 20, 6); q.ret(97, 122, 6, 3, 16); c.toca(138, 104, 36, 46, 'A impressora. Somos vizinhas de mesa.'); }
    else { passou(c, 'SEGUNDO MÊS'); senta(c, 'eu', 76, 'le', 'vergonha', '“Quero ser a primeira da minha rua…”', { alto: 18, olha: 1, roupa: 'social' }); objeto(q, 36, 126, 84, 28, (o) => { o.ret(0, 0, 84, 5, 10); o.ret(0, 5, 84, 23, 12); }); cartaz(c, 76, 106, ['BOLSA', '301'], 26, 6, 16); q.ret(44, 121, 8, 5, 3); q.ret(46, 116, 4, 5, 12); c.toca(40, 114, 14, 12, 'O carimbo ficou parado a tarde inteira.'); }
  })(q, e);
  if (e.escolha === 1) return ato((c) => {
    const { t } = c; if (t < 34) { aMesa(c, 'Três, zero, zero… cadê a vírgula?', 'Pode levar o tempo que precisar. E a borracha.', [[-30, 50], [40, 50 + balanco(t, 2) * 10]], 'cruza', 'vergonha', 'serio'); xicara(q, 54, 116, t); cheque(q, 74, 111, t > 8 ? '300.000' : '300'); c.toca(74, 108, 38, 18, 'A vírgula andou duas casas e voltou.'); }
    else { aMesa(c, 'Dois anos. Anotei.', 'Este fica comigo.', 'dae', [[-58, -96], [14, -14]], 'sorriso', 'sorriso'); xicara(q, 54, 116, t); cheque(q, 62, 84, '300.000'); canhoto(q, 110, 100); c.toca(108, 98, 20, 18, 'O canhoto: a data, o valor e um espaço para “aonde foi”.'); }
  })(q, e);
  if (e.escolha === 2) return ato((c) => {
    const { t } = c; corredor(q, 0); const balcao = (): void => { objeto(q, 30, 122, 130, 32, (o) => { o.ret(0, 0, 130, 6, 3); o.ret(2, 1, 84, 3, 1); o.ret(0, 6, 130, 26, 16); o.ret(0, 12, 130, 2, 19); }); objeto(q, 34, 102, 22, 20, (o) => { o.ret(0, 0, 22, 14, 2); o.ret(2, 2, 18, 10, 28); o.ret(9, 14, 4, 6, 3); }); };
    if (t < 34) { em(c, 'eu', 76, [[-30, 50], [60, 80 + balanco(t, 2) * 10]], 'sorriso', 'Débito ou crédito? CPF na nota?', { y: 149, roupa: 'polo', tinta: [16, 15] }); em(c, 'freguesa/52/f/florido', 128, 'da', 'sorriso', 'Você tem cara de quem eu já vi na revista.', { y: 149 }); balcao(); pratinho(q, 104, 121, 'pao'); cartaz(c, 76, 62, ['CAIXA 4'], 6, 16); }
    else { passou(c, 'TERCEIRO MÊS'); em(c, 'eu', 76, [[-30, 50], [52, 60]], 'vergonha', 'Quatro e cinquenta.', { y: 149, roupa: 'polo', tinta: [16, 15] }); em(c, 'ator', 132, 'dae', 'serio', '…Tem trocado?', { y: 149 }); balcao(); pratinho(q, 104, 121, 'pao'); cartaz(c, 150, 62, ['R$ 4.50'], 23, 1); for (let i = 0; i < 4; i++) q.ret(88 + i * 4, 119 - (i % 2), 3, 3, 19); c.toca(86, 114, 18, 10, 'O troco. Contado duas vezes, para render.'); }
  })(q, e);
  if (e.t < 34) { const r = primeiroEmprego(q, { ...e, escolha: 1 }); return [...r, ...ato((c) => { const k = balanco(c.t, 1) * 16; for (const x of [22, 54]) { q.elipse(x, 145, 8, 8, 0); q.elipse(x, 145, 6, 6, 4); } q.linha(22, 145, 34, 134, 26); q.linha(34, 134, 50, 133, 26); q.linha(50, 133, 54, 145, 26); em(c, 'seguranca da familia/44/m/terno', 36, [[58, 74], [62, 78]], 'dor', 'Espera! O contrato fala em a pé!', { y: 150, lado: 1, quadril: 14, tronco: 14, pernas: [[40 + k, -10], [44 - k, -6]] }); })(q, e)]; }
  return ato((c) => { const { t } = c; salao(q, e); moldura(c, 62, 58, 30, 34, 20, (o) => { o.elipse(15, 14, 6, 7, 9); o.ret(8, 7, 14, 4, 5); o.ret(9, 16, 12, 5, 5); o.ret(6, 22, 18, 9, 25); }); moldura(c, 104, 64, 36, 26, 6, (o) => { o.ret(7, 7, 22, 12, 28); escrever(o, 12, 11, 'R$2', 26); }); em(c, 'eu', 74, 'cintura', 'riso', 'Minha primeira gorjeta. Ela não está à venda.', { roupa: 'entregador' }); em(c, 'seguranca da familia/44/m/terno', 136, t % 20 < 10 ? 'rosto' : 'joelho', 'dor', 'Amanhã… tem… entrega?'); c.toca(62, 58, 30, 34, 'O bisavô nunca ganhou uma dessas.'); c.toca(104, 64, 36, 26, 'Dois reais, com um cantinho molhado.'); })(q, e);
};

export const canhotoDoCheque: Cenario = (q, e) => {
  if (e.quando === 'antes') return ato((c) => { aMesa(c, 'Aonde foi… o quê?', 'Então? Aonde foi?', 'joelho', 'apontae', 'susto', 'serio'); xicara(q, 54, 116, e.t); canhoto(q, 76, 111); c.toca(74, 108, 20, 18, 'O canhoto. Dois anos dentro da bolsa dela, sem uma dobra.'); })(q, e);
  if (e.escolha === 0) return ato((c) => {
    const { t } = c; if (t < 34) { aMesa(c, 'Página nove é a melhor.', 'Hum. Hum. Hum.', 'da', 'le', 'foco', 'foco'); objeto(q, 122, 92, 30, 22, (o) => { o.ret(0, 0, 30, 22, 26); o.ret(1, 1, 13, 20, 20); o.ret(16, 1, 13, 20, 20); for (let i = 0; i < 6; i++) { o.ret(3, 3 + i * 3, 9, 1, 3); o.ret(18, 3 + i * 3, 9, 1, 3); } }); xicara(q, 54, 116, t); }
    else { aMesa(c, 'Era aniversário de alguém. Acho que meu.', 'O resto está certo.', 'cabeca', 'dae', 'riso', 'sorriso'); cartaz(c, 108, 62, ['ALMOÇO', 'R$ 900'], 1, 20); const k = Math.min(1, (t - 34) / 8); for (let a = 0; a < 6.3 * k; a += 0.05) { q.px(Math.round(108 + Math.cos(a) * 27), Math.round(74 + Math.sin(a) * 15), 16); q.px(Math.round(108 + Math.cos(a) * 28), Math.round(74 + Math.sin(a) * 15), 16); } xicara(q, 54, 116, t); canhoto(q, 120, 104); }
  })(q, e);
  if (e.escolha === 1) return ato((c) => {
    const { t } = c; if (t < 34) { aMesa(c, 'Este é o meu. Com o meu nome.', 'Ora, ora.', [[-14, 14], [60, 76]], 'cruza', 'foco', 'susto'); cheque(q, 84, 104, '30.000'); xicara(q, 54, 116, t); }
    else { comodo(c, 11, 12, 'carpete', 15, 1); moldura(c, 62, 58, 62, 32, 6, (o) => { o.ret(7, 6, 48, 20, 24); o.ret(7, 6, 48, 4, 22); escrever(o, 14, 13, '30.000', 1); o.ret(34, 22, 16, 1, 22); }); em(c, 'ator', 92, 'cintura', 'riso', 'O primeiro que voltou nesta família. Não vou descontar.'); em(c, 'visita do escritorio/57/m/terno', 142, 'apontae', 'susto', 'Isso tem fundo?'); c.toca(62, 58, 62, 32, 'Com moldura de ouro. A moldura custou mais que um almoço.'); }
  })(q, e);
  return ato((c) => {
    const { t } = c; if (t < 34) { aMesa(c, 'Foi… indo.', 'Foi indo.', 'atras', 'frente', 'vergonha', 'serio'); canhoto(q, 132, 100); xicara(q, 54, 116, t); }
    else { aMesa(c, '…Passa a geleia?', 'Queria saber se você ia ver por onde.', 'rosto', 'dae', 'choro', 'serio'); for (const [x, y] of [[92, 118], [102, 121], [109, 117], [98, 113]] as const) objeto(q, x, y, 7, 6, (o) => { o.ret(0, 0, 7, 6, 24); o.ret(1, 2, 4, 1, 22); }); pratinho(q, 124, 122, 'pao'); xicara(q, 54, 116, t); c.toca(90, 110, 28, 14, 'O canhoto, em quatro pedaços iguais.'); }
  })(q, e);
};


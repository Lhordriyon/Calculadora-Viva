/** Três histórias de quem tem catorze a dezessete: a roda da festa, o que passou de mão em mão e o título de eleitor. Nenhuma mostra o beijo nem a fumaça na boca: mostra antes, e o que ficou depois. */
import { objeto } from '../moveis.ts';
import { escrever } from '../letras.ts';
import type { Quadro } from '../quadro.ts';
import { casa, cartaz, celular, comodo, coz, em, fala, noChao, noSofa, passou, pratinho, qua, rua, ruaDeNoite, senta, tampo, telaGrande, aula } from './kit.ts';
import { coracao, gota } from './pecas.ts';
import { noEspelho } from './telhas2.ts';
import { diz } from './novas-pecas.ts';
import type { Historia } from './sodotexto.ts';

type C = Parameters<Historia['antes']>[0];
const bexiga = (q: Quadro, x: number, y: number, cor: number, t: number): void => { const k = Math.round(Math.sin((t + x) / 6)); q.linha(x + k, y + 7, x, y + 26, 4); q.elipse(x + k, y, 6, 7, 0); q.elipse(x + k, y, 5, 6, cor); q.px(x + k - 2, y - 2, 6); };
const festa = (c: C): void => { comodo(c, 25, 1, 'tabua', 12, 11); for (const [x, y, k] of [[22, 66, 16], [34, 72, 19], [172, 64, 31], [182, 72, 23]] as const) bexiga(c.q, x, y, k, c.t); objeto(c.q, 12, 104, 22, 34, (o) => { const k = c.t % 4 < 2 ? 1 : 0; o.ret(0, 0, 22, 34, 1); o.elipse(11, 9, 5 + k, 5 + k, 3); o.elipse(11, 23, 7 + k, 7 + k, 3); o.elipse(11, 23, 3, 3, 1); }); for (let i = 0; i < 17; i++) { const y = 46 + Math.round(Math.sin(i / 2) * 3); c.q.ret(i * 12, y, 4, 4, (i + (c.t >> 2)) % 3 === 0 ? 19 : [16, 23, 31][i % 3]!); } };
/** A roda é onde o texto sorteado diz: a festa de aniversário, o quarto da festa do pijama ou o corredor do ônibus na volta da excursão. */
const ondeFoi = (c: C): void => {
  if (diz(c, /pijama/)) {
    comodo(c, 30, 1, 'tabua', 12, 11); objeto(c.q, 20, 54, 32, 34, (o) => { o.ret(0, 0, 32, 34, 12); o.ret(3, 3, 26, 28, 25); o.elipse(20, 12, 4, 4, 20); o.px(8, 9, 6); o.px(11, 22, 6); o.ret(15, 3, 2, 28, 12); });
    for (const [x, y, k] of [[14, 118, 28], [158, 112, 31], [120, 112, 20], [20, 138, 19]] as const) objeto(c.q, x, y, 26, 13, (o) => { o.ret(0, 0, 26, 13, k); o.ret(0, 10, 26, 3, 5); o.px(12, 5, 6); });
  } else if (diz(c, /excurs/)) {
    comodo(c, 5, 4, 'cimento', 4, 3); objeto(c.q, 6, 48, 188, 6, (o) => { o.ret(0, 0, 188, 6, 3); for (const [x, k] of [[20, 16], [62, 27], [88, 23], [140, 19]] as const) o.ret(x, 0, 18, 4, k); });
    for (let i = 0; i < 4; i++) objeto(c.q, 10 + i * 46, 62, 40, 32, (o) => { o.ret(0, 0, 40, 32, 2); o.ret(2, 2, 36, 28, 28); o.ret(2, 18, 36, 12, 23); for (let k = 0; k < 3; k++) { const x = (k * 22 + i * 9 + 88 - ((c.t * 2) % 66)) % 66 - 12; if (x > 1 && x < 28) { o.ret(x + 3, 16, 3, 8, 12); o.elipse(x + 4, 13, 5, 5, 22); } } });
    c.q.ret(0, 98, 200, 3, 16);
  } else festa(c);
};
const garrafa = (q: Quadro, x: number, y: number, t: number): void => { const a = t / 3; const dx = Math.cos(a), dy = Math.sin(a) * 0.4; for (let i = -7; i <= 7; i++) { const r = i > 3 ? 1 : 2; q.elipse(Math.round(x + dx * i), Math.round(y + dy * i), r, r, i > 5 ? 19 : 23); } };
const colorida = (q: Quadro, x: number, y: number, t: number): void => { for (let i = 0; i < 5; i++) { const s = (t + i * 7) % 32; q.trama(x - 7 + Math.round(Math.sin((s + i * 5) / 5) * 6), y - s, 14, 6, [31, 24, 28][i % 3]!, 3); } };
const roda = (c: C): void => { noChao(c, 'paixao da roda//x/', 142, 'joelho', 'vergonha', '…', { vira: -2, y: 142 }); noChao(c, 'amigo', 104, 'aponta', 'riso', 'Consequência! Consequência!', { y: 136, vira: 1 }); };
const urna = (c: C, x: number): void => objeto(c.q, x, 104, 46, 30, (o) => { o.ret(0, 0, 46, 30, 5); o.ret(0, 0, 46, 3, 6); o.ret(4, 6, 20, 16, 27); o.ret(7, 9, 7, 9, 9); for (let i = 0; i < 9; i++) o.ret(28 + (i % 3) * 5, 6 + Math.floor(i / 3) * 4, 3, 3, 1); o.ret(28, 20, 7, 4, 23); o.ret(36, 20, 7, 4, 16); });

export const NOVAS0: Record<string, Historia> = {
  primeiro_beijo: {
    antes: (c) => { ondeFoi(c); roda(c); garrafa(c.q, 102, 150, Math.min(c.t, 22)); noChao(c, 'eu', 62, 'rosto', 'susto', 'Parou em mim. PAROU EM MIM.', { vira: 2, y: 148 }); fala(c, 100, 62, 'CONSEQUÊNCIA!', 31); },
    fins: {
      0: [(c) => { ondeFoi(c); roda(c); noChao(c, 'eu', 62, 'boca', 'vergonha', 'Ele se chama Bolota. Tem um olho só.', { vira: 3, y: 148 }); fala(c, 74, 62, 'VERDADE!', 26); },
        (c) => { aula(c, 'SEGUNDA'); for (const [q, x] of [['amigo', 112], ['colega que soube//f/', 150]] as const) { const j = em(c, q, x, 'da', 'riso', 'Trouxe o Bolota hoje?', { farda: true, vira: -3 }); void j; } const e = em(c, 'eu', 60, 'rosto', 'vergonha', 'Eu contei para SEIS pessoas.', { farda: true }); void e; objeto(c.q, 122, 60, 40, 34, (o) => { o.ret(0, 0, 40, 34, 6); o.elipse(13, 8, 3, 3, 10); o.elipse(27, 8, 3, 3, 10); o.elipse(20, 15, 10, 8, 10); o.px(16, 13, 0); o.ret(23, 12, 3, 1, 0); o.ret(18, 17, 4, 2, 12); escrever(o, 8, 26, 'BOLOTA', 16); }); }],
      1: [(c) => { ondeFoi(c); noChao(c, 'amigo', 166, 'alto', 'riso', 'ÊÊÊÊÊ!', { y: 148 }); const d = Math.min(8, c.t >> 2); em(c, 'eu', 62 + d, 'atras', 'vergonha', 'Oi.', { vira: 3 }); em(c, 'paixao da roda//x/', 130 - d, 'atras', 'vergonha', 'Oi.', { vira: -3 }); if (c.t % 10 < 6) coracao(c.q, 97, 92); },
        (c) => { ruaDeNoite(c); em(c, 'paixao da roda//x/', 150, 'acenae', 'sorriso', 'Até segunda!'); em(c, 'eu', 64, 'solto', 'riso', 'Foi péssimo. Foi PERFEITO.', { y: 150 - (c.t % 8 < 4 ? 5 : 0), vira: 0 }); for (let i = 0; i < 3; i++) coracao(c.q, 50 + i * 14, 84 - ((c.t + i * 6) % 20)); }],
      '1x': [(c) => { ondeFoi(c); em(c, 'paixao da roda//x/', 132, 'cruza', 'serio', '(Virou o rosto.)', { vira: 3 }); noChao(c, 'amigo', 166, 'boca', 'susto', 'UUUH!', { y: 148 }); em(c, 'eu', 70, 'atras', 'susto', '…', { vira: 3 }); fala(c, 140, 62, 'UUUH!', 16); },
        (c) => { qua(c, true); noChao(c, 'eu', 66, 'le', 'vergonha', 'Aqui. Pinguins. Ninguém me conhece.', { vira: 1 }); objeto(c.q, 92, 70, 78, 44, (o) => { o.ret(0, 0, 78, 44, 27); o.ret(8, 8, 22, 14, 23); o.ret(16, 22, 11, 14, 23); o.ret(42, 9, 26, 15, 23); o.ret(4, 38, 70, 6, 6); o.linha(20, 18, 56, 39, 16); o.elipse(56, 39, 3, 3, 16); }); fala(c, 126, 62, 'ESCOLA NOVA', 16); }],
      2: [(c) => { ondeFoi(c); objeto(c.q, 132, 58, 40, 90, (o) => { o.ret(0, 0, 40, 90, 12); o.ret(3, 3, 34, 87, 10); o.ret(30, 46, 4, 4, 19); escrever(o, 9, 18, 'WC', 20, 2); }); em(c, 'eu', 76 + Math.min(40, c.t * 2), [[-50, -10], [50, 90]], 'susto', 'Já volto! É… sabonete!', { lado: 1, tronco: 10, vira: 3, pernas: [[c.t % 4 < 2 ? 26 : -20, 0], [c.t % 4 < 2 ? -26 : 20, 0]] }); },
        (c) => { comodo(c, 28, 27); passou(c, '20 MINUTOS', 20); noEspelho(c.q, c.e.eu, { bracos: [[-40, 60], [40, -60]], rosto: { expr: 'serio', vira: 0 } }); objeto(c.q, 114, 120, 72, 10, (o) => { o.ret(0, 0, 72, 10, 6); o.ret(28, 2, 16, 3, 5); }); em(c, 'eu', 84, 'cintura', 'serio', 'Você consegue. Quem consegue? Você. Ah, não.', { vira: 3 }); gota(c.q, 98, 96, c.t); }],
    },
  },
  vape_festa: {
    antes: (c) => { festa(c); const j = em(c, 'dono do aparelhinho/17/m/jaqueta', 134, 'dae', 'sorriso', 'Não faz nada. É só vapor. Eu acho.'); c.q.ret(Math.round(j.maos[0][0]) - 4, Math.round(j.maos[0][1]) - 6, 4, 9, 31); c.q.ret(Math.round(j.maos[0][0]) - 3, Math.round(j.maos[0][1]) - 8, 2, 2, 0); if (diz(c, /fumaça colorida/)) for (const x of [44, 104, 168]) colorida(c.q, x, 92, c.t + x); em(c, 'eu', 74, 'atras', 'susto', 'Todo mundo está olhando?'); fala(c, 126, 62, 'QUER?', 31); },
    fins: {
      0: [(c) => { festa(c); colorida(c.q, 96, 104, c.t); em(c, 'eu', 76, 'boca', 'dor', 'COF! Cof! É… cof! Gostoso!', { tronco: 14 }); em(c, 'dono do aparelhinho/17/m/jaqueta', 140, 'boca', 'riso', 'Respira! Respira AR!'); fala(c, 78, 62, 'COF! COF!', 16); },
        (c) => { casa(c, 0); em(c, 'eu', 68, 'atras', 'susto', 'É perfume. Novo. De… fruta.'); em(c, 'ad', 132, 'boca', 'serio', 'Que cheiro de doce é esse?'); colorida(c.q, 68, 100, c.t); }],
      1: [(c) => { festa(c); em(c, 'dono do aparelhinho/17/m/jaqueta', 140, 'cintura', 'raiva', 'Careta!'); em(c, 'eu', 74, 'frente', 'serio', 'Não, valeu.'); fala(c, 138, 62, 'CARETA!', 16); },
        (c) => { festa(c); tampo(c, 60, 86); senta(c, 'eu', 76, 'come', 'riso', 'Sobrevivi. Tem mais pizza?', { alto: 20 }); senta(c, 'amigo', 126, 'joelho', 'riso', 'Eu também não quis. Só não falei.', { alto: 20 }); tampo(c, 60, 86); pratinho(c.q, 102, 124, 'pizza'); }],
      2: [(c) => { festa(c); em(c, 'dono do aparelhinho/17/m/jaqueta', 142, 'rosto', 'susto', 'Nossa. Foi mal. Guardei, guardei!'); em(c, 'eu', 76, 'boca', 'dor', 'Cof. É a asma. Cof.', { tronco: 6 }); fala(c, 80, 62, 'ASMA', 26); },
        (c) => { festa(c); const j = em(c, 'colega que tem bombinha mesmo//f/', 130, 'dae', 'sorriso', 'Pode usar a minha. Eu tenho duas.'); objeto(c.q, Math.round(j.maos[0][0]) - 7, Math.round(j.maos[0][1]) - 10, 9, 12, (o) => { o.ret(2, 0, 5, 7, 5); o.ret(1, 5, 7, 7, 26); o.ret(0, 9, 5, 3, 27); }); em(c, 'eu', 72, 'cabeca', 'vergonha', 'Ah… obrigad' + (c.e.eu.mulher ? 'a' : 'o') + '. De verdade.'); }],
    },
  },
  titulo_eleitor: {
    antes: (c) => { casa(c, 0); const j = em(c, 'eu', 66, 'le', 'susto', 'O tio mandou dezoito áudios.'); celular(c.q, j.cabeca[0], 126); telaGrande(c, 104, 52, 66, 86, 24, (o) => { escrever(o, 9, 9, 'FAMÍLIA', 1); const s = c.t >> 3; for (let i = 0; i < 6; i++) { const d = (i + s) % 2; o.ret(d ? 6 : 24, 19 + i * 10, 36, 8, d ? 6 : 20); escrever(o, d ? 9 : 27, 21 + i * 10, ['NUNCA!', 'É SIM!', 'LEIA!', 'EU LI!', 'ÁUDIO', 'SAIU'][(i + s) % 6]!, d ? 16 : 26); } }); },
    fins: {
      0: [(c) => { comodo(c, 20, 9, 'cimento', 5, 4); cartaz(c, 60, 54, ['SEÇÃO 45'], 6, 26); tampo(c, 112, 62, 134); urna(c, 120); objeto(c.q, 110, 96, 4, 40, (o) => o.ret(0, 0, 4, 40, 9)); em(c, 'eu', 82, 'da', 'foco', 'Conferi três vezes. Confirma.', { vira: 3 }); if (c.t > 14) fala(c, 142, 92, 'PIRILIM!', 23); },
        (c) => { coz(c); const j = em(c, 'eu', 68, 'le', 'susto', 'Ele me TIROU do grupo?'); celular(c.q, j.cabeca[0], 126); telaGrande(c, 108, 56, 60, 58, 24, (o) => { escrever(o, 9, 10, 'FAMÍLIA', 1); o.ret(6, 20, 48, 20, 5); escrever(o, 10, 23, 'O TIO', 16); escrever(o, 10, 31, 'TE TIROU', 16); }); c.toca(108, 56, 60, 58, 'Você não pode mais mandar mensagem neste grupo.'); }],
      1: [(c) => { casa(c, 0); noSofa(c, 34, 80); senta(c, 'eu', 74, 'come', 'riso', 'Agora a tia respondeu com VERSÍCULO.', { alto: 16 }); objeto(c.q, 86, 116, 18, 18, (o) => { for (let i = 0; i < 18; i += 6) { o.ret(i, 4, 3, 14, 16); o.ret(i + 3, 4, 3, 14, 6); } o.elipse(5, 3, 3, 2, 20); o.elipse(12, 3, 3, 2, 20); }); telaGrande(c, 118, 56, 54, 60, 24, (o) => { for (let i = 0; i < 5; i++) { const d = (i + (c.t >> 2)) % 2; o.ret(d ? 6 : 16, 10 + i * 9, 30, 7, d ? 16 : 19); } }); },
        (c) => { rua(c, true); passou(c, 'DOMINGO'); cartaz(c, 140, 62, ['VOTAÇÃO', 'AQUI'], 6, 26); em(c, 'ad', 126, 'da', 'serio', 'Trinta pessoas na frente. E o seu tio.'); em(c, 'eu', 70, 'acena', 'riso', 'Boa fila! Daqui a dois anos eu venho!'); }],
    },
  },
};

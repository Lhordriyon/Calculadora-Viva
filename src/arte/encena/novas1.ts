/** A escola de hoje: a olimpíada, a bolsa, o cursinho, a cobrança, o clube de ciências, a greve e o simulado. */
import { escrever } from '../letras.ts';
import { objeto } from '../moveis.ts';
import type { Quadro } from '../quadro.ts';
import { aula, cad, calendario, cartaz, casa, comodo, corre, coz, deitado, em, fala, livros, moldura, noChao, papel, passou, pat, pratinho, qua, rua, ruaDeNoite, senta, tampo } from './kit.ts';
import { balanco, gota } from './pecas.ts';
import { diz, estacas, folhaCom, lugar, medalha, oa, retrato, vem, type C } from './novas-pecas.ts';
import { mochila } from './ricos.ts';
import { bola } from './atos.ts';
import { dentroDoOnibus } from './telhas.ts';
import type { Historia } from './sodotexto.ts';

const PROF = 'professora de matemática/46/f/blazer';
const FISICA = 'professor do foguete/38/m/jaleco';
const DIRETORA = 'diretora da escola/57/f/blazer';
/** A carteira com a prova em cima, e quem escreve. */
const naProva = (c: C, quem: string, x: number, expr: 'foco' | 'riso' | 'serio' | 'susto', frase: string, gesto: Parameters<typeof em>[3] = [[-20, 40], [36, -52 + balanco(c.t, 1) * 7]]): void => { cad(c, x - 12); senta(c, quem, x, gesto, expr, frase, { farda: true, alto: 18 }); tampo(c, x - 20, 42, 128); papel(c.q, x + 4, 125, 16, 7); };
const relogio = (c: C, x: number, y: number, hora: string): void => objeto(c.q, x, y, 30, 14, (o) => { o.ret(0, 0, 30, 14, 1); escrever(o, 5, 4, hora, 23); });
const foguete = (q: Quadro, x: number, y: number, fogo: number): void => { objeto(q, x - 5, y - 24, 11, 24, (o) => { for (let j = 0; j < 7; j++) o.ret(5 - (j >> 1), j, 1 + (j >> 1) * 2, 1, 16); o.ret(2, 7, 7, 13, 28); o.ret(3, 8, 1, 11, 6); o.ret(0, 17, 3, 7, 16); o.ret(8, 17, 3, 7, 16); }); for (let i = 0; i < fogo; i++) q.trama(x - 3 - (i >> 2), y + i, 7 + (i >> 1), 1, i % 3 ? 28 : 6, 2); };
const diploma = (c: C, x: number, y: number, a: string, b: string, cor = 26): void => moldura(c, x, y, 72, 34, 6, (o) => { escrever(o, 36 - a.length * 2, 8, a, cor); escrever(o, 36 - b.length * 2, 17, b, 1); o.elipse(60, 26, 3, 3, 16); });
const cadeado = (c: C): void => { pat(c); const { q } = c; for (let x = 12; x < 190; x += 9) { q.linha(x, 62, x + 44, 148, 3); q.linha(x + 44, 62, x, 148, 3); } q.ret(8, 60, 184, 3, 4); q.ret(96, 60, 4, 92, 4); objeto(q, 88, 100, 20, 20, (o) => { o.ret(4, 0, 12, 2, 5); o.ret(4, 0, 2, 8, 5); o.ret(14, 0, 2, 8, 5); o.ret(0, 8, 20, 12, 19); o.ret(9, 11, 2, 5, 1); }); };
const debaixo = (c: C, quem: string, x: number, expr: 'susto' | 'riso' | 'serio', frase: string): void => { noChao(c, quem, x, 'cabeca', expr, frase, { farda: true, y: 152, vira: x < 100 ? 2 : -2 }); objeto(c.q, x - 22, 92, 44, 6, (o) => { o.ret(0, 0, 44, 6, 10); o.ret(0, 4, 44, 2, 12); }); for (const d of [-20, 17]) c.q.ret(x + d, 98, 3, 54, 1); };
const MUSEU = 'colega da olimpiada//f/';

export const NOVAS1: Record<string, Historia> = {
  olimpiada_matematica: {
    antes: (c) => { aula(c, 'OLIMPÍADA', 'DE MATEMÁTICA'); em(c, PROF, 138, 'apontae', 'riso', 'Já inscrevi. Nem adianta fugir.'); em(c, 'eu', 74, 'rosto', 'susto', 'A turma inteira está me olhando.', { farda: true }); medalha(c.q, [106, 74]); },
    fins: {
      0: [(c) => { aula(c, 'PROVA', '2 HORAS'); naProva(c, MUSEU, 142, 'foco', 'Nem trouxe borracha!'); naProva(c, 'eu', 72, 'riso', 'Essa eu sei. Essa também. Essa é bonita.', [[-130, 150], [36, -52 + balanco(c.t, 1) * 8]]); },
        (c) => { pat(c); const j = em(c, 'eu', 62, 'cintura', 'riso', 'Abrir o livro? Que livro?', { farda: true }); medalha(c.q, [j.cabeca[0], j.cabeca[1] + 2], 10); em(c, PROF, 118, 'rosto', 'susto', 'Não estudou NADA?'); em(c, FISICA, 154, 'boca', 'susto', 'Escondam a chave do laboratório.'); fala(c, 62, 62, 'BRONZE!', 10); }],
      '0x': [(c) => { aula(c, 'PROVA', '2 HORAS'); relogio(c, 130, 78, '0:20'); naProva(c, MUSEU, 148, 'foco', 'Questão dois de trinta…'); em(c, 'eu', 84, [[-14, 14], [112, 150]], 'riso', 'Acabei! Já posso ir?', { farda: true }); papel(c.q, 104, 92, 16, 20); },
        (c) => { pat(c); folhaCom(c.q, 100, 52, 36, 46, [['FRENTE', 23], ['', 3], ['', 3], ['OK', 23]]); folhaCom(c.q, 142, 52, 36, 46, [['VERSO', 16]]); em(c, 'eu', 74, 'cabeca', 'susto', 'Tinha o OUTRO LADO da folha?', { farda: true }); fala(c, 160, 72, '?!', 16); }],
      1: [(c) => { qua(c, true); tampo(c, 74, 76); senta(c, 'eu', 100, [[-30, 50], [36, -48 + balanco(c.t, 1) * 7]], 'foco', 'Mais uma. Só mais uma.', { alto: 18 }); tampo(c, 74, 76); livros(c.q, 80, 124, 3); papel(c.q, 118, 122, 18, 7); calendario(c, 26, 54, 17, 'TREINO'); c.q.trama(88, 96, 52, 28, 20, 4); },
        (c) => { pat(c); objeto(c.q, 84, 50, 88, 58, (o) => { o.ret(0, 0, 88, 58, 12); o.ret(3, 3, 82, 52, 9); o.ret(8, 12, 12, 14, 20); o.ret(70, 20, 12, 14, 28); }); retrato(c, 'eu', 110, 54, 27, 'sorriso', 'PRATA', 26); const j = em(c, 'eu', 56, 'rosto', 'vergonha', 'O grupo da família escreveu TUDO em maiúscula.', { farda: true }); medalha(c.q, [j.cabeca[0], j.cabeca[1] + 2], 5); em(c, 'amigo', 164, 'apontae', 'riso', 'Essa foto é a do crachá?', { farda: true, vira: -2 }); }],
      '1x': [(c) => { coz(c, false); tampo(c, 62, 84); senta(c, 'eu', 84, [[-30, 50], [36, -48 + balanco(c.t, 1) * 7]], 'foco', 'Refiz a página toda. De novo.', { alto: 18 }); em(c, 'ad', 152, 'da', 'sorriso', 'Come, que número não enche barriga.', { vira: -3 }); tampo(c, 62, 84); papel(c.q, 102, 122, 20, 7); papel(c.q, 124, 122, 16, 7); pratinho(c.q, 70, 123, 'pao'); },
        (c) => { casa(c, 0); passou(c, '3 MESES'); diploma(c, 96, 54, 'MENÇÃO', 'HONROSA'); em(c, 'eu', 70, 'cintura', 'sorriso', 'Parece nome de sobremesa.', { vira: 3 }); livros(c.q, 128, 150, 6, 26); c.toca(126, 110, 30, 42, 'Três meses de caderno. Os três anos cabem num só.'); }],
      2: [(c) => { qua(c); deitado(c, 'eu', 40, 'sono', 'Zzz… x ao quadrado… zzz…'); relogio(c, 96, 62, '10:30'); if (c.t % 10 < 7) fala(c, 88, 88, 'ZZZ', 26); papel(c.q, 150, 148, 18, 8); c.toca(140, 140, 22, 14, 'A ficha da prova. Começava às nove.'); },
        (c) => { aula(c, 'PROVA', '9 HORAS'); cad(c, 62); tampo(c, 54, 42, 128); papel(c.q, 76, 125, 16, 7); cartaz(c, 76, 98, ['N. 17'], 1, 20); em(c, PROF, 126, 'joelho', 'serio', 'Dezessete? …Dezessete?', { vira: -3 }); c.toca(54, 110, 44, 40, 'A sua carteira. A única vazia.'); }],
    },
  },
  olimpiada_do_instituto: {
    antes: (c) => { lugar(c, 'laboratorio'); em(c, 'cientista do instituto/44/f/jaleco', 142, 'dae', 'sorriso', 'O jaleco é emprestado. Volta limpo.'); objeto(c.q, 108, 104, 20, 28, (o) => { o.ret(0, 0, 20, 28, 6); o.ret(9, 0, 2, 28, 5); o.ret(0, 0, 20, 2, 4); o.ret(3, 15, 5, 5, 5); }); em(c, 'eu', 66, 'frente', 'riso', 'E aquele botão faz o quê?', { farda: true }); },
    fins: {
      0: [(c) => { qua(c, true); relogio(c, 92, 58, '03:12'); tampo(c, 70, 80); senta(c, 'eu', 96, 'rosto', 'foco', 'Mitocôndria. Mitocôndria. Mito… côndria.', { alto: 18 }); tampo(c, 70, 80); livros(c.q, 76, 124, 4); objeto(c.q, 128, 112, 9, 12, (o) => { o.ret(0, 0, 9, 12, 16); o.ret(1, 1, 7, 2, 13); }); },
        (c) => { lugar(c, 'laboratorio'); const k = vem(c, 1); objeto(c.q, 110 + k, 104, 50, 34, (o) => { o.ret(0, 6, 50, 28, 5); o.elipse(25, 7, 20, 6, 3); const a = c.t * 0.9; for (let i = 0; i < 6; i++) o.elipse(25 + Math.round(Math.cos(a + i) * 14), 7 + Math.round(Math.sin(a + i) * 4), 2, 1, i % 2 ? 16 : 23); o.ret(6, 20, 14, 8, 1); escrever(o, 8, 22, '2X', 23); o.ret(36, 21, 7, 6, 16); }); const j = em(c, 'eu', 78, 'da', 'riso', 'Mais uma vez? Só para conferir?', { roupa: 'jaleco', vira: 3 }); medalha(c.q, [j.cabeca[0], j.cabeca[1] + 2], 19); }],
      '0x': [(c) => { qua(c, true); relogio(c, 92, 58, '04:40'); tampo(c, 70, 80); senta(c, 'eu', 96, [[40, 120], [-40, -120]], 'sono', 'Estou lendo com o olho fechado. É técnica.', { alto: 14, tronco: 16 }); tampo(c, 70, 80); livros(c.q, 120, 124, 5); if (c.t % 10 < 6) fala(c, 112, 84, 'ZZZ', 26); },
        (c) => { pat(c); objeto(c.q, 104, 52, 72, 56, (o) => { o.ret(0, 0, 72, 56, 6); o.ret(0, 0, 72, 10, 26); escrever(o, 16, 3, 'RESULTADO', 6); const l: readonly (readonly [string, string, number])[] = [['SOBRAL', '97', 16], ['VOCÊ', '94', 26], ['…', '90', 3]]; l.forEach(([a, b, k], i) => { escrever(o, 6, 16 + i * 12, `${i + 1} ${a}`, k); escrever(o, 58, 16 + i * 12, b, k); }); }); em(c, 'eu', 68, 'rosto', 'dor', 'Três pontos! Ela dorme quatro horas! QUATRO!', { farda: true, vira: 3 }); }],
      1: [(c) => { aula(c, 'PROVA', 'A B C D E'); naProva(c, MUSEU, 146, 'susto', 'Você está cantando?'); naProva(c, 'eu', 74, 'riso', 'Mi… nha… mãe… man… dou… C!', [[-20, 40], [40, -60 + balanco(c.t, 1) * 22]]); },
        (c) => { rua(c, true); const j = em(c, 'eu', 82, 'cintura', 'riso', 'Um broche! Nem sabia que tinha broche!', { farda: true }); c.q.elipse(Math.round(j.cabeca[0]) + 8, Math.round(j.cabeca[1]) + 26, 4, 4, 0); c.q.elipse(Math.round(j.cabeca[0]) + 8, Math.round(j.cabeca[1]) + 26, 3, 3, c.t % 8 < 4 ? 19 : 20); em(c, MUSEU, 136, 'rosto', 'sono', 'Eu não durmo desde março.', { farda: true }); }],
    },
  },
  bolsa_de_estudos: {
    antes: (c) => { lugar(c, 'gabinete'); const j = em(c, DIRETORA, 140, 'dae', 'sorriso', 'Uma vaga. E eu acho que é sua.'); folhaCom(c.q, j.maos[0][0] - 18, j.maos[0][1] - 22, 26, 24, [['BOLSA', 16], ['100%', 26]]); em(c, 'eu', 68, 'rosto', 'susto', 'Minha? Naquela escola de portão?', { farda: true }); },
    fins: {
      0: [(c) => { aula(c, 'BOLSA', '1 VAGA'); naProva(c, 'rival da bolsa//x/', 148, 'serio', 'Eu fiz cursinho para isso.'); naProva(c, 'eu', 76, 'foco', 'Um de cada vez. Respira.'); },
        (c) => { dentroDoOnibus(c.q, c.t); em(c, 'eu', 92, [[-14, 14], [150, 176]], 'sorriso', 'Duas conduções. E a melhor nota.', { roupa: 'polo', tinta: [15, 15] }); folhaCom(c.q, 62, 120, 26, 22, [['NOTA', 3], ['10', 23]]); passou(c, 'NO FIM DO ANO', 24); }],
      '0x': [(c) => { aula(c, 'BOLSA', '1 VAGA'); naProva(c, 'rival da bolsa//x/', 148, 'foco', 'Acabei. Revisei. Acabei.'); naProva(c, 'eu', 76, 'susto', 'Essa aqui eu nunca vi na VIDA.', [[-46, 168], [46, -168]]); relogio(c, 97, 90, '0:05'); },
        (c) => { lugar(c, 'gabinete'); em(c, DIRETORA, 118, 'ombroe', 'serio', 'Passou perto. Ano que vem tem outra.'); em(c, 'eu', 78, 'solto', 'dor', `Ano que vem eu já vou estar ${oa(c, 'velho', 'velha')}.`, { farda: true }); folhaCom(c.q, 48, 126, 24, 22, [['2', 16], ['LUGAR', 1]]); }],
      1: [(c) => { lugar(c, 'gabinete'); em(c, DIRETORA, 140, 'boca', 'susto', 'Tem certeza? Certeza certeza?'); em(c, 'eu', 74, 'dae', 'sorriso', 'Obrigad' + oa(c, 'o', 'a') + '. Minha turma é aqui.', { farda: true }); folhaCom(c.q, 28, 108, 26, 20, [['BOLSA', 16]]); },
        (c) => { rua(c, true); em(c, 'amigo', 52, 'ombro', 'riso', 'Ia sentir falta de mim, confessa.', { farda: true }); em(c, 'eu', 96, 'abraca', 'riso', 'Da merenda. Ia sentir falta da merenda.', { farda: true, vira: 0 }); em(c, MUSEU, 140, 'ombroe', 'riso', 'E quem ia me passar a três?', { farda: true }); }],
    },
  },
  cursinho_comunitario: {
    antes: (c) => { rua(c, true); estacas(c.q, 104, 84, 146); cartaz(c, 104, 60, ['CURSINHO', 'POPULAR', 'À NOITE'], 1, 19, 16); em(c, 'voluntaria do cursinho/29/f/camiseta', 146, 'dae', 'riso', 'É de graça! A apostila é xerox do xerox!'); em(c, 'eu', 66, 'boca', 'foco', 'À noite. Depois do serviço.'); },
    fins: {
      0: [(c) => { ruaDeNoite(c); mochila(c.q, 74, 108, 26); const j = corre(c, 'eu', 92, 1, 'foco', 'Dá tempo. Janto na segunda aula.'); objeto(c.q, Math.round(j.maos[1][0]) - 4, Math.round(j.maos[1][1]) - 2, 14, 9, (o) => { o.ret(0, 0, 14, 9, 5); o.ret(0, 0, 14, 3, 16); }); estacas(c.q, 160, 80, 148, 9); cartaz(c, 160, 62, ['AULA', '19H'], 6, 26); },
        (c) => { aula(c, 'REDAÇÃO'); const j = em(c, 'professor de redação/52/m/professor', 138, 'le', 'choro', 'Não é nada. É… é a vírgula. Que vírgula.'); papel(c.q, j.cabeca[0], 131, 20, 16); gota(c.q, 131, 112, c.t); gota(c.q, 145, 112, c.t + 5); senta(c, 'eu', 72, 'joelho', 'vergonha', 'Está ruim assim?', { alto: 18 }); tampo(c, 52, 42, 128); objeto(c.q, 76, 118, 14, 10, (o) => { o.ret(0, 0, 14, 10, 5); o.ret(0, 0, 14, 3, 16); }); }],
      1: [(c) => { lugar(c, 'loja'); em(c, 'eu', 84, [[-40, -70], [40, 70]], 'sono', 'Mais seis caixas. Depois a janta. Depois a roupa.', { tronco: -4 }); objeto(c.q, 66, 116, 38, 24, (o) => { o.ret(0, 0, 38, 24, 10); o.ret(0, 0, 38, 4, 9); o.ret(17, 0, 4, 24, 20); }); relogio(c, 142, 76, '19:00'); },
        (c) => { qua(c, true); objeto(c.q, 84, 106, 60, 44, (o) => { o.ret(0, 0, 60, 44, 11); o.ret(0, 0, 60, 4, 10); o.ret(4, 10, 52, 14, 12); o.ret(6, 9, 48, 12, 13); o.ret(26, 30, 8, 3, 19); }); folhaCom(c.q, 98, 100, 32, 20, [['CURSINHO', 16], ['', 3]], 19); em(c, 'eu', 62, 'da', 'serio', 'Fica aí. Um dia eu abro essa gaveta.', { vira: 3 }); }],
    },
  },
  cobranca_de_notas: {
    antes: (c) => { coz(c, false); const j = em(c, 'ator', 136, 'le', 'serio', 'Senta. Não, pensando bem, fica em pé.'); folhaCom(c.q, j.cabeca[0] - 15, 121, 30, 20, [['MAT 4', 16], ['PORT 5', 16]]); if (diz(c, /no meu tempo/)) fala(c, 128, 62, 'NO MEU TEMPO!', 16); else if (diz(c, /silêncio/)) fala(c, 128, 62, '...', 3); em(c, 'eu', 70, 'atras', 'vergonha', 'Esse cinco é quase seis.'); },
    fins: {
      0: [(c) => { qua(c, true); tampo(c, 74, 74); senta(c, 'eu', 98, 'le', 'foco', 'Prometi. Quem mandou prometer?', { alto: 18 }); tampo(c, 74, 74); livros(c.q, 124, 124, 3); papel(c.q, 98, 121, 24, 8); calendario(c, 28, 54, 9, 'PROVAS'); },
        (c) => { coz(c); const j = em(c, 'ator', 138, 'le', 'sorriso', '…Hum.'); folhaCom(c.q, j.cabeca[0] - 15, 121, 30, 20, [['MAT 7', 22], ['PORT 8', 22]]); em(c, 'eu', 74, 'cintura', 'riso', '"Hum" é o melhor elogio desta casa.'); }],
      1: [(c) => { coz(c, false); em(c, 'eu', 74, 'aponta', 'raiva', 'Ai. Isso saiu em voz alta.'); em(c, 'ator', 138, 'cintura', 'susto', 'Como é que é?'); fala(c, 84, 62, /faculdade/.test(c.e.resultado ?? '') ? 'E VOCÊ?' : 'E O SEU?', 16); },
        (c) => { coz(c); tampo(c, 54, 94); senta(c, 'eu', 66, 'cruza', 'serio', '…', { alto: 18, vira: -3 }); senta(c, 'ator', 136, 'cruza', 'serio', '…', { alto: 18, vira: 3 }); tampo(c, 54, 94); pratinho(c.q, 76, 123); pratinho(c.q, 126, 123); c.toca(82, 96, 38, 30, 'O silêncio. Serve três pessoas.'); }],
    },
  },
  escola_publica_boa: {
    antes: (c) => { pat(c); cartaz(c, 52, 58, ['BIBLIOTECA', 'NOVA'], 6, 22); em(c, FISICA, 140, 'acenae', 'riso', 'Garrafa, água, ar e coragem!'); foguete(c.q, 104, 150, 0); em(c, 'eu', 64, 'frente', 'riso', 'Isso VOA?', { farda: true }); },
    fins: {
      0: [(c) => { pat(c); const y = 148 - Math.min(70, Math.max(0, (c.t - 8) * 5)); foguete(c.q, 112, Math.round(y), c.t > 8 ? 18 : 0); noChao(c, 'eu', 66, 'da', 'riso', 'Três… dois… TAMPEM OS OUVIDOS!', { farda: true, vira: 3 }); em(c, 'amigo', 150, 'cabeca', 'susto', 'Por que falaram em ouvido?', { farda: true }); if (c.t > 8) fala(c, 66, 62, 'FSSSS!', 27); },
        (c) => { c.q.ret(0, 0, 200, 160, 28); c.q.elipse(50, 54, 14, 5, 6); objeto(c.q, 88, 84, 100, 70, (o) => { o.ret(0, 14, 100, 56, 20); for (let j = 0; j < 14; j++) o.ret(0, j, 100, 1, j % 4 === 3 ? 15 : 16); o.ret(6, 24, 46, 11, 26); escrever(o, 11, 27, 'DIRETORIA', 6); o.ret(16, 44, 22, 26, 12); }); c.q.ret(0, 152, 200, 8, 4); foguete(c.q, 140, 86, 0); em(c, 'eu', 42, 'alto', 'riso', 'Quarenta METROS!', { farda: true }); em(c, DIRETORA, 166, 'cintura', 'serio', 'Quem foi? Não, deixa. Foi bonito.', { y: 153 }); fala(c, 44, 64, '40 M!', 16); }],
      1: [(c) => { aula(c, 'F = M x A'); em(c, FISICA, 138, 'alto', 'riso', 'E a força, minha gente, é o quê?'); cad(c, 54); senta(c, 'eu', 66, [[40, 110], [-20, 170]], 'sono', 'Presente.', { farda: true, alto: 18, tronco: 10 }); tampo(c, 46, 42, 128); },
        (c) => { pat(c); objeto(c.q, 104, 50, 74, 92, (o) => { o.ret(0, 0, 74, 92, 22); o.ret(0, 0, 74, 14, 21); escrever(o, 17, 5, 'BIBLIOTECA', 6); o.ret(8, 20, 58, 72, 20); for (let j = 0; j < 3; j++) { o.ret(8, 38 + j * 18, 58, 2, 12); for (let i = 0; i < 9; i++) o.ret(11 + i * 6, 26 + j * 18 + (i % 3), 4, 12 - (i % 3), [16, 26, 19, 23, 30][(i + j) % 5]!); } }); c.q.ret(0, 142, 200, 2, 4); em(c, 'eu', 58, 'solto', 'serio', 'Bonita. Outro dia eu entro.', { farda: true, lado: -1, vira: -3, pernas: [[balanco(c.t) * 16, 0], [-balanco(c.t) * 16, 0]] }); }],
    },
  },
  greve_dos_professores: {
    antes: (c) => { cadeado(c); em(c, 'eu', 58, 'rosto', 'serio', 'Três meses. O cadeado já enferrujou.', { farda: true }); cartaz(c, 146, 72, ['GREVE', 'DIA 90'], 6, 16); },
    fins: {
      0: [(c) => { coz(c, false); tampo(c, 60, 92); senta(c, 'eu', 84, [[-30, 50], [36, -48 + balanco(c.t, 1) * 7]], 'foco', 'Volta. Volta de novo. Agora foi.', { alto: 18 }); tampo(c, 60, 92); objeto(c.q, 106, 100, 42, 25, (o) => { o.ret(0, 0, 42, 25, 1); o.ret(2, 2, 36, 21, 22); escrever(o, 5, 5, 'AULA 31', 6); o.elipse(30, 15, 3, 3, 10); o.ret(26, 18, 9, 5, 26); o.ret(2, 21, 36, 1, 3); o.ret(2, 21, 10 + (c.t % 22), 1, 16); }); papel(c.q, 92, 122, 20, 7); },
        (c) => { aula(c, 'DE VOLTA'); passou(c, 'NA VOLTA', 130); em(c, 'professora que voltou/51/f/professor', 140, 'boca', 'susto', 'Onde você aprendeu isso?'); em(c, 'eu', 74, 'acena', 'riso', 'Vídeo trinta e um. Minuto doze.', { farda: true }); }],
      1: [(c) => { rua(c); const k = c.t % 20; corre(c, 'eu', 74, 1, 'riso', 'Quem inventou a greve é meu herói!'); bola(c.q, 98 + k * 2, 147 - Math.round(Math.abs(Math.sin(k / 3)) * 12)); em(c, 'amigo', 152, 'alto', 'riso', 'Aqui! Aqui!'); },
        (c) => { aula(c, 'CAPÍTULO 9'); passou(c, 'NA VOLTA', 130); cad(c, 64); senta(c, 'eu', 76, 'cabeca', 'susto', 'Cadê o seis, o sete e o OITO?', { farda: true, alto: 18 }); tampo(c, 56, 42, 128); objeto(c.q, 114, 104, 46, 24, (o) => { o.ret(0, 0, 46, 24, 26); o.ret(3, 2, 19, 20, 6); o.ret(24, 2, 19, 20, 6); escrever(o, 9, 9, '6', 16); escrever(o, 31, 9, '9', 23); }); c.q.ret(112, 128, 50, 3, 12); c.q.ret(118, 131, 3, 20, 12); c.q.ret(153, 131, 3, 20, 12); }],
      2: [(c) => { coz(c); const k = vem(c, 3); em(c, 'eu', 74, [[-60, -96 - k * 8], [14, -10]], 'foco', 'Duas de água. Ou era três?', { vira: -3 }); em(c, 'ad', 142, 'cintura', 'riso', 'Arroz não é prova. Pode perguntar.'); for (let i = 0; i < 3; i++) c.q.trama(34 + i * 3, 76 - ((c.t + i * 5) % 14), 5, 3, 6, 2); },
        (c) => { comodo(c, 28, 27); c.q.ret(103, 40, 2, 10, 4); objeto(c.q, 96, 46, 14, 12, (o) => { o.ret(0, 0, 14, 12, 6); o.ret(2, 8, 10, 3, 5); }); objeto(c.q, 82, 104, 48, 46, (o) => { o.linha(4, 0, 0, 46, 12); o.linha(42, 0, 47, 46, 12); for (let j = 8; j < 46; j += 11) o.ret(2, j, 44, 3, 10); o.ret(4, 0, 38, 4, 10); }); em(c, 'eu', 104, [[-150, -172], [150, 172]], 'foco', 'Fio azul com azul. Eu ACHO.', { y: 128, vira: 0 }); em(c, 'ad', 156, 'rosto', 'susto', 'Desligou o disjuntor, né? NÉ?', { vira: -3 }); }],
    },
  },
  guerra_na_escola: {
    antes: (c) => { aula(c, 'SIMULADO', 'ATÉ 100'); debaixo(c, 'eu', 66, 'susto', 'Vinte e um… vinte e dois…'); debaixo(c, MUSEU, 120, 'susto', 'É só treino. É só treino.'); em(c, 'professor de história/55/m/professor', 166, 'cruza', 'serio', '…'); },
    fins: {
      0: [(c) => { aula(c, 'MAPA'); tampo(c, 54, 96, 126); cad(c, 64); senta(c, 'eu', 76, [[-20, 40], [44, -30 + balanco(c.t, 1) * 8]], 'foco', 'Corredor, escada, porão. Sem correr.', { farda: true, alto: 20 }); tampo(c, 54, 96, 126); objeto(c.q, 86, 112, 58, 16, (o) => { o.ret(0, 0, 58, 16, 6); o.ret(4, 3, 14, 9, 28); o.ret(24, 3, 10, 9, 20); o.ret(42, 3, 12, 9, 23); o.linha(18, 7, 24, 7, 16); o.linha(34, 7, 42, 7, 16); }); },
        (c) => { pat(c); objeto(c.q, 76, 48, 96, 60, (o) => { o.ret(0, 0, 96, 60, 12); o.ret(3, 3, 90, 54, 6); o.ret(10, 12, 22, 16, 28); o.ret(44, 12, 16, 16, 20); o.ret(70, 30, 18, 18, 23); for (const [a, b, d, f] of [[32, 20, 44, 20], [52, 28, 52, 40], [52, 40, 70, 40]] as const) o.linha(a, b, d, f, 16); o.ret(67, 38, 3, 5, 16); escrever(o, 8, 46, 'ABRIGO', 16); }); em(c, 'eu', 52, 'cintura', 'sorriso', 'O porão tinha uma bicicleta no meio. Tirei.', { farda: true }); em(c, DIRETORA, 148, 'apontae', 'serio', 'É o melhor plano que já tivemos.'); }],
      1: [(c) => { aula(c, 'SIMULADO', 'ATÉ 100'); debaixo(c, 'eu', 62, 'riso', 'Cinquenta e OITO, senhoras e senhores…'); debaixo(c, MUSEU, 110, 'riso', 'Igualzinho! Até o pigarro!'); debaixo(c, 'amigo', 158, 'riso', 'Para, que eu não respiro!'); fala(c, 166, 86, 'HA HA!', 16); },
        (c) => { lugar(c, 'gabinete'); const j = em(c, 'diretor do pigarro/59/m/terno', 142, 'dae', 'serio', 'Meu pigarro não é assim. Hum-hum.'); folhaCom(c.q, j.maos[0][0] - 46, j.maos[0][1] - 20, 52, 22, [['ADVERTÊNCIA', 16], ['', 3]]); em(c, 'eu', 48, 'atras', 'vergonha', 'É exatamente assim.', { farda: true }); }],
    },
  },
};

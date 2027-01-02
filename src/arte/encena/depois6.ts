/** O segundo momento, sexta parte: os finais em que só a pose mudava. Aqui está o que veio depois deles. */
import type { Quadro } from '../quadro.ts';
import { escrever } from '../letras.ts';
import { chao, objeto } from '../moveis.ts';
import { ceu } from '../fora.ts';
import { bola } from './atos.ts';
import { aula, banco, cad, caixa, calendario, cartaz, casa, celular, comodo, coz, deitado, em, fala, moldura, noChao, noSofa, notas, papel, passou, pat, pratinho, qua, qui, quemE, rua, ruaDeNoite, senta, tampo, type Passo } from './kit.ts';
import { dino } from './crescidos.ts';
import { carteira, escolar, nuvemDePensar } from './lugares.ts';
import { balanco, coracao, costas, gota } from './pecas.ts';
import { dentroDoOnibus } from './telhas.ts';

const SEU_JAIR = 'seu jair da venda/58/m/social';
const varal = (c: Parameters<Passo>[0], n: number): void => { c.q.ret(0, 72, 200, 1, 0); for (let i = 0; i < n; i++) objeto(c.q, 28 + i * 30, 73, 20, 22, (o) => { o.ret(0, 0, 20, 7, [6, 27, 31, 19, 24][i % 5]!); o.ret(4, 0, 12, 22, [6, 27, 31, 19, 24][i % 5]!); }); };
const caminhao = (c: Parameters<Passo>[0], x: number): void => objeto(c.q, x, 82, 70, 60, (o) => { o.ret(0, 0, 50, 46, 26); o.ret(3, 3, 44, 40, 1); o.ret(51, 16, 18, 30, 27); o.ret(56, 20, 11, 10, 28); for (const k of [13, 56]) { o.elipse(k, 48, 7, 7, 0); o.elipse(k, 48, 3, 3, 4); } });
const arroz = (c: Parameters<Passo>[0], x: number, y: number): void => objeto(c.q, x - 4, y, 26, 20, (o) => { o.ret(0, 0, 26, 20, 6); o.ret(0, 5, 26, 9, 26); escrever(o, 3, 7, 'ARROZ', 6); });

/** O desenho do cachorro, de perto: o mesmo que fica na parede de casa, no tamanho da folha. */
const oDesenhoGrande = (o: Quadro): void => {
  o.ret(0, 0, 42, 34, 6); o.ret(0, 33, 42, 1, 4); o.ret(2, 27, 38, 2, 23);
  for (let i = 0; i < 9; i++) o.ret(4 + i * 4, 25 + (i % 2), 1, 2, 23);
  o.elipse(8, 8, 4, 4, 19); for (const [x, y] of [[2, 8], [14, 8], [8, 2], [8, 14]] as const) o.ret(x, y, 1, 1, 19);
  o.ret(10, 15, 18, 8, 10); o.ret(25, 8, 10, 9, 10); o.ret(33, 12, 5, 4, 10); o.ret(37, 12, 2, 2, 0); o.ret(24, 6, 4, 8, 12); o.ret(30, 10, 2, 2, 0); o.ret(33, 16, 2, 4, 16);
  o.linha(10, 16, 5, 9, 10); o.linha(10, 17, 5, 10, 10); for (const x of [11, 15, 22, 26]) o.ret(x, 23, 2, 4, 12);
};

export const DEPOIS6: Record<string, Record<string, Passo>> = {
  sucessao_coroa: {
    2: (c) => { casa(c, 0); passou(c, 'CASA NOVA'); tampo(c, 92, 72); cad(c, 74); senta(c, 'eu', 74, 'come', 'sorriso', 'Café que saiu da minha mão.', { alto: 16 }); objeto(c.q, 96, 114, 11, 10, (o) => { o.ret(0, 0, 8, 10, 6); o.ret(8, 2, 3, 5, 6); }); moldura(c, 112, 58, 52, 34, 6, (o) => { escrever(o, 8, 9, 'MUSEU', 16); escrever(o, 8, 18, 'R$ 12', 26); }); objeto(c.q, 128, 112, 22, 12, (o) => { o.ret(0, 5, 22, 7, 19); for (const k of [0, 9, 18]) o.ret(k, 0, 4, 6, 19); o.ret(9, 7, 4, 3, 16); }); c.toca(126, 108, 28, 18, 'A coroa de papelão da lojinha do museu. Doze reais, com a entrada.'); },
  },
  o_copo_do_irmao: {
    1: (c) => { casa(c, 0); em(c, 'eu', 62, 'atras', 'vergonha', '(Eu fazia mesmo.)', { cala: true }); costas(c.q, quemE(c, 'irmao').ap, 146, 150); objeto(c.q, 124, 138, 12, 14, (o) => { o.ret(0, 4, 12, 10, 16); o.ret(3, 0, 7, 5, 15); }); c.q.linha(118, 100, 130, 138, 10); for (let i = 0; i < 4; i++) c.q.ret(96 + i * 7, 149 + (i % 2) * 2, 4, 2, 28); c.toca(116, 98, 24, 56, 'A vassoura e a pá. Ninguém pediu ajuda.'); },
  },
  o_prato_da_vizinha: {
    2: (c) => { coz(c, false); em(c, 'eu', 62, 'cintura', 'vergonha', 'Agora são dois.'); objeto(c.q, 88, 78, 78, 72, (o) => { o.ret(0, 0, 78, 72, 11); o.ret(4, 4, 70, 30, 13); o.ret(4, 38, 70, 30, 13); for (const [x, y] of [[12, 27], [42, 27]] as const) { o.ret(x, y, 24, 4, 6); o.ret(x + 4, y - 2, 16, 2, 6); o.ret(x + 8, y - 1, 8, 2, 27); } o.ret(14, 54, 12, 13, 27); o.ret(44, 50, 9, 17, 16); }); c.toca(90, 80, 74, 34, 'Dois pratos de flor azul. Os dois são dela.'); },
  },
  o_risco_no_batente: {
    0: (c) => { casa(c, 0); passou(c, 'TERÇA'); objeto(c.q, 92, 54, 48, 97, (o) => { o.ret(0, 0, 48, 97, 12); o.ret(7, 6, 34, 91, 28); for (const [y, k] of [[38, 6], [44, 9], [50, 6]] as const) o.ret(0, y, k, 1, 0); }); em(c, 'eu', 108, [[-112, 160], [14, -14]], 'foco', '(Nada. Nem um milímetro. E depois do lanche?)', { cala: true, vira: 0 }); objeto(c.q, 52, 138, 24, 13, (o) => { o.ret(0, 0, 24, 3, 6); o.ret(3, 3, 18, 10, 16); }); pratinho(c.q, 64, 137, 'pao'); },
  },
  a_maquina_da_sala: {
    2: (c) => { coz(c); passou(c, 'SEXTA-FEIRA'); em(c, 'eu', 66, 'cabeca', 'susto', 'Quanto tempo cozinha grão-de-bico?'); objeto(c.q, 104, 98, 46, 26, (o) => { o.ret(0, 0, 46, 26, 16); for (let i = 0; i < 46; i += 8) o.ret(i, 0, 3, 26, 20); o.ret(10, 6, 26, 14, 1); o.ret(12, 8, 22, 10, 23); }); tampo(c, 92, 76); for (let i = 0; i < 5; i++) c.q.elipse(44 + i * 4, 92 - ((c.t + i * 5) % 22), 3, 2, 5); c.toca(104, 98, 46, 26, 'O pano, levantado só na pontinha. Ela responde sem ressentimento: quarenta minutos.'); },
  },
  a_vizinha_do_curativo: {
    1: (c) => { casa(c, 0); cad(c, 134, true); cad(c, 72); senta(c, 'vizinha enfermeira/72/f/florido', 134, 'come', 'riso', 'Falta açúcar. Volta amanhã com outro.', { alto: 18 }); senta(c, 'eu', 72, 'come', 'sorriso', 'E o curativo, já trocou?', { alto: 16 }); tampo(c, 84, 38, 126); pratinho(c.q, 103, 125, 'nada'); for (let i = 0; i < 5; i++) c.q.px(98 + i * 3, 122 + (i % 2), 11); },
  },
  contaram_do_radio: {
    1: (c) => { qui(c, true); varal(c, 5); em(c, c.e.quem('ator') ? 'ator' : 'avo', 150, 'cruza', 'serio', 'Esconder é outra coisa.'); em(c, 'eu', 78, [[-112, -150], [112, 150]], 'vergonha', '(O último prendedor. Não alcanço.)', { cala: true, vira: 0 }); c.q.ret(88, 92, 2, 5, 10); objeto(c.q, 104, 138, 26, 14, (o) => { o.ret(0, 0, 26, 14, 10); for (let i = 2; i < 26; i += 5) o.ret(i, 2, 1, 10, 12); }); c.toca(104, 138, 26, 14, 'O cesto, vazio. E ninguém entrou ainda.'); },
  },
  o_boato_cresceu: {
    0: (c) => { casa(c, 0); noSofa(c, 64, 92); senta(c, 'ator', 128, 'joelho', 'vergonha', 'Essa parte… essa parte foi.'); senta(c, 'eu', 86, 'joelho', 'serio', 'Então conta essa. Sem moto.'); c.q.ret(98, 143, 20, 8, 12); objeto(c.q, 103, 134, 10, 9, (o) => { o.ret(0, 0, 7, 9, 6); o.ret(7, 2, 3, 4, 6); }); },
  },
  asma_na_educacao_fisica: {
    0: (c) => { const { t } = c; pat(c); passou(c, 'UM ANO DEPOIS'); em(c, 'professora de educacao fisica/36/f/atleta', 156, 'alto', 'riso', 'Trinta voltas! Eu perdi a CONTA!'); const p = balanco(t, 1) * 30; em(c, 'eu', 86 + Math.round(Math.sin(t / 9) * 10), [[-p, -p + 70], [p, p + 70]], 'riso', 'Posso dar mais uma?', { farda: true, lado: 1, tronco: 10, vira: 3, pernas: [[p, p - 40], [-p, -p - 30]] }); for (const [x, n] of [[34, 2], [56, 3]] as const) noChao(c, `colega da volta ${n}//${n % 2 ? 'f' : 'm'}/`, x, 'solto', 'sono', n === 2 ? 'Água.' : 'Eu… morri.', { farda: true }); },
    1: (c) => { pat(c); passou(c, 'DEPOIS DO JOGO'); banco(c, 34, 62); senta(c, 'eu', 50, 'come', 'foco', '(Um, dois… solta.)', { farda: true, cala: true }); objeto(c.q, 60, 104, 7, 10, (o) => { o.ret(0, 0, 4, 10, 26); o.ret(3, 6, 4, 4, 27); }); for (const [x, n, f] of [[104, 2, 'Ganhamos por causa do grito!'], [134, 3, 'A bola do jogo é sua.'], [162, 4, '']] as const) em(c, `colega da volta ${n}//${n % 2 ? 'f' : 'm'}/`, x, n === 3 ? 'dae' : 'alto', 'riso', f, { farda: true }); bola(c.q, 112, 122); },
  },
  a_festa_na_sala: {
    0: (c) => { casa(c, 0); passou(c, 'MAIS UMA'); for (let i = 0; i < 13; i++) c.q.ret(i * 16, 74 + (i % 2) * 2, 3, 3, [16, 19, 24, 27][i % 4]!); const k = balanco(c.t, 2) * 12; em(c, 'festa na sala 1//f/camiseta', 46, 'alto', 'riso', 'Mais uma! Mais UMA!'); em(c, 'ad', 92, [[-100 + k, -150], [60 - k, 110]], 'riso', 'Essa é do MEU tempo!', { tronco: k }); em(c, 'festa na sala 2//f/moletom', 124, [[-60 + k, -110], [100 - k, 150]], 'riso', 'Me ensina esse passo!', { tronco: -k }); const j = em(c, 'eu', 162, 'dae', 'vergonha', 'A bandeja… alguém?'); objeto(c.q, Math.round(j.maos[0][0]) - 16, Math.round(j.maos[0][1]) - 5, 26, 6, (o) => { o.ret(0, 3, 26, 3, 5); o.ret(4, 0, 5, 3, 19); o.ret(15, 0, 5, 3, 19); }); notas(c.q, 70, 84, c.t); },
    1: (c) => { qua(c, true); senta(c, 'ad', 82, 'come', 'sorriso', '(Essa música eu conheço.)', { alto: 20, cala: true }); objeto(c.q, 52, 130, 66, 20, (o) => { o.ret(0, 0, 66, 14, 30); o.ret(0, 0, 66, 4, 31); o.ret(2, 14, 4, 6, 12); o.ret(60, 14, 4, 6, 12); }); senta(c, 'ad', 82, 'come', 'sorriso', '(Essa música eu conheço.)', { alto: 22, cala: true }); objeto(c.q, 130, 104, 40, 28, (o) => { o.ret(0, 0, 40, 28, 1); o.ret(3, 3, 34, 20, 27); o.ret(4, 24, 3, 2, 23); o.ret(9, 24, 1, 2, 3); }); objeto(c.q, 134, 132, 32, 19, (o) => { o.ret(0, 0, 32, 19, 11); o.ret(2, 3, 28, 6, 12); }); notas(c.q, 104, 78, c.t, 20); cartaz(c, 148, 88, ['VOL. 2'], 23, 1); },
  },
  namoro: {
    0: (c) => { ruaDeNoite(c); banco(c, 74, 62); senta(c, 'eu', 90, 'joelho', 'vergonha', '(Não solta. Não solta.)', { cala: true, vira: 2 }); senta(c, c.e.quem('amor') ? 'amor' : 'primeiro encontro//x/social', 118, 'joelho', 'vergonha', '(Nem eu.)', { cala: true, vira: -2 }); c.q.ret(102, 133, 5, 4, 9); coracao(c.q, 104, 88 - (c.t % 16 >> 2)); objeto(c.q, 28, 124, 40, 26, (o) => { o.ret(0, 0, 40, 26, 20); escrever(o, 5, 4, 'CONTA', 1); o.ret(5, 11, 30, 1, 4); escrever(o, 5, 15, 'R$ 14', 16); }); c.toca(28, 124, 40, 26, 'O troco, dividido até os centavos.'); },
  },
  a_foto_da_festa: {
    1: (c) => { comodo(c, 25, 1, 'tabua', 2, 1); deitado(c, 'eu', 30, 'susto', '(“Desta vez.” Ela disse “desta vez”.)', 26, 76); objeto(c.q, 124, 64, 44, 88, (o) => { o.ret(0, 0, 44, 88, 13); o.ret(4, 4, 36, 84, 20); }); em(c, 'ad', 146, 'cruza', 'serio', 'Boa noite. Dorme bem. Se conseguir.'); },
  },
  o_sapato_do_ano_que_vem: {
    0: (c) => { const { q, t } = c; pat(c); passou(c, 'OUTRA FALTA'); for (const [x, n, f] of [[44, 'recreio um/9/f/', 'Sa-PA-to! Sa-PA-to!'], [132, 'recreio dois/10/m/', 'Barreira! Protege a CARA!'], [158, 'recreio tres/9/m/', 'É o sapato, não é?']] as const) em(c, n, x, x < 100 ? 'alto' : 'rosto', x < 100 ? 'riso' : 'susto', f, { farda: true }); em(c, 'eu', 84, 'cintura', 'foco', 'Deixa comigo.', { farda: true, pernas: [[-6, 4], [40, 10]] }); objeto(q, 98, 140 - (t % 6 >> 1), 14, 7, (o) => { o.ret(0, 3, 14, 4, 1); o.ret(0, 0, 7, 4, 1); o.ret(1, 6, 12, 1, 6); }); },
  },
  bullying_recreio: {
    0: (c) => { pat(c); banco(c, 62, 84); senta(c, 'amigo', 122, 'joelho', 'serio', 'Valeu. Eu acho.', { farda: true, olha: 0 }); senta(c, 'eu', 82, [[-14, 14], [50, 70]], 'vergonha', 'Eu não sabia o que fazer.', { farda: true }); pratinho(c.q, 101, 137, 'pao'); em(c, 'professora do recreio/42/f/professor', 168, 'cruza', 'serio', 'Agora eu fico por aqui.'); },
    1: (c) => { pat(c); em(c, 'amigo', 112, [[-70, -92], [100, 130]], 'riso', 'Você GRITOU com eles!', { farda: true }); em(c, 'eu', 84, [[-100, -130], [70, 92]], 'riso', 'Eu estou tremendo até agora!', { farda: true }); coracao(c.q, 98, 90 - (c.t % 12 >> 2)); for (const x of [28, 34, 172]) c.q.elipse(x, 150, 3, 1, 5); em(c, 'inspetora do patio/51/f/blazer', 164, 'cintura', 'serio', 'Sumiram, é? Sei.'); },
    '1x': (c) => { pat(c); passou(c, 'TERÇA'); banco(c, 62, 84); senta(c, 'eu', 84, 'come', 'riso', 'Hoje é de quê?', { farda: true }); senta(c, 'amigo', 122, [[-60, -80], [20, -34]], 'sorriso', 'Queijo. A metade maior é sua.', { farda: true }); pratinho(c.q, 103, 137, 'pao'); c.q.ret(85, 141, 5, 3, 18); calendario(c, 132, 58, 9, 'MÊS'); c.toca(132, 58, 44, 40, 'Um mês de lanche dividido. Nove riscos já.'); },
    2: (c) => { aula(c, 'CIÊNCIAS'); carteira(c.q, 72, 152); senta(c, 'eu', 72, 'joelho', 'vergonha', '(A cadeira do lado.)', { farda: true, cala: true, olha: 2 }); carteira(c.q, 112, 152); carteira(c.q, 158, 152); const a = quemE(c, 'amigo').ap; costas(c.q, escolar(a, c.e), 158, 150); c.toca(100, 120, 26, 32, 'O lugar de sempre, vazio. Mudou para lá.'); },
  },
  ouvido_para_musica: {
    0: (c) => { comodo(c, 15, 16, 'carpete', 13, 12); em(c, 'eu', 98, 'cintura', 'riso', 'Vocês choraram na parte FELIZ!', { farda: true, vira: 0 }); em(c, 'ad', 62, [[-46, 168], [80, 100]], 'choro', 'Estava tudo tão afinado!'); em(c, 'avo', 138, [[-80, -100], [46, -168]], 'choro', 'Canta de novo. Só para mim.'); for (let i = 0; i < 5; i++) { c.q.elipse(92 + i * 4, 134 - (i % 2) * 3, 2, 2, [16, 31, 19][i % 3]!); } c.q.ret(99, 137, 2, 9, 23); },
  },
  o_pe_do_chinelo: {
    0: (c) => { aula(c, 'RESULTADO', '1. CHINELO'); em(c, 'eu', 88, 'alto', 'riso', 'Ele ganhou! O CHINELO GANHOU!', { farda: true }); objeto(c.q, 116, 124, 26, 28, (o) => { o.ret(0, 6, 26, 22, 19); escrever(o, 11, 13, '1', 16); }); objeto(c.q, 120, 114, 18, 8, (o) => { o.ret(0, 2, 18, 5, 27); o.ret(4, 3, 4, 3, 1); o.linha(9, 0, 15, 3, 26); }); em(c, 'feira dois//m/listrada', 158, 'frente', 'riso', 'Eu votei em você. O relógio nem anda.'); em(c, 'feira um//f/camiseta', 44, 'frente', 'riso', 'Por dois votos!'); },
  },
  leu_antes_dos_colegas: {
    1: (c) => { coz(c, false); em(c, 'eu', 74, [[-120, -140], [30, 60]], 'riso', 'E aí o copo fez CRASH!'); em(c, 'ad', 142, 'cintura', 'serio', 'E quem fez o copo fazer “crash”?'); for (let i = 0; i < 6; i++) c.q.ret(96 + i * 5, 148 + (i % 3) * 2, 4, 2, 28); fala(c, 78, 76, 'CRASH!', 16); },
  },
  esporte_depois_da_aula: {
    0: (c) => { pat(c); passou(c, 'RECREIO'); em(c, 'eu', 66, 'joelho', 'dor', 'Espera… eu… nível quarenta…', { tronco: 22, farda: true }); gota(c.q, 74, 104, c.t); for (const [x, n] of [[128, 2], [158, 3]] as const) em(c, `colega da volta ${n}//${n % 2 ? 'f' : 'm'}/`, x, 'acenae', 'riso', n === 2 ? 'Foram só dois metros!' : 'Vem!', { farda: true }); bola(c.q, 104, 150); },
    1: (c) => { qui(c, true); em(c, 'treinador do bairro/52/m/moletom', 134, 'dae', 'riso', 'Não é o melhor colete. É o que mais corre.'); const j = em(c, 'eu', 82, 'frente', 'riso', 'É MEU? Posso dormir com ele?', { roupa: 'regata', tinta: [19, 18] }); escrever(c.q, j.cabeca[0] - 2, j.cabeca[1] + 20, '8', 1); bola(c.q, 108, 150); for (let i = 0; i < 3; i++) gota(c.q, 68 + i * 14, 102, c.t + i * 4); },
    2: (c) => { coz(c); tampo(c, 92, 70); cad(c, 76); cad(c, 146, true); senta(c, 'eu', 76, 'come', 'riso', 'Que cheiro? Eu não sinto nada.', { alto: 18 }); senta(c, 'ad', 146, [[-14, 14], [30, 165]], 'dor', 'O arroz está com gosto de piscina.', { alto: 18 }); pratinho(c.q, 104, 123); pratinho(c.q, 130, 123); for (let i = 0; i < 4; i++) { const k = (c.t + i * 6) % 24; c.q.elipse(66 + i * 7, 98 - k, 2, 2, 28); } },
  },
  o_fiado_no_caderno: {
    0: (c) => { rua(c); for (const [x, n, f] of [[40, 'fiado dois/63/m/polo', 'O meu é desde março.'], [116, 'fiado um/46/f/florido', 'O meu também. Cabeça erguida, hein?']] as const) em(c, n, x, 'da', 'riso', f); const j = em(c, 'eu', 78, 'abraca', 'sorriso', 'Ela também anota! Ele também!'); arroz(c, Math.round(j.cabeca[0]) - 9, 128); objeto(c.q, 138, 74, 38, 78, (o) => { o.ret(0, 0, 38, 78, 18); o.ret(0, 0, 38, 12, 22); escrever(o, 5, 4, 'VENDA', 6); o.ret(9, 24, 20, 54, 1); }); },
    1: (c) => { rua(c, true); const j = em(c, 'eu', 84, [[40, 84], [34, 158]], 'riso', '(Ele não anotou o pirulito!)', { cala: true }); arroz(c, Math.round(j.cabeca[0]) - 9, 130); objeto(c.q, Math.round(j.maos[1][0]) - 3, Math.round(j.maos[1][1]) - 8, 7, 7, (o) => { o.elipse(3, 3, 3, 3, 16); o.px(2, 2, 6); }); objeto(c.q, 128, 70, 44, 82, (o) => { o.ret(0, 0, 44, 82, 18); o.ret(0, 0, 44, 12, 22); escrever(o, 8, 4, 'VENDA', 6); o.ret(11, 24, 22, 58, 1); }); em(c, SEU_JAIR, 150, 'acenae', 'sorriso', 'Pirulito é brinde da casa.', { y: 148 }); },
  },
  briga_em_casa: {
    2: (c) => { coz(c); passou(c, 'TERCEIRA VOLTA'); cad(c, 132, true); senta(c, 'ator', 132, 'dae', 'sorriso', 'Senta. Está quente ainda.', { alto: 18 }); em(c, 'eu', 66, 'solto', 'sorriso', 'Dei três voltas.'); tampo(c, 84, 70); for (const x of [98, 118]) objeto(c.q, x, 114, 10, 10, (o) => { o.ret(0, 0, 7, 10, 6); o.ret(7, 2, 3, 5, 6); }); for (let i = 0; i < 4; i++) c.q.elipse(101 + (i % 2) * 20, 110 - ((c.t + i * 5) % 18), 2, 1, 5); },
  },
  carta_para_a_pessoa_errada: {
    1: (c) => { rua(c); em(c, 'a pessoa da carta//x/', 138, 'le', 'vergonha', '“…o seu estojo é o mais bonito da sala.”', { farda: true }); papel(c.q, 138, 124, 18, 15); coracao(c.q, 138, 84 - (c.t % 12 >> 2)); em(c, 'eu', 78, 'rosto', 'susto', '(Está lendo. Está LENDO.)', { farda: true, cala: true }); objeto(c.q, 60, 78, 16, 74, (o) => { o.ret(0, 0, 16, 74, 12); o.ret(2, 0, 2, 74, 11); }); c.toca(60, 78, 16, 74, 'Um poste. Estreito demais para esconder alguém.'); },
  },
  enem: {
    2: (c) => { rua(c, true); caminhao(c, 106); passou(c, 'FIM DO DIA'); em(c, 'eu', 64, 'le', 'riso', 'Diária: no bolso. Costas: no caminhão.'); objeto(c.q, 54, 116, 20, 11, (o) => { o.ret(0, 0, 20, 11, 23); o.ret(2, 2, 16, 7, 24); o.elipse(10, 5, 2, 2, 22); }); em(c, 'colega que fez a prova//x/camiseta', 92, 'rosto', 'sono', 'Noventa questões. Noventa.'); },
  },
  separacao_dos_pais: {
    0: (c) => { const { q } = c; comodo(c, 28, 27, 'tabua', 9, 11); passou(c, 'DOMINGO NO PAI'); moldura(c, 128, 60, 34, 26, 28, (o) => { o.elipse(12, 13, 3, 4, 9); o.elipse(21, 15, 3, 3, 9); }); caixa(c, 106, 130, 50, 22, 10, 'FRÁGIL'); senta(c, 'pai', 130, 'da', 'vergonha', 'Comprei o cereal que você gosta. Acho.', { alto: 20 }); noChao(c, 'eu', 72, 'abraca', 'sorriso', 'É o outro. Mas eu como.'); objeto(q, 86, 126, 20, 26, (o) => { o.ret(2, 0, 14, 4, 12); o.ret(0, 3, 20, 23, 16); o.ret(3, 12, 14, 9, 15); }); c.toca(106, 130, 50, 22, 'Uma caixa da mudança. Ainda fechada.'); },
  },
  cachorro_caramelo: {
    '1x': (c) => { qua(c); passou(c, 'DEPOIS'); em(c, 'eu', 74, 'alto', 'choro', 'A orelha ficou igualzinha. A esquerda.'); objeto(c.q, 80, 76, 42, 34, oDesenhoGrande); for (const [x, y] of [[78, 74], [117, 74]] as const) { c.q.ret(x, y, 7, 4, 20); c.q.ret(x, y + 3, 7, 1, 19); } for (const [x, cor] of [[112, 9], [122, 16], [130, 29]] as const) c.q.ret(x, 150 + (x % 3), 8, 2, cor); c.toca(80, 76, 42, 34, 'Ele não late. Mas também não vai embora.'); },
  },
  a_historia_do_queixo: {
    1: (c) => { const { q, t } = c; q.ret(0, 0, 200, 110, 25); q.ret(0, 56, 200, 54, 31); q.elipse(150, 62, 13, 13, 19); q.ret(0, 110, 200, 50, 26); for (let i = 0; i < 16; i++) q.ret((i * 37 + (t >> 2)) % 200, 128 + ((i * 13) % 30), 9, 1, 27); objeto(q, 0, 116, 200, 12, (o) => { o.ret(0, 0, 200, 4, 10); for (let x = 0; x < 200; x += 12) o.ret(x, 4, 10, 7, x % 24 ? 11 : 12); }); for (const x of [30, 96, 162]) { q.ret(x, 128, 5, 32, 12); } q.linha(0, 92, 100, 104, 12); q.linha(100, 104, 200, 92, 12);
      const k = balanco(t, 1); const espada = (x: number, y: number, lado: 1 | -1): void => { q.linha(x, y, x + lado * 20, y - 8 - k * 5, 0); q.linha(x, y - 1, x + lado * 20, y - 9 - k * 5, 6); q.linha(x, y - 2, x + lado * 20, y - 10 - k * 5, 6); q.linha(x, y - 3, x + lado * 20, y - 11 - k * 5, 0); q.ret(x - 1, y - 3, 3, 6, 19); };
      const capa = (x: number, cor: number, lado: 1 | -1): void => objeto(q, x - (lado > 0 ? 18 : 4), 90, 22, 24, (o) => { o.ret(4, 0, 14, 8, cor); o.ret(2, 8, 18, 8, cor); o.ret(0, 16, 21, 8, cor); });
      capa(56, 16, 1); const j = em(c, 'eu', 56, [[-40, -60], [74, 86]], 'riso', 'Três contra um! E a ponte balançando!', { y: 117 }); espada(j.maos[1][0], j.maos[1][1], 1);
      ([['espadachim um/40/m/social', 112, 1], ['espadachim dois/34/f/social', 142, 25], ['espadachim tres/52/m/social', 170, 22]] as const).forEach(([n, x, cor], i) => { capa(x, cor, -1); const a = em(c, n, x, [[-74, -86], [20, -20]], i === 0 ? 'susto' : 'raiva', ['Eu nem estava na primeira versão!', 'Eu entrei no quilômetro doze.', 'E eu, na volta.'][i]!, { y: 117 }); espada(a.maos[0][0], a.maos[0][1], -1); }); },
  },
  primeiro_emprego: {
    0: (c) => { casa(c, 0); passou(c, 'NO FIM DO MÊS'); noSofa(c, 40, 84); senta(c, 'eu', 76, 'abraca', 'sono', 'Ninguém avisou que amanhã tem de novo.'); objeto(c.q, 62, 145, 34, 11, (o) => { o.ret(0, 0, 34, 11, 26); o.ret(2, 0, 30, 3, 28); }); em(c, 'ad', 142, 'da', 'sorriso', 'Primeiro salário! Emoldura ou paga a luz?'); papel(c.q, 158, 122, 16, 11, 22); c.toca(62, 143, 34, 14, 'Água morna e sal. Os pés agradecem.'); },
    2: (c) => { coz(c); cartaz(c, 96, 54, ['MÊS 7'], 16, 6, 16); senta(c, 'eu', 78, 'joelho', 'vergonha', 'É só por um tempinho. …Esse aqui ainda é o tempinho.', { alto: 18 }); em(c, 'ad', 138, 'dae', 'serio', 'Come. Edital não sustenta ninguém.'); tampo(c, 40, 76); for (let i = 0; i < 4; i++) c.q.ret(43, 120 - i * 4, 20, 4, [16, 26, 22, 19][i]!); pratinho(c.q, 104, 123, 'ovo'); },
    3: (c) => { coz(c); senta(c, 'ad', 134, 'aponta', 'serio', `Aqui em casa eu não sou chefe. Mas você chegou oito minutos ${c.e.eu.mulher ? 'atrasada' : 'atrasado'}.`, { alto: 18 }); senta(c, 'eu', 66, 'come', 'vergonha', '(Hora extra, no jantar.)', { alto: 20, cala: true }); tampo(c, 46, 108); pratinho(c.q, 76, 123, 'ovo'); pratinho(c.q, 124, 123); passou(c, 'NO JANTAR'); },
    1: (c) => { qua(c, true); passou(c, 'ONZE DA NOITE'); noChao(c, 'eu', 76, 'le', 'sono', 'O algoritmo me deu quatro estrelas.', { roupa: 'entregador' }); celular(c.q, 76, 136, 20); for (let i = 0; i < 5; i++) { const x = 46 + i * 12; c.q.ret(x + 3, 80, 2, 8, i < 4 ? 19 : 4); c.q.ret(x, 83, 8, 2, i < 4 ? 19 : 4); c.q.ret(x + 1, 86, 2, 3, i < 4 ? 19 : 4); c.q.ret(x + 5, 86, 2, 3, i < 4 ? 19 : 4); } objeto(c.q, 124, 124, 27, 28, (o) => { o.ret(0, 0, 27, 28, 16); o.ret(0, 0, 27, 4, 17); o.ret(6, 10, 15, 9, 6); o.ret(10, 12, 7, 5, 16); }); for (let i = 0; i < 3; i++) c.q.ret(128 + i * 9, 152 + ((c.t + i * 5) % 6), 1, 2, 28); c.toca(124, 124, 27, 28, 'A bag, pingando no tapete. Tem cheiro de sete jantares.'); },
  },
  a_carta_entregue_errado: {
    0: (c) => { rua(c, true); passou(c, 'NA ESQUINA'); em(c, 'eu', 48, 'acena', 'sorriso', '(Não era para essa pessoa. Agora é.)', { cala: true }); const x = 112 + (c.t % 60 >> 1); em(c, 'a pessoa errada//=/camiseta', x, [[-120, -150], [120, 150]], 'riso', 'OLHOS DE JABUTICABA!', { tinta: [30, 25] }); coracao(c.q, x, 80 - (c.t % 12 >> 2)); },
    1: (c) => { rua(c, true); banco(c, 62, 76); senta(c, 'eu', 84, 'da', 'riso', 'Podia ter dito “luz da quinta série”. Cortei.'); senta(c, 'a pessoa errada//=/camiseta', 118, 'abracae', 'riso', 'Essa parte eu teria estranhado.', { tinta: [30, 25] }); papel(c.q, 101, 128, 14, 12, 20); },
  },
  quem_guardou_a_carta: {
    1: (c) => { qua(c, true); deitado(c, 'eu', 30, 'vergonha', '(“De alguém melhor.” Como assim, melhor?)', 26, 76); nuvemDePensar(c.q, 118, 78, 34, 17, [56, 112], () => { objeto(c.q, 104, 68, 28, 19, (o) => { o.ret(0, 0, 28, 19, 31); o.linha(0, 0, 14, 11, 16); o.linha(27, 0, 14, 11, 16); }); });},
  },
  o_primeiro_palco: {
    '2x': (c) => { const { q, t } = c; ceu(q, 96, t, false, 'quente'); chao(q, 96, 'terra', 10, 11); passou(c, 'DOMINGO QUE VEM'); for (const [x, n, f] of [[42, 1, 'Chegou cedo!'], [136, 2, 'Hoje tem bicicleta?'], [162, 3, '']] as const) em(c, `time da varzea ${n}//${n % 2 ? 'f' : 'm'}/regata`, x, n === 2 ? 'dae' : 'rosto', 'riso', f, { tinta: [19, 18] }); em(c, 'eu', 92, 'alto', 'riso', 'Hoje ele nem precisa vir ver!', { roupa: 'regata', tinta: [19, 18] }); bola(q, 110, 150); },
  },
  festa_tema: {
    0: (c) => { casa(c, 0); passou(c, 'DEPOIS DO BOLO'); for (const [x, k] of [[40, 23], [94, 19], [150, 24]] as const) { c.q.elipse(x, 80, 6, 7, k); c.q.linha(x, 88, x, 100, 4); } for (const [x, n, f] of [[52, 'primo que chorou um/4/m/listrada', 'Rrrr?'], [150, 'prima que chorou dois/5/f/vestidinho', 'ROAR!']] as const) em(c, n, x, [[-60, 130], [60, -130]], 'riso', f); { const j = dino(c.q, c.e.eu, { bracos: [[-70, 130], [70, -130]], pernas: [[-16, 0], [16, 0]], rosto: { vira: 0, expr: 'riso', fala: c.t % 8 < 4 } }, 100, 152); c.toca(j.cabeca[0] - 18, j.cabeca[1] - 20, 36, 76, 'Não! Mais DENTE! ROOOAR!'); fala(c, 100, 72, 'MAIS DENTE!', 22); } },
  },
  a_baba_foi_embora: {
    0: (c) => { rua(c, true); em(c, 'ad', 112, [[-70, -90], [14, 150]], 'sorriso', 'Sexta é dia de sorvete. Está na agenda.'); em(c, 'eu', 78, [[-16, 150], [80, 100]], 'riso', 'Escreve com caneta!', { farda: true }); for (const x of [72, 120]) objeto(c.q, x - 3, 112, 7, 11, (o) => { o.elipse(3, 3, 3, 3, 31); o.ret(2, 6, 3, 5, 10); }); calendario(c, 130, 58, 5, 'SEXTA'); },
  },
  o_sofa_do_vizinho: {
    0: (c) => { ruaDeNoite(c); passou(c, 'NA VOLTA'); objeto(c.q, 84, 112, 90, 40, (o) => { for (let i = 0; i < 90; i += 15) for (let j = 0; j < 40; j += 8) { o.ret(i + (j % 16 ? 7 : 0), j, 14, 7, 11); } }); em(c, 'ator', 126, 'alto', 'riso', 'Cuidado com a samambaia dele!', { y: 124, noAr: true }); objeto(c.q, 84, 118, 90, 34, (o) => { for (let i = 0; i < 90; i += 15) for (let j = 0; j < 34; j += 8) { o.ret(i + (j % 16 ? 7 : 0), j, 14, 7, 11); } }); em(c, 'eu', 62, 'da', 'riso', 'Pula! Eu seguro! …Mais ou menos.'); },
  },
  peneira: {
    0: (c) => { rua(c, true); passou(c, 'NA VOLTA PARA CASA'); for (const [x, n, f] of [[46, 1, 'E aquele drible no juiz?'], [140, 2, 'Ele pediu DESCULPA para a trave!']] as const) em(c, `colega da peneira ${n}//${n % 2 ? 'f' : 'm'}/regata`, x, 'rosto', 'riso', f, { tinta: [16, 15] }); em(c, 'eu', 92, 'alto', 'riso', 'Foi o melhor dia!', { roupa: 'regata', tinta: [16, 15] }); bola(c.q, 114, 150); },
  },
  pular_a_catraca: {
    0: (c) => { rua(c); em(c, 'eu', 68, 'cintura', 'riso', '(O coração ainda está lá dentro.)', { cala: true }); objeto(c.q, 98, 74, 102, 70, (o) => { o.ret(0, 0, 102, 62, 26); o.ret(0, 40, 102, 6, 6); for (let i = 0; i < 4; i++) o.ret(4 + i * 26, 8, 22, 22, 28); for (const x of [20, 82]) { o.elipse(x, 62, 7, 7, 0); o.elipse(x, 62, 3, 3, 4); } }); em(c, 'menino que bateu palma/7/m/listrada', 120, 'acenae', 'riso', 'Faz de novo! Faz de NOVO!', { y: 122, noAr: true }); objeto(c.q, 98, 105, 102, 39, (o) => { o.ret(0, 0, 102, 31, 26); o.ret(0, 9, 102, 6, 6); for (const x of [20, 82]) { o.elipse(x, 31, 7, 7, 0); o.elipse(x, 31, 3, 3, 4); } }); },
    '0x': (c) => { dentroDoOnibus(c.q, c.t); senta(c, 'eu', 96, [[-20, 34], [46, 168]], 'vergonha', '(Ninguém está olhando. Todo mundo está olhando.)', { cala: true, alto: 14 }); cartaz(c, 96, 60, ['PAGOU: 2'], 16, 20); senta(c, 'senhora do banco da frente/66/f/florido', 50, 'rosto', 'riso', 'A da vergonha é mais cara.', { alto: 14 }); em(c, 'menino que bateu palma/7/m/listrada', 146, 'dae', 'riso', 'Doeu? Doeu muito?'); },
    1: (c) => { dentroDoOnibus(c.q, c.t); senta(c, 'eu', 72, 'acena', 'riso', '(Uma vez só. Foi lindo.)', { cala: true, alto: 14 }); em(c, 'cobrador da linha/41/m/social', 140, 'apontae', 'riso', 'Essa foi pelo campeonato! Amanhã é em DINHEIRO!', { ap: { barba: 2, oculos: false } }); },
  },
  birra_no_mercado: {
    0: (c) => { casa(c, 0); for (const [x, y] of [[104, 84], [118, 90], [131, 82]] as const) { c.q.elipse(x, y, 5, 5, 12); for (let i = 0; i < 4; i++) c.q.ret(x - 5 + i * 3, y - 10 + Math.abs(i - 1), 2, 7, 12); } em(c, 'ad', 156, 'dae', 'raiva', 'Três vezes. Três vezes eu passei este pano!'); c.q.ret(132, 112, 12, 8, 27); em(c, 'eu', 74, 'alto', 'riso', 'Mão!'); c.toca(96, 72, 44, 26, 'Três mãozinhas de chocolate. Voltam sempre.'); },
    1: (c) => { casa(c, 0); noChao(c, 'eu', 66, 'da', 'foco', 'Nana. Pão. E esse NÃO.'); objeto(c.q, 88, 66, 64, 62, (o) => { o.ret(0, 0, 64, 62, 6); for (let i = 0; i < 16; i++) o.ret(8 + i, 14 + Math.round(Math.sin(i / 5) * -5) + 2, 1, 5, 19); o.elipse(46, 16, 10, 6, 10); o.ret(38, 13, 2, 5, 12); o.ret(45, 12, 2, 5, 12); o.ret(18, 34, 28, 18, 12); o.ret(27, 34, 1, 18, 13); o.ret(36, 34, 1, 18, 13); o.linha(14, 54, 50, 31, 16); o.linha(15, 54, 51, 31, 16); }); for (const [x, k] of [[92, 16], [100, 19], [108, 26]] as const) c.q.ret(x, 148, 6, 2, k); em(c, 'ad', 166, 'rosto', 'riso', 'Uma lista. Isso é uma LISTA.'); },
    2: (c) => { casa(c, 0); c.q.elipse(100, 144, 62, 10, 22); c.q.elipse(100, 144, 58, 8, 23); for (const [x, y, r] of [[104, 143, 9], [114, 146, 6], [96, 147, 5]] as const) c.q.elipse(x, y, r, 4, 12); em(c, 'eu', 64, 'atras', 'vergonha', 'Foi o sofá.'); em(c, 'ad', 142, 'cintura', 'serio', 'O sofá. Comendo chocolate.'); c.toca(90, 138, 34, 14, 'A mancha. Tem o formato de um short.'); },
  },
  crescer_devagar: {
    1: (c) => { pat(c); banco(c, 48, 50); senta(c, 'eu', 66, 'joelho', 'sono', 'Já vou. Só… um pouquinho.', { farda: true }); gota(c.q, 76, 110, c.t); em(c, 'merendeira da escola/55/f/florido', 116, 'dae', 'sorriso', 'Leva outra. Ninguém está contando.'); pratinho(c.q, 98, 122, 'pao'); em(c, 'colega da volta 2//m/', 158, 'acenae', 'riso', 'A gente espera!', { farda: true }); },
  },
  curso_nota_baixa: {
    0: (c) => { comodo(c, 28, 27, 'cimento', 4, 3); passou(c, 'FORMATURA'); em(c, 'eu', 84, 'alto', 'riso', 'Linha 302, terceiro banco: valeu por tudo!'); em(c, 'vizinho de onibus/55/m/social', 138, 'rosto', 'choro', 'Eu assisti às aulas todas. Passei também?'); objeto(c.q, 92, 62, 56, 34, (o) => { o.ret(0, 0, 56, 34, 20); o.ret(2, 2, 52, 30, 6); escrever(o, 9, 8, 'DIPLOMA', 26); o.ret(10, 18, 34, 1, 3); o.elipse(44, 26, 3, 3, 16); }); },
  },
  a_festa_escondida: {
    0: (c) => { comodo(c, 25, 1, 'tabua', 2, 1); passou(c, '6 DA MANHÃ'); const k = balanco(c.t, 3); em(c, 'eu', 92, [[-60, -80], [50, 160 + k * 4]], 'vergonha', '(Terceiro taco não. Terceiro taco NÃO.)', { cala: true, pernas: [[-20, 30], [30, -40]], descalco: true }); objeto(c.q, 64, 118, 14, 8, (o) => { o.ret(0, 3, 14, 5, 16); o.ret(0, 0, 7, 4, 16); o.ret(0, 7, 14, 1, 6); }); objeto(c.q, 130, 66, 42, 86, (o) => { o.ret(0, 0, 42, 86, 13); o.ret(4, 4, 34, 82, 1); }); fala(c, 146, 76, 'ZZZ', 26); c.toca(130, 66, 42, 86, 'A porta do quarto ao lado. Roncando.'); },
    1: (c) => { casa(c, 0); const { q } = c; objeto(q, 108, 60, 46, 92, (o) => { o.ret(0, 0, 46, 92, 13); o.ret(4, 4, 38, 88, 25); o.px(14, 20, 20); o.px(30, 12, 20); }); em(c, 'eu', 130, 'acena', 'vergonha', 'Na hora! …Quase!'); em(c, 'ad', 66, [[-14, 14], [50, 150]], 'serio', 'Onze e quatro. Era às onze.'); cartaz(c, 50, 62, ['23:04'], 24, 1); },
  },
  pai_ausente_volta: {
    0: (c) => { casa(c, 0); cad(c, 134, true); cad(c, 68); senta(c, 'pai', 134, [[-50, -70], [30, -40]], 'vergonha', 'Você gosta de chocolate? Eu não sabia.', { alto: 16 }); senta(c, 'eu', 68, 'come', 'sorriso', 'Agora sabe.', { alto: 16 }); tampo(c, 82, 40, 126); pratinho(c.q, 94, 125, 'bolo'); pratinho(c.q, 112, 125, 'bolo'); },
    1: (c) => { qua(c); em(c, 'eu', 76, 'solto', 'serio', '(Tudo bem. Tem coisa que não volta.)', { cala: true }); objeto(c.q, 108, 106, 56, 46, (o) => { o.ret(0, 0, 56, 46, 11); o.ret(3, 4, 50, 14, 13); o.ret(0, 20, 56, 11, 10); o.ret(24, 25, 8, 2, 19); }); objeto(c.q, 124, 110, 16, 10, (o) => { o.ret(0, 0, 16, 10, 2); o.elipse(4, 3, 1, 1, 0); o.px(4, 3, 5); }); c.toca(108, 104, 56, 22, 'O celular, na gaveta, com a tela para baixo.'); },
  },
};

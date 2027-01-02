/** O show no estádio, o primeiro comício, o dia no trabalho do pai e as três bancas de doce da escola. */
import type { Ctx } from '../base.ts';
import { LUGARES } from '../lugares.ts';
import { ceu } from '../fora.ts';
import { escrever } from '../letras.ts';
import { chao, objeto, trono } from '../moveis.ts';
import type { Quadro } from '../quadro.ts';
import { ato, type Palco } from './atos.ts';
import { B, cartaz, casa, em, fala, papel, senta } from './kit.ts';
import { patio } from './lugares.ts';
import { balanco, caramelo, gota, type Cenario } from './pecas.ts';
import { chuva } from './portao.ts';
import { calcadao, dentroDoOnibus } from './telhas.ts';

const diz = (c: Palco, r: RegExp): boolean => r.test(`${c.e.texto ?? ''} ${c.e.resultado ?? ''}`);

// ---- o show: a arquibancada, o gramado coberto, o palco lá no fundo e quarenta mil pessoas
function estadioDoShow(q: Quadro, t: number, telao: boolean): void {
  ceu(q, 62, t, true);
  // a arquibancada em volta, com as luzes dos celulares
  for (let j = 0; j < 9; j++) { const d = Math.round(((8 - j) ** 2) * 0.35); q.ret(0, 58 + j * 5, 200, 5, j % 2 ? 2 : 3); for (let i = 0; i < 50; i++) { const x = i * 4 + (j % 2) * 2; if (x > 46 - d && x < 154 + d) continue; q.ret(x, 59 + j * 5, 2, 3, [1, 30, 26, 12, 21][(i * 3 + j * 5) % 5]!); if ((i * 7 + j * 11 + (t >> 2)) % 9 === 0) q.px(x, 58 + j * 5, 20); } }
  for (const x of [10, 184]) { q.ret(x, 20, 3, 50, 4); objeto(q, x - 8, 18, 19, 10, (o) => { o.ret(0, 0, 19, 10, 2); for (let k = 0; k < 8; k++) o.ret(2 + (k % 4) * 4, 2 + (k >> 2) * 4, 3, 2, 20); }); }
  chao(q, 103, 'grama', 22, 21);
  // o palco, longe, com a treliça, o telão e a banda do tamanho de um dedo
  objeto(q, 44, 50, 112, 54, (o) => { o.ret(0, 0, 112, 54, 1); o.ret(0, 0, 112, 4, 4); for (let i = 2; i < 110; i += 6) o.linha(i, 0, i + 3, 3, 2); o.ret(0, 0, 4, 54, 4); o.ret(108, 0, 4, 54, 4); o.ret(0, 46, 112, 8, 2); });
  const w = telao ? 62 : 44;
  objeto(q, 100 - (w >> 1), 56, w, telao ? 36 : 28, (o) => { o.ret(0, 0, w, 36, [30, 26, 16][(t >> 4) % 3]!); const m = w >> 1; const h = telao ? 36 : 28; o.elipse(m, h - 14, 9, 10, 10); o.ret(m - 9, h - 25, 18, 7, 0); o.ret(m - 5, h - 15, 3, 2, 0); o.ret(m + 3, h - 15, 3, 2, 0); o.ret(m - 3, h - 9, 7, 2 + ((t >> 1) % 2) * 2, 15); o.ret(m + 9, h - 10, 3, 9, 3); });
  for (const [x, k] of [[62, 16], [84, 19], [100, 31], [118, 27], [138, 23]] as const) { const p = (t + x) % 6 < 3 ? 1 : 0; q.ret(x, 90 - p, 4, 7, k); q.ret(x + 1, 87 - p, 3, 3, 9); q.linha(x - 2, 94 - p, x + 6, 90 - p, 12); }
  for (const [x, k, d] of [[56, 20, 0], [100, 31, 8], [144, 27, 16]] as const) { const a = Math.sin((t + d) / 9) * 30; for (let j = 0; j < 46; j++) q.trama(Math.round(x + (a * j) / 46 - 2 - j * 0.1), 54 - j, 4 + Math.round(j * 0.2), 1, k); }
}
/** Quem está na frente, de costas, com os braços para cima. */
const nuca = (q: Quadro, x: number, y: number, cor: number, cel: boolean): void => { q.elipse(x, y, 9, 9, 0); q.elipse(x, y, 8, 8, cor); q.ret(x - 11, y + 7, 23, 14, 0); q.ret(x - 10, y + 8, 21, 14, cor); q.linha(x + 8, y + 7, x + 12, y - 9, 0); q.linha(x + 9, y + 7, x + 13, y - 9, 0); if (cel) objeto(q, x + 9, y - 19, 8, 11, (o) => { o.ret(0, 0, 8, 11, 0); o.ret(1, 1, 6, 9, 30); o.ret(2, 4, 4, 4, 9); }); };
/** A capa de plástico de quem não viu a previsão. */
const capa = (q: Quadro, [x, y]: readonly [number, number]): void => { for (let i = 0; i < 24; i++) { const w = 7 + Math.round(Math.min(i, 9) * 0.9); q.px(x - w, y - 12 + i, 28); q.px(x + w, y - 12 + i, 28); } q.ret(x - 6, y - 13, 13, 2, 28); for (let j = 0; j < 20; j++) q.trama(x - 15, y + 12 + j, 31, 1, 28, 2); };
export const showNoEstadio = ato((c) => {
  const { q, t } = c; const u = (n: number): number => (((t >> 1) + n) % 4 < 2 ? 4 : 0); const temporal = diz(c, /chuva|ônibus lotado|telão/);
  estadioDoShow(q, t, diz(c, /telão/));
  for (let i = 0; i < 12; i++) { const x = 6 + i * 17; q.elipse(x, 114 - (u(i) >> 1), 5, 5, [1, 12, 13, 0][i % 4]!); q.ret(x - 6, 118 - (u(i) >> 1), 13, 9, [16, 26, 30, 21, 18][i % 5]!); q.linha(x + 5, 119 - (u(i) >> 1), x + 8, 107 - u(i), 9); }
  if (diz(c, /corria para o ônibus/)) {
    for (let i = 0; i < 3; i++) { const x = ((t * 3 + i * 70) % 260) - 30; em(c, `quem corre para o onibus ${i}/${20 + i * 9}/${i % 2 ? 'f' : 'm'}/`, x, B.frente, 'foco', 'Corre! É o último!', { y: 146, lado: 1, pernas: [[balanco(t, 1) * 34, -10], [-balanco(t, 1) * 34, -20]], vira: 3 }); }
    em(c, 'eu', 100, 'alto', 'choro', 'AGORA?! Agora ela toca?! EU FICO!', { y: 154 - u(1), vira: 0 }); fala(c, 100, 62, 'BIS!', 16);
  } else if (diz(c, /desconhecido/)) {
    const j = em(c, 'eu', 90, [[-14, 14], [60, 120]], 'susto', '(Não conheço. Já gosto.)', { y: 155, cala: true, vira: 2 }); em(c, 'desconhecido do show/38/m/regata', 112, 'abracae', 'choro', 'Essa… essa tocou no meu casamento…', { y: 155, tronco: -12 }); gota(q, j.cabeca[0] + 16, j.cabeca[1] - 2, t);
  } else if (diz(c, /tênis/)) {
    em(c, 'eu', 96, 'alto', 'riso', 'CADÊ MEU PÉ? Não importa! CANTA!', { y: 153 - u(1), vira: 0, pernas: [[-8, 0], [60, -70]] }); objeto(q, 134, 147, 15, 8, (o) => { o.ret(0, 3, 15, 5, 16); o.ret(0, 0, 7, 4, 16); o.ret(0, 7, 15, 1, 6); }); c.toca(130, 142, 24, 16, 'O tênis. Quarenta mil pessoas passaram por cima.');
  } else if (diz(c, /telão/)) em(c, 'eu', 100, 'rosto', 'choro', 'É igualzinho à televisão. Só que é DE VERDADE.', { y: 154, vira: 0, olha: 0 });
  else em(c, 'eu', 100, 'alto', 'riso', 'É A MINHA MÚSICA! Todas são a minha música!', { y: 154 - u(1), vira: 0 });
  if (temporal) quemSeMolha(c, u(1));
  for (const [x, k, cel] of [[14, 1, false], [46, 13, true], [156, 12, false], [188, 1, true]] as const) nuca(q, x, 148 - u(x), k, cel);
  if (temporal) chuva(q, t);
  fala(c, 46, 66, 'ÔÔÔÔÔ!', 16);
});
const quemSeMolha = (c: Palco, sobe: number): void => capa(c.q, [100, 118 - sobe]);

// ---- o comício: o caixote, o microfone que chia, trinta pessoas e dois cachorros
const PLATEIA = [[22, 138, 60, 'f'], [38, 142, 34, 'm'], [150, 139, 52, 'm'], [166, 143, 28, 'f'], [182, 138, 66, 'm'], [134, 143, 70, 'f']] as const;
const caixote = (q: Quadro, x: number): void => objeto(q, x - 20, 134, 40, 18, (o) => { o.ret(0, 0, 40, 18, 12); for (const y of [0, 6, 12]) o.ret(0, y, 40, 4, 10); o.ret(3, 0, 3, 18, 11); o.ret(34, 0, 3, 18, 11); });
function feiraDoBairro(c: Palco, rostos: 'serio' | 'riso' | 'choro', palmas: boolean): void {
  const { q, t } = c; calcadao(q, t);
  for (const [x, k] of [[4, 16], [146, 26]] as const) { for (const p of [x + 2, x + 46]) q.ret(p, 92, 2, 38, 12); objeto(q, x, 82, 50, 13, (o) => { for (let i = 0; i < 50; i += 10) { o.ret(i, 0, 5, 13, k); o.ret(i + 5, 0, 5, 13, 6); } }); objeto(q, x + 2, 116, 46, 14, (o) => { o.ret(0, 0, 46, 14, 11); for (let i = 0; i < 11; i++) o.elipse(3 + i * 4, 1, 2, 2, [16, 19, 22, 18][(i + x) % 4]!); }); }
  for (const [i, x] of [12, 30, 54, 72, 128, 142, 158, 176, 192].entries()) em(c, `gente de tras da feira ${i}/${24 + i * 6}/${i % 2 ? 'm' : 'f'}/`, x, palmas && (t + i) % 4 < 2 ? 'alto' : 'solto', rostos === 'choro' ? 'serio' : rostos, '', { y: 128, vira: x < 100 ? 3 : -3 });
  PLATEIA.forEach(([x, y, idade, s], i) => em(c, `gente da feira ${i}/${idade}/${s}/`, x, palmas ? ((t + i) % 4 < 2 ? 'frente' : 'alto') : i % 2 ? 'cruza' : 'solto', rostos === 'choro' && i !== 0 ? 'sorriso' : rostos, '', { y, vira: x < 100 ? 3 : -3 }));
}
const microfone = (q: Quadro, [x, y]: readonly [number, number]): void => { q.ret(x - 1, y - 2, 3, 9, 2); q.elipse(x, y - 4, 3, 3, 1); q.elipse(x, y - 4, 2, 2, 4); q.linha(x, y + 7, x - 12, 152, 1); };
const caixaDeSom = (q: Quadro, t: number): void => objeto(q, 60, 130, 17, 22, (o) => { o.ret(0, 0, 17, 22, 1); o.elipse(8, 6, 4, 4, 3); o.elipse(8, 15, 5, 5, 3); o.elipse(8, 15, 2 + ((t >> 1) % 2), 2, 5); });
const AO_MICROFONE = [[-50, 40], [30, 165]] as const;
export const primeiroComicio: Cenario = (q, e) => ato((c) => {
  const { t } = c; const depois = e.quando === 'depois';
  if (!depois) { feiraDoBairro(c, 'serio', false); caixaDeSom(q, t); caixote(q, 100); const j = em(c, 'eu', 100, AO_MICROFONE, t % 40 < 26 ? 'vergonha' : 'foco', 'Som. Som. Um, dois. Tem alguém me ouvindo?', { y: 134, vira: 0 }); microfone(q, j.maos[1]); caramelo(q, 58, 156, 'senta', t); caramelo(q, 118, 157, 'senta', t + 9, true); if (t % 24 < 14) fala(c, 70, 112, 'IIIIH!', 16); return; }
  if (e.escolha === 0) {
    if (t < 34) { feiraDoBairro(c, 'choro', false); caixaDeSom(q, t); caixote(q, 100); const j = em(c, 'eu', 100, AO_MICROFONE, 'choro', 'A minha mãe acordava às quatro. Às quatro. E eu reclamava do pão.', { y: 134, vira: 0 }); microfone(q, j.maos[1]); papel(q, 120, 154, 16, 7); papel(q, 84, 156, 14, 6); caramelo(q, 118, 157, 'pula', t, true); if (t % 12 < 7) fala(c, 148, 110, 'AU!', 12); c.toca(110, 148, 22, 12, 'O discurso. Parou no segundo parágrafo.'); return; }
    calcadao(q, t, 'tarde'); em(c, 'gente da feira 0/60/f/', 64, 'da', 'choro', 'Vem ver. Vem ver de novo. Aqui, ó, a parte da mãe.'); objeto(q, 86, 78, 34, 60, (o) => { o.ret(0, 0, 34, 60, 1); o.ret(2, 4, 30, 50, 27); o.elipse(17, 24, 7, 8, 7 + Math.min(7, e.eu.pele)); o.ret(10, 16, 14, 5, 12); o.ret(11, 32, 13, 15, 23); o.ret(14, 24, 2, 2, 0); o.ret(19, 24, 2, 2, 0); escrever(o, 5, 48, '12 MIL', 6); }); em(c, 'gente da feira 1/34/m/', 136, 'rosto', 'sorriso', 'Essa aí mora na minha rua!'); em(c, 'eu', 168, 'rosto', 'vergonha', 'Mãe, desliga isso.'); return;
  }
  if (e.escolha === 1) {
    if (t < 34) { feiraDoBairro(c, 'riso', true); caixaDeSom(q, t); caixote(q, 100); const j = em(c, 'eu', 100, [[-130, -140], [30, 165]], 'riso', 'Asfalto! Emprego! Praça! E cerveja mais BARATA!', { y: 134, vira: 0 }); microfone(q, j.maos[1]); cartaz(c, 100, 60, ['PROMETO TUDO'], 16, 20); return; }
    calcadao(q, t, 'tarde'); const k = Math.min(1, (t - 34) / 14); em(c, 'eu', 74, 'le', 'susto', 'Asfalto, emprego, praça, cerveja… quem escreveu “praia”?'); papel(q, 74, 124, 18, 14); objeto(q, 100, 62, 62, Math.round(26 + 62 * k), (o) => { o.ret(0, 0, 62, 90, 20); escrever(o, 6, 5, 'A CONTA', 16); ['ASFALTO', 'EMPREGO', 'PRAÇA', 'CERVEJA', 'PRAIA?', 'TOTAL: ?'].forEach((l, i) => escrever(o, 6, 18 + i * 11, l, i > 3 ? 16 : 1)); }); return;
  }
  if (t < 34) { calcadao(q, t); caixote(q, 46); objeto(q, 40, 128, 12, 6, (o) => { o.ret(0, 0, 12, 6, 2); }); senta(c, 'eu', 92, [[-30, 90], [30, 60 + (t % 4) * 6]], 'foco', 'Repete? “O ônibus não sobe.” Não sobe desde quando?', { alto: 14 }); papel(q, 92, 128, 18, 13, 20); em(c, 'gente da feira 0/60/f/', 130, 'dae', 'serio', 'Desde a chuva de março. De dois anos atrás.'); em(c, 'gente da feira 2/52/m/', 160, 'cruza', 'serio', 'Depois sou eu. O meu é o esgoto.'); caramelo(q, 62, 157, 'deita', t); return; }
  calcadao(q, t, 'tarde'); em(c, 'eu', 58, 'da', 'sorriso', 'Eu não falei nada. E aprendi tudo.'); objeto(q, 84, 60, 84, 84, (o) => { o.ret(0, 0, 84, 84, 26); o.ret(3, 2, 38, 80, 20); o.ret(43, 2, 38, 80, 20); ['ÔNIBUS', 'ESGOTO', 'POSTE', 'CRECHE'].forEach((l, i) => { escrever(o, 7, 8 + i * 18, l, 1); o.ret(7, 15 + i * 18, 28, 1, 26); o.ret(7, 19 + i * 18, 22, 1, 4); }); ['MURO', 'POSTO', 'QUADRA', 'POÇO'].forEach((l, i) => { escrever(o, 47, 8 + i * 18, l, 1); o.ret(47, 15 + i * 18, 28, 1, 26); o.ret(47, 19 + i * 18, 20, 1, 4); }); }); c.toca(84, 60, 84, 84, 'Um caderno inteiro. A letra piora do meio para a frente.');
})(q, e);

// ---- o trabalho do pai: cada profissão no lugar dela, e quem volta já ajuda
type Lugar = keyof typeof LUGARES;
interface Oficio { lugar: Lugar | 'rua' | 'onibus' | 'carga' | 'trono'; roupa: NonNullable<Parameters<typeof em>[6]>['roupa']; mostra: string; ajuda: string; coisa: (q: Quadro, x: number, y: number) => void }
const ferramenta = (q: Quadro, x: number, y: number): void => objeto(q, x - 7, y - 9, 15, 12, (o) => { o.ret(0, 3, 15, 9, 16); o.ret(4, 0, 7, 4, 15); });
const pilha = (cor: number) => (q: Quadro, x: number, y: number): void => { for (let i = 0; i < 3; i++) objeto(q, x - 9, y - 4 - i * 5, 18, 5, (o) => o.ret(0, 0, 18, 5, i % 2 ? cor : 6)); };
const saco = (cor: number) => (q: Quadro, x: number, y: number): void => objeto(q, x - 8, y - 14, 17, 17, (o) => { o.elipse(8, 9, 8, 7, cor); o.ret(5, 0, 7, 4, cor); o.ret(5, 3, 7, 1, 1); });
const mala = (q: Quadro, x: number, y: number): void => objeto(q, x - 9, y - 10, 19, 13, (o) => { o.ret(0, 3, 19, 10, 6); o.ret(6, 0, 7, 3, 3); o.ret(8, 5, 3, 6, 16); o.ret(6, 7, 7, 2, 16); });
const cesta = (q: Quadro, x: number, y: number): void => objeto(q, x - 10, y - 8, 21, 11, (o) => { o.ret(0, 3, 21, 8, 11); for (let i = 0; i < 5; i++) o.elipse(3 + i * 4, 3, 2, 2, [16, 22, 19][i % 3]!); });
const decretos = (q: Quadro, x: number, y: number): void => { for (let i = 0; i < (y === 150 ? 9 : 3); i++) objeto(q, x - 11 + (i % 2), y - 4 - i * 4, 22, 5, (o) => { o.ret(0, 0, 22, 5, 6); o.ret(0, 4, 22, 1, 5); o.ret(17, 1, 3, 3, 16); }); };
const OFICIOS: readonly (readonly [RegExp, Oficio])[] = [
  [/rei d|rainha|monarca/, { lugar: 'trono', roupa: 'terno', mostra: 'Assino, aceno e escuto. A cadeira é dura.', ajuda: 'Carimba reto. É lei, não é álbum.', coisa: decretos }],
  [/pedreiro|obra|eletricista|arquiteto|construtora|construção/, { lugar: 'obra', roupa: 'obra', mostra: 'Aquela parede ali, de pé? Fui eu.', ajuda: 'Segura firme. Firme. Mais firme que a parede.', coisa: ferramenta }],
  [/motorista de ônibus/, { lugar: 'onibus', roupa: 'social', mostra: 'São doze voltas por dia. Hoje você conta comigo.', ajuda: 'Ele leu a placa antes de mim! Ou foi ela?', coisa: () => {} }],
  [/motorista|caminhoneiro|entregador|chapa/, { lugar: 'carga', roupa: 'polo', mostra: 'Mora metade da minha vida nesse banco.', ajuda: 'Essa é leve. Leve para mim. Para você, é ginástica.', coisa: pilha(10) }],
  [/professor/, { lugar: 'escola', roupa: 'professor', mostra: 'Quarenta alunos. Eu sei o nome dos quarenta.', ajuda: 'Corrige com calma. Certo é caneta verde.', coisa: pilha(26) }],
  [/enferm|médic|cirurgião|dentista|farmac/, { lugar: 'hospital', roupa: 'jaleco', mostra: 'Aqui ninguém chega num dia bom.', ajuda: 'A gaze. Isso. Você leva jeito.', coisa: mala }],
  [/policial|cabo/, { lugar: 'quartel', roupa: 'policia', mostra: 'Aqui todo mundo levanta junto.', ajuda: 'Descansar. Você também pode descansar.', coisa: pilha(22) }],
  [/juiz|advoga/, { lugar: 'tribunal', roupa: 'terno', mostra: 'Aqui, quem fala alto perde.', ajuda: 'Carrega estes. São só três anos de briga.', coisa: pilha(16) }],
  [/bancári|gerente de banco|banqueiro|investidor|banco/, { lugar: 'banco', roupa: 'terno', mostra: 'É muito dinheiro. Nenhum é meu.', ajuda: 'Carimba aqui. Com força. É a melhor parte.', coisa: pilha(24) }],
  [/boia-fria|fazend|agro|pescador/, { lugar: 'roca', roupa: 'roca', mostra: 'Acordo antes do galo. Ele me odeia.', ajuda: 'Metade você colhe, metade você come.', coisa: cesta }],
  [/cozinh|padeir|confeit/, { lugar: 'cozinha', roupa: 'cozinha', mostra: 'Cem pratos por dia. Nenhum é para mim.', ajuda: 'Prova e diz a verdade. …Não precisa tanto.', coisa: cesta }],
  [/mecânic|oficina/, { lugar: 'oficina', roupa: 'mecanico', mostra: 'E aqui é onde eu passo o dia.', ajuda: 'A chave de boca. …Essa é de fenda. Quase!', coisa: ferramenta }],
  [/vendedor de loja|gerente de loja|repositor|mercad|varejo|loja/, { lugar: 'loja', roupa: 'polo', mostra: 'O cliente tem sempre razão. Eu tenho um banquinho.', ajuda: 'Etiqueta para a frente. Você é melhor que o Nélson.', coisa: pilha(18) }],
  [/ambulante|feira|catador|flanelinha|vigia|carteiro|barraca|pipoca|porteiro|ajudante/, { lugar: 'rua', roupa: 'regata', mostra: 'O meu escritório é este. Tem vista.', ajuda: 'Deixa que eu levo o pesado. Você leva a conversa.', coisa: saco(19) }],
];
const DE_MESA: Oficio = { lugar: 'escritorio', roupa: 'social', mostra: 'Eu sento ali e resolvo problema dos outros.', ajuda: 'Grampeia estes. Todos. Devagar, que é hora extra.', coisa: pilha(27) };
export const trabalhoDoPai = ato((c) => {
  const { q, e, t } = c; const o = OFICIOS.find(([r]) => diz(c, r))?.[1] ?? DE_MESA;
  if (o.lugar === 'onibus') dentroDoOnibus(q, t); else if (o.lugar === 'rua') calcadao(q, t); else if (o.lugar === 'carga') { calcadao(q, t); const caminhao = diz(c, /caminh/); objeto(q, 100, 82, 78, 58, (k) => { if (caminhao) { k.ret(0, 0, 52, 46, 18); k.ret(0, 0, 52, 4, 16); k.ret(4, 20, 44, 2, 16); } else { k.ret(0, 22, 52, 24, 4); k.ret(8, 10, 44, 14, 4); k.ret(12, 13, 17, 11, 28); k.ret(32, 13, 17, 11, 28); } k.ret(53, caminhao ? 12 : 22, 24, caminhao ? 34 : 24, caminhao ? 16 : 4); if (caminhao) k.ret(61, 17, 13, 12, 28); k.ret(73, 36, 4, 4, 20); for (const x of [13, 62]) { k.elipse(x, 48, 8, 8, 0); k.elipse(x, 48, 4, 4, 4); } }); } else if (o.lugar === 'trono') {
    // a sala do trono em dia de audiência: a pilha de decretos e a fila que dá a volta
    casa(c, 0); trono(q, 138, 150); objeto(q, 24, 62, 46, 20, (k) => { k.ret(0, 0, 46, 20, 11); k.ret(2, 2, 42, 16, 0); escrever(k, 5, 4, 'AUDIÊNCIA', 19); escrever(k, 7, 11, 'SENHA 41', 16); });
    for (const [n, x] of [['suplicante um/58/m/regata', 20], ['suplicante dois/33/f/florido', 46]] as const) { const j = em(c, n, x, 'da', n[11] === 'u' ? 'sono' : 'serio', n[11] === 'u' ? 'É sobre o buraco da minha rua. De novo.' : 'Cheguei às cinco. Da manhã de ontem.', { vira: 2 }); papel(q, j.maos[1][0] - 3, j.maos[1][1] - 8, 9, 11); }
  } else LUGARES[o.lugar](q, e.ctx as Ctx);
  const ajuda = e.eu.idade >= 10; const roupa = o.roupa!;
  if (!ajuda) { em(c, 'pai', 130, [[-84, -94], [14, -14]], 'sorriso', o.mostra, { roupa, cala: t % 8 >= 5 }); em(c, 'eu', 88, [[-20, 20], [110, 130]], 'susto', '(Então é por isso que ele chega com essa cara.)', { vira: 2, olha: -1, cala: true }); o.coisa(q, 164, 150); return; }
  const j = em(c, 'eu', 92, [[-50, 90], [50, -90]], t % 30 < 20 ? 'foco' : 'riso', 'Deixa que eu levo! Eu consigo!', { roupa, vira: 1, tronco: -5 }); o.coisa(q, (j.maos[0][0] + j.maos[1][0]) >> 1, ((j.maos[0][1] + j.maos[1][1]) >> 1) + 1);
  em(c, 'pai', 138, 'cintura', 'riso', o.ajuda, { roupa, cala: t % 10 >= 6 }); if (o.lugar !== 'trono') em(c, 'colega do pai/38/f/', 40, 'da', 'sorriso', 'É a cara do pai!', { roupa });
});

// ---- o doce na escola: aos doze a banca no pátio, depois a porta da sala, depois o portão
const doce = (c: Palco, q: Quadro, x: number, y: number, i: number): void => { if (diz(c, /geladinho/)) { q.ret(x - 2, y - 11, 4, 12, 0); q.ret(x - 1, y - 9, 2, 9, [31, 20, 24, 30, 18][i % 5]!); q.ret(x - 1, y - 11, 2, 2, 6); } else if (diz(c, /trufa/)) { q.ret(x - 2, y - 4, 5, 5, [16, 19, 30][i % 3]!); q.ret(x - 2, y - 2, 5, 1, 6); } else { q.elipse(x, y - 1 - (i % 2), 3, 2, i % 3 ? 12 : 11); q.px(x, y - 3 - (i % 2), i % 2 ? 19 : 31); } };
export const doceNaPorta = ato((c) => {
  const { q, t } = c; corredorDaEscola(c);
  em(c, 'quem compra escondido//f/', 132, 'dae', 'riso', 'Dois. Rápido, que ele virou de costas.', { farda: true, y: 148 }); objeto(q, 118, 66, 4, 86, (o) => o.ret(0, 0, 4, 86, 12));
  em(c, 'professor de costas/51/m/professor', 164, 'aponta', 'serio', 'E o sujeito, oculto, praticou a ação.', { y: 146, vira: 3 });
  const j = em(c, 'eu', 76, [[-50, 100], [50, -100]], t % 30 < 20 ? 'sorriso' : 'susto', 'Trufa, trufa, trufa. Baixinho.'.replace(/trufa/gi, (m) => { const d = diz(c, /geladinho/) ? 'geladinho' : diz(c, /trufa/) ? 'trufa' : 'brigadeiro'; return m[0] === 'T' ? d[0]!.toUpperCase() + d.slice(1) : d; }), { farda: true, vira: 2 });
  const y = (j.maos[0][1] + j.maos[1][1]) >> 1; objeto(q, 58, y, 38, 9, (o) => { o.ret(0, 0, 38, 9, 10); o.ret(0, 0, 38, 2, 9); }); for (let i = 0; i < 5; i++) doce(c, q, 63 + i * 7, y, i);
  fala(c, 96, 60, 'PSIU!', 26);
});
const corredorDaEscola = (c: Palco): void => { const { q } = c; q.ret(0, 0, 200, 104, 20); q.ret(0, 84, 200, 20, 23); q.ret(0, 83, 200, 1, 21); chao(q, 104, 'ladrilho', 6, 5); objeto(q, 118, 58, 62, 92, (o) => { o.ret(0, 0, 62, 92, 12); o.ret(4, 4, 54, 88, 21); o.ret(4, 4, 54, 24, 21); escrever(o, 12, 12, 'GRAMÁTICA', 6); o.ret(4, 62, 54, 30, 5); }); for (const x of [14, 40, 66]) objeto(q, x, 62, 22, 84, (o) => { o.ret(0, 0, 22, 84, 26); o.ret(1, 1, 20, 40, 27); o.ret(1, 43, 20, 40, 27); o.ret(16, 18, 2, 5, 19); o.ret(16, 60, 2, 5, 19); for (let k = 0; k < 3; k++) o.ret(5, 5 + k * 3, 9, 1, 26); }); };
export const doceNoPortao = ato((c) => {
  const { q, e } = c; patio(q, e); q.ret(0, 118, q.w, 42, 5); q.ret(0, 118, q.w, 1, 3); q.ret(0, 154, q.w, 6, 3);
  for (const [x, l] of [[0, 62], [166, 34]] as const) { q.ret(x, 96, l, 23, 9); q.ret(x, 94, l, 3, 11); for (let i = 4; i < l; i += 7) q.ret(x + i, 74, 2, 20, 26); q.ret(x, 78, l, 2, 26); }
  for (const x of [60, 160]) objeto(q, x, 62, 8, 58, (o) => { o.ret(0, 0, 8, 58, 16); o.ret(0, 0, 8, 4, 19); }); objeto(q, 72, 50, 84, 17, (o) => { o.ret(0, 0, 84, 17, 26); o.ret(2, 2, 80, 13, 27); escrever(o, 27, 6, 'ESCOLA', 6); }); q.ret(66, 64, 96, 2, 0);
  const j = em(c, 'eu', 74, 'da', 'riso', 'Hoje é três. Inflação. Estuda que você entende.', { farda: true }); doce(c, q, j.maos[1][0] + 3, j.maos[1][1], 1);
  objeto(q, 30, 130, 32, 22, (o) => { o.ret(0, 0, 32, 22, 6); o.ret(0, 0, 32, 6, 28); o.ret(0, 7, 32, 1, 5); escrever(o, 6, 11, 'R$ 3', 16); }); for (let i = 0; i < 4; i++) doce(c, q, 36 + i * 6, 130, i);
  em(c, 'colega sem troco//m/', 112, 'dae', 'vergonha', 'Tem troco para vale-transporte?', { farda: true }); em(c, 'mae no portao/41/f/florido', 142, 'cruza', 'serio', 'Me dá quatro. E não conta que almocei isso.');
});
export const aVendaDeDoces = (patio: Cenario): Cenario => (q, e) => (e.eu.idade < 14 ? patio : e.eu.idade < 16 ? doceNaPorta : doceNoPortao)(q, e);

/** O curso: a lista na tela, com a família em volta, e o primeiro dia de cada caminho. */
import { balcaoNegocio } from './atos.ts';
import { casinha, ceu } from '../fora.ts';
import { escrever } from '../letras.ts';
import { chao, objeto, parede } from '../moveis.ts';
import type { NomeRoupa } from '../roupas.ts';
import { LUGARES, type NomeLugar } from '../lugares.ts';
import type { Quadro } from '../quadro.ts';
import { RODAPE } from '../base.ts';
import { balao, naCadeira, quarto, salaDeAula } from './lugares.ts';
import { chuva } from './portao.ts';
import { adulto, alguem, balanco, entre, gente, gota, sala, toque, vai, type Cenario, type Encenada, type Toque } from './pecas.ts';

type Curso = 'medicina' | 'engenharia' | 'computacao' | 'direito' | 'saude' | 'licenciatura' | 'comunicacao' | 'distancia';
const mesinha = (q: Quadro, x: number, y: number, w: number): void => objeto(q, x, y, w, 24, (o) => { o.ret(0, 0, w, 4, 11); o.ret(0, 3, w, 2, 12); o.ret(4, 5, 4, 19, 12); o.ret(w - 8, 5, 4, 19, 12); });
const caneca = (q: Quadro, x: number, y: number, t: number): void => { objeto(q, x, y, 10, 9, (o) => { o.ret(0, 0, 8, 9, 16); o.ret(8, 2, 2, 5, 16); }); for (const i of [2, 5]) q.px(x + i, y - 2 - ((t + i * 3) % 9), 6); };
const SIMBOLO: Record<Curso, (o: Quadro, x: number, y: number) => void> = {
  medicina: (o, x, y) => { o.ret(x + 3, y, 4, 10, 16); o.ret(x, y + 3, 10, 4, 16); },
  saude: (o, x, y) => { o.ret(x + 3, y, 4, 10, 16); o.ret(x, y + 3, 10, 4, 16); },
  engenharia: (o, x, y) => { o.ret(x, y + 7, 10, 3, 26); o.ret(x + 1, y + 3, 2, 5, 26); o.ret(x + 7, y + 3, 2, 5, 26); o.ret(x + 1, y + 2, 8, 2, 27); },
  computacao: (o, x, y) => { o.ret(x, y, 10, 7, 1); o.ret(x + 1, y + 1, 8, 5, 23); o.ret(x + 3, y + 8, 4, 2, 3); },
  direito: (o, x, y) => { o.ret(x + 4, y, 2, 10, 12); o.ret(x, y + 2, 10, 1, 12); o.ret(x, y + 5, 4, 2, 18); o.ret(x + 6, y + 5, 4, 2, 18); },
  licenciatura: (o, x, y) => { o.ret(x, y, 10, 8, 21); o.ret(x + 2, y + 2, 5, 1, 6); o.ret(x + 2, y + 4, 3, 1, 6); },
  comunicacao: (o, x, y) => { o.ret(x, y + 2, 7, 6, 30); o.ret(x + 7, y + 3, 3, 4, 31); o.ret(x + 2, y + 4, 2, 2, 6); },
  distancia: (o, x, y) => { o.ret(x + 2, y, 6, 10, 1); o.ret(x + 3, y + 1, 4, 7, 27); },
};
const tela = (q: Quadro, x: number, y: number, quais: readonly Curso[], qual: number): void => objeto(q, x, y, 74, 42, (o) => { o.ret(0, 0, 74, 42, 1); o.ret(3, 3, 68, 34, 6); quais.forEach((k, i) => { const cx = 6 + (i % 2) * 33; const cy = 5 + (i >> 1) * 16; if (i === qual) { o.ret(cx - 2, cy - 2, 32, 15, 20); } SIMBOLO[k](o, cx, cy); for (let j = 0; j < 3; j++) o.ret(cx + 13, cy + 1 + j * 4, 14 - j * 3, 2, i === qual ? 12 : 5); }); });

const estuda: Record<Curso, (q: Quadro, e: Encenada) => Toque[]> = {
  medicina: (q, e) => { const { t } = e; parede(q, RODAPE, 'azulejo', 6, 28); chao(q, RODAPE, 'ladrilho', 5, 4); const eu = { ...e.eu, roupa: 'jaleco' as const, tinta: [6, 5] as const }; const g = balanco(t, 3);
    objeto(q, 120, 58, 46, 84, (o) => { o.ret(0, 0, 46, 84, 21); o.ret(2, 2, 42, 80, 1); o.ret(2, 2, 42, 3, 22); });
    objeto(q, 128, 62, 30, 84, (o) => { o.ret(14, 0, 2, 84, 3); o.ret(6, 82, 18, 2, 3); }); q.elipse(143, 70, 8, 8, 0); q.elipse(143, 70, 7, 7, 6); q.ret(139, 69, 3, 3, 1); q.ret(145, 69, 3, 3, 1); q.ret(140, 75, 7, 4 + (t % 12 < 4 ? 2 : 0), 6); for (let i = 0; i < 4; i++) q.px(140 + i * 2, 76, 1); q.ret(142, 80, 3, 26, 6); for (let i = 0; i < 5; i++) { q.ret(134 + (i > 3 ? 2 : 0), 84 + i * 4, 19 - (i > 3 ? 4 : 0), 2, 6); q.px(134, 86 + i * 4, 6); } q.ret(137, 105, 13, 5, 6); for (const [a, b] of [[133, 1], [151, -1]] as const) { q.ret(a, 84, 2, 16, 6); q.ret(a - b * 1 + (b < 0 ? g : 0), 100, 2, 14, 6); } q.ret(138, 110, 3, 30, 6); q.ret(146, 110, 3, 30, 6);
    const j = gente(q, eu, { lado: 1, bracos: [[30, 70], [70, 88 + g * 8]], rosto: { vira: 3, olha: 0, expr: 'foco', fala: t % 7 < 3 } }, 82, 150); objeto(q, j.maos[0][0] - 2, j.maos[0][1] - 9, 15, 18, (o) => { o.ret(0, 0, 15, 18, 16); o.ret(13, 1, 2, 16, 6); }); caneca(q, 44, 128, t); mesinha(q, 30, 136, 32); return [toque('eu', 82, 150, j, 'Fêmur, tíbia, patela… e esse?'), { x: 128, y: 60, w: 32, h: 84, fala: 'O nome dele é Osmar.' }]; },
  engenharia: (q, e) => { const { t } = e; salaDeAula(q, e, ['dx = ?', 'F = m.a']); const j = naCadeira(q, e.eu, 96, 146, { bracos: [[-90, -150], [70, 100]], rosto: { vira: 1, olha: 1, expr: 'susto' } }); mesinha(q, 66, 128, 62); objeto(q, j.maos[1][0] - 6, j.maos[1][1] - 16, 18, 22, (o) => { o.ret(0, 0, 18, 22, 6); escrever(o, 2, 3, '2', 16); o.ret(8, 7, 1, 3, 16); escrever(o, 11, 3, '0', 16); for (let i = 0; i < 3; i++) o.ret(2, 12 + i * 3, 13, 1, 4); }); gota(q, j.cabeca[0] - 12, j.cabeca[1] - 6, t); return [toque('eu', 96, 146, j, 'Dois? DOIS? Foi a maior nota?!')]; },
  computacao: (q, e) => { const { t } = e; quarto(q, e, true); const j = naCadeira(q, e.eu, 82, 146, { lado: 1, bracos: [[50 + balanco(t, 1) * 5, 88], [60 - balanco(t, 1) * 5, 92]], rosto: { vira: 3, olha: 0, expr: 'foco', pisca: t % 30 < 3 } }); mesinha(q, 96, 126, 66); objeto(q, 120, 96, 36, 30, (o) => { o.ret(0, 0, 36, 24, 2); o.ret(2, 2, 32, 20, 1); for (let i = 0; i < 5; i++) o.ret(4 + (i % 3) * 3, 4 + i * 3, 4 + ((i * 7 + (t >> 2)) % 16), 2, [23, 27, 19, 31, 23][i]!); o.ret(14, 24, 8, 4, 3); o.ret(9, 28, 18, 2, 3); }); caneca(q, 106, 117, t); balao(q, 92, 66, '2:00', 27, 1); return [toque('eu', 82, 146, j, 'Faltava uma vírgula. UMA.'), { x: 120, y: 96, w: 36, h: 30, fala: 'Erro na linha 312. Só tem 90 linhas.' }]; },
  direito: (q, e) => { const { t } = e; sala(q, e, 0); const eu = { ...e.eu, roupa: 'terno' as const, tinta: undefined }; const par = adulto(e); const j = gente(q, eu, { lado: 1, bracos: [[-30, 20], [70, 120 + balanco(t, 3) * 8]], rosto: { vira: 2, olha: 0, expr: 'serio', fala: t % 6 < 3 } }, 78, 150); gota(q, j.cabeca[0] - 12, j.cabeca[1] - 6, t); const jp = naCadeira(q, par.ap, 136, 148, { bracos: [[-60, -140], [40, 60]], rosto: { vira: -2, olha: 0, expr: 'susto' } }); for (let i = 0; i < 4; i++) objeto(q, 30 + (i % 2) * 2, 142 - i * 8, 26, 8, (o) => { o.ret(0, 0, 26, 8, [15, 21, 25, 12][i]!); o.ret(3, 2, 14, 2, 19); o.ret(24, 1, 2, 6, 6); }); return [toque('eu', 78, 150, j, 'Depende. Tudo depende.'), toque(par.papel, 136, 148, jp, 'E a multa do condomínio, prescreve?')]; },
  saude: (q, e) => { const { t } = e; parede(q, RODAPE, 'lisa', 28, 6); q.ret(0, 92, q.w, 3, 29); chao(q, RODAPE, 'ladrilho', 6, 5); const eu = { ...e.eu, roupa: 'jaleco' as const, tinta: [29, 21] as const }; const pac = { ...alguem('paciente do estagio', 71, false, 'linho'), tinta: [6, 5] as const }; objeto(q, 96, 120, 78, 30, (o) => { o.ret(0, 4, 78, 9, 6); o.ret(20, 2, 58, 12, 28); o.ret(0, 0, 4, 28, 4); o.ret(74, 0, 4, 28, 4); }); const jp = gente(q, pac, { quadril: 30, pernas: [[90, 90], [90, 90]], bracos: [[-20, -60], [78, 84]], rosto: { vira: -2, olha: 0, expr: 'sorriso' } }, 116, 156, false, 0); q.ret(108, 124, 64, 10, 28); q.ret(108, 124, 64, 2, 6); const j = gente(q, eu, { lado: 1, bracos: [[40, 80], [66, 84]], rosto: { vira: 3, olha: 0, expr: t % 40 < 10 ? 'vergonha' : 'foco' } }, 72, 150); q.ret(150, 62, 2, 62, 4); objeto(q, 145, 62, 12, 17, (o) => { o.ret(0, 0, 12, 17, 28); o.ret(1, 6, 10, 10, 27); }); q.px(151, 82 + (t % 8) * 2, 27); return [toque('eu', 72, 150, j, 'Respira. Não desmaia. Respira.'), toque('', 116, 156, jp, 'É a sua primeira vez? A minha também.')]; },
  licenciatura: (q, e) => { const { t } = e; parede(q, RODAPE, 'lisa', 20, 19); chao(q, RODAPE, 'tabua', 11, 12); objeto(q, 24, 58, 104, 42, (o) => { o.ret(0, 0, 104, 42, 11); o.ret(2, 2, 100, 38, 21); escrever(o, 8, 8, '1/2 + 1/4', 6); const k = Math.floor(entre(t, 0, 20) * 3); if (k > 0) escrever(o, 62, 8, '= 3/4', 19); o.elipse(24, 28, 8, 8, 6); o.ret(24, 20, 9, 9, 21); }); const j = gente(q, { ...e.eu, roupa: 'social', tinta: undefined }, { lado: -1, bracos: [[-110, -130 - balanco(t, 2) * 8], [30, 70]], rosto: { vira: -1, olha: 1, expr: 'riso', fala: t % 6 < 3 } }, 138, 146); ['bia', 'leo', 'nina'].forEach((n, i) => { const x = 36 + i * 36; const ergue = i === (t >> 4) % 3; const a = gente(q, alguem(`aluno ${n}`, 9, i !== 1, 'listrada'), { bracos: ergue ? [[-20, 10], [150, 170]] : [[-20, 20], [20, 20]], rosto: { vira: 2, olha: 1, expr: ergue ? 'riso' : 'sorriso' } }, x, 170, false, 0); void a; }); return [toque('eu', 138, 146, j, 'Metade da pizza, mais um quarto. Quem comeu?'), { x: 20, y: 122, w: 100, h: 36, fala: 'Eu sei! Eu! Eu! EU!' }]; },
  comunicacao: (q, e) => { const { t } = e; ceu(q, 96, t, false, 'tarde'); for (let i = 0; i < 5; i++) casinha(q, i * 42 - 6, 104, 38, [30, 17, 28, 9, 24][i]!, [25, 16, 27, 10, 23][i]!, 16, false, 26); q.ret(0, 104, q.w, 56, 4); q.ret(0, 104, q.w, 2, 5); const ator = alguem('colega que atua', 20, true, 'gala'); const ja = gente(q, ator, { lado: -1, bracos: [[-130, -150 + balanco(t, 2) * 10], [110, 140]], rosto: { vira: -2, olha: 0, expr: 'choro' } }, 146, 148); const j = gente(q, e.eu, { lado: 1, bracos: [[60, 110], [70, 120]], rosto: { vira: 3, expr: 'riso' } }, 62, 150); objeto(q, j.maos[1][0] - 8, j.maos[1][1] - 11, 24, 15, (o) => { o.ret(0, 2, 17, 12, 2); o.ret(17, 4, 6, 8, 1); o.ret(3, 5, 7, 5, 28); if (t % 8 < 4) o.ret(13, 3, 2, 2, 16); }); balao(q, 100, 62, 'AÇÃO!', 16, 1); return [toque('eu', 62, 150, j, 'Corta! De novo, com mais chuva.'), toque('', 146, 148, ja, 'NÃO ME DEIXES, RODRIGO!')]; },
  distancia: (q, e) => { const { t } = e; const b = t % 6 < 3 ? 0 : 1; q.ret(0, 0, q.w, 160, 28); const d = (t * 3) % 60; for (let i = -1; i < 5; i++) casinha(q, i * 60 - d, 104, 46, [18, 31, 23, 20, 30][(i + 5 + Math.floor((t * 3) / 60)) % 5]!, 12, 16, false, 30); q.ret(0, 40, q.w, 18, 20); for (const x of [0, 66, 132, 198]) q.ret(x - 3, 40, 8, 78, 20); q.ret(0, 106 + b, q.w, 12, 27); q.ret(0, 118, q.w, 42, 4); q.ret(0, 62 + b, q.w, 3, 19); objeto(q, 66, 108 + b, 62, 40, (o) => { o.ret(0, 0, 62, 24, 26); o.ret(0, 22, 62, 10, 25); o.ret(6, 32, 4, 8, 3); o.ret(52, 32, 4, 8, 3); }); const j = naCadeira(q, e.eu, 84, 148 + b, { bracos: [[40, 110], [52, 130]], rosto: { vira: 2, olha: -1, expr: 'foco' } }, 18); objeto(q, j.maos[1][0] - 4, j.maos[1][1] - 12, 10, 16, (o) => { o.ret(0, 0, 10, 16, 1); o.ret(1, 1, 8, 13, 6); o.elipse(5, 5, 2, 2, 9); o.ret(2, 9, 6, 4, 26); }); const v = gente(q, alguem('vizinho de onibus', 55, false, 'social'), { lado: -1, tronco: -6, bracos: [[-150, 176], [10, 20]], rosto: { vira: -2, olha: -1, pisca: t % 40 < 26, expr: 'sono' } }, 150, 152 + b); balao(q, 112, 72, 'AULA 7', 26, 1); return [toque('eu', 84, 148, j, 'Ativo é o que entra. Passivo é… passa do ponto!'), toque('', 150, 152, v, 'Ahn? Juros compostos?')]; },
};

export const curso = (quais: readonly [Curso, Curso, Curso, Curso]): Cenario => (q, e) => {
  if (e.quando === 'depois') return estuda[quais[e.escolha] ?? quais[0]](q, e);
  const { t } = e; sala(q, e, 0); const qual = (t >> 3) % 4; const par = adulto(e); const vo = e.quem('avo') ?? e.quem('irmao') ?? alguem('vizinha curiosa', 60, true, 'florido');
  tela(q, 63, 74, quais, qual); q.ret(94, 116, 12, 4, 3);
  const jp = gente(q, par.ap, { lado: 1, bracos: [[-20, 30], [88, 92 - balanco(t, 2) * 6]], rosto: { vira: 2, olha: 1, expr: 'sorriso', fala: t % 7 < 3 } }, 44, 146); const jv = gente(q, vo, { lado: -1, bracos: [[-92, -96 + balanco(t, 3) * 6], [20, 40]], rosto: { vira: -2, olha: 1, expr: 'serio', fala: t % 9 < 4 } }, 158, 146);
  mesinha(q, 62, 124, 78); const j = naCadeira(q, e.eu, 100, 158, { bracos: [[-50, -140], [40, 130]], rosto: { vira: qual % 2 ? 1 : -1, olha: 1, expr: 'vergonha' } }, 18); gota(q, j.cabeca[0] + 13, j.cabeca[1] - 6, t);
  return [toque(par.papel, 44, 146, jp, 'Esse! Esse aí tem concurso.'), toque('avo', 158, 146, jv, 'E o que dá casa própria, qual é?'), toque('eu', 100, 158, j, '(Uma linha. A vida inteira numa linha.)')];
};

/** O primeiro emprego: a cama, o celular com a vaga, e o primeiro dia de cada jeito de trabalhar. */
type Vaga = readonly [pista: RegExp, lugar: NomeLugar | 'rua' | 'casa', roupa: NomeRoupa, mao: string, colega: NomeRoupa, eu: string, dele: string];
/** A primeira vaga, no lugar dela: o texto diz qual chamou, e a cena já é o serviço. */
const VAGAS: readonly Vaga[] = [
  [/telemarketing/, 'escritorio', 'social', 'fone', 'social', 'Senhor, só um minutinho. Senhor? Senhor?', 'Sorri, que o cliente escuta o sorriso.'],
  [/sapatos/, 'loja', 'polo', 'sapato', 'social', 'Trinta e sete? Eu tinha certeza.', 'Tem o outro pé lá no fundo. Eu acho.'],
  [/por quilo/, 'cozinha', 'social', 'bandeja', 'cozinha', 'Mesa nove! Não, seis! NOVE!', 'Ô novato, a nove já foi embora.'],
  [/cebola/, 'cozinha', 'cozinha', 'faca', 'cozinha', 'É a cebola. Juro que é a cebola.', 'Falta só esse saco. E aquele.'],
  [/fábrica/, 'fabrica', 'mecanico', 'chave', 'mecanico', 'Bom dia, Judite. Judite é a máquina.', 'Ei, você! Como é que é o seu nome mesmo?'],
  [/portaria/, 'escritorio', 'terno', 'radio', 'social', 'Boa noite. Vai em qual andar?', 'Esse terno não era do Osvaldo?'],
  [/salão/, 'loja', 'polo', 'vassoura', 'florido', 'E ele disse isso? No casamento?', 'Menina, e não é tudo. Varre ali.'],
  [/obra/, 'obra', 'obra', 'tijolo', 'obra', 'Esse muro vai durar mais do que eu.', 'O prumo! Olha o prumo!'],
  [/casa de família/, 'cozinha', 'polo', 'vassoura', 'social', '(A chave do escritório fica no pote de arroz.)', 'Você viu a minha chave?'],
  [/mercado/, 'loja', 'polo', 'pacote', 'camiseta', 'Bom dia! Bom dia. Bom… dia.', 'Tem cupom, tem troco e tem pressa.'],
  [/limpeza urbana/, 'rua', 'obra', 'vassoura', 'obra', 'São cinco da manhã e já tem confete.', 'Amanhã está igual. É por isso que tem amanhã.'],
  [/noventa anos/, 'casa', 'jaleco', 'xicara', 'camiseta', 'Seu chá. Devagar, que está quente.', 'Senta você, que está com cara de cansaço.'],
];
const COISAS: Record<string, (q: Quadro, x: number, y: number) => void> = {
  sapato: (q, x, y) => objeto(q, x - 3, y - 7, 16, 9, (o) => { o.ret(0, 0, 7, 9, 16); o.ret(6, 4, 9, 5, 16); o.ret(0, 7, 15, 2, 1); }),
  bandeja: (q, x, y) => { objeto(q, x - 10, y - 3, 24, 3, (o) => o.ret(0, 0, 24, 3, 4)); objeto(q, x - 7, y - 12, 7, 9, (o) => { o.ret(0, 0, 7, 9, 28); o.ret(1, 3, 5, 5, 18); }); q.elipse(x + 7, y - 6, 5, 2, 6); q.ret(x + 4, y - 9, 7, 2, 19); },
  faca: (q, x, y) => objeto(q, x - 1, y - 11, 4, 14, (o) => { o.ret(0, 0, 4, 9, 5); o.ret(1, 9, 3, 5, 1); }),
  chave: (q, x, y) => objeto(q, x - 2, y - 15, 7, 17, (o) => { o.ret(0, 0, 2, 5, 4); o.ret(5, 0, 2, 5, 4); o.ret(0, 4, 7, 3, 4); o.ret(2, 6, 3, 11, 3); }),
  radio: (q, x, y) => { objeto(q, x - 2, y - 9, 7, 11, (o) => { o.ret(0, 0, 7, 11, 1); o.ret(1, 2, 5, 3, 24); o.ret(1, 7, 5, 1, 4); }); q.ret(x + 2, y - 16, 1, 7, 0); },
  vassoura: (q, x, y) => { q.linha(x - 3, y - 24, x + 6, 149, 11); q.linha(x - 2, y - 24, x + 7, 149, 12); objeto(q, x - 1, 147, 17, 8, (o) => { o.ret(0, 0, 17, 3, 16); for (let i = 0; i < 17; i += 2) o.ret(i, 3, 1, 5, 19); }); },
  tijolo: (q, x, y) => objeto(q, x - 5, y - 9, 16, 9, (o) => { o.ret(0, 0, 16, 9, 16); o.ret(3, 3, 3, 3, 15); o.ret(9, 3, 3, 3, 15); }),
  pacote: (q, x, y) => objeto(q, x - 4, y - 14, 13, 16, (o) => { o.ret(0, 0, 13, 16, 20); o.ret(2, 4, 9, 5, 16); }),
  xicara: (q, x, y) => objeto(q, x - 2, y - 7, 11, 8, (o) => { o.ret(0, 0, 8, 8, 6); o.ret(8, 2, 3, 3, 6); o.ret(1, 1, 6, 2, 12); }),
};
function noServico(q: Quadro, e: Encenada, [, lugar, roupa, mao, dele, falaMinha, falaDele]: Vaga): Toque[] {
  const { t } = e;
  if (lugar === 'rua') { ceu(q, 108, t, false, 'quente'); for (let i = 0; i < 5; i++) casinha(q, i * 42 - 4, 110, 38, [31, 28, 20, 24, 17][i]!, 12, 16, false, 30); q.ret(0, 110, q.w, 50, 4); q.ret(0, 110, q.w, 4, 5); for (let i = 0; i < 12; i++) q.ret(112 + ((i * 29) % 70), 146 + ((i * 7) % 12), 3, 2, [16, 19, 24, 31][i % 4]!); }
  else if (lugar === 'casa') {
    sala(q, e, 0);
    // a poltrona de quem tem noventa anos, com a manta no braço
    objeto(q, 116, 98, 48, 52, (o) => { o.ret(6, 0, 36, 38, 22); o.ret(10, 4, 28, 30, 21); o.ret(0, 20, 9, 27, 22); o.ret(39, 20, 9, 27, 22); o.ret(6, 34, 36, 13, 21); o.ret(3, 47, 5, 5, 12); o.ret(40, 47, 5, 5, 12); o.ret(39, 20, 9, 12, 18); o.ret(39, 24, 9, 2, 16); });
  } else if (mao === 'vassoura' && lugar === 'loja') {
    // o salão: o espelho, os potes, a cadeira que gira e o cabelo no chão
    parede(q, RODAPE, 'lisa', 31, 17); chao(q, RODAPE, 'ladrilho', 6, 5);
    for (const x of [26, 96]) { objeto(q, x, 56, 46, 36, (o) => { o.ret(0, 0, 46, 36, 19); o.ret(3, 3, 40, 30, 27); o.ret(8, 6, 3, 18, 6); o.ret(13, 6, 2, 12, 6); }); objeto(q, x - 2, 102, 50, 6, (o) => o.ret(0, 0, 50, 6, 11)); [16, 24, 30].forEach((cor, i) => objeto(q, x + 4 + i * 9, 94, 6, 8, (o) => o.ret(0, 0, 6, 8, cor))); }
    objeto(q, 104, 106, 26, 40, (o) => { o.ret(2, 0, 22, 20, 1); o.ret(4, 2, 18, 16, 2); o.ret(0, 19, 26, 7, 1); o.ret(11, 26, 4, 10, 4); o.ret(5, 36, 16, 4, 4); });
    for (const [x, y] of [[40, 152], [47, 155], [56, 151], [100, 154], [106, 152]] as const) { q.ret(x, y, 4, 1, 13); q.px(x + 4, y - 1, 13); }
  } else LUGARES[lugar](q, e.ctx);
  const idoso = lugar === 'casa'; const colega = alguem(`colega da primeira vaga ${mao}`, idoso ? 90 : 46, dele === 'florido', dele); const b = balanco(t, 2);
  const jc = idoso ? naCadeira(q, colega, 140, 150, { bracos: [[-30, 50], [30, -50]], rosto: { vira: -2, expr: 'sorriso' } }) : gente(q, colega, { bracos: [[-34, 60], [24, t % 24 < 12 ? 100 : 40]], rosto: { vira: -2, olha: 0, expr: 'sorriso', fala: t % 20 < 8 && t % 4 < 2 } }, 148, 150);
  const j = gente(q, { ...e.eu, roupa, tinta: undefined }, { lado: mao === 'vassoura' ? 1 : 0, bracos: mao === 'vassoura' ? [[40 + b * 8, 60], [56 + b * 8, 40]] : mao === 'fone' ? [[-30, 40], [30, 150]] : [[-24, 30], [64, 90 + b * 8]], rosto: { vira: 2, olha: 1, expr: mao === 'faca' ? 'choro' : mao === 'fone' ? 'foco' : 'sorriso', fala: mao === 'fone' && t % 4 < 2 } }, 76, 152);
  if (mao === 'fone') { const [x, y] = j.cabeca; q.ret(x - 11, y - 13, 23, 2, 1); q.ret(x - 13, y - 6, 4, 8, 1); q.ret(x + 10, y - 6, 4, 8, 1); q.linha(x + 11, y + 2, x + 5, y + 7, 1); } else COISAS[mao]!(q, j.maos[1][0], j.maos[1][1]);
  return [toque('eu', 76, 152, j, falaMinha), toque('', idoso ? 140 : 148, 150, jc, falaDele)];
}
export const primeiroEmprego: Cenario = (q, e) => {
  const { t } = e; const par = adulto(e);
  if (e.quando === 'antes') {
    quarto(q, e); const j = naCadeira(q, e.eu, 62, 146, { bracos: [[-20, 60], [56, 130]], rosto: { vira: 2, olha: t % 40 < 26 ? -1 : 1, expr: t % 40 < 26 ? 'foco' : 'vergonha' } }); objeto(q, j.maos[1][0] - 4, j.maos[1][1] - 12, 9, 15, (o) => { o.ret(0, 0, 9, 15, 1); o.ret(1, 1, 7, 12, 27); });
    // a tela do celular, aumentada: a luz sai da mão e abre até o quadro
    for (let x = 0; x < 30; x += 2) for (let y = Math.round(vai(j.maos[1][1] - 8, 60, x / 30)); y < vai(j.maos[1][1] + 2, 146, x / 30); y += 2) q.px(j.maos[1][0] + 4 + x, y + (x % 4 ? 1 : 0), 27);
    objeto(q, 104, 58, 66, 90, (o) => { o.ret(0, 0, 66, 90, 1); o.ret(3, 5, 60, 80, 6); o.ret(3, 5, 60, 11, 26); escrever(o, 14, 8, 'VAGAS', 6); for (let i = 0; i < 3; i++) { const y = 20 + i * 15; o.ret(6, y, 54, 12, i === (t >> 4) % 3 ? 20 : 5); o.ret(9, y + 3, 6, 6, [22, 16, 30][i]!); o.ret(18, y + 3, 26, 2, 3); o.ret(18, y + 7, 16, 2, 4); } const sobe = Math.round((1 - entre(t, 2, 14)) * 18); if (sobe < 18) { o.ret(8, 67 + sobe, 50, Math.max(0, 15 - sobe), 24); o.ret(11, 70 + sobe, 34, 2, 21); if (sobe < 8) o.ret(11, 75 + sobe, 22, 2, 21); } });
    return [toque('eu', 62, 146, j, '“Cinco anos de experiência”. Eu tenho dezoito.'), { x: 104, y: 122, w: 66, h: 26, fala: 'Trim. Mais uma. Trim.' }];
  }
  if (e.escolha === 0) {
    const vaga = VAGAS.find(([pista]) => pista.test(e.resultado ?? '')); if (vaga) return noServico(q, e, vaga);
    parede(q, RODAPE, 'lisa', 5, 4); chao(q, RODAPE, 'ladrilho', 6, 5); objeto(q, 24, 60, 46, 26, (o) => { o.ret(0, 0, 46, 26, 11); o.ret(2, 2, 42, 22, 6); escrever(o, 5, 6, 'VAGA', 26, 1); o.ret(5, 16, 24, 2, 4); o.ret(33, 6, 7, 7, 22); }); const rh = alguem('moca do rh', 41, true, 'blazer'); const jr = naCadeira(q, rh, 142, 146, { lado: -1, bracos: [[-66, -84 - (t % 16 < 8 ? 10 : 0)], [-30, -60]], rosto: { vira: -2, olha: 1, expr: 'sorriso' } });
    mesinha(q, 94, 128, 64); const k = t % 16 < 8; objeto(q, 102, 116, 24, 13, (o) => { o.ret(0, 0, 24, 13, 26); o.ret(1, 1, 11, 11, 27); o.ret(13, 1, 10, 11, 20); o.ret(3, 4, 6, 2, 19); if (t > 8) o.ret(15, 5, 6, 4, 16); }); objeto(q, jr.maos[0][0] - 5, (k ? 104 : 109), 9, 9, (o) => { o.ret(2, 0, 5, 5, 12); o.ret(0, 5, 9, 4, 3); });
    const j = gente(q, { ...e.eu, roupa: 'social', tinta: undefined }, { lado: 1, bracos: [[-10, 20], [70, 84]], rosto: { vira: 3, olha: 1, expr: t > 8 ? 'riso' : 'vergonha' } }, 74, 150); if (t <= 8) gota(q, j.cabeca[0] - 12, j.cabeca[1] - 6, t);
    return [toque('eu', 74, 150, j, 'Posso tirar foto da página?'), toque('', 142, 146, jr, 'Pronto. Começa segunda. Seis em ponto.'), { x: 100, y: 110, w: 28, h: 20, fala: 'A primeira linha da carteira. O carimbo ainda está molhado.' }];
  }
  if (e.escolha === 1) {
    ceu(q, 96, t, false, 'cinza'); const d = (t * 4) % 46; for (let i = -1; i < 6; i++) casinha(q, i * 46 - d, 108, 40, [31, 17, 9, 28, 24][(i + 5 + Math.floor((t * 4) / 46)) % 5]!, 12, 16, false, 30); q.ret(0, 108, q.w, 52, 3); q.ret(0, 108, q.w, 4, 5); for (let i = -1; i < 7; i++) q.ret(i * 36 - ((t * 6) % 36), 154, 18, 2, 5); chuva(q, t);
    const roda = (x: number): void => { q.elipse(x, 142, 10, 10, 0); q.elipse(x, 142, 8, 8, 4); q.elipse(x, 142, 2, 2, 6); const g = (t * 40) * Math.PI / 180; for (const f of [0, Math.PI / 2]) q.linha(Math.round(x - 7 * Math.cos(g + f)), Math.round(142 - 7 * Math.sin(g + f)), Math.round(x + 7 * Math.cos(g + f)), Math.round(142 + 7 * Math.sin(g + f)), 6); }; roda(78); roda(126);
    const p = balanco(t, 1) * 16; const j = gente(q, { ...e.eu, roupa: 'entregador' }, { lado: 1, quadril: 16, tronco: 16, pernas: [[40 + p, -10], [44 - p, -6]], bracos: [[62, 76], [66, 80]], rosto: { vira: 3, olha: 0, expr: 'foco' } }, 98, 146, false, 0); q.linha(78, 142, 98, 128, 16); q.linha(98, 128, 120, 126, 16); q.linha(98, 128, 102, 142, 16); q.linha(78, 142, 102, 142, 16); q.linha(118, 118, 126, 142, 16); q.linha(114, 117, 122, 117, 2);
    objeto(q, j.cabeca[0] - 40, j.cabeca[1] + 2, 25, 27, (o) => { o.ret(0, 0, 25, 27, 16); o.ret(0, 0, 25, 4, 17); o.ret(5, 10, 15, 9, 6); o.ret(9, 12, 7, 5, 16); }); balao(q, 140, 66, '7 KM', 26, 1);
    return [toque('eu', 98, 146, j, 'Chego em seis minutos. Ou em nove. Está chovendo para cima.'), { x: j.cabeca[0] - 42, y: j.cabeca[1], w: 28, h: 30, fala: 'A pizza está de lado. Não conte para ninguém.' }];
  }
  if (e.escolha === 2) {
    quarto(q, e, true); const sono = t % 50 > 34; const j = naCadeira(q, e.eu, 88, 146, { lado: 1, tronco: sono ? 14 : 4, bracos: [[30, 80], [60, 86 + balanco(t, 2) * 8]], rosto: { vira: 2, olha: 1, pisca: sono, expr: sono ? 'sono' : 'foco' } }); mesinha(q, 94, 128, 62); for (let i = 0; i < 5; i++) objeto(q, 132 + (i % 2) * 2, 121 - i * 7, 22, 7, (o) => { o.ret(0, 0, 22, 7, [26, 16, 21, 30, 12][i]!); o.ret(3, 2, 12, 2, 20); }); q.ret(104, 124, 20, 4, 6); q.ret(106, 125, 12, 1, 4); caneca(q, 120, 117, t);
    objeto(q, 36, 62, 34, 30, (o) => { o.ret(0, 0, 34, 30, 6); o.ret(0, 0, 34, 8, 16); for (let i = 0; i < 12; i++) { o.ret(3 + (i % 5) * 6, 11 + Math.floor(i / 5) * 6, 4, 4, 5); if (i < Math.min(12, t >> 1)) { o.px(4 + (i % 5) * 6, 12 + Math.floor(i / 5) * 6, 16); o.px(5 + (i % 5) * 6, 13 + Math.floor(i / 5) * 6, 16); } } }); return [toque('eu', 88, 146, j, 'Artigo 37… Artigo 37… Artigo…'), { x: 36, y: 62, w: 34, h: 30, fala: 'Cada X é um dia. Falta só tudo.' }];
  }
  if (e.ctx.nivel >= 6) return balcaoNegocio(q, { ...e, texto: 'crachá' });
  parede(q, RODAPE, 'lisa', 20, 19); chao(q, RODAPE, 'ladrilho', 11, 12); for (let k = 0; k < 3; k++) { q.ret(24, 72 + k * 15, 152, 3, 12); for (let i = 0; i < 17; i++) objeto(q, 27 + i * 9, 61 + k * 15 + (i % 3), 7, 11 - (i % 3), (o) => { o.ret(0, 0, 7, 11, [16, 26, 22, 19, 30, 17][(i + k * 2) % 6]!); o.ret(1, 4, 5, 3, 6); }); }
  const jp = gente(q, par.ap, { lado: -1, bracos: [[-96, -100 + balanco(t, 2) * 10], [-20, 40]], rosto: { vira: -2, olha: 0, expr: 'serio', fala: t % 5 < 3 } }, 138, 148); const j = gente(q, { ...e.eu, roupa: 'polo', tinta: [16, 15] }, { lado: 1, bracos: [[-30, 60], [50, 100]], rosto: { vira: 2, olha: t % 30 < 20 ? 1 : -1, expr: 'vergonha' } }, 78, 148); objeto(q, 30, 128, 140, 32, (o) => { o.ret(0, 0, 140, 5, 11); o.ret(0, 5, 140, 27, 12); for (let i = 1; i < 7; i++) o.ret(i * 20, 8, 1, 24, 13); }); objeto(q, 98, 114, 20, 15, (o) => { o.ret(0, 6, 20, 9, 3); o.ret(4, 0, 12, 7, 2); o.ret(6, 2, 8, 3, 23); });
  return [toque(par.papel, 138, 148, jp, 'Freguês tem sempre razão. Menos o seu tio.'), toque('eu', 78, 148, j, 'E o meu dia de folga?')];
};

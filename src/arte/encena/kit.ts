/** As peças curtas com que se monta o segundo momento de uma história: quem está, como está, e o que está em volta. */
import type { Aparencia, Expressao } from '../gente.ts';
import type { Pose } from '../corpo.ts';
import { ceu } from '../fora.ts';
import { escrever, larguraDe } from '../letras.ts';
import { EPOCAS } from '../epoca.ts';
import { chao, objeto, parede, sofa, televisao as telaFina, tvDeTubo } from '../moveis.ts';
import type { Quadro } from '../quadro.ts';
import type { NomeRoupa } from '../roupas.ts';
import { mesa, type Palco } from './atos.ts';
import { balao, camaDeLado, cozinha, escolar, patio, quarto, salaDeAula } from './lugares.ts';
import { adulto, alguem, balanco, cadeira, gente, sala } from './pecas.ts';
import { calcadao } from './telhas.ts';
import { quintal } from './telhas2.ts';

export type Passo = (c: Palco) => void;
/** A televisão da sala no ano em que a cena acontece: de tubo até 2000, fina depois. */
export const televisao = (c: Palco, x: number, chaoDela: number, t: number, w?: number): void => (EPOCAS.indexOf(c.e.ctx.era) < EPOCAS.indexOf('telas') ? tvDeTubo(c.q, x + 6, chaoDela, t) : telaFina(c.q, x, chaoDela, t, w));
type Par = readonly [number, number];
type Bracos = readonly [Par, Par];
/** As poses de sempre, pelo nome do que a pessoa faz. */
export const B = {
  solto: [[-14, 8], [14, -8]], alto: [[-112, -135], [112, 135]], frente: [[-34, 56], [34, -56]], cintura: [[-58, 52], [58, -52]], cruza: [[-36, 74], [36, -74]], rosto: [[-46, 168], [46, -168]], boca: [[-16, 10], [40, 170]],
  da: [[-14, 14], [66, 82]], dae: [[-66, -82], [14, -14]], aponta: [[-14, 14], [84, 94]], apontae: [[-84, -94], [14, -14]], acena: [[-14, 14], [130, 165]], acenae: [[-130, -165], [14, -14]], le: [[-30, 96], [30, -96]], come: [[-24, 40], [34, 150]], joelho: [[-20, 34], [20, -34]], abraca: [[40, 84], [60, 96]], abracae: [[-60, -96], [-40, -84]], ombro: [[-14, 14], [96, 80]], ombroe: [[-96, -80], [14, -14]], atras: [[-24, -30], [24, 30]], cabeca: [[-130, 150], [130, -150]],
} as const satisfies Record<string, Bracos>;
export type Gesto = keyof typeof B;
/** Quem é: o papel da vida (`eu`, `mae`, `amigo`…), `ad` para o adulto da casa, `ator` para a pessoa da história, ou alguém de passagem: `nome/idade/sexo/roupa` (sexo `x` é o oposto de quem joga; `+3` é três anos a mais). */
export function quemE(c: Palco, quem: string): { papel: string; ap: Aparencia } {
  const { e } = c;
  if (quem === 'eu') return { papel: 'eu', ap: e.eu };
  if (quem === 'ad') return adulto(e);
  if (quem === 'ator') { const ap = e.ator ? (e.quem(e.ator) ?? e.partiu) : undefined; return ap ? { papel: e.ator!, ap } : { papel: '', ap: e.quem('amigo') ?? alguem('pessoa da história', e.eu.idade, !e.eu.mulher, 'listrada') }; }
  if (!quem.includes('/')) { const ap = e.quem(quem); if (ap) return { papel: quem, ap }; if (['mae', 'pai', 'avo'].includes(quem)) return adulto(e, [quem]); return { papel: '', ap: alguem(quem, quem === 'irmao' ? Math.max(4, e.eu.idade - 2) : e.eu.idade, !e.eu.mulher, 'listrada') }; }
  const [nome, idade, sexo, roupa] = quem.split('/');
  const anos = !idade ? e.eu.idade : idade.startsWith('+') ? e.eu.idade + +idade : +idade;
  const ap = alguem(nome!, anos, sexo === 'f' || (sexo === 'x' && !e.eu.mulher) || (sexo === '=' && e.eu.mulher), (roupa || 'camiseta') as NomeRoupa);
  return { papel: '', ap: nome!.startsWith('volta da turma') ? { ...ap, oculos: false } : ap };
}
export interface Mais { y?: number; vira?: number; olha?: number; roupa?: NomeRoupa; farda?: boolean; lado?: -1 | 0 | 1; tronco?: number; pernas?: Bracos; alto?: number; quadril?: number; cabeca?: 0 | 90 | -90 | 180; tinta?: readonly [number, number]; cala?: boolean; idade?: number; pisca?: boolean; descalco?: boolean; noAr?: boolean; ap?: Partial<Aparencia> }
const vestido = (c: Palco, ap: Aparencia, m: Mais): Aparencia => { const a = m.farda ? escolar(ap, c.e) : m.roupa || m.tinta ? { ...ap, roupa: m.roupa ?? ap.roupa, tinta: m.tinta } : ap; const b = m.ap ? { ...a, ...m.ap } : a; return m.idade === undefined ? b : { ...b, idade: m.idade }; };
const pose = (c: Palco, x: number, b: Gesto | Bracos, expr: Expressao, fala: string, m: Mais): Pose => ({ bracos: typeof b === 'string' ? B[b] : b, rosto: { vira: m.vira ?? (x < 100 ? 2 : -2), ...(m.olha === undefined ? {} : { olha: m.olha }), expr, pisca: m.pisca ?? false, fala: fala !== '' && !m.cala && (c.t + x) % 8 < 4 }, ...(m.lado === undefined ? {} : { lado: m.lado }), ...(m.tronco === undefined ? {} : { tronco: m.tronco }), ...(m.pernas ? { pernas: m.pernas } : {}), ...(m.quadril === undefined ? {} : { quadril: m.quadril }), ...(m.cabeca === undefined ? {} : { cabeca: m.cabeca }), ...(m.descalco ? { descalco: true } : {}), ...(m.noAr ? { noAr: true } : {}) });
/** Em pé. */
export const em = (c: Palco, quem: string, x: number, b: Gesto | Bracos, expr: Expressao, fala = '', m: Mais = {}): ReturnType<typeof gente> => { const { papel, ap } = quemE(c, quem); return c.p(papel, vestido(c, ap, m), pose(c, x, b, expr, fala, m), x, m.y ?? 151, fala); };
/** Sentado, na cadeira, no sofá ou no banco. */
export const senta = (c: Palco, quem: string, x: number, b: Gesto | Bracos, expr: Expressao, fala = '', m: Mais = {}): ReturnType<typeof gente> => { const { papel, ap } = quemE(c, quem); return c.s(papel, vestido(c, ap, m), pose(c, x, b, expr, fala, m), x, m.y ?? 150, fala, m.alto ?? 13); };
/** Sentado no chão. */
export const noChao = (c: Palco, quem: string, x: number, b: Gesto | Bracos, expr: Expressao, fala = '', m: Mais = {}): ReturnType<typeof gente> => { const { papel, ap } = quemE(c, quem); return c.p(papel, vestido(c, ap, m), { quadril: 8, pernasNaFrente: true, ...pose(c, x, b, expr, fala, m), pernas: [[-70, 40], [70, -40]] }, x, m.y ?? 151, fala); };
/** Correndo, para um lado ou para o outro. */
export const corre = (c: Palco, quem: string, x: number, lado: 1 | -1, expr: Expressao, fala = '', m: Mais = {}): ReturnType<typeof gente> => { const p = balanco(c.t, 1) * 30; return em(c, quem, x, [[-p - 20 * lado, -p + 40 * lado], [p + 20 * lado, p + 70 * lado]], expr, fala, { lado, tronco: lado * 10, vira: 3 * lado, pernas: [[p, p - 26 * lado], [-p, -p - 26 * lado]], ...m }); };
/** Deitado na cama, de lado, com a cabeça à esquerda. */
export const deitado = (c: Palco, quem: string, x: number, expr: Expressao, fala = '', cor = 26, w = 84): void => { const { papel, ap } = quemE(c, quem); camaDeLado(c.q, x, 146, w, cor, () => { gente(c.q, ap, { lado: 1, tronco: -70, quadril: 8, pernas: [[90, 90], [90, 90]], bracos: [[30, 60], [24, 50]], rosto: { vira: 2, olha: -1, expr, pisca: expr === 'sono' } }, x + 32, 146, false, 0); }); c.toques(papel, x + 2, 104, 50, 40, fala); };

// ---- os lugares
export const casa = (c: Palco, j = 92): void => sala(c.q, c.e, j);
export const coz = (c: Palco, panela = true): void => cozinha(c.q, c.e, panela);
export const qua = (c: Palco, noite = false): void => quarto(c.q, c.e, noite);
export const rua = (c: Palco, tarde = false): void => calcadao(c.q, c.t, tarde ? 'tarde' : 'claro');
export const qui = (c: Palco, tarde = false): void => quintal(c.q, c.t, tarde, c.e.ctx.nivel);
export const pat = (c: Palco): void => patio(c.q, c.e);
export const aula = (c: Palco, ...linhas: string[]): void => salaDeAula(c.q, c.e, linhas);
/** Um cômodo de outro lugar: a parede lisa de uma cor, com o chão. */
export const comodo = (c: Palco, cor: number, sombra: number, piso: 'tabua' | 'ladrilho' | 'marmore' | 'carpete' | 'cimento' = 'ladrilho', c1 = 6, c2 = 5): void => { parede(c.q, 104, 'lisa', cor, sombra); chao(c.q, 104, piso, c1, c2); };
/** De noite, do lado de fora. */
export const ruaDeNoite = (c: Palco): void => { const { q, t } = c; ceu(q, 108, t, true); for (let i = 0; i < 5; i++) objeto(q, i * 44 - 6, 78 + (i % 2) * 8, 38, 32, (o) => { o.ret(0, 0, 38, 32, [1, 2][i % 2]!); o.ret(6, 9, 7, 8, i % 3 ? 19 : 25); o.ret(23, 9, 7, 8, i % 3 === 1 ? 25 : 19); }); q.ret(0, 108, 200, 52, 2); q.ret(0, 108, 200, 3, 3); };
export const noSofa = (c: Palco, x = 40, w = 90): void => sofa(c.q, x, 150, w, 26, 25, 27);

// ---- as coisas
export const tampo = (c: Palco, x: number, w: number, y = 124, toalha = false): void => mesa(c.q, x, y, w, toalha);
export const banco = (c: Palco, x: number, w: number): void => objeto(c.q, x, 138, w, 15, (o) => { o.ret(0, 0, w, 4, 10); o.ret(0, 3, w, 2, 12); o.ret(4, 5, 4, 10, 12); o.ret(w - 8, 5, 4, 10, 12); });
export const cad = (c: Palco, x: number, espelho = false): void => cadeira(c.q, x, 152, espelho);
/** Um papel, um cartaz ou uma tela com palavras dentro. `cor` é a letra, `fundo` o papel, `topo` a faixa de cima. */
export function cartaz(c: Palco, cx: number, y: number, linhas: readonly string[], cor = 0, fundo = 6, topo = -1, k = 1): void {
  const w = Math.max(18, ...linhas.map((l) => larguraDe(l, k))) + 10; const a = 7 * k + 1; const h = linhas.length * a + 8 + (topo >= 0 ? 4 : 0); const x = Math.round(Math.max(24, Math.min(176 - w, cx - w / 2)));
  objeto(c.q, x, y, w, h, (o) => { o.ret(0, 0, w, h, fundo); if (topo >= 0) o.ret(0, 0, w, 5, topo); linhas.forEach((l, i) => escrever(o, Math.round((w - larguraDe(l, k)) / 2), 5 + (topo >= 0 ? 4 : 0) + i * a, l, cor, k)); });
}
export const fala = (c: Palco, cx: number, y: number, texto: string, cor = 0): void => balao(c.q, cx, y, texto, cor, 1);
/** Um quadro na parede, com o que se quiser dentro. */
export const moldura = (c: Palco, x: number, y: number, w: number, h: number, fundo: number, dentro: (o: Quadro) => void): void => objeto(c.q, x, y, w, h, (o) => { o.ret(0, 0, w, h, 12); o.ret(1, 1, w - 2, h - 2, 19); o.ret(3, 3, w - 6, h - 6, fundo); dentro(o); });
export const papel = (q: Quadro, x: number, y: number, w = 14, h = 11, cor = 6): void => objeto(q, Math.round(x - w / 2), Math.round(y - h / 2), w, h, (o) => { o.ret(0, 0, w, h, cor); for (let i = 3; i < h - 2; i += 3) o.ret(2, i, w - 4 - (i % 2), 1, 3); });
export const caixa = (c: Palco, x: number, y: number, w: number, h: number, cor = 10, letra = '', tinta = 13): void => objeto(c.q, x, y, w, h, (o) => { o.ret(0, 0, w, h, cor); o.ret(0, 0, w, 3, cor === 10 ? 9 : cor); o.ret(0, h - 2, w, 2, cor === 10 ? 11 : 1); if (letra) escrever(o, Math.round((w - larguraDe(letra)) / 2), Math.round(h / 2) - 2, letra, tinta); });
export const pratinho = (q: Quadro, x: number, y: number, o: 'nada' | 'arroz' | 'bolo' | 'ovo' | 'pizza' | 'pao' = 'arroz'): void => { x = Math.round(x); y = Math.round(y); q.ret(x - 9, y - 1, 18, 3, 0); q.ret(x - 8, y - 1, 16, 2, 6); if (o === 'nada') return; if (o === 'bolo') { q.ret(x - 5, y - 8, 11, 7, 0); q.ret(x - 4, y - 7, 9, 6, 19); q.ret(x - 4, y - 7, 9, 2, 20); } else if (o === 'pizza') { q.ret(x - 6, y - 4, 12, 3, 18); q.ret(x - 3, y - 4, 2, 2, 16); q.ret(x + 2, y - 4, 2, 2, 16); } else if (o === 'pao') { q.ret(x - 5, y - 6, 10, 5, 0); q.ret(x - 4, y - 5, 8, 4, 10); q.ret(x - 2, y - 5, 2, 1, 19); } else { q.elipse(x, y - 3, 6, 3, 0); q.elipse(x, y - 3, 5, 2, 6); if (o === 'ovo') q.ret(x - 1, y - 5, 3, 2, 19); } };
export const celular = (q: Quadro, x: number, y: number, cor = 27): void => objeto(q, Math.round(x - 4), Math.round(y - 10), 9, 14, (o) => { o.ret(0, 0, 9, 14, 1); o.ret(1, 1, 7, 11, cor); });
/** O celular de perto, do tamanho da parede: o que apareceu na tela é a cena. */
export const telaGrande = (c: Palco, x: number, y: number, w: number, h: number, fundo: number, dentro: (o: Quadro) => void): void => objeto(c.q, x, y, w, h, (o) => { o.ret(0, 0, w, h, 1); o.ret(3, 5, w - 6, h - 10, fundo); o.ret((w >> 1) - 3, h - 4, 6, 2, 3); dentro(o); });
export const livros = (q: Quadro, x: number, y: number, n: number, w = 20): void => { for (let i = 0; i < n; i++) objeto(q, x + (i % 2) * 2, y - 6 - i * 6, w, 6, (o) => { o.ret(0, 0, w, 6, [16, 26, 22, 19, 30, 29][i % 6]!); o.ret(w - 3, 1, 2, 4, 20); }); };
export const notas = (q: Quadro, x: number, y: number, t: number, cor = 26): void => { for (const d of [0, 11]) { const s = (t + d) % 22; const a = x + Math.round(Math.sin(s / 3) * 4) + d; q.elipse(a, y - s, 2, 1, cor); q.ret(a + 2, y - s - 7, 1, 7, cor); q.ret(a + 2, y - s - 7, 4, 2, cor); } };
export const confete = (q: Quadro, t: number): void => { for (let i = 0; i < 34; i++) q.ret((i * 47) % 200, 56 + ((i * 29 + t * 2) % 92), 2, 2, [16, 19, 23, 27, 31][i % 5]!); };
/** O calendário de parede, com os dias riscados. */
export const calendario = (c: Palco, x: number, y: number, riscos: number, titulo = ''): void => objeto(c.q, x, y, 44, 40, (o) => { o.ret(0, 0, 44, 40, 6); o.ret(0, 0, 44, 9, 16); if (titulo) escrever(o, Math.round((44 - larguraDe(titulo)) / 2), 2, titulo, 6); for (let i = 0; i < 20; i++) { const a = 4 + (i % 5) * 8; const b = 12 + Math.floor(i / 5) * 7; o.ret(a, b, 6, 5, 5); if (i < riscos) { o.linha(a, b, a + 5, b + 4, 16); o.linha(a + 5, b, a, b + 4, 16); } } });
/** Quanto tempo passou, na plaquinha do canto: só quando o texto pula no tempo. */
export const passou = (c: Palco, texto: string, x = 42): void => { const w = larguraDe(texto) + 10; objeto(c.q, x, 57, w, 12, (o) => { o.ret(0, 0, w, 12, 1); o.ret(1, 1, w - 2, 10, 19); escrever(o, 5, 4, texto, 1); }); };

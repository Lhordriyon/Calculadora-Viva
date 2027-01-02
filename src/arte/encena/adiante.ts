/** O que a infância passa adiante: a música da babá, o sapato do gol, a carta do vizinho e os cem cartões. */
import { casinha, ceu } from '../fora.ts';
import { escrever } from '../letras.ts';
import { chao, objeto, parede } from '../moveis.ts';
import { RODAPE } from '../base.ts';
import type { Quadro } from '../quadro.ts';
import { balao } from './lugares.ts';
import { cursoDaFamilia } from './respostas.ts';
import { adulto, alguem, balanco, caramelo, entre, gente, gota, sala, toque, type Cenario, type Toque } from './pecas.ts';

export const padaria = (q: Quadro): void => {
  parede(q, RODAPE, 'lisa', 20, 9); chao(q, RODAPE, 'ladrilho', 6, 5); objeto(q, 24, 54, 76, 15, (o) => { o.ret(0, 0, 76, 15, 16); escrever(o, 10, 4, 'PÃO QUENTE', 6); });
  objeto(q, 22, 76, 64, 54, (o) => { o.ret(0, 0, 64, 54, 11); o.ret(3, 3, 58, 30, 28); o.ret(3, 17, 58, 2, 11); o.ret(0, 34, 64, 20, 12); for (let i = 0; i < 7; i++) { o.ret(6 + i * 8, 10, 6, 6, 18); o.ret(7 + i * 8, 10, 4, 1, 20); o.ret(6 + i * 8, 26, 6, 5, i % 2 ? 31 : 12); o.ret(7 + i * 8, 25, 4, 1, 6); } });
};
/** O desenho impresso no cartão: o estetoscópio, a balança ou o capacete. */
const simbolo = (o: Quadro, x: number, y: number, curso: string): void => {
  if (curso === 'direito') { o.ret(x + 6, y, 1, 13, 12); o.ret(x + 3, y + 13, 7, 1, 12); o.ret(x + 1, y + 2, 11, 1, 12); for (const a of [x, x + 9]) { o.linha(a + 2, y + 3, a, y + 7, 4); o.linha(a + 2, y + 3, a + 4, y + 7, 4); o.ret(a, y + 7, 5, 2, 18); } }
  else if (curso === 'engenharia') { o.elipse(x + 6, y + 9, 5, 6, 19); o.ret(x, y + 9, 13, 7, 6); o.ret(x, y + 9, 13, 2, 18); o.ret(x + 5, y + 2, 3, 7, 20); }
  else { o.linha(x + 2, y, x + 2, y + 4, 2); o.linha(x + 10, y, x + 10, y + 4, 2); o.linha(x + 2, y + 4, x + 6, y + 8, 2); o.linha(x + 10, y + 4, x + 6, y + 8, 2); o.ret(x + 6, y + 8, 1, 4, 2); o.elipse(x + 6, y + 13, 2, 2, 16); }
};
const musica = (q: Quadro, x: number, y: number, t: number): void => { for (const d of [0, 9]) { const s = (t + d) % 18; const a = x + Math.round(Math.sin(s / 3) * 4) + d; q.elipse(a, y - s, 2, 1, 30); q.ret(a + 1, y - s - 7, 1, 7, 30); q.ret(a + 1, y - s - 7, 4, 2, 30); } };
export const paoDeForma = (q: Quadro, x: number, y: number): void => objeto(q, x, y, 26, 18, (o) => { o.ret(0, 2, 26, 16, 20); o.ret(0, 0, 22, 4, 11); o.ret(5, 6, 16, 7, 27); o.ret(8, 8, 10, 3, 6); o.ret(23, 5, 3, 10, 16); });
export const aMusicaDaBaba: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = []; const depois = e.quando === 'depois'; const baba = alguem('baba em tempo integral', 46, true, 'florido'); padaria(q);
  const dorme = depois && e.escolha === 0; const esconde = depois && e.escolha === 1;
  const jb = gente(q, baba, { lado: 0, bracos: [[-30, 60], [44, -84]], rosto: { vira: depois ? -2 : t % 40 > 26 ? -2 : 1, olha: 0, expr: dorme ? 'choro' : 'sorriso', fala: !dorme && t % 8 < 4 } }, 140, 150);
  // a outra criança, no colo
  const pq = alguem('a outra crianca da baba', 2, false, 'camiseta'); const jc = gente(q, pq, { pernas: [[30, 60], [-10, 40]], bracos: [[-20, 20], [20, -20]], rosto: { vira: -1, olha: dorme ? 1 : 0, expr: dorme ? 'sono' : 'serio' } }, 158, 142, false, 1); q.ret(150, 128, 12, 4, 8 + 0); q.ret(150, 131, 12, 1, 0);
  if (!depois || dorme) musica(q, dorme ? 92 : 122, 92, t);
  if (esconde) { const j = gente(q, e.eu, { bracos: [[-60, -150], [60, 150]], rosto: { vira: 2, olha: 0, expr: 'vergonha' } }, 102, 152 - (t % 24 < 14 ? 3 : 0)); paoDeForma(q, 89, j.cabeca[1] + 2); toques.push(toque('eu', 102, 152, j, '(Ela não me viu. Eu sou um pão.)')); }
  else { const j = gente(q, e.eu, { bracos: dorme ? [[-50, 70], [60, 80]] : depois ? [[-44, 60], [84, 80]] : [[-20, 20], [20, -20]], rosto: { vira: 2, olha: -1, expr: dorme ? 'sorriso' : depois ? 'serio' : t % 40 > 20 ? 'susto' : 'serio', fala: depois && t % 6 < 3 } }, 102, 152); if (!depois && t % 40 > 20) { q.ret(j.cabeca[0] - 1, j.cabeca[1] - 25, 3, 7, 16); q.ret(j.cabeca[0] - 1, j.cabeca[1] - 16, 3, 2, 16); } toques.push(toque('eu', 102, 152, j, dorme ? '…boi da cara preta…' : depois ? 'E a cenoura? Ela come a cenoura?' : '(Essa música é MINHA.)')); }
  if (dorme) gota(q, jb.cabeca[0] - 9, jb.cabeca[1] + 1, t);
  toques.push(toque('', 140, 150, jb, dorme ? '(Não chora na fila. Não chora na fila.)' : esconde ? 'Como está grande… esse pão.' : depois ? 'Come nada! Cospe na minha mão.' : 'Hmm-hm, hmm-hm, hmmm…'), toque('', 158, 142, jc, dorme ? 'Zzz.' : '(Dedo na boca.)')); return toques;
};

const sapato = (q: Quadro, x: number, y: number, jornal = true): void => objeto(q, x - 8, y - 9, 18, 10, (o) => { o.ret(0, 4, 18, 5, 12); o.ret(0, 0, 8, 6, 12); o.ret(0, 8, 18, 2, 2); o.ret(9, 3, 4, 1, 6); if (jornal) { o.ret(1, -2, 6, 3, 6); o.px(3, -1, 3); } });
export const oSapatoPassaAdiante: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = []; const depois = e.quando === 'depois'; const pq = { ...alguem('a crianca da rua de baixo', 6, true, 'camiseta'), oculos: false };
  if (depois && e.escolha === 2) {
    sala(q, e, 0); const j = gente(q, e.eu, { bracos: [[-36, 50], [36, -50]], rosto: { vira: 0, olha: 1, expr: 'serio' } }, 84, 150); objeto(q, 66, 124, 38, 18, (o) => { o.ret(0, 0, 38, 18, 11); o.ret(0, 0, 38, 4, 20); o.ret(8, 8, 22, 6, 6); escrever(o, 12, 9, 'GOL', 16); }); sapato(q, 84, 126);
objeto(q, 124, 58, 42, 74, (o) => { o.ret(0, 0, 42, 74, 12); o.ret(3, 3, 36, 71, 28); o.ret(3, 46, 36, 28, 10); o.ret(3, 44, 36, 2, 23); }); const jp = gente(q, pq, { bracos: [[-20, 20], [50, 160]], rosto: { vira: -2, olha: 0, expr: 'serio' } }, 145, 131, false, 8); toques.push(toque('eu', 84, 150, j, '“Eclipse na terça.” Aconteceu mesmo.'), toque('', 145, 131, jp, '(Só olhando.)')); return toques;
  }
  ceu(q, 104, t, false, depois && e.escolha === 1 ? 'tarde' : 'claro'); casinha(q, 48, 112, 52, 20, 9, 16, false, 32); casinha(q, 112, 112, 44, 24, 23, 16, false, 28); casinha(q, 168, 112, 44, 31, 30, 16, false, 30); q.ret(0, 110, q.w, 50, 10); q.ret(0, 110, q.w, 2, 12); for (let i = 0; i < 26; i++) q.ret((i * 37) % 200, 116 + ((i * 13) % 42), 3, 1, 11);
  if (!depois) {
    objeto(q, 92, 112, 30, 36, (o) => { o.ret(0, 9, 30, 4, 12); o.ret(0, 24, 30, 4, 12); for (let i = 0; i < 4; i++) { o.ret(i * 8, 2, 6, 34, 11); o.ret(i * 8 + 1, 0, 4, 3, 11); } o.ret(25, 15, 4, 5, 19); }); const j = gente(q, e.eu, { bracos: [[-24, 30], [70, 84]], rosto: { vira: 2, olha: 0, expr: 'serio' } }, 58, 153); const [x, y] = j.maos[1]; sapato(q, x + 4, y + 3);
    const jp = gente(q, pq, { bracos: [[-30, 50], [30, -50]], rosto: { vira: -2, olha: 0, expr: 'susto' } }, 144, 152); q.ret(136, 149, 6, 3, 9); q.ret(145, 149, 6, 3, 9); toques.push(toque('eu', 58, 153, j, '(Apertou no dedão. E no outro. E no outro.)'), toque('', 144, 152, jp, 'É ESSE que fez o gol?')); return toques;
  }
  if (e.escolha === 1) {
    const p = balanco(t, 1) * 26; const x = 84; const j = gente(q, e.eu, { lado: 1, tronco: 6, pernas: [[p, p - 20], [-p, -p - 20]], bracos: [[-40, -20], [130, 150]], rosto: { vira: 3, olha: -1, expr: 'riso' } }, x, 152); const px = 134 + Math.round(Math.sin(t / 5) * 8), py = 66 + Math.round(Math.cos(t / 6) * 4); const [mx, my] = j.maos[1]; q.linha(mx, my, px, py + 11, 1);
    for (let i = -11; i <= 11; i++) { const m = 11 - Math.abs(i); q.ret(px - m, py + i, m * 2 + 1, 1, i < 0 ? 16 : 19); } q.linha(px - 11, py, px + 11, py, 1); q.linha(px, py - 11, px, py + 11, 1); for (let i = 0; i < 5; i++) q.ret(px + Math.round(Math.sin(t / 3 + i) * 3) - 1, py + 14 + i * 4, 4, 2, i % 2 ? 27 : 31);
    const jp = gente(q, pq, { bracos: [[-100, -130], [100, 130]], rosto: { vira: 0, olha: 1, expr: 'riso' } }, 42, 152); sapato(q, 36, 155, false); sapato(q, 50, 155, false); toques.push(toque('eu', x, 152, j, 'Uma pipa E MEIA! Negócio do século!'), toque('', 42, 152, jp, 'Tem eco! Meu pé tem eco!')); return toques;
  }
  // dois anos depois: o sapato entra no gol outra vez
  objeto(q, 116, 92, 56, 42, (o) => { o.ret(0, 0, 56, 42, 4); o.ret(3, 3, 50, 39, 23); for (let i = 0; i < 9; i++) { o.ret(3 + i * 6, 3, 1, 39, 6); o.ret(3, 3 + i * 5, 50, 1, 6); } o.ret(0, 0, 56, 3, 6); o.ret(0, 0, 3, 42, 6); o.ret(53, 0, 3, 42, 6); }); const k = entre(t % 30, 4, 14); sapato(q, Math.round(84 + k * 56), Math.round(138 - Math.sin(k * Math.PI) * 30 - k * 12)); const b = Math.round(k * 22); q.elipse(98 + b, 150, 4, 4, 6); q.ret(97 + b, 149, 2, 2, 1);
  const jp = gente(q, pq, { lado: 1, tronco: -8, pernas: [[-4, 0], [70, 60]], bracos: [[-80, -60], [80, 100]], rosto: { vira: 2, olha: 0, expr: 'riso' } }, 78, 152); const j = gente(q, e.eu, { bracos: [[-150, -170], [150, 170]], rosto: { vira: 2, olha: 0, expr: 'riso', fala: t % 6 < 3 } }, 42, 148 - (t % 30 > 14 ? 3 : 0)); if (t % 30 > 14) balao(q, 88, 78, 'GOOOL', 16, 1);
  toques.push(toque('', 78, 152, jp, 'ENTROU! O sapato entrou!'), toque('eu', 42, 148, j, 'Esse sapato tem faro de gol!')); return toques;
};

export const envelope = (q: Quadro, x: number, y: number, aberto: boolean): void => objeto(q, x, y, 22, aberto ? 20 : 14, (o) => { o.ret(0, 0, 22, aberto ? 20 : 14, 6); if (aberto) for (let i = 0; i < 5; i++) o.ret(3, 3 + i * 3, 16 - (i % 2) * 4, 1, 3); else { o.linha(0, 0, 11, 7, 4); o.linha(21, 0, 11, 7, 4); o.ret(16, 9, 4, 4, 16); } });
export const aCartaDoVizinho: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = []; const depois = e.quando === 'depois'; const jose = { ...alguem('seu José, do portão', 71, false, 'polo'), oculos: false };
  parede(q, RODAPE, 'lisa', 28, 27); chao(q, RODAPE, 'ladrilho', 11, 12); objeto(q, 24, 52, 40, 72, (o) => { o.ret(0, 0, 40, 72, 12); o.ret(3, 3, 34, 69, 11); o.ret(8, 9, 24, 20, 12); o.ret(30, 38, 3, 4, 19); }); objeto(q, 134, 58, 34, 34, (o) => { o.ret(0, 0, 34, 34, 11); o.ret(3, 3, 28, 28, 1); o.ret(16, 3, 2, 28, 11); o.ret(3, 16, 28, 2, 11); o.ret(5, 5, 9, 9, 20); });
  objeto(q, 72, 136, 82, 16, (o) => { o.ret(0, 0, 82, 5, 10); o.ret(0, 4, 82, 2, 12); o.ret(8, 6, 5, 10, 12); o.ret(69, 6, 5, 10, 12); }); caramelo(q, 46, 154, 'dorme', t);
  if (!depois) { const jv = gente(q, jose, { bracos: [[-70, -84], [30, -160]], maosNoRosto: false, rosto: { vira: -2, olha: 0, expr: 'vergonha' } }, 136, 150); const [x, y] = jv.maos[0]; envelope(q, x - 16, y - 8, false); const j = gente(q, e.eu, { bracos: [[-20, 20], [60, 70]], rosto: { vira: 2, olha: 0, expr: 'serio' } }, 84, 153); toques.push(toque('', 136, 150, jv, 'Está… embaçado. A carta. Está embaçada.'), toque('eu', 84, 153, j, 'O senhor nunca usou óculos, seu José.')); return toques; }
  if (e.escolha === 1) {
    const s = t % 30; objeto(q, 92, 62, 30, 40, (o) => { o.ret(0, 0, 30, 40, 6); for (let i = 0; i < 4; i++) o.ret(2, 8 + i * 9, 26, 1, 28); const n = Math.min(4, Math.floor(s / 5)); if (n > 0) o.ret(12, 7, 9, 2, 26); if (n > 1) o.ret(17, 7, 3, 20, 26); if (n > 2) o.ret(9, 26, 10, 3, 26); if (n > 3) o.ret(7, 20, 3, 7, 26); });
    const jv = gente(q, jose, { lado: -1, bracos: [[-112, -140], [30, 50]], rosto: { vira: -3, olha: -1, expr: 'lingua' } }, 138, 148); const j = gente(q, e.eu, { bracos: [[-30, 40], [110, 150]], rosto: { vira: 2, olha: -1, expr: 'riso' } }, 80, 152); toques.push(toque('', 138, 148, jv, 'Um anzol. Meu nome começa com um anzol.'), toque('eu', 80, 152, j, 'Isso! Agora o O. O O é fácil, é uma boca.'), { x: 92, y: 62, w: 30, h: 40, fala: 'J de José.' }); return toques;
  }
  const le = e.escolha === 0; const jv = gente(q, jose, le ? { bracos: [[-50, 60], [50, -60]], rosto: { vira: -2, olha: 0, expr: t % 30 < 18 ? 'riso' : 'choro' } } : { bracos: [[-30, 60], [24, -150]], rosto: { vira: -1, olha: 1, expr: 'vergonha' } }, 134, 150);
  const j = gente(q, e.eu, { bracos: le ? [[-50, 70], [56, -76]] : [[-70, -150], [24, -30]], rosto: { vira: le ? 1 : 2, olha: le ? 1 : 0, expr: le ? 'foco' : 'vergonha', fala: le && t % 7 < 4 } }, 90, 152);
  if (le) { envelope(q, 79, 124, true); q.ret(82 + (t % 14), 127 + (Math.floor(t / 14) % 4) * 3, 2, 2, 16); if (t % 30 < 18) balao(q, 92, 74, 'NETO', 26, 1); gota(q, jv.cabeca[0] - 9, jv.cabeca[1] + 1, t); } else envelope(q, 122, 126, false);
  toques.push(toque('', 134, 150, jv, le ? 'De novo. Só a parte do neto.' : 'Dois sem óculos. Que dupla.'), toque('eu', 90, 152, j, le ? '“…vai… se… cha… mar… José.”' : 'Pois é. Embaçado mesmo.')); return toques;
};

const cartao = (q: Quadro, x: number, y: number, risco = false): void => { q.moldura(x, y, 12, 8, 6, 0); q.ret(x + 2, y + 2, 7, 1, 1); q.ret(x + 2, y + 5, 5, 1, risco ? 16 : 26); if (risco) q.linha(x + 1, y + 5, x + 9, y + 4, 16); };
export const osCemCartoes: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = []; const depois = e.quando === 'depois'; const { papel, ap } = adulto(e, [e.ator ?? 'mae', 'mae', 'pai']); const titulo = e.eu.mulher ? 'DRA.' : 'DR.'; const curso = cursoDaFamilia(e); sala(q, e, depois && e.escolha === 2 ? 0 : 0);
  const mesa = (x: number, y: number, w: number): void => objeto(q, x, y, w, 22, (o) => { o.ret(0, 0, w, 4, 11); o.ret(0, 4, w, 2, 12); o.ret(4, 6, 5, 16, 12); o.ret(w - 9, 6, 5, 16, 12); });
  if (!depois) {
    objeto(q, 32, 60, 54, 32, (o) => { o.ret(0, 0, 54, 32, 6); o.ret(0, 0, 54, 4, 26); escrever(o, 6, 10, titulo, 1, 2); o.ret(6, 24, 32, 2, 3); simbolo(o, 39, 6, curso); }); q.linha(86, 88, 96, 110, 20);
    const ja = gente(q, ap, { bracos: [[-64, -80], [40, 60]], rosto: { vira: -2, olha: 0, expr: 'riso', fala: t % 6 < 3 } }, 134, 148); const [x, y] = ja.maos[0]; objeto(q, x - 14, y - 9, 20, 16, (o) => { o.ret(0, 0, 20, 16, 26); o.ret(2, 2, 16, 5, 6); escrever(o, 4, 9, '100', 19); }); const j = gente(q, e.eu, { bracos: [[-30, 40], [60, 84]], rosto: { vira: 1, olha: 1, expr: 'susto' } }, 92, 153); cartao(q, j.maos[1][0] - 3, j.maos[1][1] - 7); gota(q, j.cabeca[0] - 12, j.cabeca[1] - 6, t);
    toques.push(toque(papel, 134, 148, ja, 'Papel de trezentos gramas. Com verniz!'), toque('eu', 92, 153, j, curso === 'medicina' ? 'Eu tirei cinco em ciências.' : curso === 'direito' ? 'Eu não ganho discussão nem em casa.' : 'Meu castelo de areia caiu.'), { x: 32, y: 60, w: 54, h: 32, fala: 'Nem o dentista tem um desses.' }); return toques;
  }
  if (e.escolha === 0) {
    const tia = alguem('a tia da consulta', 55, true, 'florido'); const primo = alguem('o primo do joelho', 13, false, 'camiseta'); const jt = gente(q, tia, { bracos: [[-30, 50], [70, 120]], rosto: { vira: 2, expr: 'riso' } }, 44, 146); cartao(q, jt.maos[1][0] - 4, jt.maos[1][1] - 8); mesa(28, 132, 52); q.ret(38, 127, 14, 5, 6); q.ret(40, 125, 10, 3, 18); q.ret(60, 124, 5, 8, 16);
    const jp = gente(q, primo, curso === 'medicina' ? { pernas: [[-4, 0], [70, 10]], bracos: [[-30, 40], [50, 20]], rosto: { vira: -2, expr: 'dor' } } : { bracos: curso === 'direito' ? [[-70, -165], [30, 40]] : [[-30, 40], [70, 120]], rosto: { vira: curso === 'direito' ? -2 : 2, expr: 'dor' } }, 142, 150);
    if (curso === 'medicina') q.ret(152, 130, 4, 4, 16); else if (curso === 'direito') { const [mx, my] = jp.maos[0]; objeto(q, mx - 10, my - 10, 15, 19, (o) => { o.ret(0, 0, 15, 19, 20); escrever(o, 1, 2, 'R$', 16); escrever(o, 9, 2, '!', 16); for (let i = 0; i < 3; i++) o.ret(2, 10 + i * 3, 11, 1, 4); }); } else { let [rx, ry] = [156, 60]; for (let i = 0; i < 9; i++) { const nx = rx + (i % 2 ? -4 : 5), ny = ry + 5; q.linha(rx, ry, nx, ny, 1); q.linha(rx + 1, ry, nx + 1, ny, 3); [rx, ry] = [nx, ny]; } } const j = gente(q, e.eu, { lado: 0, tronco: 12, bracos: [[-40, -150], [66, 60]], rosto: { vira: 2, olha: 1, expr: 'foco' } }, 106, 153); const ja = gente(q, ap, { bracos: [[-40, -165], [40, 165]], maosNoRosto: true, rosto: { vira: -1, olha: 0, expr: 'choro' } }, 174, 142, false, 9);
    toques.push(toque('', 44, 146, jt, 'Quinta, às três. Já anotei.'), toque('eu', 106, 153, j, curso === 'medicina' ? 'Hm. Hmm. Gelo.' : curso === 'direito' ? 'Hm. Hmm. Recorre.' : 'Hm. Hmm. Massa corrida.'), toque('', 142, 150, jp, (curso === 'medicina' ? 'Gelo? Só isso, {doutor}?' : curso === 'direito' ? 'E se eu perder, {doutor}?' : 'E se cair, {doutor}?').replace('{doutor}', e.eu.mulher ? 'doutora' : 'doutor')), toque(papel, 174, 142, ja, '(Não estou chorando. É a cebola.)')); return toques;
  }
  if (e.escolha === 1) {
    for (let i = 0; i < 20; i++) cartao(q, 30 + ((i * 29) % 126), 124 + ((i * 11) % 26), i % 4 !== 0); mesa(70, 126, 66); for (let i = 0; i < 5; i++) cartao(q, 110 + (i % 2), 118 - i * 2, true); const s = balanco(t, 1); const j = gente(q, e.eu, { bracos: [[-30, 60], [30 + s * 5, -50]], rosto: { vira: 0, olha: 1, expr: 'lingua' } }, 96, 142, false, 1); mesa(70, 128, 66); cartao(q, 92, 120, t % 12 > 5); q.linha(j.maos[1][0], j.maos[1][1], j.maos[1][0] - 4, j.maos[1][1] + 6, 16); balao(q, 96, 70, `${37 + (Math.floor(t / 6) % 60)} DE 100`, 16, 1);
    const ja = gente(q, ap, { bracos: [[-44, -130], [24, 20]], rosto: { vira: -2, olha: 1, expr: 'serio' } }, 160, 148); cartao(q, ja.maos[0][0] - 5, ja.maos[0][1] - 8, true); toques.push(toque('eu', 96, 142, j, 'Minha mão. Por que CEM?'), toque(papel, 160, 148, ja, '(Dobrou e pôs na carteira.)')); return toques;
  }
  mesa(62, 134, 66); for (let n = 0; n < 5; n++) for (let i = 0; i < 5 - n; i++) { const x = 68 + n * 5 + i * 11, y = 134 - (n + 1) * 10 + (t % 50 < 2 ? 1 : 0); q.linha(x, y + 9, x + 4, y, 6); q.linha(x + 1, y + 9, x + 5, y, 4); q.linha(x + 9, y + 9, x + 5, y, 6); q.ret(x + 1, y - 1, 10, 1, 26); }
  const j = gente(q, e.eu, { bracos: [[-30, 40], [100, 110]], rosto: { vira: 2, olha: 0, expr: 'foco' } }, 46, 152); cartao(q, j.maos[1][0], j.maos[1][1] - 5); objeto(q, 156, 62, 30, 70, (o) => { o.ret(0, 0, 30, 70, 11); o.ret(4, 5, 22, 26, 12); o.ret(3, 38, 3, 3, 19); }); const ja = gente(q, ap, { pernas: [[-4, 0], [34, 20]], bracos: [[-60, -150], [30, 40]], rosto: { vira: -2, olha: 0, expr: 'susto' } }, 144, 150); toques.push(toque('eu', 46, 152, j, 'Não respira. Ninguém respira.'), toque(papel, 144, 150, ja, '(Segurando a porta com o pé.)')); return toques;
};

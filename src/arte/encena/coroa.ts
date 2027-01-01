/** O dia em que a coroa pergunta: o juramento na mesa, e as três respostas (aceitar, ir embora, acabar com ela). */
import { ceu } from '../fora.ts';
import { escrever } from '../letras.ts';
import { RODAPE } from '../base.ts';
import { chao, objeto, parede } from '../moveis.ts';
import { Quadro } from '../quadro.ts';
import { balao } from './lugares.ts';
import { alguem, balanco, entre, gente, gota, toque, vai, type Cenario, type Toque } from './pecas.ts';

export const coroa = (q: Quadro, x: number, y: number): void => objeto(q, x - 10, y - 11, 21, 12, (o) => { o.ret(0, 6, 21, 6, 19); for (const i of [0, 5, 10, 15, 20]) { o.ret(Math.min(19, i), 1, 2, 6, 19); o.px(Math.min(20, i), 0, 20); } o.ret(0, 10, 21, 1, 18); for (const [i, c] of [[4, 27], [10, 16], [16, 27]] as const) o.ret(i, 7, 2, 2, c); });
/** O salão do Palácio, com a sacada aberta para a multidão. */
function salaoDaSacada(q: Quadro, t: number, festa: boolean): void {
  parede(q, RODAPE, 'lisa', 16, 15); for (const x of [14, 176]) q.ret(x, 20, 10, RODAPE - 20, 6);
  objeto(q, 52, 30, 96, RODAPE - 30, (o) => { const f = new Quadro(90, RODAPE - 33); ceu(f, 52, t, false, 'claro'); for (let k = 0; k < 3; k++) for (let i = 0; i < 12; i++) { const y = 46 + k * 7 - (festa && (i + k + (t >> 1)) % 4 === 0 ? 2 : 0); f.elipse(i * 8 + (k % 2) * 4, y, 3, 3, [8, 10, 12, 13][(i * 3 + k) % 4]!); f.ret(i * 8 - 3 + (k % 2) * 4, y + 3, 7, 7, [16, 27, 19, 23, 31][(i * 2 + k) % 5]!); if (i % 4 === k) { const b = (t >> 2) % 2; f.ret(i * 8 + 3, y - 12, 1, 10, 12); f.ret(i * 8 + 4, y - 12 + b, 8, 5, 24); f.ret(i * 8 + 6, y - 11 + b, 4, 3, 19); } } o.ret(0, 0, 96, RODAPE - 30, 19); o.colar(f, 3, 3); });
  for (let x = 54; x < 148; x += 8) q.ret(x, RODAPE - 20, 3, 18, 6); q.ret(50, RODAPE - 22, 100, 3, 6);
  for (const d of [0, 1]) for (let j = 0; j < RODAPE - 24; j++) q.ret(d ? 148 - (j >> 4) : 42, 26 + j, 10 + (j >> 4), 1, j % 7 < 4 ? 15 : 17);
  q.ret(38, 23, 126, 4, 19); chao(q, RODAPE, 'marmore', 6, 5); q.ret(70, RODAPE, 60, 160 - RODAPE, 16); q.ret(70, RODAPE, 2, 160 - RODAPE, 19); q.ret(128, RODAPE, 2, 160 - RODAPE, 19);
}
function salaDePadaria(q: Quadro, t: number): void {
  parede(q, RODAPE, 'lisa', 20, 9); chao(q, RODAPE, 'ladrilho', 6, 5); objeto(q, 108, 62, 58, 14, (o) => { o.ret(0, 0, 58, 14, 16); escrever(o, 16, 4, 'PADARIA', 6); });
  objeto(q, 26, 78, 66, 22, (o) => { o.ret(0, 0, 66, 22, 11); o.ret(2, 2, 62, 18, 28); for (let i = 0; i < 7; i++) { o.ret(5 + i * 8, 10, 6, 7, 18); o.ret(6 + i * 8, 10, 4, 1, 20); } });
  objeto(q, 20, 112, 110, 42, (o) => { o.ret(0, 0, 110, 5, 10); o.ret(0, 5, 110, 37, 12); for (let i = 6; i < 110; i += 16) o.ret(i, 10, 12, 28, 11); });
  for (let i = 0; i < 2; i++) { const k = (t + i * 7) % 14; q.px(97 + (k >> 2), 100 - k, 5); }
}

export const aCoroaPergunta: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = []; const gala = { ...e.eu, roupa: e.eu.mulher ? 'gala' as const : 'terno' as const }; const conselheiro = alguem('conselheiro do palacio', 70, false, 'terno');
  if (e.quando === 'antes') {
    salaoDaSacada(q, t, true);
    const jc = gente(q, conselheiro, { lado: -1, tronco: -8, bracos: [[-64, -84], [20, 30]], rosto: { vira: -2, olha: 0, expr: 'serio', fala: t % 20 < 6 } }, 160, 152);
    const olha = t % 30 < 16; const j = gente(q, gala, { bracos: olha ? [[-20, 20], [20, -20]] : [[-50, -165], [20, -20]], maosNoRosto: !olha, rosto: { vira: olha ? 2 : -2, olha: olha ? 1 : 0, expr: olha ? 'susto' : 'dor' } }, 62, 153); gota(q, j.cabeca[0] + 12, j.cabeca[1] - 6, t);
    objeto(q, 88, 130, 48, 26, (o) => { o.ret(0, 0, 48, 4, 10); o.ret(0, 4, 48, 2, 19); o.ret(3, 6, 5, 20, 12); o.ret(40, 6, 5, 20, 12); }); q.ret(92, 127, 22, 3, 6); q.ret(94, 128, 14, 1, 3); objeto(q, 116, 125, 18, 6, (o) => { o.ret(0, 0, 18, 6, 30); o.ret(0, 0, 18, 2, 31); }); coroa(q, 125, 124);
    toques.push(toque('eu', 62, 153, j, '(E se eu sair pela cozinha?)'), toque('', 160, 152, jc, 'É só ler, jurar e acenar. Nessa ordem.'), { x: 108, y: 110, w: 32, h: 22, fala: 'Dois quilos e meio. Ninguém avisa.' }, { x: 56, y: 62, w: 88, h: 40, fala: 'Eles vieram ver você. Todos eles.' });
    return toques;
  }
  if (e.escolha === 0) {
    salaoDaSacada(q, t, true); const k = t % 44; const cai = k > 12 && k < 26;
    for (let j = 0; j < 30; j++) q.ret(70 + (j >> 1) - 14, 126 + j, 44 + (j >> 1), 1, j % 6 === 5 ? 15 : 17); for (let i = 0; i < 8; i++) q.ret(60 + i * 7, 153, 4, 3, i % 2 ? 6 : 1);
    const rei = { ...e.eu, roupa: 'realeza' as const }; const j = gente(q, rei, cai ? { lado: 1, tronco: 24, pernas: [[-30, -60], [40, 10]], bracos: [[-110, -130], [110, 130]], rosto: { vira: 2, olha: 1, expr: 'susto' } } : { bracos: [[-20, 20], [k > 26 ? 130 : 30, k > 26 ? 150 + balanco(t, 2) * 14 : 20]], rosto: { vira: 0, olha: 0, expr: k > 26 ? 'vergonha' : 'serio' } }, cai ? 102 : 98, 152);
    for (const [x, n] of [[38, 1], [164, 2]] as const) { const jg = gente(q, alguem(`guarda da coroa ${n}`, 34, n === 2, 'terno'), { maosNoRosto: k > 14, bracos: k > 14 ? [[-60, 168], [60, -168]] : [[-12, 10], [12, -10]], rosto: { vira: x < 90 ? 2 : -2, olha: 0, expr: k > 14 ? 'lingua' : 'serio' } }, x, 150); toques.push(toque('', x, 150, jg, n === 1 ? '(Não ri. Não ri. Não ri.)' : 'Viva… pff… viva a coroa!')); }
    if (t % 11 < 2) { const x = 62 + ((t * 7) % 70); q.elipse(x, 92, 4, 4, 20); q.elipse(x, 92, 2, 2, 6); }
    toques.push(toque('eu', 98, 152, j, 'O manto é três números maior.')); return toques;
  }
  if (e.escolha === 1) {
    salaDePadaria(q, t); const jp = gente(q, alguem('balconista da padaria', 52, true, 'cozinha'), { bracos: [[-40, 50], [60, 80]], rosto: { vira: 2, olha: 0, expr: 'sorriso', fala: t % 18 < 5 } }, 52, 128, false, 0);
    objeto(q, 20, 112, 110, 42, (o) => { o.ret(0, 0, 110, 5, 10); o.ret(0, 5, 110, 37, 12); for (let i = 6; i < 110; i += 16) o.ret(i, 10, 12, 28, 11); }); coroa(q, 82, 111); q.ret(68, 108, 10, 4, 6); q.ret(69, 106, 8, 2, 18);
    const bebe = t % 32 < 14; const j = gente(q, { ...e.eu, roupa: 'moletom' }, { lado: -1, bracos: [[bebe ? -70 : -50, bebe ? -150 : -84], [20, 30]], maosNoRosto: bebe, rosto: { vira: -2, olha: 0, pisca: bebe, expr: 'sorriso' } }, 142, 154); const [x, y] = j.maos[0]; objeto(q, x - 5, y - 6, 9, 8, (o) => { o.ret(0, 0, 7, 8, 6); o.ret(0, 0, 7, 2, 12); o.ret(7, 2, 2, 4, 6); });
    toques.push(toque('eu', 142, 154, j, 'Com leite. E ninguém em pé quando eu chego.'), toque('', 52, 120, jp, 'Meu bem, tira isso do balcão que vai pingar.'), { x: 70, y: 98, w: 26, h: 16, fala: 'Ficou de peso de guardanapo.' }); return toques;
  }
  // O Palácio vira museu: a coroa na redoma, a placa nova e a rua dividida.
  ceu(q, 110, t, false, 'claro'); objeto(q, 28, 52, 144, 72, (o) => { o.ret(0, 0, 144, 72, 20); o.ret(0, 0, 144, 5, 19); for (let i = 8; i < 140; i += 22) { o.ret(i, 24, 11, 18, 26); o.ret(i + 1, 25, 9, 8, 27); o.ret(i, 48, 11, 24, i > 50 && i < 80 ? 12 : 26); } o.ret(30, 8, 84, 13, 1); escrever(o, 52, 12, 'MUSEU', 19, 2); });
  q.ret(0, 122, 200, 38, 5); for (let x = 0; x < 200; x += 18) q.ret(x, 122, 1, 38, 4); q.ret(0, 122, 200, 2, 6);
  const k = entre(t, 4, 30); for (const [x, n, pro] of [[36, 1, true], [58, 2, true], [146, 3, false], [168, 4, false]] as const) { const p = (t + n * 3) % 8 < 4; const ja = gente(q, alguem(`povo do museu ${n}`, 26 + n * 9, n % 2 === 0, n % 2 ? 'camiseta' : 'florido'), pro ? { bracos: p ? [[-140, -165], [140, 165]] : [[-110, -140], [110, 140]], rosto: { vira: 2, olha: 0, expr: 'riso' } } : { bracos: [[-50, 60], [p ? 120 : 90, p ? 150 : 110]], rosto: { vira: -2, olha: 0, expr: 'raiva', fala: p } }, x, n % 2 ? 142 : 152); toques.push(toque('', x, n % 2 ? 142 : 152, ja, ['Herói! Assina aqui no meu título!', 'Domingo é de graça!', 'Traição! Minha avó tinha o prato da coroação!', 'E agora eu faço o quê com a caneca?'][n - 1]!)); }
  objeto(q, 92, 132, 20, 26, (o) => { o.ret(0, 0, 20, 4, 19); o.ret(2, 4, 16, 22, 15); }); q.ret(91, 111, 22, 21, 0); q.ret(92, 112, 20, 20, 28); coroa(q, 102, 130); q.linha(94, 118, 98, 113, 6);
  const j = gente(q, { ...e.eu, roupa: 'moletom' }, { bracos: [[-20, 20], [60, 100]], rosto: { vira: k < 1 ? 2 : t % 30 < 15 ? -2 : 2, olha: 0, expr: k < 1 ? 'serio' : 'sorriso' } }, Math.round(vai(112, 124, k)), 155); balao(q, 148, 92, 'FORA!', 16, 1); balao(q, 44, 92, 'VIVA!', 22, 1);
  toques.push(toque('eu', 124, 155, j, 'Era minha. Agora tem horário de visita.')); return toques;
};

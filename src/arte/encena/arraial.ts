/** Duas ações do ano, pela frase que a vida sorteou: o São João (primeiro o que se comeu, depois como a noite acabou) e o estudo para concurso (o método e o que ele faz com a casa). */
import { ceu } from '../fora.ts';
import { escrever } from '../letras.ts';
import { LUGARES } from '../lugares.ts';
import { chao, objeto } from '../moveis.ts';
import type { Quadro } from '../quadro.ts';
import { tem, type Palco } from './atos.ts';
import { banco, cad, calendario, casa, coz, em, fala, notas, papel, pratinho, qua, senta, tampo, telaGrande, type Passo } from './kit.ts';
import { balanco } from './pecas.ts';

type Comida = 'canjica' | 'pamonha' | 'milho' | 'bolo';
const comidaDe = (c: Palco): Comida => (tem(c.e, /canjica/) ? 'canjica' : tem(c.e, /pamonha/) ? 'pamonha' : tem(c.e, /bolo/) ? 'bolo' : 'milho');
/** A comida na mão ou no balcão; `acabou` é o que sobra dela. */
export function comida(q: Quadro, x: number, y: number, o: Comida, acabou = false): void {
  if (o === 'canjica') objeto(q, x - 7, y - 5, 14, 9, (b) => { b.ret(0, 2, 14, 3, 16); b.ret(2, 5, 10, 3, 16); b.ret(4, 8, 6, 1, 15); if (!acabou) { b.ret(1, 0, 12, 3, 20); b.px(4, 1, 10); b.px(8, 0, 10); b.px(10, 1, 10); } });
  else if (o === 'pamonha') objeto(q, x - 6, y - 8, 12, 14, (b) => { b.ret(1, 5, 10, 9, 23); b.ret(3, 6, 1, 8, 24); b.ret(7, 6, 1, 8, 24); if (acabou) { b.linha(1, 5, 0, 1, 23); b.linha(10, 5, 11, 1, 23); } else { b.ret(2, 1, 8, 5, 19); b.ret(3, 0, 6, 1, 20); } });
  else if (o === 'milho') objeto(q, x - 3, y - 14, 7, 20, (b) => { b.ret(1, 0, 5, 14, acabou ? 10 : 19); if (!acabou) for (let i = 1; i < 14; i += 2) { b.px(2, i, 20); b.px(4, i + 1 > 13 ? i : i + 1, 18); } b.ret(0, 12, 7, 4, 23); b.ret(3, 16, 1, 4, 11); });
  else objeto(q, x - 10, y - 8, 20, 12, (b) => { b.ret(0, 9, 20, 3, 5); if (!acabou) { b.ret(2, 1, 14, 8, 19); b.ret(2, 0, 14, 2, 10); } else { b.px(4, 8, 19); b.px(9, 8, 19); b.px(13, 8, 10); } });
}
/** O que já foi: os restos empilhados no balcão. */
const restos = (q: Quadro, x: number, y: number, o: Comida): void => { if (o === 'canjica') for (let i = 0; i < 4; i++) comida(q, x + (i % 2), y - i * 5, o, true); else if (o === 'bolo') for (let i = 0; i < 4; i++) comida(q, x + (i % 2) * 2, y - i * 3, o, true); else for (let i = 0; i < 4; i++) comida(q, x - 14 + i * 10, y, o, true); };
const DE_COMER: Record<Comida, readonly [string, string, string]> = {
  canjica: ['Tem canela no fundo. Preciso chegar ao fundo.', 'É a quinta tigela. Eu conto.', 'QUINTA!'],
  pamonha: ['Esta é de sal. A outra era de doce. Não vale.', 'Já desembrulhou quatro. Quer a palha também?', 'DE SAL!'],
  milho: ['Falta só um lado. Sempre falta um lado.', 'Cuidado, está quente! …Nem sentiu.', 'NHOC!'],
  bolo: ['Só uma lasquinha. Lasca grande também é lasca.', 'Era para a rua inteira, esse tabuleiro.', 'SÓ MAIS UM!'],
};
/** A barraca, a comida que o texto diz e a conta do que já se comeu. */
export const comendoNoArraial: Passo = (c) => {
  const o = comidaDe(c); const [eu, dona, grito] = DE_COMER[o]; LUGARES.arraial(c.q, c.e.ctx);
  em(c, 'dona da barraca do milho/52/f/cozinha', 126, 'cintura', c.t % 40 < 24 ? 'susto' : 'riso', dona, { y: 142 });
  objeto(c.q, 108, 124, 74, 30, (b) => { b.ret(0, 0, 74, 5, 10); b.ret(0, 5, 74, 25, 11); for (let i = 0; i < 74; i += 12) b.ret(i, 5, 6, 8, (i / 12) % 2 ? 19 : 16); });
  restos(c.q, o === 'canjica' || o === 'bolo' ? 150 : 154, 119, o); comida(c.q, o === 'canjica' || o === 'bolo' ? 171 : 176, 119, o);
  const j = em(c, 'eu', 78, [[-30, 50], [40, 152 + balanco(c.t, 1) * 8]], 'riso', eu, { roupa: 'roca', vira: 2 });
  comida(c.q, j.maos[1][0] + 2, j.maos[1][1] + 2, o); if (c.t % 24 > 10) fala(c, 84, 66, grito, 16);
};
export const sanfoneiro = (c: Palco, x: number, y: number, frase: string, sono = false): void => { const s = em(c, 'sanfoneiro do arraial/55/m/roca', x, [[-50, 84], [50, -84]], sono ? 'sono' : 'riso', frase, { y, ...(sono ? { tronco: 8 } : {}) }); const a = 24 + Math.round(Math.sin(c.t / (sono ? 9 : 3)) * 5); objeto(c.q, Math.round(s.cabeca[0] - a / 2), s.maos[0][1] - 9, a, 17, (b) => { b.ret(0, 0, a, 17, 16); for (let i = 5; i < a - 5; i += 2) b.ret(i, 1, 1, 15, 6); b.ret(1, 2, 3, 13, 6); }); };
/** Como a noite acabou: na quadrilha, no forró ou de manhã. */
export const fimDoArraial: Passo = (c) => {
  const { q, t, e } = c;
  if (tem(e, /quadrilha/)) {
    LUGARES.arraial(q, e.ctx); em(c, 'quem marca a quadrilha/47/m/roca', 34, 'alto', 'riso', 'Olha a cobra! …É mentira!', { y: 142 }); fala(c, 46, 64, t % 30 < 15 ? 'OLHA A CHUVA!' : 'É MENTIRA!', 26);
    const eu = em(c, 'eu', 86, 'da', 'susto', 'Espera. Eu sou a NOIVA?', { roupa: 'roca', olha: 0 }); for (const l of [-1, 1]) for (let y = 0; y < 26; y++) { const w = 3 + (y >> 2); q.ret(eu.cabeca[0] + (l < 0 ? -12 - w : 13), eu.cabeca[1] - 7 + y, w, 1, y % 5 === 4 ? 5 : 6); } for (const d of [-6, 0, 6]) q.elipse(eu.cabeca[0] + d, eu.cabeca[1] - 15, 2, 2, d ? 31 : 19);
    em(c, 'par da quadrilha//x/roca', 122, 'dae', 'riso', 'Quem faltou era a noiva. Sorri, que tem foto.', { olha: 0 });
    em(c, 'padre de mentirinha/50/m/luto', 164, 'le', 'foco', 'Aceita? Anda, que a fogueira apaga.', { y: 148 }); papel(q, 164, 124, 14, 10, 20); return;
  }
  if (tem(e, /sanfona/)) {
    ceu(q, 104, t, false, 'tarde'); chao(q, 104, 'terra', 11, 10);
    for (let i = 0; i < 12; i++) { const y = 62 + Math.round(Math.sin((i / 11) * Math.PI) * 8); q.ret(i * 17, y, 17, 1, 0); for (let k = 0; k < 6; k++) q.ret(i * 17 + 5 + (k >> 2), y + 1 + k, 7 - (k >> 1), 1, [16, 19, 23, 26, 31][i % 5]!); }
    for (let i = 0; i < 3; i++) q.elipse(98 + Math.round(Math.sin(t / 7 + i) * 3), 100 - i * 9 - (t % 9), 3 + i, 2 + i, 4); for (const [a, b] of [[-11, 11], [11, -11]] as const) q.linha(98 + a, 116, 98 + b, 109, 1); q.ret(90, 114, 16, 2, 2);
    sanfoneiro(c, 142, 150, 'Esta… é a saideira. Já foram… quatro.', true); em(c, 'quem varre a praça/61/f/polo', 176, [[-50, 30], [-30, 40]], 'serio', 'São cinco e meia. Da MANHÃ.', { y: 142 }); q.linha(163, 118, 156, 146, 12); q.ret(151, 145, 9, 4, 19);
    banco(c, 34, 62); senta(c, 'eu', 52, 'joelho', 'sono', 'Só mais uma… a saideira…', { roupa: 'roca' }); senta(c, 'amigo', 80, t % 30 < 15 ? 'alto' : 'joelho', 'riso', 'De novo! DE NOVO!', { roupa: 'roca' }); notas(q, 122, 100, t, 1); return;
  }
  LUGARES.arraial(q, e.ctx); sanfoneiro(c, 34, 142, 'Essa é para quem comeu demais!'); notas(q, 54, 96, t, 19); const g = balanco(t, 2);
  c.p('eu', { ...e.eu, roupa: 'roca' }, { lado: 1, tomba: g * 3, pernas: [[g * 20, 0], [-g * 14, 0]], bracos: [[60, 90], [76, 88]], rosto: { vira: 2, olha: 1, expr: t % 24 < 12 ? 'dor' : 'riso' } }, 88 + g * 3, 153, 'Devagar. Tem milho, tem bolo… está tudo aqui dentro.');
  const par = e.quem('amor') ? 'amor' : 'amigo'; const ap = e.quem(par); if (ap) c.p(par, { ...ap, roupa: 'roca' }, { lado: -1, tomba: g * 3, pernas: [[-g * 14, 0], [g * 20, 0]], bracos: [[-76, -88], [-60, -84]], rosto: { vira: -2, expr: 'riso', fala: t % 12 < 6 } }, 122 + g * 3, 152, 'Dois para lá! …Esse era o meu pé.'); else em(c, 'par do forró//x/roca', 122, 'dae', 'riso', 'Dois para lá! …Esse era o meu pé.');
  for (const x of [76, 134]) q.trama(x + g * 4, 150, 14, 4, 10, 5);
};

const emBreve = (c: Palco, x: number, y: number): void => objeto(c.q, x, y, 40, 24, (b) => { b.ret(0, 0, 40, 24, 6); b.ret(0, 0, 40, 9, 26); escrever(b, 6, 2, 'EDITAL', 6); escrever(b, 3, 14, 'EM BREVE', 16); });
const linhaDoMapa = (q: Quadro, pontos: readonly (readonly [number, number])[]): void => { for (let i = 1; i < pontos.length; i++) { const [a, b] = pontos[i - 1]!; const [x, y] = pontos[i]!; q.linha(a, b, x, y, 16); } };
const FOLHAS: readonly (readonly [number, number, string, number])[] = [[30, 60, 'ART.5', 19], [66, 54, 'ART.37', 23], [108, 60, 'PRAZO', 27], [146, 54, 'CRASE', 31], [40, 84, 'LEI', 27], [126, 84, 'EXCETO', 19]];
/** O método: o mapa na parede, a aula acelerada ou a pilha de questões. */
export const estudandoParaConcurso: Passo = (c) => {
  const { q, t } = c;
  if (tem(c.e, /mapa mental/)) {
    qua(c); linhaDoMapa(q, [[45, 68], [81, 62], [123, 68], [161, 62], [141, 91], [55, 91], [45, 68]]); for (const [x, y, s, k] of FOLHAS) objeto(q, x, y, 30, 15, (b) => { b.ret(0, 0, 30, 15, k); escrever(b, 3, 5, s, 1); });
    em(c, 'eu', 92, [[-120, -140], [110, 140 + balanco(t, 2) * 10]], 'foco', 'A crase liga no artigo 37. Não me pergunta como.'); em(c, 'ad', 158, 'cintura', 'susto', 'Isso sai da parede depois? …Sai?'); return;
  }
  if (tem(c.e, /videoaula/)) {
    qua(c, true); telaGrande(c, 104, 56, 68, 52, 21, (b) => { b.elipse(20, 20, 7, 7, 9); b.ret(13, 11, 14, 5, 1); b.ret(12, 28, 17, 10, 26); b.ret(17, 23, 6, t % 2 ? 1 : 3, 15); escrever(b, 36, 12, 'ART.', 20); for (let i = 0; i < 4; i++) b.ret(36, 22 + i * 4, (t * 7 + i * 9) % 22, 1, 20); });
    objeto(q, 146, 90, 22, 13, (b) => { b.ret(0, 0, 22, 13, 16); escrever(b, 7, 4, '2X', 6); }); tampo(c, 54, 62); senta(c, 'eu', 82, [[-30, 50], [40, -50 + balanco(t, 1) * 14]], t % 30 < 20 ? 'foco' : 'susto', 'Pausa. Volta. Pausa. O que ele falou?', { alto: 18, vira: 2 }); papel(q, 92, 122, 20, 8); fala(c, 120, 44, 'PRINCÍPIOSDAADM', 1); return;
  }
  casa(c, 0); tampo(c, 46, 92); senta(c, 'eu', 84, [[-40, 150], [40, -50 + balanco(t, 1) * 8]], t % 40 < 28 ? 'foco' : 'raiva', '“Assinale a incorreta, EXCETO…” Exceto o QUÊ?', { alto: 18, olha: 1 }); for (const [x, n] of [[54, 7], [112, 10]] as const) for (let i = 0; i < n; i++) objeto(q, x + (i % 3), 119 - i * 4, 22, 4, (b) => { b.ret(0, 0, 22, 4, i % 4 === 3 ? 20 : 6); b.ret(0, 3, 22, 1, 5); });
  papel(q, 88, 121, 16, 9); calendario(c, 144, 58, 26, 'JUNHO'); fala(c, 96, 66, t % 24 < 12 ? 'LETRA C!' : 'OU E?', 26);
};
/** E a casa, depois de um ano disso. O edital continua para sair. */
export const concurseiroEmCasa: Passo = (c) => {
  const { q, t } = c;
  if (tem(c.e, /mapa mental/)) {
    casa(c, 0); emBreve(c, 24, 58); linhaDoMapa(q, [[89, 64], [131, 69], [163, 91]]); for (const [x, y, s, k] of [[74, 56, 'ART.5', 19], [116, 62, 'PRAZO', 27], [148, 84, 'LEI', 31]] as const) objeto(q, x, y, 30, 15, (b) => { b.ret(0, 0, 30, 15, k); escrever(b, 3, 5, s, 1); });
    em(c, 'eu', 62, 'aponta', 'riso', 'É só seguir a linha até o artigo 5º e virar à direita.'); const a = em(c, 'ad', 132, 'alto', 'susto', 'Eu só queria chegar à COZINHA.'); linhaDoMapa(q, [[163, 99], [a.cabeca[0] + 15, 122], [a.cabeca[0] - 15, 128], [a.cabeca[0] + 14, 135], [a.cabeca[0] - 13, 141], [76, 150]]); return;
  }
  if (tem(c.e, /videoaula/)) {
    coz(c); emBreve(c, 30, 58); em(c, 'eu', 72, [[-60 + balanco(t, 1) * 20, -90], [60 - balanco(t, 1) * 20, 90]], 'riso', 'Oitudobemtempãosaíagoravolteijá!', { vira: 2 }); fala(c, 110, 74, 'OITEMPÃO?TEM?', 16); em(c, 'ad', 134, 'rosto', 'susto', 'Respira. Você está em velocidade dois.'); return;
  }
  coz(c); emBreve(c, 30, 58); cad(c, 64); cad(c, 138, true); senta(c, 'eu', 68, [[-30, 50], [130, 165]], 'foco', 'Letra C: nenhuma das anteriores.', { alto: 18, olha: 0 }); senta(c, 'ad', 136, 'dae', 'serio', 'Café ou leite? É só café ou leite.', { alto: 18, olha: 0 }); tampo(c, 50, 102, 126, true); pratinho(q, 76, 125, 'pao'); pratinho(q, 126, 125, 'pao');
  objeto(q, 98, 112, 12, 14, (b) => { b.ret(0, 2, 12, 12, 16); b.ret(3, 0, 6, 3, 1); }); fala(c, 104, 72, t % 24 < 14 ? 'LETRA C!' : 'RECURSO!', 26);
};

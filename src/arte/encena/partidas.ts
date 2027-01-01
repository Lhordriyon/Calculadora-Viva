import { escrever } from '../letras.ts';
import { chao, objeto, parede } from '../moveis.ts';
import { posar, type Pose } from '../corpo.ts';
import { RODAPE } from '../base.ts';
import { arvore, carro, casinha, ceu } from '../fora.ts';
import type { Quadro } from '../quadro.ts';
import type { Aparencia } from '../gente.ts';
import { balao, camaDeLado, cozinha, naCadeira, quarto, relogioDeParede } from './lugares.ts';
import { LUGARES } from '../lugares.ts';
import { adulto, alguem, balanco, coracao, entre, gente, gota, sala, toque, vai, type Cenario, type Encenada, type Toque } from './pecas.ts';

const mesinha = (q: Quadro, x: number, y: number, w: number): void => objeto(q, x - (w >> 1), y, w, 26, (o) => { o.ret(0, 0, w, 4, 10); o.ret(0, 3, w, 2, 12); o.ret(4, 5, 3, 21, 3); o.ret(w - 7, 5, 3, 21, 3); });
/** O galpão e a traseira do caminhão, com as caixas que faltam. */
function galpao(q: Quadro, t: number, n: number): void {
  ceu(q, 96, t, false); casinha(q, 20, 110, 60, 5, 4, 3, false, 40, 'reto'); q.ret(30, 78, 40, 32, 3); for (let y = 80; y < 110; y += 4) q.ret(30, y, 40, 1, 2);
  q.ret(0, 108, q.w, 52, 4); q.ret(0, 108, q.w, 1, 1); for (let x = (t % 2) * 0; x < 200; x += 40) q.ret(x, 134, 22, 2, 6);
  // a traseira do caminhão, com as caixas
  objeto(q, 118, 70, 60, 72, (o) => { o.ret(0, 0, 60, 58, 26); o.ret(4, 4, 52, 50, 1); for (let i = 0; i < n; i++) { const x = 6 + (i % 3) * 16; const y = 38 - Math.floor(i / 3) * 16; o.ret(x, y, 15, 15, 10); o.ret(x, y, 15, 2, 9); o.ret(x + 6, y, 3, 15, 18); } o.ret(0, 56, 60, 5, 3); o.elipse(12, 65, 7, 6, 0); o.elipse(48, 65, 7, 6, 0); o.elipse(12, 65, 3, 3, 4); o.elipse(48, 65, 3, 3, 4); });
}
/** A lista dos aprovados, lida com a mão suja de graxa: o grupo apita, e a pergunta vem do chapa. */
export const listaNoCelular: Cenario = (q, e) => {
  const { t } = e; const suado: Aparencia = { ...e.eu, roupa: alguem('diaria', e.eu.idade, e.eu.mulher, 'regata').roupa, tinta: [5, 4] };
  const chapa = alguem('chapa do caminhao', 45, false, 'gasta'); const caixa = (x: number, y: number): void => objeto(q, x - 11, y - 14, 22, 15, (o) => { o.ret(0, 0, 22, 15, 10); o.ret(0, 0, 22, 2, 9); o.ret(9, 0, 4, 15, 18); });
  galpao(q, t, e.quando === 'antes' ? 5 : e.escolha === 0 ? 0 : 3); caixa(92, 155); let j: ReturnType<typeof posar>; let jc: ReturnType<typeof posar>;
  const tela = (x: number, y: number, c: number): void => objeto(q, x - 14, y - 20, 30, 40, (o) => { o.ret(0, 0, 30, 40, 1); o.ret(2, 3, 26, 33, 25); const d = (t >> 2) % 9; for (let i = 0; i < 4; i++) { const k = 5 + i * 9 - d; if (k >= 4 && k < 30) { o.ret(4, k, 18 + ((i * 5) % 5), 5, c); o.ret(6, k + 2, 9, 1, 25); } } });
  if (e.quando === 'antes') {
    j = naCadeira(q, suado, 92, 146, { bracos: [[-40, 100], [30, -60]], rosto: { vira: -1, olha: 1, expr: 'serio' } }, 4); tela(66, 108, 23);
    jc = gente(q, chapa, { lado: 1, tronco: 12, bracos: [[-30, 60], [40, 20]], rosto: { vira: 3, olha: 1, expr: 'serio', fala: t % 8 < 4 } }, 40, 153); if (t % 12 < 6) balao(q, 84, 72, 'PIM!', 26, 1);
    return [toque('eu', 92, 146, j, 'Dezenove. Passaram dezenove.'), toque('', 40, 153, jc, 'E você, passou em quê?'), { x: 52, y: 88, w: 30, h: 40, fala: '“MEDICINAAAA” “direito, gente!!” “kkkk eu”' }];
  }
  if (e.escolha === 0) {
    j = gente(q, suado, { bracos: [[-30, 90], [76, 70]], rosto: { vira: -2, olha: 1, expr: 'riso' } }, 92, 153); jc = gente(q, chapa, { bracos: [[-20, 20], [78, 84]], rosto: { vira: 3, expr: 'sorriso' } }, 44, 153);
    objeto(q, 62, 118, 16, 9, (o) => { o.ret(0, 0, 16, 9, 24); o.ret(2, 2, 12, 5, 23); o.ret(6, 3, 4, 3, 24); }); return [toque('eu', 92, 153, j, 'Com nota máxima em caixote.'), toque('', 44, 153, jc, 'É a bolsa. Não gasta com besteira.')];
  }
  if (e.escolha === 1) {
    j = naCadeira(q, suado, 96, 146, { bracos: [[-64, -80], [30, -60]], rosto: { vira: -2, olha: 1, expr: 'susto' } }, 4); objeto(q, 58, 100, 24, 32, (o) => { o.ret(0, 0, 24, 32, 1); o.ret(2, 3, 20, 25, 6); o.ret(4, 6, 16, 2, 26); o.ret(4, 11, 12, 1, 4); o.ret(4, 18, 16, 6, 23); if (t > 12) { o.ret(10, 17, 5, 6, 2); o.ret(11, 18, 3, 4, 3); } });
    jc = gente(q, chapa, { lado: 1, tronco: 8, bracos: [[-20, 30], t > 6 ? [70, 84] : [40, 60]], rosto: { vira: 3, olha: 1, expr: 'sorriso' } }, 36, 153); return [toque('eu', 96, 146, j, 'O senhor sujou a minha tela de futuro.'), toque('', 36, 153, jc, 'Aperta aí. “Inscrições.” Anda.')];
  }
  const ult = t > 30; j = naCadeira(q, suado, 92, 146, { bracos: [[-40, 100], [30, -60]], rosto: { vira: -1, olha: 1, expr: ult ? 'choro' : 'foco' } }, 4); tela(62, 108, ult ? 31 : 24);
  const n = Math.min(19, 1 + (t >> 1)); objeto(q, 116, 92, 26, 13, (o) => { o.ret(0, 0, 26, 13, 6); escrever(o, 5, 4, `${n}/19`.slice(0, 5), 27); }); jc = gente(q, chapa, { pernas: [[16, 0], [-16, 0]], bracos: [[-80, -96], [-84, -100]], lado: -1, tronco: 8, rosto: { vira: -2, expr: 'foco' } }, 30, 153); caixa(18, 130);
  return [toque('eu', 92, 146, j, ult ? '“A sua mesa ficou vazia, e eu olhei.”' : `Parabéns número ${n}. Com nome e curso.`), toque('', 30, 153, jc, 'Termina aí. Eu levo essa.')];
};
/** A sala da prova: as fileiras, o relógio que não perdoa e o fiscal. */
export const enem: Cenario = (q, e) => {
  const { t } = e;
  const toques: Toque[] = [];
  const fiscal = alguem('fiscal da prova', 51, false, 'social');
  const prova = (min: number): void => {
    parede(q, RODAPE, 'lisa', 6, 5); q.ret(0, 96, q.w, 20, 28); chao(q, RODAPE, 'ladrilho', 5, 4);
    objeto(q, 34, 56, 92, 34, (o) => { o.ret(0, 0, 92, 34, 11); o.ret(2, 2, 88, 30, 21); escrever(o, 32, 6, 'ENEM', 6, 2); escrever(o, 17, 22, 'SÓ CANETA PRETA', 19, 1); });
    relogioDeParede(q, 166, 72, min);
  };
  const sentado = (a: Aparencia, x: number, y: number, pose: Pose = {}): ReturnType<typeof posar> => naCadeira(q, a, x, y, { bracos: [[-30, 60], [44, 30 + balanco(t, 2) * 6]], rosto: { olha: 1, expr: 'foco' }, ...pose }, 14);
  const outros = (): void => { [[36, 'um'], [166, 'dois']].forEach(([x, k]) => { sentado(alguem(`candidato ${k}`, 18, k === 'um', 'camiseta'), x as number, 136); mesinha(q, x as number, 122, 36); q.ret((x as number) - 6, 120, 12, 3, 6); }); };
  if (e.quando === 'antes') {
    // A véspera, no quarto: a prova é no domingo, e a escolha é o que se faz até lá.
    quarto(q, e, true);
    objeto(q, 92, 62, 34, 30, (o) => { o.ret(0, 0, 34, 30, 6); o.ret(0, 0, 34, 8, 16); escrever(o, 9, 1, 'ENEM', 6, 1); for (let y = 11; y < 28; y += 6) for (let x = 3; x < 32; x += 6) o.ret(x, y, 4, 3, 5); for (const y of [17, 23]) { o.moldura(2, y - 1, 6, 5, 16, 16); } });
    const j = naCadeira(q, e.eu, 96, 152, { bracos: [[-46, 160], [44, 30 + balanco(t, 2) * 6]], maosNoRosto: true, rosto: { vira: 1, olha: t % 40 < 26 ? 1 : -1, expr: t % 40 < 26 ? 'foco' : 'susto' } }, 14);
    gota(q, j.cabeca[0] - 13, j.cabeca[1] - 8, t); mesinha(q, 108, 138, 76);
    ([[16, 30], [23, 24], [27, 34], [19, 26], [30, 30]] as const).forEach(([c, w], i) => objeto(q, 122 + ((i * 3) % 5), 133 - i * 6, Math.min(w, 24), 6, (o) => { o.ret(0, 0, 34, 6, c); o.ret(0, 1, 3, 4, 6); }));
    objeto(q, 92, 133, 22, 6, (o) => { o.ret(0, 0, 22, 6, 6); for (let y = 1; y < 6; y += 2) o.ret(2, y, 17, 1, 4); });
    q.linha(j.maos[1][0], j.maos[1][1], j.maos[1][0] - 4, j.maos[1][1] + 5, 0);
    toques.push(toque('eu', 96, 152, j, 'Domingo. Este domingo. O de agora.'), { x: 120, y: 104, w: 30, h: 36, fala: 'Cinco apostilas. Uma delas ainda no plástico.' }, { x: 92, y: 62, w: 34, h: 30, fala: 'Dois domingos circulados de vermelho.' });
    return toques;
  }
  const aprovado = (): void => {
    cozinha(q, e, false);
    objeto(q, 126, 62, 46, 86, (o) => { o.ret(0, 0, 46, 86, 5); o.ret(0, 0, 42, 86, 6); o.ret(0, 30, 46, 2, 3); o.ret(37, 14, 2, 11, 3); o.ret(37, 38, 2, 20, 3); });
    objeto(q, 129, 96, 34, 26, (o) => { o.ret(0, 0, 34, 26, 20); o.ret(0, 0, 34, 7, 23); escrever(o, 1, 1, 'FEDERAL', 6); escrever(o, 1, 11, e.eu.mulher ? 'APROVADA' : 'APROVADO', 21); o.ret(8, 20, 18, 1, 9); }); for (const [x, c] of [[131, 16], [159, 27]] as const) q.ret(x, 93, 4, 4, c);
  };
  const papelada = (): void => { for (let i = 0; i < 24; i++) { const y = 60 + ((t * 3 + i * 19) % 98); q.ret(24 + ((i * 41) % 150), y, 2, 2, [16, 19, 23, 27, 31][i % 5]!); } };
  if (e.escolha === 0) {
    if (t < 30) {
      quarto(q, e, true); relogioDeParede(q, 108, 72, 120 + t * 5);
      const pesca = t % 30 > 22;
      const j = naCadeira(q, e.eu, 72, 148, { bracos: [[-40, 160], [44, 30 + balanco(t, 1) * 8]], maosNoRosto: true, rosto: { vira: 1, olha: 1, pisca: pesca, expr: pesca ? 'sono' : 'foco' } });
      mesinha(q, 84, 130, 92);
      for (let i = 0; i < 6; i++) objeto(q, 40 + (i % 2), 126 - i * 5, 22, 5, (o) => { o.ret(0, 0, 22, 5, [16, 26, 23, 19, 30, 18][i]!); o.ret(2, 1, 18, 1, 6); });
      objeto(q, 112, 106, 15, 25, (o) => { o.ret(6, 8, 2, 15, 3); o.ret(2, 22, 11, 3, 2); o.ret(3, 0, 9, 4, 16); o.ret(1, 4, 13, 4, 16); o.ret(3, 8, 9, 2, 20); }); for (let k = 0; k < 14; k++) for (let x = -k; x <= k; x++) if ((x + k) % 2 === 0) q.px(119 + Math.round(x * 0.8), 117 + k, 20);
      objeto(q, 82, 126, 26, 6, (o) => { o.ret(0, 0, 26, 6, 6); o.ret(12, 0, 2, 6, 5); o.ret(2, 2, 8, 1, 26); o.ret(16, 2, 8, 1, 26); }); for (const x of [132, 142]) objeto(q, x, 143, 7, 8, (o) => { o.ret(0, 0, 7, 8, 6); o.ret(1, 0, 5, 1, 13); });
      toques.push(toque('eu', 72, 148, j, 'Mitocôndria. Mito… condria. Mi…'), { x: 38, y: 100, w: 26, h: 30, fala: 'O de cima é de química. O de baixo também.' });
      return toques;
    }
    if (e.certo) {
      aprovado(); papelada();
      const pulo = Math.abs(balanco(t, 1)) * 8; const { papel, ap } = adulto(e);
      const jm = gente(q, ap, { bracos: [[-150, -165], [150, 165]], rosto: { vira: 2, expr: 'choro' } }, 52, 150 - (pulo >> 1));
      const j = gente(q, e.eu, { bracos: [[-140, -165], [140, 165]], pernas: [[-24, 30], [24, -30]], rosto: { expr: 'riso' } }, 98, 152 - pulo);
      toques.push(toque('eu', 98, 152, j, 'PASSEI! EU PASSEI! LÊ DE NOVO!'), toque(papel, 52, 150, jm, 'Eu li doze vezes. Continua escrito.'), { x: 128, y: 94, w: 36, h: 30, fala: 'O ímã segura. Por enquanto, a família também.' });
      return toques;
    }
    quarto(q, e, true); camaDeLado(q, 26, 142, 84, 27);
    const come = t % 20 < 10;
    const j = posar(q, e.eu, { quadril: 20, pernasNaFrente: true, pernas: [[-26, 20], [26, -20]], bracos: [[-30, 84], come ? [44, 166] : [40, 40]], maosNoRosto: come, rosto: { vira: 1, olha: 1, expr: come ? 'serio' : 'choro' } }, 76, 146);
    objeto(q, 62, 124, 22, 15, (o) => { o.ret(0, 3, 22, 12, 31); o.ret(0, 3, 22, 3, 6); o.ret(2, 0, 18, 3, 13); o.ret(5, 9, 12, 3, 6); });
    const [x, y] = j.maos[1]; q.linha(x, y, x - 1, y - 6, 4); if (come) q.ret(x - 3, y - 9, 4, 3, 13);
    objeto(q, 110, 74, 40, 52, (o) => { o.ret(0, 0, 40, 52, 1); o.ret(2, 3, 36, 44, 6); escrever(o, 6, 8, 'NOTA', 2, 1); escrever(o, 6, 17, '731', 16, 2); escrever(o, 5, 32, 'CORTE', 2, 1); escrever(o, 6, 40, '734', 2, 1); }); for (let i = 0; i < 4; i++) q.ret(118 + i * 9, 144 + (i % 2) * 4, 5, 4, 6);
    toques.push({ x: 60, y: 90, w: 32, h: 58, quem: 'eu', fala: 'Três. Pontos. TRÊS. (Abre outro pote.)' }, { x: 110, y: 74, w: 40, h: 52, fala: 'Uma questão. Aquela que você trocou.' });
    return toques;
  }
  if (e.escolha === 1) {
    if (e.certo) {
      aprovado(); papelada();
      const { papel, ap } = adulto(e);
      const jm = gente(q, ap, { lado: 1, bracos: [[30, 60], [100, 110]], rosto: { vira: 3, expr: 'susto' } }, 52, 150);
      const j = gente(q, e.eu, { bracos: [[-70, -120], [70, 120]], rosto: { vira: t % 30 < 15 ? -2 : 2, expr: t % 30 < 15 ? 'vergonha' : 'riso' } }, 98, 152);
      toques.push(toque('eu', 98, 152, j, 'Não me pergunta. Eu chutei tudo na C.'), toque(papel, 52, 150, jm, 'Liga lá. Devem ter trocado o nome.'));
      return toques;
    }
    prova(1080); outros();
    const jf = gente(q, fiscal, { lado: -1, tronco: -16, bracos: [[-40, -50], [-60, -70]], rosto: { vira: -3, olha: 1, expr: 'serio' } }, 146, 150);
    const acorda = t > 26;
    const j = naCadeira(q, e.eu, 98, 154, acorda ? { bracos: [[-120, -150], [120, 150]], rosto: { vira: 2, expr: 'susto' } } : { queixo: [0, 9], bracos: [[-50, 84], [50, -84]], rosto: { olha: 1, pisca: true, expr: 'sono' } }, 14);
    mesinha(q, 98, 138, 62);
    const [x, y] = jf.maos[1]; objeto(q, x - 15, y - 1, 20, 9, (o) => { o.ret(0, 0, 20, 9, 20); for (let i = 2; i < 8; i += 2) o.ret(2, i, 15, 1, 3); });
    if (!acorda) for (let i = 0; i < 3; i++) { const v = (t + i * 8) % 24; escrever(q, 110 + i * 4 + (v >> 2), 108 - v, 'Z', 26, 1 + (v > 12 ? 1 : 0)); } else balao(q, 70, 95, 'HÃ?', 16, 1);
    toques.push(toque('eu', 98, 154, j, acorda ? 'JÁ? Mas eu só fechei um olho!' : '(Sonha com um xis enorme.)'), toque('', 146, 150, jf, 'Tempo esgotado. Bom dia.'));
    return toques;
  }
  if (e.escolha === 2) {
    galpao(q, t, Math.max(1, 9 - Math.floor(t / 20)));
    const p = balanco(t, 2); const x = Math.round(78 + Math.cos(t / 9) * 22); const d = Math.sin(t / 9) >= 0 ? -1 : 1;
    const suado = { ...e.eu, roupa: alguem('diaria', e.eu.idade, e.eu.mulher, 'regata').roupa, tinta: [5, 4] as const };
    const j = gente(q, suado, { lado: d, tronco: d < 0 ? 8 : 4, pernas: [[24 * p, 0], [-24 * p, 0]], bracos: d < 0 ? [[-80, -96], [-84, -100]] : [[20 * p, 20], [-20 * p, 20]], rosto: { vira: 2 * d, expr: d < 0 ? 'foco' : 'sorriso' } }, x, 154);
    if (/boné/.test(e.resultado ?? '')) { const [hx, hy] = j.cabeca; objeto(q, hx - 11, hy - 15, 22, 9, (o) => { o.elipse(11, 8, 10, 8, 26); o.ret(1, 7, 20, 2, 25); }); objeto(q, d > 0 ? hx + 6 : hx - 16, hy - 8, 11, 3, (o) => o.ret(0, 0, 11, 3, 25)); }
    if (d < 0) { const [mx, my] = j.maos[1]; objeto(q, mx - 15, my - 13, 18, 16, (o) => { o.ret(0, 0, 18, 16, 10); o.ret(0, 0, 18, 2, 9); o.ret(7, 0, 4, 16, 18); }); }
    gota(q, j.cabeca[0] - 13 * d, j.cabeca[1] - 6, t);
    const jc = gente(q, alguem('chapa do caminhao', 45, false, 'gasta'), { bracos: [[-38, 52], [150, 170]], rosto: { vira: 1, expr: 'riso' } }, 36, 150);
    toques.push(toque('eu', x, 154, j, 'Diária paga no fim do dia. Sem redação.'), toque('', 36, 150, jc, 'Dobra o joelho, que a coluna é uma só!'), { x: 118, y: 70, w: 60, h: 60, fala: 'Faltam quarenta e duas.' });
    return toques;
  }
  const quemAssina = e.quem('pai') ? 'pai' : 'mae';
  const ap = e.quem(quemAssina) ?? adulto(e).ap;
  if (t < 34) {
    sala(q, e, 120);
    const ja = naCadeira(q, ap, 72, 148, { bracos: [[-40, 160], [48, 30 + balanco(t, 2) * 5]], maosNoRosto: true, rosto: { vira: 1, olha: 1, expr: t < 18 ? 'dor' : 'serio' } });
    const j = gente(q, e.eu, { lado: -1, bracos: [[-44, 90], [-50, 84]], rosto: { vira: -3, olha: 1, expr: 'foco' } }, 146, 151);
    mesinha(q, 86, 130, 86);
    objeto(q, 84, 118, 36, 14, (o) => { o.ret(0, 0, 36, 14, 6); escrever(o, 3, 2, 'CONTRATO', 26); o.ret(3, 11, Math.min(22, t), 1, 0); }); objeto(q, 50, 121, 15, 11, (o) => { o.ret(0, 0, 15, 11, 2); o.ret(2, 1, 11, 3, 24); for (let i = 0; i < 6; i++) o.ret(2 + (i % 3) * 4, 5 + (i >> 1 > 1 ? 3 : (i / 3 | 0) * 3), 3, 2, 5); });
    toques.push(toque(quemAssina, 72, 148, ja, t < 18 ? 'Quarenta e oito parcelas. Quarenta e oito.' : 'Assinado. Não me agradece: se forma.'), toque('eu', 146, 151, j, 'Eu juro que vou a todas as aulas.'));
    return toques;
  }
  ceu(q, 96, t, false); objeto(q, 24, 60, 152, 52, (o) => { o.ret(0, 0, 152, 52, 6); for (let i = 0; i < 9; i++) for (const y of [14, 32]) { o.ret(4 + i * 17, y, 13, 14, 27); o.linha(6 + i * 17, y + 11, 13 + i * 17, y + 2, 28); } o.ret(0, 0, 152, 10, 16); escrever(o, 34, 3, 'FACULDADE PARTICULAR', 6); });
  q.ret(0, 110, q.w, 50, 23); q.ret(60, 110, 80, 50, 5); arvore(q, 40, 128, t, 'copa');
  objeto(q, 138, 104, 36, 42, (o) => { o.ret(0, 0, 36, 8, 16); for (let i = 0; i < 36; i += 8) o.ret(i, 0, 4, 8, 6); o.ret(2, 8, 32, 14, 20); o.ret(0, 22, 36, 20, 11); escrever(o, 4, 27, 'COXINHA', 6); escrever(o, 8, 34, '$ 19', 19); });
  const j = gente(q, e.eu, { bracos: [[-20, 20], [60, 150]], rosto: { vira: 2, olha: 1, expr: t % 40 < 20 ? 'riso' : 'susto' } }, 96, 152);
  const [x, y] = j.maos[1]; objeto(q, x - 3, y - 11, 8, 13, (o) => { o.ret(0, 0, 8, 13, 1); o.ret(1, 1, 6, 10, 28); }); for (let k = 1; k < 4; k++) if ((t >> 2) % 4 >= k) for (let a = -2; a <= 2; a++) q.px(x + 1 + Math.round(Math.sin(a * 0.35) * k * 4), y - 13 - Math.round(Math.cos(a * 0.35) * k * 4), 26);
  toques.push(toque('eu', 96, 152, j, 'Wi-fi pega até na grama! …dezenove reais?'), { x: 138, y: 104, w: 36, h: 42, fala: 'A coxinha vem com vista para o estacionamento.' });
  return toques;
};

/** “Oi. Seu pai.” A porta que se abre, a espera no degrau ou a resposta curta. */
export const paiVolta: Cenario = (q, e) => {
  const { t } = e;
  const toques: Toque[] = [];
  const pai = e.quem('pai') ?? alguem('pai que voltou', e.eu.idade + 27, false, 'polo');
  const telefone = (x: number, linhas: () => void): void => { objeto(q, x, 60, 58, 88, (o) => { o.ret(0, 0, 58, 88, 1); o.ret(3, 4, 52, 78, 28); o.ret(3, 4, 52, 12, 26); o.elipse(11, 10, 4, 4, 4); o.elipse(11, 8, 2, 2, 6); o.ret(9, 11, 5, 3, 6); escrever(o, 18, 7, 'NÚMERO ?', 6); }); linhas(); };
  const fala = (x: number, y: number, w: number, texto: string, minha = false): void => objeto(q, x, y, w, 11, (o) => { o.ret(0, 0, w, 11, minha ? 24 : 6); escrever(o, 3, 3, texto, minha ? 21 : 2); });
  if (e.quando === 'antes') {
    quarto(q, e); 
    telefone(100, () => { if (t > 6) fala(105, 82, 18, 'OI.'); if (t > 14) fala(105, 97, 49, 'E O SEU PAI'); if (t > 24 && t % 16 < 10) fala(105, 112, 18, '...'); });
    const j = gente(q, e.eu, { lado: 1, bracos: [[30, 90], [44, 120]], rosto: { vira: 2, olha: 1, expr: t > 14 ? 'susto' : 'serio' } }, 66, 152);
    toques.push(toque('eu', 66, 152, j, 'Quantos anos faz? Eu sei quantos.'), { x: 100, y: 60, w: 58, h: 88, quem: 'pai', fala: 'digitando… apagou… digitando…' });
    return toques;
  }
  if (e.escolha === 0) {
    ceu(q, 96, t, false, e.certo ? 'claro' : 'tarde'); casinha(q, 20, 128, 72, 20, 9, 16, false, 54); q.ret(0, 126, q.w, 34, 4); q.ret(0, 126, q.w, 2, 5); q.ret(0, 142, q.w, 18, 2);
    objeto(q, 46, 92, 22, 36, (o) => { o.ret(0, 0, 22, 36, 12); o.ret(2, 2, 18, 34, 11); o.ret(5, 5, 12, 10, 28); o.ret(16, 19, 2, 3, 19); });
    for (let x = 96; x < 200; x += 9) { q.ret(x, 102, 4, 25, 6); q.px(x + 1, 101, 6); } q.ret(94, 108, 106, 2, 6);
    if (e.certo) {
      const k = entre(t, 0, 20);
      const x = Math.round(vai(190, 128, k));
      const jp = gente(q, pai, { lado: -1, pernas: k < 1 ? [[16 * balanco(t, 1), 0], [-16 * balanco(t, 1), 0]] : [[-6, 0], [6, 0]], bracos: [[-54, -84], [-60, -88]], rosto: { vira: -3, olha: 1, expr: k < 1 ? 'serio' : t % 40 < 20 ? 'vergonha' : 'sorriso' } }, x, 148);
      const [bx, by] = jp.maos[1]; objeto(q, bx - 15, by - 10, 21, 12, (o) => { o.ret(0, 9, 21, 3, 6); o.ret(2, 2, 17, 7, 13); o.ret(2, 1, 17, 3, 31); o.ret(10, 0, 2, 2, 16); });
      const j = gente(q, e.eu, { lado: 1, bracos: k < 1 ? [[-10, 10], [20, 40]] : [[30, 60], [60, 84]], rosto: { vira: 3, olha: 0, expr: t > 30 ? 'sorriso' : 'serio' } }, Math.round(vai(66, 82, entre(t, 24, 40))), 148);
      if (t > 20 && t < 50) balao(q, 128, 72, 'DESCULPA', 26, 1);
      toques.push(toque('pai', x, 148, jp, 'Eu não sabia de que sabor você gosta. Trouxe de tudo.'), toque('eu', 78, 148, j, 'É de morango. Pode entrar.'));
      return toques;
    }
    relogioDeParede(q, 166, 72, 720 + t * 4);
    const j = naCadeira(q, e.eu, 72, 148, { bracos: [[-44, 158], [44, -158]], maosNoRosto: true, rosto: { vira: t % 50 < 30 ? 3 : 0, olha: t % 50 < 30 ? 0 : 1, expr: 'serio', pisca: t % 24 === 0 } }, 9);
    objeto(q, 54, 140, 36, 8, (o) => { o.ret(0, 0, 36, 8, 5); o.ret(0, 6, 36, 2, 3); });
    const c = (t * 4) % 300 - 60; carro(q, c, 156, 26, 25);
    toques.push(toque('eu', 72, 148, j, 'Aquele carro? …Não. Aquele? …Não.'), { x: 156, y: 62, w: 20, h: 20, fala: 'Era às duas.' });
    return toques;
  }
  if (t < 34) {
    quarto(q, e); telefone(100, () => { fala(105, 82, 18, 'OI.'); fala(117, 97, 37, e.eu.mulher ? 'OBRIGADA' : 'OBRIGADO', true); if (t > 12) fala(117, 112, 37, 'MAS NÃO.', true); });
    const j = gente(q, e.eu, { lado: 1, bracos: [[30, 90], [44, 120]], rosto: { vira: 2, olha: 1, expr: 'serio' } }, 66, 152);
    toques.push(toque('eu', 66, 152, j, '(Lê três vezes. Manda.)'));
    return toques;
  }
  quarto(q, e, true); camaDeLado(q, 26, 142, 60, 27);
  objeto(q, 92, 124, 26, 24, (o) => { o.ret(0, 0, 26, 3, 11); o.ret(2, 3, 22, 21, 12); o.ret(4, 7, 18, 7, 11); o.ret(11, 10, 4, 2, 19); }); objeto(q, 98, 121, 14, 4, (o) => { o.ret(0, 0, 14, 4, 1); });
  const j = gente(q, e.eu, { lado: 1, bracos: [[10, 20], [70, 110]], rosto: { vira: 3, olha: -1, expr: t % 50 < 30 ? 'serio' : 'sorriso' } }, 134, 152);
  toques.push(toque('eu', 134, 152, j, 'Tem coisa que não volta. E tudo bem.'), { x: 96, y: 118, w: 18, h: 10, fala: '(Virado para baixo. Não toca mais.)' });
  return toques;
};

/** A conversa que flui, a noite das luzinhas ou o “visualizado”. */
type LugarDoEncontro = 'bloco' | 'aniversario' | 'posto' | 'onibus' | 'casamento' | 'calcada';
/** Onde o texto diz que os dois se conheceram; pelo celular, a conversa é no celular. */
function lugarDoEncontro(texto: string): LugarDoEncontro | undefined {
  const comeco = texto.split('.')[0]!;
  return /bloquinho/.test(comeco) ? 'bloco' : /aniversário/.test(comeco) ? 'aniversario' : /posto|vacina/.test(comeco) ? 'posto' : /ponto de ônibus/.test(comeco) ? 'onibus' : /casamento|baile|festa/.test(comeco) ? 'casamento' : /aplicativo|celular|mensagem|marcado/.test(comeco) ? undefined : 'calcada';
}
/** Os dois no lugar em que se conheceram, com o assunto na mão. */
function conheceu(q: Quadro, e: Encenada, onde: LugarDoEncontro): Toque[] {
  const { t } = e; const par = e.quem('amor') ?? alguem('primeiro encontro', e.eu.idade, !e.eu.mulher, 'camiseta'); const fala = t % 32 < 16; const d = balanco(t, 3);
  const passinho = (x: number, a: Aparencia, i: number): void => { const k = balanco(t + i * 3, 2); gente(q, a, { pernas: [[14 * k, 0], [-14 * k, 0]], bracos: [[-130, -150 + 14 * k], [130, 150 + 14 * k]], rosto: { expr: 'riso' } }, x, 130 - Math.round(Math.abs(k) * 3), false, 8); };
  if (onde === 'bloco') {
    ceu(q, 110, t, false, 'quente'); for (const [x, c] of [[4, 31], [58, 20], [112, 28], [164, 23]] as const) casinha(q, x, 110, 44, c, 5, 15, false, 30);
    q.ret(0, 110, q.w, 50, 4); q.ret(0, 110, q.w, 2, 5); for (let i = 0; i < 17; i++) { const y = 62 + Math.round(Math.sin((i / 16) * Math.PI) * 9); q.ret(i * 12, y, 12, 1, 0); q.ret(i * 12 + 3, y + 1, 6, 6, [16, 19, 24, 27, 31][i % 5]!); }
    [[26, 'folia um'], [92, 'folia dois'], [166, 'folia tres']].forEach(([x, k], i) => passinho(x as number, alguem(k as string, 20 + i * 9, i % 2 === 0, (['florido', 'regata', 'listrada'] as const)[i]!), i));
    for (let i = 0; i < 46; i++) { const y = (i * 37 + t * 2) % 108; q.ret((i * 53 + Math.round(Math.sin(t / 5 + i) * 3)) % 200, 50 + y, 2, 2, [16, 19, 24, 27, 31, 6][i % 6]!); }
  } else if (onde === 'aniversario' || onde === 'casamento') {
    LUGARES.festa(q, e.ctx); if (onde === 'casamento') objeto(q, 84, 74, 32, 42, (o) => { o.ret(0, 34, 32, 8, 12); o.ret(4, 24, 24, 10, 6); o.ret(8, 14, 16, 10, 6); o.ret(4, 24, 24, 2, 31); o.ret(8, 14, 16, 2, 31); o.ret(12, 5, 3, 9, 1); o.ret(17, 5, 3, 9, 6); o.ret(12, 3, 3, 3, 9); o.ret(17, 3, 3, 3, 9); });
    passinho(26, alguem('convidado um', 44, true, 'florido'), 0); passinho(172, alguem('convidado dois', 50, false, 'social'), 1);
  } else if (onde === 'posto') {
    parede(q, RODAPE, 'lisa', 6, 5); q.ret(0, 88, q.w, 28, 28); chao(q, RODAPE, 'ladrilho', 5, 4); objeto(q, 20, 62, 46, 13, (o) => { o.ret(0, 0, 46, 13, 1); escrever(o, 5, 4, `SENHA ${40 + ((t >> 4) % 9)}`, 16); });
    for (const [x, i] of [[24, 0], [170, 1]] as const) naCadeira(q, alguem(`fila do postinho ${i}`, 66 - i * 30, i === 0, 'camiseta'), x, 132, { bracos: [[-20, 20], [20, -20]], rosto: { expr: 'sono' } });
  } else {
    ceu(q, 110, t, false); for (const [x, c] of [[8, 20], [64, 28], [146, 31]] as const) casinha(q, x, 112, 46, c, 5, 15, false, 30); q.ret(0, 112, q.w, 22, 5); q.ret(0, 134, q.w, 26, 3); for (let x = 0; x < 200; x += 36) q.ret(x, 150, 18, 2, 19);
    if (onde === 'onibus') { objeto(q, 44, 72, 112, 62, (o) => { o.ret(0, 0, 112, 6, 27); o.ret(4, 6, 3, 56, 3); o.ret(105, 6, 3, 56, 3); o.ret(14, 10, 84, 30, 28); }); objeto(q, 24, 64, 14, 70, (o) => { o.ret(6, 12, 2, 58, 3); o.ret(0, 0, 14, 13, 27); o.ret(3, 3, 8, 6, 6); o.ret(4, 9, 2, 2, 6); o.ret(9, 9, 2, 2, 6); }); }
  }
  const j = gente(q, e.eu, { bracos: [[-26, 40], fala ? [70 + d * 8, 110] : [24, -30]], rosto: { vira: 2, olha: 0, expr: fala ? 'riso' : 'vergonha', fala: fala && t % 6 < 3 } }, 76, 154);
  const jp = gente(q, par, { bracos: [fala ? [-24, 30] : [-70 - d * 8, -110], [26, -40]], rosto: { vira: -2, olha: 0, expr: fala ? 'sorriso' : 'riso', fala: !fala && t % 6 < 3 } }, 122, 154);
  if (t > 20 && t % 24 < 16) coracao(q, 99, 104 - ((t >> 1) % 10), 31);
  const F: Record<LugarDoEncontro, readonly [string, string]> = { bloco: ['A SUA FANTASIA É DE QUÊ?', 'O QUÊ? NÃO ESCUTO! VEM PRA CÁ!'], aniversario: ['Você conhece quem aqui?', 'Ninguém. Vim pelo bolo.'], posto: ['Qual é a sua senha?', 'A noventa e um. E a sua?'], onibus: ['Esse passa no centro?', 'Passa. Mas o próximo também.'], casamento: ['Você é de qual lado?', 'Do lado do salgado.'], calcada: ['Desculpa, você estava na fila?', 'Estava. Agora não tenho mais pressa.'] };
  return [toque('eu', 76, 154, j, F[onde][0]), toque('', 122, 154, jp, F[onde][1])];
}
export const namoro: Cenario = (q, e) => {
  const { t } = e;
  const toques: Toque[] = [];
  const casa = (noite: boolean): void => { if (e.eu.idade < 24) { quarto(q, e, noite); camaDeLado(q, 26, 142, 72, 26); } else { sala(q, e, 130); objeto(q, 26, 118, 74, 30, (o) => { o.ret(0, 0, 74, 22, 30); o.ret(0, 12, 74, 8, 31); o.ret(3, 22, 5, 8, 12); o.ret(66, 22, 5, 8, 12); }); } };
  const conversa = (linhas: readonly (readonly [string, boolean])[], n: number): void => {
    objeto(q, 110, 58, 60, 92, (o) => { o.ret(0, 0, 60, 92, 1); o.ret(3, 4, 54, 82, 28); o.ret(3, 4, 54, 11, 30); o.elipse(10, 9, 4, 4, 31); o.ret(8, 7, 2, 2, 16); o.ret(11, 7, 2, 2, 16); o.ret(8, 9, 5, 1, 16); o.ret(9, 10, 3, 1, 16); o.px(10, 11, 16); });
    linhas.slice(0, n).forEach(([s, minha], i) => { const w = s.length * 4 + 5; const x = minha ? 164 - w : 116; objeto(q, x, 77 + i * 13, w, 10, (o) => { o.ret(0, 0, w, 10, minha ? 24 : 6); escrever(o, 3, 3, s, minha ? 21 : 2); }); });
  };
  const eu = (pose: Pose): ReturnType<typeof posar> => posar(q, e.eu, { quadril: 20, pernasNaFrente: true, pernas: [[-26, 20], [26, -20]], ...pose }, 72, 146);
  const onde = e.quando === 'antes' ? lugarDoEncontro(e.texto ?? '') : undefined;
  if (onde) return conheceu(q, e, onde);
  if (e.quando === 'antes') {
    casa(true);
    const n = Math.min(4, 1 + Math.floor(t / 9));
    conversa([['LEMBRA?', false], ['DEPENDE', true], ['DE QUÊ?', false], ['DO SABOR', true]], n);
    if (n === 4 && t % 12 < 8) objeto(q, 116, 130, 18, 9, (o) => { o.ret(0, 0, 18, 9, 6); for (let i = 0; i < 3; i++) o.ret(4 + i * 4, 4 - ((t >> 1) % 3 === i ? 1 : 0), 2, 2, 3); });
    const j = eu({ bracos: [[-20, 110], [30, 120]], rosto: { vira: 2, olha: 1, expr: (t >> 3) % 3 ? 'riso' : 'vergonha' } });
    toques.push({ x: 56, y: 90, w: 32, h: 58, quem: 'eu', fala: '(Ri sozinh{o|a} para o telefone.)'.replace('{o|a}', e.eu.mulher ? 'a' : 'o') }, { x: 110, y: 58, w: 60, h: 92, fala: 'Três horas de conversa. Bateria: 4%.' }); void j;
    return toques;
  }
  if (e.escolha === 1) {
    casa(false); conversa([['E AÍ?', false], ['HAHA', true], ['HAHA O QUÊ?', false]], t > 14 ? 3 : 2);
    const j = eu({ bracos: [[-20, 20], [20, -20]], rosto: { vira: -3, olha: -1, expr: 'serio', pisca: t % 22 === 0 } });
    toques.push({ x: 56, y: 90, w: 32, h: 58, quem: 'eu', fala: '(Respondo amanhã. Ou nunca.)' }, { x: 110, y: 58, w: 60, h: 92, fala: 'Visto por último: agora mesmo.' }); void j;
    return toques;
  }
  if (!e.certo) {
    casa(true); conversa([['VAMOS SAIR?', true], ['OI?', true], ['ESQUECE', true]], Math.min(3, 1 + Math.floor(t / 20)));
    for (const k of [0, 4]) { q.linha(150 + k, 125, 152 + k, 127, 26); q.linha(152 + k, 127, 156 + k, 122, 26); }
    const j = eu({ bracos: [[-44, 160], [30, 120]], maosNoRosto: true, rosto: { vira: 2, olha: 1, expr: t % 40 < 24 ? 'vergonha' : 'choro' } });
    toques.push({ x: 56, y: 90, w: 32, h: 58, quem: 'eu', fala: 'Deve ter acabado a bateria. Há dois dias.' }, { x: 110, y: 58, w: 60, h: 92, fala: 'Visualizado.' }); void j;
    return toques;
  }
  const amor = e.quem('amor') ?? alguem('primeiro encontro', e.eu.idade, !e.eu.mulher, 'social');
  const diz = e.resultado ?? ''; const feira = /feira|pastel/.test(diz), pizza = /pizza/.test(diz), sorvete = /sorveteria/.test(diz);
  if (feira) {
    ceu(q, 104, t, false); q.ret(0, 104, q.w, 56, 4); for (let i = 0; i < 40; i++) q.ret((i * 47) % 200, 108 + ((i * 31) % 50), 4, 1, 3);
    for (const [x, c, f] of [[6, 16, 19], [72, 26, 23], [138, 22, 16]] as const) { q.ret(x + 2, 74, 2, 42, 12); q.ret(x + 54, 74, 2, 42, 12); objeto(q, x, 64, 58, 13, (o) => { for (let i = 0; i < 58; i += 8) { o.ret(i, 0, 8, 10, (i >> 3) % 2 ? 6 : c); o.ret(i + 1, 10, 6, 3, (i >> 3) % 2 ? 6 : c); } }); objeto(q, x + 2, 98, 54, 18, (o) => { o.ret(0, 6, 54, 12, 11); o.ret(0, 11, 54, 1, 12); for (let i = 0; i < 8; i++) o.elipse(5 + i * 6, 4, 3, 3, i % 2 ? f : f === 16 ? 15 : f - 1); }); }
  } else if (pizza || sorvete) {
    parede(q, RODAPE, 'listra', sorvete ? 31 : 20, sorvete ? 6 : 9); chao(q, RODAPE, 'ladrilho', sorvete ? 6 : 10, sorvete ? 28 : 11); q.ret(0, RODAPE - 3, q.w, 3, 6);
    objeto(q, 30, 60, 74, 22, (o) => { o.ret(0, 0, 74, 22, sorvete ? 26 : 16); o.ret(2, 2, 70, 18, sorvete ? 28 : 20); escrever(o, sorvete ? 7 : 11, 6, sorvete ? 'SORVETE' : 'RODÍZIO', sorvete ? 26 : 16, 2); });
    if (sorvete) { const d = alguem('musico da sorveteria', 31, false, 'listrada'); gente(q, d, { bracos: [[-30, 50], [50, -30 + balanco(t, 1) * 20]], rosto: { expr: 'riso', fala: t % 6 < 3 } }, 160, 136, false, 8); objeto(q, 146, 112, 28, 10, (o) => { o.elipse(7, 5, 6, 4, 11); o.ret(12, 4, 16, 2, 12); o.elipse(7, 5, 2, 1, 0); }); }
    else { const g = alguem('garcom do rodizio', 38, false, 'social'); const jg = gente(q, g, { lado: -1, bracos: [[-80, -130], [20, 30]], rosto: { vira: -2, expr: 'sorriso', fala: t % 8 < 4 } }, 164, 136, false, 8); objeto(q, jg.maos[0][0] - 13, jg.maos[0][1] - 5, 26, 6, (o) => { o.ret(0, 4, 26, 2, 4); o.ret(3, 0, 20, 4, 19); for (let i = 0; i < 4; i++) o.ret(5 + i * 5, 1, 2, 2, 16); }); }
  } else {
  ceu(q, 110, t, true); for (const [x, c] of [[14, 16], [62, 27], [150, 24]] as const) casinha(q, x, 112, 36, 30, 25, c, true, 26);
    q.ret(0, 110, q.w, 50, 2); for (let x = 0; x < 200; x += 20) q.ret(x, 128, 1, 32, 1); q.ret(0, 128, q.w, 1, 1);
    for (let i = 0; i < 14; i++) { const x = 20 + i * 12; const y = 66 + Math.round(Math.sin((i / 13) * Math.PI) * 12); q.linha(x, y, x + 12, 66 + Math.round(Math.sin(((i + 1) / 13) * Math.PI) * 12), 1); q.elipse(x, y + 3, 2, 3, (i + (t >> 3)) % 3 ? 19 : 20); }
  }
  const ri = t % 36 < 22; const perto = Math.round(entre(t, 20, 60) * 5);
  const j = naCadeira(q, e.eu, 72 + perto, 148, { bracos: [[-30, 60], [50, 130]], rosto: { vira: 3, olha: 0, expr: ri ? 'riso' : 'sorriso' } });
  const ja = naCadeira(q, amor, 128 - perto, 148, { bracos: ri ? [[-60, -150], [30, -60]] : [[-50, -84], [30, -60]], maosNoRosto: ri, rosto: { vira: -3, expr: ri ? 'riso' : 'sorriso' } });
  objeto(q, 78, 128, 44, 26, (o) => { o.ret(0, 0, 44, 5, 16); for (let i = 0; i < 44; i += 8) o.ret(i, 0, 4, 5, 6); o.ret(20, 5, 4, 19, 3); o.ret(13, 24, 18, 2, 3); });
  if (sorvete) for (const [x, c] of [[86, 31], [104, 13]] as const) objeto(q, x, 112, 9, 16, (o) => { o.elipse(4, 4, 4, 4, c); o.ret(1, 7, 7, 3, 28); o.ret(3, 10, 3, 4, 28); o.ret(1, 14, 7, 2, 28); });
  else if (pizza) objeto(q, 82, 121, 36, 7, (o) => { o.ret(0, 5, 36, 2, 4); for (const i of [3, 20]) { o.ret(i, 1, 13, 4, 19); o.ret(i, 1, 2, 4, 10); o.ret(i + 4, 2, 2, 2, 16); o.ret(i + 9, 2, 2, 2, 16); } });
  else objeto(q, 88, 121, 24, 8, (o) => { o.ret(0, 6, 24, 2, 4); o.ret(2, 1, 9, 5, 19); o.ret(13, 1, 9, 5, 19); o.ret(2, 1, 9, 1, 10); o.ret(13, 1, 9, 1, 10); });
  if (t > 24) { coracao(q, 100, 96 - ((t >> 1) % 8)); if (t > 40) coracao(q, 108, 104 - ((t >> 1) % 6), 31); }
  toques.push(toque('eu', 74, 148, j, 'E aí o cachorro comeu o convite. De verdade!'), toque('amor', 126, 148, ja, 'Conta de novo a parte do cachorro.'), { x: 86, y: 118, w: 28, h: 12, fala: 'Esfriou faz uma hora. Ninguém viu.' });
  return toques;
};

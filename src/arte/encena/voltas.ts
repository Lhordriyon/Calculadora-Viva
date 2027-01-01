import { corNova } from '../casa.ts';
import { arvore } from '../fora.ts';
import { objeto } from '../moveis.ts';
import { posar } from '../corpo.ts';
import { sorte, type Quadro } from '../quadro.ts';
import { chuva, frente } from './portao.ts';
import { adulto, alguem, balanco, caramelo, coracao, entre, gente, sala, toque, vai, type Cenario, type Toque } from './pecas.ts';

/** A mão aberta, de qualquer tamanho: a palma e os cinco dedos. */
export function mao(q: Quadro, x: number, y: number, k: number, cor: number, borda = -1): void {
  const dedos: readonly (readonly [number, number, number, number])[] = [[-5.2, -1, -9, -4.5], [-3.4, -4, -5, -11], [-0.6, -5, -0.8, -12.6], [2.2, -4.6, 3.4, -11.6], [4.4, -3, 7, -8.6]];
  const passe = (c: number, mais: number): void => {
    q.elipse(x, y, 5.6 * k + mais, 5.4 * k + mais, c);
    for (const [a, b, d, f] of dedos) for (let i = 0; i <= 12; i++) { const u = i / 12; q.elipse(x + (a + (d - a) * u) * k, y + (b + (f - b) * u) * k, 1.35 * k + mais, 1.35 * k + mais, c); }
  };
  if (borda >= 0) passe(borda, 1);
  passe(cor, 0);
}
const rolo = (q: Quadro, x: number, y: number, cor: number): void => { q.linha(x, y, x, y - 12, 12); q.linha(x + 1, y, x + 1, y - 12, 13); q.ret(x - 1, y - 15, 8, 2, 2); objeto(q, x - 7, y - 23, 16, 7, (o) => { o.ret(0, 0, 16, 7, cor); o.ret(0, 5, 16, 2, 4); }); };

/** O dia de pintar a sala: a mão de chocolate dos três anos reaparece na terceira demão. */
/** A cor que a sala tinha antes do dia de pintar. */
export const tintaVelha = (nivel: number): number => [10, 20, 23, 28, 8, 20, 4, 6, 6, 16][nivel] ?? 23;
export const maoNaParede: Cenario = (q, e) => {
  const { t } = e;
  const { papel, ap: mae } = adulto(e, ['mae', 'avo', 'pai']);
  const toques: Toque[] = [];
  const [nova] = corNova(e.ctx.nivel); e = { ...e, ctx: { ...e.ctx, pintada: false } };
  const pintada = (ate: number): void => { for (let x = 0; x < ate; x++) { const h = 20 + Math.round(sorte(Math.floor(x / 15), 'demao') * 9); q.ret(x, 0, 1, 110, nova); if (x >= ate - 3) q.ret(x, 0, 1, h + Math.round(sorte(x, 'borda') * 60) + 20, nova); } };
  const jornal = (): void => { for (const [x, y] of [[20, 120], [62, 128], [110, 122], [150, 131]] as const) { q.ret(x, y, 34, 11, 6); q.ret(x, y + 10, 34, 1, 4); for (let j = 2; j < 9; j += 2) q.ret(x + 3, y + j, 12, 1, 3); q.ret(x + 18, y + 2, 12, 6, 4); } for (const [x, y] of [[48, 130], [93, 126], [140, 128]] as const) q.ret(x, y, 3, 2, nova); };
  const lata = (x: number): void => objeto(q, x, 132, 16, 14, (o) => { o.ret(0, 0, 16, 14, 4); o.ret(0, 0, 16, 3, nova); o.ret(0, 5, 16, 5, 26); o.ret(3, 3, 2, 5, nova); });
  const marca = (k = 1): void => mao(q, 96, 88, 0.62 * k, 13);
  if (e.quando === 'antes') {
    sala(q, e, 0); pintada(128); jornal(); lata(30); marca();
    if ((t >> 2) % 3 === 0) for (const [i, j] of [[-12, -10], [12, -8], [0, -16]] as const) q.px(96 + i, 88 + j, 20);
    const jm = gente(q, mae, { lado: -1, bracos: [[-120, -150], [-20, -40]], rosto: { vira: -3, expr: 'susto', pisca: t % 29 === 0 } }, 138, 148);
    rolo(q, jm.maos[0][0], jm.maos[0][1], nova);
    for (let k = 0; k < 2; k++) { const v = (t + k * 9) % 18; if (v < 12) q.px(jm.maos[0][0] - 3 + k * 5, jm.maos[0][1] - 14 + v * 2, nova); }
    const j = gente(q, e.eu, { lado: 1, bracos: [[10, 30], [20, 40]], rosto: { vira: 3, olha: -1, expr: 'susto' } }, 62, 149);
    toques.push(toque(papel, 138, 148, jm, 'Três demãos. Três.'), toque('eu', 62, 149, j, 'Isso era… eu?'));
    return toques;
  }
  if (e.escolha === 0) {
    if (t < 30) {
      // de perto: a mão de agora em cima da mão dos três anos
      q.ret(0, 0, q.w, q.h, nova);
      for (let i = 0; i < 46; i++) q.ret(Math.floor(sorte(i, 'x') * 200), Math.floor(sorte(i, 'y') * 160), 6, 1, 27);
      const pele = 7 + e.eu.pele;
      const y = Math.round(vai(190, 124, entre(t, 2, 12)));
      const larga = t > 18 ? 1 : 0;
      if (larga) { mao(q, 100, 124, 2.15, 13); }
      else {
        mao(q, 100, 124, 2.15, 13);
        mao(q, 100, y, 4.1, pele, 0);
        q.ret(86, y + 20, 28, 70, 0); q.ret(87, y + 20, 26, 70, pele); q.ret(108, y + 20, 5, 70, pele + (e.eu.pele < 7 ? 1 : 0));
        for (const i of [-20, -2, 14]) q.ret(100 + i, y - 2, 1, 9, pele + (e.eu.pele < 7 ? 1 : 0));
      }
      if (larga) for (const [i, j] of [[-34, -30], [34, -24], [0, -46]] as const) { const b = (t >> 1) % 3; q.ret(100 + i - b, 124 + j, 1 + b * 2, 1, 20); q.ret(100 + i, 124 + j - b, 1, 1 + b * 2, 20); }
      toques.push({ x: 40, y: 50, w: 120, h: 100, quem: 'eu', fala: 'Cabia inteira na palma.' });
      return toques;
    }
    // a parede nova, com um quadrado velho no meio
    sala(q, e, 0); pintada(200);
    q.ret(82, 73, 28, 30, 255); // o pedaço que ninguém pintou
    q.ret(82, 73, 28, 30, tintaVelha(e.ctx.nivel)); q.ret(82, 73, 28, 1, 27); q.ret(109, 73, 1, 30, 27); marca();
    const jm = gente(q, mae, { lado: 1, bracos: [[70, 84], [20, 30]], rosto: { vira: -2, olha: -1, expr: 'sorriso', pisca: t % 25 === 0 } }, 70, 149);
    const j = gente(q, e.eu, { bracos: [[-10, -6], [146, 176]], rosto: { vira: -1, olha: -1, expr: 'riso' } }, 94, 150);
    coracao(q, 96, 62 - ((t >> 2) % 5));
    lata(150);
    toques.push(toque(papel, 70, 149, jm, 'Essa parede é sua. O resto é meu.'), toque('eu', 94, 150, j, 'Eu era pequen… eu era uma tangerina.'));
    return toques;
  }
  // a parede lisa: duas demãos, e os dois olhando para onde a mão estava
  sala(q, e, 0);
  if (t < 26) {
    pintada(150); marca();
    jornal(); lata(140);
    const sobe = Math.round(Math.sin(t / 2) * 9);
    const passou = entre(t, 4, 24);
    for (let i = 0; i < 24 * passou; i++) q.ret(84 + i, 74, 1, 28, i % 7 === 0 ? 27 : nova);
    const j = gente(q, e.eu, { lado: 1, bracos: [[140, 165], [130 + sobe, 170]], rosto: { vira: 3, olha: -1, expr: 'foco' } }, 84 + Math.round(18 * passou), 148);
    rolo(q, j.maos[1][0], j.maos[1][1], nova);
    toques.push(toque('eu', 90, 148, j, 'Pronto. Sumiu.'));
    return toques;
  }
  pintada(200);
  const jm = gente(q, mae, { rosto: { costas: true }, bracos: [[-16, 20], [16, -20]] }, 122, 147);
  const j = gente(q, e.eu, { rosto: { costas: true } }, 82, 149);
  lata(150);
  if (t % 40 > 20) { q.ret(96, 82, 2, 2, 27); q.ret(101, 82, 2, 2, 27); }
  toques.push(toque(papel, 122, 147, jm, 'Ficou bonito.'), toque('eu', 82, 149, j, 'Ficou.'));
  return toques;
};

/** Anos depois, na chuva: o caramelo de focinho branco no portão de quem dividia o pão com ele. */
export const carameloVelho: Cenario = (q, e) => {
  const { t } = e;
  const { papel, ap: dono } = adulto(e);
  const toques: Toque[] = [];
  const guardaChuva = (x: number, y: number): void => { q.linha(x, y, x, y - 24, 1); for (let i = -19; i <= 19; i++) { const h = Math.round(Math.sqrt(Math.max(0, 361 - i * i)) * 0.62); q.ret(x + i, y - 24 - h, 1, h, (Math.floor((i + 40) / 8) & 1) ? 16 : 17); q.px(x + i, y - 25 - h, 0); } q.ret(x - 19, y - 24, 39, 1, 0); };
  if (e.quando === 'antes') {
    frente(q, e, false, 1); cinza(q);
    caramelo(q, 84, 140, t % 40 < 20 ? 'deita' : 'senta', t, false, { velho: true });
    const j = gente(q, e.eu, { lado: -1, bracos: [[-10, -20], [-40, -150]], rosto: { vira: -3, olha: 1, expr: 'susto', pisca: t % 27 === 0 } }, 128, 141);
    guardaChuva(j.maos[1][0], j.maos[1][1]);
    chuva(q, t);
    toques.push(toque('eu', 128, 141, j, 'Você ainda vem aqui todo dia?'), { x: 64, y: 104, w: 40, h: 38, fala: 'Au. (Todo dia.)' });
    return toques;
  }
  if (e.escolha === 0) {
    sala(q, e);
    for (let j = 0; j < 20; j++) { const w = 62 - Math.abs(j - 10) * 1.6; q.ret(Math.round(96 - w), 130 + j, Math.round(w * 2), 1, j < 2 || j > 17 ? 15 : j % 5 === 0 ? 19 : 16); }
    const gira = t < 18;
    caramelo(q, gira ? 92 + Math.round(Math.sin(t / 2) * 14) : 92, 146, gira ? 'anda' : 'dorme', t, gira && Math.cos(t / 2) < 0, { velho: true });
    if (!gira && t % 16 < 10) { q.linha(116, 112 - (t % 16), 119, 112 - (t % 16), 6); q.linha(119, 112 - (t % 16), 116, 115 - (t % 16), 6); q.linha(116, 115 - (t % 16), 119, 115 - (t % 16), 6); }
    const j = gente(q, e.eu, { lado: 1, tronco: 20, quadril: 9, pernas: [[95, -35], [70, -30]], pernasNaFrente: true, bracos: [[56, 74], [66 + balanco(t, 2) * 6, 84]], rosto: { vira: 3, olha: 1, expr: 'sorriso' } }, 56, 147);
    objeto(q, j.maos[1][0] - 3, j.maos[1][1] - 3, 15, 9, (o) => { o.ret(0, 0, 15, 9, 27); o.ret(0, 2, 15, 1, 6); o.ret(0, 6, 15, 1, 6); });
    const jm = gente(q, dono, { lado: -1, bracos: [[-46, -70], [-40, -66]], rosto: { vira: -3, olha: 1, expr: 'sorriso' } }, 148, 144);
    objeto(q, jm.maos[1][0] - 12, jm.maos[1][1] - 2, 13, 7, (o) => { o.ret(0, 1, 13, 6, 16); o.ret(1, 0, 11, 2, 11); });
    toques.push(toque('eu', 56, 147, j, 'Três voltas. Ele contou.'), toque(papel, 148, 144, jm, 'Eu? Dar pão? Eu nunca dei pão. Deixa o pote aqui.'), { x: 70, y: 114, w: 46, h: 34, fala: 'Zzz…' });
    return toques;
  }
  if (t < 34) {
    frente(q, e, false, 1); cinza(q);
    const pano = (de: number, ate: number, alto: number, chao: number): void => { for (let x = de; x < ate; x++) { const u = (x - de) / (ate - de); const topo = Math.round(alto + (1 - Math.sin(Math.min(1, u * 1.15 + 0.12) * Math.PI)) * 14); for (let y = topo; y < chao; y++) q.px(x, y, x === de || x === ate - 1 || y === topo || y === chao - 1 ? 0 : (Math.floor((x + y) / 5) & 1) ? 26 : 27); } };
    pano(60, 126, 108, 142);
    const j = gente(q, e.eu, { pernasNaFrente: true, quadril: 5, pernas: [[-64, 30], [64, -30]], bracos: [[-24, 50], [30, -20]], rosto: { vira: 3, expr: 'sorriso' } }, 82, 141);
    caramelo(q, 112, 141, 'deita', t, true, { velho: true });
    // a ponta do mesmo cobertor por cima das costas dele
    pano(106, 134, 118, 138);
    chuva(q, t);
    toques.push(toque('eu', 82, 141, j, 'Chega mais pra cá. Não, mais.'), { x: 98, y: 110, w: 40, h: 34, fala: 'Hmpf.' });
    return toques;
  }
  frente(q, e, false, 1);
  const x = Math.round(vai(112, 156, Math.min(1, (t - 34) / 26)));
  caramelo(q, x, 142, 'anda', t, false, { velho: true });
  const j = gente(q, e.eu, { bracos: [[-20, 10], [150, 168 + balanco(t, 2) * 16]], rosto: { vira: 3, expr: 'sorriso' } }, 76, 140);
  objeto(q, j.maos[0][0] - 8, j.maos[0][1] - 1, 15, 17, (o) => { for (let y = 0; y < 17; y++) for (let i = 0; i < 15; i++) o.px(i, y, (Math.floor((i + y) / 4) & 1) ? 26 : 27); });
  toques.push(toque('eu', 76, 140, j, 'Bom trabalho!'), { x: x - 18, y: 106, w: 40, h: 38, fala: 'Au. (A padaria abre às seis.)' });
  return toques;
};
/** O dia fechado: o céu perde a cor, e a calçada molhada brilha. */
function cinza(q: Quadro): void {
  for (let y = 0; y < 112; y++) for (let x = 0; x < q.w; x++) if (q.ler(x, y) === 28) q.px(x, y, 4); else if (q.ler(x, y) === 27 && y < 60) q.px(x, y, 3);
  for (let i = 0; i < 14; i++) q.ret(Math.floor(sorte(i, 'px') * 190), 118 + Math.floor(sorte(i, 'py') * 24), 9, 1, 5);
}

/** A última fileira do ônibus da excursão, com a cicatriz do queixo de assunto. */
export const ultimaFileira: Cenario = (q, e) => {
  const { t } = e;
  const toques: Toque[] = [];
  const idade = e.eu.idade;
  const alguemEspecial = { ...alguem(`paixao do onibus ${e.ctx.semente}`, idade, !e.eu.mulher, 'moletom') };
  const todos = e.quando === 'depois' && e.escolha === 1 && t > 10;
  // a janela e a estrada passando
  q.ret(0, 0, q.w, q.h, 26);
  q.ret(0, 0, q.w, 30, 5); q.ret(0, 28, q.w, 3, 3);
  for (let k = 0; k < 4; k++) {
    const x = 4 + k * 50;
    q.moldura(x, 34, 46, 46, 28, 0);
    for (let i = 1; i < 45; i++) { const p = i + x + t * 2; const h = 10 + Math.round(Math.sin(p / 17) * 5 + Math.sin(p / 7) * 2); q.ret(x + i, 79 - h, 1, h, 23); q.ret(x + i, 79 - Math.round(h / 2), 1, Math.round(h / 2), 22); }
    const a = ((x * 3 - t * 9) % 260 + 260) % 260 - 20;
    if (a > 2 && a < 36) { const o = q.recorte(x, 34, 46, 46); arvore(o, a, 44, t, 'copa'); q.colar(o, x, 34); }
    q.ret(x + 22, 35, 2, 44, 0); q.ret(x + 2, 36, 6, 1, 6);
  }
  q.ret(0, 82, q.w, 3, 25); q.ret(0, 85, q.w, 40, 27); q.ret(0, 125, q.w, 35, 2); q.ret(0, 125, q.w, 2, 1);
  // o banco de trás, de ponta a ponta
  objeto(q, 6, 88, 188, 52, (o) => { o.ret(0, 0, 188, 52, 25); o.ret(0, 0, 188, 4, 26); for (let i = 0; i < 188; i += 47) { o.ret(i, 0, 1, 34, 1); for (let y = 8; y < 30; y += 7) for (let x = 5; x < 44; x += 8) o.px(i + x, y, 19); } o.ret(0, 34, 188, 8, 26); o.ret(0, 42, 188, 10, 1); });
  const sacode = t % 9 === 0 ? 1 : 0;
  const senta = (a: typeof e.eu, x: number, pose: Parameters<typeof gente>[2]) => posar(q, a, { quadril: 13, pernasNaFrente: true, pernas: [[-16, 0], [16, 0]], ...pose }, x, 146 - sacode);
  const curva = e.quando === 'depois' && e.escolha === 0 && t > 22;
  if (curva) {
    const jp = senta(alguemEspecial, 116, { tronco: -12, tomba: -5, queixo: [-5, 2], bracos: [[-12, 20], [10, -20]], rosto: { vira: -2, pisca: true, expr: 'sorriso' } });
    const j = senta(e.eu, 92, { bracos: [[-10, 30], [10, -24]], rosto: { vira: t % 22 < 11 ? 2 : 0, olha: -1, expr: t % 44 < 30 ? 'susto' : 'sorriso' } });
    for (const d of [-8, 7]) q.ret(j.cabeca[0] + d, j.cabeca[1] + 4, 3, 2, 17);
    coracao(q, 104, 66 - ((t >> 2) % 6));
    toques.push(toque('eu', 92, 146, j, '(Não respira. Não respira.)'), toque('', 116, 146, jp, 'Zzz. Meio-fio. Zzz.'));
  } else {
    const conta = e.quando === 'depois';
    const g = balanco(t, 2);
    const j = senta(e.eu, 86, conta ? { bracos: [[-100 - g * 14, -130], [100 + g * 14, 130]], rosto: { vira: todos ? 0 : 3, expr: e.escolha === 1 ? (t % 16 < 8 ? 'riso' : 'susto') : 'riso', fala: false } } : { bracos: [[-10, 30], [12, -24]], rosto: { vira: 3, expr: 'vergonha', pisca: t % 25 === 0 } });
    const jp = senta(alguemEspecial, 120, conta ? { bracos: [[-30, 150], [30, -150]], maosNoRosto: e.escolha === 1, rosto: { vira: -3, expr: e.escolha === 1 ? 'susto' : 'riso' } } : { lado: -1, tronco: -6, bracos: [[-10, 20], [-96, -98]], rosto: { vira: -3, expr: 'sorriso', pisca: t % 31 === 0 } });
    if (!conta && (t >> 2) % 3 < 2) for (const i of [0, 1, 2]) q.px(j.cabeca[0] + 9 + i, j.cabeca[1] + 2 - i * 2, 20);
    toques.push(toque('eu', 86, 146, j, conta ? (e.escolha === 1 ? 'E aí ele PUXOU A ESPADA!' : 'Aí eu vi o meio-fio chegando…') : 'Isso? Ah. Isso.'), toque('', 120, 146, jp, conta ? 'Mentira!' : 'Doeu?'));
  }
  const fala: readonly [string, number, boolean, number][] = [['excursao um', 24, true, 34], ['excursao dois', 158, false, 26]];
  for (const [nome, x, mulher] of fala) {
    const a = alguem(nome, idade, mulher, mulher ? 'camiseta' : 'regata');
    senta(a, x, todos ? { bracos: [[-20, 20], [20, -20]], rosto: { vira: x < 90 ? 3 : -3, expr: (t >> 3) % 2 ? 'susto' : 'riso' } } : { tomba: 3, rosto: { pisca: true, vira: x < 90 ? -2 : 2 } });
  }
  if (todos) {
    // o duelo que a história inventa, por cima das cabeças
    const s = Math.min(1, (t - 10) / 30);
    const w = Math.round(vai(34, 64, s));
    q.elipse(100, 74, (w >> 1) + 11, 15, 0); q.elipse(100, 74, (w >> 1) + 10, 14, 6); q.elipse(91, 90, 3, 2, 6);
    // quem conta, de capa e espada, e um rival a mais a cada curva
    const figura = (x: number, cor: number, capa: number, lado: 1 | -1): void => { const k = balanco(t + x, 1); q.elipse(x, 68, 3, 3, cor); q.ret(x - 4, 64, 9, 2, capa); q.ret(x - 2, 71, 5, 7, capa); q.ret(x - 2 - lado * 2, 72, 2, 6, capa); q.ret(x - 2, 78, 2, 5, 1); q.ret(x + 1, 78, 2, 5, 1); q.linha(x + lado * 3, 73, x + lado * 12, 70 + k * 4, 2); };
    figura(s < 1 ? 92 : 80, 9, 16, 1); for (let i = 0; i < (s < 0.5 ? 1 : s < 1 ? 2 : 3); i++) figura((s < 1 ? 110 : 102) + i * 9, 11, [1, 26, 30][i]!, -1);
  } else if (fala.length) toques.push({ x: 8, y: 90, w: 32, h: 50, fala: 'Zzz…' });
  return toques;
};

import { escrever } from '../letras.ts';
import { chao, objeto, parede } from '../moveis.ts';
import { posar } from '../corpo.ts';
import { RODAPE } from '../base.ts';
import { arvore, casinha, ceu } from '../fora.ts';
import type { Quadro } from '../quadro.ts';
import { cabeloDeTras, type Aparencia } from '../gente.ts';
import { balao, camaDeLado, escolar, naCadeira, patio, quarto, relogioDeParede } from './lugares.ts';
import { alguem, balanco, coracao, entre, gente, gota, grito, toque, vai, type Cenario, type Encenada, type Toque } from './pecas.ts';

const bola = (q: Quadro, x: number, y: number, r = 4): void => objeto(q, x - r, y - r, r * 2 + 1, r * 2 + 1, (o) => { o.elipse(r, r, r, r, 6); o.px(r, r, 1); o.px(r - 2, r + 1, 1); o.px(r + 2, r - 2, 1); });
const grandes = (e: Encenada): Aparencia[] => ['grande um', 'grande dois', 'grande tres'].map((k, i) => escolar(alguem(k, 14, i === 1, 'escolar'), e));
const comOculos = (a: Aparencia): Aparencia => ({ ...a, oculos: true });

/** Os óculos novos, os garotos maiores e quem olha para você. */
export const bullying: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = []; const eu = escolar(e.eu, e);
  const amigo = escolar(comOculos(e.quem('amigo') ?? alguem('amigo dos oculos', e.eu.idade, !e.eu.mulher, 'escolar')), e); const g = grandes(e);
  patio(q, e);
  if (e.quando === 'antes') {
    const ri = (i: number): number => Math.abs(balanco(t + i * 2, 1)) * 2;
    g.forEach((a, i) => { const x = [128, 152, 172][i]!; gente(q, a, { lado: -1, bracos: [i ? [-30, 50 + i * 20] : [-84, -90], [-20, 30]], rosto: { vira: -3, expr: 'riso' } }, x, 146 + (i % 2) * 6 - ri(i)); });
    const ja = gente(q, amigo, { queixo: [0, 2], bracos: [[-36, 90], [36, -90]], rosto: { vira: -3, olha: 0, expr: 'choro' } }, 96, 152);
    const j = gente(q, eu, { lado: 1, bracos: [[10, 20], [20, 40]], rosto: { vira: 3, expr: 'susto' } }, 46, 154);
    balao(q, 148, 74, (t >> 4) % 2 ? 'FUNDO DE GARRAFA!' : 'QUATRO OLHOS!', 16, 1);
    toques.push(toque('amigo', 96, 152, ja, '(Olha para você. Só para você.)'), toque('eu', 46, 154, j, '(Todo mundo está esperando eu fazer alguma coisa.)'), { x: 114, y: 88, w: 74, h: 64, fala: 'Ih, olha lá, chamou reforço?' });
    return toques;
  }
  if (e.escolha === 0) {
    const k = entre(t, 0, 20); const p = k < 1 ? balanco(t, 1) : 0; const x = Math.round(vai(20, 76, k));
    g.forEach((a, i) => gente(q, a, { queixo: [0, 2], bracosAtras: true, bracos: [[-10, 20], [10, -20]], rosto: { vira: i ? 2 : -1, olha: 1, expr: 'vergonha' } }, [128, 152, 172][i]!, 146 + (i % 2) * 6));
    const jp = gente(q, alguem('professora do recreio', 42, true, 'professor'), { lado: 1, pernas: [[18 * p, 0], [-18 * p, 0]], bracos: [[-40, -150], [86, 92 + balanco(t, 2) * 8]], rosto: { vira: 3, expr: 'raiva', fala: t % 6 < 4 } }, x + 14, 150);
    const ja = gente(q, amigo, { lado: -1, bracos: [[-10, 0], [10, 0]], rosto: { vira: -3, expr: 'serio' } }, 62 - 14, 156); const j = gente(q, eu, { bracos: [[-10, 20], [40, 160]], maosNoRosto: true, rosto: { vira: 2, olha: 1, expr: 'vergonha' } }, 28, 152);
    toques.push(toque('', x + 14, 150, jp, 'Os três. Na minha sala. AGORA.'), toque('amigo', 48, 156, ja, 'Valeu. …Achei que você vinha.'), toque('eu', 28, 152, j, 'Eu vim! Com a professora.'));
    return toques;
  }
  if (e.escolha === 1) {
    if (e.certo) {
      const k = entre(t, 12, 40); if (t < 30) grito(q, 78, 92, t);
      g.forEach((a, i) => { const p = balanco(t + i, 1); gente(q, a, k > 0 ? { lado: 1, tronco: 14, pernas: [[34 * p, 0], [-34 * p, 0]], bracos: [[-50 * p, 60], [50 * p, 60]], rosto: { vira: 3, expr: 'susto' } } : { bracos: [[-60, -140], [60, 140]], rosto: { vira: -2, expr: 'susto' } }, Math.round(vai([128, 150, 172][i]!, [205, 222, 236][i]!, k)), 146 + (i % 2) * 6); });
      const ja = gente(q, amigo, { lado: t > 40 ? -1 : 1, bracos: [[-30, 20], [30, 60]], rosto: { vira: t > 40 ? -3 : 3, expr: t > 40 ? 'riso' : 'susto' } }, 62, 148);
      const j = gente(q, eu, { lado: 1, tronco: t < 30 ? 10 : 0, pernas: [[-22, 0], [18, 0]], bracos: t < 30 ? [[-50, -70], [88, 92]] : [[-40, 60], [40, -60]], rosto: { vira: 3, expr: t < 30 ? 'raiva' : 'sorriso', fala: t < 30 } }, 94, 154);
      if (t < 30) balao(q, 126, 70, 'EI! LARGA!', 16, 2);
      toques.push(toque('eu', 94, 154, j, 'Minha perna está tremendo. Não conta para ninguém.'), toque('amigo', 62, 148, ja, 'Você é doid{o|a}. Obrigado.'.replace('{o|a}', e.eu.mulher ? 'a' : 'o')));
      return toques;
    }
    g.forEach((a, i) => gente(q, a, { lado: 1, bracos: [[-20, 20], [20, 30]], pernas: [[14 * balanco(t + i, 2), 0], [-14 * balanco(t + i, 2), 0]], rosto: { vira: 3, expr: 'riso' } }, Math.min(215, [140, 160, 178][i]! + (t >> 1)), 138 + (i % 2) * 5));
    const ja = naCadeira(q, amigo, 62, 152, { bracos: [[-40, 100], [66, 84]], rosto: { vira: 2, olha: 1, expr: 'sorriso' } }, 6);
    const j = naCadeira(q, eu, 100, 152, { bracos: [[-60, -80], [44, 160]], maosNoRosto: true, rosto: { vira: -2, olha: 0, expr: t % 40 < 22 ? 'dor' : 'sorriso' } }, 6); q.ret(j.pes[1][0] - 3, j.pes[1][1] - 9, 7, 5, 6); q.ret(j.pes[1][0], j.pes[1][1] - 8, 2, 3, 16);
    // o lanche partido ao meio, uma metade na mão de cada um, e a lancheira aberta no chão
    for (const [x, y] of [[ja.maos[1][0], ja.maos[1][1]], [j.maos[0][0], j.maos[0][1]]] as const) objeto(q, x - 5, y - 8, 11, 8, (o) => { o.ret(0, 0, 11, 3, 10); o.ret(0, 3, 11, 1, 23); o.ret(0, 4, 11, 1, 19); o.ret(0, 5, 11, 3, 11); });
    objeto(q, 72, 146, 20, 11, (o) => { o.ret(0, 3, 20, 8, 27); o.ret(0, 3, 20, 2, 28); o.ret(7, 0, 6, 3, 1); o.ret(8, 6, 4, 3, 19); });
    toques.push(toque('eu', 100, 152, j, 'A gente ganhou, né? …Mais ou menos.'), toque('amigo', 62, 152, ja, 'Metade é sua. Até o mês que vem.'), { x: 70, y: 142, w: 24, h: 16, fala: 'Queijo. Cortado bem no meio, com régua.' });
    return toques;
  }
  g.forEach((a, i) => gente(q, a, { bracos: [[-40, -80], [40, 80]], rosto: { vira: -2, expr: 'riso' } }, [126, 150, 172][i]!, 146 + (i % 2) * 6 - Math.abs(balanco(t + i, 1)) * 2));
  const j = gente(q, eu, { bracos: [[-40, 60], [40, -60]], rosto: { vira: t > 24 ? -3 : 2, expr: t > 24 ? 'vergonha' : 'riso' } }, 98, 152);
  const x = Math.round(vai(70, 30, entre(t, 6, 70))); const p = balanco(t, 3); const ja = gente(q, amigo, { lado: -1, queixo: [0, 2], pernas: [[14 * p, 0], [-14 * p, 0]], bracos: [[10, 10], [-10, -10]], rosto: { vira: -3, olha: 1, expr: 'choro' } }, x, 154); gota(q, ja.cabeca[0] - 6, ja.cabeca[1] + 4, t);
  toques.push(toque('eu', 98, 152, j, 'Era brincadeira. Era, não era?'), toque('amigo', x, 154, ja, '(Tirou os óculos. Guardou no bolso.)'));
  return toques;
};

/** O mural da escola, o sofá, o campinho e a raia quatro. */
export const esporte: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = [];
  if (e.quando === 'antes') {
    parede(q, RODAPE, 'lisa', 20, 9); q.ret(0, 98, q.w, 18, 26); chao(q, RODAPE, 'ladrilho', 5, 4);
    objeto(q, 46, 50, 108, 46, (o) => { o.ret(0, 0, 108, 46, 12); o.ret(3, 3, 102, 40, 10); });
    objeto(q, 54, 56, 42, 34, (o) => { o.ret(0, 0, 42, 34, 23); o.ret(0, 24, 42, 10, 6); escrever(o, 7, 27, 'FUTEBOL', 21); o.elipse(21, 12, 8, 8, 6); for (const [x, y] of [[21, 12], [15, 8], [27, 8], [17, 18], [25, 18]] as const) o.ret(x - 1, y - 1, 3, 3, 1); });
    objeto(q, 104, 58, 42, 34, (o) => { o.ret(0, 0, 42, 34, 27); o.ret(0, 24, 42, 10, 6); escrever(o, 5, 27, 'NATAÇÃO', 26); for (let i = 0; i < 3; i++) for (let x = 0; x < 42; x++) o.px(x, 15 + i * 3 + Math.round(Math.sin((x + t) / 3)), 28); o.elipse(16, 12, 4, 4, 10); o.ret(12, 7, 9, 3, 16); o.linha(20, 14, 31, 8, 10); });
    const olha = (t >> 5) % 3; const j = gente(q, e.eu, { bracos: [[-20, 20], [40, 130]], rosto: { vira: olha === 0 ? -2 : olha === 1 ? 2 : 0, olha: olha === 2 ? 1 : -1, expr: olha === 2 ? 'sorriso' : 'foco' } }, 100, 153);
    const [x, y] = j.maos[1]; objeto(q, x - 3, y - 10, 9, 13, (o) => { o.ret(0, 0, 9, 13, 1); o.ret(1, 1, 7, 10, [31, 19, 28][(t >> 2) % 3]!); }); if (t % 16 < 6) balao(q, x + 22, y - 24, 'PLIM!', 31, 1);
    toques.push(toque('eu', 100, 153, j, 'Futebol, natação ou só mais uma fase?'), { x: 54, y: 56, w: 42, h: 34, fala: 'Terça e quinta. Trazer chuteira e fôlego.' }, { x: 104, y: 58, w: 42, h: 34, fala: 'Trazer touca. A touca puxa o cabelo.' });
    return toques;
  }
  if (e.escolha === 0) {
    quarto(q, e, (t >> 5) % 2 === 1); relogioDeParede(q, 108, 72, 840 + t * 9); camaDeLado(q, 26, 146, 96, 26);
    const j = posar(q, e.eu, { quadril: 24, pernasNaFrente: true, pernas: [[-50, 40], [50, -40]], bracos: [[-30, 110], [30, -110]], rosto: { olha: 1, expr: (t >> 3) % 4 ? 'foco' : 'riso' } }, 76, 146);
    objeto(q, 67, j.maos[0][1] - 9, 19, 11, (o) => { o.ret(0, 0, 19, 11, 1); o.ret(2, 1, 15, 9, 27); const s = (t >> 1) % 12; o.ret(3 + s, 6, 3, 3, 16); o.ret(2, 9, 15, 1, 23); o.ret(13, 3, 3, 1, 19); });
    for (const [x, c] of [[104, 16], [116, 19], [128, 27]] as const) objeto(q, x, 148 + (x % 3), 11, 7, (o) => { o.ret(0, 0, 11, 7, c); o.ret(2, 2, 7, 2, 6); });
    if (t % 36 > 26) balao(q, 112, 92, 'FASE ' + (12 + (Math.floor(t / 36) % 9)), 23, 1);
    toques.push({ x: 58, y: 92, w: 36, h: 54, quem: 'eu', fala: 'Só mais uma. A de ontem também era só mais uma.' }, { x: 102, y: 146, w: 40, h: 12, fala: 'Salgadinho de bacon, de queijo e de arrependimento.' });
    return toques;
  }
  if (e.escolha === 1) {
    ceu(q, 84, t, false); q.ret(0, 80, q.w, 80, 23); for (let x = 0; x < 200; x += 28) q.ret(x, 80, 14, 80, 24); q.ret(0, 80, q.w, 2, 22);
    casinha(q, 20, 82, 34, 20, 9, 16, false); casinha(q, 148, 82, 34, 28, 27, 12, false); arvore(q, 100, 84, t, 'copa');
    objeto(q, 126, 84, 50, 34, (o) => { o.ret(0, 0, 50, 3, 6); o.ret(0, 0, 3, 34, 6); o.ret(47, 0, 3, 34, 6); for (let x = 7; x < 47; x += 5) for (let y = 4; y < 34; y += 2) o.px(x, y, 5); });
    for (const x of [58, 84, 110]) objeto(q, x, 138, 9, 10, (o) => { for (let i = 0; i < 9; i++) o.ret(4 - (i >> 1), i, 1 + (i >> 1) * 2, 1, i === 4 ? 6 : 18); o.ret(0, 9, 9, 1, 18); });
    const k = (t % 48) / 48; const x = Math.round(40 + k * 96); const y = 150 + Math.round(Math.sin(k * Math.PI * 6) * 6); const p = balanco(t, 1);
    const eu = { ...e.eu, roupa: 'atleta' as const, tinta: [19, 18] as const }; const j = gente(q, eu, { lado: 1, tronco: 12, pernas: [[34 * p, -20], [-34 * p, 10]], bracos: [[-40 * p, 50], [40 * p, 50]], rosto: { vira: 3, olha: 1, expr: 'foco' } }, x, y); bola(q, x + 15, y - 4 - (t % 2)); gota(q, j.cabeca[0] - 13, j.cabeca[1] - 6, t);
    const jt = gente(q, alguem('treinador do bairro', 52, false, 'moletom'), { bracos: [[-20, 40], [60, 160]], maosNoRosto: true, rosto: { vira: 2, expr: 'sorriso' } }, 34, 130); if (t % 24 < 8) balao(q, 50, 66, 'PRIII!', 2, 1);
    toques.push(toque('eu', x, y, j, 'Não sei driblar. Sei correr MUITO.'), toque('', 34, 130, jt, 'Isso! Esse menino não cansa!'.replace('Esse menino', e.eu.mulher ? 'Essa menina' : 'Esse menino')));
    return toques;
  }
  parede(q, 92, 'azulejo', 28, 27); q.ret(0, 88, q.w, 8, 5); q.ret(0, 96, q.w, 64, 27);
  for (let r = 0; r < 4; r++) for (let x = 0; x < 200; x += 8) q.ret(x, 100 + r * 18, 6, 2, (x >> 3) % 2 ? 16 : 6);
  for (let i = 0; i < 50; i++) { const x = ((i * 37 + t) % 210) - 5; q.ret(x, 104 + ((i * 23) % 54), 7, 1, i % 3 ? 28 : 26); }
  const nada = (a: Aparencia, x: number, y: number, touca: number, f: number): void => {
    const s = ((t + f) % 12) / 12; const ang = 180 - s * 360; posar(q, a, { tronco: 84, quadril: 8, cabeca: 0, pernas: [[-80 + balanco(t + f, 1) * 12, -80], [-80 - balanco(t + f, 1) * 12, -80]], bracos: [[ang, ang], [ang + 180, ang + 180]], rosto: { vira: 3, expr: 'foco' } }, x, y);
    void cabeloDeTras; q.ret(x - 40, y + 1, 78, 22, 27); for (let i = 0; i < 9; i++) q.ret(x - 36 + i * 9 + ((t + i) % 4), y + 2 + (i % 3), 6, 1, 28); for (let i = 0; i < 5; i++) q.ret(x - 38 - ((t * 2 + i * 5) % 14), y - 3 - ((t + i * 3) % 8), 2, 2, 6); void touca;
  };
  nada(alguem('raia dois', 10, true, 'regata'), 150 - ((t * 2) % 30), 118, 23, 5);
  const ex = 46 + ((t * 2) % 110); nada({ ...e.eu, roupa: 'regata', tinta: [16, 15] }, ex, 146, 16, 0);
  objeto(q, 142, 54, 40, 22, (o) => { o.ret(0, 0, 40, 22, 1); escrever(o, 4, 4, 'RAIA 4', 19); escrever(o, 4, 13, `${20 + (t % 40)}.${t % 10}`, 16); });
  toques.push({ x: ex - 30, y: 104, w: 66, h: 42, quem: 'eu', fala: 'Glub. Glub glub! (Respira do lado errado.)' }, { x: 142, y: 54, w: 40, h: 22, fala: 'O cronômetro também cheira a cloro.' });
  return toques;
};

/** Quatro portas para uma chance só. */
export const primeiroPalco: Cenario = (q, e) => {
  const { t } = e; const toques: Toque[] = [];
  const microfone = (x: number, y: number): void => objeto(q, x - 4, y, 9, 154 - y, (o) => { o.elipse(4, 4, 4, 4, 3); o.px(3, 3, 6); o.ret(4, 8, 1, 140 - y, 5); o.ret(0, 152 - y, 9, 2, 2); });
  const plateia = (n: number, cor: number): void => { for (let i = 0; i < n; i++) { const x = 14 + i * (184 / n); const s = Math.abs(balanco(t + i * 2, 2)); q.elipse(x, 158 - s * 2, 8, 9, 0); q.elipse(x, 158 - s * 2, 7, 8, cor); if ((t + i * 5) % 14 < 7) { q.ret(x - 10, 148 - s * 3, 3, 10, 0); q.ret(x + 8, 148 - s * 3, 3, 10, 0); } } };
  if (e.quando === 'antes') {
    q.ret(0, 0, q.w, 160, 1); chao(q, 128, 'tabua', 12, 2);
    const acesa = (t >> 3) % 4;
    [30, 66, 118, 154].forEach((x, i) => { const on = i === acesa; objeto(q, x - 1, 58, 32, 70, (o) => { o.ret(0, 0, 32, 70, 12); o.ret(3, 3, 26, 67, on ? 20 : 25); if (i === 0) { o.elipse(16, 18, 5, 6, on ? 3 : 2); o.ret(15, 24, 3, 22, 2); } if (i === 1) { o.ret(7, 15, 18, 13, 2); o.elipse(16, 21, 5, 5, 27); o.ret(15, 28, 3, 16, 2); o.ret(21, 12, 4, 3, 16); } if (i === 2) { o.elipse(16, 24, 8, 8, 6); o.ret(14, 22, 4, 4, 1); o.ret(9, 19, 3, 3, 1); o.ret(21, 28, 3, 3, 1); } if (i === 3) { o.elipse(12, 20, 6, 7, 19); o.px(10, 18, 0); o.px(14, 18, 0); o.ret(9, 22, 6, 2, 16); o.elipse(21, 30, 6, 7, 27); o.px(19, 29, 0); o.px(23, 29, 0); o.ret(19, 34, 5, 1, 0); } });
      if (on) for (let y = 128; y < 158; y++) for (let k = x - (y - 128) / 3; k < x + 30 + (y - 128) / 3; k++) if ((Math.floor(k) + y) % 2) q.px(Math.floor(k), y, 19); });
    const j = gente(q, e.eu, { bracos: [[-20, 20], [44, 160]], maosNoRosto: true, rosto: { vira: [-3, -2, 2, 3][acesa]!, olha: -1, expr: acesa % 2 ? 'sorriso' : 'susto' } }, 100, 156);
    toques.push({ x: 29, y: 58, w: 32, h: 70, fala: 'Som! Um, dois. Som!' }, { x: 65, y: 58, w: 32, h: 70, fala: 'A bateria dura quarenta minutos.' }, { x: 117, y: 58, w: 32, h: 70, fala: 'O olheiro já comeu dois espetinhos.' }, { x: 153, y: 58, w: 32, h: 70, fala: 'Papel com fala. Uma fala.' }, toque('eu', 100, 156, j, 'Só dá para entrar em uma.'));
    return toques;
  }
  if (e.escolha === 0) {
    parede(q, 124, 'tijolo', 15, 14); chao(q, 124, 'tabua', 12, 2); for (let i = 0; i < 16; i++) { const y = 58 + Math.round(Math.sin(i / 2.5) * 3); q.elipse(14 + i * 12, y, 2, 2, (i + (t >> 2)) % 3 ? 19 : 16); }
    objeto(q, 128, 68, 46, 18, (o) => { o.ret(0, 0, 46, 18, 1); escrever(o, 5, 4, 'BAR', 31, 2); escrever(o, 31, 7, 'AO', 27); });
    for (let y = 60; y < 146; y++) { const w = 8 + (y - 60) * 0.3; for (let x = 84 - w; x < 84 + w; x++) if ((Math.floor(x) + y) % 2) q.px(Math.floor(x), y, 20); }
    const j = gente(q, e.eu, { tomba: balanco(t, 3), pernas: [[-10, 0], [10, 0]], bracos: [[-50, -130 + balanco(t, 3) * 20], [40, 150]], rosto: { vira: 1, pisca: t % 20 < 12, expr: 'riso', fala: t % 4 < 2 } }, 84, 142); microfone(94, 103);
    const jd = gente(q, alguem('dono do bar', 58, false, 'regata'), { bracos: [[-44, 70], [44, -70]], rosto: { vira: -2, expr: 'sorriso' } }, 150, 142);
    for (let i = 0; i < 4; i++) { const k = (t + i * 8) % 32; const x = 104 + k + i * 3; const y = 92 - k; q.ret(x, y, 1, 6, [31, 19, 27, 6][i]!); q.ret(x - 3, y + 5, 4, 2, [31, 19, 27, 6][i]!); } plateia(7, 1);
    toques.push(toque('eu', 84, 142, j, 'Essa é para quem está de pé no balcão!'), toque('', 150, 142, jd, 'Sexta você volta. Já avisei o povo.')); return toques;
  }
  if (e.escolha === 1) {
    ceu(q, 120, t, true); for (const [x, c] of [[6, 16], [44, 19], [118, 27], [158, 31]] as const) casinha(q, x, 122, 38, c, 12, 2, true, 24 + (x % 9)); q.ret(0, 120, q.w, 40, 3); q.ret(0, 120, q.w, 3, 4); for (let x = 0; x < 200; x += 22) q.ret(x, 123, 1, 37, 2);
    objeto(q, 150, 92, 22, 24, (o) => { o.ret(2, 4, 18, 20, 26); o.ret(0, 0, 22, 5, 27); });
    const p = balanco(t, 2); const j = gente(q, e.eu, { tomba: p * 2, pernas: [[-16 - 8 * p, 0], [16 - 8 * p, 0]], bracos: p > 0 ? [[-140, -170], [60, 120]] : [[-60, -120], [140, 170]], rosto: { vira: 1, expr: 'riso' } }, 78, 150);
    objeto(q, 120, 106, 13, 48, (o) => { o.ret(0, 0, 13, 20, 1); o.ret(1, 2, 11, 15, 28); o.ret(5, 6, 4, 8, 16); o.ret(6, 20, 2, 18, 3); o.linha(6, 38, 1, 47, 3); o.linha(7, 38, 12, 47, 3); });
    const n = Math.min(99, t * 2); objeto(q, 138, 62, 40, 14, (o) => { o.ret(0, 0, 40, 14, 1); coracaoEm(o, 4, 4); escrever(o, 14, 4, `${n}${n > 60 ? ' MIL' : ''}`, 6); }); for (let i = 0; i < 4; i++) { const k = (t + i * 7) % 28; coracao(q, 128 + i * 5, 100 - k, i % 2 ? 31 : 16); }
    toques.push(toque('eu', 78, 150, j, 'Corta! De novo! Agora com a caixa-d’água no fundo.'), { x: 118, y: 104, w: 18, h: 50, fala: 'Três da manhã. Bateria: 2%. Comentários: parte dois!' }); return toques;
  }
  if (e.escolha === 2) {
    ceu(q, 84, t, false); q.ret(0, 80, q.w, 80, 11); for (let i = 0; i < 90; i++) q.ret((i * 47) % 200, 82 + ((i * 31) % 76), 3, 1, i % 3 ? 10 : 23); q.ret(0, 72, q.w, 10, 4); for (let i = 0; i < 12; i++) { q.elipse(10 + i * 17, 70 - Math.abs(balanco(t + i, 2)) * 2, 5, 5, [16, 19, 27, 23][i % 4]!); q.elipse(10 + i * 17, 68 - Math.abs(balanco(t + i, 2)) * 2, 3, 3, 10 + (i % 3)); }
    objeto(q, 140, 84, 38, 44, (o) => { o.ret(0, 0, 38, 3, 6); o.ret(0, 0, 3, 44, 6); o.ret(35, 0, 3, 44, 6); for (let x = 6; x < 35; x += 4) for (let y = 4; y < 44; y += 2) o.px(x, y, 5); });
    const eu = { ...e.eu, roupa: 'atleta' as const, tinta: [19, 18] as const };
    if (e.certo) {
      if (t < 32) { const j = posar(q, eu, { tronco: -100, cabeca: -90, quadril: 44, pernas: [[120, 140], [170, 170]], bracos: [[-20, -30], [-120, -130]], rosto: { expr: 'foco' } }, 92, 142); const k = entre(t, 6, 24); bola(q, Math.round(vai(96, 158, k)), Math.round(vai(66, 104, k))); for (let i = 1; i < 6; i++) if (k > 0) q.px(Math.round(vai(96, 158, Math.max(0, k - i * 0.06))), Math.round(vai(66, 104, Math.max(0, k - i * 0.06))), 6); toques.push({ x: 62, y: 74, w: 60, h: 60, quem: 'eu', fala: '(No ar. O mundo de ponta-cabeça.)' }); void j; return toques; }
      bola(q, 160, 124); balao(q, 100, 62, 'GOOOL!', 16, 2); const y = 150 - Math.abs(balanco(t, 1)) * 7; const j = gente(q, eu, { bracos: [[-140, -165], [140, 165]], pernas: [[-20, 30], [20, -30]], rosto: { expr: 'riso' } }, 84, y);
      const jo = gente(q, alguem('olheiro da varzea', 55, false, 'social'), { bracos: [[-40, 80], [44, -60]], rosto: { vira: -2, olha: 1, expr: 'susto' } }, 134, 154); objeto(q, 127, jo.maos[0][1] - 4, 13, 10, (o) => { o.ret(0, 0, 13, 10, 6); o.ret(2, 3, 8, 1, 26); o.ret(2, 6, 5, 1, 26); });
      toques.push(toque('eu', 84, 150, j, 'Eu ia cruzar! EU IA CRUZAR!'), toque('', 134, 154, jo, 'Como é que escreve o seu sobrenome?')); return toques;
    }
    const j = naCadeira(q, eu, 88, 152, { bracos: [[-46, 158], [46, -158]], maosNoRosto: true, rosto: { olha: 1, expr: t % 40 < 24 ? 'dor' : 'choro' } }, 6); bola(q, 46, 66 - ((t * 2) % 30)); gota(q, j.cabeca[0] + 13, j.cabeca[1] - 6, t);
    const jo = gente(q, alguem('olheiro da varzea', 55, false, 'social'), { lado: 1, pernas: [[14 * balanco(t, 2), 0], [-14 * balanco(t, 2), 0]], bracos: [[-20, 20], [60, 160]], rosto: { vira: 3, expr: 'serio' } }, Math.min(210, 130 + t), 140);
    toques.push(toque('eu', 88, 152, j, 'A bola foi parar no quintal de alguém.'), toque('', Math.min(210, 130 + t), 140, jo, 'Bom pastel, esse daqui.')); return toques;
  }
  q.ret(0, 0, q.w, 124, 1); chao(q, 124, 'tabua', 11, 12); for (let y = 40; y < 140; y++) { const w = 12 + (y - 40) * 0.34; for (let x = 96 - w; x < 96 + w; x++) if ((Math.floor(x) + y) % 2) q.px(Math.floor(x), y, 20); }
  for (const d of [0, 1]) for (let i = 0; i < 6; i++) { const x = d ? 200 - (i + 1) * 7 : i * 7; q.ret(x, 40, 7, 98, i % 2 ? 15 : 16); } for (let i = 0; i < 10; i++) q.elipse(10 + i * 20, 56, 11, 8, i % 2 ? 15 : 16); q.ret(0, 40, q.w, 14, 16); q.ret(0, 64, 42, 1, 19);
  objeto(q, 128, 84, 24, 42, (o) => { o.ret(0, 8, 24, 34, 4); for (let i = 0; i < 24; i += 6) o.ret(i, 2, 4, 7, 4); o.ret(8, 26, 8, 16, 2); o.ret(4, 14, 3, 6, 1); o.ret(17, 14, 3, 6, 1); });
  const eu = { ...e.eu, roupa: 'realeza' as const }; const fala = t % 48 < 30;
  const j = gente(q, eu, fala ? { lado: 1, pernas: [[-20, 0], [20, 0]], bracos: [[-50, -110], [120, 110]], rosto: { vira: 2, olha: -1, expr: 'choro', fala: t % 5 < 3 } } : { tronco: 40, bracos: [[-20, 10], [40, 60]], pernas: [[-8, 0], [8, 0]], rosto: { olha: 1, expr: 'sorriso' } }, 92, 142);
  if (!fala) for (const [x, c] of [[70, 16], [112, 31], [124, 16]] as const) { const y = 100 + ((t * 2 + x) % 42); q.elipse(x, y, 2, 2, c); q.ret(x, y + 2, 1, 5, 22); } plateia(8, 2);
  toques.push(toque('eu', 92, 142, j, fala ? '“Meu reino por… por…” (Qual era o resto?)' : 'Obrigado! Tia Lúcia, eu vi a senhora!'.replace('Obrigado', e.eu.mulher ? 'Obrigada' : 'Obrigado')));
  return toques;
};
function coracaoEm(o: Quadro, x: number, y: number): void { o.ret(x, y, 3, 3, 16); o.ret(x + 4, y, 3, 3, 16); o.ret(x, y + 2, 7, 2, 16); o.ret(x + 1, y + 4, 5, 1, 16); o.ret(x + 2, y + 5, 3, 1, 16); }

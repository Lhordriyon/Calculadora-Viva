import { bensDe } from '../motor/campos.ts';
import type { EstadoVida } from '../motor/tipos.ts';
import { PES, RODAPE } from './base.ts';
import { carro } from './fora.ts';
import { muralDe, pecaDoMural } from './encena/mural.ts';
import { dormindoNaSala, LEMBRANCAS, naCalcada, naParedeDaInfancia, noTapete } from './encena/lembrancas.ts';
import { caramelo } from './encena/pecas.ts';
import { tintaVelha } from './encena/voltas.ts';
import { VAGAS } from './epoca.ts';
import { escrever } from './letras.ts';
import * as m from './moveis.ts';
import { apertoDaFamilia } from '../motor/bolso.ts';
import type { Onde } from './onde.ts';
import { Quadro, sorte } from './quadro.ts';

/** O bicho da casa: cachorro ou gato, pelo nome, com o rabo que balança. */
export function bicho(nome: string, t: number, pula = false): Quadro {
  const q = new Quadro(26, 22);
  const gato = sorte(nome, 'especie') < 0.35;
  const [c, l, s] = [[11, 10, 12], [6, 6, 4], [1, 2, 0], [19, 20, 18], [4, 5, 3]][Math.floor(sorte(nome, 'pelo') * 5)]! as [number, number, number];
  const r = Math.floor(t / 2) % 2;
  const y = pula ? 0 : 3;
  q.ret(5, 8 + y, 13, 7, c); q.ret(6, 13 + y, 11, 2, l);
  for (const [i, k] of [[5, 0], [8, 1], [13, 1], [16, 0]] as const) q.ret(i, 14 + y, 2, pula ? 3 : 4 + (k && 0), s);
  if (gato) { q.ret(3, 2 + y + r, 2, 9, c); q.ret(16, 3 + y, 8, 7, c); q.ret(16, 1 + y, 2, 2, c); q.ret(22, 1 + y, 2, 2, c); q.px(18, 6 + y, 23); q.px(22, 6 + y, 23); q.px(20, 7 + y, 31); }
  else { q.ret(2, 5 + y - r, 3, 2, c); q.ret(3, 7 + y - r, 3, 2, c); q.ret(15, 3 + y, 8, 8, c); q.ret(21, 7 + y, 4, 3, l); q.ret(14, 4 + y, 2, 6, s); q.px(20, 5 + y, 0); q.px(24, 7 + y, 0); if (pula) q.ret(22, 10 + y, 2, 2, 17); }
  q.ret(15, 10 + y, 6, 1, 16);
  q.contorno();
  return q;
}

/** O bicho desta vida: o caramelo que entrou pela mochila é sempre um caramelo; os outros saem do nome. */
export function bichoDe(vida: EstadoVida, id: string, t: number, pula = false): Quadro {
  if (id !== 'pet' || !vida.entidades['eu']!.q['caramelo']) return bicho(vida.entidades[id]!.nome, t, pula);
  const q = new Quadro(46, 42);
  caramelo(q, 20, 40, pula ? 'pula' : t % 160 < 110 ? 'senta' : 'deita', t, false, { coleira: true, velho: vida.ano - (vida.entidades[id]!.nascimento ?? vida.ano) > 9 });
  return q;
}

/** O que as escolhas da infância deixaram na casa, da mais antiga para a mais nova: cada coisa fica no prego em que foi posta. */
export function daInfancia(vida: EstadoVida): string[] {
  const q = vida.entidades['eu']!.q;
  const marcas = LEMBRANCAS.flatMap((m) => { const x = q[m]; return x && x.v ? [{ k: x.v > 1 ? `${m}2` : m, quando: Math.min(x.idade, ...(vida.vistos[DE_ONDE_VEIO[m] ?? ''] ?? [])) }] : []; });
  const mural = muralDe(vida).map((k) => ({ k: `mural:${k}`, quando: vida.historico.find((h) => h.escolha && `${h.ref}#${h.escolha.indice}` === k)?.idade ?? 99 }));
  // A mão que foi pintada por cima deixa o prego vago: o que estava nos outros não muda de lugar.
  const pintada = vida.vistos['a_mao_na_parede']?.length && !q['mao_de_chocolate'] ? [{ k: 'vago', quando: vida.vistos['birra_no_mercado']?.[0] ?? 0 }] : [];
  return [...marcas, ...mural, ...pintada].sort((a, b) => a.quando - b.quando).map((x) => x.k);
}
const DE_ONDE_VEIO: Readonly<Record<string, string>> = { carrinho_na_parede: 'piloto_de_teste', foto_da_melancia: 'piloto_de_teste' };
interface NaParede { w: number; h: number; g: (o: Quadro) => void; solto: boolean }
/** Alguma coisa da infância está pendurada? */
export const temParede = (modelos: ReadonlySet<string>): boolean => pecasDaParede(modelos, 0).length > 0;
function pecasDaParede(modelos: ReadonlySet<string>, velha: number): NaParede[] {
  const r: NaParede[] = [];
  for (const k of modelos) {
    if (k === 'vago') { r.push({ w: 0, h: 0, g: () => {}, solto: true }); continue; }
    if (k.startsWith('mural:')) { const p = pecaDoMural(k.slice(6)); if (p) r.push({ w: p.w, h: p.h, g: p.d, solto: false }); continue; }
    if (!LEMBRANCAS.some((m) => k === m || k === `${m}2`)) continue;
    naParedeDaInfancia(new Set(modelos.has('em_volta') ? [k, 'em_volta'] : [k]), (w, h, g, solto = false) => { r.push({ w, h, g, solto }); }, velha);
  }
  return r;
}

/** O que a pessoa comprou ou conquistou, pelo nome do que se vê. */
export function oQueTem(vida: EstadoVida): Set<string> {
  const eu = vida.entidades['eu']!;
  const tem = new Set(bensDe(vida).map((b) => b.t['item'] ?? ''));
  for (const marca of ['formado', 'medalhista', 'campea_do_carnaval', 'musico', 'musica_cedo']) if (eu.q[marca]) tem.add(marca);
  if (Object.keys(vida.entidades).some((k) => k.startsWith('filho') && vida.entidades[k]!.vivo !== false && vida.ano - (vida.entidades[k]!.nascimento ?? 0) < 3)) tem.add('berco');
  // O que a infância deixou na casa da família e na calçada dela.
  if (vida.idade < 22) { tem.add('jovem'); for (const k of daInfancia(vida)) tem.add(k); }
  if (tem.has('mao_de_chocolate') && (vida.vistos['a_mao_na_parede']?.length ?? 0) > 0 && vida.pendente?.storylet !== 'a_mao_na_parede') tem.add('em_volta');
  const chaves = [...tem].filter((x) => IMOVEIS.includes(x)).length + Math.max(0, bensDe(vida).filter((b) => b.q['alugado']).length - 1);
  for (let k = 0; k < Math.min(5, chaves); k++) tem.add(`chave${k}`);
  return tem;
}
const IMOVEIS = ['sala_comercial', 'loja', 'galpao', 'predio', 'shopping', 'sitio', 'fazenda', 'casa_de_praia', 'ilha'];

/** Cada coisa aparece no lugar onde fica: na parede e no chão de casa, na porta e no céu da rua. */
export function posses(q: Quadro, onde: Onde, modelos: ReadonlySet<string>, t: number, nivel: number, pula = 0, fotos: readonly Quadro[] = []): void {
  if (onde === 'casa') {
    const parede = VAGAS[nivel] ?? [];
    const dela = pecasDaParede(modelos, tintaVelha(nivel));
    const cheios = new Set<number>(pula && !dela.length ? [0] : []);
    const noPrego = (i: number, w: number, h: number, g: (o: Quadro) => void, solto = false): void => { const v = parede[i]; if (!v) return; cheios.add(i); if (solto) { const o = new Quadro(w, h); g(o); q.colar(o, v[0], v[1]); } else m.objeto(q, v[0], v[1], w, h, g); };
    const pendura = (w: number, h: number, g: (o: Quadro) => void): void => { const i = parede.findIndex((_, k) => !cheios.has(k)); if (i >= 0) noPrego(i, w, h, g); };
    noTapete(q, modelos);
    // Cada coisa da infância tem o seu prego, na ordem em que chegou, e fica nele. Só quando falta prego a mais nova cobre a mais antiga.
    const cada = new Map<number, NaParede>();
    dela.forEach((x, n) => cada.set(n % Math.max(1, parede.length), x));
    for (const [n, x] of cada) if (x.w > 0) noPrego(n, x.w, x.h, x.g, x.solto);
    // O porta-retratos de quem faz falta ou de quem se ama: o rosto é o da pessoa. Na infância ele mora sempre no mesmo prego, o quarto, para não mudar de lugar.
    const retrato = (foto: Quadro) => (o: Quadro): void => { o.ret(0, 0, 18, 18, 12); o.ret(1, 1, 16, 16, 19); o.ret(2, 2, 14, 14, 27); o.colar(foto, 2, 2, false); };
    if (modelos.has('jovem')) { const f = fotos[0]; const dele = Math.min(3, parede.length - 1); if (f && !cheios.has(dele)) noPrego(dele, 18, 18, retrato(f)); }
    else for (const foto of fotos.slice(0, parede.length > 3 ? 2 : 1)) pendura(18, 18, retrato(foto));
    if (modelos.has('formado')) pendura(18, 13, (o) => { o.ret(0, 0, 18, 13, 12); o.ret(2, 2, 14, 9, 6); o.ret(4, 4, 10, 1, 3); o.ret(4, 6, 7, 1, 3); o.elipse(13, 8, 1, 1, 16); });
    if (modelos.has('arte')) pendura(18, 15, (o) => { o.ret(0, 0, 18, 15, 19); o.ret(2, 2, 14, 11, 25); o.elipse(6, 6, 2, 2, 20); o.linha(2, 11, 8, 7, 16); o.linha(8, 7, 15, 12, 29); });
    if (modelos.has('medalhista') || modelos.has('campea_do_carnaval')) pendura(12, 16, (o) => { o.ret(2, 0, 8, 7, 19); o.ret(0, 1, 2, 4, 18); o.ret(10, 1, 2, 4, 18); o.ret(5, 7, 2, 5, 18); o.ret(2, 12, 8, 4, 12); });
    const chaves = [...modelos].filter((x) => x.startsWith('chave')).length;
    if (chaves) pendura(18, 13, (o) => { o.ret(0, 0, 18, 3, 12); o.ret(0, 3, 18, 1, 13); for (let k = 0; k < Math.min(5, chaves); k++) { o.ret(1 + k * 3 + (k > 2 ? 1 : 0), 4, 1, 2, 3); o.ret(k * 3 + (k > 2 ? 1 : 0), 6, 3, 3, 19); o.ret(1 + k * 3 + (k > 2 ? 1 : 0), 9, 1, 3 + (k % 2), 18); } });
    if (modelos.has('clube')) pendura(18, 16, (o) => { o.ret(0, 0, 18, 16, 12); o.ret(2, 2, 14, 12, 6); o.ret(5, 3, 8, 10, 16); o.ret(2, 4, 3, 4, 16); o.ret(13, 4, 3, 4, 16); o.ret(8, 3, 2, 10, 6); o.ret(7, 3, 4, 2, 6); });
    if (['radio', 'jornal', 'emissora'].some((x) => modelos.has(x))) pendura(20, 10, (o) => { o.ret(0, 0, 20, 10, 1); o.ret(1, 1, 18, 8, t % 12 < 8 ? 16 : 15); escrever(o, 3, 3, 'NO AR', 6); });
    if (modelos.has('fazenda') || modelos.has('sitio')) pendura(18, 9, (o) => { o.elipse(9, 6, 9, 2, 19); o.ret(5, 1, 9, 5, 20); o.ret(5, 5, 9, 1, 16); });
    if (modelos.has('musico') || modelos.has('musica_cedo')) m.objeto(q, 124, RODAPE - 22, 13, 36, (o) => { o.elipse(6, 27, 6, 7, 11); o.elipse(6, 19, 4, 4, 11); o.elipse(6, 25, 2, 2, 0); o.ret(5, 0, 3, 20, 13); });
    if (modelos.has('berco')) m.objeto(q, 134, RODAPE - 16, 36, 28, (o) => { o.ret(0, 4, 36, 4, 6); o.ret(0, 20, 36, 5, 6); for (let k = 0; k < 36; k += 5) o.ret(k, 4, 2, 24, 6); o.ret(4, 14, 28, 6, 28); });
    if (modelos.has('joias') || modelos.has('relogio')) m.objeto(q, 32, RODAPE + 30, 15, 12, (o) => { o.ret(0, 4, 15, 8, 15); o.ret(1, 3, 13, 3, 25); o.elipse(5, 3, 2, 2, 19); o.ret(10, 1 + (t % 12 < 3 ? 1 : 0), 2, 3, 28); });
  }
  if (onde === 'rua' || onde === 'praia') {
    if (onde === 'rua') naCalcada(q, modelos, t);
    const c = ['superesportivo', 'esportivo', 'suv', 'carro_popular'].find((x) => modelos.has(x));
    if (onde === 'rua' && c) carro(q, 30, 157, c === 'superesportivo' ? 16 : c === 'esportivo' ? 19 : c === 'suv' ? 1 : 27, c === 'superesportivo' ? 15 : c === 'esportivo' ? 18 : c === 'suv' ? 0 : 26, false, c === 'superesportivo' || c === 'esportivo' ? 'esporte' : 'carro');
    else if (onde === 'rua' && modelos.has('moto')) carro(q, 34, 156, 16, 15, false, 'moto');
    if (modelos.has('helicoptero')) { const x = 150 - ((t * 0.7) % 220); m.objeto(q, Math.round(x), 38 + Math.round(Math.sin(t / 6) * 2), 34, 13, (o) => { o.elipse(9, 7, 8, 5, 16); o.elipse(6, 6, 4, 3, 28); o.ret(16, 5, 16, 2, 16); o.ret(30, 1, 2, 7, 15); o.ret(3, 12, 13, 1, 0); }); q.ret(Math.round(x) - 6 + (t % 2) * 4, 36 + Math.round(Math.sin(t / 6) * 2), 26, 1, 4); }
    if (modelos.has('jatinho')) { const x = ((t * 2.4) % 380) - 60; m.objeto(q, Math.round(x), 30, 40, 11, (o) => { o.ret(4, 4, 32, 5, 6); o.ret(34, 5, 5, 3, 6); o.ret(4, 0, 5, 5, 26); o.ret(14, 8, 10, 3, 4); for (let k = 14; k < 32; k += 4) o.px(k, 5, 26); }); }
    if (modelos.has('iate') && onde === 'praia') m.objeto(q, 86, 70, 48, 18, (o) => { for (let j = 0; j < 7; j++) o.ret(j, 11 + j, 46 - j * 2, 1, 6); o.ret(8, 6, 26, 5, 5); o.ret(12, 1, 16, 5, 6); for (let k = 12; k < 32; k += 5) o.ret(k, 7, 3, 2, 26); });
    if (modelos.has('cavalo') && onde === 'rua') m.objeto(q, 136, PES - 34, 34, 30, (o) => { o.ret(8, 11, 18, 9, 11); o.ret(22, 3, 6, 12, 11); o.ret(26, 4, 7, 5, 11); o.ret(22, 2, 2, 9, 13); for (const k of [8, 12, 20, 24]) o.ret(k, 20, 2, 10, 12); o.ret(5, 11, 3, 10, 13); o.px(29, 5, 0); });
  }
}

/** O que a vida de agora deixa no chão da casa, na frente de todos: no máximo dois sinais, o mais grave primeiro. */
export function sinaisDeCasa(vida: EstadoVida): string[] {
  const e = vida.entidades; const eu = e['eu']!;
  const crianca = vida.idade < 9 || Object.keys(e).some((k) => k.startsWith('filho') && e[k]!.vivo !== false && vida.ano - (e[k]!.nascimento ?? 0) < 9);
  return [
    (eu.n['divida'] ?? 0) > 0 || apertoDaFamilia(vida) > 0 ? 'contas' : '',
    (eu.n['saude'] ?? 100) < 40 ? 'remedios' : '',
    crianca ? 'brinquedos' : '',
    (vida.idade >= 6 && vida.idade < 18) || eu.q['cursando'] ? 'mochila' : '',
    (eu.n['fama'] ?? 0) >= 50 ? 'trofeu' : '',
    (eu.n['inteligencia'] ?? 0) >= 75 ? 'livros' : '',
    e['pet'] && e['pet'].vivo !== false ? 'pote' : '',
  ].filter(Boolean).slice(0, 2);
}
const DESENHOS_DO_CHAO: Record<string, (o: Quadro, t: number) => void> = {
  contas: (o, t) => { for (const [i, j] of [[0, 8], [4, 5], [1, 2]] as const) { o.ret(i, j, 15, 6, 0); o.ret(i + 1, j + 1, 13, 4, 6); o.linha(i + 1, j + 1, i + 7, j + 3, 5); o.linha(i + 13, j + 1, i + 7, j + 3, 5); } if ((t >> 2) % 2) o.ret(11, 1, 5, 5, 16); o.ret(13, 2, 1, 2, 6); o.px(13, 5, 6); },
  remedios: (o) => { o.ret(0, 4, 7, 10, 0); o.ret(1, 5, 5, 8, 18); o.ret(1, 8, 5, 3, 6); o.ret(1, 2, 5, 3, 6); o.ret(9, 6, 6, 8, 0); o.ret(10, 7, 4, 6, 6); o.ret(10, 9, 4, 2, 16); o.ret(10, 5, 4, 2, 27); },
  brinquedos: (o, t) => { o.ret(0, 8, 7, 6, 0); o.ret(1, 9, 5, 4, 16); o.ret(6, 8, 7, 6, 0); o.ret(7, 9, 5, 4, 27); o.ret(3, 3, 7, 6, 0); o.ret(4, 4, 5, 4, 19); const p = Math.abs(Math.round(Math.sin(t / 3) * 3)); o.elipse(17, 10 - p, 3, 3, 0); o.elipse(17, 10 - p, 2, 2, 23); },
  mochila: (o) => { o.ret(2, 2, 13, 12, 0); o.ret(3, 3, 11, 10, 26); o.ret(3, 3, 11, 3, 27); o.ret(5, 8, 7, 4, 25); o.ret(6, 0, 5, 3, 0); o.ret(7, 1, 3, 1, 26); o.px(8, 9, 19); },
  trofeu: (o, t) => { o.ret(4, 0, 9, 8, 0); o.ret(5, 1, 7, 6, 19); o.ret(6, 1, 2, 5, 20); o.ret(1, 2, 3, 4, 19); o.ret(13, 2, 3, 4, 19); o.ret(7, 8, 3, 3, 18); o.ret(4, 11, 9, 3, 12); if (t % 20 < 3) o.px(6, 2, 6); },
  livros: (o) => { for (const [i, j, c] of [[0, 10, 16], [2, 6, 26], [1, 2, 22]] as const) { o.ret(i, j, 15, 4, 0); o.ret(i + 1, j + 1, 13, 2, c); o.ret(i + 11, j + 1, 2, 2, 6); } },
  pote: (o) => { o.ret(1, 8, 15, 6, 0); o.ret(2, 9, 13, 4, 16); o.ret(3, 7, 11, 2, 12); o.ret(4, 6, 3, 2, 11); o.ret(9, 6, 4, 2, 11); },
};
export const NO_CHAO: Record<string, (q: Quadro, t: number, x: number, y: number) => void> = Object.fromEntries(Object.entries(DESENHOS_DO_CHAO).map(([nome, d]) => [nome, (q: Quadro, t: number, x: number, y: number): void => m.objeto(q, x, y, 20, 14, (o) => d(o, t))]));
export function naFrente(q: Quadro, vida: EstadoVida, t: number): void {
  const velho = vida.entidades['eu']!.q['caramelo_da_rua'];
  if ((velho?.v ?? 0) > 1 && vida.ano - velho!.ano < 7 && vida.idade < 22) dormindoNaSala(q, t);
  for (const [i, nome] of sinaisDeCasa(vida).entries()) NO_CHAO[nome]!(q, t, i === 0 ? 34 : 148, 145);
}

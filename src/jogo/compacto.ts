/**
 * O livro-razão no save. Cada mudança repetia por extenso o caminho, a regra e a contraparte ("mercado.dinheiro",
 * "espelho"), e isso era 70% do save. Aqui o texto do save guarda esses nomes uma vez só, num dicionário, e cada
 * mudança vira uma lista curta. Nada se perde: `expandirVida` devolve a mesma vida, e o motor nunca vê esta forma.
 * Save de antes, por extenso, passa direto.
 */
import type { EstadoVida, Mudanca } from '../motor/tipos.ts';
import { apertar, soltar } from './aperto.ts';

/**
 * O que só cresce pelo fim (o livro, os comandos da gravação) vai para o save em blocos apertados de tamanho fixo, e só
 * o fim, ainda aberto, fica por extenso. O bloco fechado não muda mais, então o aperto dele é feito uma vez e guardado:
 * gravar depois de cada toque custa o mesmo de antes. A leitura aceita bloco de qualquer tamanho (os de antes eram de
 * 256, e uma vida que parava logo antes de fechar um deixava metade do livro por extenso).
 */
const BLOCO = 128;
const MARCA = '1';
interface Guardado {
  cru: string;
  /** O bloco anterior, por extenso: cada bloco começa sabendo as frases dele. */
  antes: string;
  apertado: string;
}
const guardados: Record<string, Guardado[]> = {};

export function emBlocos(qual: string, lista: readonly unknown[]): unknown[] {
  const memoria = (guardados[qual] ??= []);
  const saida: unknown[] = [];
  const fechados = Math.floor(lista.length / BLOCO);
  let antes = '';
  for (let b = 0; b < fechados; b++) {
    const cru = JSON.stringify(lista.slice(b * BLOCO, (b + 1) * BLOCO));
    let g = memoria[b];
    if (g?.cru !== cru || g.antes !== antes) memoria[b] = g = { cru, antes, apertado: MARCA + apertar(cru, antes) };
    saida.push(g.apertado);
    antes = cru;
  }
  memoria.length = fechados;
  for (let i = fechados * BLOCO; i < lista.length; i++) saida.push(lista[i]);
  return saida;
}

/** A lista de volta, inteira. O que não for bloco passa como veio (o save de antes não tinha blocos). */
export function deBlocos(lista: readonly unknown[]): unknown[] {
  if (!lista.some((x) => typeof x === 'string')) return lista as unknown[];
  const saida: unknown[] = [];
  let antes = '';
  for (const x of lista) {
    if (typeof x !== 'string') saida.push(x);
    else {
      if (!x.startsWith(MARCA)) throw new Error('bloco de um formato desconhecido');
      const cru = soltar(x.slice(MARCA.length), antes);
      const itens: unknown = JSON.parse(cru);
      if (!Array.isArray(itens)) throw new Error('bloco inválido');
      for (const item of itens) saida.push(item);
      antes = cru;
    }
  }
  return saida;
}

/** [caminho, variação, regra, contraparte, qualidade, texto]: nomes pelo lugar no dicionário (a partir de 1; 0 é "não tem"), sem os vazios do fim. */
type Curta = (number | string | null)[];

export function compactarVida(vida: EstadoVida): unknown {
  // O número de cada nome é a ordem em que ele apareceu no livro: nunca muda, e o bloco já fechado continua igual.
  const lugar = new Map<string, number>();
  const nomes: string[] = [];
  const de = (s: string | undefined): number => {
    if (s === undefined) return 0;
    let n = lugar.get(s);
    if (n === undefined) {
      nomes.push(s);
      lugar.set(s, (n = nomes.length));
    }
    return n;
  };
  const curta = (m: Mudanca): Curta => {
    const x: Curta = [de(m.c), m.d ?? null, de(m.r), de(m.p), m.q ?? 0, m.t ?? 0];
    while (x.length > 1 && (x.at(-1) === 0 || x.at(-1) === null) && !(x.length === 2 && x[1] === 0)) x.pop();
    return x;
  };
  const historico = vida.historico.map(({ mudancas, ...h }) => (mudancas ? { ...h, m: mudancas.map(curta) } : h));
  return { ...vida, historico: emBlocos('historico', historico), nomes };
}

const ehObjeto = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);

/** A vida lida do texto, de volta à forma do motor. O que não couber fica como veio, e o esquema do save recusa. */
export function expandirVida(vida: unknown): unknown {
  if (!ehObjeto(vida) || !Array.isArray(vida['nomes']) || !Array.isArray(vida['historico'])) return vida;
  const { nomes, historico: gravado, ...resto } = vida as { nomes: unknown[]; historico: unknown[] };
  let historico: unknown[];
  try {
    historico = deBlocos(gravado);
  } catch {
    // O bloco estragado fica como veio: o esquema recusa a vida, e o jogo vai à cópia de segurança.
    return vida;
  }
  const longa = (x: unknown): unknown => {
    if (!Array.isArray(x)) return x;
    const [c, d, r, p, q, t] = x as unknown[];
    const nome = (i: unknown): unknown => nomes[Number(i) - 1];
    return {
      c: nome(c),
      ...(d !== undefined && d !== null ? { d } : {}),
      ...(r ? { r: nome(r) } : {}),
      ...(p ? { p: nome(p) } : {}),
      ...(q ? { q } : {}),
      ...(typeof t === 'string' ? { t } : {}),
    };
  };
  return {
    ...resto,
    historico: historico.map((h) => {
      if (!ehObjeto(h) || !Array.isArray(h['m'])) return h;
      const { m, ...entrada } = h as { m: unknown[] };
      return { ...entrada, mudancas: m.map(longa) };
    }),
  };
}

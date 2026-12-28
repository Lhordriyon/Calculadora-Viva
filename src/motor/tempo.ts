/**
 * Cada coisa tem o seu ano (Chronos e Themis): o Pix é de 2020, o SUS é de 1988, a televisão chegou em 1950. Quem nasce
 * antes de hoje vive o país na ordem: uma cena, uma linha ou uma causa de morte só acontece depois de existir tudo o que
 * ela cita. O ano sai do próprio texto (mundo.json › inventos), então cena nova já nasce com a data certa.
 */
import { indexarConteudo, type Conteudo } from './conteudo.ts';
import type { Mundo } from './esquema.ts';
import { opcoesDe } from './texto.ts';
import type { EstadoVida } from './tipos.ts';

/** De hoje em diante, tudo o que o conteúdo cita já existe. */
export const HOJE = 2026;

interface Invento {
  desde: number;
  re: RegExp;
}
type Inventos = Mundo['inventos'];
const PRONTOS = new WeakMap<Inventos, Invento[]>();
function prontos(lista: Inventos): Invento[] {
  let v = PRONTOS.get(lista);
  if (!v) PRONTOS.set(lista, (v = lista.map((x) => ({ desde: x.desde, re: new RegExp(`(?<![\\p{L}\\d])(?:${x.nomes.join('|')})(?![\\p{L}\\d])`, x.exato ? 'u' : 'iu') })).sort((a, b) => b.desde - a.desde)));
  return v;
}

/** O ano a partir do qual um texto faz sentido, e o que o prende a ele. */
export function desdeQuando(inventos: Inventos, texto: string): { ano: number; oque: string } {
  for (const x of prontos(inventos)) {
    const achou = x.re.exec(texto);
    if (achou) return { ano: x.desde, oque: achou[0] };
  }
  return { ano: 0, oque: '' };
}

/** De que lista de inventos cada peça é (conteudo.ts registra ao indexar): só quem nasce antes de hoje paga a leitura. */
const LISTA_DE = new WeakMap<object, Inventos>();
export const datar = (peca: object, inventos: Inventos): void => void LISTA_DE.set(peca, inventos);

/** A peça como quem joga a lê: `cancelad{o|a}` vira `cancelado`, senão a palavra com gênero escapava da data dela. */
const porExtenso = (peca: object): string => JSON.stringify(peca).replace(/\{(?:\w+:)?(\p{L}*)\|\p{L}*\}/gu, '$1');

const ANO_DE = new WeakMap<object, number>();
/** O ano de uma peça do conteúdo (storylet, linha, morte, ofício): o do que ela cita de mais novo. */
export function anoDaPeca(peca: object): number {
  let v = ANO_DE.get(peca);
  if (v === undefined) {
    const lista = LISTA_DE.get(peca);
    ANO_DE.set(peca, (v = lista ? desdeQuando(lista, porExtenso(peca)).ano : 0));
  }
  return v;
}

/** Esta peça já pode acontecer no ano em que a vida está? */
export const jaExiste = (e: EstadoVida, peca: object): boolean => e.ano >= HOJE || anoDaPeca(peca) <= e.ano;

/**
 * O ano a partir do qual uma ordem de quem joga faz sentido: a moeda digital, o fundo de imóveis, a máquina que pesquisa,
 * o foguete. As frentes com nome (o nicho, a linha de pesquisa) têm a data do próprio texto. O resto sempre se pôde fazer.
 */
export function desdeQuandoOpera(op: { tipo: string; ativo?: unknown; acao?: unknown; id?: unknown; sistema?: unknown }, c: Conteudo): number {
  if (op.tipo === 'horizonte') return 2022;
  if (op.tipo === 'comprarTitulo') return 1964;
  if (op.tipo === 'sistema') {
    const arma = c.mundo.sistemas.find((x) => x.id === op.sistema);
    return arma ? desdeQuando(c.mundo.inventos, JSON.stringify(arma)).ano : 0;
  }
  if (op.tipo === 'frente') {
    if (op.acao === 'emprestar') return 1964;
    if (op.acao === 'espaco' || op.acao === 'marte' || op.acao === 'feito') return 1970;
    if (op.acao === 'ciencia') return 1950;
    const nicho = op.acao === 'negocio' ? c.frentes.negocios.find((x) => x.id === op.id) : undefined;
    return nicho ? desdeQuando(c.mundo.inventos, JSON.stringify(nicho)).ano : 0;
  }
  return op.ativo === 'cripto' ? 2012 : op.ativo === 'fii' ? 1994 : 0;
}

/** As listas de onde o motor tira um ao acaso (ou o primeiro que cabe): o que ainda não existe sai, se sobrar alguém. */
const LISTAS = new Set(['textos', 'choque', 'realizada', 'magoa', 'longe', 'perto', 'de_longe', 'm', 'f', 'ocupacoes', 'cidades', 'carreiras', 'mortesPersonagem', 'empresas', 'nascimento', 'epitafios', 'bens', 'obras', 'negocios', 'planos']);
const PASSADOS = new WeakMap<Conteudo, Map<number, Conteudo>>();
/** De que conteúdo cada mundo antigo saiu: quem recebe um já no tempo pode pedir outro ano. */
const DE_HOJE = new WeakMap<Conteudo, Conteudo>();

/** As datas de tudo o que uma peça cita (o que ainda não existia e o jeito de falar de antes): quem não cita nada nunca muda. */
const DATAS = new WeakMap<object, readonly number[]>();
function datasDe(c: Conteudo, peca: object): readonly number[] {
  let v = DATAS.get(peca);
  if (!v) {
    const texto = porExtenso(peca);
    const trocas = trocasDe(c.mundo.antes);
    DATAS.set(peca, (v = [...prontos(c.mundo.inventos).filter((x) => x.re.test(texto)).map((x) => x.desde), ...trocas.filter((x) => texto.search(x.re) >= 0).map((x) => x.ate)]));
  }
  return v;
}

interface Troca {
  ate: number;
  re: RegExp;
  por: string;
}
const TROCAS = new WeakMap<Mundo['antes'], Troca[]>();
function trocasDe(antes: Mundo['antes']): Troca[] {
  let v = TROCAS.get(antes);
  if (!v) TROCAS.set(antes, (v = antes.map((x) => ({ ate: x.ate, re: new RegExp(`(?<![\\p{L}\\d])(?:${x.de})(?![\\p{L}\\d])`, 'giu'), por: x.por }))));
  return v;
}

function trocar(s: string, trocas: readonly Troca[]): string {
  let t = s;
  for (const { re, por } of trocas)
    t = t.replace(re, (...m) => {
      const grupos = m.at(-1) as unknown;
      const dito = typeof grupos === 'object' && grupos !== null ? por.replace(/\$<(\w+)>/g, (_, g: string) => (grupos as Record<string, string>)[g] ?? '') : por;
      const achado = m[0] as string;
      return achado[0] !== achado[0]!.toLowerCase() ? dito[0]!.toUpperCase() + dito.slice(1) : dito;
    });
  return t;
}

/** As linhas que o próprio motor escreveu (a safra, a conta, a notícia), desde esta posição do livro, no jeito de falar da época. */
export function falarComoNaEpoca(e: EstadoVida, c: Conteudo, desde: number): void {
  if (e.ano >= HOJE) return;
  const trocas = trocasDe(c.mundo.antes).filter((x) => e.ano < x.ate);
  if (trocas.length === 0) return;
  for (let i = desde; i < e.historico.length; i++) {
    const h = e.historico[i]!;
    h.texto = trocar(h.texto, trocas);
    if (h.resumo !== undefined) h.resumo = trocar(h.resumo, trocas);
  }
}

/**
 * O mundo como ele era no ano: as listas e as alternâncias perdem o que ainda não existe, e o que sobra fala do jeito da
 * época. De hoje em diante, é o próprio conteúdo. A cena em que nada antigo sobra continua no índice e espera a vez.
 */
export function doTempo(dado: Conteudo, ano: number): Conteudo {
  const c = DE_HOJE.get(dado) ?? dado;
  if (ano >= HOJE) return c;
  let porAno = PASSADOS.get(c);
  if (!porAno) PASSADOS.set(c, (porAno = new Map()));
  const { inventos, antes } = c.mundo;
  // Dois anos entre as mesmas datas são o mesmo mundo.
  const degrau = Math.max(0, ...inventos.map((x) => x.desde).filter((x) => x <= ano), ...antes.map((x) => x.ate).filter((x) => x <= ano));
  const pronto = porAno.get(degrau);
  if (pronto) return pronto;
  const trocas = trocasDe(antes).filter((x) => ano < x.ate);
  const cabe = (s: string): boolean => desdeQuando(inventos, s).ano <= ano;
  const falar = (s: string): string => {
    let t = s.replace(/\[([^[\]]*\|[^[\]]*)\]/g, (tudo, corpo: string) => {
      const partes = opcoesDe(corpo);
      const antigas = partes.filter(cabe);
      return antigas.length > 0 && antigas.length < partes.length ? `[${antigas.join('|')}]` : tudo;
    });
    return trocar(t, trocas);
  };
  const ver = (x: unknown, lista: boolean, naLista: boolean): unknown => {
    if (typeof x === 'string') return x.includes(' ') || x !== x.toLowerCase() ? falar(x) : x;
    if (Array.isArray(x)) {
      const vistos = x.map((y) => ver(y, false, naLista));
      const cabem = lista ? vistos.filter((y) => cabe(JSON.stringify(y))) : vistos;
      return cabem.length > 0 ? cabem : vistos;
    }
    if (typeof x === 'object' && x !== null)
      // Os trechos de um texto são listas também: { nome: [ …, o último sem condição ] }.
      return Object.fromEntries(Object.entries(x).map(([k, y]) => [k, k === 'inventos' || k === 'antes' ? y : ver(y, LISTAS.has(k) || naLista, k === 'trechos')]));
    return x;
  };
  const peca = <T extends object>(x: T): T => (datasDe(c, x).some((d) => d > ano) ? (ver(x, false, false) as T) : x);
  const v = indexarConteudo({
    storylets: [{ arquivo: '', lista: c.storylets.map(peca) }],
    linhas: c.linhas.map(peca),
    mortes: c.mortes.map(peca),
    marcas: ver(c.marcas, false, false) as Conteudo['marcas'],
    mundo: ver(c.mundo, false, false) as Mundo,
    frentes: ver(c.frentes, false, false) as Conteudo['frentes'],
  });
  DE_HOJE.set(v, c);
  porAno.set(degrau, v);
  return v;
}

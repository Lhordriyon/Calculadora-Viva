/**
 * Modelos de texto:
 *   {nome}            variável
 *   {o|a}             concordância com o gênero de quem joga (masculino|feminino)
 *   {amigo:o|a}       concordância com o gênero de um personagem
 *   [um|outro|mais]   alternância sorteada (combinatória barata contra repetição)
 */
import { acertarCidade } from './frase.ts';
import { sortear, type Rng } from './rng.ts';
import type { Genero } from './tipos.ts';

export interface ContextoTexto {
  rng: Rng;
  genero: Genero;
  /** Valor de uma variável ({nome}, {dinheiro}...), calculado só quando o texto pede. */
  variavel: (nome: string) => string | undefined;
  generoDe: (papel: string) => Genero | undefined;
}

const RE_ALTERNANCIA = /\[([^[\]]*)\]/g;
const RE_VARIAVEL = /\{([^{}]*)\}/g;

/** Divide as opções de uma alternância nos "|" que não estão dentro de {chaves}. */
export function opcoesDe(corpo: string): string[] {
  const opcoes: string[] = [];
  let atual = '';
  let chaves = 0;
  for (const ch of corpo) {
    if (ch === '{') chaves++;
    else if (ch === '}') chaves--;
    if (ch === '|' && chaves === 0) {
      opcoes.push(atual);
      atual = '';
    } else {
      atual += ch;
    }
  }
  opcoes.push(atual);
  return opcoes;
}

export function renderizar(modelo: string, ctx: ContextoTexto): string {
  if (!modelo.includes('[') && !modelo.includes('{')) return modelo;
  const comAlternancias = modelo.replace(RE_ALTERNANCIA, (_m, corpo: string) => sortear(ctx.rng, opcoesDe(corpo)));
  let saida = '';
  let fim = 0;
  for (const m of comAlternancias.matchAll(RE_VARIAVEL)) {
    saida += comAlternancias.slice(fim, m.index);
    fim = m.index + m[0].length;
    const valor = resolver(m[1]!, ctx);
    saida += abreFrase(saida) ? capitalizar(valor) : valor;
  }
  return acertarCidade(saida + comAlternancias.slice(fim));
}

/** Depois de "Dr. " não começa frase. */
const RE_ABREVIATURA = /(^|[^\p{L}])(dra?|sra?|profa?|etc|av|n|d|s\.a)\.\s+$/iu;

/** O que já foi escrito termina uma frase: o que vem agora ("sua mãe") abre a próxima, com maiúscula. O começo do texto é de quem chama. */
function abreFrase(antes: string): boolean {
  return /(^|[^.])[.!?][”"’)]?\s+[“"]?$/u.test(antes) && !/[!?][”"’]\s+$/u.test(antes) && !RE_ABREVIATURA.test(antes);
}

function resolver(corpo: string, ctx: ContextoTexto): string {
  const doisPontos = corpo.indexOf(':');
  if (doisPontos >= 0) {
    const papel = corpo.slice(0, doisPontos);
    const [masc = '', fem = ''] = corpo.slice(doisPontos + 1).split('|');
    return ctx.generoDe(papel) === 'f' ? fem : masc;
  }
  if (corpo.includes('|')) {
    const [masc = '', fem = ''] = corpo.split('|');
    return ctx.genero === 'f' ? fem : masc;
  }
  return ctx.variavel(corpo) ?? 'alguém';
}

export interface AnaliseModelo {
  /** Variáveis simples usadas ({nome}, {preco}...). */
  variaveis: string[];
  /** Personagens usados em concordância ({amigo:o|a}). */
  concordancias: string[];
  erros: string[];
}

/** Lê um modelo sem renderizar: usado pelo validador. */
export function analisarModelo(modelo: string): AnaliseModelo {
  const erros: string[] = [];
  // Permitido: {variável} dentro de [alternância]. Proibido: [ dentro de [ ou de {, { dentro de {.
  const pilha: string[] = [];
  for (const ch of modelo) {
    if (ch === '[') {
      if (pilha.length > 0) erros.push('"[" aninhado');
      pilha.push('[');
    } else if (ch === '{') {
      if (pilha.includes('{')) erros.push('"{" aninhado');
      pilha.push('{');
    } else if (ch === ']' || ch === '}') {
      const esperado = ch === ']' ? '[' : '{';
      if (pilha.pop() !== esperado) erros.push(`"${ch}" sem abertura correspondente`);
    }
  }
  if (pilha.length > 0) erros.push('colchete ou chave sem fechamento');

  for (const m of modelo.matchAll(RE_ALTERNANCIA)) {
    const corpo = m[1] ?? '';
    if (opcoesDe(corpo).length < 2) erros.push(`alternância sem opções: [${corpo}]`);
  }

  const variaveis: string[] = [];
  const concordancias: string[] = [];
  for (const m of modelo.matchAll(RE_VARIAVEL)) {
    const corpo = m[1] ?? '';
    const doisPontos = corpo.indexOf(':');
    if (doisPontos >= 0) {
      concordancias.push(corpo.slice(0, doisPontos));
      if (corpo.slice(doisPontos + 1).split('|').length !== 2) erros.push(`concordância precisa de duas formas: {${corpo}}`);
    } else if (corpo.includes('|')) {
      if (corpo.split('|').length !== 2) erros.push(`concordância precisa de duas formas: {${corpo}}`);
    } else {
      variaveis.push(corpo);
    }
  }
  return { variaveis, concordancias, erros };
}

/** Comprimento da maior renderização possível (variável conta como 12 caracteres). */
export function comprimentoMaximo(modelo: string): number {
  const semAlternancia = modelo.replace(RE_ALTERNANCIA, (_m, corpo: string) =>
    opcoesDe(corpo).reduce((maior, o) => (o.length > maior.length ? o : maior), ''),
  );
  return semAlternancia.replace(RE_VARIAVEL, (_m, corpo: string) => {
    if (corpo.includes('|')) return corpo.slice(corpo.indexOf(':') + 1).split('|').reduce((a, b) => (b.length > a.length ? b : a), '');
    return 'x'.repeat(12);
  }).length;
}

function umaCasa(x: number): string {
  const r = Math.round(x * 10) / 10;
  return Number.isInteger(r) ? String(r) : String(r).replace('.', ',');
}

/** "1,9 milhão", "2 milhões": pelo número que a pessoa lê, e não pelo que foi arredondado. */
export const plural = (txt: string, um: string, muitos: string): string => (/^[01](,|$)/.test(txt) ? um : muitos);

/** "R$ 850", "R$ 4,5 mil", "R$ 45 mil", "R$ 1,2 milhão". */
export function formatarDinheiro(valor: number): string {
  const sinal = valor < 0 ? '-' : '';
  const v = Math.abs(valor);
  if (v >= 0.005 && v < 0.995) return `${sinal}R$ ${v.toFixed(2).replace('.', ',')}`;
  if (Math.round(v) < 1000) return `${sinal}R$ ${Math.round(v)}`;
  const mil = v / 1000;
  if (Math.round(mil) < 1000) return `${sinal}R$ ${mil < 10 ? umaCasa(mil) : Math.round(mil)} mil`;
  const mi = v / 1e6;
  if (Math.round(mi) < 1000) {
    const txt = mi < 10 ? umaCasa(mi) : String(Math.round(mi));
    return `${sinal}R$ ${txt} ${plural(txt, 'milhão', 'milhões')}`;
  }
  const bi = v / 1e9;
  if (Math.round(bi) < 1000) {
    const txt = bi < 10 ? umaCasa(bi) : String(Math.round(bi));
    return `${sinal}R$ ${txt} ${plural(txt, 'bilhão', 'bilhões')}`;
  }
  const tri = v / 1e12;
  if (Math.round(tri) < 1000) {
    const txt = tri < 10 ? umaCasa(tri) : String(Math.round(tri));
    return `${sinal}R$ ${txt} ${plural(txt, 'trilhão', 'trilhões')}`;
  }
  // As dinastias longas chegam lá: "R$ 6638 trilhões" ninguém lê.
  const quatri = v / 1e15;
  const txt = quatri < 10 ? umaCasa(quatri) : Math.round(quatri).toLocaleString('pt-BR');
  return `${sinal}R$ ${txt} ${plural(txt, 'quatrilhão', 'quatrilhões')}`;
}

/**
 * Duas porcentagens que o texto compara ("9,6% não pagam os 10%"): inteiras quando a diferença aparece; se o
 * arredondamento as igualasse, com uma casa e para o lado certo, para a frase não se contradizer.
 */
export function porcentagensComparadas(x: number, minimo: number): [string, string] {
  // As casas que forem precisas para os dois números não parecerem iguais, até o centésimo.
  for (const casas of [0, 1, 2]) {
    const [a, b] = [x, minimo].map((v) => `${Number((v * 100).toFixed(casas))}%`.replace('.', ',')) as [string, string];
    if (a !== b || x === minimo) return [a, b];
  }
  const alvo = `${Number((minimo * 100).toFixed(1))}%`.replace('.', ',');
  return [x < minimo ? `quase ${alvo}` : `um fio mais que ${alvo}`, alvo];
}

/** Os pedidos diante do que a empresa entrega (1 = o que ela dá conta): "os pedidos passam 30% do que a empresa entrega", "são 10 vezes o que a empresa entrega". */
export function pedidosDiante(ocupacao: number): string {
  if (Math.round(ocupacao) >= 100) return `os pedidos são ${ocupacao > 100 ? 'mais de ' : ''}cem vezes o que a empresa entrega`;
  if (ocupacao >= 1.95) return `os pedidos são ${umaCasa(ocupacao < 10 ? ocupacao : Math.round(ocupacao))} vezes o que a empresa entrega`;
  return `os pedidos passam ${Math.round(Math.max(0, ocupacao - 1) * 100)}% do que a empresa entrega`;
}

/** Primeira letra maiúscula (para resumos que abrem frase). */
export function capitalizar(s: string): string {
  return s.length === 0 ? s : s[0]!.toLocaleUpperCase('pt-BR') + s.slice(1);
}

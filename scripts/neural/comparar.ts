/**
 * O que mudou no jogo (I-266): a rede aprendeu como a vida andava; diante de vidas novas, o que ela erra sempre para o
 * mesmo lado é uma regra que mudou, de propósito ou sem querer.
 *
 * Um erro pequeno some no barulho de um ano, mas não no de milhares: cada vida dá uma média do que sobrou (o que veio
 * menos o esperado), em cada situação, e a média das vidas novas é comparada com a das vidas de referência. A vida é a
 * unidade, não o ano: anos da mesma vida não são amostras independentes.
 */
import type { VidaObservada } from '../../src/motor/observacao.ts';
import { transicoesDe, VARIAVEIS, type ModeloDoMundo, type Transicao } from './mundo.ts';

/** As situações em que o desvio é medido. */
export const SITUACOES: readonly { id: string; nome: string; vale: (v: VidaObservada, i: number) => boolean }[] = [
  { id: 'todas', nome: 'em qualquer ano', vale: () => true },
  { id: 'jovem', nome: 'até os 17 anos', vale: (v, i) => v.anos[i]!.idade < 18 },
  { id: 'adulto', nome: 'dos 18 aos 64', vale: (v, i) => v.anos[i]!.idade >= 18 && v.anos[i]!.idade < 65 },
  { id: 'velho', nome: 'depois dos 65', vale: (v, i) => v.anos[i]!.idade >= 65 },
  { id: 'rico', nome: 'no 1% mais rico', vale: (v, i) => v.anos[i]!.percentil >= 0.99 },
  { id: 'pobre', nome: 'na metade mais pobre', vale: (v, i) => v.anos[i]!.percentil < 0.5 },
  { id: 'dono', nome: 'com empresa', vale: (v, i) => v.anos[i]!.nEmpresas > 0 },
  { id: 'poder', nome: 'no poder', vale: (v, i) => Boolean(v.anos[i]!.cargo || v.anos[i]!.coroa || v.anos[i]!.regime) },
  { id: 'crise', nome: 'na recessão ou na crise', vale: (v, i) => ['recessao', 'crise'].includes(v.anos[i]!.mundo.fase) },
  { id: 'devendo', nome: 'com dívida', vale: (v, i) => v.anos[i]!.divida > 1000 },
];

/** Para cada situação e número, o que cada vida desviou do esperado, em média. */
export type Sobras = number[][][];

export function sobrasDe(vidas: readonly VidaObservada[], esperado: ((t: Transicao) => number[]) | null, escala: readonly number[], mexer?: (t: Transicao, v: VidaObservada, i: number) => void): Sobras {
  const saida: Sobras = SITUACOES.map(() => VARIAVEIS.map(() => []));
  for (const v of vidas) {
    const soma = SITUACOES.map(() => ({ n: 0, s: VARIAVEIS.map(() => 0) }));
    transicoesDe([v]).forEach((t, i) => {
      mexer?.(t, v, i);
      const e = esperado?.(t);
      const sobra = t.y.map((y, j) => Math.max(-3, Math.min(3, (y - (e?.[j] ?? 0)) / escala[j]!)));
      SITUACOES.forEach((k, q) => {
        if (!k.vale(v, i)) return;
        soma[q]!.n++;
        sobra.forEach((x, j) => (soma[q]!.s[j]! += x));
      });
    });
    soma.forEach((x, q) => {
      if (x.n >= 5) x.s.forEach((y, j) => saida[q]![j]!.push(y / x.n));
    });
  }
  return saida;
}

export interface Mudanca {
  situacao: number;
  variavel: number;
  /** Quantos desvios-padrão a média das vidas novas está da média das de referência. */
  z: number;
  /** O tamanho do desvio, na escala da variável. */
  tamanho: number;
  vidas: number;
}

/** A partir de quantos desvios vale contar: 170 comparações de uma vez pedem um corte alto. */
export const CORTE_DA_MUDANCA = 4.5;

export function mudancas(antes: Sobras, agora: Sobras, escala: readonly number[]): Mudanca[] {
  const saida: Mudanca[] = [];
  const media = (x: number[]): number => x.reduce((s, y) => s + y, 0) / x.length;
  const variancia = (x: number[], m: number): number => x.reduce((s, y) => s + (y - m) ** 2, 0) / Math.max(1, x.length - 1);
  antes.forEach((porVar, q) =>
    porVar.forEach((a, j) => {
      const b = agora[q]![j]!;
      if (a.length < 12 || b.length < 12) return;
      const ma = media(a);
      const mb = media(b);
      const erro = Math.sqrt(variancia(a, ma) / a.length + variancia(b, mb) / b.length + 1e-6);
      saida.push({ situacao: q, variavel: j, z: (mb - ma) / erro, tamanho: (mb - ma) * escala[j]!, vidas: b.length });
    }),
  );
  return saida.sort((a, b) => Math.abs(b.z) - Math.abs(a.z));
}

/** Erros pequenos e sistemáticos, como os que uma regra errada faz em toda vida. */
export const SISTEMATICOS: readonly { id: string; nome: string; mexer: (t: Transicao, v: VidaObservada, i: number) => void }[] = (() => {
  const j = (id: string): number => VARIAVEIS.findIndex((v) => v.id === id);
  const em = (id: string, quanto: number, vale: (v: VidaObservada, i: number) => boolean) => (t: Transicao, v: VidaObservada, i: number): void => {
    if (vale(v, i)) t.y[j(id)]! += quanto;
  };
  const f = (v: VidaObservada, i: number) => v.anos[i]!;
  return [
    { id: 'empresa_10', nome: 'a empresa que rende 10% a mais por ano', mexer: em('empresas', Math.log10(1.1), (v, i) => f(v, i).nEmpresas > 0) },
    { id: 'renda_velho', nome: 'a aposentadoria que perde 5% por ano', mexer: em('renda', Math.log10(0.95), (v, i) => f(v, i).idade >= 65 && f(v, i).renda > 5000) },
    { id: 'juro', nome: 'a dívida que cresce 10% a mais por ano', mexer: em('divida', Math.log10(1.1), (v, i) => f(v, i).divida > 1000) },
    { id: 'desemprego', nome: 'o desemprego que sobe 0,3 ponto por ano', mexer: em('desemprego', 0.3 / 4, () => true) },
    { id: 'pib', nome: 'o PIB que cresce 0,5 ponto a mais', mexer: em('pib', 10 * Math.log10(1.005), () => true) },
    { id: 'felicidade', nome: 'a felicidade que cai 1 ponto por ano na crise', mexer: em('felicidade', -1 / 20, (v, i) => ['recessao', 'crise'].includes(f(v, i).mundo.fase)) },
    { id: 'conta', nome: 'a conta de quem tem empresa que ganha 10% por ano do nada', mexer: em('caixa', Math.log10(1.1), (v, i) => f(v, i).nEmpresas > 0) },
  ];
})();

/** Quantos dos erros sistemáticos aparecem em grupos de `n` vidas, com a rede e sem ela (a mesma conta, sem contexto). */
export function provarSistematicos(m: ModeloDoMundo, referencia: readonly VidaObservada[], novas: readonly VidaObservada[], grupos: number): { linhas: { id: string; nome: string; rede: number; regua: number }[]; alarmeRede: number; alarmeRegua: number; n: number } {
  const esperado = (t: Transicao): number[] => m.esperado(t.x);
  const n = Math.floor(novas.length / grupos);
  const lotes = Array.from({ length: grupos }, (_, g) => novas.slice(g * n, (g + 1) * n));
  const base = { rede: sobrasDe(referencia, esperado, m.escala), regua: sobrasDe(referencia, null, m.escala) };
  const apita = (quem: 'rede' | 'regua', lote: readonly VidaObservada[], mexer?: (t: Transicao, v: VidaObservada, i: number) => void): boolean =>
    Math.abs(mudancas(base[quem], sobrasDe(lote, quem === 'rede' ? esperado : null, m.escala, mexer), m.escala)[0]?.z ?? 0) > CORTE_DA_MUDANCA;
  const parte = (quem: 'rede' | 'regua', mexer?: (t: Transicao, v: VidaObservada, i: number) => void): number => lotes.filter((l) => apita(quem, l, mexer)).length / grupos;
  return {
    linhas: SISTEMATICOS.map((x) => ({ id: x.id, nome: x.nome, rede: parte('rede', x.mexer), regua: parte('regua', x.mexer) })),
    alarmeRede: parte('rede'),
    alarmeRegua: parte('regua'),
    n,
  };
}

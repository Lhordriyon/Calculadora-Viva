/**
 * O que mudou no jogo entre duas rodadas (I-266): `npm run observatorio -- --comparar=ANTES.json`.
 *
 * Um erro pequeno some no barulho de um ano, mas não no de milhares: cada vida dá uma média do que mudou por ano, em cada
 * situação, e a média das vidas novas é comparada com a das de referência. A vida é a unidade, não o ano: anos da mesma
 * vida não são amostras independentes. A rede do mundo foi testada aqui e não achou mais que esta conta: ficou a conta.
 */
import type { VidaObservada } from '../../src/motor/observacao.ts';
import { transicoesDe, VARIAVEIS, type Transicao } from './mundo.ts';

type Mexer = (t: Transicao, v: VidaObservada, i: number) => void;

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

/** Para cada situação e número, o que mudou por ano em cada vida, em média. */
export type Sobras = number[][][];

/** O tamanho comum da mudança de um ano, em cada número. */
export function escalaDe(vidas: readonly VidaObservada[]): number[] {
  const t = transicoesDe(vidas);
  return VARIAVEIS.map((_, j) => Math.max(0.02, Math.sqrt(t.reduce((s, x) => s + Math.min(4, x.y[j]! ** 2), 0) / Math.max(1, t.length))));
}

export function sobrasDe(vidas: readonly VidaObservada[], escala: readonly number[], mexer?: Mexer): Sobras {
  const saida: Sobras = SITUACOES.map(() => VARIAVEIS.map(() => []));
  for (const v of vidas) {
    const soma = SITUACOES.map(() => ({ n: 0, s: VARIAVEIS.map(() => 0) }));
    transicoesDe([v]).forEach((t, i) => {
      mexer?.(t, v, i);
      const sobra = t.y.map((y, j) => Math.max(-3, Math.min(3, y / escala[j]!)));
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
export const SISTEMATICOS: readonly { id: string; nome: string; mexer: Mexer }[] = (() => {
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

/** Quantos dos erros sistemáticos aparecem em grupos de vidas novas, e quantos grupos sem erro nenhum apitam. */
export function provarSistematicos(referencia: readonly VidaObservada[], novas: readonly VidaObservada[], grupos: number): { linhas: { id: string; nome: string; achou: number }[]; alarme: number; vidas: number } {
  const escala = escalaDe(referencia);
  const n = Math.floor(novas.length / grupos);
  const base = sobrasDe(referencia, escala);
  const parte = (mexer?: Mexer): number => Array.from({ length: grupos }, (_, g) => mudancas(base, sobrasDe(novas.slice(g * n, (g + 1) * n), escala, mexer), escala)[0]).filter((x) => Math.abs(x?.z ?? 0) > CORTE_DA_MUDANCA).length / grupos;
  return { linhas: SISTEMATICOS.map((x) => ({ id: x.id, nome: x.nome, achou: parte(x.mexer) })), alarme: parte(), vidas: n };
}

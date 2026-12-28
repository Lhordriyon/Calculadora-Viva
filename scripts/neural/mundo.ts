/**
 * O modelo do mundo (I-266): uma rede generativa que aprende, com vidas observadas, como um ano vira o outro.
 *
 * Entra a foto do ano, a idade e o que quem joga decidiu; sai uma mistura de normais sobre o que muda em cada número até
 * o ano seguinte. Por ser uma mistura, a rede sabe que quase sempre nada acontece e que às vezes acontece muito; por ser
 * generativa, sorteia anos: anda sozinha dez anos para a frente e imagina a vida que poderia ter sido.
 *
 * Serve para achar erro em dois tamanhos: o ano que ela não geraria (`estranheza`) e a década que nenhum dos futuros
 * imaginados alcança (`imaginarDecada`), que pega a deriva lenta, em que cada ano sozinho parece normal.
 * Estranho não é errado: o relatório trata como hipótese.
 */
import { AREAS, type FotoDoAno, type VidaObservada } from '../../src/motor/observacao.ts';
import { criarRng, misturar, type Rng } from '../../src/motor/rng.ts';
import { embaralhar, normal, Rede, softmax, sortearPeso, type Pesos } from './rede.ts';

const slog = (x: number): number => Math.sign(x) * Math.log10(1 + Math.abs(x));

/** Os números que a rede acompanha: como ler da foto, já numa escala em que somar faz sentido. */
export const VARIAVEIS: readonly { id: string; nome: string; ler: (f: FotoDoAno) => number }[] = [
  { id: 'caixa', nome: 'dinheiro na conta', ler: (f) => slog(f.caixa / 1000) },
  { id: 'investido', nome: 'investimentos', ler: (f) => slog((f.investido + f.titulos) / 1000) },
  { id: 'bens', nome: 'bens', ler: (f) => slog(f.bens / 1000) },
  { id: 'empresas', nome: 'parte nas empresas', ler: (f) => slog(f.empresas / 1000) },
  { id: 'divida', nome: 'dívida', ler: (f) => slog(f.divida / 1000) },
  { id: 'renda', nome: 'renda', ler: (f) => slog(f.renda / 1000) },
  { id: 'custo', nome: 'gasto do ano', ler: (f) => slog(f.custo / 1000) },
  { id: 'felicidade', nome: 'felicidade', ler: (f) => f.felicidade / 20 },
  { id: 'saude', nome: 'saúde', ler: (f) => f.saude / 20 },
  { id: 'nEmpresas', nome: 'número de empresas', ler: (f) => Math.log2(1 + f.nEmpresas) },
  { id: 'funcionarios', nome: 'funcionários', ler: (f) => slog(f.funcionarios) },
  { id: 'infPessoal', nome: 'influência pessoal', ler: (f) => f.infPessoal / 20 },
  { id: 'infPolitica', nome: 'influência política', ler: (f) => f.infPolitica / 20 },
  { id: 'infNegocios', nome: 'influência nos negócios', ler: (f) => f.infNegocios / 20 },
  { id: 'pib', nome: 'PIB do país', ler: (f) => 10 * Math.log10(Math.max(1, f.mundo.pib)) },
  { id: 'inflacao', nome: 'inflação', ler: (f) => 3 * slog(f.mundo.inflacao) },
  { id: 'desemprego', nome: 'desemprego', ler: (f) => f.mundo.desemprego / 4 },
];
const N = VARIAVEIS.length;
const FASES = ['normal', 'expansao', 'recessao', 'crise'] as const;
/** Quantas normais na mistura. */
const K = 5;
/** O menor desvio (na escala de cada variável): "não mudou nada" não pode valer certeza infinita. */
const DESVIO_MINIMO = 0.03;
const ENTRADAS = N + 1 + FASES.length + AREAS.length + 3;
const SAIDAS = K * (1 + 2 * N);

export interface Transicao {
  /** Onde: a vida (índice) e o ano de chegada. */
  vida: number;
  ano: number;
  x: number[];
  y: number[];
}

export const lerFoto = (f: FotoDoAno): number[] => VARIAVEIS.map((v) => v.ler(f));

function entradaDe(numeros: readonly number[], idade: number, fase: string, decisoes: readonly number[], outros: readonly number[]): number[] {
  return [...numeros.map((v) => v / 5), idade / 50 - 1, ...FASES.map((k) => (k === fase ? 1 : 0)), ...decisoes, ...outros];
}

/** O que quem joga fez no ano, por área, e o que chegou de fora (a herança, a parte do dinheiro que ainda rende). */
function doAno(v: VidaObservada, i: number): { decisoes: number[]; outros: number[] } {
  const a = v.anos[i - 1]!;
  const b = v.anos[i]!;
  const n = new Map<string, number>();
  for (const r of v.registros) if (r.ano === a.ano) for (const k of new Set([r.area, ...r.areas])) n.set(k, (n.get(k) ?? 0) + 1);
  return { decisoes: AREAS.map((k) => Math.log2(1 + (n.get(k) ?? 0)) / 2), outros: [slog((b.recebido ?? 0) / 1000) / 5, a.mercadoCabe ?? 1, a.cargo || a.coroa || a.regime ? 1 : 0] };
}

/** As transições de um conjunto de vidas: cada ano e o que mudou nele. O ano da morte fica de fora (a herança reparte tudo). */
export function transicoesDe(vidas: readonly VidaObservada[]): Transicao[] {
  const saida: Transicao[] = [];
  vidas.forEach((v, k) => {
    if (!v.completa) return;
    const lidas = v.anos.map(lerFoto);
    for (let i = 1; i < v.anos.length - 1; i++) {
      const { decisoes, outros } = doAno(v, i);
      const a = v.anos[i - 1]!;
      saida.push({ vida: k, ano: v.anos[i]!.ano, x: entradaDe(lidas[i - 1]!, a.idade, a.mundo.fase, decisoes, outros), y: lidas[i]!.map((y, j) => y - lidas[i - 1]![j]!) });
    }
  });
  return saida;
}

const LOG2PI = Math.log(2 * Math.PI);
/** A normal acumulada (Abramowitz e Stegun 7.1.26). */
function acumulada(z: number): number {
  const t = 1 / (1 + 0.3275911 * Math.abs(z) / Math.SQRT2);
  const e = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-(z * z) / 2);
  return z >= 0 ? (1 + e) / 2 : (1 - e) / 2;
}

export interface Estranheza {
  /** O log da chance do ano inteiro (quanto menor, mais estranho). */
  log: number;
  /** A variável que menos cabe no que a rede esperava, a chance de um valor tão longe e a faixa em que ela apostava. */
  variavel: number;
  chance: number;
}

export interface PesosDoMundo {
  rede: Pesos;
  escala: number[];
}

export class ModeloDoMundo {
  rede: Rede;
  /** O tamanho típico da mudança de cada variável (o treino e a saída usam a mudança dividida por ele). */
  escala: number[];

  constructor(escala: number[], rede = new Rede([ENTRADAS, 64, 64, SAIDAS], 266)) {
    this.escala = escala;
    this.rede = rede;
  }

  private mistura(x: readonly number[]): { p: number[]; z: Float64Array } {
    const z = this.rede.prever(x);
    return { p: softmax(z, 0, K), z };
  }

  private static media = (k: number, j: number): number => K + k * 2 * N + 2 * j;
  private static desvio = (z: ArrayLike<number>, k: number, j: number): number => DESVIO_MINIMO + Math.exp(Math.max(-8, Math.min(5, z[K + k * 2 * N + 2 * j + 1]! - 1)));

  static treinar(dados: readonly Transicao[], epocas = 14, semente = 266): ModeloDoMundo {
    const escala = Array.from({ length: N }, (_, j) => Math.max(0.02, Math.sqrt(dados.reduce((s, t) => s + Math.min(4, t.y[j]! ** 2), 0) / Math.max(1, dados.length))));
    const m = new ModeloDoMundo(escala, new Rede([ENTRADAS, 64, 64, SAIDAS], semente));
    const r = criarRng(misturar(semente, 9));
    const ordem = dados.map((_, i) => i);
    const g = new Float64Array(SAIDAS);
    const lote = 32;
    for (let ep = 0; ep < epocas; ep++) {
      embaralhar(ordem, r);
      const taxa = 0.003 * (1 - ep / epocas) + 0.0002;
      ordem.forEach((i, n) => {
        m.gradiente(dados[i]!, g);
        m.rede.corrigir(g);
        if (n % lote === lote - 1) m.rede.passo(taxa);
      });
      m.rede.passo(taxa);
    }
    return m;
  }

  /** O gradiente de −log da mistura; devolve a perda. */
  private gradiente(t: Transicao, g: Float64Array): number {
    const { p, z } = this.mistura(t.x);
    const logs = p.map((pk, k) => {
      let l = Math.log(Math.max(1e-12, pk));
      for (let j = 0; j < N; j++) {
        const d = ModeloDoMundo.desvio(z, k, j);
        const e = (t.y[j]! / this.escala[j]! - z[ModeloDoMundo.media(k, j)]!) / d;
        // A cauda é cortada em 8 desvios: o ano absurdo ensina pouco, e não arrasta a rede inteira.
        l -= 0.5 * Math.min(64, e * e) + Math.log(d) + 0.5 * LOG2PI;
      }
      return l;
    });
    const resp = softmax(logs);
    for (let k = 0; k < K; k++) {
      g[k] = p[k]! - resp[k]!;
      for (let j = 0; j < N; j++) {
        const im = ModeloDoMundo.media(k, j);
        const d = ModeloDoMundo.desvio(z, k, j);
        const e = (t.y[j]! / this.escala[j]! - z[im]!) / d;
        const preso = e * e > 64;
        const s = z[im + 1]!;
        g[im] = preso ? (-resp[k]! * Math.sign(e) * 8) / d : (-resp[k]! * e) / d;
        g[im + 1] = s <= -7 || s >= 6 ? 0 : (resp[k]! * (1 - Math.min(64, e * e)) * (d - DESVIO_MINIMO)) / d;
      }
    }
    const maior = Math.max(...logs);
    return -(maior + Math.log(logs.reduce((s2, l) => s2 + Math.exp(l - maior), 0)));
  }

  perda(dados: readonly Transicao[]): number {
    const g = new Float64Array(SAIDAS);
    return dados.reduce((s, t) => s + this.gradiente(t, g), 0) / Math.max(1, dados.length);
  }

  /** O quanto um ano foge do que a rede geraria. */
  estranheza(t: Transicao): Estranheza {
    const { p, z } = this.mistura(t.x);
    const logs = p.map((pk) => Math.log(Math.max(1e-12, pk)));
    let pior = { variavel: 0, chance: 1 };
    for (let j = 0; j < N; j++) {
      const y = t.y[j]! / this.escala[j]!;
      let abaixo = 0;
      for (let k = 0; k < K; k++) {
        const d = ModeloDoMundo.desvio(z, k, j);
        const e = (y - z[ModeloDoMundo.media(k, j)]!) / d;
        abaixo += p[k]! * acumulada(e);
        logs[k]! -= 0.5 * e * e + Math.log(d);
      }
      const chance = 2 * Math.min(abaixo, 1 - abaixo);
      if (chance < pior.chance) pior = { variavel: j, chance: Math.max(1e-9, chance) };
    }
    const maior = Math.max(...logs);
    return { log: maior + Math.log(logs.reduce((s, l) => s + Math.exp(l - maior), 0)), ...pior };
  }

  /** Imagina o que muda em um ano: sorteia da mistura. */
  gerar(x: readonly number[], r: Rng): number[] {
    const { p, z } = this.mistura(x);
    const k = sortearPeso(r, p);
    return this.escala.map((s, j) => (z[ModeloDoMundo.media(k, j)]! + normal(r) * ModeloDoMundo.desvio(z, k, j)) * s);
  }

  /**
   * Imagina `anos` anos a partir de uma foto, com as mesmas decisões que foram tomadas, muitas vezes; devolve, para cada
   * variável, a posição do que aconteceu entre os futuros imaginados, em desvios robustos (0 é o meio).
   */
  imaginarDecada(v: VidaObservada, de: number, anos: number, futuros: number, semente = 1): { variavel: number; desvio: number; meio: number; veio: number } {
    const inicio = lerFoto(v.anos[de]!);
    const fim = lerFoto(v.anos[de + anos]!);
    const r = criarRng(misturar(semente, de, v.semente));
    const passos = Array.from({ length: anos }, (_, i) => doAno(v, de + 1 + i));
    const finais: number[][] = VARIAVEIS.map(() => []);
    for (let f = 0; f < futuros; f++) {
      const x = [...inicio];
      for (let i = 0; i < anos; i++) {
        const a = v.anos[de + i]!;
        const y = this.gerar(entradaDe(x, a.idade, a.mundo.fase, passos[i]!.decisoes, passos[i]!.outros), r);
        for (let j = 0; j < N; j++) x[j]! += y[j]!;
      }
      x.forEach((y, j) => finais[j]!.push(y));
    }
    let pior = { variavel: 0, desvio: 0, meio: 0, veio: 0 };
    finais.forEach((lista, j) => {
      lista.sort((a, b) => a - b);
      const q = (p: number): number => lista[Math.min(lista.length - 1, Math.floor(p * lista.length))]!;
      const largura = Math.max(this.escala[j]!, (q(0.9) - q(0.1)) / 2.56);
      const desvio = (fim[j]! - q(0.5)) / largura;
      if (Math.abs(desvio) > Math.abs(pior.desvio)) pior = { variavel: j, desvio, meio: q(0.5), veio: fim[j]! };
    });
    return pior;
  }

  guardar(): PesosDoMundo {
    return { rede: this.rede.guardar(), escala: this.escala };
  }
  static de(p: PesosDoMundo): ModeloDoMundo {
    return new ModeloDoMundo(p.escala, Rede.de(p.rede));
  }
}

/** A régua simples, para comparar: a maior distância da média, em desvios, sem olhar o contexto. */
export function reguaSimples(dados: readonly Transicao[]): (t: Transicao) => number {
  const media = VARIAVEIS.map((_, j) => dados.reduce((s, t) => s + t.y[j]!, 0) / dados.length);
  const desvio = VARIAVEIS.map((_, j) => Math.max(1e-6, Math.sqrt(dados.reduce((s, t) => s + (t.y[j]! - media[j]!) ** 2, 0) / dados.length)));
  return (t) => Math.max(...t.y.map((y, j) => Math.abs(y - media[j]!) / desvio[j]!));
}

/** Volta da escala da rede para um número que se lê. */
export function emPalavras(j: number, valor: number): string {
  const v = VARIAVEIS[j]!;
  const desfaz = (x: number): number => Math.sign(x) * (10 ** Math.abs(x) - 1);
  const x = ['felicidade', 'saude', 'infPessoal', 'infPolitica', 'infNegocios'].includes(v.id) ? valor * 20 : v.id === 'nEmpresas' ? 2 ** valor - 1 : v.id === 'funcionarios' ? desfaz(valor) : v.id === 'pib' ? 10 ** (valor / 10) : v.id === 'inflacao' ? desfaz(valor / 3) : v.id === 'desemprego' ? valor * 4 : desfaz(valor) * 1000;
  return Math.abs(x) >= 1e12 ? `${(x / 1e12).toFixed(1).replace('.', ',')} tri` : Math.abs(x) >= 1e9 ? `${(x / 1e9).toFixed(1).replace('.', ',')} bi` : Math.abs(x) >= 1e6 ? `${(x / 1e6).toFixed(1).replace('.', ',')} mi` : Math.abs(x) >= 1e4 ? `${Math.round(x / 1e3)} mil` : `${Math.round(x * 10) / 10}`.replace('.', ',');
}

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
import { AREAS, ORIGENS_DO_DINHEIRO, type FotoDoAno, type VidaObservada } from '../../src/motor/observacao.ts';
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
/** Quantas normais na mistura de cada número. */
const K = 4;
/** O menor desvio (na escala de cada variável): "não mudou nada" não pode valer certeza infinita. */
const DESVIO_MINIMO = 0.12;
/** O que aconteceu no ano, pelo nome: cada storylet, operação e regra cai numa de tantas gavetas (a soma do nome escolhe qual). */
const GAVETAS = 64;
const ENTRADAS = N + 1 + FASES.length + AREAS.length + 5 + ORIGENS_DO_DINHEIRO.length + GAVETAS;
/** Para cada número: o peso, a média e o desvio de cada normal. */
const SAIDAS = N * K * 3;
const OCULTAS = [96, 64];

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

const somaDoNome = (t: string): number => [...t].reduce((s, x) => (s * 31 + x.charCodeAt(0)) >>> 0, 7);

/** O que quem joga fez no ano, por área, e o que chegou de fora (a herança, a parte do dinheiro que ainda rende). */
function doAno(v: VidaObservada, i: number): { decisoes: number[]; outros: number[] } {
  const a = v.anos[i - 1]!;
  const b = v.anos[i]!;
  const n = new Map<string, number>();
  for (const r of v.registros) if (r.ano === a.ano) for (const k of new Set([r.area, ...r.areas])) n.set(k, (n.get(k) ?? 0) + 1);
  const gavetas = new Array<number>(GAVETAS).fill(0);
  let ganhou = 0;
  let perdeu = 0;
  for (const r of v.registros) {
    if (r.ano !== a.ano) continue;
    if (r.tipo !== 'ano') {
      if (r.efeito.patrimonio > 0) ganhou += r.efeito.patrimonio;
      else perdeu -= r.efeito.patrimonio;
    }
    // A opção escolhida também diz: aceitar e recusar a mesma proposta são anos diferentes.
    for (const nome of [r.opcoes ? `${r.ref}#${r.opcoes.escolhida}` : r.ref, ...r.refs]) if (nome !== 'ano') gavetas[somaDoNome(nome) % GAVETAS] = 1;
  }
  const veio = ORIGENS_DO_DINHEIRO.map((k) => slog((b.entradas?.[k] ?? 0) / 1000) / 5);
  return { decisoes: AREAS.map((k) => Math.log2(1 + (n.get(k) ?? 0)) / 2), outros: [slog((b.recebido ?? 0) / 1000) / 5, a.mercadoCabe ?? 1, a.cargo || a.coroa || a.regime ? 1 : 0, slog(ganhou / 1000) / 5, slog(perdeu / 1000) / 5, ...veio, ...gavetas] };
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
  /** O quanto cada variável fugiu: −log10 da chance de um valor tão longe (2 é um ano em cem). */
  notas: number[];
  /** A que mais fugiu, depois do corte de cada uma (`cortes`). */
  variavel: number;
  nota: number;
}

export interface PesosDoMundo {
  rede: Pesos;
  escala: number[];
  cortes: number[];
}

export class ModeloDoMundo {
  rede: Rede;
  /** O tamanho típico da mudança de cada variável (o treino e a saída usam a mudança dividida por ele). */
  escala: number[];
  /** A nota a partir da qual cada variável apita, medida em vidas normais que não entraram no treino. */
  cortes: number[] = VARIAVEIS.map(() => 3);

  constructor(escala: number[], rede = new Rede([ENTRADAS, ...OCULTAS, SAIDAS], 266)) {
    this.escala = escala;
    this.rede = rede;
  }

  /** A mistura de um número: os pesos, as médias e os desvios das normais (na escala dele). */
  private static ler(z: ArrayLike<number>, j: number): { p: number[]; m: number[]; d: number[] } {
    const o = j * K * 3;
    const p = softmax(z, o, o + K);
    const m: number[] = [];
    const d: number[] = [];
    for (let k = 0; k < K; k++) {
      m.push(z[o + K + k]!);
      d.push(DESVIO_MINIMO + Math.exp(Math.max(-8, Math.min(5, z[o + 2 * K + k]! - 1))));
    }
    return { p, m, d };
  }

  /**
   * Treina com `dados` e, a cada época, confere em `fora` (vidas que não ensinam nada): fica a rede que melhor previu o que
   * não viu, e o treino para quando ela só decora. Os cortes também saem de `fora`.
   */
  static treinar(dados: readonly Transicao[], fora: readonly Transicao[], epocas = 24, semente = 266): ModeloDoMundo {
    const escala = Array.from({ length: N }, (_, j) => Math.max(0.02, Math.sqrt(dados.reduce((s, t) => s + Math.min(4, t.y[j]! ** 2), 0) / Math.max(1, dados.length))));
    const m = new ModeloDoMundo(escala, new Rede([ENTRADAS, ...OCULTAS, SAIDAS], semente));
    const r = criarRng(misturar(semente, 9));
    const ordem = dados.map((_, i) => i);
    const g = new Float64Array(SAIDAS);
    const x = new Array<number>(ENTRADAS);
    const lote = 32;
    let melhor = { perda: Infinity, rede: m.rede.guardar() };
    let piorou = 0;
    for (let ep = 0; ep < epocas && piorou < 4; ep++) {
      embaralhar(ordem, r);
      const taxa = 0.002 * (1 - ep / epocas) + 0.0002;
      ordem.forEach((i, n) => {
        const t = dados[i]!;
        // Um pouco de ruído na entrada: a rede aprende a vizinhança do ano, não o ano.
        for (let j = 0; j < ENTRADAS; j++) x[j] = t.x[j]! + (j <= N ? 0.03 * normal(r) : 0);
        m.gradiente({ ...t, x }, g);
        m.rede.corrigir(g);
        if (n % lote === lote - 1) m.rede.passo(taxa, 0.002);
      });
      m.rede.passo(taxa, 0.002);
      const perda = m.perda(fora);
      piorou = perda < melhor.perda ? 0 : piorou + 1;
      if (perda < melhor.perda) melhor = { perda, rede: m.rede.guardar() };
    }
    m.rede = Rede.de(melhor.rede);
    m.calibrar(fora);
    return m;
  }

  /** Os cortes: cada variável apita uma vez em `cada` anos normais (um apito por cem anos, somadas todas). */
  calibrar(normais: readonly Transicao[], alarmeFalso = 0.01): void {
    const notas = normais.map((t) => this.estranheza(t).notas);
    this.cortes = cortesDe(notas, alarmeFalso);
  }

  /** O gradiente de −log da mistura de cada número; devolve a perda somada. */
  private gradiente(t: Transicao, g: Float64Array): number {
    const z = this.rede.prever(t.x);
    let perda = 0;
    for (let j = 0; j < N; j++) {
      const { p, m, d } = ModeloDoMundo.ler(z, j);
      const o = j * K * 3;
      const e = m.map((mk, k) => (t.y[j]! / this.escala[j]! - mk) / d[k]!);
      // A cauda é cortada em 8 desvios: o ano absurdo ensina pouco, e não arrasta a rede inteira.
      const logs = p.map((pk, k) => Math.log(Math.max(1e-12, pk)) - 0.5 * Math.min(64, e[k]! ** 2) - Math.log(d[k]!) - 0.5 * LOG2PI);
      const resp = softmax(logs);
      for (let k = 0; k < K; k++) {
        const s = z[o + 2 * K + k]!;
        g[o + k] = p[k]! - resp[k]!;
        g[o + K + k] = (-resp[k]! * Math.max(-8, Math.min(8, e[k]!))) / d[k]!;
        g[o + 2 * K + k] = s <= -7 || s >= 6 ? 0 : (resp[k]! * (1 - Math.min(64, e[k]! ** 2)) * (d[k]! - DESVIO_MINIMO)) / d[k]!;
      }
      const maior = Math.max(...logs);
      perda -= maior + Math.log(logs.reduce((s2, l) => s2 + Math.exp(l - maior), 0));
    }
    return perda;
  }

  perda(dados: readonly Transicao[]): number {
    const g = new Float64Array(SAIDAS);
    return dados.reduce((s, t) => s + this.gradiente(t, g), 0) / Math.max(1, dados.length);
  }

  /** O quanto um ano foge do que a rede geraria, número por número. */
  estranheza(t: Transicao): Estranheza {
    const z = this.rede.prever(t.x);
    const notas = VARIAVEIS.map((_, j) => {
      const { p, m, d } = ModeloDoMundo.ler(z, j);
      const y = t.y[j]! / this.escala[j]!;
      const abaixo = p.reduce((s, pk, k) => s + pk * acumulada((y - m[k]!) / d[k]!), 0);
      const perto = p.reduce((s, pk, k) => s + pk * m[k]!, 0);
      // Uma cauda larga por baixo de tudo: além do que a rede conhece, o que ordena é a distância, não o zero da máquina.
      return -Math.log10(0.99 * 2 * Math.min(abaixo, 1 - abaixo) + 0.01 / (1 + (y - perto) ** 2));
    });
    let variavel = 0;
    let nota = -Infinity;
    notas.forEach((x, j) => {
      if (x - this.cortes[j]! > nota) {
        nota = x - this.cortes[j]!;
        variavel = j;
      }
    });
    return { notas, variavel, nota };
  }

  /** A mudança que a rede espera de cada número (a média da mistura). */
  esperado(x: readonly number[]): number[] {
    const z = this.rede.prever(x);
    return this.escala.map((s, j) => {
      const { p, m } = ModeloDoMundo.ler(z, j);
      return s * p.reduce((soma, pk, k) => soma + pk * m[k]!, 0);
    });
  }

  /** Imagina o que muda em um ano: sorteia cada número da mistura dele. */
  gerar(x: readonly number[], r: Rng): number[] {
    const z = this.rede.prever(x);
    return this.escala.map((s, j) => {
      const { p, m, d } = ModeloDoMundo.ler(z, j);
      const k = sortearPeso(r, p);
      return (m[k]! + normal(r) * d[k]!) * s;
    });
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
    return { rede: this.rede.guardar(), escala: this.escala, cortes: this.cortes };
  }
  static de(p: PesosDoMundo): ModeloDoMundo {
    const m = new ModeloDoMundo(p.escala, Rede.de(p.rede));
    m.cortes = p.cortes;
    return m;
  }
}

/** O corte de cada variável para que, somadas, apitem numa parte `alarmeFalso` dos anos normais. */
export function cortesDe(notas: readonly number[][], alarmeFalso: number): number[] {
  const colunas = VARIAVEIS.map((_, j) => notas.map((n) => n[j]!).sort((a, b) => b - a));
  let quantos = 1;
  let cortes = colunas.map((c) => c[0] ?? 0);
  for (; quantos < notas.length; quantos++) {
    const tentativa = colunas.map((c) => c[quantos]!);
    if (notas.filter((n) => n.some((x, j) => x > tentativa[j]!)).length > alarmeFalso * notas.length) break;
    cortes = tentativa;
  }
  return cortes;
}

/** A régua simples, para comparar: a distância da média, em desvios, número por número, sem olhar o contexto. */
export function reguaSimples(dados: readonly Transicao[]): (t: Transicao) => number[] {
  const media = VARIAVEIS.map((_, j) => dados.reduce((s, t) => s + t.y[j]!, 0) / dados.length);
  const desvio = VARIAVEIS.map((_, j) => Math.max(1e-6, Math.sqrt(dados.reduce((s, t) => s + (t.y[j]! - media[j]!) ** 2, 0) / dados.length)));
  return (t) => t.y.map((y, j) => Math.abs(y - media[j]!) / desvio[j]!);
}

/** Volta da escala da rede para um número que se lê. */
export function emPalavras(j: number, valor: number): string {
  const v = VARIAVEIS[j]!;
  const desfaz = (x: number): number => Math.sign(x) * (10 ** Math.abs(x) - 1);
  const x = ['felicidade', 'saude', 'infPessoal', 'infPolitica', 'infNegocios'].includes(v.id) ? valor * 20 : v.id === 'nEmpresas' ? 2 ** valor - 1 : v.id === 'funcionarios' ? desfaz(valor) : v.id === 'pib' ? 10 ** (valor / 10) : v.id === 'inflacao' ? desfaz(valor / 3) : v.id === 'desemprego' ? valor * 4 : desfaz(valor) * 1000;
  return Math.abs(x) >= 1e12 ? `${(x / 1e12).toFixed(1).replace('.', ',')} tri` : Math.abs(x) >= 1e9 ? `${(x / 1e9).toFixed(1).replace('.', ',')} bi` : Math.abs(x) >= 1e6 ? `${(x / 1e6).toFixed(1).replace('.', ',')} mi` : Math.abs(x) >= 1e4 ? `${Math.round(x / 1e3)} mil` : `${Math.round(x * 10) / 10}`.replace('.', ',');
}

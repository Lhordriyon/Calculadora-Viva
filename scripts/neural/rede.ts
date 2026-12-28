/**
 * Uma rede neural pequena, escrita à mão (I-266): camadas densas com tanh, retropropagação e Adam. Sem biblioteca, sem
 * placa de vídeo e sem internet; o sorteio dos pesos e a ordem do treino saem de uma semente, e a mesma entrada treina
 * a mesma rede. Fica na bancada: o jogo não a carrega.
 */
import { aleatorio, criarRng, type Rng } from '../../src/motor/rng.ts';

export interface Pesos {
  tamanhos: number[];
  w: number[][];
}

/** Um sorteio normal (Box-Muller). */
export function normal(r: Rng): number {
  return Math.sqrt(-2 * Math.log(Math.max(1e-12, aleatorio(r)))) * Math.cos(2 * Math.PI * aleatorio(r));
}

export class Rede {
  tamanhos: number[];
  /** Os pesos de cada camada: `saida` linhas de `entrada + 1` (o último é o viés). */
  w: Float64Array[];
  private g: Float64Array[];
  private m: Float64Array[];
  private v: Float64Array[];
  private a: Float64Array[];
  private d: Float64Array[];
  private passos = 0;
  private somadas = 0;

  constructor(tamanhos: number[], semente = 1) {
    this.tamanhos = tamanhos;
    const r = criarRng(semente);
    const zeros = (): Float64Array[] => tamanhos.slice(1).map((n, k) => new Float64Array(n * (tamanhos[k]! + 1)));
    this.w = zeros();
    this.g = zeros();
    this.m = zeros();
    this.v = zeros();
    this.a = tamanhos.map((n) => new Float64Array(n));
    this.d = tamanhos.map((n) => new Float64Array(n));
    this.w.forEach((w, k) => {
      const entrada = tamanhos[k]!;
      // A última camada começa quase em zero: a rede parte de "nada muda".
      const escala = (k === this.w.length - 1 ? 0.1 : 1) / Math.sqrt(entrada);
      for (let i = 0; i < w.length; i++) w[i] = (i + 1) % (entrada + 1) === 0 ? 0 : normal(r) * escala;
    });
  }

  /** A saída da rede para uma entrada (o vetor é da rede: copie se for guardar). */
  prever(x: ArrayLike<number>): Float64Array {
    this.a[0]!.set(x);
    for (let k = 0; k < this.w.length; k++) {
      const de = this.a[k]!;
      const para = this.a[k + 1]!;
      const w = this.w[k]!;
      const n = de.length;
      const ultima = k === this.w.length - 1;
      for (let j = 0, p = 0; j < para.length; j++) {
        let s = 0;
        for (let i = 0; i < n; i++) s += w[p++]! * de[i]!;
        s += w[p++]!;
        para[j] = ultima ? s : Math.tanh(s);
      }
    }
    return this.a[this.a.length - 1]!;
  }

  /** Soma o gradiente do último `prever` (dPerda/dSaída). */
  corrigir(gradiente: ArrayLike<number>): void {
    this.somadas++;
    this.d[this.d.length - 1]!.set(gradiente);
    for (let k = this.w.length - 1; k >= 0; k--) {
      const de = this.a[k]!;
      const dPara = this.d[k + 1]!;
      const dDe = this.d[k]!;
      const w = this.w[k]!;
      const g = this.g[k]!;
      const n = de.length;
      dDe.fill(0);
      for (let j = 0, p = 0; j < dPara.length; j++) {
        const dj = dPara[j]!;
        for (let i = 0; i < n; i++, p++) {
          g[p]! += dj * de[i]!;
          dDe[i]! += dj * w[p]!;
        }
        g[p++]! += dj;
      }
      if (k > 0) for (let i = 0; i < n; i++) dDe[i]! *= 1 - de[i]! * de[i]!;
    }
  }

  /** Um passo do Adam com o que foi somado desde o último. */
  passo(taxa: number, encolher = 1e-5): void {
    if (this.somadas === 0) return;
    this.passos++;
    const c1 = 1 - 0.9 ** this.passos;
    const c2 = 1 - 0.999 ** this.passos;
    let norma = 0;
    for (const g of this.g) for (let i = 0; i < g.length; i++) norma += (g[i]! / this.somadas) ** 2;
    // O gradiente grande demais (um ano absurdo no lote) é cortado: um exemplo só não derruba a rede.
    const corte = Math.min(1, 5 / Math.max(1e-12, Math.sqrt(norma))) / this.somadas;
    for (let k = 0; k < this.w.length; k++) {
      const w = this.w[k]!;
      const g = this.g[k]!;
      const m = this.m[k]!;
      const v = this.v[k]!;
      for (let i = 0; i < w.length; i++) {
        const x = g[i]! * corte;
        m[i] = 0.9 * m[i]! + 0.1 * x;
        v[i] = 0.999 * v[i]! + 0.001 * x * x;
        w[i]! -= taxa * (m[i]! / c1 / (Math.sqrt(v[i]! / c2) + 1e-8) + encolher * w[i]!);
        g[i] = 0;
      }
    }
    this.somadas = 0;
  }

  guardar(): Pesos {
    return { tamanhos: this.tamanhos, w: this.w.map((w) => [...w]) };
  }

  static de(p: Pesos): Rede {
    const r = new Rede(p.tamanhos);
    r.w = p.w.map((w) => Float64Array.from(w));
    return r;
  }
}

/** Softmax de um pedaço da saída. */
export function softmax(z: ArrayLike<number>, de = 0, ate = z.length): number[] {
  let maior = -Infinity;
  for (let i = de; i < ate; i++) maior = Math.max(maior, z[i]!);
  const p: number[] = [];
  let soma = 0;
  for (let i = de; i < ate; i++) {
    const x = Math.exp(z[i]! - maior);
    p.push(x);
    soma += x;
  }
  return p.map((x) => x / soma);
}

/** Embaralha no lugar, pela semente. */
export function embaralhar<T>(lista: T[], r: Rng): T[] {
  for (let i = lista.length - 1; i > 0; i--) {
    const j = Math.floor(aleatorio(r) * (i + 1));
    [lista[i], lista[j]] = [lista[j]!, lista[i]!];
  }
  return lista;
}

/** Sorteia um índice pelos pesos. */
export function sortearPeso(r: Rng, p: readonly number[]): number {
  let x = aleatorio(r) * p.reduce((s, y) => s + y, 0);
  for (let i = 0; i < p.length; i++) if ((x -= p[i]!) <= 0) return i;
  return p.length - 1;
}

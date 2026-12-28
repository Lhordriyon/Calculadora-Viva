/**
 * O jogador neural (I-267): aprende a jogar olhando vidas observadas, de robôs ou de um arquivo que alguém exportou.
 *
 * São duas redes pequenas. A da sequência gera a próxima decisão (um verbo, uma operação da folha, passar o ano) a partir
 * da vida de agora e das três últimas decisões, como um modelo de linguagem gera a próxima palavra. A do gosto dá uma
 * nota a cada opção de um evento pelo que ela costuma fazer (dinheiro, felicidade, risco, laços) e escolhe na proporção.
 * Aprende do que o registro guarda: ids e números, nenhum nome.
 */
import type { Conteudo } from '../../src/motor/conteudo.ts';
import type { Escolha, Resultado, Storylet } from '../../src/motor/esquema.ts';
import type { FotoDoAno, Registro, VidaObservada } from '../../src/motor/observacao.ts';
import { criarRng, misturar, type Rng } from '../../src/motor/rng.ts';
import { lerFoto } from './mundo.ts';
import { embaralhar, Rede, softmax, sortearPeso, type Pesos } from './rede.ts';

const slog = (x: number): number => Math.sign(x) * Math.log10(1 + Math.abs(x));
const LEMBRA = 3;

/** A decisão como palavra: `agir:estudar`, `aplicar`, `frente:nacao`, `ano`. */
export const palavraDe = (r: Pick<Registro, 'tipo' | 'ref'>): string | null => (r.tipo === 'escolha' ? null : r.tipo === 'acao' ? `agir:${r.ref.split(':')[0]}` : r.tipo === 'ano' ? 'ano' : r.ref);

/** O que uma opção costuma fazer, lido do conteúdo. */
export const TRACOS = ['dinheiro', 'fortuna', 'renda', 'felicidade', 'saúde', 'estudo', 'influência', 'laços', 'mágoa', 'risco', 'cadeia', 'posição'] as const;
export function tracosDaOpcao(s: Storylet, i: number): number[] {
  const esc = s.escolhas![i]!;
  const t = new Array<number>(TRACOS.length).fill(0);
  const somar = (r: Resultado | Escolha | undefined, peso: number): void => {
    for (const [k, v] of Object.entries(r?.efeitos ?? {})) {
      if (k === 'agendar') t[10]! += peso;
      if (k === 'transferir') t[0]! -= peso * 2;
      if (typeof v !== 'number') continue;
      if (k === 'dinheiro') t[0]! += peso * slog(v / 100);
      else if (k === 'divida') t[0]! -= peso * slog(v / 100);
      else if (k === 'patrimonioFator') t[1]! += peso * (v - 1) * 4;
      else if (k === 'renda') t[2]! += peso * slog(v / 100);
      else if (k === 'felicidade') t[3]! += (peso * v) / 4;
      else if (k === 'saude') t[4]! += (peso * v) / 4;
      else if (k === 'inteligencia') t[5]! += (peso * v) / 4;
      else if (/influencia|popularidade|fama/.test(k)) t[6]! += (peso * v) / 6;
      else if (/\.(vinculo|confianca)$/.test(k)) t[7]! += (peso * v) / 8;
      else if (/\.magoa$/.test(k)) t[8]! += (peso * v) / 8;
    }
  };
  somar(esc, 1);
  somar(esc.resultado, 1);
  somar(esc.sucesso, 0.5);
  somar(esc.fracasso, 0.5);
  t[9] = esc.teste ? 1 : 0;
  t[11] = s.escolhas!.length > 1 ? i / (s.escolhas!.length - 1) : 0;
  return t;
}

interface Passo {
  x: number[];
  alvo: number;
}
interface Dilema {
  opcoes: number[][];
  escolhida: number;
}

const situacao = (f: FotoDoAno): number[] => [f.idade / 50 - 1, slog(f.patrimonio / 1000) / 8, f.felicidade / 50 - 1, f.nEmpresas > 0 ? 1 : 0];

export interface PesosDoJogador {
  palavras: string[];
  sequencia: Pesos;
  gosto: Pesos;
}

export class JogadorNeural {
  palavras: string[];
  sequencia: Rede;
  gosto: Rede;

  constructor(palavras: string[], sequencia: Rede, gosto: Rede) {
    this.palavras = palavras;
    this.sequencia = sequencia;
    this.gosto = gosto;
  }

  private entrada(numeros: readonly number[], idade: number, ultimas: readonly string[], noAno: number): number[] {
    const x = [...numeros.map((v) => v / 5), idade / 50 - 1, Math.log2(1 + noAno) / 3];
    for (let k = 1; k <= LEMBRA; k++) {
      const p = ultimas.at(-k);
      for (const w of this.palavras) x.push(w === p ? 1 : 0);
    }
    return x;
  }

  static aprender(c: Conteudo, vidas: readonly VidaObservada[], epocas = 4, semente = 267): { jogador: JogadorNeural; perdaSequencia: number; perdaGosto: number; aoAcaso: { sequencia: number; gosto: number } } {
    const vezes = new Map<string, number>();
    for (const v of vidas) for (const r of v.registros) {
      const p = palavraDe(r);
      if (p) vezes.set(p, (vezes.get(p) ?? 0) + 1);
    }
    const palavras = [...vezes].filter(([, n]) => n >= 3).sort((a, b) => b[1] - a[1]).slice(0, 120).map(([p]) => p);
    const indice = new Map(palavras.map((p, i) => [p, i]));
    const nEntrada = lerFoto(vidas[0]!.anos[0]!).length + 2 + LEMBRA * palavras.length;
    const j = new JogadorNeural(palavras, new Rede([nEntrada, 48, palavras.length], semente), new Rede([TRACOS.length + 4, 16, 1], semente + 1));
    const passos: Passo[] = [];
    const dilemas: Dilema[] = [];
    for (const v of vidas) {
      if (!v.completa) continue;
      const fotos = new Map(v.anos.map((f) => [f.ano, f]));
      const lidas = new Map(v.anos.map((f) => [f.ano, lerFoto(f)]));
      const ultimas: string[] = [];
      let noAno = 0;
      let ano = -1;
      for (const r of v.registros) {
        const f = fotos.get(r.ano);
        if (!f) continue;
        if (r.ano !== ano) {
          ano = r.ano;
          noAno = 0;
        }
        const p = palavraDe(r);
        if (p === null) {
          const s = c.porId.get(r.ref);
          if (r.opcoes && r.opcoes.disponiveis > 1 && s?.escolhas?.length === r.opcoes.total) dilemas.push({ opcoes: s.escolhas.map((_, i) => [...tracosDaOpcao(s, i), ...situacao(f)]), escolhida: r.opcoes.escolhida });
          continue;
        }
        const alvo = indice.get(p);
        if (alvo !== undefined) passos.push({ x: j.entrada(lidas.get(r.ano)!, r.idade, ultimas, noAno), alvo });
        ultimas.push(p);
        noAno++;
      }
    }
    const r = criarRng(misturar(semente, 3));
    let perdaSequencia = 0;
    let perdaGosto = 0;
    for (let ep = 0; ep < epocas; ep++) {
      const taxa = 0.003 * (1 - ep / epocas) + 0.0003;
      perdaSequencia = 0;
      perdaGosto = 0;
      embaralhar(passos, r).forEach((t, n) => {
        const p = softmax(j.sequencia.prever(t.x));
        perdaSequencia -= Math.log(Math.max(1e-9, p[t.alvo]!));
        j.sequencia.corrigir(p.map((q, k) => q - (k === t.alvo ? 1 : 0)));
        if (n % 32 === 31) j.sequencia.passo(taxa);
      });
      j.sequencia.passo(taxa);
      embaralhar(dilemas, r).forEach((d, n) => {
        const p = softmax(d.opcoes.map((o) => j.gosto.prever(o)[0]!));
        perdaGosto -= Math.log(Math.max(1e-9, p[d.escolhida]!));
        d.opcoes.forEach((o, k) => {
          j.gosto.prever(o);
          j.gosto.corrigir([p[k]! - (k === d.escolhida ? 1 : 0)]);
        });
        if (n % 32 === 31) j.gosto.passo(taxa);
      });
      j.gosto.passo(taxa);
    }
    const gostoAoAcaso = dilemas.reduce((s, d) => s + Math.log(d.opcoes.length), 0) / Math.max(1, dilemas.length);
    return { jogador: j, perdaSequencia: perdaSequencia / Math.max(1, passos.length), perdaGosto: perdaGosto / Math.max(1, dilemas.length), aoAcaso: { sequencia: Math.log(palavras.length), gosto: gostoAoAcaso } };
  }

  /** A chance de cada palavra agora. */
  proxima(f: FotoDoAno, ultimas: readonly string[], noAno: number): Map<string, number> {
    const p = softmax(this.sequencia.prever(this.entrada(lerFoto(f), f.idade, ultimas, noAno)));
    return new Map(this.palavras.map((w, i) => [w, p[i]!]));
  }

  /** Escolhe entre as opções livres de um evento, na proporção do gosto aprendido. */
  escolher(s: Storylet, livres: readonly number[], f: FotoDoAno, r: Rng, ousadia = 1): number {
    const notas = livres.map((i) => this.gosto.prever([...tracosDaOpcao(s, i), ...situacao(f)])[0]! / ousadia);
    return livres[sortearPeso(r, softmax(notas))]!;
  }

  /** O que pesa nas escolhas: quanto a nota muda quando cada traço sobe um degrau, na média de situações comuns. */
  pesosDoGosto(): { traco: string; peso: number }[] {
    const bases = [[-0.6, 0.2, 0.2, 0], [0, 0.5, 0.4, 0], [0.4, 0.8, 0.4, 1]];
    return TRACOS.map((traco, k) => {
      const pesos = bases.map((b) => {
        const x = [...new Array<number>(TRACOS.length).fill(0), ...b];
        const antes = this.gosto.prever(x)[0]!;
        x[k] = 1;
        return this.gosto.prever(x)[0]! - antes;
      });
      return { traco, peso: pesos.reduce((s, p) => s + p, 0) / pesos.length };
    }).sort((a, b) => Math.abs(b.peso) - Math.abs(a.peso));
  }

  guardar(): PesosDoJogador {
    return { palavras: this.palavras, sequencia: this.sequencia.guardar(), gosto: this.gosto.guardar() };
  }
  static de(p: PesosDoJogador): JogadorNeural {
    return new JogadorNeural(p.palavras, Rede.de(p.sequencia), Rede.de(p.gosto));
  }
}

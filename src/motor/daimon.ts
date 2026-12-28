/**
 * Daimon (I-289): quem herda e não é jogado vive por conta própria. Uma rede pequena, de pesos fixos, prevê o que cada
 * opção faz nos quatro anos seguintes com a alegria, o corpo, o dinheiro e os laços, e o jeito da pessoa diz o que
 * pesa mais. Os pesos saem da bancada (`npm run daimon`) e não mudam no aparelho: a mesma vida sai sempre igual.
 */
import { jaAgiu } from './acoes.ts';
import { patrimonioTotal } from './campos.ts';
import { motivoParaNaoOperar, operar } from './carteira.ts';
import type { Conteudo } from './conteudo.ts';
import { PESOS_DO_DAIMON } from './daimon-pesos.ts';
import type { Escolha, Resultado, Storylet } from './esquema.ts';
import { continuarComoHerdeiro } from './herdeiro.ts';
import { decidirAcao, decidirDinheiro, type Estrategia } from './robos.ts';
import { aleatorio, criarRng, misturar, type Rng } from './rng.ts';
import type { EstadoVida, MemoriaJogador } from './tipos.ts';
import { agir, avancarAno, escolher } from './vida.ts';

/** O número com sinal na escala dos zeros: mil e um milhão ficam perto o bastante para uma rede pequena. */
export const zeros = (x: number): number => Math.sign(x) * Math.log10(1 + Math.abs(x));

/** O que uma opção costuma fazer, lido do conteúdo. */
export const TRACOS = ['dinheiro', 'fortuna', 'renda', 'felicidade', 'saúde', 'estudo', 'influência', 'laços', 'mágoa', 'risco', 'cadeia', 'posição'] as const;
export function tracosDaOpcao(s: Storylet, i: number): number[] {
  const esc = s.escolhas![i]!;
  const t = new Array<number>(TRACOS.length).fill(0);
  const juntar = (r: Resultado | Escolha | undefined, peso: number): void => {
    for (const [k, v] of Object.entries(r?.efeitos ?? {})) {
      if (k === 'agendar') t[10]! += peso;
      if (k === 'transferir') t[0]! -= peso * 2;
      if (typeof v !== 'number') continue;
      if (k === 'dinheiro') t[0]! += peso * zeros(v / 100);
      else if (k === 'divida') t[0]! -= peso * zeros(v / 100);
      else if (k === 'patrimonioFator') t[1]! += peso * (v - 1) * 4;
      else if (k === 'renda') t[2]! += peso * zeros(v / 100);
      else if (k === 'felicidade') t[3]! += (peso * v) / 4;
      else if (k === 'saude') t[4]! += (peso * v) / 4;
      else if (k === 'inteligencia') t[5]! += (peso * v) / 4;
      else if (/influencia|popularidade|fama/.test(k)) t[6]! += (peso * v) / 6;
      else if (/\.(vinculo|confianca)$/.test(k)) t[7]! += (peso * v) / 8;
      else if (/\.magoa$/.test(k)) t[8]! += (peso * v) / 8;
    }
  };
  juntar(esc, 1);
  juntar(esc.resultado, 1);
  juntar(esc.sucesso, 0.5);
  juntar(esc.fracasso, 0.5);
  t[9] = esc.teste ? 1 : 0;
  t[11] = s.escolhas!.length > 1 ? i / (s.escolhas!.length - 1) : 0;
  return t;
}

/** A vida de agora, em seis números. */
export function situacaoDe(e: EstadoVida): number[] {
  const n = e.entidades['eu']!.n;
  return [e.idade / 50 - 1, zeros(patrimonioTotal(e) / 1000) / 6, (n['felicidade'] ?? 60) / 50 - 1, (n['saude'] ?? 70) / 50 - 1, zeros((n['renda'] ?? 0) / 1000) / 3, lacosDe(e) / 50 - 1];
}
/** Os laços: o vínculo médio de quem está vivo. */
export function lacosDe(e: EstadoVida): number {
  let soma = 0;
  let gente = 0;
  for (const en of Object.values(e.entidades)) if (en.tipo === 'pessoa' && en.id !== 'eu' && en.vivo !== false && en.n['vinculo'] !== undefined) {
    soma += en.n['vinculo'];
    gente++;
  }
  return gente > 0 ? soma / gente : 40;
}

/** O que a rede lê de uma opção: o que ela faz (menos a posição) e a vida de agora. */
export const entradaDoDaimon = (s: Storylet, i: number, e: EstadoVida): number[] => [...tracosDaOpcao(s, i).slice(0, -1), ...situacaoDe(e)];

/** Quatro anos depois: a alegria, o corpo, o dinheiro (em zeros) e os laços, cada um na escala do treino. */
export type Previsao = [alegria: number, corpo: number, dinheiro: number, lacos: number];
export function prever(x: readonly number[]): Previsao {
  let a: readonly number[] = x;
  PESOS_DO_DAIMON.w.forEach((w, k) => {
    const n = a.length;
    const saida: number[] = [];
    for (let j = 0, p = 0; j < PESOS_DO_DAIMON.tamanhos[k + 1]!; j++) {
      let s = 0;
      for (let i = 0; i < n; i++) s += w[p++]! * a[i]!;
      s += w[p++]!;
      saida.push(k === PESOS_DO_DAIMON.w.length - 1 ? s : Math.tanh(s));
    }
    a = saida;
  });
  return a as unknown as Previsao;
}

/** O que pesa para cada jeito (alegria, corpo, dinheiro, laços), e o robô que cuida da ficha e do bolso dele. */
const JEITOS: Record<string, { pesos: Previsao; mao: Estrategia }> = {
  esperto: { pesos: [1, 0.8, 1.6, 0.6], mao: 'cautelosa' },
  bonito: { pesos: [1.4, 0.7, 0.9, 1], mao: 'arriscada' },
  forte: { pesos: [1, 1.6, 0.8, 0.8], mao: 'cautelosa' },
  ansioso: { pesos: [0.9, 1.5, 1.2, 0.8], mao: 'cautelosa' },
  otimista: { pesos: [1.6, 0.7, 0.7, 1], mao: 'arriscada' },
  timido: { pesos: [1.1, 1, 1.1, 0.7], mao: 'cautelosa' },
  carismatico: { pesos: [1.1, 0.6, 0.9, 1.7], mao: 'arriscada' },
  teimoso: { pesos: [0.8, 0.8, 1.5, 0.5], mao: 'arriscada' },
};
export const jeitoDoDaimon = (e: EstadoVida): { pesos: Previsao; mao: Estrategia } => JEITOS[e.entidades['eu']!.t['traco'] ?? ''] ?? { pesos: [1, 1, 1, 1], mao: 'cautelosa' };

/** O quanto o Daimon segue a própria previsão: a melhor opção quase sempre, e às vezes a outra, como gente. */
const FIRMEZA = 6;

/** A opção que esta pessoa escolheria agora. */
export function decidirDaimon(e: EstadoVida, c: Conteudo, r: Rng): number {
  const p = e.pendente!;
  const livres = p.opcoes.flatMap((o, i) => (o.disponivel ? [i] : []));
  const s = c.porId.get(p.storylet);
  if (!s?.escolhas || livres.length < 2) return livres[0] ?? 0;
  const { pesos } = jeitoDoDaimon(e);
  const notas = livres.map((i) => prever(entradaDoDaimon(s, i, e)).reduce((t, v, k) => t + v * pesos[k]!, 0));
  const maior = Math.max(...notas);
  const chances = notas.map((v) => Math.exp(FIRMEZA * (v - maior)));
  let x = aleatorio(r) * chances.reduce((a, b) => a + b, 0);
  for (let k = 0; k < livres.length; k++) if ((x -= chances[k]!) <= 0) return livres[k]!;
  return livres[livres.length - 1]!;
}

/** Vive até o fim sem quem joga. O sorteio dele não é o da vida: o que o mundo faz não depende de quem decide. */
export function viverSozinho(e: EstadoVida, c: Conteudo, memoria?: MemoriaJogador): EstadoVida {
  const r = criarRng(misturar(e.semente, 289));
  const { mao } = jeitoDoDaimon(e);
  e.porConta = true;
  for (let passos = 0; e.vivo && passos < 4000; passos++) {
    if (e.pendente) {
      escolher(e, c, decidirDaimon(e, c, r));
      continue;
    }
    for (const op of decidirDinheiro(mao, e, c, r)) if (motivoParaNaoOperar(e, c, op) === null) operar(e, c, op);
    for (let a = decidirAcao(mao, e, c, r); a && e.vivo && !e.pendente; a = jaAgiu(e) ? null : decidirAcao(mao, e, c, r)) agir(e, c, a.verbo, a.escolha);
    if (e.vivo && !e.pendente) avancarAno(e, c, memoria);
  }
  return e;
}

/** A geração que quem joga não quis jogar: quem herda, vivido do começo ao fim por conta própria. */
export const geracaoSozinha = (morta: EstadoVida, c: Conteudo, memoria?: MemoriaJogador): EstadoVida => viverSozinho(continuarComoHerdeiro(morta, c), c, memoria);

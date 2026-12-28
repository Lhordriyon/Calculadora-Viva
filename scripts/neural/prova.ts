/**
 * A prova do modelo do mundo (I-266): erros plantados em vidas que a rede nunca viu. Uma rede que não acha o que a régua
 * simples não acha não vale o trabalho de treinar; o relatório publica os dois números, lado a lado.
 */
import type { FotoDoAno, VidaObservada } from '../../src/motor/observacao.ts';
import { aleatorio, criarRng } from '../../src/motor/rng.ts';
import { cortesDe, ModeloDoMundo, reguaSimples, transicoesDe, VARIAVEIS, type Transicao } from './mundo.ts';

/** Os erros de dezembro, na forma que aparecem nos números: do ano plantado em diante. */
export const PLANTADOS: readonly { id: string; nome: string; mudar: (f: FotoDoAno) => FotoDoAno }[] = [
  { id: 'conta_errada', nome: 'o dinheiro que cai na conta errada (a conta × 4)', mudar: (f) => ({ ...f, caixa: f.caixa * 4 + 20_000 }) },
  { id: 'renda', nome: 'a renda multiplicada por 3', mudar: (f) => ({ ...f, renda: f.renda * 3 + 5000 }) },
  { id: 'divida', nome: 'a dívida que some ou nasce sozinha', mudar: (f) => ({ ...f, divida: f.divida > 1000 ? 0 : 60_000 }) },
  { id: 'empresa', nome: 'a empresa que passa a valer 6 vezes mais', mudar: (f) => ({ ...f, empresas: f.empresas * 6 + 200_000 }) },
  { id: 'felicidade', nome: 'a felicidade 30 pontos para cima ou para baixo', mudar: (f) => ({ ...f, felicidade: f.felicidade > 50 ? f.felicidade - 30 : f.felicidade + 30 }) },
  { id: 'desemprego', nome: 'o desemprego 7 pontos maior', mudar: (f) => ({ ...f, mundo: { ...f.mundo, desemprego: f.mundo.desemprego + 7 } }) },
  { id: 'pib', nome: 'o PIB 25% maior', mudar: (f) => ({ ...f, mundo: { ...f.mundo, pib: f.mundo.pib * 1.25 } }) },
];
function plantar(v: VidaObservada, i: number, mudar: (f: FotoDoAno) => FotoDoAno): VidaObservada {
  return { ...v, anos: v.anos.map((f, k) => (k < i ? f : mudar(f))) };
}

export interface ResultadoDaProva {
  anos: { id: string; nome: string; rede: number; regua: number }[];
  /** Quantos anos normais, em cem, a régua de corte deixa apitar à toa. */
  alarmeFalso: number;
}


export function provar(m: ModeloDoMundo, treino: readonly Transicao[], vidas: readonly VidaObservada[], quantos = 400, semente = 5): ResultadoDaProva {
  const alarmeFalso = 0.01;
  const regua = reguaSimples(treino);
  // As duas apitam no mesmo número de anos normais destas vidas: a comparação é justa.
  const normais = transicoesDe(vidas);
  const cortesDaRede = cortesDe(normais.map((t) => m.estranheza(t).notas), alarmeFalso);
  const cortesDaRegua = cortesDe(normais.map(regua), alarmeFalso);
  const apita = (notas: number[], cortes: number[]): boolean => notas.some((x, j) => x > cortes[j]!);
  const r = criarRng(semente);
  const boas = vidas.filter((v) => v.completa && v.anos.length > 32);
  const sorteio = (margem: number): { v: VidaObservada; i: number } => {
    const v = boas[Math.floor(aleatorio(r) * boas.length)]!;
    return { v, i: 10 + Math.floor(aleatorio(r) * (v.anos.length - 11 - margem)) };
  };
  const anos = PLANTADOS.map((p) => {
    let rede = 0;
    let simples = 0;
    for (let n = 0; n < quantos; n++) {
      const { v, i } = sorteio(1);
      const t = transicoesDe([plantar({ ...v, anos: v.anos.slice(0, i + 2) }, i, p.mudar)]).at(-1)!;
      if (apita(m.estranheza(t).notas, cortesDaRede)) rede++;
      if (apita(regua(t), cortesDaRegua)) simples++;
    }
    return { id: p.id, nome: p.nome, rede: rede / quantos, regua: simples / quantos };
  });
  return { anos, alarmeFalso };
}

export interface EstudoDoMundo {
  prova: ResultadoDaProva;
  /** Quantas transições ensinaram, e quantas vidas ficaram de fora para a prova. */
  transicoes: number;
  deFora: number;
  /** Os anos que a rede menos esperava, entre as vidas que ela nunca viu. */
  estranhos: { vida: string; ano: number; numero: string; de: number; para: number }[];
}

/** Treina a rede com três quartos das partidas (a família inteira fica de um lado só), prova com o resto e lista os anos estranhos. */
export function estudarOMundo(vidas: readonly VidaObservada[]): EstudoDoMundo {
  const grupo = (v: VidaObservada): number => [...v.partida].reduce((s, x) => (s * 31 + x.charCodeAt(0)) >>> 0, 7) % 8;
  const treino = transicoesDe(vidas.filter((v) => grupo(v) > 1));
  const calibre = vidas.filter((v) => grupo(v) === 1);
  const fora = vidas.filter((v) => grupo(v) === 0);
  const m = ModeloDoMundo.treinar(treino, transicoesDe(calibre), 10);
  const estranhos = transicoesDe(fora)
    .map((t) => ({ t, e: m.estranheza(t) }))
    .sort((a, b) => b.e.nota - a.e.nota)
    .slice(0, 8)
    .map(({ t, e }) => {
      const v = fora[t.vida]!;
      const i = v.anos.findIndex((f) => f.ano === t.ano);
      const def = VARIAVEIS[e.variavel]!;
      const cru = (f: FotoDoAno): number => CRUS[def.id]?.(f) ?? def.ler(f);
      return { vida: `semente ${v.semente}, geração ${v.geracao}${v.estrategia ? `, ${v.estrategia}` : ''}`, ano: t.ano, numero: def.nome, de: cru(v.anos[i - 1]!), para: cru(v.anos[i]!) };
    });
  return { prova: provar(m, treino, fora, 250), transicoes: treino.length, deFora: fora.length, estranhos };
}

/** O número como se lê, para o relatório. */
const CRUS: Record<string, (f: FotoDoAno) => number> = {
  caixa: (f) => f.caixa, investido: (f) => f.investido + f.titulos, bens: (f) => f.bens, empresas: (f) => f.empresas, divida: (f) => f.divida, renda: (f) => f.renda, custo: (f) => f.custo,
  felicidade: (f) => f.felicidade, saude: (f) => f.saude, nEmpresas: (f) => f.nEmpresas, funcionarios: (f) => f.funcionarios, infPessoal: (f) => f.infPessoal, infPolitica: (f) => f.infPolitica, infNegocios: (f) => f.infNegocios,
  pib: (f) => f.mundo.pib, inflacao: (f) => f.mundo.inflacao, desemprego: (f) => f.mundo.desemprego,
};

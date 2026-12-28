/**
 * A prova do modelo do mundo (I-266): erros plantados em vidas que a rede nunca viu. Uma rede que não acha o que a régua
 * simples não acha não vale o trabalho de treinar; o relatório publica os dois números, lado a lado.
 */
import type { FotoDoAno, VidaObservada } from '../../src/motor/observacao.ts';
import { aleatorio, criarRng } from '../../src/motor/rng.ts';
import { cortesDe, ModeloDoMundo, reguaSimples, transicoesDe, type Transicao } from './mundo.ts';

/** Os erros de dezembro, na forma que aparecem nos números: do ano plantado em diante. */
export const PLANTADOS: readonly { id: string; nome: string; mudar: (f: FotoDoAno, anosDepois: number) => FotoDoAno }[] = [
  { id: 'conta_errada', nome: 'o dinheiro que cai na conta errada (a conta × 4)', mudar: (f) => ({ ...f, caixa: f.caixa * 4 + 20_000 }) },
  { id: 'renda', nome: 'a renda multiplicada por 3', mudar: (f) => ({ ...f, renda: f.renda * 3 + 5000 }) },
  { id: 'divida', nome: 'a dívida que some ou nasce sozinha', mudar: (f) => ({ ...f, divida: f.divida > 1000 ? 0 : 60_000 }) },
  { id: 'empresa', nome: 'a empresa que passa a valer 6 vezes mais', mudar: (f) => ({ ...f, empresas: f.empresas * 6 + 200_000 }) },
  { id: 'felicidade', nome: 'a felicidade 30 pontos para cima ou para baixo', mudar: (f) => ({ ...f, felicidade: f.felicidade > 50 ? f.felicidade - 30 : f.felicidade + 30 }) },
  { id: 'desemprego', nome: 'o desemprego 7 pontos maior', mudar: (f) => ({ ...f, mundo: { ...f.mundo, desemprego: f.mundo.desemprego + 7 } }) },
  { id: 'pib', nome: 'o PIB 25% maior', mudar: (f) => ({ ...f, mundo: { ...f.mundo, pib: f.mundo.pib * 1.25 } }) },
];
/** A deriva: nenhum ano assusta, a década sim. */
export const DERIVAS: readonly { id: string; nome: string; mudar: (f: FotoDoAno, anosDepois: number) => FotoDoAno }[] = [
  { id: 'pib_lento', nome: 'o PIB que perde 4% por ano a mais', mudar: (f, n) => ({ ...f, mundo: { ...f.mundo, pib: f.mundo.pib * 0.96 ** n } }) },
  { id: 'desemprego_lento', nome: 'o desemprego que sobe 1 ponto por ano', mudar: (f, n) => ({ ...f, mundo: { ...f.mundo, desemprego: f.mundo.desemprego + n } }) },
  { id: 'conta_lenta', nome: 'a conta que ganha 35% por ano do nada', mudar: (f, n) => ({ ...f, caixa: f.caixa * 1.35 ** n }) },
];

function plantar(v: VidaObservada, i: number, mudar: (f: FotoDoAno, n: number) => FotoDoAno): VidaObservada {
  return { ...v, anos: v.anos.map((f, k) => (k < i ? f : mudar(f, k - i + 1))) };
}

export interface ResultadoDaProva {
  anos: { id: string; nome: string; rede: number; regua: number }[];
  decadas: { id: string; nome: string; rede: number }[];
  /** Quantos anos normais, em cem, a régua de corte deixa apitar à toa. */
  alarmeFalso: number;
}

const quantil = (xs: number[], q: number): number => [...xs].sort((a, b) => a - b)[Math.min(xs.length - 1, Math.floor(q * xs.length))]!;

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
  const DECADA = 10;
  const muitos = 60;
  const limpas: number[] = [];
  for (let n = 0; n < 150; n++) {
    const { v, i } = sorteio(DECADA + 1);
    limpas.push(Math.abs(m.imaginarDecada(v, i, DECADA, muitos, n).desvio));
  }
  const corteDecada = quantil(limpas, 0.95);
  const decadas = DERIVAS.map((p) => {
    let rede = 0;
    for (let n = 0; n < 100; n++) {
      const { v, i } = sorteio(DECADA + 1);
      if (Math.abs(m.imaginarDecada(plantar(v, i + 1, p.mudar), i, DECADA, muitos, n).desvio) > corteDecada) rede++;
    }
    return { id: p.id, nome: p.nome, rede: rede / 100 };
  });
  return { anos, decadas, alarmeFalso };
}

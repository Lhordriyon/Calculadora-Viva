/** A população de robôs que o observatório olha: as trilhas fixas (as mesmas sementes a cada rodada) e como cada uma se joga. */
import type { Conteudo } from '../../src/motor/conteudo.ts';
import { continuarComoHerdeiro, herdeiroPossivel } from '../../src/motor/herdeiro.ts';
import { lembrarVida, novaMemoria } from '../../src/motor/memoria.ts';
import { jogarObservando, type VidaObservada } from '../../src/motor/observacao.ts';
import type { EscolhaOrigem } from '../../src/motor/origem.ts';
import { ESTRATEGIAS, type Estrategia } from '../../src/motor/robos.ts';
import { criarRng, misturar } from '../../src/motor/rng.ts';
import type { MemoriaJogador } from '../../src/motor/tipos.ts';
import { nascer } from '../../src/motor/vida.ts';

export interface Trilha {
  cenario: string;
  estrategia: Estrategia;
  origem: EscolhaOrigem;
  /** A semente de cada vida (comuns) ou a da primeira geração (dinastias). */
  sementes: number[];
  dinastia: boolean;
  geracoes: number;
}

export function plano(rapido = false): Trilha[] {
  const trilhas: Trilha[] = [];
  const jogadores = rapido ? 3 : 12;
  ESTRATEGIAS.forEach((estrategia, i) => {
    for (let j = 0; j < jogadores; j++) {
      const base = 10_000 + 1_000 * i + 10 * j;
      trilhas.push({ cenario: 'comum', estrategia, origem: {}, sementes: [base, base + 1, base + 2, base + 3], dinastia: false, geracoes: 1 });
    }
  });
  const extremos: [string, EscolhaOrigem][] = [
    ['bilionaria', { classe: 6 }],
    ['trilionaria', { classe: 7 }],
    ['realeza', { linhagem: 'realeza' }],
    ['regime', { linhagem: 'regime' }],
  ];
  const porCenario = rapido ? 2 : 8;
  extremos.forEach(([cenario, origem], i) => {
    for (const estrategia of ['arriscada', 'cautelosa'] as const) {
      for (let k = 0; k < porCenario; k++) trilhas.push({ cenario, estrategia, origem, sementes: [20_000 + 1_000 * i + (estrategia === 'arriscada' ? 0 : 500) + k], dinastia: false, geracoes: 1 });
    }
  });
  const dinastias: [string, Estrategia, EscolhaOrigem][] = [
    ['dinastia-rica-arriscada', 'arriscada', { classe: 5 }],
    ['dinastia-rica-cautelosa', 'cautelosa', { classe: 5 }],
    ['dinastia-bilionaria-arriscada', 'arriscada', { classe: 6 }],
    ['dinastia-trilionaria-cautelosa', 'cautelosa', { classe: 7 }],
    ['dinastia-media-arriscada', 'arriscada', { classe: 2 }],
    ['dinastia-pobre-cautelosa', 'cautelosa', { classe: 0 }],
    ['dinastia-realeza-cautelosa', 'cautelosa', { linhagem: 'realeza' }],
    ['dinastia-regime-arriscada', 'arriscada', { linhagem: 'regime' }],
    ['dinastia-sorteada-aleatoria', 'aleatoria', {}],
  ];
  for (const [cenario, estrategia, origem] of dinastias.slice(0, rapido ? 3 : dinastias.length)) {
    trilhas.push({ cenario, estrategia, origem, sementes: [101], dinastia: true, geracoes: rapido ? 3 : 8 });
  }
  return trilhas;
}

/** Joga uma trilha observando cada vida; para em `ate` (a semente e a geração pedidas), se houver. */
export function jogarTrilha(c: Conteudo, t: Trilha, ate?: { semente: number; geracao: number }): VidaObservada[] {
  const saida: VidaObservada[] = [];
  let memoria: MemoriaJogador = novaMemoria();
  if (!t.dinastia) {
    for (const semente of t.sementes) {
      const e = nascer(c, { semente, ano: 2026, origem: t.origem });
      const partida = `${t.cenario}-${semente}`;
      const { vida } = jogarObservando(c, e, t.estrategia, criarRng(misturar(semente, 77)), memoria, { fonte: 'robo', partida, cenario: t.cenario, estrategia: t.estrategia });
      saida.push(vida);
      memoria = lembrarVida(memoria, e);
      if (ate && ate.semente === semente) break;
    }
    return saida;
  }
  const semente = t.sementes[0]!;
  let e = nascer(c, { semente, ano: 2026, origem: t.origem });
  let intervencao = false;
  for (let g = 1; g <= t.geracoes; g++) {
    const robo = criarRng(misturar(semente, 77, g));
    const { vida } = jogarObservando(c, e, t.estrategia, robo, memoria, {
      fonte: 'robo',
      partida: `${t.cenario}-${semente}`,
      cenario: t.cenario,
      estrategia: t.estrategia,
      ...(intervencao ? { intervencao: true } : {}),
    });
    saida.push(vida);
    memoria = lembrarVida(memoria, e);
    if ((ate && ate.semente === semente && ate.geracao === g) || g === t.geracoes) break;
    intervencao = false;
    if (!herdeiroPossivel(e, c)) {
      // A intervenção da bancada: um sobrinho distante leva a família adiante.
      const eu = e.entidades['eu']!;
      eu.n['irmaos'] = Math.max(1, eu.n['irmaos'] ?? 0);
      delete eu.t['testamento'];
      intervencao = true;
      if (!herdeiroPossivel(e, c)) break;
    }
    e = continuarComoHerdeiro(e, c);
  }
  return saida;
}


/**
 * O explorador (I-267): o jogador neural joga vidas inteiras com o inspetor olhando.
 *
 * No jeito `aprendido`, joga como quem ele observou. No `curioso`, a chance se inverte: o que ninguém faz é o que ele mais
 * quer fazer, e as folhas inteiras entram (operacoes.ts). Além do inspetor, três provas que só cabem na bancada: o motor
 * que quebra num toque, comprar e vender na hora com lucro (num clone do estado) e salvar e abrir no meio da vida.
 */
import { acoesDoVerbo, jaAgiu } from '../../src/motor/acoes.ts';
import { patrimonioTotal } from '../../src/motor/campos.ts';
import { motivoParaNaoOperar, operar, type Operacao } from '../../src/motor/carteira.ts';
import type { Comando } from '../../src/motor/caminho.ts';
import { VERBOS } from '../../src/motor/constantes.ts';
import type { Conteudo } from '../../src/motor/conteudo.ts';
import { achar, achadosDe } from '../../src/motor/inspetor.ts';
import { novaMemoria } from '../../src/motor/memoria.ts';
import { comecarObservacao, observarComando, refDaOperacao, terminarObservacao, type VidaObservada } from '../../src/motor/observacao.ts';
import type { EscolhaOrigem } from '../../src/motor/origem.ts';
import { aleatorio, criarRng, misturar, sortear } from '../../src/motor/rng.ts';
import type { EstadoVida, MemoriaJogador } from '../../src/motor/tipos.ts';
import { nascer } from '../../src/motor/vida.ts';
import { escreverSave, lerSave, saveVazio } from '../../src/jogo/salvar.ts';
import type { JogadorNeural } from './jogador.ts';
import { desfazer, sortearOperacao, TIPOS_DE_OPERACAO } from './operacoes.ts';
import { sortearPeso } from './rede.ts';

export type Jeito = 'aprendido' | 'curioso';
/** Quantos comandos por ano, no máximo: o curioso mexeria para sempre. */
const COMANDOS_POR_ANO = { aprendido: 24, curioso: 14 } as const;
const PALAVRAS = [...VERBOS.map((v) => `agir:${v}`), ...TIPOS_DE_OPERACAO];

export interface VidaExplorada {
  vida: VidaObservada;
  /** Quantas operações de cada tipo foram feitas. */
  feitas: Record<string, number>;
}

/** As chaves em que dois estados diferem (até três): o que o save perdeu. */
function diferencas(a: unknown, b: unknown, onde = ''): string[] {
  if (Object.is(a, b)) return [];
  if (typeof a === 'number' && typeof b === 'number' && Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a))) return [];
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return [onde];
  const saida: string[] = [];
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
    saida.push(...diferencas((a as Record<string, unknown>)[k], (b as Record<string, unknown>)[k], onde ? `${onde}.${k}` : k));
    if (saida.length >= 3) break;
  }
  return saida.slice(0, 3);
}

export function explorar(c: Conteudo, jogador: JogadorNeural, jeito: Jeito, semente: number, origem: EscolhaOrigem = {}, memoria: MemoriaJogador = novaMemoria()): VidaExplorada {
  const e: EstadoVida = nascer(c, { semente, ano: 2026, origem });
  const r = criarRng(misturar(semente, 2670));
  const o = comecarObservacao(e, c, { fonte: 'robo', partida: `neural-${jeito}-${semente}`, cenario: 'neural', estrategia: jeito }, memoria);
  const feitas: Record<string, number> = {};
  const ultimas: string[] = [];
  let noAno = 0;
  let quebrou = false;
  const fazer = (cmd: Comando, palavra: string): void => {
    const ano = e.ano;
    try {
      observarComando(o, e, c, memoria, cmd);
    } catch (erro) {
      quebrou = true;
      const x = erro as Error;
      const linha = /src\/motor\/([\w-]+\.ts:\d+)/.exec(x.stack ?? '')?.[1] ?? '?';
      achar(o.inspecao, e, 'excecao', `${palavra} em ${linha}`, x.message.replace(/[\d.]+/g, 'N').slice(0, 120));
      return;
    }
    ultimas.push(palavra);
    feitas[palavra] = (feitas[palavra] ?? 0) + 1;
    noAno = e.ano === ano ? noAno + 1 : 0;
    if (e.ano !== ano && e.vivo && e.idade % 12 === 0) {
      const lido = lerSave(escreverSave({ ...saveVazio(), vida: e }), c).vida;
      for (const d of diferencas(e, lido)) achar(o.inspecao, e, 'save', d.replace(/\d+/g, 'N'), 'o campo volta diferente');
    }
  };
  /** Compra num clone, desfaz na hora e compara. */
  const provarVolta = (op: Operacao): void => {
    const x = structuredClone(e);
    const antes = patrimonioTotal(x);
    const ids = new Set(Object.keys(x.entidades));
    try {
      operar(x, c, op);
      const volta = desfazer(x, op, ids);
      if (!volta || motivoParaNaoOperar(x, c, volta) !== null) return;
      operar(x, c, volta);
    } catch {
      return; // O erro, se houver, aparece no comando de verdade.
    }
    const ganho = patrimonioTotal(x) - antes;
    if (ganho > 1000 && ganho > Math.abs(antes) * 0.001) achar(o.inspecao, e, 'ida_e_volta', refDaOperacao(op as { tipo: string }), `${Math.round(antes)} → ${Math.round(antes + ganho)}`);
  };

  for (let passos = 0; e.vivo && !quebrou && passos < 6000; passos++) {
    const foto = o.vida.anos.at(-1)!;
    if (e.pendente) {
      const s = c.porId.get(e.pendente.storylet)!;
      const livres = e.pendente.opcoes.flatMap((x, i) => (x.disponivel ? [i] : []));
      const i = jeito === 'curioso' && aleatorio(r) < 0.5 ? sortear(r, livres.length > 0 ? livres : [0]) : jogador.escolher(s, livres.length > 0 ? livres : [0], foto, r);
      fazer({ t: 'escolher', i, entrada: e.proximoId }, 'escolher');
      continue;
    }
    const chance = jogador.proxima(foto, ultimas, noAno);
    // Curioso: quanto menos provável, mais ele quer; o que nunca apareceu no que ele aprendeu vale o máximo.
    const pesos = PALAVRAS.map((p) => (jeito === 'aprendido' ? (chance.get(p) ?? 0) : 1 / Math.sqrt((chance.get(p) ?? 0) + 0.002) / (1 + (feitas[p] ?? 0))));
    const passar = jeito === 'aprendido' ? (chance.get('ano') ?? 0.1) : 0.05 * pesos.reduce((s, x) => s + x, 0);
    let feito = false;
    for (let t = 0; t < 14 && !feito && noAno < COMANDOS_POR_ANO[jeito]; t++) {
      const k = sortearPeso(r, [...pesos, passar]);
      if (k === PALAVRAS.length) break;
      const palavra = PALAVRAS[k]!;
      pesos[k] = 0;
      if (palavra.startsWith('agir:')) {
        const verbo = palavra.slice(5) as (typeof VERBOS)[number];
        const da = jaAgiu(e) ? [] : acoesDoVerbo(e, c, verbo);
        if (da.length === 0) continue;
        const a = sortear(r, da);
        fazer({ t: 'agir', verbo, escolha: { id: a.s.id, ator: a.ator } }, palavra);
        feito = true;
        continue;
      }
      const op = sortearOperacao(e, c, r, palavra);
      if (!op) continue;
      if (aleatorio(r) < 0.35) provarVolta(op);
      fazer({ t: 'operar', op }, palavra);
      feito = true;
    }
    if (!feito) fazer({ t: 'ano' }, 'ano');
  }
  const vida = terminarObservacao(o, e);
  vida.achados = achadosDe(o.inspecao);
  return { vida, feitas };
}

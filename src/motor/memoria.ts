/**
 * Memória do jogador entre vidas. Cada vida terminada soma 1 à recência das
 * instâncias de storylet que apareceram; a recência decai pela metade a cada
 * vida. No sorteio, instâncias recentes perdem peso: não somem, só cedem a
 * vez. Também guarda as ações já feitas (as outras aparecem como "novo").
 */
import type { Conteudo } from './conteudo.ts';
import { pressasDepoisDe } from './krisis.ts';
import type { Storylet } from './esquema.ts';
import { parecidasCom } from './novidade.ts';
import { RETORNO } from './regras.ts';
import type { EstadoVida, Lacuna, MemoriaJogador } from './tipos.ts';

export const DECAIMENTO_MEMORIA = 0.5;
export const FORCA_NOVIDADE = 8;

/** Entre as cenas que cabem, a que este aparelho nunca mostrou passa na frente (o peso dela no sorteio, vezes isto). */
export const PESO_DO_INEDITO = 1000;
/** As cenas escritas depois do corte: no save de antes, todo o resto do catálogo entra como já visto. */
const DEPOIS_DO_CORTE = new Set(['storylets/78-liberdade.json', 'storylets/79-topo.json']);

export function novaMemoria(): MemoriaJogador {
  return { vidas: 0, recencia: {}, acoes: {}, lidas: {} };
}

const tem = (o: object, k: string): boolean => Object.prototype.hasOwnProperty.call(o, k);

/**
 * A cena nunca mostrada neste aparelho (nem nesta vida) pesa mais: entre cenas possíveis, vem primeiro a não vista.
 * A memória é a do começo da vida; o que esta vida já mostrou está em `vistos`.
 */
export function fatorDoInedito(memoria: MemoriaJogador | undefined, e: EstadoVida, id: string, instancia: string): number {
  if (!memoria?.lidas || tem(memoria.lidas, id) || e.vistos[instancia] || e.vistos[id]) return 1;
  return PESO_DO_INEDITO;
}

/** O que o save de antes já tinha para ler: o catálogo inteiro, menos o que foi escrito depois do corte. */
export function catalogoAntigo(c: Conteudo): Record<string, number> {
  const lidas: Record<string, number> = {};
  for (const s of c.storylets) if (!DEPOIS_DO_CORTE.has(c.arquivoDe.get(s.id) ?? '')) lidas[s.id] = 1;
  return lidas;
}

/** As cenas que a vida mostrou entram no registro permanente, com as gêmeas (60% das palavras iguais) marcadas juntas. */
function comAsCenasDe(lidas: Record<string, number> | undefined, vida: EstadoVida, c: Conteudo | undefined): Record<string, number> {
  const saida = { ...(lidas ?? {}) };
  for (const [instancia, idades] of Object.entries(vida.vistos)) {
    const id = instancia.split('#')[0]!;
    saida[id] = (tem(saida, id) ? saida[id]! : 0) + idades.length;
    if (c) for (const gemea of parecidasCom(c, id)) if (!tem(saida, gemea)) saida[gemea] = 0;
  }
  return saida;
}

/** A vida largada no meio não entra na recência (não acabou), mas o que ela mostrou foi visto: fica no registro. */
export function lembrarCenas(memoria: MemoriaJogador, vida: EstadoVida, c?: Conteudo): MemoriaJogador {
  return { ...memoria, lidas: comAsCenasDe(memoria.lidas, vida, c) };
}

export function fatorNovidade(memoria: MemoriaJogador | undefined, instancia: string): number {
  if (!memoria) return 1;
  const r = memoria.recencia[instancia] ?? 0;
  return 1 / (1 + FORCA_NOVIDADE * r);
}

export function lembrarVida(memoria: MemoriaJogador, vida: EstadoVida, c?: Conteudo): MemoriaJogador {
  const recencia: Record<string, number> = {};
  for (const [id, r] of Object.entries(memoria.recencia)) {
    const v = r * DECAIMENTO_MEMORIA;
    if (v > 0.01) recencia[id] = v;
  }
  const acoes = { ...(memoria.acoes ?? {}) };
  for (const h of vida.historico) {
    if (!h.instancia || h.tipo === 'regra') continue;
    if (h.tipo === 'acao') acoes[h.ref ?? h.instancia] = (acoes[h.ref ?? h.instancia] ?? 0) + 1;
  }
  for (const instancia of Object.keys(vida.vistos)) recencia[instancia] = (recencia[instancia] ?? 0) + 1;
  const pressa = pressasDepoisDe(memoria.pressa, vida);
  return { vidas: memoria.vidas + 1, recencia, acoes, ...(Object.keys(pressa).length > 0 ? { pressa } : {}), ...(memoria.lidas ? { lidas: comAsCenasDe(memoria.lidas, vida, c) } : {}) };
}

/** Guarda a lacuna de uma cena que acabou de ser vivida. Fora do Brasil não há onde nascer: não vira lacuna. */
export function guardarLacuna(e: EstadoVida, s: Pick<Storylet, 'id' | 'lacuna'>): void {
  const lugar = e.entidades['lugar'];
  if (!s.lacuna || !lugar || lugar.q['exterior']) return;
  const eu = e.entidades['eu']!;
  const nova: Lacuna = { cena: s.id, ano: e.ano, cidade: lugar.nome, nome: eu.nome, genero: eu.genero ?? 'm' };
  e.lacunas = [...(e.lacunas ?? []), nova].slice(-RETORNO.guarda);
}

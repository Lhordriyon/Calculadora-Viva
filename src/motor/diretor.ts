/**
 * O diretor escolhe o que acontece no ano por saliência:
 * peso × especificidade × novidade × tensão.
 *
 * - especificidade: storylets com mais condições falam mais desta vida;
 * - novidade: o que apareceu nas vidas anteriores (memória) ou já nesta cede a vez;
 * - tensão: urgência declarada, e consequência fresca (a qualidade consultada
 *   surgiu há até 2 anos) pesa o dobro, para a causa e o efeito ficarem perto.
 *
 * Um storylet com escolha por ano (o toque é do jogador); agendados e marcos
 * passam na frente; personagens que agem entram na disputa.
 */
import { causasDe, clausulas, idadeDaCausaMaisRecente } from './condicoes.ts';
import { respostaDaSucessao } from './sucessao.ts';
import type { Conteudo } from './conteudo.ts';
import type { Storylet } from './esquema.ts';
import { fatorNovidade } from './memoria.ts';
import { PESO_DO_ANO_PESADO, PESO_DO_PROJETO, RESPIRO_LEVE, RESPIRO_PESADO, ritmo } from './regras.ts';
import { aleatorio, sortearIndice } from './rng.ts';
import { aceitaMorto, atoresPossiveis, elegivel, instanciaDe, cabeAqui } from './storylets.ts';
import type { EstadoVida, MemoriaJogador } from './tipos.ts';

export interface Candidato {
  s: Storylet;
  ator: string | undefined;
  causa: 'diretor' | 'npc';
  /** As causas de quem acontece: o diretor só as calcula para o escolhido (`comCausas`). */
  causas: number[];
  saliencia: number;
  /** Agendado, marco ou tensão alta: acontece sem depender do ritmo do ano. */
  urgente: boolean;
  /** Quem contou (a revelação de um segredo agendada com a fonte): o texto chama essa pessoa de {fonte}. */
  fonte?: string;
}

/** O storylet que só existe com um projeto de pé (lê `projeto_…`): a vida apoia a história começada (projetos.ts). */
const doProjeto = (s: Storylet): boolean => (s.condicoes?.marcas ?? []).some((m) => m.startsWith('projeto_') || m.startsWith('ator.projeto_'));

export function saliencia(s: Storylet, e: EstadoVida, ator: string | undefined, memoria: MemoriaJogador | undefined): number {
  const instancia = instanciaDe(s, ator);
  const especificidade = 1 + 0.25 * clausulas(s.condicoes) + (ator ? 0.25 : 0);
  const vezes = e.vistos[instancia]?.length ?? 0;
  const recente = idadeDaCausaMaisRecente(s.condicoes, e, ator);
  const fresca = recente !== undefined && e.idade - recente <= 2 ? 2 : 1;
  const apoio = doProjeto(s) ? PESO_DO_PROJETO : 1;
  return (s.peso ?? 1) * especificidade * fatorNovidade(memoria, instancia) * (1 / (1 + vezes)) * (s.tensao ?? 1) * fresca * apoio * ritmoDoAno(s, e);
}

/**
 * O ritmo (missão Ω6, I-128): depois de um ano pesado (a felicidade que o que aconteceu tirou passou de
 * `regras.ts › PESO_DO_ANO_PESADO`), a vida respira: as histórias leves ganham a vez e as pesadas esperam. A leveza
 * de um storylet é a média da felicidade que os desfechos dele dão.
 */
const LEVEZA = new WeakMap<Storylet, number>();
function leveza(s: Storylet): number {
  let v = LEVEZA.get(s);
  if (v === undefined) {
    const blocos = [s.efeitos, s.sucesso?.efeitos, s.fracasso?.efeitos, ...(s.escolhas ?? []).flatMap((x) => [x.efeitos, x.resultado?.efeitos, x.sucesso?.efeitos, x.fracasso?.efeitos])];
    const fel = blocos.flatMap((b) => (b && typeof b.felicidade === 'number' ? [b.felicidade] : b ? [0] : []));
    v = fel.length > 0 ? fel.reduce((a, b) => a + b, 0) / fel.length : 0;
    LEVEZA.set(s, v);
  }
  return v;
}

/** A felicidade que o ano passado tirou, no que aconteceu (sem a deriva do ano); guardada pela última entrada do livro. */
const PESO_DO_ANO = new WeakMap<object, number>();
export function pesoDoAnoPassado(e: EstadoVida): number {
  const ultima = e.historico[e.historico.length - 1];
  if (!ultima) return 0;
  const pronto = PESO_DO_ANO.get(ultima);
  if (pronto !== undefined) return pronto;
  let perdeu = 0;
  for (let i = e.historico.length - 1; i >= 0; i--) {
    const h = e.historico[i]!;
    if (h.idade < e.idade - 1) break;
    if (h.idade !== e.idade - 1 || h.tipo === 'regra') continue;
    for (const m of h.mudancas ?? []) if (m.c === 'eu.felicidade' && (m.d ?? 0) < 0) perdeu -= m.d!;
  }
  PESO_DO_ANO.set(ultima, perdeu);
  return perdeu;
}

function ritmoDoAno(s: Storylet, e: EstadoVida): number {
  if (pesoDoAnoPassado(e) < PESO_DO_ANO_PESADO) return 1;
  const l = leveza(s);
  return l >= 1 ? RESPIRO_LEVE : l <= -2 ? RESPIRO_PESADO : 1;
}

/** Entre vários atores possíveis, o preferido pelo storylet (ou todos, se ele não prefere). */
export function preferidos(s: Storylet, e: EstadoVida, atores: (string | undefined)[]): (string | undefined)[] {
  if (!s.preferir || atores.length < 2) return atores;
  const sinal = s.preferir[0] === '-' ? 1 : -1;
  const campo = s.preferir.slice('+ator.'.length);
  const valor = (a: string | undefined): number => (a ? (e.entidades[a]?.n[campo] ?? 0) : 0);
  const melhor = atores.reduce((m, a) => (sinal * valor(a) < sinal * valor(m) ? a : m), atores[0]);
  return [melhor];
}

export function candidatosDe(
  lista: Storylet[],
  e: EstadoVida,
  memoria: MemoriaJogador | undefined,
  causa: 'diretor' | 'npc',
  urgente: (s: Storylet) => boolean,
): Candidato[] {
  const saida: Candidato[] = [];
  for (const s of lista) {
    const atores = preferidos(s, e, atoresPossiveis(s, e).filter((a) => elegivel(s, e, a)));
    for (const ator of atores) {
      saida.push({ s, ator, causa, causas: [], saliencia: saliencia(s, e, ator, memoria), urgente: urgente(s) });
    }
  }
  return saida;
}

/** Sorteia pela saliência; as causas são calculadas só para quem acontece (as das iniciativas já vêm prontas). */
function sortearPorSaliencia(e: EstadoVida, lista: Candidato[]): Candidato | null {
  const i = sortearIndice(e.rng, lista.map((x) => x.saliencia));
  if (i < 0) return null;
  const x = lista[i]!;
  return x.causa === 'diretor' ? { ...x, causas: causasDe(x.s.condicoes, e, x.ator) } : x;
}

/**
 * O storylet do ano. `dePersonagens` são as iniciativas com escolha que os
 * personagens tomaram neste ano (as sem escolha já aconteceram).
 */
export function escolherDoAno(e: EstadoVida, c: Conteudo, memoria: MemoriaJogador | undefined, dePersonagens: Candidato[]): Candidato | null {
  // 1. Agendados vencidos: o primeiro que ainda cabe; os outros esperam um ano. A coroa e o Regime não esperam na fila.
  const devidos = e.agenda.filter((a) => a.ano <= e.ano).sort((x, y) => Number(respostaDaSucessao(y.evento)) - Number(respostaDaSucessao(x.evento)) || x.ano - y.ano);
  let agendado: Candidato | null = null;
  for (const item of devidos) {
    const s = c.porId.get(item.evento);
    const ator = item.ator;
    // Quem contou o segredo precisa ainda estar na vida para a revelação falar dela; sem isso, ela não acontece.
    const comFonte = !item.fonte || e.entidades[item.fonte] !== undefined;
    if (!agendado && s && comFonte && elegivel(s, e, ator) && (!ator || e.entidades[ator]?.vivo !== false || aceitaMorto(s))) {
      e.agenda.splice(e.agenda.indexOf(item), 1);
      const causas = causasDe(s.condicoes, e, ator);
      if (item.origem !== null) causas.unshift(item.origem);
      agendado = { s, ator, causa: 'diretor', causas, saliencia: 1, urgente: true, ...(item.fonte ? { fonte: item.fonte } : {}) };
    } else if ((agendado && s && comFonte && elegivel(s, e, ator)) || (s && s.onde !== 'fora' && !cabeAqui(s, e))) {
      // Outro vem antes, ou a história só cabe no Brasil e quem joga está fora: fica para depois.
      item.ano = e.ano + 1;
    } else {
      e.agenda.splice(e.agenda.indexOf(item), 1);
    }
  }
  if (agendado) return agendado;

  // 2. Marcos da vida elegíveis acontecem sem sorteio de ritmo.
  const daIdade = c.eventosPorIdade[e.idade] ?? [];
  const marcos = candidatosDe(daIdade.filter((s) => s.marco), e, memoria, 'diretor', () => true);
  if (marcos.length > 0) return sortearPorSaliencia(e, marcos);

  // 3. Personagem em crise (tensão alta) passa na frente.
  const urgentes = dePersonagens.filter((x) => x.urgente);
  if (urgentes.length > 0) return sortearPorSaliencia(e, urgentes);

  // 4. Sorteio pelo ritmo da idade, entre eventos e iniciativas de personagens.
  if (aleatorio(e.rng) >= ritmo(e.idade)) return null;
  const pool = [...candidatosDe(daIdade.filter((s) => !s.marco), e, memoria, 'diretor', () => false), ...dePersonagens];
  return sortearPorSaliencia(e, pool);
}

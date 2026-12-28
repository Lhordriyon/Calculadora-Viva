/**
 * Pronoia, a previsão: aonde o ritmo de hoje leva cada plano, em faixas (nunca uma certeza), e o aviso do beco sem
 * saída enquanto ainda dá para fazer alguma coisa. Lê só o que já aconteceu: os últimos anos do livro e o tempo que
 * falta. Não olha o sorteio e não muda o que vem; quem muda é quem joga (dar mais tempo, cortar o resto, largar).
 */
import { anosDaMarca, ler, patrimonioTotal } from './campos.ts';
import { ATIVOS } from './constantes.ts';
import type { Condicoes, DefProjeto } from './esquema.ts';
import { PRONOIA } from './regras.ts';
import { formatarDinheiro } from './texto.ts';
import type { EstadoVida } from './tipos.ts';

export type Faixa = 'aberto' | 'apertado' | 'fechado';
export interface Futuro {
  faixa: Faixa;
  frase: string;
}

/** Quanto uma conta andou por ano, em média, nos últimos anos do livro. */
function ritmoDe(e: EstadoVida, peso: (caminho: string) => number): number {
  const desde = e.ano - PRONOIA.olha;
  let soma = 0;
  for (let i = e.historico.length - 1; i >= 0 && e.historico[i]!.ano > desde; i--) for (const m of e.historico[i]!.mudancas ?? []) if (m.d) soma += m.d * peso(m.c);
  return soma / PRONOIA.olha;
}

const BOLSO = new Set<string>(['eu.dinheiro', ...ATIVOS.map((a) => `eu.${a}`)]);
const noBolso = (c: string): number => (BOLSO.has(c) ? 1 : c === 'eu.divida' ? -1 : 0);

/** Um alvo em reais: do ritmo pela metade ao ritmo dobrado, onde dá para estar no fim do prazo. */
function emReais(agora: number, alvo: number, ritmo: number, falta: number): Futuro {
  const a = agora + ritmo * falta * 0.5;
  const b = agora + ritmo * falta * 2;
  const [de, ate] = a <= b ? [a, b] : [b, a];
  const entre = `Neste ritmo, no fim do prazo: entre ${formatarDinheiro(Math.max(0, de))} e ${formatarDinheiro(Math.max(0, ate))}`;
  if (de >= alvo) return { faixa: 'aberto', frase: `${entre}. Dá.` };
  if (ate >= alvo) return { faixa: 'apertado', frase: `${entre}. Pode dar, pode faltar.` };
  return { faixa: 'fechado', frase: `${entre}. Assim não chega.` };
}

/** Aonde o ritmo de hoje leva a meta; null quando não há o que prever com honestidade. */
export function futuroDaMeta(e: EstadoVida, meta: Condicoes, falta: number): Futuro | null {
  for (const x of meta.marcaHa ?? []) {
    if (!x.min) continue;
    const q = e.entidades['eu']!.q[x.marca];
    const precisa = x.min - (q ? anosDaMarca(e, q) : 0);
    if (precisa > falta) return { faixa: 'fechado', frase: `Ainda pede ${precisa} anos, e o prazo tem ${falta}.` };
    return { faixa: precisa > falta - 3 ? 'apertado' : 'aberto', frase: `Ainda pede ${precisa} anos, e o prazo tem ${falta}.` };
  }
  const m = meta as Record<string, unknown>;
  const min = (chave: string): number | undefined => (m[chave] as { min?: number } | undefined)?.min;
  const patrimonio = min('patrimonio');
  // Com empresa, o patrimônio anda por onde este olhar não alcança: melhor calar que errar.
  if (patrimonio !== undefined) return e.entidades['empresa'] ? null : emReais(patrimonioTotal(e), patrimonio, ritmoDe(e, noBolso), falta);
  const valor = min('empresa.valor');
  if (valor !== undefined) return e.entidades['empresa'] ? emReais(Number(ler(e, 'empresa', 'valor')) || 0, valor, ritmoDe(e, (c) => (c === 'empresa.valor' ? 1 : 0)), falta) : null;
  return null;
}

/** O prazo de um plano, com o tempo a mais que quem joga deu a ele. */
export function prazoDe(e: EstadoVida, def: Pick<DefProjeto, 'id' | 'prazo'>): number {
  return e.entidades['eu']!.t['plano_esticado'] === def.id ? Math.round(def.prazo * PRONOIA.estica) : def.prazo;
}

/** O plano do último aviso, se ainda está de pé. */
export function planoAvisado(e: EstadoVida): string | undefined {
  const id = e.historico.findLast((h) => h.ref === 'pronoia:avisou')?.instancia?.split(/[:#]/)[1];
  return id && e.entidades['eu']!.q[`projeto_${id}`] ? id : undefined;
}

/**
 * O par (I-552): o estoque de uma oficina por modelo, número e lado (`lote`, e `lote_b` para a caixa de outro número). Um par são dois pés do mesmo lote, um de
 * cada lado: 60 esquerdos e 42 direitos são 42 pares e 18 pés que esperam. Vender tira um par e conta uma venda; trocar
 * põe um par no lugar do outro e não conta venda nenhuma; devolver desfaz a venda.
 */
import { definirTexto, somar } from './livro.ts';
import type { Entidade, EstadoVida, Mudanca } from './tipos.ts';

/** O que havia na prateleira de Odete, e a caixa de outro número que a troca usa (um teste confere o texto com isto). */
export const PRATELEIRA = { modelo: 'o preto da escola', lotes: { lote: ['36', 60, 42], lote_b: ['32', 6, 6] } } as const;

export const pares = (x: Entidade): number => Math.min(x.n['esquerdos'] ?? 0, x.n['direitos'] ?? 0);
export const soltos = (x: Entidade): number => Math.abs((x.n['esquerdos'] ?? 0) - (x.n['direitos'] ?? 0));
/** Compatíveis só dentro do mesmo modelo e número: o esquerdo 36 não faz par com o direito 32. */
export const paresDe = (lotes: readonly Entidade[]): number => {
  const juntos = new Map<string, [number, number]>();
  for (const x of lotes) {
    const k = `${x.t['modelo']}/${x.t['numero']}`;
    const [e, d] = juntos.get(k) ?? [0, 0];
    juntos.set(k, [e + (x.n['esquerdos'] ?? 0), d + (x.n['direitos'] ?? 0)]);
  }
  return [...juntos.values()].reduce((s, [e, d]) => s + Math.min(e, d), 0);
};

export type AcaoDosPares = 'contar' | 'completar' | 'entregar' | 'trocar' | 'devolver';

function mover(e: EstadoVida, reg: Mudanca[], x: Entidade, n: number): void {
  somar(e, reg, x.id, 'esquerdos', n, 'pares');
  somar(e, reg, x.id, 'direitos', n, 'pares');
}

export function mexerNosPares(e: EstadoVida, reg: Mudanca[], acao: AcaoDosPares, prometidos = 0): void {
  if (acao === 'contar' || acao === 'completar') {
    for (const [id, [numero, esquerdos, direitos]] of Object.entries(PRATELEIRA.lotes)) {
      e.entidades[id] = { id, tipo: 'lote', nome: `${PRATELEIRA.modelo}, ${numero}`, nascimento: e.ano, vivo: true, n: {}, t: {}, q: {} };
      definirTexto(e, reg, id, 'modelo', PRATELEIRA.modelo);
      definirTexto(e, reg, id, 'numero', numero);
      somar(e, reg, id, 'esquerdos', esquerdos);
      somar(e, reg, id, 'direitos', direitos);
    }
    const x = e.entidades['lote']!;
    if (acao === 'completar') somar(e, reg, x.id, 'direitos', soltos(x), 'pares');
    somar(e, reg, x.id, 'prometidos', prometidos || pares(x));
    return;
  }
  const x = e.entidades['lote'];
  const outro = e.entidades['lote_b'];
  if (!x || !outro) return;
  // A entrega vem antes do que se faz com o par que voltou.
  if (!x.n['vendidos']) {
    const vai = Math.min(pares(x), x.n['prometidos'] ?? 0);
    mover(e, reg, x, -vai);
    somar(e, reg, x.id, 'vendidos', vai, 'pares');
  }
  if (acao === 'trocar' && pares(outro) > 0) {
    mover(e, reg, outro, -1);
    mover(e, reg, x, 1);
    somar(e, reg, x.id, 'trocas', 1, 'pares');
  } else if (acao === 'devolver' && (x.n['vendidos'] ?? 0) > 0) {
    mover(e, reg, x, 1);
    somar(e, reg, x.id, 'vendidos', -1, 'pares');
  }
}

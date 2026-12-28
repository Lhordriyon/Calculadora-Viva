/**
 * Nomos, o portão: antes de uma história acontecer, confere as leis que dá para conferir na hora. O conteúdo já passou
 * pelo validador; isto é a segunda tranca, para o que só se sabe com a vida andando. O que é barrado não acontece, e o
 * livro guarda o motivo. O túnel reprova se algo for barrado numa vida: é defeito da história, não azar de quem joga.
 */
import { aceitaMorto } from './storylets.ts';
import type { Storylet } from './esquema.ts';
import type { EstadoVida } from './tipos.ts';

export interface Proposta {
  s: Storylet;
  ator: string | undefined;
  causas: number[];
  fonte?: string;
}

/** Por que esta história não pode acontecer, ou null. */
export function motivoDoNomos(e: EstadoVida, x: Proposta): string | null {
  if (!e.vivo) return 'a vida acabou';
  if (x.ator !== undefined) {
    const en = e.entidades[x.ator];
    if (!en) return 'a pessoa da história não existe';
    if (en.vivo === false && !aceitaMorto(x.s)) return 'a pessoa da história já morreu';
  }
  if (x.fonte !== undefined && !e.entidades[x.fonte]) return 'quem contou não existe';
  // A causa vem antes: o que ainda não aconteceu não causa nada.
  if (x.causas.some((id) => !Number.isInteger(id) || id < 0 || id >= e.proximoId)) return 'a causa não está no livro';
  const escolhas = x.s.escolhas;
  if (escolhas && escolhas.length === 0) return 'não há o que decidir';
  return null;
}

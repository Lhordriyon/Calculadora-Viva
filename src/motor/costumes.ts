/**
 * O costume (I-286): a escolha pequena que, sozinha, não muda a vida, e que repetida vira o jeito de alguém. O conteúdo
 * diz qual costume a opção alimenta (`costume` na escolha), a entrada do livro guarda, e a cena que cobra aquele costume
 * (`cobra` no storylet) só chega quando há duas escolhas dele, de anos e histórias diferentes, que ninguém lembrou ainda.
 * O texto cita as duas ({antes}) e elas são a causa: nada aqui é estado novo, tudo sai do livro.
 */
import type { Entrada, EstadoVida } from './tipos.ts';

export const COSTUMES = ['crianca', 'presente', 'ausente', 'trabalho', 'calado', 'firme', 'risco', 'cauteloso', 'rua', 'folga'] as const;
export type Costume = (typeof COSTUMES)[number];

interface Contado {
  ultima: Entrada | undefined;
  tamanho: number;
  /** As escolhas de cada costume que nenhuma cena cobrou, da mais antiga à mais nova. */
  soltas: Map<string, Entrada[]>;
}
/** O livro só cresce: a conta de cada livro continua de onde parou. */
const CONTADO = new WeakMap<object, Contado>();

function contar(e: EstadoVida): Map<string, Entrada[]> {
  const ultima = e.historico[e.historico.length - 1];
  const antes = CONTADO.get(e);
  const segue = antes !== undefined && antes.tamanho <= e.historico.length && e.historico[antes.tamanho - 1] === antes.ultima;
  if (segue && antes.tamanho === e.historico.length) return antes.soltas;
  const soltas = segue ? antes.soltas : new Map<string, Entrada[]>();
  for (let i = segue ? antes.tamanho : 0; i < e.historico.length; i++) {
    const h = e.historico[i]!;
    if (h.cobra) {
      const lista = soltas.get(h.cobra);
      if (lista) soltas.set(h.cobra, lista.filter((x) => !h.causas?.includes(x.id)));
    }
    const costume = h.escolha?.costume;
    if (costume) (soltas.get(costume) ?? soltas.set(costume, []).get(costume)!).push(h);
  }
  CONTADO.set(e, { ultima, tamanho: e.historico.length, soltas });
  return soltas;
}

/**
 * As duas escolhas que a cena vai lembrar: as mais recentes ainda não cobradas, de anos passados e de histórias
 * diferentes. Sem as duas, a cena não acontece.
 */
export function escolhasQueVoltam(e: EstadoVida, costume: string, so?: 'tombo'): [Entrada, Entrada] | null {
  const todas = contar(e).get(costume);
  const lista = so ? todas?.filter(foiTombo) : todas;
  if (!lista || lista.length < 2) return null;
  let nova: Entrada | undefined;
  for (let i = lista.length - 1; i >= 0; i--) {
    const h = lista[i]!;
    if (!nova) {
      if (h.idade < e.idade) nova = h;
    } else if (h.idade < nova.idade && h.ref !== nova.ref) return [h, nova];
  }
  return null;
}

/** O risco que doeu: a escolha que tirou alegria. */
const foiTombo = (h: Entrada): boolean => (h.mudancas ?? []).reduce((s, m) => s + (m.c === 'eu.felicidade' ? (m.d ?? 0) : 0), 0) < 0;

/** "Aos 22, você ficou até tarde…; aos 34, se jogou no trabalho…." */
export function textoDasEscolhas([a, b]: readonly [Entrada, Entrada]): string {
  return `Aos ${a.idade}, você ${a.escolha!.resumo}; aos ${b.idade}, ${b.escolha!.resumo}.`;
}

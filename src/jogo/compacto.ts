/**
 * O livro-razão no save. Cada mudança repetia por extenso o caminho, a regra e a contraparte ("mercado.dinheiro",
 * "espelho"), e isso era 70% do save. Aqui o texto do save guarda esses nomes uma vez só, num dicionário, e cada
 * mudança vira uma lista curta. Nada se perde: `expandirVida` devolve a mesma vida, e o motor nunca vê esta forma.
 * Save de antes, por extenso, passa direto.
 */
import type { EstadoVida, Mudanca } from '../motor/tipos.ts';

/** [caminho, variação, regra, contraparte, qualidade, texto]: nomes pelo lugar no dicionário (a partir de 1; 0 é "não tem"), sem os vazios do fim. */
type Curta = (number | string | null)[];

export function compactarVida(vida: EstadoVida): unknown {
  // O nome mais usado ganha o número mais curto: num grupo de muitas empresas, a mesma conta aparece milhares de vezes.
  const usos = new Map<string, number>();
  const contar = (s: string | undefined): void => {
    if (s !== undefined) usos.set(s, (usos.get(s) ?? 0) + 1);
  };
  for (const h of vida.historico)
    for (const m of h.mudancas ?? []) {
      contar(m.c);
      contar(m.r);
      contar(m.p);
    }
  const nomes = [...usos].sort((a, b) => b[1] - a[1]).map(([nome]) => nome);
  const lugar = new Map(nomes.map((nome, i) => [nome, i + 1]));
  const de = (s: string | undefined): number => (s === undefined ? 0 : lugar.get(s)!);
  const curta = (m: Mudanca): Curta => {
    const x: Curta = [de(m.c), m.d ?? null, de(m.r), de(m.p), m.q ?? 0, m.t ?? 0];
    while (x.length > 1 && (x.at(-1) === 0 || x.at(-1) === null) && !(x.length === 2 && x[1] === 0)) x.pop();
    return x;
  };
  const historico = vida.historico.map(({ mudancas, ...h }) => (mudancas ? { ...h, m: mudancas.map(curta) } : h));
  return { ...vida, historico, nomes };
}

const ehObjeto = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);

/** A vida lida do texto, de volta à forma do motor. O que não couber fica como veio, e o esquema do save recusa. */
export function expandirVida(vida: unknown): unknown {
  if (!ehObjeto(vida) || !Array.isArray(vida['nomes']) || !Array.isArray(vida['historico'])) return vida;
  const { nomes, historico, ...resto } = vida as { nomes: unknown[]; historico: unknown[] };
  const longa = (x: unknown): unknown => {
    if (!Array.isArray(x)) return x;
    const [c, d, r, p, q, t] = x as unknown[];
    const nome = (i: unknown): unknown => nomes[Number(i) - 1];
    return {
      c: nome(c),
      ...(d !== undefined && d !== null ? { d } : {}),
      ...(r ? { r: nome(r) } : {}),
      ...(p ? { p: nome(p) } : {}),
      ...(q ? { q } : {}),
      ...(typeof t === 'string' ? { t } : {}),
    };
  };
  return {
    ...resto,
    historico: historico.map((h) => {
      if (!ehObjeto(h) || !Array.isArray(h['m'])) return h;
      const { m, ...entrada } = h as { m: unknown[] };
      return { ...entrada, mudancas: m.map(longa) };
    }),
  };
}

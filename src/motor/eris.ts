/**
 * Éris, o conflito com causa: duas pessoas da sua vida se estranham por uma coisa que aconteceu entre elas, ou por sua
 * causa, e quem joga fica no meio. Nunca briga do nada: a entrada que começou tudo é a causa da cena. Uma vez por par, e
 * no máximo uma briga a cada `ERIS.intervalo` anos.
 */
import type { Conteudo } from './conteudo.ts';
import { ERIS } from './regras.ts';
import { aleatorio, comRamo } from './rng.ts';
import type { Entidade, EstadoVida } from './tipos.ts';

const CENAS = ['o_dinheiro_entre_eles', 'dois_que_nao_se_falam'] as const;
/** As cenas com duas pessoas: {ator} e {fonte}. */
export const CENAS_DE_DOIS: ReadonlySet<string> = new Set(CENAS);
const perto = (en: Entidade | undefined): en is Entidade => !!en && en.tipo === 'pessoa' && en.vivo !== false && !en.q['ausente'] && !en.q['rompido'];

interface Briga {
  evento: (typeof CENAS)[number];
  /** Quem fala com quem joga. */
  ator: string;
  /** O outro lado: {fonte} no texto. */
  outro: string;
  origem: number;
}

/** O que, nos últimos anos, pode ter posto duas pessoas uma contra a outra. */
function motivoRecente(e: EstadoVida): Briga | undefined {
  for (let i = e.historico.length - 1; i >= 0; i--) {
    const h = e.historico[i]!;
    if (e.ano - h.ano > ERIS.memoria) return undefined;
    // Um pagou o plano do outro, e o plano não deu certo.
    if (h.ref === 'regra:plano_nao' && h.ator && perto(e.entidades[h.ator])) {
      const ajuda = e.historico.findLast((a) => a.id < h.id && h.ano - a.ano <= ERIS.plano && a.ref === 'regra:um_ajuda_o_outro' && a.ator === h.ator);
      const quemPagou = ajuda?.mudancas?.find((m) => m.c.endsWith('.dinheiro') && (m.d ?? 0) < 0)?.c.split('.')[0];
      if (quemPagou && quemPagou !== h.ator && perto(e.entidades[quemPagou])) return { evento: 'o_dinheiro_entre_eles', ator: quemPagou, outro: h.ator, origem: h.id };
    }
    // Alguém rompeu com você, e quem gosta dos dois ficou no meio.
    const rompeu = h.mudancas?.find((m) => m.c.endsWith('.rompido') && (m.q ?? 0) > 0)?.c.split('.')[0];
    if (rompeu && e.entidades[rompeu]?.vivo !== false && e.entidades[rompeu]?.q['rompido']) {
      const meio = ['mae', 'pai', 'avo', 'irmao', 'amor', 'filho'].find((p) => p !== rompeu && perto(e.entidades[p]) && (e.entidades[p]!.n['vinculo'] ?? 0) >= 55 && e.ano - (e.entidades[p]!.nascimento ?? e.ano) >= 14);
      if (meio) return { evento: 'dois_que_nao_se_falam', ator: meio, outro: rompeu, origem: h.id };
    }
  }
  return undefined;
}

export function anoDosConflitos(e: EstadoVida, c: Conteudo): void {
  if (e.idade < 16 || e.agenda.some((a) => CENAS_DE_DOIS.has(a.evento))) return;
  if (e.historico.some((h) => CENAS_DE_DOIS.has(h.ref ?? '') && e.ano - h.ano < ERIS.intervalo)) return;
  const b = motivoRecente(e);
  if (!b || !c.porId.has(b.evento) || e.historico.some((h) => h.causas?.includes(b.origem) && h.ref === b.evento)) return;
  if (comRamo(e, `${e.ano}:eris`, () => aleatorio(e.rng)) >= ERIS.chance) return;
  e.agenda.push({ evento: b.evento, ano: e.ano + 1, origem: b.origem, ator: b.ator, fonte: b.outro });
}

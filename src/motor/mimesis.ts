/**
 * Mímesis, a imitação: quem cresce perto pega o jeito de quem o cria. Aos 15, o filho que gosta de você e viu você fazer
 * a mesma coisa muitas vezes muda de temperamento, e as escolhas que ele viu são a causa. Longe ou magoado, não imita.
 * Só o jeito que já existe no jogo passa (o traço, que pesa na ajuda, na briga, no dinheiro e em quem ele será como
 * herdeiro). O jeito de quem joga ninguém muda.
 */
import type { Conteudo } from './conteudo.ts';
import { FILHOS } from './constantes.ts';
import type { Costume } from './costumes.ts';
import { definirTexto, lancar, novaEntrada } from './livro.ts';
import { MIMESIS } from './regras.ts';
import type { Entrada, EstadoVida, Mudanca } from './tipos.ts';

/** O jeito que cada costume ensina. Calar, sair e ser criança não ensinam um temperamento só. */
export const ENSINA: Partial<Record<Costume, string>> = {
  presente: 'carinhoso',
  ausente: 'ausente',
  trabalho: 'trabalhador',
  firme: 'rigido',
  risco: 'ambicioso',
  cauteloso: 'mao_fechada',
  folga: 'piadista',
};

/** O costume que mais se viu desde um ano, com as escolhas que o mostraram; null se nenhum se destaca. */
export function exemploDado(e: EstadoVida, desde: number): { costume: Costume; escolhas: Entrada[] } | null {
  const vistas = new Map<Costume, Entrada[]>();
  let total = 0;
  for (let i = e.historico.length - 1; i >= 0; i--) {
    const h = e.historico[i]!;
    if (h.ano < desde) break;
    const costume = h.escolha?.costume as Costume | undefined;
    if (!costume || !ENSINA[costume]) continue;
    total++;
    const lista = vistas.get(costume);
    if (lista) lista.push(h);
    else vistas.set(costume, [h]);
  }
  const [maior, segundo] = [...vistas].sort((a, b) => b[1].length - a[1].length || (a[0] < b[0] ? -1 : 1));
  if (!maior || maior[1].length < MIMESIS.vezes || maior[1].length / total < MIMESIS.parte || maior[1].length === segundo?.[1].length) return null;
  return { costume: maior[0], escolhas: maior[1] };
}

/** O ano da imitação: cada filho que faz 15 anos perto de você. */
export function anoDaImitacao(e: EstadoVida, c: Conteudo): void {
  for (const papel of FILHOS) {
    const f = e.entidades[papel];
    if (!f || f.vivo === false || f.nascimento === undefined || e.ano - f.nascimento !== MIMESIS.idade) continue;
    if ((f.n['vinculo'] ?? 0) < MIMESIS.vinculo || (f.n['magoa'] ?? 0) >= MIMESIS.magoa) continue;
    const visto = exemploDado(e, f.nascimento + MIMESIS.desde);
    const jeito = visto && ENSINA[visto.costume];
    if (!visto || !jeito || f.t['traco'] === jeito || !c.tracos.has(jeito)) continue;
    const reg: Mudanca[] = [];
    const entrada = novaEntrada(e, { tipo: 'regra', causa: 'npc', ref: 'mimesis:imitou', texto: '', ator: papel, causas: visto.escolhas.slice(0, 3).map((h) => h.id) });
    entrada.calada = true;
    definirTexto(e, reg, papel, 'traco', jeito);
    lancar(e, entrada, reg);
    if (c.porId.has('o_seu_jeito_nele')) e.agenda.push({ evento: 'o_seu_jeito_nele', ano: e.ano + 1, origem: entrada.id, ator: papel });
  }
}

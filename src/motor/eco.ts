/**
 * Eco, o que se repete na família: quem morre deixa, além do dinheiro, o que fez de mais lembrado e o jeito que tinha
 * (dinastia › antepassados). Quando quem herdou repete por conta própria o mesmo jeito, alguém da família percebe, uma
 * vez por vida, com as escolhas de causa. Só lê e lembra: não empurra ninguém para o que os outros fizeram.
 */
import type { Conteudo } from './conteudo.ts';
import type { Costume } from './costumes.ts';
import { lancar, novaEntrada } from './livro.ts';
import { exemploDado } from './mimesis.ts';
import type { Antepassado, EstadoVida } from './tipos.ts';
import { pontosDeVirada } from './virada.ts';

/** O que cada jeito parecia, visto de fora. */
const PARECIA: Partial<Record<Costume, string>> = {
  presente: 'largava tudo quando alguém chamava',
  ausente: 'chegava quando a louça já estava lavada',
  trabalho: 'saía antes do sol e voltava com o trabalho na mão',
  firme: 'dizia não uma vez só',
  risco: 'pulava primeiro e olhava a altura depois',
  cauteloso: 'contava duas vezes antes de gastar uma',
  folga: 'transformava qualquer terça em feriado',
};

/** O que fica de quem morreu: a escolha que mais mudou a vida, e o jeito de sempre. */
export function lembradoPor(e: EstadoVida, c: Conteudo): Pick<Antepassado, 'feito' | 'jeito'> {
  const v = pontosDeVirada(e, c).filter((x) => x.doJogador).sort((a, b) => b.total - a.total)[0];
  const jeito = exemploDado(e, e.anoNascimento)?.costume;
  return { ...(v ? { feito: `aos ${v.idade}, ${v.causa}` } : {}), ...(jeito ? { jeito } : {}) };
}

export function anoDoEco(e: EstadoVida, c: Conteudo): void {
  if (!e.dinastia || e.idade < 28 || !c.porId.has('o_mesmo_gesto') || e.historico.some((h) => h.ref === 'eco:percebeu')) return;
  // Só o que quem herdou fez já adulto: a infância é da casa, não dele.
  const meu = exemploDado(e, e.anoNascimento + 14);
  const parecia = meu && PARECIA[meu.costume];
  if (!parecia) return;
  const quem = e.dinastia.antepassados.findLast((a) => a.jeito === meu.costume);
  if (!quem) return;
  const entrada = novaEntrada(e, { tipo: 'regra', causa: 'regra', ref: 'eco:percebeu', texto: `${quem.nome} também ${parecia}`, causas: meu.escolhas.slice(0, 3).map((h) => h.id) });
  entrada.calada = true;
  lancar(e, entrada, []);
  e.agenda.push({ evento: 'o_mesmo_gesto', ano: e.ano + 1, origem: entrada.id });
}

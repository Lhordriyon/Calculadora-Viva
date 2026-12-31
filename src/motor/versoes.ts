/**
 * As versões de um fato (I-557): quem ouviu a errada de quem joga fica com `guarda_a_versao`, e só a perde quando
 * a correção chega a essa pessoa. A correção não anda sozinha: quem saiu da vida, rompeu ou não
 * fala com você há anos continua com a versão antiga, e quem chega depois (o colega novo) não ouviu nenhuma das duas.
 * Quem espalhou é um segredo comum (mundo.json › segredos › historia), e corre pelos círculos de segredos.ts.
 */
import { IRMAOS } from './constantes.ts';
import type { Conteudo } from './conteudo.ts';
import { ganhar, perder, somar } from './livro.ts';
import { temRelacao } from './relacoes.ts';
import { aleatorio } from './rng.ts';
import { escondidoDe, sabeDe } from './segredos.ts';
import type { Entidade, EstadoVida, Mudanca } from './tipos.ts';

export const HISTORIA = 'historia';
/** Quem ouviu de quem joga a versão errada, e ainda a tem. */
export const VERSAO = 'guarda_a_versao';
/** A cena de quem ainda conta a versão antiga, e quantos anos depois da correção ela pode vir. */
export const CENA_DA_VERSAO = 'a_versao_antiga';
const ANOS_ATE_A_VERSAO = 2;
/** A história do envelope, uma vez na vida, quando quem trabalha com você e a sua amizade de fora convivem: no sorteio ela cabia em nove de cada dez vidas e quase nunca vinha (I-568). */
export const ENVELOPE = 'o_envelope_da_quadra';
const CHANCE_DO_ENVELOPE = 0.05;
/** Quem está por perto quando se comenta alguma coisa, e quantos ouvem. */
const OUVINTES = ['colega', 'amor', ...IRMAOS, 'mae', 'pai'] as const;
const QUANTOS_OUVEM = 3;
/** Depois destes anos sem conversa, a mensagem não é entregue. */
const ANOS_SEM_RECADO = 3;

/** A mensagem chega a quem está vivo, na sua vida, e ainda fala com você. */
export function recebe(id: string, en: Entidade | undefined): en is Entidade {
  return temRelacao(id, en) && en.vivo !== false && !en.q['rompido'] && !en.q['ausente'] && !en.q['encerrou'] && (en.n['sem_contato'] ?? 0) < ANOS_SEM_RECADO;
}

/** Quem ainda tem a versão antiga, na ordem dos papéis. */
export const quemGuarda = (e: EstadoVida): string[] => OUVINTES.filter((id) => e.entidades[id]?.q[VERSAO]);

const juntar = (nomes: string[]): string => (nomes.length < 2 ? (nomes[0] ?? '') : `${nomes.slice(0, -1).join(', ')} e ${nomes.at(-1)}`);
const nomes = (e: EstadoVida, ids: string[]): string => juntar(ids.map((id) => e.entidades[id]!.nome));

/** Quem joga repete a história sobre `sobre`: quem ouve passa a ter a versão e a saber de quem ela veio. Devolve os nomes. */
export function espalhar(e: EstadoVida, reg: Mudanca[], sobre: string, origem: number): string {
  const ouviram = OUVINTES.filter((id) => id !== sobre && recebe(id, e.entidades[id]) && e.ano - (e.entidades[id]!.nascimento ?? e.ano) >= 14).slice(0, QUANTOS_OUVEM);
  ganhar(e, reg, sobre, escondidoDe(HISTORIA), origem);
  for (const id of ouviram) {
    ganhar(e, reg, id, sabeDe(HISTORIA), origem);
    ganhar(e, reg, id, VERSAO, origem);
  }
  return nomes(e, ouviram);
}

/** A correção vai a quem ouviu (ou só a `a`): quem recebe troca de versão, e quem não recebe fica com a que tinha. Devolve a frase. */
export function corrigir(e: EstadoVida, reg: Mudanca[], a?: string): string {
  const guardam = a ? [a] : quemGuarda(e);
  const chegou = guardam.filter((id) => recebe(id, e.entidades[id]));
  const faltou = guardam.filter((id) => !chegou.includes(id));
  for (const id of chegou) {
    perder(e, reg, id, VERSAO);
    somar(e, reg, id, 'confianca', 3);
  }
  const partes = [
    chegou.length ? `A correção chegou a ${nomes(e, chegou)}.` : 'A correção não achou ninguém para ouvir.',
    faltou.length ? `${nomes(e, faltou)} não ${faltou.length > 1 ? 'responderam' : 'respondeu'}, e ${faltou.length > 1 ? 'ficaram' : 'ficou'} com a versão antiga.` : '',
    !a && saiuComAVersao(e) ? 'Quem contou primeiro já não trabalha com você, e levou a versão antiga junto.' : '',
  ];
  return partes.filter(Boolean).join(' ');
}

/** O colega que contou a história foi embora: o que está na vaga hoje é outra pessoa e nunca ouviu falar dela. */
function saiuComAVersao(e: EstadoVida): boolean {
  const contou = e.historico.findLast((h) => h.mudancas?.some((m) => m.c === `colega.${VERSAO}` && m.q === 1));
  const colega = e.entidades['colega'];
  return contou !== undefined && !colega?.q[VERSAO] && !colega?.q[sabeDe(HISTORIA)];
}

/** Alguém do trabalho conta que viu a sua amizade com o envelope: os dois por perto, e o assunto ainda por acontecer. */
function oEnvelope(e: EstadoVida, c: Conteudo): void {
  const amigo = e.entidades['amigo'];
  if (e.idade < 18 || e.idade > 68 || !recebe('amigo', amigo) || !recebe('colega', e.entidades['colega'])) return;
  if (amigo.q['da_quadra'] || amigo.q['mora_longe'] || e.entidades['eu']!.q['mora_fora'] || e.vistos[ENVELOPE] || !c.porId.has(ENVELOPE) || e.agenda.some((a) => a.evento === ENVELOPE)) return;
  if (aleatorio(e.rng) < CHANCE_DO_ENVELOPE) e.agenda.push({ evento: ENVELOPE, ano: e.ano, origem: null, ator: 'colega' });
}

/** Depois de corrigir, quem ficou com a versão antiga e voltou a falar com você a repete na sua frente, uma vez. */
export function anoDasVersoes(e: EstadoVida, c: Conteudo): void {
  oEnvelope(e, c);
  const corrigiu = e.entidades['eu']!.q['corrigiu_a_historia'];
  if (!corrigiu || e.ano - corrigiu.ano < ANOS_ATE_A_VERSAO || !e.entidades['amigo']?.q['da_quadra'] || !c.porId.has(CENA_DA_VERSAO)) return;
  if (e.agenda.some((a) => a.evento === CENA_DA_VERSAO) || Object.keys(e.vistos).some((k) => k.startsWith(`${CENA_DA_VERSAO}#`))) return;
  const quem = quemGuarda(e).find((id) => recebe(id, e.entidades[id]));
  if (quem) e.agenda.push({ evento: CENA_DA_VERSAO, ano: e.ano, origem: e.entidades[quem]!.q[VERSAO]!.causa, ator: quem });
}

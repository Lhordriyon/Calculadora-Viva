/**
 * As épocas (Chronos, `docs/visao/panteao.md`): o que se inventa se acumula (`pais.saber`) e, de tempos em tempos, o
 * mundo muda de época (`pais.epoca`, o número dela em mundo.json › eras). O país com mais tecnologia chega antes, e quem
 * pôs a ciência como prioridade, no governo ou nos próprios laboratórios, é a causa. A época muda os ofícios que têm
 * vaga, abre ofícios novos e muda quanto o corpo aguenta.
 */
import { AREAS_DA_CIENCIA } from './constantes.ts';
import type { Conteudo } from './conteudo.ts';
import type { DefCarreira, DefEra } from './esquema.ts';
import { definirNumero, lancar, novaEntrada, somar } from './livro.ts';
import { causaDaPesquisa } from './pesquisa.ts';
import { CORPO_DE_ANTES, CORPO_NA_ERA, SABER } from './regras.ts';
import type { EstadoVida, Mudanca } from './tipos.ts';

/** A época que já passou, para quem ainda vive antes de hoje (tempo.ts). */
const eraDeAntes = (ano: number, c: Conteudo): Conteudo['mundo']['erasDeAntes'][number] | undefined => c.mundo.erasDeAntes.find((x) => ano <= x.ate);

export const eraDe = (e: EstadoVida, c: Conteudo): Pick<DefEra, 'id' | 'nome' | 'chegada' | 'muda'> => eraDeAntes(e.ano, c) ?? c.mundo.eras[Math.min(c.mundo.eras.length - 1, e.entidades['pais']?.n['epoca'] ?? 0)]!;
export const proximaEra = (e: EstadoVida, c: Conteudo): DefEra | undefined => c.mundo.eras[(e.entidades['pais']?.n['epoca'] ?? 0) + 1];

/** Quanto o país aprende num ano: a tecnologia dele e o que os laboratórios de quem joga já entregaram. */
export function saberDoAno(e: EstadoVida): number {
  const n = e.entidades['pais']?.n ?? {};
  const entregue = AREAS_DA_CIENCIA.reduce((s, a) => s + (n[`fr_cie_${a}`] ?? 0), 0);
  return SABER.base + (n['tecnologia'] ?? 50) / SABER.porTecnologia + Math.min(SABER.maximoDosLaboratorios, entregue / SABER.porEntrega);
}

/** Quantos anos faltam para a próxima época, no ritmo de agora. */
export function anosAteAProximaEra(e: EstadoVida, c: Conteudo): number | null {
  const proxima = proximaEra(e, c);
  if (e.ano < SABER.comeco) return null;
  return proxima ? Math.max(1, Math.ceil((proxima.saber - (e.entidades['pais']?.n['saber'] ?? 0)) / saberDoAno(e))) : null;
}

/** O que a época fez com as vagas de um ofício (1 = como em 2026): mundo.json › carreiras › eras. */
export const vagasNaEra = (e: EstadoVida, def: DefCarreira): number => def.eras?.[Math.min(def.eras.length - 1, e.entidades['pais']?.n['epoca'] ?? 0)] ?? 1;

/** O quanto o corpo aguenta mais do que em 2026: multiplica a chance de ele falhar no ano. */
export const corpoNaEra = (e: EstadoVida): number => (1 + CORPO_DE_ANTES * Math.max(0, SABER.comeco - e.ano)) * CORPO_NA_ERA[Math.min(CORPO_NA_ERA.length - 1, e.entidades['pais']?.n['epoca'] ?? 0)]!;

/** A decisão que apressou a época: a ciência como prioridade no governo de quem joga, ou a verba dos laboratórios dele. */
function causaDaEra(e: EstadoVida): number[] {
  const doGoverno = causaDaPesquisa(e, 2);
  if (doGoverno !== null) return [doGoverno];
  if ((e.entidades['pais']?.n['fr_ciencia_verba'] ?? 0) <= 0) return [];
  const verba = e.historico.findLast((h) => h.mudancas?.some((m) => m.c === 'pais.fr_ciencia_verba' && (m.d ?? 0) > 0));
  return verba ? [verba.id] : [];
}

/** O ano do saber: soma, e a época muda quando ele passa da marca. */
export function anoDoSaber(e: EstadoVida, c: Conteudo, doAno: Mudanca[]): void {
  const pais = e.entidades['pais'];
  // Antes de hoje, o saber já tem dono: as épocas de `mundo.json › eras` são as que ainda vêm.
  if (!pais) return;
  if (e.ano < SABER.comeco) {
    const era = eraDe(e, c);
    if (e.idade > 0 && eraDeAntes(e.ano - 1, c) && eraDeAntes(e.ano - 1, c)?.id !== era.id) lancar(e, novaEntrada(e, { tipo: 'mundo', causa: 'regra', ref: `era:${era.id}`, ator: 'pais', texto: era.chegada, resumo: `viu começar ${era.nome}` }), []);
    return;
  }
  // O saber anda na entrada invisível das regras do ano; só a época nova tem entrada própria.
  // O save de antes das épocas começa na que o ano pede, sem anunciar as que já passaram.
  const novo = pais.n['saber'] === undefined;
  somar(e, doAno, 'pais', 'saber', Math.round(100 * (novo ? Math.max(0, e.ano - SABER.comeco) * SABER.ritmoDeAntes + saberDoAno(e) : saberDoAno(e))) / 100, 'pesquisa');
  const saber = pais.n['saber']!;
  const indice = c.mundo.eras.findLastIndex((x) => x.saber <= saber);
  const antes = pais.n['epoca'] ?? 0;
  if (indice <= antes) return;
  const reg: Mudanca[] = [];
  definirNumero(e, reg, 'pais', 'epoca', novo ? indice : antes + 1);
  const era = c.mundo.eras[novo ? indice : antes + 1]!;
  const causas = causaDaEra(e);
  const entrada = novaEntrada(e, { tipo: 'mundo', causa: 'regra', ref: `era:${era.id}`, ator: 'pais', texto: novo ? '' : era.chegada, resumo: `viu começar ${era.nome}`, ...(causas.length > 0 ? { causas } : {}), ...(novo ? { calada: true as const } : {}) });
  lancar(e, entrada, reg);
  if (!novo && era.evento && e.idade >= 14 && c.porId.has(era.evento)) e.agenda.push({ evento: era.evento, ano: e.ano + 1, origem: entrada.id });
}

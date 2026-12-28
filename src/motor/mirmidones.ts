/**
 * Mirmídones: as outras pessoas vivem sob as mesmas regras de quem joga. A epidemia da região, a época, o posto de
 * saúde e o aperto pesam no corpo da mãe, do irmão e do amigo pela mesma conta que pesam no seu, com o bolso de cada um.
 */
import { classeDoPatrimonio } from './campos.ts';
import type { Conteudo } from './conteudo.ts';
import { corpoNaEra, vagasNaEra } from './eras.ts';
import { moraFora } from './fora.ts';
import { terraAqui } from './gaia.ts';
import { postoDeSaude } from './pais.ts';
import { APERTO_NO_CORPO, GAIA, LINHA_DA_POBREZA, RESERVA_DO_APERTO } from './regras.ts';
import type { Entidade, EstadoVida } from './tipos.ts';

/** Quem mora aqui perto, e não noutra cidade nem no país que ficou para trás, sente o que a região sente. */
const daqui = (e: EstadoVida, en: Entidade): boolean => !en.q['mora_longe'] && !moraFora(e);

/** O quanto a epidemia da região multiplica o risco desta pessoa neste ano (1: não há, ou não chega a ela). */
export const riscoDaEpidemia = (e: EstadoVida, en: Entidade): number =>
  terraAqui(e) === 'epidemia' && daqui(e, en) ? 1 + GAIA.epidemia * (1.5 - (en.n['saude'] ?? 70) / 100) : 1;

/** O quanto o risco do corpo muda para esta pessoa: a época, o posto (para quem não tem plano) e a epidemia. */
export function corpoDaPessoa(e: EstadoVida, en: Entidade): number {
  const rica = classeDoPatrimonio(en.n['dinheiro'] ?? 0) >= 5;
  return corpoNaEra(e) * (rica ? 1 : postoDeSaude(e)) * riscoDaEpidemia(e, en);
}

/** O que o aperto tira do corpo de um adulto no ano: renda de pobre e nada guardado, a mesma régua de quem joga. */
export function apertoDaPessoa(e: EstadoVida, en: Entidade, idade: number): number {
  if (idade < 18 || en.n['renda'] === undefined) return 0;
  return en.n['renda'] < LINHA_DA_POBREZA && (en.n['dinheiro'] ?? 0) < RESERVA_DO_APERTO ? APERTO_NO_CORPO * postoDeSaude(e) : 0;
}

/** A época no emprego dos outros: o setor que a máquina esvaziou demite mais, e o que ela encheu demite menos. */
export function epocaNoSetor(e: EstadoVida, c: Conteudo, setor: string | undefined): number {
  if (!setor || (e.entidades['pais']?.n['epoca'] ?? 0) === 0) return 1;
  const oficios = c.mundo.carreiras.filter((d) => d.setor === setor);
  if (oficios.length === 0) return 1;
  const vagas = oficios.reduce((s, d) => s + vagasNaEra(e, d), 0) / oficios.length;
  return Math.min(1.8, Math.max(0.6, 1 / Math.sqrt(Math.max(0.1, vagas))));
}

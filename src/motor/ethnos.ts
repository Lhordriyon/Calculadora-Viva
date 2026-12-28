/**
 * Ethnos, o povo que nasce devagar. Um costume que alguém começa numa rua (uma sopa, um jogo, uma cantoria) não é nada no
 * primeiro ano. Aos 10, tem quem não falte; aos 30, a cidade conta com ele; aos 60, ninguém sabe quem começou; aos 100, a
 * gente dali se diz por ele. Atravessa as gerações (`e.povo`), acontece na cidade onde nasceu, e quem se muda perde os
 * marcos. O que ele muda: a vida de quem mora perto dele e a crença comum (doxa.ts).
 */
import type { Conteudo } from './conteudo.ts';
import { ETHNOS } from './regras.ts';
import type { EstadoVida } from './tipos.ts';

/** O povo daqui, se quem joga mora onde ele nasceu. */
export function povoDaqui(e: EstadoVida): NonNullable<EstadoVida['povo']> | undefined {
  return e.povo && e.entidades['lugar']?.nome === e.povo.cidade ? e.povo : undefined;
}

export const idadeDoPovo = (e: EstadoVida): number => (e.povo ? e.ano - e.povo.desde : 0);

/** O que o costume antigo soma à crença comum e ao dia de quem mora perto dele. */
export const povoNaCrenca = (e: EstadoVida): number => (povoDaqui(e) && idadeDoPovo(e) >= ETHNOS.marcos[1] ? ETHNOS.naCrenca : 0);
export const povoNoHumor = (e: EstadoVida): number => (povoDaqui(e) && idadeDoPovo(e) >= ETHNOS.marcos[0] ? ETHNOS.noHumor : 0);

export function anoDosPovos(e: EstadoVida, c: Conteudo): void {
  const eu = e.entidades['eu']!;
  const lugar = e.entidades['lugar'];
  const comeco = eu.q['comecou_um_costume'];
  if (comeco && !e.povo && lugar && !lugar.q['exterior'] && eu.t['costume_da_rua'])
    e.povo = { costume: eu.t['costume_da_rua'], cidade: lugar.nome, desde: comeco.ano, por: `${eu.nome} ${e.sobrenome}`, origem: comeco.causa ?? 0, marco: 0 };
  const povo = povoDaqui(e);
  if (!povo || e.idade < 8) return;
  const marco = ETHNOS.marcos.filter((x) => e.ano - povo.desde >= x).length;
  if (marco <= povo.marco) return;
  // Quem voltou depois de anos encontra o marco de agora, não a fila dos que perdeu.
  e.povo = { ...povo, marco };
  const cena = `o_povo_da_rua_${marco}`;
  if (c.porId.has(cena)) e.agenda.push({ evento: cena, ano: e.ano + 1, origem: comeco?.causa ?? e.historico[0]!.id });
}

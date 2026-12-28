/**
 * O nascimento e o berço no ano em que acontecem (Cloto e Pênia, `docs/visao/panteao.md`). Quantos filhos uma mulher tinha
 * e quantas crianças não chegavam aos cinco anos são os do Brasil daquele ano (regras.ts, com a fonte), e a pobreza pesa
 * no berço. Tudo é a diferença até 2026: na vida que começa hoje, nada muda.
 */
import { naSerie, classeDoPatrimonio, patrimonioTotal } from './campos.ts';
import { ehFilho, ehIrmao } from './constantes.ts';
import { BERCO, FILHOS_POR_MULHER, MORTES_ATE_OS_CINCO, SABER } from './regras.ts';
import type { Entidade, EstadoVida } from './tipos.ts';

const serie = (s: readonly (readonly [number, number])[], ano: number): number => (ano >= SABER.comeco ? 0 : Math.max(0, naSerie(s, ano) - naSerie(s, SABER.comeco)));

/** Quantos filhos por mulher a mais do que em 2026. */
export const filhosAMais = (ano: number): number => serie(FILHOS_POR_MULHER, ano);

/** Quantos irmãos a mais uma casa desta classe tinha no ano (as ricas também eram grandes, só que menos). */
export const irmaosAMais = (ano: number, classe: number): number => filhosAMais(ano) * (BERCO.casaCheia[classe] ?? 0.6);

/** A chance de uma criança desta classe não chegar aos cinco anos, além da de hoje. */
export const riscoDoBerco = (ano: number, classe: number): number => Math.min(0.5, (serie(MORTES_ATE_OS_CINCO, ano) / 1000) * (BERCO.porClasse[classe] ?? 0.3));

/** A parte desse risco que cabe a este ano: o irmão, pela casa em que os dois nasceram; o filho, pela de quem joga agora. */
export function bercoNoAno(e: EstadoVida, papel: string, en: Entidade): number {
  const idade = e.ano - (en.nascimento ?? e.ano);
  if (e.ano >= SABER.comeco || idade < 1 || idade > 4 || !(ehFilho(papel) || ehIrmao(papel))) return 0;
  const classe = ehIrmao(papel) ? (e.entidades['eu']!.n['classe_origem'] ?? 2) : classeDoPatrimonio(patrimonioTotal(e));
  return riscoDoBerco(e.ano, classe) * (idade === 1 ? BERCO.primeiroAno : (1 - BERCO.primeiroAno) / 3);
}

/** A chance, no ano, de vir mais uma criança para o casal: alta antes da pílula, nenhuma a mais hoje. */
export const maisUmACaminho = (ano: number): number => (BERCO.gravidez * filhosAMais(ano)) / filhosAMais(1940);

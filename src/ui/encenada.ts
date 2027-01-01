import { bichoDe } from '../arte/objetos.ts';
import { ctxDe } from '../arte/onde.ts';
import { aparenciaDe } from '../arte/elenco.ts';
import type { Aparencia } from '../arte/gente.ts';
import type { Encenada } from '../arte/encena/pecas.ts';
import type { Conteudo } from '../motor/conteudo.ts';
import type { EstadoVida } from '../motor/tipos.ts';
import { rostos } from './rostos.ts';

export interface Elenco { eu: Aparencia; quem: (papel: string) => Aparencia | undefined; partiu: Aparencia | undefined }

/** Quem está na cena, com o rosto que tem hoje: quem joga, as pessoas da vida e, se a história é de quem se foi, o rosto que tinha. */
export function elencoDe(vida: EstadoVida, deQuem: string | undefined): Elenco {
  const guardados = new Map<string, Aparencia | undefined>();
  const quem = (papel: string): Aparencia | undefined => {
    if (!guardados.has(papel)) { const en = vida.entidades[papel]; guardados.set(papel, en && en.tipo === 'pessoa' && en.vivo !== false ? aparenciaDe(vida, papel, rostos, true) : undefined); }
    return guardados.get(papel);
  };
  const eu = aparenciaDe(vida, 'eu', rostos, true);
  const foi = deQuem ? vida.entidades[deQuem] : undefined;
  const partiu = foi && foi.tipo === 'pessoa' && foi.vivo === false ? { ...aparenciaDe(vida, deQuem!, rostos, true), estado: 'feliz' as const } : undefined;
  // O gesso é do fim da cena, não do começo dela.
  return { quem, partiu, eu: eu.queda === 'gesso' ? { ...eu, queda: undefined } : eu };
}
/** O que a cena encenada recebe da vida; o momento, a escolha e o texto vêm de quem a chama. */
export const encenadaDe = (vida: EstadoVida, conteudo: Conteudo, elenco: Elenco, t: number, resto: Pick<Encenada, 'quando' | 'escolha' | 'certo' | 'ator' | 'texto' | 'resultado'>): Encenada => ({
  t, ...resto, ...elenco, bicho: vida.entidades['pet'] && vida.entidades['pet'].vivo !== false ? (k, pula) => bichoDe(vida, 'pet', k, pula) : undefined, marca: (m) => (vida.entidades['eu']!.q[m]?.v ?? 0) > 0, ctx: ctxDe(vida, conteudo, { t, semente: vida.semente % 1000, noite: false, ligado: (_, padrao) => padrao, canal: () => 0 }),
});

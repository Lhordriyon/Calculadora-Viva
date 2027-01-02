import { moraEmOutraCasa } from '../motor/campos.ts';
import { bichoDe } from '../arte/objetos.ts';
import { ctxDe } from '../arte/onde.ts';
import { aparenciaDe } from '../arte/elenco.ts';
import type { Aparencia } from '../arte/gente.ts';
import type { Encenada } from '../arte/encena/pecas.ts';
import type { Conteudo } from '../motor/conteudo.ts';
import { papelBase } from '../motor/constantes.ts';
import { copiarVida } from '../motor/livro.ts';
import { escolher } from '../motor/storylets.ts';
import type { Entrada, EstadoVida } from '../motor/tipos.ts';
import { rostos } from './rostos.ts';

/** Quem a resposta vai trazer já tem rosto na pergunta: a vida é determinística, e a primeira opção diz quem é. */
export function comQuemVem(vida: EstadoVida, conteudo: Conteudo): EstadoVida {
  if (vida.pendente?.storylet !== 'namoro' || vida.entidades['amor']) return vida;
  const depois = copiarVida(vida);
  escolher(depois, conteudo, 0);
  const amor = depois.entidades['amor'];
  return amor ? { ...vida, entidades: { ...vida.entidades, amor } } : vida;
}
/** A ação se lê depois da virada do ano: na cena, todo mundo tem a idade de quando ela aconteceu. */
export const naquelaIdade = (vida: EstadoVida, feita: Entrada | null): EstadoVida => (feita && feita.idade < vida.idade ? { ...vida, idade: feita.idade, ano: feita.ano } : vida);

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
/** A história é de uma irmã e a casa tem três: quem entra na cena é ela, e não o primeiro irmão da lista. */
const daHistoria = (quem: Elenco['quem'], ator: string | undefined): Elenco['quem'] => (papel) => (ator && (papel === 'ator' || papel === papelBase(ator)) && quem(ator)) || quem(papel);
/** Quem foi embora só entra na cena que fala dele: a mesada vinha da mão do pai que a criança nunca viu. */
const quemEsta = (vida: EstadoVida, quem: Elenco['quem'], resto: Pick<Encenada, 'ator' | 'texto' | 'resultado'>): Elenco['quem'] => (papel) => {
  const en = vida.entidades[papel];
  if (!en?.q['ausente'] || resto.ator === papel) return quem(papel);
  const dito = `${resto.texto} ${resto.resultado}`;
  return dito.includes(en.nome) || (papel === 'pai' && /\b(seu|o|do|ao|um) pai\b/i.test(dito)) ? quem(papel) : undefined;
};
/** O que a cena encenada recebe da vida; o momento, a escolha e o texto vêm de quem a chama. */
export const encenadaDe = (vida: EstadoVida, conteudo: Conteudo, elenco: Elenco, t: number, resto: Pick<Encenada, 'quando' | 'escolha' | 'certo' | 'ator' | 'texto' | 'resultado'>): Encenada => ({
  t, ...resto, ...elenco, cuida: moraEmOutraCasa(vida, 'mae') && !`${resto.texto} ${resto.resultado}`.includes(vida.entidades['mae']?.nome ?? '\0') ? 'pai' : undefined, quem: daHistoria(quemEsta(vida, elenco.quem, resto), resto.ator), bicho: vida.entidades['pet'] && vida.entidades['pet'].vivo !== false ? (k, pula) => bichoDe(vida, 'pet', k, pula) : undefined, marca: (m) => (vida.entidades['eu']!.q[m]?.v ?? 0) > 0, ctx: ctxDe(vida, conteudo, { t, semente: vida.semente % 1000, noite: false, ligado: (_, padrao) => padrao, canal: () => 0 }),
});

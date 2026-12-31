import { patrimonioTotal } from '../motor/campos.ts';
import type { Conteudo } from '../motor/conteudo.ts';
import { nacaoOndeMora } from '../motor/fora.ts';
import type { EstadoVida } from '../motor/tipos.ts';
import { MOMENTOS, type Momento } from './momentos.ts';

/** Um momento grande que acabou de acontecer, e com quem. */
export interface Chegou {
  id: Momento;
  /** O filho que nasceu, quem morreu, o par do casamento. */
  quem?: string;
}

/** A cena que conta a quebra da empresa de quem joga (empresa.ts › QUEBRA). */
const QUEBRA = 'empresa_quebrou';
/** A fama que o país inteiro conhece. */
export const FAMA_DE_MOMENTO = 50;
export const O_MILHAO = 1_000_000;
/** Quem faz falta de um jeito que para a vida: os outros lutos ficam na cena e na linha do tempo. */
const DE_PERTO = /^(mae|pai|amor|filho\d*)$/;
/** Só uma vez na vida: os outros podem voltar (um segundo casamento, outro filho, outra perda). */
export const UMA_VEZ: readonly Momento[] = ['formatura', 'fama', 'milhao', 'aposentadoria', 'falencia'];

/**
 * O que mudou de um passo para o outro e merece a tela inteira. Só lê o estado: o momento é o que o motor já decidiu,
 * nunca uma regra nova. A lista vem na ordem de quem passa na frente.
 */
export function momentosEntre(a: EstadoVida, d: EstadoVida, c: Conteudo): Chegou[] {
  if (a.semente !== d.semente || d.idade < a.idade || a.entidades['eu']?.nascimento !== d.entidades['eu']?.nascimento) return [];
  const ea = a.entidades['eu']!; const ed = d.entidades['eu']!;
  const ganhou = (marca: string): boolean => !ea.q[marca] && Boolean(ed.q[marca]);
  const l: Chegou[] = [];
  if (a.vivo && !d.vivo) l.push({ id: 'morte' });
  if (ganhou('na_prisao')) l.push({ id: 'prisao' });
  if (d.pendente?.storylet === QUEBRA && a.pendente?.instancia !== d.pendente.instancia) l.push({ id: 'falencia' });
  if (ganhou('casado')) l.push({ id: 'casamento', quem: 'amor' });
  const filho = Object.keys(d.entidades).find((k) => k.startsWith('filho') && !a.entidades[k] && d.entidades[k]!.tipo === 'pessoa' && d.entidades[k]!.vivo !== false && d.ano - (d.entidades[k]!.nascimento ?? 0) <= 1);
  if (filho) l.push({ id: 'filho', quem: filho });
  const morto = Object.keys(d.entidades).find((k) => DE_PERTO.test(k) && d.entidades[k]!.tipo === 'pessoa' && d.entidades[k]!.vivo === false && a.entidades[k] !== undefined && a.entidades[k]!.vivo !== false && a.entidades[k]!.pessoa === d.entidades[k]!.pessoa);
  if (morto && d.vivo) l.push({ id: 'luto', quem: morto });
  if (!(ea.t['cargo'] ?? '') && (ed.t['cargo'] ?? '')) l.push({ id: 'posse' });
  if (ganhou('formado')) l.push({ id: 'formatura' });
  if ((ea.n['fama'] ?? 0) < FAMA_DE_MOMENTO && (ed.n['fama'] ?? 0) >= FAMA_DE_MOMENTO) l.push({ id: 'fama' });
  if (patrimonioTotal(a) < O_MILHAO && patrimonioTotal(d) >= O_MILHAO) l.push({ id: 'milhao' });
  const la = nacaoOndeMora(d, c);
  if (la && nacaoOndeMora(a, c)?.id !== la.id) l.push({ id: 'partida' });
  if (ganhou('aposentado')) l.push({ id: 'aposentadoria' });
  return l.sort((x, y) => MOMENTOS.indexOf(x.id) - MOMENTOS.indexOf(y.id));
}

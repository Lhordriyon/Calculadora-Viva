/**
 * A frase que esta vida ainda não leu. O mesmo acontecimento volta muitas vezes numa vida (a seca, a recessão, o pai
 * desempregado), e o sorteio repetia a frase palavra por palavra: 18 linhas iguais por vida. Vale também para o desfecho. Aqui o texto é sorteado de
 * novo, algumas vezes, até sair um com frases novas; se todos já foram lidos, sai o que menos se repete (I-329).
 */
import type { Entrada, EstadoVida } from './tipos.ts';

const TENTATIVAS = 6;
/** Frase curta demais ("Deu certo.") pode voltar. */
const LETRAS = 14;

/** As frases já lidas do livro: a conta anda com ele (só cresce) e se refaz sozinha num save aberto de novo. */
const lidas = new WeakMap<readonly Entrada[], { ate: number; vezes: Map<string, number> }>();

/** A frase sem os nomes: "Eduardo pechinchou até o pastel" e "Renan pechinchou até o pastel" são a mesma piada. */
const semNomes = (frase: string): string => frase.replace(/\p{Lu}[\p{L}]+/gu, 'N').replace(/\d+/g, '0');
export const frasesDe = (texto: string): string[] => texto.split(/(?<=[.!?”"])\s+/).filter((f) => f.length >= LETRAS).map(semNomes);

function vezesDe(e: EstadoVida): Map<string, number> {
  let l = lidas.get(e.historico);
  if (!l || l.ate > e.historico.length) lidas.set(e.historico, (l = { ate: 0, vezes: new Map() }));
  for (; l.ate < e.historico.length; l.ate++) {
    const h = e.historico[l.ate]!;
    if (h.calada) continue;
    for (const f of [...frasesDe(h.texto ?? ''), ...frasesDe(h.resultado ?? '')]) l.vezes.set(f, (l.vezes.get(f) ?? 0) + 1);
  }
  return l.vezes;
}

/** Sorteia o texto até sair um que esta vida não leu (ou o que ela leu menos). `gerar` usa o sorteio da vida. */
export function inedito(e: EstadoVida, gerar: () => string): string {
  const vezes = vezesDe(e);
  let melhor = '';
  let menos = Infinity;
  for (let i = 0; i < TENTATIVAS; i++) {
    const texto = gerar();
    const repete = frasesDe(texto).reduce((s, f) => s + (vezes.get(f) ?? 0), 0);
    if (repete < menos) {
      melhor = texto;
      menos = repete;
    }
    if (repete === 0) break;
  }
  return melhor;
}

/** Uma destas cenas aconteceu, com qualquer pessoa, há menos de tantos anos. */
export const cenaRecente = (e: EstadoVida, ids: readonly string[], anos: number): boolean => Object.entries(e.vistos).some(([k, v]) => ids.some((id) => k === id || k.startsWith(`${id}#`)) && e.idade - (v.at(-1) ?? -Infinity) < anos);

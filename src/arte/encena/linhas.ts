/** O ano sem escolha também aconteceu: a frase da linha do tempo encontra o desenho dela. Antes, a criança aprendia a andar de bicicleta e a tela mostrava a sala. */
import { ato } from './atos.ts';
import { LINHAS1 } from './linhas1.ts';
import { LINHAS2 } from './linhas2.ts';
import type { Cenario } from './pecas.ts';

const TODAS = [...LINHAS1, ...LINHAS2].map(([frase, passo]) => [frase, ato(passo)] as const);
export const cenaDaLinha = (texto: string | undefined): Cenario | undefined => (texto ? TODAS.find(([frase]) => frase.test(texto))?.[1] : undefined);

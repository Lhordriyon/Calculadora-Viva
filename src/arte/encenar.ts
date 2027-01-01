import { ladeira } from './encena/ladeira.ts';
import { birra } from './encena/mercado.ts';
import type { Cenario } from './encena/pecas.ts';
import { caramelada } from './encena/portao.ts';
import { carameloVelho, maoNaParede, ultimaFileira } from './encena/voltas.ts';

/** As histórias com cena própria: o lugar, os objetos, a pose e o rosto de antes da escolha e de cada desfecho. */
export const CENARIOS: Readonly<Record<string, Cenario>> = {
  birra_no_mercado: birra,
  cachorro_caramelo: caramelada,
  piloto_de_teste: ladeira,
  a_mao_na_parede: maoNaParede,
  o_caramelo_na_porta: carameloVelho,
  a_historia_do_queixo: ultimaFileira,
};
/** O storylet de uma entrada do livro: a ação do menu Agir vem com o prefixo dela. */
export const idDaRef = (ref: string | undefined): string => (ref ?? '').replace(/^jogada:/, '');

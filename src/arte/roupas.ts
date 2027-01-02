/** As roupas: o corte de cima, o de baixo, as cores e o que vai na cabeça ou no pescoço. */
export interface Roupa {
  corte: 'camiseta' | 'camisa' | 'terno' | 'jaleco' | 'regata' | 'moletom' | 'macacao' | 'farda' | 'vestido' | 'bebe' | 'manto' | 'colete' | 'traje';
  cor: number;
  sombra: number;
  detalhe: number;
  baixo: 'calca' | 'saia' | 'bermuda' | 'longo';
  corBaixo: number;
  sombraBaixo: number;
  sapato: number;
  cabeca?: 'capacete' | 'chef' | 'palha' | 'quepe' | 'bone' | 'coroa' | 'beca' | 'veu' | 'cartola' | 'visor' | 'bombeiro';
  extra?: 'gravata' | 'listras' | 'xadrez' | 'cracha' | 'colar' | 'faixa' | 'medalhas' | 'numero' | 'flor' | 'avental' | 'remendo' | 'brilho' | 'estetoscopio' | 'mochila' | 'grade' | 'escudo';
}
const r = (corte: Roupa['corte'], [cor, sombra, detalhe]: number[], baixo: Roupa['baixo'], [corBaixo, sombraBaixo, sapato]: number[], mais: Pick<Roupa, 'cabeca' | 'extra'> = {}): Roupa => ({ corte, cor: cor!, sombra: sombra!, detalhe: detalhe!, baixo, corBaixo: corBaixo!, sombraBaixo: sombraBaixo!, sapato: sapato!, ...mais });

export const ROUPAS = {
  body: r('bebe', [28, 27, 6], 'bermuda', [28, 27, 6]),
  macacaozinho: r('bebe', [20, 19, 17], 'bermuda', [20, 19, 6], { extra: 'flor' }),
  escolar: r('camiseta', [6, 5, 26], 'bermuda', [26, 25, 1], { extra: 'escudo' }),
  jardineira: r('macacao', [26, 25, 19], 'bermuda', [26, 25, 16]),
  vestidinho: r('vestido', [17, 16, 6], 'saia', [17, 16, 16], { extra: 'flor' }),
  jaqueta: r('terno', [26, 25, 6], 'calca', [2, 1, 16]),
  listrada: r('camiseta', [6, 5, 16], 'bermuda', [27, 26, 6], { extra: 'listras' }),
  camiseta: r('camiseta', [17, 16, 6], 'calca', [26, 25, 6]),
  gasta: r('camiseta', [4, 3, 11], 'bermuda', [12, 13, 9], { extra: 'remendo' }),
  regata: r('regata', [24, 23, 6], 'bermuda', [26, 25, 18]),
  moletom: r('moletom', [30, 1, 31], 'calca', [2, 1, 6]),
  polo: r('camisa', [29, 21, 6], 'calca', [10, 11, 13]),
  florido: r('vestido', [17, 16, 20], 'saia', [17, 16, 15], { extra: 'flor' }),
  social: r('camisa', [28, 27, 6], 'calca', [1, 0, 13], { extra: 'gravata' }),
  blazer: r('terno', [31, 30, 6], 'calca', [1, 0, 0], { extra: 'colar' }),
  terno: r('terno', [25, 1, 16], 'calca', [25, 1, 0], { extra: 'gravata' }),
  linho: r('terno', [6, 5, 19], 'calca', [6, 5, 12], { extra: 'gravata' }),
  gala: r('vestido', [15, 1, 19], 'longo', [15, 1, 19], { extra: 'colar' }),
  jaleco: r('jaleco', [6, 5, 27], 'calca', [27, 26, 6], { extra: 'estetoscopio' }),
  policia: r('farda', [25, 1, 19], 'calca', [25, 1, 0], { cabeca: 'quepe' }),
  bombeiro: r('farda', [18, 16, 20], 'calca', [18, 16, 0], { cabeca: 'bombeiro' }),
  mecanico: r('macacao', [26, 25, 5], 'calca', [26, 25, 1], { cabeca: 'bone' }),
  obra: r('colete', [18, 16, 20], 'calca', [26, 25, 12], { cabeca: 'capacete' }),
  cozinha: r('camisa', [6, 5, 1], 'calca', [2, 1, 0], { cabeca: 'chef', extra: 'avental' }),
  toga: r('manto', [1, 0, 6], 'longo', [1, 0, 0], { extra: 'gravata' }),
  atleta: r('camiseta', [19, 18, 22], 'bermuda', [26, 25, 6], { extra: 'numero' }),
  palco: r('terno', [30, 1, 19], 'calca', [1, 0, 6], { extra: 'brilho' }),
  roca: r('camisa', [16, 15, 20], 'calca', [26, 25, 12], { cabeca: 'palha', extra: 'xadrez' }),
  entregador: r('camiseta', [16, 15, 6], 'calca', [1, 0, 6], { cabeca: 'bone', extra: 'mochila' }),
  piloto: r('farda', [6, 5, 19], 'calca', [25, 1, 0], { cabeca: 'quepe', extra: 'gravata' }),
  professor: r('colete', [12, 13, 6], 'calca', [10, 11, 13], { extra: 'cracha' }),
  astronauta: r('traje', [6, 5, 18], 'calca', [6, 5, 3], { cabeca: 'visor' }),
  noivo: r('terno', [0, 0, 6], 'calca', [1, 0, 0], { extra: 'flor' }),
  noiva: r('vestido', [6, 5, 6], 'longo', [6, 5, 5], { cabeca: 'veu', extra: 'colar' }),
  preso: r('camiseta', [18, 16, 6], 'calca', [18, 16, 5], { extra: 'grade' }),
  luto: r('camisa', [1, 0, 2], 'calca', [1, 0, 0]),
  hospital: r('vestido', [28, 27, 6], 'saia', [28, 27, 5]),
  presidente: r('terno', [25, 1, 16], 'calca', [25, 1, 0], { extra: 'faixa' }),
  realeza: r('manto', [15, 1, 19], 'longo', [15, 1, 19], { cabeca: 'coroa', extra: 'medalhas' }),
  general: r('farda', [22, 21, 19], 'calca', [22, 21, 0], { cabeca: 'quepe', extra: 'medalhas' }),
  beca: r('manto', [1, 0, 26], 'longo', [1, 0, 0], { cabeca: 'beca', extra: 'faixa' }),
  antiga: r('colete', [13, 14, 5], 'calca', [2, 1, 0], { cabeca: 'cartola' }),
  antiga_casa: r('colete', [13, 14, 5], 'calca', [2, 1, 0]),
  antiga_saia: r('camisa', [5, 4, 15], 'longo', [12, 13, 14]),
  futuro: r('traje', [5, 4, 27], 'calca', [2, 1, 28], { extra: 'brilho' }),
} as const satisfies Record<string, Roupa>;
export type NomeRoupa = keyof typeof ROUPAS;

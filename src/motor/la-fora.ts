/**
 * O país onde se vive, quando não é o Brasil (I-319). O tamanho, a renda, o regime e o bloco são os do país de verdade
 * (docs/paises.md); o ano dele (crescimento, desemprego, preços, governo) sai daí, do bloco e de um sorteio próprio, que
 * não gasta o da vida nem guarda campo no save. É esse ano que mexe no salário, na vaga e no visto de quem mora lá.
 */
import { patrimonioTotal } from './campos.ts';
import type { Fase } from './constantes.ts';
import type { Conteudo } from './conteudo.ts';
import type { DefNacao, Ideologia } from './esquema.ts';
import { desempregoDaNacao, moraFora, nacaoOndeMora, vezesOBrasil } from './fora.ts';
import { definirNumero, lancar, novaEntrada } from './livro.ts';
import { daNacao, governoDe, IDEOLOGIA, mandatoDe, pibDaNacao, REGIME, regimeDe, sorteDaNacao } from './nacoes.ts';
import { faseDoCrescimento, momentoDe, momentoDoPais, SAUDE_LA_FORA, VIOLENCIA_LA_FORA, type Momento } from './pais.ts';
import { DESEMPREGO_NATURAL, PESO_DA_SAUDE_PUBLICA, VIVE_DE_RENDA } from './regras.ts';
import type { EstadoVida, Mudanca } from './tipos.ts';

export interface PaisDeLa {
  d: DefNacao;
  pib: number;
  /** Pessoas. */
  populacao: number;
  porPessoa: number;
  /** Pontos por ano: o deste ano e o de sempre. */
  crescimento: number;
  normal: number;
  /** De cada cem que procuram. */
  desemprego: number;
  inflacao: number;
  violencia: number;
  saude: number;
  fase: Fase;
  regime: keyof typeof REGIME;
  ideologia: Ideologia;
  /** O ano em que a linha de quem governa chegou ao poder, e o da próxima eleição (nenhum onde não se vota). */
  desde: number | null;
  eleicao: number | null;
}

/** O que cresce um país daquele tamanho num ano comum: quem já é rico anda mais devagar. */
const crescimentoNormal = (d: DefNacao): number => (vezesOBrasil(d) >= 2 ? 1.6 : vezesOBrasil(d) >= 0.8 ? 2.4 : 3.6);

/** Quanto o país cresceu no ano: o bloco puxa os membros, e cada um tem o próprio ano. */
function crescimentoDeLa(e: EstadoVida, c: Conteudo, d: DefNacao): number {
  const normal = crescimentoNormal(d);
  const bloco = d.bloco ? e.entidades[d.bloco] : undefined;
  const doBloco = bloco ? (bloco.n['crescimento'] ?? normal) - (c.mundo.estrangeiros.find((x) => x.id === d.bloco)?.crescimento ?? normal) : 0;
  const s = sorteDaNacao(e, d, e.ano, 1);
  // Um ano em vinte é de crise de verdade, só de lá.
  const proprio = s < 0.05 ? -4.5 : (s - 0.525) * (bloco ? 2 : 4);
  return Math.round((normal + doBloco + proprio) * 10) / 10;
}

/** O país em que quem joga vive, como está neste ano (null no Brasil). */
export function paisDeLa(e: EstadoVida, c: Conteudo, d = nacaoOndeMora(e, c)): PaisDeLa | null {
  if (!d) return null;
  const pib = pibDaNacao(e, d);
  const populacao = d.populacao * 1e6;
  const normal = crescimentoNormal(d);
  const crescimento = crescimentoDeLa(e, c, d);
  const rico = vezesOBrasil(d) >= 2;
  const { proxima } = mandatoDe(e, d);
  const governo = governoDe(e, d);
  return {
    d,
    pib,
    populacao,
    porPessoa: pib / populacao,
    crescimento,
    normal,
    desemprego: Math.round(Math.min(25, Math.max(2, desempregoDaNacao(d) * 100 - 0.6 * (crescimento - normal))) * 10) / 10,
    inflacao: Math.round(((rico ? 1.4 : vezesOBrasil(d) >= 0.8 ? 3 : 6) + sorteDaNacao(e, d, e.ano, 2) * 2.4) * 10) / 10,
    violencia: rico ? VIOLENCIA_LA_FORA.rico : VIOLENCIA_LA_FORA.resto,
    saude: Math.round(50 - ((rico ? SAUDE_LA_FORA.rico : SAUDE_LA_FORA.resto) - 1) * PESO_DA_SAUDE_PUBLICA),
    fase: faseDoCrescimento(crescimento, 'normal', normal),
    regime: regimeDe(e, d),
    ideologia: governo.linha,
    desde: proxima === null ? null : governo.desde,
    eleicao: proxima,
  };
}

/** O momento da economia onde se vive: o de lá, para quem mora fora; o do Brasil, para o resto. */
export function momentoOndeVive(e: EstadoVida, c: Conteudo): Momento {
  const la = paisDeLa(e, c);
  return la ? momentoDe(la.fase, la.crescimento, DESEMPREGO_NATURAL + la.desemprego - desempregoDaNacao(la.d) * 100, la.normal) : momentoDoPais(e);
}

/** O que cada governo faz com quem vem de fora, em uma frase (o peso dele no visto está em fora.ts). */
export const GOVERNO_E_IMIGRANTE: Record<Ideologia, string> = {
  nacionalista: 'Quem vem de fora espera mais, paga mais e ouve não mais vezes.',
  liberal: 'Quem trabalha entra; quem não trabalha explica por quê.',
  conservadora: 'A regra é a de sempre, e a fila também.',
  social: 'Há aula de língua de graça e assistente social que sabe o seu nome.',
  trabalhista: 'O salário mínimo vale para quem chegou ontem, e o sindicato confere.',
  verde: 'Pedem o seu documento e perguntam se você veio de bicicleta.',
  tecnocrata: 'O pedido se faz por formulário, e o formulário responde.',
  comunitaria: 'O bairro decide muita coisa, e o bairro quer conhecer você.',
};

export const NOTICIA_DA_FASE: Partial<Record<Fase, string>> = {
  crise: 'A economia {da} travou. As lojas do bairro trocaram a vitrine por uma placa, e o primeiro a perder o turno é quem chegou por último.',
  recessao: 'A economia {da} encolheu. O patrão começou a dizer "vamos ver mês que vem", na língua de lá, e você entendeu sem dicionário.',
  expansao: 'Sobra vaga {na} neste ano. Tem placa de "precisa-se" na porta de lugar que antes nem olhava o seu currículo.',
};

/** A mesma notícia para quem não depende de vaga: ninguém recusou o currículo de quem vive de renda. */
const NOTICIA_DE_QUEM_VIVE_DE_RENDA: Partial<Record<Fase, string>> = {
  crise: 'A economia {da} travou. As lojas do bairro trocaram a vitrine por uma placa, e o seu gerente de lá ligou duas vezes na mesma semana.',
  recessao: 'A economia {da} encolheu. O restaurante da esquina tirou três pratos do cardápio e passou a fechar na segunda.',
  expansao: 'Sobra vaga {na} neste ano. Tem placa de "precisa-se" em porta que passou dois anos fechada, e o aluguel do bairro já subiu.',
};

/** O ano do país onde se mora: o desemprego da cidade anda com ele, e a troca de governo e a crise viram notícia de quem está lá. */
export function anoDeLa(e: EstadoVida, c: Conteudo, reg: Mudanca[]): void {
  if (!moraFora(e)) return;
  const la = paisDeLa(e, c);
  if (!la) return;
  definirNumero(e, reg, 'lugar', 'desemprego', la.desemprego / 100, 'pais');
  if (e.idade < 12) return;
  const trocou = la.desde === e.ano && governoDe(e, la.d, e.ano - 1).linha !== la.ideologia;
  const texto = trocou
    ? `Teve eleição ${daNacao(la.d, 'na')}, e ganhou um governo de linha ${IDEOLOGIA[la.ideologia].nome}. ${GOVERNO_E_IMIGRANTE[la.ideologia]}`
    : ((patrimonioTotal(e) >= VIVE_DE_RENDA ? NOTICIA_DE_QUEM_VIVE_DE_RENDA[la.fase] : undefined) ?? NOTICIA_DA_FASE[la.fase] ?? '').replace('{na}', daNacao(la.d, 'na')).replace('{da}', daNacao(la.d, 'da'));
  // Cada assunto só volta a virar linha seis anos depois: a vida é de quem joga, não do noticiário de lá.
  const ref = trocou ? 'regra:governo_de_la' : 'regra:economia_de_la';
  if (!texto || e.historico.some((h) => h.ref === ref && e.ano - h.ano < 6)) return;
  const causa = e.entidades['eu']!.q['mora_fora']?.causa;
  lancar(e, novaEntrada(e, { tipo: 'npc', causa: 'regra', ref, texto, resumo: trocou ? `governo novo ${daNacao(la.d, 'na')}` : `a economia ${daNacao(la.d, 'da')} mudou`, ...(typeof causa === 'number' ? { causas: [causa] } : {}) }), []);
}

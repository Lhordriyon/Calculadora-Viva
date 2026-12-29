/**
 * Morar em outro país (I-23). O país é um destino da mesma mudança (mudanca.ts): aqui fica só o que o de fora tem de
 * diferente, tirado da renda de verdade de cada um dos 194 (docs/paises.md): o custo de vida, o salário de quem trabalha
 * na área e o de quem recomeça, o visto e a chance de vaga.
 *
 * O lugar guarda onde se está: `lugar.exterior` (com `lugar.pais_rico` e `lugar.comunidade`) e o nome do país em
 * `lugar.uf`. Quem joga tem `eu.mora_fora` desde o ano em que chegou, e `eu.cidadania` depois que virou de lá também.
 */
import type { Conteudo } from './conteudo.ts';
import type { DefNacao } from './esquema.ts';
import { ideologiaDe } from './nacoes.ts';
import { ganhar, perder } from './livro.ts';
import type { Entidade, EstadoVida, Mudanca } from './tipos.ts';

/** O PIB por pessoa do Brasil no começo do jogo, em mil reais (a mesma fonte dos países). */
const RENDA_DO_BRASIL = 59.6;
const limitar = (x: number, de: number, ate: number): number => Math.min(ate, Math.max(de, x));

/** As marcas que o lugar ganha em outro país (o validador as conhece). */
export const MARCAS_DE_FORA: readonly string[] = ['exterior', 'pais_rico', 'comunidade', 'fala_portugues'];

/** Quantas vezes a renda por pessoa de lá é a do Brasil. */
export const vezesOBrasil = (d: DefNacao): number => d.renda / RENDA_DO_BRASIL;
const porCidade = new WeakMap<readonly DefNacao[], Map<string, DefNacao>>();
/** O país de uma cidade de fora: a principal ou qualquer outra de lá. */
export function nacaoDaCidade(c: Conteudo, cidade: string | undefined): DefNacao | undefined {
  let mapa = porCidade.get(c.frentes.nacoes);
  if (!mapa) {
    mapa = new Map(c.frentes.nacoes.flatMap((d) => cidadesDaNacao(d).map((x) => [x.nome, d] as const)));
    porCidade.set(c.frentes.nacoes, mapa);
  }
  return mapa.get(cidade ?? '');
}
/** As cidades de um país de fora, com quantas vezes o custo da principal cada uma custa; a principal primeiro. */
export const cidadesDaNacao = (d: DefNacao): { nome: string; custo: number }[] => [{ nome: d.cidade, custo: 1 }, ...(d.cidades ?? []).map((x) => ({ nome: x.nome, custo: x.custo ?? 1 }))];
/** O país em que quem joga mora (nenhum, no Brasil). */
export const nacaoOndeMora = (e: EstadoVida, c: Conteudo): DefNacao | undefined => (moraFora(e) ? nacaoDaCidade(c, e.entidades['lugar']!.nome) : undefined);
export const moraFora = (e: EstadoVida): boolean => Boolean(e.entidades['lugar']?.q['exterior']);
/** A notícia do Brasil para quem mora longe chega de lá: "o mercado do bairro" não é o da esquina. */
export const deLonge = (e: EstadoVida, texto: string): string => (moraFora(e) && texto ? `${e.ano % 2 === 0 ? 'Notícia do Brasil.' : 'No grupo da família, o assunto é o Brasil.'} ${texto}` : texto);

/** A cidade do Brasil a que quem joga responde: a em que mora ou, morando fora, a terra dele. */
export const cidadeNoBrasil = (e: EstadoVida): string => (moraFora(e) ? e.entidades['eu']!.t['cidade_natal'] || 'São Paulo' : (e.entidades['lugar']?.nome ?? ''));

/** Há uma fronteira entre quem joga e a pessoa: ela mora longe, e em outro país (sem cidade guardada, na terra da família). */
export function temFronteira(e: EstadoVida, c: Conteudo, en: Entidade): boolean {
  if (!en.q['mora_longe']) return false;
  return en.t['cidade'] ? nacaoDaCidade(c, en.t['cidade'])?.id !== nacaoOndeMora(e, c)?.id : moraFora(e);
}
/** A marca `outro_pais` da pessoa acompanha a distância: a visita vira voo, e a passagem, outro preço. */
export function acertarFronteira(e: EstadoVida, c: Conteudo, reg: Mudanca[], en: Entidade, causa: number | null): void {
  if (temFronteira(e, c, en)) ganhar(e, reg, en.id, 'outro_pais', causa, 'distancia');
  else if (en.q['outro_pais']) perder(e, reg, en.id, 'outro_pais', 'distancia');
}
/** A passagem para outro país custa isto diante da de dentro. */
const PASSAGEM_LA_FORA = 2.8;
/** Quanto custa ir ver a pessoa: perto, a condução; em outra cidade, a passagem; em outro país, o voo. */
export function precoDaViagem(en: Entidade | undefined, v: { perto?: number | undefined; longe: number }): number {
  if (!en?.q['mora_longe']) return v.perto ?? 0;
  return en.q['outro_pais'] ? Math.round((v.longe * PASSAGEM_LA_FORA) / 100) * 100 : v.longe;
}

/** O preço das coisas sobe menos do que a renda: país rico é caro, mas nem tanto quanto é rico. */
export const custoDeVidaDaNacao = (d: DefNacao): number => limitar(vezesOBrasil(d) ** 0.36, 0.7, 2.4);
/** O salário de quem trabalha na própria área, diante do que ganharia aqui. */
export const salarioDaNacao = (d: DefNacao): number => limitar(vezesOBrasil(d) ** 0.46, 0.55, 2.7);
/** O ano de quem recomeça por baixo (faxina, cozinha, entrega, obra), com horas a mais. */
export const primeiroSalarioDaNacao = (d: DefNacao): number => Math.round(24000 * limitar(vezesOBrasil(d) ** 0.56, 0.45, 4));
/** Sem número por país no jogo: o desemprego de quem chega é menor onde sobra vaga (leitura, não dado). */
export const desempregoDaNacao = (d: DefNacao): number => (vezesOBrasil(d) >= 2 ? 0.05 : vezesOBrasil(d) >= 0.8 ? 0.08 : 0.12);

export const falaPortugues = (d: DefNacao): boolean => ['PRT', 'AGO', 'MOZ', 'CPV', 'GNB', 'STP', 'TLS'].includes(d.iso);

export function marcasDaNacao(d: DefNacao): string[] {
  return ['exterior', ...(falaPortugues(d) ? ['fala_portugues'] : []), ...(vezesOBrasil(d) >= 2 ? ['pais_rico'] : []), ...(d.brasileiros ? ['comunidade'] : [])];
}

export interface Visto {
  chance: number;
  /** O que mais pesa, em palavras. */
  porque: string;
}

/** O visto: quem tem o passaporte ou o acordo entra; os outros pedem, e a resposta depende do que levam. */
export function vistoPara(e: EstadoVida, d: DefNacao, patrimonio: number): Visto {
  const eu = e.entidades['eu']!;
  if ((eu.t['cidadania'] ?? '').split(',').includes(d.id)) return { chance: 1, porque: 'você tem a cidadania de lá' };
  if (d.bloco === 'liga' && eu.q['passaporte_europeu']) return { chance: 1, porque: 'o seu passaporte europeu vale lá' };
  if (d.bloco === 'pacto') return { chance: 1, porque: 'o Mercosul dá residência a brasileiro' };
  const relacao = d.bloco ? (e.entidades[d.bloco]?.n['relacao'] ?? 50) : 50;
  const sancao = d.bloco ? Boolean(e.entidades[d.bloco]?.q['sancao']) : false;
  const governo = ideologiaDe(e, d);
  const pesos: [number, string][] = [
    [vezesOBrasil(d) >= 3 ? -0.12 : vezesOBrasil(d) < 0.8 ? 0.2 : 0, vezesOBrasil(d) >= 3 ? 'todo mundo quer entrar lá' : 'pouca gente disputa a vaga'],
    [eu.q['formado'] ? 0.16 : -0.08, eu.q['formado'] ? 'o seu diploma ajuda' : 'sem diploma, é mais difícil'],
    [eu.q['fala_ingles'] ? 0.1 : 0, 'você fala inglês'],
    [patrimonio >= 5e6 ? 0.4 : patrimonio >= 3e5 ? 0.15 : 0, 'o seu dinheiro abre a porta'],
    [e.idade > 55 ? -0.18 : e.idade <= 35 ? 0.06 : 0, e.idade > 55 ? 'a idade pesa contra' : 'a idade ajuda'],
    [governo === 'nacionalista' ? -0.1 : governo === 'social' || governo === 'liberal' ? 0.05 : 0, governo === 'nacionalista' ? 'o governo de lá fechou a porta' : 'o governo de lá abriu a porta'],
    [sancao ? -0.35 : relacao < 30 ? -0.2 : 0, 'o país de lá brigou com o Brasil'],
  ];
  const chance = limitar(0.46 + pesos.reduce((s, [x]) => s + x, 0), 0.06, 0.96);
  const maior = pesos.filter(([x]) => (chance >= 0.5 ? x > 0 : x < 0)).sort((a, b) => Math.abs(b[0]) - Math.abs(a[0]))[0];
  return { chance, porque: maior?.[1] ?? (chance >= 0.5 ? 'nada pesa contra' : 'faltou um motivo forte') };
}

/** A chance de trabalhar na área de sempre: o diploma tem de valer, a língua tem de sair. */
export function chanceNaArea(e: EstadoVida, d: DefNacao): number {
  const eu = e.entidades['eu']!;
  const lingua = falaPortugues(d) ? 0.2 : d.regiao === 'sul' ? 0.12 : 0;
  return limitar((eu.q['formado'] ? 0.2 : 0.06) + (eu.q['fala_ingles'] ? 0.17 : 0) + lingua + ((eu.n['inteligencia'] ?? 50) - 50) / 180, 0.04, 0.75);
}

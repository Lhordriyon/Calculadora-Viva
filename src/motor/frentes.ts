/**
 * As frentes: o que a fortuna, as empresas e quem governa fazem no mundo depois que o básico está de pé (I-214 a I-224).
 * Aqui fica a base que todas usam: onde cada número mora, o tamanho do mundo, o caixa que paga e o que as frentes
 * mudam no país. Cada frente tem o seu arquivo (nacoes, ciencia, alem, estado, salario, ambicoes); a operação e o ano
 * delas saem de `frente-operar.ts`.
 *
 * O que é do mundo mora no país (`pais.fr_…` para número, `pais.ft_…` para texto) e passa a quem herda, como a sanção
 * e a dívida. O que é da pessoa mora nela.
 */
import { empresasDe, refDaEmpresa, reservaOperacional, valorDasFrentes, VALORES_DAS_FRENTES } from './campos.ts';
import type { AreaDaCiencia, AreaDaObra } from './esquema.ts';
import { definirNumero, definirTexto, lancar, novaEntrada, somar } from './livro.ts';
import { PAIS_EM_2026 } from './regras.ts';
import type { Entidade, Entrada, EstadoVida, Mudanca } from './tipos.ts';

export const paisDe = (e: EstadoVida): Entidade => e.entidades['pais']!;
export const num = (e: EstadoVida, chave: string): number => e.entidades['pais']?.n[`fr_${chave}`] ?? 0;
export const txt = (e: EstadoVida, chave: string): string => e.entidades['pais']?.t[`ft_${chave}`] ?? '';
export const porNum = (e: EstadoVida, reg: Mudanca[], chave: string, valor: number): void => void definirNumero(e, reg, 'pais', `fr_${chave}`, valor);
export const porTxt = (e: EstadoVida, reg: Mudanca[], chave: string, valor: string): void => definirTexto(e, reg, 'pais', `ft_${chave}`, valor);

/**
 * Quanto a economia cresceu desde 2026 (1 naquele ano), pelo que cada pessoa produz de verdade: o preço de uma obra anda
 * com a economia que vai construí-la. O índice dos salários para em 30 vezes; num país mil vezes mais rico, ele fazia um
 * país inteiro custar troco.
 */
export const escala = (e: EstadoVida): number => {
  const n = paisDe(e).n;
  const porPessoa = (n['pib'] ?? PAIS_EM_2026.pib) / Math.max(1, n['populacao'] ?? PAIS_EM_2026.populacao);
  return Math.max(0.5, porPessoa / (PAIS_EM_2026.pib / PAIS_EM_2026.populacao));
};
export const pibDaqui = (e: EstadoVida): number => Math.max(1e9, paisDe(e).n['pib'] ?? 1e13);

/** O que o mercado compra de uma coisa num ano: a renda cresce quase igual no começo e nunca passa desta parte do PIB. */
export function cabe(e: EstadoVida, valor: number, parte: number): number {
  const teto = pibDaqui(e) * parte;
  return teto * (1 - Math.exp(-valor / teto));
}
/** Quanto o país consegue construir para as frentes num ano: gente, cimento e foguete não aparecem só com dinheiro. */
const OBRA_POR_ANO = 0.2;
const gastoNoAno = (e: EstadoVida): number => (num(e, 'gasto_ano') === e.ano ? num(e, 'gasto') : 0);
export const cabeConstruir = (e: EstadoVida): number => Math.max(0, pibDaqui(e) * OBRA_POR_ANO - gastoNoAno(e));

/** Dinheiro parado paga imposto: o que passa desta parte do PIB no caixa de uma empresa, e quanto disso sai por ano. */
const PARADO = { acima: 0.35, taxa: 0.3 } as const;
export function impostoDoParado(e: EstadoVida): void {
  const livre = pibDaqui(e) * PARADO.acima;
  for (const x of empresasDe(e)) {
    const passa = (x.n['caixa'] ?? 0) - livre;
    if (passa < 1 || x.t['pais']) continue;
    const reg: Mudanca[] = [];
    pagar(e, reg, x, passa * PARADO.taxa, 'tesouro', 'parado');
    const novo = e.ano - num(e, 'parado') > 10;
    porNum(e, reg, 'parado', e.ano);
    contar(e, 'parado', `${x.nome} guarda no caixa mais de um terço de tudo o que o Brasil produz num ano. O Congresso criou o imposto do dinheiro parado: quem usa não paga.`, 'pagou o imposto do dinheiro parado', reg, [], !novo);
  }
}

/** Quanto do que uma licitação paga por ano fica de garantia, presa até o contrato acabar. */
export const GARANTIA = 0.05;
/** O caixa desta empresa preso como garantia de contratos públicos (dela ou de quem ela afiançou). */
export function garantiasDe(e: EstadoVida, x: Entidade): number {
  const t = paisDe(e).t;
  const ref = refDaEmpresa(x);
  let v = 0;
  for (const k in t) if (k.startsWith('ft_licg_') && t[k] === ref) v += Math.round(num(e, `licv_${k.slice(8)}`) * GARANTIA);
  return v;
}
/** O que uma empresa pode gastar sem mexer na reserva dela nem nas garantias. */
export const livreDe = (e: EstadoVida, x: Entidade): number => Math.max(0, (x.n['caixa'] ?? 0) - reservaOperacional(e, x) - garantiasDe(e, x));

/** A dona do que as frentes montaram (a rede de países, o espaço, as patentes), enquanto for do grupo (I-251, I-252). */
export const donaDasFrentes = (e: EstadoVida): Entidade | undefined => empresasDe(e).find((x) => valorDasFrentes(x) > 0);

/** "a rede de países, as operações no espaço e as patentes": o que esta empresa tem nas frentes. */
export function oQueTemNasFrentes(x: Entidade): string {
  const lista = VALORES_DAS_FRENTES.filter((k) => (x.n[k] ?? 0) > 0).map((k) => ({ fr_rede: 'a rede de países', fr_espaco: 'as operações no espaço', fr_patentes: 'as patentes' })[k]);
  return lista.length > 1 ? `${lista.slice(0, -1).join(', ')} e ${lista.at(-1)}` : (lista[0] ?? '');
}

/**
 * O que as frentes montaram saiu do grupo com a empresa: os países, os lugares do espaço, as patentes e as ordens que ela
 * cumpria (as alçadas, a verba da pesquisa) vão junto. O que a ciência já descobriu fica no país. O nome dela fica
 * guardado para o ano contar (dona.ts), quando a operação que a levou não contou na hora.
 */
export function frentesSairam(e: EstadoVida, reg: Mudanca[], x?: Entidade): void {
  if (x) {
    if (valorDasFrentes(x) <= 0) return;
    porTxt(e, reg, 'foi', x.nome);
    porTxt(e, reg, 'foi_o', oQueTemNasFrentes(x));
    for (const k of VALORES_DAS_FRENTES) definirNumero(e, reg, x.id, k, 0);
  }
  const pais = paisDe(e);
  for (const k of Object.keys(pais.n)) if (/^fr_(nac_|alc_|esp_|(tem_dona|royalties|ciencia_verba|ciencia_extra|marte_pediu)$)/.test(k)) definirNumero(e, reg, 'pais', k, 0);
  for (const k of Object.keys(pais.t)) if (/^ft_((mae|chefe|nome)_|marte$)/.test(k) && pais.t[k]) definirTexto(e, reg, 'pais', k, '');
}

/** A venda já disse o que foi junto: o ano não repete. */
export function jaContou(e: EstadoVida, reg: Mudanca[]): void {
  porTxt(e, reg, 'foi', '');
  porTxt(e, reg, 'foi_o', '');
}

/** Tudo o que uma empresa montou nas frentes passa a ser de outra (a fusão, a troca de quem paga). */
export function passarFrentes(e: EstadoVida, reg: Mudanca[], de: Entidade, para: Entidade, r?: string): void {
  for (const k of VALORES_DAS_FRENTES) {
    const v = de.n[k] ?? 0;
    if (v <= 0) continue;
    somar(e, reg, para.id, k, v, r);
    definirNumero(e, reg, de.id, k, 0, r);
  }
}

/**
 * A empresa que paga e recebe pelas frentes: a dona do que elas montaram; sem nada montado, a que quem joga escolheu ou, sem
 * escolha (ou se ela saiu do grupo), a do Brasil com mais dinheiro livre.
 */
export function operadora(e: EstadoVida): Entidade | undefined {
  const dona = donaDasFrentes(e);
  if (dona) return dona;
  const minhas = empresasDe(e).filter((x) => !x.t['pais']);
  const escolhida = txt(e, 'operadora');
  return minhas.find((x) => escolhida !== '' && refDaEmpresa(x) === escolhida) ?? minhas.sort((a, b) => livreDe(e, b) - livreDe(e, a))[0];
}

/** Por que a operadora não paga isto agora (null se paga). */
export function faltaCaixa(e: EstadoVida, custo: number, formatar: (v: number) => string, semEmpresa = false): string | null {
  if (semEmpresa && custo < 1) return null;
  const x = operadora(e);
  if (!x) return 'você precisa de uma empresa no Brasil';
  const livre = livreDe(e, x);
  if (custo > cabeConstruir(e)) return `o país só dá conta de mais ${formatar(cabeConstruir(e))} em obras neste ano`;
  return livre + 0.5 >= custo ? null : `faltam ${formatar(custo - livre)} no caixa livre da empresa que paga`;
}

/** O caixa sai da empresa para quem recebeu (o mercado, o governo, lá fora). */
export function pagar(e: EstadoVida, reg: Mudanca[], x: Entidade, valor: number, para: string, r = 'frente'): void {
  if (valor < 1) return;
  // O cafezinho não conta (um centésimo de milésimo do PIB): mesmo mil deles num ano não chegam a 1% do PIB.
  if (para !== 'tesouro' && valor > pibDaqui(e) * 1e-5) {
    const antes = gastoNoAno(e);
    porNum(e, reg, 'gasto', Math.round(antes + valor));
    porNum(e, reg, 'gasto_ano', e.ano);
  }
  somar(e, reg, x.id, 'caixa', -Math.round(valor), r, para);
}
export function receber(e: EstadoVida, reg: Mudanca[], x: Entidade, valor: number, de: string, r = 'frente'): void {
  if (valor >= 1) somar(e, reg, x.id, 'caixa', Math.round(valor), r, de);
}

/** A última decisão com uma destas referências (o porquê de uma notícia); vazio quando não houve, nunca inventa. */
export function decisao(e: EstadoVida, ...refs: string[]): number[] {
  for (let i = e.historico.length - 1; i >= 0; i--) {
    const h = e.historico[i]!;
    if (h.ref !== undefined && refs.some((r) => (r.endsWith('*') ? h.ref!.startsWith(r.slice(0, -1)) : h.ref === r))) return [h.id];
  }
  return [];
}

/** A última decisão com esta referência que mexeu nisto (`pais.fr_…`): a causa de verdade, e não só a mais recente do assunto. */
export function decisaoSobre(e: EstadoVida, ref: string, ...campos: string[]): number[] {
  for (let i = e.historico.length - 1; i >= 0; i--) {
    const h = e.historico[i]!;
    if (h.ref === ref && h.mudancas?.some((m) => campos.includes(m.c))) return [h.id];
  }
  return [];
}

/** O que aconteceu numa frente, na linha do tempo. */
export function contar(e: EstadoVida, ref: string, texto: string, resumo: string, reg: Mudanca[], causas: number[] = [], calada = false): Entrada {
  const h = novaEntrada(e, { tipo: 'regra', causa: 'regra', ref: `frente:${ref}`, texto, resumo, ...(causas.length > 0 ? { causas } : {}), ...(calada ? { calada: true as const } : {}) });
  return lancar(e, h, reg);
}

/** Escolhe um texto sem gastar sorteio: pela vida, pelo ano e pela chave. */
export function umDe<T>(e: EstadoVida, lista: readonly T[], chave: number): T {
  return lista[Math.abs((e.semente ^ (e.ano * 2654435761) ^ (chave * 40503)) >>> 7) % lista.length]!;
}

// ---------------------------------------------------------------- o que as frentes mudam no país

/** De 0 a 1: quanto uma área da ciência já mudou o mundo (os primeiros passos pesam mais, e nunca chega ao fim). */
export function avancoDa(e: EstadoVida, area: AreaDaCiencia): number {
  return 1 - Math.exp(-num(e, `cie_${area}`) / 90);
}
/** De 0 a 1: quanto as obras entregues ainda sustentam uma área do país (elas envelhecem). */
export function obrasEm(e: EstadoVida, area: AreaDaObra): number {
  return 1 - Math.exp(-num(e, `obra_${area}`) / 6);
}
/** De −1 a 1: como o ministério de uma área está sendo tocado, quando quem joga já mexeu nele. */
export const orgao = (e: EstadoVida, id: string): number => num(e, `org_${id}`);

/** O que as frentes somam a cada alvo do país (pais.ts › alvosDoPais e potencialDe). Sem frente nenhuma, zero. */
export function efeitoNoPais(e: EstadoVida, k: 'saude' | 'educacao' | 'pobreza' | 'violencia' | 'tecnologia' | 'potencial' | 'defesa'): number {
  const a = (x: AreaDaCiencia): number => avancoDa(e, x);
  switch (k) {
    case 'saude':
      return 12 * a('saude') + 4 * a('vida') + 3 * a('clima') + 8 * obrasEm(e, 'saude') + 4 * orgao(e, 'saude');
    case 'educacao':
      return 12 * a('mente') + 3 * a('computacao') + 8 * obrasEm(e, 'educacao') + 4 * orgao(e, 'educacao');
    case 'pobreza':
      return -(5 * a('alimento') + 4 * a('sociedade') + 5 * obrasEm(e, 'pobreza') + 2 * orgao(e, 'trabalho'));
    case 'violencia':
      return -(5 * a('cidades') + 2 * a('sociedade') + 5 * obrasEm(e, 'violencia') + 3 * orgao(e, 'justica'));
    case 'tecnologia':
      return 8 * a('computacao') + 4 * a('materiais') + 3 * a('espaco') + 6 * obrasEm(e, 'tecnologia') + 3 * orgao(e, 'ciencia');
    case 'potencial':
      return 0.2 * a('energia') + 0.15 * a('robotica') + 0.15 * obrasEm(e, 'renda') + 0.1 * orgao(e, 'obras');
    case 'defesa':
      return 3 * a('materiais') + 2 * a('espaco');
  }
}

/** Quanto a pesquisa da vida longa tira do risco de morrer do corpo (1 = nada). */
export const fatorDaVidaLonga = (e: EstadoVida): number => 1 - 0.3 * avancoDa(e, 'vida') - 0.08 * avancoDa(e, 'saude');

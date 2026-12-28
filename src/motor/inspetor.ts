/**
 * O inspetor (I-265): os erros que já achamos à mão, procurados em cada comando de uma vida.
 *
 * Só lê: o estado antes e depois de um comando, as entradas novas do livro, o cartão na mesa e a foto do ano. Não
 * escreve no estado e não sorteia. Cada achado diz a classe do erro, onde (o id do storylet, da operação ou da regra),
 * o ano e a medida; `fato` é o que não pode acontecer (a conta que não fecha), `hipotese` é o que costuma ser erro e
 * precisa de alguém lendo. O trecho do texto só serve à bancada: não vai para o aparelho nem para o arquivo exportado.
 */
import { empresasDe, patrimonioTotal, presoDe } from './campos.ts';
import { conferirContas } from './contas.ts';
import type { Conteudo } from './conteudo.ts';
import { conferirEstado } from './invariantes.ts';
import type { Entrada, EstadoVida, OpcaoPendente } from './tipos.ts';

/** As classes de erro, o que cada uma quer dizer e a gravidade (1 leve, 3 grave). */
export const ERROS = {
  excecao: { nome: 'O motor quebrou no toque', natureza: 'fato', peso: 3 },
  save: { nome: 'Salvar e abrir muda a vida', natureza: 'fato', peso: 3 },
  ida_e_volta: { nome: 'Comprar e vender na hora dá lucro', natureza: 'hipotese', peso: 3 },
  estado: { nome: 'O estado ficou impossível', natureza: 'fato', peso: 3 },
  conta: { nome: 'A conta não fecha', natureza: 'fato', peso: 3 },
  causa: { nome: 'A causa citada não existe', natureza: 'fato', peso: 3 },
  morto: { nome: 'Alguém age depois de morrer', natureza: 'fato', peso: 3 },
  texto: { nome: 'A frase saiu quebrada', natureza: 'fato', peso: 2 },
  sem_efeito: { nome: 'O toque não muda nada', natureza: 'fato', peso: 2 },
  preso_gasto: { nome: 'Gastou dinheiro que estava preso', natureza: 'fato', peso: 3 },
  promessa: { nome: 'O que foi prometido não chegou', natureza: 'fato', peso: 2 },
  preco_escondido: { nome: 'Custou dinheiro sem avisar', natureza: 'hipotese', peso: 2 },
  preco_errado: { nome: 'O preço lido não é o preço pago', natureza: 'hipotese', peso: 3 },
  miudo: { nome: 'O valor é pequeno demais para a fortuna', natureza: 'hipotese', peso: 1 },
  opcao_unica: { nome: 'A escolha tem uma opção só', natureza: 'hipotese', peso: 1 },
  um_por_um: { nome: 'O mesmo comando repetido no ano', natureza: 'hipotese', peso: 1 },
  frase_repetida: { nome: 'A mesma frase volta várias vezes', natureza: 'hipotese', peso: 1 },
  lucro_sem_risco: { nome: 'Mexer na folha criou patrimônio', natureza: 'hipotese', peso: 2 },
  renda_estranha: { nome: 'A empresa recebeu muito mais do que vale', natureza: 'hipotese', peso: 2 },
  fase_presa: { nome: 'A economia ficou presa na mesma fase ruim', natureza: 'hipotese', peso: 2 },
  salto_do_pais: { nome: 'O país saltou de um ano para o outro', natureza: 'hipotese', peso: 2 },
  numero_preso: { nome: 'Um número ficou parado no limite', natureza: 'hipotese', peso: 1 },
} as const satisfies Record<string, { nome: string; natureza: 'fato' | 'hipotese'; peso: 1 | 2 | 3 }>;
export type TipoDeErro = keyof typeof ERROS;

export interface Achado {
  erro: TipoDeErro;
  /** O id do storylet, da operação, da regra ou do campo. */
  onde: string;
  /** O primeiro ano em que apareceu, e quantas vezes. */
  ano: number;
  idade: number;
  vezes: number;
  /** A medida, só com números e ids. */
  medida: string;
  /** O pedaço de texto que mostra o erro: só na bancada. */
  trecho?: string;
}

/** Quantos achados diferentes uma vida guarda. */
export const ACHADOS_POR_VIDA = 60;

export interface Inspecao {
  achados: Map<string, Achado>;
  /** Até onde o livro já foi conferido. */
  conferidas: number;
  frases: Map<string, number>;
  comandosDoAno: Map<string, number>;
  ganhoNoAno: number;
  anosRuins: number;
  presos: Map<string, number>;
  pibAntes: number;
  populacaoAntes: number;
  empregoAntes: number;
  valorDasEmpresas: Map<string, number>;
}

export interface AntesDoComando {
  ano: number;
  patrimonio: number;
  /** Quanto falta no caixa das empresas para cobrir o que está preso (garantia de obra, bônus da pesquisa). */
  descoberto: number;
  opcoes?: OpcaoPendente[] | undefined;
  storylet?: string | undefined;
  texto?: string | undefined;
}

const redondo = (x: number): string => (Math.abs(x) >= 1000 || x === 0 ? Math.round(x).toString() : x.toPrecision(3));

/** O tipo do problema sem os números da vida: "empresa3.caixa = −12" vira "empresa.caixa = N". */
export const semNumeros = (t: string): string => t.replace(/\b(bem|ctr|tit|prm|empresa|unidade|filho|irmao|ex|amigo)\d+[a-z]?\b/g, '$1').replace(/[-−]?\d[\d.,e+−-]*/g, 'N');

export function comecarInspecao(e: EstadoVida): Inspecao {
  const i: Inspecao = {
    achados: new Map(), conferidas: e.historico.length, frases: new Map(), comandosDoAno: new Map(), ganhoNoAno: 0, anosRuins: 0, presos: new Map(),
    pibAntes: 0, populacaoAntes: 0, empregoAntes: 0, valorDasEmpresas: new Map(),
  };
  lembrarDoAno(i, e);
  return i;
}

function lembrarDoAno(i: Inspecao, e: EstadoVida): void {
  const pais = e.entidades['pais']?.n ?? {};
  i.pibAntes = pais['pib'] ?? 0;
  i.populacaoAntes = pais['populacao'] ?? 0;
  i.empregoAntes = pais['desemprego'] ?? 0;
  i.valorDasEmpresas = new Map(Object.values(e.entidades).filter((x) => x.tipo === 'empresa' && x.vivo !== false).map((x) => [x.id, x.n['valor'] ?? 0]));
  i.comandosDoAno.clear();
  i.ganhoNoAno = 0;
}

export function achar(i: Inspecao, e: { ano: number; idade: number }, erro: TipoDeErro, onde: string, medida: string, trecho?: string): void {
  const chave = `${erro}|${onde}`;
  const ja = i.achados.get(chave);
  if (ja) {
    ja.vezes++;
    return;
  }
  if (i.achados.size >= ACHADOS_POR_VIDA) return;
  i.achados.set(chave, { erro, onde, ano: e.ano, idade: e.idade, vezes: 1, medida, ...(trecho !== undefined ? { trecho: trecho.slice(0, 220) } : {}) });
}

// ---------------------------------------------------------------- o texto

const QUEBRADO: readonly [string, RegExp][] = [
  ['modelo aberto', /[{}]|\[[^\]]*\||\|[^[]*\]/],
  ['valor do código', /\b(undefined|NaN|null|Infinity|\[object)\b|\[object/],
  ['palavra repetida', /(?<![\p{L}-])(de|do|da|dos|das|em|no|na|que|o|a|os|as|para|com|um|uma|e|por|se|seu|sua)\s+\1(?![\p{L}-])/iu],
  // "antes de o sol esquentar" está certo: com o verbo no infinitivo logo adiante, a preposição não contrai.
  ['preposição sem contração', /(?<!\p{L})(de|em) (o|a|os|as) (?=\p{Ll})(?!que\b)(?!(?:[\p{L}-]+ ){1,6}?\p{L}*[aeiô]r(?!\p{L}))/u],
  ['singular no plural', /(?<![\d,.])(?!1(?:,\d+)? )(?!0(?:,\d+)? )\d[\d.]*(?:,\d+)? (?:milhão|bilhão|trilhão|quatrilhão)(?!\p{L})/u],
  ['pontuação dobrada', /(?<!\.)\.\.(?!\.)|,,|;;|(?<!Cia)\.,| ,| \.(?!\d)|\?\./],
  ['espaço dobrado', /\S {2,}\S/],
  ['um no plural', /(?<![\d.,])1 (anos|meses|empresas|unidades|filhos|pessoas|vezes|países|votos|milhões|bilhões|trilhões)\b/],
  ['plural no singular', /(?<![\d,.])([2-9]|\d{2,}) (ano|mês|empresa|unidade|filho|pessoa|vez|país|voto)(?!\p{L})/u],
  ['dinheiro negativo no texto', /-R\$|R\$ -/],
  ['sinal solto', /R\$ (?!\d)/],
];

/** O que há de quebrado num texto pronto: o tipo e o pedaço. */
export function fraseQuebrada(texto: string): { tipo: string; trecho: string }[] {
  const saida: { tipo: string; trecho: string }[] = [];
  for (const [tipo, re] of QUEBRADO) {
    const m = re.exec(texto);
    if (m) saida.push({ tipo, trecho: texto.slice(Math.max(0, m.index - 40), m.index + 60) });
  }
  return saida;
}

function lerTexto(i: Inspecao, e: EstadoVida, texto: string | undefined, onde: string): void {
  if (!texto) return;
  for (const q of fraseQuebrada(texto)) achar(i, e, 'texto', `${onde}: ${q.tipo}`, q.tipo, q.trecho);
}

// ---------------------------------------------------------------- o preço

const GRANDEZA: Record<string, number> = { mil: 1e3, milhão: 1e6, milhões: 1e6, bilhão: 1e9, bilhões: 1e9, trilhão: 1e12, trilhões: 1e12, quatrilhão: 1e15, quatrilhões: 1e15 };

/** Os valores em reais escritos num texto ("R$ 2,5 milhões" → 2.500.000). */
export function precosNoTexto(texto: string): number[] {
  return [...texto.matchAll(/R\$\s?(\d[\d.]*)(?:,(\d+))?(?:\s(mil|milhão|milhões|bilhão|bilhões|trilhão|trilhões|quatrilhão|quatrilhões)(?!\p{L}))?/gu)].map(
    (m) => Number(`${m[1]!.replace(/\./g, '')}.${m[2] ?? '0'}`) * (m[3] ? GRANDEZA[m[3]]! : 1),
  );
}

const BOLSOS = /^eu\.(dinheiro|renda_fixa|acoes|fii|dolar|cripto|divida)$/;

/** O que saiu (+) do bolso de quem joga para outro numa entrada; a troca dentro do bolso e a reavaliação não contam. */
export function saiuDoBolso(h: Entrada): number {
  let soma = 0;
  for (const m of h.mudancas ?? []) if (m.d !== undefined && m.p !== undefined && m.p !== 'reavaliacao' && BOLSOS.test(m.c)) soma += m.c === 'eu.divida' ? m.d : -m.d;
  return soma;
}

function conferirPreco(i: Inspecao, e: EstadoVida, c: Conteudo, antes: AntesDoComando, h: Entrada, escolhida: number): void {
  // Com sorte no meio, o botão diz o que sai com certeza: perder mais que isso é o risco.
  const naSorte = c.porId.get(h.ref ?? '')?.escolhas?.[escolhida]?.teste !== undefined;
  const botao = antes.opcoes?.[escolhida]?.texto ?? '';
  const saiu = saiuDoBolso(h);
  const base = Math.max(1, Math.abs(antes.patrimonio));
  const onde = `${h.ref ?? '?'}#${escolhida}`;
  const doBotao = precosNoTexto(botao);
  const lidos = [...doBotao, ...precosNoTexto(antes.texto ?? '')];
  if (saiu > 500 && saiu / base > (naSorte ? 0.25 : 0.02) && lidos.length === 0) achar(i, e, 'preco_escondido', onde, `saíram ${redondo(saiu)} de ${redondo(base)}`, botao);
  if (doBotao.length === 1 && saiu > 100 && !/risco de|fica devendo/.test(botao) && !/por (ano|mês)|parcela|entrada/.test(botao)) {
    const razao = saiu / doBotao[0]!;
    if (!naSorte && (razao > 1.3 || razao < 0.7)) achar(i, e, 'preco_errado', onde, `escrito ${redondo(doBotao[0]!)}, pago ${redondo(saiu)}`, botao);
  }
  // O pão de R$ 18 é R$ 18 para todo mundo; a conta que cresce com quem paga é a de milhares.
  if (antes.patrimonio > 1e8 && saiu >= 3000 && saiu / base < 1e-6 && doBotao.length > 0) achar(i, e, 'miudo', onde, `${redondo(saiu)} de ${redondo(base)}`, botao);
}

// ---------------------------------------------------------------- o comando

const descobertoDe = (e: EstadoVida): number => empresasDe(e).reduce((s, x) => s + Math.max(0, presoDe(e, x) - Math.max(0, x.n['caixa'] ?? 0)), 0);

export function antesDoComando(e: EstadoVida, patrimonio = patrimonioTotal(e)): AntesDoComando {
  return { ano: e.ano, patrimonio, descoberto: descobertoDe(e), opcoes: e.pendente?.opcoes, storylet: e.pendente?.storylet, texto: e.pendente?.texto };
}

/** Operações em que ganhar (ou apostar) é o assunto, ou que mudam o preço de propósito: comprar barato, fundir, a jogada. */
const PODE_GANHAR = /^(jogada|frente|horizonte|adquirir|opa|fundir|recomprar|paraAHolding|renegociar)/;
/** As que vendem pelo preço do dia: a economia aquecida paga mais que o valor de cadastro, até certo ponto. */
const PRECO_DO_DIA = /^(vender|abrirCapital)/;

/** Confere o que um comando fez. `ref` é a operação, o verbo ou o storylet; `escolhida`, a opção tocada. */
export function depoisDoComando(i: Inspecao, antes: AntesDoComando, e: EstadoVida, c: Conteudo, tipo: 'escolha' | 'acao' | 'operacao' | 'ano', ref: string, escolhida?: number): void {
  const novas = e.historico.slice(i.conferidas);
  i.conferidas = e.historico.length;
  const virou = e.ano !== antes.ano;
  const ids = new Set<number>();
  for (const h of novas) if (h.causas?.length) for (const x of h.causas) ids.add(x);
  const existem = ids.size > 0 ? new Set(e.historico.map((h) => h.id)) : ids;
  const primeira = e.historico[0]?.id ?? 0;

  for (const h of novas) {
    const onde = h.ref ?? h.tipo;
    for (const p of conferirContas(e, h)) achar(i, h, 'conta', onde, semNumeros(p));
    lerTexto(i, e, h.texto, onde);
    lerTexto(i, e, h.resultado, onde);
    // Uma causa vem antes da consequência; a de antes desta vida (a do pai ou da mãe) pode já ter sido arquivada.
    for (const x of h.causas ?? []) if (x > h.id || (x >= primeira && !existem.has(x))) achar(i, h, 'causa', onde, x > h.id ? 'a causa vem depois da consequência' : 'a causa não está no livro');
    const ator = h.ator ? e.entidades[h.ator] : undefined;
    if (h.tipo === 'npc' && h.ref && h.ref !== 'luto' && !h.ref.startsWith('regra:') && ator?.vivo === false && ator.morte !== undefined && ator.morte < h.ano) achar(i, h, 'morto', onde, `morreu em ${ator.morte}, agiu em ${h.ano}`, h.texto);
    if ((h.tipo === 'evento' || h.tipo === 'npc' || h.tipo === 'mundo') && h.texto.length > 60 && !h.calada) {
      const vezes = (i.frases.get(h.texto) ?? 0) + 1;
      i.frases.set(h.texto, vezes);
      if (vezes === 4) achar(i, h, 'frase_repetida', onde, 'quatro vezes ou mais, igual', h.texto);
    }
  }

  if (tipo === 'escolha' && antes.opcoes && escolhida !== undefined) {
    const livres = antes.opcoes.filter((o) => o.disponivel).length;
    if (antes.opcoes.length > 1 && livres === 1) achar(i, { ano: antes.ano, idade: e.idade }, 'opcao_unica', ref, `1 de ${antes.opcoes.length}`);
    // A resposta entra na entrada do evento, que já estava no livro.
    const h = [...e.historico].reverse().find((x) => x.escolha !== undefined && x.ref === ref);
    if (h && !virou) {
      lerTexto(i, e, h.resultado, ref);
      conferirPreco(i, e, c, antes, h, escolhida);
    }
  }
  if (tipo === 'operacao' && !virou) {
    const vezes = (i.comandosDoAno.get(ref) ?? 0) + 1;
    i.comandosDoAno.set(ref, vezes);
    if (vezes === 8) achar(i, e, 'um_por_um', ref, 'oito vezes ou mais num ano');
    // Ouvir um não é resposta; ouvir o mesmo não duas vezes no ano é um botão que devia estar fechado.
    if (novas.length === 0) achar(i, e, 'sem_efeito', ref, 'nem entrou no livro');
    else if (novas.every((h) => !h.mudancas?.length)) {
      const nadas = (i.comandosDoAno.get(`${ref} em vão`) ?? 0) + 1;
      i.comandosDoAno.set(`${ref} em vão`, nadas);
      if (nadas === 3) achar(i, e, 'sem_efeito', ref, 'três vezes no mesmo ano, sem mudar nada', novas[0]!.texto);
    }
    const falta = descobertoDe(e) - antes.descoberto;
    if (falta > 1) achar(i, e, 'preso_gasto', ref, `faltam ${redondo(falta)} para o que estava preso`, novas[0]?.texto);
    const ganho = patrimonioTotal(e) - antes.patrimonio;
    if (!PODE_GANHAR.test(ref) && ganho > 10_000 && ganho / Math.max(1, Math.abs(antes.patrimonio)) > (PRECO_DO_DIA.test(ref) ? 0.5 : 0.02)) achar(i, e, 'lucro_sem_risco', ref, `${redondo(antes.patrimonio)} → ${redondo(antes.patrimonio + ganho)}`, novas[0]?.texto);
  }
  const p = e.pendente;
  if (p) {
    lerTexto(i, e, p.texto, p.storylet);
    for (const o of p.opcoes) lerTexto(i, e, o.texto, p.storylet);
    if (p.opcoes.length > 0 && p.opcoes.every((o) => !o.disponivel)) achar(i, e, 'opcao_unica', p.storylet, `0 de ${p.opcoes.length}: não dá para sair do cartão`);
  }
  if (virou) conferirOAno(i, e, c, novas);
}

const ATRIBUTOS_LIDOS = ['felicidade', 'saude', 'influencia', 'fama', 'popularidade'] as const;

function conferirOAno(i: Inspecao, e: EstadoVida, c: Conteudo, novas: readonly Entrada[]): void {
  for (const p of conferirEstado(e, c)) achar(i, e, 'estado', semNumeros(p), p.replace(/[\p{Lu}][\p{L}]+ .*/u, ''));
  for (const a of e.agenda) if (e.vivo && a.ano <= e.ano - 4) achar(i, e, 'promessa', a.evento, `marcado para ${a.ano}`);
  const pais = e.entidades['pais'];
  if (pais) {
    const fase = pais.t['fase'] ?? '';
    i.anosRuins = fase === 'recessao' || fase === 'crise' ? i.anosRuins + 1 : 0;
    if (i.anosRuins === 7) achar(i, e, 'fase_presa', 'pais.fase', 'sete anos seguidos ou mais');
    const pib = (pais.n['pib'] ?? 0) / Math.max(1, i.pibAntes) - 1;
    if (i.pibAntes > 0 && Math.abs(pib) > 0.15) achar(i, e, 'salto_do_pais', 'pais.pib', `${(100 * pib).toFixed(0)}% num ano`);
    const gente = (pais.n['populacao'] ?? 0) / Math.max(1, i.populacaoAntes) - 1;
    if (i.populacaoAntes > 0 && Math.abs(gente) > 0.05) achar(i, e, 'salto_do_pais', 'pais.populacao', `${(100 * gente).toFixed(0)}% num ano`);
    const emprego = (pais.n['desemprego'] ?? 0) - i.empregoAntes;
    if (i.empregoAntes > 0 && Math.abs(emprego) > 10) achar(i, e, 'salto_do_pais', 'pais.desemprego', `${emprego.toFixed(0)} pontos num ano`);
  }
  const eu = e.entidades['eu']!;
  for (const k of ATRIBUTOS_LIDOS) {
    const v = eu.n[k];
    const preso = v !== undefined && (v >= 99.99 || (v <= 0.01 && (k === 'felicidade' || k === 'saude')));
    const anos = preso && e.idade >= 18 ? (i.presos.get(k) ?? 0) + 1 : 0;
    i.presos.set(k, anos);
    if (anos === 15) achar(i, e, 'numero_preso', `eu.${k}`, `quinze anos seguidos em ${redondo(v!)}`);
  }
  // O que cada empresa recebeu do mundo no ano, diante do que ela valia no começo dele.
  const recebeu = new Map<string, number>();
  for (const h of novas) for (const m of h.mudancas ?? []) {
    if (m.d === undefined || m.d <= 0 || !m.p || !/^empresa\w*\.caixa$/.test(m.c)) continue;
    const id = m.c.slice(0, m.c.indexOf('.'));
    if (e.entidades[m.p]) continue;
    recebeu.set(id, (recebeu.get(id) ?? 0) + m.d);
  }
  for (const [id, r] of recebeu) {
    const valia = i.valorDasEmpresas.get(id);
    if (valia !== undefined && r > 1e6 && r > 20 * Math.max(1e4, valia)) achar(i, e, 'renda_estranha', `empresa (${e.entidades[id]?.t['setor'] ?? '?'})`, `recebeu ${redondo(r)}, valia ${redondo(valia)}`);
  }
  lembrarDoAno(i, e);
}

/** Os achados da vida, do mais grave ao mais leve. */
export function achadosDe(i: Inspecao): Achado[] {
  return [...i.achados.values()].sort((a, b) => ERROS[b.erro].peso - ERROS[a.erro].peso || b.vezes - a.vezes);
}

// ---------------------------------------------------------------- muitas vidas juntas

export interface ErroJunto {
  erro: TipoDeErro;
  onde: string;
  /** Em quantas vidas apareceu, quantas vezes ao todo e, na escolha de uma opção só, em que parte das vezes em que o cartão veio. */
  vidas: number;
  vezes: number;
  parte?: number;
  medida: string;
  trecho?: string;
  exemplo: { semente: number; geracao: number; ano: number; estrategia?: string };
}

type VidaComAchados = { semente: number; geracao: number; estrategia?: string; achados?: Achado[]; registros: readonly { ref: string; tipo: string }[] };

/** Junta os achados de muitas vidas por erro e lugar, do mais grave e mais comum para o menos. */
export function juntarAchados(vidas: readonly VidaComAchados[]): ErroJunto[] {
  const juntos = new Map<string, ErroJunto>();
  const cartoes = new Map<string, number>();
  for (const v of vidas) {
    for (const r of v.registros) if (r.tipo === 'escolha') cartoes.set(r.ref, (cartoes.get(r.ref) ?? 0) + 1);
    for (const a of v.achados ?? []) {
      const k = `${a.erro}|${a.onde}`;
      const j = juntos.get(k);
      if (j) {
        j.vidas++;
        j.vezes += a.vezes;
      } else juntos.set(k, { erro: a.erro, onde: a.onde, vidas: 1, vezes: a.vezes, medida: a.medida, ...(a.trecho ? { trecho: a.trecho } : {}), exemplo: { semente: v.semente, geracao: v.geracao, ano: a.ano, ...(v.estrategia ? { estrategia: v.estrategia } : {}) } });
    }
  }
  const saida = [...juntos.values()];
  for (const j of saida) if (j.erro === 'opcao_unica') j.parte = j.vezes / Math.max(j.vezes, cartoes.get(j.onde) ?? 0);
  // Um cartão que às vezes tem uma saída só é a vida; o que quase sempre tem é defeito.
  return saida.filter((j) => j.erro !== 'opcao_unica' || (j.vezes >= 3 && j.parte! >= 0.3)).sort((a, b) => ERROS[b.erro].peso - ERROS[a.erro].peso || b.vidas - a.vidas || b.vezes - a.vezes);
}

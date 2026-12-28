/**
 * O mundo de 195 países, os de verdade (I-215, I-255; fontes em docs/paises.md) e a hierarquia que decide sozinha (I-216). Cada nação tem gente, renda, um jeito de se
 * governar, uma ideologia, uma fé e três coisas que o Estado não entrega. A empresa entra por aí: cada passo leva um
 * serviço a mais gente, custa uma parte do PIB de lá e rende todo ano, com o risco do regime.
 *
 * No país (`pais`): `fr_nac_<id>` é o passo (0 a 6), `ft_mae_<id>` a operação vizinha que abriu esta (a subsidiária da
 * subsidiária), `ft_reg_<id>` o regime novo de quem mudou, `ft_chefe_<regiao>` quem da família comanda a região. A rede é
 * de uma empresa (dona.ts).
 */
import { indiceDeSalarios } from './campos.ts';
import { PARCEIROS } from './constantes.ts';
import type { Conteudo } from './conteudo.ts';
import { atualizarDona } from './dona.ts';
import type { Carencia, DefNacao, Ideologia, RegimeDeNacao } from './esquema.ts';
import { avancoDa, contar, decisao, escala, faltaCaixa, livreDe, num, operadora, paisDe, pagar, porNum, porTxt, receber, txt, cabeConstruir } from './frentes.ts';
import { somar } from './livro.ts';
import { aleatorio, comRamo, criarRng, misturar, raiz } from './rng.ts';
import { formatarDinheiro as reais, plural } from './texto.ts';
import type { Entidade, EstadoVida, Mudanca } from './tipos.ts';

export const PASSOS = 6;
/** O preço de cada passo, em parte do PIB de lá. */
const PRECO = [0.0006, 0.0009, 0.0014, 0.0022, 0.0035, 0.0055] as const;
/** Quanto do que foi posto volta por ano, antes do jeito de cada país. */
const RENDE = 0.1;

/** O jeito de cada governo: o que cobra a mais para abrir, o quanto deixa render, o risco do ano e o que ele faz. */
export const REGIME: Record<RegimeDeNacao, { nome: string; custo: number; rende: number; risco: number; jeito: string; golpe: string }> = {
  democracia: { nome: 'presidencialismo', custo: 1, rende: 1, risco: 0.012, jeito: 'Contrato vale, até a próxima eleição.', golpe: 'O governo novo renegociou o contrato' },
  parlamento: { nome: 'parlamentarismo', custo: 1.12, rende: 1, risco: 0.006, jeito: 'Demora para aprovar, e depois ninguém mexe.', golpe: 'O parlamento apertou a tarifa' },
  monarquia: { nome: 'monarquia', custo: 0.92, rende: 1.05, risco: 0.016, jeito: 'Tudo anda rápido enquanto o trono sorri.', golpe: 'O trono mudou de humor e tomou parte da operação' },
  partido: { nome: 'partido único', custo: 0.95, rende: 0.82, risco: 0.008, jeito: 'Quase metade do lucro fica com um sócio do governo.', golpe: 'O partido decidiu que parte da operação era dele' },
  militar: { nome: 'junta militar', custo: 0.8, rende: 1.15, risco: 0.045, jeito: 'Rende muito, até o dia em que o quartel quer a chave.', golpe: 'A junta estatizou parte da operação' },
  teocracia: { nome: 'Estado religioso', custo: 1, rende: 0.95, risco: 0.02, jeito: 'Quem respeita o costume trabalha em paz.', golpe: 'O conselho religioso mandou fechar parte da operação' },
  autoritario: { nome: 'governo com pouca eleição livre', custo: 0.9, rende: 1.02, risco: 0.026, jeito: 'Quem decide é pouca gente, e a regra muda sem aviso.', golpe: 'O governo mudou a regra e ficou com parte da operação' },
  federacao: { nome: 'federação', custo: 1.05, rende: 1, risco: 0.01, jeito: 'Cada estado quer a sua inauguração.', golpe: 'Os estados brigaram pela receita e levaram parte dela' },
};
export const IDEOLOGIA: Record<Ideologia, { nome: string; custo: number; rende: number }> = {
  liberal: { nome: 'liberal', custo: 0.95, rende: 1.06 },
  conservadora: { nome: 'conservadora', custo: 1, rende: 1 },
  social: { nome: 'social', custo: 0.94, rende: 0.94 },
  trabalhista: { nome: 'trabalhista', custo: 1.05, rende: 0.96 },
  verde: { nome: 'verde', custo: 1.08, rende: 1.02 },
  nacionalista: { nome: 'nacionalista', custo: 1.22, rende: 0.95 },
  tecnocrata: { nome: 'tecnocrata', custo: 0.97, rende: 1.04 },
  comunitaria: { nome: 'comunitária', custo: 0.92, rende: 0.93 },
};
export const FE: Record<DefNacao['fe'], string> = {
  crista: 'maioria cristã',
  muculmana: 'maioria muçulmana',
  judaica: 'maioria judaica',
  hindu: 'maioria hindu',
  budista: 'maioria budista',
  tradicional: 'religiões tradicionais',
  varias: 'nenhuma religião com maioria folgada',
  nenhuma: 'maioria sem religião',
};
/** O serviço que cobre cada falta e a ciência que o deixa mais barato. */
export const SERVICO: Record<Carencia, { falta: string; leva: string; area: 'alimento' | 'energia' | 'saude' | 'mente' | 'computacao' | 'cidades' | 'sociedade' }> = {
  agua: { falta: 'água limpa', leva: 'água tratada', area: 'alimento' },
  energia: { falta: 'luz que não caia', leva: 'energia', area: 'energia' },
  saude: { falta: 'médico por perto', leva: 'postos de saúde', area: 'saude' },
  escola: { falta: 'escola', leva: 'escolas', area: 'mente' },
  rede: { falta: 'comunicação', leva: 'comunicação', area: 'computacao' },
  transporte: { falta: 'transporte', leva: 'transporte', area: 'cidades' },
  comida: { falta: 'comida barata', leva: 'comida', area: 'alimento' },
  credito: { falta: 'crédito justo', leva: 'crédito', area: 'sociedade' },
};
export const POSTURAS = {
  escuta: { nome: 'Ouvir antes', custo: 1.15, risco: 0.4, frase: 'Gente de lá na direção. Custa 15% a mais, e o risco cai para menos da metade.' },
  padrao: { nome: 'Padrão', custo: 1, risco: 1, frase: 'O contrato de sempre, traduzido.' },
  pressa: { nome: 'Pressa', custo: 0.85, risco: 1.8, frase: 'Custa 15% a menos. O governo de lá anota tudo.' },
} as const;
export type Postura = keyof typeof POSTURAS;

export const posturaDe = (e: EstadoVida): Postura => {
  const p = txt(e, 'postura');
  return p === 'escuta' || p === 'pressa' ? p : 'padrao';
};

/** "na Itália", "no Japão", "nos Estados Unidos", "em Portugal". */
export function daNacao(d: Pick<DefNacao, 'nome' | 'artigo'>, forma: 'a' | 'da' | 'na' | 'pela' = 'a'): string {
  if (!d.artigo) return `${{ a: '', da: 'de ', na: 'em ', pela: 'por ' }[forma]}${d.nome}`;
  return `${{ a: '', da: 'd', na: 'n', pela: 'pel' }[forma]}${d.artigo} ${d.nome}`;
}
/** Onde a renda é baixa, falta o serviço; onde é alta, ele existe e dá para ser melhor (mil reais por pessoa ao ano). */
const RENDA_DE_PAIS_RICO = 80;
export const paisRico = (d: DefNacao): boolean => d.renda >= RENDA_DE_PAIS_RICO;
export const oQueFalta = (d: DefNacao, s: Carencia): string => (paisRico(d) ? `Há espaço para ${SERVICO[s].leva}` : `Falta ${SERVICO[s].falta}`);

export const nacao = (c: Conteudo, id: string): DefNacao | undefined => c.frentes.nacoes.find((x) => x.id === id);
export const passoEm = (e: EstadoVida, id: string): number => num(e, `nac_${id}`);
export function regimeDe(e: EstadoVida, d: DefNacao): RegimeDeNacao {
  const novo = txt(e, `reg_${d.id}`);
  return novo in REGIME ? (novo as RegimeDeNacao) : d.regime;
}
/** A família de quem joga, igual em todas as gerações: o mundo lá fora não muda de história quando a vida passa ao herdeiro. */
function raizDaFamilia(e: EstadoVida): number {
  const nome = e.dinastia?.antepassados[0]?.nome ?? `${e.entidades['eu']!.nome} ${e.sobrenome}`;
  let h = e.dinastia?.antepassados[0]?.anoNascimento ?? e.anoNascimento;
  for (let i = 0; i < nome.length; i++) h = Math.imul(h ^ nome.charCodeAt(i), 0x01000193);
  return h >>> 0;
}
/** Um número de 0 a 1 do país num ano, para um assunto: sempre o mesmo, sem gastar o sorteio da vida. */
export function sorteDaNacao(e: EstadoVida, d: DefNacao, ano: number, assunto: number): number {
  const iso = d.iso.charCodeAt(0) * 65536 + d.iso.charCodeAt(1) * 256 + d.iso.charCodeAt(2);
  return aleatorio(criarRng(misturar(raizDaFamilia(e), iso, ano, assunto)));
}
/** De quantos em quantos anos se vota; onde não há eleição de verdade, quem manda continua. */
const MANDATO: Partial<Record<RegimeDeNacao, number>> = { democracia: 4, federacao: 4, parlamento: 5 };
/** O mandato do ano e quando se vota de novo. O governo de 2026 é o de verdade, na leitura de docs/paises.md. */
export function mandatoDe(e: EstadoVida, d: DefNacao, ano = e.ano): { numero: number; proxima: number | null } {
  const anos = MANDATO[regimeDe(e, d)];
  if (!anos) return { numero: 0, proxima: null };
  const numero = Math.floor((ano - 2026) / anos);
  return { numero, proxima: 2026 + (numero + 1) * anos };
}
/** De cada dez eleições, em seis quem está no poder fica. */
const REELEICAO = 0.6;
/** A linha de quem governa e o ano em que ela chegou: a de 2026 e, a cada eleição que troca o poder, outra (a de sempre do país, em metade das trocas). */
export function governoDe(e: EstadoVida, d: DefNacao, ano = e.ano): { linha: Ideologia; desde: number } {
  const anos = MANDATO[regimeDe(e, d)];
  const { numero } = mandatoDe(e, d, ano);
  // Volta às eleições anteriores até achar a que trocou o poder.
  for (let n = numero; anos && n !== 0; n -= Math.sign(n)) {
    if (sorteDaNacao(e, d, n, 3) < REELEICAO) continue;
    const s = sorteDaNacao(e, d, n, 4);
    const outras = (Object.keys(IDEOLOGIA) as Ideologia[]).filter((x) => x !== d.ideologia);
    return { linha: s < 0.5 ? d.ideologia : outras[Math.min(outras.length - 1, Math.floor((s - 0.5) * 2 * outras.length))]!, desde: 2026 + n * anos };
  }
  return { linha: d.ideologia, desde: 2026 };
}
export const ideologiaDe = (e: EstadoVida, d: DefNacao, ano = e.ano): Ideologia => governoDe(e, d, ano).linha;
export const pibDaNacao = (e: EstadoVida, d: DefNacao): number => d.populacao * d.renda * 1e9 * escala(e);
/** O serviço que o passo `n` (1 a 6) leva: dois passos para cada falta. */
export const servicoDoPasso = (d: DefNacao, n: number): Carencia => d.carencias[Math.min(2, Math.floor((n - 1) / 2))]!;
/** Quem recebe ao menos um serviço: o primeiro passo chega a metade do país, o segundo ao resto; os outros levam mais a quem já tem. */
export const genteAtendida = (e: EstadoVida, d: DefNacao): number => (d.populacao * Math.min(2, passoEm(e, d.id))) / 2;

// ---------------------------------------------------------------- quem comanda cada região

/** O traço de quem comanda a região: quanto faz render e quanto risco traz. */
const COMANDO: Record<string, [rende: number, risco: number]> = {
  trabalhador: [1.08, 0.9],
  ambicioso: [1.12, 1.3],
  generoso: [0.97, 0.6],
  gastador: [0.88, 1.1],
  devoto: [1, 0.85],
  brigao: [0.95, 1.4],
  mao_fechada: [1.06, 1.1],
  carinhoso: [1, 0.75],
  rigido: [1.04, 0.9],
  piadista: [1, 0.85],
  fragil: [0.95, 1],
  ausente: [0.85, 1.2],
};
export function chefeDa(e: EstadoVida, regiao: string): Entidade | undefined {
  const x = e.entidades[txt(e, `chefe_${regiao}`)];
  return x && x.tipo === 'pessoa' && x.vivo !== false && x.nome === txt(e, `nome_${regiao}`) ? x : undefined;
}
/** Quem pode comandar: gente adulta, viva e que ainda fala com quem joga. */
export function podemComandar(e: EstadoVida): Entidade[] {
  return Object.values(e.entidades).filter(
    (x) => /^(filho|irmao|amigo|amor|mae|pai)\d*$/.test(x.id) && x.vivo !== false && !x.q['ausente'] && e.ano - (x.nascimento ?? e.ano) >= 21 && e.ano - (x.nascimento ?? 0) < 78,
  );
}

// ---------------------------------------------------------------- a conta de cada país

export interface ContaDaNacao {
  passo: number;
  custo: number;
  /** O que o próximo passo rende por ano. */
  rende: number;
  risco: number;
  servico: Carencia;
  mae: string;
}

const presentes = (e: EstadoVida, c: Conteudo): DefNacao[] => c.frentes.nacoes.filter((d) => passoEm(e, d.id) > 0);

function fatorDeRenda(e: EstadoVida, d: DefNacao): number {
  const chefe = chefeDa(e, d.regiao);
  return RENDE * REGIME[regimeDe(e, d)].rende * IDEOLOGIA[ideologiaDe(e, d)].rende * (COMANDO[chefe?.t['traco'] ?? '']?.[0] ?? 1);
}
/** O bloco de que o país é membro, nesta vida (ou nada: a maioria dos países não está em nenhum dos quatro). */
export const blocoDa = (e: EstadoVida, d: DefNacao): Entidade | undefined => (d.bloco ? e.entidades[d.bloco] : undefined);
/** A relação que conta lá: a do bloco do país; fora dos blocos, a imagem do Brasil no mundo (a média dos quatro). */
function relacaoCom(e: EstadoVida, d: DefNacao): number {
  const daqui = blocoDa(e, d)?.n['relacao'];
  if (daqui !== undefined) return daqui;
  return PARCEIROS.reduce((s, p) => s + (e.entidades[p]?.n['relacao'] ?? 50), 0) / PARCEIROS.length;
}
export function riscoDa(e: EstadoVida, d: DefNacao): number {
  const relacao = relacaoCom(e, d);
  return Math.min(0.2, REGIME[regimeDe(e, d)].risco * POSTURAS[posturaDe(e)].risco * (COMANDO[chefeDa(e, d.regiao)?.t['traco'] ?? '']?.[1] ?? 1) * (relacao < 35 ? 1.6 : 1));
}
const posto = (e: EstadoVida, d: DefNacao, passo: number): number => pibDaNacao(e, d) * PRECO.slice(0, passo).reduce((s, x) => s + x, 0);
/** O preço de um passo pelo que o país é (o governo, a ideologia, a ciência que barateia o serviço), sem o jeito de chegar nem o caminho. */
const fatorDoPreco = (e: EstadoVida, d: DefNacao, n: number): number => REGIME[regimeDe(e, d)].custo * IDEOLOGIA[ideologiaDe(e, d)].custo * (1 - 0.3 * avancoDa(e, SERVICO[servicoDoPasso(d, n)].area));
/** O que a operação de um país custaria hoje, com contrato padrão. */
const reposicaoDa = (e: EstadoVida, d: DefNacao): number => PRECO.slice(0, passoEm(e, d.id)).reduce((s, p, i) => s + pibDaNacao(e, d) * p * fatorDoPreco(e, d, i + 1), 0);
export const rendimentoDa = (e: EstadoVida, d: DefNacao): number => (blocoDa(e, d)?.q['sancao'] ? 0 : posto(e, d, passoEm(e, d.id)) * fatorDeRenda(e, d));

export function contaDa(e: EstadoVida, c: Conteudo, d: DefNacao, la = presentes(e, c)): ContaDaNacao {
  const passo = passoEm(e, d.id);
  const n = Math.min(PASSOS, passo + 1);
  const servico = servicoDoPasso(d, n);
  const vizinhas = la.filter((x) => x.regiao === d.regiao && x.id !== d.id).sort((a, b) => passoEm(e, b.id) - passoEm(e, a.id));
  const base = pibDaNacao(e, d) * PRECO[n - 1]!;
  // Longe de tudo custa mais; ao lado de uma operação completa, menos.
  const caminho = passo > 0 ? 1 : vizinhas.length === 0 ? 1.25 : passoEm(e, vizinhas[0]!.id) >= PASSOS ? 0.9 : 1;
  const custo = Math.max(20_000, base * fatorDoPreco(e, d, n) * POSTURAS[posturaDe(e)].custo * caminho);
  return { passo, custo: Math.round(custo), rende: base * fatorDeRenda(e, d), risco: riscoDa(e, d), servico, mae: vizinhas[0]?.id ?? '' };
}

/** O retorno por ano já descontado o risco: a régua dos conselhos. */
const nota = (x: ContaDaNacao): number => (x.rende / x.custo) * (1 - Math.min(0.9, x.risco * 6));

export function motivoNacao(e: EstadoVida, c: Conteudo, id: string): string | null {
  const d = nacao(c, id);
  if (!d) return 'país desconhecido';
  if (passoEm(e, id) >= PASSOS) return 'a operação lá já está completa';
  if (blocoDa(e, d)?.q['sancao']) return `há sanção ${blocoDa(e, d)!.genero === 'f' ? 'da' : 'do'} ${blocoDa(e, d)!.nome}, o bloco do país`;
  return faltaCaixa(e, contaDa(e, c, d).custo, reais);
}

/** Passar a rede inteira para um jeito mais cuidadoso custa a diferença: gente de lá na direção de quem já abriu com pressa. */
export function custoDaPostura(e: EstadoVida, c: Conteudo, nova: Postura): number {
  const mais = POSTURAS[nova].custo - POSTURAS[posturaDe(e)].custo;
  return mais > 0 ? Math.round(mais * presentes(e, c).reduce((s, d) => s + reposicaoDa(e, d), 0)) : 0;
}

/** Um passo a mais num país: paga, sobe o passo, lembra quem abriu e aproxima o bloco dele. */
export function avancarNa(e: EstadoVida, c: Conteudo, reg: Mudanca[], d: DefNacao, x: Entidade): ContaDaNacao {
  const conta = contaDa(e, c, d);
  pagar(e, reg, x, conta.custo, 'exterior', 'nacao');
  porNum(e, reg, `nac_${d.id}`, conta.passo + 1);
  if (conta.passo === 0 && conta.mae) porTxt(e, reg, `mae_${d.id}`, conta.mae);
  if (d.bloco && e.entidades[d.bloco]) somar(e, reg, d.bloco, 'relacao', 0.4, 'frente');
  return conta;
}

/** Gente em milhões, por extenso: "1,4 bilhão de pessoas", "340 mil pessoas", "882 pessoas". */
export function pessoas(v: number): string {
  const curto = (x: number): string => x.toFixed(x < 10 ? 1 : 0).replace('.', ',').replace(',0', '');
  if (v <= 0) return '0 pessoas';
  if (v >= 999.5) return `${curto(v / 1000)} ${plural(curto(v / 1000), 'bilhão', 'bilhões')} de pessoas`;
  if (v >= 0.9995) return `${curto(v)} ${plural(curto(v), 'milhão', 'milhões')} de pessoas`;
  if (v >= 0.001) return `${Math.round(v * 1000)} mil pessoas`;
  const n = Math.max(1, Math.round(v * 1e6));
  return `${n} ${n === 1 ? 'pessoa' : 'pessoas'}`;
}

export function fazerNacao(e: EstadoVida, c: Conteudo, reg: Mudanca[], id: string): { texto: string; resumo: string } {
  const d = nacao(c, id)!;
  const x = operadora(e)!;
  const conta = avancarNa(e, c, reg, d, x);
  atualizarDona(e, c, reg, x);
  const leva = SERVICO[conta.servico].leva;
  const onde = daNacao(d, 'na');
  const completo = (conta.passo + 1) % 2 === 0;
  return {
    texto:
      conta.passo === 0
        ? `${x.nome} entrou ${onde} com ${leva}. Custou ${reais(conta.custo)} e deve render ${reais(conta.rende)} por ano. ${REGIME[regimeDe(e, d)].jeito}`
        : `${x.nome} ${completo ? `levou ${leva} ao resto do país` : `passou a oferecer ${leva}`} ${onde}, por ${reais(conta.custo)}. São ${pessoas(genteAtendida(e, d))} atendidas${paisRico(d) ? '' : ' onde o Estado não chegava'}.`,
    resumo: conta.passo === 0 ? `levou ${leva} para ${daNacao(d)}` : `ampliou a operação ${onde}`,
  };
}

/**
 * Vender a operação de um país: volta uma parte do que ela custaria hoje, e o povo de lá sente a saída. Os 70% ficam abaixo
 * do maior desconto da compra (a pressa e a vizinha completa: 0,85 × 0,9), então comprar e vender na hora nunca dá lucro.
 */
export const vendaDa = (e: EstadoVida, d: DefNacao): number => Math.round(reposicaoDa(e, d) * 0.7);
/** Quem foi aberta por uma operação que fechou responde à sede: reabrir a primeira não refaz o laço. */
function soltarFilhas(e: EstadoVida, reg: Mudanca[], id: string): void {
  for (const [k, v] of Object.entries(paisDe(e).t)) if (v === id && k.startsWith('ft_mae_')) porTxt(e, reg, k.slice(3), '');
}
export function sairDa(e: EstadoVida, c: Conteudo, reg: Mudanca[], id: string): { texto: string; resumo: string } {
  const d = nacao(c, id)!;
  const valor = vendaDa(e, d);
  const x = operadora(e)!;
  receber(e, reg, x, valor, 'exterior', 'nacao');
  porNum(e, reg, `nac_${id}`, 0);
  if (txt(e, `mae_${id}`)) porTxt(e, reg, `mae_${id}`, '');
  soltarFilhas(e, reg, id);
  if (d.bloco && e.entidades[d.bloco]) somar(e, reg, d.bloco, 'relacao', -2, 'frente');
  atualizarDona(e, c, reg, x);
  return { texto: `Você vendeu a operação ${daNacao(d, 'na')} por ${reais(valor)}. Quem dependia dela espera que o comprador também apareça nos dias ruins.`, resumo: `vendeu a operação ${daNacao(d, 'na')}` };
}

// ---------------------------------------------------------------- o ano: quem decide sozinho, o que rende e o que se perde

export const ALCADAS = ['local', 'regional', 'global'] as const;
export type Alcada = (typeof ALCADAS)[number];
export const TETOS = [0.05, 0.15, 0.3, 0.5] as const;
export const tetoDaExpansao = (e: EstadoVida): number => num(e, 'teto') || 0.15;
/** A parte do dinheiro do ano que cada nível decide. */
const PARTE: Record<Alcada, number> = { local: 0.4, regional: 0.35, global: 0.25 };

export interface Retrato {
  paises: number;
  gente: number;
  rende: number;
  regioes: { id: string; nome: string; paises: number; total: number; rende: number }[];
  /** Operações abertas por outra operação, e não direto pela sede. */
  netas: number;
}
export function retratoDoMundo(e: EstadoVida, c: Conteudo): Retrato {
  const la = presentes(e, c);
  return {
    paises: la.length,
    gente: la.reduce((s, d) => s + genteAtendida(e, d), 0),
    rende: la.reduce((s, d) => s + rendimentoDa(e, d), 0),
    netas: la.filter((d) => passoEm(e, txt(e, `mae_${d.id}`)) > 0).length,
    regioes: c.frentes.regioes.map((r) => {
      const daqui = la.filter((d) => d.regiao === r.id);
      return { ...r, paises: daqui.length, total: c.frentes.nacoes.filter((d) => d.regiao === r.id).length, rende: daqui.reduce((s, d) => s + rendimentoDa(e, d), 0) };
    }),
  };
}

const MARCOS_DE_GENTE = [1, 10, 100, 1000, 3000] as const;

/** Os conselhos usam a parte deles do caixa: a gerência amplia onde está, o regional entra no vizinho, o global abre região. */
function conselhosExpandem(e: EstadoVida, c: Conteudo): void {
  const ativas = ALCADAS.filter((a) => num(e, `alc_${a}`) > 0);
  const x = operadora(e);
  if (ativas.length === 0 || !x || e.idade < 18) return;
  const medo = paisDe(e).q['crise'] ? 0.33 : 1;
  const total = Math.min(cabeConstruir(e), livreDe(e, x) * tetoDaExpansao(e) * medo);
  const soma = ativas.reduce((s, a) => s + PARTE[a], 0);
  const reg: Mudanca[] = [];
  const feitos: { d: DefNacao; quem: Alcada; conta: ContaDaNacao }[] = [];
  let sobra = 0;
  for (const quem of ativas) {
    let verba = (total * PARTE[quem]) / soma + sobra;
    const la = presentes(e, c);
    const regioes = new Set(la.map((d) => d.regiao));
    const usadas = new Set<string>();
    const mesa = c.frentes.nacoes
      .filter((d) => {
        const p = passoEm(e, d.id);
        if (p >= PASSOS || blocoDa(e, d)?.q['sancao']) return false;
        if (quem === 'local') return p > 0;
        if (quem === 'regional') return p === 0 && regioes.has(d.regiao);
        return regioes.size < c.frentes.regioes.length ? !regioes.has(d.regiao) : p === 0;
      })
      .map((d) => ({ d, conta: contaDa(e, c, d, la) }))
      .filter((y) => y.conta.custo <= verba)
      .sort((a, b) => nota(b.conta) * Math.log10(b.conta.custo) - nota(a.conta) * Math.log10(a.conta.custo));
    // O regional decide um país por região; a gerência, até seis ampliações; o global, uma região por ano.
    const maximo = quem === 'local' ? 6 : quem === 'regional' ? 9 : 1;
    let vezes = 0;
    for (const y of mesa) {
      if (vezes >= maximo) break;
      if (y.conta.custo > verba || (quem === 'regional' && usadas.has(y.d.regiao))) continue;
      usadas.add(y.d.regiao);
      feitos.push({ d: y.d, quem, conta: avancarNa(e, c, reg, y.d, x) });
      verba -= y.conta.custo;
      vezes++;
    }
    sobra = verba;
  }
  if (feitos.length === 0) return;
  atualizarDona(e, c, reg, x);
  const frase = ({ d, quem, conta }: (typeof feitos)[number]): string => {
    const leva = SERVICO[conta.servico].leva;
    const chefe = chefeDa(e, d.regiao);
    const regiao = c.frentes.regioes.find((r) => r.id === d.regiao)!.nome;
    if (quem === 'local') return `A gerência ${daNacao(d, 'da')} ampliou o serviço de ${leva}.`;
    if (quem === 'regional') return `${chefe ? `${chefe.nome}, no comando da região ${regiao},` : `O conselho regional (${regiao})`} entrou ${daNacao(d, 'na')} com ${leva}.`;
    return `O conselho global abriu a região ${regiao}, começando ${daNacao(d, 'pela')}.`;
  };
  // O maior de cada nível conta a história; o resto fica no número.
  const destaque = ativas.flatMap((a) => feitos.filter((f) => f.quem === a).sort((p, q) => q.conta.custo - p.conta.custo).slice(0, 1));
  const gasto = feitos.reduce((s, f) => s + f.conta.custo, 0);
  const resto = feitos.length - destaque.length;
  contar(
    e,
    'conselhos',
    `${destaque.map(frase).join(' ')}${resto > 0 ? ` E mais ${resto === 1 ? 'uma decisão' : `${resto} decisões`} como essas.` : ''} Tudo por ${reais(gasto)}, dentro do que você autorizou.`,
    feitos.length === 1 ? 'os conselhos levaram a empresa a mais um lugar' : `os conselhos tomaram ${feitos.length} decisões pelo mundo`,
    reg,
    decisao(e, 'frente:alcada'),
    // Vira notícia quando o mapa muda (uma região nova) ou de cinco em cinco anos; no resto, a aba Mundo mostra.
    !(feitos.some((f) => f.quem === 'global') || e.ano % 5 === 0 || decisao(e, 'frente:conselhos').length === 0),
  );
}

/** O mundo muda sem pedir licença: um país por ano troca de governo, e os outros reagem ou não. */
function umPaisMuda(e: EstadoVida, c: Conteudo): void {
  if (aleatorio(e.rng) > 0.6) return;
  const d = c.frentes.nacoes[Math.floor(aleatorio(e.rng) * c.frentes.nacoes.length)]!;
  const antes = regimeDe(e, d);
  const lista = (['democracia', 'parlamento', 'federacao', 'autoritario', 'militar'] as RegimeDeNacao[]).filter((x) => x !== antes);
  // A maior parte das mudanças termina em voto; o resto, em eleição de fachada ou em farda.
  const novo = aleatorio(e.rng) < 0.55 && antes !== 'democracia' ? 'democracia' : lista[Math.floor(aleatorio(e.rng) * lista.length)]!;
  // O Vaticano não tem eleitor nem quartel.
  if (d.iso === 'VAT') return;
  const la = passoEm(e, d.id) > 0;
  const reg: Mudanca[] = [];
  porTxt(e, reg, `reg_${d.id}`, novo);
  const texto = `${daNacao(d).replace(/^./, (x) => x.toUpperCase())} ${d.artigo.endsWith('s') ? 'mudaram' : 'mudou'} de governo. Era ${REGIME[antes].nome}, agora é ${REGIME[novo].nome}.${la ? ` A sua operação lá continua, com outra regra. ${REGIME[novo].jeito}` : ''}`;
  contar(e, 'regime', texto, `${daNacao(d)} ${d.artigo.endsWith('s') ? 'mudaram' : 'mudou'} de governo`, reg, [], !la);
}

export function anoDasNacoes(e: EstadoVida, c: Conteudo): void {
  const algo = c.frentes.nacoes.some((d) => passoEm(e, d.id) > 0);
  if (!algo && !ALCADAS.some((a) => num(e, `alc_${a}`) > 0)) return;
  const sorteio = raiz(e.rng);
  comRamo(e, 'regime', () => umPaisMuda(e, c), sorteio);
  // A rede paga à empresa que a montou (dona.ts).
  const x = operadora(e);
  if (!x) return;
  const reg: Mudanca[] = [];
  let rendeu = 0;
  const perdas: { d: DefNacao; volta: number }[] = [];
  const comando = new Map<string, number>();
  for (const d of presentes(e, c)) {
    const v = rendimentoDa(e, d);
    rendeu += v;
    comando.set(d.regiao, (comando.get(d.regiao) ?? 0) + v);
    // A sorte de um país não depende de quantos outros a empresa tem.
    if (comRamo(e, d.id, () => aleatorio(e.rng), sorteio) < riscoDa(e, d)) {
      // Onde há juiz, a perda é indenizada em parte.
      const antes = posto(e, d, passoEm(e, d.id));
      porNum(e, reg, `nac_${d.id}`, passoEm(e, d.id) - 1);
      if (passoEm(e, d.id) === 0) soltarFilhas(e, reg, d.id);
      const r = regimeDe(e, d);
      perdas.push({ d, volta: (antes - posto(e, d, passoEm(e, d.id))) * (r === 'militar' || r === 'partido' ? 0.1 : 0.5) });
    }
  }
  receber(e, reg, x, rendeu, 'exterior', 'nacao');
  for (const r of c.frentes.regioes) {
    const chefe = chefeDa(e, r.id);
    if (chefe) {
      const pago = Math.min((comando.get(r.id) ?? 0) * 0.01, 1_500_000 * indiceDeSalarios(e));
      if (pago >= 1) {
        pagar(e, reg, x, pago, chefe.id, 'salario');
        somar(e, reg, chefe.id, 'dinheiro', Math.round(pago), 'salario', x.id);
      }
    } else if (txt(e, `chefe_${r.id}`)) porTxt(e, reg, `chefe_${r.id}`, '');
  }
  const pior = perdas.sort((a, b) => pibDaNacao(e, b.d) - pibDaNacao(e, a.d))[0];
  for (const p of perdas) receber(e, reg, x, p.volta, 'exterior', 'indenizacao');
  atualizarDona(e, c, reg, x);
  const atendidas = c.frentes.nacoes.reduce((s, d) => s + genteAtendida(e, d), 0);
  const marco = MARCOS_DE_GENTE.filter((m) => atendidas >= m).at(-1) ?? 0;
  const novoMarco = marco > num(e, 'marco_gente');
  if (novoMarco) porNum(e, reg, 'marco_gente', marco);
  const causas = pior ? decisao(e, 'frente:postura', 'frente:nacao') : decisao(e, 'frente:nacao', 'frente:alcada');
  const texto = pior
    ? `${REGIME[regimeDe(e, pior.d)].golpe} ${daNacao(pior.d, 'na')}. Voltaram ${reais(pior.volta)} de indenização${perdas.length > 1 ? `, e outros ${perdas.length - 1} ${perdas.length === 2 ? 'país fez' : 'países fizeram'} parecido` : ''}. Até aí, a rede tinha rendido ${reais(rendeu)} no ano.`
    : novoMarco
      ? `As suas empresas já atendem ${pessoas(marco)} fora do Brasil. No mapa, é um ponto; na casa de cada uma, é água, luz, escola ou remédio.`
      : `A rede lá fora rendeu ${reais(rendeu)} no ano.`;
  contar(e, pior ? 'perda' : novoMarco ? 'marco' : 'rede', texto.replace(/outros 1 país/, 'outro país'), pior ? `perdeu parte da operação ${daNacao(pior.d, 'na')}` : novoMarco ? `levou serviço a ${pessoas(marco)} pelo mundo` : `recebeu ${reais(rendeu)} da rede lá fora`, reg, causas, !pior && !novoMarco);
  conselhosExpandem(e, c);
}

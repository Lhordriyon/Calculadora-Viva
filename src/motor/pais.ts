/**
 * O país vivo. Todo ano andam as estatísticas do país (crescimento,
 * desemprego, inflação, juros, dívida, pobreza, violência, saúde e educação
 * públicas, tecnologia, defesa, aprovação do governo), puxadas pelas políticas
 * de quem governa (mundo.json › politicas), pelos decretos (pais.impulso),
 * pelas contas, pela guerra (guerra.ts) e pela sorte (a crise lá fora, a alta
 * das commodities). A fase do ciclo é o nome do crescimento, uma qualidade do
 * país com a entrada que a anunciou como causa; o que ela muda na vida
 * (demissão, salário, empresa) sai das estatísticas, e o resto do país chega
 * pelo bolso (imposto, auxílio, juros), pelo corpo (a saúde pública, a
 * violência) e pela escola. Governos fictícios
 * se alternam em eleições de quatro em quatro anos (mundo.json › governos), e
 * o voto de quem joga pesa; no poder (presidente, monarca, chefe do Regime),
 * quem joga escolhe as políticas pela folha País. Cada mudança fica no livro
 * com a causa: o voto, a eleição, a reforma, o decreto, o choque de fora.
 */
import { inedito } from './inedito.ts';
import { pesoNoPreco } from './camadas.ts';
import { desgasteDoPoder, oVotoDela } from './poder.ts';
import { deLonge, moraFora } from './fora.ts';
import { POLITICAS, type Fase, type Politica } from './constantes.ts';
import { MOEDA } from './regras.ts';
import { entradaQueDefiniu, classeDoPatrimonio, indicadoresDoPais, inimigoDe, patrimonioTotal } from './campos.ts';
import type { Conteudo } from './conteudo.ts';
import { contexto } from './contexto.ts';
import type { DefFase, DefGoverno, EfeitoDePolitica } from './esquema.ts';
import { efeitoNoPais } from './frentes.ts';
import { definirNumero, definirTexto, ganhar, lancar, novaEntrada, perder, somar } from './livro.ts';
import type { Exterior } from './diplomacia.ts';
import {
  CALOTE,
  CHOQUE_DA_CRISE,
  AQUECIDA_ACIMA_DO_POTENCIAL,
  CRESCIMENTO_POTENCIAL,
  LONGO_PRAZO,
  DEFESA,
  DEMOGRAFIA,
  DESEMPREGO_NATURAL,
  DESVIO_DO_CRESCIMENTO,
  DIVIDA_DE_EQUILIBRIO,
  FOLGA_DAS_FASES,
  FUGA_DE_CAPITAIS,
  IMPULSO_ELEITORAL,
  INFLACAO_DA_CRISE,
  INFLUENCIA_POR_VOTO,
  JURO_REAL_NEUTRO,
  JUROS_DIVIDA,
  JUROS_MEDIOS,
  CANSACO_DO_GOVERNO,
  LIMITES_DA_RECONDUCAO,
  LIMITES_DAS_FASES,
  MEMORIA_DO_IMPULSO,
  META_DE_INFLACAO,
  PERFIL_DA_VIOLENCIA,
  PAIS_EM_2026,
  PERSISTENCIA_DO_CRESCIMENTO,
  PESO_DA_ESCOLA_PUBLICA,
  PESQUISA,
  PESO_DA_SAUDE_PUBLICA,
  PESO_DO_VOTO,
  REACAO_FISCAL,
  REPASSE_DO_CAMBIO,
  VANTAGEM_DE_QUEM_GOVERNA,
  VIOLENCIA_DOS_RICOS,
  VIOLENCIA_POR_GENERO,
} from './regras.ts';
import { aleatorio, normal, sortear, sortearIndice } from './rng.ts';
import { chanceDeCalote, darCalote, premioDoCalote } from './tesouro.ts';
import { custoDaCoroa } from './coroa.ts';
import { comecoDaGuerra } from './guerra.ts';
import { sucessaoPendente } from './sucessao.ts';
import { capitalizar, renderizar } from './texto.ts';
import type { EstadoVida, Mudanca } from './tipos.ts';

/** As estatísticas do país, na ordem da folha País. */
export const ESTATISTICAS = ['crescimento', 'desemprego', 'inflacao', 'juros', 'divida', 'pobreza', 'violencia', 'saude', 'educacao', 'tecnologia', 'defesa', 'aprovacao'] as const;
export type Estatistica = (typeof ESTATISTICAS)[number];

export { fronteiraEm, indiceDeSalarios } from './campos.ts';
import { fronteiraEm, genteEm } from './campos.ts';
const limitar = (v: number, min: number, max: number): number => (v < min ? min : v > max ? max : v);
/** As estatísticas andam de décimo em décimo (o livro e a folha ficam legíveis). */
const arred = (v: number): number => Math.round(v * 10) / 10 || 0;

// ---------------------------------------------------------------- a fase do ciclo

/** A fase atual: a qualidade de fase que o país tem, ou normal. */
export function faseDe(e: EstadoVida): Fase {
  const q = e.entidades['pais']?.q ?? {};
  if (q['crise']) return 'crise';
  if (q['recessao']) return 'recessao';
  if (q['expansao']) return 'expansao';
  return 'normal';
}

export function defFase(c: Conteudo, fase: Fase): DefFase {
  return c.mundo.fases.find((f) => f.id === fase) ?? c.mundo.fases[0]!;
}

/** O nome do crescimento: expansão, normal, recessão ou crise. Sair da fase em que se está pede uma folga. */
export function faseDoCrescimento(g: number, atual: Fase = 'normal', potencial: number = CRESCIMENTO_POTENCIAL): Fase {
  // Aquecida é crescer acima do potencial (etapa 02); com o potencial de 2%, os 4% de sempre. Encolhendo, nunca.
  // Um país que volta devagar ao próprio tamanho encolhe um pouco todo ano: isso é a tendência dele, e não uma recessão
  // de vinte anos (I-259). Recessão é cair abaixo do que já se esperava; crise, muito abaixo.
  const tendencia = Math.min(0, potencial);
  const expansao = Math.max(0, potencial + AQUECIDA_ACIMA_DO_POTENCIAL) - (atual === 'expansao' ? FOLGA_DAS_FASES.expansao : 0);
  const folga = atual === 'recessao' ? FOLGA_DAS_FASES.recessao : atual === 'crise' ? FOLGA_DAS_FASES.crise : 0;
  if (g >= expansao && g >= 0) return 'expansao';
  if (g >= LIMITES_DAS_FASES.normal + tendencia + folga) return 'normal';
  if (g >= LIMITES_DAS_FASES.recessao + tendencia + (atual === 'crise' ? FOLGA_DAS_FASES.crise : 0)) return 'recessao';
  return 'crise';
}

/** Da pior para a melhor: sair da crise para a recessão é melhorar. */
const ORDEM_DAS_FASES: Record<Fase, number> = { crise: 0, recessao: 1, normal: 2, expansao: 3 };

/** O que o momento do país faz com a vida neste ano. */
export interface Momento {
  id: Fase;
  /** Multiplica a chance de demissão (e divide a de recolocação): 1 com o desemprego natural. */
  desemprego: number;
  /** Variação real dos salários no ano (0,02 = +2%). */
  salario: number;
  /** Somado ao crescimento das empresas no ano, vezes o quanto o setor sente o ciclo. */
  empresa: number;
  /** Rendimento a mais (ou a menos) do dinheiro guardado da família. */
  retorno: number;
  /** Quanto o dólar subiu (ou caiu) no ano, em fração: as empresas que exportam ou importam e o investimento em dólar sentem. */
  cambio?: number;
  /** O potencial com que o ano do país nomeou a fase (anoDoPais). */
  potencial?: number;
}

export function momentoDe(id: Fase, crescimento: number, desemprego: number, tendencia: number = CRESCIMENTO_POTENCIAL): Momento {
  // O ciclo é o crescimento diante da tendência do país (etapa 02): num país que envelheceu e cresce 0,8% ao ano, crescer
  // 0,8% é um ano normal, não uma recessão nos salários e nas empresas.
  const desvio = crescimento - tendencia;
  return {
    id,
    desemprego: Math.pow(Math.max(2, desemprego) / DESEMPREGO_NATURAL, 1.8),
    salario: 0.005 + 0.008 * desvio,
    empresa: 0.025 * desvio,
    retorno: 0.02 * desvio,
  };
}

/** O momento de agora: a fase e o que o crescimento e o desemprego do país fazem com a vida. */
export function momentoDoPais(e: EstadoVida): Momento {
  const n = e.entidades['pais']?.n ?? {};
  return momentoDe(faseDe(e), n['crescimento'] ?? CRESCIMENTO_POTENCIAL, n['desemprego'] ?? DESEMPREGO_NATURAL, tendenciaDe(e));
}

/** Quanto do tempo o país passa em cada fase, no longo prazo (o túnel confere: docs/metricas.md). */
export const FREQUENCIA_DAS_FASES: Record<Fase, number> = { normal: 0.645, expansao: 0.228, recessao: 0.105, crise: 0.022 };

/** O país típico de cada fase: para o save de antes do país vivo e para os testes. */
export const TIPICO: Record<Fase, { crescimento: number; desemprego: number }> = {
  normal: { crescimento: 2, desemprego: 8.4 },
  expansao: { crescimento: 5, desemprego: 6.4 },
  recessao: { crescimento: -1.5, desemprego: 10.8 },
  crise: { crescimento: -4, desemprego: 13.5 },
};

export function momentoTipico(fase: Fase): Momento {
  return momentoDe(fase, TIPICO[fase].crescimento, TIPICO[fase].desemprego);
}

// ---------------------------------------------------------------- políticas e governos

/** O nível (0 baixo, 1 médio, 2 alto) de uma política em vigor. */
export function nivelDe(e: EstadoVida, p: Politica): number {
  const v = e.entidades['pais']?.n[`pol_${p}`];
  return v === undefined ? 1 : limitar(Math.round(v), 0, 2);
}

/**
 * A decisão que deixou uma política num nível, nos últimos `anos`: a reforma que a pôs ali ou a posse do governo que a
 * manteve (a reeleição também é decisão), a mais recente, mesmo desfeita depois (o estoque que ela fez ainda está lá: a
 * tecnologia da ciência, a capacidade da defesa). O livro guarda a variação, e o nível de cada momento sai de andar para
 * trás a partir do de agora. As regras não contam, só quem decidiu; o país em que se nasce não tem decisão (null).
 */
export function decisaoQueDeixou(e: EstadoVida, p: Politica, nivel: number, anos: number): number | null {
  const caminho = `pais.pol_${p}`;
  let depois = e.entidades['pais']?.n[`pol_${p}`] ?? 1;
  for (let k = e.historico.length - 1; k >= 0; k--) {
    const h = e.historico[k]!;
    if (h.ano < e.ano - anos) break;
    if (Math.round(depois) === nivel && h.ref?.startsWith('governo:')) return h.id;
    const ms = h.mudancas ?? [];
    for (let j = ms.length - 1; j >= 0; j--) {
      const m = ms[j]!;
      if (m.c !== caminho || m.d === undefined) continue;
      if (m.r === undefined && Math.round(depois) === nivel && Math.round(depois - m.d) !== nivel) return h.id;
      depois -= m.d;
    }
  }
  return null;
}

/** A soma do que as políticas em vigor fazem com uma conta (receita, pobreza, auxílio…). */
export function efeitoDasPoliticas(e: EstadoVida, c: Conteudo, chave: EfeitoDePolitica): number {
  let soma = 0;
  for (const def of c.mundo.politicas) soma += def.efeitos[chave]?.[nivelDe(e, def.id)] ?? 0;
  return soma;
}

export function defGoverno(c: Conteudo, id: string | undefined): DefGoverno | undefined {
  return c.mundo.governos.find((g) => g.id === id);
}

/** Quem governa: o id de um bloco, 'regime' ou 'voce'. */
export function governoAtual(e: EstadoVida): string {
  return e.entidades['pais']?.t['governo'] || 'centrao';
}

/** "a frente popular", "você". */
export function nomeDoGoverno(e: EstadoVida, c: Conteudo): string {
  const id = governoAtual(e);
  return id === 'voce' ? 'você' : (defGoverno(c, id)?.nome ?? id);
}

/** Quem joga ocupa um cargo que governa o país (presidente, monarca, chefe do Regime) e o mandato não acabou. */
export function jogadorGoverna(e: EstadoVida, c: Conteudo): boolean {
  const eu = e.entidades['eu'];
  const cargo = c.mundo.cargos.find((x) => x.id === eu?.t['cargo']);
  if (!cargo?.governa) return false;
  return cargo.esfera === 'vitalicio' || (eu?.n['mandato'] ?? 0) > 0;
}

/**
 * Por que quem joga não manda no país agora (null se manda): o governo é dele e o cargo que governa também. Quem
 * deixou o cargo no meio do ano (fundou um país, caiu, renunciou) não governa mais, mesmo antes da transição.
 */
export function motivoParaNaoGovernar(e: EstadoVida, c: Conteudo, quem = 'só quem governa o país decide isso'): string | null {
  if (governoAtual(e) !== 'voce') return jogadorGoverna(e, c) ? 'a posse é no ano que vem' : quem;
  if (!jogadorGoverna(e, c)) return 'você não governa mais o país';
  return null;
}

/** Eleição geral nos anos que deixam resto 2 na divisão por 4 (2026, 2030…); a posse é no ano seguinte. */
export const anoDeEleicao = (ano: number): boolean => ano % 4 === 2 && ano >= 1890;
const anoDePosse = (ano: number): boolean => ano % 4 === 3 && ano >= 1891;
/** O governo que manda sem eleição porque o ano é dele (o Império, até 1889). */
const governoDoTempo = (c: Conteudo, ano: number): DefGoverno | undefined => c.mundo.governos.find((g) => g.ate !== undefined && ano <= g.ate);
export function proximaEleicaoGeral(ano: number): number {
  const desde = Math.max(ano, 1890);
  return desde + ((2 - (desde % 4) + 4) % 4);
}

/** Crescimento para onde a economia volta: as políticas, a escola de uma geração, a tecnologia de uma década, a dívida e a violência. */
export function potencialDe(e: EstadoVida, c: Conteudo): number {
  const n = e.entidades['pais']!.n;
  const impulsos = efeitoDasPoliticas(e, c, 'potencial') + efeitoNoPais(e, 'potencial') + 0.015 * ((n['educacao'] ?? 50) + atrasoDaEpoca(e.ano).educacao - 50) + PESQUISA.potencial * ((n['tecnologia'] ?? 50) - 50);
  // Escola, ciência, obra e imposto baixo empurram a mesma porta: depois de um ponto, cada empurrão a mais vale um quinto.
  const estrutura = impulsos <= PORTA_DO_CRESCIMENTO ? impulsos : PORTA_DO_CRESCIMENTO + (impulsos - PORTA_DO_CRESCIMENTO) / 5;
  return (
    tendenciaDe(e) +
    estrutura -
    Math.min(1.5, 0.03 * Math.max(0, (n['divida'] ?? DIVIDA_DE_EQUILIBRIO) - 90)) -
    Math.min(1, 0.02 * Math.max(0, (n['violencia'] ?? 22) - 25))
  );
}
const PORTA_DO_CRESCIMENTO = 0.6;

/** Quanto o governo arrecada a mais do que gasta (pontos do PIB), antes dos juros: positivo paga a dívida. A guerra custa. */
export function primarioDe(e: EstadoVida, c: Conteudo, impulso = e.entidades['pais']?.n['impulso'] ?? 0): number {
  const n = e.entidades['pais']!.n;
  const gov = defGoverno(c, governoAtual(e));
  return (
    efeitoDasPoliticas(e, c, 'receita') -
    efeitoDasPoliticas(e, c, 'gasto') -
    (gov?.gasto ?? 0) -
    (inimigoDe(e) ? DEFESA.ano.gasto : 0) -
    impulso +
    REACAO_FISCAL * ((n['divida'] ?? DIVIDA_DE_EQUILIBRIO) - DIVIDA_DE_EQUILIBRIO)
  );
}

/** Selic: o juro real neutro, mais a inflação, mais o que o Banco Central reage (inflação acima da meta, economia quente, dívida alta). */
function selic(inflacao: number, hiato: number, divida: number): number {
  return limitar(JURO_REAL_NEUTRO + inflacao + 0.5 * (inflacao - META_DE_INFLACAO) + 0.3 * hiato + Math.min(4, 0.03 * Math.max(0, divida - 90)), 2, 45);
}

// ---------------------------------------------------------------- o país em que se nasce

/**
 * O país em que se nasce: um governo sorteado (ou o regime, se a linhagem o
 * trouxe) e as estatísticas perto de onde as políticas dele levam, com a sorte
 * do momento. Sem entrada no livro: é o mundo em que se nasce.
 */
/**
 * De quanto mais longe o país do passado partia (I-296): em 1900, a saúde e a escola públicas mal existiam e a maioria era
 * pobre. Encolhe um tanto por ano e some em 2026. É uma leitura do jogo, na escala das folhas, não um dado do ano.
 */
export function atrasoDaEpoca(ano: number): { saude: number; educacao: number; pobreza: number } {
  const longe = Math.max(0, 2026 - ano) / 126;
  return { saude: 25 * longe, educacao: 35 * longe, pobreza: 40 * longe };
}

export function paisInicial(e: EstadoVida, c: Conteudo): void {
  const pais = e.entidades['pais']!;
  const n = pais.n;
  const r = e.rng;
  const eleitos = c.mundo.governos.filter((g) => g.eleito);
  const sorteado = eleitos[sortearIndice(r, eleitos.map(() => 1))]!;
  const gov = (pais.q['regime'] && defGoverno(c, 'regime')) || governoDoTempo(c, e.ano) || sorteado;
  pais.t['governo'] = gov.id;
  for (const p of POLITICAS) n[`pol_${p}`] = gov.politicas[p];
  const efeito = (k: EfeitoDePolitica): number => efeitoDasPoliticas(e, c, k);
  const pot = CRESCIMENTO_POTENCIAL + efeito('potencial');
  const g = limitar(normal(r, pot, 1.6), -6, 8);
  const u = limitar(DESEMPREGO_NATURAL - 0.8 * (g - pot) + normal(r, 0, 0.8), 4, 18);
  const inflacao = limitar(META_DE_INFLACAO + 0.35 * (g - pot) + normal(r, 0, 1.2), 1, 15);
  const primario = efeito('receita') - efeito('gasto') - (gov.gasto ?? 0);
  const divida = limitar(DIVIDA_DE_EQUILIBRIO - primario / REACAO_FISCAL + normal(r, 0, 8), 20, 160);
  const antes = atrasoDaEpoca(e.ano);
  const pobreza = limitar(25 + antes.pobreza + efeito('pobreza') + 1.2 * (u - DESEMPREGO_NATURAL), 5, Math.min(92, 60 + antes.pobreza));
  Object.assign(n, {
    crescimento: arred(g),
    desemprego: arred(u),
    inflacao: arred(inflacao),
    juros: arred(selic(inflacao, g - pot, divida)),
    divida: arred(divida),
    pobreza: arred(pobreza),
    violencia: arred(limitar(22 + 0.3 * (pobreza - antes.pobreza - 25) + efeito('violencia'), 5, 60)),
    saude: arred(limitar(50 - antes.saude + efeito('saude') + normal(r, 0, 3), 10, 90)),
    // A escola muda devagar: o governo de agora só fez parte do caminho.
    educacao: arred(limitar(50 - antes.educacao + 0.6 * efeito('educacao') + normal(r, 0, 3), 10, 90)),
    aprovacao: arred(limitar(normal(r, 50, 8), 15, 85)),
  });
  n['tecnologia'] = tecnologiaDeQuemNasce(e, c);
  n['defesa'] = defesaDeQuemNasce(e, c);
  const fase = faseDoCrescimento(n['crescimento']!, 'normal', pot);
  if (fase !== 'normal') pais.q[fase] = { v: 1, ano: e.ano, idade: 0, causa: null };
  iniciarNumeros(e);
}

/**
 * A tecnologia do país em que se nasce (e do save de antes dela): a escola de agora e parte do caminho que a ciência do
 * governo de agora leva, como a escola. Sem sorteio: o save antigo não muda de sorte.
 */
function tecnologiaDeQuemNasce(e: EstadoVida, c: Conteudo): number {
  const n = e.entidades['pais']!.n;
  return arred(limitar(50 + 0.6 * efeitoDasPoliticas(e, c, 'tecnologia') + PESQUISA.educacao * ((n['educacao'] ?? 50) + atrasoDaEpoca(e.ano).educacao - 50), 10, 90));
}

/** O save de antes da pesquisa (bloco D): a ciência do governo de agora e a tecnologia que ela e a escola levam. */
function migrarPesquisa(e: EstadoVida, c: Conteudo): void {
  const n = e.entidades['pais']!.n;
  const gov = defGoverno(c, governoAtual(e));
  if (n['pol_pesquisa'] === undefined && gov) n['pol_pesquisa'] = gov.politicas.pesquisa;
  n['tecnologia'] = tecnologiaDeQuemNasce(e, c);
}

/**
 * A capacidade das Forças Armadas no país em que se nasce (e no save de antes dela): parte do caminho que a defesa do
 * governo de agora leva, mais o que a tecnologia arma. Sem sorteio: o save antigo não muda de sorte.
 */
function defesaDeQuemNasce(e: EstadoVida, c: Conteudo): number {
  const n = e.entidades['pais']!.n;
  return arred(limitar(50 + 0.6 * efeitoDasPoliticas(e, c, 'defesa') + DEFESA.tecnologia * ((n['tecnologia'] ?? 50) - 50), 10, 90));
}

/** O save de antes da defesa (bloco E): a defesa do governo de agora e a capacidade que ela e a tecnologia levam. */
function migrarDefesa(e: EstadoVida, c: Conteudo): void {
  const n = e.entidades['pais']!.n;
  const gov = defGoverno(c, governoAtual(e));
  if (n['pol_defesa'] === undefined && gov) n['pol_defesa'] = gov.politicas.defesa;
  n['defesa'] = defesaDeQuemNasce(e, c);
}

/**
 * Quanto a população cresce no ano (% ao ano): a transição demográfica, a saúde pública, a pobreza e o espaço. Com
 * menos gente do que o país já teve, morar e criar filho fica mais barato e as famílias voltam a crescer (0,5 ponto por
 * unidade de log abaixo da população de 2026); com mais gente, o contrário. É o que faz a população parar de encolher
 * num tamanho que depende da saúde e da pobreza, em vez de cair 0,35% ao ano para sempre.
 */
export function taxaDaPopulacao(ano: number, saude = 50, pobreza = 25, populacao: number = PAIS_EM_2026.populacao): number {
  // Antes de 2026, o ritmo é o dos censos, e a gente a mais ou a menos volta para ele.
  const passado = ano < 2026;
  const base = passado ? 100 * (genteEm(ano) / genteEm(ano - 1) - 1) : Math.max(DEMOGRAFIA.piso, DEMOGRAFIA.taxa2026 - DEMOGRAFIA.porAno * (ano - 2026));
  const espaco = DEMOGRAFIA.porEspaco * Math.log((passado ? genteEm(ano) : PAIS_EM_2026.populacao) / Math.max(1, populacao));
  return base + DEMOGRAFIA.porSaude * (saude - 50) + DEMOGRAFIA.porPobreza * (pobreza - 25) + espaco;
}

/** A renda por pessoa para onde um país de políticas médias vai, num mundo que seguiu o caminho comum desde 2026. */
function rendaPotencialComum(ano: number): number {
  return (PAIS_EM_2026.pib / PAIS_EM_2026.populacao) * LONGO_PRAZO.nivel * fronteiraEm(ano);
}

/**
 * O crescimento para onde a economia volta com políticas médias (% ao ano): o avanço da fronteira, a gente a mais (ou
 * a menos) e a distância até a renda potencial. Sem os números do país (o save de antes deles), os 2% de sempre.
 */
export function tendenciaDe(e: EstadoVida): number {
  const n = e.entidades['pais']?.n;
  const potencial = n?.['renda_potencial'];
  if (!n || n['pib'] === undefined || n['populacao'] === undefined || potencial === undefined) return CRESCIMENTO_POTENCIAL;
  const porPessoa = n['pib'] / Math.max(1, n['populacao']);
  const fronteira = 100 * (fronteiraEm(e.ano) / fronteiraEm(e.ano - 1) - 1);
  const convergencia = limitar(LONGO_PRAZO.convergencia * Math.log(potencial / Math.max(1, porPessoa)), -LONGO_PRAZO.tetoDaConvergencia, LONGO_PRAZO.tetoDaConvergencia);
  return fronteira + taxaDaPopulacao(e.ano, n['saude'], n['pobreza'], n['populacao']) + convergencia;
}

/**
 * O dinheiro que sobra (ou falta) move a produção só enquanto há gente e máquina paradas (ou de sobra). Com o país já
 * produzindo o dobro do que pode, mais dinheiro vira só preço; com ele na metade, a falta já não derruba mais nada. Sem
 * isto, o caixa de um grupo enorme levava o PIB a zero ou a cinco vezes o potencial.
 */
const FOLGA_DA_MOEDA = Math.log(2);
function moedaNaProducao(e: EstadoVida): number {
  const n = e.entidades['pais']!.n;
  const moeda = n['moeda'] ?? 0;
  if (!n['pib'] || !n['populacao'] || !n['renda_potencial']) return moeda;
  const acima = Math.log(Math.max(1, n['pib'] / n['populacao']) / n['renda_potencial']) / FOLGA_DA_MOEDA;
  return moeda * limitar(1 - Math.sign(moeda) * acima, 0, 1);
}

/**
 * O PIB e a população de quem nasce (e do save de antes deles): os de 2026, levados ao ano de agora com o crescimento
 * potencial e a transição demográfica. Sem sorteio: o save antigo não muda de sorte.
 */
export function iniciarNumeros(e: EstadoVida): void {
  const n = e.entidades['pais']?.n;
  if (!n) return;
  if (n['pib'] !== undefined) {
    // O save de antes da renda potencial: o país que seguiu o caminho comum ganha a potencial do ano dele; o que
    // cresceu além dela fica onde está (a renda dele vira a potencial, e o PIB para de compor), sem perder um real.
    if (n['renda_potencial'] === undefined) n['renda_potencial'] = Math.round(Math.max(rendaPotencialComum(e.ano), n['pib'] / Math.max(1, n['populacao'] ?? PAIS_EM_2026.populacao)));
    return;
  }
  // O caminho comum desde 2026, com políticas médias: cada pessoa persegue a renda potencial, e a gente segue a demografia.
  let porPessoa: number = PAIS_EM_2026.pib / PAIS_EM_2026.populacao;
  let populacao: number = PAIS_EM_2026.populacao;
  if (e.ano < 2026) {
    porPessoa *= fronteiraEm(e.ano);
    populacao = genteEm(e.ano);
  }
  for (let ano = 2026; ano < e.ano; ano++) {
    const fronteira = 100 * (fronteiraEm(ano + 1) / fronteiraEm(ano) - 1);
    porPessoa *= 1 + (fronteira + LONGO_PRAZO.convergencia * Math.log(rendaPotencialComum(ano + 1) / porPessoa)) / 100;
    populacao *= 1 + taxaDaPopulacao(ano + 1, 50, 25, populacao) / 100;
  }
  n['pib'] = Math.round(porPessoa * populacao);
  n['populacao'] = Math.round(populacao);
  n['renda_potencial'] = Math.round(rendaPotencialComum(e.ano));
}

/** Um país de antes do país vivo (save antigo): as estatísticas típicas da fase que ele tinha, com o centrão no governo. */
export function migrarPais(e: EstadoVida, c: Conteudo): void {
  const pais = e.entidades['pais'];
  if (!pais || pais.n['crescimento'] !== undefined) return;
  const gov = (pais.q['regime'] && defGoverno(c, 'regime')) || defGoverno(c, 'centrao') || c.mundo.governos[0]!;
  pais.t['governo'] = gov.id;
  for (const p of POLITICAS) pais.n[`pol_${p}`] = gov.politicas[p];
  const tipico = TIPICO[faseDe(e)];
  const inflacao = pais.n['inflacao'] ?? META_DE_INFLACAO;
  Object.assign(pais.n, {
    crescimento: tipico.crescimento,
    desemprego: tipico.desemprego,
    inflacao,
    juros: arred(selic(inflacao, tipico.crescimento - CRESCIMENTO_POTENCIAL, 85)),
    divida: 85,
    pobreza: 25,
    violencia: 22,
    saude: 50,
    educacao: 50,
    tecnologia: 50,
    defesa: 50,
    aprovacao: 50,
  });
}

// ---------------------------------------------------------------- quem governa

/** O voto de quem joga na eleição do ano passado (a qualidade voto_<bloco> e a entrada em que votou). */
export function votoDe(e: EstadoVida, c: Conteudo, ano = e.ano - 1): { governo: DefGoverno; entrada: number | null } | null {
  const q = e.entidades['eu']?.q ?? {};
  for (const g of c.mundo.governos) {
    const voto = q[`voto_${g.id}`];
    if (voto && voto.v > 0 && voto.ano === ano) return { governo: g, entrada: voto.causa };
  }
  return null;
}

/** O que o eleitor quer agora: quem promete resolver o que mais aperta (pelas políticas que o bloco adota). */
function desejo(e: EstadoVida, c: Conteudo, g: DefGoverno): number {
  const n = e.entidades['pais']!.n;
  let w = 1;
  if (g.politicas.social === 2) w += 0.15 * Math.max(0, (n['desemprego'] ?? 8.5) - 9) + 0.04 * Math.max(0, (n['pobreza'] ?? 25) - 25);
  const gasto = c.mundo.politicas.reduce((s, p) => s + (p.efeitos.gasto?.[g.politicas[p.id]] ?? 0), 0) + (g.gasto ?? 0);
  if (gasto <= -1) w += 0.2 * Math.max(0, (n['inflacao'] ?? 4.5) - 6) + 0.02 * Math.max(0, (n['divida'] ?? 75) - 90);
  if (g.politicas.trabalho === 2) w += 0.1 * Math.max(0, (n['desemprego'] ?? 8.5) - 8);
  if (g.politicas.ambiente === 2) w += 0.03 * Math.max(0, 50 - (n['saude'] ?? 50));
  if (g.politicas.seguranca === 2) w += 0.08 * Math.max(0, (n['violencia'] ?? 22) - 25);
  return w;
}

/** Quem assume: escreve o governo, as políticas dele e a aprovação de quem começa, numa entrada visível. */
function posse(e: EstadoVida, gov: DefGoverno, texto: string, resumo: string, causas: number[], aprovacao: number): void {
  const ctx = contexto(e, { ator: 'pais' });
  const entrada = novaEntrada(e, { tipo: 'mundo', causa: 'regra', ref: `governo:${gov.id}`, ator: 'pais', texto: deLonge(e, capitalizar(renderizar(texto, ctx))), resumo });
  if (causas.length > 0) entrada.causas = [...new Set(causas)];
  const reg: Mudanca[] = [];
  definirTexto(e, reg, 'pais', 'governo', gov.id);
  for (const p of POLITICAS) definirNumero(e, reg, 'pais', `pol_${p}`, gov.politicas[p]);
  definirNumero(e, reg, 'pais', 'aprovacao', arred(aprovacao));
  lancar(e, entrada, reg);
}

const ORDINAIS = ['primeira', 'segunda', 'terceira', 'quarta', 'quinta', 'sexta', 'sétima', 'oitava', 'nona', 'décima'];

/**
 * O bloco no livro desta vida: quantas posses seguidas dele vêm logo antes
 * desta e, se ele saiu do governo, há quantos anos (a posse de quem o
 * sucedeu). A vida não sabe o que veio antes do nascimento.
 */
function mandatosDe(e: EstadoVida, id: string): { seguidos: number; jaGovernou: boolean; foraHa: number | null } {
  const ref = `governo:${id}`;
  let seguidos = 0;
  let depois: number | null = null;
  for (let i = e.historico.length - 1; i >= 0; i--) {
    const h = e.historico[i]!;
    if (!h.ref?.startsWith('governo:')) continue;
    if (h.ref !== ref) {
      depois = h.ano;
      continue;
    }
    if (depois === null) seguidos++;
    else return { seguidos, jaGovernou: true, foraHa: e.ano - depois };
  }
  // Só este bloco governou desde o começo da vida: as posses que quem deixou a herança viu continuam na conta.
  if (depois === null && e.posses?.governo === id) seguidos += e.posses.seguidas;
  return { seguidos, jaGovernou: seguidos > 0, foraHa: null };
}

/** As posses seguidas de quem governa agora, para a vida de quem herda. */
export function possesDeAgora(e: EstadoVida): { governo: string; seguidas: number } | undefined {
  const governo = governoAtual(e);
  const { seguidos } = mandatosDe(e, governo);
  return seguidos > 0 ? { governo, seguidas: seguidos } : undefined;
}

/** "a frente popular" → "na frente popular" e "frente popular"; "o centrão" → "no centrão" e "centrão". */
const emBloco = (g: DefGoverno): string => g.nome.replace(/^(o|a) /, 'n$1 ');
const semArtigo = (g: DefGoverno): string => g.nome.replace(/^(o|a) /, '');

/** O placar em palavras: a eleição apertada (a maioria) e a folgada. A eleição seguinte usa a palavra seguinte. */
export const PLACAR_APERTADO = ['por pouco', 'por um fio', 'numa apuração apertada', 'no voto a voto'] as const;
export const PLACAR_FOLGADO = ['com folga', 'sem susto', 'com sobra'] as const;

/**
 * O resultado da eleição em palavras. O placar vira "por pouco" (a maioria das
 * eleições sai coladinha) ou "com folga"; o número só aparece no meio do
 * caminho. Quem continua conta as eleições seguidas; quem volta diz há quanto
 * tempo estava fora. Nada aqui sorteia: o texto sai do placar, do ano e do livro.
 */
function anuncioDaEleicao(e: EstadoVida, vencedor: DefGoverno, ficou: boolean, votos: number, noSeuLugar: boolean): string {
  // Uma eleição a cada quatro anos: o quociente do ano troca a palavra de uma eleição para a seguinte.
  const rodada = Math.floor(e.ano / 4);
  const placar =
    votos <= 52 ? PLACAR_APERTADO[rodada % PLACAR_APERTADO.length]! : votos >= 60 ? PLACAR_FOLGADO[rodada % PLACAR_FOLGADO.length]! : `com ${votos}% dos votos válidos`;
  const { seguidos, jaGovernou, foraHa } = mandatosDe(e, vencedor.id);
  if (ficou) {
    // A eleição de agora é a (seguidos + 1)ª que o bloco ganha em seguida nesta vida.
    const vez = ORDINAIS[seguidos];
    return seguidos >= 2 && vez ? `${vencedor.nome} ganha a ${vez} eleição seguida, ${placar}.` : `${vencedor.nome} continua no governo, ${placar}.`;
  }
  if (jaGovernou) {
    const fora = foraHa !== null && foraHa > 0 ? ` depois de ${foraHa === 1 ? 'um ano' : `${foraHa} anos`} fora` : '';
    return `${vencedor.nome} volta ao governo${fora}, ${placar}${noSeuLugar ? ', e assume no seu lugar' : ''}.`;
  }
  return `${vencedor.nome} venceu ${placar}${noSeuLugar ? ' e assume no seu lugar' : ''}, prometendo ${vencedor.promessa}.`;
}

/** O voto de quem joga, lido contra o resultado: em quem votou, quem ganhou e se quem governava ficou. */
function fraseDoVoto(voto: DefGoverno, vencedor: DefGoverno, ficou: boolean): string {
  if (voto === vencedor) return ficou ? `Seu voto ajudou a manter ${vencedor.nome}, e agora você cobra.` : `Você votou ${emBloco(voto)} e agora vai cobrar.`;
  return ficou ? `Você votou ${emBloco(voto)} e vai aguentar mais quatro anos de ${semArtigo(vencedor)}.` : `Você votou ${emBloco(voto)} e já ensaia o "eu avisei".`;
}

/**
 * A eleição geral, contada na posse (o ano seguinte ao da votação). Quem
 * governa fica com a chance da aprovação; os outros dividem o resto pelo
 * desejo do eleitor. O voto de quem joga (e de quem vai atrás dele, pela
 * influência) puxa a parte do escolhido.
 */
/** O ano como a outra vida o viveu (retorno.ts): vale até quem joga governar, porque aí o país passa a ser outro. */
const anoVivido = (e: EstadoVida): [number, number, string, string] | undefined => (governoAtual(e) === 'voce' ? undefined : e.retorno?.pais?.[e.ano]);

/** Como se conta que um governo longo acabou: pelo ano, sem sorteio, para a mesma frase não voltar em cada eleição de uma vida (I-500). */
const CANSOU = [', e o país cansou.', ', e quem votou pela primeira vez não lembrava de outro.', '. O retrato na parede da prefeitura saiu e deixou a marca do prego.', ', e a troca encheu a praça por uma tarde.', '. No dia seguinte, metade das bandeiras das janelas tinha sumido.'];

function eleicao(e: EstadoVida, c: Conteudo, incumbente: DefGoverno | undefined, saiu: number | null): void {
  const n = e.entidades['pais']!.n;
  const eleitos = c.mundo.governos.filter((g) => g.eleito);
  const seguidos = incumbente ? mandatosDe(e, incumbente.id).seguidos : 0;
  const cansaco = CANSACO_DO_GOVERNO.porMandato * Math.max(0, seguidos - CANSACO_DO_GOVERNO.graca);
  const fica = incumbente ? limitar((n['aprovacao'] ?? 50) / 100 + VANTAGEM_DE_QUEM_GOVERNA - cansaco, LIMITES_DA_RECONDUCAO[0], LIMITES_DA_RECONDUCAO[1]) : 0;
  const desejos = eleitos.map((g) => (g === incumbente ? 0 : desejo(e, c, g)));
  const soma = desejos.reduce((s, w) => s + w, 0);
  let partes = eleitos.map((g, k) => (g === incumbente ? fica : ((1 - fica) * desejos[k]!) / soma));
  const voto = votoDe(e, c);
  const k = voto ? eleitos.indexOf(voto.governo) : -1;
  if (k >= 0) {
    const peso = PESO_DO_VOTO + (e.entidades['eu']?.n['influencia'] ?? 0) / INFLUENCIA_POR_VOTO;
    partes = partes.map((p, j) => (j === k ? p + peso * (1 - p) : p * (1 - peso)));
  }
  const sorteado = eleitos[sortearIndice(e.rng, partes)]!;
  const vencedor = eleitos.find((g) => g.id === anoVivido(e)?.[3]) ?? sorteado;
  const parte = partes[eleitos.indexOf(vencedor)]!;
  const votos = Math.round(limitar(50 + 30 * (parte - 0.5) + normal(e.rng, 0, 3), 50.6, 72));
  const ficou = vencedor === incumbente;
  const texto = `A posse, depois das eleições: ${anuncioDaEleicao(e, vencedor, ficou, votos, saiu !== null)}${!ficou && seguidos >= 3 ? ` Foram ${seguidos * 4} anos seguidos de ${semArtigo(incumbente!)}${CANSOU[Math.floor(e.ano / 4) % CANSOU.length]}` : ''}${voto ? ` ${fraseDoVoto(voto.governo, vencedor, ficou)}` : ''}`;
  const causas: number[] = [];
  if (voto?.governo === vencedor && voto.entrada !== null) causas.push(voto.entrada);
  // Quem governava e perdeu numa recessão ou numa crise: a fase pesou no voto.
  const fase = faseDe(e);
  const causaDaFase = e.entidades['pais']!.q[fase]?.causa;
  if (!ficou && incumbente && (fase === 'recessao' || fase === 'crise') && causaDaFase !== undefined && causaDaFase !== null) causas.push(causaDaFase);
  if (saiu !== null) causas.push(saiu);
  const resumo = ficou ? `${vencedor.nome} se manteve no governo` : `${vencedor.nome} ganhou a eleição`;
  posse(e, vencedor, texto, resumo, causas, ficou ? Math.min(95, (n['aprovacao'] ?? 50) + 3) : 55 + normal(e.rng, 0, 5));
}

/** A coroa na cabeça de quem joga: a urna de presidente acaba, e a tela diz (a eleição sumia sem ninguém contar). */
function contarACoroa(e: EstadoVida): void {
  const h = novaEntrada(e, { tipo: 'mundo', causa: 'regra', ref: 'governo:coroa', texto: 'O seu retrato foi para a parede das repartições. Eleição para presidente não tem mais: a faixa virou peça de museu, e o país agora assina com a sua coroa.' });
  h.resumo = 'viu o país trocar a eleição de presidente pela sua coroa';
  const posse = entradaQueDefiniu(e, 'eu', 'cargo');
  if (posse !== null) h.causas = [posse];
  lancar(e, h, []);
}

/** O cargo que governava saiu de cena há pouco (o mandato acabou, a queda, a renúncia): a entrada que conta isso. */
function causaDaSaida(e: EstadoVida): number | null {
  const q = e.entidades['eu']?.q ?? {};
  for (const m of ['derrubado', 'renunciou', 'ex_politico']) {
    const saida = q[m];
    if (saida && saida.causa !== null && saida.ano >= e.ano - 2) return saida.causa;
  }
  // Sem marca de saída (fundou um país e foi reinar lá, trocou um cargo pelo outro): a entrada que mudou o cargo.
  for (let i = e.historico.length - 1; i >= 0 && e.historico[i]!.ano >= e.ano - 2; i--) {
    const h = e.historico[i]!;
    if ((h.mudancas ?? []).some((m) => m.c === 'eu.cargo')) return h.id;
  }
  return null;
}

/**
 * Quem governa neste ano. Quem joga no cargo governa; sob o regime, o regime;
 * senão um bloco eleito: na posse, a eleição; fora dela, se quem governava
 * saiu de cena (quem joga perdeu o cargo, o regime caiu), um governo de
 * transição até a próxima eleição.
 */
function quemGoverna(e: EstadoVida, c: Conteudo, reg: Mudanca[]): void {
  const pais = e.entidades['pais']!;
  const atual = governoAtual(e);
  if (jogadorGoverna(e, c)) {
    if (atual !== 'voce') {
      definirTexto(e, reg, 'pais', 'governo', 'voce', 'pais');
      definirNumero(e, reg, 'pais', 'aprovacao', arred(e.entidades['eu']!.n['popularidade'] ?? 50), 'pais');
      if (e.entidades['eu']!.t['cargo'] === 'rei' && atual !== undefined) contarACoroa(e);
    }
    return;
  }
  // Quem governava morreu e quem herda ainda não respondeu à sucessão (sucessao.ts): o governo espera, sem interregno.
  if (atual === 'voce' && sucessaoPendente(e)) return;
  const regime = defGoverno(c, 'regime');
  if (pais.q['regime'] && regime) {
    if (atual !== 'regime') posse(e, regime, 'O regime tomou o governo. [Os jornais ficaram mais finos.|A televisão passou a só dar boas notícias.]', 'o regime tomou o governo', [], 50);
    return;
  }
  const doTempo = governoDoTempo(c, e.ano);
  if (doTempo) {
    if (atual !== doTempo.id) posse(e, doTempo, 'O império retomou o governo. Os retratos voltaram para a parede, no mesmo prego.', 'o império retomou o governo', [], 50);
    return;
  }
  const def = defGoverno(c, atual);
  const eleito = def?.eleito === true ? def : undefined;
  const saiu = atual === 'voce' ? causaDaSaida(e) : null;
  if (anoDePosse(e.ano)) {
    eleicao(e, c, eleito, saiu);
    return;
  }
  if (eleito) return;
  // Sem eleição agora: um governo de transição, escolhido como numa eleição sem quem governava.
  const eleitos = c.mundo.governos.filter((g) => g.eleito);
  const vencedor = eleitos[sortearIndice(e.rng, eleitos.map((g) => desejo(e, c, g)))]!;
  const nome = capitalizar(vencedor.nome);
  // Quem governava era quem joga (saiu do cargo) ou quem veio antes na dinastia (morreu no poder); ou o regime caiu.
  const texto =
    def?.ate !== undefined
      ? `O império acabou numa sexta-feira. ${nome} assumiu um governo de transição e marcou eleições. Quase ninguém pode votar, mas agora se pode reclamar disso.`
      : atual !== 'voce'
      ? `O regime caiu. ${nome} assumiu um governo de transição e marcou eleições; na rua, gente que não se conhecia se abraçava.`
      : saiu !== null
        ? `Sem você no poder, ${vencedor.nome} assumiu o governo até a próxima eleição. A primeira medida foi trocar as fotos dos ministérios.`
        : `Com a morte de quem governava, ${vencedor.nome} assumiu o governo até a próxima eleição. O país passou três dias de luto e uma semana de especulação.`;
  posse(e, vencedor, texto, `${vencedor.nome} assumiu o governo`, saiu !== null ? [saiu] : [], 55);
}

// ---------------------------------------------------------------- o ano do país

/**
 * Quanto do caminho até o alvo a pobreza, a violência, a saúde, a educação, a tecnologia e a defesa andam por ano (a
 * escola leva uma geração; a pesquisa, uma década; o quartel, também: o equipamento envelhece de volta para o alvo).
 */
const RITMO_DO_PAIS = { pobreza: 0.3, violencia: 0.2, saude: 0.15, educacao: 0.08, tecnologia: PESQUISA.ritmo, defesa: DEFESA.ritmo } as const;

/** Para onde andam as estatísticas lentas, com as políticas de agora, o desemprego, a pobreza, a escola, a dívida e a tecnologia dados. */
export function alvosDoPais(
  e: EstadoVida,
  c: Conteudo,
  desemprego: number,
  pobreza: number,
  educacao: number,
  divida: number,
  tecnologia: number,
): { pobreza: number; violencia: number; saude: number; educacao: number; tecnologia: number; defesa: number } {
  const efeito = (k: EfeitoDePolitica): number => efeitoDasPoliticas(e, c, k);
  const antes = atrasoDaEpoca(e.ano);
  return {
    pobreza: 25 + antes.pobreza + efeito('pobreza') + efeitoNoPais(e, 'pobreza') + 1.2 * (desemprego - DESEMPREGO_NATURAL),
    // A violência anda com a desigualdade (o Gini resume a pobreza e a escola).
    violencia: 22 + 60 * (indicadoresDoPais({ id: 'pais', tipo: 'jurisdicao', nome: '', n: { pobreza: pobreza - antes.pobreza, educacao: educacao + antes.educacao }, t: {}, q: {} }).gini - 0.52) + efeito('violencia') + efeitoNoPais(e, 'violencia'),
    // A pesquisa cura: a tecnologia acima de 50 puxa a saúde pública junto.
    saude: 50 - antes.saude + efeito('saude') + efeitoNoPais(e, 'saude') - 0.2 * Math.max(0, divida - 100) + PESQUISA.saude * (tecnologia - 50),
    educacao: 50 - antes.educacao + efeito('educacao') + efeitoNoPais(e, 'educacao'),
    // Escola boa forma quem pesquisa: a ciência do governo e a escola levam a tecnologia.
    tecnologia: 50 + efeito('tecnologia') + efeitoNoPais(e, 'tecnologia') + PESQUISA.educacao * (educacao + antes.educacao - 50),
    // O quartel equipado: a defesa do governo e a tecnologia, que arma melhor.
    defesa: 50 + efeito('defesa') + efeitoNoPais(e, 'defesa') + DEFESA.tecnologia * (tecnologia - 50),
  };
}

/** Para onde o país caminha agora (a folha País mostra a seta): o crescimento potencial, o desemprego natural, as contas e as estatísticas lentas. */
export function rumoDoPais(e: EstadoVida, c: Conteudo): { potencial: number; natural: number; primario: number } & ReturnType<typeof alvosDoPais> {
  const n = e.entidades['pais']!.n;
  const alvos = alvosDoPais(e, c, n['desemprego'] ?? DESEMPREGO_NATURAL, n['pobreza'] ?? 25, n['educacao'] ?? 50, n['divida'] ?? DIVIDA_DE_EQUILIBRIO, n['tecnologia'] ?? 50);
  return {
    potencial: potencialDe(e, c),
    natural: DESEMPREGO_NATURAL - 0.03 * ((n['educacao'] ?? 50) + atrasoDaEpoca(e.ano).educacao - 50),
    primario: primarioDe(e, c),
    ...alvos,
  };
}

/**
 * Quem empurrou o país para onde ele foi: o decreto (pais.impulso) que aqueceu
 * ou esfriou nos últimos três anos e quem decidiu as políticas que puxam o
 * crescimento (a posse do governo ou a reforma de quem joga), nos últimos oito.
 */
function causasDaVirada(e: EstadoVida, melhorou: boolean, politicas: number): number[] {
  const causas: number[] = [];
  // O que as políticas (e a escola, a tecnologia, a dívida, a violência) somam ao potencial, além da tendência do país.
  const politicasPuxam = melhorou ? politicas >= 0.25 : politicas <= -0.25;
  let decreto = false;
  let politica = !politicasPuxam;
  for (let k = e.historico.length - 1; k >= 0 && !(decreto && politica); k--) {
    const h = e.historico[k]!;
    if (h.ano < e.ano - 8) break;
    for (const m of h.mudancas ?? []) {
      // As regras do ano (o empurrão que se desfaz) não contam: só quem decidiu.
      if (m.r !== undefined) continue;
      // E só o que tinha força para isso: um empurrãozinho não é a causa de um ciclo de crescimento.
      if (!decreto && m.c === 'pais.impulso' && h.ano >= e.ano - 3 && m.d !== undefined && Math.abs(m.d) >= 0.5 && m.d > 0 === melhorou) {
        causas.push(h.id);
        decreto = true;
        break;
      }
      if (!politica && (m.c.startsWith('pais.pol_') || m.c === 'pais.governo')) {
        causas.push(h.id);
        politica = true;
        break;
      }
    }
  }
  return causas;
}

/** A fase mudou: a entrada visível que conta (o choque de fora, quando foi ele), com quem empurrou como causa. */
function virarFase(e: EstadoVida, c: Conteudo, antes: Fase, nova: Fase, deFora: 'crise' | 'boom' | null, politicas: number, origem: number | null): void {
  const def = defFase(c, nova);
  const melhorou = ORDEM_DAS_FASES[nova] > ORDEM_DAS_FASES[antes];
  const entrada = novaEntrada(e, { tipo: 'mundo', causa: 'regra', ref: `ciclo:${nova}`, ator: 'pais', texto: '' });
  // O ano bom que vira ano comum não muda nada para ninguém: fica no livro. A crise que passa, sim, é notícia.
  if (antes === 'expansao' && nova === 'normal') entrada.calada = true;
  const reg: Mudanca[] = [];
  if (antes !== 'normal') perder(e, reg, 'pais', antes);
  if (nova !== 'normal') ganhar(e, reg, 'pais', nova, entrada.id);
  const doChoque = def.choque && ((deFora === 'crise' && !melhorou) || (deFora === 'boom' && melhorou));
  const ctx = contexto(e, { ator: 'pais' });
  // Quem mora fora sabe pela família e pelo jornal de lá: a esquina que fechou não é a dele.
  // O texto do choque conta a pancada de fora; o boom que tira o país da crise para a recessão é a crise que afrouxou.
  const contaOChoque = doChoque && !moraFora(e) && !(deFora === 'boom' && ORDEM_DAS_FASES[nova] < ORDEM_DAS_FASES.normal);
  const contado = contaOChoque ? def.choque! : (def.de?.[antes]?.textos ?? (moraFora(e) ? def.longe : undefined) ?? def.textos);
  entrada.texto = inedito(e, () => capitalizar(renderizar(sortear(e.rng, contado), ctx)));
  if (contado !== def.longe && !contaOChoque) entrada.texto = deLonge(e, entrada.texto);
  entrada.resumo = renderizar((contaOChoque ? undefined : def.de?.[antes]?.resumo) ?? def.resumo, ctx);
  // O choque de fora que virou a fase (a notícia da crise ou do boom lá fora) vem antes de quem empurrou daqui; a guerra, quando piorou.
  const guerra = melhorou ? null : comecoDaGuerra(e);
  // O que veio de fora veio de fora: quem ganhou a eleição anos antes não disparou o preço do minério.
  const causas = [...(doChoque && origem !== null ? [origem] : []), ...(guerra !== null ? [guerra] : []), ...(doChoque ? [] : causasDaVirada(e, melhorou, politicas))];
  if (causas.length > 0) entrada.causas = causas;
  lancar(e, entrada, reg);
}

/**
 * Um ano do país, antes de tudo (vale para a economia, os empregos e os
 * storylets do ano): quem governa, as estatísticas, o empurrão que se desfaz
 * e a fase. As estatísticas vão para as regras do ano (`reg`); a eleição, a
 * transição e a virada de fase, para entradas visíveis. Devolve o momento.
 */
export function anoDoPais(e: EstadoVida, c: Conteudo, reg: Mudanca[], fora: Exterior = { choque: 0, deFora: null, origem: null, cambio: 0 }): Momento {
  const pais = e.entidades['pais']!;
  const n = pais.n;
  if (n['crescimento'] === undefined) migrarPais(e, c);
  if (n['tecnologia'] === undefined) migrarPesquisa(e, c);
  if (n['defesa'] === undefined) migrarDefesa(e, c);
  quemGoverna(e, c, reg);
  oVotoDela(e, reg);
  const r = e.rng;
  const efeito = (k: EfeitoDePolitica): number => efeitoDasPoliticas(e, c, k);
  const gov = defGoverno(c, governoAtual(e));
  const eleitoral = anoDeEleicao(e.ano) && gov?.eleito === true;
  const impulso = (n['impulso'] ?? 0) + (eleitoral ? IMPULSO_ELEITORAL : 0);
  const g0 = n['crescimento']!;
  const u0 = n['desemprego'] ?? DESEMPREGO_NATURAL;
  const pi0 = n['inflacao'] ?? META_DE_INFLACAO;
  const i0 = n['juros'] ?? JUROS_MEDIOS;
  const d0 = n['divida'] ?? DIVIDA_DE_EQUILIBRIO;
  const edu0 = n['educacao'] ?? 50;
  const tec0 = n['tecnologia'] ?? 50;
  const def0 = n['defesa'] ?? 50;
  const pot = potencialDe(e, c);
  // A tendência do país (sem as políticas): o ano normal, contra o qual a aprovação e a virada de fase se medem.
  const tendencia = tendenciaDe(e);
  // A guerra (guerra.ts): o crescimento perde, os preços sobem, o governo gasta mais (primarioDe) e a aprovação cai.
  const guerra = inimigoDe(e) !== undefined;

  // A sorte do ano, o que o mundo lá fora fez com o Brasil (diplomacia.ts) e a fuga de capitais quando a dívida daqui passa do ponto.
  let choque = normal(r, 0, DESVIO_DO_CRESCIMENTO) + fora.choque;
  let choqueNaInflacao = fora.deFora === 'crise' ? INFLACAO_DA_CRISE : 0;
  let deFora = fora.deFora;
  const fuga = Math.min(FUGA_DE_CAPITAIS.teto, FUGA_DE_CAPITAIS.porPonto * Math.max(0, d0 - FUGA_DE_CAPITAIS.acima));
  if (fuga > 0 && aleatorio(r) < fuga) {
    choque += CHOQUE_DA_CRISE;
    choqueNaInflacao = INFLACAO_DA_CRISE;
    deFora = 'crise';
  }
  // O calote: a dívida passou do ponto numa recessão ou numa crise, e o governo deixa de pagar parte dela (tesouro.ts
  // diz quem perde). A economia afunda mais no ano; a confiança volta devagar (a Selic paga o prêmio do calote).
  const chanceDoCalote = chanceDeCalote(e);
  const calote = chanceDoCalote > 0 && aleatorio(r) < chanceDoCalote;
  if (calote) {
    choque += CALOTE.choque;
    choqueNaInflacao += CALOTE.inflacao;
  }
  if (guerra) {
    choque += DEFESA.ano.choque;
    choqueNaInflacao += DEFESA.ano.inflacao;
  }

  // Crescimento: volta para o potencial, com a sorte, o empurrão e o freio do juro real alto.
  // O dinheiro que sobra na economia (moeda.ts) aquece o ano; o que falta esfria.
  const vivido = anoVivido(e);
  const g = vivido?.[0] ?? limitar(pot + PERSISTENCIA_DO_CRESCIMENTO * (g0 - pot) + choque + 0.6 * impulso - 0.12 * (i0 - pi0 - JURO_REAL_NEUTRO - 0.5) + MOEDA.noCrescimento * moedaNaProducao(e), -9, 12);
  const hiato = g - pot;
  // Desemprego: volta para o natural (menor com escola boa) e cai quando a economia cresce acima do potencial.
  const natural = DESEMPREGO_NATURAL - 0.03 * (edu0 + atrasoDaEpoca(e.ano).educacao - 50);
  const u = limitar(natural + 0.6 * (u0 - natural) - 0.45 * hiato, 3, 25);
  // Inflação: metade da do ano passado, metade da meta, mais a economia quente, o empurrão e a dívida que ninguém acredita.
  // E o dólar que subiu (o importado fica caro) e a tarifa na fronteira.
  const pi = vivido?.[1] ?? limitar(
    0.5 * pi0 +
      0.5 * META_DE_INFLACAO +
      0.35 * hiato +
      0.4 * impulso +
      Math.min(3, 0.02 * Math.max(0, d0 - 100)) +
      normal(r, 0, 1.3) +
      choqueNaInflacao +
      REPASSE_DO_CAMBIO * 100 * fora.cambio +
      0.5 * efeito('inflacao') +
      // Dinheiro demais atrás de coisa de menos (moeda.ts): a emissão e o crédito fácil viram preço.
      MOEDA.naInflacao * (n['moeda'] ?? 0) * pesoNoPreco(e),
    0.5,
    30,
  );
  const i = limitar(selic(pi, hiato, d0) + premioDoCalote(e), 2, 45);
  // Dívida: o que o governo gasta acima do que arrecada; a recessão derruba a arrecadação.
  const d = limitar(d0 - primarioDe(e, c, impulso) - 0.3 * hiato + 0.5 * impulso, 10, 250);
  // O país das pessoas: anda devagar para onde as políticas, o emprego e as contas levam.
  const pob0 = n['pobreza'] ?? 25;
  const pob = pob0 + RITMO_DO_PAIS.pobreza * (alvosDoPais(e, c, u, pob0, edu0, d, tec0).pobreza - pob0);
  const alvo1 = alvosDoPais(e, c, u, pob, edu0, d, tec0);
  const vio = (n['violencia'] ?? 22) + RITMO_DO_PAIS.violencia * (alvo1.violencia - (n['violencia'] ?? 22));
  const sau = (n['saude'] ?? 50) + RITMO_DO_PAIS.saude * (alvo1.saude - (n['saude'] ?? 50));
  const edu = edu0 + RITMO_DO_PAIS.educacao * (alvo1.educacao - edu0);
  const tec = tec0 + RITMO_DO_PAIS.tecnologia * (alvo1.tecnologia - tec0);
  const dfs = def0 + RITMO_DO_PAIS.defesa * (alvo1.defesa - def0);
  // Aprovação: o emprego, a renda, os preços, a violência e o posto de saúde, mais o que as políticas agradam.
  const alvo =
    50 +
    2.5 * (g - tendencia) -
    1.2 * (u - DESEMPREGO_NATURAL) -
    Math.max(0, pi - META_DE_INFLACAO) -
    0.2 * (vio - 22) +
    0.1 * (sau - 50) +
    efeito('aprovacao') +
    (gov?.aprovacao ?? 0) +
    (guerra ? DEFESA.ano.aprovacao : 0) -
    // Quem reina e cobra pela coroa (parte dos impostos, taxa) vê a aprovação andar para mais baixo (coroa.ts).
    custoDaCoroa(e, 'pais') -
    // O poder se gasta com os anos (poder.ts).
    (governoAtual(e) === 'voce' ? desgasteDoPoder(e, c) : 0);
  // Quando quem governa é quem joga, a aprovação do governo é a popularidade dele.
  const voce = governoAtual(e) === 'voce';
  const atual = voce ? (e.entidades['eu']!.n['popularidade'] ?? 50) : (n['aprovacao'] ?? 50);
  const aprovacao = arred(limitar(atual + 0.35 * (alvo - atual) + normal(r, 0, 3), 5, 95));

  const valores: Record<Estatistica, number> = {
    crescimento: g,
    desemprego: u,
    inflacao: pi,
    juros: i,
    divida: d,
    pobreza: limitar(pob, 2, Math.min(92, 70 + atrasoDaEpoca(e.ano).pobreza / 2)),
    violencia: limitar(vio, 2, 80),
    saude: limitar(sau, 5, 95),
    educacao: limitar(edu, 5, 95),
    tecnologia: limitar(tec, 5, 95),
    defesa: limitar(dfs, 0, 100),
    aprovacao,
  };
  for (const k of ESTATISTICAS) definirNumero(e, reg, 'pais', k, arred(valores[k]), 'pais');
  // O tamanho do país: o PIB anda com o crescimento real do ano; a população, com a demografia, a saúde, a pobreza e a guerra.
  iniciarNumeros(e);
  // Com os números já arredondados: o PIB cresce o mesmo que a folha País mostra.
  definirNumero(e, reg, 'pais', 'pib', Math.round(n['pib']! * (1 + n['crescimento']! / 100)), 'pais');
  // A renda potencial anda com a fronteira do mundo (cada vez mais devagar); o ano já virou (vida.ts › avancarAno).
  definirNumero(e, reg, 'pais', 'renda_potencial', Math.round(n['renda_potencial']! * (fronteiraEm(e.ano) / fronteiraEm(e.ano - 1))), 'pais');
  const taxa = taxaDaPopulacao(e.ano, n['saude'], n['pobreza'], n['populacao']) - (guerra ? DEFESA.ano.populacao : 0);
  definirNumero(e, reg, 'pais', 'populacao', Math.round(n['populacao']! * (1 + taxa / 100)), 'pais');
  if (voce) definirNumero(e, reg, 'eu', 'popularidade', aprovacao, 'pais');
  // Quem emprestou ao governo perde, e a dívida encolhe: a notícia do calote vem antes da virada da fase.
  if (calote) darCalote(e, c);
  // O empurrão de quem governa se desfaz aos poucos.
  const sobra = n['impulso'] ?? 0;
  if (Math.abs(sobra) >= 0.05) somar(e, reg, 'pais', 'impulso', -sobra * (1 - MEMORIA_DO_IMPULSO), 'pais');

  const antes = faseDe(e);
  const pedida = (vivido?.[2] as Fase | undefined) ?? faseDoCrescimento(n['crescimento']!, antes, pot);
  // O ano em que a crise de fora chega não é o ano em que o país volta a respirar, nem o do boom é o da recessão: a fase espera.
  const contra = !vivido && ((deFora === 'crise' && ORDEM_DAS_FASES[pedida] > ORDEM_DAS_FASES[antes]) || (deFora === 'boom' && ORDEM_DAS_FASES[pedida] < ORDEM_DAS_FASES[antes]));
  const nova = contra ? antes : pedida;
  // A virada só aponta para a notícia de fora se o choque veio de lá (a fuga de capitais é daqui).
  if (nova !== antes) virarFase(e, c, antes, nova, deFora, pot - tendencia, deFora === fora.deFora ? fora.origem : null);
  return { ...momentoDoPais(e), cambio: fora.cambio, potencial: pot };
}

// ---------------------------------------------------------------- o país na vida de quem joga

/** Juro real do ano (Selic menos inflação), em pontos percentuais. */
export function juroReal(e: EstadoVida): number {
  const n = e.entidades['pais']?.n ?? {};
  return (n['juros'] ?? JUROS_MEDIOS) - (n['inflacao'] ?? META_DE_INFLACAO);
}

/** O que o país faz no bolso de quem joga neste ano. */
export interface Bolso {
  /** Inflação do ano (0,045 = 4,5%). */
  inflacao: number;
  /** Juros nominais da dívida (cartão, cheque especial): andam com a Selic. */
  jurosDaDivida: number;
  /** O que o imposto muda na renda de quem não é pobre (−0,04 = 4% a menos). */
  imposto: number;
  /** O auxílio que quem é pobre recebe (reais por ano). */
  auxilio: number;
}

export function bolsoDoPais(e: EstadoVida, c: Conteudo): Bolso {
  const n = e.entidades['pais']?.n ?? {};
  return {
    inflacao: (n['inflacao'] ?? META_DE_INFLACAO) / 100,
    jurosDaDivida: limitar(JUROS_DIVIDA + ((n['juros'] ?? JUROS_MEDIOS) - JUROS_MEDIOS) / 100, 0.12, 0.6),
    imposto: efeitoDasPoliticas(e, c, 'renda'),
    auxilio: efeitoDasPoliticas(e, c, 'auxilio'),
  };
}

/** Quem é rico (classe 5 ou mais pelo patrimônio) tem plano de saúde, carro blindado e condomínio. */
function rico(e: EstadoVida): boolean {
  return classeDoPatrimonio(patrimonioTotal(e)) >= 5;
}

/** Quem mora fora: o posto de lá não é o SUS, e os homicídios por 100 mil são os de lá (leitura do jogo, não dado de cada país). */
export const SAUDE_LA_FORA = { rico: 0.92, resto: 1.12 } as const;
export const VIOLENCIA_LA_FORA = { rico: 3, resto: 15 } as const;

/** A saúde pública multiplica a mortalidade de quem depende dela. */
export function fatorDaSaudePublica(e: EstadoVida): number {
  return rico(e) ? 1 : postoDeSaude(e);
}

/** O posto onde quem joga mora, para quem depende dele. */
export function postoDeSaude(e: EstadoVida): number {
  if (moraFora(e)) return e.entidades['lugar']!.q['pais_rico'] ? SAUDE_LA_FORA.rico : SAUDE_LA_FORA.resto;
  return Math.max(0.6, 1 + (50 - (e.entidades['pais']?.n['saude'] ?? 50)) / PESO_DA_SAUDE_PUBLICA);
}

/** Chance de morrer de violência neste ano: homicídios por 100 mil, pela idade, pelo gênero e pelo bolso. */
export function riscoDeViolencia(e: EstadoVida): number {
  const faixa = PERFIL_DA_VIOLENCIA.find(([de, ate]) => e.idade >= de && e.idade <= ate);
  if (!faixa) return 0;
  const violencia = moraFora(e) ? (e.entidades['lugar']!.q['pais_rico'] ? VIOLENCIA_LA_FORA.rico : VIOLENCIA_LA_FORA.resto) : (e.entidades['pais']?.n['violencia'] ?? 22);
  const genero = e.entidades['eu']?.genero ?? 'm';
  return (violencia / 100_000) * faixa[2] * VIOLENCIA_POR_GENERO[genero] * (rico(e) ? VIOLENCIA_DOS_RICOS : 1);
}

/** O que a escola pública soma à inteligência de quem estuda nela (dos 6 aos 17, de família até a classe 3). */
export function escolaPublica(e: EstadoVida): number {
  if (e.idade < 6 || e.idade > 17 || (e.entidades['eu']?.n['classe_origem'] ?? 2) > 3) return 0;
  return ((e.entidades['pais']?.n['educacao'] ?? 50) - 50) / PESO_DA_ESCOLA_PUBLICA;
}

// ---------------------------------------------------------------- governar: a folha País

export type OperacaoPais = { tipo: 'politica'; politica: Politica; nivel: number };

export function ehOperacaoDePais(op: { tipo: string }): op is OperacaoPais {
  return op.tipo === 'politica';
}

/** Já fez uma reforma neste ano (as reformas ficam no livro). */
function reformouEsteAno(e: EstadoVida): boolean {
  for (let i = e.historico.length - 1; i >= 0 && e.historico[i]!.ano === e.ano; i--) if (e.historico[i]!.ref === 'pais:politica') return true;
  return false;
}

export function motivoParaNaoOperarPais(e: EstadoVida, c: Conteudo, op: OperacaoPais): string | null {
  const naoGoverna = motivoParaNaoGovernar(e, c, 'só quem governa o país muda as políticas');
  if (naoGoverna) return naoGoverna;
  if (!(POLITICAS as readonly string[]).includes(op.politica)) return 'escolha a política';
  if (!Number.isInteger(op.nivel) || op.nivel < 0 || op.nivel > 2) return 'escolha o nível';
  if (nivelDe(e, op.politica) === op.nivel) return 'essa já é a política em vigor';
  if (reformouEsteAno(e)) return 'uma reforma por ano: o Congresso tem limite';
  return null;
}

/** Muda uma política: a aprovação sente na hora (o que se tira dói, o que se dá agrada) e as estatísticas, nos anos seguintes. */
export function operarPais(e: EstadoVida, c: Conteudo, op: OperacaoPais, reg: Mudanca[]): { texto: string; resumo: string } {
  const def = c.mundo.politicas.find((p) => p.id === op.politica)!;
  const antes = nivelDe(e, op.politica);
  definirNumero(e, reg, 'pais', `pol_${op.politica}`, op.nivel);
  const delta = (def.efeitos.aprovacao?.[op.nivel] ?? 0) - (def.efeitos.aprovacao?.[antes] ?? 0);
  if (delta !== 0) {
    const pop = somar(e, reg, 'eu', 'popularidade', delta);
    somar(e, reg, 'pais', 'aprovacao', pop);
  }
  const subiu = op.nivel > antes;
  return {
    texto: `Reforma aprovada. ${def.nome}: de ${def.niveis[antes]} para ${def.niveis[op.nivel]}. ${subiu ? def.subir.texto : def.baixar.texto}`,
    resumo: subiu ? def.subir.resumo : def.baixar.resumo,
  };
}

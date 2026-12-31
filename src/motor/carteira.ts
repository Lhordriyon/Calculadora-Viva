/**
 * A carteira de quem joga: o dinheiro investido fica em cinco classes (renda
 * fixa, ações, fundos imobiliários, dólar, cripto) e cada uma rende conforme
 * a fase do país, com sorte e azar. O perfil de investidor decide para onde
 * vai o dinheiro novo; o jogador escolhe quanto aplicar ou resgatar, e onde,
 * e o padrão de vida (quanto da sobra do ano vira gasto). A folha Dinheiro
 * também abre e toca a empresa (empresa.ts) e empresta ao governo (tesouro.ts).
 * O mercado do ano é o mesmo para todo o país e fica no país
 * (`pais.ret_acoes`): storylets reagem à bolsa que despencou ou ao dólar que
 * disparou. Toda operação vira uma entrada do livro (tipo "dinheiro", causa "acao"):
 * é decisão do jogador, mas não gasta a ficha do ano.
 */
import { motivoParaNaoMatricular, operarMatricula, type OperacaoMatricula } from './matricula.ts';
import { acertarArtigo } from './frase.ts';
import { semExplicacaoVelha } from './inedito.ts';
import { motivoFrente, operarFrente, type OperacaoFrente } from './frente-operar.ts';
import { motivoH, operarH, type OperacaoH } from './horizontes.ts';
import { abrirRecurso, contestada, ehOperacaoDeRecurso, motivoParaNaoRecorrer, motivoParaNaoRetirar, retirarOrdem, type OperacaoRecurso } from './recursos.ts';
import { ehOperacaoDeGrupo, motivoParaNaoOperarGrupo, operarGrupo, type OperacaoGrupo } from './grupo.ts';
import { ehOperacaoDeUnidade, motivoParaNaoOperarUnidade, operarUnidade, type OperacaoUnidade } from './unidades.ts';
import { ehOperacaoDeGovernanca, motivoParaNaoOperarGovernanca, operarGovernanca, type OperacaoGovernanca } from './governanca.ts';
import { ATIVOS, LIQUIDEZ, PADROES, PERFIL_PADRAO, PERFIS, type Ativo, type Fase, type Padrao, type Perfil } from './constantes.ts';
import { investidoDe } from './campos.ts';
import { desdeQuandoOpera, doTempo, falarComoNaEpoca, HOJE } from './tempo.ts';
import type { Conteudo } from './conteudo.ts';
import { acertarCaixaDeQuemJoga, anotarCaixa, caixaDe, distribuir, padraoDe, resgatarDe } from './economia.ts';
import { ehOperacaoDeBem, motivoParaNaoOperarBem, operarBem, type OperacaoBem } from './bens.ts';
import { ehOperacaoDeDivida, motivoParaNaoOperarDivida, operarDivida, type OperacaoDivida } from './dividas.ts';
import { ehOperacaoDeMudanca, motivoParaNaoOperarMudanca, operarMudanca, type OperacaoMudanca } from './mudanca.ts';
import { ehOperacaoDeCarreira, motivoParaNaoOperarCarreira, operarCarreira, type OperacaoCarreira } from './carreira.ts';
import { aEmpresa, empresaDe, ehOperacaoDeEmpresa, motivoParaNaoOperarEmpresa, operarEmpresa, type OperacaoEmpresa } from './empresa.ts';
import { ehOperacaoDeJogada, jogar, motivoParaNaoOperarJogada, type OperacaoJogada } from './fortuna.ts';
import { ehOperacaoDePoder, motivoParaNaoOperarPoder, operarPoder, type OperacaoPoder } from './poder.ts';
import { ehOperacaoDePais, juroReal, motivoParaNaoOperarPais, operarPais, type OperacaoPais } from './pais.ts';
import { ehOperacaoDeDiplomacia, motivoParaNaoOperarDiplomacia, operarDiplomacia, type OperacaoDiplomacia } from './diplomacia.ts';
import { ehOperacaoDeTestamento, motivoParaNaoOperarTestamento, operarTestamento, type OperacaoTestamento } from './herdeiro.ts';
import { ehOperacaoDeTesouro, motivoParaNaoOperarTesouro, operarTesouro, type OperacaoTesouro } from './tesouro.ts';
import { ehOperacaoDeCoroa, motivoParaNaoOperarCoroa, operarCoroa, type OperacaoCoroa } from './coroa.ts';
import { ehOperacaoDePromissoria, motivoParaNaoOperarPromissoria, operarPromissoria, type OperacaoPromissoria } from './promissorias.ts';
import { ehOperacaoDePrazo, motivoParaNaoResponder, responder, type OperacaoPrazo } from './prazos.ts';
import { ehOperacaoDeProjeto, motivoParaNaoOperarProjeto, operarProjeto, type OperacaoProjeto } from './projetos.ts';
import { ehOperacaoDaGestora, motivoParaNaoOperarGestora, operarGestora, type OperacaoGestora } from './gestora.ts';
import { ehOperacaoDeNegocio, motivoParaNaoOperarNegocio, operarNegocio, type OperacaoNegocio } from './negocio.ts';
import { ehOperacaoDeDefesa, motivoParaNaoOperarDefesa, operarDefesa, REF_DA_ENCOMENDA, REF_DA_PAZ, type OperacaoDefesa } from './guerra.ts';
import { anotar, definirTexto, lancar, novaEntrada, somar } from './livro.ts';
import { CORTE_DE_PADRAO_FELICIDADE, JURO_REAL_NEUTRO } from './regras.ts';
import { comRamo, normal } from './rng.ts';
import { formatarDinheiro } from './texto.ts';
import type { Entrada, EstadoVida, Mudanca } from './tipos.ts';

export type Pesos = Partial<Record<Ativo, number>>;

export function perfilDe(e: EstadoVida): Perfil {
  const p = e.entidades['eu']?.t['perfil'];
  return (PERFIS as readonly string[]).includes(p ?? '') ? (p as Perfil) : PERFIL_PADRAO;
}

/** Como o perfil divide o dinheiro novo entre as classes. */
export function pesosDoPerfil(e: EstadoVida, c: Conteudo): Pesos {
  const perfil = perfilDe(e);
  return c.mundo.perfis.find((p) => p.id === perfil)?.carteira ?? { renda_fixa: 1 };
}

/**
 * O que cada classe rendeu no ano (acima da inflação), sorteado em torno da média da fase; a renda fixa acompanha
 * o juro real do país (a Selic menos a inflação). Fica anotado no país.
 */
export function mercadoDoAno(e: EstadoVida, c: Conteudo, fase: Fase, reg: Mudanca[], variacaoDoCambio = 0): Record<Ativo, number> {
  const pais = e.entidades['pais']!.n;
  const r = {} as Record<Ativo, number>;
  const juros = (juroReal(e) - JURO_REAL_NEUTRO) / 100;
  for (const a of c.mundo.ativos) {
    // O dólar rende o quanto ele subiu em reais no ano (o mundo lá fora e as contas daqui: diplomacia.ts).
    const v = Math.max(-0.9, a.retorno[fase] + (a.juros ?? 0) * juros + (a.cambio ?? 0) * variacaoDoCambio + normal(e.rng, 0, a.desvio));
    r[a.id] = v;
    // Sem −0: o save (JSON) não guarda o sinal do zero, e a vida salva no meio tem de ser igual.
    const pct = Math.round(v * 1000) / 10 || 0;
    anotar(reg, `pais.ret_${a.id}`, pct - (pais[`ret_${a.id}`] ?? 0), 'economia');
    pais[`ret_${a.id}`] = pct;
  }
  return r;
}

/** Move uma fração de onde o dinheiro está (conta ou uma classe) para outro lugar. Devolve quanto moveu. */
export function realocar(e: EstadoVida, reg: Mudanca[], de: 'dinheiro' | Ativo, para: 'dinheiro' | Ativo, fracao: number, r?: string): number {
  const n = e.entidades['eu']!.n;
  const antes = caixaDe(n);
  const valor = Math.max(0, n[de] ?? 0) * Math.min(1, Math.max(0, fracao));
  n[de] = (n[de] ?? 0) - valor;
  n[para] = (n[para] ?? 0) + valor;
  acertarCaixaDeQuemJoga(e, reg);
  anotarCaixa(reg, 'eu', antes, n, r);
  return valor;
}

// ---------------------------------------------------------------- operações do jogador

/** O nome da empresa com o artigo, para a frase da decisão ("A Hamburgueria Silva"). */
function nomeDaEmpresaDe(e: EstadoVida, id?: string): string {
  const emp = empresaDe(e, id);
  return emp ? aEmpresa(emp, 'A') : 'A empresa';
}

export type Operacao =
  | OperacaoH
  | OperacaoFrente
  | OperacaoGrupo
  | OperacaoRecurso
  | OperacaoUnidade
  | OperacaoGovernanca
  | OperacaoEmpresa
  | OperacaoNegocio
  /** Da conta para os investimentos: numa classe, ou pelo perfil. */
  | { tipo: 'aplicar'; valor: number; ativo?: Ativo }
  /** Dos investimentos para a conta: de uma classe, ou na ordem de liquidez. */
  | { tipo: 'resgatar'; valor: number; ativo?: Ativo }
  /** Troca o perfil; rebalancear leva a carteira inteira para a divisão do perfil novo. */
  | { tipo: 'perfil'; perfil: Perfil; rebalancear: boolean }
  /** Troca o padrão de vida: quanto da sobra de cada ano vira gasto. */
  | { tipo: 'padrao'; padrao: Padrao }
  | OperacaoGestora
  | OperacaoBem
  | OperacaoTesouro
  | OperacaoDivida
  | OperacaoCarreira
  | OperacaoMudanca
  | OperacaoMatricula
  | OperacaoPoder
  | OperacaoTestamento
  | OperacaoJogada
  | OperacaoPais
  | OperacaoDiplomacia
  | OperacaoDefesa
  | OperacaoCoroa
  | OperacaoPromissoria
  | OperacaoProjeto
  | OperacaoPrazo;

/** Como cada padrão aparece no texto ("viver com um padrão simples"). */
export const NOMES_PADRAO: Record<Padrao, string> = { simples: 'simples', confortavel: 'confortável', luxo: 'de luxo' };

export function nomeDoAtivo(c: Conteudo, a: Ativo): string {
  return c.mundo.ativos.find((x) => x.id === a)?.nome ?? a;
}

/** "em ações", "na renda fixa": a preposição certa para cada classe. */
const EM: Record<Ativo, string> = { renda_fixa: 'na renda fixa', acoes: 'em ações', fii: 'em fundos imobiliários', dolar: 'em dólar', cripto: 'em cripto' };
const DE: Record<Ativo, string> = { renda_fixa: 'da renda fixa', acoes: 'das ações', fii: 'dos fundos imobiliários', dolar: 'do dólar', cripto: 'da cripto' };

/** Por que a operação não pode acontecer agora (ou null se pode). */
/** O que só diz como o conselho e as diretorias devem agir: não gasta nem sorteia, e vale com a pergunta do ano aberta (I-314). */
export function soPreferencia(op: Operacao): boolean {
  return op.tipo === 'sisic' || op.tipo === 'governanca' || (op.tipo === 'horizonte' && ['controle', 'prioridade', 'cadeira'].includes(op.acao));
}

export function motivoParaNaoOperar(e: EstadoVida, deHoje: Conteudo, op: Operacao): string | null {
  if (!e.vivo) return 'esta vida já terminou';
  const c = doTempo(deHoje, e.ano);
  if (e.ano < HOJE && e.ano < desdeQuandoOpera(op, deHoje)) return `ainda não existe em ${e.ano}`;
  if (e.pendente && !soPreferencia(op)) return 'responda primeiro à pergunta do ano';
  if (op.tipo === 'horizonte') return motivoH(e, c, op);
  if (op.tipo === 'frente') return motivoFrente(e, c, op);
  if (ehOperacaoDeGrupo(op)) return motivoParaNaoOperarGrupo(e, c, op) ?? motivoParaNaoRecorrer(e, c, op);
  if (ehOperacaoDeRecurso(op)) return motivoParaNaoRetirar(e, op);
  if (ehOperacaoDeUnidade(op)) return motivoParaNaoOperarUnidade(e, c, op);
  if (ehOperacaoDeGovernanca(op)) return motivoParaNaoOperarGovernanca(e, op);
  if (ehOperacaoDeEmpresa(op)) return motivoParaNaoOperarEmpresa(e, c, op);
  if (ehOperacaoDeNegocio(op)) return motivoParaNaoOperarNegocio(e, c, op);
  if (ehOperacaoDaGestora(op)) return motivoParaNaoOperarGestora(e, op);
  if (ehOperacaoDeBem(op)) return motivoParaNaoOperarBem(e, c, op);
  if (ehOperacaoDeTesouro(op)) return motivoParaNaoOperarTesouro(e, op);
  if (ehOperacaoDeDivida(op)) return motivoParaNaoOperarDivida(e, op);
  if (ehOperacaoDeCarreira(op)) return motivoParaNaoOperarCarreira(e, c, op);
  if (ehOperacaoDeMudanca(op)) return motivoParaNaoOperarMudanca(e, c, op);
  if (op.tipo === 'faculdade') return motivoParaNaoMatricular(e, op);
  if (ehOperacaoDePoder(op)) return motivoParaNaoOperarPoder(e, c, op);
  if (ehOperacaoDeTestamento(op)) return motivoParaNaoOperarTestamento(e, op);
  if (ehOperacaoDeJogada(op)) return motivoParaNaoOperarJogada(e, c, op);
  if (ehOperacaoDePais(op)) return motivoParaNaoOperarPais(e, c, op);
  if (ehOperacaoDeDiplomacia(op)) return motivoParaNaoOperarDiplomacia(e, c, op);
  if (ehOperacaoDeDefesa(op)) return motivoParaNaoOperarDefesa(e, c, op);
  if (ehOperacaoDeCoroa(op)) return motivoParaNaoOperarCoroa(e, op);
  if (ehOperacaoDePromissoria(op)) return motivoParaNaoOperarPromissoria(e, op);
  if (ehOperacaoDePrazo(op)) return motivoParaNaoResponder(e, c, op);
  if (ehOperacaoDeProjeto(op)) return motivoParaNaoOperarProjeto(e, c, op);
  if (e.idade < 16) return 'só a partir dos 16 anos';
  const eu = e.entidades['eu']!;
  if (op.tipo === 'aplicar') {
    if (!(op.valor >= 1)) return 'escolha quanto aplicar';
    if (op.valor > Math.max(0, eu.n['dinheiro'] ?? 0) + 0.5) return 'não há tanto dinheiro na conta';
  }
  if (op.tipo === 'resgatar') {
    if (!(op.valor >= 1)) return 'escolha quanto resgatar';
    const tem = op.ativo ? (eu.n[op.ativo] ?? 0) : investidoDe(eu);
    if (op.valor > tem + 0.5) return 'não há tanto investido aí';
  }
  if (op.tipo === 'perfil' && op.perfil === perfilDe(e) && !op.rebalancear) return 'esse já é o seu perfil';
  if (op.tipo === 'padrao') {
    if (e.idade < 18) return 'só a partir dos 18 anos';
    if (op.padrao === padraoDe(e)) return 'esse já é o seu padrão';
  }
  return null;
}

/** Faz a operação e lança a entrada no livro (causa: ação do jogador). */
export function operar(e: EstadoVida, deHoje: Conteudo, op: Operacao): Entrada {
  const c = doTempo(deHoje, e.ano);
  const motivo = motivoParaNaoOperar(e, c, op);
  if (motivo) throw new Error(`Operação impossível: ${motivo}.`);
  const inicio = e.historico.length;
  const h = comSorteioProprio(e, c, op);
  falarComoNaEpoca(e, c, inicio);
  return h;
}

function comSorteioProprio(e: EstadoVida, c: Conteudo, op: Operacao): Entrada {
  // Cada operação do ano tem o próprio sorteio: comprar um relógio não muda a resposta da vaga nem a herança.
  // Cada edital tem o dele, em qualquer ordem: disputar um não decide o outro.
  if (op.tipo === 'frente' && op.acao === 'lance') return comRamo(e, `${e.ano}:lance:${op.id}`, () => executarOperacao(e, c, op));
  let vez = 0;
  for (let i = e.historico.length - 1; i >= 0 && e.historico[i]!.ano === e.ano; i--) {
    const ref = e.historico[i]!.ref;
    if (ref?.endsWith(`:${op.tipo}`) || ref?.startsWith(`${op.tipo}:`)) vez++;
  }
  return comRamo(e, `${e.ano}:${op.tipo}:${vez}`, () => executarOperacao(e, c, op));
}

function executarOperacao(e: EstadoVida, c: Conteudo, op: Operacao): Entrada {
  // A jogada é um storylet: a entrada leva a escolha e o desfecho, como um evento respondido.
  if (ehOperacaoDeJogada(op)) return jogar(e, c, op);
  if (ehOperacaoDePrazo(op)) return responder(e, c, op);
  const eu = e.entidades['eu']!;
  const n = eu.n;
  const reg: Mudanca[] = [];
  // A entrada nasce antes: o que a operação cria (a empresa, o imóvel, o cargo) aponta para ela como causa.
  const lancarCom = (grupo: string, fazer: (origem: number) => { texto: string; resumo: string; causas?: number[] }, ref = `${grupo}:${op.tipo}`): Entrada => {
    const entrada = novaEntrada(e, { tipo: 'dinheiro', causa: 'acao', ref, texto: '' });
    const { texto, resumo, causas } = fazer(entrada.id);
    entrada.texto = semExplicacaoVelha(e, acertarArtigo(texto));
    entrada.resumo = acertarArtigo(resumo);
    if (causas && causas.length > 0) entrada.causas = causas;
    return lancar(e, entrada, reg);
  };
  if (op.tipo === 'frente') {
    const entrada = lancarCom('frente', (id) => operarFrente(e, c, op, reg, id), 'frente:' + op.acao);
    if (op.acao === 'apoiar') entrada.ator = op.quem;
    return entrada;
  }
  if (op.tipo === 'horizonte') return lancarCom('horizonte', id => operarH(e, c, op, reg, id), 'horizonte:' + op.acao);
  // A subsidiária pode contestar a remessa que deixa a folha descoberta (recursos.ts): quem decide não é quem mandou.
  if (op.tipo === 'transferirCaixa' && contestada(e, c, op)) return lancarCom('grupo', (id) => abrirRecurso(e, c, op, reg, id), 'grupo:recurso');
  if (ehOperacaoDeGrupo(op)) return lancarCom('grupo', (id) => operarGrupo(e, c, op, reg, id));
  if (ehOperacaoDeRecurso(op)) return lancarCom('grupo', () => retirarOrdem(e, op, reg));
  if (ehOperacaoDeUnidade(op)) return lancarCom('unidade', (id) => operarUnidade(e, c, op, reg, id));
  if (ehOperacaoDeGovernanca(op)) return lancarCom('governanca', () => operarGovernanca(e, op, reg));
  if (ehOperacaoDeEmpresa(op)) return lancarCom('empresa', (id) => operarEmpresa(e, c, op, reg, id));
  if (ehOperacaoDeNegocio(op)) return lancarCom('negocio', () => operarNegocio(e, c, op, reg, nomeDaEmpresaDe(e, op.empresa)));
  if (ehOperacaoDaGestora(op)) return lancarCom('gestora', (id) => operarGestora(e, c, op, reg, id));
  if (ehOperacaoDeBem(op)) return lancarCom('bens', (id) => operarBem(e, c, op, reg, id));
  if (ehOperacaoDeTesouro(op)) return lancarCom('tesouro', (id) => operarTesouro(e, op, reg, id));
  if (ehOperacaoDeDivida(op)) return lancarCom('divida', (id) => operarDivida(e, c, op, reg, id));
  if (ehOperacaoDeCarreira(op)) return lancarCom('carreira', (id) => operarCarreira(e, c, op, reg, id));
  if (ehOperacaoDeMudanca(op)) return lancarCom('mudanca', (id) => operarMudanca(e, c, op, reg, id));
  if (op.tipo === 'faculdade') return lancarCom('faculdade', (id) => operarMatricula(e, op, reg, id), `faculdade:${op.acao}`);
  if (ehOperacaoDePoder(op)) return lancarCom('poder', (id) => operarPoder(e, c, op, reg, id));
  if (ehOperacaoDeTestamento(op)) return lancarCom('testamento', (id) => operarTestamento(e, op, reg, id));
  if (ehOperacaoDePais(op)) return lancarCom('pais', () => operarPais(e, c, op, reg));
  if (ehOperacaoDeDiplomacia(op)) return lancarCom('pais', (id) => operarDiplomacia(e, c, op, reg, id));
  // A encomenda leva o sistema na ref: a entrega, anos depois, acha a encomenda pelo livro (guerra.ts).
  if (ehOperacaoDeDefesa(op)) return lancarCom('defesa', () => operarDefesa(e, c, op, reg), op.tipo === 'paz' ? REF_DA_PAZ : `${REF_DA_ENCOMENDA}${op.sistema}`);
  if (ehOperacaoDeCoroa(op)) return lancarCom('coroa', (id) => operarCoroa(e, c, op, reg, id));
  if (ehOperacaoDePromissoria(op)) return lancarCom('promissoria', () => operarPromissoria(e, op, reg));
  if (ehOperacaoDeProjeto(op)) return lancarCom('projeto', (id) => operarProjeto(e, c, op, reg, id));
  let texto: string;
  let resumo: string;
  if (op.tipo === 'aplicar') {
    const valor = Math.min(op.valor, Math.max(0, n['dinheiro'] ?? 0));
    const antes = caixaDe(n);
    n['dinheiro'] = (n['dinheiro'] ?? 0) - valor;
    distribuir(n, valor, op.ativo ? { [op.ativo]: 1 } : pesosDoPerfil(e, c));
    anotarCaixa(reg, 'eu', antes, n);
    const onde = op.ativo ? EM[op.ativo] : `seguindo o perfil ${perfilDe(e)}`;
    texto = `Aplicou ${formatarDinheiro(valor)} ${onde}.`;
    resumo = `aplicou ${formatarDinheiro(valor)} ${onde}`;
  } else if (op.tipo === 'resgatar') {
    const antes = caixaDe(n);
    const saiu = resgatarDe(n, op.valor, op.ativo ? [op.ativo] : LIQUIDEZ);
    n['dinheiro'] = (n['dinheiro'] ?? 0) + saiu;
    acertarCaixaDeQuemJoga(e, reg);
    anotarCaixa(reg, 'eu', antes, n);
    const de = op.ativo ? DE[op.ativo] : 'dos investimentos';
    texto = `Resgatou ${formatarDinheiro(saiu)} ${de}.`;
    resumo = `resgatou ${formatarDinheiro(saiu)} ${de}`;
  } else if (op.tipo === 'padrao') {
    const antes = PADROES.indexOf(padraoDe(e));
    definirTexto(e, reg, 'eu', 'padrao', op.padrao);
    // Baixar o padrão dói na hora; subir, a felicidade de base já conta.
    if (PADROES.indexOf(op.padrao) < antes) somar(e, reg, 'eu', 'felicidade', -CORTE_DE_PADRAO_FELICIDADE);
    texto = `Passou a viver com um padrão ${NOMES_PADRAO[op.padrao]}.`;
    resumo = `passou a viver com um padrão ${NOMES_PADRAO[op.padrao]}`;
  } else {
    definirTexto(e, reg, 'eu', 'perfil', op.perfil);
    if (op.rebalancear) {
      const antes = caixaDe(n);
      const total = investidoDe(eu);
      for (const a of ATIVOS) n[a] = 0;
      distribuir(n, total, pesosDoPerfil(e, c));
      anotarCaixa(reg, 'eu', antes, n);
    }
    texto = `Passou a investir como ${op.perfil}${op.rebalancear ? ' e rebalanceou a carteira' : ''}.`;
    resumo = `passou a investir como ${op.perfil}`;
  }
  const entrada = novaEntrada(e, { tipo: 'dinheiro', causa: 'acao', ref: `carteira:${op.tipo}`, texto, resumo });
  return lancar(e, entrada, reg);
}

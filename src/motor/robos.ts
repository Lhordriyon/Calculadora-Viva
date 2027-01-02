/**
 * Robôs do túnel de vento. Cada um decide sempre do mesmo jeito, nas escolhas
 * e na ficha do ano; se um deles vence em tudo, o jogo tem uma resposta certa
 * e está quebrado.
 *
 * Valor de um desfecho: soma ponderada dos efeitos imediatos, mais o efeito
 * passivo das qualidades gravadas (10 anos de horizonte), mais dinheiro (R$ 2
 * mil de hoje ≈ 1 ponto), mais vínculos (3 pontos ≈ 1), menos 200 se mata.
 * Risco: incerteza (desvio-padrão do valor entre os desfechos) mais exposição
 * (saúde perdida, dívida contraída, chance de morrer). Gastar dinheiro ou
 * perder felicidade com certeza é custo, não risco.
 */
import { salarioNovo } from './bolso.ts';
import { chanceNaPublica, CURSOS_DA_MATRICULA } from './matricula.ts';
import { moraFora, vistoPara } from './fora.ts';
import { custoDeVidaDa, desempregoDa } from './origem.ts';
import { marteEspera } from './alem.ts';
import { editaisDoAno, MINISTERIOS } from './estado.ts';
import type { EscolhaDeFrente } from './frente-operar.ts';
import { passoEm, podemComandar } from './nacoes.ts';
import { proximosPassos } from './proximos.ts';
import { bonusNaMesa, SALARIOS_DO_DONO } from './salario.ts';
import { caixaSolto, donaDe } from './campos.ts';
import { formaQueProduz } from './unidades.ts';
import { AREAS_DA_CIENCIA, AREAS_DA_OBRA, PARCEIROS } from './constantes.ts';
import { acoesDoVerbo, jaAgiu } from './acoes.ts';
import { defBem, defDoBem, moradiaDe } from './bens.ts';
import { carreiraDe, chanceDeEntrar, salarioDoCargo } from './carreira.ts';
import { motivoParaNaoOperar, perfilDe, type Operacao } from './carteira.ts';
import { chanceDeEleicao } from './poder.ts';
import { jogadorGoverna, governoAtual, momentoDoPais, nivelDe } from './pais.ts';
import { bensDe, devedorDe, empresasDe, entidadeDe, entreVoceE, investidoDe, parteNaEmpresa, patrimonioDe, promissoriasDe, separar, titulosDe } from './campos.ts';
import { candidatas, emCurso } from './laboratorio.ts';
import type { Conteudo } from './conteudo.ts';
import { FORMAS_DA_COROA, PADROES, PERFIS, POLITICAS, RETIRADAS, VERBOS, type FormaDaCoroa, type Parceiro, type Politica, type Verbo } from './constantes.ts';
import { propostaDeAcordo } from './dividas.ts';
import { padraoDe } from './economia.ts';
import { ACOES_DIPLOMATICAS, parceirosDe, type AcaoDiplomatica } from './diplomacia.ts';
import { abrirPorEfeito, chanceDaOpa, custoDaAquisicao, custoDaOpa, custoDaRecompra, empresaDe, liquidoDe, precoDaAquisicao, setoresDeEmpresa } from './empresa.ts';
import { ehDaEmpresa, ehDoPoder, jogadasDe } from './fortuna.ts';
import { BOLSA, fracaoDeUmaSubsidiaria, PREMIO_DA_BOLSA, REVERSAO_TRACAO, subsidiariasPorVenda } from './regras.ts';
import type { Efeitos, Escolha, Storylet } from './esquema.ts';
import { ESCOLHA_RECUSAR, jogadasDoNegocio, PROPOSTA } from './diretoria.ts';
import { aleatorio, ramo, sortear, type Rng } from './rng.ts';
import { chanceDeSucesso, custoDaEscolha, elegivel, instanciaDe, opcoesDe } from './storylets.ts';
import { esperasDe } from './prazos.ts';
import { etapasDe, projetosAtivos, projetosPossiveis } from './projetos.ts';
import { precoDoTitulo, taxaDoTitulo, type Prazo } from './tesouro.ts';
import { formaDaCoroa, paisDaCoroa } from './coroa.ts';
import type { Entidade, EstadoVida } from './tipos.ts';

export const ESTRATEGIAS = ['primeira', 'cautelosa', 'arriscada', 'aleatoria'] as const;
export type Estrategia = (typeof ESTRATEGIAS)[number];

const HORIZONTE_MARCA = 10;
/** Quanto o gosto pesa na escolha do curso e do primeiro emprego, na mesma nota das outras coisas. */
const PESO_DA_VOCACAO = 14;
/** Quanto vale um filho para quem o quer (vezes a vontade da vida, de 0,2 a 1,8), nos pontos dos atributos. */
const PESO_DO_FILHO = 60;
/** O que ninguém chama de perda: três pontos de felicidade, ou o dinheiro que vale isso. */
const TOLERANCIA = 3;
const HORIZONTE_RENDA = 5;
const REAIS_POR_PONTO = 2000;
const VINCULO_POR_PONTO = 3;

function valorAtributos(x: { saude?: number | undefined; felicidade?: number | undefined; inteligencia?: number | undefined; aparencia?: number | undefined }): number {
  return (x.saude ?? 0) * 1.2 + (x.felicidade ?? 0) + (x.inteligencia ?? 0) * 0.6 + (x.aparencia ?? 0) * 0.5;
}

/** Rendimento real médio de onde o dinheiro está, pesado pelo tempo típico em cada fase (dinheiro parado perde a inflação). */
function rendimentoEsperado(c: Conteudo, onde: string): number {
  if (onde === 'dinheiro') return -0.045;
  const a = c.mundo.ativos.find((x) => x.id === onde);
  if (!a) return 0;
  return 0.65 * a.retorno.normal + 0.2 * a.retorno.expansao + 0.11 * a.retorno.recessao + 0.04 * a.retorno.crise;
}

function dinheiroDe(e: EstadoVida, ent: string): number {
  return e.entidades[ent]?.n['dinheiro'] ?? 0;
}

/** O custo de vida típico de onde a cena leva: o da cidade, ou o do tipo de cidade. */
function custoDoDestino(c: Conteudo, para: string): number {
  const cidade = c.mundo.cidades.find((x) => x.nome === para);
  return cidade ? custoDeVidaDa(cidade) : para === 'capital' ? 1.1 : para === 'interior' ? 0.9 : 1;
}

export function valorEfeitos(ef: Efeitos | undefined, e: EstadoVida, c: Conteudo, ator?: string): number {
  if (!ef) return 0;
  const eu = e.entidades['eu']!;
  let v = valorAtributos(ef);
  v += ((ef.dinheiro ?? 0) - (ef.divida ?? 0)) / REAIS_POR_PONTO;
  if (ef.dividaFator !== undefined) v += ((eu.n['divida'] ?? 0) * (1 - ef.dividaFator)) / REAIS_POR_PONTO;
  // O acordo: o desconto do banco é dinheiro que fica, e o nome limpo devolve o crédito e o financiamento.
  if (ef.renegociar) {
    const proposta = propostaDeAcordo(e, ef.renegociar.desconto);
    if (proposta) v += (proposta.antes - proposta.depois) / REAIS_POR_PONTO;
    if (eu.q['nome_sujo']) v += 5;
  }
  if (ef.patrimonioFator !== undefined) v += ((ef.patrimonioFator - 1) * (Math.max(0, eu.n['dinheiro'] ?? 0) + investidoDe(eu))) / REAIS_POR_PONTO;
  if (ef.rendaFator !== undefined) v += ((ef.rendaFator - 1) * (eu.n['renda'] ?? 0) * HORIZONTE_RENDA) / REAIS_POR_PONTO;
  // Investir troca dinheiro parado (que encolhe) por dinheiro que rende: ~4% reais em 10 anos de horizonte.
  if (ef.investir && ef.investir > 0) v += (Math.min(ef.investir, eu.n['dinheiro'] ?? 0) * 0.48) / REAIS_POR_PONTO;
  // Resgatar é o contrário: o dinheiro sai do que rende e volta a encolher.
  if (ef.investir && ef.investir < 0) v -= (Math.min(-ef.investir, investidoDe(eu)) * 0.48) / REAIS_POR_PONTO;
  // Realocar troca o rendimento esperado de um lugar pelo de outro (dinheiro parado perde para a inflação).
  if (ef.realocar) {
    const { de, para, fracao } = ef.realocar;
    const valor = Math.max(0, eu.n[de] ?? 0) * fracao;
    v += ((rendimentoEsperado(c, para) - rendimentoEsperado(c, de)) * 10 * valor) / REAIS_POR_PONTO;
  }
  // Vender o título: a diferença entre o preço do dia e o valor, e o cupom que vira dinheiro parado (que encolhe).
  if (ef.venderTitulos !== undefined) {
    for (const tit of titulosDe(e)) {
      const preco = precoDoTitulo(e, tit) * ef.venderTitulos;
      const valor = (tit.n['valor'] ?? 0) * ef.venderTitulos;
      v += (preco - valor + (rendimentoEsperado(c, 'dinheiro') - (tit.n['taxa'] ?? 0) / 100) * 10 * preco) / REAIS_POR_PONTO;
    }
  }
  // Comprar o título troca dinheiro parado (que encolhe) pelo cupom do dia, nos anos de horizonte.
  if (ef.comprarTitulo) {
    const valor = ef.comprarTitulo.valor ?? Math.max(0, eu.n['dinheiro'] ?? 0) * (ef.comprarTitulo.fracao ?? 0);
    v += ((taxaDoTitulo(e, ef.comprarTitulo.prazo) / 100 - rendimentoEsperado(c, 'dinheiro')) * 10 * valor) / REAIS_POR_PONTO;
  }
  const renda = eu.n['renda'] ?? 0;
  if (ef.renda !== undefined) {
    const nova = typeof ef.renda === 'number' ? renda + ef.renda : salarioNovo(e, renda, ef.renda);
    v += ((nova - renda) * HORIZONTE_RENDA) / REAIS_POR_PONTO;
  }
  const custo = eu.n['custo'] ?? 0;
  // Mudar de cidade leva a despesa para o custo de vida de lá (salvo quando a cena já diz a despesa nova).
  if (ef.mudarCidade && typeof ef.custo !== 'object') v -= ((custoDoDestino(c, ef.mudarCidade) / (e.entidades['lugar']?.n['custo_vida'] ?? 1) - 1) * custo * HORIZONTE_RENDA) / REAIS_POR_PONTO;
  if (ef.custo !== undefined) {
    const novo = typeof ef.custo === 'number' ? custo + ef.custo : ef.custo.definir;
    v -= ((novo - custo) * HORIZONTE_RENDA) / REAIS_POR_PONTO;
  }
  if (ef.custoDoPatrimonio !== undefined) v -= (Math.max(0, patrimonioDe(eu)) * ef.custoDoPatrimonio * HORIZONTE_RENDA) / REAIS_POR_PONTO;
  if (ef.custoFator !== undefined) v -= ((ef.custoFator - 1) * custo * HORIZONTE_RENDA) / REAIS_POR_PONTO;
  // A empresa: o que muda na parte de quem joga (a tração vale pelos anos em que ela dura).
  const parte = parteNaEmpresa(e);
  const emp = empresaDe(e);
  if (ef.abrirEmpresa) {
    const a = ef.abrirEmpresa;
    if (a.valor !== undefined) v += (a.valor * (a.participacao ?? 1)) / REAIS_POR_PONTO;
    // O negócio da família passa para quem joga: vale metade, porque já era quase da família.
    if (a.fracao !== undefined && a.de !== undefined && entidadeDe(a.de, ator) !== 'eu') v += (Math.max(0, dinheiroDe(e, entidadeDe(a.de, ator))) * a.fracao * 0.5) / REAIS_POR_PONTO;
  }
  if (ef.empresaFator !== undefined) v += ((ef.empresaFator - 1) * parte) / REAIS_POR_PONTO;
  // O aporte troca dinheiro da conta por caixa da empresa: quem joga só perde a parte que é dos sócios.
  if (ef.negocio?.aporte && emp) v -= (ef.negocio.aporte * (1 - (emp.n['participacao'] ?? 1))) / REAIS_POR_PONTO;
  if (ef.venderEmpresa) v += (((ef.venderEmpresa.premio ?? 1) - 1) * parte * ef.venderEmpresa.fracao) / REAIS_POR_PONTO;
  if (ef.fecharEmpresa) v -= ((1 - ef.fecharEmpresa.sobra) * parte) / REAIS_POR_PONTO;
  if (ef.venderSubsidiarias && emp) {
    const subs = emp.n['subsidiarias'] ?? 0;
    const f = ef.venderSubsidiarias.fracao;
    const vendidas = Math.min(subs, f !== undefined ? Math.ceil(subs * f) : (ef.venderSubsidiarias.quantas ?? subsidiariasPorVenda(subs)));
    v += (((ef.venderSubsidiarias.premio ?? 1) - 1) * parte * vendidas * fracaoDeUmaSubsidiaria(subs)) / REAIS_POR_PONTO;
  }
  // A estreia na bolsa reavalia a parte de quem joga.
  if (ef.abrirCapital && emp && !emp.q['na_bolsa']) v += (PREMIO_DA_BOLSA * parte) / REAIS_POR_PONTO;
  // A recompra da maioria paga o prêmio de quem vende (bloco H7): o resto do que sai da conta volta como parte da empresa.
  if (ef.recomprar && emp) v -= (custoDaRecompra(e) * BOLSA.premioRecompra) / (1 + BOLSA.premioRecompra) / REAIS_POR_PONTO;
  if (ef.quemCuida) v += ef.quemCuida / VINCULO_POR_PONTO;
  for (const [chave, valor] of Object.entries(ef)) {
    if (!chave.includes('.') || typeof valor !== 'number') continue;
    const { ent, campo } = separar(chave);
    const id = entidadeDe(ent, ator);
    if (campo === 'vinculo') v += valor / VINCULO_POR_PONTO;
    else if (id === 'eu' && campo === 'dinheiro') v += valor / REAIS_POR_PONTO;
    else if (campo === 'saude' && id !== 'eu') v += valor * 0.15;
    else if (id === 'empresa' && emp && campo === 'tracao') v += ((valor / 100) * parte) / REVERSAO_TRACAO / REAIS_POR_PONTO;
    else if (id === 'empresa' && emp && campo === 'valor') v += (valor * (emp.n['participacao'] ?? 1)) / REAIS_POR_PONTO;
    else if (id === 'empresa' && emp && campo === 'participacao') v += (valor * (emp.n['valor'] ?? 0)) / REAIS_POR_PONTO;
  }
  if (ef.transferir) {
    const t = ef.transferir;
    const de = entidadeDe(t.de, ator);
    const para = entidadeDe(t.para, ator);
    let valor = t.valor ?? Math.max(0, dinheiroDe(e, de)) * (t.fracao ?? 0);
    if (t.max !== undefined) valor = Math.min(valor, t.max);
    if (para === 'eu') v += valor / REAIS_POR_PONTO;
    if (de === 'eu') v -= valor / REAIS_POR_PONTO;
  }
  // O empréstimo entre pessoas: o dinheiro de agora volta (ou sai) depois, sem juros. Pegar é ter o dinheiro na mão um
  // tempo; emprestar é correr o risco de não ver de volta (a conta do robô põe um terço).
  if (ef.emprestar) {
    const valor = valorDoEmprestimo(ef.emprestar, e, ator);
    if (entidadeDe(ef.emprestar.para, ator) === 'eu') v += (valor * 0.1) / REAIS_POR_PONTO;
    if (entidadeDe(ef.emprestar.de, ator) === 'eu') v -= (valor * 0.33) / REAIS_POR_PONTO;
  }
  // Perdoar é abrir mão do que tinha a receber; ser perdoado, deixar de dever.
  if (ef.perdoar) {
    const x = entreVoceE(e, entidadeDe(ef.perdoar, ator));
    v += (x.voceDeve - x.teDeve) / REAIS_POR_PONTO;
  }
  for (const m of ef.marcas ?? []) {
    const porAno = c.marcas[m]?.porAno;
    if (porAno && !(m in eu.q)) v += valorAtributos(porAno) * HORIZONTE_MARCA;
  }
  for (const m of ef.removerMarcas ?? []) {
    const porAno = c.marcas[m]?.porAno;
    if (porAno && m in eu.q) v -= valorAtributos(porAno) * HORIZONTE_MARCA;
  }
  // O curso e o emprego também são gosto: a vocação da vida pesa, e os robôs não viram todos médicos.
  const curso = ef['eu.curso'];
  if (curso && typeof curso === 'object' && 'definir' in curso) v += (vocacao(e.semente, String(curso.definir)) - 1) * PESO_DA_VOCACAO;
  if (ef.emprego) v += (vocacao(e.semente, typeof ef.emprego === 'string' ? ef.emprego : ef.emprego[0]!) - 1) * PESO_DA_VOCACAO;
  // Ter filho é vontade, não conta: em cada vida ela é maior ou menor, e paga o que o bebê custa em quem quer.
  if (ef.personagens?.includes('filho')) v += vocacao(e.semente, 'ter um filho') * PESO_DO_FILHO;
  if (ef.morte) v -= 200;
  return v;
}

export interface Avaliacao {
  esperado: number;
  risco: number;
  /** O que dá para perder de verdade: o pior lado da escolha, sem o susto pequeno (TOLERANCIA). É o que a cautelosa evita. */
  perda: number;
}

/** O que um efeito `emprestar` move: valor fixo, ou fração do dinheiro de quem empresta, com teto. */
function valorDoEmprestimo(t: NonNullable<Efeitos['emprestar']>, e: EstadoVida, ator: string | undefined): number {
  const valor = t.valor ?? Math.max(0, dinheiroDe(e, entidadeDe(t.de, ator))) * (t.fracao ?? 0);
  return t.max !== undefined ? Math.min(valor, t.max) : valor;
}

/** Exposição de um conjunto de efeitos: saúde perdida (inclusive por qualidade), dívida (com o banco ou com alguém), morte. */
function exposicao(ef: Efeitos | undefined, e: EstadoVida, c: Conteudo, ator?: string): number {
  if (!ef) return 0;
  let x = Math.max(0, -(ef.saude ?? 0)) * 1.2 + Math.max(0, ef.divida ?? 0) / REAIS_POR_PONTO;
  if (ef.emprestar && entidadeDe(ef.emprestar.para, ator) === 'eu') x += (valorDoEmprestimo(ef.emprestar, e, ator) * 0.5) / REAIS_POR_PONTO;
  if (ef.patrimonioFator !== undefined && ef.patrimonioFator < 1) {
    const eu = e.entidades['eu']!;
    x += ((1 - ef.patrimonioFator) * (Math.max(0, eu.n['dinheiro'] ?? 0) + investidoDe(eu))) / REAIS_POR_PONTO;
  }
  if (ef.empresaFator !== undefined && ef.empresaFator < 1) x += ((1 - ef.empresaFator) * parteNaEmpresa(e)) / REAIS_POR_PONTO;
  if (ef.fecharEmpresa) x += ((1 - ef.fecharEmpresa.sobra) * parteNaEmpresa(e)) / REAIS_POR_PONTO;
  for (const m of ef.marcas ?? []) {
    const s = c.marcas[m]?.porAno?.saude ?? 0;
    if (s < 0 && !(m in e.entidades['eu']!.q)) x += -s * HORIZONTE_MARCA * 1.2;
  }
  if (ef.morte) x += 100;
  return x;
}

type Corpo = Pick<Escolha, 'efeitos' | 'teste' | 'sucesso' | 'fracasso' | 'resultado'>;

export function avaliarEscolha(esc: Corpo, e: EstadoVida, c: Conteudo, ator?: string): Avaliacao {
  const base = valorEfeitos(esc.efeitos, e, c, ator);
  const baseX = exposicao(esc.efeitos, e, c, ator);
  const desfechos: { p: number; v: number; x: number }[] = esc.teste
    ? [
        { p: chanceDeSucesso(esc.teste, e, ator, c, esc.sucesso), r: esc.sucesso },
        { p: 1 - chanceDeSucesso(esc.teste, e, ator, c, esc.sucesso), r: esc.fracasso },
      ].map(({ p, r }) => ({ p, v: base + valorEfeitos(r?.efeitos, e, c, ator), x: baseX + exposicao(r?.efeitos, e, c, ator) }))
    : [{ p: 1, v: base + valorEfeitos(esc.resultado?.efeitos, e, c, ator), x: baseX + exposicao(esc.resultado?.efeitos, e, c, ator) }];
  const esperado = desfechos.reduce((s, d) => s + d.p * d.v, 0);
  const variancia = desfechos.reduce((s, d) => s + d.p * (d.v - esperado) ** 2, 0);
  const expo = desfechos.reduce((s, d) => s + d.p * d.x, 0);
  // Um "não" num encontro ou um domingo ruim não é perda para ninguém: cautela é medo de perder, não de variar. A saúde
  // e a dívida contam sempre, menos quando o que vem com elas vale muito mais (as noites sem dormir de quem quer o filho).
  const perda = desfechos.reduce((s, d) => s + d.p * (Math.max(0, -d.v - TOLERANCIA) + (d.v > TOLERANCIA * d.x ? 0 : d.x)), 0);
  return { esperado, risco: Math.sqrt(variancia) + expo, perda };
}

/**
 * A melhor opção para a estratégia: a que menos tem a perder (cautelosa) ou o maior risco (arriscada) e, no mesmo risco, o maior
 * valor esperado. Empate em tudo (o voto, o amigo em apuros) se resolve no sorteio do robô, como quem joga escolhe
 * entre opções que valem o mesmo; sem isso, o robô levava sempre a primeira e votava 100% num bloco só.
 */
function melhorPor(estrategia: 'cautelosa' | 'arriscada', avaliacoes: Avaliacao[], rng: Rng): number {
  let melhores = [0];
  for (let i = 1; i < avaliacoes.length; i++) {
    const a = avaliacoes[i]!;
    const m = avaliacoes[melhores[0]!]!;
    const dif = estrategia === 'cautelosa' ? m.perda - a.perda : a.risco - m.risco;
    if (dif > 1e-9 || (Math.abs(dif) <= 1e-9 && a.esperado > m.esperado + 1e-9)) melhores = [i];
    else if (Math.abs(dif) <= 1e-9 && Math.abs(a.esperado - m.esperado) <= 1e-9) melhores.push(i);
  }
  // Só sorteia no empate: fora dele, o rng do robô segue a mesma sequência.
  return melhores.length === 1 ? melhores[0]! : sortear(rng, melhores);
}

const escolheCurso = (esc: Corpo): boolean => esc.resultado?.efeitos?.['eu.curso'] !== undefined;

/** Índice da escolha que a estratégia faz na pendência atual. */
export function decidir(estrategia: Estrategia, e: EstadoVida, c: Conteudo, rng: Rng): number {
  const p = e.pendente;
  if (!p) throw new Error('Nada para decidir.');
  const disponiveis = p.opcoes.flatMap((o, i) => (o.disponivel ? [i] : []));
  const escolhas = c.porId.get(p.storylet)?.escolhas;
  if (!escolhas || disponiveis.length === 0) return 0;
  if (estrategia === 'primeira') return disponiveis[0]!;
  if (estrategia === 'aleatoria') return sortear(rng, disponiveis);
  // Pedir um tempo (prazos.ts) é escolha de quem pensa duas vezes: a cautelosa mais, a arriscada quase nunca.
  const espera = disponiveis.find((i) => escolhas[i]!.espera);
  if (espera !== undefined && aleatorio(rng) < (estrategia === 'cautelosa' ? 0.4 : 0.1)) return espera;
  const av = disponiveis.map((i) => avaliarEscolha(escolhas[i]!, e, c, p.ator));
  // O curso é gosto, não aposta: o ponto de saúde do plantão contava como "o maior risco", e quarenta e uma de quarenta e uma arriscadas iam para a
  // saúde (I-511). Metade das vidas virava gente do hospital, e ofícios inteiros quase não tinham quem os exercesse.
  if (disponiveis.every((i) => escolheCurso(escolhas[i]!))) return disponiveis[av.reduce((m, a, i) => (a.esperado > av[m]!.esperado + 1e-9 ? i : m), 0)]!;
  return disponiveis[melhorPor(estrategia, av, rng)]!;
}

function corpoDaAcao(s: Storylet): Corpo {
  return s.teste
    ? { efeitos: s.efeitos, teste: s.teste, sucesso: s.sucesso, fracasso: s.fracasso }
    : { efeitos: s.efeitos, resultado: { texto: '' } };
}

/** O verbo que a estratégia gasta na ficha do ano (null: deixa o ano passar). */
/** A ação do robô: o verbo e, quando ele escolhe dentro do verbo, qual ação (id e ator). Null passa o ano. */
export interface AcaoDoRobo {
  verbo: Verbo;
  escolha?: { id: string; ator?: string | undefined };
}

export function decidirAcao(estrategia: Estrategia, e: EstadoVida, c: Conteudo, rng: Rng): AcaoDoRobo | null {
  if (!e.vivo || e.pendente || jaAgiu(e)) return null;
  // As ações de cada verbo, uma vez só: a primeira de cada uma é a que o verbo faria (acoes.ts › acoesPossiveis).
  const porVerbo = VERBOS.map((v) => acoesDoVerbo(e, c, v));
  const primeira = porVerbo.find((l) => l.length > 0)?.[0];
  if (!primeira) return null;
  if (estrategia === 'primeira') return { verbo: primeira.verbo };
  // Como quem joga: todas as ações de todos os verbos estão na mesa. Com um projeto de pé, um terço das vezes o robô
  // escolhe entre as que ajudam nele (as etapas que faltam dizem quais), e varia: a que fez no ano passado fica de fora.
  let todas = porVerbo.flat();
  const ajuda = oQueAjuda(e, c);
  if (ajuda.size > 0) {
    const ajudam = todas.filter((a) => (ajuda.has(a.s.id) || ajuda.has(a.verbo)) && e.vistos[instanciaDe(a.s, a.ator)]?.at(-1) !== e.idade - 1);
    if (ajudam.length > 0 && aleatorio(rng) < 0.35) todas = ajudam;
  }
  if (estrategia === 'aleatoria') {
    if (aleatorio(rng) < 0.15) return null;
    const a = sortear(rng, todas);
    return { verbo: a.verbo, escolha: { id: a.s.id, ator: a.ator } };
  }
  // Na ficha do ano, a cautelosa fica com o certo: ali não é "sim ou não", é onde gastar o ano.
  const av = [{ esperado: 0, risco: 0, perda: 0 }, ...todas.map((a) => avaliarEscolha(corpoDaAcao(a.s), e, c, a.ator)).map((a) => ({ ...a, perda: a.risco }))];
  const i = melhorPor(estrategia, av, rng);
  if (i === 0) return null;
  const a = todas[i - 1]!;
  return { verbo: a.verbo, escolha: { id: a.s.id, ator: a.ator } };
}

/** Quem tem empresa põe uma pergunta para o laboratório responder, uma de cada vez: a mais adiantada das que dá para começar. */
function decidirPesquisa(e: EstadoVida, c: Conteudo): Operacao[] {
  if (e.idade % 3 || !empresasDe(e).length || emCurso(e)) return [];
  const p = candidatas(e)[0]?.p;
  const op = p && ({ tipo: 'horizonte', acao: 'estudar', id: p.id } as const);
  return op && pode(e, c, op) ? [op] : [];
}

/**
 * As frentes (I-214 a I-224): o robô faz como quem abre a aba de vez em quando e segue o próximo passo; a aleatória também
 * mexe no resto (o preço do lance, o ministro, o salário, a reforma), para o túnel passar por todos os caminhos.
 */
function decidirFrentes(estrategia: Estrategia, e: EstadoVida, c: Conteudo, rng: Rng): Operacao[] {
  const ops: Operacao[] = [];
  const por = (op: EscolhaDeFrente): void => {
    if (pode(e, c, { tipo: 'frente', ...op })) ops.push({ tipo: 'frente', ...op });
  };
  if (bonusNaMesa(e)) por({ acao: 'bonus', resposta: estrategia === 'arriscada' ? 'aceitar' : estrategia === 'cautelosa' ? 'empresa' : sortear(rng, ['aceitar', 'equipe', 'empresa', 'ciencia'] as const) });
  if (marteEspera(e)) por({ acao: 'marte', livre: aleatorio(rng) < 0.6 });
  if (aleatorio(rng) < 0.25) {
    const passo = proximosPassos(e, c, 9).filter((x) => x.op);
    if (passo.length > 0) por(sortear(rng, passo).op!);
  }
  if (estrategia !== 'aleatoria' || aleatorio(rng) > 0.2) return ops;
  const da = e.entidades;
  switch (Math.floor(aleatorio(rng) * 8)) {
    case 0:
      por({ acao: 'salario', parte: sortear(rng, SALARIOS_DO_DONO) });
      break;
    case 1: {
      const bem = Object.values(da).find((x) => x.tipo === 'bem');
      if (bem) por({ acao: aleatorio(rng) < 0.5 ? 'reformar' : 'abrir', bem: bem.id });
      break;
    }
    case 2:
      if (jogadorGoverna(e, c)) por(aleatorio(rng) < 0.7 ? { acao: 'ministro', orgao: sortear(rng, MINISTERIOS).id, perfil: sortear(rng, ['tecnico', 'politico', 'aliado'] as const) } : { acao: 'autonomia', orgao: sortear(rng, MINISTERIOS).id, sim: aleatorio(rng) < 0.7 });
      break;
    case 3: {
      const quem = podemComandar(e);
      const regiao = c.frentes.nacoes.find((d) => passoEm(e, d.id) > 0)?.regiao;
      if (quem.length > 0 && regiao) por({ acao: 'chefe', regiao, quem: sortear(rng, quem).id });
      break;
    }
    case 4:
      por({ acao: 'postura', postura: sortear(rng, ['escuta', 'padrao', 'pressa'] as const) });
      break;
    case 5:
      por({ acao: 'ciencia', area: sortear(rng, AREAS_DA_CIENCIA), aberta: aleatorio(rng) < 0.5, verba: sortear(rng, [0.02, 0.05, 0.15, 0.3] as const) });
      break;
    case 6:
      por({ acao: 'emprestar', valor: Math.max(1000, Math.round((da['eu']!.n['dinheiro'] ?? 0) * 0.2)), prazo: 10, area: sortear(rng, AREAS_DA_OBRA) });
      break;
    default: {
      const edital = editaisDoAno(e, c)[0];
      if (edital) por({ acao: 'lance', id: edital.obra.id, preco: sortear(rng, ['baixo', 'justo', 'alto'] as const) });
    }
  }
  return ops;
}

/**
 * O que a estratégia faz com o dinheiro no começo do ano (sem gastar a ficha).
 * Aos 18, a cautelosa vira conservadora e vive simples; a arriscada vira
 * arrojada e vive no luxo; a aleatória sorteia os dois. De três em três anos,
 * quem cuida do dinheiro aplica o que passa da reserva (um ano de gastos para
 * a cautelosa, três meses para a arriscada); a aleatória lembra disso em um
 * ano a cada cinco. A "primeira" nunca abre a folha: é quem joga sem mexer no
 * dinheiro.
 */
export function decidirDinheiro(estrategia: Estrategia, e: EstadoVida, c: Conteudo, rng: Rng): Operacao[] {
  if (!e.vivo || e.pendente || estrategia === 'primeira') return [];
  // As ações livres começam cedo (colar na prova, descer de rolimã): antes dos 18, é só o que há na mão.
  const ops: Operacao[] = decidirLivre(estrategia, e, c, rng);
  if (e.idade < 18) return ops;
  if (e.idade === 18) {
    const perfil = estrategia === 'cautelosa' ? 'conservador' : estrategia === 'arriscada' ? 'arrojado' : sortear(rng, PERFIS);
    if (perfil !== perfilDe(e)) ops.push({ tipo: 'perfil', perfil, rebalancear: true });
    const padrao = estrategia === 'cautelosa' ? 'simples' : estrategia === 'arriscada' ? 'luxo' : sortear(rng, PADROES);
    if (padrao !== padraoDe(e)) ops.push({ tipo: 'padrao', padrao });
  }
  const daEmpresa = decidirEmpresa(estrategia, e, c, rng);
  ops.push(...daEmpresa);
  if (!daEmpresa.some((op) => op.tipo === 'vender' || op.tipo === 'fundir')) ops.push(...gerirNegocio(estrategia, e, c, rng));
  ops.push(
    ...decidirEstudo(estrategia, e, c, rng),
    ...decidirCarreira(estrategia, e, c, rng),
    ...decidirMudanca(estrategia, e, c, rng),
    ...decidirPoder(estrategia, e, c, rng),
    ...decidirGoverno(estrategia, e, c, rng),
    ...decidirDiplomacia(estrategia, e, c, rng),
    ...decidirDefesa(estrategia, e, c, rng),
    ...decidirBens(estrategia, e, c, rng),
    ...decidirCoroa(estrategia, e, c, rng),
    ...venderTituloParaPagar(e),
    ...decidirDividas(estrategia, e, c, rng),
    ...decidirProjetos(estrategia, e, c, rng),
    ...decidirJogada(estrategia, e, c, rng),
    ...decidirQuemManda(estrategia, e, c, rng),
    ...decidirGolpe(estrategia, e, c, rng),
    ...decidirPesquisa(e, c),
    ...decidirFrentes(estrategia, e, c, rng),
  );
  // A pergunta que espera (prazos.ts): cada um responde no seu tempo, e a aleatória às vezes deixa vencer.
  const espera = esperasDe(e, c)[0];
  if (espera && pode(e, c, { tipo: 'responder', evento: espera.evento }) && aleatorio(rng) < (estrategia === 'arriscada' ? 0.8 : estrategia === 'cautelosa' ? 0.4 : 0.25)) ops.push({ tipo: 'responder', evento: espera.evento });
  // Testamento: a aleatória, aos 50, às vezes deixa tudo para alguém fora da linha da lei (o bicho, se houver, tem a preferência,
  // e com bicho vivo ela pensa nisso mais vezes: o bicho morre cedo, e o storylet da herança dele precisa de vez).
  const temBicho = e.entidades['pet'] !== undefined && e.entidades['pet']!.vivo !== false;
  if (estrategia === 'aleatoria' && e.idade >= 30 && e.idade <= 75 && aleatorio(rng) < (temBicho ? 0.08 : 0.03)) {
    const para = temBicho && aleatorio(rng) < 0.6 ? 'pet' : sortear(rng, ['', 'amor', 'amigo', 'causa', 'sobrinho'] as const);
    if (pode(e, c, { tipo: 'testamento', para })) ops.push({ tipo: 'testamento', para });
  }
  // Abrir ou vender a empresa já mexeu na conta: aplicar fica para outro ano.
  if (daEmpresa.some((op) => op.tipo === 'abrir' || op.tipo === 'vender')) return ops;
  const lembra = estrategia === 'aleatoria' ? aleatorio(rng) < 0.2 : e.idade % 3 === 0;
  if (!lembra) return ops;
  const eu = e.entidades['eu']!;
  const conta = Math.max(0, eu.n['dinheiro'] ?? 0);
  const gastos = Math.max(eu.n['custo'] ?? 0, 10000);
  const reserva = estrategia === 'cautelosa' ? gastos : estrategia === 'arriscada' ? gastos / 4 : gastos / 2;
  const sobra = conta - reserva;
  if (sobra < 1000) return ops;
  const noTesouro = emprestarAoGoverno(estrategia, e, c, rng, sobra);
  ops.push(...noTesouro);
  const resto = sobra - noTesouro.reduce((s, op) => s + (op.tipo === 'comprarTitulo' ? op.valor : 0), 0);
  if (resto >= 1000) ops.push({ tipo: 'aplicar', valor: Math.floor(estrategia === 'aleatoria' ? resto / 2 : resto) });
  return ops;
}

/**
 * A coroa dos robôs: a cautelosa fica no salário da Casa Real e, com o povo do lado (popularidade 60 ou mais), passa a
 * receber uma parte dos impostos, de onde só volta abaixo de 40; a arriscada cobra a taxa da coroa e não recua; a
 * aleatória troca de forma de vez em quando.
 */
function decidirCoroa(estrategia: Estrategia, e: EstadoVida, c: Conteudo, rng: Rng): Operacao[] {
  const onde = paisDaCoroa(e);
  if (!onde) return [];
  const forma = formaDaCoroa(e, onde);
  const pop = e.entidades['eu']!.n['popularidade'] ?? 50;
  let alvo: FormaDaCoroa = forma;
  if (estrategia === 'cautelosa') alvo = pop >= 60 ? 'impostos' : pop < 40 || forma === 'taxa' ? 'salario' : forma;
  else if (estrategia === 'arriscada') alvo = 'taxa';
  else if (aleatorio(rng) < 0.3) alvo = sortear(rng, FORMAS_DA_COROA);
  const op: Operacao = { tipo: 'coroa', forma: alvo };
  return alvo !== forma && pode(e, c, op) ? [op] : [];
}

/** Devendo no banco, vende o título que vale mais: o juro da dívida come mais do que o cupom paga. */
function venderTituloParaPagar(e: EstadoVida): Operacao[] {
  if ((e.entidades['eu']!.n['divida'] ?? 0) < 1000) return [];
  const maior = titulosDe(e).sort((a, b) => precoDoTitulo(e, b) - precoDoTitulo(e, a))[0];
  return maior ? [{ tipo: 'venderTitulo', id: maior.id }] : [];
}

/**
 * O Tesouro dos robôs. A cautelosa empresta ao governo um terço da sobra quando o título longo paga bem (o juro real
 * alto, que costuma vir com a crise) e guarda até vencer; o prazo encurta com a idade. A aleatória, de vez em quando,
 * compra um prazo sorteado ou vende um título sorteado. A arriscada prefere a bolsa.
 */
function emprestarAoGoverno(estrategia: Estrategia, e: EstadoVida, c: Conteudo, rng: Rng, sobra: number): Operacao[] {
  if (estrategia === 'cautelosa') {
    const prazo: Prazo = e.idade <= 55 ? 20 : e.idade <= 70 ? 10 : 5;
    if (taxaDoTitulo(e, prazo) < 4.8) return [];
    const op: Operacao = { tipo: 'comprarTitulo', valor: Math.floor(sobra / 3), prazo };
    return pode(e, c, op) ? [op] : [];
  }
  if (estrategia !== 'aleatoria') return [];
  const titulos = titulosDe(e);
  if (titulos.length > 0 && aleatorio(rng) < 0.15) return [{ tipo: 'venderTitulo', id: sortear(rng, titulos).id }];
  if (aleatorio(rng) >= 0.3) return [];
  const op: Operacao = { tipo: 'comprarTitulo', valor: Math.floor(sobra * (0.2 + 0.3 * aleatorio(rng))), prazo: sortear(rng, [5, 10, 20] as const) };
  return pode(e, c, op) ? [op] : [];
}

/**
 * A empresa dos robôs. A arriscada abre uma entre os 22 e os 45 anos, com
 * metade do que tem, no setor em que trabalha (ou de tecnologia), e reinveste
 * tudo; a aleatória abre de vez em quando, num setor e com um capital
 * sorteados, sorteia a retirada e às vezes vende na velhice. A cautelosa
 * vende aos 65 a empresa que a vida lhe deu.
 */
const pode = (e: EstadoVida, c: Conteudo, op: Operacao): boolean => motivoParaNaoOperar(e, c, op) === null;

/** A fama do sonho de virar estrela (`mundo.json › projetos › estrela`): a carreira que chega lá é a que o robô sonhador tenta. */
const FAMA_DO_SONHO = 60;

/**
 * Quem já sabe o que quer ser (I-511): o túnel joga algumas vidas de cada profissão, com o robô atrás dela, porque um delegado em mil vidas
 * não basta para ver as histórias de delegado. Vale só durante a vida jogada em `comVocacao`.
 */
let chamado: { carreira: string; curso?: string | undefined } | null = null;
export function comVocacao<T>(c: Conteudo, carreira: string | undefined, viver: () => T): T {
  const antes = chamado;
  const curso = c.mundo.carreiras.find((k) => k.id === carreira)?.requisitos?.curso;
  chamado = carreira ? { carreira, curso: Array.isArray(curso) ? curso[0] : typeof curso === 'string' ? curso : undefined } : null;
  try {
    return viver();
  } finally {
    chamado = antes;
  }
}

/** Vagas: a cautelosa busca estabilidade e salário, a arriscada o topo mais alto (palco, mercado), a aleatória sorteia. */
/**
 * A vocação de cada vida (0,2 a 1,8 por profissão, tirada da semente, sem mexer no sorteio): gente de verdade não escolhe
 * só pelo salário, e sem isso os robôs passavam por meia dúzia das 49 profissões.
 */
export function vocacao(semente: number, carreira: string): number {
  if (chamado) return carreira === chamado.carreira || carreira === chamado.curso ? 3 : 0.2;
  let h = (semente ^ 0x9e3779b9) >>> 0;
  for (let i = 0; i < carreira.length; i++) h = Math.imul(h ^ carreira.charCodeAt(i), 0x01000193) >>> 0;
  h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d) >>> 0;
  return 0.2 + (((h ^ (h >>> 13)) >>> 0) / 4294967296) * 1.6;
}

/** O menu Agir: a cautelosa tenta a pública de novo, a arriscada larga o curso no meio, a aleatória faz os dois. */
function decidirEstudo(estrategia: Estrategia, e: EstadoVida, c: Conteudo, rng: Rng): Operacao[] {
  if (e.idade < 17 || e.idade > 45 || estrategia === 'primeira') return [];
  const largar = { tipo: 'faculdade', acao: 'largar' } as const;
  if (e.entidades['eu']!.q['cursando']) return estrategia !== 'cautelosa' && aleatorio(rng) < 0.03 && pode(e, c, largar) ? [largar] : [];
  if (e.entidades['eu']!.q['formado'] || estrategia === 'arriscada' || aleatorio(rng) >= (estrategia === 'cautelosa' && e.idade <= 25 ? 0.15 : 0.02)) return [];
  const curso = sortear(rng, CURSOS_DA_MATRICULA.filter((x) => x.id !== 'medicina'));
  const publica = { tipo: 'faculdade', acao: 'entrar', curso: curso.id, via: chanceNaPublica(e, curso.id) >= 0.35 ? 'publica' : 'particular' } as const;
  return pode(e, c, publica) ? [publica] : [];
}

function decidirCarreira(estrategia: Estrategia, e: EstadoVida, c: Conteudo, rng: Rng): Operacao[] {
  if (e.idade < 17 || e.idade > 58) return [];
  const eu = e.entidades['eu']!;
  const atual = carreiraDe(e, c);
  const renda = eu.n['renda'] ?? 0;
  const vagas = c.mundo.carreiras.filter((k) => pode(e, c, { tipo: 'candidatar', carreira: k.id }));
  if (vagas.length === 0) return [];
  if (chamado) return atual?.id !== chamado.carreira && vagas.some((k) => k.id === chamado!.carreira) ? [{ tipo: 'candidatar', carreira: chamado.carreira }] : [];
  // Quem sonha persegue o sonho (bloco S1): com o sonho de virar estrela, tenta o palco que leva à fama do sonho, mesmo
  // ganhando menos (a porta que a vida abriu: o bar, a câmera, a várzea, o teatro).
  if (eu.q['projeto_estrela'] && (atual?.fama ?? 0) < FAMA_DO_SONHO && e.idade <= 40) {
    const palco = vagas.filter((k) => (k.fama ?? 0) >= FAMA_DO_SONHO).sort((a, b) => chanceDeEntrar(e, b) - chanceDeEntrar(e, a))[0];
    // O teste é a cada dois anos: no ano do meio, quem sonha ensaia e espera a próxima audição (bloco S2: cada
    // tentativa custa toques, e o teto de 480 precisava de folga).
    if (palco) return e.idade % 2 === 0 ? [{ tipo: 'candidatar', carreira: palco.id }] : [];
  }
  // O ofício que a época acabou de abrir (eras.ts) chama atenção: é novo, e tem mais vaga que gente.
  const daEpoca = vagas.filter((k) => 'pais.epoca' in (k.requisitos ?? {}));
  if (daEpoca.length > 0 && !atual?.fama && !('pais.epoca' in (atual?.requisitos ?? {})) && aleatorio(rng) < 0.12) return [{ tipo: 'candidatar', carreira: (aleatorio(rng) < 0.5 ? daEpoca.at(-1)! : sortear(rng, daEpoca)).id }];
  let alvo: (typeof vagas)[number] | undefined;
  if (estrategia === 'aleatoria') {
    if (aleatorio(rng) < (atual ? 0.06 : 0.25)) alvo = sortear(rng, vagas);
  } else if (estrategia === 'cautelosa') {
    if (!atual || (eu.n['nivel'] ?? 0) >= atual.cargos.length - 1) {
      const nota = (k: (typeof vagas)[number]) => chanceDeEntrar(e, k) * salarioDoCargo(k, 1) * (k.estavel ? 1.4 : 1) * vocacao(e.semente, k.id) ** 2;
      alvo = [...vagas].sort((a, b) => nota(b) - nota(a))[0];
    }
  } else if (!atual?.fama && e.idade <= 40) {
    const nota = (k: (typeof vagas)[number]) => chanceDeEntrar(e, k) * k.salario[1] * vocacao(e.semente, k.id) ** 2;
    alvo = [...vagas].sort((a, b) => nota(b) - nota(a))[0];
  }
  if (!alvo) return [];
  // Ninguém troca um emprego por outro que paga bem menos, a não ser pelo topo da carreira nova.
  if (estrategia !== 'aleatoria' && renda > 0 && salarioDoCargo(alvo, 0) < renda * 0.7 && alvo.salario[1] < renda * 3) return [];
  return [{ tipo: 'candidatar', carreira: alvo.id }];
}

/**
 * Mudar de país: a arriscada tenta cedo, onde se paga mais; a cautelosa, quando falta emprego e há acordo ou passaporte;
 * a aleatória, de vez em quando, qualquer um. E todos voltam um dia, mais ainda depois dos 60.
 */
function decidirPais(estrategia: Estrategia, e: EstadoVida, c: Conteudo, rng: Rng): Operacao | null {
  const eu = e.entidades['eu']!;
  if (moraFora(e)) {
    const volta = e.idade >= 60 ? 0.12 : estrategia === 'cautelosa' ? 0.03 : 0.05;
    const natal = eu.t['cidade_natal'];
    return aleatorio(rng) < volta && natal ? { tipo: 'mudar_cidade', cidade: natal } : null;
  }
  const quer = estrategia === 'arriscada' ? (e.idade <= 35 ? 0.02 : 0.002) : estrategia === 'cautelosa' ? ((eu.n['renda'] ?? 0) < 1 && e.idade < 45 ? 0.03 : 0.002) : e.idade < 50 ? 0.007 : 0.002;
  if (aleatorio(rng) >= quer) return null;
  let destinos = estrategia === 'aleatoria' && aleatorio(rng) < 0.4 ? c.frentes.nacoes : c.frentes.nacoes.filter((d) => d.brasileiros);
  const pat = eu.n['dinheiro'] ?? 0;
  if (estrategia !== 'aleatoria') destinos = destinos.filter((d) => vistoPara(e, d, pat).chance >= (estrategia === 'cautelosa' ? 0.7 : 0.35));
  return destinos.length > 0 ? { tipo: 'mudar_cidade', cidade: sortear(rng, destinos).cidade } : null;
}

/**
 * Mudar de cidade: a cautelosa sai por necessidade (sem emprego, ou devendo numa cidade cara) e volta para a terra
 * depois dos 60; a arriscada tenta a capital cedo; a aleatória, de vez em quando, qualquer uma.
 */
function decidirMudanca(estrategia: Estrategia, e: EstadoVida, c: Conteudo, rng: Rng): Operacao[] {
  const eu = e.entidades['eu']!;
  const lugar = e.entidades['lugar'];
  if (!lugar || e.idade > 72) return [];
  const fora = decidirPais(estrategia, e, c, rng);
  if (fora) return pode(e, c, fora) ? [fora] : [];
  if (lugar.q['exterior']) return [];
  const chance = estrategia === 'aleatoria' ? 0.015 : estrategia === 'arriscada' ? (e.idade <= 32 && !lugar.q['cidade_sp'] ? 0.04 : 0.003) : (eu.n['renda'] ?? 0) < 1 && e.idade < 60 ? 0.12 : 0.012;
  if (aleatorio(rng) >= chance) return [];
  const natal = eu.t['cidade_natal'];
  const longe = Boolean(eu.q['longe_da_terra']);
  let destinos = c.mundo.cidades;
  if (longe && natal && (e.idade >= 60 || aleatorio(rng) < 0.3)) destinos = destinos.filter((x) => x.nome === natal);
  else if (estrategia === 'arriscada') destinos = destinos.filter((x) => x.marcas.includes('capital') && (x.marcas.includes('cidade_sp') || desempregoDa(x) < (lugar.n['desemprego'] ?? 0.08)));
  else if (estrategia === 'cautelosa') destinos = destinos.filter((x) => desempregoDa(x) < (lugar.n['desemprego'] ?? 0.08) && custoDeVidaDa(x) <= (lugar.n['custo_vida'] ?? 1));
  if (destinos.length === 0) return [];
  const op: Operacao = { tipo: 'mudar_cidade', cidade: sortear(rng, destinos).nome };
  return pode(e, c, op) ? [op] : [];
}

/** Eleições: a arriscada disputa o cargo mais alto com chance razoável; a cautelosa, só o que é quase certo; a aleatória, às vezes. */
/**
 * Quem governa o país, uma reforma por ano. A cautelosa governa com as contas em ordem e o olho na década: imposto
 * médio, saúde, escola e ciência caprichadas, a defesa regular, e sobe o imposto ou corta o social quando a dívida
 * passa de 90% do PIB. A arriscada é populista: imposto baixo, programa social amplo, polícia na rua, a fronteira
 * fechada, o quartel reforçado e a ciência cortada (a conta fica para depois). A aleatória mexe numa política sorteada
 * de vez em quando.
 */
const GOVERNO_DOS_ROBOS: Record<'cautelosa' | 'arriscada', Record<Politica, number>> = {
  cautelosa: { impostos: 1, social: 1, saude: 2, educacao: 2, seguranca: 1, comercio: 1, pesquisa: 2, defesa: 1, moeda: 1, infraestrutura: 1, ambiente: 2, trabalho: 1, cultura: 2 },
  arriscada: { impostos: 0, social: 2, saude: 1, educacao: 1, seguranca: 2, comercio: 2, pesquisa: 0, defesa: 2, moeda: 2, infraestrutura: 2, ambiente: 0, trabalho: 0, cultura: 1 },
};

function decidirGoverno(estrategia: Estrategia, e: EstadoVida, c: Conteudo, rng: Rng): Operacao[] {
  if (estrategia === 'primeira' || governoAtual(e) !== 'voce') return [];
  if (estrategia === 'aleatoria') {
    if (aleatorio(rng) >= 0.35) return [];
    const op: Operacao = { tipo: 'politica', politica: sortear(rng, POLITICAS), nivel: sortear(rng, [0, 1, 2]) };
    return pode(e, c, op) ? [op] : [];
  }
  const alvo = { ...GOVERNO_DOS_ROBOS[estrategia] };
  if (estrategia === 'cautelosa' && (e.entidades['pais']?.n['divida'] ?? 0) > 90) Object.assign(alvo, { impostos: 2, social: 0 });
  const politica = POLITICAS.find((p) => nivelDe(e, p) !== alvo[p]);
  if (!politica) return [];
  const op: Operacao = { tipo: 'politica', politica, nivel: alvo[politica] };
  return pode(e, c, op) ? [op] : [];
}

/**
 * Lá fora, um ato por ano. A cautelosa assina acordo quando a relação deixa e,
 * senão, se aproxima de quem anda frio com o Brasil (abaixo de 45), para fugir
 * da sanção. A arriscada, com a popularidade baixa, rompe com quem anda mais
 * frio (a bandeira na janela rende voto agora; a sanção chega depois). A
 * aleatória faz um ato sorteado de vez em quando.
 */
function decidirDiplomacia(estrategia: Estrategia, e: EstadoVida, c: Conteudo, rng: Rng): Operacao[] {
  if (estrategia === 'primeira' || governoAtual(e) !== 'voce') return [];
  const paises = parceirosDe(e);
  if (paises.length === 0) return [];
  const ato = (p: Entidade, acao: AcaoDiplomatica): Operacao[] => {
    const op: Operacao = { tipo: 'diplomacia', parceiro: p.id as Parceiro, acao };
    return pode(e, c, op) ? [op] : [];
  };
  const maisFrio = paises.reduce((a, b) => ((b.n['relacao'] ?? 50) < (a.n['relacao'] ?? 50) ? b : a));
  if (estrategia === 'aleatoria') return aleatorio(rng) < 0.15 ? ato(sortear(rng, paises), sortear(rng, ACOES_DIPLOMATICAS)) : [];
  if (estrategia === 'cautelosa') {
    for (const p of paises) {
      const acordo = ato(p, 'acordo');
      if (acordo.length > 0) return acordo;
    }
    return (maisFrio.n['relacao'] ?? 50) < 45 ? ato(maisFrio, 'aproximar') : [];
  }
  return (e.entidades['eu']!.n['popularidade'] ?? 50) < 40 && (maisFrio.n['relacao'] ?? 50) < 50 ? ato(maisFrio, 'romper') : [];
}

/**
 * A defesa: uma encomenda por ano e o pedido de paz. A cautelosa pede a paz assim que pode e, com ameaça à vista (um
 * país que sanciona ou anda frio) e o quartel abaixo de 60, encomenda o sistema mais barato que cabe. A arriscada não
 * pede a paz (a bandeira na janela) e encomenda caças sempre que pode: o desfile rende voto. A aleatória pede a paz às
 * vezes e encomenda um sistema sorteado de vez em quando.
 */
function decidirDefesa(estrategia: Estrategia, e: EstadoVida, c: Conteudo, rng: Rng): Operacao[] {
  if (estrategia === 'primeira' || governoAtual(e) !== 'voce') return [];
  const paz: Operacao = { tipo: 'paz' };
  const cabem = c.mundo.sistemas.filter((s) => pode(e, c, { tipo: 'sistema', sistema: s.id }));
  const encomendar = (id: string): Operacao[] => [{ tipo: 'sistema', sistema: id }];
  if (estrategia === 'aleatoria') {
    if (pode(e, c, paz) && aleatorio(rng) < 0.5) return [paz];
    return cabem.length > 0 && aleatorio(rng) < 0.08 ? encomendar(sortear(rng, cabem).id) : [];
  }
  if (estrategia === 'arriscada') return cabem.some((s) => s.id === 'cacas') ? encomendar('cacas') : [];
  if (pode(e, c, paz)) return [paz];
  const ameaca = parceirosDe(e).some((x) => x.q['sancao'] || (x.n['relacao'] ?? 50) < 25);
  if (!ameaca || (e.entidades['pais']?.n['defesa'] ?? 50) >= 60 || cabem.length === 0) return [];
  return encomendar(cabem.reduce((a, b) => (b.custo < a.custo ? b : a)).id);
}

function decidirPoder(estrategia: Estrategia, e: EstadoVida, c: Conteudo, rng: Rng): Operacao[] {
  if (e.idade < 18 || estrategia === 'primeira') return [];
  const liquido = liquidoDe(e);
  const cargos = c.mundo.cargos.filter((k) => k.esfera !== 'vitalicio' && pode(e, c, { tipo: 'candidatarCargo', cargo: k.id }) && k.campanha <= liquido * 0.35);
  if (cargos.length === 0) return [];
  // Quem sonha governar o país (bloco S1) disputa mais vezes e aceita uma chance menor.
  const sonha = Boolean(e.entidades['eu']!.q['projeto_presidencia']);
  // Sem o sonho, só um robô em cinco tem gosto por política (I-450): dois em cada três viravam candidatos, e o túnel media um país de políticos.
  if (!sonha && !e.entidades['eu']!.t['cargo'] && e.semente % 5 !== 0) return [];
  const minimo = estrategia === 'cautelosa' ? (sonha ? 0.35 : 0.6) : estrategia === 'arriscada' ? (sonha ? 0.15 : 0.3) : 0;
  if (estrategia === 'aleatoria' && aleatorio(rng) >= (sonha ? 0.4 : 0.12)) return [];
  const bons = cargos.filter((k) => chanceDeEleicao(e, c, k) >= minimo).sort((a, b) => b.poder - a.poder);
  const alvo = estrategia === 'aleatoria' ? (bons.length ? sortear(rng, bons) : undefined) : bons[0];
  return alvo ? [{ tipo: 'candidatarCargo', cargo: alvo.id }] : [];
}

/**
 * Dívida atrasada: a cautelosa renegocia assim que o banco aceita; a aleatória, às vezes; a arriscada espera a dívida
 * caducar (cinco anos de nome sujo, sem crédito novo nem financiamento).
 */
/** O que cada jeito de jogar quer da vida, na ordem: a cautelosa quer segurança; a arriscada, o negócio e o milhão. */
const PROJETOS_DA_ESTRATEGIA: Partial<Record<Estrategia, readonly string[]>> = {
  cautelosa: ['sair_das_dividas', 'casa_propria', 'cuidar_da_saude', 'reparar_relacao', 'diploma', 'casar', 'ter_um_filho', 'primeiro_milhao', 'negocio_proprio'],
  arriscada: ['negocio_proprio', 'primeiro_milhao', 'casa_propria', 'sair_das_dividas', 'ter_um_filho'],
};

/** O que o robô acha que dá para fazer, olhando o bolso e a vida (quem joga também olha antes de pôr na cabeça). */
function plausivel(e: EstadoVida, id: string): boolean {
  const eu = e.entidades['eu']!;
  const patrimonio = patrimonioDe(eu);
  if (id === 'primeiro_milhao') return patrimonio >= 100_000;
  if (id === 'casa_propria') return patrimonio >= 15_000;
  if (id === 'negocio_proprio') return patrimonio >= 10_000;
  if (id === 'ter_um_filho' || id === 'casar') return (eu.q['namoro']?.v ?? 0) > 0;
  if (id === 'diploma') return e.idade <= 45;
  return true;
}

/**
 * Os projetos do robô: com lugar livre, a cautelosa e a arriscada começam um dos três primeiros da sua lista que fazem
 * sentido e são plausíveis (uma vez a cada cinco anos, em média); a aleatória sorteia qualquer um, e às vezes desiste de
 * um. Ninguém começa de novo um projeto que já teve nesta vida.
 */
function decidirProjetos(estrategia: Estrategia, e: EstadoVida, c: Conteudo, rng: Rng): Operacao[] {
  const ativos = projetosAtivos(e, c);
  if (estrategia === 'aleatoria' && ativos.length > 0 && aleatorio(rng) < 0.05) return [{ tipo: 'desistir_projeto', id: sortear(rng, ativos).def.id }];
  // Os sonhos (bloco S1) não contam: quem sonha também põe na cabeça a casa própria e o diploma.
  if (ativos.filter((p) => !p.def.sonho).length >= 2 || aleatorio(rng) >= 0.2) return [];
  const jaTeve = new Set(e.historico.filter((h) => h.ref === 'projeto:comecar_projeto').flatMap((h) => (h.mudancas ?? []).filter((m) => m.c.startsWith('eu.projeto_')).map((m) => m.c.slice('eu.projeto_'.length))));
  const possiveis = projetosPossiveis(e, c).filter((p) => !jaTeve.has(p.def.id) && plausivel(e, p.def.id));
  if (possiveis.length === 0) return [];
  // Cada jeito tem as suas preferências, mas não uma fila: sorteia entre as três primeiras que dão (vidas iguais demais
  // perseguiam a mesma sequência de planos).
  const ordem = PROJETOS_DA_ESTRATEGIA[estrategia];
  const preferidos = ordem ? ordem.flatMap((id) => possiveis.filter((x) => x.def.id === id)).slice(0, 3) : possiveis;
  const p = preferidos.length > 0 ? sortear(rng, preferidos) : undefined;
  if (!p) return [];
  const op: Operacao = { tipo: 'comecar_projeto', id: p.def.id, ...(p.com ? { com: p.com } : {}) };
  return pode(e, c, op) ? [op] : [];
}

/** O que ajuda nos projetos de pé, nas etapas que faltam: os verbos e as ações (o robô dá preferência a elas). */
function oQueAjuda(e: EstadoVida, c: Conteudo): Set<string> {
  const ajuda = new Set<string>();
  for (const p of projetosAtivos(e, c)) for (const x of etapasDe(e, p)) if (!x.feita) for (const a of x.ajuda) ajuda.add(a);
  return ajuda;
}

function decidirDividas(estrategia: Estrategia, e: EstadoVida, c: Conteudo, rng: Rng): Operacao[] {
  const ops: Operacao[] = [];
  const op: Operacao = { tipo: 'renegociar' };
  if (estrategia !== 'arriscada' && pode(e, c, op) && (estrategia === 'cautelosa' || aleatorio(rng) < 0.3)) ops.push(op);
  // Quem deve a alguém da família e tem o dobro na conta paga de uma vez (a cautelosa sempre; a aleatória, às vezes).
  if (estrategia === 'cautelosa' || estrategia === 'aleatoria') {
    const conta = Math.max(0, e.entidades['eu']!.n['dinheiro'] ?? 0);
    for (const ct of promissoriasDe(e)) {
      if (devedorDe(e, ct) !== 'eu' || conta < 2 * (ct.n['saldo'] ?? 0)) continue;
      const quitar: Operacao = { tipo: 'quitar_promissoria', id: ct.id };
      if ((estrategia === 'cautelosa' || aleatorio(rng) < 0.2) && pode(e, c, quitar)) ops.push(quitar);
    }
  }
  return ops;
}

/** O imóvel de morar mais caro que dá para financiar agora (a entrada na mão, a parcela até 40% da renda, o nome limpo). */
function casaFinanciavel(e: EstadoVida, c: Conteudo): string | undefined {
  if (moradiaDe(e)) return undefined;
  return c.mundo.bens.filter((b) => b.categoria === 'moradia' && b.financiavel && pode(e, c, { tipo: 'comprar', item: b.id, financiar: true })).sort((a, b) => b.preco - a.preco)[0]?.id;
}

/**
 * Bens: a cautelosa compra casa e carro quando sobra, sempre à vista; a arriscada financia a casa assim que a parcela
 * cabe e compra o mais caro que cabe num quinto do que tem; a aleatória, de vez em quando, à vista ou financiado.
 */
/** O lugar no mundo (o sonho do bloco S2), do maior para o menor. */
const LUGARES_NO_MUNDO = ['fazenda', 'casa_de_praia', 'sitio'] as const;

function decidirBens(estrategia: Estrategia, e: EstadoVida, c: Conteudo, rng: Rng): Operacao[] {
  if (e.idade < 20 || estrategia === 'primeira') return [];
  const liquido = liquidoDe(e);
  const tem = new Set(bensDe(e).map((b) => defDoBem(c, b)?.marca));
  const compra = (item: string): Operacao[] => (pode(e, c, { tipo: 'comprar', item }) ? [{ tipo: 'comprar', item }] : []);
  const financia = (item: string): Operacao[] => [{ tipo: 'comprar', item, financiar: true }];
  // Quem sonha com o lugar no mundo (bloco S2) compra o maior que cabe no bolso, com folga: a fazenda, a casa de praia
  // ou o sítio.
  if (e.entidades['eu']!.q['projeto_lugar_no_mundo']) {
    const lugar = LUGARES_NO_MUNDO.map((id) => defBem(c, id)).find((b) => b && b.preco * 1.2 <= liquido && pode(e, c, { tipo: 'comprar', item: b.id }));
    if (lugar) return [{ tipo: 'comprar', item: lugar.id }];
  }
  if (estrategia === 'cautelosa') {
    if (!moradiaDe(e)) {
      const casa = c.mundo.bens.filter((b) => b.categoria === 'moradia' && b.preco * 1.3 <= liquido).sort((a, b) => b.preco - a.preco)[0];
      if (casa) return compra(casa.id);
    }
    if (!tem.has('carro') && liquido >= (defBem(c, 'carro_popular')?.preco ?? 80000) * 4) return compra('carro_popular');
    if (e.idade % 5 === 0) {
      const renda = c.mundo.bens.filter((b) => b.categoria === 'imovel' && b.preco * 3 <= liquido).sort((a, b) => b.preco - a.preco)[0];
      if (renda) return compra(renda.id);
    }
    return [];
  }
  if (estrategia === 'arriscada') {
    const casa = e.idade >= 25 && e.idade <= 50 ? casaFinanciavel(e, c) : undefined;
    if (casa) return financia(casa);
    if (e.idade % 2 !== 0) return [];
    const item = c.mundo.bens.filter((b) => b.preco <= liquido * 0.2 && !tem.has(b.marca)).sort((a, b) => b.preco - a.preco)[0];
    return item ? compra(item.id) : [];
  }
  if (aleatorio(rng) >= 0.1) return [];
  const casa = casaFinanciavel(e, c);
  const opcoes: Operacao[] = [...c.mundo.bens.filter((b) => b.preco <= liquido * 0.3).map((b): Operacao => ({ tipo: 'comprar', item: b.id })), ...(casa ? financia(casa) : [])];
  if (opcoes.length === 0) return [];
  const op = sortear(rng, opcoes);
  return pode(e, c, op) ? [op] : [];
}

/**
 * As ações livres (I-540), de vez em quando, como quem joga: a cautelosa quase não apronta (e só o que é ousado ou
 * engraçado, pela opção mais mansa), a arriscada vai no errado e no arriscado (pela primeira opção, a mais atirada) e a
 * aleatória em qualquer uma. Sorteia de um ramo da idade: as outras decisões do robô não saem do lugar.
 */
function decidirLivre(estrategia: Estrategia, e: EstadoVida, c: Conteudo, rng: Rng): Operacao[] {
  if (e.idade < 7) return [];
  const r = ramo(rng, `livre${e.idade}`);
  if (aleatorio(r) >= (estrategia === 'cautelosa' ? 0.025 : 0.06)) return [];
  const gosto = estrategia === 'cautelosa' ? ['ousada', 'engracada'] : estrategia === 'arriscada' ? ['errada', 'arriscada'] : null;
  const lista = c.jogadas.filter((s) => s.livre && (!gosto || gosto.includes(s.livre)) && elegivel(s, e, undefined));
  if (lista.length === 0) return [];
  const s = sortear(r, lista);
  const livres = opcoesDe(e, s, undefined)
    .map((o, i) => ({ i, livre: o.disponivel }))
    .filter((x) => x.livre);
  if (livres.length === 0) return [];
  const alvo = estrategia === 'cautelosa' ? livres[livres.length - 1]! : estrategia === 'arriscada' ? livres[0]! : sortear(r, livres);
  return [{ tipo: 'jogada', id: s.id, escolha: alvo.i }];
}

/**
 * Brincar de deus: a cautelosa, de vez em quando, faz a jogada mais barata que
 * cabe em 8% do que tem; a arriscada, a mais cara que cabe em 35%; a aleatória
 * sorteia qualquer uma que caiba na metade (inclusive as de graça).
 */
function decidirJogada(estrategia: Estrategia, e: EstadoVida, c: Conteudo, rng: Rng): Operacao[] {
  // Quem não tem nem R$ 20 milhões na mão nem abre a seção (e não gasta sorteio: as vidas comuns ficam iguais).
  if (e.idade < 20 || liquidoDe(e) < 2e7) return [];
  const chance = estrategia === 'cautelosa' ? 0.12 : estrategia === 'arriscada' ? 0.3 : 0.25;
  if (aleatorio(rng) >= chance) return [];
  const teto = liquidoDe(e) * (estrategia === 'cautelosa' ? 0.08 : estrategia === 'arriscada' ? 0.35 : 0.5);
  const jogadas = jogadasDe(e, c)
    .filter((j) => !ehDaEmpresa(j.s) && !ehDoPoder(j.s))
    .map((j) =>
      j.opcoes.map((o, i) => ({ id: j.s.id, i, custo: j.custos[i]!, livre: o.disponivel })).filter((x) => x.livre && x.custo <= teto && (x.custo > 0 || estrategia === 'aleatoria')),
    )
    .filter((opcoes) => opcoes.length > 0);
  if (jogadas.length === 0) return [];
  // Como quem joga: escolhe o que fazer (qualquer jogada que caiba no bolso) e, dentro dela, a opção do seu jeito:
  // a cautelosa a mais barata, a arriscada a mais cara, a aleatória qualquer uma.
  const opcoes = sortear(rng, jogadas);
  const alvo =
    estrategia === 'aleatoria'
      ? sortear(rng, opcoes)
      : [...opcoes].sort((a, b) => (estrategia === 'arriscada' ? b.custo - a.custo : a.custo - b.custo))[0]!;
  return [{ tipo: 'jogada', id: alvo.id, escolha: alvo.i }];
}

/**
 * O poder que não passa pela urna (as jogadas da folha Carreira e poder: ficar no poder, tomar o poder, restaurar a
 * coroa), para quem pode, uma vez a cada dez anos (a arriscada, a cada quatro): a cautelosa recusa (a última opção, a
 * que devolve o poder), a arriscada tenta a primeira que cabe no bolso (a mais ousada) e a aleatória sorteia. Quem
 * governa só pensa em ficar quando o mandato está acabando.
 */
function decidirGolpe(estrategia: Estrategia, e: EstadoVida, c: Conteudo, rng: Rng): Operacao[] {
  const eu = e.entidades['eu']!;
  // Sem cargo de presidente, sem influência nem fama, nem abre a seção (e não gasta sorteio: as vidas comuns ficam iguais).
  const presidente = eu.t['cargo'] === 'presidente';
  if (e.idade < 30 || (!presidente && (eu.n['influencia'] ?? 0) < 60 && (eu.n['fama'] ?? 0) < 50)) return [];
  if (presidente && (eu.n['mandato'] ?? 0) > 1) return [];
  if (aleatorio(rng) >= (estrategia === 'arriscada' ? 0.25 : 0.1)) return [];
  // Só as do poder, e só a sorteada monta as opções (a folha inteira monta o texto de todas).
  const jogadas = c.jogadas.filter((s) => ehDoPoder(s) && elegivel(s, e, undefined));
  if (jogadas.length === 0) return [];
  const s = sortear(rng, jogadas);
  const teto = liquidoDe(e) * 0.35;
  const livres = opcoesDe(e, s, undefined)
    .map((o, i) => ({ i, livre: o.disponivel && custoDaEscolha(s.escolhas![i]!) <= teto }))
    .filter((x) => x.livre);
  if (livres.length === 0) return [];
  const alvo = estrategia === 'cautelosa' ? livres[livres.length - 1]! : estrategia === 'arriscada' ? livres[0]! : sortear(rng, livres);
  return [{ tipo: 'jogada', id: s.id, escolha: alvo.i }];
}

/** O quanto a opção mexe na dependência da empresa (negativo é delegar). */
function deltaDependencia(e: EstadoVida, esc: Escolha | undefined): number {
  const v = (esc?.efeitos as Record<string, unknown> | undefined)?.['empresa.dependencia'];
  if (typeof v === 'number') return v;
  if (v && typeof v === 'object' && 'definir' in v) return Number((v as { definir: unknown }).definir) - (empresaDe(e)?.n['dependencia'] ?? 0);
  return 0;
}

/**
 * Quem manda na empresa (as jogadas da seção Empresa), em um ano a cada cinco
 * para quem tem uma de R$ 15 milhões: a cautelosa delega (a empresa sobrevive
 * a ela); a arriscada quer crescer, então centraliza enquanto a empresa é
 * pequena (o talento pesa mais) e delega quando ela passa de R$ 100 milhões
 * (a mesa do dono vira o freio); a aleatória sorteia.
 */
function decidirQuemManda(estrategia: Estrategia, e: EstadoVida, c: Conteudo, rng: Rng): Operacao[] {
  if (e.idade < 22 || (empresaDe(e)?.n['valor'] ?? 0) < 1.5e7) return [];
  if (aleatorio(rng) >= 0.2) return [];
  const teto = liquidoDe(e) * 0.2;
  const opcoes = jogadasDe(e, c)
    .filter((j) => ehDaEmpresa(j.s))
    .flatMap((j) => j.opcoes.map((o, i) => ({ id: j.s.id, i, livre: o.disponivel && j.custos[i]! <= teto, delta: deltaDependencia(e, j.s.escolhas?.[i]) })))
    .filter((x) => x.livre);
  if (opcoes.length === 0) return [];
  const centralizar = estrategia === 'arriscada' && (empresaDe(e)?.n['valor'] ?? 0) < 1e8;
  const alvo = estrategia === 'aleatoria' ? sortear(rng, opcoes) : [...opcoes].sort((a, b) => (centralizar ? b.delta - a.delta : a.delta - b.delta))[0]!;
  return [{ tipo: 'jogada', id: alvo.id, escolha: alvo.i }];
}

/**
 * O grupo dos robôs (uma decisão que mexe nele por ano, porque fundir e
 * vender mudam as empresas de lugar). A arriscada compra concorrentes quando
 * o dinheiro dá, leva para a bolsa na economia aquecida e, quando a primeira
 * passa de R$ 20 milhões, abre uma segunda em outro ramo; a aleatória faz um
 * pouco de tudo, raramente (é ela quem funde); a cautelosa vende tudo aos 65.
 */
/**
 * Tocar o negócio de cada empresa (negocio.ts), pelo jeito de cada robô, só quando a conta pede (cada decisão custa
 * toques): a cautelosa cresce devagar quando sobra pedido, corta quando sobra estrutura, paga dividendo e investe 3%;
 * a arriscada cresce na frente da fila, investe 8%, cobra premium quando a qualidade deixa e abre mercado lá fora; a
 * aleatória mexe de vez em quando.
 */
/** O dono da concorrente disse não à compra nos últimos três anos (o livro guarda a recusa)? */
function donoRecusou(e: EstadoVida): boolean {
  for (let i = e.historico.length - 1; i >= 0 && e.historico[i]!.ano > e.ano - 3; i--) {
    const h = e.historico[i]!;
    if (h.ref === 'empresa:adquirir' && h.texto.includes('não quis vender')) return true;
  }
  return false;
}

/** Quem joga recusou neste ano a proposta do gestor (a escolha está no livro)? */
function recusouOGestor(e: EstadoVida): boolean {
  for (let i = e.historico.length - 1; i >= 0 && e.historico[i]!.ano === e.ano; i--) {
    const h = e.historico[i]!;
    if (h.ref === PROPOSTA && h.escolha?.indice === ESCOLHA_RECUSAR) return true;
  }
  return false;
}

function gerirNegocio(estrategia: Estrategia, e: EstadoVida, c: Conteudo, rng: Rng): Operacao[] {
  const ops: Operacao[] = [];
  for (const emp of empresasDe(e)) {
    if (emp.n['capacidade'] === undefined) continue;
    // Quem tem gestor deixa a empresa de perto com ele: as jogadas chegam como proposta (bloco H6). Quem recusou a do ano
    // faz do seu jeito, no mesmo ano: o túnel compara o jeito do gestor com o de quem joga, e não com ficar parado.
    const doGestor = emp.id === 'empresa' && e.entidades['gestor'] !== undefined;
    const doSeuJeito = doGestor && recusouOGestor(e);
    if (doGestor && !doSeuJeito) continue;
    const primeiroAno = e.ano - (emp.nascimento ?? e.ano) <= 1;
    // Quem joga com método revê o negócio de dois em dois anos (no começo, todo ano).
    if (estrategia !== 'aleatoria' && !primeiroAno && !doSeuJeito && e.idade % 2 !== 0) continue;
    ops.push(...jogadasDoNegocio(estrategia, e, c, emp, rng, (op) => pode(e, c, op)));
  }
  return ops;
}

function decidirEmpresa(estrategia: Estrategia, e: EstadoVida, c: Conteudo, rng: Rng): Operacao[] {
  const emp = empresaDe(e);
  const liquido = liquidoDe(e);
  const idade = e.idade;
  const setores = setoresDeEmpresa(c).map((s) => s.id);
  // Quem é cauteloso e junta patrimônio entrega os bens e os investimentos a uma gestora própria (I-310).
  if (estrategia === 'cautelosa' && idade >= 35 && idade <= 60 && liquido >= 3_000_000 && pode(e, c, { tipo: 'gestora', acao: 'abrir', valor: 30_000 })) return [{ tipo: 'gestora', acao: 'abrir', valor: 30_000 }];
  if (!emp) {
    if (estrategia === 'arriscada' && idade >= 22 && idade <= 45 && liquido >= 20000) {
      const setor = e.entidades['eu']!.t['setor'] ?? '';
      return [{ tipo: 'abrir', setor: setores.includes(setor) ? setor : 'tecnologia', valor: Math.floor(liquido * 0.5) }];
    }
    if (estrategia === 'aleatoria' && idade >= 20 && idade <= 55 && liquido >= 25000 && aleatorio(rng) < 0.04) {
      return [{ tipo: 'abrir', setor: sortear(rng, setores), valor: Math.floor(liquido * (0.2 + 0.4 * aleatorio(rng))) }];
    }
    // Quem sonha com o império (bloco S1) abre a empresa, qualquer que seja o jeito.
    if (e.entidades['eu']!.q['projeto_imperio'] && idade >= 20 && idade <= 50 && liquido >= 15000) {
      const setor = e.entidades['eu']!.t['setor'] ?? '';
      return [{ tipo: 'abrir', setor: setores.includes(setor) ? setor : sortear(rng, setores), valor: Math.floor(liquido * 0.4) }];
    }
    return [];
  }
  const grupo = empresasDe(e);
  const outras = grupo.filter((x) => x.id !== emp.id);
  if (estrategia === 'cautelosa') {
    // Sem a maioria na bolsa, recompra o controle quando cabe no bolso (bloco H7).
    const semMaioria = idade < 65 ? grupo.find((x) => pode(e, c, { tipo: 'recomprar', empresa: x.id })) : undefined;
    if (semMaioria) return [{ tipo: 'recomprar', empresa: semMaioria.id }];
    // As outras primeiro: vender a que toca põe outra no lugar dela.
    return idade >= 65 ? [...grupo].reverse().map((x) => ({ tipo: 'vender', empresa: x.id }) as Operacao) : [];
  }
  if (estrategia === 'aleatoria') {
    if (e.ano - (emp.nascimento ?? e.ano) === 1) {
      const fracao = sortear(rng, RETIRADAS);
      return fracao !== (emp.n['retirada'] ?? 0) ? [{ tipo: 'retirada', fracao }] : [];
    }
    if (idade >= 60 && aleatorio(rng) < 0.05) return [{ tipo: 'vender' }];
    const sorte = aleatorio(rng);
    if (sorte < 0.02 && idade <= 60 && liquido >= 50000) return [{ tipo: 'abrir', setor: sortear(rng, setores), valor: Math.floor(liquido * (0.2 + 0.3 * aleatorio(rng))) }];
    if (sorte < 0.04 && outras.length > 0) return [{ tipo: 'fundir', empresa: emp.id, com: sortear(rng, outras).id }];
    if (sorte < 0.07) {
      const bolsa = grupo.find((x) => pode(e, c, { tipo: 'abrirCapital', empresa: x.id }));
      return bolsa ? [{ tipo: 'abrirCapital', empresa: bolsa.id }] : [];
    }
    if (sorte < 0.09) {
      const com = grupo.find((x) => (x.n['subsidiarias'] ?? 0) > 0);
      return com ? [{ tipo: 'venderSubsidiaria', empresa: com.id }] : [];
    }
    if (sorte < 0.11 && outras.length > 0) return [{ tipo: 'cuidar', empresa: sortear(rng, outras).id }];
    // Na bolsa, quem joga sem plano também emite ações, tenta a concorrente sem pedir e recompra a maioria (I-438).
    for (const [ate, tipo] of [[0.19, 'emitir'], [0.31, 'opa'], [0.35, 'recomprar']] as const) {
      if (sorte < 0.11 || sorte >= ate) continue;
      const listada = grupo.find((x) => x.q['na_bolsa'] && pode(e, c, { tipo, empresa: x.id }));
      return listada ? [{ tipo, empresa: listada.id }] : [];
    }
    return [];
  }
  if (estrategia !== 'arriscada') return [];
  // Na bolsa (bloco H7), a arriscada não pede: vai pela oferta hostil quando os acionistas tendem a vender (e com menos ainda, se o dono já disse não).
  // O caixa da empresa também paga (a regra já deixava), e um risco de perder a oferta não segura quem é arriscado (I-438).
  const listada = grupo.find((x) => x.q['na_bolsa'] && pode(e, c, { tipo: 'opa', empresa: x.id }) && custoDaOpa(e, x.id) <= (liquido + caixaSolto(e, x)) * 0.5 && chanceDaOpa(e, c, x.id) >= (donoRecusou(e) ? 0.35 : 0.45));
  if (listada) return [{ tipo: 'opa', empresa: listada.id }];
  // Compra a concorrente quando ela sai perto do preço justo ou abaixo (a baixa do setor, a rival fraca).
  if (pode(e, c, { tipo: 'adquirir' }) && custoDaAquisicao(e) <= liquido * 0.5 && precoDaAquisicao(e) <= 1.15) return [{ tipo: 'adquirir' }];
  // Na bolsa, com mais pedido que estrutura ou com a economia em alta, emite ações em vez de esperar o caixa (bloco H7): é
  // quem perde a maioria, e quem recebe a oferta de fora.
  const emissora = grupo.find((x) => x.q['na_bolsa'] && ((x.n['ocupacao'] ?? 1) > 1.1 || momentoDoPais(e).id === 'expansao') && pode(e, c, { tipo: 'emitir', empresa: x.id }));
  if (emissora) return [{ tipo: 'emitir', empresa: emissora.id }];
  if (momentoDoPais(e).id === 'expansao') {
    const bolsa = grupo.find((x) => pode(e, c, { tipo: 'abrirCapital', empresa: x.id }));
    if (bolsa) return [{ tipo: 'abrirCapital', empresa: bolsa.id }];
  }
  // A holding e a dupla do valor (I-181): com a empresa de R$ 50 milhões, a arriscada cria a holding, põe a empresa
  // nela e contrata a dupla, um passo por ano, para o túnel passar pela estrutura inteira. Só a partir dos 45: antes
  // disso, a empresa de perto é dela direto, e as histórias da bolsa (a oferta contra quem perdeu a maioria) acontecem.
  const holding = grupo.find((x) => x.q['holding'] && donaDe(x) === 'eu');
  if (!holding && (emp.n['valor'] ?? 0) >= 5e7 && liquido >= 3e6 && idade >= 45 && idade <= 60) {
    const op: Operacao = { tipo: 'criarHolding', valor: Math.floor(liquido * 0.5) };
    if (pode(e, c, op)) return [op];
  }
  if (holding) {
    const direta = grupo.find((x) => !x.q['holding'] && pode(e, c, { tipo: 'paraAHolding', empresa: x.id, holding: holding.id }));
    if (direta) return [{ tipo: 'paraAHolding', empresa: direta.id, holding: holding.id }];
    if (pode(e, c, { tipo: 'dupla', holding: holding.id, contratar: true })) return [{ tipo: 'dupla', holding: holding.id, contratar: true }];
  }
  if (grupo.length < 2 && idade <= 55 && (emp.n['valor'] ?? 0) >= 2e7 && liquido >= 1e6) {
    const ramo = setores.find((s) => s !== emp.t['setor']) ?? 'tecnologia';
    return [{ tipo: 'abrir', setor: ramo, valor: Math.floor(liquido * 0.4) }];
  }
  // O grupo de verdade (missão Capitalismo vivo): com duas empresas, a que não é tocada de perto vai para o conselho,
  // com o mandato arrojado; com fila de pedidos e caixa, a de perto cresce numa unidade em outra cidade (a mais barata).
  const outra = grupo.find((x) => x.id !== emp.id && !x.q['holding'] && x.n['capacidade'] !== undefined && pode(e, c, { tipo: 'governanca', empresa: x.id, autonomia: 'delegada', mandato: 'arrojado' }));
  if (outra && (outra.t['autonomia'] ?? 'manual') === 'manual') return [{ tipo: 'governanca', empresa: outra.id, autonomia: 'delegada', mandato: 'arrojado' }];
  // O grupo no mundo (I-166): com a empresa grande, uma filial no país de fora de melhor relação, uma vez.
  if ((emp.n['valor'] ?? 0) >= 1e8 && !grupo.some((x) => x.t['pais']) && aleatorio(rng) < 0.15) {
    const pais = [...PARCEIROS].filter((p) => !e.entidades[p]?.q['sancao']).sort((a, b) => (e.entidades[b]?.n['relacao'] ?? 0) - (e.entidades[a]?.n['relacao'] ?? 0))[0];
    if (pais) {
      const op: Operacao = { tipo: 'fundarSubsidiaria', controladora: emp.id, setor: emp.t['setor'] ?? 'comercio', valor: Math.max(1_000_000, Math.round((emp.n['caixa'] ?? 0) * 0.3)), pais };
      if (pode(e, c, op)) return [op];
    }
  }
  if ((emp.n['ocupacao'] ?? 1) > 1.2 && (emp.n['valor'] ?? 0) >= 2e7 && aleatorio(rng) < 0.3) {
    const interior = c.mundo.cidades.find((x) => x.marcas.includes('interior') && x.nome !== e.entidades['lugar']?.nome)?.nome;
    const op: Operacao = { tipo: 'construirUnidade', empresa: emp.id, forma: formaQueProduz(c, emp), cidade: interior ?? 'Campinas', fracao: 0.25 };
    if (interior && pode(e, c, op)) return [op];
  }
  return [];
}

// ---------------------------------------------------------------- análise de dilemas

interface Vetor {
  saude: number;
  felicidade: number;
  inteligencia: number;
  aparencia: number;
  dinheiro: number;
  morte: number;
  risco: number;
  marcas: string;
}

function vetorDe(esc: Escolha, e: EstadoVida, c: Conteudo): Vetor {
  const desfechos = esc.teste
    ? [
        { p: chanceDeSucesso(esc.teste, e), r: esc.sucesso },
        { p: 1 - chanceDeSucesso(esc.teste, e), r: esc.fracasso },
      ]
    : [{ p: 1, r: esc.resultado }];
  const v: Vetor = { saude: 0, felicidade: 0, inteligencia: 0, aparencia: 0, dinheiro: 0, morte: 0, risco: 0, marcas: '' };
  const marcas = new Set<string>();
  for (const { p, r } of desfechos) {
    for (const ef of [esc.efeitos, r?.efeitos]) {
      if (!ef) continue;
      v.saude += p * (ef.saude ?? 0);
      v.felicidade += p * (ef.felicidade ?? 0);
      v.inteligencia += p * (ef.inteligencia ?? 0);
      v.aparencia += p * (ef.aparencia ?? 0);
      const so: Record<string, unknown> = {};
      for (const k of ['dinheiro', 'investir', 'realocar', 'venderTitulos', 'comprarTitulo', 'divida', 'renda', 'custo', 'custoDoPatrimonio', 'rendaFator', 'custoFator', 'patrimonioFator', 'abrirEmpresa', 'empresaFator', 'venderEmpresa', 'fecharEmpresa', 'rodada'] as const) {
        if (ef[k] !== undefined) so[k] = ef[k];
      }
      v.dinheiro += p * valorEfeitos(so as Efeitos, e, c);
      if (ef.morte) v.morte += p;
      const outros = Object.keys(ef).filter((k) => k.includes('.')).map((k) => `${k}=${String(ef[k])}`);
      for (const m of [...(ef.marcas ?? []), ...(ef.removerMarcas ?? []).map((x) => `-${x}`), ...(ef.agendar ?? []).map((a) => `>${a.evento}`), ...outros]) marcas.add(m);
      if (ef.transferir) marcas.add(`$${ef.transferir.de}>${ef.transferir.para}`);
      // Aproximar quem cuida é laço, como `mae.vinculo`: a pessoa é que muda com a casa.
      if (ef.quemCuida) marcas.add(`mae.vinculo=${ef.quemCuida}`);
      // Começar um sonho (bloco S1) é uma consequência própria, como ganhar uma qualidade: sonhos diferentes não se comparam.
      if (ef.mudarCidade) marcas.add(`~cidade:${ef.mudarCidade}`);
      if (ef.sonhar) marcas.add(`~${ef.sonhar}`);
      if (ef.bairro) marcas.add(`~bairro:${ef.bairro}`);
      if (ef.van) marcas.add('~van');
      if (ef.legado) marcas.add(`~legado:${ef.legado.id}:${ef.legado.via}`);
      // Passar o sonho adiante (bloco S3) também: quem herda começa a vida com ele.
      if (ef.passarSonho) marcas.add('~passar');
      if (ef.largarSonhoHerdado) marcas.add('~largar');
    }
  }
  v.risco = avaliarEscolha(esc, e, c).risco;
  v.marcas = [...marcas].sort().join(',');
  return v;
}

const DIMENSOES = ['saude', 'felicidade', 'inteligencia', 'aparencia', 'dinheiro'] as const;

function domina(a: Vetor, b: Vetor): boolean {
  if (a.marcas !== b.marcas) return false;
  let melhorEmAlgo = a.risco < b.risco - 1e-9 || a.morte < b.morte - 1e-9;
  if (a.risco > b.risco + 1e-9 || a.morte > b.morte + 1e-9) return false;
  for (const d of DIMENSOES) {
    if (a[d] < b[d] - 1e-9) return false;
    if (a[d] > b[d] + 1e-9) melhorEmAlgo = true;
  }
  return melhorEmAlgo;
}

/**
 * Os três bolsos de adulto em que os dilemas se medem: a mesma escolha pesa diferente com R$ 1 mil, R$ 10 mil ou
 * R$ 50 milhões na conta (dinheiro e renda por ano em reais de hoje). Criança não tem bolso: vale o mesmo nos três.
 */
export const BOLSOS = {
  pobre: { dinheiro: 1_000, renda: 18_000, custo: 15_000 },
  tipico: { dinheiro: 10_000, renda: 30_000, custo: 18_000 },
  rico: { dinheiro: 50_000_000, renda: 600_000, custo: 120_000 },
} as const;
export type Bolso = keyof typeof BOLSOS;
export const NOMES_DOS_BOLSOS = Object.keys(BOLSOS) as Bolso[];

/** A empresa típica de quem tem uma, para medir os storylets que pedem empresa: R$ 1 milhão, inteira de quem joga. */
export const EMPRESA_TIPICA = 1_000_000;

/** Um estado típico para a idade de um storylet (atributos médios daquela fase), no bolso dado. */
export function estadoTipico(base: EstadoVida, idade: number, bolso: Bolso = 'tipico'): EstadoVida {
  const e = structuredClone(base);
  e.idade = idade;
  e.ano = e.anoNascimento + idade;
  const crianca = idade < 18;
  const n = e.entidades['eu']!.n;
  const b = BOLSOS[bolso];
  Object.assign(n, {
    saude: crianca ? 85 : idade < 60 ? 65 : 45,
    felicidade: 60,
    inteligencia: crianca ? 30 + idade * 1.5 : 55,
    aparencia: 50,
    renda: crianca ? 0 : b.renda,
    custo: crianca ? 0 : b.custo,
    dinheiro: crianca ? 0 : b.dinheiro,
    divida: 0,
  });
  return e;
}

/** O storylet só acontece com empresa: alguma condição lê a empresa de quem joga (e não pede que ela falte). */
export function pedeEmpresa(s: Storylet): boolean {
  const cond = s.condicoes;
  if (!cond) return false;
  const daEmpresa = (m: string): boolean => m.startsWith('empresa.');
  if ((cond.marcas ?? []).some(daEmpresa) || (cond.algumaMarca ?? []).some(daEmpresa) || (cond.marcaHa ?? []).some((x) => daEmpresa(x.marca))) return true;
  return Object.entries(cond).some(([k, v]) => (k === 'empresas' || daEmpresa(k)) && v !== false);
}

/** O título típico de quem tem um, para medir os storylets que pedem título: R$ 20 mil a 5% ao ano, com 15 anos pela frente. */
export const TITULO_TIPICO = { valor: 20_000, taxa: 5, anos: 15 } as const;

/** O storylet só acontece com título do Tesouro: alguma condição pede que quem joga tenha emprestado ao governo. */
export function pedeTitulos(s: Storylet): boolean {
  const v = s.condicoes?.['titulos' as keyof NonNullable<Storylet['condicoes']>] as { min?: number } | undefined;
  return v !== undefined && (v.min ?? 0) > 0;
}

/**
 * O estado em que um dilema se mede: o estado típico da idade, no bolso dado, e, se o storylet pede empresa ou
 * título, com a empresa típica ou o título típico (sem eles, a régua dava zero a tudo o que mexe neles).
 */
export function estadoDoDilema(c: Conteudo, base: EstadoVida, s: Storylet, idade: number, bolso: Bolso = 'tipico'): EstadoVida {
  const e = estadoTipico(base, idade, bolso);
  if (pedeEmpresa(s)) abrirPorEfeito(e, c, [], { setor: 'comercio', valor: EMPRESA_TIPICA }, undefined, 0);
  if (pedeTitulos(s)) {
    const t = TITULO_TIPICO;
    e.entidades['tit0'] = { id: 'tit0', tipo: 'titulo', nome: 'Tesouro IPCA+', nascimento: e.ano, vivo: true, n: { valor: t.valor, taxa: t.taxa, vencimento: e.ano + t.anos }, t: {}, q: {} };
  }
  return e;
}

/**
 * Falso dilema: uma escolha melhor ou igual às outras em tudo (efeitos esperados,
 * risco, mesmas qualidades). Avaliado num estado típico de adulto, no bolso dado.
 */
export function falsosDilemas(c: Conteudo, base: EstadoVida, bolso: Bolso = 'tipico'): { evento: string; escolha: number }[] {
  const achados: { evento: string; escolha: number }[] = [];
  const semEmpresa = estadoTipico(base, 30, bolso);
  for (const s of c.storylets) {
    if (!s.escolhas || s.escolhas.length < 2) continue;
    const e = pedeEmpresa(s) || pedeTitulos(s) ? estadoDoDilema(c, base, s, 30, bolso) : semEmpresa;
    const vetores = s.escolhas.map((esc) => vetorDe(esc, e, c));
    const i = vetores.findIndex((a, k) => vetores.every((b, j) => j === k || domina(a, b)));
    if (i >= 0) achados.push({ evento: s.id, escolha: i });
  }
  return achados;
}

/**
 * Storylets em que arriscar nunca compensa: há opção com risco, mas a mais
 * segura também tem o maior valor esperado. (Armadilhas de propósito entram
 * aqui e tudo bem; o número serve para não deixar o jogo inteiro assim.)
 * `avaliados` é o denominador: os storylets com 2 ou mais opções sem condição
 * e alguma com risco, os únicos que a conta olha.
 */
export function arriscarNaoCompensa(c: Conteudo, base: EstadoVida, bolso: Bolso = 'tipico'): { avaliados: number; achados: string[] } {
  const achados: string[] = [];
  let avaliados = 0;
  for (const s of c.storylets) {
    if (!s.escolhas || s.escolhas.length < 2) continue;
    const idade = s.idade ? Math.round((s.idade[0] + s.idade[1]) / 2) : 30;
    const e = estadoDoDilema(c, base, s, idade, bolso);
    // Opções com condição são situacionais (dependem de qualidades ou dinheiro): ficam de fora.
    const av = s.escolhas.filter((esc) => !esc.condicoes).map((esc) => avaliarEscolha(esc, e, c));
    if (av.length < 2) continue;
    if (!av.some((a) => a.risco > 1e-9)) continue;
    avaliados++;
    const segura = av.reduce((m, a, i) => (a.risco < av[m]!.risco - 1e-9 || (Math.abs(a.risco - av[m]!.risco) <= 1e-9 && a.esperado > av[m]!.esperado) ? i : m), 0);
    if (av.every((a) => a.esperado <= av[segura]!.esperado + 1e-9)) achados.push(s.id);
  }
  return { avaliados, achados };
}

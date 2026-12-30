/**
 * O trabalho de quem joga reage ao mundo. Todo ano, quem trabalha (18 a 64,
 * com renda, sem aposentadoria) vê o salário andar com o setor e com a fase
 * do ciclo. Quem é empregado pode ser demitido (mais na recessão e na crise,
 * conforme o setor sente o ciclo): a demissão chega como storylet agendado
 * cuja causa é a fase do país. Negócio próprio balança mais com o ciclo e,
 * nos anos ruins, pode entrar no aperto. Serviço público é estável.
 *
 * O padrão de vida também cobra: quem subiu de padrão e passou a gastar mais
 * do que ganha recebe a conta quando a reserva não cobre mais uns poucos anos
 * de déficit (storylet agendado cuja causa é a escolha que subiu o padrão).
 */
import { viveDoNegocio } from './carreira.ts';
import { campoNaTerra } from './gaia.ts';
import { moraFora } from './fora.ts';
import { momentoOndeVive } from './la-fora.ts';
import type { Conteudo } from './conteudo.ts';
import { apertoDoSetor } from './negocio.ts';
import { faseDe, tendenciaDe, taxaDaPopulacao, type Momento } from './pais.ts';
import { patrimonioDe, patrimonioTotal, temChefe } from './campos.ts';
import { contexto } from './contexto.ts';
import type { Ano } from './economia.ts';
import { lancar, novaEntrada, somar } from './livro.ts';
import { lembrancasDe } from './relacoes.ts';
import { ANOS_DE_RESERVA, CHANCE_APERTO_NEGOCIO, DEMISSAO_JOGADOR, fatorDoChefe, fatorDoNome, IDADE_APOSENTADORIA, VARIACAO_NEGOCIO } from './regras.ts';
import { aleatorio, normal, sortear } from './rng.ts';
import { capitalizar, formatarDinheiro, renderizar } from './texto.ts';
import type { EstadoVida, Mudanca } from './tipos.ts';

/** A entrada que trouxe a fase atual do país (para ser causa do que ela provoca); null no normal. */
export function causaDaFase(e: EstadoVida): number | null {
  const fase = faseDe(e);
  return fase === 'normal' ? null : (e.entidades['pais']?.q[fase]?.causa ?? null);
}

/**
 * O que pesou na demissão, para o "Porque…": a mágoa do chefe, quando ela dobra a chance, ou a recessão. O país que cresce
 * segura emprego: com ele de causa, a cena dizia "porque o país entrou num ciclo de crescimento". Sem nenhum dos dois,
 * a demissão não tem porquê (I-385).
 */
export function porqueDaDemissao(e: EstadoVida, piora: number, doChefe: number): number | null {
  if (doChefe > 1 + piora) {
    const ruim = lembrancasDe(e, 'chefe').ruim;
    if (ruim) return ruim.entrada;
  }
  return piora > 0 ? causaDaFase(e) : null;
}

function agendarJa(e: EstadoVida, c: Conteudo, evento: string, origem: number | null): void {
  if (!c.porId.has(evento) || e.agenda.some((a) => a.evento === evento)) return;
  e.agenda.push({ evento, ano: e.ano, origem });
}

/** O ganho de salário por ano que os setores davam, na média, antes de a produtividade vir do país (mundo.json › setores). */
const PRODUTIVIDADE_DE_ANTES = 0.008;

/** Quem é de fora sai primeiro: a chance de perder o emprego lá, diante da daqui. */
const DEMISSAO_LA_FORA = 1.3;

/** O patrimônio (com as empresas) a partir do qual perder o emprego não é perder o sustento. */
const FORTUNA_PARA_NAO_PRECISAR = 20_000_000;

export function regraDoTrabalho(e: EstadoVida, c: Conteudo, fase: Momento, reg: Mudanca[]): void {
  const eu = e.entidades['eu']!;
  const renda = eu.n['renda'] ?? 0;
  // Quem tem cargo (o mandato, a coroa, o Regime, a ilha) vive do salário dele: nem o setor mexe nele, nem a demissão o alcança (D-04).
  if (e.idade < 18 || e.idade >= IDADE_APOSENTADORIA || renda <= 0 || eu.q['aposentado'] || eu.t['cargo']) return;
  const setor = c.setores.get(eu.t['setor'] ?? '');
  const sente = setor?.ciclo ?? 1;
  // O salário acompanha o que cada pessoa do país produz (a tendência, sem o ciclo, que entra pela fase): os 0,8% ao
  // ano que os setores davam na média já eram essa produtividade, e agora ela vem do país (mais no país que converge, zero no
  // que chegou aonde ia). O setor continua valendo a diferença dele para a média.
  const pais = e.entidades['pais']?.n;
  const produtividade = pais?.['renda_potencial'] === undefined ? PRODUTIVIDADE_DE_ANTES : (tendenciaDe(e) - taxaDaPopulacao(e.ano, pais['saude'], pais['pobreza'], pais['populacao'])) / 100;
  const crescimento = (setor?.crescimento ?? PRODUTIVIDADE_DE_ANTES) - PRODUTIVIDADE_DE_ANTES + produtividade;
  const dono = viveDoNegocio(e);
  const estavel = Boolean(eu.q['servidor'] || setor?.estavel);

  // O salário do ano (ou o faturamento, que balança o dobro e tem sorte e azar).
  let variacao = estavel ? crescimento : crescimento + fase.salario * sente;
  if (dono) variacao = crescimento + fase.salario * sente * 2 + normal(e.rng, 0, VARIACAO_NEGOCIO);
  // Quem ganha em dólar (o trabalho remoto para fora) vê o salário andar com o dólar, não com o país daqui, e não é demitido pela crise daqui.
  const fora = moraFora(e);
  const emDolar = Boolean(eu.q['salario_em_dolar']) || (fora && !dono);
  // Morando fora, quem manda no salário e na demissão é a economia de lá (la-fora.ts).
  const la = fora ? momentoOndeVive(e, c) : undefined;
  if (emDolar) variacao = crescimento + (fase.cambio ?? 0) + (la ? la.salario * sente : 0);
  somar(e, reg, 'eu', 'renda', renda * Math.max(-0.25, variacao), 'carreira');
  // Lá fora, o câmbio mexe também no que se gasta; a crise daqui não demite, mas o contrato de lá acaba.
  if (fora && fase.cambio) somar(e, reg, 'eu', 'custo', (eu.n['custo'] ?? 0) * Math.max(-0.25, fase.cambio), 'carreira');
  if (fora && !dono && aleatorio(e.rng) < DEMISSAO_JOGADOR * (la?.desemprego ?? 1) * (eu.q['papeis_em_dia'] || eu.q['jurou_la'] ? 1 : DEMISSAO_LA_FORA)) agendarJa(e, c, 'o_contrato_de_la', eu.q['mora_fora']?.causa ?? null);
  if (estavel || emDolar) return;

  const piora = Math.max(0, fase.desemprego - 1) * sente;
  if (dono) {
    if (piora > 0 && aleatorio(e.rng) < CHANCE_APERTO_NEGOCIO * piora) agendarJa(e, c, 'negocio_no_aperto', causaDaFase(e));
    return;
  }
  // Só é demitido quem tem quem o demita: o pedreiro por conta e o sócio do escritório sentem a crise na renda.
  if (!temChefe(eu)) return;
  const lugar = (e.entidades['lugar']?.n['desemprego'] ?? 0.08) / 0.08;
  // O chefe magoado demite mais fácil; o que gosta de você segura o seu nome na lista.
  const chefe = e.entidades['chefe'];
  const doChefe = chefe && chefe.vivo !== false ? fatorDoChefe(chefe.n['vinculo'] ?? 50, chefe.n['magoa'] ?? 0).demissao : 1;
  // O setor que construiu demais demite mais (negocio.ts › anoDosSetores).
  const chance = DEMISSAO_JOGADOR * lugar * (1 + (fase.desemprego - 1) * sente) * doChefe * apertoDoSetor(e, eu.t['setor']) * campoNaTerra(e) * (eu.t['carreira'] ? fatorDoNome(eu.n['nome_no_oficio'] ?? 50).demissao : 1);
  if (aleatorio(e.rng) < chance) agendarJa(e, c, patrimonioTotal(e) >= FORTUNA_PARA_NAO_PRECISAR ? 'demissao_com_fortuna' : 'demissao', porqueDaDemissao(e, piora, doChefe));
}

/** O padrão de vida comendo a reserva: déficit no ano e reserva para menos de ANOS_DE_RESERVA anos. */
/** De quantos em quantos anos a linha dos bicos volta, até que idade ela vale, e a fortuna de quem já não vive disso. */
const BICOS = { intervalo: 12, idade: 65, patrimonio: 150_000 } as const;

/**
 * Quem não tem salário vive de bico (e do auxílio), e a conta diz isso: de onde veio o dinheiro, quanto custou o ano e o
 * que sobrou. Uma vez quando a fase começa, e de novo se ela volta. Antes, o patrimônio subia na faculdade sem ninguém
 * saber de onde (I-326).
 */
export function linhaDosBicos(e: EstadoVida, c: Conteudo, bicos: Ano['bicos']): void {
  if (!bicos || e.idade >= BICOS.idade || patrimonioDe(e.entidades['eu']!) > BICOS.patrimonio) return;
  // Passou no vestibular e ainda não escolheu o curso: a conta da faculdade vem depois da aula.
  if (e.entidades['eu']!.q['cursando'] && !e.entidades['eu']!.t['curso']) return;
  const ref = bicos.mesada ? 'mesada' : 'bicos';
  for (let i = e.historico.length - 1; i >= 0 && e.historico[i]!.ano > e.ano - BICOS.intervalo; i--) if (e.historico[i]!.ref === `regra:${ref}`) return;
  const ac = c.mundo.acontecimentos[ref];
  if (!ac) return;
  const entra = bicos.entra + bicos.auxilio;
  const resto = entra - bicos.sai;
  const ctx = contexto(e, {
    ...(bicos.mesada ? { ator: bicos.mesada } : {}),
    textos: {
      entra: formatarDinheiro(entra),
      donde: bicos.auxilio >= 1 ? 'de bico e de auxílio' : 'de bico',
      // A conta não mostra dois números arredondados que não fecham: diz o que entrou e o que restou.
      resto: Math.abs(resto) < 100 ? 'foi tudo no mês a mês' : resto > 0 ? `${resto < entra * 0.2 ? 'quase tudo foi no mês a mês: ' : ''}sobraram ${formatarDinheiro(resto)}` : `a vida custou ${formatarDinheiro(-resto)} a mais do que isso`,
    },
    trechos: ac.trechos,
  });
  lancar(e, { ...novaEntrada(e, { tipo: 'regra', causa: 'regra', ref: `regra:${ref}`, ...(bicos.mesada ? { ator: bicos.mesada } : {}), texto: capitalizar(renderizar(sortear(e.rng, ac.textos), ctx)).trim() }), resumo: renderizar(ac.resumo, ctx) }, []);
}

export function regraDoPadrao(e: EstadoVida, c: Conteudo, deficit: number): void {
  const padrao = e.entidades['eu']!.q['padrao_alto'];
  if (!padrao || deficit <= 0) return;
  if (patrimonioDe(e.entidades['eu']!) < deficit * ANOS_DE_RESERVA) agendarJa(e, c, 'padrao_aperta', padrao.causa);
}

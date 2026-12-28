/**
 * Mudar de cidade (I-25). O lugar de quem joga deixa de ser só o do nascimento: a cidade nova tem outro custo de vida,
 * outro salário e outro desemprego, e quem fica passa a morar longe (a relação esfria mais rápido, familia.ts).
 *
 * Uma regra só, usada pela folha Carreira (`operarMudanca`: paga a mudança, a pessoa com quem você vive decide se vai, e
 * o emprego é procurado lá) e pelas cenas (`mudarPorEfeito`: a cena já contou a vaga e a passagem).
 *
 * O salário anda menos do que o custo de vida: a cidade barata rende para quem gasta tudo o que ganha, e a cara, para
 * quem guarda. Nenhuma das duas é sempre a melhor.
 */
import { moradiaDe, sairDe } from './bens.ts';
import { tentouEsteAno } from './carreira.ts';
import { IRMAOS, FILHOS, ehAmigo } from './constantes.ts';
import type { Conteudo } from './conteudo.ts';
import { decidir, porqueDaResposta } from './decisao.ts';
import { liquidoDe, tirarDeQuemJoga } from './empresa.ts';
import { definirNumero, definirTexto, ganhar, perder, renomear, somar, somarQualidade } from './livro.ts';
import { custoDeVidaDa, desempregoDa, regiaoDa } from './origem.ts';
import { aleatorio, sortear } from './rng.ts';
import { formatarDinheiro } from './texto.ts';
import type { Entidade, EstadoVida, Mudanca } from './tipos.ts';

export type OperacaoMudanca = { tipo: 'mudar_cidade'; cidade: string };

export function ehOperacaoDeMudanca(op: { tipo: string }): op is OperacaoMudanca {
  return op.tipo === 'mudar_cidade';
}

type Cidade = Conteudo['mundo']['cidades'][number];

/** Os destinos que uma cena pode pedir, além do nome de uma cidade. */
export const DESTINOS_DA_MUDANCA = ['capital', 'interior', 'litoral', 'emprego', 'natal', 'outra'] as const;

/** Quanto o salário acompanha o custo de vida da cidade (1 = na mesma proporção). */
const SALARIO_PELO_CUSTO = 0.6;
/** O frete e a passagem: no mesmo estado, na mesma região, no resto do país; e por pessoa que vai junto. */
const FRETE = { uf: 2500, regiao: 4500, pais: 8000 } as const;
const POR_PESSOA = 1200;
/** Os meses de despesa na chegada: a caução, a geladeira, a comida fora de casa. */
const MESES_DA_CHEGADA = 2;
/** Quem recomeça por baixo na cidade nova ganha esta parte do que ganharia. */
const RECOMECO = 0.7;
/** O salário de entrada de quem chega sem emprego e acha um (na cidade de custo médio). */
const PRIMEIRO_SALARIO = 24000;
/** A casa de quem sai da dos pais (na cidade de custo médio). */
const CASA_NOVA = 18000;
/** Os anos entre uma mudança e outra. */
const INTERVALO = 2;
/** Quem deixa a casa própria volta a pagar aluguel: a despesa cresce por este fator (e volta com a casa). */
const ALUGUEL_DE_NOVO = 1.2;
const VINCULO_FORTE = 60;

const cidadeDe = (c: Conteudo, nome: string | undefined): Cidade | undefined => c.mundo.cidades.find((x) => x.nome === nome);

/** Quem pode ficar para trás: a família e os amigos (o par vai junto; o ex e a gente do trabalho são da cidade). */
const LACOS: readonly string[] = ['mae', 'pai', 'avo', ...IRMAOS, ...FILHOS, 'amigo'];
function lacosDe(e: EstadoVida): Entidade[] {
  return Object.values(e.entidades).filter((en) => en.tipo === 'pessoa' && en.vivo !== false && !en.q['ausente'] && (LACOS.includes(en.id) || ehAmigo(en.id)));
}

/** Quem mora na mesma casa vai junto: o par, os filhos menores, a avó que mora com você e, na infância, a família inteira. */
function vaiJunto(e: EstadoVida, en: Entidade): boolean {
  const idade = e.ano - (en.nascimento ?? e.ano);
  if (en.q['mora_longe']) return false;
  if (FILHOS.includes(en.id as never)) return idade < 18;
  if (en.id === 'avo') return Boolean(en.q['mora_junto']);
  if (e.idade >= 18) return false;
  return en.id === 'mae' || en.id === 'pai' || (IRMAOS.includes(en.id as never) && idade < 24);
}

/** O par que vive com você. */
function parDe(e: EstadoVida): Entidade | undefined {
  const eu = e.entidades['eu']!;
  const amor = e.entidades['amor'];
  return amor && amor.vivo !== false && (eu.q['namoro'] || eu.q['casado']) ? amor : undefined;
}

/** Como fica o trabalho de quem se muda. */
export type Trabalho = 'fixo' | 'procura' | 'desempregado' | 'nenhum';
function trabalhoDe(e: EstadoVida): Trabalho {
  const eu = e.entidades['eu']!;
  // O salário do concurso é o mesmo no país; o da empresa sai do caixa dela; a aposentadoria cai na conta em qualquer cidade.
  if (eu.q['aposentado'] || eu.q['servidor'] || eu.q['empreendedor'] || eu.q['socio'] || eu.q['herdeiro_negocio']) return 'fixo';
  if ((eu.n['renda'] ?? 0) >= 1) return 'procura';
  return e.idade < 65 ? 'desempregado' : 'nenhum';
}

export interface PreviaDaMudanca {
  cidade: string;
  uf: string;
  custoDeVida: number;
  desemprego: number;
  /** O que a mudança custa de uma vez. */
  preco: number;
  /** A despesa do ano, hoje e lá. */
  despesaHoje: number;
  despesaLa: number;
  rendaHoje: number;
  /** A renda do ano se o trabalho der certo, e se for preciso recomeçar. */
  rendaLa: number;
  rendaRecomeco: number;
  trabalho: Trabalho;
  /** A chance de achar trabalho na área (1 quando a renda não depende da cidade). */
  chance: number;
  /** Quem passa a morar longe, e quem volta a ficar perto. */
  ficam: string[];
  voltam: string[];
}

/** O que a cidade muda na vida de quem joga (a folha mostra; a operação cumpre). */
export function previaDaMudanca(e: EstadoVida, c: Conteudo, nome: string): PreviaDaMudanca | null {
  const cidade = cidadeDe(c, nome);
  const lugar = e.entidades['lugar'];
  if (!cidade || !lugar) return null;
  const eu = e.entidades['eu']!;
  const custoDeVida = custoDeVidaDa(cidade);
  const desemprego = desempregoDa(cidade);
  const daqui = lugar.n['custo_vida'] ?? 1;
  const fator = custoDeVida / daqui;
  const salario = fator ** SALARIO_PELO_CUSTO;
  const despesaHoje = eu.n['custo'] ?? 0;
  const despesaLa = despesaNaCidade(e, nome, custoDeVida, fator);
  const rendaHoje = eu.n['renda'] ?? 0;
  const trabalho = trabalhoDe(e);
  const rendaLa = trabalho === 'procura' ? rendaHoje * salario : trabalho === 'desempregado' ? PRIMEIRO_SALARIO * custoDeVida ** SALARIO_PELO_CUSTO : rendaHoje;
  const familia = lacosDe(e);
  const frete = cidade.uf === lugar.t['uf'] ? FRETE.uf : regiaoDa(cidade.uf) === lugar.t['regiao'] ? FRETE.regiao : FRETE.pais;
  const levados = familia.filter((en) => vaiJunto(e, en)).length + (parDe(e) ? 1 : 0);
  return {
    cidade: cidade.nome,
    uf: cidade.uf,
    custoDeVida,
    desemprego,
    preco: Math.round(frete + POR_PESSOA * levados + (despesaLa / 12) * MESES_DA_CHEGADA),
    despesaHoje,
    despesaLa,
    rendaHoje,
    rendaLa,
    rendaRecomeco: trabalho === 'procura' ? rendaLa * RECOMECO : trabalho === 'desempregado' ? 0 : rendaHoje,
    trabalho,
    chance: trabalho === 'procura' || trabalho === 'desempregado' ? chanceDeTrabalho(eu.n['inteligencia'] ?? 50, desemprego) : 1,
    ficam: familia.filter((en) => !vaiJunto(e, en) && !en.q['mora_longe']).map((en) => en.id),
    voltam: familia.filter((en) => en.q['mora_longe'] && en.t['cidade'] === nome).map((en) => en.id),
  };
}

/** Achar trabalho na área: o desemprego de lá pesa mais; o preparo ajuda. */
function chanceDeTrabalho(inteligencia: number, desemprego: number): number {
  return Math.min(0.95, Math.max(0.35, 0.95 - 3.5 * desemprego + (inteligencia - 50) / 300));
}

/** A despesa do ano na cidade: a de hoje no custo de lá; o aluguel para quem deixa uma casa, e sem ele para quem volta a ela. */
function despesaNaCidade(e: EstadoVida, nome: string, custoDeVida: number, fator: number): number {
  const eu = e.entidades['eu']!;
  let custo = eu.n['custo'] ?? 0;
  const casa = moradiaDe(e);
  if (casa) custo += casa.n['economia'] ?? 0;
  else if (eu.q['casa_propria']) custo *= ALUGUEL_DE_NOVO;
  custo *= fator;
  if (eu.t['casa_em'] === nome) custo /= ALUGUEL_DE_NOVO;
  return e.idade >= 18 && (eu.q['mora_com_pais'] || !eu.q['independente']) ? Math.max(custo, CASA_NOVA * custoDeVida) : custo;
}

export function motivoParaNaoOperarMudanca(e: EstadoVida, c: Conteudo, op: OperacaoMudanca): string | null {
  const eu = e.entidades['eu']!;
  if (e.idade < 18) return 'só a partir dos 18 anos';
  const previa = previaDaMudanca(e, c, op.cidade);
  if (!previa) return 'escolha a cidade';
  if (e.entidades['lugar']!.nome === op.cidade) return 'você já mora aí';
  if (eu.t['cargo']) return 'o seu cargo é aqui';
  if (tentouEsteAno(e, 'mudanca:mudar_cidade')) return 'uma mudança por ano';
  const ultima = eu.q['mudou_de_cidade'] ? ultimaMudanca(e) : undefined;
  if (ultima !== undefined && e.ano - ultima < INTERVALO) return 'você acabou de se mudar';
  if (previa.preco > liquidoDe(e) + 0.5) return `a mudança custa ${formatarDinheiro(previa.preco)}`;
  return null;
}

/** O ano da última mudança de cidade (do livro). */
function ultimaMudanca(e: EstadoVida): number | undefined {
  for (let i = e.historico.length - 1; i >= 0; i--) if (e.historico[i]!.mudancas?.some((m) => m.c === 'lugar.nome')) return e.historico[i]!.ano;
  return undefined;
}

/**
 * Troca o lugar inteiro, com a causa de quem decidiu: o nome, o estado, a região, o desemprego, o custo de vida e as
 * marcas da cidade. A família que fica passa a morar longe, a que já morava lá volta a ficar perto, a casa própria
 * fica para trás e a despesa anda com o custo de vida.
 */
function trocarDeLugar(e: EstadoVida, c: Conteudo, reg: Mudanca[], cidade: Cidade, origem: number): void {
  const lugar = e.entidades['lugar']!;
  const eu = e.entidades['eu']!;
  const antes = lugar.nome;
  const previa = previaDaMudanca(e, c, cidade.nome)!;
  const natal = eu.t['cidade_natal'] ?? antes;

  for (const en of lacosDe(e)) {
    if (en.q['mora_longe']) {
      if (en.t['cidade'] === cidade.nome) perder(e, reg, en.id, 'mora_longe');
    } else if (!vaiJunto(e, en)) {
      definirTexto(e, reg, en.id, 'cidade', antes);
      ganhar(e, reg, en.id, 'mora_longe', origem);
    }
  }
  // Os colegas e o chefe são do trabalho daqui: o ano seguinte traz os de lá (familia.ts › genteDoTrabalho).
  for (const id of ['colega', 'chefe']) if (e.entidades[id]) definirTexto(e, reg, id, 'trabalho', '');

  // A casa: o imóvel comprado continua seu, na cidade dele (alugar ou vender é na folha Dinheiro).
  const casa = moradiaDe(e);
  for (const b of Object.values(e.entidades)) if (b.tipo === 'bem' && !b.t['cidade']) definirTexto(e, reg, b.id, 'cidade', antes);
  const deixaCasa = !casa && Boolean(eu.q['casa_propria']);
  if (casa) sairDe(e, reg, casa);
  definirNumero(e, reg, 'eu', 'custo', Math.round(previa.despesaLa));
  if (deixaCasa) {
    perder(e, reg, 'eu', 'casa_propria');
    definirTexto(e, reg, 'eu', 'casa_em', antes);
  } else if (eu.t['casa_em'] === cidade.nome) {
    definirTexto(e, reg, 'eu', 'casa_em', '');
    ganhar(e, reg, 'eu', 'casa_propria', origem);
  }
  if (e.idade >= 18) {
    perder(e, reg, 'eu', 'mora_com_pais');
    ganhar(e, reg, 'eu', 'independente', origem);
  }

  renomear(e, reg, 'lugar', cidade.nome);
  definirTexto(e, reg, 'lugar', 'uf', cidade.uf);
  definirTexto(e, reg, 'lugar', 'regiao', regiaoDa(cidade.uf));
  definirNumero(e, reg, 'lugar', 'desemprego', previa.desemprego);
  definirNumero(e, reg, 'lugar', 'custo_vida', previa.custoDeVida);
  for (const m of Object.keys(lugar.q)) if (!cidade.marcas.includes(m)) perder(e, reg, 'lugar', m);
  for (const m of cidade.marcas) ganhar(e, reg, 'lugar', m, origem);

  if (!eu.t['cidade_natal']) definirTexto(e, reg, 'eu', 'cidade_natal', natal);
  somarQualidade(e, reg, 'eu', 'mudou_de_cidade', 1, origem);
  if (cidade.nome === natal) perder(e, reg, 'eu', 'longe_da_terra');
  else ganhar(e, reg, 'eu', 'longe_da_terra', origem);
  // O ano seguinte conta a chegada (ou a volta), e a escola nova de quem foi junto sem escolher.
  if (e.idade >= 18) {
    const evento = cidade.nome === natal ? 'a_volta_para_casa' : 'primeiro_domingo_longe';
    if (!e.agenda.some((a) => a.evento === evento)) e.agenda.push({ evento, ano: e.ano + 1, origem });
    const aluno = Object.values(e.entidades).find((en) => FILHOS.includes(en.id as never) && en.vivo !== false && e.ano - (en.nascimento ?? e.ano) >= 7 && e.ano - (en.nascimento ?? e.ano) <= 16);
    if (aluno && !e.agenda.some((a) => a.evento === 'filho_na_escola_nova')) e.agenda.push({ evento: 'filho_na_escola_nova', ano: e.ano + 1, origem, ator: aluno.id });
  }
  if (cidade.marcas.includes('cidade_sp') && natal !== cidade.nome) ganhar(e, reg, 'eu', 'mudou_sp', origem);
  else perder(e, reg, 'eu', 'mudou_sp');
}

/** O humor da mudança: cada laço forte que fica pesa; cada um que volta a ficar perto alegra. */
function humorDaMudanca(e: EstadoVida, previa: PreviaDaMudanca): number {
  const fortes = (ids: string[]) => ids.filter((id) => (e.entidades[id]?.n['vinculo'] ?? 0) >= VINCULO_FORTE).length;
  return 2 - Math.min(5, 1.5 * fortes(previa.ficam)) + Math.min(5, 2 * fortes(previa.voltam));
}

/** Muda pela folha: a pessoa com quem você vive decide se vai; a mudança se paga, e o trabalho se procura lá. */
export function operarMudanca(e: EstadoVida, c: Conteudo, op: OperacaoMudanca, reg: Mudanca[], origem: number): { texto: string; resumo: string; causas?: number[] } {
  const eu = e.entidades['eu']!;
  const cidade = cidadeDe(c, op.cidade)!;
  const previa = previaDaMudanca(e, c, op.cidade)!;
  const antes = e.entidades['lugar']!.nome;
  const par = parDe(e);
  let aceito = '';
  let causas: number[] | undefined;
  if (par) {
    const d = decidir(e, c, 'amor', 'aceitar');
    const sim = aleatorio(e.rng) < d.chance;
    const pq = porqueDaResposta(e, c, 'amor', 'aceitar', d, sim);
    if (pq.entrada !== undefined) causas = [pq.entrada];
    if (!sim) {
      somar(e, reg, 'amor', 'vinculo', -4);
      somar(e, reg, 'eu', 'felicidade', -2);
      return { texto: `Você queria mudar para ${cidade.nome}. ${par.nome} disse que não ia, ${pq.texto}. As caixas de papelão ficaram dobradas atrás da porta.`, resumo: `quis mudar para ${cidade.nome}, e ${par.nome} não quis`, ...(causas ? { causas } : {}) };
    }
    aceito = ` ${par.nome} topou, ${pq.texto}.`;
  }
  tirarDeQuemJoga(e, reg, previa.preco, 'mercado');
  const humor = humorDaMudanca(e, previa);
  trocarDeLugar(e, c, reg, cidade, origem);
  somar(e, reg, 'eu', 'felicidade', humor);
  let emprego = '';
  if (previa.trabalho === 'procura') {
    const deu = aleatorio(e.rng) < previa.chance;
    definirNumero(e, reg, 'eu', 'renda', Math.round(deu ? previa.rendaLa : previa.rendaRecomeco));
    if (!deu && (eu.n['nivel'] ?? 0) > 0) somar(e, reg, 'eu', 'nivel', -1);
    const mes = formatarDinheiro((eu.n['renda'] ?? 0) / 12);
    emprego = deu ? ` Achou trabalho na sua área, por ${mes} por mês.` : ` Na sua área ninguém chamou, e você recomeçou por baixo: ${mes} por mês.`;
  } else if (previa.trabalho === 'desempregado') {
    if (aleatorio(e.rng) < previa.chance) {
      definirNumero(e, reg, 'eu', 'renda', Math.round(previa.rendaLa));
      emprego = ` No segundo mês apareceu trabalho: ${formatarDinheiro(previa.rendaLa / 12)} por mês.`;
    } else emprego = ' O emprego ainda não apareceu.';
  }
  const volta = eu.t['cidade_natal'] === cidade.nome;
  const inicio = volta ? sortear(e.rng, [`Voltou para ${cidade.nome}. A rua era a mesma, e você, não.`, `Voltou para ${cidade.nome}, e o porteiro perguntou se era visita.`]) : sortear(e.rng, [`Trocou ${antes} por ${cidade.nome}, com a vida dentro de um caminhão.`, `Saiu de ${antes} de madrugada e chegou a ${cidade.nome} com fome e com a chave errada.`, `Mudou de ${antes} para ${cidade.nome}. O sofá não passou na porta, e ficou na calçada, para quem quisesse.`, `Deixou ${antes} num domingo e acordou em ${cidade.nome} numa segunda, sem saber onde ficava a padaria.`]);
  return { texto: `${inicio}${aceito}${emprego}`, resumo: volta ? `voltou para ${cidade.nome}` : `se mudou de ${antes} para ${cidade.nome}`, ...(causas ? { causas } : {}) };
}

/** A cidade que a cena pede: o nome, ou o tipo (a capital do estado, o interior, a praia, onde há vaga, a terra natal). */
function destinoDaCena(e: EstadoVida, c: Conteudo, para: string): Cidade | undefined {
  const lugar = e.entidades['lugar'];
  if (!lugar) return undefined;
  const outras = c.mundo.cidades.filter((x) => x.nome !== lugar.nome);
  const perto = (lista: Cidade[]): Cidade | undefined => {
    const uf = lista.filter((x) => x.uf === lugar.t['uf']);
    const regiao = lista.filter((x) => regiaoDa(x.uf) === lugar.t['regiao']);
    const daVez = uf.length > 0 ? uf : regiao.length > 0 ? regiao : lista;
    return daVez.length > 0 ? sortear(e.rng, daVez) : undefined;
  };
  if (para === 'natal') return cidadeDe(c, e.entidades['eu']!.t['cidade_natal']);
  if (para === 'capital' || para === 'interior' || para === 'litoral') return perto(outras.filter((x) => x.marcas.includes(para)));
  if (para === 'emprego') {
    const aqui = lugar.n['desemprego'] ?? 0.08;
    const melhores = outras.filter((x) => desempregoDa(x) < aqui - 0.005);
    return sortear(e.rng, melhores.length > 0 ? melhores : outras);
  }
  if (para === 'outra') return sortear(e.rng, outras);
  return cidadeDe(c, para);
}

/** Muda por uma cena: a vaga, a passagem e o humor são os que a cena contou; o lugar, a despesa e a distância, daqui. */
export function mudarPorEfeito(e: EstadoVida, c: Conteudo, reg: Mudanca[], para: string, origem: number): void {
  const cidade = destinoDaCena(e, c, para);
  if (!cidade || cidade.nome === e.entidades['lugar']?.nome || e.entidades['eu']!.t['cargo']) {
    // A cena da volta à terra vale mesmo no save antigo, em que o lugar nunca tinha mudado de verdade.
    if (para === 'natal') perder(e, reg, 'eu', 'mudou_sp');
    return;
  }
  trocarDeLugar(e, c, reg, cidade, origem);
}

/**
 * Quem herda começa a vida na cidade em que morava: o filho que ficou quando você se mudou abre a história de lá. E a
 * distância de cada pessoa passa a ser a até ele, não a até quem morreu.
 */
export function assentarHerdeiro(e: EstadoVida, c: Conteudo, antiga: EstadoVida, quem: Entidade | undefined, causa: number): void {
  const lugar = e.entidades['lugar'];
  if (!lugar) return;
  const daqui = lugar.nome;
  const onde = (en: Entidade): string | undefined => (en.q['mora_longe'] ? en.t['cidade'] : daqui);
  const cidade = quem?.q['mora_longe'] ? cidadeDe(c, quem.t['cidade']) : undefined;
  const minha = cidade?.nome ?? daqui;
  const antigas = Object.values(antiga.entidades).filter((x) => x.tipo === 'pessoa');
  for (const en of Object.values(e.entidades)) {
    if (en.tipo !== 'pessoa' || en.id === 'eu' || en.vivo === false) continue;
    const era = antigas.find((x) => x.nome === en.nome && x.nascimento === en.nascimento);
    delete en.q['mora_longe'];
    delete en.t['cidade'];
    if (!era || onde(era) === minha) continue;
    en.q['mora_longe'] = { v: 1, ano: e.ano, idade: e.idade, causa };
    const dela = onde(era);
    if (dela) en.t['cidade'] = dela;
  }
  if (!cidade || minha === daqui) return;
  const eu = e.entidades['eu']!;
  eu.n['custo'] = Math.round(((eu.n['custo'] ?? 0) * custoDeVidaDa(cidade)) / (lugar.n['custo_vida'] ?? 1));
  lugar.nome = cidade.nome;
  lugar.t['uf'] = cidade.uf;
  lugar.t['regiao'] = regiaoDa(cidade.uf);
  lugar.n['desemprego'] = desempregoDa(cidade);
  lugar.n['custo_vida'] = custoDeVidaDa(cidade);
  lugar.q = Object.fromEntries(cidade.marcas.map((x) => [x, { v: 1, ano: e.ano, idade: e.idade, causa }]));
}

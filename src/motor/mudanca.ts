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
import { carreiraDe, salarioDoCargo, tentouEsteAno, viveDoNegocio } from './carreira.ts';
import { acertarCidade } from './frase.ts';
import { moraComOsPais, moraJunto } from './relacoes.ts';
import { chanceNaArea, cidadeNoBrasil, cidadesDaNacao, custoDeVidaDaNacao, desempregoDaNacao, marcasDaNacao, moraFora, nacaoDaCidade, nacaoOndeMora, primeiroSalarioDaNacao, salarioDaNacao, vistoPara, type Visto } from './fora.ts';
import { IRMAOS, FILHOS, ehAmigo } from './constantes.ts';
import type { Conteudo } from './conteudo.ts';
import type { DefNacao } from './esquema.ts';
import { daNacao } from './nacoes.ts';
import { decidir, porqueDaResposta } from './decisao.ts';
import { respostasDaCasa, type QuemMora } from './portas.ts';
import { faltaNaMao } from './bolso.ts';
import { tirarDeQuemJoga } from './empresa.ts';
import { definirNumero, definirTexto, ganhar, perder, renomear, somar, somarQualidade } from './livro.ts';
import { custoDeVidaDa, desempregoDa, regiaoDa } from './origem.ts';
import { aleatorio, sortear } from './rng.ts';
import { indiceDeSalarios, patrimonioDe } from './campos.ts';
import { formatarDinheiro } from './texto.ts';
import type { Entidade, EstadoVida, Mudanca } from './tipos.ts';

export type OperacaoMudanca = { tipo: 'mudar_cidade'; cidade: string };

export function ehOperacaoDeMudanca(op: { tipo: string }): op is OperacaoMudanca {
  return op.tipo === 'mudar_cidade';
}

/** Um lugar para morar: uma cidade do Brasil, ou a de um dos 194 países (fora.ts). */
interface Lugar {
  nome: string;
  /** O estado; lá fora, o nome do país. */
  uf: string;
  regiao: string;
  marcas: readonly string[];
  custoDeVida: number;
  desemprego: number;
  /** Quanto se ganha na mesma área, diante de uma cidade brasileira de custo médio. */
  salario: number;
  pais?: DefNacao;
}

/** Os destinos que uma cena pode pedir, além do nome de uma cidade. */
export const DESTINOS_DA_MUDANCA = ['capital', 'interior', 'litoral', 'emprego', 'natal', 'outra', 'europa', 'pais_rico', 'vizinho'] as const;

/** Quanto o salário acompanha o custo de vida da cidade (1 = na mesma proporção). */
const SALARIO_PELO_CUSTO = 0.6;
/** O frete e a passagem: no mesmo estado, na mesma região, no resto do país; e por pessoa que vai junto. */
const FRETE = { uf: 2500, regiao: 4500, pais: 8000 } as const;
/** Quem sai da casa dos pais não tem sofá para levar: vai de ônibus, com a mala. */
const DE_MALA = { uf: 250, regiao: 450, pais: 900, fora: 7000 } as const;
const POR_PESSOA = 1200;
/** Os meses de despesa na chegada: a caução, a geladeira, a comida fora de casa. */
const MESES_DA_CHEGADA = 2;
/** Quem recomeça por baixo na cidade nova ganha esta parte do que ganharia. */
const RECOMECO = 0.7;
/**
 * Quem recomeça desce um degrau e ganha como quem está nele, nunca mais que 70% do que ganhava (I-542). Descer o degrau com o
 * salário do de cima fazia a renda do craque se multiplicar por onze a cada mudança de cidade.
 */
function salarioDoRecomeco(e: EstadoVida, c: Conteudo): number {
  const def = carreiraDe(e, c);
  const nivel = e.entidades['eu']!.n['nivel'] ?? 0;
  return def && nivel > 0 ? Math.min(RECOMECO, salarioDoCargo(def, nivel - 1) / salarioDoCargo(def, nivel)) : RECOMECO;
}
/** A partir desta parte do salário de antes, ninguém recomeçou por baixo: só ganha um pouco menos. */
const QUASE_O_MESMO = 0.85;
/** O salário de entrada de quem chega sem emprego e acha um (na cidade de custo médio). */
const PRIMEIRO_SALARIO = 24000;
/** A casa de quem sai da dos pais (na cidade de custo médio). */
const CASA_NOVA = 18000;
/** Os anos entre uma mudança e outra. */
const INTERVALO = 2;
/** Quem deixa a casa própria volta a pagar aluguel: a despesa cresce por este fator (e volta com a casa). */
const ALUGUEL_DE_NOVO = 1.2;
const VINCULO_FORTE = 60;

/** A passagem, o casaco e a mala paga, para outro país; por pessoa; e o visto, que não se devolve. */
const FRETE_LA_FORA = 14000;
const POR_PESSOA_LA_FORA = 5000;
const PRECO_DO_VISTO = 3000;
/** Quem recomeça lá fora aperta o cinto: a despesa cabe nesta parte do que ganha. */
const CINTO = 0.86;

const daCidade = (x: Conteudo['mundo']['cidades'][number]): Lugar => {
  const custoDeVida = custoDeVidaDa(x);
  return { nome: x.nome, uf: x.uf, regiao: regiaoDa(x.uf), marcas: x.marcas, custoDeVida, desemprego: desempregoDa(x), salario: custoDeVida ** SALARIO_PELO_CUSTO };
};
/** Uma cidade de um país de fora: a cara custa mais e paga um pouco mais, como aqui. */
function daNacaoLugar(d: DefNacao, nome = d.cidade): Lugar {
  const custo = cidadesDaNacao(d).find((x) => x.nome === nome)?.custo ?? 1;
  return { nome, uf: d.nome, regiao: 'exterior', marcas: marcasDaNacao(d), custoDeVida: custoDeVidaDaNacao(d) * custo, desemprego: desempregoDaNacao(d), salario: salarioDaNacao(d) * custo ** SALARIO_PELO_CUSTO, pais: d };
}
function cidadeDe(c: Conteudo, nome: string | undefined): Lugar | undefined {
  const x = c.mundo.cidades.find((y) => y.nome === nome);
  if (x) return daCidade(x);
  const d = nacaoDaCidade(c, nome);
  return d ? daNacaoLugar(d, nome) : undefined;
}

/** Quem pode ficar para trás: a família e os amigos (o par vai junto; o ex e a gente do trabalho são da cidade). */
const LACOS: readonly string[] = ['mae', 'pai', 'avo', ...IRMAOS, ...FILHOS, 'amigo'];
function lacosDe(e: EstadoVida): Entidade[] {
  return Object.values(e.entidades).filter((en) => en.tipo === 'pessoa' && en.vivo !== false && !en.q['ausente'] && (LACOS.includes(en.id) || ehAmigo(en.id)));
}

/** Com que idade um filho que não se dá com você escolhe ficar, se tem com quem. */
const IDADE_DE_FICAR = 14;
/** Abaixo deste vínculo, ou com esta mágoa, ele não entra no avião. */
const VINCULO_DE_QUEM_FICA = 42;
const MAGOA_DE_QUEM_FICA = 28;

/** Com quem o adolescente que não quer ir fica: a outra casa dele, os avós, um tio. Ninguém: vai junto. */
function comQuemFica(e: EstadoVida, en: Entidade): Entidade | undefined {
  const idade = e.ano - (en.nascimento ?? e.ano);
  if (!FILHOS.includes(en.id as never) || idade < IDADE_DE_FICAR || idade >= 18) return undefined;
  if ((en.n['vinculo'] ?? 50) >= VINCULO_DE_QUEM_FICA && (en.n['magoa'] ?? 0) < MAGOA_DE_QUEM_FICA) return undefined;
  return ['ex', 'mae', 'pai', 'avo', ...IRMAOS].map((id) => e.entidades[id]).find((x) => x && x.vivo !== false && !x.q['ausente'] && !x.q['mora_longe'] && !moraJunto(e, x) && e.ano - (x.nascimento ?? e.ano) >= 24);
}

/** Quem mora na mesma casa vai junto: o par, os filhos menores, quem você levou para morar com você e disse que vai (portas.ts) e, na infância, a família inteira. */
function vaiJunto(e: EstadoVida, en: Entidade, casa: readonly QuemMora[]): boolean {
  const idade = e.ano - (en.nascimento ?? e.ano);
  if (en.q['mora_longe']) return false;
  if (FILHOS.includes(en.id as never)) return idade < 18 && !comQuemFica(e, en);
  if (moraJunto(e, en)) return casa.find((x) => x.quem === en.id)?.vai ?? true;
  if (en.id === 'avo') return false;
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
function trabalhoDe(e: EstadoVida, foraDoPais = false): Trabalho {
  const eu = e.entidades['eu']!;
  // O salário do concurso é o mesmo no país; o da empresa sai do caixa dela; a aposentadoria cai na conta em qualquer cidade.
  // Lá fora, só o concurso fica para trás (`foraDoPais`).
  if (eu.q['aposentado'] || (eu.q['servidor'] && !foraDoPais) || viveDoNegocio(e)) return 'fixo';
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
  /** Quem vai na mesma mudança, quem passa a morar longe, e quem volta a ficar perto. */
  vao: string[];
  ficam: string[];
  voltam: string[];
  /** O filho adolescente que não quer ir, e com quem ele fica. */
  naoVao: { quem: string; com: string }[];
  /** Quem mora com você e o que respondeu à mudança (portas.ts). */
  casa: QuemMora[];
  /** Só para outro país: o país, o visto e o que ele custa mesmo quando não sai. */
  pais?: DefNacao;
  visto?: Visto;
  precoDoVisto: number;
}

/** O que a cidade muda na vida de quem joga (a folha mostra; a operação cumpre). */
export function previaDaMudanca(e: EstadoVida, c: Conteudo, nome: string): PreviaDaMudanca | null {
  const cidade = cidadeDe(c, nome);
  const lugar = e.entidades['lugar'];
  if (!cidade || !lugar) return null;
  const eu = e.entidades['eu']!;
  const { custoDeVida, desemprego, pais } = cidade;
  const fora = pais !== undefined;
  const daqui = lugar.n['custo_vida'] ?? 1;
  const fator = custoDeVida / daqui;
  const aqui = nacaoOndeMora(e, c);
  const salario = cidade.salario / (aqui ? daNacaoLugar(aqui, lugar.nome).salario : daqui ** SALARIO_PELO_CUSTO);
  // De uma cidade para outra do mesmo país de fora: o visto, a língua e a profissão reconhecida já valem.
  const noMesmo = pais !== undefined && aqui?.id === pais.id;
  const despesaHoje = eu.n['custo'] ?? 0;
  const despesaLa = despesaNaCidade(e, nome, custoDeVida, fator);
  const rendaHoje = eu.n['renda'] ?? 0;
  const trabalho = trabalhoDe(e, fora && !noMesmo);
  const rendaLa = trabalho === 'procura' ? rendaHoje * salario : trabalho === 'desempregado' ? (pais ? primeiroSalarioDaNacao(pais) : PRIMEIRO_SALARIO * cidade.salario) * indiceDeSalarios(e) : rendaHoje;
  const familia = lacosDe(e);
  const casa = respostasDaCasa(e, c);
  const trecho = noMesmo ? 'pais' : fora || aqui ? 'fora' : cidade.uf === lugar.t['uf'] ? 'uf' : regiaoDa(cidade.uf) === lugar.t['regiao'] ? 'regiao' : 'pais';
  const frete = moraComOsPais(e) ? DE_MALA[trecho] : trecho === 'fora' ? FRETE_LA_FORA : FRETE[trecho];
  const vao = [...(parDe(e) ? ['amor'] : []), ...familia.filter((en) => vaiJunto(e, en, casa)).map((en) => en.id)];
  const visto = pais && !noMesmo ? vistoPara(e, pais, patrimonioDe(eu)) : undefined;
  const precoDoVisto = visto && visto.chance < 1 ? PRECO_DO_VISTO : 0;
  return {
    cidade: cidade.nome,
    uf: cidade.uf,
    custoDeVida,
    desemprego,
    preco: Math.round(frete + ((fora || aqui) && !noMesmo ? POR_PESSOA_LA_FORA : POR_PESSOA) * vao.length + (despesaLa / 12) * MESES_DA_CHEGADA),
    despesaHoje,
    despesaLa,
    rendaHoje,
    rendaLa,
    rendaRecomeco: trabalho === 'procura' ? (pais && !noMesmo ? Math.min(primeiroSalarioDaNacao(pais) * indiceDeSalarios(e), rendaLa * 0.9) : rendaLa * salarioDoRecomeco(e, c)) : trabalho === 'desempregado' ? 0 : rendaHoje,
    trabalho,
    chance: trabalho === 'procura' || trabalho === 'desempregado' ? (pais && !noMesmo && trabalho === 'procura' ? chanceNaArea(e, pais) : chanceDeTrabalho(eu.n['inteligencia'] ?? 50, desemprego)) : 1,
    vao,
    naoVao: familia.flatMap((en) => { const com = en.q['mora_longe'] ? undefined : comQuemFica(e, en); return com ? [{ quem: en.id, com: com.id }] : []; }),
    ficam: familia.filter((en) => !vaiJunto(e, en, casa) && !en.q['mora_longe']).map((en) => en.id),
    casa,
    voltam: familia.filter((en) => en.q['mora_longe'] && en.t['cidade'] === nome).map((en) => en.id),
    ...(pais ? { pais } : {}),
    ...(visto ? { visto } : {}),
    precoDoVisto,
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
  // Quem tem casa quitada aqui paga aluguel lá: ninguém mora de graça na cidade nova.
  return e.idade >= 18 && (moraComOsPais(e) || (custo < 1 && eu.t['casa_em'] !== nome)) ? Math.max(custo, CASA_NOVA * custoDeVida) : custo;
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
  if (previa.visto && eu.q['pena']) return 'com pendência na Justiça, ninguém dá visto';
  const total = previa.preco + previa.precoDoVisto;
  const falta = faltaNaMao(e, total);
  return falta ? `a mudança ${falta}` : null;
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
function trocarDeLugar(e: EstadoVida, c: Conteudo, reg: Mudanca[], cidade: Lugar, origem: number): void {
  const lugar = e.entidades['lugar']!;
  const eu = e.entidades['eu']!;
  const antes = lugar.nome;
  const foiFora = moraFora(e);
  const noMesmo = cidade.pais !== undefined && nacaoOndeMora(e, c)?.id === cidade.pais.id;
  const previa = previaDaMudanca(e, c, cidade.nome)!;
  const natal = eu.t['cidade_natal'] ?? antes;

  // Quem vai foi decidido antes (a prévia): marcar a avó como longe não muda com quem o neto fica.
  for (const en of lacosDe(e)) {
    if (en.q['mora_longe']) {
      if (en.t['cidade'] === cidade.nome) perder(e, reg, en.id, 'mora_longe');
    } else if (!previa.vao.includes(en.id)) {
      definirTexto(e, reg, en.id, 'cidade', antes);
      ganhar(e, reg, en.id, 'mora_longe', origem);
      perder(e, reg, en.id, 'por_perto');
      if (e.idade >= 18) perder(e, reg, en.id, 'mora_junto');
    }
  }
  perder(e, reg, 'eu', 'tem_a_chave');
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
  definirTexto(e, reg, 'lugar', 'regiao', cidade.regiao);
  definirNumero(e, reg, 'lugar', 'desemprego', previa.desemprego);
  definirNumero(e, reg, 'lugar', 'custo_vida', previa.custoDeVida);
  for (const m of Object.keys(lugar.q)) if (!cidade.marcas.includes(m)) perder(e, reg, 'lugar', m);
  for (const m of cidade.marcas) ganhar(e, reg, 'lugar', m, origem);

  // Morar fora conta desde a chegada; a cada país novo, começa de novo.
  if (noMesmo) {
    // Outra cidade do mesmo país: o tempo de lá, a língua e os papéis continuam.
  } else if (cidade.pais) {
    // O tempo, a língua e os papéis são de cada país: outro país, outra vez do começo.
    for (const m of ['mora_fora', 'lingua_de_la', 'papeis_em_dia', 'reconhecido_la']) perder(e, reg, 'eu', m);
    ganhar(e, reg, 'eu', 'mora_fora', origem);
    // Quem é cidadão de lá (ou chega com um passaporte que vale lá) não tem visto para renovar.
    if (vistoPara(e, cidade.pais, 0).chance === 1) ganhar(e, reg, 'eu', 'papeis_em_dia', origem);
    if (!eu.q['ja_morou_fora']) ganhar(e, reg, 'eu', 'ja_morou_fora', origem);
    perder(e, reg, 'eu', 'servidor');
  } else for (const m of ['mora_fora', 'lingua_de_la', 'papeis_em_dia', 'reconhecido_la']) perder(e, reg, 'eu', m);
  if (!eu.t['cidade_natal']) definirTexto(e, reg, 'eu', 'cidade_natal', natal);
  somarQualidade(e, reg, 'eu', 'mudou_de_cidade', 1, origem);
  if (cidade.nome === natal) perder(e, reg, 'eu', 'longe_da_terra');
  else ganhar(e, reg, 'eu', 'longe_da_terra', origem);
  // O ano seguinte conta a chegada (ou a volta), e a escola nova de quem foi junto sem escolher.
  if (e.idade >= 18) {
    const voltou = foiFora && !cidade.pais;
    const evento = voltou ? 'a_volta_de_fora' : cidade.pais ? 'o_primeiro_inverno' : cidade.nome === natal ? 'a_volta_para_casa' : 'primeiro_domingo_longe';
    if (!noMesmo && !e.agenda.some((a) => a.evento === evento)) e.agenda.push({ evento, ano: e.ano + 1, origem });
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
  const veioDeFora = moraFora(e);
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
      return { texto: acertarCidade(`Você queria mudar para ${cidade.nome}. ${par.nome} disse que não ia, ${pq.texto}. As caixas de papelão ficaram dobradas atrás da porta.`), resumo: acertarCidade(`quis mudar para ${cidade.nome}, e ${par.nome} não quis`), ...(causas ? { causas } : {}) };
    }
    aceito = ` ${par.nome} topou, ${pq.texto}.`;
  }
  const { pais, visto } = previa;
  // Outra cidade do mesmo país de fora: nem visto, nem recomeço.
  const noMesmo = pais !== undefined && !visto;
  const foram = quemFoi(e, previa);
  if (pais && visto && previa.precoDoVisto > 0) {
    tirarDeQuemJoga(e, reg, previa.precoDoVisto, 'exterior');
    if (aleatorio(e.rng) >= visto.chance) {
      somar(e, reg, 'eu', 'felicidade', -3);
      const nao = visto.chance >= 0.5 ? 'e ninguém explicou por quê' : visto.porque;
      return { texto: `O visto para ${daNacao(pais)} foi negado: ${nao}. O envelope era fino, e você soube antes de abrir. Os ${formatarDinheiro(previa.precoDoVisto)} da taxa não voltam.`, resumo: `teve o visto para ${daNacao(pais)} negado`, ...(causas ? { causas } : {}) };
    }
  }
  tirarDeQuemJoga(e, reg, previa.preco, 'mercado');
  const humor = humorDaMudanca(e, previa);
  trocarDeLugar(e, c, reg, cidade, origem);
  somar(e, reg, 'eu', 'felicidade', humor);
  let emprego = '';
  const antesDaMudanca = eu.n['renda'] ?? 0;
  if (previa.trabalho === 'procura') {
    const deu = aleatorio(e.rng) < previa.chance;
    if (pais && !noMesmo && !deu) apertarOCinto(e, reg, previa.rendaRecomeco);
    definirNumero(e, reg, 'eu', 'renda', Math.round(deu ? previa.rendaLa : previa.rendaRecomeco));
    if (!deu && (eu.n['nivel'] ?? 0) > 0) somar(e, reg, 'eu', 'nivel', -1);
    const mes = formatarDinheiro((eu.n['renda'] ?? 0) / 12);
    emprego = deu ? ` Achou trabalho na sua área, por ${mes} por mês.` : pais && !noMesmo ? ` ${sortear(e.rng, ['O diploma ficou na mala. Você começou lavando prato', 'Ninguém leu o seu currículo até o fim. Você começou na faxina', 'O primeiro trabalho foi carregar caixa, de madrugada', 'O primeiro crachá veio com o nome errado, numa cozinha'])}: ${mes} por mês.` : previa.rendaRecomeco >= antesDaMudanca * QUASE_O_MESMO ? ` A vaga que apareceu na sua área pedia o mesmo e pagava um pouco menos: ${mes} por mês.` : ` Na sua área ninguém chamou, e você recomeçou por baixo: ${mes} por mês.`;
  } else if (previa.trabalho === 'desempregado') {
    if (aleatorio(e.rng) < previa.chance) {
      definirNumero(e, reg, 'eu', 'renda', Math.round(previa.rendaLa));
      emprego = ` No segundo mês apareceu trabalho: ${formatarDinheiro(previa.rendaLa / 12)} por mês.`;
    } else emprego = ' O emprego ainda não apareceu.';
  }
  if ((pais || veioDeFora) && !noMesmo) return { texto: `${chegada(e, antes, cidade)}${aceito}${foram}${emprego}`, resumo: pais ? `foi morar ${daNacao(pais, 'na')}` : `voltou para o Brasil`, ...(causas ? { causas } : {}) };
  const volta = eu.t['cidade_natal'] === cidade.nome;
  const inicio = volta ? sortear(e.rng, [`Voltou para ${cidade.nome}. A rua era a mesma, e você, não.`, `Voltou para ${cidade.nome}, e o porteiro perguntou se era visita.`]) : sortear(e.rng, [`Trocou ${antes} por ${cidade.nome}, com a vida dentro de um caminhão.`, `Saiu de ${antes} de madrugada e chegou a ${cidade.nome} com fome e com a chave errada.`, `Mudou de ${antes} para ${cidade.nome}. O sofá não passou na porta, e ficou na calçada, para quem quisesse.`, `Deixou ${antes} num domingo e acordou em ${cidade.nome} numa segunda, sem saber onde ficava a padaria.`]);
  return { texto: acertarCidade(`${inicio}${aceito}${foram}${emprego}`), resumo: acertarCidade(volta ? `voltou para ${cidade.nome}` : `se mudou de ${antes} para ${cidade.nome}`), ...(causas ? { causas } : {}) };
}

const lista = (nomes: string[]): string => (nomes.length < 2 ? nomes.join('') : `${nomes.slice(0, -1).join(', ')} e ${nomes.at(-1)}`);

/** Quem foi junto e quem ficou, dito com nome: é daqui que se sabe onde cada filho cresceu. */
function quemFoi(e: EstadoVida, previa: PreviaDaMudanca): string {
  const nome = (id: string): string => e.entidades[id]!.nome;
  const criancas = previa.vao.filter((id) => FILHOS.includes(id as never)).map(nome);
  const adultos = previa.ficam.filter((id) => FILHOS.includes(id as never) && !previa.naoVao.some((x) => x.quem === id)).map(nome);
  const aqui = e.entidades['lugar']!.nome;
  return [
    criancas.length > 0 ? ` ${lista(criancas)} ${criancas.length > 1 ? 'foram' : 'foi'} junto.` : '',
    ...previa.casa.map((x) => (x.vai ? ` ${nome(x.quem)} foi junto, ${x.porque}.` : ` ${nome(x.quem)} não quis ir, ${x.porque}, e ficou em ${aqui}.`)),
    ...previa.naoVao.map((x) => ` ${nome(x.quem)} não quis ir e ficou em ${aqui}, na casa de ${nome(x.com)}.`),
    adultos.length > 0 ? ` ${lista(adultos)} ${adultos.length > 1 ? 'ficaram' : 'ficou'} em ${aqui}, com a própria vida.` : '',
  ].join('');
}

/** O padrão de vida cabe no salário de quem recomeça. */
function apertarOCinto(e: EstadoVida, reg: Mudanca[], renda: number): void {
  const teto = Math.round(renda * CINTO);
  if ((e.entidades['eu']!.n['custo'] ?? 0) > teto) definirNumero(e, reg, 'eu', 'custo', teto);
}

/** A frase da chegada a outro país, ou da volta ao Brasil. */
function chegada(e: EstadoVida, antes: string, cidade: Lugar): string {
  if (!cidade.pais) return acertarCidade(sortear(e.rng, [`Voltou para o Brasil com duas malas e pediu um pão na chapa em português, só para ouvir.`, `Deixou ${antes} e desembarcou em ${cidade.nome} com a mala cheia de presente e de casaco inútil.`, `Voltou. No aeroporto, chorou na placa da saída, e o rapaz do táxi fingiu que era alergia.`]));
  const la = daNacao(cidade.pais, 'na');
  return acertarCidade(sortear(e.rng, [`Foi morar ${la}. A vida coube em duas malas de vinte e três quilos, e sobrou gente do lado de fora do vidro.`, `Trocou ${antes} por ${cidade.nome}. No primeiro dia, pediu um café e recebeu outra coisa.`, `Desembarcou em ${cidade.nome} com um casaco emprestado e o endereço de um primo de um amigo.`, `Mudou-se para ${cidade.nome}, ${la}. O silêncio da primeira noite tinha outro sotaque.`]));
}

/** A cidadania do país em que se mora (a cena conta o juramento). */
export function ganharCidadania(e: EstadoVida, c: Conteudo, reg: Mudanca[], origem: number): void {
  const d = nacaoOndeMora(e, c);
  const tem = (e.entidades['eu']!.t['cidadania'] ?? '').split(',').filter(Boolean);
  if (d && !tem.includes(d.id)) definirTexto(e, reg, 'eu', 'cidadania', [...tem, d.id].join(','));
  ganhar(e, reg, 'eu', 'papeis_em_dia', origem);
}

/** A cidade que a cena pede: o nome, ou o tipo (a capital do estado, o interior, a praia, onde há vaga, a terra natal). */
function destinoDaCena(e: EstadoVida, c: Conteudo, para: string): Lugar | undefined {
  const lugar = e.entidades['lugar'];
  if (!lugar) return undefined;
  if (para === 'europa' || para === 'pais_rico' || para === 'vizinho') {
    const serve = (d: DefNacao): boolean => (para === 'europa' ? d.regiao === 'europa' : para === 'vizinho' ? d.bloco === 'pacto' : marcasDaNacao(d).includes('pais_rico'));
    const nacoes = c.frentes.nacoes.filter((d) => d.brasileiros && serve(d) && d.cidade !== lugar.nome);
    return nacoes.length > 0 ? daNacaoLugar(sortear(e.rng, nacoes)) : undefined;
  }
  const outras = c.mundo.cidades.filter((x) => x.nome !== lugar.nome).map(daCidade);
  const perto = (lista: Lugar[]): Lugar | undefined => {
    const uf = lista.filter((x) => x.uf === lugar.t['uf']);
    const regiao = lista.filter((x) => x.regiao === lugar.t['regiao']);
    const daVez = uf.length > 0 ? uf : regiao.length > 0 ? regiao : lista;
    return daVez.length > 0 ? sortear(e.rng, daVez) : undefined;
  };
  if (para === 'natal') return cidadeDe(c, e.entidades['eu']!.t['cidade_natal']);
  if (para === 'capital' || para === 'interior' || para === 'litoral') return perto(outras.filter((x) => x.marcas.includes(para)));
  if (para === 'emprego') {
    const aqui = lugar.n['desemprego'] ?? 0.08;
    const melhores = outras.filter((x) => x.desemprego < aqui - 0.005);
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

/** A cidade de quem mora longe. O save antigo não guardava qual: morando fora, é a terra da família; no Brasil, sempre a mesma outra cidade. */
export function cidadeDeQuemMoraLonge(e: EstadoVida, c: Conteudo, en: Entidade): string {
  if (en.t['cidade']) return en.t['cidade'];
  const daqui = e.entidades['lugar']?.nome;
  if (moraFora(e)) return cidadeNoBrasil(e);
  const outras = c.mundo.cidades.filter((x) => x.nome !== daqui);
  return outras[((en.nascimento ?? 0) * 7 + en.nome.length * 31) % outras.length]!.nome;
}

/** O desemprego da cidade de uma pessoa: o de onde você mora, ou o da cidade dela. */
export function desempregoOndeMora(e: EstadoVida, c: Conteudo, en: Entidade): number {
  const dela = en.q['mora_longe'] ? cidadeDe(c, cidadeDeQuemMoraLonge(e, c, en))?.desemprego : undefined;
  return dela ?? e.entidades['lugar']?.n['desemprego'] ?? 0.08;
}

/** Onde quem vai herdar mora, quando não é onde você mora: a cidade dele ou, no caso do sobrinho, a dos pais dele. */
export function ondeMoraOHerdeiro(antiga: EstadoVida, c: Conteudo, quem: Entidade | undefined, de?: string): string | undefined {
  const casa = quem ?? (de ? antiga.entidades[de] : undefined);
  if (casa?.q['mora_longe']) return cidadeDeQuemMoraLonge(antiga, c, casa);
  // O irmão que morreu antes da sua mudança (ou sumiu) nunca atravessou a fronteira: a família dele é da terra de vocês.
  if (!quem && casa && moraFora(antiga) && (casa.vivo === false || casa.q['ausente'])) return cidadeNoBrasil(antiga);
  return undefined;
}

/**
 * Quem herda começa a vida na cidade em que morava: o filho que ficou quando você se mudou abre a história de lá. E a
 * distância de cada pessoa passa a ser a até ele, não a até quem morreu. Devolve a frase que diz onde ele vive e por quê.
 */
export function assentarHerdeiro(e: EstadoVida, c: Conteudo, antiga: EstadoVida, quem: Entidade | undefined, causa: number, de?: string): string {
  const lugar = e.entidades['lugar'];
  if (!lugar) return '';
  const onde = (en: Entidade): string | undefined => (en.q['mora_longe'] ? cidadeDeQuemMoraLonge(antiga, c, en) : daqui);
  // A criança que perde quem cuidava dela em outro país volta para a terra da família.
  const natal = antiga.entidades['eu']?.t['cidade_natal'];
  const daqui = lugar.nome;
  const dele = ondeMoraOHerdeiro(antiga, c, quem, de);
  const antigas = Object.values(antiga.entidades).filter((x) => x.tipo === 'pessoa');
  const eraDe = (en: Entidade): Entidade | undefined => antigas.find((x) => x.nome === en.nome && x.nascimento === en.nascimento);
  // Com a mãe ou o pai vivo na mesma casa, a criança fica onde está.
  const cuidado = ['mae', 'pai'].some((id) => {
    const en = e.entidades[id];
    return en && en.vivo !== false && !en.q['ausente'] && !eraDe(en)?.q['mora_longe'];
  });
  const orfao = !dele && e.idade < 18 && moraFora(e) && !cuidado;
  const cidade = cidadeDe(c, dele ?? (orfao ? natal : undefined));
  const minha = cidade?.nome ?? daqui;
  for (const en of Object.values(e.entidades)) {
    if (en.tipo !== 'pessoa' || en.id === 'eu' || en.vivo === false) continue;
    const era = eraDe(en);
    delete en.q['mora_longe'];
    delete en.q['outro_pais'];
    delete en.t['cidade'];
    if (!era || onde(era) === minha) continue;
    en.q['mora_longe'] = { v: 1, ano: e.ano, idade: e.idade, causa };
    const dela = onde(era);
    if (dela) en.t['cidade'] = dela;
    if (nacaoDaCidade(c, dela)?.id !== nacaoDaCidade(c, minha)?.id) en.q['outro_pais'] = { v: 1, ano: e.ano, idade: e.idade, causa };
  }
  // Quem herda e vive em outro país continua a vida de lá, com a língua que já fala.
  const fica = cidade ? cidade.regiao === 'exterior' : moraFora(e);
  if (fica) {
    const quemHerda = e.entidades['eu']!;
    for (const m of ['mora_fora', 'ja_morou_fora', 'lingua_de_la', 'papeis_em_dia', 'reconhecido_la']) quemHerda.q[m] = { v: 1, ano: e.ano, idade: e.idade, causa };
    if (natal) {
      quemHerda.t['cidade_natal'] = natal;
      quemHerda.q['longe_da_terra'] = { v: 1, ano: e.ano, idade: e.idade, causa };
    }
  }
  const mudou = antiga.entidades['eu']?.q['mora_fora'];
  if (!cidade || minha === daqui) return moraFora(e) ? morouLa(e, c, minha, mudou?.ano) : '';
  const eu = e.entidades['eu']!;
  eu.n['custo'] = Math.round(((eu.n['custo'] ?? 0) * cidade.custoDeVida) / (lugar.n['custo_vida'] ?? 1));
  lugar.nome = cidade.nome;
  lugar.t['uf'] = cidade.uf;
  lugar.t['regiao'] = cidade.regiao;
  lugar.n['desemprego'] = cidade.desemprego;
  lugar.n['custo_vida'] = cidade.custoDeVida;
  lugar.q = Object.fromEntries(cidade.marcas.map((x) => [x, { v: 1, ano: e.ano, idade: e.idade, causa }]));
  if (orfao) return `Sem ninguém que cuidasse de você em ${daqui}, você voltou para ${minha}, a terra da família.`;
  const ondeE = cidade.pais ? `${minha}, ${daNacao(cidade.pais, 'na')}` : minha;
  const velho = antiga.entidades['eu']!.nome;
  return acertarCidade(moraFora(antiga) ? `Você mora em ${ondeE}, e a vida é lá: quem vivia em ${daqui} era ${velho}.` : `Você mora em ${ondeE}, longe da casa de ${velho}.`);
}

/** Quem herda no país de fora diz desde quando: quem nasceu lá, e quem foi levado. */
function morouLa(e: EstadoVida, c: Conteudo, cidade: string, chegou: number | undefined): string {
  const d = nacaoDaCidade(c, cidade);
  const la = d ? `${cidade}, ${daNacao(d, 'na')}` : cidade;
  if (chegou === undefined) return acertarCidade(`Você mora em ${la}.`);
  const idade = chegou - e.anoNascimento;
  if (idade < 0) return acertarCidade(`Você nasceu e mora em ${la}: a família chegou lá em ${chegou}.`);
  return acertarCidade(`Você mora em ${la}, para onde a família foi em ${chegou}, quando você tinha ${idade === 1 ? '1 ano' : idade === 0 ? 'meses de vida' : `${idade} anos`}.`);
}

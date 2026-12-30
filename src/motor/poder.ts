/**
 * Poder: influência (quanto o mundo escuta quem joga), fama, popularidade e
 * cargos. A influência anda todo ano para um alvo feito de patrimônio, cargo,
 * fama, bens (o jatinho, o jornal), empresa grande e linhagem; decide eleições
 * e abre portas no conteúdo. Cargos eletivos (mundo.json › cargos) se disputam
 * pela folha Carreira nos anos de eleição (municipal nos múltiplos de 4, geral
 * dois anos depois), com campanha paga; o mandato acaba sozinho. Coroa e
 * regime são cargos vitalícios que o conteúdo dá (sucessão, golpe). Quem
 * governa tem popularidade; abaixo do ponto crítico, o cargo balança (storylet
 * agendado). Decretos são storylets que mexem no país (`pais.impulso`).
 */
import { crencaNoVoto } from './doxa.ts';
import { moraFora } from './fora.ts';
import { empresasDe, entradaQueDefiniu, indiceDeSalarios, patrimonioTotal } from './campos.ts';
import { CONQUISTAS, esferas, influenciaPolitica } from './influencia.ts';
import { statusDosBens } from './bens.ts';
import { noGenero, largarEmprego, tentouEsteAno } from './carreira.ts';
import type { Conteudo } from './conteudo.ts';
import { faltaNaMao } from './bolso.ts';
import { primeiroInedito } from './inedito.ts';
import { tirarDeQuemJoga } from './empresa.ts';
import type { DefCargo } from './esquema.ts';
import type { Momento } from './pais.ts';
import { definirNumero, definirTexto, ganhar, lancar, novaEntrada, perder, somar } from './livro.ts';
import { influenciaDoPatrimonio, KRATOS, POPULARIDADE_CRITICA, RITMO_INFLUENCIA, RITMO_POPULARIDADE, SUBSIDIARIAS_DO_CONGLOMERADO } from './regras.ts';
import { custoDaCoroa } from './coroa.ts';
import { aleatorio, normal } from './rng.ts';
import { formatarDinheiro } from './texto.ts';
import type { Entrada, EstadoVida, Mudanca } from './tipos.ts';

export type OperacaoPoder = { tipo: 'candidatarCargo'; cargo: string };

export function ehOperacaoDePoder(op: { tipo: string }): op is OperacaoPoder {
  return op.tipo === 'candidatarCargo';
}

export function defCargo(c: Conteudo, id: string | undefined): DefCargo | undefined {
  return c.mundo.cargos.find((x) => x.id === id);
}

export function cargoDe(e: EstadoVida, c: Conteudo): DefCargo | undefined {
  return defCargo(c, e.entidades['eu']?.t['cargo']);
}

/** "de Campinas", "de SP", "do Brasil". */
export function ondeDoCargo(e: EstadoVida, def: DefCargo): string {
  const lugar = e.entidades['lugar'];
  const [artigo, nome] = ESTADOS[lugar?.t['uf'] ?? ''] ?? ['', lugar?.t['uf'] ?? ''];
  const com = { de: { o: 'do', a: 'da', '': 'de' }[artigo], por: { o: 'pelo', a: 'pela', '': 'por' }[artigo] };
  return def.onde.replace('{cidade}', lugar?.nome ?? '').replace(/(de|por) \{uf\}/, (_, p: 'de' | 'por') => `${com[p]} ${nome}`);
}

/** O estado como se fala: "pelo Rio Grande do Sul", "por Minas Gerais" (saía "por RS" e "por DF"). */
const ESTADOS: Record<string, readonly ['o' | 'a' | '', string]> = {
  AC: ['o', 'Acre'], AL: ['', 'Alagoas'], AP: ['o', 'Amapá'], AM: ['o', 'Amazonas'], BA: ['a', 'Bahia'], CE: ['o', 'Ceará'], DF: ['o', 'Distrito Federal'], ES: ['o', 'Espírito Santo'], GO: ['', 'Goiás'],
  MA: ['o', 'Maranhão'], MT: ['', 'Mato Grosso'], MS: ['', 'Mato Grosso do Sul'], MG: ['', 'Minas Gerais'], PA: ['o', 'Pará'], PB: ['a', 'Paraíba'], PR: ['o', 'Paraná'], PE: ['', 'Pernambuco'], PI: ['o', 'Piauí'],
  RJ: ['o', 'Rio de Janeiro'], RN: ['o', 'Rio Grande do Norte'], RS: ['o', 'Rio Grande do Sul'], RO: ['', 'Rondônia'], RR: ['', 'Roraima'], SC: ['', 'Santa Catarina'], SP: ['', 'São Paulo'], SE: ['', 'Sergipe'], TO: ['o', 'Tocantins'],
};

/** O nome do cargo onde você está: na capital federal, quem senta na assembleia é deputado distrital. */
export function nomeDaCadeira(e: EstadoVida, def: DefCargo): string {
  const nome = def.id === 'deputado_estadual' && e.entidades['lugar']?.t['uf'] === 'DF' ? 'deputado distrital|deputada distrital' : def.nome;
  return noGenero(nome, e.entidades['eu']!.genero);
}

/** A urna de uma cena, pelo id do cargo: a reeleição (`mesmo`) é de quem já está lá. */
export function daUrna(e: EstadoVida, eleicao: string): string | null {
  if (eleicao === 'mesmo' || eleicao === 'presidente') return null;
  const daCidade = eleicao === 'vereador' || eleicao === 'prefeito';
  return foraDaUrna(e, { esfera: daCidade ? 'municipal' : 'geral', onde: daCidade ? 'de {cidade}' : 'por {uf}' });
}

/** Há quantos anos você mora na cidade (ou no estado) onde quer se eleger; quem nunca se mudou, desde sempre. */
function anosDeCasa(e: EstadoVida, campo: 'nome' | 'uf'): number {
  for (let i = e.historico.length - 1; i >= 0; i--) {
    const h = e.historico[i]!;
    if (e.ano - h.ano >= ANOS_DE_DOMICILIO) return Infinity;
    if (h.mudancas?.some((m) => m.c === `lugar.${campo}`)) return e.ano - h.ano;
  }
  return Infinity;
}

/** Quem chegou outro dia não se elege na cidade que mal sabe o seu nome. */
const ANOS_DE_DOMICILIO = 2;

/** Por que a urna deste lugar não é sua: o Distrito Federal não tem prefeito nem Câmara de cidade, e quem acabou de chegar espera. */
export function foraDaUrna(e: EstadoVida, def: Pick<DefCargo, 'esfera' | 'onde'>): string | null {
  if (def.esfera === 'municipal' && e.entidades['lugar']?.t['uf'] === 'DF') return 'o Distrito Federal não elege prefeito nem vereador';
  const campo = def.onde.includes('{cidade}') ? 'nome' : def.onde.includes('{uf}') ? 'uf' : null;
  return campo && anosDeCasa(e, campo) < ANOS_DE_DOMICILIO ? 'você chegou outro dia: a lei pede tempo de moradia' : null;
}

/** O ano da próxima eleição para o cargo (eleição municipal nos anos múltiplos de 4; geral, dois anos depois). */
export function proximaEleicao(ano: number, def: DefCargo): number {
  const resto = def.esfera === 'municipal' ? 0 : 2;
  const desde = def.esfera === 'municipal' ? ano : Math.max(ano, 1890);
  return desde + ((resto - (desde % 4) + 4) % 4);
}

/** Com até tantos anos de mandato pela frente, dá para disputar outro cargo: a eleição geral cai no meio do mandato da cidade. */
export const MEIO_DO_MANDATO = 2;

/** O ano em que o Código Eleitoral deu o voto às mulheres. */
export const VOTO_DA_MULHER = 1932;

/**
 * O voto das mulheres, antes e depois de 1932: a mulher adulta não vota nem se candidata (`eu.sem_voto`), e no ano do
 * Código Eleitoral a marca sai com uma linha própria. De 1932 em diante, nada muda.
 */
export function oVotoDela(e: EstadoVida, reg: Mudanca[]): void {
  const eu = e.entidades['eu']!;
  if (eu.genero !== 'f') return;
  if (e.ano < VOTO_DA_MULHER) {
    if (e.idade >= 18) ganhar(e, reg, 'eu', 'sem_voto', null);
    return;
  }
  const antes = eu.q['sem_voto'];
  if (!antes) return;
  const mud: Mudanca[] = [];
  perder(e, mud, 'eu', 'sem_voto');
  const entrada = novaEntrada(e, { tipo: 'regra', causa: 'regra', ref: 'pais:voto', texto: 'O Código Eleitoral saiu em fevereiro, e a mulher vota. Você leu a linha duas vezes, em voz alta, para a casa inteira ouvir.' });
  entrada.resumo = 'ganhou o direito de votar';
  lancar(e, entrada, mud);
}

/** Chance de ganhar: influência contra a dificuldade do cargo, a imagem pública (na reeleição, a aprovação do mandato) e a aparência. */
export function chanceDeEleicao(e: EstadoVida, c: Conteudo, def: DefCargo, campanha = 0): number {
  const eu = e.entidades['eu']!;
  const imagem = ((eu.n['popularidade'] ?? 50) - 50) / 3;
  // A influência política (o cargo, a popularidade, a mídia, o lobby, a linhagem) pesa metade da influência inteira.
  const x = ((eu.n['influencia'] ?? 0) - def.dificuldade + imagem) / 7 + influenciaPolitica(e, c) / 14 + ((eu.n['aparencia'] ?? 50) - 50) / 50 + crencaNoVoto(e, !!eu.t['cargo']) + campanha;
  return Math.min(0.95, Math.max(0.03, 1 / (1 + Math.exp(-x))));
}

export function motivoParaNaoOperarPoder(e: EstadoVida, c: Conteudo, op: OperacaoPoder): string | null {
  const eu = e.entidades['eu']!;
  const def = defCargo(c, op.cargo);
  if (!def || def.esfera === 'vitalicio') return 'escolha o cargo';
  if (moraFora(e)) return 'a eleição é no Brasil, e você mora fora';
  const atual = cargoDe(e, c);
  if (atual?.esfera === 'vitalicio') return 'quem tem coroa não disputa eleição';
  // Sob o Regime, não há eleição geral; a municipal continua, de fachada (D-03).
  if (e.entidades['pais']?.q['regime'] && def.esfera === 'geral') return 'sob o Regime, não há eleição';
  if (eu.q['sem_voto'] || (eu.genero === 'f' && e.ano < VOTO_DA_MULHER)) return `a lei de ${e.ano} não deixa mulher votar nem se candidatar`;
  if (e.idade < def.idade) return `só a partir dos ${def.idade} anos`;
  const daqui = foraDaUrna(e, def);
  if (daqui && def.esfera === 'municipal' && e.entidades['lugar']?.t['uf'] === 'DF') return daqui;
  const ano = proximaEleicao(e.ano, def);
  if (ano !== e.ano) return `a próxima eleição é em ${ano}`;
  if (daqui) return daqui;
  if (atual && atual.id !== def.id && (eu.n['mandato'] ?? 0) > MEIO_DO_MANDATO) return 'cumpra metade do mandato antes';
  if (def.seguidos !== undefined && mandatosSeguidos(e, def) >= def.seguidos) return `já foram ${def.seguidos} mandatos seguidos`;
  if ((eu.n['influencia'] ?? 0) < def.influencia) return `precisa de influência ${def.influencia}`;
  if (tentouEsteAno(e, 'poder:candidatarCargo') || disputouNoAno(e)) return 'uma candidatura por eleição';
  const semDireitos = inelegivel(e);
  if (semDireitos) return semDireitos;
  if (recusouAUrna(e, c)) return 'você já decidiu ficar fora desta eleição';
  const falta = faltaNaMao(e, def.campanha);
  if (falta) return `a campanha ${falta}`;
  return null;
}

/**
 * Os mandatos seguidos no cargo que quem joga ocupa agora: a eleição que o deu e as reeleições depois dela, contadas
 * do livro (a mesma frase que diz "para o 2º mandato"). Fora do cargo, zero: quem ficou um mandato fora volta do um.
 */
export function mandatosSeguidos(e: EstadoVida, def: DefCargo): number {
  const eu = e.entidades['eu']!;
  if (eu.t['cargo'] !== def.id) return 0;
  const o = eu.genero === 'f' ? 'a' : 'o';
  const nome = nomeDaCadeira(e, def);
  const onde = ondeDoCargo(e, def);
  let n = 0;
  for (let i = e.historico.length - 1; i >= 0; i--) {
    const h = e.historico[i]!;
    const r = h.escolha?.resumo ?? h.resumo;
    if (r === `foi reeleit${o} ${nome} ${onde}`) n++;
    else if (r === `foi eleit${o} ${nome} ${onde}`) return n + 1;
  }
  return n;
}

/** Assume um cargo eletivo: vira o trabalho de quem joga, com salário, mandato e popularidade inicial. */
function assumir(e: EstadoVida, reg: Mudanca[], def: DefCargo, origem: number): void {
  const eu = e.entidades['eu']!;
  largarEmprego(e, reg);
  definirTexto(e, reg, 'eu', 'cargo', def.id);
  definirNumero(e, reg, 'eu', 'mandato', def.mandato);
  definirNumero(e, reg, 'eu', 'renda', Math.round(def.salario * indiceDeSalarios(e)));
  definirTexto(e, reg, 'eu', 'ocupacao', nomeDaCadeira(e, def));
  definirTexto(e, reg, 'eu', 'setor', 'publico');
  // O mandato começa com a imagem de quem ganhou, mais a lua de mel (quem venceu tem ao menos o crédito de quem votou).
  definirNumero(e, reg, 'eu', 'popularidade', Math.min(90, Math.max(45, (eu.n['popularidade'] ?? 50) + 5)));
  ganhar(e, reg, 'eu', 'politico', origem);
}

/** A entrada que conta uma eleição de quem joga, pela folha ou por uma cena: a frase é a mesma. */
const DE_URNA = /^(foi (re)?eleit[oa] |perdeu a eleição para )/;
const urnaDe = (h: Entrada): boolean => DE_URNA.test(h.escolha?.resumo ?? h.resumo ?? '');

/** Quem joga já concorreu a alguma coisa, ganhando ou perdendo. */
export const jaConcorreu = (e: EstadoVida): boolean => e.historico.some(urnaDe);

/** Já houve uma candidatura neste ano, por uma cena. */
function disputouNoAno(e: EstadoVida): boolean {
  for (let i = e.historico.length - 1; i >= 0 && e.historico[i]!.ano === e.ano; i--) if (urnaDe(e.historico[i]!)) return true;
  return false;
}

/** Anos sem poder se candidatar depois de uma condenação. */
export const ANOS_INELEGIVEL = 8;
/** Quem foi condenado perdeu os direitos políticos por oito anos: nem a folha nem a cena põem o nome na urna (I-518). */
export function inelegivel(e: EstadoVida): string | null {
  const q = e.entidades['eu']!.q['condenado'];
  return q && q.v > 0 && e.ano - q.ano < ANOS_INELEGIVEL ? `a condenação tirou os seus direitos políticos até ${q.ano + ANOS_INELEGIVEL}` : null;
}

/** Neste ano, uma cena já ofereceu a urna e a resposta foi não. */
function recusouAUrna(e: EstadoVida, c: Conteudo): boolean {
  for (let i = e.historico.length - 1; i >= 0 && e.historico[i]!.ano === e.ano; i--) {
    const h = e.historico[i]!;
    const opcoes = h.escolha && h.ref ? c.porId.get(h.ref)?.escolhas : undefined;
    if (opcoes?.some((x) => x.teste?.eleicao) && !opcoes[h.escolha!.indice]?.teste?.eleicao) return true;
  }
  return false;
}

/**
 * A urna numa cena (`teste: { eleicao }`): o cargo que se disputa, a chance pela mesma conta da folha Carreira e a posse
 * de quem ganha. Antes, o convite do partido dava o salário e o título de vereador sem dar o cargo: não havia mandato,
 * nem cena de quem governa, nem fim.
 */
export function cargoDaUrna(e: EstadoVida, c: Conteudo, eleicao: string): DefCargo | undefined {
  return eleicao === 'mesmo' ? cargoDe(e, c) : defCargo(c, eleicao);
}

export function apurar(e: EstadoVida, c: Conteudo, reg: Mudanca[], eleicao: string, ganhou: boolean, origem: number): string | null {
  const def = cargoDaUrna(e, c, eleicao);
  if (!def) return null;
  const eu = e.entidades['eu']!;
  const o = eu.genero === 'f' ? 'a' : 'o';
  const nome = nomeDaCadeira(e, def);
  if (!ganhou) {
    somar(e, reg, 'eu', 'influencia', 2);
    return `perdeu a eleição para ${nome}`;
  }
  const reeleito = eu.t['cargo'] === def.id;
  const onde = ondeDoCargo(e, def);
  assumir(e, reg, def, origem);
  return `foi ${reeleito ? 're' : ''}eleit${o} ${nome} ${onde}`;
}

/**
 * A votação: a chance diz onde ela cai, com o acaso do dia. Quem perde e era favorito perde por pouco, e não sempre com
 * 49%; o que passaria do meio volta para o lado de cá (onze de dezessete derrotas lidas tinham o mesmo número).
 */
export function votosDaUrna(chance: number, ganhou: boolean, acaso: number): number {
  const base = 50 + (chance - 0.5) * 36 + acaso + (ganhou ? 4 : -4);
  const votos = ganhou ? (base < 51 ? 51 + (51 - base) / 3 : base) : base > 49 ? 49 - (base - 49) / 1.5 : base;
  return Math.round(Math.min(78, Math.max(4, votos)));
}

/** A candidatura nasce da anterior (a reeleição, a revanche da derrota, o degrau seguinte) ou, a primeira, da filiação. */
function causasDaCandidatura(e: EstadoVida): number[] {
  for (let i = e.historico.length - 1; i >= 0; i--) if (urnaDe(e.historico[i]!)) return [e.historico[i]!.id];
  const filiacao = e.entidades['eu']!.q['filiado']?.causa;
  return filiacao !== undefined && filiacao !== null ? [filiacao] : [];
}

export function operarPoder(
  e: EstadoVida,
  c: Conteudo,
  op: OperacaoPoder,
  reg: Mudanca[],
  origem: number,
): { texto: string; resumo: string; causas: number[] } {
  const eu = e.entidades['eu']!;
  const def = defCargo(c, op.cargo)!;
  const causas = causasDaCandidatura(e);
  const custo = tirarDeQuemJoga(e, reg, def.campanha, 'mercado');
  const chance = chanceDeEleicao(e, c, def);
  const ganhou = aleatorio(e.rng) < chance;
  const votos = votosDaUrna(chance, ganhou, normal(e.rng, 0, 4));
  const nome = nomeDaCadeira(e, def);
  const onde = ondeDoCargo(e, def);
  const o = eu.genero === 'f' ? 'a' : 'o';
  if (ganhou) {
    const reeleito = eu.t['cargo'] === def.id;
    // Os mandatos que o livro já conta para o mesmo cargo, no mesmo lugar: a reeleição diz qual é.
    const mandato = 1 + e.historico.filter((h) => [`foi eleit${o} ${nome} ${onde}`, `foi reeleit${o} ${nome} ${onde}`].includes(h.escolha?.resumo ?? h.resumo ?? '')).length;
    assumir(e, reg, def, origem);
    const verbo = reeleito ? `reeleit${o}` : `eleit${o}`;
    const qual = mandato > 1 ? ` para o ${mandato}º mandato` : '';
    return {
      texto: `Eleições de ${e.ano}: você foi ${verbo} ${nome} ${onde}${qual}, com ${votos}% dos votos e uma campanha de ${formatarDinheiro(custo)}.`,
      resumo: `foi ${verbo} ${nome} ${onde}`,
      causas,
    };
  }
  somar(e, reg, 'eu', 'influencia', 2);
  const resumo = `perdeu a eleição para ${nome}`;
  const derrota = 1 + e.historico.filter((h) => (h.escolha?.resumo ?? h.resumo) === resumo).length;
  return {
    texto:
      derrota > 1
        ? `Eleições de ${e.ano}: ${votos}% dos votos para ${nome} ${onde} não bastaram. Foi a ${derrota}ª derrota, e a campanha custou ${formatarDinheiro(custo)}.`
        : `Eleições de ${e.ano}: ${votos}% dos votos para ${nome} ${onde} não bastaram. A campanha custou ${formatarDinheiro(custo)}, e o seu nome ficou mais conhecido.`,
    resumo,
    causas,
  };
}

/** O que a influência persegue: patrimônio, cargo, fama, bens, empresas grandes (o conglomerado, mais) e linhagem. */
export function influenciaAlvo(e: EstadoVida, c: Conteudo): number {
  const eu = e.entidades['eu']!;
  const grupo = empresasDe(e);
  const valor = grupo.reduce((s, x) => s + (x.n['valor'] ?? 0), 0);
  const subsidiarias = grupo.reduce((s, x) => s + (x.n['subsidiarias'] ?? 0), 0);
  const grande = (valor >= 1e8 ? 6 : 0) + (subsidiarias >= SUBSIDIARIAS_DO_CONGLOMERADO ? 3 : 0);
  const linhagem = eu.q['principe'] || eu.q['herdeiro_regime'] ? 20 : eu.q['filho_de_politico'] ? 8 : 0;
  const alvo =
    influenciaDoPatrimonio(patrimonioTotal(e)) + statusDosBens(e, c) + 0.3 * (eu.n['fama'] ?? 0) + (cargoDe(e, c)?.poder ?? 0) + grande + linhagem;
  return Math.min(100, Math.max(0, alvo));
}

const BONUS_DA_FASE: Record<string, number> = { normal: 0, expansao: 10, recessao: -10, crise: -20 };

/** Há quantos anos quem joga está no poder, sem intervalo: trocar de cargo não zera, sair zera. */
export function anosNoPoder(e: EstadoVida): number {
  if (!e.entidades['eu']?.t['cargo']) return 0;
  let desde = e.ano;
  for (let i = e.historico.length - 1; i >= 0; i--) {
    const h = e.historico[i]!;
    const m = h.mudancas?.findLast((x) => x.c === 'eu.cargo' && x.t !== undefined);
    if (!m) continue;
    // O fim de um mandato e a posse no mesmo ano são o mesmo tempo de poder.
    if (m.t === '') return h.ano < desde ? e.ano - desde : e.ano - h.ano;
    desde = h.ano;
  }
  return e.ano - desde;
}

/** Kratos (I-294): o poder se gasta. Depois dos anos de graça, cada ano a mais puxa a popularidade para mais baixo. */
export function desgasteDoPoder(e: EstadoVida, c: Conteudo): number {
  const def = cargoDe(e, c);
  if (!def) return 0;
  return Math.min(KRATOS.teto, Math.max(0, anosNoPoder(e) - KRATOS.graca) * KRATOS.porAno) * (def.esfera === 'vitalicio' ? KRATOS.vitalicio : 1);
}

/** O ano do poder: influência e popularidade andam, o mandato corre. */
export function regraDoPoder(e: EstadoVida, c: Conteudo, fase: Momento, reg: Mudanca[]): void {
  const eu = e.entidades['eu']!;
  if (e.idade < 14) return;
  conquistasDoAno(e, c);
  const inf = eu.n['influencia'] ?? 0;
  const alvo = influenciaAlvo(e, c);
  if (Math.abs(alvo - inf) >= 0.3) somar(e, reg, 'eu', 'influencia', (alvo - inf) * RITMO_INFLUENCIA, 'poder');
  const def = cargoDe(e, c);
  if (!def) return;
  // Quem governa o país tem a aprovação do governo como popularidade (pais.ts); os outros cargos sentem a fase.
  const pop = eu.n['popularidade'] ?? 50;
  // A coroa da ilha cobra do povo de lá: a parte dos impostos e a taxa puxam a popularidade de quem é soberano (coroa.ts).
  if (!def.governa) somar(e, reg, 'eu', 'popularidade', (50 + (BONUS_DA_FASE[fase.id] ?? 0) - custoDaCoroa(e, 'ilha') - desgasteDoPoder(e, c) - pop) * RITMO_POPULARIDADE + normal(e.rng, 0, 3), 'poder');
  // Abaixo do ponto crítico, o cargo balança: na ilha, a greve geral; nos outros, a queda do cargo.
  const queda = def.id === 'soberano' ? 'greve_na_ilha' : def.esfera === 'vitalicio' ? 'queda_do_trono' : 'queda_do_cargo';
  if ((eu.n['popularidade'] ?? 50) < POPULARIDADE_CRITICA && c.porId.has(queda) && !e.agenda.some((a) => a.evento === queda)) {
    e.agenda.push({ evento: queda, ano: e.ano, origem: eu.q['politico']?.causa ?? eu.q['monarca']?.causa ?? eu.q['ditador']?.causa ?? eu.q['micronacao']?.causa ?? null });
  }
  if (def.esfera === 'vitalicio') return;
  // O último ano do mandato (0) é ano de eleição: dá para tentar a reeleição ainda no cargo.
  const restante = eu.n['mandato'] ?? 0;
  if (restante > 0) {
    definirNumero(e, reg, 'eu', 'mandato', restante - 1, 'poder');
    return;
  }
  // O mandato acabou: sem reeleição, volta a ser só quem era (com o nome conhecido).
  const fim: Mudanca[] = [];
  // O fim do mandato descende da eleição que o deu: o que vem depois do cargo (ex_politico) também.
  const posse = entradaQueDefiniu(e, 'eu', 'cargo');
  const entrada = novaEntrada(e, { tipo: 'regra', causa: 'regra', ref: 'poder:fim_do_mandato', texto: '', ...(posse !== null ? { causas: [posse] } : {}) });
  const nome = nomeDaCadeira(e, def);
  definirTexto(e, fim, 'eu', 'cargo', '');
  definirNumero(e, fim, 'eu', 'renda', 0);
  definirTexto(e, fim, 'eu', 'ocupacao', '');
  ganhar(e, fim, 'eu', 'ex_politico', entrada.id);
  entrada.texto = primeiroInedito(e, [
    `O mandato de ${nome} acabou. O telefone tocou bem menos na semana seguinte.`,
    `Acabou o mandato de ${nome}. A sala levou uma manhã para esvaziar, e quem carregou as caixas foi você.`,
    `No último dia como ${nome}, você apagou a luz da sala. No seguinte, passou na frente do prédio e ninguém se levantou.`,
  ]);
  entrada.resumo = `deixou o cargo de ${nome}`;
  lancar(e, entrada, fim);
}

/**
 * As conquistas do ano (influencia.ts): a esfera que passou de um degrau pela primeira vez vira uma entrada da linha do
 * tempo (em dourado) e uma qualidade de quem joga, que o epitáfio e o conteúdo leem.
 */
export function conquistasDoAno(e: EstadoVida, c: Conteudo): void {
  const eu = e.entidades['eu'];
  if (!eu) return;
  const valor = esferas(e, c);
  const novas = CONQUISTAS.filter((q) => !eu.q[q.id] && valor[q.esfera] >= q.nivel);
  for (const q of novas) {
    // Quem sobe dois ou três degraus no mesmo ano (quem herda um grupo) lê só o mais alto; os de baixo valem também.
    if (novas.some((outra) => outra.esfera === q.esfera && outra.nivel > q.nivel)) continue;
    const entrada = novaEntrada(e, { tipo: 'regra', causa: 'regra', ref: `conquista:${q.id}`, texto: `Conquista: ${q.nome}. ${q.frase}`, resumo: `conquistou "${q.nome}"` });
    const reg: Mudanca[] = [];
    for (const degrau of novas) if (degrau.esfera === q.esfera) ganhar(e, reg, 'eu', degrau.id, entrada.id);
    lancar(e, entrada, reg);
  }
}


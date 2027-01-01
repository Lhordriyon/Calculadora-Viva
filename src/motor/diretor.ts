/**
 * O diretor escolhe o que acontece no ano por saliência:
 * peso × especificidade × novidade × tensão.
 *
 * - especificidade: storylets com mais condições falam mais desta vida;
 * - novidade: o que apareceu nas vidas anteriores (memória) ou já nesta cede a vez;
 * - tensão: urgência declarada, e consequência fresca (a qualidade consultada
 *   surgiu há até 2 anos) pesa o dobro, para a causa e o efeito ficarem perto.
 *
 * Um storylet com escolha por ano (o toque é do jogador); agendados e marcos
 * passam na frente; personagens que agem entram na disputa.
 */
import { NA_PRISAO, SOLTURA } from './dike.ts';
import { anosParado, comEstadoParado, entradaDe, lerCaminho } from './campos.ts';
import { causasDe, clausulas, idadeDaCausaMaisRecente } from './condicoes.ts';
import { respostaDaSucessao } from './sucessao.ts';
import type { Conteudo } from './conteudo.ts';
import type { Storylet } from './esquema.ts';
import { ritmoDaHistoria, ritmoDaIdade } from './agon.ts';
import { fatorDoCansaco } from './krisis.ts';
import { fatorDoInedito, fatorNovidade } from './memoria.ts';
import { motivoDoNomos } from './nomos.ts';
import { ehVelorio, type Situacao } from './constantes.ts';
import { AGON, ENTRE_TENTACOES, PESO_DO_PROJETO, URNA_ESPERA, VEZ_DA_SITUACAO, VEZ_DA_TENTACAO, VEZ_DA_LACUNA, ENTRE_PASSOS_DO_SONHO, VEZ_DA_URNA, VEZ_DAS_PESSOAS, VEZ_DE_QUEM_CHEGA,
  VEZ_DO_COSTUME, VEZ_DO_OFICIO, ENTRE_OFICIOS, SEM_OFICIO_HA_MUITO, SEM_COSTUME_HA_MUITO, SEM_NEGOCIO_HA_MUITO, SEM_GENTE_HA_MUITO, PACIENCIA_DA_VOLTA } from './regras.ts';
import { quemOcupava } from './relacoes.ts';
import { lancar, novaEntrada } from './livro.ts';
import { aleatorio, inteiro, sortearIndice } from './rng.ts';
import { aceitaMorto, atoresPossiveis, comQuemCabe, elegivel, instanciaDe, cabeAqui, voltas } from './storylets.ts';
import type { EstadoVida, ItemAgenda, MemoriaJogador } from './tipos.ts';

export interface Candidato {
  s: Storylet;
  ator: string | undefined;
  causa: 'diretor' | 'npc';
  /** As causas de quem acontece: o diretor só as calcula para o escolhido (`comCausas`). */
  causas: number[];
  saliencia: number;
  /** Agendado, marco ou tensão alta: acontece sem depender do ritmo do ano. */
  urgente: boolean;
  /** Quem contou (a revelação de um segredo agendada com a fonte): o texto chama essa pessoa de {fonte}. */
  fonte?: string;
}

/** O storylet que só existe com um projeto de pé (lê `projeto_…`): a vida apoia a história começada (projetos.ts). */
const doProjeto = (s: Storylet): boolean => (s.condicoes?.marcas ?? []).some((m) => m.startsWith('projeto_') || m.startsWith('ator.projeto_'));

export function saliencia(s: Storylet, e: EstadoVida, ator: string | undefined, memoria: MemoriaJogador | undefined): number {
  const instancia = instanciaDe(s, ator);
  const especificidade = 1 + 0.25 * clausulas(s.condicoes) + (ator ? 0.25 : 0);
  const vezes = e.vistos[instancia]?.length ?? 0;
  const recente = idadeDaCausaMaisRecente(s.condicoes, e, ator);
  const fresca = recente !== undefined && e.idade - recente <= 2 ? 2 : 1;
  const apoio = doProjeto(s) ? PESO_DO_PROJETO : 1;
  return (s.peso ?? 1) * especificidade * fatorNovidade(memoria, instancia) * fatorDoInedito(memoria, e, s.id, instancia) * fatorDoCansaco(memoria, instancia) * (1 / (1 + vezes)) * (s.tensao ?? 1) * fresca * apoio * ritmoDaHistoria(s, e);
}

/** Entre vários atores possíveis, o preferido pelo storylet (ou todos, se ele não prefere). */
export function preferidos(s: Storylet, e: EstadoVida, atores: (string | undefined)[]): (string | undefined)[] {
  if (!s.preferir || atores.length < 2) return atores;
  const sinal = s.preferir[0] === '-' ? 1 : -1;
  const campo = s.preferir.slice('+ator.'.length);
  const valor = (a: string | undefined): number => (a ? (e.entidades[a]?.n[campo] ?? (Number(lerCaminho(e, `${a}.${campo}`)) || 0)) : 0);
  const melhor = atores.reduce((m, a) => (sinal * valor(a) < sinal * valor(m) ? a : m), atores[0]);
  return [melhor];
}

export function candidatosDe(
  lista: Storylet[],
  e: EstadoVida,
  memoria: MemoriaJogador | undefined,
  causa: 'diretor' | 'npc',
  urgente: (s: Storylet) => boolean,
): Candidato[] {
  return comEstadoParado(e, () => {
    const saida: Candidato[] = [];
    for (const s of lista) for (const ator of preferidos(s, e, comQuemCabe(s, e))) saida.push({ s, ator, causa, causas: [], saliencia: saliencia(s, e, ator, memoria), urgente: urgente(s) });
    return saida;
  });
}

/** Sorteia pela saliência; as causas são calculadas só para quem acontece (as das iniciativas já vêm prontas). */
function sortearPorSaliencia(e: EstadoVida, lista: Candidato[]): Candidato | null {
  const i = sortearIndice(e.rng, lista.map((x) => x.saliencia));
  if (i < 0) return null;
  const x = lista[i]!;
  return x.causa === 'diretor' ? { ...x, causas: causasDe(x.s.condicoes, e, x.ator) } : x;
}

/**
 * O storylet do ano. `dePersonagens` são as iniciativas com escolha que os
 * personagens tomaram neste ano (as sem escolha já aconteceram).
 */
export function escolherDoAno(e: EstadoVida, c: Conteudo, memoria: MemoriaJogador | undefined, dePersonagens: Candidato[]): Candidato | null {
  const x = sortearDoAno(e, c, memoria, dePersonagens);
  // O portão do Nomos: o que fere uma lei não acontece, e o livro diz por quê. O ano segue sem a história.
  const barrou = x && motivoDoNomos(e, x);
  if (!barrou) return x;
  lancar(e, { ...novaEntrada(e, { tipo: 'regra', causa: 'regra', ref: 'nomos:barrou', texto: `${x.s.id}: ${barrou}` }), calada: true }, []);
  return null;
}

/**
 * De quem é a história marcada: a agenda anota o papel, e a história é da pessoa que o ocupava quando ela foi marcada.
 * Quem mudou de papel (o amor que virou ex) leva a história junto, se ela couber no papel novo; quem saiu da vida leva
 * embora (null); quem chegou depois não herda a história do outro. A cena que não fala de ninguém acontece sem ator.
 */
export function quemEsperava(e: EstadoVida, s: Storylet | undefined, item: ItemAgenda): string | undefined | null {
  const papel = item.ator;
  if (!papel || !s) return papel;
  const sem = s.ator ? null : undefined;
  const aqui = e.entidades[papel];
  // A revelação e a briga nascem de quem está nos dois papéis agora; sem origem, só resta o papel.
  if (item.fonte !== undefined || item.origem === null || (aqui && aqui.pessoa === undefined)) return aqui ? papel : sem;
  // A ocupação que a própria entrada muda vale a partir da seguinte (o amor que chegou nela); vago, era de quem saiu nela.
  const chave = quemOcupava(e, papel, item.origem + 1) ?? quemOcupava(e, papel, item.origem);
  if (!chave || !chave.startsWith('#') || chave === `#${aqui?.pessoa}`) return aqui ? papel : sem;
  const novo = Object.keys(e.entidades).find((id) => `#${e.entidades[id]!.pessoa}` === chave);
  if (novo && s.ator && atoresPossiveis(s, e).includes(novo)) return novo;
  return sem;
}

/** A história marcada no Brasil espera quem foi morar fora por até estes anos (a coroa e o Regime cabem em qualquer lugar). */
const ANOS_ESPERANDO_A_VOLTA = 6;

/** A cena de dentro da faculdade (a escolha do curso inclusive): só cabe nos poucos anos dele. */
const daFaculdade = (s: Storylet): boolean => s.marco === true && s.condicoes?.curso !== undefined && (s.condicoes.marcas ?? []).includes('cursando');
/** O fim do curso: quem cumpriu os anos se forma no ano em que cumpriu, e não quando a fila deixar (um em cada cinco esperava de dois a sete anos). */
const FORMATURAS: ReadonlySet<string> = new Set(['formatura', 'formatura_tardia', 'formatura_de_medicina']);
/** A escolha do curso (quem passou escolhe no mesmo ano, e não um ano depois de já estar cursando), a formatura e o primeiro emprego. */
const ANTES_DO_EMPREGO = 'trabalhar_para_que';
/** A primeira vaga, pela casa de onde se sai: o currículo de quem precisa, ou a mesa posta de quem nasceu rico. */
const PRIMEIRA_VAGA: ReadonlySet<string> = new Set(['primeiro_emprego', 'o_cafe_dos_dezoito']);
const doPrimeiroTrabalho = (s: Storylet): boolean => s.marco === true && (s.id === ANTES_DO_EMPREGO || FORMATURAS.has(s.id) || s.id.startsWith('curso_nota_') || PRIMEIRA_VAGA.has(s.id) || s.id === 'o_diploma_e_o_cracha' || (s.condicoes?.curso !== undefined && (s.condicoes.marcas ?? []).includes('formado')));
/** A prova que abre a faculdade: é aos 17, e quem não pôde faz aos 18, antes do primeiro emprego. Na fila das marcadas, uma vida em três nunca a fazia (I-439). */
const PROVAS: ReadonlySet<string> = new Set(['enem', 'o_vestibular', 'bolsa_na_faculdade']);
/** O que cai num ano só da vida: o primeiro voto e a festa dos oitenta. */
const SO_NESTE_ANO: ReadonlySet<string> = new Set(['primeiro_voto', 'festa_80']);
/** A história marcada que aguenta mais um ano: nem aperto, nem gente chegando, nem a coroa, nem o laço com a outra vida, que tem ano certo. */
const podeEsperar = (e: EstadoVida, s: Storylet | undefined): boolean => s !== undefined && (s.tensao ?? 1) <= 1 && esperaUmAno(e, s);
/** O golpe do ano (I-492): a crise que demite demite neste ano. Na fila das marcadas, três em cada quatro demissões chegavam anos depois da crise que as causou, ou não chegavam.
 * O fundo no nome de quem nasce rico abre aos 21 (familia.ts › regraDoFundo): atrás da fila, um em cada quatro o recebia aos 26 ou não recebia. */
const DESTE_ANO: ReadonlySet<string> = new Set(['a_tv_foi_embora', 'a_tv_voltou', 'demissao', 'demissao_com_fortuna', 'o_contrato_de_la', 'negocio_no_aperto', 'fundo_da_familia']);
/** A que tem ano certo não espera nem o primeiro emprego: o velório, gente chegando, a coroa, o último aviso, o laço com a outra vida. */
const esperaUmAno = (e: EstadoVida, s: Storylet | undefined): boolean => s !== undefined && !DESTE_ANO.has(s.id) && s.efeitos?.personagens === undefined && s.id !== 'jubilamento' && !ehVelorio(s.id) && !s.id.startsWith('o_dia_do_sonho_') && s.id !== e.retorno?.volta && !respostaDaSucessao(s.id);

/** A história marcada que só cabe a quem governa (a conta do partido, a ponte prometida) é cena do mandato: não espera por outra. */
const pedeCargo = (s: Storylet | undefined): boolean => s?.condicoes?.['cargo'] !== undefined || s?.condicoes?.['eu.cargo'] !== undefined;

/**
 * É agora ou nunca: a história marcada que tem prazo (`vence`) e está no último ano dele. Ela não cede a vez à vida de hoje
 * e passa na frente das que ainda podem esperar. Sem isto, quatro em cada dez histórias marcadas morriam na fila (I-415).
 */
function noUltimoAno(e: EstadoVida, c: Conteudo, a: ItemAgenda): boolean {
  return atrasoDe(e, a) >= AGON.atrasoQueApressa || venceHoje(e, c, a);
}
/** O prazo da própria história acaba neste ano. */
function venceHoje(e: EstadoVida, c: Conteudo, a: ItemAgenda): boolean {
  const vence = c.porId.get(a.evento)?.vence;
  const marcada = nasceuEm(e, a);
  return vence !== undefined && marcada !== undefined && e.ano - marcada >= vence;
}
/** Se não vier neste ano, não vem mais: o prazo dela acaba, ou a fila a encerra no ano que vem. */
const sePerdeNesteAno = (e: EstadoVida, c: Conteudo, a: ItemAgenda): boolean => venceHoje(e, c, a) || atrasoDe(e, a) >= AGON.atrasoQueEncerra - 1;

/**
 * A volta de uma ação livre não toma o ano de ninguém: ela vem logo atrás da história do ano (storylets.ts › voltaDoAno),
 * porque quem aprontou a mais ouve a mais. Com quatro voltas por vida no lugar de quatro histórias, tudo o mais encolhia
 * 7%, e a cena que lembra o que quem joga fez de si caía de 2,2 para 2,0 por vida. Só a que passou anos sem achar um ano
 * com história (a paciência) entra na fila como uma marcada qualquer.
 */
const paciente = (e: EstadoVida, c: Conteudo, a: ItemAgenda): boolean => voltas(c).has(a.evento) && e.ano - (a.desde ?? a.ano) < PACIENCIA_DA_VOLTA;

/**
 * Tudo o que está marcado para este ano aguenta mais um sem se perder: nada com data, nada no último ano do prazo, nada que
 * a fila já esteja para encerrar. É a pergunta da vida de hoje que esperou anos (o ofício, o negócio, o costume): quem tem
 * um império sempre tem uma marcada atrasada, e ela calava as outras para sempre (I-503). Com duas ou mais na fila, tomar o
 * ano fazia uma delas passar do prazo: aí a fila anda primeiro. O que cai neste ano pela primeira vez cai neste ano.
 */
function nadaSePerde(e: EstadoVida, c: Conteudo): boolean {
  if (e.agenda.filter((a) => a.ano <= e.ano && !paciente(e, c, a)).length > 1) return false;
  return e.agenda.every((a) => {
    if (a.ano > e.ano || paciente(e, c, a)) return true;
    const s = c.porId.get(a.evento);
    const marcada = nasceuEm(e, a);
    const acaba = s?.vence !== undefined && marcada !== undefined && e.ano - marcada >= s.vence;
    return a.desde !== undefined && !DO_DIA.has(a.evento) && esperaUmAno(e, s) && !acaba && atrasoDe(e, a) < AGON.atrasoQueEncerra - 1;
  });
}

/** O ano de que o prazo conta: o da causa. A demissão conta do ano dela: a do terceiro ano da crise saía da fila porque a crise era antiga. */
const nasceuEm = (e: EstadoVida, a: ItemAgenda): number | undefined => (DESTE_ANO.has(a.evento) ? (a.desde ?? a.ano) : entradaDe(e, a.origem)?.ano);

/** Os sonhos que esperam um passo: de pé há um ano ou mais e sem cena nenhuma, ou há três anos sem a próxima (as marcas `projeto_*` que as cenas de sonho pedem). */
function sonhosSemPasso(e: EstadoVida, c: Conteudo): string[] {
  const q = e.entidades['eu']!.q;
  const saida: string[] = [];
  for (const id in q) {
    if (!id.startsWith('projeto_') || q[id]!.ano >= e.ano) continue;
    const cenas = daSituacao(c).filter((s) => s.situacao === 'sonho' && s.condicoes?.marcas?.includes(id));
    const ultima = Math.max(-Infinity, ...cenas.map((s) => e.vistos[s.id]?.at(-1) ?? -Infinity).filter((i) => i >= q[id]!.idade));
    if (cenas.length > 0 && e.idade - ultima >= ENTRE_PASSOS_DO_SONHO) saida.push(id);
  }
  return saida;
}

/** As cenas do dia a dia que oferecem um crime pequeno: sem profissão, cargo nem fortuna no meio, com uma resposta que deixa rastro. */
const tentacoesCache = new WeakMap<Conteudo, ReadonlySet<string>>();
function tentacoes(c: Conteudo): ReadonlySet<string> {
  let v = tentacoesCache.get(c);
  if (!v) {
    const deixaRastro = (s: Storylet): boolean => (s.escolhas ?? []).some((x) => [x.resultado, x.sucesso, x.fracasso].some((r) => Number(r?.efeitos?.['eu.rastro'] ?? 0) > 0));
    v = new Set(c.storylets.filter((s) => (s.tipo === undefined || s.tipo === 'evento') && !s.apenasAgendado && !s.condicoes?.carreira && !s.condicoes?.cargo && !s.id.startsWith('demiurgo_') && deixaRastro(s)).map((s) => s.id));
    tentacoesCache.set(c, v);
  }
  return v;
}
const lacunasCache = new WeakMap<Conteudo, Storylet[]>();
/** As cenas em que alguém ajuda e some, sem que se saiba quem foi. */
function lacunas(c: Conteudo): Storylet[] {
  let v = lacunasCache.get(c);
  if (!v) lacunasCache.set(c, (v = c.storylets.filter((s) => s.lacuna)));
  return v;
}
const tentadoHaPouco = (e: EstadoVida, c: Conteudo): boolean => [...tentacoes(c)].some((id) => e.idade - (e.vistos[id]?.at(-1) ?? -Infinity) < ENTRE_TENTACOES);

/** Há quantos anos a história marcada espera na fila, além do ano que era o dela. */
const atrasoDe = (e: EstadoVida, a: ItemAgenda): number => (a.desde === undefined ? 0 : e.ano - a.desde);

/** Conhecer alguém é coisa do dia: na fila das marcadas, o primeiro encontro ia dos 23 para os 28 anos, e uma vida em dez ficava sem amor (I-431). A prova final do curso técnico e a segunda chance na faculdade também têm data. */
const DO_DIA: ReadonlySet<string> = new Set(['namoro', 'o_ano_sabatico_acabou', 'a_prova_de_novo', 'a_prova_do_quadro_de_luz', 'a_primeira_veia', 'o_prato_da_banca', 'primeiro_balanco_na_bolsa', 'cade_investiga',
  // O primeiro domingo na cidade nova é o do ano em que se chegou, não dois anos depois (I-512).
  'primeiro_domingo_longe',
  // A última prova é quatro anos depois da primeira aula (I-513).
  'a_ultima_prova_da_noite',
  // O advogado liga no ano seguinte ao do testamento, e o bicho não vive muito (I-509).
  'o_bicho_herdeiro',
  // A conversa de sair de casa é de quem ainda mora nela: na fila, uma vida em cada cinco se casava ou passava dos 30 antes de ouvi-la (I-551).
  'sair_de_casa', 'a_chave_no_criado_mudo',
  // A nave que alguém pagou parte no dia: de cada cinco lançamentos, dois ficavam na fila até a morte de quem pagou (I-507).
  'rumo_a_lua', 'chegada_em_marte', 'memorial_da_missao', 'mensagem_de_marte', 'barco_de_mudanca',
  // O segredo que chegou a quem não devia: a conversa é no ano em que contaram (I-503).
  // Quem finge que trabalha finge por um ano: na fila, a vaga nova chegava antes de alguém descobrir (I-511).
  'a_demissao_vem_a_tona',
  'contaram_da_demissao', 'contaram_da_divida', 'contaram_da_festa', 'contaram_do_boletim', 'contaram_do_caso', 'contaram_do_esquema', 'contaram_do_exame', 'contaram_do_radio']);

/** O dia de votar para presidente: a cena em que quem joga escolhe um bloco. */
const URNAS: ReadonlySet<string> = new Set(['primeiro_voto', 'eleicao_geral', 'eleicao_das_bandeiras']);
const daUrnaNacional = (s: Storylet): boolean => URNAS.has(s.id);

const PARADO_HA_MUITO = 3;

/** O dia a dia de quem tem empresa e de quem tem fortuna: vem depois da situação dura, e não a adia (I-450). */
const DO_DONO: ReadonlySet<string | undefined> = new Set(['negocio', 'posses']);

/** As cenas que falam de uma situação dura, por conteúdo. */
const daSituacaoCache = new WeakMap<Conteudo, Storylet[]>();
function daSituacao(c: Conteudo): Storylet[] {
  let v = daSituacaoCache.get(c);
  if (!v) daSituacaoCache.set(c, (v = c.storylets.filter((s) => s.situacao !== undefined)));
  return v;
}

/**
 * A situação em que a pessoa está hoje (sem trabalho, doente, devendo, triste) tem a vez: a cena dela não disputa o ano
 * com centenas de outras. Cada situação volta de tempos em tempos, com um respiro entre uma e outra.
 */
export function daSituacaoDeHoje(e: EstadoVida, c: Conteudo, memoria: MemoriaJogador | undefined): Candidato[] {
  const ultima = new Map<Situacao, number>();
  let qualquer = -Infinity;
  for (const s of daSituacao(c)) {
    const vez = e.vistos[s.id]?.at(-1);
    if (vez === undefined || vez > e.idade) continue;
    ultima.set(s.situacao!, Math.max(ultima.get(s.situacao!) ?? -Infinity, vez));
    // A eleição tem data, e o negócio e as posses não são aperto: nenhum dos três adia a vez de quem está em dificuldade.
    if (s.situacao !== 'urna' && !DO_DONO.has(s.situacao)) qualquer = Math.max(qualquer, vez);
  }
  // A herança não espera o respiro: o inventário tem data.
  const respira = e.idade - qualquer < VEZ_DA_SITUACAO.respiro;
  return candidatosDe(
    daSituacao(c).filter((s) => (!respira || s.situacao === 'heranca' || s.situacao === 'urna' || DO_DONO.has(s.situacao)) && e.idade - (ultima.get(s.situacao!) ?? -Infinity) >= VEZ_DA_SITUACAO.espera[s.situacao!]),
    e,
    memoria,
    'diretor',
    () => true,
  );
}

/** Marcada por uma escolha: desta vida, ou da de quem veio antes (o que a herança trouxe aponta o começo desta). */
const daEscolha = (e: EstadoVida, a: ItemAgenda): boolean => a.origem !== null && (entradaDe(e, a.origem)?.escolha !== undefined || a.origem === e.historico[0]?.id);
/** O peso no teto da régua (scripts/pesos.ts › PESO_DA_QUE_QUASE_NUNCA_CABE): só ele quer dizer que a cena quase nunca cabe. */
const PESO_DE_RARA = 15_000;
/** A cena de um tempo que passou (a tevê na praça, a fila do telefone) cabe em poucas vidas e em poucos anos delas: também é rara. */
/** Quem nasce de 2026 em diante não chega à idade dela enquanto a época dura. */
const deOutraEpoca = (s: Storylet): boolean => s.epoca !== undefined && s.epoca[1] - (s.idade?.[0] ?? 0) < 2026;
const ehRara = (s: Storylet): boolean => ((s.peso ?? 1) >= PESO_DE_RARA || deOutraEpoca(s)) && !s.marco && !s.apenasAgendado && !s.cobra && (s.tipo === undefined || s.tipo === 'evento');
/** Uma rara de cada vez: quem tem um império cabe em muitas, e a vida dele não é só isso. */
const ENTRE_RARAS = 3;
/** A continuação de uma escolha só cede a vez a uma rara depois destes anos sem nenhuma: quem acabou de herdar ouve antes o que ficou marcado. */
const SEM_RARA_HA_MUITO = 6;
function raraHaPouco(e: EstadoVida, c: Conteudo, anos: number = ENTRE_RARAS): boolean {
  for (let i = e.historico.length - 1; i >= 0; i--) {
    const h = e.historico[i]!;
    if (h.ano <= e.ano - anos) return false;
    const s = h.ref === undefined ? undefined : c.porId.get(h.ref);
    if (s && ehRara(s)) return true;
  }
  return false;
}

/**
 * As filas que dependem só do que a cena é (o tipo, o marco, a situação) saem uma vez por lista de idade (I-549): a mesma
 * ordem, os mesmos pesos, o mesmo sorteio. A lista de cada idade é do conteúdo e não muda durante a vida.
 */
const filas = new WeakMap<readonly Storylet[], Map<string, Storylet[]>>();
function fila(lista: Storylet[], nome: string, cabe: (s: Storylet) => boolean): Storylet[] {
  let porNome = filas.get(lista);
  if (!porNome) filas.set(lista, (porNome = new Map()));
  let achada = porNome.get(nome);
  if (!achada) porNome.set(nome, (achada = lista.filter(cabe)));
  return achada;
}

/**
 * Lá dentro, o ano é de lá: só chega o que a pena marcou, com a soltura na frente. O resto da agenda espera um ano de
 * cada vez, e o que esperou demais passa sem quem joga (o casamento do irmão não aguarda a pena acabar).
 */
function doAnoNaPrisao(e: EstadoVida, c: Conteudo): Candidato | null {
  let achou: Candidato | null = null;
  const devidos = e.agenda.filter((a) => a.ano <= e.ano).sort((x, y) => Number(y.evento === SOLTURA) - Number(x.evento === SOLTURA) || x.ano - y.ano);
  for (const item of devidos) {
    const s = c.porId.get(item.evento);
    const deLa = s?.condicoes?.marcas?.includes(NA_PRISAO) === true;
    if (s && deLa && !achou && elegivel(s, e, undefined)) {
      e.agenda.splice(e.agenda.indexOf(item), 1);
      const causas = causasDe(s.condicoes, e, undefined);
      if (item.origem !== null) causas.unshift(item.origem);
      achou = { s, ator: undefined, causa: 'diretor', causas, saliencia: 1, urgente: true };
    } else if (!s || (deLa && !achou) || atrasoDe(e, item) >= AGON.atrasoQueEncerra) {
      // A cena de lá que não cabe (a visita de quem já morreu) e a de fora que esperou demais saem da fila.
      e.agenda.splice(e.agenda.indexOf(item), 1);
    } else {
      item.desde ??= item.ano;
      item.ano = e.ano + 1;
    }
  }
  return achou;
}

function sortearDoAno(e: EstadoVida, c: Conteudo, memoria: MemoriaJogador | undefined, dePersonagens: Candidato[]): Candidato | null {
  if (e.entidades['eu']?.q[NA_PRISAO]) return doAnoNaPrisao(e, c);
  const daIdade = c.eventosPorIdade[e.idade] ?? [];
  // 0z. O primeiro passo do sonho só espera a prova que não tem outro ano, o que é deste ano e a resposta que se perderia: a prova aos 17,
  //     o curso e as voltas da infância empurravam a primeira chance de quem sonhou aos 16 para os 30.
  const estreantes = e.idade < 30 ? sonhosSemPasso(e, c).filter((id) => !daSituacao(c).some((s) => s.situacao === 'sonho' && s.condicoes?.marcas?.includes(id) && e.vistos[s.id])) : [];
  if (estreantes.length > 0 && e.agenda.every((a) => a.ano > e.ano || (!DESTE_ANO.has(a.evento) && !ehVelorio(a.evento) && !a.evento.startsWith('curso_') && !venceHoje(e, c, a) && !(daEscolha(e, a) && noUltimoAno(e, c, a))))
    && (e.idade === 17 || candidatosDe(fila(daIdade, 'provas', (s) => PROVAS.has(s.id)), e, memoria, 'diretor', () => true).length === 0)) {
    const estreia = candidatosDe(fila(daIdade, 'sonho', (s) => s.situacao === 'sonho').filter((s) => estreantes.some((id) => s.condicoes?.marcas?.includes(id))), e, memoria, 'diretor', () => true);
    if (estreia.length > 0) return sortearPorSaliencia(e, estreia);
  }
  // 0. Quem cumpriu os anos do curso se forma; quem se formou, ou saiu da escola, procura trabalho no mesmo ano: a cena do primeiro emprego não espera na fila da
  //     agenda (metade dos formados levava seis anos, e um terço nunca a via). Acontece uma vez: o resto da fila atrasa um ano só.
  if (e.agenda.every((a) => a.ano > e.ano || esperaUmAno(e, c.porId.get(a.evento)))) {
    const daProva = candidatosDe(fila(daIdade, 'provas', (s) => PROVAS.has(s.id)), e, memoria, 'diretor', () => true);
    if (daProva.length > 0) return sortearPorSaliencia(e, daProva);
    // O primeiro voto cai num ano só dos quatro, e os oitenta, num ano só: o emprego e a cena da faculdade têm outros anos (I-439).
    const doVoto = candidatosDe(fila(daIdade, 'ano', (s) => SO_NESTE_ANO.has(s.id)), e, memoria, 'diretor', () => true);
    const doTrabalho = candidatosDe(fila(daIdade, 'trabalho', doPrimeiroTrabalho), e, memoria, 'diretor', () => true);
    // Quem já tem uma fortuna decide se trabalha antes de alguém lhe oferecer o primeiro emprego (I-496).
    const daFortuna = doTrabalho.find((x) => x.s.id === ANTES_DO_EMPREGO);
    if (daFortuna) return daFortuna;
    if (doTrabalho.some((x) => !PRIMEIRA_VAGA.has(x.s.id))) return sortearPorSaliencia(e, doTrabalho);
    if (doVoto.length > 0) return doVoto[0]!;
    // A candidatura tem o ano dela (I-442): quem quer a urna só pode decidir quando há eleição.
    const daUrna = candidatosDe(fila(daIdade, 'urna', (s) => s.situacao === 'urna'), e, memoria, 'diretor', () => true);
    if (daUrna.length > 0) return sortearPorSaliencia(e, daUrna);
    if (doTrabalho.length > 0) return sortearPorSaliencia(e, doTrabalho);
  }
  // 0b. O curso passa em quatro ou cinco anos: a cena dele tem a vez, e a lembrança marcada que não tem pressa espera.
  if (Boolean(e.entidades['eu']?.q['cursando']) && e.agenda.every((a) => a.ano > e.ano || (podeEsperar(e, c.porId.get(a.evento)) && !venceHoje(e, c, a)))) {
    const doCurso = candidatosDe(fila(daIdade, 'faculdade', daFaculdade), e, memoria, 'diretor', () => true);
    if (doCurso.length > 0) return sortearPorSaliencia(e, doCurso);
  }
  // 0b'. O mandato também passa em quatro anos (I-441): quem governa tem a cena do cargo antes da lembrança que pode esperar.
  if (e.entidades['eu']?.t['cargo'] && e.agenda.every((a) => a.ano > e.ano || (podeEsperar(e, c.porId.get(a.evento)) && !venceHoje(e, c, a) && !pedeCargo(c.porId.get(a.evento))))) {
    const doCargo = daSituacaoDeHoje(e, c, memoria).filter((x) => x.s.situacao === 'no_cargo');
    if (doCargo.length > 0) return sortearPorSaliencia(e, doCargo);
  }
  // 0b''. O sonho que alguém pôs na cabeça tem o primeiro passo dele logo (I-508): quem sonhou em ser estrela aos 16 ouvia o
  // microfone do bar aos 39, e um em cada três não ouvia nunca. Os outros passos vêm de três em três anos: quem
  // já tinha tudo para a volta ao mundo aos 58 recebia as passagens aos 73.
  // Quem se apaixona aos 16 e sonha com o palco no mesmo ano tem os dois: o primeiro encontro espera um ano, uma vez só (I-567).
  const semPasso = sonhosSemPasso(e, c);
  if (semPasso.length > 0 && e.agenda.every((a) => a.ano > e.ano || ((!DO_DIA.has(a.evento) || (a.evento === 'namoro' && atrasoDe(e, a) === 0)) && esperaUmAno(e, c.porId.get(a.evento)) && !noUltimoAno(e, c, a)))) {
    const passo = candidatosDe(fila(daIdade, 'sonho', (s) => s.situacao === 'sonho').filter((s) => semPasso.some((id) => s.condicoes?.marcas?.includes(id))), e, memoria, 'diretor', () => true);
    if (passo.length > 0) return sortearPorSaliencia(e, passo);
  }
  // 0c. Quem está sem trabalho procura trabalho, e não espera o respiro das outras durezas: a fila das marcadas, a conta de luz e o
  //     dente tomavam o ano, e uma vida em trinta passava dez anos ou mais parada (uma advogada, dos 36 aos 65) sem que ninguém perguntasse (I-511).
  //     Uma fila cheia tem sempre alguém com três anos de atraso: aqui só não espera quem se perderia neste ano.
  //     Depois de três anos parado, nem ela.
  if (e.agenda.every((a) => a.ano > e.ano || (!DO_DIA.has(a.evento) && esperaUmAno(e, c.porId.get(a.evento)) && (!sePerdeNesteAno(e, c, a) || anosParado(e) >= PARADO_HA_MUITO)))) {
    // O mês que não fecha também não espera: o aperto de quem está em privação cabia em 41 anos de 400 vidas e não veio em nenhum.
    for (const qual of e.entidades['eu']!.q['privacao'] ? (['sem_trabalho', 'divida', 'aperto'] as const) : (['sem_trabalho'] as const)) {
      const ultima = Math.max(-Infinity, ...daSituacao(c).filter((s) => s.situacao === qual).map((s) => e.vistos[s.id]?.at(-1) ?? -Infinity));
      if (e.idade - ultima < VEZ_DA_SITUACAO.espera[qual]) continue;
      const cabem = candidatosDe(fila(daIdade, `situacao:${qual}`, (s) => s.situacao === qual), e, memoria, 'diretor', () => true);
      if (cabem.length > 0) return sortearPorSaliencia(e, cabem);
    }
  }
  // 0c. A urna tem data (I-495): quem passou uma eleição inteira sem vê-la vota nesta, se o que está marcado pode esperar um ano.
  if (e.idade >= 18 + URNA_ESPERA && e.agenda.every((a) => a.ano > e.ano || (!DO_DIA.has(a.evento) && !daEscolha(e, a) && esperaUmAno(e, c.porId.get(a.evento)) && !noUltimoAno(e, c, a)))) {
    const urna = candidatosDe(fila(daIdade, 'nacional', daUrnaNacional), e, memoria, 'diretor', () => true);
    if (urna.length > 0 && !e.historico.some((h) => h.ano > e.ano - URNA_ESPERA && h.ref !== undefined && URNAS.has(h.ref))) return sortearPorSaliencia(e, urna);
  }
  // 0c. O que a vida fez de quem joga também não espera para sempre: depois de anos sem uma cena que o lembre, ela passa na frente (I-502).
  // Depois do dobro dos anos, basta que o marcado possa esperar um ano: com a fila sempre cheia, uma vida inteira passava sem ouvir o que fez de si (I-511).
  const semLembranca = (anos: number): boolean => !e.historico.some((h) => h.cobra && h.ano > e.ano - anos);
  if (e.idade >= 24 && semLembranca(SEM_COSTUME_HA_MUITO) && (nadaSePerde(e, c) || (semLembranca(2 * SEM_COSTUME_HA_MUITO) && e.agenda.every((a) => a.ano > e.ano || paciente(e, c, a) || (!DO_DIA.has(a.evento) && !daEscolha(e, a) && esperaUmAno(e, c.porId.get(a.evento)) && !noUltimoAno(e, c, a)))))) {
    const lembranca = candidatosDe(fila(daIdade, 'cobra', (s) => s.cobra !== undefined), e, memoria, 'diretor', () => false).filter((x) => !lidaHaPouco(memoria, x.s.id));
    if (lembranca.length > 0) return sortearPorSaliencia(e, lembranca);
  }
  // 0c. Quem está na sua vida também espera só até certo ponto: o aperto, o estudo e o palanque vinham sempre antes, e havia quem
  //     passasse dos 16 aos 32 sem que ninguém da família ou dos amigos fizesse nada por conta própria. Vem
  //     depois da lembrança: na frente dela, a vida ouvia menos o que fez de si (de 2,2 para 1,8 por vida).
  const daGente = dePersonagens.filter((x) => !lidaHaPouco(memoria, x.s.id));
  if (daGente.length > 0 && genteEsperando(e, c) && nadaSePerde(e, c)) return sortearPorSaliencia(e, daGente);
  // 0c'. A cena que a régua mediu como rara (`npm run pesos`: cabe em poucas vidas, e quase nunca veio) tem a vez no ano em que cabe,
  //      se o que está marcado pode esperar um ano (I-490). O peso sozinho não a trazia: ele só vale no sorteio, e ela perdia antes, na fila.
  //      A continuação do que quem joga escolheu espera por ela um ano, uma vez só, quando faz tempo que nenhuma vem (I-500): sem isso, ela barrava metade das vezes,
  //      e quem tinha um império cabia na capa da revista em 33 vidas sem que ela viesse em nenhuma.
  const cede = (e.historico[0]?.ano ?? e.ano) <= e.ano - SEM_RARA_HA_MUITO && !raraHaPouco(e, c, SEM_RARA_HA_MUITO);
  if (!raraHaPouco(e, c) && daInfancia(e, c, memoria, dePersonagens).length === 0 && e.agenda.every((a) => a.ano > e.ano || (!DO_DIA.has(a.evento) && !(daEscolha(e, a) && (!cede || a.desde !== undefined)) && esperaUmAno(e, c.porId.get(a.evento)) && !noUltimoAno(e, c, a)))) {
    // A que uma pessoa traz também: o processo da rival e o formulário da filha perdiam o ano para a fila (I-509).
    const raras = [...candidatosDe(fila(daIdade, 'rara', ehRara), e, memoria, 'diretor', () => true), ...dePersonagens.filter((x) => (x.s.peso ?? 1) >= PESO_DE_RARA)]
      .filter((x) => !lidaHaPouco(memoria, x.s.id))
      // O peso das cenas de época foi medido entre elas: diante das outras raras, todas pesam igual.
      .map((x) => (deOutraEpoca(x.s) ? { ...x, saliencia: Math.max(x.saliencia, PESO_DE_RARA) } : x));
    if (raras.length > 0) return sortearPorSaliencia(e, raras);
  }
  // 0c''. Quem passou anos na profissão sem uma história dela (I-501): a carreira do jogador dura doze anos, e a fila tomava todos.
  if (e.entidades['eu']?.t['carreira'] && !oficioHaPouco(e, c, SEM_OFICIO_HA_MUITO) && (e.historico[0]?.ano ?? e.ano) <= e.ano - SEM_OFICIO_HA_MUITO && nadaSePerde(e, c)) {
    const daProfissao = candidatosDe(fila(daIdade, 'oficio', doOficio), e, memoria, 'diretor', () => false).filter((x) => !lidaHaPouco(memoria, x.s.id));
    if (daProfissao.length > 0) return sortearPorSaliencia(e, daProfissao);
  }
  // 0c'''. O negócio de quem tem negócio (I-503): a fila marcada de um império tomava 57% dos anos, e a fusão, a sucessora e a capa de revista
  // ficavam vinte anos na lista sem vir.
  if (e.entidades['empresa'] && !negocioHaPouco(e, c) && nadaSePerde(e, c)) {
    const doNegocio = daSituacaoDeHoje(e, c, memoria).filter((x) => DO_DONO.has(x.s.situacao) && !lidaHaPouco(memoria, x.s.id));
    if (doNegocio.length > 0) return sortearPorSaliencia(e, doNegocio);
  }
  // 0c'''''. A tentação é a porta da Dike: sem ela, só político tinha rastro, e a justiça não existia para gente comum (I-506).
  if (e.idade >= 20 && !((e.entidades['eu']?.n['rastro'] ?? 0) > 0) && !tentadoHaPouco(e, c) && nadaSePerde(e, c) && aleatorio(e.rng) < VEZ_DA_TENTACAO) {
    const tentam = candidatosDe(fila(daIdade, 'tentacao', (s) => tentacoes(c).has(s.id)), e, memoria, 'diretor', () => false).filter((x) => !lidaHaPouco(memoria, x.s.id));
    if (tentam.length > 0) return sortearPorSaliencia(e, tentam);
  }
  // E a lacuna é a porta do retorno (retorno.ts): sem alguém que ajude e suma, não há vida para onde voltar, e só uma em cada seis abria essa porta (I-511).
  if (e.idade >= 28 && !lacunas(c).some((s) => e.vistos[s.id]) && nadaSePerde(e, c) && aleatorio(e.rng) < VEZ_DA_LACUNA) {
    const somem = candidatosDe(fila(daIdade, 'lacuna', (s) => Boolean(s.lacuna)), e, memoria, 'diretor', () => false).filter((x) => !lidaHaPouco(memoria, x.s.id));
    if (somem.length > 0) return sortearPorSaliencia(e, somem);
  }
  // 0c''''''. O mundo tem a vez dele, antes do que a fila marcou sem ninguém escolher (I-509): numa vida adulta de 54 anos, 23 eram de cena marcada
  // e só um era do mundo, com seiscentas cenas disputando aquele ano. O que quem joga escolheu, o que tem data e o que não aguenta esperar vêm antes.
  if (mundoEsperando(e, c, AGON.mundoNaoEspera) && e.agenda.every((a) => a.ano > e.ano || (!DO_DIA.has(a.evento) && !(daEscolha(e, a) && a.desde === undefined) && esperaUmAno(e, c.porId.get(a.evento)) && !noUltimoAno(e, c, a)))
    && candidatosDe(fila(daIdade, 'marco', (s) => s.marco === true), e, memoria, 'diretor', () => true).length === 0) {
    const mundo = candidatosDe(fila(daIdade, 'mundo', doMundo), e, memoria, 'diretor', () => false).filter((x) => !lidaHaPouco(memoria, x.s.id));
    if (mundo.length > 0) return sortearPorSaliencia(e, mundo);
  }
  // 0d. A fila cede a vez (I-386): depois de alguns anos seguidos de história marcada, a que pode esperar espera, e a vida de hoje fala.
  // O mundo que esperou demais só toma a vez da história que a fila já adiou: a que cai hoje cai hoje.
  const mundoNaVez = mundoEsperando(e, c, AGON.mundoNaoEspera) && e.agenda.every((a) => a.ano > e.ano || a.desde !== undefined);
  if ((anosDeFila(e, c) >= AGON.filaCede || mundoNaVez) && e.agenda.every((a) => a.ano > e.ano || (!DO_DIA.has(a.evento) && esperaUmAno(e, c.porId.get(a.evento)) && !noUltimoAno(e, c, a)))) {
    const deHoje = semFila(e, c, memoria, dePersonagens);
    if (deHoje) return deHoje;
  }
  // 1. Agendados vencidos: o primeiro que ainda cabe; os outros esperam um ano. A coroa e o Regime não esperam na fila.
  //    Nem o laço com a outra vida: ele tem ano certo. O velório e o dia do sonho são deste ano: passam na frente do resto (na fila, um em cada cinco sonhos realizados morria com a cena marcada).
  //    Depois dele, a continuação do que quem joga escolheu passa na frente do que o mundo marcou: a resposta não chega anos depois do prazo.
  const naFrente = (a: ItemAgenda): number =>
    respostaDaSucessao(a.evento) || a.evento === e.retorno?.volta ? 3 : ehVelorio(a.evento) || a.evento.startsWith('o_dia_do_sonho_') ? 2 : DESTE_ANO.has(a.evento) ? 1.75 : venceHoje(e, c, a) ? 1.6 : noUltimoAno(e, c, a) ? 1.5 : daCrianca(e, c, a) ? 1.3 : DO_DIA.has(a.evento) ? 1.25 : Number(entradaDe(e, a.origem)?.escolha !== undefined);
  const devidos = e.agenda.filter((a) => a.ano <= e.ano).sort((x, y) => naFrente(y) - naFrente(x) || x.ano - y.ano);
  let agendado: Candidato | null = null;
  for (const item of devidos) {
    if (paciente(e, c, item)) continue;
    const s = c.porId.get(item.evento);
    const quem = quemEsperava(e, s, item);
    if (quem === null) {
      e.agenda.splice(e.agenda.indexOf(item), 1);
      continue;
    }
    const ator = quem;
    // Quem contou o segredo precisa ainda estar na vida para a revelação falar dela; sem isso, ela não acontece.
    // (a mãe que morreu aos 45 estava à mesa aos 48, brigando pelo sal).
    const comFonte = !item.fonte || (e.entidades[item.fonte] !== undefined && e.entidades[item.fonte]!.vivo !== false);
    // A comemoração de quem conseguiu, cinco anos depois, já não é comemoração: a história que tem prazo sai da fila.
    const nasceu = nasceuEm(e, item);
    if (s?.vence !== undefined && nasceu !== undefined && e.ano - nasceu > s.vence) {
      e.agenda.splice(e.agenda.indexOf(item), 1);
      continue;
    }
    // O dia seguinte que chega oito anos depois não é mais o dia seguinte (I-472): uma em cada treze marcadas atrasava mais
    // de cinco anos, e a sessão de terapia do luto chegava dezesseis anos depois do luto.
    if (atrasoDe(e, item) > AGON.atrasoQueEncerra) {
      e.agenda.splice(e.agenda.indexOf(item), 1);
      continue;
    }
    // O que chega a toda vida sem ninguém pedir (a máquina nova, o casamento do irmão): quem leu há pouco fica com a linha, e o ano é de outra história.
    if (s?.soNova && lidaHaPouco(memoria, s.id)) {
      e.agenda.splice(e.agenda.indexOf(item), 1);
      continue;
    }
    if (!agendado && s && comFonte && elegivel(s, e, ator) && (!ator || e.entidades[ator]?.vivo !== false || aceitaMorto(s))) {
      e.agenda.splice(e.agenda.indexOf(item), 1);
      const causas = causasDe(s.condicoes, e, ator);
      if (item.origem !== null) causas.unshift(item.origem);
      agendado = { s, ator, causa: 'diretor', causas, saliencia: 1, urgente: true, ...(item.fonte ? { fonte: item.fonte } : {}) };
    } else if ((agendado && s && comFonte && elegivel(s, e, ator)) || (s && s.onde !== 'fora' && !cabeAqui(s, e))) {
      // Outro vem antes, ou a história só cabe no Brasil e quem joga está fora: fica para depois. Muitos anos fora, e ela já não é de ninguém.
      const marcada = entradaDe(e, item.origem)?.ano;
      if (marcada !== undefined && !cabeAqui(s, e) && e.ano - marcada > ANOS_ESPERANDO_A_VOLTA) e.agenda.splice(e.agenda.indexOf(item), 1);
      else {
        item.desde ??= item.ano;
        item.ano = e.ano + 1;
      }
    } else {
      e.agenda.splice(e.agenda.indexOf(item), 1);
    }
  }
  return agendado ?? semFila(e, c, memoria, dePersonagens);
}

/** Numa das últimas três vidas (memoria.ts: a lembrança cai pela metade a cada uma), com esta pessoa ou com outra. */
const lidaHaPouco = (memoria: MemoriaJogador | undefined, id: string): boolean =>
  memoria !== undefined && Object.entries(memoria.recencia).some(([k, v]) => v >= 0.25 && (k === id || k.startsWith(`${id}#`)));

/** Há quantos anos seguidos, até o ano passado, a história do ano saiu da fila das marcadas (na vida adulta). */
function anosDeFila(e: EstadoVida, c: Conteudo): number {
  let anos = 0;
  for (let i = e.historico.length - 1; i >= 0 && anos < AGON.filaCede; i--) {
    const h = e.historico[i]!;
    if (h.ano >= e.ano) continue;
    if (h.idade < 18 || h.ano < e.ano - 1 - anos) break;
    if (h.ano === e.ano - 1 - anos && h.ref !== undefined && c.porId.get(h.ref)?.apenasAgendado) anos++;
  }
  return anos;
}

/** A cena do ofício (o plantão, a lesão, a proposta da Europa): só cabe em quem tem aquela profissão. */
const doOficio = (s: Storylet): boolean =>
  s.condicoes?.['carreira'] !== undefined && !s.marco && !s.apenasAgendado && !s.cobra && s.situacao === undefined && (s.tipo === undefined || s.tipo === 'evento');

/** Faz quantos anos que esta vida ouviu uma história do próprio ofício. */
function oficioHaPouco(e: EstadoVida, c: Conteudo, anos: number = ENTRE_OFICIOS): boolean {
  for (let i = e.historico.length - 1; i >= 0; i--) {
    const h = e.historico[i]!;
    if (h.ano <= e.ano - anos) return false;
    const s = h.ref === undefined ? undefined : c.porId.get(h.ref);
    if (s && doOficio(s)) return true;
  }
  return false;
}

/** Nestes anos veio uma história do negócio ou das posses? */
function negocioHaPouco(e: EstadoVida, c: Conteudo): boolean {
  for (let i = e.historico.length - 1; i >= 0; i--) {
    const h = e.historico[i]!;
    if (h.ano <= e.ano - SEM_NEGOCIO_HA_MUITO) return false;
    if (h.ref !== undefined && DO_DONO.has(c.porId.get(h.ref)?.situacao)) return true;
  }
  return true;
}

/** O primeiro encontro e o telefonema de longe chegam a quase toda vida por regra própria: não contam como a vez do mundo (I-509). */
const DE_TODA_VIDA: ReadonlySet<string> = new Set(['namoro', 'telefone_de_longe']);
/** A cena do mundo: o evento que não tem data, situação nem hábito por trás, com ou sem alguém da vida no papel. A pessoa que age por conta própria (`npc`) tem a vez dela. */
const doMundo = (s: Storylet): boolean =>
  !DE_TODA_VIDA.has(s.id) && !doOficio(s) && !s.marco && !s.apenasAgendado && !s.cobra && s.situacao === undefined && (s.tipo === undefined || s.tipo === 'evento') && s.condicoes?.['pais.eleicao'] !== true;

/**
 * O mundo também tem vez (I-469): depois de `AGON.mundoEspera` anos adultos sem uma cena dele, o próximo ano sem data
 * marcada é dele. As filas (as marcadas, a situação, o costume, o negócio, as pessoas) passavam todas na frente, e uma
 * vida inteira via quatro das seiscentas cenas: nenhum peso salva quem está na última fila.
 */
function mundoEsperando(e: EstadoVida, c: Conteudo, anos: number = AGON.mundoEspera): boolean {
  // O jovem espera menos: dos 18 aos 24 a fila das provas, do voto e do diploma tomava todos os anos, e quem nasce rico
  // cabia no carro de presente em 794 vidas de 3.000 sem ganhar em nenhuma (I-490).
  anos = Math.min(anos, Math.max(2, e.idade - 18));
  if (e.idade < 18 + anos) return false;
  for (let i = e.historico.length - 1; i >= 0; i--) {
    const h = e.historico[i]!;
    if (h.ano < e.ano - anos) return true;
    const s = h.ref === undefined ? undefined : c.porId.get(h.ref);
    if (s && doMundo(s)) return false;
  }
  return false;
}

/** Faz anos demais que ninguém da sua vida agiu por conta própria numa história? */
function genteEsperando(e: EstadoVida, c: Conteudo): boolean {
  if (e.idade < 18 + SEM_GENTE_HA_MUITO) return false;
  for (let i = e.historico.length - 1; i >= 0; i--) {
    const h = e.historico[i]!;
    if (h.ano < e.ano - SEM_GENTE_HA_MUITO) return true;
    if (h.ref !== undefined && c.porId.get(h.ref)?.tipo === 'npc') return false;
  }
  return false;
}

/** Na infância, a cena que responde a uma escolha de antes vale por quatro: o que se fez aos 2 volta antes dos 18. */
const VOLTA_CEDO = 4;

/** O que a criança escolheu volta enquanto ela é criança: até os 17, passa na frente do namoro e da máquina nova, que têm a vida inteira. */
const daCrianca = (e: EstadoVida, c: Conteudo, a: ItemAgenda): boolean => e.idade <= 17 && c.porId.get(a.evento)?.encenada === true && daEscolha(e, a);

/**
 * Até os 17 anos, a vez é da cena que mostra o ato: o ônibus, a catraca, a ladeira. A que só tem texto espera até quem joga
 * já ter lido as outras nas últimas vidas. O peso de cada uma foi medido contra centenas de cenas de gente grande, e entre
 * estas poucas ele fazia da mesma cena a de toda infância: aqui ele pesa pouco.
 */
function daInfancia(e: EstadoVida, c: Conteudo, memoria: MemoriaJogador | undefined, dePersonagens: Candidato[]): Candidato[] {
  if (e.idade > 17) return [];
  const comuns = candidatosDe(fila(c.eventosPorIdade[e.idade] ?? [], 'encenada', (s) => s.encenada === true && !s.marco), e, memoria, 'diretor', () => false);
  // A mesma briga com outro irmão, no ano seguinte, é a mesma tela: entre uma e outra passam quatro anos.
  return [...comuns, ...dePersonagens.filter((x) => x.s.encenada)].filter((x) => !lidaHaPouco(memoria, x.s.id) && (e.vistos[x.s.id]?.at(-1) ?? -Infinity) <= e.idade - 4).map((x) => ({ ...x, saliencia: x.saliencia ** 0.3 * (x.s.condicoes?.marcas || x.s.condicoes?.algumaMarca ? VOLTA_CEDO : 1) }));
}

/**
 * A infância que só tem texto e este aparelho nunca mostrou. Ela espera as desenhadas, mas não para sempre: quando todas as que
 * cabem no ano já foram lidas, o inédito vale mais que o repetido. Sem isto, trinta cenas esperavam atrás de um desenho relido,
 * e o título de eleitor não vinha em nenhuma de 2.000 vidas. A volta de uma escolha desta vida continua na frente.
 */
function textoInedito(e: EstadoVida, c: Conteudo, memoria: MemoriaJogador | undefined, cenas: Candidato[]): Candidato[] {
  const lidas = memoria?.lidas;
  if (!lidas || e.idade > 17 || cenas.length === 0 || cenas.some((x) => lidas[x.s.id] === undefined || x.s.condicoes?.marcas || x.s.condicoes?.algumaMarca)) return [];
  const daIdade = fila(c.eventosPorIdade[e.idade] ?? [], 'so texto', (s) => !s.encenada && !s.marco && (s.idade?.[1] ?? 99) <= 19);
  return candidatosDe(daIdade.filter((s) => lidas[s.id] === undefined && !e.vistos[s.id]), e, memoria, 'diretor', () => false);
}

/** A história do ano sem a fila: o marco, a pessoa em crise, a situação dura, o sorteio. */
function semFila(e: EstadoVida, c: Conteudo, memoria: MemoriaJogador | undefined, dePersonagens: Candidato[]): Candidato | null {
  const daIdade = c.eventosPorIdade[e.idade] ?? [];
  // 2. Marcos da vida elegíveis acontecem sem sorteio de ritmo.
  const marcos = candidatosDe(fila(daIdade, 'marco', (s) => s.marco === true), e, memoria, 'diretor', () => true);
  if (marcos.length > 0) return sortearPorSaliencia(e, marcos);

  // 3. Personagem em crise (tensão alta) passa na frente.
  const urgentes = dePersonagens.filter((x) => x.urgente);
  if (urgentes.length > 0) return sortearPorSaliencia(e, urgentes);
  const cenas = daInfancia(e, c, memoria, dePersonagens);
  // O sonho que se acabou de escolher não espera atrás da rua e da escola: a primeira chance dele vem logo (o teste do passo do sonho).
  const doSonho = cenas.filter((x) => x.s.situacao === 'sonho');
  const soTexto = doSonho.length > 0 ? [] : textoInedito(e, c, memoria, cenas);
  if (soTexto.length > 0) return sortearPorSaliencia(e, soTexto);
  const encenadas = doSonho.length > 0 ? doSonho : cenas;
  // Na infância, dois anos vazios seguidos não: uma em cada quatro passava três ou mais sem nada, quase sempre dos 7 aos 10.
  if (encenadas.length > 0) return aleatorio(e.rng) < ritmoDaIdade(e) || !e.historico.some((h) => h.ano === e.ano - 1 && h.escolha !== undefined) ? sortearPorSaliencia(e, encenadas) : null;
  // 3b. A situação dura de hoje (sem trabalho, doente, devendo): depois do que tem data, antes do sorteio do ano.
  //     A vez é de quem ainda não leu: a cena de uma das últimas vidas volta pelo sorteio, com o peso da memória.
  const situacao = daSituacaoDeHoje(e, c, memoria).filter((x) => x.s.situacao === 'heranca' || !lidaHaPouco(memoria, x.s.id));
  const dura = situacao.filter((x) => !DO_DONO.has(x.s.situacao));
  // Primeiro a dureza, depois a cena dela: o peso é medido entre cenas, e o aperto do prato (200) calava a dívida (4) para sempre (I-511).
  if (dura.length > 0) {
    const quais = [...new Set(dura.map((x) => x.s.situacao))];
    const qual = quais[inteiro(e.rng, 0, quais.length - 1)];
    return sortearPorSaliencia(e, dura.filter((x) => x.s.situacao === qual));
  }
  // 3c. Ano de eleição: a urna tem a vez dela. No sorteio com o resto da vida, quem vota de quatro em quatro anos votava uma vez.
  const urna = candidatosDe(fila(daIdade, 'eleicao', (s) => s.condicoes?.['pais.eleicao'] === true && s.situacao !== 'urna'), e, memoria, 'diretor', () => false);
  if (urna.length > 0 && aleatorio(e.rng) < VEZ_DA_URNA) return sortearPorSaliencia(e, urna);
  // A vida lembra o que quem joga vem fazendo: a cena que cobra o costume disputava com o mundo inteiro e sumia a cada cena nova.
  const lembrancas = candidatosDe(fila(daIdade, 'cobra', (s) => s.cobra !== undefined), e, memoria, 'diretor', () => false).filter((x) => !lidaHaPouco(memoria, x.s.id));
  if (lembrancas.length > 0 && aleatorio(e.rng) < VEZ_DO_COSTUME) return sortearPorSaliencia(e, lembrancas);
  // O ofício também tem vez (I-501): o plantão do médico cabia em 223 vidas de 600 e vinha em uma; a lesão do jogador, em nenhuma de 74.
  if (e.entidades['eu']?.t['carreira'] && aleatorio(e.rng) < VEZ_DO_OFICIO && !oficioHaPouco(e, c)) {
    const daProfissao = candidatosDe(fila(daIdade, 'oficio', doOficio), e, memoria, 'diretor', () => false).filter((x) => !lidaHaPouco(memoria, x.s.id));
    if (daProfissao.length > 0) return sortearPorSaliencia(e, daProfissao);
  }
  // O negócio e as posses (I-450): a vez de quem tem o que administrar.
  // Mas nem ela deixa o mundo esperar demais: quem tem uma empresa ainda mora numa rua.
  if (situacao.length > 0 && !mundoEsperando(e, c, AGON.mundoNaoEspera)) return sortearPorSaliencia(e, situacao);
  // Quem está na sua vida e resolveu agir tem a vez dele: disputar com as centenas de cenas do mundo, uma por uma, fazia
  // o pedido de padrinho, o segredo de família e a briga do casal não virem nunca (zero em 440 vidas).
  const ineditas = dePersonagens.filter((x) => !lidaHaPouco(memoria, x.s.id));
  if (ineditas.length > 0 && aleatorio(e.rng) < VEZ_DAS_PESSOAS) return sortearPorSaliencia(e, ineditas);
  // Quem bate na porta com um motivo (as cenas que o Demiurgo monta) também é gente da sua vida, e disputava com o mundo inteiro:
  // aparecia em 14% das vidas (I-501).
  if (aleatorio(e.rng) < VEZ_DE_QUEM_CHEGA) {
    const chegam = candidatosDe(fila(daIdade, 'demiurgo', (s) => s.id.startsWith('demiurgo_')), e, memoria, 'diretor', () => false).filter((x) => !lidaHaPouco(memoria, x.s.id));
    if (chegam.length > 0) return sortearPorSaliencia(e, chegam);
  }
  if (mundoEsperando(e, c)) {
    const mundo = candidatosDe(fila(daIdade, 'mundo', doMundo), e, memoria, 'diretor', () => false).filter((x) => !lidaHaPouco(memoria, x.s.id));
    if (mundo.length > 0) return sortearPorSaliencia(e, mundo);
  }
  if (situacao.length > 0) return sortearPorSaliencia(e, situacao);
  // 4. Sorteio pelo ritmo da idade, entre eventos e iniciativas de personagens.
  if (aleatorio(e.rng) >= ritmoDaIdade(e)) return null;
  return sortearPorSaliencia(e, [...candidatosDe(fila(daIdade, 'comum', (s) => !s.marco), e, memoria, 'diretor', () => false), ...dePersonagens]);
}

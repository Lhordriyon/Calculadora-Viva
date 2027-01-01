/**
 * Save no localStorage com versão de esquema. Se o formato mudar, VERSAO_SAVE
 * sobe; um save antigo ou corrompido nunca trava o jogo: a vida em andamento
 * recomeça (com um aviso na tela) e a memória entre vidas é preservada quando
 * ainda for legível. Cada vez que o jogo abre com um save bom, ele vira a cópia
 * de segurança (CHAVE_COPIA): se o principal estragar, o jogo volta para ela.
 * O mesmo texto sai e entra pelo menu (exportar e importar).
 */
import { cobrarContasAntigas } from '../motor/contas-antigas.ts';
import * as z from 'zod/mini';
import type { Conteudo } from '../motor/conteudo.ts';
import type { EstadoVida, MemoriaJogador } from '../motor/tipos.ts';
import type { Comando, Gravacao } from '../motor/caminho.ts';
import { migrarFinanciamentos } from '../motor/bens.ts';
import { nomeDoCurso } from '../motor/faculdade.ts';
import { migrarNetos } from '../motor/netos.ts';
import { migrarExterior } from '../motor/diplomacia.ts';
import { nacaoOndeMora } from '../motor/fora.ts';
import { refazerSeMudou } from '../motor/storylets.ts';
import { acertarMapa } from '../motor/dona.ts';
import { migrarDividaSemContrato } from '../motor/dividas.ts';
import { generoDoNome } from '../motor/empresa.ts';
import { iniciarNumeros, migrarPais } from '../motor/pais.ts';
import { FILHOS, ehFilho } from '../motor/constantes.ts';
import { compactarVida, deBlocos, emBlocos, expandirVida } from './compacto.ts';
import { CHAVE_DA_OBSERVACAO } from './formato-da-observacao.ts';
import { VERSAO_ESTADO } from '../motor/tipos.ts';
import { catalogoAntigo, novaMemoria } from '../motor/memoria.ts';
import { reguaDeQuemJaJogava, type Regua } from '../motor/novidade.ts';

export const CHAVE_SAVE = 'trajetoria';
/** A cópia do último save que abriu bem. */
export const CHAVE_COPIA = 'trajetoria:copia';
export const VERSAO_SAVE = 2;

export interface Save {
  versao: number;
  vida: EstadoVida | null;
  memoria: MemoriaJogador;
  /** Vidas terminadas neste aparelho. */
  vidas: number;
  /** Aviso para mostrar uma vez (save de uma versão antiga do jogo). Não é gravado. */
  aviso?: string;
  /** A vida em andamento como comandos (caminho.ts): o começo, a memória do começo e o que quem joga fez. */
  gravacao?: Gravacao;
  /** A régua do que é novo (novidade.ts): o tempo lido neste aparelho e quanto dele era situação nova. Nunca zera. */
  regua?: Regua;
}

export const AVISO_SAVE_ANTIGO =
  'O jogo mudou bastante desde a sua última visita e a vida em andamento não coube no formato novo. Ela recomeça do zero; a memória das vidas anteriores ficou.';

export const AVISO_COPIA =
  'O save deste aparelho estava estragado. O jogo voltou para a cópia da última vez que abriu; o que veio depois dela se perdeu.';

const Genero = z.enum(['f', 'm']);
const Numeros = z.record(z.string(), z.number());
const Textos = z.record(z.string(), z.string());

const Qualidade = z.object({ v: z.number(), ano: z.number(), idade: z.number(), causa: z.nullable(z.number()) });

const Entidade = z.object({
  id: z.string(),
  tipo: z.enum(['pessoa', 'animal', 'lugar', 'jurisdicao', 'empresa', 'bem', 'contrato', 'titulo', 'promissoria', 'compromisso', 'recurso', 'lote', 'conta', 'setor', 'unidade']),
  nome: z.string(),
  genero: z.optional(Genero),
  nascimento: z.optional(z.number()),
  vivo: z.optional(z.boolean()),
  morte: z.optional(z.number()),
  n: Numeros,
  t: Textos,
  q: z.record(z.string(), Qualidade),
  pessoa: z.optional(z.number()),
  registro: z.optional(z.number()),
});

const Mudanca = z.object({
  c: z.string(),
  d: z.optional(z.number()),
  q: z.optional(z.union([z.literal(1), z.literal(-1)])),
  t: z.optional(z.string()),
  r: z.optional(z.string()),
  /** A contraparte do dinheiro (de quem veio, para quem foi). Save antigo não tem: o extrato só mostra o que veio depois. */
  p: z.optional(z.string()),
});

const Causa = z.enum(['nascimento', 'escolha', 'acao', 'diretor', 'npc', 'regra']);

const Entrada = z.object({
  id: z.number(),
  idade: z.number(),
  ano: z.number(),
  tipo: z.enum(['nascimento', 'evento', 'acao', 'dinheiro', 'npc', 'mundo', 'linha', 'regra', 'morte']),
  causa: Causa,
  ref: z.optional(z.string()),
  ator: z.optional(z.string()),
  instancia: z.optional(z.string()),
  texto: z.string(),
  resumo: z.optional(z.string()),
  escolha: z.optional(z.object({ indice: z.number(), texto: z.string(), resumo: z.string(), costume: z.optional(z.string()) })),
  cobra: z.optional(z.string()),
  resultado: z.optional(z.string()),
  certo: z.optional(z.boolean()),
  resposta: z.optional(z.enum(['sim', 'nao'])),
  causas: z.optional(z.array(z.number())),
  porque: z.optional(z.number()),
  mudancas: z.optional(z.array(Mudanca)),
  pressa: z.optional(z.boolean()),
  variacaoEmpresarial: z.optional(z.number()),
  detalhe: z.optional(z.string()),
  calada: z.optional(z.literal(true)),
  inflacao: z.optional(z.number()),
});

const Antepassado = z.object({
  nome: z.string(),
  genero: Genero,
  anoNascimento: z.number(),
  anoMorte: z.number(),
  idade: z.number(),
  causa: z.string(),
  patrimonio: z.number(),
  deixou: z.number(),
  feito: z.optional(z.string()),
  jeito: z.optional(z.string()),
});

const Lacuna = { cena: z.string(), ano: z.number(), cidade: z.string(), nome: z.string(), genero: Genero };

const Vida = z.object({
  versao: z.literal(VERSAO_ESTADO),
  semente: z.number(),
  rng: z.object({ s: z.number() }),
  sobrenome: z.string(),
  anoNascimento: z.number(),
  idade: z.number(),
  ano: z.number(),
  entidades: z.record(z.string(), Entidade),
  agenda: z.array(z.object({ evento: z.string(), ano: z.number(), desde: z.optional(z.number()), origem: z.nullable(z.number()), ator: z.optional(z.string()), fonte: z.optional(z.string()), responde: z.optional(z.string()) })),
  vistos: z.record(z.string(), z.array(z.number())),
  linhasRecentes: z.array(z.number()),
  historico: z.array(Entrada),
  pendente: z.nullable(
    z.object({
      storylet: z.string(),
      ator: z.optional(z.string()),
      instancia: z.string(),
      causa: z.enum(['diretor', 'npc']),
      texto: z.string(),
      causas: z.array(z.number()),
      opcoes: z.array(z.object({ texto: z.string(), disponivel: z.boolean(), motivo: z.optional(z.string()), fora: z.optional(z.literal(true)) })),
      marca: z.optional(z.number()),
      escala: z.optional(z.number()),
      inflacao: z.optional(z.number()),
      fonte: z.optional(z.string()),
    }),
  ),
  vivo: z.boolean(),
  morte: z.nullable(z.object({ idade: z.number(), ano: z.number(), causa: z.string(), categoria: z.string(), fonte: z.optional(z.number()) })),
  somaFelicidade: z.number(),
  proximoId: z.number(),
  lacunas: z.optional(z.array(z.object(Lacuna))),
  porConta: z.optional(z.boolean()),
  retorno: z.optional(z.object({ ...Lacuna, nasce: z.number(), volta: z.string(), feito: z.string(), pais: z.optional(z.record(z.string(), z.tuple([z.number(), z.number(), z.string(), z.string()]))) })),
  posses: z.optional(z.object({ governo: z.string(), seguidas: z.number() })),
  povo: z.optional(z.object({ costume: z.string(), cidade: z.string(), desde: z.number(), por: z.string(), origem: z.number(), marco: z.number() })),
  dinastia: z.optional(z.object({ geracao: z.number(), antepassados: z.array(Antepassado), marcos: z.optional(z.array(z.string())) })),
  ocupacoes: z.optional(z.array(z.object({ papel: z.string(), pessoa: z.number(), desde: z.number() }))),
  proximaPessoa: z.optional(z.number()),
  proximoRegistro: z.optional(z.number()),
});

/** A memória da versão 1 não tinha `acoes`: lê as duas. */
const Memoria = z.object({ vidas: z.number(), recencia: Numeros, acoes: z.optional(Numeros), pressa: z.optional(Numeros), lidas: z.optional(Numeros) });
const EsquemaRegua = z.object({ boas: z.number(), lidos: z.number(), fichas: z.string(), vida: z.string(), ate: z.number(), nesta: z.array(z.string()) });
/** A memória lida, com o que os saves de antes não tinham. */
const comoMemoria = (m: z.infer<typeof Memoria>): MemoriaJogador => ({ vidas: m.vidas, recencia: m.recencia, acoes: m.acoes ?? {}, ...(m.pressa ? { pressa: m.pressa } : {}), ...(m.lidas ? { lidas: m.lidas } : {}) });

const EsquemaSave = z.object({
  versao: z.number(),
  vida: z.unknown(),
  memoria: z.unknown(),
  vidas: z.optional(z.number()),
  gravacao: z.optional(z.unknown()),
  regua: z.optional(z.unknown()),
});

/** A gravação da vida (caminho.ts): o começo no esquema da vida, a memória e os comandos (o resto de cada um fica). */
const EsquemaGravacao = z.object({
  inicio: z.unknown(),
  memoria: z.unknown(),
  comandos: z.array(z.looseObject({ t: z.enum(['ano', 'agir', 'operar', 'escolher']) })),
});

/** A gravação que não abre (ou que é de outra vida) só tira o caminho não tomado: a vida e a memória seguem. */
const MESMA_MEMORIA = '=';

function lerGravacao(bruta: unknown, doSave: unknown): Gravacao | undefined {
  if (bruta === undefined) return undefined;
  let inteira = bruta;
  try {
    const comandos = (bruta as { comandos?: unknown } | null)?.comandos;
    if (Array.isArray(comandos)) inteira = { ...(bruta as object), comandos: deBlocos(comandos) };
  } catch {
    return undefined;
  }
  // Durante a vida, a memória do começo é a mesma do save: vai escrita uma vez só.
  if ((inteira as { memoria?: unknown } | null)?.memoria === MESMA_MEMORIA) inteira = { ...(inteira as object), memoria: doSave };
  const g = EsquemaGravacao.safeParse(inteira);
  if (!g.success) return undefined;
  const inicio = Vida.safeParse(g.data.inicio);
  const memoria = Memoria.safeParse(g.data.memoria);
  if (!inicio.success || !memoria.success) return undefined;
  // Nos comandos antigos, passar tempo com o filho e cuidar dos netos eram sempre sobre o primeiro filho.
  const comandos = g.data.comandos as unknown as Comando[];
  for (const cmd of comandos) {
    if (cmd.t !== 'agir' || !cmd.escolha || cmd.escolha.ator) continue;
    if (cmd.escolha.id === 'tempo_com_filho' || cmd.escolha.id === 'cuidar_netos') cmd.escolha.ator = 'filho';
  }
  return {
    inicio: inicio.data as EstadoVida,
    memoria: comoMemoria(memoria.data),
    comandos,
  };
}

export function saveVazio(): Save {
  return { versao: VERSAO_SAVE, vida: null, memoria: novaMemoria(), vidas: 0 };
}

/** A casca do save (JSON com versão, vida e memória, de qualquer versão), ou null: só um save assim vira cópia ou é importado. */
function cascaDe(texto: string | null): z.infer<typeof EsquemaSave> | null {
  if (!texto) return null;
  let bruto: unknown;
  try {
    bruto = JSON.parse(texto);
  } catch {
    return null;
  }
  const lida = EsquemaSave.safeParse(bruto);
  return lida.success ? lida.data : null;
}

/** Lê o save; qualquer problema vira um save vazio (mantendo o que der para manter). */
export function lerSave(texto: string | null, conteudo: Conteudo): Save {
  const lida = cascaDe(texto);
  if (!lida) return saveVazio();
  return lerCasca(lida, conteudo);
}

function lerCasca(casca: z.infer<typeof EsquemaSave>, conteudo: Conteudo): Save {
  const lida = Memoria.safeParse(casca.memoria);
  const memoria: MemoriaJogador = lida.success ? comoMemoria(lida.data) : novaMemoria();
  const tinhaVida = casca.vida !== null && casca.vida !== undefined;
  // O save de antes do registro permanente: quem já jogou entra com o catálogo de então como visto, e o que foi
  // escrito depois é o inédito dele. Quem nunca jogou começa com tudo por ver.
  if (!memoria.lidas) memoria.lidas = tinhaVida || (casca.vidas ?? 0) > 0 || memoria.vidas > 0 ? catalogoAntigo(conteudo) : {};
  const regua = EsquemaRegua.safeParse(casca.regua);
  const base: Save = { ...saveVazio(), memoria, vidas: casca.vidas ?? 0, ...(regua.success ? { regua: regua.data } : {}) };
  if (casca.versao !== VERSAO_SAVE) return tinhaVida ? { ...base, aviso: AVISO_SAVE_ANTIGO } : base;
  if (!tinhaVida) return base;
  const vida = Vida.safeParse(expandirVida(casca.vida));
  if (!vida.success) return { ...base, aviso: AVISO_SAVE_ANTIGO };
  const v = vida.data as EstadoVida;
  // Antes da carteira, o investido era um número só: vira renda fixa (o jogador rebalanceia se quiser).
  for (const en of Object.values(v.entidades)) {
    const antigo = en.n['investido'];
    if (antigo === undefined) continue;
    if (antigo > 0) en.n['renda_fixa'] = (en.n['renda_fixa'] ?? 0) + antigo;
    delete en.n['investido'];
  }
  // Antes do país vivo, o país só tinha a fase: ganha as estatísticas típicas dela e um governo.
  migrarPais(v, conteudo);
  // A imagem pública que nunca foi gravada é a do meio (50), como a leitura sempre contou.
  const quemJoga = v.entidades['eu'];
  if (quemJoga && quemJoga.n['popularidade'] === undefined) quemJoga.n['popularidade'] = 50;
  if (quemJoga && quemJoga.n['nome_no_oficio'] === undefined) quemJoga.n['nome_no_oficio'] = 50;
  if (quemJoga && quemJoga.n['notas'] === undefined) quemJoga.n['notas'] = 50;
  // Direito era a mesma área de Administração, e quem fazia uma virava advogado da outra: cada um fica no seu curso.
  if (quemJoga?.t['curso'] === 'negocios' && (['advogado', 'juiz', 'delegado'].includes(quemJoga.t['carreira'] ?? '') || nomeDoCurso(v) === 'direito')) {
    quemJoga.t['curso'] = 'direito';
    const m = v.historico.findLast((h) => h.mudancas?.some((x) => x.c === 'eu.curso'))?.mudancas?.findLast((x) => x.c === 'eu.curso');
    if (m) m.t = 'direito';
  }
  // Save de antes do país em números: o PIB e a população do ano, projetados sem sorteio.
  iniciarNumeros(v);
  // Antes do mundo lá fora, não havia países de fora nem dólar: eles chegam como os dados os descrevem.
  migrarExterior(v, conteudo);
  // Antes dos contratos, a dívida era um número em quem joga e no bem: vira o cheque especial e o financiamento de cada imóvel.
  migrarDividaSemContrato(v);
  migrarFinanciamentos(v, conteudo);
  // Antes do grupo, a empresa não tinha gênero: ganha o do nome ("o Instituto", "a Clínica").
  for (const en of Object.values(v.entidades)) if (en.tipo === 'empresa' && en.vivo !== false && !en.genero) en.genero = generoDoNome(v, en.nome);
  // Antes dos vários filhos, não havia a conta deles, e a adolescência e a formatura agendadas falavam do único filho.
  const eu = v.entidades['eu'];
  if (eu && eu.n['filhos'] === undefined) {
    const filhos = FILHOS.filter((id) => v.entidades[id]).length;
    if (filhos > 0) eu.n['filhos'] = filhos;
  }
  for (const a of v.agenda) if ((a.evento === 'filho_adolescente' || a.evento === 'filho_formatura') && !(a.ator && ehFilho(a.ator)) && v.entidades['filho']) a.ator = 'filho';
  migrarNetos(v);
  // Quem já era cidadão do país em que mora não renova visto (antes, a cena da carta do governo chegava assim mesmo).
  const daqui = nacaoOndeMora(v, conteudo);
  if (eu && daqui && (eu.t['cidadania'] ?? '').split(',').includes(daqui.id) && !eu.q['papeis_em_dia']) eu.q['papeis_em_dia'] = { v: 1, ano: v.ano, idade: v.idade, causa: null };
  // O mapa de antes: a conta fecha na abertura, antes de qualquer compra ou venda.
  acertarMapa(v, conteudo);
  // O conteúdo pode ter mudado desde o save: uma pendência que não bate mais com o storylet é descartada.
  if (v.pendente && conteudo.porId.get(v.pendente.storylet)?.escolhas?.length !== v.pendente.opcoes.length) v.pendente = null;
  // A mesma quantidade não garante as mesmas opções: se mudaram, o cartão mostra as de agora, e nada foi cobrado.
  if (v.pendente) refazerSeMudou(v, conteudo);
  // A gravação é da mesma vida (a mesma semente e o mesmo nascimento); senão, fica de fora.
  const gravacao = lerGravacao(casca.gravacao, casca.memoria);
  const daVida = gravacao && gravacao.inicio.semente === v.semente && gravacao.inicio.anoNascimento === v.anoNascimento;
  return { ...base, vida: v, ...(daVida ? { gravacao } : {}), ...(base.regua ? {} : { regua: reguaDeQuemJaJogava(v) }) };
}

export function escreverSave(save: Save): string {
  const memoria = JSON.stringify(save.memoria);
  const gravacao = save.gravacao && {
    ...save.gravacao,
    ...(JSON.stringify(save.gravacao.memoria) === memoria ? { memoria: MESMA_MEMORIA } : {}),
    comandos: emBlocos('comandos', save.gravacao.comandos),
  };
  return JSON.stringify({ versao: save.versao, vida: save.vida && compactarVida(save.vida), memoria: save.memoria, vidas: save.vidas, ...(gravacao ? { gravacao } : {}), ...(save.regua ? { regua: save.regua } : {}) });
}

/**
 * O save do aparelho: o principal, se abrir bem; se ele estiver estragado (ou sumiu) e a cópia não, a cópia, com
 * aviso. Também volta para a cópia quando só ela ainda tem a vida em andamento (a do principal não coube no esquema,
 * na mesma versão do jogo). `bom` diz se o principal abriu bem: aí ele vira a cópia nova.
 */
export function lerComCopia(principal: string | null, copia: string | null, conteudo: Conteudo): { save: Save; bom: boolean } {
  const doPrincipal = cascaDe(principal);
  const lido = doPrincipal ? lerCasca(doPrincipal, conteudo) : saveVazio();
  if (doPrincipal && !lido.aviso) return { save: lido, bom: true };
  const daCopia = cascaDe(copia);
  if (!daCopia) return { save: lido, bom: false };
  const reserva = lerCasca(daCopia, conteudo);
  if (!doPrincipal) return { save: { ...reserva, aviso: reserva.aviso ?? AVISO_COPIA }, bom: false };
  if (!lido.vida && reserva.vida && !reserva.aviso && daCopia.versao === doPrincipal.versao) return { save: { ...reserva, aviso: AVISO_COPIA }, bom: false };
  return { save: lido, bom: false };
}

/** Um save trazido de fora (o arquivo exportado): null se o texto não for um save do jogo, e nada muda. */
export function importarSave(texto: string, conteudo: Conteudo): Save | null {
  const lida = cascaDe(texto.trim());
  return lida ? lerCasca(lida, conteudo) : null;
}

/** localStorage pode não existir ou lançar (janela privada, armazenamento bloqueado). */
export function carregar(conteudo: Conteudo): Save {
  try {
    const principal = globalThis.localStorage?.getItem(CHAVE_SAVE) ?? null;
    const { save, bom } = lerComCopia(principal, globalThis.localStorage?.getItem(CHAVE_COPIA) ?? null, conteudo);
    paraACopia = bom && principal ? principal : null;
    return save;
  } catch {
    return saveVazio();
  }
}

/** O save que foi lido bem e ainda não virou a cópia de segurança: vira quando o jogo confirma que abriu. */
let paraACopia: string | null = null;

/**
 * O jogo abriu e desenhou a vida: o save que foi lido vira a cópia de segurança. Antes ele virava a cópia ao ser lido,
 * e um save que o esquema aceita e a tela não aguenta apagava a última cópia boa na hora de derrubar o jogo.
 */
export function confirmarAbertura(): void {
  if (paraACopia === null) return;
  guardarCopia(paraACopia);
  paraACopia = null;
}

function guardarCopia(texto: string): void {
  try {
    globalThis.localStorage?.setItem(CHAVE_COPIA, texto);
  } catch {
    // Sem espaço para a cópia: o principal continua valendo.
  }
}

let aGravar: Save | null = null;
let marcado = false;

/**
 * Grava quando o navegador tiver folga (no máximo meio segundo depois), para o toque responder antes: no fim de uma
 * vida longa, escrever o save custava um quinto do toque. Toques seguidos gravam uma vez só, o último.
 */
export function salvarDepois(save: Save): void {
  aGravar = save;
  if (marcado) return;
  marcado = true;
  const gravar = (): void => {
    marcado = false;
    gravarJa();
  };
  if (typeof globalThis.requestIdleCallback === 'function') globalThis.requestIdleCallback(gravar, { timeout: 500 });
  else setTimeout(gravar, 50);
}

/** Grava já o que estiver esperando (ao sair do app ou trocar de aba). */
export function gravarJa(): void {
  if (!aGravar) return;
  const save = aGravar;
  aGravar = null;
  salvar(save);
}

/** O teto do save (letras): acima dele, as contas antigas do livro fecham antes da próxima gravação. O limite é 800 KB. */
export const TETO_DO_SAVE = 720 * 1024;
/** Quantos anos velhos fecham de cada vez. */
const ANOS_POR_COBRANCA = 10;
let gravado = 0;

/**
 * Se a última gravação passou do teto, fecha as contas mais antigas do livro (motor/contas-antigas.ts). Nada do que
 * causou alguma coisa sai; a soma de cada campo é a mesma. Devolve o save a usar e quantas entradas o livro encurtou.
 */
export function cobrarSeEncheu(save: Save, tamanho: number = gravado): { save: Save; encurtou: number } {
  if (!save.vida || tamanho <= TETO_DO_SAVE) return { save, encurtou: 0 };
  const { vida, cobranca } = cobrarContasAntigas(save.vida, ANOS_POR_COBRANCA);
  if (!cobranca) return { save, encurtou: 0 };
  const encurtou = save.vida.historico.length - vida.historico.length;
  return { save: { ...save, vida, ...(save.regua ? { regua: { ...save.regua, ate: Math.max(0, save.regua.ate - encurtou) } } : {}) }, encurtou };
}

let aoNaoGravar: (() => void) | null = null;

/** Quem quer saber quando o save não gravou (a interface avisa quem joga; null desliga). */
export function avisarSeNaoGravar(fn: (() => void) | null): void {
  aoNaoGravar = fn;
}

/**
 * Grava o save do aparelho; devolve se gravou. Sem espaço, a vida em andamento vale mais que o resto: sai a observação
 * do jeito de jogar (etapa 03) e tenta de novo; depois, a cópia de segurança; depois, a gravação do caminho não tomado.
 * Se nem assim, o jogo continua e avisa (antes falhava calado, e a vida se perdia ao fechar o app sem ninguém saber).
 */
export function salvar(save: Save): boolean {
  const ls = globalThis.localStorage;
  const gravar = (s: Save): void => {
    const texto = escreverSave(s);
    gravado = texto.length;
    ls.setItem(CHAVE_SAVE, texto);
  };
  const tentativas: (() => void)[] = [
    () => gravar(save),
    () => {
      ls.removeItem(CHAVE_DA_OBSERVACAO);
      gravar(save);
    },
    () => {
      ls.removeItem(CHAVE_COPIA);
      gravar(save);
    },
    () => {
      const { gravacao: _semOCaminho, ...semGravacao } = save;
      gravar(semGravacao);
    },
  ];
  if (ls) {
    for (const tentar of tentativas) {
      try {
        tentar();
        return true;
      } catch {
        // Sem espaço (ou armazenamento bloqueado): a próxima tentativa guarda menos.
      }
    }
  }
  aoNaoGravar?.();
  return false;
}

/** O save do aparelho como está gravado (para exportar quando o jogo não consegue abrir a vida). */
export function saveCru(): string | null {
  try {
    return globalThis.localStorage?.getItem(CHAVE_SAVE) ?? null;
  } catch {
    return null;
  }
}

/** Há uma cópia de segurança diferente do save principal para voltar a ela? */
export function temCopiaParaVoltar(): boolean {
  try {
    const copia = globalThis.localStorage?.getItem(CHAVE_COPIA) ?? null;
    return copia !== null && cascaDe(copia) !== null && copia !== globalThis.localStorage?.getItem(CHAVE_SAVE);
  } catch {
    return false;
  }
}

/** O save principal volta a ser a cópia da última vez que o jogo abriu bem (o que veio depois dela se perde). */
export function voltarACopia(): boolean {
  try {
    const copia = globalThis.localStorage?.getItem(CHAVE_COPIA) ?? null;
    if (copia === null || cascaDe(copia) === null) return false;
    globalThis.localStorage?.setItem(CHAVE_SAVE, copia);
    return true;
  } catch {
    return false;
  }
}

/** A vida em andamento sai do save; a memória entre vidas e a conta de vidas ficam (o texto de antes sai pelo exportar). */
export function largarAVida(): boolean {
  try {
    const casca = cascaDe(globalThis.localStorage?.getItem(CHAVE_SAVE) ?? null);
    const texto = JSON.stringify({ versao: casca?.versao ?? VERSAO_SAVE, vida: null, memoria: casca?.memoria ?? novaMemoria(), vidas: casca?.vidas ?? 0 });
    globalThis.localStorage?.setItem(CHAVE_SAVE, texto);
    return true;
  } catch {
    return false;
  }
}

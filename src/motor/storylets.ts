/**
 * Storylets: elegibilidade, instância (storylet + papel), aplicação sem
 * escolha e apresentação com escolha. Evento, ação e ação de personagem
 * passam todos por aqui.
 */
import { NA_PRISAO } from './dike.ts';
import { apurar, cargoDaUrna, chanceDeEleicao, daUrna, inelegivel } from './poder.ts';
import { guardarLacuna } from './memoria.ts';
import { moraFora } from './fora.ts';
import { caculaDe, entradaDe, entradaQueDefiniu, investidoDe, ler, lerCaminho, patrimonioTotal } from './campos.ts';
import { dizerQuemE } from './frase.ts';
import { atende, atendeSemAtor, causaQuePesou, causasDe, motivoBloqueio } from './condicoes.ts';
import { doTempo, falarComoNaEpoca, jaExiste } from './tempo.ts';
import type { Conteudo } from './conteudo.ts';
import { tipoDe } from './conteudo.ts';
import { contexto, fixarTrechos } from './contexto.ts';
import { comRepeticao, decidir, porqueDaResposta, valorDoPedido, type Decisao } from './decisao.ts';
import { aplicarEfeitos, type ContextoEfeito } from './efeitos.ts';
import { cabeAVista, faltaNaMao } from './bolso.ts';
import { creditoNovo } from './contratos.ts';
import { CENAS_DE_DOIS } from './eris.ts';
import { custoDaRecompra, precoDaVenda, reorganizarGrupo, semComprador } from './empresa.ts';
import { comViagem, escalaDe, naEscala } from './escala.ts';
import type { Efeitos, Escolha, Resultado, Storylet, Teste } from './esquema.ts';
import { definirNumero, lancar, novaEntrada } from './livro.ts';
import { morrerSePreciso } from './morte.ts';
import { CACULA, ehVelorio, VARIOS } from './constantes.ts';
import { convivem, temRelacao } from './relacoes.ts';
import { escolhasQueVoltam, textoDasEscolhas } from './costumes.ts';
import { textosDoTopo } from './topo.ts';
import { inedito, linhaDeVolta, semNomes, semRemateVelho, temaRecente, tudoLido } from './inedito.ts';
import { aleatorio, comRamo, sortear } from './rng.ts';
import { qualidadeDoProjeto } from './projetos.ts';
import { respostaDaSucessao } from './sucessao.ts';
import { capitalizar, formatarDinheiro, renderizar, type ContextoTexto } from './texto.ts';
import type { Entidade, Causa, Entrada, EstadoVida, Mudanca, OpcaoPendente, TipoEntrada } from './tipos.ts';

/** Anos mínimos entre repetições de um storylet repetível sem intervalo próprio. */
export const INTERVALO_PADRAO = 5;

/**
 * O texto do desfecho. Se esse mesmo texto já apareceu nesta vida e o desfecho
 * tem `repete`, sai a versão curta ("Deu certo de novo.", "Calote outra vez."):
 * a linha do tempo não conta duas vezes, palavra por palavra, o que já contou.
 */
export function textoDoDesfecho(e: EstadoVida, r: Resultado, ctx: ContextoTexto, instancia?: string): string {
  const inteiro = inedito(e, () => capitalizar(renderizar(r.texto, ctx)));
  const repete = r.repete;
  if (repete === undefined) return inteiro;
  // O desfecho guardado pode ter o "para onde foi o dinheiro" no fim, ou ter perdido o remate já lido: a primeira frase
  // igual já é a mesma história. "Mandou de novo" só vale para quem já mandou: com outra pessoa, não é de novo (I-522).
  const comeco = semNomes(inteiro.split(/(?<=[.!?”"])\s+/)[0]!);
  if (!e.historico.some((h) => h.resultado !== undefined && (instancia === undefined || !h.instancia?.includes('#') || h.instancia === instancia) && semNomes(h.resultado).startsWith(comeco))) return inteiro;
  return inedito(e, () => capitalizar(renderizar(repete, ctx)));
}

/** A idade de quem já sabe contar quem é quem: antes dela, o amigo acaba de aparecer na pracinha. */
const IDADE_DAS_APRESENTACOES = 8;
/** Depois de tantos anos sem uma linha, quem lê já não sabe quem é Igor: o parentesco volta. */
const ANOS_PARA_ESQUECER = 8;
/** O texto com o parentesco de quem aparece pela primeira vez, ou volta depois de anos (frase.ts › dizerQuemE). */
function comQuemE(e: EstadoVida, ator: string | undefined, texto: string): string {
  const en = ator ? e.entidades[ator] : undefined;
  if (!ator || !en?.nome || e.idade < IDADE_DAS_APRESENTACOES) return texto;
  if (e.historico.some((h) => !h.calada && e.ano - h.ano < ANOS_PARA_ESQUECER && (h.texto?.includes(en.nome!) || h.resultado?.includes(en.nome!)))) return texto;
  return dizerQuemE(texto, ator, en.nome, String(ler(e, ator, 'quem') ?? ''));
}

export function instanciaDe(s: Storylet, ator?: string): string {
  return ator ? `${s.id}#${ator}` : s.id;
}

const aceitaMortoCache = new WeakMap<Storylet, boolean>();

/** Storylets que falam de quem já morreu pedem isso nas condições; os outros exigem o ator vivo. */
export function aceitaMorto(s: Storylet): boolean {
  let r = aceitaMortoCache.get(s);
  if (r === undefined) {
    const cond = s.condicoes;
    r = cond !== undefined && ('ator.vivo' in cond || (cond.marcas ?? []).includes('ator.faleceu') || (cond.marcaHa ?? []).some((m) => m.marca === 'ator.faleceu'));
    aceitaMortoCache.set(s, r);
  }
  return r;
}

const falaDeAusenteCache = new WeakMap<Storylet, boolean>();

/** Quem foi embora só aparece na cena que fala disso (a volta, o luto, a que o motor agendou): não manda áudio no grupo da família. */
function falaDeAusente(s: Storylet): boolean {
  let r = falaDeAusenteCache.get(s);
  if (r === undefined) falaDeAusenteCache.set(s, (r = Boolean(s.apenasAgendado) || aceitaMorto(s) || JSON.stringify(s.condicoes ?? {}).includes('.ausente"')));
  return r;
}

const falaDeRompidoCache = new WeakMap<Storylet, boolean>();
const DA_FAMILIA_E_AMIGOS = /^(mae|pai|avo|irmao|amigo|filho)\d*$/;

/**
 * Quem disse que não quer mais ver você não manda piada no grupo nem pede carona: a iniciativa dele só vale na cena que
 * conta com o rompimento (`comRompido`, ou a que consulta `ator.rompido`). Quem mora na mesma casa continua ali.
 */
function falaDeRompido(s: Storylet): boolean {
  let r = falaDeRompidoCache.get(s);
  if (r === undefined) falaDeRompidoCache.set(s, (r = Boolean(s.comRompido || s.apenasAgendado) || tipoDe(s) !== 'npc' || aceitaMorto(s) || JSON.stringify(s.condicoes ?? {}).includes('.rompido"')));
  return r;
}

/** Papéis que podem ocupar o ator agora (sem ator: um só candidato, `undefined`). */
export function atoresPossiveis(s: Storylet, e: EstadoVida): (string | undefined)[] {
  if (!s.ator) return [undefined];
  const mortos = aceitaMorto(s);
  // O conteúdo escreve "filho" (ou "irmao", "ex"); com mais de um, o storylet vale para cada um (instâncias diferentes).
  const papeis = s.ator.some((p) => VARIOS[p]) ? s.ator.flatMap((p): readonly string[] => VARIOS[p] ?? [p]) : s.ator;
  return papeis.filter((p) => podeEstar(s, e, p, mortos));
}

/** Esta pessoa pode estar na cena: existe, está viva (ou a cena é de quem morreu), presente e por perto quando a cena pede. */
function podeEstar(s: Storylet, e: EstadoVida, p: string, mortos: boolean): boolean {
  const en = e.entidades[p];
  return en !== undefined && (mortos || en.vivo !== false) && (!en.q['ausente'] || falaDeAusente(s)) && !(en.q['rompido'] && DA_FAMILIA_E_AMIGOS.test(p) && !falaDeRompido(s) && !convivem(e, p, en)) && !(s.perto && !s.apenasAgendado && (en.q['mora_longe'] || en.q['em_repouso'] || moraEmOutraCasa(e, p)));
}

/** Depois da separação, a criança mora com um dos dois: o outro não está na cozinha na terça-feira. */
const moraEmOutraCasa = (e: EstadoVida, p: string): boolean => {
  const eu = e.entidades['eu']!.q;
  return e.idade < 18 && Boolean(eu['pais_separados']) && p === (eu['guarda_do_pai'] ? 'mae' : 'pai');
};

/** Lá fora só acontece o que cabe em qualquer lugar (ou só lá); o resto espera a volta ao Brasil. */
export const cabeAqui = (s: Storylet, e: EstadoVida): boolean => (moraFora(e) ? s.onde !== undefined : s.onde !== 'fora');

/** Os outros papéis com quem a cena pode ter sido vivida, por papel do ator. Vazio para a que vale para cada um. */
const outrosCache = new WeakMap<Storylet, readonly string[]>();
/**
 * A mesma cena com outra pessoa é a mesma cena: o advogado que apresenta o fundo da família com a mãe não volta três anos
 * depois com o pai. Ficam de fora a que o motor ou outra cena marcou, a que se repete e o marco de cada um (`cadaUm`).
 */
function vividaComOutra(s: Storylet, e: EstadoVida, ator: string | undefined): boolean {
  if (!ator) return false;
  let papeis = outrosCache.get(s);
  if (!papeis) {
    const t = tipoDe(s);
    papeis = s.cadaUm || s.repetivel || s.apenasAgendado || t === 'acao' || t === 'jogada' ? [] : (s.ator ?? []).flatMap((p): readonly string[] => VARIOS[p] ?? [p]);
    outrosCache.set(s, papeis);
  }
  return papeis.some((p) => p !== ator && (e.vistos[instanciaDe(s, p)]?.length ?? 0) > 0);
}

/** O que não depende de quem está na cena: a idade, o lugar, a época e as condições sobre quem joga e o mundo. */
export const naHora = (s: Storylet, e: EstadoVida): boolean =>
  !(s.idade && (e.idade < s.idade[0] || e.idade > s.idade[1])) && !(s.epoca && (e.ano < s.epoca[0] || e.ano > s.epoca[1])) && cabeAqui(s, e) && atendeSemAtor(s.condicoes, e);
const NINGUEM: (string | undefined)[] = [];
/** Com quem a cena pode acontecer agora ([undefined] na que não tem ator): o filtro barato vem antes de olhar cada pessoa. */
export const comQuemCabe = (s: Storylet, e: EstadoVida): (string | undefined)[] => (naHora(s, e) ? atoresPossiveis(s, e).filter((a) => elegivel(s, e, a)) : NINGUEM);
/** A cena que já passou por `naHora` cabe com esta pessoa? (Só para papéis que a cena aceita.) */
export const cabeCom = (s: Storylet, e: EstadoVida, papel: string): boolean => podeEstar(s, e, papel, aceitaMorto(s)) && elegivel(s, e, papel);

export function elegivel(s: Storylet, e: EstadoVida, ator: string | undefined): boolean {
  if (s.idade && (e.idade < s.idade[0] || e.idade > s.idade[1])) return false;
  if (!cabeAqui(s, e) || !jaExiste(e, s)) return false;
  if (s.emCasa && e.entidades['eu']?.q['casa_de_idosos']) return false;
  // Quem está preso só vive o que é de lá dentro (dike.ts): a ficha do ano, as jogadas e as cenas.
  if (e.entidades['eu']?.q[NA_PRISAO] && !s.condicoes?.marcas?.includes(NA_PRISAO)) return false;
  if (s.tema && temaRecente(e, s, ator)) return false;
  if (s.epoca && (e.ano < s.epoca[0] || e.ano > s.epoca[1])) return false;
  const vezes = e.vistos[instanciaDe(s, ator)];
  if (vezes && vezes.length > 0) {
    const ultima = vezes[vezes.length - 1]!;
    const t = tipoDe(s);
    if (t === 'acao' || t === 'jogada') {
      if (s.intervalo && e.idade - ultima < s.intervalo) return false;
    } else {
      if (!s.repetivel) return false;
      if (e.idade - ultima < (s.intervalo ?? INTERVALO_PADRAO)) return false;
    }
  }
  if (vividaComOutra(s, e, ator)) return false;
  return (!s.cobra || escolhasQueVoltam(e, s.cobra) !== null) && atende(s.condicoes, e, ator) && !ofertaSemDinheiro(s, e);
}

/** As vendas da empresa que cada escolha faz (em qualquer desfecho dela). */
const vendasCache = new WeakMap<Escolha, { fracao: number; premio: number }[]>();
function vendasDa(esc: Escolha): { fracao: number; premio: number }[] {
  let v = vendasCache.get(esc);
  if (!v) {
    const achadas: { fracao: number; premio: number }[] = [];
    JSON.stringify(esc, (k, x) => {
      if (k === 'venderEmpresa' && x) achadas.push({ fracao: x.fracao, premio: x.premio ?? 1 });
      return x;
    });
    vendasCache.set(esc, (v = achadas));
  }
  return v;
}
/** O plano que quem joga já teve e não deu tempo de cumprir. */
const jaPerdeu = (e: EstadoVida, id: string): boolean => e.historico.some((h) => h.instancia === `projeto:${id}#vencido` || h.instancia === `projeto:${id}#semTempo`);
/** O sonho que esta vida já realizou: a volta ao mundo saía duas vezes, com a mesma chegada (I-514). */
const jaRealizou = (e: EstadoVida, id: string): boolean => e.historico.some((h) => h.instancia === `projeto:${id}#conquista`);
/** Os sonhos que a escolha começa: quem já tem o plano de pé não o começa de novo. */
const sonhosDa = (esc: Escolha): string[] => [esc.resultado, esc.sucesso, esc.fracasso].flatMap((r) => (r?.efeitos?.sonhar ? [r.efeitos.sonhar] : []));
const semQuemPague = (e: EstadoVida, v: { fracao: number; premio: number }): string | null => (e.entidades['empresa'] ? semComprador(e, precoDaVenda(e, v.fracao, v.premio)) : null);
/** Uma oferta (alguém paga acima do valor) só chega de quem tem o dinheiro. */
const ofertaSemDinheiro = (s: Storylet, e: EstadoVida): boolean => (s.escolhas ?? []).some((esc) => vendasDa(esc).some((v) => v.premio > 1 && semQuemPague(e, v) !== null));

export function marcarVisto(e: EstadoVida, s: Storylet, ator: string | undefined): void {
  (e.vistos[instanciaDe(s, ator)] ??= []).push(e.idade);
}

/**
 * A decisão da pessoa num teste `decide` (decisao.ts): o estado e a memória dela, o dinheiro que o desfecho bom tira
 * dela e a insistência (o mesmo pedido, à mesma pessoa, nos últimos dois anos).
 */
export function decisaoDoTeste(e: EstadoVida, c: Conteudo, teste: Teste, ator: string, sucesso: Resultado | undefined, instancia?: string): Decisao {
  const pedido = teste.decide!;
  const d = decidir(e, c, ator, pedido, valorDoPedido(sucesso?.efeitos, e, ator), teste.ajuste ?? 0);
  if (instancia === undefined) return d;
  const antes = (e.vistos[instancia] ?? []).filter((i) => i < e.idade && i >= e.idade - 2).length;
  if (antes === 0) return d;
  let ultima: number | undefined;
  for (let i = e.historico.length - 1; i >= 0; i--) {
    const h = e.historico[i]!;
    if (h.instancia === instancia && h.idade < e.idade) {
      ultima = h.id;
      break;
    }
  }
  return comRepeticao(d, pedido, antes, ultima);
}

/** A chance do desfecho bom: a sorte, um atributo contra a dificuldade, ou a pessoa que decide (com o conteúdo e o ator). */
export function chanceDeSucesso(teste: Teste, e: EstadoVida, ator?: string, c?: Conteudo, sucesso?: Resultado): number {
  if (teste.decide) return c && ator ? decisaoDoTeste(e, c, teste, ator, sucesso).chance : 0.5;
  if (teste.eleicao) {
    const def = c && cargoDaUrna(e, c, teste.eleicao);
    return c && def ? chanceDeEleicao(e, c, def, teste.ajuste ?? 0) : 0.5;
  }
  if (teste.chance !== undefined) return teste.chance;
  const v = lerCaminho(e, teste.atributo ?? 'saude', ator);
  const valor = typeof v === 'number' ? v : 0;
  return Math.min(0.95, Math.max(0.05, 0.5 + (valor - (teste.dificuldade ?? 50)) / 50));
}

function tipoEntradaDe(s: Storylet): TipoEntrada {
  const t = tipoDe(s);
  return t === 'acao' ? 'acao' : t === 'npc' ? 'npc' : 'evento';
}

export interface Extras {
  causas?: number[];
  /** A mesma ação do ano passado: o texto vira uma linha curta ("Estudou para as provas, mais um ano."). */
  repeticao?: boolean;
  /** Quem contou o segredo (a revelação agendada com a fonte): o texto chama essa pessoa de {fonte}. */
  fonte?: string;
}

/**
 * Contato é se falar: quem ganhou vínculo com o que aconteceu (a visita, a ligação, o almoço de domingo), quem você
 * procurou e quem estava na cena que você respondeu (`procurado`): a conversa, a recusa e a briga também são se falar.
 * A cena com duas pessoas (eris.ts) junta as três. Quem visita a mãe vê o pai na mesma casa. Os anos sem se falar zeram, na mesma entrada. Deixar tocar não é contato: a
 * escolha diz (`semContato`).
 */
function contato(e: EstadoVida, reg: Mudanca[], ...procurados: (string | undefined)[]): void {
  const quem = new Set<string>(procurados.filter((x) => x !== undefined));
  for (const m of reg) if (m.d !== undefined && m.d > 0 && m.r !== 'papel' && m.c.endsWith('.vinculo')) quem.add(m.c.slice(0, -'.vinculo'.length));
  const juntos = !e.entidades['eu']?.q['pais_separados'];
  if (juntos && quem.has('mae') && !e.entidades['pai']?.q['ausente']) quem.add('pai');
  if (juntos && quem.has('pai') && !e.entidades['mae']?.q['ausente']) quem.add('mae');
  for (const id of quem) {
    const en = e.entidades[id];
    if (temRelacao(id, en) && en.vivo !== false && (en.n['sem_contato'] ?? 0) > 0) definirNumero(e, reg, id, 'sem_contato', 0);
  }
}

/**
 * A venda de uma empresa da holding paga à holding (empresa.ts › receberPelaVenda): o desfecho diz onde o dinheiro caiu. O
 * texto que já dizia "na conta" passa a dizer o caixa certo, em vez de se desmentir na frase seguinte.
 */
export function comODestino(e: EstadoVida, reg: readonly Mudanca[], texto: string): string {
  const m = reg.find((x) => x.r === 'venda' && x.c.endsWith('.caixa') && (x.d ?? 0) > 0);
  const nome = m && e.entidades[m.c.split('.')[0]!]?.nome;
  if (!nome) return texto;
  const certo = texto.replace(/(R\$ [\d.,]+(?: \p{L}+)?(?: ca[íi]\p{L}+)?) na conta\b/u, (_m, valor: string) => `${valor} no caixa da ${nome}, a dona dela`);
  return certo !== texto ? certo : `${texto} O dinheiro foi para o caixa da ${nome}, a dona dela.`;
}

/**
 * Storylet sem escolha: aplica os efeitos (e o teste, se houver) e lança a
 * entrada no livro com a causa dada (diretor, personagem ou ação).
 */
/** "Estudou para as provas, mais um ano.", "…, pelo terceiro ano seguido.": a ação de todo ano numa linha, que conta os anos. */
const ORDINAIS = ['terceiro', 'quarto', 'quinto', 'sexto', 'sétimo', 'oitavo', 'nono', 'décimo'];
function anoSeguido(e: EstadoVida, s: Storylet, ator: string | undefined, fez: string): string {
  const anos = e.vistos[instanciaDe(s, ator)] ?? [];
  let seguidos = 1;
  while (anos.at(-1 - seguidos) === e.idade - seguidos) seguidos++;
  if (seguidos < 3) {
    const jeitos = [`${fez}, mais um ano.`, `${fez}, outra vez.`, `${fez}, de novo.`];
    return jeitos.find((t) => !tudoLido(e, t)) ?? linhaDeVolta(e, fez, anos);
  }
  const ordinal = ORDINAIS[seguidos - 3];
  return ordinal ? `${fez}, pelo ${ordinal} ano seguido.` : `${fez}: ${seguidos} anos seguidos.`;
}

export function aplicarStorylet(e: EstadoVida, c: Conteudo, escrito: Storylet, ator: string | undefined, causa: Causa, extras: Extras = {}): Entrada {
  const s = comViagem(e, naEscala(escrito, escalaDe(e, escrito)), ator);
  marcarVisto(e, s, ator);
  const entrada = novaEntrada(e, {
    tipo: tipoEntradaDe(s),
    causa,
    ref: s.id,
    instancia: instanciaDe(s, ator),
    texto: '',
    ...(ator ? { ator } : {}),
  });
  // Antes dos efeitos: a cena que acaba com a marca que a trouxe continua tendo a marca de porquê.
  const pesou = causaQuePesou(s.condicoes, e, ator, extras.causas);
  const reg: Mudanca[] = [];
  const ef: ContextoEfeito = { origem: entrada.id, ator, reg, valores: { ...s.valores }, presencial: s.tipo === 'acao' && s.verbo !== 'familia' };
  const trechos = fixarTrechos(e, s.trechos, ator);
  aplicarEfeitos(e, c, s.efeitos, ef);
  const op: { ator: string | undefined; valores: Record<string, number> | undefined; trechos: Storylet['trechos']; apelidos: Record<string, string> | undefined; textos?: Record<string, string> } = {
    ator,
    valores: ef.valores,
    trechos,
    apelidos: extras.fonte ? { fonte: extras.fonte, ...ef.criados } : ef.criados,
    textos: { faz: tempoDesde(e, extras.causas?.[0]) },
  };
  // Ação de todo ano: o remate que esta vida já leu não volta.
  const enxuto = (texto: string): string => (s.tipo === 'acao' || s.tipo === 'npc' ? semRemateVelho(e, texto) : texto);
  const fez = capitalizar(renderizar(s.resumo, contexto(e, op)));
  if (extras.repeticao) entrada.texto = anoSeguido(e, s, ator, fez);
  else {
    const cena = inedito(e, () => capitalizar(renderizar(textoDaCena(e, c, s, ator, extras.fonte), contexto(e, op))));
    entrada.texto = s.tipo === 'acao' && tudoLido(e, cena) ? linhaDeVolta(e, fez, e.vistos[entrada.instancia!] ?? []) : enxuto(comQuemE(e, ator, cena));
  }
  let resumo = s.resumo;
  let morte = s.efeitos?.morte;
  let porque: number | undefined;
  if (s.teste) {
    const d = s.teste.decide && ator ? decisaoDoTeste(e, c, s.teste, ator, s.sucesso, instanciaDe(s, ator)) : null;
    const sim = aleatorio(e.rng) < (d ? d.chance : chanceDeSucesso(s.teste, e, ator, c));
    const r: Resultado = (sim ? s.sucesso : s.fracasso)!;
    // O porquê é decidido antes dos efeitos: é o que a pessoa pesou ao responder, não o que mudou depois.
    if (d && s.teste.decide && ator) {
      const p = porqueDaResposta(e, c, ator, s.teste.decide, d, sim);
      op.textos = { ...op.textos, porque: p.texto };
      porque = p.entrada;
      entrada.resposta = sim ? 'sim' : 'nao';
    }
    aplicarEfeitos(e, c, r.efeitos, ef);
    entrada.resultado = comODestino(e, reg, enxuto(textoDoDesfecho(e, r, contexto(e, op), entrada.instancia)));
    if (r.resumo) resumo = r.resumo;
    morte ??= r.efeitos?.morte;
  }
  entrada.resumo = renderizar(resumo, contexto(e, op));
  if (ef.criados?.['ator']) entrada.ator = ef.criados['ator'];
  const causas = [...new Set([...(porque !== undefined ? [porque] : []), ...(extras.causas ?? [])])];
  if (causas.length > 0) {
    entrada.causas = causas;
    if (pesou !== undefined) entrada.porque = pesou;
  }
  // Depois do texto (que ainda fala da empresa que saiu), outra do grupo toma o lugar dela.
  reorganizarGrupo(e, reg);
  contato(e, reg, (s.tipo === 'acao' || s.tipo === 'npc' || entrada.resposta) && !s.semContato ? op.ator : undefined);
  lancar(e, entrada, reg);
  morrerSePreciso(e, c, morte, entrada.id);
  return entrada;
}

/** O que a escolha custa na hora: o dinheiro que sai e o capital de uma empresa aberta com ela. */
export function custoDaEscolha(esc: Escolha): number {
  // Sem sorte, o que se paga no desfecho é certo: é preço, e aparece antes do toque.
  return saiDaConta(esc.efeitos) + saiDaConta(esc.resultado?.efeitos) + (esc.efeitos?.abrirEmpresa?.capital ?? 0) + (esc.efeitos?.comprarTitulo?.valor ?? 0);
}

/** O que um bloco de efeitos tira da conta de quem joga: o gasto e o que vai para outra pessoa. */
function saiDaConta(ef: Efeitos | undefined): number {
  const daFamilia = ef?.transferir?.para === 'eu' ? (ef.transferir.valor ?? 0) : 0;
  return Math.max(0, -(ef?.dinheiro ?? 0) - daFamilia) + (ef?.transferir?.de === 'eu' ? (ef.transferir.valor ?? 0) : 0) + (ef?.emprestar?.de === 'eu' ? (ef.emprestar.valor ?? 0) : 0);
}

/**
 * O preço escrito no botão (I-265): 341 opções cobravam sem dizer quanto. O que sai em qualquer desfecho é preço; o que só
 * some quando dá errado, e é grande diante do que se tem, é risco. Quem tem fortuna não lê o preço que não pesa na decisão.
 */
function precoNoBotao(esc: Escolha, texto: string, patrimonio: number, naMao: number, naConta: number, recompra: () => number, aVista: (v: number) => boolean, crianca: boolean): string {
  if (texto.includes('R$')) return texto;
  // A parte da conta e dos investimentos que vai embora ("doar um décimo da fortuna").
  const parte = (ef: Efeitos | undefined): number => {
    const t = ef?.transferir ?? ef?.emprestar;
    const da = t?.de === 'eu' && t.valor === undefined ? Math.min(naMao * (t.fracao ?? 0), t.max ?? Infinity) : 0;
    return naMao * Math.max(0, 1 - (ef?.patrimonioFator ?? 1)) + da + (ef?.negocio?.aporte ?? 0) + naMao * (ef?.abrirEmpresa?.de && ef.abrirEmpresa.de !== 'eu' ? 0 : (ef?.abrirEmpresa?.fracao ?? 0)) + naConta * (ef?.comprarTitulo?.fracao ?? 0) + (ef?.recomprar ? recompra() : 0);
  };
  // Ninguém manda mais do que tem: o Pix sai do tamanho do que há na mão.
  const aMais = (ef: Efeitos | undefined): number => Math.max(0, saiDaConta(ef) - Math.max(0, -(ef?.dinheiro ?? 0)) - naMao);
  const sai = (ef: Efeitos | undefined): number => saiDaConta(ef) - aMais(ef) + parte(ef);
  // O que se perde quando dá errado, com a dívida que fica e menos o que entrou na hora (a rescisão que foi junto).
  const seErrar = esc.teste ? sai(esc.fracasso?.efeitos) + Math.max(0, esc.fracasso?.efeitos?.divida ?? 0) - Math.max(0, esc.efeitos?.dinheiro ?? 0) : 0;
  // O gasto grande (a festa): à vista para quem pode, em parcelas para quem não.
  const grande = (esc.efeitos?.pagar ?? 0) + (esc.resultado?.efeitos?.pagar ?? 0);
  const cabe = grande > 0 && aVista(grande);
  const naHora = custoDaEscolha(esc) - aMais(esc.efeitos) - aMais(esc.resultado?.efeitos) + parte(esc.efeitos) + parte(esc.resultado?.efeitos) + (esc.teste ? Math.min(sai(esc.sucesso?.efeitos), sai(esc.fracasso?.efeitos)) : 0) + (cabe ? grande : 0);
  const fiado = (cabe ? 0 : grande) + Math.max(0, esc.efeitos?.divida ?? 0) + Math.max(0, esc.resultado?.efeitos?.divida ?? 0);
  // O empréstimo que entra na conta: o que importa é quanto fica devendo.
  if (fiado >= 1 && (esc.efeitos?.dinheiro ?? 0) + (esc.resultado?.efeitos?.dinheiro ?? 0) > 0) return `${texto} (fica devendo ${formatarDinheiro(fiado)})`;
  const total = naHora + fiado;
  if (total >= 1 && total >= patrimonio * 1e-5) return `${texto} (${formatarDinheiro(total)}${naHora < 1 ? ', financiado' : naHora > naMao + 1 ? (crianca ? (naMao >= 1 ? ', e a família completa' : ', que a família paga') : `, e ${formatarDinheiro(naHora - naMao)} viram dívida`) : ''})`;
  return seErrar >= 1000 && seErrar >= patrimonio * 0.2 ? `${texto} (risco de ${formatarDinheiro(seErrar)})` : texto;
}

/** O gasto que o cheque especial aguenta numa vida comum: até aqui, dá para escolher devendo. */
const FIADO_DO_DIA_A_DIA = 20000;

/** As opções de um cartão do ano: as de `opcoesDe`, com o preço no botão. A folha das jogadas mostra o preço do jeito dela. */
function opcoesDoCartao(e: EstadoVida, s: Storylet, ator: string | undefined, ctx: ContextoTexto): OpcaoPendente[] {
  const eu = e.entidades['eu']!;
  const patrimonio = Math.max(0, patrimonioTotal(e));
  const naConta = Math.max(0, eu.n['dinheiro'] ?? 0);
  return opcoesDe(e, s, ator, ctx).map((o, i) => ({ ...o, texto: o.motivo?.includes('R$') ? o.texto : precoNoBotao(s.escolhas![i]!, o.texto, patrimonio, naConta + investidoDe(eu), naConta, () => custoDaRecompra(e), (v) => cabeAVista(e, v), e.idade < 18) }));
}

/**
 * As opções de um storylet agora: o texto, se dá para escolher e, se não, por
 * quê. Numa jogada, o preço também precisa estar na mão (conta e investimentos):
 * jogada não se faz no fiado.
 */
export function opcoesDe(e: EstadoVida, s: Storylet, ator: string | undefined, ctx = contexto(e, { ator, valores: s.valores, trechos: s.trechos })): OpcaoPendente[] {
  const eu = e.entidades['eu']!;
  const naMao = tipoDe(s) === 'jogada' ? Math.max(0, eu.n['dinheiro'] ?? 0) + investidoDe(eu) : Infinity;
  const opcoes = (s.escolhas ?? []).map((esc, i) => {
    const opcao: OpcaoPendente = { texto: capitalizar(renderizar(esc.texto, ctx)), disponivel: atende(esc.condicoes, e, ator) };
    if (!opcao.disponivel) {
      const motivo = esc.bloqueio ? renderizar(esc.bloqueio, ctx) : motivoBloqueio(esc.condicoes, e);
      if (motivo) opcao.motivo = motivo;
      if (esc.soSeCabe) opcao.fora = true;
    } else if ((esc.umaVez || esc.espera) && e.historico.some((h) => h.escolha?.indice === i && (h.ref === s.id || h.ref === `jogada:${s.id}`))) {
      opcao.disponivel = false;
      opcao.motivo = esc.espera ? 'você já pediu um tempo' : 'você já testou esta ideia nesta vida';
    } else if (sonhosDa(esc).some((id) => eu.q[qualidadeDoProjeto(id)])) {
      opcao.disponivel = false;
      opcao.motivo = 'você já tem esse plano de pé';
    } else if (sonhosDa(esc).some((id) => jaPerdeu(e, id))) {
      // O sonho que não veio não volta à mesa como novidade (nas vidas lidas, o lugar no mundo falhava aos 76 e era oferecido aos 77).
      opcao.disponivel = false;
      opcao.motivo = 'esse sonho já passou por você';
      opcao.fora = true;
    } else if (sonhosDa(esc).some((id) => jaRealizou(e, id))) {
      opcao.disponivel = false;
      opcao.motivo = 'esse sonho você já realizou';
      opcao.fora = true;
    } else if (esc.teste?.eleicao && (inelegivel(e) ?? daUrna(e, esc.teste.eleicao))) {
      opcao.disponivel = false;
      opcao.motivo = (inelegivel(e) ?? daUrna(e, esc.teste.eleicao))!;
    } else if (custoDaEscolha(esc) > naMao + 0.5) {
      opcao.disponivel = false;
      opcao.motivo = `precisa de ${formatarDinheiro(custoDaEscolha(esc))} na mão`;
    }
    return opcao;
  });
  // O que passa do que se tem e do que o banco empresta não se compra (I-471). A compra de R$ 3 bilhões ia para o cheque
  // especial e sujava, no ano seguinte, o nome de quem tinha as empresas. Criança não paga: quem paga é a família.
  if (tipoDe(s) !== 'jogada' && e.idade >= 18) {
    const aceito = Math.max(FIADO_DO_DIA_A_DIA, creditoNovo(e));
    (s.escolhas ?? []).forEach((esc, i) => {
      const custo = custoDaEscolha(esc);
      if (!opcoes[i]!.disponivel || custo <= aceito || !opcoes.some((o, j) => j !== i && o.disponivel)) return;
      const falta = faltaNaMao(e, Math.max(0, custo - aceito));
      if (!falta) return;
      opcoes[i]!.disponivel = false;
      opcoes[i]!.motivo = faltaNaMao(e, custo)!;
    });
  }
  // Vender por mais do que qualquer um pode pagar não é opção (a não ser que fosse a única).
  (s.escolhas ?? []).forEach((esc, i) => {
    const motivo = opcoes[i]!.disponivel ? vendasDa(esc).map((v) => semQuemPague(e, v)).find((m) => m !== null) : undefined;
    if (motivo && opcoes.some((o, j) => j !== i && o.disponivel)) {
      opcoes[i]!.disponivel = false;
      opcoes[i]!.motivo = motivo;
    }
  });
  return opcoes;
}

/** Um número das opções como estão no conteúdo, na ordem (o texto e o que cada uma faz). */
export function marcaDasOpcoes(s: Storylet): number {
  const t = JSON.stringify(s.escolhas ?? []);
  let h = 0x811c9dc5;
  for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 0x01000193);
  return h >>> 0;
}
/** O cartão aberto num save de antes de uma atualização que mexeu nas opções dele: mostra as de agora, sem cobrar nada. */
export function refazerSeMudou(e: EstadoVida, c: Conteudo): void {
  const p = e.pendente;
  const escrito = p && c.porId.get(p.storylet);
  if (!p || !escrito || p.marca === undefined || p.marca === marcaDasOpcoes(escrito)) return;
  const fator = escalaDe(e, escrito);
  const s = comViagem(e, naEscala(escrito, fator), p.ator);
  if (fator > 1) p.escala = fator;
  else delete p.escala;
  const ctx = contexto(e, { ator: p.ator, valores: s.valores, trechos: s.trechos, apelidos: p.fonte ? { fonte: p.fonte } : undefined });
  p.texto = capitalizar(renderizar(s.texto, ctx));
  p.opcoes = opcoesDoCartao(e, s, p.ator, ctx);
  if (!p.opcoes.some((o) => o.disponivel)) e.pendente = null;
  else p.marca = marcaDasOpcoes(escrito);
}

/** Storylet com escolha: vira a pendência que o jogador responde. */
const POR_EXTENSO = ['', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez'];
/** Quanto tempo passou desde o que marcou a cena ({faz}: "um ano", "três anos"): a fila atrasa, e o texto não mente. */
function tempoDesde(e: EstadoVida, origem: number | undefined): string {
  const marcada = entradaDe(e, origem);
  const anos = Math.max(1, e.ano - (marcada?.ano ?? e.ano - 1));
  return anos === 1 ? 'um ano' : `${POR_EXTENSO[anos] ?? anos} anos`;
}

/** O texto da cena, com a visita antes quando ela precisa da pessoa ali e a pessoa mora em outra cidade. */
function textoDaCena(e: EstadoVida, c: Conteudo | undefined, s: Storylet, ator: string | undefined, fonte?: string): string {
  const en = ator ? e.entidades[ator] : undefined;
  // Na cena de duas pessoas, a outra também pode morar longe: o irmão da Guiana não almoça aqui sem ter vindo (I-512).
  const deLa = fonte && CENAS_DE_DOIS.has(s.id) ? e.entidades[fonte] : undefined;
  if (c && s.perto && deLa?.q['mora_longe'] && deLa.t['cidade']) {
    const v = c.mundo.visitasDeDois;
    const lista = !en?.q['mora_longe'] || !en.t['cidade'] ? v.soAOutra : en.t['cidade'] === deLa.t['cidade'] ? v.juntos : v.cadaUm;
    return `${sortear(e.rng, lista).replaceAll('{cidade_da_fonte}', deLa.t['cidade'])} ${s.texto}`;
  }
  return c && s.perto && en?.q['mora_longe'] && en.t['cidade'] ? `${sortear(e.rng, c.mundo.visitas)} ${s.texto}` : s.texto;
}

export function apresentarStorylet(
  e: EstadoVida,
  escrito: Storylet,
  ator: string | undefined,
  causa: 'diretor' | 'npc',
  causas: number[],
  fonte?: string,
  c?: Conteudo,
): void {
  marcarVisto(e, escrito, ator);
  const fator = escalaDe(e, escrito);
  const s = comViagem(e, naEscala(escrito, fator), ator);
  // A cena que cobra um costume cita as escolhas que o fizeram, e elas são a causa.
  const voltam = s.cobra ? escolhasQueVoltam(e, s.cobra) : null;
  const ctx = contexto(e, { ator, valores: s.valores, trechos: s.trechos, apelidos: fonte ? { fonte } : undefined, textos: { faz: tempoDesde(e, causas[0]), ...(voltam ? { antes: textoDasEscolhas(voltam) } : {}), ...(c ? textosDoTopo(e, c, s, ator) : {}) } });
  const opcoes = opcoesDoCartao(e, s, ator, ctx);
  if (opcoes.length > 0 && !opcoes.some((o) => o.disponivel)) opcoes[0]!.disponivel = true;
  e.pendente = {
    storylet: s.id,
    instancia: instanciaDe(s, ator),
    causa,
    texto: comQuemE(e, ator, inedito(e, () => capitalizar(renderizar(textoDaCena(e, c, s, ator, fonte), ctx)))),
    causas: [...new Set([...(voltam ?? []).map((h) => h.id), ...causas])],
    opcoes,
    marca: marcaDasOpcoes(escrito),
    ...(fator > 1 ? { escala: fator } : {}),
    ...(ator ? { ator } : {}),
    ...(fonte ? { fonte } : {}),
  };
}

/** O que a entrada da escolha leva além do desfecho: de onde veio e o texto que o jogador viu. */
export interface BaseDaEscolha {
  tipo: TipoEntrada;
  ref: string;
  instancia: string;
  texto: string;
  /** O texto da opção como apareceu. */
  opcao: string;
  ator?: string | undefined;
  causas?: number[];
  /** Quem contou o segredo, na revelação ({fonte} no desfecho). */
  fonte?: string | undefined;
  /** Respondida sem dar tempo de ler (krisis.ts). */
  pressa?: boolean;
}

/** A mesma resposta à mesma cena, com o desfecho já lido: a linha diz que foi de novo ("Cortou as mordomias, como aos 61."). */
function contadoDeNovo(e: EstadoVida, texto: string, r: Resultado, fez: string, base: BaseDaEscolha): string {
  if (r.repete !== undefined || !tudoLido(e, texto)) return texto;
  const anos = e.historico.filter((h) => h.instancia === base.instancia && h.resultado !== undefined && semNomes(h.resultado).startsWith(semNomes(texto).slice(0, 40))).map((h) => h.idade);
  return anos.length > 0 ? linhaDeVolta(e, fez, [...anos, e.idade]) : texto;
}

/** Os trechos que escolhem pela profissão de quem joga. */
const trechosDoOficio = (trechos: Storylet['trechos']): Storylet['trechos'] => trechos && Object.fromEntries(Object.entries(trechos).filter(([, lista]) => lista.some((t) => t.se?.carreira)));

/** Aplica a escolha (efeitos certos, teste e desfecho) e lança a entrada no livro, com a causa do jogador. */
export function aplicarEscolha(e: EstadoVida, c: Conteudo, s: Storylet, indice: number, base: BaseDaEscolha): Entrada {
  const esc = s.escolhas![indice]!;
  const ator = base.ator;
  const entrada = novaEntrada(e, {
    tipo: base.tipo,
    causa: 'escolha',
    ref: base.ref,
    instancia: base.instancia,
    texto: base.texto,
    ...(ator ? { ator } : {}),
    ...(base.causas?.length ? { causas: base.causas, porque: causaQuePesou(s.condicoes, e, ator, base.causas) ?? 0 } : {}),
    ...(base.pressa ? { pressa: true } : {}),
  });
  const reg: Mudanca[] = [];
  // O caçula da pergunta é o de antes da resposta: o bebê que nasce nela não olha o próprio berço (I-518).
  const cacula = caculaDe(e);
  const eu = (): Entidade => e.entidades['eu']!;
  const ef: ContextoEfeito = { origem: entrada.id, ator, fonte: base.fonte, reg, valores: { ...s.valores } };
  // A pessoa decide pelo que viveu até aqui: antes dos efeitos certos da escolha (o pedido em si não pesa na resposta).
  const d = esc.teste?.decide && ator ? decisaoDoTeste(e, c, esc.teste, ator, esc.sucesso, base.instancia) : null;
  const trechos = fixarTrechos(e, s.trechos, ator);
  if (trechos) ef.trechos = trechos;
  aplicarEfeitos(e, c, esc.efeitos, ef);
  let porque: { texto: string; entrada?: number } | undefined;
  let resultado: Resultado;
  let urna: string | null = null;
  if (esc.teste) {
    if ((e.entidades['eu']?.n['sem_arriscar'] ?? 0) > 0) definirNumero(e, reg, 'eu', 'sem_arriscar', 0);
    const sim = aleatorio(e.rng) < (d ? d.chance : chanceDeSucesso(esc.teste, e, ator, c));
    resultado = (sim ? esc.sucesso : esc.fracasso)!;
    // Ter sido eleito explica o convite, nunca a derrota: "perdeu, porque você foi eleito vereador" era causa falsa.
    if (esc.teste.eleicao && !sim && entrada.porque && entrada.porque === entradaQueDefiniu(e, 'eu', 'cargo')) entrada.porque = 0;
    if (esc.teste.eleicao) urna = apurar(e, c, reg, esc.teste.eleicao, sim, entrada.id);
    if (d && esc.teste.decide && ator) {
      porque = porqueDaResposta(e, c, ator, esc.teste.decide, d, sim);
      entrada.resposta = sim ? 'sim' : 'nao';
    }
  } else resultado = esc.resultado!;
  const oficio = eu().t['carreira'] ? (eu().t['ocupacao'] ?? '') : '';
  aplicarEfeitos(e, c, resultado.efeitos, ef);
  if (porque?.entrada !== undefined) entrada.causas = [...new Set([porque.entrada, ...(entrada.causas ?? [])])];
  const apelidos = { [CACULA]: cacula, ...(base.fonte ? { fonte: base.fonte } : {}), ...ef.criados };
  // O desfecho que dá um emprego fala do que veio: o trecho escolhido pela profissão olha a nova, e os outros ficam como estavam na pergunta.
  const contados = resultado.efeitos?.emprego ? { ...trechos, ...fixarTrechos(e, trechosDoOficio(s.trechos), ator) } : trechos;
  const ctx = contexto(e, { ator, valores: ef.valores, trechos: contados, apelidos, textos: { ...ef.textos, ...(porque ? { porque: porque.texto } : {}) } });
  entrada.resumo = renderizar(s.resumo, ctx);
  entrada.escolha = { indice, texto: base.opcao, resumo: urna ?? renderizar(resultado.resumo ?? esc.resumo, ctx), ...(esc.costume ? { costume: esc.costume } : {}) };
  if (s.cobra) entrada.cobra = s.cobra;
  guardarLacuna(e, s);
  // Pedir um tempo: a pergunta fica aberta até o prazo, e o silêncio também é uma resposta (prazos.ts).
  if (esc.espera) e.agenda.push({ evento: esc.espera.silencio, ano: e.ano + esc.espera.anos, origem: entrada.id, ...(ator ? { ator } : {}), responde: s.id });
  entrada.resultado = comODestino(e, reg, saindoDoEmprego(oficio, eu(), contadoDeNovo(e, textoDoDesfecho(e, resultado, ctx, base.instancia), resultado, capitalizar(entrada.escolha.resumo), base)));
  // O ex que voltou é o amor agora: a entrada fala dele pelo papel novo.
  if (ef.criados?.['ator']) entrada.ator = ef.criados['ator'];
  reorganizarGrupo(e, reg);
  contato(e, reg, ...(esc.semContato ? [] : [ator, CENAS_DE_DOIS.has(s.id) ? base.fonte : undefined]));
  lancar(e, entrada, reg);
  morrerSePreciso(e, c, resultado.efeitos?.morte ?? esc.efeitos?.morte, entrada.id);
  return entrada;
}

/** Quem já lê no desfecho que o emprego acabou não precisa ouvir de novo. */
const FALA_DO_EMPREGO = /emprego|demi[ts]|crachá|contas|carteira|larg|aposent|rescis|carta|chefe|cargo|firma/i;
/** A cena que encerra a carreira diz que encerrou: quem assumiu a fazenda deixava de ser especialista sem uma linha sobre isso. */
function saindoDoEmprego(antes: string, eu: Entidade, texto: string): string {
  return antes === '' || (eu.t['carreira'] ?? '') !== '' || eu.t['cargo'] || eu.q['aposentado'] || FALA_DO_EMPREGO.test(texto) ? texto : `${texto} Para isso, você pediu as contas: já não é ${antes}.`;
}

/** O jogador responde à pendência: efeitos da escolha, teste, desfecho e entrada no livro. */
export function escolher(e: EstadoVida, deHoje: Conteudo, indice: number, pressa = false): void {
  const c = doTempo(deHoje, e.ano);
  const p = e.pendente;
  if (!p) throw new Error('Nenhuma escolha pendente.');
  const escrito = c.porId.get(p.storylet);
  const s = escrito && comViagem(e, naEscala(escrito, p.escala), p.ator);
  if (!s?.escolhas) {
    // O conteúdo mudou desde o save: deixa a vida seguir.
    e.pendente = null;
    return;
  }
  const esc = s.escolhas[indice];
  const opcao = p.opcoes[indice];
  if (!esc || !opcao?.disponivel) throw new Error('Essa escolha não está disponível.');
  e.pendente = null;
  const inicio = e.historico.length;
  comRamo(e, `${e.ano}:escolha:${p.instancia}`, () => aplicarEscolha(e, c, s, indice, {
    tipo: p.causa === 'npc' ? 'npc' : 'evento',
    ref: s.id,
    instancia: p.instancia,
    texto: p.texto,
    opcao: opcao.texto,
    ator: p.ator,
    causas: p.causas,
    fonte: p.fonte,
    pressa,
  }));
  if (respostaDaSucessao(s.id)) velorioDoAno(e, c);
  voltaDoAno(e, c, s);
  falarComoNaEpoca(e, c, inicio);
}

const voltasCache = new WeakMap<Conteudo, ReadonlySet<string>>();
/** As cenas que vêm além da história do ano: as que as ações livres agendam (o que quem joga aprontou e volta "anos depois") e as do topo. */
export function voltas(c: Conteudo): ReadonlySet<string> {
  let v = voltasCache.get(c);
  if (!v) {
    const ids = c.jogadas.filter((s) => s.livre).flatMap((s) => (s.escolhas ?? []).flatMap((x) => [x.efeitos, x.resultado?.efeitos, x.sucesso?.efeitos, x.fracasso?.efeitos].flatMap((ef) => (ef?.agendar ?? []).map((g) => g.evento))));
    // As cenas do topo também vêm atrás da história do ano: o topo dá mais trabalho, não troca uma história por outra.
    voltasCache.set(c, (v = new Set([...ids.filter((id) => c.porId.get(id)?.apenasAgendado), ...c.storylets.filter((x) => x.topo !== undefined).map((x) => x.id)])));
  }
  return v;
}

/**
 * O que quem joga aprontou volta além da história do ano, nunca no lugar dela: respondida a do ano, a volta que já venceu
 * vem logo atrás, uma por ano. Quem age a mais ouve a mais, e nenhuma outra história perde a vez por isso.
 */
function voltaDoAno(e: EstadoVida, c: Conteudo, respondida: Storylet | null): void {
  if (!e.vivo || e.pendente || (respondida && voltas(c).has(respondida.id))) return;
  for (let i = e.historico.length - 1; i >= 0 && e.historico[i]!.ano === e.ano; i--) {
    const ref = e.historico[i]!.ref;
    if (ref !== undefined && voltas(c).has(ref)) return;
  }
  // Sem pergunta respondida (o ano em que a história não perguntou nada), só o topo vem: os rivais não esperam a pergunta.
  const cabe = (id: string): boolean => voltas(c).has(id) && (respondida !== null || c.porId.get(id)?.topo !== undefined);
  const item = e.agenda.filter((a) => a.ano <= e.ano && cabe(a.evento)).sort((x, y) => x.ano - y.ano)[0];
  const s = item && c.porId.get(item.evento);
  if (!item || !s) return;
  if (!elegivel(s, e, item.ator)) {
    // A cena do topo que deixou de caber (a pessoa morreu, a disputa fechou) sai da agenda: o topo marca outra no ano que vem.
    if (s.topo !== undefined) e.agenda.splice(e.agenda.indexOf(item), 1);
    return;
  }
  e.agenda.splice(e.agenda.indexOf(item), 1);
  const causas = [...(item.origem === null ? [] : [item.origem]), ...causasDe(s.condicoes, e, item.ator)];
  comRamo(e, `${e.ano}:volta`, () => {
    if (s.escolhas) apresentarStorylet(e, s, item.ator, 'diretor', causas, item.fonte, c);
    else aplicarStorylet(e, c, s, item.ator, 'diretor', { causas });
  });
}
/** A cena do topo no ano em que a história do ano não perguntou nada (vida.ts › diretor). */
export function topoDoAno(e: EstadoVida, c: Conteudo): void {
  voltaDoAno(e, c, null);
}

/**
 * A resposta da coroa e do Regime passa na frente de tudo no primeiro ano (regra do dono), e empurrava o velório de quem
 * deixou a coroa para o ano seguinte, dois anos depois da morte. Respondida, o velório vem logo atrás, no mesmo ano (I-518).
 */
function velorioDoAno(e: EstadoVida, c: Conteudo): void {
  if (!e.vivo || e.pendente) return;
  const item = e.agenda.find((a) => ehVelorio(a.evento) && a.desde !== undefined && a.desde <= e.ano);
  const s = item && c.porId.get(item.evento);
  if (!item || !s || !elegivel(s, e, item.ator)) return;
  e.agenda.splice(e.agenda.indexOf(item), 1);
  const causas = [...(item.origem === null ? [] : [item.origem]), ...causasDe(s.condicoes, e, item.ator)];
  comRamo(e, `${e.ano}:velorio`, () => {
    if (s.escolhas) apresentarStorylet(e, s, item.ator, 'diretor', causas, item.fonte, c);
    else aplicarStorylet(e, c, s, item.ator, 'diretor', { causas });
  });
}

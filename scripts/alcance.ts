/**
 * O teste direto da meta "Zero storylets mortos" (I-516): uma cena rara pode ficar de fora de 10.000 vidas só por azar. A que
 * não apareceu é procurada em vidas jogadas do começo ao fim, com o mesmo motor e as mesmas regras do túnel, por um robô que
 * prefere as respostas que levam a ela. O estado nunca é montado nem forçado, e nenhum sorteio é escolhido: se uma dessas
 * vidas chega à cena, ela pode acontecer, e o túnel só avisa. Se nenhuma chega, a cena é impossível, e o túnel reprova.
 */
import type { Conteudo } from '../src/motor/conteudo.ts';
import type { Condicoes, Efeitos, Storylet } from '../src/motor/esquema.ts';
import { acoesDoVerbo, jaAgiu } from '../src/motor/acoes.ts';
import { motivoParaNaoOperar, operar } from '../src/motor/carteira.ts';
import { CLASSES, VERBOS, type TipoFamilia } from '../src/motor/constantes.ts';
import { continuarComoHerdeiro, herdeiroPossivel } from '../src/motor/herdeiro.ts';
import { lembrarCenas, lembrarVida, novaMemoria } from '../src/motor/memoria.ts';
import type { EscolhaOrigem } from '../src/motor/origem.ts';
import { comVocacao, decidir, decidirAcao, decidirDinheiro, ESTRATEGIAS, type AcaoDoRobo, type Estrategia } from '../src/motor/robos.ts';
import { criarRng, misturar, type Rng } from '../src/motor/rng.ts';
import { escondidoDe, sabeDe } from '../src/motor/segredos.ts';
import type { EstadoVida } from '../src/motor/tipos.ts';
import { agir, avancarAno, escolher, nascer } from '../src/motor/vida.ts';

/** Quantas vidas a procura joga, no máximo, por cena. */
export const VIDAS_DA_PROCURA = 4000;
/** Quantas vidas por cena no primeiro lote; cada lote seguinte tem o dobro. */
export const LOTE_DA_PROCURA = 20;
/** Quantos passos para trás a procura olha: a resposta que marca a cena, a que leva a essa resposta, e assim por diante. */
const PASSOS = 3;
/** A história continua com quem herda: há cena que só um herdeiro vê. */
const GERACOES = 3;

export interface Rumo {
  /** A resposta ("cena#indice") ou a ação ("cena") que leva à cena, e a quantos passos dela está. */
  passos: Map<string, number>;
  /** As qualidades que a cena pede: o robô não faz a ação que as tira. */
  pede: Set<string>;
}

const nome = (q: string): string => q.slice(q.lastIndexOf('.') + 1);
const contagens = new WeakMap<Conteudo, ReadonlySet<string>>();
/** As qualidades que contam ("guardou no cofrinho" três vezes): a cena as pede pelo número, não pela marca. */
function contadas(c: Conteudo): ReadonlySet<string> {
  let achadas = contagens.get(c);
  if (!achadas) contagens.set(c, (achadas = new Set(c.storylets.flatMap((s) => respostas(s).flatMap((r) => r.efeitos.flatMap((ef) => Object.keys(ef.qualidades ?? {})))))));
  return achadas;
}
const pedidas = (c: Conteudo, x: Condicoes | undefined): string[] => [...(x?.marcas ?? []), ...(x?.algumaMarca ?? []), ...Object.keys(x ?? {}).filter((k) => contadas(c).has(k))].map(nome);

/** Os efeitos de cada resposta de uma cena, com a chave dela. */
function respostas(s: Storylet): { chave: string; efeitos: Efeitos[] }[] {
  const so = (l: (Efeitos | undefined)[]): Efeitos[] => l.filter((x): x is Efeitos => x !== undefined);
  const daCena = so([s.efeitos, s.sucesso?.efeitos, s.fracasso?.efeitos]);
  if (!s.escolhas) return [{ chave: s.id, efeitos: daCena }];
  return s.escolhas.map((x, i) => ({ chave: `${s.id}#${i}`, efeitos: [...daCena, ...so([x.resultado?.efeitos, x.sucesso?.efeitos, x.fracasso?.efeitos])] }));
}

export function rumoDe(c: Conteudo, alvo: string): Rumo {
  const passos = new Map<string, number>([[alvo, 0]]);
  const cena = c.porId.get(alvo);
  const segredo = c.mundo.segredos.find((x) => x.revelacao === alvo);
  const doAlvo = [...pedidas(c, cena?.condicoes), ...(segredo ? [escondidoDe(segredo.id), sabeDe(segredo.id)] : [])];
  let cenas = new Set([alvo]);
  let marcas = new Set(doAlvo);
  const vistas = new Set(cenas);
  for (let d = 1; d <= PASSOS; d++) {
    const proximas = new Set<string>();
    const pedem = new Set<string>();
    for (const s of c.storylets) {
      for (const r of respostas(s)) {
        const marca = r.efeitos.some((ef) => (ef.agendar ?? []).some((a) => cenas.has(a.evento)));
        const da = new Set(r.efeitos.flatMap((ef) => [...(ef.marcas ?? []), ...Object.keys(ef.qualidades ?? {})]).map(nome).filter((q) => marcas.has(q)));
        if ((!marca && da.size === 0) || passos.has(r.chave)) continue;
        // Entre duas respostas à mesma distância, a que dá mais do que a cena pede fica mais perto.
        passos.set(r.chave, d - Math.min(9, da.size + (marca ? 1 : 0)) / 10);
        if (!vistas.has(s.id)) proximas.add(s.id);
        for (const q of pedidas(c, s.condicoes)) pedem.add(q);
      }
    }
    for (const id of proximas) vistas.add(id);
    cenas = proximas;
    marcas = pedem;
  }
  return { passos, pede: new Set(doAlvo) };
}

export interface Procura {
  alvo: string;
  /** As outras cenas que faltam: a mesma vida vale para todas as que ela alcançar. */
  junto?: readonly string[];
  semente: number;
  estrategia: Estrategia;
  /** O ano em que a vida nasce, a classe e a profissão: o que quem joga pode escolher no começo. */
  ano: number;
  classe?: number;
  vocacao?: string;
  /** A linhagem, o tipo de família e o temperamento que a cena pede, também escolhidos no começo. */
  linhagem?: string;
  familia?: TipoFamilia;
  traco?: string;
}

/** A cena marcada não diz a época nem a idade: quem diz é a que a marca (o dia seguinte do 13 de maio só existe para quem viveu o 13 de maio). */
function deOndeVem(c: Conteudo, alvo: string, diz: (s: Storylet) => boolean): Storylet | undefined {
  let cenas = new Set([alvo]);
  for (let d = 0; d < PASSOS; d++) {
    const antes = c.storylets.filter((s) => respostas(s).some((r) => r.efeitos.some((ef) => (ef.agendar ?? []).some((a) => cenas.has(a.evento)))));
    const achada = antes.find(diz);
    if (achada || antes.length === 0) return achada;
    cenas = new Set(antes.map((s) => s.id));
  }
  return undefined;
}

/** As vidas em que a cena é procurada: as quatro estratégias, todas as classes, e o ano, o ofício, a linhagem, a família e o jeito que ela pede. */
export function procurasDe(c: Conteudo, alvo: string, semente: number, de: number, ate: number): Procura[] {
  const s = c.porId.get(alvo);
  const oficio = s?.condicoes?.carreira;
  const oficios = oficio === undefined ? [] : Array.isArray(oficio) ? oficio : [oficio];
  const linhagem = c.mundo.linhagens.find((l) => l.marcas.some((m) => s?.condicoes?.marcas?.includes(m)))?.id;
  const familia = s?.condicoes?.familia;
  const traco = s?.condicoes?.traco;
  const daEpoca = s?.epoca ? s : deOndeVem(c, alvo, (x) => x.epoca !== undefined);
  const saida: Procura[] = [];
  for (let i = de; i < ate; i++) {
    const p: Procura = { alvo, semente: semente + i * 7919, estrategia: ESTRATEGIAS[i % ESTRATEGIAS.length]!, ano: 2026 };
    // Metade nasce como o sorteio quer; a outra metade passa por todas as classes.
    if (i % 8 >= 4) p.classe = Math.floor(i / 8) % CLASSES.length;
    const ep = daEpoca?.epoca;
    if (ep && ep[1] - (daEpoca.idade?.[0] ?? 0) < 2026) p.ano = Math.max(1822, ep[0] - (daEpoca.idade?.[0] ?? 0) + (i % Math.max(1, ep[1] - ep[0])));
    if (oficios.length > 0) p.vocacao = String(oficios[i % oficios.length]);
    if (linhagem !== undefined) p.linhagem = linhagem;
    if (typeof familia === 'string') p.familia = familia as TipoFamilia;
    if (typeof traco === 'string') p.traco = traco;
    saida.push(p);
  }
  return saida;
}

/** Onde a cena apareceu: o bastante para refazer a vida. */
export interface Achado extends Omit<Procura, 'junto'> {
  /** A cena que a vida perseguia quando chegou a esta, se era outra: sem ela, a vida não se refaz igual. */
  atras?: string;
  geracao: number;
  idade: number;
  anoDaCena: number;
}

/**
 * As vidas que já chegaram a uma cena rara, guardadas em `scripts/chegou.json`: a procura refaz essas antes de sortear outras.
 * Não é dispensa: a vida é jogada de novo, do nascimento, com o jogo de agora. Se ela não chega mais, a cena volta para a procura.
 */
export type Chegou = Record<string, Procura>;

/** A vida a guardar: a que foi jogada, com a cena que ela perseguia. */
export function vidaDe({ alvo, atras, geracao: _geracao, idade: _idade, anoDaCena: _ano, ...vida }: Achado): Procura {
  return { alvo: atras ?? alvo, ...vida };
}

/** A resposta que mais aproxima da cena, entre as que o jogo deixa dar agora; sem nenhuma, a da estratégia. */
function responder(e: EstadoVida, c: Conteudo, p: Procura, rumo: Rumo, robo: Rng): number {
  const pend = e.pendente!;
  let melhor = -1;
  let passo = Infinity;
  pend.opcoes.forEach((o, i) => {
    const d = o.disponivel ? (rumo.passos.get(`${pend.storylet}#${i}`) ?? Infinity) : Infinity;
    if (d < passo) [melhor, passo] = [i, d];
  });
  return melhor >= 0 ? melhor : decidir(p.estrategia, e, c, robo);
}

/** A ação do ano: a que aproxima da cena, se houver uma na mesa; senão a da estratégia, menos a que desfaz o caminho. */
function agirNoRumo(e: EstadoVida, c: Conteudo, p: Procura, rumo: Rumo, robo: Rng): AcaoDoRobo | null {
  if (jaAgiu(e)) return null;
  const naMesa = VERBOS.flatMap((v) => acoesDoVerbo(e, c, v)).filter((a) => rumo.passos.has(a.s.id));
  naMesa.sort((a, b) => rumo.passos.get(a.s.id)! - rumo.passos.get(b.s.id)!);
  if (naMesa[0]) return { verbo: naMesa[0].verbo, escolha: { id: naMesa[0].s.id, ator: naMesa[0].ator } };
  const a = decidirAcao(p.estrategia, e, c, robo);
  const s = a?.escolha ? c.porId.get(a.escolha.id) : undefined;
  const desfaz = s && [s.efeitos, s.sucesso?.efeitos, s.fracasso?.efeitos].some((ef) => (ef?.removerMarcas ?? []).some((q) => rumo.pede.has(nome(q))));
  return desfaz ? null : a;
}

/** Joga a vida inteira (e as de quem herda) e diz se a cena apareceu nela. Só usa os comandos de quem joga. */
export const procurar = (c: Conteudo, p: Procura): Achado | null => procurarJunto(c, p).find((a) => a.alvo === p.alvo) ?? null;

/**
 * As infâncias seguidas de quem larga a vida e pede outra (o "Nova vida" do menu), quando a cena é só de criança. A que só tem
 * texto espera as desenhadas da idade serem lidas (diretor.ts › textoInedito): numa vida só, ela não vem para ninguém.
 */
const INFANCIAS = 24;

/** A mesma vida, e todas as cenas que faltavam e que ela alcançou, a perseguida e as outras. Como no jogo, uma vida lembra as de antes. */
export function procurarJunto(c: Conteudo, { junto = [], ...p }: Procura): Achado[] {
  const faltam = new Set([p.alvo, ...junto]);
  const saida: Achado[] = [];
  const rumo = rumoDe(c, p.alvo);
  const robo = criarRng(misturar(p.semente, 77));
  const daInfancia = (s: Storylet): boolean => (s.idade?.[1] ?? 99) <= 19;
  const alvo = c.porId.get(p.alvo);
  // A cena de criança que a procura espera: a própria, ou a que a marca para depois.
  const deCrianca = alvo && (daInfancia(alvo) ? alvo : deOndeVem(c, p.alvo, daInfancia));
  const origem: EscolhaOrigem = { ...(p.classe === undefined ? {} : { classe: p.classe }), ...(p.linhagem === undefined ? {} : { linhagem: p.linhagem }), ...(p.familia === undefined ? {} : { familia: p.familia }), ...(p.traco === undefined ? {} : { traco: p.traco }) };
  const nova = (n: number): EstadoVida => nascer(c, { semente: n === 1 ? p.semente : misturar(p.semente, n), ano: p.ano, ...(Object.keys(origem).length > 0 ? { origem } : {}) });
  let memoria = novaMemoria();
  return comVocacao(c, p.vocacao, () => {
    let e = nova(1);
    const viver = (fim: number): void => {
      while (e.vivo && e.idade < fim) {
        if (e.pendente) {
          escolher(e, c, responder(e, c, p, rumo, robo));
          continue;
        }
        for (const op of decidirDinheiro(p.estrategia, e, c, robo)) if (motivoParaNaoOperar(e, c, op) === null) operar(e, c, op);
        const a = agirNoRumo(e, c, p, rumo, robo);
        if (a && e.vivo && !e.pendente) agir(e, c, a.verbo, a.escolha);
        if (e.vivo && !e.pendente) avancarAno(e, c, memoria);
      }
    };
    const colher = (geracao: number): boolean => {
      for (const h of e.historico) {
        const alvo = h.ref?.startsWith('jogada:') ? h.ref.slice(7) : h.ref;
        if (alvo === undefined || !faltam.delete(alvo)) continue;
        saida.push({ ...p, alvo, ...(alvo === p.alvo ? {} : { atras: p.alvo }), geracao, idade: h.idade, anoDaCena: h.ano });
      }
      return !faltam.has(p.alvo);
    };
    for (let n = 1; deCrianca && n <= INFANCIAS; n++) {
      if (n > 1) e = nova(n);
      viver(deCrianca.idade![1] + 1);
      if (colher(n)) return saida;
      if (e.vivo && e.vistos[deCrianca.id]) break;
      memoria = e.vivo ? lembrarCenas(memoria, e, c) : lembrarVida(memoria, e, c);
    }
    if (alvo && alvo === deCrianca) return saida;
    for (let geracao = 1; geracao <= GERACOES; geracao++) {
      viver(Infinity);
      if (colher(geracao) || geracao === GERACOES || !herdeiroPossivel(e, c)) break;
      memoria = lembrarVida(memoria, e, c);
      e = continuarComoHerdeiro(e, c);
    }
    return saida;
  });
}

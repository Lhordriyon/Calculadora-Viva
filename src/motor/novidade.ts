/**
 * A régua do que é novo (piloto Visto de baixo). Só lê: nada aqui escreve no estado nem tira do sorteio.
 *
 * - Tempo de uma cena = palavras ÷ 200 por minuto + 8 s por escolha.
 * - Ficha da situação, cinco itens: quem está e o que já houve; o que está em jogo; por que agora; quais saídas; de
 *   onde eu jogo.
 * - Situação nova: 3 dos 5 itens diferentes de toda ficha que este jogador já viu, e menos de 60% das palavras iguais
 *   a uma cena já vista (sem contar nome, lugar e número).
 * - Hora boa: 60 minutos somados de situação nova. Repetição, relatório e menu valem zero.
 */
import { entradaDe } from './campos.ts';
import type { Conteudo } from './conteudo.ts';
import type { Storylet } from './esquema.ts';
import type { Entrada, EstadoVida, MemoriaJogador } from './tipos.ts';

export const PALAVRAS_POR_MINUTO = 200;
export const SEGUNDOS_POR_ESCOLHA = 8;
/** Daqui para cima, duas cenas contam como a mesma (as palavras iguais sobre as da cena maior). */
export const PARECIDA = 0.6;
/** Com menos palavras que isto, só o texto idêntico é parecido: frase curta divide palavra comum com qualquer uma. */
const MINIMO_PARA_PARECER = 12;
/** Quantos dos cinco itens podem coincidir com uma ficha já vista sem a situação deixar de ser nova. */
const ITENS_IGUAIS_NO_MAXIMO = 2;
/** Cada ficha são cinco itens de duas letras; passado o teto, as novas não entram (as antigas nunca saem). */
const LETRAS_POR_FICHA = 10;
export const TETO_DE_FICHAS = 12000;

const PALAVRA = /\p{L}+/gu;

/** As palavras de um texto, sem o que muda de uma vida para outra: o que vai entre chaves, o número e o nome próprio. */
export function palavrasDe(texto: string): string[] {
  const limpo = texto.replace(/\{[^{}]*\}/g, ' ');
  const saida: string[] = [];
  let comecoDeFrase = true;
  for (const m of limpo.matchAll(/\p{L}+|[.!?:"“”\n]/gu)) {
    const p = m[0];
    if (!/\p{L}/u.test(p)) {
      comecoDeFrase = true;
      continue;
    }
    const minuscula = p.toLowerCase();
    // A maiúscula no meio da frase é nome de gente ou de lugar.
    if (comecoDeFrase || p === minuscula) saida.push(minuscula);
    comecoDeFrase = false;
  }
  return saida;
}

export function contarPalavras(texto: string): number {
  return texto.match(PALAVRA)?.length ?? 0;
}

/** O tempo de ler um bloco, em segundos. */
export function segundosDe(palavras: number, escolhas: number): number {
  return (palavras / PALAVRAS_POR_MINUTO) * 60 + escolhas * SEGUNDOS_POR_ESCOLHA;
}

/** As palavras de uma cena: cada uma pelo número dela no vocabulário, com quantas vezes aparece. */
interface Saco {
  total: number;
  palavras: Int32Array;
  vezes: Uint16Array;
}

/** Todo texto que a cena pode mostrar: a abertura, os trechos, as saídas e os desfechos. */
function textosDe(x: unknown, saida: string[]): void {
  if (Array.isArray(x)) for (const y of x) textosDe(y, saida);
  else if (typeof x === 'object' && x !== null)
    for (const [k, v] of Object.entries(x)) {
      if (k === 'texto' && typeof v === 'string') saida.push(v);
      else if (k !== 'condicoes' && k !== 'se') textosDe(v, saida);
    }
}

interface Sacos {
  porId: Map<string, Saco>;
  /** Uma casa por palavra do vocabulário: a conta da cena que está sendo comparada, zerada depois. */
  mesa: Uint16Array;
}

const sacos = new WeakMap<Conteudo, Sacos>();
const gemeas = new WeakMap<Conteudo, Map<string, string[]>>();

function sacosDe(c: Conteudo): Sacos {
  let todos = sacos.get(c);
  if (!todos) {
    const vocabulario = new Map<string, number>();
    const porId = new Map<string, Saco>();
    for (const s of c.storylets) {
      const textos: string[] = [];
      textosDe(s, textos);
      const conta = new Map<number, number>();
      let total = 0;
      for (const p of palavrasDe(textos.join('\n'))) {
        let n = vocabulario.get(p);
        if (n === undefined) vocabulario.set(p, (n = vocabulario.size));
        conta.set(n, (conta.get(n) ?? 0) + 1);
        total++;
      }
      porId.set(s.id, { total, palavras: Int32Array.from(conta.keys()), vezes: Uint16Array.from(conta.values()) });
    }
    todos = { porId, mesa: new Uint16Array(vocabulario.size) };
    sacos.set(c, todos);
  }
  return todos;
}

/** As cenas com 60% das palavras iguais às desta: quem viu uma, viu as outras. */
export function parecidasCom(c: Conteudo, id: string): string[] {
  let feitas = gemeas.get(c);
  if (!feitas) gemeas.set(c, (feitas = new Map()));
  const pronta = feitas.get(id);
  if (pronta) return pronta;
  const { porId, mesa } = sacosDe(c);
  const a = porId.get(id);
  const saida: string[] = [];
  if (a && a.total >= MINIMO_PARA_PARECER) {
    for (let i = 0; i < a.palavras.length; i++) mesa[a.palavras[i]!] = a.vezes[i]!;
    for (const [outro, b] of porId) {
      if (outro === id) continue;
      const preciso = PARECIDA * Math.max(a.total, b.total);
      if (Math.min(a.total, b.total) < preciso) continue;
      let iguais = 0;
      for (let i = 0; i < b.palavras.length; i++) {
        const n = mesa[b.palavras[i]!]!;
        if (n) iguais += Math.min(n, b.vezes[i]!);
      }
      if (iguais >= preciso) saida.push(outro);
    }
    for (let i = 0; i < a.palavras.length; i++) mesa[a.palavras[i]!] = 0;
  }
  feitas.set(id, saida);
  return saida;
}

const tem = (o: object | undefined, k: string): boolean => o !== undefined && Object.prototype.hasOwnProperty.call(o, k);

/** A cena que este jogador nunca viu, nem uma gêmea dela: nem em outra vida (a memória), nem nesta. */
export function nuncaVista(memoria: MemoriaJogador | undefined, nesta: ReadonlySet<string>, c: Conteudo, id: string): boolean {
  const vista = (x: string): boolean => tem(memoria?.lidas, x) || nesta.has(x);
  return !vista(id) && !parecidasCom(c, id).some(vista);
}

const LETRAS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
/** Duas letras para um item da ficha (4.096 valores): o bastante para dizer se é o mesmo de antes. */
function marca(texto: string): string {
  let h = 2166136261;
  for (let i = 0; i < texto.length; i++) h = Math.imul(h ^ texto.charCodeAt(i), 16777619);
  h ^= h >>> 13;
  return LETRAS[h & 63]! + LETRAS[(h >>> 6) & 63]!;
}

const papelDe = (ator: string | undefined): string => (ator ?? 'só').replace(/\d+$/, '');

function faseDe(idade: number): string {
  return idade < 12 ? 'criança' : idade < 18 ? 'adolescente' : idade < 30 ? 'jovem' : idade < 45 ? 'adulto' : idade < 60 ? 'meia-idade' : 'velhice';
}

/** O que as saídas da cena podem mexer: os campos, as marcas e os agendamentos de todos os desfechos. */
function emJogo(s: Storylet): string {
  const alvos = new Set<string>();
  const andar = (x: unknown, dentro: boolean): void => {
    if (Array.isArray(x)) for (const y of x) andar(y, dentro);
    else if (typeof x === 'object' && x !== null)
      for (const [k, v] of Object.entries(x)) {
        if (k === 'efeitos') andar(v, true);
        else if (dentro) {
          if ((k === 'marcas' || k === 'removerMarcas') && Array.isArray(v)) for (const m of v) alvos.add(`${k}:${String(m)}`);
          else if (k === 'agendar') alvos.add(`agendar:${JSON.stringify(v).replace(/\d+/g, '')}`);
          else alvos.add(k);
        } else andar(v, false);
      }
  };
  andar(s.escolhas ?? [], false);
  return [...alvos].sort().join(',');
}

/**
 * A ficha da situação de uma entrada do livro, em cinco itens de duas letras. Sai do que o jogo já sabe: a pessoa da
 * cena e a decisão de antes que a trouxe; o que as saídas mexem; as condições que a deixaram acontecer agora; o texto
 * das saídas; a fase da vida e a classe de quem joga.
 */
export function fichaDe(e: EstadoVida, c: Conteudo, h: Pick<Entrada, 'ref' | 'ator' | 'causas' | 'idade' | 'instancia'>): string {
  const id = h.ref ?? h.instancia?.split('#')[0] ?? '';
  const s = c.porId.get(id);
  const antes = (h.causas ?? []).map((n) => entradaDe(e, n)?.ref ?? '').filter(Boolean)[0] ?? '';
  const eu = e.entidades['eu'];
  const quem = `${papelDe(h.ator)}|${antes}`;
  const jogo = s ? emJogo(s) : id;
  const agora = s ? `${s.situacao ?? ''}|${s.apenasAgendado ? 'agendada' : ''}|${JSON.stringify(s.condicoes ?? {})}` : id;
  const saidas = s ? (s.escolhas ?? []).map((x) => x.texto).join('|') || id : id;
  const onde = `${faseDe(h.idade)}|${eu?.n['classe'] ?? eu?.n['classe_origem'] ?? 0}`;
  return marca(quem) + marca(jogo) + marca(agora) + marca(saidas) + marca(onde);
}

/** A ficha é nova quando nenhuma das já vistas coincide com ela em 3 ou mais dos 5 itens. */
export function fichaNova(fichas: string, ficha: string): boolean {
  for (let i = 0; i + LETRAS_POR_FICHA <= fichas.length; i += LETRAS_POR_FICHA) {
    let iguais = 0;
    for (let k = 0; k < LETRAS_POR_FICHA; k += 2) if (fichas.charCodeAt(i + k) === ficha.charCodeAt(k) && fichas.charCodeAt(i + k + 1) === ficha.charCodeAt(k + 1)) iguais++;
    if (iguais > ITENS_IGUAIS_NO_MAXIMO) return false;
  }
  return true;
}

function temFicha(fichas: string, ficha: string): boolean {
  for (let i = 0; i + LETRAS_POR_FICHA <= fichas.length; i += LETRAS_POR_FICHA) if (fichas.startsWith(ficha, i)) return true;
  return false;
}

/** A régua de um aparelho: o que já foi lido e quanto disso era situação nova. Vai no save, fora da vida. */
export interface Regua {
  /** Segundos de situação nova somados, desde sempre. */
  boas: number;
  /** Segundos de cena e de ação lidos, novos ou não. */
  lidos: number;
  /** As fichas já vistas, uma atrás da outra (10 letras cada). */
  fichas: string;
  /** A vida que a régua está lendo (a semente e o nascimento) e a próxima entrada do livro dela. */
  vida: string;
  ate: number;
  /** As cenas já lidas nesta vida; as das outras estão na memória do jogador. */
  nesta: string[];
}

export function novaRegua(): Regua {
  return { boas: 0, lidos: 0, fichas: '', vida: '', ate: 0, nesta: [] };
}

const chaveDaVida = (e: EstadoVida): string => `${e.semente}:${e.anoNascimento}`;

/**
 * A régua de quem já jogava antes de ela existir: começa do ponto em que a vida está. O que foi lido até ali não foi
 * medido, e não entra agora como se fosse desta sessão; as cenas desta vida contam como vistas.
 */
export function reguaDeQuemJaJogava(e: EstadoVida): Regua {
  return { ...novaRegua(), vida: chaveDaVida(e), ate: e.historico.length, nesta: [...new Set(Object.keys(e.vistos).map((i) => i.split('#')[0]!))] };
}

/** Uma entrada é leitura de cena quando veio de um storylet e quem joga a viu (a regra e o relatório do ano não contam). */
const ehCena = (h: Entrada): boolean => h.instancia !== undefined && h.tipo !== 'regra' && h.calada !== true;

export interface Leitura {
  id: string;
  segundos: number;
  nova: boolean;
}

/** Lê uma entrada do livro pela régua: quanto tempo tomou e se era situação nova para quem já viu `fichas` e `nesta`. */
export function lerEntrada(e: EstadoVida, c: Conteudo, memoria: MemoriaJogador | undefined, fichas: string, nesta: ReadonlySet<string>, h: Entrada): Leitura & { ficha: string } {
  const id = h.ref ?? h.instancia!.split('#')[0]!;
  const palavras = contarPalavras(h.texto) + contarPalavras(h.escolha?.texto ?? '') + contarPalavras(h.resultado ?? '');
  const segundos = segundosDe(palavras, h.escolha || h.tipo === 'acao' ? 1 : 0);
  const ficha = fichaDe(e, c, h);
  return { id, segundos, ficha, nova: nuncaVista(memoria, nesta, c, id) && fichaNova(fichas, ficha) };
}

/**
 * A régua depois do que a vida escreveu no livro desde a última vez. Vida nova começa a contagem do livro do zero; as
 * cenas da vida anterior já têm de estar na memória (memoria.ts › lembrarVida e lembrarCenas).
 */
export function avancarRegua(regua: Regua, e: EstadoVida, c: Conteudo, memoria: MemoriaJogador | undefined): Regua {
  const chave = chaveDaVida(e);
  const mesma = regua.vida === chave;
  const desde = mesma ? regua.ate : 0;
  const ate = e.historico.length;
  if (mesma && desde >= ate) return regua;
  const nesta = new Set(mesma ? regua.nesta : []);
  let { boas, lidos, fichas } = regua;
  for (let i = desde; i < ate; i++) {
    const h = e.historico[i]!;
    if (!ehCena(h)) continue;
    const lida = lerEntrada(e, c, memoria, fichas, nesta, h);
    lidos += lida.segundos;
    if (lida.nova) boas += lida.segundos;
    nesta.add(lida.id);
    if (fichas.length < TETO_DE_FICHAS * LETRAS_POR_FICHA && !temFicha(fichas, lida.ficha)) fichas += lida.ficha;
  }
  return { boas: Math.round(boas * 10) / 10, lidos: Math.round(lidos * 10) / 10, fichas, vida: chave, ate, nesta: [...nesta] };
}

/** "2 h 05" ou "12 min": o tempo da régua para a tela. */
export function horasEmTexto(segundos: number): string {
  const minutos = Math.floor(segundos / 60);
  if (minutos < 60) return `${minutos} min`;
  return `${Math.floor(minutos / 60)} h ${String(minutos % 60).padStart(2, '0')}`;
}

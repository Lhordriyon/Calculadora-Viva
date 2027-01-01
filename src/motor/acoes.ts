/**
 * As fichas do ano: o jogador escolhe um verbo (estudar, trabalhar extra,
 * cuidar da saúde, ver a família, sair, poupar) e, dentro dele, a ação que
 * quiser entre as possíveis agora; o botão do verbo já mostra a que mais
 * combina com o estado (a mais específica; entre iguais, a menos repetida).
 * A mesma ação não se repete no mesmo ano. Quantas fichas por ano: regras.ts ›
 * fichasDoAno.
 */
import { causasDe, clausulas } from './condicoes.ts';
import { doTempo, falarComoNaEpoca } from './tempo.ts';
import type { Conteudo } from './conteudo.ts';
import { VERBOS, type Verbo } from './constantes.ts';
import { comEstadoParado } from './campos.ts';
import { contexto } from './contexto.ts';
import { preferidos } from './diretor.ts';
import type { Storylet } from './esquema.ts';
import { fichasDoAno } from './regras.ts';
import { comRamo, criarRng } from './rng.ts';
import { aplicarStorylet, atoresPossiveis, comQuemCabe, decisaoDoTeste, elegivel, instanciaDe } from './storylets.ts';
import { renderizar } from './texto.ts';
import type { Entrada, EstadoVida, MemoriaJogador } from './tipos.ts';

export interface OpcaoDeAcao {
  s: Storylet;
  ator: string | undefined;
  /** O que aparece no botão ("cursinho do ENEM"). */
  rotulo: string;
  /** Nunca feita, nem nesta vida nem nas anteriores (a partir da segunda vida). */
  novo: boolean;
  /** Quando a pessoa decide (o teste "decide"): como ela está agora para o pedido ("deve dizer sim", "difícil"). */
  dica?: string;
}

/** A frase que cabe em duas linhas no botão do verbo, num celular de 360 com a letra normal. */
const CABE_NO_BOTAO = 22;
/**
 * O verbo com uma ação só diz qual é e faz num toque (I-539). O pedido a alguém continua na lista, que mostra como a pessoa
 * está para ele, e a frase comprida também.
 */
export const ehDireta = (opcoes: readonly OpcaoDeAcao[]): boolean => opcoes.length === 1 && !opcoes[0]!.dica && opcoes[0]!.rotulo.length <= CABE_NO_BOTAO;

export interface AcaoDisponivel extends OpcaoDeAcao {
  verbo: Verbo;
  /** Todas as ações possíveis do verbo agora (a primeira é a do botão). */
  opcoes: OpcaoDeAcao[];
}

/** Nome curto de cada verbo, para o botão. */
export const NOMES_VERBO: Record<Verbo, string> = {
  estudar: 'Estudar',
  trabalhar: 'Trabalhar',
  saude: 'Cuidar-se',
  familia: 'Em família',
  sair: 'Sair',
  poupar: 'Poupar',
};

/** Criança não trabalha nem poupa: ela brinca, ajuda e junta no cofrinho. */
const DE_CRIANCA: Partial<Record<Verbo, string>> = { estudar: 'Aprender', trabalhar: 'Ajudar', poupar: 'Cofrinho' };
export const nomeDoVerbo = (v: Verbo, idade: number): string => (idade < (v === 'estudar' ? 6 : 14) ? DE_CRIANCA[v] : undefined) ?? NOMES_VERBO[v];

function nota(s: Storylet, e: EstadoVida, ator: string | undefined): number {
  const vezes = e.vistos[instanciaDe(s, ator)]?.length ?? 0;
  return (1 + 0.5 * clausulas(s.condicoes)) * (s.peso ?? 1) / (1 + 0.15 * vezes);
}

export interface AcaoPossivel {
  verbo: Verbo;
  s: Storylet;
  ator: string | undefined;
}

/**
 * As ações já feitas neste ano (a mesma ação não se repete no ano, nem com outra pessoa: com a família maior, o
 * programa com a mãe e o programa com o irmão no mesmo ano faziam do ano a mesma coisa duas vezes).
 */
export function feitasNoAno(e: EstadoVida): Set<string> {
  const feitas = new Set<string>();
  for (let i = e.historico.length - 1; i >= 0 && e.historico[i]!.idade === e.idade; i--) {
    const h = e.historico[i]!;
    if (h.tipo === 'acao' && h.ref) feitas.add(h.ref);
  }
  return feitas;
}

/** Todas as ações possíveis do verbo agora, da que mais combina com o estado para a que menos combina. */
export const acoesDoVerbo = (e: EstadoVida, deHoje: Conteudo, verbo: Verbo): AcaoPossivel[] => comEstadoParado(e, () => asAcoes(e, deHoje, verbo));
function asAcoes(e: EstadoVida, deHoje: Conteudo, verbo: Verbo): AcaoPossivel[] {
  const c = doTempo(deHoje, e.ano);
  const feitas = feitasNoAno(e);
  const lista: { s: Storylet; ator: string | undefined; nota: number }[] = [];
  for (const s of c.acoes.get(verbo) ?? []) {
    if (s.idade && (e.idade < s.idade[0] || e.idade > s.idade[1])) continue;
    let melhor: { ator: string | undefined; nota: number } | null = null;
    if (feitas.has(s.id)) continue;
    for (const ator of preferidos(s, e, comQuemCabe(s, e))) {
      const n = nota(s, e, ator);
      if (!melhor || n > melhor.nota + 1e-9) melhor = { ator, nota: n };
    }
    if (melhor) lista.push({ s, ...melhor });
  }
  // Ordem estável: nota, e entre iguais a ordem do conteúdo.
  return lista
    .map((x, i) => ({ ...x, i }))
    .sort((a, b) => b.nota - a.nota || a.i - b.i)
    .map((x) => ({ verbo, s: x.s, ator: x.ator }));
}

/** A ação que o verbo faria agora (ou null, se o verbo não está disponível). */
export function melhorAcao(e: EstadoVida, c: Conteudo, verbo: Verbo): AcaoPossivel | null {
  return acoesDoVerbo(e, c, verbo)[0] ?? null;
}

/** Os verbos já usados neste ano (as ações registradas nesta idade). */
export function verbosDoAno(e: EstadoVida, c: Conteudo): Set<Verbo> {
  const usados = new Set<Verbo>();
  for (let i = e.historico.length - 1; i >= 0 && e.historico[i]!.idade === e.idade; i--) {
    const h = e.historico[i]!;
    const verbo = h.tipo === 'acao' && h.ref ? c.porId.get(h.ref)?.verbo : undefined;
    if (verbo) usados.add(verbo);
  }
  return usados;
}

/** Quantas fichas deste ano já foram gastas. */
export function fichasUsadas(e: EstadoVida): number {
  let n = 0;
  for (let i = e.historico.length - 1; i >= 0 && e.historico[i]!.idade === e.idade; i--) if (e.historico[i]!.tipo === 'acao') n++;
  return n;
}

/** As fichas do ano acabaram. */
export function jaAgiu(e: EstadoVida): boolean {
  return fichasUsadas(e) >= fichasDoAno(e.idade);
}

/** Os verbos disponíveis agora, cada um com a ação que faria (sem os textos da interface). */
export function acoesPossiveis(e: EstadoVida, c: Conteudo): AcaoPossivel[] {
  if (!e.vivo || e.pendente || jaAgiu(e)) return [];
  const saida: AcaoPossivel[] = [];
  for (const verbo of VERBOS) {
    const a = melhorAcao(e, c, verbo);
    if (a) saida.push(a);
  }
  return saida;
}

/** Como a pessoa está para o pedido, em palavras: quem joga vê a disposição, não a conta. */
export function dicaDaChance(chance: number): string {
  if (chance <= 0) return 'não tem como';
  if (chance >= 0.65) return 'deve dizer sim';
  if (chance >= 0.35) return 'pode ser que sim';
  return 'difícil';
}

function opcao(e: EstadoVida, c: Conteudo, a: AcaoPossivel, memoria?: MemoriaJogador): OpcaoDeAcao {
  const o: OpcaoDeAcao = {
    s: a.s,
    ator: a.ator,
    // O rótulo não pode gastar o sorteio da vida: usa um gerador à parte (e o validador proíbe alternâncias nele).
    rotulo: renderizar(a.s.rotulo ?? a.verbo, { ...contexto(e, { ator: a.ator }), rng: criarRng(0) }),
    // Na primeira vida tudo é novo: o selo só aparece depois, para o que nunca foi feito.
    novo: (memoria?.vidas ?? 0) > 0 && !memoria?.acoes[a.s.id] && !e.vistos[instanciaDe(a.s, a.ator)],
  };
  if (a.s.teste?.decide && a.ator) o.dica = dicaDaChance(decisaoDoTeste(e, c, a.s.teste, a.ator, a.s.sucesso, instanciaDe(a.s, a.ator)).chance);
  return o;
}

/** Para a interface: os verbos com a ação do botão, todas as opções de cada um e a marca de novidade. */
export function acoesDisponiveis(e: EstadoVida, c: Conteudo, memoria?: MemoriaJogador): AcaoDisponivel[] {
  if (!e.vivo || e.pendente || jaAgiu(e)) return [];
  const saida: AcaoDisponivel[] = [];
  for (const verbo of VERBOS) {
    const todas = acoesDoVerbo(e, c, verbo);
    if (todas.length === 0) continue;
    const opcoes = todas.map((a) => opcao(e, c, a, memoria));
    saida.push({ verbo, ...opcoes[0]!, opcoes });
  }
  return saida;
}

/**
 * A ação escolhida (o storylet e o ator, que pode não ser o que o verbo escolheria): o storylet existe e é do verbo, a
 * idade dá, o ator é possível (sem ator, o storylet não tem papel), a condição vale para ele e ela ainda não foi feita
 * no ano. É o que a lista do verbo aceitaria, sem montar a lista.
 */
function acaoEscolhida(e: EstadoVida, c: Conteudo, verbo: Verbo, escolha: { id: string; ator?: string | undefined }): AcaoPossivel | undefined {
  const s = c.porId.get(escolha.id);
  const ator = escolha.ator;
  if (!s || s.verbo !== verbo || (ator === undefined) !== (s.ator === undefined)) return undefined;
  if (s.idade && (e.idade < s.idade[0] || e.idade > s.idade[1])) return undefined;
  if (!atoresPossiveis(s, e).includes(ator) || !elegivel(s, e, ator) || feitasNoAno(e).has(s.id)) return undefined;
  return { verbo, s, ator };
}

/**
 * O que dá para fazer com uma pessoa agora (a folha Família): as ações de "Em família" em que ela pode ser o ator.
 * Cada uma gasta uma ficha, como no verbo; a lista do verbo continua com uma ação por storylet.
 */
export function acoesComPessoa(e: EstadoVida, deHoje: Conteudo, ator: string, memoria?: MemoriaJogador): OpcaoDeAcao[] {
  const c = doTempo(deHoje, e.ano);
  if (!e.vivo || e.pendente || jaAgiu(e)) return [];
  const saida: OpcaoDeAcao[] = [];
  for (const s of c.acoes.get('familia') ?? []) {
    const a = acaoEscolhida(e, c, 'familia', { id: s.id, ator });
    if (a) saida.push(opcao(e, c, a, memoria));
  }
  return saida;
}

/** Gasta uma ficha do ano no verbo: na ação escolhida (id do storylet e ator) ou, sem escolha, na do botão. */
export function agir(e: EstadoVida, deHoje: Conteudo, verbo: Verbo, escolha?: { id: string; ator?: string | undefined }): Entrada {
  const c = doTempo(deHoje, e.ano);
  if (!e.vivo || e.pendente) throw new Error('Agora não dá para agir.');
  if (jaAgiu(e)) throw new Error('As fichas deste ano já foram usadas.');
  const a = escolha ? acaoEscolhida(e, c, verbo, escolha) : acoesDoVerbo(e, c, verbo)[0];
  if (!a) throw new Error(`Não dá para ${verbo} agora.`);
  const repeticao = e.vistos[instanciaDe(a.s, a.ator)]?.at(-1) === e.idade - 1;
  const inicio = e.historico.length;
  const h = comRamo(e, `${e.ano}:acao:${instanciaDe(a.s, a.ator)}`, () => aplicarStorylet(e, c, a.s, a.ator, 'acao', { causas: causasDe(a.s.condicoes, e, a.ator), repeticao }));
  falarComoNaEpoca(e, c, inicio);
  return h;
}

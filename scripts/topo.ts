/**
 * A prova do topo (Carne e Osso, etapa 5): 20 anos a partir do topo, jogados pelo motor de verdade, de dois jeitos.
 * Sem defender nada (a última opção de cada cena do topo, e nenhuma operação com o dinheiro), o império tem de cair pelo
 * menos um terço. Jogando bem (enfrenta quando a chance é boa, faz acordo quando não é, e reconstrói), tem de dar para
 * segurar a maior parte.
 *
 * O topo é montado como bancada: uma vida de robô até os 45, o caixa da empresa posto à mão, os países abertos com as
 * operações de verdade (o limite de obra por ano vale, então leva alguns anos) e as linhas de pesquisa postas prontas
 * no estado (a pesquisa de verdade levaria gerações). Dali em diante, nada é posto à mão.
 *
 *   node scripts/topo.ts [--sementes=N] [--anos=20] [--estrito]
 */
import { jaAgiu } from '../src/motor/acoes.ts';
import { empresasDe } from '../src/motor/campos.ts';
import { motivoParaNaoOperar, operar } from '../src/motor/carteira.ts';
import { AREAS_DA_CIENCIA } from '../src/motor/constantes.ts';
import type { Conteudo } from '../src/motor/conteudo.ts';
import { dinheiroDoMundo } from '../src/motor/moeda.ts';
import { passoEm } from '../src/motor/nacoes.ts';
import { decidir, decidirAcao, decidirDinheiro } from '../src/motor/robos.ts';
import { criarRng, type Rng } from '../src/motor/rng.ts';
import { chanceDeSucesso } from '../src/motor/storylets.ts';
import { dePe, imperioDe, noTopo, type Imperio } from '../src/motor/topo.ts';
import type { EstadoVida } from '../src/motor/tipos.ts';
import { agir, avancarAno, escolher, nascer } from '../src/motor/vida.ts';
import { carregarConteudo } from './disco.ts';

export type Jeito = 'nada' | 'bem';

/** A resposta a uma cena do topo: quem não defende escolhe a última; quem joga bem enfrenta com chance boa, e senão faz acordo. */
function responderAoTopo(e: EstadoVida, c: Conteudo, jeito: Jeito): number {
  const p = e.pendente!;
  const s = c.porId.get(p.storylet)!;
  const abertas = p.opcoes.flatMap((o, i) => (o.disponivel ? [i] : []));
  if (jeito === 'nada') return abertas.at(-1) ?? 0;
  const primeira = s.escolhas?.[0];
  if (!primeira?.teste) return abertas[0] ?? 0;
  const chance = chanceDeSucesso(primeira.teste, e, p.ator, c, primeira.sucesso);
  return chance >= 0.5 || abertas.length < 2 ? (abertas[0] ?? 0) : abertas[1]!;
}

/** Um passo do jogo: a cena pendente, ou o dinheiro, as fichas e o ano. */
function passo(e: EstadoVida, c: Conteudo, robo: Rng, jeito: Jeito): void {
  if (e.pendente) {
    const doTopo = c.porId.get(e.pendente.storylet)?.topo !== undefined;
    escolher(e, c, doTopo ? responderAoTopo(e, c, jeito) : decidir('cautelosa', e, c, robo));
    return;
  }
  // Quem não defende nada não mexe em nada: nem reabre país, nem tira o caixa da empresa (o robô tirava, e ela quebrava).
  for (const op of jeito === 'nada' ? [] : decidirDinheiro('cautelosa', e, c, robo)) {
    // Vender ou fechar a empresa leva a rede junto, e isso é decisão de quem joga, não perda: a prova mede o que o topo tira.
    if (op.tipo === 'vender' || op.tipo === 'venderSubsidiaria' || op.tipo === 'venderParticipacao' || op.tipo === 'fundir') continue;
    if (motivoParaNaoOperar(e, c, op) === null) operar(e, c, op);
  }
  for (let a = decidirAcao('cautelosa', e, c, robo); a && e.vivo && !e.pendente; a = jaAgiu(e) ? null : decidirAcao('cautelosa', e, c, robo)) agir(e, c, a.verbo, a.escolha);
  if (e.vivo && !e.pendente) avancarAno(e, c);
}

/** Abre e completa países enquanto o ano deixa. */
function expandir(e: EstadoVida, c: Conteudo): void {
  for (const d of c.frentes.nacoes) for (let i = passoEm(e, d.id); i < 6; i++) {
    const op = { tipo: 'frente', acao: 'nacao', id: d.id } as never;
    if (motivoParaNaoOperar(e, c, op) !== null) break;
    operar(e, c, op);
  }
}

/** A bancada: uma vida até os 45, e o topo montado com as operações do jogo. Devolve nulo se a vida acabou antes. */
export function montarOTopo(c: Conteudo, semente: number): EstadoVida | null {
  const e = nascer(c, { semente, ano: 2026 });
  const robo = criarRng(semente);
  while (e.vivo && (e.idade < 45 || e.pendente)) passo(e, c, robo, 'bem');
  if (!e.vivo) return null;
  if (empresasDe(e).length === 0) {
    e.entidades['eu']!.n['dinheiro'] = (e.entidades['eu']!.n['dinheiro'] ?? 0) + 50e6;
    const abrir = { tipo: 'abrir', setor: 'saude', valor: 5e6 } as never;
    if (motivoParaNaoOperar(e, c, abrir) !== null) return null;
    operar(e, c, abrir);
  }
  const x = empresasDe(e)[0]!;
  x.n['caixa'] = Math.max(x.n['caixa'] ?? 0, 5e13);
  // As linhas de pesquisa prontas (296 de 300): a pesquisa de verdade levaria gerações.
  const pais = e.entidades['pais']!;
  let linhas = 0;
  for (const a of AREAS_DA_CIENCIA) for (let i = 0; i < 25 && linhas < 296; i++, linhas++) pais.n[`fr_pq_${a}_${i}`] = 10;
  e.entidades['mercado']!.n['dinheiro']! -= dinheiroDoMundo(e);
  // Os países, com as operações de verdade: o limite de obra por ano vale, então são alguns anos de construção.
  for (let ano = 0; ano < 12 && e.vivo; ano++) {
    while (e.vivo && e.pendente) passo(e, c, robo, 'bem');
    expandir(e, c);
    if (c.frentes.nacoes.every((d) => passoEm(e, d.id) >= 6)) break;
    const anoAntes = e.ano;
    while (e.vivo && e.ano === anoAntes) passo(e, c, robo, 'bem');
  }
  while (e.vivo && e.pendente) passo(e, c, robo, 'bem');
  return e.vivo ? e : null;
}

export interface Prova {
  semente: number;
  jeito: Jeito;
  anos: number;
  antes: Imperio;
  depois: Imperio;
  dePe: number;
  cenas: number;
  vivo: boolean;
}

/** Vinte anos a partir do topo, de um jeito. O estado de partida não é tocado. */
export function viverNoTopo(c: Conteudo, topo: EstadoVida, semente: number, jeito: Jeito, anos = 20): Prova {
  const e = structuredClone(topo);
  const robo = criarRng(semente * 31 + (jeito === 'nada' ? 1 : 2));
  const antes = imperioDe(e, c);
  const fim = e.ano + anos;
  const livro = e.historico.length;
  while (e.vivo && (e.ano < fim || e.pendente)) passo(e, c, robo, jeito);
  const depois = imperioDe(e, c);
  const cenas = e.historico.slice(livro).filter((h) => h.ref !== undefined && c.porId.get(h.ref)?.topo !== undefined).length;
  return { semente, jeito, anos: e.ano - (fim - anos), antes, depois, dePe: dePe(depois, antes), cenas, vivo: e.vivo };
}

const pct = (x: number): string => `${Math.round(x * 100)}%`;
const parte = (a: number, b: number): string => (b > 0 ? pct(Math.min(1, a / b)) : '—');

function principal(): void {
  const arg = (nome: string, padrao: number): number => Number(process.argv.find((a) => a.startsWith(`--${nome}=`))?.split('=')[1] ?? padrao);
  const sementes = arg('sementes', 12);
  const anos = arg('anos', 20);
  const estrito = process.argv.includes('--estrito');
  const c = carregarConteudo();
  const linhas: string[] = [];
  const somas = { nada: 0, bem: 0, n: 0 };
  let piorNada = 0;
  let piorBem = 1;
  for (let s = 1; somas.n < sementes && s < sementes * 6; s++) {
    const topo = montarOTopo(c, s);
    if (!topo || !noTopo(topo)) continue;
    const nada = viverNoTopo(c, topo, s, 'nada', anos);
    const bem = viverNoTopo(c, topo, s, 'bem', anos);
    // A vida que acabou antes da metade do prazo não prova nada: fica de fora, dita.
    if (nada.anos < anos / 2 || bem.anos < anos / 2) {
      linhas.push(`semente ${s}: a vida acabou em ${Math.min(nada.anos, bem.anos)} anos, fora da prova`);
      continue;
    }
    somas.n++;
    somas.nada += nada.dePe;
    somas.bem += bem.dePe;
    piorNada = Math.max(piorNada, nada.dePe);
    piorBem = Math.min(piorBem, bem.dePe);
    const a = nada.antes;
    const linha = (p: Prova): string => `${p.jeito === 'nada' ? 'sem defender' : 'jogando bem '}: de pé ${pct(p.dePe)} em ${p.anos} anos, ${p.cenas} cenas | países ${p.depois.paises}/${a.paises} (${parte(p.depois.passos, a.passos)}) · pesquisas ${p.depois.pesquisas}/${a.pesquisas} · fortuna ${parte(p.depois.fortuna, a.fortuna)} · aliados ${p.depois.aliados}/${a.aliados} · família ${p.depois.familia}/${a.familia}`;
    linhas.push(`semente ${s}\n  ${linha(nada)}\n  ${linha(bem)}`);
  }
  console.log(linhas.join('\n'));
  const mediaNada = somas.nada / Math.max(1, somas.n);
  const mediaBem = somas.bem / Math.max(1, somas.n);
  console.log(`\n${somas.n} topos, ${anos} anos cada.`);
  console.log(`Sem defender nada: fica de pé ${pct(mediaNada)} em média (cai ${pct(1 - mediaNada)}); a vida que menos caiu ficou com ${pct(piorNada)}.`);
  console.log(`Jogando bem: fica de pé ${pct(mediaBem)} em média; a vida que mais caiu ficou com ${pct(piorBem)}.`);
  const falhas: string[] = [];
  if (somas.n === 0) falhas.push('nenhuma vida chegou ao topo');
  if (1 - mediaNada < 1 / 3) falhas.push(`sem defender, o império cai ${pct(1 - mediaNada)}: menos de um terço (o topo continua morto)`);
  if (mediaBem <= 0.5) falhas.push(`jogando bem, fica de pé ${pct(mediaBem)}: não dá para segurar a maior parte`);
  for (const f of falhas) console.log(`✗ ${f}`);
  if (falhas.length === 0) console.log('✓ o topo tem o que perder, e dá para segurar jogando bem');
  if (estrito && falhas.length > 0) process.exit(1);
}

if (process.argv[1]?.endsWith('topo.ts')) principal();

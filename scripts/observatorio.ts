/**
 * npm run observatorio: o observatório de jogadores (etapa 03, I-198).
 *
 * Sem arquivo, observa robôs: eles não são jogadores, e o relatório diz isso na capa. A população é fixa (as mesmas
 * sementes a cada rodada), em trilhas que dividem a memória entre vidas:
 * - comuns: as quatro estratégias do túnel, doze jogadores cada, quatro vidas seguidas por jogador (a repetição entre
 *   vidas aparece), origem sorteada;
 * - extremos: as origens das pontas (bilionária, trilionária, realeza, regime), com a arriscada e a cautelosa;
 * - dinastias: os nove cenários da bancada (scripts/dinastias.ts), oito gerações cada (a família sem herdeiro segue por
 *   um sobrinho, marcado como intervenção).
 *
 * Com --arquivo=OBSERVACAO.json (o que o menu do jogo exporta), observa as vidas de quem jogou e escreve o relatório
 * delas. Nada sai do aparelho de ninguém: o arquivo é o que a pessoa escolheu mandar.
 *
 * Uso: npm run observatorio -- [--rapido] [--saida=docs/observatorio.md] [--json=dist-observatorio.json]
 *        [--arquivo=OBSERVACAO.json] [--vida=SEMENTE[:GERACAO]] [--sem-neural] [--comparar=ANTES.json]
 *
 * As redes (scripts/neural) treinam aqui, na hora, e não saem daqui: com --arquivo, o jogador neural aprende a jogar como
 * quem exportou e joga vidas novas do jeito dele atrás de erros. --comparar lê o --json de outra rodada.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { carregarConteudo } from './disco.ts';
import { dec, emMarkdown, exemplo, numero, relatorioDe } from '../src/motor/inteligencia.ts';
import { type VidaObservada } from '../src/motor/observacao.ts';
import { NOMES_DOS_PERFIS, perfisDaVida, perfisFortes } from '../src/motor/perfis.ts';
import { saturacaoDaVida } from '../src/motor/saturacao.ts';
import { extremosDaVida } from '../src/motor/extremos.ts';
import { formatarDinheiro } from '../src/motor/texto.ts';
import { emParalelo } from './neural/paralelo.ts';
import { jogarTrilha, plano } from './neural/trilhas.ts';
import { CORTE_DA_MUDANCA, escalaDe, mudancas, sobrasDe } from './neural/comparar.ts';
import type { VidaExplorada } from './neural/explorador.ts';
import { JogadorNeural } from './neural/jogador.ts';
import type { EstudoDoMundo } from './neural/prova.ts';
import { secaoDaComparacao, secaoDeErros, type Neural } from './neural/relatorio.ts';
import type { Tarefa } from './neural/trabalhador.ts';
import { lerArquivoDeObservacao } from '../src/jogo/formato-da-observacao.ts';

const args = process.argv.slice(2);
const texto = (nome: string): string | undefined => args.find((a) => a.startsWith(`--${nome}=`))?.slice(nome.length + 3);
const RAPIDO = args.includes('--rapido');
const c = carregarConteudo();

/** A parte do PIB com casas que bastem para não virar zero (0,0013% do PIB). */
const doPib = (x: number): string => (x >= 0.1 ? dec(100 * x, 1) : x >= 0.001 ? dec(100 * x, 2) : (100 * x).toPrecision(2).replace('.', ','));

/** Uma vida contada década a década: os perfis fortes, a saturação e os extremos. */
function vidaEmDetalhe(v: VidaObservada): string[] {
  const l: string[] = [];
  const p = perfisDaVida(v);
  const sat = saturacaoDaVida(v);
  const ext = extremosDaVida(v);
  l.push(`### ${exemplo(v)}`, '');
  l.push(`Viveu de ${v.inicio} a ${v.fim?.ano ?? v.anos.at(-1)?.ano} (${v.fim?.idade ?? v.anos.at(-1)?.idade} anos), com ${v.registros.filter((r) => r.tipo !== 'ano').length} decisões. Patrimônio final: ${formatarDinheiro(v.fim?.patrimonio ?? 0)} (${doPib(v.fim?.patrimonioSobrePib ?? 0)}% do PIB, percentil ${dec((v.fim?.percentil ?? 0) * 100, 2)}).`, '');
  l.push('| Década | Perfis fortes (≥ 0,6) | Saturação média | Patrimônio no fim da década |', '|---|---|---|---|');
  for (const j of p.janelas) {
    const anos = sat.anos.filter((a) => a.ano >= j.de && a.ano <= j.ate);
    const foto = [...v.anos].reverse().find((f) => f.ano <= j.ate + 1);
    l.push(`| ${j.de}–${j.ate} | ${perfisFortes(j.perfis, 0.6).map((x) => `${NOMES_DOS_PERFIS[x.perfil]} ${Math.round(x.p * 100)}%`).join(', ') || '—'} | ${anos.length > 0 ? dec(anos.reduce((s, a) => s + a.indice, 0) / anos.length, 2) : '-'} | ${formatarDinheiro(foto?.patrimonio ?? 0)} |`);
  }
  l.push('');
  if (ext.length > 0) l.push(`Extremos: ${ext.map((a) => `${a.medida} = ${numero(a.valor)} (${a.nivel === 'extremo' ? 'extremo' : 'notável'}, desde ${a.ano})`).join('; ')}.`, '');
  if (sat.esgotadoDesde !== null) l.push(`A experiência se esgotou em ${sat.esgotadoDesde} (saturação ≥ 0,7 por cinco anos).`, '');
  return l;
}

// ---------------------------------------------------------------- a rodada

const arquivo = texto('arquivo');
const pedida = texto('vida');
const t0 = performance.now();
if (pedida) {
  const [s, g] = pedida.split(':').map(Number);
  const trilha = plano(RAPIDO).find((t) => t.sementes.includes(s!));
  if (!trilha) throw new Error(`nenhuma trilha tem a semente ${s}`);
  const vidas = jogarTrilha(c, trilha, { semente: s!, geracao: g ?? 1 });
  console.log(vidaEmDetalhe(vidas.at(-1)!).join('\n'));
} else {
  let vidas: VidaObservada[];
  let fonte: string;
  let descricao: string;
  if (arquivo) {
    const lido = lerArquivoDeObservacao(readFileSync(arquivo, 'utf8'));
    if ('erro' in lido) throw new Error(lido.erro);
    vidas = lido.vidas;
    // A capa diz de quem são as vidas pela origem gravada em cada uma, não pelo caminho do arquivo.
    const deRobo = vidas.filter((v) => v.fonte === 'robo').length;
    const deJogador = vidas.length - deRobo;
    fonte = deRobo === 0 ? 'vidas exportadas por quem jogou' : deJogador === 0 ? 'robôs (de um arquivo; não são jogadores)' : 'um arquivo com vidas de quem jogou e de robôs';
    descricao = [
      `Um arquivo de observação (${vidas.length} vidas: ${deJogador} de quem jogou, ${deRobo} de robôs).`,
      deJogador > 0 ? 'As vidas de quem jogou são de uma pessoa, não do público: nada aqui fala de "os jogadores".' : '',
      deRobo > 0 ? 'As vidas de robôs medem o jogo diante das regras deles, não o comportamento de pessoas.' : '',
    ].filter(Boolean).join(' ');
  } else {
    vidas = await emParalelo<VidaObservada[]>(plano(RAPIDO).map((trilha) => ({ t: 'trilha', trilha }))).then((x) => x.flat());
    fonte = 'robôs (não são jogadores)';
    descricao = [
      `**Estas vidas são de robôs.** Os quatro robôs do túnel (primeira opção, cautelosa, arriscada e aleatória) decidem por regras fixas: o que eles fazem mede o jogo diante dessas regras, não o comportamento de pessoas. Nenhum dado de jogador real entrou aqui.`,
      '',
      `População fixa (as mesmas sementes a cada rodada${RAPIDO ? ', versão rápida' : ''}): comuns (as quatro estratégias, jogadores com quatro vidas seguidas e a memória entre elas), extremos (bilionária, trilionária, realeza e regime, com a arriscada e a cautelosa) e as dinastias da bancada (oito gerações). Para ver uma vida década a década: \`npm run observatorio -- --vida=SEMENTE[:GERACAO]\`.`,
    ].join('\n');
  }
  const r = relatorioDe(vidas, c, { fonte, descricao });
  const neural = args.includes('--sem-neural') ? undefined : await explorarComRedes(vidas, !arquivo);
  const antes = texto('comparar');
  const md = [emMarkdown(r), ...secaoDeErros(vidas, neural), ...(antes ? compararCom(antes, vidas) : []), '## Vidas em detalhe', '', ...escolhidas(vidas).flatMap(vidaEmDetalhe)].join('\n');
  const saida = texto('saida') ?? (arquivo ? 'dist-observatorio.md' : 'docs/observatorio.md');
  writeFileSync(saida, md + '\n');
  const json = texto('json');
  if (json) writeFileSync(json, JSON.stringify({ versao: 1, fonte, vidas }));
  console.log(`${vidas.length} vidas, ${r.registros} registros em ${((performance.now() - t0) / 1000).toFixed(0)} s → ${saida}`);
  for (const it of [...r.gargalos, ...r.conteudoInsuficiente].slice(0, 6)) console.log(`- ${it.titulo}`);
}

/** O jogador neural aprende com as vidas e joga outras; a rede do mundo estuda as mesmas vidas ao lado, se forem bastantes. */
async function explorarComRedes(vidas: VidaObservada[], comMundo: boolean): Promise<Neural> {
  const { jogador, ...a } = JogadorNeural.aprender(c, vidas.slice(0, 200));
  const origens = [{}, { classe: 6 }, {}, { classe: 7 }, {}, { linhagem: 'realeza' }, {}, { linhagem: 'regime' }] as const;
  // Com o arquivo de quem jogou, metade joga como a pessoa; com robôs, um quarto (o jeito deles o túnel já cobre).
  const imita = comMundo ? 4 : 2;
  const tarefas: Tarefa[] = Array.from({ length: RAPIDO ? 40 : 160 }, (_, k) => ({ t: 'explorar', jeito: k % imita === 0 ? 'aprendido' : 'curioso', semente: 267_000 + k, origem: origens[k % 8]! }));
  if (comMundo) tarefas.unshift({ t: 'mundo', vidas });
  const [mundo, ...resto] = await emParalelo<EstudoDoMundo | VidaExplorada>(tarefas, { jogador: jogador.guardar() });
  const exploradas = (comMundo ? resto : [mundo!, ...resto]) as VidaExplorada[];
  return { aprendizado: { ...a, pesos: jogador.pesosDoGosto() }, exploradas, ...(comMundo ? { mundo: mundo as EstudoDoMundo } : {}) };
}

function compararCom(caminho: string, vidas: readonly VidaObservada[]): string[] {
  const { vidas: antes } = JSON.parse(readFileSync(caminho, 'utf8')) as { vidas: VidaObservada[] };
  const escala = escalaDe(antes);
  return secaoDaComparacao(mudancas(sobrasDe(antes, escala), sobrasDe(vidas, escala), escala), CORTE_DA_MUDANCA, antes.length, vidas.length);
}

/** As vidas que o relatório conta em detalhe: a mais rica, a mais longa dinastia, a mais saturada e uma comum. */
function escolhidas(vidas: readonly VidaObservada[]): VidaObservada[] {
  if (vidas.length === 0) return [];
  const porPatrimonio = [...vidas].sort((a, b) => (b.fim?.patrimonioSobrePib ?? 0) - (a.fim?.patrimonioSobrePib ?? 0));
  const porGeracao = [...vidas].sort((a, b) => b.geracao - a.geracao);
  const porSaturacao = [...vidas].sort((a, b) => saturacaoDaVida(b).media - saturacaoDaVida(a).media);
  const comum = vidas.find((v) => v.cenario === 'comum') ?? vidas[0]!;
  return [...new Set([porPatrimonio[0]!, porGeracao[0]!, porSaturacao[0]!, comum])];
}

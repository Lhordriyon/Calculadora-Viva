/**
 * npm run tunel — túnel de vento. Robôs jogam 10.000 vidas (4 estratégias ×
 * 125 jogadores × 20 vidas seguidas, com a memória entre vidas que o jogo usa)
 * e o relatório vai para docs/metricas.md.
 *
 * Opções: --vidas=N (total aproximado), --sem-arquivo, --semente=N, --paralelo=N (trabalhadores; 1 roda tudo aqui).
 * Só o túnel inteiro escreve docs/metricas.md; um parcial (outro total ou outra semente) escreve dist-tunel.md.
 * Sai com código 1 se uma meta quebrar: storylet morto (o que não apareceu e que nenhuma vida jogada atrás dele alcança:
 * alcance.ts; o que alguma alcança é só aviso), storylet
 * não-repetível repetido na mesma vida ou estratégia fixa dominante.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { Worker } from 'node:worker_threads';
import { join } from 'node:path';
import { carregarConteudo, RAIZ } from './disco.ts';
import { tipoDe } from '../src/motor/conteudo.ts';
import { anoDoPais, ESTATISTICAS, momentoTipico, type Estatistica } from '../src/motor/pais.ts';
import { ATIVOS, CLASSES, FASES, type Fase } from '../src/motor/constantes.ts';
import { mercadoDoAno, motivoParaNaoOperar, operar } from '../src/motor/carteira.ts';
import { BOLSOS, EMPRESA_TIPICA, ESTRATEGIAS, NOMES_DOS_BOLSOS, arriscarNaoCompensa, falsosDilemas, type Bolso, type Estrategia } from '../src/motor/robos.ts';
import { misturar } from '../src/motor/rng.ts';
import { listarCadeias } from '../src/motor/validacao.ts';
import { nascer } from '../src/motor/vida.ts';
import { dependenciasDoAno, ETAPAS_DO_ANO, type IdEtapa } from '../src/motor/manifesto.ts';
import { empresaDe, regraDaEmpresa } from '../src/motor/empresa.ts';
import { anoDoExterior } from '../src/motor/diplomacia.ts';
import { formatarDinheiro } from '../src/motor/texto.ts';
import { DEFESA, PESQUISA } from '../src/motor/regras.ts';
import { ROBOS } from './tensao.ts';
import { LOTE_DA_PROCURA, procurasDe, vidaDe, VIDAS_DA_PROCURA, type Achado, type Chegou, type Procura } from './alcance.ts';
import { ANO, executar, QUARTEL_FRACO, type DoJogador, type Geracao, type HistoriaDasDividas, type Resultado, type Tarefa, type Vida } from './tunel-vida.ts';
import { assinaturasPorBloco, correlacao, postos, desvio, media, mobilidade, ordenar, percentil, saturacao } from './medidas.ts';

const args = new Map(
  process.argv.slice(2).map((a) => {
    const [k, v] = a.replace(/^--/, '').split('=');
    return [k ?? '', v ?? 'sim'] as const;
  }),
);
const TOTAL = Number(args.get('vidas') ?? 10000);
const SEMENTE = Number(args.get('semente') ?? 20261006);
const VIDAS_POR_JOGADOR = 20;
const JOGADORES = Math.max(1, Math.round(TOTAL / (ESTRATEGIAS.length * VIDAS_POR_JOGADOR)));
const JOGADORES_BASE = Math.max(1, Math.round(JOGADORES * 0.4));


// ---------------------------------------------------------------- estatística

const pct = (x: number, casas = 1): string => `${(x * 100).toFixed(casas).replace('.', ',')}%`;
const num = (x: number, casas = 1): string => x.toFixed(casas).replace('.', ',');

function histograma(valores: number[], faixas: { rotulo: string; ate: number }[]): string {
  const contagens = faixas.map(() => 0);
  for (const v of valores) {
    const i = faixas.findIndex((f) => v < f.ate);
    contagens[i < 0 ? faixas.length - 1 : i]!++;
  }
  const maior = Math.max(...contagens, 1);
  return faixas
    .map((f, i) => {
      const n = contagens[i]!;
      const barra = '█'.repeat(Math.round((n / maior) * 30));
      return `${f.rotulo.padEnd(14)} ${barra.padEnd(30)} ${pct(n / Math.max(1, valores.length))}`;
    })
    .join('\n');
}

// ---------------------------------------------------------------- simulação

// As vidas rodam em trabalhadores, um por núcleo (--paralelo=N; 1 roda aqui mesmo). Cada tarefa depende só da
// semente, e os resultados entram na ordem das tarefas: o relatório é o mesmo com qualquer número de trabalhadores.
const PARALELO = Math.max(1, Math.min(Number(args.get('paralelo') ?? availableParallelism()), 8));

async function executarTodas(tarefas: Tarefa[], trabalhadores = PARALELO): Promise<Resultado[]> {
  if (PARALELO <= 1) return tarefas.map((t) => executar(c, t));
  const resultados: Resultado[] = new Array(tarefas.length);
  let proxima = 0;
  const trabalhador = (): Promise<void> =>
    new Promise((pronto, falhou) => {
      const w = new Worker(new URL('./tunel-trabalhador.ts', import.meta.url));
      const mandar = (): void => {
        if (proxima >= tarefas.length) {
          void w.terminate().then(() => pronto());
          return;
        }
        const i = proxima++;
        w.postMessage({ i, t: tarefas[i] });
      };
      w.on('message', (m: { i: number; r: Resultado }) => {
        resultados[m.i] = m.r;
        mandar();
      });
      w.on('error', falhou);
      mandar();
    });
  await Promise.all(Array.from({ length: Math.min(trabalhadores, tarefas.length) }, trabalhador));
  return resultados;
}

const inicio = performance.now();
const c = carregarConteudo();

const idAleatoria = ESTRATEGIAS.indexOf('aleatoria');
// Quem cria o personagem escolhendo a classe ou a linhagem, e quem nasce com fortuna: não entram nas métricas das
// 10.000 vidas; contam para storylet morto e para a tabela por origem (as fortunas medem as jogadas).
const VIDAS_POR_ORIGEM = Math.max(2, Math.round(JOGADORES / 20));
const VIDAS_POR_LINHAGEM = Math.max(3, Math.round(JOGADORES / 12));
// Metade dos jogadores por classe e estratégia (~500 vidas): com 200, a opção mais rara de uma jogada rara
// (salvar o país, que pede crise e R$ 200 bilhões) saía 1 ou 2 vezes, e a reação dela às vezes morria por sorteio.
const VIDAS_POR_FORTUNA = Math.max(3, Math.round(JOGADORES / 2));
// O dobro para quem nasce trilionário: só ele manda gente a Marte, e com 250 vidas a resposta da colônia vinha uma ou duas vezes (I-507).
const VIDAS_POR_TRILHAO = VIDAS_POR_FORTUNA * 2;
// Dinastias: quando a vida acaba e há filho ou filha viva, a história continua com essa pessoa (até 5 gerações).
const DINASTIAS = Math.max(4, Math.round(JOGADORES / 3));
const MAX_GERACOES = 5;
// Dinastias que nascem na família real e no Regime (bloco F): medem a coroa que passa a quem herda. Contam para storylet
// morto, não para as métricas das dinastias (a origem é escolhida).
const DINASTIAS_DE_LINHAGEM = Math.max(2, Math.round(JOGADORES / 12));
const LINHAGENS_DE_COROA = ['realeza', 'regime'];

// As vidas que nascem antes de hoje (a lei do tempo, I-296): contam para storylet morto e têm meta própria, fora das outras métricas.
// Metade dos jogadores por ano e estratégia (~1.500 vidas): com 600, a cena que cabe em quinze anos de um século dependia de sorte (I-500).
const VIDAS_DE_ANTES = Math.max(4, Math.round(JOGADORES / 2));
const ANOS_DE_ANTES = [1822, 1872, 1900, 1940, 1970, 1990];
// Quem já sabe o que quer ser: algumas vidas de cada profissão (robos.ts › comVocacao, I-511). Contam para storylet morto, fora das outras métricas:
// com um delegado em mil vidas, as histórias de delegado dependiam de sorte.
const VIDAS_POR_VOCACAO = Math.max(1, Math.round(JOGADORES / 10));
type ComoEntra = { em: 'vocacao' } | { em: 'antes' } | { em: 'tensao' } | { em: 'vidas' } | { em: 'semMemoria' } | { em: 'escolhida'; classe: number; fortuna: boolean } | { em: 'dinastia' } | { em: 'dinastiaDeLinhagem' };
const fila: { t: Tarefa; como: ComoEntra }[] = [];
ESTRATEGIAS.forEach((estrategia, s) => {
  for (let j = 0; j < JOGADORES; j++)
    fila.push({ t: { tipo: 'jogador', semente: SEMENTE, estrategia, idEstrategia: s, jogador: j, vidas: VIDAS_POR_JOGADOR, usarMemoria: true, guardar: true, livro: j % 10 === 0 }, como: { em: 'vidas' } });
});
// Efeito da memória: as mesmas vidas (mesmas sementes) da estratégia aleatória, sem memória entre vidas.
for (let j = 0; j < JOGADORES_BASE; j++)
  fila.push({ t: { tipo: 'jogador', semente: SEMENTE, estrategia: 'aleatoria', idEstrategia: idAleatoria, jogador: j, vidas: VIDAS_POR_JOGADOR, usarMemoria: false, guardar: false, livro: false }, como: { em: 'semMemoria' } });
CLASSES.forEach((_, classe) => {
  ESTRATEGIAS.forEach((estrategia, s) => {
    for (let k = 0; k < VIDAS_POR_ORIGEM; k++) fila.push({ t: { tipo: 'origem', semente: misturar(SEMENTE, 404, classe, s, k), estrategia, origem: { classe } }, como: { em: 'escolhida', classe, fortuna: false } });
  });
});
c.mundo.linhagens.forEach((l) => {
  ESTRATEGIAS.forEach((estrategia, s) => {
    for (let k = 0; k < VIDAS_POR_LINHAGEM; k++)
      fila.push({ t: { tipo: 'origem', semente: misturar(SEMENTE, 505, l.classe, s, k, l.id.length), estrategia, origem: { linhagem: l.id } }, como: { em: 'escolhida', classe: l.classe, fortuna: false } });
  });
});
for (const [i, k] of c.mundo.carreiras.entries())
  for (const [s, estrategia] of (['cautelosa', 'arriscada'] as const).entries())
    for (let n = 0; n < VIDAS_POR_VOCACAO; n++) fila.push({ t: { tipo: 'origem', semente: misturar(SEMENTE, 1511, i, s, n), estrategia, origem: {}, vocacao: k.id }, como: { em: 'vocacao' } });
for (const classe of [6, 7]) {
  ESTRATEGIAS.forEach((estrategia, s) => {
    for (let k = 0; k < (classe === 7 ? VIDAS_POR_TRILHAO : VIDAS_POR_FORTUNA); k++) fila.push({ t: { tipo: 'origem', semente: misturar(SEMENTE, 606, classe, s, k), estrategia, origem: { classe } }, como: { em: 'escolhida', classe, fortuna: true } });
  });
}
ESTRATEGIAS.forEach((estrategia, s) => {
  for (let d = 0; d < DINASTIAS; d++) fila.push({ t: { tipo: 'dinastia', semente: misturar(SEMENTE, 777, s, d), estrategia, geracoes: MAX_GERACOES }, como: { em: 'dinastia' } });
});
LINHAGENS_DE_COROA.forEach((linhagem, l) => {
  ESTRATEGIAS.forEach((estrategia, s) => {
    for (let d = 0; d < DINASTIAS_DE_LINHAGEM; d++)
      fila.push({ t: { tipo: 'dinastia', semente: misturar(SEMENTE, 888, l, s, d), estrategia, geracoes: MAX_GERACOES, linhagem }, como: { em: 'dinastiaDeLinhagem' } });
  });
});
ANOS_DE_ANTES.forEach((ano, a) => {
  ESTRATEGIAS.forEach((estrategia, s) => {
    for (let k = 0; k < VIDAS_DE_ANTES; k++) fila.push({ t: { tipo: 'antes', semente: misturar(SEMENTE, 1940, a, s, k), estrategia, ano }, como: { em: 'antes' } });
  });
});
// Os robôs de tensão e os jogadores extremos (tensao.ts, I-317): cada um força uma lei com muitas sementes. Não entram nas
// outras métricas; uma lei quebrada reprova a rodada. Os que comparam muitas vidas de uma vez rodam menos.
const SEMENTES_DE_TENSAO = Math.max(3, Math.round(JOGADORES / 4));
for (const [i, robo] of ROBOS.entries())
  for (let k = 0; k < (robo.pesado ? Math.max(1, Math.round(SEMENTES_DE_TENSAO / 10)) : SEMENTES_DE_TENSAO); k++) fila.push({ t: { tipo: 'tensao', robo: robo.nome, semente: 1 + (misturar(SEMENTE, 2017, i, k) % 1_000_000) }, como: { em: 'tensao' } });

const resultados = await executarTodas(fila.map((x) => x.t));

// A CPU: com os trabalhadores rodando juntos, cada vida demora mais (a máquina divide cache e memória) e o número não
// compara com o de antes. Ela sai de uma amostra rodada depois, num trabalhador novo e sozinho (o heap daqui guarda as
// outras vidas e deixaria a coleta de lixo mais lenta), sem o medidor do livro: os primeiros jogadores de cada
// estratégia, depois de um aquecimento descartado com sementes de fora da amostra.
const JOGADORES_CPU = Math.min(JOGADORES, 3);
const aquecimento: Tarefa[] = ESTRATEGIAS.map((estrategia, s) => ({ tipo: 'jogador', semente: misturar(SEMENTE, 99), estrategia, idEstrategia: s, jogador: 0, vidas: VIDAS_POR_JOGADOR, usarMemoria: true, guardar: false, livro: false }));
const tarefasCpu: Tarefa[] = ESTRATEGIAS.flatMap((estrategia, s) =>
  Array.from({ length: JOGADORES_CPU }, (_, j): Tarefa => ({ tipo: 'jogador', semente: SEMENTE, estrategia, idEstrategia: s, jogador: j, vidas: VIDAS_POR_JOGADOR, usarMemoria: true, guardar: true, livro: false })),
);
const amostraCpu = (await executarTodas([...aquecimento, ...tarefasCpu], 1)).slice(aquecimento.length) as DoJogador[];
const vidasDaAmostraCpu = amostraCpu.flatMap((r) => r.vidas);

const vidas: Vida[] = [];
/** Instâncias de cada vida, por jogador (para a saturação), com e sem as narrativas de regra. */
const sequencias: string[][][] = [];
const sequenciasComRegras: string[][][] = [];
const sequenciasPorEstrategia = new Map<Estrategia, string[][][]>(ESTRATEGIAS.map((s) => [s, []]));
const sequenciasSemMemoria: string[][][] = [];
const textosPorK: number[][] = Array.from({ length: VIDAS_POR_JOGADOR }, () => []);
// O custo de cada etapa do ano (fatia 1.3): a CPU na amostra rodada sozinha, e o que cada uma deixa no livro em 1 jogador de cada 10.
const cpuDaEtapa = new Map<IdEtapa, number>(ETAPAS_DO_ANO.map((x) => [x.id, amostraCpu.reduce((t, r) => t + (r.cpu[x.id] ?? 0), 0)]));
const bytesDaEtapa = new Map<IdEtapa, number>(ETAPAS_DO_ANO.map((x) => [x.id, 0]));
/** O save de cada vida da amostra (bytes) e quanto dele é o livro. */
const saves: { total: number; livro: number }[] = [];
/** A dissuasão (bloco E): os anos de ameaça com o quartel fraco (abaixo de 50) e forte, e as guerras que começaram neles. */
const ameacaDoQuartel = { fraco: { anos: 0, guerras: 0 }, forte: { anos: 0, guerras: 0 } };
const escolhidas: { classe: number; vida: Vida }[] = [];
const comVocacao: Vida[] = [];
const fortunas: Vida[] = [];
const geracoes: Geracao[] = [];
/** As gerações das dinastias que nasceram na família real ou no Regime (bloco F). */
const geracoesDeLinhagem: Geracao[] = [];
/** Pares (patrimônio de quem morreu, patrimônio do herdeiro ao morrer, a estratégia que jogou os dois). */
const paresGeracao: [number, number, string][] = [];
const tamanhos: number[] = [];
/** A conferência das dívidas também nas dinastias: o financiamento passa ao herdeiro com o imóvel. */
let dividasNasDinastias = 0;
let entradasNasDinastias = 0;
let exemploNasDinastias = '';
let invariantesNasDinastias = 0;
let exemploDeInvarianteNasDinastias = '';
fila.forEach(({ t, como }, i) => {
  const r = resultados[i]!;
  if (r.tipo === 'jogador' && t.tipo === 'jogador') {
    if (como.em === 'semMemoria') {
      sequenciasSemMemoria.push(r.seq);
      return;
    }
    vidas.push(...r.vidas);
    r.textos.forEach((x, k) => x !== null && textosPorK[k]!.push(x));
    sequencias.push(r.seq);
    sequenciasComRegras.push(r.seqRegras);
    sequenciasPorEstrategia.get(t.estrategia)!.push(r.seq);
    saves.push(...r.saves);
    for (const [id, b] of Object.entries(r.bytes)) bytesDaEtapa.set(id as IdEtapa, bytesDaEtapa.get(id as IdEtapa)! + b);
    for (const q of ['fraco', 'forte'] as const) {
      ameacaDoQuartel[q].anos += r.ameaca[q].anos;
      ameacaDoQuartel[q].guerras += r.ameaca[q].guerras;
    }
  } else if (r.tipo === 'origem' && como.em === 'vocacao') {
    comVocacao.push(r.vida);
  } else if (r.tipo === 'origem' && como.em === 'escolhida') {
    escolhidas.push({ classe: como.classe, vida: r.vida });
    if (como.fortuna) fortunas.push(r.vida);
  } else if (r.tipo === 'dinastia' && como.em === 'dinastiaDeLinhagem') {
    geracoesDeLinhagem.push(...r.geracoes);
  } else if (r.tipo === 'dinastia') {
    geracoes.push(...r.geracoes);
    paresGeracao.push(...r.pares.map((p): [number, number, string] => [p[0], p[1], r.geracoes[0]!.estrategia]));
    tamanhos.push(r.tamanho);
    dividasNasDinastias += r.dividasErradas;
    entradasNasDinastias += r.entradasConferidas;
    if (!exemploNasDinastias) exemploNasDinastias = r.exemploDeDivida;
    invariantesNasDinastias += r.invariantes;
    if (!exemploDeInvarianteNasDinastias) exemploDeInvarianteNasDinastias = r.exemploDeInvariante;
  }
});
const tensoes = ROBOS.map((robo) => {
  const rodadas = resultados.flatMap((r, i) => (r.tipo === 'tensao' && r.robo === robo.nome ? [{ quebras: r.quebras, semente: (fila[i]!.t as { semente: number }).semente }] : []));
  return { robo, rodadas: rodadas.length, quebradas: rodadas.filter((r) => r.quebras.length > 0) };
});
const leisQuebradas = tensoes.flatMap((t) => t.quebradas.map((q) => `${t.robo.nome} (semente ${q.semente}): ${q.quebras[0]}`));
const antigas = resultados.flatMap((r) => (r.tipo === 'antes' ? [r] : []));
const foraDoTempo = antigas.flatMap((r) => r.foraDoTempo);
const problemasDeAntes = antigas.flatMap((r) => [...r.vida.barradas, ...(r.vida.invariantes ? [r.vida.exemploDeInvariante] : []), ...(r.vida.contasErradas ? [r.vida.exemploDeConta] : []), ...(r.vida.dividasErradas ? [r.vida.exemploDeDivida] : [])]);
const segundos = (performance.now() - inicio) / 1000;

// ---------------------------------------------------------------- análise

const ocorrencias = new Map<string, number>(c.storylets.map((s) => [s.id, 0]));
const vidasCom = new Map<string, number>(c.storylets.map((s) => [s.id, 0]));
for (const v of vidas) {
  for (const id of [...v.eventos, ...v.acoes, ...v.jogadas]) ocorrencias.set(id, (ocorrencias.get(id) ?? 0) + 1);
  for (const id of new Set([...v.eventos, ...v.acoes, ...v.jogadas])) vidasCom.set(id, (vidasCom.get(id) ?? 0) + 1);
}
// Storylet morto é o que nenhuma vida vê: nem as sorteadas, nem as de origem escolhida, nem as dos herdeiros.
for (const x of [...escolhidas.map((v) => v.vida), ...comVocacao, ...antigas.map((r) => r.vida), ...geracoes, ...geracoesDeLinhagem]) for (const id of [...x.eventos, ...x.acoes, ...x.jogadas]) ocorrencias.set(id, (ocorrencias.get(id) ?? 0) + 1);
const mortos = c.storylets.filter((s) => (ocorrencias.get(s.id) ?? 0) === 0).map((s) => s.id);
// O teste direto (alcance.ts, I-516): a cena que não apareceu é procurada em vidas jogadas do começo ao fim. A que uma delas alcança ficou
// de fora por azar, e é aviso; a que nenhuma alcança é impossível, e reprova. Com menos vidas faltam mais cenas, e a regra é a mesma: as que
// faltam são procuradas juntas, em lotes que dobram: cada vida persegue uma e vale para todas as que alcançar, e a alcançada sai da fila.
// Antes dos lotes, as vidas que já chegaram a essas cenas (scripts/chegou.json) são jogadas de novo: a que ainda chega prova a cena sozinha.
const alcancadas = new Map<string, Achado>();
const ARQUIVO_DO_CHEGOU = join(RAIZ, 'scripts/chegou.json');
const chegou: Chegou = JSON.parse(readFileSync(ARQUIVO_DO_CHEGOU, 'utf8'));
const aindaFaltam = (): string[] => mortos.filter((id) => !alcancadas.has(id));
const procurarTodas = async (procuras: Procura[], rotulo: string): Promise<void> => {
  const junto = aindaFaltam();
  (await executarTodas(procuras.map((p) => ({ tipo: 'alcance', procura: { ...p, junto } })))).forEach((r) => {
    if (r.tipo === 'alcance') for (const a of r.achados) if (!alcancadas.has(a.alvo)) alcancadas.set(a.alvo, a);
  });
  for (const [id, a] of alcancadas) chegou[id] = vidaDe(a);
  const ordem = Object.keys(chegou).filter((id) => c.porId.has(id)).sort();
  if (!args.has('sem-arquivo')) writeFileSync(ARQUIVO_DO_CHEGOU, `{\n${ordem.map((id) => `  ${JSON.stringify(id)}: ${JSON.stringify(chegou[id])}`).join(',\n')}\n}\n`);
  const faltam = aindaFaltam();
  console.log(`Procura (${rotulo}, ${procuras.length} vidas): ${alcancadas.size} de ${mortos.length} alcançadas${faltam.length ? `; faltam ${faltam.join(', ')}` : ''}`);
};
const jaChegaram = new Map(mortos.flatMap((id) => (chegou[id] ? [[JSON.stringify(chegou[id]), chegou[id]!] as const] : [])));
if (jaChegaram.size) await procurarTodas([...jaChegaram.values()], 'as que já chegaram');
for (let de = 0, lote = LOTE_DA_PROCURA; de < VIDAS_DA_PROCURA && aindaFaltam().length; de += lote, lote *= 2) {
  const ate = Math.min(VIDAS_DA_PROCURA, de + lote);
  await procurarTodas(aindaFaltam().flatMap((alvo) => procurasDe(c, alvo, SEMENTE, de, ate)), `até ${ate} por cena`);
}
const impossiveis = mortos.filter((id) => !alcancadas.has(id));
const ondeApareceu = (a: Achado): string =>
  `semente ${a.semente}, ${a.estrategia}${a.classe === undefined ? '' : `, classe ${a.classe}`}${[a.vocacao, a.linhagem, a.familia, a.traco].filter(Boolean).map((x) => `, ${x}`).join('')}${a.atras ? `, atrás de ${a.atras}` : ''}, ${(c.porId.get(a.atras ?? a.alvo)?.idade?.[1] ?? 99) <= 19 ? 'infância' : 'geração'} ${a.geracao}, aos ${a.idade}, em ${a.anoDaCena}`;
const avisoDasAlcancadas = [...alcancadas].map(([id, a]) => `\`${id}\` (${ondeApareceu(a)})`).join('; ');
const raros = c.storylets
  .filter((s) => {
    const n = vidasCom.get(s.id) ?? 0;
    return n > 0 && n / vidas.length < 0.005;
  })
  .map((s) => s.id);
const barradas = vidas.flatMap((v) => v.barradas);
const duplicados = vidas.flatMap((v) => v.duplicadosProibidos);

const repeticaoInterna = vidas.map((v) => (v.instancias.length ? 1 - new Set(v.instancias).size / v.instancias.length : 0));
const criadasNaSimulacao = new Set<string>();
const ativas = new Set<string>();
for (const v of vidas) {
  for (const m of v.qualidadesVistas) criadasNaSimulacao.add(m);
  for (const m of v.qualidadesAtivas) ativas.add(m);
}
const inertes = [...criadasNaSimulacao].filter((m) => !ativas.has(m)).sort();
const repetidosNaVida = new Map<string, number>();
for (const v of vidas) {
  const vistosNaVida = new Set<string>();
  for (const id of v.instancias) {
    if (vistosNaVida.has(id)) repetidosNaVida.set(id, (repetidosNaVida.get(id) ?? 0) + 1);
    vistosNaVida.add(id);
  }
}
const totalAparicoes = vidas.reduce((s, v) => s + v.instancias.length, 0);

// Os dilemas se medem em três bolsos (R$ 1 mil, R$ 10 mil e R$ 50 milhões na conta) e, os da empresa, com uma empresa típica.
const base = nascer(c, { semente: 1, ano: ANO });
const dilemas = NOMES_DOS_BOLSOS.map((bolso) => ({ bolso, falsos: falsosDilemas(c, base, bolso), risco: arriscarNaoCompensa(c, base, bolso) }));
const dilemasFalsos = [...new Set(dilemas.flatMap((d) => d.falsos.map((f) => f.evento)))];
const NOME_DO_BOLSO: Record<Bolso, string> = { pobre: 'pobre', tipico: 'típico', rico: 'rico' };

interface ResumoEstrategia {
  estrategia: Estrategia;
  idade: number;
  patrimonio: number;
  felicidade: number;
  eventos: number;
  acoes: number;
  comCausa: number;
  tresPontos: number;
  saturacaoV5: number;
}
const porEstrategia: ResumoEstrategia[] = ESTRATEGIAS.map((estrategia) => {
  const vs = vidas.filter((v) => v.estrategia === estrategia);
  return {
    estrategia,
    idade: media(vs.map((v) => v.idade)),
    patrimonio: percentil(ordenar(vs.map((v) => v.patrimonio)), 50),
    felicidade: media(vs.map((v) => v.felicidade)),
    eventos: media(vs.map((v) => v.instancias.length)),
    acoes: media(vs.map((v) => v.acoes.length)),
    comCausa: media(vs.map((v) => v.comCausa)),
    tresPontos: vs.filter((v) => v.pontos >= 3).length / Math.max(1, vs.length),
    saturacaoV5: saturacao(sequenciasPorEstrategia.get(estrategia) ?? [])[4] ?? 0,
  };
});
const CRITERIOS = [
  ['idade', 'idade média de morte'],
  ['patrimonio', 'patrimônio mediano'],
  ['felicidade', 'felicidade média'],
] as const;
const dominantes = porEstrategia
  .filter((r) => r.estrategia !== 'aleatoria')
  .filter((r) => porEstrategia.every((o) => o === r || CRITERIOS.every(([k]) => r[k] > o[k])))
  .map((r) => r.estrategia);

const sat = saturacao(sequencias);
const satRegras = saturacao(sequenciasComRegras);
const satSemMemoria = saturacao(sequenciasSemMemoria);
const satAleatoria = saturacao(sequenciasPorEstrategia.get('aleatoria') ?? []);
const satV = (s: number[], k: number): number => s[k - 1] ?? 0;
const repTextos = media(textosPorK.slice(1).flat());
const assinaturas = assinaturasPorBloco(vidas.map((v) => v.assinatura));
const destinos = assinaturasPorBloco(vidas.map((v) => v.destino));
const mob = mobilidade(
  vidas.map((v) => v.origem),
  vidas.map((v) => v.patrimonio),
  vidas.map((v) => v.desempate),
);
const patOrd = ordenar(vidas.map((v) => v.patrimonio));
const p10 = percentil(patOrd, 10);
const p90 = percentil(patOrd, 90);
const razao9010 = p10 > 0 ? p90 / p10 : Infinity;
const desvioFelicidade = desvio(vidas.map((v) => v.felicidade));
const negativas = vidas.filter((v) => v.patrimonio < 0).length / vidas.length;
const parteJogador = vidas.reduce((s, v) => s + v.mudancasJogador, 0) / Math.max(1, vidas.reduce((s, v) => s + v.mudancasTotal, 0));
const toques = media(vidas.map((v) => v.toques));
const msPorVida = media(vidasDaAmostraCpu.map((v) => v.ms));
const pontosMundo = vidas.reduce((s, v) => s + v.pontosDoMundo, 0) / Math.max(1, vidas.reduce((s, v) => s + v.pontos, 0));
const anosTotal = vidas.reduce((s, v) => s + FASES.reduce((t, f) => t + v.anosPorFase[f], 0), 0);
const parteFase = (f: Fase): number => vidas.reduce((s, v) => s + v.anosPorFase[f], 0) / Math.max(1, anosTotal);
const demissoesTotal = vidas.reduce((s, v) => s + v.demissoes, 0);
const carreiras = assinaturasPorBloco(vidas.map((v) => v.carreiraSetor));

// ---- dinheiro e dinastia
const comHerdeiro = vidas.filter((v) => v.herdeiro).length / vidas.length;
const chegamTerceira = tamanhos.filter((t) => t >= 3).length / Math.max(1, tamanhos.length);
const postosEntre = (pares: readonly [number, number, string][]): number =>
  pares.length >= 10 ? mobilidade(pares.map((p) => p[0]), pares.map((p) => p[1]), pares.map((_, i) => i)).spearman : 0;
/** Com os quatro robôs juntos, a conta media também o jeito de jogar, que é o mesmo no pai e no filho. */
const entreGeracoesJuntas = postosEntre(paresGeracao);
/** A herança em si: pai e filho jogados do mesmo jeito, comparados só com quem joga daquele jeito. */
const entreGeracoes = (() => {
  const grupos = ESTRATEGIAS.map((s) => paresGeracao.filter((p) => p[2] === s)).filter((g) => g.length >= 10);
  const n = grupos.reduce((s, g) => s + g.length, 0);
  return n === 0 ? entreGeracoesJuntas : grupos.reduce((s, g) => s + postosEntre(g) * g.length, 0) / n;
})();
const PERFIS_TUNEL = ['conservador', 'moderado', 'arrojado'] as const;
/** O perfil na estratégia aleatória (sorteado aos 18): mesmo jeito de jogar, só o perfil muda. */
const porPerfil = PERFIS_TUNEL.map((perfil) => {
  const ord = ordenar(vidas.filter((v) => v.estrategia === 'aleatoria' && v.perfil === perfil).map((v) => v.patrimonio));
  return { perfil, n: ord.length, p10: percentil(ord, 10), p50: percentil(ord, 50), p90: percentil(ord, 90) };
});
/**
 * Laboratório de perfis: R$ 100 mil por 30 anos em cada perfil, rebalanceados todo ano, nos mesmos anos do país
 * (as mesmas sementes para os três: só o perfil muda). Mede a troca entre risco e retorno sem o ruído da vida.
 */
const LAB = Math.max(200, JOGADORES * 6);
const laboratorio = PERFIS_TUNEL.map((perfil) => {
  const pesos = c.mundo.perfis.find((p) => p.id === perfil)!.carteira;
  const finais: number[] = [];
  for (let i = 0; i < LAB; i++) {
    const e = nascer(c, { semente: misturar(SEMENTE, 606, i), ano: ANO });
    let total = 100000;
    for (let ano = 0; ano < 30; ano++) {
      e.idade++;
      e.ano++;
      const fase = anoDoPais(e, c, [], anoDoExterior(e, c, []));
      const r = mercadoDoAno(e, c, fase.id, [], fase.cambio);
      total = ATIVOS.reduce((soma, a) => soma + total * (pesos[a] ?? 0) * (1 + (r[a] ?? 0)), 0);
    }
    finais.push(total);
  }
  const ord = ordenar(finais);
  return { perfil, p10: percentil(ord, 10), p50: percentil(ord, 50), p90: percentil(ord, 90) };
});
const [labConservador, labModerado, labArrojado] = laboratorio as [(typeof laboratorio)[number], (typeof laboratorio)[number], (typeof laboratorio)[number]];
const porOrigem = CLASSES.map((nome, classe) => {
  const vs = escolhidas.filter((x) => x.classe === classe).map((x) => x.vida);
  return { nome, n: vs.length, idade: media(vs.map((v) => v.idade)), patrimonio: percentil(ordenar(vs.map((v) => v.patrimonio)), 50), felicidade: media(vs.map((v) => v.felicidade)) };
});
const operacoesPorVida = media(vidas.map((v) => v.operacoes));
/** Quem nasce sem fortuna (da extrema pobreza à classe média): até onde dá para chegar. */
const semFortuna = (() => {
  const ord = ordenar(vidas.filter((v) => v.classeOrigem <= 3).map((v) => v.patrimonio));
  const n = Math.max(1, ord.length);
  return {
    n: ord.length,
    p50: percentil(ord, 50),
    p90: percentil(ord, 90),
    p99: percentil(ord, 99),
    max: ord.at(-1) ?? 0,
    dez: ord.filter((x) => x >= 1e7).length / n,
    cem: ord.filter((x) => x >= 1e8).length / n,
    bilhao: ord.filter((x) => x >= 1e9).length / n,
  };
})();
const fundaram = vidas.filter((v) => v.fundou).length / vidas.length;
const quebraFundadores = vidas.filter((v) => v.fundou && v.quebrou).length / Math.max(1, vidas.filter((v) => v.fundou).length);
const vendaFundadores = vidas.filter((v) => v.fundou && v.vendeu).length / Math.max(1, vidas.filter((v) => v.fundou).length);
const anosVazios = media(vidas.map((v) => v.anosVazios));
const TETO_TOQUES = 480;
/** Brincar de deus, nas vidas de fortuna dos robôs que mexem no dinheiro (a "primeira" nunca abre a folha). */
const jogadores = fortunas.filter((v) => v.estrategia !== 'primeira');
const totalDeJogadas = jogadores.reduce((s, v) => s + v.jogadas.length, 0);
const fortunaJoga = jogadores.filter((v) => v.jogadas.length > 0).length / Math.max(1, jogadores.length);
const jogadasPorVida = totalDeJogadas / Math.max(1, jogadores.length);
const jogadasComReacao = jogadores.reduce((s, v) => s + v.jogadasComReacao, 0) / Math.max(1, totalDeJogadas);
const jogadasVistas = new Set([...fortunas, ...vidas, ...escolhidas.map((x) => x.vida)].flatMap((v) => v.jogadas));
const mortesEmJogada = fortunas.filter((v) => /Lua|Marte|foguete/.test(v.causaMorte)).length;
/** Incremento 6: quem manda na empresa (todas as vidas jogadas: sorteadas, de origem escolhida e de fortuna) e o porquê. */
const todasAsVidas = [...vidas, ...escolhidas.map((x) => x.vida)];
const donosNaMorte = todasAsVidas.filter((v) => v.empresaNaMorte !== null && v.empresaNaMorte.valor >= 1e6);
const decidiramQuemManda = donosNaMorte.filter((v) => v.decidiuQuemManda).length / Math.max(1, donosNaMorte.length);
const dependenciasNaMorte = ordenar(donosNaMorte.map((v) => v.empresaNaMorte!.dependencia));
/** As jogadas na empresa existem a partir de R$ 15 milhões: é onde os dois caminhos estão abertos. */
const donosGrandes = donosNaMorte.filter((v) => v.empresaNaMorte!.valor >= 1.5e7);
const delegaram = donosGrandes.filter((v) => v.empresaNaMorte!.dependencia <= 30).length / Math.max(1, donosGrandes.length);
const centralizaram = donosGrandes.filter((v) => v.empresaNaMorte!.dependencia >= 60).length / Math.max(1, donosGrandes.length);
const perdaNaMorte = media(donosNaMorte.map((v) => v.empresaNaMorte!.perda));
const porqueVisivel = vidas.reduce((s, v) => s + v.comPorque, 0) / Math.max(1, vidas.reduce((s, v) => s + v.acontecimentos, 0));
/** Incremento 7: crises que acabam, começos que variam e uma primeira infância que pesa depois. */
const duracoesDeCrise = ordenar(vidas.flatMap((v) => v.crises));
const comecosDistintos = (1000 * new Set(vidas.map((v) => v.comeco)).size) / Math.max(1, vidas.length);
const decidemCedo = vidas.filter((v) => v.decisoesAntesDos5 >= 2).length / Math.max(1, vidas.length);
const infanciaVolta = vidas.filter((v) => v.infanciaVoltou).length / Math.max(1, vidas.length);
const porquesPorVida = media(vidas.map((v) => v.comPorque));
/** Incremento 8: o país vivo (todas as vidas jogadas: os governos de quem joga são raros nas sorteadas). */
const noGoverno = new Map<string, { anos: number; soma: Record<Estatistica, number> }>();
for (const v of todasAsVidas) {
  for (const [g, x] of Object.entries(v.porGoverno)) {
    const t = noGoverno.get(g) ?? { anos: 0, soma: Object.fromEntries(ESTATISTICAS.map((k) => [k, 0])) as Record<Estatistica, number> };
    t.anos += x.anos;
    for (const k of ESTATISTICAS) t.soma[k] += x.soma[k];
    noGoverno.set(g, t);
  }
}
const mediaNoGoverno = (g: string, k: Estatistica): number => (noGoverno.get(g)?.soma[k] ?? 0) / Math.max(1, noGoverno.get(g)?.anos ?? 0);
const blocosEleitos = c.mundo.governos.filter((g) => g.eleito);
const anosDeBlocos = blocosEleitos.reduce((s, g) => s + (noGoverno.get(g.id)?.anos ?? 0), 0);
const parteDoBloco = (g: string): number => (noGoverno.get(g)?.anos ?? 0) / Math.max(1, anosDeBlocos);
const direcoes = [
  ['pobreza menor com a frente popular que com o bloco liberal', mediaNoGoverno('frente_popular', 'pobreza') < mediaNoGoverno('bloco_liberal', 'pobreza'), `${num(mediaNoGoverno('frente_popular', 'pobreza'), 1)}% × ${num(mediaNoGoverno('bloco_liberal', 'pobreza'), 1)}%`],
  ['violência menor com a aliança da ordem que com o bloco liberal', mediaNoGoverno('alianca_da_ordem', 'violencia') < mediaNoGoverno('bloco_liberal', 'violencia'), `${num(mediaNoGoverno('alianca_da_ordem', 'violencia'), 1)} × ${num(mediaNoGoverno('bloco_liberal', 'violencia'), 1)}`],
  ['crescimento maior com o bloco liberal que com a frente popular', mediaNoGoverno('bloco_liberal', 'crescimento') > mediaNoGoverno('frente_popular', 'crescimento'), `${num(mediaNoGoverno('bloco_liberal', 'crescimento'), 2)}% × ${num(mediaNoGoverno('frente_popular', 'crescimento'), 2)}%`],
  ['dívida menor com a aliança da ordem que com o centrão', mediaNoGoverno('alianca_da_ordem', 'divida') < mediaNoGoverno('centrao', 'divida'), `${num(mediaNoGoverno('alianca_da_ordem', 'divida'), 0)}% × ${num(mediaNoGoverno('centrao', 'divida'), 0)}% do PIB`],
] as const;
const anosVividos = vidas.reduce((s, v) => s + v.idade, 0);
const viradasPor70 = (70 * vidas.reduce((s, v) => s + v.viradas, 0)) / Math.max(1, anosVividos);
const trocasPorVida = media(vidas.map((v) => v.trocasDeGoverno));
const trabalhoNoPais = vidas.reduce(
  (t, v) => ({ alto: t.alto + v.trabalho.alto, demitidoAlto: t.demitidoAlto + v.trabalho.demitidoAlto, baixo: t.baixo + v.trabalho.baixo, demitidoBaixo: t.demitidoBaixo + v.trabalho.demitidoBaixo }),
  { alto: 0, demitidoAlto: 0, baixo: 0, demitidoBaixo: 0 },
);
const demissaoAlto = trabalhoNoPais.demitidoAlto / Math.max(1, trabalhoNoPais.alto);
const demissaoBaixo = trabalhoNoPais.demitidoBaixo / Math.max(1, trabalhoNoPais.baixo);
const votosPorVida = media(vidas.map((v) => v.votos));
const votosQueElegeram = vidas.reduce((s, v) => s + v.votosQueElegeram, 0) / Math.max(1, vidas.reduce((s, v) => s + v.votos, 0));
const governosDe = (estrategia: Estrategia): NonNullable<Vida['governo']>[] => todasAsVidas.filter((v) => v.estrategia === estrategia && v.governo).map((v) => v.governo!);
/** Quanto a dívida andou por ano de governo de quem joga, pela estratégia (pontos do PIB). */
const dividaPorAno = (estrategia: Estrategia): number => {
  const gs = governosDe(estrategia);
  return gs.reduce((s, g) => s + (g.dividaFim - g.dividaInicio), 0) / Math.max(1, gs.reduce((s, g) => s + g.anos, 0));
};
const governaram = todasAsVidas.filter((v) => v.governo);
const reformaram = governaram.filter((v) => v.estrategia !== 'primeira' && v.governo!.reformas > 0).length / Math.max(1, governaram.filter((v) => v.estrategia !== 'primeira').length);
const mortesViolentas = vidas.filter((v) => v.destino.endsWith('|violencia')).length / Math.max(1, vidas.length);

// ---------------------------------------------------------------- portões

/** Linha de base de 06/10/2026 (motor da fase 1) e os portões do incremento 1. */
const BASE = { saturacaoV5: 0.945, assinaturas: 563, desvioFelicidade: 5.73, toques: 110.8 };
/** Medido no fim do incremento 1 (docs/metricas.md de 06/10/2026): a base dos portões do incremento 2. */
const BASE2 = { pontosMundo: 0.029, pobreParaRico: 0.03, ricoParaPobre: 0.03, v20: 0.959, assinaturas: 893, ms: 14.5 };
const portoes2 = [
  ['O mundo nos pontos de virada ≥ 2× (o mundo reage)', pontosMundo >= 2 * BASE2.pontosMundo, `${pct(pontosMundo)} (base ${pct(BASE2.pontosMundo)}, alvo ${pct(2 * BASE2.pontosMundo)})`],
  ['Do quintil mais pobre ao mais rico ≥ 1,5×', mob.baixoParaAlto >= 1.5 * BASE2.pobreParaRico, `${pct(mob.baixoParaAlto)} (base ${pct(BASE2.pobreParaRico)}, alvo ${pct(1.5 * BASE2.pobreParaRico)})`],
  // No incremento 3 o alvo voltou para a linha de base: a herança passa inteira e o dinheiro investido dura, como o dono pediu (docs/decisoes.md).
  ['Do quintil mais rico ao mais pobre ≥ a linha de base (era 1,5× até o incremento 2)', mob.altoParaBaixo >= BASE2.ricoParaPobre, `${pct(mob.altoParaBaixo)} (base ${pct(BASE2.ricoParaPobre)})`],
  ['Mobilidade nem determinista nem aleatória (Spearman entre 0,3 e 0,7)', mob.spearman >= 0.3 && mob.spearman <= 0.7, num(mob.spearman, 2)],
  ['Saturação V20 ≤ 95%', satV(sat, 20) <= 0.95, `${pct(satV(sat, 20))} (base ${pct(BASE2.v20)})`],
  ['Assinaturas sem regressão', assinaturas >= BASE2.assinaturas, `${num(assinaturas, 0)} (base ${BASE2.assinaturas})`],
  ['CPU por vida ≤ 30 ms', msPorVida <= 30, `${num(msPorVida, 2)} ms (base ${num(BASE2.ms, 1)} ms)`],
] as const;
/** Incremento 3 (pedidos do dono em 07/10/2026): dinastia, investir e empreender com escolha, origens extremas, sem teto de milhões e anos mais cheios. */
const portoes3 = [
  ['Herdeiro possível em ≥ 40% das vidas (a dinastia é comum, não rara)', comHerdeiro >= 0.4, pct(comHerdeiro)],
  ['Dinastias que chegam à 3ª geração ≥ 25%', chegamTerceira >= 0.25, `${pct(chegamTerceira)} (${tamanhos.length} dinastias, média de ${num(media(tamanhos), 1)} gerações)`],
  ['A herança importa sem decidir tudo (Spearman entre gerações entre 0,3 e 0,8)', entreGeracoes >= 0.3 && entreGeracoes <= 0.8, `${num(entreGeracoes, 2)} dentro de cada estratégia (${num(entreGeracoesJuntas, 2)} com as quatro juntas, que mede também o jeito de jogar; ${paresGeracao.length} heranças)`],
  [
    'O perfil importa: em 30 anos, o arrojado rende mais na mediana e perde mais no pior caso (laboratório de R$ 100 mil)',
    labArrojado.p50 > labModerado.p50 && labModerado.p50 > labConservador.p50 && labArrojado.p10 < labConservador.p10,
    `mediana ${formatarDinheiro(labConservador.p50)} / ${formatarDinheiro(labModerado.p50)} / ${formatarDinheiro(labArrojado.p50)}; p10 ${formatarDinheiro(labConservador.p10)} / ${formatarDinheiro(labModerado.p10)} / ${formatarDinheiro(labArrojado.p10)}`,
  ],
  ['Sem teto de milhões: ≥ 0,5% de quem nasce sem fortuna passa de R$ 100 milhões', semFortuna.cem >= 0.005, `${pct(semFortuna.cem, 2)} (p99 ${formatarDinheiro(semFortuna.p99)}, maior ${formatarDinheiro(semFortuna.max)})`],
  ['Bilionário feito existe e é raro: entre 0,02% e 1% de quem nasce sem fortuna', semFortuna.bilhao >= 0.0002 && semFortuna.bilhao <= 0.01, pct(semFortuna.bilhao, 2)],
  ['Empresa tem risco de verdade: quebram entre 15% e 55% de quem abre', quebraFundadores >= 0.15 && quebraFundadores <= 0.55, `${pct(quebraFundadores)} de ${pct(fundaram)} das vidas que abriram empresa`],
  ['Anos adultos sem acontecimento ≤ 20% (era 30%)', anosVazios <= 0.2, pct(anosVazios)],
  ['Saturação V20 sem regressão (≤ 95%)', satV(sat, 20) <= 0.95, pct(satV(sat, 20))],
  ['Assinaturas sem regressão (≥ 918)', assinaturas >= 918, num(assinaturas, 0)],
  ['Toques por vida ≤ 480 (três ações escolhidas por ano, cada uma em dois toques)', toques <= TETO_TOQUES, num(toques, 1)],
  ['CPU por vida ≤ 30 ms', msPorVida <= 30, `${num(msPorVida, 2)} ms`],
] as const;
/** Incremento 5 (pedido do dono em 08/10/2026): brincar de deus com bilhões e trilhões. */
const portoes5 = [
  ['Toda jogada acontece em alguma vida', jogadasVistas.size === c.jogadas.length, `${jogadasVistas.size} de ${c.jogadas.length}`],
  ['Quem nasce com fortuna brinca de deus: ≥ 60% das vidas fazem uma jogada', fortunaJoga >= 0.6, `${pct(fortunaJoga)} (${num(jogadasPorVida, 1)} jogadas por vida, ${jogadores.length} vidas)`],
  ['O mundo responde: ≥ 50% das jogadas causam um acontecimento depois', jogadasComReacao >= 0.5, `${pct(jogadasComReacao)} de ${totalDeJogadas} jogadas`],
] as const;
/** Incremento 6 (as 250 ideias do dono, 11/10/2026): quem manda na empresa e o porquê de cada acontecimento. */
const portoes6 = [
  ['Quem manda é decisão: ≥ 30% de quem morre com empresa de R$ 1 milhão mudou a dependência numa escolha', decidiramQuemManda >= 0.3, `${pct(decidiramQuemManda)} de ${donosNaMorte.length} vidas`],
  [
    'As duas histórias existem: entre quem morre com empresa de R$ 15 milhões, ≥ 10% delegou (dependência ≤ 30) e ≥ 10% centralizou (≥ 60)',
    delegaram >= 0.1 && centralizaram >= 0.1,
    `${pct(delegaram)} delegaram, ${pct(centralizaram)} centralizaram (${donosGrandes.length} vidas)`,
  ],
  ['O porquê à vista: ≥ 20% dos acontecimentos mostram a causa de um ano anterior', porqueVisivel >= 0.2, `${pct(porqueVisivel)} (${num(porquesPorVida, 1)} por vida)`],
] as const;
/** Incremento 7 (pedidos do dono em 11/10/2026): a crise que não acabava, os começos iguais e a infância sem efeito. */
const portoes7 = [
  ['Toda crise acaba: 99% duram até 8 anos', percentil(duracoesDeCrise, 99) <= 8, `mediana ${num(percentil(duracoesDeCrise, 50), 0)}, p99 ${num(percentil(duracoesDeCrise, 99), 0)}, maior ${num(duracoesDeCrise.at(-1) ?? 0, 0)} anos (${duracoesDeCrise.length} crises)`],
  ['Cada vida começa diferente: ≥ 800 começos distintos por 1.000 vidas (histórias até os 6 anos, com a escolha)', comecosDistintos >= 800, num(comecosDistintos, 0)],
  ['Decidir desde cedo: ≥ 80% das vidas têm 2 decisões ou mais antes dos 5 anos', decidemCedo >= 0.8, pct(decidemCedo)],
  ['A infância volta: ≥ 30% das vidas têm algo dos 5 aos 12 causado pelos anos até os 4', infanciaVolta >= 0.3, pct(infanciaVolta)],
] as const;
/** Incremento 8 (pedido do dono em 11/10/2026): o país vivo, com política e estatísticas que respondem a quem governa. */
const portoes8 = [
  [
    // Etapa 02: o país envelhece e a população encolhe (o IBGE projeta a queda a partir de 2042), e o PIB deixou de
    // crescer 2% para sempre; as recessões ficaram mais perto do Brasil real (o PIB caiu em 21% dos anos de 1981 a 2023).
    // Antes: normal 55–72%, recessão 7–18%, crise 1–6%. A economia aquecida (acima do potencial) ficou do tamanho de antes.
    'As fases têm o tamanho de um Brasil que envelhece: normal 45–72%, aquecida 15–30%, recessão 7–22%, crise 1–8% dos anos',
    parteFase('normal') >= 0.45 && parteFase('normal') <= 0.72 && parteFase('expansao') >= 0.15 && parteFase('expansao') <= 0.3 && parteFase('recessao') >= 0.07 && parteFase('recessao') <= 0.22 && parteFase('crise') >= 0.01 && parteFase('crise') <= 0.08,
    `${pct(parteFase('normal'))} / ${pct(parteFase('expansao'))} / ${pct(parteFase('recessao'))} / ${pct(parteFase('crise'))}`,
  ],
  ['O país não pisca: até 18 viradas de fase a cada 70 anos', viradasPor70 <= 18, num(viradasPor70, 1)],
  [
    'Os governos se alternam: cada bloco governa de 12% a 40% dos anos, com 2 trocas ou mais por vida',
    blocosEleitos.every((g) => parteDoBloco(g.id) >= 0.12 && parteDoBloco(g.id) <= 0.4) && trocasPorVida >= 2,
    `${blocosEleitos.map((g) => `${g.nome} ${pct(parteDoBloco(g.id))}`).join(', ')}; ${num(trocasPorVida, 1)} trocas por vida`,
  ],
  ['A política muda o país: as 4 direções certas', direcoes.every(([, ok]) => ok), direcoes.map(([nome, ok, valor]) => `${ok ? '✓' : '✗'} ${nome} (${valor})`).join('; ')],
  [
    'O país pesa no trabalho: com desemprego de 10,5% ou mais, a demissão é ≥ 2× mais provável do que com 6,5% ou menos',
    demissaoAlto >= 2 * demissaoBaixo,
    `${pct(demissaoAlto, 2)} contra ${pct(demissaoBaixo, 2)} por ano (${trabalhoNoPais.alto} e ${trabalhoNoPais.baixo} anos de trabalho)`,
  ],
  ['O voto aparece e conta: ≥ 1,5 voto por vida, e ≥ 25% dos votos ajudam a eleger quem ganha', votosPorVida >= 1.5 && votosQueElegeram >= 0.25, `${num(votosPorVida, 2)} votos por vida, ${pct(votosQueElegeram)} elegeram`],
  [
    'Quem governa decide: no poder, a dívida sobe mais com a populista (arriscada) do que com a responsável (cautelosa), e ≥ 80% de quem governa reforma',
    dividaPorAno('arriscada') > dividaPorAno('cautelosa') && reformaram >= 0.8 && governosDe('arriscada').length >= 10 && governosDe('cautelosa').length >= 10,
    `${num(dividaPorAno('arriscada'), 2)} × ${num(dividaPorAno('cautelosa'), 2)} pontos do PIB por ano (${governosDe('arriscada').length} e ${governosDe('cautelosa').length} governos); ${pct(reformaram)} reformaram`,
  ],
  ['A violência do país mata, e pouco: entre 0,5% e 6% das vidas', mortesViolentas >= 0.005 && mortesViolentas <= 0.06, pct(mortesViolentas, 1)],
] as const;
/** Incremento 9 (pedido do dono em 11/10/2026): o grupo de empresas, com subsidiárias, fusões e bolsa. Todas as vidas jogadas: sorteadas, de origem escolhida e de fortuna. */
const vidasDoGrupo = [...todasAsVidas, ...fortunas];
const fundadores = vidasDoGrupo.filter((v) => v.fundou || v.grupo.maxEmpresas > 0);
const emGrupo = fundadores.filter((v) => v.grupo.maxEmpresas >= 2).length / Math.max(1, fundadores.length);
const comFusao = fundadores.filter((v) => v.fusoes > 0).length / Math.max(1, fundadores.length);
const naBolsa = fundadores.filter((v) => v.bolsas > 0).length / Math.max(1, fundadores.length);
const subsidiariasDosGrupos = ordenar(fundadores.map((v) => v.grupo.maxSubsidiarias));
const maiorGrupo = subsidiariasDosGrupos.at(-1) ?? 0;
const perdasDaMesa = vidasDoGrupo.flatMap((v) => v.grupo.mesa);
const perdaDaMesa = media(perdasDaMesa);
const corr = (pares: [number, number][]): number => correlacao(pares.map((x) => x[0]), pares.map((x) => x[1]));
/** Pela ordem dos valores (I-254): meia dúzia de saltos enormes não puxa a conta. */
const corrPelaOrdem = (pares: [number, number][]): number => correlacao(postos(pares.map((x) => x[0])), postos(pares.map((x) => x[1])));
const listadas = vidasDoGrupo.flatMap((v) => v.grupo.listadas);
const fechadas = vidasDoGrupo.flatMap((v) => v.grupo.fechadas);
const corrListadas = corrPelaOrdem(listadas);
const corrFechadas = corrPelaOrdem(fechadas);
/** Laboratório do grupo: um grupo de R$ 10 bilhões que compra uma concorrente por ano (o caminho para as centenas de subsidiárias). */
const laboratorioDoGrupo = (() => {
  const e = nascer(c, { semente: misturar(SEMENTE, 909), ano: ANO });
  e.idade = 40;
  e.ano += 40;
  for (const f of ['expansao', 'recessao', 'crise']) delete e.entidades['pais']!.q[f];
  e.entidades['eu']!.n['dinheiro'] = 5e10;
  operar(e, c, { tipo: 'abrir', setor: 'tecnologia', valor: 1e10 });
  for (let ano = 1; ano <= 30; ano++) {
    if (motivoParaNaoOperar(e, c, { tipo: 'adquirir' }) === null) operar(e, c, { tipo: 'adquirir' });
    const subsidiarias = empresaDe(e)?.n['subsidiarias'] ?? 0;
    if (subsidiarias >= 100) return { anos: ano, subsidiarias };
    e.ano++;
    e.idade++;
    regraDaEmpresa(e, c, momentoTipico('normal'), []);
  }
  return { anos: Infinity, subsidiarias: empresaDe(e)?.n['subsidiarias'] ?? 0 };
})();
const portoes9 = [
  ['O grupo existe: ≥ 10% de quem tem empresa chega a ter duas ou mais de uma vez', emGrupo >= 0.1, `${pct(emGrupo)} de ${fundadores.length} vidas com empresa`],
  ['Fundir e abrir o capital acontecem: ≥ 2% de quem tem empresa funde e ≥ 2% vai para a bolsa', comFusao >= 0.02 && naBolsa >= 0.02, `${pct(comFusao)} fundiram, ${pct(naBolsa)} abriram o capital`],
  [
    'Centenas de subsidiárias são possíveis: um grupo de R$ 10 bilhões que compra uma concorrente por ano chega a 100 em até 10 anos',
    laboratorioDoGrupo.anos <= 10,
    `${Number.isFinite(laboratorioDoGrupo.anos) ? `${laboratorioDoGrupo.anos} anos` : `nunca (${laboratorioDoGrupo.subsidiarias})`}; nas vidas jogadas, o maior grupo teve ${num(maiorGrupo, 0)} (p99 ${num(percentil(subsidiariasDosGrupos, 99), 0)})`,
  ],
  ['A mesa pesa: com várias empresas dependendo de quem tem talento, cada uma perde ≥ 0,5 ponto de tração', perdaDaMesa >= 0.5, `${num(perdaDaMesa, 2)} ponto em média (${perdasDaMesa.length} empresas-ano)`],
  [
    'Na bolsa, o valor anda com o mercado: a correlação de postos do crescimento com o humor da bolsa é ≥ 0,2 maior que a das fechadas',
    corrListadas - corrFechadas >= 0.2,
    `${num(corrListadas, 2)} na bolsa (${listadas.length} empresas-ano) × ${num(corrFechadas, 2)} fechadas (${fechadas.length}); a linear, que os saltos enormes puxam: ${num(corr(listadas), 2)} × ${num(corr(fechadas), 2)}`,
  ],
] as const;
/** Incremento 10 (o roteiro: diplomacia): os países de fora, o dólar, sanções, acordos e alinhamento. Todas as vidas jogadas: sorteadas e de origem escolhida. */
const viradasRuins = todasAsVidas.reduce((s, v) => s + v.viradasRuins, 0);
const parteDeFora = todasAsVidas.reduce((s, v) => s + v.viradasDeFora, 0) / Math.max(1, viradasRuins);
const dolares = ordenar(vidas.flatMap((v) => v.fora.cambios));
const dolarP10 = percentil(dolares, 10);
const dolarP50 = percentil(dolares, 50);
const dolarP90 = percentil(dolares, 90);
const repasse = vidas.flatMap((v) => v.fora.repasse);
const inflacaoNaAlta = media(repasse.filter(([d]) => d >= 0.1).map(([, i]) => i));
const inflacaoNaQueda = media(repasse.filter(([d]) => d <= -0.1).map(([, i]) => i));
/**
 * Quanto o crescimento das empresas do setor anda por ponto de alta do dólar (a inclinação da reta). A empresa que
 * vale mais de 10 vezes o que valia um ano antes recebeu dinheiro de fora do negócio (a rede de países, um aporte):
 * uma só, 5.549 vezes maior, virava o sinal de 22 mil empresas-ano. Fica fora da reta e aparece na contagem.
 */
const SALTO_DE_FORA = 10;
const inclinacao = (setor: string): { valor: number; n: number; fora: number } => {
  const todos = todasAsVidas.flatMap((v) => v.fora.setores.filter((x) => x[0] === setor));
  const pares = todos.filter((x) => x[1] <= SALTO_DE_FORA);
  const mx = media(pares.map((x) => x[2]));
  const my = media(pares.map((x) => x[1]));
  const sxy = pares.reduce((s, x) => s + (x[2] - mx) * (x[1] - my), 0);
  const sxx = pares.reduce((s, x) => s + (x[2] - mx) ** 2, 0);
  return { valor: sxx > 0 ? sxy / sxx : 0, n: pares.length, fora: todos.length - pares.length };
};
const noAgro = inclinacao('agro');
const noComercio = inclinacao('comercio');
const comSancao = vidas.filter((v) => v.sancoes.length > 0).length / Math.max(1, vidas.length);
const comAcordo = vidas.filter((v) => v.acordos > 0).length / Math.max(1, vidas.length);
const sancoesVistas = todasAsVidas.flatMap((v) => v.sancoes);
/** Toda sanção acaba: as que a vida viu acabar em até 15 anos, entre as que acabaram e as que a vida viu passar de 15. */
const sancoesDecididas = sancoesVistas.filter((x) => x.anos !== null || x.vistos > 15);
const sancoesQueAcabam = sancoesDecididas.filter((x) => x.anos !== null && x.anos <= 15).length / Math.max(1, sancoesDecididas.length);
const duracoesDeSancao = ordenar(sancoesVistas.filter((x) => x.anos !== null).map((x) => x.anos!));
const sancoesComCausa = sancoesVistas.filter((x) => x.comCausa).length / Math.max(1, sancoesVistas.length);
const foraPorGoverno = new Map<string, { anos: number; sancoes: number; acordos: number; sancoesDaCeleste: number }>();
for (const v of todasAsVidas) {
  for (const [g, x] of Object.entries(v.fora.porGoverno)) {
    const t = foraPorGoverno.get(g) ?? { anos: 0, sancoes: 0, acordos: 0, sancoesDaCeleste: 0 };
    t.anos += x.anos;
    t.sancoes += x.sancoes;
    t.acordos += x.acordos;
    t.sancoesDaCeleste += x.sancoesDaCeleste;
    foraPorGoverno.set(g, t);
  }
}
const porAnoDe = (g: string, k: 'sancoes' | 'acordos' | 'sancoesDaCeleste'): number => (foraPorGoverno.get(g)?.[k] ?? 0) / Math.max(1, foraPorGoverno.get(g)?.anos ?? 0);
const alinhamento = [
  [
    'a OCX sanciona mais com a aliança da ordem (amiga da rival dela) que com a frente popular (amiga dela)',
    porAnoDe('alianca_da_ordem', 'sancoesDaCeleste') > porAnoDe('frente_popular', 'sancoesDaCeleste'),
    `${pct(porAnoDe('alianca_da_ordem', 'sancoesDaCeleste'), 2)} × ${pct(porAnoDe('frente_popular', 'sancoesDaCeleste'), 2)} por ano`,
  ],
  [
    'mais acordos com a fronteira aberta (bloco liberal) que fechada (aliança da ordem)',
    porAnoDe('bloco_liberal', 'acordos') > porAnoDe('alianca_da_ordem', 'acordos'),
    `${pct(porAnoDe('bloco_liberal', 'acordos'), 2)} × ${pct(porAnoDe('alianca_da_ordem', 'acordos'), 2)} por ano`,
  ],
] as const;
const governantes = governaram.filter((v) => v.estrategia !== 'primeira');
const fizeramAto = governantes.filter((v) => v.atos > 0).length / Math.max(1, governantes.length);
/**
 * Laboratório do ato lá fora: quem governa rompe com a OCX (ou faz uma visita de Estado), com o país em ordem,
 * e o mundo anda cinco anos. Mede a chance de a OCX sancionar o Brasil depois (as mesmas sementes para os dois atos).
 */
const LAB_DIPLOMATICO = Math.max(200, JOGADORES * 2);
const laboratorioDiplomatico = (acao: 'romper' | 'aproximar'): number => {
  let sancoes = 0;
  for (let i = 0; i < LAB_DIPLOMATICO; i++) {
    const e = nascer(c, { semente: misturar(SEMENTE, 1010, i), ano: ANO });
    e.idade = 50;
    e.ano += 50;
    const eu = e.entidades['eu']!;
    eu.t['cargo'] = 'presidente';
    eu.n['mandato'] = 8;
    eu.n['popularidade'] = 50;
    anoDoPais(e, c, [], anoDoExterior(e, c, []));
    operar(e, c, { tipo: 'diplomacia', parceiro: 'celeste', acao });
    for (let ano = 0; ano < 5; ano++) {
      e.ano++;
      e.idade++;
      anoDoPais(e, c, [], anoDoExterior(e, c, []));
      if (e.entidades['celeste']!.q['sancao']) {
        sancoes++;
        break;
      }
    }
  }
  return sancoes / LAB_DIPLOMATICO;
};
const sancaoDepoisDeRomper = laboratorioDiplomatico('romper');
const sancaoDepoisDaVisita = laboratorioDiplomatico('aproximar');
const portoes10 = [
  ['A crise lá fora chega aqui: ≥ 10% das viradas para recessão ou crise apontam a crise de um país de fora como causa', parteDeFora >= 0.1, `${pct(parteDeFora)} de ${viradasRuins} viradas`],
  [
    'O dólar anda e volta: p90 ≥ 1,3× o p10, com a mediana entre R$ 4 e R$ 6',
    dolarP90 >= 1.3 * dolarP10 && dolarP50 >= 4 && dolarP50 <= 6,
    `p10 R$ ${num(dolarP10, 2)} · mediana R$ ${num(dolarP50, 2)} · p90 R$ ${num(dolarP90, 2)}`,
  ],
  [
    'O dólar pesa na inflação: nos anos em que ele sobe 10% ou mais, a inflação é ≥ 1 ponto maior do que nos anos em que cai 10% ou mais',
    inflacaoNaAlta - inflacaoNaQueda >= 1,
    `${num(inflacaoNaAlta, 1)}% × ${num(inflacaoNaQueda, 1)}%`,
  ],
  [
    'O dólar divide os setores: na alta do dólar, a empresa do agro cresce mais e a do comércio menos',
    noAgro.valor > 0 && noComercio.valor < 0 && noAgro.n >= 100 && noComercio.n >= 100,
    `${num(noAgro.valor, 2)} no agro (${noAgro.n} empresas-ano) × ${num(noComercio.valor, 2)} no comércio (${noComercio.n}), por ponto de alta${noAgro.fora + noComercio.fora ? ` (fora da conta: ${noAgro.fora + noComercio.fora} com dinheiro de fora do negócio)` : ''}`,
  ],
  [
    'Sanções e acordos acontecem e acabam: sanção em 5% a 40% das vidas, acordo em ≥ 30%, e ≥ 90% das sanções acabam em até 15 anos',
    comSancao >= 0.05 && comSancao <= 0.4 && comAcordo >= 0.3 && sancoesQueAcabam >= 0.9,
    `sanção em ${pct(comSancao)}, acordo em ${pct(comAcordo)}; ${pct(sancoesQueAcabam)} das sanções acabam em até 15 anos (mediana ${num(percentil(duracoesDeSancao, 50), 0)}, p90 ${num(percentil(duracoesDeSancao, 90), 0)})`,
  ],
  [
    'Toda sanção tem um porquê: ≥ 80% apontam a decisão que esfriou a relação (a posse de um governo, a tarifa, o ato de quem governa, uma escolha)',
    sancoesComCausa >= 0.8,
    `${pct(sancoesComCausa)} de ${sancoesVistas.length} sanções`,
  ],
  ['Alinhar-se tem preço e abrir tem prêmio: as 2 direções certas', alinhamento.every(([, ok]) => ok), alinhamento.map(([nome, ok, valor]) => `${ok ? '✓' : '✗'} ${nome} (${valor})`).join('; ')],
  [
    'Quem governa decide lá fora: ≥ 50% de quem governa faz um ato, e romper traz sanção em até 5 anos em ≥ 30% dos casos, a visita de Estado em ≤ 5%',
    fizeramAto >= 0.5 && sancaoDepoisDeRomper >= 0.3 && sancaoDepoisDaVisita <= 0.05,
    `${pct(fizeramAto)} de ${governantes.length} governos; sanção depois de romper ${pct(sancaoDepoisDeRomper)}, depois da visita ${pct(sancaoDepoisDaVisita)} (laboratório de ${LAB_DIPLOMATICO} governos)`,
  ],
] as const;
/** Bloco A: o país em números no fim de cada vida (as vidas do jogador, sem as dinastias). */
const faixa = (f: (n: Vida['numeros']) => number): [number, number, number] => {
  const xs = ordenar(vidas.map((v) => f(v.numeros)));
  return [percentil(xs, 10), percentil(xs, 50), percentil(xs, 90)];
};
const idhFim = faixa((n) => n.idh);
const giniFim = faixa((n) => n.gini);
const populacaoFim = faixa((n) => n.populacao / 1e6);
const perCapitaFim = faixa((n) => n.pibPerCapita);
const HISTORIAS_DOS_NUMEROS = ['pib_recorde', 'desigualdade_no_jornal', 'idh_muito_alto', 'idh_em_queda', 'pais_envelhece'];
const vidasComHistoria = HISTORIAS_DOS_NUMEROS.map((id) => [id, vidas.filter((v) => v.eventos.includes(id)).length / Math.max(1, vidas.length)] as const);
const portoes11 = [
  [
    'Os números do país são plausíveis no fim da vida: IDH mediano entre 0,75 e 0,95, Gini mediano entre 0,42 e 0,6 e população mediana entre 150 e 230 milhões',
    idhFim[1] >= 0.75 && idhFim[1] <= 0.95 && giniFim[1] >= 0.42 && giniFim[1] <= 0.6 && populacaoFim[1] >= 150 && populacaoFim[1] <= 230,
    `IDH ${num(idhFim[1], 3)}, Gini ${num(giniFim[1], 3)}, população ${num(populacaoFim[1], 0)} milhões`,
  ],
  [
    'O país termina diferente de vida para vida: p90 − p10 ≥ 0,03 no IDH e no Gini',
    idhFim[2] - idhFim[0] >= 0.03 && giniFim[2] - giniFim[0] >= 0.03,
    `IDH ${num(idhFim[0], 3)}–${num(idhFim[2], 3)}, Gini ${num(giniFim[0], 3)}–${num(giniFim[2], 3)}`,
  ],
  [
    'Os números viram história: cada uma das 5 histórias do país em números aparece em ≥ 2% das vidas',
    vidasComHistoria.every(([, x]) => x >= 0.02),
    vidasComHistoria.map(([id, x]) => `${id} ${pct(x)}`).join(' · '),
  ],
] as const;
/** Fatia 1.2 do universo de bolso: a dívida como contrato (atraso, nome sujo, acordo, caducar, leilão). */
const comDivida = (f: (d: HistoriaDasDividas) => boolean, vs: readonly Vida[] = vidas): number => vs.filter((v) => f(v.dividas)).length / Math.max(1, vs.length);
const sujas = vidas.filter((v) => v.dividas.sujo);
/** O nome sujo pela dívida sem garantia (a que se renegocia): com acordo no meio e sem. O do financiamento acaba no leilão ou no pagamento. */
const episodiosSemGarantia = vidas.flatMap((v) => v.dividas.episodios.filter((x) => !x.financiamento));
const anosSujoCom = episodiosSemGarantia.filter((x) => x.acordo).map((x) => x.anos);
const anosSujoSem = episodiosSemGarantia.filter((x) => !x.acordo).map((x) => x.anos);
const financiaram = vidas.filter((v) => v.dividas.financiou);
const leiloados = comDivida((d) => d.leilao, financiaram);
const portoes12 = [
  ['O nome sujo acontece, mas não é a regra: entre 2% e 25% das vidas', comDivida((d) => d.sujo) >= 0.02 && comDivida((d) => d.sujo) <= 0.25, pct(comDivida((d) => d.sujo))],
  [
    'Renegociar muda a história: pela dívida sem garantia, o nome fica sujo menos tempo com acordo do que esperando (média por vez que sujou)',
    anosSujoCom.length > 0 && anosSujoSem.length > 0 && media(anosSujoCom) < media(anosSujoSem),
    `${num(media(anosSujoCom), 2)} anos com acordo (${anosSujoCom.length} vezes) × ${num(media(anosSujoSem), 2)} sem (${anosSujoSem.length} vezes; p90 ${num(percentil(ordenar(anosSujoSem), 90), 0)})`,
  ],
  [
    'Financiar tem risco, não sentença: de quem financiou, entre 1% e 25% perde o imóvel em leilão',
    leiloados >= 0.01 && leiloados <= 0.25,
    `${pct(leiloados)} de ${financiaram.length} vidas que financiaram`,
  ],
  ['Dívida atrasada caduca: acontece, e em no máximo metade das vidas com o nome sujo', sujas.length > 0 && comDivida((d) => d.caducou) > 0 && comDivida((d) => d.caducou, sujas) <= 0.5, `${pct(comDivida((d) => d.caducou))} das vidas; ${pct(comDivida((d) => d.caducou, sujas))} das sujas`],
] as const;

// ---- o Tesouro (bloco B)
const comTitulo = (vs: Vida[]): Vida[] => vs.filter((v) => v.tesouro.compras > 0);
const parteQueCompra = ESTRATEGIAS.map((x) => comTitulo(vidas.filter((v) => v.estrategia === x)).length / Math.max(1, vidas.filter((v) => v.estrategia === x).length));
const comCalote = vidas.filter((v) => v.tesouro.calotes > 0);
const perderamSemTer = todasAsVidas.filter((v) => v.tesouro.perdeuSemTer).length;
const portoesB = [
  [
    'Emprestar ao governo é escolha: alguma estratégia compra título pela folha em pelo menos 30% das vidas, e outra em menos de 5%',
    Math.max(...parteQueCompra) >= 0.3 && Math.min(...parteQueCompra) < 0.05,
    ESTRATEGIAS.map((x, i) => `${x} ${pct(parteQueCompra[i]!)}`).join(', '),
  ],
  ['O calote é raro: entre 0,2% e 5% das vidas veem um', comCalote.length / Math.max(1, vidas.length) >= 0.002 && comCalote.length / Math.max(1, vidas.length) <= 0.05, `${pct(comCalote.length / Math.max(1, vidas.length))} (${comCalote.length} vidas)`],
  ['Quem perde no calote é quem tinha a dívida: nada sai de quem joga fora dos títulos e da renda fixa', perderamSemTer === 0, `${perderamSemTer} vidas`],
] as const;

// ---- a coroa (bloco C)
const FORMAS = ['salario', 'impostos', 'taxa'] as const;
const NOME_DA_FORMA: Record<(typeof FORMAS)[number], string> = { salario: 'salário da Casa Real', impostos: 'parte dos impostos', taxa: 'taxa da coroa' };
const comCoroa = todasAsVidas.filter((v) => v.coroa.reinou);
const somaDa = (f: (v: Vida) => number): number => comCoroa.reduce((t, v) => t + f(v), 0);
const anosDaForma = (x: (typeof FORMAS)[number]): number => somaDa((v) => v.coroa.anos[x]);
const quedasPor100 = (x: (typeof FORMAS)[number]): number => (100 * somaDa((v) => v.coroa.quedas[x])) / Math.max(1, anosDaForma(x));
const ilhas = todasAsVidas.filter((v) => v.coroa.ilha !== null);
const ilhasComTaxa = ilhas.filter((v) => (v.coroa.ilha?.anosComTaxa ?? 0) >= 5);
const ilhasSemTaxa = ilhas.filter((v) => (v.coroa.ilha?.anosComTaxa ?? 0) === 0);
const mediana = (xs: number[]): number => percentil(ordenar(xs), 50);
const portoesC = [
  [
    'A taxa da coroa tem preço: por ano de coroa, ela cai mais com a taxa do que com o salário',
    anosDaForma('taxa') >= 20 && anosDaForma('salario') >= 20 && quedasPor100('taxa') > quedasPor100('salario'),
    `${num(quedasPor100('taxa'), 1)} quedas por 100 anos com a taxa (${num(anosDaForma('taxa'), 0)} anos) × ${num(quedasPor100('salario'), 1)} com o salário (${num(anosDaForma('salario'), 0)} anos)`,
  ],
  [
    'A ilha vive: a população de toda ilha andou desde a fundação, e a taxa da coroa a esvazia',
    ilhas.length > 0 && ilhas.every((v) => v.coroa.ilha!.populacao !== 2300) && (ilhasComTaxa.length === 0 || mediana(ilhasComTaxa.map((v) => v.coroa.ilha!.populacao)) < mediana(ilhasSemTaxa.map((v) => v.coroa.ilha!.populacao))),
    `${ilhas.length} ilhas; mediana de ${num(mediana(ilhasSemTaxa.map((v) => v.coroa.ilha!.populacao)), 0)} habitantes sem a taxa (${ilhasSemTaxa.length}) e ${ilhasComTaxa.length ? num(mediana(ilhasComTaxa.map((v) => v.coroa.ilha!.populacao)), 0) : '—'} com 5 anos ou mais de taxa (${ilhasComTaxa.length})`,
  ],
  ['Toda dotação tem coroa por trás: nenhum real dela para quem não reina', todasAsVidas.every((v) => Math.abs(v.coroa.dotacaoSemCoroa) < 1), `${todasAsVidas.filter((v) => Math.abs(v.coroa.dotacaoSemCoroa) >= 1).length} vidas`],
] as const;

// ---- o Estado pesquisa (bloco D)
const NIVEIS_DA_CIENCIA = ['cortada', 'regular', 'prioridade'] as const;
const gastoDaCiencia = c.mundo.politicas.find((p) => p.id === 'pesquisa')?.efeitos.gasto ?? [0, 0, 0];
const anosDaCiencia = [0, 1, 2].map((k) => vidas.reduce((t, v) => t + v.pesquisa.anos[k as 0 | 1 | 2], 0));
const andouPorAno = [0, 1, 2].map((k) => vidas.reduce((t, v) => t + v.pesquisa.variacao[k as 0 | 1 | 2], 0) / Math.max(1, anosDaCiencia[k]!));
const tecnologiaAoMorrer = ordenar(vidas.map((v) => v.pesquisa.fim));
const DESCOBERTAS_DO_TUNEL = ['cura', 'satelite', 'patente'] as const;
const descobertasDo = (x: (typeof DESCOBERTAS_DO_TUNEL)[number]): number => vidas.reduce((t, v) => t + v.pesquisa.descobertas[x], 0);
const todasAsDescobertas = DESCOBERTAS_DO_TUNEL.reduce((t, x) => t + descobertasDo(x), 0);
const comDescoberta = vidas.filter((v) => DESCOBERTAS_DO_TUNEL.some((x) => v.pesquisa.descobertas[x] > 0)).length / Math.max(1, vidas.length);
const descobertasComCausa = vidas.reduce((t, v) => t + v.pesquisa.comCausa, 0) / Math.max(1, todasAsDescobertas);
const comFuga = vidas.filter((v) => v.pesquisa.fugas > 0).length / Math.max(1, vidas.length);
const portoesD = [
  [
    'A ciência paga vira tecnologia: com a prioridade, a tecnologia do país sobe; com a ciência cortada, cai',
    anosDaCiencia[0]! >= 100 && anosDaCiencia[2]! >= 100 && andouPorAno[2]! > 0.1 && andouPorAno[0]! < -0.1,
    NIVEIS_DA_CIENCIA.map((x, k) => `${x} ${andouPorAno[k]! >= 0 ? '+' : ''}${num(andouPorAno[k]!, 2)} por ano (${num(anosDaCiencia[k]!, 0)} anos)`).join(' · '),
  ],
  [
    'O país termina diferente: a tecnologia ao morrer tem p90 − p10 ≥ 10 pontos',
    percentil(tecnologiaAoMorrer, 90) - percentil(tecnologiaAoMorrer, 10) >= 10,
    `p10 ${num(percentil(tecnologiaAoMorrer, 10), 1)} · mediana ${num(percentil(tecnologiaAoMorrer, 50), 1)} · p90 ${num(percentil(tecnologiaAoMorrer, 90), 1)}`,
  ],
  [
    'A descoberta acontece e tem porquê: em 10% a 70% das vidas, e ≥ 60% delas apontam a decisão que pôs a ciência como prioridade',
    comDescoberta >= 0.1 && comDescoberta <= 0.7 && descobertasComCausa >= 0.6,
    `${pct(comDescoberta)} das vidas; ${pct(descobertasComCausa)} de ${num(todasAsDescobertas, 0)} descobertas com a decisão de causa`,
  ],
] as const;

// ---- a defesa (bloco E)
const NIVEIS_DA_DEFESA = ['desmobilizada', 'regular', 'reforçada'] as const;
const anosDaDefesa = [0, 1, 2].map((k) => vidas.reduce((t, v) => t + v.defesa.anos[k as 0 | 1 | 2], 0));
const capacidadePorAno = [0, 1, 2].map((k) => vidas.reduce((t, v) => t + v.defesa.variacao[k as 0 | 1 | 2], 0) / Math.max(1, anosDaDefesa[k]!));
const capacidadeAoMorrer = ordenar(vidas.map((v) => v.defesa.fim));
const somaDaDefesa = (f: (v: Vida) => number): number => vidas.reduce((t, v) => t + f(v), 0);
const guerras = somaDaDefesa((v) => v.defesa.guerras);
const comGuerra = vidas.filter((v) => v.defesa.guerras > 0).length / Math.max(1, vidas.length);
const guerrasComCausa = somaDaDefesa((v) => v.defesa.comCausa) / Math.max(1, guerras);
const finsDaGuerra = { vitoria: somaDaDefesa((v) => v.defesa.fins.vitoria), derrota: somaDaDefesa((v) => v.defesa.fins.derrota), cessarFogo: somaDaDefesa((v) => v.defesa.fins.cessarFogo) };
const duracoes = vidas.flatMap((v) => v.defesa.duracoes);
const maiorGuerra = Math.max(0, ...vidas.map((v) => v.defesa.maiorDuracao));
const naGuerra = vidas.reduce((t, v) => ({ soma: t.soma + v.defesa.crescimentoNaGuerra.soma, anos: t.anos + v.defesa.crescimentoNaGuerra.anos }), { soma: 0, anos: 0 });
const naPaz = vidas.reduce((t, v) => ({ soma: t.soma + v.defesa.crescimentoNaPaz.soma, anos: t.anos + v.defesa.crescimentoNaPaz.anos }), { soma: 0, anos: 0 });
const crescimentoNaGuerra = naGuerra.soma / Math.max(1, naGuerra.anos);
const crescimentoNaPaz = naPaz.soma / Math.max(1, naPaz.anos);
const chanceNoAnoDeAmeaca = (q: 'fraco' | 'forte'): number => ameacaDoQuartel[q].guerras / Math.max(1, ameacaDoQuartel[q].anos);
const portoesE = [
  [
    'A defesa paga vira capacidade: com a defesa reforçada, a capacidade sobe; desmobilizada, cai',
    anosDaDefesa[0]! >= 100 && anosDaDefesa[2]! >= 100 && capacidadePorAno[2]! > 0.1 && capacidadePorAno[0]! < -0.1,
    NIVEIS_DA_DEFESA.map((x, k) => `${x} ${capacidadePorAno[k]! >= 0 ? '+' : ''}${num(capacidadePorAno[k]!, 2)} por ano (${num(anosDaDefesa[k]!, 0)} anos)`).join(' · '),
  ],
  [
    'A guerra é rara e tem porquê: em 0,5% a 8% das vidas, e ≥ 70% dos começos apontam a decisão que esfriou a relação',
    comGuerra >= 0.005 && comGuerra <= 0.08 && guerrasComCausa >= 0.7,
    `${pct(comGuerra)} das vidas; ${pct(guerrasComCausa)} de ${num(guerras, 0)} guerras com a decisão de causa`,
  ],
  [
    `A capacidade dissuade: nos anos de ameaça, a guerra começa mais com o quartel abaixo de ${QUARTEL_FRACO} do que acima`,
    ameacaDoQuartel.fraco.anos >= 50 && ameacaDoQuartel.forte.anos >= 50 && chanceNoAnoDeAmeaca('fraco') > chanceNoAnoDeAmeaca('forte'),
    `quartel fraco: ${pct(chanceNoAnoDeAmeaca('fraco'))} de ${num(ameacaDoQuartel.fraco.anos, 0)} anos · forte: ${pct(chanceNoAnoDeAmeaca('forte'))} de ${num(ameacaDoQuartel.forte.anos, 0)} anos`,
  ],
  [
    'A guerra custa: o crescimento nos anos de guerra fica ≥ 1,5 ponto abaixo do dos anos de paz',
    naGuerra.anos >= 30 && crescimentoNaPaz - crescimentoNaGuerra >= 1.5,
    `${num(crescimentoNaGuerra, 2)}% em ${num(naGuerra.anos, 0)} anos de guerra · ${num(crescimentoNaPaz, 2)}% nos de paz`,
  ],
  ['Toda guerra acaba: nenhuma passa do oitavo ano', maiorGuerra <= DEFESA.fim.maximo, `a mais longa: ${num(maiorGuerra, 0)} anos`],
] as const;

// ---- o poder que passa (bloco F)
/** As vidas que medem o poder: as sorteadas, as de origem escolhida (as linhagens, as fortunas) e as gerações das dinastias. */
const poderes = [...todasAsVidas.map((v) => v.poder), ...geracoes.map((g) => g.poder), ...geracoesDeLinhagem.map((g) => g.poder)];
const sucessoesDo = (quando: 'vida' | 'heranca'): { quando: string; respondeu: boolean }[] => poderes.flatMap((p) => p.sucessoes.filter((x) => x.quando === quando));
const respondidas = (l: { respondeu: boolean }[]): number => l.filter((x) => x.respondeu).length / Math.max(1, l.length);
const sucessoesEmVida = sucessoesDo('vida');
const sucessoesNaHeranca = sucessoesDo('heranca');
const herdeirosNaFila = poderes.filter((p) => p.herdeiroReinou !== null);
const herdeirosQueReinaram = herdeirosNaFila.filter((p) => p.herdeiroReinou).length / Math.max(1, herdeirosNaFila.length);
type JogadaDoPoder = 'golpe' | 'autogolpe' | 'emenda' | 'restauracao';
const JOGADAS_DO_PODER: [JogadaDoPoder, string][] = [
  ['golpe', 'Tomar o poder (liderar os quartéis ou financiar os generais)'],
  ['autogolpe', 'Fechar o Congresso (o autogolpe de quem é presidente)'],
  ['emenda', 'Mudar a Constituição para mais um mandato'],
  ['restauracao', 'Restaurar a monarquia no plebiscito'],
];
const doPoder = (k: JogadaDoPoder, ps = poderes): [number, number] => ps.reduce<[number, number]>((t, p) => [t[0] + p[k][0], t[1] + p[k][1]], [0, 0]);
const tentativasDeGolpe = doPoder('golpe')[0] + doPoder('autogolpe')[0];
const golpesQueDeram = (doPoder('golpe')[1] + doPoder('autogolpe')[1]) / Math.max(1, tentativasDeGolpe);
// ---- a rede (missão Ω1): as pessoas que passam pela vida
const redes = vidas.map((v) => v.rede);
const parteDas = (f: (r: (typeof redes)[number]) => boolean): number => redes.filter(f).length / Math.max(1, redes.length);
const somaDaRede = (f: (r: (typeof redes)[number]) => number): number => redes.reduce((t, r) => t + f(r), 0);
const comEx = parteDas((r) => r.exes > 0);
const comIrmao = parteDas((r) => r.irmaos > 0);
const pessoasPorVida = media(redes.map((r) => r.pessoas));
const entradasDaRede = media(redes.map((r) => r.entradas));
const outroPapel = { ex: somaDaRede((r) => r.exVoltou), amigo: somaDaRede((r) => r.colegaVirouAmigo), romance: somaDaRede((r) => r.romanceNoTrabalho) };
const portoesOmega1 = [
  ['A rede vive: ≥ 25% das vidas têm um ex e ≥ 60% têm um irmão', comEx >= 0.25 && comIrmao >= 0.6, `ex em ${pct(comEx)} · irmão em ${pct(comIrmao)}`],
  [
    'As pessoas da rede contam a vida: ≥ 3 entradas visíveis por vida com um irmão, um ex, o colega ou o chefe',
    entradasDaRede >= 3,
    `${num(entradasDaRede, 1)} entradas por vida, com ${num(pessoasPorVida, 1)} pessoas por vida`,
  ],
  [
    'A mesma pessoa muda de papel: o ex que volta, o colega que vira amigo e o romance do trabalho acontecem (≥ 10 vezes cada)',
    outroPapel.ex >= 10 && outroPapel.amigo >= 10 && outroPapel.romance >= 10,
    `ex que voltou ${num(outroPapel.ex, 0)} · colega que virou amigo ${num(outroPapel.amigo, 0)} · romance do trabalho ${num(outroPapel.romance, 0)}`,
  ],
] as const;
// ---- os verbos sociais (missão Ω2): as pessoas decidem, e o empréstimo entre pessoas é contrato
const pedidos = vidas.map((v) => v.pedidos);
const somaDosPedidos = (f: (p: (typeof pedidos)[number]) => number): number => pedidos.reduce((t, p) => t + f(p), 0);
const comResposta = pedidos.filter((p) => p.respostas > 0).length / Math.max(1, pedidos.length);
const respostas = somaDosPedidos((p) => p.respostas);
const parteDosSins = somaDosPedidos((p) => p.sins) / Math.max(1, respostas);
const parteComLembranca = somaDosPedidos((p) => p.comLembranca) / Math.max(1, respostas);
const emprestimos = somaDosPedidos((p) => p.pegou + p.emprestou);
const comEmprestimo = pedidos.filter((p) => p.pegou + p.emprestou > 0).length / Math.max(1, pedidos.length);
const quitados = somaDosPedidos((p) => p.quitados);
const calotes = somaDosPedidos((p) => p.calotes);
const fechados = quitados + calotes;
const portoesOmega2 = [
  [
    'A pessoa decide: ≥ 60% das vidas têm um pedido respondido por alguém, e o sim fica entre 30% e 80% das respostas',
    comResposta >= 0.6 && parteDosSins >= 0.3 && parteDosSins <= 0.8,
    `${pct(comResposta)} das vidas · ${num(respostas / Math.max(1, pedidos.length), 1)} respostas por vida · sim em ${pct(parteDosSins)}`,
  ],
  [
    'O porquê cita o passado: ≥ 25% das respostas dizem a lembrança que pesou ("…, aos 31") ou a dívida em aberto',
    parteComLembranca >= 0.25,
    `${pct(parteComLembranca)} das respostas`,
  ],
  [
    'O empréstimo entre pessoas acontece e acaba dos dois jeitos: em ≥ 10% das vidas, e dos que acabam, ≥ 50% quitados e ≥ 3% em calote',
    comEmprestimo >= 0.1 && quitados / Math.max(1, fechados) >= 0.5 && calotes / Math.max(1, fechados) >= 0.03,
    `em ${pct(comEmprestimo)} das vidas (${num(emprestimos, 0)} empréstimos: ${num(somaDosPedidos((p) => p.pegou), 0)} pegos, ${num(somaDosPedidos((p) => p.emprestou), 0)} feitos) · ${num(quitados, 0)} quitados, ${num(calotes, 0)} calotes, ${num(somaDosPedidos((p) => p.atrasos), 0)} parcelas atrasadas`,
  ],
] as const;
// ---- os projetos (missão Ω3): o que quem joga quer, e como acaba
const projetosDasVidas = vidas.map((v) => v.projetos);
const comProjeto = projetosDasVidas.filter((p) => p.comecados.length > 0).length / Math.max(1, projetosDasVidas.length);
const contar = (f: (p: (typeof projetosDasVidas)[number]) => string[]): Map<string, number> => {
  const m = new Map<string, number>();
  for (const p of projetosDasVidas) for (const id of f(p)) m.set(id, (m.get(id) ?? 0) + 1);
  return m;
};
const comecados = contar((p) => p.comecados);
const conquistados = contar((p) => p.conquistas);
const totalDe = (m: Map<string, number>): number => [...m.values()].reduce((a, b) => a + b, 0);
const fins = { conquista: totalDe(conquistados), vencido: totalDe(contar((p) => p.vencidos)), desistencia: totalDe(contar((p) => p.desistencias)), semTempo: totalDe(contar((p) => p.semTempo)) };
const acabados = fins.conquista + fins.vencido + fins.desistencia + fins.semTempo;
const idsDosProjetos = c.mundo.projetos.map((p) => p.id);
const projetosVivos = idsDosProjetos.filter((id) => (comecados.get(id) ?? 0) > 0 && (conquistados.get(id) ?? 0) > 0);
const portoesOmega3 = [
  ['Os planos existem: ≥ 40% das vidas começam um plano', comProjeto >= 0.4, `${pct(comProjeto)} das vidas · ${num(totalDe(comecados) / Math.max(1, projetosDasVidas.length), 2)} planos por vida`],
  [
    'Os planos acabam dos dois jeitos: dos que acabam, as conquistas ficam entre 20% e 80%',
    acabados > 0 && fins.conquista / acabados >= 0.2 && fins.conquista / acabados <= 0.8,
    `${num(fins.conquista, 0)} conquistas, ${num(fins.vencido, 0)} prazos vencidos, ${num(fins.desistencia, 0)} desistências, ${num(fins.semTempo, 0)} sem tempo (conquista em ${pct(fins.conquista / Math.max(1, acabados))})`,
  ],
  [
    'Todo plano acontece: cada um é começado e conquistado em alguma vida',
    projetosVivos.length === idsDosProjetos.length,
    `${projetosVivos.length} de ${idsDosProjetos.length}${projetosVivos.length < idsDosProjetos.length ? ` (faltam ${idsDosProjetos.filter((id) => !projetosVivos.includes(id)).join(', ')})` : ''}`,
  ],
] as const;
// ---- os segredos (missão Ω4): quem sabe o quê, a notícia que corre e como cada um acaba
const segredosDasVidas = vidas.map((v) => v.segredos);
const comSegredo = segredosDasVidas.filter((x) => x.nascidos.length > 0).length / Math.max(1, segredosDasVidas.length);
const nascidosPorTema = new Map<string, number>();
for (const x of segredosDasVidas) for (const id of x.nascidos) nascidosPorTema.set(id, (nascidosPorTema.get(id) ?? 0) + 1);
const chegaramPorTema = new Map<string, number>();
for (const x of segredosDasVidas) for (const id of x.chegaram) chegaramPorTema.set(id, (chegaramPorTema.get(id) ?? 0) + 1);
const somaDosSegredos = (f: (x: (typeof segredosDasVidas)[number]) => number): number => segredosDasVidas.reduce((a, x) => a + f(x), 0);
const totalDeSegredos = somaDosSegredos((x) => x.nascidos.length);
const boatos = somaDosSegredos((x) => x.boatos);
const finsDosSegredos = {
  contado: somaDosSegredos((x) => x.fins.contado.length),
  descoberto: somaDosSegredos((x) => x.fins.descoberto.length),
  confessado: somaDosSegredos((x) => x.fins.confessado.length),
  calado: somaDosSegredos((x) => x.fins.calado.length),
};
const segredosAcabados = Object.values(finsDosSegredos).reduce((a, b) => a + b, 0);
const parteDoFim = (n: number): string => pct(n / Math.max(1, segredosAcabados));
const idsDosSegredos = c.mundo.segredos.map((x) => x.id);
const temasVivos = idsDosSegredos.filter((id) => (nascidosPorTema.get(id) ?? 0) > 0 && (chegaramPorTema.get(id) ?? 0) > 0);
const portoesOmega4 = [
  ['Os segredos existem: ≥ 15% das vidas guardam um', comSegredo >= 0.15, `${pct(comSegredo)} das vidas · ${num(totalDeSegredos / Math.max(1, segredosDasVidas.length), 2)} por vida`],
  [
    'A notícia corre: um boato (alguém que soube pela boca de outro) para cada 4 segredos ou mais',
    boatos * 4 >= totalDeSegredos,
    `${num(boatos, 0)} boatos para ${num(totalDeSegredos, 0)} segredos · ${num(somaDosSegredos((x) => x.chegaram.length), 0)} chegaram a quem não devia · ${num(somaDosSegredos((x) => x.chantagens), 0)} chantagens`,
  ],
  [
    'Os segredos acabam de todo jeito: contados, descobertos, confessados e calados, cada um em ≥ 5% dos que acabam',
    segredosAcabados > 0 && Object.values(finsDosSegredos).every((n) => n / segredosAcabados >= 0.05),
    `contados ${parteDoFim(finsDosSegredos.contado)} · descobertos ${parteDoFim(finsDosSegredos.descoberto)} · confessados ${parteDoFim(finsDosSegredos.confessado)} · calados ${parteDoFim(finsDosSegredos.calado)} (de ${num(segredosAcabados, 0)})`,
  ],
  [
    'Todo segredo chega a quem não devia: cada tema nasce e é contado ao alvo em alguma vida',
    temasVivos.length === idsDosSegredos.length,
    `${temasVivos.length} de ${idsDosSegredos.length}${temasVivos.length < idsDosSegredos.length ? ` (faltam ${idsDosSegredos.filter((id) => !temasVivos.includes(id)).join(', ')})` : ''}`,
  ],
] as const;
// ---- os capítulos (missão Ω5): os arcos que a peneira reconhece no livro de cada vida
const TIPOS_DE_CAPITULO = ['plano', 'segredo', 'volta', 'calote', 'favor', 'pazes'] as const;
const capitulosDasVidas = vidas.map((v) => v.capitulos);
const comCapitulo = capitulosDasVidas.filter((k) => Object.keys(k).length > 0).length / Math.max(1, capitulosDasVidas.length);
const capitulosPorTipo = Object.fromEntries(TIPOS_DE_CAPITULO.map((t) => [t, capitulosDasVidas.reduce((a, k) => a + (k[t] ?? 0), 0)])) as Record<(typeof TIPOS_DE_CAPITULO)[number], number>;
const totalDeCapitulos = Object.values(capitulosPorTipo).reduce((a, b) => a + b, 0);
const comDoisTipos = capitulosDasVidas.filter((k) => Object.keys(k).length >= 2).length / Math.max(1, capitulosDasVidas.length);
const portoesOmega5 = [
  ['A vida tem capítulos: ≥ 50% das vidas têm um arco reconhecido no livro', comCapitulo >= 0.5, `${pct(comCapitulo)} das vidas · ${num(totalDeCapitulos / Math.max(1, capitulosDasVidas.length), 2)} por vida · ${pct(comDoisTipos)} com dois tipos ou mais`],
  [
    'Todo tipo de capítulo acontece (o plano, o segredo, a volta, o calote, o favor e as pazes)',
    TIPOS_DE_CAPITULO.every((t) => capitulosPorTipo[t] > 0),
    TIPOS_DE_CAPITULO.map((t) => `${t} ${num(capitulosPorTipo[t], 0)}`).join(' · '),
  ],
] as const;
// ---- o caminho (missão Ω6): a variedade das vidas pela estrutura causal, e o ritmo dos anos pesados
const caminhos = assinaturasPorBloco(vidas.map((v) => v.caminho));
const caminhosSemSonho = assinaturasPorBloco(vidas.map((v) => v.caminhoSemSonho));
const todosOsElos = new Set<string>();
for (const v of vidas) for (const x of v.elos) todosOsElos.add(x);
const elosPorVida = media(vidas.map((v) => v.elos.length));
const anosPesados = vidas.reduce((a, v) => a + v.anosPesados, 0);
const pesadosSeguidos = vidas.reduce((a, v) => a + v.pesadosSeguidos, 0);
const parteSeguida = pesadosSeguidos / Math.max(1, anosPesados);
/** Morar em outro país (I-23): acontece, não domina e não é obrigação. */
const foramMorar = vidas.filter((v) => v.outroPais.anos > 0);
const parteQueFoi = foramMorar.length / Math.max(1, vidas.length);
const medianaDeQuemFicou = mediana(vidas.filter((v) => v.outroPais.anos === 0).map((v) => v.patrimonio));
const acimaDeQuemFicou = foramMorar.filter((v) => v.patrimonio > medianaDeQuemFicou).length / Math.max(1, foramMorar.length);
const portoesDoOutroPais = [
  ['Morar em outro país: entre 5% e 30% das vidas', parteQueFoi >= 0.05 && parteQueFoi <= 0.3, `${pct(parteQueFoi)}, ${num(media(foramMorar.map((v) => v.outroPais.anos)), 1)} anos em média; visto negado em ${pct(vidas.filter((v) => v.outroPais.negado).length / Math.max(1, vidas.length))} das vidas`],
  ['Ir embora não é sempre melhor nem pior: de 30% a 70% de quem foi termina acima da mediana de quem ficou', acimaDeQuemFicou >= 0.3 && acimaDeQuemFicou <= 0.7, pct(acimaDeQuemFicou)],
] as const;
/** Bloco H6 (pedido do dono em 02/11): o capitalismo com rosto, a rival com dono e o gestor que propõe. */
const fundadoresH6 = vidas.filter((v) => v.fundou);
const comRosto = (f: (x: (typeof vidas)[number]['comRosto']) => boolean): number => fundadoresH6.filter((v) => f(v.comRosto)).length / Math.max(1, fundadoresH6.length);
const seguidasH6 = vidas.reduce((s, v) => s + v.comRosto.seguidas, 0);
const recusadasH6 = vidas.reduce((s, v) => s + v.comRosto.recusadas, 0);
const fracaoSeguida = seguidasH6 / Math.max(1, seguidasH6 + recusadasH6);
// Seguir não domina: entre quem respondeu a duas propostas ou mais, o patrimônio de quem mais seguiu contra o de quem mais recusou.
const responderam = vidas.filter((v) => v.comRosto.seguidas + v.comRosto.recusadas >= 2);
const seguiuMais = responderam.filter((v) => v.comRosto.seguidas > v.comRosto.recusadas).map((v) => v.patrimonio);
const recusouMais = responderam.filter((v) => v.comRosto.seguidas < v.comRosto.recusadas).map((v) => v.patrimonio);
const razaoSeguir = mediana(seguiuMais) / Math.max(1, mediana(recusouMais));
const portoesH6 = [
  ['A concorrência tem rosto: ≥ 60% de quem abre empresa conhece a rival pelo nome', comRosto((x) => x.rival) >= 0.6, pct(comRosto((x) => x.rival))],
  ['O rival que já era da vida (um ex, um amigo) existe: ≥ 1% de quem abre empresa', comRosto((x) => x.conhecido) >= 0.01, pct(comRosto((x) => x.conhecido), 2)],
  ['O gestor chega em 15% a 40% das vidas com empresa', comRosto((x) => x.gestor) >= 0.15 && comRosto((x) => x.gestor) <= 0.4, pct(comRosto((x) => x.gestor))],
  ['Das propostas do gestor, as seguidas ficam entre 30% e 70%', fracaoSeguida >= 0.3 && fracaoSeguida <= 0.7, `${pct(fracaoSeguida)} de ${seguidasH6 + recusadasH6}`],
  [
    'Seguir o gestor não domina: o patrimônio mediano de quem mais seguiu fica abaixo de 1,5 vez o de quem mais recusou',
    razaoSeguir <= 1.5,
    `${formatarDinheiro(mediana(seguiuMais))} contra ${formatarDinheiro(mediana(recusouMais))} (${seguiuMais.length} e ${recusouMais.length} vidas)`,
  ],
] as const;
/** Bloco S1 (pedido do dono em 03/11): o sonho da vida. */
const adultasS1 = vidas.filter((v) => v.idade >= 20);
const comSonho = adultasS1.filter((v) => v.sonhos.teve.length > 0).length / Math.max(1, adultasS1.length);
const acabaramS1 = vidas.reduce((s, v) => s + v.sonhos.acabaram, 0);
const realizadosS1 = vidas.flatMap((v) => v.sonhos.realizados);
const fracaoRealizada = realizadosS1.length / Math.max(1, acabaramS1);
const idsDosSonhos = [...new Set(vidas.flatMap((v) => v.sonhos.teve))].sort();
const semRealizar = idsDosSonhos.filter((id) => !realizadosS1.includes(id));
const portoesS1 = [
  ['Quase toda vida sonha: ≥ 60% das vidas que chegam aos 20 têm um sonho', comSonho >= 0.6, pct(comSonho)],
  ['O sonho não é garantido: dos sonhos que acabaram, os realizados ficam entre 10% e 70%', fracaoRealizada >= 0.1 && fracaoRealizada <= 0.7, `${pct(fracaoRealizada)} de ${acabaramS1}`],
  ['Todo sonho se realiza em alguma vida', idsDosSonhos.length > 0 && semRealizar.length === 0, semRealizar.length ? `não se realizou: ${semRealizar.join(', ')}` : `${idsDosSonhos.length} de ${idsDosSonhos.length} (${idsDosSonhos.map((id) => `${id} ${realizadosS1.filter((x) => x === id).length}`).join(', ')})`],
] as const;
/** Bloco S2 (pedido do dono em 04/11): o segundo ato do sonho. */
const somaSonhos = (f: (s: (typeof vidas)[number]['sonhos']) => number): number => vidas.reduce((t, v) => t + f(v.sonhos), 0);
const diasS2 = somaSonhos((s) => s.dias) / Math.max(1, somaSonhos((s) => s.diasPossiveis));
const depoisS2 = somaSonhos((s) => s.depois) / Math.max(1, acabaramS1);
const anos50S2 = somaSonhos((s) => s.anos50Sonho) / Math.max(1, somaSonhos((s) => s.anos50));
const portoesS2 = [
  ['O dia do sonho chega: ≥ 95% dos sonhos realizados (os que têm a cena) vivem o dia do sonho', diasS2 >= 0.95, `${pct(diasS2)} de ${somaSonhos((s) => s.diasPossiveis)}`],
  ['Depois do sonho, a pergunta: ≥ 50% dos sonhos que acabaram chegam ao "e agora?" ou ao "sonho que ficou"', depoisS2 >= 0.5, `${pct(depoisS2)} de ${acabaramS1}`],
  ['A segunda metade tem direção: ≥ 50% dos anos dos 50 em diante com um sonho de pé (eram 30%)', anos50S2 >= 0.5, pct(anos50S2)],
] as const;
/** Bloco S3 (04/11): o sonho que passa adiante, nas gerações das dinastias. */
const herdeirasS3 = geracoes.filter((g) => g.geracao > 1);
const comSonhoHerdado = herdeirasS3.filter((g) => g.sonho.herdado !== '');
const passaramS3 = geracoes.filter((g) => g.sonho.passou).length;
const portoesS3 = [
  ['O sonho passa adiante: alguma geração herdeira começa a vida com o sonho de quem veio antes (≥ 2% das herdeiras)', herdeirasS3.length > 0 && comSonhoHerdado.length / herdeirasS3.length >= 0.02, `${pct(comSonhoHerdado.length / Math.max(1, herdeirasS3.length))} de ${herdeirasS3.length} gerações herdeiras (${passaramS3} gerações passaram um sonho adiante)`],
  ['O sonho herdado se realiza em alguma vida', comSonhoHerdado.some((g) => g.sonho.veio), `${comSonhoHerdado.filter((g) => g.sonho.veio).length} de ${comSonhoHerdado.length}`],
] as const;

// S4. A oportunidade, a escolha que voltou e as histórias que o cartão pode mostrar.
const chancesS4 = vidas.filter((v) => v.eventos.some((id) => id.startsWith('sorte_grande_')));
const repetidasS4 = chancesS4.filter((v) => v.eventos.filter((id) => id.startsWith('sorte_grande_')).length > 1);
const voltasS4 = vidas.filter((v) => v.eventos.includes('a_oficina_prometida') || v.eventos.includes('o_cracha_guardado'));
const ligadasS4 = voltasS4.filter((v) => v.elos.some((elo) => /^sorte_grande_\w+>(a_oficina_prometida|o_cracha_guardado)$/.test(elo)));
const historiasS4 = vidas.filter((v) => v.historiasCausais > 0).length;
const portoesS4 = [
  ['A sorte grande aparece e chega no máximo uma vez por vida', chancesS4.length > 0 && repetidasS4.length === 0, `${chancesS4.length} vidas, ${repetidasS4.length} com repetição`],
  ['Toda volta aponta a oportunidade que a causou', voltasS4.length > 0 && ligadasS4.length === voltasS4.length, `${ligadasS4.length} de ${voltasS4.length}`],
  ['Efeito borboleta em pelo menos 80% das vidas', historiasS4 >= vidas.length * 0.8, `${pct(historiasS4 / vidas.length)} (${historiasS4} vidas)`],
] as const;

// S5. As mesmas dinastias do S3, sem contar as vidas de origem escolhida.
const familiasS5 = geracoes.filter((g) => g.neto !== null);
const certasS5 = familiasS5.filter((g) => g.neto).length;
const cantigasS5 = geracoes.filter((g) => g.eventos.includes('o_bocejo_no_fim')).length;
const bolosS5 = geracoes.filter((g) => g.eventos.includes('ate_dar_o_ponto')).length;
const aulasS5 = geracoes.filter((g) => g.eventos.includes('quem_aprendeu_ensina')).length;
const duplicadasS5 = vidas.filter((v) => v.eventos.filter((id) => id === 'netos' || id === 'o_primeiro_neto').length > 1).length;
const portoesS5 = [
  ['O primeiro neto é anunciado no máximo uma vez por vida', duplicadasS5 === 0, `${duplicadasS5} repetições em ${vidas.length} vidas`],
  ['Quem deu a notícia e herdou mantém a criança, o ano e a lembrança', certasS5 > 0 && certasS5 === familiasS5.length, `${certasS5} de ${familiasS5.length} passagens`],
  ['As duas lembranças voltam e alguém ensina o que aprendeu', cantigasS5 > 0 && bolosS5 > 0 && aulasS5 > 0, `${cantigasS5} cantigas, ${bolosS5} receitas, ${aulasS5} aulas`],
] as const;

const somaS6 = (campo: keyof Vida['receita']) => vidas.reduce((n, v) => n + v.receita[campo], 0);
const portoesS6 = [
  ['Há convites aceitos e recusados', somaS6('aceites') > 0 && somaS6('recusas') > 0, `${somaS6('aceites')} aceites, ${somaS6('recusas')} recusas`],
  ['Os filhos dão os dois destinos à receita', somaS6('bancas') > 0 && somaS6('cafes') > 0, `${somaS6('bancas')} bancas, ${somaS6('cafes')} cafés`],
  ['As iniciativas e as cobranças têm a origem, a pessoa e o intervalo corretos', somaS6('cobrancas') > 0 && somaS6('erros') === 0, `${somaS6('cobrancas')} cobranças, ${somaS6('erros')} erros`],
  ['Pedir desculpas pode dar certo ou não', somaS6('perdoes') > 0 && somaS6('semPerdao') > 0, `${somaS6('perdoes')} perdões, ${somaS6('semPerdao')} recusas`],
] as const;

/** Bloco H7 (pedido do dono em 03/11): a bolsa de verdade. */
const somaBolsa = (f: (b: (typeof vidas)[number]['bolsa']) => number): number => vidas.reduce((s, v) => s + f(v.bolsa), 0);
const ofertasH7 = somaBolsa((b) => b.ofertas);
const passaramH7 = somaBolsa((b) => b.passaram) / Math.max(1, ofertasH7);
const fracaoDeVidas = (f: (b: (typeof vidas)[number]['bolsa']) => boolean): number => vidas.filter((v) => f(v.bolsa)).length / vidas.length;
const respostasContra = [0, 1, 2].map((i) => somaBolsa((b) => b.respostas[i] ?? 0));
const portoesH7 = [
  ['A oferta hostil acontece: ≥ 0,1% das vidas tentam tomar a concorrente na bolsa', fracaoDeVidas((b) => b.ofertas > 0) >= 0.001, pct(fracaoDeVidas((b) => b.ofertas > 0), 2)],
  ['A oferta hostil nem sempre passa: das ofertas, as que passam ficam entre 30% e 85%', passaramH7 >= 0.3 && passaramH7 <= 0.85, `${pct(passaramH7)} de ${ofertasH7}`],
  [
    'Quem perde a maioria na bolsa pode perder a empresa: a oferta contra quem joga acontece (≥ 0,05% das vidas)',
    fracaoDeVidas((b) => b.contra > 0) >= 0.0005,
    `${pct(fracaoDeVidas((b) => b.contra > 0), 2)} das vidas · recomprou ${respostasContra[0]}, vendeu ${respostasContra[1]}, brigou ${respostasContra[2]}`,
  ],
  ['Emitir ações acontece: ≥ 0,2% das vidas', fracaoDeVidas((b) => b.emissoes > 0) >= 0.002, `${pct(fracaoDeVidas((b) => b.emissoes > 0), 2)} (recompras: ${somaBolsa((b) => b.recompras)})`],
] as const;
const portoesOmega6 = [
  [
    'O caminho varia mais que o destino: as assinaturas do caminho (as causas dos pontos de virada, com a escolha, os capítulos e o arco do sonho) passam as do destino',
    caminhos > destinos,
    `caminho ${num(caminhos, 0)} (sem o arco do sonho, ${num(caminhosSemSonho, 0)}) · destino ${num(destinos, 0)} por 1.000 vidas · ${num(elosPorVida, 1)} elos causais por vida, ${num(todosOsElos.size, 0)} distintos no túnel`,
  ],
  ['A vida respira: depois de um ano pesado, o seguinte também é pesado em ≤ 10% das vezes', parteSeguida <= 0.1, `${pct(parteSeguida)} de ${num(anosPesados, 0)} anos pesados`],
] as const;
const portoesF = [
  [
    'A coroa passa: toda coroa, Regime ou ilha que chega a quem joga com 18 anos ou mais tem resposta, em vida e na herança (≥ 20 casos de cada)',
    sucessoesEmVida.length >= 20 && sucessoesNaHeranca.length >= 20 && respondidas(sucessoesEmVida) === 1 && respondidas(sucessoesNaHeranca) === 1,
    `em vida ${pct(respondidas(sucessoesEmVida))} de ${num(sucessoesEmVida.length, 0)} · na herança ${pct(respondidas(sucessoesNaHeranca))} de ${num(sucessoesNaHeranca.length, 0)}`,
  ],
  [
    'O poder se toma, e é aposta: golpes e autogolpes são tentados (≥ 20 vezes) e dão certo em 15% a 85% das tentativas',
    tentativasDeGolpe >= 20 && golpesQueDeram >= 0.15 && golpesQueDeram <= 0.85,
    `${num(tentativasDeGolpe, 0)} tentativas, ${pct(golpesQueDeram)} deram certo`,
  ],
] as const;

// ---- o ano em etapas (fatia 1.3)
const CPU_DA_FATIA_12 = 43.74;
const cpuEtapa = (id: IdEtapa): number => cpuDaEtapa.get(id)! / Math.max(1, vidasDaAmostraCpu.length);
const cpuDasEtapas = ETAPAS_DO_ANO.reduce((t, x) => t + cpuEtapa(x.id), 0);
const kbEtapa = (id: IdEtapa): number => bytesDaEtapa.get(id)! / Math.max(1, saves.length) / 1024;
const savesOrdenados = ordenar(saves.map((x) => x.total));
const maiorSave = savesOrdenados.at(-1) ?? 0;
const parteDoLivro = saves.reduce((t, x) => t + x.livro, 0) / Math.max(1, saves.reduce((t, x) => t + x.total, 0));
const portoes13 = [
  ['O save de uma vida cabe no orçamento: o maior da amostra ≤ 1 MB', maiorSave <= 1024 * 1024, `${num(maiorSave / 1024, 0)} KB (mediana ${num(percentil(savesOrdenados, 50) / 1024, 0)} KB, ${saves.length} vidas)`],
  ['A CPU por vida não passa de +10% da fatia 1.2 sem decisão registrada', msPorVida <= CPU_DA_FATIA_12 * 1.1, `${num(msPorVida, 2)} ms (base ${num(CPU_DA_FATIA_12, 2)} ms, teto ${num(CPU_DA_FATIA_12 * 1.1, 2)} ms)`],
] as const;

const portoes = [
  ['Saturação V5 ≤ 80%', satV(sat, 5) <= 0.8, `${pct(satV(sat, 5))} (base ${pct(BASE.saturacaoV5)})`],
  ['Assinaturas ≥ 1,5× a linha de base', assinaturas >= 1.5 * BASE.assinaturas, `${num(assinaturas, 0)} (base ${BASE.assinaturas}, alvo ${num(1.5 * BASE.assinaturas, 0)})`],
  ['Desvio da felicidade ≥ 1,3× a linha de base', desvioFelicidade >= 1.3 * BASE.desvioFelicidade, `${num(desvioFelicidade, 2)} (base ${num(BASE.desvioFelicidade, 2)}, alvo ${num(1.3 * BASE.desvioFelicidade, 2)})`],
  ['Toques por vida ≤ 480 (subiu no incremento 4: três ações escolhidas por ano)', toques <= TETO_TOQUES, `${num(toques)} (base ${num(BASE.toques)}, teto ${TETO_TOQUES})`],
] as const;

// ---- os filhos (fatia 1.4a)
const filhosApagados = todasAsVidas.filter((v) => v.filhos !== v.filhosNoEstado).map((v) => `teve ${v.filhos}, ficaram ${v.filhosNoEstado}`);
const comFilhos = vidas.filter((v) => v.filhos > 0);
const parteCom = (n: number): number => vidas.filter((v) => v.filhos === n).length / Math.max(1, vidas.length);
const doisOuMais = vidas.filter((v) => v.filhos >= 2).length / Math.max(1, vidas.length);
const herdeirosComIrmaos = vidas.filter((v) => v.herdeiroComIrmaos).length / Math.max(1, vidas.filter((v) => v.herdeiro).length);
const portoes14 = [
  ['Família de mais de um filho acontece, sem virar regra: entre 5% e 60% das vidas', doisOuMais >= 0.05 && doisOuMais <= 0.6, pct(doisOuMais)],
  ['Herança dividida entre irmãos acontece: de quem tem filho para continuar, entre 5% e 70% tem irmãos', herdeirosComIrmaos >= 0.05 && herdeirosComIrmaos <= 0.7, pct(herdeirosComIrmaos)],
] as const;

const contasErradas = vidas.reduce((s, v) => s + v.contasErradas, 0);
const entradasConferidas = vidas.reduce((s, v) => s + v.entradasConferidas, 0);
const dividasErradas = todasAsVidas.reduce((s, v) => s + v.dividasErradas, 0) + dividasNasDinastias;
const entradasDasDividas = todasAsVidas.reduce((s, v) => s + v.entradasConferidas, 0) + entradasNasDinastias;
const invariantesQuebrados = todasAsVidas.reduce((s, v) => s + v.invariantes, 0) + invariantesNasDinastias;
const anosConferidos = todasAsVidas.reduce((s, v) => s + v.idade, 0);
const metas = [
  [
    'Zero storylets mortos',
    impossiveis.length === 0,
    `${impossiveis.length} mortos${alcancadas.size ? `; aviso: ${alcancadas.size} não apareceram nesta rodada, mas uma vida jogada do começo chega: ${avisoDasAlcancadas}` : ''}`,
  ],
  [
    'O estado é íntegro depois de cada ano: números finitos e nos limites, o dinheiro do mundo somando zero, as dívidas nos contratos, o tempo e a família coerentes, a clientela dentro do mercado (missão AAA)',
    invariantesQuebrados === 0,
    invariantesQuebrados === 0
      ? `0 problemas em ${num(anosConferidos, 0)} anos (as vidas sorteadas e as de origem escolhida), mais as gerações das dinastias`
      : `${invariantesQuebrados} problemas; ex.: ${todasAsVidas.find((v) => v.exemploDeInvariante)?.exemploDeInvariante ?? exemploDeInvarianteNasDinastias}`,
  ],
  [
    'Todo real tem contraparte: as contas fecham em toda entrada (fatia 1.1)',
    contasErradas === 0,
    contasErradas === 0
      ? `0 problemas em ${num(entradasConferidas, 0)} entradas`
      : `${contasErradas} problemas; ex.: ${vidas.find((v) => v.exemploDeConta)?.exemploDeConta ?? ''}`,
  ],
  [
    'Toda dívida tem credor: o que se deve é o que o banco tem a receber, em toda entrada (fatia 1.2)',
    dividasErradas === 0,
    dividasErradas === 0
      ? `0 problemas em ${num(entradasDasDividas, 0)} entradas (as vidas sorteadas, as de origem escolhida e as gerações das dinastias)`
      : `${dividasErradas} problemas; ex.: ${todasAsVidas.find((v) => v.exemploDeDivida)?.exemploDeDivida ?? exemploNasDinastias}`,
  ],
  [
    'Nenhum filho apaga outro: os filhos que a vida teve estão todos no estado (fatia 1.4a)',
    filhosApagados.length === 0,
    filhosApagados.length === 0 ? `0 em ${num(todasAsVidas.length, 0)} vidas` : `${filhosApagados.length} vidas; ex.: ${filhosApagados[0]}`,
  ],
  ['Nenhuma história barrada pelo portão (sem causa, com quem não existe ou já morreu)', barradas.length === 0, barradas.length === 0 ? 'nenhuma' : `${barradas.length}: ${[...new Set(barradas)].slice(0, 5).join('; ')}`],
  [
    'Cada coisa tem o seu ano: quem nasce em 1822, 1872, 1900, 1940, 1970 ou 1990 não lê nada que ainda não existia (I-296)',
    foraDoTempo.length === 0,
    foraDoTempo.length === 0 ? `0 em ${num(antigas.length, 0)} vidas` : `${foraDoTempo.length}; ex.: ${[...new Set(foraDoTempo)].slice(0, 6).join(' · ')}`,
  ],
  ['Nenhum robô de tensão nem jogador extremo quebra uma lei (I-317)', leisQuebradas.length === 0, leisQuebradas.length === 0 ? `0 em ${num(tensoes.reduce((t, x) => t + x.rodadas, 0), 0)} tentativas de ${tensoes.length} robôs` : `${leisQuebradas.length}; ex.: ${leisQuebradas[0]}`],
  ['O passado também é íntegro: contas, dívidas, invariantes e portão nas vidas que nascem antes de hoje', problemasDeAntes.length === 0, problemasDeAntes.length === 0 ? `0 em ${num(antigas.length, 0)} vidas` : `${problemasDeAntes.length}; ex.: ${problemasDeAntes[0]}`],
  ['Nenhum storylet não-repetível repetido na mesma vida', duplicados.length === 0, `${duplicados.length} repetições`],
  ['Nenhuma estratégia fixa domina', dominantes.length === 0, dominantes.length ? `domina: ${dominantes.join(', ')}` : 'nenhuma domina'],
] as const;

// ---------------------------------------------------------------- relatório

const idades = ordenar(vidas.map((v) => v.idade));
const felicidades = ordenar(vidas.map((v) => v.felicidade));
const cadeias = listarCadeias(c).filter((x) => x.anosMin >= 3);
const escolhas = c.storylets.reduce((s, ev) => s + (ev.escolhas?.length ?? 0), 0);
const porTipo = (t: string): number => c.storylets.filter((s) => tipoDe(s) === t).length;

const linhas: string[] = [];
const l = (s = ''): void => void linhas.push(s);
l('# Métricas do túnel de vento');
l();
l('Gerado por `npm run tunel`. Não edite à mão: rode o túnel e faça commit do resultado.');
l();
l(
  `**${vidas.length.toLocaleString('pt-BR')} vidas** (${ESTRATEGIAS.length} estratégias × ${JOGADORES} jogadores × ${VIDAS_POR_JOGADOR} vidas seguidas, com memória entre vidas) · semente ${SEMENTE} · ` +
    `conteúdo: ${porTipo('evento')} eventos, ${porTipo('npc')} de personagens, ${porTipo('acao')} ações, ${escolhas} escolhas, ${c.linhas.length} linhas, ${new Set(cadeias.map((x) => `${x.de}→${x.para}`)).size} cadeias de 3+ anos.`,
);
l();
l('## Metas permanentes');
l();
l('| Meta | Situação | Detalhe |');
l('|---|---|---|');
for (const [nome, ok, detalhe] of metas) l(`| ${nome} | ${ok ? '✅' : '❌'} | ${detalhe} |`);
l();
l('## O dinheiro de uma vida, por contraparte (fatia 1.1)');
l();
l('De quem veio e para quem foi o dinheiro de quem joga na vida inteira, pelo extrato do livro: a mediana entre as vidas que tiveram o fluxo (positivo entrou). Os 16 fluxos mais comuns.');
l();
l('| Fluxo | Contraparte | Vidas com ele | Mediana por vida |');
l('|---|---|---|---|');
{
  const CONTAS: Record<string, string> = {
    mercado: 'o mercado',
    tesouro: 'o governo',
    banco: 'o banco',
    parentes: 'os parentes',
    reavaliacao: 'os preços',
    mae: 'a mãe',
    pai: 'o pai',
    avo: 'a avó ou o avô',
    amor: 'o par',
    filho: 'o filho',
    amigo: 'o amigo',
    paixao: 'a paixão',
  };
  const porFluxo = new Map<string, number[]>();
  for (const v of vidas) {
    for (const x of v.extrato) {
      const k = `${x.rotulo}|${CONTAS[x.contraparte] ?? (/^empresa\d*$/.test(x.contraparte) ? 'a empresa' : /^bem/.test(x.contraparte) ? 'um bem' : x.contraparte)}`;
      const lista = porFluxo.get(k) ?? [];
      lista.push(x.valor);
      porFluxo.set(k, lista);
    }
  }
  const ordem = [...porFluxo.entries()].sort((a, b) => b[1].length - a[1].length || (a[0] < b[0] ? -1 : 1)).slice(0, 16);
  for (const [k, xs] of ordem) {
    const [rotulo, quem] = k.split('|');
    l(`| ${rotulo} | ${quem} | ${pct(xs.length / vidas.length)} | ${formatarDinheiro(percentil(ordenar(xs), 50))} |`);
  }
}
l();
l('## As dívidas como contrato (fatia 1.2)');
l();
l('Toda dívida de quem joga é um contrato com o banco: o cheque especial, o empréstimo de uma escolha, o financiamento (com o imóvel em garantia) e o acordo de uma renegociação. Por estratégia, nas vidas sorteadas:');
l();
l('| Estratégia | Financiou | Nome sujo | Anos sujo (mediana, entre as sujas) | Acordo | Caducou | Leilão | Nome limpo de novo |');
l('|---|---|---|---|---|---|---|---|');
for (const estrategia of ESTRATEGIAS) {
  const vs = vidas.filter((v) => v.estrategia === estrategia);
  const anosSujo = ordenar(vs.filter((v) => v.dividas.sujo).map((v) => v.dividas.anosSujo));
  l(
    `| ${estrategia} | ${pct(comDivida((d) => d.financiou, vs))} | ${pct(comDivida((d) => d.sujo, vs))} | ${anosSujo.length ? num(percentil(anosSujo, 50), 1) : '—'} | ${pct(comDivida((d) => d.acordo, vs))} | ${pct(comDivida((d) => d.caducou, vs))} | ${pct(comDivida((d) => d.leilao, vs))} | ${pct(comDivida((d) => d.limpou, vs))} |`,
  );
}
l();
l('| Portão | Situação | Valor |');
l('|---|---|---|');
for (const [nome, ok, detalhe] of portoes12) l(`| ${nome} | ${ok ? '✅' : '❌'} | ${detalhe} |`);
l();
l('## Morar em outro país (I-23)');
l();
l('| Portão | Passa | Valor |');
l('|---|---|---|');
for (const [nome, ok, detalhe] of portoesDoOutroPais) l(`| ${nome} | ${ok ? '✅' : '❌'} | ${detalhe} |`);
l();
l('## O Tesouro (bloco B)');
l();
l(
  'Quem joga empresta ao governo comprando título: a taxa fica travada na compra, o cupom cai na conta todo ano (o tesouro paga), o valor volta no vencimento e vender antes é pelo preço do dia. ' +
    'Com a dívida acima de 100% do PIB, numa recessão ou numa crise, o governo pode dar calote: quem tinha título e renda fixa perde. Por estratégia, nas vidas sorteadas:',
);
l();
l('| Estratégia | Comprou pela folha | Compras (média de quem comprou) | Ganhou título numa história | Cupons na vida (mediana de quem teve título) | Venceram | Vendeu antes (com lucro) | Viu um calote | Perdeu no calote (mediana de quem perdeu) |');
l('|---|---|---|---|---|---|---|---|---|');
for (const estrategia of ESTRATEGIAS) {
  const vs = vidas.filter((v) => v.estrategia === estrategia);
  const compraram = comTitulo(vs);
  const tiveram = vs.filter((v) => v.tesouro.compras + v.tesouro.deHistorias > 0);
  const soma = (f: (v: Vida) => number, lista: Vida[]): number => lista.reduce((t, v) => t + f(v), 0);
  const perderam = ordenar(vs.filter((v) => v.tesouro.perdaNoCalote >= 1).map((v) => v.tesouro.perdaNoCalote));
  l(
    `| ${estrategia} | ${pct(compraram.length / Math.max(1, vs.length))} | ${compraram.length ? num(soma((v) => v.tesouro.compras, compraram) / compraram.length, 1) : '—'} | ` +
      `${pct(vs.filter((v) => v.tesouro.deHistorias > 0).length / Math.max(1, vs.length))} | ` +
      `${tiveram.length ? formatarDinheiro(percentil(ordenar(tiveram.map((v) => v.tesouro.cupons)), 50)) : '—'} | ${num(soma((v) => v.tesouro.vencimentos, vs), 0)} | ` +
      `${num(soma((v) => v.tesouro.vendas, vs), 0)} (${num(soma((v) => v.tesouro.vendasComLucro, vs), 0)}) | ${pct(vs.filter((v) => v.tesouro.calotes > 0).length / Math.max(1, vs.length))} | ` +
      `${perderam.length ? `${formatarDinheiro(percentil(perderam, 50))} (${perderam.length} vidas)` : '—'} |`,
  );
}
l();
l('| Portão | Situação | Valor |');
l('|---|---|---|');
for (const [nome, ok, detalhe] of portoesB) l(`| ${nome} | ${ok ? '✅' : '❌'} | ${detalhe} |`);
l();
l('## A coroa (bloco C)');
l();
l(
  `Quem tem coroa (o monarca do Brasil e quem é soberano da ilha que fundou) escolhe como ela recebe: o salário da Casa Real, uma parte dos impostos ou a taxa da coroa. ` +
    `A dotação é a renda de quem reina, paga pelo tesouro ou pela ilha, e a aprovação anda para mais baixo com a parte dos impostos e mais ainda com a taxa. ${comCoroa.length} vidas tiveram coroa (todas as vidas do túnel, com as de origem escolhida e as dinastias):`,
);
l();
l('| Forma | Anos de coroa | Dotação por ano (média) | Quedas por 100 anos |');
l('|---|---|---|---|');
for (const x of FORMAS) l(`| ${NOME_DA_FORMA[x]} | ${num(anosDaForma(x), 0)} | ${formatarDinheiro(somaDa((v) => v.coroa.dotacao[x]) / Math.max(1, anosDaForma(x)))} | ${num(quedasPor100(x), 1)} |`);
l();
l(`A ilha: ${ilhas.length} vidas fundaram ou herdaram uma. População no fim: p10 ${num(percentil(ordenar(ilhas.map((v) => v.coroa.ilha!.populacao)), 10), 0)}, mediana ${num(mediana(ilhas.map((v) => v.coroa.ilha!.populacao)), 0)}, p90 ${num(percentil(ordenar(ilhas.map((v) => v.coroa.ilha!.populacao)), 90), 0)}.`);
l();
l('| Portão | Situação | Valor |');
l('|---|---|---|');
for (const [nome, ok, detalhe] of portoesC) l(`| ${nome} | ${ok ? '✅' : '❌'} | ${detalhe} |`);
l();
l('## O Estado pesquisa (bloco D)');
l();
l(
  `Quem governa decide quanto do orçamento vai para a ciência: cortada, regular ou prioridade (de ${num(PESQUISA.base + gastoDaCiencia[0], 1)}% a ${num(PESQUISA.base + gastoDaCiencia[2], 1)}% do PIB, pagos pelo Tesouro). ` +
    'A tecnologia do país anda devagar para onde a ciência e a escola levam e volta como crescimento, saúde pública e tração das empresas. Nas vidas sorteadas:',
);
l();
l('| Ciência | Anos | A tecnologia por ano |');
l('|---|---|---|');
NIVEIS_DA_CIENCIA.forEach((x, k) => l(`| ${x} | ${num(anosDaCiencia[k]!, 0)} | ${andouPorAno[k]! >= 0 ? '+' : ''}${num(andouPorAno[k]!, 2)} |`));
l();
l(
  `A tecnologia ao morrer: p10 ${num(percentil(tecnologiaAoMorrer, 10), 1)}, mediana ${num(percentil(tecnologiaAoMorrer, 50), 1)}, p90 ${num(percentil(tecnologiaAoMorrer, 90), 1)}. ` +
    `Descobertas por 100 vidas: a cura ${num((100 * descobertasDo('cura')) / Math.max(1, vidas.length), 1)}, o satélite ${num((100 * descobertasDo('satelite')) / Math.max(1, vidas.length), 1)}, a patente ${num((100 * descobertasDo('patente')) / Math.max(1, vidas.length), 1)}; ` +
    `${pct(comDescoberta)} das vidas veem uma. A fuga de cérebros: ${pct(comFuga)} das vidas.`,
);
l();
l('| Portão | Situação | Valor |');
l('|---|---|---|');
for (const [nome, ok, detalhe] of portoesD) l(`| ${nome} | ${ok ? '✅' : '❌'} | ${detalhe} |`);
l();
l('## A defesa (bloco E)');
l();
l(
  'Quem governa decide a defesa (desmobilizada, regular ou reforçada) e encomenda sistemas de armamento, que vão para a dívida na hora e somam à capacidade quando chegam. ' +
    `A capacidade das Forças Armadas dissuade: com um país que sanciona e anda frio, a guerra pode começar, e a chance dobra a cada ${DEFESA.guerra.dobra} pontos abaixo de 50. Nas vidas sorteadas:`,
);
l();
l('| Defesa | Anos | A capacidade por ano |');
l('|---|---|---|');
NIVEIS_DA_DEFESA.forEach((x, k) => l(`| ${x} | ${num(anosDaDefesa[k]!, 0)} | ${capacidadePorAno[k]! >= 0 ? '+' : ''}${num(capacidadePorAno[k]!, 2)} |`));
l();
l(
  `A capacidade ao morrer: p10 ${num(percentil(capacidadeAoMorrer, 10), 1)}, mediana ${num(percentil(capacidadeAoMorrer, 50), 1)}, p90 ${num(percentil(capacidadeAoMorrer, 90), 1)}. ` +
    `Encomendas por 100 vidas: ${num((100 * somaDaDefesa((v) => v.defesa.encomendas)) / Math.max(1, vidas.length), 1)} (${num(somaDaDefesa((v) => v.defesa.entregas), 0)} entregas). ` +
    `Guerras por 100 vidas: ${num((100 * guerras) / Math.max(1, vidas.length), 1)}, em ${pct(comGuerra)} das vidas; acabaram em vitória ${num(finsDaGuerra.vitoria, 0)}, derrota ${num(finsDaGuerra.derrota, 0)} e cessar-fogo ${num(finsDaGuerra.cessarFogo, 0)}, ` +
    `com ${duracoes.length ? num(duracoes.reduce((t, x) => t + x, 0) / duracoes.length, 1) : '—'} anos em média. Pedidos de paz: ${num(somaDaDefesa((v) => v.defesa.pedidosDePaz), 0)}; convocações: ${num(somaDaDefesa((v) => v.defesa.convocacoes), 0)}; ` +
    `${pct(vidas.filter((v) => v.defesa.veterano).length / Math.max(1, vidas.length))} das vidas voltaram da guerra com a marca.`,
);
l();
l('| Portão | Situação | Valor |');
l('|---|---|---|');
for (const [nome, ok, detalhe] of portoesE) l(`| ${nome} | ${ok ? '✅' : '❌'} | ${detalhe} |`);
l();
l('## O poder que passa (bloco F)');
l();
l(
  'A coroa, o Regime e a ilha passam a quem continua a história: em vida (o pai ou a mãe que reinava morre) e na herança (seja quem for que herde), agora ou aos 18, ' +
    'e quem governava espera a resposta, sem interregno. Quem tem cargo vive dele, e o poder também se toma: o golpe, o autogolpe, a emenda e a coroa restaurada. ' +
    `Nas vidas sorteadas, nas de origem escolhida e nas gerações das dinastias (com ${num(LINHAGENS_DE_COROA.length * ESTRATEGIAS.length * DINASTIAS_DE_LINHAGEM, 0)} dinastias que nascem na família real ou no Regime):`,
);
l();
l(
  `Sucessões que chegaram a quem tinha 18 anos ou mais: ${num(sucessoesEmVida.length, 0)} em vida (${pct(respondidas(sucessoesEmVida))} com resposta) e ${num(sucessoesNaHeranca.length, 0)} na herança (${pct(respondidas(sucessoesNaHeranca))}). ` +
    `De ${num(herdeirosNaFila.length, 0)} herdeiros que começaram na fila, ${pct(herdeirosQueReinaram)} reinaram.`,
);
l();
l('| Jogada | Tentativas | Deram certo | Por estratégia (tentativas nas vidas sorteadas) |');
l('|---|---|---|---|');
for (const [k, nome] of JOGADAS_DO_PODER) {
  const [n, ok] = doPoder(k);
  const porEstrategia = ESTRATEGIAS.map((x) => `${x} ${num(doPoder(k, vidas.filter((v) => v.estrategia === x).map((v) => v.poder))[0], 0)}`).join(' · ');
  l(`| ${nome} | ${num(n, 0)} | ${n > 0 ? pct(ok / n) : '—'} | ${porEstrategia} |`);
}
l();
l('| Portão | Situação | Valor |');
l('|---|---|---|');
for (const [nome, ok, detalhe] of portoesF) l(`| ${nome} | ${ok ? '✅' : '❌'} | ${detalhe} |`);
l();
l('## A rede (missão Ω1)');
l();
l(
  `As pessoas passam a ter identidade: o amor que vai embora vira ex, os irmãos nascem e vivem ao fundo, o colega e o chefe vêm com o trabalho (\`docs/auditoria-omega.md\`). ` +
    `Nas vidas sorteadas, cada vida tem em média ${num(pessoasPorVida, 1)} pessoas diferentes, ${num(media(redes.map((r) => r.exes)), 2)} ex, ${num(media(redes.map((r) => r.irmaos)), 2)} irmãos (${num(media(redes.map((r) => r.irmaosNovos)), 2)} nascidos depois de quem joga) e ${num(media(redes.map((r) => r.doTrabalho)), 2)} pessoas do trabalho.`,
);
l();
l('| Portão | Situação | Valor |');
l('|---|---|---|');
for (const [nome, ok, detalhe] of portoesOmega1) l(`| ${nome} | ${ok ? '✅' : '❌'} | ${detalhe} |`);
l();
l('## Os verbos sociais (missão Ω2)');
l();
l(
  `Quando a resposta é de uma pessoa, ela decide pelo estado e pela memória dela e diz por quê (\`decisao.ts\`); o empréstimo entre pessoas é uma promissória, com parcela, atraso, quitação e calote (\`promissorias.ts\`). ` +
    `Nas vidas sorteadas: ${num(respostas / Math.max(1, pedidos.length), 1)} respostas por vida, sim em ${pct(parteDosSins)}, e ${pct(parteComLembranca)} delas com o porquê apontando um ano anterior.`,
);
l();
l('| Portão | Situação | Valor |');
l('|---|---|---|');
for (const [nome, ok, detalhe] of portoesOmega2) l(`| ${nome} | ${ok ? '✅' : '❌'} | ${detalhe} |`);
l();
l('## Os projetos (missão Ω3)');
l();
l(
  `Quem joga declara o que quer da vida; as etapas são condições do estado, e o fim vai para o livro com o começo de causa (\`projetos.ts\`). ` +
    `Por projeto, começados / conquistados: ${idsDosProjetos.map((id) => `${id} ${num(comecados.get(id) ?? 0, 0)} / ${num(conquistados.get(id) ?? 0, 0)}`).join(' · ')}.`,
);
l();
l('| Portão | Situação | Valor |');
l('|---|---|---|');
for (const [nome, ok, detalhe] of portoesOmega3) l(`| ${nome} | ${ok ? '✅' : '❌'} | ${detalhe} |`);
l();
l('## Os segredos (missão Ω4)');
l();
l(
  `Quem joga esconde coisas de alguém; quem sabe pode contar pelos círculos (a família e o par, os amigos, os ex, o trabalho), e a notícia que chega ao alvo vira revelação, com quem contou e a causa (\`segredos.ts\`). ` +
    `Por tema, nascidos / contados ao alvo: ${idsDosSegredos.map((id) => `${id} ${num(nascidosPorTema.get(id) ?? 0, 0)} / ${num(chegaramPorTema.get(id) ?? 0, 0)}`).join(' · ')}.`,
);
l();
l('| Portão | Situação | Valor |');
l('|---|---|---|');
for (const [nome, ok, detalhe] of portoesOmega4) l(`| ${nome} | ${ok ? '✅' : '❌'} | ${detalhe} |`);
l();
l('## Os capítulos (missão Ω5)');
l();
l('A peneira lê o livro de cada vida e reconhece os arcos com começo e fim, que a linha do tempo e o cartão mostram (`capitulos.ts`).');
l();
l('| Portão | Situação | Valor |');
l('|---|---|---|');
for (const [nome, ok, detalhe] of portoesOmega5) l(`| ${nome} | ${ok ? '✅' : '❌'} | ${detalhe} |`);
l();
l('## O caminho e o ritmo (missão Ω6)');
l();
l('A variedade das vidas medida pela estrutura causal (as causas dos pontos de virada e os capítulos, ao lado da assinatura do destino), os elos de causa distintos e o ritmo: depois de um ano pesado, as histórias leves ganham a vez (`diretor.ts › ritmoDoAno`).');
l();
l('| Portão | Situação | Valor |');
l('|---|---|---|');
for (const [nome, ok, detalhe] of portoesOmega6) l(`| ${nome} | ${ok ? '✅' : '❌'} | ${detalhe} |`);
l();
l('## O capitalismo com rosto (bloco H6)');
l();
l(`A concorrente da empresa que quem joga cuida de perto tem nome e dono, e o gestor que chega com a empresa grande propõe a jogada do ano pelo jeito dele (diretoria.ts). Avisos do gestor que tinha razão: ${vidas.reduce((s, v) => s + v.comRosto.avisos, 0)}; gestores que foram para a concorrência: ${vidas.reduce((s, v) => s + v.comRosto.saidas, 0)}.`);
l();
l('| Portão | Situação | Valor |');
l('|---|---|---|');
for (const [nome, ok, detalhe] of portoesH6) l(`| ${nome} | ${ok ? '✅' : '❌'} | ${detalhe} |`);
l();
l('## O capitalismo vivo (missão Capitalismo vivo)');
l();
{
  const comEmpresa = vidas.filter((v) => v.vivo.concorrente);
  const soma = (f: (v: (typeof vidas)[number]) => number): number => vidas.reduce((s, v) => s + f(v), 0);
  const cade: Record<string, number> = {};
  for (const v of vidas) for (const [k, n] of Object.entries(v.vivo.cade)) cade[k] = (cade[k] ?? 0) + n;
  const pesos = vidas.map((v) => v.vivo.pesoNoPib).filter((x) => x > 0).sort((a, b) => a - b);
  l(
    `Nos setores em que o grupo produz, a concorrência é feita de empresas de verdade (concorrentes.ts), que rodam o mesmo negócio e decidem sozinhas. Vidas com concorrente de verdade: ${pct(comEmpresa.length / Math.max(1, vidas.length))}; concorrentes que quebraram: ${num(soma((v) => v.vivo.quebras), 0)}; compras que preservaram a comprada: ${num(soma((v) => v.vivo.compras), 0)} (o Cade: ${Object.entries(cade).map(([k, n]) => `${k} ${n}`).join(', ') || 'nenhuma análise'}). Filiais lá fora: ${num(soma((v) => v.vivo.filiais ?? 0), 0)}. A diretoria com carta branca, sozinha (I-178): ${num(soma((v) => v.vivo.diretoria?.unidades ?? 0), 0)} unidades construídas, ${num(soma((v) => v.vivo.diretoria?.filiais ?? 0), 0)} filiais lá fora e ${num(soma((v) => v.vivo.diretoria?.compras ?? 0), 0)} concorrentes compradas. A dupla do valor (I-179 a I-181): contratada em ${num(vidas.filter((v) => (v.vivo.dupla?.anos ?? 0) > 0).length, 0)} vidas, dirigiu ${num(soma((v) => v.vivo.dupla?.anos ?? 0), 0)} anos; as CEOs pediram e levaram ${num(soma((v) => v.vivo.dupla?.levou ?? 0), 0)} vezes e ouviram não ${num(soma((v) => v.vivo.dupla?.negou ?? 0), 0)}; ${num(soma((v) => v.vivo.dupla?.negocios ?? 0), 0)} negócios comprados na baixa, ${num(soma((v) => v.vivo.dupla?.vendas ?? 0), 0)} vendidos; o caixa aplicado rendeu ${formatarDinheiro(soma((v) => v.vivo.dupla?.rendeu ?? 0))}. Unidades construídas pela folha: ${num(soma((v) => v.vivo.unidades), 0)}; anos com decisão de conselho: ${num(soma((v) => v.vivo.conselhos), 0)}; lançamentos de produto: ${num(soma((v) => v.vivo.lancamentos), 0)}; campanha paga à mídia do grupo: ${formatarDinheiro(soma((v) => v.vivo.naMidia))}. O peso do grupo no PIB, pelo valor adicionado, entre as vidas que pesaram: mediana ${pesos.length ? pesos[Math.floor(pesos.length / 2)]!.toFixed(4).replace('.', ',') : '0'}%, máximo ${pesos.length ? pesos.at(-1)!.toFixed(2).replace('.', ',') : '0'}%.`,
  );
}
l();
l('## O mundo à vista (I-170 a I-173)');
l();
{
  const n = Math.max(1, vidas.length);
  const comLinha = vidas.filter((v) => v.lugar.linhas > 0).length;
  const linhas = vidas.reduce((s, v) => s + v.lugar.linhas, 0);
  const douradas = vidas.reduce((s, v) => s + v.lugar.douradas, 0);
  // A mobilidade pelo lugar no país: de onde nasceu (a metade de baixo, a de cima, o 1% e acima) para onde terminou.
  const grupoDe = (k: number): number => (k <= 1 ? 0 : k <= 3 ? 1 : 2);
  const nomes = ['a metade de baixo', 'a metade de cima (até os 10%)', 'o 1% e acima'];
  const matriz = [0, 1, 2].map((a) => [0, 1, 2].map((b) => vidas.filter((v) => grupoDe(v.lugar.nasceu) === a && grupoDe(v.lugar.final) === b).length));
  const marcos = new Map<string, number>();
  for (const v of vidas) for (const m of v.lugar.marcos) marcos.set(m, (marcos.get(m) ?? 0) + 1);
  l(`Todo jogador vê o próprio lugar no país (lugar.ts): a linha do nascimento e, a partir dos 18, a faixa nova, a queda com causa e a volta. Vidas com alguma linha do lugar ou do grupo depois do nascimento: ${pct(comLinha / n)}; linhas por vida: ${num(linhas / n, 2)} (douradas: ${num(douradas / n, 2)}).`);
  l();
  l('| Nasceu em ↓ · terminou em → | ' + nomes.join(' | ') + ' |');
  l('|---|---|---|---|');
  for (let a = 0; a < 3; a++) {
    const total = Math.max(1, matriz[a]!.reduce((s, x) => s + x, 0));
    l(`| ${nomes[a]} (${num(matriz[a]!.reduce((s, x) => s + x, 0), 0)} vidas) | ${matriz[a]!.map((x) => pct(x / total)).join(' | ')} |`);
  }
  l();
  l(`Os grandes do país (I-173): a pessoa mais rica e a maior empresa trocaram de lugar, com notícia, ${num(vidas.reduce((s, v) => s + (v.lugar.grandes ?? 0), 0) / n, 2)} vezes por vida.`);
  l();
  l(`Vidas que chegaram a cada marco: ${[...marcos.entries()].sort((x, y) => y[1] - x[1]).map(([k, v]) => `${k.replaceAll('_', ' ')} ${num(v, 0)}`).join(' · ') || 'nenhum'}.`);
}
l();
l('## O sonho da vida (bloco S1)');
l();
l('Aos 15, a pergunta do que quer da vida (a estrela, o império, o topo do país); no primeiro namoro sério, a do amor (a casa cheia, o amor para a vida toda). Cada sonho é um projeto com cenas próprias e um fim que o cartão conta.');
l();
l('| Portão | Situação | Valor |');
l('|---|---|---|');
for (const [nome, ok, detalhe] of portoesS1) l(`| ${nome} | ${ok ? '✅' : '❌'} | ${detalhe} |`);
l();
l('## O segundo ato (bloco S2)');
l();
l('O sonho realizado traz o dia do sonho (a cena do topo); o fim de qualquer sonho traz, no ano seguinte, a pergunta do que vem depois; e a segunda metade da vida tem sonhos próprios (a fortuna, o lugar no mundo, a volta ao mundo, os netos).');
l();
l('| Portão | Situação | Valor |');
l('|---|---|---|');
for (const [nome, ok, detalhe] of portoesS2) l(`| ${nome} | ${ok ? '✅' : '❌'} | ${detalhe} |`);
l();
l('## O sonho que passa adiante (bloco S3)');
l();
l('O sonho que não veio pode ser contado a quem vem depois: o filho mais velho o carrega, e quem continua a história começa a vida com ele de pé. Medido nas gerações das dinastias.');
l();
l('| Portão | Situação | Valor |');
l('|---|---|---|');
for (const [nome, ok, detalhe] of portoesS3) l(`| ${nome} | ${ok ? '✅' : '❌'} | ${detalhe} |`);
l();
l('## A sorte grande e o efeito borboleta (bloco S4)');
l();
l('A oportunidade depende do sonho e do caminho percorrido. A oficina e a repórter só voltam por uma escolha. O menu e o cartão mostram até três histórias distintas de três a cinco cenas ligadas pelo livro.');
l();
l('| Portão | Situação | Valor |');
l('|---|---|---|');
for (const [nome, ok, detalhe] of portoesS4) l(`| ${nome} | ${ok ? '✅' : '❌'} | ${detalhe} |`);
l();
l('## A cantiga e o bolo de sábado (bloco S5)');
l();
l('Nas dinastias de origem sorteada, o túnel compara o ano e a escolha do anúncio com a abertura da vida seguinte quando quem deu a notícia herda diretamente. A cena espera a criança completar sete anos. A aula depende de uma escolha e do vínculo dois anos depois.');
l();
l('| Portão | Situação | Valor |');
l('|---|---|---|');
for (const [nome, ok, detalhe] of portoesS5) l(`| ${nome} | ${ok ? '✅' : '❌'} | ${detalhe} |`);
l();
l('## De quem é a receita? (bloco S6)');
l();
l('Nas vidas de origem sorteada, a banca e o café do bairro precisam apontar para a aula do mesmo filho. Uma cobrança de autoria precisa apontar para quem tomou o crédito na placa ou na foto.');
l();
l('| Portão | Situação | Valor |');
l('|---|---|---|');
for (const [nome, ok, detalhe] of portoesS6) l(`| ${nome} | ${ok ? '✅' : '❌'} | ${detalhe} |`);
l();
l('## A bolsa de verdade (bloco H7)');
l();
l('A empresa na bolsa emite ações (o dinheiro vai para o caixa e a parte de quem joga encolhe), recompra a maioria e toma a concorrente numa oferta hostil, sem pedir ao dono; sem a maioria, alguém pode comprar o controle dela.');
l();
l('| Portão | Situação | Valor |');
l('|---|---|---|');
for (const [nome, ok, detalhe] of portoesH7) l(`| ${nome} | ${ok ? '✅' : '❌'} | ${detalhe} |`);
l();
l('## O ano em etapas (fatia 1.3)');
l();
l(
  `O ano é uma lista de ${ETAPAS_DO_ANO.length} etapas, cada uma com o que lê e escreve declarado (\`manifesto.ts › ETAPAS_DO_ANO\`); \`test/ano.test.ts\` joga vidas com um gravador e falha se uma etapa lê ou escreve o que não declarou. ` +
    `Pelas declarações, cada etapa lê o valor deste ano do que uma etapa anterior escreveu, e o do ano passado do que vem depois dela. A CPU é a de uma amostra de ${vidasDaAmostraCpu.length} vidas rodada sozinha, depois das outras (que rodam em ${PARALELO} trabalhadores); o livro, o que cada etapa deixa no save, em 1 jogador de cada 10.`,
);
l();
l('| Etapa | CPU por vida | Da CPU | Livro por vida | Lê deste ano, de | Lê do ano passado, de |');
l('|---|---|---|---|---|---|');
{
  const deps = new Map(dependenciasDoAno().map((d) => [d.etapa, d]));
  const conteudo = new Set(ETAPAS_DO_ANO.filter((x) => (x.le as readonly string[]).includes('*')).map((x) => x.id));
  for (const x of ETAPAS_DO_ANO) {
    const d = deps.get(x.id)!;
    const doAno = conteudo.has(x.id) ? 'tudo o que veio antes' : d.doAno.map((y) => y.de).join(', ') || '—';
    const passado = d.doAnoPassado.filter((y) => y.de !== x.id).map((y) => y.de).join(', ') || '—';
    l(`| ${x.id} (${x.nome}) | ${num(cpuEtapa(x.id), 2)} ms | ${pct(cpuEtapa(x.id) / Math.max(1e-9, msPorVida))} | ${num(kbEtapa(x.id), 1)} KB | ${doAno} | ${passado} |`);
  }
  l(`| fora das etapas (nascer, escolher, agir, operar e os robôs) | ${num(msPorVida - cpuDasEtapas, 2)} ms | ${pct((msPorVida - cpuDasEtapas) / Math.max(1e-9, msPorVida))} | — | — | — |`);
}
l();
l(
  `O save de uma vida (amostra de ${saves.length}): mediana ${num(percentil(savesOrdenados, 50) / 1024, 0)} KB, p90 ${num(percentil(savesOrdenados, 90) / 1024, 0)} KB, máximo ${num(maiorSave / 1024, 0)} KB; o livro é ${pct(parteDoLivro)} dele. ` +
    'A vida de quem herda começa um livro novo, então o save de uma dinastia é o da geração que está viva.',
);
l();
l('| Portão | Situação | Valor |');
l('|---|---|---|');
for (const [nome, ok, detalhe] of portoes13) l(`| ${nome} | ${ok ? '✅' : '❌'} | ${detalhe} |`);
l();
l('## Os filhos (fatia 1.4a)');
l();
l('Um filho novo não toma o lugar de outro: cada um tem id próprio (`filho`, `filho2`…), vive o ano, e o conteúdo escrito para "filho" vale para qualquer um. Sem testamento, a herança se divide entre os filhos vivos.');
l();
l('| Filhos por vida | Nenhum | 1 | 2 | 3 | 4 |');
l('|---|---|---|---|---|---|');
l(`| Vidas | ${[0, 1, 2, 3, 4].map((n) => pct(parteCom(n))).join(' | ')} |`);
l();
l(`Entre as vidas com filhos (${pct(comFilhos.length / Math.max(1, vidas.length))}), a média é de ${num(media(comFilhos.map((v) => v.filhos)), 2)} filhos.`);
l();
l('| Portão | Situação | Valor |');
l('|---|---|---|');
for (const [nome, ok, detalhe] of portoes14) l(`| ${nome} | ${ok ? '✅' : '❌'} | ${detalhe} |`);
l();
l('## Portões do incremento 1');
l();
l('| Portão | Situação | Valor |');
l('|---|---|---|');
for (const [nome, ok, detalhe] of portoes) l(`| ${nome} | ${ok ? '✅' : '❌'} | ${detalhe} |`);
l();
l('## Portões do incremento 2');
l();
l('| Portão | Situação | Valor |');
l('|---|---|---|');
for (const [nome, ok, detalhe] of portoes2) l(`| ${nome} | ${ok ? '✅' : '❌'} | ${detalhe} |`);
l();
l('## Portões do incremento 3');
l();
l('| Portão | Situação | Valor |');
l('|---|---|---|');
for (const [nome, ok, detalhe] of portoes3) l(`| ${nome} | ${ok ? '✅' : '❌'} | ${detalhe} |`);
l();
l('## Portões do incremento 5 (brincar de deus)');
l();
l(`${fortunas.length} vidas que nascem bilionárias ou trilionárias (${VIDAS_POR_FORTUNA} e ${VIDAS_POR_TRILHAO} por estratégia), além das sorteadas e das dinastias.`);
l();
l('| Portão | Situação | Valor |');
l('|---|---|---|');
for (const [nome, ok, detalhe] of portoes5) l(`| ${nome} | ${ok ? '✅' : '❌'} | ${detalhe} |`);
l();
{
  const contagem = new Map<string, number>();
  for (const v of jogadores) for (const id of v.jogadas) contagem.set(id, (contagem.get(id) ?? 0) + 1);
  const nomes = [...contagem].sort((a, b) => b[1] - a[1]).map(([id, n]) => `${c.porId.get(id)?.rotulo ?? id} (${n})`);
  l(`- **Jogadas mais feitas pelos robôs:** ${nomes.join(', ') || 'nenhuma'}.`);
  l(`- **Mortes numa jogada (a caminho da Lua ou de Marte):** ${mortesEmJogada} de ${fortunas.length} vidas.`);
}
l();
l('## Portões do incremento 6 (quem manda na empresa e o porquê)');
l();
l('| Portão | Situação | Valor |');
l('|---|---|---|');
for (const [nome, ok, detalhe] of portoes6) l(`| ${nome} | ${ok ? '✅' : '❌'} | ${detalhe} |`);
l();
{
  const contagem = new Map<string, number>();
  for (const v of todasAsVidas) for (const id of v.jogadas) if (Object.keys(c.porId.get(id)?.condicoes ?? {}).some((k) => k.startsWith('empresa.'))) contagem.set(id, (contagem.get(id) ?? 0) + 1);
  const nomes = [...contagem].sort((a, b) => b[1] - a[1]).map(([id, n]) => `${c.porId.get(id)?.rotulo ?? id} (${n})`);
  l(`- **Jogadas na empresa mais feitas pelos robôs:** ${nomes.join(', ') || 'nenhuma'}.`);
  l(`- **Na morte de quem manda:** a empresa perde em média ${pct(perdaNaMorte)} do valor; dependência p10 / mediana / p90: ${num(percentil(dependenciasNaMorte, 10), 0)} / ${num(percentil(dependenciasNaMorte, 50), 0)} / ${num(percentil(dependenciasNaMorte, 90), 0)}.`);
}
l();
l('## Portões do incremento 7 (as crises acabam, a vida começa sua)');
l();
l('| Portão | Situação | Valor |');
l('|---|---|---|');
for (const [nome, ok, detalhe] of portoes7) l(`| ${nome} | ${ok ? '✅' : '❌'} | ${detalhe} |`);
l();
l('## Portões do incremento 8 (o país vivo)');
l();
l('| Portão | Situação | Valor |');
l('|---|---|---|');
for (const [nome, ok, detalhe] of portoes8) l(`| ${nome} | ${ok ? '✅' : '❌'} | ${detalhe} |`);
l();
l('| Governo | Anos | Crescimento | Desemprego | Inflação | Dívida | Pobreza | Violência | Saúde | Educação | Aprovação |');
l('|---|---|---|---|---|---|---|---|---|---|---|');
for (const [g, x] of [...noGoverno].sort((a, b) => b[1].anos - a[1].anos)) {
  const m = (k: Estatistica): number => x.soma[k] / Math.max(1, x.anos);
  const nome = g === 'voce' ? 'quem joga' : (c.mundo.governos.find((d) => d.id === g)?.nome ?? g);
  l(`| ${nome} | ${x.anos.toLocaleString('pt-BR')} | ${num(m('crescimento'), 1)}% | ${num(m('desemprego'), 1)}% | ${num(m('inflacao'), 1)}% | ${num(m('divida'), 0)}% | ${num(m('pobreza'), 1)}% | ${num(m('violencia'), 1)} | ${num(m('saude'), 0)} | ${num(m('educacao'), 0)} | ${num(m('aprovacao'), 0)}% |`);
}
l();
l('## Portões do incremento 9 (o grupo de empresas)');
l();
l('| Portão | Situação | Valor |');
l('|---|---|---|');
for (const [nome, ok, detalhe] of portoes9) l(`| ${nome} | ${ok ? '✅' : '❌'} | ${detalhe} |`);
l();
l('## Portões do incremento 10 (o mundo lá fora)');
l();
l('| Portão | Situação | Valor |');
l('|---|---|---|');
for (const [nome, ok, detalhe] of portoes10) l(`| ${nome} | ${ok ? '✅' : '❌'} | ${detalhe} |`);
l();
l('| Governo | Anos | Sanções que começaram (por ano) | Acordos que começaram (por ano) |');
l('|---|---|---|---|');
for (const [g, x] of [...foraPorGoverno].sort((a, b) => b[1].anos - a[1].anos)) {
  const nome = g === 'voce' ? 'quem joga' : (c.mundo.governos.find((d) => d.id === g)?.nome ?? g);
  l(`| ${nome} | ${x.anos.toLocaleString('pt-BR')} | ${pct(x.sancoes / Math.max(1, x.anos), 2)} | ${pct(x.acordos / Math.max(1, x.anos), 2)} |`);
}
l();
l('## Portões do bloco A (o país em números)');
l();
l('| Portão | Situação | Valor |');
l('|---|---|---|');
for (const [nome, ok, detalhe] of portoes11) l(`| ${nome} | ${ok ? '✅' : '❌'} | ${detalhe} |`);
l();
l('| No fim da vida | p10 | mediana | p90 |');
l('|---|---|---|---|');
l(`| IDH | ${num(idhFim[0], 3)} | ${num(idhFim[1], 3)} | ${num(idhFim[2], 3)} |`);
l(`| Desigualdade (Gini) | ${num(giniFim[0], 3)} | ${num(giniFim[1], 3)} | ${num(giniFim[2], 3)} |`);
l(`| População (milhões) | ${num(populacaoFim[0], 0)} | ${num(populacaoFim[1], 0)} | ${num(populacaoFim[2], 0)} |`);
l(`| PIB per capita | ${formatarDinheiro(perCapitaFim[0])} | ${formatarDinheiro(perCapitaFim[1])} | ${formatarDinheiro(perCapitaFim[2])} |`);
l();
l('## Life simulator');
l();
l('| Métrica | Valor |');
l('|---|---|');
l(`| Saturação V5 / V20 (instâncias já vistas em vidas anteriores) | ${pct(satV(sat, 5))} / ${pct(satV(sat, 20))} |`);
l(`| Saturação V5 contando as narrativas de regra (adoeceu, perdeu o emprego…) | ${pct(satV(satRegras, 5))} |`);
l(`| Efeito da memória (aleatória, V5 sem → com memória) | ${pct(satV(satSemMemoria, 5))} → ${pct(satV(satAleatoria, 5))} |`);
l(`| Assinaturas de vida distintas por 1.000 vidas (sem a origem) | ${num(assinaturas, 0)} (${num(destinos, 0)}) |`);
l(`| Mobilidade: mesmo quintil da origem ao fim | ${pct(mob.diagonal)} |`);
l(`| Mobilidade: correlação de postos origem × fim (Spearman) | ${num(mob.spearman, 2)} |`);
l(`| Do quintil mais pobre ao mais rico / do mais rico ao mais pobre | ${pct(mob.baixoParaAlto)} / ${pct(mob.altoParaBaixo)} |`);
l(`| Patrimônio p90/p10 | ${Number.isFinite(razao9010) ? num(razao9010, 1) + '×' : 'p10 ≤ 0'} (p10 ${formatarDinheiro(p10)}, p90 ${formatarDinheiro(p90)}) |`);
l(`| Desvio-padrão da felicidade média da vida | ${num(desvioFelicidade, 2)} |`);
l(`| Vidas com patrimônio negativo ao morrer | ${pct(negativas)} |`);
l(`| Mudanças de estado causadas pelo jogador | ${pct(parteJogador)} |`);
l(`| Toques por vida | ${num(toques, 1)} |`);
l(`| Tempo de CPU por vida | ${num(msPorVida, 2)} ms |`);
l(`| Ações (fichas usadas) por vida | ${num(media(vidas.map((v) => v.acoes.length)), 1)} |`);
l(`| Mortes na família por vida | ${num(media(vidas.map((v) => v.mortesNaFamilia)), 1)} |`);
l(`| Pontos de virada que vêm do mundo (não do jogador) | ${pct(pontosMundo)} |`);
l();
l('### Dinheiro e dinastia');
l();
l('| Métrica | Valor |');
l('|---|---|');
l(`| Operações na carteira por vida (aplicar, resgatar, trocar o perfil) | ${num(operacoesPorVida, 1)} |`);
const quemContinua = (parentesco: string): string => pct(vidas.filter((v) => v.quemHerda === parentesco).length / vidas.length);
l(`| Vidas que terminam com alguém para continuar a história | ${pct(comHerdeiro)} (filho ou filha ${quemContinua('filho')}, sobrinho ou sobrinha ${quemContinua('sobrinho')}, o par ${quemContinua('amor')}, o amigo ${quemContinua('amigo')}) |`);
l(`| Dinastias: gerações em média / chegam à 3ª / chegam à 5ª | ${num(media(tamanhos), 1)} / ${pct(chegamTerceira)} / ${pct(tamanhos.filter((t) => t >= 5).length / Math.max(1, tamanhos.length))} |`);
l(`| Idade de quem herda ao começar (mediana) / herança mediana | ${num(percentil(ordenar(geracoes.filter((g) => g.geracao > 1).map((g) => g.inicio)), 50), 0)} anos / ${formatarDinheiro(percentil(ordenar(geracoes.filter((g) => g.geracao > 1).map((g) => g.herdou)), 50))} |`);
l(`| Mobilidade entre gerações (Spearman, patrimônio de quem morreu × do herdeiro) | ${num(entreGeracoes, 2)} |`);
l();
l('### Empresa e riqueza');
l();
l('| Métrica | Valor |');
l('|---|---|');
l(`| Vidas que abriram empresa (pela folha ou por um storylet) | ${pct(fundaram)} |`);
l(`| Entre quem abriu: quebrou / vendeu | ${pct(quebraFundadores)} / ${pct(vendaFundadores)} |`);
l(`| Quem nasce sem fortuna (classes 0 a 3, ${semFortuna.n} vidas): mediana / p90 / p99 / maior | ${formatarDinheiro(semFortuna.p50)} / ${formatarDinheiro(semFortuna.p90)} / ${formatarDinheiro(semFortuna.p99)} / ${formatarDinheiro(semFortuna.max)} |`);
l(`| Quem nasce sem fortuna e passa de R$ 10 milhões / R$ 100 milhões / R$ 1 bilhão | ${pct(semFortuna.dez, 2)} / ${pct(semFortuna.cem, 2)} / ${pct(semFortuna.bilhao, 2)} |`);
l();
l('### Anos com vida');
l();
l('| Métrica | Valor |');
l('|---|---|');
l(`| Anos adultos (18+) sem nenhum acontecimento, só a linha curta | ${pct(anosVazios)} |`);
l(`| Storylets apresentados por vida / ações (fichas usadas) por vida | ${num(media(vidas.map((v) => v.instancias.length)), 1)} / ${num(media(vidas.map((v) => v.acoes.length)), 1)} |`);
l();
l(`Laboratório de perfis: R$ 100 mil por 30 anos, rebalanceados todo ano, nos mesmos ${LAB} sorteios do país para os três perfis:`);
l();
l('| Perfil | p10 | Mediana | p90 |');
l('|---|---|---|---|');
for (const p of laboratorio) l(`| ${p.perfil} | ${formatarDinheiro(p.p10)} | ${formatarDinheiro(p.p50)} | ${formatarDinheiro(p.p90)} |`);
l();
l('Patrimônio ao morrer por perfil de investidor (estratégia aleatória, perfil sorteado aos 18):');
l();
l('| Perfil | Vidas | p10 | Mediana | p90 |');
l('|---|---|---|---|---|');
for (const p of porPerfil) l(`| ${p.perfil} | ${p.n} | ${formatarDinheiro(p.p10)} | ${formatarDinheiro(p.p50)} | ${formatarDinheiro(p.p90)} |`);
l();
l(`Origem escolhida (${VIDAS_POR_ORIGEM} vidas por estratégia e classe, fora das métricas acima):`);
l();
l('| Origem | Vidas | Idade média | Patrimônio mediano ao morrer | Felicidade média |');
l('|---|---|---|---|---|');
for (const o of porOrigem) l(`| ${o.nome.replace(/_/g, ' ')} | ${o.n} | ${num(o.idade, 1)} | ${formatarDinheiro(o.patrimonio)} | ${num(o.felicidade, 1)} |`);
l();
l('### O mundo reage');
l();
l('| Métrica | Valor |');
l('|---|---|');
l(`| Anos em cada fase do ciclo (normal / economia aquecida / recessão / crise) | ${FASES.map((f) => pct(parteFase(f), 0)).join(' / ')} |`);
l(`| Notícias do país por vida | ${num(media(vidas.map((v) => v.noticias)), 1)} |`);
l(`| Demissões por vida / vindas de uma recessão ou crise | ${num(demissoesTotal / vidas.length, 2)} / ${pct(vidas.reduce((s, v) => s + v.demissoesPelaFase, 0) / Math.max(1, demissoesTotal))} |`);
l(`| Carreiras distintas (setor × jeito de trabalhar) por 1.000 vidas | ${num(carreiras, 0)} |`);
const setoresFinais = new Map<string, number>();
for (const v of vidas) {
  const setor = v.carreiraSetor.split('/')[0]!;
  setoresFinais.set(setor, (setoresFinais.get(setor) ?? 0) + 1);
}
l(`| Setor do último trabalho | ${[...setoresFinais].sort((a, b) => b[1] - a[1]).map(([k, n]) => `${c.setores.get(k)?.nome ?? k} ${pct(n / vidas.length, 0)}`).join(' · ')} |`);
l();
l('| Vida | ' + [2, 3, 4, 5, 10, 15, 20].map((k) => `${k}ª`).join(' | ') + ' |');
l('|---|---|---|---|---|---|---|---|');
l('| Já visto antes | ' + [2, 3, 4, 5, 10, 15, 20].map((k) => pct(satV(sat, k), 0)).join(' | ') + ' |');
l();
l('Matriz de mobilidade (linhas: quintil da riqueza da família ao nascer; colunas: quintil do patrimônio ao morrer):');
l();
l('| Origem ↓ / Fim → | Q1 | Q2 | Q3 | Q4 | Q5 |');
l('|---|---|---|---|---|---|');
mob.matriz.forEach((linha, i) => l(`| Q${i + 1} | ${linha.map((x) => pct(x, 0)).join(' | ')} |`));
l();
l('Por classe de origem:');
l();
l('| Classe de origem | Vidas | Idade média | Patrimônio mediano | Felicidade média |');
l('|---|---|---|---|---|');
for (let k = 0; k < c.mundo.classes.length; k++) {
  const vs = vidas.filter((v) => v.classeOrigem === k);
  if (vs.length === 0) continue;
  l(`| ${c.mundo.classes[k]!.nome} | ${pct(vs.length / vidas.length, 0)} | ${num(media(vs.map((v) => v.idade)))} | ${formatarDinheiro(percentil(ordenar(vs.map((v) => v.patrimonio)), 50))} | ${num(media(vs.map((v) => v.felicidade)))} |`);
}
l();
l('## Repetição');
l();
l(`- **Dentro de uma vida:** ${pct(media(repeticaoInterna))} das aparições repetem uma instância já vista na mesma vida; pior vida: ${pct(Math.max(...repeticaoInterna))}.`);
l(`- **Texto repetido entre vidas:** ${pct(repTextos)} dos textos de uma vida (eventos, personagens e linhas, já renderizados) são idênticos a algum texto de uma vida anterior.`);
// ---- a variedade (I-295): quanto do jogo é diferente de verdade, contado no que apareceu nas vidas jogadas
const cenasVistas = new Map<string, { vezes: number; textos: Set<number>; versoes: Set<number>; caminhos: Set<string> }>();
for (const v of vidas) {
  for (const [ref, texto, versao, escolha, desfecho] of v.cenas) {
    let x = cenasVistas.get(ref);
    if (!x) cenasVistas.set(ref, (x = { vezes: 0, textos: new Set(), versoes: new Set(), caminhos: new Set() }));
    x.vezes++;
    x.textos.add(texto);
    x.versoes.add(versao);
    x.caminhos.add(`${escolha}|${desfecho}`);
  }
}
const deCenas = [...cenasVistas.values()];
const somaDe = (f: (x: (typeof deCenas)[number]) => number): number => deCenas.reduce((s, x) => s + f(x), 0);
const versoesPorCena = ordenar(deCenas.map((x) => x.versoes.size));
const porVida = media(vidas.map((v) => v.cenas.length));
const distintasPorVida = media(vidas.map((v) => new Set(v.cenas.map((x) => x[0])).size));
const inteiro = (n: number): string => Math.round(n).toLocaleString('pt-BR');
l();
l('### Quanto do jogo é diferente de verdade (I-295)');
l();
l(`Contado no que apareceu em ${inteiro(vidas.length)} vidas (eventos, iniciativas das pessoas e ações). "Versão" é o texto que se lê diferente: trocar só um nome ou um valor não conta.`);
l();
l('| Medida | Valor |');
l('|---|---|');
l(`| Cenas distintas que apareceram | ${inteiro(deCenas.length)} |`);
l(`| Versões por cena (média · mediana · 10% mais variadas) | ${num(somaDe((x) => x.versoes.size) / deCenas.length)} · ${inteiro(percentil(versoesPorCena, 50))} · ${inteiro(percentil(versoesPorCena, 90))} |`);
l(`| Versões de cena ao todo | ${inteiro(somaDe((x) => x.versoes.size))} (${inteiro(somaDe((x) => x.textos.size))} contando nomes e valores) |`);
l(`| Combinações de cena, escolha e desfecho | ${inteiro(somaDe((x) => x.caminhos.size))} |`);
l(`| Cenas numa vida | ${num(porVida)}, das quais ${num(distintasPorVida)} diferentes |`);
l(`| Cenas com uma versão só | ${inteiro(deCenas.filter((x) => x.versoes.size === 1).length)} |`);
l();
const maisRepetidos = [...repetidosNaVida].sort((a, b) => b[1] - a[1]).slice(0, 6);
l(`- **Mais repetidos na mesma vida** (repetições a cada 100 aparições): ${maisRepetidos.map(([id, n]) => `\`${id}\` ${num((n / Math.max(1, totalAparicoes)) * 100)}`).join(' · ')}`);
l();
l('## Dilemas');
l();
l(
  `Medidos em três bolsos de adulto: ${NOMES_DOS_BOLSOS.map((b) => `${NOME_DO_BOLSO[b]} (${formatarDinheiro(BOLSOS[b].dinheiro)} na conta e ${formatarDinheiro(BOLSOS[b].renda)} de renda por ano)`).join(', ')}. ` +
    `Os storylets que pedem empresa se medem com uma de ${formatarDinheiro(EMPRESA_TIPICA)}, inteira de quem joga.`,
);
l();
const listaDeIds = (ids: string[]): string => (ids.length ? ids.map((id) => `\`${id}\``).join(', ') : 'nenhum');
l(
  `- **Falsos dilemas** (uma opção é melhor ou igual em tudo, com as mesmas consequências futuras): ${dilemasFalsos.length ? dilemas.map((d) => `${NOME_DO_BOLSO[d.bolso]}: ${listaDeIds(d.falsos.map((f) => f.evento))}`).join(' · ') : 'nenhum, nos três bolsos'}`,
);
const riscoTipico = dilemas.find((d) => d.bolso === 'tipico')!.risco;
l(
  `- **Arriscar nunca compensa** (há opção arriscada, mas a mais segura também tem o maior valor esperado, num estado típico da idade; contam só os storylets com 2 ou mais opções sem condição e alguma com risco, os que a conta olha): ` +
    `${dilemas.map((d) => `${NOME_DO_BOLSO[d.bolso]} ${d.risco.achados.length} de ${d.risco.avaliados} (${pct(d.risco.achados.length / Math.max(1, d.risco.avaliados), 0)})`).join(' · ')}. Algumas são armadilhas de propósito.`,
);
l(`  - No típico: ${listaDeIds(riscoTipico.achados)}.`);
for (const d of dilemas) {
  if (d.bolso === 'tipico') continue;
  const mais = d.risco.achados.filter((id) => !riscoTipico.achados.includes(id));
  const menos = riscoTipico.achados.filter((id) => !d.risco.achados.includes(id));
  l(`  - No ${NOME_DO_BOLSO[d.bolso]}, a mais que no típico: ${listaDeIds(mais)}; a menos: ${listaDeIds(menos)}.`);
}
l();
l('## Storylets');
l();
l(`- **Mortos (nunca aparecem):** ${impossiveis.length ? impossiveis.map((m) => `\`${m}\``).join(', ') : 'nenhum'}`);
if (alcancadas.size) l(`- **Aviso, não apareceram nesta rodada (mas uma vida jogada do começo chega a cada uma: alcance.ts):** ${avisoDasAlcancadas}`);
l(`- **Raros (em menos de 0,5% das vidas):** ${raros.length ? raros.map((m) => `\`${m}\``).join(', ') : 'nenhum'}`);
// As histórias na beira (I-174): a contagem, não a porcentagem arredondada, das 20 que menos aparecem (e ainda aparecem).
l(`- **Na beira (as 20 que menos aparecem, em vidas de ${num(vidas.length, 0)}):** ${[...vidasCom].filter(([, n]) => n > 0).sort((a, b) => a[1] - b[1]).slice(0, 20).map(([id, n]) => `\`${id}\` ${n}`).join(' · ')}`);
l(`- **Apresentados por vida:** ${num(media(vidas.map((v) => v.instancias.length)))} · **com causa anterior (cadeia):** ${num(media(vidas.map((v) => v.comCausa)))} · **maior distância causa→consequência:** ${num(media(vidas.map((v) => v.maiorDistancia)))} anos em média`);
l(`- **Vidas com 3 pontos de virada no cartão:** ${pct(vidas.filter((v) => v.pontos >= 3).length / vidas.length)}`);
l();
const freq = [...vidasCom].map(([id, n]) => [id, n / vidas.length] as const).sort((a, b) => b[1] - a[1]);
l('<details><summary>Frequência de cada storylet (% das vidas em que aparece)</summary>');
l();
l('| Storylet | Tipo | Vidas |');
l('|---|---|---|');
for (const [id, f] of freq) l(`| \`${id}\` | ${tipoDe(c.porId.get(id)!)} | ${pct(f)} |`);
l();
l('</details>');
l();
l('## Os robôs que tentam quebrar as leis');
l();
l('Cada um joga só para derrubar uma lei do jogo (`scripts/tensao.ts`); os extremos levam um jeito de jogar ao limite. O que se confere é a lei.');
l();
l('| Robô | A lei que ele força | Tentativas | Quebrou |');
l('|---|---|---|---|');
for (const t of tensoes) l(`| ${t.robo.nome}${t.robo.familia === 'extremo' ? ' (extremo)' : ''} | ${t.robo.lei} | ${t.rodadas} | ${t.quebradas.length} |`);
l();
l('## Qualidades');
l();
l(`- **Ganhas na simulação (de quem joga):** ${criadasNaSimulacao.size} · **mudaram algo em pelo menos uma vida:** ${ativas.size}`);
l(`- **Qualidades que nunca dispararam nada:** ${inertes.length ? inertes.map((m) => `\`${m}\``).join(', ') : 'nenhuma'}`);
l();
l('## Distribuições');
l();
l(`**Idade de morte** — média ${num(media(idades))} · p10 ${percentil(idades, 10)} · p25 ${percentil(idades, 25)} · mediana ${percentil(idades, 50)} · p75 ${percentil(idades, 75)} · p90 ${percentil(idades, 90)}`);
l();
l('```');
l(
  histograma(
    idades,
    [0, 20, 30, 40, 50, 60, 70, 80, 90, 100, 200].slice(1).map((ate, i, arr) => ({
      rotulo: i === 0 ? 'até 19' : i === arr.length - 1 ? '100+' : `${[0, 20, 30, 40, 50, 60, 70, 80, 90, 100][i]}–${ate - 1}`,
      ate,
    })),
  ),
);
l('```');
l();
l(`**Patrimônio ao morrer** (reais de hoje) — p10 ${formatarDinheiro(p10)} · p25 ${formatarDinheiro(percentil(patOrd, 25))} · mediana ${formatarDinheiro(percentil(patOrd, 50))} · p75 ${formatarDinheiro(percentil(patOrd, 75))} · p90 ${formatarDinheiro(p90)}`);
l();
l('```');
l(
  histograma(patOrd, [
    { rotulo: 'negativo', ate: 0 },
    { rotulo: 'até 10 mil', ate: 10000 },
    { rotulo: '10–50 mil', ate: 50000 },
    { rotulo: '50–200 mil', ate: 200000 },
    { rotulo: '200 mil–1 mi', ate: 1000000 },
    { rotulo: '1–5 mi', ate: 5000000 },
    { rotulo: '5 mi+', ate: Infinity },
  ]),
);
l('```');
l();
l(`**Felicidade média ao longo da vida** — p10 ${num(percentil(felicidades, 10), 0)} · mediana ${num(percentil(felicidades, 50), 0)} · p90 ${num(percentil(felicidades, 90), 0)}`);
l();
l('```');
l(
  histograma(
    felicidades,
    [30, 40, 50, 60, 70, 80, 101].map((ate, i, arr) => ({
      rotulo: i === 0 ? 'até 29' : i === arr.length - 1 ? '80+' : `${arr[i - 1]}–${ate - 1}`,
      ate,
    })),
  ),
);
l('```');
l();
l('## Estratégias');
l();
l('Uma estratégia fixa que vence todas as outras nos três critérios (idade, patrimônio e felicidade) significa que o jogo tem resposta certa.');
l();
l('| Estratégia | Idade média de morte | Patrimônio mediano | Felicidade média | Storylets por vida | Ações por vida | Com causa | Vidas com 3 viradas | Saturação V5 |');
l('|---|---|---|---|---|---|---|---|---|');
for (const r of porEstrategia) {
  const marca = (k: (typeof CRITERIOS)[number][0]): string => (porEstrategia.every((o) => o === r || r[k] > o[k]) ? ' 🏆' : '');
  l(
    `| ${r.estrategia} | ${num(r.idade)}${marca('idade')} | ${formatarDinheiro(r.patrimonio)}${marca('patrimonio')} | ${num(r.felicidade)}${marca('felicidade')} | ${num(r.eventos)} | ${num(r.acoes)} | ${num(r.comCausa)} | ${pct(r.tresPontos, 0)} | ${pct(r.saturacaoV5, 0)} |`,
  );
}
l();
l(dominantes.length ? `**Dominante: ${dominantes.join(', ')}. O jogo está quebrado.**` : 'Nenhuma estratégia fixa vence nos três critérios.');
l();
l('### Causas de morte mais comuns');
l();
const causas = new Map<string, number>();
for (const v of vidas) causas.set(v.causaMorte, (causas.get(v.causaMorte) ?? 0) + 1);
for (const [causa, n] of [...causas].sort((a, b) => b[1] - a[1]).slice(0, 8)) l(`- ${pct(n / vidas.length)} — ${causa}`);
l();
l('## Como medimos');
l();
l('- **Saturação Vk:** das instâncias de storylet distintas apresentadas na k-ésima vida de um jogador (eventos do diretor e iniciativas de personagens; ações do jogador, linhas curtas e narrativas de regra não contam), a fração que já tinha aparecido em alguma vida anterior do mesmo jogador. Instância = storylet + papel envolvido; alternâncias de texto não contam.');
l('- **Assinatura da vida:** origem (classe e tipo de família), classe final (6 faixas de patrimônio), carreira, estado civil, marca principal (a que mais causou eventos depois) e categoria da causa da morte. Contamos as distintas em blocos intercalados de 1.000 vidas; entre parênteses, a mesma conta sem a origem.');
l('- **Mobilidade:** quintis da riqueza da família ao nascer × quintis do patrimônio ao morrer. Nem determinista (tudo na diagonal) nem aleatória (correlação perto de zero).');
l('- **Mudança de estado:** atributo de quem joga que andou 0,5 ponto ou mais, patrimônio R$ 500 ou mais, renda R$ 600 por ano ou mais, qualidade ganha ou perdida, contada por entrada do livro-razão. É do jogador quando a entrada é uma escolha ou uma ação dele.');
l(`- **CPU por vida:** o tempo de uma vida (nascer, os robôs decidindo e o motor), medido numa amostra de ${vidasDaAmostraCpu.length} vidas rodada sozinha depois das outras. As outras rodam em ${PARALELO} trabalhadores, um por núcleo, e cada vida demora mais quando elas dividem a máquina. O relatório sai igual com qualquer número de trabalhadores, menos o tempo.`);
l('- **Toques:** nascer + um por verbo da ficha (dos 18 aos 40, até dois por ano) ou pelo +1 ano + um por escolha + três por operação na folha Dinheiro (abrir, escolher, confirmar).');
l();

const relatorio = linhas.join('\n');
// Só o túnel inteiro (10.000 vidas, a semente de sempre) escreve docs/metricas.md; um parcial vai para o lado, sem apagar o oficial.
const oficial = TOTAL === 10000 && !args.has('semente');
if (!args.has('sem-arquivo')) writeFileSync(oficial ? join(RAIZ, 'docs', 'metricas.md') : join(RAIZ, 'dist-tunel.md'), relatorio);

console.log(`Túnel: ${vidas.length.toLocaleString('pt-BR')} vidas em ${segundos.toFixed(1)} s (${PARALELO} ${PARALELO === 1 ? 'núcleo' : 'núcleos'})${oficial ? '' : '; parcial: o relatório foi para dist-tunel.md'}`);
for (const [nome, ok, detalhe] of metas) console.log(`${ok ? '✓' : '✗'} ${nome} (${detalhe})`);
for (const [nome, ok, detalhe] of portoes) console.log(`${ok ? '✓' : '·'} portão: ${nome} (${detalhe})`);
for (const [nome, ok, detalhe] of portoes2) console.log(`${ok ? '✓' : '·'} portão 2: ${nome} (${detalhe})`);
for (const [nome, ok, detalhe] of portoes3) console.log(`${ok ? '✓' : '·'} portão 3: ${nome} (${detalhe})`);
for (const [nome, ok, detalhe] of portoes5) console.log(`${ok ? '✓' : '·'} portão 5: ${nome} (${detalhe})`);
for (const [nome, ok, detalhe] of portoes6) console.log(`${ok ? '✓' : '·'} portão 6: ${nome} (${detalhe})`);
for (const [nome, ok, detalhe] of portoes7) console.log(`${ok ? '✓' : '·'} portão 7: ${nome} (${detalhe})`);
for (const [nome, ok, detalhe] of portoes8) console.log(`${ok ? '✓' : '·'} portão 8: ${nome} (${detalhe})`);
for (const [nome, ok, detalhe] of portoes9) console.log(`${ok ? '✓' : '·'} portão 9: ${nome} (${detalhe})`);
for (const [nome, ok, detalhe] of portoes10) console.log(`${ok ? '✓' : '·'} portão 10: ${nome} (${detalhe})`);
for (const [nome, ok, detalhe] of portoes11) console.log(`${ok ? '✓' : '·'} portão A: ${nome} (${detalhe})`);
for (const [nome, ok, detalhe] of portoesB) console.log(`${ok ? '✓' : '·'} portão B: ${nome} (${detalhe})`);
for (const [nome, ok, detalhe] of portoesC) console.log(`${ok ? '✓' : '·'} portão C: ${nome} (${detalhe})`);
for (const [nome, ok, detalhe] of portoesD) console.log(`${ok ? '✓' : '·'} portão D: ${nome} (${detalhe})`);
for (const [nome, ok, detalhe] of portoesE) console.log(`${ok ? '✓' : '·'} portão E: ${nome} (${detalhe})`);
for (const [nome, ok, detalhe] of portoesF) console.log(`${ok ? '✓' : '·'} portão F: ${nome} (${detalhe})`);
for (const [nome, ok, detalhe] of portoesOmega1) console.log(`${ok ? '✓' : '·'} portão Ω1: ${nome} (${detalhe})`);
for (const [nome, ok, detalhe] of portoesOmega2) console.log(`${ok ? '✓' : '·'} portão Ω2: ${nome} (${detalhe})`);
for (const [nome, ok, detalhe] of portoesOmega3) console.log(`${ok ? '✓' : '·'} portão Ω3: ${nome} (${detalhe})`);
for (const [nome, ok, detalhe] of portoesOmega4) console.log(`${ok ? '✓' : '·'} portão Ω4: ${nome} (${detalhe})`);
for (const [nome, ok, detalhe] of portoesOmega5) console.log(`${ok ? '✓' : '·'} portão Ω5: ${nome} (${detalhe})`);
for (const [nome, ok, detalhe] of portoesOmega6) console.log(`${ok ? '✓' : '·'} portão Ω6: ${nome} (${detalhe})`);
for (const [nome, ok, detalhe] of portoesH6) console.log(`${ok ? '✓' : '·'} portão H6: ${nome} (${detalhe})`);
for (const [nome, ok, detalhe] of portoesH7) console.log(`${ok ? '✓' : '·'} portão H7: ${nome} (${detalhe})`);
for (const [nome, ok, detalhe] of portoesS1) console.log(`${ok ? '✓' : '·'} portão S1: ${nome} (${detalhe})`);
for (const [nome, ok, detalhe] of portoesS2) console.log(`${ok ? '✓' : '·'} portão S2: ${nome} (${detalhe})`);
for (const [nome, ok, detalhe] of portoesS3) console.log(`${ok ? '✓' : '·'} portão S3: ${nome} (${detalhe})`);
for (const [nome, ok, detalhe] of portoesS4) console.log(`${ok ? '✓' : '·'} portão S4: ${nome} (${detalhe})`);
for (const [nome, ok, detalhe] of portoesS5) console.log(`${ok ? '✓' : '·'} portão S5: ${nome} (${detalhe})`);
for (const [nome, ok, detalhe] of portoesS6) console.log(`${ok ? '✓' : '·'} portão S6: ${nome} (${detalhe})`);
console.log(`Perfis (aleatória): ${porPerfil.map((p) => `${p.perfil} n=${p.n} p10 ${formatarDinheiro(p.p10)} p50 ${formatarDinheiro(p.p50)} p90 ${formatarDinheiro(p.p90)}`).join(' · ')}`);
console.log(`Origens escolhidas: ${porOrigem.map((o) => `${o.nome} ${formatarDinheiro(o.patrimonio)}`).join(' · ')}`);
console.log(
  `Saturação V5 ${pct(satV(sat, 5))} · V20 ${pct(satV(sat, 20))} · com regras ${pct(satV(satRegras, 5))} · assinaturas/1000 ${num(assinaturas, 0)} (destino ${num(destinos, 0)}) · ` +
    `mobilidade diag ${pct(mob.diagonal)} ρ ${num(mob.spearman, 2)} · p90/p10 ${Number.isFinite(razao9010) ? num(razao9010, 1) : 'p10≤0'} · desvio felicidade ${num(desvioFelicidade, 2)} · ` +
    `negativas ${pct(negativas)} · jogador ${pct(parteJogador)} · toques ${num(toques, 1)} · ${num(msPorVida, 2)} ms/vida`,
);
console.log(
  `Falsos dilemas: ${dilemasFalsos.length} (${dilemas.map((d) => `${NOME_DO_BOLSO[d.bolso]} ${d.falsos.length}`).join(' · ')}) · ` +
    `arriscar nunca compensa: ${dilemas.map((d) => `${NOME_DO_BOLSO[d.bolso]} ${d.risco.achados.length} de ${d.risco.avaliados}`).join(' · ')}`,
);
console.log(`Idade média ${num(media(idades))} · patrimônio mediano ${formatarDinheiro(percentil(patOrd, 50))} · felicidade média ${num(media(felicidades))}`);
for (const r of porEstrategia) {
  console.log(`  ${r.estrategia.padEnd(10)} idade ${num(r.idade)} · patrimônio ${formatarDinheiro(r.patrimonio)} · felicidade ${num(r.felicidade)} · storylets ${num(r.eventos)} · ações ${num(r.acoes)} · V5 ${pct(r.saturacaoV5, 0)}`);
}
if (impossiveis.length) console.log(`Mortos: ${impossiveis.join(', ')}`);
if (alcancadas.size) console.log(`Aviso, não apareceram mas podem acontecer: ${avisoDasAlcancadas}`);
// A margem da meta "zero mortos": quem apareceu até 5 vezes pode sumir na próxima mudança, sem ninguém ter mexido nele.
const porUmFio = c.storylets.map((x) => [x.id, ocorrencias.get(x.id) ?? 0] as const).filter(([, n]) => n <= 5).sort((a, b) => a[1] - b[1]);
// `--cenas=59-vida-inteira,91-piloto`: quantas vezes cada cena desses arquivos aconteceu.
const arquivos = process.argv.find((a) => a.startsWith('--cenas='))?.slice(8).split(',') ?? [];
for (const f of arquivos) {
  const ids = (JSON.parse(readFileSync(`conteudo/storylets/${f}.json`, 'utf8')) as { id: string }[]).map((x) => x.id);
  console.log(`Cenas de ${f}: ${ids.map((id) => `${id} ${ocorrencias.get(id) ?? 0}`).join(', ')}`);
}
if (porUmFio.length) console.log(`Por um fio (vezes): ${porUmFio.map(([id, n]) => `${id} ${n}`).join(', ')}`);
if (raros.length) console.log(`Raros: ${raros.join(', ')}`);
if (inertes.length) console.log(`Qualidades inertes: ${inertes.join(', ')}`);
process.exit(metas.every(([, ok]) => ok) ? 0 : 1);

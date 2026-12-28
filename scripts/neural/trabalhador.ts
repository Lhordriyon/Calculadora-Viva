/** O trabalhador do observatório: joga trilhas de robôs e vidas do jogador neural num núcleo à parte. */
import { parentPort, workerData } from 'node:worker_threads';
import type { VidaObservada } from '../../src/motor/observacao.ts';
import type { EscolhaOrigem } from '../../src/motor/origem.ts';
import { carregarConteudo } from '../disco.ts';
import { explorar, type Jeito } from './explorador.ts';
import { JogadorNeural, type PesosDoJogador } from './jogador.ts';
import { estudarOMundo } from './prova.ts';
import { jogarTrilha, type Trilha } from './trilhas.ts';

export type Tarefa = { t: 'trilha'; trilha: Trilha } | { t: 'explorar'; jeito: Jeito; semente: number; origem: EscolhaOrigem } | { t: 'mundo'; vidas: VidaObservada[] };

const c = carregarConteudo();
const dados = workerData as { jogador?: PesosDoJogador } | undefined;
const jogador = dados?.jogador ? JogadorNeural.de(dados.jogador) : null;
parentPort?.on('message', ({ i, tarefa }: { i: number; tarefa: Tarefa }) => {
  const resposta = tarefa.t === 'trilha' ? jogarTrilha(c, tarefa.trilha) : tarefa.t === 'mundo' ? estudarOMundo(tarefa.vidas) : explorar(c, jogador!, tarefa.jeito, tarefa.semente, tarefa.origem);
  parentPort!.postMessage({ i, resposta });
});

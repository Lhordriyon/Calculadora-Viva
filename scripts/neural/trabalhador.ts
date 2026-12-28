/** O trabalhador do observatório: joga trilhas de robôs e vidas do jogador neural num núcleo à parte. */
import { parentPort, workerData } from 'node:worker_threads';
import type { EscolhaOrigem } from '../../src/motor/origem.ts';
import { carregarConteudo } from '../disco.ts';
import { explorar, type Jeito } from './explorador.ts';
import { JogadorNeural, type PesosDoJogador } from './jogador.ts';
import { jogarTrilha, type Trilha } from './trilhas.ts';

export type Tarefa = { t: 'trilha'; trilha: Trilha } | { t: 'explorar'; jeito: Jeito; semente: number; origem: EscolhaOrigem };

const c = carregarConteudo();
const dados = workerData as { jogador?: PesosDoJogador } | undefined;
const jogador = dados?.jogador ? JogadorNeural.de(dados.jogador) : null;
parentPort?.on('message', ({ i, tarefa }: { i: number; tarefa: Tarefa }) => {
  parentPort!.postMessage({ i, resposta: tarefa.t === 'trilha' ? jogarTrilha(c, tarefa.trilha) : explorar(c, jogador!, tarefa.jeito, tarefa.semente, tarefa.origem) });
});

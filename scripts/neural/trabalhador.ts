/** O trabalhador do observatório: joga trilhas de robôs num núcleo à parte. */
import { parentPort } from 'node:worker_threads';
import { carregarConteudo } from '../disco.ts';
import { jogarTrilha, type Trilha } from './trilhas.ts';

export type Tarefa = { t: 'trilha'; trilha: Trilha };

const c = carregarConteudo();
parentPort?.on('message', ({ i, tarefa }: { i: number; tarefa: Tarefa }) => {
  parentPort!.postMessage({ i, resposta: jogarTrilha(c, tarefa.trilha) });
});

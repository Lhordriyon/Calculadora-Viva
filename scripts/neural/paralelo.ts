/** Um trabalhador por núcleo: divide as tarefas do observatório e devolve as respostas na ordem pedida. */
import { cpus } from 'node:os';
import { Worker } from 'node:worker_threads';
import type { Tarefa } from './trabalhador.ts';

export async function emParalelo<T>(tarefas: readonly Tarefa[], dados?: unknown): Promise<T[]> {
  const respostas: T[] = new Array<T>(tarefas.length);
  let proxima = 0;
  const quantos = Math.min(cpus().length, tarefas.length);
  await Promise.all(
    Array.from({ length: quantos }, () =>
      new Promise<void>((pronto, falhou) => {
        const w = new Worker(new URL('./trabalhador.ts', import.meta.url), { workerData: dados });
        const mandar = (): void => {
          if (proxima >= tarefas.length) {
            void w.terminate();
            pronto();
            return;
          }
          const i = proxima++;
          w.postMessage({ i, tarefa: tarefas[i] });
        };
        w.on('message', (m: { i: number; resposta: T }) => {
          respostas[m.i] = m.resposta;
          mandar();
        });
        w.on('error', falhou);
        mandar();
      }),
    ),
  );
  return respostas;
}

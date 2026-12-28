/**
 * node scripts/raras.ts [--vidas=1400] [--semente=9000]: em quantas vidas cada história cabia (algum ano com as condições
 * dela) e em quantas aconteceu. A que cabe em muita vida e quase nunca acontece perde a vez, e pede peso; a que nunca
 * cabe pede outra condição. O túnel só vê a que morreu; isto mostra as que estão por um fio, e por quê.
 */
import { passo } from '../test/apoio.ts';
import { ESTRATEGIAS } from '../src/motor/robos.ts';
import { criarRng } from '../src/motor/rng.ts';
import { atoresPossiveis, elegivel } from '../src/motor/storylets.ts';
import { nascer } from '../src/motor/vida.ts';
import { carregarConteudo } from './disco.ts';

const opcao = (nome: string, padrao: number): number => Number(process.argv.find((a) => a.startsWith(`--${nome}=`))?.split('=')[1] ?? padrao);
const N = opcao('vidas', 1400);
const SEMENTE = opcao('semente', 9000);
const c = carregarConteudo();
const cabia = new Map<string, number>();
const viu = new Map<string, number>();
const mais = (m: Map<string, number>, id: string): unknown => m.set(id, (m.get(id) ?? 0) + 1);
const sorteaveis = c.storylets.filter((s) => !s.apenasAgendado && s.tipo !== 'acao' && s.tipo !== 'jogada');

for (let i = 0; i < N; i++) {
  const e = nascer(c, { semente: SEMENTE + i, ano: 2026 });
  const robo = criarRng(SEMENTE + i);
  const coube = new Set<string>();
  let idade = -1;
  while (e.vivo) {
    passo(e, c, robo, ESTRATEGIAS[i % ESTRATEGIAS.length]!);
    if (e.idade === idade || !e.vivo) continue;
    idade = e.idade;
    for (const s of sorteaveis) if (!coube.has(s.id) && atoresPossiveis(s, e).some((a) => elegivel(s, e, a))) coube.add(s.id);
  }
  for (const id of coube) mais(cabia, id);
  for (const id of new Set(e.historico.map((h) => h.ref ?? ''))) mais(viu, id);
}

const linhas = sorteaveis.map((s) => ({ id: s.id, cabia: cabia.get(s.id) ?? 0, viu: viu.get(s.id) ?? 0, peso: s.peso ?? 1 })).filter((x) => x.viu / N < 0.0015);
const mostrar = (titulo: string, l: typeof linhas): void => console.log(`\n${titulo} (${l.length}):\n${l.sort((a, b) => b.cabia - a.cabia).map((x) => `  ${x.id}: ${x.viu} de ${x.cabia} (peso ${x.peso})`).join('\n')}`);
console.log(`${N} vidas; as que acontecem em menos de 0,15%:`);
mostrar('Cabem e perdem a vez', linhas.filter((x) => x.cabia >= N / 700));
mostrar('Quase nunca cabem', linhas.filter((x) => x.cabia < N / 700));

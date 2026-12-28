/**
 * Tyche: quanto do fim de uma vida é sorte e quanto é escolha. Os mesmos nascimentos são jogados pelas mesmas quatro
 * estratégias, várias vezes, cada vez com outro sorteio dali em diante. A variação do fim se reparte em três: o berço
 * (onde se nasceu), o jeito de jogar e o acaso (o resto, e o encontro dos dois). Só mede: `npm run sorte`, com
 * `--nascimentos=40 --vezes=3`.
 */
import { patrimonioTotal } from '../src/motor/campos.ts';
import { ESTRATEGIAS } from '../src/motor/robos.ts';
import { criarRng, misturar } from '../src/motor/rng.ts';
import { nascer } from '../src/motor/vida.ts';
import { carregarConteudo } from './disco.ts';
import { ANO, viver } from './tunel-vida.ts';

const arg = (nome: string, padrao: number): number => Number(process.argv.find((a) => a.startsWith(`--${nome}=`))?.split('=')[1] ?? padrao);
const [N, V] = [arg('nascimentos', 40), arg('vezes', 3)];
const c = carregarConteudo();

type Fim = Record<'idade' | 'dinheiro' | 'alegria', number>;
const fins: { n: number; e: string; f: Fim }[] = [];
for (let n = 0; n < N; n++)
  for (const e of ESTRATEGIAS)
    for (let v = 0; v < V; v++) {
      const vida = nascer(c, { semente: misturar(28_12, n), ano: ANO });
      vida.rng = criarRng(misturar(n, v, 77));
      viver(c, vida, e, criarRng(misturar(n, v, 78)), undefined);
      const p = patrimonioTotal(vida);
      fins.push({ n, e, f: { idade: vida.idade, dinheiro: Math.sign(p) * Math.log10(1 + Math.abs(p)), alegria: vida.somaFelicidade / Math.max(1, vida.idade) } });
    }

const media = (xs: number[]): number => xs.reduce((s, x) => s + x, 0) / xs.length;
/** A variação das médias de cada grupo, sem a parte que o acaso põe nelas. */
function parte(k: keyof Fim, chave: (x: (typeof fins)[number]) => string | number, dentro: number): number {
  const grupos = new Map<string | number, number[]>();
  for (const x of fins) grupos.set(chave(x), [...(grupos.get(chave(x)) ?? []), x.f[k]]);
  const m = media(fins.map((x) => x.f[k]));
  const medias = [...grupos.values()];
  return Math.max(0, media(medias.map((g) => (media(g) - m) ** 2)) - dentro / medias[0]!.length);
}
console.log(`${fins.length} vidas: ${N} berços × ${ESTRATEGIAS.length} jeitos × ${V} sorteios`);
console.log('            berço   jeito   acaso');
for (const k of ['idade', 'dinheiro', 'alegria'] as const) {
  const m = media(fins.map((x) => x.f[k]));
  const total = media(fins.map((x) => (x.f[k] - m) ** 2));
  const [berco, jeito] = [parte(k, (x) => x.n, total), parte(k, (x) => x.e, total)].map((x) => x / total);
  console.log(`${k.padEnd(10)} ${[berco!, jeito!, 1 - berco! - jeito!].map((x) => `${Math.round(x * 100)}%`.padStart(6)).join('  ')}`);
}

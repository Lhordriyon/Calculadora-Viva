/**
 * O treino do Daimon (I-289): vidas em que as escolhas são sorteadas mostram o que cada opção faz quatro anos depois, e
 * a rede aprende a prever isso. Como a escolha foi sorteada, a diferença é da opção, não de quem a escolheu.
 * `npm run daimon` treina, grava os pesos em `src/motor/daimon-pesos.ts` e compara com as vidas sorteadas.
 */
import { writeFileSync } from 'node:fs';
import { carregarConteudo } from '../disco.ts';
import { jaAgiu } from '../../src/motor/acoes.ts';
import { patrimonioTotal } from '../../src/motor/campos.ts';
import { motivoParaNaoOperar, operar } from '../../src/motor/carteira.ts';
import type { Conteudo } from '../../src/motor/conteudo.ts';
import { entradaDoDaimon, lacosDe, viverSozinho, zeros } from '../../src/motor/daimon.ts';
import { decidir, decidirAcao, decidirDinheiro, type Estrategia } from '../../src/motor/robos.ts';
import { criarRng, misturar } from '../../src/motor/rng.ts';
import type { EstadoVida } from '../../src/motor/tipos.ts';
import { agir, avancarAno, escolher, nascer } from '../../src/motor/vida.ts';
import { resumirVida } from '../../src/motor/virada.ts';
import { PESOS_DO_DAIMON } from '../../src/motor/daimon-pesos.ts';
import { embaralhar, Rede } from './rede.ts';

const opcao = (nome: string, padrao: number): number => Number(process.argv.find((a) => a.startsWith(`--${nome}=`))?.split('=')[1] ?? padrao);
const HORIZONTE = 4;
const medir = (e: EstadoVida): number[] => {
  const n = e.entidades['eu']!.n;
  return [(n['felicidade'] ?? 0) / 10, e.vivo ? (n['saude'] ?? 0) / 10 : -5, zeros(patrimonioTotal(e) / 1000) * 2, lacosDe(e) / 10];
};

interface Exemplo {
  x: number[];
  y: number[];
}

function viverSorteado(c: Conteudo, semente: number, exemplos: Exemplo[]): EstadoVida {
  const e = nascer(c, { semente, ano: 2026 });
  const r = criarRng(misturar(semente, 5));
  const mao: Estrategia = semente % 2 ? 'cautelosa' : 'arriscada';
  let abertos: { ate: number; x: number[]; antes: number[] }[] = [];
  const fechar = (todos: boolean): void => {
    const agora = medir(e);
    abertos = abertos.filter((a) => {
      if (!todos && e.idade < a.ate) return true;
      exemplos.push({ x: a.x, y: agora.map((v, k) => Math.max(-4, Math.min(4, v - a.antes[k]!))) });
      return false;
    });
  };
  while (e.vivo) {
    if (e.pendente) {
      const i = decidir('aleatoria', e, c, r);
      const s = c.porId.get(e.pendente.storylet)!;
      if (e.pendente.opcoes.filter((o) => o.disponivel).length > 1 && s.escolhas) abertos.push({ ate: e.idade + HORIZONTE, x: entradaDoDaimon(s, i, e), antes: medir(e) });
      escolher(e, c, i);
      continue;
    }
    for (const op of decidirDinheiro(mao, e, c, r)) if (motivoParaNaoOperar(e, c, op) === null) operar(e, c, op);
    for (let a = decidirAcao(mao, e, c, r); a && e.vivo && !e.pendente; a = jaAgiu(e) ? null : decidirAcao(mao, e, c, r)) agir(e, c, a.verbo, a.escolha);
    if (e.vivo && !e.pendente) avancarAno(e, c);
    fechar(!e.vivo);
  }
  fechar(true);
  return e;
}

const c = carregarConteudo();
const VIDAS = opcao('vidas', 1500);
if (!process.argv.includes('--so-comparar')) {
  const exemplos: Exemplo[] = [];
  for (let i = 0; i < VIDAS; i++) viverSorteado(c, 500_000 + i, exemplos);
  const r = criarRng(289);
  embaralhar(exemplos, r);
  const prova = exemplos.splice(0, Math.floor(exemplos.length / 10));
  const rede = new Rede([exemplos[0]!.x.length, 20, 4], 289);
  const erro = (lista: Exemplo[]): number => lista.reduce((s, t) => s + [...rede.prever(t.x)].reduce((q, v, k) => q + (v - t.y[k]!) ** 2, 0), 0) / lista.length / 4;
  console.log(`${exemplos.length} decisões para aprender, ${prova.length} para provar. Erro antes: ${erro(prova).toFixed(3)}`);
  const EPOCAS = opcao('epocas', 12);
  for (let ep = 0; ep < EPOCAS; ep++) {
    const taxa = 0.003 * (1 - ep / EPOCAS) + 0.0002;
    embaralhar(exemplos, r).forEach((t, n) => {
      const p = rede.prever(t.x);
      rede.corrigir(t.y.map((v, k) => p[k]! - v));
      if (n % 64 === 63) rede.passo(taxa);
    });
    rede.passo(taxa);
    console.log(`época ${ep + 1}: ${erro(prova).toFixed(3)}`);
  }
  const g = rede.guardar();
  Object.assign(PESOS_DO_DAIMON, { versao: PESOS_DO_DAIMON.versao + 1, tamanhos: g.tamanhos, w: g.w.map((w) => w.map((v) => Math.round(v * 1000) / 1000)) });
  writeFileSync(
    new URL('../../src/motor/daimon-pesos.ts', import.meta.url),
    `/** Os pesos do Daimon, treinados na bancada (\`npm run daimon\`: ${VIDAS} vidas de escolhas sorteadas). Não se muda à mão. */\nexport const PESOS_DO_DAIMON: { versao: number; tamanhos: number[]; w: number[][] } = ${JSON.stringify(PESOS_DO_DAIMON)};\n`,
  );
}

const PROVA = opcao('prova', 240);
const soma = { sorteio: [0, 0, 0, 0], daimon: [0, 0, 0, 0] };
for (let i = 0; i < PROVA; i++) {
  const semente = 900_000 + i;
  for (const [quem, e] of [['sorteio', viverSorteado(c, semente, [])], ['daimon', viverSozinho(nascer(c, { semente, ano: 2026 }), c)]] as const) {
    const v = resumirVida(e, c);
    [e.idade, v.felicidadeMedia, zeros(v.patrimonio), lacosDe(e)].forEach((x, k) => void (soma[quem][k]! += x / PROVA));
  }
}
for (const [quem, [idade, alegria, dinheiro, lacos]] of Object.entries(soma)) console.log(`${quem.padEnd(8)} idade ${idade!.toFixed(1)} · alegria ${alegria!.toFixed(1)} · dinheiro 10^${dinheiro!.toFixed(2)} · laços ${lacos!.toFixed(1)}`);

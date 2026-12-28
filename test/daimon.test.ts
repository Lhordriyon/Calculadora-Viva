import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { PESOS_DO_DAIMON } from '../src/motor/daimon-pesos.ts';
import { decidirDaimon, entradaDoDaimon, geracaoSozinha, prever, TRACOS, viverSozinho } from '../src/motor/daimon.ts';
import { herdeiroPossivel } from '../src/motor/herdeiro.ts';
import { conferirEstado } from '../src/motor/invariantes.ts';
import { criarRng } from '../src/motor/rng.ts';
import type { EstadoVida } from '../src/motor/tipos.ts';
import { avancarAno, escolher, nascer } from '../src/motor/vida.ts';
import { resumirVida } from '../src/motor/virada.ts';
import { viverAteOFim } from './apoio.ts';

const c = carregarConteudo();

describe('o Daimon (I-289)', () => {
  it('os pesos cabem na entrada e são números', () => {
    const [n, ...resto] = PESOS_DO_DAIMON.tamanhos;
    expect(n).toBe(TRACOS.length - 1 + 6);
    expect(resto.at(-1)).toBe(4);
    PESOS_DO_DAIMON.w.forEach((w, k) => expect(w.length).toBe(PESOS_DO_DAIMON.tamanhos[k + 1]! * (PESOS_DO_DAIMON.tamanhos[k]! + 1)));
    expect(PESOS_DO_DAIMON.w.flat().every(Number.isFinite)).toBe(true);
    expect(PESOS_DO_DAIMON.w.flat().some((v) => v !== 0)).toBe(true);
  });

  it('a vida por conta própria sai igual duas vezes, inteira e sem quebrar lei', () => {
    const uma = viverSozinho(nascer(c, { semente: 12, ano: 2026 }), c);
    expect(uma.vivo).toBe(false);
    expect(uma.porConta).toBe(true);
    expect(conferirEstado(uma, c)).toEqual([]);
    expect(JSON.stringify(viverSozinho(nascer(c, { semente: 12, ano: 2026 }), c))).toBe(JSON.stringify(uma));
  });

  it('quem prevê acerta o óbvio: a opção que alegra promete mais alegria que a que entristece', () => {
    const e = nascer(c, { semente: 12, ano: 2026 });
    const x = entradaDoDaimon(c.porId.get('a_mao_na_mochila')!, 0, e);
    const com = (v: number): number => prever(x.map((n, i) => (i === TRACOS.indexOf('felicidade') ? v : n)))[0];
    expect(com(2)).toBeGreaterThan(com(-2));
  });

  it('o jeito muda a escolha: em muitas pendências iguais, gente diferente responde diferente', () => {
    let diferentes = 0;
    let total = 0;
    for (let s = 1; s <= 12; s++) {
      const e = nascer(c, { semente: s, ano: 2026 });
      const r = criarRng(s);
      while (e.vivo && e.idade < 60) {
        if (e.pendente) {
          const de = (t: string): number => {
            const x: EstadoVida = { ...e, entidades: { ...e.entidades, eu: { ...e.entidades['eu']!, t: { ...e.entidades['eu']!.t, traco: t } } } };
            return decidirDaimon(x, c, criarRng(1));
          };
          total++;
          if (de('carismatico') !== de('teimoso')) diferentes++;
          viverUmaEscolha(e, r);
        } else avancarAno(e, c);
      }
    }
    expect(total).toBeGreaterThan(100);
    expect(diferentes / total).toBeGreaterThan(0.03);
  });

  it('a geração sozinha herda de verdade e deixa quem continue', () => {
    let gente = 0;
    for (let s = 1; s < 30 && gente < 3; s++) {
      const morta = viverAteOFim(nascer(c, { semente: s, ano: 2026 }), c, s, 'cautelosa');
      if (!herdeiroPossivel(morta, c)) continue;
      const nova = geracaoSozinha(morta, c);
      expect(nova.vivo).toBe(false);
      expect(nova.dinastia?.geracao).toBe(2);
      expect(conferirEstado(nova, c)).toEqual([]);
      // A alegria média é dos anos que esta pessoa viveu aqui, não dos que vieram antes da herança.
      expect(resumirVida(nova, c).felicidadeMedia).toBeGreaterThan(30);
      gente++;
    }
    expect(gente).toBe(3);
  });
});

function viverUmaEscolha(e: EstadoVida, r: ReturnType<typeof criarRng>): void {
  escolher(e, c, decidirDaimon(e, c, r));
}

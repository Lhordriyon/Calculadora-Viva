import { describe, expect, it } from 'vitest';
import { conteudo } from '../src/conteudo.ts';
import { salarioDoCargo, subirDeCargo } from '../src/motor/carreira.ts';
import { ganhar } from '../src/motor/livro.ts';
import { previaDaMudanca } from '../src/motor/mudanca.ts';
import type { EstadoVida, Mudanca } from '../src/motor/tipos.ts';
import { nascer } from '../src/motor/vida.ts';

const c = conteudo;

function craque(nivel: number): EstadoVida {
  const e = nascer(c, { semente: 5, ano: 2026, origem: { cidade: 'Recife' } });
  e.idade = 26;
  e.ano += 26;
  const eu = e.entidades['eu']!;
  for (const q of ['servidor', 'empreendedor', 'socio', 'herdeiro_negocio']) delete eu.q[q];
  ganhar(e, [], 'eu', 'independente', null);
  const def = c.mundo.carreiras.find((k) => k.id === 'jogador_futebol')!;
  eu.t['carreira'] = def.id;
  Object.assign(eu.n, { nivel, renda: salarioDoCargo(def, nivel), dinheiro: 500_000 });
  return e;
}

describe('o degrau perdido leva o salário dele (I-542)', () => {
  it('mudar de cidade, cair um degrau e subir de novo não multiplica a renda', () => {
    for (const nivel of [1, 2]) {
      const e = craque(nivel);
      const eu = e.entidades['eu']!;
      const p = previaDaMudanca(e, c, 'Curitiba')!;
      expect(p.trabalho).toBe('procura');
      Object.assign(eu.n, { nivel: nivel - 1, renda: p.rendaRecomeco });
      const reg: Mudanca[] = [];
      subirDeCargo(e, c, reg);
      expect(eu.n['renda']!).toBeLessThanOrEqual(p.rendaLa * 1.001);
    }
  });

  it('no primeiro degrau, recomeça por 70% do que ganharia', () => {
    const p = previaDaMudanca(craque(0), c, 'Curitiba')!;
    expect(p.rendaRecomeco).toBeCloseTo(p.rendaLa * 0.7);
  });
});

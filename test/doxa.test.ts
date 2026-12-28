import { expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { anoDaCrenca, crencaDe, crencaNoVoto } from '../src/motor/doxa.ts';
import { DOXA } from '../src/motor/regras.ts';
import { nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();

it('Doxa: a crença anda devagar para o que o país vê, e pesa no voto dos dois lados', () => {
  const e = nascer(c, { semente: 5, ano: 2026 });
  const n = e.entidades['pais']!.n;
  expect(crencaDe(e)).toBe(50);
  Object.assign(n, { aprovacao: 12, inflacao: 18, violencia: 40, pobreza: 40, educacao: 30 });
  for (let i = 0; i < 20; i++) {
    const antes = crencaDe(e);
    anoDaCrenca(e, []);
    expect(Math.abs(crencaDe(e) - antes)).toBeLessThanOrEqual(DOXA.passo + 0.051);
  }
  expect(crencaDe(e)).toBeLessThan(30);
  expect(crencaNoVoto(e, true)).toBeLessThan(0);
  expect(crencaNoVoto(e, false)).toBeGreaterThan(0);
});

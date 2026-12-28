import { expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { criarRng } from '../src/motor/rng.ts';
import { felicidadeDeBase, nascer, rotinaNoHumor } from '../src/motor/vida.ts';
import { passo } from './apoio.ts';

const c = carregarConteudo();

it('nunca arriscar custa alegria, devagar e com teto; tentar zera a conta', () => {
  const e = nascer(c, { semente: 3, ano: 2026 });
  const eu = e.entidades['eu']!;
  const base = felicidadeDeBase(e, c);
  eu.n['sem_arriscar'] = 3;
  expect(rotinaNoHumor(e)).toBe(0);
  eu.n['sem_arriscar'] = 60;
  expect(base - felicidadeDeBase(e, c)).toBeCloseTo(16);
  eu.n['sem_arriscar'] = 0;
  const r = criarRng(3);
  let zerou = 0;
  while (e.vivo) passo(e, c, r, 'aleatoria');
  for (const h of e.historico) if (h.causa === 'escolha' && h.mudancas?.some((m) => m.c === 'eu.sem_arriscar')) zerou++;
  expect(zerou).toBeGreaterThan(0);
});

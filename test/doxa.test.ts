import { expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { anoDaCrenca, crencaDe, crencaNoVoto, noticiaDaCrenca } from '../src/motor/doxa.ts';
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

it('Doxa: o país que cansa vira notícia uma vez, com o que mais pesou e a causa; e o cansaço que passa também (I-493)', () => {
  const e = nascer(c, { semente: 5, ano: 2026 });
  e.idade = 40;
  const n = e.entidades['pais']!.n;
  Object.assign(n, { aprovacao: 45, inflacao: 16, violencia: 22, pobreza: 22, crenca: -14 });
  noticiaDaCrenca(e, c);
  noticiaDaCrenca(e, c);
  const linhas = () => e.historico.filter((h) => h.ref?.startsWith('crenca:'));
  expect(linhas().map((h) => h.ref)).toEqual(['crenca:cansou']);
  expect(c.mundo.crenca.cansou.inflacao).toContain(linhas()[0]!.texto);
  e.ano += DOXA.entreNoticias;
  n['crenca'] = -2;
  noticiaDaCrenca(e, c);
  expect(linhas().map((h) => h.ref)).toEqual(['crenca:cansou', 'crenca:passou']);
  // A queda de quem joga é a causa do cansaço que veio dela.
  const queda = { ...e.historico[0]!, id: 900, ano: e.ano, ref: 'queda_do_cargo' };
  e.historico.push(queda);
  e.ano += DOXA.entreNoticias;
  Object.assign(n, { inflacao: 4, crenca: -20 });
  noticiaDaCrenca(e, c);
  expect(linhas().at(-1)!.causas).toEqual([900]);
});

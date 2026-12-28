import { expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { bercoNoAno, filhosAMais, irmaosAMais, maisUmACaminho, riscoDoBerco } from '../src/motor/cloto.ts';
import { nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();
const irmaos = (ano: number, n = 300): number => {
  let s = 0;
  for (let i = 1; i <= n; i++) {
    const e = nascer(c, { semente: i, ano });
    s += Object.keys(e.entidades).filter((k) => k.startsWith('irmao')).length + e.agenda.filter((a) => a.evento === 'irmao_nasce').length;
  }
  return s / n;
};

it('a família tem o tamanho da época, e a de hoje não muda', () => {
  for (const f of [filhosAMais, maisUmACaminho]) expect(f(2026)).toBe(0);
  expect(irmaosAMais(2026, 0)).toBe(0);
  expect(riscoDoBerco(2026, 0)).toBe(0);
  expect(irmaos(1900)).toBeGreaterThan(irmaos(1990) + 0.8);
  expect(irmaos(1990)).toBeGreaterThan(irmaos(2026) + 0.5);
});

it('a pobreza pesa no berço, e o risco cai com os anos', () => {
  expect(riscoDoBerco(1900, 0)).toBeGreaterThan(3 * riscoDoBerco(1900, 5));
  expect(riscoDoBerco(1900, 2)).toBeGreaterThan(riscoDoBerco(1970, 2));
  expect(riscoDoBerco(1970, 2)).toBeGreaterThan(riscoDoBerco(1995, 2));
});

it('o risco é só da criança pequena da família, até os quatro anos', () => {
  const e = Array.from({ length: 40 }, (_, i) => nascer(c, { semente: i + 1, ano: 1900 })).find((x) => x.entidades['irmao'])!;
  const irmao = e.entidades['irmao']!;
  const com = (idade: number): number => bercoNoAno(e, 'irmao', { ...irmao, nascimento: e.ano - idade });
  expect(com(1)).toBeGreaterThan(com(2));
  expect(com(4)).toBeGreaterThan(0);
  expect(com(5)).toBe(0);
  expect(bercoNoAno(e, 'mae', { ...irmao, nascimento: e.ano - 2 })).toBe(0);
});

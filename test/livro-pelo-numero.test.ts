/** A causa se acha pelo número da entrada, e não pela posição dela no livro (I-451). */
import { readdirSync, readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { entradaDe } from '../src/motor/campos.ts';
import { criarRng } from '../src/motor/rng.ts';
import { nascer } from '../src/motor/vida.ts';
import { passo } from './apoio.ts';

const c = carregarConteudo();

it('toda causa do livro acha a entrada dela, que veio antes ou no mesmo ano', () => {
  let trocadas = 0;
  for (let s = 1; s <= 12; s++) {
    const e = nascer(c, { semente: s, ano: 2026 });
    const r = criarRng(s);
    while (e.vivo) passo(e, c, r, s % 2 ? 'arriscada' : 'aleatoria');
    for (const h of e.historico) {
      expect(entradaDe(e, h.id)).toBe(h);
      for (const id of h.causas ?? []) {
        const causa = entradaDe(e, id);
        expect(causa, `semente ${s}: a causa ${id} de ${h.ref}`).toBeDefined();
        expect(causa!.ano).toBeLessThanOrEqual(h.ano);
        if (e.historico[id] !== causa) trocadas++;
      }
    }
  }
  // Se um dia a posição for sempre o número, esta regra pode sair.
  expect(trocadas).toBeGreaterThan(0);
  expect(entradaDe(nascer(c, { semente: 1, ano: 2026 }), null)).toBeUndefined();
});

it('ninguém no motor lê o livro pela posição usando um número de entrada', () => {
  for (const nome of readdirSync('src/motor')) {
    const texto = readFileSync(`src/motor/${nome}`, 'utf8');
    expect(texto.match(/historico\[[^\]]*(origem|causa|\bid\b)[^\]]*\]/g), nome).toBeNull();
  }
});

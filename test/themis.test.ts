import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { ARQUIVOS_DA_LEI, leiMexida } from '../scripts/themis.ts';

it('Themis: a lei só muda com o motivo escrito (npm run selar -- "o motivo")', () => {
  expect(leiMexida()).toEqual([]);
  const registro = readFileSync(new URL('../docs/visao/registro-da-lei.md', import.meta.url), 'utf8');
  for (const a of ARQUIVOS_DA_LEI) expect(registro).toContain(a);
});

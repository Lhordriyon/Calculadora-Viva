import { expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { CENAS_DE_DOIS } from '../src/motor/eris.ts';
import { criarRng } from '../src/motor/rng.ts';
import { nascer } from '../src/motor/vida.ts';
import { passo } from './apoio.ts';

const c = carregarConteudo();

it('Éris: toda briga tem dois nomes e um motivo de verdade, e a escolha chega aos dois', () => {
  let n = 0;
  let aosDois = 0;
  for (let s = 1; s <= 60 && n < 6; s++) {
    const e = nascer(c, { semente: s, ano: 2026 });
    const r = criarRng(s);
    while (e.vivo) passo(e, c, r, s % 2 ? 'arriscada' : 'aleatoria');
    for (const h of e.historico) {
      if (!CENAS_DE_DOIS.has(h.ref ?? '')) continue;
      n++;
      expect(h.texto).not.toContain('{');
      const motivo = e.historico.find((x) => x.id === h.causas![0])!;
      expect(motivo.ref === 'regra:plano_nao' || motivo.mudancas!.some((m) => m.c.endsWith('.rompido'))).toBe(true);
      if (new Set((h.mudancas ?? []).filter((m) => /\.(vinculo|magoa)$/.test(m.c)).map((m) => m.c.split('.')[0])).size > 1) aosDois++;
    }
  }
  expect(n).toBeGreaterThan(2);
  expect(aosDois).toBeGreaterThan(0);
});

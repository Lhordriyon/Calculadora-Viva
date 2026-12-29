/** As escolhas pequenas voltam (I-286): o costume sai do livro, a cena cita duas escolhas de verdade e nunca as mesmas. */
import { beforeAll, describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { COSTUMES, escolhasQueVoltam, textoDasEscolhas } from '../src/motor/costumes.ts';
import type { EstadoVida } from '../src/motor/tipos.ts';
import { nascer } from '../src/motor/vida.ts';
import { criarRng } from '../src/motor/rng.ts';
import { passo, viverAteOFim } from './apoio.ts';

const c = carregarConteudo();
const vidas: EstadoVida[] = [];
beforeAll(() => {
  for (let s = 1; s <= 120; s++) {
    const e = nascer(c, { semente: s * 31, ano: 2026 });
    viverAteOFim(e, c, s, 'aleatoria');
    vidas.push(e);
  }
}, 240_000);

describe('o costume', () => {
  it('a cena cita duas escolhas reais do costume, de anos e histórias diferentes, e as aponta como causa', () => {
    let cenas = 0;
    for (const e of vidas) for (const h of e.historico) {
      if (!h.cobra) continue;
      cenas++;
      const [a, b] = h.causas!.map((id) => e.historico.find((x) => x.id === id)!);
      for (const x of [a!, b!]) {
        expect(x.escolha!.costume).toBe(h.cobra);
        expect(x.idade).toBeLessThan(h.idade);
      }
      expect(a!.idade).toBeLessThan(b!.idade);
      expect(a!.ref).not.toBe(b!.ref);
      expect(h.texto).toContain(textoDasEscolhas([a!, b!]));
    }
    expect(cenas).toBeGreaterThan(80);
  });

  it('nenhuma escolha é lembrada duas vezes por estas cenas', () => {
    for (const e of vidas) {
      const citadas = e.historico.filter((h) => h.cobra).flatMap((h) => h.causas!);
      expect(new Set(citadas).size).toBe(citadas.length);
    }
  });

  it('a conta guardada dá o mesmo que a refeita do livro, em qualquer ano', () => {
    const e = nascer(c, { semente: 77, ano: 2026 });
    const r = criarRng(3);
    while (e.vivo) {
      passo(e, c, r, 'aleatoria');
      const copia = structuredClone(e);
      for (const k of COSTUMES) expect(escolhasQueVoltam(e, k)?.map((h) => h.id)).toEqual(escolhasQueVoltam(copia, k)?.map((h) => h.id));
    }
  });

  it('sem duas escolhas do costume, a cena não existe', () => {
    const e = nascer(c, { semente: 5, ano: 2026 });
    for (const k of COSTUMES) expect(escolhasQueVoltam(e, k)).toBeNull();
  });

  it('em cento e vinte vidas, cada vida ouve pelo menos duas vezes, em média, o que fez de si', () => {
    expect(vidas.reduce((n, e) => n + e.historico.filter((h) => h.cobra).length, 0) / vidas.length).toBeGreaterThan(2);
  });
});

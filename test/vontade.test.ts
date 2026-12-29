import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { chanceDoPlano, planoDe } from '../src/motor/ambicoes.ts';
import { misturar } from '../src/motor/rng.ts';
import { nascer } from '../src/motor/vida.ts';
import { viverAteOFim } from './apoio.ts';

const c = carregarConteudo();
const vidas = Array.from({ length: 60 }, (_, i) => viverAteOFim(nascer(c, { semente: misturar(8123, i), ano: 2026 }), c, i, i % 2 ? 'primeira' : 'arriscada'));

describe('as pessoas agem por vontade própria (I-292, Mirmídones)', () => {
  it('uma pessoa da família banca o plano da outra, e o dinheiro sai de um bolso e entra no outro', () => {
    const ajudas = vidas.flatMap((e) => e.historico.filter((h) => h.ref === 'regra:um_ajuda_o_outro').map((h) => ({ e, h })));
    expect(ajudas.length).toBeGreaterThan(20);
    for (const { e, h } of ajudas) {
      const bolsos = h.mudancas!.filter((m) => m.c.endsWith('.dinheiro')).map((m) => m.d ?? 0);
      expect(bolsos.length).toBe(2);
      expect(bolsos[0]! + bolsos[1]!).toBeCloseTo(0, 6);
      // A causa é o começo do plano de quem recebeu.
      if (h.causas?.length) expect(e.historico.find((x) => x.id === h.causas![0])?.ref).toBe('regra:plano_comeca');
    }
  });

  it('o fim do plano volta para quem joga, com o plano de causa', () => {
    let voltas = 0;
    for (const e of vidas)
      for (const h of e.historico) {
        // Quem mora com você brinda (ou desabafa) na cozinha; quem mora fora convida, ou aparece.
        const quer = ['o_convite_de_quem_conseguiu', 'o_brinde_na_cozinha'].includes(h.ref ?? '') ? 'regra:plano_deu' : ['a_volta_de_quem_tentou', 'o_plano_na_mesa_da_cozinha'].includes(h.ref ?? '') ? 'regra:plano_nao' : null;
        if (!quer) continue;
        voltas++;
        expect(e.historico.filter((x) => h.causas?.includes(x.id)).map((x) => x.ref)).toContain(quer);
      }
    expect(voltas).toBeGreaterThan(30);
  });

  it('a chance do plano não promete certeza', () => {
    for (const e of vidas)
      for (const x of Object.values(e.entidades)) {
        const p = planoDe(c, x);
        if (p) expect(chanceDoPlano(e, p, x)).toBeLessThanOrEqual(0.95);
      }
  });
});

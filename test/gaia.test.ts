import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { anoDaTerra, campoNaTerra, corpoNaEpidemia, custoDaTerra, terraAqui, TERRAS } from '../src/motor/gaia.ts';
import { REGIOES_DO_BRASIL } from '../src/motor/origem.ts';
import { GAIA } from '../src/motor/regras.ts';
import { nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();

/** Quantos anos de cada coisa em 4.000 anos numa região. */
function contar(regiao: string, saude = 50, obra = 0): Record<string, number> {
  const n: Record<string, number> = { seca: 0, cheia: 0, safra: 0, epidemia: 0 };
  for (let s = 0; s < 80; s++) {
    const e = nascer(c, { semente: 300 + s, ano: 2026 });
    e.entidades['lugar']!.t['regiao'] = regiao;
    e.entidades['pais']!.n['fr_obra_clima'] = obra;
    for (let i = 0; i < 50; i++) {
      e.ano++;
      e.entidades['pais']!.n['saude'] = saude;
      anoDaTerra(e, c, []);
      const t = terraAqui(e);
      if (t) n[t]!++;
    }
  }
  return n;
}

describe('a terra de cada região (I-294, Gaia)', () => {
  it('toda região do Brasil tem as próprias chances, e o clima muda com ela', () => {
    expect(Object.keys(GAIA.chance).sort()).toEqual([...REGIOES_DO_BRASIL].sort());
    const [nordeste, sul] = [contar('nordeste'), contar('sul')];
    expect(nordeste['seca']!).toBeGreaterThan(sul['seca']! * 1.4);
    expect(sul['cheia']!).toBeGreaterThan(nordeste['cheia']!);
  });

  it('a obra diminui a seca e a cheia, e nunca zera', () => {
    const [sem, com] = [contar('nordeste'), contar('nordeste', 50, 60)];
    expect(com['seca']!).toBeLessThan(sem['seca']! * 0.75);
    expect(com['seca']!).toBeGreaterThan(0);
  });

  it('a saúde pública decide o quanto a epidemia pega', () => {
    expect(contar('sudeste', 15)['epidemia']!).toBeGreaterThan(contar('sudeste', 85)['epidemia']! * 1.3);
  });

  it('a terra mexe no custo, no campo e no corpo; e a história dela tem começo, fim e causa', () => {
    const e = nascer(c, { semente: 9, ano: 2026 });
    e.entidades['eu']!.t['setor'] = 'agro';
    expect([custoDaTerra(e), campoNaTerra(e), corpoNaEpidemia(e)]).toEqual([1, 1, 1]);
    for (let i = 0; i < 400 && !e.historico.some((h) => h.ref?.startsWith('terra:fim_')); i++) {
      e.ano++;
      anoDaTerra(e, c, []);
    }
    const fim = e.historico.find((h) => h.ref?.startsWith('terra:fim_'))!;
    const comeco = e.historico.find((h) => h.id === fim.causas![0])!;
    expect(TERRAS.map((t) => `terra:${t}`)).toContain(comeco.ref);
    e.entidades['lugar']!.q['epidemia'] = { v: 1, ano: e.ano, idade: 0, causa: comeco.id };
    expect(corpoNaEpidemia(e)).toBeGreaterThan(1);
  });
});

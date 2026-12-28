import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { ondeAbreMais, vagasDe } from '../src/motor/vagas.ts';
import { doTempo } from '../src/motor/tempo.ts';
import { PARTE_DO_COMPRADOR_NO_PIB } from '../src/motor/regras.ts';
import { pibDaNacao, vendaDa } from '../src/motor/nacoes.ts';
import { nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();

describe('Nova Serrana, o polo de calçados', () => {
  it('a indústria abre mais vaga lá que numa cidade do mesmo tamanho', () => {
    const def = c.mundo.carreiras.find((x) => x.id === 'operario')!;
    const soma = (cidade: string): number => {
      let n = 0;
      for (let i = 1; i <= 60; i++) n += vagasDe(nascer(c, { semente: i, ano: 2026, origem: { cidade } }), def);
      return n;
    };
    expect(soma('Nova Serrana')).toBeGreaterThan(soma('Montes Claros') * 1.5);
    expect(ondeAbreMais(nascer(c, { semente: 3, ano: 2026, origem: { cidade: 'Nova Serrana' } }), c, def)).not.toBe('Montes Claros');
  });
  it('antes de 1954 ela tinha outro nome, e ninguém nasce em Nova Serrana', () => {
    const tem = (ano: number): boolean => doTempo(c, ano).mundo.cidades.some((x) => x.nome === 'Nova Serrana');
    expect([tem(1940), tem(1954), tem(2026)]).toEqual([false, true, true]);
  });
});

it('a operação de um país inteiro cabe no bolso de um comprador de lá (I-283)', () => {
  const e = nascer(c, { semente: 5, ano: 2026 });
  for (const d of c.frentes.nacoes) {
    e.entidades['pais']!.n[`fr_nac_${d.id}`] = 6;
    expect(vendaDa(e, d)).toBeGreaterThan(0);
    expect(vendaDa(e, d)).toBeLessThan(PARTE_DO_COMPRADOR_NO_PIB * pibDaNacao(e, d));
  }
});

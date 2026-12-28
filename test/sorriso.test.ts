import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { chanceDeEntrar, defCarreira } from '../src/motor/carreira.ts';
import { nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();

describe('A pobreza que pesa', () => {
  it('o dente que não se tratou fecha o sorriso, e a vaga fica mais longe até ele voltar', () => {
    const e = nascer(c, { semente: 5, ano: 2026 });
    e.idade = 25;
    const def = defCarreira(c, 'policial')!;
    const antes = chanceDeEntrar(e, def);
    e.entidades['eu']!.q['sorriso_fechado'] = { v: 1, ano: e.ano, idade: 25, causa: null };
    expect(chanceDeEntrar(e, def)).toBeLessThan(antes);
  });

  it('todo arranque tem volta, e a prótese devolve o sorriso em qualquer resposta', () => {
    const volta = c.porId.get('o_sorriso_de_volta')!;
    for (const x of volta.escolhas!) expect(JSON.stringify(x)).toContain('removerMarcas');
    expect(JSON.stringify(c.porId.get('o_dente_da_frente')!.escolhas![0])).toContain('o_sorriso_de_volta');
  });
});

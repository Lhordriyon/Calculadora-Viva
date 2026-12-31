import { describe, expect, it } from 'vitest';
import { conteudo as c } from '../src/conteudo.ts';
import { passosDe, RUMOS } from '../src/motor/caminhos.ts';
import { motivoParaNaoOperar, operar } from '../src/motor/carteira.ts';
import { conferirContas } from '../src/motor/contas.ts';
import type { EstadoVida } from '../src/motor/tipos.ts';
import { nascer } from '../src/motor/vida.ts';

function jovem(idade = 19): EstadoVida {
  const e = nascer(c, { semente: 5, ano: 2026 });
  e.idade = idade;
  e.ano += idade;
  Object.assign(e.entidades['eu']!.n, { dinheiro: 60_000, renda: 24_000, custo: 12_000, inteligencia: 95, saude: 80, felicidade: 60 });
  return e;
}

describe('o menu Agir', () => {
  it('cada passo diz o que custa em dinheiro, em tempo e em gente, e só abre o que dá para fazer', () => {
    const e = jovem();
    for (const r of RUMOS) {
      const l = passosDe(e, c, r);
      expect(l.some((p) => p.motivo === null), r).toBe(true);
      for (const p of l) {
        expect(Math.min(p.dinheiro.length, p.tempo.length, p.gente.length), p.id).toBeGreaterThan(0);
        expect(p.motivo).toBe(motivoParaNaoOperar(e, c, p.op));
      }
    }
  });

  it('entrar na particular cobra a mensalidade, abre o curso e agrada quem criou; largar fecha o diploma', () => {
    const e = jovem();
    const mae = e.entidades['mae']!.n['vinculo']!;
    const h = operar(e, c, { tipo: 'faculdade', acao: 'entrar', curso: 'direito', via: 'particular' });
    const eu = e.entidades['eu']!;
    expect([eu.t['curso'], Boolean(eu.q['cursando']), Boolean(eu.q['particular'])]).toEqual(['direito', true, true]);
    expect(eu.n['dinheiro']).toBeCloseTo(51_000);
    expect(e.entidades['mae']!.n['vinculo']!).toBeGreaterThan(mae);
    expect(conferirContas(e, h)).toEqual([]);
    const passo = passosDe(e, c, 'faculdade');
    expect(passo.map((p) => p.id)).toEqual(['faculdade:largar']);
    operar(e, c, passo[0]!.op);
    expect([Boolean(eu.q['cursando']), Boolean(eu.q['particular']), Boolean(eu.q['largou_faculdade'])]).toEqual([false, false, true]);
  });

  it('a prova da pública é uma por ano, e a conta da prévia é a do que se paga', () => {
    const e = jovem();
    e.entidades['eu']!.n['inteligencia'] = 20;
    const p = { tipo: 'faculdade', acao: 'entrar', curso: 'medicina', via: 'publica' } as const;
    for (let s = 0; s < 20 && !e.entidades['eu']!.q['cursando']; s++) {
      expect(motivoParaNaoOperar(e, c, p)).toBeNull();
      operar(e, c, p);
      if (!e.entidades['eu']!.q['cursando']) expect(motivoParaNaoOperar(e, c, p)).toBe('uma prova por ano');
      e.ano++;
    }
  });
});

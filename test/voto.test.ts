import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import type { Mudanca } from '../src/motor/tipos.ts';
import { motivoParaNaoOperarPoder, oVotoDela } from '../src/motor/poder.ts';
import { elegivel } from '../src/motor/storylets.ts';
import { nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();
const adulta = (ano: number, genero: 'f' | 'm') => {
  const e = nascer(c, { semente: 5, ano: ano - 30, origem: { genero } });
  e.ano = ano;
  e.idade = 30;
  return e;
};

describe('O voto das mulheres', () => {
  it('antes de 1932, a mulher não vota nem se candidata; em 1932, a lei muda com uma linha própria', () => {
    const e = adulta(1928, 'f');
    const reg: Mudanca[] = [];
    oVotoDela(e, reg);
    expect(e.entidades['eu']!.q['sem_voto']).toBeDefined();
    expect(motivoParaNaoOperarPoder(e, c, { tipo: 'candidatarCargo', cargo: 'vereador' })).toContain('1928');
    e.entidades['pais']!.q['eleicao'] = { v: 1, ano: e.ano, idade: 30, causa: null };
    expect(elegivel(c.porId.get('eleicao_geral')!, e, undefined)).toBe(false);
    e.ano = 1932;
    oVotoDela(e, reg);
    expect(e.entidades['eu']!.q['sem_voto']).toBeUndefined();
    expect(e.historico.at(-1)!.ref).toBe('pais:voto');
  });

  it('o homem de antes e a mulher de hoje votam como sempre', () => {
    for (const e of [adulta(1928, 'm'), adulta(2060, 'f')]) {
      const linhas = e.historico.length;
      oVotoDela(e, []);
      expect(e.entidades['eu']!.q['sem_voto']).toBeUndefined();
      expect(e.historico).toHaveLength(linhas);
    }
  });
});

describe('A queda de quem governa', () => {
  it('a queda de um cargo eleito não acaba com a monarquia nem com o Regime; a do trono acaba', () => {
    const mexe = (id: string): boolean => /pais\.(monarquia|regime)/.test(JSON.stringify(c.porId.get(id)!.escolhas));
    expect(mexe('queda_do_cargo')).toBe(false);
    expect(mexe('queda_do_trono')).toBe(true);
  });
});

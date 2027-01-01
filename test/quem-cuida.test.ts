import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { rendaDaFamilia } from '../src/motor/bolso.ts';
import { quemCuida } from '../src/motor/campos.ts';
import { aplicarEfeitos } from '../src/motor/efeitos.ts';
import { nascer } from '../src/motor/vida.ts';
import type { EstadoVida, Mudanca } from '../src/motor/tipos.ts';

const c = carregarConteudo();
/** Uma criança de 9 anos com a mãe e o pai em casa. */
const crianca = (): EstadoVida => {
  for (let s = 1; s < 60; s++) {
    const e = nascer(c, { semente: s, ano: 2026 });
    if (e.entidades['mae']?.vivo !== false && e.entidades['pai'] && e.entidades['pai'].vivo !== false && !e.entidades['pai'].q['ausente']) { e.idade = 9; e.ano += 9; return e; }
  }
  throw new Error('nenhuma família com os dois');
};
const marca = { v: 1, ano: 2035, idade: 9, causa: 0 };

describe('quem cuida da criança', () => {
  it('ajudar em casa aproxima quem mora com ela, e só ele', () => {
    for (const [comOPai, quem, outro] of [[false, 'mae', 'pai'], [true, 'pai', 'mae']] as const) {
      const e = crianca(); const eu = e.entidades['eu']!;
      eu.q['pais_separados'] = { ...marca }; if (comOPai) eu.q['guarda_do_pai'] = { ...marca };
      e.entidades['mae']!.n['vinculo'] = 50; e.entidades['pai']!.n['vinculo'] = 50;
      const reg: Mudanca[] = [];
      aplicarEfeitos(e, c, { quemCuida: 3 }, { reg, origem: 'teste' } as unknown as Parameters<typeof aplicarEfeitos>[3]);
      expect(quemCuida(e)).toBe(quem);
      expect(e.entidades[quem]!.n['vinculo']).toBe(53);
      expect(e.entidades[outro]!.n['vinculo']).toBe(50);
    }
  });
  it('a renda da casa encolhe quando um dos dois vai embora', () => {
    const e = crianca(); e.entidades['mae']!.n['renda'] = 30000; e.entidades['pai']!.n['renda'] = 20000;
    expect(rendaDaFamilia(e)).toBe(50000);
    e.entidades['eu']!.q['pais_separados'] = { ...marca };
    expect(rendaDaFamilia(e)).toBe(36000);
    e.entidades['eu']!.q['guarda_do_pai'] = { ...marca };
    expect(rendaDaFamilia(e)).toBe(29000);
  });
});

describe('a carta anônima', () => {
  it('quem volta é quem a recebeu: pelo colega, a pessoa errada; em mãos, a certa', () => {
    const carta = carregarConteudo().storylets.find((s) => s.id === 'carta_para_a_pessoa_errada')!;
    expect(carta.escolhas!.map((x) => x.efeitos!.agendar!.map((a) => a.evento))).toEqual([['a_carta_entregue_errado'], ['quem_guardou_a_carta']]);
  });
});

import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { empresasDe, fronteiraEm, refDaEmpresa } from '../src/motor/campos.ts';
import { operar } from '../src/motor/carteira.ts';
import { conferirContas } from '../src/motor/contas.ts';
import { conferirEstado } from '../src/motor/invariantes.ts';
import { dinheiroDoMundo } from '../src/motor/moeda.ts';
import { empregosDe } from '../src/motor/negocio.ts';
import { areaDaOperacao } from '../src/motor/observacao.ts';
import { faseDoCrescimento } from '../src/motor/pais.ts';
import { apresentarStorylet } from '../src/motor/storylets.ts';
import type { EstadoVida } from '../src/motor/tipos.ts';
import { escolher, nascer } from '../src/motor/vida.ts';

// O que a observação de uma partida de verdade mostrou (I-259 a I-263): sexta geração, um grupo de 24 empresas.
const c = carregarConteudo();

function comGrupo(): EstadoVida {
  const e = nascer(c, { semente: 41, ano: 2026 });
  e.idade = 40;
  e.ano += 40;
  e.agenda = [];
  e.entidades['eu']!.n['dinheiro'] = 5e9;
  e.entidades['mercado']!.n['dinheiro']! -= dinheiroDoMundo(e);
  operar(e, c, { tipo: 'abrir', setor: 'industria', valor: 1e9 });
  operar(e, c, { tipo: 'criarHolding', valor: 1e8 });
  const h = empresasDe(e).find((x) => x.q['holding'])!;
  Object.assign(e.entidades['empresa']!.t, { dona: refDaEmpresa(h) });
  e.entidades['empresa']!.n['subsidiarias'] = 4;
  return e;
}

describe('a partida observada', () => {
  it('um país que volta devagar ao próprio tamanho não passa vinte anos em recessão, e a queda de verdade continua sendo uma', () => {
    expect(faseDoCrescimento(-1.5, 'normal', -1.4)).toBe('normal');
    expect(faseDoCrescimento(-1.3, 'recessao', -1.4)).toBe('normal');
    expect(faseDoCrescimento(-3, 'normal', -1.4)).toBe('recessao');
    expect(faseDoCrescimento(-5, 'normal', -1.4)).toBe('crise');
    // Com o país crescendo, nada mudou.
    expect(faseDoCrescimento(-1.5, 'normal', 2)).toBe('recessao');
  });

  it('a mesma venda emprega menos gente quando cada pessoa produz mais', () => {
    const emp = { t: { setor: 'industria' }, n: { receita: 1e10, capacidade: 0 } } as never;
    const hoje = empregosDe(c, emp, 2026);
    expect(empregosDe(c, emp, 2390) / hoje).toBeCloseTo(1 / fronteiraEm(2390), 2);
  });

  it('a oferta pela empresa da holding pode ser aceita, e o dinheiro entra no caixa da holding', () => {
    for (const id of ['oferta_pela_subsidiaria', 'abrir_capital']) {
      const e = comGrupo();
      apresentarStorylet(e, c.porId.get(id)!, undefined, 'diretor', []);
      expect(e.pendente!.opcoes.filter((o) => o.disponivel).length, id).toBeGreaterThan(1);
      const h = empresasDe(e).find((x) => x.q['holding'])!;
      const antes = [h.n['caixa'] ?? 0, e.entidades['eu']!.n['dinheiro'] ?? 0] as const;
      escolher(e, c, e.pendente!.opcoes.findIndex((o) => /Vender|Abrir/.test(o.texto)));
      expect(h.n['caixa']!, id).toBeGreaterThan(antes[0]);
      expect(e.entidades['eu']!.n['dinheiro'], id).toBeCloseTo(antes[1], 0);
      expect(conferirEstado(e, c)).toEqual([]);
      for (const x of e.historico) expect(conferirContas(e, x)).toEqual([]);
    }
  });

  it('quem já tem tudo ainda tem o que querer', () => {
    const e = comGrupo();
    apresentarStorylet(e, c.porId.get('e_agora_com_tudo')!, undefined, 'diretor', []);
    expect(e.pendente!.opcoes.filter((o) => o.disponivel).length).toBeGreaterThanOrEqual(3);
  });

  it('o observador separa o que se faz com o dinheiro: doar, governar e cuidar da família não são "empresa"', () => {
    expect(areaDaOperacao('frente', 'feito')).toBe('filantropia');
    expect(areaDaOperacao('horizonte', 'familia')).toBe('familia');
    expect(areaDaOperacao('frente', 'ministro')).toBe('politica');
    expect(areaDaOperacao('horizonte', 'abrir')).toBe('empresa');
    expect(areaDaOperacao('frente', 'lance')).toBe('empresa');
  });
});

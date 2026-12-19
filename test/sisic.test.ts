import { describe, it, expect } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { escreverSave, lerSave, saveVazio } from '../src/jogo/salvar.ts';
import { empresasDe } from '../src/motor/campos.ts';
import { motivoParaNaoOperar, operar, type Operacao } from '../src/motor/carteira.ts';
import { conferirContas } from '../src/motor/contas.ts';
import { fluxoDoGrupo } from '../src/motor/demonstracoes.ts';
import { regraDaEmpresa } from '../src/motor/empresa.ts';
import { autonomiaDe } from '../src/motor/governanca.ts';
import { conferirEstado } from '../src/motor/invariantes.ts';
import { lancar, novaEntrada } from '../src/motor/livro.ts';
import { remunerar, sisicAtivo, reserva } from '../src/motor/mandato-sisic.ts';
import { dinheiroDoMundo } from '../src/motor/moeda.ts';
import { momentoTipico } from '../src/motor/pais.ts';
import { CAPITAL_MINIMO_EMPRESA } from '../src/motor/regras.ts';
import { destinos, perspectivas } from '../src/motor/sisic.ts';
import type { EstadoVida, Mudanca } from '../src/motor/tipos.ts';
import { nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();
function fazer(e: EstadoVida, op: Operacao) {
  expect(motivoParaNaoOperar(e, c, op)).toBeNull();
  operar(e, c, op);
}

function abrir(valor = 1_000_000, semente = 1) {
  const e = nascer(c, { semente, ano: 2026 });
  e.idade = 30;
  e.ano += 30;
  e.entidades['eu']!.n['dinheiro'] = valor * 5;
  e.entidades['mercado']!.n['dinheiro']! -= dinheiroDoMundo(e);
  fazer(e, { tipo: 'abrir', setor: 'industria', valor });
  return e;
}

function fechar(e: EstadoVida) {
  const reg: Mudanca[] = [];
  e.ano++;
  e.idade++;
  const h = novaEntrada(e, { tipo: 'regra', causa: 'regra', ref: 'ano', texto: '' });
  const inicio = e.historico.length;
  regraDaEmpresa(e, c, momentoTipico('normal'), reg);
  lancar(e, h, reg);
  expect(conferirEstado(e, c)).toEqual([]);
  for (const entrada of e.historico.slice(inicio)) expect(conferirContas(e, entrada)).toEqual([]);
}

describe('SISIC', () => {
  it('entra com o capital mínimo, guarda o mandato e restaura o controle individual', () => {
    const e = abrir(CAPITAL_MINIMO_EMPRESA);
    fazer(e, { tipo: 'governanca', empresa: 'empresa', autonomia: 'consultiva', mandato: 'arrojado' });
    fazer(e, { tipo: 'sisic', ativo: true });
    expect(motivoParaNaoOperar(e, c, { tipo: 'retirada', fracao: 1 })).toBeTruthy();
    const lida = lerSave(escreverSave({ ...saveVazio(), vida: e }), c).vida!;
    expect(sisicAtivo(lida)).toBe(true);
    fechar(lida);
    fazer(lida, { tipo: 'sisic', ativo: false });
    expect(autonomiaDe(lida.entidades['empresa']!)).toBe('consultiva');
    fechar(lida);
    expect(lida.historico.filter(x => x.ref === 'sisic:ano')).toHaveLength(1);
  });

  it('paga uma única remuneração pelo lucro disponível e mantém a reserva', () => {
    const e = abrir();
    fazer(e, { tipo: 'sisic', ativo: true });
    const x = e.entidades['empresa']!;
    const antes = x.n['caixa']!;
    const bolso = e.entidades['eu']!.n['dinheiro']!;
    const reg: Mudanca[] = [];
    expect(remunerar(e, reg, x, -100, 0)).toBe(-100);
    expect(remunerar(e, reg, x, 10000, antes * 5)).toBe(10000);
    expect(remunerar(e, reg, x, 10000, 0)).toBe(9200);
    expect(x.n['caixa']).toBeCloseTo(antes - 800);
    expect(e.entidades['eu']!.n['dinheiro']).toBeCloseTo(bolso + 800);
    expect(dinheiroDoMundo(e)).toBeCloseTo(0, 1);
  });

  it('coordena holding e subsidiárias sem duplicar dividendos nem usar a conta pessoal', () => {
    const e = abrir(10_000_000);
    fazer(e, { tipo: 'criarHolding', valor: 5_000_000 });
    fazer(e, { tipo: 'paraAHolding', empresa: 'empresa', holding: 'empresa2' });
    fazer(e, { tipo: 'dupla', holding: 'empresa2', contratar: true });
    fazer(e, { tipo: 'sisic', ativo: true });
    expect(e.entidades['empresa2']!.q['dupla_do_valor']).toBeFalsy();
    const inicial = e.entidades['eu']!.n['dinheiro']!;
    let pago = 0;
    for (let i = 0; i < 8; i++) {
      fechar(e);
      const f = fluxoDoGrupo(e);
      expect(f.linhas.some(([k]) => k === '+ Dividendos')).toBe(false);
      expect(f.saldo).toBeCloseTo(f.linhas.reduce((s, [, valor]) => s + valor, 0));
      pago += f.pago;
    }
    expect(pago).toBeGreaterThan(0);
    expect(e.entidades['eu']!.n['dinheiro']).toBeCloseTo(inicial + pago);
    expect(empresasDe(e).length).toBeGreaterThan(2);
  });

  it('dobra a reserva em crise e exclui destinos sob sanção', () => {
    const e = abrir();
    const x = e.entidades['empresa']!;
    const pais = e.entidades['pais']!;
    delete pais.q['crise'];
    delete pais.q['recessao'];
    expect(reserva(e, x, 100)).toBe(25);
    pais.q['crise'] = { v: 1, causa: null, ano: e.ano, idade: e.idade };
    expect(reserva(e, x, 100)).toBe(50);
    for (const p of c.mundo.estrangeiros) e.entidades[p.id]!.q['sancao'] = pais.q['crise'];
    expect(destinos(e, c)).toEqual([]);
  });

  it('reproduz dez anos de deliberações, inclusive a gestão das novas empresas', () => {
    const simular = () => {
      const e = abrir();
      fazer(e, { tipo: 'sisic', ativo: true });
      for (let i = 0; i < 10; i++) fechar(e);
      expect(empresasDe(e).some(x => !!x.t['pais'])).toBe(true);
      expect(empresasDe(e).some(x => x.id !== 'empresa' && x.n['sisic_receita'])).toBe(true);
      return e.historico.filter(x => x.ref === 'sisic:ano');
    };
    expect(perspectivas).toHaveLength(7);
    expect(simular()).toEqual(simular());
  });
});

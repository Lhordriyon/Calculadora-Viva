import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { mercadoDoAno } from '../src/motor/carteira.ts';
import { abaterDivida, migrarDividaSemContrato } from '../src/motor/dividas.ts';
import { acertarCaixa, economiaDoAno, movimentar } from '../src/motor/economia.ts';
import { GASTO_DA_SOBRA, GASTO_VELHICE, gastoDaVelhice } from '../src/motor/regras.ts';
import type { EstadoVida, Mudanca } from '../src/motor/tipos.ts';
import { nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();

function pessoa(semente: number, idade: number, n: Record<string, number>): EstadoVida {
  const e = nascer(c, { semente, ano: 2026 });
  e.idade = idade;
  Object.assign(e.entidades['eu']!.n, { dinheiro: 0, divida: 0, renda: 0, custo: 0 }, n);
  // A dívida é a soma dos contratos: a de partida vira o cheque especial.
  migrarDividaSemContrato(e);
  return e;
}

describe('economia', () => {
  it('a inflação come dinheiro parado; investimento rende; dívida cresce', () => {
    let encolheu = 0;
    let rendeu = 0;
    let cresceu = 0;
    for (let i = 0; i < 200; i++) {
      // Aos 18 também entra o bico do ano: a inflação se confere na linha dela no livro.
      const a = pessoa(i, 18, { dinheiro: 10000 });
      const livro: Mudanca[] = [];
      economiaDoAno(a, livro);
      if (livro.some((m) => m.c === 'eu.dinheiro' && m.r === 'inflacao' && (m.d ?? 0) < 0)) encolheu++;
      const e = pessoa(i, 10, { renda_fixa: 10000 });
      economiaDoAno(e, [], undefined, mercadoDoAno(e, c, 'normal', []));
      if (e.entidades['eu']!.n['renda_fixa']! > 10000) rendeu++;
      const d = pessoa(i, 10, { divida: 10000 });
      economiaDoAno(d, []);
      if (d.entidades['eu']!.n['divida']! > 10000) cresceu++;
    }
    expect(encolheu).toBe(200);
    expect(rendeu).toBeGreaterThan(130);
    expect(cresceu).toBe(200);
  });

  it('o cofrinho de quem é menor acompanha os preços: o saldo não encolhe sozinho', () => {
    const e = pessoa(1, 10, { dinheiro: 200 });
    economiaDoAno(e, [], undefined, mercadoDoAno(e, c, 'normal', []));
    expect(e.entidades['eu']!.n['dinheiro']).toBe(200);
  });

  it('adulto recebe a sobra do ano menos o padrão de vida, e cada parte vai para o livro com a contraparte', () => {
    const e = pessoa(1, 30, { renda: 40000, custo: 20000 });
    const reg: Mudanca[] = [];
    economiaDoAno(e, reg);
    const sobra = 20000 * (1 - GASTO_DA_SOBRA.confortavel);
    expect(e.entidades['eu']!.n['dinheiro']).toBeCloseTo(sobra, 0);
    const dinheiro = reg.filter((m) => m.c === 'eu.dinheiro');
    expect(dinheiro.reduce((s, m) => s + (m.d ?? 0), 0)).toBeCloseTo(sobra, 0);
    expect(dinheiro.find((m) => m.r === 'salario')).toMatchObject({ d: 40000, p: 'mercado' });
    expect(dinheiro.find((m) => m.r === 'consumo')).toMatchObject({ d: -20000, p: 'mercado' });
    expect(dinheiro.find((m) => m.r === 'padrao')?.p).toBe('mercado');
  });

  it('o padrão de vida escolhido decide quanto da sobra fica', () => {
    const guardado = (padrao: string): number => {
      const e = pessoa(1, 30, { renda: 40000, custo: 20000 });
      e.entidades['eu']!.t['padrao'] = padrao;
      economiaDoAno(e, []);
      return e.entidades['eu']!.n['dinheiro']!;
    };
    expect(guardado('simples')).toBeCloseTo(20000 * (1 - GASTO_DA_SOBRA.simples), 0);
    expect(guardado('luxo')).toBeCloseTo(20000 * (1 - GASTO_DA_SOBRA.luxo), 0);
    expect(guardado('simples')).toBeGreaterThan(guardado('confortavel'));
    expect(guardado('confortavel')).toBeGreaterThan(guardado('luxo'));
    // quem deve aperta o cinto, mesmo no luxo
    const devendo = pessoa(1, 30, { renda: 40000, custo: 20000, divida: 50000 });
    devendo.entidades['eu']!.t['padrao'] = 'luxo';
    const antes = devendo.entidades['eu']!.n['divida']!;
    economiaDoAno(devendo, [], { inflacao: 0.045 });
    expect(devendo.entidades['eu']!.n['divida']!).toBeLessThan(antes);
  });

  it('a velhice gasta 4% até R$ 2 milhões e 1% do que passa disso', () => {
    expect(gastoDaVelhice(1_000_000)).toBeCloseTo(40000);
    expect(gastoDaVelhice(2_000_000)).toBeCloseTo(80000);
    expect(gastoDaVelhice(102_000_000)).toBeCloseTo(80000 + 1_000_000);
    expect(gastoDaVelhice(-5000)).toBe(0);
  });

  it('depois dos 65, a velhice consome parte do patrimônio', () => {
    const e = pessoa(2, 70, { renda_fixa: 1_000_000, renda: 18000, custo: 10000 });
    economiaDoAno(e, [], undefined, { renda_fixa: 0.04 });
    const n = e.entidades['eu']!.n;
    const patrimonio = n['dinheiro']! + n['renda_fixa']! - n['divida']!;
    // rende ~4% e gasta 4%: fica perto de onde estava, nunca cresce como antes dos 65
    expect(patrimonio).toBeLessThan(1_000_000 * (1 + 0.2) - 1_000_000 * GASTO_VELHICE);
    const jovem = pessoa(2, 40, { renda_fixa: 1_000_000, renda: 18000, custo: 10000 });
    economiaDoAno(jovem, [], undefined, { renda_fixa: 0.04 });
    const nj = jovem.entidades['eu']!.n;
    expect(nj['dinheiro']! + nj['renda_fixa']!).toBeGreaterThan(patrimonio);
  });

  it('acertarCaixa usa investimento (o mais líquido primeiro) antes de virar dívida e amortiza com sobra', () => {
    const f = { dinheiro: -5000, acoes: 1000, renda_fixa: 1500, dolar: 500, divida: 0 };
    acertarCaixa(f);
    expect(f).toMatchObject({ dinheiro: 0, renda_fixa: 0, dolar: 0, acoes: 0, divida: 2000 });
    const g = { dinheiro: -1000, acoes: 5000, renda_fixa: 800, divida: 0 };
    acertarCaixa(g);
    // a renda fixa sai antes das ações
    expect(g).toMatchObject({ dinheiro: 0, renda_fixa: 0, acoes: 4800, divida: 0 });
    f.dinheiro = 500;
    acertarCaixa(f);
    expect(f).toMatchObject({ dinheiro: 0, divida: 1500 });
  });

  it('investir não usa dinheiro que não existe; dívida abatida sai do contrato e da conta de quem deve', () => {
    const e = pessoa(1, 30, { dinheiro: 1000 });
    const reg: Mudanca[] = [];
    movimentar(e, reg, { investir: 5000, pesos: { renda_fixa: 0.5, acoes: 0.5 } });
    expect(e.entidades['eu']!.n).toMatchObject({ dinheiro: 0, renda_fixa: 500, acoes: 500 });
    const d = pessoa(1, 30, { divida: 10000 });
    abaterDivida(d, reg, 8000);
    expect(d.entidades['eu']!.n['divida']).toBe(2000);
    expect(d.entidades['ctr0']!.n['saldo']).toBe(2000);
  });
});

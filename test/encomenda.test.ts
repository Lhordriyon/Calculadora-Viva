import { expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { escreverSave, lerSave, saveVazio } from '../src/jogo/salvar.ts';
import { operar } from '../src/motor/carteira.ts';
import { conferirContas } from '../src/motor/contas.ts';
import { regraDaEmpresa } from '../src/motor/empresa.ts';
import { conferirEstado } from '../src/motor/invariantes.ts';
import { lancar, novaEntrada } from '../src/motor/livro.ts';
import { dinheiroDoMundo } from '../src/motor/moeda.ts';
import { decidirNoNegocio } from '../src/motor/negocio.ts';
import { momentoTipico } from '../src/motor/pais.ts';
import type { EstadoVida, Mudanca } from '../src/motor/tipos.ts';
import { nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();
function empresa(): EstadoVida {
  const e = nascer(c, { semente: 5, ano: 2026 });
  e.idade = 30;
  e.ano += 30;
  e.entidades['eu']!.n['dinheiro'] = 5e6;
  e.entidades['mercado']!.n['dinheiro']! -= dinheiroDoMundo(e);
  operar(e, c, { tipo: 'abrir', setor: 'industria', valor: 1e6 });
  ano(e);
  return e;
}
function entrada(e: EstadoVida, faz: (reg: Mudanca[]) => void): void {
  const h = novaEntrada(e, { tipo: 'regra', causa: 'regra', ref: 'teste', texto: '' });
  const reg: Mudanca[] = [];
  faz(reg);
  lancar(e, h, reg);
  expect(conferirContas(e, h)).toEqual([]);
  expect(conferirEstado(e, c)).toEqual([]);
}
function ano(e: EstadoVida): void {
  e.ano++;
  e.idade++;
  entrada(e, (reg) => regraDaEmpresa(e, c, momentoTipico('normal'), reg));
}

it('a encomenda custa agora e paga depois, com o adiantamento e o desconto do banco', () => {
  for (const adiantado of [0, 0.33]) {
    const e = empresa();
    const n = e.entidades['empresa']!.n;
    const antes = n['caixa']!;
    entrada(e, (reg) => decidirNoNegocio(e, c, reg, { encomenda: { parte: 0.1, adiantado } }));
    const total = n['fatura']! / (1 - adiantado);
    expect(total).toBeGreaterThan(100);
    expect(n['caixa']).toBeCloseTo(antes - total * (0.65 - adiantado), -1);
    expect(n['caixa']).toBeGreaterThanOrEqual(0);
    const falta = n['fatura']!;
    const curto = n['caixa']!;
    entrada(e, (reg) => decidirNoNegocio(e, c, reg, { cobrar: 0.88 }));
    expect(n['fatura']).toBe(0);
    expect(n['caixa']! - curto).toBeLessThanOrEqual(falta * 0.88 + 1);
    expect(n['caixa']! - curto).toBeGreaterThan(falta * 0.55);
    expect(Math.abs(dinheiroDoMundo(e))).toBeLessThan(0.01);
  }
});

it('sem ninguém cobrar, a rede paga no terceiro ano, e o save guarda o que falta', () => {
  let e = empresa();
  entrada(e, (reg) => decidirNoNegocio(e, c, reg, { encomenda: { parte: 0.1 } }));
  const falta = e.entidades['empresa']!.n['fatura'];
  e = lerSave(escreverSave({ ...saveVazio(), vida: e }), c).vida!;
  expect(e.entidades['empresa']!.n['fatura']).toBe(falta);
  ano(e);
  ano(e);
  expect(e.entidades['empresa']!.n['fatura']).toBe(falta);
  ano(e);
  expect(e.entidades['empresa']!.n['fatura']).toBe(0);
});

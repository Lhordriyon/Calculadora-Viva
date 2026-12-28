/** Quem compra uma empresa paga com dinheiro que o país tem (I-283): a bancada achou "um grupo de São Paulo" pagando 1,4 PIB. */
import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { empresasDe, refDaEmpresa } from '../src/motor/campos.ts';
import { motivoParaNaoOperar, operar } from '../src/motor/carteira.ts';
import { precoDaVenda, semComprador, venderParte } from '../src/motor/empresa.ts';
import { elegivel, opcoesDe } from '../src/motor/storylets.ts';
import type { Entidade, EstadoVida } from '../src/motor/tipos.ts';
import { nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();
function com(valorEmPib: number): { e: EstadoVida; x: Entidade } {
  const e = nascer(c, { semente: 1, ano: 2026 });
  Object.assign(e, { idade: 40, ano: 2066, pendente: null });
  e.entidades['eu']!.n['dinheiro'] = 1e6;
  operar(e, c, { tipo: 'abrir', setor: 'comercio', valor: 1e5 } as never);
  const x = empresasDe(e)[0]!;
  Object.assign(x.n, { valor: valorEmPib * e.entidades['pais']!.n['pib']!, caixa: 0, dependencia: 0, tracao: 10 });
  return { e, x };
}
const cena = (id: string) => c.porId.get(id)!;

describe('a venda cabe no dinheiro de quem compra', () => {
  it('a empresa comum continua à venda, e a oferta chega', () => {
    const { e, x } = com(0.001);
    expect(motivoParaNaoOperar(e, c, { tipo: 'vender', empresa: x.id })).toBeNull();
    expect(elegivel(cena('proposta_de_compra'), e, undefined)).toBe(true);
    expect(opcoesDe(e, cena('proposta_de_compra'), undefined).every((o) => o.disponivel)).toBe(true);
  });
  it('a que vale mais do que alguém pode pagar não recebe oferta, e a folha diz por quê', () => {
    const { e, x } = com(1);
    expect(motivoParaNaoOperar(e, c, { tipo: 'vender', empresa: x.id })).toMatch(/^ninguém tem/);
    expect(elegivel(cena('proposta_de_compra'), e, undefined)).toBe(false);
  });
  it('na cena que oferece outra saída, só a venda fica fechada, com o motivo', () => {
    const { e } = com(1);
    const opcoes = opcoesDe(e, cena('burnout_empresa'), undefined);
    expect(opcoes[2]!.disponivel).toBe(false);
    expect(opcoes[2]!.motivo).toMatch(/^ninguém tem/);
    expect(opcoes.some((o) => o.disponivel)).toBe(true);
  });
  it('um pedaço que cabe continua à venda, e o preço da conta é o da venda', () => {
    const { e, x } = com(0.5);
    operar(e, c, { tipo: 'abrir', setor: 'saude', valor: 1e5 } as never);
    const mae = empresasDe(e).find((y) => y.id !== x.id)!;
    x.t['dona'] = refDaEmpresa(mae);
    expect(motivoParaNaoOperar(e, c, { tipo: 'venderParticipacao', empresa: x.id, fracao: 1 })).toMatch(/^ninguém tem/);
    expect(motivoParaNaoOperar(e, c, { tipo: 'venderParticipacao', empresa: x.id, fracao: 0.25 })).toBeNull();
    const preco = precoDaVenda(e, 0.25, 1, x.id);
    expect(venderParte(e, [], 0.25, 1, x.id)).toBe(preco);
  });
  it('o comprador não leva mais que metade do que o mercado tem', () => {
    const { e } = com(0.001);
    e.entidades['mercado']!.n['dinheiro'] = 1e6;
    expect(semComprador(e, 6e5)).not.toBeNull();
    expect(semComprador(e, 4e5)).toBeNull();
  });
});

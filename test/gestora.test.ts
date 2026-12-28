/** A gestora do patrimônio (I-310) e a holding do tamanho do grupo (I-311). */
import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { bensDe, empresasDe, estruturaDaHolding } from '../src/motor/campos.ts';
import { motivoParaNaoOperar, operar, type Operacao } from '../src/motor/carteira.ts';
import { conferirContas } from '../src/motor/contas.ts';
import { gestoraDe } from '../src/motor/gestora.ts';
import { conferirEstado } from '../src/motor/invariantes.ts';
import { dinheiroDoMundo } from '../src/motor/moeda.ts';
import { criarRng } from '../src/motor/rng.ts';
import { decidir } from '../src/motor/robos.ts';
import type { EstadoVida } from '../src/motor/tipos.ts';
import { avancarAno, escolher, nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();
const faz = (e: EstadoVida, op: Operacao): void => {
  expect(motivoParaNaoOperar(e, c, op)).toBeNull();
  operar(e, c, op);
};
function rico(dinheiro: number): EstadoVida {
  const e = nascer(c, { semente: 11, ano: 2026 });
  e.ano += 30;
  e.idade = 30;
  e.entidades['eu']!.n['dinheiro'] = dinheiro;
  e.entidades['mercado']!.n['dinheiro']! -= dinheiroDoMundo(e);
  return e;
}
function viver(e: EstadoVida, anos: number): void {
  const r = criarRng(5);
  for (let i = 0; i < anos && e.vivo; i++) {
    const antes = e.historico.length;
    avancarAno(e, c);
    while (e.vivo && e.pendente) escolher(e, c, decidir('cautelosa', e, c, r));
    e.entidades['eu']!.n['saude'] = 90;
    for (const h of e.historico.slice(antes)) expect(conferirContas(e, h), h.ref).toEqual([]);
    expect(conferirEstado(e, c)).toEqual([]);
  }
}
const parado = c.mundo.bens.find((b) => b.categoria === 'moradia' && b.preco > 2e5)!;

describe('a gestora do patrimônio', () => {
  it('aluga o que está parado, aplica o que sobra, e o serviço sai da conta e entra no caixa dela', () => {
    const e = rico(2e7);
    faz(e, { tipo: 'comprar', item: parado.id });
    faz(e, { tipo: 'comprar', item: parado.id });
    for (const b of bensDe(e)) if (b.q['alugado']) faz(e, { tipo: 'alugar', id: b.id, alugar: false });
    faz(e, { tipo: 'gestora', acao: 'abrir', valor: 5e5 });
    expect(motivoParaNaoOperar(e, c, { tipo: 'gestora', acao: 'abrir', valor: 5e5 })).toMatch(/já tem/);
    viver(e, 1);
    const ano = e.historico.find((h) => h.ref === 'gestora:ano')!;
    expect(ano.texto).toMatch(/para alugar/);
    expect(ano.texto).toMatch(/aplicou/);
    expect(ano.causas).toEqual([e.historico.find((h) => h.ref === 'gestora:gestora')!.id]);
    expect(bensDe(e).filter((b) => !b.q['moradia']).every((b) => b.q['alugado'])).toBe(true);
    expect(ano.mudancas!.some((m) => m.c === `${gestoraDe(e)!.id}.caixa` && (m.d ?? 0) > 0)).toBe(true);
  });
  it('só compra imóvel com a ordem de crescer, e a casa da família nunca vai para aluguel', () => {
    const e = rico(5e8);
    faz(e, { tipo: 'gestora', acao: 'abrir', valor: 1e6 });
    viver(e, 2);
    expect(bensDe(e).length).toBe(0);
    faz(e, { tipo: 'gestora', acao: 'ordem', empresa: gestoraDe(e)!.id, ordem: 'crescer' });
    faz(e, { tipo: 'comprar', item: parado.id });
    const casa = bensDe(e)[0]!;
    if (!casa.q['moradia']) faz(e, { tipo: 'morar', id: casa.id });
    viver(e, 3);
    expect(bensDe(e).length).toBeGreaterThanOrEqual(3);
    expect(casa.q['alugado']).toBeUndefined();
    faz(e, { tipo: 'gestora', acao: 'ordem', empresa: gestoraDe(e)!.id, ordem: 'nenhuma' });
    expect(gestoraDe(e)).toBeUndefined();
    const n = bensDe(e).length;
    viver(e, 1);
    expect(bensDe(e).length).toBeLessThanOrEqual(n);
  });
  it('sem dinheiro, diz quanto falta', () => {
    expect(motivoParaNaoOperar(rico(0), c, { tipo: 'gestora', acao: 'abrir', valor: 5e5 })).toMatch(/faltam/);
  });
});

it('a holding de um negócio pequeno cabe no bolso, e a estrutura dela cresce com o grupo até o teto', () => {
  const e = rico(1e5);
  faz(e, { tipo: 'abrir', setor: 'comercio', valor: 5e4 });
  faz(e, { tipo: 'criarHolding', valor: 1e4 });
  const h = empresasDe(e).find((x) => x.q['holding'])!;
  faz(e, { tipo: 'paraAHolding', empresa: empresasDe(e).find((x) => !x.q['holding'])!.id, holding: h.id });
  expect(estruturaDaHolding(e, h)).toBeLessThan(10_000);
  h.n['caixa'] = 1e9;
  expect(estruturaDaHolding(e, h)).toBe(150_000);
  expect(motivoParaNaoOperar(rico(0), c, { tipo: 'criarHolding', valor: 1e4 })).toMatch(/faltam|abra uma empresa/);
});

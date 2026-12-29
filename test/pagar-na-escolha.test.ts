import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { comODestino, opcoesDe } from '../src/motor/storylets.ts';
import { textoDaProposta } from '../src/motor/diretoria.ts';
import { nascer } from '../src/motor/vida.ts';
import type { Mudanca } from '../src/motor/tipos.ts';

const c = carregarConteudo();
const adulto = (dinheiro: number) => {
  const e = nascer(c, { semente: 7, ano: 2026 });
  e.idade = 45;
  e.entidades['eu']!.n['dinheiro'] = dinheiro;
  e.entidades['eu']!.n['renda'] = 60000;
  return e;
};

describe('pagar uma escolha (I-471)', () => {
  const rival = c.storylets.find((s) => s.id === 'rival_bilionario')!;
  const compra = rival.escolhas!.findIndex((x) => x.texto.includes('{preco}'));

  it('a compra de bilhões não sai no cheque especial, e o botão diz quanto se tem', () => {
    const o = opcoesDe(adulto(489e6), rival, undefined)[compra]!;
    expect(o.disponivel).toBe(false);
    expect(o.motivo).toContain('R$ 489 milhões');
  });

  it('com o dinheiro na mão, dá', () => {
    expect(opcoesDe(adulto(9e9), rival, undefined)[compra]!.disponivel).toBe(true);
  });

  it('o gasto pequeno continua cabendo no cheque especial', () => {
    const operar = c.storylets.find((s) => s.id === 'operar_ou_nao')!;
    expect(opcoesDe(adulto(0), operar, undefined)[0]!.disponivel).toBe(true);
  });

  it('a venda da empresa da holding cai no caixa dela, numa frase só', () => {
    const e = adulto(0);
    e.entidades['mae']!.nome = 'Casa Grande';
    const reg = [{ c: 'mae.caixa', d: 50, r: 'venda' }] as unknown as Mudanca[];
    expect(comODestino(e, reg, 'Você assinou e R$ 50 trilhões caíram na conta. Eduardo saiu.')).toContain('Casa Grande');
    expect(comODestino(e, reg, 'Assinou: R$ 50 trilhões na conta. Fim.')).toBe('Assinou: R$ 50 trilhões no caixa da Casa Grande, a dona dela. Fim.');
    expect(comODestino(e, [], 'Assinou: R$ 50 trilhões na conta.')).toBe('Assinou: R$ 50 trilhões na conta.');
  });

  it('a proposta de trocar o produto diz o que é', () => {
    expect(textoDaProposta(adulto(0), { tipo: 'lancar' } as never)).toContain('produto novo');
  });
});

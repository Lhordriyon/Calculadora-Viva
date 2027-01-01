import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { jogar } from '../scripts/tunel-vida.ts';
import { cobrarSeEncheu, escreverSave, lerSave, saveVazio, TETO_DO_SAVE } from '../src/jogo/salvar.ts';
import { ANOS_PARA_FECHAR, cobrarContasAntigas } from '../src/motor/contas-antigas.ts';
import { reguaDeQuemJaJogava } from '../src/motor/novidade.ts';
import type { EstadoVida } from '../src/motor/tipos.ts';

const c = carregarConteudo();

/** Uma vida inteira com anos de operações repetidas, como as de quem chegou ao topo. */
function vidaCheia(): EstadoVida {
  const { e } = jogar(c, 'arriscada', 31, undefined);
  const velho = e.ano - ANOS_PARA_FECHAR - 5;
  const onde = e.historico.findIndex((h) => h.ano > velho);
  const novas = Array.from({ length: 60 }, (_, i) => ({
    id: e.proximoId++,
    idade: velho - e.anoNascimento,
    ano: velho,
    tipo: 'dinheiro' as const,
    causa: 'acao' as const,
    ref: 'frente:nacao',
    texto: `A operação ${i}.`,
    mudancas: [
      { c: 'eu.dinheiro', d: -10 - i, p: 'mercado' },
      { c: `empresa.fr_op_${i % 4}`, d: 1 },
    ],
  }));
  e.historico.splice(onde, 0, ...novas);
  // Uma delas causou alguma coisa: outra entrada aponta para ela.
  e.historico.at(-1)!.causas = [...(e.historico.at(-1)!.causas ?? []), novas[7]!.id];
  return e;
}

const somas = (e: EstadoVida): Map<string, number> => {
  const m = new Map<string, number>();
  for (const h of e.historico) for (const x of h.mudancas ?? []) if (x.d !== undefined && x.q === undefined) m.set(`${x.c}|${x.p ?? ''}`, (m.get(`${x.c}|${x.p ?? ''}`) ?? 0) + x.d);
  return new Map([...m].filter(([, v]) => Math.abs(v) > 1e-6));
};

describe('as contas antigas fecham em vez de sumir', () => {
  const antes = vidaCheia();
  const { vida: depois, cobranca } = cobrarContasAntigas(antes, 1000);

  it('o livro encurta e a soma de cada campo, por contraparte, é a mesma', () => {
    expect(cobranca!.fechados).toBeGreaterThanOrEqual(59);
    expect(depois.historico.length).toBeLessThan(antes.historico.length - 50);
    const a = somas(antes);
    const b = somas(depois);
    expect([...b.keys()].sort()).toEqual([...a.keys()].sort());
    for (const [k, v] of a) expect(b.get(k)).toBeCloseTo(v, 4);
  });

  it('nada do que causou alguma coisa sai: a entrada citada, a cena e a escolha ficam inteiras', () => {
    const ids = new Map(depois.historico.map((h) => [h.id, h]));
    for (const h of antes.historico) {
      for (const k of h.causas ?? []) if (antes.historico.some((x) => x.id === k)) expect(ids.has(k)).toBe(true);
      if (h.instancia || h.escolha) expect(ids.get(h.id)).toBe(h);
      if (antes.ano - h.ano <= ANOS_PARA_FECHAR) expect(ids.get(h.id)).toBe(h);
    }
    expect(depois.historico.some((h) => h.texto === 'A operação 7.')).toBe(true);
  });

  it('o estado não muda, a ordem fica, e fechar de novo não faz nada', () => {
    const { historico: _a, ...estadoAntes } = antes;
    const { historico: _b, ...estadoDepois } = depois;
    expect(estadoDepois).toEqual(estadoAntes);
    const anos = depois.historico.map((h) => h.ano);
    expect(anos).toEqual([...anos].sort((x, y) => x - y));
    expect(cobrarContasAntigas(depois, 1000)).toEqual({ vida: depois, cobranca: null });
  });

  it('só fecha quando o save passa do teto, e a régua continua do mesmo ponto', () => {
    const save = { ...saveVazio(), vida: antes, regua: reguaDeQuemJaJogava(antes) };
    expect(cobrarSeEncheu(save, TETO_DO_SAVE)).toEqual({ save, encurtou: 0 });
    const { save: cabe, encurtou } = cobrarSeEncheu(save, TETO_DO_SAVE + 1);
    expect(encurtou).toBeGreaterThan(0);
    expect(cabe.regua!.ate).toBe(cabe.vida!.historico.length);
    expect(lerSave(escreverSave(cabe), c).vida!.historico.length).toBe(cabe.vida!.historico.length);
  });
});

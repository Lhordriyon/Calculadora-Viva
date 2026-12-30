import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { patrimonioTotal } from '../src/motor/campos.ts';
import { conferirContas } from '../src/motor/contas.ts';
import { escalaDe, naEscala } from '../src/motor/escala.ts';
import { conferirEstado } from '../src/motor/invariantes.ts';
import { dinheiroDoMundo } from '../src/motor/moeda.ts';
import { apresentarStorylet, custoDaEscolha, elegivel } from '../src/motor/storylets.ts';
import type { EstadoVida } from '../src/motor/tipos.ts';
import { escolher, nascer } from '../src/motor/vida.ts';

// O tamanho da conta (I-264): o que se paga cresce com quem paga, e o dia a dia de quem trabalha não bate na porta de quem tem fortuna.
const c = carregarConteudo();
const de = (id: string) => c.porId.get(id)!;

function com(dinheiro: number): EstadoVida {
  const e = nascer(c, { semente: 7, ano: 2026 });
  e.idade = 45;
  e.ano += 45;
  e.agenda = [];
  e.entidades['eu']!.n['dinheiro'] = dinheiro;
  e.entidades['mercado']!.n['dinheiro']! -= dinheiroDoMundo(e);
  return e;
}

describe('a conta do tamanho de quem paga', () => {
  it('até a referência, o valor é o escrito', () => {
    const s = de('floresta_invadida');
    const e = com(1e9);
    expect(escalaDe(e, s)).toBe(1);
    expect(naEscala(s, 1)).toBe(s);
    apresentarStorylet(e, s, undefined, 'diretor', []);
    expect(e.pendente!.escala).toBeUndefined();
    expect(e.pendente!.opcoes[0]!.texto).toContain('R$ 200 milhões');
  });

  it('com trilhões, cresce até o teto, e o preço lido é o preço pago', () => {
    const s = de('floresta_invadida');
    const e = com(40e12);
    apresentarStorylet(e, s, undefined, 'diretor', []);
    expect(e.pendente!.opcoes[0]!.texto).toContain('R$ 40 bilhões');
    // Gastar com o cartão aberto não muda o preço que já foi dito.
    e.entidades['eu']!.n['dinheiro']! -= 39e12;
    e.entidades['mercado']!.n['dinheiro']! += 39e12;
    const antes = e.entidades['eu']!.n['dinheiro']!;
    escolher(e, c, 0);
    expect(antes - e.entidades['eu']!.n['dinheiro']!).toBeCloseTo(40e9, -2);
    for (const h of e.historico) expect(conferirContas(e, h)).toEqual([]);
    expect(conferirEstado(e, c)).toEqual([]);
  });

  it('a condição de dinheiro sobe junto com o preço, e nunca fecha a porta de quem já entrava', () => {
    for (const s of c.storylets.filter((x) => x.escala && x.escala.base !== 'empresa' && x.escala.base !== 'crime')) {
      for (const tem of [0, 1e4, 1e6, 1e9, 1e12, 6e13]) {
        const e = com(tem);
        const maior = naEscala(s, escalaDe(e, s));
        s.escolhas?.forEach((esc, i) => {
          const min = esc.condicoes?.dinheiro?.min;
          if (min !== undefined && tem >= min) expect(tem, `${s.id} ${i}`).toBeGreaterThanOrEqual(maior.escolhas![i]!.condicoes!.dinheiro!.min!);
          if (tem >= s.escala!.referencia) expect(custoDaEscolha(maior.escolhas![i]!), `${s.id} ${i}`).toBeLessThanOrEqual(tem * 0.2);
        });
      }
    }
  });

  it('na empresa, o acordo cresce com o tamanho dela, e a pequena paga o de sempre', () => {
    const s = de('processo_trabalhista');
    const e = com(1e6);
    e.entidades['empresa'] = { ...structuredClone(e.entidades['eu']!), id: 'empresa', tipo: 'empresa', n: { valor: 1e6 } };
    expect(escalaDe(e, s)).toBe(1);
    e.entidades['empresa']!.n['valor'] = 5e9;
    expect(naEscala(s, escalaDe(e, s)).escolhas![1]!.resultado!.efeitos!['empresa.valor']).toBe(-30e6);
  });

  it('todo valor dito no texto é um valor que sai de verdade', () => {
    for (const s of c.storylets.filter((x) => x.escala)) {
      const pagos = new Set((JSON.stringify([s.escolhas, s.efeitos, s.sucesso, s.fracasso]).match(/"(?:dinheiro|valor|aporte|divida|empresa\.valor)":-?[\d.]+/g) ?? []).map((x) => Math.abs(Number(x.split(':')[1]))));
      for (const [nome, v] of Object.entries(s.valores ?? {})) expect(pagos.has(v), `${s.id} {${nome}}`).toBe(true);
    }
  });
});

describe('o dia a dia de cada um', () => {
  it('a greve de ônibus e a vaga no telemarketing não chegam a quem tem fortuna; as cenas de fortuna, sim', () => {
    const rico = com(5e12);
    expect(patrimonioTotal(rico)).toBeGreaterThan(1e12);
    for (const id of ['greve_dos_onibus', 'plano_de_saude_subiu', 'o_convite_do_clube', 'compra_por_impulso']) expect(elegivel(de(id), rico, undefined), id).toBe(false);
    for (const id of ['ninguem_diz_nao', 'a_sala_das_cartas', 'o_ministro_na_sala', 'quanto_e_isso']) expect(elegivel(de(id), rico, undefined), id).toBe(true);
    // Aposta que leva metade do que se tem pesa para qualquer fortuna.
    for (const id of ['moeda_digital', 'franquia', 'oportunidade_de_negocio']) expect(elegivel(de(id), rico, undefined), id).toBe(true);
    const comum = com(3e4);
    rico.idade = comum.idade = 20;
    rico.entidades['eu']!.n['renda'] = comum.entidades['eu']!.n['renda'] = 0;
    expect(elegivel(de('primeiro_emprego'), comum, undefined)).toBe(true);
    expect(elegivel(de('trabalhar_para_que'), comum, undefined)).toBe(false);
    expect(elegivel(de('primeiro_emprego'), rico, undefined)).toBe(false);
    expect(elegivel(de('trabalhar_para_que'), rico, undefined)).toBe(true);
  });
});

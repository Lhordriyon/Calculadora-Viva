import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { anoDoRastro, chanceDeSerPego, crimesDe, INTIMACAO } from '../src/motor/dike.ts';
import { escalaDe, naEscala } from '../src/motor/escala.ts';
import { lancar, novaEntrada, somar } from '../src/motor/livro.ts';
import { DIKE } from '../src/motor/regras.ts';
import type { EstadoVida, Mudanca } from '../src/motor/tipos.ts';
import { nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();

function crime(e: EstadoVida, peso: number): number {
  const reg: Mudanca[] = [];
  const h = novaEntrada(e, { tipo: 'evento', causa: 'escolha', texto: 'Um crime.' });
  somar(e, reg, 'eu', 'rastro', peso);
  lancar(e, h, reg);
  return h.id;
}
function ano(e: EstadoVida): void {
  e.ano++;
  e.idade++;
  const reg: Mudanca[] = [];
  const h = novaEntrada(e, { tipo: 'regra', causa: 'regra', texto: '' });
  anoDoRastro(e, c, reg);
  lancar(e, h, reg);
}

describe('todo crime deixa rastro (I-294, Dike)', () => {
  it('sem crime, nada; com crime, a chance sobe a cada ano e a cada crime', () => {
    const e = nascer(c, { semente: 21, ano: 2026 });
    e.idade = 30; e.ano = e.anoNascimento + 30;
    ano(e);
    expect(chanceDeSerPego(e)).toBe(0);
    crime(e, 10);
    const primeira = chanceDeSerPego(e);
    ano(e);
    if (!e.agenda.some((a) => a.evento === INTIMACAO)) expect(chanceDeSerPego(e)).toBeGreaterThan(primeira);
    const segunda = chanceDeSerPego(e);
    crime(e, 30);
    expect(chanceDeSerPego(e)).toBeGreaterThan(segunda);
  });

  it('a intimação aponta o crime que mais pesou; ser pego não é certo, e o que prescreve se apaga', () => {
    let pegos = 0;
    for (let i = 0; i < 60; i++) {
      const e = nascer(c, { semente: 100 + i, ano: 2026 });
      e.idade = 30; e.ano = e.anoNascimento + 30;
      crime(e, 9);
      const maior = crime(e, 22);
      for (let k = 0; k < 40 && !e.agenda.some((a) => a.evento === INTIMACAO); k++) ano(e);
      const intimacao = e.agenda.find((a) => a.evento === INTIMACAO);
      if (intimacao) {
        pegos++;
        expect(intimacao.origem).toBe(maior);
      } else {
        expect(e.entidades['eu']!.n['rastro']).toBe(0);
        expect(crimesDe(e)).toEqual([]);
      }
    }
    expect(pegos).toBeGreaterThan(30);
    expect(pegos).toBeLessThan(60);
    expect(DIKE.teto).toBeLessThan(1);
  });
});

it('quem confessa devolve o que o crime rendeu, até onde o bolso alcança (I-496)', () => {
  const s = c.porId.get(INTIMACAO)!;
  const devolve = (rendeu: number, tem: number): number => {
    const e = nascer(c, { semente: 21, ano: 2026 });
    e.idade = 45; e.ano = e.anoNascimento + 45;
    const reg: Mudanca[] = [];
    const h = novaEntrada(e, { tipo: 'evento', causa: 'escolha', texto: 'Uma mala.' });
    somar(e, reg, 'eu', 'dinheiro', rendeu, undefined, 'mercado');
    somar(e, reg, 'eu', 'rastro', 30);
    lancar(e, h, reg);
    e.entidades['eu']!.n['dinheiro'] = tem;
    const conta = naEscala(s, escalaDe(e, s));
    // O advogado de quem nega custa o que custava.
    expect(conta.escolhas!.find((x) => x.texto.startsWith('Negar'))!.efeitos!.dinheiro).toBe(-12000);
    return -conta.escolhas![0]!.resultado!.efeitos!.dinheiro!;
  };
  expect(devolve(1_500_000, 3_000_000)).toBe(1_500_000);
  expect(devolve(1_500_000, 200_000)).toBe(200_000);
  expect(devolve(9_000, 200_000)).toBe(15_000);
});

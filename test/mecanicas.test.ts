import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { custoDoPasso, faltaAntes, porOndeComecar } from '../src/motor/ciencia.ts';
import type { AreaDaCiencia } from '../src/motor/esquema.ts';
import { definirTexto, lancar, novaEntrada } from '../src/motor/livro.ts';
import { anosNoPoder, desgasteDoPoder } from '../src/motor/poder.ts';
import { KRATOS } from '../src/motor/regras.ts';
import type { EstadoVida, Mudanca } from '../src/motor/tipos.ts';
import { nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();

describe('Láquesis: o talento tem soma fixa', () => {
  it('quem nasce com muito de um nasce com menos de outro, e a dispersão de cada um continua', () => {
    const vidas = Array.from({ length: 600 }, (_, i) => nascer(c, { semente: 40 + i, ano: 2026, origem: { classe: 3 } }).entidades['eu']!.n);
    const media = (f: (n: Record<string, number>) => number) => vidas.reduce((s, n) => s + f(n), 0) / vidas.length;
    const [mi, ma] = [media((n) => n['inteligencia']!), media((n) => n['aparencia']!)];
    const cov = media((n) => (n['inteligencia']! - mi) * (n['aparencia']! - ma));
    const dp = Math.sqrt(media((n) => (n['inteligencia']! - mi) ** 2));
    expect(cov).toBeLessThan(-10);
    expect(dp).toBeGreaterThan(8);
    expect(dp).toBeLessThan(14);
  });
});

describe('Kratos: o poder se gasta', () => {
  const cargo = (e: EstadoVida, t: string): void => {
    const reg: Mudanca[] = [];
    const h = novaEntrada(e, { tipo: 'evento', causa: 'escolha', texto: '' });
    definirTexto(e, reg, 'eu', 'cargo', t);
    lancar(e, h, reg);
  };
  it('os primeiros anos são de graça; depois a popularidade paga; trocar de cargo não zera, sair zera', () => {
    const e = nascer(c, { semente: 3, ano: 2026 });
    e.ano = 2060;
    expect(desgasteDoPoder(e, c)).toBe(0);
    cargo(e, 'vereador');
    e.ano += 4;
    expect([anosNoPoder(e), desgasteDoPoder(e, c)]).toEqual([4, 0]);
    cargo(e, 'prefeito');
    e.ano += 6;
    expect(anosNoPoder(e)).toBe(10);
    expect(desgasteDoPoder(e, c)).toBeCloseTo(6 * KRATOS.porAno);
    cargo(e, '');
    e.ano += 3;
    cargo(e, 'vereador');
    e.ano += 1;
    expect(anosNoPoder(e)).toBe(1);
  });
});

describe('Métis e Prometeu: a invenção tem o que vem antes', () => {
  it('o acordo ensina o que já se sabe lá fora; a sanção fecha a porta; o que ninguém sabe custa o mesmo', () => {
    const e = nascer(c, { semente: 8, ano: 2026 });
    for (const p of ['federacao', 'celeste', 'liga', 'pacto']) e.entidades[p]!.q = {};
    const antes = [custoDoPasso(e, 3, 2), custoDoPasso(e, 3, 12)];
    e.entidades['liga']!.q['acordo'] = { v: 1, ano: 2026, idade: 0, causa: null };
    expect(custoDoPasso(e, 3, 2)).toBeLessThan(antes[0]!);
    expect(custoDoPasso(e, 3, 12)).toBe(antes[1]);
    delete e.entidades['liga']!.q['acordo'];
    e.entidades['liga']!.q['sancao'] = { v: 1, ano: 2026, idade: 0, causa: null };
    expect(custoDoPasso(e, 3, 2)).toBeGreaterThan(antes[0]!);
  });

  const linhas = c.frentes.areas.flatMap((a) => a.linhas.map((l, i) => ({ id: `${a.id}.${i}`, area: a.id as AreaDaCiencia, i, depois: l.depois ?? [] })));
  it('todo pré-requisito existe, e nenhum caminho dá a volta', () => {
    const ids = new Map(linhas.map((l) => [l.id, l]));
    const visitar = (id: string, trilha: string[]): void => {
      expect(trilha, id).not.toContain(id);
      for (const x of ids.get(id)!.depois) {
        expect(ids.has(x), x).toBe(true);
        visitar(x, [...trilha, id]);
      }
    };
    for (const l of linhas) visitar(l.id, []);
    expect(linhas.filter((l) => l.depois.length > 0).length).toBeGreaterThan(100);
  });
  it('a linha escolhida que ainda não abriu começa pelo que falta, e abre quando ele funciona', () => {
    const e = nascer(c, { semente: 4, ano: 2026 });
    const n = e.entidades['pais']!.n;
    expect(faltaAntes(e, c, 'energia', 19)).toEqual([['energia', 18]]);
    expect(porOndeComecar(e, c, 'energia', 19)).toEqual(['materiais', 10]);
    n['fr_pq_energia_18'] = 10;
    expect(porOndeComecar(e, c, 'energia', 19)).toEqual(['energia', 19]);
  });
});

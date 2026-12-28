import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { anosDeCalmaria, pressaRecente, ritmoDaIdade } from '../src/motor/agon.ts';
import { fatorDoCansaco, oQueCansou, pressasDepoisDe, semLer } from '../src/motor/krisis.ts';
import { novaMemoria } from '../src/motor/memoria.ts';
import { motivoDoNomos } from '../src/motor/nomos.ts';
import { AGON, KRISIS, ritmo } from '../src/motor/regras.ts';
import type { Entrada, EstadoVida } from '../src/motor/tipos.ts';
import { nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();
const decisao = (e: EstadoVida, idade: number, pressa = false): Entrada => ({
  id: e.proximoId++, idade, ano: e.anoNascimento + idade, tipo: 'evento', causa: 'escolha', ref: 'x', instancia: 'x', texto: '', escolha: { indice: 0, texto: '', resumo: '' }, ...(pressa ? { pressa } : {}),
});
const comIdade = (idade: number): EstadoVida => {
  const e = nascer(c, { semente: 5, ano: 2026 });
  e.idade = idade;
  return e;
};

describe('Agon: o ritmo', () => {
  it('a calmaria traz história, até o teto; quem decidiu ano passado fica no ritmo da idade', () => {
    const e = comIdade(40);
    e.historico.push(decisao(e, 39));
    expect(anosDeCalmaria(e)).toBe(0);
    expect(ritmoDaIdade(e)).toBeCloseTo(ritmo(40));
    const calmo = comIdade(40);
    calmo.historico.push(decisao(calmo, 34));
    expect(ritmoDaIdade(calmo)).toBeGreaterThan(ritmo(40));
    expect(ritmoDaIdade(calmo)).toBeLessThanOrEqual(Math.min(AGON.teto, ritmo(40) + AGON.maximo));
  });
  it('a pressa pede poucas decisões para valer, muda devagar e nunca para a vida', () => {
    const e = comIdade(30);
    for (let i = 0; i < 3; i++) e.historico.push(decisao(e, 26 + i, true));
    expect(pressaRecente(e)).toBe(0);
    e.historico.push(decisao(e, 29, true));
    expect(pressaRecente(e)).toBe(1);
    expect(ritmoDaIdade(e)).toBeGreaterThanOrEqual(ritmo(30) * (1 - AGON.menosComPressa) - 1e-9);
  });
});

describe('Krisis: o que cansou', () => {
  it('pular uma vez não muda nada; pular de novo diminui, com piso; ler com calma devolve', () => {
    const e = comIdade(30);
    e.historico.push(decisao(e, 20, true));
    const uma = pressasDepoisDe(undefined, e);
    expect(fatorDoCansaco({ ...novaMemoria(), pressa: uma }, 'x')).toBe(1);
    const muitas = { x: 30 };
    expect(fatorDoCansaco({ ...novaMemoria(), pressa: muitas }, 'x')).toBe(KRISIS.piso);
    expect(oQueCansou({ ...novaMemoria(), pressa: muitas })).toEqual([{ instancia: 'x', vezes: 30 }]);
    const calmo = comIdade(30);
    calmo.historico.push(decisao(calmo, 20));
    expect(pressasDepoisDe(muitas, calmo)).toEqual({});
  });
  it('o tempo de ler cresce com o texto, até o teto', () => {
    expect(semLer(500, 'a'.repeat(200))).toBe(true);
    expect(semLer(1700, 'a'.repeat(200))).toBe(false);
    expect(semLer(2600, 'a'.repeat(5000))).toBe(false);
  });
});

describe('Nomos: o portão', () => {
  it('barra a história de quem não existe, de quem morreu e a causa que ainda não aconteceu', () => {
    const e = comIdade(30);
    const s = c.storylets.find((x) => x.ator && !x.condicoes?.morto && x.escolhas)!;
    expect(motivoDoNomos(e, { s, ator: 'ninguem', causas: [] })).toMatch(/não existe/);
    e.entidades['mae']!.vivo = false;
    expect(motivoDoNomos(e, { s, ator: 'mae', causas: [] })).toMatch(/morreu/);
    e.entidades['mae']!.vivo = true;
    expect(motivoDoNomos(e, { s, ator: 'mae', causas: [] })).toBeNull();
    expect(motivoDoNomos(e, { s, ator: 'mae', causas: [e.proximoId + 4] })).toMatch(/causa/);
  });
});

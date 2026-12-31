/** Ser rico é ter mais que os outros no país do ano (I-571), e o amor da escola responde pela idade que tem (I-572). */
import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { classeDoPatrimonio, classeNoPais } from '../src/motor/campos.ts';
import { decidir, porqueDaResposta } from '../src/motor/decisao.ts';
import { abrirPorEfeito } from '../src/motor/empresa.ts';
import { pessoaDoTrabalho } from '../src/motor/familia.ts';
import type { EstadoVida } from '../src/motor/tipos.ts';
import { nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();

describe('a classe é a do país do ano', () => {
  it('o mesmo dinheiro vale menos lugar num país mais rico, e bilhão é bilhão', () => {
    const e = nascer(c, { semente: 3, ano: 2026 });
    for (const p of [1000, 90_000, 6_000_000, 2e9]) expect(classeNoPais(e, p)).toBe(classeDoPatrimonio(p));
    const pais = e.entidades['pais']!.n;
    pais['pib'] = pais['pib']! * 2.4;
    expect(classeNoPais(e, 6_000_000)).toBe(4);
    expect(classeNoPais(e, 13_000_000)).toBe(5);
    expect(classeNoPais(e, 2e9)).toBe(6);
    // Um país mais pobre que o de 2026 não muda as faixas.
    pais['pib'] = pais['pib']! / 10;
    expect(classeNoPais(e, 6_000_000)).toBe(classeDoPatrimonio(6_000_000));
  });
});

describe('o amor que começou na escola', () => {
  function namorando(comecou: number, idade: number): EstadoVida {
    const e = nascer(c, { semente: 5, ano: 2026 });
    e.idade = idade;
    e.ano += idade;
    const amor = { ...pessoaDoTrabalho(e, c, 'colega', 'padeiro'), id: 'amor', nome: 'Lia' };
    amor.nascimento = e.ano - idade;
    Object.assign(amor.n, { vinculo: 60, confianca: 60, magoa: 0 });
    e.entidades['amor'] = amor;
    e.entidades['eu']!.q = { namoro: { v: 1, ano: e.ano - (idade - comecou), idade: comecou, causa: null } };
    return e;
  }
  const chance = (e: EstadoVida): number => decidir(e, c, 'amor', 'chance').chance;
  it('aos vinte, quer descobrir quem é; com o tempo, com um filho ou com o casamento, isso passa', () => {
    const cedo = namorando(16, 20);
    expect(chance(cedo)).toBeLessThan(chance(namorando(21, 22)) - 0.2);
    expect(chance(namorando(16, 25))).toBeGreaterThan(chance(cedo));
    expect(chance(namorando(16, 30))).toBeCloseTo(chance(namorando(25, 30)), 5);
    const d = decidir(cedo, c, 'amor', 'chance');
    expect(porqueDaResposta(cedo, c, 'amor', 'chance', d, false).texto).toContain('começaram cedo');
    const comFilho = namorando(16, 20);
    comFilho.entidades['eu']!.q['pai_mae'] = { v: 1, ano: comFilho.ano, idade: 20, causa: null };
    expect(chance(comFilho)).toBeGreaterThan(chance(cedo));
  });
});

describe('o que a cena disse continua sendo verdade (I-573)', () => {
  it('a confeitaria da avó tem o nome dela', () => {
    const e = nascer(c, { semente: 9, ano: 2026 });
    e.idade = 40;
    e.ano += 40;
    const cena = c.porId.get('confeitaria_da_vo')!;
    const abre = cena.escolhas![0]!.sucesso!.efeitos!.abrirEmpresa!;
    abrirPorEfeito(e, c, [], abre, undefined, 0);
    expect(e.entidades['empresa']!.nome).toBe(`Confeitaria da Vó ${e.entidades['avo']!.nome}`);
  });
  it('quem já estava em casa entra na primeira linha da vida', () => {
    let vistos = 0;
    for (let s = 1; s <= 60; s++) {
      const e = nascer(c, { semente: s, ano: 2026 });
      const texto = e.historico[0]!.texto;
      for (const id of ['irmao', 'irmao2', 'irmao3']) {
        const nome = e.entidades[id]?.nome;
        if (!nome) continue;
        vistos++;
        expect(texto).toContain(nome);
      }
    }
    expect(vistos).toBeGreaterThan(20);
  });
});

/** Os quatro blocos de verdade (I-256): o save antigo, os membros e a sanção que só vale para quem é do bloco. */
import { describe, expect, it } from 'vitest';
import { PARCEIROS } from '../src/motor/constantes.ts';
import { defEstrangeiro, migrarExterior } from '../src/motor/diplomacia.ts';
import { rendimentoDa, riscoDa } from '../src/motor/nacoes.ts';
import { nascer } from '../src/motor/vida.ts';
import { novaEntidade } from '../src/motor/pessoas.ts';
import { carregarConteudo } from '../scripts/disco.ts';

const c = carregarConteudo();

describe('os blocos lá de fora são os do mundo', () => {
  it('tem o número certo de membros entre os 194 países, e a maioria não está em nenhum', () => {
    const conta = PARCEIROS.map((p) => c.frentes.nacoes.filter((d) => d.bloco === p).length);
    // USMCA 3, OCX 10, União Europeia 27 e Mercosul 4 além do Brasil.
    expect(conta).toEqual([3, 10, 27, 4]);
  });

  it('o save de antes ganha o nome, a filial e a cidade de agora, sem perder a relação nem o livro', () => {
    const e = nascer(c, { semente: 7, ano: 2026 });
    const liga = e.entidades['liga']!;
    Object.assign(liga, { nome: 'Liga Atlântica', genero: 'f' });
    delete liga.t['paises'];
    delete liga.t['cidade'];
    liga.n['relacao'] = 63;
    e.entidades['empresa2'] = novaEntidade({ id: 'empresa2', tipo: 'empresa', nome: 'Doces Aurora Liga Atlântica', genero: 'f', vivo: true });
    Object.assign(e.entidades['empresa2']!.t, { cidade: 'Baía das Ligas', pais: 'liga' });
    // Uma empresa daqui com nome parecido não é filial de ninguém.
    e.entidades['empresa3'] = novaEntidade({ id: 'empresa3', tipo: 'empresa', nome: 'Futebol da Liga Atlântica', genero: 'm', vivo: true });
    const livro = JSON.stringify(e.historico);
    migrarExterior(e, c);
    expect(liga.nome).toBe('União Europeia');
    expect(liga.t).toMatchObject({ paises: 'países da União Europeia', cidade: 'Lisboa' });
    expect(liga.n['relacao']).toBe(63);
    expect(e.entidades['empresa2']!.nome).toBe('Doces Aurora União Europeia');
    expect(e.entidades['empresa2']!.t['cidade']).toBe('Hamburgo');
    expect(e.entidades['empresa3']!.nome).toBe('Futebol da Liga Atlântica');
    expect(JSON.stringify(e.historico)).toBe(livro);
    const uma = JSON.stringify(e);
    migrarExterior(e, c);
    expect(JSON.stringify(e)).toBe(uma);
  });

  it('a sanção da União Europeia para a operação na França, e não a do Japão', () => {
    const e = nascer(c, { semente: 8, ano: 2026 });
    const pais = (iso: string) => c.frentes.nacoes.find((d) => d.iso === iso)!;
    for (const iso of ['FRA', 'JPN']) e.entidades['pais']!.n[`fr_nac_${pais(iso).id}`] = 3;
    const antes = [rendimentoDa(e, pais('FRA')), rendimentoDa(e, pais('JPN'))];
    expect(Math.min(...antes)).toBeGreaterThan(0);
    e.entidades['liga']!.q['sancao'] = { v: 1, ano: e.ano, idade: e.idade, causa: 0 };
    expect(rendimentoDa(e, pais('FRA'))).toBe(0);
    expect(rendimentoDa(e, pais('JPN'))).toBe(antes[1]);
    // Fora dos blocos, conta a imagem do Brasil no mundo: a média das quatro relações.
    for (const p of PARCEIROS) e.entidades[p]!.n['relacao'] = 50;
    const calmo = riscoDa(e, pais('JPN'));
    for (const p of PARCEIROS) e.entidades[p]!.n['relacao'] = 20;
    expect(riscoDa(e, pais('JPN'))).toBeGreaterThan(calmo);
    expect(defEstrangeiro(c, 'liga')!.cidades).toContain('Lisboa');
  });
});

import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { sobrinhosDe } from '../src/motor/arvore.ts';
import { IRMAOS } from '../src/motor/constantes.ts';
import { continuarComoHerdeiro, herdeiroPossivel, IMPOSTO_HERANCA, motivoParaNaoOperarTestamento } from '../src/motor/herdeiro.ts';
import { ganhar, lancar, novaEntrada, somar } from '../src/motor/livro.ts';
import { criarPersonagem } from '../src/motor/pessoas.ts';
import type { EstadoVida, Mudanca } from '../src/motor/tipos.ts';
import { morrer, nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();

function regra(e: EstadoVida, f: (reg: Mudanca[]) => void): void {
  const reg: Mudanca[] = [];
  f(reg);
  lancar(e, novaEntrada(e, { tipo: 'regra', causa: 'regra', ref: 'teste', texto: '' }), reg);
}

/** Quem joga aos 50, sem filhos, com dois irmãos: o primeiro teve filhos aos 26 e aos 30 de quem joga. */
function comSobrinhos(semente: number, filhos = 2): EstadoVida {
  const e = nascer(c, { semente, ano: 2026, origem: { irmaos: 0 } });
  for (const x of IRMAOS) delete e.entidades[x];
  regra(e, (reg) => { criarPersonagem(e, c, 'irmao', reg); criarPersonagem(e, c, 'irmao', reg); });
  for (let i = 0; i < filhos; i++) {
    e.idade = 26 + i * 4;
    e.ano = e.anoNascimento + e.idade;
    regra(e, (reg) => somar(e, reg, 'irmao', 'filhos', 1));
  }
  e.idade = 50;
  e.ano = e.anoNascimento + 50;
  e.agenda = [];
  return e;
}

describe('a árvore da família (I-292)', () => {
  it('o sobrinho nasce no ano que o livro diz, e é a mesma pessoa antes e depois da morte', () => {
    for (let i = 0; i < 30; i++) {
      const e = comSobrinhos(300 + i);
      const vivos = sobrinhosDe(e, c);
      expect(vivos.map((x) => x.nascimento)).toEqual([e.anoNascimento + 26, e.anoNascimento + 30]);
      expect(new Set(vivos.map((x) => x.nome)).size).toBe(2);
      morrer(e, c);
      const h = herdeiroPossivel(e, c)!;
      expect(h).toEqual({ parentesco: 'sobrinho', ...vivos[0]! });
      expect(continuarComoHerdeiro(e, c).entidades['eu']!.nome).toBe(vivos[0]!.nome);
    }
  });

  it('ninguém inventa sobrinho: irmão sem filhos não tem quem herdar por ele', () => {
    const e = comSobrinhos(41, 0);
    expect(motivoParaNaoOperarTestamento(e, { tipo: 'testamento', para: 'sobrinho' })).toBe('você ainda não tem sobrinhos');
    morrer(e, c);
    expect(herdeiroPossivel(e, c)).toBeNull();
  });

  it('sem filho nem sobrinho, quem dividia a vida com você continua a história', () => {
    const e = comSobrinhos(42, 0);
    regra(e, (reg) => { criarPersonagem(e, c, 'amor', reg); ganhar(e, reg, 'eu', 'namoro', null); ganhar(e, reg, 'eu', 'casado', null); });
    morrer(e, c);
    expect(herdeiroPossivel(e, c)?.parentesco).toBe('amor');
  });

  it('a partilha soma zero: o que se deixou é o do herdeiro, mais o do cônjuge, o dos irmãos e o imposto', () => {
    const e = comSobrinhos(43, 0);
    regra(e, (reg) => {
      criarPersonagem(e, c, 'amor', reg);
      ganhar(e, reg, 'eu', 'casado', null);
      ganhar(e, reg, 'eu', 'pai_mae', null);
      for (let i = 0; i < 3; i++) criarPersonagem(e, c, 'filho', reg);
    });
    for (const f of ['filho', 'filho2', 'filho3']) e.entidades[f]!.nascimento = e.ano - 20;
    const eu = e.entidades['eu']!;
    eu.n = { ...eu.n, dinheiro: 1_000_000, divida: 0, poupanca: 0, renda_fixa: 0, acoes: 0 };
    morrer(e, c);
    const deixou = eu.n['dinheiro']!;
    const h = continuarComoHerdeiro(e, c);
    const de = (id: string): number => h.entidades[id]?.n['dinheiro'] ?? 0;
    const conjuge = de(eu.genero === 'f' ? 'pai' : 'mae');
    const irmaos = de('irmao') + de('irmao2');
    const imposto = deixou * 0.5 * IMPOSTO_HERANCA;
    expect(de('eu') + conjuge + irmaos + imposto).toBeCloseTo(deixou, -1);
    expect(conjuge).toBeCloseTo(deixou / 2, -1);
    expect(irmaos).toBeCloseTo(2 * de('eu'), -1);
  });
});

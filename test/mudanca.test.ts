import { describe, expect, it } from 'vitest';
import { conteudo } from '../src/conteudo.ts';
import { motivoParaNaoOperar, operar } from '../src/motor/carteira.ts';
import { conferirContas } from '../src/motor/contas.ts';
import { continuarComoHerdeiro } from '../src/motor/herdeiro.ts';
import { conferirEstado } from '../src/motor/invariantes.ts';
import { ganhar } from '../src/motor/livro.ts';
import { mudarPorEfeito, previaDaMudanca } from '../src/motor/mudanca.ts';
import { criarPersonagem } from '../src/motor/pessoas.ts';
import type { EstadoVida, Mudanca } from '../src/motor/tipos.ts';
import { morrer, nascer } from '../src/motor/vida.ts';

const c = conteudo;

/** Alguém de Recife, aos 30, com emprego, dinheiro e a mãe viva; sem par. */
function deRecife(semente = 5): EstadoVida {
  const e = nascer(c, { semente, ano: 2026, origem: { cidade: 'Recife' } });
  e.idade = 30;
  e.ano += 30;
  const eu = e.entidades['eu']!;
  Object.assign(eu.n, { dinheiro: 100_000, renda: 60_000, custo: 30_000, divida: 0, inteligencia: 70, saude: 80, felicidade: 60 });
  for (const q of ['namoro', 'casado', 'servidor', 'empreendedor', 'socio', 'herdeiro_negocio', 'casa_propria', 'mora_com_pais']) delete eu.q[q];
  ganhar(e, [], 'eu', 'independente', null);
  const mae = e.entidades['mae']!;
  mae.vivo = true;
  mae.n['vinculo'] = 80;
  return e;
}
const mudar = (cidade: string) => ({ tipo: 'mudar_cidade' as const, cidade });

describe('mudar de cidade (I-25)', () => {
  it('troca o lugar inteiro, com a mudança de causa, e a conta fecha', () => {
    const e = deRecife();
    const p = previaDaMudanca(e, c, 'Curitiba')!;
    const h = operar(e, c, mudar('Curitiba'));
    const lugar = e.entidades['lugar']!;
    expect([lugar.nome, lugar.t['uf'], lugar.t['regiao']]).toEqual(['Curitiba', 'PR', 'sul']);
    expect(lugar.n['desemprego']).toBeCloseTo(p.desemprego);
    expect(lugar.q['litoral']).toBeUndefined();
    expect(e.entidades['eu']!.n['custo']).toBe(Math.round(p.despesaLa));
    expect([Math.round(p.rendaLa), Math.round(p.rendaRecomeco)]).toContain(e.entidades['eu']!.n['renda']);
    expect(e.entidades['eu']!.q['longe_da_terra']?.causa).toBe(h.id);
    expect(h.mudancas).toContainEqual({ c: 'lugar.nome', t: 'Curitiba' });
    expect(h.mudancas!.filter((m) => m.c === 'eu.dinheiro').reduce((s, m) => s + (m.d ?? 0), 0)).toBeCloseTo(-p.preco);
    expect(conferirContas(e, h)).toEqual([]);
    // O dinheiro que o teste pôs na conta não veio de ninguém: só essa conta não fecha.
    expect(conferirEstado(e, c).filter((x) => !x.startsWith('o dinheiro do mundo'))).toEqual([]);
    expect(e.agenda.some((a) => a.evento === 'primeiro_domingo_longe')).toBe(true);
  });

  it('a cidade cara paga mais e gasta mais: quem guarda ganha nela, quem gasta tudo perde', () => {
    const e = deRecife();
    const p = previaDaMudanca(e, c, 'São Paulo')!;
    expect(p.rendaLa).toBeGreaterThan(p.rendaHoje);
    expect(p.despesaLa / p.despesaHoje).toBeGreaterThan(p.rendaLa / p.rendaHoje);
    e.entidades['eu']!.n['custo'] = 58_000;
    const q = previaDaMudanca(e, c, 'São Paulo')!;
    expect(q.rendaLa - q.despesaLa).toBeLessThan(q.rendaHoje - q.despesaHoje);
    expect(p.rendaLa - p.despesaLa).toBeGreaterThan(q.rendaLa - q.despesaLa);
  });

  it('quem fica passa a morar longe, e a volta para a terra desfaz', () => {
    const e = deRecife();
    operar(e, c, mudar('Caruaru'));
    const mae = e.entidades['mae']!;
    expect(mae.q['mora_longe']).toBeDefined();
    expect(mae.t['cidade']).toBe('Recife');
    expect(motivoParaNaoOperar(e, c, mudar('Recife'))).toBe('uma mudança por ano');
    e.ano += 1;
    expect(motivoParaNaoOperar(e, c, mudar('Recife'))).toBe('você acabou de se mudar');
    e.ano += 1;
    expect(previaDaMudanca(e, c, 'Recife')!.voltam).toContain('mae');
    const h = operar(e, c, mudar('Recife'));
    expect(h.resumo).toBe('voltou para Recife');
    expect(mae.q['mora_longe']).toBeUndefined();
    expect(e.entidades['eu']!.q['longe_da_terra']).toBeUndefined();
  });

  it('a despesa volta ao que era na ida e volta, com casa própria ou sem', () => {
    for (const casa of [false, true]) {
      const e = deRecife();
      if (casa) ganhar(e, [], 'eu', 'casa_propria', null);
      operar(e, c, mudar('São Paulo'));
      expect(Boolean(e.entidades['eu']!.q['casa_propria'])).toBe(false);
      e.ano += 2;
      e.entidades['eu']!.n['dinheiro'] = 100_000;
      operar(e, c, mudar('Recife'));
      expect(Boolean(e.entidades['eu']!.q['casa_propria'])).toBe(casa);
      expect(Math.abs(e.entidades['eu']!.n['custo']! - 30_000)).toBeLessThan(3);
    }
  });

  it('o imóvel comprado fica na cidade dele, e não dá para morar nele de longe', () => {
    const e = deRecife();
    e.entidades['eu']!.n['dinheiro'] = 5_000_000;
    const item = c.mundo.bens.find((b) => b.categoria === 'moradia')!.id;
    operar(e, c, { tipo: 'comprar', item });
    const casa = Object.values(e.entidades).find((b) => b.tipo === 'bem')!;
    expect(casa.q['moradia']).toBeDefined();
    operar(e, c, mudar('Curitiba'));
    expect(casa.q['moradia']).toBeUndefined();
    expect(motivoParaNaoOperar(e, c, { tipo: 'morar', id: casa.id })).toBe('fica em Recife');
  });

  it('o par decide: quando não quer, ninguém se muda e nada se paga', () => {
    let sim = 0;
    let nao = 0;
    for (let s = 1; s <= 60; s++) {
      const e = deRecife(s);
      criarPersonagem(e, c, 'amor', []);
      ganhar(e, [], 'eu', 'namoro', null);
      const amor = e.entidades['amor']!;
      amor.n['vinculo'] = s % 2 ? 90 : 20;
      const h = operar(e, c, mudar('Curitiba'));
      if (e.entidades['lugar']!.nome === 'Curitiba') {
        sim++;
        expect(amor.q['mora_longe']).toBeUndefined();
      } else {
        nao++;
        expect(e.entidades['eu']!.n['dinheiro']).toBe(100_000);
        expect(h.texto).toContain(amor.nome);
      }
    }
    expect(sim).toBeGreaterThan(5);
    expect(nao).toBeGreaterThan(5);
  });

  it('diz por que não dá: idade, dinheiro, cargo, a mesma cidade', () => {
    const e = deRecife();
    expect(motivoParaNaoOperar(e, c, mudar('Recife'))).toBe('você já mora aí');
    expect(motivoParaNaoOperar(e, c, mudar('Atlântida'))).toBe('escolha a cidade');
    e.entidades['eu']!.n['dinheiro'] = 10;
    expect(motivoParaNaoOperar(e, c, mudar('Curitiba'))).toMatch(/^a mudança custa/);
    e.entidades['eu']!.t['cargo'] = 'vereador';
    expect(motivoParaNaoOperar(e, c, mudar('Curitiba'))).toBe('o seu cargo é aqui');
    e.idade = 15;
    expect(motivoParaNaoOperar(e, c, mudar('Curitiba'))).toBe('só a partir dos 18 anos');
  });

  it('na infância a família vai junto, e o amigo fica', () => {
    const e = deRecife();
    e.idade = 9;
    e.ano = e.anoNascimento + 9;
    const reg: Mudanca[] = [];
    mudarPorEfeito(e, c, reg, 'outra', 1);
    expect(e.entidades['lugar']!.nome).not.toBe('Recife');
    expect(e.entidades['mae']!.q['mora_longe']).toBeUndefined();
    if (e.entidades['amigo']) expect(e.entidades['amigo'].q['mora_longe']).toBeDefined();
  });

  it('o filho adulto que ficou herda na cidade dele', () => {
    const e = deRecife();
    e.idade = 60;
    e.ano = e.anoNascimento + 60;
    ganhar(e, [], 'eu', 'pai_mae', null);
    const id = criarPersonagem(e, c, 'filho', [])!;
    e.entidades[id]!.nascimento = e.ano - 30;
    operar(e, c, mudar('São Paulo'));
    expect(e.entidades[id]!.t['cidade']).toBe('Recife');
    morrer(e, c, { causa: 'de velhice', categoria: 'velhice' });
    const f = continuarComoHerdeiro(e, c);
    expect(f.entidades['lugar']!.nome).toBe('Recife');
    expect(f.entidades['lugar']!.q['litoral']).toBeDefined();
    expect(conferirEstado(f, c)).toEqual([]);
  });
});

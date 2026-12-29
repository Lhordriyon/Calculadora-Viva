/** O grupo que passa a quem herda: quem manda, o que já era do grupo e como ele cresce (I-463 a I-468). */
import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { lerSave, saveVazio, escreverSave } from '../src/jogo/salvar.ts';
import { acordoDaFamilia } from '../src/motor/acordo.ts';
import { donaDe, empresasDe } from '../src/motor/campos.ts';
import { contribuicaoDe, retornoDaObra } from '../src/motor/capital.ts';
import { motivoParaNaoOperar, operar, type Operacao } from '../src/motor/carteira.ts';
import { conferirContas } from '../src/motor/contas.ts';
import { lugarLivre } from '../src/motor/empresa.ts';
import { anoDosConselhos } from '../src/motor/governanca.ts';
import { continuarComoHerdeiro } from '../src/motor/herdeiro.ts';
import { conferirEstado } from '../src/motor/invariantes.ts';
import { ganhar, lancar, novaEntrada } from '../src/motor/livro.ts';
import { marcosDoGrupo } from '../src/motor/lugar.ts';
import { dinheiroDoMundo } from '../src/motor/moeda.ts';
import { criarPersonagem, morrerPersonagem } from '../src/motor/pessoas.ts';
import { conquistasDoAno } from '../src/motor/poder.ts';
import { gastoDaVelhice, TETO_DO_CUIDADO, UNIDADES } from '../src/motor/regras.ts';
import { controladaPor } from '../src/motor/societario.ts';
import type { EstadoVida, Mudanca } from '../src/motor/tipos.ts';
import { unidadesDe } from '../src/motor/unidades.ts';
import { morrer, nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();

function fazer(e: EstadoVida, op: Operacao): void {
  expect(motivoParaNaoOperar(e, c, op), JSON.stringify(op)).toBeNull();
  operar(e, c, op);
}

/** Quem tem um grupo morre aos 60, com o par vivo (ou não) e um filho de 30. */
function herdado(semente: number, op: { casado: boolean; dupla?: boolean }): EstadoVida {
  const e = nascer(c, { semente, ano: 2026 });
  e.idade = 60;
  e.ano += 60;
  e.agenda = [];
  const antes = dinheiroDoMundo(e);
  Object.assign(e.entidades['eu']!.n, { dinheiro: 171_000_000, renda_fixa: 0, divida: 0, irmaos: 0 });
  e.entidades['mercado']!.n['dinheiro']! -= dinheiroDoMundo(e) - antes;
  fazer(e, { tipo: 'abrir', setor: 'comercio', valor: 20_000_000 });
  const holding = lugarLivre(e)!;
  fazer(e, { tipo: 'criarHolding', valor: 150_000_000 });
  fazer(e, { tipo: 'paraAHolding', empresa: 'empresa', holding });
  fazer(e, { tipo: 'fundarSubsidiaria', controladora: holding, setor: 'servicos', valor: 30_000_000 });
  if (op.dupla) fazer(e, { tipo: 'dupla', holding, contratar: true });
  criarPersonagem(e, c, 'filho', []);
  e.entidades['filho']!.nascimento = e.ano - 30;
  if (op.casado) {
    criarPersonagem(e, c, 'amor', []);
    ganhar(e, [], 'eu', 'namoro', null);
    ganhar(e, [], 'eu', 'casado', null);
  }
  for (const m of ['grupo_mil', 'grupo_dez_mil']) e.entidades['eu']!.q[m] = { v: 1, ano: e.ano - 5, idade: 55, causa: null };
  morrer(e, c);
  return continuarComoHerdeiro(e, c);
}
const cabeca = (e: EstadoVida) => empresasDe(e).find((x) => donaDe(x) === 'eu' && x.q['holding'])!;
const mandaEmTudo = (e: EstadoVida): boolean => empresasDe(e).every((x) => controladaPor(e, x));

describe('o acordo da família (I-463)', () => {
  it('com menos da metade e quem ficou com a outra parte vivo, a família assina, a vida conta, e o grupo tem quem mande', () => {
    const e = herdado(4, { casado: true });
    expect(cabeca(e).n['participacao']).toBeLessThan(0.5);
    expect(e.historico[0]!.texto).not.toMatch(/agora são suas/);
    expect(mandaEmTudo(e)).toBe(false);
    acordoDaFamilia(e);
    expect(mandaEmTudo(e)).toBe(true);
    const h = e.historico.find((x) => x.ref === 'acordo:familia')!;
    expect(h.texto).toMatch(/acordo de acionistas/);
    expect(h.causas).toContain(e.historico[0]!.id);
    const n = e.historico.length;
    acordoDaFamilia(e);
    expect(e.historico.length).toBe(n);
  });

  it('quando quem assinou morre, as ações voltam com o dinheiro da herança, e a conta fecha', () => {
    const e = herdado(4, { casado: true });
    acordoDaFamilia(e);
    const papel = (['mae', 'pai'] as const).find((p) => (e.entidades[p]?.n['dinheiro'] ?? 0) > 1_000_000 && e.entidades[p]!.vivo !== false)!;
    const antes = cabeca(e).n['participacao']!;
    const morte = novaEntrada(e, { tipo: 'evento', causa: 'regra', ref: 'morte', ator: papel, texto: 'Morreu.' });
    const reg: Mudanca[] = [];
    morrerPersonagem(e, papel, reg, morte.id);
    lancar(e, morte, reg);
    acordoDaFamilia(e);
    expect(cabeca(e).n['participacao']).toBeGreaterThan(antes);
    expect(cabeca(e).n['participacao']).toBeLessThanOrEqual(1);
    expect(mandaEmTudo(e)).toBe(true);
    const h = e.historico.find((x) => x.ref === 'acordo:voltou')!;
    expect(conferirContas(e, h)).toEqual([]);
    expect(conferirEstado(e, c)).toEqual([]);
    expect(e.entidades['eu']!.n['dinheiro']).toBeGreaterThanOrEqual(0);
  });

  it('quem herda tudo não assina nada', () => {
    const e = herdado(6, { casado: false });
    acordoDaFamilia(e);
    expect(e.historico.some((x) => x.ref?.startsWith('acordo:'))).toBe(false);
    expect(mandaEmTudo(e)).toBe(true);
  });
});

describe('o que o grupo já tinha feito (I-464)', () => {
  it('os marcos do antepassado não saem de novo, e sobrevivem ao save', () => {
    const e = herdado(4, { casado: false });
    expect(e.dinastia!.marcos).toEqual(['grupo_mil', 'grupo_dez_mil']);
    marcosDoGrupo(e, c);
    expect(e.historico.some((x) => /mil funcionários|dez mil/.test(x.texto) && x.ref?.startsWith('porte'))).toBe(false);
    const lido = lerSave(escreverSave({ ...saveVazio(), vida: e }), c).vida!;
    expect(lido.dinastia!.marcos).toEqual(['grupo_mil', 'grupo_dez_mil']);
  });

  it('três degraus da mesma esfera no mesmo ano são uma linha só, e valem os três', () => {
    const e = nascer(c, { semente: 9, ano: 2026 });
    e.idade = 40;
    e.ano += 40;
    Object.assign(e.entidades['eu']!.n, { fama: 100 });
    for (const p of ['mae', 'pai', 'amigo', 'irmao']) if (e.entidades[p]) Object.assign(e.entidades[p]!.n, { vinculo: 95, confianca: 95 });
    conquistasDoAno(e, c);
    const linhas = e.historico.filter((x) => x.ref?.startsWith('conquista:'));
    expect(linhas.length).toBe(1);
    expect(linhas[0]!.mudancas!.filter((m) => m.c.startsWith('eu.conquista_')).length).toBeGreaterThan(1);
  });
});

describe('o grupo cresce com o que rende (I-466 a I-468)', () => {
  it('a obra vale pelos pedidos parados, e não pela média da empresa', () => {
    const e = herdado(6, { casado: false });
    const x = empresasDe(e).find((y) => !y.q['holding'])!;
    x.n['lucro'] = 1;
    const k = contribuicaoDe(e, c, x);
    expect(retornoDaObra(e, c, x, 0.5, k, 5)).toBeGreaterThan(0.1);
    expect(retornoDaObra(e, c, x, 0.5, k, 0)).toBeLessThan(0);
  });

  it('com todas as unidades que comporta, a empresa amplia as que tem', () => {
    const e = herdado(6, { casado: false });
    const x = empresasDe(e).find((y) => !y.q['holding'] && y.id !== 'empresa')!;
    const u = unidadesDe(e, x)[0]!;
    for (let i = unidadesDe(e, x).length; i < UNIDADES.maximo; i++) e.entidades[`uni_extra${i}`] = { ...structuredClone(u), id: `uni_extra${i}`, n: { ...u.n, capacidade: 0, obra: 0 } };
    expect(unidadesDe(e, x).length).toBe(UNIDADES.maximo);
    x.n['obra'] = 0;
    for (const y of unidadesDe(e, x)) y.n['obra'] = 0;
    x.n['demanda'] = x.n['capacidade']! * 3;
    x.n['caixa'] = x.n['capacidade']! * 5;
    anoDosConselhos(e, c, [x]);
    expect(x.n['obra']).toBeGreaterThan(0);
    const h = e.historico.findLast((y) => y.instancia === `conselho:decidiu#${x.id}`)!;
    expect(h.texto).toMatch(/ampliar em \d+% as unidades/);
    expect(h.texto).not.toMatch(/mexeu no negócio/);
  });
});

it('o cuidado da velhice tem teto', () => {
  expect(gastoDaVelhice(1e15, 60_000)).toBe(60_000 * TETO_DO_CUIDADO);
  expect(gastoDaVelhice(1_000_000, 60_000)).toBe(40_000);
});

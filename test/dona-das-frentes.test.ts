/** O que as frentes rendem (a rede de países, o espaço, as patentes) é da empresa que o montou (I-251, I-252): paga a ela, vai com ela e não sobra para uma mercearia. */
import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { empresasDe, refDaEmpresa } from '../src/motor/campos.ts';
import { motivoParaNaoOperar, operar } from '../src/motor/carteira.ts';
import { conferirContas } from '../src/motor/contas.ts';
import type { EscolhaDeFrente } from '../src/motor/frente-operar.ts';
import { anoDasFrentes } from '../src/motor/frente-operar.ts';
import { operadora } from '../src/motor/frentes.ts';
import { fecharEmpresa, reorganizarGrupo, vendaDaParte } from '../src/motor/empresa.ts';
import { precoDaParticipacao } from '../src/motor/grupo.ts';
import { continuarComoHerdeiro } from '../src/motor/herdeiro.ts';
import { conferirEstado } from '../src/motor/invariantes.ts';
import { lancar, novaEntrada } from '../src/motor/livro.ts';
import { dinheiroDoMundo } from '../src/motor/moeda.ts';
import { passoEm, retratoDoMundo } from '../src/motor/nacoes.ts';
import { criarPersonagem } from '../src/motor/pessoas.ts';
import type { EstadoVida, Mudanca } from '../src/motor/tipos.ts';
import { morrer, nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();
const PAIS = c.frentes.nacoes[0]!.id;
const faz = (e: EstadoVida, op: EscolhaDeFrente) => operar(e, c, { tipo: 'frente', ...op });
const pode = (e: EstadoVida, op: EscolhaDeFrente) => motivoParaNaoOperar(e, c, { tipo: 'frente', ...op });

/** Duas empresas: a grande, que abriu um país, e uma mercearia com muito mais dinheiro parado. */
function duas(): { e: EstadoVida; grande: string; mercearia: string } {
  const e = nascer(c, { semente: 7, ano: 2026 });
  e.ano += 40;
  e.idade = 40;
  e.entidades['eu']!.n['dinheiro'] = 50e6;
  operar(e, c, { tipo: 'abrir', setor: 'saude', valor: 5e6 } as never);
  operar(e, c, { tipo: 'abrir', setor: 'comercio', valor: 1e5 } as never);
  const grande = empresasDe(e).find((x) => x.t['setor'] === 'saude')!;
  const mercearia = empresasDe(e).find((x) => x.t['setor'] === 'comercio')!;
  grande.n['caixa'] = 1e12;
  faz(e, { acao: 'nacao', id: PAIS });
  mercearia.n['caixa'] = 5e12;
  // O banco cobre o caixa posto à mão: o mercado precisa do dinheiro dele para comprar.
  e.entidades['banco']!.n['dinheiro']! -= dinheiroDoMundo(e);
  return { e, grande: grande.nome, mercearia: mercearia.nome };
}
const chamada = (e: EstadoVida, nome: string) => empresasDe(e).find((x) => x.nome === nome);
function umAno(e: EstadoVida) {
  e.ano++;
  e.idade++;
  const n = e.historico.length;
  anoDasFrentes(e, c);
  return e.historico.slice(n);
}
function inteiro(e: EstadoVida) {
  expect(Math.abs(dinheiroDoMundo(e))).toBeLessThan(1);
  expect(conferirEstado(e, c)).toEqual([]);
  for (const h of e.historico) expect(conferirContas(e, h), h.ref).toEqual([]);
}
const recebido = (hs: EstadoVida['historico'], id: string) => hs.flatMap((h) => h.mudancas ?? []).filter((m) => m.r === 'nacao' && m.c === `${id}.caixa` && (m.d ?? 0) > 0).length;

describe('o mapa corrigido (I-255) não tira nada de quem já jogava', () => {
  it('a rede de um save de antes que passa a valer menos volta em dinheiro, uma vez só', () => {
    const { e, grande } = duas();
    const x = chamada(e, grande)!;
    const certo = x.n['fr_rede']!;
    delete e.entidades['pais']!.n['fr_mapa'];
    x.n['fr_rede'] = certo + 7e9;
    const reg = umAno(e).filter((h) => h.ref === 'frente:mapa');
    expect(reg.length).toBe(1);
    const entrou = reg[0]!.mudancas!.find((m) => m.c === `${x.id}.caixa`)!.d!;
    expect(entrou).toBeGreaterThan(6.9e9);
    expect(entrou).toBeLessThanOrEqual(7e9 + 1);
    expect(passoEm(e, PAIS)).toBeGreaterThan(0);
    expect(umAno(e).some((h) => h.ref === 'frente:mapa')).toBe(false);
    inteiro(e);
  });
  it('quem abre o primeiro país agora já está no mapa certo', () => {
    const { e } = duas();
    expect(umAno(e).some((h) => h.ref === 'frente:mapa')).toBe(false);
  });
});

describe('a rede de países tem dona', () => {
  it('paga à empresa que a montou, mesmo com outra mais rica no grupo', () => {
    const { e, grande, mercearia } = duas();
    const hs = umAno(e);
    expect(operadora(e)!.nome).toBe(grande);
    expect(recebido(hs, chamada(e, grande)!.id)).toBe(1);
    expect(recebido(hs, chamada(e, mercearia)!.id)).toBe(0);
    inteiro(e);
  });

  it('vai junto na venda, entra no preço e não sobra para a mercearia', () => {
    const { e, grande, mercearia } = duas();
    const sem = structuredClone(e);
    chamada(sem, grande)!.n['fr_rede'] = 0;
    const rede = chamada(e, grande)!.n['fr_rede']!;
    expect(rede).toBeGreaterThan(0);
    // A fase do país e a dependência mexem no preço da rede como no da empresa.
    const { fase, desconto } = vendaDaParte(e, chamada(e, grande)!.id);
    const vender = (w: EstadoVida) => {
      const antes = w.entidades['eu']!.n['dinheiro']!;
      const h = operar(w, c, { tipo: 'vender', empresa: chamada(w, grande)!.id } as never);
      return { ganho: w.entidades['eu']!.n['dinheiro']! - antes, h };
    };
    const { ganho, h } = vender(e);
    expect(ganho - vender(sem).ganho).toBeCloseTo(rede * fase * (1 - desconto), -1);
    expect(h.resultado ?? h.texto).toMatch(/rede/);
    expect(passoEm(e, PAIS)).toBe(0);
    expect(retratoDoMundo(e, c).paises).toBe(0);
    const caixa = chamada(e, mercearia)!.id;
    expect(recebido(umAno(e), caixa)).toBe(0);
    inteiro(e);
  });

  it('só muda de empresa por ordem sua, e não sai de graça de uma empresa com sócios', () => {
    const { e, grande, mercearia } = duas();
    const op = { acao: 'operadora' as const, empresa: chamada(e, mercearia)!.id };
    const comSocio = structuredClone(e);
    chamada(comSocio, grande)!.n['participacao'] = 0.6;
    chamada(comSocio, mercearia)!.n['caixa'] = 0;
    expect(pode(comSocio, op)).toMatch(/sócios/);
    expect(pode(e, op)).toBeNull();
    faz(e, op);
    expect(chamada(e, grande)!.n['fr_rede'] ?? 0).toBe(0);
    expect(recebido(umAno(e), chamada(e, mercearia)!.id)).toBe(1);
    inteiro(e);
  });

  it('na fusão, passa à empresa que fica', () => {
    const { e, grande, mercearia } = duas();
    const h = operar(e, c, { tipo: 'fundir', empresa: chamada(e, mercearia)!.id, com: chamada(e, grande)!.id } as never);
    expect(h).toBeTruthy();
    expect(empresasDe(e)).toHaveLength(1);
    expect(passoEm(e, PAIS)).toBe(1);
    expect(recebido(umAno(e), empresasDe(e)[0]!.id)).toBe(1);
    inteiro(e);
  });

  it('o save de antes, sem dona, fica com a que já recebia; sem a dona, a rede acaba e o ano conta', () => {
    const { e, grande, mercearia } = duas();
    const antigo = structuredClone(e);
    chamada(antigo, grande)!.n['fr_rede'] = 0;
    antigo.entidades['pais']!.n['fr_tem_dona'] = 0;
    umAno(antigo);
    expect(chamada(antigo, mercearia)!.n['fr_rede']).toBeGreaterThan(0);
    expect(passoEm(antigo, PAIS)).toBe(1);
    delete e.entidades[chamada(e, grande)!.id];
    const hs = umAno(e);
    expect(passoEm(e, PAIS)).toBe(0);
    expect(hs.some((h) => h.ref === 'frente:fim')).toBe(true);
  });

  it('com sócios, a empresa que recebe a rede paga por ela, e quem vendeu recebe', () => {
    const { e, grande, mercearia } = duas();
    const [de, para] = [chamada(e, grande)!, chamada(e, mercearia)!];
    de.n['participacao'] = 0.6;
    const vale = de.n['fr_rede']!;
    const antes = [de.n['caixa']!, para.n['caixa']!];
    faz(e, { acao: 'operadora', empresa: para.id });
    expect(de.n['caixa']! - antes[0]!).toBeCloseTo(vale, -1);
    expect(antes[1]! - para.n['caixa']!).toBeCloseTo(vale, -1);
    inteiro(e);
  });

  it('a subsidiária vendida pela controladora leva a rede, com a rede no preço', () => {
    const { e, grande, mercearia } = duas();
    const filha = chamada(e, grande)!;
    filha.t['dona'] = refDaEmpresa(chamada(e, mercearia)!);
    const sem = structuredClone(filha);
    sem.n['fr_rede'] = 0;
    expect(precoDaParticipacao(e, filha, 1)).toBeGreaterThan(precoDaParticipacao(e, sem, 1));
    operar(e, c, { tipo: 'venderParticipacao', empresa: filha.id, fracao: 1 } as never);
    expect(passoEm(e, PAIS)).toBe(0);
    expect(recebido(umAno(e), chamada(e, mercearia)!.id)).toBe(0);
    inteiro(e);
  });

  it('quando a empresa fecha, o ano conta que a rede foi com ela, e a causa é o fechamento', () => {
    const { e, grande } = duas();
    const h = novaEntrada(e, { tipo: 'regra', causa: 'regra', ref: 'teste:fecha', texto: 'Fechou.', resumo: 'fechou' });
    const reg: Mudanca[] = [];
    fecharEmpresa(e, reg, 0.5, chamada(e, grande)!.id);
    reorganizarGrupo(e, reg);
    lancar(e, h, reg);
    const fim = umAno(e).find((x) => x.ref === 'frente:fim')!;
    expect(fim.texto).toContain(grande);
    expect(fim.causas).toEqual([h.id]);
    expect(umAno(e).some((x) => x.ref === 'frente:fim')).toBe(false);
    inteiro(e);
  });

  it('quem herda a empresa herda a rede com ela', () => {
    const { e, grande, mercearia } = duas();
    criarPersonagem(e, c, 'filho', []);
    e.entidades['filho']!.nascimento = e.ano - 20;
    morrer(e, c);
    const h = continuarComoHerdeiro(e, c);
    expect(chamada(h, grande)!.n['fr_rede']).toBeGreaterThan(0);
    expect(passoEm(h, PAIS)).toBe(1);
    const hs = umAno(h);
    expect(recebido(hs, chamada(h, grande)!.id)).toBe(1);
    expect(recebido(hs, chamada(h, mercearia)!.id)).toBe(0);
  });
});

describe('o espaço e as patentes têm a mesma dona', () => {
  /** A grande tem também uma estação que rende e patentes; a mercearia continua com mais caixa. */
  function comTudo(semRede = false) {
    const x = duas();
    if (semRede) faz(x.e, { acao: 'sair', id: PAIS });
    const n = x.e.entidades['pais']!.n;
    n['fr_royalties'] = 1e9;
    for (let i = 0; i < 25; i++) n[`fr_pq_espaco_${i}`] = 10;
    if (semRede) chamada(x.e, x.mercearia)!.n['caixa'] = 0;
    faz(x.e, { acao: 'espaco', id: 'orbita' });
    chamada(x.e, x.mercearia)!.n['caixa'] = 5e12;
    x.e.entidades['mercado']!.n['dinheiro']! -= dinheiroDoMundo(x.e);
    return x;
  }
  const entrou = (hs: EstadoVida['historico'], id: string, r: string) => hs.flatMap((h) => h.mudancas ?? []).filter((m) => m.r === r && m.c === `${id}.caixa` && (m.d ?? 0) > 0).length;

  it.each([false, true])('pagam a quem montou, mesmo com outra mais rica no grupo (sem rede: %s)', (semRede) => {
    const { e, grande, mercearia } = comTudo(semRede);
    expect(chamada(e, grande)!.n['fr_espaco']).toBeGreaterThan(0);
    expect(chamada(e, grande)!.n['fr_patentes']).toBeGreaterThan(0);
    const hs = umAno(e);
    for (const r of ['espaco', 'patente']) {
      expect(entrou(hs, chamada(e, grande)!.id, r), r).toBe(1);
      expect(entrou(hs, chamada(e, mercearia)!.id, r), r).toBe(0);
    }
    inteiro(e);
  });

  it('vão junto na venda e entram no preço; o que a ciência descobriu fica no país', () => {
    const { e, grande, mercearia } = comTudo();
    const x = chamada(e, grande)!;
    const sem = structuredClone(e);
    for (const k of ['fr_rede', 'fr_espaco', 'fr_patentes']) chamada(sem, grande)!.n[k] = 0;
    expect(vendaDaParte(e, x.id).preco).toBeGreaterThan(vendaDaParte(sem, x.id).preco);
    const h = operar(e, c, { tipo: 'vender', empresa: x.id } as never);
    expect(h.resultado ?? h.texto).toMatch(/a rede de países, as operações no espaço e as patentes/);
    const n = e.entidades['pais']!.n;
    expect([n['fr_esp_orbita'], n['fr_royalties']]).toEqual([0, 0]);
    expect(n['fr_pq_espaco_0']).toBe(10);
    const hs = umAno(e);
    for (const r of ['espaco', 'patente', 'nacao']) expect(entrou(hs, chamada(e, mercearia)!.id, r), r).toBe(0);
    inteiro(e);
  });

  it('trocar quem paga passa as três, e o save de antes fica com quem recebia', () => {
    const { e, grande, mercearia } = comTudo();
    const antigo = structuredClone(e);
    for (const k of ['fr_rede', 'fr_espaco', 'fr_patentes']) chamada(antigo, grande)!.n[k] = 0;
    antigo.entidades['pais']!.n['fr_tem_dona'] = 0;
    umAno(antigo);
    expect(chamada(antigo, mercearia)!.n['fr_espaco']).toBeGreaterThan(0);
    faz(e, { acao: 'operadora', empresa: chamada(e, mercearia)!.id });
    const de = chamada(e, grande)!.n;
    expect([de['fr_rede'], de['fr_espaco'], de['fr_patentes']]).toEqual([0, 0, 0]);
    const hs = umAno(e);
    for (const r of ['espaco', 'patente', 'nacao']) expect(entrou(hs, chamada(e, mercearia)!.id, r), r).toBe(1);
    inteiro(e);
  });

  it('a última patente rende o último real, os laboratórios trocam de dona, e a verba é da que paga (I-503)', () => {
    const { e, grande, mercearia } = duas();
    const n = e.entidades['pais']!.n;
    faz(e, { acao: 'ciencia', valor: 0.05 } as never);
    n['fr_ciencia_verba'] = 0.05;
    // Só sobrou a patente de um real, e a dona dela está sem caixa.
    for (const k of Object.keys(n)) if (k.startsWith('fr_nac_') || k.startsWith('fr_esp_')) n[k] = 0;
    n['fr_royalties'] = 1;
    n['fr_tem_dona'] = 1;
    const dona = chamada(e, grande)!;
    Object.assign(dona.n, { fr_rede: 0, fr_espaco: 0, fr_patentes: 1 });
    e.entidades['banco']!.n['dinheiro']! += dona.n['caixa']!;
    dona.n['caixa'] = 0;
    umAno(e);
    expect(chamada(e, grande)!.n['caixa']).toBeGreaterThanOrEqual(0);
    expect(chamada(e, mercearia)!.n['caixa']).toBeGreaterThan(0);
  });
});

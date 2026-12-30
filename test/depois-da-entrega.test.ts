/** A auditoria de 27/12 (I-257): cada achado confirmado no código vira um teste, e a correção é na causa. */
import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { escreverSave, lerSave, saveVazio } from '../src/jogo/salvar.ts';
import { empresasDe, refDaEmpresa } from '../src/motor/campos.ts';
import { motivoParaNaoOperar, operar } from '../src/motor/carteira.ts';
import { linhaEscolhida } from '../src/motor/ciencia.ts';
import { conferirContas } from '../src/motor/contas.ts';
import { atualizarDona } from '../src/motor/dona.ts';
import { editaisDoAno } from '../src/motor/estado.ts';
import { anoDasFrentes, motivoFrente, type EscolhaDeFrente } from '../src/motor/frente-operar.ts';
import { cabeConstruir, livreDe, num, operadora, pagar, pibDaqui } from '../src/motor/frentes.ts';
import { conferirEstado } from '../src/motor/invariantes.ts';
import { lancar, novaEntrada } from '../src/motor/livro.ts';
import { dinheiroDoMundo } from '../src/motor/moeda.ts';
import { contaDa, genteAtendida, passoEm, regimeDe, vendaDa } from '../src/motor/nacoes.ts';
import { bonusNaMesa } from '../src/motor/salario.ts';
import type { Entidade, EstadoVida, Mudanca } from '../src/motor/tipos.ts';
import { nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();
const faz = (e: EstadoVida, op: EscolhaDeFrente) => operar(e, c, { tipo: 'frente', ...op });
const pode = (e: EstadoVida, op: EscolhaDeFrente) => motivoParaNaoOperar(e, c, { tipo: 'frente', ...op });
const acertar = (e: EstadoVida) => (e.entidades['mercado']!.n['dinheiro']! -= dinheiroDoMundo(e));

function grupo(setores: string[], caixa = 1e12, semente = 7): { e: EstadoVida; xs: Entidade[] } {
  const e = nascer(c, { semente, ano: 2026 });
  e.ano += 40;
  e.idade = 40;
  e.entidades['eu']!.n['dinheiro'] = 90e6;
  for (const setor of setores) operar(e, c, { tipo: 'abrir', setor, valor: 5e6 } as never);
  const xs = setores.map((s) => empresasDe(e).find((x) => x.t['setor'] === s)!);
  for (const x of xs) x.n['caixa'] = caixa;
  acertar(e);
  return { e, xs };
}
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
const reabrir = (e: EstadoVida) => lerSave(escreverSave({ ...saveVazio(), vida: e }), c).vida!;
/** Troca duas empresas de lugar no grupo, como a reorganização faz: o número de cada uma não muda. */
function trocar(e: EstadoVida, a: Entidade, b: Entidade) {
  const [ia, ib] = [a.id, b.id];
  [a.id, b.id] = [ib, ia];
  e.entidades[ia] = b;
  e.entidades[ib] = a;
}

describe('o bônus é da empresa que o ofereceu (F01, F08, F11)', () => {
  it('a empresa que muda de lugar no grupo continua sendo quem paga, e a que saiu leva a oferta embora', () => {
    const { e, xs } = grupo(['saude', 'comercio'], 1e9);
    xs[0]!.n['lucro'] = 5e7;
    umAno(e);
    expect(bonusNaMesa(e)!.empresa.nome).toBe(xs[0]!.nome);
    trocar(e, xs[0]!, xs[1]!);
    expect(bonusNaMesa(e)!.empresa.nome).toBe(xs[0]!.nome);
    xs[0]!.vivo = false;
    expect(bonusNaMesa(e)).toBeNull();
  });
  it('a oferta de um save de antes, guardada pelo lugar, só vale para quem está no texto dela', () => {
    const { e, xs } = grupo(['saude', 'comercio'], 1e9);
    xs[0]!.n['lucro'] = 5e7;
    umAno(e);
    e.entidades['eu']!.t['ft_bonus_de'] = xs[0]!.id;
    expect(bonusNaMesa(e)!.empresa.nome).toBe(xs[0]!.nome);
    trocar(e, xs[0]!, xs[1]!);
    expect(bonusNaMesa(e)?.empresa.nome ?? xs[0]!.nome).toBe(xs[0]!.nome);
  });
  it('mandado para a pesquisa, o dinheiro sai de quem ofereceu e não some se nenhum passo couber', () => {
    const { e, xs } = grupo(['saude', 'comercio'], 1e9);
    faz(e, { acao: 'operadora', empresa: xs[1]!.id });
    xs[0]!.n['lucro'] = 5e7;
    umAno(e);
    const { valor } = bonusNaMesa(e)!;
    const antes = [xs[0]!.n['caixa']!, xs[1]!.n['caixa']!];
    faz(e, { acao: 'bonus', resposta: 'ciencia' });
    expect(antes[0]! - xs[0]!.n['caixa']!).toBe(valor);
    expect(xs[1]!.n['caixa']! - antes[1]!).toBe(valor);
    e.entidades['pais']!.n['fr_ciencia_extra'] = 10;
    const hs = umAno(e);
    expect(num(e, 'ciencia_extra')).toBe(10);
    expect(hs.some((h) => h.ref === 'frente:patentes')).toBe(false);
    inteiro(e);
  });
  it('não chama de melhor ano da história o que só passou do último bônus', () => {
    const { e, xs } = grupo(['saude'], 1e9);
    for (const lucro of [1e7, 2e7, 5e7]) {
      xs[0]!.n['lucro'] = lucro;
      umAno(e);
    }
    const ofertas = e.historico.filter((h) => h.ref === 'frente:oferta_de_bonus');
    expect(ofertas.length).toBe(2);
    for (const h of ofertas) expect(h.texto).not.toContain('história');
  });
});

describe('comprar e vender um país (F02, F04, F05, F35)', () => {
  it('comprar e vender no mesmo dia nunca dá lucro, em país nenhum, com qualquer jeito de chegar', () => {
    const { e } = grupo(['saude'], 1e15);
    e.entidades['pais']!.n['fr_cie_saude'] = 900;
    for (const d of c.frentes.nacoes) {
      for (const postura of ['pressa', 'padrao', 'escuta'] as const) {
        e.entidades['pais']!.t['ft_postura'] = postura;
        let pago = 0;
        for (let p = 0; p < 6; p++) {
          pago += contaDa(e, c, d).custo;
          e.entidades['pais']!.n[`fr_nac_${d.id}`] = p + 1;
          e.entidades['pais']!.t['ft_postura'] = 'escuta';
          expect(vendaDa(e, d), `${d.nome} ${postura} ${p + 1} ${regimeDe(e, d)}`).toBeLessThan(pago);
          e.entidades['pais']!.t['ft_postura'] = postura;
        }
        e.entidades['pais']!.n[`fr_nac_${d.id}`] = 0;
      }
    }
  });
  /** Um save do mapa antigo: a rede vale mais do que vale na conta certa. */
  function antigo() {
    const { e, xs } = grupo(['saude'], 1e12);
    const [a, b] = c.frentes.nacoes;
    faz(e, { acao: 'nacao', id: a!.id });
    delete e.entidades['pais']!.n['fr_mapa'];
    xs[0]!.n['fr_rede'] = xs[0]!.n['fr_rede']! + 7e9;
    return { e: reabrir(e), a: a!.id, b: b!.id };
  }
  it('o acerto do mapa vem na abertura do save: vender a última operação não deixa valor fantasma', () => {
    const { e, a } = antigo();
    expect(e.historico.filter((h) => h.ref === 'frente:mapa').length).toBe(1);
    faz(e, { acao: 'sair', id: a });
    expect(empresasDe(e)[0]!.n['fr_rede']).toBe(0);
    expect(reabrir(e).historico.filter((h) => h.ref === 'frente:mapa').length).toBe(1);
    inteiro(e);
  });
  it('comprar outro país antes do primeiro ano não come a diferença devolvida', () => {
    const { e, b } = antigo();
    faz(e, { acao: 'nacao', id: b });
    const voltou = [...e.historico, ...umAno(e)].filter((h) => h.ref === 'frente:mapa').flatMap((h) => h.mudancas!).find((m) => m.c.endsWith('.caixa'))!.d!;
    expect(voltou).toBeGreaterThan(6.9e9);
  });
  it('o país já vendido não entra na conta do que o save antigo pagou', () => {
    const { e, xs } = grupo(['saude'], 1e12);
    const [a, b] = c.frentes.nacoes;
    faz(e, { acao: 'nacao', id: a!.id });
    faz(e, { acao: 'sair', id: a!.id });
    faz(e, { acao: 'nacao', id: b!.id });
    const pago = -e.historico.at(-1)!.mudancas!.find((m) => m.c.endsWith('.caixa'))!.d!;
    const p = e.entidades['pais']!.n;
    delete p['fr_mapa'];
    delete p['fr_tem_dona'];
    delete xs[0]!.n['fr_rede'];
    const v = reabrir(e);
    const volta = v.historico.find((h) => h.ref === 'frente:mapa')!.mudancas!.find((m) => m.c.endsWith('.caixa'))?.d ?? 0;
    expect(volta).toBeLessThanOrEqual(Math.max(0, pago * 0.7 - vendaDa(v, b!)) + 2);
  });
  it('quem muda para um jeito mais cuidadoso paga a adaptação do que já abriu (F21)', () => {
    const { e, xs } = grupo(['saude'], 1e12);
    // Sem país nenhum, não há jeito de atuar lá fora para mudar (I-518).
    expect(motivoFrente(e, c, { acao: 'postura', postura: 'pressa' })).toMatch(/outro país/);
    faz(e, { acao: 'nacao', id: c.frentes.nacoes[0]!.id });
    faz(e, { acao: 'postura', postura: 'pressa' });
    const antes = xs[0]!.n['caixa']!;
    faz(e, { acao: 'postura', postura: 'escuta' });
    expect(xs[0]!.n['caixa']!).toBeLessThan(antes);
    const depois = xs[0]!.n['caixa']!;
    faz(e, { acao: 'postura', postura: 'pressa' });
    expect(xs[0]!.n['caixa']!).toBe(depois);
    inteiro(e);
  });
  it('quem fechou não continua mãe de quem ficou (F15), e gente atendida é gente, não média de serviços (F30)', () => {
    const { e } = grupo(['saude'], 1e13);
    const [a, b] = c.frentes.nacoes.filter((d) => d.regiao === c.frentes.nacoes[0]!.regiao);
    faz(e, { acao: 'nacao', id: a!.id });
    faz(e, { acao: 'nacao', id: b!.id });
    expect(e.entidades['pais']!.t[`ft_mae_${b!.id}`]).toBe(a!.id);
    expect(genteAtendida(e, b!)).toBeCloseTo(b!.populacao / 2);
    faz(e, { acao: 'nacao', id: b!.id });
    faz(e, { acao: 'nacao', id: b!.id });
    expect(genteAtendida(e, b!)).toBeCloseTo(b!.populacao);
    faz(e, { acao: 'sair', id: a!.id });
    expect(e.entidades['pais']!.t[`ft_mae_${b!.id}`] || '').toBe('');
  });
});

describe('o limite de obras do ano (F03)', () => {
  it('soma também os pagamentos pequenos', () => {
    const { e, xs } = grupo(['saude'], 1e15);
    const cada = pibDaqui(e) * 0.0019;
    const antes = cabeConstruir(e);
    const reg: Mudanca[] = [];
    for (let i = 0; i < 50; i++) pagar(e, reg, xs[0]!, cada, 'mercado');
    lancar(e, novaEntrada(e, { tipo: 'dinheiro', causa: 'acao', ref: 'teste', texto: 'x' }), reg);
    expect(antes - cabeConstruir(e)).toBeGreaterThan(cada * 49.9);
  });
});

describe('as licitações (F06, F07, F16, F17, F18)', () => {
  const lancar1 = (e: EstadoVida, id: string) => (faz(e, { acao: 'lance', id, preco: 'justo' }), num(e, `lic_${id}`) > 0);
  function comEditais(semente: number) {
    const { e } = grupo(['construcao', 'saude', 'tecnologia'], 1e9, semente);
    const ids = editaisDoAno(e, c).filter((x) => x.empresa).map((x) => x.obra.id);
    return { e, ids };
  }
  it('cada edital tem o próprio sorteio, e a ordem dos lances não muda o resultado', () => {
    let iguais = 0;
    let total = 0;
    for (let s = 1; s <= 60; s++) {
      const { e, ids } = comEditais(s);
      if (ids.length < 2) continue;
      const w = structuredClone(e);
      const a1 = lancar1(e, ids[0]!);
      const disponivel = pode(e, { acao: 'lance', id: ids[1]!, preco: 'justo' }) === null;
      if (!disponivel) continue;
      const b1 = lancar1(e, ids[1]!);
      const b2 = lancar1(w, ids[1]!);
      const a2 = lancar1(w, ids[0]!);
      expect([a1, b1]).toEqual([a2, b2]);
      total++;
      iguais += Number(a1 === b1);
    }
    expect(total).toBeGreaterThan(20);
    expect(iguais / total).toBeLessThan(0.85);
  });
  it('ganhar um edital não reordena os outros', () => {
    for (let s = 1; s <= 30; s++) {
      const { e } = comEditais(s);
      const antes = editaisDoAno(e, c).map((x) => x.obra.id);
      e.entidades['pais']!.n[`fr_lic_${antes[0]!}`] = e.ano + 8;
      expect(editaisDoAno(e, c).map((x) => x.obra.id).slice(0, 2)).toEqual(antes.slice(1));
    }
  });
  function contrato(ref: string, id: string, e: EstadoVida, valor: number) {
    const p = e.entidades['pais']!;
    p.n[`fr_lic_${id}`] = e.ano + 5;
    p.n[`fr_licv_${id}`] = valor;
    p.t[`ft_licd_${id}`] = ref;
    p.t[`ft_licp_${id}`] = 'baixo';
  }
  it('a obra que custa mais do que o caixa tem vira dívida da empresa, não custo que some', () => {
    const { e, xs } = grupo(['construcao'], 0);
    const x = xs[0]!;
    x.n['qualidade'] = 10;
    let faltou = false;
    for (let i = 0; i < 40; i++) {
      contrato(refDaEmpresa(x), c.frentes.obras[0]!.id, e, 1e6);
      x.n['caixa'] = 0;
      acertar(e);
      const divida = x.n['divida'] ?? 0;
      const hs = umAno(e);
      const custo = hs.flatMap((h) => h.mudancas ?? []).filter((m) => m.r === 'licitacao' && m.c === `${x.id}.caixa` && (m.d ?? 0) < 0).reduce((s, m) => s - m.d!, 0);
      if (custo > 1e6) {
        faltou = true;
        expect((x.n['divida'] ?? 0) - divida).toBeCloseTo(custo - 1e6, 0);
      }
    }
    expect(faltou).toBe(true);
    expect(x.n['caixa']!).toBeGreaterThanOrEqual(0);
    inteiro(e);
  });
  it('a garantia de um contrato fica presa: não serve para outro lance nem para gastar', () => {
    for (let s = 1; s <= 40; s++) {
      const { e, ids } = comEditais(s);
      if (ids.length === 0) continue;
      const ed = editaisDoAno(e, c).find((x) => x.obra.id === ids[0]!)!;
      const antes = livreDe(e, ed.empresa!);
      if (!lancar1(e, ids[0]!)) continue;
      expect(antes - livreDe(e, ed.empresa!)).toBeCloseTo(ed.garantia, 0);
      return;
    }
    throw new Error('nenhum lance venceu');
  });
  it('a notícia de uma obra aponta o lance dela, não o último', () => {
    const { e, xs } = grupo(['construcao'], 1e9);
    const [a, b] = c.frentes.obras;
    const ganhou = (id: string) => {
      const reg: Mudanca[] = [];
      const h = novaEntrada(e, { tipo: 'dinheiro', causa: 'acao', ref: 'frente:lance', texto: id });
      reg.push({ c: `pais.fr_lic_${id}`, d: 1 } as Mudanca);
      e.historico.push({ ...h, mudancas: reg });
      return h.id;
    };
    const certo = ganhou(a!.id);
    contrato(refDaEmpresa(xs[0]!), a!.id, e, 1e6);
    ganhou(b!.id);
    const h = umAno(e).find((x) => /^frente:(contratos|atraso)/.test(x.ref ?? ''))!;
    expect(h.causas).toEqual([certo]);
  });
});

describe('a pesquisa e o espaço (F09, F10, F13, F19, F22, F23)', () => {
  it('a linha escolhida e o foco andam juntos, em qualquer ordem', () => {
    const { e } = grupo(['saude']);
    faz(e, { acao: 'ciencia', linha: 'energia-0' });
    faz(e, { acao: 'ciencia', area: 'saude' });
    expect(linhaEscolhida(e)).toBeNull();
    faz(e, { acao: 'ciencia', linha: 'energia-0' });
    expect(e.entidades['pais']!.t['ft_ciencia_area']).toBe('energia');
  });
  it('a autonomia de Marte muda o valor do espaço na hora', () => {
    const { e, xs } = grupo(['saude'], 1e14);
    const p = e.entidades['pais']!;
    p.n['fr_esp_marte'] = 4;
    p.n['fr_mapa'] = 1;
    const reg: Mudanca[] = [];
    atualizarDona(e, c, reg, xs[0]!);
    const antes = xs[0]!.n['fr_espaco']!;
    faz(e, { acao: 'marte', livre: true });
    expect(xs[0]!.n['fr_espaco']!).toBeLessThan(antes);
  });
  it('a patente acaba, e a obra sem renovação também', () => {
    const { e, xs } = grupo(['saude'], 1e6);
    const p = e.entidades['pais']!;
    p.n['fr_royalties'] = 11;
    p.n['fr_obra_saude'] = 0.016;
    atualizarDona(e, c, [], xs[0]!);
    for (let i = 0; i < 60; i++) umAno(e);
    expect(num(e, 'royalties')).toBe(0);
    expect(num(e, 'obra_saude')).toBe(0);
  });
  it('gastar mais em pesquisa não muda a sorte dos planos da família', () => {
    const de = (verba: number) => {
      const { e, xs } = grupo(['saude'], 1e12);
      e.entidades['pais']!.n['fr_ciencia_verba'] = verba;
      xs[0]!.n['caixa'] = 1e12;
      return umAno(e).filter((h) => h.ref?.startsWith('regra:')).map((h) => [h.ref, h.ator]);
    };
    expect(de(0.3)).toEqual(de(0));
  });
});

describe('o que mais foi confirmado', () => {
  it('o cartão aberto mostra as opções de agora quando a atualização trocou duas de lugar (F25)', async () => {
    const { apresentarStorylet } = await import('../src/motor/storylets.ts');
    const { e } = grupo(['saude']);
    const s = c.porId.get('sessenta_pares')!;
    apresentarStorylet(e, s, undefined, 'diretor', []);
    const texto = escreverSave({ ...saveVazio(), vida: e });
    expect(lerSave(texto, c).vida!.pendente).toEqual(e.pendente);
    const w = { ...c, porId: new Map(c.porId).set(s.id, { ...s, escolhas: [s.escolhas![1]!, s.escolhas![0]!, s.escolhas![2]!] }) };
    expect(lerSave(texto, w).vida!.pendente!.opcoes.map((o) => o.texto)).toEqual([1, 0, 2].map((i) => e.pendente!.opcoes[i]!.texto));
  });
  it('toda história do diretor tem uma saída que não pede nada (F24)', () => {
    for (const s of c.porId.values()) if (s.escolhas && !s.verbo && s.tipo !== 'jogada') expect(s.escolhas.some((x) => !x.condicoes), s.id).toBe(true);
  });
  it('sem empresa que possa pagar, o salário explica em vez de aceitar (F12)', () => {
    const { e, xs } = grupo(['saude']);
    xs[0]!.t['pais'] = 'federacao';
    expect(pode(e, { acao: 'salario', parte: 15 })).toContain('no Brasil');
  });
  it('quem tem 0,4% de sócio paga a transferência entre empresas (F28)', async () => {
    const { precoDaTroca } = await import('../src/motor/frente-operar.ts');
    const { e, xs } = grupo(['saude', 'comercio']);
    faz(e, { acao: 'operadora', empresa: xs[0]!.id });
    faz(e, { acao: 'nacao', id: c.frentes.nacoes[0]!.id });
    expect(passoEm(e, c.frentes.nacoes[0]!.id)).toBe(1);
    expect(operadora(e)).toBe(xs[0]);
    expect(precoDaTroca(e, xs[1]!)).toBe(0);
    xs[0]!.n['participacao'] = 0.996;
    expect(precoDaTroca(e, xs[1]!)).toBeGreaterThan(0);
  });
  it('os catálogos guardados pela posição não mudam de ordem (F27): novidade só no fim', () => {
    const marca = (ids: string[]) => ids.reduce((h, s) => [...s].reduce((x, l) => (Math.imul(x, 31) + l.charCodeAt(0)) | 0, h), 7);
    const setores = [...new Set(c.frentes.negocios.map((x) => x.setor))].sort();
    expect({ negocios: marca(setores.flatMap((s) => c.frentes.negocios.filter((x) => x.setor === s).map((x) => x.id))), linhas: marca(c.frentes.areas.flatMap((a) => a.linhas.map((l) => l.nome))) }).toMatchInlineSnapshot(`
      {
        "linhas": 532941695,
        "negocios": -741455281,
      }
    `);
  });
});

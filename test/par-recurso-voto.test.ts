/** O par, o recurso e o voto (1.111, I-552 a I-555): o que cada um promete, conferido no estado e no texto. */
import { describe, expect, it } from 'vitest';
import { conteudo as c } from '../src/conteudo.ts';
import { controladoraDe } from '../src/motor/societario.ts';
import { lerCaminho } from '../src/motor/campos.ts';
import { motivoParaNaoOperar, operar, type Operacao } from '../src/motor/carteira.ts';
import { conferirContas } from '../src/motor/contas.ts';
import { cotar, depoisDoLote, disponivelParaCapital, motivoDosVotos, negociarVotos, osVotosDaDiretora, votosParaMaioria } from '../src/motor/controle.ts';
import { lugarLivre } from '../src/motor/empresa.ts';
import { ceoDe } from '../src/motor/governanca.ts';
import { conferirEstado } from '../src/motor/invariantes.ts';
import { ganhar, lancar, novaEntrada } from '../src/motor/livro.ts';
import { dinheiroDoMundo } from '../src/motor/moeda.ts';
import { pares, paresDe, PRATELEIRA, soltos } from '../src/motor/pares.ts';
import { anoDosRecursos, fiscalDe, folhaProtegida, passaNaHora, PRAZO_DO_RECURSO, recursoDe } from '../src/motor/recursos.ts';
import { apresentarStorylet } from '../src/motor/storylets.ts';
import type { Entidade, EstadoVida, Mudanca } from '../src/motor/tipos.ts';
import { escolher, nascer } from '../src/motor/vida.ts';

function adulto(semente: number, dinheiro: number): EstadoVida {
  const e = nascer(c, { semente, ano: 2026 });
  e.idade = 40;
  e.ano += 40;
  e.agenda = [];
  for (const f of ['expansao', 'recessao', 'crise']) delete e.entidades['pais']!.q[f];
  const antes = dinheiroDoMundo(e);
  Object.assign(e.entidades['eu']!.n, { dinheiro, renda_fixa: 0, divida: 0, renda: 50000, custo: 20000, inteligencia: 50 });
  e.entidades['mercado']!.n['dinheiro']! -= dinheiroDoMundo(e) - antes;
  return e;
}
const fazer = (e: EstadoVida, op: Operacao): void => {
  expect(motivoParaNaoOperar(e, c, op), JSON.stringify(op)).toBeNull();
  operar(e, c, op);
};
const conferir = (e: EstadoVida): void => {
  for (const x of e.historico) expect(conferirContas(e, x), `${x.ref}`).toEqual([]);
  expect(conferirEstado(e, c)).toEqual([]);
};
/** Responde à cena pela opção que tem este texto. */
function responder(e: EstadoVida, id: string, comeco: string, ator?: string): string {
  apresentarStorylet(e, c.porId.get(id)!, ator, 'diretor', [], undefined, c);
  const i = e.pendente!.opcoes.findIndex((o) => o.texto.startsWith(comeco));
  expect(e.pendente!.opcoes[i]?.disponivel, `${id}: ${e.pendente!.opcoes.map((o) => o.texto).join(' / ')}`).toBe(true);
  escolher(e, c, i);
  return e.historico.at(-1)!.resultado ?? '';
}

describe('o par (I-552)', () => {
  const lote = (numero: string, esquerdos: number, direitos: number, modelo = 'preto'): Entidade => ({ id: 'lote', tipo: 'lote', nome: '', nascimento: 0, vivo: true, n: { esquerdos, direitos }, t: { modelo, numero }, q: {} }) as unknown as Entidade;
  it('60 esquerdos e 42 direitos são 42 pares; número e modelo diferentes não se juntam', () => {
    const x = lote('36', 60, 42);
    expect([pares(x), soltos(x)]).toEqual([42, 18]);
    expect(paresDe([lote('36', 60, 0), lote('36', 0, 42)])).toBe(42);
    expect(paresDe([lote('36', 60, 0), lote('32', 0, 42)])).toBe(0);
    expect(paresDe([lote('36', 60, 0), lote('36', 0, 42, 'marrom')])).toBe(0);
  });
  it('a cena diz os números da prateleira', () => {
    const [numero, esquerdos, direitos] = PRATELEIRA.lotes.lote;
    const texto = c.porId.get('pes_soltos')!.texto;
    for (const n of [`${esquerdos} pés esquerdos`, `${direitos} direitos`, `número ${numero}`, `${esquerdos + direitos} pés`]) expect(texto).toContain(n);
  });
  it('quem promete 51 entrega 42; a troca repõe o par sem segunda venda, e devolver desfaz uma', () => {
    for (const [conta, prometidos, faltam] of [['Dividir', 51, 9], ['Escrever 42', 42, 0], ['Pagar', 60, 0]] as const) {
      for (const [fim, vendas, trocas] of [['Trocar', 0, 1], ['Devolver', -1, 0], ['Deixar', 0, 0]] as const) {
        const e = adulto(3, 10_000);
        responder(e, 'pes_soltos', conta);
        const antes = pares(e.entidades['lote_b']!);
        expect(lerCaminho(e, 'lote.faltaram')).toBe(faltam);
        const desfecho = responder(e, 'a_entrega_dos_pares', fim);
        const x = e.entidades['lote']!;
        expect(x.n['vendidos']).toBe(prometidos - faltam + vendas);
        expect(x.n['trocas'] ?? 0).toBe(trocas);
        expect(pares(e.entidades['lote_b']!)).toBe(antes - trocas);
        if (fim !== 'Deixar') expect(desfecho).toContain(`${x.n['vendidos']} vendas`);
        conferir(e);
      }
    }
  });
});

/** A holding de quem joga e uma subsidiária dela. */
function grupo(semente = 1): { e: EstadoVida; holding: string; sub: string } {
  const e = adulto(semente, 200_000_000);
  fazer(e, { tipo: 'abrir', setor: 'comercio', valor: 20_000_000 });
  const holding = lugarLivre(e)!;
  fazer(e, { tipo: 'criarHolding', valor: 80_000_000 });
  const sub = lugarLivre(e)!;
  fazer(e, { tipo: 'fundarSubsidiaria', controladora: holding, setor: 'servicos', valor: 30_000_000 });
  return { e, holding, sub };
}

describe('o recurso (I-553)', () => {
  const abrir = () => {
    const g = grupo();
    const s = g.e.entidades[g.sub]!;
    const caixa = s.n['caixa']!;
    const valor = Math.floor(caixa) - 1;
    expect(folhaProtegida(g.e, c, s)).toBeGreaterThan(1000);
    fazer(g.e, { tipo: 'transferirCaixa', de: g.sub, para: g.holding, valor });
    return { ...g, s, caixa, valor };
  };
  it('o que cobre a folha passa na hora; o que a descobre fica no caixa até alguém decidir', () => {
    const { e, holding, sub } = grupo();
    const s = e.entidades[sub]!;
    const passa = passaNaHora(e, c, s);
    const antes = s.n['caixa']!;
    fazer(e, { tipo: 'transferirCaixa', de: sub, para: holding, valor: passa });
    expect(antes - s.n['caixa']!).toBeCloseTo(passa, 0);
    expect(recursoDe(e, c, s)).toBeUndefined();
    const b = abrir();
    expect(b.s.n['caixa']).toBe(b.caixa);
    expect(recursoDe(b.e, c, b.s)!.valor).toBe(b.valor);
    expect(motivoParaNaoOperar(b.e, c, { tipo: 'transferirCaixa', de: b.sub, para: b.holding, valor: b.valor })).toMatch(/esperando o conselho fiscal/);
    conferir(b.e);
  });
  it('quem decide não é quem mandou nem quem contestou', () => {
    for (let semente = 1; semente <= 40; semente++) {
      const e = nascer(c, { semente, ano: 2026 });
      for (let registro = 2; registro < 12; registro++) {
        const x = { id: `empresa${registro}`, registro, q: {} } as unknown as Entidade;
        const nome = fiscalDe(e, c, x).nome.split(' ');
        expect(nome.some((p) => ceoDe(e, c, x)!.nome.split(' ').includes(p) || e.sobrenome.split(' ').includes(p))).toBe(false);
      }
    }
  });
  it('assina quando a folha fica coberta, nega no vermelho, e o prazo vencido não assina', () => {
    const casos: [string, (x: ReturnType<typeof abrir>) => void, boolean][] = [
      ['assinado', ({ e, s, valor }) => { e.entidades['mercado']!.n['dinheiro']! -= valor; s.n['caixa']! += valor; s.n['valor']! += valor; s.n['lucro'] = 1; }, true],
      ['negado', ({ s }) => { s.n['lucro'] = -1; }, false],
      ['vencido', ({ e, s }) => { s.n['lucro'] = 1; e.ano += PRAZO_DO_RECURSO; }, false],
    ];
    for (const [fecho, mudar, sobe] of casos) {
      const x = abrir();
      const ordem = x.e.historico.at(-1)!.id;
      mudar(x);
      const antes = x.s.n['caixa']!;
      const n = x.e.historico.length;
      anoDosRecursos(x.e, c);
      const h = x.e.historico[n]!;
      expect(h.ref).toBe(`regra:recurso_${fecho}`);
      expect(h.causas).toEqual([ordem]);
      expect(antes - x.s.n['caixa']!).toBeCloseTo(sobe ? x.valor : 0, 0);
      expect(recursoDe(x.e, c, x.s)).toBeUndefined();
    }
  });
  it('sem resposta e dentro do prazo, espera; quem mandou pode retirar', () => {
    const { e, s, sub, caixa } = abrir();
    s.n['lucro'] = 1;
    anoDosRecursos(e, c);
    expect(recursoDe(e, c, s)).toBeDefined();
    fazer(e, { tipo: 'retirarOrdem', empresa: sub });
    expect(recursoDe(e, c, s)).toBeUndefined();
    expect(s.n['caixa']).toBe(caixa);
    conferir(e);
  });
  it('da sua empresa para a sua conta, ninguém contesta', () => {
    const { e, holding } = grupo();
    fazer(e, { tipo: 'transferirCaixa', de: holding, para: 'eu', valor: Math.floor(e.entidades[holding]!.n['caixa']!) });
    expect(Object.values(e.entidades).some((x) => x.tipo === 'recurso')).toBe(false);
  });
});

/** Uma empresa com 49% de quem joga e o resto no mercado. */
function com49(dinheiro = 50_000_000): { e: EstadoVida; x: Entidade } {
  const e = adulto(7, 100_000_000);
  fazer(e, { tipo: 'abrir', setor: 'comercio', valor: 40_000_000 });
  const x = e.entidades['empresa']!;
  x.n['participacao'] = 0.49;
  x.n['lucro'] = 1_000_000;
  e.entidades['mercado']!.n['dinheiro']! += e.entidades['eu']!.n['dinheiro']! - dinheiro;
  e.entidades['eu']!.n['dinheiro'] = dinheiro;
  return { e, x };
}

describe('o voto (I-554)', () => {
  it('4.900 de 10.000: comprar 101 manda, cancelar 200 empata, cancelar 201 manda', () => {
    expect(votosParaMaioria(0.49, 'comprar')).toBe(101);
    expect(votosParaMaioria(0.49, 'cancelar')).toBe(201);
    expect(depoisDoLote(0.49, 0.01, 'comprar') > 0.5).toBe(false);
    for (const [como, votos, manda] of [['comprar', 101, true], ['cancelar', 200, false], ['cancelar', 201, true]] as const) {
      const { e, x } = com49();
      const reg: Mudanca[] = [];
      expect(motivoDosVotos(e, x, como, votos)).toBe('');
      expect(negociarVotos(e, reg, x, como, votos)).toBeGreaterThan(0);
      expect(controladoraDe(x)).toBe(manda ? 'eu' : null);
      if (votos === 200) expect(x.n['participacao']).toBeCloseTo(0.5, 12);
    }
  });
  it('nunca sobra nem falta um voto, de 40% a 50%', () => {
    for (let seus = 4000; seus <= 5000; seus++) for (const como of ['comprar', 'cancelar'] as const) {
      const n = votosParaMaioria(seus / 10_000, como);
      expect(depoisDoLote(seus / 10_000, n / 10_000, como)).toBeGreaterThan(0.5);
      expect(depoisDoLote(seus / 10_000, (n - 1) / 10_000, como)).toBeLessThan(0.5 + 1e-9);
    }
  });
  it('a folha usa a mesma conta: a cotação chega ao mesmo lugar pelo mesmo lote', () => {
    const { e, x } = com49();
    const o = cotar(e, x, 51, 'empresa');
    expect(o.depois).toBeCloseTo(depoisDoLote(0.49, o.lote, 'cancelar'), 12);
  });
  it('autorização e caixa vêm antes: sem os sócios ou sem dinheiro, nada muda', () => {
    const pobre = com49(10);
    expect(motivoDosVotos(pobre.e, pobre.x, 'comprar', 101)).toMatch(/Falta dinheiro/);
    expect(negociarVotos(pobre.e, [], pobre.x, 'comprar', 101)).toBe(0);
    expect(pobre.x.n['participacao']).toBe(0.49);
    const { e, x } = com49();
    x.n['lucro'] = -disponivelParaCapital(e, x);
    expect(motivoDosVotos(e, x, 'cancelar', 201)).toMatch(/sócios não aceitam/);
    x.n['lucro'] = 1;
    x.n['caixa'] = 0;
    expect(motivoDosVotos(e, x, 'cancelar', 201)).not.toBe('');
  });
  it('a cena mostra os números, cobra o preço que disse e só vem para quem tem um pouco menos da metade', () => {
    for (const [comeco, manda] of [['Comprar 101', true], ['A empresa cancelar 201', true], ['Cancelar 200', false]] as const) {
      const { e, x } = com49();
      osVotosDaDiretora(e);
      expect(e.agenda.map((a) => a.evento)).toEqual(['os_votos_que_faltam']);
      responder(e, 'os_votos_que_faltam', comeco);
      expect(controladoraDe(x)).toBe(manda ? 'eu' : null);
      expect(conferirContas(e, e.historico.at(-1)!)).toEqual([]);
    }
    const inteira = com49();
    inteira.x.n['participacao'] = 1;
    osVotosDaDiretora(inteira.e);
    expect(inteira.e.agenda).toEqual([]);
  });
});

describe('os trinta dias (I-555)', () => {
  const pedir = (papel?: 'amigo2' | 'aprendiz') => {
    const { e, x } = com49();
    x.n['participacao'] = 1;
    x.n['tracao'] = 10;
    for (const p of ['amigo', 'amigo2', 'amigo3', 'aprendiz']) delete e.entidades[p]?.q['sabe_fechar'];
    if (papel) {
      e.entidades[papel] = { ...e.entidades['mae']!, id: papel, nome: 'Joana', genero: 'f', vivo: true, pessoa: 9999, n: { vinculo: 60 }, t: {}, q: {} } as Entidade;
      const reg: Mudanca[] = [];
      const h = novaEntrada(e, { tipo: 'regra', causa: 'regra', ref: 'teste', texto: 'Aprendeu.' });
      ganhar(e, reg, papel, 'sabe_fechar', h.id);
      lancar(e, h, reg);
    }
    const desfecho = responder(e, 'proposta_de_compra', 'Dar trinta dias');
    expect(e.agenda.at(-1)).toMatchObject({ evento: 'os_trinta_dias', ano: e.ano + 1 });
    return { e, x, desfecho };
  };
  it('quem aprendeu a fechar com você pede o prazo; sem essa pessoa, a equipe pede', () => {
    expect(pedir('amigo2').desfecho).toContain('Joana');
    expect(pedir().desfecho).toContain('A equipe pediu trinta dias');
  });
  it('vender 51% à equipe deixa 4.900 votos; a mesma pessoa fica na vida e volta com os que faltam', () => {
    for (const papel of ['amigo2', 'aprendiz'] as const) {
      const { e, x } = pedir(papel);
      for (const p of ['amigo2', 'amigo3']) if (p !== papel) delete e.entidades[p];
      expect(responder(e, 'os_trinta_dias', 'Vender 51%')).toContain('Joana');
      expect(lerCaminho(e, 'empresa.votos_seus')).toBe(4900);
      expect(controladoraDe(x)).toBeNull();
      expect(lerCaminho(e, 'eu.quem_fechava')).toBe('Joana');
      expect(e.entidades['aprendiz']).toBeUndefined();
      osVotosDaDiretora(e);
      expect(e.agenda.some((a) => a.evento === 'os_votos_que_faltam')).toBe(false);
      e.ano += 2;
      osVotosDaDiretora(e);
      expect(e.agenda.some((a) => a.evento === 'os_votos_que_faltam')).toBe(true);
      responder(e, 'os_votos_que_faltam', 'Comprar 101');
      expect(e.historico.at(-1)!.texto + e.historico.at(-1)!.resultado).toContain('Joana');
      expect(controladoraDe(x)).toBe('eu');
    }
  });
  it('sem quem aprendeu, a cena não inventa nome', () => {
    const { e } = pedir();
    expect(responder(e, 'os_trinta_dias', 'Ficar com')).toContain('grampeada torto');
    expect(lerCaminho(e, 'eu.quem_fechava')).toBe('');
  });
});

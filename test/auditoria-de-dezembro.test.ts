/** A auditoria externa de 27/12 (revisão fcb066f): cada defeito com o menor caso que o mostrava. */
import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { bonusDaPesquisa, verbaDoAno } from '../src/motor/ciencia.ts';
import { conferirContas } from '../src/motor/contas.ts';
import { bonusGuardado, caixaSolto, empresasDe, garantiasDe, parteEfetiva, presoDe, refDaEmpresa, reservaOperacional } from '../src/motor/campos.ts';
import { motivoParaNaoOperar, operar, type Operacao } from '../src/motor/carteira.ts';
import { cotar, deliberarControle, disponivelParaCapital, liquidar } from '../src/motor/controle.ts';
import { encerrarEmpresa, venderParte } from '../src/motor/empresa.ts';
import { editaisDoAno, emContrato } from '../src/motor/estado.ts';
import { passarFrentes } from '../src/motor/frentes.ts';
import { precoDaTroca } from '../src/motor/frente-operar.ts';
import { precoDaParticipacao } from '../src/motor/grupo.ts';
import { precosNoTexto } from '../src/motor/inspetor.ts';
import { fecharMudancas } from '../src/motor/livro.ts';
import { distribuicao, remunerar } from '../src/motor/mandato-sisic.ts';
import { pessoas } from '../src/motor/nacoes.ts';
import { anoDoSalario } from '../src/motor/salario.ts';
import { conferirPropriedade, pagarDividendos } from '../src/motor/societario.ts';
import { formatarDinheiro, pedidosDiante, porcentagensComparadas } from '../src/motor/texto.ts';
import type { Entidade, EstadoVida, Mudanca } from '../src/motor/tipos.ts';
import { apresentarStorylet, opcoesDe } from '../src/motor/storylets.ts';
import { nascer } from '../src/motor/vida.ts';
import { precoDeVenda } from '../src/motor/regras.ts';
import { momentoDoPais } from '../src/motor/pais.ts';

const c = carregarConteudo();

function grupo(...setores: string[]): { e: EstadoVida; xs: Entidade[] } {
  const e = nascer(c, { semente: 1, ano: 2000 });
  e.idade = 35;
  e.ano = 2035;
  e.pendente = null;
  e.entidades['eu']!.n['dinheiro'] = 1e9;
  for (const setor of setores) operar(e, c, { tipo: 'abrir', setor, valor: 100_000 });
  const xs = empresasDe(e);
  for (const x of xs) Object.assign(x.n, { valor: 1_000_000, caixa: 0, receita: 0, lucro: 0, divida: 0, dependencia: 0 });
  return { e, xs };
}
const filha = (_e: EstadoVida, x: Entidade, mae: Entidade, parte: number): void => {
  x.t['dona'] = refDaEmpresa(mae);
  x.n['participacao'] = parte;
};
const reg = (): Mudanca[] => [];
/** Prende esta garantia no caixa, como uma licitação ganha. */
const prender = (e: EstadoVida, x: Entidade, garantia: number): void => {
  const pais = e.entidades['pais']!;
  pais.n['fr_lic_escola'] = e.ano + 8;
  pais.n['fr_licv_escola'] = garantia * 20;
  pais.t['ft_licd_escola'] = pais.t['ft_licg_escola'] = refDaEmpresa(x);
};
const pode = (e: EstadoVida, op: Operacao): string | null => motivoParaNaoOperar(e, c, op);

describe('D01: a garantia de uma obra não paga outra coisa', () => {
  it('o caso das escolas: a retirada para no último real livre e diz o que está preso', () => {
    const { e, xs: [x] } = grupo('educacao');
    Object.assign(x!.n, { receita: 6_000_000, lucro: 1_000_000, caixa: 1_450_000 });
    prender(e, x!, 105_000);
    expect(garantiasDe(e, x!)).toBe(105_000);
    expect(pode(e, { tipo: 'transferirCaixa', de: x!.id, para: 'eu', valor: 1_400_000 })).toMatch(/presos em garantia/);
    const op: Operacao = { tipo: 'transferirCaixa', de: x!.id, para: 'eu', valor: caixaSolto(e, x!) };
    expect(pode(e, op)).toBeNull();
    operar(e, c, op);
    expect(x!.n['caixa']).toBe(105_000);
  });
  it('o aporte, o salário, o dividendo e a recompra deixam a garantia inteira', () => {
    const { e, xs: [x, y] } = grupo('educacao', 'comercio');
    filha(e, y!, x!, 1);
    x!.n['caixa'] = 104_000;
    prender(e, x!, 100_000);
    expect(pode(e, { tipo: 'aportarNaControlada', de: x!.id, para: y!.id, valor: 4_600 })).not.toBeNull();
    expect(pode(e, { tipo: 'aportarNaControlada', de: x!.id, para: y!.id, valor: 4_000 })).toBeNull();
    e.entidades['eu']!.t['ft_salario'] = '25';
    remunerar(e, reg(), x!, 100_000, 0);
    expect(x!.n['caixa']).toBeGreaterThanOrEqual(100_000);
    x!.n['retirada'] = 0.65;
    expect(distribuicao(e, x!, 100_000, 0)).toBeLessThanOrEqual(4_000);
    x!.n['participacao'] = 0.49;
    x!.n['caixa'] = 101_000;
    liquidar(e, reg(), x!, 51);
    expect(x!.n['caixa']).toBeGreaterThanOrEqual(100_000);
    expect(disponivelParaCapital(e, x!)).toBeLessThanOrEqual(1_000);
  });
});

describe('D02 e D03: o que é seu por dois caminhos', () => {
  it('vender um quarto custa o mesmo pela tela do grupo e pela da empresa, com a neta no preço', () => {
    const monta = () => {
      const { e, xs: [a, b, n] } = grupo('educacao', 'comercio', 'saude');
      filha(e, b!, a!, 0.7);
      filha(e, n!, b!, 0.6);
      // Um ano de vida: quem abriu hoje ainda não tem o prêmio da economia aquecida (I-534).
      e.ano += 1;
      return { e, a: a!, b: b!, n: n! };
    };
    const um = monta();
    const dois = monta();
    const tela = precoDaParticipacao(um.e, um.b, 0.25);
    const outra = venderParte(dois.e, reg(), 0.25, precoDeVenda(momentoDoPais(dois.e).empresa), dois.b.id);
    // R$ 1 milhão dela mais 60% de R$ 1 milhão da neta, um quarto dos 70%, pela fase do país.
    const fase = precoDeVenda(momentoDoPais(um.e).empresa);
    expect(tela).toBeCloseTo(280_000 * fase, 0);
    expect(outra).toBeCloseTo(tela, 0);
    // Inteira, a neta fica no grupo e não entra no preço.
    expect(precoDaParticipacao(um.e, um.b, 1)).toBeCloseTo(700_000 * fase, 0);
  });
  it('quem encerra a sócia não perde a parte que tinha por ela', () => {
    const { e, xs: [a, b] } = grupo('educacao', 'comercio');
    a!.n['participacao'] = 0.6;
    Object.assign(b!.n, { participacao: 0.51, participacao_socia: 0.05 });
    b!.t['socia'] = refDaEmpresa(a!);
    expect(parteEfetiva(e, b!)).toBeCloseTo(0.54);
    encerrarEmpresa(e, reg(), a!.id);
    expect(parteEfetiva(e, b!)).toBeCloseTo(0.54);
    expect(conferirPropriedade(e)).toEqual([]);
  });
});

describe('D04 e D05: o bônus que foi para a pesquisa', () => {
  it('não sai como retirada, e cada empresa guarda o seu quando a operadora muda', () => {
    const { e, xs: [a, b] } = grupo('educacao', 'comercio');
    for (const x of [a!, b!]) x.n['caixa'] = 300_000;
    a!.n['fr_bonus_ciencia'] = 12_000;
    operar(e, c, { tipo: 'frente', acao: 'operadora', empresa: a!.id });
    expect(pode(e, { tipo: 'transferirCaixa', de: a!.id, para: 'eu', valor: 300_000 })).toMatch(/pesquisa/);
    expect(verbaDoAno(e)).toBe(12_000);
    operar(e, c, { tipo: 'frente', acao: 'operadora', empresa: b!.id });
    b!.n['fr_bonus_ciencia'] = 8_000;
    expect(bonusDaPesquisa(e)).toBe(20_000);
    operar(e, c, { tipo: 'frente', acao: 'operadora', empresa: a!.id });
    expect(bonusDaPesquisa(e)).toBe(20_000);
    expect([bonusGuardado(e, a!), bonusGuardado(e, b!)]).toEqual([12_000, 8_000]);
  });
  it('o bônus de um save de antes continua com a empresa dele', () => {
    const { e, xs: [a, b] } = grupo('educacao', 'comercio');
    for (const x of [a!, b!]) x.n['caixa'] = 300_000;
    Object.assign(e.entidades['pais']!.n, { fr_ciencia_extra: 12_000 });
    e.entidades['pais']!.t['ft_extra_de'] = refDaEmpresa(b!);
    expect([presoDe(e, a!), presoDe(e, b!)]).toEqual([0, 12_000]);
    expect(bonusDaPesquisa(e)).toBe(12_000);
  });
});

describe('D06 a D09: o real e a fração', () => {
  it('o dividendo de R$ 1, de R$ 2 e de R$ 10 chega inteiro a cada dono', () => {
    for (const v of [1, 2, 10, 33.33]) {
      const { e, xs: [x] } = grupo('educacao');
      Object.assign(x!.n, { caixa: 1000, participacao: 0.6 });
      const antes = e.entidades['eu']!.n['dinheiro']!;
      pagarDividendos(e, reg(), x!, v);
      expect(1000 - x!.n['caixa']!).toBeCloseTo(v, 6);
      expect(e.entidades['eu']!.n['dinheiro']! - antes).toBeCloseTo(v * 0.6, 1);
    }
  });
  it('o livro guarda a mudança pequena de participação', () => {
    expect(fecharMudancas([{ c: 'empresa.participacao', d: 0.0010000000000000009 }, { c: 'empresa.caixa', d: 0.001 }])).toEqual([{ c: 'empresa.participacao', d: 0.001 }]);
  });
  it('o conselho manda o bastante para chegar aos 51%, e não um real a menos', () => {
    for (const inicial of [0, 1]) {
      const { e, xs: [x, y] } = grupo('educacao', 'comercio');
      Object.assign(e.entidades['eu']!.t, { sisic: 'geral' });
      Object.assign(x!.n, { participacao: 0.49, caixa: inicial });
      filha(e, y!, x!, 1);
      Object.assign(y!.n, { valor: 2_000_000, caixa: 2_000_000, lucro: 100_000 });
      deliberarControle(e, reg(), empresasDe(e), []);
      expect(x!.n['participacao']).toBeGreaterThanOrEqual(0.51 - 1e-9);
      expect(e.historico.flatMap((h) => conferirContas(e, h))).toEqual([]);
    }
  });
  it('1% de R$ 1 milhão custa R$ 10 mil', () => {
    const { e, xs: [x] } = grupo('educacao');
    Object.assign(x!.n, { participacao: 0.48, participacao_socia: 0.51, caixa: 10_000_000, valor: 1_000_000 });
    x!.t['socia'] = 'p999';
    const o = cotar(e, x!, 51);
    expect(o.preco).toBe(10_000);
    // R03: o dinheiro sobra; o que falta é quem venda.
    expect(o.semOferta).toBe(true);
    expect(o.falta).toBe(0);
  });
});

describe('as decisões', () => {
  it('R02: com pouca ação à venda, a controladora compra e recupera a maioria', () => {
    const { e, xs: [m, x] } = grupo('educacao', 'comercio');
    filha(e, x!, m!, 0.4888);
    Object.assign(x!.n, { participacao_socia: 1 - 0.4888 - 0.0113, caixa: 1_000_000 });
    x!.t['socia'] = 'p999';
    m!.n['caixa'] = 18_000;
    const o = cotar(e, x!, 51);
    expect([o.modalidade, o.preco]).toEqual(['comprar', 11_300]);
    expect(o.depois).toBeCloseTo(0.5001, 6);
    expect(o.outra).toBeCloseTo(0.494387, 5);
    // Sem dinheiro na controladora, quem compra é a própria empresa.
    m!.n['caixa'] = 0;
    expect(cotar(e, x!, 51).modalidade).toBe('cancelar');
  });
  it('R01: a rede só muda de dona de graça quando não há sócio nenhum', () => {
    const { e, xs: [a, b] } = grupo('educacao', 'comercio');
    a!.n['fr_rede'] = 1e9;
    expect(precoDaTroca(e, b!)).toBe(0);
    a!.n['participacao'] = 0.99999991;
    expect(precoDaTroca(e, b!)).toBe(1e9);
    a!.n['participacao'] = 1;
    passarFrentes(e, reg(), a!, b!);
    expect(b!.n['fr_rede']).toBe(1e9);
  });
  it('R04 e R05: a líder num ano comum não cala a que teve o melhor ano, nem a régua antiga vale para todas', () => {
    const { e, xs: [a, b] } = grupo('educacao', 'comercio');
    Object.assign(a!.n, { lucro: 115_000, fr_melhor_lucro: 120_000, caixa: 1e6 });
    Object.assign(b!.n, { lucro: 100_000, caixa: 1e6 });
    e.entidades['eu']!.n['fr_melhor_lucro'] = 2_000_000;
    anoDoSalario(e);
    expect(e.entidades['eu']!.t['ft_bonus_de']).toBe(refDaEmpresa(b!));
    expect(e.entidades['eu']!.n['fr_bonus']).toBe(12_000);
  });
  it('R06: três editais por ano são três, ganhando ou perdendo', () => {
    const { e, xs } = grupo('educacao', 'tecnologia', 'saude', 'construcao', 'industria', 'financas', 'transporte');
    for (const x of xs) Object.assign(x.n, { caixa: 5e8, receita: 1e6 });
    const primeiros = editaisDoAno(e, c).map((x) => x.obra.id).sort();
    for (let i = 0; i < 20; i++) {
      const ed = editaisDoAno(e, c).find((x) => pode(e, { tipo: 'frente', acao: 'lance', id: x.obra.id, preco: 'baixo' }) === null);
      if (!ed) break;
      operar(e, c, { tipo: 'frente', acao: 'lance', id: ed.obra.id, preco: 'baixo' });
    }
    expect(editaisDoAno(e, c).map((x) => x.obra.id).sort()).toEqual(primeiros);
    expect(c.frentes.obras.filter((o) => emContrato(e, o.id)).length).toBeLessThanOrEqual(3);
  });
});

describe('o que o Observatório achou depois', () => {
  it('a recompra contra o fundo diz o preço, e retomar o que já é seu não é uma ordem', () => {
    const { e, xs: [x] } = grupo('educacao');
    Object.assign(x!.n, { participacao: 0.45 });
    x!.q['na_bolsa'] = { v: 1, ano: e.ano, idade: e.idade, causa: 0 };
    const [recomprar] = opcoesDe(e, c.porId.get('a_opa_do_fundo')!, undefined);
    expect(recomprar!.disponivel).toBe(true);
    apresentarStorylet(e, c.porId.get('a_opa_do_fundo')!, undefined, 'diretor', []);
    expect(e.pendente!.opcoes[0]!.texto).toMatch(/\(R\$ /);
    e.pendente = null;
    expect(pode(e, { tipo: 'horizonte', acao: 'incubar', permitir: false })).toBe('já é assim');
  });
});

describe('D10 a D13: o texto diz o que a conta diz', () => {
  it('as porcentagens comparadas nunca invertem', () => {
    expect(porcentagensComparadas(0.1032, 0.104)).toEqual(['10,3%', '10,4%']);
    const n = (s: string): number => Number(s.replace(/[^\d,]/g, '').replace(',', '.'));
    for (let x = 0.09; x < 0.12; x += 0.00037) {
      const [a, b] = porcentagensComparadas(x, 0.104);
      expect(Math.sign(n(a) - n(b)), `${x}: ${a} e ${b}`).toBe(Math.sign(x - 0.104));
    }
  });
  it('2 milhões, 1,9 milhão, 0 pessoas e cem vezes', () => {
    expect([1.9e6, 1.99e6, 1.99e9, 1.99e12, 1.99e15, 1e6].map(formatarDinheiro)).toEqual(['R$ 1,9 milhão', 'R$ 2 milhões', 'R$ 2 bilhões', 'R$ 2 trilhões', 'R$ 2 quatrilhões', 'R$ 1 milhão']);
    expect([0, 1e-6, 1990, 1.2].map(pessoas)).toEqual(['0 pessoas', '1 pessoa', '2 bilhões de pessoas', '1,2 milhão de pessoas']);
    expect([99, 100, 101].map(pedidosDiante).map((t) => t.split('são ')[1]!.split(' vezes')[0])).toEqual(['99', 'cem', 'mais de cem']);
    expect(precosNoTexto('R$ 2 milhões')).toEqual([2e6]);
  });
  it('a reserva inclui o que está preso', () => {
    const { e, xs: [x] } = grupo('educacao');
    const antes = reservaOperacional(e, x!);
    prender(e, x!, 50_000);
    expect(reservaOperacional(e, x!) - antes).toBe(50_000);
  });
});

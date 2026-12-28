/** O que o dono viu na partida dele (28/12): a construtora que o edital ignorava, o conselho com o caixa parado, a pesquisa com dois números (I-305 a I-307). */
import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { empresasDe, parteNasEmpresas } from '../src/motor/campos.ts';
import { caixaDoAno, caixaParaJuntar, capitalDaNova, retornoDoLancamento } from '../src/motor/capital.ts';
import { motivoParaNaoOperar, operar, type Operacao } from '../src/motor/carteira.ts';
import { anoDaCiencia, custoDoLaboratorio, linhasProntas, passosDados, previsaoDaCiencia, ritmoDosLaboratorios } from '../src/motor/ciencia.ts';
import { AREAS_DA_CIENCIA } from '../src/motor/constantes.ts';
import { conferirContas } from '../src/motor/contas.ts';
import { chanceDoLance, editaisDoAno, motivoDoLance } from '../src/motor/estado.ts';
import { livreDe, num, operadora } from '../src/motor/frentes.ts';
import { conferirEstado } from '../src/motor/invariantes.ts';
import { dinheiroDoMundo } from '../src/motor/moeda.ts';
import { decidir } from '../src/motor/robos.ts';
import { criarRng } from '../src/motor/rng.ts';
import type { EstadoVida } from '../src/motor/tipos.ts';
import { avancarAno, escolher, nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();
const faz = (e: EstadoVida, op: Operacao): void => {
  expect(motivoParaNaoOperar(e, c, op)).toBeNull();
  operar(e, c, op);
};
/** Alguém de 30 anos com o dinheiro pedido, tirado do mercado. */
function rico(dinheiro: number, semente = 11): EstadoVida {
  const e = nascer(c, { semente, ano: 2026 });
  e.ano += 30;
  e.idade = 30;
  e.entidades['eu']!.n['dinheiro'] = dinheiro;
  e.entidades['mercado']!.n['dinheiro']! -= dinheiroDoMundo(e);
  return e;
}
/** Uma holding com uma empresa embaixo, entregue ao conselho. */
function grupo(capital: number, semente = 11): EstadoVida {
  const e = rico(capital * 2.1, semente);
  faz(e, { tipo: 'abrir', setor: 'industria', valor: capital });
  const a = empresasDe(e)[0]!.id;
  faz(e, { tipo: 'criarHolding', valor: capital * 0.9 });
  faz(e, { tipo: 'paraAHolding', empresa: a, holding: empresasDe(e).find((x) => x.q['holding'])!.id });
  return e;
}
function viver(e: EstadoVida, anos: number): void {
  const r = criarRng(5);
  for (let i = 0; i < anos && e.vivo; i++) {
    const antes = e.historico.length;
    avancarAno(e, c);
    while (e.vivo && e.pendente) escolher(e, c, decidir('cautelosa', e, c, r));
    e.entidades['eu']!.n['saude'] = 90;
    for (const h of e.historico.slice(antes)) expect(conferirContas(e, h), h.ref).toEqual([]);
  }
}

describe('o edital e a construtora de fora', () => {
  it('a construtora que o grupo tem noutro país disputa, em consórcio e com um pouco menos de chance; a daqui passa na frente', () => {
    const e = grupo(5e10);
    const mae = empresasDe(e).find((x) => x.q['holding'])!;
    const obra = c.frentes.obras.find((o) => o.setor === 'construcao')!;
    // Só uma obra em jogo: as outras já têm contrato.
    for (const o of c.frentes.obras) if (o.id !== obra.id) e.entidades['pais']!.n[`fr_lic_${o.id}`] = e.ano + 3;
    expect(motivoDoLance(e, c, obra.id)).toMatch(/precisa de uma empresa/);
    faz(e, { tipo: 'fundarSubsidiaria', controladora: mae.id, setor: 'construcao', valor: 1e9, pais: 'celeste' });
    const ed = editaisDoAno(e, c).find((x) => x.obra.id === obra.id)!;
    expect(ed.empresa?.t['pais']).toBe('celeste');
    expect(motivoDoLance(e, c, obra.id)).toBeNull();
    const deFora = ed.empresa!;
    expect(chanceDoLance(e, c, deFora, 'justo')).toBeLessThan(chanceDoLance(e, c, { ...deFora, t: { ...deFora.t, pais: '' } }, 'justo'));
    faz(e, { tipo: 'fundarSubsidiaria', controladora: mae.id, setor: 'construcao', valor: 1e8 });
    expect(editaisDoAno(e, c).find((x) => x.obra.id === obra.id)!.empresa!.t['pais'] ?? '').toBe('');
  });
});

describe('o conselho usa a DRE, o caixa livre e o balanço', () => {
  it('põe o dinheiro para trabalhar: o grupo cresce bem mais que o país, sem caixa parado, e a ata diz para onde foi', () => {
    const e = grupo(5e10);
    faz(e, { tipo: 'sisic', ativo: true, completo: true });
    const antes = parteNasEmpresas(e);
    viver(e, 15);
    expect(e.vivo).toBe(true);
    expect(conferirEstado(e, c)).toEqual([]);
    const g = empresasDe(e);
    // Mais de 10% ao ano, e já descontada a inflação. Antes, a mesma conta dava perto de 8%.
    expect((parteNasEmpresas(e) / antes) ** (1 / 15) - 1).toBeGreaterThan(0.1);
    expect(g.length).toBeGreaterThan(8);
    const caixa = g.reduce((t, x) => t + Math.max(0, x.n['caixa'] ?? 0), 0);
    const valor = g.reduce((t, x) => t + (x.n['valor'] ?? 0), 0);
    expect(caixa / valor).toBeLessThan(0.45);
    const atas = e.historico.filter((h) => h.ref === 'sisic:ano');
    expect(atas.filter((h) => /As empresas (geraram|gastaram)/.test(h.texto)).length).toBeGreaterThan(8);
    expect(atas.some((h) => /subiram para quem controla/.test(h.detalhe ?? ''))).toBe(true);
  });

  it('a empresa nova nasce do tamanho dos clientes, e o produto novo só promete o que dá para vender', () => {
    const e = grupo(5e10);
    expect(capitalDaNova(e, c, 'saude', undefined, 1e18)).toBeLessThan(1e15);
    expect(capitalDaNova(e, c, 'saude', undefined, 1e6)).toBe(1e6);
    const x = empresasDe(e).find((y) => !y.q['holding'])!;
    // Com a estrutura já cheia, um produto melhor não vende nada a mais.
    x.n['receita'] = x.n['capacidade']!;
    expect(retornoDoLancamento(e, c, x, 0.3, x.n['capacidade']! * 3)).toBe(0);
    expect(retornoDoLancamento(e, c, x, 0.3, x.n['capacidade']! * 0.6)).toBeGreaterThan(0);
  });

  it('o caixa da operação não conta o dinheiro que os sócios puseram nem o que uma empresa passou à outra', () => {
    const e = grupo(1e9);
    const ids = new Set(empresasDe(e).map((x) => x.id));
    expect(caixaDoAno(e, ids).operacao).toBe(0);
  });
});

describe('a pesquisa', () => {
  const comPesquisa = (): EstadoVida => {
    const e = rico(1e13);
    faz(e, { tipo: 'abrir', setor: 'saude', valor: 5e12 });
    faz(e, { tipo: 'frente', acao: 'ciencia', verba: 0.3 });
    return e;
  };

  it('o que a tela diz que vai gastar é o que sai do caixa', () => {
    const e = comPesquisa();
    for (let ano = 0; ano < 5; ano++) {
      e.ano++;
      const plano = previsaoDaCiencia(e, c);
      const antes = e.historico.length;
      anoDaCiencia(e, c);
      const saiu = -e.historico.slice(antes).flatMap((h) => h.mudancas ?? []).filter((m) => m.c.endsWith('.caixa') && m.r === 'pesquisa').reduce((t, m) => t + (m.d ?? 0), 0);
      expect(plano.passos).toBeGreaterThan(0);
      expect(saiu).toBeCloseTo(plano.gasto, 0);
      expect(plano.gasto).toBeLessThanOrEqual(plano.teto);
    }
  });

  it('as áreas andam juntas e terminam linhas: nenhuma fica com dezenas de passos e nada funcionando', () => {
    const e = comPesquisa();
    for (let ano = 0; ano < 40; ano++) {
      e.ano++;
      anoDaCiencia(e, c);
    }
    const prontas = AREAS_DA_CIENCIA.map((a) => linhasProntas(e, a));
    expect(Math.min(...prontas)).toBeGreaterThan(0);
    expect(Math.max(...prontas) - Math.min(...prontas)).toBeLessThanOrEqual(4);
    for (const a of AREAS_DA_CIENCIA) if (passosDados(e, a) >= 50) expect(linhasProntas(e, a), a).toBeGreaterThan(0);
  });

  it('um laboratório a mais custa dinheiro de gente grande e dá mais passos por ano', () => {
    const e = comPesquisa();
    const ritmo = ritmoDosLaboratorios(e);
    const custo = custoDoLaboratorio(e, c);
    const plano = previsaoDaCiencia(e, c);
    expect(plano.faltaGente).toBe(true);
    faz(e, { tipo: 'frente', acao: 'laboratorio' });
    expect(num(e, 'labs')).toBe(1);
    expect(ritmoDosLaboratorios(e)).toBe(ritmo + 4);
    expect(custoDoLaboratorio(e, c)).toBeGreaterThan(custo);
    expect(previsaoDaCiencia(e, c).passos).toBeGreaterThan(plano.passos);
    expect(conferirContas(e, e.historico.at(-1)!)).toEqual([]);
  });
});

it('juntar o caixa: o dinheiro livre das empresas de baixo chega à que paga, sem criar nem sumir um real, e cada uma fica com a reserva', () => {
  const e = grupo(5e9);
  const mae = empresasDe(e).find((x) => x.q['holding'])!;
  for (const setor of ['tecnologia', 'saude']) faz(e, { tipo: 'fundarSubsidiaria', controladora: mae.id, setor, valor: 5e8 });
  expect(operadora(e)!.id).toBe(mae.id);
  const { valor, empresas } = caixaParaJuntar(e);
  expect(empresas).toBeGreaterThanOrEqual(2);
  const antes = livreDe(e, mae);
  const patrimonio = parteNasEmpresas(e);
  faz(e, { tipo: 'frente', acao: 'juntar' });
  expect(livreDe(e, mae) - antes).toBeCloseTo(valor, -2);
  expect(parteNasEmpresas(e) / patrimonio).toBeCloseTo(1, 6);
  expect(caixaParaJuntar(e).valor).toBe(0);
  expect(motivoParaNaoOperar(e, c, { tipo: 'frente', acao: 'juntar' })).toMatch(/caixa sobrando/);
  expect(conferirContas(e, e.historico.at(-1)!)).toEqual([]);
  expect(conferirEstado(e, c)).toEqual([]);
});

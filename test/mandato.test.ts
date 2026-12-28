import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { empresasDe } from '../src/motor/campos.ts';
import { motivoParaNaoOperar, operar, type Operacao } from '../src/motor/carteira.ts';
import { conferirContas } from '../src/motor/contas.ts';
import { metaDoGrupo } from '../src/motor/controle.ts';
import { regraDaEmpresa } from '../src/motor/empresa.ts';
import { conferirEstado } from '../src/motor/invariantes.ts';
import { lancar, novaEntrada } from '../src/motor/livro.ts';
import { mandatoDoConselho, remunerar } from '../src/motor/mandato-sisic.ts';
import { dinheiroDoMundo } from '../src/motor/moeda.ts';
import { momentoTipico } from '../src/motor/pais.ts';
import { controladaPor } from '../src/motor/societario.ts';
import type { EstadoVida, Mudanca } from '../src/motor/tipos.ts';
import { nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();
const eu = (e: EstadoVida) => e.entidades['eu']!.n;
function fazer(e: EstadoVida, op: Operacao) {
  expect(motivoParaNaoOperar(e, c, op)).toBeNull();
  operar(e, c, op);
}
/** O grupo do relato do dono: 49% da holding, que é dona do resto. */
function grupo(completo: boolean) {
  const e = nascer(c, { semente: 17, ano: 2026 });
  e.idade = 36;
  e.ano += 36;
  eu(e)['dinheiro'] = 30e6;
  e.entidades['mercado']!.n['dinheiro']! -= dinheiroDoMundo(e);
  delete e.entidades['pais']!.q['crise'];
  delete e.entidades['pais']!.q['recessao'];
  fazer(e, { tipo: 'abrir', setor: 'industria', valor: 10e6 });
  fazer(e, { tipo: 'criarHolding', valor: 9e6 });
  fazer(e, { tipo: 'paraAHolding', empresa: 'empresa', holding: 'empresa2' });
  e.entidades['empresa2']!.n['participacao'] = 0.49;
  fazer(e, { tipo: 'sisic', ativo: true, completo, parcial: !completo });
  return { e, h: e.entidades['empresa2']!, a: e.entidades['empresa']! };
}
function fechar(e: EstadoVida) {
  e.ano++;
  e.idade++;
  const i = e.historico.length;
  const reg: Mudanca[] = [];
  const h = novaEntrada(e, { tipo: 'regra', causa: 'regra', ref: 'ano', texto: '' });
  regraDaEmpresa(e, c, momentoTipico('normal'), reg);
  lancar(e, h, reg);
  for (const x of e.historico.slice(i)) expect(conferirContas(e, x)).toEqual([]);
  expect(conferirEstado(e, c)).toEqual([]);
}
/** Tira o caixa de uma empresa para fora do grupo, com o mundo fechando em zero. */
function deixarCom(e: EstadoVida, id: string, caixa: number) {
  const x = e.entidades[id]!;
  e.entidades['mercado']!.n['dinheiro']! += x.n['caixa']! - caixa;
  x.n['valor']! -= x.n['caixa']! - caixa;
  x.n['caixa'] = caixa;
}
const ata = (e: EstadoVida) => e.historico.findLast((x) => x.ref === 'sisic:ano')!;

describe('o mandato do conselho', () => {
  it('com o grupo todo na mão, recupera a maioria com o caixa das empresas e para em 51%', () => {
    const { e, h } = grupo(true);
    const bolso = eu(e)['dinheiro']!;
    fechar(e);
    expect(controladaPor(e, h)).toBe(true);
    for (let i = 0; i < 5; i++) fechar(e);
    expect(h.n['participacao']).toBeCloseTo(0.51);
    expect(eu(e)['dinheiro']).toBeGreaterThanOrEqual(bolso);
  });

  it('com a holding sem um real, a subsidiária rica paga a recompra', () => {
    const { e, h, a } = grupo(true);
    deixarCom(e, h.id, 0);
    Object.assign(a.n, { caixa: a.n['caixa']! + 8e6, valor: a.n['valor']! + 8e6, lucro: 1e6 });
    e.entidades['mercado']!.n['dinheiro']! -= 8e6;
    for (let i = 0; i < 4 && !controladaPor(e, h); i++) fechar(e);
    expect(controladaPor(e, h)).toBe(true);
  });

  it('o salário segue o lucro do grupo, não só o que as filhas mandaram para a holding', () => {
    const { e, h, a } = grupo(true);
    h.n['participacao'] = 0.51;
    deixarCom(e, a.id, a.n['caixa']! + 5e6);
    a.n['lucro'] = 1e6;
    const reg: Mudanca[] = [];
    const antes = eu(e)['dinheiro']!;
    const entrada = novaEntrada(e, { tipo: 'regra', causa: 'regra', ref: 'ano', texto: '' });
    remunerar(e, reg, h, 0, 0);
    lancar(e, entrada, reg);
    expect(eu(e)['dinheiro']! - antes).toBe(40800);
    expect(conferirContas(e, entrada)).toEqual([]);
    expect(conferirEstado(e, c)).toEqual([]);
  });

  it('com o grupo todo sem dinheiro, não compra, não mexe na sua conta e diz por quê', () => {
    const { e, h, a } = grupo(true);
    deixarCom(e, h.id, 0);
    deixarCom(e, a.id, 1000);
    const bolso = eu(e)['dinheiro']!;
    fechar(e);
    expect(h.n['participacao']).toBe(0.49);
    expect(eu(e)['dinheiro']).toBeGreaterThanOrEqual(bolso);
    expect(ata(e).texto).toMatch(/Você tem 49% de .* e não manda nela\. \S/);
    expect(ata(e).calada).toBeUndefined();
  });

  it('no mandato do dia a dia, não recompra, não abre nem compra empresa: propõe', () => {
    const { e, h } = grupo(false);
    expect(mandatoDoConselho(e)).toBe('parcial');
    expect(metaDoGrupo(e)).toBe(0);
    h.n['participacao'] = 1;
    const quantas = empresasDe(e).length;
    const falas: string[] = [];
    for (let i = 0; i < 6; i++) {
      fechar(e);
      falas.push(ata(e).texto);
    }
    expect(empresasDe(e)).toHaveLength(quantas);
    expect(falas.some((t) => t.includes('Espera por você: '))).toBe(true);
  });

  it('passa de um nível a outro e volta, sem repetir o mesmo mandato', () => {
    const { e } = grupo(false);
    expect(motivoParaNaoOperar(e, c, { tipo: 'sisic', ativo: true, parcial: true })).toBe('já é assim');
    fazer(e, { tipo: 'sisic', ativo: true, completo: true });
    expect(metaDoGrupo(e)).toBe(51);
    fazer(e, { tipo: 'sisic', ativo: true, parcial: true });
    expect(metaDoGrupo(e)).toBe(0);
    fazer(e, { tipo: 'sisic', ativo: false });
    expect(mandatoDoConselho(e)).toBe('');
  });

  it('a ata tem até três linhas, e só a última guarda os pareceres', () => {
    const { e } = grupo(true);
    for (let i = 0; i < 8; i++) fechar(e);
    const atas = e.historico.filter((x) => x.ref === 'sisic:ano');
    for (const x of atas) expect(x.texto.split('\n').length).toBeLessThanOrEqual(3);
    expect(atas.filter((x) => x.detalhe !== undefined)).toEqual([atas.at(-1)]);
  });

  it('dois anos depois, o conselho diz o que prometeu e o que aconteceu', () => {
    const { e, h } = grupo(true);
    h.n['participacao'] = 1;
    let prometeu: string[] | null = null;
    let contou = 0;
    for (let i = 0; i < 30 && contou < 2; i++) {
      const antes = e.entidades['eu']!.t['promessa_v'];
      fechar(e);
      if (antes && Number(antes.split('|')[0]) + 2 <= e.ano) {
        prometeu = antes.split('|');
        const linha = (ata(e).detalhe ?? '').split('\n').find((x) => x.startsWith('Em ' + prometeu![0] + ', o conselho gastou'));
        expect(linha).toMatch(/prometeu R\$ .* a mais por ano\. O lucro dela (subiu|caiu|ficou)/);
        contou++;
      }
    }
    expect(contou).toBe(2);
  });
});

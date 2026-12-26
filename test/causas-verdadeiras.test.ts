import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { empresasDe } from '../src/motor/campos.ts';
import { motivoParaNaoOperar, operar } from '../src/motor/carteira.ts';
import { anoDasConexoes } from '../src/motor/conexoes.ts';
import { regraDaEmpresa } from '../src/motor/empresa.ts';
import { jogadasDe } from '../src/motor/fortuna.ts';
import { ENSAIOS, RAMO_IDS } from '../src/motor/fronteiras.ts';
import { eu, pais, unidade } from '../src/motor/laboratorio.ts';
import { lancar, novaEntrada } from '../src/motor/livro.ts';
import { dinheiroDoMundo } from '../src/motor/moeda.ts';
import { momentoTipico } from '../src/motor/pais.ts';
import type { EstadoVida, Mudanca } from '../src/motor/tipos.ts';
import { nascer } from '../src/motor/vida.ts';

// O que o jogo diz que aconteceu é o que aconteceu: o preço antes de cobrar, quem deu a ordem, quanto custou cada
// compra e por que um serviço parou.
const c = carregarConteudo();

function dono(valor = 2_000_000, semente = 17): EstadoVida {
  const e = nascer(c, { semente, ano: 2026 });
  e.idade = 30;
  e.ano += 30;
  eu(e).n.dinheiro = valor * 5;
  e.entidades.mercado!.n.dinheiro! -= dinheiroDoMundo(e);
  operar(e, c, { tipo: 'abrir', setor: 'tecnologia', valor });
  return e;
}

function comPesquisa(semente: number): EstadoVida {
  const e = dono(1_000_000, semente);
  for (const p of ENSAIOS) pais(e).n['estudo_' + p.id] = p.meta;
  for (const ramo of RAMO_IDS) {
    operar(e, c, { tipo: 'horizonte', acao: 'abrir', ramo, mae: 'empresa' });
    Object.assign(unidade(e, ramo)!.n, { caixa: 400_000, valor: 500_000 });
  }
  Object.assign(pais(e).n, { rede_pais: 55, rede_liga: 40, carta_h: 2, investido_h: 80_000 });
  return e;
}

function ano(e: EstadoVida) {
  e.ano++;
  e.idade++;
  const r: Mudanca[] = [];
  const h = novaEntrada(e, { tipo: 'regra', causa: 'regra', ref: 'ano', texto: '' });
  anoDasConexoes(e, r, 0);
  lancar(e, h, r);
}

describe('o que o jogo conta é verdade', () => {
  it('o teste no bairro mostra o preço antes, e não se faz sem o dinheiro na mão', () => {
    const e = nascer(c, { semente: 5, ano: 2026, origem: { classe: 3 } });
    e.idade = 40;
    e.ano += 40;
    Object.assign(eu(e).n, { dinheiro: 60_000_000, renda_fixa: 0, acoes: 0, fii: 0, dolar: 0, cripto: 0, divida: 0 });
    const piloto = () => jogadasDe(e, c).find((j) => j.s.id === 'testar_uma_ideia')!;
    expect(piloto().preco).toBe(1_500_000);
    expect(piloto().custos.every((x) => x === 1_500_000)).toBe(true);
    eu(e).n.dinheiro = 1_000_000;
    eu(e).n.divida = 0;
    e.entidades.empresa = structuredClone(dono().entidades.empresa!);
    Object.assign(e.entidades.empresa.n, { valor: 90_000_000, participacao: 1 });
    expect(piloto().opcoes.every((o) => !o.disponivel && /na mão/.test(o.motivo ?? ''))).toBe(true);
    const antes = eu(e).n.dinheiro;
    expect(motivoParaNaoOperar(e, c, { tipo: 'jogada', id: 'testar_uma_ideia', escolha: 0 })).toBeTruthy();
    expect(eu(e).n.dinheiro).toBe(antes);
  });

  it('a pesquisa que o conselho escolheu termina como decisão do conselho, e a sua como sua', () => {
    for (const minha of [false, true]) {
      let concluiu = 0;
      for (let semente = 1; semente < 30 && !concluiu; semente++) {
        const e = comPesquisa(semente);
        operar(e, c, { tipo: 'sisic', ativo: true, completo: true });
        eu(e).t.auto_v = 'sim';
        eu(e).n.teto_h = 1e7;
        eu(e).n.oficina_v = 1;
        eu(e).n.escolha_v = minha ? 0 : 1;
        pais(e).t.medidas_v = '1';
        const inicio = e.historico.length;
        ano(e);
        const fim = e.historico.slice(inicio).find((h) => h.ref === 'oficina:1' && /reproduzido/.test(h.texto));
        if (!fim) continue;
        concluiu++;
        const refs = (fim.causas ?? []).map((id) => e.historico.find((h) => h.id === id)?.ref);
        expect(refs.includes('governanca:sisic')).toBe(!minha);
      }
      expect(concluiu).toBe(1);
    }
  });

  it('duas recompras no mesmo ano viram duas contas na ata, e não o total na primeira', () => {
    const e = dono(4_000_000);
    operar(e, c, { tipo: 'abrir', setor: 'industria', valor: 4_000_000 });
    operar(e, c, { tipo: 'sisic', ativo: true, completo: true });
    const duas = empresasDe(e).filter((x) => !x.q.holding).slice(0, 2);
    for (const x of duas) Object.assign(x.n, { participacao: 0.49, participacao_socia: 0, caixa: 40_000_000, valor: 60_000_000, lucro: 2_000_000 });
    const inicio = e.historico.length;
    const reg: Mudanca[] = [];
    e.ano++;
    e.idade++;
    const h = novaEntrada(e, { tipo: 'regra', causa: 'regra', ref: 'ano', texto: '' });
    regraDaEmpresa(e, c, momentoTipico('normal'), reg);
    lancar(e, h, reg);
    const ata = e.historico.slice(inicio).find((x) => x.ref === 'sisic:ano')!;
    const pagos = (ata.mudancas ?? []).filter((m) => m.r === 'recompra' && m.c.endsWith('.caixa'));
    expect(pagos).toHaveLength(2);
    expect(ata.texto).toContain('de ' + duas[0]!.nome);
    expect(ata.texto).toContain('de ' + duas[1]!.nome);
  });

  it('o programa do bairro diz por que parou: o prazo, o caixa, a empresa, a lei', () => {
    const parar = (mexer: (e: EstadoVida) => void) => {
      const e = comPesquisa(2);
      Object.assign(pais(e).n, { programa_v: 1, exercicio_v: 1, saude: 30 });
      mexer(e);
      const inicio = e.historico.length;
      ano(e);
      return e.historico.slice(inicio).find((h) => h.ref === 'assembleia:entrega')!.texto;
    };
    expect(parar((e) => { pais(e).n.exercicio_v = 3; })).toContain('Acabaram os três anos');
    const regime = parar((e) => { pais(e).q.regime = { v: 1, ano: e.ano, idade: 30, causa: null }; });
    expect(regime).not.toContain('três anos');
    expect(regime).toContain('eleições');
    const semCaixa = parar((e) => { unidade(e, 'cidade')!.n.caixa = 0; });
    expect(semCaixa).toContain('faltou caixa');
  });
});

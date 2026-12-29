import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { lerSave, escreverSave, saveVazio } from '../src/jogo/salvar.ts';
import { empresasDe } from '../src/motor/campos.ts';
import { motivoParaNaoOperar, operar } from '../src/motor/carteira.ts';
import { conferirContas } from '../src/motor/contas.ts';
import { fluxoDoGrupo } from '../src/motor/demonstracoes.ts';
import { apresentarStorylet } from '../src/motor/storylets.ts';
import { ENSAIOS, RAMO_IDS } from '../src/motor/fronteiras.ts';
import { continuarComoHerdeiro } from '../src/motor/herdeiro.ts';
import { anoDosHorizontes, capital, capitalDoServico, type EscolhaH } from '../src/motor/horizontes.ts';
import { conferirEstado } from '../src/motor/invariantes.ts';
import { candidatas, descobriu, eu, pais, passos, prontas, sorte, unidade } from '../src/motor/laboratorio.ts';
import { operadora } from '../src/motor/linha-noturna.ts';
import { lancar, novaEntrada } from '../src/motor/livro.ts';
import { dinheiroDoMundo } from '../src/motor/moeda.ts';
import { morrer } from '../src/motor/morte.ts';
import { foraDa, gravarEtapas } from './gravador.ts';
import { ETAPAS_DO_ANO } from '../src/motor/manifesto.ts';
import { adesao, apoioLocal, anuidade, concierge, participacao, plano } from '../src/motor/rede.ts';
import type { EstadoVida, Mudanca } from '../src/motor/tipos.ts';
import { avancarAno, escolher, nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();
function inicio(semente = 1) {
  const e = nascer(c, { semente, ano: 2026 });
  e.ano += 27;
  e.idade = 27;
  eu(e).n['dinheiro'] = 2_000_000;
  e.entidades['mercado']!.n['dinheiro']! -= dinheiroDoMundo(e);
  operar(e, c, { tipo: 'abrir', setor: 'tecnologia', valor: 1_000_000 });
  return e;
}
const h = (e: EstadoVida, op: EscolhaH) => operar(e, c, { tipo: 'horizonte', ...op });
const trava = (e: EstadoVida, op: EscolhaH) => motivoParaNaoOperar(e, c, { tipo: 'horizonte', ...op });
function rodada(e: EstadoVida) {
  e.ano++;
  e.idade++;
  const antes = e.historico.length;
  const reg: Mudanca[] = [];
  const ano = novaEntrada(e, { tipo: 'regra', causa: 'regra', ref: 'ano', texto: '' });
  anoDosHorizontes(e, c, reg);
  lancar(e, ano, reg);
  for (const x of e.historico.slice(antes)) expect(conferirContas(e, x)).toEqual([]);
  expect(conferirEstado(e, c)).toEqual([]);
}
function pesquisar(e: EstadoVida, id: string) {
  h(e, { acao: 'estudar', id });
  for (let i = 0; i < 12 && !descobriu(e, id); i++) rodada(e);
  expect(descobriu(e, id)).toBeTruthy();
}
function recarregar(e: EstadoVida) {
  const salvo = escreverSave({ ...saveVazio(), vida: e });
  return lerSave(salvo, c).vida!;
}

describe('Horizontes', () => {
  it('o ano normal avança o ensaio e não há efeito sem adesão', () => {
    const e = inicio();
    const b = structuredClone(e);
    h(e, { acao: 'estudar', id: 'tempo' });
    avancarAno(e, c);
    avancarAno(b, c);
    expect(pais(e).n['investido_h']).toBeGreaterThan(0);
    expect(pais(b).n['investido_h']).toBeUndefined();
    expect(conferirEstado(e, c)).toEqual([]);
    for (const x of e.historico) expect(conferirContas(e, x)).toEqual([]);
  });
  it('rejeita salto de etapa, preserva medições, reproduz o save e fecha os dois lados de uma assinatura', () => {
    const e = inicio();
    expect(trava(e, { acao: 'estudar', id: 'orbita' })).toBeTruthy();
    expect(trava(e, { acao: 'abrir', ramo: 'vida', mae: 'empresa' })).toBeTruthy();
    h(e, { acao: 'estudar', id: 'tempo' });
    for (let i = 0; i < 10 && !passos(e, 'tempo'); i++) rodada(e);
    h(e, { acao: 'estudar', id: '' });
    rodada(e);
    expect(passos(e, 'tempo')).toBe(1);
    pesquisar(e, 'tempo');
    h(e, { acao: 'abrir', ramo: 'vida', mae: 'empresa' });
    expect(empresasDe(e)).toHaveLength(2);
    expect(unidade(e, 'vida')!.t['dona']).toBeTruthy();
    h(e, { acao: 'plano', ramo: 'vida', nivel: 3 });
    h(e, { acao: 'rotina', estilo: 'aprender' });
    expect(trava(e, { acao: 'passeio', junto: false })).toBeTruthy();
    const saldo = eu(e).n['dinheiro']!;
    const mensalidade = anuidade(e);
    expect(concierge(e).idade).toBeGreaterThanOrEqual(24);
    const lida = recarregar(e);
    rodada(lida);
    rodada(e);
    expect(eu(e).n['dinheiro']).toBe(saldo - mensalidade);
    expect(eu(e).n).toEqual(eu(lida).n);
    h(e, { acao: 'passeio', junto: false });
    expect(trava(e, { acao: 'passeio', junto: false })).toBeTruthy();
    expect(fluxoDoGrupo(e).linhas).toContainEqual(['+ Serviços ao dono', mensalidade]);
    h(e, { acao: 'plano', ramo: 'vida', nivel: 0 });
    rodada(e);
    expect(eu(e).n['dinheiro']).toBe(saldo - mensalidade);
    expect(anuidade(e)).toBe(0);
  });
  it('não cria crédito para pagar a assinatura nem gasta a reserva ao pesquisar', () => {
    const e = inicio();
    pesquisar(e, 'tempo');
    h(e, { acao: 'abrir', ramo: 'vida', mae: 'empresa' });
    h(e, { acao: 'plano', ramo: 'vida', nivel: 2 });
    h(e, { acao: 'estudar', id: 'iris' });
    eu(e).n['dinheiro'] = 0;
    for (const x of empresasDe(e)) x.n['receita'] = 1e8;
    e.entidades['mercado']!.n['dinheiro']! -= dinheiroDoMundo(e);
    rodada(e);
    expect(plano(e, 'vida')).toBe(0);
    expect(eu(e).n['divida'] ?? 0).toBe(0);
    expect(passos(e, 'iris')).toBe(0);
  });
  it('respeita o teto, a revogação do SISIC e as cadeiras técnicas', () => {
    const e = inicio();
    expect(trava(e, { acao: 'mandato', teto: 2000 })).toBeTruthy();
    operar(e, c, { tipo: 'sisic', ativo: true });
    h(e, { acao: 'mandato', teto: 2000 });
    const risco = candidatas(e)[0]!.risco;
    h(e, { acao: 'cadeira', pasta: 'pesquisa' });
    expect(candidatas(e)[0]!.risco).toBeLessThan(risco);
    rodada(e);
    const pago = pais(e).n['investido_h']!;
    expect(pago).toBeGreaterThan(0);
    expect(pago).toBeLessThanOrEqual(2000);
    operar(e, c, { tipo: 'sisic', ativo: false });
    rodada(e);
    expect(pais(e).n['investido_h']).toBe(pago);
  });
  it('leva da primeira pergunta à estufa em órbita, com convênios que a sanção desfaz', () => {
    const e = inicio(23);
    operar(e, c, { tipo: 'sisic', ativo: true });
    h(e, { acao: 'mandato', teto: 12000 });
    for (const pasta of ['pesquisa', 'auditoria', 'cuidado'] as const) h(e, { acao: 'cadeira', pasta });
    for (let i = 0; i < 65 && prontas(e).length < ENSAIOS.length; i++) rodada(e);
    expect(prontas(e)).toHaveLength(ENSAIOS.length);
    for (const ramo of RAMO_IDS) {
      h(e, { acao: 'abrir', ramo, mae: 'empresa' });
      h(e, { acao: 'plano', ramo, nivel: 1 });
    }
    for (const local of ['pais', 'federacao'] as const) {
      for (let i = 0; i < 6 && !adesao(e, local); i++) {
        h(e, { acao: 'consulta', local });
        rodada(e);
      }
      expect(adesao(e, local)).toBeGreaterThan(0);
    }
    for (let i = 0; i < 8 && !participacao(e); i++) {
      if (adesao(e, 'pais') >= 25) h(e, { acao: 'consulta', local: 'carta' });
      rodada(e);
    }
    expect(participacao(e)).toBeGreaterThan(0);
    e.entidades['federacao']!.q['sancao'] = { v: 1, ano: e.ano, idade: e.idade, causa: null };
    rodada(e);
    expect(adesao(e, 'federacao')).toBe(0);
  });
  it('a adoção deixa uma pessoa com história e o legado científico passa sem o consentimento do dono', () => {
    const e = inicio();
    pesquisar(e, 'tempo');
    expect(trava(e, { acao: 'familia', via: 'casal', anos: 1 })).toBeTruthy();
    expect(trava(e, { acao: 'familia', via: 'assistida', anos: 2 })).toBeTruthy();
    h(e, { acao: 'familia', via: 'adocao', anos: 2 });
    h(e, { acao: 'familia', via: '', anos: 0 });
    rodada(e);
    expect(e.entidades['filho']).toBeUndefined();
    for (let i = 0; i < 8 && !e.entidades['filho']; i++) {
      h(e, { acao: 'familia', via: 'adocao', anos: 2 });
      rodada(e);
      rodada(e);
    }
    expect(eu(e).n['filhos']).toBe(1);
    expect(e.agenda.some(x => x.evento === 'filho_formatura' && x.ator === 'filho')).toBe(true);
    h(e, { acao: 'rosto' });
    morrer(e, c);
    const proxima = continuarComoHerdeiro(e, c);
    expect(descobriu(proxima, 'tempo')).toBe(true);
    expect(eu(proxima).t['rosto_h']).not.toBe('sim');
    expect(eu(proxima).t['via_h']).toBeFalsy();
  });
  it('quem paga a van é uma empresa com folga, mesmo que a da cidade esteja quebrada', () => {
    const e = inicio();
    const rica = empresasDe(e)[0]!;
    const pobre = structuredClone(rica);
    Object.assign(pobre, { id: 'empresa9' });
    pobre.t['nucleo'] = 'cidade';
    pobre.n['caixa'] = 100;
    e.entidades['empresa9'] = pobre;
    expect(operadora(e)!.id).toBe(rica.id);
    pobre.n['caixa'] = 5e6;
    expect(operadora(e)!.id).toBe('empresa9');
  });
  it('o serviço nasce com uma parte da folga da mãe, nunca abaixo do mínimo nem acima do teto', () => {
    const e = inicio();
    const x = empresasDe(e)[0]!;
    x.n['caixa'] = 0;
    expect(capitalDoServico(e, x)).toBe(capital);
    x.n['caixa'] = 1e9;
    expect(capitalDoServico(e, x)).toBe(250000);
  });
  it('a descoberta traz a pergunta no ano seguinte, e a resposta muda o apoio e guarda a causa', () => {
    const e = inicio();
    pesquisar(e, 'iris');
    const item = e.agenda.find(a => a.evento === 'quem_ensina_iris')!;
    expect(item.ano).toBe(e.ano + 1);
    expect(item.origem).toBe(e.historico.find(x => x.ref === 'descoberta:iris')!.id);
    const apoio = apoioLocal(e, 'pais');
    apresentarStorylet(e, c.porId.get('quem_ensina_iris')!, undefined, 'diretor', [item.origem!]);
    escolher(e, c, 0);
    expect(apoioLocal(e, 'pais')).toBe(apoio + 6);
    e.agenda = [];
    rodada(e);
    expect(e.agenda.some(a => a.evento === 'quem_ensina_iris')).toBe(false);
  });
  it('o conselho abre uma linha por ano sem inscrever o dono nem aceitar convênios', () => {
    const e = inicio();
    pesquisar(e, 'tempo');
    pesquisar(e, 'iris');
    operar(e, c, { tipo: 'sisic', ativo: true });
    h(e, { acao: 'incubar', permitir: true });
    rodada(e);
    expect(unidade(e, 'vida')).toBeTruthy();
    expect(unidade(e, 'fabrica')).toBeFalsy();
    rodada(e);
    expect(unidade(e, 'fabrica')!.id).toBe('empresa');
    expect(anuidade(e)).toBe(0);
    expect(adesao(e, 'pais')).toBe(0);
  });
  it('as três novas cadeiras votam no fechamento e a chegada de um filho respeita o manifesto', () => {
    const e = inicio(1);
    operar(e, c, { tipo: 'sisic', ativo: true });
    for (const pasta of ['pesquisa', 'auditoria', 'cuidado'] as const) h(e, { acao: 'cadeira', pasta });
    h(e, { acao: 'familia', via: 'adocao', anos: 2 });
    rodada(e);
    const gravado = gravarEtapas(() => avancarAno(e, c)).get('empresa')!;
    const declarados = ETAPAS_DO_ANO.find(x => x.id === 'empresa')!.escreve;
    expect(foraDa(declarados, new Set([...gravado.escreve, ...gravado.livro]))).toEqual([]);
    expect(e.historico.find(x => x.ref === 'sisic:ano')?.detalhe).toContain('de 10');
    expect(e.entidades['filho']).toBeTruthy();
    expect(conferirEstado(e, c)).toEqual([]);
  });
  it('uma falha é paga e registrada, sem dar a descoberta de graça', () => {
    const e = inicio(2);
    h(e, { acao: 'estudar', id: 'tempo' });
    while (sorte({ ...e, ano: e.ano + 1 }, 500) >= 12) { e.ano++; e.idade++; }
    rodada(e);
    expect(passos(e, 'tempo')).toBe(0);
    expect(pais(e).n['falhas_h']).toBe(1);
    expect(fluxoDoGrupo(e).saidas).toBeGreaterThan(0);
  });
});

describe('a pesquisa com máquina tem época (I-416)', () => {
  it('o conselho com verba não descobre inteligência artificial em 1967, e volta a pesquisar quando ela existe', () => {
    const gastou = (ano: number): number => {
      const e = inicio();
      operar(e, c, { tipo: 'sisic', ativo: true, completo: true });
      e.ano = ano;
      e.anoNascimento = ano - 27;
      eu(e).n['teto_h'] = 1e7;
      const reg: Mudanca[] = [];
      for (let i = 0; i < 4; i++) anoDosHorizontes(e, c, reg);
      return pais(e).n['investido_h'] ?? 0;
    };
    expect(gastou(1967)).toBe(0);
    expect(gastou(2060)).toBeGreaterThan(0);
  });
});

describe('o conselho fala quando há novidade (I-418)', () => {
  it('a ata com investimento sai na linha do tempo no máximo de quatro em quatro anos, com ou sem prestação de contas (o aperto de uma empresa fala na hora)', () => {
    const e = inicio(3);
    eu(e).n['dinheiro'] = 5e8;
    e.entidades['mercado']!.n['dinheiro']! -= dinheiroDoMundo(e);
    operar(e, c, { tipo: 'aportar', valor: 1e8 });
    operar(e, c, { tipo: 'sisic', ativo: true, completo: true });
    for (let i = 0; i < 16 && e.vivo; i++) {
      if (e.pendente) escolher(e, c, e.pendente.opcoes.findIndex((o) => o.disponivel));
      avancarAno(e, c);
    }
    const topou = e.historico.filter((h) => h.ref === 'sisic:ano' && !h.calada && /o conselho topou/.test(h.texto) && !/para não quebrar|não manda nela/.test(h.texto)).map((h) => h.ano);
    expect(topou.length).toBeGreaterThan(1);
    for (let i = 1; i < topou.length; i++) expect(topou[i]! - topou[i - 1]!).toBeGreaterThanOrEqual(4);
  });
});

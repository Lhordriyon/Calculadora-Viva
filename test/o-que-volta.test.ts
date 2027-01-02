/** A vida comum que volta (1.108, I-530 a I-532): a vaga de chefe, o ofício que explica a cena, e o testamento assinado. */
import { describe, expect, it } from 'vitest';
import { conteudo as c } from '../src/conteudo.ts';
import { chanceDeEntrar, defCarreira, largarEmprego, regraDaCarreira } from '../src/motor/carreira.ts';
import { atende, causasDe } from '../src/motor/condicoes.ts';
import { aplicarEfeitos } from '../src/motor/efeitos.ts';
import { operarTestamento } from '../src/motor/herdeiro.ts';
import { definirTexto, lancar, novaEntrada, somar } from '../src/motor/livro.ts';
import { criarPersonagem } from '../src/motor/pessoas.ts';
import type { Condicoes } from '../src/motor/esquema.ts';
import type { EstadoVida, Mudanca } from '../src/motor/tipos.ts';
import { avancarAno, escolher, nascer } from '../src/motor/vida.ts';

/** Quem trabalha de enfermeira, com um colega de verdade, no degrau antes da chefia. */
function naVespera(semente = 5): { e: EstadoVida; entrou: number } {
  const e = nascer(c, { semente, ano: 2026 });
  while (e.vivo && e.idade < 24) {
    avancarAno(e, c);
    while (e.vivo && e.pendente) escolher(e, c, e.pendente.opcoes.findIndex((o) => o.disponivel));
  }
  const eu = e.entidades['eu']!;
  for (const q of ['servidor', 'aposentado', 'cursando', 'empreendedor', 'concurseiro']) delete eu.q[q];
  // A vida desta semente pode já ter escolhido a enfermagem: aqui a seleção é a que o teste conta.
  delete eu.t['carreira'];
  const reg: Mudanca[] = [];
  const h = novaEntrada(e, { tipo: 'regra', causa: 'regra', ref: 'carreira:candidatar', texto: 'Virou enfermeira.', resumo: 'virou enfermeira' });
  definirTexto(e, reg, 'eu', 'carreira', 'enfermeiro');
  definirTexto(e, reg, 'eu', 'ocupacao', 'enfermeira');
  definirTexto(e, reg, 'eu', 'setor', 'saude');
  lancar(e, h, reg);
  eu.n['renda'] = 60_000;
  eu.n['nivel'] = 0;
  eu.n['inteligencia'] = 90;
  e.agenda = [];
  delete e.entidades['colega'];
  delete e.entidades['chefe'];
  avancarAno(e, c);
  while (e.vivo && e.pendente) escolher(e, c, e.pendente.opcoes.findIndex((o) => o.disponivel));
  Object.assign(eu.n, { nivel: 0, renda: 60_000 });
  Object.assign(eu.t, { carreira: 'enfermeiro', ocupacao: 'enfermeira', setor: 'saude' });
  e.agenda = e.agenda.filter((a) => a.evento !== 'a_cadeira_da_chefia');
  return { e, entrou: h.id };
}
const convite = (e: EstadoVida) => e.agenda.find((a) => a.evento === 'a_cadeira_da_chefia');
function ateOConvite(e: EstadoVida): void {
  for (let i = 0; i < 200 && !convite(e) && e.entidades['eu']!.n['nivel'] === 0; i++) regraDaCarreira(e, c, []);
}
const opcao = (cena: string, i: number, ramo: 'resultado' | 'sucesso' = 'resultado') => c.porId.get(cena)!.escolhas![i]![ramo]!.efeitos!;
function aplicar(e: EstadoVida, ef: object, ator?: string): Mudanca[] {
  const reg: Mudanca[] = [];
  aplicarEfeitos(e, c, ef as never, { reg, ator, origem: e.historico.at(-1)!.id, valores: {} });
  return reg;
}

describe('a vaga de chefe', () => {
  it('é uma pergunta, com a entrada no ofício de causa, e ninguém sobe por sorteio antes da resposta', () => {
    const { e, entrou } = naVespera();
    expect(e.entidades['colega']?.vivo).not.toBe(false);
    ateOConvite(e);
    expect(convite(e)).toMatchObject({ origem: entrou, ator: 'colega' });
    for (let i = 0; i < 50; i++) regraDaCarreira(e, c, []);
    expect(e.entidades['eu']!.n['nivel']).toBe(0);
    expect(e.agenda.filter((a) => a.evento === 'a_cadeira_da_chefia')).toHaveLength(1);
  });

  it('aceitar sobe o cargo e o salário; o corte de quem comia ao lado vem depois', () => {
    const { e } = naVespera();
    aplicar(e, opcao('a_cadeira_da_chefia', 0), 'colega');
    expect(e.entidades['eu']!.n['nivel']).toBe(1);
    expect(e.entidades['eu']!.n['renda']).toBeGreaterThan(60_000);
    expect(e.agenda.some((a) => a.evento === 'o_nome_na_lista' && a.ator === 'colega')).toBe(true);
  });

  it('indicar o colega faz dele a chefia: a mesma pessoa, com a memória dela, e a cena de depois é sobre ela', () => {
    const { e } = naVespera();
    const antes = e.entidades['colega']!;
    const { nome, pessoa } = antes;
    aplicar(e, opcao('a_cadeira_da_chefia', 1), 'colega');
    expect(e.entidades['chefe']).toMatchObject({ nome, pessoa });
    expect(e.entidades['colega']).toBeUndefined();
    expect(e.agenda.find((a) => a.evento === 'quem_voce_indicou')?.ator).toBe('chefe');
  });

  it('quem ficou no ofício não é promovido à chefia ali; no trabalho novo, a porta reabre e a equipe antiga fica para trás', () => {
    const { e } = naVespera();
    aplicar(e, opcao('a_cadeira_da_chefia', 2), 'colega');
    for (let i = 0; i < 200; i++) regraDaCarreira(e, c, []);
    expect(e.entidades['eu']!.n['nivel']).toBe(0);
    expect(convite(e)).toBeUndefined();
    largarEmprego(e, []);
    expect(e.entidades['eu']!.q['ficou_no_oficio']).toBeUndefined();
    expect(e.agenda.some((a) => a.evento === 'quem_aprende_com_voce')).toBe(false);
  });

  it('quem você mandou embora sai do trabalho, e o reencontro não troca essa pessoa pelo colega novo', () => {
    const { e } = naVespera();
    aplicar(e, opcao('o_nome_na_lista', 0), 'colega');
    expect(e.entidades['colega']).toBeUndefined();
    const volta = e.agenda.find((a) => a.evento === 'do_outro_lado_da_mesa');
    expect(volta).toBeDefined();
    expect(volta!.ator).toBeUndefined();
  });

  it('a chefia de cada profissão é um cargo que ela tem', () => {
    for (const d of c.mundo.carreiras) if (d.chefia !== undefined) expect(d.chefia, d.id).toBeLessThan(d.cargos.length);
    expect(defCarreira(c, 'vendedor')!.chefia).toBe(2);
  });
});

describe('o ofício explica a cena do ofício', () => {
  it('a condição que lê a profissão aponta a seleção em que se passou; a que pede "sem profissão", não', () => {
    const { e, entrou } = naVespera();
    expect(causasDe({ carreira: 'enfermeiro' }, e)).toContain(entrou);
    expect(causasDe({ 'eu.carreira': false }, e)).not.toContain(entrou);
  });
});

describe('o testamento assinado na cena', () => {
  it('vale: tudo para o filho vira o testamento da vida', () => {
    const { e } = naVespera();
    criarPersonagem(e, c, 'filho', []);
    aplicar(e, opcao('testamento', 0));
    expect(e.entidades['eu']!.t['testamento']).toBe('filho');
  });

  it('pela folha, com irmãos, o filho acha o papel; outro testamento tira o papel da gaveta', () => {
    const { e } = naVespera();
    criarPersonagem(e, c, 'filho', []);
    criarPersonagem(e, c, 'filho', []);
    const papel = () => e.agenda.filter((a) => a.evento === 'o_papel_do_cartorio');
    operarTestamento(e, { tipo: 'testamento', para: 'filho2' }, [], e.historico.at(-1)!.id);
    expect(papel()).toMatchObject([{ ator: 'filho2' }]);
    operarTestamento(e, { tipo: 'testamento', para: 'causa' }, [], e.historico.at(-1)!.id);
    expect(papel()).toHaveLength(0);
  });
});

describe('a língua de lá (I-532)', () => {
  it('sem a língua a vaga fica mais longe; aprender, ou morar onde se fala português, abre a porta', () => {
    const { e } = naVespera();
    const def = { ...defCarreira(c, 'vendedor')!, chance: 0.2 };
    const lugar = e.entidades['lugar']!;
    const eu = e.entidades['eu']!;
    const marca = { v: 1, ano: e.ano, idade: e.idade, causa: 0 };
    lugar.q['exterior'] = marca;
    delete lugar.q['fala_portugues'];
    const sem = chanceDeEntrar(e, def);
    eu.q['lingua_de_la'] = marca;
    const com = chanceDeEntrar(e, def);
    expect(com).toBeGreaterThan(sem * 1.2);
    delete eu.q['lingua_de_la'];
    lugar.q['fala_portugues'] = marca;
    expect(chanceDeEntrar(e, def)).toBeCloseTo(com, 5);
  });
});

describe('a demissão escondida do par (I-533)', () => {
  it('só cabe quando o namoro é mais velho que a demissão', () => {
    const { e } = naVespera();
    const cond = c.porId.get('o_cracha_na_mochila')!.condicoes!;
    const eu = e.entidades['eu']!;
    criarPersonagem(e, c, 'amor', []);
    const so = { 'eu.anos_parado': (cond as Record<string, unknown>)['eu.anos_parado'], marcaHa: cond.marcaHa } as Condicoes;
    const demitir = (): void => {
      const reg: Mudanca[] = [];
      const h = novaEntrada(e, { tipo: 'regra', causa: 'regra', ref: 'teste', texto: 'Perdeu o emprego.', resumo: 'perdeu o emprego' });
      somar(e, reg, 'eu', 'renda', -eu.n['renda']!);
      lancar(e, h, reg);
    };
    demitir();
    eu.q['namoro'] = { v: 1, ano: e.ano - 5, idade: e.idade - 5, causa: 0 };
    expect(atende(so, e)).toBe(true);
    eu.q['namoro'] = { v: 1, ano: e.ano, idade: e.idade, causa: 0 };
    expect(atende(so, e)).toBe(false);
    eu.q['namoro'] = { v: 1, ano: e.ano - 5, idade: e.idade - 5, causa: 0 };
    e.ano += 4;
    expect(atende(so, e)).toBe(false);
  });
});

describe('quem trabalha por conta não tem chefe (I-535)', () => {
  it('o entregador tem colega de rua e nenhum chefe; o vendedor tem os dois', () => {
    const comOficio = (oficio: string): EstadoVida => {
      const { e } = naVespera();
      const eu = e.entidades['eu']!;
      eu.t['carreira'] = oficio;
      eu.t['ocupacao'] = oficio;
      eu.n['nivel'] = 0;
      avancarAno(e, c);
      return e;
    };
    const rua = comOficio('entregador');
    expect(rua.entidades['colega']).toBeDefined();
    expect(rua.entidades['chefe']).toBeUndefined();
    expect(comOficio('vendedor').entidades['chefe']).toBeDefined();
  });
});

/** A chave de Joana (1.110, I-546 a I-549): a promessa é da pessoa, a chave é da casa, e o reencontro é o que aconteceu. */
import { describe, expect, it } from 'vitest';
import { conteudo as c } from '../src/conteudo.ts';
import { compromissosCom, compromissosDe } from '../src/motor/campos.ts';
import { largarEmprego } from '../src/motor/carreira.ts';
import { abrirCompromisso, anoDosCompromissos, atraso, cenaDoReencontro, CHAVE, NOITE, PRECO_DO_TAXI, type Saida } from '../src/motor/compromissos.ts';
import { atende } from '../src/motor/condicoes.ts';
import { quemEsperava } from '../src/motor/diretor.ts';
import { aplicarEfeitos } from '../src/motor/efeitos.ts';
import { pessoaDoTrabalho } from '../src/motor/familia.ts';
import { definirTexto, ganhar, lancar, novaEntrada } from '../src/motor/livro.ts';
import { chegar, partir } from '../src/motor/pessoas.ts';
import { apresentarStorylet, opcoesDe } from '../src/motor/storylets.ts';
import type { EstadoVida, Mudanca } from '../src/motor/tipos.ts';
import { avancarAno, escolher, nascer } from '../src/motor/vida.ts';

const cena = (id: string) => c.porId.get(id)!;
const resolve = (e: EstadoVida): void => {
  while (e.vivo && e.pendente) escolher(e, c, e.pendente.opcoes.findIndex((o) => o.disponivel));
};

/** Quem é caixa de mercado aos 25, sem carro, com a mãe por perto, um colega antigo e quem acabou de entrar. */
function naLoja(semente = 5): EstadoVida {
  const e = nascer(c, { semente, ano: 2026 });
  while (e.vivo && e.idade < 25) {
    avancarAno(e, c);
    resolve(e);
  }
  const eu = e.entidades['eu']!;
  for (const id in e.entidades) if (id.startsWith('bem') || id.startsWith('cmp')) delete e.entidades[id];
  for (const q of ['servidor', 'aposentado', 'cursando', 'empreendedor', 'concurseiro', 'mora_fora', 'tem_a_chave']) delete eu.q[q];
  delete eu.t['cargo'];
  const reg: Mudanca[] = [];
  for (const id of ['colega', 'chefe', 'aprendiz', 'amigo2', 'amigo3']) if (e.entidades[id]) partir(e, id, reg);
  const h = novaEntrada(e, { tipo: 'regra', causa: 'regra', ref: 'carreira:candidatar', texto: 'Virou caixa.', resumo: 'virou caixa' });
  definirTexto(e, reg, 'eu', 'ocupacao', '');
  definirTexto(e, reg, 'eu', 'carreira', 'caixa');
  definirTexto(e, reg, 'eu', 'ocupacao', 'caixa');
  for (const papel of ['colega', 'chefe'] as const) chegar(e, papel, pessoaDoTrabalho(e, c, papel, 'caixa'), reg);
  lancar(e, h, reg);
  eu.n['renda'] = 30_000;
  const mae = e.entidades['mae']!;
  Object.assign(mae, { vivo: true, nascimento: e.ano - 52 });
  for (const q of ['ausente', 'rompido', 'mora_longe', 'doente', 'em_repouso', 'faleceu']) delete mae.q[q];
  e.agenda = [];
  delete e.vistos[CHAVE];
  return e;
}
const passar = (e: EstadoVida): Mudanca[] => {
  const reg: Mudanca[] = [];
  anoDosCompromissos(e, c, reg);
  return reg;
};
function ateACena(e: EstadoVida): void {
  for (let i = 0; i < 200 && !e.agenda.some((a) => a.evento === CHAVE); i++) passar(e);
  expect(e.agenda.some((a) => a.evento === CHAVE)).toBe(true);
}
function aplicar(e: EstadoVida, id: string, i: number, ramo: 'resultado' | 'sucesso' | 'fracasso', ator: string): void {
  const reg: Mudanca[] = [];
  const h = novaEntrada(e, { tipo: 'evento', causa: 'escolha', ref: id, texto: '.' });
  aplicarEfeitos(e, c, cena(id).escolhas![i]![ramo]!.efeitos!, { reg, ator, origem: h.id, valores: {} } as never);
  lancar(e, h, reg);
}
const comSaber = (e: EstadoVida): void => void ganhar(e, [], 'colega', 'sabe_fechar', null);

describe('a noite do coral', () => {
  it('a conta da tela é a do motor', () => {
    const minutos: Record<Saida, number> = { taxi: -3, onibus: 7, troca: -13, troca_negada: 12, ensinar: 17 };
    for (const [saida, m] of Object.entries(minutos)) expect(atraso(saida as Saida), saida).toBe(m);
    const s = cena(CHAVE);
    for (const n of [NOITE.coral, NOITE.fechar, NOITE.onibus, NOITE.taxi]) expect(String(s.texto)).toContain(String(n));
    const [taxi, troca, ensinar, onibus] = s.escolhas!;
    expect(taxi!.texto).toContain(`R$ ${PRECO_DO_TAXI}`);
    expect(taxi!.resultado!.efeitos!.dinheiro).toBe(-PRECO_DO_TAXI);
    expect(String(taxi!.resultado!.texto)).toContain('3 minutos antes');
    expect(String(troca!.sucesso!.texto)).toContain('13 minutos antes');
    expect(String(troca!.fracasso!.texto)).toContain('12 minutos depois');
    expect(String(ensinar!.resultado!.texto)).toContain('17 minutos depois');
    expect(String(onibus!.resultado!.texto)).toContain('7 minutos depois');
  });

  it('chega a quem não tem empresa nenhuma, uma vez, com o emprego de causa', () => {
    const e = naLoja();
    expect(e.entidades['empresa']).toBeUndefined();
    ateACena(e);
    const item = e.agenda.find((a) => a.evento === CHAVE)!;
    expect(e.historico.find((h) => h.id === item.origem)?.ref).toBe('carreira:candidatar');
    expect(atende(cena(CHAVE).condicoes, e, 'colega')).toBe(true);
    for (let i = 0; i < 50; i++) passar(e);
    expect(e.agenda.filter((a) => a.evento === CHAVE)).toHaveLength(1);
  });

  it('quem não sabe fechar não está à disposição, e a tela diz por quê', () => {
    const e = naLoja();
    ateACena(e);
    delete e.entidades['colega']!.q['sabe_fechar'];
    const antes = opcoesDe(e, cena(CHAVE), 'colega')[1]!;
    expect(antes.disponivel).toBe(false);
    expect(JSON.stringify(antes)).toContain('ainda não sabe fechar');
    comSaber(e);
    expect(opcoesDe(e, cena(CHAVE), 'colega')[1]!.disponivel).toBe(true);
  });
});

describe('a promessa é da pessoa', () => {
  it('só nasce do aceite: a recusa não deixa dívida nem diz que aceitou', () => {
    const e = naLoja();
    ateACena(e);
    aplicar(e, CHAVE, 1, 'fracasso', 'colega');
    expect(compromissosDe(e)).toHaveLength(0);
    expect(String(cena(CHAVE).escolhas![1]!.fracasso!.texto)).not.toContain('aceitou');
    aplicar(e, CHAVE, 1, 'sucesso', 'colega');
    const [x] = compromissosDe(e);
    expect(x!.t).toMatchObject({ com: String(e.entidades['colega']!.pessoa), trato: 'troca', casa: expect.stringContaining('caixa@') });
    expect(x!.n['prazo']).toBe(e.ano + 1);
    expect(e.historico.some((h) => String(h.id) === x!.t['origem'])).toBe(true);
  });

  it('a outra pessoa pode recusar', () => {
    const respostas = new Set<string>();
    for (let s = 1; s < 40 && respostas.size < 2; s++) {
      const e = naLoja(5);
      ateACena(e);
      comSaber(e);
      e.entidades['colega']!.n['vinculo'] = s % 2 ? 5 : 95;
      e.entidades['colega']!.n['magoa'] = s % 2 ? 40 : 0;
      e.rng.s = s * 7919;
      apresentarStorylet(e, cena(CHAVE), 'colega', 'diretor', [], undefined, c);
      escolher(e, c, 1);
      const h = e.historico.findLast((x) => x.ref === CHAVE)!;
      const aceitou = compromissosDe(e).length === 1;
      respostas.add(aceitou ? 'sim' : 'nao');
      expect((h.resultado ?? '').includes('aceitou'), h.resultado).toBe(aceitou);
      expect(h.resposta).toBe(aceitou ? 'sim' : 'nao');
    }
    expect([...respostas].sort()).toEqual(['nao', 'sim']);
  });

  it('trocar de chefe não muda a quem se deve', () => {
    const e = naLoja();
    aplicar(e, CHAVE, 1, 'sucesso', 'colega');
    const com = compromissosDe(e)[0]!.t['com'];
    partir(e, 'chefe', []);
    chegar(e, 'chefe', pessoaDoTrabalho(e, c, 'chefe', 'caixa'), []);
    passar(e);
    expect(compromissosDe(e)[0]!.t['com']).toBe(com);
    expect(compromissosCom(e, 'chefe')).toHaveLength(0);
    expect(compromissosCom(e, 'colega')).toHaveLength(1);
  });

  it('quem se demite leva o vínculo e perde a chave: fechar a casa deixa de ser opção', () => {
    const e = naLoja();
    ateACena(e);
    aplicar(e, CHAVE, 1, 'sucesso', 'colega');
    const { pessoa, nome } = e.entidades['colega']!;
    e.entidades['colega']!.n['vinculo'] = 40;
    expect(e.entidades['eu']!.q['tem_a_chave']).toBeDefined();
    const reg: Mudanca[] = [];
    const h = novaEntrada(e, { tipo: 'acao', causa: 'escolha', ref: 'demissao', texto: 'Pediu as contas.' });
    largarEmprego(e, reg);
    lancar(e, h, reg);
    expect(e.entidades['eu']!.q['tem_a_chave']).toBeUndefined();
    e.entidades['eu']!.n['renda'] = 0;
    avancarAno(e, c);
    const novo = Object.keys(e.entidades).find((id) => e.entidades[id]!.pessoa === pessoa);
    expect(novo).toMatch(/^amigo/);
    expect(e.entidades[novo!]!.nome).toBe(nome);
    expect(compromissosCom(e, novo)).toHaveLength(1);
    const ops = opcoesDe(e, cena('a_noite_que_voce_deve'), novo);
    expect(ops[0]!.disponivel).toBe(false);
    expect(ops.some((o) => o.disponivel)).toBe(true);
  });

  it('quem chega na vaga não herda a confiança, o segredo nem a cobrança', () => {
    const e = naLoja();
    ateACena(e);
    aplicar(e, CHAVE, 1, 'sucesso', 'colega');
    const item = e.agenda.find((a) => a.evento === 'a_noite_que_voce_deve')!;
    e.entidades['colega']!.n['confianca'] = 95;
    expect(quemEsperava(e, cena(item.evento), item)).toBe('colega');
    const h = novaEntrada(e, { tipo: 'regra', causa: 'regra', ref: 'x', texto: '.' });
    const reg: Mudanca[] = [];
    partir(e, 'colega', reg);
    chegar(e, 'colega', pessoaDoTrabalho(e, c, 'colega', 'caixa'), reg);
    lancar(e, h, reg);
    const novo = e.entidades['colega']!;
    expect(novo.q['sabe_do_coral']).toBeUndefined();
    expect(novo.n['confianca'] ?? 60).toBeLessThan(95);
    expect(compromissosCom(e, 'colega')).toHaveLength(0);
    expect(quemEsperava(e, cena(item.evento), item)).toBeNull();
    passar(e);
    expect(compromissosDe(e)).toHaveLength(0);
    expect(e.agenda.some((a) => a.evento === item.evento)).toBe(false);
    expect(e.historico.at(-1)).toMatchObject({ ref: 'regra:promessa_ficou', causas: [item.origem] });
  });

  it('pagar, ou dizer que não dá, fecha a conta', () => {
    for (const i of [0, 1, 3]) {
      const e = naLoja();
      aplicar(e, CHAVE, 1, 'sucesso', 'colega');
      aplicar(e, 'a_noite_que_voce_deve', i, 'resultado', 'colega');
      expect(compromissosDe(e)).toHaveLength(0);
    }
  });
});

describe('o reencontro é o que aconteceu', () => {
  const ensinada = (): EstadoVida => {
    const e = naLoja();
    ateACena(e);
    aplicar(e, CHAVE, 2, 'resultado', 'colega');
    return e;
  };
  it('cada destino tem a cena dele, e sem ensinar ninguém aprende', () => {
    const e = ensinada();
    expect(compromissosCom(e, 'aprendiz')).toHaveLength(1);
    expect(cenaDoReencontro(e)).toBe('ninguem_ensinou');
    aplicar(e, 'a_primeira_noite_sozinha', 0, 'resultado', 'aprendiz');
    expect(compromissosDe(e)).toHaveLength(0);
    expect(cenaDoReencontro(e)).toBe('a_ordem_da_casa');
    const ela = e.entidades['aprendiz']!;
    ela.t['destino'] = 'concorrente';
    expect(cenaDoReencontro(e)).toBe('a_porta_do_outro_lado');
    ela.t['destino'] = 'longe';
    expect(cenaDoReencontro(e)).toBe('a_foto_de_uma_porta');
    ganhar(e, [], 'aprendiz', 'faleceu', null);
    expect(cenaDoReencontro(e)).toBe('a_chave_de_volta');
  });

  it('nos anos seguintes, os destinos acontecem sozinhos, e a morte troca o encontro pela chave', () => {
    const vistos = new Set<string>();
    for (let s = 1; s <= 400; s++) {
      const e = ensinada0(s);
      const item = e.agenda.find((a) => a.evento === 'ninguem_ensinou')!;
      while (e.ano < item.ano) {
        e.ano += 1;
        passar(e);
      }
      vistos.add(item.evento);
      expect(atende(cena(item.evento).condicoes, e, item.ator)).toBe(true);
      expect(cena(item.evento).ator === undefined).toBe(item.ator === undefined);
    }
    expect([...vistos].sort()).toEqual(['a_chave_de_volta', 'a_foto_de_uma_porta', 'a_ordem_da_casa', 'a_porta_do_outro_lado']);
  });
  const molde = ((): EstadoVida => {
    const e = ensinada();
    aplicar(e, 'a_primeira_noite_sozinha', 0, 'resultado', 'aprendiz');
    return e;
  })();
  const ensinada0 = (s: number): EstadoVida => {
    const e = structuredClone(molde);
    e.rng.s = s * 104729;
    return e;
  };

  it('quem não soube do motivo não fala dele', () => {
    const e = structuredClone(molde);
    const fala = (id: string): string => {
      const s = cena(id);
      return s.trechos!['canta']!.find((t) => atende(t.se, e, 'aprendiz'))!.texto as string;
    };
    for (const id of ['a_ordem_da_casa', 'a_porta_do_outro_lado', 'a_foto_de_uma_porta']) expect(fala(id), id).not.toMatch(/coral|canta/);
    ganhar(e, [], 'aprendiz', 'sabe_do_coral', null);
    for (const id of ['a_ordem_da_casa', 'a_porta_do_outro_lado', 'a_foto_de_uma_porta']) expect(fala(id), id).toMatch(/coral|canta/);
  });

  it('quem vira da sua vida é a mesma pessoa, no lugar de amigo', () => {
    const e = structuredClone(molde);
    const { pessoa } = e.entidades['aprendiz']!;
    aplicar(e, 'a_ordem_da_casa', 0, 'resultado', 'aprendiz');
    expect(e.entidades['aprendiz']).toBeUndefined();
    expect(['amigo', 'amigo2', 'amigo3'].some((id) => e.entidades[id]?.pessoa === pessoa)).toBe(true);
  });
});

it('a promessa vencida sai da conta em silêncio só quando a pessoa ainda está por perto', () => {
  const e = naLoja();
  abrirCompromisso(e, [], 'troca', 'colega', 1, e.historico.at(-1)!.id);
  e.ano += 5;
  passar(e);
  expect(compromissosDe(e)).toHaveLength(0);
});

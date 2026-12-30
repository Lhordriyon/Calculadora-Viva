/** O cuidado tem conta e tem fim, a casa de repouso fica no estado, o sonho perdido não volta como novidade, e o plano dos outros se explica (I-351 a I-360). */
import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { mesaDePlanos } from '../src/motor/ambicoes.ts';
import { ler } from '../src/motor/campos.ts';
import { lancar, novaEntrada } from '../src/motor/livro.ts';
import { custoDeCuidar, morrerPersonagem } from '../src/motor/pessoas.ts';
import { decidir } from '../src/motor/robos.ts';
import { criarRng } from '../src/motor/rng.ts';
import { apresentarStorylet, atoresPossiveis, opcoesDe } from '../src/motor/storylets.ts';
import type { Entidade, Entrada, EstadoVida, Mudanca } from '../src/motor/tipos.ts';
import { avancarAno, escolher, nascer } from '../src/motor/vida.ts';
import { chipsDe, chipsDoBalanco } from '../src/ui/formato.ts';

const c = carregarConteudo();
const cena = (id: string) => c.porId.get(id)!;

function ate(semente: number, idade: number): EstadoVida {
  const e = nascer(c, { semente, ano: 2026 });
  const r = criarRng(semente);
  while (e.vivo && e.idade < idade) {
    avancarAno(e, c);
    while (e.vivo && e.pendente) escolher(e, c, decidir('cautelosa', e, c, r));
  }
  e.pendente = null;
  return e;
}

/** Quem joga aos 50, com a mãe de 80 sozinha. */
function comMae(): EstadoVida {
  for (let s = 1; s < 80; s++) {
    const e = ate(s, 50);
    const mae = e.entidades['mae'];
    if (!e.vivo || !mae || mae.vivo === false) continue;
    Object.assign(mae.n, { vinculo: 75, saude: 60, magoa: 0, sem_contato: 0 });
    mae.nascimento = e.ano - 80;
    mae.q = {};
    e.agenda = [];
    return e;
  }
  throw new Error('nenhuma vida serviu');
}

function responder(e: EstadoVida, id: string, ator: string, texto: RegExp): Entrada {
  apresentarStorylet(e, cena(id), ator, 'diretor', [], undefined, c);
  const i = e.pendente!.opcoes.findIndex((o) => texto.test(o.texto));
  expect(i, `${id}: ${e.pendente!.opcoes.map((o) => o.texto).join(' | ')}`).toBeGreaterThanOrEqual(0);
  escolher(e, c, i);
  return e.historico.at(-1)!;
}

describe('cuidar de quem envelhece', () => {
  it('a cuidadora sai da conta do ano quando a pessoa morre, e sem virar ficha no velório', () => {
    const e = comMae();
    const antes = e.entidades['eu']!.n['custo'] ?? 0;
    responder(e, 'mae_quer_morar_junto', 'mae', /cuidadora/);
    const paga = custoDeCuidar(e, 'mae');
    expect(paga).toBeGreaterThan(1000);
    expect(e.entidades['eu']!.n['custo']).toBeCloseTo(antes + paga, 0);
    const morte = novaEntrada(e, { tipo: 'npc', causa: 'regra', ref: 'regra:faleceu', ator: 'mae', texto: 'Sua mãe morreu.' });
    const reg: Mudanca[] = [];
    morrerPersonagem(e, 'mae', reg, morte.id);
    lancar(e, morte, reg);
    expect(e.entidades['eu']!.n['custo']).toBeCloseTo(antes, 0);
    expect(chipsDe(morte, () => 'Ana').some((x) => x.texto.startsWith('gastos'))).toBe(false);
  });

  it('a casa de repouso fica no estado: ela não mora mais sozinha, não aparece na sua cozinha, e o velório lembra', () => {
    const e = comMae();
    responder(e, 'mae_quer_morar_junto', 'mae', /casa de repouso/);
    const mae = e.entidades['mae']!;
    expect(mae.q['em_repouso']?.v).toBe(1);
    expect(ler(e, 'mae', 'sozinho')).toBe(false);
    const daCozinha = c.storylets.find((s) => s.perto && !s.apenasAgendado && s.ator?.includes('mae'))!;
    expect(atoresPossiveis(daCozinha, e)).not.toContain('mae');
    mae.vivo = false;
    mae.q['faleceu'] = { v: 1, ano: e.ano, idade: e.idade, causa: null };
    if (e.entidades['pai']) e.entidades['pai'].vivo = false;
    apresentarStorylet(e, cena('luto_de_quem_te_criou'), 'mae', 'diretor', [], undefined, c);
    expect(e.pendente!.texto).toMatch(/casa de repouso/);
  });

  it('quem vem morar com você deixa de morar longe', () => {
    const e = comMae();
    e.entidades['mae']!.q['mora_longe'] = { v: 1, ano: e.ano, idade: e.idade, causa: null };
    responder(e, 'mae_quer_morar_junto', 'mae', /morar com você/);
    expect(e.entidades['mae']!.q['mora_longe']).toBeUndefined();
  });
});

describe('o sonho que não veio', () => {
  it('não é oferecido de novo como novidade', () => {
    const e = ate(3, 40);
    const ofereceu = () => opcoesDe(e, cena('o_sonho_que_ficou'), undefined).find((o) => /lugar no mundo/.test(o.texto))!;
    for (const q of ['sitio', 'casa_de_praia', 'fazenda', 'projeto_lugar_no_mundo']) delete e.entidades['eu']!.q[q];
    expect(ofereceu().fora).toBeFalsy();
    lancar(e, novaEntrada(e, { tipo: 'regra', causa: 'regra', ref: 'regra:projeto_perdido', instancia: 'projeto:lugar_no_mundo#vencido', texto: 'A escritura não veio.' }), []);
    expect(ofereceu().disponivel).toBe(false);
    expect(ofereceu().fora).toBe(true);
  });
});

describe('o plano dos outros', () => {
  it('quem não viu o começo lê o que a pessoa queria; quem viu lê o porquê; e o conseguido não se repete', () => {
    let semComeco = 0;
    let comComeco = 0;
    for (let s = 1; s <= 12; s++) {
      const e = ate(s, 70);
      const feitos = new Set<string>();
      for (const h of e.historico) {
        if (h.ref !== 'regra:plano_deu' && h.ref !== 'regra:plano_nao') continue;
        const quer = c.frentes.planos.find((p) => h.resumo?.endsWith(p.quer))!;
        const comeco = e.historico.findLast((x) => x.id < h.id && x.ref === 'regra:plano_comeca' && x.ator === h.ator);
        if (!comeco || comeco.calada) {
          semComeco++;
          // O que a pessoa queria vem sempre dito, em seis jeitos (I-488).
          expect(h.texto).toContain(`${quer.quer}.`);
        } else {
          comComeco++;
          expect(h.causas?.length).toBeGreaterThan(0);
        }
        const chave = `${h.ator}:${e.entidades[h.ator!]?.nascimento}:${quer.id}`;
        if (h.ref === 'regra:plano_deu' && !['corpo', 'poupar', 'perdoar', 'trilha'].includes(quer.id) && /^(mae|pai|irmao)/.test(h.ator!)) {
          expect(feitos.has(chave), `semente ${s}: ${chave}`).toBe(false);
          feitos.add(chave);
        }
      }
    }
    expect(semComeco).toBeGreaterThan(10);
    expect(comComeco).toBeGreaterThan(3);
  }, 120_000);

  it('quem tentou e não conseguiu espera antes de tentar outra vez', () => {
    const e = ate(5, 40);
    const irmao = { ...(e.entidades['eu'] as Entidade), id: 'irmao', nome: 'Caio', tipo: 'pessoa' as const, vivo: true, nascimento: e.ano - 38, q: {}, n: { vinculo: 60, saude: 80, dinheiro: 0 }, t: { traco: 'piadista' } } as Entidade;
    e.entidades['irmao'] = irmao;
    expect(mesaDePlanos(e, c, irmao).map((p) => p.id)).toContain('musica');
    lancar(e, novaEntrada(e, { tipo: 'npc', causa: 'regra', ref: 'regra:plano_nao', ator: 'irmao', texto: 'A banda acabou.', resumo: 'seu irmão Caio tentou e não conseguiu gravar um disco' }), []);
    expect(mesaDePlanos(e, c, irmao).map((p) => p.id)).not.toContain('musica');
    e.ano += 13;
    expect(mesaDePlanos(e, c, irmao).map((p) => p.id)).toContain('musica');
  });
});

describe('as contas do ano', () => {
  it('dizem o que é gasto da idade e mostram primeiro a parte que mais pesou', () => {
    const regra: Entrada = { id: 1, idade: 66, ano: 2092, tipo: 'regra', causa: 'regra', ref: 'ano', texto: '', mudancas: [
      { c: 'eu.dinheiro', d: 54690, r: 'aposentadoria' }, { c: 'eu.dinheiro', d: -61000, r: 'padrao' }, { c: 'eu.dinheiro', d: -56000, r: 'velhice' }, { c: 'eu.acoes', d: 123000, r: 'cotacao' },
    ] };
    const chips = chipsDoBalanco(regra, 1).map((x) => x.texto);
    expect(chips.some((x) => x.startsWith('remédios e cuidados −'))).toBe(true);
    expect(chips.findIndex((x) => x.startsWith('investimentos'))).toBeLessThan(chips.findIndex((x) => x.startsWith('remédios')));
  });
});

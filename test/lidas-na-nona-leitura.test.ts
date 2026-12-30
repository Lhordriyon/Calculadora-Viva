/** O que a nona vida lida inteira mostrou (I-512): o amor da velhice é uma pessoa, a dívida acaba e o INSS paga o que promete. */
import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { atende } from '../src/motor/condicoes.ts';
import { definirNumero, definirTexto, ganhar, lancar, novaEntrada, perder } from '../src/motor/livro.ts';
import { abrirPromissoria, pagarPromissoria } from '../src/motor/promissorias.ts';
import { morrerPersonagem } from '../src/motor/pessoas.ts';
import { apresentarStorylet } from '../src/motor/storylets.ts';
import type { EstadoVida, Mudanca } from '../src/motor/tipos.ts';
import { avancarAno, escolher, nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();
const comIdade = (semente: number, idade: number): EstadoVida => {
  for (let s = semente; ; s += 101) {
    const e = nascer(c, { semente: s, ano: 2026 });
    while (e.vivo && e.idade < idade) {
      avancarAno(e, c);
      while (e.vivo && e.pendente) escolher(e, c, e.pendente.opcoes.findIndex((o) => o.disponivel));
    }
    if (e.vivo) return e;
  }
};
const viver = (e: EstadoVida, id: string, opcao: number, ator?: string): void => {
  apresentarStorylet(e, c.porId.get(id)!, ator, 'diretor', []);
  escolher(e, c, opcao);
};
const semPar = (e: EstadoVida): void => {
  const reg: Mudanca[] = [];
  if (e.entidades['amor'] && e.entidades['amor'].vivo !== false) morrerPersonagem(e, 'amor', reg, 0);
  for (const q of ['namoro', 'casado', 'viuvo', 'amor_tardio']) perder(e, reg, 'eu', q);
};

describe('o amor da velhice', () => {
  it('é uma pessoa, com nome: a casa não fica em silêncio e ninguém chega por cima', () => {
    const e = comIdade(3, 68);
    semPar(e);
    viver(e, 'alguem_no_baile', 0);
    const amor = e.entidades['amor']!;
    expect(amor.vivo).toBe(true);
    expect(JSON.stringify(e.historico.at(-1))).toContain(amor.nome);
    expect(e.entidades['eu']!.q['namoro']).toBeDefined();
    expect(atende(c.porId.get('a_casa_em_silencio')!.condicoes, e)).toBe(false);
    expect(atende(c.porId.get('namoro')!.condicoes, e)).toBe(false);
    expect(atende(c.porId.get('a_escova_a_mais')!.condicoes, e)).toBe(true);
  });
  it('acaba com a pessoa', () => {
    const e = comIdade(3, 68);
    semPar(e);
    viver(e, 'alguem_no_baile', 0);
    morrerPersonagem(e, 'amor', [], e.historico.at(-1)!.id);
    expect(e.entidades['eu']!.q['amor_tardio']).toBeUndefined();
  });
});

describe('o que se promete é o que se paga', () => {
  it('a última parcela do empréstimo em família fecha a conta', () => {
    for (const valor of [5000, 81_000, 12_350, 33_333]) {
      for (const anos of [3, 4, 7]) {
        const e = comIdade(5, 25);
        const mae = ['mae', 'pai', 'avo'].find((x) => e.entidades[x] && e.entidades[x]!.vivo !== false)!;
        const reg: Mudanca[] = [];
        const ct = abrirPromissoria(e, reg, mae, 'eu', valor, anos, 0)!;
        for (let i = 0; i < anos; i++) pagarPromissoria(e, reg, ct, Math.min(ct.n['saldo']!, ct.n['parcela']!));
        expect(ct.n['saldo'] ?? 0, `${valor} em ${anos}`).toBeLessThan(0.5);
      }
    }
  });
  it('o balcão do INSS paga o valor escrito no botão', () => {
    const e = comIdade(7, 66);
    const reg: Mudanca[] = [];
    perder(e, reg, 'eu', 'aposentado');
    lancar(e, { ...novaEntrada(e, { tipo: 'regra', causa: 'regra', ref: 'teste', texto: '' }), calada: true }, reg);
    const reg2: Mudanca[] = [];
    definirNumero(e, reg2, 'eu', 'renda', 300_000);
    lancar(e, { ...novaEntrada(e, { tipo: 'regra', causa: 'regra', ref: 'teste', texto: '' }), calada: true }, reg2);
    definirNumero(e, reg2, 'eu', 'renda', 0);
    apresentarStorylet(e, c.porId.get('o_balcao_do_inss')!, undefined, 'diretor', []);
    const botao = e.pendente!.opcoes[0]!.texto;
    escolher(e, c, 0);
    const mes = e.entidades['eu']!.n['renda']! / 12;
    const escrito = Number(/R\$ ([\d.,]+)/.exec(botao)![1]!.replace('.', '').replace(',', '.')) * (botao.includes(' mil') ? 1000 : 1);
    expect(Math.abs(mes - escrito)).toBeLessThan(escrito * 0.06 + 1);
  });
  it('quem tem o dinheiro aplicado não ouve que a dívida virou bola de neve', () => {
    const e = comIdade(5, 40);
    const eu = e.entidades['eu']!;
    eu.n['dinheiro'] = 500_000;
    eu.n['divida'] = 39_000;
    expect(atende(c.porId.get('renegociar_divida')!.condicoes, e)).toBe(false);
    eu.n['dinheiro'] = 1000;
    for (const k of Object.keys(eu.n)) if (k.startsWith('inv_')) eu.n[k] = 0;
    if ((eu.n['investimentos'] ?? 0) > 0) eu.n['investimentos'] = 0;
    expect(atende(c.porId.get('renegociar_divida')!.condicoes, e)).toBe(true);
  });
});

describe('quem já exerceu o que estudou', () => {
  it('não recebe, aos 43, a proposta de quem acabou de se formar', () => {
    const e = comIdade(13, 30);
    const eu = e.entidades['eu']!;
    const reg: Mudanca[] = [];
    for (const q of ['servidor', 'empreendedor', 'socio', 'herdeiro_negocio', 'aposentado', 'influencer', 'profissional', 'concurseiro', 'cursando']) perder(e, reg, 'eu', q);
    ganhar(e, reg, 'eu', 'formado', null);
    definirTexto(e, reg, 'eu', 'curso', 'engenharia');
    definirTexto(e, reg, 'eu', 'carreira', '');
    definirNumero(e, reg, 'eu', 'renda', 0);
    e.historico = e.historico.map((h) => ({ ...h, mudancas: (h.mudancas ?? []).filter((m) => m.c !== 'eu.carreira') }));
    const proposta = c.porId.get('emprego_engenharia')!;
    expect(atende(proposta.condicoes, e)).toBe(true);
    const trabalhou: Mudanca[] = [];
    definirTexto(e, trabalhou, 'eu', 'carreira', 'engenheiro');
    definirTexto(e, trabalhou, 'eu', 'carreira', '');
    lancar(e, { ...novaEntrada(e, { tipo: 'regra', causa: 'regra', ref: 'teste', texto: '' }), calada: true }, trabalhou);
    expect(eu.t['carreira'] ?? '').toBe('');
    expect(atende(proposta.condicoes, e)).toBe(false);
  });
});

describe('a briga dos dois', () => {
  it('conta que o irmão de longe veio, antes de pôr ele à mesa', () => {
    const e = comIdade(17, 40);
    const mae = e.entidades['mae']!;
    mae.vivo = true;
    delete mae.q['mora_longe'];
    const longe = Object.keys(e.entidades).find((x) => x !== 'mae' && x !== 'eu' && e.entidades[x]!.tipo === 'pessoa' && e.entidades[x]!.vivo !== false)!;
    e.entidades[longe]!.q['mora_longe'] = { v: 1, ano: e.ano, idade: e.idade, causa: null };
    e.entidades[longe]!.t['cidade'] = 'Georgetown';
    apresentarStorylet(e, c.porId.get('o_dinheiro_entre_eles')!, 'mae', 'npc', [], longe, c);
    expect(e.pendente!.texto).toContain('Georgetown');
    expect(e.pendente!.texto).not.toContain('{');
  });
});

describe('o remorso', () => {
  it('de quem passou vinte anos sem ligar para a mãe pesa mais que a morte do chefe', () => {
    const e = comIdade(19, 45);
    const mae = e.entidades['mae']!;
    mae.vivo = true;
    delete mae.q['ausente'];
    delete mae.q['rompido'];
    mae.n['vinculo'] = 2;
    mae.n['magoa'] = 0;
    mae.n['sem_contato'] = 20;
    const reg: Mudanca[] = [];
    e.entidades['eu']!.n['felicidade'] = 70;
    morrerPersonagem(e, 'mae', reg, 0);
    expect(-reg.filter((m) => m.c === 'eu.felicidade').reduce((s, m) => s + (m.d ?? 0), 0)).toBeGreaterThan(8);
    expect(e.entidades['eu']!.q['remorso']).toBeDefined();
  });
});

describe('a rua com o nome da avó', () => {
  it('conta a oferta do colega, em vez de pôr o seu nome no lugar da frase', () => {
    const e = comIdade(11, 45);
    apresentarStorylet(e, c.porId.get('a_rua_com_o_nome_da_avo')!, undefined, 'diretor', []);
    expect(e.pendente!.texto).toContain('ofereceu o voto');
  });
});

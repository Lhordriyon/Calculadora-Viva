/** O que a leitura de vidas inteiras no navegador achou, preso aqui para não voltar (I-321, I-328 a I-336). */
import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { cabeAVista } from '../src/motor/bolso.ts';
import { lerCaminho, naArea } from '../src/motor/campos.ts';
import { operarCarreira, trabalhoDeQuemHerda, viveDoNegocio } from '../src/motor/carreira.ts';
import { atende } from '../src/motor/condicoes.ts';
import { OFICIOS_COM_DIPLOMA, OFICIOS_POR_CONTA, PRIMEIRO_OFICIO } from '../src/motor/constantes.ts';
import { escolherDoAno } from '../src/motor/diretor.ts';
import { nomeDaEmpresa } from '../src/motor/empresa.ts';
import { continuarComoHerdeiro, herdeiroPossivel } from '../src/motor/herdeiro.ts';
import { inedito } from '../src/motor/inedito.ts';
import { ganhar, lancar, novaEntrada } from '../src/motor/livro.ts';
import { IDADE_APOSENTADORIA } from '../src/motor/regras.ts';
import { decidir } from '../src/motor/robos.ts';
import { criarRng } from '../src/motor/rng.ts';
import type { EstadoVida, Mudanca } from '../src/motor/tipos.ts';
import { avancarAno, escolher, nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();

function ate(semente: number, idade: number): EstadoVida {
  const e = nascer(c, { semente, ano: 2026 });
  const r = criarRng(semente);
  while (e.vivo && e.idade < idade) {
    avancarAno(e, c);
    while (e.vivo && e.pendente) escolher(e, c, decidir('cautelosa', e, c, r));
  }
  return e;
}

/** Alguém de 27 anos com trabalho, sem cargo de poder nem negócio. */
function comTrabalho(carreira: string, setor: string, renda = 40_000): EstadoVida {
  const e = ate(3, 27);
  const eu = e.entidades['eu']!;
  for (const m of ['empreendedor', 'socio', 'herdeiro_negocio', 'servidor', 'aposentado', 'influencer', 'profissional', 'concurseiro', 'formado', 'cursando']) delete eu.q[m];
  Object.assign(eu.t, { carreira, setor, cargo: '', ocupacao: carreira });
  eu.n['renda'] = renda;
  e.pendente = null;
  return e;
}

const formar = (e: EstadoVida, curso: string): void => {
  e.entidades['eu']!.q['formado'] = { v: 1, ano: e.ano, idade: e.idade, causa: null };
  e.entidades['eu']!.t['curso'] = curso;
};

describe('o diploma e o trabalho', () => {
  it('as listas de ofícios batem com as profissões do mundo', () => {
    const pedem = c.mundo.carreiras.filter((d) => (d.requisitos?.marcas ?? []).includes('formado')).map((d) => d.id);
    expect([...OFICIOS_COM_DIPLOMA].sort()).toEqual(pedem.sort());
    const todas = new Set(c.mundo.carreiras.map((d) => d.id));
    for (const id of [...OFICIOS_POR_CONTA, ...Object.values(PRIMEIRO_OFICIO).flat()]) expect(todas.has(id), id).toBe(true);
  });

  it('quem se forma com emprego de fora da área decide o que fazer com o diploma, mesmo com a agenda cheia', () => {
    const e = comTrabalho('telemarketing', 'servicos');
    formar(e, 'negocios');
    expect(naArea(e.entidades['eu']!)).toBe(false);
    e.agenda = [{ evento: 'o_dono_da_venda', ano: e.ano, origem: null }, { evento: 'a_vela_de_proposito', ano: e.ano, origem: null }] as EstadoVida['agenda'];
    e.vistos = Object.fromEntries(Object.entries(e.vistos).filter(([k]) => !k.startsWith('emprego_') && k !== 'o_diploma_e_o_cracha'));
    expect(escolherDoAno(e, c, undefined, [])?.s.id).toBe('o_diploma_e_o_cracha');
  });

  it('começar na área dá uma profissão do curso', () => {
    const cena = c.porId.get('o_diploma_e_o_cracha')!;
    for (const curso of Object.keys(PRIMEIRO_OFICIO)) {
      const e = comTrabalho('telemarketing', 'servicos');
      formar(e, curso);
      expect(atende(cena.condicoes, e), curso).toBe(true);
      e.pendente = { storylet: cena.id, instancia: cena.id, causa: 'diretor', texto: '', causas: [], opcoes: cena.escolhas!.map((x, i) => ({ indice: i, texto: x.texto, disponivel: true })) } as unknown as NonNullable<EstadoVida['pendente']>;
      escolher(e, c, 0);
      expect(PRIMEIRO_OFICIO[curso], curso).toContain(e.entidades['eu']!.t['carreira']);
      expect(naArea(e.entidades['eu']!), curso).toBe(true);
      expect(atende(cena.condicoes, e), curso).toBe(false);
    }
  });
});

describe('quem tem chefe', () => {
  it('o dono, quem trabalha por conta e o aposentado não têm', () => {
    const assalariado = comTrabalho('vendedor', 'comercio');
    expect(lerCaminho(assalariado, 'eu.tem_chefe')).toBe(1);
    const porConta = comTrabalho('entregador', 'transporte');
    expect(lerCaminho(porConta, 'eu.tem_chefe')).toBe(0);
    const dono = comTrabalho('', 'comercio');
    ganhar(dono, [], 'eu', 'empreendedor', null);
    expect(viveDoNegocio(dono)).toBe(true);
    expect(lerCaminho(dono, 'eu.tem_chefe')).toBe(0);
    ganhar(assalariado, [], 'eu', 'aposentado', null);
    expect(lerCaminho(assalariado, 'eu.tem_chefe')).toBe(0);
  });

  it('a cena que fala do seu chefe, da sua filial ou da firma em que você trabalha só chega a quem tem um', () => {
    const fala = /\b[Ss]eu chefe\b|\bsua filial\b|(onde|em que) você trabalha|[Cc]hegou chefe novo|\bO chefe\b/;
    // O chefe da estação, o do estágio e o de outra pessoa são outros chefes.
    const outros = new Set(['o_recado_da_estacao', 'a_vaga_na_sua_area']);
    const soltas = c.storylets
      .filter((s) => s.tipo !== 'npc' && !s.apenasAgendado && !outros.has(s.id))
      .filter((s) => fala.test([s.texto, ...Object.values(s.trechos ?? {}).flat().filter((t) => !JSON.stringify(t.se ?? {}).includes('tem_chefe')).map((t) => t.texto)].join(' ')))
      .filter((s) => !s.ator && !JSON.stringify(s.condicoes ?? {}).match(/tem_chefe|"carreira"|cursando/));
    expect(soltas.map((s) => s.id)).toEqual([]);
  });

  it('a frase que supõe um trabalho, em cena, opção ou desfecho, só chega a quem tem um (I-437)', () => {
    const fala = /(depois|no caminho|na porta|no meio|no intervalo|no grupo|voltou para o|deixou o|briga no|desmaiar no|não usa no) d?o? ?trabalho|chefe perguntando|(uma pessoa|alguém) do seu trabalho|[Vv]oltar ao trabalho|herói\{\|na\} da firma/;
    const seguro = /renda|tem_chefe|"carreira"|clt|profissional|empreendedor|empresa/;
    const frases = (o: unknown, preso: boolean): string[] => {
      if (typeof o === 'string') return !preso && fala.test(o) ? [o] : [];
      if (Array.isArray(o)) return o.flatMap((x) => frases(x, preso));
      if (!o || typeof o !== 'object') return [];
      const { se, condicoes, ...resto } = o as Record<string, unknown>;
      return frases(Object.values(resto), preso || seguro.test(JSON.stringify([se ?? {}, condicoes ?? {}])));
    };
    const soltas = c.storylets.filter((s) => !s.apenasAgendado && !s.ator?.some((a) => a === 'colega' || a === 'chefe')).flatMap((s) => frases(s, false).map((f) => `${s.id}: ${f.slice(0, 90)}`));
    expect(soltas).toEqual([]);
  });
});

describe('o trabalho de quem herda', () => {
  it('é uma profissão do jogo, com o salário dela, e depois da idade, a aposentadoria', () => {
    let vistos = 0;
    for (let s = 1; s <= 30 && vistos < 8; s++) {
      const e = ate(s, 200);
      if (!herdeiroPossivel(e, c)) continue;
      const h = continuarComoHerdeiro(e, c);
      const eu = h.entidades['eu']!;
      if (h.idade < 22 || eu.t['cargo']) continue;
      vistos++;
      if (h.idade >= IDADE_APOSENTADORIA) expect(eu.q['aposentado'], `semente ${s}`).toBeDefined();
      else if (!viveDoNegocio(h)) expect(c.mundo.carreiras.map((d) => d.id), `semente ${s}`).toContain(eu.t['carreira']);
    }
    expect(vistos).toBeGreaterThan(3);
  });

  it('a família rica não vira cargo de rico: o salário é o da profissão', () => {
    const e = comTrabalho('', '');
    const reg: Mudanca[] = [];
    trabalhoDeQuemHerda(e, c, reg, 5_000_000, 1);
    expect(e.entidades['eu']!.n['renda']!).toBeLessThan(1_500_000);
    expect(OFICIOS_POR_CONTA.has(e.entidades['eu']!.t['carreira']!)).toBe(false);
  });

  it('o emprego da folha Carreira assina a carteira; o por conta, não', () => {
    for (const [id, assina] of [['garcom', true], ['entregador', false]] as const) {
      const e = comTrabalho('', '');
      delete e.entidades['eu']!.q['clt'];
      for (let i = 0; i < 60 && e.entidades['eu']!.t['carreira'] !== id; i++) operarCarreira(e, c, { tipo: 'candidatar', carreira: id }, [], 1);
      expect(e.entidades['eu']!.t['carreira']).toBe(id);
      expect(Boolean(e.entidades['eu']!.q['clt'])).toBe(assina);
    }
  });
});

describe('o que a linha do tempo conta', () => {
  it('a frase já lida, no texto ou no desfecho, dá a vez à que falta', () => {
    const e = nascer(c, { semente: 5, ano: 2026 });
    const frases = ['A empresa congelou as vagas ontem.', 'Prometeram ligar na segunda-feira.', 'O crachá ficou na gaveta da cozinha.'];
    const uma = novaEntrada(e, { tipo: 'evento', causa: 'diretor', texto: frases[0]! });
    uma.resultado = `${frases[1]!} R$ 300 voltaram.`;
    lancar(e, uma, []);
    let vez = 0;
    expect(inedito(e, () => frases[vez++ % 3]!)).toBe(frases[2]);
  });

  it('o negócio de outra pessoa não leva o nome de quem joga', () => {
    const e = nascer(c, { semente: 5, ano: 2026 });
    const nome = e.entidades['eu']!.nome!;
    for (const setor of c.setores.values()) for (let i = 0; i < 20; i++) expect(nomeDaEmpresa(e, setor, 'Zanetti')).not.toContain(` ${nome}`);
  });

  it('um cigarro largado aos 17 não mata aos 61', () => {
    const pulmao = c.mortes.find((m) => m.causa.includes('pulmonares'))!;
    const e = comTrabalho('vendedor', 'comercio');
    delete e.entidades['eu']!.q['fumante'];
    ganhar(e, [], 'eu', 'ex_fumante', null);
    expect(atende(pulmao.condicoes, e)).toBe(false);
    e.entidades['eu']!.q['fumante'] = { v: 1, ano: e.ano - 12, idade: e.idade - 12, causa: null };
    expect(atende(pulmao.condicoes, e)).toBe(true);
  });

  it('o gasto grande sai da conta de quem tem folga, e vira parcela de quem não tem', () => {
    const e = comTrabalho('vendedor', 'comercio');
    const eu = e.entidades['eu']!;
    for (const x of ['renda_fixa', 'acoes', 'fii', 'dolar', 'cripto']) eu.n[x] = 0;
    eu.n['dinheiro'] = 80_000;
    expect(cabeAVista(e, 35_000)).toBe(true);
    eu.n['dinheiro'] = 50_000;
    expect(cabeAVista(e, 35_000)).toBe(false);
  });

  it('a avó de quem é criança se vê na mesa dos pais', () => {
    let contadas = 0;
    for (let s = 1; s <= 40; s++) {
      const e = ate(s, 14);
      const avo = e.entidades['avo'];
      if (!e.vivo || !avo || avo.vivo === false || avo.q['ausente'] || avo.q['rompido']) continue;
      if (!['mae', 'pai'].some((x) => e.entidades[x]?.vivo && !e.entidades[x]!.q['ausente'])) continue;
      contadas++;
      expect(avo.n['sem_contato'] ?? 0, `semente ${s}`).toBeLessThanOrEqual(1);
    }
    expect(contadas).toBeGreaterThan(10);
  });
});

describe('o plano do negócio próprio (I-437)', () => {
  it('só se oferece a quem ainda não tem empresa, e quem abre uma sem largar o emprego também cumpre a etapa', async () => {
    const { projetosPossiveis } = await import('../src/motor/projetos.ts');
    const { operar } = await import('../src/motor/carteira.ts');
    const e = comTrabalho('vendedor', 'comercio');
    const tem = (): boolean => projetosPossiveis(e, c).some((p) => p.def.id === 'negocio_proprio');
    expect(tem()).toBe(true);
    e.entidades['eu']!.n['dinheiro'] = 900_000;
    operar(e, c, { tipo: 'abrir', setor: 'tecnologia', valor: 300_000 });
    expect(tem()).toBe(false);
  });

  it('a contração se escreve: ninguém "depende de ele"', async () => {
    const { readdirSync, readFileSync } = await import('node:fs');
    const ruins = readdirSync('src/motor').filter((f) => f.endsWith('.ts')).filter((f) => /\b(?:de|em) \$\{[^}]*\? '(?:ela|ele|elas|eles)'/.test(readFileSync(`src/motor/${f}`, 'utf8')));
    expect(ruins).toEqual([]);
  });
});

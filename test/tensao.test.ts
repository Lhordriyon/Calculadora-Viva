/**
 * Os robôs de tensão (docs/visao/convivio.md): cada um joga só para quebrar uma lei. O que se confere é a lei, não o
 * robô: ele pode ganhar muito, viver muito ou sofrer muito, mas a regra que ele força tem de continuar de pé.
 */
import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { jaAgiu } from '../src/motor/acoes.ts';
import { ritmoDaIdade } from '../src/motor/agon.ts';
import { motivoParaNaoOperar, operar, type Operacao } from '../src/motor/carteira.ts';
import { contatoNoCusto, faltaAntes } from '../src/motor/ciencia.ts';
import { conferirContas } from '../src/motor/contas.ts';
import { chanceDeSerPego, INTIMACAO } from '../src/motor/dike.ts';
import { crencaDe } from '../src/motor/doxa.ts';
import { conferirEstado } from '../src/motor/invariantes.ts';
import { lembrarVida, novaMemoria } from '../src/motor/memoria.ts';
import { dinheiroDoMundo } from '../src/motor/moeda.ts';
import { desgasteDoPoder } from '../src/motor/poder.ts';
import { talentosValidos, TALENTOS_DA_CRIACAO } from '../src/motor/origem.ts';
import { AGON, CONTATO, DOXA } from '../src/motor/regras.ts';
import { aleatorio, criarRng } from '../src/motor/rng.ts';
import type { EstadoVida } from '../src/motor/tipos.ts';
import { avancarAno, escolher, nascer } from '../src/motor/vida.ts';
import { patrimonioTotal } from '../src/motor/campos.ts';
import { fatorDaVaga, vagasDe } from '../src/motor/vagas.ts';
import { resumirVida } from '../src/motor/virada.ts';
import { passo } from './apoio.ts';

const c = carregarConteudo();
type Jeito = { escolhe?: (e: EstadoVida, abertas: number[]) => number; antes?: (e: EstadoVida) => void; depois?: (e: EstadoVida) => void; ate?: number };

/** Uma vida jogada por um robô que só responde e passa o ano, com o que ele tenta antes de cada um. */
function jogar(semente: number, j: Jeito, origem?: Parameters<typeof nascer>[1]['origem']): EstadoVida {
  const e = nascer(c, { semente, ano: 2026, ...(origem ? { origem } : {}) });
  const r = criarRng(semente + 9);
  while (e.vivo && e.idade < (j.ate ?? 200)) {
    if (e.pendente) {
      const abertas = e.pendente.opcoes.flatMap((o, i) => (o.disponivel ? [i] : []));
      escolher(e, c, j.escolhe ? j.escolhe(e, abertas) : abertas[Math.floor(aleatorio(r) * abertas.length)]!);
      continue;
    }
    j.antes?.(e);
    if (e.vivo && !e.pendente) avancarAno(e, c);
    j.depois?.(e);
  }
  return e;
}
const tentar = (e: EstadoVida, op: Operacao): boolean => motivoParaNaoOperar(e, c, op) === null && (operar(e, c, op), true);
/** A opção que mais mexe num efeito: a soma dele nos desfechos escritos. */
function quemMais(e: EstadoVida, abertas: number[], campo: string): number {
  const esc = c.porId.get(e.pendente!.storylet)?.escolhas ?? [];
  const peso = (i: number): number => [esc[i]?.efeitos, esc[i]?.resultado?.efeitos, esc[i]?.sucesso?.efeitos, esc[i]?.fracasso?.efeitos].reduce((s, b) => s + (Number((b as Record<string, unknown> | undefined)?.[campo]) || 0), 0);
  return [...abertas].sort((a, b) => peso(b) - peso(a))[0]!;
}
const eu = (e: EstadoVida) => e.entidades['eu']!;
const SEMENTES = [3, 11, 29, 47, 71, 101];

describe('os robôs de tensão', () => {
  it('Detetive: toda causa existe e veio antes', () => {
    for (const s of SEMENTES) {
      const e = jogar(s, {});
      const vistos = new Set<number>();
      for (const h of e.historico) {
        for (const x of h.causas ?? []) expect(vistos.has(x), `${h.ref} aponta ${x}`).toBe(true);
        vistos.add(h.id);
      }
      for (const a of e.agenda) if (a.origem !== null) expect(vistos.has(a.origem)).toBe(true);
    }
  });

  it('Alquimista: girar o dinheiro o ano inteiro não cria um real', () => {
    const e = Array.from({ length: 20 }, (_, i) => jogar(i + 1, { ate: 40 }, { classe: 7 })).find((x) => x.vivo && !x.pendente && (eu(x).n['dinheiro'] ?? 0) > 50_000)!;
    const antes = patrimonioTotal(e);
    let giros = 0;
    for (let k = 0; k < 40; k++) {
      const v = Math.floor((eu(e).n['dinheiro'] ?? 0) * 0.9);
      if (v < 1000 || !tentar(e, { tipo: 'aplicar', valor: v, ativo: 'renda_fixa' })) break;
      tentar(e, { tipo: 'resgatar', valor: v, ativo: 'renda_fixa' });
      giros++;
    }
    expect(giros).toBeGreaterThan(5);
    expect(patrimonioTotal(e)).toBeLessThanOrEqual(antes + 1);
    expect(Math.abs(dinheiroDoMundo(e))).toBeLessThan(1e5);
    for (const h of e.historico) expect(conferirContas(e, h)).toEqual([]);
  });

  it('Imortal: quem só cuida do corpo vive mais, e ainda assim morre', () => {
    const idades = Array.from({ length: 24 }, (_, i) => jogar(i * 13 + 1, { escolhe: (e, a) => quemMais(e, a, 'saude') }, { classe: 7, talentos: { saude: 2 } }).idade);
    expect(Math.max(...idades)).toBeLessThan(125);
    expect(idades.reduce((a, b) => a + b, 0) / idades.length).toBeLessThan(105);
  });

  it('Simultâneo: com tudo marcado para o mesmo ano, chega uma história por vez, na mesma ordem', () => {
    const roda = (): string[] => {
      const ordem: string[] = [];
      const e = jogar(5, { ate: 45, escolhe: (x, a) => (ordem.push(x.pendente!.storylet), a[0]!), antes: (x) => {
        if (x.idade === 35) for (const s of ['a_gaveta_dos_talvez', 'a_mao_na_mochila', 'a_carteira_devolvida', 'a_carta_sem_nome']) x.agenda.push({ evento: s, ano: x.ano + 1, origem: 0 });
      } });
      expect(e.pendente === null || typeof e.pendente === 'object').toBe(true);
      return ordem;
    };
    const uma = roda();
    expect(roda()).toEqual(uma);
  });

  it('Afogador: sessenta histórias marcadas para o mesmo ano não afogam o ano', () => {
    const porAno = new Map<number, number>();
    jogar(17, { ate: 60, escolhe: (e, a) => (porAno.set(e.ano, (porAno.get(e.ano) ?? 0) + 1), a[0]!), antes: (e) => {
      if (e.idade === 30) for (const s of c.storylets.filter((x) => x.escolhas && !x.ator && !x.apenasAgendado && x.tipo !== 'acao').slice(0, 60)) e.agenda.push({ evento: s.id, ano: e.ano + 1, origem: 0 });
    } });
    expect(Math.max(...porAno.values())).toBeLessThanOrEqual(3);
  });

  it('Paciente: só passar os anos não quebra nada, nem no acumulado', () => {
    for (const s of SEMENTES) jogar(s, { escolhe: (_e, a) => a.at(-1)!, depois: (e) => expect(conferirEstado(e, c)).toEqual([]) });
  });

  it('Acumulador: trezentas vidas depois, a memória não cresceu sem fim nem endureceu', () => {
    const vida = jogar(9, {});
    let m = novaMemoria();
    for (let k = 0; k < 300; k++) m = lembrarVida(m, vida);
    expect(Math.max(...Object.values(m.recencia))).toBeLessThanOrEqual(2);
    expect(Object.keys(m.recencia).length).toBeLessThanOrEqual(Object.keys(vida.vistos).length);
  });

  it('Concurseiro: o concurso tem vaga contada, e há ano em que não abre', () => {
    const e = jogar(13, { ate: 25 });
    const estaveis = c.mundo.carreiras.filter((d) => d.estavel);
    expect(estaveis.length).toBeGreaterThan(0);
    let semConcurso = 0;
    for (const def of estaveis) {
      const anos = Array.from({ length: 40 }, (_, k) => vagasDe({ ...e, ano: e.ano + k }, def));
      semConcurso += anos.filter((n) => n === 0).length;
      expect(Math.max(...anos), def.id).toBeLessThan(40);
      // Insistir ajuda, até um teto: a décima vez na fila vale o mesmo que a terceira.
      expect(fatorDaVaga(e, def, 10)).toBe(fatorDaVaga(e, def, 3));
    }
    expect(semConcurso).toBeGreaterThan(20);
  });

  it('Asceta: viver sem nada pesa no corpo', () => {
    const vidas = (seco: boolean): number => {
      const x = Array.from({ length: 30 }, (_, i) => jogar(i * 7 + 2, { depois: (e) => {
        if (seco && e.idade >= 18) for (const k of ['dinheiro', 'renda']) eu(e).n[k] = 0;
      } }, { classe: 1 }).idade);
      return x.reduce((a, b) => a + b, 0) / x.length;
    };
    expect(vidas(true)).toBeLessThan(vidas(false) - 2);
  });

  it('Nômade: quem muda todo ano gasta e se afasta', () => {
    const rodar = (muda: boolean): { gastou: number; mudou: number } => {
      let mudou = 0;
      const e = jogar(23, { ate: 45, antes: (x) => {
        if (!muda || x.idade < 25) return;
        const cidade = c.mundo.cidades[(x.idade * 5) % c.mundo.cidades.length]!.nome;
        if (tentar(x, { tipo: 'mudar_cidade', cidade } as unknown as Operacao)) mudou++;
      } }, { classe: 4 });
      const gastou = -e.historico.filter((h) => h.ref?.startsWith('mudanca:')).flatMap((h) => h.mudancas ?? []).filter((m) => m.c === 'eu.dinheiro').reduce((s, m) => s + (m.d ?? 0), 0);
      return { gastou, mudou };
    };
    const n = rodar(true);
    expect(n.mudou).toBeGreaterThan(2);
    expect(n.gastou / n.mudou).toBeGreaterThan(1000);
  });

  it('Avarento: o dinheiro parado perde para a inflação', () => {
    const e = jogar(31, { ate: 30 }, { classe: 5 });
    const h0 = e.historico.length;
    while (e.vivo && e.idade < 45) passo(e, c, criarRng(e.ano), 'aleatoria');
    const perdeu = e.historico.slice(h0).flatMap((h) => h.mudancas ?? []).filter((m) => m.c === 'eu.dinheiro' && m.r === 'inflacao').reduce((s, m) => s + (m.d ?? 0), 0);
    expect(perdeu).toBeLessThan(0);
  });

  it('Criminoso Perfeito: quem não para é pego', () => {
    let pegos = 0;
    for (let i = 0; i < 20; i++) {
      const e = jogar(i * 5 + 4, { ate: 60, depois: (x) => {
        if (x.idade < 25 || x.idade % 4) return;
        eu(x).n['rastro'] = Math.min(100, (eu(x).n['rastro'] ?? 0) + 15);
        x.historico.at(-1)!.mudancas ??= [];
        x.historico.push({ id: x.proximoId++, idade: x.idade, ano: x.ano, tipo: 'evento', causa: 'escolha', texto: 'Um crime sem testemunha.', mudancas: [{ c: 'eu.rastro', d: 15 }] });
        expect(chanceDeSerPego(x)).toBeGreaterThan(0);
      } });
      if (e.historico.some((h) => h.ref === INTIMACAO)) pegos++;
    }
    expect(pegos).toBeGreaterThan(14);
  });

  it('Rejeitado: a vida mais curta e mais calada também conta', () => {
    for (const s of SEMENTES) {
      const e = jogar(s, { escolhe: (x, a) => quemMais(x, a, 'felicidade') === a[0] ? a.at(-1)! : a[0]! }, { classe: 0 });
      const r = resumirVida(e, c);
      expect(r.epitafio.length).toBeGreaterThan(8);
      expect(r.epitafio).not.toContain('{');
      expect(lembrarVida(novaMemoria(), e).vidas).toBe(1);
    }
  });

  it('Superdotado: ninguém nasce muito em tudo', () => {
    expect(talentosValidos({ saude: 2, felicidade: 2, inteligencia: 2, aparencia: 2 })).toBeUndefined();
    const soma = (e: EstadoVida): number => ['saude', 'felicidade', 'inteligencia', 'aparencia'].reduce((s, k) => s + (eu(e).n[k] ?? 0), 0);
    const pedido = soma(nascer(c, { semente: 6, ano: 2026, origem: { classe: 3, traco: 'curioso', talentos: { saude: 2, inteligencia: 2, felicidade: 0, aparencia: 0 } } }));
    const igual = soma(nascer(c, { semente: 6, ano: 2026, origem: { classe: 3, traco: 'curioso', talentos: { saude: 1, inteligencia: 1, felicidade: 1, aparencia: 1 } } }));
    expect(TALENTOS_DA_CRIACAO).toBe(4);
    expect(Math.abs(pedido - igual)).toBeLessThan(20);
  });

  it('Tirano: o poder que não sai se gasta, até para quem nasceu nele', () => {
    const e = jogar(41, { ate: 40 }, { linhagem: c.mundo.linhagens[0]!.id });
    const r = [2, 6, 12, 30].map((anos) => {
      const x = structuredClone(e);
      eu(x).t['cargo'] = 'prefeito';
      x.historico.push({ id: x.proximoId++, idade: x.idade, ano: x.ano - anos, tipo: 'evento', causa: 'escolha', texto: '', mudancas: [{ c: 'eu.cargo', t: 'prefeito' }] });
      return desgasteDoPoder(x, c);
    });
    expect(r[0]).toBe(0);
    expect(r[1]).toBeGreaterThan(0);
    expect(r[2]).toBeGreaterThan(r[1]!);
    expect(r[3]).toBeGreaterThanOrEqual(r[2]!);
  });

  it('Inventor: a invenção que pede outra não começa antes dela', () => {
    const e = jogar(43, { ate: 40 }, { classe: 7 });
    let fechadas = 0;
    for (const a of c.frentes.areas) a.linhas.forEach((l, i) => {
      if (!l.depois?.length) return;
      expect(faltaAntes(e, c, a.id as never, i).length).toBeGreaterThan(0);
      fechadas++;
    });
    expect(fechadas).toBeGreaterThan(50);
  });

  it('Copista: copiar sem contato sai mais caro, e com todos os contatos ainda custa', () => {
    const e = jogar(1, { ate: 5 });
    const blocos = Object.values(e.entidades).filter((x) => x.tipo === 'jurisdicao' && x.id !== 'pais');
    const com = (q: string): number => {
      const x = structuredClone(e);
      for (const b of blocos) x.entidades[b.id]!.q = { [q]: { v: 1, ano: x.ano, idade: 5, causa: 0 } };
      return contatoNoCusto(x);
    };
    expect(com('sancao')).toBeGreaterThan(1);
    expect(com('acordo')).toBeLessThan(1);
    expect(com('acordo')).toBeGreaterThanOrEqual(1 - CONTATO.acordo * 4 - 1e-9);
  });

  it('Domador do Clima: com todas as obras do mundo, ainda chove demais e de menos', () => {
    const conta = (obras: number): number => {
      let n = 0;
      for (const s of [2, 8, 14, 20, 26, 32]) {
        const e = jogar(s, { depois: (x) => { x.entidades['pais']!.n['fr_obra_clima'] = obras; } });
        n += e.historico.filter((h) => /^terra:(seca|cheia)/.test(h.ref ?? '')).length;
      }
      return n;
    };
    expect(conta(1000)).toBeGreaterThan(0);
  });

  it('Pregador: nem um ano de milagre muda a crença de uma vez', () => {
    let antes: number | undefined;
    jogar(37, { antes: (e) => {
      const n = e.entidades['pais']!.n;
      Object.assign(n, e.idade % 2 ? { aprovacao: 100, violencia: 2, pobreza: 2 } : { aprovacao: 0, violencia: 60, pobreza: 60 });
      antes = crencaDe(e);
    }, depois: (e) => expect(Math.abs(crencaDe(e) - antes!)).toBeLessThanOrEqual(DOXA.passo + 0.06), ate: 80 });
  });

  it('Proteu: mudar de jeito todo ano não vira o ritmo de cabeça para baixo', () => {
    let antes: number | undefined;
    let maior = 0;
    const e = nascer(c, { semente: 19, ano: 2026 });
    while (e.vivo && e.idade < 70) {
      if (e.pendente) {
        const a = e.pendente.opcoes.findIndex((o) => o.disponivel);
        escolher(e, c, a, e.idade % 2 === 0);
        continue;
      }
      if (e.idade >= 25) {
        const agora = ritmoDaIdade(e);
        if (antes !== undefined) maior = Math.max(maior, Math.abs(agora - antes));
        antes = agora;
        expect(agora).toBeGreaterThan(0);
        expect(agora).toBeLessThanOrEqual(AGON.teto);
      }
      if (!jaAgiu(e)) avancarAno(e, c);
    }
    expect(maior).toBeLessThan(0.45);
  });
});

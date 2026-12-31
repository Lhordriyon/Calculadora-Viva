import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { explorar } from '../scripts/neural/explorador.ts';
import { JogadorNeural } from '../scripts/neural/jogador.ts';
import { ModeloDoMundo, transicoesDe } from '../scripts/neural/mundo.ts';
import { sortearOperacao, TIPOS_DE_OPERACAO } from '../scripts/neural/operacoes.ts';
import { PLANTADOS } from '../scripts/neural/prova.ts';
import { Rede, softmax } from '../scripts/neural/rede.ts';
import { jogarTrilha, type Trilha } from '../scripts/neural/trilhas.ts';
import { empresaDe, precoSemOCaixa } from '../src/motor/empresa.ts';
import { motivoParaNaoOperar, operar } from '../src/motor/carteira.ts';
import { empresasDe, parteNaEmpresa, parteNasEmpresas, patrimonioTotal } from '../src/motor/campos.ts';
import { achadosDe, antesDoComando, comecarInspecao, depoisDoComando, fraseQuebrada, juntarAchados, precosNoTexto } from '../src/motor/inspetor.ts';
import { lancar, novaEntrada } from '../src/motor/livro.ts';
import { TIPICO } from '../src/motor/pais.ts';
import { criarRng } from '../src/motor/rng.ts';
import { apresentarStorylet, opcoesDe } from '../src/motor/storylets.ts';
import { nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();
const trilha = (sementes: number[]): Trilha => ({ cenario: 'teste', estrategia: 'aleatoria', origem: {}, sementes, dinastia: false, geracoes: 1 });
const adulto = (dinheiro = 1_000_000) => {
  const e = nascer(c, { semente: 4, ano: 2026 });
  e.idade = 30;
  e.ano = 2056;
  e.pendente = null;
  e.entidades['eu']!.n['dinheiro'] = dinheiro;
  return e;
};

describe('o inspetor', () => {
  it('reconhece a frase quebrada e deixa passar a certa', () => {
    for (const t of ['Seu pai perdeu o emprego de . Saiu cedo.', 'Olá {ator}, tudo bem?', 'Ela foi para a a escola.', 'Dá emprego para 1 pessoas.', 'Custou undefined.', 'O prejuízo foi de -R$ 32.', 'Perdeu R$ 2 milhão.', 'São 1.500 bilhão.']) expect(fraseQuebrada(t).length, t).toBeGreaterThan(0);
    for (const t of ['Levantou antes de o sol esquentar.', 'A Nunes & Cia., de Carlos, abriu ao lado.', 'E agora... nada.', 'Custou R$ 1.200, à vista.', 'Valia R$ 1,9 milhão.', 'Valia R$ 1 milhão e R$ 0,5 bilhão.']) expect(fraseQuebrada(t), t).toEqual([]);
  });

  it('lê os preços de um texto', () => {
    expect(precosNoTexto('Pagar R$ 1,5 milhão ou R$ 300')).toEqual([1_500_000, 300]);
  });

  it('acha o patrimônio que nasce de um toque na folha', () => {
    const e = adulto();
    const i = comecarInspecao(e);
    const antes = antesDoComando(e);
    e.entidades['eu']!.n['dinheiro']! += 5_000_000;
    lancar(e, novaEntrada(e, { tipo: 'dinheiro', causa: 'escolha', ref: 'aplicar', texto: 'Aplicou.' }), []);
    depoisDoComando(i, antes, e, c, 'operacao', 'aplicar');
    expect(achadosDe(i).map((a) => a.erro)).toContain('lucro_sem_risco');
  });

  it('acha a ordem que gasta o dinheiro preso', () => {
    const e = adulto();
    operar(e, c, { tipo: 'abrir', setor: 'educacao', valor: 100_000 });
    const x = empresasDe(e)[0]!;
    Object.assign(x.n, { caixa: 50_000, fr_bonus_ciencia: 40_000 });
    const i = comecarInspecao(e);
    const antes = antesDoComando(e);
    x.n['caixa'] = 10_000;
    lancar(e, novaEntrada(e, { tipo: 'dinheiro', causa: 'escolha', ref: 'transferirCaixa', texto: 'Tirou.' }), []);
    depoisDoComando(i, antes, e, c, 'operacao', 'transferirCaixa');
    expect(achadosDe(i).map((a) => a.erro)).toContain('preso_gasto');
  });

  it('junta o mesmo achado de várias vidas, e a escolha única só conta quando é a regra do cartão', () => {
    const a = (erro: 'texto' | 'opcao_unica', onde: string) => ({ erro, onde, ano: 2050, idade: 24, vezes: 1, medida: 'x' });
    const vida = (achados: ReturnType<typeof a>[]) => ({ semente: 1, geracao: 1, achados, registros: [...Array.from({ length: 10 }, () => ({ ref: 'raro', tipo: 'escolha' })), { ref: 'sempre', tipo: 'escolha' }] });
    const j = juntarAchados([1, 2, 3].map(() => vida([a('texto', 't'), a('opcao_unica', 'raro'), a('opcao_unica', 'sempre')])));
    expect(j.map((x) => x.onde).sort()).toEqual(['sempre', 't']);
    expect(j.find((x) => x.onde === 't')!.vidas).toBe(3);
  });
});

describe('o que o Observatório achou e foi consertado', () => {
  it('o caixa sai por um real: criar uma holding e vender na hora não dá lucro na economia aquecida', () => {
    const e = adulto(5_000_000);
    operar(e, c, { tipo: 'abrir', setor: 'comercio', valor: 100_000 });
    Object.assign(e.entidades['pais']!.n, TIPICO.expansao);
    e.entidades['pais']!.q['expansao'] = { v: 1, ano: e.ano, idade: e.idade, causa: null };
    const antes = patrimonioTotal(e);
    const ids = new Set(Object.keys(e.entidades));
    operar(e, c, { tipo: 'criarHolding', valor: 2_000_000 });
    const h = Object.values(e.entidades).find((x) => x.tipo === 'empresa' && !ids.has(x.id))!;
    operar(e, c, { tipo: 'vender', empresa: h.id });
    expect(patrimonioTotal(e)).toBeLessThanOrEqual(antes + 1);
  });

  it('a fase do país mexe no preço do negócio, não no do caixa', () => {
    const emp = { n: { valor: 100, caixa: 40 }, q: { fundada: { ano: 2030 } } } as never;
    expect(precoSemOCaixa(emp, 100, 1.5, 2031)).toBeCloseTo(40 + 60 * 1.5);
    expect(precoSemOCaixa({ n: { valor: 100, caixa: 500 }, q: {} } as never, 300, 0.5, 2031)).toBeCloseTo(100 + 200 * 0.5);
    // No ano em que abre não há prêmio, e o desconto da crise continua (I-534).
    expect(precoSemOCaixa(emp, 100, 1.5, 2030)).toBeCloseTo(100);
    expect(precoSemOCaixa(emp, 100, 0.5, 2030)).toBeCloseTo(40 + 60 * 0.5);
  });

  it('a rede, o espaço e as patentes contam no patrimônio, pela parte de quem joga', () => {
    const e = adulto();
    operar(e, c, { tipo: 'abrir', setor: 'comercio', valor: 100_000 });
    const antes = patrimonioTotal(e);
    const emp = empresaDe(e)!;
    emp.n['participacao'] = 0.5;
    emp.n['fr_rede'] = 1_000_000;
    expect(parteNasEmpresas(e)).toBeCloseTo(parteNaEmpresa(e) + 500_000);
    expect(patrimonioTotal(e)).toBeGreaterThan(antes);
  });

  it('o botão diz o preço que a opção cobra', () => {
    const e = adulto(5000);
    apresentarStorylet(e, c.porId.get('demissao')!, undefined, 'diretor', []);
    expect(e.pendente!.opcoes[0]!.texto).toMatch(/R\$/);
    apresentarStorylet(e, c.porId.get('salario_parcelado')!, undefined, 'diretor', []);
    expect(e.pendente!.opcoes.find((x) => !x.fora)!.texto).toMatch(/R\$ 10 mil, financiado/);
  });

  it('a mesma ideia não se testa duas vezes na vida', () => {
    const e = adulto(500_000_000);
    const s = c.porId.get('testar_uma_ideia')!;
    expect(opcoesDe(e, s, undefined)[0]!.disponivel).toBe(true);
    operar(e, c, { tipo: 'jogada', id: s.id, escolha: 0 });
    const o = opcoesDe(e, s, undefined);
    expect(o[0]!.disponivel).toBe(false);
    expect(o[1]!.disponivel).toBe(true);
  });
});

describe('as redes', () => {
  it('a rede aprende uma função simples, sempre do mesmo jeito', () => {
    const treinar = (): Rede => {
      const r = new Rede([2, 8, 2], 7);
      for (let n = 0; n < 4000; n++) {
        const x = [n % 2, (n >> 1) % 2];
        const alvo = x[0] === x[1] ? 0 : 1;
        r.corrigir(softmax(r.prever(x)).map((p, k) => p - (k === alvo ? 1 : 0)));
        if (n % 4 === 3) r.passo(0.02);
      }
      return r;
    };
    const [a, b] = [treinar(), treinar()];
    for (const [x, alvo] of [[[0, 0], 0], [[0, 1], 1], [[1, 0], 1], [[1, 1], 0]] as const) {
      expect(softmax(a.prever(x))[alvo]).toBeGreaterThan(0.9);
      expect([...a.prever(x)]).toEqual([...b.prever(x)]);
    }
  });

  it('o jogador neural aprende, joga uma vida inteira sem quebrar o motor e joga igual com a mesma semente', () => {
    const vidas = jogarTrilha(c, trilha([71, 72, 73]));
    const { jogador, perdaSequencia, aoAcaso } = JogadorNeural.aprender(c, vidas, 3);
    expect(perdaSequencia).toBeLessThan(aoAcaso.sequencia);
    const a = explorar(c, jogador, 'curioso', 9);
    expect(a.vida.completa).toBe(true);
    expect(a.vida.achados!.filter((x) => ['excecao', 'save', 'estado', 'conta', 'ida_e_volta'].includes(x.erro))).toEqual([]);
    expect(explorar(c, JogadorNeural.de(jogador.guardar()), 'curioso', 9)).toEqual(a);
  });

  it('a rede do mundo estranha o PIB que salta mais do que o ano de verdade', () => {
    const vidas = jogarTrilha(c, trilha([81, 82, 83, 84, 85, 86, 87, 88]));
    const t = transicoesDe(vidas);
    const m = ModeloDoMundo.treinar(t, t, 4);
    const pib = PLANTADOS.find((x) => x.id === 'pib')!;
    const v = vidas[0]!;
    const errada = { ...v, anos: v.anos.slice(0, 32).map((f, i) => (i >= 30 ? pib.mudar(f) : f)) };
    const j = 14;
    expect(m.estranheza(transicoesDe([errada]).at(-1)!).notas[j]).toBeGreaterThan(m.estranheza(transicoesDe([{ ...v, anos: v.anos.slice(0, 32) }]).at(-1)!).notas[j]!);
  });

  it('o explorador conhece toda ordem que existe no motor', () => {
    const pasta = new URL('../src/motor/', import.meta.url);
    const fontes = readdirSync(pasta).filter((f) => f.endsWith('.ts')).map((f) => readFileSync(new URL(f, pasta), 'utf8'));
    const deTipo = fontes.flatMap((t) => [...t.matchAll(/^ {2}\| \{ tipo: '(\w+)'(?:; acao: '(\w+)')?/gm)].map((m) => (m[2] ? `${m[1]}:${m[2]}` : m[1]!)));
    const acoes = (arquivo: string, familia: string): string[] => [...readFileSync(new URL(arquivo, pasta), 'utf8').matchAll(/^ {2}\| \{ acao: '(\w+)'/gm)].map((m) => `${familia}:${m[1]}`);
    const todas = [...deTipo, ...acoes('frente-operar.ts', 'frente'), ...acoes('horizontes.ts', 'horizonte')];
    expect(todas.length).toBeGreaterThan(60);
    expect(todas.filter((x) => !TIPOS_DE_OPERACAO.includes(x))).toEqual([]);
  });

  it('o explorador só sorteia o que o jogo aceita', () => {
    const e = adulto(50_000_000);
    operar(e, c, { tipo: 'abrir', setor: 'comercio', valor: 5_000_000 });
    const r = criarRng(3);
    const achadas = TIPOS_DE_OPERACAO.map((k) => sortearOperacao(e, c, r, k)).filter((x) => x !== null);
    expect(achadas.length).toBeGreaterThan(20);
    for (const op of achadas) expect(motivoParaNaoOperar(e, c, op)).toBeNull();
  });
});

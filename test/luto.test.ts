/** A doença, a visita e o velório têm a vez de quem joga; o dinheiro de quem não tem salário se explica (I-321 a I-327). */
import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { chanceDeEntrar } from '../src/motor/carreira.ts';
import { PAPEIS } from '../src/motor/constantes.ts';
import { escolherDoAno } from '../src/motor/diretor.ts';
import { ganhar } from '../src/motor/livro.ts';
import { agendarLuto, agendarVisita, cenaDoLuto, jeitoDeMorrer } from '../src/motor/luto.ts';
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

describe('como as pessoas morrem', () => {
  const doBicho = new Set(c.mundo.mortesPersonagem.filter((m) => m.bicho).map((m) => m.texto));

  it('gente não morre de jeito de bicho, quem estava bem não morre depois de internação, e o desempregado não morre voltando do trabalho', () => {
    const e = ate(3, 20);
    const mae = e.entidades['mae']!;
    delete mae.q['doente'];
    mae.q['desempregado'] = { v: 1, idade: e.idade, ano: e.ano, causa: null };
    for (let i = 0; i < 300; i++) {
      const como = jeitoDeMorrer(e, c, 'mae', 50);
      expect(doBicho.has(como)).toBe(false);
      expect(como).not.toMatch(/internação|plantão|transplante|voltando do trabalho|a firma chamou/);
    }
  });

  it('quem estava doente quase sempre morre da doença', () => {
    const e = ate(3, 20);
    ganhar(e, [], 'mae', 'doente', null);
    let da = 0;
    for (let i = 0; i < 200; i++) {
      e.vistos = {};
      const texto = jeitoDeMorrer(e, c, 'mae', 50);
      if (c.mundo.mortesPersonagem.some((m) => m.texto === texto && m.se && 'ator.doente' in m.se)) da++;
    }
    expect(da).toBeGreaterThan(130);
  });

  it('o mesmo jeito não volta logo: duas mortes seguidas na família saem diferentes quase sempre, nesta vida e na outra', () => {
    const e = ate(3, 20);
    let iguais = 0;
    for (let i = 0; i < 200; i++) {
      e.vistos = {};
      if (jeitoDeMorrer(e, c, 'mae', 50) === jeitoDeMorrer(e, c, 'pai', 50)) iguais++;
    }
    expect(iguais).toBeLessThan(8);
  });
});

describe('o velório tem cena', () => {
  it('mãe e pai sempre têm; o irmão distante tem a cena do silêncio; o bicho tem a dele', () => {
    const e = ate(3, 30);
    const en = (v: number) => ({ ...e.entidades['mae']!, q: {}, n: { ...e.entidades['mae']!.n, vinculo: v, sem_contato: 0 } });
    expect(cenaDoLuto(e, 'mae', en(10))).toBe('luto_de_quem_te_criou');
    // Anos sem se falar: o velório é o de quem estava longe, por mais laço que tenha sobrado.
    expect(cenaDoLuto(e, 'mae', { ...en(60), n: { ...en(60).n, sem_contato: 9 } })).toBe('luto_de_quem_estava_longe');
    expect(cenaDoLuto(e, 'irmao', en(70))).toBe('luto');
    expect(cenaDoLuto(e, 'irmao', en(10))).toBe('luto_de_quem_estava_longe');
    expect(cenaDoLuto(e, 'amor', en(70))).toBe('luto_do_par');
    expect(cenaDoLuto(e, 'pet', en(70))).toBeNull();
  });

  it('toda cena que o motor marca existe, aceita quem morreu e cabe em qualquer lugar', () => {
    for (const id of ['luto', 'luto_cedo', 'luto_de_quem_te_criou', 'luto_do_par', 'luto_do_filho', 'luto_de_quem_estava_longe']) {
      const s = c.porId.get(id)!;
      expect(s.condicoes).toEqual({ 'ator.vivo': false });
      expect(s.onde).toBe('qualquer');
      for (const p of s.ator!) expect(PAPEIS).toContain(p);
    }
  });

  it('a mãe que morre aos 16 de quem joga: o velório é a cena daquele ano, e a casa de quem o recebe vem no outro', () => {
    let provadas = 0;
    for (let s = 1; s <= 12; s++) {
      const e = ate(s, 16);
      if (!e.vivo || e.pendente || !e.entidades['mae']?.vivo) continue;
      for (const p of ['mae', 'pai']) if (e.entidades[p]) e.entidades[p]!.vivo = false;
      e.agenda = e.agenda.filter((a) => !/^(coroa|regime)/.test(a.evento));
      agendarLuto(e, c, 'mae', e.entidades['mae']!, e.historico.at(-1)!.id);
      const cena = escolherDoAno(e, c, undefined, []);
      expect(cena?.s.id).toBe('luto_cedo');
      expect(cena?.ator).toBe('mae');
      expect(e.agenda.some((a) => a.evento === 'quem_cria_voce_agora' && a.ano === e.ano + 1)).toBe(true);
      provadas++;
    }
    expect(provadas).toBeGreaterThan(5);
  });
});

describe('a visita', () => {
  it('quem adoece longe da sua casa pergunta; quem mora com você, não; e quem esperou em vão passa uns anos sem avisar', () => {
    const e = ate(5, 30);
    const reg: Mudanca[] = [];
    const mae = e.entidades['mae']!;
    mae.vivo = true;
    mae.n['vinculo'] = 70;
    for (const q of ['ausente', 'rompido', 'mora_junto', 'mora_longe', 'nao_apareceu']) delete mae.q[q];
    delete e.entidades['eu']!.q['mora_com_os_pais'];
    ganhar(e, reg, 'mae', 'doente', null);
    const marcadas = () => e.agenda.filter((a) => a.ator === 'mae' && (a.evento === 'a_hora_da_visita' || a.evento === 'telefone_de_longe')).length;
    e.agenda = [];
    agendarVisita(e, c, 'mae', mae, 1);
    const perguntou = marcadas();
    ganhar(e, reg, 'mae', 'nao_apareceu', null);
    e.agenda = [];
    agendarVisita(e, c, 'mae', mae, 1);
    expect(marcadas()).toBe(0);
    expect(perguntou).toBe(1);
  });
});

describe('a faculdade', () => {
  it('o diploma da área pesa: quem se formou em computação entra como programador com mais chance do que quem não se formou', () => {
    const def = c.mundo.carreiras.find((d) => d.id === 'programador')!;
    const e = ate(7, 23);
    const eu = e.entidades['eu']!;
    delete eu.q['formado'];
    delete eu.t['curso'];
    const sem = chanceDeEntrar(e, def);
    ganhar(e, [], 'eu', 'formado', null);
    eu.t['curso'] = def.area![0]!;
    expect(chanceDeEntrar(e, def)).toBeGreaterThan(Math.min(0.94, sem * 1.2));
  });

  it('quem vive de bico sabe de onde veio o dinheiro: a conta do ano aparece, com os números, e não volta todo ano', () => {
    let viram = 0;
    for (let s = 1; s <= 40; s++) {
      const e = ate(s, 26);
      const linhas = e.historico.filter((h) => h.ref === 'regra:bicos');
      if (linhas.length === 0) continue;
      viram++;
      expect(linhas[0]!.texto).toMatch(/entraram R\$ .+ de bico.*(sobraram R\$|mês a mês|a mais do que isso)/);
      expect(linhas.length).toBe(1);
    }
    expect(viram).toBeGreaterThan(8);
  });

  it('a primeira palavra pode ser "Vó" para quem tem a avó por perto', () => {
    const vo = c.porId.get('primeira_palavra')!.escolhas!.find((x) => x.texto.includes('Vó'))!;
    expect(vo.condicoes).toEqual({ 'avo.vivo': true, 'avo.mora_longe': false });
  });
});

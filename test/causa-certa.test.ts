/** Toda decisão com a causa certa (I-285): a qualidade aponta a entrada que a deu, e a troca de papel leva tudo para o livro. */
import { beforeAll, describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { operar } from '../src/motor/carteira.ts';
import { continuarComoHerdeiro, herdeiroPossivel } from '../src/motor/herdeiro.ts';
import { TROCA_DE_PAPEL } from '../src/motor/livro.ts';
import { arquivarEx, criarPersonagem, nomeNaEpoca } from '../src/motor/pessoas.ts';
import type { EstadoVida, Mudanca } from '../src/motor/tipos.ts';
import { nascer } from '../src/motor/vida.ts';
import { viverAteOFim } from './apoio.ts';

const c = carregarConteudo();
const marcas = (e: EstadoVida): Map<string, string | number> =>
  new Map(Object.values(e.entidades).flatMap((en) => [...Object.entries(en.t), ...Object.keys(en.q).map((q) => [q, 1] as const)].map(([k, v]): [string, string | number] => [`${en.id}.${k}`, v])));

const vidas: { e: EstadoVida; comeco: Map<string, string | number> }[] = [];
beforeAll(() => {
  for (let s = 1; s <= 10; s++) {
    let e = nascer(c, { semente: s * 17, ano: 2026, ...(s % 3 === 0 ? { origem: { classe: 6 } } : {}) } as never);
    for (let g = 0; g < 2; g++) {
      const comeco = marcas(e);
      viverAteOFim(e, c, s + g, s % 2 ? 'arriscada' : 'aleatoria');
      vidas.push({ e, comeco });
      if (!herdeiroPossivel(e, c)) break;
      e = continuarComoHerdeiro(e, c);
    }
  }
}, 120_000);

describe('a causa certa', () => {
  it('o que se ganhou em vida aponta uma entrada que existe', () => {
    for (const { e, comeco } of vidas) {
      const ids = new Set(e.historico.map((h) => h.id));
      for (const en of Object.values(e.entidades)) for (const [nome, q] of Object.entries(en.q)) {
        if (q.causa === null) expect(comeco.has(`${en.id}.${nome}`), `${en.id}.${nome} sem causa`).toBe(true);
        else expect(ids.has(q.causa), `${en.id}.${nome} aponta ${q.causa}`).toBe(true);
      }
    }
  });

  it('o jeito, o trabalho e as qualidades de cada pessoa são os que o livro conta', () => {
    for (const { e, comeco } of vidas) {
      const livro = new Map(comeco);
      for (const h of e.historico) for (const m of h.mudancas ?? []) if (m.t !== undefined) livro.set(m.c, m.t); else if (m.q !== undefined) livro.set(m.c, m.q);
      for (const en of Object.values(e.entidades)) {
        if (en.tipo !== 'pessoa') continue;
        for (const [campo, v] of Object.entries(en.t)) if (v) expect(livro.get(`${en.id}.${campo}`), `${en.id}.${campo}`).toBe(v);
        for (const q of Object.keys(en.q)) expect(livro.get(`${en.id}.${q}`), `${en.id}.${q}`).toBe(1);
      }
    }
  });

  it('o convite do irmão tem o ano de causa, e não vem do nada', () => {
    const convites = vidas.flatMap(({ e }) => e.historico.filter((h) => h.ref === 'casamento_do_irmao' || h.ref === 'padrinho_do_sobrinho'));
    expect(convites.length).toBeGreaterThan(0);
    for (const h of convites) expect(h.causas?.length ?? 0, h.ref).toBeGreaterThan(0);
  });

  it('o produto lançado aponta a decisão de lançar', () => {
    const e = nascer(c, { semente: 5, ano: 2026, origem: { classe: 6 } } as never);
    e.idade = 30;
    const emp: unknown = { id: 'empresa', tipo: 'empresa', nome: 'Teste', vivo: true, n: { valor: 5e7, participacao: 1, demanda: 2e7, capacidade: 2e7, caixa: 4e7, dependencia: 50 }, t: { setor: 'tecnologia' }, q: { lancamento: { v: 1, ano: e.ano - 15, idade: 15, causa: 0 } } };
    e.entidades['empresa'] = emp as EstadoVida['entidades'][string];
    const h = operar(e, c, { tipo: 'lancar', empresa: 'empresa' } as never);
    expect((e as EstadoVida).entidades['empresa']?.q['lancamento']?.causa).toBe(h.id);
  });
});

describe('a troca de papel', () => {
  it('quem vira ex leva o traço, o trabalho e as qualidades, e o papel de antes fica vazio no livro', () => {
    const e = nascer(c, { semente: 9, ano: 2026 });
    e.idade = 30;
    delete e.entidades['amor'];
    criarPersonagem(e, c, 'amor', []);
    const amor = e.entidades['amor']!;
    amor.t['ocupacao'] = 'padeira';
    amor.q['orgulho'] = { v: 1, ano: e.ano, idade: 30, causa: 0 };
    const traco = amor.t['traco'];
    const reg: Mudanca[] = [];
    const ex = arquivarEx(e, reg);
    const texto = (c0: string) => reg.findLast((m) => m.c === c0);
    expect(ex).toBe('ex');
    expect(texto('amor.traco')?.t).toBe('');
    expect(texto('ex.traco')?.t).toBe(traco);
    expect(texto('ex.ocupacao')?.t).toBe('padeira');
    expect(texto('amor.orgulho')?.q).toBe(-1);
    expect(texto('ex.orgulho')?.q).toBe(1);
    expect(reg.filter((m) => m.d === undefined).every((m) => TROCA_DE_PAPEL.has(m.r ?? ''))).toBe(true);
  });

  it('a ficha de um amor antigo continua com o nome dele depois que chega outro', () => {
    const e = nascer(c, { semente: 9, ano: 2026 });
    e.idade = 30;
    delete e.entidades['amor'];
    criarPersonagem(e, c, 'amor', []);
    const primeira = e.entidades['amor']!.nome;
    const chegada = e.proximoId - 1;
    e.proximoId += 10;
    const termino = e.proximoId - 1;
    arquivarEx(e, []);
    e.proximoId += 10;
    criarPersonagem(e, c, 'amor', []);
    const segunda = e.entidades['amor']!.nome;
    expect(segunda).not.toBe(primeira);
    expect([chegada, chegada + 5, termino].map((id) => nomeNaEpoca(e, 'amor', id))).toEqual([primeira, primeira, primeira]);
    expect([e.proximoId - 1, e.proximoId + 3].map((id) => nomeNaEpoca(e, 'amor', id))).toEqual([segunda, segunda]);
    // Quem já saiu da memória da vida fica sem nome, e não com o de outra pessoa.
    delete e.entidades['ex'];
    expect(nomeNaEpoca(e, 'amor', chegada + 5)).toBeUndefined();
  });
});

/** Mais vidas diferentes (1.109, I-537 a I-540): a primeira vaga, o perdão de quem volta a pedir, o casamento e a crise. */
import { describe, expect, it } from 'vitest';
import { conteudo as c } from '../src/conteudo.ts';
import { jogar } from '../scripts/tunel-vida.ts';
import { ESTRATEGIAS } from '../src/motor/robos.ts';
import { comRepeticao } from '../src/motor/decisao.ts';
import { regraDoAmor } from '../src/motor/familia.ts';
import { criarPersonagem } from '../src/motor/pessoas.ts';
import { chanceDeCriseNoCasamento } from '../src/motor/regras.ts';
import { criarRng, misturar } from '../src/motor/rng.ts';
import type { EstadoVida } from '../src/motor/tipos.ts';
import { aplicarEscolha } from '../src/motor/storylets.ts';
import { nascer } from '../src/motor/vida.ts';

function adulto(semente: number, idade = 30): EstadoVida {
  const e = nascer(c, { semente, ano: 2026 });
  e.agenda = [];
  e.pendente = null;
  e.idade = idade;
  e.ano = e.anoNascimento + idade;
  return e;
}
const marca = (e: EstadoVida, ha: number) => ({ v: 1, ano: e.ano - ha, idade: e.idade - ha, causa: e.historico[0]!.id });
/** Alguém ao lado há `anos`, com o vínculo dado. */
function comAmor(semente: number, anos: number, vinculo: number, casado = false): EstadoVida {
  const e = adulto(semente, 34);
  criarPersonagem(e, c, 'amor', []);
  const amor = e.entidades['amor']!;
  amor.nascimento = e.ano - 33;
  Object.assign(amor.n, { vinculo, magoa: 0 });
  amor.q = {};
  const eu = e.entidades['eu']!;
  eu.q['namoro'] = marca(e, anos);
  if (casado) eu.q['casado'] = marca(e, anos);
  return e;
}
function quantos(evento: string, monta: (i: number) => EstadoVida): number {
  let n = 0;
  for (let i = 0; i < 300; i++) {
    const e = monta(i);
    e.rng = criarRng(misturar(i, 9));
    regraDoAmor(e, c);
    if (e.agenda.some((a) => a.evento === evento)) n++;
  }
  return n;
}

describe('a primeira vaga', () => {
  it('abre portas diferentes, e o texto fala da que abriu', () => {
    const s = c.porId.get('primeiro_emprego')!;
    const trechos = s.trechos!['a_vaga']!;
    const abertas = new Set<string>();
    for (let i = 0; i < 120; i++) {
      const e = adulto(i, 18);
      e.rng = criarRng(misturar(i, 4));
      const h = aplicarEscolha(e, c, s, 0, { ator: undefined, instancia: 'primeiro_emprego', valores: {}, texto: '' } as never);
      const k = e.entidades['eu']!.t['carreira']!;
      abertas.add(k);
      const certo = trechos.find((x) => JSON.stringify(x.se?.carreira ?? '').includes(`"${k}"`)) ?? trechos.at(-1)!;
      expect(h.resultado, k).toContain(certo.texto.slice(0, 30));
    }
    expect(abertas.size).toBeGreaterThan(8);
  });
});

describe('o casamento', () => {
  it('quem ama há anos pergunta, com o começo do namoro de causa; quem acabou de chegar, não', () => {
    expect(quantos('amor_quer_casar', (i) => comAmor(i, 1, 80))).toBe(0);
    const n = quantos('amor_quer_casar', (i) => comAmor(i, 4, 80));
    expect(n).toBeGreaterThan(40);
    expect(n).toBeLessThan(120);
    const e = comAmor(1, 4, 80);
    for (let i = 0; i < 200 && !e.agenda.some((a) => a.evento === 'amor_quer_casar'); i++) regraDoAmor(e, c);
    expect(e.agenda.find((a) => a.evento === 'amor_quer_casar')).toMatchObject({ origem: e.entidades['eu']!.q['namoro']!.causa, ator: 'amor' });
  });
  it('dá para pedir em casamento sem declarar um plano antes', () => {
    expect(c.porId.get('pedido_de_casamento')!.condicoes!.marcas).toEqual(['namoro']);
  });
  it('a crise vem do que há entre os dois: mais para quem se afastou e guarda mágoa', () => {
    expect(chanceDeCriseNoCasamento(80, 0)).toBeLessThan(0.01);
    expect(chanceDeCriseNoCasamento(30, 30)).toBeGreaterThan(5 * chanceDeCriseNoCasamento(80, 0));
    const longe = quantos('separacao', (i) => { const e = comAmor(i, 8, 20, true); e.entidades['amor']!.n['magoa'] = 30; return e; });
    expect(longe).toBeGreaterThan(3 * Math.max(1, quantos('separacao', (i) => comAmor(i, 8, 90, true))));
  });
});

describe('o perdão', () => {
  it('voltar a pedir amolece no perdão, e pesa contra em qualquer outro pedido', () => {
    const d = { chance: 0.3, motivos: [] };
    expect(comRepeticao(d, 'perdao', 1, undefined).chance).toBeGreaterThan(0.3);
    expect(comRepeticao(d, 'dinheiro', 1, undefined).chance).toBeLessThan(0.3);
  });
});

describe('o porquê de uma derrota na urna', () => {
  it('nunca é o cargo que a pessoa já tinha', () => {
    let derrotas = 0;
    for (let s = 0; s < 80; s++) {
      const { e } = jogar(c, ESTRATEGIAS[s % 4]!, 910_000 + s, undefined);
      const porId = new Map(e.historico.map((h) => [h.id, h]));
      for (const h of e.historico) {
        const esc = h.escolha && c.porId.get(h.ref ?? '')?.escolhas?.[h.escolha.indice];
        if (!esc || !esc.teste?.eleicao || esc.teste.eleicao === 'mesmo' || h.mudancas?.some((m) => m.c === 'eu.cargo')) continue;
        derrotas++;
        expect(porId.get(h.porque ?? 0)?.mudancas?.some((m) => m.c === 'eu.cargo' && m.t) ?? false).toBe(false);
      }
    }
    expect(derrotas).toBeGreaterThan(5);
  }, 120_000);
});

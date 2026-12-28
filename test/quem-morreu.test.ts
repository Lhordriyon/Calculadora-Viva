/** Quem morreu não sente nem ganha nada depois (I-284): o almoço de domingo aproximava o pai morto. */
import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { aplicarEfeitos } from '../src/motor/efeitos.ts';
import { criarRng } from '../src/motor/rng.ts';
import type { EstadoVida, Mudanca } from '../src/motor/tipos.ts';
import type { Problema } from '../src/motor/conteudo.ts';
import { verificarReferencias } from '../src/motor/validacao.ts';
import { nascer } from '../src/motor/vida.ts';
import { conteudoCom, escolhaSimples, passo } from './apoio.ts';

const c = carregarConteudo();
function semOPai(): EstadoVida {
  const e = nascer(c, { semente: 2, ano: 2026, origem: { familia: 'acolhedora' } } as never);
  Object.assign(e.entidades['pai']!, { vivo: false, morte: e.ano - 3 });
  return e;
}

describe('quem morreu fica fora dos efeitos', () => {
  it('o mesmo bloco aproxima a mãe e não mexe no pai que se foi', () => {
    const e = semOPai();
    const reg: Mudanca[] = [];
    e.entidades['mae']!.n['vinculo'] = 40;
    aplicarEfeitos(e, c, { 'mae.vinculo': 5, 'pai.vinculo': 5, 'pai.dinheiro': 1000, transferir: { de: 'mae', para: 'pai', valor: 100 }, marcas: ['pai.aposentado'] } as never, { reg, ator: undefined, origem: 0, valores: {} } as never);
    expect(e.entidades['mae']!.n['vinculo']).toBe(45);
    expect(reg.filter((m) => m.c.startsWith('pai.'))).toEqual([]);
    expect(e.entidades['pai']!.q['aposentado']).toBeUndefined();
  });
  it('em vidas inteiras, nada muda em quem já tinha morrido', () => {
    for (let s = 1; s <= 12; s++) {
      const e = nascer(c, { semente: s, ano: 2026 });
      const r = criarRng(s);
      while (e.vivo) passo(e, c, r, 'aleatoria');
      for (const h of e.historico) for (const m of h.mudancas ?? []) {
        const quem = e.entidades[m.c.split('.')[0]!];
        if (m.d === undefined || quem?.id === 'eu' || quem?.tipo !== 'pessoa' || quem.vivo !== false || quem.morte === undefined || quem.morte >= h.ano) continue;
        expect(['papel', 'saida'], `semente ${s}, ${h.ref}: ${m.c}`).toContain(m.r);
      }
    }
  });
  it('o validador recusa a cena sobre quem morreu que muda o que essa pessoa sente', () => {
    const s = { id: 'x_morto', idade: [20, 60], ator: ['mae'], condicoes: { 'ator.vivo': false }, texto: 'Você sonhou com {ator.quem}.', resumo: 'sonhou', escolhas: [escolhaSimples('Lembrar', { 'ator.vinculo': 3, felicidade: 1 })] };
    const problemas: Problema[] = [];
    verificarReferencias(conteudoCom([s]), problemas);
    expect(JSON.stringify(problemas)).toMatch(/quem morreu não sente mais nada/);
  });
});

import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { lancar, novaEntrada } from '../src/motor/livro.ts';
import { anoDaImitacao, ENSINA } from '../src/motor/mimesis.ts';
import { novaEntidade } from '../src/motor/pessoas.ts';
import type { EstadoVida } from '../src/motor/tipos.ts';
import { nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();

function comFilho(costumes: string[], n: Record<string, number> = { vinculo: 70, magoa: 0 }): EstadoVida {
  const e = nascer(c, { semente: 8, ano: 2026 });
  const f = novaEntidade({ id: 'filho', tipo: 'pessoa', nome: 'Davi', genero: 'm', nascimento: 2060, vivo: true });
  f.n = { ...f.n, ...n };
  f.t['traco'] = 'brigao';
  e.entidades['filho'] = f;
  costumes.forEach((costume, i) => {
    e.ano = 2066 + i;
    e.idade = e.ano - 2026;
    const h = novaEntrada(e, { tipo: 'evento', causa: 'escolha', ref: `x${i}`, texto: '' });
    h.escolha = { indice: 0, texto: '', resumo: 'fez', costume };
    lancar(e, h, []);
  });
  e.ano = 2075;
  e.idade = 49;
  return e;
}

describe('Mímesis: o filho pega o jeito que viu', () => {
  it('o costume mais visto vira o traço, com as escolhas de causa, e a cena vem no ano seguinte', () => {
    const e = comFilho(['trabalho', 'trabalho', 'trabalho', 'presente']);
    anoDaImitacao(e, c);
    expect(e.entidades['filho']!.t['traco']).toBe('trabalhador');
    const h = e.historico.at(-1)!;
    expect(h.causas).toHaveLength(3);
    expect(e.agenda).toContainEqual(expect.objectContaining({ evento: 'o_seu_jeito_nele', ano: 2076, ator: 'filho', origem: h.id }));
  });
  it('longe, magoado, sem exemplo claro ou com pouco exemplo, ninguém imita', () => {
    for (const e of [
      comFilho(['trabalho', 'trabalho', 'trabalho'], { vinculo: 30, magoa: 0 }),
      comFilho(['trabalho', 'trabalho', 'trabalho'], { vinculo: 70, magoa: 40 }),
      comFilho(['trabalho', 'trabalho', 'trabalho', 'risco', 'risco', 'risco']),
      comFilho(['trabalho', 'trabalho']),
    ]) {
      anoDaImitacao(e, c);
      expect(e.entidades['filho']!.t['traco']).toBe('brigao');
    }
  });
  it('todo jeito ensinado existe', () => {
    for (const t of Object.values(ENSINA)) expect(c.tracos.has(t!), t).toBe(true);
  });
});

/** A cena vivida com uma pessoa não volta na mesma vida com outra (I-435), a não ser o marco de cada uma. */
import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { criarRng } from '../src/motor/rng.ts';
import { elegivel, marcarVisto } from '../src/motor/storylets.ts';
import { nascer } from '../src/motor/vida.ts';
import { passo } from './apoio.ts';
import { conteudoCom, escolhaSimples } from './apoio.ts';

const base = { idade: [10, 90], ator: ['mae', 'pai'], texto: 'Uma cena com {ator}, na cozinha.', resumo: 'viveu uma cena', escolhas: [escolhaSimples('Uma', { felicidade: 1 }), escolhaSimples('Outra', { felicidade: -1 })] };

describe('uma cena, uma vez', () => {
  it('o fundo da família é um só; o marco de cada pessoa vale para cada uma', () => {
    const c = conteudoCom([{ ...base, id: 'uma_so' }, { ...base, id: 'de_cada_um', cadaUm: true }]);
    const e = nascer(c, { semente: 3, ano: 2026 });
    const r = criarRng(3);
    while (e.vivo && (e.idade < 15 || e.pendente)) passo(e, c, r);
    for (const p of ['mae', 'pai']) delete e.entidades[p]!.q['ausente'];
    e.vistos = {};
    const [so, cada] = [c.porId.get('uma_so')!, c.porId.get('de_cada_um')!];
    expect(elegivel(so, e, 'pai')).toBe(true);
    marcarVisto(e, so, 'mae');
    marcarVisto(e, cada, 'mae');
    expect(elegivel(so, e, 'pai')).toBe(false);
    expect(elegivel(cada, e, 'pai')).toBe(true);
  });

  it('em vidas jogadas, nenhuma cena sem data marcada aparece com duas pessoas', () => {
    const c = carregarConteudo();
    for (let s = 1; s <= 12; s++) {
      const e = nascer(c, { semente: s * 31, ano: 2026 });
      const r = criarRng(s);
      while (e.vivo) passo(e, c, r);
      const com = new Map<string, Set<string>>();
      for (const h of e.historico) {
        const x = h.ref ? c.porId.get(h.ref) : undefined;
        if (!x || !h.ator || x.tipo === 'acao' || x.repetivel || x.apenasAgendado || x.cadaUm) continue;
        com.set(x.id, (com.get(x.id) ?? new Set()).add(h.ator));
      }
      for (const [id, atores] of com) expect(atores.size, id).toBe(1);
    }
  }, 180_000);
});

import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { regrasDosPersonagens } from '../src/motor/familia.ts';
import { apertoDaPessoa, corpoDaPessoa, epocaNoSetor, riscoDaEpidemia } from '../src/motor/mirmidones.ts';
import { lancar, novaEntrada } from '../src/motor/livro.ts';
import type { EstadoVida, Mudanca } from '../src/motor/tipos.ts';
import { nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();
const vida = (): EstadoVida => {
  const e = nascer(c, { semente: 71, ano: 2026, origem: { classe: 2 } });
  e.entidades['pais']!.n['saude'] = 50;
  return e;
};
const epidemia = (e: EstadoVida): number => {
  const h = novaEntrada(e, { tipo: 'mundo', causa: 'regra', ref: 'terra:epidemia', texto: 'Uma epidemia.' });
  lancar(e, h, []);
  e.entidades['lugar']!.q['epidemia'] = { v: 1, ano: e.ano, idade: e.idade, causa: h.id };
  return h.id;
};

describe('as outras pessoas sob as mesmas regras (Mirmídones)', () => {
  it('sem nada acontecendo, nada muda', () => {
    const e = vida();
    expect(corpoDaPessoa(e, e.entidades['mae']!)).toBeCloseTo(1, 5);
    expect(epocaNoSetor(e, c, 'comercio')).toBe(1);
  });
  it('a epidemia pega quem mora perto, e mais quem já está fraco', () => {
    const e = vida();
    epidemia(e);
    const mae = e.entidades['mae']!;
    mae.n['saude'] = 80;
    const forte = riscoDaEpidemia(e, mae);
    mae.n['saude'] = 20;
    expect(forte).toBeGreaterThan(1);
    expect(riscoDaEpidemia(e, mae)).toBeGreaterThan(forte);
    mae.q['mora_longe'] = { v: 1, ano: e.ano, idade: 0, causa: null };
    expect(riscoDaEpidemia(e, mae)).toBe(1);
  });
  it('o posto ruim pesa em quem depende dele, e a reserva livra do aperto', () => {
    const e = vida();
    e.entidades['pais']!.n['saude'] = 10;
    const mae = e.entidades['mae']!;
    mae.n['dinheiro'] = 0;
    expect(corpoDaPessoa(e, mae)).toBeGreaterThan(1);
    mae.n['renda'] = 5000;
    expect(apertoDaPessoa(e, mae, 40)).toBeGreaterThan(0);
    expect(apertoDaPessoa(e, mae, 10)).toBe(0);
    mae.n['dinheiro'] = 90_000_000;
    expect(corpoDaPessoa(e, mae)).toBeCloseTo(1, 5);
    expect(apertoDaPessoa(e, mae, 40)).toBe(0);
  });
  it('quem morre da epidemia aponta a epidemia, e a frase diz isso', () => {
    let achou = 0;
    for (let s = 0; s < 400 && achou < 3; s++) {
      const e = vida();
      e.rng = criar(s);
      const id = epidemia(e);
      const mae = e.entidades['mae']!;
      mae.nascimento = e.ano - 84;
      mae.n['saude'] = 15;
      const reg: Mudanca[] = [];
      regrasDosPersonagens(e, c, reg);
      const h = e.historico.find((x) => x.ref === 'regra:faleceu' && x.ator === 'mae');
      if (!h?.texto.includes('na epidemia')) continue;
      expect(h.causas).toContain(id);
      achou++;
    }
    expect(achou).toBe(3);
  });
});

function criar(s: number): EstadoVida['rng'] {
  return nascer(c, { semente: s + 1000, ano: 2026 }).rng;
}

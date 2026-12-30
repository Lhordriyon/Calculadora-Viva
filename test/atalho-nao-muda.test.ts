/** O filtro barato e a soma guardada são atalhos: têm de dar a mesma resposta que a conta inteira (I-524). */
import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { comEstadoParado, patrimonioTotal } from '../src/motor/campos.ts';
import { decidir } from '../src/motor/robos.ts';
import { criarRng } from '../src/motor/rng.ts';
import { atoresPossiveis, cabeCom, comQuemCabe, elegivel, naHora } from '../src/motor/storylets.ts';
import { avancarAno, escolher, nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();

describe('o atalho dá a mesma resposta que a conta inteira', () => {
  it('quem cabe em cada cena é o mesmo, com e sem o filtro barato', () => {
    let coube = 0;
    for (const semente of [3, 14, 27]) {
      const e = nascer(c, { semente, ano: 2026 });
      const robo = criarRng(semente);
      while (e.vivo && e.idade < 75) {
        if (e.pendente) {
          escolher(e, c, decidir('arriscada', e, c, robo));
          continue;
        }
        if (e.idade % 9 === 0) {
          for (const s of c.storylets) {
            const inteira = atoresPossiveis(s, e).filter((a) => elegivel(s, e, a));
            expect(comEstadoParado(e, () => comQuemCabe(s, e)), `${s.id}, aos ${e.idade}`).toEqual(inteira);
            for (const a of atoresPossiveis(s, e)) if (a !== undefined) expect(naHora(s, e) && cabeCom(s, e, a), `${s.id} com ${a}`).toBe(inteira.includes(a));
            coube += inteira.length;
          }
        }
        avancarAno(e, c);
      }
    }
    expect(coube).toBeGreaterThan(200);
  });

  it('o patrimônio guardado vale só enquanto nada muda, e só para a vida que perguntou', () => {
    const [a, b] = [nascer(c, { semente: 5, ano: 2026 }), nascer(c, { semente: 6, ano: 2026 })];
    a.entidades['eu']!.n['dinheiro'] = 1000;
    b.entidades['eu']!.n['dinheiro'] = 77;
    const antes = patrimonioTotal(a);
    comEstadoParado(a, () => {
      expect(patrimonioTotal(a)).toBe(antes);
      expect(patrimonioTotal(b)).not.toBe(antes);
    });
    a.entidades['eu']!.n['dinheiro'] = 5000;
    expect(patrimonioTotal(a)).toBe(antes + 4000);
    expect(() => comEstadoParado(a, () => { throw new Error('x'); })).toThrow('x');
    a.entidades['eu']!.n['dinheiro'] = 6000;
    expect(patrimonioTotal(a)).toBe(antes + 5000);
  });
});

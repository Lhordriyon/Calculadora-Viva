import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { operar } from '../src/motor/carteira.ts';
import { dinheiroDoMundo } from '../src/motor/moeda.ts';
import { decidir } from '../src/motor/robos.ts';
import { comRamo, criarRng } from '../src/motor/rng.ts';
import type { EstadoVida } from '../src/motor/tipos.ts';
import { avancarAno, escolher, nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();

/** Uma vida até os 24, com dinheiro para abrir empresa. */
function ate24(semente: number): EstadoVida {
  const e = nascer(c, { semente, ano: 2026 });
  const robo = criarRng(semente);
  while (e.vivo && e.idade < 24) {
    avancarAno(e, c);
    if (e.pendente) escolher(e, c, decidir('cautelosa', e, c, robo));
  }
  e.entidades['eu']!.n['dinheiro'] = 3_000_000;
  e.entidades['mercado']!.n['dinheiro']! -= dinheiroDoMundo(e);
  return e;
}

describe('sorteio por domínio', () => {
  it('um ramo não gasta o sorteio da vida', () => {
    const e = { rng: criarRng(9) };
    comRamo(e, 'a', () => { for (let i = 0; i < 50; i++) e.rng.s++; });
    expect(e.rng).toEqual(criarRng(9));
  });

  it('o ano e os comandos não gastam o sorteio da vida', () => {
    const e = ate24(3);
    const sorte = structuredClone(e.rng);
    operar(e, c, { tipo: 'abrir', setor: 'comercio', valor: 100_000 });
    avancarAno(e, c);
    if (e.pendente) escolher(e, c, 0);
    expect(e.rng).toEqual(sorte);
  });

  it('abrir empresa e delegar não muda o corpo nem a doença dos pais no ano seguinte', () => {
    let conferidas = 0;
    for (let semente = 1; semente <= 25; semente++) {
      const sem = ate24(semente);
      if (!sem.vivo) continue;
      const com = structuredClone(sem);
      operar(com, c, { tipo: 'abrir', setor: 'tecnologia', valor: 1_600_000 });
      operar(com, c, { tipo: 'sisic', ativo: true, completo: true });
      avancarAno(sem, c);
      avancarAno(com, c);
      for (const papel of ['mae', 'pai', 'avo', 'irmao']) {
        const [a, b] = [sem.entidades[papel], com.entidades[papel]];
        if (!a) continue;
        expect([papel, semente, b?.vivo, !!b?.q['doente']]).toEqual([papel, semente, a.vivo, !!a.q['doente']]);
        conferidas++;
      }
    }
    expect(conferidas).toBeGreaterThan(40);
  });

  it('comprar outra coisa antes não muda a resposta da vaga', () => {
    let conferidas = 0;
    for (let semente = 1; semente <= 120 && conferidas < 8; semente++) {
      const antes = ate24(semente);
      if (!antes.vivo) continue;
      const depois = structuredClone(antes);
      operar(depois, c, { tipo: 'abrir', setor: 'comercio', valor: 100_000 });
      const resposta = (e: EstadoVida) => {
        try { return operar(e, c, { tipo: 'candidatar', carreira: 'cantor' }).resumo; } catch { return null; }
      };
      const a = resposta(antes);
      if (a) expect(resposta(depois)).toBe(a);
      if (a) conferidas++;
    }
    expect(conferidas).toBeGreaterThan(3);
  });
});

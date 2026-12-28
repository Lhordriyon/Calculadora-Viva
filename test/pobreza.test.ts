import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { APERTO_NO_CORPO, FOME_NO_CORPO } from '../src/motor/regras.ts';
import { ganhar } from '../src/motor/livro.ts';
import { misturar } from '../src/motor/rng.ts';
import type { EstadoVida } from '../src/motor/tipos.ts';
import { alvoDoCorpo, nascer, pobrezaNoCorpo } from '../src/motor/vida.ts';
import { viverAteOFim } from './apoio.ts';

const c = carregarConteudo();

function adulto(n: Record<string, number>): EstadoVida {
  const e = nascer(c, { semente: 71, ano: 2026, origem: { classe: 0 } });
  e.idade = 35;
  e.ano = e.anoNascimento + 35;
  Object.assign(e.entidades['eu']!.n, { dinheiro: 0, poupanca: 0, renda_fixa: 0, acoes: 0, divida: 0, renda: 12_000 }, n);
  return e;
}

describe('a pobreza pesa no corpo (I-292)', () => {
  it('o corpo cresce até onde a casa deixou', () => {
    const alvo = (classe: number) => alvoDoCorpo(nascer(c, { semente: 71, ano: 2026, origem: { classe } }), c);
    expect(alvo(0)).toBeLessThan(alvo(1));
    expect(alvo(1)).toBeLessThan(alvo(3));
    expect(alvo(3)).toBeLessThan(alvo(5));
  });

  it('o aperto cobra, a fome cobra mais, e a reserva ou o salário livram', () => {
    const aperto = pobrezaNoCorpo(adulto({}));
    expect(aperto).toBeGreaterThan(APERTO_NO_CORPO * 0.5);
    const fome = adulto({});
    ganhar(fome, [], 'eu', 'privacao', null);
    expect(pobrezaNoCorpo(fome)).toBe(FOME_NO_CORPO);
    expect(aperto).toBeLessThan(FOME_NO_CORPO);
    expect(pobrezaNoCorpo(adulto({ dinheiro: 50_000 }))).toBe(0);
    expect(pobrezaNoCorpo(adulto({ renda: 48_000 }))).toBe(0);
  });

  it('quem nasce na extrema pobreza vive menos que quem nasce muito rico', () => {
    const media = (classe: number): number => {
      let soma = 0;
      for (let i = 0; i < 100; i++) soma += viverAteOFim(nascer(c, { semente: misturar(5120, i), ano: 2026, origem: { classe } }), c, i, 'primeira').idade;
      return soma / 100;
    };
    expect(media(5) - media(0)).toBeGreaterThan(2);
  }, 120_000);
});

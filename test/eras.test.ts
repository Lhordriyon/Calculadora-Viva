import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { motivoParaNaoOperarCarreira } from '../src/motor/carreira.ts';
import { anoDoSaber, anosAteAProximaEra, corpoNaEra, eraDe, vagasNaEra } from '../src/motor/eras.ts';
import { conferirEstado } from '../src/motor/invariantes.ts';
import type { EstadoVida } from '../src/motor/tipos.ts';
import { nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();

/** Passa `anos` só do saber, com a tecnologia dada, e devolve o ano em que cada época começou. */
function passar(e: EstadoVida, anos: number, tecnologia: number): number[] {
  const mudou: number[] = [];
  for (let i = 0; i < anos; i++) {
    e.ano++;
    e.idade++;
    e.entidades['pais']!.n['tecnologia'] = tecnologia;
    const antes = eraDe(e, c).id;
    anoDoSaber(e, c, []);
    if (eraDe(e, c).id !== antes) mudou.push(e.ano);
  }
  return mudou;
}

describe('as épocas (I-292, Chronos)', () => {
  it('o que se inventa se acumula: uma vida comum vê três épocas chegarem, e o país com mais ciência chega antes', () => {
    const comum = passar(nascer(c, { semente: 5, ano: 2026 }), 75, 50);
    const ciencia = passar(nascer(c, { semente: 5, ano: 2026 }), 75, 85);
    const cortada = passar(nascer(c, { semente: 5, ano: 2026 }), 75, 15);
    expect(comum.length).toBe(3);
    expect(ciencia[0]!).toBeLessThan(comum[0]!);
    expect(comum[0]!).toBeLessThan(cortada[0]!);
  });

  it('a época fecha vagas, abre ofícios e muda o corpo', () => {
    const e = nascer(c, { semente: 6, ano: 2026 });
    e.idade = 30;
    e.ano = e.anoNascimento + 30;
    Object.assign(e.entidades['eu']!.n, { inteligencia: 80, saude: 80 });
    const atendente = c.mundo.carreiras.find((k) => k.id === 'telemarketing')!;
    expect(vagasNaEra(e, atendente)).toBe(1);
    expect(motivoParaNaoOperarCarreira(e, c, { tipo: 'candidatar', carreira: 'treinador_de_maquinas' })).toMatch(/época/);
    const corpo = corpoNaEra(e);
    e.entidades['pais']!.n['epoca'] = 2;
    expect(vagasNaEra(e, atendente)).toBeLessThan(0.5);
    expect(motivoParaNaoOperarCarreira(e, c, { tipo: 'candidatar', carreira: 'treinador_de_maquinas' }) ?? '').not.toMatch(/época/);
    expect(corpoNaEra(e)).toBeLessThan(corpo);
  });

  it('o save de antes das épocas entra na que o ano pede, sem notícia atrasada', () => {
    const e = nascer(c, { semente: 7, ano: 2026 });
    e.ano = 2100;
    const antes = e.agenda.length;
    anoDoSaber(e, c, []);
    expect(eraDe(e, c).id).toBe('luz');
    expect(e.historico.at(-1)!.calada).toBe(true);
    expect(e.agenda.length).toBe(antes);
    expect(anosAteAProximaEra(e, c)).toBeGreaterThan(20);
  });
});

describe('as leis de base (I-293)', () => {
  it('Taxis: quem segue casado com quem morreu é um erro que a conferência acha', () => {
    const e = nascer(c, { semente: 8, ano: 2026 });
    expect(conferirEstado(e, c)).toEqual([]);
    e.entidades['eu']!.q['casado'] = { v: 1, ano: e.ano, idade: e.idade, causa: null };
    e.entidades['amor'] = { ...structuredClone(e.entidades['mae']!), id: 'amor', vivo: false, morte: e.ano };
    expect(conferirEstado(e, c)).toContain('quem joga segue casado com quem já morreu');
  });
});

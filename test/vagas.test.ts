import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { chanceDeEntrar, defCarreira, motivoParaNaoOperarCarreira } from '../src/motor/carreira.ts';
import { operar } from '../src/motor/carteira.ts';
import { lugarNaFila, ramoNaCidade, semVaga, vagasDe } from '../src/motor/vagas.ts';
import type { EstadoVida } from '../src/motor/tipos.ts';
import { nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();

function adulto(semente: number): EstadoVida {
  const e = nascer(c, { semente, ano: 2026 });
  e.idade = 25;
  e.ano = e.anoNascimento + 25;
  Object.assign(e.entidades['eu']!.n, { saude: 80, inteligencia: 60, aparencia: 60 });
  return e;
}

describe('as vagas (I-292, Ergane)', () => {
  it('a mesma cidade tem as mesmas vagas no mesmo ano, sem gastar sorteio; o trabalho que não exige nada sempre tem', () => {
    for (let i = 0; i < 40; i++) {
      const e = adulto(600 + i);
      const antes = structuredClone(e.rng);
      for (const k of c.mundo.carreiras) {
        expect(vagasDe(e, k)).toBe(vagasDe(e, k));
        if (!k.requisitos) expect(vagasDe(e, k)).toBeGreaterThan(0);
      }
      expect(e.rng).toEqual(antes);
    }
  });

  it('sem vaga, não dá para tentar, e o jogo diz por quê', () => {
    const juiz = defCarreira(c, 'juiz')!;
    const anos = Array.from({ length: 60 }, (_, i) => adulto(700 + i)).filter((e) => semVaga(e, juiz) !== null);
    expect(anos.length).toBeGreaterThan(5);
    expect(anos.length).toBeLessThan(60);
    expect(semVaga(anos[0]!, juiz)).toBe('não abriu concurso este ano');
    const piloto = defCarreira(c, 'piloto')!;
    for (let i = 0; i < 80; i++) {
      const e = adulto(800 + i);
      if (vagasDe(e, piloto) > 0) continue;
      expect(motivoParaNaoOperarCarreira({ ...e }, c, { tipo: 'candidatar', carreira: 'piloto' })).toMatch(/não abriu vaga|exige/);
    }
  });

  it('o desemprego da cidade e o ramo forte nela mudam a chance', () => {
    const def = defCarreira(c, 'cozinheiro')!;
    const e = adulto(41);
    e.entidades['lugar']!.n['desemprego'] = 0.05;
    const boa = chanceDeEntrar(e, def);
    e.entidades['lugar']!.n['desemprego'] = 0.2;
    expect(chanceDeEntrar(e, def)).toBeLessThan(boa);
    expect(new Set(c.mundo.cidades.map((x) => ramoNaCidade(e, x.nome, def.setor).toFixed(3))).size).toBeGreaterThan(20);
  });

  it('quem tenta e não passa vê o lugar na fila, e no ano seguinte passa na frente', () => {
    let vistos = 0;
    for (let i = 0; i < 200 && vistos < 10; i++) {
      const e = adulto(900 + i);
      e.entidades['eu']!.n['inteligencia'] = 30;
      const def = defCarreira(c, 'cozinheiro')!;
      const { texto } = operar(e, c, { tipo: 'candidatar', carreira: 'cozinheiro' });
      if (!/não passou/.test(texto)) continue;
      vistos++;
      expect(texto).toMatch(/Ficou em \d+º para (uma vaga|\d+ vagas)/);
      const nova = structuredClone(e);
      nova.historico = nova.historico.filter((h) => h.ref !== 'carreira:candidatar');
      e.ano++;
      nova.ano++;
      expect(chanceDeEntrar(e, def)).toBeGreaterThan(chanceDeEntrar(nova, def));
    }
    expect(vistos).toBe(10);
    expect(lugarNaFila(0.5, 0.5, 3, 30)).toBe(4);
    expect(lugarNaFila(0.999, 0.5, 3, 30)).toBeLessThanOrEqual(30);
  });
});

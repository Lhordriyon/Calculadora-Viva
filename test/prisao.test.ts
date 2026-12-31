import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { momentosEntre } from '../src/arte/quando.ts';
import { acoesPossiveis } from '../src/motor/acoes.ts';
import { NA_PRISAO, SOLTURA } from '../src/motor/dike.ts';
import { decidir } from '../src/motor/robos.ts';
import { criarRng } from '../src/motor/rng.ts';
import type { EstadoVida } from '../src/motor/tipos.ts';
import { avancarAno, escolher, nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();
const DE_LA = new Set(['o_primeiro_dia_la_dentro', 'dia_de_visita', 'domingo_sem_visita', SOLTURA]);

function ate(semente: number, idade: number): EstadoVida {
  const e = nascer(c, { semente, ano: 2026 });
  const r = criarRng(semente);
  while (e.vivo && e.idade < idade) {
    avancarAno(e, c);
    while (e.vivo && e.pendente) escolher(e, c, decidir('cautelosa', e, c, r));
  }
  return e;
}
/** Marca o mandado para este ano e avança até ele chegar. */
function comMandado(semente: number): EstadoVida | null {
  const e = ate(semente, 30);
  if (!e.vivo) return null;
  e.agenda.push({ evento: 'o_mandado_dos_papeis', ano: e.ano + 1, origem: null });
  const r = criarRng(semente + 1);
  for (let k = 0; k < 6 && e.vivo; k++) {
    avancarAno(e, c);
    while (e.vivo && e.pendente && e.pendente.storylet !== 'o_mandado_dos_papeis') escolher(e, c, decidir('cautelosa', e, c, r));
    if (e.pendente?.storylet === 'o_mandado_dos_papeis') return e;
  }
  return null;
}

describe('a prisão é de verdade (Carne e Osso, etapa 3)', () => {
  it('quem estende os pulsos fica preso, só vive o que é de lá dentro, e a porta abre no ano marcado', () => {
    let presos = 0;
    for (let semente = 300; semente < 330; semente++) {
      const e = comMandado(semente);
      if (!e) continue;
      const antes = structuredClone(e);
      escolher(e, c, 0);
      expect(e.entidades['eu']!.q[NA_PRISAO]).toBeTruthy();
      expect(e.entidades['eu']!.n['renda']).toBe(0);
      expect(momentosEntre(antes, e, c).map((m) => m.id)).toContain('prisao');
      presos++;
      const entrou = e.ano;
      const r = criarRng(semente + 2);
      while (e.vivo && e.entidades['eu']!.q[NA_PRISAO] && e.ano - entrou < 12) {
        avancarAno(e, c);
        // A ficha do ano só oferece o que se faz lá dentro.
        if (e.vivo && e.entidades['eu']!.q[NA_PRISAO] && !e.pendente) for (const a of acoesPossiveis(e, c)) expect(a.s.condicoes?.marcas).toContain(NA_PRISAO);
        while (e.vivo && e.pendente) {
          const s = c.porId.get(e.pendente.storylet)!;
          if (e.entidades['eu']!.q[NA_PRISAO]) expect(DE_LA.has(s.id) || s.condicoes?.marcas?.includes(NA_PRISAO)).toBe(true);
          escolher(e, c, s.id === SOLTURA ? 0 : decidir('cautelosa', e, c, r));
        }
      }
      if (!e.vivo) continue;
      expect(e.entidades['eu']!.q[NA_PRISAO]).toBeFalsy();
      expect(e.entidades['eu']!.q['ex_detento']).toBeTruthy();
      expect(e.ano - entrou).toBeGreaterThanOrEqual(3);
      expect(e.ano - entrou).toBe(3);
    }
    expect(presos).toBeGreaterThan(15);
  });

  it('se a soltura some da agenda, o motor marca outra: ninguém fica preso para sempre', () => {
    const e = comMandado(301)!;
    escolher(e, c, 0);
    e.agenda = e.agenda.filter((a) => a.evento !== SOLTURA);
    const entrou = e.ano;
    const r = criarRng(9);
    while (e.vivo && e.entidades['eu']!.q[NA_PRISAO] && e.ano - entrou < 15) {
      avancarAno(e, c);
      while (e.vivo && e.pendente) escolher(e, c, e.pendente.storylet === SOLTURA ? 0 : decidir('cautelosa', e, c, r));
    }
    if (e.vivo) {
      expect(e.entidades['eu']!.q[NA_PRISAO]).toBeFalsy();
      expect(e.ano - entrou).toBeLessThanOrEqual(8);
    }
  });
});

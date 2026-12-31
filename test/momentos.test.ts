import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { figurante } from '../src/arte/elenco.ts';
import { ALTURA_DO_MOMENTO, MOMENTOS, pintarMomento, type Elenco, type Momento } from '../src/arte/momentos.ts';
import { momentosEntre, O_MILHAO } from '../src/arte/quando.ts';
import { PALETA, Quadro, VAZIO } from '../src/arte/quadro.ts';
import { decidir } from '../src/motor/robos.ts';
import { criarRng } from '../src/motor/rng.ts';
import { avancarAno, escolher, nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();
const elenco = (extra: Partial<Elenco> = {}): Elenco => ({ eu: figurante('eu', 34, false, 'social'), par: figurante('par', 31, true, 'florido'), bebe: figurante('be', 0, true, 'body'), nome: 'TESTE', iso: 'PRT', nivel: 4, era: 'telas', semente: 5, ...extra });
const pintar = (m: Momento, t: number, e = elenco()): Quadro => { const q = new Quadro(200, ALTURA_DO_MOMENTO, 9); pintarMomento(q, m, t, e); return q; };
/** O que o celular mostra: os 160 do meio. */
const aVista = (q: Quadro): string => { const r = new Quadro(160, ALTURA_DO_MOMENTO); r.colar(q, -20, 0); return Array.from(r.p).join(','); };

describe('os doze momentos grandes (Carne e Osso, etapa 3)', () => {
  it('são doze, com os cinco obrigatórios', () => {
    expect(MOMENTOS).toHaveLength(12);
    for (const m of ['casamento', 'prisao', 'fama', 'falencia', 'morte'] as const) expect(MOMENTOS).toContain(m);
  });

  it('cada um tem a sua cena: nenhuma igual a outra, todas dentro da paleta, sem buraco', () => {
    const vistas = new Set<string>();
    for (const m of MOMENTOS) {
      const q = pintar(m, 20);
      for (const v of q.p) expect(v === VAZIO || v < PALETA.length, m).toBe(true);
      expect(Array.from(q.p).filter((v) => v === VAZIO).length, `${m}: buraco na cena`).toBe(0);
      expect(new Set(q.p).size, `${m}: poucas cores`).toBeGreaterThan(8);
      vistas.add(aVista(q));
    }
    expect(vistas.size).toBe(12);
  });

  it('toda cena se mexe, e o mesmo quadro sai sempre igual', () => {
    for (const m of MOMENTOS) {
      expect(aVista(pintar(m, 12)), `${m} parado`).not.toBe(aVista(pintar(m, 13)));
      expect(aVista(pintar(m, 30)), `${m} parado depois da entrada`).not.toBe(aVista(pintar(m, 37)));
      expect(aVista(pintar(m, 21))).toBe(aVista(pintar(m, 21)));
    }
  });

  it('quem aparece é quem vive o momento: outro rosto, outra cena', () => {
    for (const m of MOMENTOS) expect(aVista(pintar(m, 20, elenco({ eu: figurante('outra', 60, true, 'florido') }))), m).not.toBe(aVista(pintar(m, 20)));
  });

  it('em vidas jogadas, os momentos da vida comum chegam, uma morte por vida, e nenhum sem a mudança que o causa', () => {
    const vezes: Partial<Record<Momento, number>> = {};
    const estrategias = ['primeira', 'cautelosa', 'arriscada', 'aleatoria'] as const;
    for (let semente = 1; semente <= 24; semente++) {
      const e = nascer(c, { semente, ano: 2026 });
      const r = criarRng(semente);
      let mortes = 0;
      const passo = (f: () => void): void => {
        const antes = structuredClone(e);
        f();
        for (const m of momentosEntre(antes, e, c)) {
          vezes[m.id] = (vezes[m.id] ?? 0) + 1;
          const eu = e.entidades['eu']!;
          if (m.id === 'morte') mortes++;
          if (m.id === 'casamento') expect(eu.q['casado'] && !antes.entidades['eu']!.q['casado']).toBeTruthy();
          if (m.id === 'filho') expect(antes.entidades[m.quem!]).toBeUndefined();
          if (m.id === 'luto') expect(e.entidades[m.quem!]!.vivo === false && antes.entidades[m.quem!]!.vivo !== false).toBe(true);
          if (m.id === 'formatura') expect(eu.q['formado']).toBeTruthy();
          if (m.id === 'aposentadoria') expect(eu.q['aposentado']).toBeTruthy();
          if (m.id === 'posse') expect(eu.t['cargo']).toBeTruthy();
        }
      };
      while (e.vivo) {
        passo(() => avancarAno(e, c));
        while (e.vivo && e.pendente) passo(() => escolher(e, c, decidir(estrategias[semente % 4]!, e, c, r)));
      }
      expect(mortes).toBe(1);
    }
    for (const m of ['casamento', 'filho', 'luto', 'formatura', 'aposentadoria', 'milhao'] as const) expect(vezes[m] ?? 0, m).toBeGreaterThan(3);
    expect(O_MILHAO).toBe(1_000_000);
  });
});

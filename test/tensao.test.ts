/**
 * Os robôs de tensão (docs/visao/convivio.md): cada um joga só para quebrar uma lei (scripts/tensao.ts). Aqui rodam com
 * poucas sementes; o túnel roda com muitas. E um erro plantado prova que o alarme deles toca.
 */
import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { ROBOS, rodarTensao } from '../scripts/tensao.ts';

const c = carregarConteudo();
const SEMENTES = [3, 11, 29, 47];

describe('os robôs de tensão', () => {
  it('há um para cada lei do convívio, e os extremos', () => {
    expect(ROBOS.filter((r) => r.familia === 'tensao').length).toBe(20);
    expect(ROBOS.filter((r) => r.familia === 'extremo').length).toBeGreaterThanOrEqual(6);
    expect(new Set(ROBOS.map((r) => r.nome)).size).toBe(ROBOS.length);
  });

  for (const robo of ROBOS)
    it(`${robo.nome}: ${robo.lei}`, { timeout: 60_000 }, () => {
      for (const s of robo.pesado ? [3] : robo.nome === 'Toca-Tudo' ? [3, 11] : SEMENTES) expect(rodarTensao(c, robo.nome, s).quebras, `semente ${s}`).toEqual([]);
    });

  it('o alarme toca: a regra estragada de propósito derruba o robô dela', () => {
    const ruim = structuredClone({ mundo: c.mundo });
    for (const x of ruim.mundo.classes) x.patrimonio = [Number.NaN, Number.NaN];
    expect(rodarTensao({ ...c, mundo: ruim.mundo }, 'Magnata', 3).quebras.join()).not.toBe('');
    const concurso = structuredClone({ mundo: c.mundo });
    for (const x of concurso.mundo.carreiras) if (x.estavel) x.chance = 5;
    expect(rodarTensao({ ...c, mundo: concurso.mundo }, 'Concurseiro', 3).quebras.join()).toMatch(/vagas num ano|todo ano/);
  });
});

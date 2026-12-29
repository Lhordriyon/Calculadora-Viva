/** Quem se elege governa (I-441), e quem foi embora não se aproxima num almoço em que não estava (I-440). */
import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { daSituacaoDeHoje } from '../src/motor/diretor.ts';
import { aplicarEfeitos } from '../src/motor/efeitos.ts';
import { decidir } from '../src/motor/robos.ts';
import { criarRng } from '../src/motor/rng.ts';
import { elegivel } from '../src/motor/storylets.ts';
import type { EstadoVida, Mudanca } from '../src/motor/tipos.ts';
import { avancarAno, escolher, nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();

function ate(idade: number): EstadoVida {
  for (let s = 1; s < 60; s++) {
    const e = nascer(c, { semente: s, ano: 2026 });
    const r = criarRng(s);
    while (e.vivo && e.idade < idade) {
      avancarAno(e, c);
      while (e.vivo && e.pendente) escolher(e, c, decidir('cautelosa', e, c, r));
    }
    if (!e.vivo || e.entidades['lugar']?.q['exterior']) continue;
    e.pendente = null;
    e.agenda = [];
    return e;
  }
  throw new Error('nenhuma vida serviu');
}

function eleger(e: EstadoVida, cargo: string, anos = 0): void {
  const eu = e.entidades['eu']!;
  eu.t['cargo'] = cargo;
  Object.assign(eu.n, { mandato: 3, popularidade: 55, saude: 85, felicidade: 75, dinheiro: 200_000 });
  eu.q['politico'] = { v: 1, ano: e.ano - anos, idade: e.idade - anos, causa: null };
  for (const s of c.storylets) if (s.situacao) delete e.vistos[s.id];
}

describe('quem governa', () => {
  it.each(['vereador', 'prefeito', 'deputado_federal', 'governador', 'presidente', 'rei', 'ditador'])('%s tem cena do próprio cargo', (cargo) => {
    const e = ate(42);
    eleger(e, cargo);
    const doCargo = daSituacaoDeHoje(e, c, undefined).filter((x) => x.s.situacao === 'no_cargo');
    expect(doCargo.length).toBeGreaterThanOrEqual(2);
  });

  it('quem não tem cargo não vê nenhuma delas', () => {
    const e = ate(42);
    e.entidades['eu']!.t['cargo'] = '';
    expect(c.storylets.filter((s) => s.situacao === 'no_cargo' && elegivel(s, e, undefined))).toEqual([]);
  });

  it('o trono e o mandato podem balançar mais de uma vez', () => {
    for (const id of ['queda_do_trono', 'queda_do_cargo']) {
      const s = c.porId.get(id)!;
      expect(s.repetivel, id).toBe(true);
      expect(s.intervalo, id).toBeGreaterThan(1);
    }
  });
});

describe('quem foi embora', () => {
  const almoco = { 'mae.vinculo': 4, 'pai.vinculo': 4 } as never;
  function laco(ausente: boolean, ator?: string): number {
    const e = ate(12);
    const pai = e.entidades['pai']!;
    Object.assign(pai, { vivo: true });
    pai.n['vinculo'] = 30;
    delete pai.q['ausente'];
    if (ausente) pai.q['ausente'] = { v: 1, ano: e.ano - 9, idade: 3, causa: null };
    const reg: Mudanca[] = [];
    aplicarEfeitos(e, c, almoco, { reg, ator, origem: 0, valores: {} });
    return pai.n['vinculo'];
  }
  it('não se aproxima no almoço de domingo', () => expect(laco(true)).toBe(30));
  it('mas a cena que é com ele vale', () => expect(laco(true, 'pai')).toBe(34));
  it('e quem ficou se aproxima', () => expect(laco(false)).toBe(34));
});

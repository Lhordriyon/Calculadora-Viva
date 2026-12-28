import { expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { lancar, novaEntrada, somar } from '../src/motor/livro.ts';
import { futuroDaMeta, prazoDe } from '../src/motor/pronoia.ts';
import { criarRng } from '../src/motor/rng.ts';
import type { Mudanca } from '../src/motor/tipos.ts';
import { nascer } from '../src/motor/vida.ts';
import { passo } from './apoio.ts';

const c = carregarConteudo();

it('Pronoia: a faixa segue o ritmo do livro, e quem não tem tempo de calendário fica sabendo', () => {
  const e = nascer(c, { semente: 3, ano: 2026 });
  const sem = futuroDaMeta(e, { patrimonio: { min: 1e6 } }, 10)!;
  expect(sem.faixa).toBe('fechado');
  const reg: Mudanca[] = [];
  const h = novaEntrada(e, { tipo: 'regra', causa: 'regra', ref: 'teste', texto: '' });
  somar(e, reg, 'eu', 'dinheiro', 2_000_000, undefined, 'mercado');
  lancar(e, h, reg);
  expect(futuroDaMeta(e, { patrimonio: { min: 1e6 } }, 10)!.faixa).toBe('aberto');
  expect(futuroDaMeta(e, { marcaHa: [{ marca: 'casado', min: 25 }] } as never, 20)!.faixa).toBe('fechado');
  expect(prazoDe(e, { id: 'casar', prazo: 10 })).toBe(10);
});

it('Pronoia: a conta do plano chega antes do prazo, com o começo do plano de causa', () => {
  let cenas = 0;
  let esticou = 0;
  for (let s = 1; s <= 80 && !(cenas > 3 && esticou > 0); s++) {
    const e = nascer(c, { semente: s, ano: 2026 });
    const r = criarRng(s);
    while (e.vivo) passo(e, c, r, s % 2 ? 'aleatoria' : 'arriscada');
    for (const h of e.historico.filter((x) => x.ref === 'a_conta_do_plano')) {
      cenas++;
      expect(h.texto).not.toContain('{');
      expect(e.historico.find((x) => x.id === h.causas![0])!.ref).toBe('pronoia:avisou');
      if (h.mudancas?.some((m) => m.c === 'eu.plano_esticado')) esticou++;
    }
  }
  expect(cenas).toBeGreaterThan(0);
  expect(esticou).toBeGreaterThan(0);
});

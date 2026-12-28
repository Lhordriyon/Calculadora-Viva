import { expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { escreverSave, lerSave, saveVazio } from '../src/jogo/salvar.ts';
import { vidasDeRetorno, nascerDeRetorno } from '../src/motor/retorno.ts';
import { criarRng } from '../src/motor/rng.ts';
import { nascer } from '../src/motor/vida.ts';
import { resumirVida } from '../src/motor/virada.ts';
import { passo } from './apoio.ts';

const c = carregarConteudo();

it('o retorno: a vida nova ocupa a lacuna, e nada do que foi vivido muda', () => {
  let comLacuna = 0;
  let fechou = 0;
  for (let s = 1; s <= 60 && fechou < 3; s++) {
    const antes = nascer(c, { semente: s, ano: 2026 });
    const r = criarRng(s);
    while (antes.vivo) passo(antes, c, r, 'aleatoria');
    if (antes.lacunas?.length) comLacuna++;
    const foto = JSON.stringify(antes);
    for (const volta of vidasDeRetorno(antes, c)) {
      expect(volta.nasce).toBeGreaterThanOrEqual(antes.anoNascimento);
      let e = nascerDeRetorno(c, s + 1000, volta);
      e = lerSave(escreverSave({ ...saveVazio(), vida: e }), c).vida!;
      expect(e.retorno).toEqual(volta);
      while (e.vivo) passo(e, c, r, 'cautelosa');
      const cena = e.historico.find((h) => h.ref === volta.volta);
      if (!cena) continue;
      fechou++;
      expect(cena.ano).toBe(volta.ano);
      expect(cena.texto).toContain(volta.nome);
      expect(resumirVida(e, c).laco).toContain(volta.nome);
    }
    expect(JSON.stringify(antes)).toBe(foto);
  }
  expect(comLacuna).toBeGreaterThan(1);
  expect(fechou).toBeGreaterThan(1);
});

it('o país da vida nova é o mesmo: o crescimento, a inflação, a fase e quem ganhou cada eleição', () => {
  let conferidos = 0;
  let eleicoes = 0;
  for (let s = 1; s <= 40 && conferidos < 60; s++) {
    const antes = nascer(c, { semente: s, ano: 2026 });
    const r = criarRng(s);
    while (antes.vivo) passo(antes, c, r, 'aleatoria');
    const volta = vidasDeRetorno(antes, c)[0];
    if (!volta) continue;
    const ganhou = (e: typeof antes, ano: number): string | undefined => e.historico.findLast((h) => h.ano === ano && h.ref?.startsWith('governo:'))?.ref;
    const e = nascerDeRetorno(c, s + 1000, volta);
    let governou = false;
    while (e.vivo && !governou) {
      const ano = e.ano;
      passo(e, c, r, 'cautelosa');
      governou ||= e.entidades['pais']!.t['governo'] === 'voce';
      const vivido = volta.pais![e.ano];
      if (e.ano === ano || !vivido || governou) continue;
      expect(e.entidades['pais']!.n['crescimento']).toBeCloseTo(vivido[0], 1);
      expect(e.entidades['pais']!.n['inflacao']).toBeCloseTo(vivido[1], 1);
      conferidos++;
      if (vivido[3] && vivido[3] !== 'regime' && ganhou(e, e.ano)) {
        eleicoes++;
        expect(ganhou(e, e.ano)).toBe(ganhou(antes, e.ano));
      }
    }
  }
  expect(conferidos).toBeGreaterThan(30);
  expect(eleicoes).toBeGreaterThan(3);
});

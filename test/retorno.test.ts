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

import { expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { continuarComoHerdeiro, herdeiroPossivel } from '../src/motor/herdeiro.ts';
import { criarRng } from '../src/motor/rng.ts';
import type { EstadoVida } from '../src/motor/tipos.ts';
import { nascer } from '../src/motor/vida.ts';
import { escreverSave, lerSave, saveVazio } from '../src/jogo/salvar.ts';
import { passo } from './apoio.ts';

const c = carregarConteudo();

it('Eco: quem morre deixa o que fez, e a família reconhece quem repete o jeito', () => {
  let comFeito = 0;
  let ouviu: EstadoVida | undefined;
  for (let s = 1; s < 60 && !(ouviu && comFeito > 2); s++) {
    let e = nascer(c, { semente: s, ano: 2026 });
    const r = criarRng(s);
    for (let g = 0; g < 4; g++) {
      while (e.vivo) passo(e, c, r, 'cautelosa');
      if (e.historico.some((h) => h.ref === 'o_mesmo_gesto')) ouviu ??= e;
      if (!herdeiroPossivel(e, c)) break;
      e = continuarComoHerdeiro(e, c);
      if (e.dinastia!.antepassados.at(-1)!.feito) comFeito++;
    }
  }
  expect(comFeito).toBeGreaterThan(2);
  const eco = ouviu!.historico.find((h) => h.ref === 'eco:percebeu')!;
  expect(eco.causas!.length).toBeGreaterThan(0);
  expect(ouviu!.dinastia!.antepassados.some((a) => eco.texto.startsWith(a.nome) && a.jeito)).toBe(true);
  expect(ouviu!.historico.find((h) => h.ref === 'o_mesmo_gesto')!.texto).toContain(eco.texto);
  expect(lerSave(escreverSave({ ...saveVazio(), vida: ouviu! }), c).vida!.dinastia).toEqual(ouviu!.dinastia);
});

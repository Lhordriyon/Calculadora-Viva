import { expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { agregados, camadasDoDinheiro, pesoNoCredito, pesoNoPreco, procuraPorTitulo } from '../src/motor/camadas.ts';
import { alvoDaCrenca } from '../src/motor/doxa.ts';
import { continuarComoHerdeiro, herdeiroPossivel } from '../src/motor/herdeiro.ts';
import { criarRng } from '../src/motor/rng.ts';
import { nascer } from '../src/motor/vida.ts';
import { passo } from './apoio.ts';

const c = carregarConteudo();

it('Ploutos: o juro real põe o dinheiro para dormir, e cada camada pesa num lugar', () => {
  const e = nascer(c, { semente: 5, ano: 2026 });
  const n = e.entidades['pais']!.n;
  n['juros'] = 14; n['inflacao'] = 4;
  const alto = [pesoNoPreco(e), pesoNoCredito(e), procuraPorTitulo(e)];
  n['juros'] = 4;
  const baixo = [pesoNoPreco(e), pesoNoCredito(e), procuraPorTitulo(e)];
  expect(alto[0]).toBeLessThan(1);
  expect(baixo[0]).toBeGreaterThan(1);
  expect(alto[1]).toBeGreaterThan(baixo[1]!);
  expect(alto[2]).toBeLessThan(baixo[2]!);
  const k = camadasDoDinheiro(e);
  expect(k.conta + k.poupanca + k.fundos).toBeCloseTo(1, 9);
  const a = agregados(e);
  expect(a.m1 < a.m2 && a.m2 < a.m3 && a.m3 < a.m4).toBe(true);
});

it('Ethnos: um costume de rua atravessa a família, muda de tamanho devagar e pesa na crença', () => {
  let marcos = 0;
  let herdou = false;
  for (let s = 1; s <= 60 && !(marcos > 2 && herdou); s++) {
    let e = nascer(c, { semente: s, ano: 2026 });
    const r = criarRng(s);
    for (let g = 0; g < 3; g++) {
      while (e.vivo) passo(e, c, r, 'aleatoria');
      marcos += e.historico.filter((h) => h.ref?.startsWith('o_povo_da_rua_')).length;
      if (!herdeiroPossivel(e, c)) break;
      const povo = e.povo;
      e = continuarComoHerdeiro(e, c);
      expect(e.povo).toEqual(povo);
      if (povo) herdou = true;
    }
  }
  expect(marcos).toBeGreaterThan(2);
  expect(herdou).toBe(true);
  const e = nascer(c, { semente: 5, ano: 2026 });
  const antes = alvoDaCrenca(e);
  e.povo = { costume: 'a sopa da rua', cidade: e.entidades['lugar']!.nome, desde: e.ano - 40, por: 'Alguém', origem: 0, marco: 2 };
  expect(alvoDaCrenca(e)).toBeGreaterThan(antes);
});

import { expect, it } from 'vitest';
import { preverReceita, lerHistorico, type Historico } from '../src/motor/previsao.ts';

it('mede o erro com vendas posteriores e só usa o modelo local se vencer os três concorrentes', () => {
  let s: Historico | undefined;
  let usos=0;
  for (let ano=0; ano<80; ano++) {
    const proximo=preverReceita(s,ano,100000 + (ano%2 ? 15000 : -15000));
    if(proximo.indice===3) {
      const h=proximo.estado;
      expect(h.amostras).toBeGreaterThanOrEqual(8);
      expect(h.erros[3]).toBeLessThan(Math.min(...h.erros.slice(0,3)) * .95);
      usos++;
    }
    s=lerHistorico(JSON.stringify(proximo.estado));
    expect(s).toEqual(proximo.estado);
  }
  expect(usos).toBeGreaterThan(0);
  expect(preverReceita(s,100,86200).estado.amostras).toBe(0);
  expect(lerHistorico('{"dados":false}')).toBeUndefined();
});

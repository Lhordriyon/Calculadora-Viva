import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { comporCenas, type PecasDoDemiurgo } from '../src/motor/demiurgo.ts';

const p = JSON.parse(readFileSync(new URL('../conteudo/demiurgo.json', import.meta.url), 'utf8')) as PecasDoDemiurgo;

describe('Demiurgo: histórias com peças de três motores', () => {
  it('toda cena junta três motores diferentes e sempre tem um mundo que serve', () => {
    const motor = new Map([...p.motivos, ...p.mundos].map((x) => [x.texto, x.motor]));
    for (const s of comporCenas(p)) {
      const pedido = p.pedidos.find((x) => s.id.startsWith(`demiurgo_${x.id}_`))!;
      const motivo = p.motivos.find((x) => s.id.endsWith(`_${x.id}`) && s.texto.startsWith(x.texto))!;
      for (const t of s.trechos!['mundo']!) expect(new Set([pedido.motor, motivo.motor, motor.get(t.texto)]).size, `${s.id}: ${t.texto}`).toBe(3);
      expect(s.trechos!['mundo']!.at(-1)!.se, s.id).toBeUndefined();
    }
  });
  it('as cenas entram no jogo como qualquer outra, sem mexer em lei nenhuma', () => {
    const c = carregarConteudo();
    for (const s of comporCenas(p)) expect(c.porId.get(s.id)).toBeDefined();
    expect(Object.keys(p).sort()).toEqual(['atores', 'idade', 'motivos', 'mundos', 'pedidos', 'peso']);
  });
});

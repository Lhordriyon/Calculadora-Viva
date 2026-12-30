import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { anoDoRastro, AVISO, INTIMACAO } from '../src/motor/dike.ts';

import { cargoDeQuemVolta } from '../src/motor/carreira.ts';
import { definirNumero, definirTexto, lancar, novaEntrada } from '../src/motor/livro.ts';
import { foraDaUrna, nomeDaCadeira, votosDaUrna } from '../src/motor/poder.ts';
import type { EstadoVida, Mudanca } from '../src/motor/tipos.ts';
import { avancarAno, escolher, nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();
function ate(semente: number, idade: number): EstadoVida {
  for (let s = semente; ; s += 1000) {
    const e = nascer(c, { semente: s, ano: 2026 });
    while (e.vivo && e.idade < idade) if (e.pendente) escolher(e, c, Math.max(0, e.pendente.opcoes.findIndex((o) => o.disponivel))); else avancarAno(e, c);
    if (e.vivo) return e;
  }
}
/** Uma mudança com entrada no livro, como as do jogo. */
function anotada(e: EstadoVida, mexer: (reg: Mudanca[]) => void): void {
  const reg: Mudanca[] = [];
  mexer(reg);
  lancar(e, novaEntrada(e, { tipo: 'regra', causa: 'regra', ref: 'teste', texto: 'teste' }), reg);
}

describe('o motor diz o que fez (I-523)', () => {
  it('quem ganha passa do meio, quem perde fica abaixo, e as derrotas não têm todas o mesmo número', () => {
    const derrotas = new Set<number>();
    for (let p = 0.05; p < 1; p += 0.05) for (let a = -10; a <= 10; a += 2) {
      expect(votosDaUrna(p, true, a)).toBeGreaterThan(50);
      const d = votosDaUrna(p, false, a);
      expect(d).toBeLessThan(50);
      derrotas.add(d);
    }
    expect(derrotas.size).toBeGreaterThan(12);
  });

  it('o Distrito Federal não elege prefeito nem vereador, e a Assembleia de lá tem deputado distrital', () => {
    const e = ate(5, 34);
    e.entidades['lugar']!.t['uf'] = 'DF';
    const cargo = (id: string) => c.mundo.cargos.find((x) => x.id === id)!;
    expect(foraDaUrna(e, cargo('prefeito'))).toMatch(/Distrito Federal/);
    expect(foraDaUrna(e, cargo('deputado_estadual'))).toBeNull();
    expect(nomeDaCadeira(e, cargo('deputado_estadual'))).toMatch(/^deputad[oa] distrital$/);
  });

  it('quem acabou de chegar à cidade espera dois anos para pedir voto nela', () => {
    const e = ate(5, 34);
    e.entidades['lugar']!.t['uf'] = 'SP';
    anotada(e, (reg) => definirTexto(e, reg, 'lugar', 'nome', 'Sorocaba'));
    const prefeito = c.mundo.cargos.find((x) => x.id === 'prefeito')!;
    expect(foraDaUrna(e, prefeito)).toMatch(/tempo de moradia/);
    e.ano += 2;
    expect(foraDaUrna(e, prefeito)).toBeNull();
  });

  it('quem volta à profissão não recomeça do primeiro degrau, e os anos fora pesam', () => {
    const e = ate(5, 30);
    const def = c.mundo.carreiras.find((x) => x.cargos.length >= 5)!;
    const outra = c.mundo.carreiras.find((x) => x.id !== def.id)!;
    anotada(e, (reg) => { definirTexto(e, reg, 'eu', 'carreira', def.id); definirNumero(e, reg, 'eu', 'nivel', 3); });
    e.ano += 6;
    anotada(e, (reg) => { definirTexto(e, reg, 'eu', 'carreira', outra.id); definirNumero(e, reg, 'eu', 'nivel', 0); });
    e.ano += 1;
    expect(cargoDeQuemVolta(e, def)).toBe(2);
    e.ano += 20;
    expect(cargoDeQuemVolta(e, def)).toBe(0);
  });

  it('o carro branco não aparece para quem já foi intimado', () => {
    let avisos = 0;
    for (let s = 0; s < 40; s++) {
      const e = ate(5, 34);
      e.rng.s = 1000 + s * 7919;
      anotada(e, (reg) => definirNumero(e, reg, 'eu', 'rastro', 60));
      e.historico.at(-1)!.tipo = 'evento';
      e.vistos[INTIMACAO] = [e.ano - 5];
      anoDoRastro(e, c, []);
      if (e.agenda.some((a) => a.evento === AVISO)) avisos++;
    }
    expect(avisos).toBe(0);
  });

  it('na visita ao INSS, só volta para a reunião das três quem ainda trabalha', () => {
    const cena = c.storylets.find((x) => JSON.stringify(x).includes('a tempo da reunião das três'))!;
    const lista = cena.trechos!['ativa']!;
    const reuniao = lista.findIndex((t) => t.texto.includes('reunião das três'));
    const semRenda = lista.findIndex((t) => JSON.stringify(t.se ?? {}).includes('"renda":{"max":0}'));
    expect(semRenda).toBeGreaterThanOrEqual(0);
    expect(semRenda).toBeLessThan(reuniao);
  });

  it('a cena de um ramo não fala do serviço de outro', () => {
    const e = ate(5, 34);
    for (const id of ['o_recall', 'a_encomenda_grande', 'primeiro_container']) {
      const s = c.porId.get(id)!;
      expect(Object.values(s.trechos ?? {}).some((l) => l.some((t) => JSON.stringify(t.se ?? {}).includes('empresa.setor'))), id).toBe(true);
    }
    expect(e.vivo).toBe(true);
  });
});

import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { gostoSorteado } from '../src/motor/origem.ts';
import { criarPersonagem } from '../src/motor/pessoas.ts';
import { regraDoAmor } from '../src/motor/familia.ts';
import { ganhar } from '../src/motor/livro.ts';
import { avaliarEscolha } from '../src/motor/robos.ts';
import type { EstadoVida } from '../src/motor/tipos.ts';
import { nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();

/** Um casal de 28 anos, juntos desde os 24. */
function casal(semente: number, mesmo: boolean): EstadoVida {
  const e = nascer(c, { semente, ano: 2026, origem: { genero: 'f', gosta: mesmo ? 'f' : 'm' } });
  e.idade = 24;
  e.ano += 24;
  criarPersonagem(e, c, 'amor', []);
  ganhar(e, [], 'eu', 'namoro', 0);
  e.idade += 4;
  e.ano += 4;
  return e;
}

/** O que a regra do amor traz sobre filho em até dez anos, sem mais nada acontecer (o pedido e o esfriar são outros assuntos). */
function conversaEmDezAnos(e: EstadoVida): string | undefined {
  for (let i = 0; i < 10; i++) {
    regraDoAmor(e, c);
    const x = e.agenda.find((a) => a.evento !== 'namoro_esfriou' && a.evento !== 'amor_quer_casar' && a.ator === 'amor');
    if (x) {
      expect(x.origem, 'a conversa diz de onde veio').toBe(0);
      return x.evento;
    }
    e.idade++;
    e.ano++;
  }
  return undefined;
}

describe('o assunto do filho (I-292)', () => {
  it('chega a quase todo casal em dez anos', () => {
    const vistos = Array.from({ length: 200 }, (_, i) => conversaEmDezAnos(casal(700 + i, false)));
    expect(vistos.filter(Boolean).length).toBeGreaterThanOrEqual(170);
    expect(new Set(vistos.filter(Boolean))).toEqual(new Set(['filho', 'gravidez_surpresa']));
  });

  it('o casal do mesmo gênero tem a própria conversa, e nunca o teste de farmácia', () => {
    const vistos = Array.from({ length: 120 }, (_, i) => conversaEmDezAnos(casal(700 + i, true))).filter(Boolean);
    expect(vistos.length).toBeGreaterThanOrEqual(95);
    expect(new Set(vistos)).toEqual(new Set(['filho_dos_dois']));
  });

  it('depois do primeiro filho vem a conversa sobre mais um, até a família se dar por completa (I-316)', () => {
    const pais = (i: number): EstadoVida => {
      const e = casal(700 + i, false);
      ganhar(e, [], 'eu', 'pai_mae', null);
      return e;
    };
    const vistos = Array.from({ length: 200 }, (_, i) => conversaEmDezAnos(pais(i))).filter(Boolean);
    expect(vistos.length).toBeGreaterThanOrEqual(160);
    expect(new Set(vistos)).toEqual(new Set(['mais_um_filho', 'gravidez_surpresa']));
    const completa = pais(9);
    ganhar(completa, [], 'eu', 'familia_completa', null);
    expect(conversaEmDezAnos(completa)).toBeUndefined();
  });

  it('quem decidiu não ter não ouve a pergunta de novo', () => {
    for (const marca of ['sem_filhos', 'fila_adocao']) {
      const e = casal(9, false);
      ganhar(e, [], 'eu', marca, null);
      expect(conversaEmDezAnos(e), marca).toBeUndefined();
    }
  });

  it('o par é de quem você gosta; quem não escolheu tem um gosto que sai da semente', () => {
    for (let i = 0; i < 40; i++) {
      expect(casal(i, false).entidades['amor']!.genero).toBe('m');
      expect(casal(i, true).entidades['amor']!.genero).toBe('f');
    }
    const n = { f: 0, m: 0, todos: 0 };
    for (let i = 0; i < 4000; i++) n[gostoSorteado(i * 7, 'f', 'Ana')]++;
    expect(n.m / 4000).toBeCloseTo(0.85, 1);
    expect(n.f).toBeGreaterThan(200);
    expect(n.todos).toBeGreaterThan(150);
  });

  it('o robô cauteloso tem medo de perder, não de um "não"', () => {
    const e = casal(3, false);
    const [chamar] = c.porId.get('namoro')!.escolhas!;
    expect(avaliarEscolha(chamar!, e, c).perda).toBe(0);
    expect(avaliarEscolha(chamar!, e, c).risco).toBeGreaterThan(0);
  });
});

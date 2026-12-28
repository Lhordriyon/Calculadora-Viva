/** A velhice com escolhas (I-91): onde morar muda o ano, a casa adaptada segura o tombo, e ninguém mora em dois lugares. */
import { describe, expect, it } from 'vitest';
import { conteudo as c } from '../src/conteudo.ts';
import { atende } from '../src/motor/condicoes.ts';
import { ganhar } from '../src/motor/livro.ts';
import { ritmo } from '../src/motor/regras.ts';
import { elegivel } from '../src/motor/storylets.ts';
import type { EstadoVida } from '../src/motor/tipos.ts';
import { nascer } from '../src/motor/vida.ts';

const CASAS = ['mora_com_filho', 'casa_de_idosos', 'republica_de_velhos', 'casa_adaptada'];

function idoso(...marcas: string[]): EstadoVida {
  const e = nascer(c, { semente: 5, ano: 2026 });
  e.idade = 76;
  e.ano += 76;
  for (const m of marcas) ganhar(e, [], 'eu', m, null);
  return e;
}

describe('onde envelhecer', () => {
  it('cada casa muda o ano de quem mora nela, e nenhuma é melhor em tudo', () => {
    for (const m of CASAS) expect(c.marcas[m]?.porAno, m).toBeDefined();
    const repouso = c.marcas['casa_de_idosos']!.porAno!;
    const amigos = c.marcas['republica_de_velhos']!.porAno!;
    expect(repouso.saude!).toBeGreaterThan(amigos.saude ?? 0);
    expect(amigos.felicidade!).toBeGreaterThan(repouso.felicidade!);
  });

  it('quem já escolheu não recebe a mesma pergunta', () => {
    const s = c.porId.get('a_casa_em_silencio')!;
    expect(elegivel(s, idoso(), undefined)).toBe(true);
    for (const m of CASAS) expect(elegivel(s, idoso(m), undefined), m).toBe(false);
  });
});

it('a barra que você mandou instalar é a que segura o tombo', () => {
  const segurar = c.porId.get('o_tombo_e_a_casa')!.escolhas![0]!;
  expect(atende(segurar.condicoes, idoso())).toBe(false);
  expect(atende(segurar.condicoes, idoso('casa_adaptada'))).toBe(true);
});

it('a velhice não passa em branco: o ritmo dos anos não cai depois dos 65', () => {
  expect(ritmo(70)).toBeGreaterThanOrEqual(ritmo(60));
});

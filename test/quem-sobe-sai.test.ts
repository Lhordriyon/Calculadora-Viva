/** Quem sobe no próprio ofício deixa a prefeitura (I-446): a âncora do jornal não se aposenta como servidora. */
import { describe, expect, it } from 'vitest';
import { conteudo as c } from '../src/conteudo.ts';
import { regraDaCarreira } from '../src/motor/carreira.ts';
import { ganhar } from '../src/motor/livro.ts';
import type { EstadoVida } from '../src/motor/tipos.ts';
import { nascer } from '../src/motor/vida.ts';

function promovida(carreira: string, setor: string): EstadoVida {
  const e = nascer(c, { semente: 5, ano: 2026 });
  e.idade = 27;
  e.ano += 27;
  const eu = e.entidades['eu']!;
  Object.assign(eu.n, { renda: 45_000, nivel: 0, inteligencia: 95 });
  Object.assign(eu.t, { carreira, setor });
  ganhar(e, [], 'eu', 'servidor', null);
  for (let i = 0; i < 300 && eu.n['nivel'] === 0; i++) regraDaCarreira(e, c, []);
  expect(eu.n['nivel']).toBe(1);
  return e;
}

describe('a promoção de quem está no serviço público', () => {
  it('a jornalista da prefeitura que vira editora sai do Estado, e a linha diz', () => {
    const e = promovida('jornalista', 'publico');
    expect(e.entidades['eu']!.q['servidor']).toBeUndefined();
    expect(e.entidades['eu']!.t['setor']).toBe('cultura');
    expect(e.historico.at(-1)!.texto).toContain('Trocou o serviço público pelo mercado');
  });

  it('quem é concursado de carreira sobe e continua no Estado', () => {
    const e = promovida('servidor_publico', 'publico');
    expect(e.entidades['eu']!.q['servidor']).toBeDefined();
    expect(e.historico.at(-1)!.texto).toContain('Subiu de cargo');
  });
});

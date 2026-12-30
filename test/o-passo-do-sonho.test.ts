/** O sonho anda (I-508): o primeiro passo vem logo, os outros não esperam uma década, e o que é dito é verdade. */
import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { jogar } from '../scripts/tunel-vida.ts';
import { generoDoNome } from '../src/motor/empresa.ts';
import { maioresEmpresasDoPais } from '../src/motor/mundo-das-empresas.ts';
import { motivoParaNaoResponder, esperasDe } from '../src/motor/prazos.ts';
import { convivem } from '../src/motor/relacoes.ts';
import { misturar } from '../src/motor/rng.ts';

const c = carregarConteudo();

describe('o passo do sonho', () => {
  it('quem sonha em ser estrela tem a primeira chance logo, na maioria das vidas', { timeout: 180_000 }, () => {
    let sonharam = 0;
    let logo = 0;
    for (let k = 0; k < 120; k++) {
      const { e } = jogar(c, (['primeira', 'cautelosa', 'arriscada', 'aleatoria'] as const)[k % 4]!, misturar(12, 508, k), undefined);
      const h = e.historico.find((x) => x.mudancas?.some((m) => m.c.endsWith('projeto_estrela')));
      if (!h || e.idade < h.idade + 4) continue;
      sonharam++;
      if (e.historico.some((x) => x.ref === 'o_primeiro_palco' && x.idade <= h.idade + 3)) logo++;
    }
    expect(sonharam).toBeGreaterThan(10);
    // Antes, um em cada três nunca tinha chance nenhuma. Quem estuda ou acabou de começar a trabalhar espera um pouco mais.
    expect(logo / sonharam).toBeGreaterThan(0.6);
  });

  it('a empresa leva o artigo do nome, não o do sobrenome, e a maior do país tem tamanho de grande', () => {
    const { e } = jogar(c, 'primeira', 508, undefined);
    expect(generoDoNome(e, 'Carvalho Engenharia')).toBe('f');
    expect(generoDoNome(e, 'Banco Carvalho')).toBe('m');
    expect(generoDoNome(e, 'Universidade Machado')).toBe('f');
    for (const x of maioresEmpresasDoPais(e, c).filter((y) => !y.seu)) expect(x.nome).not.toMatch(/^(Mercadinho|Cursinho|Instituto de Idiomas|Sítio|Lavanderia|Studio)/);
  });

  it('a filha de vinte anos que mora em casa não passa anos sem aparecer', () => {
    const { e } = jogar(c, 'primeira', 508, undefined);
    const filha = { ...structuredClone(e.entidades['mae']!), id: 'filho', q: {}, nascimento: e.ano - 20 };
    expect(convivem(e, 'filho', filha)).toBe(true);
    expect(convivem(e, 'filho', { ...filha, nascimento: e.ano - 30 })).toBe(false);
  });

  it('quem deixou para o ano que vem não responde na mesma tarde', () => {
    const { e } = jogar(c, 'primeira', 508, undefined);
    e.pendente = null;
    e.agenda = [{ evento: 'o_onibus_que_parou_de_sair', ano: e.ano + 2, origem: e.historico.at(-1)!.id, responde: '' }];
    const evento = [...c.porId.values()].find((s) => s.escolhas?.some((x) => x.espera?.silencio === 'o_onibus_que_parou_de_sair'))!.id;
    e.agenda[0]!.responde = evento;
    expect(esperasDe(e, c)).toHaveLength(1);
    e.historico.at(-1)!.ano = e.ano;
    expect(motivoParaNaoResponder(e, c, { tipo: 'responder', evento })).toContain('ano que vem');
  });
});

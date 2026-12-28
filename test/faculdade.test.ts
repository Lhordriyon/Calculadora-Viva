/** A faculdade por dentro: as notas andam com o ano, a mensalidade sai da conta, e o histórico chega ao primeiro emprego. */
import { describe, expect, it } from 'vitest';
import { conteudo as c } from '../src/conteudo.ts';
import { chanceDeEntrar, defCarreira, empregarPorEfeito } from '../src/motor/carreira.ts';
import { escolherDoAno } from '../src/motor/diretor.ts';
import { anoDaFaculdade } from '../src/motor/faculdade.ts';
import { ganhar } from '../src/motor/livro.ts';
import { MENSALIDADE } from '../src/motor/regras.ts';
import { elegivel } from '../src/motor/storylets.ts';
import type { EstadoVida } from '../src/motor/tipos.ts';
import { nascer } from '../src/motor/vida.ts';

function estudante(n: Record<string, number> = {}): EstadoVida {
  const e = nascer(c, { semente: 5, ano: 2026 });
  e.idade = 18;
  e.ano += 18;
  const eu = e.entidades['eu']!;
  Object.assign(eu.n, { renda: 0, dinheiro: 50_000, inteligencia: 60, notas: 50, ...n });
  Object.assign(eu.t, { carreira: '', ocupacao: '', setor: '', curso: 'negocios' });
  ganhar(e, [], 'eu', 'cursando', null);
  return e;
}
const passar = (e: EstadoVida, anos: number): void => {
  for (let i = 0; i < anos; i++, e.ano++, e.idade++) anoDaFaculdade(e, c, []);
};

describe('as cenas do curso', () => {
  it('têm a vez nos anos da faculdade, inclusive no de eleição, e a lembrança marcada espera', () => {
    const e = estudante();
    passar(e, 2);
    expect(e.ano % 4).toBe(2);
    e.idade = 25;
    e.agenda = [];
    e.agenda.push({ evento: 'a_maquina_da_sala', ano: e.ano, origem: null });
    const x = escolherDoAno(e, c, undefined, []);
    expect(x?.s.condicoes?.marcas).toContain('cursando');
    expect(e.agenda.some((a) => a.evento === 'a_maquina_da_sala')).toBe(true);
  });

  it('quem não passou vê a prova voltar no ano seguinte', () => {
    for (const id of ['enem', 'o_vestibular']) {
      const falhas = c.porId.get(id)!.escolhas!.flatMap((o) => (o.fracasso ? [o.fracasso] : []));
      expect(falhas.length).toBeGreaterThan(0);
      for (const f of falhas) expect(f.efeitos?.agendar?.[0]?.evento).toBe('a_prova_de_novo');
    }
  });

  it('a mensalidade da cena é a que sai da conta', () => {
    expect(c.porId.get('como_pagar_a_faculdade')!.valores?.['mensalidade']).toBe(MENSALIDADE);
  });
});

describe('as notas', () => {
  it('sobem com o talento e caem para quem trabalha e estuda', () => {
    const [bom, cansado, fraco] = [estudante({ inteligencia: 90 }), estudante({ inteligencia: 90, renda: 20_000 }), estudante({ inteligencia: 35 })];
    for (const e of [bom, cansado, fraco]) passar(e, 4);
    const n = (e: EstadoVida): number => e.entidades['eu']!.n['notas']!;
    expect(n(bom)).toBeGreaterThan(n(cansado));
    expect(n(cansado)).toBeGreaterThan(n(fraco));
  });

  it('muito baixas trazem o último aviso, uma vez só', () => {
    const e = estudante({ inteligencia: 20, notas: 25 });
    passar(e, 5);
    expect(e.agenda.filter((a) => a.evento === 'jubilamento')).toHaveLength(1);
    expect(estudanteSemAviso()).toBe(0);
  });
  const estudanteSemAviso = (): number => {
    const e = estudante({ inteligencia: 70 });
    passar(e, 5);
    return e.agenda.filter((a) => a.evento === 'jubilamento').length;
  };

  it('quem parou de estudar não ganha nota nem paga', () => {
    const e = estudante();
    ganhar(e, [], 'eu', 'particular', null);
    delete e.entidades['eu']!.q['cursando'];
    passar(e, 3);
    expect(e.entidades['eu']!.n).toMatchObject({ notas: 50, dinheiro: 50_000 });
  });
});

it('a mensalidade sai da conta todo ano de quem está na particular', () => {
  const e = estudante();
  passar(e, 1);
  expect(e.entidades['eu']!.n['dinheiro']).toBe(50_000);
  ganhar(e, [], 'eu', 'particular', null);
  passar(e, 2);
  expect(e.entidades['eu']!.n['dinheiro']).toBe(50_000 - 2 * MENSALIDADE);
});

it('quem não tem o dinheiro da mensalidade fica devendo ao banco, e a conta nunca fica negativa sem contrato', () => {
  const e = estudante({ dinheiro: 1000 });
  ganhar(e, [], 'eu', 'particular', null);
  passar(e, 1);
  const n = e.entidades['eu']!.n;
  expect(n['dinheiro']).toBeGreaterThanOrEqual(0);
  expect(n['divida']).toBeCloseTo(MENSALIDADE - 1000, 0);
});

describe('o primeiro emprego', () => {
  const formado = (notas: number, ...marcas: string[]): EstadoVida => {
    const e = estudante({ notas, inteligencia: 45 });
    // Uma cidade com gente procurando emprego: a chance fica longe do teto, e a diferença aparece.
    e.entidades['lugar']!.n['desemprego'] = 0.14;
    e.idade = 23;
    delete e.entidades['eu']!.q['cursando'];
    for (const m of ['formado', ...marcas]) ganhar(e, [], 'eu', m, null);
    return e;
  };
  const advogado = defCarreira(c, 'advogado')!;

  it('pergunta das notas e do estágio, e o nome começa com eles', () => {
    expect(chanceDeEntrar(formado(90), advogado)).toBeGreaterThan(chanceDeEntrar(formado(50), advogado));
    expect(chanceDeEntrar(formado(50, 'bom_estagio'), advogado)).toBeGreaterThan(chanceDeEntrar(formado(50), advogado));
    const e = formado(90, 'bom_estagio');
    empregarPorEfeito(e, c, [], 'advogado', null, undefined);
    expect(e.entidades['eu']!.n['nome_no_oficio']).toBe(74);
  });

  it('com o diploma velho, ninguém pergunta mais', () => {
    const [bom, comum] = [formado(95), formado(50)];
    for (const e of [bom, comum]) e.ano += 10;
    expect(chanceDeEntrar(bom, advogado)).toBe(chanceDeEntrar(comum, advogado));
  });
});

it('medicina se forma em seis anos, e os outros cursos em quatro', () => {
  const [medica, comum] = [estudante(), estudante()];
  ganhar(medica, [], 'eu', 'medicina', null);
  medica.entidades['eu']!.t['curso'] = 'saude';
  for (const e of [medica, comum]) (e.idade += 5), (e.ano += 5);
  expect(elegivel(c.porId.get('formatura')!, comum, undefined)).toBe(true);
  expect(elegivel(c.porId.get('formatura')!, medica, undefined)).toBe(false);
  expect(elegivel(c.porId.get('formatura_de_medicina')!, medica, undefined)).toBe(false);
  medica.ano++;
  medica.idade++;
  expect(elegivel(c.porId.get('formatura_de_medicina')!, medica, undefined)).toBe(true);
});

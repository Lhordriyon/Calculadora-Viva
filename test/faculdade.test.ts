/** A faculdade por dentro: as notas andam com o ano, a mensalidade sai da conta, e o histórico chega ao primeiro emprego. */
import { describe, expect, it } from 'vitest';
import { conteudo as c } from '../src/conteudo.ts';
import { chanceDeEntrar, defCarreira, empregarPorEfeito } from '../src/motor/carreira.ts';
import { escolherDoAno } from '../src/motor/diretor.ts';
import { anoDaFaculdade } from '../src/motor/faculdade.ts';
import { ganhar } from '../src/motor/livro.ts';
import { movimentar } from '../src/motor/economia.ts';
import { conferirContas } from '../src/motor/contas.ts';
import { decidir } from '../src/motor/robos.ts';
import { criarRng } from '../src/motor/rng.ts';
import { ehMarco } from '../src/ui/formato.ts';
import { MENSALIDADE } from '../src/motor/regras.ts';
import { elegivel } from '../src/motor/storylets.ts';
import type { EstadoVida } from '../src/motor/tipos.ts';
import { avancarAno, escolher, nascer } from '../src/motor/vida.ts';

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

it('medicina tem seis anos de aula, engenharia cinco, e os outros cursos quatro', () => {
  const [medica, comum, engenheiro] = [estudante(), estudante(), estudante()] as const;
  engenheiro.entidades['eu']!.t['curso'] = 'engenharia';
  ganhar(medica, [], 'eu', 'medicina', null);
  medica.entidades['eu']!.t['curso'] = 'saude';
  for (const e of [medica, comum, engenheiro]) (e.idade += 5), (e.ano += 5);
  expect(elegivel(c.porId.get('formatura')!, comum, undefined)).toBe(true);
  expect(elegivel(c.porId.get('formatura')!, medica, undefined)).toBe(false);
  expect(elegivel(c.porId.get('formatura')!, engenheiro, undefined)).toBe(false);
  expect(elegivel(c.porId.get('formatura_de_medicina')!, medica, undefined)).toBe(false);
  for (const e of [medica, engenheiro]) (e.idade += 1), (e.ano += 1);
  expect(elegivel(c.porId.get('formatura')!, engenheiro, undefined)).toBe(true);
  expect(elegivel(c.porId.get('formatura_de_medicina')!, medica, undefined)).toBe(false);
  medica.ano++;
  medica.idade++;
  expect(elegivel(c.porId.get('formatura_de_medicina')!, medica, undefined)).toBe(true);
});

/** Vidas inteiras até os 26, com a mesma resposta ao ENEM: estudar de madrugada. */
function ateOs26(semente: number): EstadoVida {
  const e = nascer(c, { semente, ano: 2026 });
  const r = criarRng(semente);
  while (e.vivo && e.idade < 26) {
    const antes = e.historico.length;
    avancarAno(e, c);
    while (e.vivo && e.pendente) escolher(e, c, e.pendente.storylet === 'vestibular' || e.pendente.storylet === 'enem' ? 0 : decidir('cautelosa', e, c, r));
    for (const h of e.historico.slice(antes)) expect(conferirContas(e, h), h.ref).toEqual([]);
    if (e.idade < 18) expect(e.entidades['eu']!.n['divida'] ?? 0, `semente ${semente}, ${e.idade} anos`).toBe(0);
  }
  return e;
}

describe('jogada de verdade', () => {
  const vidas = Array.from({ length: 60 }, (_, i) => ateOs26(300 + i)).filter((e) => e.vivo);

  it('quem passa se forma no tempo do curso, e as cenas do meio não viram marco dourado', () => {
    const formados = vidas.filter((e) => e.historico.some((h) => h.ref === 'formatura'));
    expect(formados.length).toBeGreaterThan(3);
    for (const e of formados) {
      const fim = e.historico.find((h) => h.ref === 'formatura')!;
      const entrou = e.historico.find((h) => h.mudancas?.some((m) => m.c === 'eu.cursando' && m.q === 1))!;
      expect(fim.ano - entrou.ano).toBeGreaterThanOrEqual(e.entidades['eu']!.t['curso'] === 'engenharia' ? 6 : 5);
      expect(ehMarco(fim, c)).toBe(true);
      for (const h of e.historico) if (h.ref && ['a_dp', 'a_republica', 'o_estagio', 'a_ponte_de_macarrao', 'a_primeira_semana'].includes(h.ref)) expect(ehMarco(h, c), h.ref).toBe(false);
    }
  });

  it('quem é reprovado no ENEM não vira estudante, e a prova volta no ano seguinte', () => {
    const reprovados = vidas.filter((e) => e.historico.some((h) => h.resumo === 'fez o ENEM' && h.mudancas?.some((m) => m.c === 'eu.trabalhou_cedo')) && !e.historico.some((h) => h.resumo === 'fez o ENEM' && /ir trabalhar/.test(h.escolha?.texto ?? '')));
    expect(reprovados.length).toBeGreaterThan(3);
    for (const e of reprovados) {
      const enem = e.historico.find((h) => h.resumo === 'fez o ENEM')!;
      expect(enem.mudancas!.some((m) => m.c === 'eu.cursando')).toBe(false);
    }
    expect(reprovados.filter((e) => e.historico.some((h) => h.ref === 'a_prova_de_novo')).length).toBeGreaterThan(reprovados.length / 2);
  });
});

it('a criança não tem banco: o que ela não consegue pagar, a família paga', () => {
  const e = nascer(c, { semente: 5, ano: 2026 });
  e.idade = 10;
  e.ano += 10;
  e.entidades['eu']!.n['dinheiro'] = 100;
  e.entidades['mae']!.n['dinheiro'] = 500;
  const reg: import('../src/motor/tipos.ts').Mudanca[] = [];
  movimentar(e, reg, { dinheiro: -800, contraparte: 'mercado' });
  expect(e.entidades['eu']!.n['dinheiro']).toBe(0);
  expect(e.entidades['eu']!.n['divida'] ?? 0).toBe(0);
  expect(e.entidades['mae']!.n['dinheiro']).toBe(0);
  expect(reg.reduce((t, m) => t + (m.c === 'eu.dinheiro' ? (m.d ?? 0) : 0), 0)).toBeCloseTo(-100);
});

it('quem chega aos 19 teve a chance de fazer a prova da faculdade, e quem chega aos 22 já votou para presidente, na grande maioria das vidas (I-439)', () => {
  let provas = 0;
  let votos = 0;
  const VIDAS = 40;
  for (let s = 0; s < VIDAS; s++) {
    const e = nascer(c, { semente: 9000 + s, ano: 2026 });
    const r = criarRng(s);
    while (!e.morte && e.idade < 22) {
      if (e.pendente) escolher(e, c, decidir('aleatoria', e, c, r));
      else avancarAno(e, c);
    }
    const vistos = new Set(e.historico.map((h) => h.ref));
    if (['enem', 'bolsa_na_faculdade'].some((x) => vistos.has(x))) provas++;
    if (vistos.has('primeiro_voto')) votos++;
  }
  expect(provas).toBeGreaterThanOrEqual(VIDAS - 1);
  expect(votos).toBeGreaterThanOrEqual(VIDAS * 0.75);
});

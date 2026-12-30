/** Carreira e profissões (I-250): o emprego da história é uma profissão, todo diploma tem curso, e o nome na área conta. */
import { describe, expect, it } from 'vitest';
import { conteudo as c } from '../src/conteudo.ts';
import { chanceDeEntrar, defCarreira, regraDaCarreira } from '../src/motor/carreira.ts';
import { aplicarEfeitos } from '../src/motor/efeitos.ts';
import { ganhar } from '../src/motor/livro.ts';
import { fatorDoNome } from '../src/motor/regras.ts';
import type { Efeitos } from '../src/motor/esquema.ts';
import type { EstadoVida, Mudanca } from '../src/motor/tipos.ts';
import { nascer } from '../src/motor/vida.ts';

function adulto(semente = 5): EstadoVida {
  const e = nascer(c, { semente, ano: 2026 });
  e.idade = 28;
  e.ano += 28;
  const eu = e.entidades['eu']!;
  Object.assign(eu.n, { renda: 0, dinheiro: 20_000, inteligencia: 60, saude: 80, felicidade: 60 });
  Object.assign(eu.t, { carreira: '', ocupacao: '', setor: '' });
  for (const q of ['servidor', 'aposentado', 'formado', 'medicina']) delete eu.q[q];
  return e;
}
const aplicar = (e: EstadoVida, ef: Efeitos): Mudanca[] => {
  const reg: Mudanca[] = [];
  aplicarEfeitos(e, c, ef, { reg, ator: undefined, origem: 0, valores: {} } as never);
  return reg;
};
const emprego = (cena: string, i: number): Efeitos => {
  const x = c.porId.get(cena)!.escolhas![i]!;
  return (x.resultado ?? x.sucesso)!.efeitos!;
};

describe('o emprego que a história dá', () => {
  it('toda cena de primeiro emprego da faculdade abre uma profissão com cargo', () => {
    for (const curso of ['saude', 'tecnologia', 'educacao', 'negocios', 'direito', 'engenharia', 'artes']) {
      const e = adulto();
      ganhar(e, [], 'eu', 'formado', null);
      e.entidades['eu']!.t['curso'] = curso;
      const ef = emprego(`emprego_${curso}`, 0);
      aplicar(e, ef);
      const eu = e.entidades['eu']!;
      expect(defCarreira(c, eu.t['carreira']), curso).toBeDefined();
      expect(eu.t['ocupacao'], curso).not.toBe('');
      expect(eu.n['renda'], curso).toBe((ef.renda as { definir: number }).definir);
    }
  });

  it('o plantão é de quem se formou: medicina vira médico, os outros cursos da saúde viram enfermeiro', () => {
    const plantao = emprego('emprego_saude', 1);
    for (const [marca, sai] of [['medicina', 'medico'], [null, 'enfermeiro']] as const) {
      const e = adulto();
      ganhar(e, [], 'eu', 'formado', null);
      if (marca) ganhar(e, [], 'eu', marca, null);
      e.entidades['eu']!.t['curso'] = 'saude';
      aplicar(e, plantao);
      expect(e.entidades['eu']!.t['carreira']).toBe(sai);
    }
  });

  it('o concurso deixa a estabilidade, e o setor é o que a cena disse', () => {
    const e = adulto();
    aplicar(e, { ...emprego('prova_concurso', 0) });
    expect(e.entidades['eu']!.q['servidor']).toBeDefined();
    const p = adulto();
    aplicar(p, emprego('emprego_tecnologia', 1));
    expect(p.entidades['eu']!.t).toMatchObject({ carreira: 'programador', setor: 'financas' });
  });
});

describe('o nome no ofício', () => {
  it('bom ajuda a subir e segura o emprego; ruim faz o contrário; no meio, nada muda', () => {
    expect(fatorDoNome(50)).toEqual({ promocao: 1, demissao: 1, vaga: 1 });
    expect(fatorDoNome(90).promocao).toBeGreaterThan(1.5);
    expect(fatorDoNome(90).demissao).toBeLessThan(0.6);
    expect(fatorDoNome(10).promocao).toBeLessThan(0.6);
    expect(fatorDoNome(10).demissao).toBeGreaterThan(1.4);
  });

  it('conta na próxima vaga da mesma área, e quase some em outra', () => {
    const e = adulto();
    const eu = e.entidades['eu']!;
    eu.t['setor'] = defCarreira(c, 'cozinheiro')!.setor;
    eu.n['nome_no_oficio'] = 50;
    const antes = chanceDeEntrar(e, defCarreira(c, 'chef')!);
    eu.n['nome_no_oficio'] = 90;
    expect(chanceDeEntrar(e, defCarreira(c, 'chef')!)).toBeGreaterThan(antes);
    aplicar(e, { emprego: 'pedreiro' } as unknown as Efeitos);
    expect(eu.n['nome_no_oficio']).toBeCloseTo(62, 5);
  });

  it('esfria quando ninguém cuida dele', () => {
    const e = adulto();
    aplicar(e, { emprego: 'pedreiro' } as unknown as Efeitos);
    e.entidades['eu']!.n['nome_no_oficio'] = 90;
    regraDaCarreira(e, c, []);
    expect(e.entidades['eu']!.n['nome_no_oficio']).toBeCloseTo(87.2, 5);
  });
});

describe('as cenas de ofício', () => {
  it('cada uma das profissões tem um dilema só dela, e ele muda o nome na área', () => {
    const cenas = c.storylets.filter((s) => s.escolhas && Array.isArray(s.condicoes?.['carreira']) && JSON.stringify(s.escolhas).includes('nome_no_oficio'));
    for (const k of c.mundo.carreiras) expect(cenas.some((s) => (s.condicoes!['carreira'] as string[]).includes(k.id)), k.id).toBe(true);
  });
});

describe('mudar de área é mudar de ofício (I-486)', () => {
  const comTrecho = (e: EstadoVida, ef: Efeitos, texto: string): void => aplicarEfeitos(e, c, ef, { reg: [], ator: undefined, origem: 0, valores: {}, trechos: { virar: [{ texto }] } } as never);

  it('quem aceita o que aparecer sai com um ofício de verdade, com o setor dele', () => {
    const vistos = new Set<string>();
    for (let s = 1; s <= 40; s++) {
      const e = adulto(s);
      const eu = e.entidades['eu']!;
      aplicar(e, emprego('desempregado', 1));
      expect(eu.t['carreira']).not.toBe('');
      expect(eu.t['setor']).toBe(defCarreira(c, eu.t['carreira']!)!.setor);
      expect(eu.n['renda']).toBeGreaterThan(0);
      vistos.add(eu.t['carreira']!);
    }
    expect(vistos.size).toBeGreaterThanOrEqual(5);
  });

  it('largar tudo dá o ofício que a cena nomeou, no gênero de quem joga', () => {
    const ef = c.porId.get('largar_tudo')!.escolhas![1]!.sucesso!.efeitos!;
    const e = adulto();
    comTrecho(e, ef, 'marceneir{o|a}');
    expect(e.entidades['eu']!.t['ocupacao']).toBe(e.entidades['eu']!.genero === 'f' ? 'marceneira' : 'marceneiro');
  });

  it('o robô do atendimento é de quem atende telefone, e a oficina não vira restaurante', () => {
    expect(c.porId.get('atendimento_robo')!.condicoes!['carreira']).toEqual(['telemarketing']);
    expect(c.porId.get('clientes_sumiram')!.trechos!['onde']!.map((x) => x.texto)).toEqual(['o salão', 'a oficina', 'o restaurante']);
  });
});

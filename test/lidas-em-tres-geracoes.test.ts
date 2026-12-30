/** I-491: o que três gerações lidas inteiras mostraram, consertado na causa. */
import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { beneficioDe, lerCaminho, mediaDosSalarios } from '../src/motor/campos.ts';
import { valorDoPedido } from '../src/motor/decisao.ts';
import { continuarComoHerdeiro, herdeiroPossivel } from '../src/motor/herdeiro.ts';
import { comViagem } from '../src/motor/escala.ts';
import { lancar, novaEntrada, somar, somarQualidade } from '../src/motor/livro.ts';
import type { EstadoVida, Mudanca } from '../src/motor/tipos.ts';
import { jaConcorreu } from '../src/motor/poder.ts';
import { atende } from '../src/motor/condicoes.ts';
import { criarRng } from '../src/motor/rng.ts';
import { decidir } from '../src/motor/robos.ts';
import { avancarAno, escolher, nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();

describe('três gerações lidas inteiras (I-491)', () => {
  it('a aposentadoria de servidor cresce com os anos de serviço público', () => {
    const e = nascer(c, { semente: 3, ano: 2026 });
    const eu = e.entidades['eu']!;
    eu.n['renda'] = 200_000;
    const inss = beneficioDe(eu, 62);
    eu.q['servidor'] = { v: 1, ano: e.ano, idade: 57, causa: null };
    const cinco = beneficioDe(eu, 62);
    eu.q['servidor'].idade = 32;
    const trinta = beneficioDe(eu, 62);
    expect(trinta).toBe(140_000);
    expect(cinco).toBeGreaterThan(inss);
    expect(cinco - inss).toBeLessThan((trinta - inss) / 3);
  });

  it('a qualidade que soma aponta a última vez', () => {
    const e = nascer(c, { semente: 3, ano: 2026 });
    somarQualidade(e, [], 'eu', 'concurso', 1, 4);
    somarQualidade(e, [], 'eu', 'concurso', 1, 9);
    expect(e.entidades['eu']!.q['concurso']).toMatchObject({ v: 2, causa: 9 });
  });

  it('quem perdeu uma eleição já concorreu', () => {
    const e = nascer(c, { semente: 3, ano: 2026 });
    expect(jaConcorreu(e)).toBe(false);
    e.historico.push({ ...e.historico[0]!, id: 999, resumo: 'perdeu a eleição para vereador em Santos' });
    expect(jaConcorreu(e)).toBe(true);
  });

  it('o amigo que não tem o dinheiro não some calado: a conta em jogo é o que levou', () => {
    const e = nascer(c, { semente: 3, ano: 2026 });
    e.historico.push({ ...e.historico[0]!, id: 999, mudancas: [{ c: 'amigo.dinheiro', d: 9600, p: 'eu' }] });
    const s = c.porId.get('amigo_devolve')!;
    expect(valorDoPedido(s.sucesso!.efeitos, e, 'amigo')).toBe(9600);
    expect(s.condicoes).not.toHaveProperty('ator.dinheiro');
  });

  it('a demissão do terceiro ano da crise chega neste ano, na frente da lembrança marcada (I-492)', () => {
    const demissao = c.porId.get('demissao')!;
    let conferidas = 0;
    for (let semente = 1; semente <= 12 && conferidas < 3; semente++) {
      const e = nascer(c, { semente, ano: 2026 });
      const r = criarRng(semente);
      while (e.vivo && e.idade < 45) {
        if (e.idade >= 28 && atende(demissao.condicoes, e) && !e.agenda.some((a) => a.evento.startsWith('luto')) && !(e.vistos['demissao'] ?? []).some((i) => e.idade - i < 4)) {
          const crise = e.historico.findLast((h) => h.ano <= e.ano - 3)!;
          e.agenda = [{ evento: 'filho_adolescente', ano: e.ano + 1, origem: crise.id }, { evento: 'demissao', ano: e.ano + 1, origem: crise.id }];
          avancarAno(e, c);
          if (atende(demissao.condicoes, e) && !e.historico.some((h) => h.ano === e.ano && h.tipo === 'evento' && h.ref?.startsWith('luto'))) {
            expect(e.pendente?.storylet).toBe('demissao');
            conferidas++;
          }
          break;
        }
        avancarAno(e, c);
        while (e.vivo && e.pendente) escolher(e, c, decidir('aleatoria', e, c, r));
      }
    }
    expect(conferidas).toBe(3);
  });
});

it('a concorrência que veio com a herança não chega como gente nova (I-494)', () => {
  let vistas = 0;
  const r = criarRng(494);
  for (let semente = 1; semente <= 60 && vistas < 2; semente++) {
    let e = nascer(c, { semente, ano: 2026 });
    const jogar = (): void => {
      while (e.vivo) {
        if (e.pendente) escolher(e, c, decidir('aleatoria', e, c, r));
        else avancarAno(e, c);
      }
    };
    jogar();
    if (!Object.values(e.entidades).some((x) => x.tipo === 'empresa')) continue;
    if (!herdeiroPossivel(e, c)) continue;
    e = continuarComoHerdeiro(e, c);
    const desde = e.ano;
    jogar();
    for (const h of e.historico.filter((x) => x.ref === 'regra:rival_chegou')) {
      const rival = Object.values(e.entidades).find((x) => x.tipo === 'empresa' && h.texto.includes(x.nome));
      if (rival?.q['fundada']) expect(rival.q['fundada'].ano).toBeGreaterThanOrEqual(desde);
    }
    if (e.historico.some((x) => x.texto.startsWith('A briga veio junto com a empresa.'))) vistas++;
  }
  expect(vistas).toBeGreaterThan(0);
}, 120_000);

describe('mais uma geração lida inteira (I-497)', () => {
  const adulto = (idade: number): EstadoVida => {
    const e = nascer(c, { semente: 3, ano: 2026 });
    e.idade = idade;
    e.ano = e.anoNascimento + idade;
    return e;
  };
  const muda = (e: EstadoVida, idade: number, d: number): void => {
    const reg: Mudanca[] = [];
    const h = novaEntrada(e, { tipo: 'evento', causa: 'escolha', texto: 'Trabalho.' });
    h.idade = idade;
    h.ano = e.anoNascimento + idade;
    somar(e, reg, 'eu', 'renda', d);
    lancar(e, h, reg);
  };

  it('o INSS olha a vida de trabalho, e não só o último salário', () => {
    const e = adulto(65);
    muda(e, 25, 60_000);
    muda(e, 40, 60_000);
    muda(e, 55, -100_000);
    // Quinze anos a 60 mil, quinze a 120 mil e onze a 20 mil.
    expect(mediaDosSalarios(e)).toBeCloseTo((15 * 60_000 + 15 * 120_000 + 11 * 20_000) / 41, 0);
    expect(lerCaminho(e, 'eu.beneficio')).toBeGreaterThan(50_000);
  });

  it('o golpe num negócio pequeno não deixa dívida de fortuna', () => {
    const e = adulto(60);
    const eu = e.entidades['eu']!;
    Object.assign(eu.n, { renda: 30_000, dinheiro: 1_000_000 });
    const s = c.porId.get('socio_sumiu')!;
    const fator = (): number => comViagem(e, s, undefined).escolhas![0]!.fracasso!.efeitos!.patrimonioFator!;
    expect(fator()).toBeCloseTo(0.88, 5);
    eu.n['renda'] = 400_000;
    expect(fator()).toBe(0.5);
  });

  it('quem trabalha não é chamado para a casa de repouso', () => {
    const s = c.porId.get('a_casa_ficou_grande')!;
    expect(s.condicoes?.['eu.tem_chefe']).toEqual({ max: 0 });
  });
});

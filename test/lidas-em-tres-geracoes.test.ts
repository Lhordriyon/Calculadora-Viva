/** I-491: o que três gerações lidas inteiras mostraram, consertado na causa. */
import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { beneficioDe } from '../src/motor/campos.ts';
import { valorDoPedido } from '../src/motor/decisao.ts';
import { somarQualidade } from '../src/motor/livro.ts';
import { jaConcorreu } from '../src/motor/poder.ts';
import { nascer } from '../src/motor/vida.ts';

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
});

/** A verdade que custa uma amizade (1.113, I-556 e I-557): quem recebeu a correção, quem não recebeu, e a recusa que encerra. */
import { describe, expect, it } from 'vitest';
import { conteudo as c } from '../src/conteudo.ts';
import { conferirEstado } from '../src/motor/invariantes.ts';
import { ganhar, lancar, novaEntrada } from '../src/motor/livro.ts';
import { pessoaDoTrabalho } from '../src/motor/familia.ts';
import { anoDosSegredos, segredosDaPessoa } from '../src/motor/segredos.ts';
import { apresentarStorylet, elegivel } from '../src/motor/storylets.ts';
import type { Entidade, EstadoVida, Mudanca } from '../src/motor/tipos.ts';
import { anoDasVersoes, quemGuarda } from '../src/motor/versoes.ts';
import { escolher, nascer } from '../src/motor/vida.ts';

function comAmigo(semente = 3): EstadoVida {
  const e = nascer(c, { semente, ano: 2026 });
  e.idade = 30;
  e.ano += 30;
  e.agenda = [];
  Object.assign(e.entidades['eu']!.n, { renda: 40_000, custo: 20_000 });
  e.entidades['eu']!.t['ocupacao'] = 'padeiro';
  const gente = (id: string, nome: string): Entidade => ({ ...pessoaDoTrabalho(e, c, 'colega', 'padeiro'), id, nome });
  e.entidades['colega'] = gente('colega', 'Joana');
  e.entidades['amigo'] = gente('amigo', 'Caio');
  e.entidades['amor'] = gente('amor', 'Lia');
  for (const id of ['mae', 'pai', 'irmao', 'irmao2', 'irmao3']) if (e.entidades[id]) e.entidades[id]!.n['sem_contato'] = 0;
  return e;
}
/** Responde à cena pela opção que começa assim; `sorte` empurra o vínculo de quem decide. */
function responder(e: EstadoVida, id: string, comeco: string, ator: string): string {
  apresentarStorylet(e, c.porId.get(id)!, ator, 'diretor', [], undefined, c);
  const i = e.pendente!.opcoes.findIndex((o) => o.texto.startsWith(comeco));
  expect(e.pendente!.opcoes[i]?.disponivel, `${id}: ${e.pendente!.opcoes.map((o) => o.texto).join(' / ')}`).toBe(true);
  escolher(e, c, i);
  return e.historico.findLast((h) => h.ref === id)!.resultado ?? '';
}
/** O amigo aceita (ou não) sempre. */
function amigoQue(e: EstadoVida, aceita: boolean): void {
  Object.assign(e.entidades['amigo']!.n, aceita ? { vinculo: 100, confianca: 100, magoa: 0 } : { vinculo: 0, confianca: 0, magoa: 60 });
}

describe('a versão e a correção (I-557)', () => {
  it('quem ouviu de você guarda a versão, e o amigo não sabe quem espalhou', () => {
    const e = comAmigo();
    const texto = responder(e, 'o_envelope_da_quadra', 'Passar', 'colega');
    expect(quemGuarda(e).slice(0, 2)).toEqual(['colega', 'amor']);
    expect(texto).toContain('Joana, Lia e');
    expect(segredosDaPessoa(e, c, 'amigo').naoSabe.map((s) => s.id)).toContain('historia');
    expect(e.agenda.at(-1)).toMatchObject({ evento: 'o_envelope_apareceu', ator: 'amigo' });
    expect(conferirEstado(e, c)).toEqual([]);
  });
  it('a correção só muda quem a recebeu', () => {
    const e = comAmigo();
    responder(e, 'o_envelope_da_quadra', 'Passar', 'colega');
    e.entidades['amor']!.n['sem_contato'] = 5;
    const antes = { ...e.entidades['amor']!.n };
    const texto = responder(e, 'o_envelope_apareceu', 'Desmentir', 'amigo');
    expect(texto).toMatch(/A correção chegou a Joana/);
    expect(texto).toMatch(/Lia não respondeu, e ficou com a versão antiga/);
    expect(quemGuarda(e)).toEqual(['amor']);
    expect(e.entidades['amor']!.n).toEqual(antes);
    expect(segredosDaPessoa(e, c, 'amigo').naoSabe.map((s) => s.id)).toContain('historia');
  });
  it('quem chega na vaga não herda a lembrança, e quem saiu levou a versão antiga', () => {
    const e = comAmigo();
    responder(e, 'o_envelope_da_quadra', 'Passar', 'colega');
    e.entidades['colega'] = { ...pessoaDoTrabalho(e, c, 'colega', 'padeiro'), nome: 'Rita' };
    expect(quemGuarda(e)).not.toContain('colega');
    expect(segredosDaPessoa(e, c, 'colega').sabe).toEqual([]);
    const texto = responder(e, 'o_envelope_apareceu', 'Desmentir', 'amigo');
    expect(texto).not.toContain('Rita');
    expect(texto).toContain('já não trabalha com você, e levou a versão antiga');
  });
  it('sem ninguém para receber, a opinião não muda à distância', () => {
    const e = comAmigo();
    responder(e, 'o_envelope_da_quadra', 'Passar', 'colega');
    const guardam = quemGuarda(e);
    for (const id of guardam) e.entidades[id]!.n['sem_contato'] = 9;
    expect(responder(e, 'o_envelope_apareceu', 'Desmentir', 'amigo')).toContain('não achou ninguém para ouvir');
    expect(quemGuarda(e)).toEqual(guardam);
    e.ano += 3;
    anoDasVersoes(e, c);
    expect(e.agenda.some((a) => a.evento === 'a_versao_antiga')).toBe(false);
    e.entidades['amor']!.n['sem_contato'] = 0;
    anoDasVersoes(e, c);
    expect(e.agenda.at(-1)).toMatchObject({ evento: 'a_versao_antiga', ator: 'amor' });
    responder(e, 'a_versao_antiga', 'Contar', 'amor');
    expect(quemGuarda(e)).toEqual(guardam.filter((x) => x !== 'amor'));
  });
  it('perguntar antes não deixa versão nenhuma', () => {
    const e = comAmigo();
    responder(e, 'o_envelope_da_quadra', 'Perguntar', 'colega');
    expect(quemGuarda(e)).toEqual([]);
    expect(e.agenda.some((a) => a.evento === 'o_envelope_apareceu')).toBe(false);
  });
  it('a verdade pode custar a amizade, e a recusa encerra a insistência', () => {
    let custou = 0;
    for (let s = 0; s < 12; s++) {
      const e = comAmigo(s);
      responder(e, 'o_envelope_da_quadra', 'Passar', 'colega');
      amigoQue(e, false);
      responder(e, 'o_envelope_apareceu', 'Contar', 'amigo');
      expect(quemGuarda(e)).toEqual([]);
      if (!e.entidades['amigo']!.q['encerrou']) continue;
      custou++;
      for (const id of ['pedir_desculpas', 'fazer_as_pazes', 'conversar_de_verdade', 'programa_junto', 'pedir_um_pix']) expect(elegivel(c.porId.get(id)!, e, 'amigo'), id).toBe(false);
      expect(e.agenda.at(-1)).toMatchObject({ evento: 'a_bola_no_portao', ator: 'amigo' });
      responder(e, 'a_bola_no_portao', 'Calçar', 'amigo');
      expect(e.entidades['amigo']!.q['encerrou'] ?? e.entidades['amigo']!.q['rompido']).toBeUndefined();
    }
    expect(custou).toBeGreaterThan(6);
    const e = comAmigo();
    responder(e, 'o_envelope_da_quadra', 'Passar', 'colega');
    amigoQue(e, true);
    responder(e, 'o_envelope_apareceu', 'Contar', 'amigo');
    expect(e.entidades['amigo']!.q['escondido_historia']).toBeUndefined();
    expect(e.entidades['amigo']!.q['encerrou']).toBeUndefined();
  });
  it('quem ouviu pode contar ao amigo de onde a história saiu', () => {
    let contou = 0;
    for (let s = 0; s < 30; s++) {
      const e = comAmigo(s);
      responder(e, 'o_envelope_da_quadra', 'Passar', 'colega');
      for (let i = 0; i < 6 && !e.agenda.some((a) => a.evento === 'contaram_da_historia'); i++) anoDosSegredos(e, c);
      const r = e.agenda.find((a) => a.evento === 'contaram_da_historia');
      if (!r) continue;
      contou++;
      expect(r.ator).toBe('amigo');
      expect(e.entidades[r.fonte!]!.q['sabe_historia']).toBeDefined();
    }
    expect(contou).toBeGreaterThan(3);
  });
});

describe('a crise que se finge não ver (I-556)', () => {
  const casado = (vinculo: number, magoa: number, s = 5): EstadoVida => {
    const e = comAmigo(s);
    const reg: Mudanca[] = [];
    const h = novaEntrada(e, { tipo: 'regra', causa: 'regra', ref: 'teste', texto: 'Casou.' });
    for (const q of ['namoro', 'casado']) ganhar(e, reg, 'eu', q, h.id);
    lancar(e, h, reg);
    Object.assign(e.entidades['amor']!.n, { vinculo, magoa, confianca: vinculo });
    e.entidades['eu']!.n['dinheiro'] = 50_000;
    return e;
  };
  it('fingir marca a volta da crise, e calar de novo acaba com o casamento', () => {
    const e = casado(50, 10);
    responder(e, 'separacao', 'Fingir', 'amor');
    expect(e.agenda.at(-1)).toMatchObject({ evento: 'a_gaveta_vazia', ator: 'amor' });
    responder(e, 'a_gaveta_vazia', 'Fechar', 'amor');
    expect(e.entidades['eu']!.q['casado']).toBeUndefined();
    expect(e.entidades['eu']!.q['separado']).toBeDefined();
  });
  it('a terapia é a pessoa quem decide, pelo que há entre os dois', () => {
    const fica = (v: number, m: number): number => {
      let n = 0;
      for (let s = 0; s < 40; s++) {
        const e = casado(v, m, s);
        responder(e, 'separacao', 'Terapia', 'amor');
        if (e.entidades['eu']!.q['casado']) n++;
      }
      return n;
    };
    expect(fica(80, 0)).toBeGreaterThan(fica(30, 25) + 10);
  });
});

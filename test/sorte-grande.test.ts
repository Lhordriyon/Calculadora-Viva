import { describe, expect, it } from 'vitest';
import { conteudo as c } from '../src/conteudo.ts';
import { escreverSave, lerSave, saveVazio } from '../src/jogo/salvar.ts';
import { operar } from '../src/motor/carteira.ts';
import { causasDe } from '../src/motor/condicoes.ts';
import { escolherDoAno } from '../src/motor/diretor.ts';
import { ganhar } from '../src/motor/livro.ts';
import { apresentarStorylet, elegivel, opcoesDe } from '../src/motor/storylets.ts';
import type { Entrada, EstadoVida } from '../src/motor/tipos.ts';
import { escolher, nascer } from '../src/motor/vida.ts';
import { efeitosBorboleta } from '../src/motor/virada.ts';

function idade(e: EstadoVida, anos: number) {
  e.idade = anos;
  e.ano = e.anoNascimento + anos;
}

function responder(e: EstadoVida, id: string, opcao: number) {
  const s = c.porId.get(id)!;
  expect(elegivel(s, e, undefined)).toBe(true);
  apresentarStorylet(e, s, undefined, 'diretor', causasDe(s.condicoes, e));
  escolher(e, c, opcao);
  return e.historico.at(-1)!;
}

function sonhar(opcao: number) {
  const e = nascer(c, { semente: 83, ano: 2026 });
  e.agenda = [];
  idade(e, 15);
  responder(e, 'o_que_voce_quer_da_vida', opcao);
  idade(e, 23);
  return e;
}

describe('a sorte grande (S4)', () => {
  it('exige uma empresa madura com qualidade e lembra quem a fundou', () => {
    const e = sonhar(1);
    const s = c.porId.get('sorte_grande_imperio')!;
    e.entidades.eu!.n.dinheiro = 100000;
    const abertura = operar(e, c, { tipo: 'abrir', setor: 'tecnologia', valor: 80000 });
    e.entidades.empresa!.n.qualidade = 50;
    expect(elegivel(s, e, undefined)).toBe(false);
    idade(e, 25);
    e.entidades.empresa!.n.qualidade = 49;
    expect(elegivel(s, e, undefined)).toBe(false);
    e.entidades.empresa!.n.qualidade = 50;
    expect(responder(e, s.id, 2).causas).toContain(abertura.id);
    expect(e.agenda).toEqual([]);
  });

  it('exige mandato e apoio, e recusar também gasta a chance entre sonhos', () => {
    const e = sonhar(2);
    const eu = e.entidades.eu!;
    const s = c.porId.get('sorte_grande_presidencia')!;
    eu.n.popularidade = 40;
    expect(elegivel(s, e, undefined)).toBe(false);
    eu.t.cargo = 'vereador';
    eu.n.popularidade = 39;
    expect(elegivel(s, e, undefined)).toBe(false);
    eu.n.popularidade = 40;
    ganhar(e, [], 'eu', 'projeto_estrela', null);
    ganhar(e, [], 'eu', 'musico', null);
    eu.n.fama = 30;
    const outra = c.porId.get('sorte_grande_estrela')!;
    expect(elegivel(outra, e, undefined)).toBe(true);
    responder(e, s.id, 2);
    expect(elegivel(outra, e, undefined)).toBe(false);
    expect(e.agenda).toEqual([]);
  });

  it.each([
    [0, 3, 'a_oficina_prometida'],
    [1, 6, 'o_cracha_guardado'],
  ] as const)('a decisão %i volta depois de %i anos, mesmo salvando no meio', (opcao, prazo, volta) => {
    const e = sonhar(0);
    const s = c.porId.get('sorte_grande_estrela')!;
    e.entidades.eu!.n.fama = 12;
    expect(elegivel(s, e, undefined)).toBe(false);
    const palco = responder(e, 'o_primeiro_palco', 0);
    const chance = responder(e, s.id, opcao);
    expect(chance.causas).toContain(palco.id);
    expect(e.agenda).toEqual([{ evento: volta, ano: e.ano + prazo, origem: chance.id }]);
    const salvo = escreverSave({ ...saveVazio(), vida: e });
    const copia = lerSave(salvo, c).vida!;
    for (const vida of [e, copia]) {
      idade(vida, 23 + prazo);
      const retorno = escolherDoAno(vida, c, undefined, [])!;
      expect(retorno.s.id).toBe(volta);
      apresentarStorylet(vida, retorno.s, undefined, 'diretor', retorno.causas);
      expect(vida.pendente?.causas).toEqual([chance.id]);
      escolher(vida, c, 0);
      const antes = JSON.stringify(vida);
      const historias = efeitosBorboleta(vida.historico, c);
      expect(historias[0]!.slice(-2).map((h) => h.ref)).toEqual([s.id, volta]);
      expect(JSON.stringify(vida)).toBe(antes);
    }
    expect(copia).toEqual(e);
  });

  it('a escola só pode contratar os professores com o dinheiro na conta na hora da volta', () => {
    const e = sonhar(1);
    const s = c.porId.get('a_oficina_prometida')!;
    expect(elegivel(s, e, undefined)).toBe(false);
    ganhar(e, [], 'eu', 'sorte_grande', null);
    e.entidades.eu!.n.dinheiro = 5999;
    expect(opcoesDe(e, s, undefined)[1]?.disponivel).toBe(false);
    e.entidades.eu!.n.dinheiro = 6000;
    responder(e, s.id, 1);
    expect(e.entidades.eu!.n.dinheiro).toBe(0);
  });
});

describe('efeito borboleta', () => {
  it('segue causas, sem costurar coincidências, pular uma cena sem texto ou repetir ramos', () => {
    const cena = (id: number, ...causas: number[]): Entrada => ({
      id, causas, idade: id, ano: 2026 + id, tipo: 'acao', causa: 'acao', resumo: 'estudou', texto: '',
    });
    const livro = [cena(1), cena(2, 1), cena(3), cena(4, 3, 2), cena(5, 2), cena(6, 8), cena(7, 6), cena(8, 7)];
    expect(efeitosBorboleta(livro, c).map((p) => p.map((h) => h.id))).toEqual([[1, 2, 5], [6, 7, 8]]);
    delete livro[1]!.resumo;
    expect(efeitosBorboleta(livro.slice(0, 5), c)).toEqual([]);
  });
});

import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { escreverSave, lerSave, saveVazio } from '../src/jogo/salvar.ts';
import { acoesComPessoa, agir } from '../src/motor/acoes.ts';
import { novaGravacao, refazer } from '../src/motor/caminho.ts';
import { causasDe } from '../src/motor/condicoes.ts';
import { escolherDoAno } from '../src/motor/diretor.ts';
import { personagensAgem } from '../src/motor/familia.ts';
import { ganhar } from '../src/motor/livro.ts';
import { novaMemoria } from '../src/motor/memoria.ts';
import { criarPersonagem } from '../src/motor/pessoas.ts';
import { criarRng } from '../src/motor/rng.ts';
import { apresentarStorylet, decisaoDoTeste, elegivel } from '../src/motor/storylets.ts';
import type { EstadoVida } from '../src/motor/tipos.ts';
import { escolher, nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();
const bolo = c.porId.get('ensinar_o_bolo')!;
const banca = c.porId.get('a_banca_de_bolos')!;
const cafe = c.porId.get('o_cafe_da_praca')!;

function passar(e: EstadoVida, anos: number): void {
  e.ano += anos;
  e.idade += anos;
}

function casa() {
  const e = nascer(c, { semente: 17, ano: 2026 });
  passar(e, 25);
  ganhar(e, [], 'eu', 'pai_mae', null);
  criarPersonagem(e, c, 'filho', []);
  passar(e, 7);
  criarPersonagem(e, c, 'filho', []);
  passar(e, 14);
  e.entidades['filho2']!.t['traco'] = 'ambicioso';
  e.entidades['eu']!.n['dinheiro'] = 500;
  return e;
}

function reabrir(e: EstadoVida) {
  return lerSave(escreverSave({ ...saveVazio(), vida: e }), c).vida!;
}

function convidar(sim: boolean) {
  for (let i = 1; i <= 100; i++) {
    const e = casa();
    e.rng = criarRng(i);
    const h = agir(e, c, 'familia', { id: bolo.id, ator: 'filho2' });
    if (h.resposta === (sim ? 'sim' : 'nao')) return { e, h };
  }
  throw new Error('O convite teve sempre a mesma resposta');
}

function abrirBanca() {
  const { e, h } = convidar(true);
  passar(e, 2);
  apresentarStorylet(e, banca, 'filho2', 'npc', causasDe(banca.condicoes, e, 'filho2'));
  return { e, h };
}

describe('de quem é a receita (S6)', () => {
  it('a folha de cada filho oferece companhia e ensino e respeita a idade de cada um', () => {
    const e = casa();
    for (const id of ['filho', 'filho2']) {
      const opcoes = acoesComPessoa(e, c, id);
      expect(opcoes.find((a) => a.s === bolo)?.rotulo).toContain(e.entidades[id]!.nome);
      expect(opcoes.find((a) => a.s.id === 'tempo_com_filho')?.ator).toBe(id);
    }
    const vinculo = e.entidades['filho']!.n['vinculo'];
    const h = agir(e, c, 'familia', { id: 'tempo_com_filho', ator: 'filho2' });
    expect(h.texto).toMatch(/fone dividido|adolescente|ensinou um jogo|hambúrguer no carro|quarto por dentro/);
    expect(e.entidades['filho']!.n['vinculo']).toBe(vinculo);
    expect(h.mudancas?.some((m) => m.c === 'filho2.vinculo')).toBe(true);
    passar(e, 1);
    expect(elegivel(bolo, e, 'filho')).toBe(false);
    expect(elegivel(bolo, e, 'filho2')).toBe(true);
    e.entidades['eu']!.n['dinheiro'] = 29;
    expect(elegivel(bolo, e, 'filho2')).toBe(false);
  });

  it('o que aconteceu aos catorze muda a disposição para o convite sem afetar o irmão', () => {
    const chance = (i: number, id: string) => {
      const e = casa();
      apresentarStorylet(e, c.porId.get('filho_adolescente')!, 'filho2', 'diretor', []);
      escolher(e, c, i);
      return decisaoDoTeste(e, c, bolo.teste!, id, bolo.sucesso).chance;
    };
    expect(chance(0, 'filho2')).toBeGreaterThan(chance(1, 'filho2'));
    expect(chance(2, 'filho2')).toBeGreaterThan(chance(1, 'filho2'));
    expect(chance(0, 'filho')).toBe(chance(1, 'filho'));
  });

  it('a recusa poupa o dinheiro, dá tempo ao filho e não produz a receita', () => {
    const { e } = convidar(false);
    expect(e.entidades['eu']!.n['dinheiro']).toBe(500);
    expect(e.entidades['filho2']!.q['receita_de_casa']).toBeUndefined();
    passar(e, 1);
    expect(elegivel(bolo, e, 'filho2')).toBe(false);
    passar(e, 1);
    expect(elegivel(bolo, e, 'filho2')).toBe(true);
    expect(elegivel(banca, e, 'filho2')).toBe(false);
    expect(elegivel(cafe, e, 'filho2')).toBe(false);
  });

  it('a mesma aula pode virar uma banca ou um café, conforme o traço de quem aprendeu', () => {
    const { e, h } = convidar(true);
    expect(e.entidades['eu']!.n['dinheiro']).toBe(470);
    expect(e.entidades['filho2']!.q['receita_de_casa']?.causa).toBe(h.id);
    passar(e, 1);
    expect(elegivel(banca, e, 'filho2')).toBe(false);
    passar(e, 1);
    expect(elegivel(bolo, e, 'filho2')).toBe(false);
    for (const t of c.mundo.tracos) {
      e.entidades['filho2']!.t['traco'] = t.id;
      expect([cafe, banca].filter((s) => elegivel(s, e, 'filho2'))).toHaveLength(1);
    }
    for (const [traco, s] of [['ambicioso', banca], ['generoso', cafe]] as const) {
      e.entidades['filho2']!.t['traco'] = traco;
      let apareceu = false;
      for (let i = 0; !apareceu && i < 100; i++) {
        const v = structuredClone(e);
        v.rng = criarRng(i + 1);
        const x = personagensAgem(v, c, undefined).find((a) => a.s.id === s.id);
        if (!x) continue;
        expect(x.ator).toBe('filho2');
        expect(x.causa).toBe('npc');
        expect(x.causas).toContain(h.id);
        apareceu = true;
      }
      expect(apareceu).toBe(true);
    }
    expect(elegivel(banca, e, 'filho') || elegivel(cafe, e, 'filho')).toBe(false);
    e.entidades['filho2']!.n['vinculo'] = 39;
    expect(elegivel(cafe, e, 'filho2')).toBe(false);
  });

  it('a primeira compra transfere exatamente o preço de um bolso ao outro', () => {
    const { e, h } = abrirBanca();
    const antes = e.entidades['filho2']!.n['dinheiro'] ?? 0;
    escolher(e, c, 0);
    expect(e.entidades['eu']!.n['dinheiro']).toBe(420);
    expect(e.entidades['filho2']!.n['dinheiro']).toBe(antes + 50);
    expect(e.historico.at(-1)!.causas).toContain(h.id);
    expect(e.agenda.some((a) => a.evento === 'a_assinatura_na_receita')).toBe(false);
    const semCaixa = casa();
    semCaixa.entidades['eu']!.n['dinheiro'] = 49;
    apresentarStorylet(semCaixa, banca, 'filho2', 'npc', []);
    expect(semCaixa.pendente?.opcoes[0]?.disponivel).toBe(false);
    expect(() => escolher(semCaixa, c, 0)).toThrow();
  });

  it('o crédito indevido volta três anos depois, com a pessoa certa e um pedido de perdão que ela pode recusar', () => {
    const { e } = abrirBanca();
    escolher(e, c, 2);
    const assinatura = e.historico.at(-1)!;
    expect(e.agenda).toContainEqual({ evento: 'a_assinatura_na_receita', ator: 'filho2', origem: assinatura.id, ano: e.ano + 3 });
    passar(e, 3);
    // Com trabalho: quem está parado tem a vaga na frente, e a assinatura espera um ano.
    e.entidades['eu']!.n['renda'] = 40000;
    e.entidades['eu']!.t['ocupacao'] = 'vendedora';
    const distante = reabrir(e);
    ganhar(distante, [], 'filho2', 'rompido', null);
    expect(escolherDoAno(distante, c, undefined, [])?.s.id).not.toBe('a_assinatura_na_receita');
    const x = escolherDoAno(e, c, undefined, [])!;
    expect(x.s.id).toBe('a_assinatura_na_receita');
    expect(x.causas).toContain(assinatura.id);
    apresentarStorylet(e, x.s, x.ator, x.causa, x.causas);
    const respostas = new Set();
    for (let i = 1; i < 100 && respostas.size < 2; i++) {
      const v = structuredClone(e);
      v.rng = criarRng(i);
      const salvo = reabrir(v);
      escolher(v, c, 0);
      escolher(salvo, c, 0);
      expect(salvo.historico.at(-1)).toEqual(v.historico.at(-1));
      expect(v.historico.at(-1)!.causas).toContain(assinatura.id);
      respostas.add(v.historico.at(-1)!.resposta);
    }
    expect(respostas).toEqual(new Set(['sim', 'nao']));
  });

  it('a receita que veio dos avós também serve para a iniciativa do próprio filho', () => {
    for (const i of [0, 1]) {
      const e = casa();
      apresentarStorylet(e, c.porId.get('ate_dar_o_ponto')!, 'filho2', 'diretor', []);
      escolher(e, c, i);
      const h = e.historico.at(-1)!;
      passar(e, 2);
      expect(elegivel(banca, e, 'filho2')).toBe(true);
      expect(causasDe(banca.condicoes, e, 'filho2')).toContain(h.id);
    }
  });

  it('a gravação de tempo em família anterior à escolha do filho ainda aponta para o primeiro', () => {
    const e = casa();
    const g = novaGravacao(e, novaMemoria());
    g.comandos.push({ t: 'agir', verbo: 'familia', escolha: { id: 'tempo_com_filho' } });
    const lido = lerSave(escreverSave({ ...saveVazio(), vida: e, gravacao: g }), c);
    expect(refazer(c, lido.gravacao!).historico.at(-1)?.ator).toBe('filho');
  });
});

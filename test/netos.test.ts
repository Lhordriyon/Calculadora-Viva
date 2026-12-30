import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { escreverSave, lerSave, saveVazio } from '../src/jogo/salvar.ts';
import { candidatosDe, escolherDoAno } from '../src/motor/diretor.ts';
import { continuarComoHerdeiro, herdeiroPossivel } from '../src/motor/herdeiro.ts';
import { ganhar } from '../src/motor/livro.ts';
import { criarPersonagem } from '../src/motor/pessoas.ts';
import { apresentarStorylet, elegivel } from '../src/motor/storylets.ts';
import type { EstadoVida } from '../src/motor/tipos.ts';
import { escolher, morrer, nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();

function passar(e: EstadoVida, anos: number): void {
  e.ano += anos;
  e.idade += anos;
}

function familia(semente = 1, filhos = 1) {
  const e = nascer(c, { semente, ano: 2026 });
  passar(e, 30);
  ganhar(e, [], 'eu', 'pai_mae', null);
  for (let i = 0; i < filhos; i++) {
    criarPersonagem(e, c, 'filho', []);
    passar(e, 2);
  }
  passar(e, 30 - 2 * filhos);
  return e;
}

function anunciar(e: EstadoVida, escolha = 0, ator = 'filho', evento = 'netos') {
  const s = c.porId.get(evento)!;
  expect(elegivel(s, e, ator)).toBe(true);
  apresentarStorylet(e, s, ator, 'diretor', []);
  escolher(e, c, escolha);
  return e.entidades['eu']!.q['avo_coruja']!;
}

function reabrir(e: EstadoVida) {
  return lerSave(escreverSave({ ...saveVazio(), vida: e }), c).vida!;
}

describe('a vida que o filho já tinha (S5)', () => {
  it('conserva a data em cem famílias, inclusive quando o sorteio não daria filhos', () => {
    for (let semente = 1; semente <= 100; semente++) {
      const e = familia(semente);
      const nascimento = anunciar(e, semente % 2);
      passar(e, 9);
      morrer(e, c);
      const h = continuarComoHerdeiro(e, c);
      expect(h.entidades['filho']?.nascimento).toBe(nascimento.ano);
      expect(h.entidades['eu']!.n['filhos']).toBe(1);
      expect(h.entidades['eu']!.q['pai_mae']).toMatchObject({ ano: nascimento.ano, idade: 30, causa: h.historico[0]!.id });
      expect(h.agenda.find((a) => a.evento === 'filho_adolescente')).toMatchObject({ ano: nascimento.ano + 14, ator: 'filho' });
      expect(h.agenda.find((a) => a.evento === 'filho_formatura')!.ano - nascimento.ano).toBeGreaterThanOrEqual(21);
    }
  });

  it('quem herda não chega com um par ou uma criança de que a vida anterior nunca soube (I-484)', () => {
    let casados = 0;
    for (let semente = 1; semente <= 80; semente++) {
      const e = familia(semente);
      const casou = semente % 2 === 0;
      if (casou) {
        ganhar(e, [], 'filho', 'casado', null);
        ganhar(e, [], 'filho', 'pai_mae', null);
      }
      const ano = e.ano;
      passar(e, 6);
      morrer(e, c);
      const h = continuarComoHerdeiro(e, c);
      expect(!!h.entidades['filho'], `semente ${semente}`).toBe(casou);
      expect(!!h.entidades['eu']!.q['casado']).toBe(casou);
      if (!casou) continue;
      casados++;
      expect(h.entidades['filho']!.nascimento).toBe(ano);
      expect(h.entidades['eu']!.q['casado']!.ano).toBe(ano);
      expect(h.entidades['amor']).toBeDefined();
    }
    expect(casados).toBe(40);
  });

  it('o anúncio pelo sonho já vale aos vinte anos e não se repete pela outra cena', () => {
    const e = familia();
    passar(e, -10);
    ganhar(e, [], 'eu', 'projeto_os_netos', null);
    const nascimento = anunciar(e, 0, 'filho', 'o_primeiro_neto');
    const nova = structuredClone(e);
    passar(nova, 3);
    expect(elegivel(c.porId.get('netos')!, nova, 'filho')).toBe(false);
    morrer(e, c);
    const h = continuarComoHerdeiro(e, c);
    expect(h.entidades['filho']?.nascimento).toBe(h.ano);
    expect(h.entidades['eu']!.n['custo']).toBe(12000);
    expect(h.agenda.find((a) => a.evento === 'o_bocejo_no_fim')?.ano).toBe(nascimento.ano + 7);
  });

  it('a notícia, as férias e o cuidado pertencem à pessoa certa', () => {
    const e = familia(3, 3);
    e.entidades['filho']!.vivo = false;
    e.entidades['filho3']!.nascimento = e.ano - 12;
    const s = c.porId.get('netos')!;
    expect(candidatosDe([s], e, undefined, 'diretor', () => false).map((x) => x.ator)).toEqual(['filho2']);
    const ferias = c.porId.get('netos_nas_ferias')!;
    expect(elegivel(ferias, e, 'filho2')).toBe(false);
    const nascimento = anunciar(e, 1, 'filho2');
    expect(elegivel(ferias, e, 'filho2')).toBe(false);
    passar(e, 6);
    expect(elegivel(ferias, e, 'filho2')).toBe(true);
    for (const id of ['cuidar_netos', 'netos_nas_ferias']) expect(elegivel(c.porId.get(id)!, e, 'filho3')).toBe(false);
    e.entidades['eu']!.t['testamento'] = 'filho2';
    morrer(e, c);
    const h = continuarComoHerdeiro(e, c);
    expect(h.entidades['filho']?.nascimento).toBe(nascimento.ano);
    expect(h.historico[0]!.texto).toContain('receita de bolo');
  });

  it('se o irmão herda, a criança é sobrinha e conserva o ano no testamento seguinte', () => {
    const e = familia(4, 2);
    const nascimento = anunciar(e, 1, 'filho2');
    passar(e, 8);
    morrer(e, c);
    const h = continuarComoHerdeiro(e, c);
    expect(h.entidades['irmao']?.n['filhos']).toBe(1);
    expect(h.agenda.some((a) => a.evento === 'ate_dar_o_ponto')).toBe(false);
    h.entidades['eu']!.t['testamento'] = 'sobrinho';
    morrer(h, c);
    expect(herdeiroPossivel(h, c)?.nascimento).toBe(nascimento.ano);
  });

  it('se o par herda antes, a lembrança acompanha quem muda de papel', () => {
    const e = familia(5, 2);
    criarPersonagem(e, c, 'amor', []);
    e.entidades['eu']!.t['testamento'] = 'amor';
    const nascimento = anunciar(e, 0, 'filho2');
    e.entidades['filho']!.vivo = false;
    passar(e, 22);
    morrer(e, c);
    const h = continuarComoHerdeiro(e, c);
    expect(h.entidades['eu']!.q['avo_coruja']!.ano).toBe(nascimento.ano);
    expect(elegivel(c.porId.get('netos')!, h, 'filho')).toBe(false);
    morrer(h, c);
    const neto = continuarComoHerdeiro(h, c);
    expect(neto.entidades['filho']?.nascimento).toBe(nascimento.ano);
    expect(neto.agenda.some((a) => a.evento === 'filho_adolescente' || a.evento === 'filho_formatura')).toBe(false);
  });

  it.each(['o_bocejo_no_fim', 'ate_dar_o_ponto'])('a escolha volta em %s e só o que saiu de casa pode virar aula', (evento) => {
    const e = familia(6);
    anunciar(e, evento === 'o_bocejo_no_fim' ? 0 : 1);
    passar(e, 9);
    morrer(e, c);
    const h = continuarComoHerdeiro(e, c);
    expect(continuarComoHerdeiro(reabrir(e), c)).toEqual(h);
    // O velório de quem morreu vem primeiro (I-384); passado ele, a lembrança tem a vez.
    expect(h.agenda.some((a) => a.evento.startsWith('luto'))).toBe(true);
    h.agenda = h.agenda.filter((a) => !a.evento.startsWith('luto'));
    passar(h, 1);
    const cena = escolherDoAno(h, c, undefined, [])!;
    expect(cena.s.id).toBe(evento);
    expect(cena.causas).toContain(h.historico[0]!.id);
    apresentarStorylet(h, cena.s, cena.ator, cena.causa, cena.causas);
    const emCasa = reabrir(h);
    escolher(emCasa, c, 1);
    expect(emCasa.agenda.some((a) => a.evento === 'quem_aprendeu_ensina')).toBe(false);
    escolher(h, c, 0);
    const escolha = h.historico.find((x) => x.ref === evento)!;
    passar(h, 2);
    const semContato = structuredClone(h);
    ganhar(semContato, [], 'filho', 'rompido', null);
    expect(escolherDoAno(semContato, c, undefined, [])?.s.id).not.toBe('quem_aprendeu_ensina');
    const aula = escolherDoAno(reabrir(h), c, undefined, [])!;
    expect(aula.s.id).toBe('quem_aprendeu_ensina');
    expect(aula.ator).toBe('filho');
    expect(aula.causas).toContain(escolha.id);
  });

  it('retoma um anúncio antigo pendente e migra uma escolha já feita uma única vez', () => {
    const e = familia(7);
    apresentarStorylet(e, c.porId.get('netos')!, undefined, 'diretor', []);
    const v = reabrir(e);
    expect(v.pendente?.ator).toBe('filho');
    escolher(v, c, 1);
    const filho = v.entidades['filho']!;
    const antiga = filho.q['bolo_de_sabado']!;
    delete filho.q['bolo_de_sabado'];
    const h = v.historico.find((x) => x.id === antiga.causa)!;
    delete h.ator;
    h.mudancas = h.mudancas!.filter((m) => m.c !== 'filho.bolo_de_sabado');
    passar(v, 10);
    const migrada = reabrir(v);
    expect(migrada.entidades['filho']!.q['bolo_de_sabado']).toEqual(antiga);
    expect(reabrir(migrada)).toEqual(migrada);
    expect(migrada.rng).toEqual(v.rng);
    delete h.escolha;
    expect(reabrir(v).entidades['filho']!.q['bolo_de_sabado']).toBeUndefined();
  });
});

/** O que a décima família lida inteira mostrou (I-513): a mãe de quem herda, a receita com duas letras e o diploma que leva quatro anos. */
import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { conferirEstado } from '../src/motor/invariantes.ts';
import { continuarComoHerdeiro } from '../src/motor/herdeiro.ts';
import { ganhar, lancar, novaEntrada, perder } from '../src/motor/livro.ts';
import { criarPersonagem, moverPessoa } from '../src/motor/pessoas.ts';
import { apresentarStorylet } from '../src/motor/storylets.ts';
import type { EstadoVida } from '../src/motor/tipos.ts';
import { escolher, morrer, nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();
const passar = (e: EstadoVida, anos: number): void => {
  e.ano += anos;
  e.idade += anos;
  lancar(e, { ...novaEntrada(e, { tipo: 'regra', causa: 'regra', ref: 'teste', texto: '' }), calada: true }, []);
};
const chegar = (e: EstadoVida, papel: 'amor' | 'filho'): void => {
  criarPersonagem(e, c, papel, []);
  if (papel === 'amor') ganhar(e, [], 'eu', 'namoro', null);
  lancar(e, { ...novaEntrada(e, { tipo: 'regra', causa: 'regra', ref: 'teste', texto: '' }), calada: true }, []);
};
const adulto = (semente: number): EstadoVida => {
  const e = nascer(c, { semente, ano: 2026 });
  passar(e, 26);
  return e;
};
const herdar = (e: EstadoVida): EstadoVida => {
  Object.assign(e.entidades['eu']!.n, { dinheiro: 900_000, divida: 0 });
  ganhar(e, [], 'eu', 'casado', null);
  morrer(e, c);
  return continuarComoHerdeiro(e, c);
};
const outroSlot = (e: EstadoVida): 'mae' | 'pai' => (e.entidades['eu']!.genero === 'f' ? 'pai' : 'mae');

describe('o outro pai ou a outra mãe de quem herda', () => {
  it('é quem teve a criança, e não quem chegou cinco anos antes do fim', () => {
    const e = adulto(1);
    chegar(e, 'amor');
    const mae = e.entidades['amor']!.nome;
    chegar(e, 'filho');
    passar(e, 2);
    moverPessoa(e, 'amor', 'ex', []);
    perder(e, [], 'eu', 'namoro');
    passar(e, 36);
    chegar(e, 'amor');
    const companheira = e.entidades['amor']!.nome;
    passar(e, 5);
    const h = herdar(e);
    expect(h.entidades[outroSlot(e)]!.nome).toBe(mae);
    expect(h.entidades['eu']!.q['pais_separados']).toBeDefined();
    expect(h.historico[0]!.texto).toContain(companheira);
    expect(h.historico[0]!.texto).not.toMatch(new RegExp(`(sua mãe|seu pai), ${companheira}`));
    expect(conferirEstado(h, c)).toEqual([]);
  });

  it('é o par de sempre, quando a família nunca mudou', () => {
    const e = adulto(2);
    chegar(e, 'amor');
    const par = e.entidades['amor']!.nome;
    chegar(e, 'filho');
    passar(e, 40);
    const h = herdar(e);
    expect(h.entidades[outroSlot(e)]!.nome).toBe(par);
    expect(h.historico[0]!.texto).toContain(par);
  });

  it('é quem ajudou a criar, quando a criança era pequena e não havia outra pessoa', () => {
    const e = adulto(3);
    chegar(e, 'filho');
    passar(e, 3);
    chegar(e, 'amor');
    const par = e.entidades['amor']!.nome;
    passar(e, 35);
    expect(herdar(e).entidades[outroSlot(e)]!.nome).toBe(par);
  });

  it('não é quem chegou depois de a criança crescer', () => {
    const e = adulto(4);
    chegar(e, 'filho');
    passar(e, 36);
    chegar(e, 'amor');
    const par = e.entidades['amor']!.nome;
    passar(e, 3);
    expect(herdar(e).entidades[outroSlot(e)]!.nome).not.toBe(par);
  });
});

describe('a receita do bolo de sábado', () => {
  it('quem já aprendeu a medida não vive a mesma cena de novo: agora há duas letras no papel', () => {
    const e = adulto(5);
    chegar(e, 'filho');
    passar(e, 30);
    apresentarStorylet(e, c.porId.get('netos')!, 'filho', 'diretor', []);
    escolher(e, c, 1);
    passar(e, 8);
    const semCena = structuredClone(e);
    apresentarStorylet(e, c.porId.get('ate_dar_o_ponto')!, 'filho', 'diretor', []);
    escolher(e, c, 1);
    const eventos = (x: EstadoVida): string[] => herdar(x).agenda.map((a) => a.evento);
    expect(eventos(semCena)).toContain('ate_dar_o_ponto');
    const depois = eventos(e);
    expect(depois).toContain('o_papel_com_duas_letras');
    expect(depois).not.toContain('ate_dar_o_ponto');
  });
});

describe('a faculdade a distância', () => {
  it('promete quatro anos e leva quatro anos', () => {
    const e = adulto(6);
    passar(e, 8);
    apresentarStorylet(e, c.porId.get('voltar_estudar')!, undefined, 'diretor', []);
    escolher(e, c, 1);
    const eu = e.entidades['eu']!;
    expect(eu.q['formado']).toBeUndefined();
    expect(e.agenda.find((a) => a.evento === 'a_ultima_prova_da_noite')?.ano).toBe(e.ano + 4);
    passar(e, 4);
    apresentarStorylet(e, c.porId.get('a_ultima_prova_da_noite')!, undefined, 'diretor', []);
    escolher(e, c, 0);
    expect(eu.q['formado']).toBeDefined();
    expect(eu.t['curso']).toBe('negocios');
  });
});

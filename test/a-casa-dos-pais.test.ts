/** A oitava leitura (I-501): sair da casa dos pais, o reencontro depois da conversa que rendeu e a cidade com artigo. */
import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { acertarCidade } from '../src/motor/frase.ts';
import { regraDaCasa, regraDoAmor } from '../src/motor/familia.ts';
import { ganhar, lancar, novaEntrada, perder, somarQualidade } from '../src/motor/livro.ts';
import { convivem, moraComOsPais } from '../src/motor/relacoes.ts';
import { decidir } from '../src/motor/robos.ts';
import { criarRng } from '../src/motor/rng.ts';
import type { EstadoVida, Mudanca } from '../src/motor/tipos.ts';
import { avancarAno, escolher, nascer } from '../src/motor/vida.ts';
import { HONORARIO, honorarioDaDupla, QUALIDADE_DA_DUPLA } from '../src/motor/valor.ts';
import { passo } from './apoio.ts';

const c = carregarConteudo();
const comIdade = (semente: number, idade: number): EstadoVida => {
  const e = nascer(c, { semente, ano: 2026 });
  e.idade = idade;
  e.ano += idade;
  e.entidades['mae']!.vivo = true;
  return e;
};

describe('a casa dos pais', () => {
  it('quase toda vida ouve a conversa de sair de casa, e ninguém passa dos 31 sem endereço', () => {
    let ouviram = 0;
    let adultos = 0;
    for (let s = 1; s <= 40; s++) {
      const e = nascer(c, { semente: s * 101, ano: 2026 });
      const r = criarRng(s);
      while (e.vivo && e.idade < 32) {
        avancarAno(e, c);
        while (e.vivo && e.pendente) escolher(e, c, decidir('aleatoria', e, c, r));
      }
      if (!e.vivo) continue;
      adultos++;
      const eu = e.entidades['eu']!;
      expect(Boolean(eu.q['independente'] || eu.q['mora_com_pais'])).toBe(true);
      // A conversa é a de quem paga aluguel, a de quem é rico e dorme no quarto de criança, ou a da república da faculdade.
      if (['sair_de_casa', 'sair_de_casa_cedo', 'a_chave_no_criado_mudo', 'a_republica'].some((id) => e.vistos[id])) ouviram++;
    }
    expect(ouviram / adultos).toBeGreaterThan(0.7);
  });

  it('aos 25 a conversa vem; quem casa sai sem ela; quem mora com a mãe não fica anos sem falar com ela', () => {
    const e = comIdade(3, 25);
    for (const q of ['independente', 'mora_com_pais', 'casado', 'casa_propria']) perder(e, [], 'eu', q);
    e.agenda = [];
    delete e.entidades['mae']!.q['mora_longe'];
    expect(moraComOsPais(e)).toBe(true);
    expect(convivem(e, 'mae', e.entidades['mae']!)).toBe(true);
    regraDaCasa(e, c);
    expect(e.agenda.map((a) => a.evento)).toEqual(['sair_de_casa']);
    ganhar(e, [], 'eu', 'casado', null);
    regraDaCasa(e, c);
    expect(e.entidades['eu']!.q['independente']).toBeDefined();
    expect(moraComOsPais(e)).toBe(false);
  });
});

describe('a conversa que rendeu', () => {
  it('volta no ano seguinte em mais da metade das vezes, com a saída de causa', () => {
    let voltou = 0;
    for (let s = 1; s <= 200; s++) {
      const e = comIdade(s, 57);
      e.agenda = [];
      for (const q of ['namoro', 'casado']) perder(e, [], 'eu', q);
      const saida = novaEntrada(e, { tipo: 'acao', causa: 'acao', ref: 'paquerar', texto: 'x' });
      const reg: Mudanca[] = [];
      somarQualidade(e, reg, 'eu', 'paquera', 1, saida.id);
      lancar(e, saida, reg);
      e.idade++;
      e.ano++;
      regraDoAmor(e, c);
      const n = e.agenda.find((a) => a.evento === 'namoro');
      if (n) {
        voltou++;
        expect(n.origem).toBe(saida.id);
      }
    }
    expect(voltou).toBeGreaterThan(95);
  });
});

describe('a cidade com artigo', () => {
  it('contrai a preposição, e deixa quieto quem não pede artigo', () => {
    expect(acertarCidade('Apartamento novo em Rio de Janeiro, ninguém conhecido')).toBe('Apartamento novo no Rio de Janeiro, ninguém conhecido');
    expect(acertarCidade('mudou de Cidade do México para Porto')).toBe('mudou da Cidade do México para o Porto');
    expect(acertarCidade('mora em Porto Alegre, chegou de Porto-Novo e nasceu em Rio Branco')).toBe('mora em Porto Alegre, chegou de Porto-Novo e nasceu em Rio Branco');
    expect(acertarCidade('Voltou para Cairo')).toBe('Voltou para o Cairo');
  });
});

describe('o ofício tem vez (I-502)', () => {
  it('quem passa anos numa profissão vive histórias dela', () => {
    let comOficio = 0;
    let viveram = 0;
    for (let s = 1; s <= 60; s++) {
      const e = nascer(c, { semente: s * 77, ano: 2026 });
      const r = criarRng(s);
      let anos = 0;
      while (e.vivo && e.idade < 60) {
        passo(e, c, r, 'aleatoria');
        if (e.entidades['eu']!.t['carreira'] && !e.pendente) anos++;
      }
      if (anos < 15) continue;
      comOficio++;
      if (e.historico.some((h) => c.porId.get(h.ref ?? '')?.condicoes?.['carreira'] !== undefined)) viveram++;
    }
    expect(comOficio).toBeGreaterThan(8);
    expect(viveram / comOficio).toBeGreaterThan(0.6);
  });
});

describe('a conta da pesquisa e a da dupla (I-503)', () => {
  it('o honorário da dupla nunca passa de 5% do que o grupo lucra, e o mínimo continua', () => {
    const e = comIdade(11, 40);
    const base = { tipo: 'empresa', vivo: true, q: {}, t: { setor: 'industria' } };
    const h = { ...base, id: 'empresa2', nome: 'H', registro: 901, q: { holding: { v: 1 }, [QUALIDADE_DA_DUPLA]: { v: 1 } }, n: { participacao: 1, valor: 0, caixa: 0 }, t: { setor: 'financas' } };
    const x = { ...base, id: 'empresa3', nome: 'X', registro: 902, n: { participacao: 1, valor: 1e12, lucro: 2e9 }, t: { setor: 'industria', dona: '#901' } };
    Object.assign(e.entidades, { empresa2: h, empresa3: x });
    const taxa = honorarioDaDupla(e, e.entidades['empresa2']!);
    expect(taxa).toBeLessThanOrEqual(2e9 * HONORARIO.doLucro);
    expect(taxa).toBeGreaterThanOrEqual(HONORARIO.minimo);
  });
});

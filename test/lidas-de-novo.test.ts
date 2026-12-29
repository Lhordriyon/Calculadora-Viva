/** O que se leu errado em três vidas jogadas no navegador, e a causa de cada coisa (I-452 a I-456). */
import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { atende, atendeDireto } from '../src/motor/condicoes.ts';
import { anoDaFaculdade } from '../src/motor/faculdade.ts';
import { acontecer, personagensAgem } from '../src/motor/familia.ts';
import { MENSALIDADE } from '../src/motor/regras.ts';
import { criarRng } from '../src/motor/rng.ts';
import { decidir } from '../src/motor/robos.ts';
import { atoresPossiveis, elegivel } from '../src/motor/storylets.ts';
import type { EstadoVida, Mudanca } from '../src/motor/tipos.ts';
import { avancarAno, escolher, morrer, nascer } from '../src/motor/vida.ts';
import { continuarComoHerdeiro, herdeiroPossivel } from '../src/motor/herdeiro.ts';
import { frasesDe } from '../src/motor/inedito.ts';
import { jeitoDeMorrer } from '../src/motor/luto.ts';

const c = carregarConteudo();
const cena = (id: string) => c.porId.get(id)!;
const marca = (e: EstadoVida, v = 1) => ({ v, ano: e.ano, idade: e.idade, causa: null });

function ate(semente: number, idade: number): EstadoVida {
  const e = nascer(c, { semente, ano: 2026 });
  const r = criarRng(semente);
  while (e.vivo && e.idade < idade) {
    avancarAno(e, c);
    while (e.vivo && e.pendente) escolher(e, c, decidir('cautelosa', e, c, r));
  }
  e.pendente = null;
  return e;
}

/** Uma vida nesta idade com os papéis pedidos vivos, em casa e sem marca nenhuma de distância. */
function com(papeis: string[], idade: number): EstadoVida {
  for (let s = 1; s < 80; s++) {
    const e = ate(s, idade);
    if (!e.vivo || !papeis.every((p) => e.entidades[p] && e.entidades[p]!.vivo !== false)) continue;
    for (const p of papeis) for (const m of ['ausente', 'rompido', 'mora_longe', 'em_repouso']) delete e.entidades[p]!.q[m];
    return e;
  }
  throw new Error(`nenhuma vida com ${papeis.join(', ')}`);
}

describe('a empresa que fechou não tem propaganda zero: ela não existe', () => {
  it('nenhuma cena sobre a empresa cabe depois de ela fechar, e "não tem empresa" continua cabendo', () => {
    const e = ate(3, 40);
    e.entidades['empresa'] = { id: 'empresa', tipo: 'empresa', nome: 'Empório Teste', genero: 'm', nascimento: e.ano - 6, vivo: false, morte: e.ano - 2, n: { qualidade: 0 }, t: {}, q: {} } as never;
    for (const id of ['a_engenheira_saiu', 'ninguem_conhece', 'ano_no_prejuizo']) expect(elegivel(cena(id), e, undefined), id).toBe(false);
    for (const f of [atende, atendeDireto]) {
      expect(f({ 'empresa.marketing': { max: 1 } } as never, e)).toBe(false);
      expect(f({ 'empresa.valor': false } as never, e)).toBe(true);
    }
  });
});

describe('quem foi embora, quem mora longe e quem rompeu', () => {
  it('a iniciativa de uma pessoa passa pelo mesmo crivo que o diretor usa', () => {
    // O pai que sumiu não briga pelo controle remoto, e a irmã de outro país não pede ajuda na mudança de sábado.
    const e = com(['pai'], 15);
    const pai = e.entidades['pai']!;
    pai.t['traco'] = 'brigao';
    const vistas = (): Set<string> => {
      const s = new Set<string>();
      for (let i = 0; i < 150; i++) {
        const copia = structuredClone(e);
        copia.rng = criarRng(i);
        for (const x of personagensAgem(copia, c, undefined)) if (x.ator === 'pai') s.add(x.s.id);
      }
      return s;
    };
    expect(vistas().size).toBeGreaterThan(0);
    pai.q['ausente'] = marca(e);
    for (const id of vistas()) expect(atoresPossiveis(cena(id), e), id).toContain('pai');
    expect(vistas().has('briga_em_casa')).toBe(false);
  });

  it('o amigo que rompeu não manda pirâmide no grupo, e a tentativa de voltar a se falar continua valendo', () => {
    const e = com(['amigo'], 40);
    for (const id of ['piramide_no_grupo', 'piada_no_grupo', 'saudade_de_voce']) expect(atoresPossiveis(cena(id), e), id).toContain('amigo');
    e.entidades['amigo']!.q['rompido'] = marca(e);
    for (const id of ['piramide_no_grupo', 'piada_no_grupo', 'carona_de_madrugada']) expect(atoresPossiveis(cena(id), e), id).not.toContain('amigo');
    for (const id of ['saudade_de_voce', 'a_conversa_que_faltava']) expect(atoresPossiveis(cena(id), e), id).toContain('amigo');
  });
});

describe('a faculdade paga pela família', () => {
  function estudando(): EstadoVida {
    const e = com(['mae', 'pai'], 19);
    const eu = e.entidades['eu']!;
    for (const m of ['particular', 'bolsa_integral', 'formado']) delete eu.q[m];
    eu.t['curso'] = 'saude';
    eu.q['cursando'] = marca(e);
    eu.q['faculdade_da_familia'] = marca(e);
    return e;
  }

  it('sai do bolso dos pais, e não do de quem joga', () => {
    const e = estudando();
    e.entidades['mae']!.n['dinheiro'] = 90000;
    e.entidades['pai']!.n['dinheiro'] = 10000;
    const meu = e.entidades['eu']!.n['dinheiro'];
    const reg: Mudanca[] = [];
    anoDaFaculdade(e, c, reg);
    expect(e.entidades['mae']!.n['dinheiro']).toBe(90000 - MENSALIDADE);
    expect(e.entidades['eu']!.n['dinheiro']).toBe(meu);
    expect(reg.some((m) => m.c === 'mae.dinheiro' && m.p === 'mercado')).toBe(true);
  });

  it('quando o dinheiro deles acaba, o boleto passa para quem estuda; com bolsa integral, ninguém paga', () => {
    const e = estudando();
    for (const p of ['mae', 'pai']) e.entidades[p]!.n['dinheiro'] = 100;
    anoDaFaculdade(e, c, []);
    const eu = e.entidades['eu']!;
    expect(eu.q['particular']?.v).toBe(1);
    expect(eu.q['faculdade_da_familia']).toBeUndefined();
    eu.n['dinheiro'] = 50000;
    anoDaFaculdade(e, c, []);
    expect(eu.n['dinheiro']).toBe(50000 - MENSALIDADE);
    eu.q['bolsa_integral'] = marca(e);
    anoDaFaculdade(e, c, []);
    expect(eu.n['dinheiro']).toBe(50000 - MENSALIDADE);
  });

  it('a greve da federal não para a faculdade particular', () => {
    const e = estudando();
    e.entidades['pais']!.n['pol_pesquisa'] = -1;
    delete e.vistos['greve_da_federal'];
    expect(elegivel(cena('greve_da_federal'), e, undefined)).toBe(false);
    delete e.entidades['eu']!.q['faculdade_da_familia'];
    expect(elegivel(cena('greve_da_federal'), e, undefined)).toBe(true);
  });
});

describe('o trabalho de quem é dono, e o sofá de quem é rico', () => {
  it('quem é dono do próprio negócio não perde o emprego de dono', () => {
    const e = com(['mae'], 30);
    for (const ocupacao of ['dona de uma loja de material de construção', 'dona de mercadinho']) {
      e.entidades['mae']!.t['ocupacao'] = ocupacao;
      const h = acontecer(e, c, 'mae', 'demitido', () => {}, { como_perdeu: `perdeu o emprego de ${ocupacao}` });
      expect(h.texto).not.toMatch(/emprego|chefe|crachá/);
    }
  });

  it('só pede o sofá quem perdeu dinheiro num plano grande e não tem para onde ir', () => {
    const e = com(['mae'], 30);
    const mae = e.entidades['mae']!;
    delete e.vistos['a_volta_de_quem_tentou#mae'];
    mae.n['dinheiro'] = 2000;
    mae.t['ft_feito'] = 'oficina';
    expect(elegivel(cena('a_volta_de_quem_tentou'), e, 'mae')).toBe(true);
    mae.n['dinheiro'] = 14e6;
    expect(elegivel(cena('a_volta_de_quem_tentou'), e, 'mae')).toBe(false);
    mae.n['dinheiro'] = 2000;
    mae.t['ft_feito'] = 'bairro';
    expect(elegivel(cena('a_volta_de_quem_tentou'), e, 'mae')).toBe(false);
  });
});

describe('o que se leu em mais duas famílias (I-457 a I-462)', () => {
  const planoQuer = (id: string) => c.frentes.planos.find((p) => p.id === id)!;

  it('quem herda não faz o país esquecer há quanto tempo o bloco governa', () => {
    const e = ate(5, 60);
    const governo = e.entidades['pais']!.t['governo']!;
    for (const h of e.historico) if (h.ref?.startsWith('governo:')) h.ref = `governo:${governo}`;
    const vistas = e.historico.filter((h) => h.ref === `governo:${governo}`).length;
    expect(vistas).toBeGreaterThan(1);
    e.entidades['amor'] = { ...structuredClone(com(['mae'], 30).entidades['mae']!), id: 'amor', nome: 'Par', nascimento: e.ano - 50 };
    e.entidades['eu']!.q['casado'] = marca(e);
    morrer(e, c);
    const h = herdeiroPossivel(e, c)!;
    expect(h).toBeTruthy();
    const nova = continuarComoHerdeiro(e, c);
    expect(nova.posses).toEqual({ governo, seguidas: vistas });
  });

  it('receber a última parcela é conversa: a distância volta a zero', () => {
    const e = com(['mae'], 30);
    const mae = e.entidades['mae']!;
    mae.n['sem_contato'] = 6;
    acontecer(e, c, 'mae', 'divida_quitada', () => {});
    expect(mae.n['sem_contato'] ?? 0).toBe(0);
    mae.n['sem_contato'] = 6;
    acontecer(e, c, 'mae', 'adoeceu', () => {});
    expect(mae.n['sem_contato']).toBe(6);
  });

  it('o ex-jogador e a investidora não se aposentam nem perdem renda com isso', () => {
    const e = com(['mae'], 40);
    const mae = e.entidades['mae']!;
    mae.t['ocupacao'] = 'investidora';
    mae.nascimento = e.ano - 70;
    delete mae.q['aposentado'];
    mae.n['renda'] = 900000;
    mae.n['saude'] = 100;
    avancarAno(e, c);
    if (mae.vivo !== false) expect(mae.n['renda']!).toBeGreaterThan(800000);
    expect(e.historico.some((x) => x.ref === 'regra:aposentou' && x.ator === 'mae' && x.ano === e.ano)).toBe(false);
  });

  it('a mesma piada com outro nome é a mesma piada, com um nome ou com parentesco e nome', () => {
    expect(frasesDe('Sua irmã Joana passou mal na rua e saiu de ambulância.')).toEqual(frasesDe('André passou mal na rua e saiu de ambulância.'));
    expect(frasesDe('Sua mãe fez um exame de rotina, e não foi rotina.')).toEqual(frasesDe('Seu amigo Gustavo fez um exame de rotina, e não foi rotina.'));
  });

  it('quem tem dinheiro de sobra não vende a passagem para pagar o conserto', () => {
    const p = planoQuer('trilha');
    const aperto = p.nao.filter((f) => typeof f !== 'string');
    expect(aperto.length).toBeGreaterThan(1);
    expect(p.nao.length - aperto.length).toBeGreaterThan(1);
  });

  it('quem está internado não morre cochilando na varanda', () => {
    const e = com(['mae'], 50);
    const mae = e.entidades['mae']!;
    mae.nascimento = e.ano - 80;
    mae.q['doente'] = marca(e);
    for (let i = 0; i < 120; i++) {
      e.rng = criarRng(i);
      expect(jeitoDeMorrer(e, c, 'mae', 80)).not.toMatch(/dormindo, sem|novela|deitar um pouco|cochilando/);
    }
  });

  it('o sonho de governar não vence com quem o sonhou no gabinete', () => {
    const sonho = c.mundo.projetos.find((p) => p.id === 'presidencia')!;
    const e = ate(3, 40);
    expect(atende(sonho.aCaminho!, e)).toBe(false);
    e.entidades['eu']!.t['cargo'] = 'prefeito';
    expect(atende(sonho.aCaminho!, e)).toBe(true);
  });
});

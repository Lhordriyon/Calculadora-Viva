/** Quem mora longe, quem mora em outra casa, a casa de repouso, os pedidos com resposta e as notícias que não se repetem (I-337 a I-350). */
import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { mesaDePlanos } from '../src/motor/ambicoes.ts';
import { escolherDoAno } from '../src/motor/diretor.ts';
import { continuarComoHerdeiro, herdeiroPossivel } from '../src/motor/herdeiro.ts';
import { acontecer } from '../src/motor/familia.ts';
import { frasesDe } from '../src/motor/inedito.ts';
import { decidir } from '../src/motor/robos.ts';
import { criarRng } from '../src/motor/rng.ts';
import { apresentarStorylet, atoresPossiveis, elegivel, opcoesDe } from '../src/motor/storylets.ts';
import type { EstadoVida } from '../src/motor/tipos.ts';
import { avancarAno, escolher, nascer } from '../src/motor/vida.ts';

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

/** Uma vida em que a mãe e o pai estão de pé e em casa. */
function comOsPais(idade: number): EstadoVida {
  for (let s = 1; s < 60; s++) {
    const e = ate(s, idade);
    if (e.vivo && ['mae', 'pai'].every((p) => e.entidades[p]?.vivo && !e.entidades[p]!.q['ausente'])) return e;
  }
  throw new Error('nenhuma vida com os dois pais');
}

describe('quem mora longe e quem mora em outra casa', () => {
  it('a cena da cozinha não traz quem mora em outra cidade', () => {
    const e = comOsPais(30);
    const s = c.storylets.find((x) => x.perto && !x.apenasAgendado && x.ator?.includes('mae'))!;
    delete e.entidades['mae']!.q['mora_longe'];
    expect(atoresPossiveis(s, e)).toContain('mae');
    e.entidades['mae']!.q['mora_longe'] = marca(e);
    expect(atoresPossiveis(s, e)).not.toContain('mae');
  });

  it('depois da separação, quem ficou com o pai não acha a mãe na pia de casa', () => {
    const e = comOsPais(10);
    const eu = e.entidades['eu']!;
    const s = c.storylets.find((x) => x.perto && !x.apenasAgendado && x.ator?.includes('mae'))!;
    for (const p of ['mae', 'pai']) delete e.entidades[p]!.q['mora_longe'];
    eu.q['pais_separados'] = marca(e);
    expect(atoresPossiveis(s, e)).toContain('mae');
    eu.q['guarda_do_pai'] = marca(e);
    expect(atoresPossiveis(s, e)).not.toContain('mae');
  });

  it('a cena de casa não chega a quem mora na casa de repouso', () => {
    const e = ate(5, 72);
    const s = cena('mesa_cheia');
    expect(s.emCasa).toBe(true);
    e.entidades['eu']!.q['casa_de_idosos'] = marca(e);
    expect(elegivel(s, e, undefined)).toBe(false);
  });
});

describe('os pedidos têm resposta', () => {
  const pedidos = ['vontade_ver_o_mar', 'vontade_voltar_a_terra', 'vontade_ver_o_neto', 'vontade_de_um_bicho', 'vontade_casa_propria', 'vontade_viagem_com_amigo', 'vontade_festa_de_80'];
  it.each(pedidos)('%s: dá para atender, dizer não ou prometer, e só a promessa pode magoar depois', (id) => {
    const s = cena(id);
    expect(s.efeitos?.marcas ?? []).toEqual([]);
    const promete = (s.escolhas ?? []).filter((x) => (x.resultado?.efeitos?.marcas ?? []).some((m) => m.startsWith('ator.quer_')));
    expect(promete).toHaveLength(1);
    expect(promete[0]!.resumo).toMatch(/promet|ficou de pensar|saía este ano/);
    expect((s.escolhas ?? []).length).toBeGreaterThanOrEqual(3);
  });
});

describe('o que o botão diz', () => {
  it('a conta da criança é da família, e a do adulto vira dívida', () => {
    const e = ate(7, 9);
    const s = { ...cena('seca_no_sertao'), idade: undefined } as never;
    e.entidades['eu']!.n['dinheiro'] = 0;
    const rotulo = () => {
      apresentarStorylet(e, s, undefined, 'diretor', [], undefined, c);
      const t = e.pendente!.opcoes[0]!.texto;
      e.pendente = null;
      return t;
    };
    expect(rotulo()).toMatch(/que a família paga/);
    expect(rotulo()).not.toMatch(/dívida/);
  });

  it('o servidor não lê o INSS, e quem é do INSS não lê o serviço público', () => {
    const e = ate(3, 66);
    const eu = e.entidades['eu']!;
    delete eu.q['aposentado'];
    eu.q['servidor'] = marca(e);
    eu.q['clt'] = marca(e);
    const visiveis = () => opcoesDe(e, cena('aposentadoria'), undefined).filter((o) => !o.fora).map((o) => o.texto);
    expect(visiveis().some((t) => t.includes('INSS'))).toBe(false);
    expect(visiveis().some((t) => t.includes('servidor'))).toBe(true);
    delete eu.q['servidor'];
    expect(visiveis().some((t) => t.includes('INSS'))).toBe(true);
    expect(visiveis().some((t) => t.includes('servidor'))).toBe(false);
  });
});

describe('a formatura e as notícias', () => {
  it('quem cumpriu os anos do curso se forma no ano, mesmo com histórias marcadas na frente', () => {
    const e = ate(3, 24);
    const eu = e.entidades['eu']!;
    delete eu.q['formado'];
    eu.q['cursando'] = { v: 1, ano: e.ano - 5, idade: e.idade - 5, causa: null };
    eu.t['curso'] = 'negocios';
    eu.n['notas'] = 60;
    delete e.vistos['formatura'];
    e.agenda = [{ evento: 'o_dono_da_venda', ano: e.ano, origem: null }, { evento: 'a_vela_de_proposito', ano: e.ano, origem: null }] as EstadoVida['agenda'];
    expect(escolherDoAno(e, c, undefined, [])?.s.id).toBe('formatura');
  });

  it('a mesma piada com outro nome é a mesma frase', () => {
    expect(frasesDe('Eduardo pechinchou até o pastel da feira.')).toEqual(frasesDe('Renan pechinchou até o pastel da feira.'));
  });

  it('a doença da mesma pessoa não é notícia de novo no ano seguinte, a não ser que seja grave', () => {
    const e = comOsPais(35);
    const mae = e.entidades['mae']!;
    Object.assign(mae.n, { vinculo: 70, saude: 80 });
    e.historico = e.historico.filter((h) => h.ref !== 'regra:adoeceu');
    const adoece = () => {
      acontecer(e, c, 'mae', 'adoeceu', () => {});
      return e.historico.at(-1)!;
    };
    expect(adoece().calada).toBeFalsy();
    e.ano += 1;
    expect(adoece().calada).toBe(true);
    mae.n['saude'] = 20;
    expect(adoece().calada).toBeFalsy();
  });
});

describe('quem herda', () => {
  it('tem o diploma de quando era jovem, e nenhum amigo com o nome do irmão', () => {
    let vistos = 0;
    for (let s = 1; s < 140 && vistos < 12; s++) {
      const e = nascer(c, { semente: s, ano: 2026 });
      const r = criarRng(s);
      while (e.vivo) {
        avancarAno(e, c);
        while (e.vivo && e.pendente) escolher(e, c, decidir('cautelosa', e, c, r));
      }
      if (!herdeiroPossivel(e, c)) continue;
      const h = continuarComoHerdeiro(e, c);
      const nomes = Object.values(h.entidades).filter((x) => x.tipo === 'pessoa' && x.vivo !== false).map((x) => x.nome);
      expect(new Set(nomes).size, `semente ${s}: ${nomes.join(', ')}`).toBe(nomes.length);
      const diploma = h.entidades['eu']!.q['formado'];
      if (!diploma) continue;
      vistos++;
      expect(diploma.idade).toBeLessThanOrEqual(26);
      expect(diploma.ano - h.anoNascimento).toBe(diploma.idade);
    }
    expect(vistos).toBeGreaterThan(3);
  }, 120_000);

  it('o plano de estudar não é de quem já se formou', () => {
    const e = ate(4, 60);
    const filho = { ...comOsPais(30).entidades['mae']!, id: 'filho', nome: 'Davi', genero: 'm' as const, nascimento: e.ano - 30, q: {}, t: { traco: 'estudioso', ocupacao: 'balconista' } };
    e.entidades['filho'] = filho as never;
    delete e.vistos['filho_formatura#filho'];
    e.agenda = [];
    expect(mesaDePlanos(e, c, filho as never).map((p) => p.id)).toContain('faculdade');
    e.vistos['filho_formatura#filho'] = [50];
    expect(mesaDePlanos(e, c, filho as never).map((p) => p.id)).not.toContain('faculdade');
  });
});

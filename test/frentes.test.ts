/** As frentes (I-214 a I-224): o mundo, a pesquisa, o espaço, os feitos, o Estado, o salário, os negócios e os planos das pessoas. */
import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { FEITOS, marteEspera, nivelNoEspaco, rendaDoEspaco } from '../src/motor/alem.ts';
import { chanceDoPlano, faltaNoPlano, planoDe } from '../src/motor/ambicoes.ts';
import { regraDosBens } from '../src/motor/bens.ts';
import { empresasDe } from '../src/motor/campos.ts';
import { motivoParaNaoOperar, operar } from '../src/motor/carteira.ts';
import { linhasProntas, passosDados, passosDa } from '../src/motor/ciencia.ts';
import { AREAS_DA_CIENCIA, SETORES } from '../src/motor/constantes.ts';
import { conferirContas } from '../src/motor/contas.ts';
import { editaisDoAno, emContrato, MINISTERIOS } from '../src/motor/estado.ts';
import type { EscolhaDeFrente } from '../src/motor/frente-operar.ts';
import { anoDasFrentes } from '../src/motor/frente-operar.ts';
import { anoDaGeracao, anosPagos, OBRAS_DE_GERACAO, obraDePe, obraPronta } from '../src/motor/geracao.ts';
import { impostoDoParado, livreDe, num, operadora, orgao } from '../src/motor/frentes.ts';
import { conferirEstado } from '../src/motor/invariantes.ts';
import { dinheiroDoMundo } from '../src/motor/moeda.ts';
import { daNacao, passoEm, pessoas, retratoDoMundo } from '../src/motor/nacoes.ts';
import { negociosDo, quantosNegocios } from '../src/motor/negocios.ts';
import { proximosPassos } from '../src/motor/proximos.ts';
import { bonusNaMesa } from '../src/motor/salario.ts';
import type { EstadoVida } from '../src/motor/tipos.ts';
import { nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();
/** Alguém de 40 anos, com uma empresa e o caixa que o teste pedir (tirado do mercado: o mundo continua somando zero). */
function dono(caixa = 1e12, setor = 'saude', semente = 7): EstadoVida {
  const e = nascer(c, { semente, ano: 2026 });
  e.ano += 40;
  e.idade = 40;
  e.entidades['eu']!.n['dinheiro'] = 50e6;
  operar(e, c, { tipo: 'abrir', setor, valor: 5e6 } as never);
  const x = empresasDe(e)[0]!;
  x.n['caixa'] = caixa;
  x.n['capacidade'] ??= 1e7;
  x.n['demanda'] ??= 8e6;
  e.entidades['mercado']!.n['dinheiro']! -= dinheiroDoMundo(e);
  return e;
}
const pode = (e: EstadoVida, op: EscolhaDeFrente): string | null => motivoParaNaoOperar(e, c, { tipo: 'frente', ...op });
const faz = (e: EstadoVida, op: EscolhaDeFrente) => operar(e, c, { tipo: 'frente', ...op });
function umAno(e: EstadoVida): void {
  e.ano++;
  e.idade++;
  const antes = e.historico.length;
  anoDasFrentes(e, c);
  for (const h of e.historico.slice(antes)) expect(conferirContas(e, h), h.ref).toEqual([]);
}
const inteiro = (e: EstadoVida): void => {
  expect(Math.abs(dinheiroDoMundo(e))).toBeLessThan(1);
  expect(conferirEstado(e, c)).toEqual([]);
};

describe('o conteúdo das frentes', () => {
  it('194 países de verdade além do Brasil, 300 pesquisas e negócios para todo setor privado, sem nada repetido', () => {
    const f = c.frentes;
    expect(f.nacoes.length + 1).toBe(195);
    expect(f.areas.map((a) => a.id)).toEqual([...AREAS_DA_CIENCIA]);
    const linhas = f.areas.flatMap((a) => a.linhas);
    expect(linhas.length).toBe(300);
    for (const lista of [f.nacoes.map((x) => x.nome), linhas.map((x) => x.nome), linhas.map((x) => x.pergunta), f.negocios.map((x) => x.nome), f.negocios.map((x) => x.frase)]) expect(new Set(lista).size).toBe(lista.length);
    for (const s of SETORES) if (s !== 'publico') expect(negociosDo(c, s).length, s).toBeGreaterThanOrEqual(8);
  });
  it('os 194 são os da ONU e os dois observadores, com gente e renda de verdade', () => {
    const f = c.frentes.nacoes;
    const de = (iso: string) => f.find((x) => x.iso === iso)!;
    expect(new Set(f.map((x) => x.iso)).size).toBe(194);
    // Os territórios e o Brasil ficam fora; os dois observadores entram.
    for (const iso of ['BRA', 'HKG', 'MAC', 'TWN', 'GRL', 'PRI']) expect(de(iso), iso).toBeUndefined();
    for (const iso of ['VAT', 'PSE']) expect(de(iso), iso).toBeDefined();
    const gente = f.reduce((s, x) => s + x.populacao, 0);
    expect(gente).toBeGreaterThan(7800);
    expect(gente).toBeLessThan(8200);
    expect(de('USA').nome).toBe('Estados Unidos');
    expect(de('IND').populacao).toBeGreaterThan(de('CHN').populacao);
    expect(de('CHE').renda).toBeGreaterThan(de('PRT').renda);
    expect(de('PRT').renda).toBeGreaterThan(de('MOZ').renda * 10);
    // As regiões continuam todas com país.
    for (const r of c.frentes.regioes) expect(f.some((x) => x.regiao === r.id), r.id).toBe(true);
  });
  it('o artigo do país segue o nome dele', () => {
    const diz = (iso: string, forma: 'a' | 'da' | 'na' | 'pela') => daNacao(c.frentes.nacoes.find((x) => x.iso === iso)!, forma);
    expect([diz('PRT', 'na'), diz('USA', 'da'), diz('JPN', 'pela'), diz('PHL', 'na'), diz('ITA', 'a'), diz('CUB', 'pela')]).toEqual(['em Portugal', 'dos Estados Unidos', 'pelo Japão', 'nas Filipinas', 'a Itália', 'por Cuba']);
  });
  it('a gente de cada país sai por extenso, do Vaticano à Índia', () => {
    expect([0.000882, 0.34, 1.4, 12.3, 1460, 8000].map(pessoas)).toEqual(['882 pessoas', '340 mil pessoas', '1,4 milhão de pessoas', '12 milhões de pessoas', '1,5 bilhão de pessoas', '8 bilhões de pessoas']);
  });
});

describe('o mundo e quem decide sozinho', () => {
  it('chegar a um país paga do caixa livre, e sem dinheiro o motivo diz quanto falta', () => {
    const e = dono();
    const id = c.frentes.nacoes[0]!.id;
    const antes = operadora(e)!.n['caixa']!;
    faz(e, { acao: 'nacao', id });
    expect(passoEm(e, id)).toBe(1);
    expect(operadora(e)!.n['caixa']!).toBeLessThan(antes);
    inteiro(e);
    expect(pode(dono(0), { acao: 'nacao', id })).toContain('faltam');
  });
  it('com alçada, cada nível faz o que é dele, dentro do limite e com a sua autorização de causa', () => {
    const e = dono(5e12);
    faz(e, { acao: 'nacao', id: c.frentes.nacoes[0]!.id });
    faz(e, { acao: 'teto', teto: 0.3 });
    faz(e, { acao: 'alcada', nivel: 'regional', sim: true });
    const h = faz(e, { acao: 'alcada', nivel: 'local', sim: true });
    const livre = livreDe(e, operadora(e)!);
    umAno(e);
    const m = retratoDoMundo(e, c);
    expect(m.paises).toBeGreaterThan(1);
    expect(m.netas).toBeGreaterThan(0);
    expect(m.regioes.filter((r) => r.paises > 0).length).toBe(1);
    const decidiu = e.historico.findLast((x) => x.ref === 'frente:conselhos')!;
    expect(decidiu.causas).toEqual([h.id]);
    const gasto = (decidiu.mudancas ?? []).reduce((s, x) => s - (x.c.endsWith('.caixa') ? (x.d ?? 0) : 0), 0);
    expect(gasto).toBeLessThanOrEqual(livre * 0.31);
    faz(e, { acao: 'alcada', nivel: 'global', sim: true });
    umAno(e);
    expect(retratoDoMundo(e, c).regioes.filter((r) => r.paises > 0).length).toBeGreaterThan(1);
    inteiro(e);
  });
  it('sem alçada nenhuma, ninguém abre nada', () => {
    const e = dono();
    for (let i = 0; i < 5; i++) umAno(e);
    expect(retratoDoMundo(e, c).paises).toBe(0);
  });
});

describe('a pesquisa que não acaba', () => {
  it('anda, falha às vezes, chega à rua e muda o país; depois da décima etapa vem outra geração', () => {
    const e = dono(1e15);
    faz(e, { acao: 'ciencia', verba: 0.3, area: 'energia', linha: 'energia-3' });
    for (let i = 0; i < 25; i++) umAno(e);
    expect(passosDa(e, 'energia', 3)).toBeGreaterThan(10);
    expect(linhasProntas(e, 'energia')).toBeGreaterThan(5);
    expect(num(e, 'cie_energia')).toBeGreaterThan(20);
    expect(passosDados(e)).toBe(passosDados(e, 'energia'));
    expect(e.historico.some((h) => h.ref === 'frente:descoberta' && (h.causas ?? []).length > 0)).toBe(true);
    inteiro(e);
  });
  it('sem verba, nada anda', () => {
    const e = dono();
    umAno(e);
    expect(passosDados(e)).toBe(0);
  });
});

describe('além', () => {
  it('o espaço pede ciência antes; Marte cresce, pede autonomia e recebe resposta', () => {
    const e = dono(5e15);
    expect(pode(e, { acao: 'espaco', id: 'marte' })).toContain('pesquisa do espaço');
    for (let i = 0; i < 25; i++) e.entidades['pais']!.n[`fr_pq_espaco_${i}`] = 10;
    // Uma ampliação por ano: o país só constrói até certo ponto.
    for (let i = 0; i < 4; i++) {
      faz(e, { acao: 'espaco', id: 'marte' });
      if (i < 3) umAno(e);
    }
    expect(nivelNoEspaco(e, 'marte')).toBe(4);
    expect(marteEspera(e)).toBe(true);
    umAno(e);
    expect(e.historico.some((h) => h.ref === 'frente:marte')).toBe(true);
    faz(e, { acao: 'marte', livre: true });
    expect(marteEspera(e)).toBe(false);
    inteiro(e);
  });
  it('a obra de geração é paga ano a ano, para sem dinheiro, volta sozinha e termina com o país mudado', () => {
    const e = dono(5e15);
    const o = OBRAS_DE_GERACAO[0]!;
    faz(e, { acao: 'geracao', id: o.id, sim: true });
    expect(pode(e, { acao: 'geracao', id: o.id, sim: true })).toMatch(/andamento/);
    umAno(e);
    expect(anosPagos(e, o.id)).toBe(1);
    const x = operadora(e)!;
    const caixa = x.n['caixa']!;
    x.n['caixa'] = 0;
    e.entidades['mercado']!.n['dinheiro']! += caixa;
    anoDaGeracao(e);
    expect(obraDePe(e, o.id)).toBe('parada');
    expect(anosPagos(e, o.id)).toBe(1);
    x.n['caixa'] = caixa;
    e.entidades['mercado']!.n['dinheiro']! -= caixa;
    for (let i = 0; i < 20 && !obraPronta(e, o); i++) {
      e.ano++;
      e.idade++;
      anoDaGeracao(e);
    }
    expect(obraPronta(e, o)).toBe(true);
    expect(num(e, 'obra_saude')).toBeGreaterThanOrEqual(13);
    const fim = e.historico.findLast((h) => h.ref === 'frente:geracao_ano')!;
    expect(fim.texto).toBe(o.fim);
    expect(e.historico.find((h) => h.id === fim.causas![0])!.ref).toBe('frente:geracao');
    expect(pode(e, { acao: 'geracao', id: o.id, sim: true })).toMatch(/pronta/);
    inteiro(e);
  });
  it('todo grande feito muda alguma coisa e fica mais caro na segunda vez', () => {
    const e = dono(5e15);
    for (const f of FEITOS) {
      const um = faz(e, { acao: 'feito', id: f.id });
      const dois = faz(e, { acao: 'feito', id: f.id });
      const custo = (h: typeof um) => -(h.mudancas ?? []).find((m) => m.c.endsWith('.caixa'))!.d!;
      expect(custo(dois), f.id).toBeGreaterThan(custo(um) * 1.5);
      expect((um.mudancas ?? []).some((m) => /fr_obra|fr_cie|relacao|fama|influencia/.test(m.c)), f.id).toBe(true);
    }
    inteiro(e);
  });
});

describe('a economia aguenta as frentes', () => {
  it('o espaço nunca rende mais de 4% do PIB, a obra do ano tem limite e o dinheiro parado paga imposto', () => {
    const e = dono(9e12);
    const p = e.entidades['pais']!;
    for (const d of c.frentes.espaco) p.n[`fr_esp_${d.id}`] = 40;
    expect(c.frentes.espaco.reduce((s, d) => s + rendaDoEspaco(e, c, d), 0)).toBeLessThanOrEqual(p.n['pib']! * 0.0401);
    for (const d of c.frentes.espaco) p.n[`fr_esp_${d.id}`] = 0;
    let motivo: string | null = null;
    for (const f of FEITOS) for (let i = 0; i < 6 && !(motivo = pode(e, { acao: 'feito', id: f.id })); i++) faz(e, { acao: 'feito', id: f.id });
    expect(motivo).toContain('o país só dá conta');
    const antes = operadora(e)!.n['caixa']!;
    impostoDoParado(e);
    expect(operadora(e)!.n['caixa']!).toBeLessThan(antes);
    inteiro(e);
  });
});

describe('o Estado por dentro', () => {
  it('a licitação ganha paga todo ano, protege da concorrência, melhora o país e acaba', () => {
    let e = dono();
    let id = '';
    for (let s = 1; s < 40 && !id; s++) {
      e = dono(1e10, 'saude', s);
      const ed = editaisDoAno(e, c).find((x) => x.empresa);
      if (!ed) continue;
      faz(e, { acao: 'lance', id: ed.obra.id, preco: 'baixo' });
      if (emContrato(e, ed.obra.id)) id = ed.obra.id;
    }
    expect(id).not.toBe('');
    expect(pode(e, { acao: 'lance', id, preco: 'justo' })).not.toBeNull();
    const area = c.frentes.obras.find((o) => o.id === id)!.area;
    umAno(e);
    expect(num(e, `obra_${area}`)).toBeGreaterThan(0);
    for (let i = 0; i < 9; i++) umAno(e);
    expect(emContrato(e, id)).toBe(false);
    inteiro(e);
  });
  it('só quem governa nomeia; a autarquia autônoma guarda o que conquistou, a outra volta ao de sempre', () => {
    const e = dono();
    expect(pode(e, { acao: 'ministro', orgao: MINISTERIOS[0]!.id, perfil: 'tecnico' })).toContain('governa');
    const p = e.entidades['pais']!;
    p.n['fr_org_saude'] = 0.8;
    p.n['fr_aut_saude'] = 1;
    p.n['fr_org_educacao'] = 0.8;
    for (let i = 0; i < 12; i++) umAno(e);
    expect(orgao(e, 'saude')).toBeCloseTo(0.8);
    expect(orgao(e, 'educacao')).toBeLessThan(0.1);
  });
});

describe('quem é dono, os negócios e as pessoas', () => {
  it('cada resposta ao bônus muda uma coisa diferente, e só vale no ano da oferta', () => {
    for (const resposta of ['aceitar', 'equipe', 'empresa', 'ciencia'] as const) {
      const e = dono(1e9);
      empresasDe(e)[0]!.n['lucro'] = 5e7;
      umAno(e);
      expect(bonusNaMesa(e)).not.toBeNull();
      const h = faz(e, { acao: 'bonus', resposta });
      expect(conferirContas(e, h)).toEqual([]);
      expect(bonusNaMesa(e)).toBeNull();
      expect((h.mudancas ?? []).some((m) => m.c === 'eu.dinheiro')).toBe(resposta === 'aceitar');
    }
  });
  it('a empresa abre um negócio novo do setor dela, uma vez cada', () => {
    const e = dono(1e9);
    const x = empresasDe(e)[0]!;
    const d = negociosDo(c, 'saude')[0]!;
    const antes = x.n['capacidade']!;
    faz(e, { acao: 'negocio', empresa: x.id, id: d.id });
    expect(quantosNegocios(x)).toBe(1);
    expect(x.n['capacidade']!).toBeGreaterThan(antes);
    expect(pode(e, { acao: 'negocio', empresa: x.id, id: d.id })).toBe('já está aberto');
    inteiro(e);
  });
  it('a ajuda ao plano de alguém aumenta a chance, e o desfecho aponta para ela', () => {
    const e = dono();
    const x = Object.values(e.entidades).find((y) => y.tipo === 'pessoa' && /^(mae|pai|irmao|amigo)/.test(y.id) && y.vivo !== false && !y.q['ausente'])!;
    x.t['ft_plano'] = 'musica';
    x.n['fr_plano_ano'] = e.ano;
    x.n['magoa'] = 0;
    const p = planoDe(c, x)!;
    const antes = chanceDoPlano(e, p, x);
    expect(faltaNoPlano(e, c, x)).toBeGreaterThan(0);
    const h = faz(e, { acao: 'apoiar', quem: x.id });
    expect(chanceDoPlano(e, p, x)).toBeGreaterThan(antes);
    for (let i = 0; i <= p.anos; i++) umAno(e);
    const fim = e.historico.find((y) => y.ator === x.id && (y.ref === 'regra:plano_deu' || y.ref === 'regra:plano_nao'))!;
    expect(fim.causas).toEqual([h.id]);
    inteiro(e);
  });
});

describe('os bens com o tempo', () => {
  it('o cavalo velho morre em vez de valer dezoito reais, e o imóvel não cai abaixo do terreno', () => {
    const e = dono();
    e.entidades['eu']!.n['dinheiro'] = 1e8;
    operar(e, c, { tipo: 'comprar', item: 'cavalo' } as never);
    operar(e, c, { tipo: 'comprar', item: 'sala_comercial' } as never);
    const bens = Object.values(e.entidades).filter((x) => x.tipo === 'bem');
    expect(bens.length).toBe(2);
    bens[1]!.n['valor'] = 3700;
    for (let i = 0; i < 80; i++) {
      e.ano++;
      regraDosBens(e, c, []);
    }
    expect(e.entidades[bens[0]!.id]).toBeUndefined();
    expect(e.historico.some((h) => h.ref === 'bem:fim' && h.texto.includes('cavalo'))).toBe(true);
    expect(bens[1]!.n['valor']!).toBeGreaterThan(50_000);
  });
});

describe('o próximo passo', () => {
  it('só sugere o que dá para fazer, e tudo o que sugere funciona', () => {
    for (const caixa of [1e6, 1e9, 1e12, 1e15]) {
      const base = dono(caixa);
      for (const x of proximosPassos(base, c, 9)) {
        if (!x.op) continue;
        const e = structuredClone(base);
        const h = operar(e, c, { tipo: 'frente', ...x.op });
        expect(conferirContas(e, h), x.id).toEqual([]);
        expect(h.texto, x.id).not.toMatch(/undefined|NaN|\{|\}/);
      }
    }
  });
});

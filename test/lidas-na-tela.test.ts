/** O que se leu errado em vidas inteiras jogadas no navegador, e a causa de cada coisa (I-384 a I-388). */
import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { elegivel } from '../src/motor/storylets.ts';
import { continuarComoHerdeiro } from '../src/motor/herdeiro.ts';
import { frasesDe, semRemateVelho, temaRecente } from '../src/motor/inedito.ts';
import { ler } from '../src/motor/campos.ts';
import { contexto } from '../src/motor/contexto.ts';
import { escolherDoAno } from '../src/motor/diretor.ts';
import { atende } from '../src/motor/condicoes.ts';
import { novaMemoria } from '../src/motor/memoria.ts';
import { renderizar } from '../src/motor/texto.ts';
import { ganhar, lancar, novaEntrada } from '../src/motor/livro.ts';
import { criarPersonagem } from '../src/motor/pessoas.ts';
import { criarRng } from '../src/motor/rng.ts';
import type { Entrada, EstadoVida } from '../src/motor/tipos.ts';
import { porqueDaDemissao } from '../src/motor/trabalho.ts';
import { agir, avancarAno, morrer, nascer } from '../src/motor/vida.ts';
import { chipsDe, chipsDoBalanco } from '../src/ui/formato.ts';
import { passo } from './apoio.ts';

const c = carregarConteudo();

/** Uma vida até a idade dada, sem parar no meio de uma pergunta. */
function ate(semente: number, idade: number): EstadoVida {
  const e = nascer(c, { semente, ano: 2026 });
  const r = criarRng(semente);
  while (e.vivo && (e.idade < idade || e.pendente)) passo(e, c, r);
  return e;
}

describe('quem herda vive o luto (I-384)', () => {
  function morreComFilho(semente: number, comPar: boolean): EstadoVida {
    const e = nascer(c, { semente, ano: 2026 });
    e.idade = 60;
    e.ano += 60;
    criarPersonagem(e, c, 'filho', []);
    e.entidades['filho']!.nascimento = e.ano - 30;
    if (comPar) {
      criarPersonagem(e, c, 'amor', []);
      ganhar(e, [], 'eu', 'namoro', null);
      ganhar(e, [], 'eu', 'casado', null);
    }
    morrer(e, c);
    return e;
  }

  it('a primeira história da vida nova é o velório de quem morreu, e o porquê é a morte, não a herança de outro', () => {
    let viu = 0;
    for (let s = 1; s <= 6; s++) {
      const h = continuarComoHerdeiro(morreComFilho(s, s % 2 === 0), c);
      const marcado = h.agenda.find((a) => a.evento.startsWith('luto'));
      expect(marcado?.ano).toBeLessThanOrEqual(h.ano + 1);
      expect(marcado?.origem).toBe(h.historico[0]!.id);
      const r = criarRng(s);
      while (h.vivo && !h.historico.some((x) => x.ref?.startsWith('luto')) && h.ano < marcado!.ano + 2) passo(h, c, r);
      if (h.historico.some((x) => x.ref?.startsWith('luto'))) viu++;
    }
    expect(viu).toBeGreaterThanOrEqual(5);
  });

  it('a abertura não diz que quem herda está junto com quem já morreu', () => {
    const e = morreComFilho(3, true);
    const filho = e.entidades['filho']!;
    const h = continuarComoHerdeiro(e, c);
    const par = h.entidades['amor'];
    if (!par || par.vivo === false) expect(h.historico[0]!.texto).not.toMatch(/\b(junt[oa]|casad[oa]) com\b/);
    expect(filho.nome).toBe(h.entidades['eu']!.nome);
  });
});

describe('a demissão só cita o que pesou (I-385)', () => {
  it('no país que cresce, com o chefe em paz, ela não tem porquê; com a mágoa que dobra a chance, o porquê é o que magoou', () => {
    let e = ate(1, 30);
    for (let s = 2; s < 40 && !e.entidades['chefe']; s++) e = ate(s, 30);
    expect(e.entidades['chefe']).toBeDefined();
    expect(porqueDaDemissao(e, 0, 1)).toBeNull();
    const briga = novaEntrada(e, { tipo: 'evento', causa: 'escolha', texto: 'Você respondeu ao chefe na frente da equipe.', resumo: 'respondeu ao chefe na frente da equipe', ator: 'chefe', escolha: { indice: 0, texto: 'Responder', resumo: 'respondeu ao chefe na frente da equipe' } });
    lancar(e, briga, [{ c: 'chefe.magoa', d: 40 }]);
    expect(porqueDaDemissao(e, 0, 2)).toBe(briga.id);
  });
});

describe('as contas do ano numa ficha só', () => {
  it('o padrão de vida que comeu a renda aparece como motivo, e não como um segundo número', () => {
    const regra: Entrada = { id: 1, idade: 40, ano: 2066, tipo: 'regra', causa: 'regra', ref: 'ano', texto: '', mudancas: [{ c: 'eu.dinheiro', d: 500_000, r: 'salario' }, { c: 'eu.dinheiro', d: -540_000, r: 'padrao' }] };
    const textos = chipsDoBalanco(regra, 1).map((x) => x.texto);
    expect(textos).toHaveLength(1);
    expect(textos[0]).toMatch(/40 mil: pesou o padrão de vida$/);
  });
});

describe('a mesma ação, muitos anos', () => {
  it('conta os anos em vez de dizer sempre "mais um ano"', () => {
    const e = ate(6, 24);
    const textos: string[] = [];
    for (let i = 0; i < 4 && e.vivo; i++) {
      e.entidades['eu']!.n['dinheiro'] = 100_000;
      textos.push(agir(e, c, 'saude', { id: 'academia' }).texto);
      const r = criarRng(i);
      avancarAno(e, c);
      while (e.pendente) passo(e, c, r);
    }
    expect(textos[2]).toMatch(/pelo terceiro ano seguido\.$/);
    expect(textos[3]).toMatch(/pelo quarto ano seguido\.$/);
  });

  it('o remate que esta vida já leu não volta; o que aconteceu fica', () => {
    const e = ate(6, 24);
    lancar(e, novaEntrada(e, { tipo: 'acao', causa: 'acao', texto: 'Você e Ana foram ver o mar. Ninguém olhou a hora até escurecer.' }), []);
    expect(semRemateVelho(e, 'Você e Bia fizeram pão. Ninguém olhou a hora até escurecer.')).toBe('Você e Bia fizeram pão.');
    expect(semRemateVelho(e, 'Você e Bia fizeram pão. O segundo saiu bom.')).toBe('Você e Bia fizeram pão. O segundo saiu bom.');
    expect(semRemateVelho(e, 'Ninguém olhou a hora até escurecer.')).toBe('Ninguém olhou a hora até escurecer.');
    expect(frasesDe('Então sua mãe se aposentou.')).toEqual(frasesDe('Então sua avó se aposentou.'));
  });
});

describe('a previdência lembra de quem começou', () => {
  it('a carta do plano só chega a quem começou há dez anos ou mais', () => {
    const carta = c.porId.get('o_plano_deixa_parar')!;
    const e = nascer(c, { semente: 8, ano: 2026 });
    e.idade = 57;
    e.ano = e.anoNascimento + 57;
    Object.assign(e.entidades['eu']!.n, { renda: 60_000 });
    expect(elegivel(carta, e, undefined)).toBe(false);
    e.entidades['eu']!.q['previdencia'] = { v: 1, ano: e.ano - 3, idade: 54, causa: null };
    expect(elegivel(carta, e, undefined)).toBe(false);
    e.entidades['eu']!.q['previdencia'] = { v: 1, ano: e.ano - 25, idade: 32, causa: null };
    expect(elegivel(carta, e, undefined)).toBe(true);
  });
});

/** Dá a marca a alguém numa entrada própria do livro. */
function marcar(e: EstadoVida, quem: string, marca: string): void {
  const reg: Entrada['mudancas'] = [];
  ganhar(e, reg!, quem, marca, null);
  lancar(e, novaEntrada(e, { tipo: 'regra', causa: 'regra', ref: 'regra:teste', texto: '' }), reg!);
}

/** O texto da cena como ela chega para esta pessoa. */
function cena(e: EstadoVida, id: string, ator: string): string {
  const s = c.porId.get(id)!;
  return renderizar(s.texto, contexto(e, { ator, ...(s.trechos ? { trechos: s.trechos } : {}) }));
}

describe('a pessoa de quem se fala é a que se viveu (I-391)', () => {
  it('o pai que voltou depois de anos não deixa a mãe com dois pratos na mesa', () => {
    const e = ate(5, 40);
    for (const p of ['mae', 'pai'] as const) {
      expect(e.entidades[p], p).toBeDefined();
      e.entidades[p]!.vivo = true;
      delete e.entidades[p]!.q['ausente'];
    }
    delete e.entidades['eu']!.q['pais_separados'];
    e.entidades['pai']!.vivo = false;
    expect(cena(e, 'luto_de_quem_te_criou', 'pai')).toMatch(/dois pratos/);
    marcar(e, 'pai', 'voltou');
    expect(cena(e, 'luto_de_quem_te_criou', 'pai')).toMatch(/chegado tarde na sua vida/);
  });

  it('quem mora na casa de repouso não morre "em casa, com a cama virada para a janela"', () => {
    const e = ate(5, 40);
    expect(e.entidades['mae']).toBeDefined();
    marcar(e, 'mae', 'doente');
    const emCasa = c.mundo.mortesPersonagem.find((m) => m.texto.startsWith('em casa, como pediu'))!;
    expect(atende(emCasa.se, e, 'mae')).toBe(true);
    marcar(e, 'mae', 'em_repouso');
    expect(atende(emCasa.se, e, 'mae')).toBe(false);
  });

  it('o irmão que saiu daqui não vem "conhecer" a cidade em que nasceu; quem ficou onde você nasceu, sim', () => {
    const e = ate(5, 30);
    if (!e.entidades['irmao']) criarPersonagem(e, c, 'irmao', []);
    e.entidades['irmao']!.t['cidade'] = 'Recife';
    e.historico = e.historico.filter((h) => !h.mudancas?.some((m) => m.c === 'lugar.nome'));
    marcar(e, 'irmao', 'mora_longe');
    expect(ler(e, 'irmao', 'saiu_daqui')).toBe(1);
    expect(cena(e, 'visita_na_sua_cidade', 'irmao')).toMatch(/ainda é a mesma/);
    e.ano += 1;
    lancar(e, novaEntrada(e, { tipo: 'regra', causa: 'regra', ref: 'regra:teste', texto: '' }), [{ c: 'lugar.nome', t: 'Curitiba' } as never]);
    expect(ler(e, 'irmao', 'saiu_daqui')).toBe(0);
    expect(cena(e, 'visita_na_sua_cidade', 'irmao')).toMatch(/a cidade de verdade/);
  });

  it('o amigo que perdeu o emprego no ano passado não bate à porta de novo com outro aperto', () => {
    const e = ate(5, 30);
    expect(e.entidades['amigo']).toBeDefined();
    const s = c.porId.get('amigo_em_apuros')!;
    expect(temaRecente(e, s, 'amigo')).toBe(false);
    e.vistos['perdeu_emprego_na_crise#amigo'] = [e.idade - 1];
    expect(temaRecente(e, s, 'amigo')).toBe(true);
    e.vistos['perdeu_emprego_na_crise#amigo'] = [e.idade - 10];
    expect(temaRecente(e, s, 'amigo')).toBe(false);
  });

  it('a convocação do filho só chega com a guerra de pé', () => {
    expect(c.porId.get('filho_convocado')!.condicoes).toMatchObject({ 'pais.guerra': true });
  });

  it('nenhum porquê fala de quem joga na terceira pessoa', () => {
    for (const s of c.storylets)
      for (const r of [s.resumo, ...(s.escolhas ?? []).map((o) => o.resumo)]) expect(r, s.id).not.toMatch(/\{(?:d?ele)\|(?:d?ela)\}/);
  });
});

describe('o que toda vida lia cede a vez (I-392)', () => {
  it('quem leu a máquina nova na vida passada fica com a linha, e o ano é de outra história', () => {
    const marcada = (memoria: ReturnType<typeof novaMemoria>): string | undefined => {
      const e = ate(11, 30);
      // Três anos depois da última história: a fila não está devendo a vez, e não é ano de eleição.
      e.ano += 3;
      e.idade += 3;
      delete e.vistos['a_maquina_da_sala'];
      e.agenda = [{ evento: 'a_maquina_da_sala', ano: e.ano, origem: null }];
      return escolherDoAno(e, c, memoria, [])?.s.id;
    };
    expect(marcada(novaMemoria())).toBe('a_maquina_da_sala');
    const memoria = novaMemoria();
    memoria.recencia['a_maquina_da_sala'] = 1;
    expect(marcada(memoria)).not.toBe('a_maquina_da_sala');
  });
});

describe('a dívida paga é uma ficha só (I-393)', () => {
  it('o que entrou e o que foi para o banco não viram um gasto e uma dívida soltos', () => {
    const h = { mudancas: [{ c: 'eu.dinheiro', d: 1000 }, { c: 'eu.dinheiro', d: -15000 }, { c: 'eu.divida', d: -15000 }, { c: 'contrato1.saldo', d: -15000, r: 'pagamento' }] } as unknown as Entrada;
    expect(chipsDe(h, () => undefined).map((x) => x.texto)).toEqual(['+R$ 1 mil', 'pagou R$ 15 mil da dívida']);
  });

  it('a dívida que o banco perdoou continua sendo dívida a menos', () => {
    const h = { mudancas: [{ c: 'eu.divida', d: -15000 }, { c: 'contrato1.saldo', d: -15000, r: 'acordo' }] } as unknown as Entrada;
    expect(chipsDe(h, () => undefined).map((x) => x.texto)).toEqual(['dívida −R$ 15 mil']);
  });
});

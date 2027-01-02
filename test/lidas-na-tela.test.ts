/** O que se leu errado em vidas inteiras jogadas no navegador, e a causa de cada coisa (I-384 a I-388). */
import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { aplicarStorylet, elegivel } from '../src/motor/storylets.ts';
import { comViagem } from '../src/motor/escala.ts';
import { nomeDoCurso } from '../src/motor/faculdade.ts';
import { escreverSave, lerSave, saveVazio } from '../src/jogo/salvar.ts';
import { continuarComoHerdeiro } from '../src/motor/herdeiro.ts';
import { frasesDe, semRemateVelho, temaRecente } from '../src/motor/inedito.ts';
import { empresasDe, ler } from '../src/motor/campos.ts';
import { operar } from '../src/motor/carteira.ts';
import { contexto } from '../src/motor/contexto.ts';
import { escolherDoAno, type Candidato } from '../src/motor/diretor.ts';
import { mesaDePlanos } from '../src/motor/ambicoes.ts';
import { atende } from '../src/motor/condicoes.ts';
import { novaMemoria } from '../src/motor/memoria.ts';
import { renderizar } from '../src/motor/texto.ts';
import { ganhar, lancar, novaEntrada, somar } from '../src/motor/livro.ts';
import { movimentar } from '../src/motor/economia.ts';
import { criarPersonagem } from '../src/motor/pessoas.ts';
import { magoaQueDoi } from '../src/motor/regras.ts';
import { criarRng } from '../src/motor/rng.ts';
import { deLonge } from '../src/motor/fora.ts';
import { ganharCidadania, mudarPorEfeito } from '../src/motor/mudanca.ts';
import { responder } from '../src/motor/prazos.ts';
import type { Entrada, EstadoVida, Mudanca } from '../src/motor/tipos.ts';
import { porqueDaDemissao } from '../src/motor/trabalho.ts';
import { porqueDe } from '../src/motor/virada.ts';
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

/** Uma vida que chegou a esta idade sem sair do Brasil. */
function ateDaqui(idade: number): EstadoVida {
  for (let s = 7; s < 60; s++) {
    const e = ate(s, idade);
    if (e.vivo && !e.entidades['lugar']!.q['exterior']) return e;
  }
  throw new Error('nenhuma vida serviu');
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
    // Quem não vinha treinando antes: a conta começa aqui.
    const e = [6, 7, 8, 9, 10, 11].map((s) => ate(s, 24)).find((x) => x.vivo && !x.historico.some((h) => h.ref === 'academia' && h.ano >= x.ano - 1))!;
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
    const marcada = (memoria: ReturnType<typeof novaMemoria>, semente: number): string | undefined => {
      const e = ate(semente, 30);
      // Três anos depois da última história: a fila não está devendo a vez, e não é ano de eleição.
      e.ano += 3;
      e.idade += 3;
      delete e.vistos['a_maquina_da_sala'];
      // Sem sonho à espera do primeiro passo, que tem a vez antes.
      for (const q of Object.keys(e.entidades['eu']!.q)) if (q.startsWith('projeto_')) delete e.entidades['eu']!.q[q];
      e.agenda = [{ evento: 'a_maquina_da_sala', ano: e.ano, origem: null }];
      return escolherDoAno(e, c, memoria, [])?.s.id;
    };
    // Uma vida em que a máquina é a história do ano para quem nunca a leu (noutras, uma cena rara ou a do mundo passa na frente).
    const semente = Array.from({ length: 90 }, (_, i) => 11 + i).find((s) => marcada(novaMemoria(), s) === 'a_maquina_da_sala');
    expect(semente).toBeDefined();
    const memoria = novaMemoria();
    memoria.recencia['a_maquina_da_sala'] = 1;
    expect(marcada(memoria, semente!)).not.toBe('a_maquina_da_sala');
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

describe('o que três vidas inteiras mostraram (I-396 a I-400)', () => {
  /** O amigo desta vida: o de infância, ou o irmão no papel dele se ela não fez nenhum. */
  const garantir = (e: EstadoVida): void => expect(e.entidades['amigo'], `a semente ${e.semente} não fez amigo`).toBeDefined();
  it('quem morreu não sustenta mais a briga de dinheiro na mesa', () => {
    // Num ano ou noutro, algo mais urgente (uma eleição, um aperto) passa antes da fila; basta que ela ande em alguma vida.
    // Em poucas a fila tem a vez logo neste ano (duas em dezoito, antes das ações livres; hoje, a 22 e a 27).
    let saiu = 0;
    for (let semente = 3; semente <= 40; semente++) {
      const e = ate(semente, 40);
      if (!e.vivo) continue;
      // Dois anos depois da última história: a fila não está devendo a vez à vida de hoje.
      e.idade += 2;
      e.ano += 2;
      e.agenda.length = 0;
      garantir(e);
      e.agenda.push({ evento: 'o_dinheiro_entre_eles', ano: e.ano, origem: null, ator: 'amigo', fonte: 'mae' });
      e.entidades['mae']!.vivo = false;
      expect(escolherDoAno(e, c, undefined, [])?.s.id).not.toBe('o_dinheiro_entre_eles');
      if (!e.agenda.some((a) => a.evento === 'o_dinheiro_entre_eles')) saiu++;
    }
    expect(saiu).toBeGreaterThan(0);
  });

  it('o amigo devolve o que levou, e o texto diz quanto', () => {
    const s = c.porId.get('amigo_devolve')!;
    let viu = 0;
    for (let semente = 1; semente <= 8; semente++) {
      const e = ate(semente, 30);
      if (!e.vivo) continue;
      garantir(e);
      e.entidades['eu']!.n['dinheiro'] = 50_000;
      const reg: NonNullable<Entrada['mudancas']> = [];
      movimentar(e, reg, { dinheiro: -7000, contraparte: 'amigo' });
      somar(e, reg, 'amigo', 'dinheiro', 7000, undefined, 'eu');
      lancar(e, novaEntrada(e, { tipo: 'evento', causa: 'escolha', ref: 'amigo_pede_dinheiro', texto: 'Você emprestou.' }), reg);
      const antes = e.entidades['eu']!.n['dinheiro']!;
      const h = aplicarStorylet(e, c, s, 'amigo', 'diretor', {});
      const voltou = e.entidades['eu']!.n['dinheiro']! - antes;
      if (voltou <= 0) continue;
      viu++;
      expect(voltou).toBeLessThanOrEqual(7000);
      expect((h ?? e.historico.at(-1)!).resultado).toMatch(/Devolveu R\$\s\d/);
    }
    expect(viu).toBeGreaterThan(0);
  });

  it('a primeira vez no plano da aposentadoria é a primeira; a segunda é que refaz as contas', () => {
    const s = c.porId.get('previdencia')!;
    const e = [3, 4, 5, 6, 7, 8].map((semente) => ate(semente, 40)).find((x) => x.vivo && !x.historico.some((h) => h.ref === s.id))!;
    e.entidades['eu']!.n['dinheiro'] = 80_000;
    aplicarStorylet(e, c, s, undefined, 'escolha', {});
    const primeira = e.historico.at(-1)!;
    expect(primeira.texto).toContain('começou a guardar todo mês');
    expect(primeira.resumo).toBe('começou a guardar para a aposentadoria');
    aplicarStorylet(e, c, s, undefined, 'escolha', {});
    expect(e.historico.at(-1)!.texto).not.toContain('começou a guardar todo mês');
    expect(e.historico.at(-1)!.resumo).toBe('pôs mais dinheiro no plano da aposentadoria');
  });

  it('ver quem mora em outro país custa a passagem de avião; em outra cidade daqui, a estrada', () => {
    const s = c.porId.get('visitar_de_longe')!;
    const e = ateDaqui(30);
    garantir(e);
    for (const q of ['mora_longe', 'outro_pais']) delete e.entidades['amigo']!.q[q];
    const custo = (): number => -(comViagem(e, s, 'amigo').efeitos?.dinheiro as number);
    ganhar(e, [], 'amigo', 'mora_longe', null);
    const daqui = custo();
    ganhar(e, [], 'amigo', 'outro_pais', null);
    expect(daqui).toBe(1800);
    expect(custo()).toBeGreaterThan(daqui * 2);
  });

  it('Direito e Administração são cursos diferentes, e o save do advogado que estudou "negócios" vira Direito', () => {
    const da = (id: string): string[] => [c.mundo.carreiras.find((k) => k.id === id)!.requisitos?.['curso'] ?? []].flat() as string[];
    for (const id of ['advogado', 'juiz', 'delegado']) expect(da(id)).toEqual(['direito']);
    const e = ate(9, 30);
    const eu = e.entidades['eu']!;
    eu.t['curso'] = 'negocios';
    eu.t['carreira'] = 'advogado';
    // O curso desta vida não foi escolhido numa cena: vale a área.
    for (const h of e.historico) if (h.mudancas) h.mudancas = h.mudancas.filter((m) => m.c !== 'eu.curso');
    ganhar(e, [], 'eu', 'formado', null);
    const lido = lerSave(escreverSave({ ...saveVazio(), vida: e }), c);
    expect(lido.vida?.entidades['eu']!.t['curso']).toBe('direito');
    expect(nomeDoCurso(lido.vida!)).toBe('direito');
  });

  it('o diploma da saúde é da área, e a vaga diz a profissão; quem fez comunicação não vira arquiteto (I-425)', () => {
    const e = ate(9, 30);
    const eu = e.entidades['eu']!;
    eu.t['curso'] = 'saude';
    ganhar(e, [], 'eu', 'formado', null);
    expect(nomeDoCurso(e)).toBe('saúde');
    ganhar(e, [], 'eu', 'medicina', null);
    expect(nomeDoCurso(e)).toBe('medicina');
    expect(c.mundo.carreiras.find((k) => k.id === 'arquiteto')!.requisitos?.['curso']).toBe('engenharia');
  });

  it('quem está na sua vida e resolveu agir tem a vez: o pedido de padrinho não some no meio das cenas do mundo', () => {
    // Alguns anos têm coisa mais urgente (uma formatura, um aperto, a urna). Vale o melhor de seis anos seguidos, em sessenta
    // vidas seguidas. Uma em cada quatro dá a vez (30 em 120, medido em duas versões), e o teste pede uma em cada seis: com doze vidas,
    // pedindo duas, a mesma taxa reprovava por acaso uma vez em seis.
    const s = c.porId.get('padrinho_casamento')!;
    const pedido: Candidato = { s, ator: 'amigo', causa: 'npc', causas: [], saliencia: 5, urgente: false };
    let vidas = 0;
    for (let semente = 1; semente <= 60; semente++) {
      const e = nascer(c, { semente, ano: 2026 });
      const r = criarRng(semente);
      let melhor = 0;
      for (const idade of [27, 28, 29, 30, 31, 32]) {
        while (e.vivo && (e.idade < idade || e.pendente)) passo(e, c, r);
        if (!e.vivo || !e.entidades['amigo']) continue;
        let doAmigo = 0;
        for (let i = 0; i < 20; i++) {
          const x = structuredClone(e);
          x.agenda.length = 0;
          x.rng = criarRng(1000 + i);
          if (escolherDoAno(x, c, undefined, [pedido])?.s.id === s.id) doAmigo++;
        }
        melhor = Math.max(melhor, doAmigo);
      }
      if (melhor > 2) vidas++;
    }
    expect(vidas).toBeGreaterThanOrEqual(10);
  }, 240_000);
});

describe('o que mais três vidas inteiras mostraram (I-401 a I-406)', () => {
  const la = 'Boston';
  const irPara = (e: EstadoVida, cidade: string): void => {
    const reg: NonNullable<Entrada['mudancas']> = [];
    const h = novaEntrada(e, { tipo: 'regra', causa: 'acao', ref: 'teste:mudar', texto: 'Mudou.' });
    mudarPorEfeito(e, c, reg, cidade, h.id);
    lancar(e, h, reg);
  };

  it('quem é cidadão do país em que mora não renova visto, nem quem volta a morar lá', () => {
    // A primeira vida que aceita a mudança (quem governa ou estuda numa pública fica onde está).
    const e = [7, 8, 9, 10, 11].map((x) => ate(x, 30)).find((x) => (irPara(x, la), x.entidades['lugar']!.nome === la))!;
    e.ano += 3;
    e.idade += 3;
    const s = c.porId.get('os_papeis')!;
    expect(atende(s.condicoes, e, undefined)).toBe(true);
    ganharCidadania(e, c, [], 1);
    expect(atende(s.condicoes, e, undefined)).toBe(false);
    irPara(e, 'São Paulo');
    irPara(e, la);
    e.ano += 3;
    e.idade += 3;
    expect(atende(s.condicoes, e, undefined)).toBe(false);
    // O save de antes: cidadão, sem os papéis.
    delete e.entidades['eu']!.q['papeis_em_dia'];
    expect(atende(c.porId.get('os_papeis')!.condicoes, lerSave(escreverSave({ ...saveVazio(), vida: e }), c).vida!, undefined)).toBe(false);
  });

  it('a notícia do Brasil chega de longe a quem mora fora', () => {
    const e = ateDaqui(30);
    // Quem tem cargo não larga o mandato para morar fora.
    delete e.entidades['eu']!.t['cargo'];
    expect(deLonge(e, 'A inflação caiu.')).toBe('A inflação caiu.');
    irPara(e, la);
    expect(deLonge(e, 'A inflação caiu.')).toMatch(/Brasil.* A inflação caiu\.$/);
    for (const f of c.mundo.fases) if (f.id !== 'normal') for (const t of f.longe!) expect(t, f.id).toMatch(/Brasil|real/);
  });

  it('a pergunta que ficou de pé volta como foi feita, sem outro sorteio do texto', () => {
    for (let semente = 1; semente <= 5; semente++) {
      const e = ate(semente, 30);
      if (!e.vivo || !e.entidades['amigo']) continue;
      const s = c.porId.get('sociedade_amigo') ?? [...c.porId.values()].find((x) => x.escolhas?.some((o) => o.espera?.assunto.includes('sociedade')))!;
      const pedido = novaEntrada(e, { tipo: 'evento', causa: 'escolha', ref: s.id, instancia: s.id, texto: 'A pergunta, como ela foi feita.' });
      lancar(e, pedido, []);
      e.agenda.push({ evento: s.id, ano: e.ano + 2, origem: pedido.id, responde: s.id });
      e.ano += 1;
      e.idade += 1;
      responder(e, c, { tipo: 'responder', evento: s.id });
      expect(e.pendente!.texto).toMatch(/^A pergunta ainda está de pé: a sociedade com .+\. A pergunta, como ela foi feita\.$/);
    }
  });

  it('com duas filhas, a notícia diz qual', () => {
    const e = ate(5, 30);
    for (const id of Object.keys(e.entidades)) if (id.startsWith('filho')) delete e.entidades[id];
    for (const [id, genero, nome] of [['filho', 'f', 'Antônia'], ['filho2', 'f', 'Elaine']] as const) {
      criarPersonagem(e, c, 'filho', []);
      Object.assign(e.entidades[id]!, { genero, nome });
    }
    expect(ler(e, 'filho', 'quem')).toBe('sua filha Antônia');
    expect(ler(e, 'filho2', 'quem')).toBe('Elaine');
    e.entidades['filho2']!.genero = 'm';
    expect(ler(e, 'filho', 'quem')).toBe('sua filha');
  });

  it('dois sonhos que acabam perto um do outro são uma conversa só, e a escola nova não espera a filha crescer', () => {
    for (const id of ['o_sonho_que_ficou', 'filho_na_escola_nova']) expect(c.porId.get(id)!.vence, id).toBeLessThanOrEqual(3);
    const e = ate(5, 40);
    criarPersonagem(e, c, 'filho', []);
    e.entidades['filho']!.nascimento = e.ano - 30;
    expect(atende(c.porId.get('filho_na_escola_nova')!.condicoes, e, 'filho')).toBe(false);
  });

  it('as cenas de dentro de casa não alcançam quem foi para a casa de repouso', () => {
    const e = ate(5, 40);
    e.idade = 80;
    e.ano = e.anoNascimento + 80;
    for (const id of ['a_rua_sem_barulho', 'filho_cuida_de_voce', 'amor_igreja']) expect(c.porId.get(id)!.emCasa, id).toBe(true);
    ganhar(e, [], 'eu', 'casa_de_idosos', null);
    expect(elegivel(c.porId.get('a_rua_sem_barulho')!, e, undefined)).toBe(false);
  });
});

describe('a fila das histórias marcadas (I-406 a I-415)', () => {
  /** Um ano de vida adulta sem nada marcado, com uma entrada de origem de alguns anos atrás. */
  function comFila(marcadas: { evento: string; haAnos: number; ator?: string }[]): EstadoVida {
    const e = ate(5, 45);
    e.agenda.length = 0;
    delete e.entidades['eu']!.t['cargo'];
    for (const m of marcadas) {
      // A semente pode já ter vivido a cena: aqui, é a primeira vez.
      delete e.vistos[m.evento];
      const origem = novaEntrada(e, { tipo: 'regra', causa: 'regra', ref: 'teste', texto: 'começo' });
      origem.ano = e.ano - m.haAnos;
      origem.idade = e.idade - m.haAnos;
      lancar(e, origem, []);
      e.agenda.push({ evento: m.evento, ano: e.ano, origem: origem.id, ...(m.ator ? { ator: m.ator } : {}) });
    }
    return e;
  }

  it('quem está no último ano do prazo passa na frente de quem ainda pode esperar', () => {
    const e = comFila([{ evento: 'e_agora', haAnos: 1 }, { evento: 'o_sonho_que_ficou', haAnos: 3 }]);
    expect(escolherDoAno(e, c, undefined, [])?.s.id).toBe('o_sonho_que_ficou');
    expect(e.agenda.map((a) => a.evento)).toEqual(['e_agora']);
  });

  it('o dia do sonho não espera a fila, e a pergunta do hospital só vale no ano da doença', () => {
    const e = comFila([{ evento: 'e_agora', haAnos: 1 }, { evento: 'o_dia_do_sonho_estrela', haAnos: 0 }]);
    expect(escolherDoAno(e, c, undefined, [])?.s.id).toBe('o_dia_do_sonho_estrela');
    for (const id of ['a_hora_da_visita', 'telefone_de_longe']) expect(c.porId.get(id)!.vence, id).toBe(0);
  });

  it('ferir quem ainda está ferido pesa quase o dobro, e uma mágoa sozinha não rompe com ninguém', () => {
    expect(magoaQueDoi(0, 22)).toBe(22);
    expect(magoaQueDoi(20, 22)).toBeCloseTo(39.6);
    expect(magoaQueDoi(20, -5)).toBe(-5);
  });
});

describe('o que a vida de quem nasceu em 1937 mostrou (I-416 a I-420)', () => {
  it('quem está no trono não junta para a casa própria nem pede linha de ônibus', () => {
    const DE_QUEM_REINA = ['corpo', 'musica', 'trilha', 'perdoar'];
    let comuns = 0;
    for (let s = 1; s <= 6; s++) {
      const e = ate(s, 25);
      const mae = e.entidades['mae'];
      if (!mae || mae.vivo === false) continue;
      mae.n['dinheiro'] = 0;
      if (mesaDePlanos(e, c, mae).some((p) => !DE_QUEM_REINA.includes(p.id))) comuns++;
      ganhar(e, [], 'mae', 'monarca', null);
      for (const p of mesaDePlanos(e, c, mae)) expect(DE_QUEM_REINA).toContain(p.id);
    }
    expect(comuns).toBeGreaterThan(0);
  });

  it('o adolescente de quem se fala tem idade de adolescente, e a luta longa contra a doença só é de quem já estava mal', () => {
    const s = c.porId.get('filho_adolescente')!;
    const e = ate(5, 45);
    criarPersonagem(e, c, 'filho', []);
    ganhar(e, [], 'eu', 'pai_mae', null);
    e.entidades['filho']!.nascimento = e.ano - 14;
    expect(atende(s.condicoes, e, 'filho')).toBe(true);
    e.entidades['filho']!.nascimento = e.ano - 19;
    expect(atende(s.condicoes, e, 'filho')).toBe(false);
    const luta = c.mortes.find((m) => m.causa.includes('piadas ruins'))!;
    expect(luta.condicoes?.['saude']).toEqual({ max: 45 });
  });
});

describe('o grupo em poucas linhas (I-421 a I-424)', () => {
  it('a morte de quem manda conta o grupo inteiro numa linha só', () => {
    const e = ate(11, 40);
    e.entidades['eu']!.n['dinheiro'] = 2e8;
    for (const setor of ['tecnologia', 'comercio', 'industria']) operar(e, c, { tipo: 'abrir', setor, valor: 5e6 });
    const antes = empresasDe(e).reduce((t, x) => t + (x.n['valor'] ?? 0), 0);
    morrer(e, c, { causa: 'de velhice', categoria: 'velhice' });
    const linhas = e.historico.filter((h) => h.ref === 'empresa:sem_dono');
    expect(linhas).toHaveLength(1);
    expect(linhas[0]!.texto).toMatch(/O grupo inteiro, com \d+ empresas, perdeu R\$/);
    const perdido = -linhas[0]!.mudancas!.filter((m) => m.c.endsWith('.valor')).reduce((t, m) => t + (m.d ?? 0), 0);
    expect(perdido).toBeGreaterThan(0);
    expect(empresasDe(e).reduce((t, x) => t + (x.n['valor'] ?? 0), 0)).toBeCloseTo(antes - perdido, -1);
  });

  it('o porquê entra no meio da frase, sem a maiúscula de "Sua mãe"', () => {
    const e = ate(5, 30);
    const reg: Mudanca[] = [];
    const causa = novaEntrada(e, { tipo: 'npc', causa: 'regra', ref: 'regra:teste', ator: 'mae', texto: 'x', resumo: 'Sua mãe conseguiu comprar a casa própria' });
    causa.idade = 28;
    lancar(e, causa, reg);
    const cena = novaEntrada(e, { tipo: 'evento', causa: 'diretor', ref: 'teste', texto: 'y', causas: [causa.id] });
    lancar(e, cena, reg);
    expect(porqueDe(cena, new Map(e.historico.map((h) => [h.id, h])))?.texto).toBe('sua mãe conseguiu comprar a casa própria');
  });
});


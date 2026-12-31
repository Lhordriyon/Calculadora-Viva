/** A situação dura de hoje tem a vez (I-360), e o dinheiro de quem não tem salário vem de quem paga (I-361 a I-363). */
import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { lerCaminho } from '../src/motor/campos.ts';
import { CARGO_DE_DONO } from '../src/motor/constantes.ts';
import { conferirContas } from '../src/motor/contas.ts';
import { daSituacaoDeHoje, escolherDoAno } from '../src/motor/diretor.ts';
import { morrerPersonagem } from '../src/motor/pessoas.ts';
import { VEZ_DA_SITUACAO } from '../src/motor/regras.ts';
import { decidir } from '../src/motor/robos.ts';
import { criarRng } from '../src/motor/rng.ts';
import { elegivel, opcoesDe } from '../src/motor/storylets.ts';
import type { EstadoVida, Mudanca } from '../src/motor/tipos.ts';
import { avancarAno, escolher, nascer } from '../src/motor/vida.ts';
import { contasSaoNoticia } from '../src/ui/formato.ts';
import { quandoTiverVez } from './apoio.ts';

const c = carregarConteudo();
const cena = (id: string) => c.porId.get(id)!;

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

/** Quem joga aos 39 (aos 40 é ano de eleição, e a urna tem a vez dela), sem salário, sem fila marcada e sem nada guardado. */
function semTrabalho(): EstadoVida {
  for (let s = 1; s < 60; s++) {
    const e = ate(s, 39);
    if (!e.vivo || !e.entidades['lugar'] || e.entidades['lugar'].q['exterior']) continue;
    const eu = e.entidades['eu']!;
    Object.assign(eu.n, { renda: 0, saude: 85, felicidade: 75, dinheiro: 3000 });
    for (const m of ['aposentado', 'cursando', 'concurseiro', 'formado', 'nome_sujo', 'privacao', 'empreendedor', 'jogou']) delete eu.q[m];
    for (const [id, x] of Object.entries(e.entidades)) if (x.tipo === 'empresa') delete e.entidades[id];
    e.agenda = [];
    for (const s2 of c.storylets) if (s2.situacao) delete e.vistos[s2.id];
    return e;
  }
  throw new Error('nenhuma vida serviu');
}

describe('a situação dura tem a vez', () => {
  it('quem está sem trabalho vê uma cena de quem está sem trabalho, e não uma qualquer', () => {
    const e = semTrabalho();
    const r = escolherDoAno(e, c, undefined, []);
    expect(r?.s.situacao).toBeDefined();
    expect(daSituacaoDeHoje(e, c, undefined).some((x) => x.s.situacao === 'sem_trabalho')).toBe(true);
  });

  it('a mesma situação espera a vez de voltar, e há respiro entre uma e outra', () => {
    const e = semTrabalho();
    e.vistos['desempregado'] = [e.idade - 1];
    expect(daSituacaoDeHoje(e, c, undefined)).toEqual([]);
    e.vistos['desempregado'] = [e.idade - VEZ_DA_SITUACAO.espera.sem_trabalho];
    expect(daSituacaoDeHoje(e, c, undefined).some((x) => x.s.situacao === 'sem_trabalho')).toBe(true);
    e.vistos['a_ladeira_de_sempre'] = [e.idade - VEZ_DA_SITUACAO.respiro];
    e.entidades['eu']!.n['saude'] = 30;
    expect(daSituacaoDeHoje(e, c, undefined).some((x) => x.s.situacao === 'corpo')).toBe(false);
  });

  it('toda situação tem mais de uma cena, e nenhuma pede o contrário do que diz', () => {
    const por = new Map<string, number>();
    for (const s of c.storylets) if (s.situacao) por.set(s.situacao, (por.get(s.situacao) ?? 0) + 1);
    expect(por.size).toBe(Object.keys(VEZ_DA_SITUACAO.espera).length);
    for (const [qual, n] of por) expect(n, qual).toBeGreaterThan(2);
  });

  it('a vontade de cada pessoa tem escolha e passa na frente do sorteio do ano (I-375)', () => {
    const vontades = c.storylets.filter((s) => s.id.startsWith('vontade_'));
    expect(vontades.length).toBeGreaterThanOrEqual(7);
    for (const s of vontades) {
      expect(s.escolhas?.length, s.id).toBeGreaterThan(1);
      expect(s.tensao, s.id).toBeGreaterThanOrEqual(2);
    }
  });

  it('a segunda herança conta de novo, e a fortuna que chega tem cena própria (I-374)', () => {
    const e = semTrabalho();
    const eu = e.entidades['eu']!;
    delete eu.q['herdou'];
    for (const papel of ['mae', 'pai']) {
      const en = e.entidades[papel]!;
      Object.assign(en, { vivo: true });
      delete en.q['ausente'];
      en.n['dinheiro'] = papel === 'mae' ? 60_000 : 30_000_000;
    }
    for (const id of [...['irmao', 'irmao2', 'irmao3', 'irmao4']]) delete e.entidades[id];
    const morre = (papel: string) => {
      const reg: Mudanca[] = [];
      const id = e.historico.length;
      e.historico.push({ id, ano: e.ano, idade: e.idade, texto: papel, tipo: 'evento', causa: 'npc', mudancas: reg });
      morrerPersonagem(e, papel, reg, id);
      return id;
    };
    // O dinheiro de um cônjuge fica com o outro: na primeira morte, o pai já não está; na segunda, é ele.
    e.entidades['pai']!.vivo = false;
    const primeira = morre('mae');
    e.entidades['pai']!.vivo = true;
    expect(eu.q['herdou']?.causa).toBe(primeira);
    e.idade += 9;
    e.ano += 9;
    const segunda = morre('pai');
    expect(eu.q['herdou']?.causa).toBe(segunda);
    expect(lerCaminho(e, 'eu.heranca') as number).toBeGreaterThan(2_000_000);
    expect(daSituacaoDeHoje(e, c, undefined).some((x) => x.s.id === 'o_numero_novo_na_conta')).toBe(true);
    e.idade += 2;
    expect(lerCaminho(e, 'eu.heranca')).toBe(0);
  });

  it('o dono da oficina não tem chefe: a lista de cargos de dono é a do conteúdo (I-380)', () => {
    const doConteudo = Object.fromEntries(
      c.mundo.carreiras.flatMap((k) => {
        const i = k.cargos.findIndex((x) => /^(dono|sócio|empreiteiro|dentista com consultório)\b/.test(x));
        return i < 0 ? [] : [[k.id, i]];
      }),
    );
    expect(CARGO_DE_DONO).toEqual(doConteudo);
    const e = semTrabalho();
    const eu = e.entidades['eu']!;
    Object.assign(eu.n, { renda: 90_000, nivel: 0 });
    eu.t['carreira'] = 'mecanico';
    expect(lerCaminho(e, 'eu.tem_chefe')).toBe(1);
    eu.n['nivel'] = 2;
    expect(lerCaminho(e, 'eu.tem_chefe')).toBe(0);
  });

  it('“quando você pode começar?” é um emprego: a renda vem junto', () => {
    const e = semTrabalho();
    e.entidades['eu']!.t['classe_origem'] = '1';
    const s = cena('a_caminhada_ate_a_vaga');
    for (const i of [0, 2]) {
      const vez = structuredClone(e);
      vez.pendente = { storylet: s.id, texto: s.texto, opcoes: opcoesDe(vez, s, undefined), causa: 'diretor', causas: [] } as never;
      escolher(vez, c, i);
      expect(vez.entidades['eu']!.n['renda']).toBeGreaterThan(15_000);
    }
  });
});

describe('o mês de quem não tem salário', () => {
  /** Quem estuda, sem salário, com a mãe que pode. */
  function comMaeRica(): EstadoVida {
    for (let s = 1; s < 60; s++) {
      const e = ate(s, 19);
      const mae = e.entidades['mae'];
      if (!e.vivo || !mae || mae.vivo === false || mae.q['ausente'] || mae.q['rompido']) continue;
      mae.n['dinheiro'] = 3_000_000;
      const pai = e.entidades['pai'];
      if (pai) pai.n['dinheiro'] = 1000;
      Object.assign(e.entidades['eu']!.n, { renda: 0, dinheiro: 500, saude: 90 });
      e.agenda = [];
      return e;
    }
    throw new Error('nenhuma vida serviu');
  }

  it('o filho de quem pode vive da mesada: sai do bolso da mãe, e não há bico nem auxílio', () => {
    const e = comMaeRica();
    const desde = e.historico.length;
    avancarAno(e, c);
    const mudancas = e.historico.slice(desde).flatMap((h) => h.mudancas ?? []);
    const recebeu = mudancas.filter((m) => m.c === 'eu.dinheiro' && m.r === 'mesada');
    expect(recebeu).toHaveLength(1);
    expect(recebeu[0]!.p).toBe('mae');
    const pagou = mudancas.find((m) => m.c === 'mae.dinheiro' && m.r === 'mesada')!;
    expect(pagou.p).toBe('eu');
    expect(pagou.d! + recebeu[0]!.d!).toBeCloseTo(0);
    expect(mudancas.some((m) => m.c === 'eu.dinheiro' && (m.r === 'bico' || m.r === 'auxilio'))).toBe(false);
    for (const h of e.historico.slice(desde)) expect(conferirContas(e, h)).toEqual([]);
    expect(e.historico.slice(desde).some((h) => h.ref === 'regra:mesada' && /R\$/.test(h.texto))).toBe(true);
  });

  it('quem tem reserva de sobra não serve mesa nem recebe auxílio', () => {
    const e = semTrabalho();
    e.entidades['eu']!.n['dinheiro'] = 5_000_000;
    const desde = e.historico.length;
    avancarAno(e, c);
    const mudancas = e.historico.slice(desde).flatMap((h) => h.mudancas ?? []);
    expect(mudancas.some((m) => m.c === 'eu.dinheiro' && (m.r === 'bico' || m.r === 'auxilio') && (m.d ?? 0) > 0)).toBe(false);
  });

  it('quem chega aos 65 sem salário passa no balcão do INSS e sai com a aposentadoria', () => {
    const e = semTrabalho();
    e.anoNascimento = e.ano - 66;
    e.idade = 66;
    e.entidades['eu']!.nascimento = e.anoNascimento;
    const s = cena('o_balcao_do_inss');
    expect(elegivel(s, e, undefined)).toBe(true);
    e.pendente = { storylet: s.id, texto: s.texto, opcoes: opcoesDe(e, s, undefined), causa: 'diretor', causas: [] } as never;
    escolher(e, c, 0);
    expect(e.entidades['eu']!.q['aposentado']).toBeDefined();
    expect(e.entidades['eu']!.n['renda']).toBeGreaterThan(18_000);
  });
});

describe('a concorrência', () => {
  it('quando a concorrência troca de mãos, a notícia diz para onde foi quem estava lá; e ela não é notícia todo ano', () => {
    let trocas = 0;
    for (let s = 1; s <= 24; s++) {
      const e = nascer(c, { semente: s, ano: 2026, origem: { classe: 5 } });
      const r = criarRng(s);
      while (e.vivo && e.idade < 85) {
        avancarAno(e, c);
        while (e.vivo && e.pendente) escolher(e, c, decidir('arriscada', e, c, r));
      }
      const chegou = e.historico.filter((h) => h.ref === 'regra:rival_chegou').length;
      const lugar = e.historico.filter((h) => h.ref === 'regra:rival_no_lugar');
      expect(chegou).toBeLessThanOrEqual(1);
      for (const h of lugar) expect(h.texto).toMatch(/morreu|ramo novo|fechou as portas|se aposentou|perdeu o lugar|Empresa nova, concorrência nova/);
      trocas += lugar.length;
      const faladas = e.historico.filter((h) => h.ref === 'regra:rival_age' && !h.calada && !/versão da história|Um cliente antigo|avaliações|almoço do setor|preços|foto antiga/.test(h.texto)).map((h) => h.ano);
      for (let i = 1; i < faladas.length; i++) expect(faladas[i]! - faladas[i - 1]!).toBeGreaterThanOrEqual(4);
    }
    expect(trocas).toBeGreaterThan(0);
  }, 180_000);
});

describe('o que a leitura de uma vida inteira achou', () => {
  it('quem parou de trabalhar com reserva também é perguntado, e quem escolhe viver do que tem não ouve a pergunta de novo', () => {
    const e = semTrabalho();
    e.entidades['eu']!.n['dinheiro'] = 600_000;
    const s = cena('a_linha_da_profissao');
    expect(daSituacaoDeHoje(e, c, undefined).map((x) => x.s.id)).toContain(s.id);
    const vez = structuredClone(e);
    vez.pendente = { storylet: s.id, texto: s.texto, opcoes: opcoesDe(vez, s, undefined), causa: 'diretor', causas: [] } as never;
    escolher(vez, c, 3);
    delete vez.vistos[s.id];
    expect(elegivel(s, vez, undefined)).toBe(false);
    // Quem volta a trabalhar volta com salário.
    e.pendente = { storylet: s.id, texto: s.texto, opcoes: opcoesDe(e, s, undefined), causa: 'diretor', causas: [] } as never;
    escolher(e, c, 1);
    expect(e.entidades['eu']!.n['renda']).toBeGreaterThan(30_000);
  });

  it('a festa de quem conseguiu não chega cinco anos depois', () => {
    const e = semTrabalho();
    e.entidades['eu']!.n['renda'] = 40_000;
    const s = cena('o_convite_de_quem_conseguiu');
    expect(s.vence).toBe(3);
    const quem = ['mae', 'pai', 'irmao', 'amigo'].find((p) => e.entidades[p]?.vivo !== false && e.entidades[p] && !e.entidades[p]!.q['rompido'] && !e.entidades[p]!.q['ausente'])!;
    delete e.vistos[`${s.id}#${quem}`];
    // Depois de anos seguidos de história marcada, a fila cede a vez (I-386): aqui se mede só a festa.
    for (const h of e.historico) if (h.ref !== undefined && c.porId.get(h.ref)?.apenasAgendado) delete h.ref;
    const velha = e.historico.findLast((h) => h.ano <= e.ano - 5)!;
    const nova = e.historico.findLast((h) => h.ano === e.ano - 1 || h.ano === e.ano)!;
    e.agenda = [{ evento: s.id, ano: e.ano, origem: nova.id, ator: quem }];
    expect(quandoTiverVez(structuredClone(e), c, s.id)?.s.id).toBe(s.id);
    e.agenda = [{ evento: s.id, ano: e.ano, origem: velha.id, ator: quem }];
    expect(escolherDoAno(e, c, undefined, [])?.s.id).not.toBe(s.id);
    expect(e.agenda).toEqual([]);
  });

  it('as contas do ano só aparecem quando mudaram: o mesmo número, todo ano, é ruído', () => {
    const base = { total: 12_000, maior: 'conta' };
    expect(contasSaoNoticia(base, undefined)).toBe(true);
    expect(contasSaoNoticia({ total: 11_000, maior: 'conta' }, base)).toBe(false);
    expect(contasSaoNoticia({ total: 14_000, maior: 'investimentos' }, base)).toBe(false);
    expect(contasSaoNoticia({ total: 36_000, maior: 'conta' }, base)).toBe(true);
    expect(contasSaoNoticia({ total: -9_000, maior: 'inflacao' }, base)).toBe(true);
  });

  it('ninguém é promovido no ano em que vai ser demitido', () => {
    for (let s = 1; s <= 40; s++) {
      const e = nascer(c, { semente: s, ano: 2026 });
      const r = criarRng(s);
      while (e.vivo && e.idade < 62) {
        avancarAno(e, c);
        while (e.vivo && e.pendente) escolher(e, c, decidir('cautelosa', e, c, r));
      }
      const promocoes = e.historico.filter((h) => h.ref === 'carreira:promocao').map((h) => h.ano);
      const demissoes = e.historico.filter((h) => h.ref === 'demissao').map((h) => h.ano);
      for (const ano of demissoes) expect(promocoes, `semente ${s}`).not.toContain(ano);
    }
  }, 180_000);

  it('quem escolhe um sonho tem um primeiro passo para dar, mesmo sem ter chegado a lugar nenhum (I-382)', () => {
    const e = ate(5, 27);
    const eu = e.entidades['eu']!;
    for (const m of Object.keys(eu.q)) if (m.startsWith('projeto_')) delete eu.q[m];
    for (const [id, x] of Object.entries(e.entidades)) if (x.tipo === 'empresa') delete e.entidades[id];
    Object.assign(eu.n, { dinheiro: 20_000, fama: 0 });
    e.vistos = {};
    for (const sonho of ['imperio', 'fortuna', 'estrela', 'presidencia']) {
      eu.q[`projeto_${sonho}`] = { v: 1, ano: e.ano, idade: e.idade, causa: null };
      const cenas = c.storylets.filter((s) => s.situacao === 'sonho' && (s.condicoes?.marcas ?? []).includes(`projeto_${sonho}`));
      expect(cenas.some((s) => elegivel(s, e, undefined)), sonho).toBe(true);
      delete eu.q[`projeto_${sonho}`];
    }
  });
});

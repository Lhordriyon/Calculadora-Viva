import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { foraDoTempo, jogar } from '../scripts/tunel-vida.ts';
import { acoesDisponiveis } from '../src/motor/acoes.ts';
import { motivoParaNaoOperar } from '../src/motor/carteira.ts';
import { eraDe } from '../src/motor/eras.ts';
import { GOVERNO_E_IMIGRANTE, NOTICIA_DA_FASE } from '../src/motor/la-fora.ts';
import { conferirEstado } from '../src/motor/invariantes.ts';
import { SERVICO } from '../src/motor/nacoes.ts';
import { anoDaPeca, desdeQuando, doTempo, falarComoNaEpoca, HOJE } from '../src/motor/tempo.ts';
import { avancarAno, escolher, nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();

describe('Cada coisa tem o seu ano', () => {
  it('o que toda vida tem cabe em qualquer época: a palavra nova troca de nome, e a cena fica', () => {
    // Uma lista de datas nova ("mensagem" só desde 1998, "crachá" só desde 1960) escondeu 160 cenas de quem nasce antes
    // de hoje, e ninguém nascido em 1940 namorava. A data nova pede a troca que diz a mesma coisa na época.
    const DE_TODA_VIDA = ['namoro', 'casamento', 'filho', 'formatura', 'demissao', 'reconciliacao', 'pai_ausente_volta',
      'padrinho_casamento', 'testamento', 'separacao_dos_pais', 'briga_em_casa', 'ligar_amigo', 'hora_extra', 'luto', 'a_conversa_que_faltava'];
    for (const ano of [1900, 1925, 1945, 1965, 1985, 2005]) {
      const v = doTempo(c, ano);
      expect(DE_TODA_VIDA.filter((id) => anoDaPeca(v.porId.get(id)!) > ano), `em ${ano}`).toEqual([]);
    }
  });
  it('quem nasce em qualquer época namora', () => {
    for (const ano of [1880, 1910, 1940, 1970, 2026]) {
      let amaram = 0;
      for (let i = 0; i < 20; i++) {
        const e = nascer(c, { semente: 977 * (i + 1), ano });
        while (e.vivo && e.idade < 45 && !e.entidades['amor']) {
          const p = e.pendente;
          if (p) escolher(e, c, p.opcoes.findIndex((o) => o.disponivel));
          else avancarAno(e, c);
        }
        if (e.entidades['amor']) amaram++;
      }
      expect(amaram, `nascidos em ${ano}`).toBeGreaterThan(8);
    }
  });
  it('a continuação de um dia da história pode acontecer no ano dela', () => {
    // O que veio depois do 13 de maio falava em "carona", palavra de 1925: a cena sumia da fila, e ninguém nunca a viu.
    const nunca: string[] = [];
    for (const s of c.storylets) {
      if (!s.epoca) continue;
      for (const [, evento, , ate] of JSON.stringify(s).matchAll(/"evento":"([^"]+)","em":\[(\d+),(\d+)\]/g)) {
        const depois = c.porId.get(evento!);
        if (depois && anoDaPeca(depois) > s.epoca[1] + Number(ate)) nunca.push(`${s.id} -> ${evento}`);
      }
    }
    expect(nunca).toEqual([]);
  });
  it('quem nasce antes de hoje não lê nada que ainda não existia, e o estado continua íntegro', () => {
    for (const ano of [1822, 1872, 1900, 1940, 1970, 1990]) {
      for (const [i, estrategia] of (['primeira', 'cautelosa', 'arriscada', 'aleatoria'] as const).entries()) {
        const { e } = jogar(c, estrategia, 7 * ano + i, undefined, undefined, undefined, ano);
        expect(foraDoTempo(e, c)).toEqual([]);
        expect(conferirEstado(e)).toEqual([]);
      }
    }
  });
  it('o que as gerências, os conselhos e as licitações contam também fala do jeito do ano', () => {
    for (let ano = 1880; ano < 2026; ano += 1) {
      const e = nascer(c, { semente: 3, ano: 1880 });
      e.ano = ano;
      const desde = e.historico.length;
      for (const { leva, falta } of Object.values(SERVICO)) for (const texto of [`A gerência de lá ampliou o serviço de ${leva}.`, `O conselho regional entrou lá com ${leva}.`, `A empresa passou a oferecer ${leva} lá.`, `A empresa levou ${leva} ao resto do país.`, `Falta ${falta}.`]) e.historico.push({ ...e.historico[0]!, id: e.historico.length, texto });
      for (const texto of [...Object.values(GOVERNO_E_IMIGRANTE), ...Object.values(NOTICIA_DA_FASE)]) e.historico.push({ ...e.historico[0]!, id: e.historico.length, texto });
      falarComoNaEpoca(e, c, desde);
      for (const h of e.historico.slice(desde)) expect(desdeQuando(c.mundo.inventos, h.texto).ano, `${ano}: ${h.texto}`).toBeLessThanOrEqual(ano);
    }
  });

  it('o casal de 1850 não janta olhando o celular nem espera o sinal abrir (o que a lista não conhecia)', () => {
    // A lei só barra o que está na lista: estas passavam por não estarem nela (o namoro que esfria, relatado em 1854).
    const MODERNO = /celular|o sinal abriu|contas? de luz|fi(?:m|ns) de semana|ligou para|ligar para|ligaç(?:ão|ões)|joinha|crachá|mensage(?:m|ns)|táxi|lanchonete|cartão foi recusado/i;
    for (const ano of [1830, 1850, 1900]) {
      const antigo = doTempo(c, ano);
      for (const s of [...antigo.storylets, ...antigo.linhas]) {
        if (anoDaPeca(s) > ano) continue;
        const achou = MODERNO.exec(JSON.stringify(s));
        expect(achou?.[0], `${ano}: ${'id' in s ? s.id : s.texto}`).toBeUndefined();
      }
    }
    const esfria = doTempo(c, 1850).porId.get('namoro_esfriou')!;
    expect(anoDaPeca(esfria)).toBeLessThanOrEqual(1850);
    expect(JSON.stringify(esfria)).toContain('Num domingo de chuva');
  });
  it('de hoje em diante, o mundo é o próprio conteúdo: a lei não mexe em quem nasce agora', () => {
    expect(doTempo(c, HOJE)).toBe(c);
    expect(doTempo(doTempo(c, 1950), HOJE)).toBe(c);
    expect(doTempo(c, 1950)).toBe(doTempo(c, 1950));
  });
  it('as listas perdem o que não existe, e o que sobra fala do jeito da época', () => {
    const antigo = doTempo(c, 1945);
    const nomes = antigo.mundo.cidades.map((x) => x.nome);
    expect(nomes).not.toContain('Brasília');
    expect(nomes).toContain('Salvador');
    expect(antigo.mundo.carreiras.some((x) => x.id === 'motorista_app' || x.id === 'influenciador')).toBe(false);
    expect(antigo.setores.get('cultura')!.nome).toBe('cultura e rádio');
    expect(doTempo(c, 1965).mundo.cidades.some((x) => x.nome === 'Brasília')).toBe(true);
    expect(desdeQuando(c.mundo.inventos, 'mandou um Pix').ano).toBe(2020);
  });
  it('a ordem que não cabe no ano diz por quê, e a ficha tem o que fazer em qualquer época', () => {
    const e = nascer(c, { semente: 3, ano: 1940 });
    e.idade = 30;
    e.ano = 1970;
    e.entidades['eu']!.n['dinheiro'] = 1e6;
    expect(motivoParaNaoOperar(e, c, { tipo: 'horizonte', acao: 'estudar', id: 'iris' } as never)).toMatch(/não existe em 1970/);
    // Mandar no conselho não tem idade: em 1960, 75%, Crescer e Convidar não faziam nada (o dono, 28/12, I-315).
    for (const op of [{ acao: 'controle', meta: 75 }, { acao: 'prioridade', via: 'crescer' }, { acao: 'cadeira', pasta: 'auditoria' }, { acao: 'lote' }, { acao: 'uniao' }])
      expect(motivoParaNaoOperar(e, c, { tipo: 'horizonte', ...op } as never) ?? '', op.acao).not.toMatch(/não existe em/);
    expect(acoesDisponiveis(e, c).length).toBeGreaterThanOrEqual(5);
    expect(eraDe(e, c).id).toBe('chamines');
  });
  it('a época muda no ano dela, uma vez, com a notícia', () => {
    const e = nascer(c, { semente: 11, ano: 1980 });
    while (e.vivo && e.ano < 2012) {
      if (e.pendente) escolher(e, c, e.pendente.opcoes.findIndex((o) => o.disponivel));
      else avancarAno(e, c);
    }
    expect(e.historico.filter((h) => h.ref?.startsWith('era:')).map((h) => [h.ref, h.ano])).toEqual([['era:botoes', 1990], ['era:telas', 2010]]);
  });
});

describe('a pesquisa cabe na época (I-436)', () => {
  it('em 2010 ninguém pesquisa o que ainda não tinha nome, e a linha já começada segue', async () => {
    const { carregarConteudo } = await import('../scripts/disco.ts');
    const { nascer } = await import('../src/motor/vida.ts');
    const { cabeNaEpoca, filaDaCiencia } = await import('../src/motor/ciencia.ts');
    const { anoDaPeca } = await import('../src/motor/tempo.ts');
    const c = carregarConteudo();
    const e = nascer(c, { semente: 4, ano: 1970 });
    e.ano = 2010;
    const novas = c.frentes.areas.flatMap((a) => a.linhas.flatMap((l, i) => (anoDaPeca(l) > 2010 ? [{ a: a.id, i }] : [])));
    expect(novas.length).toBeGreaterThan(0);
    const fila = filaDaCiencia(e, c).fila;
    expect(fila.length).toBeGreaterThan(50);
    for (const n of novas) expect(fila.some((p) => p.a === n.a && p.i === n.i)).toBe(false);
    const x = novas[0]!;
    e.entidades['pais']!.n[`fr_pq_${x.a}_${x.i}`] = 3;
    expect(cabeNaEpoca(e, c, x.a as never, x.i)).toBe(true);
    delete e.entidades['pais']!.n[`fr_pq_${x.a}_${x.i}`];
    e.ano = 2030;
    expect(cabeNaEpoca(e, c, x.a as never, x.i)).toBe(true);
  });
});

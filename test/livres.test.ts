import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { LUGARES } from '../src/arte/lugares.ts';
import { motivoParaNaoOperar, operar } from '../src/motor/carteira.ts';
import { JEITOS_LIVRES, PALCOS } from '../src/motor/constantes.ts';
import { LIVRES_POR_ANO, jogadasDe, livreRecente, livresDe, livresNoAno, motivoParaNaoOperarJogada } from '../src/motor/fortuna.ts';
import { decidir, decidirDinheiro } from '../src/motor/robos.ts';
import { criarRng } from '../src/motor/rng.ts';
import type { EstadoVida } from '../src/motor/tipos.ts';
import { avancarAno, escolher, nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();
const livres = c.jogadas.filter((s) => s.livre);

/** Uma vida até a idade, sem nenhuma ação livre (a estratégia "primeira" não mexe na folha). */
function ate(semente: number, idade: number): EstadoVida {
  const e = nascer(c, { semente, ano: 2026 });
  const r = criarRng(semente);
  while (e.vivo && e.idade < idade) {
    avancarAno(e, c);
    while (e.vivo && e.pendente) escolher(e, c, decidir('primeira', e, c, r));
  }
  return e;
}

/** As cenas que uma ação agenda, em qualquer desfecho. */
function agendadasPor(id: string): string[] {
  const s = c.porId.get(id)!;
  return (s.escolhas ?? []).flatMap((x) => [x.efeitos, x.resultado?.efeitos, x.sucesso?.efeitos, x.fracasso?.efeitos].flatMap((ef) => (ef?.agendar ?? []).map((g) => g.evento)));
}

describe('dar na telha: as ações que quem joga começa quando quiser (Carne e Osso, etapa 4)', () => {
  it('são 80, com pelo menos 20 erradas, 20 arriscadas e 20 engraçadas', () => {
    expect(livres.length).toBe(80);
    for (const jeito of JEITOS_LIVRES) expect(livres.filter((s) => s.livre === jeito).length, jeito).toBeGreaterThanOrEqual(20);
  });

  it('cada uma tem uma consequência só dela, anos depois, que diz no texto de onde veio', () => {
    const dona = new Map<string, string>();
    for (const s of livres)
      for (const id of agendadasPor(s.id)) {
        // A ação também pode agendar o que já existia (o mandado, a intimação): a consequência dela é a do mesmo arquivo.
        if (c.arquivoDe.get(id) !== c.arquivoDe.get(s.id)) continue;
        expect(dona.get(id) ?? s.id, `${id} é consequência de duas ações`).toBe(s.id);
        dona.set(id, s.id);
      }
    // As oitenta ações, cada uma com a sua volta. A carta para a pessoa errada tem duas (a de quem a guardou e a de quem a recebeu por engano), e o papagaio também: a do palavrão e a do telefone.
    expect(new Set(dona.values()).size).toBe(80);
    expect([...dona].filter(([, acao]) => acao === 'carta_para_a_pessoa_errada').map(([id]) => id).sort()).toEqual(['a_carta_entregue_errado', 'quem_guardou_a_carta']);
    expect([...dona].filter(([, acao]) => acao === 'palavrao_no_papagaio').map(([id]) => id).sort()).toEqual(['o_papagaio_atende', 'o_papagaio_fala_na_visita']);
    expect(dona.size).toBe(82);
    for (const [id] of dona) {
      const volta = c.porId.get(id)!;
      expect(volta.apenasAgendado, id).toBe(true);
      // A cena fala no passado de quem fez: "aquele", "aquela", "você" com o que foi feito.
      expect(volta.texto, id).toMatch(/aquel[ea]|você|seu|sua/i);
      expect(volta.texto.length, id).toBeGreaterThan(80);
    }
  });

  it('toda ação mostra efeito na hora em cada opção, e nenhuma fica fora da lista por ser cara', () => {
    for (const s of livres) {
      const escolhas = s.escolhas ?? [];
      expect(escolhas.length, s.id).toBeGreaterThanOrEqual(2);
      for (const x of escolhas) {
        const ef = { ...x.efeitos, ...x.resultado?.efeitos, ...x.sucesso?.efeitos };
        expect(Object.keys(ef).filter((k) => k !== 'agendar').length, `${s.id} › ${x.texto}`).toBeGreaterThan(0);
      }
    }
  });

  it('não entram na lista das jogadas de fortuna, e aparecem conforme a idade', () => {
    const crianca = ate(11, 9);
    const adulta = ate(11, 30);
    expect(jogadasDe(adulta, c).some((j) => j.s.livre)).toBe(false);
    const daCrianca = livresDe(crianca, c).map((j) => j.s.id);
    const daAdulta = livresDe(adulta, c).map((j) => j.s.id);
    expect(daCrianca.length).toBeGreaterThan(3);
    expect(daAdulta.length).toBeGreaterThan(daCrianca.length);
    expect(daCrianca).not.toContain('beber_e_dirigir');
    expect(daCrianca).not.toContain('pular_a_cerca');
  });

  it('o ano aguenta três; a quarta é recusada com o motivo, e o ano seguinte abre de novo', () => {
    const e = ate(17, 30);
    for (let k = 0; k < LIVRES_POR_ANO; k++) {
      const j = livresDe(e, c).find((x) => x.opcoes.some((o) => !o.motivo))!;
      const escolha = j.opcoes.findIndex((o) => !o.motivo);
      const entrada = operar(e, c, { tipo: 'jogada', id: j.s.id, escolha });
      expect(livreRecente(e, c)?.id).toBe(entrada.id);
    }
    expect(livresNoAno(e, c)).toBe(LIVRES_POR_ANO);
    const outra = livresDe(e, c)[0]!;
    expect(motivoParaNaoOperarJogada(e, c, { tipo: 'jogada', id: outra.s.id, escolha: 0 })).toMatch(/aprontou/);
    avancarAno(e, c);
    expect(livresNoAno(e, c)).toBe(0);
    expect(livreRecente(e, c)).toBeNull();
  });

  it('a consequência chega mesmo: quem faz, anos depois lê a cena que só aquela ação agenda', () => {
    let chegaram = 0;
    for (let semente = 40; semente < 52; semente++) {
      const e = ate(semente, 25);
      if (!e.vivo) continue;
      const j = livresDe(e, c).find((x) => x.s.id === 'plantar_uma_arvore' || x.s.id === 'capsula_do_tempo' || x.s.id === 'pedir_aumento');
      if (!j) continue;
      const escolha = (j.s.escolhas ?? []).findIndex((x, i) => !j.opcoes[i]?.motivo && JSON.stringify(x).includes('agendar'));
      if (escolha < 0) continue;
      operar(e, c, { tipo: 'jogada', id: j.s.id, escolha });
      const esperada = new Set(agendadasPor(j.s.id));
      const r = criarRng(semente);
      let veio = false;
      for (let k = 0; k < 30 && e.vivo && !veio; k++) {
        avancarAno(e, c);
        while (e.vivo && e.pendente) {
          if (esperada.has(e.pendente.storylet)) veio = true;
          escolher(e, c, decidir('primeira', e, c, r));
        }
      }
      if (veio) chegaram++;
    }
    expect(chegaram).toBeGreaterThanOrEqual(6);
  });

  it('os robôs também dão na telha, e a mesma semente dá a mesma vida', () => {
    const viver = (semente: number): string => {
      const e = nascer(c, { semente, ano: 2026 });
      const r = criarRng(semente);
      while (e.vivo && e.idade < 60) {
        for (const op of decidirDinheiro('arriscada', e, c, r)) if (!motivoParaNaoOperar(e, c, op)) operar(e, c, op);
        while (e.vivo && e.pendente) escolher(e, c, decidir('arriscada', e, c, r));
        if (!e.vivo) break;
        avancarAno(e, c);
        while (e.vivo && e.pendente) escolher(e, c, decidir('arriscada', e, c, r));
      }
      return e.historico.filter((h) => h.ref?.startsWith('jogada:') && c.porId.get(h.ref.slice(7))?.livre).map((h) => `${h.idade}:${h.ref}`).join(' ');
    };
    const feitas = [3, 4, 5, 6, 7, 8].map(viver);
    expect(feitas.filter((x) => x.length > 0).length).toBeGreaterThanOrEqual(3);
    expect(viver(5)).toBe(feitas[2]);
  });

  it('todo palco que o conteúdo pode pedir tem desenho', () => {
    const desenhados = new Set([...Object.keys(LUGARES), 'casa', 'rua', 'trabalho']);
    for (const p of PALCOS) expect(desenhados.has(p), p).toBe(true);
    for (const s of c.storylets) if (s.palco) expect(PALCOS).toContain(s.palco);
  });
});

import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { motivoParaNaoOperar, operar } from '../src/motor/carteira.ts';
import { conferirEstado } from '../src/motor/invariantes.ts';
import { esperasDe } from '../src/motor/prazos.ts';
import { apresentarStorylet } from '../src/motor/storylets.ts';
import type { EstadoVida } from '../src/motor/tipos.ts';
import { resumirVida } from '../src/motor/virada.ts';
import { avancarAno, escolher, nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();
const comEspera = c.storylets.flatMap((s) => (s.escolhas ?? []).flatMap((x, i) => (x.espera ? [{ s, i, espera: x.espera }] : [])));

/** Aos 40, com o convite do presidente na mesa e um tempo pedido. */
function pedindoTempo(): EstadoVida {
  const e = nascer(c, { semente: 11, ano: 2026 });
  e.idade = 40;
  e.ano = e.anoNascimento + 40;
  e.entidades['eu']!.n['influencia'] = 70;
  const { s, i } = comEspera.find((x) => x.s.id === 'convite_para_ministro')!;
  apresentarStorylet(e, s, undefined, 'diretor', []);
  escolher(e, c, i);
  return e;
}

describe('a decisão grande tem prazo (I-294, Kairós)', () => {
  it('quem pede um tempo pode responder depois, uma vez, e a resposta aponta o pedido', () => {
    const e = pedindoTempo();
    const [x] = esperasDe(e, c);
    expect(x).toMatchObject({ evento: 'convite_para_ministro', ano: e.ano + 1 });
    operar(e, c, { tipo: 'responder', evento: 'convite_para_ministro' });
    expect(esperasDe(e, c)).toEqual([]);
    expect(e.pendente!.causas).toContain(x!.item.origem);
    expect(e.pendente!.opcoes.at(-1)).toMatchObject({ disponivel: false, motivo: 'você já pediu um tempo' });
    escolher(e, c, 0);
    expect(e.entidades['eu']!.q['ex_ministro']).toBeDefined();
    expect(motivoParaNaoOperar(e, c, { tipo: 'responder', evento: 'convite_para_ministro' })).not.toBeNull();
    expect(conferirEstado(e, c)).toEqual([]);
  });

  it('sem resposta até o prazo, a vida responde, e a causa é o tempo pedido', () => {
    const e = pedindoTempo();
    const pedido = esperasDe(e, c)[0]!.item.origem;
    for (let i = 0; i < 6 && e.vivo && !e.historico.some((h) => h.ref === 'o_ministro_que_nao_foi'); i++) {
      avancarAno(e, c);
      while (e.pendente) escolher(e, c, e.pendente.opcoes.findIndex((o) => o.disponivel));
    }
    const fim = e.historico.find((h) => h.ref === 'o_ministro_que_nao_foi')!;
    expect(fim.causas).toContain(pedido);
    expect(esperasDe(e, c)).toEqual([]);
  });

  it('Átropos: o cartão da vida conta a pergunta aberta na morte e os anos sem se falar', () => {
    const e = pedindoTempo();
    expect(resumirVida(e, c).ficou).toEqual([]);
    e.vivo = false;
    e.entidades['mae']!.n['sem_contato'] = 14;
    const { ficou } = resumirVida(e, c);
    expect(ficou[0]).toBe('ficou devendo uma resposta sobre o convite para o ministério');
    expect(ficou[1]).toMatch(/^passou 14 anos sem falar com sua mãe/);
  });

  it('todo pedido de tempo diz o assunto e tem um silêncio escrito', () => {
    expect(comEspera.length).toBeGreaterThanOrEqual(6);
    for (const { espera } of comEspera) expect(c.porId.get(espera.silencio)!.escolhas, espera.silencio).toBeUndefined();
  });
});

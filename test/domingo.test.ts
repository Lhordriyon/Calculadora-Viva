/** O domingo que ninguém vende (1.115, I-561): o prazer não depende do dinheiro, e o combinado acaba sem culpa. */
import { describe, expect, it } from 'vitest';
import { conteudo as c } from '../src/conteudo.ts';
import { anoDoDomingo, domingoQueFica } from '../src/motor/domingo.ts';
import { pessoaDoTrabalho } from '../src/motor/familia.ts';
import { apresentarStorylet } from '../src/motor/storylets.ts';
import type { Entidade, EstadoVida } from '../src/motor/tipos.ts';
import { escolher, nascer } from '../src/motor/vida.ts';

function comDomingo(como = 'Guardar todo', faixa?: 'aceita' | 'recusa'): EstadoVida {
  const e = nascer(c, { semente: 5, ano: 2026 });
  e.idade = 40;
  e.ano += 40;
  e.agenda = [];
  Object.assign(e.entidades['eu']!.n, { renda: 60_000, custo: 30_000, felicidade: 50 });
  for (const id of Object.keys(e.entidades)) if (/^(irmao|filho|amor|amigo)/.test(id)) delete e.entidades[id];
  const amigo: Entidade = { ...pessoaDoTrabalho(e, c, 'colega', 'padeiro'), id: 'amigo', nome: 'Caio' };
  amigo.nascimento = e.ano - 40;
  amigo.t['traco'] = 'trabalhador';
  Object.assign(amigo.n, { vinculo: 70, confianca: 10, magoa: 0 });
  e.entidades['amigo'] = amigo;
  responder(e, 'o_domingo_livre', como, 'amigo');
  if (faixa) responder(e, 'o_patrocinio_do_domingo', faixa === 'aceita' ? 'Aceitar' : 'Dizer');
  return e;
}
function responder(e: EstadoVida, id: string, comeco: string, ator?: string): string {
  apresentarStorylet(e, c.porId.get(id)!, ator, 'diretor', [], undefined, c);
  const i = e.pendente!.opcoes.findIndex((o) => o.texto.startsWith(comeco));
  escolher(e, c, i);
  return e.historico.findLast((h) => h.ref === id)!.resultado ?? '';
}
/** Um ano de domingos com a sorte dada: quanto a felicidade andou. */
function passar(e: EstadoVida, sorte = 0.99): number {
  e.ano++;
  e.idade++;
  const antes = e.entidades['eu']!.n['felicidade']!;
  anoDoDomingo(e, c, () => sorte);
  return Math.round((e.entidades['eu']!.n['felicidade']! - antes) * 100) / 100;
}
const eu = (e: EstadoVida): Entidade => e.entidades['eu']!;

describe('o domingo que ninguém vende', () => {
  it('guarda o dia para o que a pessoa chamou, ou para descansar, e diz quem veio', () => {
    const e = comDomingo();
    expect(eu(e).t['domingo']).toBe('esporte');
    expect(e.entidades['amigo']!.q['no_domingo']).toBeDefined();
    expect(e.historico.findLast((h) => h.ref === 'o_domingo_livre')!.resultado).toContain('Caio');
    expect(eu(comDomingo('Guardar o domingo, mas')).t['domingo']).toBe('descanso');
    expect(eu(comDomingo('Deixar')).q['guarda_o_domingo']).toBeUndefined();
  });

  it('recusar o patrocínio não tira o prazer; a faixa é que tira', () => {
    const [sem, recusou, aceitou] = [comDomingo(), comDomingo('Guardar todo', 'recusa'), comDomingo('Guardar todo', 'aceita')];
    const bem = passar(sem);
    expect(bem).toBeGreaterThan(0);
    expect(passar(recusou)).toBe(bem);
    expect(passar(aceitou)).toBeLessThan(bem);
  });

  it('vira tradição quando outra pessoa chama, e só então passa a quem herda', () => {
    const e = comDomingo();
    for (let i = 0; i < 2; i++) passar(e);
    e.agenda = [];
    passar(e, 0.2);
    expect(e.agenda.map((a) => [a.evento, a.ator])).toContainEqual(['quem_chamou_foi_outro', 'amigo']);
    expect(domingoQueFica(e, e.entidades['amigo'])).toBeUndefined();
    responder(e, 'quem_chamou_foi_outro', 'Ir', 'amigo');
    expect(domingoQueFica(e, e.entidades['amigo'])).toBe('esporte');
    expect(domingoQueFica(e, e.entidades['mae'])).toBeUndefined();
  });

  it('se a única pessoa sai, o combinado acaba sem culpa', () => {
    // Quem parou de vir avisa, e encerrar não custa nada.
    const e = comDomingo();
    expect(passar(e, 0)).toBe(0);
    expect(e.agenda.map((a) => a.evento)).toEqual(['o_ultimo_que_vinha']);
    const [feliz, magoa] = [eu(e).n['felicidade'], e.entidades['amigo']!.n['magoa']];
    responder(e, 'o_ultimo_que_vinha', 'Tirar', 'amigo');
    expect(eu(e).q['guarda_o_domingo']).toBeUndefined();
    expect(eu(e).n['felicidade']).toBeGreaterThanOrEqual(feliz!);
    expect(e.entidades['amigo']!.n['magoa']).toBe(magoa);
    // Quem foi embora ou morreu leva o combinado: nem pergunta, nem cobrança.
    const f = comDomingo();
    f.entidades['amigo']!.q['mora_longe'] = { v: 1, ano: f.ano, idade: f.idade, causa: null };
    expect(passar(f)).toBe(0);
    expect(eu(f).q['guarda_o_domingo']).toBeUndefined();
    expect(f.agenda).toEqual([]);
  });

  it('quem continua sem companhia ainda tem o domingo', () => {
    const e = comDomingo();
    passar(e, 0);
    responder(e, 'o_ultimo_que_vinha', 'Continuar', 'amigo');
    e.agenda = [];
    expect(passar(e)).toBeGreaterThan(0);
    expect(e.agenda).toEqual([]);
  });
});

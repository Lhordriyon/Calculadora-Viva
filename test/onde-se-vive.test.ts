/** O país, a cidade e a família de quem se mudou (I-319): os erros que o dono achou na 1.104. */
import { describe, expect, it } from 'vitest';
import { conteudo as c } from '../src/conteudo.ts';
import { operar } from '../src/motor/carteira.ts';
import { novaEntidade } from '../src/motor/pessoas.ts';
import { pessoaDoTrabalho, regrasDosPersonagens } from '../src/motor/familia.ts';
import { cidadesDaNacao, moraFora, nacaoDaCidade } from '../src/motor/fora.ts';
import { continuarComoHerdeiro } from '../src/motor/herdeiro.ts';
import { momentoOndeVive, paisDeLa } from '../src/motor/la-fora.ts';
import { ganhar } from '../src/motor/livro.ts';
import { cidadeDeQuemMoraLonge, previaDaMudanca } from '../src/motor/mudanca.ts';
import { governoDe } from '../src/motor/nacoes.ts';
import { momentoDoPais } from '../src/motor/pais.ts';
import { resumirVida } from '../src/motor/virada.ts';
import type { EstadoVida } from '../src/motor/tipos.ts';
import { nascer } from '../src/motor/vida.ts';

const EUA = c.frentes.nacoes.find((d) => d.iso === 'USA')!;
/** Alguém de Recife, com dois filhos e um irmão, dinheiro e a cidadania de lá (o visto não entra na conta). */
function comFamilia(filhos: number[], semente = 5): EstadoVida {
  const e = nascer(c, { semente, ano: 2026, origem: { cidade: 'Recife' } });
  e.idade = 45;
  e.ano += 45;
  const eu = e.entidades['eu']!;
  Object.assign(eu.n, { dinheiro: 3_000_000, renda: 60_000, custo: 30_000, divida: 0, saude: 80 });
  eu.t['cidadania'] = EUA.id;
  for (const q of ['namoro', 'casado', 'servidor', 'mora_com_pais', 'aposentado']) delete eu.q[q];
  ganhar(e, [], 'eu', 'independente', null);
  for (const id of ['irmao', 'irmao2', 'irmao3']) delete e.entidades[id];
  filhos.forEach((idade, i) => {
    const id = i === 0 ? 'filho' : `filho${i + 1}`;
    const en = novaEntidade({ id, tipo: 'pessoa', nome: `Filho ${i}`, genero: 'm', nascimento: e.ano - idade, vivo: true });
    Object.assign(en.n, { vinculo: 70, saude: 80 });
    en.t['traco'] = c.mundo.tracos[0]!.id;
    e.entidades[id] = en;
  });
  return e;
}
const ir = (e: EstadoVida, cidade: string) => operar(e, c, { tipo: 'mudar_cidade', cidade });
const morrer = (e: EstadoVida): EstadoVida => {
  e.vivo = false;
  e.morte = { causa: 'de velhice', idade: e.idade, ano: e.ano } as never;
  return e;
};

describe('as cidades de fora', () => {
  it('nenhuma cidade se repete, e cada uma leva ao próprio país', () => {
    const todas = c.frentes.nacoes.flatMap((d) => cidadesDaNacao(d).map((x) => x.nome));
    expect(new Set(todas).size).toBe(todas.length);
    for (const x of c.mundo.cidades) expect(todas).not.toContain(x.nome);
    for (const d of c.frentes.nacoes) for (const x of cidadesDaNacao(d)) expect(nacaoDaCidade(c, x.nome)?.id).toBe(d.id);
  });

  it('mudar de cidade no mesmo país não pede visto de novo nem apaga o que já se construiu lá', () => {
    const e = comFamilia([]);
    ir(e, 'Boston');
    const eu = e.entidades['eu']!;
    for (const m of ['lingua_de_la', 'papeis_em_dia', 'reconhecido_la']) ganhar(e, [], 'eu', m, null);
    const chegou = eu.q['mora_fora']!.ano;
    e.ano += 5;
    e.idade += 5;
    e.agenda = [];
    const p = previaDaMudanca(e, c, 'Orlando')!;
    expect(p.visto).toBeUndefined();
    expect(p.precoDoVisto).toBe(0);
    expect(p.preco).toBeLessThan(previaDaMudanca(e, c, 'Toronto')!.preco);
    ir(e, 'Orlando');
    expect(e.entidades['lugar']!.nome).toBe('Orlando');
    expect(eu.q['mora_fora']!.ano).toBe(chegou);
    for (const m of ['lingua_de_la', 'papeis_em_dia', 'reconhecido_la']) expect(eu.q[m], m).toBeDefined();
    expect(e.agenda.some((a) => a.evento === 'o_primeiro_inverno')).toBe(false);
  });
});

describe('o país onde se vive', () => {
  it('no Brasil, nenhum; fora, o de lá, com números que não são os do Brasil', () => {
    const e = comFamilia([]);
    expect(paisDeLa(e, c)).toBeNull();
    expect(momentoOndeVive(e, c)).toEqual(momentoDoPais(e));
    ir(e, 'Boston');
    const la = paisDeLa(e, c)!;
    expect(la.d.id).toBe(EUA.id);
    expect(la.pib).not.toBe(e.entidades['pais']!.n['pib']);
    expect(la.porPessoa).toBeGreaterThan(5 * (e.entidades['pais']!.n['pib']! / e.entidades['pais']!.n['populacao']!));
    // A recessão do Brasil não é a de lá.
    const antes = momentoOndeVive(e, c);
    e.entidades['pais']!.n['crescimento'] = -6;
    e.entidades['pais']!.n['desemprego'] = 22;
    expect(momentoOndeVive(e, c)).toEqual(antes);
  });

  it('ler o país não gasta o sorteio, e o governo dele é o mesmo para quem herda', () => {
    const e = comFamilia([10]);
    ir(e, 'Boston');
    const rng = JSON.stringify(e.rng);
    const governos = Array.from({ length: 30 }, (_, i) => governoDe(e, EUA, e.ano + i));
    paisDeLa(e, c);
    expect(JSON.stringify(e.rng)).toBe(rng);
    e.ano += 20;
    const n = continuarComoHerdeiro(morrer(e), c)!;
    expect(Array.from({ length: 10 }, (_, i) => governoDe(n, EUA, n.ano + i))).toEqual(governos.slice(20));
  });
});

describe('quem herda continua onde morava', () => {
  it('a mudança diz quem foi e quem ficou', () => {
    const e = comFamilia([24, 9]);
    ir(e, 'Boston');
    const texto = e.historico.at(-1)!.texto;
    expect(texto).toContain('Filho 1 foi junto.');
    expect(texto).toContain('Filho 0 ficou em Recife');
  });

  it('o filho que ficou no Brasil abre a vida no Brasil, e o que foi levado, lá, sabendo desde quando', () => {
    const ficou = comFamilia([24]);
    ir(ficou, 'Boston');
    ficou.ano += 9;
    const cartao = resumirVida(morrer(ficou), c);
    expect(cartao.herdeiro!.onde).toBe('Recife');
    const a = continuarComoHerdeiro(ficou, c)!;
    expect(moraFora(a)).toBe(false);
    expect(a.entidades['lugar']!.nome).toBe('Recife');
    expect(a.historico[0]!.texto).toContain('Você mora em Recife');

    const foi = comFamilia([9]);
    ir(foi, 'Boston');
    foi.ano += 20;
    const b = continuarComoHerdeiro(morrer(foi), c)!;
    expect(b.entidades['lugar']!.nome).toBe('Boston');
    expect(b.historico[0]!.texto).toMatch(/Você mora em Boston, nos Estados Unidos, para onde a família foi em \d+, quando você tinha 9 anos/);
  });

  it('o adolescente que não se dá com você fica, se tem com quem', () => {
    const e = comFamilia([16]);
    e.entidades['filho']!.n['vinculo'] = 20;
    const mae = e.entidades['mae']!;
    Object.assign(mae, { vivo: true });
    delete mae.q['ausente'];
    for (const id of ['ex', 'ex2', 'ex3']) delete e.entidades[id];
    expect(previaDaMudanca(e, c, 'Boston')!.naoVao).toEqual([{ quem: 'filho', com: 'mae' }]);
    ir(e, 'Boston');
    expect(e.entidades['filho']!.q['mora_longe']).toBeDefined();
    expect(e.entidades['filho']!.t['cidade']).toBe('Recife');
  });

  it('o sobrinho herda na cidade do pai dele, e não na de quem morreu', () => {
    const e = comFamilia([]);
    const irmao = novaEntidade({ id: 'irmao', tipo: 'pessoa', nome: 'Rui', genero: 'm', nascimento: e.ano - 44, vivo: true });
    Object.assign(irmao.n, { vinculo: 60, filhos: 1, saude: 80 });
    irmao.q['pai_mae'] = { v: 1, ano: e.ano - 20, idade: 25, causa: null };
    e.entidades['irmao'] = irmao;
    ir(e, 'Boston');
    e.ano += 10;
    const n = continuarComoHerdeiro(morrer(e), c);
    expect(n).not.toBeNull();
    expect(n!.entidades['lugar']!.nome).toBe('Recife');
    expect(moraFora(n!)).toBe(false);
  });

  it('o filho adulto que cresceu no Brasil pode voltar, e a notícia diz para onde', () => {
    let voltou = 0;
    for (let s = 1; s <= 12 && voltou === 0; s++) {
      const e = comFamilia([15], s);
      ir(e, 'Boston');
      for (let a = 0; a < 25 && !e.entidades['filho']!.q['mora_longe']; a++) {
        e.ano++;
        e.idade++;
        regrasDosPersonagens(e, c, []);
      }
      const h = e.historico.find((x) => x.ref === 'regra:voltou_para_o_brasil');
      if (!h) continue;
      voltou++;
      expect(h.texto).toContain('Recife');
      expect(e.entidades['filho']!.t['cidade']).toBe('Recife');
    }
    expect(voltou).toBe(1);
  });

  it('no save antigo, quem mora longe sem cidade anotada tem sempre a mesma, e não a sua', () => {
    const e = comFamilia([30]);
    ganhar(e, [], 'filho', 'mora_longe', null);
    const cidade = cidadeDeQuemMoraLonge(e, c, e.entidades['filho']!);
    expect(cidade).not.toBe('Recife');
    expect(cidadeDeQuemMoraLonge(e, c, e.entidades['filho']!)).toBe(cidade);
  });
});

it('quem entra para trabalhar tem idade de trabalhar, mesmo que quem joga tenha 110', () => {
  const e = comFamilia([]);
  e.idade = 110;
  for (const papel of ['colega', 'chefe', 'gestor', 'rival']) for (let i = 0; i < 40; i++) {
    const idade = e.ano - pessoaDoTrabalho(e, c, papel, 'x').nascimento!;
    expect(idade, papel).toBeLessThan(67);
    expect(idade, papel).toBeGreaterThanOrEqual(18);
  }
});

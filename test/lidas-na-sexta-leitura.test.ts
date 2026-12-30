/** I-499: o que mais três gerações lidas inteiras mostraram, consertado na causa. */
import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { bensDe } from '../src/motor/campos.ts';
import { abrirConcorrente } from '../src/motor/concorrentes.ts';
import { atende } from '../src/motor/condicoes.ts';
import { semNomeDeGente } from '../src/motor/empresa.ts';
import { apresentarStorylet } from '../src/motor/storylets.ts';
import { ganhar } from '../src/motor/livro.ts';
import { avancarAno, escolher, nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();
const cena = (id: string) => c.porId.get(id)!;

/** Uma pessoa de 40 anos com o sonho do lugar e o dinheiro pedido na conta. */
function comSonho(dinheiro: number) {
  const e = nascer(c, { semente: 11, ano: 2026 });
  const eu = e.entidades['eu']!;
  e.idade = 40;
  e.ano = (eu.nascimento ?? 1986) + 40;
  eu.n['dinheiro'] = dinheiro;
  ganhar(e, [], 'eu', 'projeto_lugar_no_mundo', 0);
  apresentarStorylet(e, cena('o_lugar_que_voce_viu'), undefined, 'diretor', [], undefined, c);
  return e;
}

describe('a sexta leitura (I-499)', () => {
  it('quem tem o dinheiro compra o lugar na própria cena, e a escritura existe', () => {
    const e = comSonho(8_000_000);
    const textos = e.pendente!.opcoes.filter((o) => o.disponivel).map((o) => o.texto);
    expect(textos.some((t) => t.startsWith('Comprar'))).toBe(true);
    expect(textos.some((t) => t.startsWith('Apertar o cinto'))).toBe(false);
    escolher(e, c, 0);
    expect(bensDe(e).map((b) => b.t['item'])).toEqual(['sitio']);
    expect(e.entidades['eu']!.q['sitio']).toBeDefined();
    expect(e.entidades['eu']!.n['dinheiro']).toBeLessThanOrEqual(8_000_000 - 650_000);
  });

  it('quem não tem o dinheiro continua juntando', () => {
    const textos = comSonho(20_000).pendente!.opcoes.filter((o) => o.disponivel).map((o) => o.texto);
    expect(textos.some((t) => t.startsWith('Comprar'))).toBe(false);
    expect(textos.some((t) => t.startsWith('Apertar o cinto'))).toBe(true);
  });

  it('o preço da cena é o do catálogo', () => {
    expect(c.mundo.bens.find((b) => b.id === 'sitio')!.preco).toBe(650_000);
  });

  it('a fila do emprego não chega a quem herdou milhões', () => {
    const e = nascer(c, { semente: 11, ano: 2026 });
    const eu = e.entidades['eu']!;
    ganhar(e, [], 'pais', 'crise', 0);
    ganhar(e, [], 'pais', 'expansao', 0);
    eu.n['renda'] = 0;
    for (const id of ['fila_do_emprego', 'bico_na_expansao']) {
      eu.n['dinheiro'] = 1_000;
      expect(atende(cena(id).condicoes, e)).toBe(true);
      eu.n['dinheiro'] = 23_000_000;
      expect(atende(cena(id).condicoes, e)).toBe(false);
    }
  });

  it('a concorrente não leva nome de batismo: a dona dela chega depois', () => {
    expect(semNomeDeGente('Mercadinho d{o|a} {nome}', ['Mercadinho d{o|a} {nome}', 'Casa {sobrenome}'])).toBe('Casa {sobrenome}');
    const nomes = c.mundo.nomes.m;
    for (let semente = 1; semente <= 30; semente++) {
      const e = nascer(c, { semente, ano: 2026 });
      const x = abrirConcorrente(e, c, [], 'comercio', 50, null);
      expect(nomes.some((n) => new RegExp(`\\bdo ${n}\\b`).test(x!.nome)), x!.nome).toBe(false);
    }
  });

  it('as notícias dos planos não abrem com a mesma frase uma atrás da outra', () => {
    const aberturas = ['Fazia tempo que ', 'O plano de ', 'Todo mundo sabia que ', 'Havia anos que ', 'No Natal, ', 'De uns tempos para cá, ', ' cismou de ', ' passou uns anos tentando ', ' tinha jurado '];
    let perto = 0;
    let lidas = 0;
    for (let semente = 1; semente <= 12; semente++) {
      const e = nascer(c, { semente, ano: 2026 });
      while (e.vivo && e.idade < 70) {
        avancarAno(e, c);
        for (let i = 0; e.pendente && i < 10; i++) escolher(e, c, e.pendente.opcoes.findIndex((o) => o.disponivel));
      }
      const vistas = e.historico.filter((h) => !h.calada && /^regra:plano_(deu|nao)$/.test(h.ref ?? '')).map((h) => aberturas.find((a) => h.texto.includes(a)));
      vistas.forEach((a, i) => {
        if (!a) return;
        lidas++;
        if (vistas.slice(Math.max(0, i - 6), i).includes(a)) perto++;
      });
    }
    expect(lidas).toBeGreaterThan(20);
    expect(perto).toBe(0);
  });
});

describe('o ano sabático (I-499)', () => {
  it('acaba: um ano depois, a pergunta de voltar chega', () => {
    const e = nascer(c, { semente: 11, ano: 2026 });
    e.idade = 47;
    e.ano = (e.entidades['eu']!.nascimento ?? 2026) + 47;
    e.entidades['eu']!.n['renda'] = 75_000;
    apresentarStorylet(e, cena('demissao'), undefined, 'diretor', [], undefined, c);
    escolher(e, c, e.pendente!.opcoes.findIndex((o) => o.texto === 'Tirar um ano sabático'));
    expect(e.entidades['eu']!.n['renda']).toBe(0);
    expect(e.agenda.some((a) => a.evento === 'o_ano_sabatico_acabou' && a.ano === e.ano + 1)).toBe(true);
  });
});

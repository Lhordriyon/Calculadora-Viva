/** O que a oitava vida lida inteira mostrou (I-511): quem fica sem trabalho, o segredo que espera, o nome repetido, a empresa de outra época. */
import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { jogar } from '../scripts/tunel-vida.ts';
import { patrimonioTotal } from '../src/motor/campos.ts';
import { ganhar, perder } from '../src/motor/livro.ts';
import { maioresEmpresasDoPais } from '../src/motor/mundo-das-empresas.ts';
import { comVocacao, decidir, ESTRATEGIAS } from '../src/motor/robos.ts';
import { criarRng } from '../src/motor/rng.ts';
import { apresentarStorylet, opcoesDe } from '../src/motor/storylets.ts';
import type { EstadoVida } from '../src/motor/tipos.ts';
import { avancarAno, escolher, nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();
const comIdade = (semente: number, idade: number): EstadoVida => {
  const e = nascer(c, { semente, ano: 2026 });
  while (e.vivo && e.idade < idade) {
    avancarAno(e, c);
    while (e.vivo && e.pendente) escolher(e, c, e.pendente.opcoes.findIndex((o) => o.disponivel));
  }
  return e;
};

describe('quem está sem trabalho', () => {
  it('não passa dez anos parado sem que a vida pergunte', () => {
    let longas = 0;
    let adultas = 0;
    for (let s = 1; s <= 320; s++) {
      const e = nascer(c, { semente: s * 17, ano: 2026 });
      const r = criarRng(s);
      let seguidos = 0;
      let maior = 0;
      while (e.vivo && e.idade < 63) {
        avancarAno(e, c);
        const eu = e.entidades['eu']!;
        const parada = e.idade >= 22 && (eu.n['renda'] ?? 0) < 9000 && !eu.q['cursando'] && !eu.q['aposentado'] && !eu.q['concurseiro'] && !e.entidades['empresa'] && !eu.t['cargo'] && patrimonioTotal(e) < 250_000;
        seguidos = parada ? seguidos + 1 : 0;
        maior = Math.max(maior, seguidos);
        while (e.vivo && e.pendente) escolher(e, c, decidir(ESTRATEGIAS[s % 4]!, e, c, r));
      }
      if (e.idade < 40) continue;
      adultas++;
      if (maior >= 10) longas++;
    }
    // Trezentas vidas: em oitenta, uma vida a mais já passava do limite (medido em 630: 1,1%).
    expect(adultas).toBeGreaterThan(200);
    expect(longas / adultas).toBeLessThan(0.02);
  }, 180_000);

  it('com diploma, pode voltar à própria área', () => {
    const e = comIdade(5, 35);
    const eu = e.entidades['eu']!;
    const s = c.porId.get('desempregado')!;
    const textos = (): string[] => opcoesDe(e, s, undefined).filter((o) => !o.fora).map((o) => o.texto);
    perder(e, [], 'eu', 'formado');
    expect(textos().join()).not.toMatch(/sua área/);
    ganhar(e, [], 'eu', 'formado', null);
    eu.t['curso'] = 'direito';
    expect(textos()[0]).toMatch(/sua área/);
  });
});

describe('os nomes e as notícias', () => {
  it('ninguém nasce com o mesmo sobrenome duas vezes', () => {
    for (let s = 1; s <= 400; s++) {
      const nomes = nascer(c, { semente: s, ano: 2026 }).sobrenome.split(' ');
      expect(new Set(nomes).size, nomes.join(' ')).toBe(nomes.length);
    }
  });

  it('a doença do amigo não é notícia antes de a escola apresentar o amigo', () => {
    for (let s = 1; s <= 60; s++) {
      const e = comIdade(s * 13, 6);
      const conheceu = e.historico.find((h) => h.ref === 'primeiro_dia_escola')?.ano ?? Infinity;
      if (e.entidades['eu']!.q['amigo_de_infancia']) continue;
      expect(e.historico.filter((h) => h.ator === 'amigo' && !h.calada && h.tipo !== 'evento' && h.ano < conheceu).map((h) => h.texto)).toEqual([]);
    }
  });

  it('as maiores empresas são da época de quem nasceu, e as mesmas a vida inteira', () => {
    for (let s = 1; s <= 25; s++) {
      const e = nascer(c, { semente: s, ano: 1840 });
      const nomes = maioresEmpresasDoPais(e, c).map((x) => x.nome).sort();
      expect(nomes.join(), String(s)).not.toMatch(/Filmes|Ferrovia|Rádio|TV|App/);
      avancarAno(e, c);
      expect(maioresEmpresasDoPais(structuredClone(e), c).map((x) => x.nome).sort()).toEqual(nomes);
    }
  });
});

describe('o próximo passo do sonho e da profissão', () => {
  it('quem sonha em ser estrela tem a fila do teste, e passar dá o papel com o nome certo', () => {
    const e = comIdade(5, 22);
    const eu = e.entidades['eu']!;
    const s = c.porId.get('a_fila_do_teste')!;
    ganhar(e, [], 'eu', 'projeto_estrela', null);
    apresentarStorylet(e, s, undefined, 'diretor', []);
    escolher(e, c, 0);
    const h = e.historico.at(-1)!;
    expect([h.texto, ...Object.values(h.escolha ?? {})].join(' ')).not.toMatch(/[{}|]/);
    if (eu.t['carreira'] === 'ator') expect(h.escolha?.resumo).toContain(eu.genero === 'f' ? 'atriz' : 'ator');
  });

  it('o robô com vocação segue a profissão pedida, e só enquanto joga aquela vida', () => {
    const vidas = [1, 2, 3, 4].map((n) => comVocacao(c, 'veterinario', () => jogar(c, 'cautelosa', n * 7, undefined).e));
    const exerceu = (e: EstadoVida): boolean => e.historico.some((h) => h.mudancas?.some((m) => m.c === 'eu.carreira' && m.t === 'veterinario'));
    expect(vidas.filter(exerceu).length).toBeGreaterThanOrEqual(2);
    expect(JSON.stringify(jogar(c, 'cautelosa', 7, undefined).e.historico)).toBe(JSON.stringify(jogar(c, 'cautelosa', 7, undefined).e.historico));
  });

  it('o robô arriscado não vai todo para o curso da saúde', () => {
    const cursos = new Set<string>();
    for (let n = 1; n <= 40; n++) {
      const e = comIdade(n, 18);
      const eu = e.entidades['eu']!;
      eu.n['inteligencia'] = 65;
      apresentarStorylet(e, c.porId.get('curso_nota_media')!, undefined, 'diretor', []);
      const i = decidir('arriscada', e, c, criarRng(n));
      cursos.add(e.pendente!.opcoes[i]!.texto);
    }
    expect(cursos.size).toBeGreaterThanOrEqual(3);
  });
});

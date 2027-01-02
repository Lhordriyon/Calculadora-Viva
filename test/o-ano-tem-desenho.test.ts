import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { casa, SOFAS } from '../src/arte/casa.ts';
import { sala, type Encenada } from '../src/arte/encena/pecas.ts';
import { sofa } from '../src/arte/moveis.ts';
import { cenaDaLinha } from '../src/arte/encena/linhas.ts';
import { cenarioDe } from '../src/arte/encenar.ts';
import { Quadro } from '../src/arte/quadro.ts';
import { frasesDe } from '../src/ui/frases.ts';

type Fonte = { id?: string; texto: string; idade?: [number, number]; escolhas?: unknown[]; trechos?: Record<string, { texto: string; se?: { marcas?: string[] } }[]>; condicoes?: unknown };
const le = (f: string): Fonte[] => JSON.parse(readFileSync(new URL(`../conteudo/${f}`, import.meta.url), 'utf8')) as Fonte[];
const storylets = readdirSync(new URL('../conteudo/storylets/', import.meta.url)).flatMap((f) => le(`storylets/${f}`));
const de = (id: string): Fonte => storylets.find((s) => s.id === id)!;
/** Todas as formas de uma frase com `[a|b]`; os nomes viram um nome qualquer. */
const formas = (t: string): string[] => {
  const limpo = t.replace(/\{([^{}|]*):([^{}|]*)\|([^{}]*)\}/g, '$2').replace(/\{([^{}|]*)\|([^{}]*)\}/g, '$1').replace(/\{[a-z_A-Z.]+\}/g, 'Nilo');
  const m = /\[([^\[\]]*)\]/.exec(limpo);
  return m ? m[1]!.split('|').flatMap((x) => formas(limpo.replace(m[0], x))) : [limpo];
};
const ctx = (nivel: number) => ({ nivel, noite: false, semente: 5, era: 'telas', epoca: 'hoje', cidade: 'sertao', ligado: (_: string, p: boolean) => p, canal: () => 0, t: 0 });

describe('o ano sem escolha mostra o que aconteceu', () => {
  it('toda frase que pode vir antes dos 18 tem desenho próprio', () => {
    const frases = le('linhas.json').filter((x) => (x.idade?.[0] ?? 0) < 18).flatMap((x) => formas(x.texto));
    expect(frases.length).toBeGreaterThan(100);
    expect(frases.filter((f) => !cenaDaLinha(f))).toEqual([]);
  });
  it('o nascimento de quem joga não é o do irmão', () => {
    expect(cenaDaLinha('Nasceu Henrique, em Florianópolis (SC). Três quilos de pura teimosia.')).toBeUndefined();
    expect(cenaDaLinha('Nasceu Laura, a sua irmã mais nova.')).toBeDefined();
  });
  it('toda história sem escolha da infância também', () => {
    const sem = storylets.filter((s) => !s.escolhas?.length && s.idade && s.idade[0] < 15 && !cenarioDe(s.id!));
    expect(sem.filter((s) => formas(s.texto).some((f) => !cenaDaLinha(f))).map((s) => s.id)).toEqual([]);
  });
});

describe('a casa é a mesma na tela do ano e nas cenas', () => {
  it('a parede tem a mesma cor em todos os níveis', () => {
    for (let nivel = 0; nivel <= 9; nivel++) {
      const a = new Quadro(200, 160, 9), b = new Quadro(200, 160, 9);
      casa(a, ctx(nivel) as never); sala(b, { t: 0, ctx: ctx(nivel) } as unknown as Encenada, 0);
      // a faixa do alto, à esquerda; na casa rica, a tela do ano tem também a coluna
      const cores = (q: Quadro) => [...new Set(Array.from({ length: 12 }, (_, i) => q.p[36 * 200 + 2 + i]!))].filter((c) => c !== 0).sort((x, y) => x - y);
      expect(cores(a), `nível ${nivel}`).toEqual(expect.arrayContaining(cores(b)));
    }
  });
  it('o sofá da cena usa a cor do sofá da casa', () => {
    for (const nivel of [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]) {
      const q = new Quadro(200, 160, 9); sala(q, { t: 0, ctx: ctx(nivel) } as unknown as Encenada, 0); expect(q.sofa).toBe(SOFAS[nivel]); sofa(q, 30, 150, 80, 99, 98, 97);
      expect([...q.p].some((c) => c >= 97 && c <= 99)).toBe(false);
    }
  });
});

it('nenhuma fumaça sai da boca de quem é menor', () => {
  expect(readFileSync(new URL('../src/arte/encena/novas0.ts', import.meta.url), 'utf8')).not.toMatch(/colorida|fumaca\(/);
});

describe('a história não se contradiz', () => {
  it('quem levou dois pintinhos tem galinha e galo até o fim', () => {
    const t = de('a_galinha_e_o_sindico').trechos!;
    for (const k of ['acusados', 'chegada', 'assinaturas']) {
      expect(t[k]![0]!.se!.marcas).toEqual(['dois_pintinhos']);
      expect(t[k]![0]!.texto).toMatch(/galo|[Oo]s dois/);
      expect(t[k]!.at(-1)!.texto).not.toMatch(/galo/);
    }
  });
  it('quem assinou com a faculdade particular só escolhe o curso', () => {
    for (const x of de('curso_nota_baixa').trechos!['entrada']!.filter((y) => y.se)) expect(x.texto).toMatch(/contrato está assinado/);
  });
});

it('o que aconteceu se divide em frases inteiras', () => {
  expect(frasesDe('Você tossiu, riu e voltou. Foi a primeira de muitas.')).toEqual(['Você tossiu, riu e voltou.', 'Foi a primeira de muitas.']);
  expect(frasesDe('“Eu já sabia”, disse. “Você respira.”')).toEqual(['“Eu já sabia”, disse.', '“Você respira.”']);
  expect(frasesDe('Ficou às 4h40… e dormiu')).toEqual(['Ficou às 4h40… e dormiu']);
});

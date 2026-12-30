/**
 * Os gráficos da vida e do país (I-80, I-119) saem do livro: a curva refeita de trás para frente tem de bater com o que
 * o estado dizia no fim de cada ano, e ler a curva não pode mexer na vida.
 */
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { lerSave } from '../src/jogo/salvar.ts';
import { jaAgiu } from '../src/motor/acoes.ts';
import { patrimonioTotal } from '../src/motor/campos.ts';
import { motivoParaNaoOperar, operar } from '../src/motor/carteira.ts';
import { decidir, decidirAcao, decidirDinheiro, type Estrategia } from '../src/motor/robos.ts';
import { continuarComoHerdeiro } from '../src/motor/herdeiro.ts';
import { criarRng } from '../src/motor/rng.ts';
import type { EstadoVida } from '../src/motor/tipos.ts';
import { agir, avancarAno, escolher, nascer } from '../src/motor/vida.ts';
import { campoPorAno, curva, DA_VIDA, DO_PAIS, escalaDe, marcasDeAno, patrimonioPorAno } from '../src/ui/curvas.ts';

const c = carregarConteudo();
const CAMPOS = ['eu.felicidade', 'eu.saude', 'pais.crescimento', 'pais.inflacao', 'pais.divida'] as const;

/** Uma vida inteira, com a foto do fim de cada ano (depois das ações do ano, antes de o ano seguinte começar). */
function viver(semente: number, estrategia: Estrategia, origem?: { classe: number }, pronta?: EstadoVida): { e: EstadoVida; fotos: Map<number, Record<string, number>> } {
  const e = pronta ?? nascer(c, { semente, ano: 2026, ...(origem ? { origem } : {}) });
  const robo = criarRng(semente);
  const fotos = new Map<number, Record<string, number>>();
  const foto = (): void => {
    const f: Record<string, number> = { patrimonio: patrimonioTotal(e) };
    for (const k of CAMPOS) f[k] = e.entidades[k.split('.')[0]!]!.n[k.split('.')[1]!] ?? 0;
    fotos.set(e.ano, f);
  };
  foto();
  while (e.vivo) {
    if (e.pendente) escolher(e, c, decidir(estrategia, e, c, robo));
    else {
      for (const op of decidirDinheiro(estrategia, e, c, robo)) if (motivoParaNaoOperar(e, c, op) === null) operar(e, c, op);
      for (let a = decidirAcao(estrategia, e, c, robo); a && e.vivo && !e.pendente; a = jaAgiu(e) ? null : decidirAcao(estrategia, e, c, robo)) agir(e, c, a.verbo, a.escolha);
      foto();
      if (e.vivo && !e.pendente) avancarAno(e, c);
    }
    foto();
  }
  return { e, fotos };
}

const vidas = [viver(501, 'cautelosa'), viver(502, 'primeira'), viver(513, 'aleatoria', { classe: 6 })];

describe('as curvas saem do livro', () => {
  it('a saúde, a felicidade e os números do país de cada ano são os que o estado tinha', () => {
    for (const { e, fotos } of vidas) {
      for (const campo of CAMPOS) {
        const serie = campoPorAno(e, campo);
        for (const [ano, f] of fotos) expect(Math.abs(serie.get(ano)! - f[campo]!), `${campo} em ${ano}`).toBeLessThan(0.2);
      }
    }
  });

  it('o patrimônio de cada ano é o que a conta do motor dava naquele ano', () => {
    for (const { e, fotos } of vidas) {
      const serie = patrimonioPorAno(e);
      for (const [ano, f] of fotos) {
        const real = f['patrimonio']!;
        expect(Math.abs(serie.get(ano)! - real), `patrimônio em ${ano}`).toBeLessThan(Math.max(50, Math.abs(real) * 0.001));
      }
    }
  });

  it('um ponto por ano vivido, e o que aconteceu ali é uma história daquele ano', () => {
    const { e } = vidas[0]!;
    for (const id of [...DA_VIDA, ...DO_PAIS]) {
      const k = curva(e, id);
      expect(k.pontos.length).toBe(e.idade + 1);
      expect(k.pontos[0]!.ano).toBe(e.anoNascimento);
      expect(k.pontos.at(-1)!.ano).toBe(e.ano);
      for (const p of k.pontos) {
        expect(Number.isFinite(p.valor)).toBe(true);
        if (p.entrada) {
          expect(p.entrada.ano).toBe(p.ano);
          expect(p.entrada.texto.length).toBeGreaterThan(0);
        }
      }
      // No país, só a notícia do país ou o que mexeu no número: nunca uma história de quem joga.
      if (DO_PAIS.includes(id)) {
        const caminho = { crescimento: 'pais.crescimento', inflacao: 'pais.inflacao', divida: 'pais.divida' }[id as 'divida'];
        for (const p of k.pontos) if (p.entrada) expect(p.entrada.tipo === 'mundo' || p.entrada.mudancas?.some((m) => m.c === caminho), p.entrada.texto).toBe(true);
      } else expect(k.pontos.filter((p) => p.entrada).length).toBeGreaterThan(e.idade / 2);
      const { min, max } = escalaDe(k);
      expect(max).toBeGreaterThan(min);
      const marcas = marcasDeAno(k.pontos);
      expect(marcas.length).toBeGreaterThan(1);
      expect(marcas.length).toBeLessThanOrEqual(4);
    }
  });

  it('o ano que o livro não guarda inteiro vem marcado: a curva errada nunca passa calada', () => {
    // Um herdeiro que recebeu um grupo e perdeu uma empresa dele no caminho.
    // Qual semente perde a empresa muda com o conteúdo: procura-se a primeira.
    const incompletos = new Set<number>();
    let vida = viver(111, 'arriscada');
    let serie = patrimonioPorAno(vida.e, incompletos);
    for (let s = 3777; s < 3797 && incompletos.size === 0; s++) {
      vida = viver(111, 'arriscada', undefined, continuarComoHerdeiro(viver(s, 'arriscada', { linhagem: 'realeza' } as never).e, c));
      serie = patrimonioPorAno(vida.e, incompletos);
    }
    const { fotos } = vida;
    expect(incompletos.size).toBeGreaterThan(0);
    for (const [ano, f] of fotos) if (Math.abs(serie.get(ano)! - f['patrimonio']!) > Math.max(50, Math.abs(f['patrimonio']!) * 0.001)) expect(incompletos.has(ano), String(ano)).toBe(true);
    for (const v of vidas) {
      const nenhum = new Set<number>();
      patrimonioPorAno(v.e, nenhum);
      expect(nenhum.size).toBe(0);
    }
  });

  it('ler as curvas não muda a vida (nem o estado, nem o sorteio)', () => {
    const { e } = vidas[2]!;
    const antes = JSON.stringify(e);
    for (const id of [...DA_VIDA, ...DO_PAIS]) curva(e, id);
    expect(JSON.stringify(e)).toBe(antes);
  });

  it('os saves guardados da régua da tela (inclusive os antigos) dão curvas inteiras', () => {
    for (const nome of ['save75', 'save-real', 'save-grupo', 'save-marco']) {
      const save = lerSave(gunzipSync(readFileSync(new URL(`./telas/${nome}.json.gz`, import.meta.url))).toString('utf8'), c);
      const vida = save.vida!;
      for (const id of [...DA_VIDA, ...DO_PAIS]) {
        const k = curva(vida, id);
        expect(k.pontos.length, nome).toBe(vida.idade + 1);
        for (const p of k.pontos) expect(Number.isFinite(p.valor), `${nome} ${id} ${p.ano}`).toBe(true);
      }
      expect(curva(vida, 'patrimonio').pontos.at(-1)!.valor).toBeCloseTo(patrimonioTotal(vida), 0);
    }
  });
});

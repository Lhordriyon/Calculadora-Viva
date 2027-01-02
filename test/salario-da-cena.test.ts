import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { salarioPerdido } from '../src/motor/bolso.ts';
import { indiceDeSalarios } from '../src/motor/campos.ts';
import { aplicarEfeitos, type ContextoEfeito } from '../src/motor/efeitos.ts';
import { lancar, novaEntrada } from '../src/motor/livro.ts';
import { elegivel } from '../src/motor/storylets.ts';
import { avancarAno, nascer } from '../src/motor/vida.ts';
import { passo } from './apoio.ts';
import { criarRng } from '../src/motor/rng.ts';
import type { Efeitos } from '../src/motor/esquema.ts';
import type { EstadoVida, Mudanca } from '../src/motor/tipos.ts';

const c = carregarConteudo();
/** Uma vida adulta com salário de R$ 90 mil por ano e profissão. */
const empregada = (): EstadoVida => {
  const e = nascer(c, { semente: 3, ano: 2026 });
  const r = criarRng(3);
  while (e.vivo && (e.idade < 30 || e.pendente)) passo(e, c, r);
  aplicar(e, { renda: { definir: 90_000 }, 'eu.ocupacao': { definir: 'cozinheiro' } } as unknown as Efeitos);
  return e;
};
function aplicar(e: EstadoVida, ef: Efeitos): void {
  const h = novaEntrada(e, { tipo: 'evento', causa: 'escolha', texto: 'x' });
  const reg: Mudanca[] = [];
  aplicarEfeitos(e, c, ef, { reg, origem: h.id, valores: {} } as unknown as ContextoEfeito);
  lancar(e, h, reg);
}
const efeitosDe = (id: string, escolha: number): Efeitos => { const x = c.porId.get(id)!.escolhas![escolha]!; return { ...x.efeitos, ...x.resultado?.efeitos, ...x.sucesso?.efeitos }; };
const renda = (e: EstadoVida): number => e.entidades['eu']!.n['renda'] ?? 0;

describe('o salário que a cena promete', () => {
  it('quem pediu as contas e volta ganha o que ganhava, com a profissão; o bico paga a metade', () => {
    for (const [escolha, parte] of [[0, 1], [1, 0.5]] as const) {
      const e = empregada();
      aplicar(e, { renda: { definir: 0 } } as Efeitos);
      expect(renda(e)).toBe(0);
      expect(salarioPerdido(e)).toBe(90_000);
      aplicar(e, efeitosDe('seis_meses_sem_cracha', escolha));
      expect(renda(e)).toBe(90_000 * parte);
      if (parte === 1) expect(e.entidades['eu']!.t['ocupacao']).toBe('cozinheiro');
    }
  });
  it('a história de quem pediu as contas não chega a quem já arranjou outro emprego', () => {
    const e = empregada();
    const s = c.porId.get('seis_meses_sem_cracha')!;
    expect(elegivel(s, e, undefined)).toBe(false);
    aplicar(e, { renda: { definir: 0 } } as Efeitos);
    expect(elegivel(s, e, undefined)).toBe(true);
  });
  it('o aumento aumenta, e a vaga melhor paga mais', () => {
    for (const [id, escolha] of [['dizer_tudo_ao_chefe', 0], ['o_colega_que_ouviu', 0], ['mentir_no_curriculo', 0]] as const) {
      const e = empregada();
      aplicar(e, efeitosDe(id, escolha));
      expect(renda(e), id).toBeGreaterThan(90_000);
    }
  });
  it('o piso anda com os salários do país', () => {
    const e = empregada();
    for (let i = 0; i < 1; i++) if (!e.pendente) avancarAno(e, c);
    aplicar(e, { renda: { definir: 0 } } as Efeitos);
    aplicar(e, { renda: { aoMenos: 20_400 } } as Efeitos);
    expect(renda(e)).toBe(Math.round(20_400 * indiceDeSalarios(e)));
  });
  it('nenhuma cena paga por ano o que é salário de um mês', () => {
    const poucos: string[] = [];
    const ver = (id: string, o: unknown): void => {
      if (Array.isArray(o)) { for (const x of o) ver(id, x); return; }
      if (!o || typeof o !== 'object') return;
      for (const [k, v] of Object.entries(o)) {
        if (k === 'renda' && v && typeof v === 'object' && 'definir' in v) { const d = (v as { definir: number }).definir; if (d > 0 && d < 12_000) poucos.push(`${id}: ${d}`); } else ver(id, v);
      }
    };
    for (const s of c.storylets) ver(s.id, s.escolhas ?? [s]);
    expect(poucos).toEqual([]);
  });
});

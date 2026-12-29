/** O curso técnico (I-309): dois anos à noite, vaga própria e cargo de entrada de quem sabe o ofício. */
import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { cargoDeEntrada, chanceDeEntrar, empregarPorEfeito, motivoParaNaoOperarCarreira } from '../src/motor/carreira.ts';
import { ganhar } from '../src/motor/livro.ts';
import type { Mudanca } from '../src/motor/tipos.ts';
import { criarRng } from '../src/motor/rng.ts';
import { nascer } from '../src/motor/vida.ts';
import { passo } from './apoio.ts';

const c = carregarConteudo();
const def = (id: string) => c.mundo.carreiras.find((d) => d.id === id)!;

describe('o curso técnico', () => {
  it('abre a vaga do ofício no lugar da nota, com mais chance e sem começar de ajudante', () => {
    const e = nascer(c, { semente: 5, ano: 2026 });
    const r = criarRng(5);
    while (e.vivo && (e.idade < 20 || e.pendente)) passo(e, c, r);
    const eu = e.entidades['eu']!;
    for (const m of ['formado', 'cursando', 'aposentado']) delete eu.q[m];
    eu.n['inteligencia'] = 30;
    eu.t['carreira'] = '';
    eu.t['cargo'] = '';
    const op = { tipo: 'candidatar', carreira: 'eletricista' } as const;
    expect(motivoParaNaoOperarCarreira(e, c, op)).toContain('curso técnico');
    const antes = chanceDeEntrar(e, def('eletricista'));
    expect(cargoDeEntrada(e, def('eletricista'))).toBe(0);
    ganhar(e, [], 'eu', 'tecnico_eletrica', null);
    expect(motivoParaNaoOperarCarreira(e, c, op) ?? '').not.toContain('exige');
    expect(chanceDeEntrar(e, def('eletricista'))).toBeGreaterThan(antes);
    expect(cargoDeEntrada(e, def('eletricista'))).toBe(1);
    expect(cargoDeEntrada(e, def('cozinheiro'))).toBe(0);
    const reg: Mudanca[] = [];
    empregarPorEfeito(e, c, reg, 'eletricista', null, undefined);
    expect(eu.t['carreira']).toBe('eletricista');
    expect(eu.n['nivel']).toBe(1);
  });

  it('cada curso tem a prova final, que dá o diploma, e a cena que volta anos depois', () => {
    for (const [prova, marca, volta] of [['a_prova_do_quadro_de_luz', 'tecnico_eletrica', 'a_rua_que_voce_acendeu'], ['a_primeira_veia', 'tecnico_saude', 'a_mao_na_escada'], ['o_prato_da_banca', 'tecnico_cozinha', 'o_cheiro_no_corredor']] as const) {
      for (const o of c.porId.get(prova)!.escolhas!) {
        expect(o.resultado!.efeitos!.marcas, prova).toContain(marca);
        expect(o.resultado!.efeitos!.agendar!.map((a) => a.evento), prova).toEqual([volta]);
      }
      expect(c.porId.get(volta)!.condicoes!.marcas).toEqual([marca]);
    }
  });
});

import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { rendaDaFamilia } from '../src/motor/bolso.ts';
import { quemCuida } from '../src/motor/campos.ts';
import { aplicarEfeitos } from '../src/motor/efeitos.ts';
import { novaMemoria } from '../src/motor/memoria.ts';
import { avancarAno, escolher, nascer } from '../src/motor/vida.ts';
import { deCasa } from '../src/arte/elenco.ts';
import { naParede } from '../src/arte/onde.ts';
import { elencoDe, encenadaDe } from '../src/ui/encenada.ts';
import type { EstadoVida, Mudanca } from '../src/motor/tipos.ts';

const c = carregarConteudo();
/** Uma criança de 9 anos com a mãe e o pai em casa. */
const crianca = (): EstadoVida => {
  for (let s = 1; s < 60; s++) {
    const e = nascer(c, { semente: s, ano: 2026 });
    if (e.entidades['mae']?.vivo !== false && e.entidades['pai'] && e.entidades['pai'].vivo !== false && !e.entidades['pai'].q['ausente']) { e.idade = 9; e.ano += 9; return e; }
  }
  throw new Error('nenhuma família com os dois');
};
const aplicar = (e: EstadoVida, efeitos: object): Mudanca[] => { const reg: Mudanca[] = []; aplicarEfeitos(e, c, efeitos as Parameters<typeof aplicarEfeitos>[2], { reg, origem: 9001, valores: {} } as unknown as Parameters<typeof aplicarEfeitos>[3]); return reg; };
const marca = { v: 1, ano: 2035, idade: 9, causa: 0 };

describe('quem cuida da criança', () => {
  it('ajudar em casa aproxima quem mora com ela, e só ele', () => {
    for (const [comOPai, quem, outro] of [[false, 'mae', 'pai'], [true, 'pai', 'mae']] as const) {
      const e = crianca(); const eu = e.entidades['eu']!;
      eu.q['pais_separados'] = { ...marca }; if (comOPai) eu.q['guarda_do_pai'] = { ...marca };
      e.entidades['mae']!.n['vinculo'] = 50; e.entidades['pai']!.n['vinculo'] = 50;
      const reg: Mudanca[] = [];
      aplicarEfeitos(e, c, { quemCuida: 3 }, { reg, origem: 'teste' } as unknown as Parameters<typeof aplicarEfeitos>[3]);
      expect(quemCuida(e)).toBe(quem);
      expect(e.entidades[quem]!.n['vinculo']).toBe(53);
      expect(e.entidades[outro]!.n['vinculo']).toBe(50);
    }
  });
  it('a renda da casa encolhe quando um dos dois vai embora', () => {
    const e = crianca(); e.entidades['mae']!.n['renda'] = 30000; e.entidades['pai']!.n['renda'] = 20000; delete e.entidades['avo']?.q['mora_junto'];
    expect(rendaDaFamilia(e)).toBe(50000);
    e.entidades['eu']!.q['pais_separados'] = { ...marca };
    expect(rendaDaFamilia(e)).toBe(36000);
    e.entidades['eu']!.q['guarda_do_pai'] = { ...marca };
    expect(rendaDaFamilia(e)).toBe(29000);
  });
});

describe('a mãe que largou o emprego', () => {
  const semZero = (semente: number): { voltou: string | undefined; anosNoZero: number } | null => {
    const e = nascer(c, { semente, ano: 2026 }); let largou = false; let anosNoZero = 0;
    if (!e.entidades['pai']?.q['ausente'] || (e.entidades['eu']!.n['classe_origem'] ?? 9) > 2) return null;
    while (e.vivo && e.idade < 12) {
      if (!e.pendente) { avancarAno(e, c, novaMemoria()); if (largou && rendaDaFamilia(e) === 0) anosNoZero += 1; continue; }
      const livres = e.pendente.opcoes.map((o, i) => (o.disponivel ? i : -1)).filter((i) => i >= 0);
      const larga = e.pendente.storylet === 'creche_ou_vo' && livres.includes(3); largou ||= larga;
      escolher(e, c, larga ? 3 : livres[0]!);
    }
    return largou ? { voltou: e.historico.find((h) => h.ref === 'regra:voltou_pelo_mes')?.texto, anosNoZero } : null;
  };
  it('sozinha e sem reserva, volta ao trabalho com a escolha de causa, e a casa não passa a infância no zero', () => {
    const vidas = Array.from({ length: 160 }, (_, i) => semZero(i + 1)).filter((x) => x !== null);
    expect(vidas.length).toBeGreaterThan(3);
    expect(vidas.some((v) => v.voltou)).toBe(true);
    for (const v of vidas) expect(v.anosNoZero).toBeLessThan(6);
  });
  it('quem volta ganha o que ganhava', () => {
    const e = crianca(); const eu = e.entidades['eu']!; e.entidades['mae']!.n['renda'] = 90000;
    const antes = aplicar(e, { 'mae.renda': { definir: 0 } }); expect(e.entidades['mae']!.n['renda']).toBe(0);
    e.historico.push({ id: 9001, ano: e.ano, idade: 2, tipo: 'evento', causa: 'escolha', ref: 'creche_ou_vo', texto: '', mudancas: antes } as unknown as EstadoVida['historico'][number]);
    eu.q['mae_em_casa'] = { v: 1, ano: e.ano, idade: 2, causa: 9001 };
    aplicar(e, { removerMarcas: ['mae_em_casa'] });
    expect(e.entidades['mae']!.n['renda']).toBe(90000);
    expect(eu.q['mae_em_casa']).toBeUndefined();
  });
});

describe('quem foi embora', () => {
  it('não aparece na sala nem na parede', () => {
    const e = crianca(); expect(deCasa(e)).toContain('pai');
    e.entidades['pai']!.q['ausente'] = { ...marca };
    expect(deCasa(e)).not.toContain('pai'); expect(naParede(e, deCasa(e))).not.toContain('pai');
  });
  it('só entra na cena que fala dele', () => {
    const e = crianca(); e.entidades['pai']!.q['ausente'] = { ...marca }; const mae = e.entidades['mae']!.nome;
    const cena = (texto: string): unknown => encenadaDe(e, c, elencoDe(e, undefined), 0, { quando: 'antes', escolha: 0, certo: true, ator: undefined, texto, resultado: '' }).quem('pai');
    expect(cena(`${mae} propõe uma mesada de R$ 50 por mês.`)).toBeUndefined();
    expect(cena(`"Oi, aqui é o ${e.entidades['pai']!.nome}."`)).toBeDefined();
  });
});

describe('a carta anônima', () => {
  it('quem volta é quem a recebeu: pelo colega, a pessoa errada; em mãos, a certa', () => {
    const carta = carregarConteudo().storylets.find((s) => s.id === 'carta_para_a_pessoa_errada')!;
    expect(carta.escolhas!.map((x) => x.efeitos!.agendar!.map((a) => a.evento))).toEqual([['a_carta_entregue_errado'], ['quem_guardou_a_carta']]);
  });
});

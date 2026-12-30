import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { avancarAno, escolher, nascer } from '../src/motor/vida.ts';
import { anoDosProjetos } from '../src/motor/projetos.ts';
import type { EstadoVida } from '../src/motor/tipos.ts';

// I-500: o que apareceu lendo inteiras as vidas jogadas no navegador com a I-499.
const c = carregarConteudo();
const cena = (id: string) => c.porId.get(id)!;
const texto = (x: unknown): string => JSON.stringify(x);

function ate(semente: number, idade: number, casa?: (e: EstadoVida) => boolean): EstadoVida {
  const e = nascer(c, { semente, ano: 2026 });
  while (e.vivo && (e.idade < idade || (casa && !casa(e))) && e.idade < 70) {
    avancarAno(e, c);
    while (e.pendente) escolher(e, c, e.pendente.opcoes.findIndex((o) => o.disponivel !== false));
  }
  return e;
}
const marca = (e: EstadoVida, ano: number, causa: number | null = e.historico[0]!.id) => ({ v: 1, ano, idade: e.idade - (e.ano - ano), causa });

describe('o amor que só a morte acabou', () => {
  const comSonho = (viuvo: boolean): EstadoVida => {
    const e = ate(7, 40);
    const eu = e.entidades['eu']!;
    for (const q of Object.keys(eu.q)) if (q.startsWith('projeto_') || ['casado', 'namoro', 'viuvo'].includes(q)) delete eu.q[q];
    eu.q['projeto_amor_da_vida'] = marca(e, e.ano - 24);
    // A semente pode já ter outro sonho acabado na fila: aqui, só conta o deste.
    e.agenda = [];
    if (viuvo) eu.q['viuvo'] = marca(e, e.ano);
    else eu.q['casado'] = marca(e, e.ano - 12);
    anoDosProjetos(e, c);
    return e;
  };
  it('cumpre o sonho, sem festa nem "e agora?"', () => {
    const e = comSonho(true);
    const fim = e.historico.findLast((h) => h.ref === 'regra:projeto_conquista');
    expect(fim?.instancia).toBe('projeto:amor_da_vida#conquista');
    expect(fim?.texto).toContain('Foi para a vida toda');
    expect(e.agenda.some((a) => a.evento.startsWith('o_dia_do_sonho_') || a.evento === 'e_agora')).toBe(false);
    expect(e.entidades['eu']!.q['projeto_amor_da_vida']).toBeUndefined();
  });
  it('de quem segue casado, o sonho continua de pé', () => {
    expect(comSonho(false).entidades['eu']!.q['projeto_amor_da_vida']).toBeDefined();
  });
});

describe('o ano sabático', () => {
  it('põe a marca que cala o crachá na mochila, e a volta ao trabalho a tira', () => {
    expect(texto(cena('demissao'))).toContain('"ano_sabatico"');
    expect(cena('o_cracha_na_mochila').condicoes?.semMarcas).toContain('ano_sabatico');
    expect(texto(cena('o_ano_sabatico_acabou')).match(/"removerMarcas":\["ano_sabatico"\]/g)?.length).toBe(3);
  });
});

describe('a mãe que mora na mesma cidade', () => {
  it('com o laço de pé, cobra a visita, e não vira alguém de quem ninguém lembra', () => {
    let vistos = 0;
    for (let semente = 1; semente <= 60; semente++) {
      const e = nascer(c, { semente, ano: 2026 });
      while (e.vivo && e.idade < 45) {
        const antes = e.entidades['mae'];
        const perto = antes && antes.vivo !== false && !antes.q['mora_longe'] && !antes.q['ausente'] && !antes.q['rompido'] && (antes.n['vinculo'] ?? 0) >= 45 && (antes.n['magoa'] ?? 0) < 20;
        const conta = antes?.n['sem_contato'] ?? 0;
        avancarAno(e, c);
        const depois = e.entidades['mae'];
        if (perto && conta === 3 && depois && depois.vivo !== false) {
          vistos++;
          expect(depois.n['sem_contato'] ?? 0).toBeLessThanOrEqual(3);
        }
        while (e.pendente) escolher(e, c, e.pendente.opcoes.findIndex((o) => o.disponivel !== false));
      }
    }
    expect(vistos).toBeGreaterThan(0);
  });
});

describe('a mesma pessoa não perde dois trabalhos seguidos', () => {
  it('há pelo menos cinco anos entre uma demissão e outra de cada parente', () => {
    for (let semente = 1; semente <= 40; semente++) {
      const e = ate(semente, 70);
      const ultima = new Map<string, number>();
      for (const h of e.historico) {
        if (h.ref !== 'regra:demitido' || !h.ator) continue;
        const antes = ultima.get(h.ator);
        if (antes !== undefined) expect(h.ano - antes).toBeGreaterThanOrEqual(5);
        ultima.set(h.ator, h.ano);
      }
    }
  });
});

describe('a cena diz o que é verdade', () => {
  it('os amigos do tempo do dinheiro pedem dinheiro que foi de quem joga', () => {
    expect(cena('os_amigos_de_antes').condicoes?.marcas).toContain('teve_dinheiro');
  });
  it('quem entrega de moto não tem caminhão', () => {
    expect(texto(cena('frete_sumiu'))).not.toMatch(/caminhão|diesel|frete [a-z]/);
  });
  it('a visita ao antigo trabalho só acha a mesa de quem tinha mesa', () => {
    const visita = (cena('a_primeira_segunda_feira').trechos as Record<string, { se?: unknown; texto: string }[]>)['visita']!;
    expect(visita.find((x) => x.texto.includes('caneca'))?.se).toBeDefined();
  });
  it('ninguém explica quem era a sua irmã', () => {
    expect(texto(cena('luto_de_quem_estava_longe'))).not.toContain('explicou quem era');
  });
});

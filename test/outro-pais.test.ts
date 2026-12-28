/** Morar em outro país (I-23): o visto, o dinheiro que vem de lá, o que a história conta e a volta. */
import { describe, expect, it } from 'vitest';
import { conteudo as c } from '../src/conteudo.ts';
import { motivoParaNaoOperar, operar } from '../src/motor/carteira.ts';
import { aplicarEfeitos } from '../src/motor/efeitos.ts';
import { conferirContas } from '../src/motor/contas.ts';
import { moraFora, nacaoOndeMora, vistoPara } from '../src/motor/fora.ts';
import { ganhar } from '../src/motor/livro.ts';
import { previaDaMudanca } from '../src/motor/mudanca.ts';
import { riscoDeViolencia } from '../src/motor/pais.ts';
import { motivoParaNaoOperarPoder } from '../src/motor/poder.ts';
import { criarRng } from '../src/motor/rng.ts';
import { elegivel } from '../src/motor/storylets.ts';
import type { EstadoVida } from '../src/motor/tipos.ts';
import { avancarAno, nascer } from '../src/motor/vida.ts';
import { passo } from './apoio.ts';

/** Alguém de Recife, aos 30, com emprego e dinheiro, sem par. */
function deRecife(semente = 5): EstadoVida {
  const e = nascer(c, { semente, ano: 2026, origem: { cidade: 'Recife' } });
  e.idade = 30;
  e.ano += 30;
  const eu = e.entidades['eu']!;
  Object.assign(eu.n, { dinheiro: 100_000, renda: 60_000, custo: 30_000, divida: 0, inteligencia: 70, saude: 80, felicidade: 60 });
  for (const q of ['namoro', 'casado', 'servidor', 'empreendedor', 'socio', 'herdeiro_negocio', 'casa_propria', 'mora_com_pais', 'aposentado']) delete eu.q[q];
  ganhar(e, [], 'eu', 'independente', null);
  return e;
}
const mudar = (cidade: string) => ({ tipo: 'mudar_cidade' as const, cidade });
const nacao = (nome: string) => c.frentes.nacoes.find((d) => d.nome === nome)!;
/** Vai para o país, tentando sementes até o visto sair. */
function morando(nome: string): EstadoVida {
  for (let s = 1; s < 80; s++) {
    const e = deRecife(s);
    operar(e, c, mudar(nacao(nome).cidade));
    if (moraFora(e)) return e;
  }
  throw new Error(`o visto para ${nome} nunca saiu`);
}

describe('os 194 países têm onde morar', () => {
  it('cada país tem uma cidade só dele, e nenhuma se confunde com uma do Brasil', () => {
    const cidades = c.frentes.nacoes.map((d) => d.cidade);
    expect(new Set(cidades).size).toBe(194);
    for (const x of c.mundo.cidades) expect(cidades).not.toContain(x.nome);
  });

  it('a prévia de qualquer país tem números que fazem sentido', () => {
    const e = deRecife();
    for (const d of c.frentes.nacoes) {
      const p = previaDaMudanca(e, c, d.cidade)!;
      expect(p.visto!.chance, d.nome).toBeGreaterThan(0);
      expect(p.visto!.chance, d.nome).toBeLessThanOrEqual(1);
      expect(p.rendaRecomeco, d.nome).toBeGreaterThan(5_000);
      expect(p.rendaRecomeco, d.nome).toBeLessThanOrEqual(p.rendaLa);
      expect(p.custoDeVida, d.nome).toBeGreaterThan(0.6);
    }
  });
});

describe('o visto', () => {
  it('Mercosul não pede; passaporte europeu vale na União Europeia e não no Japão', () => {
    const e = deRecife();
    expect(vistoPara(e, nacao('Argentina'), 0).chance).toBe(1);
    expect(vistoPara(e, nacao('Portugal'), 0).chance).toBeLessThan(1);
    ganhar(e, [], 'eu', 'passaporte_europeu', null);
    expect(vistoPara(e, nacao('Portugal'), 0).chance).toBe(1);
    expect(vistoPara(e, nacao('Japão'), 0).chance).toBeLessThan(1);
  });

  it('negado, a taxa não volta e ninguém sai do lugar', () => {
    for (let s = 1; s < 80; s++) {
      const e = deRecife(s);
      operar(e, c, mudar(nacao('Japão').cidade));
      if (moraFora(e)) continue;
      expect(e.entidades['lugar']!.nome).toBe('Recife');
      expect(e.entidades['eu']!.n['dinheiro']).toBe(97_000);
      expect(e.historico.at(-1)!.texto).toContain('foi negado');
      expect(conferirContas(e, e.historico.at(-1)!)).toEqual([]);
      return;
    }
    throw new Error('o visto nunca foi negado');
  });
});

describe('morar fora entra no cálculo', () => {
  it('o salário e a despesa são os de lá, e o dinheiro vem de lá', () => {
    const e = morando('Irlanda');
    expect(nacaoOndeMora(e, c)!.nome).toBe('Irlanda');
    expect(e.entidades['lugar']!.t['uf']).toBe('Irlanda');
    expect(e.entidades['eu']!.n['renda']).toBeGreaterThan(20_000);
    const antes = e.historico.length;
    avancarAno(e, c);
    const caixa = e.historico.slice(antes).flatMap((h) => h.mudancas ?? []).filter((m) => m.c === 'eu.dinheiro' && (m.r === 'salario' || m.r === 'custo'));
    expect(caixa.length).toBeGreaterThan(0);
    expect(caixa.some((m) => m.p === 'mercado')).toBe(false);
    expect(caixa.some((m) => m.p === 'exterior')).toBe(true);
    for (const h of e.historico.slice(antes)) expect(conferirContas(e, h)).toEqual([]);
  });

  it('o concurso fica para trás, a eleição é aqui, e o risco de violência cai', () => {
    const aqui = deRecife();
    const e = morando('Irlanda');
    expect(riscoDeViolencia(e)).toBeLessThan(riscoDeViolencia(aqui) * 0.3);
    expect(motivoParaNaoOperarPoder(e, c, { tipo: 'candidatarCargo', cargo: 'vereador' } as never)).toContain('mora fora');
    const s = deRecife();
    ganhar(s, [], 'eu', 'servidor', null);
    const p = previaDaMudanca(s, c, nacao('Uruguai').cidade)!;
    expect(p.trabalho).toBe('procura');
    operar(s, c, mudar(nacao('Uruguai').cidade));
    expect(s.entidades['eu']!.q['servidor']).toBeUndefined();
  });

  it('a volta traz o Brasil de volta: cidade, marcas e a história do ano seguinte', () => {
    const e = morando('Uruguai');
    for (let i = 0; i < 3; i++) {
      avancarAno(e, c);
      e.pendente = null;
    }
    e.entidades['eu']!.n['dinheiro'] = 100_000;
    expect(motivoParaNaoOperar(e, c, mudar('Recife'))).toBeNull();
    operar(e, c, mudar('Recife'));
    expect(moraFora(e)).toBe(false);
    expect(e.entidades['lugar']!.t['regiao']).toBe('nordeste');
    expect(e.entidades['eu']!.q['mora_fora']).toBeUndefined();
    expect(e.entidades['eu']!.q['ja_morou_fora']).toBeDefined();
    expect(e.agenda.some((a) => a.evento === 'a_volta_de_fora')).toBe(true);
  });
});

describe('lá fora só acontece o que cabe lá', () => {
  it('nenhuma história só do Brasil aparece em outro país, e nenhuma de lá aparece aqui', () => {
    let la = 0;
    for (let s = 1; s <= 10; s++) {
      const e = morando('Portugal');
      const r = criarRng(s);
      while (e.vivo) {
        const n = e.historico.length;
        const fora = moraFora(e);
        passo(e, c, r);
        if (fora !== moraFora(e)) continue;
        for (const h of e.historico.slice(n)) {
          const x = c.porId.get(h.ref ?? '');
          if (!x) continue;
          if (fora) {
            la++;
            expect(x.onde, x.id).toBeDefined();
          } else expect(x.onde, x.id).not.toBe('fora');
        }
      }
    }
    expect(la).toBeGreaterThan(50);
  });

  it('o que vale em qualquer lugar não fala de coisa só daqui', () => {
    const daqui = /\b(SUS|ENEM|INSS|CLT|Pix|Correios|lotérica|vestibular|Detran|FGTS)\b/;
    for (const s of c.storylets) if (s.onde) expect(JSON.stringify(s), s.id).not.toMatch(daqui);
  });
});

describe('o que o túnel e a bancada acharam', () => {
  it('quem recomeça lá fora ganha o salário do tempo dele, não o de 2026', () => {
    const e = deRecife();
    const bolivia = nacao('Bolívia').cidade;
    const hoje = previaDaMudanca(e, c, bolivia)!.rendaRecomeco;
    // O mesmo país, com cada pessoa produzindo quatro vezes mais.
    e.entidades['eu']!.n['renda'] = 240_000;
    e.entidades['pais']!.n['pib']! *= 4;
    expect(previaDaMudanca(e, c, bolivia)!.rendaRecomeco).toBeGreaterThan(hoje * 3);
  });

  it('a coroa acha quem mora fora e traz de volta', () => {
    const e = morando('Portugal');
    const s = c.porId.get('sucessao_coroa')!;
    ganhar(e, [], 'eu', 'principe', null);
    ganhar(e, [], 'pais', 'monarquia', null);
    expect(elegivel(s, e, undefined)).toBe(true);
    aplicarEfeitos(e, c, s.escolhas![0]!.resultado!.efeitos, { reg: [], ator: undefined, origem: 0, valores: {} } as never);
    expect(moraFora(e)).toBe(false);
  });
});

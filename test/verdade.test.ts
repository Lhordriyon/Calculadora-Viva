import { readdirSync, readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { operar } from '../src/motor/carteira.ts';
import { dinheiroDoMundo } from '../src/motor/moeda.ts';
import { apresentarStorylet, elegivel } from '../src/motor/storylets.ts';
import { avancarAno, escolher, nascer } from '../src/motor/vida.ts';
import { jogar } from '../scripts/tunel-vida.ts';
import { nomeDeVerdade } from '../src/motor/validacao.ts';

/** O jogo não diz o que não aconteceu: falar com alguém é contato, criança tem a própria Copa, e a causa vem antes. */
const c = carregarConteudo();

it('pedir dinheiro e ouvir "não" também é se falar: os anos sem contato zeram', () => {
  let pedidos = 0;
  for (const s of c.storylets.filter((x) => x.escolhas?.some((o) => o.teste && 'decide' in o.teste))) {
    const e = nascer(c, { semente: 42, ano: 2026 });
    while (e.idade < 24 && e.vivo) { avancarAno(e, c); while (e.pendente) escolher(e, c, e.pendente.opcoes.findIndex((o) => o.disponivel)); }
    const mae = e.entidades['mae'];
    if (!e.vivo || !mae?.vivo || !s.ator?.includes('mae')) continue;
    const i = s.escolhas!.findIndex((o) => o.teste && 'decide' in o.teste);
    mae.n['sem_contato'] = 3;
    apresentarStorylet(e, s, 'mae', 'diretor', []);
    if (!e.pendente?.opcoes[i]?.disponivel) continue;
    escolher(e, c, i);
    expect(mae.n['sem_contato'], s.id).toBe(0);
    pedidos++;
  }
  expect(pedidos).toBeGreaterThan(0);
});

it('antes dos 18, a Copa não tem bar, cerveja nem escritório', () => {
  expect(c.porId.get('copa_do_mundo')!.idade).toEqual([18, 100]);
  const copa = c.porId.get('copa_na_infancia')!;
  expect(copa.idade).toEqual([6, 17]);
  expect(JSON.stringify(copa)).not.toMatch(/\bbar\b|cerveja|escritório/i);
});

it('toda notícia aponta para trás no tempo, para uma entrada que existe, e as de dezembro têm uma decisão só', () => {
  for (let s = 1; s <= 12; s++) {
    const vida = jogar(c, s % 2 ? 'arriscada' : 'cautelosa', s, undefined).e;
    const ids = new Set(vida.historico.map((h) => h.id));
    for (const h of vida.historico) for (const id of h.causas ?? []) if (ids.has(id)) expect(id, h.ref ?? h.texto).toBeLessThan(h.id);
    for (const h of vida.historico) if (h.ref === 'rua:bairro') expect(h.causas).toHaveLength(1);
  }
});

it('nenhum nome de gente de verdade no código que o jogador lê', () => {
  for (const pasta of ['src/motor', 'src/ui']) {
    for (const f of readdirSync(pasta)) {
      if (f === 'validacao.ts') continue;
      expect(nomeDeVerdade(readFileSync(`${pasta}/${f}`, 'utf8')), f).toBeUndefined();
    }
  }
});

it('a empresa que é sua direto é sua para as histórias: a oferta pelo controle dela pode acontecer', () => {
  const e = nascer(c, { semente: 17, ano: 2026 });
  e.idade = 36;
  e.ano += 36;
  e.entidades['eu']!.n['dinheiro'] = 5e6;
  e.entidades['mercado']!.n['dinheiro']! -= dinheiroDoMundo(e);
  operar(e, c, { tipo: 'abrir', setor: 'industria', valor: 1e6 });
  const oferta = c.porId.get('a_opa_do_fundo')!;
  expect(elegivel(oferta, e, undefined)).toBe(false);
  e.entidades['empresa']!.q['na_bolsa'] = { v: 1, ano: e.ano, idade: e.idade, causa: 0 };
  expect(elegivel(oferta, e, undefined)).toBe(true);
  e.entidades['empresa']!.t['dona'] = '#99';
  expect(elegivel(oferta, e, undefined)).toBe(false);
});

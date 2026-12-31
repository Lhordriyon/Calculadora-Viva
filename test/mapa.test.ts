/**
 * O mapa (I-22, I-118) só mostra o que o jogo sabe: as marcas saem do estado e do livro, os contornos cobrem os países e
 * os estados que o jogo tem, e ler o mapa não muda a vida.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { escreverSave, lerSave } from '../src/jogo/salvar.ts';
import { jaAgiu } from '../src/motor/acoes.ts';
import { bensDe, empresasDe } from '../src/motor/campos.ts';
import { motivoParaNaoOperar, operar } from '../src/motor/carteira.ts';
import { moraFora } from '../src/motor/fora.ts';
import { lembrarVida } from '../src/motor/memoria.ts';
import { decidir, decidirAcao, decidirDinheiro } from '../src/motor/robos.ts';
import { criarRng } from '../src/motor/rng.ts';
import type { EstadoVida } from '../src/motor/tipos.ts';
import { agir, avancarAno, escolher, nascer } from '../src/motor/vida.ts';
import { ESTADOS, PAISES } from '../src/ui/mapa-contornos.ts';
import { marcaPrincipal, marcasDoMapa, molduraDe, ondeFica, ondeMorou } from '../src/ui/mapa-dados.ts';

const c = carregarConteudo();

/** Uma vida rica que se muda: outra cidade aos 22, outro país aos 30, e a volta aos 45 (quando o jogo deixa). */
function vidaQueSeMuda(): { e: EstadoVida; casas: string[] } {
  const e = nascer(c, { semente: 2207, ano: 2026, origem: { classe: 7 } });
  const robo = criarRng(7);
  const casas = [e.entidades['lugar']!.nome];
  // O plano espera o ano em que dá: a cidade que recusa aos 30 pode aceitar aos 32.
  const planos: [number, string][] = [[22, e.entidades['lugar']!.nome === 'Recife' ? 'Salvador' : 'Recife'], [30, 'Lisboa'], [45, 'São Paulo']];
  while (e.vivo && e.idade < 60) {
    if (e.pendente) {
      escolher(e, c, decidir('arriscada', e, c, robo));
      continue;
    }
    const destino = planos[0] && e.idade >= planos[0][0] ? planos[0][1] : undefined;
    if (destino && e.entidades['lugar']!.nome !== destino) {
      const op = { tipo: 'mudar_cidade', cidade: destino } as const;
      if (motivoParaNaoOperar(e, c, op) === null) operar(e, c, op);
      if (e.entidades['lugar']!.nome !== casas.at(-1)) casas.push(e.entidades['lugar']!.nome);
      if (e.entidades['lugar']!.nome === destino) planos.shift();
    }
    for (const op of decidirDinheiro('arriscada', e, c, robo)) if (op.tipo !== 'mudar_cidade' && motivoParaNaoOperar(e, c, op) === null) operar(e, c, op);
    for (let a = decidirAcao('arriscada', e, c, robo); a && e.vivo && !e.pendente; a = jaAgiu(e) ? null : decidirAcao('arriscada', e, c, robo)) agir(e, c, a.verbo, a.escolha);
    if (e.entidades['lugar']!.nome !== casas.at(-1)) casas.push(e.entidades['lugar']!.nome);
    if (e.vivo && !e.pendente) avancarAno(e, c);
    if (e.entidades['lugar']!.nome !== casas.at(-1)) casas.push(e.entidades['lugar']!.nome);
  }
  return { e, casas };
}

const { e, casas } = vidaQueSeMuda();
// Para olhar a tela com esta vida: MAPA_SAVE=arquivo.json npx vitest run test/mapa.test.ts
if (process.env['MAPA_SAVE']) writeFileSync(process.env['MAPA_SAVE'], escreverSave({ versao: lerSave(null, c).versao, vida: e, memoria: lembrarVida(lerSave(null, c).memoria, e), vidas: 0 }));

describe('os contornos', () => {
  it('há um contorno para cada país do jogo, para o Brasil e para cada estado que tem cidade', () => {
    for (const d of c.frentes.nacoes) expect(PAISES[d.iso], d.nome).toBeTruthy();
    expect(PAISES['BRA']).toBeTruthy();
    expect(Object.keys(PAISES).length).toBe(c.frentes.nacoes.length + 1);
    for (const x of c.mundo.cidades) expect(ESTADOS[x.uf], x.nome).toBeTruthy();
  });

  it('cada contorno é um caminho que cabe na grade (o mundo em 3600 × 1800, o Brasil em 1700 × 1700)', () => {
    for (const [iso, d] of Object.entries(PAISES)) {
      expect(d, iso).toMatch(/^M\d+ \d+[\d l\-zM]*z$/);
      const m = molduraDe(d, true);
      expect(m.x >= 0 && m.y >= 0 && m.x + m.l <= 3600 && m.y + m.a <= 1800, iso).toBe(true);
    }
    for (const [uf, d] of Object.entries(ESTADOS)) {
      const m = molduraDe(d, true);
      expect(m.l > 10 && m.a > 5 && m.x >= 0 && m.y >= 0 && m.x + m.l <= 1700 && m.y + m.a <= 1700, uf).toBe(true);
    }
    // O Brasil está onde o Brasil fica: entre 74° O e 34° O, entre 5° N e 34° S.
    const br = molduraDe(PAISES['BRA']!);
    expect(br.x).toBeGreaterThan(1050);
    expect(br.x + br.l).toBeLessThan(1460);
    expect(br.y).toBeGreaterThan(840);
    expect(br.y + br.a).toBeLessThan(1240);
  });

  it('o arquivo é pequeno o bastante para abrir na hora', () => {
    expect(readFileSync(new URL('../src/ui/mapa-contornos.ts', import.meta.url)).length).toBeLessThan(80_000);
  });
});

describe('o que o mapa marca', () => {
  it('onde morou é o que o livro guarda: as mesmas cidades, na mesma ordem', () => {
    expect(casas.length).toBeGreaterThan(1);
    expect(ondeMorou(e).map((k) => k.cidade)).toEqual(casas);
    const anos = ondeMorou(e).map((k) => k.desde);
    expect([...anos].sort((a, b) => a - b)).toEqual(anos);
  });

  it('a casa de hoje é uma só, no país certo; as de antes não repetem a de hoje', () => {
    const marcas = marcasDoMapa(e, c);
    const mora = marcas.filter((m) => m.tipo === 'mora');
    expect(mora.length).toBe(1);
    expect(mora[0]!.cidade).toBe(e.entidades['lugar']!.nome);
    expect(mora[0]!.iso === 'BRA').toBe(!moraFora(e));
    const antes = marcas.filter((m) => m.tipo === 'morou').map((m) => m.cidade);
    expect(antes).not.toContain(mora[0]!.cidade);
    expect(new Set(antes).size).toBe(antes.length);
    expect(new Set([...antes, mora[0]!.cidade])).toEqual(new Set(casas));
  });

  it('nenhum lugar é inventado: toda marca está num país que tem contorno, e toda cidade marcada é do jogo', () => {
    const marcas = marcasDoMapa(e, c);
    expect(marcas.length).toBeGreaterThan(3);
    for (const m of marcas) {
      expect(PAISES[m.iso], m.texto).toBeTruthy();
      if (m.uf) expect(ESTADOS[m.uf], m.texto).toBeTruthy();
      if (m.cidade) expect(ondeFica(c, m.cidade), m.texto).toEqual({ iso: m.iso, cidade: m.cidade, ...(m.uf ? { uf: m.uf } : {}) });
    }
    expect(ondeFica(c, 'Uma cidade que não existe')).toBeUndefined();
  });

  it('cada bem e cada pessoa viva da vida aparece uma vez', () => {
    const marcas = marcasDoMapa(e, c);
    const noBrasil = !moraFora(e);
    expect(marcas.filter((m) => m.tipo === 'bem').length).toBe(bensDe(e).filter((b) => b.t['cidade'] || noBrasil).length);
    if (empresasDe(e).length > 0) expect(marcas.some((m) => m.tipo === 'empresa')).toBe(true);
    const nomes = marcas.filter((m) => m.tipo === 'pessoa').map((m) => m.texto);
    expect(new Set(nomes).size).toBe(nomes.length);
    for (const en of Object.values(e.entidades)) if (en.tipo === 'pessoa' && en.vivo === false) expect(nomes.some((n) => n.startsWith(`${en.nome} (`) && !Object.values(e.entidades).some((o) => o.nome === en.nome && o.vivo !== false && o.tipo === 'pessoa'))).toBe(false);
  });

  it('a crise do país e a da terra aparecem quando o estado as tem, e só então', () => {
    const save = lerSave(gunzipSync(readFileSync(new URL('./telas/save-grupo.json.gz', import.meta.url))).toString('utf8'), c).vida!;
    const crise = (v: EstadoVida) => marcasDoMapa(v, c).filter((m) => m.tipo === 'crise');
    expect(Boolean(save.entidades['pais']!.q['crise'] || save.entidades['pais']!.q['recessao'])).toBe(crise(save).some((m) => !m.uf && m.iso === 'BRA'));
    const seca = structuredClone(save);
    for (const q of ['crise', 'recessao']) delete seca.entidades['pais']!.q[q];
    expect(crise(seca)).toEqual([]);
    seca.entidades['lugar']!.q['seca'] = { v: 1, ano: seca.ano, idade: seca.idade, causa: null };
    const ufs = crise(seca).map((m) => m.uf);
    expect(ufs).toContain(seca.entidades['lugar']!.t['uf']);
    expect(ufs.length).toBeGreaterThan(1);
    expect(marcaPrincipal(marcasDoMapa(seca, c).filter((m) => m.uf === seca.entidades['lugar']!.t['uf']))).toBe('mora');
  });

  it('ler o mapa não muda a vida', () => {
    const antes = JSON.stringify(e);
    marcasDoMapa(e, c);
    ondeMorou(e);
    expect(JSON.stringify(e)).toBe(antes);
  });
});

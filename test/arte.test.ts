/** A arte do jogo é código: os mínimos do lançamento Carne e Osso conferidos no desenho, e não na lista. */
import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { ALTURA, LARGURA, type Ctx } from '../src/arte/base.ts';
import { casa, NIVEIS_DE_CASA } from '../src/arte/casa.ts';
import { cidade, CIDADES } from '../src/arte/cidade.ts';
import { figurante } from '../src/arte/elenco.ts';
import { ATOS } from '../src/arte/encena/atos2.ts';
import { CENARIOS } from '../src/arte/encenar.ts';
import { calcadaDaEpoca, ceuDaEpoca, EPOCAS, type Epoca } from '../src/arte/epoca.ts';
import { CORES_DE_NASCENCA, ESTADOS, FASES, herdar, N_CABELOS, N_ROSTOS, pessoa, retrato } from '../src/arte/gente.ts';
import { LUGARES, type NomeLugar } from '../src/arte/lugares.ts';
import { oMundoNaRua, SINAIS, type Sinais } from '../src/arte/mundo-na-rua.ts';
import { NO_CHAO, posses, sinaisDeCasa } from '../src/arte/objetos.ts';
import { naParede, ondeTrabalha } from '../src/arte/onde.ts';
import { bandeira, conjuntoDe, CONJUNTOS, detalheDe, pais } from '../src/arte/pais.ts';
import { PALETA, Quadro, VAZIO } from '../src/arte/quadro.ts';
import { ROUPAS, type NomeRoupa } from '../src/arte/roupas.ts';
import type { EstadoVida } from '../src/motor/tipos.ts';

const conteudo = carregarConteudo();
const ctx = (t: number, era: Epoca = 'telas', nivel = 0, noite = false): Ctx => ({ t, semente: 7, noite, nivel, epoca: EPOCAS.indexOf(era) < 3 ? 'antiga' : EPOCAS.indexOf(era) >= 8 ? 'futuro' : 'hoje', era, ligado: (_, p) => p, canal: () => 0 });
const novo = (): Quadro => new Quadro(LARGURA, ALTURA, 9);
/** O que o celular mostra: 144 pixels do meio, da linha 64 para baixo. */
const aVista = (q: Quadro): string => { let s = ''; for (let j = 64; j < ALTURA; j++) for (let i = 28; i < 172; i++) s += String.fromCharCode(48 + q.ler(i, j)); return s; };
const inteiro = (q: Quadro): string => Array.from(q.p).join(',');
const naPaleta = (q: Quadro, vazio = false): boolean => q.p.every((c) => c < PALETA.length || (vazio && c === VAZIO));
const distintos = (l: readonly string[]): number => new Set(l).size;

describe('o padrão de arte', () => {
  it('uma paleta só, de até 32 cores', () => {
    expect(PALETA.length).toBeLessThanOrEqual(32);
    expect(distintos(PALETA.map(String))).toBe(PALETA.length);
  });
  it('o mesmo desenho sai igual duas vezes, e muda com o tempo', () => {
    const a = novo(); const b = novo(); const c = novo();
    casa(a, ctx(10, 'telas', 4)); casa(b, ctx(10, 'telas', 4)); casa(c, ctx(27, 'telas', 4));
    expect(inteiro(a)).toBe(inteiro(b));
    expect(inteiro(a)).not.toBe(inteiro(c));
  });
});

describe('rosto', () => {
  it('sete fases, oito tons, dezesseis cabelos, seis rostos, trinta roupas e oito estados', () => {
    expect(FASES.length).toBe(7);
    expect(CORES_DE_NASCENCA).toBeGreaterThanOrEqual(8);
    expect(N_CABELOS).toBeGreaterThanOrEqual(16);
    expect(N_ROSTOS).toBeGreaterThanOrEqual(6);
    expect(Object.keys(ROUPAS).length).toBeGreaterThanOrEqual(30);
    expect(ESTADOS.length).toBe(8);
  });
  it('a mesma pessoa muda de desenho em cada fase da vida', () => {
    const idades = [1, 7, 15, 25, 45, 65, 88];
    expect(distintos(idades.map((i) => inteiro(pessoa(figurante('ana', i, true, 'camiseta')))))).toBe(7);
    expect(distintos(idades.map((i) => inteiro(retrato(figurante('ana', i, true, 'camiseta')))))).toBe(7);
  });
  it('cada estado e cada roupa se veem no corpo', () => {
    expect(distintos(ESTADOS.map((e) => inteiro(pessoa(figurante('rui', 40, false, 'social', e)))))).toBe(8);
    const roupas = Object.keys(ROUPAS) as NomeRoupa[];
    expect(distintos(roupas.map((r) => inteiro(pessoa(figurante('rui', 40, false, r)))))).toBe(roupas.length);
    for (const r of roupas) expect(naPaleta(pessoa(figurante('rui', 40, false, r)), true)).toBe(true);
  });
  it('o filho puxa os pais: a pele fica entre a dos dois, e o rosto, os olhos, o nariz e a boca vêm quase sempre de um deles', () => {
    const mae = figurante('mae', 30, true, 'camiseta'); const pai = figurante('pai', 32, false, 'camiseta');
    let puxou = 0; let total = 0;
    for (let k = 0; k < 60; k++) {
      const f = herdar(`filho${k}`, k % 2 === 0, mae, pai);
      expect(f.pele).toBeGreaterThanOrEqual(Math.min(mae.pele, pai.pele) - 1);
      expect(f.pele).toBeLessThanOrEqual(Math.max(mae.pele, pai.pele) + 1);
      for (const chave of ['rosto', 'olhos', 'nariz', 'boca'] as const) { total++; if (f[chave] === mae[chave] || f[chave] === pai[chave]) puxou++; }
    }
    expect(puxou / total).toBeGreaterThan(0.6);
  });
});

describe('lugar', () => {
  it('dez casas diferentes', () => {
    expect(NIVEIS_DE_CASA.length).toBe(10);
    expect(distintos(NIVEIS_DE_CASA.map((_, n) => { const q = novo(); casa(q, ctx(5, 'telas', n)); return aVista(q); }))).toBe(10);
  });
  it('oito tipos de cidade ou mais, todos diferentes', () => {
    expect(CIDADES.length).toBeGreaterThanOrEqual(8);
    expect(distintos(CIDADES.map((tipo) => { const q = novo(); cidade(q, tipo, ctx(5)); return aVista(q); }))).toBe(CIDADES.length);
  });
  it('dezesseis cenários de trabalho ou mais, e toda carreira e todo setor caem em um', () => {
    const lugares = new Set<string>();
    const vida = (t: Record<string, string>): EstadoVida => ({ idade: 30, entidades: { eu: { q: {}, t, n: { renda: 1 } } } }) as unknown as EstadoVida;
    for (const k of conteudo.mundo.carreiras) { const o = ondeTrabalha(vida({ carreira: k.id })); expect(o, k.id).not.toBeNull(); lugares.add(o!); }
    for (const s of conteudo.mundo.setores) { const o = ondeTrabalha(vida({ setor: s.id })); expect(o, s.id).not.toBeNull(); lugares.add(o!); }
    expect(lugares.size).toBeGreaterThanOrEqual(16);
    expect(distintos([...lugares].map((l) => { const q = novo(); LUGARES[l as NomeLugar](q, ctx(5)); return aVista(q); }))).toBe(lugares.size);
  });
  it('dez conjuntos de país ou mais; os 194 países têm bandeira e detalhe, e nenhum vizinho de conjunto é igual', () => {
    expect(CONJUNTOS.length).toBeGreaterThanOrEqual(10);
    const nacoes = conteudo.frentes.nacoes;
    expect(nacoes.length).toBe(194);
    const usados = new Set<string>(); const ruas = new Map<string, string[]>();
    for (const n of nacoes) {
      const c = conjuntoDe(n.iso, n.regiao); usados.add(c);
      expect(naPaleta(bandeira(n.iso), true), n.iso).toBe(true);
      expect(detalheDe(n.iso, c)).toBeTruthy();
      const q = novo(); pais(q, n.iso, n.regiao, ctx(5)); expect(naPaleta(q), n.iso).toBe(true);
      ruas.set(c, [...(ruas.get(c) ?? []), aVista(q)]);
    }
    expect(usados.size).toBeGreaterThanOrEqual(10);
    expect(distintos(nacoes.map((n) => inteiro(bandeira(n.iso))))).toBeGreaterThanOrEqual(190);
    for (const [c, l] of ruas) expect(distintos(l), c).toBe(l.length);
  });
  it('cada época do jogo tem a sua casa e a sua rua', () => {
    const eras = [...conteudo.mundo.erasDeAntes.map((e) => e.id), ...conteudo.mundo.eras.map((e) => e.id)];
    expect([...EPOCAS].sort()).toEqual([...eras].sort());
    expect(distintos(EPOCAS.map((e) => { const q = novo(); casa(q, ctx(5, e, 4)); return aVista(q); }))).toBe(EPOCAS.length);
    expect(distintos(EPOCAS.map((e) => { const q = novo(); const x = ctx(5, e); cidade(q, 'interior', x); ceuDaEpoca(q, e, x); calcadaDaEpoca(q, e, x); return aVista(q); }))).toBe(EPOCAS.length);
  });
  it('antes de 1930 o trabalho não tem motor nem tela', () => {
    for (const l of ['loja', 'cozinha', 'fabrica', 'oficina', 'hospital', 'banco', 'estadio', 'estrada'] as const) {
      const a = novo(); const b = novo(); LUGARES[l](a, ctx(5, 'vela')); LUGARES[l](b, ctx(5, 'telas'));
      expect(aVista(a), l).not.toBe(aVista(b));
    }
  });
  it('todo lugar desenha em toda época, de dia e de noite, sem sair da paleta', () => {
    for (const e of EPOCAS) for (const noite of [false, true]) {
      for (const l of Object.keys(LUGARES) as NomeLugar[]) { const q = novo(); LUGARES[l](q, ctx(3, e, 0, noite)); expect(naPaleta(q), `${l} ${e}`).toBe(true); }
      for (let n = 0; n < 10; n++) { const q = novo(); casa(q, ctx(3, e, n, noite)); expect(naPaleta(q), `casa ${n} ${e}`).toBe(true); }
      for (const tipo of CIDADES) { const q = novo(); const x = ctx(3, e, 0, noite); cidade(q, tipo, x); ceuDaEpoca(q, e, x); calcadaDaEpoca(q, e, x); expect(naPaleta(q), `${tipo} ${e}`).toBe(true); }
    }
  });
  it('o que o ano trouxe aparece na rua: cada sinal muda a parte que o celular mostra', () => {
    const base = novo(); cidade(base, 'interior', ctx(5)); const limpa = aVista(base);
    const casos: Sinais[] = [{ chuva: true }, { terra: 'cheia' }, { terra: 'seca' }, { terra: 'safra' }, { terra: 'epidemia' }, { fase: 'expansao' }, { fase: 'recessao' }, { fase: 'crise' }, { eleicao: true }, { guerra: true }];
    expect(casos.length).toBe(SINAIS.length);
    const vistas = casos.map((s) => { const q = novo(); const x = ctx(5); cidade(q, 'interior', x); oMundoNaRua(q, s, x); expect(naPaleta(q), JSON.stringify(s)).toBe(true); return aVista(q); });
    for (const v of vistas) expect(v).not.toBe(limpa);
    expect(distintos(vistas)).toBe(casos.length);
  });
  it('a casa conta a vida: a dívida, a doença, o filho pequeno e a escola deixam um sinal no chão, e o retrato na parede é de quem já morreu primeiro', () => {
    const vida = (eu: Record<string, number>, idade: number, mais: Record<string, unknown> = {}): EstadoVida => ({ idade, ano: 2050, entidades: { eu: { q: {}, t: {}, n: eu }, ...mais } }) as unknown as EstadoVida;
    expect(sinaisDeCasa(vida({ divida: 500, saude: 30 }, 40))).toEqual(['contas', 'remedios']);
    expect(sinaisDeCasa(vida({ saude: 90 }, 8))).toEqual(['brinquedos', 'mochila']);
    expect(sinaisDeCasa(vida({ saude: 90 }, 40, { filho1: { tipo: 'pessoa', nascimento: 2047 } }))).toEqual(['brinquedos']);
    expect(sinaisDeCasa(vida({ saude: 90 }, 40))).toEqual([]);
    for (const nome of Object.keys(NO_CHAO)) { const a = novo(); const b = novo(); casa(a, ctx(5)); casa(b, ctx(5)); NO_CHAO[nome]!(b, 5, 34, 145); expect(aVista(b), nome).not.toBe(aVista(a)); expect(naPaleta(b)).toBe(true); }
    const familia = { mae: { tipo: 'pessoa', vivo: false }, pai: { tipo: 'pessoa' }, amor: { tipo: 'pessoa' }, filho1: { tipo: 'pessoa' } };
    expect(naParede(vida({}, 40, familia), ['amor'])).toEqual(['mae', 'filho1']);
    expect(naParede(vida({}, 5, { mae: { tipo: 'pessoa' }, pai: { tipo: 'pessoa' } }), ['mae', 'pai'])).toEqual(['mae', 'pai']);
  });
  it('o que se compra aparece na parte da casa que o celular mostra, em todas as dez casas', () => {
    for (let n = 0; n < 10; n++) for (const coisa of ['formado', 'arte', 'chave0']) {
      const a = novo(); const b = novo(); casa(a, ctx(5, 'telas', n)); casa(b, ctx(5, 'telas', n)); posses(b, 'casa', new Set([coisa]), 5, n);
      expect(aVista(b), `${coisa} na casa ${n}`).not.toBe(aVista(a));
    }
  });
});

describe('a cena que mostra o ato', () => {
  it('toda história marcada como encenada tem desenho próprio, e todo desenho próprio está marcado', () => {
    const marcadas = [...conteudo.porId.values()].filter((s) => s.encenada).map((s) => s.id).sort();
    expect(marcadas).toEqual(Object.keys(CENARIOS).sort());
  });
  it('toda ação do ano que existe antes dos 18 tem o desenho do ato', () => {
    const daCrianca = [...conteudo.porId.values()].filter((s) => s.tipo === 'acao' && (s.idade?.[0] ?? 0) < 18).map((s) => s.id).sort();
    expect(Object.keys(ATOS).sort()).toEqual(daCrianca);
  });
});

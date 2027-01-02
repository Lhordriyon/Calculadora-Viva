/** O teste direto da meta "Zero storylets mortos" (I-516): a cena que não apareceu só é aviso se uma vida jogada do começo chega a ela. */
import { describe, expect, it } from 'vitest';
import { procurar, procurarJunto, procurasDe, rumoDe, vidaDe } from '../scripts/alcance.ts';
import { carregarConteudo } from '../scripts/disco.ts';
import { avancarAno, escolher, nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();

describe('a cena que não apareceu', () => {
  it('é achada numa vida jogada do nascimento: alguém conta ao par da demissão escondida', () => {
    // Até a I-516, a descoberta sozinha caía no mesmo ano e tirava a marca antes: ninguém nunca contava.
    // Ela vem em cerca de 1 em 100 vidas jogadas atrás dela: basta uma destas chegar, porque cada mudança no jogo troca as vidas.
    const tentativas = [[9106, 'primeira'], [9210, 'primeira'], [7624, 'primeira'], [8144, 'primeira']] as const;
    let r: ReturnType<typeof procurar> = null;
    for (const [semente, estrategia] of tentativas) r ??= procurar(c, { alvo: 'contaram_da_demissao', semente, estrategia, ano: 2026, classe: 1 });
    expect(r).not.toBeNull();
    expect(r!.idade).toBeGreaterThanOrEqual(18);
  }, 180_000);

  it('a história da infância que ganhou desenho entra na fila e é achada: o título de eleitor', () => {
    // Enquanto era só texto, ela esperava atrás das desenhadas e não vinha em nenhuma de 2.000 vidas (ver decisoes.md, 02/01/2027).
    expect(c.porId.get('titulo_eleitor')!.encenada).toBe(true);
    let r: ReturnType<typeof procurar> = null;
    for (const semente of [3, 1, 5]) r ??= procurar(c, { alvo: 'titulo_eleitor', semente, estrategia: 'cautelosa', ano: 2026 });
    expect(r).not.toBeNull();
    expect(r!.idade).toBeLessThan(18);
  }, 180_000);

  it('a da infância que é só uma linha cabe no ano sem cena, e não abre tela', () => {
    // Com a fila só das desenhadas, a merenda e a casa cheia não vinham em nenhuma de 1.200 infâncias (I-586).
    const linhas = ['merenda', 'casa_cheia'];
    const vistas = new Set<string>();
    for (let k = 0; k < 300 && vistas.size < linhas.length; k++) {
      const e = nascer(c, { semente: k * 1000 + 3, ano: 2026 });
      while (e.vivo && e.idade < 18) {
        if (e.pendente) { const i = e.pendente.opcoes.findIndex((o) => o.disponivel); escolher(e, c, i); } else avancarAno(e, c);
      }
      for (const h of e.historico) if (linhas.includes(h.ref ?? '')) { vistas.add(h.ref!); expect(h.escolha).toBeUndefined(); }
    }
    expect([...vistas].sort()).toEqual([...linhas].sort());
  }, 120_000);

  it('a impossível não é achada: sem cena que leve a ela, nenhuma vida chega', () => {
    const impossivel = { ...c.porId.get('contaram_da_demissao')!, id: 'cena_impossivel', condicoes: { marcas: ['marca_que_ninguem_da'] } };
    const com = { ...c, porId: new Map([...c.porId, ['cena_impossivel', impossivel]]), storylets: [...c.storylets, impossivel] };
    expect([...rumoDe(com, 'cena_impossivel').passos.keys()]).toEqual(['cena_impossivel']);
    for (const p of procurasDe(com, 'cena_impossivel', 7, 0, 4)) expect(procurar(com, p)).toBeNull();
  }, 180_000);

  it('prefere a resposta que dá mais do que a cena pede', () => {
    const { passos } = rumoDe(c, 'contaram_da_demissao');
    expect(passos.get('o_cracha_na_mochila#2')!).toBeLessThan(passos.get('o_cracha_na_mochila#1')!);
  });

  it('procura em todas as classes e nas quatro estratégias', () => {
    const l = procurasDe(c, 'show_no_bar', 1, 0, 128);
    expect(new Set(l.map((p) => p.estrategia)).size).toBe(4);
    expect(new Set(l.map((p) => p.classe)).size).toBe(9);
  });

  it('uma vida vale para todas as cenas que alcança, e diz qual perseguia: assim se refaz igual', () => {
    const p = { alvo: 'cena_que_nao_existe', semente: 7, estrategia: 'primeira' as const, ano: 2026 };
    const l = procurarJunto(c, { ...p, junto: c.storylets.map((s) => s.id) });
    expect(l.length).toBeGreaterThan(50);
    expect(new Set(l.map((a) => a.alvo)).size).toBe(l.length);
    expect(l.every((a) => a.atras === p.alvo)).toBe(true);
    const ultima = l.at(-1)!;
    expect(procurarJunto(c, { ...p, junto: [ultima.alvo] })).toEqual([ultima]);
    // A vida guardada em chegou.json refaz o mesmo achado.
    expect(procurarJunto(c, { ...vidaDe(ultima), junto: [ultima.alvo] })).toEqual([ultima]);
  }, 180_000);
});

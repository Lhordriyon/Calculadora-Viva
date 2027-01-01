import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { jogar } from '../scripts/tunel-vida.ts';
import { apertar, soltar } from '../src/jogo/aperto.ts';
import { deBlocos, emBlocos } from '../src/jogo/compacto.ts';
import { escreverSave, lerComCopia, lerSave, saveVazio } from '../src/jogo/salvar.ts';
import { aleatorio, criarRng } from '../src/motor/rng.ts';

const c = carregarConteudo();

describe('o save magro: o livro apertado sem perder nada', () => {
  it('o texto apertado volta igual, do vazio ao repetido e ao que não é letra comum', () => {
    const rng = criarRng(11);
    const casos = ['', 'a', 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa', 'ação ✦ 😀 fim', 'abc'.repeat(70000), '"texto":"Você nasceu em Manaus, AM."'.repeat(900)];
    for (let n = 0; n < 40; n++) {
      const tamanho = 1 + Math.floor(aleatorio(rng) * 4000);
      const letras = n % 2 ? 'ab' : 'aáçãõ{}":,0123456789 \n✦😀';
      const pontos = [...letras];
      casos.push(Array.from({ length: tamanho }, () => pontos[Math.floor(aleatorio(rng) * pontos.length)]).join(''));
    }
    for (const texto of casos) {
      const apertado = apertar(texto);
      expect(apertado).toMatch(/^[A-Za-z0-9_-]*$/);
      expect(soltar(apertado)).toBe(texto);
    }
    expect(apertar('"resumo":"ampliou a operação"'.repeat(2000)).length).toBeLessThan(6000);
    // Com o texto de antes, o novo já começa sabendo as frases dele: sai menor e volta igual.
    const antes = '{"texto":"A empresa levou comunicação ao resto do país.","resumo":"ampliou a operação"}'.repeat(40);
    const novo = '{"texto":"A empresa levou saúde ao resto do país.","resumo":"ampliou a operação"}';
    expect(soltar(apertar(novo, antes), antes)).toBe(novo);
    expect(apertar(novo, antes).length).toBeLessThan(apertar(novo).length / 2);
    for (const texto of casos.slice(0, 12)) expect(soltar(apertar(texto, antes), antes)).toBe(texto);
  });
  it('o texto estragado é recusado, não vira outra vida', () => {
    expect(() => deBlocos(['2AAAA'])).toThrow();
    expect(() => deBlocos(['1' + apertar('{"a":1}')])).toThrow();
    expect(() => soltar('____________')).toThrow();
  });
  it('os blocos fechados não mudam quando a lista cresce, e a lista volta inteira', () => {
    const lista = Array.from({ length: 700 }, (_, i) => ({ id: i, texto: `linha ${i % 7}` }));
    const antes = emBlocos('teste', lista.slice(0, 600));
    const depois = emBlocos('teste', lista);
    expect(antes.filter((x) => typeof x === 'string')).toHaveLength(4);
    expect(depois.slice(0, 4)).toEqual(antes.slice(0, 4));
    expect(depois).toHaveLength(5 + 700 - 640);
    expect(deBlocos(depois)).toEqual(lista);
    expect(deBlocos(lista)).toBe(lista);
    // O save de antes tinha blocos maiores: abre igual.
    const grande = JSON.stringify(lista.slice(0, 256));
    expect(deBlocos(['1' + apertar(grande), '1' + apertar(JSON.stringify(lista.slice(256, 512)), grande), ...lista.slice(512)])).toEqual(lista);
  });
  it('a vida gravada no formato novo é a mesma, pesa menos, e o save de antes continua abrindo', () => {
    const { e } = jogar(c, 'arriscada', 31, undefined);
    expect(e.historico.length).toBeGreaterThan(256);
    const save = { ...saveVazio(), vida: e, vidas: 1 };
    const novo = escreverSave(save);
    const casca = JSON.parse(novo) as { vida: { historico: unknown[] } };
    expect(casca.vida.historico.some((x) => typeof x === 'string')).toBe(true);
    // O formato de antes: o livro por extenso, sem blocos.
    const deAntes = JSON.stringify({ ...casca, vida: { ...casca.vida, historico: deBlocos(casca.vida.historico) } });
    expect(novo.length).toBeLessThan(deAntes.length * 0.7);
    expect(lerSave(novo, c).vida).toEqual(lerSave(deAntes, c).vida);
    expect(JSON.stringify(lerSave(novo, c).vida)).toBe(JSON.stringify(lerSave(escreverSave(lerSave(deAntes, c)), c).vida));
    // Gravar de novo o que se leu não muda mais nada (a leitura só arruma a ordem dos campos).
    const relido = escreverSave(lerSave(novo, c));
    expect(escreverSave(lerSave(relido, c))).toBe(relido);
  });
  it('o bloco estragado leva à cópia de segurança, com aviso', () => {
    const { e } = jogar(c, 'cautelosa', 32, undefined);
    const bom = escreverSave({ ...saveVazio(), vida: e, vidas: 1 });
    const casca = JSON.parse(bom) as { vida: { historico: unknown[] } };
    const i = casca.vida.historico.findIndex((x) => typeof x === 'string');
    expect(i).toBeGreaterThanOrEqual(0);
    casca.vida.historico[i] = '1' + apertar('isto não é um bloco');
    const { save, bom: abriu } = lerComCopia(JSON.stringify(casca), bom, c);
    expect(abriu).toBe(false);
    expect(save.aviso).toBeTruthy();
    expect(save.vida?.historico.length).toBe(e.historico.length);
  });
});

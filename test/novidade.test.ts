import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { jogar } from '../scripts/tunel-vida.ts';
import { escreverSave, lerSave, saveVazio } from '../src/jogo/salvar.ts';
import { catalogoAntigo, fatorDoInedito, lembrarCenas, lembrarVida, novaMemoria, PESO_DO_INEDITO } from '../src/motor/memoria.ts';
import { avancarRegua, fichaNova, horasEmTexto, novaRegua, palavrasDe, parecidasCom, segundosDe, TETO_DE_FICHAS } from '../src/motor/novidade.ts';

const c = carregarConteudo();

describe('a régua do que é novo', () => {
  it('o tempo é palavras ÷ 200 por minuto mais 8 s por escolha', () => {
    expect(segundosDe(200, 0)).toBe(60);
    expect(segundosDe(55, 1)).toBeCloseTo(24.5, 5);
    expect(horasEmTexto(59)).toBe('0 min');
    expect(horasEmTexto(12 * 60)).toBe('12 min');
    expect(horasEmTexto(125 * 60)).toBe('2 h 05');
  });
  it('as palavras não contam nome, lugar nem número', () => {
    expect(palavrasDe('Em 2031, {ator} levou você a Manaus por R$ 300. Voltaram de barco.')).toEqual(['em', 'levou', 'você', 'a', 'por', 'voltaram', 'de', 'barco']);
  });
  it('a gêmea é recíproca, e nenhuma cena é gêmea de si mesma', () => {
    let pares = 0;
    for (const s of c.storylets.slice(0, 400)) {
      const gemeas = parecidasCom(c, s.id);
      expect(gemeas).not.toContain(s.id);
      for (const g of gemeas) {
        expect(parecidasCom(c, g)).toContain(s.id);
        pares++;
      }
    }
    expect(pares).toBeGreaterThanOrEqual(0);
  });
  it('a ficha é nova quando nenhuma já vista coincide em 3 dos 5 itens', () => {
    const vistas = 'aabbccddee' + 'ffgghhiijj';
    expect(fichaNova(vistas, 'aabbxxyyzz')).toBe(true);
    expect(fichaNova(vistas, 'aabbccyyzz')).toBe(false);
    expect(fichaNova(vistas, 'ffgghhiijj')).toBe(false);
    expect(fichaNova('', 'aabbccddee')).toBe(true);
  });
});

describe('a memória permanente do jogador', () => {
  it('guarda tudo o que cada vida mostrou, nunca esquece, e marca as gêmeas junto', () => {
    let memoria = novaMemoria();
    const vistas = new Set<string>();
    for (let n = 0; n < 6; n++) {
      const { e } = jogar(c, n % 2 ? 'cautelosa' : 'arriscada', 500 + n, memoria);
      const antes = { ...memoria.lidas };
      memoria = lembrarVida(memoria, e, c);
      for (const instancia of Object.keys(e.vistos)) vistas.add(instancia.split('#')[0]!);
      // Nunca zera nem enfraquece: o que estava continua, com a conta igual ou maior.
      for (const [id, vezes] of Object.entries(antes)) expect(memoria.lidas![id]).toBeGreaterThanOrEqual(vezes);
    }
    for (const id of vistas) {
      expect(memoria.lidas![id]).toBeGreaterThan(0);
      for (const g of parecidasCom(c, id)) expect(memoria.lidas).toHaveProperty([g]);
    }
    // A recência enfraquece de vida em vida; o registro permanente, não.
    // A recência conta a cena com cada pessoa ("cena#mae", "cena#pai"); o registro, a cena. Toda cena recente está nele.
    for (const instancia of Object.keys(memoria.recencia)) expect(memoria.lidas).toHaveProperty([instancia.split('#')[0]!]);
    expect(Object.keys(memoria.recencia).length).toBeGreaterThan(50);
  });
  it('a vida largada no meio também entra no registro, sem contar como vida terminada', () => {
    const { e } = jogar(c, 'primeira', 77, novaMemoria());
    const memoria = lembrarCenas(novaMemoria(), e, c);
    expect(memoria.vidas).toBe(0);
    expect(memoria.recencia).toEqual({});
    expect(Object.keys(memoria.lidas!).length).toBeGreaterThan(10);
  });
  it('entre cenas possíveis, a nunca vista pesa mais; sem o registro (a memória de antes), nada muda', () => {
    const { e } = jogar(c, 'primeira', 78, novaMemoria());
    const vista = Object.keys(e.vistos)[0]!.split('#')[0]!;
    const memoria = lembrarVida(novaMemoria(), e, c);
    const nova = { ...e, vistos: {} };
    expect(fatorDoInedito(memoria, nova, vista, vista)).toBe(1);
    expect(fatorDoInedito(memoria, nova, 'cena_que_ninguem_viu', 'cena_que_ninguem_viu')).toBe(PESO_DO_INEDITO);
    expect(fatorDoInedito(novaMemoria(), e, vista, Object.keys(e.vistos)[0]!)).toBe(1);
    expect(fatorDoInedito({ vidas: 3, recencia: {}, acoes: {} }, nova, 'cena_que_ninguem_viu', 'x')).toBe(1);
    expect(fatorDoInedito(undefined, nova, 'cena_que_ninguem_viu', 'x')).toBe(1);
  });
  it('no save de antes, o catálogo de então entra como já visto, e o que veio depois é o inédito', () => {
    const { e } = jogar(c, 'cautelosa', 79, undefined);
    const deAntes = JSON.parse(escreverSave({ ...saveVazio(), vida: e, vidas: 4 })) as { memoria: { lidas?: unknown }; regua?: unknown };
    delete deAntes.memoria.lidas;
    delete deAntes.regua;
    const lido = lerSave(JSON.stringify(deAntes), c);
    // A régua começa do ponto em que a vida está: o que já tinha sido lido não vira leitura desta sessão.
    expect(lido.regua).toMatchObject({ boas: 0, lidos: 0, ate: e.historico.length });
    expect(avancarRegua(lido.regua!, lido.vida!, c, lido.memoria)).toBe(lido.regua);
    const antigo = catalogoAntigo(c);
    expect(lido.memoria.lidas).toEqual(antigo);
    expect(antigo).toHaveProperty(['primeiro_voto']);
    const depois = c.storylets.filter((s) => c.arquivoDe.get(s.id) === 'storylets/78-liberdade.json');
    expect(depois.length).toBeGreaterThan(100);
    for (const s of depois) expect(antigo).not.toHaveProperty([s.id]);
    // Quem nunca jogou começa com tudo por ver.
    expect(lerSave(JSON.stringify({ versao: 2, vida: null, memoria: { vidas: 0, recencia: {} }, vidas: 0 }), c).memoria.lidas).toEqual({});
  });
  it('a memória inteira cabe em 200 KB: o catálogo todo visto e a régua no teto', () => {
    const memoria = { ...novaMemoria(), lidas: Object.fromEntries(c.storylets.map((s) => [s.id, 99])) };
    const regua = { ...novaRegua(), fichas: 'a'.repeat(TETO_DE_FICHAS * 10), nesta: c.storylets.slice(0, 300).map((s) => s.id) };
    expect(JSON.stringify(memoria).length + JSON.stringify(regua).length).toBeLessThan(200 * 1024);
  });
});

describe('as horas boas', () => {
  it('a régua só lê: a vida medida é a mesma, e medir aos poucos dá o mesmo que medir de uma vez', () => {
    const memoria = novaMemoria();
    const { e } = jogar(c, 'arriscada', 91, memoria);
    const antes = JSON.stringify(e);
    const deUmaVez = avancarRegua(novaRegua(), e, c, memoria);
    expect(JSON.stringify(e)).toBe(antes);
    let aosPoucos = novaRegua();
    for (let n = 40; n < e.historico.length + 40; n += 40) aosPoucos = avancarRegua(aosPoucos, { ...e, historico: e.historico.slice(0, n) }, c, memoria);
    expect(aosPoucos).toEqual(deUmaVez);
    expect(deUmaVez.lidos).toBeGreaterThan(60);
    expect(deUmaVez.boas).toBeGreaterThan(0);
    expect(deUmaVez.boas).toBeLessThanOrEqual(deUmaVez.lidos);
    expect(avancarRegua(deUmaVez, e, c, memoria)).toBe(deUmaVez);
  });
  it('a mesma vida lida de novo não soma hora boa: repetição vale zero', () => {
    const { e } = jogar(c, 'cautelosa', 92, novaMemoria());
    const primeira = avancarRegua(novaRegua(), e, c, novaMemoria());
    const memoria = lembrarVida(novaMemoria(), e, c);
    // A mesma vida de novo, como se fosse outra (a régua troca de vida pela semente e pelo nascimento).
    const segunda = avancarRegua(primeira, { ...e, semente: e.semente + 1 }, c, memoria);
    expect(segunda.lidos).toBeCloseTo(primeira.lidos * 2, 0);
    expect(segunda.boas).toBe(primeira.boas);
  });
  it('a régua vai no save e volta igual', () => {
    const memoria = novaMemoria();
    const { e } = jogar(c, 'primeira', 93, memoria);
    const regua = avancarRegua(novaRegua(), e, c, memoria);
    const lido = lerSave(escreverSave({ ...saveVazio(), vida: e, memoria, vidas: 0, regua }), c);
    expect(lido.regua).toEqual(regua);
  });
});

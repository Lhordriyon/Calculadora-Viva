import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { apresentarStorylet, elegivel } from '../src/motor/storylets.ts';
import { formatarDinheiro, pedidosDiante, porcentagensComparadas } from '../src/motor/texto.ts';
import type { Entrada, EstadoVida } from '../src/motor/tipos.ts';
import { avancarAno, escolher, nascer } from '../src/motor/vida.ts';
import { resumirDiretorias } from '../src/ui/formato.ts';

/** O que a partida de verdade do dono (geração 12, doze empresas) mostrou em 26/12: relatório no lugar de história. */
const c = carregarConteudo();
const linha = (id: number, ref: string, texto: string, ano = 2366): Entrada => ({ id, ano, idade: 63, tipo: 'dinheiro', causa: 'regra', ref, texto }) as Entrada;

describe('a linha do tempo de um grupo grande', () => {
  it('as decisões das diretorias de um ano viram uma linha, com tudo a um toque; o livro não muda', () => {
    const livro = [
      linha(1, 'valor:decidiu', 'A dupla trouxe a sobra.'),
      linha(2, 'conselho:decidiu', 'A CEO Ana pediu à dupla do valor R$ 5 mil para uma loja e ouviu não: 7%.'),
      linha(3, 'conselho:decidiu', 'O CEO Beto pediu à dupla do valor R$ 9 mil para uma loja e levou: 13%.'),
      linha(4, 'casamento', 'Alguém quer casar.'),
      linha(5, 'conselho:decidiu', 'A CEO Ana lançou o produto.', 2367),
    ];
    const antes = JSON.stringify(livro);
    const { resumos, dentro } = resumirDiretorias(livro);
    // O ano sem novidade espera os outros: não vira linha.
    expect([...dentro]).toEqual([2, 3, 5]);
    expect(resumos.get(1)!.entrada.texto).toBe('Sem você, o grupo fez uma obra. A dupla do valor negou um pedido.');
    expect(resumos.get(1)!.detalhes).toHaveLength(3);
    expect(resumos.has(5)).toBe(false);
    // A novidade abre a linha na hora, com o que veio antes dela.
    const comVenda = [...livro, { ...linha(6, 'valor:decidiu', 'A dupla do valor vendeu a Escola da Ana, que perdia 11% do que valia por ano, trouxe R$ 2 mil para a holding e pôs R$ 3 mil num negócio de educação, com o setor em baixa (o preço a 92% do normal).', 2368), idade: 65 }];
    const depois = resumirDiretorias(comVenda);
    expect(depois.resumos.get(6)!.entrada.texto).toBe('Dos 63 aos 65, sem você, o grupo comprou um negócio de educação e vendeu a Escola da Ana.');
    expect(depois.resumos.get(6)!.detalhes).toEqual([`Aos 63: ${livro[4]!.texto}`, expect.stringMatching(/^Aos 65: A dupla/)]);
    expect(JSON.stringify(livro)).toBe(antes);
  });
});

describe('números que se leem', () => {
  it('acima de mil trilhões, quatrilhões', () => {
    expect(formatarDinheiro(999e12)).toBe('R$ 999 trilhões');
    expect(formatarDinheiro(1e15)).toBe('R$ 1 quatrilhão');
    expect(formatarDinheiro(6.638e15)).toBe('R$ 6,6 quatrilhões');
  });
  it('a porcentagem que não chega ao mínimo nunca aparece igual a ele', () => {
    expect(porcentagensComparadas(0.07, 0.1)).toEqual(['7%', '10%']);
    expect(porcentagensComparadas(0.0962, 0.1)).toEqual(['9,6%', '10%']);
    expect(porcentagensComparadas(0.09996, 0.1)).toEqual(['quase 10%', '10%']);
    for (let x = 0.05; x < 0.1; x += 0.0007) expect(porcentagensComparadas(x, 0.1)[0]).not.toBe('10%');
  });
  it('a fila de pedidos grande se diz em vezes', () => {
    expect(pedidosDiante(1.3)).toBe('os pedidos passam 30% do que a empresa entrega');
    expect(pedidosDiante(10)).toBe('os pedidos são 10 vezes o que a empresa entrega');
    expect(pedidosDiante(382)).toBe('os pedidos são mais de cem vezes o que a empresa entrega');
  });
});

function adulto(dinheiro: number): EstadoVida {
  const e = nascer(c, { semente: 5, ano: 2026, origem: { classe: 3 } });
  e.idade = 40;
  e.ano += 40;
  Object.assign(e.entidades['eu']!.n, { dinheiro, divida: 0, renda: 60000, custo: 30000 });
  return e;
}

describe('a história sabe quem você é', () => {
  it('quem tem fortuna não é demitido como quem precisa da rescisão', () => {
    const pobre = adulto(10_000);
    const rico = adulto(900_000_000);
    for (const e of [pobre, rico]) e.entidades['eu']!.q['clt'] = { v: 1, ano: e.ano, idade: e.idade, causa: null };
    const [comum, comFortuna] = ['demissao', 'demissao_com_fortuna'].map((id) => c.porId.get(id)!);
    expect([elegivel(comum!, pobre, undefined), elegivel(comFortuna!, pobre, undefined)]).toEqual([true, false]);
    expect([elegivel(comum!, rico, undefined), elegivel(comFortuna!, rico, undefined)]).toEqual([false, true]);
  });

  it('testar, medir, consertar e só então escalar: cada passo vem do anterior, dois anos depois', () => {
    const e = adulto(900_000_000);
    const passo = (id: string, i: number) => {
      apresentarStorylet(e, c.porId.get(id)!, undefined, 'diretor', []);
      expect(e.pendente!.opcoes[i]!.disponivel, id).toBe(true);
      escolher(e, c, i);
      return e.historico.findLast((h) => h.ref === id)!;
    };
    const teste = passo('testar_uma_ideia', 0);
    expect(e.agenda.find((a) => a.evento === 'a_medida_dos_onibus')).toMatchObject({ ano: e.ano + 2, origem: teste.id });
    // Com um teste em curso, não se abre outro.
    expect(elegivel(c.porId.get('testar_uma_ideia')!, e, undefined)).toBe(false);
    let vistos = 0;
    for (let i = 0; i < 10 && vistos < 2 && e.vivo; i++) {
      avancarAno(e, c);
      while (e.pendente) {
        const ref = e.pendente.storylet;
        const alvo = ref === 'a_medida_dos_onibus' ? 1 : ref === 'os_onibus_de_novo' ? 1 : e.pendente.opcoes.findIndex((o) => o.disponivel);
        if (ref === 'a_medida_dos_onibus' || ref === 'os_onibus_de_novo') vistos++;
        escolher(e, c, alvo);
      }
    }
    expect(vistos).toBe(2);
    expect(e.entidades['eu']!.q['piloto_em_curso']).toBeUndefined();
  });
});

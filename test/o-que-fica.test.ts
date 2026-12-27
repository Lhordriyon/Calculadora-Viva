import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { escreverSave, lerSave, saveVazio } from '../src/jogo/salvar.ts';
import { conferirContas } from '../src/motor/contas.ts';
import { conferirEstado } from '../src/motor/invariantes.ts';
import { eu, pais } from '../src/motor/laboratorio.ts';
import { dinheiroDoMundo } from '../src/motor/moeda.ts';
import { apresentarStorylet, elegivel } from '../src/motor/storylets.ts';
import type { EstadoVida } from '../src/motor/tipos.ts';
import { escolher, nascer } from '../src/motor/vida.ts';

// As histórias de Lúcia, Bia, Ravi e Odete: cada escolha leva só à continuação que ela torna verdadeira.
const c = carregarConteudo();
const RAIZES = ['a_sexta_de_lucia', 'seis_minutos_antes', 'a_cerca_da_mata', 'sessenta_pares'];

function abrir(dinheiro = 5_000): EstadoVida {
  const e = nascer(c, { semente: 17, ano: 2026 });
  e.idade = 28;
  e.ano += 28;
  eu(e).n.dinheiro = dinheiro;
  e.entidades.mercado!.n.dinheiro! -= dinheiroDoMundo(e);
  e.agenda = [];
  return e;
}

/** Percorre todos os caminhos a partir de uma cena, salvando e abrindo no meio de cada uma. */
function caminhos(e: EstadoVida, id: string, causas: number[] = [], trilha: string[] = []): string[][] {
  const s = c.porId.get(id)!;
  const fins: string[][] = [];
  s.escolhas!.forEach((_, i) => {
    const w = structuredClone(e);
    apresentarStorylet(w, s, undefined, 'diretor', causas);
    const lida = lerSave(escreverSave({ ...saveVazio(), vida: w }), c).vida!;
    expect(lida.pendente?.texto).not.toMatch(/[{}]/);
    // Só as cenas novas pedem algo de antes (a garantia que ninguém deu).
    if (id === 'a_sola_que_abriu' && !lida.pendente!.opcoes[i]!.disponivel) return;
    expect(lida.pendente?.opcoes[i]?.disponivel).toBe(true);
    escolher(lida, c, i);
    expect(conferirEstado(lida, c)).toEqual([]);
    for (const h of lida.historico) expect(conferirContas(lida, h)).toEqual([]);
    const cena = lida.historico.findLast((h) => h.ref === id)!;
    if (causas.length) expect(cena.causas).toContain(causas[0]);
    const proximo = lida.agenda.shift();
    if (!proximo) { fins.push([...trilha, id]); return; }
    expect(proximo.origem).toBe(cena.id);
    lida.idade += proximo.ano - lida.ano;
    lida.ano = proximo.ano;
    fins.push(...caminhos(lida, proximo.evento, [proximo.origem!], [...trilha, id]));
  });
  return fins;
}

describe('o que fica', () => {
  it('todo caminho termina, sobrevive ao save e aponta a escolha que o abriu', () => {
    const vistas = new Set<string>();
    for (const raiz of RAIZES) for (const t of caminhos(abrir(), raiz)) {
      expect(t.length).toBeLessThanOrEqual(8);
      expect(t.filter((id) => RAIZES.includes(id))).toHaveLength(1);
      t.forEach((id) => vistas.add(id));
    }
    // As quinze cenas e as que continuam Odete, Lúcia e Bia (59-portas-abertas.json).
    expect(vistas.size).toBe(30);
  });

  it('o favor de uma sexta não vira cobrança, e a cobrança só chega a quem pagou', () => {
    const agenda = (id: string, i: number) => c.porId.get(id)!.escolhas![i]!.resultado!.efeitos!.agendar?.[0]?.evento;
    expect([0, 1, 2].map((i) => agenda('a_sexta_de_lucia', i))).toEqual(['a_cadeira_com_o_seu_nome', 'meia_hora_sem_ninguem', 'o_barco_de_papel']);
    expect([0, 1, 2].map((i) => agenda('meia_hora_sem_ninguem', i))).toEqual(['quem_ficou_ate_mais_tarde', 'a_cobranca_da_escola', undefined]);
  });

  it('com R$ 89 não dá para pagar R$ 90; com R$ 90, dá, e a conta zera', () => {
    for (const [tem, pode] of [[89, false], [90, true]] as const) {
      const e = abrir(tem);
      apresentarStorylet(e, c.porId.get('meia_hora_sem_ninguem')!, undefined, 'diretor', []);
      expect(e.pendente!.opcoes[1]!.disponivel).toBe(pode);
      if (!pode) continue;
      escolher(e, c, 1);
      expect(eu(e).n.dinheiro).toBe(0);
    }
  });

  it('Bia e Ravi só voltam para quem já os conheceu, e a cerca conta a escolha que foi feita', () => {
    const e = abrir();
    const pode = (id: string) => elegivel(c.porId.get(id)!, e, undefined);
    expect(pode('seis_minutos_antes')).toBe(false);
    expect(pode('a_cerca_da_mata')).toBe(false);
    eu(e).q.alerta_do_bairro = { v: 1, ano: e.ano - 2, idade: e.idade - 2, causa: null };
    expect(pode('seis_minutos_antes')).toBe(true);
    for (const [via, palavra] of [[1, 'corredor dos bichos'], [2, 'parque']] as const) {
      pais(e).n.via_mata = via;
      expect(pode('a_cerca_da_mata')).toBe(true);
      const w = structuredClone(e);
      apresentarStorylet(w, c.porId.get('a_cerca_da_mata')!, undefined, 'diretor', []);
      expect(w.pendente!.texto).toContain(palavra);
    }
  });
});

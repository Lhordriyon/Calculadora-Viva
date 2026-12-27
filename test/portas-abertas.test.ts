import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { escreverSave, lerSave, saveVazio } from '../src/jogo/salvar.ts';
import { operar } from '../src/motor/carteira.ts';
import { conferirContas } from '../src/motor/contas.ts';
import { conferirEstado } from '../src/motor/invariantes.ts';
import { eu, pais } from '../src/motor/laboratorio.ts';
import { dinheiroDoMundo } from '../src/motor/moeda.ts';
import { apresentarStorylet, elegivel } from '../src/motor/storylets.ts';
import type { EstadoVida } from '../src/motor/tipos.ts';
import { escolher, nascer } from '../src/motor/vida.ts';

// Seis histórias independentes (I-258): cada caminho termina, com ou sem dinheiro, e só conta o que aconteceu.
const c = carregarConteudo();

function abrir(dinheiro: number, comEmpresa = false): EstadoVida {
  const e = nascer(c, { semente: 23, ano: 2026 });
  e.idade = 40;
  e.ano += 40;
  if (comEmpresa) {
    eu(e).n.dinheiro = 10_000_000;
    operar(e, c, { tipo: 'abrir', setor: 'industria', valor: 600_000 });
    // O resto está na bolsa, disperso.
    e.entidades['empresa']!.n['participacao'] = 0.49;
  }
  eu(e).n.dinheiro = dinheiro;
  e.entidades.mercado!.n.dinheiro! -= dinheiroDoMundo(e);
  e.agenda = [];
  return e;
}

/** Joga todos os caminhos possíveis, salvando e reabrindo antes de cada escolha; devolve as trilhas de cenas. */
function caminhos(e: EstadoVida, id: string, trilha: string[] = []): string[][] {
  const s = c.porId.get(id)!;
  const fins: string[][] = [];
  s.escolhas!.forEach((_, i) => {
    const w = structuredClone(e);
    apresentarStorylet(w, s, undefined, 'diretor', []);
    const lida = lerSave(escreverSave({ ...saveVazio(), vida: w }), c).vida!;
    expect(lida.pendente!.texto).not.toMatch(/[{}]|undefined/);
    expect(lida.pendente!.opcoes.some((o) => o.disponivel)).toBe(true);
    if (!lida.pendente!.opcoes[i]!.disponivel) return;
    escolher(lida, c, i);
    expect(conferirEstado(lida, c)).toEqual([]);
    for (const h of lida.historico) expect(conferirContas(lida, h)).toEqual([]);
    const cena = lida.historico.findLast((h) => h.ref === id)!;
    expect(JSON.stringify(cena.escolha)).not.toMatch(/undefined|\{[a-z]/);
    const proximo = lida.agenda.shift();
    if (!proximo) { fins.push([...trilha, id]); return; }
    expect(proximo.origem).toBe(cena.id);
    lida.idade += proximo.ano - lida.ano;
    lida.ano = proximo.ano;
    fins.push(...caminhos(lida, proximo.evento, [...trilha, id]));
  });
  return fins;
}

describe('a escola de portas abertas', () => {
  it('Odete, Lúcia, a oficina-escola, Bia e a correia terminam por qualquer caminho, sem um real', () => {
    for (const [raiz, cenas] of [['a_folha_rosa', 6], ['dezessete_minutos', 4], ['dois_cartazes', 5], ['antes_do_sinal', 5], ['a_correia', 3]] as const) {
      const vistas = new Set<string>();
      for (const t of [...caminhos(abrir(0), raiz), ...caminhos(abrir(5_000), raiz)]) {
        expect(new Set(t).size).toBe(t.length);
        t.forEach((x) => vistas.add(x));
      }
      expect(vistas.size, raiz).toBe(cenas);
    }
  });

  it('quem perdeu a maioria percorre a assembleia inteira, e a compra só sai com dinheiro', () => {
    const vistas = new Set([...caminhos(abrir(0, true), 'quarenta_e_nove'), ...caminhos(abrir(5_000_000, true), 'quarenta_e_nove')].flat());
    expect(vistas.size).toBe(5);
    for (const [dinheiro, pode] of [[0, false], [5_000_000, true]] as const) {
      const e = abrir(dinheiro, true);
      apresentarStorylet(e, c.porId.get('comprar_de_quem')!, undefined, 'diretor', []);
      const i = e.pendente!.opcoes.findIndex((o) => o.texto.startsWith('Recomprar'));
      expect(e.pendente!.opcoes[i]!.disponivel).toBe(pode);
      if (!pode) continue;
      escolher(e, c, i);
      expect(e.entidades['empresa']!.n['participacao']).toBeGreaterThan(0.5);
    }
  });

  it('a assembleia só chama quem tem menos da metade, e a correia só quem viu uma estação subir', () => {
    const e = abrir(0, true);
    const pode = (id: string) => elegivel(c.porId.get(id)!, e, undefined);
    expect(pode('quarenta_e_nove')).toBe(true);
    e.entidades['empresa']!.n['participacao'] = 0.8;
    expect(pode('quarenta_e_nove')).toBe(false);
    expect(pode('a_correia')).toBe(false);
    pais(e).n['fr_esp_orbita'] = 1;
    expect(pode('a_correia')).toBe(true);
  });

  it('a garantia só se cobra de quem a deu, e o acordo só vale assinado', () => {
    for (const [cena, marca, texto] of [['a_sola_que_abriu', 'garantia_no_conserto', 'Cobrar a garantia'], ['depois_da_assembleia', 'acordo_assinado', 'Exigir o voto'], ['a_caixa_na_prateleira', 'desenho_da_correia', 'Comparar com']] as const) {
      const e = abrir(0, true);
      const ver = () => {
        const w = structuredClone(e);
        apresentarStorylet(w, c.porId.get(cena)!, undefined, 'diretor', []);
        return w.pendente!.opcoes.find((o) => o.texto.startsWith(texto))!.disponivel;
      };
      expect(ver()).toBe(false);
      eu(e).q[marca] = { v: 1, ano: e.ano - 1, idade: e.idade - 1, causa: null };
      expect(ver()).toBe(true);
    }
  });
});

import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { escreverSave, lerSave, saveVazio } from '../src/jogo/salvar.ts';
import { conferirContas } from '../src/motor/contas.ts';
import { escolherDoAno } from '../src/motor/diretor.ts';
import { conferirEstado } from '../src/motor/invariantes.ts';
import { eu } from '../src/motor/laboratorio.ts';
import { dinheiroDoMundo } from '../src/motor/moeda.ts';
import { apresentarStorylet, elegivel } from '../src/motor/storylets.ts';
import type { EstadoVida } from '../src/motor/tipos.ts';
import { empresasDe } from '../src/motor/campos.ts';
import { operar } from '../src/motor/carteira.ts';
import { criarPersonagem } from '../src/motor/pessoas.ts';
import { avancarAno, escolher, nascer } from '../src/motor/vida.ts';

// Envelhecer com escolha, o sapato que molha, a turma da noite, as três noites do irmão, a terça livre e os cinco testes de bairro.
const c = carregarConteudo();
const NOVAS = new Set(['59-vida-inteira', '59-o-que-se-descobre'].flatMap((f) => (JSON.parse(readFileSync(`conteudo/storylets/${f}.json`, 'utf8')) as { id: string }[]).map((x) => x.id)));
const DESCOBERTAS = /pais\.estudo_/;
const s = (id: string) => c.porId.get(id)!;

/** Uma vida de verdade até a idade pedida, sem nada agendado e com o dinheiro pedido na conta. */
function viver(idade: number, dinheiro: number, semente = 17): EstadoVida {
  const e = nascer(c, { semente, ano: 2026 });
  while (e.idade < idade && !e.morte) {
    avancarAno(e, c);
    while (e.pendente) escolher(e, c, e.pendente.opcoes.findIndex((o) => o.disponivel));
  }
  expect(e.morte).toBeNull();
  eu(e).n.dinheiro = dinheiro;
  e.entidades.mercado!.n.dinheiro! -= dinheiroDoMundo(e);
  e.agenda = [];
  return e;
}

/** Percorre todos os caminhos a partir de uma cena, salvando e abrindo no meio de cada uma. */
function caminhos(e: EstadoVida, id: string, ator?: string, causas: number[] = [], trilha: string[] = []): string[][] {
  const fins: string[][] = [];
  s(id).escolhas!.forEach((_, i) => {
    const w = structuredClone(e);
    apresentarStorylet(w, s(id), ator, 'diretor', causas);
    const lida = lerSave(escreverSave({ ...saveVazio(), vida: w }), c).vida!;
    expect(lida.pendente!.texto).not.toMatch(/[{}[\]]/);
    if (!lida.pendente!.opcoes[i]!.disponivel) {
      expect(lida.pendente!.opcoes[i]!.motivo).toBeTruthy();
      return;
    }
    escolher(lida, c, i);
    expect(conferirEstado(lida, c)).toEqual([]);
    for (const h of lida.historico) expect(conferirContas(lida, h)).toEqual([]);
    const cena = lida.historico.findLast((h) => h.ref === id)!;
    expect(JSON.stringify([cena.texto, cena.resultado])).not.toMatch(/[{}]/);
    if (causas.length) expect(cena.causas).toContain(causas[0]);
    const proximo = lida.agenda.shift();
    if (!proximo) { fins.push([...trilha, id]); return; }
    expect(proximo.origem).toBe(cena.id);
    expect(proximo.ator ?? undefined).toBe(ator);
    lida.idade += proximo.ano - lida.ano;
    lida.ano = proximo.ano;
    // A continuação precisa chegar pelo diretor, inclusive a de quem já morreu.
    const vez = structuredClone(lida);
    vez.agenda = [proximo];
    expect(escolherDoAno(vez, c, undefined, [])?.s.id, `${id} → ${proximo.evento}`).toBe(proximo.evento);
    fins.push(...caminhos(lida, proximo.evento, ator, [proximo.origem!], [...trilha, id]));
  });
  return fins;
}

describe('uma vida inteira', () => {
  const vistas = new Set<string>();
  const andar = (e: EstadoVida, raiz: string, ator?: string) => {
    const fins = caminhos(e, raiz, ator);
    expect(fins.length).toBeGreaterThan(0);
    for (const t of fins) {
      expect(t.length).toBeLessThanOrEqual(3);
      t.forEach((id) => vistas.add(id));
    }
  };

  it('todo caminho termina, sobrevive ao save, fecha as contas e aponta a escolha que o abriu', () => {
    const adulta = viver(30, 50_000);
    andar(adulta, 'o_degrau_do_onibus', 'mae');
    andar(viver(8, 100), 'o_sapato_que_molha');
    andar(adulta, 'a_carteira_do_fundo');
    andar(adulta, 'uma_terca_sem_nada');
    const socia = viver(30, 50_000);
    const irmao = criarPersonagem(socia, c, 'irmao', [])!;
    socia.entidades[irmao]!.nascimento = socia.ano - 24;
    operar(socia, c, { tipo: 'abrir', setor: 'comercio', valor: 20_000 } as never);
    socia.agenda = [];
    socia.entidades.mercado!.n.dinheiro! -= dinheiroDoMundo(socia);
    expect(elegivel(s('as_tres_noites_do_irmao'), socia, irmao)).toBe(true);
    for (const vinculo of [5, 100]) {
      const w = structuredClone(socia);
      Object.assign(w.entidades[irmao]!.n, { vinculo });
      andar(w, 'as_tres_noites_do_irmao', irmao);
    }
    const filho = criarPersonagem(socia, c, 'filho', [])!;
    andar(socia, 'a_pasta_dos_filhos', filho);
    Object.assign(empresasDe(socia)[0]!.n, { caixa: 400_000, receita: 600_000 });
    socia.entidades.mercado!.n.dinheiro! -= dinheiroDoMundo(socia);
    andar(socia, 'a_encomenda_grande');
    andar(adulta, 'a_foto_da_fila');
    const luto = viver(30, 50_000);
    const avo = luto.entidades.avo!;
    avo.vivo = false;
    avo.morte = luto.ano - 2;
    avo.q.faleceu = { v: 1, ano: luto.ano - 2, idade: luto.idade - 2, causa: null };
    delete avo.q.ausente;
    luto.entidades.mercado!.n.dinheiro! -= dinheiroDoMundo(luto);
    expect(elegivel(s('a_caixa_de_formas'), luto, 'avo')).toBe(true);
    andar(luto, 'a_caixa_de_formas', 'avo');
    andar(luto, 'o_caderno_de_fiado', 'avo');
    const rica = viver(30, 90_000_000);
    andar(rica, 'inventar_um_desafio');
    for (const x of c.storylets.filter((y) => DESCOBERTAS.test(JSON.stringify(y.condicoes ?? {})) && !y.apenasAgendado && y.id !== 'a_cerca_da_mata')) andar(rica, x.id);
    andar(rica, 'testar_onde_se_mora');
    andar(rica, 'testar_o_que_se_perde');
    for (const x of c.storylets.filter((y) => NOVAS.has(y.id))) expect(vistas, x.id).toContain(x.id);
    for (const id of ['o_banco_da_praca', 'a_janela_da_sala', 'o_ponto_com_rampa', 'onze_passos_secos', 'a_caixa_do_sapato', 'o_trabalho_em_dupla', 'a_prova_da_noite',
      'a_historia_no_almoco', 'o_ano_a_mais', 'a_fila_dos_brinquedos', 'o_convite_da_roda', 'a_medida_das_casas', 'as_casas_de_novo', 'a_medida_da_agua', 'a_agua_de_novo', 'a_medida_das_arvores',
      'as_arvores_de_novo', 'a_medida_da_lingua', 'a_lingua_de_novo', 'a_medida_da_sirene', 'a_sirene_de_novo']) expect(vistas, id).toContain(id);
  });

  it('nenhum fim de teste de bairro deixa outro teste travado', () => {
    for (const id of [...vistas].filter((x) => /^(a_medida|as_casas|a_agua|as_arvores|a_lingua|a_sirene)/.test(x))) for (const o of s(id).escolhas!) {
      for (const r of [o.resultado, o.sucesso, o.fracasso]) if (r) {
        const segue = Boolean(r.efeitos?.agendar);
        expect(segue !== Boolean(r.efeitos?.removerMarcas?.includes('piloto_em_curso')), `${id}: ${o.texto}`).toBe(true);
      }
    }
  });

  it('só quem foi à praça com alguém pode contar das quintas', () => {
    const opcao = s('a_pasta_dos_filhos').escolhas!.find((o) => o.condicoes)!;
    expect(opcao.condicoes!.marcas).toEqual(['foi_junto_a_praca']);
    const gravam = c.storylets.filter((x) => JSON.stringify(x).includes('"foi_junto_a_praca"') && x.id !== 'a_pasta_dos_filhos').map((x) => x.id);
    expect(gravam).toEqual(['o_degrau_do_onibus']);
  });

  it('a turma da noite é para quem parou, e o degrau espera a pessoa envelhecer', () => {
    const e = viver(30, 5_000);
    for (const m of ['cursando', 'formado', 'largou_faculdade', 'trabalhou_cedo']) delete eu(e).q[m];
    expect(elegivel(s('a_carteira_do_fundo'), e, undefined)).toBe(false);
    eu(e).q.largou_faculdade = { v: 1, ano: e.ano - 5, idade: e.idade - 5, causa: null };
    expect(elegivel(s('a_carteira_do_fundo'), e, undefined)).toBe(true);
    const mae = e.entidades.mae!;
    mae.nascimento = e.ano - 60;
    expect(elegivel(s('o_degrau_do_onibus'), e, 'mae')).toBe(false);
    mae.nascimento = e.ano - 78;
    expect(elegivel(s('o_degrau_do_onibus'), e, 'mae')).toBe(true);
  });
});

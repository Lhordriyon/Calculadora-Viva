import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { figurante } from '../src/arte/elenco.ts';
import { retrato } from '../src/arte/gente.ts';
import { lembrancasDe } from '../src/motor/relacoes.ts';
import { atoresPossiveis } from '../src/motor/storylets.ts';
import type { Entrada, EstadoVida } from '../src/motor/tipos.ts';
import { nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();

/** Alguém de 32 anos com uma filha desta idade. */
function comFilha(idade: number): EstadoVida {
  const e = nascer(c, { semente: 12, ano: 2026 });
  e.ano = 2058;
  e.idade = 32;
  const mae = e.entidades['mae']!;
  e.entidades['filho'] = { ...structuredClone(mae), id: 'filho', nome: 'Sofia', genero: 'f', nascimento: e.ano - idade, pessoa: 900, n: { vinculo: 85, magoa: 30, saude: 80 }, q: {}, t: { traco: 'trabalhador' } };
  delete e.entidades['filho']!.morte;
  e.entidades['filho']!.vivo = true;
  return e;
}

/** Cada uma destas foi lida com um filho de qualquer idade: ou serve, ou a cena que a marca já pede a idade. */
const LIDAS = new Set([
  'a_assinatura_na_receita', 'a_giria_de_volta', 'a_hora_da_visita', 'a_lista_de_juramentos', 'a_vaga_que_volta', 'a_vela_de_proposito', 'a_visita_prometida', 'a_volta_de_quem_tentou', 'ajudar_com_a_casa', 'ciumes_do_irmao', 'cobrar_divida', 'confessar_o_exame', 'contaram_do_exame', 'cuidar_da_doenca', 'cuidar_de_doente', 'cuidar_netos', 'devedor_some', 'dois_que_nao_se_falam', 'esperou_por_voce', 'fazer_as_pazes', 'filho_convocado', 'filho_formatura', 'luto_do_filho', 'netos_nas_ferias', 'o_boato_cresceu', 'o_casaco_na_cadeira', 'o_celular_na_gaveta', 'o_convite_de_quem_conseguiu', 'o_dinheiro_entre_eles', 'o_exame_vem_a_tona', 'o_homem_da_escada', 'o_jantar_sem_celular', 'o_luto_que_esperou', 'o_nome_dito_rindo', 'o_quarto_azul', 'o_que_ficou_no_armario', 'o_seu_jeito_nele', 'o_seu_sonho_nas_maos', 'o_sofa_novo', 'o_telefone_de_madrugada', 'o_ultimo_que_vinha', 'onde_enterrar', 'pedir_desculpas', 'presente_certo', 'quem_aprendeu_ensina', 'quem_chamou_foi_outro', 'telefone_de_longe', 'tempo_com_filho', 'um_bicho_para_o_filho', 'visitar_de_longe', 'visitar_o_brasil', 'visitar_o_tumulo',
]);

describe('Quem está na cena tem idade para ela', () => {
  it('criança não chega de visita: nem a de 3 anos, nem quem ainda mora em casa', () => {
    const visitas = c.storylets.filter((s) => s.visita);
    expect(visitas.length).toBeGreaterThan(30);
    for (const s of visitas) {
      for (const anos of [0, 3, 10, 17, 20]) expect(atoresPossiveis(s, comFilha(anos)), `${s.id}, filha de ${anos}`).not.toContain('filho');
      expect(atoresPossiveis(s, comFilha(30)), `${s.id}, filha de 30`).toContain('filho');
    }
  });

  it('toda cena que o Demiurgo monta é uma visita', () => {
    for (const s of c.storylets) if (s.id.startsWith('demiurgo_')) expect(s.visita, s.id).toBe(true);
  });

  it('a cena com um filho diz a idade dele, ou foi lida com um filho de qualquer idade', () => {
    const semIdade = c.storylets.filter((s) => s.ator?.some((a) => /^filho\d*$/.test(a)) && !s.visita && s.condicoes?.['ator.idade'] === undefined).map((s) => s.id);
    expect(semIdade.filter((id) => !LIDAS.has(id)), 'diga a idade da pessoa (`"ator.idade"`) ou marque `"visita": true`').toEqual([]);
  });

  it('ninguém lembra do que viveu no berço, e o save de antes esquece a barraca da filha pequena', () => {
    const feita = (e: EstadoVida, quando: number, ref: string): Entrada => ({ id: 5000 + quando, ano: quando, idade: e.idade - (e.ano - quando), tipo: 'evento', causa: 'escolha', ref, ator: 'filho', texto: '', escolha: { indice: 1, texto: '', resumo: 'trabalhou de graça na barraca de Sofia' }, mudancas: [{ c: 'filho.vinculo', d: 7 }] }) as unknown as Entrada;
    const bebe = comFilha(3);
    bebe.historico.push(feita(bebe, bebe.ano - 1, 'tempo_com_filho'));
    expect(lembrancasDe(bebe, 'filho').boa).toBeUndefined();
    const menina = comFilha(12);
    menina.historico.push(feita(menina, menina.ano - 4, 'demiurgo_barraca_plano'));
    expect(lembrancasDe(menina, 'filho').boa).toBeUndefined();
    menina.historico.push(feita(menina, menina.ano - 3, 'tempo_com_filho'));
    expect(lembrancasDe(menina, 'filho').boa).toBeDefined();
  });

  it('o jeito da criança tem nome de criança', () => {
    for (const t of c.mundo.tracos) {
      expect(t.crianca.f.length, t.id).toBeGreaterThan(3);
      if (!['fragil'].includes(t.id)) expect(t.crianca.f, t.id).not.toBe(t.nome.f);
    }
    expect(readFileSync(new URL('../src/ui/Familia.tsx', import.meta.url), 'utf8')).toContain('traco.crianca');
  });

  it('o retrato da criança tem rosto de criança, e não só roupa', () => {
    // A mesma pessoa com a mesma roupa: o que muda é o rosto.
    const rosto = (idade: number): string => { const q = retrato(figurante('ana', idade, true, 'camiseta')); return Array.from({ length: 20 * 32 }, (_, i) => q.ler(i % 32, Math.floor(i / 32))).join(','); };
    const diferentes = (a: string, b: string): number => { const x = a.split(','); const y = b.split(','); return x.filter((v, i) => v !== y[i]).length; };
    for (const anos of [3, 5, 8]) expect(diferentes(rosto(anos), rosto(25)), `${anos} anos`).toBeGreaterThan(150);
  });
});

/** O que tem data não espera a vez (I-506, I-507): a nave, o fundo da família, a tentação de quem está limpo e o aviso antes da intimação. */
import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { jogar } from '../scripts/tunel-vida.ts';
import { AVISO, INTIMACAO } from '../src/motor/dike.ts';
import { misturar } from '../src/motor/rng.ts';
import type { EstadoVida } from '../src/motor/tipos.ts';

const c = carregarConteudo();
const ESTR = ['primeira', 'cautelosa', 'arriscada', 'aleatoria'] as const;
const vidas = (n: number, sal: number, classe?: number): EstadoVida[] =>
  Array.from({ length: n }, (_, k) => jogar(c, ESTR[k % 4]!, misturar(sal, 506, k), undefined, classe === undefined ? undefined : { classe }).e);
const viu = (e: EstadoVida, id: string) => e.historico.find((h) => h.ref === id);

describe('o que tem data', () => {
  const ricas = vidas(40, 1, 7);

  it('o fundo no nome de quem nasce muito rico abre no começo da vida adulta', () => {
    const adultas = ricas.filter((e) => e.idade >= 30);
    const idades = adultas.map((e) => viu(e, 'fundo_da_familia')?.idade).filter((x) => x !== undefined);
    expect(idades.length / adultas.length).toBeGreaterThan(0.8);
    expect(Math.min(...idades)).toBeGreaterThanOrEqual(21);
    expect(idades.filter((x) => x <= 28).length / idades.length).toBeGreaterThan(0.8);
  });

  it('a doação em vida sai do bolso de quem doa, na mesma entrada', () => {
    // Joga até a prova ficar completa: a doação vem em cerca de uma vida rica em sete, e quarenta vidas davam ora 5, ora 6.
    const daVida = (e: EstadoVida) => [viu(e, 'a_doacao_em_vida')].filter((h) => h?.mudancas?.some((m) => m.c === 'eu.dinheiro' && (m.d ?? 0) > 0));
    const doadas = ricas.flatMap(daVida);
    for (let k = 40; k < 120 && doadas.length <= 5; k++) doadas.push(...daVida(jogar(c, ESTR[k % 4]!, misturar(1, 506, k), undefined, { classe: 7 }).e));
    expect(doadas.length).toBeGreaterThan(5);
    for (const h of doadas) {
      // Só o que veio de quem doa: a dívida que o banco desconta na mesma entrada tem a contraparte dela.
      const entrou = h!.mudancas!.filter((m) => m.c === 'eu.dinheiro' && m.p === h!.ator).reduce((s, m) => s + (m.d ?? 0), 0);
      const saiu = h!.mudancas!.filter((m) => m.c === `${h!.ator}.dinheiro`).reduce((s, m) => s + (m.d ?? 0), 0);
      expect(Math.abs(entrou + saiu)).toBeLessThan(1);
    }
  });

  it('a nave paga parte no ano dela: ninguém espera anos na fila com o lançamento vencido', () => {
    for (const e of vidas(40, 2, 7)) {
      const paga = e.historico.find((h) => h.ref === 'jogada:programa_espacial');
      const vencida = e.agenda.find((a) => a.evento === 'rumo_a_lua' && e.ano - a.ano >= 2);
      expect(paga && vencida, `${e.semente}`).toBeFalsy();
    }
  });

  it('a tentação chega a gente comum, e o aviso vem com o crime de causa', () => {
    // Até 240 vidas; para assim que a prova está completa (a taxa é de uma vida em seis ou sete, medida em 360).
    const TENTACOES = ['a_carga_barata', 'o_recibo_que_ninguem_pediu', 'os_recibos_do_primo', 'o_relogio_que_anda_devagar', 'o_esquema_do_colega'];
    const comuns: EstadoVida[] = [];
    const tentadas = () => comuns.filter((e) => TENTACOES.some((id) => viu(e, id))).length;
    const avisados = () => comuns.flatMap((e) => (viu(e, AVISO) ? [{ e, h: viu(e, AVISO)! }] : []));
    const intimados = () => comuns.filter((e) => viu(e, INTIMACAO)).length;
    for (let k = 0; k < 240 && (tentadas() <= 15 || avisados().length <= 4 || intimados() <= 4); k++) comuns.push(jogar(c, ESTR[k % 4]!, misturar(3, 506, k), undefined).e);
    expect(tentadas()).toBeGreaterThan(15);
    const avisos = avisados();
    expect(avisos.length).toBeGreaterThan(4);
    for (const { e, h } of avisos) {
      const crime = e.historico.find((x) => h.causas?.includes(x.id) && x.mudancas?.some((m) => m.c === 'eu.rastro' && (m.d ?? 0) > 0));
      expect(crime, `${e.semente}`).toBeDefined();
      expect(e.historico.filter((x) => x.ref === AVISO)).toHaveLength(1);
    }
    expect(intimados()).toBeGreaterThan(4);
  }, 120_000);
});

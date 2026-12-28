/**
 * Petra: os erros plantados de propósito. Cada um quebra uma lei na mão, e o guardião daquela lei tem de gritar. Se um
 * destes passar calado, o alarme é que está quebrado. Só o Autor muda este arquivo (a Themis anota).
 */
import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { conferirContas, conferirDividas } from '../src/motor/contas.ts';
import { conferirEstado } from '../src/motor/invariantes.ts';
import { motivoDoNomos } from '../src/motor/nomos.ts';
import type { Entrada, EstadoVida } from '../src/motor/tipos.ts';
import { nascer } from '../src/motor/vida.ts';
import { passo } from './apoio.ts';
import { criarRng } from '../src/motor/rng.ts';

const c = carregarConteudo();

function adulto(): EstadoVida {
  for (let semente = 1; semente < 40; semente++) {
    const e = nascer(c, { semente, ano: 2026 });
    const r = criarRng(semente);
    while (e.vivo && e.idade < 40) passo(e, c, r, 'cautelosa');
    if (e.vivo && e.entidades['mae']) return e;
  }
  throw new Error('nenhuma vida chegou aos 40');
}
const inteira = adulto();
const copia = (): EstadoVida => structuredClone(inteira);

/** Uma lei quebrada na mão, e a palavra que o guardião tem de dizer. */
const PLANTADOS: [string, (e: EstadoVida) => void, RegExp][] = [
  ['dinheiro que ninguém deu', (e) => void (e.entidades['eu']!.n['dinheiro']! += 50_000), /soma|mundo/i],
  ['um número que não é número', (e) => void (e.entidades['eu']!.n['saude'] = Number.NaN), /finito/],
  ['um campo que ninguém declarou', (e) => void (e.entidades['eu']!.n['sorte_secreta'] = 7), /declarado/],
  ['a saúde acima do limite do corpo', (e) => void (e.entidades['eu']!.n['saude'] = 180), /saude/],
  ['o ano fora do lugar', (e) => void (e.ano += 3), /ano|idade/i],
  ['quem morreu sem ano de morte', (e) => void Object.assign(e.entidades['mae']!, { vivo: false, morte: undefined }), /morte|morreu/i],
  ['o filho mais velho que o pai', (e) => void (e.entidades['mae']!.nascimento = e.anoNascimento + 5), /mae|geraç/i],
];

describe('Petra: o alarme toca', () => {
  it('a vida de verdade passa calada', () => {
    expect(conferirEstado(copia(), c)).toEqual([]);
    expect(conferirDividas(copia())).toEqual([]);
    for (const h of inteira.historico) expect(conferirContas(inteira, h)).toEqual([]);
  });
  it.each(PLANTADOS)('%s', (_nome, quebrar, palavra) => {
    const e = copia();
    quebrar(e);
    expect(conferirEstado(e, c).join(' · ')).toMatch(palavra);
  });
  it('um pagamento sem o outro lado', () => {
    const e = copia();
    const h: Entrada = { id: 99999, idade: e.idade, ano: e.ano, tipo: 'evento', causa: 'escolha', texto: '', mudancas: [{ c: 'eu.dinheiro', d: -900 }] };
    expect(conferirContas(e, h).length).toBeGreaterThan(0);
  });
  it('uma história com quem já morreu', () => {
    const e = copia();
    e.entidades['mae']!.vivo = false;
    const s = c.storylets.find((x) => x.id.startsWith('demiurgo_'))!;
    expect(motivoDoNomos(e, { s, ator: 'mae', causas: [] })).not.toBeNull();
  });
});

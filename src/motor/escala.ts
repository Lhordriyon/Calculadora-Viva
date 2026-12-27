/**
 * O tamanho da conta. Um storylet com `escala` cresce com a fortuna (ou com a empresa) de quem o vive: o que está escrito
 * vale até a referência, e dali em diante sobe na mesma proporção, até um teto que ainda faz sentido na história. Quem tem
 * menos que a referência paga o que está escrito, sempre. O número que o texto diz ({preco}) é o mesmo que sai da conta.
 */
import { investidoDe } from './campos.ts';
import type { Efeitos, Escolha, Resultado, Storylet } from './esquema.ts';
import type { EstadoVida } from './tipos.ts';

/** Nenhum acontecimento pede mais do que esta parte do PIB: o país não tem onde gastar isso num ano. */
const PARTE_DO_PIB = 0.01;

/** Dois algarismos, para o preço caber numa frase ("R$ 1,2 bi"). */
function redondo(v: number): number {
  if (v === 0) return 0;
  const casa = 10 ** (Math.floor(Math.log10(Math.abs(v))) - 1);
  return Math.round(v / casa) * casa;
}

/** O que muda com a escala em cada bloco de efeitos. Com a fortuna de base, só o que sai; com a empresa, também o que entra nela. */
function mudarEfeitos(ef: Efeitos | undefined, base: 'fortuna' | 'empresa', f: (v: number) => number): Efeitos | undefined {
  if (!ef) return ef;
  const r: Efeitos = { ...ef };
  if (r.dinheiro !== undefined && r.dinheiro < 0) r.dinheiro = f(r.dinheiro);
  if (r.transferir?.de === 'eu' && r.transferir.valor !== undefined) r.transferir = { ...r.transferir, valor: f(r.transferir.valor) };
  if (base === 'empresa') {
    if (r.divida !== undefined && r.divida > 0) r.divida = f(r.divida);
    if (r.negocio?.aporte !== undefined) r.negocio = { ...r.negocio, aporte: f(r.negocio.aporte) };
    const valor = r['empresa.valor'];
    if (typeof valor === 'number') r['empresa.valor'] = f(valor);
  }
  return r;
}

function mudarStorylet(s: Storylet, f: (v: number) => number): Storylet {
  const base = s.escala!.base ?? 'fortuna';
  const res = <T extends Resultado | undefined>(r: T): T => (r?.efeitos ? { ...r, efeitos: mudarEfeitos(r.efeitos, base, f) } : r);
  const escolha = (esc: Escolha): Escolha => {
    const min = esc.condicoes?.dinheiro?.min;
    return {
      ...esc,
      ...(esc.condicoes && min !== undefined ? { condicoes: { ...esc.condicoes, dinheiro: { ...esc.condicoes.dinheiro, min: f(min) } } as Escolha['condicoes'] } : {}),
      ...(esc.efeitos ? { efeitos: mudarEfeitos(esc.efeitos, base, f) } : {}),
      ...(esc.resultado ? { resultado: res(esc.resultado) } : {}),
      ...(esc.sucesso ? { sucesso: res(esc.sucesso) } : {}),
      ...(esc.fracasso ? { fracasso: res(esc.fracasso) } : {}),
    };
  };
  return {
    ...s,
    ...(s.valores ? { valores: Object.fromEntries(Object.entries(s.valores).map(([k, v]) => [k, f(v)])) } : {}),
    ...(s.escolhas ? { escolhas: s.escolhas.map(escolha) } : {}),
  };
}

const maiorCache = new WeakMap<Storylet, number>();

/** O maior valor que a escala mexe neste storylet: é ele que encontra o teto primeiro. */
function maiorValor(s: Storylet): number {
  let m = maiorCache.get(s);
  if (m === undefined) {
    m = 0;
    mudarStorylet(s, (v) => ((m = Math.max(m!, Math.abs(v))), v));
    maiorCache.set(s, m);
  }
  return m;
}

/** Quantas vezes o valor escrito, para quem vive isto agora. Sem `escala`, ou abaixo da referência, é 1. */
export function escalaDe(e: EstadoVida, s: Storylet): number {
  if (!s.escala) return 1;
  const eu = e.entidades['eu']!;
  const conta = Math.max(0, eu.n['dinheiro'] ?? 0);
  // A opção que pede dinheiro na conta mede pela conta: quem tem tudo aplicado não pode achar a porta fechada pelo tamanho.
  const pelaConta = s.escolhas?.some((x) => x.condicoes?.dinheiro?.min !== undefined) ?? false;
  const tem = s.escala.base === 'empresa' ? (e.entidades['empresa']?.n['valor'] ?? 0) : conta + (pelaConta ? 0 : investidoDe(eu));
  const pib = e.entidades['pais']?.n['pib'];
  const teto = Math.min(s.escala.teto, pib ? pib * PARTE_DO_PIB : Infinity);
  return Math.max(1, Math.min(tem / s.escala.referencia, teto / Math.max(1, maiorValor(s))));
}

/** O storylet com as contas no tamanho dado (o mesmo objeto quando não muda nada). */
export function naEscala(s: Storylet, fator: number | undefined): Storylet {
  return !s.escala || fator === undefined || fator <= 1 ? s : mudarStorylet(s, (v) => redondo(v * fator));
}

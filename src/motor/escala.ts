/**
 * O tamanho da conta. Um storylet com `escala` cresce com a fortuna (ou com a empresa) de quem o vive: o que está escrito
 * vale até a referência, e dali em diante sobe na mesma proporção, até um teto que ainda faz sentido na história. Quem tem
 * menos que a referência paga o que está escrito, sempre. O número que o texto diz ({preco}) é o mesmo que sai da conta.
 * Com a base `crime`, quem confessa devolve o que o crime rendeu, até onde o bolso alcança: a propina de R$ 1,5 milhão não se
 * devolve com R$ 15 mil (I-496).
 * Com a base `renda`, o que cresce é o que o trabalho paga: a hora extra de quem ganha dez vezes mais vale dez vezes mais.
 */
import { naMao } from './bolso.ts';
import { rendeuDosCrimes } from './dike.ts';
import { precoDaViagem } from './fora.ts';
import type { Efeitos, Escolha, Resultado, Storylet } from './esquema.ts';
import type { Entidade, EstadoVida } from './tipos.ts';

/** Nenhum acontecimento pede mais do que esta parte do PIB: o país não tem onde gastar isso num ano. */
const PARTE_DO_PIB = 0.01;

/** Dois algarismos, para o preço caber numa frase ("R$ 1,2 bi"). */
function redondo(v: number): number {
  if (v === 0) return 0;
  const casa = 10 ** (Math.floor(Math.log10(Math.abs(v))) - 1);
  return Math.round(v / casa) * casa;
}

type Base = 'fortuna' | 'empresa' | 'renda' | 'crime';
/** O bloco em que a pessoa acerta as contas com a justiça: o rastro vai a zero. */
const ACERTO = -100;

/** O que muda com a escala em cada bloco de efeitos. Com a fortuna de base, só o que sai; com a empresa, também o que entra nela; com a renda, só o que entra. */
function mudarEfeitos(ef: Efeitos | undefined, base: Base, f: (v: number) => number): Efeitos | undefined {
  if (!ef) return ef;
  const r: Efeitos = { ...ef };
  if (base === 'renda') {
    if (r.dinheiro !== undefined && r.dinheiro > 0) r.dinheiro = f(r.dinheiro);
    if (r.investir !== undefined && r.investir > 0) r.investir = f(r.investir);
    return r;
  }
  if (base === 'crime') {
    if (r['eu.rastro'] === ACERTO && r.dinheiro !== undefined) r.dinheiro = f(r.dinheiro);
    return r;
  }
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
    ...(s.efeitos ? { efeitos: mudarEfeitos(s.efeitos, base, f) } : {}),
    ...(s.sucesso ? { sucesso: res(s.sucesso) } : {}),
    ...(s.fracasso ? { fracasso: res(s.fracasso) } : {}),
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
  if (s.escala.base === 'crime') return Math.max(1, Math.min(rendeuDosCrimes(e), naMao(e), s.escala.teto) / s.escala.referencia);
  // A porta da escolha e o preço dela medem a mesma coisa: o que se tem à mão (bolso.ts).
  const tem = s.escala.base === 'empresa' ? (e.entidades['empresa']?.n['valor'] ?? 0) : s.escala.base === 'renda' ? (e.entidades['eu']?.n['renda'] ?? 0) : naMao(e);
  const pib = e.entidades['pais']?.n['pib'];
  const teto = Math.min(s.escala.teto, pib ? pib * PARTE_DO_PIB : Infinity);
  return Math.max(1, Math.min(tem / s.escala.referencia, teto / Math.max(1, maiorValor(s))));
}

/** O storylet com as contas no tamanho dado (o mesmo objeto quando não muda nada). */
export function naEscala(s: Storylet, fator: number | undefined): Storylet {
  return !s.escala || fator === undefined || fator <= 1 ? s : mudarStorylet(s, (v) => redondo(v * fator));
}

/** O golpe do tamanho do negócio (`perdaAte`): o que o fator leva não passa de tantos anos do que o trabalho paga. */
function comPerda(e: EstadoVida, s: Storylet): Storylet {
  if (s.perdaAte === undefined) return s;
  const tem = naMao(e);
  const piso = tem > 0 ? Math.max(0, 1 - (s.perdaAte * (e.entidades['eu']?.n['renda'] ?? 0)) / tem) : 0;
  const ef = (x: Efeitos): Efeitos => {
    if (x.patrimonioFator === undefined || x.patrimonioFator >= 1) return x;
    const r: Efeitos = { ...x };
    r.patrimonioFator = Math.max(x.patrimonioFator, piso);
    return r;
  };
  const res = <T extends Resultado | undefined>(r: T): T => (r?.efeitos ? { ...r, efeitos: ef(r.efeitos) } : r);
  return {
    ...s,
    ...(s.escolhas
      ? { escolhas: s.escolhas.map((x) => ({ ...x, ...(x.efeitos ? { efeitos: ef(x.efeitos) } : {}), ...(x.resultado ? { resultado: res(x.resultado) } : {}), ...(x.sucesso ? { sucesso: res(x.sucesso) } : {}), ...(x.fracasso ? { fracasso: res(x.fracasso) } : {}) })) }
      : {}),
  };
}

const viajaCache = new WeakMap<Storylet, boolean>();

/** O storylet com a viagem no preço de quem mora onde a pessoa mora: o que o botão diz, o que a porta pede e o que sai da conta são o mesmo número. */
export function comViagem(e: EstadoVida, escrito: Storylet, ator: string | undefined): Storylet {
  const s = comPerda(e, escrito);
  let viaja = viajaCache.get(s);
  if (viaja === undefined) viajaCache.set(s, (viaja = JSON.stringify([s.efeitos, s.escolhas]).includes('"viagem"')));
  if (!viaja) return s;
  const en: Entidade | undefined = ator ? e.entidades[ator] : undefined;
  const ef = (x: Efeitos): Efeitos => {
    if (!x.viagem) return x;
    const r: Efeitos = { ...x };
    delete r.viagem;
    r.dinheiro = (x.dinheiro ?? 0) - precoDaViagem(en, x.viagem);
    return r;
  };
  return {
    ...s,
    ...(s.efeitos ? { efeitos: ef(s.efeitos) } : {}),
    ...(s.escolhas
      ? {
          escolhas: s.escolhas.map((esc) => {
            const v = esc.resultado?.efeitos?.viagem;
            if (!v) return esc;
            const porta = esc.condicoes?.dinheiro?.min !== undefined ? { condicoes: { ...esc.condicoes, dinheiro: { ...esc.condicoes.dinheiro, min: precoDaViagem(en, v) } } as Escolha['condicoes'] } : {};
            return { ...esc, ...porta, resultado: { ...esc.resultado!, efeitos: ef(esc.resultado!.efeitos!) } };
          }),
        }
      : {}),
  };
}

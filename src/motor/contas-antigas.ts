// As contas antigas: quando o save enche, o jogo cobra as contas de muito tempo atrás em vez de apagá-las.
//
// Cobrar é fechar: os lançamentos de um ano velho que eram só conta (a operação repetida, a contabilidade do ano)
// viram um lançamento por assunto, com a soma de cada um. Nada do que causou alguma coisa entra: a cena, a escolha,
// a entrada que outra cita, a que uma qualidade ou um contrato apontam ficam como estão. O estado não muda, e o livro
// continua fechando (começo + soma das variações = estado final), porque a soma de cada campo e de cada contraparte
// é a mesma.
//
// Quem chama é o save, e só quando passa do teto (jogo/salvar.ts): abaixo dele, o livro fica inteiro.

import type { Entrada, EstadoVida, Mudanca } from './tipos.ts';

/** Só conta velha fecha: o lançamento precisa ter pelo menos esta idade. */
export const ANOS_PARA_FECHAR = 20;

/** Os números de entrada que alguém ainda usa: a causa de outra entrada, de uma qualidade, de um contrato, da agenda. */
function citadas(e: EstadoVida): Set<number> {
  const usadas = new Set<number>();
  for (const h of e.historico) {
    for (const k of h.causas ?? []) usadas.add(k);
    if (typeof h.porque === 'number') usadas.add(h.porque);
  }
  // Fora do livro, qualquer número guardado pode ser uma entrada: na dúvida, ela fica.
  const visitar = (x: unknown): void => {
    if (typeof x === 'number') {
      if (Number.isInteger(x) && x >= 0 && x < e.proximoId) usadas.add(x);
    } else if (Array.isArray(x)) for (const y of x) visitar(y);
    else if (typeof x === 'object' && x !== null) for (const y of Object.values(x)) visitar(y);
  };
  for (const [k, v] of Object.entries(e)) if (k !== 'historico' && k !== 'entidades') visitar(v);
  for (const en of Object.values(e.entidades)) {
    // Os números dos campos (dinheiro, saúde) não são entradas; os das qualidades e das listas podem ser.
    for (const [k, v] of Object.entries(en)) if (k !== 'n') visitar(v);
  }
  return usadas;
}

/** É só conta: nem cena, nem escolha, nem resposta, nem notícia de regra com nome (a conquista, o marco). */
function soConta(h: Entrada): boolean {
  if (h.instancia || h.escolha || h.resposta || h.cobra || h.resultado || h.detalhe) return false;
  if (h.tipo === 'dinheiro') return true;
  return h.tipo === 'regra' && h.ref === 'ano';
}

/** A soma das variações, por campo e por contraparte; o que não é número (o texto, a qualidade) fica na ordem. */
function somar(listas: Mudanca[][]): Mudanca[] {
  const somas = new Map<string, Mudanca>();
  const resto: Mudanca[] = [];
  for (const lista of listas)
    for (const m of lista) {
      if (m.d === undefined || m.q !== undefined || m.t !== undefined || m.r !== undefined) {
        resto.push(m);
        continue;
      }
      const chave = `${m.c}\u0000${m.p ?? ''}`;
      const ja = somas.get(chave);
      if (ja) ja.d = (ja.d ?? 0) + m.d;
      else somas.set(chave, { ...m });
    }
  return [...[...somas.values()].filter((m) => m.d !== 0), ...resto];
}

export interface Cobranca {
  /** Quantos lançamentos viraram soma. */
  fechados: number;
  /** De que ano a que ano. */
  de: number;
  ate: number;
}

/**
 * Fecha as contas de um ano velho: os lançamentos que eram só conta viram um por assunto, com a soma. Devolve a vida
 * com o livro mais curto (a mesma, se não havia o que fechar) e o que foi fechado.
 */
export function cobrarContasAntigas(e: EstadoVida, anos: number = 1): { vida: EstadoVida; cobranca: Cobranca | null } {
  const limite = e.ano - ANOS_PARA_FECHAR;
  const usadas = citadas(e);
  // Os anos velhos que ainda têm o que fechar, do mais antigo para o mais novo.
  const porAno = new Map<number, Map<string, Entrada[]>>();
  for (const h of e.historico) {
    if (h.ano >= limite || !soConta(h) || usadas.has(h.id) || h.ref === undefined) continue;
    let doAno = porAno.get(h.ano);
    if (!doAno) porAno.set(h.ano, (doAno = new Map()));
    const lista = doAno.get(h.ref);
    if (lista) lista.push(h);
    else doAno.set(h.ref, [h]);
  }
  const escolhidos = [...porAno.entries()]
    .filter(([, doAno]) => [...doAno.values()].some((lista) => lista.length > 1))
    .sort((a, b) => a[0] - b[0])
    .slice(0, anos);
  if (!escolhidos.length) return { vida: e, cobranca: null };
  const fora = new Set<number>();
  const nova = new Map<number, Entrada>();
  let fechados = 0;
  for (const [ano, doAno] of escolhidos)
    for (const lista of doAno.values()) {
      if (lista.length < 2) continue;
      const primeira = lista[0]!;
      for (const h of lista.slice(1)) fora.add(h.id);
      fechados += lista.length;
      const inflacao = lista.reduce((s, h) => s + (h.inflacao ?? 0), 0);
      const empresarial = lista.reduce((s, h) => s + (h.variacaoEmpresarial ?? 0), 0);
      nova.set(primeira.id, {
        id: primeira.id,
        idade: primeira.idade,
        ano,
        tipo: primeira.tipo,
        causa: primeira.causa,
        ref: primeira.ref!,
        texto: `As contas de ${ano} foram fechadas: ${lista.length} lançamentos do mesmo assunto viraram um só, com a soma de todos. O primeiro deles: ${primeira.texto}`,
        resumo: `contas de ${ano} fechadas`,
        ...(primeira.ator ? { ator: primeira.ator } : {}),
        mudancas: somar(lista.map((h) => h.mudancas ?? [])),
        ...(inflacao ? { inflacao } : {}),
        ...(empresarial ? { variacaoEmpresarial: empresarial } : {}),
        ...(lista.every((h) => h.calada) ? { calada: true as const } : {}),
      });
    }
  if (!fechados) return { vida: e, cobranca: null };
  const historico = e.historico.filter((h) => !fora.has(h.id)).map((h) => nova.get(h.id) ?? h);
  return { vida: { ...e, historico }, cobranca: { fechados, de: escolhidos[0]![0], ate: escolhidos[escolhidos.length - 1]![0] } };
}

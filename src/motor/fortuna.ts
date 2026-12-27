/**
 * Brincar de deus: o que só dá para fazer com muito dinheiro (a festa do
 * século, uma fundação, a cura de uma doença, um foguete, uma cidade nova,
 * eleger um presidente, salvar o país, fundar um país). Cada jogada é um
 * storylet do tipo "jogada": a folha Dinheiro mostra as que valem agora, com o
 * preço; escolher uma opção aplica a escolha na hora, sem gastar a ficha do
 * ano, e a causa é do jogador. O mundo responde com o que a jogada agenda e
 * com eventos que leem a marca que ela deixa.
 *
 * As jogadas na empresa (a condição exige a empresa: um conselho, um mural de
 * problemas, sair de cena) aparecem na seção Empresa; o custo delas pode sair
 * da própria empresa (`empresaFator`), não da conta.
 */
import type { Conteudo } from './conteudo.ts';
import { tipoDe } from './conteudo.ts';
import { contexto } from './contexto.ts';
import { empresaDe } from './empresa.ts';
import type { Storylet } from './esquema.ts';
import { sucessaoPendente } from './sucessao.ts';
import { aplicarEscolha, custoDaEscolha, elegivel, marcarVisto, opcoesDe } from './storylets.ts';
import { capitalizar, renderizar } from './texto.ts';
import type { Entrada, EstadoVida, OpcaoPendente } from './tipos.ts';

export type OperacaoJogada = { tipo: 'jogada'; id: string; escolha: number };

export function ehOperacaoDeJogada(op: { tipo: string }): op is OperacaoJogada {
  return op.tipo === 'jogada';
}

export interface JogadaDisponivel {
  s: Storylet;
  texto: string;
  /** A opção mais barata que custa alguma coisa (o "a partir de" da lista). */
  preco: number;
  opcoes: OpcaoPendente[];
  /** O preço de cada opção (0 = de graça). */
  custos: number[];
  /** O que cada opção tira do valor da empresa (0 = nada). */
  daEmpresa: number[];
}

/** Jogada na empresa: a condição exige a empresa, e ela aparece na seção Empresa, não em Brincar de deus. */
export function ehDaEmpresa(s: Storylet): boolean {
  return Object.keys(s.condicoes ?? {}).some((k) => k.startsWith('empresa.'));
}

/** As jogadas do poder (o golpe, o autogolpe, a coroa): aparecem na folha de Carreira e poder, não na do Dinheiro. */
export function ehDoPoder(s: Storylet): boolean {
  return s.folha === 'poder';
}

export function precoDe(s: Storylet): number {
  const custos = (s.escolhas ?? []).map(custoDaEscolha).filter((x) => x > 0);
  return custos.length > 0 ? Math.min(...custos) : 0;
}

/** As jogadas que valem agora, da mais barata à mais cara. */
export function jogadasDe(e: EstadoVida, c: Conteudo): JogadaDisponivel[] {
  if (!e.vivo || e.pendente) return [];
  const espera = sucessaoPendente(e);
  return c.jogadas
    .filter((s) => elegivel(s, e, undefined) && !(espera && ehDoPoder(s)))
    .map((s) => {
      const ctx = contexto(e, { ator: undefined, valores: s.valores, trechos: s.trechos });
      const valor = empresaDe(e)?.n['valor'] ?? 0;
      const daEmpresa = (s.escolhas ?? []).map((x) => Math.max(0, 1 - (x.efeitos?.empresaFator ?? 1)) * valor);
      return { s, texto: capitalizar(renderizar(s.texto, ctx)), preco: precoDe(s), opcoes: opcoesDe(e, s, undefined, ctx), custos: (s.escolhas ?? []).map(custoDaEscolha), daEmpresa };
    })
    .sort((a, b) => a.preco - b.preco);
}

export function motivoParaNaoOperarJogada(e: EstadoVida, c: Conteudo, op: OperacaoJogada): string | null {
  const s = c.porId.get(op.id);
  if (!s || tipoDe(s) !== 'jogada') return 'essa jogada não existe';
  if (!elegivel(s, e, undefined)) return 'agora não dá';
  // Quem herdou um trono responde a ele antes: sem isto, dava para financiar um golpe contra a própria coroa.
  if (ehDoPoder(s) && sucessaoPendente(e)) return 'antes, responda se quer o trono que herdou';
  const opcao = opcoesDe(e, s, undefined)[op.escolha];
  if (!opcao) return 'escolha uma opção';
  return opcao.disponivel ? null : (opcao.motivo ?? 'agora não dá');
}

/** Faz a jogada (já conferida): a entrada é do jogador, como as operações da folha, e leva a escolha e o desfecho. */
export function jogar(e: EstadoVida, c: Conteudo, op: OperacaoJogada): Entrada {
  const s = c.porId.get(op.id)!;
  const ctx = contexto(e, { ator: undefined, valores: s.valores, trechos: s.trechos });
  const opcao = opcoesDe(e, s, undefined, ctx)[op.escolha]!;
  marcarVisto(e, s, undefined);
  return aplicarEscolha(e, c, s, op.escolha, { tipo: 'dinheiro', ref: `jogada:${s.id}`, instancia: s.id, texto: capitalizar(renderizar(s.texto, ctx)), opcao: opcao.texto });
}

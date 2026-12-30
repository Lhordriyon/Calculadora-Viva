/**
 * Kairós (I-294): a decisão grande tem prazo. Quem pede um tempo para pensar deixa a pergunta aberta: ela espera na
 * agenda, com o ano em que vence, e quem joga responde quando quiser. Se o ano chega sem resposta, a vida responde
 * sozinha (o storylet `silencio` da opção), e a causa é o tempo pedido. Não decidir também é uma decisão.
 */
import { contexto } from './contexto.ts';
import { atende } from './condicoes.ts';
import type { Conteudo } from './conteudo.ts';
import type { Escolha } from './esquema.ts';
import { novaEntrada, lancar } from './livro.ts';
import { apresentarStorylet } from './storylets.ts';
import { renderizar } from './texto.ts';
import type { Entrada, EstadoVida, ItemAgenda, Mudanca } from './tipos.ts';

export interface OperacaoPrazo {
  tipo: 'responder';
  /** O storylet que espera a resposta. */
  evento: string;
}

export function ehOperacaoDePrazo(op: { tipo: string }): op is OperacaoPrazo {
  return op.tipo === 'responder';
}

export interface Espera {
  evento: string;
  /** O assunto, no meio da frase ("a sociedade com Joana"). */
  assunto: string;
  ano: number;
  item: ItemAgenda;
}

const daEspera = (c: Conteudo, evento: string): NonNullable<Escolha['espera']> | undefined => c.porId.get(evento)?.escolhas?.find((x) => x.espera)?.espera;

/** O que espera a resposta de quem joga, do prazo mais curto para o mais longo. */
export function esperasDe(e: EstadoVida, c: Conteudo): Espera[] {
  return e.agenda
    .flatMap((item) => {
      // O prazo vencido já foi respondido pelo silêncio, mesmo que a cena dele ainda espere a vez na fila, que a remarca (I-518).
      const prazo = item.desde ?? item.ano;
      const x = item.responde && prazo >= e.ano ? daEspera(c, item.responde) : undefined;
      return x ? [{ evento: item.responde!, assunto: renderizar(x.assunto, contexto(e, { ator: item.ator })), ano: item.ano, item }] : [];
    })
    .sort((a, b) => a.ano - b.ano);
}

export function motivoParaNaoResponder(e: EstadoVida, c: Conteudo, op: OperacaoPrazo): string | null {
  const x = esperasDe(e, c).find((y) => y.evento === op.evento);
  if (!x) return 'ninguém espera essa resposta';
  if (e.pendente) return 'responda primeiro ao que aconteceu este ano';
  // "Deixar para o ano que vem" e responder na mesma tarde contradizia a própria resposta (I-508). Quem tem só um ano ainda pode.
  if (x.item.ano > e.ano + 1 && e.historico.some((h) => h.id === x.item.origem && h.ano === e.ano)) return 'você acabou de pedir um tempo: a resposta é a partir do ano que vem';
  if (x.item.ator && e.entidades[x.item.ator]?.vivo === false) return 'quem perguntou já morreu';
  if (!atende(c.porId.get(op.evento)!.condicoes, e, x.item.ator)) return 'a vida mudou, e a pergunta não cabe mais';
  return null;
}

/** Volta ao assunto: a pergunta abre de novo, sem a opção de pedir mais tempo. */
export function responder(e: EstadoVida, c: Conteudo, op: OperacaoPrazo): Entrada {
  const x = esperasDe(e, c).find((y) => y.evento === op.evento)!;
  const reg: Mudanca[] = [];
  const entrada = novaEntrada(e, { tipo: 'regra', causa: 'acao', ref: 'prazo:responder', texto: `Você voltou ao assunto: ${x.assunto}.` });
  entrada.calada = true;
  if (x.item.origem !== null) entrada.causas = [x.item.origem];
  e.agenda.splice(e.agenda.indexOf(x.item), 1);
  lancar(e, entrada, reg);
  apresentarStorylet(e, c.porId.get(op.evento)!, x.item.ator, 'diretor', x.item.origem !== null ? [x.item.origem] : [], undefined, c);
  // É a mesma conversa: a pergunta volta como foi feita, sem outro sorteio das alternâncias. No mesmo ano, ela ainda está na tela.
  const pedido = e.historico.find((h) => h.id === x.item.origem);
  if (e.pendente && pedido?.texto) e.pendente.texto = pedido.ano === e.ano ? `Você voltou ao assunto: ${x.assunto}.` : `A pergunta ainda está de pé: ${x.assunto}. ${pedido.texto}`;
  return entrada;
}

/** Esta entrada é a pergunta que voltou porque quem joga pediu um tempo: não é repetição, é a mesma história respondida. */
export function retomada(e: EstadoVida, h: Entrada): boolean {
  return (h.causas ?? []).some((id) => {
    const pedido = e.historico.find((x) => x.id === id);
    return pedido !== undefined && pedido.id < h.id && pedido.instancia === h.instancia && pedido.escolha !== undefined;
  });
}

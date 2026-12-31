/** A conta dos votos (I-554), uma só para a folha, o conselho e a cena: o que cada lote faz com a sua parte, quanto custa e
 * quem autoriza. `controle.ts` negocia com ela; `campos.ts` a mostra. */
import { donaDe, investidoDe, reservaOperacional, valorDasParticipacoes } from './campos.ts';
import type { Entidade, EstadoVida } from './tipos.ts';

export type Modalidade = 'cancelar'|'comprar';
export const eps = 1e-9;
/** O motivo que se resolve com dinheiro de outra empresa do grupo ou com o de quem joga: as regras comparam com ele. */
export const SEM_CAIXA = 'Não sobra caixa depois da reserva e das dívidas.';
export const parte = (x:Entidade) => x.n.participacao ?? 1;
export const precoIntegral = (e:EstadoVida,x:Entidade) => Math.max(0,x.n.valor ?? 0)+valorDasParticipacoes(e,x);

/** O capital dividido em votos: a mesma conta da folha, contada em ações (I-554). */
export const VOTOS = 10_000;
export const votosDe = (p:number) => Math.round(p*VOTOS);
/** Quem compra soma o lote; quem cancela divide o mesmo por menos ações. */
export const depoisDoLote = (antes:number, lote:number, modalidade:Modalidade) => modalidade==='comprar' ? antes+lote : antes/Math.max(eps,1-lote);
/** O menor lote, em votos, que passa da metade. Empate não é maioria. */
export function votosParaMaioria(antes:number, modalidade:Modalidade):number {
  const seus=votosDe(antes);
  if(seus*2>VOTOS)return 0;
  return modalidade==='comprar' ? Math.floor(VOTOS/2)-seus+1 : VOTOS-2*seus+1;
}
// Um balanço com sobra pontual não basta. Guardar o giro, o serviço da
// dívida e um ano de perda antes de autorizar uma saída de capital.
// A reserva já inclui o que está preso em garantia de obra e na pesquisa.
export const folga=(e:EstadoVida,x:Entidade)=>{
  const n=x.n;
  const protegido = reservaOperacional(e,x) + (n.divida ?? 0) + Math.max(0,-(n.lucro ?? 0));
  return Math.min((n.caixa ?? 0)-protegido, (n.valor ?? 0)-(x.q.holding ? 0 : 6000));
};
export const disponivelParaCapital=(e:EstadoVida,x:Entidade)=>Math.max(0,folga(e,x));

/** Cancelar ações sem ter a maioria pede o voto dos outros: só pelo valor justo e sem deixar a empresa descoberta. */
export const sociosConcordam=(e:EstadoVida,x:Entidade,fator:number):boolean => parte(x)>.5 || !!x.q.acordo_de_acionistas ||
  (fator<=1+eps && (x.n.lucro ?? 0)>=-disponivelParaCapital(e,x)*.2 && !(x.n.divida && (x.n.caixa ?? 0)<x.n.divida*1.5));

/** O preço de um lote contado em votos, pelo valor justo. */
export const precoDosVotos=(e:EstadoVida,x:Entidade,votos:number)=>Math.ceil(precoIntegral(e,x)*votos/VOTOS);

/** Por que o lote não pode ser negociado: primeiro a autorização, depois o que está à venda, depois o caixa de quem paga. */
export function motivoDosVotos(e:EstadoVida,x:Entidade,modalidade:Modalidade,votos:number):string {
  const mercado=1-parte(x)-(x.n.participacao_socia ?? 0);
  if(donaDe(x)!=='eu')return 'Essa parte não é sua direto.';
  if(!(votos>=1) || !(precoIntegral(e,x)>1))return 'Não há preço para negociar.';
  if(modalidade==='cancelar' && !sociosConcordam(e,x,1))return 'Os outros sócios não aceitam vender à empresa agora.';
  if(votos/VOTOS>mercado+eps)return 'Não há tantas ações à venda.';
  const preco=precoDosVotos(e,x,votos);
  const eu=e.entidades.eu!;
  return preco>(modalidade==='comprar' ? Math.max(0,eu.n.dinheiro ?? 0)+investidoDe(eu) : disponivelParaCapital(e,x)) ? (modalidade==='comprar' ? 'Falta dinheiro na sua conta.' : SEM_CAIXA) : '';
}


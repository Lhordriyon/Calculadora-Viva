/** Reconquista de participação. Toda cotação considera as empresas abaixo
 * da emissora. Os valores individuais do jogo NÃO incluem essas participações.
 * Negociação de lote privado e recompra em bolsa usam as mesmas contas. */
import { donaDe, empresasDe, parteEfetiva, refDaEmpresa, valorDasParticipacoes } from './campos.ts';
import { controladoraEmpresa } from './grupo.ts';
import { definirNumero, definirTexto, somar } from './livro.ts';
import { mandatoDoConselho, reserva } from './mandato-sisic.ts';
import { controladaPor, entidadeDaDona } from './societario.ts';
import { formatarDinheiro as reais } from './texto.ts';
import type { Entidade, EstadoVida, Mudanca } from './tipos.ts';

export const METAS = [0,51,75,100] as const;
export type Meta = typeof METAS[number];
const eps = 1e-9;
/** O motivo que se resolve com dinheiro de outra empresa do grupo ou com o de quem joga: as regras comparam com ele. */
export const SEM_CAIXA = 'Não sobra caixa depois da reserva e das dívidas.';
export const percentual = (n:number) => (n*100).toLocaleString('pt-BR',{maximumFractionDigits:2})+'%';
export const parte = (x:Entidade) => x.n.participacao ?? 1;
export const precoIntegral = (e:EstadoVida,x:Entidade) => Math.max(0,x.n.valor ?? 0)+valorDasParticipacoes(e,x);
export function metaDoGrupo(e:EstadoVida): Meta {
  const t = e.entidades.eu!.t;
  if (mandatoDoConselho(e) !== 'geral') return 0;
  // Quem joga precisa da maioria, não de tudo: 75% e 100% custam caixa que faria falta e só vêm por escolha.
  const meta = Number(t.controle_v || 51);
  return METAS.find(v=>v===meta) ?? 0;
}

export function caminhoDoDono(e:EstadoVida,x:Entidade) {
  const caminho:Entidade[]=[];
  for(let atual:Entidade|undefined=x; atual && !caminho.includes(atual); atual=controladoraEmpresa(e,atual)) caminho.unshift(atual);
  const fraca = caminho.find(a=>parte(a)<=.5 && !a.q.acordo_de_acionistas);
  const origem = caminho.find(a=>parte(a)<1-eps);
  return {caminho,fraca,origem,efetiva:parteEfetiva(e,x)};
}

// Um balanço com sobra pontual não basta. Guardar o giro, o serviço da
// dívida e um ano de perda antes de autorizar uma saída de capital.
// A reserva já inclui o que está preso em garantia de obra e na pesquisa.
const folga=(e:EstadoVida,x:Entidade)=>{
  const n=x.n;
  const protegido = reserva(e,x) + (n.divida ?? 0) + Math.max(0,-(n.lucro ?? 0));
  return Math.min((n.caixa ?? 0)-protegido, (n.valor ?? 0)-(x.q.holding ? 0 : 6000));
};
export const disponivelParaCapital=(e:EstadoVida,x:Entidade)=>Math.max(0,folga(e,x));

export interface Oferta {
  x:Entidade;
  pagadora:Entidade;
  modalidade:'cancelar'|'comprar';
  vendedor:string;
  preco:number;
  antes:number;
  depois:number;
  lote:number;
  daSocia:number;
  fator:number;
  meta:number;
  falta:number;
  /** Não há ações à venda que cheguem para a meta. */
  semOferta:boolean;
  /** Onde a parte chegaria se a outra empresa pagasse (0 = não há essa saída). */
  outra:number;
  /** A parte do caixa livre da pagadora que cabe nesta compra. */
  fracao:number;
  motivo:string;
}

/** Quem paga as ações: a própria empresa, que as cancela, ou a dona dela, que fica com elas. Sem escolha, o caminho que dá mais voto. */
export type Pagadora='empresa'|'dona';

export function cotar(e:EstadoVida,x:Entidade,objetivo:Meta,quem?:Pagadora):Oferta {
  const antes=parte(x);
  const meta=Math.min(objetivo/100,antes<.51-eps ? .51 : antes<.75-eps ? .75 : 1);
  const base=precoIntegral(e,x);
  const mae=controladoraEmpresa(e,x);
  const socia=x.n.participacao_socia ?? 0;
  // 1 − 0,48 − 0,51 dá um fio mais que 0,01 no computador, e esse fio custava R$ 1.
  const mercado=Math.max(0,Math.round((1-antes-socia)*1e9)/1e9);
  const parceira=!!x.t.socia && socia>eps && mercado<eps;
  const vendedora=parceira ? entidadeDaDona(e,x.t.socia!) : undefined;
  const vendedor=parceira ? vendedora?.nome ?? 'Sócia minoritária' : x.q.na_bolsa ? 'Bolsa' : 'Sócios externos';
  const n=x.n;
  const risco=e.entidades.pais!.q;
  const aperto=!!(risco.crise || risco.recessao);
  const urgente=antes<.51-eps;
  const retorno=(n.lucro ?? 0)/Math.max(1,base);
  // A contraparte exige prêmio quando o negócio é rentável ou há conflito.
  // O vendedor disperso aceita a cotação da própria empresa. Com juros altos
  // e pouca demanda por ações há desconto. O conselho pode recusar o lote.
  const conflito=Math.min(1,Math.max(0,(vendedora?.n.magoa ?? 0)/100));
  const fator=1+(parceira ? .025+conflito*.14+Math.min(.05,Math.max(0,retorno)*.25) : 0)
    -(risco.crise ? .06 : risco.recessao ? .03 : 0);
  const maximo=urgente ? 1.095 : 1+Math.min(.06,Math.max(0,retorno)*.55);
  const teto=base*fator;
  const fracao=urgente ? .85 : e.entidades.eu!.t.prioridade_v==='caixa' ? .18 : aperto ? .18 : .32;
  const limite=(a:Entidade)=>Math.floor(disponivelParaCapital(e,a)*fracao);
  // O acionista minoritário pode fazer oferta, mas não mandar no caixa.
  // Para cancelar papéis sem maioria, os demais votam a favor somente
  // dentro do valor justo e se não houver prejuízo sem cobertura.
  const acordo = antes>.5 || !!x.q.acordo_de_acionistas ||
    (fator<=1+eps && (n.lucro ?? 0)>=-disponivelParaCapital(e,x)*.2 && !(n.divida && (n.caixa ?? 0)<n.divida*1.5));
  const caixa=acordo ? limite(x) : 0;
  const habilitada = mae ? controladaPor(e,mae) : donaDe(x)==='eu';
  const daMae=mae && habilitada && !mae.t.pais ? limite(mae) : 0;
  // No cancelamento a antiga participação p vira p/(1-lote).
  // Na compra direta pela mãe, ela passa a ter p+lote.
  // As duas contas valem para o que está mesmo à venda: com pouca oferta, comprar rende mais voto que cancelar.
  const oferta=parceira ? socia : mercado;
  const ganhoDireto=Math.min(daMae/Math.max(teto,1),meta-antes,oferta);
  const cancelar=Math.min(caixa/Math.max(teto,1),Math.max(0,1-antes/Math.max(meta,eps)),oferta);
  const ganhoIndireto=antes/Math.max(eps,1-cancelar)-antes;
  const direta=!!mae && (quem ? quem==='dona' : daMae>0 && ganhoDireto>=ganhoIndireto-eps);
  const pagadora=direta ? mae! : x;
  const precisa=Math.max(0,direta ? meta-antes : 1-antes/Math.max(meta,eps));
  const liquido=direta ? daMae : caixa;
  const lote=Math.max(0,Math.min(precisa,oferta,liquido/Math.max(teto,1)));
  const preco=Math.min(liquido,Math.ceil(Math.round(teto*lote*100)/100));
  const depois=direta ? antes+lote : antes/Math.max(eps,1-lote);
  // O dinheiro que falta é o do que está à venda; o resto depende de outro sócio querer vender.
  const falta=Math.max(0,Math.ceil(Math.round(Math.min(precisa,oferta)*teto*100)/100)-liquido);
  const semOferta=precisa>oferta+eps;
  const outra=direta ? (cancelar>eps ? antes+ganhoIndireto : 0) : (ganhoDireto>eps ? antes+ganhoDireto : 0);
  const motivo=quem==='dona' && !mae ? 'Ela não tem outra empresa como dona.' : !empresasDe(e).includes(x) ? 'Empresa fora do grupo.' :
    !habilitada ? 'Recuperar primeiro o controle da empresa acima.' :
    !objetivo ? 'Recompras suspensas.' : antes>=meta-eps ? 'Meta atingida.' :
    !(antes>0) || !(base>1) ? 'A empresa não vale nada hoje: não há preço para negociar.' :
    n.ano_recompra_v===e.ano ? 'Já houve uma compra neste ano. A próxima, só no ano que vem.' :
    (x.t.pais && e.entidades[x.t.pais]?.q.sancao) ? 'Compra suspensa por sanção.' :
    parceira && (x.t.socia?.startsWith('#') || x.t.socia==='eu') ? 'Essa parte já é do seu grupo.' :
    fator>maximo+eps ? vendedor+' pede '+percentual(fator)+' do que a empresa vale. O conselho paga até '+percentual(maximo)+'.' :
    !direta && !acordo ? 'Os outros sócios não aceitam vender à empresa agora.' :
    !urgente && (n.lucro ?? 0)<0 ? 'A empresa está no prejuízo. Primeiro, voltar ao lucro.' :
    preco<1 || lote<eps ? SEM_CAIXA : '';
  return {x,pagadora,modalidade:direta?'comprar':'cancelar',vendedor,preco,antes,depois,lote,fracao,
    daSocia:parceira?lote:0,fator,meta,falta,semOferta,outra,motivo};
}

// Recalcular imediatamente antes de gastar. O dinheiro sai uma vez e o
// vendedor externo recebe pela conta de mercado, como nas aquisições.
export function liquidar(e:EstadoVida,reg:Mudanca[],x:Entidade,objetivo:Meta,quem?:Pagadora) {
  const o=cotar(e,x,objetivo,quem);
  if(o.motivo) return null;
  const {pagadora,preco,modalidade,lote,antes,depois}=o;
  const resto=Math.max(0,(x.n.participacao_socia ?? 0)-o.daSocia);
  const nova=modalidade==='cancelar' ? resto/(1-lote) : resto;
  somar(e,reg,pagadora.id,'caixa',-preco,'recompra','mercado');
  somar(e,reg,pagadora.id,'valor',-preco,'recompra');
  definirNumero(e,reg,x.id,'participacao_socia',nova,'recompra');
  if(x.t.socia && nova<=eps) definirTexto(e,reg,x.id,'socia','');
  definirNumero(e,reg,x.id,'participacao',Math.min(1-nova,depois),'recompra');
  definirNumero(e,reg,x.id,'ano_recompra_v',e.ano);
  const acao=modalidade==='comprar' ? pagadora.nome+' comprou uma parte de '+x.nome : x.nome+' recomprou e cancelou ações';
  const texto=(antes<=.5 && modalidade==='cancelar' ? 'Com aprovação dos sócios, ' : '')+acao+' por '+reais(preco)+' ('+o.vendedor+'). A participação '+(donaDe(x)==='eu'?'direta do dono':'da controladora')+
    ' passou de '+percentual(antes)+' para '+percentual(parte(x))+'.';
  return {texto,preco,pagadora};
}

/** Cada recompra do ano com o preço dela: quem conta o ano não precisa adivinhar pelo livro. */
export interface Compra { x:Entidade; preco:number }

export function deliberarControle(e:EstadoVida,reg:Mudanca[],grupo:readonly Entidade[],falas:string[],compras:Compra[]=[]) {
  const objetivo=metaDoGrupo(e);
  const comprometidas=new Set<string>();
  if(!objetivo)return comprometidas;
  const alvos=grupo.filter(x=>parte(x)<objetivo/100-eps).map(x=>({x,valor:precoIntegral(e,x)}))
    .sort((a,b)=>Number(parte(b.x)<=.5)-Number(parte(a.x)<=.5)|| b.valor-a.valor);
  for(const {x} of alvos) {
    // Primeiro atacar a diluição que se transmite ao restante da cadeia.
    const {fraca}=caminhoDoDono(e,x);
    if(fraca && fraca!==x)continue;
    if(parte(x)<objetivo/100-eps) {
      const urgente=parte(x)<.51-eps;
      if (urgente) comprometidas.add(x.id);
      // Trazer apenas o excesso das subsidiárias integrais. Os recursos
      // continuam dentro do grupo e não há receita de vendas nem lucro novo.
      const ref=refDaEmpresa(x);
      const cotacao=cotar(e,x,objetivo);
      if ((urgente || x.q.holding) && (!cotacao.motivo || cotacao.motivo===SEM_CAIXA) && cotacao.modalidade==='cancelar') {
        for(const filha of grupo) {
          // Quanto ainda falta agora, com o que as outras já mandaram, e o que precisa subir para a parte liberada pagar.
          const agora=cotar(e,x,objetivo);
          if(agora.falta<=0 || agora.modalidade!=='cancelar' || (agora.motivo && agora.motivo!==SEM_CAIXA))break;
          const precisa=Math.ceil(agora.falta/agora.fracao)+Math.ceil(Math.max(0,-folga(e,x)));
          if(donaDe(filha)!==ref || parte(filha)<1-eps || (filha.n.lucro ?? 0)<=0 ||
            (filha.t.pais && e.entidades[filha.t.pais]?.q.sancao))continue;
          const expandindo=(filha.n.demanda ?? 0)>(filha.n.capacidade ?? 0);
          const v=Math.floor(Math.min(disponivelParaCapital(e,filha)*(urgente ? .45 : expandindo ? .08 : .25),precisa));
          if(v<1)continue;
          somar(e,reg,filha.id,'caixa',-v,'resgate_grupo',x.id);
          somar(e,reg,filha.id,'valor',-v,'resgate_grupo');
          somar(e,reg,x.id,'caixa',v,'resgate_grupo',filha.id);
          somar(e,reg,x.id,'valor',v,'resgate_grupo');
          if(urgente) comprometidas.add(filha.id);
          falas.push(filha.nome+' mandou '+reais(v)+' do que sobrava no caixa para '+x.nome+'.');
        }
      }
    }
    const feito=liquidar(e,reg,x,objetivo);
    if(feito) {
      if (parte(x)<.51-eps) comprometidas.add(feito.pagadora.id);
      compras.push({x,preco:feito.preco});
      falas.push(feito.texto);
    } else falas.push(x.nome+' continua em '+percentual(parte(x))+'. '+cotar(e,x,objetivo).motivo);
  }
  return comprometidas;
}

// Um único débito por lote. A baixa no valor e o crédito do mercado
// são contrapartidas e não representam novas operações.
export function contarLotes(reg:readonly Mudanca[] = [],ref?:string) {
  const pagos=reg.filter(m=>m.r==='recompra' && m.c.endsWith('.caixa') && (m.d ?? 0)<0).length;
  return pagos || Number(ref==='empresa:recomprar');
}

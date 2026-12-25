/** Fusão por troca de ações. A lista nacional mistura companhias já em
 * operação e companhias agregadas ao resto do setor. Só no fechamento
 * uma empresa agregada ganha sede, estrutura e livro individuais. */
import { empresasDe, donaDe, refDaEmpresa, valorDasParticipacoes } from './campos.ts';
import { disponivelParaCapital, parte, percentual, precoIntegral } from './controle.ts';
import type { Conteudo } from './conteudo.ts';
import { analiseDoCade } from './demonstracoes.ts';
import { diluirAcionistas, fundar, lugarLivre, moverEmpresa } from './empresa.ts';
import { definirTexto, ganhar, perder, somar } from './livro.ts';
import { incorporadas, maioresEmpresasDoPais } from './mundo-das-empresas.ts';
import { economiaDo, espacoNoMercado } from './negocio.ts';
import { IMPOSTO_DA_EMPRESA } from './regras.ts';
import { mudarDona } from './societario.ts';
import { formatarDinheiro as reais } from './texto.ts';
import type { EstadoVida, Mudanca } from './tipos.ts';

export type Uniao = {acao:'uniao'; empresa:string; alvo:string; mista:boolean};

export function ofertaNacional(e:EstadoVida,c:Conteudo,op:Uniao) {
  const x=empresasDe(e).find(a=>a.id===op.empresa && donaDe(a)==='eu' && !a.t.pais);
  const alvo=maioresEmpresasDoPais(e,c).find(a=>a.chave===op.alvo && !a.seu);
  if(!x || !alvo?.setor || !alvo.chave || typeof op.mista!=='boolean')return;
  const setor=alvo.setor;
  const existente=Object.values(e.entidades).find(a=>a.tipo==='empresa' && a.vivo!==false &&
    'r'+(a.registro ?? a.id)===op.alvo && a.id.startsWith('empresaR'));
  if(!existente && !op.alvo.startsWith('n'))return;
  // A mesma estimativa de uma empresa madura usada em garantirFundamentos.
  const eco=economiaDo(c.setores.get(setor));
  const capacidade=alvo.valor/Math.max(1,eco.multiplo*Math.max(.03,(eco.margem-eco.fixo-.04)*(1-IMPOSTO_DA_EMPRESA)));
  const id='empresaR_proposta';
  const virtual={...x,id,t:{setor},n:{},q:{}};
  const demanda=Math.min(espacoNoMercado(e,c,virtual),capacidade*.95);
  const visto=existente ? e : {...e,entidades:{...e.entidades,[id]:{...virtual,n:{demanda}}}};
  const cade=analiseDoCade(visto,c,setor,existente?.id ?? id);
  const valor=Math.round(alvo.valor+(existente ? valorDasParticipacoes(e,existente) : 0));
  const custo=Math.ceil(valor*.01);
  const livre=disponivelParaCapital(e,x);
  const base=precoIntegral(e,x)-custo;
  const dinheiro=op.mista ? Math.max(0,Math.floor(Math.min(livre-custo,valor*.5))) : 0;
  const emitida=(valor-dinheiro)/Math.max(1,base+valor-dinheiro);
  const depois=Math.max(0,parte(x)*(1-emitida));
  const motivo=!lugarLivre(e) ? 'Abra espaço no grupo para a nova subsidiária.' :
    e.historico.some(h=>h.ano===e.ano && h.ref==='horizonte:uniao') ? 'Aguarde o próximo exercício para integrar outra empresa.' :
    existente && (donaDe(existente).startsWith('#') || existente.t.socia) ? 'O bloco exige acordo com outra controladora.' :
    cade.decisao==='barrada' || cade.decisao==='condicao' ? 'Concentração excessiva. A união exige desinvestimento prévio.' :
    !existente && demanda<capacidade*.6 ? 'A procura livre no setor não sustenta a operação proposta.' :
    !valor || base<valor*.25 ? 'A contraparte exige que a compradora valha pelo menos um quarto do negócio.' :
    custo>livre ? 'Sem caixa para a integração acima da reserva.' :
    op.mista && !dinheiro ? 'Sem excedente para a parte em dinheiro.' : '';
  return {x,alvo,existente,valor,custo,dinheiro,emitida,depois,motivo,cade};
}

export function fecharUniao(e:EstadoVida,c:Conteudo,op:Uniao,reg:Mudanca[],origem:number) {
  const o=ofertaNacional(e,c,op);
  if(!o || o.motivo) throw Error('A proposta de fusão mudou.');
  const {x,alvo,existente,valor,custo,dinheiro,emitida}=o;
  const vaga=lugarLivre(e)!;
  const antes=parte(x);
  if(existente){
    moverEmpresa(e,reg,existente.id,vaga);
    mudarDona(e,reg,e.entidades[vaga]!,refDaEmpresa(x),1);
    if (e.entidades[vaga]!.q.guerra) perder(e,reg,vaga,'guerra');
  } else {
    fundar(e,c,reg,{setor:alvo.setor!,valor,dona:refDaEmpresa(x),madura:true},origem,vaga,alvo.nome);
    definirTexto(e,reg,'pais','integradas_v',[...incorporadas(e),op.alvo].join(','));
  }
  if(dinheiro) somar(e,reg,x.id,'caixa',-dinheiro,'aquisicao','mercado');
  somar(e,reg,x.id,'caixa',-custo,'integracao','mercado');
  somar(e,reg,x.id,'valor',-dinheiro-custo,'fusao');
  diluirAcionistas(e,reg,x,emitida);
  perder(e,reg,x.id,'fundiu');
  ganhar(e,reg,x.id,'fundiu',origem);
  return {texto:x.nome+' incorporou '+alvo.nome+' como subsidiária integral. Pagou '+reais(valor-dinheiro)+
    ' em ações, '+reais(dinheiro)+' em dinheiro e '+reais(custo)+' na integração. Sua participação passou de '+
    percentual(antes)+' para '+percentual(parte(x))+'.',resumo:'União com '+alvo.nome};
}

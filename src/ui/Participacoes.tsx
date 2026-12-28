import { useState } from 'preact/hooks';
import { donaDe, empresasDe, parteEfetiva } from '../motor/campos.ts';
import type { Operacao } from '../motor/carteira.ts';
import type { Conteudo } from '../motor/conteudo.ts';
import { caminhoDoDono, cotar, METAS, metaDoGrupo, parte, percentual, precoIntegral, SEM_CAIXA, type Pagadora } from '../motor/controle.ts';
import { liquidoDe } from '../motor/empresa.ts';
import { mandatoDoConselho } from '../motor/mandato-sisic.ts';
import { maioresEmpresasDoPais } from '../motor/mundo-das-empresas.ts';
import { controladaPor } from '../motor/societario.ts';
import { formatarDinheiro as reais } from '../motor/texto.ts';
import type { Entidade, EstadoVida } from '../motor/tipos.ts';
import { ofertaNacional, type Uniao } from '../motor/uniao.ts';

type Props = { vida:EstadoVida; aoOperar:(op:Operacao)=>void };

function Negociacao({vida,x,aoOperar}:Props & {x:Entidade}) {
  const [pedido,confirmar]=useState('');
  const meta=metaDoGrupo(vida);
  const objetivo=meta && parte(x)<meta/100 ? meta : 100;
  const [escolhida,pagar]=useState<Pagadora|undefined>();
  const caminhos=(['empresa','dona'] as const).map(quem=>({quem,o:cotar(vida,x,objetivo,quem)})).filter(a=>!a.o.motivo);
  const melhor=cotar(vida,x,objetivo);
  const paga=caminhos.length>1 ? escolhida ?? (melhor.modalidade==='comprar' ? 'dona' : 'empresa') : undefined;
  const o=paga ? cotar(vida,x,objetivo,paga) : melhor;
  const chave=[x.registro,vida.ano,o.preco,o.lote,o.pagadora.registro].join('/');
  const direto=donaDe(x)==='eu';
  const aporte=direto && o.antes<.51 ? Math.ceil(precoIntegral(vida,x)*(.51-o.antes)/.49) : 0;
  const chavePessoal='aporte/'+chave+'/'+aporte;
  const efeito=empresasDe(vida).filter(a=>a!==x && caminhoDoDono(vida,a).caminho.includes(x)).length;
  const sim=pedido===chave;
  return <div class="posicao-oferta">
    <div class="sisic-linha"><strong>{x.nome}</strong><b>{percentual(o.antes)}{!o.motivo && ' → '+percentual(o.depois)}</b></div>
    <div class="posicao-barra" aria-hidden="true">
      <i style={{width:percentualCss(o.motivo ? o.antes : o.depois)}} />
      <i style={{width:percentualCss(o.antes)}} />
    </div>
    <small>{direto ? 'Em seu nome' : 'Em nome da empresa que é dona dela'}{efeito ? '. Muda também '+efeito+(efeito===1?' empresa que ela tem':' empresas que ela tem') : ''}</small>
    {o.motivo ? <p class="nota">{o.motivo}</p> : <>
      {paga && <>
        <p class="nota">Quem paga?</p>
        <div class="v-abas" role="group" aria-label="Quem paga as ações">{caminhos.map(a=>
          <button key={a.quem} type="button" aria-pressed={a.quem===paga} onClick={()=>{pagar(a.quem);confirmar('')}}>{a.o.pagadora.nome} · {percentual(a.o.depois)}</button>)}</div>
        <p class="nota ensina">O número é a parte com que você fica em cada caminho.</p>
      </>}
      <p>{o.pagadora.nome} compra {percentual(o.lote)} de volta por <b>{reais(o.preco)}</b>. Quem vende: {o.vendedor}.</p>
      {sim && <>
        <p>Sobram {reais((o.pagadora.n.caixa ?? 0)-o.preco)} no caixa de {o.pagadora.nome}. Da sua conta não sai nada.</p>
        {o.modalidade==='cancelar' && <p class="nota ensina">A empresa compra as próprias ações e as rasga. As suas continuam as mesmas, e valem uma parte maior.</p>}
        {o.semOferta && <p class="nota">Só {percentual(o.lote)} está à venda agora. Chegar a {percentual(o.meta)} depende de outro sócio querer vender.</p>}
        {o.falta>0 && <p class="nota">Para chegar a {percentual(o.meta)} ainda faltariam {reais(o.falta)}.</p>}
      </>}
      <button class="botao secundario" type="button" disabled={!!vida.pendente || vida.idade<18}
        onClick={()=>{ if(!sim)return confirmar(chave); confirmar(''); aoOperar({tipo:'horizonte',acao:'lote',empresa:x.id,meta:objetivo,...(paga ? {paga} : {})}); }}>
        {sim ? 'Confirmar compra' : 'Comprar esta parte'}
      </button>
      {sim && <button class="botao secundario" type="button" onClick={()=>confirmar('')}>Cancelar</button>}
    </>}
    {aporte>0 && o.antes>0 && o.depois<.51-1e-9 && (!o.motivo || o.motivo===SEM_CAIXA) &&
      <details>
        <summary>Ou com o seu dinheiro</summary>
        <p>{reais(aporte)} da sua conta para o caixa de {x.nome}, em troca de ações novas. Você chega a 51%.</p>
        {aporte>liquidoDe(vida) ? <p class="nota">Você não tem esse dinheiro.</p> : <>
          {pedido===chavePessoal && <p>O dinheiro sai da sua conta e, se faltar, do que você tem investido. Confirma?</p>}
          <button type="button" class="botao secundario" disabled={!!vida.pendente || vida.idade<18}
            onClick={()=>{if(pedido!==chavePessoal)return confirmar(chavePessoal); confirmar('');aoOperar({tipo:'aportar',empresa:x.id,valor:aporte})}}>
            {pedido===chavePessoal ? 'Confirmar com o meu dinheiro' : 'Pôr o meu dinheiro'}</button>
          {pedido===chavePessoal && <button type="button" class="botao secundario" onClick={()=>confirmar('')}>Cancelar</button>}
        </>}
      </details>}
  </div>;
}
const percentualCss=(p:number)=>Math.max(0,Math.min(100,p*100))+'%';

export function Posicao({vida,x,aoOperar}:Props & {x:Entidade}) {
  const {caminho,efetiva,fraca,origem}=caminhoDoDono(vida,x);
  const alvo=fraca ?? origem;
  const proxima=alvo ? cotar(vida,alvo,metaDoGrupo(vida) || 100) : undefined;
  const via=caminho.reduce((s,a)=>s*parte(a),1);
  if(!alvo && caminho.length===1) return null;
  return <div class="posicao-dono">
    <h4>Como você chega a {percentual(efetiva)}</h4>
    <ol>{caminho.map((a,i)=><li key={a.id}><b>{percentual(parte(a))}</b> de {a.nome} {i===0?'em seu nome':'via '+caminho[i-1]!.nome}</li>)}</ol>
    {efetiva-via>1e-7 && <small>Por outros caminhos, você tem mais {percentual(efetiva-via)}.</small>}
    <p>{controladaPor(vida,x) ? 'Você manda nela.' : fraca ? 'Você não manda nela: falta maioria na '+fraca.nome+'.' : 'Você recebe parte do lucro, mas não manda.'}</p>
    {alvo && alvo!==x && proxima && !proxima.motivo && via>0 && Math.abs(efetiva-via)<1e-7 &&
      <p>Com a compra em {alvo.nome}, sua parte aqui vai a <b>{percentual(via*proxima.depois/proxima.antes)}</b>.</p>}
    {alvo && <Negociacao vida={vida} x={alvo} aoOperar={aoOperar} />}
  </div>;
}

/** Uma empresa com sócios, em palavras: quanto é seu, quem manda e de quem é o caixa. Comprar mais fica dentro. */
function EmpresaComSocios({vida,x,aoOperar}:Props & {x:Entidade}) {
  const manda=controladaPor(vida,x);
  const seus=parteEfetiva(vida,x);
  const {fraca}=caminhoDoDono(vida,x);
  return <details>
    <summary>{manda ? `Você manda na ${x.nome}` : `Você não manda na ${x.nome}`} · {percentual(seus)} seus</summary>
    <p class="nota">De cada R$ 100 de lucro distribuído, {reais(seus*100)} chegam a você.{' '}
      {manda ? 'Nas decisões, a sua palavra basta.' : fraca && fraca!==x ? `Quem decide são os outros sócios, porque falta maioria na ${fraca.nome}.` : 'Quem decide são os outros sócios, até você passar da metade.'}{' '}
      O caixa, de {reais(x.n.caixa ?? 0)}, é da empresa, não seu.</p>
    <Negociacao vida={vida} x={x} aoOperar={aoOperar} />
  </details>;
}

export function Participacoes({vida,aoOperar}:Props) {
  const geral=mandatoDoConselho(vida)==='geral';
  const meta=metaDoGrupo(vida);
  const comSocios=empresasDe(vida).filter(x=>parteEfetiva(vida,x)<1-1e-9)
    .sort((a,b)=>Number(controladaPor(vida,a))-Number(controladaPor(vida,b)) || precoIntegral(vida,b)-precoIntegral(vida,a));
  if(!comSocios.length) return null;
  const sem=comSocios.filter(x=>!controladaPor(vida,x));
  return <>
    {sem.length>0 && <div class="posicao-alerta">
      <strong>{sem.length===1 ? `Você não manda na ${sem[0]!.nome}` : `Você não manda em ${sem.length} empresas`}</strong>
      <small>{geral && meta ? 'O conselho compra de volta a maioria assim que houver caixa e quem venda.' : 'Para voltar a mandar, é preciso passar da metade.'}</small>
    </div>}
    <details>
      <summary>Quem manda em cada empresa</summary>
      {geral && <>
        <div class="v-abas" role="group" aria-label="Até quanto o conselho compra">{METAS.map(p=>
          <button type="button" key={p} aria-pressed={p===meta} disabled={!!vida.pendente} onClick={()=>aoOperar({tipo:'horizonte',acao:'controle',meta:p})}>{p?p+'%':'Não comprar'}</button>)}</div>
        <p class="nota">Até quanto de cada empresa o conselho compra para você. Com 51%, você já manda; o resto só aumenta a sua parte no lucro.</p>
      </>}
      {comSocios.map(x=><EmpresaComSocios key={x.id} vida={vida} x={x} aoOperar={aoOperar} />)}
    </details>
  </>;
}

export function UniaoNacional({vida,conteudo,aoOperar}:Props & {conteudo:Conteudo}) {
  const [aberta,abrir]=useState(false);
  const [emissora,selecionar]=useState('');
  const [rival,negociar]=useState('');
  const [mista,mudar]=useState(false);
  const [pedido,confirmar]=useState('');
  const sedes=aberta ? empresasDe(vida).filter(a=>donaDe(a)==='eu' && !a.t.pais).sort((a,b)=>precoIntegral(vida,b)-precoIntegral(vida,a)) : [];
  const lista=aberta ? maioresEmpresasDoPais(vida,conteudo).filter(a=>!a.seu && a.chave) : [];
  const x=sedes.find(a=>a.id===emissora) ?? sedes[0];
  const alvo=lista.find(a=>a.chave===rival) ?? lista[0];
  const op:Uniao={acao:'uniao',empresa:x?.id ?? '',alvo:alvo?.chave ?? '',mista};
  const p=aberta ? ofertaNacional(vida,conteudo,op) : null;
  const chave=[x?.registro,op.alvo,mista,p?.valor,p?.depois,vida.ano].join('/');
  const sim=pedido===chave;
  return <details onToggle={ev=>{abrir(ev.currentTarget.open);confirmar('')}}>
    <summary>Fusão com as maiores do país</summary>
    {aberta && (p && x && alvo ? <>
      <label class="posicao-escolha">Qual empresa sua cresce
        <select value={x.id} onChange={ev=>{selecionar(ev.currentTarget.value);confirmar('')}}>{sedes.map(a=>
          <option key={a.id} value={a.id}>{a.nome} · {reais(precoIntegral(vida,a))}</option>)}</select></label>
      <label class="posicao-escolha">Qual entra no grupo
        <select value={op.alvo} onChange={ev=>{negociar(ev.currentTarget.value);confirmar('')}}>{lista.map(a=>
          <option key={a.chave} value={a.chave}>{a.nome} · {reais(a.valor)}</option>)}</select></label>
      <div class="v-abas">{[false,true].map(v=><button type="button" key={String(v)} aria-pressed={v===mista} onClick={()=>{mudar(v);confirmar('')}}>{v?'Ações e caixa':'Só ações'}</button>)}</div>
      <div class="posicao-oferta">
        <div class="sisic-linha"><strong>Sua fatia</strong><b>{percentual(parte(x))} → {percentual(p.depois)}</b></div>
        <p>{alvo.nome} passa a ser de {x.nome}. Os antigos donos ficam com {percentual(p.emitida)} de {x.nome}{mista?' e '+reais(p.dinheiro):''}.</p>
        <p>Juntar as duas custa {reais(p.custo)}. Ao todo, saem {reais(p.custo+p.dinheiro)} do caixa.</p>
        {p.motivo ? <p class="nota">{p.motivo}</p> : <>
          {p.depois<=.5 && <p class="ruim"><b>Você deixa de mandar na empresa. Para voltar, vai precisar de caixa e de quem venda.</b></p>}
          {sim && <p>Juntar com {alvo.nome} por {reais(p.valor)}? As dívidas dela vêm junto.</p>}
          <button class="botao" type="button" disabled={!!vida.pendente || vida.idade<18} onClick={()=>{
            if(!sim)return confirmar(chave); confirmar('');aoOperar({tipo:'horizonte',...op});
          }}>{sim?'Confirmar fusão':'Propor a fusão'}</button>
          {sim && <button type="button" class="botao secundario" onClick={()=>confirmar('')}>Deixar para lá</button>}
        </>}
      </div>
    </> : <p class="nota">Nenhuma das dez maiores está à venda.</p>)}
  </details>;
}

import { useState } from 'preact/hooks';
import { donaDe, empresasDe, parteEfetiva } from '../motor/campos.ts';
import type { Operacao } from '../motor/carteira.ts';
import type { Conteudo } from '../motor/conteudo.ts';
import { caminhoDoDono, cotar, METAS, metaDoGrupo, parte, percentual, precoIntegral } from '../motor/controle.ts';
import { liquidoDe } from '../motor/empresa.ts';
import { sisicAtivo } from '../motor/mandato-sisic.ts';
import { maioresEmpresasDoPais } from '../motor/mundo-das-empresas.ts';
import { controladaPor } from '../motor/societario.ts';
import { formatarDinheiro as reais } from '../motor/texto.ts';
import type { Entidade, EstadoVida } from '../motor/tipos.ts';
import { ofertaNacional, type Uniao } from '../motor/uniao.ts';

type Props = { vida:EstadoVida; aoOperar:(op:Operacao)=>void };
const moeda = (n:number)=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});

function Negociacao({vida,x,aoOperar}:Props & {x:Entidade}) {
  const [pedido,confirmar]=useState('');
  const meta=metaDoGrupo(vida);
  const objetivo=meta && parte(x)<meta/100 ? meta : 100;
  const o=cotar(vida,x,objetivo);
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
    <small>{direto ? 'Sua participação direta' : 'Fatia da controladora'}{efeito ? ' · afeta mais '+efeito+(efeito===1?' empresa':' empresas') : ''}</small>
    {o.motivo ? <p class="nota">{o.motivo}</p> : <>
      <p>{o.pagadora.nome} {o.modalidade==='comprar'?'compra':'cancela'} {percentual(o.lote)} do capital por <b>{moeda(o.preco)}</b>. Oferta de {o.vendedor}.</p>
      {sim && <>
        <p>O caixa de {o.pagadora.nome} cai para {moeda((o.pagadora.n.caixa ?? 0)-o.preco)}. Sua conta pessoal fica intacta.</p>
        {o.modalidade==='cancelar' && <p class="nota">A quantidade de ações diminui. Você conserva seus papéis e passa a ter uma fração maior do capital restante.</p>}
        {o.falta>0 && <p class="nota">Compra parcial. O orçamento desta rodada fica {reais(o.falta)} abaixo do necessário para {percentual(o.meta)}.</p>}
      </>}
      <button class="botao secundario" type="button" disabled={!!vida.pendente || vida.idade<18}
        onClick={()=>{ if(!sim)return confirmar(chave); confirmar(''); aoOperar({tipo:'horizonte',acao:'lote',empresa:x.id,meta:objetivo}); }}>
        {sim ? 'Confirmar compra' : 'Negociar agora'}
      </button>
      {sim && <button class="botao secundario" type="button" onClick={()=>confirmar('')}>Cancelar</button>}
    </>}
    {aporte>0 && o.antes>0 && o.depois<.51-1e-9 && (!o.motivo || o.motivo.startsWith('Sem saldo')) &&
      <details>
        <summary>Alternativa com capital pessoal</summary>
        <p>Aporte de {moeda(aporte)} em {x.nome} para alcançar 51%. A empresa recebe o dinheiro e emite ações em seu nome.</p>
        {aporte>liquidoDe(vida) ? <p class="nota">Saldo pessoal insuficiente.</p> : <>
          {pedido===chavePessoal && <p>Você autoriza usar seu dinheiro e, se preciso, resgatar aplicações pessoais?</p>}
          <button type="button" class="botao secundario" disabled={!!vida.pendente || vida.idade<18}
            onClick={()=>{if(pedido!==chavePessoal)return confirmar(chavePessoal); confirmar('');aoOperar({tipo:'aportar',empresa:x.id,valor:aporte})}}>
            {pedido===chavePessoal ? 'Confirmar aporte pessoal' : 'Revisar aporte pessoal'}</button>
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
    {efetiva-via>1e-7 && <small>Outros vínculos societários somam {percentual(efetiva-via)}.</small>}
    <p>{controladaPor(vida,x) ? 'Você controla a cadeia de votos.' : fraca ? 'Falta maioria em '+fraca.nome+'.' : 'Você tem participação indireta.'}</p>
    {alvo && alvo!==x && proxima && !proxima.motivo && via>0 && Math.abs(efetiva-via)<1e-7 &&
      <p>Com a compra em {alvo.nome}, sua parte aqui vai a <b>{percentual(via*proxima.depois/proxima.antes)}</b>.</p>}
    {alvo && <Negociacao vida={vida} x={alvo} aoOperar={aoOperar} />}
  </div>;
}

export function Participacoes({vida,aoOperar}:Props) {
  const meta=metaDoGrupo(vida);
  const t=vida.entidades.eu!.t;
  const [ano,,variacao,lotes]=(t.balanco_v ?? '').split('|').map(Number);
  const grupo=empresasDe(vida);
  const opcoes=grupo.filter(x=>parte(x)<1-1e-9).map(x=>({x,peso:precoIntegral(vida,x),espera:!!caminhoDoDono(vida,x).caminho.slice(0,-1).find(a=>parte(a)<=.5)}))
    .sort((a,b)=> Number(a.espera)-Number(b.espera) || Number(parte(b.x)<=.5)-Number(parte(a.x)<=.5) || b.peso-a.peso);
  const [escolha,selecionar]=useState('');
  const alvo=opcoes.find(a=>String(a.x.registro)===escolha)?.x ?? opcoes[0]?.x;
  const risco=opcoes.filter(a=>parte(a.x)<=.5).length;
  return <>
    {risco>0 && <div class="posicao-alerta">
      <strong>Sem maioria em {risco} {risco===1?'empresa':'empresas'}</strong>
      <span>{opcoes[0]!.x.nome} · {percentual(parte(opcoes[0]!.x))}</span>
      <small>{meta ? 'O conselho prioriza 51% no próximo fechamento, se houver acordo e caixa.' : 'Recompra automática desligada.'}</small>
    </div>}
    <details>
      <summary>Participação e controle · {meta ? 'meta de '+meta+'%' : 'manual'}</summary>
      {sisicAtivo(vida) && <>
        <div class="v-abas" role="group" aria-label="Meta por empresa">{METAS.map(p=>
          <button type="button" key={p} aria-pressed={p===meta} disabled={!!vida.pendente} onClick={()=>aoOperar({tipo:'horizonte',acao:'controle',meta:p})}>{p?p+'%':'Pausar'}</button>)}</div>
        <p class="nota">Meta em cada empresa. O conselho busca primeiro 51%, depois 75% e até 100%. Reserva, dívida e preço limitam cada compra.</p>
      </>}
      {ano===vida.ano && <p class="sisic-fala">Última reunião · {lotes || 0} {lotes===1?'compra':'compras'}{variacao ? ' · variação das suas participações '+(variacao>0?'+':'')+reais(variacao) : ''}</p>}
      {alvo ? <>
        {opcoes.length>1 && <label class="posicao-escolha">Empresa com sócios
          <select value={String(alvo.registro)} onChange={ev=>selecionar(ev.currentTarget.value)}>{opcoes.map(({x})=>
            <option key={x.id} value={String(x.registro)}>{x.nome} · {percentual(parte(x))}</option>)}</select></label>}
        <Negociacao vida={vida} x={alvo} aoOperar={aoOperar} />
        <small>Sua parte efetiva em {alvo.nome} · {percentual(parteEfetiva(vida,alvo))}</small>
      </> : <p>Você detém todo o capital das empresas do grupo.</p>}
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
      <label class="posicao-escolha">Quem oferece ações
        <select value={x.id} onChange={ev=>{selecionar(ev.currentTarget.value);confirmar('')}}>{sedes.map(a=>
          <option key={a.id} value={a.id}>{a.nome} · {reais(precoIntegral(vida,a))}</option>)}</select></label>
      <label class="posicao-escolha">Quem entra no grupo
        <select value={op.alvo} onChange={ev=>{negociar(ev.currentTarget.value);confirmar('')}}>{lista.map(a=>
          <option key={a.chave} value={a.chave}>{a.nome} · {reais(a.valor)}</option>)}</select></label>
      <div class="v-abas">{[false,true].map(v=><button type="button" key={String(v)} aria-pressed={v===mista} onClick={()=>{mudar(v);confirmar('')}}>{v?'Ações e caixa':'Só ações'}</button>)}</div>
      <div class="posicao-oferta">
        <div class="sisic-linha"><strong>Sua fatia</strong><b>{percentual(parte(x))} → {percentual(p.depois)}</b></div>
        <p>{alvo.nome} entra como subsidiária de {x.nome}. Seus antigos sócios recebem {percentual(p.emitida)} da nova sociedade{mista?' e '+reais(p.dinheiro):''}.</p>
        <p>Integração · {reais(p.custo)}. Saída total do caixa · {reais(p.custo+p.dinheiro)}.</p>
        {p.motivo ? <p class="nota">{p.motivo}</p> : <>
          {p.depois<=.5 && <p class="ruim"><b>Você ficará sem maioria. A recompra depende de caixa e de acordo futuro.</b></p>}
          {sim && <p>Confirmar a união com {alvo.nome} por {moeda(p.valor)}? A dívida e os custos da operação passam ao grupo.</p>}
          <button class="botao" type="button" disabled={!!vida.pendente || vida.idade<18} onClick={()=>{
            if(!sim)return confirmar(chave); confirmar('');aoOperar({tipo:'horizonte',...op});
          }}>{sim?'Confirmar fusão':'Revisar proposta'}</button>
          {sim && <button type="button" class="botao secundario" onClick={()=>confirmar('')}>Recusar proposta</button>}
        </>}
      </div>
    </> : <p class="nota">Não há empresa independente disponível entre as dez maiores.</p>)}
  </details>;
}

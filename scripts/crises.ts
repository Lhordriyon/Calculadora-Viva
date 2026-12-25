/** Ensaio fechado da fase empresarial. Mesmas empresas, contas, choques e
 * sementes em qualquer revisão. Copiar o arquivo sem mudar no comparativo.
 * A fase do país é fixa durante o choque, sem intervenção do jogador. */
import { carregarConteudo } from './disco.ts';
import { contarLotes } from '../src/motor/controle.ts';
import { empresasDe, parteEfetiva, patrimonioTotal } from '../src/motor/campos.ts';
import { motivoParaNaoOperar, operar, type Operacao } from '../src/motor/carteira.ts';
import { conferirContas } from '../src/motor/contas.ts';
import { regraDaEmpresa } from '../src/motor/empresa.ts';
import { conferirEstado } from '../src/motor/invariantes.ts';
import { lancar, novaEntrada } from '../src/motor/livro.ts';
import { dinheiroDoMundo } from '../src/motor/moeda.ts';
import { momentoTipico } from '../src/motor/pais.ts';
import type { Mudanca } from '../src/motor/tipos.ts';
import { nascer } from '../src/motor/vida.ts';

const c=carregarConteudo();
const amostra=Number(process.argv[2] || 50);
if (!Number.isSafeInteger(amostra) || amostra<1) throw Error('Indique a amostra por cenário.');
const meio=(xs:number[])=>{
  xs.sort((a,b)=>a-b);
  return (xs[Math.floor((xs.length-1)/2)]!+xs[Math.floor(xs.length/2)]!)/2;
};
for(const modo of ['normal','expansao','recessao','crise','juros'] as const) {
  const casos: { anoMaioria:number; dificuldades:boolean; fortuna:number; raiz:number; filha:number; caixa:number; queda:number; compras:number }[]=[];
  for(let semente=1;semente<=amostra;semente++) {
    const e=nascer(c,{ano:2026,semente});
    e.idade=34; e.ano+=34;
    const {eu,mercado,pais}=e.entidades;
    eu!.n.dinheiro=242_000_000;
    mercado!.n.dinheiro!-=dinheiroDoMundo(e);
    const executar=(op:Operacao)=>{
      const motivo=motivoParaNaoOperar(e,c,op);
      if(motivo) throw Error(motivo);
      operar(e,c,op);
    };
    executar({tipo:'abrir',setor:'industria',valor:180_000_000});
    executar({tipo:'criarHolding',valor:60_000_000});
    executar({tipo:'paraAHolding',empresa:'empresa',holding:'empresa2'});
    executar({tipo:'fundarSubsidiaria',setor:'tecnologia',valor:40_000_000,controladora:'empresa'});
    const raiz=e.entidades.empresa2!, filha=e.entidades.empresa3!;
    raiz.n.participacao=.49; filha.n.participacao=.64;
    if(process.argv.includes("--seca")){
      mercado!.n.dinheiro!+=raiz.n.caixa!;
      raiz.n.caixa=raiz.n.valor=0;
    }
    executar({tipo:'sisic',ativo:true,completo:true});
    const inicio=patrimonioTotal(e), bolso=eu!.n.dinheiro!;
    let pico=inicio,queda=0,anoMaioria=0,compras=0;
    for(let i=0;i<12;i++) {
      const choque=i<3;
      const fase=choque && modo!=='juros' ? modo : 'normal';
      const p=pais!;
      delete p.q.crise; delete p.q.recessao; delete p.q.expansao;
      if(fase!=='normal')p.q[fase]={v:1,causa:null,ano:e.ano,idade:e.idade};
      p.n.juros=choque ? modo==='juros'?39:modo==='crise'?24:modo==='recessao'?18:9.2 : 9.2;
      p.n.inflacao=4.5;
      p.n.crescimento=fase==='crise'?-4:fase==='recessao'?-1.5:fase==='expansao'?5:2;
      e.idade++; e.ano++;
      const reg:Mudanca[]=[];
      const h=novaEntrada(e,{tipo:'regra',causa:'regra',ref:'ano',texto:''});
      const desde=e.historico.length;
      regraDaEmpresa(e,c,momentoTipico(fase),reg);
      lancar(e,h,reg);
      const entradas=e.historico.slice(desde);
      const erros=[...conferirEstado(e,c), ...entradas.flatMap(a=>conferirContas(e,a))];
      if(erros.length)throw Error([modo,semente,i,...erros].join(' '));
      for(const a of entradas) compras+=contarLotes(a.mudancas,a.ref);
      for(const a of entradas) for(const m of a.mudancas ?? []) {
        if (m.c==='eu.dinheiro' && (m.d ?? 0)<0) throw Error('Débito pessoal pelo grupo');
      }
      if(eu!.n.dinheiro!<bolso-.01)throw Error('Perda na conta pessoal');
      if(!anoMaioria && parteEfetiva(e,raiz)>.5)anoMaioria=i+1;
      const valor=patrimonioTotal(e);
      pico=Math.max(pico,valor);
      queda=Math.max(queda,1-valor/pico);
    }
    casos.push({anoMaioria,queda,compras,raiz:parteEfetiva(e,raiz),filha:parteEfetiva(e,filha),
      fortuna:patrimonioTotal(e), caixa:empresasDe(e).reduce((s,x)=>s+(x.n.caixa ?? 0),0),
      dificuldades:e.agenda.some(a=>a.evento==='empresa_quebrou')});
  }
  const med=(k:'fortuna'|'raiz'|'filha'|'caixa'|'queda'|'compras')=>meio(casos.map(c=>c[k]));
  const valores=casos.map(a=>a.fortuna).sort((a,b)=>a-b);
  console.log(JSON.stringify({modo,n:amostra,p10:Math.round(valores[Math.floor(amostra*.1)]!),p90:Math.round(valores[Math.floor(amostra*.9)]!),maioriaFinal:casos.filter(x=>x.raiz>.5).length,maioriaAno1:casos.filter(x=>x.anoMaioria===1).length,
    dificuldade:casos.filter(x=>x.dificuldades).length,raiz:med('raiz'),filha:med('filha'),compras:med('compras'),
    patrimonio:Math.round(med('fortuna')),caixa:Math.round(med('caixa')),queda:med('queda')}));
}

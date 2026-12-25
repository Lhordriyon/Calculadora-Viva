import { regraDaEmpresa } from '../src/motor/empresa.ts';
import { momentoTipico } from '../src/motor/pais.ts';
import { lancar,novaEntrada } from '../src/motor/livro.ts';
import type { Mudanca } from '../src/motor/tipos.ts';
/** Bancada do SISIC. Executar no mesmo computador e com a mesma versão deste
 * arquivo em cada revisão. Os choques são intervenções do cenário. */
import { carregarConteudo } from './disco.ts';
import { empresasDe, parteNasEmpresas, patrimonioTotal } from '../src/motor/campos.ts';
import { operar } from '../src/motor/carteira.ts';
import { conferirContas } from '../src/motor/contas.ts';
import { conferirEstado } from '../src/motor/invariantes.ts';
import { dinheiroDoMundo } from '../src/motor/moeda.ts';
import { avancarAno, escolher, nascer } from '../src/motor/vida.ts';
import { decidir } from '../src/motor/robos.ts';
import { criarRng } from '../src/motor/rng.ts';
import { consolidada } from '../src/motor/demonstracoes.ts';
import { escreverSave, lerSave, saveVazio } from '../src/jogo/salvar.ts';
const c = carregarConteudo();
const modos = ['normal','crédito caro','recessão','oferta'];
const inicioDasSementes=Number(process.argv[3] || 1);
const detalhar=process.argv.includes('--detalhar');
if (!Number.isSafeInteger(inicioDasSementes) || inicioDasSementes<1) throw Error('Primeira semente inválida.');
const amostra = Number(process.argv[2] || 10);
if (!Number.isSafeInteger(amostra) || amostra < 1) throw Error('Indique quantas vidas por cenário.');
function ordem(xs:number[], quantil=.5) {
  xs.sort((a,b)=>a-b);
  const pos = (xs.length - 1) * quantil;
  const menor = xs[Math.floor(pos)]!;
  return menor + (xs[Math.ceil(pos)]! - menor) * (pos % 1);
}
const tempos:number[] = [];
const tamanhos:number[] = [];
const aberturas:number[] = [], gravacoes:number[] = [], consultas:number[] = [];
let anos = 0, lancamentos = 0, maior = 0;
for (const modo of modos) {
  const linhas = [];
  for(let semente=inicioDasSementes; semente<inicioDasSementes+amostra; semente++) {
    const abertura = performance.now();
    let e = nascer(c,{semente,ano:2026});
    aberturas.push(performance.now()-abertura);
    e.idade=24; e.ano+=24;
    e.entidades.eu!.n.dinheiro=2200000;
    e.entidades.mercado!.n.dinheiro! -= dinheiroDoMundo(e);
    operar(e,c,{tipo:'abrir',setor:'tecnologia',valor:1600000});
    const mandato = {tipo:'sisic' as const, ativo:true, completo:true};
    operar(e,c,mandato);
    // As duas revisões recebem o mesmo teto e autorização para incubar.
    operar(e,c,{tipo:'horizonte',acao:'mandato',teto:12000});
    operar(e,c,{tipo:'horizonte',acao:'incubar',permitir:true});
    const robo = criarRng(9000+semente);
    for (let i=0; i<20 && e.vivo; i++) {
      const n = e.entidades.pais!;
      if (i>=5 && i<8) {
        if(modo==='crédito caro') n.n.juros = 39;
        if(modo==='recessão') n.q.recessao={ v:1,ano:e.ano,idade:e.idade,causa:null };
        if(modo==='oferta') e.entidades.setor_tecnologia!.n.oferta=175;
      }
      const inicio = performance.now();
      const ponto = e.historico.length;
      if(process.argv.includes('--isolado')){
        const fase=i>=5 && i<8 && modo==='recessão'?'recessao':'normal';
        delete n.q.expansao; delete n.q.crise; delete n.q.recessao;
        if(fase==='recessao')n.q.recessao={v:1,ano:e.ano,idade:e.idade,causa:null};
        n.n.juros=i>=5 && i<8 && modo==='crédito caro'?39:9.2;
        n.n.crescimento=fase==='recessao'?-1.5:2;
        n.n.inflacao=4.5;
        e.ano++;e.idade++;
        const reg:Mudanca[]=[];
        const h=novaEntrada(e,{tipo:'regra',causa:'regra',ref:'ano',texto:''});
        regraDaEmpresa(e,c,momentoTipico(fase),reg);
        lancar(e,h,reg);
      }else avancarAno(e,c);
      if (e.pendente) escolher(e,c,decidir('cautelosa',e,c,robo));
      tempos.push(performance.now()-inicio);
      anos++;
      const entradas=e.historico.slice(ponto);
      if(process.argv.includes('--anual')){
        const g=consolidada(e);
        console.log(JSON.stringify({modo,semente,ano:e.ano,total:patrimonioTotal(e),ativos:parteNasEmpresas(e),caixa:g.caixa,lucro:g.lucro,vendas:g.receita,
          eventos:entradas.map(h=>h.ref),fluxos:entradas.flatMap(h=>(h.mudancas??[]).filter(m=>m.d && /\.(caixa|dinheiro|divida|participacao)$/.test(m.c)).map(m=>[m.c,m.r,m.d]))}));
      }
      lancamentos+=entradas.length;
      const erros=[...conferirEstado(e,c),...entradas.flatMap(h=>conferirContas(e,h))];
      if(erros.length) throw Error([modo,semente,i,...erros].join(' '));
      maior=Math.max(maior, Math.abs(dinheiroDoMundo(e)));
      if (i===9) {
        const texto=escreverSave({...saveVazio(),vida:e});
        e=lerSave(texto,c).vida!;
      }
    }
    const consulta = performance.now();
    const g=consolidada(e);
    consultas.push(performance.now()-consulta);
    const gravacao=performance.now();
    tamanhos.push(Buffer.byteLength(escreverSave({...saveVazio(),vida:e})));
    gravacoes.push(performance.now()-gravacao);
    linhas.push({ fortuna: patrimonioTotal(e), caixa:g.caixa, grupo:empresasDe(e).length,
      quebras:e.historico.filter(h=>h.ref==='empresa_quebrou').length, lucro:g.lucro, perda:!empresasDe(e).length, vendas:g.receita,
      tecnologias:e.entidades.pais!.t.patentes_v?.split(',').length ?? 0 });
  }
  if(detalhar)console.log(JSON.stringify({modo,inicioDasSementes,linhas}));
  const capital = linhas.map(x=>Math.round(x.fortuna));
  console.log(modo, JSON.stringify({ vidas:linhas.length, semEmpresas:linhas.filter(x=>x.perda).length,
    vidasComQuebra:linhas.filter(x=>x.quebras>0).length, abaixoDoInicial:capital.filter(x=>x<2200000).length, noVermelho:linhas.filter(x=>x.lucro<0).length,
    patrimonio:[ordem(capital,.1),ordem(capital),ordem(capital,.9)], lucro:ordem(linhas.map(x=>Math.round(x.lucro))),
    caixa:ordem(linhas.map(x=>Math.round(x.caixa))), vendas:ordem(linhas.map(x=>Math.round(x.vendas))),
    empresas:ordem(linhas.map(x=>x.grupo)), tecnologias:ordem(linhas.map(x=>x.tecnologias)) }));
}
const par=(valores:number[])=>[ordem(valores),ordem(valores,.95)];
console.log(JSON.stringify({abrir:par(aberturas),salvar:par(gravacoes),consolidar:par(consultas),rssKiB:process.resourceUsage().maxRSS}));
console.log(JSON.stringify({anos,lancamentos,maior,ms:[ordem(tempos),ordem(tempos,.95)],bytes:[ordem(tamanhos),Math.max(...tamanhos)]}));

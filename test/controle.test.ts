import { describe, expect, it } from 'vitest';
import { carregarConteudo, conferirChaves } from '../scripts/disco.ts';
import { escreverSave, lerSave, saveVazio } from '../src/jogo/salvar.ts';
import { empresasDe, parteEfetiva, parteNasEmpresas, patrimonioTotal } from '../src/motor/campos.ts';
import { motivoParaNaoOperar, operar, type Operacao } from '../src/motor/carteira.ts';
import { conferirContas } from '../src/motor/contas.ts';
import { contarLotes, caminhoDoDono, cotar, metaDoGrupo, percentual, precoIntegral } from '../src/motor/controle.ts';
import { consolidada, fluxoDoGrupo } from '../src/motor/demonstracoes.ts';
import { previaDaFusao, regraDaEmpresa, rodadaDeInvestimento, unirRival } from '../src/motor/empresa.ts';
import { conferirEstado } from '../src/motor/invariantes.ts';
import { lancar, novaEntrada } from '../src/motor/livro.ts';
import { dinheiroDoMundo } from '../src/motor/moeda.ts';
import { maioresEmpresasDoPais } from '../src/motor/mundo-das-empresas.ts';
import { momentoTipico } from '../src/motor/pais.ts';
import { controladaPor } from '../src/motor/societario.ts';
import type { EstadoVida, Mudanca } from '../src/motor/tipos.ts';
import { ofertaNacional, type Uniao } from '../src/motor/uniao.ts';
import { avancarAno, nascer } from '../src/motor/vida.ts';
import { balancoDoAno } from '../src/ui/formato.ts';
import { prepararGiro } from '../src/motor/sisic.ts';

const c=carregarConteudo();
function fazer(e:EstadoVida,op:Operacao) {
  expect(motivoParaNaoOperar(e,c,op)).toBeNull();
  operar(e,c,op);
  expect(conferirContas(e,e.historico.at(-1)!)).toEqual([]);
  expect(conferirEstado(e,c)).toEqual([]);
}
function nova(capital=30e6,semente=17) {
  const e=nascer(c,{semente,ano:2026});
  e.idade=36;e.ano+=36;
  e.entidades.eu!.n.dinheiro=capital;
  e.entidades.mercado!.n.dinheiro!-=dinheiroDoMundo(e);
  delete e.entidades.pais!.q.crise;
  delete e.entidades.pais!.q.recessao;
  return e;
}
function grupo() {
  const e=nova();
  fazer(e,{tipo:'abrir',setor:'industria',valor:10e6});
  fazer(e,{tipo:'criarHolding',valor:9e6});
  fazer(e,{tipo:'paraAHolding',empresa:'empresa',holding:'empresa2'});
  fazer(e,{tipo:'fundarSubsidiaria',controladora:'empresa',setor:'tecnologia',valor:1e6});
  const h=e.entidades.empresa2!,a=e.entidades.empresa!,b=e.entidades.empresa3!;
  h.n.participacao=.49;b.n.participacao=.64;
  fazer(e,{tipo:'sisic',ativo:true,completo:true});
  return {e,h,a,b};
}
function fechar(e:EstadoVida) {
  e.ano++;e.idade++;
  const i=e.historico.length;
  const reg:Mudanca[]=[];
  const h=novaEntrada(e,{tipo:'regra',causa:'regra',ref:'ano',texto:''});
  regraDaEmpresa(e,c,momentoTipico('normal'),reg);
  lancar(e,h,reg);
  for (const a of e.historico.slice(i))expect(conferirContas(e,a)).toEqual([]);
  expect(conferirEstado(e,c)).toEqual([]);
}
const copiar=(e:EstadoVida)=>lerSave(escreverSave({...saveVazio(),vida:e}),c).vida!;
const lote=(empresa:string)=>({tipo:'horizonte',acao:'lote',empresa,meta:100} as const);

describe('participação, controle e patrimônio são grandezas diferentes',()=>{
  it('explica os 49%, 49% e 31,36%, compra na raiz e não fabrica fortuna pelo cancelamento',()=>{
    const {e,h,a,b}=grupo();
    expect(caminhoDoDono(e,b).fraca).toBe(h);
    expect(parteEfetiva(e,a)).toBe(.49);
    expect(percentual(parteEfetiva(e,b))).toBe('31,36%');
    expect(controladaPor(e,b)).toBe(false);
    expect(cotar(e,b,100).motivo).toContain('acima');
    const antes=patrimonioTotal(e), bolso=e.entidades.eu!.n.dinheiro, caixa=h.n.caixa!;
    const o=cotar(e,h,100);
    expect(o.preco).toBe(Math.ceil(precoIntegral(e,h)*(1-.49/.51)));
    fazer(e,lote(h.id));
    expect(h.n.caixa).toBe(caixa-o.preco);
    expect(e.entidades.eu!.n.dinheiro).toBe(bolso);
    expect(h.n.participacao).toBeCloseTo(.51,10);
    expect(parteEfetiva(e,b)).toBeCloseTo(.3264,10);
    expect(controladaPor(e,b)).toBe(true);
    expect(Math.abs(patrimonioTotal(e)-antes)).toBeLessThan(1);
    expect(consolidada(e).valorParaQuemJoga).toBeCloseTo(parteNasEmpresas(e),4);
    expect(motivoParaNaoOperar(e,c,lote(h.id))).toMatch(/ano que vem/);
    expect(Math.abs(dinheiroDoMundo(e))).toBeLessThan(.01);
  });
  it('uma única recompra altera quatorze participações com valores entre bilhões e trilhões',()=>{
    const e=nova(12e12);
    const valores=[567,3.3,1100,3900,79,246,80,110,21,33,38,131,1500,53];
    for (const [i,valor] of valores.entries()) fazer(e,{tipo:'abrir',setor:i%2?'tecnologia':'industria',valor:valor*1e9});
    const filhas=empresasDe(e);
    fazer(e,{tipo:'criarHolding',valor:9e11});
    const h=empresasDe(e).find(x=>x.q.holding)!;
    for(const [i,x] of filhas.entries()){
      if(i===7 || i===12)x.n.participacao=.64;
      fazer(e,{tipo:'paraAHolding',empresa:x.id,holding:h.id});
    }
    h.n.participacao=.49;
    const fortuna=patrimonioTotal(e);
    const bolso=e.entidades.eu!.n.dinheiro;
    expect(filhas.filter(x=>parteEfetiva(e,x)===.49)).toHaveLength(12);
    expect(filhas.filter(x=>percentual(parteEfetiva(e,x))==='31,36%')).toHaveLength(2);
    fazer(e,lote(h.id));
    expect(filhas.filter(x=>percentual(parteEfetiva(e,x))==='51%')).toHaveLength(12);
    expect(filhas.filter(x=>percentual(parteEfetiva(e,x))==='32,64%')).toHaveLength(2);
    expect(Math.abs(patrimonioTotal(e)-fortuna)).toBeLessThan(1);
    expect(e.entidades.eu!.n.dinheiro).toBe(bolso);
    expect(fluxoDoGrupo(e).linhas.some(([k])=>k.includes('Recompra'))).toBe(true);
  });
  it('duas participações de 70% geram 49% econômicos mesmo com maioria de votos',()=>{
    const {e,h,a}=grupo();
    h.n.participacao=.70;a.n.participacao=.70;
    expect(percentual(parteEfetiva(e,a))).toBe('49%');
    expect(controladaPor(e,a)).toBe(true);
    expect(caminhoDoDono(e,a).fraca).toBeUndefined();
    fazer(e,{tipo:'horizonte',acao:'controle',meta:100});
    fechar(e);
    expect(parteEfetiva(e,a)).toBeGreaterThan(.49);
  });
  it('o fechamento gravado não muda quando outra participação é comprada anos depois',()=>{
    const {e}=grupo();
    avancarAno(e,c);
    const ano=e.historico.findLast(h=>h.ref==='ano')!;
    expect(Number.isFinite(ano.variacaoEmpresarial)).toBe(true);
    const salvo=copiar(e).historico.findLast(h=>h.ref==='ano')!;
    expect(balancoDoAno(salvo,.01)).toEqual(balancoDoAno(ano,1));
  });
  it('amortiza parcialmente sem usar a reserva e recusa amortização negativa',()=>{
    const {e,a}=grupo();
    a.n.divida=4e6;
    const caixa=a.n.caixa!;
    const op={tipo:'pagar' as const,empresa:a.id,valor:Math.floor(caixa/2)};
    expect(motivoParaNaoOperar(e,c,{...op,valor:-1})).toBeTruthy();
    fazer(e,op);
    expect(a.n.divida).toBe(4e6-op.valor);
    expect(a.n.caixa).toBe(caixa-op.valor);
  });
  it('antecipa giro por aporte justo, com teto e sem saque pessoal',()=>{
    const {e,h,a}=grupo();
    h.n.participacao=.8;
    a.n.participacao=.7;
    const caixa=h.n.caixa!, bolso=e.entidades.eu!.n.dinheiro;
    e.entidades.mercado!.n.dinheiro!+=a.n.caixa!;
    a.n.caixa=0;a.n.demanda=1;
    const reg:Mudanca[]=[];
    const p=prepararGiro(e,c,empresasDe(e),momentoTipico('crise'),reg);
    expect(p.length).toBeGreaterThan(0);
    expect(a.n.caixa).toBeGreaterThan(0);
    expect(a.n.caixa).toBeLessThan(caixa*.25);
    expect(a.n.participacao).toBeGreaterThan(.7);
    expect(h.n.caixa!+a.n.caixa).toEqual(caixa);
    expect(e.entidades.eu!.n.dinheiro).toEqual(bolso);
  });
  it('negocia lote secundário por meio da controladora, mesmo se a filha estiver abaixo de 50%',()=>{
    const {e,h,a,b}=grupo();
    h.n.participacao=.7; b.n.participacao=.31;
    const antes=parteNasEmpresas(e);
    const o=cotar(e,b,100);
    expect(o.pagadora).toBe(a);
    expect(o.modalidade).toBe('comprar');
    const caixa=b.n.caixa;
    fazer(e,lote(b.id));
    expect(b.n.participacao).toBeCloseTo(.51);
    expect(b.n.caixa).toBe(caixa);
    expect(Math.abs(antes-parteNasEmpresas(e))).toBeLessThan(1);
  });
  it('respeita limite do mandato, pausa, retomada, gravação e repetição',()=>{
    const {e,h}=grupo();
    fazer(e,{tipo:'horizonte',acao:'controle',meta:0});
    fechar(e);
    expect(h.n.participacao).toBe(.49);
    fazer(e,{tipo:'horizonte',acao:'controle',meta:51});
    const outra=copiar(e);
    for(let i=0;i<3;i++) {fechar(e); fechar(outra);}
    expect(h.n.participacao).toBeCloseTo(.51);
    expect(outra.historico.filter(a=>a.ref==='sisic:ano')).toEqual(e.historico.filter(a=>a.ref==='sisic:ano'));
    fazer(e,{tipo:'sisic',ativo:false});
    expect(metaDoGrupo(e)).toBe(0);
    fazer(e,{tipo:'sisic',ativo:true,completo:true});
    expect(metaDoGrupo(e)).toBe(51);
  });
  it('retoma a maioria em um save antigo delegado e contabiliza a saída uma única vez',()=>{
    const {e}=grupo();
    delete e.entidades.eu!.t.tesouraria_v;
    const antiga=copiar(e);
    // Sem escolha de quem joga, o conselho busca a maioria, não o capital inteiro.
    expect(metaDoGrupo(antiga)).toBe(51);
    fechar(antiga);
    const ata=antiga.historico.findLast(a=>a.ref==='sisic:ano')!;
    expect(ata.detalhe).toContain('49% para 51%');
    const pago=ata.mudancas!.filter(m=>m.r==='recompra' && m.c.endsWith('.caixa')).reduce((s,m)=>s+(m.d ?? 0),0);
    expect(pago).toBeLessThan(0);
    expect(fluxoDoGrupo(antiga).linhas.find(([k])=>k.includes('Recompra'))?.[1]).toBeCloseTo(pago);
  });
  it('não força compra quando a reserva ou a contraparte bloqueia e não gasta em consulta',()=>{
    const {e,h}=grupo();
    h.n.divida=h.n.caixa!;
    const antes=JSON.stringify(e);
    expect(cotar(e,h,100).motivo).toBeTruthy();
    expect(JSON.stringify(e)).toBe(antes);
    h.n.divida=0;
    h.t.socia='p9999';h.n.participacao_socia=.51;
    expect(cotar(e,h,100).motivo).toBeTruthy();
    expect(motivoParaNaoOperar(e,c,{...lote(h.id),meta:99} as unknown as Operacao)).toBeTruthy();
  });
  it('distingue um lote parcial do cancelamento completo de todas as ações externas',()=>{
    const {e,h}=grupo();
    h.n.participacao=.31; h.n.divida=3e6;
    const o=cotar(e,h,100);
    expect(o.depois).toBeLessThan(.51);
    expect(o.falta).toBeGreaterThan(0);
    fazer(e,lote(h.id));
    expect(h.n.participacao).toBeGreaterThan(.31);
    const g=grupo();g.h.n.participacao=.97;
    fazer(g.e,lote(g.h.id));
    expect(g.h.n.participacao).toBeCloseTo(1);
    expect(cotar(g.e,g.h,100).motivo).toContain('Meta atingida');
  });
  it('não cobra acionistas dispersos pela fatia de uma sócia e dilui os dois na emissão',()=>{
    const {e,a}=grupo();
    a.n.participacao=.70; a.n.participacao_socia=.25;a.t.socia='mercado';
    const base=precoIntegral(e,a);
    const reg:Mudanca[]=[];
    const dinheiro=rodadaDeInvestimento(e,reg,.2,a.id);
    expect(dinheiro).toBeCloseTo(base*.25);
    expect(a.n.participacao_socia).toBeCloseTo(.2);
    expect(a.n.participacao).toBeCloseTo(.56);
  });
});

describe('fusões',()=>{
  it('troca ações por ativos e clientes na proposta de iguais, sem entrada de dinheiro',()=>{
    const {e,a}=grupo();
    const antes=parteNasEmpresas(e),caixa=a.n.caixa,cap=a.n.capacidade!;
    unirRival(e,c,[],1);
    expect(a.n.participacao).toBeCloseTo(.5);
    expect(a.n.caixa).toEqual(caixa);
    expect(a.n.capacidade).toBeGreaterThan(cap);
    expect(parteNasEmpresas(e)).toBeCloseTo(antes);
    expect(conferirEstado(e,c)).toEqual([]);
  });
  it('preserva dívida e usa o valor indireto na absorção de uma controlada',()=>{
    const e=nova();
    fazer(e,{tipo:'abrir',setor:'industria',valor:10e6});
    fazer(e,{tipo:'fundarSubsidiaria',controladora:'empresa',setor:'tecnologia',valor:1e6});
    const a=e.entidades.empresa!,b=e.entidades.empresa2!;
    b.n.divida=36000;a.n.divida=5000;b.n.participacao=.64;a.n.participacao=.7;
    const previa=previaDaFusao(e,a,b);
    expect(previa.parte).toBeCloseTo(.7*9.64/10);
    fazer(e,{tipo:'fundir',empresa:a.id,com:b.id});
    expect(a.n.participacao).toBeCloseTo(previa.parte);
    expect(a.n.divida).toBe(41000);
    expect(b.n.divida ?? 0).toBe(0);
  });
  it('a maior do país se torna uma operação única, com proposta mista que reduz diluição',()=>{
    const e=nova(3e12,2);
    const maior=maioresEmpresasDoPais(e,c)[0]!;
    fazer(e,{tipo:'abrir',setor:'tecnologia',valor:Math.round(maior.valor*.97)});
    const x=e.entidades.empresa!;
    const op:Uniao={acao:'uniao',empresa:x.id,alvo:maior.chave!,mista:false};
    const antes=JSON.stringify(e);
    const troca=ofertaNacional(e,c,op)!, mista=ofertaNacional(e,c,{...op,mista:true})!;
    expect(JSON.stringify(e)).toBe(antes);
    expect(troca.motivo).toBe('');
    expect(troca.depois).toBeLessThan(.5);
    expect(mista.depois).toBeGreaterThan(.5);
    const riqueza=patrimonioTotal(e);
    fazer(e,{tipo:'horizonte',...op});
    expect(parteEfetiva(e,x)).toBeCloseTo(troca.depois);
    expect(Math.abs(riqueza-patrimonioTotal(e)-troca.custo)).toBeLessThan(.01);
    expect(empresasDe(e).some(a=>a.nome===maior.nome && a.n.capacidade!>0)).toBe(true);
    expect(maioresEmpresasDoPais(e,c).filter(a=>a.nome===maior.nome)).toHaveLength(1);
    expect(motivoParaNaoOperar(copiar(e),c,{tipo:'horizonte',...op})).toBeTruthy();
    fazer(e,{tipo:'sisic',ativo:true,completo:true});
    fechar(e);
    expect(x.n.participacao).toBeGreaterThan(.5);
  });
  it('detecta a condição duplicada que o carregador JSON antes apagava',()=>{
    expect(()=>conferirChaves('{"a":{"x":1,"x":2}}')).toThrow();
    expect(()=>conferirChaves('{"a":{"x":1},"b":{"x":2}}')).not.toThrow();
  });
});

// O sorteio de fora é da etapa do ano, com ou sem conselho (test/sorteio.test.ts).
it('a rodada empresarial conta uma saída por lote',()=>{
  const {e}=grupo();
  fechar(e);
  const ata=e.historico.findLast(x=>x.ref==='sisic:ano')!;
  expect(contarLotes(ata.mudancas,ata.ref)).toBeGreaterThan(0);
  expect(contarLotes([], 'empresa:recomprar')).toBe(1);
  expect(contarLotes([], 'horizonte:controle')).toBe(0);
});
it('holding sem caixa não fabrica dinheiro nem exige aporte do dono',()=>{
  const {e,h}=grupo();
  e.entidades.mercado!.n.dinheiro!+=h.n.caixa!;
  h.n.caixa=h.n.valor=0;
  expect(cotar(e,h,100).motivo).toBeTruthy();
  for(let ano=0;ano<12;ano++){
    const bolso=e.entidades.eu!.n.dinheiro!;
    fechar(e);
    expect(e.entidades.eu!.n.dinheiro!).toBeGreaterThanOrEqual(bolso);
    expect(h.n.caixa).toBeGreaterThanOrEqual(0);
    expect(Math.abs(dinheiroDoMundo(e))).toBeLessThan(.1);
  }
});

describe('quem paga as ações (I-273)',()=>{
  it('a empresa ou a dona dela: cada caminho tem o seu voto, e o dinheiro sai de quem foi escolhida',()=>{
    for (const paga of ['empresa','dona'] as const) {
      const {e,h,b}=grupo();
      h.n.participacao=1;
      const a=e.entidades.empresa!;
      const o=cotar(e,b,100,paga);
      expect(o.motivo).toBe('');
      expect(o.pagadora).toBe(paga==='empresa' ? b : a);
      const antes=o.pagadora.n.caixa!, bolso=e.entidades.eu!.n.dinheiro;
      fazer(e,{tipo:'horizonte',acao:'lote',empresa:b.id,meta:100,paga});
      expect(o.pagadora.n.caixa).toBe(antes-o.preco);
      expect(b.n.participacao).toBeCloseTo(o.depois,9);
      expect(e.entidades.eu!.n.dinheiro).toBe(bolso);
    }
  });
  it('sem dona no caminho, só a própria empresa paga',()=>{
    const {e,h}=grupo();
    expect(cotar(e,h,100,'dona').motivo).toBe('Ela não tem outra empresa como dona.');
  });
});

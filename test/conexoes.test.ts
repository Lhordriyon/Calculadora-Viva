import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { lerSave, escreverSave, saveVazio } from '../src/jogo/salvar.ts';
import { projeto, TOTAL } from '../src/motor/atlas.ts';
import { aplicadoNoMercado, capacidadeDoMercado, caixaDeTesouraria, parteQueCabe, empresasDe } from '../src/motor/campos.ts';
import { fluxoDoGrupo } from '../src/motor/demonstracoes.ts';
import { motivoParaNaoOperar, operar } from '../src/motor/carteira.ts';
import { conferirContas } from '../src/motor/contas.ts';
import { anoDasConexoes, memoriaDoBairro, missao, noBairro, validar, type OrdemV } from '../src/motor/conexoes.ts';
import { ENSAIOS, RAMO_IDS } from '../src/motor/fronteiras.ts';
import { continuarComoHerdeiro } from '../src/motor/herdeiro.ts';
import { criarPersonagem } from '../src/motor/pessoas.ts';
import { conferirEstado } from '../src/motor/invariantes.ts';
import { eu, pais, unidade } from '../src/motor/laboratorio.ts';
import { lancar, novaEntrada } from '../src/motor/livro.ts';
import { dinheiroDoMundo } from '../src/motor/moeda.ts';
import { reserva } from '../src/motor/mandato-sisic.ts';
import { ETAPAS_DO_ANO } from '../src/motor/manifesto.ts';
import type { EstadoVida, Mudanca } from '../src/motor/tipos.ts';
import { avancarAno, morrer, nascer } from '../src/motor/vida.ts';
import { foraDa, gravarEtapas } from './gravador.ts';

const c = carregarConteudo();
function inicio(semente = 2) {
  const e = nascer(c, { semente, ano: 2026 });
  e.ano += 27;
  e.idade = 27;
  eu(e).n.dinheiro = 3_000_000;
  e.entidades.mercado!.n.dinheiro! -= dinheiroDoMundo(e);
  operar(e, c, { tipo:'abrir', setor:'tecnologia', valor:1_000_000 });
  return e;
}
function comPesquisa(semente = 2) {
  const e = inicio(semente);
  for (const p of ENSAIOS) pais(e).n['estudo_' + p.id] = p.meta;
  for (const ramo of RAMO_IDS) {
    operar(e,c,{tipo:'horizonte',acao:'abrir',ramo,mae:'empresa'});
    const x = unidade(e,ramo)!;
    x.n.caixa = 400000;
    x.n.valor = 500000;
  }
  e.entidades.mercado!.n.dinheiro! -= dinheiroDoMundo(e);
  Object.assign(pais(e).n,{ rede_pais: 55, rede_liga: 40, investido_h: 80000 });
  return e;
}
const fazer = (e:EstadoVida,op:OrdemV) => operar(e,c,{tipo:'horizonte',...op});
const trava = (e:EstadoVida,op:OrdemV) => motivoParaNaoOperar(e,c,{tipo:'horizonte',...op});
function ano(e: EstadoVida) {
  e.ano++;
  e.idade++;
  const r: Mudanca[] = [];
  const h = novaEntrada(e,{ tipo:'regra', causa:'regra', ref:'ano', texto:'' });
  anoDasConexoes(e,r,0);
  lancar(e,h,r);
}
function conferir(e: EstadoVida) {
  const erros = [...conferirEstado(e,c), ...e.historico.flatMap(h=>conferirContas(e,h))];
  if (erros.length) throw Error(erros.join(', '));
}

describe('Efeito em cadeia', () => {
  it('testa cada combinação do catálogo desde o ensaio até a produção com pré-requisitos e caixa disponíveis', () => {
    const base = comPesquisa();
    const nomes = new Set<string>();
    let entregues = 0;
    for (let id = 1; id <= TOTAL; id++) {
      const p = projeto(id)!;
      nomes.add(p.nome);
      const e = structuredClone(base);
      fazer(e,{ acao:'oficina', id });
      ano(e);
      if (validar(e).has(id)) throw Error('passou sem reprodução');
      for (let i=0; i<16 && !validar(e).has(id); i++) ano(e);
      fazer(e,{ acao:'produzir', id });
      const x = unidade(e,p.ramo)!;
      const antes = x.n.receita ?? 0;
      for (let i=0; i<6 && !x.n.atendidos_v; i++) ano(e);
      if (!(x.n.atendidos_v && x.n.receita! > antes && pais(e).n['cap_' + p.efeito])) throw Error('sem efeito ' + id);
      conferir(e);
      entregues++;
    }
    expect([nomes.size, entregues]).toEqual([3000,3000]);
  }, 120000);
  it('rejeita códigos inválidos e dependências ausentes sem mexer na vida', () => {
    const e = inicio();
    const antes = structuredClone(e);
    for (const id of [-2,1,4.5,3001,NaN]) {
      expect(trava(e,{acao:'oficina',id})).toBeTruthy();
      expect(trava(e,{acao:'produzir',id})).toBeTruthy();
    }
    expect(trava(e,{acao:'porto',indice:3})).toBeTruthy();
    expect(trava(e,{acao:'missao',via:'dupla'})).toBeTruthy();
    expect(e).toEqual(antes);
  });
  it('contrato a prazo dá lucro antes do caixa e só reconhece receita uma vez', () => {
    const e = inicio();
    const x = empresasDe(e)[0]!;
    const caixa = x.n.caixa!;
    const lucro = x.n.lucro ?? 0;
    const receita = x.n.receita ?? 0;
    fazer(e,{acao:'bairro',via:'ouvir'});
    fazer(e,{acao:'bairro',via:'contratar'});
    const outro = structuredClone(e);
    fazer(outro,{acao:'bairro',via:'recusar'});
    ano(e);
    ano(outro);
    expect(noBairro(e).fase).toBe(2);
    expect(x.n.caixa).toBe(caixa - 10000);
    expect(x.n.lucro).toBe(lucro + 2000);
    expect(x.n.receber_v).toBe(12000);
    expect(empresasDe(outro)[0]!.n.caixa).toBe(caixa);
    const copia = lerSave(escreverSave({...saveVazio(), vida:e}),c).vida!;
    for (let i=0; i<3; i++) { ano(e); ano(copia); }
    expect(x.n.receber_v).toBe(0);
    expect(x.n.receita).toBe(receita + 12000);
    expect(x.n.caixa).toBeGreaterThan(caixa);
    expect(e).toEqual(copia);
    conferir(e);
    conferir(outro);
  });
  it('sem autorização e sem recursos não há avanço orbital e a dupla via exige redundância', () => {
    const e = comPesquisa();
    expect(trava(e,{acao:'missao',via:'dupla'})).toBeTruthy();
    const n = pais(e).n;
    n.pecas_v = 1;
    n.bateria_v = 1;
    fazer(e,{ acao:'missao', via:'dupla' });
    const x = missao(e).x!;
    const antes = x.n.caixa!;
    const semVerba = structuredClone(e);
    missao(semVerba).x!.n.caixa = 0;
    ano(semVerba);
    expect(missao(semVerba).feitas).toBe(0);
    ano(e);
    expect(x.n.caixa).toBe(antes - 4000);
    fazer(e,{ acao:'missao', via:'pausa' });
    const feitas = missao(e).feitas;
    ano(e);
    expect(missao(e).feitas).toBe(feitas);
    fazer(e,{ acao:'missao', via:'dupla' });
    for(let i=0; i<8 && !n.marco_v; i++) ano(e);
    expect(n.marco_v).toBe(1);
    expect(n.potencia_v).toBeGreaterThan(0);
    expect(n.dados_v).toBe(2);
    expect(n.bateria_v).toBe(0);
    expect(missao(e).falta).toBeTruthy();
    conferir(e);
  });
  it('a delegação ampliada exige uma ordem, a prioridade muda a reserva e o ano inteiro passa pelo manifesto', () => {
    const e = inicio();
    operar(e,c,{tipo:'sisic',ativo:true});
    expect(eu(e).n.teto_h ?? 0).toBe(0);
    operar(e,c,{tipo:'sisic',ativo:false});
    operar(e,c,{tipo:'sisic',ativo:true,completo:true});
    expect(eu(e).n.teto_h).toBe(12000);
    const x = empresasDe(e)[0]!;
    fazer(e,{acao:'prioridade',via:'caixa'});
    const alta = reserva(e,x,12000);
    fazer(e,{acao:'prioridade',via:'crescer'});
    expect(reserva(e,x,12000)).toBeLessThan(alta);
    const grava = gravarEtapas(() => avancarAno(e,c));
    for(const etapa of ETAPAS_DO_ANO) {
      const g=grava.get(etapa.id);
      if(g) expect(foraDa(etapa.escreve,new Set([...g.escreve,...g.livro]))).toEqual([]);
    }
    expect(noBairro(e).fase).toBe(1);
    expect(eu(e).n.plano_vida).toBeUndefined();
    conferir(e);
  });
});

describe('Impacto além do laboratório', () => {
  it('fusão transfere a fatura aberta e não recria a receita', () => {
    const e = inicio();
    fazer(e,{acao:'bairro',via:'ouvir'});
    fazer(e,{acao:'bairro',via:'contratar'});
    ano(e);
    operar(e,c,{tipo:'abrir',setor:'tecnologia',valor:500000});
    operar(e,c,{tipo:'fundir',empresa:'empresa2',com:'empresa'});
    expect(empresasDe(e).reduce((s,x)=>s+(x.n.receber_v ?? 0),0)).toBe(12000);
    for(let i=0;i<3;i++) ano(e);
    expect(empresasDe(e).some(x=>x.n.receber_v)).toBe(false);
    expect(e.historico.flatMap(h=>h.mudancas??[]).filter(m=>m.r==='fatura' && m.c.endsWith('.caixa'))).toHaveLength(1);
    conferir(e);
  });
  it('a votação autoriza três anos, movimenta o Tesouro e pode rejeitar o mesmo programa', () => {
    const e = comPesquisa();
    expect(trava(e,{acao:'assembleia',via:2})).toBeTruthy();
    Object.assign(pais(e).n,{carta_h:2,rede_pais:95,saude:5});
    const recusada=structuredClone(e);
    Object.assign(pais(e).n,{programa_v:3,beneficio_v:98765,exercicio_v:2});
    Object.assign(pais(recusada).n,{rede_pais:26,saude:100,divida:130});
    for (const w of [e,recusada]) {
      fazer(w,{acao:'assembleia',via:1});
      expect(trava(w,{acao:'assembleia',via:2})).toBeTruthy();
      ano(w);
    }
    expect(pais(e).n.programa_v).toBe(1);
    expect(pais(e).n.exercicio_v).toBe(1);
    expect(pais(e).n.beneficio_v).toBeGreaterThan(0);
    expect(pais(e).n.beneficio_v).toBeLessThan(98765);
    expect(pais(recusada).n.programa_v ?? 0).toBe(0);
    expect(pais(e).n.saude).toBeGreaterThan(5);
    for(let i=0;i<3;i++) ano(e);
    expect(pais(e).n.programa_v).toBe(0);
    expect(e.historico.flatMap(h=>h.mudancas??[]).filter(m=>m.r==='servico_publico' && m.p==='tesouro')).toHaveLength(3);
    conferir(e); conferir(recusada);
  });
  it('conflito interrompe vendas internacionais e deixa a decisão de saída disponível', () => {
    const e = comPesquisa();
    const x = unidade(e,'fabrica')!;
    pais(e).t.patentes_v='1';
    e.entidades.liga!.n.relacao=70;
    fazer(e,{acao:'porto',indice:2});
    fazer(e,{acao:'produzir',id:1});
    for(let i=0; i<4 && !x.n.atendidos_v; i++) ano(e);
    expect(x.n.atendidos_v).toBeGreaterThan(0);
    const receita = x.n.receita;
    e.entidades.liga!.q.sancao={v:1,causa:null,ano:e.ano,idade:e.idade};
    ano(e);
    expect(x.n.atendidos_v).toBe(0);
    expect(x.n.receita).toBe(receita);
    fazer(e,{acao:'porto',indice:0});
    fazer(e,{acao:'produzir',id:1,retirar:true});
    expect(x.n.produto_v).toBe(0);
    conferir(e);
  });
  it('atraso em crise preserva o recebível e corta a verba de expansão', () => {
    const e = inicio();
    fazer(e,{acao:'bairro',via:'ouvir'});
    fazer(e,{acao:'bairro',via:'contratar'});
    ano(e);
    pais(e).q.crise = {v:1,causa:null,ano:e.ano,idade:e.idade};
    const x=empresasDe(e)[0]!;
    const antes=x.n.caixa;
    ano(e);
    expect(x.n.receber_v).toBe(12000);
    expect(x.n.caixa).toBe(antes);
    expect(reserva(e,x,12000)).toBeGreaterThan(6000);
    ano(e);
    expect(x.n.receber_v).toBe(0);
    conferir(e);
  });
});

it('uma única escolha no ano completo afeta entrega, contas, estado social e parecer do SISIC', () => {
  const base = comPesquisa();
  operar(base,c,{tipo:'sisic',ativo:true});
  fazer(base,{acao:'bairro',via:'ouvir'});
  const com=structuredClone(base);
  const sem=structuredClone(base);
  fazer(com,{acao:'bairro',via:'contratar'});
  fazer(sem,{acao:'bairro',via:'recusar'});
  const foto=escreverSave({...saveVazio(),vida:com});
  const copia=lerSave(foto,c).vida!;
  for(const e of [com,sem,copia]) {
    avancarAno(e,c);
    conferir(e);
  }
  expect(com).toEqual(copia);
  expect(pais(com).n.rua_v).toBe(2);
  expect(pais(sem).n.rua_v).not.toBe(2);
  const loja = unidade(com,'fabrica')!;
  const alternativa = unidade(sem,'fabrica')!;
  expect(loja.n.receita! - alternativa.n.receita!).toBeCloseTo(12000);
  expect(loja.n.sisic_receita! - alternativa.n.sisic_receita!).toBeCloseTo(12000);
  expect(com.entidades.lugar!.n.desemprego).toBeLessThanOrEqual(sem.entidades.lugar!.n.desemprego!);
  expect(com.historico.find(h=>h.ref==='rua:bairro')?.causas?.length).toBeGreaterThan(0);
});

it('a decisão da padaria sobrevive à sucessão e permite financiar duas frentes em órbita', () => {
  const e = comPesquisa(3);
  fazer(e,{acao:'bairro',via:'ouvir'});
  const sem = structuredClone(e);
  fazer(e,{acao:'bairro',via:'contratar'});
  fazer(sem,{acao:'bairro',via:'recusar'});
  for (let i=0; i<5; i++) { ano(e); ano(sem); }
  expect(noBairro(sem).fase).toBe(6);
  expect(noBairro(e).formou).toBe(true);
  expect(pais(e).n.pecas_v ?? 0).toBe(0);
  expect(missao(e).redundancia).toBe(true);
  expect(missao(sem).redundancia).toBe(false);
  const passar = (antiga:EstadoVida) => {
    antiga.ano += 60 - antiga.idade;
    antiga.idade = 60;
    criarPersonagem(antiga,c,'filho',[]);
    antiga.entidades.filho!.nascimento = antiga.ano - 30;
    morrer(antiga,c);
    return continuarComoHerdeiro(antiga,c);
  };
  const filha = passar(e);
  const outra = passar(sem);
  expect(memoriaDoBairro(filha)).toEqual(memoriaDoBairro(e));
  expect(trava(outra,{acao:'missao',via:'dupla'})).toBeTruthy();
  expect(trava(filha,{acao:'missao',via:'dupla'})).toBeNull();
  fazer(filha,{acao:'missao',via:'dupla'});
  for (let i=0; i<12 && !pais(filha).n.marco_v; i++) ano(filha);
  expect(pais(filha).n.dados_v).toBe(2);
  expect(pais(filha).n.potencia_v).toBeGreaterThan(0);
  expect(memoriaDoBairro(filha).at(-1)).toContain('oficina de Caio');
  expect(pais(filha).n.ano_missao_v!).toBeGreaterThan(pais(filha).n.ano_oficina_v!);
  conferir(filha);
  conferir(outra);
});

it('a falha custa caixa, é registrada e outra tentativa pode reproduzir o experimento', () => {
  const e = comPesquisa();
  const id = Array.from({length:100},(_,k)=>k+1).find(id => {
    const copia = structuredClone(e);
    fazer(copia,{acao:'oficina',id});
    ano(copia);
    return pais(copia).n.falhas_h;
  })!;
  const x = unidade(e,'fabrica')!;
  const antes = x.n.caixa!;
  fazer(e,{acao:'oficina',id});
  ano(e);
  expect(x.n.caixa!).toBeLessThan(antes);
  expect(validar(e).has(id)).toBe(false);
  expect(eu(e).n.oficina_v).toBe(id);
  for (let i=0; i<16 && !validar(e).has(id); i++) ano(e);
  expect(validar(e).has(id)).toBe(true);
  conferir(e);
});

it('a tesouraria divide o limite com a carteira pessoal e para ao devolver o mandato', () => {
  const e = inicio();
  const x = empresasDe(e)[0]!;
  x.n.caixa = 600000;
  x.n.valor = 900000;
  e.entidades.mercado!.n.dinheiro! -= dinheiroDoMundo(e);
  const pessoal = aplicadoNoMercado(e);
  expect(caixaDeTesouraria(e,x)).toBe(0);
  operar(e,c,{tipo:'sisic',ativo:true,completo:true});
  const aplicavel = caixaDeTesouraria(e,x);
  expect(aplicavel).toBeGreaterThan(0);
  expect(aplicadoNoMercado(e)).toBe(pessoal+aplicavel);
  const clone = structuredClone(e);
  eu(clone).n.renda_fixa = capacidadeDoMercado(clone) * 2;
  expect(parteQueCabe(clone)*aplicadoNoMercado(clone)).toBeCloseTo(capacidadeDoMercado(clone),0);
  const sem = structuredClone(e);
  operar(sem,c,{tipo:'sisic',ativo:false});
  expect(caixaDeTesouraria(sem, empresasDe(sem)[0]!)).toBe(0);
  avancarAno(e,c);
  avancarAno(sem,c);
  expect(fluxoDoGrupo(sem).financeiro).toBe(0);
  const f = fluxoDoGrupo(e);
  expect(Math.abs(f.financeiro)).toBeGreaterThan(0);
  for (const [k,valor] of f.linhas) {
    expect(f.origem.get(k)?.reduce((s,l)=>s+l.valor,0)).toBeCloseTo(valor);
  }
  expect(e.historico.flatMap(h=>h.mudancas ?? []).filter(m=>m.r==='carteira' && m.c.endsWith('.caixa'))).toHaveLength(1);
  conferir(e);
  conferir(sem);
});

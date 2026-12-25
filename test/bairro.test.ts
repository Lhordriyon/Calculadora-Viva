import { expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { escreverSave, lerSave, saveVazio } from '../src/jogo/salvar.ts';
import { empresasDe } from '../src/motor/campos.ts';
import { motivoParaNaoOperar, operar } from '../src/motor/carteira.ts';
import { conferirContas } from '../src/motor/contas.ts';
import { anoDasConexoes, missao } from '../src/motor/conexoes.ts';
import { fluxoDoGrupo } from '../src/motor/demonstracoes.ts';
import { conferirEstado } from '../src/motor/invariantes.ts';
import { eu, pais } from '../src/motor/laboratorio.ts';
import { estimarLinha, memoriaDaLinha, parecerDaLinha } from '../src/motor/linha-noturna.ts';
import { lancar, novaEntrada } from '../src/motor/livro.ts';
import { dinheiroDoMundo } from '../src/motor/moeda.ts';
import { apresentarStorylet } from '../src/motor/storylets.ts';
import type { EstadoVida, Mudanca } from '../src/motor/tipos.ts';
import { avancarAno, escolher, nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();
function abrir() {
  const e=nascer(c,{semente:17,ano:2026});
  e.idade=28;
  e.ano+=28;
  eu(e).n.dinheiro=2_500_000;
  e.entidades.mercado!.n.dinheiro! -= dinheiroDoMundo(e);
  operar(e,c,{tipo:'abrir',setor:'tecnologia',valor:1_000_000});
  return e;
}
const rota=(via:number)=>({tipo:'horizonte' as const,acao:'linha' as const,via});
function decisao(e:EstadoVida,id:string,opcao:number) {
  apresentarStorylet(e,c.porId.get(id)!,undefined,'diretor',[]);
  expect(e.pendente?.opcoes[opcao]?.disponivel).toBe(true);
  escolher(e,c,opcao);
}
function conferir(e:EstadoVida) {
  expect(conferirEstado(e,c)).toEqual([]);
  for(const h of e.historico) expect(conferirContas(e,h)).toEqual([]);
}
function fechar(e:EstadoVida) {
  e.ano++; e.idade++;
  const r:Mudanca[]=[];
  const h=novaEntrada(e,{tipo:'regra',causa:'regra',ref:'ano',texto:''});
  anoDasConexoes(e,r,0);
  lancar(e,h,r);
}

it('cada desfecho de dezembro agenda só a continuação que ele torna verdadeira, e a cena sobrevive ao save', () => {
  const e = abrir();
  const naoFalaDeVan = (id: string) => !/\bvan\b/i.test(c.porId.get(id)!.texto as string);
  const primeira = c.porId.get('o_onibus_das_dez')!;
  expect(primeira.escolhas!.map(x => x.resultado!.efeitos!.agendar![0]!.evento)).toEqual(['dezoito_assinaturas', 'a_conta_da_van', 'a_ladeira_das_dez']);
  expect(naoFalaDeVan('a_ladeira_das_dez')).toBe(true);
  for (let i = 0; i < primeira.escolhas!.length; i++) {
    const volta = structuredClone(e);
    apresentarStorylet(volta, primeira, undefined, 'diretor', []);
    const lida = lerSave(escreverSave({ ...saveVazio(), vida: volta }), c).vida!;
    escolher(lida, c, i);
    const proximo = lida.agenda.at(-1)!;
    apresentarStorylet(lida, c.porId.get(proximo.evento)!, undefined, 'diretor', [proximo.origem!]);
    escolher(lida, c, 0);
    expect(lida.historico.find(h => h.ref === proximo.evento)?.causas).toContain(lida.historico.find(h => h.ref === primeira.id)!.id);
    expect(lida.agenda.some(a => a.evento === 'a_chave_de_boca')).toBe(true);
    conferir(lida);
  }
});

it('a van da empresa começa por uma escolha da história e a notícia aponta para ela', () => {
  const e = abrir();
  decisao(e, 'a_ladeira_das_dez', 2);
  expect(eu(e).n.linha_v).toBe(1);
  avancarAno(e, c);
  const viagem = e.historico.find(h => h.ref === 'linha:viagem')!;
  expect(viagem.causas).toContain(e.historico.find(h => h.ref === 'a_ladeira_das_dez')!.id);
  conferir(e);
});

it('Helena só anda com quem joga: o conselho sozinho não começa a história, e a matrícula paga volta', () => {
  const e = abrir();
  operar(e, c, { tipo: 'sisic', ativo: true, completo: true });
  for (let i = 0; i < 6; i++) fechar(e);
  expect(pais(e).n.rua_v ?? 0).toBe(0);
  let formou = 0;
  for (let s = 0; s < 40; s++) {
    const w = nascer(c, { semente: 900 + s, ano: 2026 });
    w.idade = 28; w.ano += 28;
    eu(w).n.dinheiro = 5000;
    w.entidades.mercado!.n.dinheiro! -= dinheiroDoMundo(w);
    decisao(w, 'a_padaria_apagada', 2);
    const id = w.historico.at(-1)!.id;
    for (let i = 0; i < 4; i++) fechar(w);
    expect(w.historico.find(h => h.ref === 'rua:bairro')!.causas).toEqual([id]);
    if (pais(w).n.caio_v === 2) formou++;
  }
  expect(formou).toBeGreaterThan(15);
});

it('a lista da escola deixa lembrança, agenda o reencontro e altera a lotação do mesmo trajeto',()=>{
  const e=abrir();
  const outra=structuredClone(e);
  decisao(e,'o_onibus_das_dez',0);
  decisao(outra,'o_onibus_das_dez',2);
  expect(e.agenda.some(a=>a.evento==='dezoito_assinaturas' && a.ano===e.ano+1)).toBe(true);
  expect(outra.agenda.some(a=>a.evento==='a_ladeira_das_dez')).toBe(true);
  expect(estimarLinha(e,1).alunos-estimarLinha(outra,1).alunos).toBe(3);
  const id=memoriaDaLinha(e)[0]!.causa;
  expect(id).toBeTruthy();
  operar(e,c,rota(1));
  avancarAno(e,c);
  expect(e.historico.find(h=>h.ref==='linha:viagem')?.causas).toContain(id);
  const f=fluxoDoGrupo(e);
  expect(f.linhas.some(([k,v])=>k.includes('Passagens') && v>0)).toBe(true);
  expect(f.linhas.some(([k,v])=>k.includes('Transporte') && v<0)).toBe(true);
  conferir(e); conferir(outra);
});

it('as duas trajetórias de Bia mudam risco, manutenção e resultado de uma pane',()=>{
  const e=abrir();
  const antes=estimarLinha(e,1,true);
  const outra=structuredClone(e);
  decisao(e,'o_radio_da_cozinha',1);
  decisao(outra,'o_radio_da_cozinha',0);
  expect(estimarLinha(e,1).risco).toBeLessThan(estimarLinha(outra,1).risco);
  expect(e.agenda.at(-1)?.evento).toBe('o_arquivo_da_chuva');
  expect(outra.agenda.at(-1)?.evento).toBe('o_chiado_no_telescopio');
  decisao(e,'a_primeira_escuta',0);
  decisao(outra,'a_primeira_escuta',1);
  expect(estimarLinha(e,1,true).formados).toBeGreaterThan(antes.formados);
  expect(estimarLinha(outra,1,true).custo).toBe(antes.custo-750);
  conferir(e); conferir(outra);
});

it('uma turma cria capacidade de manutenção, persiste ao salvar e suspender a linha interrompe a cobrança',()=>{
  const e=abrir();
  pais(e).n.bateria_v=1;
  expect(missao(e).redundancia).toBe(false);
  operar(e,c,rota(1));
  fechar(e);
  const copia=lerSave(escreverSave({...saveVazio(),vida:e}),c).vida!;
  for(let i=0;i<5;i++){ fechar(e); fechar(copia); }
  expect(copia).toEqual(e);
  expect(missao(e).redundancia).toBe(true);
  const antes=empresasDe(e)[0]!.n.caixa;
  const formados=pais(e).n.formados_v;
  operar(e,c,rota(0)); fechar(e);
  expect(empresasDe(e)[0]!.n.caixa).toBe(antes);
  expect(pais(e).n.formados_v).toBe(formados);
  expect(eu(e).n.passageiros_v).toBe(0);
  conferir(e);
});

it('o conselho respeita a retirada do mandato e a falta de caixa',()=>{
  const e=abrir();
  const antes=structuredClone(e);
  for(const via of [4,8,-1,2.6,NaN,0]) expect(motivoParaNaoOperar(e,c,rota(via))).toBeTruthy();
  expect(e).toEqual(antes);
  operar(e,c,{tipo:'sisic',ativo:true,completo:true});
  expect(parecerDaLinha(e).melhor?.esperado).toBeGreaterThan(0);
  operar(e,c,rota(4));
  operar(e,c,{tipo:'sisic',ativo:false});
  expect(eu(e).n.linha_v).toBe(0);
  const x=empresasDe(e)[0]!;
  x.n.caixa=400;
  expect(motivoParaNaoOperar(e,c,rota(1))).toBeTruthy();
  expect(parecerDaLinha(e).melhor).toBeUndefined();
});

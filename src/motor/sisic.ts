/** Conselho do grupo. Só executa operações que a empresa poderia fazer na folha.
 * A diretoria resolve preço, equipe e produto. A tesouraria arbitra entre projetos
 * concorrentes usando o caixa livre de cada pessoa jurídica, sem usar a conta pessoal.
 */

import { type Compra, contarLotes, cotar, percentual, deliberarControle, disponivelParaCapital, caminhoDoDono, metaDoGrupo } from './controle.ts';
import { empresasDe, parteNasEmpresas } from './campos.ts';
import { caixaDoAno, capitalDaNova, porCapitalParaTrabalhar, retornoDoLancamento } from './capital.ts';
import { PASTAS, CADEIRAS } from './fronteiras.ts';
import { cadeira, descobriu } from './laboratorio.ts';
import { construirLaboratorio, custoDoLaboratorio, laboratoriosNovos, motivoDoLaboratorio, previsaoDaCiencia, ritmoDosLaboratorios, verbaDaCiencia } from './ciencia.ts';
import { livreDe, operadora } from './frentes.ts';
import type { Conteudo } from './conteudo.ts';
import { analiseDoCade } from './demonstracoes.ts';
import { aEmpresa, alvoDaAquisicao, custoDaAquisicao, lugarLivre, motivoParaNaoOperarEmpresa, operarEmpresa, precoDaAquisicao, setoresDeEmpresa } from './empresa.ts';
import { ceoDe } from './governanca.ts';
import { controladoraEmpresa, motivoParaNaoOperarGrupo, operarGrupo, type OperacaoGrupo } from './grupo.ts';
import { lerHistorico, preverReceita } from './previsao.ts';
import { definirTexto, definirNumero, lancar, novaEntrada, somar } from './livro.ts';
import { ALCADA, mandatoDoConselho, reserva } from './mandato-sisic.ts';
import { controladaPor } from './societario.ts';
import { momentoDoPais, type Momento } from './pais.ts';
import { cicloDoPais, oPais, paisDaEmpresa } from './mundo-das-empresas.ts';
import { fatorDaMaoDeObra, SALARIOS, type Salario, exportacaoDe, alcanceDaCampanha, atratividade, fatorDoInsumo, forcaDaConcorrente, precoDoSetor, temMidia, custoDaObra, custoDeExportar, custoDoLancamento, economiaDo, jurosDaEmpresa, motivoParaNaoOperarNegocio, ocupacaoDe, ofertaDe, operarNegocio, PRECOS, espacoNoMercado, procura, velhiceDoProduto, type OperacaoNegocio, type Preco } from './negocio.ts';
import { estruturaDe } from './unidades.ts';
import { CREDITO_DA_EMPRESA, ATRATIVIDADE_NO_CRESCIMENTO, CONCORRENCIA, CAPITAL_MINIMO_EMPRESA } from './regras.ts';
import { formatarDinheiro as reais, pedidosDiante } from './texto.ts';
import type { Parceiro } from './constantes.ts';
import type { Entidade, EstadoVida, Mudanca } from './tipos.ts';

/** O mesmo pedido, dito de outro jeito a cada ano. */
const JEITOS_DE_ENTRAR = ['Jeferson Bezerra quis entrar em ', 'Jeferson Bezerra trouxe um mapa e apontou ', 'Jeferson Bezerra insistiu em abrir caminho em ', 'Jeferson Bezerra fez as contas de uma empresa de '] as const;

export const perspectivas = [
  ['Hélio Musgo', 'Pesquisa e renovação do produto'],
  ['João Roquefé', 'Custos e produção de insumos'],
  ['Bernardo Arnô', 'Marca, qualidade e preço'],
  ['Valter Bufê', 'Lucro sobre o preço de compra'],
  ['Carlinhos Mungue', 'Risco de repetir perdas e de pagar caro'],
  ['Raí Dália', 'Ciclo econômico, dívida e reserva'],
  ['Jeferson Bezerra', 'Capacidade, clientes e novos países'],
] as const;

const caixa = (x: Entidade) => x.n['caixa'] ?? 0;
const livre = (e: EstadoVida, x: Entidade) => Math.max(0, caixa(x) - reserva(e, x));
const pct = (x: number) => Math.round(x * 100) + '%';

export function destinos(e: EstadoVida, c: Conteudo) {
  return c.mundo.estrangeiros.flatMap(p => {
    const pais = e.entidades[p.id];
    if (!pais || pais.q['sancao'] || (pais.n['relacao'] ?? 0) < 30) return [];
    const nota = (pais.n['relacao'] ?? 0) + (pais.q['acordo'] ? 20 : 0) + (pais.n['crescimento'] ?? 0) * 2 - p.imposto * 50;
    return [{ ...p, nota }];
  }).sort((a, b) => b.nota - a.nota);
}

// Simula os três preços sem escrever no estado. Mede margem de contribuição,
// respeitando demanda, qualidade, capacidade e espaço efetivo no mercado.
export function melhorPreco(e: EstadoVida, c: Conteudo, x: Entidade): Preco {
  const eco = economiaDo(c.setores.get(x.t['setor'] ?? ''));
  const margem = precoDoSetor(ofertaDe(e,x.t.setor)) * (x.q.guerra ? 1 - CONCORRENCIA.corteNaGuerra : 1);
  const insumo = (1 - eco.margem) * fatorDoInsumo(e,c,x) * estruturaDe(e,c,x).fatorDoCentro;
  const espaco = espacoNoMercado(e,c,x);
  const ganho = (nivel: Preco) => {
    const p = PRECOS[nivel];
    const sim = { ...x, t: { ...x.t, preco: nivel } };
    const volume = Math.min(x.n['capacidade'] ?? 0, procura(e, c, sim, espaco));
    return volume * (margem * p.preco * (1 - (x.n['marketing'] ?? 0) - (x.n['pd'] ?? 0)) - insumo * p.custo);
  };
  const niveis: Preco[] = ['medio', 'popular', 'premium'];
  // O prêmio só vence quando o preço cobre a perda de volume e o custo superior.
  return niveis.map(nivel=>({nivel,valor:ganho(nivel)})).sort((a,b)=>b.valor-a.valor)[0]!.nivel;
}

// Quatro planos a preços constantes. A simulação não lança nada no livro.
// Receita extra depende da marca, da qualidade e de conseguir atender a fila.
export function planejarVerbas(e: EstadoVida, c: Conteudo, x: Entidade) {
  const eco = economiaDo(c.setores.get(x.t.setor ?? ''));
  const estrutura = estruturaDe(e,c,x);
  const insumo = (1 - eco.margem) * fatorDoInsumo(e,c,x) * estrutura.fatorDoCentro;
  const tarifa = precoDoSetor(ofertaDe(e,x.t.setor)) * (x.q.guerra ? 1 - CONCORRENCIA.corteNaGuerra : 1);
  const p = PRECOS[(x.t.preco as Preco) ?? 'medio'];
  const alcance = alcanceDaCampanha(e,c,x);
  const fama = (e.entidades.eu!.n.fama ?? 0) / 5 + (temMidia(e) ? 10 : 0);
  const tecnologia = ((e.entidades.pais!.n.tecnologia ?? 50) - 50) * .2;
  const antigo = velhiceDoProduto(e,x);
  const rival = forcaDaConcorrente(x);
  const demanda = procura(e,c,x);
  const tracao = (x.n.tracao ?? 0) / 100;
  const desconto = 1 + Math.max(.08,jurosDaEmpresa(e));
  const teto = (x.n.capacidade ?? 0) + (x.n.obra ?? 0);
  const planos = [];
  for (const marketing of [.03,.08]) for (const pd of [.03,.08]) {
    const sim = { ...x,n:{ ...x.n } };
    let pedidos = demanda, total = 0;
    for (let ano=1; ano<=4; ano++) {
      pedidos *= Math.max(.5,1 + tracao + (atratividade(sim)-rival) * ATRATIVIDADE_NO_CRESCIMENTO);
      const volume = Math.min(teto,pedidos);
      total += volume * (tarifa * p.preco * (1-marketing-pd) - insumo * p.custo) / desconto ** ano;
      const q = Math.min(100,Math.max(0,35 + pd * 600 * estrutura.fatorDoLaboratorio + tecnologia - antigo));
      sim.n.qualidade = (sim.n.qualidade ?? 50) * .75 + q * .25;
      const m = Math.min(100,30 + marketing * 600 * alcance + (sim.n.qualidade - 50) * .3 + fama);
      sim.n.marca = (sim.n.marca ?? 50) * .75 + m * .25;
    }
    planos.push({marketing,pd,total});
  }
  return planos.sort((a,b)=>b.total - a.total)[0]!;
}

type Projeto = {
  x: Entidade;
  custo: number;
  retorno: number;
  proposta: string;
  tipo: 'lancar' | 'expandir' | 'comprar' | 'ramo' | 'filial' | 'fornecedor';
  executar: () => string | null;
};

/**
 * O conselho presta contas (I-275): o investimento do ano que ele prometeu fica anotado (`eu.promessa_v`: o ano, a
 * empresa, o tipo, o custo, o ganho por ano que prometeu e o lucro de então). Dois anos depois, com a obra pronta e um
 * ano de vendas, ele diz o que prometeu e o que aconteceu. Se ficou abaixo da metade, desconta um quinto da próxima
 * conta do mesmo tipo.
 */
const PRAZO_DA_PROMESSA = 2;
const NOME_DO_PROJETO: Record<'lancar' | 'expandir', string> = { lancar: 'o produto novo', expandir: 'a obra' };
function prestarContas(e: EstadoVida, reg: Mudanca[]): { texto: string; falhou: string; causa: number | undefined } | null {
  const dado = e.entidades.eu!.t.promessa_v;
  if (!dado) return null;
  const [ano, registro, tipo, custo, ganho, antes] = dado.split('|');
  if (e.ano < Number(ano) + PRAZO_DA_PROMESSA) return null;
  definirTexto(e, reg, 'eu', 'promessa_v', '');
  const x = empresasDe(e).find((a) => String(a.registro) === registro);
  if (!x || !(tipo === 'lancar' || tipo === 'expandir')) return null;
  const veio = (x.n.lucro ?? 0) - Number(antes);
  const falhou = veio < Number(ganho) / 2;
  const mudou = Math.abs(veio) < 1 ? 'O lucro dela ficou igual.' : 'O lucro dela ' + (veio > 0 ? 'subiu ' : 'caiu ') + reais(Math.abs(veio)) + '.';
  return {
    texto: 'Em ' + ano + ', o conselho gastou ' + reais(Number(custo)) + ' com ' + NOME_DO_PROJETO[tipo] + ' de ' + x.nome + ' e prometeu ' + reais(Number(ganho)) + ' a mais por ano. ' + mudou +
      (falhou ? ' Na próxima, ele promete menos.' : ''),
    falhou: falhou ? tipo : '',
    causa: e.historico.findLast((h) => h.ref === 'sisic:ano' && h.ano === Number(ano))?.id,
  };
}

// Cada cadeira vota a partir dos mesmos números. A reserva e as restrições
// societárias continuam obrigatórias mesmo com maioria favorável.
function deliberar(e: EstadoVida, p: Projeto, piso: number) {
  const n = p.x.n;
  const folga = livre(e, p.x);
  const peso = p.custo / Math.max(1, folga);
  const margem = (n['lucro'] ?? 0) / Math.max(1, n['receita'] ?? 0);
  const inovar = p.tipo === 'lancar' || p.tipo === 'ramo';
  const escalar = p.tipo === 'expandir' || p.tipo === 'filial';
  const votos = [
    inovar || p.retorno >= 1.4 * piso,
    p.tipo === 'fornecedor' || (margem > 0.08 && peso < 0.7),
    p.tipo === 'lancar' || p.tipo === 'comprar' || (n['marca'] ?? 50) >= 50,
    p.retorno >= piso * (p.tipo === 'comprar' ? 1.25 : 1.1),
    (n['sisic_perdas'] ?? 0) < 2 && p.retorno * 0.8 >= piso && peso <= 0.8,
    peso <= (e.entidades['pais']?.q['crise'] ? 0.35 : 0.7) && (n['divida'] ?? 0) < Math.max(1, caixa(p.x)),
    escalar || p.tipo === 'ramo' || peso <= 0.35,
  ];
  const nomes: string[] = perspectivas.map(([nome]) => nome);
  for (const pasta of PASTAS) {
    if (!cadeira(e, pasta)) continue;
    nomes.push(CADEIRAS[pasta].nome);
    if (pasta === 'pesquisa') votos.push(inovar || (descobriu(e, 'atlas') && escalar) || (n['pd'] ?? 0) >= 0.03);
    if (pasta === 'cuidado') votos.push(escalar || (n['qualidade'] ?? 50) >= 60 || p.x.t['preco'] === 'popular');
    if (pasta === 'auditoria') votos.push(peso <= 0.5 && (p.tipo !== 'comprar' || (n['divida'] ?? 0) <= 0));
  }
  const sim = votos.filter(Boolean).length;
  const contra = nomes.filter((_, i) => !votos[i]);
  return { sim, total: votos.length, contra, nota: p.retorno * (0.5 + sim / (2 * votos.length)) };
}

// Controle parcial preserva capital de giro. Descontamos a dívida da
// capacidade de financiar a integração, sem somá-la ao preço das ações.
export function avaliarCompra(e: EstadoVida, c: Conteudo, x: Entidade, alvo: Entidade) {
  const cade = analiseDoCade(e,c,x.t.setor ?? '',alvo.id);
  const lucro = alvo.n.lucro ?? 0;
  const endividamento = (alvo.n.divida ?? 0) / Math.max(1,alvo.n.receita ?? 0);
  const equipes = Math.abs((x.n.qualidade ?? 50) - (alvo.n.qualidade ?? 50)) / 100;
  const integracao = Math.round(Math.max(0, alvo.n.receita ?? 0) * (.01 + .04 * equipes + (cade.decisao === 'barrada' ? .1 : 0)));
  const teto = livre(e,x) * (e.entidades.pais?.q.crise ? .40 : .78);
  const parte = [1,.75,.51].find(f => custoDaAquisicao(e,x.id,f) + integracao <= teto);
  const fracao = parte ?? .51;
  const custo = custoDaAquisicao(e,x.id,fracao) + integracao;
  const retorno = lucro * fracao * Math.max(0,1 - .2 * endividamento - .18 * equipes) / Math.max(1,custo);
  const motivo = cade.decisao === 'barrada' ? 'O Cade não deixaria.' : !parte ? 'Faltaria caixa depois da compra.' :
    precoDaAquisicao(e,x.id) > 1 || custo <= 0 ? 'Estava cara.' : lucro <= 0 || retorno <= 0 ? 'O lucro não paga a dívida dela.' : '';
  return { custo, fracao, retorno, integracao, motivo };
}

// O orçamento precisa chegar antes de uma venda forçada de máquinas.
// Usar dados de abertura e o ciclo já publicado, sem sortear o ano futuro.
// A diretoria local estima as obrigações. A matriz só aporta numa operação
// com contribuição positiva e toma ações pelo dinheiro que efetivamente põe.
export function prepararGiro(e:EstadoVida,c:Conteudo,grupo:readonly Entidade[],fase:Momento,reg:Mudanca[]) {
  const decisoes:string[]=[];
  const pedidos=[];
  for (const x of grupo) {
    const n=x.n;
    if (x.q.holding || !n.capacidade || (x.t.pais && e.entidades[x.t.pais]?.q.sancao))continue;
    const mae=controladoraEmpresa(e,x);
    if(!mae || !controladaPor(e,mae) || mae.t.pais || (n.sisic_perdas ?? 0)>=2)continue;
    const setor=c.setores.get(x.t.setor ?? '');
    const eco=economiaDo(setor);
    const estrutura=estruturaDe(e,c,x);
    const p=PRECOS[(x.t.preco as Preco) || 'medio'];
    const fixo=(estrutura.capacidadePelaCidade*eco.fixo+estrutura.porteDoApoio) *
      SALARIOS[(x.t.salario as Salario) || 'mercado'].fixo * (x.t.pais ? 1 : fatorDaMaoDeObra(e));
    const obrigacoes=fixo+(n.divida ?? 0)*(jurosDaEmpresa(e)+CREDITO_DA_EMPRESA.amortizacao);
    if(caixa(x)>=obrigacoes+reserva(e,x))continue;
    const margem=precoDoSetor(ofertaDe(e,x.t.setor))*p.preco*(x.q.guerra ? 1-CONCORRENCIA.corteNaGuerra : 1)*
      (1-(n.marketing ?? 0)-(n.pd ?? 0))-(1-eco.margem)*p.custo*fatorDoInsumo(e,c,x)*estrutura.fatorDoCentro;
    if(margem<=0)continue;
    const local=paisDaEmpresa(x);
    const ciclo=(local ? cicloDoPais(e,c,local) : fase.empresa)*(setor?.ciclo ?? 1);
    const volume=Math.min(n.capacidade,procura(e,c,x)*Math.max(.4,1+Math.min(0,ciclo)-.12));
    const falta=Math.ceil(obrigacoes+reserva(e,x)-volume*margem-caixa(x));
    if(falta>0)pedidos.push({x,mae,falta,risco:(obrigacoes-volume*margem-caixa(x))/Math.max(1,obrigacoes)});
  }
  for(const {x,mae,falta} of pedidos.sort((a,b)=>b.risco-a.risco)) {
    const valor=Math.floor(Math.min(falta,disponivelParaCapital(e,mae)*.25));
    const op={tipo:'aportarNaControlada' as const,de:mae.id,para:x.id,valor};
    if(valor<1 || motivoParaNaoOperarGrupo(e,c,op))continue;
    const antes=x.n.participacao ?? 1;
    operarGrupo(e,c,op,reg,0);
    decisoes.push(mae.nome+' adiantou '+reais(valor)+' para as contas de '+x.nome+
      (antes<1 ? '. Em troca, a parte dela passou de '+percentual(antes)+' para '+percentual(x.n.participacao ?? 1) : '')+'.');
  }
  return decisoes;
}

export function anoDoSisic(e: EstadoVida, c: Conteudo, grupo: readonly Entidade[], antecipadas:string[]=[]): void {
  const reg: Mudanca[] = [];
  const ata = novaEntrada(e, { tipo: 'dinheiro', causa: 'regra', ref: 'sisic:ano', texto: '' });
  // As falas são os pareceres (a folha mostra num toque). A ata que se lê tem até três linhas: o que decidiram e por
  // quê, o que deu errado ou espera quem joga, e quanto a parte dele vale.
  const falas: string[] = [...antecipadas];
  const alertas: { peso: number; texto: string }[] = [];
  const parcial = mandatoDoConselho(e) === 'parcial';
  const projetos: Projeto[] = [];
  const paises = destinos(e, c);
  const crise = Boolean(e.entidades.pais!.q.crise || e.entidades.pais!.q.recessao);
  const compras: Compra[] = [];
  const comprometidas = deliberarControle(e,reg,grupo,falas,compras);
  const prioridade = !!metaDoGrupo(e) && grupo.some(x => (x.n.participacao ?? 1) <= .5);
  const capital = (x:Entidade) => comprometidas.has(x.id) || !controladaPor(e,x) || (prioridade && caminhoDoDono(e,x).fraca)
    ? 0 : disponivelParaCapital(e,x);
  const lotes = contarLotes(reg);
  if(lotes || prioridade) {
    const ultima=e.historico.findLast(h=>h.ref==='horizonte:controle' || h.ref==='horizonte:uniao' ||
      h.ref==='empresa:fundir' || h.ref==='fusao_de_iguais' ||
      h.mudancas?.some(m=>m.c.endsWith('.participacao') && (m.d ?? 0)<0));
    if(ultima) ata.causas=[ultima.id];
  }
  const nacional = momentoDoPais(e);
  const creditoCaro = jurosDaEmpresa(e) >= .25;
  if (creditoCaro) falas.push('Crédito caro. Finanças priorizou quitar dívidas e manter a operação. Projetos devem se pagar com caixa próprio e superar o retorno mínimo.');
  const perfil = e.entidades.eu!.t.prioridade_v;
  const premio = perfil === 'caixa' ? 0.065 : perfil === 'crescer' && !crise ? -0.02 : 0;
  // Sem empréstimo novo, a alternativa é aplicar o capital próprio.
  // O spread do banco só incide em quem ainda precisa de crédito.
  const custoCapital = grupo.some(x => (x.n.divida ?? 0)>0) ? jurosDaEmpresa(e) : Math.max(.05,jurosDaEmpresa(e)-CREDITO_DA_EMPRESA.spread/100)*.8;
  const piso = Math.max(0.075, custoCapital + (crise ? 0.06 : 0.02) + premio);
  if (perfil) falas.push('O conselho só investe no que promete render ' + pct(piso) + ' ao ano. ' + (crise ? 'Na crise, guarda mais caixa.' : 'A conta inclui os juros do banco e o que você pôs na frente.'));
  const contas = prestarContas(e, reg);
  if (contas) falas.push(contas.texto);
  const investir = (op: OperacaoGrupo): string | null => motivoParaNaoOperarGrupo(e, c, op) === null ? operarGrupo(e, c, op, reg, ata.id).resumo : null;
  const operacao = (x: Entidade, op: OperacaoNegocio): string | null =>
    motivoParaNaoOperarNegocio(e, c, op) === null ? operarNegocio(e, c, op, reg, x.nome).resumo : null;
  let reservaTotal = 0;
  for (const x of grupo) {
    const n = x.n;
    const id = x.id;
    const lucro = n['lucro'] ?? 0;
    const vendas = n['receita'] ?? 0;
    let integrando = false;
    if (n.ano_compra_v && n.ano_compra_v < e.ano && n.compra_v) {
      const realizado = lucro * (n.participacao ?? 1);
      falas.push('A compra de ' + x.nome + ' trouxe ' + reais(realizado) + ' de lucro. O conselho esperava ' + reais(n.esperado_v ?? 0) + '. ' +
        (realizado < (n.esperado_v ?? 0) ? 'O conselho adiou novos investimentos nesta unidade.' : 'A compra atingiu a meta.'));
      definirNumero(e,reg,id,'ano_compra_v',0);
      integrando = realizado < (n.esperado_v ?? 0);
    }
    const anterior = n['sisic_receita'];
    const previsao = !x.q.holding && descobriu(e, 'iris') ? preverReceita(lerHistorico(x.t.modelo_v), e.ano, vendas) : undefined;
    if (previsao) definirTexto(e, reg, id, 'modelo_v', JSON.stringify(previsao.estado));
    const quedaPrevista = !!previsao && previsao.valor < vendas * .92;
    const piorou = quedaPrevista || (anterior !== undefined && vendas < anterior * 0.95);
    const perdas = lucro < 0 ? (n['sisic_perdas'] ?? 0) + 1 : 0;
    definirNumero(e, reg, id, 'sisic_perdas', perdas);
    definirNumero(e, reg, id, 'sisic_receita', vendas);
    reservaTotal += reserva(e, x);
    if (x.q['holding'] || !n['capacidade']) continue;
    if(!controladaPor(e,x)) {
      falas.push('O conselho não mexe na '+x.nome+' enquanto você não mandar nela.');
      const fraca = caminhoDoDono(e,x).fraca ?? x;
      if (fraca === x) alertas.push({peso: 3, texto: 'Você tem '+percentual(fraca.n.participacao ?? 1)+' de '+fraca.nome+' e não manda nela. '+(parcial ? 'Recuperar a maioria depende de você.' : cotar(e,fraca,51).motivo || 'O conselho segue comprando de volta.')});
      continue;
    }

    const bloqueada = Boolean(x.t['pais'] && e.entidades[x.t['pais']]?.q['sancao']);
    const ceo = ceoDe(e, c, x)?.nome ?? x.nome;
    const mae = controladoraEmpresa(e, x);
    const falta = reserva(e, x) - caixa(x);
    if (mae && controladaPor(e,mae) && !bloqueada && falta >= 1 && perdas < 2 && (n['participacao'] ?? 1) === 1) {
      const valor = Math.floor(Math.min(falta, disponivelParaCapital(e, mae) * 0.25));
      const ok = valor >= 1 && investir({ tipo: 'transferirCaixa', de: mae.id, para: id, valor });
      falas.push(ceo + ' pediu ' + reais(falta) + ' para pagar as contas. ' + (ok ? 'O conselho liberou ' + reais(valor) : 'O conselho negou: a empresa que controla também está com o caixa contado') + '.');
    }
    const fila = ocupacaoDe(e, c, x);
    const margem = lucro / Math.max(1, vendas);
    const pais = paisDaEmpresa(x);
    const ciclo = (pais ? cicloDoPais(e,c,pais) : nacional.empresa) * (c.setores.get(x.t.setor ?? '')?.ciclo ?? 1);
    const desvio = Number(x.t.plano_v);
    const erro = desvio > 0 ? Math.max(-.3,Math.min(.3,vendas/desvio-1)) : 0;
    const tendencia = Math.max(-.4,Math.min(.35,(n.tracao ?? 0)/100 + ciclo + (atratividade(x)-forcaDaConcorrente(x))*ATRATIVIDADE_NO_CRESCIMENTO + erro * .25));
    const aperto = lucro < 0 || caixa(x) < reserva(e, x);
    const qualidade = n['qualidade'] ?? 50;
    const marca = n['marca'] ?? 50;
    // Sem escala para bancar o lançamento mínimo, desenvolver em etapas.
    // Não deixar uma margem ainda pequena impedir que a qualidade suba.
    const semEscala = custoDoLancamento(x) > caixa(x);
    const podeTestar = !aperto && !crise && livre(e, x) > vendas * (semEscala ? 0.04 : 0.06);
    const plano = podeTestar && margem > .08 && marca >= 50 && qualidade >= 60 && !piorou ? planejarVerbas(e,c,x) : null;
    const marketing = !aperto && marca<66 && margem>.11 && fila<1.2 ? .08 : plano?.marketing ?? (aperto ? (marca < 52 || fila < 1 ? .03 : 0) : podeTestar && (marca < 50 || (piorou && fila < 1) || (semEscala && fila < 1.1 && marca < 72)) ? 0.08 : 0.03);
    const pd = !aperto && qualidade<76 && margem>.11 ? .08 : plano?.pd ?? (aperto ? (qualidade < 75 ? .03 : 0) : (podeTestar || margem > 0.11) && (qualidade < 70 || piorou) ? 0.08 : 0.03);
    operacao(x, { tipo: 'verbas', empresa: id, marketing, pd });
    operacao(x, { tipo: 'salario', empresa: id, nivel: perdas >= 2 ? 'piso' : margem > 0.16 && qualidade < 70 ? 'acima' : 'mercado' });
    const preco = melhorPreco(e, c, x);
    operacao(x, { tipo: 'preco', empresa: id, nivel: preco });
    let ocupacao = ocupacaoDe(e, c, x);
    const divida = n['divida'] ?? 0;
    const amortizar = Math.floor(Math.min(divida,livre(e,x)-Math.max(0,-lucro)));
    if (amortizar >= 1 && operacao(x,{tipo:'pagar',empresa:id,valor:amortizar})) {
      falas.push(x.nome+' pagou '+reais(amortizar)+' da dívida e deixa de pagar '+reais(amortizar * jurosDaEmpresa(e))+' de juros por ano.');
    }
    const eco = economiaDo(c.setores.get(x.t.setor ?? ''));
    const tarifa = precoDoSetor(ofertaDe(e,x.t.setor)) * (x.q.guerra ? 1 - CONCORRENCIA.corteNaGuerra : 1) * PRECOS[preco].preco;
    const contribuicao = tarifa*(1-marketing-pd) - (1-eco.margem)*fatorDoInsumo(e,c,x)*estruturaDe(e,c,x).fatorDoCentro*PRECOS[preco].custo;
    // A direção regional compara o volume adicional de cada destino com o
    // custo de entrada. Uma sanção força reavaliação mesmo com rota aberta.
    const custoDeEntrada = custoDeExportar(c,x);
    if (!pais && contribuicao > 0 && custoDeEntrada <= capital(x)*.7 &&
        (!x.t.exporta || e.entidades[x.t.exporta]?.q.sancao || ocupacao < .9)) {
      const atual = exportacaoDe(e,x);
      const destinosViaveis = paises.flatMap(p => {
        const op = {tipo:'exportar' as const,empresa:id,para:p.id};
        if(motivoParaNaoOperarNegocio(e,c,op)) return [];
        const ganho = exportacaoDe(e,{...x,t:{...x.t,exporta:p.id}})-atual;
        const atende = Math.min(ganho,Math.max(0,n.capacidade!*(1-ocupacao)) + (lucro>0 && !crise ? .22*n.capacidade! : 0));
        return [{op,p,ganho,retorno:atende*contribuicao/Math.max(1,custoDeEntrada)}];
      }).sort((a,b)=>b.retorno-a.retorno || b.ganho-a.ganho);
      const destino = destinosViaveis[0];
      if(destino && destino.retorno > Math.max(.35,piso) && operacao(x,destino.op)) {
        ocupacao = ocupacaoDe(e,c,x);
        falas.push(x.nome+' passou a vender para '+destino.p.nome+'. Começar custou '+reais(custoDeEntrada)+'.');
      }
    }
    const pedidos = ocupacao * (1+tendencia);
    const corte = Math.min(.38,1-Math.max(ocupacao,pedidos)*1.22,1-6000/n.capacidade);
    if ((perdas >= 2 || (perdas && (crise || caixa(x)<reserva(e,x)))) && corte >= .08 && !n.obra &&
        operacao(x,{ tipo:'cortar', empresa:id, fracao:corte })) {
      falas.push(x.nome+' vendeu '+pct(corte)+' da estrutura depois de perder '+reais(-lucro)+'. O que ficou dá conta dos pedidos.');
      alertas.push({peso: 2, texto: x.nome+' perdeu '+reais(-lucro)+' e vendeu '+pct(corte)+' da estrutura para não quebrar.'});
    }
    if (desvio>0 && Math.abs(erro)>.18 && x===grupo[0]) falas.push(ceo+' revisou '+x.nome+'. Vendas de '+reais(vendas)+' ante '+reais(desvio)+' projetados. A diferença ajustou a demanda prevista.');
    const previstas = Math.round(Math.min(procura(e,c,x)*(1+tendencia),n.capacidade+(n.obra ?? 0))*tarifa);
    definirTexto(e,reg,id,'plano_v',String(previstas));
    // Uma aquisição abaixo da meta ainda precisa de gestão de preço,
    // pessoal e caixa. Só os investimentos aguardam a revisão.
    if (!capital(x) || aperto || bloqueada || integrando || (creditoCaro && (n.divida ?? 0) > 0)) continue;
    const propor = (op: Extract<OperacaoNegocio, { tipo: 'expandir' | 'lancar' }>, custo: number, retorno: number, proposta: string) => {
      if (motivoParaNaoOperarNegocio(e, c, op) === null) projetos.push({ tipo: op.tipo, x, custo, retorno, proposta, executar: () => operacao(x, op) });
    };
    if (velhiceDoProduto(e, x) > 0 || qualidade < 72 || marca < 62 || (piorou && !crise)) {
      const custo = custoDoLancamento(x);
      propor({ tipo: 'lancar', empresa: id }, custo, retornoDoLancamento(e, c, x, contribuicao),
        'Hélio Musgo quis renovar o produto de ' + x.nome + (piorou ? ' após queda nas vendas' : ' para recuperar qualidade'));
    }
    if (quedaPrevista && ocupacao > 1.05) falas.push('Íris projetou ' + reais(previsao!.valor) + ' em vendas para ' + x.nome +
      ' pelo método de ' + previsao!.metodo + '. A diretoria adiou a obra e vai reavaliar a fila no próximo ano.');
    const filaSegura = Math.min(ocupacao * 1.18,pedidos) - 1;
    if (filaSegura > .06 && !quedaPrevista) {
      // Uma obra maior pode destruir margem com capacidade ociosa.
      // Comparar o ganho incremental líquido das três escalas viáveis.
      const limite = capital(x)*(crise || creditoCaro ? .5 : 1);
      const fracao = ([.5,.25,.1] as const).map(f=>{
        const custo=custoDaObra(c,x,f,e);
        const ganho=n.capacidade!*(contribuicao*Math.min(f,filaSegura)-eco.fixo*f)*.75;
        return {f,custo,saldo:ganho-piso*custo};
      }).filter(o=>o.f<=filaSegura*1.32 && o.custo<=limite && o.saldo>=0)
        .sort((a,b)=>b.saldo-a.saldo)[0]?.f;
      if (fracao) {
        const custo = custoDaObra(c, x, fracao, e);
        propor({ tipo: 'expandir', empresa: id, fracao }, custo, n.capacidade * (contribuicao * Math.min(fracao,filaSegura) - eco.fixo*fracao) * .75 / Math.max(1,custo),
          (ceo === x.nome ? aEmpresa(x, 'A') : ceo + ', ' + aEmpresa(x, 'da') + ',') + ' informou que ' + pedidosDiante(ocupacao) + '. Jeferson Bezerra quis crescer ' + pct(fracao));
      }
    }
    const alvo = alvoDaAquisicao(e, id);
    if (!alvo || x.t['pais'] || !lugarLivre(e) || alvo.n['participacao_socia'] || (alvo.n['lucro'] ?? 0) <= 0) continue;
    const parecer = avaliarCompra(e, c, x, alvo);
    if (parecer.motivo) {
      if (!falas.length) falas.push('O conselho olhou ' + alvo.nome + ' e não comprou. ' + parecer.motivo);
      continue;
    }
    const { custo, fracao, retorno } = parecer;
    const op = { tipo: 'adquirir' as const, empresa: id, fracao };
    projetos.push({ tipo: 'comprar', x, custo, retorno,
      proposta: 'Valter Bufê quis comprar ' + pct(fracao) + ' de ' + alvo.nome + ' a ' + pct(precoDaAquisicao(e, id)) +
        ' do preço de referência. Finanças estimou ' + reais(parecer.integracao) + ' para integrar as equipes',
      executar: () => {
        if (alvoDaAquisicao(e, id) !== alvo || motivoParaNaoOperarEmpresa(e, c, op) ||
            custoDaAquisicao(e,id,fracao) + parecer.integracao > livre(e,x)) return null;
        const chave = lugarLivre(e);
        const s = operarEmpresa(e, c, op, reg, ata.id).resumo;
        const comprada = chave && e.entidades[chave];
        if (comprada && comprada.vivo !== false && comprada.registro === alvo.registro) {
          somar(e,reg,id,'caixa',-parecer.integracao,'integracao','mercado');
          somar(e,reg,id,'valor',-parecer.integracao,'integracao');
          definirNumero(e,reg,chave,'compra_v',custo);
          definirNumero(e,reg,chave,'esperado_v',retorno * custo);
          definirNumero(e,reg,chave,'ano_compra_v',e.ano);
        }
        return s;
      } });
  }

  // Comparar os ramos abertos a empresas no jogo. A próxima filial ocupa também
  // um ramo ainda não atendido, para aproveitar as vagas limitadas do grupo.
  if (!crise && (!prioridade || parcial) && lugarLivre(e)) {
    const ramos = new Set(grupo.filter(x => !x.q['holding']).map(x => x.t['setor']));
    const fornecedores = new Set([...ramos].map(s => c.setores.get(s ?? '')?.insumo));
    const sedes = grupo.filter(x => !x.t['pais'] && (!creditoCaro || !(x.n.divida ?? 0)) && (x.q['holding'] || (x.n['lucro'] ?? 0) > 0) && capital(x) >= CAPITAL_MINIMO_EMPRESA * (creditoCaro ? 28 : 16));
    const sede = sedes.sort((a, b) => Number(!!b.q['holding']) - Number(!!a.q['holding']) || livre(e, b) - livre(e, a))[0];
    if (sede) {
      const tetoDaNova = Math.floor(capital(sede) * (creditoCaro ? .35 : perfil==='caixa' ? .36 : .62));
      for (const fora of [undefined, ...(ramos.size >= 2 ? paises : [])]) for (const s of setoresDeEmpresa(c)) {
        if (grupo.some(x => !x.q['holding'] && x.t['setor'] === s.id && (x.t['pais'] ?? '') === (fora?.id ?? ''))) continue;
        const valor = capitalDaNova(e, c, s.id, fora?.id as Parceiro | undefined, tetoDaNova);
        const eco = economiaDo(s);
        const integrar = fornecedores.has(s.id) && !fora;
        const excesso = Math.max(0, ofertaDe(e, s.id) / 100 - 1);
        const retorno = ((eco.margem - eco.fixo - 0.06) * (1 - (fora?.imposto ?? 0.25)) / eco.giro + (integrar ? 0.08 : 0) - excesso * 0.3) * (fora ? 0.85 : 1);
        const op: OperacaoGrupo = { tipo: 'fundarSubsidiaria', controladora: sede.id, setor: s.id, valor, ...(fora ? { pais: fora.id } : {}) };
        projetos.push({ tipo: integrar ? 'fornecedor' : fora ? 'filial' : 'ramo', x: sede, custo: valor, retorno, proposta: (integrar ? 'João Roquefé quis produzir insumos em ' : JEITOS_DE_ENTRAR[e.ano % JEITOS_DE_ENTRAR.length]!) + s.nome + (fora ? ' no mercado ' + oPais(c, fora.id as Parceiro, 'da') : ''), executar: () => investir(op) });
      }
    }
  }

  const executados = new Set<string>();
  const gastos: number[] = [];
  let recusada = '';
  let feita: { texto: string; resumo: string } | null = null;
  let espera = '';
  // Com dinheiro para isso, o conselho faz até três compras e três empresas novas no mesmo ano.
  let compradas = 0;
  let novas = 0;
  const ehNova = (p: Projeto): boolean => p.tipo === 'ramo' || p.tipo === 'filial' || p.tipo === 'fornecedor';
  // A conta que falhou pesa na próxima do mesmo tipo.
  if (contas?.falhou) for (const p of projetos) if (p.tipo === contas.falhou) p.retorno *= 0.8;
  const pauta = projetos.map(p => ({ p, ...deliberar(e, p, piso) })).sort((a, b) => b.nota - a.nota);
  for (const { p, sim, total, contra } of pauta) {
    if ((executados.has(p.x.id) && !ehNova(p)) || (p.tipo === 'comprar' && compradas >= 3) || (ehNova(p) && novas >= 3)) continue;
    if (p.retorno < piso || p.custo > capital(p.x) * (creditoCaro || crise ? .5 : 1)) {
      recusada ||= p.proposta + '. ' + (p.retorno < piso
        ? 'Carlinhos Mungue pediu para esperar. Retorno estimado de ' + pct(p.retorno) + ', abaixo da meta de ' + pct(piso) + '.'
        : 'Raí Dália vetou o gasto de ' + reais(p.custo) + ' para manter a reserva.');
      continue;
    }
    if (sim * 2 <= total) {
      recusada ||= p.proposta + '. Só ' + sim + ' de ' + total + ' aprovaram. Votaram contra ' + contra.join(', ') + '.';
      continue;
    }
    // No mandato parcial, o conselho só gasta sozinho dentro da alçada, e no negócio que já existe.
    if (parcial && ((p.tipo !== 'lancar' && p.tipo !== 'expandir') || p.custo > livre(e, p.x) * ALCADA)) {
      if (!espera) {
        espera = 'Espera por você: ' + p.proposta + ', por ' + reais(p.custo) + '. Deve render ' + pct(p.retorno) + ' ao ano.';
        falas.push(espera);
      }
      continue;
    }
    const lucroAntes = Math.round(p.x.n.lucro ?? 0);
    const feito = p.executar();
    if (feito) {
      executados.add(p.x.id);
      if (p.tipo === 'comprar') compradas++;
      if (ehNova(p)) novas++;
      gastos.push(p.custo);
      if ((p.tipo === 'lancar' || p.tipo === 'expandir') && !e.entidades.eu!.t.promessa_v)
        definirTexto(e, reg, 'eu', 'promessa_v', [e.ano, p.x.registro, p.tipo, Math.round(p.custo), Math.round(p.custo * p.retorno), lucroAntes].join('|'));
      // A linha do ano conta a decisão que mais custou, e não a primeira da pauta.
      if (p.custo >= Math.max(...gastos)) feita = { texto: p.proposta + ', e o conselho topou. Custou ' + reais(p.custo) + ' e deve render ' + pct(p.retorno) + ' ao ano.', resumo: 'viu o conselho decidir: ' + feito };
      const parecer = contra.length ? ' Votaram contra ' + contra.join(', ') + '.' : '';
      falas.push(p.proposta + '. Com ' + sim + ' de ' + total + ' votos, a direção ' + feito + ' (orçamento de ' + reais(p.custo) + ', retorno estimado de ' + pct(p.retorno) + ' ao ano).' + parecer);
    }
  }
  if (recusada) falas.push(recusada);
  // Com verba de pesquisa sobrando e gente faltando, o conselho abre laboratório: até três por ano, com 5% do caixa livre em cada.
  const quemPesquisa = operadora(e);
  if (!parcial && !crise && !prioridade && quemPesquisa && verbaDaCiencia(e) > 0) {
    const antes = laboratoriosNovos(e);
    let pago = 0;
    while (laboratoriosNovos(e) < antes + 3 && previsaoDaCiencia(e, c).faltaGente && !motivoDoLaboratorio(e, c)) {
      const custo = custoDoLaboratorio(e, c);
      if (custo > livreDe(e, quemPesquisa) * 0.05) break;
      construirLaboratorio(e, c, reg);
      pago += custo;
    }
    const abriu = laboratoriosNovos(e) - antes;
    if (abriu > 0) falas.push('Denis Assis abriu ' + (abriu === 1 ? 'um laboratório' : abriu === 2 ? 'dois laboratórios' : 'três laboratórios') + ' por ' + reais(pago) + '. A pesquisa agora dá até ' + ritmoDosLaboratorios(e) + ' passos por ano.');
  }
  const trabalho = parcial || prioridade ? null : porCapitalParaTrabalhar(e, c, grupo, executados, reg, ata.id);
  if (trabalho) falas.push(...trabalho.frases);
  if (!executados.size && !lotes && !prioridade) falas.push('A direção manteve o caixa livre para o próximo ano. Nenhum projeto de expansão passou pelos critérios de custo e retorno.');
  const lider = grupo.filter(x => !x.q['holding']).sort((a, b) => (b.n['receita'] ?? 0) - (a.n['receita'] ?? 0))[0];
  if (lider) falas.push('Bernardo Arnô avaliou a marca de ' + lider.nome + ' (' + Math.round(lider.n['marca'] ?? 50) + '/100). A diretoria escolheu preço ' +
    (lider.t['preco'] === 'medio' || !lider.t['preco'] ? 'de mercado' : lider.t['preco']) + ', ' + pct(lider.n['marketing'] ?? 0) + ' para divulgação e ' + pct(lider.n['pd'] ?? 0) + ' para pesquisa.');
  falas.push('Raí Dália pediu para guardar ' + reais(reservaTotal) + ' para operação e imprevistos.');
  const anterior = e.entidades.eu!.t.balanco_v;
  const patrimonio = parteNasEmpresas(e);
  const ultimo = Number(anterior?.split('|')[1]);
  const variacao = Number.isFinite(ultimo) ? patrimonio-ultimo : 0;
  definirTexto(e,reg,'eu','balanco_v',[e.ano,patrimonio,variacao,lotes].join('|'));
  if (!parcial && prioridade) {
    const presa = grupo.find(x => (x.n.participacao ?? 1) <= .5 && x.q.holding);
    if (presa) alertas.push({peso: 3, texto: 'Você tem '+percentual(presa.n.participacao ?? 1)+' de '+presa.nome+' e não manda nela. '+(cotar(e,presa,51).motivo || 'O conselho segue comprando de volta.')});
  }
  if (compras.length === 1) {
    const { x: dela, preco } = compras[0]!;
    feita = {
      texto: 'O conselho comprou mais um pedaço de ' + dela.nome + ' por ' + reais(preco) + ' do caixa do grupo. A fatia foi a ' + percentual(dela.n.participacao ?? 1) + '.',
      resumo: 'viu o conselho recomprar uma parte de ' + dela.nome,
    };
  } else if (compras.length > 1) {
    const [a, b, ...resto] = [...compras].sort((p, q) => q.preco - p.preco);
    const total = compras.reduce((t, q) => t + q.preco, 0);
    feita = {
      texto: 'O conselho recomprou partes de ' + compras.length + ' empresas com o caixa do grupo: ' + reais(a!.preco) + ' de ' + a!.x.nome + (resto.length ? ', ' : ' e ') + reais(b!.preco) + ' de ' + b!.x.nome +
        (resto.length ? ' e o resto em ' + (resto.length === 1 ? 'mais uma' : 'mais ' + resto.length) + '. Ao todo, ' + reais(total) : '') + '.',
      resumo: 'viu o conselho recomprar partes de ' + compras.length + ' empresas',
    };
  }
  const alerta = espera || alertas.sort((a, b) => b.peso - a.peso)[0]?.texto || contas?.texto || '';
  if (contas && alerta === contas.texto && contas.causa !== undefined) ata.causas = [...(ata.causas ?? []), contas.causa];
  const outras = gastos.length + lotes - 1;
  const decisao = feita ? feita.texto + (outras > 0 ? ' Fez mais ' + outras + (outras === 1 ? ' investimento.' : ' investimentos.') : '')
    : alerta ? '' : 'O conselho não investiu neste ano: ' + (creditoCaro ? 'o crédito está caro, e a ordem foi pagar dívida.' : 'nada prometia render os ' + pct(piso) + ' que ele exige.');
  // O caixa livre do ano, em uma frase: o que a operação deixou e para onde foi.
  const fluxo = caixaDoAno(e, new Set(empresasDe(e).map((x) => x.id)), reg);
  const contasDoAno = fluxo.operacao >= 1
    ? 'As empresas geraram ' + reais(fluxo.operacao) + ' de caixa' + (fluxo.crescer >= 1 ? ', e ' + reais(fluxo.crescer) + ' foram para crescer' : ', e nada foi para crescer') + (trabalho && trabalho.vendeu >= 1 ? '. A estrutura parada que o conselho vendeu rendeu mais ' + reais(trabalho.vendeu) : '') + '. '
    : fluxo.operacao <= -1 ? 'As empresas gastaram ' + reais(-fluxo.operacao) + ' a mais do que receberam. ' : '';
  ata.texto = [decisao, alerta, contasDoAno + 'A sua parte nas empresas vale ' + reais(patrimonio) + (Math.abs(variacao) >= 1 ? ', ' + reais(Math.abs(variacao)) + (variacao > 0 ? ' a mais' : ' a menos') + ' que no ano passado.' : '.')].filter(Boolean).join('\n');
  ata.resumo = feita?.resumo ?? (espera ? 'recebeu uma proposta do conselho' : 'viu o conselho segurar o caixa');
  if (!feita && !alerta) ata.calada = true;
  // Investir é a rotina do conselho: a linha sai no primeiro ano e, depois, de quatro em quatro. A ata inteira fica na folha.
  const falou = e.historico.findLast((h) => h.ref === ata.ref && !h.calada);
  if (feita && (!alerta || alerta === contas?.texto) && falou && e.ano - falou.ano < 4) ata.calada = true;
  // Só a reunião mais recente guarda os pareceres: décadas deles pesavam no save e ninguém os relia.
  const passada = e.historico.findLast(h => h.detalhe !== undefined);
  if (passada) delete passada.detalhe;
  ata.detalhe = falas.join('\n');
  lancar(e, ata, reg);
}

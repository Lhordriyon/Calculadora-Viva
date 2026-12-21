/** Conselho do grupo. Só executa operações que a empresa poderia fazer na folha.
 * A diretoria resolve preço, equipe e produto. A tesouraria arbitra entre projetos
 * concorrentes usando o caixa livre de cada pessoa jurídica, sem usar a conta pessoal.
 */

import { PASTAS, CADEIRAS } from './fronteiras.ts';
import { cadeira, descobriu } from './laboratorio.ts';
import type { Conteudo } from './conteudo.ts';
import { analiseDoCade } from './demonstracoes.ts';
import { alvoDaAquisicao, custoDaAquisicao, lugarLivre, motivoParaNaoOperarEmpresa, operarEmpresa, precoDaAquisicao, setoresDeEmpresa } from './empresa.ts';
import { ceoDe } from './governanca.ts';
import { controladoraEmpresa, motivoParaNaoOperarGrupo, operarGrupo, type OperacaoGrupo } from './grupo.ts';
import { lerHistorico, preverReceita } from './previsao.ts';
import { definirTexto, definirNumero, lancar, novaEntrada, somar } from './livro.ts';
import { reserva } from './mandato-sisic.ts';
import { alcanceDaCampanha, atratividade, fatorDoInsumo, forcaDaConcorrente, precoDoSetor, temMidia, custoDaObra, custoDeExportar, custoDoLancamento, economiaDo, jurosDaEmpresa, motivoParaNaoOperarNegocio, ocupacaoDe, ofertaDe, operarNegocio, PRECOS, procura, velhiceDoProduto, type OperacaoNegocio, type Preco } from './negocio.ts';
import { estruturaDe } from './unidades.ts';
import { ATRATIVIDADE_NO_CRESCIMENTO, CONCORRENCIA, CAPITAL_MINIMO_EMPRESA } from './regras.ts';
import { formatarDinheiro as reais } from './texto.ts';
import type { Entidade, EstadoVida, Mudanca } from './tipos.ts';

export const perspectivas = [
  ['Musk', 'Pesquisa e renovação do produto'],
  ['Rockefeller', 'Custos e produção de insumos'],
  ['Arnault', 'Marca, qualidade e preço'],
  ['Buffett', 'Lucro sobre o preço de compra'],
  ['Munger', 'Risco de repetir perdas e de pagar caro'],
  ['Dalio', 'Ciclo econômico, dívida e reserva'],
  ['Bezos', 'Capacidade, clientes e novos países'],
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
  const ganho = (nivel: Preco) => {
    const p = PRECOS[nivel];
    const sim = { ...x, t: { ...x.t, preco: nivel } };
    const volume = Math.min(x.n['capacidade'] ?? 0, procura(e, c, sim));
    return volume * (margem * p.preco * (1 - (x.n['marketing'] ?? 0) - (x.n['pd'] ?? 0)) - insumo * p.custo);
  };
  const niveis: Preco[] = ['medio', 'popular', 'premium'];
  if ((x.n['qualidade'] ?? 50) < 55 || (x.n['marca'] ?? 50) < 45) niveis.pop();
  return niveis.sort((a, b) => ganho(b) - ganho(a))[0]!;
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
  const motivo = cade.decisao === 'barrada' ? 'Concentração acima do limite.' : !parte ? 'Faltaria caixa para integrar o negócio.' :
    precoDaAquisicao(e,x.id) > 1 || custo <= 0 ? 'Preço fora do intervalo de compra.' : lucro <= 0 || retorno <= 0 ? 'Resultado insuficiente após a dívida.' : '';
  return { custo, fracao, retorno, integracao, motivo };
}

export function anoDoSisic(e: EstadoVida, c: Conteudo, grupo: readonly Entidade[]): void {
  const reg: Mudanca[] = [];
  const ata = novaEntrada(e, { tipo: 'dinheiro', causa: 'regra', ref: 'sisic:ano', texto: '' });
  const falas: string[] = [];
  const projetos: Projeto[] = [];
  const paises = destinos(e, c);
  const crise = Boolean(e.entidades['pais']?.q['crise']);
  const creditoCaro = jurosDaEmpresa(e) >= .25;
  if (creditoCaro) falas.push('Crédito caro. Finanças priorizou quitar dívidas e manter a operação. Projetos devem se pagar com caixa próprio e superar os juros.');
  const perfil = e.entidades.eu!.t.prioridade_v;
  const premio = perfil === 'caixa' ? 0.065 : perfil === 'crescer' && !crise ? -0.02 : 0;
  const piso = Math.max(0.075, jurosDaEmpresa(e) + (crise ? 0.06 : 0.02) + premio);
  if (perfil) falas.push('Patrimônio · retorno mínimo de ' + pct(piso) + ' ao ano. ' + (crise ? 'A crise reforçou a reserva.' : 'Inclui o custo do crédito e a prioridade do dono.'));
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
      falas.push('Revisão de ' + x.nome + ' · a participação trouxe ' + reais(realizado) + ' de lucro ante ' + reais(n.esperado_v ?? 0) + ' previstos. ' +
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

    const bloqueada = Boolean(x.t['pais'] && e.entidades[x.t['pais']]?.q['sancao']);
    const ceo = ceoDe(e, c, x)?.nome ?? x.nome;
    const mae = controladoraEmpresa(e, x);
    const falta = reserva(e, x) - caixa(x);
    if (mae && !bloqueada && falta >= 1 && perdas < 2 && (n['participacao'] ?? 1) === 1) {
      const valor = Math.floor(Math.min(falta, livre(e, mae) * 0.25));
      const ok = valor >= 1 && investir({ tipo: 'transferirCaixa', de: mae.id, para: id, valor });
      falas.push(ceo + ' pediu ' + reais(falta) + ' para o giro. Finanças ' + (ok ? 'liberou ' + reais(valor) : 'preservou a reserva da controladora') + '.');
    }
    const fila = ocupacaoDe(e, c, x);
    const margem = lucro / Math.max(1, vendas);
    const aperto = lucro < 0 || caixa(x) < reserva(e, x);
    const qualidade = n['qualidade'] ?? 50;
    const marca = n['marca'] ?? 50;
    // Sem escala para bancar o lançamento mínimo, desenvolver em etapas.
    // Não deixar uma margem ainda pequena impedir que a qualidade suba.
    const semEscala = custoDoLancamento(x) > caixa(x);
    const podeTestar = !aperto && !crise && livre(e, x) > vendas * (semEscala ? 0.04 : 0.06);
    const plano = podeTestar && margem > .08 && marca >= 50 && qualidade >= 60 && !piorou ? planejarVerbas(e,c,x) : null;
    const marketing = plano?.marketing ?? (aperto ? 0 : podeTestar && (marca < 50 || (piorou && fila < 1) || (semEscala && fila < 1.1 && marca < 72)) ? 0.08 : 0.03);
    const pd = plano?.pd ?? (aperto ? (perdas < 2 ? 0.03 : 0) : (podeTestar || margem > 0.11) && (qualidade < 70 || piorou) ? 0.08 : 0.03);
    operacao(x, { tipo: 'verbas', empresa: id, marketing, pd });
    operacao(x, { tipo: 'salario', empresa: id, nivel: perdas >= 2 ? 'piso' : margem > 0.16 && qualidade < 70 ? 'acima' : 'mercado' });
    const preco = melhorPreco(e, c, x);
    operacao(x, { tipo: 'preco', empresa: id, nivel: preco });
    const ocupacao = ocupacaoDe(e, c, x);
    const divida = n['divida'] ?? 0;
    if (divida >= 1 && divida <= livre(e, x)) operacao(x, { tipo: 'pagar', empresa: id });
    if (perdas >= 2 && ocupacao < 0.7 && !n['obra']) {
      operacao(x, { tipo: 'cortar', empresa: id, fracao: 0.15 });
      falas.push('Munger apontou ' + perdas + ' anos de prejuízo em ' + x.nome + '. Operações vendeu 15% da capacidade ociosa.');
    }
    if (!x.t['pais'] && ocupacao < 0.92 && custoDeExportar(c, x) <= livre(e, x) * 0.6 && !x.t['exporta']) {
      const destino = paises.find(p => !motivoParaNaoOperarNegocio(e, c, { tipo: 'exportar', empresa: id, para: p.id }));
      if (destino) {
        operacao(x, { tipo: 'exportar', empresa: id, para: destino.id });
        falas.push('Comercial encontrou clientes para ' + x.nome + ' em ' + destino.nome + ' para ocupar a estrutura parada.');
      }
    }
    // Uma aquisição abaixo da meta ainda precisa de gestão de preço,
    // pessoal e caixa. Só os investimentos aguardam a revisão.
    if (aperto || bloqueada || integrando || (creditoCaro && (n.divida ?? 0) > 0)) continue;
    const propor = (op: Extract<OperacaoNegocio, { tipo: 'expandir' | 'lancar' }>, custo: number, retorno: number, proposta: string) => {
      if (motivoParaNaoOperarNegocio(e, c, op) === null) projetos.push({ tipo: op.tipo, x, custo, retorno, proposta, executar: () => operacao(x, op) });
    };
    if (velhiceDoProduto(e, x) > 0 || qualidade < 55 || piorou) {
      const custo = custoDoLancamento(x);
      propor({ tipo: 'lancar', empresa: id }, custo, vendas * (piorou ? 0.035 : 0.02) / Math.max(1, custo),
        'Musk propôs renovar o produto de ' + x.nome + (piorou ? ' após queda nas vendas' : ' para recuperar qualidade'));
    }
    if (quedaPrevista && ocupacao > 1.05) falas.push('Íris projetou ' + reais(previsao!.valor) + ' em vendas para ' + x.nome +
      ' pelo método de ' + previsao!.metodo + '. A diretoria adiou a obra e vai reavaliar a fila no próximo ano.');
    if (ocupacao > 1.05 && !quedaPrevista) {
      const fracao = [0.5, 0.25, 0.1].find(f => f <= (ocupacao - 1) * 1.4 && custoDaObra(c, x, f, e) <= livre(e, x));
      if (fracao) {
        const custo = custoDaObra(c, x, fracao, e);
        propor({ tipo: 'expandir', empresa: id, fracao }, custo, lucro * Math.min(fracao, ocupacao - 1) / Math.max(1, custo),
          ceo + ' informou pedidos de ' + pct(ocupacao) + ' da capacidade. Bezos propôs crescer ' + pct(fracao));
      }
    }
    const alvo = alvoDaAquisicao(e, id);
    if (!alvo || x.t['pais'] || !lugarLivre(e) || alvo.n['participacao_socia'] || (alvo.n['lucro'] ?? 0) <= 0) continue;
    const parecer = avaliarCompra(e, c, x, alvo);
    if (parecer.motivo) {
      if (!falas.length) falas.push('Aquisições · ' + alvo.nome + ' ficou em espera. ' + parecer.motivo);
      continue;
    }
    const { custo, fracao, retorno } = parecer;
    const op = { tipo: 'adquirir' as const, empresa: id, fracao };
    projetos.push({ tipo: 'comprar', x, custo, retorno,
      proposta: 'Buffett propôs comprar ' + pct(fracao) + ' de ' + alvo.nome + ' a ' + pct(precoDaAquisicao(e, id)) +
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
  if (lugarLivre(e)) {
    const ramos = new Set(grupo.filter(x => !x.q['holding']).map(x => x.t['setor']));
    const fornecedores = new Set([...ramos].map(s => c.setores.get(s ?? '')?.insumo));
    const destino = paises.find(p => !grupo.some(x => x.t['pais'] === p.id));
    const sedes = grupo.filter(x => !x.t['pais'] && (!creditoCaro || !(x.n.divida ?? 0)) && (x.q['holding'] || (x.n['lucro'] ?? 0) > 0) && livre(e, x) >= CAPITAL_MINIMO_EMPRESA * 3);
    const sede = sedes.sort((a, b) => Number(!!b.q['holding']) - Number(!!a.q['holding']) || livre(e, b) - livre(e, a))[0];
    if (sede) {
      const valor = Math.floor(livre(e, sede) * (creditoCaro ? .18 : .34));
      const fora = destino && ramos.size >= 2 && !crise ? destino : undefined;
      for (const s of setoresDeEmpresa(c)) {
        if (ramos.has(s.id) && (!fora || ramos.size < setoresDeEmpresa(c).length)) continue;
        const eco = economiaDo(s);
        const integrar = fornecedores.has(s.id) && !fora;
        const excesso = Math.max(0, ofertaDe(e, s.id) / 100 - 1);
        const retorno = ((eco.margem - eco.fixo - 0.06) * (1 - (fora?.imposto ?? 0.25)) / eco.giro + (integrar ? 0.08 : 0) - excesso * 0.3) * (fora ? 0.85 : 1);
        const op: OperacaoGrupo = { tipo: 'fundarSubsidiaria', controladora: sede.id, setor: s.id, valor, ...(fora ? { pais: fora.id } : {}) };
        projetos.push({ tipo: integrar ? 'fornecedor' : fora ? 'filial' : 'ramo', x: sede, custo: valor, retorno, proposta: (integrar ? 'Rockefeller propôs produzir insumos em ' : 'Bezos propôs entrar em ') + s.nome + (fora ? ' no mercado de ' + fora.nome : ''), executar: () => investir(op) });
      }
    }
  }

  const executados = new Set<string>();
  let recusada = '';
  let comprou = false;
  const pauta = projetos.map(p => ({ p, ...deliberar(e, p, piso) })).sort((a, b) => b.nota - a.nota);
  for (const { p, sim, total, contra } of pauta) {
    if (executados.has(p.x.id) || (comprou && p.tipo === 'comprar')) continue;
    if (p.retorno < piso || p.custo > livre(e, p.x) * (creditoCaro ? .5 : 1)) {
      recusada ||= p.proposta + '. ' + (p.retorno < piso
        ? 'Munger recomendou esperar. Retorno estimado de ' + pct(p.retorno) + ', abaixo da meta de ' + pct(piso) + '.'
        : 'Dalio vetou o gasto de ' + reais(p.custo) + ' para manter a reserva.');
      continue;
    }
    if (sim * 2 <= total) {
      recusada ||= p.proposta + '. Só ' + sim + ' de ' + total + ' aprovaram. Votaram contra ' + contra.join(', ') + '.';
      continue;
    }
    const feito = p.executar();
    if (feito) {
      executados.add(p.x.id);
      if (p.tipo === 'comprar') comprou = true;
      const parecer = contra.length ? ' Votaram contra ' + contra.join(', ') + '.' : '';
      falas.push(p.proposta + '. Com ' + sim + ' de ' + total + ' votos, a direção ' + feito + ' (orçamento de ' + reais(p.custo) + ', retorno estimado de ' + pct(p.retorno) + ' ao ano).' + parecer);
    }
  }
  if (recusada) falas.push(recusada);
  if (!executados.size) falas.unshift('A direção manteve o caixa livre para o próximo ano. Nenhum projeto de expansão passou pelos critérios de custo e retorno.');
  const lider = grupo.filter(x => !x.q['holding']).sort((a, b) => (b.n['receita'] ?? 0) - (a.n['receita'] ?? 0))[0];
  if (lider) falas.push('Arnault avaliou a marca de ' + lider.nome + ' (' + Math.round(lider.n['marca'] ?? 50) + '/100). A diretoria escolheu preço ' +
    (lider.t['preco'] === 'medio' || !lider.t['preco'] ? 'de mercado' : lider.t['preco']) + ', ' + pct(lider.n['marketing'] ?? 0) + ' para divulgação e ' + pct(lider.n['pd'] ?? 0) + ' para pesquisa.');
  falas.push('Dalio recomendou reservar ' + reais(reservaTotal) + ' para operação e imprevistos.');
  ata.texto = falas.join('\n');
  ata.resumo = 'SISIC · ' + executados.size + (executados.size === 1 ? ' decisão de investimento' : ' decisões de investimento');
  lancar(e, ata, reg);
}

/** Ponte entre as escolhas pessoais, a rua, os projetos, o mercado e a órbita.
 * Todas as autorizações são pessoais. Patentes e infraestrutura ficam no país.
 * A empresa que executa guarda contratos, custos e valores a receber. */
import { TURNOS, estimarLinha, memoriaDaLinha, parecerDaLinha } from './linha-noturna.ts';
import { projeto, codigo, LINHAS, PRESSOES, type Projeto } from './atlas.ts';
import { empresasDe } from './campos.ts';
import { ensaio, RAMOS, RAMO_IDS } from './fronteiras.ts';
import { cadeira, descobriu, dinheiroLivre, eu, financiadora, noticia, pais, sorte, unidade } from './laboratorio.ts';
import { definirNumero, definirTexto, somar } from './livro.ts';
import { sisicAtivo } from './mandato-sisic.ts';
import { empregosNaCidade, impostoDaEmpresa } from './negocio.ts';
import { adesao, bloqueada, convenios, participacao, plano, rosto } from './rede.ts';
import { formatarDinheiro as reais } from './texto.ts';
import type { Entidade, EstadoVida, Mudanca } from './tipos.ts';

export const MERCADOS = [
  ['Brasil', 'pais', 1, 0, 'mercado interno'],
  ['Aurélia', 'federacao', 1.4, 15, 'polos industriais'],
  ['Vale Norte', 'liga', 1.25, 12, 'redes de cuidado'],
  ['Arcos', 'pacto', .95, 17, 'ilhas agrícolas'],
  ['Merídia', 'celeste', 1.6, 24, 'portos automatizados'],
  ['Costa Serena', 'liga', 1.1, 10, 'centros turísticos'],
  ['Nascente', 'pacto', .85, 7, 'cooperativas rurais'],
  ['Península de Jade', 'celeste', 1.3, 16, 'materiais avançados'],
  ['Estrela do Sul', 'federacao', 1.5, 22, 'pesquisa espacial'],
] as const;

export const validar = (e: EstadoVida) => new Set((pais(e).t['patentes_v'] || '').split(',').filter(Boolean).map(Number));
const local = (e: EstadoVida) => pais(e).n;
const numero = (e: EstadoVida, k: string) => local(e)[k] ?? 0;
const maximo = (v: number, max = 100) => Math.max(0, Math.min(max, v));
export const mandato = (e: EstadoVida) => sisicAtivo(e) && eu(e).t['auto_v'] === 'sim';
export const destino = (e: EstadoVida) => MERCADOS[eu(e).n['porto_v'] ?? 0] ?? MERCADOS[0];
export function barreira(e: EstadoVida, indice: number) {
  const m = MERCADOS[indice];
  if (!m || !Number.isInteger(indice)) return 'mercado desconhecido';
  const bloco = m[1];
  if (bloco === 'pais') return null;
  return bloqueada(e, bloco) ? 'rota bloqueada por conflito ou sanção' :
    !adesao(e, bloco) ? 'firme um convênio com ' + e.entidades[bloco]?.nome :
    !unidade(e, 'rede') ? 'reative Serviços globais' : null;
}

export function necessidade(e: EstadoVida, p: Projeto) {
  const n = local(e);
  const valores = [numero(e, 'rua_v') === 1 ? 94 : 36, 100 - (n.saude ?? 50), 34 + (n.inflacao ?? 0) * 3,
    100 - (n.educacao ?? 50), pais(e).q['crise'] ? 80 : 39, 100 - adesao(e, 'pais') / 2,
    25 + (n.juros ?? 0) * 2, 32 + (n.desemprego ?? 0) * 3, 90 - convenios(e).length * 12, n.tecnologia ?? 40];
  return { rotulo: PRESSOES[p.nicho]![0], valor: Math.round(maximo(valores[p.nicho]!)) };
}

export function propostaV(e: EstadoVida, p: Projeto) {
  const x = unidade(e, p.ramo) ?? financiadora(e);
  const falta = p.precisa.filter(k => !descobriu(e, k));
  const ciencia = numero(e, 'tecnologia') >= 65 || !!pais(e).q['patente'];
  const custo = Math.round(p.custo * (ciencia ? .85 : 1) * (x?.t.nucleo === p.ramo ? .9 : 1));
  const risco = Math.max(2, 21 + Math.floor(p.linha / 5) + (pais(e).q['crise'] ? 12 : 0)
    - Number(cadeira(e, 'pesquisa')) * 7 - Number(descobriu(e, 'iris')) * 4
    - Math.min(numero(e, 'falhas_h'), 6) - Math.min(4,numero(e,'dados_v')) - Number(p.tecnica === 'revisao') * 7);
  const motivo = falta.length ? 'conclua ' + falta.map(k => ensaio(k)?.nome).join(' e ') :
    !x ? 'abra uma empresa operacional' : dinheiroLivre(e, x) < custo ? 'preserve a reserva de caixa' : '';
  return { x, risco, custo, motivo, ciencia };
}

export function mercado(e: EstadoVida, p: Projeto, x: Entidade, idade = x.n.produto_v === p.id ? x.n.idade_v ?? 0 : 0) {
  const [nome, bloco, poder, frete] = destino(e);
  const marca = x.n.marca ?? 50;
  const qualidade = x.n.qualidade ?? 50;
  const preco = Math.ceil(p.preco * poder * (p.tecnica === 'aberto' ? .55 : 1) *
    (x.t.preco === 'popular' ? .8 : x.t.preco === 'premium' ? 1.25 : 1));
  const acesso = adesao(e, bloco);
  const valor = necessidade(e, p).valor;
  const cooperacao = p.tecnica === 'rede' ? convenios(e).length * 12 : 0;
  const custo = maximo(62 + frete - (unidade(e, 'fabrica') ? 8 : 0) - (p.tecnica === 'reuso' ? 13 : 0)
    - (p.tecnica === 'automacao' ? 10 : 0) + (p.tecnica === 'seguro' ? 9 : 0) + (pais(e).q.crise ? 12 : 0), 125);
  const tecnologia = numero(e,'cap_' + p.efeito) ? .06 : 0;
  const especialidade = eu(e).n.porto_v ?? 0;
  const vocacao = [0,3,2,1,3,2,1,0,5][especialidade] === Math.floor(p.linha / 5) && especialidade ? .21 : 0;
  const taxa = .5 + tecnologia + vocacao + (marca + qualidade) / 200 + (x.n.marketing ?? 0) * 2 + (rosto(e) ? ((eu(e).n.popularidade ?? 50) - 50) / 200 : 0);
  const procura = Math.floor((8 + valor * .46 + acesso / 3 + cooperacao) * taxa * (p.preco * poder / preco) ** 1.3 *
    (pais(e).q.recessao ? .7 : 1) * Math.max(.35, 1 - idade / 18));
  const falta = barreira(e, eu(e).n.porto_v ?? 0);
  const limite = Math.floor((x.n.capacidade ?? 0) * (p.tecnica === 'automacao' ? .16 : .11) / p.preco);
  const clientes = falta ? 0 : Math.min(procura, limite);
  const receita = clientes * preco;
  const despesa = Math.ceil(receita * custo / 100) + (clientes ? 120 + p.metodo * 20 : 0);
  return { nome, bloco, preco, procura, limite, clientes, receita, despesa, falta, saldo: receita - despesa };
}

export type OrdemV =
  | { acao: 'linha'; via: number }
  | { acao: 'assembleia'; via: number }
  | { acao: 'oficina'; id: number }
  | { acao: 'produzir'; id: number; retirar?: boolean }
  | { acao: 'porto'; indice: number }
  | { acao: 'automatico'; sim: boolean }
  | { acao: 'bairro'; via: 'ouvir' | 'contratar' | 'integrar' | 'recusar' | 'publico' }
  | { acao: 'missao'; via: 'reserva' | 'dados' | 'dupla' | 'pausa' }
  | { acao: 'prioridade'; via: 'caixa' | 'equilibrio' | 'crescer' };

// Datas e desfecho pertencem ao lugar. A cronologia sobrevive à troca
// de protagonista mesmo quando a geração anterior já foi arquivada.
export function memoriaDoBairro(e: EstadoVida) {
  const n = local(e);
  if (!n.ano_rua_v) return [];
  const fatos = [n.ano_rua_v + ' · Uma queda de energia custou à padaria de Helena a produção do dia.'];
  if (n.ano_oficina_v) {
    const caminho = ['A cooperativa assumiu a negociação.', 'A empresa contratou um fornecedor.',
      'O grupo fabricou as baterias.', 'A prefeitura contratou a instalação.'][n.origem_rua_v ?? 0];
    const futuro = n.caio_v === 3 ? 'O crédito falhou e Caio deixou a cidade.' : n.caio_v === 2 ?
      'Caio estudou e abriu uma oficina. O bairro aprendeu a manter baterias.' : 'Caio manteve o emprego, mas adiou o curso.';
    fatos.push(n.ano_oficina_v + ' · ' + caminho + ' ' + futuro);
  }
  if (n.ano_missao_v) fatos.push(n.ano_missao_v + ' · A oficina de Caio manteve as baterias enquanto os instrumentos continuavam a colher dados.');
  return fatos;
}
export function noBairro(e: EstadoVida) {
  const x = unidade(e, 'fabrica') ?? financiadora(e);
  const fase = numero(e, 'rua_v');
  const formou = numero(e, 'caio_v') === 2;
  const proprio = !!unidade(e, 'fabrica') || !!numero(e, 'pecas_v') || !!numero(e,'cap_energia');
  const integrado = proprio && descobriu(e, 'energia');
  const custo = (integrado ? 7100 : 10000) - (formou ? 450 : 0);
  const risco = Math.max(2, 18 + Number(!!pais(e).q.crise) * 12 - (formou ? 6 : 0) - (integrado ? 8 : 0) - (cadeira(e, 'auditoria') ? 3 : 0));
  const oferta = 12000;
  const passa = adesao(e, 'pais') >= 15 && !!unidade(e, 'cidade') && !pais(e).q.regime;
  return { x, fase, formou, custo, risco, integrado, oferta, passa };
}

// A diretoria recebe só os dados disponíveis antes da concorrência.
// Um voto dissidente pode reduzir o orçamento ou derrubar a proposta.
export function conselhoDaRua(e: EstadoVida) {
  const { x, risco, oferta, custo, integrado } = noBairro(e);
  const livre = x ? dinheiroLivre(e,x) : 0;
  const juro = Math.max(0, numero(e,'juros') - numero(e,'inflacao')) / 100;
  const economia = integrado ? 10000 - custo : 0;
  const retorno = Math.round(oferta / (1 + juro) - custo);
  const suficiente = livre >= custo * (eu(e).t.prioridade_v === 'caixa' ? 2 : 1.25);
  const votos: Array<[string, boolean, string]> = [
    ['Engenharia', integrado || !numero(e,'cap_energia'), integrado ? 'O projeto local já está validado.' : 'Comprar agora permite testar a demanda.'],
    ['Operações', integrado || !pais(e).q.crise, economia ? 'A oficina economiza ' + reais(economia) + '.' : 'A entrega depende do fornecedor externo.'],
    ['Marca', (x?.n.qualidade ?? 50) > 42, 'A qualidade da equipe está em ' + Math.round(x?.n.qualidade ?? 50) + ' de 100.'],
    ['Valor', retorno > custo * .08, 'Depois do custo do dinheiro, restam ' + reais(retorno) + '.'],
    ['Risco', risco <= 22 && retorno > 0, 'A seleção pode recusar a proposta. Risco estimado de ' + risco + '%.'],
    ['Tesouraria', suficiente, 'Caixa acima da reserva de ' + reais(livre) + '.'],
    ['Clientes', !x || (x.n.demanda ?? 0) < (x.n.capacidade ?? 0) * 1.3, 'A fila da empresa também precisa ser atendida.'],
  ];
  if (cadeira(e,'pesquisa')) votos.push(['Ciência', integrado || descobriu(e,'iris'), 'Exigir revisão com a equipe de pesquisa.']);
  if (cadeira(e,'auditoria')) votos.push(['Auditoria', risco < 20, 'Revisar a exposição contratual.']);
  if (cadeira(e,'cuidado')) votos.push(['Acesso', numero(e,'caio_v') !== 2, 'A contratação pode devolver o curso a Caio.']);
  const sim = votos.filter(v => v[1]).length;
  const aprova = sim * 2 > votos.length && suficiente && retorno > 0;
  return { votos, sim, aprova, retorno, via: integrado ? 'integrar' : 'contratar' };
}

export const MARCOS = [
  ['O último cabo', 'Baterias para a clínica', 'Observação de tempestades', 'energia', 'A estufa perde contato. A clínica e os instrumentos disputam a janela de lançamento.'],
  ['Um arquipélago de luz', 'Oficina de coletores', 'Escola de materiais', 'pecas', 'Coletores degradados concorrem com a formação de técnicos pela mesma oficina.'],
  ['A segunda infância', 'Projetos de fabricação local', 'Relógios autônomos', 'orbital', 'O atraso nas mensagens torna perigoso depender da Terra para cada reparo.'],
  ['A biblioteca em órbita', 'Abrigo dos instrumentos', 'Observação gravitacional', 'escudo', 'Um observatório remoto pede proteção para os instrumentos e mais tempo de medição.'],
  ['A medida impossível', 'Detector independente', 'Abrir as medições', 'evidencia', 'Dois relógios discordam. É preciso testar se o desvio vem do aparelho ou do modelo.'],
  ['O inverno das estrelas', 'Reserva para os habitats', 'Pesquisa de energia residual', 'oxigenio', 'Uma equipe estuda como conservar a memória em intervalos de energia escassa.'],
  ['Depois do último céu', 'Preservar uma memória', 'Enviar a biblioteca', 'ensino', 'Ficção especulativa. A rede testa o que poderia atravessar para outro universo.'],
] as const;
export function missao(e: EstadoVida) {
  const etapa = numero(e, 'marco_v');
  const indice = etapa % MARCOS.length;
  const [nome, a, b, efeito, historia] = MARCOS[indice]!;
  const geracao = Math.floor(etapa / MARCOS.length);
  const titulo = !geracao ? nome : ['Arquivo do rio', 'Jardim de luas', 'Ponte de memória', 'Orquestra de relógios'][(geracao + indice + numero(e,'dados_v')) % 4]!;
  const cena = !geracao ? historia : 'Ficção · geração ' + geracao + '. A rede herdou ' + numero(e,'dados_v') +
    ' conjuntos de dados. ' + (numero(e,'potencia_v') > numero(e,'dados_v') * 300000 ?
      'Há energia, mas faltam medições para decidir o que preservar.' : 'Os dados se acumulam mais depressa que a capacidade de sustentá-los.');
  const x = unidade(e, 'rede') ?? financiadora(e);
  const anual = 4000 + indice * 1500 + Math.min(20000,geracao * 400);
  const redundancia = numero(e, 'bateria_v') > 0 && (numero(e,'formados_v') >= 8 || numero(e, 'pecas_v') > 0 || numero(e, 'caio_v') === 2);
  const meta = 2 + indice + (indice > 2 ? 2 : 0) + (geracao && numero(e,'potencia_v') < numero(e,'dados_v') * 300000 ? 1 : 0);
  const via = eu(e).t.missao_v;
  const falta = !descobriu(e, 'orbita') ? 'conclua Vista do lado de fora' :
    !adesao(e, 'pais') || convenios(e).length < 2 ? 'reúna o Brasil e mais um território' :
    !x ? 'abra uma operação' : indice > 0 && numero(e, 'cap_' + efeito) < 1 ? 'aplique uma tecnologia de ' + (LINHAS.find(l => l[4] === efeito)?.[0] ?? efeito) :
    indice >= 4 && numero(e, 'dados_v') < 3 ? 'obtenha evidências com Farol atrasado ou Janela escura' :
    dinheiroLivre(e, x) < anual ? 'recomponha o caixa livre' : '';
  return { etapa, indice, titulo, a, b, cena, x, anual, redundancia, meta, via, falta, feitas: numero(e, 'obra_v') };
}
export function motivoV(e: EstadoVida, op: OrdemV): string | null {
  switch (op.acao) {
    case 'linha': {
      if (!Number.isInteger(op.via) || op.via < 0 || op.via >= TURNOS.length) return 'trajeto desconhecido';
      if (op.via === (eu(e).n.linha_v ?? 0)) return 'esse horário já está selecionado';
      if (!op.via) return null;
      if (op.via === 4 && !sisicAtivo(e)) return 'ative a delegação no SISIC';
      const {x,livre} = parecerDaLinha(e);
      if (!x) return 'abra uma operação no Brasil';
      if (op.via === 4) return null;
      return estimarLinha(e,op.via,true).custo > livre ? 'falta caixa para operar e cobrir uma pane' : null;
    }
    case 'assembleia': {
      if (!Number.isInteger(op.via) || op.via < 0 || op.via >= PROGRAMAS.length) return 'proposta desconhecida';
      if (op.via === 0) return eu(e).t.pauta_v ? null : 'sem proposta';
      if (eu(e).t.pauta_v || eu(e).t.consulta_h) return 'já há uma votação pendente';
      if (pais(e).q.regime || participacao(e) < 1 || adesao(e,'pais') < 25) return 'requer assembleia, eleições e 25% de adesão';
      if (op.via === 2 && participacao(e) < 2) return 'aprove a segunda etapa de gestão participativa';
      if (op.via === numero(e,'programa_v')) return 'programa em execução';
      return null;
    }
    case 'oficina': {
      if (op.id === 0) return eu(e).n.oficina_v ? null : 'nenhuma hipótese em curso';
      const p = projeto(op.id);
      if (!p) return 'hipótese desconhecida';
      if (eu(e).n.oficina_v) return 'pause a pesquisa em curso antes de trocar';
      if (validar(e).has(op.id)) return 'já validada';
      return propostaV(e, p).motivo || null;
    }
    case 'produzir': {
      const p = projeto(op.id);
      if (!p || !validar(e).has(op.id)) return 'valide o protótipo primeiro';
      const x = unidade(e, p.ramo);
      if (!x) return 'abra ' + RAMOS[p.ramo].nome;
      if (op.retirar) return x.n.produto_v === p.id ? null : 'essa linha não está ativa';
      return x.n.produto_v === p.id ? 'já em produção' : dinheiroLivre(e, x) < p.custo ? 'falta capital para implantação' : null;
    }
    case 'porto': return barreira(e, op.indice);
    case 'automatico': return op.sim && !sisicAtivo(e) ? 'delegue ao SISIC' : typeof op.sim === 'boolean' ? null : 'escolha inválida';
    case 'prioridade': return ['caixa', 'equilibrio', 'crescer'].includes(op.via) ? null : 'prioridade desconhecida';
    case 'bairro': {
      const { x, fase, custo, integrado, passa } = noBairro(e);
      if (op.via === 'ouvir') return fase ? 'o bairro já foi ouvido' : null;
      if (fase !== 1) return 'a seleção está encerrada';
      if (op.via === 'recusar') return null;
      if (!['integrar', 'contratar', 'publico'].includes(op.via)) return 'proposta desconhecida';
      if (!x) return 'abra uma empresa operacional';
      if (op.via === 'integrar' && !integrado) return 'conclua A noite acesa e obtenha produção própria';
      if (op.via === 'publico' && !passa) return 'precisa de Serviços públicos e 15% de adesão no Brasil';
      return dinheiroLivre(e, x) < (op.via === 'integrar' ? custo : 10000) ? 'o contrato consumiria a reserva' : null;
    }
    case 'missao': {
      if (op.via === 'pausa') return null;
      const m = missao(e);
      if (!['reserva', 'dados', 'dupla'].includes(op.via)) return 'rota desconhecida';
      if (m.via) return 'pause a missão para redirecionar a verba';
      return m.falta || (op.via === 'dupla' && !m.redundancia ? 'prepare armazenamento e manutenção local' : null);
    }
    default: return 'ordem desconhecida';
  }
}

function gasto(e: EstadoVida, r: Mudanca[], x: Entidade, valor: number, rubrica: string) {
  somar(e, r, x.id, 'caixa', -valor, rubrica, 'mercado');
  somar(e, r, x.id, 'valor', -Math.min(valor, Math.max(0,x.n.valor ?? 0)), rubrica);
  somar(e, r, x.id, 'lucro', -valor, rubrica);
}
function tributar(e: EstadoVida, r: Mudanca[], x: Entidade, lucro: number) {
  const imposto = Math.max(0, Math.round(lucro * impostoDaEmpresa(e)));
  somar(e, r, x.id, 'caixa', -imposto, 'imposto', 'tesouro');
  somar(e, r, x.id, 'impostos', imposto);
  somar(e, r, x.id, 'valor', -imposto, 'imposto');
  somar(e, r, x.id, 'lucro', -imposto, 'imposto');
  if (numero(e, 'pib') > 0) somar(e, r, 'pais', 'divida', -100 * imposto / numero(e, 'pib'), 'impostos_das_empresas');
}
export function aplicarV(e: EstadoVida, op: OrdemV, r: Mudanca[]): string {
  const texto = (k: string, v: string) => definirTexto(e, r, 'eu', k, v);
  const num = (k: string, v: number) => definirNumero(e, r, 'eu', k, v);
  switch (op.acao) {
    case 'linha':
      num('linha_v',op.via);
      return op.via ? 'Linha das Dez · ' + TURNOS[op.via] + ' no próximo ano' : 'Você suspendeu a linha. Os alunos já formados mantêm o diploma';
    case 'assembleia':
      texto('pauta_v', op.via ? String(op.via) : '');
      return op.via ? 'A assembleia vai votar · ' + PROGRAMAS[op.via]![0] : 'Proposta retirada';
    case 'prioridade':
      texto('prioridade_v', op.via);
      return 'Nova prioridade do patrimônio · ' + ({caixa:'liquidez',equilibrio:'equilíbrio',crescer:'expansão'})[op.via];
    case 'automatico':
      texto('auto_v', op.sim ? 'sim' : '');
      return op.sim ? 'O conselho pode propor ensaios e implantar soluções no orçamento autorizado' : 'A seleção de novos protótipos voltou para você';
    case 'porto':
      num('porto_v', op.indice);
      return 'Produtos direcionados a ' + destino(e)[0];
    case 'oficina':
      if (!op.id && mandato(e)) texto('auto_v','');
      num('oficina_v', op.id);
      num('escolha_v', 0);
      return op.id ? 'Hipótese escolhida · ' + projeto(op.id)!.nome : 'Pesquisa suspensa. As medições ficam no laboratório';
    case 'produzir': {
      const p = projeto(op.id)!;
      const x = unidade(e, p.ramo)!;
      definirNumero(e, r, x.id, 'produto_v', op.retirar ? 0 : op.id);
      definirNumero(e, r, x.id, 'idade_v', 0);
      definirNumero(e, r, x.id, 'atendidos_v', 0);
      if (op.retirar && mandato(e)) texto('auto_v','');
      if (op.retirar) return 'Linha retirada · ' + p.nome;
      gasto(e, r, x, p.custo, 'implantacao');
      return x.nome + ' investiu ' + reais(p.custo) + ' para lançar ' + p.nome;
    }
    case 'bairro': {
      const iniciou = op.via === 'ouvir';
      if (iniciou) {
        definirNumero(e, r, 'pais', 'rua_v', 1);
        definirNumero(e, r, 'pais', 'ano_rua_v', e.ano);
        definirNumero(e, r, 'pais', 'prazo_v', e.ano + 2);
        return 'A padaria de Helena perdeu o estoque. Sem a vaga prometida, Caio adiou o curso de eletrotécnica';
      }
      if (op.via === 'recusar') {
        texto('contrato_v', '');
        definirNumero(e, r, 'pais', 'rua_v', 4);
        return 'A cooperativa do bairro vai procurar outro fornecedor';
      }
      texto('contrato_v', op.via);
      return 'Proposta em análise. Helena compara preço, risco e prazo no próximo ano';
    }
    case 'missao':
      texto('missao_v', op.via === 'pausa' ? '' : op.via);
      return op.via === 'pausa' ? 'Missão em pausa. O trabalho realizado foi preservado' : 'Aporte anual autorizado · ' + missao(e).titulo;
  }
}

function rua(e: EstadoVida) {
  const { x, fase, risco, oferta, integrado, passa } = noBairro(e);
  const n = local(e);
  const r: Mudanca[] = [];
  const auto = mandato(e);
  if (!fase && auto && x) {
    const s = aplicarV(e, { acao:'bairro', via:'ouvir' }, r);
    noticia(e, 'rua:inicio', s + '.', ['sisic:ano'], r);
    return;
  }
  if (!fase || fase >= 5) return;
  const registro = (texto: string) => noticia(e, 'rua:bairro', texto, ['rua:inicio','rua:votos','horizonte:bairro','rua:bairro','descoberta:energia','rede:decisao','sisic:ano'], r);
  const campo = (k: string, v: number) => definirNumero(e, r, 'pais', k, v);
  if (fase === 1) {
    const conselho = conselhoDaRua(e);
    const via = eu(e).t.contrato_v || (auto && x && conselho.aprova ? conselho.via : '');
    if (!via && e.ano < (n.prazo_v ?? 0)) return;
    const publica = via === 'publico';
    const custo = via === 'integrar' ? noBairro(e).custo : 10000;
    const recusa = sorte(e, 7501) < risco || (publica && !passa);
    if (auto && !eu(e).t.contrato_v) {
      noticia(e,'rua:votos','Luz de Reserva · ' + conselho.sim + ' de ' + conselho.votos.length +
        ' votos a favor. ' + (conselho.aprova ? 'Proposta enviada.' : 'A direção preservou o caixa.') +
        ' ' + conselho.votos.filter(v=>!v[1]).map(v=>v[0] + ' · ' + v[2]).join(' '), ['sisic:ano','rua:inicio']);
    }
    definirTexto(e, r, 'eu', 'contrato_v', '');
    if (!x || !via || recusa || dinheiroLivre(e, x) < custo || (via === 'integrar' && !integrado)) {
      campo('rua_v', 4);
      registro(!via ? 'O prazo passou. Helena chamou uma cooperativa.' : recusa ? 'A proposta perdeu na avaliação de risco. A cooperativa assumiu a negociação.' : 'Faltou capacidade para honrar a proposta. Helena procurou outra empresa.');
      return;
    }
    gasto(e, r, x, custo, 'luz');
    somar(e, r, x.id, 'receita', oferta);
    somar(e, r, x.id, 'lucro', oferta);
    somar(e, r, x.id, 'valor', oferta);
    definirNumero(e, r, x.id, 'receber_v', oferta);
    definirNumero(e, r, x.id, 'base_v', oferta - custo);
    campo('rua_v', 2);
    campo('edital_v', Number(publica));
    campo('origem_rua_v', publica ? 3 : via === 'integrar' ? 2 : 1);
    campo('bateria_v', 1);
    campo('caio_v', 1);
    empregosNaCidade(e,r,0,1);
    registro('Luz de Reserva · ' + x.nome + ' entregou a instalação. Saíram ' + reais(custo) + '. Lucro antes de impostos de ' + reais(oferta - custo) + '. Faltam receber ' + reais(oferta) + ' em 60 dias. A cobrança entra no próximo fechamento anual. Helena contratou Caio.');
    return;
  }
  if (fase === 2) {
    const credor = empresasDe(e).find(y => y.n.receber_v);
    if (credor && !n.atraso_v && (pais(e).q.crise || sorte(e, 7502) < risco)) {
      campo('atraso_v', 1);
      registro('O cliente atrasou. A fatura permanece em aberto e o conselho preservou capital de giro.');
      return;
    }
    if (credor) {
      const valor = credor.n.receber_v!;
      somar(e, r, credor.id, 'caixa', valor, 'fatura', n.edital_v ? 'tesouro' : 'mercado');
      if (n.edital_v && n.pib) somar(e, r, 'pais', 'divida', 100 * valor / n.pib, 'convenio');
      tributar(e, r, credor, credor.n.base_v ?? 0);
      definirNumero(e, r, credor.id, 'receber_v', 0);
      definirNumero(e, r, credor.id, 'base_v', 0);
      somar(e, r, credor.id, 'marca', n.atraso_v ? 1 : 3);
    }
    campo('rua_v', 3);
    registro(credor ? 'A fatura de Luz de Reserva foi paga. O caixa recebeu a venda anterior e recolheu o imposto, sem repetir a receita.' : 'A empresa saiu do grupo. O direito de cobrança acompanha a empresa.');
    return;
  }
  const sucesso = fase === 3 || sorte(e, 7520) < (pais(e).q.crise ? 30 : 68);
  if (sucesso && fase === 4) empregosNaCidade(e,r,0,1);
  const curso = sucesso && sorte(e, 7521) < Math.min(97, 45 + (n.educacao ?? 50) / 2 + Number(!!n.cap_ensino) * 10 + (n.programa_v === 2 ? 12 : 0));
  campo('ano_oficina_v', e.ano);
  campo('caio_v', curso ? 2 : sucesso ? 1 : 3);
  campo('rua_v', sucesso ? 5 : 6);
  if (sucesso) campo('bateria_v', 1);
  if (curso) {
    somar(e, r, 'pais', 'educacao', .005);
    empregosNaCidade(e,r,0,1);
  }
  registro((fase === 4 ? 'A cooperativa ' + (sucesso ? 'instalou a reserva.' : 'não obteve crédito.') : 'Helena passou o verão sem perder o estoque.') +
    (curso ? ' Caio se formou e abriu uma oficina. Agora há manutenção local para as baterias.' : sucesso ? ' Caio continuou na padaria e adiou o curso.' : ' Caio mudou de cidade à procura de uma vaga.'));
}

// A disputa de orçamento é anual. A oficina automática só usa o teto que
// sobrou após os ensaios de base. Projetos manuais têm autorização própria.
function pesquisar(e: EstadoVida, teto: number) {
  const vistos = validar(e);
  const r: Mudanca[] = [];
  let p = projeto(eu(e).n.oficina_v ?? 0);
  const auto = mandato(e);
  if (!p && auto && teto > 0 && !pais(e).q.crise && (local(e).juros ?? 0) - (local(e).inflacao ?? 0) < 20) {
    const candidatos: Projeto[] = [];
    for (let i = 0; i < LINHAS.length; i++) {
      const eixo = LINHAS[i]!;
      if (!descobriu(e, eixo[2]) || !unidade(e, eixo[3])) continue;
      for (let j = 0; j < 100; j++) {
        const busca = (j + sorte(e, 8210 + i)) % 100;
        const id = codigo(i, Math.floor(busca / 10), busca % 10);
        if (vistos.has(id)) continue;
        const candidato = projeto(id)!;
        const a = propostaV(e, candidato);
        if (a.motivo || a.custo > teto) continue;
        candidatos.push(candidato);
        break;
      }
    }
    const gargalo = MARCOS[numero(e, 'marco_v') % MARCOS.length]![3];
    const nota = (v: Projeto) => necessidade(e, v).valor + (numero(e,'cap_' + v.efeito) ? 0 : 30) +
      (v.efeito === gargalo ? 65 : 0) - v.custo / 120;
    p = candidatos.sort((a,b) => nota(b) - nota(a))[0];
    if (p) {
      definirNumero(e, r, 'eu', 'oficina_v', p.id);
      definirNumero(e, r, 'eu', 'escolha_v', 1);
    }
  }
  if (!p) return;
  const { x, custo, motivo, risco } = propostaV(e, p);
  if (!x || motivo || (eu(e).n.escolha_v && (!auto || custo > teto))) return;
  gasto(e, r, x, custo, 'laboratorio');
  somar(e, r, 'pais', 'investido_h', custo);
  const ok = sorte(e, 10000 + p.id) >= risco;
  const pendentes = new Set((pais(e).t.medidas_v ?? '').split(',').filter(Boolean).map(Number));
  const pronta = ok && pendentes.has(p.id);
  if (!ok) somar(e, r, 'pais', 'falhas_h', 1);
  if (ok && !pronta) pendentes.add(p.id);
  if (pronta) {
    pendentes.delete(p.id);
    vistos.add(p.id);
    definirTexto(e, r, 'pais', 'patentes_v', [...vistos].join(','));
    definirNumero(e, r, 'eu', 'oficina_v', 0);
    definirNumero(e, r, 'eu', 'escolha_v', 0);
    somar(e, r, 'pais', 'tecnologia', .025);
  }
  definirTexto(e, r, 'pais', 'medidas_v', [...pendentes].join(','));
  const mensagem = !ok ? 'O ensaio falhou. O laboratório registrou o erro.' : pronta ?
    'O ensaio foi reproduzido. A linha pode ser lançada.' : 'Primeira medição aceita. Falta reproduzir o resultado.';
  noticia(e, 'oficina:' + p.id, p.nome + '. ' + mensagem + ' Investimento de ' + reais(custo) + '.',
    ['horizonte:oficina', 'horizonte:automatico', 'oficina:' + p.id, ...p.precisa.map(x => 'descoberta:' + x)], r);
}


function retorno(e: EstadoVida, r: Mudanca[], p: Projeto, x: Entidade, clientes: number) {
  const efeito = p.efeito;
  const ganho = Math.min(1, clientes / 80);
  const pessoal = plano(e, p.ramo) > 0;
  // Uma entrega estabelece a capacidade. Continuar atendendo é necessário
  // para receber novos efeitos. Um protótipo na prateleira não produz nada.
  definirNumero(e, r, 'pais', 'cap_' + efeito, 1);
  const paisMais = (k: string, d: number) => somar(e, r, 'pais', k, d * ganho, 'aplicacao');
  if (efeito === 'energia' || efeito === 'frio' || p.tecnica === 'reserva') definirNumero(e, r, 'pais', 'bateria_v', 1);
  if (efeito === 'pecas' || efeito === 'orbital' || p.tecnica === 'modulo') definirNumero(e, r, 'pais', 'pecas_v', 1);
  if (efeito === 'evidencia' || p.tecnica === 'revisao') somar(e, r, 'pais', 'dados_v', 1);
  if (efeito === 'habitat' || efeito === 'agua' || p.tecnica === 'reuso') paisMais('habitat_h', 2);
  if (efeito === 'saude' || efeito === 'alimento' || efeito === 'agua' || efeito === 'oxigenio') paisMais('saude', .08);
  if (efeito === 'ensino' || p.tecnica === 'formacao') paisMais('educacao', .1);
  if (efeito === 'acesso' || efeito === 'auditoria' || p.tecnica === 'aberto') {
    const bloco = destino(e)[1];
    if (adesao(e, bloco)) definirNumero(e, r, 'pais', 'rede_' + bloco, Math.min(95, adesao(e, bloco) + 1));
  }
  if (efeito === 'robo' || p.tecnica === 'ia') somar(e, r, x.id, 'qualidade', ganho);
  if (efeito === 'tempo' || efeito === 'lazer' || efeito === 'conforto' || efeito === 'escudo') {
    somar(e, r, x.id, 'marca', ganho);
    if (pessoal) somar(e, r, 'eu', efeito === 'conforto' ? 'aparencia' : 'felicidade', 1, 'aplicacao');
  }
  if (pessoal && efeito === 'saude') somar(e, r, 'eu', 'saude', 1, 'aplicacao');
}

function operarLinhas(e: EstadoVida, reg: Mudanca[], teto: number) {
  const auto = mandato(e);
  const codigos = auto ? [...validar(e)].reverse() : [];
  for (const ramo of RAMO_IDS) {
    const x = unidade(e, ramo);
    if (!x) continue;
    let p = projeto(x.n.produto_v ?? 0);
    if (auto && codigos.length && (!p || (x.n.idade_v ?? 0) >= 4)) {
      // A nova linha disputa dinheiro e a mesma capacidade da atual.
      // Compare o ganho adicional em três anos, já descontado o lançamento.
      const atual = p ? mercado(e,p,x).saldo : 0;
      const disponivel = dinheiroLivre(e,x);
      let melhor: Projeto | undefined;
      let ganho = 0;
      let candidatas = 0;
      for (const k of codigos) {
        const q = projeto(k);
        if (!q || q.ramo !== ramo || q.id === p?.id || q.custo > teto || q.custo * 2 > disponivel) continue;
        const m = mercado(e,q,x);
        const adicional = 3 * (m.saldo - atual) - q.custo;
        if (adicional > ganho && m.saldo > 0 && m.despesa + q.custo <= disponivel) {
          melhor = q;
          ganho = adicional;
        }
        if (++candidatas === 12) break;
      }
      if (melhor) {
        const r: Mudanca[] = [];
        const resumo = aplicarV(e, { acao:'produzir', id:melhor.id }, r);
        noticia(e,'linha:' + melhor.id, resumo + '. O SISIC estima ' + reais(ganho) +
          ' a mais em três anos, antes de impostos.', ['oficina:' + melhor.id,'sisic:ano'],r);
        teto -= melhor.custo;
        p = melhor;
      }
    }
    if (!p || p.ramo !== ramo) continue;
    const m = mercado(e, p, x);
    const antes = x.n.atendidos_v ?? 0;
    const falha = sorte(e, 20000 + p.id) < (p.tecnica === 'seguro' ? 1 : p.tecnica === 'ia' ? 3 : 7);
    const clientes = falha || m.despesa > dinheiroLivre(e, x) ? 0 : m.clientes;
    const r: Mudanca[] = [];
    definirNumero(e,r,x.id,'atendidos_v',clientes);
    somar(e,r,x.id,'idade_v',1);
    if (clientes) {
      gasto(e,r,x,m.despesa,'oferta_v');
      somar(e,r,x.id,'caixa',m.receita,'produto_v',m.bloco === 'pais' ? 'mercado' : 'exterior');
      somar(e,r,x.id,'receita',m.receita);
      somar(e,r,x.id,'lucro',m.receita);
      somar(e,r,x.id,'valor',m.receita);
      tributar(e,r,x,m.saldo);
      retorno(e,r,p,x,clientes);
    }
    if (m.procura > m.limite || (antes && !clientes)) somar(e,r,x.id,'marca',-1,'fila');
    if (!!antes !== !!clientes || x.n.idade_v === 1) {
      const texto = clientes ? clientes + ' contratos em ' + m.nome + '. Vendas de ' + reais(m.receita) + ', custo de ' + reais(m.despesa) + '.' :
        'Entrega interrompida. ' + (m.falta || (falha ? 'Falha na operação' : !m.limite ? 'Capacidade insuficiente' : 'Capital de giro insuficiente')) + '.';
      noticia(e,'oferta:' + p.id,p.nome + '. ' + texto,['oficina:' + p.id,'linha:' + p.id,'horizonte:produzir','horizonte:porto','rede:decisao'],r);
    } else reg.push(...r);
  }
}

function orbita(e: EstadoVida) {
  const m = missao(e);
  const rota = m.via;
  if (!rota || !m.x || m.falta || (rota === 'dupla' && !m.redundancia)) return;
  const r: Mudanca[] = [];
  gasto(e,r,m.x,m.anual,'missao');
  const risco = Math.max(1,(numero(e,'pecas_v') ? 3 : 12) - Number(!!numero(e,'cap_escudo')) * 2 -
    Number(!!numero(e,'cap_oxigenio')) * 2 - Number(!!numero(e,'cap_orbital')) * 2);
  const avancou = sorte(e, 5020 + m.indice) >= risco;
  if (avancou) somar(e,r,'pais','obra_v',1);
  const entregue = numero(e,'obra_v') >= m.meta;
  const proxima = rota === 'dupla' ? (numero(e,'formados_v') >= 8 && !numero(e,'pecas_v') && numero(e,'caio_v') !== 2 ? 'Os técnicos da Linha das Dez mantiveram as duas frentes.' : 'A equipe de manutenção sustentou as duas frentes.') : (rota === 'dados' ? m.b : m.a) + '.';
  if (entregue) {
    definirNumero(e,r,'pais','obra_v',0);
    definirTexto(e,r,'eu','missao_v','');
    somar(e,r,'pais','marco_v',1);
    if (rota !== 'reserva') {
      somar(e,r,'pais','dados_v',2);
      somar(e,r,'pais','tecnologia',.25);
    }
    if (rota !== 'dados') {
      somar(e,r,'pais','saude',.05);
      somar(e,r,'pais','potencia_v',500000 * (m.indice + 1));
      somar(e,r,m.x.id,'qualidade',2);
    }
    if (m.indice === 1 && rota !== 'reserva') somar(e,r,'pais','educacao',.12);
    if (m.indice === 2 && rota !== 'dados') definirNumero(e,r,'pais','pecas_v',1);
    if (m.indice === 3 && rota !== 'dados') definirNumero(e,r,'pais','cap_escudo',1);
    if (m.indice === 4 && rota !== 'reserva') somar(e,r,'pais','tecnologia',.3);
    if (m.indice === 5 && rota !== 'dados') definirNumero(e,r,'pais','bateria_v',1);
    if (m.indice === 6) somar(e,r,'pais','educacao',.18);
    if (rota === 'dupla') {
      if (numero(e,'caio_v') === 2 && !numero(e,'pecas_v') && !numero(e,'ano_missao_v')) {
        definirNumero(e,r,'pais','ano_missao_v',e.ano);
      }
      definirNumero(e,r,'pais','bateria_v',0);
    }
    somar(e,r,m.x.id,'marca',2);
  }
  const relato = entregue ? 'Etapa concluída. ' + proxima : avancou ?
    (m.feitas + 1) + ' de ' + m.meta + ' etapas concluídas.' : 'Falha na verificação. Será preciso repetir o ensaio.';
  noticia(e,'missao:obra',m.titulo + ' · ' + reais(m.anual) + '. ' + relato,
    ['horizonte:missao','descoberta:orbita','linha:viagem','rede:decisao','rua:bairro','missao:obra',
      ...RAMO_IDS.map(k => 'oferta:' + unidade(e,k)?.n.produto_v)],r);
}

export const PROGRAMAS = [
  ['Nenhum programa',0,''],
  ['Rede de cuidados',160,'Atendimento e apoio a famílias cuidadoras'],
  ['Bolsa de ofício',210,'Formação profissional e acesso ao primeiro emprego'],
  ['Água segura',120,'Abastecimento e recuperação de nascentes'],
  ['Encerrar o programa',0,'Devolver o orçamento disponível à comunidade'],
] as const;
export function simularPrograma(e: EstadoVida, id: number) {
  const x = unidade(e,'cidade');
  const custo = PROGRAMAS[id]![1];
  const n = local(e);
  const acesso = adesao(e,'pais');
  const inscritos = Math.round(acesso * (1 + Math.max(0, n.pobreza ?? 0) / 100));
  const vagas = Math.floor((x?.n.capacidade ?? 0) * .12 / Math.max(1,custo));
  const atendidos = Math.min(inscritos,vagas);
  const demanda = id === 1 ? 100 - (n.saude ?? 50) : id === 2 ? 100 - (n.educacao ?? 50) : 55;
  const apoio = maximo(Math.round(25 + acesso * .35 + demanda * .32 + (n.cap_auditoria ? 6 : 0) -
    (n.divida && n.divida > 105 ? 10 : 0) - Number(!!pais(e).q.crise) * 5));
  const orcamento = atendidos * custo;
  return { x, apoio, atendidos, inscritos, orcamento, custo };
}

function assembleia(e: EstadoVida) {
  const proposta = Number(eu(e).t.pauta_v || 0);
  let vigente = numero(e,'programa_v');
  if (!proposta && !vigente) return;
  const r: Mudanca[] = [];
  const frases: string[] = [];
  const legal = participacao(e) && !pais(e).q.regime && adesao(e,'pais') >= 25;
  if (proposta) {
    const { apoio } = simularPrograma(e,proposta);
    const votos = maximo(apoio + sorte(e,8320 + proposta) % 31 - 15);
    const passou = legal && votos > 50 && (proposta !== 2 || participacao(e) === 2);
    if (passou) {
      vigente = proposta === 4 ? 0 : proposta;
      definirNumero(e,r,'pais','beneficio_v',0);
      definirNumero(e,r,'pais','exercicio_v',0);
    }
    frases.push(PROGRAMAS[proposta]![0] + ' · ' + (legal ? votos + '% a favor. ' + (passou ? 'Aprovado.' : 'Rejeitado.') : 'Votação suspensa por falta de quórum ou de eleições.'));
    definirTexto(e,r,'eu','pauta_v','');
  }
  if (vigente) {
    const { x, orcamento, inscritos, atendidos } = simularPrograma(e,vigente);
    const custos = Math.ceil(orcamento * (descobriu(e,'atlas') ? .68 : .8));
    const pib = numero(e,'pib');
    if (!legal || !x || !atendidos || !pib || dinheiroLivre(e,x) < custos || numero(e,'exercicio_v') >= 3) {
      vigente = 0;
      frases.push('O convênio terminou. Uma nova execução exige outra votação.');
    } else {
      gasto(e,r,x,custos,'oferta_v');
      somar(e,r,x.id,'caixa',orcamento,'servico_publico','tesouro');
      somar(e,r,x.id,'receita',orcamento);
      somar(e,r,x.id,'lucro',orcamento);
      somar(e,r,x.id,'valor',orcamento);
      somar(e,r,'pais','divida',100 * orcamento / pib,'convenio');
      tributar(e,r,x,orcamento - custos);
      const cobertura = atendidos / inscritos;
      const ganho = cobertura * (numero(e,'cap_acesso') ? 1.25 : 1);
      somar(e,r,'pais',vigente === 2 ? 'educacao' : 'saude', .08 * ganho,'convenio');
      if (vigente === 2) empregosNaCidade(e,r,0,Math.round(atendidos * .18));
      if (vigente === 3) somar(e,r,'pais','habitat_h', Math.ceil(atendidos/10),'convenio');
      if (vigente === 1 && plano(e,'cidade')) somar(e,r,'eu','saude',1,'convenio');
      definirNumero(e,r,'pais','rede_pais',maximo(adesao(e,'pais') + (cobertura >= .8 ? 2 : -5),95));
      somar(e,r,'pais','exercicio_v',1);
      somar(e,r,'pais','beneficio_v',atendidos);
      frases.push(PROGRAMAS[vigente]![0] + ' · ' + atendidos + ' de ' + inscritos + ' vagas atendidas. O Tesouro pagou ' + reais(orcamento) + ' a ' + x.nome + '.');
    }
  }
  definirNumero(e,r,'pais','programa_v',vigente);
  noticia(e,'assembleia:entrega',frases.join(' '),['horizonte:assembleia','rede:decisao','assembleia:entrega','descoberta:praca'],r);
}

function linhaNoturna(e: EstadoVida) {
  const n = eu(e).n;
  const modo = n.linha_v ?? 0;
  if (!modo && !n.passageiros_v) return;
  const reg: Mudanca[] = [];
  const {x,livre,melhor} = parecerDaLinha(e);
  const via = modo === 4 ? (sisicAtivo(e) ? melhor?.via : 0) : modo;
  const anterior = n.passageiros_v ?? 0;
  const causas = ['horizonte:linha','assembleia:entrega','rua:bairro','linha:viagem'];
  const memoria = memoriaDaLinha(e).flatMap(x=>x.causa == null ? [] : [x.causa]);
  const relatar = (texto:string) => noticia(e,'linha:viagem',texto,causas,reg,memoria);
  if (!via || !x || estimarLinha(e,via,true).custo > livre) {
    if (anterior) definirNumero(e,reg,'eu','passageiros_v',0);
    const anteriorAviso = e.historico.findLast(h=>h.ref==='linha:viagem' || h.ref==='horizonte:linha');
    if (anterior || (modo && anteriorAviso?.ref==='horizonte:linha')) relatar(!modo ?
      'A linha parou. A turma precisará de outro transporte.' : !x ? 'Linha suspensa. Falta uma empresa no Brasil.' :
      !via ? 'O SISIC preservou o caixa. A linha aguarda um trajeto viável.' : 'A linha aguarda caixa para cobrir uma pane.');
    return;
  }
  const pane = sorte(e,7577) < estimarLinha(e,via).risco;
  const a = estimarLinha(e,via,pane);
  const formados = numero(e,'formados_v');
  gasto(e,reg,x,a.custo,'fretamento');
  somar(e,reg,x.id,'caixa',a.receita,'passagens','mercado');
  somar(e,reg,x.id,'receita',a.receita);
  somar(e,reg,x.id,'lucro',a.receita);
  somar(e,reg,x.id,'valor',a.receita);
  tributar(e,reg,x,a.saldo);
  definirNumero(e,reg,'eu','passageiros_v',a.usuarios);
  if (a.formados) somar(e,reg,'pais','formados_v',a.formados);
  // Só novas vagas do turno reduzem o desemprego. Uma viagem repetida
  // não recontrata os mesmos passageiros a cada exercício.
  const novas = Math.max(0, a.usuarios-anterior);
  if (novas && a.vagasPreenchidas) empregosNaCidade(e,reg,0,Math.min(novas,a.vagasPreenchidas));
  const marco = formados < 8 && formados + a.formados >= 8;
  relatar('Linha das Dez · ' + TURNOS[via] + '. ' + x.nome + ' levou ' + a.usuarios +
    ' passageiros. ' + (pane ? 'Uma pane custou dois meses de viagens. ' : '') + 'Resultado antes de impostos de ' +
    reais(a.saldo) + '. ' + (a.formados ? a.formados + ' concluíram o curso. ' : '') +
    (marco ? 'Oito técnicos já conseguem manter as baterias do observatório.' : ''));
}

export function anoDasConexoes(e: EstadoVida, reg: Mudanca[], gastoBase: number) {
  assembleia(e);
  linhaNoturna(e);
  if (!numero(e,'rua_v') && !eu(e).n.oficina_v && !eu(e).t.missao_v && !mandato(e) && !pais(e).t.patentes_v) return;
  rua(e);
  const teto = Math.max(0,(eu(e).n.teto_h ?? 0) - gastoBase);
  const inicio = numero(e,'investido_h');
  if (e.idade >= 18) pesquisar(e,teto);
  operarLinhas(e,reg,Math.max(0,teto - (numero(e,'investido_h')-inicio)));
  orbita(e);
}


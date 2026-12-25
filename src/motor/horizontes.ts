/** As escolhas da pessoa e da empresa têm mandatos distintos. O legado
 * científico e os convênios vivem no país. As autorizações vivem em quem joga. */
import { anoDasConexoes, aplicarV, motivoV, type OrdemV } from './conexoes.ts';
import { ofertaNacional, fecharUniao, type Uniao } from './uniao.ts';
import { cotar, liquidar, METAS, disponivelParaCapital, caminhoDoDono, metaDoGrupo, type Meta } from './controle.ts';
import { empresasDe } from './campos.ts';
import type { Conteudo } from './conteudo.ts';
import { lugarLivre } from './empresa.ts';
import { simularEra, travaDaEra } from './eras.ts';
import { agendarFamilia, anoDaFamilia, motivoDaFamilia } from './escolhas-de-familia.ts';
import { DECISOES, type Dilema, CADEIRAS, PLANOS, RAMOS, RAMO_IDS, ROTINAS, ensaio, type Cadeira, type Familia, type Ramo, type Rotina } from './fronteiras.ts';
import { motivoParaNaoOperarGrupo, operarGrupo } from './grupo.ts';
import { anoDoLaboratorio, cadeira, causas, descobriu, dinheiroLivre, eu, pais, proposta, unidade } from './laboratorio.ts';
import { definirNumero, definirTexto, lancar, novaEntrada, somar } from './livro.ts';
import { sisicAtivo, mandatoDoConselho } from './mandato-sisic.ts';
import { adesao, anoDaRede, anoDosServicos, anuidade, convite, convenios, motivoDoPacto, participacao, passeio, plano, preco, rosto, type Regiao } from './rede.ts';
import { CAPITAL_MINIMO_EMPRESA } from './regras.ts';
import { apresentarStorylet, elegivel } from './storylets.ts';
import { formatarDinheiro as reais } from './texto.ts';
import type { EstadoVida, Mudanca } from './tipos.ts';

export const ENCONTROS = {
  o_onibus_das_dez: {nome:'Encontrar Joana na escola', visita:'Você foi até o ponto da escola', arte:'joana'},
  o_radio_da_cozinha: {nome:'Visitar a barraca de Bia', visita:'Você foi à feira do bairro', arte:'bia'},
} as const;
export type EscolhaH = OrdemV | Uniao
  | { acao: 'controle'; meta: Meta }
  | { acao: 'lote'; empresa: string; meta: Meta }
  | { acao: 'encontro'; id: keyof typeof ENCONTROS }
  | { acao: 'legado'; id: Dilema; via: 0 | 1 }
  | { acao: 'estudar'; id: string }
  | { acao: 'incubar'; permitir: boolean }
  | { acao: 'mandato'; teto: number }
  | { acao: 'cadeira'; pasta: Cadeira }
  | { acao: 'abrir'; ramo: Ramo; mae: string }
  | { acao: 'especializar'; ramo: Ramo; empresa: string }
  | { acao: 'plano'; ramo: Ramo; nivel: number }
  | { acao: 'passeio'; junto: boolean }
  | { acao: 'rotina'; estilo: Rotina }
  | { acao: 'familia'; via: Familia | ''; anos: number }
  | { acao: 'rosto' }
  | { acao: 'consulta'; local: Regiao | 'carta' | '' }
  | { acao: 'era'; opcao: 0 | 1 | 2 };

export type OperacaoH = { tipo: 'horizonte' } & EscolhaH;
export const capital = CAPITAL_MINIMO_EMPRESA;
export const baseRamo: Record<Ramo, string> = { vida: 'tempo', cidade: 'agua', rede: 'pontes', fabrica: 'iris' };
export function motivoDoRamo(e: EstadoVida, ramo: Ramo) {
  if (!RAMO_IDS.includes(ramo)) return 'escolha um serviço';
  if (unidade(e, ramo)) return 'o serviço já existe';
  const id = baseRamo[ramo];
  return descobriu(e, id) ? null : 'conclua ' + ensaio(id)!.nome;
}
export function podeProjetar(e: EstadoVida) {
  return !descobriu(e, 'orbita') ? 'conclua Vista do lado de fora' :
    !adesao(e, 'pais') || convenios(e).length < 2 ? 'reúna o Brasil e mais um território na rede' : null;
}

function fundacao(mae: string, ramo: Ramo) {
  return { tipo: 'fundarSubsidiaria' as const, controladora: mae, setor: RAMOS[ramo].setor, valor: capital };
}

export function motivoH(e: EstadoVida, c: Conteudo, op: EscolhaH): string | null {
  if (e.idade < 18) return 'disponível aos 18 anos';
  switch (op.acao) {
    case 'uniao': {
      const p=ofertaNacional(e,c,op);
      return !p ? 'a proposta mudou. Confira a nova cotação' : p.motivo || null;
    }
    case 'controle':
      return mandatoDoConselho(e) !== 'geral' ? 'entregue o grupo inteiro ao conselho' : METAS.includes(op.meta) ? null : 'meta inválida';
    case 'lote': {
      const x = empresasDe(e).find(a => a.id === op.empresa);
      if (!x || !METAS.includes(op.meta)) return 'oferta inválida';
      return cotar(e,x,op.meta).motivo || null;
    }
    case 'encontro': {
      const cena = c.porId.get(op.id);
      return Object.hasOwn(ENCONTROS,op.id) && cena?.escolhas && elegivel(cena,e,undefined)
        ? null : 'encontro indisponível nesta fase da vida';
    }
    case 'legado':
      if (!Object.hasOwn(DECISOES, op.id) || ![0, 1].includes(op.via) || !descobriu(e, op.id)) return 'falta a descoberta';
      if (pais(e).n['via_' + op.id]) return 'essa decisão já foi tomada';
      return op.id === 'ciclo' && pais(e).n['era'] ? 'a expedição já partiu' : null;
    case 'estudar': {
      if (!op.id) return eu(e).t['projeto_h'] ? null : 'nenhuma pesquisa selecionada';
      if (eu(e).t['projeto_h'] === op.id) return 'já em curso';
      const p = ensaio(op.id);
      return p ? proposta(e, p).motivo || null : 'projeto desconhecido';
    }
    case 'incubar': return op.permitir && mandatoDoConselho(e) !== 'geral' ? 'entregue o grupo inteiro ao conselho' : null;
    case 'mandato':
      if (![0, 2000, 6000, 12000].includes(op.teto)) return 'teto inválido';
      return op.teto && !sisicAtivo(e) ? 'delegue o grupo ao SISIC em Dinheiro' : null;
    case 'cadeira': return Object.hasOwn(CADEIRAS, op.pasta) && empresasDe(e).length ? null : 'abra uma empresa primeiro';
    case 'abrir': {
      const motivo = motivoDoRamo(e, op.ramo) ?? motivoParaNaoOperarGrupo(e, c, fundacao(op.mae, op.ramo));
      if (motivo) return motivo;
      return dinheiroLivre(e, e.entidades[op.mae]!) < capital ? 'a abertura consumiria a reserva operacional' : null;
    }
    case 'especializar': {
      const motivo = motivoDoRamo(e, op.ramo);
      if (motivo) return motivo;
      const x = empresasDe(e).find(x => x.id === op.empresa);
      if (!x || x.q['holding'] || x.t['nucleo']) return 'escolha uma empresa sem especialidade';
      if (x.t['setor'] === RAMOS[op.ramo].setor) return null;
      if (lugarLivre(e)) return 'escolha uma empresa do mesmo setor';
      return dinheiroLivre(e, x) < capital ? 'o departamento consumiria a reserva' : null;
    }
    case 'plano': {
      if (!RAMO_IDS.includes(op.ramo) || !Number.isInteger(op.nivel) || op.nivel < 0 || op.nivel > (op.ramo === 'vida' ? 3 : 1)) return 'plano inválido';
      if (!op.nivel) return null;
      if (!unidade(e, op.ramo)) return 'abra o serviço';
      const total = anuidade(e) - preco(op.ramo, plano(e, op.ramo)) + preco(op.ramo, op.nivel);
      return (eu(e).n['dinheiro'] ?? 0) < total ? 'saldo pessoal insuficiente para as anuidades' : null;
    }
    case 'passeio':
      if (!plano(e, 'vida') || eu(e).n['ano_guia'] !== e.ano) return 'aguarde o primeiro ano de serviço';
      if (eu(e).n['convite_h'] === e.ano) return 'o convite deste ano já foi usado';
      return op.junto && !convite(e).pessoa ? 'ninguém disponível' : null;
    case 'rotina':
      if (!plano(e, 'vida') || !Object.hasOwn(ROTINAS, op.estilo)) return 'assine o concierge';
      return op.estilo === 'estilo' && !descobriu(e, 'pele') ? 'conclua O espelho de Ana' : null;
    case 'familia': return !op.via ? null : op.anos < (op.via === 'adocao' ? 2 : 1) ? 'escolha um prazo maior' : motivoDaFamilia(e, op.via, op.anos);
    case 'rosto': return empresasDe(e).length || rosto(e) ? null : 'abra uma empresa';
    case 'consulta':
      if (!op.local) return null;
      if (eu(e).t.pauta_v) return 'já há uma votação no bairro';
      if (op.local !== 'carta') return motivoDoPacto(e, op.local);
      if (eu(e).t['consulta_h']) return 'há uma consulta em andamento';
      if (pais(e).q['regime']) return 'eleições suspensas';
      if (!descobriu(e, 'praca') || adesao(e, 'pais') < 25) return 'conclua A cadeira vazia e alcance 25% de adesão no piloto brasileiro';
      return participacao(e) >= 2 ? 'as duas etapas já foram aprovadas' : null;
    case 'era': return podeProjetar(e) ?? travaDaEra(e, op.opcao);
    default: return motivoV(e, op);
  }
}

export function operarH(e: EstadoVida, c: Conteudo, op: EscolhaH, reg: Mudanca[], origem: number, investimento: number = capital) {
  const gravar = (k: string, v: string) => definirTexto(e, reg, 'eu', k, v);
  const numero = (k: string, v: number) => definirNumero(e, reg, 'eu', k, v);
  const relato = (resumo: string, refs: string[] = []) => ({ texto: resumo + '.', resumo, causas: causas(e, refs) });
  switch (op.acao) {
    case 'uniao': return fecharUniao(e,c,op,reg,origem);
    case 'controle':
      gravar('controle_v',String(op.meta));
      return relato(op.meta ? 'O SISIC buscará '+op.meta+'% em cada elo do grupo' : 'Você suspendeu as recompras automáticas');
    case 'lote': {
      const feito = liquidar(e,reg,e.entidades[op.empresa]!,op.meta)!;
      return { texto:feito.texto, resumo:'Compra de participação', causas:causas(e,['sisic:ano','empresa:fundir','fusao_de_iguais']) };
    }
    case 'encontro':
      apresentarStorylet(e,c.porId.get(op.id)!,undefined,'diretor',[origem]);
      return relato(ENCONTROS[op.id].visita, ['linha:viagem','rua:bairro']);
    case 'legado': {
      definirNumero(e, reg, 'pais', 'via_' + op.id, op.via + 1);
      const d = DECISOES[op.id];
      return { texto: d.respostas[op.via], resumo: d.escolhas[op.via][0], causas: causas(e, ['descoberta:' + op.id]) };
    }
    case 'estudar': {
      gravar('projeto_h', op.id);
      numero('teto_h', 0);
      gravar('relatorio_h', '');
      const p = ensaio(op.id);
      return p ? relato('Você priorizou ' + p.nome, p.precisa.map(x => 'descoberta:' + x)) : relato('Pesquisa em pausa. As medições foram preservadas');
    }
    case 'incubar':
      gravar('incubar_h', op.permitir ? 'sim' : '');
      return relato(op.permitir ? 'O conselho pode abrir uma linha de serviço por ano' : 'Você retomou as decisões sobre novos serviços');
    case 'mandato':
      numero('teto_h', op.teto);
      gravar('projeto_h', '');
      gravar('relatorio_h', '');
      return relato(op.teto ? 'Você autorizou o SISIC a investir até ' + reais(op.teto) + ' por ano em protótipos' : 'A pesquisa automática foi suspensa');
    case 'cadeira': {
      const sai = cadeira(e, op.pasta);
      gravar('pasta_' + op.pasta, sai ? '' : 'sim');
      return relato(CADEIRAS[op.pasta].nome + (sai ? ' deixou o conselho' : ' assumiu a pasta de ' + CADEIRAS[op.pasta].pasta));
    }
    case 'abrir':
    case 'especializar': {
      const id = op.acao === 'abrir' ? lugarLivre(e)! : op.empresa;
      if (op.acao === 'abrir') operarGrupo(e, c, { ...fundacao(op.mae, op.ramo), valor: investimento }, reg, origem);
      const interno = op.acao === 'especializar' && e.entidades[id]!.t['setor'] !== RAMOS[op.ramo].setor;
      if (interno) {
        somar(e, reg, id, 'caixa', -capital, 'implantacao', 'mercado');
        somar(e, reg, id, 'valor', -capital, 'implantacao');
      }
      definirTexto(e, reg, id, 'nucleo', op.ramo);
      return relato(e.entidades[id]!.nome + ' assumiu ' + RAMOS[op.ramo].nome +
        (op.acao === 'abrir' ? ' com ' + reais(investimento) + ' de ' + e.entidades[op.mae]!.nome : interno ? ' com um departamento de ' + reais(capital) : ''), ['descoberta:' + baseRamo[op.ramo]]);
    }
    case 'plano':
      if (op.ramo === 'vida' && !plano(e, op.ramo) && op.nivel) numero('inicio_guia', e.ano);
      numero('plano_' + op.ramo, op.nivel);
      return relato(RAMOS[op.ramo].produto + (op.nivel ? ' · ' + PLANOS[op.nivel] + ' por ' + reais(preco(op.ramo, op.nivel)) + ' ao ano' : ' · assinatura cancelada'), ['horizonte:abrir', 'horizonte:especializar']);
    case 'passeio':
      return { ...passeio(e, c, reg, op.junto), causas: causas(e, ['horizonte:plano', 'ano']) };
    case 'rotina':
      gravar('rotina_h', op.estilo);
      return relato('Sua nova rotina · ' + ROTINAS[op.estilo]);
    case 'familia': return agendarFamilia(e, reg, op.via, op.anos);
    case 'rosto':
      gravar('rosto_h', rosto(e) ? '' : 'sim');
      return relato(rosto(e) ? 'Você passou a representar o SISIC em público' : 'Você voltou aos bastidores');
    case 'consulta':
      gravar('consulta_h', op.local);
      return relato(!op.local ? 'Você retirou a proposta' : op.local === 'carta' ? 'A comunidade vai votar a próxima etapa da gestão participativa' : 'Proposta aberta para ' + e.entidades[op.local]!.nome);
    case 'linha': case 'assembleia': case 'oficina': case 'produzir': case 'bairro': case 'missao': case 'automatico': case 'porto': case 'prioridade':
      return relato(aplicarV(e, op, reg), op.acao === 'linha' ? ['linha:viagem','rua:bairro','assembleia:entrega'] : op.acao === 'produzir' ? ['oficina:' + op.id] :
        op.acao === 'missao' ? ['descoberta:orbita','rua:bairro','rede:decisao'] :
        op.acao === 'bairro' ? ['rua:inicio','horizonte:bairro','descoberta:energia'] : ['sisic:ano']);
    case 'era': return { ...simularEra(e, reg, op.opcao), causas: causas(e, ['horizonte:era', 'descoberta:orbita']) };
  }
}

// A autorização cobre uma frente por ano e usa os mesmos limites da folha.
// Não abre planos pessoais nem vota em nome da comunidade.
function incubar(e: EstadoVida, c: Conteudo) {
  if (eu(e).t['incubar_h'] !== 'sim' || !sisicAtivo(e) || e.idade < 18) return;
  if (eu(e).t.auto_v && (pais(e).q.crise || pais(e).q.recessao || (pais(e).n.juros ?? 0) - (pais(e).n.inflacao ?? 0) >= 20)) return;
  // Uma abertura financiada no piso pode quebrar antes da segunda venda.
  const livres = empresasDe(e).filter(x => (!eu(e).t.auto_v || (x.n.lucro ?? 0) >= 0) && !x.t.pais &&
    (!metaDoGrupo(e) || !caminhoDoDono(e,x).fraca)).sort((a,b) => disponivelParaCapital(e,b) - disponivelParaCapital(e,a));
  for (const ramo of RAMO_IDS) {
    if (motivoDoRamo(e, ramo)) continue;
    const doRamo = livres.find(x => !x.t['nucleo'] && !x.q['holding'] && x.t['setor'] === RAMOS[ramo].setor);
    const sede = livres.find(x => !x.q['holding'] && !x.t['nucleo'] && dinheiroLivre(e, x) >= 2 * capital);
    const mae = livres.find(x => disponivelParaCapital(e,x) >= 12 * capital);
    const verba = mae ? Math.max(5 * capital, Math.min(100000,Math.floor(disponivelParaCapital(e,mae) * .06))) : capital;
    const existente = doRamo ?? (!lugarLivre(e) ? sede : undefined);
    const op: EscolhaH | undefined = existente ? { acao: 'especializar', ramo, empresa: existente.id }
      : mae ? { acao: 'abrir', ramo, mae: mae.id } : undefined;
    if (!op || motivoH(e, c, op)) continue;
    const reg: Mudanca[] = [];
    const h = novaEntrada(e, { tipo: 'regra', causa: 'regra', ref: 'rede:servico', texto: '' });
    const r = operarH(e, c, op, reg, h.id, verba);
    h.texto = 'SISIC · ' + r.texto;
    h.resumo = r.resumo;
    h.causas = causas(e, ['horizonte:incubar', 'descoberta:' + baseRamo[ramo]]);
    lancar(e, h, reg);
    break;
  }
}

export function anoDosHorizontes(e: EstadoVida, c: Conteudo, reg: Mudanca[]) {
  const t = eu(e).t;
  if (t['via_h']) anoDaFamilia(e, c);
  const antes = pais(e).n.investido_h ?? 0;
  if (t.projeto_h || eu(e).n.teto_h || antes || t.incubar_h) {
    anoDoLaboratorio(e, reg);
    incubar(e, c);
    anoDaRede(e, reg);
    anoDosServicos(e, reg);
  }
  anoDasConexoes(e, reg, (pais(e).n.investido_h ?? 0) - antes);
}

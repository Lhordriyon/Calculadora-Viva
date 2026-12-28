/**
 * Tudo o que dá para fazer nas folhas (I-267): para cada tipo de operação, um sorteio de argumentos que façam sentido no
 * estado de agora. Os robôs do túnel usam uma parte pequena disso; o explorador usa tudo, e quem diz se pode é o próprio
 * jogo (`motivoParaNaoOperar`).
 */
import { ACOES_DIPLOMATICAS } from '../../src/motor/diplomacia.ts';
import { FEITOS } from '../../src/motor/alem.ts';
import { empresasDe, todasAsEmpresas } from '../../src/motor/campos.ts';
import { motivoParaNaoOperar, type Operacao } from '../../src/motor/carteira.ts';
import { AREAS_DA_CIENCIA, AREAS_DA_OBRA, ATIVOS, FORMAS_DA_COROA, PADROES, PARCEIROS, PERFIS, POLITICAS, RETIRADAS } from '../../src/motor/constantes.ts';
import type { Conteudo } from '../../src/motor/conteudo.ts';
import { METAS } from '../../src/motor/controle.ts';
import { editaisDoAno, MINISTERIOS, PERFIS_DE_MINISTRO, PRECOS_DO_LANCE } from '../../src/motor/estado.ts';
import { CADEIRAS, FAMILIAS, RAMO_IDS, ROTINAS } from '../../src/motor/fronteiras.ts';
import { OBRAS_DE_GERACAO } from '../../src/motor/geracao.ts';
import { ORDENS_DA_GESTORA } from '../../src/motor/gestora.ts';
import { AUTONOMIAS, MANDATOS } from '../../src/motor/governanca.ts';
import { DESTINOS } from '../../src/motor/herdeiro.ts';
import { candidatas } from '../../src/motor/laboratorio.ts';
import { maioresEmpresasDoPais } from '../../src/motor/mundo-das-empresas.ts';
import { ALCADAS, passoEm, podemComandar, POSTURAS, TETOS } from '../../src/motor/nacoes.ts';
import { PRECOS, SALARIOS } from '../../src/motor/negocio.ts';
import { projetosPossiveis } from '../../src/motor/projetos.ts';
import { PRAZOS_DO_TITULO } from '../../src/motor/regras.ts';
import { aleatorio, sortear, type Rng } from '../../src/motor/rng.ts';
import { RESPOSTAS_AO_BONUS, SALARIOS_DO_DONO } from '../../src/motor/salario.ts';
import type { EstadoVida } from '../../src/motor/tipos.ts';

const chaves = <T extends object>(o: T): (keyof T)[] => Object.keys(o) as (keyof T)[];

/** O sorteio de cada tipo: devolve uma operação qualquer (que pode não valer agora) ou nada. */
type Sorteio = (e: EstadoVida, c: Conteudo, r: Rng) => unknown;

const conta = (e: EstadoVida): number => Math.max(0, e.entidades['eu']!.n['dinheiro'] ?? 0);
const parteDaConta = (e: EstadoVida, r: Rng): number => Math.round(conta(e) * sortear(r, [0.1, 0.25, 0.5, 1]));
const emp = (e: EstadoVida, r: Rng): string => sortear(r, empresasDe(e)).id;
const holding = (e: EstadoVida, r: Rng): string => {
  const h = empresasDe(e).filter((x) => x.q['holding']);
  return h.length > 0 ? sortear(r, h).id : emp(e, r);
};
const doTipo = (e: EstadoVida, tipo: string): string[] => Object.values(e.entidades).filter((x) => x.tipo === tipo && x.vivo !== false).map((x) => x.id);
const caixaDe = (e: EstadoVida, id: string): number => Math.max(0, e.entidades[id]?.n['caixa'] ?? 0);

const EMPRESAS: Record<string, Sorteio> = {
  aportar: (e, _c, r) => ({ valor: parteDaConta(e, r), empresa: emp(e, r) }),
  retirada: (e, _c, r) => ({ fracao: sortear(r, RETIRADAS), empresa: emp(e, r) }),
  vender: (e, _c, r) => ({ empresa: emp(e, r) }),
  adquirir: (e, _c, r) => ({ empresa: emp(e, r), fracao: sortear(r, [0.51, 0.8, 1]) }),
  venderSubsidiaria: (e, _c, r) => ({ empresa: emp(e, r) }),
  fundir: (e, _c, r) => ({ empresa: emp(e, r), com: emp(e, r) }),
  abrirCapital: (e, _c, r) => ({ empresa: emp(e, r) }),
  emitir: (e, _c, r) => ({ empresa: emp(e, r) }),
  recomprar: (e, _c, r) => ({ empresa: emp(e, r) }),
  opa: (e, _c, r) => ({ empresa: emp(e, r) }),
  cuidar: (e, _c, r) => ({ empresa: emp(e, r) }),
  preco: (e, _c, r) => ({ empresa: emp(e, r), nivel: sortear(r, chaves(PRECOS)) }),
  expandir: (e, _c, r) => ({ empresa: emp(e, r), fracao: sortear(r, [0.25, 0.5, 1]) }),
  cortar: (e, _c, r) => ({ empresa: emp(e, r), fracao: sortear(r, [0.25, 0.5]) }),
  verbas: (e, _c, r) => ({ empresa: emp(e, r), marketing: sortear(r, [0, 0.02, 0.05]), pd: sortear(r, [0, 0.02, 0.05]) }),
  salario: (e, _c, r) => ({ empresa: emp(e, r), nivel: sortear(r, chaves(SALARIOS)) }),
  exportar: (e, _c, r) => ({ empresa: emp(e, r), para: sortear(r, ['', ...PARCEIROS]) }),
  emprestimo: (e, _c, r) => {
    const id = emp(e, r);
    return { empresa: id, valor: Math.round((e.entidades[id]!.n['valor'] ?? 0) * sortear(r, [0.1, 0.25])) };
  },
  pagar: (e, _c, r) => ({ empresa: emp(e, r) }),
  lobby: (e, _c, r) => ({ empresa: emp(e, r) }),
  anunciar: (e, _c, r) => ({ empresa: emp(e, r), midia: sortear(r, todasAsEmpresas(e)).id }),
  lancar: (e, _c, r) => ({ empresa: emp(e, r) }),
  criarHolding: (e, _c, r) => ({ valor: parteDaConta(e, r) }),
  paraAHolding: (e, _c, r) => ({ empresa: emp(e, r), holding: holding(e, r) }),
  fundarSubsidiaria: (e, c, r) => {
    const mae = emp(e, r);
    return { controladora: mae, setor: sortear(r, c.mundo.setores).id, valor: Math.round(caixaDe(e, mae) * sortear(r, [0.1, 0.3])), ...(aleatorio(r) < 0.4 ? { pais: sortear(r, PARCEIROS) } : {}) };
  },
  aportarNaControlada: (e, _c, r) => {
    const de = emp(e, r);
    return { de, para: emp(e, r), valor: Math.round(caixaDe(e, de) * sortear(r, [0.1, 0.5])) };
  },
  dividendosDaControlada: (e, _c, r) => ({ empresa: emp(e, r), fracao: sortear(r, RETIRADAS) }),
  venderParticipacao: (e, _c, r) => ({ empresa: emp(e, r), fracao: sortear(r, [0.1, 0.25, 0.49]) }),
  transferirCaixa: (e, _c, r) => {
    const de = emp(e, r);
    return { de, para: aleatorio(r) < 0.4 ? 'eu' : emp(e, r), valor: Math.round(caixaDe(e, de) * sortear(r, [0.05, 0.2, 0.5])) };
  },
  dupla: (e, _c, r) => ({ holding: holding(e, r), contratar: aleatorio(r) < 0.7 }),
  construirUnidade: (e, c, r) => {
    const id = emp(e, r);
    const setor = c.setores.get(e.entidades[id]!.t['setor'] ?? '');
    return { empresa: id, forma: sortear(r, [setor?.unidade?.id ?? 'loja', 'laboratorio', 'centro']), cidade: sortear(r, c.mundo.cidades).nome, fracao: sortear(r, [0.25, 0.5]) };
  },
  sisic: (_e, _c, r) => ({ ativo: aleatorio(r) < 0.6, ...(aleatorio(r) < 0.5 ? { completo: true } : {}) }),
  governanca: (e, _c, r) => ({ empresa: emp(e, r), autonomia: sortear(r, AUTONOMIAS), mandato: sortear(r, MANDATOS) }),
};

const UNIDADES: Record<string, Sorteio> = {
  fecharUnidade: () => ({}),
  venderUnidade: () => ({}),
  transferirUnidade: (e, _c, r) => ({ para: emp(e, r) }),
};

const DE_QUALQUER_UM: Record<string, Sorteio> = {
  responder: (e) => ({ evento: e.agenda.find((a) => a.responde)?.responde ?? '' }),
  aplicar: (e, _c, r) => ({ valor: parteDaConta(e, r), ...(aleatorio(r) < 0.6 ? { ativo: sortear(r, ATIVOS) } : {}) }),
  resgatar: (e, _c, r) => {
    const ativo = sortear(r, ATIVOS);
    return { ativo, valor: Math.round((e.entidades['eu']!.n[ativo] ?? 0) * sortear(r, [0.3, 1])) };
  },
  perfil: (_e, _c, r) => ({ perfil: sortear(r, PERFIS), rebalancear: aleatorio(r) < 0.5 }),
  padrao: (_e, _c, r) => ({ padrao: sortear(r, PADROES) }),
  abrir: (e, c, r) => ({ setor: sortear(r, c.mundo.setores).id, valor: parteDaConta(e, r) }),
  comprar: (_e, c, r) => ({ item: sortear(r, c.mundo.bens).id, ...(aleatorio(r) < 0.3 ? { financiar: true } : {}) }),
  comprarTitulo: (e, _c, r) => ({ valor: parteDaConta(e, r), prazo: sortear(r, PRAZOS_DO_TITULO) }),
  renegociar: () => ({}),
  candidatar: (_e, c, r) => ({ carreira: sortear(r, c.mundo.carreiras).id }),
  demitir: () => ({}),
  mudar_cidade: (_e, c, r) => ({ cidade: aleatorio(r) < 0.4 ? sortear(r, c.frentes.nacoes).cidade : sortear(r, c.mundo.cidades).nome }),
  candidatarCargo: (_e, c, r) => ({ cargo: sortear(r, c.mundo.cargos).id }),
  testamento: (_e, _c, r) => ({ para: sortear(r, DESTINOS) }),
  jogada: (_e, c, r) => {
    const s = sortear(r, c.jogadas);
    return { id: s.id, escolha: Math.floor(aleatorio(r) * (s.escolhas?.length ?? 1)) };
  },
  politica: (_e, _c, r) => ({ politica: sortear(r, POLITICAS), nivel: Math.floor(aleatorio(r) * 3) - 1 }),
  diplomacia: (_e, _c, r) => ({ parceiro: sortear(r, PARCEIROS), acao: sortear(r, ACOES_DIPLOMATICAS) }),
  sistema: (_e, c, r) => ({ sistema: sortear(r, c.mundo.sistemas).id }),
  paz: () => ({}),
  coroa: (_e, _c, r) => ({ forma: sortear(r, FORMAS_DA_COROA) }),
  comecar_projeto: (e, c, r) => {
    const p = projetosPossiveis(e, c);
    if (p.length === 0) return null;
    const x = sortear(r, p);
    return { id: x.def.id, ...(x.com ? { com: x.com } : {}) };
  },
  desistir_projeto: (_e, c, r) => ({ id: sortear(r, c.mundo.projetos).id }),
};

/** As que mexem numa coisa que já existe: o bem, o título, a dívida, a promissória, a unidade. */
const DE_COISA: Record<string, [string, string]> = {
  venderBem: ['bem', 'id'],
  morar: ['bem', 'id'],
  alugar: ['bem', 'id'],
  venderTitulo: ['titulo', 'id'],
  quitar: ['contrato', 'id'],
  quitar_promissoria: ['promissoria', 'id'],
};

const FRENTES: Record<string, Sorteio> = {
  nacao: (_e, c, r) => ({ id: sortear(r, c.frentes.nacoes).id }),
  sair: (e, c, r) => {
    const la = c.frentes.nacoes.filter((d) => passoEm(e, d.id) > 0);
    return la.length > 0 ? { id: sortear(r, la).id } : null;
  },
  postura: (_e, _c, r) => ({ postura: sortear(r, chaves(POSTURAS)) }),
  alcada: (_e, _c, r) => ({ nivel: sortear(r, ALCADAS), sim: aleatorio(r) < 0.7 }),
  teto: (_e, _c, r) => ({ teto: sortear(r, TETOS) }),
  chefe: (e, c, r) => {
    const gente = podemComandar(e);
    return { regiao: sortear(r, c.frentes.regioes).id, quem: gente.length > 0 && aleatorio(r) < 0.8 ? sortear(r, gente).id : '' };
  },
  operadora: (e, _c, r) => ({ empresa: emp(e, r) }),
  ciencia: (_e, _c, r) => ({ area: sortear(r, AREAS_DA_CIENCIA), verba: sortear(r, [0, 0.02, 0.05, 0.15, 0.3]), aberta: aleatorio(r) < 0.5 }),
  espaco: (_e, c, r) => ({ id: sortear(r, c.frentes.espaco).id }),
  marte: (_e, _c, r) => ({ livre: aleatorio(r) < 0.5 }),
  ministro: (_e, _c, r) => ({ orgao: sortear(r, MINISTERIOS).id, perfil: sortear(r, chaves(PERFIS_DE_MINISTRO)) }),
  autonomia: (_e, _c, r) => ({ orgao: sortear(r, MINISTERIOS).id, sim: aleatorio(r) < 0.6 }),
  lance: (e, c, r) => {
    const x = editaisDoAno(e, c);
    return x.length > 0 ? { id: sortear(r, x).obra.id, preco: sortear(r, chaves(PRECOS_DO_LANCE)) } : null;
  },
  salario: (_e, _c, r) => ({ parte: sortear(r, SALARIOS_DO_DONO) }),
  bonus: (_e, _c, r) => ({ resposta: sortear(r, chaves(RESPOSTAS_AO_BONUS)) }),
  negocio: (e, c, r) => {
    const id = emp(e, r);
    const da = c.frentes.negocios.filter((n) => n.setor === e.entidades[id]!.t['setor']);
    return da.length > 0 ? { empresa: id, id: sortear(r, da).id } : null;
  },
  apoiar: (e, _c, r) => ({ quem: sortear(r, doTipo(e, 'pessoa')) }),
  reformar: (e, _c, r) => ({ bem: sortear(r, doTipo(e, 'bem')) }),
  abrir: (e, _c, r) => ({ bem: sortear(r, doTipo(e, 'bem')) }),
  emprestar: (e, _c, r) => ({ valor: parteDaConta(e, r), prazo: sortear(r, PRAZOS_DO_TITULO), area: sortear(r, AREAS_DA_OBRA) }),
  juntar: () => ({}),
  laboratorio: () => ({}),
  feito: (_e, _c, r) => ({ id: sortear(r, FEITOS).id }),
  geracao: (_e, _c, r) => ({ id: sortear(r, OBRAS_DE_GERACAO).id, sim: aleatorio(r) < 0.8 }),
};

/** A gestora do patrimônio (I-310): abrir uma, ou dar a ordem a uma empresa de finanças do grupo. */
const GESTORA: Record<string, Sorteio> = {
  abrir: (e, _c, r) => ({ valor: parteDaConta(e, r) }),
  ordem: (e, _c, r) => (empresasDe(e).length > 0 ? { empresa: emp(e, r), ordem: sortear(r, chaves(ORDENS_DA_GESTORA)) } : null),
};

const HORIZONTES: Record<string, Sorteio> = {
  controle: (_e, _c, r) => ({ meta: sortear(r, METAS) }),
  lote: (e, _c, r) => ({ empresa: emp(e, r), meta: sortear(r, METAS) }),
  estudar: (e, _c, r) => {
    const p = candidatas(e);
    return p.length > 0 ? { id: sortear(r, p).p.id } : null;
  },
  incubar: (_e, _c, r) => ({ permitir: aleatorio(r) < 0.5 }),
  cadeira: (_e, _c, r) => ({ pasta: sortear(r, chaves(CADEIRAS)) }),
  abrir: (e, _c, r) => ({ ramo: sortear(r, RAMO_IDS), mae: emp(e, r) }),
  especializar: (e, _c, r) => ({ ramo: sortear(r, RAMO_IDS), empresa: emp(e, r) }),
  plano: (_e, _c, r) => ({ ramo: sortear(r, RAMO_IDS), nivel: Math.floor(aleatorio(r) * 4) }),
  passeio: (_e, _c, r) => ({ junto: aleatorio(r) < 0.5 }),
  mandato: (_e, _c, r) => ({ teto: sortear(r, [0.02, 0.05, 0.1, 0.2]) }),
  rosto: () => ({}),
  consulta: (_e, _c, r) => ({ local: sortear(r, ['', 'carta', 'pais', ...PARCEIROS]) }),
  rotina: (_e, _c, r) => ({ estilo: sortear(r, chaves(ROTINAS)) }),
  familia: (_e, _c, r) => ({ via: sortear(r, ['', ...chaves(FAMILIAS)]), anos: sortear(r, [0, 2, 5]) }),
  linha: (_e, _c, r) => ({ via: Math.floor(aleatorio(r) * 5) }),
  oficina: (_e, _c, r) => ({ id: Math.floor(aleatorio(r) * 14) }),
  bairro: (_e, _c, r) => ({ via: sortear(r, ['ouvir', 'contratar', 'integrar', 'recusar', 'publico']) }),
  missao: (_e, _c, r) => ({ via: sortear(r, ['reserva', 'dados', 'dupla', 'pausa']) }),
  prioridade: (_e, _c, r) => ({ via: sortear(r, ['caixa', 'equilibrio', 'crescer']) }),
  uniao: (e, c, r) => {
    const outras = maioresEmpresasDoPais(e, c).filter((x) => !x.seu && x.chave);
    return outras.length > 0 ? { empresa: emp(e, r), alvo: sortear(r, outras).chave, mista: aleatorio(r) < 0.5 } : null;
  },
};

/** Os nomes de todas as operações que o explorador conhece (iguais aos do registro da observação). */
export const TIPOS_DE_OPERACAO: readonly string[] = [
  ...Object.keys(DE_QUALQUER_UM), ...Object.keys(DE_COISA), ...Object.keys(EMPRESAS), ...Object.keys(UNIDADES),
  ...Object.keys(FRENTES).map((k) => `frente:${k}`), ...Object.keys(HORIZONTES).map((k) => `horizonte:${k}`),
  ...Object.keys(GESTORA).map((k) => `gestora:${k}`),
];

/** Uma operação desse tipo que o jogo aceita agora, em até `tentativas` sorteios; nada se não achar. */
export function sortearOperacao(e: EstadoVida, c: Conteudo, r: Rng, tipo: string, tentativas = 5): Operacao | null {
  const temEmpresa = empresasDe(e).length > 0;
  const [familia, acao] = tipo.split(':') as [string, string | undefined];
  const pedeEmpresa = tipo in EMPRESAS || tipo in UNIDADES || (familia === 'frente' && ['operadora', 'negocio'].includes(acao!)) || (familia === 'horizonte' && ['lote', 'abrir', 'especializar', 'uniao'].includes(acao!));
  if (pedeEmpresa && !temEmpresa) return null;
  for (let n = 0; n < tentativas; n++) {
    let args: unknown;
    if (acao !== undefined) {
      if (familia === 'frente' && ['reformar', 'abrir'].includes(acao) && doTipo(e, 'bem').length === 0) return null;
      args = (familia === 'frente' ? FRENTES : familia === 'gestora' ? GESTORA : HORIZONTES)[acao]?.(e, c, r);
      if (args) args = { ...args, acao };
    } else if (DE_COISA[tipo]) {
      const [t, campo] = DE_COISA[tipo];
      const ids = doTipo(e, t);
      if (ids.length === 0) return null;
      args = { [campo]: sortear(r, ids), ...(tipo === 'alugar' ? { alugar: aleatorio(r) < 0.7 } : {}) };
    } else if (UNIDADES[tipo]) {
      const ids = doTipo(e, 'unidade');
      if (ids.length === 0) return null;
      args = { unidade: sortear(r, ids), ...(UNIDADES[tipo](e, c, r) as object) };
    } else args = (DE_QUALQUER_UM[tipo] ?? EMPRESAS[tipo])?.(e, c, r);
    if (!args) return null;
    const op = { tipo: familia, ...(args as object) } as Operacao;
    if (motivoParaNaoOperar(e, c, op) === null) return op;
  }
  return null;
}

/** Desfazer na hora o que se acabou de comprar: se sobra dinheiro, a conta tem um furo. */
export function desfazer(e: EstadoVida, op: Operacao, antes: ReadonlySet<string>): Operacao | null {
  const novo = (tipo: string): string | undefined => Object.values(e.entidades).find((x) => x.tipo === tipo && !antes.has(x.id))?.id;
  const o = op as { tipo: string; acao?: string; id?: string };
  const chave = o.acao ? `${o.tipo}:${o.acao}` : o.tipo;
  if (chave === 'comprar') {
    const id = novo('bem');
    return id ? { tipo: 'venderBem', id } : null;
  }
  if (chave === 'comprarTitulo' || chave === 'frente:emprestar') {
    const id = novo('titulo');
    return id ? { tipo: 'venderTitulo', id } : null;
  }
  if (chave === 'abrir' || chave === 'criarHolding') {
    const id = novo('empresa');
    return id ? { tipo: 'vender', empresa: id } : null;
  }
  if (chave === 'fundarSubsidiaria' || chave === 'adquirir') {
    const id = novo('empresa');
    return id ? { tipo: 'venderSubsidiaria', empresa: id } : null;
  }
  if (chave === 'construirUnidade') {
    const id = novo('unidade');
    return id ? { tipo: 'venderUnidade', unidade: id } : null;
  }
  if (chave === 'frente:nacao') return { tipo: 'frente', acao: 'sair', id: o.id! };
  if (chave === 'aportar') return null;
  return null;
}

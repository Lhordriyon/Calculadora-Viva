/**
 * A dinastia. Quando a vida termina e há filho ou filha viva, a história pode
 * continuar com essa pessoa, no mesmo mundo: a mesma cidade, o país na mesma
 * fase, a família que restou. Sem filho, mas com irmãos, quem herda é um
 * sobrinho ou uma sobrinha, por testamento. O herdeiro recebe o que sobrou
 * depois das dívidas (que morrem com o espólio), do imposto sobre herança e
 * da metade de quem era casado com quem morreu; as empresas da família passam
 * inteiras. Leva o traço que já tinha como personagem e o vínculo que
 * construíram. Cada geração guarda as anteriores, e o cartão da vida conta a
 * fortuna da família de geração em geração.
 */
import { possesDeAgora } from './pais.ts';
import { lembradoPor } from './eco.ts';
import { assentarHerdeiro } from './mudanca.ts';
import { ATIVOS, CURSOS, FILHOS, IRMAOS, OPOSITORES, PARCEIROS, ehFilho, type Ativo } from './constantes.ts';
import { repartir } from './topo.ts';
import { sobrinhosDe } from './arvore.ts';
import { lembrancaDosAvos } from './netos.ts';
import { abrirContas } from './moeda.ts';
import { beneficioDe, bensDe, classeNoPais, empresasDe, entradaDe, filhosDe, filhosVivos, parteNaEmpresa, parteNasEmpresas, patrimonioTotal, titulosDe, valorDosBens, valorDosTitulos, donaDe, refDaEmpresa } from './campos.ts';
import { defDoBem } from './bens.ts';
import { trabalhoDeQuemHerda } from './carreira.ts';
import { financiamentoDe, idLivre } from './contratos.ts';
import { aEmpresa, SLOTS } from './empresa.ts';
import { defSistema, encomendasPendentes } from './guerra.ts';
import { herdarACoroa } from './sucessao.ts';
import { influenciaAlvo } from './poder.ts';
import type { Conteudo } from './conteudo.ts';
import { resgatarDe } from './economia.ts';
import { lugarAoNascer, MARCOS_DO_GRUPO } from './lugar.ts';
import { agendarLuto } from './luto.ts';
import { definirNumero, definirTexto, ganhar, lancar, novaEntrada } from './livro.ts';
import { domingoQueFica } from './domingo.ts';
import { PASTA_DO_SONHO, qualidadeDoProjeto } from './projetos.ts';
import { criarPersonagem, nomeLivre, novaEntidade, registrarPessoas, reservarNomes } from './pessoas.ts';
import { gostoSorteado } from './origem.ts';
import { ANOS_UNIAO, IDADE_APOSENTADORIA, PERDA_SEM_DONO } from './regras.ts';
import { aleatorio, criarRng, inteiro, misturar, normal, sortear, sortearIndice } from './rng.ts';
import { capitalizar, formatarDinheiro } from './texto.ts';
import { VERSAO_ESTADO, type Antepassado, type Entidade, type EstadoVida, type Genero, type Mudanca } from './tipos.ts';

export type { Antepassado, Dinastia } from './tipos.ts';

/** Imposto sobre herança (o ITCMD dos estados fica entre 4% e 8%). */
export const IMPOSTO_HERANCA = 0.04;
/** Com a lei da herança que um presidente amigo aprovou (jogada "Bancar um presidente"). */
export const IMPOSTO_HERANCA_DA_LEI = 0.01;
/** O testamento solidário deixa um quarto do espólio para uma causa (antes do cônjuge e do imposto). */
export const PARTE_SOLIDARIA = 0.25;

/** Quem pode continuar a história. */
/** Quem continua a história: filho ou filha, sobrinho ou sobrinha, o par (cônjuge) ou o melhor amigo. */
export type Parentesco = 'filho' | 'sobrinho' | 'amor' | 'amigo';

/** Para quem vai o testamento ('' é o padrão: filho; sem filho, sobrinho). Causa e bicho encerram a história. */
export const DESTINOS = ['', ...FILHOS, 'sobrinho', 'amor', 'amigo', 'causa', 'pet'] as const;
export type Destino = (typeof DESTINOS)[number];

export interface Herdeiro {
  parentesco: Parentesco;
  nome: string;
  genero: Genero;
  nascimento: number;
  /** O filho ou a filha, que já existe na vida; o sobrinho nasce na hora de continuar. */
  entidade?: Entidade;
  /** O irmão de quem morreu que é o pai ou a mãe do sobrinho (o papel dele na vida que acabou). */
  de?: string;
}

/**
 * O filho ou a filha viva; sem filho, o sobrinho mais velho da árvore (arvore.ts); sem sobrinho, o par. Puro (nada
 * gasta o sorteio da vida): a interface pode perguntar quantas vezes quiser.
 */
export function herdeiroPossivel(e: EstadoVida, c: Conteudo): Herdeiro | null {
  if (e.vivo) return null;
  const eu = e.entidades['eu']!;
  const destino = (eu.t['testamento'] ?? '') as Destino;
  // Tudo para uma causa, ou para o bicho: a fortuna sai da família e a história termina aqui.
  if (destino === 'causa' || destino === 'pet') return null;
  const vivo = (id: string): Entidade | undefined => {
    const x = e.entidades[id];
    return x && x.vivo !== false && !x.q['ausente'] && x.nascimento !== undefined && e.ano - x.nascimento >= 0 ? x : undefined;
  };
  if (destino === 'amor' || destino === 'amigo') {
    const x = vivo(destino);
    if (x) return { parentesco: destino, nome: x.nome, genero: x.genero ?? 'm', nascimento: x.nascimento!, entidade: x };
  }
  // O filho do testamento; sem testamento (ou se ele já não está), o mais velho vivo.
  const escolhido = ehFilho(destino) ? vivo(destino) : undefined;
  const f = destino === 'sobrinho' ? undefined : (escolhido ?? filhosVivos(e)[0]);
  if (f) return { parentesco: 'filho', nome: f.nome, genero: f.genero ?? 'm', nascimento: f.nascimento!, entidade: f };
  // Sem filho, a árvore anda para o lado: o sobrinho mais velho, que é gente da vida desde que nasceu (arvore.ts).
  const [sobrinho] = sobrinhosDe(e, c);
  if (sobrinho) return { parentesco: 'sobrinho', ...sobrinho };
  // Os sobrinhos do testamento nunca nasceram: vale a lei, e o filho herda.
  const daLei = filhosVivos(e)[0];
  if (daLei) return { parentesco: 'filho', nome: daLei.nome, genero: daLei.genero ?? 'm', nascimento: daLei.nascimento!, entidade: daLei };
  // Sem ninguém da família depois de você, quem dividia a vida com você continua a história.
  const par = vivo('amor');
  if (par && ehCasal(e)) return { parentesco: 'amor', nome: par.nome, genero: par.genero ?? 'm', nascimento: par.nascimento!, entidade: par };
  // O save de antes dos irmãos sabe quantos são, mas não quem são: o sobrinho tem pais que ninguém conheceu.
  if ((eu.n['irmaos'] ?? 0) < 1 || IRMAOS.some((id) => e.entidades[id])) return null;
  const rng = criarRng(misturar(e.semente, e.ano, 7019));
  const genero: Genero = aleatorio(rng) < 0.5 ? 'f' : 'm';
  const usados = new Set(Object.values(e.entidades).map((x) => x.nome));
  let nome = sortear(rng, c.mundo.nomes[genero]);
  for (let i = 0; i < 30 && usados.has(nome); i++) nome = sortear(rng, c.mundo.nomes[genero]);
  const idadeDoPai = Math.max(23, e.idade);
  return { parentesco: 'sobrinho', nome, genero, nascimento: e.ano - Math.max(1, idadeDoPai - inteiro(rng, 22, Math.min(38, idadeDoPai - 1))) };
}

/** Quem dividia a vida com você: o casamento, ou o namoro que já durava o bastante para ser união. */
function ehCasal(e: EstadoVida): boolean {
  const eu = e.entidades['eu']!;
  const namoro = eu.q['namoro'];
  return e.entidades['amor']?.vivo !== false && e.entidades['amor'] !== undefined && (eu.q['casado'] !== undefined || (namoro !== undefined && e.idade - namoro.idade >= ANOS_UNIAO));
}

// ---------------------------------------------------------------- o testamento, escolhido em vida

export type OperacaoTestamento = { tipo: 'testamento'; para: Destino };

export function ehOperacaoDeTestamento(op: { tipo: string }): op is OperacaoTestamento {
  return op.tipo === 'testamento';
}

/** Quem pode estar no testamento agora (vivo, existindo), e por que não. */
export function motivoParaNaoOperarTestamento(e: EstadoVida, op: OperacaoTestamento): string | null {
  const eu = e.entidades['eu']!;
  if (e.idade < 18) return 'só a partir dos 18 anos';
  if ((eu.t['testamento'] ?? '') === op.para) return 'já está assim';
  const vivo = (id: string): boolean => {
    const x = e.entidades[id];
    return Boolean(x && x.vivo !== false && !x.q['ausente']);
  };
  if (ehFilho(op.para) && !vivo(op.para)) return e.entidades[op.para] ? 'não está mais aqui' : 'você não tem filho';
  if (op.para === 'amor' && !vivo('amor')) return 'você não tem par';
  if (op.para === 'amigo' && !vivo('amigo')) return 'seu melhor amigo não está mais aqui';
  if (op.para === 'pet' && !vivo('pet')) return 'você não tem bicho';
  if (op.para === 'sobrinho' && (eu.n['irmaos'] ?? 0) < 1) return 'você não tem irmãos';
  // O save de antes dos irmãos sabe quantos são, mas não quem são.
  if (op.para === 'sobrinho' && IRMAOS.some((id) => e.entidades[id]) && !IRMAOS.some((id) => (e.entidades[id]?.n['filhos'] ?? 0) > 0)) return 'você ainda não tem sobrinhos';
  return null;
}

/** Quem deixa tudo para o bicho recebe a ligação do advogado (o storylet), a partir dos 25. */
const HERANCA_DO_BICHO = 'o_bicho_herdeiro';
const IDADE_DA_HERANCA_DO_BICHO = 25;
/** O filho que leva tudo acha o papel anos depois, e os irmãos existem (I-532). */
const PAPEL_NA_GAVETA = 'o_papel_do_cartorio';

export function operarTestamento(e: EstadoVida, op: OperacaoTestamento, reg: Mudanca[], origem: number): { texto: string; resumo: string } {
  definirTexto(e, reg, 'eu', 'testamento', op.para);
  // Outro testamento, outro papel na gaveta.
  if (e.agenda.some((a) => a.evento === PAPEL_NA_GAVETA)) e.agenda = e.agenda.filter((a) => a.evento !== PAPEL_NA_GAVETA);
  const nome = (id: string): string => e.entidades[id]?.nome ?? '';
  switch (op.para) {
    case 'filho':
    case 'filho2':
    case 'filho3':
    case 'filho4': {
      const irmaos = filhosVivos(e).length - 1;
      if (irmaos > 0 && !e.historico.some((h) => h.ref === PAPEL_NA_GAVETA)) e.agenda.push({ evento: PAPEL_NA_GAVETA, ano: e.ano + 2, origem, ator: op.para });
      const resto = irmaos > 0 ? ` ${irmaos === 1 ? 'O irmão fica' : 'Os irmãos ficam'} sem a parte da lei.` : '';
      return { texto: `Fez testamento: tudo para ${nome(op.para)}.${resto}`, resumo: `deixou tudo para ${nome(op.para)} em testamento` };
    }
    case 'sobrinho':
      return { texto: 'Fez testamento: tudo para os sobrinhos, filhos dos seus irmãos.', resumo: 'deixou tudo para os sobrinhos em testamento' };
    case 'amor':
      return { texto: `Fez testamento: tudo para ${nome('amor')}, que fica com a história.`, resumo: `deixou tudo para ${nome('amor')} em testamento` };
    case 'amigo':
      return { texto: `Fez testamento: tudo para ${nome('amigo')}, o melhor amigo da vida. A família ainda não sabe.`, resumo: `deixou tudo para ${nome('amigo')} em testamento` };
    case 'causa':
      return { texto: 'Fez testamento: tudo para uma causa. Hospitais, escolas e um bolsista que nunca vai saber o seu nome.', resumo: 'deixou tudo para a caridade em testamento' };
    case 'pet':
      // A herança do bicho pede fundo e tutor: o advogado liga no ano seguinte (ou quando quem joga fizer 25).
      if (!e.agenda.some((a) => a.evento === HERANCA_DO_BICHO)) e.agenda.push({ evento: HERANCA_DO_BICHO, ano: e.ano + Math.max(1, IDADE_DA_HERANCA_DO_BICHO - e.idade), origem });
      return { texto: `Fez testamento: tudo para ${nome('pet')}. O cartório riu, mas registrou.`, resumo: `deixou tudo para ${nome('pet')} em testamento` };
    default:
      return { texto: 'Desfez o testamento: fica valendo a lei (os filhos primeiro).', resumo: 'desfez o testamento' };
  }
}

function limitar(v: number, min: number, max: number): number {
  return v < min ? min : v > max ? max : v;
}

/** A classe mais alta em que a renda ainda é de profissão (a família rica): daí para cima, o dinheiro é do que se tem. */
const CLASSE_DA_PROFISSAO = 4;

/** Um valor numa faixa, uniforme no logaritmo (renda é assim). */
function naFaixa(e: EstadoVida, [a, b]: readonly [number, number]): number {
  return Math.exp(Math.log(a) + aleatorio(e.rng) * (Math.log(b) - Math.log(a)));
}

interface Espolio {
  /** O que vai para o herdeiro: conta e cada classe. */
  heranca: Record<'dinheiro' | Ativo, number>;
  /** A parte de cada empresa que fica com o herdeiro (fração da empresa inteira), pelo lugar dela. */
  participacoes: Record<string, number>;
  deixou: number;
  /** A metade de quem era casado (ou vivia junto há anos) com quem morreu. */
  doConjuge: number;
  imposto: number;
  /** O quarto do testamento solidário. */
  doacao: number;
  /** A parte dos irmãos de quem herda (os outros filhos vivos, quando a lei divide). */
  doIrmaos: number;
  /** O que a conta e a empresa não cobriram da partilha: sai dos bens (os mais baratos são vendidos). */
  dosBens: number;
  /** A fração do valor de cada título do Tesouro que fica com quem herda (o resto pagou a dívida e a partilha). */
  titulos: number;
}

/**
 * Paga as dívidas com o espólio, separa a metade do cônjuge e o imposto; o
 * resto é do herdeiro. A empresa fica inteira na família: a metade do
 * cônjuge e o imposto saem primeiro do dinheiro, e só o que faltar sai da
 * parte na empresa.
 */
function partilhar(antiga: EstadoVida, herdeiroEhOPar = false, irmaos = 0): Espolio {
  const velho = antiga.entidades['eu']!;
  const caixa: Record<string, number> = { dinheiro: Math.max(0, velho.n['dinheiro'] ?? 0) };
  for (const a of ATIVOS) caixa[a] = velho.n[a] ?? 0;
  let divida = velho.n['divida'] ?? 0;
  const daConta = Math.min(caixa['dinheiro']!, divida);
  caixa['dinheiro']! -= daConta;
  divida -= daConta;
  divida -= resgatarDe(caixa, divida);
  // O que a conta e os investimentos não pagaram da dívida sai dos títulos do Tesouro, vendidos pelo valor.
  const titulosAntes = valorDosTitulos(antiga);
  const emTitulos = titulosAntes - Math.min(titulosAntes, Math.max(0, divida));
  const bruto = caixa['dinheiro']! + ATIVOS.reduce((s, a) => s + (caixa[a] ?? 0), 0) + emTitulos;
  const naEmpresa = parteNasEmpresas(antiga);
  const emBens = valorDosBens(antiga);
  const total = bruto + naEmpresa + emBens;
  const conjuge = ehCasal(antiga) && !herdeiroEhOPar ? 0.5 : 0;
  const doacao = velho.q['testamento_solidario'] ? total * PARTE_SOLIDARIA : 0;
  const doConjuge = (total - doacao) * conjuge;
  const imposto = (total - doacao - doConjuge) * (velho.q['lei_da_heranca'] ? IMPOSTO_HERANCA_DA_LEI : IMPOSTO_HERANCA);
  // Sem testamento, os filhos dividem por igual: os irmãos levam a parte deles como a metade do cônjuge sai (do dinheiro primeiro).
  const doIrmaos = irmaos > 0 ? (total - doacao - doConjuge - imposto) * (irmaos / (irmaos + 1)) : 0;
  const sai = doacao + doConjuge + imposto + doIrmaos;
  const doDinheiro = Math.min(bruto, sai);
  const daEmpresa = Math.min(naEmpresa, sai - doDinheiro);
  const dosBens = Math.max(0, sai - doDinheiro - daEmpresa);
  const fica = bruto > 0 ? (bruto - doDinheiro) / bruto : 0;
  const heranca = { dinheiro: caixa['dinheiro']! * fica } as Record<'dinheiro' | Ativo, number>;
  for (const a of ATIVOS) heranca[a] = (caixa[a] ?? 0) * fica;
  // O que a conta não pagou sai de cada empresa na mesma proporção.
  const participacoes: Record<string, number> = {};
  // Só a parte que era de quem morreu muda de mão; a subsidiária continua da holding, com a mesma parte (a holding é que passa).
  for (const emp of empresasDe(antiga)) participacoes[emp.id] = (emp.n['participacao'] ?? 1) * (donaDe(emp) === 'eu' && naEmpresa > 0 ? 1 - daEmpresa / naEmpresa : 1);
  // Cada título fica com a mesma fração que a conta: o que saiu deles foi vendido para pagar a partilha.
  const titulos = titulosAntes > 0 ? (emTitulos * fica) / titulosAntes : 0;
  return { heranca, participacoes, deixou: total - sai, doConjuge, imposto, doacao, doIrmaos, dosBens, titulos };
}

/** Uma pessoa nova da geração do herdeiro (o amigo da vida nova). */
function pessoaNova(e: EstadoVida, c: Conteudo, id: string, nascimento: number): Entidade {
  const genero: Genero = aleatorio(e.rng) < 0.5 ? 'f' : 'm';
  const en = novaEntidade({ id, tipo: 'pessoa', nome: nomeLivre(e, c, genero), genero, nascimento, vivo: true });
  const traco = sortear(e.rng, c.mundo.tracos);
  en.t['traco'] = traco.id;
  en.n['vinculo'] = Math.round(limitar(50 + traco.vinculo + normal(e.rng, 0, 7), 5, 95));
  en.n['saude'] = Math.round(limitar(82 + traco.saude + normal(e.rng, 0, 6), 20, 98));
  en.n['dinheiro'] = 0;
  return en;
}

/** Copiada de outra vida, a entidade passa a ter como causa a abertura da vida nova (o livro antigo ficou para trás). */
function recausar(en: Entidade, id: number): Entidade {
  for (const q of Object.values(en.q)) if (q.causa !== null) q.causa = id;
  return en;
}

/** O tipo de família em que o herdeiro cresceu, lido da vida de quem morreu. */
function familiaDoHerdeiro(antiga: EstadoVida, vinculo: number): string {
  const q = antiga.entidades['eu']!.q;
  if (q['empreendedor'] || q['socio'] || q['herdeiro_negocio'] || parteNasEmpresas(antiga) > 0) return 'empreendedora';
  if (q['grupo_da_igreja'] || q['dizimo']) return 'religiosa';
  if (q['separado'] || vinculo < 40) return 'conflituosa';
  return 'acolhedora';
}

/**
 * A vida nova: o herdeiro no ano em que quem jogava morreu. Determinística
 * (a semente sai da vida anterior). A primeira entrada do livro conta a
 * herança e é a causa do estado inicial, como o nascimento numa vida nova.
 */
/** O sonho que quem morreu ainda tinha de pé (o começado por último), que passa a quem herda (bloco S3). */
function sonhoDePe(antiga: EstadoVida, c: Conteudo): string {
  const eu = antiga.entidades['eu']!;
  const dePe = c.mundo.projetos.filter((p) => p.sonho && eu.q[qualidadeDoProjeto(p.id)]);
  return dePe.sort((a, b) => (eu.q[qualidadeDoProjeto(b.id)]!.ano ?? 0) - (eu.q[qualidadeDoProjeto(a.id)]!.ano ?? 0))[0]?.id ?? '';
}

/**
 * O outro pai ou mãe de quem herda: quem era o par de quem morreu quando quem herda chegou à vida (pela lista de quem
 * ocupou cada papel), se essa pessoa ainda está na vida (o ex, viva ou não). Sem isso, quem se separou do outro pai
 * deixava um pai ou mãe inventado, "morto há muito tempo", às vezes antes de o irmão mais novo nascer.
 */
function outroPaiDe(antiga: EstadoVida, filho: Entidade | undefined): Entidade | undefined {
  const ocupacoes = antiga.ocupacoes;
  if (!ocupacoes || filho?.pessoa === undefined) return undefined;
  // A lista está na ordem em que as ocupações aconteceram: o par é o último a ocupar o papel antes de quem herda chegar
  // (pela ordem, e não pelo número da entrada, que pode ser o mesmo da troca do par).
  const chegou = ocupacoes.findIndex((o) => o.pessoa === filho.pessoa);
  if (chegou < 0) return undefined;
  let par = 0;
  for (const o of ocupacoes.slice(0, chegou)) if (o.papel === 'amor') par = o.pessoa;
  // Na família que já chegou pronta (a abertura da vida), o par e os filhos entram juntos, em qualquer ordem.
  if (par <= 0) par = ocupacoes.find((o) => o.papel === 'amor' && o.desde === ocupacoes[chegou]!.desde)?.pessoa ?? 0;
  if (par <= 0) return undefined;
  return Object.values(antiga.entidades).find((x) => x.tipo === 'pessoa' && x.pessoa === par && x.id !== 'eu');
}

/** Até esta idade, quem chega à casa cria a criança junto e vira o outro pai ou a outra mãe dela; depois, é o par de quem morreu. */
const IDADE_DE_CRIAR = 12;

/**
 * Se o par de quem morreu é o outro pai (ou a outra mãe) de quem herda. Não é quando a criança nasceu de outra pessoa que
 * ainda está na vida, nem quando o par chegou depois de ela crescer: a namorada de cinco anos do pai virava "sua mãe" (I-513).
 */
function parCriou(antiga: EstadoVida, filho: Entidade | undefined, amor: Entidade, outro: Entidade | undefined): boolean {
  if (outro) return outro.id === amor.id;
  const desde = antiga.ocupacoes?.findLast((o) => o.papel === 'amor' && o.pessoa === amor.pessoa)?.desde;
  const minha = antiga.ocupacoes?.find((o) => o.pessoa === filho?.pessoa)?.desde;
  if (desde === undefined || minha === undefined || desde <= minha) return true;
  const chegou = entradaDe(antiga, desde) ?? antiga.historico.find((h) => h.id >= desde);
  return !chegou || filho?.nascimento === undefined || chegou.ano - filho.nascimento < IDADE_DE_CRIAR;
}

export function continuarComoHerdeiro(antiga: EstadoVida, c: Conteudo): EstadoVida {
  const filho = herdeiroPossivel(antiga, c);
  if (!filho) throw new Error('Não há herdeiro para continuar a história.');
  const sobrinho = filho.parentesco === 'sobrinho';
  /** Filho, sobrinho: de sangue. O par e o amigo herdam por testamento e trazem a própria família. */
  const deSangue = filho.parentesco === 'filho' || sobrinho;
  const novosPais = filho.parentesco !== 'filho';
  const comoPersonagem = filho.entidade;
  const velho = antiga.entidades['eu']!;
  const semente = misturar(antiga.semente, antiga.ano, antiga.proximoId);
  const idade = antiga.ano - filho.nascimento;
  const e: EstadoVida = {
    versao: VERSAO_ESTADO,
    semente,
    rng: criarRng(semente),
    // O amigo herda a fortuna, não o sobrenome.
    sobrenome: filho.parentesco === 'amigo' ? sortear(criarRng(misturar(antiga.semente, antiga.ano, 911)), c.mundo.sobrenomes) : antiga.sobrenome,
    anoNascimento: filho.nascimento,
    idade,
    ano: antiga.ano,
    entidades: {},
    agenda: [],
    vistos: {},
    linhasRecentes: [],
    historico: [],
    pendente: null,
    vivo: true,
    morte: null,
    somaFelicidade: 0,
    proximoId: 1,
  };
  reservarNomes(e, Object.values(antiga.entidades).filter((x) => x.tipo === 'pessoa').map((x) => x.nome));
  const geracao = (antiga.dinastia?.geracao ?? 1) + 1;
  const abertura = novaEntrada(e, { tipo: 'nascimento', causa: 'nascimento', ref: 'herdeiro', texto: '' });

  // ---- quem joga agora
  // Os outros filhos vivos são irmãos de quem herda; sem testamento para um filho, a herança se divide entre eles.
  const irmaosVivos = filho.parentesco === 'filho' ? filhosVivos(antiga).filter((x) => x !== comoPersonagem) : [];
  const testouFilho = ehFilho(velho.t['testamento'] ?? '');
  const espolio = partilhar(antiga, filho.parentesco === 'amor', testouFilho ? 0 : irmaosVivos.length);
  const eu = novaEntidade({ id: 'eu', tipo: 'pessoa', nome: filho.nome, genero: filho.genero, nascimento: filho.nascimento, vivo: true });
  const tracoNpc = c.tracos.get(comoPersonagem?.t['traco'] ?? '');
  const traco = c.tracosJogador.get(tracoNpc?.herdeiro ?? '') ?? c.mundo.tracosJogador[sortearIndice(e.rng, c.mundo.tracosJogador.map((t) => t.peso))]!;
  const patrimonioVelho = patrimonioTotal(antiga);
  const classe = limitar(classeNoPais(antiga, Math.max(0, patrimonioVelho)), 0, c.mundo.classes.length - 1);
  // Com o tio ou a tia, o vínculo é o de quem se via nas festas de família.
  const vinculo = comoPersonagem?.n['vinculo'] ?? 45;
  eu.t['traco'] = traco.id;
  eu.t['familia'] = familiaDoHerdeiro(antiga, vinculo);
  eu.t['gosta'] = gostoSorteado(e.semente, filho.genero, filho.nome);
  eu.t['ocupacao'] = '';
  eu.t['perfil'] = velho.t['perfil'] ?? '';
  if (!eu.t['perfil']) delete eu.t['perfil'];
  eu.n['classe_origem'] = classe;
  eu.n['riqueza_origem'] = Math.round(patrimonioVelho);
  eu.n['irmaos'] = irmaosVivos.length;
  eu.n['saude'] = Math.round(limitar(comoPersonagem?.n['saude'] ?? normal(e.rng, 82, 6) - Math.max(0, idade - 40) * 0.5, 25, 99));
  eu.n['felicidade'] = Math.round(limitar(normal(e.rng, 52, 8) + traco.felicidade, 15, 90));
  const inteligencia = idade < 18 ? 30 + idade * 1.5 + normal(e.rng, 0, 8) : normal(e.rng, 55, 10) + ((velho.n['inteligencia'] ?? 55) - 55) * 0.3;
  eu.n['inteligencia'] = Math.round(limitar(inteligencia + traco.inteligencia, 5, 95));
  eu.n['aparencia'] = Math.round(limitar(normal(e.rng, 50, 12) + traco.aparencia, 8, 97));
  eu.n['dinheiro'] = espolio.heranca.dinheiro + Math.max(0, comoPersonagem?.n['dinheiro'] ?? 0);
  for (const a of ATIVOS) if (espolio.heranca[a] > 0) eu.n[a] = espolio.heranca[a];
  eu.n['divida'] = 0;
  eu.n['renda'] = 0;
  eu.n['custo'] = 0;
  if (idade >= 22) {
    // Um adulto já tem a vida dele: a casa própria ou o aluguel (e o trabalho, adiante, quando se sabe o curso dele).
    eu.n['custo'] = Math.round(18000 * (antiga.entidades['lugar']?.n['custo_vida'] ?? 1));
  }
  e.entidades['eu'] = eu;

  // ---- a família do próprio herdeiro: aos 30 ou 40 anos, muita gente já tem par e filhos (a próxima geração)
  const doHerdeiro: Mudanca[] = [];
  const lembranca = filho.parentesco === 'filho' ? lembrancaDosAvos(comoPersonagem) : undefined;
  if (filho.parentesco === 'amor') {
    eu.q['viuvo'] = { v: 1, ano: e.ano, idade, causa: abertura.id };
    // Os filhos do casal vêm junto, do mais velho para o mais novo (o mais velho é `filho` na vida nova).
    const doCasal = filhosVivos(antiga);
    doCasal.forEach((x, i) => {
      e.entidades[FILHOS[i]!] = recausar(structuredClone({ ...x, id: FILHOS[i]! }), abertura.id);
    });
    // O outro avô também sabe desde quando há um neto, mesmo quando os papéis dos filhos mudam de número.
    const dosAvos = doCasal.map(lembrancaDosAvos).find((x) => x !== undefined);
    if (dosAvos) eu.q['avo_coruja'] = { v: 1, ano: dosAvos.nascimento, idade: idade - (e.ano - dosAvos.nascimento), causa: abertura.id };
    const primeiro = doCasal[0];
    if (primeiro) {
      eu.n['filhos'] = doCasal.length;
      eu.q['pai_mae'] = { v: 1, ano: primeiro.nascimento ?? e.ano, idade: Math.max(0, idade - (e.ano - (primeiro.nascimento ?? e.ano))), causa: abertura.id };
    }
  } else if (lembranca || idade >= 22) {
    // O filho casou e teve filho aos olhos de quem morreu (familia.ts › vidaDoFilho): a vida nova começa com essa família, e
    // com nenhuma outra. O namoro de até três anos a família podia não conhecer. De quem não é filho, ninguém contou nada.
    const deCasa = filho.parentesco === 'filho';
    const casou = deCasa ? comoPersonagem?.q['casado'] : undefined;
    if (casou) {
      criarPersonagem(e, c, 'amor', doHerdeiro);
      const antes = Math.min(2, Math.max(0, casou.ano - filho.nascimento - 18));
      eu.q['namoro'] = { v: 1, ano: casou.ano - antes, idade: casou.ano - antes - filho.nascimento, causa: abertura.id };
      eu.q['casado'] = { v: 1, ano: casou.ano, idade: casou.ano - filho.nascimento, causa: abertura.id };
    } else if (idade >= 22 && aleatorio(e.rng) < (deCasa ? 0.3 : Math.min(0.75, 0.2 + (idade - 22) * 0.04))) {
      criarPersonagem(e, c, 'amor', doHerdeiro);
      const anos = inteiro(e.rng, 1, deCasa ? 3 : Math.max(1, Math.min(25, idade - 20)));
      eu.q['namoro'] = { v: 1, ano: e.ano - anos, idade: idade - anos, causa: abertura.id };
      if (!deCasa && anos >= 3 && aleatorio(e.rng) < 0.6) eu.q['casado'] = { v: 1, ano: e.ano - anos + 2, idade: idade - anos + 2, causa: abertura.id };
    }
    const nasceuEm = lembranca?.nascimento ?? (deCasa ? comoPersonagem?.q['pai_mae']?.ano : undefined);
    if (nasceuEm !== undefined || (!deCasa && idade >= 24 && aleatorio(e.rng) < (eu.q['namoro'] ? 0.7 : 0.25))) {
      const idNeto = criarPersonagem(e, c, 'filho', doHerdeiro) ?? 'filho';
      const idadeFilho = nasceuEm !== undefined ? e.ano - nasceuEm : idade - inteiro(e.rng, 24, Math.min(40, idade));
      const neto = e.entidades[idNeto]!;
      neto.nascimento = e.ano - idadeFilho;
      neto.n['vinculo'] = Math.round(limitar(70 + normal(e.rng, 0, 10), 10, 95));
      eu.q['pai_mae'] = { v: 1, ano: neto.nascimento, idade: idade - idadeFilho, causa: abertura.id };
      if (idadeFilho < 22) eu.n['custo'] = (eu.n['custo'] ?? 0) + 12000;
      // Se a cena já foi vivida com quem herda perguntando, quem pergunta agora é a geração seguinte, com as duas letras no papel (I-513).
      const jaVivida = lembranca && antiga.historico.some((h) => h.ref === lembranca.evento && h.ator === comoPersonagem?.id);
      const cena = jaVivida ? lembranca.depois : lembranca?.evento;
      if (lembranca && cena && c.porId.has(cena)) e.agenda.push({ evento: cena, ano: Math.max(e.ano + 1, neto.nascimento + 7), origem: abertura.id, ator: idNeto });
      if (idadeFilho < 14) e.agenda.push({ evento: 'filho_adolescente', ano: e.ano + 14 - idadeFilho, origem: abertura.id, ator: idNeto });
      if (idadeFilho < 21) e.agenda.push({ evento: 'filho_formatura', ano: e.ano + inteiro(e.rng, 21, 24) - idadeFilho, origem: abertura.id, ator: idNeto });
    }
  }

  // ---- a família que restou
  const amor = antiga.entidades['amor'];
  const deSangueDele = novosPais ? undefined : outroPaiDe(antiga, comoPersonagem);
  const criou = !novosPais && amor !== undefined && parCriou(antiga, comoPersonagem, amor, deSangueDele);
  const coPai = criou ? undefined : deSangueDele;
  if (novosPais) {
    // Quem herda não é filho de quem morreu: os pais são outros (do sobrinho, o irmão de quem morreu é um deles; do
    // par e do amigo, a família deles).
    const doIrmao = filho.de ? antiga.entidades[filho.de] : undefined;
    const slotDoIrmao = doIrmao ? (doIrmao.genero === 'f' ? 'mae' : 'pai') : undefined;
    for (const slot of ['mae', 'pai'] as const) {
      if (doIrmao && slot === slotDoIrmao) {
        const copia = structuredClone({ ...doIrmao, id: slot });
        copia.q = Object.fromEntries(Object.entries(copia.q).filter(([k]) => ['faleceu', 'doente', 'aposentado', 'desempregado', 'casado', 'separado'].includes(k)));
        recausar(copia, abertura.id);
        copia.n['vinculo'] = Math.round(limitar(64 + normal(e.rng, 0, 10), 5, 95));
        for (const campo of ['magoa', 'confianca', 'sem_contato', 'filhos']) delete copia.n[campo];
        e.entidades[slot] = copia;
        continue;
      }
      const genero: Genero = slot === 'mae' ? 'f' : 'm';
      // Do sobrinho, o outro pai é da geração de quem morreu (o tio); do par e do amigo, os pais são de uma geração
      // antes de quem herda (com o ano de quem morreu, a "mãe" do herdeiro podia ser mais nova que ele).
      // Os pais são sempre de uma geração antes de quem herda (20 a 38 anos), mesmo o tio de quem morreu jovem.
      const nascimento = sobrinho ? limitar(velho.nascimento! + inteiro(e.rng, -8, 8), filho.nascimento - 38, filho.nascimento - 20) : filho.nascimento - inteiro(e.rng, 20, 38);
      const vivo = e.ano - nascimento < 92 && aleatorio(e.rng) < Math.max(0.1, 1 - (e.ano - nascimento - 55) / 40);
      const pai = novaEntidade({ id: slot, tipo: 'pessoa', nome: nomeLivre(e, c, genero), genero, nascimento, vivo });
      const traco = sortear(e.rng, c.mundo.tracos);
      pai.t['traco'] = traco.id;
      pai.n = { vinculo: Math.round(limitar(60 + traco.vinculo + normal(e.rng, 0, 10), 5, 95)), saude: vivo ? Math.round(limitar(normal(e.rng, 65, 10), 20, 95)) : 0, dinheiro: 0 };
      if (!vivo) {
        pai.morte = Math.min(e.ano, nascimento + inteiro(e.rng, 50, 90));
        pai.q = { faleceu: { v: 1, ano: pai.morte, idade: Math.max(0, pai.morte - filho.nascimento), causa: abertura.id } };
      }
      e.entidades[slot] = pai;
    }
  }
  const slotVelho = velho.genero === 'f' ? 'mae' : 'pai';
  const outroSlot = slotVelho === 'mae' ? 'pai' : 'mae';
  if (!novosPais) {
    const falecido = structuredClone(velho);
    falecido.id = slotVelho;
    falecido.vivo = false;
    falecido.morte = antiga.ano;
    // Morreu agora: o luto é o primeiro capítulo da vida nova.
    falecido.q = { faleceu: { v: 1, ano: e.ano, idade, causa: abertura.id } };
    falecido.n = { vinculo, saude: 0, dinheiro: 0 };
    falecido.t = { ocupacao: velho.t['ocupacao'] ?? '', setor: velho.t['setor'] ?? '' };
    e.entidades[slotVelho] = falecido;
  }
  if (novosPais) {
    // Quem morreu fica no texto e, para o par e o amigo, no lugar que ocupava na vida de quem herda.
    if (filho.parentesco === 'amor' || filho.parentesco === 'amigo') {
      const morto = structuredClone(velho);
      morto.id = filho.parentesco;
      morto.vivo = false;
      morto.morte = antiga.ano;
      morto.q = { faleceu: { v: 1, ano: e.ano, idade, causa: abertura.id } };
      morto.n = { vinculo, saude: 0, dinheiro: 0 };
      morto.t = { ocupacao: velho.t['ocupacao'] ?? '', setor: velho.t['setor'] ?? '' };
      e.entidades[filho.parentesco] = morto;
    }
  } else if (amor && criou) {
    // Quem dividia a vida com quem morreu é o outro pai ou a outra mãe (com a metade do patrimônio, se eram casados).
    const outro = structuredClone(amor);
    outro.id = outroSlot;
    outro.q = Object.fromEntries(Object.entries(amor.q).filter(([k]) => k === 'faleceu' || k === 'doente' || k === 'aposentado' || k === 'desempregado'));
    outro.n['vinculo'] = Math.round(limitar(vinculo + normal(e.rng, 0, 8), 5, 95));
    outro.n['dinheiro'] = Math.max(0, amor.n['dinheiro'] ?? 0) + espolio.doConjuge;
    e.entidades[outroSlot] = recausar(outro, abertura.id);
  } else if (coPai) {
    // Quem morreu se separou do outro pai ou mãe de quem herda: é essa pessoa (o ex), viva ou não, com a vida dela.
    const outro = structuredClone(coPai);
    outro.id = outroSlot;
    outro.q = Object.fromEntries(Object.entries(coPai.q).filter(([k]) => k === 'faleceu' || k === 'doente' || k === 'aposentado' || k === 'desempregado'));
    outro.n['vinculo'] = Math.round(limitar(55 + normal(e.rng, 0, 12), 5, 95));
    for (const campo of ['magoa', 'confianca', 'sem_contato']) delete outro.n[campo];
    e.entidades[outroSlot] = recausar(outro, abertura.id);
    eu.q['pais_separados'] = { v: 1, ano: e.ano, idade, causa: abertura.id };
  } else {
    // Sem ninguém ao lado, o outro pai ou mãe ficou para trás há muito tempo: depois do último filho de quem morreu.
    const genero: Genero = outroSlot === 'mae' ? 'f' : 'm';
    const outro = novaEntidade({ id: outroSlot, tipo: 'pessoa', nome: nomeLivre(e, c, genero), genero, nascimento: velho.nascimento! + inteiro(e.rng, -4, 4), vivo: false });
    const ultimoFilho = Math.max(filho.nascimento, ...filhosDe(antiga).map((x) => x.nascimento ?? filho.nascimento));
    outro.morte = Math.min(e.ano, ultimoFilho + inteiro(e.rng, 0, Math.max(0, e.ano - ultimoFilho)));
    outro.n = { vinculo: 20, saude: 0, dinheiro: 0 };
    outro.q = { faleceu: { v: 1, ano: outro.morte, idade: outro.morte - filho.nascimento, causa: abertura.id } };
    e.entidades[outroSlot] = outro;
  }
  // Avó ou avô: quem criou quem morreu, se ainda estiver por aqui.
  const avo = deSangue ? ([antiga.entidades['mae'], antiga.entidades['pai']].find((p) => p && p.vivo !== false && !p.q['ausente']) ?? antiga.entidades['mae']) : undefined;
  if (avo) {
    const copia = structuredClone(avo);
    copia.id = 'avo';
    copia.q = Object.fromEntries(Object.entries(avo.q).filter(([k]) => k === 'faleceu' || k === 'doente' || k === 'aposentado'));
    copia.n['vinculo'] = Math.round(limitar((avo.n['vinculo'] ?? 60) * 0.8 + 10, 5, 95));
    e.entidades['avo'] = recausar(copia, abertura.id);
  }
  if (filho.parentesco !== 'amigo') {
    const amigo = pessoaNova(e, c, 'amigo', Math.min(e.ano, filho.nascimento + inteiro(e.rng, -1, 1)));
    amigo.q['de_infancia'] = { v: 1, ano: e.ano, idade, causa: abertura.id };
    e.entidades['amigo'] = amigo;
  }
  const pet = antiga.entidades['pet'];
  if (pet && pet.vivo !== false) e.entidades['pet'] = recausar(structuredClone(pet), abertura.id);
  // Os irmãos de quem herda (os outros filhos vivos de quem morreu) vêm junto, com a parte deles da herança. A relação
  // com quem herda é outra: começa do jeito de quem cresceu na mesma casa.
  irmaosVivos.slice(0, IRMAOS.length).forEach((x, i) => {
    const copia = structuredClone({ ...x, id: IRMAOS[i]! });
    copia.q = Object.fromEntries(Object.entries(copia.q).filter(([k]) => !k.startsWith('quer_') && k !== 'nao_apareceu' && k !== 'rompido'));
    // Se quem herdou foi outro filho, a criança é sobrinha de quem joga.
    const sobrinho = lembrancaDosAvos(x);
    if (sobrinho) {
      copia.n['filhos'] = 1;
      copia.q['pai_mae'] = { v: 1, ano: sobrinho.nascimento, idade: sobrinho.nascimento - e.anoNascimento, causa: abertura.id };
    }
    recausar(copia, abertura.id);
    copia.n['vinculo'] = Math.round(limitar(56 + normal(e.rng, 0, 10), 5, 95));
    copia.n['dinheiro'] = Math.max(0, x.n['dinheiro'] ?? 0) + espolio.doIrmaos / irmaosVivos.length;
    for (const campo of ['magoa', 'confianca', 'sem_contato']) delete copia.n[campo];
    e.entidades[copia.id] = copia;
  });
  // O lugar, o país e o mundo lá fora continuam como estavam (a sanção em vigor, a relação, a crise de lá, o dólar).
  for (const id of ['lugar', 'pais', ...PARCEIROS, ...Object.keys(antiga.entidades).filter((k) => k.startsWith('setor_'))]) {
    const en = antiga.entidades[id];
    if (en) e.entidades[id] = recausar(copiaDe(en), abertura.id);
  }
  // Os rivais do topo não morrem com quem eles atacavam (topo.ts): continuam com a força, a mágoa e o que guardam da família.
  for (const id of OPOSITORES) {
    const en = antiga.entidades[id];
    if (en && en.vivo !== false) e.entidades[id] = recausar(copiaDe(en), abertura.id);
  }
  // Quem morreu sem nomear um sucessor (ou dividiu em vida) reparte os países: quem continua fica com a sua parte.
  const partilhaDoImperio = repartir(antiga, e, c, eu.nome);
  const ondeMora = assentarHerdeiro(e, c, antiga, comoPersonagem, abertura.id, filho.de);
  // O armamento que quem governava encomendou e ainda não chegou entra na capacidade do país herdado: o livro novo não
  // tem a encomenda, e o que foi pago não se perde (guerra.ts).
  const pais = e.entidades['pais'];
  if (pais) for (const id of encomendasPendentes(antiga, c).keys()) pais.n['defesa'] = Math.min(100, (pais.n['defesa'] ?? 50) + (defSistema(c, id)?.capacidade ?? 0));
  // As empresas da família passam inteiras para o herdeiro (menos o que pagou a partilha), com a idade, a tração e o jeito de tocar.
  // A primeira é a que ele toca de perto.
  let herdadas = empresasDe(antiga).filter((x) => (espolio.participacoes[x.id] ?? 0) > 0.001);
  // A subsidiária vai com a controladora: a que a partilha vendeu leva as dela junto.
  for (let mudou = true; mudou; ) {
    const refs = new Set(herdadas.map((x) => refDaEmpresa(x)));
    const antes = herdadas.length;
    herdadas = herdadas.filter((x) => donaDe(x)[0] !== '#' || refs.has(donaDe(x)));
    mudou = herdadas.length !== antes;
  }
  herdadas.forEach((empresa, i) => {
    const copia = recausar(copiaDe(empresa), abertura.id);
    copia.id = SLOTS[i]!;
    copia.n['participacao'] = espolio.participacoes[empresa.id]!;
    e.entidades[copia.id] = copia;
  });
  // As concorrentes de verdade dos setores herdados continuam no mercado (concorrentes.ts); o dono que não está na vida
  // nova deixa o capital no mercado.
  const setoresHerdados = new Set(herdadas.map((x) => x.t['setor'] ?? ''));
  const pessoasNovas = new Set(Object.values(e.entidades).filter((x) => x.tipo === 'pessoa' && x.pessoa !== undefined).map((x) => `p${x.pessoa}`));
  const deFora = Object.values(antiga.entidades).filter((x) => x.tipo === 'empresa' && x.id.startsWith('empresaR') && x.vivo !== false && setoresHerdados.has(x.t['setor'] ?? ''));
  for (const x of deFora) {
    const copia = recausar(copiaDe(x), abertura.id);
    if ((copia.t['dona'] ?? '')[0] === 'p' && !pessoasNovas.has(copia.t['dona']!)) copia.t['dona'] = 'mercado';
    if ((copia.t['socia'] ?? '')[0] === 'p' && !pessoasNovas.has(copia.t['socia']!)) {
      delete copia.t['socia'];
      delete copia.n['participacao_socia'];
    }
    e.entidades[copia.id] = copia;
  }
  // Os estabelecimentos (a fábrica, a loja, o laboratório) vão com as empresas, pelo número delas.
  const refs = new Set([...herdadas, ...deFora].map((x) => refDaEmpresa(x)));
  for (const u of Object.values(antiga.entidades)) {
    if (u.tipo === 'unidade' && u.vivo !== false && refs.has(u.t['empresa'] ?? '')) e.entidades[u.id] = recausar(copiaDe(u), abertura.id);
  }
  if (antiga.proximoRegistro !== undefined) e.proximoRegistro = antiga.proximoRegistro;

  // Os bens passam ao herdeiro (sem a mudança: quem herda mora onde já morava). Se a conta e a empresa
  // não pagaram a partilha, os mais baratos são vendidos e a sobra vira dinheiro.
  let falta = espolio.dosBens;
  const daAbertura: Mudanca[] = [];
  const herdados = bensDe(antiga).sort((a, b) => (a.n['valor'] ?? 0) - (a.n['financiado'] ?? 0) - ((b.n['valor'] ?? 0) - (b.n['financiado'] ?? 0)));
  for (const b of herdados) {
    const liquido = Math.max(0, (b.n['valor'] ?? 0) - (b.n['financiado'] ?? 0));
    if (falta > 0.5) {
      const usa = Math.min(falta, liquido);
      falta -= usa;
      eu.n['dinheiro'] = (eu.n['dinheiro'] ?? 0) + liquido - usa;
      continue;
    }
    // No livro novo, o bem e o financiamento ganham ids da abertura: com os da vida anterior (bem102, ctr102), uma
    // entrada 102 da vida nova compraria outro bem por cima deste, ou reusaria o id de um contrato já quitado.
    const idBem = idLivre(e, `bem${abertura.id}`);
    const copia = recausar(structuredClone({ ...b, id: idBem }), abertura.id);
    delete copia.q['moradia'];
    const cidadeAntiga = antiga.entidades['lugar']?.nome;
    if (!copia.t['cidade'] && cidadeAntiga && cidadeAntiga !== e.entidades['lugar']?.nome) copia.t['cidade'] = cidadeAntiga;
    copia.n['economia'] = 0;
    e.entidades[idBem] = copia;
    // O financiamento vem junto com o imóvel: o herdeiro continua pagando as parcelas ao banco. A abertura anota de qual
    // imóvel ele é (o livro novo não tem a compra), para a conferência das dívidas (contas.ts).
    const financiamento = financiamentoDe(antiga, b.id);
    if (financiamento) {
      const idCtr = idLivre(e, `ctr${abertura.id}`);
      const herdado = recausar(structuredClone({ ...financiamento, id: idCtr }), abertura.id);
      herdado.t['garantia'] = idBem;
      // A dívida, no livro novo, vem da herança.
      herdado.t['origem'] = String(abertura.id);
      e.entidades[idCtr] = herdado;
      daAbertura.push({ c: `${idCtr}.garantia`, t: idBem });
    }
    const def = defDoBem(c, b);
    if (def) eu.q[def.marca] = { v: 1, ano: e.ano, idade, causa: abertura.id };
    if (copia.q['alugado']) eu.q['senhorio'] = { v: 1, ano: e.ano, idade, causa: abertura.id };
  }
  // Os títulos do Tesouro passam a quem herda, com a parte que a partilha deixou: vencem na vida nova, e a herança é a
  // causa (o livro novo não tem a compra).
  for (const tit of titulosDe(antiga)) {
    const valor = (tit.n['valor'] ?? 0) * espolio.titulos;
    if (valor < 1) continue;
    const idTit = idLivre(e, `tit${abertura.id}`);
    const copia = recausar(structuredClone({ ...tit, id: idTit }), abertura.id);
    copia.n['valor'] = valor;
    copia.t['origem'] = String(abertura.id);
    e.entidades[idTit] = copia;
  }
  // A ilha que quem morreu fundou passa a quem herda, com a forma da coroa dela; quem era soberano deixa a coroa da ilha.
  const ilha = antiga.entidades['ilha'];
  if (ilha) {
    e.entidades['ilha'] = recausar(structuredClone(ilha), abertura.id);
    eu.q['micronacao'] = { v: 1, ano: e.ano, idade, causa: abertura.id };
    if (velho.q['pais_reconhecido']) eu.q['pais_reconhecido'] = { v: 1, ano: e.ano, idade, causa: abertura.id };
  }
  // A coroa, o Regime e a ilha passam a quem continua a história, seja quem for (sucessao.ts): a resposta fica agendada
  // para o primeiro ano, ou para os 18. Quem morreu fica com a coroa no lugar que ocupa na família nova (o pai, a mãe).
  const sucessao = herdarACoroa(e, velho, abertura.id);
  const reinava = velho.q['monarca'] ? 'monarca' : velho.q['ditador'] ? 'ditador' : null;
  const morto = reinava ? e.entidades[novosPais ? filho.parentesco : slotVelho] : undefined;
  if (reinava && morto && morto.vivo === false) morto.q[reinava] = { v: 1, ano: e.ano, idade, causa: abertura.id };
  // A imagem pública começa no meio (quem nasce também): sem ela, o primeiro ano a levava para perto de zero.
  eu.n['popularidade'] = 50;
  eu.n['nome_no_oficio'] = 50;
  eu.n['notas'] = 50;

  // ---- o que a história lembra
  const reg: Mudanca[] = [];
  if (espolio.deixou >= 1) ganhar(e, reg, 'eu', 'herdou', abertura.id);
  e.entidades['eu']!.q['dinastia'] = { v: geracao, ano: e.ano, idade, causa: abertura.id };
  if (idade >= 22) ganhar(e, reg, 'eu', 'independente', abertura.id);
  if (idade >= 23 && (classe >= 3 || (eu.n['inteligencia'] ?? 0) >= 60)) {
    ganhar(e, reg, 'eu', 'formado', abertura.id);
    // O diploma é de quando a pessoa tinha vinte e poucos anos, e não do dia da herança.
    const comQuantos = Math.min(idade, 22 + inteiro(e.rng, 0, 4));
    Object.assign(eu.q['formado']!, { ano: e.ano - (idade - comQuantos), idade: comQuantos });
    eu.n['notas'] = Math.round(limitar(normal(e.rng, 45 + ((eu.n['inteligencia'] ?? 55) - 40) * 0.6, 8), 40, 95));
    // Diploma tem curso: sem ele, quem herdava não podia exercer profissão nenhuma das que pedem faculdade.
    if (!eu.t['curso']) definirTexto(e, reg, 'eu', 'curso', velho.t['curso'] || sortear(e.rng, CURSOS));
  }
  if (idade >= 22 && !eu.t['cargo']) {
    // Trabalho é trabalho: a fortuna dos pais abre a porta da profissão, não paga salário de banqueiro a quem não tem banco.
    trabalhoDeQuemHerda(e, c, reg, naFaixa(e, c.mundo.classes[Math.min(classe, CLASSE_DA_PROFISSAO)]!.renda) * 0.7, abertura.id);
    if (idade >= IDADE_APOSENTADORIA) {
      definirNumero(e, reg, 'eu', 'renda', beneficioDe(eu, idade));
      ganhar(e, reg, 'eu', 'aposentado', abertura.id);
    }
  }
  if (velho.q['empreendedor'] || velho.q['socio'] || velho.q['herdeiro_negocio'] || e.entidades['empresa']) ganhar(e, reg, 'eu', 'negocio_familiar', abertura.id);

  const antepassado: Antepassado = {
    nome: `${velho.nome} ${antiga.sobrenome}`,
    genero: velho.genero ?? 'm',
    anoNascimento: antiga.anoNascimento,
    anoMorte: antiga.ano,
    idade: antiga.idade,
    causa: antiga.morte?.causa ?? '',
    patrimonio: Math.round(patrimonioVelho),
    deixou: Math.round(espolio.deixou),
    ...lembradoPor(antiga, c),
  };
  e.dinastia = { geracao, antepassados: [...(antiga.dinastia?.antepassados ?? []), antepassado] };
  // O grupo de um milhão de funcionários não "passa de mil" outra vez porque mudou de dono.
  const marcos = herdadas.length === 0 ? [] : MARCOS_DO_GRUPO.map((m) => m.id).filter((id) => velho.q[id] || antiga.dinastia?.marcos?.includes(id));
  if (marcos.length > 0) e.dinastia.marcos = marcos;
  if (antiga.povo) e.povo = antiga.povo;
  const posses = possesDeAgora(antiga);
  if (posses) e.posses = posses;
  if (antiga.lacunas) e.lacunas = antiga.lacunas;

  const ela = velho.genero === 'f';
  const casados = Boolean(velho.q['casado']);
  const quem = {
    filho: ela ? 'Sua mãe' : 'Seu pai',
    sobrinho: ela ? 'Sua tia' : 'Seu tio',
    amor: casados ? (ela ? 'Sua esposa' : 'Seu marido') : ela ? 'Sua companheira' : 'Seu companheiro',
    amigo: ela ? 'Sua melhor amiga' : 'Seu melhor amigo',
  }[filho.parentesco];
  const doacao = espolio.doacao >= 1 ? `; ${formatarDinheiro(espolio.doacao)} foram para a causa do testamento` : '';
  const metade = doacao ? 'metade do resto' : 'metade de tudo';
  // Para o filho, quem ficou com a metade é o outro pai ou a outra mãe: dizer só o nome deixava a pergunta "quem é?".
  const quemFicou = amor && criou ? `${amor.genero === velho.genero ? (ela ? 'sua outra mãe' : 'seu outro pai') : amor.genero === 'f' ? 'sua mãe' : 'seu pai'}, ${amor.nome}` : amor ? `${amor.nome}, ${velho.q['casado'] ? (amor.genero === 'f' ? 'a esposa' : 'o marido') : amor.genero === 'f' ? 'a companheira' : 'o companheiro'} del${ela ? 'a' : 'e'}` : '';
  const sozinho = irmaosVivos[0];
  const comIrmaos =
    espolio.doIrmaos < 1 || !sozinho
      ? ''
      : irmaosVivos.length === 1
        ? `; ${sozinho.genero === 'f' ? 'sua irmã' : 'seu irmão'}, ${sozinho.nome}, ficou com ${formatarDinheiro(espolio.doIrmaos)}`
        : `; seus ${irmaosVivos.length} irmãos ficaram com ${formatarDinheiro(espolio.doIrmaos)}`;
  const conjuge = `${doacao}${espolio.doConjuge >= 1 && amor ? `; ${metade} ficou com ${quemFicou}` : ''}${comIrmaos}`;
  // Sem filhos, quem herda é quem estava no testamento.
  const testamento = filho.parentesco === 'filho' ? '' : 'em testamento ';
  const grupo = empresasDe(e);
  const herdada = grupo[0];
  const fatia = herdada?.n['participacao'] ?? 0;
  // A parte de quem herda na empresa mais alta do grupo: com menos da metade, "suas" seria mentira (acordo.ts).
  const daCabeca = Math.min(1, ...grupo.filter((x) => donaDe(x) === 'eu').map((x) => x.n['participacao'] ?? 1));
  // A empresa que dependia de quem morreu sentiu a falta (a entrada está na vida anterior, com a morte como causa).
  const sentiu = herdada && antiga.historico.some((h) => h.ref === 'empresa:sem_dono') ? Math.round(PERDA_SEM_DONO * (herdada.n['dependencia'] ?? 0)) : 0;
  const perda = sentiu >= 1 ? `perdeu ${sentiu}% do valor com a morte de ${velho.nome}` : '';
  const naEmpresa = !herdada
    ? ''
    : grupo.length > 1
      ? ` (${formatarDinheiro(parteNasEmpresas(e))} disso em ${grupo.length} empresas${daCabeca <= 0.5 ? `, em que você ficou com ${Math.round(daCabeca * 100)}%` : ', que agora são suas'}${perda ? `; ${aEmpresa(herdada)} ${perda}` : ''})`
      : fatia >= 0.995
        ? ` (${formatarDinheiro(parteNaEmpresa(e))} disso ${aEmpresa(herdada, 'na')}, que agora é ${herdada.genero === 'm' ? 'seu' : 'sua'}${perda ? ` e ${perda}` : ''})`
        : ` (${formatarDinheiro(parteNaEmpresa(e))} disso em ${Math.round(fatia * 100)}% ${aEmpresa(herdada, 'da')}${perda ? `, que ${perda}` : ''})`;
  const heranca =
    espolio.deixou >= 1
      ? `deixou ${testamento}${formatarDinheiro(espolio.deixou)} para você${naEmpresa}, depois do imposto${conjuge}`
      : patrimonioVelho < 0
        ? `deixou dívidas, que morreram com ${velho.genero === 'f' ? 'ela' : 'ele'} no inventário, e nenhum centavo`
        : 'não deixou dinheiro, só lembranças';
  const ultimo = antiga.sobrenome.split(' ').at(-1) ?? antiga.sobrenome;
  const par = e.entidades['amor'];
  const neto = e.entidades['filho'];
  const f = eu.genero === 'f';
  const familia = [
    par && par.vivo !== false ? `${eu.q['casado'] ? (f ? 'casada' : 'casado') : f ? 'junta' : 'junto'} com ${par.nome}` : '',
    neto ? `${f ? 'mãe' : 'pai'} de ${neto.nome}, ${e.ano - neto.nascimento!}` : '',
  ].filter(Boolean);
  const vida = familia.length ? `, ${familia.join(' e ')}` : '';
  // Quem começa aos 24 já trabalha em alguma coisa: sem isso, a promoção a cabo aparecia do nada quinze anos depois.
  const oficio = (eu.n['renda'] ?? 0) > 0 && eu.t['ocupacao'] && !eu.q['aposentado'] ? `, ${eu.t['ocupacao']}` : '';
  // A causa da morte foi escrita na vida anterior; quem era "Enzo" lá é "você" aqui.
  const causa = (antiga.morte?.causa ?? '').replace(new RegExp(`\\b${filho.nome}\\b`, 'g'), 'você');
  const fecho =
    filho.parentesco === 'amigo'
      ? `A fortuna dos ${ultimo} agora tem outro sobrenome: o seu.`
      : filho.parentesco === 'amor'
        ? `A história da família ${ultimo} continua com você.`
        : `Geração ${geracao} da família ${ultimo}.`;
  // O sonho que passou adiante (bloco S3): quem recebeu o sonho de quem veio antes começa a vida com ele de pé.
  // O que o filho recebeu em vida (contar o sonho a quem vem depois); senão, o sonho que quem morreu ainda tinha de pé.
  const sonhoHerdado = c.mundo.projetos.find((p) => p.sonho && p.id === (comoPersonagem?.t['sonho'] || sonhoDePe(antiga, c)));
  if (sonhoHerdado) {
    ganhar(e, daAbertura, 'eu', qualidadeDoProjeto(sonhoHerdado.id), abertura.id);
    // A pasta do sonho: no primeiro ano, quem herdou acha as anotações de quem veio antes (uma cena, não uma linha).
    e.agenda.push({ evento: PASTA_DO_SONHO, ano: e.ano, origem: abertura.id });
  }
  // O domingo que virou tradição não era só de quem morreu (domingo.ts): quem vinha continua com ele.
  const domingo = domingoQueFica(antiga, comoPersonagem);
  if (domingo) {
    definirTexto(e, daAbertura, 'eu', 'domingo', domingo);
    for (const q of ['guarda_o_domingo', 'domingo_tradicao']) ganhar(e, daAbertura, 'eu', q, abertura.id);
  }
  const herdouSonho = `${sonhoHerdado ? ` E deixou um sonho para você terminar: ${sonhoHerdado.objetivo}.` : ''}${domingo ? ' Os domingos continuam guardados: a lista de quem traz o quê está com você.' : ''}`;
  const memoria = lembranca && neto ? ` Ficou na família ${lembranca.objeto} da infância de ${neto.nome}.` : '';
  abertura.texto = `Você é ${eu.nome} ${e.sobrenome}, ${idade === 1 ? '1 ano' : `${idade} anos`}${oficio}${vida}. ${quem}, ${velho.nome}, morreu ${causa}. ${capitalizar(heranca)}.${memoria}${herdouSonho}${ondeMora ? ` ${ondeMora}` : ''} ${fecho}${sucessao ? ` ${sucessao}` : ''}`;
  if (partilhaDoImperio) {
    const p = partilhaDoImperio;
    const com = p.com.length <= 1 ? (p.com[0] ?? 'os outros') : `${p.com.slice(0, -1).join(', ')} e ${p.com.at(-1)}`;
    abertura.texto += ` O império foi repartido em ${p.partes} partes, porque ninguém foi nomeado para ficar com tudo: ${p.foram === 1 ? '1 país ficou' : `${p.foram} países ficaram`} com ${com}, e ${p.ficaram === 1 ? '1 ficou' : `${p.ficaram} ficaram`} com você.`;
  }
  abertura.resumo = espolio.deixou >= 1 ? `herdou ${formatarDinheiro(espolio.deixou)} da família` : 'começou sem herança';
  // Quem está na vida nova ganha número e ocupação desde o começo dela (a identidade de pessoas).
  // Na vida nova, cada pessoa ganha número de novo (o livro antigo ficou para trás, e com ele quem ocupou cada papel).
  // O par e o filho que a montagem criou já tinham ocupado o papel com o número antigo: esse registro sai junto.
  for (const en of Object.values(e.entidades)) delete en.pessoa;
  delete e.ocupacoes;
  registrarPessoas(e, 0);
  lancar(e, abertura, daAbertura);
  // Quem morreu era de quem herda: o velório é a primeira cena da vida nova, com a abertura de causa (I-384).
  const papelDeQuemMorreu = filho.parentesco === 'amor' || filho.parentesco === 'amigo' ? filho.parentesco : novosPais ? null : slotVelho;
  const quemMorreu = papelDeQuemMorreu && e.entidades[papelDeQuemMorreu];
  if (papelDeQuemMorreu && quemMorreu) agendarLuto(e, c, papelDeQuemMorreu, quemMorreu, abertura.id);
  // A influência começa onde a vida nova está (patrimônio, bens, linhagem), não do zero.
  eu.n['influencia'] = Math.round(influenciaAlvo(e, c));
  // As contas do país continuam as da vida de antes (moeda.ts): o que mudou de mãos na herança sai do mercado ou entra nele, e a soma dá zero.
  abrirContas(e, undefined, antiga);
  // O lugar no país com o que veio da herança (lugar.ts).
  lugarAoNascer(e, c, true);
  return e;
}

/** A cópia de uma entidade (só dados): pelo JSON, que lê através de quem a observa (o gravador das etapas, nos testes). */
function copiaDe<T>(x: T): T {
  return JSON.parse(JSON.stringify(x)) as T;
}


/**
 * O ciclo da vida: nascer → (ficha do ano) → +1 ano → regras (economia,
 * empresa, corpo, trabalho) → personagens agem → o diretor escolhe →
 * escolha → efeitos. Funções puras sobre o estado
 * (mutam o objeto recebido; a interface clona antes).
 */
import { anoDaTerra, corpoNaEpidemia } from './gaia.ts';
import { moraFora } from './fora.ts';
import { anoDeLa } from './la-fora.ts';
import { linhaDosBicos, regraDoPadrao, regraDoTrabalho } from './trabalho.ts';
import { abrirSetores, anoDosSetores } from './negocio.ts';
import { abrirContas, anoDaMoeda } from './moeda.ts';
import { AMIGOS, ATRIBUTOS, FILHOS, IRMAOS, type Ativo } from './constantes.ts';
import { mercadoDaDupla } from './valor.ts';
import { parteNasEmpresas, parteQueCabe, patrimonioTotal } from './campos.ts';
import { atende } from './condicoes.ts';
import type { Conteudo } from './conteudo.ts';
import { contexto } from './contexto.ts';
import { escolherDoAno, type Candidato } from './diretor.ts';
import { mercadoDoAno } from './carteira.ts';
import { anoDoPais, bolsoDoPais, escolaPublica, fatorDaSaudePublica, paisInicial, riscoDeViolencia, type Momento } from './pais.ts';
import { economiaDoAno, padraoDe, type Ano as AnoEconomico } from './economia.ts';
import { anoDoExterior, exteriorInicial, type Exterior } from './diplomacia.ts';
import { anoDasFrentes } from './frente-operar.ts';
import { anoDaPena, anoDoRastro } from './dike.ts';
import { anoDaCrenca, noticiaDaCrenca } from './doxa.ts';
import { doTempo, falarComoNaEpoca, jaExiste } from './tempo.ts';
import { anoDoSaber, corpoNaEra } from './eras.ts';
import { fatorDaVidaLonga } from './frentes.ts';
import { anoDosHorizontes } from './horizontes.ts';
import { acordoDaFamilia } from './acordo.ts';
import { regraDaEmpresa } from './empresa.ts';
import { confortoDosBens, regraDosBens } from './bens.ts';
import { regraDasDividas } from './dividas.ts';
import { anoDosCompromissos } from './compromissos.ts';
import { osVotosDaDiretora } from './controle.ts';
import { anoDosRecursos } from './recursos.ts';
import { anoDasPromissorias } from './promissorias.ts';
import { anoDosProjetos } from './projetos.ts';
import { anoDosSegredos } from './segredos.ts';
import { anoDasVersoes } from './versoes.ts';
import { anoDaCasa } from './portas.ts';
import { anoDoDomingo } from './domingo.ts';
import { anoDaGestora } from './gestora.ts';
import { regraDoTesouro } from './tesouro.ts';
import { regraDaCoroa } from './coroa.ts';
import { regraDaPesquisa } from './pesquisa.ts';
import { regraDaGuerra } from './guerra.ts';
import { regraDaCarreira } from './carreira.ts';
import { anoDosConflitos } from './eris.ts';
import { anoDosPovos, povoNoHumor } from './ethnos.ts';
import { anoDoEco } from './eco.ts';
import { anoDaImitacao } from './mimesis.ts';
import { anoDaFaculdade } from './faculdade.ts';
import { regraDoPoder } from './poder.ts';
import { IDADE_DO_NOTICIARIO } from './regras.ts';
import { personagensAgem, regraDaCasa, regraDoAmor, regraDoFundo, regrasDosPersonagens } from './familia.ts';
import { ganhar, lancar, perder, somar } from './livro.ts';
import { morrer } from './morte.ts';
import { anoDoLugar, anoDosGrandes, lugarAoNascer, marcosDoGrupo } from './lugar.ts';
import { ETAPAS_DO_ANO, type IdEtapa } from './manifesto.ts';
import { gerarOrigem, limparNome, type EscolhaOrigem } from './origem.ts';
import { novaEntidade, registrarPessoas } from './pessoas.ts';
import {
  FELICIDADE_BASE,
  FELICIDADE_DO_PADRAO,
  IDADE_MAXIMA,
  PATRIMONIO_CONFORTO,
  CONFORTO_FELICIDADE,
  PESO_CONFORTO_BENS,
  PESO_VINCULO_FELICIDADE,
  TETO_VINCULO_FELICIDADE,
  APERTO_NO_CORPO,
  CENAS_DO_APERTO,
  CLASSE_QUE_SUSTENTA,
  IDADE_SEM_A_CASA,
  CHANCE_DA_CENA_DO_APERTO,
  CASA_SEM_TRABALHO,
  FOME_NO_CORPO,
  LINHA_DA_POBREZA,
  PESO_DA_CASA_NO_CORPO,
  PRIVACAO_FELICIDADE,
  RESERVA_DO_APERTO,
  RETORNO_FELICIDADE,
  ROTINA,
  derivaAparencia,
  derivaInteligencia,
  derivaSaude,
  dividaPesada,
  riscoDeMorte,
} from './regras.ts';
import { aleatorio, comRamo, criarRng, normal, sortear, sortearIndice } from './rng.ts';
import { aplicarStorylet, apresentarStorylet, atoresPossiveis, elegivel, instanciaDe } from './storylets.ts';
import { renderizar } from './texto.ts';
import { type Entidade, VERSAO_ESTADO, type EstadoVida, type Genero, type MemoriaJogador, type Mudanca } from './tipos.ts';

export { escolher, chanceDeSucesso } from './storylets.ts';
export { agir, acoesDisponiveis } from './acoes.ts';
export { morrer } from './morte.ts';

/** Quantas linhas recentes não podem voltar. */
const MEMORIA_LINHAS = 15;
/** Quem está perto pesa na felicidade de base (vínculo médio). */
const PERTO = ['mae', 'pai', 'avo', ...AMIGOS, 'amor', ...FILHOS] as const;

export interface OpcoesNascimento {
  semente: number;
  /** Ano de nascimento (a interface usa o ano atual). */
  ano: number;
  /** Classe e tipo de família escolhidos (opcional: sem isso, sorteia). */
  origem?: EscolhaOrigem;
}

// ---------------------------------------------------------------- nascimento

/** Os textos de nascimento que a origem permite; os de uma linhagem (que pedem a qualidade dela) passam na frente. */
function textosDeNascimento(e: EstadoVida, c: Conteudo): Conteudo['mundo']['nascimento'] {
  const possiveis = c.mundo.nascimento.filter((n) => atende(n.se, e));
  const proprios = possiveis.filter((n) => (n.se?.marcas?.length ?? 0) > 0);
  return proprios.length > 0 ? proprios : possiveis;
}

/** Quem já estava sem trabalho quando você nasceu: sem isso, a volta ao serviço contradizia a primeira linha da vida. */
function semServicoAoNascer(e: EstadoVida): string {
  const quem = (['mae', 'pai'] as const).map((id) => e.entidades[id]).filter((x) => x?.vivo && x.q['desempregado'] && !x.q['ausente'] && x.t['ocupacao']);
  if (quem.length === 0) return '';
  return quem.length === 2 ? ' Naquele mês, os dois estavam sem serviço.' : ` Naquele mês, ${quem[0]!.nome} estava sem serviço.`;
}

/** Os irmãos que já estavam em casa, e o gêmeo: sem isso, o mais velho aparecia aos nove anos, já de cama (I-573). */
function quemJaEstava(e: EstadoVida): string {
  const irmaos = IRMAOS.map((id) => e.entidades[id]).filter((x): x is Entidade => Boolean(x) && x!.vivo !== false);
  const gemeo = irmaos.find((x) => x.q['gemeo']);
  const velhos = irmaos.filter((x) => x !== gemeo);
  const um = velhos[0];
  const anos = um ? e.ano - (um.nascimento ?? e.ano) : 0;
  const daCasa = !um ? '' : velhos.length > 1 ? ` Já estavam na fila do banheiro: ${velhos.slice(0, -1).map((x) => x.nome).join(', ')} e ${velhos.at(-1)!.nome}.` : ` ${um.nome}, de ${anos} ${anos === 1 ? 'ano' : 'anos'}, virou ${um.genero === 'f' ? 'a irmã mais velha' : 'o irmão mais velho'}.`;
  return daCasa + (gemeo ? ` Minutos depois, veio ${gemeo.nome}: vocês são ${gemeo.genero === 'f' && e.entidades['eu']!.genero === 'f' ? 'gêmeas' : 'gêmeos'}.` : '');
}

/** Dois sobrenomes diferentes: "Nicolas Cavalcanti Cavalcanti" saía de um sorteio que não olhava para o outro (I-511). */
function doisSobrenomes(um: string, outro: string, todos: readonly string[]): string {
  return `${um} ${outro !== um || todos.length < 2 ? outro : todos[(todos.indexOf(um) + 1) % todos.length]!}`;
}

export function nascer(deHoje: Conteudo, op: OpcoesNascimento): EstadoVida {
  const c = doTempo(deHoje, op.ano);
  const rng = criarRng(op.semente);
  const escolha = op.origem;
  const genero: Genero = escolha?.genero === 'f' || escolha?.genero === 'm' ? escolha.genero : aleatorio(rng) < 0.5 ? 'f' : 'm';
  const e: EstadoVida = {
    versao: VERSAO_ESTADO,
    semente: op.semente,
    rng,
    sobrenome: '',
    anoNascimento: op.ano,
    idade: 0,
    ano: op.ano,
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
  const nome = limparNome(escolha?.nome) || sortear(rng, c.mundo.nomes[genero]);
  e.entidades['eu'] = novaEntidade({ id: 'eu', tipo: 'pessoa', nome, genero, nascimento: op.ano, vivo: true });
  e.sobrenome = limparNome(escolha?.sobrenome) || doisSobrenomes(sortear(rng, c.mundo.sobrenomes), sortear(rng, c.mundo.sobrenomes), c.mundo.sobrenomes);
  gerarOrigem(e, c, op.origem);
  paisInicial(e, c);
  exteriorInicial(e, c);
  // Cada pessoa do nascimento ganha número e ocupação desde a primeira entrada (a identidade de pessoas).
  registrarPessoas(e, 0);
  e.historico.push({
    id: 0,
    idade: 0,
    ano: op.ano,
    tipo: 'nascimento',
    causa: 'nascimento',
    texto: renderizar(sortear(rng, textosDeNascimento(e, c)).texto, contexto(e)) + semServicoAoNascer(e) + quemJaEstava(e),
  });
  // As contas do país (moeda.ts): o dinheiro da família sai do que circula, e a soma de tudo dá zero.
  abrirContas(e);
  // Os mercados de cada setor (negocio.ts): cada um começa perto do equilíbrio.
  abrirSetores(e, c);
  // O lugar no país (lugar.ts): onde a família está na riqueza do país, a primeira linha sobre isso na vida.
  lugarAoNascer(e, c);
  return e;
}

// ---------------------------------------------------------------- +1 ano

/** Felicidade de base: o ponto para onde ela volta, pelo traço, pelo padrão de vida e pelo vínculo com quem está perto. */
/** Nunca arriscar também custa: a vida em que nada pode dar errado vai perdendo a graça, devagar e com teto. */
export const rotinaNoHumor = (e: EstadoVida): number => Math.min(ROTINA.teto, Math.max(0, (e.entidades['eu']!.n['sem_arriscar'] ?? 0) - ROTINA.folga) * ROTINA.porAno);

export function felicidadeDeBase(e: EstadoVida, c: Conteudo): number {
  const eu = e.entidades['eu']!;
  const traco = c.tracosJogador.get(eu.t['traco'] ?? '');
  const vinculos = PERTO.map((p) => e.entidades[p]).filter((x) => x && x.vivo !== false && !x.q['ausente']).map((x) => x!.n['vinculo'] ?? 50);
  const media = vinculos.length > 0 ? vinculos.reduce((s, v) => s + v, 0) / vinculos.length : 30;
  // O padrão de vida só pesa para quem já se sustenta (antes dos 18, a família decide).
  const padrao = e.idade >= 18 ? FELICIDADE_DO_PADRAO[padraoDe(e)] : 0;
  // A casa onde mora, o carro, o iate: os bens de quem joga deixam a vida mais confortável (com teto).
  const bens = PESO_CONFORTO_BENS * confortoDosBens(e, c);
  return FELICIDADE_BASE + (traco?.base ?? 0) + padrao + bens + povoNoHumor(e) - rotinaNoHumor(e) + (Math.min(media, TETO_VINCULO_FELICIDADE) - 50) * PESO_VINCULO_FELICIDADE;
}

/** Até onde o corpo cresce na casa em que se cresceu. O posto de saúde que funciona encolhe a diferença da casa pobre. */
export function alvoDoCorpo(e: EstadoVida, c: Conteudo): number {
  const eu = e.entidades['eu']!;
  let casa = (c.mundo.classes[eu.n['classe_origem'] ?? 2]?.saude ?? 0) * PESO_DA_CASA_NO_CORPO;
  const semTrabalho = (['mae', 'pai'] as const).some((id) => e.entidades[id]?.vivo !== false && e.entidades[id]?.q['desempregado']);
  if (e.idade < 18 && semTrabalho && (eu.n['classe_origem'] ?? 2) <= 2) casa -= CASA_SEM_TRABALHO;
  return 85 + (casa < 0 ? casa * fatorDaSaudePublica(e) : casa);
}

/** O que a falta de dinheiro cobra do corpo de quem já se sustenta, no ano (a fome cobra mais que o aperto). */
export function pobrezaNoCorpo(e: EstadoVida): number {
  const eu = e.entidades['eu']!;
  if (e.idade < 18) return 0;
  if (eu.q['privacao']) return FOME_NO_CORPO;
  // Quem ainda vive da casa dos pais só passa aperto se a casa passa: sem salário aos 19, o filho de quem tem não é pobre.
  if (e.idade < IDADE_SEM_A_CASA && (eu.n['classe_origem'] ?? 0) >= CLASSE_QUE_SUSTENTA) return 0;
  return (eu.n['renda'] ?? 0) < LINHA_DA_POBREZA && patrimonioTotal(e) < RESERVA_DO_APERTO ? APERTO_NO_CORPO * fatorDaSaudePublica(e) : 0;
}

/**
 * O aperto não espera vez entre o namoro e a faculdade: o ano pobre pode marcar uma das cenas dele (78-pobreza.json),
 * com o próprio ano de causa, uma de cada vez e cada uma uma vez só.
 */
function cenaDoAperto(e: EstadoVida, c: Conteudo, origem: number): void {
  if (origem < 0 || pobrezaNoCorpo(e) <= 0 || e.agenda.some((a) => CENAS_DO_APERTO.includes(a.evento)) || aleatorio(e.rng) >= CHANCE_DA_CENA_DO_APERTO) return;
  for (const id of CENAS_DO_APERTO) {
    const s = c.porId.get(id);
    if (!s) continue;
    const ator = atoresPossiveis(s, e).find((a) => elegivel(s, e, a));
    if ((s.ator && !ator) || !elegivel(s, e, ator) || e.vistos[instanciaDe(s, ator)]) continue;
    e.agenda.push({ evento: id, ano: e.ano, origem, ...(ator ? { ator } : {}) });
    return;
  }
}

function envelhecer(e: EstadoVida, c: Conteudo, reg: Mudanca[]): void {
  const eu = e.entidades['eu']!;
  const a = eu.n;
  const r = e.rng;
  somar(e, reg, 'eu', 'saude', derivaSaude(e.idade, a['saude'] ?? 70, e.idade < 25 ? alvoDoCorpo(e, c) : 85) + normal(r, 0, 1.2), 'idade');
  if (e.idade >= 18) somar(e, reg, 'eu', 'sem_arriscar', 1, 'rotina');
  const pobreza = pobrezaNoCorpo(e);
  if (pobreza > 0) somar(e, reg, 'eu', 'saude', -pobreza, 'pobreza');
  somar(e, reg, 'eu', 'felicidade', (felicidadeDeBase(e, c) - (a['felicidade'] ?? 60)) * RETORNO_FELICIDADE + normal(r, 0, e.idade < 18 ? 1 : 2.5), 'humor');
  somar(e, reg, 'eu', 'inteligencia', derivaInteligencia(e.idade), 'idade');
  // A escola pública que o país mantém (dos 6 aos 17, para quem não está na particular).
  const escola = escolaPublica(e);
  if (escola !== 0) somar(e, reg, 'eu', 'inteligencia', escola, 'escola');
  somar(e, reg, 'eu', 'aparencia', derivaAparencia(e.idade) + normal(r, 0, 0.8), 'idade');
  for (const m of Object.keys(eu.q)) {
    const porAno = c.marcas[m]?.porAno;
    if (!porAno) continue;
    for (const at of ATRIBUTOS) if (porAno[at]) somar(e, reg, 'eu', at, porAno[at]!, 'qualidades');
  }
  if (e.idade >= 18) {
    if ((a['divida'] ?? 0) > dividaPesada(a['renda'] ?? 0)) {
      somar(e, reg, 'eu', 'felicidade', -1.5, 'economia');
      somar(e, reg, 'eu', 'saude', -0.3, 'economia');
    }
    if (patrimonioTotal(e) > PATRIMONIO_CONFORTO) somar(e, reg, 'eu', 'felicidade', CONFORTO_FELICIDADE, 'economia');
  }
}

/**
 * A chance de morrer no ano: a do corpo (que a saúde pública alivia ou agrava para quem depende dela; com saúde
 * zero, nada salva) e a da violência do país.
 */
export function chanceDeMorrer(e: EstadoVida): { corpo: number; violencia: number } {
  const risco = riscoDeMorte(e.idade, e.entidades['eu']!.n['saude'] ?? 0);
  // O que a pesquisa da vida longa já entregou (com a saúde zerada, nada salva).
  const corpo = risco >= 1 ? 1 : risco * fatorDaVidaLonga(e) * corpoNaEra(e) * corpoNaEpidemia(e);
  return { corpo: corpo >= 1 ? 1 : Math.min(1, corpo * fatorDaSaudePublica(e)), violencia: riscoDeViolencia(e) };
}

/** O que as etapas do ano passam umas às outras (vida.ts › ETAPAS; a ordem e o que cada uma lê e escreve estão em manifesto.ts › ETAPAS_DO_ANO). */
interface Ano {
  e: EstadoVida;
  c: Conteudo;
  memoria: MemoriaJogador | undefined;
  /** As regras miúdas do ano: vão para uma entrada invisível do livro (a etapa `regras`). */
  reg: Mudanca[];
  /** Onde o livro deste ano começa. */
  inicio: number;
  idRegras: number;
  exterior?: Exterior;
  fase?: Momento;
  mercado?: Record<Ativo, number>;
  economia?: AnoEconomico;
  fracaoInicio?: number;
  livreParaADupla?: number | undefined;
  variacaoEmpresarial?: number;
  dePersonagens: Candidato[];
  /** O ano terminou: a vida acabou ou o storylet do ano já aconteceu. */
  fim: boolean;
}

/** As etapas do ano. A ordem é a de manifesto.ts › ETAPAS_DO_ANO, e o teste confere que nenhuma lê ou escreve o que não declarou. */
const ETAPAS: Record<IdEtapa, (x: Ano) => void> = {
  // O mundo lá fora e o país primeiro: quem governa, as estatísticas, o dólar e a fase valem para a economia, os empregos e os storylets do ano.
  exterior: (x) => {
    x.exterior = anoDoExterior(x.e, x.c, x.reg);
  },
  // A defesa: o armamento encomendado chega, e a guerra começa, segue ou acaba (guerra.ts); o país do ano já a sente.
  guerra: (x) => regraDaGuerra(x.e, x.c),
  pais: (x) => {
    x.fase = anoDoPais(x.e, x.c, x.reg, x.exterior);
    anoDeLa(x.e, x.c, x.reg);
    x.idRegras = x.e.proximoId++;
  },
  // O dinheiro do ano (moeda.ts): a inflação que vai para quem emitiu, o caixa do governo, o câmbio, o crédito e a emissão.
  moeda: (x) => anoDaMoeda(x.e, x.reg),
  // Os mercados de cada setor (negocio.ts): a teia de aranha da oferta e do preço.
  // A terra de cada região (gaia.ts) vem antes: a seca e a safra mexem na oferta do campo.
  setores: (x) => {
    anoDaTerra(x.e, x.c, x.reg);
    anoDosSetores(x.e, x.c, x.reg);
  },
  // A pesquisa: a tecnologia do país vira descoberta (a cura, o satélite, a patente) ou fuga de cérebros (pesquisa.ts).
  pesquisa: (x) => {
    regraDaPesquisa(x.e, x.c);
    anoDoSaber(x.e, x.c, x.reg);
    anoDaCrenca(x.e, x.reg);
    noticiaDaCrenca(x.e, x.c);
  },
  mercado: (x) => {
    x.mercado = mercadoDoAno(x.e, x.c, x.fase!.id, x.reg, x.fase!.cambio);
  },
  economia: (x) => {
    // A carteira pessoal e todas as empresas disputam o mesmo limite.
    if (x.e.entidades.eu!.t.tesouraria_v === 'sim') x.fracaoInicio = parteQueCabe(x.e);
    x.livreParaADupla = mercadoDaDupla(x.e);
    x.economia = economiaDoAno(x.e, x.reg, bolsoDoPais(x.e, x.c), x.mercado);
  },
  empresa: (x) => {
    // O valor da participação deve ficar no ano em que foi medido.
    // Multiplicar a alta passada pela participação de hoje reescreve a
    // história a cada fusão e perde as ordens lançadas em atas separadas.
    // Quem herdou menos da metade precisa do voto da família antes de o grupo decidir o ano.
    acordoDaFamilia(x.e);
    const temGrupo=x.e.entidades.empresa?.vivo !== false && !!x.e.entidades.empresa;
    const antes=temGrupo ? parteNasEmpresas(x.e) : 0;
    regraDaEmpresa(x.e, x.c, x.fase!, x.reg, x.mercado, () => anoDosHorizontes(x.e, x.c, x.reg), x.fracaoInicio, x.livreParaADupla);
    anoDosRecursos(x.e, x.c);
    osVotosDaDiretora(x.e);
    if(temGrupo) x.variacaoEmpresarial=parteNasEmpresas(x.e)-antes;
  },
  // As frentes (frente-operar.ts): o bônus, a pesquisa, o mundo, o espaço, o Estado e os planos das pessoas.
  frentes: (x) => anoDasFrentes(x.e, x.c),
  bens: (x) => regraDosBens(x.e, x.c, x.reg),
  // Quem cuida do patrimônio de quem joga (gestora.ts), depois do ano dos bens.
  gestora: (x) => anoDaGestora(x.e, x.c, x.reg),
  // Os títulos do Tesouro: o cupom do ano cai na conta e o que venceu volta (tesouro.ts).
  tesouro: (x) => regraDoTesouro(x.e, x.reg),
  // As dívidas no fim do ano (dividas.ts): a parcela do acordo, o limite, o que caduca e o nome.
  dividas: (x) => regraDasDividas(x.e, x.c, x.reg),
  // Os empréstimos entre pessoas (promissorias.ts): a parcela, o atraso que magoa, a quitação, o calote.
  promissorias: (x) => anoDasPromissorias(x.e, x.c, x.reg),
  // O que quem joga prometeu a alguém: a chave, quem aprende, a noite que se deve (compromissos.ts).
  compromissos: (x) => anoDosCompromissos(x.e, x.c, x.reg),
  privacao: (x) => {
    if (x.economia!.privacao) {
      somar(x.e, x.reg, 'eu', 'felicidade', -PRIVACAO_FELICIDADE, 'economia');
      ganhar(x.e, x.reg, 'eu', 'privacao', x.idRegras, 'economia');
    } else {
      perder(x.e, x.reg, 'eu', 'privacao', 'economia');
    }
  },
  corpo: (x) => {
    envelhecer(x.e, x.c, x.reg);
    cenaDoAperto(x.e, x.c, x.idRegras);
  },
  personagens: (x) => {
    regrasDosPersonagens(x.e, x.c, x.reg, x.fase!, x.idRegras, x.memoria);
    anoDaImitacao(x.e, x.c);
    anoDoEco(x.e, x.c);
    anoDosConflitos(x.e, x.c);
    anoDosPovos(x.e, x.c);
  },
  trabalho: (x) => regraDoTrabalho(x.e, x.c, x.fase!, x.reg),
  carreira: (x) => {
    anoDaFaculdade(x.e, x.c, x.reg);
    regraDaCarreira(x.e, x.c, x.reg);
  },
  poder: (x) => regraDoPoder(x.e, x.c, x.fase!, x.reg),
  // A coroa: a ilha anda e quem tem coroa recebe a dotação da forma escolhida (coroa.ts).
  coroa: (x) => regraDaCoroa(x.e, x.c, x.reg),
  padrao: (x) => {
    regraDoPadrao(x.e, x.c, x.economia!.deficit);
    linhaDosBicos(x.e, x.c, x.economia!.bicos);
  },
  // Os projetos (projetos.ts): a meta alcançada é conquista; o prazo passado, fracasso; com o ano já vivido.
  projetos: (x) => anoDosProjetos(x.e, x.c),
  // Os segredos correm pelos círculos, e o rastro dos crimes chega à justiça (dike.ts).
  segredos: (x) => {
    anoDosSegredos(x.e, x.c);
    anoDasVersoes(x.e, x.c);
    comRamo(x.e, `${x.e.ano}:domingo`, () => anoDoDomingo(x.e, x.c, () => aleatorio(x.e.rng)));
    comRamo(x.e, `${x.e.ano}:casa`, () => anoDaCasa(x.e, x.c, () => aleatorio(x.e.rng)));
    if ((x.e.entidades['eu']!.n['rastro'] ?? 0) > 0) comRamo(x.e, `${x.e.ano}:rastro`, () => anoDoRastro(x.e, x.c, x.reg));
    anoDaPena(x.e, x.c);
  },
  // O lugar no país e os marcos do grupo (lugar.ts): a faixa nova, a volta e a queda, com o porquê.
  lugar: (x) => {
    anoDoLugar(x.e, x.c, x.reg);
    marcosDoGrupo(x.e, x.c);
    anoDosGrandes(x.e, x.c, x.reg);
  },
  // As regras miúdas do ano (economia, idade, vínculos) ficam numa entrada invisível do livro.
  regras: (x) => {
    x.e.somaFelicidade += x.e.entidades['eu']!.n['felicidade'] ?? 0;
    lancar(x.e, { id: x.idRegras, idade: x.e.idade, ano: x.e.ano, tipo: 'regra', causa: 'regra', ref: 'ano', texto: '',
      ...(x.variacaoEmpresarial===undefined ? {} : {variacaoEmpresarial:x.variacaoEmpresarial}) }, x.reg);
  },
  morte: (x) => {
    const chance = chanceDeMorrer(x.e);
    const sorte = aleatorio(x.e.rng);
    if (x.e.idade >= IDADE_MAXIMA || sorte < chance.corpo) morrer(x.e, x.c);
    else if (sorte < chance.corpo + chance.violencia) morrer(x.e, x.c, { categoria: 'violencia', sortear: true });
    x.fim = !x.e.vivo;
  },
  amor: (x) => {
    regraDoAmor(x.e, x.c);
    regraDaCasa(x.e, x.c);
    regraDoFundo(x.e, x.c);
  },
  iniciativas: (x) => {
    x.dePersonagens = personagensAgem(x.e, x.c, x.memoria);
    x.fim = !x.e.vivo;
  },
  diretor: (x) => {
    const { e, c } = x;
    const escolhido = escolherDoAno(e, c, x.memoria, x.dePersonagens);
    if (escolhido?.s.escolhas) {
      apresentarStorylet(e, escolhido.s, escolhido.ator, escolhido.causa, escolhido.causas, escolhido.fonte, c);
      return;
    }
    if (escolhido) {
      aplicarStorylet(e, c, escolhido.s, escolhido.ator, escolhido.causa, { causas: escolhido.causas, ...(escolhido.fonte ? { fonte: escolhido.fonte } : {}) });
      return;
    }
    // A notícia do país não conta o ano de uma criança: escondida da tela, ela deixava o ano em branco.
    const visiveis = e.historico.slice(x.inicio).filter((h) => h.tipo !== 'regra' && !h.calada && !(h.tipo === 'mundo' && e.idade < IDADE_DO_NOTICIARIO));
    if (visiveis.length === 0) registrarLinha(e, c);
  },
};

/**
 * Quem observa as etapas do ano (o teste das declarações, o túnel que mede o custo de cada uma). Não muda nada na vida:
 * só olha antes e depois.
 */
export interface ObservadorDoAno {
  antes?(etapa: IdEtapa, e: EstadoVida, reg: readonly Mudanca[]): void;
  depois?(etapa: IdEtapa, e: EstadoVida, reg: readonly Mudanca[]): void;
  /** Troca o que as etapas passam umas às outras por um embrulho que vê o que a etapa leu e deixou (`ano.fase`…). */
  embrulhar?(etapa: IdEtapa, ano: object): object;
}

let observador: ObservadorDoAno | null = null;

/** Liga (ou desliga, com null) o observador das etapas do ano. */
export function observarOAno(o: ObservadorDoAno | null): void {
  observador = o;
}

/** Um ano: as etapas de manifesto.ts › ETAPAS_DO_ANO, na ordem, até a vida acabar ou o storylet do ano acontecer. */
export function avancarAno(e: EstadoVida, deHoje: Conteudo, memoria?: MemoriaJogador): void {
  const c = doTempo(deHoje, e.ano + 1);
  if (!e.vivo) throw new Error('Esta vida já terminou.');
  if (e.pendente) throw new Error('Há uma escolha esperando resposta.');
  e.idade++;
  e.ano++;
  const x: Ano = { e, c, memoria, reg: [], inicio: e.historico.length, idRegras: -1, dePersonagens: [], fim: false };
  for (const { id } of ETAPAS_DO_ANO) {
    observador?.antes?.(id, e, x.reg);
    comRamo(e, `${e.ano}:${id}`, () => ETAPAS[id](observador?.embrulhar ? (observador.embrulhar(id, x) as Ano) : x));
    observador?.depois?.(id, e, x.reg);
    if (x.fim) break;
  }
  falarComoNaEpoca(e, c, x.inicio);
}

// ---------------------------------------------------------------- anos sem evento

function registrarLinha(e: EstadoVida, c: Conteudo): void {
  const candidatas = c.linhasPorIdade[Math.min(e.idade, IDADE_MAXIMA)] ?? [];
  const pesos = candidatas.map((i) => {
    const l = c.linhas[i]!;
    // Lá fora, só as linhas de lá: as outras são o ano no Brasil.
    return (l.onde === 'fora') === moraFora(e) && !e.linhasRecentes.includes(i) && jaExiste(e, l) && atende(l.condicoes, e) ? (l.peso ?? 1) : 0;
  });
  const sorteada = sortearIndice(e.rng, pesos);
  const i = sorteada >= 0 ? candidatas[sorteada]! : -1;
  let texto = 'Um ano sem novidade nenhuma. Às vezes é bom.';
  if (i >= 0) {
    texto = renderizar(c.linhas[i]!.texto, contexto(e));
    e.linhasRecentes.push(i);
    if (e.linhasRecentes.length > MEMORIA_LINHAS) e.linhasRecentes.shift();
  }
  e.historico.push({
    id: e.proximoId++,
    idade: e.idade,
    ano: e.ano,
    tipo: 'linha',
    causa: 'diretor',
    ref: i >= 0 ? `linha:${i}` : 'linha',
    texto,
  });
}

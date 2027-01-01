/**
 * O que as regras do motor leem e escrevem (o conteúdo declara o resto nos
 * próprios storylets). O validador soma isto aos leitores e escritores do
 * conteúdo para cobrar que todo campo escrito seja lido por pelo menos dois
 * sistemas e mude alguma decisão.
 *
 * Caminhos usam papéis genéricos: "pessoa.x" vale para mãe, pai, avó, amigo,
 * amor, filho, paixão e bicho.
 */
import { PAIS_V, PESSOA_V, TEXTOS_V } from './atlas.ts';
import { ENSAIOS, RAMO_IDS } from './fronteiras.ts';
import { ATIVOS, CONTAS, FILHOS, PARCEIROS, POLITICAS, SETORES, OPOSITORES } from './constantes.ts';

/** Os mercados de cada setor (negocio.ts › anoDosSetores): a oferta e a obra; e o nome, para quem percorre as entidades. */
const MERCADOS = SETORES.flatMap((s) => [`setor_${s}.oferta`, `setor_${s}.obra`]);
const NOMES_DOS_MERCADOS = SETORES.map((s) => `setor_${s}.nome`);
/** O que a terra faz com o lugar de quem joga (gaia.ts). */
const TERRA_AQUI = ['lugar.seca', 'lugar.cheia', 'lugar.safra', 'lugar.epidemia'];
/** As conquistas da influência (influencia.ts): qualidades de quem joga, uma por degrau de cada esfera. */
/** O lugar no país e os marcos do grupo (lugar.ts): a faixa, a mais alta, e as qualidades que vêm uma vez por vida. */
const LUGAR = ['eu.estrato', 'eu.estrato_max', 'eu.teve_dinheiro', 'pais.mais_rico', 'pais.maior_empresa'];
const MARCOS_DO_LUGAR = ['eu.entre_os_mais_ricos', 'eu.o_mais_rico_do_pais', 'eu.grupo_mil', 'eu.grupo_dez_mil', 'eu.grupo_cem_mil', 'eu.grupo_um_milhao', 'eu.milesimo_do_mercado', 'eu.centesimo_do_mercado', 'eu.grupo_la_fora', 'eu.entre_as_maiores', 'eu.a_maior_do_pais'];
const CONQUISTAS_DO_PODER = ['eu.conquista_querida', 'eu.conquista_referencia', 'eu.conquista_portas', 'eu.conquista_voz', 'eu.conquista_reis', 'eu.conquista_trono', 'eu.conquista_mercado', 'eu.conquista_magnata', 'eu.conquista_potencia'];
/** O que as esferas da influência leem (influencia.ts). */
const ESFERAS = ['pessoa.vinculo', 'pessoa.vivo', 'pessoa.ausente', 'eu.fama', 'eu.cargo', 'eu.popularidade', 'eu.lobista', 'eu.principe', 'eu.herdeiro_regime', 'eu.filho_de_politico', 'bem.item', 'empresa.valor', 'empresa.vivo', 'empresa.truste'];

export interface LeituraMotor {
  caminho: string;
  /** Regra que lê. */
  regra: string;
  /** A leitura decide algo (quem age, o que acontece, quanto custa), não só desenha a tela. */
  decide: boolean;
}

const de = (papeis: readonly string[], campo: string): string[] => papeis.map((p) => `${p}.${campo}`);
const PAIS_E_AVO = ['mae', 'pai', 'avo'] as const;
/** Os papéis da rede (a missão Ω): os irmãos, e o ex, o amor que foi embora e continua vivendo. */
/** Quem pode ouvir de quem joga uma história sobre outra pessoa (versoes.ts). */
const OUVINTES = ['colega', 'amor', 'irmao', 'mae', 'pai'] as const;
const DA_REDE = ['irmao', 'ex'] as const;
const DOENTES = ['mae', 'pai', 'avo', 'amigo', 'amor', 'filho', ...DA_REDE] as const;
const TODOS = ['mae', 'pai', 'avo', 'amigo', 'amor', 'filho', 'pet', ...DA_REDE] as const;
/** Quem espera a visita na doença (a falta): o irmão, sim; o ex, não. */
const PROXIMOS = ['mae', 'pai', 'avo', 'amigo', 'amor', 'filho', 'irmao'] as const;
/** Quem trabalha e pode perder o emprego: os pais e os irmãos adultos. */
const TRABALHAM = ['mae', 'pai', 'irmao'] as const;
/**
 * Quem vem com o trabalho de quem joga: o colega e o chefe, e, com a empresa, o dono da concorrente e o gestor (bloco H6)
 * (a relação, a saúde e a morte; nada de casa, dinheiro ou visita).
 */
const DO_TRABALHO = ['colega', 'chefe'] as const;
/** O que o motor escreve na rival e no gestor (bloco H6): o negócio e o setor do dono, a quebra, e a proposta do gestor com a resposta. */
/** A marca de cada bem que acaba pela idade (bens.ts): some com o último da espécie. */
const BENS_QUE_ACABAM = ['eu.carro', 'eu.carro_de_luxo', 'eu.moto', 'eu.helicoptero', 'eu.iate', 'eu.jatinho', 'eu.cavalo'];
const RIVAL_E_GESTOR = ['rival.negocio', 'rival.setor', 'rival.quebrou', 'rival.magoa', 'rival.vinculo', 'rival.confianca', 'gestor.proposta', 'gestor.confianca', 'gestor.magoa'];
/** O bicho não tem vínculo: a alegria dele já está na qualidade de ter um. */
const PESSOAS = [...PROXIMOS, ...DA_REDE] as const;

/**
 * O andamento das histórias que atravessam anos (conexoes.ts, laboratorio.ts): fases, prazos e contas da padaria de Helena, da
 * van das dez e da pesquisa. São o diário do motor, não atributos: o conteúdo lê o desfecho (`pais.rua_v`, `pais.caio_v`).
 */
export const ANDAMENTO_DAS_HISTORIAS = [
  ...[...PAIS_V, 'falhas_h', 'investido_h', 'carta_h', 'habitat_h', 'patentes_v', 'medidas_v', ...['pais', ...PARCEIROS].map((x) => `rede_${x}`), ...ENSAIOS.flatMap((x) => [`estudo_${x.id}`, `ano_${x.id}`])].map((x) => `pais.${x}`),
  ...[...PESSOA_V, ...TEXTOS_V, 'projeto_h', 'relatorio_h', 'diario_h', 'consulta_h', 'ano_guia', 'convite_h', 'inicio_guia', ...RAMO_IDS.map((x) => `plano_${x}`)].map((x) => `eu.${x}`),
  'empresa.receber_v', 'empresa.base_v', 'empresa.fatura', 'empresa.fatura_custo', 'empresa.fatura_ano',
];

export const ESCRITAS_DO_MOTOR: string[] = [
  // O topo (topo.ts): o que cada um dos seis rivais acha de quem joga.
  ...de(OPOSITORES, 'vinculo'),
  ...de(OPOSITORES, 'magoa'),
  ...BENS_QUE_ACABAM,
  // as unidades operacionais (unidades.ts): a sede que a empresa ganha, a obra que fica pronta e a capacidade que muda
  ...['empresa', 'forma', 'cidade', 'capacidade', 'obra', 'porte', 'sede'].map((x) => `unidade.${x}`),
  // as concorrentes de verdade (concorrentes.ts): empresas do motor fora do grupo, como os contratos e as unidades; o
  // conteúdo fala delas pela empresa de quem joga (a força da concorrente, a guerra, a quebra) e pela rival
  'empresaR.*',
  // quem controla a empresa (societario.ts): a participação que sobe quando a dona sai da vida
  'empresa.dona',
  // as contas nacionais (empresa.ts › pesoNoPib): o que o grupo adiciona ao PIB
  'pais.peso_do_grupo',
  // a geração do produto (negocio.ts, I-160): o conselho e a concorrente lançam a nova
  'empresa.lancamento',
  // o sonho que passa adiante (projetos.ts › passarSonho, bloco S3): o filho mais velho vivo o recebe
  ...FILHOS.map((f) => `${f}.sonho`),
  // a rival e o gestor que vêm com a empresa (familia.ts › genteDaEmpresa, diretoria.ts)
  ...RIVAL_E_GESTOR,
  // as conquistas da influência (influencia.ts)
  ...CONQUISTAS_DO_PODER,
  ...LUGAR,
  ...MARCOS_DO_LUGAR,
  // a diretoria com carta branca (governanca.ts, I-178) abre a filial lá fora sozinha
  'empresa.pais',
  // os mercados de cada setor (negocio.ts)
  ...MERCADOS,
  // a concorrência e o banco da empresa (negocio.ts)
  'empresa.divida',
  'empresa.concorrente',
  'empresa.guerra',
  'empresa.concorrente_novo',
  'empresa.concorrente_quebrou',
  // o dinheiro (moeda.ts, bloco $)
  ...CONTAS.map((x) => `${x}.dinheiro`),
  'pais.moeda',
  // economia e idade de quem joga
  'eu.saude',
  'eu.felicidade',
  'eu.inteligencia',
  'eu.aparencia',
  'eu.dinheiro',
  'eu.renda_fixa',
  'eu.acoes',
  'eu.fii',
  'eu.dolar',
  'eu.cripto',
  'eu.divida',
  'eu.privacao',
  'eu.herdou',
  // a relação com cada pessoa: a mágoa passa, a confiança volta, o ano longe conta; a morte deixa remorso ou despedida
  ...de([...PESSOAS, ...DO_TRABALHO], 'magoa'),
  ...de([...PESSOAS, ...DO_TRABALHO], 'confianca'),
  ...de(PESSOAS, 'sem_contato'),
  // quem resolve perdoar volta a falar com você (ambicoes.ts)
  ...de(PROXIMOS, 'rompido'),
  'eu.remorso',
  'eu.despediu',
  // a falta: quem adoeceu e não viu você no ano guarda a falta
  ...de(PROXIMOS, 'nao_apareceu'),
  ...de(PROXIMOS.filter((x) => x !== 'amor'), 'prometeu_visita'),
  // os filhos que quem joga teve (o segundo não apaga o primeiro)
  'eu.filhos',
  // a segunda chance acaba com o namoro (o amor que vira ex de novo, ou que morre)
  'eu.voltou_com_o_ex',
  // a dinastia: quem herda começa com a geração, a família que já tinha e o que a vida dela deixou
  'eu.dinastia',
  'eu.independente',
  'eu.formado',
  'eu.namoro',
  'eu.amor_tardio',
  'eu.casado',
  'eu.pai_mae',
  'eu.viuvo',
  'eu.paquera',
  'pais.inflacao',
  // o mercado do ano (quanto cada classe rendeu) e o perfil que o jogador escolhe
  'pais.ret_renda_fixa',
  'pais.ret_acoes',
  'pais.ret_fii',
  'pais.ret_dolar',
  'pais.ret_cripto',
  'eu.perfil',
  // o padrão de vida que o jogador escolhe na folha Dinheiro
  'eu.padrao',
  // a empresa: a folha Dinheiro abre, aporta, escolhe a retirada e vende; a regra do ano faz ela crescer
  'empresa.setor',
  'empresa.valor',
  'empresa.lucro',
  // o negócio (negocio.ts, bloco H)
  'empresa.caixa',
  'empresa.receita',
  'empresa.impostos',
  'empresa.demanda',
  'empresa.capacidade',
  'empresa.obra',
  'empresa.ocupacao',
  'empresa.qualidade',
  'empresa.marca',
  'empresa.marketing',
  'empresa.pd',
  'empresa.preco',
  'empresa.salario',
  'empresa.exporta',
  'empresa.gestao',
  'empresa.funcionarios',
  'lugar.desemprego',
  'empresa.tracao',
  'empresa.participacao',
  'empresa.retirada',
  'empresa.dependencia',
  'empresa.fundada',
  'eu.vendeu_empresa',
  'eu.empreendedor',
  'eu.socio',
  'eu.herdeiro_negocio',
  // o trabalho de quem joga (salário anda com o setor e o ciclo)
  'eu.renda',
  // carreira escolhida na folha Carreira: profissão, cargo, fama
  'eu.carreira',
  'eu.nivel',
  'eu.nome_no_oficio',
  // a terra (gaia.ts): a marca da região de quem joga vem e vai
  ...TERRA_AQUI,
  // a justiça (dike.ts): o rastro cresce enquanto o crime está quente e se apaga depois da prescrição
  'eu.rastro',
  'eu.notas',
  'eu.ocupacao',
  'eu.setor',
  'eu.servidor',
  // o fim da carreira (atleta, modelo) larga o emprego, e o salário em dólar vai junto
  'eu.salario_em_dolar',
  'eu.fama',
  // poder: influência, eleições, mandato, popularidade; decretos empurram o país
  'eu.influencia',
  'eu.popularidade',
  'eu.cargo',
  'eu.mandato',
  'eu.politico',
  'eu.ex_politico',
  'pais.impulso',
  // bens: morar no que é seu, alugar; a coroa, o Regime e a ilha passam a quem herda (sucessao.ts)
  'eu.casa_propria',
  'eu.senhorio',
  'eu.principe',
  'eu.herdeiro_regime',
  'eu.herdeiro_ilha',
  ...de(['mae', 'pai'], 'monarca'),
  ...de(['mae', 'pai'], 'ditador'),
  // o testamento que o jogador escolhe na folha Família
  'eu.testamento',
  // truste: compras de concorrentes
  'empresa.aquisicoes',
  'empresa.truste',
  // o grupo: a concorrente comprada e a empresa absorvida viram subsidiárias; a bolsa; a fusão; quem sustentava passa o sustento;
  // e a empresa que afunda vem para a mesa de quem joga (troca de lugar com as qualidades que o conteúdo deu a ela)
  'empresa.subsidiarias',
  'empresa.na_bolsa',
  'empresa.fundiu',
  'empresa.sustenta',
  'empresa.conselho',
  'empresa.mural',
  'empresa.incubadora',
  // o ano dos bens: o valor anda com o mercado e o financiamento é pago
  'bem.valor',
  'bem.financiado',
  // quem perde a casa no leilão sai dela: a economia de morar no que é seu volta para o custo de vida
  'bem.moradia',
  'bem.alugado',
  'bem.economia',
  'eu.custo',
  'eu.imovel',
  // e perde a marca do imóvel leiloado (os financiáveis de mundo.json › bens)
  'eu.cobertura',
  'eu.mansao',
  'eu.imovel_comercial',
  // as dívidas como contratos com o banco (contratos.ts, dividas.ts): o saldo, a parcela, o atraso e o nome sujo
  'ctr.saldo',
  'ctr.parcela',
  'ctr.atraso',
  'ctr.modalidade',
  'ctr.credor',
  'ctr.garantia',
  'ctr.origem',
  'eu.nome_sujo',
  // a coroa (coroa.ts): a forma que quem tem coroa escolhe e a ilha que quem joga fundou, que anda todo ano
  'pais.coroa',
  'ilha.coroa',
  'ilha.populacao',
  'ilha.pib',
  // o Tesouro (tesouro.ts): o título que quem joga compra, o cupom, o vencimento, a venda e o calote, que o país registra
  'tit.valor',
  'tit.taxa',
  'tit.vencimento',
  'tit.origem',
  'pais.calote',
  // o empréstimo entre pessoas (promissorias.ts): quem emprestou e quem deve, o saldo, a parcela, o vencimento e o atraso
  'prm.credor',
  'prm.devedor',
  'prm.origem',
  'prm.saldo',
  'prm.parcela',
  'prm.vencimento',
  'prm.atraso',
  // o que quem joga prometeu a alguém (compromissos.ts), a chave da casa e quem aprende a fechá-la
  'cmp.com',
  'cmp.casa',
  'cmp.trato',
  'cmp.origem',
  'cmp.prazo',
  // a ordem que a subsidiária contestou (recursos.ts) e o estoque da oficina de Odete (pares.ts)
  'rec.empresa',
  'rec.valor',
  'rec.prazo',
  ...['modelo', 'numero', 'esquerdos', 'direitos', 'prometidos', 'vendidos', 'trocas'].map((x) => `lote.${x}`),
  'eu.tem_a_chave',
  'eu.vendeu_a_equipe',
  'colega.sabe_fechar',
  // quem ouviu a história errada (versoes.ts); a correção tira
  ...de(OUVINTES, 'guarda_a_versao'),
  'aprendiz.destino',
  'aprendiz.faleceu',
  'aprendiz.vinculo',
  // o país vivo: as estatísticas andam, governos se alternam na eleição e quem governa muda as políticas
  'pais.crescimento',
  'pais.desemprego',
  'pais.juros',
  'pais.divida',
  'pais.pobreza',
  'pais.violencia',
  'pais.saude',
  'pais.educacao',
  'pais.aprovacao',
  'pais.governo',
  ...POLITICAS.map((p) => `pais.pol_${p}`),
  // o Estado pesquisa (pesquisa.ts): o estoque de tecnologia anda com a ciência e a escola, e a descoberta e a fuga mexem nele
  'pais.tecnologia',
  // as épocas (eras.ts): o que já se inventou, somado, e a época que isso abriu
  'pais.saber',
  'pais.crenca',
  'eu.sem_arriscar',
  'pais.epoca',
  // a defesa (guerra.ts): a capacidade anda com a política e a tecnologia, e a entrega dos sistemas soma; a guerra é uma qualidade do país de fora
  'pais.defesa',
  ...de(PARCEIROS, 'guerra'),
  // o mundo lá fora: a economia e a relação de cada país, as crises de lá, as sanções e os acordos, e o dólar
  ...de(PARCEIROS, 'crescimento'),
  ...de(PARCEIROS, 'relacao'),
  ...de(PARCEIROS, 'crise'),
  ...de(PARCEIROS, 'sancao'),
  ...de(PARCEIROS, 'acordo'),
  'pais.cambio',
  // o país em números: o PIB anda com o crescimento, a população com a saúde, a pobreza e o tempo
  'pais.pib',
  'pais.populacao',
  // a renda por pessoa para onde o país vai (etapa 02): anda com a fronteira do mundo
  'pais.renda_potencial',
  // o ciclo econômico (fora do normal, a fase é uma qualidade do país, o nome do crescimento)
  'pais.expansao',
  'pais.recessao',
  'pais.crise',
  // origem
  'eu.classe_origem',
  'eu.irmaos',
  'eu.familia',
  'eu.traco',
  'eu.negocio_familiar',
  'eu.prematuro',
  ...de([...PESSOAS, ...DO_TRABALHO], 'traco'),
  ...de(TRABALHAM, 'ocupacao'),
  ...de(TRABALHAM, 'setor'),
  ...de(['mae', 'pai'], 'dono_do_negocio'),
  'irmao.gemeo',
  'mae.perdeu_crianca',
  'eu.perdeu_crianca',
  'eu.sem_voto',
  'amigo.de_infancia',
  'pai.ausente',
  ...de(['mae', 'pai', 'avo'], 'mora_junto'),
  // o domingo guardado (domingo.ts): quem joga e quem vem
  'eu.domingo',
  'eu.domingo_com_faixa',
  'eu.guarda_o_domingo',
  'eu.domingo_tradicao',
  ...de(['amor', 'filho', 'filho2', 'filho3', 'filho4', 'irmao', 'irmao2', 'irmao3', 'amigo'], 'no_domingo'),
  // o amigo que divide o aluguel (portas.ts)
  'amigo.divide_a_casa',
  ...de(['mae', 'pai', 'avo'], 'por_perto'),
  'pai.voltou',
  'lugar.desemprego',
  'lugar.custo_vida',
  'lugar.regiao',
  // regras anuais dos personagens
  ...de([...TODOS, ...DO_TRABALHO], 'saude'),
  ...de([...PESSOAS, ...DO_TRABALHO], 'vinculo'),
  ...de([...TODOS, ...DO_TRABALHO], 'faleceu'),
  // O dinheiro dos pais e da avó anda todo ano; o de qualquer pessoa vai para os herdeiros quando ela morre.
  ...de(PESSOAS, 'dinheiro'),
  ...de([...PAIS_E_AVO, 'irmao'], 'renda'),
  ...de([...DOENTES, ...DO_TRABALHO], 'doente'),
  ...de(TRABALHAM, 'desempregado'),
  ...de(TRABALHAM, 'aposentado'),
  // a vida dos irmãos ao fundo: o casamento, os filhos (os sobrinhos), a separação e a mudança para longe
  'irmao.casado',
  'irmao.separado',
  'irmao.filhos',
  'irmao.pai_mae',
  // a vida do filho adulto: o casamento e a primeira criança
  'filho.casado',
  'filho.pai_mae',
  ...de(['mae', 'pai', 'avo', 'irmao', 'filho', 'amigo'], 'mora_longe'),
  ...de(['mae', 'pai', 'avo', 'irmao', 'filho', 'amigo'], 'outro_pais'),
  // mudar de cidade (mudanca.ts): o lugar inteiro, de onde se veio e onde cada um ficou
  'lugar.nome',
  'lugar.uf',
  'eu.cidade_natal',
  'eu.casa_em',
  // morar em outro país (fora.ts)
  'eu.mora_fora',
  'eu.ja_morou_fora',
  'eu.cidadania',
  'eu.mudou_de_cidade',
  'eu.longe_da_terra',
  'eu.mudou_sp',
  'eu.independente',
  'eu.mora_com_pais',
  ...de(['mae', 'pai', 'avo', 'irmao', 'filho', 'amigo'], 'cidade'),
];

const ler = (caminhos: string[], regra: string, decide: boolean): LeituraMotor[] => caminhos.map((caminho) => ({ caminho, regra, decide }));

/** Quem joga vota (qualidade voto_<bloco>, da eleição do ano): o motor pesa o voto no resultado. */
export const VOTOS = (governos: readonly { id: string; eleito: boolean }[]): string[] => governos.filter((g) => g.eleito).map((g) => `eu.voto_${g.id}`);

/**
 * As vontades (mundo.json › vontades) que as regras dos personagens leem e tiram da pessoa: realizada pela vida,
 * perdida com a idade, a pressa que vira mágoa, o remorso na morte (familia.ts › vontadesNoAno, pessoas.ts).
 */
export const VONTADES = (vontades: readonly { id: string; papeis: readonly string[] }[]): string[] => vontades.flatMap((v) => v.papeis.map((p) => `${p}.${v.id}`));
/** A qualidade de cada projeto (projetos.ts): em quem joga e, no que é com alguém, na pessoa. */
export const PROJETOS = (projetos: readonly { id: string; com?: readonly string[] | undefined }[]): string[] =>
  projetos.flatMap((p) => [`eu.projeto_${p.id}`, ...(p.com ?? []).map((papel) => `${papel}.projeto_${p.id}`)]);

/**
 * Os segredos (mundo.json › segredos, segredos.ts): quem sabe (`sabe_<id>`, em quem fala dos círculos) e de quem é
 * escondido (`escondido_<id>`, nos papéis do alvo). O motor escreve as duas (quem ficou sabendo, o segredo que acabou) e
 * lê (quem conta, a quem, e quando chega ao alvo).
 */
export const PAPEIS_DOS_SEGREDOS = ['mae', 'pai', 'avo', 'irmao', 'amor', 'filho', 'amigo', 'ex', 'colega', 'chefe'] as const;
export const SEGREDOS = (segredos: readonly { id: string; alvos: readonly string[] }[]): string[] =>
  segredos.flatMap((s) => [...PAPEIS_DOS_SEGREDOS.map((p) => `${p}.sabe_${s.id}`), ...s.alvos.map((p) => `${p}.escondido_${s.id}`)]);

/** Storylets que as regras do motor agendam (o amor que aparece, a demissão, o negócio e o padrão de vida no aperto). */
export const AGENDADOS_PELO_MOTOR = ['a_porta_abre', 'o_envelope_da_quadra', 'o_patrocinio_do_domingo', 'quem_chamou_foi_outro', 'o_ultimo_que_vinha', 'a_porta_do_quarto', 'a_mala_na_sala', 'a_casa_de_quem_mora_com_voce', 'a_versao_antiga', 'os_votos_que_faltam', 'a_chave_no_bolso', 'a_noite_que_voce_deve', 'a_primeira_noite_sozinha', 'a_ordem_da_casa', 'a_porta_do_outro_lado', 'a_foto_de_uma_porta', 'a_chave_de_volta', 'fundo_da_familia', 'o_carro_branco_na_esquina', 'vo_partiu', 'sair_de_casa', 'a_chave_no_criado_mudo', 'casa_dos_pais', 'os_amigos_de_antes', 'casamento_do_filho', 'netos', 'luto', 'luto_cedo', 'luto_de_quem_te_criou', 'luto_do_par', 'luto_do_filho', 'luto_de_quem_estava_longe', 'a_hora_da_visita', 'quem_cria_voce_agora', 'mais_um_a_caminho', 'o_berco_vazio', 'o_seu_jeito_nele', 'o_ultimo_navio_do_ano', 'a_diretora_e_a_obra', 'a_mulher_da_cadeira', 'a_lista_do_que_e_seu', 'o_boato_cresceu', 'o_povo_da_rua_1', 'o_povo_da_rua_2', 'o_povo_da_rua_3', 'o_povo_da_rua_4', 'retorno_conta', 'retorno_carteira', 'retorno_calcada', 'retorno_carta', 'a_conta_do_plano', 'o_mesmo_gesto', 'o_dinheiro_entre_eles', 'dois_que_nao_se_falam', 'a_intimacao', 'o_convite_de_quem_conseguiu', 'a_volta_de_quem_tentou', 'o_plano_na_mesa_da_cozinha', 'o_brinde_na_cozinha', 'filho', 'filho_dos_dois', 'gravidez_surpresa', 'jubilamento', 'o_primeiro_inverno', 'a_volta_de_fora', 'o_contrato_de_la', 'primeiro_domingo_longe', 'a_volta_para_casa', 'filho_na_escola_nova', 'demissao_com_fortuna', 'quem_ensina_iris', 'o_nome_da_nascente', 'quem_cuida_de_quem_cuida', 'a_ultima_vaga', 'a_cadeira_da_chefia', 'o_papel_do_cartorio', 'namoro', 'namoro_esfriou', 'amor_quer_casar', 'irmao_nasce', 'casamento_do_irmao', 'padrinho_do_sobrinho', 'demissao', 'negocio_no_aperto', 'padrao_aperta', 'empresa_quebrou', 'queda_do_cargo', 'queda_do_trono', 'nome_sujo', 'depois_do_calote', 'greve_na_ilha', 'rua_contra_a_taxa_da_coroa', 'barco_de_mudanca', 'a_conta_da_coroa', 'a_ilha_cresceu', 'a_vacina_no_posto', 'satelite_na_tv', 'socio_da_patente', 'a_convocacao', 'filho_convocado', 'sucessao_coroa', 'sucessao_regime', 'o_bicho_herdeiro', 'a_opa_da_rival', 'a_opa_do_fundo', 'primeiro_balanco_na_bolsa', 'a_avenida_com_o_seu_nome', 'o_sindicato_dos_dez_mil', 'o_ministro_liga', 'o_logo_no_aeroporto', 'o_hospital_que_fecha_as_seis', 'a_carta_de_quem_ficou_pequeno', 'cade_investiga', 'o_dia_do_sonho_estrela', 'o_dia_do_sonho_imperio', 'o_dia_do_sonho_presidencia', 'o_dia_do_sonho_familia_grande', 'o_dia_do_sonho_amor_da_vida', 'e_agora', 'e_agora_com_tudo', 'o_sonho_que_ficou', 'a_pasta_do_sonho', 'o_bocejo_no_fim', 'ate_dar_o_ponto', 'o_papel_com_duas_letras'];

export const LEITURAS_DO_MOTOR: LeituraMotor[] = [
  ...ler(['eu.contou_passageiros','eu.van_da_turma','eu.turno_da_escola','eu.turno_da_fabrica','eu.rede_de_aprendizes',
    'eu.roteiro_de_pecas','eu.radio_de_madeira','eu.mapa_das_quedas','eu.ouvido_de_bancada','eu.alerta_do_bairro','eu.escuta_aberta'],
    'a linha noturna usa as listas da turma, os fornecedores e a experiência de manutenção para prever ocupação, custo, formação e falhas', true),
  ...ler(['eu.matricula_do_caio'], 'a padaria de Helena: a matrícula paga leva Caio até o fim do curso', true),
  ...ler(['eu.sucessor_nomeado', 'eu.imperio_dividido', 'eu.disputa_aberta'], 'o topo: a sucessão resolvida não volta à mesa, e a aberta traz a disputa dos herdeiros', true),
  ...ler(['eu.sucessor_nomeado', 'eu.imperio_dividido', 'eu.disputa_aberta'], 'a herança: quem não nomeou um sucessor reparte os países entre os herdeiros', true),
  ...ler(de(OPOSITORES, 'humilhado').concat(de(OPOSITORES, 'acordo'), de(OPOSITORES, 'venceu')), 'o topo: o rival humilhado volta antes, o que fez acordo espera uns anos, e o que venceu vem mais forte', true),
  ...ler(de(OPOSITORES, 'fr_forca'), 'o topo: a força do rival pesa no tamanho do que ele leva', true),
  ...ler(['empresa.fatura', 'empresa.fatura_ano', 'empresa.fatura_custo'], 'negócio: o que falta receber da encomenda entra no valor e na reserva, e a rede paga no terceiro ano', true),
  ...ler(['empresa.pais'], 'o grupo no mundo: a filial vende no mercado do país dela, com o ciclo, o imposto e as cidades de lá', true),
  ...ler(['empresa.dona'], 'societário: quem controla recebe os dividendos, decide pela empresa e conta no patrimônio de quem joga', true),
  ...ler(['empresa.lancamento'], 'produto: a geração que passou da idade puxa a qualidade para baixo, e quem decide troca por uma nova', true),
  ...ler(['pais.peso_do_grupo'], 'contas nacionais: o valor adicionado a mais do grupo puxa o crescimento do país pela metade', true),
  ...ler(CONQUISTAS_DO_PODER, 'poder: cada conquista vem uma vez só', true),
  ...ler(LUGAR, 'lugar: a faixa de agora decide se a mudança é subida ou queda, e a mais alta, se é faixa nova ou volta', true),
  ...ler(MARCOS_DO_LUGAR, 'lugar: cada marco do grupo e da lista dos mais ricos vem uma vez só', true),
  ...ler(MERCADOS, 'mercados: o preço do setor na empresa, a concorrente que sai na sobra e a demissão de quem trabalha nele', true),
  ...ler(['empresa.divida', 'empresa.concorrente', 'empresa.guerra', 'empresa.concorrente_novo', 'empresa.concorrente_quebrou'], 'negócio: o juro e a parcela do banco, a concorrente que reage, a guerra de preços e quem chega ou quebra', true),
  ...ler(CONTAS.map((x) => `${x}.dinheiro`), 'moeda: o crédito dos bancos, o caixa do governo e o câmbio andam pelo saldo das contas', true),
  ...ler(['mercado.dinheiro'], 'país: o dinheiro que circula contra o que a economia precisa (o excesso)', true),
  ...ler(['pais.moeda'], 'país: o dinheiro que sobra acende a inflação e aquece o crescimento', true),
  ...ler(['eu.costume_da_rua', 'eu.comecou_um_costume'], 'os povos: o costume que começou numa rua cresce, e pesa na crença e no dia de quem mora perto', true),
  ...ler(['eu.plano_esticado'], 'os projetos e a previsão: o plano que ganhou mais tempo vence mais tarde', true),
  ...ler(['eu.projeto_estrela'], 'carreira: quem sonha em virar estrela sobe com o dobro da chance numa carreira de holofote', true),
  ...ler(FILHOS.map((f) => `${f}.sonho`), 'herdeiro: quem herda começa a vida com o sonho que recebeu (bloco S3)', true),
  ...ler(['filho.casado', 'filho.pai_mae'], 'herdeiro: quem herda chega com o par e a criança que a vida anterior viu chegar', true),
  ...ler(['filho.cantiga_de_ninar', 'filho.bolo_de_sabado'], 'herança do filho que deu a notícia e lembrança dos avós (S5)', true),
  ...ler(['eu.saude'], 'mortalidade', true),
  ...ler(['eu.felicidade'], 'retorno da felicidade', false),
  ...ler(['eu.dinheiro', 'eu.divida', 'eu.renda', 'eu.custo'], 'economia (sobra, crédito, juros)', true),
  ...ler(['eu.renda_fixa', 'eu.acoes', 'eu.fii', 'eu.dolar', 'eu.cripto'], 'carteira: cada classe rende o mercado do ano', true),
  ...ler(['pais.ret_renda_fixa', 'pais.ret_acoes', 'pais.ret_fii', 'pais.ret_dolar', 'pais.ret_cripto'], 'carteira: o que cada classe rendeu no ano', true),
  ...ler(['eu.perfil'], 'carteira: para onde vai o dinheiro novo', true),
  ...ler(['eu.padrao'], 'economia: quanto da sobra do ano vira gasto', true),
  ...ler(['eu.padrao'], 'felicidade de base', false),
  ...ler(['empresa.valor', 'empresa.tracao', 'empresa.setor', 'empresa.participacao', 'empresa.retirada'], 'empresa: crescimento, retirada, patrimônio e quebra', true),
  ...ler(['empresa.gestao'], 'gestora: o que ela faz com os imóveis e com o que sobra na conta', true),
  ...ler(['empresa.gestao'], 'grupo: a dupla do valor não vende a empresa que cuida do patrimônio de quem joga', true),
  ...ler(['empresa.fundada'], 'empresa: a fundação é a causa da quebra', false),
  ...ler(
    ['empresa.caixa', 'empresa.demanda', 'empresa.capacidade', 'empresa.obra', 'empresa.qualidade', 'empresa.marca', 'empresa.marketing', 'empresa.pd', 'empresa.preco', 'empresa.salario', 'empresa.exporta', 'empresa.lucro'],
    'negócio: o que ela vende, o que custa, o caixa que fecha (ou corta), a obra que fica pronta e o valor pelos fundamentos',
    true,
  ),
  ...ler(['empresa.receita', 'empresa.funcionarios'], 'negócio: os empregos que ela abre mexem no desemprego da cidade', true),
  ...ler(['empresa.impostos'], 'país: o imposto das empresas de quem joga baixa a dívida pública', true),
  ...ler(['empresa.ocupacao'], 'negócio: a fila de pedidos e a estrutura parada (o conselho fala delas)', false),
  ...ler(['eu.fama', 'pais.pib', 'fora.relacao', 'fora.crescimento'], 'negócio: a fama vira marca; o PIB é o tamanho do mercado; quem compra de fora compra pela relação e pelo crescimento', true),
  ...ler(['empresa.dependencia'], 'empresa: o talento de quem manda pesa na tração, a morte de quem manda custa valor e quem compra desconta', true),
  ...ler(['empresa.sustenta'], 'empresa: fechar ou vender a que sustentava quem joga leva a renda junto', true),
  ...ler(['eu.testamento_solidario'], 'dinastia: um quarto do espólio vai para a causa do testamento', true),
  ...ler(['eu.influencia'], 'poder: chance de ganhar eleição e influência mínima para concorrer', true),
  ...ler(['eu.influencia'], 'empresa: influência abre portas (tração)', true),
  ...ler(['eu.fama'], 'poder: a fama vira influência', true),
  ...ler(['eu.popularidade'], 'poder: a imagem pesa em toda eleição e começa o mandato; baixa, derruba o cargo', true),
  ...ler(['eu.cargo', 'eu.mandato'], 'poder: salário, fim do mandato e reeleição', true),
  ...ler(['eu.carreira', 'eu.nivel'], 'carreira: cargo, promoção, salário e fama', true),
  ...ler(['eu.notas', 'eu.bom_estagio', 'eu.colou_na_faculdade', 'eu.particular', 'eu.bolsa_integral', 'eu.faculdade_da_familia'], 'faculdade: as notas e o estágio pesam na primeira vaga, a mensalidade sai da conta e as notas baixas trazem o último aviso', true),
  ...ler(['eu.ficou_no_oficio'], 'carreira: quem não quis ser chefe não é promovido à chefia', true),
  ...ler(['eu.nome_no_oficio'], 'carreira: o nome na área pesa na promoção, na demissão e na próxima vaga', true),
  ...ler(['pais.impulso'], 'país: o decreto empurra o crescimento, a inflação e a dívida', true),
  ...ler(['pais.crescimento'], 'país: a fase do ciclo, salários, empresas, desemprego, inflação e aprovação', true),
  ...ler(['pais.desemprego'], 'país: demissão e recolocação, vaga, pobreza e aprovação', true),
  ...ler(['pais.juros'], 'país: juros da dívida de quem joga, renda fixa e crescimento', true),
  ...ler(['pais.divida'], 'país: crescimento, juros, inflação e chance de crise lá fora', true),
  ...ler(['pais.divida'], 'Tesouro: o risco que a taxa do título cobra e a chance de calote', true),
  ...ler(['pais.calote'], 'país: depois do calote, a Selic paga um prêmio que some em seis anos (e o título rende mais)', true),
  ...ler(['tit.valor', 'tit.taxa', 'tit.vencimento'], 'Tesouro: o cupom do ano, o vencimento, o preço de venda e o patrimônio', true),
  ...ler(['tit.origem'], 'Tesouro: a compra (ou a herança) é a causa do vencimento', false),
  ...ler(['prm.credor', 'prm.devedor', 'prm.saldo', 'prm.parcela', 'prm.vencimento', 'prm.atraso'], 'promissórias: a parcela que sai, o atraso que magoa, o calote, o patrimônio e a decisão de quem emprestou', true),
  ...ler(['cmp.com', 'cmp.trato', 'cmp.prazo'], 'compromissos: a quem se deve, a cena que cobra e a promessa que vence', true),
  ...ler(['cmp.casa'], 'compromissos: a casa em que se prometeu', false),
  ...ler(['cmp.origem'], 'compromissos: a noite prometida é a causa de quem ficou sem ela', false),
  ...ler(['rec.empresa', 'rec.valor', 'rec.prazo'], 'recursos: a ordem contestada espera o conselho fiscal até o prazo', true),
  ...ler(['eu.vendeu_a_equipe'], 'controle: quem vendeu à equipe só negocia os votos dois anos depois', true),
  ...ler(['empresa.votos_seus', 'empresa.participacao'], 'controle: quem tem um pouco menos da metade negocia os votos que faltam', true),
  ...ler(['lote.modelo', 'lote.numero', 'lote.esquerdos', 'lote.direitos'], 'pares: só fazem par os dois lados do mesmo modelo e número', true),
  ...ler(['lote.prometidos', 'lote.vendidos', 'lote.trocas'], 'pares: o que se prometeu, o que saiu e a troca, que não é venda', false),
  ...ler(de(OUVINTES, 'guarda_a_versao'), 'versoes: quem ainda tem a versão antiga a repete na sua frente', true),
  ...ler(['eu.guarda_o_domingo', 'eu.domingo', 'eu.domingo_tradicao', 'eu.domingo_com_faixa'], 'domingo: o dia guardado faz bem, traz oferta, e passa a quem herda quando virou tradição', true),
  ...ler(de(['amor', 'filho', 'filho2', 'filho3', 'filho4', 'irmao', 'irmao2', 'irmao3', 'amigo'], 'no_domingo'), 'domingo: quem vem pode chamar os outros ou parar de vir', true),
  ...ler(['amigo.divide_a_casa', 'amigo.combinou_a_casa'], 'portas: quem divide a casa pode sair dela, e sai menos quando vocês combinaram', true),
  ...ler(de(['mae', 'pai', 'avo'], 'mora_junto'), 'portas: quem mora com você responde à mudança e pode querer a própria casa', true),
  ...ler(['amigo.encerrou'], 'versoes: quem encerrou o assunto não recebe recado', true),
  ...ler(['eu.corrigiu_a_historia', 'amigo.da_quadra'], 'versoes: só repete a versão antiga quem não recebeu a correção que você fez', true),
  ...ler(['colega.sabe_fechar'], 'compromissos: quem já sabe fechar a casa não aprende de novo', false),
  ...ler(['aprendiz.vinculo', 'aprendiz.confianca', 'aprendiz.faleceu'], 'compromissos: quem gosta de quem ensinou fica mais; sem ela, quem volta é a chave', true),
  ...ler(['eu.tem_a_chave'], 'compromissos: quem sai da casa devolve a chave e perde a autoridade', true),
  ...ler(['aprendiz.destino', 'aprendiz.sabe_fechar', 'aprendiz.magoa'], 'compromissos: a vida de quem aprendeu e o reencontro que ela pede', true),
  ...ler(['prm.origem'], 'promissórias: o empréstimo é a causa do atraso, da quitação e do calote', false),
  ...ler(['pais.coroa', 'ilha.coroa'], 'coroa: a dotação de quem tem coroa e o ponto para onde a aprovação anda', true),
  ...ler(['ilha.populacao', 'ilha.pib'], 'coroa: a ilha do ano seguinte parte da deste; a parte dos impostos e a taxa da coroa', true),
  ...ler(['eu.pais_reconhecido'], 'coroa: a ilha reconhecida cresce mais', true),
  ...ler(['eu.micronacao'], 'coroa: quem fundou um país num save antigo ganha a ilha', true),
  ...ler(['pais.pobreza'], 'país: violência e o desejo do eleitor', true),
  ...ler(['pais.violencia'], 'país: chance de morrer de violência, crescimento e aprovação', true),
  ...ler(['pais.saude'], 'país: mortalidade de quem depende do SUS e aprovação', true),
  ...ler(['pais.educacao'], 'país: inteligência de quem estuda na escola pública, desemprego e crescimento', true),
  ...ler(['lugar.seca', 'lugar.cheia', 'lugar.safra'], 'gaia: o custo de vida e a vaga no campo', true),
  ...ler(['lugar.epidemia'], 'gaia: o corpo e o custo de vida na epidemia', true),
  ...ler(['eu.rastro'], 'dike: a chance de a intimação chegar', true),
  ...ler(['eu.na_prisao'], 'dike: quem está preso só vive o que é de lá dentro, e a soltura que se perdeu é marcada de novo', true),
  ...ler(['eu.sem_arriscar'], 'a rotina: a alegria de base de quem nunca tenta nada que possa dar errado', true),
  ...ler(['pais.crenca'], 'doxa: o voto em quem já tem cargo ou em quem vem de fora', true),
  ...ler(['pais.crenca'], 'gaia: o quanto a epidemia pega', true),
  ...ler(['pais.saber'], 'eras: a marca que muda a época', false),
  ...ler(PARCEIROS.flatMap((p) => [`${p}.acordo`, `${p}.sancao`]), 'ciencia: o que se aprende de quem já sabe', true),
  ...ler(['pais.saber'], 'ciencia: quanto custa o próximo passo de uma linha de pesquisa', true),
  ...ler(['lugar.polo_calcado'], 'as vagas: no polo de calçados, a indústria contrata mais', true),
  ...ler(['pais.epoca'], 'eras: as vagas de cada ofício e o quanto o corpo aguenta', true),
  ...ler(['pais.tecnologia'], 'pesquisa: o crescimento potencial, a saúde pública, a tração das empresas e a chance de descoberta', true),
  ...ler(['pais.tecnologia'], 'defesa: o armamento moderno (o alvo da capacidade e o satélite militar)', true),
  ...ler(['pais.defesa'], 'defesa: a chance de a guerra começar e o desfecho dela', true),
  ...ler(de(PARCEIROS, 'guerra'), 'guerra: o crescimento, a inflação, o gasto, a população e a aprovação do país; o fim, e a sanção que não acaba antes dele', true),
  ...ler(['pais.aprovacao'], 'país: reeleição do governo', true),
  ...ler(['pais.governo'], 'país: quem governa adota as políticas; eleição e transição', true),
  ...ler(
    POLITICAS.map((p) => `pais.pol_${p}`),
    'país: as políticas puxam as estatísticas, o imposto e o auxílio de quem joga',
    true,
  ),
  ...ler(['pais.regime'], 'país: sob o regime, não há eleição', true),
  ...ler(de(PARCEIROS, 'crescimento'), 'mundo lá fora: o que o Brasil vende para lá e a economia de lá no ano seguinte', true),
  ...ler(de(PARCEIROS, 'relacao'), 'mundo lá fora: relação ruim vira sanção, boa vira acordo', true),
  ...ler(de(PARCEIROS, 'sancao'), 'mundo lá fora: a sanção tira crescimento, sobe o dólar e pesa nas empresas de quem vendia para lá', true),
  ...ler(de(PARCEIROS, 'acordo'), 'mundo lá fora: o acordo soma crescimento e ajuda as empresas de quem vende para lá', true),
  ...ler(de(PARCEIROS, 'crise'), 'mundo lá fora: a crise de lá acaba quando a economia deles volta a crescer', false),
  ...ler(['pais.pib', 'pais.populacao'], 'país: o PIB e a população do ano seguinte partem dos deste; PIB per capita e IDH', true),
  ...ler(['pais.renda_potencial'], 'país: o crescimento de longo prazo fecha a distância até a renda potencial (pais.ts › tendenciaDe)', true),
  ...ler(['pais.renda_potencial'], 'trabalho: o salário de quem é contratado, eleito ou herda o trabalho anda com o que cada pessoa do país produz (campos.ts › indiceDeSalarios)', true),
  ...ler(['pais.cambio'], 'dólar: a inflação, o investimento em dólar e as empresas que exportam ou importam', true),
  ...ler(['eu.salario_em_dolar'], 'trabalho: o salário em dólar anda com o dólar, e a crise daqui não demite', true),
  ...ler(['eu.classe_origem'], 'escola pública: quem estuda nela sente a educação do país', true),
  ...ler(['empresa.aquisicoes'], 'empresa: três compras fazem um truste', true),
  ...ler(['empresa.subsidiarias'], 'grupo: vender subsidiárias dá dinheiro sem largar a empresa; o conglomerado dá influência', true),
  ...ler(['empresa.na_bolsa'], 'grupo: na bolsa, o valor anda com o humor do mercado e quem compra não desconta a dependência', true),
  ...ler(['eu.principe', 'eu.herdeiro_regime', 'eu.filho_de_politico'], 'poder: a linhagem dá influência', false),
  ...ler(['eu.lei_da_heranca'], 'herança: a lei comprada baixa o imposto de 4% para 1%', true),
  ...ler(['eu.monarca', 'eu.ditador'], 'dinastia: a coroa e o Regime passam a quem herda', true),
  ...ler(['mae.monarca', 'pai.monarca', 'mae.ditador', 'pai.ditador', 'eu.principe', 'eu.herdeiro_regime'], 'sucessão: quem reinava morreu, e a resposta de quem herda fica agendada (agora ou aos 18)', true),
  ...ler(['eu.herdeiro_ilha'], 'sucessão: quem herdou a ilha assume a coroa dela (no primeiro ano ou aos 18)', true),
  ...ler(['eu.testamento'], 'dinastia: quem herda e continua a história', true),
  ...ler(['eu.politico', 'eu.monarca', 'eu.ditador'], 'poder: a posse é a causa da queda', false),
  ...ler(['eu.ocupacao'], 'carreira: quem tem ocupação pode pedir demissão', true),
  ...ler(['eu.traco'], 'felicidade de base', false),
  ...ler(['eu.familia'], 'equilíbrio do vínculo', false),
  ...ler(['eu.classe_origem'], 'renda e poupança da família', false),
  ...ler(['eu.irmaos'], 'divisão da herança', true),
  ...ler(['eu.mora_com_pais'], 'distância da família', false),
  ...ler(['pais.inflacao'], 'economia: o dinheiro parado encolhe; país: juros e aprovação', true),
  ...ler(['pais.expansao', 'pais.recessao', 'pais.crise'], 'ciclo: inflação, rendimento, demissões e salários', true),
  ...ler(['lugar.desemprego'], 'demissão e recolocação dos pais', true),
  ...ler(['lugar.custo_vida'], 'custo mínimo de vida', true),
  ...ler(de(TODOS, 'saude'), 'mortalidade dos personagens', true),
  ...ler(de(PESSOAS, 'vinculo'), 'luto e felicidade de base', false),
  ...ler(de(PESSOAS, 'vinculo'), 'chance de o personagem ajudar (o afeto) e a despedida na morte', true),
  ...ler(de(PESSOAS, 'magoa'), 'o ponto para onde o vínculo volta, a chance de o personagem brigar ou ajudar e o remorso na morte', true),
  ...ler(de(PESSOAS, 'sem_contato'), 'o vínculo esfria no ano longe; morrer longe deixa remorso', true),
  ...ler(de(PESSOAS, 'confianca'), 'a confiança volta devagar para a base', false),
  ...ler(de(PROXIMOS, 'nao_apareceu'), 'a visita no hospital: quem esperou em vão há pouco não avisa da próxima', true),
  ...ler(de(PROXIMOS.filter((x) => x !== 'amor'), 'prometeu_visita'), 'a falta: a visita prometida que o ano não viu vira mágoa', true),
  ...ler(de(PROXIMOS.filter((x) => x !== 'amor'), 'prometeu_visita'), 'luto: morrer à espera da visita deixa remorso', false),
  ...ler(['eu.casa_nova'], 'luto: a criança que já tem quem a crie não é repartida de novo', true),
  ...ler(de(PROXIMOS, 'rompido'), 'a visita no hospital: quem rompeu com você não pergunta se você vem', true),
  ...ler(
    ['eu.fama', 'eu.nivel', 'eu.cargo', 'eu.filhos', 'eu.formado', 'eu.workaholic', 'eu.nome_sujo', 'eu.apostador', 'eu.condenado', 'eu.corrupto'],
    'o que as pessoas acham de quem joga (relacoes.ts › visoesDe): muda a chance de ajudar e de brigar',
    true,
  ),
  ...ler(['eu.namoro', 'eu.casado'], 'quem convive com quem joga (o amor não conta ano sem contato)', true),
  ...ler(de(PESSOAS, 'traco'), 'iniciativas dos personagens (afinidade) e vínculo', true),
  ...ler(['eu.paquera', 'eu.aparencia', 'eu.traco'], 'chance de alguém aparecer', true),
  ...ler(['amor.vinculo', 'eu.casado'], 'o namoro que esfria (a chance cresce com o vínculo baixo; o casamento não esfria assim)', true),
  ...ler(de([...PAIS_E_AVO, 'irmao'], 'renda'), 'poupança dos personagens', false),
  ...ler(de(TODOS, 'dinheiro'), 'herança', false),
  ...ler(de(DOENTES, 'doente'), 'saúde dos personagens', true),
  ...ler(de(TRABALHAM, 'desempregado'), 'recolocação', true),
  ...ler(de(TRABALHAM, 'ocupacao'), 'quem vive de patrimônio não é demitido: na crise, perde parte do que tem; o irmão sem ocupação procura o primeiro emprego', true),
  ...ler(de(TRABALHAM, 'aposentado'), 'aposentadoria', true),
  ...ler(de(['mae', 'pai'], 'dono_do_negocio'), 'demissão (dono não é demitido)', true),
  ...ler(de(TRABALHAM, 'setor'), 'demissão dos pais e dos irmãos (o setor sente o ciclo)', true),
  ...ler(['irmao.casado'], 'a vida do irmão: quem casou pode ter filhos e se separar; quem casou saiu de casa', true),
  ...ler(['irmao.filhos'], 'a vida do irmão (até três filhos) e a herança dos pais (a parte do irmão que morreu vai para os filhos dele)', true),
  ...ler(['eu.mudou_de_cidade'], 'mudar de cidade: o intervalo entre uma mudança e outra', true),
  ...ler(['eu.independente'], 'mudar de cidade: quem ainda não tinha casa passa a pagar uma', true),
  ...ler(['eu.cidade_natal', 'eu.longe_da_terra'], 'mudar de cidade: a volta para a terra', true),
  ...ler(['eu.tecnico_eletrica', 'eu.tecnico_saude', 'eu.tecnico_cozinha'], 'carreira: a vaga e o cargo de entrada de quem fez o curso técnico', true),
  ...ler(['eu.cidadania', 'eu.passaporte_europeu', 'eu.formado', 'eu.fala_ingles'], 'morar fora: a chance do visto e a vaga na área', true),
  ...ler(['eu.mora_fora', 'eu.papeis_em_dia', 'eu.jurou_la'], 'morar fora: o contrato de lá acaba menos para quem tem papel', true),
  ...ler(['eu.reconhecido_la', 'eu.lingua_de_la', 'lugar.fala_portugues'], 'morar fora: a vaga numa profissão', true),
  ...ler(['eu.sorriso_fechado'], 'a pobreza que se vê: a vaga numa profissão', true),
  ...ler(['eu.casa_em'], 'mudar de cidade: quem volta à cidade da casa própria deixa de pagar aluguel', true),
  ...ler(['lugar.nome', 'lugar.uf', 'lugar.regiao'], 'mudar de cidade: o preço da mudança e quem volta a ficar perto', true),
  ...ler(de(['mae', 'pai', 'avo', 'irmao', 'filho', 'amigo'], 'cidade'), 'mudar de cidade: quem fica longe e quem volta a ficar perto', true),
  ...ler(de(['mae', 'pai', 'avo', 'irmao', 'filho', 'amigo'], 'mora_longe'), 'quem mora longe esfria mais rápido e não divide a casa', true),
  ...ler(de(['mae', 'pai', 'avo', 'irmao', 'filho', 'amigo'], 'outro_pais'), 'a fronteira no meio: o vínculo esfria em dobro, e a visita custa o voo', true),
  ...ler(['eu.guarda_do_pai'], 'depois da separação, quem não mora com a criança não entra na cena de casa', true),
  ...ler(['irmao.gemeo'], 'o gêmeo fica mais perto', false),
  ...ler(['eu.sem_voto'], 'eleição: antes de 1932, a mulher não vota nem se candidata', true),
  ...ler(['mae.perdeu_crianca'], 'a mãe que perdeu uma criança segura as outras mais forte', false),
  ...ler(['amigo.de_infancia'], 'o amigo de infância fica mais perto do que o da vida adulta', true),
  ...ler(['chefe.vinculo', 'chefe.magoa'], 'o chefe pesa na promoção e na demissão de quem joga', true),
  ...ler(['colega.vinculo'], 'o colega muito próximo vira o melhor amigo quando o emprego acaba', true),
  ...ler(['empresa.cartel'], 'o acordo de preços: sem guerra de preços nem corrida atrás de quem atrai mais enquanto ele dura', true),
  ...ler(['rival.quebrou', 'rival.setor'], 'o dono da concorrente sai dois anos depois da quebra, ou quando a empresa muda de setor', true),
  ...ler(['gestor.proposta'], 'a proposta do gestor: o que a escolha faz', true),
  ...ler(['gestor.confianca', 'gestor.magoa', 'gestor.traco'], 'o gestor sai sem confiança em quem joga ou magoado demais, e propõe pelo jeito do traço', true),
  ...ler(['rival.traco', 'rival.magoa', 'rival.vinculo', 'rival.confianca'], 'o dono da concorrente: a garra na briga e a decisão de vender', true),
  ...ler(['rival.negocio'], 'o nome da concorrente na compra', false),
  ...ler(de(DO_TRABALHO, 'traco'), 'iniciativas e vínculo de quem é do trabalho', true),
  ...ler(de(DO_TRABALHO, 'saude'), 'mortalidade de quem é do trabalho', true),
  ...ler(de(DO_TRABALHO, 'doente'), 'saúde de quem é do trabalho', true),
  ...ler(de(DO_TRABALHO, 'magoa'), 'o vínculo de quem é do trabalho volta para menos com a mágoa', true),
  ...ler(de(DO_TRABALHO, 'confianca'), 'a confiança volta devagar para a base', false),
  ...ler(de(DO_TRABALHO, 'faleceu'), 'cartão da vida', false),
  ...ler(['eu.setor', 'eu.servidor', 'eu.empreendedor', 'eu.socio', 'eu.herdeiro_negocio', 'eu.aposentado'], 'trabalho: salário, demissão e aperto do negócio', true),
  ...ler(['eu.padrao_alto'], 'padrão de vida: a conta chega quando a reserva acaba', true),
  ...ler(['eu.nome_sujo'], 'dívida: com o nome sujo, o banco não empresta mais nem financia', true),
  ...ler(['pai.ausente'], 'herança, vínculo e felicidade de base', true),
  ...ler(de(['mae', 'pai', 'avo'], 'mora_junto'), 'relação: quem mora na sua casa não fica anos sem se falar', false),
  ...ler(de(['mae', 'pai', 'avo'], 'mora_junto'), 'mudança: quem mora com você vai junto para a cidade nova', true),
  ...ler(de(['mae', 'pai', 'avo'], 'em_repouso'), 'família: quem está na casa de repouso não mora sozinho nem aparece na sua cozinha', true),
  ...ler(de(['mae', 'pai', 'avo'], 'por_perto'), 'relação: quem você visita toda semana não esfria', false),
  ...ler(['pai.voltou'], 'relação: o pai que voltou não voltou para a casa da mãe (quem mora só pode vir morar com você)', true),
  ...ler(de(['mae', 'pai', 'avo'], 'por_perto'), 'luto: quem já está perto não espera a visita na doença, e a despedida é de perto', true),
  ...ler(de(TODOS, 'faleceu'), 'cartão da vida', false),
];

// ---------------------------------------------------------------- o ano em etapas (fatia 1.3)

/**
 * Uma etapa do ano: o que ela faz e o que lê e escreve do estado, em caminhos genéricos. `pessoa.saude` vale para
 * qualquer personagem; `bem.valor`, `ctr.saldo`, `empresa.valor` e `fora.relacao`, para qualquer bem, contrato, empresa
 * de quem joga e país de fora. Um `*` no fim cobre o resto do caminho (`ctr.*` é o contrato inteiro, `eu.*` são todos
 * os campos e qualidades de quem joga, `*` é tudo); `agenda` é o que fica marcado para um ano que vem, e `ano.*` o que
 * uma etapa passa para as seguintes sem gravar no estado (a fase do ciclo, o mercado e a economia do ano). As etapas
 * do conteúdo (`iniciativas` e `diretor`) leem o que as condições pedirem e escrevem o que os efeitos mandarem: o
 * validador cuida delas.
 */
export interface EtapaDoAno {
  id: string;
  nome: string;
  le: readonly string[];
  escreve: readonly string[];
}

/** O bolso de quem joga: o dinheiro, a dívida e as classes da carteira (quem paga saca delas, na ordem de liquidez). */
const BOLSO = ['eu.dinheiro', 'eu.divida', ...ATIVOS.map((a) => `eu.${a}`)];
/** O patrimônio (campos.ts › patrimonioTotal): o bolso, os títulos do Tesouro, a parte nas empresas, os bens e o que corre entre pessoas. */
const PATRIMONIO = [...BOLSO, 'tit.valor', 'empresa.valor', 'empresa.participacao', 'empresa.dona', 'empresa.socia', 'empresa.participacao_socia', 'empresa.vivo', 'empresa.fr_*', 'bem.valor', 'bem.financiado', 'bem.vivo', 'bem.item', 'prm.saldo', 'prm.credor', 'prm.devedor'];
const POLITICAS_DO_PAIS = POLITICAS.map((p) => `pais.pol_${p}`);
/** O saldo das contas do país (moeda.ts). */
const CONTAS_DO_PAIS = CONTAS.map((x) => `${x}.dinheiro`);
/** O lado de lá (livro.ts › lancar): a etapa que lança dinheiro com uma conta do país mexe no saldo dela (e quem percorre as entidades lê o nome). */
const LADO_DE_LA = [...CONTAS_DO_PAIS, ...CONTAS.map((x) => `${x}.nome`)];
const RETORNOS = ATIVOS.map((a) => `pais.ret_${a}`);
/** A fase do ciclo, que as regras do ano leem pelo nome. */
const FASE = ['pais.expansao', 'pais.recessao', 'pais.crise'];
/** As estatísticas do país que anoDoPais faz andar. */
const ESTATISTICAS = ['pais.aprovacao', 'pais.crescimento', 'pais.defesa', 'pais.desemprego', 'pais.divida', 'pais.educacao', 'pais.impulso', 'pais.inflacao', 'pais.juros', 'pais.pobreza', 'pais.saude', 'pais.tecnologia', 'pais.violencia'];

/** O que o ano do país de fora consulta (la-fora.ts): a cidade, o bloco, o regime que mudou e a família, que dá a semente dele. */
const PAIS_DE_LA = ['eu.nome', 'lugar.nome', 'lugar.desemprego', 'fora.crescimento', 'pais.ft_*'] as const;

/**
 * As etapas do ano, na ordem em que vida.ts › avancarAno roda. test/ano.test.ts joga vidas com um gravador e falha se
 * uma etapa lê ou escreve o que não declarou; o túnel mede o custo de cada uma.
 */
export const ETAPAS_DO_ANO = [
  {
    id: 'exterior',
    nome: 'o mundo lá fora: a economia de cada país, a relação, sanções e acordos',
    // Sob o Regime, quem joga governa com a postura dele lá fora (diplomacia.ts › posturaDoGoverno).
    le: ['fora.*', 'empresa.vivo', 'eu.cargo', 'eu.genero', 'eu.mandato', 'pais.cambio', 'pais.crescimento', 'pais.divida', 'pais.educacao', 'pais.governo', 'pais.inflacao', 'pais.juros', 'pais.regime', 'pais.tecnologia', 'pais.violencia', 'pais.pib', 'pais.populacao', 'pais.renda_potencial', 'pais.saude', 'pais.pobreza', 'pais.fr_*', ...POLITICAS_DO_PAIS],
    escreve: ['ano.exterior', 'fora.*', 'pais.cambio'],
  },
  {
    id: 'guerra',
    nome: 'a defesa: o armamento encomendado chega, e a guerra começa, segue ou acaba',
    // A convocação chega a quem tem de 18 a 30 anos (sem cargo) e ao filho mais velho nessa idade; o texto concorda com quem joga.
    le: ['fora.*', 'pais.defesa', 'pais.governo', 'pais.regime', 'pais.aprovacao', 'pais.divida', 'eu.cargo', 'eu.genero', 'eu.popularidade', 'pessoa.nascimento', 'pessoa.vivo', ...POLITICAS_DO_PAIS],
    escreve: ['fora.guerra', 'fora.relacao', 'fora.sancao', 'pais.defesa', 'pais.divida', 'pais.aprovacao', 'eu.popularidade', 'agenda'],
  },
  {
    id: 'pais',
    nome: 'o país: as estatísticas, a eleição, quem governa, a fase do ciclo e o calote',
    // O calote (tesouro.ts › darCalote): quem tem título e renda fixa perde, e a dívida encolhe. A guerra (fora.guerra) custa no ano.
    // Quem mora fora sente o ano do país de lá (la-fora.ts): o desemprego da cidade, o governo novo e a crise de lá. A notícia
    // de quem vive de renda é outra, e para isso lê o patrimônio.
    le: [...PAIS_DE_LA, ...PATRIMONIO, 'lugar.exterior', 'eu.mora_fora', ...LADO_DE_LA, 'ano.exterior', 'pais.moeda', 'pais.fr_*', ...ESTATISTICAS, ...POLITICAS_DO_PAIS, ...FASE, 'fora.guerra', 'pais.normal', 'pais.governo', 'pais.regime', 'pais.pib', 'pais.populacao', 'pais.renda_potencial', 'pais.calote', 'pais.coroa', 'eu.cargo', 'eu.mandato', 'eu.genero', 'eu.sem_voto', 'eu.influencia', 'eu.popularidade', 'eu.derrubado', 'eu.ex_politico', 'eu.renunciou', 'eu.voto_*', 'tit.valor', 'tit.vencimento', ...BOLSO],
    escreve: ['lugar.desemprego', ...LADO_DE_LA, 'ano.fase', ...ESTATISTICAS, ...POLITICAS_DO_PAIS, ...FASE, 'pais.governo', 'pais.pib', 'pais.populacao', 'pais.renda_potencial', 'pais.calote', 'eu.popularidade', 'tit.valor', 'eu.renda_fixa', 'eu.sem_voto', 'agenda'],
  },
  {
    id: 'moeda',
    nome: 'o dinheiro: a inflação que vai para quem emitiu, o caixa do governo, o câmbio, o crédito dos bancos e a emissão do Banco Central',
    le: [...CONTAS_DO_PAIS, 'pais.moeda', 'pais.pib', 'pais.inflacao', 'pais.juros', 'pais.crescimento', 'pais.pol_moeda', 'pais.divida'],
    escreve: [...CONTAS_DO_PAIS, 'pais.moeda', 'pais.divida'],
  },
  {
    id: 'setores',
    nome: 'a terra de cada região (a seca, a cheia, a safra, a epidemia) e os mercados de cada setor: a obra que fica pronta, a procura do ano e o preço que decide a obra do ano que vem',
    // A notícia da terra concorda com quem joga (eu.genero).
    le: [...MERCADOS, ...NOMES_DOS_MERCADOS, 'eu.genero', 'pais.crescimento', 'pais.saude', 'pais.crenca', 'pais.fr_*', 'lugar.regiao', 'lugar.exterior', ...TERRA_AQUI],
    escreve: [...MERCADOS, ...TERRA_AQUI],
  },
  {
    id: 'pesquisa',
    nome: 'a pesquisa: a tecnologia do país vira descoberta (a cura, o satélite, a patente) ou fuga de cérebros, e o que se inventou, somado, muda a época',
    // O texto da notícia concorda com quem joga (eu.genero).
    le: ['pais.tecnologia', 'pais.governo', 'pais.saude', 'pais.aprovacao', 'pais.saber', 'pais.epoca', 'pais.crenca', 'pais.inflacao', 'pais.violencia', 'pais.pobreza', 'pais.educacao', 'pais.fr_*', 'lugar.nome', 'lugar.exterior', 'eu.popularidade', 'eu.genero', ...POLITICAS_DO_PAIS],
    escreve: ['pais.tecnologia', 'pais.saude', 'pais.aprovacao', 'pais.saber', 'pais.epoca', 'pais.crenca', 'eu.popularidade', 'agenda'],
  },
  {
    id: 'mercado',
    nome: 'o mercado do ano: quanto cada classe de investimento rendeu',
    le: ['ano.fase', ...RETORNOS, 'pais.inflacao', 'pais.juros'],
    escreve: ['ano.mercado', ...RETORNOS],
  },
  {
    id: 'economia',
    nome: 'a economia de quem joga: inflação, juros, salário, imposto, gastos',
    le: [...TERRA_AQUI, 'eu.independente', 'eu.mora_com_pais', 'eu.casado', 'eu.casa_propria', 'lugar.exterior', 'eu.cursando', 'eu.nascimento', 'pessoa.vivo', 'pessoa.ausente', 'pessoa.rompido', 'pessoa.dinheiro', 'tit.valor', 'eu.sisic', 'empresa.sustenta', 'ano.mercado', ...BOLSO, 'ctr.*', 'tit.valor', 'eu.renda', 'eu.custo', 'eu.padrao', 'eu.aposentado', 'eu.servidor', 'eu.cargo', 'eu.nome_sujo', 'lugar.custo_vida', 'pais.inflacao', 'pais.juros', ...POLITICAS_DO_PAIS,
      // O mercado comporta uma parte do PIB, dividida com o caixa que as holdings com a dupla do valor aplicam (campos.ts › parteQueCabe).
      'pais.pib', 'pais.populacao', 'pais.crise', 'pais.recessao', 'eu.tesouraria_v', 'eu.prioridade_v', 'empresa.caixa', 'empresa.holding',
      'empresa.pais', 'empresa.receita', 'empresa.lucro', 'empresa.divida', 'empresa.receber_v', 'empresa.dupla_do_valor', 'empresa.vivo'],
    // A mesada sai do bolso do pai ou da mãe.
    escreve: ['ano.fracaoInicio', 'ano.livreParaADupla', 'ano.economia', 'ano.inflacao', ...BOLSO, 'ctr.*', 'pessoa.dinheiro'],
  },
  {
    id: 'empresa',
    nome: 'as empresas: o negócio do ano (vendas, custos, imposto, caixa, dividendos, obra), os empregos da cidade e a quebra',
    // A diretoria com carta branca (I-178) decide como quem joga decidiria pela folha: a compra da concorrente lê o
    // patrimônio, a influência, os bens e os segredos (como a folha), então a etapa lê qualquer coisa.
    le: ['*'],
    escreve: [
      ...[...PAIS_V, 'patentes_v', 'medidas_v', 'tecnologia', 'saude', 'educacao', 'falhas_h', 'investido_h', 'carta_h', 'habitat_h', ...['pais', ...PARCEIROS].map(x => 'rede_' + x), ...ENSAIOS.flatMap(x => ['estudo_' + x.id, 'ano_' + x.id])].map(x => 'pais.' + x),
      ...[...PESSOA_V, ...TEXTOS_V, 'via_h', 'ano_familia', 'filhos_inicio', 'par_h', 'consulta_h', 'projeto_h', 'relatorio_h', 'diario_h', 'ano_guia', 'filhos', 'pai_mae', 'sem_filhos', 'custo', 'saude', 'felicidade', 'aparencia', 'inteligencia', ...RAMO_IDS.map(x => 'plano_' + x)].map(x => 'eu.' + x),
      'ano.variacaoEmpresarial', 'pais.fr_*', 'pais.ft_*', 'pessoa.saude', 'pessoa.traco', 'pessoa.setor', 'pessoa.trabalho', 'eu.sisic', ...LADO_DE_LA, 'unidade.*', 'pais.peso_do_grupo', 'pais.crescimento', 'pais.pib', 'pais.renda_potencial', 'pessoa.magoa', 'pessoa.negocio', 'pessoa.vinculo', 'pais.pol_impostos', 'empresa.*', ...BOLSO, 'ctr.*', 'rec.*', 'lugar.desemprego', 'pais.divida', 'agenda'],
  },
  {
    id: 'frentes',
    nome: 'as frentes: o bônus de quem é dono, a pesquisa, as operações lá fora, o espaço, os ministérios, as licitações e os planos das pessoas',
    // Os conselhos e a pesquisa olham o grupo inteiro, o país e o mundo; as pessoas, tudo o que pesa num plano.
    le: ['*'],
    escreve: ['agenda', ...LADO_DE_LA, 'pais.fr_*', 'pais.ft_*', 'eu.fr_*', 'eu.ft_*', 'pessoa.fr_*', 'pessoa.ft_*', 'empresa.fr_*', 'empresa.caixa', 'empresa.divida', 'empresa.valor', 'empresa.concorrente', 'empresa.marca', 'fora.relacao', 'pais.aprovacao', 'pais.violencia', 'eu.popularidade', 'eu.fama', 'eu.influencia', 'eu.felicidade',
      'pessoa.dinheiro', 'pessoa.ocupacao', 'pessoa.setor', 'pessoa.vinculo', 'pessoa.saude', 'pessoa.magoa', 'pessoa.doente', 'pessoa.desempregado', 'pessoa.renda', 'pessoa.rompido', 'pessoa.sem_contato'],
  },
  {
    id: 'topo',
    nome: 'o topo: os picos do império, os seis rivais no lugar e a cena que eles, uma crise ou os herdeiros marcam para o ano',
    // O topo mede o império inteiro (os países, a pesquisa, o patrimônio, quem está perto) para saber o que há para perder.
    le: ['*'],
    escreve: ['agenda', 'pais.fr_*', 'pessoa.fr_*', 'pessoa.ft_*', 'pessoa.vinculo', 'pessoa.traco', 'pessoa.trabalho', 'pessoa.ocupacao', 'pessoa.vivo', 'pessoa.nome', 'pessoa.genero', 'pessoa.nascimento', 'pessoa.magoa', 'pessoa.acordo', 'pessoa.humilhado', 'pessoa.venceu'],
  },
  {
    id: 'bens',
    nome: 'os bens: valor, manutenção, aluguel e o financiamento',
    le: [...LADO_DE_LA, 'bem.*', ...BOLSO, 'pessoa.dinheiro', 'pessoa.vivo', 'pessoa.ausente', 'ctr.*', 'eu.renda', 'eu.custo', 'eu.nome_sujo', 'eu.casa_propria', 'eu.imovel', 'eu.senhorio', 'eu.cobertura', 'eu.mansao', 'eu.influencia', 'pais.desemprego', 'pais.crescimento', ...BENS_QUE_ACABAM, ...RETORNOS],
    escreve: [...LADO_DE_LA, 'bem.*', ...BOLSO, 'pessoa.dinheiro', 'ctr.*', 'eu.custo', 'eu.casa_propria', 'eu.imovel', 'eu.senhorio', 'eu.cobertura', 'eu.mansao', 'eu.influencia', ...BENS_QUE_ACABAM],
  },
  {
    id: 'gestora',
    nome: 'a gestora do patrimônio: aluga o que está parado, aplica o que sobra na conta, compra para alugar e cobra o serviço',
    // Comprar e alugar são as operações da folha: leem a renda, a cidade, a coroa e o que mais a compra pede.
    le: ['*'],
    escreve: [...LADO_DE_LA, 'bem.*', ...BOLSO, 'ctr.*', 'eu.casa_propria', 'eu.imovel', 'eu.senhorio', 'eu.influencia', 'eu.felicidade', 'empresa.caixa', 'agenda', ...BENS_QUE_ACABAM],
  },
  {
    id: 'tesouro',
    nome: 'os títulos do Tesouro: o cupom do ano e o que venceu',
    le: [...LADO_DE_LA, 'tit.*', ...BOLSO, 'ctr.*'],
    escreve: [...LADO_DE_LA, 'tit.*', ...BOLSO, 'ctr.*'],
  },
  {
    id: 'dividas',
    nome: 'as dívidas: a parcela do acordo, o limite, o que caduca e o nome',
    le: [...LADO_DE_LA, 'ctr.*', ...BOLSO, 'bem.item', 'eu.renda', 'eu.nome_sujo'],
    escreve: [...LADO_DE_LA, 'ctr.*', ...BOLSO, 'eu.nome_sujo', 'agenda'],
  },
  {
    id: 'promissorias',
    nome: 'os empréstimos entre pessoas: a parcela, o atraso que magoa, a quitação e o calote',
    // Quem emprestou e quem deve vão pelo número da pessoa (pessoa.pessoa); a notícia concorda com ela e com quem joga.
    le: ['prm.*', ...BOLSO, 'ctr.*', 'pessoa.pessoa', 'pessoa.dinheiro', 'pessoa.vivo', 'pessoa.ausente', 'pessoa.nome', 'pessoa.genero', 'pessoa.magoa', 'pessoa.confianca', 'pessoa.vinculo', 'pessoa.sem_contato', 'eu.genero'],
    escreve: ['prm.*', ...BOLSO, 'ctr.*', 'pessoa.dinheiro', 'pessoa.magoa', 'pessoa.confianca', 'pessoa.vinculo', 'pessoa.sem_contato'],
  },
  {
    id: 'compromissos',
    nome: 'o que quem joga prometeu: a chave da casa, quem aprende, a noite que se deve e a noite do coral',
    // Quem chega ganha um nome que ninguém da vida tem: por isso ela lê os nomes de todo mundo.
    le: ['cmp.*', 'agenda', 'eu.tem_a_chave', 'eu.ocupacao', 'eu.carreira', 'eu.renda', 'eu.mora_fora', 'eu.nome', 'lugar.nome', 'fora.nome', 'pais.nome', 'prm.nome', 'rec.nome', 'lote.nome', 'tit.nome', ...NOMES_DOS_MERCADOS, ...LADO_DE_LA, 'bem.item', 'bem.vivo', 'pessoa.*'],
    escreve: ['cmp.*', 'agenda', 'eu.tem_a_chave', 'eu.felicidade', 'pessoa.*'],
  },
  {
    id: 'privacao',
    nome: 'a privação: o buraco que nem o crédito cobriu',
    le: ['ano.economia', 'eu.felicidade', 'eu.privacao'],
    escreve: ['eu.felicidade', 'eu.privacao'],
  },
  {
    id: 'corpo',
    nome: 'o corpo e o humor de quem joga: idade, escola, marcas, dívida pesada, conforto',
    // As marcas (marcas.json) leem as qualidades de quem joga, todas.
    le: ['lugar.nome', 'eu.*', ...PATRIMONIO, 'pais.pib', 'pais.populacao', 'bem.moradia', 'pais.educacao', 'pais.saude', 'lugar.exterior', 'lugar.pais_rico', 'pessoa.desempregado', 'pessoa.ausente', 'pessoa.rompido', 'pessoa.mora_longe', 'pessoa.em_repouso', 'pessoa.vinculo', 'pessoa.vivo', 'pessoa.nascimento'],
    escreve: ['eu.saude', 'eu.felicidade', 'eu.inteligencia', 'eu.aparencia', 'eu.sem_arriscar', 'agenda'],
  },
  {
    id: 'personagens',
    nome: 'a família e os amigos: saúde, vínculo, dinheiro, trabalho, morte',
    // As vontades leem o que as realiza (mundo.json › vontades › feita): o casamento, o filho, o bicho, a visita.
    // A morte de quem reinava (o pai ou a mãe de quem é príncipe ou herdeiro do Regime) agenda a sucessão (sucessao.ts).
    // O colega e o chefe vêm com o trabalho de quem joga (a ocupação, a renda, o negócio, o cargo), e quem chega ganha um
    // nome que ninguém da vida tem.
    // Quem deve uma noite ao colega não o perde com o emprego (compromissos.ts).
    le: ['cmp.com', 'eu.criado_pela_vo', 'eu.amor_tardio', 'eu.avo_coruja', 'eu.amigo_de_infancia', 'eu.mora_fora', 'eu.carreira', 'eu.nivel', 'eu.clt', 'eu.servidor', 'lugar.exterior', 'lugar.pais_rico', ...TERRA_AQUI, 'eu.comecou_um_costume', 'eu.costume_da_rua', 'pais.*', ...MERCADOS, ...NOMES_DOS_MERCADOS, ...LADO_DE_LA,
      'ano.fase',
      'pessoa.*',
      // a rival e o gestor vêm com a empresa, e o gestor propõe pelas contas dela e pela folha (bloco H6)
      'eu.sisic', 'empresa.*', 'fora.*', 'bem.item', 'ctr.*', ...ESFERAS, 'eu.lobista', 'eu.influencia', 'pais.governo', 'pais.desemprego', 'pais.pol_impostos', 'pais.juros', 'pais.inflacao', 'pais.divida', 'pais.pib', 'lugar.desemprego', ...POLITICAS_DO_PAIS,
      ...BOLSO,
      // a conta do cuidado acaba com quem era cuidado (pessoas.ts › custoDeCuidar)
      'eu.custo',
      // quem se muda para longe diz de onde saiu
      'eu.cidade_natal',
      'ctr.*',
      'eu.felicidade',
      'eu.genero',
      'eu.classe_origem',
      'eu.familia',
      'eu.irmaos',
      'eu.mora_com_pais',
      'eu.independente',
      'eu.casa_propria',
      'eu.namoro',
      'eu.casado',
      'eu.paquera',
      'eu.voltou_com_o_ex',
      'eu.pai_mae',
      'eu.viuvo',
      'eu.herdou',
      'eu.negocio_familiar',
      'eu.remorso',
      'eu.despediu',
      'eu.principe',
      'eu.herdeiro_regime',
      'eu.monarca',
      'eu.ditador',
      'eu.renda',
      'eu.ocupacao',
      'eu.aposentado',
      'eu.cargo',
      'eu.empreendedor',
      'eu.socio',
      'eu.herdeiro_negocio',
      'eu.nome',
      'bem.nome',
      'empresa.nome',
      'tit.nome',
      'prm.nome',
      'cmp.nome',
      'rec.nome',
      'lote.nome',
      'unidade.nome',
      'ilha.nome',
      'fora.nome',
      'lugar.nome',
      'pais.nome',
      'lugar.custo_vida',
      'lugar.desemprego',
      ...FASE,
    ],
    escreve: ['eu.amor_tardio', ...LADO_DE_LA, 'pessoa.*', ...BOLSO, 'eu.custo', 'ctr.*', 'empresa.concorrente', 'empresa.cartel', 'empresa.dona', 'empresa.qualidade', 'empresa.marca', 'eu.felicidade', 'eu.paquera', 'eu.perdeu_crianca', 'agenda', 'eu.namoro', 'eu.casado', 'eu.voltou_com_o_ex', 'eu.viuvo', 'eu.herdou', 'eu.negocio_familiar', 'eu.remorso', 'eu.despediu', 'agenda'],
  },
  {
    id: 'trabalho',
    nome: 'o trabalho de quem joga: salário e demissão',
    // Quem tem cargo (mandato, coroa, Regime) vive do cargo: nem o setor nem a demissão o alcançam.
    // Quem tem fortuna perde o emprego sem perder o sustento: a história é outra (o patrimônio).
    // O chefe magoado demite mais fácil.
    le: ['eu.clt', 'eu.nivel', ...PAIS_DE_LA, ...TERRA_AQUI, 'eu.custo', 'eu.nome_no_oficio', 'eu.carreira', 'eu.mora_fora', 'eu.papeis_em_dia', 'eu.jurou_la', 'lugar.exterior', ...MERCADOS, ...NOMES_DOS_MERCADOS, 'ano.fase', ...PATRIMONIO, 'eu.renda', 'eu.setor', 'eu.servidor', 'eu.aposentado', 'eu.salario_em_dolar', 'eu.empreendedor', 'eu.socio', 'eu.herdeiro_negocio', 'eu.cargo', 'lugar.desemprego', 'pessoa.vinculo', 'pessoa.magoa', 'pessoa.vivo', ...FASE,
      // O salário anda com o que cada pessoa do país produz (a tendência sem a gente a mais: pais.ts › tendenciaDe).
      'pais.pib', 'pais.populacao', 'pais.renda_potencial', 'pais.saude', 'pais.pobreza'],
    escreve: ['eu.custo', 'eu.renda', 'agenda'],
  },
  {
    id: 'carreira',
    nome: 'a faculdade (notas, mensalidade, o último aviso) e a carreira: promoção, fama e o fim da carreira',
    // No cargo, a carreira para; com a coroa ou o Regime, ela fica para trás (o cargo vitalício vira o trabalho).
    // O chefe que gosta de quem joga promove mais; o sonho de virar estrela dá a garra no palco (bloco S1).
    le: [...ESFERAS, 'eu.ficou_no_oficio', 'eu.notas', 'eu.ano_sabatico', 'eu.cursando', 'eu.curso', 'eu.formado', 'eu.tecnico_*', 'eu.bom_estagio', 'eu.colou_na_faculdade', 'eu.particular', 'eu.bolsa_integral', 'eu.faculdade_da_familia', 'pessoa.dinheiro', 'pessoa.ausente', 'lugar.exterior', ...BOLSO, 'ctr.*', 'eu.nome_sujo', 'agenda', 'eu.nome_no_oficio', 'eu.tem_a_chave', 'eu.carreira', 'eu.nivel', 'eu.ocupacao', 'eu.fama', 'eu.renda', 'eu.salario_em_dolar', 'eu.servidor', 'eu.setor', 'eu.aposentado', 'eu.genero', 'eu.saude', 'eu.inteligencia', 'eu.aparencia', 'eu.cargo', 'eu.projeto_estrela', 'pessoa.vinculo', 'pessoa.magoa', 'pessoa.vivo', ...POLITICAS_DO_PAIS],
    escreve: ['eu.ano_sabatico', 'eu.ficou_no_oficio', 'eu.tem_a_chave', ...BOLSO, 'ctr.*', 'agenda', 'eu.notas', 'eu.particular', 'eu.faculdade_da_familia', 'pessoa.dinheiro', 'eu.nome_no_oficio', 'eu.carreira', 'eu.nivel', 'eu.ocupacao', 'eu.fama', 'eu.renda', 'eu.salario_em_dolar', 'eu.servidor', 'eu.setor'],
  },
  {
    id: 'poder',
    nome: 'o poder: influência, popularidade, mandato e queda',
    le: [...ESFERAS, ...CONQUISTAS_DO_PODER, 'ano.fase', ...PATRIMONIO, 'empresa.subsidiarias', 'eu.cargo', 'eu.mandato', 'eu.influencia', 'eu.popularidade', 'eu.fama', 'eu.renda', 'eu.ocupacao', 'eu.genero', 'lugar.uf', 'eu.politico', 'eu.ex_politico', 'eu.filho_de_politico', 'eu.monarca', 'eu.principe', 'eu.ditador', 'eu.herdeiro_regime', 'eu.micronacao', 'ilha.coroa'],
    escreve: [...CONQUISTAS_DO_PODER, 'eu.cargo', 'eu.mandato', 'eu.influencia', 'eu.popularidade', 'eu.ex_politico', 'eu.ocupacao', 'eu.renda', 'agenda'],
  },
  {
    id: 'coroa',
    nome: 'a coroa: a ilha anda e quem tem coroa recebe a dotação da forma',
    // Quem herdou a ilha assume a coroa dela (sucessao.ts › assumirAIlha): o cargo, a imagem e a dotação.
    le: ['ilha.*', 'eu.cargo', 'eu.renda', 'eu.micronacao', 'eu.pais_reconhecido', 'eu.herdeiro_ilha', 'eu.popularidade', 'lugar.nome', 'pais.coroa', 'pais.pib', 'pais.populacao', 'pais.renda_potencial', ...POLITICAS_DO_PAIS],
    escreve: ['ilha.*', 'eu.renda', 'eu.cargo', 'eu.popularidade', 'eu.herdeiro_ilha', 'agenda'],
  },
  {
    id: 'padrao',
    nome: 'o padrão de vida: a conta que chega quando a reserva acaba, e de onde vem o dinheiro de quem vive de bico',
    // A linha dos bicos diz de onde veio o dinheiro de quem não tem salário (e a de quem está na faculdade é outra).
    le: ['ano.economia', ...BOLSO, 'eu.padrao_alto', 'eu.cursando', 'eu.curso', 'eu.genero', 'eu.nascimento', 'eu.vivo', 'pessoa.nome', 'pessoa.genero', 'pessoa.vivo'],
    escreve: ['agenda'],
  },
  {
    id: 'projetos',
    nome: 'os projetos: a meta alcançada vira conquista, o prazo passado vira fracasso',
    // A meta e as etapas são condições do conteúdo (mundo.json › projetos), que podem ler qualquer coisa da vida.
    le: ['*'],
    // O fim do sonho agenda o dia do sonho e o que vem depois (bloco S2).
    escreve: ['eu.projeto_*', 'pessoa.projeto_*', 'eu.felicidade', 'agenda'],
  },
  {
    id: 'segredos',
    nome: 'os segredos: quem sabe pode contar, e a notícia que chega ao alvo agenda a revelação; o rastro dos crimes e a intimação; a casa dividida e quem quer a própria porta',
    // Quando o segredo deixa de importar é condição do conteúdo (mundo.json › segredos › acaba), que pode ler qualquer coisa.
    le: ['*'],
    escreve: ['pessoa.sabe_*', 'pessoa.escondido_*', 'pessoa.confianca', 'pessoa.divide_a_casa', 'pessoa.no_domingo', 'pessoa.vinculo', 'eu.felicidade', 'eu.guarda_o_domingo', 'eu.domingo_tradicao', 'eu.domingo_com_faixa', 'eu.rastro', 'agenda'],
  },
  {
    id: 'lugar',
    nome: 'o lugar no país e os marcos do grupo: a faixa nova, a volta e a queda, com o porquê',
    // A riqueza de quem joga e a dos pais, a régua do país (o PIB per capita e o Gini), a lista dos mais ricos e das
    // maiores empresas, os funcionários e as fatias do grupo; o porquê lê o livro.
    le: [...PATRIMONIO, ...LUGAR, ...MARCOS_DO_LUGAR, 'eu.genero', 'eu.renda', 'eu.vivo', 'eu.nome', 'pessoa.*', 'pais.pib', 'pais.populacao', 'pais.pobreza', 'pais.educacao', 'pais.*', 'empresa.*', 'unidade.*', 'empresaR.*', ...MERCADOS, ...NOMES_DOS_MERCADOS, 'livro'],
    escreve: [...LUGAR, ...MARCOS_DO_LUGAR, 'agenda'],
  },
  {
    id: 'regras',
    nome: 'fecha as regras do ano numa entrada invisível do livro',
    // O livro acerta o valor da holding pelo caixa dela em toda entrada que mexe num dos dois (livro.ts › lancar).
    // E a qualidade ganha no ano sem causa própria (a doença, a quebra) ganha a entrada do ano: por isso lê as qualidades.
    le: [...MERCADOS, ...NOMES_DOS_MERCADOS, ...LADO_DE_LA, 'ano.variacaoEmpresarial', 'eu.*', 'empresa.*', 'pessoa.*', 'unidade.*', 'lugar.*', 'pais.*'],
    escreve: [...LADO_DE_LA, ],
  },
  {
    id: 'morte',
    nome: 'a morte: a do corpo e a da violência',
    // As causas de morte (mortes.json) leem as qualidades de quem joga e se quem elas citam ainda vive; a empresa sente a falta de quem mandava.
    le: [...TERRA_AQUI, 'lugar.exterior', 'lugar.pais_rico', 'eu.*', ...PATRIMONIO, 'pais.pib', 'pais.populacao', 'empresa.dependencia', 'empresa.demanda', 'empresa.nome', 'empresa.genero', 'empresa.holding', 'empresa.caixa', 'empresa.vivo', 'lugar.capital', 'pais.saude', 'pais.epoca', 'pais.violencia', 'pais.fr_*', 'pessoa.nome', 'pessoa.vivo'],
    escreve: ['eu.vivo', 'eu.morte', 'empresa.valor', 'empresa.demanda'],
  },
  {
    id: 'amor',
    nome: 'o amor que aparece, o namoro que esfria, a hora de sair da casa dos pais e a do fundo da família',
    le: [...PATRIMONIO, 'eu.classe_origem', 'pessoa.ausente', 'pessoa.dinheiro', 'pessoa.rompido', 'eu.independente', 'eu.mora_com_pais', 'eu.casa_propria', 'eu.renda', 'eu.paquera', 'eu.namoro', 'eu.casado', 'eu.aparencia', 'eu.traco', 'eu.pai_mae', 'eu.sem_filhos', 'eu.familia_completa', 'eu.filhos', 'eu.fila_adocao', 'eu.genero', 'pessoa.genero', 'pessoa.nascimento', 'pessoa.vinculo', 'pessoa.vivo', 'pessoa.doente', 'pessoa.magoa', 'pessoa.quer_casar'],
    escreve: ['agenda', 'eu.independente', 'eu.mora_com_pais'],
  },
  { id: 'iniciativas', nome: 'o que os personagens resolvem fazer (o conteúdo)', le: ['*'], escreve: ['*'] },
  { id: 'diretor', nome: 'o storylet do ano, o agendado ou a linha curta (o conteúdo)', le: ['*'], escreve: ['*'] },
] as const satisfies readonly EtapaDoAno[];

export type IdEtapa = (typeof ETAPAS_DO_ANO)[number]['id'];

/** Um caminho declarado cobre outro: iguais, ou um deles termina em `*` e o outro começa como ele. */
export function cobre(a: string, b: string): boolean {
  if (a === b) return true;
  if (a.endsWith('*') && b.startsWith(a.slice(0, -1))) return true;
  return b.endsWith('*') && a.startsWith(b.slice(0, -1));
}

export interface Dependencia {
  /** A etapa que escreve. */
  de: IdEtapa;
  /** O que ela escreve e a outra lê. */
  caminhos: string[];
}

/**
 * A ordem como dado: para cada etapa, o que ela lê que outra escreve. Se quem escreve vem antes no ano, a etapa lê o
 * valor deste ano (`doAno`); se vem depois (ou é ela mesma), lê o do ano passado (`doAnoPassado`).
 */
export function dependenciasDoAno(etapas: readonly EtapaDoAno[] = ETAPAS_DO_ANO): { etapa: IdEtapa; doAno: Dependencia[]; doAnoPassado: Dependencia[] }[] {
  return etapas.map((x, i) => {
    const doAno: Dependencia[] = [];
    const doAnoPassado: Dependencia[] = [];
    etapas.forEach((y, j) => {
      const caminhos = y.escreve.filter((w) => x.le.some((r) => cobre(r, w)));
      if (caminhos.length === 0) return;
      (j < i ? doAno : doAnoPassado).push({ de: y.id as IdEtapa, caminhos });
    });
    return { etapa: x.id as IdEtapa, doAno, doAnoPassado };
  });
}

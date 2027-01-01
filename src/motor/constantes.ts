/** Constantes do formato, sem dependências (o navegador não precisa carregar o Zod). */
export const ATRIBUTOS = ['saude', 'felicidade', 'inteligencia', 'aparencia'] as const;
export type Atributo = (typeof ATRIBUTOS)[number];

/** Pessoas que nascem com a vida. */
export const PAPEIS_FIXOS = ['mae', 'pai', 'avo', 'amigo'] as const;
/** Pessoas e bichos que um efeito cria no meio da vida. */
export const PAPEIS_NOVOS = ['amor', 'filho', 'paixao', 'pet'] as const;
/**
 * A rede (a missão Ω): pessoas que o motor põe e tira da vida, não um efeito do conteúdo. Os irmãos nascem com a
 * família (os mais novos, depois), o ex é o amor que foi embora e continua existindo, o colega e o chefe vêm com o
 * trabalho; o dono da concorrente (`rival`) e o gestor que dirige a empresa com quem joga (`gestor`) vêm com a empresa
 * (bloco H6); quem aprende a fechar a casa com você (`aprendiz`) vem com a noite do coral (compromissos.ts); os seis
 * rivais de quem chegou ao topo (`opositor` a `opositor6`) vêm com o topo (topo.ts). O conteúdo que fala de um deles pede `"<papel>.vivo"` na condição: sem a pessoa, a condição não vale.
 */
export const PAPEIS_DA_REDE = ['irmao', 'ex', 'colega', 'chefe', 'aprendiz', 'rival', 'gestor', 'opositor'] as const;
export const PAPEIS = [...PAPEIS_FIXOS, ...PAPEIS_NOVOS, ...PAPEIS_DA_REDE] as const;
export type Papel = (typeof PAPEIS)[number];
export type PapelNovo = (typeof PAPEIS_NOVOS)[number];
/** Quem um efeito do conteúdo faz chegar à vida (`personagens`): os papéis novos e o irmão que nasce depois de quem joga. */
export const PAPEIS_QUE_CHEGAM = [...PAPEIS_NOVOS, 'irmao'] as const;
export type PapelQueChega = (typeof PAPEIS_QUE_CHEGAM)[number];

/**
 * Os filhos de quem joga, em ordem de chegada: o primeiro é `filho` (o papel do conteúdo) e os seguintes, `filho2` a
 * `filho4`. O id não muda de pessoa: o livro, as condições (`filho.idade`) e o texto antigo continuam valendo. O
 * conteúdo com `ator: ["filho"]` vale para qualquer um deles.
 */
export const FILHOS = ['filho', 'filho2', 'filho3', 'filho4'] as const;
export const MAX_FILHOS = FILHOS.length;
/** No texto, {cacula} ({cacula:o|a}) é o filho mais novo; {filho} é sempre o primeiro, e {ator}, o filho de quem se trata. */
export const CACULA = 'cacula';
/** O velório é do ano da morte: o de qualquer pessoa, e o da avó que criou quem joga (I-500). */
export const ehVelorio = (id: string): boolean => id === 'luto' || id === 'vo_partiu' || id.startsWith('luto_');
/** Quem joga e a outra pessoa da cena, na concordância do plural: {nos:os dois|as duas}. */
export const NOS = 'nos';

/**
 * Qualidades que são só o estado da vida: quase toda cena do casal pede `namoro`, e toda cena do filho pede `pai_mae`. Elas
 * são pré-requisito, não porquê: "Porque aos 18, você começou a namorar" embaixo de uma foto de viagem não explica a foto.
 */
export const SO_ESTADO: ReadonlySet<string> = new Set(['namoro', 'casado', 'pai_mae', 'cursando', 'formado']);
/** As profissões que pedem diploma (um teste confere com mundo.json › carreiras): quem está numa delas usa o que estudou. */
export const OFICIOS_COM_DIPLOMA: ReadonlySet<string> = new Set(['professor', 'professor_universitario', 'enfermeiro', 'medico', 'dentista', 'psicologo', 'advogado', 'juiz', 'delegado', 'diplomata', 'engenheiro', 'arquiteto', 'cientista_dados', 'contador', 'analista_investimentos', 'bancario', 'jornalista', 'publicitario', 'veterinario', 'agronomo', 'pesquisador']);
/** O setor em que qualquer trabalho já é da área do curso (a produtora de vídeo para quem fez artes). */
export const SETOR_DO_CURSO: Readonly<Record<string, string>> = { saude: 'saude', tecnologia: 'tecnologia', educacao: 'educacao', negocios: 'financas', artes: 'cultura' };
/** O primeiro emprego de quem se formou, pelo curso (o efeito `emprego: "da_area"`): vale a primeira cujos requisitos a pessoa cumpre. */
export const PRIMEIRO_OFICIO: Readonly<Record<string, readonly string[]>> = { saude: ['medico', 'enfermeiro'], tecnologia: ['programador'], educacao: ['professor'], negocios: ['contador'], direito: ['advogado'], engenharia: ['engenheiro'], artes: ['publicitario'] };
/** O emprego de quem aceita o que aparecer (o efeito `emprego: "o_que_aparecer"`): portas que abrem sem diploma. Sorteia uma que a pessoa consiga fazer. */
export const O_QUE_APARECER = ['vendedor', 'garcom', 'cozinheiro', 'telemarketing', 'operario', 'seguranca', 'cabeleireiro', 'pedreiro', 'domestica', 'caixa', 'gari', 'cuidador', 'administrativo'] as const;
/** Quem trabalha por conta: sem carteira assinada e sem chefe. */
export const OFICIOS_POR_CONTA: ReadonlySet<string> = new Set(['entregador', 'motorista_app', 'jogador_futebol', 'cantor', 'ator', 'influenciador', 'modelo', 'escritor', 'atleta', 'feirante']);
/** O cargo a partir do qual a profissão é um negócio próprio (dono de oficina, sócio do escritório): dali em diante, sem chefe. Um teste confere com mundo.json › carreiras. */
export const CARGO_DE_DONO: Readonly<Record<string, number>> = { entregador: 2, motorista_app: 2, pedreiro: 3, cabeleireiro: 2, eletricista: 3, mecanico: 2, dentista: 1, advogado: 3, arquiteto: 2, contador: 2, analista_investimentos: 2, publicitario: 2, veterinario: 1, mecanico_de_baterias: 2, domestica: 3, caminhoneiro: 2, costureira: 3, feirante: 2 };
/** Quem contou o segredo, na revelação (segredos.ts): o texto chama essa pessoa de {fonte} ({fonte.quem}, {fonte:ele|ela}). */
export const FONTE = 'fonte';

export function ehFilho(id: string): boolean {
  return (FILHOS as readonly string[]).includes(id);
}

/**
 * Os irmãos de quem joga (`irmao` a `irmao5`): os mais velhos, do mais velho ao mais novo, e depois os que nasceram
 * depois de quem joga, na ordem em que chegaram.
 */
export const IRMAOS = ['irmao', 'irmao2', 'irmao3', 'irmao4', 'irmao5'] as const;
/** Os ex de quem joga, na ordem em que foram embora (`ex` a `ex3`); sem lugar, quem foi embora há mais tempo sai. */
export const EXES = ['ex', 'ex2', 'ex3'] as const;

/**
 * Os amigos de quem joga: o de infância (`amigo`, que nasce com a vida e tem a marca `de_infancia`) e os que a vida
 * adulta traz (`amigo2`, `amigo3`: o colega que ficou depois do emprego).
 */
export const AMIGOS = ['amigo', 'amigo2', 'amigo3'] as const;

/** O que o topo tem para perder (topo.ts). */
export const ALVOS_DO_TOPO = ['paises', 'fortuna', 'pesquisas', 'aliados', 'familia'] as const;
/**
 * Os rivais de quem chegou ao topo (topo.ts): seis pessoas com nome, rosto, jeito de atacar e memória do que quem joga
 * fez com cada uma. O conteúdo com `ator: ["opositor"]` vale para qualquer uma delas.
 */
export const OPOSITORES = ['opositor', 'opositor2', 'opositor3', 'opositor4', 'opositor5', 'opositor6'] as const;
export function ehOpositor(id: string): boolean {
  return (OPOSITORES as readonly string[]).includes(id);
}

export function ehAmigo(id: string): boolean {
  return (AMIGOS as readonly string[]).includes(id);
}
export function ehIrmao(id: string): boolean {
  return (IRMAOS as readonly string[]).includes(id);
}
export function ehEx(id: string): boolean {
  return (EXES as readonly string[]).includes(id);
}

/** Os papéis do conteúdo que valem para várias pessoas: `ator: ["filho"]` vale para cada filho, e o mesmo para irmão e ex. */
export const VARIOS: Readonly<Record<string, readonly string[]>> = { filho: FILHOS, irmao: IRMAOS, ex: EXES, amigo: AMIGOS, opositor: OPOSITORES };

/** O papel do conteúdo que a pessoa ocupa: `filho2` é um filho, `irmao3` é um irmão, `ex2` é um ex, `amigo2` é um amigo. */
export function papelBase(id: string): string {
  return ehFilho(id) ? 'filho' : ehIrmao(id) ? 'irmao' : ehEx(id) ? 'ex' : ehAmigo(id) ? 'amigo' : ehOpositor(id) ? 'opositor' : id;
}

/**
 * A situação dura em que a pessoa está hoje (I-360): a cena que fala dela tem a vez, em vez de disputar o ano com centenas
 * de outras. Quem passava vinte anos sem salário nunca via uma cena de emprego.
 */
export const SITUACOES = ['heranca', 'sem_trabalho', 'corpo', 'divida', 'salario_curto', 'aperto', 'tristeza', 'sonho', 'no_cargo', 'urna', 'negocio', 'posses'] as const;
export type Situacao = (typeof SITUACOES)[number];

/** Os países de fora com quem o Brasil negocia (mundo.json › estrangeiros): entidades que nascem com a vida. */
export const PARCEIROS = ['federacao', 'celeste', 'liga', 'pacto'] as const;
export type Parceiro = (typeof PARCEIROS)[number];

/**
 * As contas de fora, contrapartes do dinheiro que entra e sai das pessoas da vida (incremento "toda transferência
 * tem dois lados"): o setor privado (quem paga salário, vende, aluga e compra), o governo (imposto, auxílio, cargo
 * público, juro dos títulos), o sistema bancário (crédito e juros) e a família que não é personagem (os irmãos).
 * Por enquanto só existem no livro: viram entidades com balanço quando passarem a decidir alguma coisa.
 */
export const CONTAS_DE_FORA = ['mercado', 'tesouro', 'banco', 'parentes'] as const;
export type ContaDeFora = (typeof CONTAS_DE_FORA)[number];
/** As contas do país (moeda.ts): entidades com saldo, do lado de lá de todo dinheiro que vem de fora da vida. */
export const CONTAS = ['mercado', 'banco', 'tesouro', 'bc', 'exterior'] as const;
/** Os setores da economia (os de mundo.json › setores): cada um tem o seu mercado, com o ciclo de oferta e procura (negocio.ts). */
/** As áreas da faculdade (o curso com nome, como Computação, é da área tecnologia). */
export const CURSOS = ['saude', 'tecnologia', 'educacao', 'negocios', 'direito', 'engenharia', 'artes'] as const;

export const SETORES = ['comercio', 'servicos', 'industria', 'construcao', 'agro', 'tecnologia', 'saude', 'educacao', 'publico', 'transporte', 'financas', 'cultura'] as const;
export type Conta = (typeof CONTAS)[number];
/** Contraparte de uma mudança de dinheiro: uma entidade da vida, uma conta de fora ou a reavaliação (preço que mudou). */
export type Contraparte = ContaDeFora | 'reavaliacao' | (string & {});

/**
 * As modalidades de dívida (dividas.ts): o cheque especial (o crédito do dia a dia, que cobre a conta no vermelho),
 * o empréstimo que uma escolha fez, o financiamento de um imóvel (com o imóvel em garantia) e o acordo de uma
 * renegociação. Toda dívida de quem joga é um contrato de uma delas, com o banco como credor.
 */
export const MODALIDADES = ['credito', 'emprestimo', 'financiamento', 'acordo'] as const;
export type Modalidade = (typeof MODALIDADES)[number];

/** Entidades da vida: quem joga, as pessoas, o lugar, o país, os países de fora, a empresa (quando quem joga tem uma) e a ilha (o país que quem joga fundou). */
export const ENTIDADES = ['eu', ...PAPEIS, 'lugar', 'pais', ...PARCEIROS, 'empresa', 'ilha', 'lote'] as const;

/**
 * Como a coroa recebe (coroa.ts): o salário da Casa Real (fixo), uma parte dos impostos (uma fatia da arrecadação, que
 * anda com a economia) ou a taxa da coroa (um imposto a mais, só para ela).
 */
export const FORMAS_DA_COROA = ['salario', 'impostos', 'taxa'] as const;
export type FormaDaCoroa = (typeof FORMAS_DA_COROA)[number];
export type IdEntidade = (typeof ENTIDADES)[number];

/**
 * O que quem joga pede a uma pessoa (e ela decide, decisao.ts): dinheiro, um favor, o perdão, outra chance, que ela
 * pague o que deve, mais prazo para o que você deve, que aceite a sua ajuda, que ouça uma verdade.
 */
export const PEDIDOS = ['dinheiro', 'favor', 'perdao', 'chance', 'pagar', 'prazo', 'aceitar', 'ouvir'] as const;
export type Pedido = (typeof PEDIDOS)[number];

/** Os verbos da ficha do ano. */
export const VERBOS = ['estudar', 'trabalhar', 'saude', 'familia', 'sair', 'poupar'] as const;
export type Verbo = (typeof VERBOS)[number];

export const TIPOS_STORYLET = ['evento', 'acao', 'npc', 'jogada'] as const;
/**
 * Onde uma cena se passa, quando o texto não diz (a arte lê; `trabalho` é o lugar do ofício de quem joga). Os nomes são
 * os dos cenários de `src/arte/lugares.ts`, e um teste confere.
 */
export const PALCOS = ['casa', 'rua', 'trabalho', 'loja', 'cozinha', 'obra', 'fabrica', 'oficina', 'escritorio', 'hospital', 'escola', 'quartel', 'tribunal', 'laboratorio', 'banco', 'palco', 'estadio', 'roca', 'estrada', 'gabinete', 'orbita', 'velorio', 'prisao', 'praia', 'festa', 'bar', 'faculdade', 'aeroporto'] as const;
export type Palco = (typeof PALCOS)[number];
/** Os jeitos de uma ação livre (as jogadas do menu Agir). */
export const JEITOS_LIVRES = ['errada', 'arriscada', 'engracada', 'ousada'] as const;
export type JeitoLivre = (typeof JEITOS_LIVRES)[number];
export type TipoStorylet = (typeof TIPOS_STORYLET)[number];

/** Classes por patrimônio, da origem ao fim (as mesmas faixas nos dois lados). */
export const CLASSES = ['extrema_pobreza', 'pobre', 'remediada', 'media', 'rica', 'muito_rica', 'bilionaria', 'trilionaria'] as const;
export type Classe = (typeof CLASSES)[number];

export const TIPOS_FAMILIA = ['acolhedora', 'conflituosa', 'religiosa', 'empreendedora'] as const;

/** O que cada pessoa da vida ama (o gosto sai do nome e do nascimento dela): o presente certo e o programa junto. */
export const GOSTOS = ['futebol', 'novela', 'pescaria', 'cozinha', 'musica', 'fe', 'plantas', 'jogos', 'livros', 'carros', 'viagem', 'danca', 'bichos', 'politica', 'artesanato'] as const;
export type Gosto = (typeof GOSTOS)[number];

/** Como cada pessoa está com quem joga, no ano: sai da mágoa, da saudade, da saúde e do vínculo. */
export const HUMORES = ['furia', 'magoa', 'abatimento', 'saudade', 'alegria', 'paz', 'distancia'] as const;
export type Humor = (typeof HUMORES)[number];
/** O que a pessoa acha de quem joga (relacoes.ts › visoesDe): as opiniões boas primeiro, depois as que doem. */
export const VISOES_BOAS = ['orgulho', 'presente', 'carinhoso', 'de_palavra', 'generoso', 'cuida_dos_filhos'] as const;
export const VISOES_RUINS = ['sumido', 'metido', 'interesseiro', 'cabeca_quente', 'sem_palavra', 'longe_dos_filhos', 'casado_com_o_trabalho', 'perdido'] as const;
export const VISOES = [...VISOES_BOAS, ...VISOES_RUINS] as const;
export type Visao = (typeof VISOES)[number];
export type TipoFamilia = (typeof TIPOS_FAMILIA)[number];

export const CATEGORIAS_MORTE = ['velhice', 'coracao', 'doenca', 'acidente', 'violencia'] as const;

/** Fases do ciclo da economia do país. Fora do normal, a fase é uma qualidade do país (`pais.recessao`). */
export const FASES = ['normal', 'expansao', 'recessao', 'crise'] as const;
export type Fase = (typeof FASES)[number];

/** As políticas do governo (pais.pol_impostos…), cada uma em três níveis: 0 baixo, 1 médio, 2 alto. */
export const POLITICAS = ['impostos', 'social', 'saude', 'educacao', 'seguranca', 'comercio', 'pesquisa', 'defesa', 'moeda', 'infraestrutura', 'ambiente', 'trabalho', 'cultura'] as const;
export type Politica = (typeof POLITICAS)[number];
export type CategoriaMorte = (typeof CATEGORIAS_MORTE)[number];

/** Onde o dinheiro investido fica: cada classe rende conforme a fase do país. */
export const ATIVOS = ['renda_fixa', 'acoes', 'fii', 'dolar', 'cripto'] as const;
export type Ativo = (typeof ATIVOS)[number];
/** Ordem de resgate quando falta dinheiro: o mais fácil de vender primeiro. */
export const LIQUIDEZ: readonly Ativo[] = ['renda_fixa', 'dolar', 'fii', 'acoes', 'cripto'];
/** Perfil de investidor: para onde vai o dinheiro novo. */
export const PERFIS = ['conservador', 'moderado', 'arrojado'] as const;
export type Perfil = (typeof PERFIS)[number];
export const PERFIL_PADRAO: Perfil = 'moderado';
/** Padrão de vida: quanto da sobra do ano vira gasto (o resto fica na conta). */
export const PADROES = ['simples', 'confortavel', 'luxo'] as const;
export type Padrao = (typeof PADROES)[number];
export const PADRAO_PADRAO: Padrao = 'confortavel';
/** Quanto do valor da empresa vira dinheiro na conta de quem joga, por ano (reinvestir tudo, tirar um pouco, tirar bastante). */
/** Quanto do lucro do ano vira dividendo para os donos (negocio.ts): reinvestir tudo, um terço, mais da metade, quase tudo. */
export const RETIRADAS = [0, 0.3, 0.6, 0.9] as const;

/** As listas das frentes (frentes.json): os governos, as ideologias e as fés do mundo, o que falta num país, as áreas da pesquisa e das obras. */
export const REGIMES = ['democracia', 'parlamento', 'monarquia', 'partido', 'militar', 'teocracia', 'federacao', 'autoritario'] as const;
export const IDEOLOGIAS = ['liberal', 'conservadora', 'social', 'trabalhista', 'verde', 'nacionalista', 'tecnocrata', 'comunitaria'] as const;
export const FES = ['crista', 'muculmana', 'judaica', 'hindu', 'budista', 'tradicional', 'varias', 'nenhuma'] as const;
export const CARENCIAS = ['agua', 'energia', 'saude', 'escola', 'rede', 'transporte', 'comida', 'credito'] as const;
export const AREAS_DA_CIENCIA = ['saude', 'vida', 'energia', 'alimento', 'clima', 'computacao', 'robotica', 'materiais', 'mente', 'cidades', 'sociedade', 'espaco'] as const;
export const AREAS_DA_OBRA = ['saude', 'educacao', 'pobreza', 'violencia', 'renda', 'tecnologia', 'clima'] as const;

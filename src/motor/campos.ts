/**
 * Os campos de cada tipo de entidade e como ler um caminho ("mae.saude",
 * "lugar.desemprego", "fumante"). Sem ponto, o caminho é de quem joga (`eu`).
 * O que não é campo é qualidade (valor 0 quando não existe).
 */
import { PAIS_V, PESSOA_V, TEXTOS_V } from './atlas.ts';
import { ENSAIOS, PASTAS, PERGUNTAS, RAMO_IDS } from './fronteiras.ts';
import { AMIGOS, ATIVOS, CARGO_DE_DONO, CLASSES, CONTAS, ENTIDADES, FILHOS, OFICIOS_COM_DIPLOMA, OFICIOS_POR_CONTA, PARCEIROS, POLITICAS, PRIMEIRO_OFICIO, SETOR_DO_CURSO, papelBase } from './constantes.ts';
import { ANOS_DO_CURSO, HOLDING, BOLSA, GENTE_DE_ANTES, LONGO_PRAZO, MAX_EMPRESAS, MAX_FUNCIONARIOS, PAIS_EM_2026, PARTE_DA_CLASSE_NO_PIB, PARTE_DO_MERCADO_NO_PIB, RENDA_DE_ANTES, VALOR_POR_FUNCIONARIO } from './regras.ts';
import { deQuando, gostoDe, humorDe, visaoDe } from './relacoes.ts';
import type { Entidade, Entrada, EstadoVida, Qualidade } from './tipos.ts';
import { motivoDosVotos, precoDosVotos, votosDe, votosParaMaioria } from './votos.ts';

/** Sistemas do jogo: uma ação precisa mexer em pelo menos dois; um campo precisa ser lido por dois. */
export type Sistema = 'corpo' | 'humor' | 'mente' | 'dinheiro' | 'relacoes' | 'carreira' | 'carater' | 'origem' | 'mundo' | 'poder' | 'historia';

export interface DefCampo {
  tipo: 'num' | 'texto' | 'bool';
  sistema: Sistema;
  /** Calculado a partir do estado: só leitura. */
  derivado?: boolean;
  /** Em reais de hoje (o texto mostra como dinheiro). */
  reais?: boolean;
  /** Com centavos no texto (o dólar: R$ 6,80). */
  centavos?: boolean;
  /** Com casas decimais no texto (o IDH: 0,81). */
  casas?: number;
  /** Em milhões no texto (a população: 205 milhões). */
  milhoes?: boolean;
  /** Com ponto de milhar no texto (a população da ilha: 2.300). */
  milhar?: boolean;
  limites?: readonly [number, number];
  /**
   * O valor de quem não tem o campo (a confiança começa em 60). O estado guarda a diferença para a base: o livro
   * fecha (começo + variações = estado) e o save antigo vale sem migrar. `ler` devolve base + guardado, e os limites
   * são do valor lido.
   */
  base?: number;
}

const PESSOA: Record<string, DefCampo> = {
  ...Object.fromEntries([...TEXTOS_V, 'projeto_h', 'incubar_h', 'relatorio_h', 'rosto_h', 'consulta_h', 'diario_h', 'rotina_h', 'via_h', 'par_h', ...PASTAS.map(x => 'pasta_' + x)].map(k => [k, { tipo: 'texto', sistema: 'historia' } satisfies DefCampo])),
  ...Object.fromEntries([...PESSOA_V, 'ano_familia', 'filhos_inicio', 'teto_h', 'inicio_guia', 'ano_guia', 'convite_h', ...RAMO_IDS.map(x => 'plano_' + x)].map(k => [k, { tipo: 'num', sistema: 'historia' } satisfies DefCampo])),
  sisic: { tipo: 'texto', sistema: 'poder' },
  saude: { tipo: 'num', sistema: 'corpo', limites: [0, 100] },
  felicidade: { tipo: 'num', sistema: 'humor', limites: [0, 100] },
  inteligencia: { tipo: 'num', sistema: 'mente', limites: [0, 100] },
  aparencia: { tipo: 'num', sistema: 'corpo', limites: [0, 100] },
  /** De quem é a lacuna que esta vida ocupa, e onde foi (retorno.ts). */
  laco_nome: { tipo: 'texto', sistema: 'historia', derivado: true },
  laco_cidade: { tipo: 'texto', sistema: 'historia', derivado: true },
  /** O costume que quem joga começou na rua (ethnos.ts), e o que o texto diz dele: o nome, os anos e quem começou. */
  costume_da_rua: { tipo: 'texto', sistema: 'historia' },
  povo_costume: { tipo: 'texto', sistema: 'historia', derivado: true },
  povo_anos: { tipo: 'num', sistema: 'historia', derivado: true },
  povo_por: { tipo: 'texto', sistema: 'historia', derivado: true },
  /** O plano que ganhou mais tempo (projetos.ts › responderAoPrazo). */
  plano_esticado: { tipo: 'texto', sistema: 'historia' },
  /** O plano cuja conta não fecha (pronoia.ts): o objetivo, para o texto. */
  plano_apertado: { tipo: 'texto', sistema: 'historia', derivado: true },
  /** Quem da família já tinha o jeito de quem joga (eco.ts). */
  eco: { tipo: 'texto', sistema: 'historia', derivado: true },
  /** O último sonho (ou plano) que venceu sem acontecer: a cena do ano seguinte diz qual foi. */
  sonho_perdido: { tipo: 'texto', sistema: 'historia', derivado: true },
  plano_avisado: { tipo: 'texto', sistema: 'historia', derivado: true },
  /** Vínculo com quem joga (o afeto). */
  vinculo: { tipo: 'num', sistema: 'relacoes', limites: [0, 100] },
  /** A mágoa com quem joga (0 a 100): sobe com o que machucou, passa com o tempo no ritmo do perdão do traço e com desculpa, e puxa o vínculo para baixo. */
  magoa: { tipo: 'num', sistema: 'relacoes', limites: [0, 100] },
  /** A confiança em quem joga (0 a 100; começa em 60): promessa cumprida e ajuda sobem, mentira e sumiço na hora difícil derrubam. */
  confianca: { tipo: 'num', sistema: 'relacoes', limites: [0, 100], base: 60 },
  /** O negócio que a pessoa toca: a concorrente, para quem é dono dela (o papel `rival`, bloco H6). */
  negocio: { tipo: 'texto', sistema: 'carreira' },
  /** A jogada que o gestor propõe agora, em palavras (diretoria.ts): '' sem proposta. */
  proposta: { tipo: 'texto', sistema: 'dinheiro' },
  /** Anos sem contato com quem joga: zera quando vocês se falam (qualquer storylet com a pessoa), conta longe de casa. */
  sem_contato: { tipo: 'num', sistema: 'relacoes', limites: [0, 99] },
  /** 1 para quem mora longe porque foi embora da cidade onde você está. */
  saiu_daqui: { tipo: 'num', sistema: 'relacoes', derivado: true },
  /** Há quantos anos a pessoa morreu (0 para quem vive). */
  anos_da_partida: { tipo: 'num', sistema: 'relacoes', derivado: true },
  /** Há quantos anos acabou o último plano da pessoa, dando certo ou não (99 se faz mais de três, ou nunca teve). */
  plano_ha: { tipo: 'num', sistema: 'relacoes', derivado: true },
  /** Há quantos anos quem joga está sem salário (0 para quem tem um). */
  anos_parado: { tipo: 'num', sistema: 'carreira', derivado: true },
  /** O que a pessoa ama (GOSTOS), tirado do nome e do nascimento: o presente certo, o programa junto. */
  gosto: { tipo: 'texto', sistema: 'relacoes', derivado: true },
  /** O papel da pessoa, sem o número (a mãe, o irmão, o amigo): a frase que só serve para um deles. */
  papel: { tipo: 'texto', sistema: 'relacoes', derivado: true },
  /** Como a pessoa está com quem joga agora (HUMORES). */
  humor: { tipo: 'texto', sistema: 'relacoes', derivado: true },
  /** "de quando você …, aos N": a melhor coisa que quem joga fez com a pessoa (do livro-razão). */
  lembranca: { tipo: 'texto', sistema: 'historia', derivado: true },
  /** "de quando você …, aos N": o que mais machucou a pessoa. */
  magoa_de: { tipo: 'texto', sistema: 'historia', derivado: true },
  /** O que a pessoa acha de quem joga (VISOES), tirado do que ela viu e do que se sabe: '' enquanto não tem opinião. */
  visao: { tipo: 'texto', sistema: 'relacoes', derivado: true },
  /** O que a pessoa deve a quem joga, e o que quem joga deve a ela (as promissórias, promissorias.ts), e os anos de atraso entre vocês. */
  te_deve: { tipo: 'num', sistema: 'dinheiro', derivado: true, reais: true },
  /** As três esferas da influência (influencia.ts): a pessoal, a política e a de negócios, de 0 a 100. */
  /** A sobra (positiva) ou a falta de oferta no setor do trabalho, em % (negocio.ts › anoDosSetores). */
  sobra_no_setor: { tipo: 'num', sistema: 'carreira', derivado: true },
  voce_deve: { tipo: 'num', sistema: 'dinheiro', derivado: true, reais: true },
  atraso_da_divida: { tipo: 'num', sistema: 'relacoes', derivado: true },
  dinheiro: { tipo: 'num', sistema: 'dinheiro', reais: true },
  /** O que está investido, por classe (rende conforme a fase do país). */
  renda_fixa: { tipo: 'num', sistema: 'dinheiro', reais: true, limites: [0, Infinity] },
  acoes: { tipo: 'num', sistema: 'dinheiro', reais: true, limites: [0, Infinity] },
  fii: { tipo: 'num', sistema: 'dinheiro', reais: true, limites: [0, Infinity] },
  dolar: { tipo: 'num', sistema: 'dinheiro', reais: true, limites: [0, Infinity] },
  cripto: { tipo: 'num', sistema: 'dinheiro', reais: true, limites: [0, Infinity] },
  /** Soma das classes investidas. */
  investido: { tipo: 'num', sistema: 'dinheiro', derivado: true, reais: true },
  /** Perfil de investidor (conservador, moderado, arrojado): para onde vai o dinheiro novo. */
  perfil: { tipo: 'texto', sistema: 'dinheiro' },
  /** Padrão de vida (simples, confortavel, luxo): quanto da sobra do ano vira gasto. */
  padrao: { tipo: 'texto', sistema: 'dinheiro' },
  divida: { tipo: 'num', sistema: 'dinheiro', reais: true, limites: [0, Infinity] },
  /** Renda e custo anuais. */
  renda: { tipo: 'num', sistema: 'dinheiro', reais: true, limites: [0, Infinity] },
  custo: { tipo: 'num', sistema: 'dinheiro', reais: true, limites: [0, Infinity] },
  ocupacao: { tipo: 'texto', sistema: 'carreira' },
  /** Profissão escolhida na folha Carreira (id de mundo.json › carreiras) e o cargo nela (0 = o primeiro). */
  carreira: { tipo: 'texto', sistema: 'carreira' },
  nivel: { tipo: 'num', sistema: 'carreira', limites: [0, 5] },
  /** O nome no ofício (0 a 100, 50 no começo): o que quem trabalha na área diz de você. Pesa na promoção, na demissão e na próxima vaga. */
  notas: { tipo: 'num', sistema: 'mente', limites: [0, 100] },
  /** O rastro dos crimes (dike.ts): sobe a cada um e a cada ano, e é a chance de ser pego. */
  rastro: { tipo: 'num', sistema: 'carater', limites: [0, 100] },
  nome_no_oficio: { tipo: 'num', sistema: 'carreira', limites: [0, 100] },
  /**
   * O lugar no país (lugar.ts): a faixa da riqueza de quem joga (e da família, na juventude) na do país, de 0 (os 10%
   * mais pobres) a 9 (a pessoa mais rica do país), e a mais alta a que chegou. O motor escreve; o conteúdo lê.
   */
  /** Anos de adulto sem tentar nada que pudesse dar errado: zera na escolha com teste (vida.ts › rotinaNoHumor). */
  sem_arriscar: { tipo: 'num', sistema: 'humor', limites: [0, 99] },
  estrato: { tipo: 'num', sistema: 'dinheiro', limites: [0, 9] },
  estrato_max: { tipo: 'num', sistema: 'dinheiro', limites: [0, 9] },
  /** Quanto o mundo escuta você (0 a 100): dinheiro, cargo, fama, bens e mídia. Decide eleições e portas que se abrem. */
  influencia: { tipo: 'num', sistema: 'poder', limites: [0, 100] },
  /** Quanto gente que você não conhece sabe quem você é (0 a 100). */
  fama: { tipo: 'num', sistema: 'relacoes', limites: [0, 100] },
  /** Imagem pública (0 a 100): sobe com o que se faz pelos outros e cai com escândalo; pesa em toda eleição. No cargo, é a aprovação de quem governa: abaixo de POPULARIDADE_CRITICA, o cargo balança. */
  popularidade: { tipo: 'num', sistema: 'poder', limites: [0, 100] },
  /** Cargo de poder (id de mundo.json › cargos: vereador, prefeito, presidente, rei, ditador…) e anos de mandato que faltam. */
  cargo: { tipo: 'texto', sistema: 'poder' },
  mandato: { tipo: 'num', sistema: 'poder', limites: [0, 8] },
  /** Há quantos anos está neste cargo, contando a reeleição (0 fora dele). */
  anos_no_cargo: { tipo: 'num', sistema: 'poder', derivado: true },
  /** Para quem vai tudo quando quem joga morrer ('' = a lei: filho, senão sobrinho; amor, amigo, causa, pet). */
  testamento: { tipo: 'texto', sistema: 'historia' },
  /** Setor da economia em que a pessoa trabalha (id de mundo.json › setores). */
  setor: { tipo: 'texto', sistema: 'carreira' },
  /** Onde quem joga nasceu (só depois da primeira mudança de cidade) e onde ficou a casa própria (mudanca.ts). */
  cidade_natal: { tipo: 'texto', sistema: 'mundo' },
  casa_em: { tipo: 'texto', sistema: 'mundo' },
  /** Os países de que quem joga é cidadão, além do Brasil (os ids, separados por vírgula). */
  cidadania: { tipo: 'texto', sistema: 'mundo' },
  /** A cidade de quem mora longe de quem joga. */
  cidade: { tipo: 'texto', sistema: 'relacoes' },
  /** Área da faculdade (saude, tecnologia, educacao, negocios, engenharia, artes). */
  curso: { tipo: 'texto', sistema: 'mente' },
  /** Quantos anos de aula faltam para o diploma (medicina tem seis, engenharia cinco, os outros quatro); 0 é a formatura. */
  falta_do_curso: { tipo: 'num', sistema: 'mente', derivado: true },
  /** 1 para quem trabalha no que estudou (a profissão pede diploma, ou o setor é o do curso); 0 para o diploma que ficou de fora. */
  na_area: { tipo: 'num', sistema: 'mente', derivado: true },
  /** 1 para quem já trabalhou no que estudou, hoje ou antes: a proposta de quem acabou de se formar não é para essa pessoa. */
  ja_na_area: { tipo: 'num', sistema: 'mente', derivado: true },
  /** 1 para quem tem chefe: vive de salário, e não do próprio negócio, por conta ou da aposentadoria. */
  tem_chefe: { tipo: 'num', sistema: 'dinheiro', derivado: true },
  /** 1 para quem mora em prédio: o vizinho de cima, o síndico e o elevador só existem nele (I-518). */
  em_predio: { tipo: 'num', sistema: 'dinheiro', derivado: true },
  traco: { tipo: 'texto', sistema: 'carater' },
  /** Para que quem joga guarda o domingo: 'descanso', 'esporte', 'arte' ou 'voluntariado' (domingo.ts). */
  domingo: { tipo: 'texto', sistema: 'relacoes' },
  /** Para o que a pessoa chama num domingo livre, pelo jeito dela: 'esporte', 'arte' ou 'voluntariado'. */
  chama_para: { tipo: 'texto', sistema: 'relacoes', derivado: true },
  /** Como a pessoa quer morar: 'cuidado' (alguém por perto), 'privacidade' (a porta fechada) ou 'endereco' (a rua dela). */
  porta: { tipo: 'texto', sistema: 'relacoes', derivado: true },
  /** O nome de quem aprendeu a fechar a casa e ainda está na sua vida; vazio se ninguém (quemFechava). */
  quem_fechava: { tipo: 'texto', sistema: 'relacoes', derivado: true },
  /** Onde foi parar quem aprendeu com você: 'concorrente', 'longe' ou, vazio, a mesma casa (compromissos.ts). */
  destino: { tipo: 'texto', sistema: 'relacoes' },
  /** O sonho que a pessoa recebeu de quem joga (id de mundo.json › projetos com `sonho`, bloco S3): quem herda começa a vida com ele. */
  sonho: { tipo: 'texto', sistema: 'historia' },
  /** Origem de quem joga: classe (0 a 7), riqueza da família ao nascer e tipo de família. */
  classe_origem: { tipo: 'num', sistema: 'origem', limites: [0, 7] },
  /** O que a mãe e o pai de casa ganham por ano, juntos, mais 5% do que têm guardado: o que a família consegue pagar. */
  renda_da_casa: { tipo: 'num', sistema: 'origem', reais: true, derivado: true },
  riqueza_origem: { tipo: 'num', sistema: 'origem', reais: true },
  familia: { tipo: 'texto', sistema: 'origem' },
  /** Irmãos de quem joga: dividem a herança dos pais. */
  irmaos: { tipo: 'num', sistema: 'origem', limites: [0, 8] },
  /** Filhos que quem joga teve ou adotou (até 4): o conteúdo lê, e a herança se divide entre os vivos. */
  filhos: { tipo: 'num', sistema: 'relacoes', limites: [0, 4] },
  idade: { tipo: 'num', sistema: 'corpo', derivado: true },
  vivo: { tipo: 'bool', sistema: 'corpo', derivado: true },
  patrimonio: { tipo: 'num', sistema: 'dinheiro', derivado: true, reais: true },
  /** Classe atual (0 a 7) pelo patrimônio. */
  classe: { tipo: 'num', sistema: 'dinheiro', derivado: true },
  nome: { tipo: 'texto', sistema: 'relacoes', derivado: true },
  genero: { tipo: 'texto', sistema: 'relacoes', derivado: true },
  /** De quem você gosta: 'f', 'm' ou 'todos' (vem da origem; decide quem pode virar paixão ou amor). */
  gosta: { tipo: 'texto', sistema: 'relacoes' },
  /** A pessoa é do mesmo gênero que você: o casal não gera sozinho, e o filho vem da adoção ou da clínica. */
  mesmo_genero: { tipo: 'bool', sistema: 'relacoes', derivado: true },
  /** "sua mãe", "seu pai", "sua amiga Ana": o personagem como sujeito de uma frase. */
  quem: { tipo: 'texto', sistema: 'relacoes', derivado: true },
  /**
   * O pai ou a mãe que ficou sem o outro (morto há dois anos ou mais, ausente desde sempre, ou separados) e a avó: quem
   * pode namorar de novo e quem mora só. É da pessoa, não de quem joga (a marca `viuvo` é a viuvez de quem joga).
   */
  sozinho: { tipo: 'bool', sistema: 'relacoes', derivado: true },
  /** Quantas empresas quem joga tem (o grupo; 0 para os outros). */
  /** O que está parado na conta agora (sem o aplicado: para pagar, vale a conta e os investimentos, bolso.ts). */
  na_conta: { tipo: 'num', sistema: 'dinheiro', derivado: true, reais: true },
  /** A dívida que nem a conta nem os investimentos cobrem: quem tem o dinheiro à mão não está atolado (bolso.ts). */
  divida_descoberta: { tipo: 'num', sistema: 'dinheiro', derivado: true, reais: true },
  /** Quanto caiu na conta na herança deste ano ou do ano passado, quando ela muda alguma coisa (ao menos 30% do que se tem); senão, 0. */
  heranca: { tipo: 'num', sistema: 'dinheiro', derivado: true, reais: true },
  /** O que a aposentadoria pagaria hoje, por ano e por mês (`beneficioDe`). */
  beneficio: { tipo: 'num', sistema: 'dinheiro', derivado: true, reais: true },
  beneficio_mes: { tipo: 'num', sistema: 'dinheiro', derivado: true, reais: true },
  empresas: { tipo: 'num', sistema: 'dinheiro', derivado: true },
  /** Quanto quem joga emprestou ao governo em títulos do Tesouro (o valor que volta no vencimento; 0 para os outros). */
  titulos: { tipo: 'num', sistema: 'dinheiro', derivado: true, reais: true },
};

const LUGAR: Record<string, DefCampo> = {
  nome: { tipo: 'texto', sistema: 'mundo', derivado: true },
  uf: { tipo: 'texto', sistema: 'mundo' },
  regiao: { tipo: 'texto', sistema: 'mundo' },
  /** Taxa de desemprego (0,08 = 8%). */
  desemprego: { tipo: 'num', sistema: 'mundo', limites: [0, 1] },
  /** Custo de vida relativo à média do país (1 = média). */
  custo_vida: { tipo: 'num', sistema: 'mundo', limites: [0.3, 3] },
};

const PAIS: Record<string, DefCampo> = {
  ...Object.fromEntries([...PAIS_V, 'falhas_h', 'investido_h', 'carta_h', 'habitat_h', 'era', 'margem_era', 'dados_era', 'eco_era', 'potencia_era', ...PERGUNTAS.map(x => 'via_' + x),
    ...['pais', ...PARCEIROS].map(x => 'rede_' + x), ...ENSAIOS.flatMap(x => ['estudo_' + x.id, 'ano_' + x.id])].map(k => [k, { tipo: 'num', sistema: 'mundo' } satisfies DefCampo])),
  integradas_v: { tipo:'texto', sistema:'historia' },
  patentes_v: { tipo: 'texto', sistema: 'historia' },
  medidas_v: { tipo: 'texto', sistema: 'historia' },
  mensagem_era: { tipo: 'texto', sistema: 'historia' },
  nome: { tipo: 'texto', sistema: 'mundo', derivado: true },
  /** Inflação do último ano, em %. */
  inflacao: { tipo: 'num', sistema: 'mundo' },
  /** O dinheiro que circula acima (ou abaixo) do que a economia precisa, em % (moeda.ts): acende a inflação e aquece o crescimento do ano seguinte. */
  moeda: { tipo: 'num', sistema: 'mundo' },
  /** Quanto cada classe de investimento rendeu no último ano, em % acima da inflação ("pais.ret_acoes": { "max": -20 } é a bolsa despencando). */
  ret_renda_fixa: { tipo: 'num', sistema: 'mundo' },
  ret_acoes: { tipo: 'num', sistema: 'mundo' },
  ret_fii: { tipo: 'num', sistema: 'mundo' },
  ret_dolar: { tipo: 'num', sistema: 'mundo' },
  ret_cripto: { tipo: 'num', sistema: 'mundo' },
  /** Empurrão de quem governa na economia (−3 a 3): decretos que aquecem ou esfriam o ciclo. Some com o tempo. */
  impulso: { tipo: 'num', sistema: 'mundo', limites: [-3, 3] },
  /** O país vivo (pais.ts): crescimento do PIB (% ao ano), desemprego (%), Selic (%), dívida pública (% do PIB). */
  crescimento: { tipo: 'num', sistema: 'mundo', limites: [-15, 15] },
  desemprego: { tipo: 'num', sistema: 'mundo', limites: [0, 40] },
  juros: { tipo: 'num', sistema: 'mundo', limites: [0, 60] },
  divida: { tipo: 'num', sistema: 'mundo', limites: [0, 300] },
  /** Gente na pobreza (%), homicídios por 100 mil, saúde e educação públicas (índices de 0 a 100). */
  pobreza: { tipo: 'num', sistema: 'mundo', limites: [0, 100] },
  violencia: { tipo: 'num', sistema: 'mundo', limites: [0, 100] },
  saude: { tipo: 'num', sistema: 'mundo', limites: [0, 100] },
  educacao: { tipo: 'num', sistema: 'mundo', limites: [0, 100] },
  /** A tecnologia do país (0 a 100): o estoque que a ciência paga pelo Tesouro e a escola constroem devagar (pesquisa.ts). */
  tecnologia: { tipo: 'num', sistema: 'mundo', limites: [0, 100] },
  /** O que já se inventou, somado, e a época que isso abriu (eras.ts › o número em mundo.json › eras). */
  saber: { tipo: 'num', sistema: 'mundo', limites: [0, Infinity] },
  /** O quanto o país acredita em quem manda e nas regras (doxa.ts): no estado, o desvio de 50. */
  crenca: { tipo: 'num', sistema: 'poder', limites: [0, 100], base: 50 },
  epoca: { tipo: 'num', sistema: 'mundo', limites: [0, 20] },
  /** A capacidade das Forças Armadas (0 a 100): anda com a política de defesa e a tecnologia, e os sistemas encomendados somam (guerra.ts). */
  defesa: { tipo: 'num', sistema: 'poder', limites: [0, 100] },
  /** O Brasil está em guerra: algum país de fora tem a qualidade `guerra` (guerra.ts). */
  guerra: { tipo: 'bool', sistema: 'poder', derivado: true },
  /** Aprovação do governo (%): decide a reeleição; quando quem governa é quem joga, é a popularidade dele. */
  aprovacao: { tipo: 'num', sistema: 'poder', limites: [0, 100] },
  /** Quem governa: o id de um bloco (mundo.json › governos), 'regime' ou 'voce'. */
  governo: { tipo: 'texto', sistema: 'poder' },
  /** As políticas em vigor (pol_impostos, pol_comercio…; 0 baixo, 1 médio, 2 alto): mundo.json › politicas. Saem da lista, para nenhuma virar qualidade por esquecimento. */
  ...Object.fromEntries(POLITICAS.map((p): [string, DefCampo] => [`pol_${p}`, { tipo: 'num', sistema: 'poder', limites: [0, 2] }])),
  /** Ano de eleição geral (2026, 2030…): o voto aparece. */
  eleicao: { tipo: 'bool', sistema: 'poder', derivado: true },
  /** Ano de eleição na cidade (2028, 2032…): a Câmara e a prefeitura. */
  eleicao_municipal: { tipo: 'bool', sistema: 'poder', derivado: true },
  /** Como a coroa do Brasil recebe (FORMAS_DA_COROA; '' é o salário da Casa Real): fica com o país, e quem herda a coroa herda a regra. */
  coroa: { tipo: 'texto', sistema: 'poder' },
  /** O dólar em reais de hoje: anda com o mundo lá fora, a dívida e os juros daqui; pesa na inflação, no investimento em dólar e nas empresas que exportam ou importam. */
  cambio: { tipo: 'num', sistema: 'mundo', reais: true, centavos: true, limites: [1.5, 20] },
  /** O tamanho do país (pais.ts): o PIB em reais de hoje, que anda com o crescimento, e a população, que anda com a transição demográfica, a saúde e a pobreza. */
  pib: { tipo: 'num', sistema: 'mundo', reais: true },
  /**
   * A pessoa mais rica do país e a maior empresa (lugar.ts › anoDosGrandes): o nome de quem está em primeiro nas
   * listas, para o motor contar quando muda e o conteúdo falar dela ("você" quando é quem joga ou uma empresa dele).
   */
  mais_rico: { tipo: 'texto', sistema: 'mundo' },
  maior_empresa: { tipo: 'texto', sistema: 'mundo' },
  /** O que o grupo de quem joga adiciona ao PIB (o valor adicionado dele, em % do PIB; demonstracoes.ts). */
  peso_do_grupo: { tipo: 'num', sistema: 'mundo', limites: [0, 100], casas: 2 },
  populacao: { tipo: 'num', sistema: 'mundo', milhoes: true },
  /** A renda por pessoa para onde o país vai com políticas médias (pais.ts › tendenciaDe): anda com a fronteira do mundo. */
  renda_potencial: { tipo: 'num', sistema: 'mundo', reais: true },
  /** Derivados do resto (campos.ts › indicadoresDoPais): o PIB por habitante, a desigualdade (Gini, 0 a 1) e o desenvolvimento humano (IDH, 0 a 1, como o da ONU). */
  pib_per_capita: { tipo: 'num', sistema: 'mundo', derivado: true, reais: true },
  /** Quanto falta (em %) para o país chegar à renda que as políticas médias permitem. */
  folego: { tipo: 'num', sistema: 'mundo', derivado: true },
  gini: { tipo: 'num', sistema: 'mundo', derivado: true, casas: 2 },
  idh: { tipo: 'num', sistema: 'mundo', derivado: true, casas: 2 },
};

/** A ilha (coroa.ts): o país que quem joga fundou no Pacífico, com população, PIB e o imposto de sempre (ILHA.imposto). */
const ILHA: Record<string, DefCampo> = {
  nome: { tipo: 'texto', sistema: 'mundo', derivado: true },
  /** Gente morando lá: cresce com a ilha reconhecida e encolhe com a taxa da coroa. */
  populacao: { tipo: 'num', sistema: 'mundo', limites: [0, Infinity], milhar: true },
  /** O PIB em reais de hoje: a população vezes a renda por pessoa, que cresce todo ano. */
  pib: { tipo: 'num', sistema: 'mundo', reais: true, limites: [0, Infinity] },
  pib_per_capita: { tipo: 'num', sistema: 'mundo', derivado: true, reais: true },
  /** Como a coroa da ilha recebe (FORMAS_DA_COROA; '' é o salário). */
  coroa: { tipo: 'texto', sistema: 'poder' },
};

/** Paridade de poder de compra: um real compra mais aqui do que o câmbio diz (o IDH usa a renda em dólares PPC). */
const PPC = 1.6;

/**
 * Os indicadores do país, derivados das estatísticas: o PIB per capita (PIB ÷ população); o Gini, que sobe com a
 * pobreza e cai com a escola (0,52 com as estatísticas de hoje); e o IDH, a média geométrica da saúde (a expectativa
 * de vida), da educação e da renda (PIB per capita em dólares PPC, na escala da ONU): 0,77 com as de hoje.
 */
export function indicadoresDoPais(pais: Entidade): { pibPerCapita: number; gini: number; idh: number } {
  const n = pais.n;
  const pibPerCapita = (n['pib'] ?? 0) / Math.max(1, n['populacao'] ?? 1);
  const gini = Math.max(0.25, Math.min(0.75, 0.52 + 0.005 * ((n['pobreza'] ?? 25) - 25) - 0.0015 * ((n['educacao'] ?? 50) - 50)));
  const expectativa = 62 + 0.3 * (n['saude'] ?? 50);
  const saude = Math.max(0.01, Math.min(1, (expectativa - 20) / 65));
  const educacao = Math.max(0.01, Math.min(1, 0.4 + 0.0056 * (n['educacao'] ?? 50)));
  const dolares = Math.max(100, (pibPerCapita / Math.max(1, n['cambio'] ?? 5)) * PPC);
  const renda = Math.max(0.01, Math.min(1, (Math.log(dolares) - Math.log(100)) / (Math.log(75000) - Math.log(100))));
  return { pibPerCapita, gini, idh: Math.cbrt(saude * educacao * renda) };
}

/** O valor de uma série de verdade num ano, com o ritmo constante entre dois pontos (e o do trecho da ponta, fora deles). */
export function naSerie(serie: readonly (readonly [number, number])[], ano: number): number {
  let i = serie.findIndex(([a]) => a >= ano);
  i = i < 0 ? serie.length - 1 : Math.max(1, i);
  const [a0, v0] = serie[i - 1]!;
  const [a1, v1] = serie[i]!;
  return v0 * (v1 / v0) ** ((ano - a0) / (a1 - a0));
}
/** Quanta gente o país tinha num ano que já passou (os censos). */
export const genteEm = (ano: number): number => naSerie(GENTE_DE_ANTES, ano) * 1e6;

/**
 * A fronteira de produtividade, como índice (1 em 2026; tende a 8,2): o avanço de cada ano desacelera. Antes de 2026, é
 * o que cada pessoa do país produzia de verdade, diante de hoje.
 */
export function fronteiraEm(ano: number): number {
  const t = ano - 2026;
  if (t < 0) return naSerie(RENDA_DE_ANTES, ano);
  return Math.exp((LONGO_PRAZO.fronteira2026 / 100) * LONGO_PRAZO.escala * (1 - Math.exp(-t / LONGO_PRAZO.escala)));
}

/**
 * Quanto se ganha a mais (ou a menos) do que em 2026 pelo mesmo trabalho: a renda por pessoa do país diante da renda
 * de 2026 do mundo dele (entre 0,3 e 30). O salário de entrada da carreira, o do cargo eletivo, o da Casa Real do
 * Brasil e o do herdeiro adulto usam o índice; o de quem já trabalha anda com a tendência (trabalho.ts, pais.ts ›
 * tendenciaDe). Quem nasce, nasce em 2026, com o índice em 1. No mundo que seguiu o caminho comum é o PIB per capita
 * sobre o de 2026; no save de antes da renda potencial (a renda dele vira a potencial), é o do ano em que ele está.
 */
/** O piso (um salário mínimo), o teto do INSS e o do serviço público, por ano, em reais de hoje. */
const PISO_DO_INSS = 20_000;
const TETO_DO_INSS = 98_000;
const TETO_DO_SERVIDOR = 400_000;
const ANOS_DE_SERVICO_PUBLICO = 20;

/** Quem vive do próprio negócio: tem empresa que o sustenta e nenhuma profissão. Quem abriu a loja e arrumou emprego vive do emprego. */
export const viveDoProprioNegocio = (eu: Entidade): boolean => !eu.t['carreira'] && Boolean(eu.q['empreendedor'] || eu.q['socio'] || eu.q['herdeiro_negocio']);

/** Trabalha no que estudou: a profissão pede diploma, ou o setor é o do curso. */
export const naArea = (eu: Entidade): boolean => Boolean(eu.q['formado']) && (eu.n['renda'] ?? 0) > 0 && (OFICIOS_COM_DIPLOMA.has(eu.t['carreira'] ?? '') || (PRIMEIRO_OFICIO[eu.t['curso'] ?? ''] ?? []).includes(eu.t['carreira'] ?? '') || SETOR_DO_CURSO[eu.t['curso'] ?? ''] === eu.t['setor']);

/** Já exerceu o que estudou (do livro): o engenheiro sênior demitido aos 43 não volta como trainee recém-formado (I-512). */
function jaNaArea(e: EstadoVida, eu: Entidade): boolean {
  if (!eu.q['formado']) return false;
  if (naArea(eu)) return true;
  const daArea = PRIMEIRO_OFICIO[eu.t['curso'] ?? ''] ?? [];
  return e.historico.some((h) => h.mudancas?.some((m) => m.c === 'eu.carreira' && typeof m.t === 'string' && (OFICIOS_COM_DIPLOMA.has(m.t) || daArea.includes(m.t))));
}

/** Tem chefe: vive de salário (nem do próprio negócio, nem dono no ofício, nem por conta, nem de um cargo, nem da aposentadoria). */
export const temChefe = (eu: Entidade): boolean => (eu.n['renda'] ?? 0) > 0 && (eu.n['nivel'] ?? 0) < (CARGO_DE_DONO[eu.t['carreira'] ?? ''] ?? Infinity) && !eu.q['aposentado'] && !eu.t['cargo'] && !viveDoProprioNegocio(eu) && !OFICIOS_POR_CONTA.has(eu.t['carreira'] ?? '') && Boolean(eu.t['carreira'] || eu.q['clt'] || eu.q['servidor']);

/**
 * A entrada do livro com este número (I-451). O número não é a posição: as contas do ano abrem antes das notícias e fecham
 * depois, e uma causa em cada três, lida pela posição, caía na entrada vizinha. Procura perto de onde ela deveria estar.
 */
export function entradaDe(e: EstadoVida, id: number | null | undefined): Entrada | undefined {
  if (id === null || id === undefined || id < 0) return undefined;
  const h = e.historico;
  const meio = Math.min(id, h.length - 1);
  for (let d = 0; d <= h.length; d++) {
    if (h[meio - d]?.id === id) return h[meio - d];
    if (h[meio + d]?.id === id) return h[meio + d];
  }
  return undefined;
}

/** Quanto a última herança pôs na conta (ou tirou da dívida), se foi há no máximo um ano e se mudou o que quem joga tem. */
function herancaRecente(e: EstadoVida, eu: Entidade): number {
  const q = eu.q['herdou'];
  if (!q || q.causa === null || e.idade - q.idade > 1) return 0;
  const h = entradaDe(e, q.causa);
  if (!h || h.tipo === 'nascimento') return 0;
  const veio = (h.mudancas ?? []).reduce((s, m) => s + (m.c === 'eu.dinheiro' ? Math.max(0, m.d ?? 0) : m.c === 'eu.divida' ? Math.max(0, -(m.d ?? 0)) : 0), 0);
  return veio >= 0.3 * Math.max(0, patrimonioTotal(e)) ? veio : 0;
}

const mediaCache = new WeakMap<EstadoVida, { n: number; renda: number; media: number }>();

/**
 * A média do que o trabalho pagou, ano a ano, dos 18 até hoje (os anos sem renda não contam), refeita pelo livro: a renda
 * de hoje menos cada mudança dela. Quem foi gerente por dezesseis anos e terminou fazendo reforma não se aposenta com o
 * salário da reforma (I-497).
 */
export function mediaDosSalarios(e: EstadoVida): number {
  const agora = e.entidades['eu']?.n['renda'] ?? 0;
  const velho = mediaCache.get(e);
  if (velho && velho.n === e.historico.length && velho.renda === agora) return velho.media;
  let r = agora;
  for (const h of e.historico) for (const m of h.mudancas ?? []) if (m.c === 'eu.renda') r -= m.d ?? 0;
  let soma = 0;
  let anos = 0;
  let idade = e.historico[0]?.idade ?? e.idade;
  const fechar = (ate: number): void => {
    for (; idade < ate; idade++) {
      if (idade < 18 || r <= 0) continue;
      soma += r;
      anos++;
    }
  };
  for (const h of e.historico) {
    fechar(h.idade);
    for (const m of h.mudancas ?? []) if (m.c === 'eu.renda') r += m.d ?? 0;
  }
  fechar(e.idade + 1);
  const media = anos > 0 ? soma / anos : agora;
  mediaCache.set(e, { n: e.historico.length, renda: agora, media });
  return media;
}

/**
 * A aposentadoria sai do que a vida de trabalho pagou: 80% da média dos salários, do salário mínimo ao teto do INSS. O que o serviço público paga a mais vem
 * com o tempo nele, inteiro aos vinte anos: quem passou no concurso aos 57 não leva aos 62 a pensão de uma carreira.
 */
export function beneficioDe(eu: Entidade, idade: number, media = eu.n['renda'] ?? 0): number {
  const renda = 0.7 * (eu.n['renda'] ?? 0);
  const inss = Math.max(PISO_DO_INSS, Math.min(TETO_DO_INSS, 0.8 * media));
  const servidor = eu.q['servidor'];
  if (!servidor) return Math.round(inss);
  const inteira = Math.max(60_000, Math.min(TETO_DO_SERVIDOR, renda));
  return Math.round(inss + (inteira - inss) * Math.min(1, Math.max(0, idade - servidor.idade) / ANOS_DE_SERVICO_PUBLICO));
}

export function indiceDeSalarios(e: EstadoVida): number {
  const n = e.entidades['pais']?.n;
  const potencial = n?.['renda_potencial'];
  if (!n || n['pib'] === undefined || n['populacao'] === undefined || !potencial) return 1;
  const porPessoa = n['pib'] / Math.max(1, n['populacao']);
  return Math.max(0.3, Math.min(30, (porPessoa / potencial) * LONGO_PRAZO.nivel * fronteiraEm(e.ano)));
}

/** O que o mercado comporta de dinheiro aplicado de um só dono: uma parte do PIB (os R$ 5 trilhões de 2026). */
export function capacidadeDoMercado(e: EstadoVida): number {
  return PARTE_DO_MERCADO_NO_PIB * (e.entidades['pais']?.n['pib'] ?? PAIS_EM_2026.pib);
}

/**
 * O mercado é compartilhado pela carteira pessoal, pela dupla do valor e pela tesouraria do SISIC.
 * Acima do que o mercado comporta, só a parte que cabe rende (ou perde): `parteQueCabe` é essa fração, a mesma para a
 * carteira e para a holding (economia.ts e valor.ts).
 */
export function aplicadoNoMercado(e: EstadoVida): number {
  const n = e.entidades['eu']?.n ?? {};
  let total = 0;
  for (const a of ATIVOS) total += Math.max(0, n[a] ?? 0);
  for (const emp of empresasDe(e)) {
    if (emp.q['holding'] && emp.q['dupla_do_valor']) total += Math.max(0, emp.n['caixa'] ?? 0);
    else total += caixaDeTesouraria(e,emp);
  }
  return total;
}
/** Quanto do que uma licitação paga por ano fica de garantia, presa até o contrato acabar. */
export const GARANTIA = 0.05;
/** O caixa desta empresa preso como garantia de contratos públicos (dela ou de quem ela afiançou). */
export function garantiasDe(e: EstadoVida, x: Entidade): number {
  const pais = e.entidades['pais'];
  if (!pais) return 0;
  const ref = refDaEmpresa(x);
  let v = 0;
  for (const k in pais.t) if (k.startsWith('ft_licg_') && pais.t[k] === ref) v += Math.round((pais.n[`fr_licv_${k.slice(8)}`] ?? 0) * GARANTIA);
  return v;
}
/** O bônus que quem joga mandou para a pesquisa e está no caixa desta empresa. O save de antes guardava um só, no país. */
export function bonusGuardado(e: EstadoVida, x: Entidade): number {
  const pais = e.entidades['pais'];
  const antigo = pais?.t['ft_extra_de'] === refDaEmpresa(x) ? (pais.n['fr_ciencia_extra'] ?? 0) : 0;
  return (x.n['fr_bonus_ciencia'] ?? 0) + antigo;
}
/**
 * O dinheiro do caixa que já tem dono (a auditoria de 27/12): a garantia das obras públicas e o bônus da pesquisa. Nenhuma
 * saída por vontade (dividendo, salário, recompra, aporte, obra, compra) mexe nele; as contas do ano, sim.
 */
export const presoDe = (e: EstadoVida, x: Entidade): number => garantiasDe(e, x) + bonusGuardado(e, x);
/** O que dá para tirar do caixa por vontade própria, até o último real que não está preso. */
export const caixaSolto = (e: EstadoVida, x: Entidade): number => Math.max(0, (x.n['caixa'] ?? 0) - presoDe(e, x));

/** O que uma empresa guarda antes de gastar por conta própria: os meses de custos e o que está preso. */
export function reservaOperacional(e: EstadoVida, emp: Entidade, custos = (emp.n['receita'] ?? 0) - (emp.n['lucro'] ?? 0)): number {
  const preso = presoDe(e, emp);
  if (emp.q['holding']) return estruturaDaHolding(e, emp) * 1.25 + preso;
  const pais = e.entidades['pais'];
  const meses = pais?.q['crise'] ? 6 : pais?.q['recessao'] || (emp.n['divida'] ?? 0) > 0 ? 4 : 3;
  const perfil = e.entidades.eu?.t.sisic === 'geral' && e.entidades.eu?.t.prioridade_v;
  const creditoCaro = e.entidades.eu?.t.sisic === 'geral' && (pais?.n.juros ?? 0) - (pais?.n.inflacao ?? 0) >= 20;
  const extra = perfil === 'caixa' ? 3 : creditoCaro ? 2 : perfil === 'crescer' && meses === 3 ? -1 : 0;
  return Math.max(0, custos) * (meses + extra) / 12 + ((emp.n.receber_v ?? 0) + (emp.n.fatura ?? 0)) * .15 + preso;
}

// Tesouraria nacional de liquidez diária. Separa o giro, a dívida e
// os recebíveis expostos a atrasos. A política só nasce no mandato amplo.
export function caixaDeTesouraria(e:EstadoVida, x:Entidade):number {
  const t = e.entidades.eu?.t;
  if (t?.sisic !== 'geral' || t.tesouraria_v !== 'sim' || x.t.pais || x.q.dupla_do_valor) return 0;
  const giro = reservaOperacional(e,x);
  const livre = (x.n.caixa ?? 0) - giro - (x.n.divida ?? 0) - (x.n.receber_v ?? 0);
  const fracao = t.prioridade_v === 'crescer' ? .45 : t.prioridade_v === 'caixa' ? .9 : .7;
  return livre >= 10000 ? Math.floor(livre * fracao) : 0;
}
export function parteQueCabe(e: EstadoVida): number {
  const aplicado = aplicadoNoMercado(e);
  const cabe = capacidadeDoMercado(e);
  return aplicado > cabe ? cabe / aplicado : 1;
}

/** A parte de uma classe da carteira que rende: a do mercado inteiro e, nas classes pequenas, a do tamanho delas (cripto e fundos imobiliários). */
export function parteQueCabeNaClasse(e: EstadoVida, classe: string, geral = parteQueCabe(e)): number {
  const parte = (PARTE_DA_CLASSE_NO_PIB as Record<string, number | undefined>)[classe];
  const naClasse = Math.max(0, e.entidades['eu']?.n[classe] ?? 0);
  if (parte === undefined || naClasse <= 0) return geral;
  const tamanho = parte * (e.entidades['pais']?.n['pib'] ?? PAIS_EM_2026.pib);
  return Math.min(geral, tamanho / naClasse);
}

/** Um bloco de fora (mundo.json › estrangeiros): a economia dele e a relação com o Brasil. */
const ESTRANGEIRO: Record<string, DefCampo> = {
  nome: { tipo: 'texto', sistema: 'mundo', derivado: true },
  /** O que ele compra do Brasil ("soja, minério e carne"), para o texto. */
  produtos: { tipo: 'texto', sistema: 'mundo' },
  /** Quem está no bloco ("países da OCX") e a cidade em que se trabalha, estuda e negocia lá, para o texto. */
  paises: { tipo: 'texto', sistema: 'mundo' },
  cidade: { tipo: 'texto', sistema: 'mundo' },
  /** Quanto a economia dele cresceu no último ano (%): puxa o que o Brasil vende para lá. */
  crescimento: { tipo: 'num', sistema: 'mundo', limites: [-15, 15] },
  /** A relação com o Brasil (0 hostil, 100 aliado): abaixo de 35, o risco de sanção cresce; acima de 70, o acordo fica à vista. */
  relacao: { tipo: 'num', sistema: 'poder', limites: [0, 100] },
};

/** Um bem de quem joga (bem1, bem2…): imóvel, veículo, luxo, mídia. */
const BEM: Record<string, DefCampo> = {
  nome: { tipo: 'texto', sistema: 'dinheiro', derivado: true },
  /** Id em mundo.json › bens. */
  item: { tipo: 'texto', sistema: 'dinheiro' },
  valor: { tipo: 'num', sistema: 'dinheiro', reais: true, limites: [0, Infinity] },
  /** O que falta pagar do financiamento. */
  financiado: { tipo: 'num', sistema: 'dinheiro', reais: true, limites: [0, Infinity] },
  /** Quanto morar aqui tirou do custo de vida (volta quando sai). */
  economia: { tipo: 'num', sistema: 'dinheiro', reais: true, limites: [0, Infinity] },
};

/**
 * Uma dívida de quem joga (dividas.ts): `ctr0` é o cheque especial; `ctr<entrada>`, o empréstimo, o financiamento ou o
 * acordo que aquela entrada do livro fez. O credor é o banco.
 */
const CONTRATO: Record<string, DefCampo> = {
  nome: { tipo: 'texto', sistema: 'dinheiro', derivado: true },
  /** credito, emprestimo, financiamento ou acordo (constantes.ts › MODALIDADES). */
  modalidade: { tipo: 'texto', sistema: 'dinheiro' },
  /** Quem tem a receber: o banco (uma conta de fora, por enquanto). */
  credor: { tipo: 'texto', sistema: 'dinheiro' },
  /** O bem que garante o financiamento (vai a leilão se o contrato atrasar). */
  garantia: { tipo: 'texto', sistema: 'dinheiro' },
  /** A entrada do livro que fez a dívida: o porquê do atraso, do leilão e do nome sujo. */
  origem: { tipo: 'texto', sistema: 'historia' },
  /** O que falta pagar. */
  saldo: { tipo: 'num', sistema: 'dinheiro', reais: true, limites: [0, Infinity] },
  /** A parcela do ano (financiamento e acordo; o crédito do dia a dia não tem). */
  parcela: { tipo: 'num', sistema: 'dinheiro', reais: true, limites: [0, Infinity] },
  /** Anos seguidos em atraso (0 = em dia). */
  atraso: { tipo: 'num', sistema: 'dinheiro', limites: [0, 99] },
};

/**
 * Um título do Tesouro de quem joga (tesouro.ts): `tit<entrada>` é o dinheiro que aquela entrada do livro emprestou ao
 * governo. O devedor é o tesouro; o cupom cai na conta todo ano e o valor volta no vencimento.
 */
const TITULO: Record<string, DefCampo> = {
  nome: { tipo: 'texto', sistema: 'dinheiro', derivado: true },
  /** O que volta no vencimento (e a base do cupom). */
  valor: { tipo: 'num', sistema: 'dinheiro', reais: true, limites: [0, Infinity] },
  /** O cupom do ano, em % do valor acima da inflação, já sem o imposto: travado na compra. */
  taxa: { tipo: 'num', sistema: 'dinheiro', limites: [0, 100] },
  /** O ano em que o valor volta. */
  vencimento: { tipo: 'num', sistema: 'dinheiro' },
  /** A entrada do livro que comprou (ou a herança que trouxe): o porquê do vencimento. */
  origem: { tipo: 'texto', sistema: 'historia' },
};

/**
 * Um empréstimo entre quem joga e outra pessoa (promissorias.ts): `prm<entrada>` é o dinheiro que aquela entrada do livro
 * emprestou. Quem emprestou e quem deve vão pelo número da pessoa ("eu" para quem joga).
 */
const PROMISSORIA: Record<string, DefCampo> = {
  nome: { tipo: 'texto', sistema: 'dinheiro', derivado: true },
  credor: { tipo: 'texto', sistema: 'relacoes' },
  devedor: { tipo: 'texto', sistema: 'relacoes' },
  /** A entrada do livro que fez a dívida: o porquê do atraso, da quitação e do calote. */
  origem: { tipo: 'texto', sistema: 'historia' },
  /** O que falta pagar. */
  saldo: { tipo: 'num', sistema: 'dinheiro', reais: true, limites: [0, Infinity] },
  /** A parcela do ano. */
  parcela: { tipo: 'num', sistema: 'dinheiro', reais: true, limites: [0, Infinity] },
  /** O ano combinado para acabar de pagar. */
  vencimento: { tipo: 'num', sistema: 'dinheiro' },
  /** Anos seguidos sem pagar a parcela (0 = em dia). */
  atraso: { tipo: 'num', sistema: 'relacoes', limites: [0, 99] },
};

/**
 * O que quem joga prometeu a alguém (compromissos.ts): `cmp<entrada>`. `com` é o número da pessoa (não o papel: a vaga
 * que muda de dono não leva a promessa), `casa` é o trabalho em que foi prometido, e `trato` diz o que se deve.
 */
const COMPROMISSO: Record<string, DefCampo> = {
  nome: { tipo: 'texto', sistema: 'relacoes', derivado: true },
  com: { tipo: 'texto', sistema: 'relacoes' },
  casa: { tipo: 'texto', sistema: 'carreira' },
  /** troca (a noite que você deve) ou ensino (quem está aprendendo com você). */
  trato: { tipo: 'texto', sistema: 'relacoes' },
  /** A entrada do livro em que se prometeu. */
  origem: { tipo: 'texto', sistema: 'historia' },
  /** O ano combinado. */
  prazo: { tipo: 'num', sistema: 'relacoes' },
};

/** A ordem de mandar o caixa para cima que a subsidiária contestou (recursos.ts): `rec<entrada>`. */
const RECURSO: Record<string, DefCampo> = {
  nome: { tipo: 'texto', sistema: 'poder', derivado: true },
  /** O número da empresa que contestou. */
  empresa: { tipo: 'texto', sistema: 'dinheiro' },
  valor: { tipo: 'num', sistema: 'dinheiro', reais: true },
  prazo: { tipo: 'num', sistema: 'poder' },
};

/** O estoque de uma oficina, por modelo, número e lado (pares.ts): `lote`. */
const LOTE: Record<string, DefCampo> = {
  nome: { tipo: 'texto', sistema: 'dinheiro', derivado: true },
  modelo: { tipo: 'texto', sistema: 'dinheiro' },
  numero: { tipo: 'texto', sistema: 'dinheiro' },
  esquerdos: { tipo: 'num', sistema: 'dinheiro', limites: [0, Infinity] },
  direitos: { tipo: 'num', sistema: 'dinheiro', limites: [0, Infinity] },
  prometidos: { tipo: 'num', sistema: 'relacoes' },
  vendidos: { tipo: 'num', sistema: 'dinheiro', limites: [0, Infinity] },
  trocas: { tipo: 'num', sistema: 'historia' },
  /** Pares que se prometeu e a prateleira não tinha. */
  faltaram: { tipo: 'num', sistema: 'relacoes', derivado: true },
};

/**
 * A unidade operacional (unidades.ts, missão Capitalismo vivo, I-158): o estabelecimento de uma pessoa jurídica (a
 * fábrica, a loja, o laboratório), com a empresa dona pelo número dela, a forma, a cidade, a capacidade que vende (a
 * da empresa é a soma das unidades que produzem), a obra que fica pronta no ano que vem e, na unidade de apoio, o porte
 * (a estrutura por ano). Não é uma subsidiária: não tem caixa, nem sócios, nem dívida.
 */
const UNIDADE: Record<string, DefCampo> = {
  nome: { tipo: 'texto', sistema: 'dinheiro', derivado: true },
  empresa: { tipo: 'texto', sistema: 'dinheiro' },
  forma: { tipo: 'texto', sistema: 'dinheiro' },
  cidade: { tipo: 'texto', sistema: 'mundo' },
  capacidade: { tipo: 'num', sistema: 'dinheiro', reais: true },
  obra: { tipo: 'num', sistema: 'dinheiro', reais: true },
  porte: { tipo: 'num', sistema: 'dinheiro', reais: true },
};

/** Os mercados de cada setor (negocio.ts › anoDosSetores): a oferta relativa e a obra que fica pronta no ano que vem, em % (100 é o equilíbrio). */
const SETOR: Record<string, DefCampo> = {
  nome: { tipo: 'texto', sistema: 'mundo', derivado: true },
  oferta: { tipo: 'num', sistema: 'mundo' },
  obra: { tipo: 'num', sistema: 'mundo' },
};

/** As contas do país (moeda.ts): as empresas e as famílias, os bancos, o governo, o Banco Central e lá fora. */
const CONTA: Record<string, DefCampo> = {
  nome: { tipo: 'texto', sistema: 'dinheiro', derivado: true },
  /** O saldo em reais de hoje: positivo é dinheiro que ela tem; negativo, o que ela criou (os bancos, o Banco Central). */
  dinheiro: { tipo: 'num', sistema: 'dinheiro' },
};

const EMPRESA: Record<string, DefCampo> = {
  nucleo: { tipo: 'texto', sistema: 'carreira' },
  ...Object.fromEntries(['compra_v','ano_compra_v','esperado_v','receber_v','base_v','fatura','fatura_custo','fatura_ano','produto_v','idade_v','atendidos_v'].map(k => [k, { tipo: 'num', sistema: 'dinheiro' } satisfies DefCampo])),
  modelo_v: { tipo: 'texto', sistema: 'dinheiro' },
  ano_recompra_v: { tipo: 'num', sistema: 'dinheiro' },
  plano_v: { tipo: 'texto', sistema: 'dinheiro' },
  clientes_h: { tipo: 'num', sistema: 'dinheiro' },
  /** Recomprar a maioria cabe no bolso de quem joga? (1 ou 0; a história da oferta contra quem joga, bloco H7). */
  recompra_cabe: { tipo: 'num', sistema: 'dinheiro', derivado: true },
  /** Os seus votos em 10.000 e os lotes que decidem quem manda (controle.ts). */
  votos_seus: { tipo: 'num', sistema: 'poder', derivado: true, milhar: true },
  votos_a_comprar: { tipo: 'num', sistema: 'poder', derivado: true, milhar: true },
  votos_a_cancelar: { tipo: 'num', sistema: 'poder', derivado: true, milhar: true },
  votos_do_empate: { tipo: 'num', sistema: 'poder', derivado: true, milhar: true },
  preco_de_comprar: { tipo: 'num', sistema: 'dinheiro', derivado: true, reais: true },
  preco_de_cancelar: { tipo: 'num', sistema: 'dinheiro', derivado: true, reais: true },
  comprar_votos_cabe: { tipo: 'num', sistema: 'dinheiro', derivado: true },
  cancelar_votos_cabe: { tipo: 'num', sistema: 'dinheiro', derivado: true },
  /** A sobra (positiva) ou a falta de oferta no setor dela, em % (negocio.ts › anoDosSetores). */
  sobra_no_setor: { tipo: 'num', sistema: 'carreira', derivado: true },
  /** O que a empresa deve aos bancos (negocio.ts): paga o juro e 10% por ano, do caixa. */
  divida: { tipo: 'num', sistema: 'dinheiro' },
  /** A força da concorrente principal (50 é a média do setor): disputa a clientela com a qualidade e a marca de quem joga. */
  concorrente: { tipo: 'num', sistema: 'carreira', limites: [0, 100] },
  nome: { tipo: 'texto', sistema: 'carreira', derivado: true },
  /** Anos desde a fundação. */
  idade: { tipo: 'num', sistema: 'carreira', derivado: true },
  /** Setor da economia (id de mundo.json › setores): o quanto ela cresce, balança e sente o ciclo. */
  setor: { tipo: 'texto', sistema: 'carreira' },
  /** Quanto a empresa vale inteira (a parte de quem joga é valor × participacao). */
  valor: { tipo: 'num', sistema: 'dinheiro', reais: true, limites: [0, Infinity] },
  /** O lucro do último ano, depois do imposto (negativo é prejuízo): vendas − custos − marketing − P&D − imposto (negocio.ts). */
  lucro: { tipo: 'num', sistema: 'dinheiro', reais: true },
  /** O dinheiro da empresa: entra o que ela vende, saem os custos, o imposto, as obras e os dividendos (nunca fica negativo no fim do ano). */
  caixa: { tipo: 'num', sistema: 'dinheiro', reais: true },
  /** O que ela vendeu no último ano. */
  receita: { tipo: 'num', sistema: 'dinheiro', reais: true },
  sisic_receita: { tipo: 'num', sistema: 'dinheiro', reais: true },
  sisic_perdas: { tipo: 'num', sistema: 'dinheiro', limites: [0, Infinity] },
  /** O imposto que ela pagou no último ano (vai para o Tesouro e baixa a dívida do país). */
  impostos: { tipo: 'num', sistema: 'dinheiro', reais: true },
  /** O que o mercado quer comprar dela por ano, ao preço médio: anda com a tração, o ciclo, a qualidade e a marca. */
  demanda: { tipo: 'num', sistema: 'dinheiro', reais: true, limites: [0, Infinity] },
  /** O que ela consegue entregar por ano, ao preço médio: só cresce com obra. */
  capacidade: { tipo: 'num', sistema: 'dinheiro', reais: true, limites: [0, Infinity] },
  /** A capacidade em construção (fica pronta no ano seguinte). */
  obra: { tipo: 'num', sistema: 'dinheiro', reais: true, limites: [0, Infinity] },
  /** Quanto do que ela entrega o mercado quer (acima de 1, fila de pedido; abaixo, estrutura parada), no fim do último ano. */
  ocupacao: { tipo: 'num', sistema: 'carreira', limites: [0, 10] },
  /** O produto (0 a 100): anda com o P&D, a tecnologia do país e o salário. */
  qualidade: { tipo: 'num', sistema: 'carreira', limites: [0, 100] },
  /** O nome na praça (0 a 100): anda com o marketing, a qualidade, a fama de quem manda e a mídia própria. */
  marca: { tipo: 'num', sistema: 'carreira', limites: [0, 100] },
  /** As verbas, como fração das vendas: marketing e pesquisa e desenvolvimento. */
  marketing: { tipo: 'num', sistema: 'dinheiro', limites: [0, 0.1] },
  pd: { tipo: 'num', sistema: 'dinheiro', limites: [0, 0.1] },
  /** O preço: popular, medio ou premium (negocio.ts › PRECOS). */
  preco: { tipo: 'texto', sistema: 'dinheiro' },
  /** O salário: piso, mercado ou acima (negocio.ts › SALARIOS). */
  salario: { tipo: 'texto', sistema: 'carreira' },
  /** O país de fora para onde ela vende ('' = só aqui). */
  exporta: { tipo: 'texto', sistema: 'mundo' },
  /** A ordem de quem joga à empresa que cuida do patrimônio dele (gestora.ts): 'cuidar' ou 'crescer'; '' = não cuida. */
  gestao: { tipo: 'texto', sistema: 'dinheiro' },
  /** O ritmo em que ela vem crescendo, em % ao ano: muda devagar, e tocar a empresa empurra para cima. */
  tracao: { tipo: 'num', sistema: 'carreira', limites: [-30, 80] },
  /** A parte de quem joga (1 = toda; sócios e investidores ficam com o resto). */
  participacao: { tipo: 'num', sistema: 'dinheiro', limites: [0, 1] },
  /** Quanto do lucro do ano vai para os donos como dividendo (0 = reinveste tudo no caixa). */
  retirada: { tipo: 'num', sistema: 'dinheiro', limites: [0, 1] },
  /** Gente trabalhando lá: as vendas pela produtividade do setor (os empregos mexem no desemprego da cidade). */
  funcionarios: { tipo: 'num', sistema: 'carreira', limites: [0, 3_000_000] },
  /**
   * Quanto ela depende de quem manda nela (0 = anda sozinha; 100 = tudo passa pela sua mesa): o talento de quem manda pesa
   * na tração nessa proporção, a morte de quem manda custa valor e quem compra desconta.
   */
  dependencia: { tipo: 'num', sistema: 'poder', limites: [0, 100] },
  /**
   * As marcas que ela absorveu antes de as subsidiárias serem pessoas jurídicas (a missão Capitalismo vivo): ficam dentro
   * do valor dela, e vender uma dá dinheiro sem largar o resto. As compras de agora criam subsidiárias de verdade.
   */
  subsidiarias: { tipo: 'num', sistema: 'poder', limites: [0, Infinity] },
  /** Quem controla: 'eu' (quem joga), '#<registro>' (outra empresa), 'p<número>' (uma pessoa) ou 'mercado' (o capital disperso). A parte dela é `participacao`. */
  dona: { tipo: 'texto', sistema: 'poder' },
  /** O país de fora em que a filial vende (um dos quatro; vazio: o Brasil). */
  pais: { tipo: 'texto', sistema: 'mundo' },
  /** A mídia do grupo em que a empresa põe a campanha (o id dela; vazio: o mercado). */
  anuncia: { tipo: 'texto', sistema: 'dinheiro' },
  /** Quem decide o dia a dia (governanca.ts): manual, consultiva, delegada ou autonoma; e o jeito que o conselho recebeu. */
  autonomia: { tipo: 'texto', sistema: 'poder' },
  mandato: { tipo: 'texto', sistema: 'poder' },
  /** A segunda sócia, se houver (uma empresa ou quem joga): a associada, a minoritária, a outra metade da joint venture. */
  socia: { tipo: 'texto', sistema: 'poder' },
  /** A parte da segunda sócia (a soma com a da controladora não passa de 1; o resto é do mercado). */
  participacao_socia: { tipo: 'num', sistema: 'dinheiro', limites: [0, 1] },
  /** O que as participações dela em outras empresas valem (a holding), pela parte de cada uma: calculado de baixo para cima. */
  participacoes: { tipo: 'num', sistema: 'dinheiro', derivado: true, reais: true },
  /** A parte de quem joga, direta e indireta (pela holding e pelas sócias), de 0 a 1. */
  parte_efetiva: { tipo: 'num', sistema: 'dinheiro', derivado: true },
  /** As subsidiárias do grupo inteiro: as pequenas, dentro do valor de cada empresa, e as de verdade. */
  subsidiarias_do_grupo: { tipo: 'num', sistema: 'dinheiro', derivado: true },
  /** Há quantos anos a geração do produto está nas lojas (negocio.ts › idadeDoProduto). */
  produto_idade: { tipo: 'num', sistema: 'dinheiro', derivado: true },
};

export function camposDe(ent: string): Record<string, DefCampo> {
  if (ent === 'lugar') return LUGAR;
  if (ent === 'pais') return PAIS;
  if (ent === 'ilha') return ILHA;
  if (ent.startsWith('empresa')) return EMPRESA;
  if ((PARCEIROS as readonly string[]).includes(ent)) return ESTRANGEIRO;
  if (ent.startsWith('bem')) return BEM;
  if (ent.startsWith('ctr')) return CONTRATO;
  if (ent.startsWith('tit')) return TITULO;
  if (ent.startsWith('prm')) return PROMISSORIA;
  if (ent.startsWith('cmp')) return COMPROMISSO;
  if (ent.startsWith('rec')) return RECURSO;
  if (ent.startsWith('lote')) return LOTE;
  if ((CONTAS as readonly string[]).includes(ent)) return CONTA;
  if (ent.startsWith('setor_')) return SETOR;
  if (ent.startsWith('unidade')) return UNIDADE;
  return PESSOA;
}

const ENTIDADES_VALIDAS = new Set<string>([...ENTIDADES, 'ator']);

export function entidadeValida(ent: string): boolean {
  return ENTIDADES_VALIDAS.has(ent);
}

export interface Caminho {
  ent: string;
  campo: string;
}

export function separar(caminho: string): Caminho {
  const i = caminho.indexOf('.');
  return i < 0 ? { ent: 'eu', campo: caminho } : { ent: caminho.slice(0, i), campo: caminho.slice(i + 1) };
}

/** Definição do campo, ou undefined quando o nome é de uma qualidade. */
/** Os campos das frentes (frentes.ts): um por país, pesquisa, obra e órgão, com o nome saído do conteúdo. `fr_` é número, `ft_`, texto. */
const FRENTE_NUMERO: DefCampo = { tipo: 'num', sistema: 'mundo', limites: [-Infinity, Infinity] };
const FRENTE_TEXTO: DefCampo = { tipo: 'texto', sistema: 'mundo' };

export function defCampo(ent: string, campo: string): DefCampo | undefined {
  if (campo.startsWith('fr_')) return FRENTE_NUMERO;
  if (campo.startsWith('ft_')) return FRENTE_TEXTO;
  return camposDe(ent)[campo];
}

/** Resolve `ator` para o papel ligado ao storylet. */
export function entidadeDe(ent: string, ator: string | undefined): string {
  return ent === 'ator' ? (ator ?? 'ator') : ent;
}

/** Os filhos que existem (vivos ou não), na ordem de chegada. */
export function filhosDe(e: EstadoVida): Entidade[] {
  return FILHOS.map((id) => e.entidades[id]).filter((x): x is Entidade => x !== undefined);
}

/** Os filhos vivos, do mais velho para o mais novo (quem herda primeiro). */
export function filhosVivos(e: EstadoVida): Entidade[] {
  return filhosDe(e)
    .filter((x) => x.vivo !== false && !x.q['ausente'] && x.nascimento !== undefined && e.ano - x.nascimento >= 0)
    .sort((a, b) => a.nascimento! - b.nascimento!);
}

const COM_QUINTAL: ReadonlySet<string> = new Set(['casa', 'mansao']);
const COM_PALACIO: ReadonlySet<string> = new Set(['governador', 'presidente', 'rei', 'ditador']);
/** Mora em prédio quem não tem casa com quintal, não mora no palácio do cargo nem na casa grande da família. */
function moraEmPredio(e: EstadoVida, eu: Entidade): boolean {
  if (COM_PALACIO.has(eu.t['cargo'] ?? '')) return false;
  const lar = Object.values(e.entidades).find((b) => b.tipo === 'bem' && b.q['moradia']);
  return lar ? !COM_QUINTAL.has(lar.t['item'] ?? '') : (eu.n['classe_origem'] ?? 0) < 5 || Boolean(eu.q['independente']);
}

/** O filho mais novo (vivo, se houver): quem o texto chama de {cacula}. Sem filho nenhum, o papel "filho". */
export function caculaDe(e: EstadoVida): string {
  return filhosVivos(e).at(-1)?.id ?? filhosDe(e).at(-1)?.id ?? 'filho';
}

/**
 * Há quantos anos a qualidade existe, pelo calendário. Dentro de uma vida é o mesmo que a idade de agora menos a idade
 * em que ela veio; na vida de quem herda, a marca herdada guarda a idade de quem morreu, e só o ano continua certo (o
 * velório da avó chegava quando o neto fazia a idade que a mãe tinha na morte dela).
 */
export function anosDaMarca(e: EstadoVida, q: Qualidade): number {
  return e.ano - q.ano;
}

export function idadeDe(e: EstadoVida, en: Entidade): number {
  if (en.nascimento === undefined) return 0;
  return (en.vivo === false && en.morte !== undefined ? en.morte : e.ano) - en.nascimento;
}

/** Tudo o que está investido, somando as classes. */
export function investidoDe(en: Entidade): number {
  let total = 0;
  for (const a of ATIVOS) total += en.n[a] ?? 0;
  return total;
}

/** O que a pessoa tem fora de empresa: conta, investimentos, menos a dívida. */
export function patrimonioDe(en: Entidade): number {
  return (en.n['dinheiro'] ?? 0) + investidoDe(en) - (en.n['divida'] ?? 0);
}

/**
 * As empresas de quem joga: primeiro a que ele cuida de perto (`empresa`, a
 * que o conteúdo chama de "a empresa"), depois as outras (`empresa2`…).
 */
export function empresasDe(e: EstadoVida): Entidade[] {
  // Pelos lugares, e não por todas as entidades: é chamado a cada leitura do patrimônio.
  const saida: Entidade[] = [];
  for (const id of LUGARES_DE_EMPRESA) {
    const x = e.entidades[id];
    if (x && x.tipo === 'empresa' && x.vivo !== false) saida.push(x);
  }
  return saida;
}

/** Os lugares das empresas de quem joga: `empresa` (a que ele cuida de perto) e `empresa2`…`empresa5`. */
export const LUGARES_DE_EMPRESA: readonly string[] = Array.from({ length: MAX_EMPRESAS }, (_, i) => (i === 0 ? 'empresa' : `empresa${i + 1}`));

/** `empresa` é 1, `empresa2` é 2… */
export function ordemDaEmpresa(id: string): number {
  return Number(id.slice('empresa'.length) || 1);
}

// ---------------------------------------------------------------- a propriedade (missão Capitalismo vivo, I-156 e I-157)

/** A referência de uma empresa na propriedade de outra: '#' e o número permanente dela. */
export function refDaEmpresa(emp: Entidade): string {
  return `#${emp.registro ?? 0}`;
}

/** A empresa com este número permanente (viva ou não), pelo registro. */
export function empresaDoRegistro(e: EstadoVida, ref: string | undefined): Entidade | undefined {
  if (!ref || ref[0] !== '#') return undefined;
  const r = Number(ref.slice(1));
  for (const id in e.entidades) {
    const x = e.entidades[id]!;
    if (x.tipo === 'empresa' && x.registro === r) return x;
  }
  return undefined;
}

/**
 * Quem controla a empresa: o que está escrito, ou (a empresa de antes da propriedade escrita, num save antigo) quem joga
 * nos lugares do grupo dele e o mercado nos outros.
 */
export function donaDe(emp: Entidade): string {
  return emp.t['dona'] || (LUGARES.has(emp.id) ? QUEM_JOGA : 'mercado');
}
const LUGARES = new Set<string>(Array.from({ length: MAX_EMPRESAS }, (_, i) => (i === 0 ? 'empresa' : `empresa${i + 1}`)));

/**
 * A parte de `quem` ('eu', '#<registro>' ou 'p<número>') na empresa, direta e indireta: a da controladora e a da sócia,
 * e, quando uma delas é outra empresa, a parte de `quem` nela vezes a dela. Um ciclo de propriedade (proibido, e o
 * invariante acusa) para no primeiro passo repetido em vez de girar para sempre.
 */
export function parteEfetiva(e: EstadoVida, emp: Entidade, quem = QUEM_JOGA, visitadas: ReadonlySet<string> = new Set()): number {
  if (visitadas.has(emp.id)) return 0;
  const vistas = new Set(visitadas).add(emp.id);
  let total = 0;
  const pares: [string, number][] = [[donaDe(emp), emp.n['participacao'] ?? 1]];
  if (emp.t['socia']) pares.push([emp.t['socia'], emp.n['participacao_socia'] ?? 0]);
  for (const [dona, parte] of pares) {
    if (!(parte > 0)) continue;
    if (dona === quem) total += parte;
    else if (dona[0] === '#') {
      const acima = empresaDoRegistro(e, dona);
      if (acima && acima.vivo !== false) total += parte * parteEfetiva(e, acima, quem, vistas);
    }
  }
  return Math.min(1, total);
}

/** Todas as empresas vivas do mundo: as do grupo de quem joga, as concorrentes e as que ele tem só uma parte. */
export function todasAsEmpresas(e: EstadoVida): Entidade[] {
  const saida: Entidade[] = [];
  for (const id in e.entidades) {
    const x = e.entidades[id]!;
    if (x.tipo === 'empresa' && x.vivo !== false) saida.push(x);
  }
  return saida;
}

/** O que esta empresa montou nas frentes (dona.ts): a rede de países, o espaço e as patentes. O valor mora nela, e vai aonde ela for. */
export const VALORES_DAS_FRENTES = ['fr_rede', 'fr_espaco', 'fr_patentes'] as const;
export const valorDasFrentes = (emp: Entidade): number => VALORES_DAS_FRENTES.reduce((s, k) => s + Math.max(0, emp.n[k] ?? 0), 0);

/** O que a holding gasta por ano com contador, advogado e sede: 1% do que ela junta, com um piso e um teto (I-311). */
export function estruturaDaHolding(e: EstadoVida, emp: Entidade): number {
  return Math.min(HOLDING.estrutura, Math.max(HOLDING.minimo, (Math.max(0, emp.n['caixa'] ?? 0) + valorDasParticipacoes(e, emp)) * HOLDING.parte));
}
/** O que a empresa tem além do negócio dela: o que montou nas frentes e as participações em outras (a holding), de baixo para cima e pela parte de cada uma. */
export function valorDasParticipacoes(e: EstadoVida, emp: Entidade, visitadas: ReadonlySet<string> = new Set()): number {
  if (visitadas.has(emp.id)) return 0;
  const vistas = new Set(visitadas).add(emp.id);
  const ref = refDaEmpresa(emp);
  let total = valorDasFrentes(emp);
  for (const x of todasAsEmpresas(e)) {
    let parte = 0;
    if (donaDe(x) === ref) parte += x.n['participacao'] ?? 1;
    if (x.t['socia'] === ref) parte += x.n['participacao_socia'] ?? 0;
    if (parte > 0) total += parte * (Math.max(0, x.n['valor'] ?? 0) + valorDasParticipacoes(e, x, vistas));
  }
  return total;
}

/**
 * A parte de quem joga numa empresa (sem dizer qual, a que ele cuida de perto), em reais (0 sem ela): o valor do negócio
 * dela sozinha vezes a parte efetiva dele. O valor guardado não inclui as participações (a holding vale o caixa dela; as
 * subsidiárias entram cada uma pela parte), então nada conta duas vezes. Conta no patrimônio, mas só vira dinheiro pela
 * retirada, pelos dividendos ou pela venda.
 */
export function parteNaEmpresa(e: EstadoVida, id = 'empresa'): number {
  const emp = e.entidades[id];
  if (!emp || emp.vivo === false) return 0;
  return Math.max(0, emp.n['valor'] ?? 0) * parteEfetiva(e, emp);
}

/** A parte de quem joga em todas as empresas do mundo (as do grupo dele, e as concorrentes em que ele tem participação), com o que cada uma montou nas frentes: a rede de países, o espaço e as patentes entram no preço da venda, e por isso contam no patrimônio. */
export function parteNasEmpresas(e: EstadoVida): number {
  let total = 0;
  for (const emp of todasAsEmpresas(e)) {
    const frentes = valorDasFrentes(emp);
    total += parteNaEmpresa(e, emp.id) + (frentes > 0 ? frentes * parteEfetiva(e, emp) : 0);
  }
  return total;
}

/** Os bens de quem joga (imóveis, veículos, luxo), na ordem da compra. */
export function bensDe(e: EstadoVida): Entidade[] {
  const saida: Entidade[] = [];
  for (const id in e.entidades) {
    if (!id.startsWith('bem')) continue;
    const x = e.entidades[id]!;
    if (x.tipo === 'bem' && x.vivo !== false) saida.push(x);
  }
  return saida;
}

/** O que os bens valem, menos o que falta pagar deles. */
export function valorDosBens(e: EstadoVida): number {
  let total = 0;
  for (const b of bensDe(e)) total += (b.n['valor'] ?? 0) - (b.n['financiado'] ?? 0);
  return total;
}

/** Os títulos do Tesouro de quem joga, do que vence primeiro para o último. */
export function titulosDe(e: EstadoVida): Entidade[] {
  const saida: Entidade[] = [];
  for (const id in e.entidades) {
    if (!id.startsWith('tit')) continue;
    const x = e.entidades[id]!;
    if (x.tipo === 'titulo') saida.push(x);
  }
  return saida.sort((a, b) => (a.n['vencimento'] ?? 0) - (b.n['vencimento'] ?? 0) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
}

/** O que quem joga emprestou ao governo: o valor dos títulos (o que volta no vencimento; vender antes é pelo preço do dia). */
export function valorDosTitulos(e: EstadoVida): number {
  let total = 0;
  for (const id in e.entidades) {
    if (!id.startsWith('tit')) continue;
    const x = e.entidades[id]!;
    if (x.tipo === 'titulo') total += x.n['valor'] ?? 0;
  }
  return total;
}

/** Patrimônio de quem joga: o de fora, os títulos, a parte nas empresas e os bens. */
export function patrimonioTotal(e: EstadoVida): number {
  return parado?.e === e ? (parado.patrimonio ??= somaDoPatrimonio(e)) : somaDoPatrimonio(e);
}

/**
 * Enquanto se pergunta quais das 1.700 cenas cabem hoje, nada muda: o que é caro de somar (os bens, os títulos, as partes
 * nas empresas) se soma uma vez. `f` só lê o estado.
 */
let parado: { e: EstadoVida; patrimonio?: number } | null = null;
export function comEstadoParado<T>(e: EstadoVida, f: () => T): T {
  if (parado) return f();
  parado = { e };
  try {
    return f();
  } finally {
    parado = null;
  }
}

function somaDoPatrimonio(e: EstadoVida): number {
  return patrimonioDe(e.entidades['eu']!) + valorDosTitulos(e) + parteNasEmpresas(e) + valorDosBens(e) + saldoEntrePessoas(e);
}

// ---- o empréstimo entre pessoas (promissorias.ts): as consultas, aqui porque o patrimônio e os campos derivados leem

/** Quem joga, na promissória (as outras pessoas vão pelo número). */
export const QUEM_JOGA = 'eu';

/** A pessoa de um papel, para a promissória: "eu" ou o número dela. */
export function numeroDaPessoa(e: EstadoVida, papel: string): string | undefined {
  if (papel === 'eu') return QUEM_JOGA;
  const n = e.entidades[papel]?.pessoa;
  return n === undefined ? undefined : String(n);
}

/** O papel que a pessoa ocupa hoje (viva ou não); undefined se ela saiu da vida (o colega do emprego que acabou). */
export function papelDaPessoa(e: EstadoVida, quem: string | undefined): string | undefined {
  if (quem === undefined) return undefined;
  if (quem === QUEM_JOGA) return 'eu';
  const n = Number(quem);
  for (const id in e.entidades) {
    const en = e.entidades[id]!;
    if (en.pessoa === n && en.tipo === 'pessoa') return id;
  }
  return undefined;
}

/** As promissórias da vida, da mais antiga para a mais nova. */
/** Para o que cada jeito de ser chama num domingo livre (domingo.ts). */
const DOMINGO_DO_TRACO: Record<string, 'esporte' | 'arte'> = { trabalhador: 'esporte', brigao: 'esporte', ambicioso: 'esporte', rigido: 'esporte', piadista: 'arte', fragil: 'arte', gastador: 'arte', ausente: 'arte' };
export const chamaPara = (en: Entidade): 'esporte' | 'arte' | 'voluntariado' => DOMINGO_DO_TRACO[en.t['traco'] ?? ''] ?? 'voluntariado';

/** O que cada jeito de ser pede da casa; quem não está aqui quer o endereço (portas.ts). */
const PORTA_DO_TRACO: Record<string, 'cuidado' | 'privacidade'> = { fragil: 'cuidado', carinhoso: 'cuidado', devoto: 'cuidado', rigido: 'privacidade', ausente: 'privacidade', brigao: 'privacidade', mao_fechada: 'privacidade' };
/** Como a pessoa quer morar: o corpo passa na frente do jeito. */
export function portaDe(e: EstadoVida, en: Entidade): 'cuidado' | 'privacidade' | 'endereco' {
  if (en.q['doente'] || (en.n['saude'] ?? 70) < 40 || idadeDe(e, en) >= 82) return 'cuidado';
  return PORTA_DO_TRACO[en.t['traco'] ?? ''] ?? 'endereco';
}

/** Quem aprendeu a fechar a casa e ainda está na vida de quem joga (compromissos.ts): o papel que ocupa hoje. */
export function quemFechava(e: EstadoVida): string | undefined {
  return ['aprendiz', ...AMIGOS].find((p) => e.entidades[p]?.q['sabe_fechar'] && e.entidades[p]!.vivo !== false);
}

/** O que quem joga prometeu e ainda não fechou (compromissos.ts). */
export function compromissosDe(e: EstadoVida): Entidade[] {
  const saida: Entidade[] = [];
  for (const id in e.entidades) if (id.startsWith('cmp')) saida.push(e.entidades[id]!);
  return saida;
}

/** O que quem joga deve à pessoa que está hoje no papel (e só a ela: a vaga não herda). */
export function compromissosCom(e: EstadoVida, papel: string | undefined): Entidade[] {
  const n = papel === undefined ? undefined : e.entidades[papel]?.pessoa;
  return n === undefined ? [] : compromissosDe(e).filter((x) => x.t['com'] === String(n));
}

export function promissoriasDe(e: EstadoVida): Entidade[] {
  const saida: Entidade[] = [];
  for (const id in e.entidades) {
    if (!id.startsWith('prm')) continue;
    const x = e.entidades[id]!;
    if (x.tipo === 'promissoria') saida.push(x);
  }
  return saida.sort((a, b) => Number(a.t['origem'] ?? 0) - Number(b.t['origem'] ?? 0) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
}

export function credorDe(e: EstadoVida, ct: Entidade): string | undefined {
  return papelDaPessoa(e, ct.t['credor']);
}

export function devedorDe(e: EstadoVida, ct: Entidade): string | undefined {
  return papelDaPessoa(e, ct.t['devedor']);
}

/** O que corre entre quem joga e a pessoa do papel: o que ela deve, o que você deve a ela, o maior atraso e a dívida mais antiga. */
export interface Entre {
  teDeve: number;
  voceDeve: number;
  atraso: number;
  origem?: number;
}

export function entreVoceE(e: EstadoVida, papel: string): Entre {
  const r: Entre = { teDeve: 0, voceDeve: 0, atraso: 0 };
  const quem = numeroDaPessoa(e, papel);
  if (!quem || quem === QUEM_JOGA) return r;
  for (const ct of promissoriasDe(e)) {
    const minha = ct.t['credor'] === QUEM_JOGA && ct.t['devedor'] === quem;
    const dela = ct.t['devedor'] === QUEM_JOGA && ct.t['credor'] === quem;
    if (!minha && !dela) continue;
    if (minha) r.teDeve += ct.n['saldo'] ?? 0;
    else r.voceDeve += ct.n['saldo'] ?? 0;
    r.atraso = Math.max(r.atraso, ct.n['atraso'] ?? 0);
    if (r.origem === undefined && ct.t['origem'] !== undefined) r.origem = Number(ct.t['origem']);
  }
  return r;
}

/** As promissórias no patrimônio de quem joga: o que tem a receber menos o que deve. */
export function saldoEntrePessoas(e: EstadoVida): number {
  let s = 0;
  for (const id in e.entidades) {
    if (!id.startsWith('prm')) continue;
    const ct = e.entidades[id]!;
    if (ct.tipo !== 'promissoria') continue;
    if (ct.t['credor'] === QUEM_JOGA) s += ct.n['saldo'] ?? 0;
    else if (ct.t['devedor'] === QUEM_JOGA) s -= ct.n['saldo'] ?? 0;
  }
  return s;
}

/** As promissórias entre quem joga e a pessoa do papel (as duas direções). */
export function promissoriasCom(e: EstadoVida, papel: string): Entidade[] {
  const quem = numeroDaPessoa(e, papel);
  if (!quem || quem === QUEM_JOGA) return [];
  return promissoriasDe(e).filter((ct) => ct.t['credor'] === quem || ct.t['devedor'] === quem);
}

/** Gente empregada pelo tamanho da empresa: uma pessoa a cada R$ 150 mil enquanto ela é pequena, saturando nas maiores do mundo. */
export function funcionariosDe(valor: number): number {
  return Math.max(1, Math.round(MAX_FUNCIONARIOS * (1 - Math.exp(-Math.max(0, valor) / (VALOR_POR_FUNCIONARIO * MAX_FUNCIONARIOS)))));
}

/** Limites das classes por patrimônio (reais de hoje): abaixo de LIMITES[i] está a classe i. */
export const LIMITES_CLASSE = [5000, 40000, 200000, 1000000, 5000000, 1e9, 1e12, Infinity] as const;

export function classeDoPatrimonio(p: number): number {
  return LIMITES_CLASSE.findIndex((ate) => p < ate);
}

/** Quanto uma pessoa produz no país de hoje, diante da de 2026 (nunca menos que 1: antes disso, as faixas são as de 2026). */
export function paisDianteDe2026(e: EstadoVida): number {
  const n = e.entidades['pais']?.n;
  if (!n?.['pib'] || !n['populacao']) return 1;
  return Math.max(1, n['pib'] / n['populacao'] / (PAIS_EM_2026.pib / PAIS_EM_2026.populacao));
}

/** De bilhão para cima o nome diz a conta: quem tem um bilhão é bilionário em qualquer ano. */
const CLASSE_DE_BILHAO = 6;

/**
 * A classe de um patrimônio no país do ano (I-571): ser rico é ter mais que os outros. Com as faixas paradas nos reais de
 * 2026 e o país 2,4 vezes maior no fim da vida, mais da metade das vidas terminava "muito rica", ao lado de uma linha que
 * dizia que ela estava na metade de cima do país (lugar.ts, que já olha o tamanho dele).
 */
export function classeNoPais(e: EstadoVida, patrimonio: number): number {
  const classe = classeDoPatrimonio(patrimonio);
  return classe >= CLASSE_DE_BILHAO ? classe : classeDoPatrimonio(patrimonio / paisDianteDe2026(e));
}

export function nomeDaClasse(i: number): string {
  return CLASSES[Math.max(0, Math.min(CLASSES.length - 1, i))]!;
}

/** Pelo gênero da pessoa: numa dinastia, a família de quem herda pode ter duas mães ou dois pais. */
const QUEM: Record<string, [string, string]> = {
  mae: ['seu pai', 'sua mãe'],
  pai: ['seu pai', 'sua mãe'],
  avo: ['seu avô', 'sua avó'],
  filho: ['seu filho', 'sua filha'],
};

/** Quem o texto chama pelo papel e pelo nome: "sua amiga Ana", "seu irmão Pedro", "sua ex Carla", "seu chefe Paulo". */
const QUEM_COM_NOME: Record<string, [string, string]> = {
  amigo: ['seu amigo', 'sua amiga'],
  irmao: ['seu irmão', 'sua irmã'],
  ex: ['seu ex', 'sua ex'],
  colega: ['seu colega', 'sua colega'],
  chefe: ['seu chefe', 'sua chefe'],
  aprendiz: ['seu aprendiz', 'sua aprendiz'],
};

export function quemE(id: string, en: Entidade): string {
  const fixo = QUEM[id];
  if (fixo) return en.genero === 'f' ? fixo[1] : fixo[0];
  const comNome = QUEM_COM_NOME[papelBase(id)];
  if (comNome) return `${en.genero === 'f' ? comNome[1] : comNome[0]} ${en.nome}`;
  return en.nome;
}

/** Há quantos anos quem joga perdeu o último salário (ou saiu da escola sem achar um). */
export function anosParado(e: EstadoVida): number {
  const h = e.historico.findLast((x) => x.mudancas?.some((m) => (m.c === 'eu.renda' && (m.d ?? 0) < -6000) || (m.c === 'eu.cursando' && m.q === -1)));
  return h ? e.ano - h.ano : e.idade - 18;
}

/** Quem mora longe porque foi embora daqui (e não porque você foi): conhece a cidade, e vem ver o que sobrou dela. */
function planoHa(e: EstadoVida, id: string): number {
  for (let i = e.historico.length - 1; i >= 0 && e.ano - e.historico[i]!.ano <= 3; i--) {
    const h = e.historico[i]!;
    if (h.ator === id && (h.ref === 'regra:plano_deu' || h.ref === 'regra:plano_nao')) return e.ano - h.ano;
  }
  return 99;
}
function saiuDaqui(e: EstadoVida, en: Entidade): boolean {
  const longe = en.q['mora_longe'];
  if (!longe) return false;
  const chegou = e.historico.findLast((h) => h.mudancas?.some((m) => m.c === 'lugar.nome'));
  return !chegou || longe.ano > chegou.ano;
}

/** Valor de um caminho já resolvido. Qualidade inexistente vale 0; entidade inexistente, undefined. */
/** O pai ou a mãe sem o outro (o outro morreu há dois anos ou mais, é ausente, ou os dois se separaram); a avó mora só. */
function semOOutro(e: EstadoVida, ent: string): boolean {
  // Quem está na casa de repouso tem com quem dividir a mesa.
  if (e.entidades[ent]?.q['em_repouso']) return false;
  if (ent === 'avo') return true;
  if (ent !== 'mae' && ent !== 'pai') return false;
  const outro = e.entidades[ent === 'mae' ? 'pai' : 'mae'];
  // O pai que voltou à sua vida não voltou para a casa da mãe.
  if (!outro || outro.q['ausente'] || e.entidades['pai']?.q['voltou'] || e.entidades['eu']?.q['pais_separados']) return true;
  return outro.vivo === false && e.ano - (outro.morte ?? e.ano) >= 2;
}

export function ler(e: EstadoVida, ent: string, campo: string): number | string | boolean | undefined {
  const en = e.entidades[ent];
  if (!en) return undefined;
  const def = defCampo(ent, campo);
  if (!def) return en.q[campo]?.v ?? 0;
  // A empresa que é de quem joga direto guarda a dona em branco: o conteúdo lê quem é, e não o branco.
  if (campo === 'dona' && en.tipo === 'empresa') return donaDe(en);
  if (def.derivado) {
    switch (campo) {
      case 'idade':
        return idadeDe(e, en);
      case 'vivo':
        return en.vivo !== false;
      case 'patrimonio':
        return ent === 'eu' ? patrimonioTotal(e) : patrimonioDe(en);
      case 'investido':
        return investidoDe(en);
      case 'classe':
        return classeNoPais(e, ent === 'eu' ? patrimonioTotal(e) : patrimonioDe(en));
      case 'nome':
        return en.nome;
      case 'genero':
        return en.genero ?? 'm';
      case 'mesmo_genero':
        return en.tipo === 'pessoa' && en.genero !== undefined && en.genero === e.entidades['eu']?.genero;
      case 'quem':
        // "Sua filha" só basta quando há uma: com duas, a notícia dizia que alguém voltou para o Brasil e não dizia qual.
        return ent === 'filho' && FILHOS.some((x) => x !== ent && e.entidades[x] && e.entidades[x]!.genero === en.genero) ? `${quemE(ent, en)} ${en.nome}` : quemE(ent, en);
      case 'participacoes':
        return en.tipo === 'empresa' ? valorDasParticipacoes(e, en) : 0;
      case 'parte_efetiva':
        return en.tipo === 'empresa' ? parteEfetiva(e, en) : 0;
      case 'subsidiarias_do_grupo': {
        // As subsidiárias pequenas de todas as empresas do grupo (o contador dentro do valor) e as de verdade (as
        // empresas que outra empresa do grupo controla).
        let n = 0;
        for (const x of empresasDe(e)) n += (x.n['subsidiarias'] ?? 0) + (donaDe(x)[0] === '#' ? 1 : 0);
        return n;
      }
      case 'produto_idade':
        return en.tipo === 'empresa' ? Math.max(0, e.ano - (en.q['lancamento']?.ano ?? en.nascimento ?? e.ano)) : 0;
      case 'sozinho':
        return semOOutro(e, ent);
      case 'gosto':
        return en.tipo === 'pessoa' && ent !== 'eu' ? gostoDe(en) : '';
      case 'papel':
        return papelBase(ent);
      case 'humor':
        return humorDe(e, ent, en);
      case 'povo_costume':
        return e.povo?.costume ?? '';
      case 'povo_anos':
        return e.povo ? e.ano - e.povo.desde : 0;
      case 'povo_por':
        return e.povo?.por ?? '';
      case 'laco_nome':
        return e.retorno?.nome ?? '';
      case 'laco_cidade':
        return e.retorno?.cidade ?? '';
      case 'plano_apertado':
        return e.historico.findLast((h) => h.ref === 'pronoia:avisou')?.texto ?? '';
      case 'plano_avisado':
        return /^projeto:([a-z_]+)#aviso$/.exec(e.historico.findLast((h) => h.ref === 'pronoia:avisou')?.instancia ?? '')?.[1] ?? '';
      case 'sonho_perdido':
        return /^projeto:([a-z_]+)#/.exec(e.historico.findLast((h) => /#(vencido|semTempo)$/.test(h.instancia ?? ''))?.instancia ?? '')?.[1] ?? '';
      case 'eco':
        return e.historico.findLast((h) => h.ref === 'eco:percebeu')?.texto ?? '';
      case 'lembranca':
        // Quem morreu: cada visita ao túmulo traz outra lembrança, da mais forte para a mais leve.
        return deQuando(e, ent, en, 'boa', en.vivo ? 0 : (e.vistos[`visitar_o_tumulo#${ent}`]?.length ?? 0));
      case 'magoa_de':
        return deQuando(e, ent, en, 'ruim');
      case 'visao':
        return visaoDe(e, ent, en);
      case 'recompra_cabe': {
        const falta = Math.max(0, BOLSA.controle - (en.n['participacao'] ?? 1));
        const custo = (Math.max(0, en.n['valor'] ?? 0)+valorDasParticipacoes(e,en)) * falta * (1 + BOLSA.premioRecompra);
        const eu = e.entidades['eu'];
        return falta > 0 && custo > 0 && donaDe(en)==='eu' && (en.n.participacao_socia ?? 0)<=1-BOLSA.controle && eu !== undefined && custo <= Math.max(0, eu.n['dinheiro'] ?? 0) + investidoDe(eu) ? 1 : 0;
      }
      case 'chama_para':
        return en.tipo === 'pessoa' && ent !== 'eu' ? chamaPara(en) : '';
      case 'porta':
        return en.tipo === 'pessoa' && ent !== 'eu' ? portaDe(e, en) : '';
      case 'quem_fechava':
        return e.entidades[quemFechava(e) ?? '']?.nome ?? '';
      case 'votos_seus':
        return votosDe(en.n['participacao'] ?? 1);
      case 'votos_a_comprar':
        return votosParaMaioria(en.n['participacao'] ?? 1, 'comprar');
      case 'votos_a_cancelar':
        return votosParaMaioria(en.n['participacao'] ?? 1, 'cancelar');
      case 'votos_do_empate':
        return Math.max(0, votosParaMaioria(en.n['participacao'] ?? 1, 'cancelar') - 1);
      case 'preco_de_comprar':
        return precoDosVotos(e, en, votosParaMaioria(en.n['participacao'] ?? 1, 'comprar'));
      case 'preco_de_cancelar':
        return precoDosVotos(e, en, votosParaMaioria(en.n['participacao'] ?? 1, 'cancelar'));
      case 'comprar_votos_cabe':
        return motivoDosVotos(e, en, 'comprar', votosParaMaioria(en.n['participacao'] ?? 1, 'comprar')) ? 0 : 1;
      case 'cancelar_votos_cabe':
        return motivoDosVotos(e, en, 'cancelar', votosParaMaioria(en.n['participacao'] ?? 1, 'cancelar')) ? 0 : 1;
      case 'faltaram':
        return Math.max(0, (en.n['prometidos'] ?? 0) - (en.n['vendidos'] ?? 0) - Math.min(en.n['esquerdos'] ?? 0, en.n['direitos'] ?? 0));
      case 'sobra_no_setor':
        return (e.entidades[`setor_${en.t['setor'] ?? ''}`]?.n['oferta'] ?? 100) - 100;
      case 'te_deve':
        return entreVoceE(e, ent).teDeve;
      case 'voce_deve':
        return entreVoceE(e, ent).voceDeve;
      case 'atraso_da_divida':
        return entreVoceE(e, ent).atraso;
      case 'falta_do_curso': {
        const entrou = en.q['cursando'];
        if (!entrou) return 0;
        // O ano da prova não é de aula: o primeiro ano começa no seguinte.
        const anos = en.q['medicina'] ? 6 : (ANOS_DO_CURSO[en.t['curso'] ?? ''] ?? 4);
        return Math.max(0, anos + 1 - (e.ano - entrou.ano));
      }
      case 'na_area':
        return ent === 'eu' ? (naArea(en) ? 1 : 0) : undefined;
      case 'ja_na_area':
        return ent === 'eu' ? (jaNaArea(e, en) ? 1 : 0) : undefined;
      case 'tem_chefe':
        return ent === 'eu' ? (temChefe(en) ? 1 : 0) : undefined;
      case 'em_predio':
        return ent === 'eu' ? (moraEmPredio(e, en) ? 1 : 0) : undefined;
      case 'renda_da_casa':
        return ['mae', 'pai'].reduce((s, p) => {
          const quem = e.entidades[p];
          return quem?.vivo && !quem.q['ausente'] ? s + (quem.n['renda'] ?? 0) + 0.05 * Math.max(0, quem.n['dinheiro'] ?? 0) : s;
        }, 0);
      case 'eleicao':
        return e.ano % 4 === 2;
      case 'eleicao_municipal':
        // O Distrito Federal não elege prefeito nem vereador.
        return e.ano % 4 === 0 && e.entidades['lugar']?.t['uf'] !== 'DF';
      case 'anos_no_cargo': {
        const posse = ent === 'eu' ? entradaQueDefiniu(e, 'eu', 'cargo') : null;
        return posse === null ? 0 : e.ano - (e.historico.find((h) => h.id === posse)?.ano ?? e.ano);
      }
      case 'guerra':
        return inimigoDe(e) !== undefined;
      case 'empresas':
        return ent === 'eu' ? empresasDe(e).length : 0;
      case 'beneficio':
        return ent === 'eu' ? beneficioDe(en, e.idade, mediaDosSalarios(e)) : undefined;
      case 'beneficio_mes':
        return ent === 'eu' ? beneficioDe(en, e.idade, mediaDosSalarios(e)) / 12 : undefined;
      case 'heranca':
        return ent === 'eu' ? herancaRecente(e, en) : undefined;
      case 'anos_parado':
        return ent === 'eu' ? ((en.n['renda'] ?? 0) > 0 ? 0 : anosParado(e)) : undefined;
      case 'plano_ha':
        return planoHa(e, ent);
      case 'anos_da_partida':
        return en.q['faleceu'] ? e.ano - en.q['faleceu'].ano : 0;
      case 'saiu_daqui':
        return saiuDaqui(e, en) ? 1 : 0;
      case 'na_conta':
        return ent === 'eu' ? Math.max(0, en.n['dinheiro'] ?? 0) : undefined;
      case 'divida_descoberta':
        return ent === 'eu' ? Math.max(0, (en.n['divida'] ?? 0) - Math.max(0, en.n['dinheiro'] ?? 0) - investidoDe(en)) : undefined;
      case 'titulos':
        return ent === 'eu' ? valorDosTitulos(e) : 0;
      case 'folego':
        return Math.round(((en.n['renda_potencial'] ?? 0) / Math.max(1, indicadoresDoPais(en).pibPerCapita) - 1) * 100);
      case 'pib_per_capita':
        return indicadoresDoPais(en).pibPerCapita;
      case 'gini':
        return indicadoresDoPais(en).gini;
      case 'idh':
        return indicadoresDoPais(en).idh;
    }
    return undefined;
  }
  return def.tipo === 'texto' ? (en.t[campo] ?? '') : (en.n[campo] ?? 0) + (def.base ?? 0);
}

/** O país de fora com quem o Brasil está em guerra (a qualidade `guerra` dele, com o começo de causa), se há um. */
export function inimigoDe(e: EstadoVida): Entidade | undefined {
  for (const id of PARCEIROS) {
    const en = e.entidades[id];
    if (en?.q['guerra']) return en;
  }
  return undefined;
}

/**
 * A entrada do livro que deu a um campo de texto o valor que ele tem agora (a eleição que pôs o cargo, a coroa), ou
 * null se o campo está vazio ou o valor veio de antes do livro. Só lê: serve para o que acontece por causa do campo
 * apontar a decisão que o pôs ali.
 */
export function entradaQueDefiniu(e: EstadoVida, ent: string, campo: string): number | null {
  const valor = e.entidades[ent]?.t[campo];
  if (!valor) return null;
  const caminho = `${ent}.${campo}`;
  for (let i = e.historico.length - 1; i >= 0; i--) {
    const h = e.historico[i]!;
    const mudancas = h.mudancas ?? [];
    for (let j = mudancas.length - 1; j >= 0; j--) {
      const m = mudancas[j]!;
      if (m.c === caminho && m.t !== undefined) return m.t === valor && m.r !== 'papel' ? h.id : null;
    }
  }
  return null;
}

/**
 * A decisão (a posse, a reforma, uma escolha: o que não é regra) que mudou por último um campo numérico, como uma
 * política (`pais.pol_pesquisa`). Null se a última mudança foi de uma regra ou se o valor vem do país em que se nasceu.
 */
export function entradaQueDecidiu(e: EstadoVida, caminho: string): number | null {
  for (let i = e.historico.length - 1; i >= 0; i--) {
    const mudancas = e.historico[i]!.mudancas ?? [];
    for (let j = mudancas.length - 1; j >= 0; j--) {
      const m = mudancas[j]!;
      if (m.c === caminho && m.d !== undefined) return m.r === undefined ? e.historico[i]!.id : null;
    }
  }
  return null;
}

export function lerCaminho(e: EstadoVida, caminho: string, ator?: string): number | string | boolean | undefined {
  const { ent, campo } = separar(caminho);
  return ler(e, entidadeDe(ent, ator), campo);
}

/** Depois da separação, a criança mora com um dos dois: o outro não está na cozinha na terça-feira. */
export const moraEmOutraCasa = (e: EstadoVida, p: string): boolean => {
  const eu = e.entidades['eu']!.q;
  return e.idade < 18 && Boolean(eu['pais_separados']) && p === (eu['guarda_do_pai'] ? 'mae' : 'pai');
};

/** Quem cuida de quem joga no dia a dia: a mãe, o pai ou a avó, quem estiver vivo, presente e na mesma casa. */
export const quemCuida = (e: EstadoVida): string | undefined => {
  const cabe = ['mae', 'pai', 'avo'].filter((p) => { const x = e.entidades[p]; return x && x.vivo !== false && !x.q['ausente']; });
  return cabe.find((p) => !moraEmOutraCasa(e, p)) ?? cabe[0];
};

import type { Rng } from './rng.ts';

/** Versão do formato do estado salvo. Mudou o formato, sobe o número. */
export const VERSAO_ESTADO = 2;

export type Genero = 'f' | 'm';

/** Uma qualidade (as marcas da fase 1, generalizadas): valor, quando surgiu e quem a causou. */
export interface Qualidade {
  v: number;
  ano: number;
  idade: number;
  /** Id da entrada do livro-razão que a gravou (null: veio do nascimento). */
  causa: number | null;
}

export type TipoEntidade = 'pessoa' | 'animal' | 'lugar' | 'jurisdicao' | 'empresa' | 'bem' | 'contrato' | 'titulo' | 'promissoria' | 'compromisso' | 'recurso' | 'lote' | 'conta' | 'setor' | 'unidade';

/**
 * Um formato de estado: pessoa, bicho, lugar, país e empresa são entidades
 * com campos numéricos (`n`), de texto (`t`) e qualidades (`q`). Condições e
 * efeitos leem e escrevem caminhos como `mae.saude`, `lugar.desemprego` e
 * `empresa.valor`.
 */
export interface Entidade {
  id: string;
  tipo: TipoEntidade;
  nome: string;
  genero?: Genero;
  /** Ano de nascimento (pessoas e bichos). */
  nascimento?: number;
  vivo?: boolean;
  /** Ano da morte. */
  morte?: number;
  n: Record<string, number>;
  t: Record<string, string>;
  q: Record<string, Qualidade>;
  /**
   * A pessoa, de uma vez por todas (a identidade de pessoas): o papel pode mudar de pessoa (o amor de uma vida pode
   * ter sido três pessoas) e a pessoa pode mudar de papel (o amor que vira ex), mas o número dela não muda. Sem
   * número, a pessoa é o papel (o save de antes da identidade).
   */
  pessoa?: number;
  /**
   * A empresa, de uma vez por todas (a pessoa jurídica; missão Capitalismo vivo): o número permanente dela, que viaja
   * com ela quando ela muda de lugar no grupo e fica com ela depois de fechar. A propriedade se escreve por ele.
   */
  registro?: number;
}

/**
 * Quem ocupou cada papel e desde quando: a pessoa ocupa o papel a partir da entrada `desde` até a próxima ocupação do
 * mesmo papel (pessoa 0 é o papel vago). O livro continua escrito por papel (`amor.vinculo`); a ocupação diz de quem
 * era cada mudança, e a memória e a opinião de cada pessoa saem só do que foi dela.
 */
export interface Ocupacao {
  papel: string;
  pessoa: number;
  desde: number;
}

export interface ItemAgenda {
  evento: string;
  ano: number;
  /** O ano em que a história devia ter vindo, quando a fila já a adiou (diretor.ts): conta o atraso. */
  desde?: number;
  origem: number | null;
  ator?: string;
  /** Quem contou (a revelação de um segredo, segredos.ts): o texto do storylet chama essa pessoa de {fonte}. */
  fonte?: string;
  /** O storylet que espera a resposta de quem joga até este ano (prazos.ts); responder tira o item da agenda. */
  responde?: string;
}

/** Quem causou as mudanças de uma entrada do livro-razão. */
export type Causa = 'nascimento' | 'escolha' | 'acao' | 'diretor' | 'npc' | 'regra';

/**
 * Uma mutação: `c` é o caminho ("eu.saude", "mae.doente"); `d` é a variação
 * numérica; `q` diz se a qualidade foi ganha (1) ou perdida (-1); `r` nomeia a
 * regra quando a entrada agrega as regras do ano.
 */
export interface Mudanca {
  c: string;
  d?: number;
  q?: 1 | -1;
  /** Novo valor de um campo de texto (ocupação, traço). */
  t?: string;
  r?: string;
  /**
   * Contraparte de uma mudança de dinheiro (conta, investimento ou dívida): de quem veio ou para quem foi. Uma
   * entidade da vida ("mae", "empresa", "bem123"), uma conta de fora (`CONTAS_DE_FORA`: o mercado, o tesouro, o
   * banco, os parentes) ou "reavaliacao", quando é preço que mudou sem dinheiro trocar de mão (a inflação, a
   * cotação). Sem contraparte, é conversão dentro da mesma pessoa (aplicar, resgatar, pagar dívida), que soma zero
   * na entrada (contas.ts › conferirContas).
   */
  p?: string;
}

export type TipoEntrada = 'nascimento' | 'evento' | 'acao' | 'dinheiro' | 'npc' | 'mundo' | 'linha' | 'regra' | 'morte';

/** Entrada do livro-razão. A de tipo `regra` com ref `ano` (as regras miúdas do ano) não aparece na linha do tempo. */
export interface Entrada {
  id: number;
  idade: number;
  ano: number;
  tipo: TipoEntrada;
  causa: Causa;
  /** Storylet ou regra que gerou a entrada. */
  ref?: string;
  /** Papel envolvido (quem agiu ou de quem se trata). */
  ator?: string;
  /** Storylet + papel: a unidade da saturação entre vidas. */
  instancia?: string;
  texto: string;
  /** Frase para o cartão da vida ("aos 34, <resumo>"); nas entradas de personagem já vem com sujeito. */
  resumo?: string;
  escolha?: { indice: number; texto: string; resumo: string; costume?: string };
  /** O costume que esta cena cobrou (costumes.ts): as causas são as escolhas que ela lembrou. */
  cobra?: string;
  resultado?: string;
  /** O teste da escolha deu certo? Só na entrada que teve teste: a cena desenha o desfecho. */
  certo?: boolean;
  /** A resposta da pessoa, quando ela decidiu (o teste "decide", decisao.ts): o porquê é a primeira causa, se tiver entrada. */
  resposta?: 'sim' | 'nao';
  /** Entradas anteriores que tornaram esta possível (qualidades consultadas, agendamentos). */
  causas?: number[];
  /** Qual das causas o "Porque…" conta (condicoes.ts › causaQuePesou); 0 quando nenhuma explica a cena. */
  porque?: number;
  mudancas?: Mudanca[];
  /** Valor líquido das participações ao sair da etapa empresarial menos o de entrada. */
  variacaoEmpresarial?: number;
  /** Os pareceres e os números por trás do texto (a ata do conselho), só da reunião mais recente: a folha mostra num toque. */
  detalhe?: string;
  /** Quem joga respondeu sem dar tempo de ler (krisis.ts); só com a observação ligada. */
  pressa?: boolean;
  /** Fica no livro e fora da linha do tempo: não decidiu nada nem pede nada de quem joga. */
  calada?: true;
  /** Saves antigos guardavam aqui o que a inflação comeu; hoje a linha das contas do ano lê do livro. */
  inflacao?: number;
}

export interface OpcaoPendente {
  texto: string;
  disponivel: boolean;
  motivo?: string;
  /** Não é opção para esta pessoa (`soSeCabe`): o cartão não a mostra. */
  fora?: true;
}

export interface Pendente {
  storylet: string;
  ator?: string;
  instancia: string;
  /** Quem trouxe o evento: o diretor ou um personagem. */
  causa: 'diretor' | 'npc';
  texto: string;
  causas: number[];
  opcoes: OpcaoPendente[];
  /** A marca das opções no conteúdo: se uma atualização trocar ou reordenar uma delas, o cartão é refeito ao abrir. */
  marca?: number;
  /** Quantas vezes o valor escrito (escala.ts), fixado quando o cartão abriu: o preço lido é o preço pago. */
  escala?: number;
  inflacao?: number;
  /** Quem contou, na revelação de um segredo ({fonte} no texto do desfecho). */
  fonte?: string;
}

export interface Morte {
  idade: number;
  ano: number;
  causa: string;
  categoria: string;
  /** Índice da causa em mortes.json, quando sorteada de lá. */
  fonte?: number;
}

export interface EstadoVida {
  versao: number;
  semente: number;
  rng: Rng;
  sobrenome: string;
  anoNascimento: number;
  idade: number;
  ano: number;
  entidades: Record<string, Entidade>;
  agenda: ItemAgenda[];
  /** Idades em que cada instância de storylet aconteceu. */
  vistos: Record<string, number[]>;
  /** Linhas usadas recentemente (índices), para não repetir em sequência. */
  linhasRecentes: number[];
  historico: Entrada[];
  pendente: Pendente | null;
  vivo: boolean;
  morte: Morte | null;
  /** Soma da felicidade de cada ano vivido (média = soma / anos). */
  somaFelicidade: number;
  proximoId: number;
  /** Quem veio antes, quando a vida continua a de um pai ou mãe (sem isso, é a primeira geração). */
  dinastia?: Dinastia;
  /** As lacunas guardadas nesta família e, na vida que voltou, a que ela ocupa (retorno.ts). */
  lacunas?: Lacuna[];
  retorno?: Retorno;
  /** Esta vida foi vivida por conta própria (daimon.ts): quem joga só leu. */
  porConta?: boolean;
  /** O costume de uma rua que virou gente (ethnos.ts): atravessa as gerações; `marco` é o último já contado. */
  /** Quem governava quando esta vida passou a ser jogada, e há quantas posses seguidas: o país não esquece porque alguém herdou. */
  posses?: { governo: string; seguidas: number };
  povo?: { costume: string; cidade: string; desde: number; por: string; origem: number; marco: number };
  /** Quem ocupou cada papel (a identidade de pessoas), em ordem; o save de antes não tem. */
  ocupacoes?: Ocupacao[];
  /** O número da próxima pessoa que entrar na vida. */
  proximaPessoa?: number;
  /** O número permanente da próxima empresa (o registro; a missão Capitalismo vivo). */
  proximoRegistro?: number;
}

export interface Antepassado {
  nome: string;
  genero: Genero;
  anoNascimento: number;
  anoMorte: number;
  idade: number;
  /** "de infarto, no meio de um churrasco". */
  causa: string;
  /** Patrimônio ao morrer (reais de hoje). */
  patrimonio: number;
  /** O que chegou ao herdeiro. */
  deixou: number;
  /** "aos 34, abriu a padaria": a escolha que mais mudou a vida dele (eco.ts). */
  feito?: string;
  /** O costume que mais repetiu (costumes.ts). */
  jeito?: string;
}

/** O que quem viveu nunca soube: alguém ajudou e foi embora sem nome (retorno.ts). */
export interface Lacuna {
  cena: string;
  ano: number;
  cidade: string;
  /** De quem é a lacuna. */
  nome: string;
  genero: Genero;
}
/** A vida que volta para ocupar uma lacuna: o ano em que nasce, a cena do encontro e o que ela já fez. */
export interface Retorno extends Lacuna {
  nasce: number;
  volta: string;
  feito: string;
  /** O país que a outra vida viveu, por ano: [crescimento, inflação, fase, quem ganhou a eleição (ou vazio)]. */
  pais?: Record<string, [number, number, string, string]>;
}

export interface Dinastia {
  /** 1 é quem nasceu do zero; 2 é o primeiro herdeiro. */
  geracao: number;
  /** Do fundador ao pai ou mãe de quem joga agora. */
  antepassados: Antepassado[];
  /** Os marcos que o grupo já tinha alcançado quando passou a quem herdou: não são conquista de quem chegou depois. */
  marcos?: string[];
}

/**
 * Memória do jogador entre vidas: quantas vezes (com decaimento) cada instância
 * apareceu nas vidas anteriores, e quais ações já foram feitas alguma vez.
 */
export interface MemoriaJogador {
  vidas: number;
  recencia: Record<string, number>;
  /** Quantas vezes seguidas cada história foi respondida sem dar tempo de ler (krisis.ts). */
  pressa?: Record<string, number>;
  /** Ações (storylets) já feitas em alguma vida: as outras aparecem como "novo". */
  acoes: Record<string, number>;
  /**
   * Tudo o que este aparelho já mostrou, em todas as gerações e dinastias: a cena → quantas vezes (0 é a gêmea de uma
   * cena vista). Nunca zera nem enfraquece. Sem o campo (a memória de antes), o diretor não distingue o inédito.
   */
  lidas?: Record<string, number>;
}

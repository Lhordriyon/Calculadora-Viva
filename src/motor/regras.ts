/**
 * Números de equilíbrio do motor. Mudou algo aqui, rode `npm run tunel`
 * e registre o antes/depois em docs/decisoes.md.
 */
import type { Padrao } from './constantes.ts';

/**
 * Chance de um ano trazer evento (se houver evento elegível), por idade. A
 * vida adulta é a mais cheia: é onde se escolhe trabalho, amor, filhos,
 * empresa e dinheiro, e um ano vazio ali é um ano que o jogador não viveu.
 */
export function ritmo(idade: number): number {
  // A primeira infância decide muito (quem cuida, o que se come, a vacina, as histórias): ano vazio ali é decisão perdida.
  if (idade <= 4) return 0.75;
  if (idade <= 12) return 0.55;
  if (idade <= 29) return 0.85;
  if (idade <= 49) return 0.78;
  if (idade <= 64) return 0.68;
  return 0.8;
}

/**
 * Fichas do ano: quantas coisas quem joga faz antes de o ano passar. Criança,
 * uma; adolescente, duas; adulto, três; depois dos 65, duas. Cada ficha é uma
 * ação escolhida (a mesma ação não se repete no mesmo ano). Mexer no
 * dinheiro, comprar, trocar de emprego e se candidatar não gastam ficha.
 */
export function fichasDoAno(idade: number): number {
  if (idade <= 12) return 1;
  if (idade <= 17 || idade >= 65) return 2;
  return 3;
}

/** Bens: o que morar no próprio imóvel tira do custo de vida (fração do custo, no máximo esta fração do valor por ano). */
export const ECONOMIA_DA_MORADIA = 0.3;
export const ALUGUEL_DA_MORADIA = 0.045;
/** Financiamento de imóvel: entrada, juros reais ao ano e parcela (fração do saldo inicial por ano). */
export const ENTRADA_FINANCIAMENTO = 0.2;
export const JUROS_FINANCIAMENTO = 0.07;
export const PARCELA_FINANCIAMENTO = 0.1;
/** Corretagem e impostos na venda de imóvel. */
export const CUSTO_VENDA_IMOVEL = 0.06;

/**
 * A dívida como contrato (dividas.ts). Dívida atrasada paga mora (juro real ao ano, no lugar do juro do contrato)
 * e uma multa quando atrasa; o acordo de uma renegociação cobra juro real menor que o do cheque especial, em
 * parcelas por PRAZO_ACORDO anos. Financiamento atrasado ANOS_PARA_LEILAO anos vai a leilão (o lance paga esta
 * fração do valor do imóvel); dívida atrasada ANOS_PARA_CADUCAR anos caduca: o banco desiste de cobrar.
 */
export const MORA_REAL = 0.08;
export const MULTA_ATRASO = 0.02;
export const ACORDO_REAL = 0.08;
export const PRAZO_ACORDO = 4;
export const ANOS_PARA_LEILAO = 2;
export const LANCE_DO_LEILAO = 0.7;
export const ANOS_PARA_CADUCAR = 5;

/** O desconto que o banco oferece para renegociar uma dívida atrasada: cresce com os anos de atraso (o feirão chega a 70%). */
export function descontoDoAcordo(anosDeAtraso: number): number {
  return anosDeAtraso <= 0 ? 0 : Math.min(0.7, 0.15 + 0.15 * anosDeAtraso);
}

/** A parcela anual que paga `saldo` em `anos` com juro `taxa` (tabela Price). */
export function parcelaPrice(saldo: number, taxa: number, anos: number): number {
  if (anos <= 0) return saldo;
  return taxa === 0 ? saldo / anos : (saldo * taxa) / (1 - (1 + taxa) ** -anos);
}
/** O carro não vale menos que isto do preço (vira carro velho, não pó). */
export const PISO_VEICULO = 0.12;
/**
 * O teto do valor de um bem (etapa 02): a valorização própria (mundo.json › bens › valorizacao, de 0,3% a 1% ao ano)
 * vale enquanto o bem está até e^1,5 = 4,5 vezes acima do preço justo, que é o preço do catálogo (em reais de 2026)
 * andando com a fronteira do mundo; acima disso, ela para e o valor volta 5% ao ano da distância. Sem o teto, a arte
 * de 1% ao ano valia e^30 vezes o preço em 3.000 anos: a bancada achou um bem de 3,2 PIBs, e a herança que vendia os
 * bens tirava do mercado mais dinheiro do que circulava. Numa vida, nenhum bem chega perto do teto.
 */
export const TETO_DO_BEM = { acima: 1.5, volta: 0.05 } as const;
/** O chão do imóvel e da mídia: abaixo de um terço do preço justo, o terreno e a concessão puxam de volta 5% da distância por ano. */
export const CHAO_DO_BEM = { abaixo: 1.1, volta: 0.05 } as const;
/** A idade a partir da qual um veículo ou um cavalo pode acabar, e a chance por ano. */
export const VIDA_DO_BEM = { cavalo: 22, veiculo: 25, chance: 0.18 } as const;

/** Poder: quanto a influência anda por ano na direção do alvo, e a popularidade de quem governa. */
export const RITMO_INFLUENCIA = 0.25;
export const RITMO_POPULARIDADE = 0.2;
export const POPULARIDADE_CRITICA = 30;
/** Influência alvo: 3 + 6 × log10(patrimônio / R$ 50 mil), mais cargo, fama, bens e linhagem. */
export function influenciaDoPatrimonio(p: number): number {
  return Math.max(0, 3 + 6 * Math.log10(Math.max(1, p / 50000)));
}
/** Começo em um toque: chance de nascer numa linhagem (coroa, regime, gente famosa…). */
export const CHANCE_LINHAGEM = 0.2;
/** Quanto do conforto dos bens (casa, carro, iate) vira felicidade de base. */
export const PESO_CONFORTO_BENS = 0.6;
/** Carreira: a chance de subir de cargo cai a cada degrau (multiplica por isto a cada nível); no palco, cai mais. */
export const PIRAMIDE = 0.8;
export const PIRAMIDE_DA_FAMA = 0.45;
/**
 * No palco e no campo sem patrão, ninguém de dentro abre a porta. É a média do que o chefe pesava ali (0,84 a 0,86, medida em
 * 1.200 vidas) quando a regra dava chefe a todo mundo (I-535): sem ela, tirar o chefe falso dobrava os bilionários (I-542).
 */
export const PALCO_SEM_PADRINHO = 0.85;
/**
 * O tempo no cargo pesa na promoção: quem chegou no ano passado espera, quem já faz aquilo há anos é o próximo da fila. A
 * chance cheia vem aos 3 anos no primeiro cargo, 4 no segundo, e assim por diante; a que mais cresce chega a uma vez e
 * meia. Numa vida lida, a professora virou diretora de escola aos 28, três anos depois de efetiva (I-489).
 */
export const tempoNoCargo = (anos: number, nivel: number): number => Math.max(0.1, Math.min(1.5, anos / (3 + nivel)));
/** A escada para perto do fim: dos 58 aos 65 a promoção fica rara, e depois disso ninguém vira diretor pela primeira vez. */
export const idadeDeSubir = (idade: number): number => Math.max(0, Math.min(1, (IDADE_APOSENTADORIA - idade) / 7));
/** Quem sonha em virar estrela (bloco S1) sobe com esta vez a chance numa carreira de holofote: a garra do sonho. */
export const GARRA_DO_SONHO = 2;
/** Truste: quanto custa comprar uma concorrente (fração do valor da empresa) e quantas compras fazem um truste. */
export const CUSTO_AQUISICAO = 0.3;
export const AQUISICOES_TRUSTE = 3;

/** Risco anual de morte natural: curva de Gompertz ajustada pela saúde. */
export function riscoDeMorte(idade: number, saude: number): number {
  if (saude <= 0) return 1;
  const base = idade < 15 ? 0.0002 : 0.00003 * Math.exp(0.09 * idade);
  const fatorSaude = Math.exp((60 - saude) / 15);
  return Math.min(1, base * fatorSaude);
}

/** Idade-limite: ninguém passa disso. */
export const IDADE_MAXIMA = 120;

/** Deriva anual da saúde só pela idade (antes de ruído, marcas e eventos). */
export function derivaSaude(idade: number, saude: number, alvoDoCorpo = 85): number {
  if (idade < 25) return (alvoDoCorpo - saude) * 0.15;
  if (idade < 45) return -0.4;
  if (idade < 60) return -0.9;
  if (idade < 75) return -1.4;
  return -2.2;
}

/** A saúde de costume em cada idade (de quem se cuida como todo mundo), e quanto do caminho até ela o corpo anda por ano. */
const SAUDE_DA_IDADE: readonly (readonly [number, number])[] = [[0, 85], [25, 84], [45, 72], [60, 61], [75, 57], [90, 55], [110, 45]];
const VOLTA_DA_SAUDE = 0.12;

/**
 * O ano no corpo das outras pessoas. Quem joga tem a ficha de cuidar-se; as outras se cuidam sem ninguém mandar: a saúde
 * delas volta para a da idade, e a doença e o aperto a tiram de lá. Antes, ela só descia, e metade das mães morria antes
 * dos 70 (no Brasil de verdade, um quarto); aos 80 chegavam 7%, e chega metade (I-328).
 */
export function derivaDaPessoa(idade: number, saude: number): number {
  let alvo = SAUDE_DA_IDADE[SAUDE_DA_IDADE.length - 1]![1];
  for (let i = 1; i < SAUDE_DA_IDADE.length; i++) {
    const [ate, fim] = SAUDE_DA_IDADE[i]!;
    const [de, comeco] = SAUDE_DA_IDADE[i - 1]!;
    if (idade <= ate) {
      alvo = comeco + ((fim - comeco) * (idade - de)) / (ate - de);
      break;
    }
  }
  return (alvo - saude) * VOLTA_DA_SAUDE;
}

/**
 * A pobreza no corpo (Pênia, `docs/visao/panteao.md`). Até os 25 o corpo cresce até onde a casa deixou: cada ponto de
 * saúde da classe de origem (mundo.json) vale isto no alvo, e o pai ou a mãe sem trabalho tira mais. Depois dos 18, o
 * ano de aperto (sem reserva e com renda de pobre) e o ano em que faltou comida cobram do corpo.
 */
export const PESO_DA_CASA_NO_CORPO = 1.7;
export const CASA_SEM_TRABALHO = 3;
export const RESERVA_DO_APERTO = 20_000;
export const APERTO_NO_CORPO = 0.5;
export const FOME_NO_CORPO = 1.8;
/** Até esta idade, a casa de quem nasceu desta classe para cima ainda segura as contas. */
export const IDADE_SEM_A_CASA = 25;
export const CLASSE_QUE_SUSTENTA = 3;
/** A cada ano de aperto, a chance de ele virar cena, e as cenas, na ordem em que têm a vez. */
export const CHANCE_DA_CENA_DO_APERTO = 0.35;
export const CENAS_DO_APERTO: readonly string[] = ['a_noite_da_vela', 'o_dente_da_frente', 'o_pacote_pequeno', 'a_caminhada_ate_a_vaga'];

/**
 * As épocas (eras.ts): o que o país aprende por ano. Com a tecnologia em 50 e sem laboratório de quem joga, é 1 por ano,
 * e as marcas de mundo.json › eras são anos. `ritmoDeAntes` é do save de antes delas.
 */
export const SABER = { base: 0.4, porTecnologia: 83, maximoDosLaboratorios: 0.8, porEntrega: 600, comeco: 2026, ritmoDeAntes: 1, barateia: 150, barateiaAte: 2 } as const;
/** Kratos nos outros: o que cada mandato seguido do mesmo bloco, a partir do segundo, tira da chance de ele ganhar o próximo. */
export const CANSACO_DO_GOVERNO = { graca: 1, porMandato: 0.13 } as const;
/** Kratos: os anos de graça no poder, quanto cada ano a mais tira da popularidade e o teto (quem nasceu para o trono gasta mais devagar). */
export const KRATOS = { graca: 4, porAno: 1.2, teto: 16, vitalicio: 0.5 } as const;
/**
 * Gaia: a chance anual de cada coisa por região, quanto o clima esquenta por ano, a chance de acabar em cada ano a mais,
 * o que faz com a oferta do campo, com o custo de vida e com a vaga de quem é do campo, e o peso da epidemia no corpo.
 */
export const GAIA = {
  chance: {
    norte: { seca: 0.03, cheia: 0.05, safra: 0.02, epidemia: 0.025 },
    nordeste: { seca: 0.08, cheia: 0.025, safra: 0.03, epidemia: 0.02 },
    centro_oeste: { seca: 0.035, cheia: 0.025, safra: 0.06, epidemia: 0.018 },
    sudeste: { seca: 0.025, cheia: 0.045, safra: 0.035, epidemia: 0.02 },
    sul: { seca: 0.035, cheia: 0.05, safra: 0.05, epidemia: 0.016 },
  },
  calor: 0.006,
  acaba: { seca: 0.5, cheia: 0.9, safra: 0.9, epidemia: 0.6 },
  oferta: { seca: -0.03, cheia: -0.02, safra: 0.03, epidemia: -0.005 },
  custo: { nada: 1, seca: 1.05, cheia: 1.03, safra: 0.97, epidemia: 1.02 },
  campo: { nada: 1, seca: 2.2, cheia: 1.6, safra: 0.5, epidemia: 1.2 },
  epidemia: 0.5,
  /** O quanto as obras tiram da chance, no máximo: nunca tudo. */
  obra: 0.5,
  memoria: 12,
  /** A mesma coisa na mesma terra só volta a ser notícia depois destes anos; o fim só conta se durou. */
  deNovo: 8,
  durou: 2,
} as const;
/** Métis: o quanto cada bloco com acordo barateia a primeira geração de uma pesquisa, e o quanto cada sanção encarece. */
export const CONTATO = { acordo: 0.07, sancao: 0.1 } as const;
/** O retorno: quantas lacunas a família guarda, quantas vidas a porta oferece e a idade de quem volta no dia do encontro. */
export const RETORNO = { guarda: 8, oferece: 3, idade: [18, 34] } as const;
/** As camadas do dinheiro (camadas.ts): as partes com o juro neutro, o quanto cada ponto de juro real move, o alcance e o peso na taxa do título. */
export const CAMADAS = { conta: 0.3, fundos: 0.3, titulos: 0.6, passo: 0.02, alcance: 5, noTitulo: 5 } as const;
/** Ethnos: as idades de um costume em que ele muda de tamanho, e o que ele soma à crença e ao dia de quem mora perto. */
export const ETHNOS = { marcos: [10, 30, 60, 100], naCrenca: 4, noHumor: 2 } as const;
/** Pheme: quantas bocas até a história voltar maior. */
export const BOATO = { bocas: 2 } as const;
/** Pronoia: quantos anos do livro fazem o ritmo, quanto antes do prazo o aviso chega, o intervalo entre avisos e quanto o prazo estica. */
export const PRONOIA = { olha: 5, avisa: [2, 5], intervalo: 8, estica: 1.6 } as const;
/** Éris: até quantos anos atrás um motivo ainda acende uma briga, quanto dura o plano que alguém pagou, o intervalo entre brigas e a chance por ano. */
export const ERIS = { memoria: 2, plano: 12, intervalo: 6, chance: 0.6 } as const;
/** Doxa: o quanto a crença anda por ano, no máximo; o peso no voto; e o escândalo de quem joga, com os anos em que se lembra dele. */
export const DOXA = { passo: 2, noVoto: 40, escandalo: 12, memoria: 8, cansou: 38, passou: 46, acredita: 62, entreNoticias: 6 } as const;
/** Dike: a chance por ponto de rastro, o teto, o quanto ele cresce por ano, em quantos anos prescreve e o quanto se apaga depois. */
export const DIKE = { porPonto: 0.004, teto: 0.35, cresce: 1.5, prescreve: 15, apaga: 8, rastroDoAviso: 14, avisa: 0.2 } as const;
/** A chance de o corpo falhar: o quanto cada ano antes de 2026 soma (sem vacina, sem hospital perto) e a de cada época de lá em diante. */
export const CORPO_DE_ANTES = 0.012;
export const CORPO_NA_ERA = [1, 0.98, 0.88, 0.86, 0.82, 0.78] as const;

/** A vontade própria das pessoas (ambicoes.ts), por ano: começar um plano, um da família bancar o do outro, e o fim do plano voltar a quem joga. */
export const VONTADE_DE_COMECAR = 0.15;
export const AJUDA_ENTRE_ELES = 0.1;
/** Quanto tempo a mesma pessoa leva para tentar de novo o mesmo plano. */
export const ANOS_DO_MESMO_PLANO = 12;
/** Quem perdeu o emprego ficou com 30% da renda; o negócio próprio devolve quase tudo (0,3 × 3 = 0,9). */
export const VOLTA_DA_RENDA = 2;
export const VOLTA_DO_PLANO = 0.25;
/** Anos entre duas cenas de fim de plano alheio, seja de quem for: a vida é de quem joga. */
export const ENTRE_VOLTAS_DE_PLANO = 14;

/**
 * As vagas (vagas.ts): quantas um ofício fácil abre por ano numa capital média, o tamanho da cidade, a força do ramo
 * nela, o limite do que a cidade faz com a chance, e o quanto cada ano na fila adianta (até três).
 */
export const VAGAS_DO_OFICIO = 40;
export const TAMANHO_DA_CIDADE = { maior: 2, capital: 1, interior: 0.45 };
export const FORCA_DO_RAMO: readonly [number, number] = [0.55, 1.55];
/** A indústria no polo de calçados (Nova Serrana). */
export const FORCA_DO_POLO = 3;
export const VAGA_NO_BOLSO: readonly [number, number] = [0.6, 1.4];
export const FILA_ANDA = 0.2;
export const ANOS_NA_FILA = 4;

/** A felicidade volta devagar para a linha de base: ninguém vive de pico. */
export const FELICIDADE_BASE = 60;
export const RETORNO_FELICIDADE = 0.12;
/** A rotina (vida.ts): quem passa da folga sem tentar nada que possa dar errado perde alegria de base, por ano, até o teto. */
export const ROTINA = { folga: 3, porAno: 2, teto: 16 } as const;

export function derivaInteligencia(idade: number): number {
  if (idade >= 4 && idade <= 21) return 1.2;
  if (idade < 60) return 0.1;
  if (idade < 75) return -0.4;
  return -0.8;
}

export function derivaAparencia(idade: number): number {
  if (idade < 30) return 0;
  if (idade < 60) return -0.35;
  return -0.6;
}

/** Juros nominais anuais da dívida (cartão, cheque especial) com a Selic em JUROS_MEDIOS; andam junto com ela. */
export const JUROS_DIVIDA = 0.22;

/**
 * Da sobra de cada ano (renda menos custo-base), quanto vira gasto, pelo
 * padrão de vida que o jogador escolhe. Quem vive simples guarda quase dois
 * terços; quem vive no luxo gasta quase tudo, e é mais feliz por isso
 * (FELICIDADE_DO_PADRAO).
 */
export const GASTO_DA_SOBRA: Record<Padrao, number> = { simples: 0.35, confortavel: 0.75, luxo: 0.95 };
/** Quanto o padrão de vida muda o ponto para onde a felicidade volta todo ano. */
export const FELICIDADE_DO_PADRAO: Record<Padrao, number> = { simples: -3, confortavel: 0, luxo: 3 };
/**
 * Quem tem patrimônio gasta parte dele por ano, pelo padrão de vida (a casa
 * maior, as viagens, o motorista): nada para quem vive simples, 2% no
 * confortável, 4% no luxo, só sobre o que passa de R$ 500 mil (fora a
 * empresa, que não paga conta). É o que faz uma fortuna encolher na mão de
 * quem só gasta, e o que separa a dinastia que dura da que acaba.
 */
export const GASTO_DO_PATRIMONIO: Record<Padrao, number> = { simples: 0, confortavel: 0.02, luxo: 0.04 };
export const PATRIMONIO_SEM_GASTO = 500_000;
/** Baixar o padrão dói na hora (o carro menor, o clube que ficou para trás). */
export const CORTE_DE_PADRAO_FELICIDADE = 3;
/** Quem está devendo aperta o cinto: gasta no máximo isto da sobra e paga a dívida. */
export const PROPENSAO_GASTO_ENDIVIDADO = 0.4;

/** Limite de crédito: o banco empresta (e cobra juros) até tantas rendas anuais, com um mínimo. */
export const LIMITE_CREDITO_MINIMO = 30000;
export const LIMITE_CREDITO_RENDAS = 2;

/** Felicidade perdida num ano de privação (o déficit não coube no crédito). */
export const PRIVACAO_FELICIDADE = 2;

/** Quando a doença de alguém vira notícia: o vínculo, os anos entre duas da mesma pessoa, a saúde que é sempre grave e quantos anos de doença fazem da alta uma notícia. */
export const NOTICIA_DE_DOENCA = { vinculo: 45, intervalo: 8, grave: 35, cura: 2 } as const;

/** A idade em que o fundo da família abre para quem nasceu nele. */
export const IDADE_DO_FUNDO = 21;
/** A mesada: a fortuna de quem paga, e até que idade (mais tarde, para quem ainda estuda). */
export const MESADA = { fortuna: 400_000, ate: 25, ateCursando: 31 } as const;
/** Com esta reserva, ninguém vive de bico nem recebe auxílio: vive do que tem. */
export const RESERVA_QUE_DISPENSA_O_BICO = 600_000;
/** Renda mínima de bicos e auxílios (reais de hoje por ano). */
export function pisoRenda(idade: number): number {
  if (idade < 18) return 0;
  if (idade < 65) return 9000;
  return 18000;
}

/**
 * Depois da aposentadoria, a velhice consome uma parte do patrimônio por ano
 * (remédio, plano de saúde, ajuda aos filhos): quem vive mais não acumula
 * para sempre. A parte é de 4% até R$ 2 milhões e de 1% do que passa disso:
 * remédio não custa proporcionalmente mais para quem tem uma fortuna, e uma
 * fortuna não pode derreter só porque o dono envelheceu. E tem teto: nenhum corpo gasta mais do que uma equipe de saúde
 * morando em casa, `TETO_DO_CUIDADO` vezes o que uma pessoa produz num ano (I-465: a conta chegava a trilhões por ano).
 */
export const TETO_DO_CUIDADO = 60;
export const GASTO_VELHICE = 0.04;
export const GASTO_VELHICE_ACIMA = 0.01;
export const TETO_GASTO_VELHICE = 2_000_000;
export const IDADE_GASTO_VELHICE = 65;

export function gastoDaVelhice(patrimonio: number, porPessoa = Infinity): number {
  if (patrimonio <= 0) return 0;
  return Math.min(porPessoa * TETO_DO_CUIDADO, GASTO_VELHICE * Math.min(patrimonio, TETO_GASTO_VELHICE) + GASTO_VELHICE_ACIMA * Math.max(0, patrimonio - TETO_GASTO_VELHICE));
}

/** Custo mínimo de vida de um adulto (reais de hoje por ano). */
export function pisoCusto(idade: number): number {
  return idade < 18 ? 0 : 10000;
}

/** Dívida que começa a tirar o sono (reais de hoje). */
export function dividaPesada(renda: number): number {
  return Math.max(10000, renda * 0.5);
}

/** Patrimônio que dá um pouco de paz (reais de hoje), e quanta paz por ano. */
export const PATRIMONIO_CONFORTO = 200000;
export const CONFORTO_FELICIDADE = 0.5;

// ---------------------------------------------------------------- personagens

/** Chance anual de um personagem adoecer (antes do traço). */
export function chanceDoenca(idade: number): number {
  if (idade < 40) return 0.008;
  if (idade < 60) return 0.025;
  if (idade < 75) return 0.05;
  return 0.09;
}
/** Saúde perdida ao adoecer e por ano enquanto doente. */
export const DOENCA_QUEDA = 14;
export const DOENCA_POR_ANO = 2.5;
export const CHANCE_CURA = 0.35;
/** Chance anual de demissão com o desemprego do lugar em 8% (personagens). */
export const DEMISSAO_BASE = 0.04;
/** Chance anual de quem joga ser demitido, no normal, num setor médio, com desemprego de 8%. */
export const DEMISSAO_JOGADOR = 0.025;
/** Negócio próprio: desvio-padrão do faturamento no ano e chance de aperto por ponto de piora do ciclo. */
export const VARIACAO_NEGOCIO = 0.05;
export const CHANCE_APERTO_NEGOCIO = 0.25;
export const RECOLOCACAO = 0.38;
/**
 * A vida dos irmãos ao fundo, por ano: o primeiro emprego (dos 18 aos 35), casar (dos 21 aos 45), ter filho (casado,
 * dos 23 aos 42, até três), separar e se mudar para longe (dos 20 aos 45). Chega à vida de quem joga como notícia.
 */
export const IRMAO_PRIMEIRO_EMPREGO = 0.35;
export const IRMAO_CASA = 0.07;
export const IRMAO_TEM_FILHO = 0.12;
/** O filho adulto de quem joga: entre que idades casa e tem o primeiro filho, e a chance de cada coisa por ano. */
export const FILHO_ADULTO = { de: 23, ate: 42, casa: 0.07, temFilho: 0.2, temFilhoSo: 0.025 };
export const IRMAO_SEPARA = 0.012;
export const IRMAO_MUDA = 0.025;
/**
 * O chefe pesa no trabalho: com afeto, promove mais e demite menos; magoado, o contrário. O fator da promoção vai de
 * 0,6 a 1,4, o da demissão de 0,7 a 1,8 (com 50 de vínculo e sem mágoa, 1 nos dois).
 */
export function fatorDoChefe(vinculo: number, magoa: number): { promocao: number; demissao: number } {
  const humor = (vinculo - 50) / 50 - magoa / 40;
  return { promocao: Math.max(0.6, Math.min(1.4, 1 + humor * 0.4)), demissao: Math.max(0.7, Math.min(1.8, 1 - humor * 0.4)) };
}
/** Quem mora longe esfria mais rápido sem contato. */
export const DISTANCIA_DE_QUEM_MORA_LONGE = 1.4;
/** Morando em outro país, a distância pesa mais isto. */
export const DISTANCIA_LA_FORA = 1.45;
export const IDADE_APOSENTADORIA = 65;
/** O padrão de vida aperta quando a reserva cobre menos que estes anos de déficit. */
export const ANOS_DE_RESERVA = 5;
/** Chance anual de o negócio de um personagem quebrar, por ponto de piora do ciclo (vezes quanto o setor sente). */
export const CHANCE_FALENCIA = 0.08;
/**
 * Quem vive de patrimônio (herdeiro, investidor, dono): chance por ano, por ponto de desemprego acima do normal e pelo
 * ciclo do setor, de perder uma fração do que tem e do que rende, em vez de ser demitido.
 */
export const CHANCE_PERDA_PATRIMONIO = 0.12;
export const PERDA_DO_PATRIMONIO = 0.2;
/** O vínculo volta devagar para o ponto de equilíbrio da família. */
export const RETORNO_VINCULO = 0.06;
/** Vínculo perdido por ano depois dos 20 de quem joga, sem contato (amigos perdem mais). */
export const DISTANCIA_ADULTO = 1.2;
/** Filho adulto cria a própria vida: fração da distância de quem joga que ele perde por ano. */
export const DISTANCIA_FILHO = 1.2;
/** Vínculo do casal que a rotina gasta por ano, sem cuidado. */
export const DESGASTE_CASAL = 1.4;

/** A relação (relacoes.ts): quanto da mágoa passa por ano sem o traço dizer outra coisa (o generoso perdoa mais, o rígido menos). */
export const PERDAO_BASE = 0.2;
/**
 * A segunda falta dói mais que a primeira: quem ainda está ferido (a partir de `aberta`) sente cada mágoa nova multiplicada.
 * A mágoa de quem nunca foi avisado saiu do jogo (ninguém falta ao que não sabe), e sem esta conta ninguém rompia mais.
 */
export const FERIDA_ABERTA = { aberta: 10, vezes: 1.8 } as const;
export const magoaQueDoi = (atual: number, nova: number): number => (nova > 0 && atual >= FERIDA_ABERTA.aberta ? nova * FERIDA_ABERTA.vezes : nova);
/** Quanto da confiança perdida ou ganha volta para a base (60) por ano: confiança é lenta. */
export const VOLTA_CONFIANCA = 0.04;
/** Cada ponto de mágoa baixa o ponto para onde o vínculo volta. */
export const MAGOA_NO_VINCULO = 0.5;
/** Mágoa a partir da qual a morte da pessoa deixa remorso em quem joga. */
export const MAGOA_REMORSO = 35;
/** Anos sem contato a partir dos quais a morte da pessoa deixa remorso (não deu tempo de se despedir). */
export const ANOS_REMORSO = 4;
/**
 * A falta: alguém próximo (vínculo a partir de VINCULO_DA_FALTA) passa um ano doente sem ver quem joga. A mágoa sobe
 * MAGOA_DA_FALTA mais um pedaço do vínculo (quem ama mais, espera mais), a confiança cai e o vínculo esfria.
 */
export const VINCULO_DA_FALTA = 35;
/**
 * O luto (luto.ts): de que idade em diante quem joga vive o velório; o vínculo que faz de alguém uma perda com cena; até
 * que idade a criança precisa de quem a crie; de quando ela decide se visita; quantos anos quem esperou em vão passa sem
 * avisar; quantos anos entre uma pergunta de visita e outra, e entre uma perda distante com cena e outra; e o quanto o
 * jeito de morrer já lido cede a vez.
 */
export const LUTO = { idade: 4, dosPais: 25, daCasa: 40, doAmigo: 35, idadeDeSerCriado: 16, idadeDaVisita: 10, anosSemAvisar: 5, entreVisitas: 18, entreDistantes: 25, repetido: 6 } as const;
export const MAGOA_DA_FALTA = 12;
export const CONFIANCA_DA_FALTA = 10;
/**
 * O empréstimo entre pessoas (promissorias.ts): a parcela atrasada magoa quem emprestou e tira a confiança (a primeira
 * vez é notícia; os anos seguintes de atraso pesam calados); ANOS_ATE_O_CALOTE anos sem pagar é calote; pagar até o fim
 * devolve a confiança.
 */
export const MAGOA_DA_PARCELA = 8;
export const CONFIANCA_DA_PARCELA = 8;
export const MAGOA_POR_ANO_DE_ATRASO = 4;
export const ANOS_ATE_O_CALOTE = 3;
export const MAGOA_DO_CALOTE = 18;
export const CONFIANCA_DO_CALOTE = 22;
export const CONFIANCA_DA_QUITACAO = 8;
export const VINCULO_DA_QUITACAO = 3;
/** Os projetos (projetos.ts): quantos ao mesmo tempo, e o que o fim faz com o humor de quem joga. */
export const MAX_PROJETOS = 3;
/** Os sonhos de pé ao mesmo tempo (bloco S1: a ambição e o amor); eles não tiram a vaga dos planos práticos. */
export const MAX_SONHOS = 2;
export const FELICIDADE_DA_CONQUISTA = 6;
export const FELICIDADE_DO_PRAZO_VENCIDO = -4;
export const FELICIDADE_DA_DESISTENCIA = -1;
/**
 * A situação dura tem a vez (I-360): de quantos em quantos anos a mesma volta a ter cena, e quantos anos de respiro entre
 * uma e outra, seja qual for. O sonho que quem joga escolheu também (I-382): em nove de cada dez vezes, ele passava vinte
 * anos ou mais sem uma cena, porque as dele disputavam o ano com todas as outras. E quem tem um cargo governa (I-441): a
 * cena do mandato vinha em 0,2% das vidas, e quem se elegia passava quatro anos sem decidir nada.
 * Quem tem empresa ou fortuna também (I-450): as cenas do negócio e do que o dinheiro compra ficavam com 1% dos anos do dono.
 */
export const VEZ_DA_SITUACAO = { respiro: 2, espera: { heranca: 1, sem_trabalho: 2, corpo: 14, divida: 3, salario_curto: 9, aperto: 9, tristeza: 10, sonho: 9, no_cargo: 4, urna: 1, negocio: 3, posses: 4 } } as const;
/** O storylet que lê um projeto vivo pesa tanto a mais para o diretor: a vida apoia a história começada. */
export const PESO_DO_PROJETO = 2;
/**
 * O ritmo (diretor.ts): o ano em que o que aconteceu tirou isto de felicidade é pesado; no ano seguinte, a história
 * leve (a que dá felicidade, na média dos desfechos) pesa tanto a mais, e a pesada, tanto a menos.
 */
export const PESO_DO_ANO_PESADO = 8;
export const RESPIRO_LEVE = 1.6;
export const RESPIRO_PESADO = 0.6;
/**
 * Agon (agon.ts): a partir de três anos sem decisão, cada ano calmo soma 6 pontos à chance de o ano ter história (até
 * 18, e nunca acima de 95%). A pressa conta as últimas doze decisões dos últimos quinze anos, com pelo menos quatro.
 * Depois de um ano com história da fila das marcadas, a que pode esperar cede a vez à vida de hoje (I-386); e depois de
 * três anos sem uma cena do mundo, o ano sem data marcada é dele (I-469).
 */
export const AGON = { filaCede: 1, mundoEspera: 1, mundoNaoEspera: 4, atrasoQueApressa: 3, atrasoQueEncerra: 7, calmaria: 3, memoria: 4, porAnoCalmo: 0.06, maximo: 0.18, teto: 0.95, decisoes: 12, minimo: 4, anosDaPressa: 15, menosComPressa: 0.2 } as const;
/** Mímesis (mimesis.ts): aos 15, o filho com vínculo de 45 ou mais e pouca mágoa pega o costume que viu duas vezes ou mais, desde o nascimento, se ele foi ao menos um terço dos exemplos. */
export const MIMESIS = { idade: 15, desde: 0, vinculo: 45, magoa: 25, vezes: 2, parte: 0.3 } as const;
/** Krisis (krisis.ts): menos de 8 ms por letra (até 2,5 s) não dá para ler; a partir da segunda vez, a chance cai 30% por vez, até um terço. */
export const KRISIS = { msPorLetra: 8, tetoMs: 2500, vezes: 2, fator: 0.7, piso: 0.35 } as const;
/**
 * Os segredos (segredos.ts): a chance anual de quem sabe contar a alguém (antes do traço, da mágoa e do vínculo), o
 * teto dela, a idade a partir da qual se conta e se ouve, e a mágoa com que quem sabe conta direto ao alvo, mesmo fora
 * do círculo (a vingança).
 */
export const CHANCE_DE_CONTAR = 0.22;
export const MAX_CHANCE_DE_CONTAR = 0.5;
export const IDADE_DE_CONTAR = 8;
export const MAGOA_DA_VINGANCA = 40;
/** Quem sabe conta mais a terceiros do que ao alvo: cada outra pessoa do círculo pesa isto; o alvo, 1. */
export const PESO_DE_QUEM_NAO_E_O_ALVO = 2;
/**
 * O negócio (negocio.ts, bloco H): na fundação, a parte do capital que vira capacidade (o resto fica no caixa) e a
 * demanda que a clientela já tem, como fração da capacidade; o imposto sobre o lucro; o quanto a qualidade e a marca
 * puxam o crescimento da demanda; a maior fatia do mercado do setor que uma empresa alcança; a parte da demanda que um
 * país de fora compra; a relação mínima para abrir mercado lá; o que vale o ativo vendido (fração do custo); e a
 * população que trabalha numa capital e numa cidade do interior (os empregos da empresa mexem no desemprego dela).
 */
export const CAPACIDADE_DA_FUNDACAO = 0.7;
export const DEMANDA_DA_FUNDACAO = 0.7;
export const IMPOSTO_DA_EMPRESA = 0.25;
export const ATRATIVIDADE_NO_CRESCIMENTO = 0.07;
export const FATIA_MAXIMA_DO_MERCADO = 0.3;
export const FATIA_DA_EXPORTACAO = 0.35;
export const RELACAO_PARA_EXPORTAR = 40;
export const VALOR_DE_VENDA_DOS_ATIVOS = 0.5;
export const PEA_DA_CAPITAL = 1_500_000;
export const PEA_DA_CIDADE = 300_000;
/** O dólar do ano no caixa da empresa: a fração da variação do câmbio que muda o que quem exporta recebe em reais e o que quem importa paga (vezes o quanto o setor sente o dólar). */
export const DOLAR_NO_CAIXA = 0.5;
/** O ano de cada negócio: a sorte na demanda, como fração da volatilidade de antes (o valor agora segue os fundamentos). */
export const SORTE_DO_NEGOCIO = 0.5;
/**
 * A concorrência (negocio.ts): a força da concorrente principal volta 15% por ano para a média do setor (50), sobe 4
 * quando quem joga atrai bem mais que ela e balança com a sorte; o lucro acima de 18% das vendas atrai concorrente nova
 * (25% ao ano, uma a cada cinco anos); quem cobra o preço popular e atrai mais provoca a guerra de preços (30% ao ano),
 * que corta 10% do preço de todo mundo por até três anos e tira 8 pontos por ano de quem perde a briga; abaixo de 30, a
 * concorrente quebra e a clientela dela vem junto (15% da demanda).
 */
export const CONCORRENCIA = { reversao: 0.15, reacao: 4, desvio: 3, margemQueAtrai: 0.18, chanceDeEntrar: 0.25, chanceDeGuerra: 0.3, corteNaGuerra: 0.1, perdaNaGuerra: 8, anosDeGuerra: 3, quebra: 30, clientela: 0.15 } as const;
/**
 * Os mercados de cada setor (negocio.ts › anoDosSetores, bloco H3): o preço é a oferta relativa elevada a −1/1,5,
 * entre 75% e 135% do normal; a obra do ano que vem é 80% da que estava em andamento mais 0,8 vez o lucro extra do
 * preço de agora (a teia de aranha com inércia: ciclos de uns oito anos); a procura do setor anda com o ciclo do país
 * e com uma sorte de 3,5% por ano. Cada 10% de
 * sobra de oferta multiplica a demissão de quem trabalha no setor por 1,3 e tira 3 pontos por ano da concorrente.
 */
export const CICLO_DO_SETOR = { elasticidade: 1.5, piso: 0.75, teto: 1.35, resposta: 0.8, inercia: 0.8, choque: 0.035, naDemissao: 3, naConcorrente: 30 } as const;
/**
 * O capitalismo integrado (negocio.ts, bloco H5): quem tem empresa no setor fornecedor compra a preço de custo (5% a
 * menos na parte do insumo, sem o ciclo do fornecedor); a folha de salários anda 3% por ponto de desemprego abaixo do
 * natural (de 80% a 125%); o imposto da empresa é 80%, 100% ou 125% do de sempre pela política de impostos; o lobby
 * custa 2% do valor da empresa (no mínimo R$ 1 milhão) e, por até três anos, tem 15% ao ano (mais a influência de quem
 * joga ÷ 200, até 50%) de baixar a política de impostos de um governo que não é o de quem joga.
 */
/**
 * A rival (bloco H6): a chance de o dono da concorrente nova ser alguém da vida e quem pode ser (a mágoa ou o vínculo
 * baixo), a briga média dos traços, a mágoa que torna a briga pessoal, a mágoa que a guerra de preços deixa e a idade
 * em que o dono passa o negócio adiante.
 */
export const RIVAL = { conhecido: 0.6, magoa: 15, vinculo: 45, garraMedia: 1.1, pessoal: 30, magoaDaGuerra: 10, idadeDeSair: 75 } as const;
/**
 * O gestor (bloco H6): o valor da empresa que o traz, os traços do jeito arrojado, o que a confiança dele em quem joga
 * anda (o aviso que deu razão a ele, o acerto de quem recusou, a proposta seguida que deu lucro), a mágoa do aviso, a
 * confiança abaixo da qual ele sai (ou a mágoa a partir da qual sai) e a força que leva para a concorrente.
 */
export const GESTOR = { valor: 10_000_000, arrojados: ['ambicioso', 'gastador', 'brigao', 'piadista'], avisou: 12, acertou: 3, seguiu: 4, magoa: 6, saida: 35, magoaQueLeva: 60, leva: 8 } as const;
export const CADEIA = { descontoDoProprio: 0.05, salarioPorPonto: 0.03, impostoPorNivel: [0.8, 1, 1.25], lobby: 0.02, lobbyMinimo: 1_000_000, chanceDoLobby: 0.15 } as const;
/** O crédito da empresa (negocio.ts): o juro real é a Selic menos a inflação mais o spread; a parcela, 10% da dívida por ano; o banco empresta até duas vezes o lucro mais 30% da estrutura. */
export const CREDITO_DA_EMPRESA = { spread: 3, amortizacao: 0.1, vezesOLucro: 2, daEstrutura: 0.3 } as const;
/** A mídia própria (bens.ts): a publicidade que ela vende por ano (fração do valor, num ano normal) e a influência que dá a quem é dono, por veículo. */
export const PUBLICIDADE_DA_MIDIA = 0.11;
export const INFLUENCIA_DA_MIDIA = 1.5;
/** O segredo que a pessoa sabe pesa contra o pedido: a gravidade do tema dividida por isto (o caso, 12, tira 0,5). */
export const PESO_DO_SEGREDO = 24;
/** A vontade realizada: o afeto que ela traz e a mágoa que ela leva. */
export const VINCULO_DA_VONTADE = 8;
export const MAGOA_DA_VONTADE = 10;
/** De quem se gosta quando a origem não diz: só do mesmo gênero e de todos. O resto gosta do outro gênero. */
export const MESMO_GENERO = 0.08;
export const TODOS_OS_GENEROS = 0.07;
/**
 * O assunto do filho (familia.ts › assuntoDoFilho): depois de dois anos juntos, a chance por ano de a conversa chegar.
 * Em dez anos de casal, nove em cada dez já conversaram. E a chance por ano da gravidez que ninguém planejou.
 */
export const ANOS_ATE_O_ASSUNTO_DO_FILHO = 2;
export const CHANCE_DO_ASSUNTO_DO_FILHO = 0.2;
export const CHANCE_DE_GRAVIDEZ_SURPRESA = 0.025;
/** Depois do primeiro filho, o descuido é mais raro. */
export const CHANCE_DE_OUTRA_SURPRESA = 0.012;
/** Chance anual de alguém aparecer na vida de quem está sem namoro (antes de paquera, aparência e traço). */
export function chanceDeAmor(idade: number): number {
  if (idade < 16) return 0;
  if (idade < 18) return 0.3;
  if (idade < 30) return 0.28;
  if (idade < 45) return 0.18;
  if (idade < 60) return 0.09;
  return 0.035;
}
/**
 * Chance por ano de o par perguntar se vocês vão casar, depois de dois anos de namoro, antes do vínculo (I-540). Sem
 * ela, a pergunta disputava o ano com centenas de cenas, e 16% das vidas casavam.
 */
export function chanceDeQuererCasar(idade: number): number {
  return idade < 25 ? 0.02 : idade < 28 ? 0.06 : idade < 45 ? 0.13 : idade < 65 ? 0.07 : 0.03;
}
/** Chance por ano de um casamento de quatro anos ou mais entrar em crise: quase nada para quem se gosta, muito para quem guarda mágoa (I-540). */
export function chanceDeCriseNoCasamento(vinculo: number, magoa: number): number {
  return 0.008 + 0.06 * Math.max(0, 1 - vinculo / 75) + 0.04 * Math.min(1, magoa / 30);
}
/**
 * Chance por ano de um namoro sem casamento esfriar, pela idade (o namoro de adolescente dura pouco), antes do vínculo:
 * com o vínculo de quem acabou de chegar (70), vale 70% disso; com 40, inteira.
 */
export function chanceDoNamoroEsfriar(idade: number): number {
  if (idade < 21) return 0.35;
  if (idade < 26) return 0.25;
  if (idade < 31) return 0.14;
  if (idade < 41) return 0.05;
  return 0.04;
}
/** Quantos anos uma conversa que começou numa saída continua de pé sem outra saída. */
export const ANOS_DA_PAQUERA = 3;
/** No ano seguinte a uma conversa que rendeu, a chance de vocês se verem de novo (I-501). */
export const CHANCE_DO_REENCONTRO = 0.6;
/** Sair da casa dos pais (I-501): com salário, a chance por ano; aos 25 a conversa vem; depois dos 30 a casa é sua. */
export const CHANCE_DE_SAIR_DE_CASA = 0.3;
export const IDADE_DA_CASA = { certa: 25, fim: 30 } as const;
/** O mínimo que o mês custa a quem mora com os pais, em relação a quem mora só. */
export const PARTE_NA_CASA_DOS_PAIS = 0.6;
/** Até quantos anos sem falar com a mãe ou o pai você ainda aparece no Natal deles, e encontra os irmãos. */
export const ANOS_SEM_MESA = 4;
/** Cada ponto de paquera (sair, conhecer gente) aumenta a chance em tanto, até 3 pontos. */
export const PAQUERA_AMOR = 0.6;
/** Namoro que dura isso (anos) já é união: a morte de quem você ama deixa você viúv{o|a}. */
export const ANOS_UNIAO = 5;

/** Chance anual de um personagem tomar uma iniciativa (quando há storylet para isso). */
export const ATIVIDADE_PERSONAGEM = 0.22;
/** No ano de sorteio em que alguém da sua vida resolveu agir, a chance de a história ser dessa pessoa, e não do mundo. */
export const VEZ_DAS_PESSOAS = 0.3;
/** Depois destes anos adultos sem ninguém da sua vida agir, a próxima iniciativa passa na frente da situação de hoje. */
export const SEM_GENTE_HA_MUITO = 8;
/** No ano livre de quem tem uma profissão, a chance de a história ser do ofício, e os anos entre uma e outra. */
export const VEZ_DO_OFICIO = 0.5;
export const ENTRE_OFICIOS = 5;
/** Depois destes anos sem nenhuma, a história do ofício passa na frente do que está marcado e pode esperar. */
export const SEM_OFICIO_HA_MUITO = 8;
/** No ano sem nada marcado, a chance de alguém bater na porta com um motivo e um pedido (demiurgo.ts). */
export const VEZ_DE_QUEM_CHEGA = 0.1;
/** A tentação pequena (o recibo falso, a carga barata) tem a vez em parte dos anos livres de quem está limpo, e não volta logo (I-506). */
/** O sonho de pé tem um passo no ano seguinte ao da promessa e, depois, um a cada tantos anos (I-508). */
export const ENTRE_PASSOS_DO_SONHO = 3;
export const VEZ_DA_TENTACAO = 0.25;
export const ENTRE_TENTACOES = 15;
/** A chance, a cada ano sem pressa, de alguém ajudar e sumir: uma vez por vida, e é a porta do retorno. */
export const VEZ_DA_LACUNA = 0.4;
/** A chance de o ano ser da cena que lembra duas escolhas de quem joga (costumes.ts), quando há duas para lembrar (I-444). */
export const VEZ_DO_COSTUME = 0.35;
/** Quem tem empresa: depois destes anos sem uma história do negócio, ela passa na frente do que pode esperar. */
export const SEM_NEGOCIO_HA_MUITO = 5;
/** Depois destes anos sem nenhuma, a cena que lembra as escolhas passa na frente do que está marcado e pode esperar. */
export const SEM_COSTUME_HA_MUITO = 6;
/** Por quantos anos a volta de uma ação livre cede a vez à vida de hoje, antes de virar uma marcada como as outras (diretor.ts › paciente). */
export const PACIENCIA_DA_VOLTA = 3;
/** No ano de eleição em que a vida não tem nada mais urgente, a chance de a história ser a da urna. */
export const VEZ_DA_URNA = 0.4;
/** Quem passou uma eleição inteira sem que a urna aparecesse vota na próxima: a eleição tem data, e a lembrança marcada, não (I-495). */
export const URNA_ESPERA = 16;
/** Quanto o vínculo médio com quem está perto puxa a felicidade de base (por ponto acima de 50). */
export const PESO_VINCULO_FELICIDADE = 0.09;
/** Acima disso, mais vínculo não traz mais felicidade de base (retorno decrescente). */
export const TETO_VINCULO_FELICIDADE = 78;

// ---------------------------------------------------------------- empresa

/** Abaixo deste valor, a empresa de quem joga quebra. */
export const PISO_EMPRESA = 5000;
/** O menor capital para abrir uma empresa pela folha Dinheiro (um MEI com o básico). */
export const CAPITAL_MINIMO_EMPRESA = 5000;
/** Por ano, a tração volta este tanto para a do setor (o resto fica: crescer vira hábito, encolher também). */
export const REVERSAO_TRACAO = 0.15;
/** Sorte e azar na tração de um ano, em pontos percentuais. */
export const DESVIO_TRACAO = 4;
/** Cada década de valor acima disto tira tantos pontos da tração para onde a empresa volta: gigante cresce devagar. */
export const PORTE_GRANDE = 1e7;
export const PENALIDADE_PORTE = 3;
/** Inteligência acima de 50 soma à tração para onde a empresa volta (cada 10 pontos, 1 ponto percentual). */
export const TALENTO_TRACAO = 0.1;
/** O pior ano possível: a empresa perde no máximo isto do valor. */
export const PIOR_ANO_EMPRESA = -0.95;

/**
 * Quanto o valor de uma empresa balança num ano (desvio-padrão), pelo
 * tamanho: 30% para uma de R$ 50 mil, 25% com R$ 5 milhões, 20% com
 * R$ 500 milhões, 12% no mínimo. O setor multiplica (DefSetor.risco).
 */
export function volatilidadeDaEmpresa(valor: number): number {
  const ordem = Math.log10(Math.max(1e4, valor));
  return Math.max(0.12, 0.32 - 0.025 * (ordem - 4));
}

/** Vender uma empresa na fase do país: na crise só sai com desconto; na economia aquecida, com prêmio. */
export function precoDeVenda(faseEmpresa: number): number {
  return Math.max(0.5, 1 + 2 * faseEmpresa);
}

// ---- o tamanho do mundo (auditoria de 11/10: sem isto, a empresa e a fortuna cresciam sem fim)

/**
 * Quanto o mercado comporta de dinheiro aplicado de um só dono (a carteira de quem joga somada ao caixa aplicado das
 * holdings dele): o excedente fica parado (nem rende, nem perde). É uma parte do PIB, porque a bolsa e os títulos de
 * um país têm o tamanho da economia dele: 43% do PIB, que são os R$ 5 trilhões de 2026 (economia.ts › capacidadeDoMercado).
 */
export const CAPACIDADE_DO_MERCADO = 5e12;
export const PARTE_DO_MERCADO_NO_PIB = 5e12 / 1.17e13;
/**
 * Quem compra uma empresa paga com dinheiro que existe: um comprador só junta, no máximo, 20% do PIB, e nunca mais que
 * metade do que as empresas e as famílias têm. A bancada achou "um grupo de São Paulo" pagando 1,4 PIB por uma empresa.
 */
export const PARTE_DO_COMPRADOR_NO_PIB = 0.2;
export const PARTE_DO_COMPRADOR_NO_MERCADO = 0.5;
/**
 * As classes pequenas têm o tamanho delas (etapa 02): o mercado de cripto e o de fundos imobiliários do Brasil somam uns
 * 2% a 3% do PIB cada. Um dono só não aplica mais que 3% do PIB em cada uma; o excedente fica parado. A bancada achou
 * uma dinastia com 39% do PIB em cripto rendendo 53% do PIB num ano, que o mercado pagava sem ter o dinheiro.
 */
export const PARTE_DA_CLASSE_NO_PIB: Partial<Record<'cripto' | 'fii', number>> = { cripto: 0.03, fii: 0.03 };
/** Gente que uma empresa consegue empregar no máximo (as maiores do mundo empregam uns 3 milhões). */
export const MAX_FUNCIONARIOS = 3e6;
/** Valor da empresa por pessoa empregada, enquanto ela é pequena. */
export const VALOR_POR_FUNCIONARIO = 150000;

// ---- quem manda na empresa (incremento 6: a empresa que depende de quem manda nela)

/** Quanto uma empresa nova depende de quem a abriu (0 a 100); com sócios, só a parte de quem joga. */
export const DEPENDENCIA_INICIAL = 80;
/** Quanto do talento de quem manda ainda pesa na tração de uma empresa que não depende de ninguém; o resto pesa na proporção da dependência. */
export const TALENTO_MINIMO = 0.25;
/** Pontos de tração que a equipe dá sozinha a uma empresa que anda sem o dono (proporcional ao quanto ela anda sozinha). */
export const TRACAO_DA_EQUIPE = 1;
/** Fração do valor que a empresa perde na morte de quem manda, vezes a dependência (a 80, perde 32%). */
export const PERDA_SEM_DONO = 0.4;
/** Desconto que o comprador dá pela dependência, vezes ela (a 80, paga 20% menos). */
export const DESCONTO_DA_DEPENDENCIA = 0.25;
/**
 * O freio do tamanho pesa mais na empresa que depende do dono (a mesa dele tem tamanho) e menos na que anda
 * sozinha: o freio vezes 1 + GARGALO_DO_DONO × (dependência − 0,5). Com dependência de 50%, é o freio de sempre.
 */
export const GARGALO_DO_DONO = 0.8;

// ---- o grupo de empresas (incremento 9: mais de uma empresa, subsidiárias, fusões e bolsa)

/** Quantos anos de aula tem cada curso que não tem quatro (a medicina, seis, é uma marca dentro de saúde). */
export const ANOS_DO_CURSO: Record<string, number> = { engenharia: 5, direito: 5 };

/** Empresas de uma vez (a que quem joga toca e as outras); para abrir mais, venda ou junte duas. Eram 24, e o dono com trilhões bateu no teto (I-306). */
export const MAX_EMPRESAS = 60;

/**
 * A holding (missão Capitalismo vivo): a estrutura dela por ano (o escritório, a auditoria, o conselho), paga do caixa,
 * em reais de hoje.
 */
export const HOLDING = { estrutura: 150_000, minimo: 6_000, parte: 0.01 } as const;
/**
 * As unidades operacionais (unidades.ts, missão Capitalismo vivo): quantas por empresa (a lista cabe no celular), quanto
 * da estrutura segue o custo de vida da cidade (o salário e o aluguel), o que vale a unidade vendida funcionando (do que
 * custaria construir), o porte certo do laboratório e do centro de distribuição (das vendas) e o que eles fazem com ele
 * (o P&D rende até 50% mais; cada venda custa até 5% menos), o que custa construir uma de apoio (o porte vezes 3) e o
 * custo de uma pessoa por ano nelas.
 */
/**
 * O ciclo de vida do produto (negocio.ts, I-160): a geração envelhece depois de 8 anos (a qualidade que ela sustenta cai
 * 1,5 ponto por ano, até 10), e lançar a nova custa 4% das vendas do ano (no mínimo R$ 20 mil), devolve 6 pontos de
 * qualidade e 4 de marca na hora e só vale a partir do segundo ano da geração.
 */
export const PRODUTO = { envelhece: 8, porAno: 1.5, maximo: 10, custo: 0.04, minimo: 20_000, qualidade: 6, marca: 4, intervalo: 2 } as const;
/** O resto do mundo, fora do Brasil e dos quatro países de fora: quantas vezes o PIB do Brasil (o planeta dá umas 50). */
export const RESTO_DO_MUNDO = 14;
export const UNIDADES = {
  maximo: 8,
  pesoDaCidade: 0.4,
  vendaFuncionando: 0.8,
  laboratorio: { porte: 0.02, efeito: 0.5 },
  centro: { porte: 0.015, efeito: 0.05 },
  obraDoApoio: 3,
  porPessoa: 90_000,
  /** A obra de uma unidade nova que produz, como fração da capacidade da empresa (a de 25% é a padrão). */
  fracoes: [0.1, 0.25, 0.5, 1],
} as const;
/**
 * A concorrente comprada vem com as subsidiárias dela, pelo tamanho: nenhuma até uns R$ 4 milhões, umas 8 com
 * R$ 300 milhões, 27 com R$ 3 bilhões. É o que leva um grupo às centenas.
 */
export function subsidiariasDoRival(valor: number): number {
  return Math.floor(Math.sqrt(Math.max(0, valor) / 1e6) / 2);
}
/** Cada subsidiária vale isto do valor da empresa: o negócio da própria empresa conta por duas. */
export function fracaoDeUmaSubsidiaria(subsidiarias: number): number {
  return 1 / (Math.max(0, subsidiarias) + 2);
}
/** Quantas subsidiárias saem de uma vez numa venda: uma, até dez; depois, um décimo delas. */
export function subsidiariasPorVenda(subsidiarias: number): number {
  return Math.max(1, Math.floor(subsidiarias / 10));
}
/** Fusão de duas empresas de quem joga: o ganho (corte de custos, preço) no mesmo ramo e o desconto de conglomerado em ramos diferentes, com sorte. */
export const SINERGIA_DA_FUSAO = { mesmoRamo: 0.08, outroRamo: -0.02, desvio: 0.08 } as const;
/** Pontos de tração da fusão no mesmo ramo (o mercado fica mais fechado, como numa compra). */
export const TRACAO_DA_FUSAO = 2;
/** Abrir o capital: o menor valor, quanto a empresa passa a valer a mais por ter preço todo dia, quanto da parte de quem joga ele vende na estreia e quanto a dependência cai (conselho, auditoria, balanço público). */
export const MINIMO_BOLSA = 1e8;
/**
 * A bolsa de verdade (bloco H7): a emissão de ações (a fração da empresa vendida em ações novas: o dinheiro vai para o
 * caixa e a parte de quem joga encolhe), a recompra do controle (a fração que garante a maioria e o prêmio de quem
 * vende), a oferta hostil pela concorrente (o prêmio sobre o preço do dia, o que se perde quando falha, a força e a
 * mágoa que ficam, os anos entre ofertas) e a oferta contra quem perdeu a maioria (a chance no ano, e mais com a
 * concorrente forte), e a chance de quem compra ser a dona da concorrente, e não um fundo.
 */
export const BOLSA = { emissao: 0.15, controle: 0.51, premioRecompra: 0.1, premioHostil: 0.35, custoDaOferta: 0.05, forcaQueFica: 10, magoaDaOferta: 30, anosEntreOfertas: 3, chanceContraVoce: 0.12, rivalForte: 0.1, daRival: 0.6 } as const;
export const PREMIO_DA_BOLSA = 0.2;
export const FRACAO_NA_ESTREIA = 0.2;
export const GOVERNANCA_DA_BOLSA = 15;
/** Na bolsa, o valor anda também com o humor do mercado de ações do ano (o que a bolsa rendeu além do esperado para a fase). */
export const PESO_DA_BOLSA = 0.6;
/** A partir de tantas subsidiárias, o grupo é um conglomerado: o nome abre portas (influência). */
export const SUBSIDIARIAS_DO_CONGLOMERADO = 20;

// ---- o país vivo (incremento 8: estatísticas que andam, governos que se alternam, políticas que mudam a vida)

/** O crescimento (% do PIB ao ano) para onde a economia volta, com as políticas médias e as contas em ordem. */
export const CRESCIMENTO_POTENCIAL = 2;

/**
 * O país em números (bloco A, 19/10): o Brasil de 2026 tem PIB de R$ 11,7 trilhões e 213 milhões de pessoas. O PIB
 * anda com o crescimento real de cada ano. A população cresce 0,45% ao ano em 2026 e desacelera 0,022 ponto por ano
 * (a transição demográfica: começa a encolher perto de 2046), até −0,35% ao ano; a saúde pública acima de 50 soma 0,01
 * ponto por ponto (vive-se mais), e a pobreza acima de 25 soma 0,006 (famílias maiores).
 */
export const PAIS_EM_2026 = { pib: 1.17e13, populacao: 2.13e8 } as const;
/**
 * O país antes de 2026, de verdade (docs/paises.md): a gente de cada censo do IBGE, em milhões, e a renda por pessoa
 * diante da de 2026 (Banco Mundial desde 1960, em dólares constantes; antes, a série de Maddison emendada em 1980). O
 * ponto de 2025 segura o 1,4% de 2026. Entre dois pontos, o ritmo é constante.
 */
export const GENTE_DE_ANTES: readonly (readonly [number, number])[] = [
  [1820, 4.51], [1850, 7.23], [1872, 9.93], [1890, 14.33], [1900, 17.44], [1920, 30.64], [1940, 41.24], [1950, 51.94], [1960, 70.99], [1970, 94.51], [1980, 121.15], [1991, 146.92], [2000, 169.59], [2010, 190.76], [2022, 203.08], [2026, 213],
];
export const RENDA_DE_ANTES: readonly (readonly [number, number])[] = [
  [1820, 0.0815], [1850, 0.0866], [1870, 0.09], [1900, 0.085], [1930, 0.132], [1950, 0.21], [1960, 0.263], [1970, 0.364], [1980, 0.655], [1991, 0.618], [2000, 0.69], [2010, 0.89], [2014, 0.945], [2020, 0.853], [2025, 0.98609754], [2026, 1],
];
/**
 * Os filhos por mulher e as crianças que morriam antes dos cinco anos, por mil nascidas (cloto.ts). Desde 1960, Banco
 * Mundial (SP.DYN.TFRT.IN e SH.DYN.MORT). Antes disso não há série por ano: os valores são uma leitura do jogo, que
 * continua para trás o nível de 1960.
 */
export const FILHOS_POR_MULHER: readonly (readonly [number, number])[] = [
  [1820, 6.3], [1870, 6.3], [1940, 6.2], [1960, 6.05], [1965, 5.68], [1970, 4.93], [1975, 4.42], [1980, 4.04], [1985, 3.48], [1990, 2.9], [1995, 2.57], [2000, 2.25], [2005, 1.94], [2010, 1.79], [2020, 1.65], [2026, 1.6],
];
export const MORTES_ATE_OS_CINCO: readonly (readonly [number, number])[] = [
  [1820, 300], [1870, 270], [1900, 250], [1940, 210], [1960, 169.8], [1965, 148.5], [1970, 132.1], [1975, 115.4], [1980, 95.8], [1985, 76.5], [1990, 62.8], [1995, 47.7], [2000, 34.4], [2005, 24.6], [2010, 18.6], [2020, 14.9], [2026, 14],
];
/** O tamanho da família e o risco do berço por classe de origem, a parte do risco que é do primeiro ano, e a chance anual de gravidez de um casal em 1940. */
export const BERCO = {
  casaCheia: [1, 0.95, 0.9, 0.8, 0.7, 0.65, 0.6, 0.6],
  porClasse: [1.4, 1.2, 1, 0.75, 0.5, 0.35, 0.3, 0.3],
  primeiroAno: 0.75,
  gravidez: 0.24,
} as const;
export const DEMOGRAFIA = { taxa2026: 0.45, porAno: 0.022, piso: -0.35, porSaude: 0.01, porPobreza: 0.006, porEspaco: 0.5 } as const;
/**
 * O crescimento de longo prazo (etapa 02, I-183): o PIB é gente vezes o que cada pessoa produz. O que cada pessoa
 * produz persegue a renda potencial do país (`pais.renda_potencial`: a de equilíbrio com políticas médias), que anda
 * com a fronteira de produtividade do mundo. A fronteira avança 1,4% ao ano em 2026 (o ritmo por pessoa dos países
 * ricos de 1990 a 2019) e desacelera (as ideias vêm de gente, e a população do mundo para de crescer perto de 2085):
 * a cada 150 anos o avanço cai a 37%, e a fronteira inteira soma 8,2 vezes a de 2026. O país fecha 2% ao ano da
 * distância (em log) até a renda potencial dele; em 2026 ela está 8% acima da renda de hoje, o que dá os 2% de
 * crescimento potencial de sempre (1,4 da fronteira, 0,45 de gente e 0,15 de convergência). Escola, tecnologia,
 * políticas, dívida e violência continuam somando e tirando pontos de crescimento, mas agora mudam o nível para onde o
 * país vai (cada ponto vale uns 65% de nível), não o ritmo para sempre.
 */
export const LONGO_PRAZO = { fronteira2026: 1.4, escala: 150, convergencia: 2, nivel: Math.exp(0.075), tetoDaConvergencia: 6 } as const;
/**
 * A economia aquecida é o crescimento acima do potencial (o hiato), não um número fixo (etapa 02): 2 pontos acima
 * para entrar, como os 4% de sempre com o potencial de 2%. Num país que envelheceu e cresce 0,8% ao ano, 3% já é
 * aquecer (a inflação e o desemprego do modelo já liam o hiato). A recessão e a crise continuam sendo o PIB caindo.
 */
export const AQUECIDA_ACIMA_DO_POTENCIAL = 2;
/** Quanto do desvio do crescimento fica para o ano seguinte, e a sorte do ano (pontos percentuais). */
export const PERSISTENCIA_DO_CRESCIMENTO = 0.8;
export const DESVIO_DO_CRESCIMENTO = 1.05;
/** A fase do ciclo é o nome do crescimento: a partir de quanto é expansão, normal e recessão (abaixo, crise). */
export const LIMITES_DAS_FASES = { expansao: 4, normal: -0.5, recessao: -2.5 } as const;
/**
 * Para sair de uma fase, o crescimento precisa passar do limite com esta folga (sem ela, o país trocava de fase a cada
 * ano). A da economia aquecida subiu de 1 para 1,25 ponto na etapa 02: com a aquecida medida acima do potencial e as
 * recessões mais frequentes, o país passava de 18 viradas a cada 70 anos (medido em 400 vidas: 18,3 → 17,7, com a
 * aquecida em 26% dos anos). A saída da recessão e da crise não mudou (a duração das crises é a mesma).
 */
export const FOLGA_DAS_FASES = { expansao: 1.25, recessao: 0.5, crise: 0.5 } as const;
/**
 * Os choques: a crise (tira crescimento e põe inflação) e o boom de quem compra o que o Brasil vende. Vêm dos
 * países de fora (diplomacia.ts), vezes o peso deles no comércio, ou da fuga de capitais quando a dívida daqui
 * passa de 100% do PIB.
 */
export const CHOQUE_DA_CRISE = -3;
export const INFLACAO_DA_CRISE = 2.5;
export const CHOQUE_DO_BOOM = 2;
/** A fuga de capitais: a chance por ano cresce 0,2 ponto por ponto de dívida acima de 100% do PIB, até 8%. */
export const FUGA_DE_CAPITAIS = { acima: 100, porPonto: 0.002, teto: 0.08 } as const;
/** Desemprego (%) com a economia no potencial; a inflação que o Banco Central persegue; o juro real neutro. */
export const DESEMPREGO_NATURAL = 8.5;
export const META_DE_INFLACAO = 4.5;
export const JURO_REAL_NEUTRO = 4;
/** A Selic média (%) do modelo: com ela, a dívida de quem joga paga JUROS_DIVIDA. */
export const JUROS_MEDIOS = 9.2;
/**
 * O dinheiro (moeda.ts, bloco $): o que circula (as empresas e as famílias), o caixa do governo e a base do Banco
 * Central, em fração do PIB, na abertura das contas; quanto o excesso de dinheiro (em %) acende a inflação e aquece o
 * crescimento do ano seguinte; quanto da distância até o que a economia precisa o crédito dos bancos fecha por ano, e
 * quanto ele anda por ponto de juro real abaixo do neutro; e o que o
 * Banco Central emite por ano, em fração do PIB, em cada nível da política da moeda (contida, regular, impressora).
 */
export const MOEDA = { circulante: 0.45, governo: 0.1, base: 0.06, naInflacao: 0.25, noCrescimento: 0.04, fechamento: 0.5, credito: 0.5, emissao: [-0.01, 0, 0.03] } as const;
/** A dívida pública (% do PIB) para onde as contas puxam: acima dela, o mercado cobra e quem governa corta. */
export const DIVIDA_DE_EQUILIBRIO = 75;
export const REACAO_FISCAL = 0.05;
/** No ano da eleição, o governo abre os cofres (empurrão na economia). */
export const IMPULSO_ELEITORAL = 0.5;
/** Quanto do empurrão de quem governa (pais.impulso) sobra no ano seguinte. */
export const MEMORIA_DO_IMPULSO = 0.5;
/** Chance de o governo ser reconduzido: a aprovação (0 a 1) mais isto, entre os limites. */
export const VANTAGEM_DE_QUEM_GOVERNA = 0.05;
export const LIMITES_DA_RECONDUCAO = [0.15, 0.85] as const;
/** Peso do voto de quem joga (com amigos e família que vão atrás): o mínimo, mais a influência dividida por isto. */
export const PESO_DO_VOTO = 0.04;
export const INFLUENCIA_POR_VOTO = 250;
/** Renda anual abaixo da qual a pessoa é pobre: não paga o imposto de renda e recebe o auxílio. */
export const LINHA_DA_POBREZA = 24000;
/** A saúde pública pesa na mortalidade de quem depende dela (classe até 4): (50 − índice) / isto. */
export const PESO_DA_SAUDE_PUBLICA = 120;
/** Homicídios por 100 mil, vezes o perfil de idade e gênero, é a chance anual de morrer de violência. */
export const PERFIL_DA_VIOLENCIA: readonly [number, number, number][] = [
  [15, 24, 2],
  [25, 34, 1.5],
  [35, 44, 0.9],
  [45, 59, 0.45],
];
export const VIOLENCIA_POR_GENERO = { m: 1.5, f: 0.3 } as const;
/** Quem é rico (classe 5 ou mais) tem carro blindado e condomínio: a violência pesa isto. */
export const VIOLENCIA_DOS_RICOS = 0.4;
/** A escola pública (classe de origem até 3) soma à inteligência, dos 6 aos 17, (índice − 50) / isto por ano. */
export const PESO_DA_ESCOLA_PUBLICA = 40;

// ---- o mundo lá fora (incremento 10: os países de fora, o dólar, sanções e acordos)

/** A sorte que todos os países de fora dividem num ano (pontos de crescimento) e quanto do desvio de cada um fica para o ano seguinte. */
export const DESVIO_DO_MUNDO = 0.5;
export const PERSISTENCIA_DE_FORA = 0.6;
/** A crise e o boom lá fora: o tombo e o salto do crescimento deles. */
export const CHOQUE_LA_FORA = { crise: -4, boom: 3 } as const;
/** Um país de fora com este peso no comércio passa o choque inteiro ao Brasil; os menores, uma parte. */
export const PESO_CHEIO = 0.3;
/** A economia (em PIBs do Brasil) cuja crise chega inteira aqui, mesmo comprando pouco: os Estados Unidos em 2008. */
export const TAMANHO_CHEIO = 12;
/** Quanto do que o mundo compra a mais (ou a menos) vira crescimento aqui: por ponto de crescimento lá, vezes o peso dele. */
export const PESO_DA_DEMANDA_EXTERNA = 0.15;
/** Sanção e acordo: pontos de crescimento por ano aqui, vezes o peso do país (a OCX pesa 0,31). */
export const CUSTO_DA_SANCAO = 1.2;
export const GANHO_DO_ACORDO = 0.5;
/** A relação anda este tanto do caminho até o alvo por ano, com sorte (pontos). */
export const RITMO_DA_RELACAO = 0.2;
export const DESVIO_DA_RELACAO = 3;
/** A postura de quem governa: a relação com quem ele se aproxima sobe, e a com o rival deles cai. */
export const POSTURA = { amigo: 15, rival: -15 } as const;
/**
 * A sanção: abaixo desta relação, a chance por ano cresce com o quadrado da distância, até `chance` com a
 * relação em zero (27 dá 3% ao ano; 15, 20%); acima do fim, acaba, e mesmo com a relação fria ela cansa
 * (chance por ano): o mercado de lá sente falta do que comprava daqui.
 */
export const SANCAO = { abaixo: 35, chance: 0.6, acaba: 38, cansaco: 0.15 } as const;
/** O acordo: acima desta relação (com a fronteira aberta ou moderada), fica à vista; abaixo do fim, acaba. */
export const ACORDO = { acima: 70, chance: 0.12, acaba: 45 } as const;
/** O dólar em reais de hoje com o mundo calmo e as contas em ordem; quanto do caminho até o alvo ele anda por ano e a sorte de um ano. */
export const CAMBIO_BASE = 5;
export const RITMO_DO_CAMBIO = 0.3;
export const DESVIO_DO_CAMBIO = 0.08;
/**
 * O que leva o dólar: a dívida daqui (por ponto acima de 75% do PIB), o juro real (por ponto acima de 4%), o
 * que o mundo compra, as sanções e a economia daqui no ano anterior (por ponto acima ou abaixo do potencial:
 * o Brasil em crise espanta o dinheiro) puxam o alvo; a crise e o boom lá fora são um salto no ano (log), que
 * o ritmo desfaz aos poucos.
 */
export const PESOS_DO_CAMBIO = { divida: 0.004, juroReal: -0.03, demanda: -0.04, sancao: 0.06, hiato: -0.03, crise: 0.15, boom: -0.08 } as const;
/** Quanto a alta do dólar passa para a inflação: pontos de inflação por ponto percentual de alta. */
export const REPASSE_DO_CAMBIO = 0.08;
/** O ato de quem governa lá fora: aproximar-se sobe a relação (e esfria a do rival); romper derruba a relação e dá popularidade. */
export const ATO = { aproximar: 15, rival: -8, romper: -40, popularidade: 4 } as const;
/** O acordo proposto por quem governa precisa desta relação. */
export const RELACAO_PARA_ACORDO = 60;
/** Nas empresas, por ano: o dólar (vezes a sensibilidade do setor), a tarifa (vezes a proteção do setor) e a sanção e o acordo de quem compra do setor (vezes peso ÷ 0,3). */
export const DOLAR_NA_EMPRESA = 0.5;
export const PROTECAO_NA_EMPRESA = 0.02;
export const SANCAO_NA_EMPRESA = -0.08;
export const ACORDO_NA_EMPRESA = 0.02;

// ---- o Tesouro (bloco B: o título público como contrato, o cupom, o vencimento e o calote)

/** Os prazos do título (anos): quem compra escolhe por quanto tempo empresta ao governo. */
export const PRAZOS_DO_TITULO = [5, 10, 20] as const;
/**
 * A taxa do título (% ao ano acima da inflação): o juro real do ano, mais o prêmio do prazo (por ano de prazo) e o
 * risco da dívida (por ponto acima de `acima`% do PIB, até `teto`), menos o imposto de renda do cupom; nunca abaixo
 * do `piso`. Fica travada na compra.
 */
export const TAXA_DO_TITULO = { premioPorAno: 0.05, riscoPorPonto: 0.05, acima: 90, teto: 3, imposto: 0.15, piso: 0.5 } as const;
/** O mundo tem tamanho: títulos ao mesmo tempo, a menor compra (reais) e a fatia máxima da dívida do país nas mãos de quem joga. */
export const MAX_TITULOS = 5;
export const COMPRA_MINIMA_DE_TITULO = 100;
export const FATIA_MAXIMA_DA_DIVIDA = 0.3;
/**
 * O calote: com a dívida acima de `acima`% do PIB, numa recessão ou numa crise, a chance por ano cresce `porPonto` por
 * ponto, até `teto`. Quem tem título perde `titulos` do valor e a renda fixa perde `rendaFixa`; a dívida do país cai
 * `perdao`; a economia perde `choque` pontos de crescimento no ano e ganha `inflacao` pontos de inflação; e a Selic
 * paga `premio` pontos a mais, que somem em `anos` anos (a confiança que volta devagar).
 */
export const CALOTE = { acima: 100, porPonto: 0.01, teto: 0.25, titulos: 0.3, rendaFixa: 0.15, perdao: 0.25, choque: -2, inflacao: 2, premio: 2, anos: 6 } as const;

// ---- a coroa recebe (bloco C: a forma da coroa, a dotação e a ilha)

/**
 * Como a coroa recebe, no Brasil e na ilha: o salário da Casa Real (reais por ano), a parte dos impostos (a fatia da
 * arrecadação) e a taxa da coroa (a fatia do PIB). `custo` é quanto cada forma tira do ponto para onde a aprovação anda,
 * e `anuncio`, quanto ela muda na hora, ao ser decretada. A carga do Brasil é a arrecadação em % do PIB com as políticas
 * médias (as políticas somam ou tiram dela).
 */
export const COROA = {
  brasil: { salario: 4_000_000, parte: 0.0001, taxa: 0.001 },
  ilha: { salario: 500_000, parte: 0.1, taxa: 0.08 },
  carga: 33,
  custo: { salario: 0, impostos: 5, taxa: 15 },
  anuncio: { salario: 3, impostos: -2, taxa: -6 },
} as const;
/**
 * A ilha que quem joga fundou: os habitantes e a renda por pessoa da fundação, o imposto (fração do PIB), o quanto a
 * renda por pessoa e a população crescem por ano, o que o reconhecimento soma às duas, o que a taxa da coroa tira da
 * renda, quanto cada forma da coroa espanta de gente e a sorte de um ano.
 */
/**
 * A ilha (coroa.ts). Etapa 02: a renda por pessoa crescia 2,5% ao ano e a população 1% ao ano, para sempre (o PIB da
 * ilha passou de 2^53 na 37ª geração da bancada). Agora a renda por pessoa persegue um potencial que anda com a
 * fronteira do mundo (`nivel`: e^0,75 = 2,1 vezes a renda da fundação, o que dá os uns 2,5% ao ano de antes nas
 * primeiras décadas), e a população cresce o que o espaço deixa (`capacidade`: um milhão de pessoas, o tamanho de uma
 * ilha-país); a fuga pela taxa e pela parte dos impostos continua valendo inteira.
 */
export const ILHA = {
  habitantes: 2300,
  porPessoa: 80_000,
  imposto: 0.2,
  nivel: 0.75,
  capacidade: 1_000_000,
  populacao: 0.01,
  reconhecida: 0.01,
  taxaNaRenda: 0.01,
  fuga: { salario: 0, impostos: 0.01, taxa: 0.04 },
  desvio: 0.02,
  /** A ilha que passa desta população ganha a história do crescimento (uma vez). */
  marco: 2600,
} as const;
/** Quantos anos depois do decreto a reação chega: a rua contra a taxa, o barco de mudança, a conta da parte dos impostos. */
export const REACAO_DA_COROA = { taxa: [1, 3], impostos: [2, 4] } as const;

// ---- o Estado pesquisa (bloco D: a política de ciência, o estoque de tecnologia e as descobertas)

/**
 * A pesquisa paga pelo Tesouro (pesquisa.ts, pais.ts):
 * - `base`: quanto do PIB o governo põe em pesquisa com a ciência no regular (a política soma ou tira o gasto dela);
 * - `ritmo`: quanto do caminho até o alvo a tecnologia do país anda por ano (uma década para chegar perto);
 * - `educacao`: quanto da escola acima de 50 vira tecnologia no alvo (escola boa forma quem pesquisa);
 * - `potencial` e `saude`: o que cada ponto de tecnologia acima de 50 soma ao crescimento potencial e ao alvo da saúde pública;
 * - `descoberta`: acima de `acima`, a chance por ano cresce `porPonto` por ponto, com uma a cada `intervalo` anos no
 *   máximo e o mesmo tipo a cada `repete`; a decisão que pôs a ciência como prioridade conta como causa por `causa` anos;
 * - `efeitos`: o que cada descoberta faz (a cura com a saúde pública, o satélite com a aprovação, a patente com a tecnologia);
 * - `fuga`: com a ciência cortada e a tecnologia abaixo de `abaixo`, a chance por ano de os cientistas irem embora, uma
 *   a cada `intervalo` anos, levando `perda` pontos de tecnologia.
 */
export const PESQUISA = {
  base: 0.5,
  ritmo: 0.06,
  educacao: 0.4,
  potencial: 0.02,
  saude: 0.2,
  descoberta: { acima: 55, porPonto: 0.008, intervalo: 4, repete: 15, causa: 30 },
  efeitos: { cura: 4, satelite: 3, patente: 2 },
  fuga: { abaixo: 42, chance: 0.12, intervalo: 10, perda: 3 },
} as const;
/** A vaga e a promoção de uma carreira que uma política paga (mundo.json › carreiras › verba), por nível dela: cortada, regular, prioridade. */
export const VERBA_DA_CARREIRA = [0.5, 1, 1.6] as const;

// ---- defesa (bloco E: a capacidade das Forças Armadas, os sistemas de armamento e a guerra)

/**
 * A defesa (guerra.ts, pais.ts):
 * - `ritmo` e `tecnologia`: quanto do caminho até o alvo a capacidade anda por ano, e quanto cada ponto de tecnologia
 *   acima de 50 soma ao alvo (o armamento moderno vem da pesquisa);
 * - `guerra`: com um país de fora que sanciona o Brasil e a relação abaixo de `relacao`, a chance por ano é `chance`,
 *   dobrando a cada `dobra` pontos de capacidade abaixo de 50 (e caindo à metade a cada `dobra` acima), até `teto`;
 *   com a capacidade abaixo de `desarmado`, a decisão que desmobilizou também é causa; depois de uma guerra, `intervalo`
 *   anos sem outra;
 * - `ano`: o que cada ano de guerra faz (pontos de crescimento, que se acumulam com a persistência do ciclo, de inflação,
 *   de gasto do governo, os pontos da taxa de crescimento da população, os pontos de aprovação no alvo) e a união do
 *   primeiro ano (aprovação na hora);
 * - `fim`: a partir do segundo ano, a chance de acabar, o que o pedido de paz do ano anterior soma e o ano em que ela
 *   acaba de cansaço (cessar-fogo); a parte das guerras que acaba decidida (vitória ou derrota, pela capacidade daqui
 *   contra a força de lá; o resto é cessar-fogo), a reparação da derrota (pontos do PIB na dívida), a relação depois e
 *   a aprovação na hora;
 * - `paz`: o que o pedido de paz soma à relação com o outro lado.
 */
export const DEFESA = {
  ritmo: 0.08,
  tecnologia: 0.3,
  guerra: { relacao: 25, chance: 0.05, dobra: 15, teto: 0.25, desarmado: 45, intervalo: 10 },
  ano: { choque: -1.2, inflacao: 2, gasto: 2, populacao: 0.1, aprovacao: -3, uniao: 5 },
  fim: {
    chance: 0.25,
    paz: 0.25,
    maximo: 8,
    decisiva: 0.6,
    reparacao: 4,
    relacao: { vitoria: 30, derrota: 30, cessarFogo: 22 },
    aprovacao: { vitoria: 6, derrota: -8, cessarFogo: 0 },
  },
  paz: { relacao: 5 },
} as const;

/** O nome no ofício (I-250): 50 não muda nada; 100 dobra a chance de subir e corta a de ser demitido; 0 faz o contrário. */
export function fatorDoNome(nome: number): { promocao: number; demissao: number; vaga: number } {
  const n = (nome - 50) / 50;
  return { promocao: 1 + n * (n > 0 ? 1 : 0.7), demissao: 1 - n * 0.6, vaga: 1 + n * 0.4 };
}

/** O nome esfria: a cada ano, volta esta parte do caminho até o meio (quem para de cuidar dele vira mais um). */
export const NOME_ESFRIA = 0.07;

/** Quanto do nome vai junto quando se troca de profissão fora do setor. */
export const NOME_QUE_VAI_JUNTO = 0.3;

/** A faculdade (faculdade.ts): o piso das notas, quanto elas andam por ano, o peso de trabalhar junto e a linha do último aviso. */
export const NOTAS_PARADAS = 5;
export const NOTAS_POR_ANO = 0.3;
export const PESO_DO_TRABALHO_NAS_NOTAS = 12;
export const AVISO_DE_JUBILAMENTO = 32;

/** A mensalidade de um ano, em reais de 2026. */
export const MENSALIDADE = 9000;

/** O histórico no primeiro emprego: quanto das notas vira nome, o peso do estágio e por quantos anos ainda perguntam. */
export const NOTAS_NO_NOME = 0.4;
export const PESO_DO_BOM_ESTAGIO = 8;
/** Quem colou chega ao primeiro emprego sem saber aquilo. */
export const PESO_DE_TER_COLADO = 8;
export const ANOS_DO_DIPLOMA_NOVO = 4;
/** O diploma da área, na vaga que não o exige: quem tem passa na frente de quem não tem (mundo.json › carreiras › area). */
export const DIPLOMA_NA_AREA = 1.6;

/** A fortuna de quem não depende de salário (reais de hoje): a 4% ao ano, rende mais do que quase todo cargo paga. As frases do emprego mudam daqui para cima. */
export const VIVE_DE_RENDA = 5_000_000;

/** A idade em que o noticiário do país entra na história de quem joga (antes dela, a notícia fica no livro e não na tela). */
export const IDADE_DO_NOTICIARIO = 13;

/** O guardado com que a demissão de quem cria não aperta a casa: acima disso, não vira cena de aperto. */
export const RESERVA_QUE_SEGURA = 60_000;
/** Do salário que sumiu, quanto sai do que estava guardado (o resto a casa corta). */
export const DO_SALARIO_PERDIDO = 0.4;

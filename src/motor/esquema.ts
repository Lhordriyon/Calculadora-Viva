/**
 * Formato do conteúdo (conteudo/*.json). Um formato só para evento (o
 * diretor escolhe), ação (o jogador escolhe) e ação de personagem (a regra do
 * personagem escolhe): o storylet. O validador confere o que o esquema não vê
 * (caminhos, leitores, variáveis).
 */
import { z } from 'zod';
import { COSTUMES } from './costumes.ts';
import {
  ATIVOS,
  ATRIBUTOS,
  CURSOS,
  CATEGORIAS_MORTE,
  CONTAS_DE_FORA,
  CLASSES,
  FASES,
  GOSTOS,
  PAPEIS,
  PARCEIROS,
  PERFIS,
  PAPEIS_NOVOS,
  PAPEIS_QUE_CHEGAM,
  PEDIDOS,
  POLITICAS,
  SETORES,
  SITUACOES,
  TIPOS_FAMILIA,
  JEITOS_LIVRES,
  PALCOS,
  TIPOS_STORYLET,
  VERBOS,
  REGIMES, IDEOLOGIAS, FES, CARENCIAS, AREAS_DA_CIENCIA, AREAS_DA_OBRA, ALVOS_DO_TOPO } from './constantes.ts';

export { ATRIBUTOS, PAPEIS, PAPEIS_FIXOS, PAPEIS_NOVOS, VERBOS, type Papel, type Verbo } from './constantes.ts';
export const Atributo = z.enum(ATRIBUTOS);
export type Atributo = z.infer<typeof Atributo>;
export const PapelNovo = z.enum(PAPEIS_NOVOS);
export type PapelNovo = z.infer<typeof PapelNovo>;

const id = z.string().regex(/^[a-z0-9_]+$/, 'use só minúsculas, números e _');
/** "campo" (de quem joga) ou "entidade.campo" (mae.saude, ator.vinculo, lugar.desemprego). */
export const RE_CAMINHO = /^([a-z]+\.)?[a-z0-9_]+$/;
const Caminho = z.string().regex(RE_CAMINHO, 'caminho: "campo" ou "entidade.campo"');
const Idade = z.number().int().min(0).max(130);
const FaixaIdade = z.tuple([Idade, Idade]);
const Ref = z.enum(['eu', 'ator', ...PAPEIS]);

const Faixa = z.strictObject({
  min: z.number().optional(),
  max: z.number().optional(),
});

/** Chaves fixas das condições (todas de quem joga, exceto as de qualidade, que aceitam caminho). */
const CONDICOES_FIXAS = {
  saude: Faixa.optional(),
  felicidade: Faixa.optional(),
  inteligencia: Faixa.optional(),
  aparencia: Faixa.optional(),
  /** Dinheiro em conta, em reais de hoje. */
  dinheiro: Faixa.optional(),
  patrimonio: Faixa.optional(),
  divida: Faixa.optional(),
  /** Renda anual em reais de hoje. */
  renda: Faixa.optional(),
  /** Inflação do último ano, em % (atalho para pais.inflacao). */
  inflacao: Faixa.optional(),
  genero: z.enum(['f', 'm']).optional(),
  /** Esta história (id de storylet) já aconteceu num ano anterior desta vida: "de novo" só vale da segunda vez em diante. */
  jaViveu: id.optional(),
  /** Qualidades (aceitam caminho: "mae.doente"). Exige todas. */
  marcas: z.array(Caminho).optional(),
  /** Exige pelo menos uma. */
  algumaMarca: z.array(Caminho).optional(),
  /** Exige que nenhuma exista. */
  semMarcas: z.array(Caminho).optional(),
  /** Exige a qualidade e confere há quantos anos ela foi gravada. */
  marcaHa: z
    .array(
      z.strictObject({
        marca: Caminho,
        min: z.number().int().min(0).optional(),
        max: z.number().int().min(0).optional(),
      }),
    )
    .optional(),
};
export const CHAVES_CONDICAO = new Set(Object.keys(CONDICOES_FIXAS));

/** Valor de uma condição por caminho: faixa numérica, verdadeiro/falso, texto igual ou um entre vários. */
const ValorCondicao = z.union([Faixa, z.boolean(), z.string(), z.array(z.string()).min(1)]);
export type ValorCondicao = z.infer<typeof ValorCondicao>;

export const Condicoes = z
  .object(CONDICOES_FIXAS)
  .catchall(ValorCondicao)
  .superRefine((cond, ctx) => {
    for (const chave of Object.keys(cond)) {
      if (!CHAVES_CONDICAO.has(chave) && !RE_CAMINHO.test(chave)) ctx.addIssue({ code: 'custom', message: `chave inválida "${chave}"` });
    }
  });
export type Condicoes = z.infer<typeof Condicoes>;

/** Número soma; { definir } troca o valor. Em reais de hoje por ano. */
const Ajuste = z.union([z.number(), z.strictObject({ definir: z.number().min(0) })]);

const Agendamento = z.strictObject({
  evento: id,
  /** Anos a partir de agora: fixo ou faixa sorteada. */
  em: z.union([z.number().int().min(1), z.tuple([z.number().int().min(1), z.number().int().min(1)])]),
  /** De quem o storylet agendado vai tratar (o ator dele); sem isso, o ator de agora (ou o filho que acabou de nascer). */
  sobre: z.enum(PAPEIS).optional(),
  /**
   * Quem contou (segredos.ts): o ator de agora, que o storylet agendado chama de {fonte} (a chantagem recusada que vira
   * revelação). Só com `sobre`, e o agendado precisa ser a revelação de um segredo.
   */
  fonte: z.literal('ator').optional(),
});

/** Como a empresa de quem joga nasce: o setor, de onde vem o valor e quanto é de quem joga. */
const AberturaEmpresa = z
  .strictObject({
    setor: id.optional(),
    /** O nome, quando a cena já o disse ("Confeitaria da Vó {avo}", com {avo} e {sobrenome}); sem ele, sai do setor. */
    nome: z.string().max(60).optional(),
    /** O setor de outro caminho ("ator.setor": o negócio da família). */
    copiarSetor: Caminho.optional(),
    /** A empresa nasce valendo isto: o valor que o trabalho criou, sem ninguém pagar. */
    valor: z.number().positive().optional(),
    /** Quem joga põe este dinheiro (até o que tiver, da conta e depois dos investimentos). */
    capital: z.number().positive().optional(),
    /** Esta fração do dinheiro de `de` vira a empresa (de quem joga: da conta e dos investimentos). */
    fracao: z.number().gt(0).max(1).optional(),
    de: Ref.optional(),
    /** Quanto é de quem joga (o sócio fica com o resto). */
    participacao: z.number().gt(0).max(1).optional(),
    /** A tração com que ela começa, em % ao ano (sem isso, a do setor). */
    tracao: z.number().min(-30).max(80).optional(),
  })
  .superRefine((a, ctx) => {
    if ((a.setor === undefined) === (a.copiarSetor === undefined)) ctx.addIssue({ code: 'custom', message: 'abrirEmpresa usa setor ou copiarSetor (um dos dois)' });
    if ([a.valor, a.capital, a.fracao].filter((x) => x !== undefined).length !== 1) {
      ctx.addIssue({ code: 'custom', message: 'abrirEmpresa usa valor, capital ou fracao (um só)' });
    }
    if (a.de !== undefined && a.fracao === undefined) ctx.addIssue({ code: 'custom', message: '"de" só vale com fracao' });
  });
export type AberturaEmpresa = z.infer<typeof AberturaEmpresa>;

const EFEITOS_FIXOS = {
  saude: z.number().optional(),
  felicidade: z.number().optional(),
  inteligencia: z.number().optional(),
  aparencia: z.number().optional(),
  /** Reais de hoje; negativo é gasto. Faltando dinheiro, vira dívida. */
  dinheiro: z.number().optional(),
  /** Reais de hoje tirados do dinheiro e postos para render (negativo resgata). */
  investir: z.number().optional(),
  /** Além do valor fixo, esta parte do que está na conta: quem guarda muito não separa R$ 2 mil. */
  investirParte: z.number().positive().max(1).optional(),
  /** Reais de hoje de dívida nova (um empréstimo do banco que nasce desta entrada); negativo é desconto (para pagar com dinheiro, some um dinheiro negativo). */
  divida: z.number().optional(),
  /** Um gasto grande que se paga à vista quando a mão cobre com folga, e em parcelas quando não. O texto diz como com {pagou}. */
  pagar: z.number().positive().optional(),
  /** Ir ver a pessoa da cena (fora.ts › precoDaViagem): a condução até quem mora perto, a passagem até outra cidade e, em outro país, o voo (2,8 vezes a passagem). */
  viagem: z.strictObject({ perto: z.number().positive().optional(), longe: z.number().positive() }).optional(),
  /** Multiplica a dívida sem garantia (a venda que abateu, os cortes que pagaram: 0.4 = sobram 40%); o banco perdoa a diferença. */
  dividaFator: z.number().min(0).max(1).optional(),
  /**
   * Fecha um acordo com o banco: as dívidas sem garantia viram uma só, com parcela, e o nome limpa se nada mais
   * atrasar. Sem `desconto`, o banco dá o dele pelos anos de atraso de cada dívida (nada no que está em dia).
   */
  renegociar: z.strictObject({ desconto: z.number().min(0).max(0.9).optional() }).optional(),
  /** Multiplica o dinheiro e o investido (golpe, sociedade que quebrou, aposta que deu certo): perdas e ganhos proporcionais à riqueza. */
  patrimonioFator: z.number().min(0).max(3).optional(),
  /** Multiplica a renda (corte de salário, proposta melhor): 0,8 = −20%. */
  rendaFator: z.number().min(0).max(3).optional(),
  renda: Ajuste.optional(),
  /**
   * O emprego que a história dá vira a profissão de quem joga (mundo.json › carreiras): cargo, promoção, nome na área e
   * cenas. Numa lista, vale a primeira cujos requisitos a pessoa cumpre (a última, se nenhuma). Sem `renda`, o salário é o do primeiro cargo.
   */
  emprego: z.union([id, z.array(id).min(2)]).optional(),
  /** Sobe um cargo na profissão, com o salário dele ({cargo} no texto): a chefia aceita (carreira.ts › subirDeCargo). */
  subirDeCargo: z.literal(true).optional(),
  /** Quem divide a mesa com você: fica com a vaga e passa a ser a chefia, ou sai do trabalho. */
  colega: z.enum(['vira_chefe', 'sai']).optional(),
  /** Quem joga promete (compromissos.ts): o trato, quantos anos até a cena que o cobra, e com quem (sem `com`, o ator). */
  prometer: z.strictObject({ trato: z.enum(['troca', 'ensino']), anos: z.number().int().min(1).max(5), com: z.enum(PAPEIS).optional() }).optional(),
  /** Fecha o que quem joga devia ao ator: fez, ou disse que não dá. */
  cumprir: z.enum(['feito', 'recusado']).optional(),
  /** Quem aprendeu com você passa a ser da sua vida, se houver lugar de amigo (compromissos.ts). */
  virarAmigo: z.literal(true).optional(),
  /** Guardar o domingo (domingo.ts): para o que a pessoa da cena chamou, ou para descansar; o texto diz quem veio em {quem_veio}. */
  guardarDomingo: z.enum(['dele', 'descanso']).optional(),
  /** O domingo guardado acaba, sem dívida com ninguém. */
  fecharDomingo: z.literal(true).optional(),
  /** Dividir o aluguel com o amigo, se ele aceita (portas.ts); o texto diz o nome dele em {divide}, ou "amigos". */
  dividirACasa: z.literal(true).optional(),
  /** Quem joga repete uma história sobre esta pessoa a quem está por perto (versoes.ts); o texto diz a quem em {ouviram}. */
  espalhar: z.enum(['amigo']).optional(),
  /** A correção vai a quem ouviu, ou só à pessoa da cena (versoes.ts); o texto diz a quem chegou em {correcao}. */
  corrigir: z.enum(['todos', 'ator']).optional(),
  /** A resposta à proposta da equipe pela empresa (compromissos.ts): mexe na relação com quem aprendeu a fechar com você; quem vendeu traz essa pessoa para a vida. */
  equipe: z.enum(['vendeu', 'preterida', 'ouvida']).optional(),
  /** O estoque da oficina de Odete (pares.ts): contar o que há, completar os lados, entregar, trocar um par ou devolver a venda; `prometidos` é o que se disse que ia. */
  pares: z.strictObject({ faz: z.enum(['contar', 'completar', 'entregar', 'trocar', 'devolver']), prometidos: z.number().int().min(1).optional() }).optional(),
  /** Negocia o lote de ações que decide quem manda (controle.ts): você compra, a empresa cancela, ou cancela um a menos e empata. {custo} é o que custou. */
  votos: z.enum(['comprar', 'cancelar', 'empatar']).optional(),
  custo: Ajuste.optional(),
  /** Soma ao custo anual uma fração do patrimônio de agora (o padrão de vida que sobe com o que se tem). */
  custoDoPatrimonio: z.number().gt(0).max(0.2).optional(),
  /** Multiplica o custo de vida anual (cortar o padrão: 0,5 = metade). */
  custoFator: z.number().min(0).max(3).optional(),
  /** Qualidades ganhas (aceitam caminho: "mae.doente"). */
  marcas: z.array(Caminho).optional(),
  removerMarcas: z.array(Caminho).optional(),
  /** Soma ao valor de qualidades numéricas ("estudo": 1). */
  qualidades: z.record(Caminho, z.number()).optional(),
  personagens: z.array(z.enum(PAPEIS_QUE_CHEGAM)).optional(),
  /** Copia um personagem para outro papel (ex.: o primeiro amor vira o amor atual). */
  /** Copia a pessoa de um papel para outro (a paixão vira o amor); `de: "ator"` é o ator do storylet (o ex que volta). */
  /** O dono da concorrente vira o gestor da empresa de quem joga (`rival` → `gestor`, bloco H6), a mesma pessoa. */
  promover: z.strictObject({ de: z.enum(['ator', ...PAPEIS]), para: z.union([PapelNovo, z.literal('gestor')]) }).optional(),
  /** Muda de cidade (mudanca.ts): o nome de uma cidade, ou capital, interior, litoral, emprego (onde há mais vaga), natal, outra. */
  mudarCidade: z.string().min(3).optional(),
  /** Vira cidadão do país em que mora (fora.ts). */
  cidadania: z.literal(true).optional(),
  /**
   * Tira de verdade uma parte do que quem está no topo tem (topo.ts › perder): países, fortuna, pesquisas, um aliado ou
   * alguém da família. O desfecho diz o que foi em {perdeu}. Com um rival no papel, a força dele pesa no tamanho.
   */
  perda: z.strictObject({ de: z.enum(ALVOS_DO_TOPO), parte: z.number().positive().max(0.6) }).optional(),
  /** O que o rival da cena guarda deste desfecho (topo.ts › lembrar): a derrota em público, o acordo ou a vitória dele; muda a força e a mágoa dele. */
  rival: z.enum(['humilhado', 'acordo', 'venceu']).optional(),
  /** Começa o sonho da vida (um projeto com `sonho`, projetos.ts › sonhar, bloco S1), com a escolha de causa. */
  sonhar: z.string().regex(/^[a-z_]+$/).optional(),
  /** Passa o último sonho que ficou pelo caminho ao filho mais velho vivo (bloco S3): quem herda começa a vida com ele. */
  passarSonho: z.literal(true).optional(),
  /** Larga o sonho que veio na herança (bloco S3): a pasta vai para a gaveta, e a vida é de quem herdou. */
  largarSonhoHerdado: z.literal(true).optional(),
  /** A história da padaria de Helena (conexoes.ts › aplicarV): a proposta da empresa de quem joga, ou a cooperativa. */
  bairro: z.enum(['contratar', 'recusar']).optional(),
  /** A empresa de quem joga põe a van das dez para rodar (conexoes.ts › linhaNoturna), na escola. */
  van: z.literal(true).optional(),
  /** A resposta a um dilema da ciência (fronteiras.ts › PERGUNTAS): `via` é a escolha, 0 ou 1; o efeito dura gerações. */
  legado: z.strictObject({ id: z.enum(['iris', 'mata', 'berco', 'ciclo']), via: z.union([z.literal(0), z.literal(1)]) }).optional(),
  /** A resposta à conta do plano que não fecha (projetos.ts › responderAoPrazo): mais tempo, ou largar. */
  planoAvisado: z.enum(['esticar', 'largar']).optional(),
  /** O que a escolha faz com a outra pessoa da cena, a que o texto chama de {fonte} (eris.ts). */
  aoOutro: z.strictObject({ vinculo: z.number().optional(), magoa: z.number().optional(), confianca: z.number().optional() }).optional(),
  /** Recompra a maioria da empresa de perto na bolsa (empresa.ts › recomprar, bloco H7): {custo} é o que custou. */
  recomprar: z.literal(true).optional(),
  /** A proposta do gestor (diretoria.ts): true segue a jogada que ele propôs, pela folha; false recusa. */
  proposta: z.boolean().optional(),
  agendar: z.array(Agendamento).optional(),
  /** Dinheiro de uma pessoa para outra: valor fixo ou fração do dinheiro de quem dá, com teto. */
  transferir: z
    .strictObject({
      de: Ref,
      para: Ref,
      valor: z.number().positive().optional(),
      fracao: z.number().gt(0).max(1).optional(),
      max: z.number().positive().optional(),
      /** Devolve o que a pessoa levou da última vez que quem joga pôs dinheiro na mão dela (até onde ela tem). */
      devolve: z.literal(true).optional(),
    })
    .optional(),
  /**
   * Um empréstimo entre quem joga e outra pessoa (promissorias.ts): o dinheiro anda (valor fixo, ou fração do dinheiro
   * de quem empresta, com teto) e nasce a promissória, para pagar em `anos` parcelas, sem juros. Um dos lados é quem joga.
   */
  emprestar: z
    .strictObject({
      de: Ref,
      para: Ref,
      valor: z.number().positive().optional(),
      fracao: z.number().gt(0).max(1).optional(),
      max: z.number().positive().optional(),
      anos: z.number().int().min(1).max(10),
    })
    .refine((t) => (t.de === 'eu') !== (t.para === 'eu'), 'um dos lados do empréstimo é quem joga')
    .optional(),
  /** Acerta tudo o que quem joga e a pessoa devem um ao outro: quem deve paga agora (quem joga, nem que seja no cheque especial). */
  acertar: Ref.optional(),
  /** Quem tem a receber perdoa o que falta: você perdoa quem te deve, ou a pessoa perdoa você. */
  perdoar: Ref.optional(),
  /** Mais prazo para o que se deve entre quem joga e a pessoa: o vencimento anda e o atraso zera. */
  prorrogar: z.strictObject({ com: Ref, anos: z.number().int().min(1).max(5) }).optional(),
  /** A ilha nasce (a jogada "fundar um país"): o país de quem joga, com população, PIB e imposto (coroa.ts). */
  /** Compra à vista um item do catálogo (mundo.json › bens): a cena que vende o lugar do sonho entrega a escritura (I-499). */
  comprarBem: z.string().regex(/^[a-z_]+$/).optional(),
  fundarIlha: z.literal(true).optional(),
  /** Vende essa fração de cada título do Tesouro de quem joga pelo preço do dia (o medo do calote, a conta que apertou): 1 vende todos. */
  venderTitulos: z.number().gt(0).max(1).optional(),
  /**
   * Empresta ao governo essa fração da conta num título do Tesouro de `prazo` anos, com a taxa do dia (o primeiro
   * investimento, a moeda trocada pelo Tesouro Direto). Sem como comprar (antes dos 18, cinco títulos, pouco dinheiro),
   * o dinheiro vai para a renda fixa, que é Tesouro também.
   */
  /** Empresta ao governo uma fração da conta, ou um valor certo em reais de hoje (o que faltar na conta sai dos investimentos). */
  comprarTitulo: z
    .strictObject({ fracao: z.number().gt(0).max(1).optional(), valor: z.number().positive().optional(), prazo: z.union([z.literal(5), z.literal(10), z.literal(20)]) })
    .refine((t) => (t.fracao === undefined) !== (t.valor === undefined), 'use fracao (da conta) ou valor (reais de hoje)')
    .optional(),
  /** Move uma fração de onde o dinheiro está para outro lugar ("de": "acoes", "para": "renda_fixa", "fracao": 1 vende todas as ações). */
  realocar: z
    .strictObject({ de: z.enum(['dinheiro', ...ATIVOS]), para: z.enum(['dinheiro', ...ATIVOS]), fracao: z.number().gt(0).max(1) })
    .refine((r) => r.de !== r.para, 'realocar precisa de origem e destino diferentes')
    .optional(),
  /**
   * De quem vem ou para quem vai o `dinheiro` do bloco (e o de caminhos como "mae.dinheiro"): o mercado, se nada for
   * dito; o tesouro, quando é o governo (imposto, multa, título); os parentes; o banco. A dívida é sempre com o banco.
   */
  contraparte: z.enum(CONTAS_DE_FORA).optional(),
  /** Abre a empresa de quem joga (uma por vez; se já houver uma, nada acontece). */
  abrirEmpresa: AberturaEmpresa.optional(),
  /** Multiplica o valor da empresa (o contrato grande, o escândalo, a crise do setor). */
  empresaFator: z.number().min(0).max(5).optional(),
  /**
   * Uma decisão do negócio da empresa que quem joga cuida de perto (negocio.ts): o preço, o salário, as verbas de
   * marketing e de P&D (fração das vendas), a obra (`expandir`, fração da capacidade; o caixa paga o que der), o corte
   * (`cortar`, fração da capacidade, vendida pela metade) e a demanda que ganha ou perde (`demanda`, fração: o contrato,
   * o boicote).
   */
  negocio: z
    .strictObject({
      preco: z.enum(['popular', 'medio', 'premium']).optional(),
      salario: z.enum(['piso', 'mercado', 'acima']).optional(),
      marketing: z.number().min(0).max(0.1).optional(),
      pd: z.number().min(0).max(0.1).optional(),
      expandir: z.number().gt(0).max(1).optional(),
      cortar: z.number().gt(0).max(0.9).optional(),
      demanda: z.number().min(-0.9).max(2).optional(),
      aporte: z.number().positive().optional(),
      /** Lança a geração nova do produto (negocio.ts, I-160), se o caixa pagar. */
      lancar: z.literal(true).optional(),
      /** Uma encomenda: a parte das vendas de um ano, produzida agora, e a fração paga adiantada (0 a 1). O resto fica a receber (`empresa.fatura`). */
      encomenda: z.strictObject({ parte: z.number().gt(0).max(1), adiantado: z.number().min(0).max(1).optional() }).optional(),
      /** Recebe a encomenda: esta fração do que falta (1 = tudo; 0,9 = o banco, com desconto). O que não veio se perde. */
      cobrar: z.number().min(0).max(1).optional(),
    })
    .optional(),
  /** Investidores compram esta parte da empresa pelo valor de agora: o dinheiro deles entra na empresa e a parte de quem joga encolhe. */
  unirRival: z.literal(true).optional(),
  rodada: z.strictObject({ parte: z.number().gt(0).lt(1) }).optional(),
  /** Vende esta fração da parte de quem joga (1 = tudo), pelo valor de agora vezes o prêmio (1,5 = 50% acima do que vale). */
  venderEmpresa: z.strictObject({ fracao: z.number().gt(0).max(1), premio: z.number().gt(0).max(5).optional() }).optional(),
  /** A empresa fecha as portas: volta para quem joga esta fração da parte dele (o estoque, os móveis). */
  fecharEmpresa: z.strictObject({ sobra: z.number().min(0).max(1) }).optional(),
  /** A empresa vende subsidiárias (uma, até dez; depois, um décimo delas; ou `quantas`; ou esta `fracao` delas), pelo que valem vezes o prêmio; a parte de quem joga vira dinheiro. */
  venderSubsidiarias: z
    .strictObject({ quantas: z.number().int().min(1).max(1000).optional(), fracao: z.number().gt(0).max(1).optional(), premio: z.number().gt(0).max(5).optional() })
    .refine((v) => v.quantas === undefined || v.fracao === undefined, 'venderSubsidiarias usa quantas ou fracao (um só)')
    .optional(),
  /** A empresa vai para a bolsa: passa a valer mais, quem joga vende um pedaço da parte dele na estreia e ela depende menos dele. */
  abrirCapital: z.literal(true).optional(),
  /** Um personagem morre (a causa fica no texto do storylet). */
  matar: Ref.optional(),
  /** Causa da morte de quem joga, terminando a frase "morreu aos N anos, ...". */
  morte: z.string().min(3).optional(),
};
export const CHAVES_EFEITO = new Set(Object.keys(EFEITOS_FIXOS));

/** Efeito por caminho: soma um número ou define um valor ("mae.vinculo": 10; "ator.ocupacao": {"definir": "..."}). */
const ValorEfeito = z.union([
  z.number(),
  z.strictObject({ definir: z.union([z.number(), z.string()]) }),
  /** Copia o valor de outro caminho ("eu.setor": { "copiar": "pai.setor" }). */
  z.strictObject({ copiar: Caminho }),
]);

export const Efeitos = z
  .object(EFEITOS_FIXOS)
  .catchall(ValorEfeito)
  .superRefine((ef, ctx) => {
    for (const chave of Object.keys(ef)) {
      if (!CHAVES_EFEITO.has(chave) && !(RE_CAMINHO.test(chave) && chave.includes('.'))) {
        ctx.addIssue({ code: 'custom', message: `efeito inválido "${chave}" (use um efeito conhecido ou "entidade.campo")` });
      }
    }
    if (ef.transferir && [ef.transferir.valor, ef.transferir.fracao, ef.transferir.devolve].filter((x) => x !== undefined).length !== 1) {
      ctx.addIssue({ code: 'custom', message: 'transferir usa valor, fracao ou devolve (um dos três)' });
    }
  });
export type Efeitos = z.infer<typeof Efeitos>;

export const Resultado = z.strictObject({
  texto: z.string().min(1),
  /** Substitui o resumo da escolha no cartão da vida quando o desfecho é o que importa. */
  resumo: z.string().min(3).optional(),
  /** O desfecho contado de novo, curto, quando o mesmo texto já apareceu nesta vida ("Deu certo de novo."). */
  repete: z.string().min(1).optional(),
  efeitos: Efeitos.optional(),
});
export type Resultado = z.infer<typeof Resultado>;

export const Teste = z
  .strictObject({
    /** Campo numérico que decide (atributo de quem joga ou caminho: "ator.vinculo"). */
    atributo: Caminho.optional(),
    dificuldade: z.number().min(0).max(100).optional(),
    chance: z.number().gt(0).lt(1).optional(),
    /**
     * A pessoa decide (decisao.ts): o ator do storylet responde ao pedido pelo estado e pela memória dela, e o
     * desfecho ganha o porquê ({porque}) e a entrada que pesou como causa.
     */
    decide: z.enum(PEDIDOS).optional(),
    /**
     * A urna decide (poder.ts): a mesma conta da folha Carreira, para este cargo (`mesmo` é a reeleição). Quem ganha
     * toma posse, com mandato e salário; a frase do livro é a da eleição.
     */
    eleicao: id.optional(),
    /** O tamanho do pedido, na conta da pessoa (−3 a 3), ou o quanto a campanha pesa na urna. Só com `decide` ou `eleicao`. */
    ajuste: z.number().min(-3).max(3).optional(),
  })
  .superRefine((t, ctx) => {
    const porAtributo = t.atributo !== undefined || t.dificuldade !== undefined;
    if (porAtributo && (t.atributo === undefined || t.dificuldade === undefined)) {
      ctx.addIssue({ code: 'custom', message: 'teste por atributo precisa de atributo e dificuldade' });
    }
    if ([porAtributo, t.chance !== undefined, t.decide !== undefined, t.eleicao !== undefined].filter(Boolean).length !== 1) {
      ctx.addIssue({ code: 'custom', message: 'use { chance }, { atributo, dificuldade }, { decide } ou { eleicao }' });
    }
    if (t.ajuste !== undefined && t.decide === undefined && t.eleicao === undefined) ctx.addIssue({ code: 'custom', message: 'ajuste só vale com decide ou eleicao' });
  });
export type Teste = z.infer<typeof Teste>;

/** Corpo comum de escolha e de ação: efeitos certos, e um teste com dois desfechos ou um resultado. */
function conferirDesfechos(
  e: { teste?: unknown; sucesso?: unknown; fracasso?: unknown; resultado?: unknown },
  ctx: z.RefinementCtx,
  exigeResultado: boolean,
): void {
  if (e.teste) {
    if (!e.sucesso || !e.fracasso) ctx.addIssue({ code: 'custom', message: 'com teste, precisa de sucesso e fracasso' });
    if (e.resultado) ctx.addIssue({ code: 'custom', message: 'com teste, use sucesso/fracasso, não resultado' });
  } else {
    if (exigeResultado && !e.resultado) ctx.addIssue({ code: 'custom', message: 'escolha sem teste precisa de resultado' });
    if (e.sucesso || e.fracasso) ctx.addIssue({ code: 'custom', message: 'sucesso/fracasso só existem com teste' });
  }
}

export const Escolha = z
  .strictObject({
    texto: z.string().min(1),
    /** Frase no passado, sem sujeito: "aos 17 você <resumo>". */
    resumo: z.string().min(3),
    condicoes: Condicoes.optional(),
    /** Texto mostrado quando as condições não deixam escolher. */
    bloqueio: z.string().min(3).optional(),
    /** Sem a condição, a opção nem aparece: não é porta fechada, é porta de outra pessoa (o servidor não se aposenta pelo INSS). */
    soSeCabe: z.literal(true).optional(),
    /** O costume que esta opção alimenta (costumes.ts): repetido, ele volta numa cena que cita a escolha. */
    costume: z.enum(COSTUMES).optional(),
    /** A resposta que não fala com a pessoa da cena (deixou tocar, não respondeu): os anos sem se falar continuam contando. */
    semContato: z.literal(true).optional(),
    /** Só uma vez por vida, mesmo que o storylet volte: a mesma ideia não se testa duas vezes. */
    umaVez: z.literal(true).optional(),
    /** Pedir um tempo (prazos.ts): a pergunta espera `anos`; sem resposta até lá, acontece o storylet `silencio`, com esta escolha de causa. */
    espera: z.strictObject({ anos: z.number().int().min(1).max(10), assunto: z.string().min(3), silencio: id }).optional(),
    efeitos: Efeitos.optional(),
    teste: Teste.optional(),
    sucesso: Resultado.optional(),
    fracasso: Resultado.optional(),
    resultado: Resultado.optional(),
  })
  .superRefine((e, ctx) => conferirDesfechos(e, ctx, true));
export type Escolha = z.infer<typeof Escolha>;

/** Trechos de texto escolhidos pelo estado: o primeiro cuja condição vale ({nome} no texto). */
const Trecho = z.strictObject({ se: Condicoes.optional(), texto: z.string() });

export const Storylet = z
  .strictObject({
    id,
    /** evento (padrão): o diretor escolhe. acao: o jogador escolhe pela ficha do ano. npc: a regra do personagem escolhe. jogada: o jogador escolhe na folha Dinheiro, sem gastar ficha. */
    tipo: z.enum(TIPOS_STORYLET).optional(),
    /** Ações: o verbo da ficha. */
    verbo: z.enum(VERBOS).optional(),
    /** Ações: o que aparece no botão do verbo ("cursinho do ENEM"). Jogadas: o nome na lista ("Fundar uma cidade"). */
    rotulo: z.string().min(3).optional(),
    /** Jogadas: onde aparecem; a folha Dinheiro (padrão) ou a de Carreira e poder (o golpe, o autogolpe, a coroa). */
    folha: z.enum(['dinheiro', 'poder']).optional(),
    /** O ano a partir do qual a cena faz sentido, quando nenhuma palavra da lei do tempo (mundo.json › inventos) a prende à época. */
    desde: z.number().int().min(1820).max(2100).optional(),
    /** Onde a cena se passa, para o desenho, quando as palavras do texto não bastam. */
    palco: z.enum(PALCOS).optional(),
    /** Jogadas: a ação livre do menu Agir (I-540), pelo jeito dela. Toda ação livre agenda a consequência que volta anos depois. */
    livre: z.enum(JEITOS_LIVRES).optional(),
    /**
     * A cena do topo (topo.ts): o ataque de um rival, uma crise que tira `tira`, um passo da sucessão (`fase`) ou a
     * chegada. Só a regra do topo a marca, e ela vem logo atrás da história do ano.
     */
    topo: z.strictObject({ tipo: z.enum(['chegada', 'ataque', 'crise', 'sucessao']), tira: z.enum(ALVOS_DO_TOPO).optional(), fase: z.enum(['abre', 'disputa', 'fim']).optional() }).optional(),
    /** Papéis que podem ocupar {ator}: quem age (npc) ou de quem se trata; ou os países de fora (todos do mesmo tipo). */
    ator: z.array(z.enum([...PAPEIS, ...PARCEIROS])).min(1).optional(),
    /** Entre vários atores possíveis, prefere o de menor ("-ator.vinculo") ou maior ("+ator.dinheiro") valor. */
    preferir: z.string().regex(/^[+-]ator\.[a-z_]+$/).optional(),
    /** Faixa de idade [min, max] de quem joga. */
    idade: FaixaIdade.optional(),
    /** Os anos [de, até] em que a cena cabe: o que só existiu numa época (tempo.ts). */
    epoca: z.tuple([z.number().int(), z.number().int()]).optional(),
    /** Só acontece quando outro efeito o agenda. */
    apenasAgendado: z.boolean().optional(),
    /** Anos depois da causa em que a história marcada perde o sentido (a festa de quem conseguiu): passou disso, sai da fila, e no último ano ela passa na frente. Zero: só no ano da causa. */
    vence: z.number().int().min(0).optional(),
    /** Alguém ajuda e some: a cena do outro lado (`volta`) e o que essa pessoa fez, antes do nome (retorno.ts). */
    lacuna: z.strictObject({ volta: z.string(), feito: z.string() }).optional(),
    /** O assunto da cena (a pessoa em aperto): outra do mesmo assunto, com a mesma pessoa, espera uns anos (inedito.ts). */
    tema: z.string().regex(/^[a-z_]+$/).optional(),
    /** A cena marcada que não responde a nada que quem joga fez: quem a leu numa das últimas vidas fica só com a linha que a trouxe. */
    soNova: z.boolean().optional(),
    /** A cena que cobra um costume: só chega com duas escolhas dele ainda não lembradas, que o texto cita em {antes}. */
    cobra: z.enum(COSTUMES).optional(),
    /** Onde a história cabe: sem isto, só no Brasil; `qualquer`, também em outro país; `fora`, só em outro país. */
    onde: z.enum(['qualquer', 'fora']).optional(),
    /**
     * A cena precisa da pessoa ali (a cozinha, o banco do carro, a porta): quem mora em outra cidade não entra no sorteio
     * dela. A que já estava marcada acontece numa visita, e o texto conta que a pessoa veio (mundo.json › visitas).
     */
    perto: z.literal(true).optional(),
    /** A iniciativa também vale para quem rompeu com quem joga (a doença, a cobrança, a tentativa de fazer as pazes). */
    comRompido: z.literal(true).optional(),
    /** A cena é na casa de quem joga (o sofá, o quintal, a campainha): quem foi para a casa de repouso já não a tem. */
    emCasa: z.literal(true).optional(),
    /** O marco de cada pessoa (o casamento de cada filho). Sem isto, a cena vivida com uma pessoa não volta na mesma vida com outra: o fundo da família é um só. */
    cadaUm: z.literal(true).optional(),
    /** A pessoa fez alguma coisa, mas vocês não se falaram (contou de você para a vizinha, bloqueou o seu número): não zera os anos sem contato. */
    semContato: z.literal(true).optional(),
    /** Marco da vida: quando elegível, acontece sem depender do ritmo. */
    marco: z.boolean().optional(),
    /** false: o marco só dá a vez à cena (os anos da faculdade são poucos), sem o destaque de momento da vida. */
    dourado: z.literal(false).optional(),
    condicoes: Condicoes.optional(),
    peso: z.number().positive().optional(),
    repetivel: z.boolean().optional(),
    /** Anos mínimos entre repetições. */
    intervalo: z.number().int().min(1).optional(),
    /** A situação dura de que a cena fala (sem trabalho, o corpo, a dívida): ela tem a vez quando a situação dura (diretor.ts). */
    situacao: z.enum(SITUACOES).optional(),
    /** Urgência: multiplica a saliência (doença grave, despejo). */
    tensao: z.number().min(0.1).max(10).optional(),
    /** Personagens: o traço de quem age pesa na chance (generoso ajuda mais; brigão briga mais). */
    afinidade: z.enum(['ajuda', 'briga']).optional(),
    /** Valores em reais de hoje usados no texto como {nome_do_valor}. */
    valores: z.record(z.string().regex(/^[a-z_]+$/), z.number()).optional(),
    /** As contas crescem com a fortuna (conta e aplicações), com o valor da empresa ou, no que o trabalho paga, com a renda, ou com o que o crime rendeu, a partir da referência e até o teto (escala.ts). */
    /** O que um fator tira do patrimônio cabe nestes anos de renda: o golpe num negócio pequeno não deixa dívida de fortuna (escala.ts). */
    perdaAte: z.number().positive().optional(),
    escala: z.strictObject({ base: z.enum(['fortuna', 'empresa', 'renda', 'crime']).optional(), referencia: z.number().positive(), teto: z.number().positive() }).optional(),
    trechos: z.record(z.string().regex(/^[a-z_]+$/), z.array(Trecho).min(2)).optional(),
    texto: z.string().min(1),
    /** Frase no passado para o cartão da vida. Em storylets de personagem, com sujeito ("{ator.quem} perdeu o emprego"). */
    resumo: z.string().min(3),
    escolhas: z.array(Escolha).min(1).max(4).optional(),
    /** Sem escolha: efeitos certos (e, se houver, teste com desfechos). */
    efeitos: Efeitos.optional(),
    teste: Teste.optional(),
    sucesso: Resultado.optional(),
    fracasso: Resultado.optional(),
  })
  .superRefine((s, ctx) => {
    const tipo = s.tipo ?? 'evento';
    const erro = (message: string, path?: string): void => void ctx.addIssue({ code: 'custom', message, ...(path ? { path: [path] } : {}) });
    // O preço do acontecimento aparece na escolha; o que o trabalho paga (base `renda`) vale também na ação.
    if (s.escala && s.escala.base !== 'renda' && (tipo === 'acao' || tipo === 'jogada' || !s.escolhas)) erro('escala só vale para acontecimento com escolhas', 'escala');
    if (s.apenasAgendado && s.idade) erro('storylet apenasAgendado não usa idade', 'idade');
    if (!s.apenasAgendado && !s.idade) erro('storylet sorteável precisa de idade', 'idade');
    if (s.idade && s.idade[0] > s.idade[1]) erro('idade mínima maior que a máxima', 'idade');
    if (s.escolhas && (s.efeitos || s.teste)) erro('use escolhas ou efeitos/teste, não os dois');
    if (s.intervalo && !s.repetivel && tipo !== 'acao' && tipo !== 'jogada') erro('intervalo só vale para storylet repetível', 'intervalo');
    if (s.topo && (tipo !== 'evento' || !s.apenasAgendado || !s.escolhas)) erro('a cena do topo é evento só agendado, com escolhas', 'topo');
    if (s.topo?.tipo === 'crise' && !s.topo.tira) erro('a crise diz o que tira', 'topo');
    if (s.topo?.tipo === 'sucessao' && !s.topo.fase) erro('a cena da sucessão diz a fase', 'topo');
    if (s.cobra && (tipo !== 'evento' || !s.escolhas || !s.texto.includes('{antes}'))) erro('a cena que cobra um costume é evento com escolhas e cita {antes} no texto', 'cobra');
    if (s.marco && s.apenasAgendado) erro('marco não combina com apenasAgendado', 'marco');
    if (!s.escolhas) conferirDesfechos({ ...s, resultado: undefined }, ctx, false);
    if (tipo === 'acao') {
      if (!s.verbo) erro('ação precisa de verbo', 'verbo');
      if (!s.rotulo) erro('ação precisa de rótulo', 'rotulo');
      if (s.escolhas) erro('ação não tem escolhas: o jogador já escolheu ao tocar no verbo', 'escolhas');
      if (s.marco || s.apenasAgendado) erro('ação não é marco nem agendada');
    } else if (tipo === 'jogada') {
      if (!s.rotulo) erro('jogada precisa de rótulo', 'rotulo');
      if (!s.escolhas) erro('jogada precisa de escolhas', 'escolhas');
      if (s.verbo || s.ator) erro('jogada não tem verbo nem ator');
      if (s.marco || s.apenasAgendado || s.repetivel) erro('jogada não é marco, agendada nem repetível (repete com intervalo, e as condições dizem quando)');
    } else if (s.verbo || s.rotulo) {
      erro('verbo e rótulo são só de ações e jogadas');
    }
    if (s.folha && tipo !== 'jogada') erro('folha é só de jogada', 'folha');
    if (s.livre && (tipo !== 'jogada' || s.folha)) erro('livre é só de jogada, e sem folha', 'livre');
    if (tipo === 'npc' && !s.ator) erro('storylet de personagem precisa de ator', 'ator');
    if (s.preferir && !s.ator) erro('preferir só vale com ator', 'preferir');
  });
export type Storylet = z.infer<typeof Storylet>;
/** Nome antigo, mantido para quem ainda lê "evento". */
export type Evento = Storylet;
export const ArquivoStorylets = z.array(Storylet);

export const Linha = z.strictObject({
  idade: FaixaIdade,
  texto: z.string().min(1),
  condicoes: Condicoes.optional(),
  peso: z.number().positive().optional(),
  /** O ano de quem mora em outro país; sem isto, a linha é do Brasil. */
  onde: z.literal('fora').optional(),
});
export type Linha = z.infer<typeof Linha>;
export const ArquivoLinhas = z.array(Linha);

export const CategoriaMorte = z.enum(CATEGORIAS_MORTE);

export const CausaMorte = z.strictObject({
  causa: z.string().min(3),
  /** Agrupa as causas na assinatura da vida. */
  categoria: CategoriaMorte,
  idade: FaixaIdade.optional(),
  condicoes: Condicoes.optional(),
  peso: z.number().positive().optional(),
  /** Só quando quem joga morre pela violência do país (pais.ts › riscoDeViolencia), nunca na morte do corpo. */
  daViolencia: z.literal(true).optional(),
});
export type CausaMorte = z.infer<typeof CausaMorte>;
export const ArquivoMortes = z.array(CausaMorte);

export const InfoMarca = z.strictObject({
  /** Efeito passivo aplicado todo ano enquanto quem joga tiver a qualidade. */
  porAno: z
    .strictObject({
      saude: z.number().optional(),
      felicidade: z.number().optional(),
      inteligencia: z.number().optional(),
      aparencia: z.number().optional(),
    })
    .optional(),
  /** Frase curta para o cartão da vida. */
  epitafio: z.string().min(3).optional(),
});
export type InfoMarca = z.infer<typeof InfoMarca>;
export const ArquivoMarcas = z.record(id, InfoMarca);

/** Setor de uma ocupação: um só, ou um para cada gênero quando as duas formas são trabalhos diferentes. */
const SetorDaOcupacao = z.union([id, z.strictObject({ m: id, f: id })]);
/** A ocupação dos pais; `patrimonio`: vive do que tem (herdeiro, investidor, dono), não é demitido e sente a crise no patrimônio. */
const Profissao = z.strictObject({ m: z.string(), f: z.string(), setor: SetorDaOcupacao, patrimonio: z.boolean().optional() });

/** Setor da economia: quanto sente o ciclo e quanto os salários crescem por ano (real). */
export const DefSetor = z.strictObject({
  /** O setor que fornece o insumo (cadeia de fornecimento, negocio.ts) e a parte do custo variável que é insumo. */
  insumo: z.string().optional(),
  parteDoInsumo: z.number().min(0).max(0.8).optional(),
  id,
  nome: z.string(),
  /** O estabelecimento que produz no setor (a fábrica, a loja, a clínica): a unidade operacional (unidades.ts). */
  unidade: z.strictObject({ id, nome: z.string(), f: z.boolean() }).optional(),
  /** 0 = não sente o ciclo; 1 = sente como a média; 2 = sente o dobro. */
  ciclo: z.number().min(0).max(3),
  crescimento: z.number().min(-0.05).max(0.05),
  /** Emprego estável: ninguém é demitido (serviço público). */
  estavel: z.boolean().optional(),
  /** Empresa do setor: quanto uma pequena cresce por ano, em % acima da inflação (a tração para onde ela volta). */
  tracao: z.number().min(-10).max(30).optional(),
  /** Quanto o valor de uma empresa do setor balança (1 = a média; tecnologia balança mais, saúde menos). */
  risco: z.number().min(0.3).max(3).optional(),
  /** Nomes de empresa ({sobrenome}, {nome}, {o|a}). Sem nomes, não dá para abrir empresa no setor. */
  empresas: z.array(z.string().min(3)).min(2).optional(),
  /** Os nomes das maiores do país neste setor (I-508): um instituto de idiomas não é a maior empresa do Brasil. */
  grandes: z.array(z.string().min(3)).min(2).optional(),
  /** Quanto a empresa do setor ganha com o dólar subindo (exporta: positivo; importa: negativo). */
  cambio: z.number().min(-1).max(1).optional(),
  /** Quanto ela ganha com a tarifa alta na fronteira (a indústria protegida: positivo; quem vende importado: negativo). */
  protecao: z.number().min(-1).max(1).optional(),
  /** Pontos de tração por ponto de tecnologia do país acima de 50 (pesquisa.ts): a tecnologia puxa mais, a saúde e o agro menos. */
  pesquisa: z.number().min(0).max(0.2).optional(),
  /**
   * O negócio do setor (negocio.ts): o que sobra de cada venda antes da estrutura (`margem`), a estrutura por ano como
   * fração da capacidade (`fixo`), o custo de cada real de capacidade (`giro`), quantas vezes o lucro o mercado paga
   * (`multiplo`), vendas por pessoa por ano (`produtividade`) e a parte do PIB que o setor vende (`peso`).
   */
  margem: z.number().min(0.05).max(0.9).optional(),
  fixo: z.number().min(0).max(0.6).optional(),
  giro: z.number().min(0.1).max(3).optional(),
  multiplo: z.number().min(2).max(40).optional(),
  produtividade: z.number().min(10_000).max(5_000_000).optional(),
  peso: z.number().min(0.005).max(0.3).optional(),
});
export type DefSetor = z.infer<typeof DefSetor>;

/** Mudanças que as regras dos personagens produzem sozinhas. */
export const GATILHOS = [
  'adoeceu',
  'curou',
  'demitido',
  'empregado',
  // quem estava sem trabalho desde o nascimento de quem joga; a mesada de quem estuda e tem família que pode
  'achou_trabalho',
  'mesada',
  'aposentou',
  'faleceu',
  'nao_vingou',
  'faliu',
  'nao_apareceu',
  'perdeu_patrimonio',
  // a vida de quem está longe (a rede): chega como notícia
  'casou',
  'teve_filho',
  'neto_nasceu',
  'mudou_de_cidade',
  'voltou_para_o_brasil',
  'separou',
  // o colega que virou amigo quando o emprego acabou
  'virou_amigo',
  // quem fechou a casa por você e ainda espera a noite de volta (compromissos.ts)
  'ficou_a_divida',
  // o empréstimo entre pessoas (promissorias.ts)
  'divida_quitada',
  'parcela_atrasada',
  'calote',
  'quitou_com_voce',
  'devedor_atrasou',
  'divida_foi_junto',
  'morreu_devendo',
  // a rival e o gestor que vêm com a empresa (bloco H6)
  'rival_chegou',
  'rival_no_lugar',
  'rival_conhecido',
  'gestor_avisou',
  'gestor_saiu',
  // o ano de quem não tem salário: o que entrou de bico, o que saiu e o que sobrou (trabalho.ts)
  'bicos',
] as const;
export type Gatilho = (typeof GATILHOS)[number];

/**
 * Uma fase do ciclo econômico, o nome do crescimento do país (pais.crescimento; os limites ficam em regras.ts).
 * O que ela muda na economia sai das estatísticas do país (pais.ts › momentoDoPais), não daqui.
 */
export const DefFase = z.strictObject({
  id: z.enum(FASES),
  /** Como aparece no cabeçalho ("recessão"); vazio no normal. */
  nome: z.string(),
  /** O que a linha do tempo conta quando o país entra nesta fase. */
  textos: z.array(z.string()).min(1),
  /** De que fase o país veio muda o que se conta: sair da crise para a recessão é alívio, e o normal depois do boom é esfriar. */
  de: z.partialRecord(z.enum(FASES), z.strictObject({ textos: z.array(z.string()).min(1), resumo: z.string().min(3).optional() })).optional(),
  /** Quando quem empurrou foi um choque de fora (a crise lá fora, o preço das commodities): no lugar dos textos. */
  choque: z.array(z.string()).min(1).optional(),
  /** Como a mesma notícia chega a quem mora em outro país: pela família, pelo jornal de lá. */
  longe: z.array(z.string()).min(2).optional(),
  resumo: z.string().min(3),
});
export type DefFase = z.infer<typeof DefFase>;

/** Uma classe de investimento: rendimento real médio em cada fase do país e quanto varia em torno dele. */
export const DefAtivo = z.strictObject({
  id: z.enum(ATIVOS),
  nome: z.string(),
  retorno: z.strictObject({ normal: z.number(), expansao: z.number(), recessao: z.number(), crise: z.number() }),
  desvio: z.number().min(0).max(1),
  /** Quanto o rendimento acompanha a variação do dólar em reais no ano (1 = o quanto o dólar subiu; o dólar). */
  cambio: z.number().min(0).max(2).optional(),
  /** Quanto o rendimento acompanha o juro real do país acima ou abaixo do neutro (1 = ponto a ponto; a renda fixa). */
  juros: z.number().min(-2).max(2).optional(),
});
export type DefAtivo = z.infer<typeof DefAtivo>;

/** Um bloco de países de fora, de verdade (docs/paises.md): quanto pesa no comércio do Brasil, como a economia dele anda, o que ele compra daqui e a relação de partida. */
export const DefEstrangeiro = z.strictObject({
  id: z.enum(PARCEIROS),
  /** Sem artigo ("União Europeia"); o gênero dá o artigo no texto ({ator:o|a}). */
  nome: z.string().min(3),
  genero: z.enum(['f', 'm']),
  /** Para a folha País: quem é, numa frase. */
  descricao: z.string().min(3),
  /** Quem está nele, no plural e sem artigo ("países da OCX", "vizinhos do Mercosul"), para o texto (os {ator.paises}). */
  paises: z.string().min(3),
  /** O que ele compra do Brasil ("soja, minério e carne"), para o texto ({ator.produtos}). */
  produtos: z.string().min(3),
  /** A parte dele no comércio do Brasil (os pesos somam até 1). */
  peso: z.number().gt(0).max(1),
  /** O crescimento para onde a economia dele volta (% ao ano) e a sorte de um ano. */
  crescimento: z.number().min(-2).max(10),
  desvio: z.number().min(0).max(5),
  /** Chance por ano de uma crise (e de um boom) lá. */
  crise: z.number().min(0).max(0.2),
  boom: z.number().min(0).max(0.2).optional(),
  /** O rival dele: aproximar-se de um esfria a relação com o outro. */
  rival: z.enum(PARCEIROS).optional(),
  /** Setores daqui que vendem para ele (a sanção dele pesa nas empresas desses setores; o acordo ajuda). */
  compra: z.array(id).min(1),
  /** A relação de partida com o Brasil (0 a 100). */
  relacao: z.number().min(0).max(100),
  /** A força militar dele (0 a 100), contra a capacidade daqui no fim de uma guerra (guerra.ts). */
  forca: z.number().min(0).max(100),
  /**
   * O grupo no mundo (I-166): o tamanho da economia dele (quantas vezes o PIB do Brasil), o imposto das empresas de lá,
   * o custo de vida (1 é o do Brasil na média) e as cidades em que uma filial abre unidades.
   */
  tamanho: z.number().gt(0).max(40),
  imposto: z.number().min(0).max(0.6),
  custoDeVida: z.number().min(0.3).max(3),
  cidades: z.array(z.string().min(3)).min(2),
});
export type DefEstrangeiro = z.infer<typeof DefEstrangeiro>;

/**
 * Um sistema de armamento que quem governa encomenda (guerra.ts): o custo (pontos do PIB, para a dívida na hora), a
 * capacidade que soma às Forças Armadas quando chega, os anos até a entrega, a tecnologia que ele pede e o que a
 * encomenda e a entrega contam na linha do tempo.
 */
export const DefSistema = z.strictObject({
  id,
  nome: z.string().min(3),
  /** "os caças": como o texto o chama. */
  artigo: z.string().min(3),
  custo: z.number().gt(0).max(3),
  capacidade: z.number().gt(0).max(20),
  anos: z.number().int().min(1).max(8),
  tecnologia: z.number().min(0).max(100).optional(),
  encomenda: z.strictObject({ texto: z.string().min(10), resumo: z.string().min(3) }),
  entrega: z.strictObject({ texto: z.string().min(10), resumo: z.string().min(3) }),
});
export type DefSistema = z.infer<typeof DefSistema>;

/** O que o mundo lá fora conta na linha do tempo, por tipo de notícia ({ator} é o país de fora); os três últimos são os atos de quem governa (o resumo completa "aos 52, você…"). */
export const NOTICIAS = ['crise', 'boom', 'sancao', 'fimDaSancao', 'acordo', 'fimDoAcordo', 'aproximar', 'assinar', 'romper', 'cura', 'satelite', 'patente', 'fugaDeCerebros', 'guerra', 'vitoria', 'derrota', 'cessarFogo', 'paz'] as const;
export type Noticia = (typeof NOTICIAS)[number];

/** Perfil de investidor: a divisão do dinheiro novo entre as classes (somando 1). */
export const DefPerfil = z
  .strictObject({
    id: z.enum(PERFIS),
    nome: z.string(),
    descricao: z.string().min(3),
    carteira: z.partialRecord(z.enum(ATIVOS), z.number().min(0).max(1)),
  })
  .refine((p) => Math.abs(Object.values(p.carteira).reduce((s, x) => s + (x ?? 0), 0) - 1) < 1e-6, 'a carteira do perfil precisa somar 1');
export type DefPerfil = z.infer<typeof DefPerfil>;
const NomeGenero = z.strictObject({ m: z.string(), f: z.string() });
const Intervalo = z.tuple([z.number(), z.number()]);

export const Classe = z.strictObject({
  id: z.enum(CLASSES),
  /** "classe média", com artigo e tudo, para o texto. */
  nome: z.string(),
  peso: z.number().positive(),
  /** Patrimônio da família ao nascer e renda anual de cada adulto da casa (reais de hoje). */
  patrimonio: Intervalo,
  renda: Intervalo,
  /** Fração da renda que a família guarda por ano. */
  poupanca: z.number().min(-0.2).max(0.5),
  /** Ajuste na saúde inicial (comida, saneamento, plano de saúde). */
  saude: z.number(),
  ocupacoes: z.array(Profissao).min(4),
  /** O negócio de uma família empreendedora desta classe. */
  negocio: Profissao,
});
export type Classe = z.infer<typeof Classe>;

export const TipoFamilia = z.strictObject({
  id: z.enum(TIPOS_FAMILIA),
  nome: z.string(),
  peso: z.number().positive(),
  /** Vínculo inicial com a família e o ponto para onde ele volta sem cuidado. */
  vinculo: z.number().min(0).max(100),
  /** Traços dos pais mais comuns neste tipo de família (peso extra). */
  tracos: z.record(id, z.number().positive()),
});
export type TipoFamilia = z.infer<typeof TipoFamilia>;

/** Traço de personagem: multiplicadores lidos pelas regras anuais (1 = normal). */
export const Traco = z.strictObject({
  id,
  nome: NomeGenero,
  /** Chance de ajudar quem joga numa crise. */
  ajuda: z.number().min(0),
  /** Chance de conflito. */
  briga: z.number().min(0),
  /** Ajuste no vínculo inicial e no ponto de equilíbrio. */
  vinculo: z.number(),
  /** Ajuste na saúde inicial e chance de adoecer. */
  saude: z.number(),
  doenca: z.number().min(0),
  /** Chance de perder o emprego. */
  emprego: z.number().min(0),
  /** Fração extra da renda guardada por ano. */
  poupanca: z.number(),
  /** O traço de quem joga que esta pessoa leva quando a história continua com ela (o filho que vira herdeiro). */
  herdeiro: z.string().optional(),
  /** Como o traço explica uma decisão ("porque sempre foi de sumir"), quando o nome dele não explica. */
  porque: z.string().optional(),
  /** Quanto da mágoa com quem joga passa por ano (0 a 1; sem isso, PERDAO_BASE): o generoso perdoa, o rígido guarda. */
  perdao: z.number().min(0).max(1).optional(),
  /** Quanto a pessoa conta o que sabe (segredos.ts; 1 = normal): o piadista solta, o carinhoso guarda. */
  lingua: z.number().min(0).max(3).optional(),
});
export type Traco = z.infer<typeof Traco>;

/** Traço de quem joga: ajustes iniciais e na felicidade de base. */
export const TracoJogador = z.strictObject({
  id,
  nome: NomeGenero,
  peso: z.number().positive(),
  saude: z.number(),
  felicidade: z.number(),
  inteligencia: z.number(),
  aparencia: z.number(),
  /** Ajuste no ponto para onde a felicidade volta todo ano. */
  base: z.number(),
  /** Multiplica a chance anual de alguém aparecer na vida (tímido menos, carismático mais). */
  amor: z.number().positive().optional(),
});
export type TracoJogador = z.infer<typeof TracoJogador>;

/** Texto com forma masculina e feminina separadas por "|" ("médico|médica"); sem "|", vale para os dois. */
const TextoGenero = z.string().min(2);

/** Um bem que se compra pela folha Dinheiro: imóvel, veículo, luxo, mídia. */
export const DefBem = z.strictObject({
  id,
  nome: z.string(),
  categoria: z.enum(['moradia', 'imovel', 'lazer', 'veiculo', 'luxo', 'midia']),
  /** Preço em reais de hoje. */
  preco: z.number().positive(),
  /** Fração do valor gasta por ano (condomínio, IPTU, seguro, combustível, tripulação). */
  manutencao: z.number().min(0).max(0.5),
  /** Quanto o valor anda por ano, fora o mercado: carro perde, arte ganha. */
  valorizacao: z.number().min(-0.5).max(0.5),
  /** Sorte e azar no valor, por ano. */
  desvio: z.number().min(0).max(1).optional(),
  /** Fração do valor que rende por ano se alugar (ou que produz, na fazenda). */
  aluguel: z.number().min(0).max(0.3).optional(),
  /** Felicidade por ano para quem tem (a moradia só conta onde se mora). */
  conforto: z.number().min(0).max(15),
  /** Influência que dá. */
  status: z.number().min(0).max(30),
  /** Qualidade que quem tem ganha (o conteúdo lê). */
  marca: id,
  /** Idade mínima para comprar. */
  idade: z.number().int().min(0).max(100).optional(),
  /** Dá para financiar 80% (imóveis). */
  financiavel: z.boolean().optional(),
  /** Palavra feminina ("a casa", "uma fazenda"). */
  feminino: z.boolean().optional(),
  descricao: z.string(),
});
export type DefBem = z.infer<typeof DefBem>;

/** Uma época (eras.ts): o saber que a abre, o que muda nas vagas e no corpo, a notícia e a história do ano seguinte. */
export const DefEra = z.strictObject({
  id,
  nome: z.string(),
  saber: z.number().min(0),
  chegada: z.string(),
  /** O que muda para quem joga, em uma frase (a folha País). */
  muda: z.string(),
  evento: id.optional(),
});
export type DefEra = z.infer<typeof DefEra>;
/** Uma época que já passou (tempo.ts): vale até o ano `ate`; a seguinte chega no outro ano, com a notícia dela. */
export const DefEraDeAntes = DefEra.omit({ saber: true, evento: true }).extend({ ate: z.number().int() });

/** Uma profissão que se tenta pela folha Carreira: requisitos, salário por cargo, chance de subir, fama. */
export const DefCarreira = z.strictObject({
  id,
  nome: TextoGenero,
  setor: id,
  requisitos: Condicoes.optional(),
  /** O requisito como a interface mostra ("faculdade de saúde"). */
  exige: z.string(),
  /** Os cursos que ajudam a entrar e a subir sem serem exigidos: o diploma na área pesa (carreira.ts › diplomaNaArea). */
  area: z.array(z.enum(CURSOS)).min(1).optional(),
  /** O curso técnico que forma para esta vaga (85-tecnico.json): vale no lugar da nota exigida, pesa como diploma da área e já entra pelo cargo `nivel`. */
  tecnico: z.strictObject({ marca: id, nivel: z.number().int().min(0).max(2) }).optional(),
  /** Chance base de passar na seleção. */
  chance: z.number().min(0.01).max(1),
  /** Atributo que mais ajuda a entrar e a subir. */
  talento: z.enum(['inteligencia', 'aparencia', 'saude']),
  /** Salário anual no primeiro e no último cargo (reais de hoje). */
  salario: Intervalo,
  cargos: z.array(TextoGenero).min(2).max(6),
  /** O cargo em que se passa a mandar em gente: a subida até ele é uma pergunta (a_cadeira_da_chefia), e não um sorteio (I-530). */
  chefia: z.number().int().min(1).max(5).optional(),
  /** Quanto cada época multiplica as vagas deste ofício (eras.ts), da de 2026 em diante; a última vale dali para a frente. */
  eras: z.array(z.number().min(0.1).max(3)).min(2).optional(),
  /** Chance anual de subir de cargo (antes do talento). */
  promocao: z.number().min(0).max(1),
  /** Fama no último cargo (0 a 100). */
  fama: z.number().min(0).max(100).optional(),
  /** Concurso: estável, sem demissão. */
  estavel: z.boolean().optional(),
  idade: Intervalo.optional(),
  /** Idade em que a carreira acaba sozinha (atleta, modelo). */
  fim: z.number().int().optional(),
  /** A política que paga a vaga (a ciência paga quem é cientista): a vaga e a promoção andam com o nível dela (regras.ts › VERBA_DA_CARREIRA). */
  verba: z.enum(POLITICAS).optional(),
  /** O ano em que a lei ou o costume deixou a primeira mulher entrar (docs/paises.md). */
  mulherDesde: z.number().int().min(1822).max(2026).optional(),
});
export type DefCarreira = z.infer<typeof DefCarreira>;

/** Um cargo de poder: eletivo (municipal ou geral) ou vitalício (coroa, regime). */
export const DefCargo = z.strictObject({
  id,
  nome: TextoGenero,
  esfera: z.enum(['municipal', 'geral', 'vitalicio']),
  idade: z.number().int().min(16),
  /** Influência mínima para se candidatar e a que dá metade de chance de ganhar. */
  influencia: z.number().min(0).max(100),
  dificuldade: z.number().min(0).max(100),
  /** Custo da campanha. */
  campanha: z.number().min(0),
  /** Salário anual. */
  salario: z.number().min(0),
  mandato: z.number().int().min(0),
  /** Influência que o cargo dá enquanto dura. */
  poder: z.number().min(0).max(80),
  /** Onde: "de {cidade}", "do Brasil". */
  onde: z.string(),
  /** Quem ocupa governa o país: escolhe as políticas (folha País) e a aprovação do governo é a sua popularidade. */
  governa: z.boolean().optional(),
  /** Mandatos seguidos no máximo (o Executivo: dois); depois, só voltando depois de um mandato fora. */
  seguidos: z.number().int().min(1).optional(),
});
export type DefCargo = z.infer<typeof DefCargo>;

/** O que uma política muda, por nível (baixo, médio, alto). Os números entram nas contas de pais.ts. */
export const EFEITOS_DE_POLITICA = ['receita', 'gasto', 'potencial', 'aprovacao', 'pobreza', 'violencia', 'saude', 'educacao', 'tecnologia', 'defesa', 'renda', 'auxilio', 'inflacao', 'relacao'] as const;
export type EfeitoDePolitica = (typeof EFEITOS_DE_POLITICA)[number];

/** Uma política do governo: três níveis, cada um com efeitos nas contas, nas estatísticas e no bolso de quem joga. */
export const DefPolitica = z.strictObject({
  id: z.enum(POLITICAS),
  nome: z.string(),
  /** O nome de cada nível ("baixos", "médios", "altos"). */
  niveis: z.tuple([z.string(), z.string(), z.string()]),
  /** Para a folha País: o que se ganha e o que se perde ao subir. */
  descricao: z.string(),
  efeitos: z.partialRecord(z.enum(EFEITOS_DE_POLITICA), z.tuple([z.number(), z.number(), z.number()])),
  /** O que a reforma conta na linha do tempo, ao subir e ao baixar (o resumo completa "aos 52, você…"). */
  subir: z.strictObject({ texto: z.string(), resumo: z.string() }),
  baixar: z.strictObject({ texto: z.string(), resumo: z.string() }),
});
export type DefPolitica = z.infer<typeof DefPolitica>;

/** Um governo possível: um bloco fictício e genérico, com as políticas que adota ao assumir. */
export const DefGoverno = z.strictObject({
  id,
  /** Em minúsculas, com artigo: "a frente popular". */
  nome: z.string().regex(/^(o|a|os|as) [a-zà-ú ]+$/, 'nome genérico em minúsculas, com artigo'),
  /** O que o bloco promete na campanha (uma frase). */
  promessa: z.string(),
  /** Os níveis das políticas (0 a 2) que o bloco adota ao assumir. */
  politicas: z.strictObject({
    moeda: z.number().int().min(0).max(2),
    impostos: z.number().int().min(0).max(2),
    social: z.number().int().min(0).max(2),
    saude: z.number().int().min(0).max(2),
    educacao: z.number().int().min(0).max(2),
    seguranca: z.number().int().min(0).max(2),
    comercio: z.number().int().min(0).max(2),
    pesquisa: z.number().int().min(0).max(2),
    defesa: z.number().int().min(0).max(2),
    infraestrutura: z.number().int().min(0).max(2),
    ambiente: z.number().int().min(0).max(2),
    trabalho: z.number().int().min(0).max(2),
    cultura: z.number().int().min(0).max(2),
  }),
  /** O último ano em que este governo existiu: até lá é ele que manda, sem eleição (o Império). */
  ate: z.number().int().optional(),
  /** Os países de fora de quem o bloco se aproxima no governo (a relação com eles sobe, com os rivais deles cai). */
  aproxima: z.array(z.enum(PARCEIROS)).optional(),
  /** Gasto a mais (pontos do PIB): as emendas de quem negocia apoio. */
  gasto: z.number().min(0).max(3).optional(),
  /** Aprovação a mais (governabilidade). */
  aprovacao: z.number().min(-10).max(10).optional(),
  /** Sem eleição: só governa quando o país vive sob o regime. */
  eleito: z.boolean(),
});
export type DefGoverno = z.infer<typeof DefGoverno>;

/** Uma linhagem: começar a vida como herdeiro de uma coroa, de um regime, de gente famosa. */
export const DefLinhagem = z.strictObject({
  id,
  nome: z.string(),
  descricao: z.string(),
  /** Peso no sorteio do começo em um toque (0: só quem escolhe). */
  peso: z.number().min(0),
  classe: z.number().int().min(0).max(7),
  /** Qualidades de quem joga ao nascer. */
  marcas: z.array(id).min(1),
  /** O pai ou a mãe que faz a linhagem. */
  /** O papel do pai ou da mãe na linhagem; `patrimonio`: vive do que tem (não é demitido; a crise leva parte). */
  papel: z.strictObject({ ocupacao: TextoGenero, setor: id, marca: id, patrimonio: z.boolean().optional() }),
  /** Qualidades do país neste mundo (monarquia, regime). */
  pais: z.array(id).optional(),
  influencia: z.number().min(0).max(100).optional(),
  fama: z.number().min(0).max(100).optional(),
});
export type DefLinhagem = z.infer<typeof DefLinhagem>;

export const Mundo = z.strictObject({
  nomes: z.strictObject({ f: z.array(z.string()).min(10), m: z.array(z.string()).min(10) }),
  sobrenomes: z.array(z.string()).min(10),
  pets: z.array(z.strictObject({ nome: z.string(), genero: z.enum(['f', 'm']) })).min(5),
  cidades: z
    .array(z.strictObject({ nome: z.string(), uf: z.string().length(2), marcas: z.array(id) }))
    .min(10),
  classes: z.array(Classe).length(CLASSES.length),
  familias: z.array(TipoFamilia).length(TIPOS_FAMILIA.length),
  tracos: z.array(Traco).min(6),
  tracosJogador: z.array(TracoJogador).min(4),
  /** Como morre um personagem ("dormindo", "depois de uma internação"): completa "morreu aos N anos, ...". */
  /**
   * Como as pessoas da vida morrem: pela idade e pelo estado delas (`se`: quem não estava doente não morre depois de uma
   * internação longa). `bicho`: só os bichos (a idade deles conta em anos de gente).
   */
  mortesPersonagem: z.array(z.strictObject({ texto: z.string(), idade: FaixaIdade.optional(), se: Condicoes.optional(), bicho: z.literal(true).optional(), /** O quanto este jeito é comum (1): a doença de quem estava doente pesa mais. */ peso: z.number().positive().optional() })).min(4),
  /** O que as regras anuais dos personagens contam na linha do tempo (adoeceu, perdeu o emprego...). */
  acontecimentos: z.record(
    z.enum(GATILHOS),
    // Os trechos escolhem pelo estado, como nos storylets (a demissão de quem é rico não vem com cesta básica).
    z.strictObject({ textos: z.array(z.string()).min(1), resumo: z.string().min(3), trechos: z.record(z.string().regex(/^[a-z_]+$/), z.array(Trecho).min(2)).optional() }),
  ),
  /**
   * As unidades de apoio (unidades.ts): o estabelecimento que não vende, mas muda o negócio da empresa dona dele (o
   * laboratório faz o P&D render mais; o centro de distribuição barateia cada venda), nos setores que listam.
   */
  apoios: z
    .array(z.strictObject({ id: z.enum(['laboratorio', 'centro']), nome: z.string(), f: z.boolean(), efeito: z.enum(['pesquisa', 'logistica']), descricao: z.string().min(10), setores: z.array(id).min(1) }))
    .optional(),
  /** Setores da economia (o emprego de quem joga e dos pais pertence a um). */
  setores: z.array(DefSetor).min(6),
  /** Os países de fora, um por id, e o que o mundo lá fora conta na linha do tempo. */
  estrangeiros: z.array(DefEstrangeiro).length(PARCEIROS.length),
  noticias: z.record(z.enum(NOTICIAS), z.strictObject({ textos: z.array(z.string()).min(1), resumo: z.string().min(3) })),
  /** O ciclo econômico do país, uma fase por id. */
  fases: z.array(DefFase).length(FASES.length),
  /** As políticas do governo, uma por id. */
  politicas: z.array(DefPolitica).length(POLITICAS.length),
  /** Quem pode governar o país (blocos eleitos e o regime). */
  governos: z.array(DefGoverno).min(3),
  /** Os sistemas de armamento que quem governa pode encomendar (guerra.ts). */
  sistemas: z.array(DefSistema).min(1),
  ativos: z.array(DefAtivo).length(ATIVOS.length),
  perfis: z.array(DefPerfil).length(PERFIS.length),
  bens: z.array(DefBem).min(5),
  carreiras: z.array(DefCarreira).min(10),
  cargos: z.array(DefCargo).min(3),
  /** As épocas, na ordem em que chegam (a primeira é a de 2026). */
  eras: z.array(DefEra).min(2),
  /** As épocas que já passaram, da mais antiga à mais nova (quem nasce antes de hoje as atravessa). */
  erasDeAntes: z.array(DefEraDeAntes).min(1),
  /** Como se dizia antes: até o ano `ate`, a expressão `de` vira `por` nos textos do mundo (tempo.ts). */
  antes: z.array(z.strictObject({ ate: z.number().int(), de: z.string(), por: z.string() })),
  /** O ano em que cada coisa passou a existir no Brasil (tempo.ts): expressões que o texto cita; `exato` respeita a maiúscula. */
  inventos: z.array(z.strictObject({ desde: z.number().int().min(1820).max(2100), exato: z.boolean().optional(), nomes: z.array(z.string()).min(1) })).min(5),
  linhagens: z.array(DefLinhagem).min(1),
  /** Textos da primeira linha da vida (sorteado entre os que a origem permite). */
  nascimento: z.array(z.strictObject({ se: Condicoes.optional(), texto: z.string() })).min(1),
  /** Epitáfios genéricos quando nenhuma marca tem um. */
  epitafios: z.array(z.string()).min(3),
  /** O que cada pessoa pode amar (constantes.ts › GOSTOS, todos e na ordem): o nome que a folha Família mostra. */
  gostos: z.array(z.strictObject({ id: z.enum(GOSTOS), nome: z.string() })).length(GOSTOS.length),
  /**
   * O que a morte de alguém deixa dito, pelo que foi a relação: a mágoa que ficou (`magoa`), os anos sem se falar
   * (`longe`) ou a despedida de quem estava perto (`perto`). O texto vê a pessoa como `{ator}`.
   */
  /** A crença do país (doxa.ts): o que se conta quando ele cansa (pelo que mais pesou), volta a acreditar, ou o cansaço passa. */
  crenca: z.strictObject({ cansou: z.record(z.enum(['aprovacao', 'inflacao', 'violencia', 'pobreza', 'escandalo']), z.array(z.string()).min(2)), acredita: z.array(z.string()).min(3), passou: z.array(z.string()).min(3) }),
  /** A terra de cada região (gaia.ts): o que se conta quando a seca, a cheia, a safra ou a epidemia começa e acaba. */
  terra: z.record(z.enum(['seca', 'cheia', 'safra', 'epidemia']), z.strictObject({ comeca: z.array(z.string()).min(4), acaba: z.array(z.string()).min(4) })),
  /** O que o texto diz quando a cena precisa da pessoa ali e ela mora em outra cidade: veio de visita. */
  visitas: z.array(z.string()).min(2),
  /** O mesmo quando a cena é de duas pessoas (eris.ts) e a outra, {fonte}, também mora longe. */
  visitasDeDois: z.strictObject({ juntos: z.array(z.string()).min(1), cadaUm: z.array(z.string()).min(1), soAOutra: z.array(z.string()).min(1) }),
  despedidas: z.strictObject({ magoa: z.array(z.string()).min(2), /** A visita que quem joga prometeu e não deu tempo. */ promessa: z.array(z.string()).min(2), longe: z.array(z.string()).min(2), perto: z.array(z.string()).min(2), /** Perto no afeto, em outra cidade ou país: quem não podia estar lá. */ de_longe: z.array(z.string()).min(2), /** Quem estava perto e não estava doente: não houve despedida. */ de_repente: z.array(z.string()).min(2) }),
  /**
   * O que cada pessoa pode querer da vida (familia.ts › vontadesNoAno). A vontade é a qualidade `id` na pessoa: nasce
   * de uma iniciativa dela (conteúdo) e sai realizada por uma ação de quem joga, ou pela vida (`feita`), ou se perde
   * quando a pessoa passa da idade (`ate`). A vontade antiga com `pressa` vira mágoa a cada ano, e quem morre com a
   * vontade guardada deixa remorso e a frase `nunca`. O texto vê a pessoa como `{ator}`.
   */
  vontades: z.array(
    z.strictObject({
      id: z.string().regex(/^quer_[a-z_]+$/),
      papeis: z.array(z.enum(['mae', 'pai', 'avo', 'amor', 'filho', 'amigo'])).min(1),
      /** "ver o mar": a folha Família diz "Quer ver o mar." */
      quer: z.string(),
      /** Na morte, com a vontade guardada: "{ator} nunca viu o mar." */
      nunca: z.string(),
      /** A vida realiza a vontade quando a condição vale (o casamento, o filho que nasceu), com um destes textos. */
      feita: Condicoes.optional(),
      realizada: z.array(z.string()).min(1).optional(),
      /** A idade da pessoa em que a vontade passa sem ter sido realizada: a falta vira entrada e lembrança. */
      ate: z.number().int().optional(),
      perdida: z.strictObject({ textos: z.array(z.string()).min(1), resumo: z.string(), magoa: z.number().min(0) }).optional(),
      /** Depois de tantos anos guardada, a vontade vira mágoa a cada ano. */
      pressa: z.strictObject({ anos: z.number().int().min(1), magoa: z.number().min(0) }).optional(),
    }),
  ),
  /**
   * Os projetos (projetos.ts; missão Ω3): o que quem joga quer da vida. As etapas são condições do estado (o andamento
   * sai da vida, não de uma barra), cada uma com o que ajuda (um verbo, o id de uma ação ou `folha:<nome>`); a meta e o
   * prazo dizem quando acaba. O projeto ativo é a qualidade `projeto_<id>` de quem joga; o que é com alguém (`com`:
   * reparar uma relação) marca a pessoa com `reparando` e lê as condições com ela de ator.
   */
  projetos: z.array(
    z.strictObject({
      id: z.string().regex(/^[a-z_]+$/),
      /** "A casa própria": o título na folha (com alguém, aceita {ator.quem}). */
      nome: z.string(),
      /** "comprar a casa própria": completa "você pôs na cabeça…" (com alguém, aceita {ator.quem}). */
      objetivo: z.string(),
      /** Uma frase para quem escolhe. */
      descricao: z.string(),
      /** A idade de quem joga em que dá para começar. */
      idade: FaixaIdade,
      /** Com quem: os papéis possíveis (a condição `quando` vale para a pessoa, de ator). */
      com: z.array(z.enum(PAPEIS)).min(1).optional(),
      /** O sonho da vida (bloco S1): o grande projeto que a pergunta dos 15 anos oferece e o cartão da vida conta. */
      sonho: z.boolean().optional(),
      /** Quando dá para começar. */
      quando: Condicoes,
      etapas: z.array(z.strictObject({ texto: z.string(), feita: Condicoes, ajuda: z.array(z.string()).optional() })).min(1),
      meta: Condicoes,
      /** Anos para chegar lá; passou, o projeto vence. */
      prazo: z.number().int().min(1).max(40),
      /** Os fins: a conquista, o prazo vencido, a desistência e, com alguém, a pessoa que morreu antes; o resumo completa "aos N, você…". */
      conquista: z.strictObject({ texto: z.string(), resumo: z.string() }),
      vencido: z.strictObject({ texto: z.string(), resumo: z.string() }),
      /** O fim do prazo quando a vida está em outro ponto (quem ama tarde não perdeu o amor): o primeiro que valer troca o texto. */
      vencidoSe: z.array(z.strictObject({ se: Condicoes, texto: z.string(), resumo: z.string() })).min(1).optional(),
      /** Já a caminho: enquanto vale, o prazo não vence (quem está na faculdade não perdeu o diploma). */
      aCaminho: Condicoes.optional(),
      /** O prazo que venceu sem nenhuma etapa feita: quem nunca começou não passou quarenta anos tentando. */
      nemComecou: z.string().optional(),
      desistencia: z.strictObject({ texto: z.string(), resumo: z.string() }),
      /** O amor que só a morte acabou: o sonho de uma vida a dois se cumpriu, com ou sem as bodas (I-500). */
      ateOFim: z.strictObject({ texto: z.string(), resumo: z.string() }).optional(),
      semTempo: z.strictObject({ texto: z.string(), resumo: z.string() }).optional(),
    }),
  ),
  /**
   * Os segredos (segredos.ts; missão Ω4): o que quem joga esconde de alguém. O alvo leva `escondido_<id>` e quem sabe,
   * `sabe_<id>` (o conteúdo grava as duas na escolha que cria o segredo). Todo ano a notícia pode correr pelos círculos
   * da pessoa que sabe; quem fica sabendo perde a `gravidade` de confiança em quem joga, e quando chega ao alvo vem a
   * `revelacao` (o storylet agendado para o mesmo ano, com quem contou de {fonte}).
   */
  segredos: z.array(
    z.strictObject({
      id: z.string().regex(/^[a-z]+$/),
      /** "o caso": o nome do segredo. */
      nome: z.string(),
      /** "do caso": completa "sabe…" e "não sabe…" (a folha Família). */
      de: z.string(),
      /** De quem é escondido: quando o alvo sai desses papéis (o amor que virou ex), o segredo perde o sentido e acaba calado. */
      alvos: z.array(z.enum(PAPEIS)).min(1),
      /** A confiança em quem joga que perde quem fica sabendo pela boca de outra pessoa. */
      gravidade: z.number().min(0).max(40),
      /** Quanto o segredo corre (1 = normal): a dívida vira assunto no almoço de domingo; o esquema, o cúmplice guarda. */
      fofoca: z.number().min(0).max(3).optional(),
      /** O peso do alvo entre quem ouve a fofoca (1 = metade de cada outra pessoa): a dívida de quem é casado vai direto ao par. */
      aoAlvo: z.number().min(1).max(4).optional(),
      /** O storylet de quando a notícia chega ao alvo (só agendado; o ator é o alvo e {fonte} é quem contou). */
      revelacao: id,
      /** Quando vale, o segredo deixa de importar e acaba calado (a dívida paga antes de alguém descobrir). */
      acaba: Condicoes.optional(),
      /** Quem sabe sem ninguém contar: a pessoa (de ator) para quem a condição vale passa a saber (quem te emprestou sabe que você deve). */
      sabem: Condicoes.optional(),
      /** A notícia que chega a quem não é o alvo: {ator} ficou sabendo e {fonte} contou; o resumo completa "aos N, você…". */
      soube: z.strictObject({ textos: z.array(z.string()).min(2), resumo: z.string() }),
    }),
  ),
});
export type Mundo = z.infer<typeof Mundo>;
export type DefProjeto = Mundo['projetos'][number];
export type DefSegredo = Mundo['segredos'][number];

// ---------------------------------------------------------------- as frentes (frentes.json): o mundo que não se esgota

/** Como um país se governa (nacoes.ts): decide a velocidade, o preço e o risco de trabalhar lá. */
export type RegimeDeNacao = (typeof REGIMES)[number];
export type Ideologia = (typeof IDEOLOGIAS)[number];
export type Fe = (typeof FES)[number];
/** O que falta ao povo de um país, e uma empresa pode oferecer. */
export type Carencia = (typeof CARENCIAS)[number];
export type AreaDaCiencia = (typeof AREAS_DA_CIENCIA)[number];
/** A área do país que uma obra pública melhora. */
export type AreaDaObra = (typeof AREAS_DA_OBRA)[number];

const frase = z.string().min(2);
export const ArquivoFrentes = z.strictObject({
  regioes: z.array(z.strictObject({ id, nome: frase })).min(1),
  nacoes: z.array(
    z.strictObject({
      id,
      /** O código ISO do país de verdade: é por ele que os dados se conferem (docs/paises.md). */
      iso: z.string().regex(/^[A-Z]{3}$/),
      nome: frase,
      /** Onde se mora lá: a capital, ou a cidade em que os brasileiros se juntam. */
      cidade: frase,
      /** As outras cidades de lá, e quantas vezes o custo de vida de `cidade` elas custam (leitura do jogo, não dado). */
      cidades: z.array(z.strictObject({ nome: frase, custo: z.number().min(0.5).max(1.5).optional() })).min(1).optional(),
      /** Tem uma comunidade brasileira grande. */
      brasileiros: z.literal(true).optional(),
      /** O artigo do nome em português; vazio quando não leva ("em Portugal"). */
      artigo: z.enum(['o', 'a', 'os', 'as', '']),
      regiao: id,
      /** O bloco de que o país é membro de verdade (docs/paises.md); sem ele, não há sanção de bloco. */
      bloco: z.enum(PARCEIROS).optional(),
      /** Em milhões de pessoas e em mil reais por pessoa ao ano, no começo do jogo. */
      populacao: z.number().positive(),
      renda: z.number().positive(),
      regime: z.enum(REGIMES),
      ideologia: z.enum(IDEOLOGIAS),
      fe: z.enum(FES),
      carencias: z.array(z.enum(CARENCIAS)).length(3),
    }),
  ).length(194),
  areas: z.array(
    z.strictObject({
      id: z.enum(AREAS_DA_CIENCIA),
      nome: frase,
      frase,
      linhas: z.array(z.strictObject({ nome: frase, pergunta: frase, muda: frase, depois: z.array(z.string().regex(/^[a-z]+\.\d+$/)).min(1).max(3).optional() })).length(25),
    }),
  ).length(AREAS_DA_CIENCIA.length),
  negocios: z.array(z.strictObject({ id, setor: z.enum(SETORES), nome: frase, frase, custo: z.number().positive() })),
  espaco: z.array(z.strictObject({ id, nome: frase, curto: frase, precisa: z.number().int().min(0).max(25), frase, custo: z.number().positive() })).min(1),
  obras: z.array(z.strictObject({ id, nome: frase, setor: z.enum(SETORES), area: z.enum(AREAS_DA_OBRA), falta: frase })).min(6),
  /** O que a gente da vida quer e tenta (ambicoes.ts): o texto vê a pessoa como {ator}, como nas histórias. */
  planos: z.array(
    z.strictObject({
      id,
      papeis: z.array(z.string()).min(1),
      idade: z.tuple([z.number(), z.number()]),
      quer: frase,
      custo: z.number().positive(),
      anos: z.number().int().min(1),
      tracos: z.array(z.string()).min(1),
      /** Quando dá certo, quantas vezes o custo volta para a pessoa (0 = o ganho é outro). */
      ganho: z.number().min(0),
      efeito: z.strictObject({ vinculo: z.number().optional(), saude: z.number().optional(), magoa: z.number().optional(), violencia: z.number().optional() }),
      /** O ofício que o plano dá, quando dá certo: um da lista, no masculino e no feminino. */
      ocupacao: z.array(z.tuple([frase, frase])).min(1).optional(),
      setor: z.enum(SETORES).optional(),
      /** Uma frase com `aperto` só serve para quem não tem o dinheiro do plano de sobra (quem tem não vende a passagem para pagar o conserto). */
      comeco: z.array(z.union([frase, z.strictObject({ aperto: z.literal(true), texto: frase })])).min(2),
      /** Uma frase com `ate` só serve até aquela idade (a corrida de cinco quilômetros não é de quem fez 80). */
      deu: z.array(z.union([frase, z.strictObject({ ate: z.number().int(), texto: frase })])).min(2),
      nao: z.array(z.union([frase, z.strictObject({ aperto: z.literal(true), texto: frase })])).min(2),
    }),
  ).min(8),
  /** Os seis rivais de quem chega ao topo (topo.ts): fictícios, com o jeito de atacar, o que cada um quer tirar e quem assume quando ele sai. */
  rivais: z.array(
    z.strictObject({
      id,
      nome: frase,
      genero: z.enum(['m', 'f']),
      idade: z.number().int().min(30).max(70),
      traco: z.string(),
      /** O ofício de cada um (a roupa sai dele) e o de quem assume a cadeira. */
      oficio: frase,
      oficioDoSucessor: frase,
      /** "o comprador", "a tribuna": como o painel e o texto o chamam. */
      estilo: frase,
      alvo: z.enum(ALVOS_DO_TOPO),
      retrato: frase,
      jeito: frase,
      sucessor: frase,
      generoDoSucessor: z.enum(['m', 'f']),
      /** As cenas de ataque deste rival (storylets com `topo.tipo: "ataque"`). */
      ataques: z.array(id).min(2),
    }),
  ).length(6),
});
export type Frentes = z.infer<typeof ArquivoFrentes>;
export type DefRival = Frentes['rivais'][number];
export type DefNacao = Frentes['nacoes'][number];
export type DefArea = Frentes['areas'][number];
export type DefNegocio = Frentes['negocios'][number];
export type DefEspaco = Frentes['espaco'][number];
export type DefObra = Frentes['obras'][number];
export type DefPlano = Frentes['planos'][number];

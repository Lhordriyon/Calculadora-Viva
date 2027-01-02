/**
 * Família viva: as regras anuais dos personagens. Eles envelhecem, adoecem,
 * saram, morrem, perdem e ganham emprego, se aposentam, juntam ou gastam
 * dinheiro, e o vínculo com quem joga volta devagar para o jeito da família
 * (e esfria sem contato na vida adulta). Depois disso, cada um pode tomar uma
 * iniciativa: um storylet de personagem, escolhido pela regra dele (traço,
 * situação, saliência).
 */
import { apertoDaFamilia, jaVeio, rendaDaFamilia, reservaDaFamilia, salarioDeAntes } from './bolso.ts';
import { lembrancaDosAvos } from './netos.ts';
import { acertarFronteira, cidadeNoBrasil, moraFora } from './fora.ts';
import { daNacao } from './nacoes.ts';
import { desempregoOndeMora } from './mudanca.ts';
import { bercoNoAno, maisUmACaminho } from './cloto.ts';
import { concorrenteSemDono, mexerNaConcorrente } from './concorrentes.ts';
import { refDaPessoa } from './societario.ts';
import { compromissosCom, anosDaMarca, comEstadoParado, entradaDe, idadeDe, ler, patrimonioTotal, temChefe } from './campos.ts';
import { ESCOLHA_RECUSAR, ESCOLHA_SEGUIR, PROPOSTA, propostaDoGestor, textoDaProposta } from './diretoria.ts';
import { aEmpresa, empresaDe, generoDoNome, nomeDaEmpresa } from './empresa.ts';
import { DO_SALARIO_PERDIDO, GESTOR, NOTICIA_DE_DOENCA, RESERVA_QUE_SEGURA, RIVAL, SABER } from './regras.ts';
import { apertoDoSetor } from './negocio.ts';
import { apertoDaPessoa, corpoDaPessoa, epocaNoSetor, riscoDaEpidemia } from './mirmidones.ts';
import { atende, causasDe } from './condicoes.ts';
import { inedito } from './inedito.ts';
import { agendarLuto, agendarVisita, jeitoDeMorrer } from './luto.ts';
import type { Conteudo } from './conteudo.ts';
import { AMIGOS, EXES, FILHOS, IRMAOS, MAX_FILHOS, ehAmigo, ehEx, ehFilho, ehIrmao, papelBase, type Visao } from './constantes.ts';
import { contexto } from './contexto.ts';
import { saliencia, type Candidato } from './diretor.ts';
import type { Gatilho, Mundo } from './esquema.ts';
import type { Momento } from './pais.ts';
import { definirNumero, definirTexto, ganhar, lancar, novaEntrada, perder, somar } from './livro.ts';
import { arquivarEx, chegar, levarParaAEmpresa, morrerPersonagem, nomeLivre, novaEntidade, partir, promover } from './pessoas.ts';
import {
  ANOS_ATE_O_ASSUNTO_DO_FILHO,
  ATIVIDADE_PERSONAGEM,
  CHANCE_DE_GRAVIDEZ_SURPRESA,
  CHANCE_DE_OUTRA_SURPRESA,
  CHANCE_DO_ASSUNTO_DO_FILHO,
  CHANCE_FALENCIA,
  CHANCE_CURA,
  CHANCE_PERDA_PATRIMONIO,
  DEMISSAO_BASE,
  ANOS_DA_PAQUERA,
  CHANCE_DE_SAIR_DE_CASA,
  CHANCE_DO_REENCONTRO,
  IDADE_DA_CASA,
  IDADE_DO_FUNDO,
  ANOS_REMORSO,
  ANOS_SEM_MESA,
  CONFIANCA_DA_FALTA,
  DESGASTE_CASAL,
  DISTANCIA_ADULTO,
  DISTANCIA_DE_QUEM_MORA_LONGE,
  DISTANCIA_LA_FORA,
  DISTANCIA_FILHO,
  DOENCA_POR_ANO,
  DOENCA_QUEDA,
  IDADE_APOSENTADORIA,
  FILHO_ADULTO,
  IRMAO_CASA,
  IRMAO_MUDA,
  IRMAO_PRIMEIRO_EMPREGO,
  IRMAO_SEPARA,
  IRMAO_TEM_FILHO,
  MAGOA_DA_FALTA,
  MAGOA_DA_VONTADE,
  MAGOA_NO_VINCULO,
  MAGOA_REMORSO,
  PERDAO_BASE,
  RECOLOCACAO,
  VOLTA_CONFIANCA,
  RETORNO_VINCULO,
  PAQUERA_AMOR,
  PERDA_DO_PATRIMONIO,
  VINCULO_DA_VONTADE,
  chanceDeAmor,
  chanceDeCriseNoCasamento,
  chanceDeQuererCasar,
  chanceDoNamoroEsfriar,
  chanceDoenca,
  derivaDaPessoa,
  derivaSaude,
  riscoDeMorte,
} from './regras.ts';
import { convivem, temRelacao, visaoDe } from './relacoes.ts';
import { aleatorio, comRamo, inteiro, normal, raiz, ramo, sortear, sortearIndice } from './rng.ts';
import type { Storylet } from './esquema.ts';
import { aplicarStorylet, cabeCom, naHora } from './storylets.ts';
import { causaDaFase } from './trabalho.ts';
import { capitalizar, renderizar } from './texto.ts';
import type { Entidade, Entrada, EstadoVida, Genero, MemoriaJogador, Mudanca, Qualidade } from './tipos.ts';

/**
 * Ordem em que as regras rodam (os mais velhos primeiro: a herança da avó chega antes, e a dos pais chega aos irmãos
 * antes do ano deles); os filhos, na ordem de chegada; os ex, no fim (eles vivem longe: a saúde, a morte e a relação
 * que esfria).
 */
export const PAPEIS_COM_REGRAS = ['avo', 'mae', 'pai', ...IRMAOS, 'amor', ...FILHOS, ...AMIGOS, 'pet', ...EXES, 'colega', 'chefe'] as const;
/** Quem toma iniciativa: quem tem regras do ano e quem vem com a empresa (a rival e o gestor agem, mas não têm o ano da família). */
const PAPEIS_QUE_AGEM = [...PAPEIS_COM_REGRAS, 'rival', 'gestor'] as const;

/** Os papéis que vêm com o trabalho de quem joga. */
const DO_TRABALHO: ReadonlySet<string> = new Set(['colega', 'chefe']);
/** O vínculo do colega que fica como amigo quando o emprego acaba. */
const VINCULO_QUE_FICA = 62;
/** O colega e o chefe se aposentam nessa idade (saem do trabalho de quem joga). */
const IDADE_DE_SAIR_DO_TRABALHO = 67;

const DE_PATRIMONIO = new WeakMap<Conteudo, ReadonlySet<string>>();
/** A ocupação é de quem vive do que tem (mundo.json › classes › ocupacoes e linhagens › papel, com `patrimonio`): herdeiro, investidor, dono. */
function vivePatrimonio(c: Conteudo, en: Entidade): boolean {
  let nomes = DE_PATRIMONIO.get(c);
  if (!nomes) {
    nomes = new Set([
      ...c.mundo.classes.flatMap((k) => k.ocupacoes.filter((o) => o.patrimonio).flatMap((o) => [o.m, o.f])),
      // As linhagens escrevem a ocupação "do pai|da mãe" (o dono de fazenda, o ex-jogador da seleção).
      ...c.mundo.linhagens.filter((l) => l.papel.patrimonio).flatMap((l) => l.papel.ocupacao.split('|')),
    ]);
    DE_PATRIMONIO.set(c, nomes);
  }
  return nomes.has(en.t['ocupacao'] ?? '');
}

/** Uma mudança notável vira entrada visível na linha do tempo, com a regra como causa. */
/** As notícias que só existem porque vocês se falaram. */
const E_CONVERSA: ReadonlySet<Gatilho> = new Set<Gatilho>(['divida_quitada', 'quitou_com_voce']);

/**
 * A doença que chega aos ouvidos de quem joga: a de quem está perto do coração, e não a mesma pessoa de novo em poucos
 * anos, a não ser que seja grave. Uma vida lia quinze boletins médicos, metade de ex e de amigo distante. A cura só é
 * notícia quando a doença foi e durou. O corpo da pessoa muda do mesmo jeito, e o livro guarda tudo.
 */
function contamADoenca(e: EstadoVida, papel: string, gatilho: 'adoeceu' | 'curou'): boolean {
  const en = e.entidades[papel]!;
  const ultima = e.historico.findLast((h) => h.ref === 'regra:adoeceu' && h.ator === papel && h.ano >= (en.nascimento ?? 0));
  // A cura fecha a história que a tela abriu: quem leu que o pai adoeceu lê que ele melhorou, no ano que for.
  if (gatilho === 'curou') return ultima !== undefined && !ultima.calada && e.ano > ultima.ano;
  if (ehEx(papel)) return false;
  if ((en.n['vinculo'] ?? 0) < NOTICIA_DE_DOENCA.vinculo) return false;
  const contada = e.historico.findLast((h) => h.ref === 'regra:adoeceu' && h.ator === papel && !h.calada && h.ano >= (en.nascimento ?? 0));
  return contada === undefined || e.ano - contada.ano >= NOTICIA_DE_DOENCA.intervalo || (en.n['saude'] ?? 70) < NOTICIA_DE_DOENCA.grave;
}

export function acontecer(
  e: EstadoVida,
  c: Conteudo,
  papel: string,
  gatilho: Gatilho,
  aplicar: (reg: Mudanca[], id: number) => void,
  textos: Record<string, string> = {},
  causas: number[] = [],
): Entrada {
  const ac = c.mundo.acontecimentos[gatilho];
  const entrada = novaEntrada(e, { tipo: 'npc', causa: 'regra', ref: `regra:${gatilho}`, ator: papel, instancia: `regra:${gatilho}#${papel}`, texto: '' });
  if (causas.length > 0) entrada.causas = causas;
  // De quem foi embora, a notícia que chega é a da morte: o emprego, a doença e a aposentadoria dele ninguém contou.
  if (e.entidades[papel]?.q['ausente'] && gatilho !== 'faleceu') entrada.calada = true;
  if ((gatilho === 'adoeceu' || gatilho === 'curou') && !contamADoenca(e, papel, gatilho)) entrada.calada = true;
  // O melhor amigo só chega no primeiro dia da escolinha: "sua amiga Sofia parou de comer" vinha três anos antes de vocês se conhecerem (I-511).
  if (papel === 'amigo' && !e.vistos['primeiro_dia_escola'] && e.idade < 7 && !e.entidades['eu']?.q['amigo_de_infancia']) entrada.calada = true;
  const reg: Mudanca[] = [];
  aplicar(reg, entrada.id);
  // O dinheiro que vai e volta entre vocês é conversa: quem acabou de receber a última parcela não está há anos sem notícia sua.
  if (E_CONVERSA.has(gatilho) && (e.entidades[papel]?.n['sem_contato'] ?? 0) > 0) definirNumero(e, reg, papel, 'sem_contato', 0, 'relacao');
  const ctx = contexto(e, { ator: papel, textos, trechos: ac?.trechos });
  entrada.texto = inedito(e, () => capitalizar(renderizar(ac ? sortear(e.rng, ac.textos) : gatilho, ctx)).trim());
  entrada.resumo = renderizar(ac?.resumo ?? gatilho, ctx);
  return lancar(e, entrada, reg);
}

/** Quem acabou de perder o emprego não perde o seguinte em dois anos: a irmã "parou de vender o que faz" aos 49 e de novo aos 51 (I-500). Nem quem acabou de abrir a loja a fecha no mesmo ano (I-501). */
const ANOS_NO_EMPREGO_NOVO = 5;
const perdeuHaPouco = (e: EstadoVida, papel: string): boolean =>
  e.historico.some((h) => h.ator === papel && ((h.ref === 'regra:demitido' && e.ano - h.ano < ANOS_NO_EMPREGO_NOVO) || (e.ano - h.ano < 2 && (h.mudancas?.some((m) => m.c === `${papel}.ocupacao`) ?? false))));

/** Quantas vezes esta pessoa já foi demitida (do livro): quem já passou por isso escolhe firma mais firme e guarda contato. */
function jaPerdeuOEmprego(e: EstadoVida, papel: string, en: Entidade): number {
  return e.historico.reduce((n, h) => n + (h.ref === 'regra:demitido' && h.ator === papel && h.ano >= (en.nascimento ?? 0) ? 1 : 0), 0);
}

/** O emprego novo do irmão não vira notícia; na segunda demissão, a frase conta que ele tinha voltado, ou a mesma perda viria duas vezes. */
function comoPerdeu(e: EstadoVida, papel: string, en: Entidade, irmao: boolean): string {
  const ocupacao = en.t['ocupacao'] ?? '';
  const vezes = irmao ? jaPerdeuOEmprego(e, papel, en) : 0;
  if (vezes === 0) return `perdeu o emprego de ${ocupacao}`;
  return vezes === 1 ? `tinha arrumado trabalho de novo, como ${ocupacao}, e perdeu` : `perdeu mais um emprego, agora o de ${ocupacao}`;
}

/** Por ano: abaixo disto, sem o salário da mãe, a casa vive do que guardou (um salário mínimo por mês); e o que sobra quando a conta não espera mais. */
const CASA_QUE_SE_SEGURA = 18_000;
const RESERVA_NO_FIM = 3000;

function rendaDaClasse(e: EstadoVida, c: Conteudo): number {
  const classe = c.mundo.classes[e.entidades['eu']!.n['classe_origem'] ?? 2] ?? c.mundo.classes[2]!;
  const [a, b] = classe.renda;
  return Math.round(Math.exp(Math.log(Math.max(a, 1)) + aleatorio(e.rng) * (Math.log(b) - Math.log(Math.max(a, 1)))));
}

/** Para onde o vínculo de cada papel volta sem cuidado. */
function equilibrioVinculo(e: EstadoVida, c: Conteudo, papel: string): number {
  const en = e.entidades[papel]!;
  if (en.q['ausente']) return 12;
  const traco = c.tracos.get(en.t['traco'] ?? '');
  // O amigo de infância fica um pouco mais perto do que o amigo que a vida adulta trouxe.
  if (ehAmigo(papel)) return 50 + (traco?.vinculo ?? 0) + (en.q['de_infancia'] ? 4 : 0);
  if (papel === 'amor') return 62 + (traco?.vinculo ?? 0);
  if (ehFilho(papel)) return 68 + (traco?.vinculo ?? 0);
  if (papel === 'paixao') return 30;
  // O ex: o que sobrou é pouco, mais para quem é afetuoso.
  if (ehEx(papel)) return 22 + (traco?.vinculo ?? 0) / 2;
  const tipo = c.mundo.familias.find((f) => f.id === e.entidades['eu']!.t['familia']);
  // O irmão é família, com a briga de quem dividiu o quarto; o gêmeo, mais perto.
  if (ehIrmao(papel)) return (tipo?.vinculo ?? 60) - 4 + (traco?.vinculo ?? 0) + (en.q['gemeo'] ? 8 : 0);
  // O colega é de todo dia, sem ser da família; o chefe, um pouco mais longe.
  if (papel === 'colega') return 40 + (traco?.vinculo ?? 0);
  if (papel === 'chefe') return 34 + (traco?.vinculo ?? 0);
  // A mãe que já perdeu uma criança segura as outras mais forte.
  return (tipo?.vinculo ?? 60) + (traco?.vinculo ?? 0) + (papel === 'mae' && en.q['perdeu_crianca'] ? 5 : 0);
}

/**
 * O irmão e a avó que você não procura, você encontra: enquanto a mãe ou o pai está vivo e você ainda aparece lá, vocês se veem na
 * mesma mesa, no Natal pelo menos. Quem saiu da vida (`ausente`, `rompido`) não vai à mesa.
 */
function naMesaDosPais(e: EstadoVida, papel: string, en: Entidade): boolean {
  if ((!ehIrmao(papel) && papel !== 'avo') || en.q['ausente'] || en.q['rompido']) return false;
  return ['mae', 'pai'].some((id) => {
    const x = e.entidades[id];
    return x && x.vivo !== false && !x.q['ausente'] && !x.q['rompido'] && (x.n['sem_contato'] ?? 0) <= ANOS_SEM_MESA;
  });
}

/** O laço com que a mãe ou o pai da mesma cidade ainda vê você no aniversário e no Natal, mesmo sem você procurar. */
const LACO_DO_NATAL = 45;

/**
 * A mãe e o pai que moram na sua cidade, sem mágoa grande e com o laço de pé, cobram a visita, mas não viram um estranho
 * de quem ninguém lembra: a conta dos anos sem conversa para antes do remorso, e só volta a andar quando o laço esfria (I-500).
 */
function aindaNoNatal(papel: string, en: Entidade): boolean {
  return (papel === 'mae' || papel === 'pai') && !en.q['mora_longe'] && !en.q['ausente'] && !en.q['rompido'] && (en.n['vinculo'] ?? 0) >= LACO_DO_NATAL && (en.n['magoa'] ?? 0) < MAGOA_REMORSO && (en.n['sem_contato'] ?? 0) >= ANOS_REMORSO - 1;
}

/**
 * A relação no ano: a mágoa passa no ritmo do perdão (do traço), a confiança volta devagar para a base, e o ano longe
 * de quem joga conta como ano sem contato (quem convive, não). Devolve os anos sem contato do começo do ano, que o
 * esfriamento do vínculo lê.
 */
function relacaoNoAno(e: EstadoVida, papel: string, en: Entidade, perdao: number, regAno: Mudanca[]): number {
  const longe = en.n['sem_contato'] ?? 0;
  if (!temRelacao(papel, en)) return longe;
  const magoa = en.n['magoa'] ?? 0;
  if (magoa > 0) somar(e, regAno, papel, 'magoa', -Math.max(Math.min(magoa, 1), magoa * perdao), 'relacao');
  const confianca = en.n['confianca'] ?? 0; // guardada como a diferença para a base
  if (Math.abs(confianca) >= 0.5) somar(e, regAno, papel, 'confianca', -confianca * VOLTA_CONFIANCA, 'relacao');
  if (convivem(e, papel, en) || naMesaDosPais(e, papel, en)) {
    if (longe > 0) definirNumero(e, regAno, papel, 'sem_contato', 0, 'relacao');
  } else if (!aindaNoNatal(papel, en)) somar(e, regAno, papel, 'sem_contato', 1, 'relacao');
  return longe;
}

/**
 * O que a morte de alguém deixa dito na linha do tempo, pelo que foi a relação: a mágoa que ficou, os anos sem se
 * falar, ou a despedida de quem estava perto (de quem estava doente dá tempo de se despedir; de quem morre de repente,
 * não). Os textos são de mundo.json › despedidas.
 */
function fechoDaMorte(e: EstadoVida, c: Conteudo, papel: string, en: Entidade): string {
  if (!temRelacao(papel, en) || papel === 'paixao' || DO_TRABALHO.has(papel)) return '';
  // A distância do ex não é falta (pessoas.ts › morrerPersonagem): só a mágoa ou o afeto que ficou.
  const longe = !ehEx(papel) && (en.n['sem_contato'] ?? 0) >= ANOS_REMORSO;
  const qual = (en.n['magoa'] ?? 0) >= MAGOA_REMORSO ? 'magoa' : longe ? 'longe' : (en.n['vinculo'] ?? 0) >= 55 ? 'perto' : null;
  const ctx = contexto(e, { ator: papel });
  // Quem esperou no hospital e não viu você chegar não teve você na cabeceira: fica a visita que não houve.
  const falta = en.q['nao_apareceu'];
  const faltou = qual === 'perto' && falta !== undefined && e.ano - falta.ano <= 3;
  const partes = qual && !faltou ? [inedito(e, () => renderizar(sortear(e.rng, c.mundo.despedidas[qual !== 'perto' ? qual : en.q['mora_longe'] ? 'de_longe' : en.q['doente'] ? 'perto' : 'de_repente']), ctx))] : [];
  // A visita que você prometeu e não deu tempo.
  if (en.q['prometeu_visita'] || faltou) partes.push(capitalizar(renderizar(sortear(e.rng, c.mundo.despedidas.promessa), ctx)));
  // A vontade que ficou guardada também fica dita.
  const vontade = c.mundo.vontades.find((v) => (en.q[v.id]?.v ?? 0) > 0);
  if (vontade) partes.push(capitalizar(renderizar(vontade.nunca, ctx)));
  return partes.join(' ');
}

/** O que se faz por telefone: conversa, pedido e cobrança não são a visita que você prometeu. */
const DE_LONGE: ReadonlySet<string> = new Set(['conversar_de_verdade', 'dizer_umas_verdades', 'pedir_conselho', 'pedir_emprestado', 'pedir_um_pix', 'cobrar_divida', 'oferecer_ajuda', 'pedir_desculpas']);

/**
 * A falta: quem adoeceu longe de casa perguntou se você vinha (luto.ts › agendarVisita), você prometeu, e o ano virou sem
 * vocês se verem. Vira entrada visível, com a promessa de causa: a mágoa sobe (quem ama mais, espera mais), a confiança
 * cai, e a pessoa guarda a falta (`nao_apareceu`), que vira a lembrança ruim. Quem não foi perguntado não falta.
 */
function promessaNoAno(e: EstadoVida, c: Conteudo, papel: string, en: Entidade, regAno: Mudanca[]): void {
  const promessa = en.q['prometeu_visita'];
  if (!promessa || promessa.v <= 0 || promessa.ano >= e.ano) return;
  for (let i = e.historico.length - 1; i >= 0 && e.historico[i]!.ano >= promessa.ano; i--) {
    const h = e.historico[i]!;
    // Um encontro depois da promessa a cumpre: a cena com a pessoa ou a visita que você escolheu na ficha do ano. Ligar, não.
    if (h.id > (promessa.causa ?? 0) && h.ator === papel && (h.escolha || (h.tipo === 'acao' && !(h.ref && DE_LONGE.has(h.ref))))) return void perder(e, regAno, papel, 'prometeu_visita', 'relacao');
  }
  const causa = promessa.causa;
  acontecer(
    e,
    c,
    papel,
    'nao_apareceu',
    (reg, id) => {
      somar(e, reg, papel, 'magoa', MAGOA_DA_FALTA + (en.n['vinculo'] ?? 0) * 0.12);
      somar(e, reg, papel, 'confianca', -CONFIANCA_DA_FALTA);
      somar(e, reg, papel, 'vinculo', -4);
      perder(e, reg, papel, 'prometeu_visita');
      ganhar(e, reg, papel, 'nao_apareceu', id);
    },
    {},
    causa === null ? [] : [causa],
  );
}

type Vontade = Mundo['vontades'][number];

/** A vontade sai do lugar: realizada pela vida, ou perdida porque a pessoa passou da idade dela. */
function vontadeSai(e: EstadoVida, papel: string, v: Vontade, como: 'realizada' | 'perdida', causas: number[]): void {
  const entrada = novaEntrada(e, { tipo: 'npc', causa: 'regra', ref: `regra:vontade_${como}`, ator: papel, instancia: `regra:${v.id}#${papel}`, texto: '' });
  if (causas.length > 0) entrada.causas = causas;
  const reg: Mudanca[] = [];
  perder(e, reg, papel, v.id);
  if (como === 'realizada') {
    somar(e, reg, papel, 'vinculo', VINCULO_DA_VONTADE);
    somar(e, reg, papel, 'magoa', -MAGOA_DA_VONTADE);
    somar(e, reg, 'eu', 'felicidade', 2);
  } else {
    somar(e, reg, papel, 'magoa', v.perdida!.magoa);
    somar(e, reg, papel, 'vinculo', -3);
  }
  const ctx = contexto(e, { ator: papel });
  entrada.texto = capitalizar(renderizar(sortear(e.rng, como === 'realizada' ? v.realizada! : v.perdida!.textos), ctx)).trim();
  entrada.resumo = renderizar(como === 'realizada' ? `{ator.quem} viu realizada a vontade de ${v.quer}` : v.perdida!.resumo, ctx);
  lancar(e, entrada, reg);
}

/**
 * As vontades que a pessoa guarda (mundo.json › vontades): a vida realiza (`feita`), a idade leva (`ate`, e a falta
 * fica), e a vontade antiga com `pressa` vira mágoa a cada ano. Realizar pela ação de quem joga é do conteúdo.
 */
function vontadesNoAno(e: EstadoVida, c: Conteudo, papel: string, en: Entidade, regAno: Mudanca[]): void {
  for (const v of c.mundo.vontades) {
    const q = en.q[v.id];
    if (!q || q.v <= 0) continue;
    const desde = q.causa === null ? [] : [q.causa];
    if (v.feita && atende(v.feita, e, papel)) vontadeSai(e, papel, v, 'realizada', [...desde, ...causasDe(v.feita, e, papel)]);
    else if (v.ate !== undefined && v.perdida && idadeDe(e, en) > v.ate) vontadeSai(e, papel, v, 'perdida', desde);
    else if (v.pressa && anosDaMarca(e, q) >= v.pressa.anos) somar(e, regAno, papel, 'magoa', v.pressa.magoa, 'relacao');
  }
}

/** O que a pessoa acha de quem joga muda o que ela faz: quem acha você sumido ou interesseiro procura menos. */
const VISAO_NA_AJUDA: Partial<Record<Visao, number>> = {
  sumido: 0.6,
  metido: 0.6,
  interesseiro: 0.5,
  sem_palavra: 0.7,
  perdido: 0.8,
  orgulho: 1.3,
  carinhoso: 1.25,
  presente: 1.2,
  generoso: 1.2,
  de_palavra: 1.15,
};
/** E quem acha você cabeça-quente ou sem palavra briga mais fácil; quem se sente cuidado, menos. */
const VISAO_NA_BRIGA: Partial<Record<Visao, number>> = {
  cabeca_quente: 1.4,
  sem_palavra: 1.3,
  interesseiro: 1.25,
  metido: 1.2,
  perdido: 1.2,
  carinhoso: 0.7,
  presente: 0.8,
  de_palavra: 0.8,
};

/**
 * A relação muda o que a pessoa faz: com afeto e sem mágoa, ela ajuda mais; magoada, briga mais; e o que ela acha de
 * quem joga (a visão) pesa junto. Multiplica a chance das iniciativas de ajuda e de briga, junto com o traço.
 */
export function humorDaIniciativa(en: Entidade, afinidade: 'ajuda' | 'briga', visao: Visao | '' = ''): number {
  const magoa = en.n['magoa'] ?? 0;
  if (afinidade === 'briga') return (1 + magoa / 40) * ((visao && VISAO_NA_BRIGA[visao]) || 1);
  return Math.max(0.25, Math.min(1.6, ((en.n['vinculo'] ?? 50) / 60) * (1 - magoa / 120) * ((visao && VISAO_NA_AJUDA[visao]) || 1)));
}

/** Quem mora em outra cidade esfria mais rápido; com a fronteira no meio, em dobro (I-23). */
const distanciaAte = (en: Entidade): number => (en.q['mora_longe'] ? DISTANCIA_DE_QUEM_MORA_LONGE * (en.q['outro_pais'] ? DISTANCIA_LA_FORA : 1) : 1);

/** Roda as regras do ano de cada personagem vivo. Variações miúdas vão para `regAno`. */
export function regrasDosPersonagens(
  e: EstadoVida,
  c: Conteudo,
  regAno: Mudanca[],
  fase: Pick<Momento, 'desemprego' | 'retorno'> = { desemprego: 1, retorno: 0 },
  idDoAno: number | null = null,
  memoria?: MemoriaJogador,
): void {
  const eu = e.entidades['eu']!;
  const lugar = e.entidades['lugar'];
  const classe = c.mundo.classes[eu.n['classe_origem'] ?? 2] ?? c.mundo.classes[2]!;
  // O amor que foi embora (o namoro acabou e ninguém chegou no lugar) vira ex: continua existindo, com a memória dele.
  const amor = e.entidades['amor'];
  if (amor && amor.vivo !== false && (eu.q['namoro']?.v ?? 0) <= 0 && (eu.q['casado']?.v ?? 0) <= 0) arquivarEx(e, regAno);
  // O número novo no celular esfria: sem sair de novo, em três anos não sobra conversa.
  if (eu.q['paquera'] && !ultimaPaquera(e)) perder(e, regAno, 'eu', 'paquera', 'tempo');
  // Cada pessoa sorteia do próprio ramo: o gestor que chega com a empresa não muda a saúde do pai.
  const sorteio = raiz(e.rng);
  comRamo(e, 'gente do trabalho', () => genteDoTrabalho(e, c, regAno));
  comRamo(e, 'gente da empresa', () => genteDaEmpresa(e, c, regAno), sorteio);
  for (const papel of PAPEIS_COM_REGRAS) {
    const en = e.entidades[papel];
    if (!en || en.vivo === false) continue;
    e.rng = ramo(sorteio, papel);
    if (papel !== 'pet') acertarFronteira(e, c, regAno, en, en.q['mora_longe']?.causa ?? null);
    const idade = idadeDe(e, en);
    const traco = c.tracos.get(en.t['traco'] ?? '');
    const setor = c.setores.get(en.t['setor'] ?? '');
    const fatorDoenca = traco?.doenca ?? 1;

    // ---- saúde, doença, morte
    /** Os exames voltaram sem susto este ano: a morte, se vier, vem noutro (I-513). */
    let boaNova = false;
    const deriva = papel === 'pet' ? derivaSaude(idade * 6, en.n['saude'] ?? 70) : derivaDaPessoa(idade, en.n['saude'] ?? 70);
    somar(e, regAno, papel, 'saude', (deriva < 0 ? deriva * fatorDoenca : deriva) + normal(e.rng, 0, 1.5) - (en.q['doente'] ? DOENCA_POR_ANO : 0) - (papel === 'pet' ? 0 : apertoDaPessoa(e, en, idade)), 'saude');
    if (papel !== 'pet') {
      if (!en.q['doente'] && aleatorio(e.rng) < chanceDoenca(idade) * fatorDoenca) {
        if (DO_TRABALHO.has(papel)) {
          // A doença de quem é do trabalho não vira notícia: vira a licença (o conteúdo responde a ela).
          ganhar(e, regAno, papel, 'doente', null, 'saude');
          somar(e, regAno, papel, 'saude', -DOENCA_QUEDA, 'saude');
        } else {
          acontecer(e, c, papel, 'adoeceu', (reg, id) => {
            ganhar(e, reg, papel, 'doente', id);
            somar(e, reg, papel, 'saude', -DOENCA_QUEDA);
            somar(e, reg, 'eu', 'felicidade', -(en.n['vinculo'] ?? 50) * 0.04);
          });
          if (!e.historico.at(-1)!.calada) agendarVisita(e, c, papel, en, en.q['doente']!.causa!);
        }
      } else if (en.q['doente'] && aleatorio(e.rng) < CHANCE_CURA) {
        // A cura do ex ou de quem é do trabalho não vira notícia. A do irmão vira: a doença dele foi, e até a foto do hospital chegou (I-513).
        if (ehEx(papel) || DO_TRABALHO.has(papel)) {
          perder(e, regAno, papel, 'doente', 'saude');
          somar(e, regAno, papel, 'saude', 6, 'saude');
        } else {
          acontecer(e, c, papel, 'curou', (reg) => {
            perder(e, reg, papel, 'doente');
            somar(e, reg, papel, 'saude', 6);
          });
          boaNova = !e.historico.at(-1)!.calada;
        }
      }
    }
    const berco = bercoNoAno(e, papel, en);
    if (berco > 0 && aleatorio(e.rng) < berco) {
      acontecer(e, c, papel, 'nao_vingou', (reg, id) => {
        morrerPersonagem(e, papel, reg, id);
        ganhar(e, reg, ehFilho(papel) ? 'eu' : 'mae', 'perdeu_crianca', id);
        if (ehFilho(papel) && c.porId.has('o_berco_vazio')) e.agenda.push({ evento: 'o_berco_vazio', ano: e.ano + 1, origem: id });
      });
      continue;
    }
    const risco = papel === 'pet' ? riscoDeMorte(idade * 6, en.n['saude'] ?? 80) : Math.min(1, riscoDeMorte(idade, en.n['saude'] ?? 70) * corpoDaPessoa(e, en));
    if (aleatorio(e.rng) < risco && !boaNova) {
      // O jeito de morrer combina com a idade (a do bicho conta em anos de gente).
      const idadeGente = papel === 'pet' ? idade * 6 : idade;
      // A epidemia só assina a morte na parte do risco que ela trouxe, e aí quem a causou também é a causa desta.
      const peste = papel === 'pet' ? 1 : riscoDaEpidemia(e, en);
      const daPeste = peste > 1 && aleatorio(e.rng) < 1 - 1 / peste;
      const origem = daPeste ? lugar?.q['epidemia']?.causa : null;
      const morte = acontecer(e, c, papel, 'faleceu', (reg, id) => morrerPersonagem(e, papel, reg, id), { como: daPeste ? 'na epidemia, numa semana em que o hospital não tinha mais corredor' : jeitoDeMorrer(e, c, papel, idadeGente, memoria), fecho: fechoDaMorte(e, c, papel, en) }, origem ? [origem] : []);
      agendarLuto(e, c, papel, en, morte.id);
      continue;
    }

    // ---- trabalho e aposentadoria (os pais e os irmãos adultos; o primeiro emprego e a aposentadoria do irmão não viram notícia)
    const irmao = ehIrmao(papel);
    if ((papel === 'mae' || papel === 'pai' || (irmao && idade >= 18)) && !en.q['aposentado'] && !en.q['monarca'] && !en.q['ditador']) {
      if (irmao && !en.t['ocupacao']) {
        if (idade <= 35 && aleatorio(e.rng) < IRMAO_PRIMEIRO_EMPREGO) primeiroEmprego(e, c, papel, en, regAno);
      } else if (vivePatrimonio(c, en) && idade >= IDADE_APOSENTADORIA) {
        // Quem vive do que tem não tem de onde se aposentar: não é notícia, e a renda não cai.
        ganhar(e, regAno, papel, 'aposentado', null, 'trabalho');
      } else if (idade >= IDADE_APOSENTADORIA + (irmao ? 0 : 3)) {
        // O irmão, e quem você já conheceu com idade de aposentado (a mãe de quem herda aos 50): não é notícia.
        ganhar(e, regAno, papel, 'aposentado', null, 'trabalho');
        perder(e, regAno, papel, 'desempregado', 'trabalho');
        somar(e, regAno, papel, 'renda', Math.max(18000, (en.n['renda'] ?? 0) * 0.7) - (en.n['renda'] ?? 0), 'trabalho');
      } else if (idade >= IDADE_APOSENTADORIA) {
        acontecer(e, c, papel, 'aposentou', (reg, id) => {
          ganhar(e, reg, papel, 'aposentado', id);
          perder(e, reg, papel, 'desempregado');
          somar(e, reg, papel, 'renda', Math.max(18000, (en.n['renda'] ?? 0) * 0.7) - (en.n['renda'] ?? 0));
        });
      } else if (en.q['dono_do_negocio'] && fase.desemprego > 1 && aleatorio(e.rng) < CHANCE_FALENCIA * (fase.desemprego - 1) * (setor?.ciclo ?? 1)) {
        // Na recessão e na crise, o negócio da família pode quebrar: vai junto boa parte do que foi guardado.
        const pelaFase = causaDaFase(e);
        acontecer(
          e,
          c,
          papel,
          'faliu',
          (reg, id) => {
            perder(e, reg, papel, 'dono_do_negocio');
            ganhar(e, reg, papel, 'desempregado', id);
            somar(e, reg, papel, 'dinheiro', -Math.max(0, en.n['dinheiro'] ?? 0) * 0.6, undefined, 'mercado');
            somar(e, reg, papel, 'renda', -(en.n['renda'] ?? 0) * 0.7);
            const outro = e.entidades[papel === 'mae' ? 'pai' : 'mae'];
            if (!outro?.q['dono_do_negocio']) perder(e, reg, 'eu', 'negocio_familiar');
          },
          {},
          pelaFase === null ? [] : [pelaFase],
        );
      } else if (vivePatrimonio(c, en)) {
        // Quem vive do que tem não é demitido: na recessão e na crise, o patrimônio encolhe (as ações, a terra, o banco).
        if (en.q['desempregado']) perder(e, regAno, papel, 'desempregado', 'trabalho');
        const perdeuHaPouco = e.historico.some((h) => h.ref === 'regra:perdeu_patrimonio' && (h.ano > e.ano - 4 || (h.ator === papel && h.ano > e.ano - 12)));
        if (!perdeuHaPouco && fase.desemprego > 1 && aleatorio(e.rng) < CHANCE_PERDA_PATRIMONIO * (fase.desemprego - 1) * (setor?.ciclo ?? 1)) {
          const pelaFase = causaDaFase(e);
          acontecer(
            e,
            c,
            papel,
            'perdeu_patrimonio',
            (reg) => {
              somar(e, reg, papel, 'dinheiro', -Math.max(0, en.n['dinheiro'] ?? 0) * PERDA_DO_PATRIMONIO, undefined, 'mercado');
              somar(e, reg, papel, 'renda', -(en.n['renda'] ?? 0) * PERDA_DO_PATRIMONIO);
            },
            {},
            pelaFase === null ? [] : [pelaFase],
          );
        }
      } else if (papel === 'mae' && e.entidades['eu']!.q['mae_em_casa']) {
        // Quem largou o emprego não é demitida. Fica enquanto outro salário ou o que está guardado segurar a casa; depois, volta.
        if ((rendaDaFamilia(e) ?? 0) < CASA_QUE_SE_SEGURA && reservaDaFamilia(e) < RESERVA_NO_FIM) {
          const largou = e.entidades['eu']!.q['mae_em_casa'].causa;
          const salario = salarioDeAntes(e);
          acontecer(e, c, papel, 'voltou_pelo_mes', (reg) => {
            perder(e, reg, 'eu', 'mae_em_casa');
            definirNumero(e, reg, papel, 'renda', salario);
          }, {}, largou === null ? [] : [largou]);
        }
      } else if (!en.q['ausente'] && !en.q['dono_do_negocio'] && !setor?.estavel && idade >= 18) {
        // Desemprego do lugar (relativo a 8%) vezes o momento do país, conforme o setor sente o ciclo.
        const desemprego = (desempregoOndeMora(e, c, en) / 0.08) * (1 + (fase.desemprego - 1) * (setor?.ciclo ?? 1));
        // Quem vivia sem emprego (o ex-dono, quem passou a vida anterior numa coroa) não tem de onde ser demitido.
        if (!en.q['desempregado'] && en.t['ocupacao'] && !perdeuHaPouco(e, papel) && aleatorio(e.rng) < DEMISSAO_BASE * desemprego * (traco?.emprego ?? 1) * epocaNoSetor(e, c, en.t['setor']) * apertoDoSetor(e, en.t['setor']) && aleatorio(e.rng) < 1 / (1 + jaPerdeuOEmprego(e, papel, en))) {
          // Numa recessão ou crise, a fase do país entra como causa da demissão (ela aumentou a chance).
          const pelaFase = fase.desemprego > 1 && (setor?.ciclo ?? 1) > 0 ? causaDaFase(e) : null;
          acontecer(
            e,
            c,
            papel,
            'demitido',
            (reg, id) => {
              ganhar(e, reg, papel, 'desempregado', id);
              somar(e, reg, papel, 'renda', -(en.n['renda'] ?? 0) * 0.7);
              // Para quem ainda é criança, a demissão de quem cria é uma cena da casa, com escolha, e não uma linha no rodapé. Com reserva de sobra, a conta de luz não depende do brigadeiro.
              if (!irmao && e.idade >= 6 && e.idade <= 15 && e.ano >= 1985 && reservaDaFamilia(e) < RESERVA_QUE_SEGURA && !jaVeio(e, 'a_terca_em_casa') && !e.agenda.some((a) => a.evento === 'a_terca_em_casa')) e.agenda.push({ evento: 'a_terca_em_casa', ano: e.ano, origem: id, ator: papel });
            },
            { como_perdeu: comoPerdeu(e, papel, en, irmao) },
            pelaFase === null ? [] : [pelaFase],
          );
        } else if (en.q['desempregado'] && !en.q['doente'] && aleatorio(e.rng) < RECOLOCACAO / desemprego) {
          // O irmão que arrumou emprego de novo não vira notícia (a demissão virou).
          if (irmao) {
            perder(e, regAno, papel, 'desempregado', 'trabalho');
            somar(e, regAno, papel, 'renda', rendaDaClasse(e, c) * 0.8 - (en.n['renda'] ?? 0), 'trabalho');
          } else {
            // Sem trabalho desde o berço de quem joga: a notícia diz isso, ou o “de novo” não teria antes.
            const deBerco = en.q['desempregado'].causa === null && en.q['desempregado'].idade === 0;
            acontecer(e, c, papel, deBerco ? 'achou_trabalho' : 'empregado', (reg) => {
              perder(e, reg, papel, 'desempregado');
              somar(e, reg, papel, 'renda', rendaDaClasse(e, c) - (en.n['renda'] ?? 0));
            });
          }
        }
      }
    }

    // ---- dinheiro da família (e o dos irmãos, que guardam do que ganham como a família guardava)
    if (papel === 'mae' || papel === 'pai' || papel === 'avo' || irmao) {
      const dinheiro = en.n['dinheiro'] ?? 0;
      const trabalhando = idade < IDADE_APOSENTADORIA && !en.q['aposentado'] && !en.q['desempregado'];
      const guarda = trabalhando ? (en.n['renda'] ?? 0) * (classe.poupanca + (traco?.poupanca ?? 0)) : 0;
      // Sem o salário, a casa corta o que dá e tira o resto do que estava guardado (a renda de quem foi demitido ficou em 30%).
      const perdido = irmao ? 0 : (en.n['renda'] ?? 0) * (0.7 / 0.3) * DO_SALARIO_PERDIDO;
      const semSalario = papel === 'mae' && e.entidades['eu']!.q['mae_em_casa'] && (rendaDaFamilia(e) ?? 0) < CASA_QUE_SE_SEGURA;
      const aperto = en.q['desempregado'] || semSalario ? Math.max(6000 * (lugar?.n['custo_vida'] ?? 1), perdido) : 0;
      // Rende um pouco acima da inflação (e sobe e desce com o ciclo); depois dos 65, a saúde e a família consomem parte do que foi guardado.
      const rende = Math.max(0, dinheiro) * ((idade >= IDADE_APOSENTADORIA ? -0.03 : 0.01) + fase.retorno);
      somar(e, regAno, papel, 'dinheiro', guarda - aperto + rende, 'dinheiro', 'mercado');
    }

    // ---- a relação: a mágoa passa no ritmo do perdão do traço, a confiança volta devagar, e o ano longe conta (bicho não tem)
    if (papel === 'pet') continue;
    // As vontades leem o ano que passou (a visita zera os anos sem contato) antes de o ano novo contar. O ex e quem é
    // do trabalho não guardam vontade da vida com quem joga nem esperam a visita na doença.
    const deFora = ehEx(papel) || DO_TRABALHO.has(papel);
    if (!deFora) vontadesNoAno(e, c, papel, en, regAno);
    const longe = relacaoNoAno(e, papel, en, traco?.perdao ?? PERDAO_BASE, regAno);
    if (!deFora) promessaNoAno(e, c, papel, en, regAno);

    // ---- vínculo: volta para o jeito da família, menos a mágoa; esfria no ano sem contato da vida adulta
    const v = en.n['vinculo'] ?? 50;
    let dv = (equilibrioVinculo(e, c, papel) - MAGOA_NO_VINCULO * (en.n['magoa'] ?? 0) - v) * RETORNO_VINCULO;
    const amigo = ehAmigo(papel);
    if (e.idade >= 20 && (papel === 'mae' || papel === 'pai' || papel === 'avo' || amigo || irmao)) {
      const junto = !amigo && convivem(e, papel, en);
      // Quem se falou no ano não esfria; dois anos ou mais longe esfria mais; quem mora longe, mais ainda.
      const distancia = DISTANCIA_ADULTO * (amigo ? 1.6 : 1) * distanciaAte(en);
      if (!junto && longe > 0) dv -= distancia * Math.min(1.5, 0.5 + 0.5 * longe);
    }
    // A rotina gasta o namoro; filho adulto cria a própria vida.
    if (papel === 'amor') dv -= DESGASTE_CASAL;
    if (ehFilho(papel) && idade >= 18) dv -= DISTANCIA_ADULTO * DISTANCIA_FILHO * distanciaAte(en);
    somar(e, regAno, papel, 'vinculo', dv, 'vinculo');

    // ---- a vida do irmão ao fundo: casar, ter filho, separar, se mudar (chega como notícia)
    if (irmao) vidaDoIrmao(e, c, papel, en, idade, regAno, idDoAno);
    if (ehFilho(papel)) {
      vidaDoFilho(e, c, papel, en, idade, idDoAno);
      filhoVoltaParaOBrasil(e, c, papel, en, idade);
    }
  }
  aTelevisaoDaSala(e, regAno);
}

/** O que precisa sobrar num ano para caber a televisão em dez vezes. */
const PARCELA_DA_TV = 1200;

/**
 * A família que empobrece na infância de quem joga vende a televisão, e a criança vê a hora em que ela sai; quando o
 * dinheiro volta, ela volta. Antes, a sala ficava sem a TV e o saldo ia a zero sem ninguém dizer nada (32 de 150 infâncias).
 * O dinheiro volta quando o mês torna a sobrar, e não quando a dívida dos anos ruins acaba: com os dois empregados, a casa
 * passava a infância inteira sem ela por causa de uma conta que levaria vinte anos.
 */
function aTelevisaoDaSala(e: EstadoVida, regAno: Mudanca[]): void {
  const eu = e.entidades['eu']!;
  if (e.idade > 16 || e.ano < 1970 || (eu.n['classe_origem'] ?? 2) < 1 || eu.q['filho_do_circo']) return;
  const sobrou = regAno.reduce((t, m) => t + (/^(mae|pai|avo)\.dinheiro$/.test(m.c) ? (m.d ?? 0) : 0), 0);
  const agora = sobrou >= PARCELA_DA_TV ? 0 : apertoDaFamilia(e);
  // Quem ainda não tinha memória quando o aperto chegou nunca viu uma televisão em casa: ninguém a leva embora.
  if (agora < 2 && eu.q['nunca_teve_tv']) perder(e, regAno, 'eu', 'nunca_teve_tv', 'dinheiro');
  if (e.idade < 4) {
    if (agora === 2 && !eu.q['nunca_teve_tv']) ganhar(e, regAno, 'eu', 'nunca_teve_tv', null, 'dinheiro');
    return;
  }
  const ator = ['mae', 'pai'].find((p) => { const en = e.entidades[p]; return en && en.vivo !== false && !en.q['ausente'] && !en.q['rompido']; });
  const evento = agora === 2 && !eu.q['nunca_teve_tv'] ? 'a_tv_foi_embora' : agora < 2 && jaVeio(e, 'a_tv_foi_embora') ? 'a_tv_voltou' : null;
  if (evento && ator && !jaVeio(e, evento) && !e.agenda.some((a) => a.evento === evento)) e.agenda.push({ evento, ano: e.ano, origem: null, ator });
}

/** Quem joga trabalha com gente: empregado (colega e chefe) ou por conta, do negócio ou do ofício (o colega do dia a dia); sem trabalho, ninguém. */
function trabalhoDeQuemJoga(e: EstadoVida): 'empregado' | 'por_conta' | null {
  const eu = e.entidades['eu']!;
  if (e.idade < 16 || (eu.n['renda'] ?? 0) <= 0 || !eu.t['ocupacao'] || eu.q['aposentado'] || eu.t['cargo']) return null;
  // Quem vive por conta (o aplicativo, o palco) ou já é a dona da casa não tem quem mande: "o patrão é um algoritmo" (I-535).
  return temChefe(eu) ? 'empregado' : 'por_conta';
}

/**
 * O colega e o chefe vêm com o trabalho: chegam no ano em que o emprego começa (cada um guarda o trabalho em que
 * chegou) e saem quando ele acaba ou muda; quem morreu dá lugar a outro. Na saída, o colega muito próximo vira o
 * melhor amigo se o lugar estiver vago: a amizade que começou no trabalho e ficou (vira notícia).
 */
function genteDoTrabalho(e: EstadoVida, c: Conteudo, regAno: Mudanca[]): void {
  const tipo = trabalhoDeQuemJoga(e);
  const trabalho = e.entidades['eu']!.t['ocupacao'] ?? '';
  for (const papel of DO_TRABALHO) {
    const en = e.entidades[papel];
    const fica = tipo !== null && (papel === 'colega' || tipo === 'empregado');
    // Quem é do trabalho se aposenta aos 67 e dá lugar a outro.
    if (en && (!fica || en.t['trabalho'] !== trabalho || en.vivo === false || idadeDe(e, en) >= IDADE_DE_SAIR_DO_TRABALHO)) {
      const vaga = papel === 'colega' && en.vivo !== false && (en.n['vinculo'] ?? 0) >= VINCULO_QUE_FICA ? lugarDeAmigo(e) : undefined;
      // A quem você deve uma noite não some com o emprego: fica o telefone, e a conta (compromissos.ts).
      const deve = papel === 'colega' && !vaga && en.vivo !== false && compromissosCom(e, papel).length > 0 ? lugarDeAmigo(e) : undefined;
      if (vaga) acontecer(e, c, vaga, 'virou_amigo', (reg) => promover(e, c, 'colega', vaga, reg));
      else if (deve) acontecer(e, c, deve, 'ficou_a_divida', (reg) => promover(e, c, 'colega', deve, reg));
      else partir(e, papel, regAno);
    }
    if (fica && !e.entidades[papel]) chegar(e, papel, pessoaDoTrabalho(e, c, papel, trabalho), regAno);
  }
}

/**
 * A rival e o gestor vêm com a empresa que quem joga cuida de perto (bloco H6, I-139). O dono da concorrente chega com
 * ela (a concorrente nova traz outro dono, às vezes alguém que quem joga já conhece) e sai quando a empresa acaba, muda
 * de setor ou a concorrente quebra (fica o ano da quebra: é quando ele pede emprego). O gestor chega com a empresa de
 * R$ 10 milhões, propõe a jogada do ano pelo jeito dele (diretoria.ts) e confere no ano seguinte o que os números
 * disseram; sem confiança em quem joga, vai para a concorrente.
 */
function genteDaEmpresa(e: EstadoVida, c: Conteudo, regAno: Mudanca[]): void {
  const principal = empresaDe(e);
  const emp = principal && principal.n['capacidade'] !== undefined ? principal : undefined;
  rivalNoAno(e, c, emp, regAno);
  gestorNoAno(e, c, emp, regAno);
}

/** Para onde foi o dono da concorrente que saiu da sua frente. */
const SAIDA_DO_RIVAL: Record<string, (nome: string) => string> = {
  morreu: (nome) => `${nome} morreu, e a família não quis saber do negócio.`,
  setor: (nome) => `No ramo novo, ${nome} já não é problema seu.`,
  quebrou: (nome) => `${nome} fechou as portas de vez.`,
  idade: (nome) => `${nome} se aposentou e vendeu o ponto.`,
  nova: (nome) => `${nome} perdeu o lugar de quem mais incomoda.`,
  vendeu: (nome) => `${nome} vendeu o negócio e foi cuidar da vida.`,
};

function rivalNoAno(e: EstadoVida, c: Conteudo, emp: Entidade | undefined, regAno: Mudanca[]): void {
  const setor = emp?.t['setor'] ?? '';
  const nova = emp?.q['concorrente_novo']?.ano === e.ano;
  const antes = e.entidades['rival'];
  // Quem sai do lugar sai na entrada de quem chega: no livro, a saída vem antes da chegada.
  const saida: Mudanca[] = [];
  // O que o ano já tinha escrito no rival (concorrentes.ts) vai junto: a entrada do ano fecha depois da de quem chega.
  const recolher = (): void => {
    const doAno: Mudanca[] = [];
    for (let i = regAno.length - 1; i >= 0; i--) if (regAno[i]!.c.startsWith('rival.')) doAno.unshift(...regAno.splice(i, 1));
    saida.push(...doAno);
  };
  const quebrou = antes?.q['quebrou'];
  if (antes && (!emp || antes.vivo === false || antes.t['setor'] !== setor || (quebrou && e.ano - quebrou.ano >= 2) || nova || idadeDe(e, antes) >= RIVAL.idadeDeSair)) {
    recolher();
    partir(e, 'rival', saida);
    // O acordo de preços era com quem saiu: acaba com ele.
    if (emp?.q['cartel']) perder(e, regAno, emp.id, 'cartel', 'negocio');
  }
  if (!emp) return void regAno.push(...saida);
  const rival = e.entidades['rival'];
  if (rival) {
    const quebra = emp.q['concorrente_quebrou'];
    if (quebra?.ano === e.ano && !rival.q['quebrou']) ganhar(e, regAno, 'rival', 'quebrou', quebra.causa ?? null, 'negocio');
    return;
  }
  // Quem era rival pode ter mudado de papel neste mesmo ano, sem passar pela saída daqui.
  recolher();
  // A concorrente de verdade sem dono à vista (concorrentes.ts) ganha o dono que chega: o nome é o dela.
  const semDono = emp.t['pais'] ? undefined : concorrenteSemDono(e, setor);
  const negocio = semDono?.nome ?? nomeDaEmpresa(e, c.setores.get(setor), sortear(e.rng, c.mundo.sobrenomes));
  const assumir = (reg: Mudanca[]): void => {
    const r = e.entidades['rival'];
    if (semDono && r) definirTexto(e, reg, semDono.id, 'dona', refDaPessoa(r));
  };
  // Na concorrente nova, quem tem motivo pode ser o dono: a memória vai junto com a pessoa.
  const conhecido = nova ? conhecidoQueConcorre(e) : undefined;
  if (conhecido && aleatorio(e.rng) < RIVAL.conhecido) {
    // A notícia diz quem é: "Fernanda abriu uma concorrente", sem o "sua ex", passava por gente nova com o mesmo nome (I-440).
    const quem_era = capitalizar(renderizar('{ator.quem}', contexto(e, { ator: conhecido })));
    acontecer(
      e,
      c,
      'rival',
      'rival_conhecido',
      (reg) => {
        reg.push(...saida);
        levarParaAEmpresa(e, conhecido, 'rival', reg);
        definirTexto(e, reg, 'rival', 'negocio', negocio);
        definirTexto(e, reg, 'rival', 'setor', setor);
        assumir(reg);
      },
      { quem_era },
    );
    return;
  }
  // A concorrência já tinha nome: a notícia diz para onde foi quem estava lá.
  const saiu = antes && { antigo: antes.nome, porque: antes.vivo === false ? 'morreu' : antes.t['setor'] !== setor ? 'setor' : quebrou ? 'quebrou' : idadeDe(e, antes) >= RIVAL.idadeDeSair ? 'idade' : antes.t['negocio'] === negocio ? 'vendeu' : 'nova' };
  const com_o_negocio = aEmpresa({ nome: negocio, genero: generoDoNome(e, negocio) });
  // Quem já teve empresa e abre outra, anos depois, não lê de novo que "a concorrência agora tem nome": ela já teve.
  // Quem herdou a empresa herdou a briga: a concorrente já estava lá na vida de quem deixou (I-494).
  const heranca = e.historico.find((h) => h.ref === 'herdeiro')?.ano;
  const deAntes = heranca !== undefined && semDono && (semDono.q['fundada']?.ano ?? e.ano) < heranca;
  const jaTeve = e.historico.some((h) => h.ref === 'regra:rival_chegou' || h.ref === 'regra:rival_no_lugar');
  // Quem comprou a concorrente não abriu empresa nova: o lugar dela é que não fica vazio.
  const comprou = e.historico.some((h) => /^empresa:(adquirir|opa)$/.test(h.ref ?? '') && e.ano - h.ano <= 2 && (h.mudancas?.length ?? 0) > 3);
  const deVolta = saiu ? undefined : comprou ? 'A concorrente de antes agora é do seu grupo, e o lugar dela não ficou vazio.' : jaTeve ? 'Empresa nova, concorrência nova: a de antes ficou para trás.' : deAntes ? 'A briga veio junto com a empresa.' : undefined;
  const en = pessoaDoTrabalho(e, c, 'rival', negocio);
  // Quem vem com a empresa não tem o ano da família (a saúde que anda): só o traço, o vínculo e o negócio.
  delete en.n['saude'];
  en.t['negocio'] = negocio;
  en.t['setor'] = setor;
  acontecer(
    e,
    c,
    'rival',
    saiu || deVolta ? 'rival_no_lugar' : 'rival_chegou',
    (reg) => {
      reg.push(...saida);
      chegar(e, 'rival', en, reg);
      assumir(reg);
    },
    saiu ? { saida: SAIDA_DO_RIVAL[saiu.porque]!(saiu.antigo), com_o_negocio } : deVolta ? { saida: deVolta, com_o_negocio } : {},
  );
}

/** Quem da vida pode abrir a concorrente: um ex ou um amigo da vida adulta, em idade de empreender, magoado ou distante. */
function conhecidoQueConcorre(e: EstadoVida): string | undefined {
  return [...EXES, ...AMIGOS.slice(1)].find((id) => {
    const en = e.entidades[id];
    if (!en || en.vivo === false || en.q['ausente']) return false;
    const idade = idadeDe(e, en);
    return idade >= 22 && idade < IDADE_DE_SAIR_DO_TRABALHO && ((en.n['magoa'] ?? 0) >= RIVAL.magoa || (en.n['vinculo'] ?? 50) < RIVAL.vinculo);
  });
}

function gestorNoAno(e: EstadoVida, c: Conteudo, emp: Entidade | undefined, regAno: Mudanca[]): void {
  const antes = e.entidades['gestor'];
  if (antes && (!emp || antes.vivo === false || idadeDe(e, antes) >= IDADE_DE_SAIR_DO_TRABALHO)) partir(e, 'gestor', regAno);
  else if (antes && emp) conferirGestor(e, c, emp, regAno);
  if (!emp) return;
  if (!e.entidades['gestor'] && (emp.n['valor'] ?? 0) >= GESTOR.valor) {
    const en = pessoaDoTrabalho(e, c, 'gestor', emp.nome ?? '');
    // Do gestor, o que conta é o traço (o jeito de propor) e a confiança em quem joga.
    delete en.n['saude'];
    delete en.n['vinculo'];
    chegar(e, 'gestor', en, regAno);
  }
  const gestor = e.entidades['gestor'];
  if (!gestor) return;
  const op = propostaDoGestor(e, c);
  const texto = op ? textoDaProposta(e, op) : '';
  if ((gestor.t['proposta'] ?? '') !== texto) definirTexto(e, regAno, 'gestor', 'proposta', texto, 'negocio');
}

/**
 * O ano seguinte confere a proposta: recusada e o ano no vermelho, o gestor tinha razão (vira notícia, com a recusa de
 * causa, e a confiança dele em quem joga cai); recusada e o ano no azul, quem joga tinha razão; seguida e o ano no azul,
 * a confiança sobe. Com a confiança abaixo de 35, ou magoado demais, o gestor vai embora, para a concorrente (que ganha força).
 */
function conferirGestor(e: EstadoVida, c: Conteudo, emp: Entidade, regAno: Mudanca[]): void {
  const lucro = emp.n['lucro'] ?? 0;
  const resposta = respostaAoGestor(e);
  const recusada = resposta?.escolha?.indice === ESCOLHA_RECUSAR ? resposta : undefined;
  const seguida = resposta?.escolha?.indice === ESCOLHA_SEGUIR ? resposta : undefined;
  if (recusada) {
    if (lucro < 0)
      acontecer(
        e,
        c,
        'gestor',
        'gestor_avisou',
        (reg) => {
          somar(e, reg, 'gestor', 'confianca', -GESTOR.avisou);
          somar(e, reg, 'gestor', 'magoa', GESTOR.magoa);
        },
        {},
        [recusada.id],
      );
    else somar(e, regAno, 'gestor', 'confianca', GESTOR.acertou, 'relacoes');
  } else if (seguida && lucro > 0) somar(e, regAno, 'gestor', 'confianca', GESTOR.seguiu, 'relacoes');
  if (Number(ler(e, 'gestor', 'confianca') ?? 60) < GESTOR.saida || Number(ler(e, 'gestor', 'magoa') ?? 0) >= GESTOR.magoaQueLeva) {
    acontecer(e, c, 'gestor', 'gestor_saiu', (reg) => {
      // Quem sai leva o que sabe para a concorrente (a de verdade fica mais forte; sem ela, o número).
      mexerNaConcorrente(e, reg, emp, GESTOR.leva);
    });
    partir(e, 'gestor', regAno);
  }
}

/** A resposta à proposta do gestor no ano passado (a entrada da escolha no livro), se houve. */
function respostaAoGestor(e: EstadoVida): Entrada | undefined {
  for (let i = e.historico.length - 1; i >= 0; i--) {
    const h = e.historico[i]!;
    if (h.ano < e.ano - 1) return undefined;
    if (h.ano === e.ano - 1 && h.ref === PROPOSTA && h.escolha) return h;
  }
  return undefined;
}

/** O lugar de amigo para quem chega na vida adulta: um vago, ou o de quem morreu há dois anos ou mais. */
export function lugarDeAmigo(e: EstadoVida): string | undefined {
  return (
    AMIGOS.find((x) => x !== 'amigo' && !e.entidades[x]) ??
    AMIGOS.find((x) => {
      const en = e.entidades[x];
      return !en || (en.vivo === false && e.ano - (en.morte ?? e.ano) >= 2);
    })
  );
}

/** Uma pessoa do trabalho novo: o colega da idade de quem joga, o chefe mais velho, e todos com idade de trabalhar (quem joga pode ter 110); o traço é sorteado. */
export function pessoaDoTrabalho(e: EstadoVida, c: Conteudo, papel: string, trabalho: string): Entidade {
  const genero: Genero = aleatorio(e.rng) < 0.5 ? 'f' : 'm';
  const idade = papel === 'chefe' ? Math.max(25, Math.min(IDADE_DE_SAIR_DO_TRABALHO - 3, e.idade + inteiro(e.rng, 4, 22))) : Math.max(18, Math.min(IDADE_DE_SAIR_DO_TRABALHO - 9, e.idade) + inteiro(e.rng, -6, 8));
  const en = novaEntidade({ id: papel, tipo: 'pessoa', nome: nomeLivre(e, c, genero), genero, nascimento: e.ano - idade, vivo: true });
  const traco = sortear(e.rng, c.mundo.tracos);
  en.t['traco'] = traco.id;
  en.t['trabalho'] = trabalho;
  en.n['saude'] = Math.round(Math.max(30, Math.min(95, 76 + traco.saude + normal(e.rng, 0, 6))));
  en.n['vinculo'] = Math.round(Math.max(5, Math.min(80, (papel === 'chefe' ? 32 : 38) + traco.vinculo + normal(e.rng, 0, 7))));
  return en;
}

/** O primeiro emprego do irmão: uma ocupação da classe em que a família está, no começo da carreira. */
function primeiroEmprego(e: EstadoVida, c: Conteudo, papel: string, en: Entidade, regAno: Mudanca[]): void {
  const classe = c.mundo.classes[e.entidades['eu']!.n['classe_origem'] ?? 2] ?? c.mundo.classes[2]!;
  const o = sortear(e.rng, classe.ocupacoes);
  const f = en.genero === 'f';
  definirTexto(e, regAno, papel, 'ocupacao', f ? o.f : o.m, 'trabalho');
  definirTexto(e, regAno, papel, 'setor', typeof o.setor === 'string' ? o.setor : f ? o.setor.f : o.setor.m, 'trabalho');
  somar(e, regAno, papel, 'renda', rendaDaClasse(e, c) * 0.6 - (en.n['renda'] ?? 0), 'trabalho');
}

/** Quem está perto de quem joga (afeto e sem rompimento): o casamento e o primeiro filho dele viram parte da sua história. */
const VINCULO_DE_QUEM_CHAMA = 30;

/**
 * A vida do irmão acontece sem quem joga: casa, tem filhos (os outros depois do primeiro são só a conta dos
 * sobrinhos), separa, se muda para longe. Com quem está perto, o casamento e o primeiro filho chegam como convite (os
 * storylets agendados "casamento_do_irmao" e "padrinho_do_sobrinho", com escolha); com quem está longe, como notícia.
 */
function vidaDoIrmao(e: EstadoVida, c: Conteudo, papel: string, en: Entidade, idade: number, regAno: Mudanca[], idDoAno: number | null): void {
  const casado = (en.q['casado']?.v ?? 0) > 0;
  const filhos = en.n['filhos'] ?? 0;
  const perto = (en.n['vinculo'] ?? 0) >= VINCULO_DE_QUEM_CHAMA && !en.q['rompido'] && e.idade >= 12;
  const convidar = (evento: string): boolean => {
    if (!perto || !c.porId.has(evento)) return false;
    if (!e.agenda.some((a) => a.evento === evento && a.ator === papel)) e.agenda.push({ evento, ano: e.ano, origem: idDoAno, ator: papel });
    return true;
  };
  if (!casado && idade >= 21 && idade <= 45 && aleatorio(e.rng) < IRMAO_CASA) {
    if (!convidar('casamento_do_irmao')) {
      acontecer(e, c, papel, 'casou', (reg, id) => {
        perder(e, reg, papel, 'separado');
        ganhar(e, reg, papel, 'casado', id);
      });
    }
  } else if (casado && idade >= 23 && idade <= 42 && filhos < 3 && aleatorio(e.rng) < IRMAO_TEM_FILHO) {
    if (filhos > 0) somar(e, regAno, papel, 'filhos', 1, 'familia');
    else if (!convidar('padrinho_do_sobrinho')) {
      acontecer(e, c, papel, 'teve_filho', (reg, id) => {
        somar(e, reg, papel, 'filhos', 1);
        ganhar(e, reg, papel, 'pai_mae', id);
      });
    }
  } else if (casado && aleatorio(e.rng) < IRMAO_SEPARA) {
    acontecer(e, c, papel, 'separou', (reg, id) => {
      perder(e, reg, papel, 'casado');
      ganhar(e, reg, papel, 'separado', id);
    });
  }
  if (!en.q['mora_longe'] && idade >= 20 && idade <= 45 && aleatorio(e.rng) < IRMAO_MUDA) {
    const { cidade, onde } = paraOndeVai(e, c);
    acontecer(e, c, papel, 'mudou_de_cidade', (reg, id) => {
      definirTexto(e, reg, papel, 'cidade', cidade);
      ganhar(e, reg, papel, 'mora_longe', id);
    }, { para: onde });
  }
}

/**
 * O filho adulto casa e tem filho durante a vida de quem o criou, e quem joga fica sabendo: de perto, como cena; de longe
 * ou de relações cortadas, como notícia. É desta vida que sai a família de quem herda (herdeiro.ts): ninguém herda com um
 * par ou com uma criança de que os avós nunca ouviram falar.
 */
function vidaDoFilho(e: EstadoVida, c: Conteudo, papel: string, en: Entidade, idade: number, idDoAno: number | null): void {
  if (idade < FILHO_ADULTO.de || idade > FILHO_ADULTO.ate) return;
  const perto = (en.n['vinculo'] ?? 0) >= VINCULO_DE_QUEM_CHAMA && !en.q['rompido'];
  const marcada = (evento: string): boolean => e.agenda.some((a) => a.evento === evento && a.ator === papel);
  const convidar = (evento: string): boolean => {
    if (!perto || !c.porId.has(evento)) return false;
    if (!marcada(evento)) e.agenda.push({ evento, ano: e.ano, origem: idDoAno, ator: papel });
    return true;
  };
  if (!en.q['casado']) {
    if (aleatorio(e.rng) < FILHO_ADULTO.casa && !convidar('casamento_do_filho'))
      acontecer(e, c, papel, 'casou', (reg, id) => ganhar(e, reg, papel, 'casado', id));
  }
  if (en.q['pai_mae'] || lembrancaDosAvos(en) || marcada('netos')) return;
  if (aleatorio(e.rng) >= (en.q['casado'] ? FILHO_ADULTO.temFilho : FILHO_ADULTO.temFilhoSo)) return;
  // A primeira criança da família chega como cena; as dos outros filhos, como notícia.
  if (!e.entidades['eu']!.q['avo_coruja'] && convidar('netos')) return;
  acontecer(e, c, papel, 'neto_nasceu', (reg, id) => ganhar(e, reg, papel, 'pai_mae', id));
}

/** Para onde vai quem se muda: uma cidade de verdade daqui e, de vez em quando, uma de fora onde já há brasileiros. */
function paraOndeVai(e: EstadoVida, c: Conteudo): { cidade: string; onde: string } {
  const aqui = e.entidades['lugar']?.nome;
  const fora = e.ano >= 1985 && aleatorio(e.rng) < 0.1;
  if (fora) {
    const d = sortear(e.rng, c.frentes.nacoes.filter((x) => x.brasileiros && x.cidade !== aqui));
    return { cidade: d.cidade, onde: `${d.cidade}, ${daNacao(d, 'na')}` };
  }
  const { nome } = sortear(e.rng, c.mundo.cidades.filter((x) => x.nome !== aqui));
  return { cidade: nome, onde: nome };
}

/** A chance por ano de o filho que cresceu no Brasil e virou adulto lá fora voltar, e quanto ela sobe quando vocês não se falam. */
const FILHO_VOLTA = 0.03;
const FILHO_VOLTA_SEM_CONTATO = 0.07;
/** Com menos idade do que isso na mudança, a terra dele já é a de lá. */
const IDADE_DE_LEMBRAR = 8;

/** O filho que foi levado para outro país escolhe, já adulto, onde é a casa dele. */
function filhoVoltaParaOBrasil(e: EstadoVida, c: Conteudo, papel: string, en: Entidade, idade: number): void {
  const chegada = e.entidades['eu']!.q['mora_fora'];
  if (!moraFora(e) || !chegada || idade < 20 || idade > 55 || en.q['mora_longe'] || en.q['ausente']) return;
  if (chegada.ano - (en.nascimento ?? e.ano) < IDADE_DE_LEMBRAR) return;
  const magoado = (en.n['sem_contato'] ?? 0) >= 3 || (en.n['magoa'] ?? 0) >= 30;
  if (aleatorio(e.rng) >= FILHO_VOLTA + (magoado ? FILHO_VOLTA_SEM_CONTATO : 0)) return;
  const cidade = cidadeNoBrasil(e);
  acontecer(e, c, papel, 'voltou_para_o_brasil', (reg, id) => {
    definirTexto(e, reg, papel, 'cidade', cidade);
    ganhar(e, reg, papel, 'mora_longe', id);
    acertarFronteira(e, c, reg, en, id);
    somar(e, reg, 'eu', 'felicidade', -(en.n['vinculo'] ?? 50) * 0.05);
  }, { para: cidade }, typeof chegada.causa === 'number' ? [chegada.causa] : []);
}

/** A última saída que rendeu conversa, se foi há menos de três anos: a que pode ter trazido alguém. */
function ultimaPaquera(e: EstadoVida): number | null {
  for (let i = e.historico.length - 1; i >= 0; i--) {
    const h = e.historico[i]!;
    if (e.ano - h.ano >= ANOS_DA_PAQUERA) return null;
    if (h.mudancas?.some((m) => m.c === 'eu.paquera' && ((m.q ?? 0) > 0 || (m.d ?? 0) > 0))) return h.id;
  }
  return null;
}

/**
 * Alguém aparece na vida de quem está sem namoro: a regra agenda o storylet
 * "namoro" para o ano. Sair e conhecer gente (paquera), a aparência e o traço
 * mudam a chance; a última paquera vira a causa do encontro.
 */
export function regraDoAmor(e: EstadoVida, c: Conteudo): void {
  const eu = e.entidades['eu']!;
  const namoro = eu.q['namoro'];
  if (namoro && namoro.v > 0) {
    assuntoDoFilho(e, c, namoro);
    return namoroEsfria(e, c, namoro);
  }
  if (namoro || !c.porId.has('namoro') || e.agenda.some((a) => a.evento === 'namoro')) return;
  const paquera = eu.q['paquera'];
  const traco = c.tracosJogador.get(eu.t['traco'] ?? '');
  const aparencia = 0.6 + (eu.n['aparencia'] ?? 50) / 125;
  // Quem trocou contato no ano passado ouve a resposta: "marcaram de se ver de novo" não podia ficar no ar (I-501).
  const ultima = paquera ? ultimaPaquera(e) : null;
  const deOntem = ultima !== null && e.ano - (entradaDe(e, ultima)?.ano ?? 0) <= 1;
  const chance = deOntem ? CHANCE_DO_REENCONTRO : chanceDeAmor(e.idade) * (1 + PAQUERA_AMOR * Math.min(3, paquera?.v ?? 0)) * aparencia * (traco?.amor ?? 1);
  // A noite de dois ou três anos atrás ainda explica o encontro; a de cinco, não (a fila do posto não veio do samba).
  const explica = ultima !== null && e.ano - (entradaDe(e, ultima)?.ano ?? 0) <= PAQUERA_QUE_EXPLICA ? ultima : null;
  if (aleatorio(e.rng) < chance) e.agenda.push({ evento: 'namoro', ano: e.ano, origem: explica });
}

/** Até quantos anos depois a paquera é a causa de um namoro. */
const PAQUERA_QUE_EXPLICA = 3;

/** A última entrada em que o trabalho pagou melhor: é ela que dá para o aluguel. */
const oQuePagaOAluguel = (e: EstadoVida): number | null => e.historico.findLast((h) => h.mudancas?.some((m) => m.c === 'eu.renda' && (m.d ?? 0) > 0))?.id ?? null;

/**
 * O fundo no seu nome "desde que você nasceu" abre aos 21 (I-507). Era sorteado: cinco em cada cem filhos de família muito
 * rica o recebiam, e o herdeiro de um trilhão passava dos vinte aos quarenta e cinco sem ver um real da casa.
 */
export function regraDoFundo(e: EstadoVida, c: Conteudo): void {
  if (e.idade !== IDADE_DO_FUNDO || (e.entidades['eu']!.n['classe_origem'] ?? 0) < 5 || !c.porId.has('fundo_da_familia') || e.vistos['fundo_da_familia']) return;
  const quem = ['mae', 'pai']
    .filter((p) => e.entidades[p] && e.entidades[p]!.vivo !== false && !e.entidades[p]!.q['ausente'] && !e.entidades[p]!.q['rompido'])
    .sort((a, b) => (e.entidades[b]!.n['dinheiro'] ?? 0) - (e.entidades[a]!.n['dinheiro'] ?? 0))[0];
  if (quem && (e.entidades[quem]!.n['dinheiro'] ?? 0) >= 2e6) e.agenda.push({ evento: 'fundo_da_familia', ano: e.ano, origem: null, ator: quem });
}

/** Depois destes anos de namoro, a casa é dos dois (a mesma conta da cena do namoro que esfria). */
const ANOS_DE_CASA_JUNTOS = 5;
/** A conversa da casa dos pais: a de quem conta o aluguel e a de quem podia comprar o prédio (I-510). */
const DA_CASA = ['sair_de_casa', 'a_chave_no_criado_mudo'] as const;
const FORTUNA_DA_CHAVE = 3_000_000;

/**
 * Sair da casa dos pais tem hora (I-501): com o primeiro salário a conversa pode vir em qualquer ano, e aos 25 ela vem.
 * Era uma cena de sorteio, e em 400 vidas ela veio uma vez: quase todo adulto nunca tinha saído da casa da mãe, e pagava
 * o despejo de um aluguel que nunca teve. Quem casa, compra a casa ou passa dos trinta já tem o próprio endereço.
 */
export function regraDaCasa(e: EstadoVida, c: Conteudo): void {
  const eu = e.entidades['eu']!;
  if (e.idade < 19 || eu.q['independente']) return;
  // O namoro que vem da escola não põe ninguém para fora de casa em silêncio: até os 25, a conversa ainda vem (I-567).
  // Quem já criou filho ou divide a vida há anos com alguém não ouve "tem gente da sua idade que mora sozinha" (I-518).
  const namoro = eu.q['namoro'];
  const propria = eu.q['casado'] ?? eu.q['casa_propria'] ?? (namoro && (eu.q['pai_mae'] || (e.idade > IDADE_DA_CASA.certa && e.ano - namoro.ano >= ANOS_DE_CASA_JUNTOS)) ? namoro : undefined);
  if (propria || (e.idade > IDADE_DA_CASA.fim && !eu.q['mora_com_pais'])) {
    const entrada = novaEntrada(e, { tipo: 'regra', causa: 'regra', ref: 'regra:casa_sua', texto: '', calada: true });
    const reg: Mudanca[] = [];
    if (eu.q['mora_com_pais']) perder(e, reg, 'eu', 'mora_com_pais');
    ganhar(e, reg, 'eu', 'independente', propria?.causa ?? entrada.id);
    lancar(e, entrada, reg);
    return;
  }
  if (eu.q['mora_com_pais'] || eu.q['pai_mae'] || e.idade > IDADE_DA_CASA.fim || !c.porId.has('sair_de_casa') || DA_CASA.some((id) => e.vistos[id] || e.agenda.some((a) => a.evento === id))) return;
  if (e.idade >= IDADE_DA_CASA.certa || ((eu.n['renda'] ?? 0) > 0 && aleatorio(e.rng) < CHANCE_DE_SAIR_DE_CASA)) e.agenda.push({ evento: DA_CASA[patrimonioTotal(e) >= FORTUNA_DA_CHAVE || (eu.n['classe_origem'] ?? 0) >= 5 ? 1 : 0], ano: e.ano, origem: oQuePagaOAluguel(e) });
}

/**
 * O assunto do filho chega a todo casal: depois de dois anos juntos, a conversa pode vir em qualquer ano (e volta a cada
 * quatro, se ficou para depois). Antes ela dependia de o par ganhar a vez no ano, e um terço dos casais passava vinte
 * anos sem ouvir a pergunta. O casal que gera também pode ter a surpresa. O começo do namoro é a causa; ter ou não ter
 * continua sendo de quem joga.
 */
function assuntoDoFilho(e: EstadoVida, c: Conteudo, namoro: Qualidade): void {
  const eu = e.entidades['eu']!;
  const amor = e.entidades['amor'];
  if (!amor || amor.vivo === false || eu.q['sem_filhos'] || eu.q['fila_adocao']) return;
  const dela = e.ano - (amor.nascimento ?? e.ano);
  const gera = amor.genero !== eu.genero;
  if (e.ano < SABER.comeco && gera && maisUmDaEpoca(e, c, amor, namoro)) return;
  if (eu.q['pai_mae']) return assuntoDoSegundo(e, c, amor, namoro, gera);
  if (e.idade < 18 || dela < 18 || e.idade > 44 || dela > 44) return;
  const conversa = gera ? 'filho' : 'filho_dos_dois';
  if (e.agenda.some((a) => a.evento === conversa || a.evento === 'gravidez_surpresa' || a.evento === 'o_bebe_chegou' || a.evento === 'adocao_chegou')) return;
  const sorteio = aleatorio(e.rng);
  if (gera && sorteio < CHANCE_DE_GRAVIDEZ_SURPRESA && c.porId.has('gravidez_surpresa')) {
    e.agenda.push({ evento: 'gravidez_surpresa', ano: e.ano, origem: namoro.causa, ator: 'amor' });
    return;
  }
  const ultima = e.vistos[`${conversa}#amor`]?.at(-1);
  if (e.idade < 22 || e.idade - namoro.idade < ANOS_ATE_O_ASSUNTO_DO_FILHO || (ultima !== undefined && e.idade - ultima < 4)) return;
  if (sorteio < CHANCE_DE_GRAVIDEZ_SURPRESA + CHANCE_DO_ASSUNTO_DO_FILHO && c.porId.has(conversa)) e.agenda.push({ evento: conversa, ano: e.ano, origem: namoro.causa, ator: 'amor' });
}

/**
 * Depois do primeiro filho (I-316): a regra parava ali, e a conversa sobre mais um dependia de ganhar a vez no ano. Ela
 * chega a todo casal, com o caçula crescido, e o descuido continua possível até a família se dar por completa.
 */
function assuntoDoSegundo(e: EstadoVida, c: Conteudo, amor: Entidade, namoro: Qualidade, gera: boolean): void {
  const eu = e.entidades['eu']!;
  const dela = e.ano - (amor.nascimento ?? e.ano);
  if (!gera || eu.q['familia_completa'] || (eu.n['filhos'] ?? 0) > 3 || e.idade < 18 || dela < 18 || e.idade > 44 || dela > 44) return;
  if (e.agenda.some((a) => ['mais_um_filho', 'gravidez_surpresa', 'o_bebe_chegou', 'mais_um_a_caminho'].includes(a.evento))) return;
  const cacula = Math.max(0, ...Object.values(e.entidades).filter((x) => ehFilho(x.id)).map((x) => x.nascimento ?? 0));
  if (e.ano - cacula < ANOS_ATE_O_ASSUNTO_DO_FILHO) return;
  const sorteio = aleatorio(e.rng);
  const agendar = (evento: string): void => void e.agenda.push({ evento, ano: e.ano, origem: namoro.causa, ator: 'amor' });
  if (sorteio < CHANCE_DE_OUTRA_SURPRESA && c.porId.has('gravidez_surpresa')) return agendar('gravidez_surpresa');
  const ultima = e.vistos['mais_um_filho#amor']?.at(-1);
  if (e.idade < 24 || (ultima !== undefined && e.idade - ultima < 5)) return;
  if (sorteio < CHANCE_DE_OUTRA_SURPRESA + CHANCE_DO_ASSUNTO_DO_FILHO && c.porId.has('mais_um_filho')) agendar('mais_um_filho');
}

/** Antes da pílula, a criança vinha sem perguntar: a chance do ano é a da época (cloto.ts), até a família se dar por completa. */
function maisUmDaEpoca(e: EstadoVida, c: Conteudo, amor: Entidade, namoro: Qualidade): boolean {
  const eu = e.entidades['eu']!;
  const mulher = amor.genero === 'f' ? e.ano - (amor.nascimento ?? e.ano) : e.idade;
  if (e.idade < 18 || e.ano - (amor.nascimento ?? e.ano) < 18 || mulher > 43 || e.idade - namoro.idade < 1) return false;
  if (eu.q['familia_completa'] || (eu.n['filhos'] ?? 0) >= MAX_FILHOS || !c.porId.has('mais_um_a_caminho')) return false;
  if (e.agenda.some((a) => a.evento === 'mais_um_a_caminho' || a.evento === 'gravidez_surpresa' || a.evento === 'o_bebe_chegou')) return true;
  if (e.idade - (e.vistos['mais_um_a_caminho#amor']?.at(-1) ?? -9) < 2 || aleatorio(e.rng) >= maisUmACaminho(e.ano)) return false;
  e.agenda.push({ evento: 'mais_um_a_caminho', ano: e.ano, origem: namoro.causa, ator: 'amor' });
  return true;
}

/** O casamento também esfria: a conversa séria vem do que há entre vocês, com o casamento de causa (I-540). */
function casamentoEmCrise(e: EstadoVida, c: Conteudo, casado: Qualidade, amor: Entidade): void {
  if (e.idade < 28 || e.idade > 70 || e.idade - casado.idade < 4 || amor.q['doente'] || e.vistos['separacao#amor'] || !c.porId.has('separacao') || e.agenda.some((a) => a.evento === 'separacao')) return;
  if (aleatorio(e.rng) < chanceDeCriseNoCasamento(amor.n['vinculo'] ?? 60, amor.n['magoa'] ?? 0)) e.agenda.push({ evento: 'separacao', ano: e.ano, origem: casado.causa, ator: 'amor' });
}

/** O outro caminho do namoro: quem gosta de você há dois anos ou mais pergunta se vocês vão casar, uma vez (I-540). */
function querCasar(e: EstadoVida, c: Conteudo, namoro: Qualidade, amor: Entidade): boolean {
  if (!c.porId.has('amor_quer_casar') || e.idade < 21 || e.idade > 75 || e.ano - (amor.nascimento ?? e.ano) < 20 || amor.q['quer_casar'] || amor.q['rompido']) return false;
  if (e.agenda.some((a) => a.evento === 'amor_quer_casar')) return true;
  if (e.idade - namoro.idade < 2 || (e.vistos['amor_quer_casar#amor']?.at(-1) ?? -1) >= namoro.idade) return false;
  if (aleatorio(e.rng) >= chanceDeQuererCasar(e.idade) * Math.min(1.3, (amor.n['vinculo'] ?? 60) / 60)) return false;
  e.agenda.push({ evento: 'amor_quer_casar', ano: e.ano, origem: namoro.causa, ator: 'amor' });
  return true;
}

/**
 * O namoro que não virou casamento esfria: a chance cresce na juventude e com o vínculo baixo, e a regra agenda o
 * storylet "namoro_esfriou" com o começo do namoro como causa. O fim é escolha de quem joga (terminar, salvar, deixar
 * morrer), e quem foi embora vira ex.
 */
function namoroEsfria(e: EstadoVida, c: Conteudo, namoro: Qualidade): void {
  const eu = e.entidades['eu']!;
  const amor = e.entidades['amor'];
  if (!amor || amor.vivo === false) return;
  if ((eu.q['casado']?.v ?? 0) > 0) return casamentoEmCrise(e, c, eu.q['casado']!, amor);
  if (e.idade - namoro.idade < 1) return;
  if (querCasar(e, c, namoro, amor)) return;
  if (!c.porId.has('namoro_esfriou') || e.agenda.some((a) => a.evento === 'namoro_esfriou')) return;
  const chance = chanceDoNamoroEsfriar(e.idade) * Math.max(0.3, 1.4 - (amor.n['vinculo'] ?? 60) / 100);
  if (aleatorio(e.rng) < chance) e.agenda.push({ evento: 'namoro_esfriou', ano: e.ano, origem: namoro.causa, ator: 'amor' });
}

/**
 * Cada personagem pode tomar uma iniciativa no ano: a regra dele sorteia um
 * storylet entre os possíveis (pela saliência) e decide se age, com chance
 * que cresce com a tensão do storylet e com a afinidade do traço (o generoso
 * ajuda mais, o brigão briga mais). Tensão 3 ou mais: age com certeza. As
 * iniciativas sem escolha acontecem já (causa "npc"); as com escolha voltam
 * como candidatas para o diretor, que dá o toque ao jogador.
 */
/** A mãe e o pai não dizem a mesma frase à mesma vizinha no mesmo ano: a iniciativa sem escolha que outra pessoa acabou de ter espera três anos. */
function contadaHaPouco(e: EstadoVida, id: string): boolean {
  for (let i = e.historico.length - 1; i >= 0 && e.ano - e.historico[i]!.ano < 3; i--) if (e.historico[i]!.ref === id) return true;
  return false;
}

export function personagensAgem(e: EstadoVida, c: Conteudo, memoria: MemoriaJogador | undefined): Candidato[] {
  const comEscolha: Candidato[] = [];
  const sorteio = raiz(e.rng);
  // O que vale para todos (a idade de quem joga, o lugar, o ano) se confere uma vez por lista, e de novo só depois que
  // alguém age e muda a vida.
  const naHoraDe = new Map<Storylet[], Storylet[]>();
  for (const papel of PAPEIS_QUE_AGEM) {
    const lista = c.npcPorPapel.get(papelBase(papel));
    const en = e.entidades[papel];
    if (!lista || !en || !e.vivo) continue;
    const vivo = en.vivo !== false;
    let agora = naHoraDe.get(lista);
    if (!agora) naHoraDe.set(lista, (agora = lista.filter((s) => naHora(s, e))));
    const cabem = agora;
    const elegiveis = comEstadoParado(e, () => cabem.filter((s) => cabeCom(s, e, papel) && (s.escolhas || !contadaHaPouco(e, s.id))));
    if (elegiveis.length === 0) continue;
    e.rng = ramo(sorteio, papel);
    // A chance de agir vem do storylet mais tenso e do traço; a saliência só é calculada se alguém age.
    const traco = c.tracos.get(en.t['traco'] ?? '');
    const visao = vivo ? visaoDe(e, papel, en) : '';
    let chance = 0;
    for (const s of elegiveis) {
      const tensao = s.tensao ?? 1;
      const afinidade = s.afinidade ? (traco?.[s.afinidade] ?? 1) * humorDaIniciativa(en, s.afinidade, visao) : 1;
      chance = Math.max(chance, tensao >= 3 ? 1 : Math.min(1, ATIVIDADE_PERSONAGEM * tensao * afinidade));
    }
    if (aleatorio(e.rng) >= chance) continue;
    const pesos = elegiveis.map((s) => saliencia(s, e, papel, memoria) * (s.afinidade ? (traco?.[s.afinidade] ?? 1) * humorDaIniciativa(en, s.afinidade, visao) : 1));
    const i = sortearIndice(e.rng, pesos);
    if (i < 0) continue;
    const s = elegiveis[i]!;
    const escolhido: Candidato = { s, ator: papel, causa: 'npc', causas: causasDe(s.condicoes, e, papel), saliencia: pesos[i]!, urgente: (s.tensao ?? 1) >= 2 };
    if (s.escolhas) comEscolha.push(escolhido);
    else {
      aplicarStorylet(e, c, s, papel, 'npc', { causas: escolhido.causas });
      naHoraDe.clear();
    }
  }
  return comEscolha;
}

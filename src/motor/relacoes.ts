/**
 * As relações de quem joga com cada pessoa da vida. O estado guarda, por pessoa, o vínculo (o afeto), a confiança,
 * a mágoa e os anos sem contato. O resto sai do estado e do livro-razão, sem estado novo:
 * - o gosto (o que a pessoa ama), tirado do nome e do nascimento: o presente certo e o programa junto;
 * - o humor do ano (fúria, mágoa, abatimento, saudade, alegria, paz, distância);
 * - as lembranças: a melhor e a pior coisa que quem joga fez com a pessoa, para o texto lembrar ("de quando você…");
 * - o que a pessoa acha de quem joga (a visão): o que ela viu você fazer com ela e com os seus filhos, os anos longe e
 *   as faltas, o que todo mundo sabe (a formatura, a fama, a fortuna, o cargo, a condenação) e o que só quem está perto
 *   sabe (o nome sujo, a aposta). Cada opinião aponta a entrada que mais pesou: o porquê.
 * As regras do ano (familia.ts) fazem a mágoa passar no ritmo do perdão do traço, a confiança voltar devagar, o
 * tempo longe esfriar o vínculo, anotam a falta e cuidam das vontades; um storylet com a pessoa é contato
 * (storylets.ts). Este módulo só lê.
 */
import { classeNoPais, patrimonioTotal, quemE } from './campos.ts';
import { ehFilho, ehIrmao, GOSTOS, papelBase, VISOES_RUINS, type Gosto, type Humor, type Visao } from './constantes.ts';
import { IDADE_DA_CASA } from './regras.ts';
import type { Entidade, Entrada, EstadoVida, Ocupacao } from './tipos.ts';

// ---- quem era quem (a identidade de pessoas)

/** As ocupações de cada papel, montadas uma vez por lista (a lista só cresce; a cópia da vida monta de novo). */
const POR_PAPEL = new WeakMap<Ocupacao[], { n: number; mapa: Map<string, Ocupacao[]> }>();
function ocupacoesDe(e: EstadoVida, papel: string): Ocupacao[] | undefined {
  const lista = e.ocupacoes;
  if (!lista) return undefined;
  let idx = POR_PAPEL.get(lista);
  if (!idx || idx.n !== lista.length) {
    const mapa = new Map<string, Ocupacao[]>();
    for (const o of lista) {
      const l = mapa.get(o.papel);
      if (l) l.push(o);
      else mapa.set(o.papel, [o]);
    }
    idx = { n: lista.length, mapa };
    POR_PAPEL.set(lista, idx);
  }
  return idx.mapa.get(papel);
}

/**
 * Quem ocupava o papel naquela entrada: a chave da pessoa ("#3"); o próprio papel, quando ninguém registrou quem era
 * (o save de antes da identidade); null, com o papel vago.
 */
export function quemOcupava(e: EstadoVida, papel: string, entrada: number): string | null {
  const lista = ocupacoesDe(e, papel);
  if (!lista) return papel;
  let melhor: Ocupacao | undefined;
  for (const o of lista) if (o.desde <= entrada && (!melhor || o.desde >= melhor.desde)) melhor = o;
  if (!melhor) return papel;
  return melhor.pessoa === 0 ? null : `#${melhor.pessoa}`;
}

/** A chave da pessoa na memória: o número dela, quando ocupou o papel registrado; senão, o papel. */
export function chaveDaPessoa(e: EstadoVida, id: string, en: Entidade): string {
  return en.pessoa !== undefined && ocupacoesDe(e, id)?.some((o) => o.pessoa === en.pessoa) ? `#${en.pessoa}` : id;
}

/** Os papéis que a pessoa ocupou e quando ([de, ate)): o amor de antes que hoje é ex tem os dois. */
function intervalosDe(e: EstadoVida, pessoa: number): { papel: string; de: number; ate: number }[] {
  const saida: { papel: string; de: number; ate: number }[] = [];
  for (const o of e.ocupacoes ?? []) {
    if (o.pessoa !== pessoa) continue;
    let ate = Infinity;
    for (const x of ocupacoesDe(e, o.papel) ?? []) if (x.desde > o.desde && x.desde < ate) ate = x.desde;
    saida.push({ papel: o.papel, de: o.desde, ate });
  }
  return saida;
}

/**
 * A mudança de quem joga de lugar nos papéis de um save antigo (`pessoas.ts › moverPessoa` sem número) refaz quem era
 * quem no passado: as somas guardadas antes disso não valem mais.
 */
let refeitas = 0;
export function quemEraQuemMudou(): void {
  refeitas++;
}

/** Quem tem relação com quem joga: as pessoas da vida (o bicho tem vínculo, não mágoa nem confiança). */
export function temRelacao(id: string, en: Entidade | undefined): en is Entidade {
  return en !== undefined && en.tipo === 'pessoa' && id !== 'eu';
}

/** O gosto da pessoa, sempre o mesmo para ela (o nome, o nascimento e o gênero dão a semente; não gasta sorteio). */
export function gostoDe(en: Entidade): Gosto {
  let h = 2166136261;
  for (const ch of `${en.nome}|${en.nascimento ?? 0}|${en.genero ?? ''}`) {
    h ^= ch.codePointAt(0)!;
    h = Math.imul(h, 16777619);
  }
  return GOSTOS[(h >>> 0) % GOSTOS.length]!;
}

const tem = (en: Entidade, q: string): boolean => (en.q[q]?.v ?? 0) > 0;

/** Quem joga ainda mora com os pais: a criança, quem escolheu ficar e quem ainda não saiu (até os trinta). */
export function moraComOsPais(e: EstadoVida): boolean {
  const eu = e.entidades['eu']!;
  return e.idade < 18 || tem(eu, 'mora_com_pais') || (e.idade <= IDADE_DA_CASA.fim && !tem(eu, 'independente') && !tem(eu, 'casado') && !tem(eu, 'casa_propria'));
}

/**
 * Quem mora na sua casa: a avó da infância, enquanto você também mora lá, e quem você levou para morar com você depois
 * de adulto (`mora_junto`, que as cenas de cuidar dos pais dão).
 */
export function moraJunto(e: EstadoVida, en: Entidade): boolean {
  const q = en.q['mora_junto'];
  return Boolean(q && q.v > 0) && (q!.idade >= 18 || moraComOsPais(e));
}

/** Quem convive com quem joga no dia a dia: o ano não conta como ano sem contato. */
export function convivem(e: EstadoVida, id: string, en: Entidade): boolean {
  const eu = e.entidades['eu']!;
  if (id === 'amor') return tem(eu, 'namoro') || tem(eu, 'casado');
  // O filho mora em casa até os 24, se não casou nem foi para longe (I-508): a filha de 21 que jantava com você "não aparecia há anos".
  if (ehFilho(id)) { const anos = e.ano - (en.nascimento ?? e.ano); return anos < 18 || (anos < 24 && !tem(en, 'mora_longe') && !tem(en, 'casado') && !tem(en, 'ausente') && !tem(en, 'rompido')); }
  // Quem mora com você, e quem você visita toda semana (`por_perto`: a cuidadora com almoço de domingo, a casa ao lado), não fica anos sem se falar.
  if (moraJunto(e, en) || (tem(en, 'por_perto') && !tem(en, 'mora_longe'))) return true;
  if (id === 'mae' || id === 'pai') return !tem(en, 'ausente') && !tem(en, 'mora_longe') && moraComOsPais(e);
  // O neto que mora com os pais vê a avó da mesma cidade no almoço de domingo.
  if (id === 'avo') return e.idade < 18 && !tem(en, 'mora_longe');
  if (id === 'amigo') return e.idade < 18;
  // O colega e o chefe são de todo dia: só existem enquanto quem joga trabalha com eles.
  if (id === 'colega' || id === 'chefe' || id === 'aprendiz' || id === 'gestor') return true;
  // Os irmãos dividem a casa enquanto quem joga mora com os pais e o irmão ainda não saiu de casa.
  if (ehIrmao(id)) return moraComOsPais(e) && e.ano - (en.nascimento ?? e.ano) < 24 && !tem(en, 'mora_longe') && !tem(en, 'casado');
  return false;
}

/** Como a pessoa está com quem joga agora. */
export function humorDe(e: EstadoVida, id: string, en: Entidade): Humor | '' {
  if (!temRelacao(id, en) || en.vivo === false) return '';
  const magoa = en.n['magoa'] ?? 0;
  const vinculo = en.n['vinculo'] ?? 50;
  if (magoa >= 45) return 'furia';
  if (magoa >= 25) return 'magoa';
  if (tem(en, 'doente')) return 'abatimento';
  if ((en.n['sem_contato'] ?? 0) >= 3 && vinculo >= 40 && !convivem(e, id, en)) return 'saudade';
  if (vinculo >= 72) return 'alegria';
  if (vinculo < 30) return 'distancia';
  return 'paz';
}

export interface Lembranca {
  entrada: number;
  idade: number;
  /** O que quem joga fez, no passado, sem sujeito ("emprestou dinheiro para Pedro"). */
  texto: string;
  peso: number;
}

/** A entrada em que a pessoa chegou (nasceu, começou o namoro): o vínculo inicial não é algo que quem joga fez com ela. */
const CHEGADA = new Set(['nascimento', 'saida']);
function chegouNela(h: Entrada, id: string): boolean {
  return (h.mudancas ?? []).some((m) => m.r !== undefined && CHEGADA.has(m.r) && m.c.startsWith(`${id}.`));
}

/** O peso de uma entrada na relação: o afeto que ela deu, a mágoa que deixou (pesa mais) e a confiança. */
export function pesoNaRelacao(h: Entrada, id: string): number {
  if (chegouNela(h, id)) return 0;
  let p = 0;
  for (const m of h.mudancas ?? []) {
    // A pessoa que só trocou de papel (o amor que virou ex) leva os números dela: não é algo que quem joga fez.
    if (m.d === undefined || m.r === 'papel' || !m.c.startsWith(`${id}.`)) continue;
    if (m.c === `${id}.vinculo`) p += m.d;
    else if (m.c === `${id}.magoa`) p -= 1.2 * m.d;
    else if (m.c === `${id}.confianca`) p += 0.5 * m.d;
  }
  return p;
}

/** As faltas de quem joga que a regra anota (familia.ts): a pessoa lembra delas como coisa que você fez. */
export const OMISSOES: ReadonlySet<string> = new Set(['regra:nao_apareceu', 'regra:vontade_perdida']);
/**
 * O que a regra do empréstimo conta de quem joga com a pessoa (promissorias.ts): a parcela que atrasou, o calote e a
 * quitação (a última parcela, ou a de uma vez pela folha). Ela lembra como coisa que você fez, e pesa na opinião como o
 * resto (a mágoa, a confiança). E o segredo que chegou à pessoa pela boca de outra (segredos.ts): ela passa a saber o
 * que você fez.
 */
export const FEITOS_DA_REGRA: ReadonlySet<string> = new Set(['regra:parcela_atrasada', 'regra:calote', 'regra:divida_quitada', 'promissoria:quitar_promissoria', 'regra:soube_do_segredo']);
/** Pagar o que se deve não é dar: a parcela e a quitação não entram no "deu" de ninguém. */
const PAGAMENTO: ReadonlySet<string> = new Set(['parcela', 'quitacao']);

/**
 * Só o que quem joga escolheu, fez ou deixou de fazer vira lembrança: o resumo dessas entradas completa "você…" (o da
 * falta já vem com o sujeito, que sai).
 */
function feitoPorQuemJoga(h: Entrada): string | undefined {
  if (h.escolha?.resumo) return h.escolha.resumo;
  if (h.tipo === 'acao' && h.causa === 'acao' && h.resumo) return h.resumo;
  if (h.ref !== undefined && (OMISSOES.has(h.ref) || FEITOS_DA_REGRA.has(h.ref)) && h.resumo) return h.resumo.replace(/^você /, '');
  return undefined;
}

/** Mínimo para virar lembrança: o que mexeu pouco na relação a pessoa não guarda. */
const PESO_DA_LEMBRANCA = 3;
/** Quanto pesa na memória o que se faz por hábito (a ação da ficha), diante da escolha que se fez uma vez. */
const LEMBRANCA_DA_ROTINA = 0.6;
/** O que a família decidiu na primeira infância não é lembrança do que quem joga fez. */
const IDADE_DA_LEMBRANCA = 5;
/** Ninguém se lembra do que viveu antes disto: a filha de 3 anos "lembrava" do que aconteceu quando tinha 1. */
const PRIMEIRA_LEMBRANCA = 4;
/** O que esta pessoa não tem como lembrar: era bebê, ou (nos saves de antes) era criança numa cena de gente grande. */
function naoLembra(en: Entidade | undefined, h: Entrada): boolean {
  const anos = en?.nascimento === undefined ? Infinity : h.ano - en.nascimento;
  return anos < PRIMEIRA_LEMBRANCA || (anos < 18 && h.ref?.startsWith('demiurgo_') === true);
}

/** A melhor e a pior coisa que quem joga fez com a pessoa (a mais recente desempata). */
export function lembrancasDe(e: EstadoVida, id: string): { boa?: Lembranca; ruim?: Lembranca } {
  let boa: Lembranca | undefined;
  let ruim: Lembranca | undefined;
  for (const l of lembrancas(e, id)) {
    if (l.peso > 0 && (!boa || l.peso >= boa.peso)) boa = l;
    if (l.peso < 0 && (!ruim || l.peso <= ruim.peso)) ruim = l;
  }
  return { ...(boa ? { boa } : {}), ...(ruim ? { ruim } : {}) };
}

/** Tudo o que a pessoa guarda do que quem joga fez, na ordem da vida (peso acima de zero é coisa boa). */
function lembrancas(e: EstadoVida, id: string): Lembranca[] {
  const todas: Lembranca[] = [];
  // Só o que foi desta pessoa: o amor de hoje não lembra do amor de antes, e o ex lembra de quando era o amor.
  const en = e.entidades[id];
  const intervalos = en && chaveDaPessoa(e, id, en) !== id ? intervalosDe(e, en.pessoa!) : null;
  for (const h of e.historico) {
    const texto = feitoPorQuemJoga(h);
    if (!texto || h.idade < IDADE_DA_LEMBRANCA || naoLembra(en, h)) continue;
    let peso = 0;
    if (intervalos) {
      for (const x of intervalos) if (h.id >= x.de && h.id < x.ate) peso += pesoNaRelacao(h, x.papel);
    } else peso = pesoNaRelacao(h, id);
    // A visita de todo ano fica menos na memória do que o dia em que você fez uma coisa só.
    if (h.tipo === 'acao') peso *= LEMBRANCA_DA_ROTINA;
    if (Math.abs(peso) >= PESO_DA_LEMBRANCA) todas.push({ entrada: h.id, idade: h.idade, texto, peso });
  }
  return todas;
}

/** A enésima lembrança boa: da que mais pesou para a mais leve, sem contar duas vezes a mesma coisa; no fim da lista, volta à primeira. */
function boaDaVez(e: EstadoVida, id: string, vez: number): Lembranca | undefined {
  const boas = lembrancas(e, id).filter((l) => l.peso > 0).sort((a, b) => b.peso - a.peso || b.entrada - a.entrada);
  const distintas = boas.filter((l, i) => boas.findIndex((x) => x.texto === l.texto) === i);
  return distintas[vez % Math.max(1, distintas.length)];
}

const escapar = (s: string): string => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Como o texto chama a pessoa: o nome e o papel ("seu pai", "sua amiga Ana"), o mais longo primeiro. */
function nomesDe(id: string, en: Entidade): string[] {
  const papel = QUEM_PELO_PAPEL[id.replace(/\d+$/, '')];
  const ela = en.genero === 'f';
  const nomes = [en.nome];
  if (papel) nomes.push(ela ? papel[1] : papel[0]);
  // "sua amiga Ana", "seu irmão Pedro", "sua ex Carla"
  const comNome = quemE(id, en);
  if (!nomes.includes(comNome)) nomes.push(comNome);
  return nomes.sort((a, b) => b.length - a.length);
}

const QUEM_PELO_PAPEL: Record<string, readonly [string, string]> = {
  mae: ['seu pai', 'sua mãe'],
  pai: ['seu pai', 'sua mãe'],
  avo: ['seu avô', 'sua avó'],
  filho: ['seu filho', 'sua filha'],
};

/**
 * O que quem joga fez, contado do ponto de vista da pessoa: o nome e o papel dela viram pronome ("emprestou dinheiro
 * para Pedro" → "emprestou dinheiro para ele"; "cuidou de sua mãe doente" → "cuidou dela doente").
 */
export function semONome(texto: string, id: string, en: Entidade): string {
  const ela = en.genero === 'f';
  let t = semOParentesco(texto, id, en);
  for (const nome of nomesDe(id, en)) {
    const [de, com, so] = expressoesDe(nome);
    t = t.replace(de, ela ? 'dela' : 'dele').replace(com, ela ? 'com ela' : 'com ele').replace(so, ela ? 'ela' : 'ele');
  }
  // "Sua filha Ana" pode virar dois pronomes seguidos (o papel e o nome): fica um.
  return t.replace(/(?<!\p{L})(d?el[ae]) el[ae](?!\p{L})/gu, '$1');
}

const PARENTESCO: Record<string, string> = { mae: 'mãe', pai: 'pai' };
/** De quem é a mãe da frase: "a mãe de um aluno" e "a mãe chegar" numa cena com criança são de outra pessoa. */
const DE_OUTRA_PESSOA = /(?<!\p{L})(crianças?|menin[oa]s?|alun[oa]s?)(?!\p{L})/u;

/** O pai não lembra do "trabalho do pai", lembra do trabalho dele: o parentesco com artigo também vira pronome. */
function semOParentesco(texto: string, id: string, en: Entidade): string {
  const ela = en.genero === 'f';
  const quem = PARENTESCO[id] ?? (id === 'avo' ? (ela ? 'a?vó' : 'a?vô') : undefined);
  if (quem === undefined || DE_OUTRA_PESSOA.test(texto)) return texto;
  const n = `${quem}(?: ${escapar(en.nome)})?(?![\\p{L}])(?! d[aoe]s? )`;
  const p = ela ? 'ela' : 'ele';
  return texto
    .replace(new RegExp(`(?<![\\p{L}])d[oa] ${n}`, 'gu'), `d${p}`)
    .replace(new RegExp(`(?<![\\p{L}])(?:à|ao) ${n}`, 'gu'), `a ${p}`)
    .replace(new RegExp(`(?<![\\p{L}])[oa] ${n}`, 'gu'), p);
}

/** As expressões de cada nome, montadas uma vez ("de Pedro", "com o Pedro", "Pedro", sem pegar pedaço de palavra). */
const EXPRESSOES = new Map<string, readonly [RegExp, RegExp, RegExp]>();
function expressoesDe(nome: string): readonly [RegExp, RegExp, RegExp] {
  let r = EXPRESSOES.get(nome);
  if (!r) {
    const n = escapar(nome);
    const fora = '(?<![\\p{L}])';
    const fim = '(?![\\p{L}])';
    r = [new RegExp(`${fora}d[oae] ${n}${fim}`, 'gu'), new RegExp(`${fora}com [oa] ${n}${fim}`, 'gu'), new RegExp(`${fora}${n}${fim}`, 'gu')];
    EXPRESSOES.set(nome, r);
  }
  return r;
}

/**
 * "de quando você …, aos N": para o texto dizer que a pessoa lembra ("{ator:Ele|Ela} lembrou {ator.lembranca}"). Sem
 * lembrança forte, o que toda relação tem: a infância para a família, o começo para o amor e o amigo. `vez` pede a
 * lembrança seguinte (a segunda visita ao túmulo não conta a mesma história da primeira).
 */
export function deQuando(e: EstadoVida, id: string, en: Entidade, qual: 'boa' | 'ruim', vez = 0): string {
  if (!temRelacao(id, en)) return '';
  const l = vez && qual === 'boa' ? boaDaVez(e, id, vez) : lembrancasDe(e, id)[qual];
  if (l) return `de quando você ${semONome(l.texto, id, en)}, aos ${l.idade}`;
  if (qual === 'ruim') return 'das vezes em que você não apareceu';
  if (id === 'amor' || id === 'paixao') return 'do começo de vocês dois';
  if (id === 'amigo') return 'das besteiras que vocês faziam juntos';
  if (ehFilho(id)) return `de quando você ${en.genero === 'f' ? 'a' : 'o'} levava pela mão`;
  if (ehIrmao(id)) return 'das brigas pelo último pedaço do bolo';
  const ela = en.genero === 'f' ? 'ela' : 'ele';
  const daInfancia = [`das tardes em que ${ela} ia buscar você na escola`, `do jeito que ${ela} assoviava da porta para você entrar`, `da vez em que ${ela} remendou o seu uniforme na véspera da prova`, `do dia em que ${ela} ensinou você a boiar, com a mão nas suas costas, e tirou a mão sem avisar`];
  return daInfancia[((en.pessoa ?? 0) + vez) % daInfancia.length]!;
}

// ---- o que a pessoa acha de quem joga

/** O que é antigo pesa menos na opinião, mas não some: metade do peso a cada tantos anos. */
const MEIA_VIDA = 12;

export type Eixo = 'afeto' | 'ferida' | 'palavraBem' | 'palavraMal' | 'deu' | 'pediu' | 'faltou' | 'filhosBem' | 'filhosMal';
const EIXOS: readonly Eixo[] = ['afeto', 'ferida', 'palavraBem', 'palavraMal', 'deu', 'pediu', 'faltou', 'filhosBem', 'filhosMal'];

/**
 * O que a pessoa viu quem joga fazer com ela, somado do livro. Cada parcela entra multiplicada por 2^(idade/MEIA_VIDA)
 * (a idade de quem joga na entrada): na leitura, 2^(-agora/MEIA_VIDA) dá o peso de hoje, e a soma anda com o livro.
 */
interface Visto {
  soma: Record<Eixo, number>;
  /** A entrada que mais pesou em cada eixo: o porquê da opinião. */
  porque: Partial<Record<Eixo, { entrada: number; peso: number }>>;
}

/** Gastar com a pessoa a partir disto (em reais de hoje) é generosidade que ela nota. */
const GASTO_QUE_CONTA = 500;
/** Como quem joga trata os filhos: o amor e os avós veem. */
const OS_FILHOS = '#filhos';
const CAMPOS_DA_RELACAO = new Set(['vinculo', 'magoa', 'confianca', 'dinheiro']);

function vistoDe(mapa: Map<string, Visto>, id: string): Visto {
  let v = mapa.get(id);
  if (!v) {
    v = { soma: Object.fromEntries(EIXOS.map((x) => [x, 0])) as Record<Eixo, number>, porque: {} };
    mapa.set(id, v);
  }
  return v;
}

function anotar(v: Visto, eixo: Eixo, entrada: number, peso: number): void {
  v.soma[eixo] += peso;
  const p = v.porque[eixo];
  if (!p || peso >= p.peso) v.porque[eixo] = { entrada, peso };
}

function somarEntrada(e: EstadoVida, mapa: Map<string, Visto>, h: Entrada): void {
  if (h.idade < IDADE_DA_LEMBRANCA || feitoPorQuemJoga(h) === undefined) return;
  const w = 2 ** (h.idade / MEIA_VIDA);
  let meuDinheiro = 0;
  const porPessoa = new Map<string, Record<string, number>>();
  const chegaram = new Set<string>();
  for (const m of h.mudancas ?? []) {
    if (m.d === undefined || m.r === 'papel') continue;
    const ponto = m.c.indexOf('.');
    const ent = m.c.slice(0, ponto);
    const campo = m.c.slice(ponto + 1);
    if (campo === 'dinheiro' && m.r !== undefined && PAGAMENTO.has(m.r)) continue;
    if (m.r !== undefined && CHEGADA.has(m.r)) chegaram.add(ent);
    if (ent === 'eu') {
      if (campo === 'dinheiro') meuDinheiro += m.d;
      continue;
    }
    if (!CAMPOS_DA_RELACAO.has(campo)) continue;
    const x = porPessoa.get(ent) ?? { vinculo: 0, magoa: 0, confianca: 0, dinheiro: 0 };
    x[campo]! += m.d;
    porPessoa.set(ent, x);
  }
  // A falta só conta como falta (o sumiço): a mágoa dela não faz de ninguém cabeça-quente, e a vontade que passou da
  // idade fica na lembrança, não na opinião.
  if (h.ref !== undefined && OMISSOES.has(h.ref)) {
    if (h.ref === 'regra:nao_apareceu' && h.ator) {
      const quem = quemOcupava(e, h.ator, h.id);
      if (quem) anotar(vistoDe(mapa, quem), 'faltou', h.id, w);
    }
    return;
  }
  for (const [id, x] of porPessoa) {
    if (chegaram.has(id)) continue;
    // A soma é da pessoa que ocupava o papel naquela entrada, não do papel.
    const quem = quemOcupava(e, id, h.id);
    if (!quem) continue;
    const v = vistoDe(mapa, quem);
    const vinculo = x['vinculo']!;
    const magoa = x['magoa']!;
    const confianca = x['confianca']!;
    const dinheiro = x['dinheiro']!;
    if (vinculo > 0) anotar(v, 'afeto', h.id, w * vinculo);
    if (magoa > 0) anotar(v, 'ferida', h.id, w * Math.min(2, magoa / 8));
    if (confianca > 0) anotar(v, 'palavraBem', h.id, w * confianca);
    if (confianca < 0) anotar(v, 'palavraMal', h.id, -w * confianca);
    // Deu: passou dinheiro para a pessoa, ou gastou de verdade com ela (o presente, a viagem).
    if (meuDinheiro < 0 && (dinheiro > 0 || (id === h.ator && vinculo > 0 && meuDinheiro <= -GASTO_QUE_CONTA))) anotar(v, 'deu', h.id, w);
    if (dinheiro < 0 && meuDinheiro > 0) anotar(v, 'pediu', h.id, w);
    if (ehFilho(id)) {
      const f = vistoDe(mapa, OS_FILHOS);
      if (vinculo > 0) anotar(f, 'filhosBem', h.id, w * vinculo);
      if (vinculo < 0 || magoa > 0) anotar(f, 'filhosMal', h.id, w * (Math.max(0, -vinculo) + Math.max(0, magoa) / 2));
    }
  }
}

/**
 * As somas do livro inteiro, guardadas pela última entrada somada. O livro só cresce e a entrada lançada não muda
 * (livro.ts › copiarVida): a soma de uma entrada vale para toda cópia da vida que a tem, e a próxima parte dela.
 */
const SOMAS = new WeakMap<Entrada, { mapa: Map<string, Visto>; refeitas: number }>();

function copiar(m: Map<string, Visto>): Map<string, Visto> {
  return new Map([...m].map(([k, v]) => [k, { soma: { ...v.soma }, porque: { ...v.porque } }]));
}

function vistos(e: EstadoVida): Map<string, Visto> {
  const h = e.historico;
  const ultima = h[h.length - 1];
  if (!ultima) return new Map();
  const valida = (x: { refeitas: number } | undefined): boolean => x !== undefined && x.refeitas === refeitas;
  const pronta = SOMAS.get(ultima);
  if (valida(pronta)) return pronta!.mapa;
  let i = h.length - 2;
  while (i >= 0 && !valida(SOMAS.get(h[i]!))) i--;
  const mapa = i >= 0 ? copiar(SOMAS.get(h[i]!)!.mapa) : new Map<string, Visto>();
  for (let j = i + 1; j < h.length; j++) somarEntrada(e, mapa, h[j]!);
  SOMAS.set(ultima, { mapa, refeitas });
  return mapa;
}

/** O que a pessoa viu quem joga fazer com ela, em pesos de hoje, e a entrada que mais pesou em cada eixo (decisao.ts lê). */
export interface Historia {
  soma: Record<Eixo, number>;
  porque: Partial<Record<Eixo, number>>;
}

export function historiaCom(e: EstadoVida, id: string, en: Entidade): Historia {
  const agora = 2 ** (-e.idade / MEIA_VIDA);
  const v = vistos(e).get(chaveDaPessoa(e, id, en));
  const soma = Object.fromEntries(EIXOS.map((x) => [x, (v?.soma[x] ?? 0) * agora])) as Record<Eixo, number>;
  const porque: Partial<Record<Eixo, number>> = {};
  for (const x of EIXOS) {
    const p = v?.porque[x];
    if (p) porque[x] = p.entrada;
  }
  return { soma, porque };
}

export interface Opiniao {
  visao: Visao;
  peso: number;
  /** A entrada que mais pesou (o porquê); sem ela, o porquê é o tempo longe. */
  entrada?: number;
}

/** O que a pessoa acha de quem joga, no gênero de quem joga ("acha você generosa"). */
export const ROTULO_DA_VISAO: Record<Visao, { m: string; f: string }> = {
  orgulho: { m: 'um orgulho', f: 'um orgulho' },
  presente: { m: 'presente', f: 'presente' },
  carinhoso: { m: 'carinhoso', f: 'carinhosa' },
  de_palavra: { m: 'de palavra', f: 'de palavra' },
  generoso: { m: 'generoso', f: 'generosa' },
  cuida_dos_filhos: { m: 'um pai presente', f: 'uma mãe presente' },
  sumido: { m: 'sumido', f: 'sumida' },
  metido: { m: 'metido', f: 'metida' },
  interesseiro: { m: 'interesseiro', f: 'interesseira' },
  cabeca_quente: { m: 'cabeça-quente', f: 'cabeça-quente' },
  sem_palavra: { m: 'sem palavra', f: 'sem palavra' },
  longe_dos_filhos: { m: 'um pai ausente', f: 'uma mãe ausente' },
  casado_com_o_trabalho: { m: 'casado com o trabalho', f: 'casada com o trabalho' },
  perdido: { m: 'perdido', f: 'perdida' },
};

const RUINS: ReadonlySet<string> = new Set(VISOES_RUINS);
/** O que machuca pesa mais na opinião do que o que agrada. */
const PESO_DO_QUE_DOI = 1.15;

/**
 * O que a pessoa acha de quem joga: as duas opiniões mais fortes, com o porquê. Vem do que ela viu (o livro), do que
 * todo mundo sabe e do que só quem está perto sabe. Sem história bastante, a pessoa ainda não tem opinião.
 */
export function visoesDe(e: EstadoVida, id: string, en: Entidade): Opiniao[] {
  // Quem morreu não forma opinião sobre o que veio depois (a lembrança fica).
  if (!temRelacao(id, en) || en.vivo === false) return [];
  const eu = e.entidades['eu']!;
  const papel = papelBase(id);
  const familia = papel === 'mae' || papel === 'pai' || papel === 'avo';
  const agora = 2 ** (-e.idade / MEIA_VIDA);
  const somas = vistos(e);
  const v = somas.get(chaveDaPessoa(e, id, en));
  const s = (eixo: Eixo): number => (v?.soma[eixo] ?? 0) * agora;
  const por = (eixo: Eixo): number | undefined => v?.porque[eixo]?.entrada;
  const opinioes: Opiniao[] = [];
  const dar = (visao: Visao, peso: number, entrada?: number | null): void => {
    opinioes.push({ visao, peso: RUINS.has(visao) ? peso * PESO_DO_QUE_DOI : peso, ...(entrada !== undefined && entrada !== null ? { entrada } : {}) });
  };
  const causa = (...marcas: string[]): number | null | undefined => marcas.map((m) => eu.q[m]).find((q) => (q?.v ?? 0) > 0)?.causa;

  // O que todo mundo sabe, e o que só quem está perto sabe.
  const perto = convivem(e, id, en) || (en.n['vinculo'] ?? 0) >= 55 || papel === 'amor';
  const classe = classeNoPais(e, patrimonioTotal(e));
  const subiu = classe >= 5 && classe > (eu.n['classe_origem'] ?? 2);
  const famoso = (eu.n['fama'] ?? 0) >= 50;
  const escandalo = tem(eu, 'condenado') || tem(eu, 'corrupto');
  const encrenca = escandalo ? 3 : perto && (tem(eu, 'nome_sujo') || tem(eu, 'apostador')) ? 2.5 : 0;

  const longe = en.n['sem_contato'] ?? 0;
  const faltou = s('faltou');
  const sumico = (longe >= 3 ? longe - 1 : 0) + 2.5 * faltou;
  // O ex não espera você por perto: a distância é o normal de quem se separou.
  if (sumico >= 2 && papel !== 'ex') dar((familia || papel === 'amigo') && (subiu || famoso) ? 'metido' : 'sumido', sumico, por('faltou'));
  const pediu = s('pediu');
  const deu = s('deu');
  // Pediu e não deu nada, nem afeto: "só aparece por dinheiro".
  if (pediu >= 0.9 && deu < 0.3 && s('afeto') < 10) dar('interesseiro', 1.5 + pediu, por('pediu'));
  const ferida = s('ferida');
  if (ferida >= 2.5) dar('cabeca_quente', ferida, por('ferida'));
  const palavra = s('palavraBem') - s('palavraMal');
  if (palavra <= -7) dar('sem_palavra', 1 - palavra / 5, por('palavraMal'));
  else if (palavra >= 10) dar('de_palavra', palavra / 5, por('palavraBem'));
  if ((eu.n['filhos'] ?? 0) > 0 && (familia || papel === 'amor')) {
    const f = somas.get(OS_FILHOS);
    const bem = (f?.soma.filhosBem ?? 0) * agora;
    const mal = (f?.soma.filhosMal ?? 0) * agora;
    if (mal - bem >= 4) dar('longe_dos_filhos', 2.5 + (mal - bem) / 6, f?.porque.filhosMal?.entrada);
    else if (bem >= 8 && mal < bem / 2) dar('cuida_dos_filhos', 1.5 + bem / 10, f?.porque.filhosBem?.entrada);
  }
  const afeto = s('afeto');
  if (papel === 'amor' || papel === 'filho') {
    if (tem(eu, 'workaholic')) dar('casado_com_o_trabalho', 3, causa('workaholic'));
    else if ((eu.n['nivel'] ?? 0) >= 3 && afeto < 5) dar('casado_com_o_trabalho', 2);
  }
  if (encrenca > 0) dar('perdido', encrenca, causa('condenado', 'corrupto', 'nome_sujo', 'apostador'));
  if (familia && ferida < 2 && faltou < 1 && encrenca === 0) {
    const feitos = (tem(eu, 'formado') ? 1.5 : 0) + ((eu.n['nivel'] ?? 0) >= 3 ? 1 : 0) + ((eu.n['fama'] ?? 0) >= 40 ? 1 : 0) + (subiu ? 1 : 0) + (eu.t['cargo'] ? 1 : 0);
    if (feitos >= 1.5) dar('orgulho', feitos + afeto / 20, causa('formado'));
  }
  if (deu >= 0.9) dar('generoso', 1.5 + deu, por('deu'));
  if (afeto >= 15 && longe < 3) dar('carinhoso', afeto / 7, por('afeto'));
  else if (afeto >= 6 && faltou < 0.5 && longe <= 1) dar('presente', 1.5 + afeto / 15, por('afeto'));
  return opinioes.sort((a, b) => b.peso - a.peso).slice(0, 2);
}

/** A opinião mais forte (o caminho `ator.visao` das condições e do texto); '' enquanto a pessoa não tem opinião. */
export function visaoDe(e: EstadoVida, id: string, en: Entidade): Visao | '' {
  return visoesDe(e, id, en)[0]?.visao ?? '';
}

/** A entrada do livro com esse id (as recentes, que são as mais citadas, primeiro). */
function entradaDe(e: EstadoVida, id: number): Entrada | undefined {
  for (let i = e.historico.length - 1; i >= 0; i--) if (e.historico[i]!.id === id) return e.historico[i];
  return undefined;
}

/** Uma entrada do livro do ponto de vista da pessoa ("você pagou o conserto do carro dela, aos 31"); '' sem frase. */
export function fraseDaEntrada(e: EstadoVida, id: string, en: Entidade, entrada: number): string {
  const h = entradaDe(e, entrada);
  if (!h) return '';
  // Como na linha do tempo: o que quem joga fez, e o que uma regra contou dele (o nome que sujou), vêm sem sujeito.
  const feito = feitoPorQuemJoga(h) ?? (h.tipo === 'acao' || h.tipo === 'dinheiro' || h.tipo === 'regra' ? h.resumo : undefined);
  if (feito) return `você ${semONome(feito, id, en)}, aos ${h.idade}`;
  // O que todo mundo soube (a formatura, a condenação) vem com o sujeito.
  if (h.resumo) return `${semONome(h.resumo, id, en)}, aos ${h.idade}`;
  return '';
}

/** O porquê da opinião, do ponto de vista da pessoa ("você pagou o conserto do carro dela, aos 31"). */
export function porqueDe(e: EstadoVida, id: string, en: Entidade, o: Opiniao): string {
  const frase = o.entrada === undefined ? '' : fraseDaEntrada(e, id, en, o.entrada);
  if (frase) return frase;
  const longe = en.n['sem_contato'] ?? 0;
  if ((o.visao === 'sumido' || o.visao === 'metido') && longe >= 2) return `faz ${longe} anos que vocês não conversam de verdade`;
  return '';
}

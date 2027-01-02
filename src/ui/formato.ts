import { IDADE_DO_NOTICIARIO } from '../motor/regras.ts';
import { ehDourada } from '../motor/virada.ts';
import { ehMarcoDoMundo } from '../motor/lugar.ts';
import { ATIVOS, FILHOS } from '../motor/constantes.ts';
import type { Conteudo } from '../motor/conteudo.ts';
import type { Parentesco } from '../motor/herdeiro.ts';
import type { Atributo } from '../motor/esquema.ts';
import { formatarDinheiro } from '../motor/texto.ts';
import type { Entrada, EstadoVida } from '../motor/tipos.ts';

/** O APK do app Android: o CI publica um novo a cada atualização da main, sempre neste link. */
export const LINK_APK = 'https://github.com/Lhordriyon/Calculadora-Viva/releases/download/android/Trajetoria.apk';

/** Dentro do app Android o jogo roda em https://localhost (no navegador, no endereço do GitHub Pages). */
export const NO_APP = typeof location !== 'undefined' && location.protocol === 'https:' && location.hostname === 'localhost';

export const NOMES: Record<Atributo, string> = {
  saude: 'Saúde',
  felicidade: 'Felicidade',
  inteligencia: 'Inteligência',
  aparencia: 'Aparência',
};

/** Dinheiro curto para os cartões do cabeçalho: "R$ 958 mil", "R$ 13 mi", "R$ 1,2 bi", "R$ 11 tri". */
export function dinheiroCurto(valor: number): string {
  const sinal = valor < 0 ? '−' : '';
  const v = Math.abs(valor);
  for (const [base, nome] of [
    [1e15, 'quatri'],
    [1e12, 'tri'],
    [1e9, 'bi'],
    [1e6, 'mi'],
    [1e3, 'mil'],
  ] as const) {
    if (v < base * 0.9995) continue;
    const x = v / base;
    const texto = x < 9.95 ? x.toFixed(1).replace('.', ',').replace(/,0$/, '') : String(Math.round(x));
    return `${sinal}R$ ${texto} ${nome}`;
  }
  return `${sinal}R$ ${Math.round(v)}`;
}

/** As iniciais do retrato: a do nome e a do sobrenome. */
export function iniciais(nome: string, sobrenome: string): string {
  return `${nome.trim()[0] ?? ''}${sobrenome.trim()[0] ?? ''}`.toLocaleUpperCase('pt-BR');
}

export const CORES: Record<Atributo, string> = {
  saude: 'var(--saude)',
  felicidade: 'var(--felicidade)',
  inteligencia: 'var(--inteligencia)',
  aparencia: 'var(--aparencia)',
};

export interface Chip {
  texto: string;
  cor?: string;
  ruim?: boolean;
  neutro?: boolean;
}

/** Vínculo que mexe menos que isso não vira chip (o ano a ano das regras fica escondido). */
const VINCULO_MINIMO = 3;
const PAPEIS_COM_VINCULO: readonly string[] = ['mae', 'pai', 'avo', 'amigo', 'amor', ...FILHOS];

function sinal(n: number): string {
  return n > 0 ? '+' : '−';
}

function dinheiro(n: number): string {
  return formatarDinheiro(Math.abs(n));
}

/** Soma as variações numéricas de uma entrada por caminho ("eu.saude", "mae.vinculo"). */
export function variacoes(h: Entrada): Map<string, number> {
  const d = new Map<string, number>();
  for (const m of h.mudancas ?? []) if (m.d !== undefined && m.r !== 'saida' && m.r !== 'papel') d.set(m.c, (d.get(m.c) ?? 0) + m.d);
  return d;
}

/**
 * A entrada aparece na linha do tempo? Só a das regras miúdas do ano (`ano`)
 * fica escondida; as regras que contam algo (promoção, fim de mandato, fim de
 * carreira) aparecem, para a renda não mudar sem explicação.
 */
export function visivel(h: Entrada): boolean {
  return !(h.tipo === 'regra' && h.ref === 'ano') && !h.calada;
}

/**
 * A entrada é desenhada na linha do tempo? As regras miúdas do ano não (`visivel`), e, na infância, o noticiário do
 * país também não: até os 12, um quarto das entradas era eleição, ciclo e mundo lá fora, e com a letra grande uma
 * notícia ocupa a faixa inteira da história. A notícia continua no livro (o porquê do que ela causar aponta para ela), o
 * selo da economia e a folha País mostram o país em qualquer idade.
 */
export function naLinhaDoTempo(h: Entrada): boolean {
  return visivel(h) && !(h.tipo === 'mundo' && h.idade < IDADE_DO_NOTICIARIO);
}

const DAS_DIRETORIAS: ReadonlySet<string> = new Set(['conselho:decidiu', 'valor:decidiu']);

/** O ano das diretorias numa entrada só: a frase que resume e o que cada uma decidiu, a um toque. */
export interface AnoDasDiretorias {
  entrada: Entrada;
  detalhes: string[];
}

/** Os anos já resumidos, pela primeira entrada de cada um (o livro só cresce: com o mesmo número de entradas, é o mesmo ano). */
const anosDasDiretorias = new WeakMap<Entrada, { n: number; ano: AnoDasDiretorias }>();

/** Sem novidade, o grupo volta à linha do tempo de tantos em tantos anos. */
const ANOS_DE_ROTINA = 4;

/** O que uma decisão das diretorias mudou no tamanho do grupo: a empresa que entrou, a que saiu, a filial, a obra. */
function novidadesDe(h: Entrada): { comprou: string[]; vendeu: string[]; filiais: string[]; obras: number; negados: number } {
  const t = h.texto;
  const todas = (re: RegExp): string[] => [...t.matchAll(re)].map((m) => m[1]!);
  const levou = t.includes(' e levou: ');
  const compraNova = todas(/num negócio de (.+?), com o setor em baixa/g).map((x) => `um negócio de ${x}`);
  const comprou = [...todas(/(?<!para )comprou (a concorrente .+?) inteira/g), ...(levou ? todas(/para comprar (a concorrente .+?) inteira e levou/g) : []), ...compraNova];
  const filiais = [...todas(/abriu uma filial (n[oa]s? [^,.]+?)(?= e |[,.])/g), ...(levou ? todas(/para uma filial (n[oa]s? .+?) e levou/g) : [])];
  return {
    comprou,
    vendeu: todas(/vendeu (.+?), que perdia/g),
    filiais,
    obras: levou && !/para comprar a concorrente|para uma filial/.test(t) ? 1 : /(?:mandou|construiu) /.test(t) ? 1 : 0,
    negados: t.includes(' e ouviu não: ') ? 1 : 0,
  };
}

const lista = (x: readonly string[]): string => (x.length < 2 ? (x[0] ?? '') : `${x.slice(0, -1).join(', ')} e ${x.at(-1)}`);

/** Os anos do grupo numa frase: o que entrou, o que saiu, as obras. Sem nada disso, diz só que as diretorias cuidaram. */
function fraseDoGrupo(grupo: readonly Entrada[]): string {
  const n = grupo.map(novidadesDe);
  const [comprou, vendeu, filiais] = [n.flatMap((x) => x.comprou), n.flatMap((x) => x.vendeu), n.flatMap((x) => x.filiais)];
  const obras = n.reduce((s, x) => s + x.obras, 0);
  const negados = n.reduce((s, x) => s + x.negados, 0);
  const fatos = [
    comprou.length > 0 && `comprou ${lista([...new Set(comprou)])}`,
    vendeu.length > 0 && `vendeu ${lista(vendeu)}`,
    filiais.length > 0 && `abriu ${filiais.length === 1 ? 'uma filial' : 'filiais'} ${lista([...new Set(filiais)])}`,
    obras > 0 && `fez ${obras === 1 ? 'uma obra' : `${obras} obras`}`,
  ].filter((x): x is string => typeof x === 'string');
  const de = grupo[0]!.idade;
  const ate = grupo.at(-1)!.idade;
  const quando = de === ate ? 'Sem você' : `Dos ${de} aos ${ate}, sem você`;
  const recusa = negados > 0 ? ` A dupla do valor negou ${negados === 1 ? 'um pedido' : `${negados} pedidos`}.` : '';
  return fatos.length > 0 ? `${quando}, o grupo ${lista(fatos)}.${recusa}` : `${de === ate ? 'As' : `Dos ${de} aos ${ate}, as`} diretorias cuidaram do grupo sem você, sem nada de novo.${recusa}`;
}

/**
 * Num grupo grande, cada diretoria lançava a linha dela, e um ano da vida virava dez parágrafos de relatório; depois,
 * uma linha por ano, igual à do ano anterior, por quarenta anos. Agora as decisões se juntam até haver o que contar (uma
 * empresa que entrou ou saiu, uma filial) ou até passarem `ANOS_DE_ROTINA` anos, e a linha diz o que foi (I-473). O livro
 * não muda: cada decisão continua lá, com a causa dela. Devolve o resumo pelo id da entrada em que ele aparece e os ids
 * das que ele guarda.
 */
export function resumirDiretorias(historico: readonly Entrada[]): { resumos: Map<number, AnoDasDiretorias>; dentro: Set<number> } {
  const resumos = new Map<number, AnoDasDiretorias>();
  const dentro = new Set<number>();
  const porAno = new Map<number, Entrada[]>();
  for (const h of historico) if (h.ref && DAS_DIRETORIAS.has(h.ref) && visivel(h)) porAno.set(h.ano, [...(porAno.get(h.ano) ?? []), h]);
  let guardadas: Entrada[] = [];
  let ultima: number | undefined;
  for (const [ano, doAno] of porAno) {
    guardadas.push(...doAno);
    const novidade = doAno.some((h) => {
      const x = novidadesDe(h);
      return x.comprou.length + x.vendeu.length + x.filiais.length > 0;
    });
    if (!novidade && ultima !== undefined && ano - ultima < ANOS_DE_ROTINA) {
      for (const h of doAno) dentro.add(h.id);
      continue;
    }
    ultima = ano;
    const grupo = guardadas;
    guardadas = [];
    const ancora = doAno[0]!;
    for (const h of doAno.slice(1)) dentro.add(h.id);
    // Uma decisão só fica como está.
    if (grupo.length < 2) continue;
    const guardado = anosDasDiretorias.get(ancora);
    if (guardado?.n === grupo.length) {
      resumos.set(ancora.id, guardado.ano);
      continue;
    }
    const varios = grupo[0]!.idade !== ancora.idade;
    const feito: AnoDasDiretorias = {
      entrada: { ...ancora, texto: fraseDoGrupo(grupo), mudancas: grupo.flatMap((h) => h.mudancas ?? []) },
      detalhes: grupo.map((h) => (varios ? `Aos ${h.idade}: ${h.texto}` : h.texto)),
    };
    anosDasDiretorias.set(ancora, { n: grupo.length, ano: feito });
    resumos.set(ancora.id, feito);
  }
  return { resumos, dentro };
}

/** Os sonhos de vida (bloco S1): a conquista de um sonho é marco dourado; a de um plano comum, não. */
function sonhoRealizado(h: Entrada, c: Conteudo): boolean {
  if (h.ref !== 'regra:projeto_conquista') return false;
  const id = /^projeto:([a-z_]+)#/.exec(h.instancia ?? '')?.[1] ?? '';
  return c.mundo.projetos.some((p) => p.sonho && p.id === id);
}

/**
 * A entrada é um marco da trajetória? Os marcos do conteúdo (o ENEM, o primeiro emprego, a aposentadoria…), as
 * conquistas da influência e o sonho realizado: o destaque dourado da linha do tempo e a vibração do momento.
 */
export function ehMarco(h: Entrada, c: Conteudo): boolean {
  return h.ref?.startsWith('descoberta:') || h.ref === 'familia:chegada' || ((h.tipo === 'evento' || h.tipo === 'acao') && h.ref !== undefined && ehDourada(c.porId.get(h.ref))) || (h.ref?.startsWith('conquista:') ?? false) || ehMarcoDoMundo(h) || sonhoRealizado(h, c);
}

/** Quanto da dívida saiu da conta nesta entrada (o pagamento de cada contrato), sem contar o que o banco perdoou. */
function pagoDaDivida(h: Entrada): number {
  let pago = 0;
  let divida = 0;
  for (const m of h.mudancas ?? []) {
    if (m.c === 'eu.divida') divida += m.d ?? 0;
    else if (m.r === 'pagamento' && m.c.endsWith('.saldo')) pago -= m.d ?? 0;
  }
  return Math.max(0, Math.min(pago, -divida));
}

/** Os efeitos visíveis de uma entrada, para os chips da linha do tempo. */
export function chipsDe(h: Entrada, nomeDe: (papel: string) => string | undefined): Chip[] {
  const chips: Chip[] = [];
  const d = variacoes(h);
  for (const a of Object.keys(NOMES) as Atributo[]) {
    const v = Math.round(d.get(`eu.${a}`) ?? 0);
    if (v !== 0) chips.push({ texto: `${sinal(v)}${Math.abs(v)} ${NOMES[a]}`, cor: CORES[a], ruim: v < 0 });
  }
  const notas = Math.round(d.get('eu.notas') ?? 0);
  if (notas !== 0) chips.push({ texto: `notas ${sinal(notas)}${Math.abs(notas)}`, cor: 'var(--turquesa)', ruim: notas < 0 });
  // O que saiu da conta para abater a dívida é um chip só ("pagou R$ 15 mil da dívida"), e não um gasto e uma dívida soltos.
  const pago = pagoDaDivida(h);
  const caixa = (d.get('eu.dinheiro') ?? 0) + pago;
  const investido = ATIVOS.reduce((s, a) => s + (d.get(`eu.${a}`) ?? 0), 0);
  const divida = (d.get('eu.divida') ?? 0) + pago;
  // Investir só troca o dinheiro de lugar: aparece como "investiu", sem o "−R$" do caixa.
  const soInvestiu = investido >= 1 && Math.abs(caixa + investido) < 1;
  // A compra paga com o que estava aplicado é uma compra: o jantar dizia "resgatou R$ 600", e não quanto custou (I-514).
  const pagouComResgate = h.tipo !== 'dinheiro' && investido <= -1 && caixa + investido <= -1;
  const saldo = pagouComResgate ? caixa + investido : caixa;
  if (!soInvestiu && Math.abs(saldo) >= 1) chips.push({ texto: `${sinal(saldo)}${dinheiro(saldo)}`, cor: 'var(--dinheiro)', ruim: saldo < 0 });
  if (!pagouComResgate && Math.abs(investido) >= 1) chips.push({ texto: `${investido > 0 ? 'investiu' : 'resgatou'} ${dinheiro(investido)}`, cor: 'var(--dinheiro)' });
  if (pago >= 1) chips.push({ texto: `pagou ${dinheiro(pago)} da dívida`, cor: 'var(--dinheiro)' });
  if (Math.abs(divida) >= 1) chips.push({ texto: `dívida ${sinal(divida)}${dinheiro(divida)}`, ruim: divida > 0, cor: 'var(--dinheiro)' });
  const renda = d.get('eu.renda') ?? 0;
  if (Math.abs(renda) >= 1) chips.push({ texto: `renda ${sinal(renda)}${dinheiro(renda / 12)}/mês`, cor: 'var(--dinheiro)', ruim: renda < 0 });
  // A cuidadora de quem morreu sai da conta do mês sem virar ficha embaixo do velório.
  const custo = (d.get('eu.custo') ?? 0) - (h.mudancas ?? []).reduce((s, m) => s + (m.c === 'eu.custo' && m.r === 'cuidado' ? (m.d ?? 0) : 0), 0);
  if (Math.abs(custo) >= 1) chips.push({ texto: `gastos ${sinal(custo)}${dinheiro(custo / 12)}/mês`, cor: 'var(--dinheiro)', ruim: custo > 0 });
  for (const papel of PAPEIS_COM_VINCULO) {
    // Quem acabou de chegar não ganhou 65 de vínculo: o começo da relação é a cena, e não uma ficha.
    const chegou = papel === 'amor' && (d.get('amor.vinculo') ?? 0) >= 40;
    const v = chegou ? 0 : Math.round(d.get(`${papel}.vinculo`) ?? 0);
    // Quem já era ex aparecia como "vínculo do casal", na mesma linha em que a mágoa dizia o nome da pessoa.
    const quem = nomeDe(papel) ? `com ${nomeDe(papel)}` : papel === 'amor' ? 'do casal' : '';
    if (Math.abs(v) >= VINCULO_MINIMO && quem) chips.push({ texto: `vínculo ${quem} ${sinal(v)}${Math.abs(v)}`, cor: 'var(--vinculo)', ruim: v < 0 });
    // A mágoa e a confiança só falam da pessoa (o nome), porque é dela que se trata.
    const nome = nomeDe(papel);
    if (!nome) continue;
    const m = Math.round(d.get(`${papel}.magoa`) ?? 0);
    if (Math.abs(m) >= VINCULO_MINIMO) chips.push({ texto: `mágoa de ${nome} ${sinal(m)}${Math.abs(m)}`, cor: m > 0 ? 'var(--ruim)' : 'var(--saude)', ruim: m > 0 });
    const conf = Math.round(d.get(`${papel}.confianca`) ?? 0);
    if (Math.abs(conf) >= VINCULO_MINIMO) chips.push({ texto: `confiança de ${nome} ${sinal(conf)}${Math.abs(conf)}`, cor: 'var(--turquesa)', ruim: conf < 0 });
  }
  return chips;
}

/** A parte de quem joga em cada empresa, pelo lugar dela (um número só vale para todas). */
export type Participacoes = number | Readonly<Record<string, number>>;

/** De onde veio a mudança do ano: a conta (o que entrou menos o que saiu), a inflação, o mercado, as empresas e os bens. */
export interface PartesDoBalanco {
  conta: number;
  /** O que a idade cobra (remédio, consulta, quem ajuda em casa): à parte, para a conta do aposentado se explicar. */
  velhice: number;
  inflacao: number;
  investimentos: number;
  empresas: number;
  bens: number;
}

/** O que o mercado fez com o que está aplicado: ninguém gastou nem ganhou, o preço é que mudou. */
const DO_MERCADO = new Set(['cotacao', 'rendimento']);

export function partesDoBalanco(regra: Entrada, participacao: Participacoes): PartesDoBalanco {
  const p: PartesDoBalanco = { conta: 0, velhice: 0, inflacao: 0, investimentos: 0, empresas: regra.variacaoEmpresarial ?? 0, bens: 0 };
  for (const m of regra.mudancas ?? []) {
    if (m.d === undefined) continue;
    const empresa = /^(empresa\d*)\.valor$/.exec(m.c)?.[1];
    if (m.r === 'inflacao' && (m.c === 'eu.dinheiro' || ATIVOS.some((a) => m.c === `eu.${a}`))) p.inflacao += m.d;
    else if (m.c === 'eu.dinheiro') p[m.r === 'velhice' ? 'velhice' : 'conta'] += m.d;
    else if (ATIVOS.some((a) => m.c === `eu.${a}`)) p[DO_MERCADO.has(m.r ?? '') ? 'investimentos' : 'conta'] += m.d;
    else if (m.c === 'eu.divida') p.conta -= m.d;
    else if (empresa && regra.variacaoEmpresarial === undefined) p.empresas += m.d * (typeof participacao === 'number' ? participacao : (participacao[empresa] ?? 1));
    // O imóvel que valorizou e a dívida do financiamento que diminuiu.
    else if (/^bem\d+\.valor$/.test(m.c)) p.bens += m.d;
    else if (/^bem\d+\.financiado$/.test(m.c)) p.bens -= m.d;
  }
  return p;
}

/** O balanço de um ano (a entrada invisível das regras): salário guardado, rendimentos, inflação, empresas. */
export function balancoDoAno(regra: Entrada, participacao: Participacoes): number {
  const p = partesDoBalanco(regra, participacao);
  return p.conta + p.velhice + p.inflacao + p.investimentos + p.empresas + p.bens;
}

/** O que os imóveis alugados pagaram no ano (anotado à parte pela regra dos bens). */
export function alugueisDoAno(regra: Entrada): number {
  // O aluguel entra na conta; com dívida, parte dele já vai para ela (e conta do mesmo jeito).
  return (regra.mudancas ?? []).reduce((s, m) => s + (m.r !== 'aluguel' ? 0 : m.c === 'eu.dinheiro' ? (m.d ?? 0) : m.c === 'eu.divida' ? -(m.d ?? 0) : 0), 0);
}

/**
 * As contas do ano, na primeira entrada visível dele (só para adultos, só quando mexem): o que entrou menos o que saiu
 * e, à parte, o que a inflação comeu do dinheiro parado e o que o mercado fez com os investimentos, as empresas e os
 * imóveis. Numa conta só, a queda da bolsa parecia gasto. As partes pequenas perto da maior ficam de fora.
 */
export function chipsDoBalanco(regra: Entrada | undefined, participacao: Participacoes): Chip[] {
  if (!regra || regra.idade < 18) return [];
  const p = partesDoBalanco(regra, participacao);
  const maior = Math.max(...Object.values(p).map(Math.abs));
  const chip = (nome: string, v: number, piso: number): Chip[] =>
    Math.abs(v) < piso ? [] : [{ texto: `${nome}${sinal(v)}${dinheiroCurto(Math.abs(v))}`, cor: 'var(--dinheiro)', ruim: v < 0 }];
  const piso = Math.max(1000, maior * 0.1);
  // A conta que fecha no vermelho diz o que a levou: o padrão de vida, ou as parcelas do que se deve a alguém.
  const saiu = (r: string): number => (regra.mudancas ?? []).reduce((s, m) => s + (m.c === 'eu.dinheiro' && m.r === r ? (m.d ?? 0) : 0), 0);
  const culpado = p.conta >= 0 ? undefined : ([[': pesou o padrão de vida', saiu('padrao')], [': pesaram as parcelas', saiu('parcela')]] as const).filter(([, v]) => v < 0 && -v >= -p.conta * 0.6).sort((a, b) => a[1] - b[1])[0];
  const partes = [
    // Uma conta só: o padrão de vida numa ficha e o salário que o pagou em outra davam dois números enormes para uma sobra de nada.
    ...chip('', p.conta, maior === Math.abs(p.conta) ? 1000 : piso).map((x) => (culpado ? { ...x, texto: `${x.texto}${culpado[0]}` } : x)),
    ...chip('remédios e cuidados ', p.velhice, piso),
    ...chip('inflação do dinheiro parado ', p.inflacao, piso),
    ...chip('investimentos ', p.investimentos, piso),
    ...chip('empresas ', p.empresas, piso),
    ...chip('imóveis e bens ', p.bens, piso),
  ];
  // A tela estreita mostra duas: a primeira e a que mais pesou das outras, para o ganho da bolsa não sumir atrás do gasto.
  const peso: Record<string, number> = { 'remédios e cuidados ': p.velhice, 'inflação do dinheiro parado ': p.inflacao, 'investimentos ': p.investimentos, 'empresas ': p.empresas, 'imóveis e bens ': p.bens };
  const pesoDe = (x: Chip): number => Object.entries(peso).find(([nome]) => x.texto.startsWith(nome))?.[1] ?? Infinity;
  return partes.sort((a, b) => Math.abs(pesoDe(b)) - Math.abs(pesoDe(a)));
}

/** As contas de um ano, resumidas para comparar com as que a linha do tempo já mostrou. */
export interface ContasVistas {
  total: number;
  /** A parte que mais pesou (o salário guardado, os remédios, a inflação, a bolsa). */
  maior: string;
  /** O que entrou menos o que saiu da conta. */
  conta?: number;
}
export function contasVistas(regra: Entrada, participacao: Participacoes): ContasVistas {
  const p = partesDoBalanco(regra, participacao);
  const maior = (Object.entries(p) as [string, number][]).sort((a, b) => Math.abs(b[1]) - Math.abs(a[1]))[0]!;
  return { total: Object.values(p).reduce((s, v) => s + v, 0), maior: maior[0], conta: p.conta };
}
/** O sobe e desce de todo ano da bolsa só é notícia quando é três vezes o último que se contou. */
const OSCILACAO_DA_BOLSA = 3;
/** As contas são notícia quando mudaram: viraram de sinal, dobraram, caíram pela metade, ou outra coisa passou a pesar mais. O mesmo número, todo ano, é ruído. */
export function contasSaoNoticia(agora: ContasVistas, antes: ContasVistas | undefined): boolean {
  if (!antes) return true;
  const [a, b] = [agora.total, antes.total];
  if (Math.abs(a - b) < 2000) return false;
  if (Math.sign(a) !== Math.sign(b)) return true;
  const vezes = agora.maior === 'investimentos' && antes.maior === 'investimentos' ? OSCILACAO_DA_BOLSA : 1.8;
  return Math.abs(a) > Math.abs(b) * vezes || Math.abs(a) < Math.abs(b) / vezes || (agora.maior !== antes.maior && Math.abs(a - b) > Math.abs(b) * 0.25);
}

/** A sobra (ou a falta) do ano quase igual à última contada sai da linha: fica só o que mudou. */
export function semContaRepetida(chips: readonly Chip[], agora: ContasVistas, antes: ContasVistas | undefined): Chip[] {
  const [a, b] = [agora.conta ?? 0, antes?.conta ?? 0];
  if (chips.length < 2 || b === 0 || Math.sign(a) !== Math.sign(b) || Math.abs(a - b) > Math.abs(b) * 0.3) return [...chips];
  return chips.filter((x) => !/^[+−-]/.test(x.texto));
}

/** Os aluguéis do ano, na linha do balanço. */
export function chipDosAlugueis(regra: Entrada | undefined): Chip | null {
  if (!regra) return null;
  const v = alugueisDoAno(regra);
  return v >= 1 ? { texto: `aluguéis +${dinheiroCurto(v)}`, cor: 'var(--dinheiro)' } : null;
}

/** "seu filho", "sua sobrinha": quem continua a história, do ponto de vista de quem morreu. */
export function parentesco(h: { genero: 'f' | 'm'; parentesco: Parentesco }): string {
  const f = h.genero === 'f';
  if (h.parentesco === 'sobrinho') return f ? 'sua sobrinha' : 'seu sobrinho';
  if (h.parentesco === 'amor') return f ? 'sua companheira' : 'seu companheiro';
  if (h.parentesco === 'amigo') return f ? 'sua melhor amiga' : 'seu melhor amigo';
  return f ? 'sua filha' : 'seu filho';
}

export function anos(n: number): string {
  return n === 1 ? '1 ano' : `${n} anos`;
}

/** Com que idade, no meio da frase: "aos 5", "com 1 ano", "ainda bebê". */
export const aosAnos = (idade: number): string => (idade < 1 ? 'ainda bebê' : idade === 1 ? 'com 1 ano' : `aos ${idade}`);

/** O aviso de que a escolha ainda volta: só quando ela deixou uma história marcada, e dizendo se é para depois dos 18. */
export function voltaDe(vida: EstadoVida, feita: Entrada): string | null {
  const anosMarcados = vida.agenda.filter((a) => a.origem === feita.id).map((a) => a.ano);
  if (anosMarcados.length === 0) return null;
  const idade = vida.idade + Math.min(...anosMarcados) - vida.ano;
  return vida.idade < 18 && idade >= 18 ? 'Isso ainda volta, mas só depois dos 18.' : 'Isso ainda volta.';
}

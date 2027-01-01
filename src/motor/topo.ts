/**
 * O topo (Carne e Osso, etapa 5): quem chega lá passa a ter o que perder. Seis rivais com nome, rosto, jeito e memória
 * atacam sem ser provocados; as crises de topo tiram países, fortuna, pesquisas, aliados e gente da família; e os herdeiros
 * disputam o que vai ficar. Nada aqui inventa estado novo para a perda: o país perdido é a operação que fecha (nacoes.ts),
 * a pesquisa perdida é a linha que volta para a bancada (ciencia.ts), a fortuna sai da conta e do caixa com contraparte, o
 * aliado e o filho rompem como rompe qualquer pessoa. O que é do topo mora no país (`fr_topo`, os picos) e passa a quem
 * herda; o que é de cada rival mora nele (a força, a mágoa, as marcas do que quem joga fez com ele).
 */
import { empresasDe, idadeDe, patrimonioTotal } from './campos.ts';
import { linhasProntas, passosDa } from './ciencia.ts';
import { ALVOS_DO_TOPO, AMIGOS, AREAS_DA_CIENCIA, ATIVOS, FILHOS, IRMAOS, OPOSITORES, ehFilho, ehOpositor, papelBase } from './constantes.ts';
import type { Conteudo } from './conteudo.ts';
import { atualizarDona } from './dona.ts';
import type { AreaDaCiencia, DefNacao, DefRival, Storylet } from './esquema.ts';
import { contar, escala, num, operadora, porNum } from './frentes.ts';
import { definirNumero, definirTexto, ganhar, perder as perderMarca, somar } from './livro.ts';
import { daNacao, passoEm, pibDaNacao, regimeDe } from './nacoes.ts';
import { chegar, novaEntidade, partir } from './pessoas.ts';
import { aleatorio, comRamo, raiz, sortearIndice } from './rng.ts';
import { formatarDinheiro as reais } from './texto.ts';
import type { Entidade, EstadoVida, ItemAgenda, Mudanca } from './tipos.ts';

export const ALVOS = ALVOS_DO_TOPO;
export type Alvo = (typeof ALVOS)[number];

/** Os números do topo. */
export const TOPO = {
  /** Chega ao topo quem opera em tantos países, ou tem tantas linhas de pesquisa prontas, ou tanta fortuna (em reais de 2026). */
  paises: 10,
  pesquisas: 30,
  fortuna: 1e9,
  /** A chance de o ano trazer uma cena do topo, para quem está lá. */
  cenaPorAno: 0.8,
  /** Depois de um acordo, o rival fica estes anos sem atacar. */
  tregua: 4,
  /** O rival sai de cena com esta idade, e alguém do mesmo jeito ocupa o lugar. */
  idadeDeSair: 82,
  /** A disputa dos herdeiros abre com esta idade (ou antes, com a saúde fraca). */
  idadeDaSucessao: 55,
  /** A mesma crise não volta antes destes anos. */
  entreCrises: 12,
} as const;

// ---------------------------------------------------------------- o império, medido no estado

export interface Imperio {
  /** Países com operação, e a soma dos passos dados neles. */
  paises: number;
  passos: number;
  /** Linhas de pesquisa prontas. */
  pesquisas: number;
  /** O patrimônio de quem joga (a conta, os investimentos, os bens e as partes nas empresas). */
  fortuna: number;
  aliados: number;
  familia: number;
}

const viva = (x: Entidade | undefined): x is Entidade => x !== undefined && x.vivo !== false && !x.q['ausente'] && !x.q['rompido'];
const laco = (x: Entidade): number => x.n['vinculo'] ?? (x.n['confianca'] !== undefined ? 60 + x.n['confianca'] : 50);

/** Quem está do lado de quem joga fora de casa: amigos, irmãos, o braço direito, o colega, o chefe, quem aprendeu com você. */
export function aliadosDe(e: EstadoVida): Entidade[] {
  return [...AMIGOS, ...IRMAOS, 'gestor', 'colega', 'chefe', 'aprendiz'].map((id) => e.entidades[id]).filter((x): x is Entidade => viva(x) && laco(x) >= 50);
}
/** A casa: o par e os filhos que ainda falam com quem joga. */
export function familiaDe(e: EstadoVida): Entidade[] {
  return ['amor', ...FILHOS].map((id) => e.entidades[id]).filter((x): x is Entidade => viva(x) && x.tipo === 'pessoa');
}
const presentes = (e: EstadoVida, c: Conteudo): DefNacao[] => c.frentes.nacoes.filter((d) => passoEm(e, d.id) > 0);

export function imperioDe(e: EstadoVida, c: Conteudo): Imperio {
  const la = presentes(e, c);
  return {
    paises: la.length,
    passos: la.reduce((s, d) => s + passoEm(e, d.id), 0),
    pesquisas: AREAS_DA_CIENCIA.reduce((s, a) => s + linhasProntas(e, a), 0),
    fortuna: Math.max(0, patrimonioTotal(e)),
    aliados: aliadosDe(e).length,
    familia: familiaDe(e).length,
  };
}

/** Quanto do império de antes ainda está de pé (1 = tudo): a média do que havia para perder. */
export function dePe(agora: Imperio, antes: Imperio): number {
  const partes: number[] = [];
  const por = (a: number, b: number): void => void (b > 0 && partes.push(Math.min(1, a / b)));
  por(agora.passos, antes.passos);
  por(agora.pesquisas, antes.pesquisas);
  por(agora.fortuna, antes.fortuna);
  por(agora.aliados, antes.aliados);
  por(agora.familia, antes.familia);
  return partes.length === 0 ? 1 : partes.reduce((s, x) => s + x, 0) / partes.length;
}

/** O tamanho que põe alguém no topo: pelo mundo, pela ciência ou pelo dinheiro. */
export function tamanhoDeTopo(e: EstadoVida, imp: Imperio): boolean {
  return imp.paises >= TOPO.paises || imp.pesquisas >= TOPO.pesquisas || imp.fortuna >= TOPO.fortuna * escala(e);
}
/** O ano em que a família chegou ao topo (0 se nunca chegou): passa a quem herda. */
export const anoDoTopoDe = (e: EstadoVida): number => num(e, 'topo');
export const noTopo = (e: EstadoVida): boolean => anoDoTopoDe(e) > 0;

/** O maior tamanho que o império já teve: o painel mostra o que se ganhou e o que se perdeu. */
export function picoDe(e: EstadoVida): { paises: number; pesquisas: number; fortuna: number; aliados: number; familia: number } {
  return { paises: num(e, 'pico_paises'), pesquisas: num(e, 'pico_pesquisas'), fortuna: num(e, 'pico_fortuna'), aliados: num(e, 'pico_aliados'), familia: num(e, 'pico_familia') };
}

// ---------------------------------------------------------------- os rivais

export const rivaisDe = (e: EstadoVida): Entidade[] => OPOSITORES.map((id) => e.entidades[id]).filter((x): x is Entidade => x !== undefined && x.vivo !== false);
export const defDoRival = (c: Conteudo, x: Entidade | undefined): DefRival | undefined => c.frentes.rivais.find((r) => r.id === x?.t['ft_estilo']);
export const forcaDe = (x: Entidade | undefined): number => x?.n['fr_forca'] ?? 50;
/** O que a força do rival faz com o tamanho do que ele leva: metade com 0, uma vez e meia com 100. */
const pesoDaForca = (x: Entidade | undefined): number => (x && ehOpositor(x.id) ? 0.5 + forcaDe(x) / 100 : 1);

function pessoaDoRival(e: EstadoVida, d: DefRival, id: string, sucessor: boolean): Entidade {
  const idade = sucessor ? Math.max(34, d.idade - 12) : d.idade;
  const en = novaEntidade({ id, tipo: 'pessoa', nome: sucessor ? d.sucessor : d.nome, genero: sucessor ? d.generoDoSucessor : d.genero, nascimento: e.ano - idade, vivo: true });
  en.t['traco'] = d.traco;
  en.t['trabalho'] = d.estilo;
  en.t['ocupacao'] = sucessor ? d.oficioDoSucessor : d.oficio;
  en.t['ft_estilo'] = d.id;
  en.n['vinculo'] = 30;
  en.n['fr_forca'] = 50;
  return en;
}

/** Os seis chegam juntos, no ano em que quem joga chega ao topo; quem envelhece dá lugar a quem aprendeu com ele. */
function cuidarDosRivais(e: EstadoVida, c: Conteudo, reg: Mudanca[]): string[] {
  const trocas: string[] = [];
  c.frentes.rivais.forEach((d, i) => {
    const id = OPOSITORES[i]!;
    const antes = e.entidades[id];
    if (antes && antes.vivo !== false && idadeDe(e, antes) < TOPO.idadeDeSair) return;
    if (antes) {
      trocas.push(`${antes.nome} saiu de cena, e ${d.sucessor} ficou com a cadeira, os arquivos e a implicância.`);
      partir(e, id, reg);
    }
    chegar(e, id, pessoaDoRival(e, d, id, antes !== undefined), reg);
  });
  return trocas;
}

/** O que o rival guarda de quem joga, numa frase: a marca mais recente, com o ano e o que foi feito. Nunca inventa. */
export function lembraDe(e: EstadoVida, x: Entidade | undefined): string {
  if (!x) return '';
  const ele = x.genero === 'f' ? 'Ela' : 'Ele';
  const marcas = (['humilhado', 'acordo', 'venceu'] as const).map((m) => ({ m, q: x.q[m] })).filter((y) => y.q !== undefined).sort((a, b) => (b.q!.ano ?? 0) - (a.q!.ano ?? 0));
  const ultima = marcas[0];
  if (!ultima) return `Vocês nunca tinham se enfrentado.`;
  const ano = ultima.q!.ano;
  const feito = e.historico.find((h) => h.id === ultima.q!.causa)?.escolha?.resumo;
  const daFamilia = feito === undefined;
  if (ultima.m === 'humilhado') return daFamilia ? `${ele} não esqueceu ${ano}, quando a sua família ${x.genero === 'f' ? 'a' : 'o'} derrubou em público.` : `${ele} não esqueceu ${ano}: você ${feito}.`;
  if (ultima.m === 'acordo') return daFamilia ? `O acordo de ${ano} com a sua família venceu, e ${ele.toLowerCase()} voltou.` : `O acordo de ${ano} venceu (você ${feito}), e ${ele.toLowerCase()} voltou.`;
  return daFamilia ? `Em ${ano} a sua família cedeu, e ${ele.toLowerCase()} aprendeu o caminho.` : `Em ${ano} você ${feito}, e ${ele.toLowerCase()} aprendeu o caminho.`;
}

export const DESFECHOS_COM_RIVAL = ['humilhado', 'acordo', 'venceu'] as const;
export type DesfechoComRival = (typeof DESFECHOS_COM_RIVAL)[number];
/**
 * O rival guarda o que quem joga fez com ele, com o ano e a decisão: a derrota em público o enfraquece e o magoa (ele volta
 * antes), o acordo compra uns anos de paz, e a vitória fácil o deixa mais forte para a próxima.
 */
export function lembrar(e: EstadoVida, reg: Mudanca[], ator: string | undefined, o: DesfechoComRival, origem: number | null): void {
  const x = ator ? e.entidades[ator] : undefined;
  if (!x || !ehOpositor(x.id)) return;
  if (x.q[o]) perderMarca(e, reg, x.id, o, 'topo');
  ganhar(e, reg, x.id, o, origem, 'topo');
  const f = forcaDe(x);
  const nova = Math.max(10, Math.min(100, f + (o === 'humilhado' ? -22 : o === 'acordo' ? -6 : 12)));
  if (nova !== f) definirNumero(e, reg, x.id, 'fr_forca', nova);
  const m = x.n['magoa'] ?? 0;
  const magoa = Math.max(0, Math.min(100, m + (o === 'humilhado' ? 28 : o === 'acordo' ? -8 : 0)));
  if (magoa !== m) somar(e, reg, x.id, 'magoa', magoa - m, 'topo');
}

/** A memória em poucas palavras, para o painel. */
export function memoriaCurta(x: Entidade): string {
  const q = x.q;
  const partes: string[] = [];
  if (q['humilhado']) partes.push(`você ${x.genero === 'f' ? 'a' : 'o'} derrotou em ${q['humilhado'].ano}`);
  if (q['acordo']) partes.push(`acordo em ${q['acordo'].ano}`);
  if (q['venceu']) partes.push(`levou o que quis em ${q['venceu'].ano}`);
  return partes.length > 0 ? partes.join(' · ') : 'ainda não se enfrentaram';
}

// ---------------------------------------------------------------- perder de verdade

export interface Perda {
  de: Alvo;
  /** A parte do que há (de 0 a 1), antes do peso da força do rival. */
  parte: number;
}

const lista = (nomes: string[]): string => (nomes.length <= 1 ? (nomes[0] ?? '') : `${nomes.slice(0, -1).join(', ')} e ${nomes.at(-1)}`);

function perderPaises(e: EstadoVida, c: Conteudo, reg: Mudanca[], parte: number, de: Entidade | undefined): string {
  const la = presentes(e, c);
  if (la.length === 0) return '';
  const quantos = Math.min(la.length, Math.max(1, Math.round(la.length * parte)));
  // Cai primeiro onde o governo é mais duro e a operação é mais nova; entre iguais, o país maior (é o que o rival quer).
  const dureza = (d: DefNacao): number => (regimeDe(e, d) === 'militar' || regimeDe(e, d) === 'partido' ? 2 : 1);
  const alvo = de ? defDoRival(c, de)?.alvo : undefined;
  const ordem = [...la].sort((a, b) => (alvo === 'paises' ? dureza(b) - dureza(a) : 0) || passoEm(e, a.id) - passoEm(e, b.id) || pibDaNacao(e, b) - pibDaNacao(e, a));
  const caem = ordem.slice(0, quantos);
  for (const d of caem) {
    porNum(e, reg, `nac_${d.id}`, 0);
    if (e.entidades['pais']!.t[`ft_mae_${d.id}`]) definirTexto(e, reg, 'pais', `ft_mae_${d.id}`, '');
    for (const [k, v] of Object.entries(e.entidades['pais']!.t)) if (v === d.id && k.startsWith('ft_mae_')) definirTexto(e, reg, 'pais', k, '');
  }
  const x = operadora(e);
  if (x) atualizarDona(e, c, reg, x);
  const maiores = [...caem].sort((a, b) => pibDaNacao(e, b) - pibDaNacao(e, a)).slice(0, 3).map((d) => daNacao(d));
  return caem.length === 1 ? `a operação ${daNacao(caem[0]!, 'na')}` : `a operação em ${caem.length} países${caem.length > 3 ? ', entre eles ' : ': '}${lista(maiores)}`;
}

function perderFortuna(e: EstadoVida, reg: Mudanca[], parte: number): string {
  const eu = e.entidades['eu']!;
  let total = 0;
  const tirar = (ent: string, campo: string, valor: number): void => {
    const v = Math.round(Math.max(0, valor) * parte);
    if (v < 1) return;
    somar(e, reg, ent, campo, -v, 'topo', 'mercado');
    total += v;
  };
  tirar('eu', 'dinheiro', eu.n['dinheiro'] ?? 0);
  for (const a of ATIVOS) tirar('eu', a, eu.n[a] ?? 0);
  for (const x of empresasDe(e)) tirar(x.id, 'caixa', x.n['caixa'] ?? 0);
  return total >= 1 ? reais(total) : '';
}

function perderPesquisas(e: EstadoVida, c: Conteudo, reg: Mudanca[], parte: number): string {
  const prontas: { a: AreaDaCiencia; i: number; passos: number }[] = [];
  for (const a of AREAS_DA_CIENCIA) for (let i = 0; i < 25; i++) if (passosDa(e, a, i) >= 10) prontas.push({ a, i, passos: passosDa(e, a, i) });
  if (prontas.length === 0) return '';
  const quantas = Math.min(prontas.length, Math.max(1, Math.round(prontas.length * parte)));
  // Volta para a bancada a linha que chegou há menos tempo: a que tem menos passos além do décimo.
  const caem = prontas.sort((x, y) => x.passos - y.passos || x.i - y.i).slice(0, quantas);
  for (const l of caem) porNum(e, reg, `pq_${l.a}_${l.i}`, 6);
  const nome = (l: { a: AreaDaCiencia; i: number }): string => c.frentes.areas.find((x) => x.id === l.a)?.linhas[l.i]?.nome ?? 'uma linha';
  return caem.length === 1 ? `a linha "${nome(caem[0]!)}", que voltou à bancada` : `${caem.length} linhas de pesquisa, que voltaram à bancada (entre elas, "${nome(caem[0]!)}")`;
}

const PAPEL: Record<string, [string, string]> = { amigo: ['seu amigo', 'sua amiga'], irmao: ['seu irmão', 'sua irmã'], gestor: ['seu braço direito', 'seu braço direito'], colega: ['seu colega', 'sua colega'], chefe: ['seu chefe', 'sua chefe'], aprendiz: ['quem aprendeu com você', 'quem aprendeu com você'], amor: ['seu par', 'seu par'], filho: ['seu filho', 'sua filha'] };
const quemE = (x: Entidade): string => {
  const base = x.id.replace(/\d+$/, '');
  const p = PAPEL[base];
  return p ? `${x.nome}, ${x.genero === 'f' ? p[1] : p[0]}` : (x.nome ?? '');
};

function romper(e: EstadoVida, reg: Mudanca[], x: Entidade, origem: number | null): void {
  if (x.n['vinculo'] !== undefined) somar(e, reg, x.id, 'vinculo', -Math.min(40, x.n['vinculo']), 'topo');
  somar(e, reg, x.id, 'magoa', Math.min(45, 100 - (x.n['magoa'] ?? 0)), 'topo');
  if (x.n['confianca'] !== undefined || x.id === 'gestor') somar(e, reg, x.id, 'confianca', -Math.min(50, 60 + (x.n['confianca'] ?? 0)), 'topo');
  ganhar(e, reg, x.id, 'rompido', origem, 'topo');
}

function perderAliado(e: EstadoVida, reg: Mudanca[], origem: number | null): string {
  // Vai embora quem estava mais perto: é quem o outro lado mais quer.
  const quem = aliadosDe(e).sort((a, b) => laco(b) - laco(a))[0];
  if (!quem) return '';
  const nome = quemE(quem);
  romper(e, reg, quem, origem);
  return nome;
}

function perderFamilia(e: EstadoVida, reg: Mudanca[], origem: number | null): string {
  // Rompe quem já estava mais longe: entre os filhos crescidos e o par, o de menor vínculo.
  const quem = familiaDe(e).filter((x) => !ehFilho(x.id) || idadeDe(e, x) >= 16).sort((a, b) => laco(a) - laco(b))[0];
  if (!quem) return '';
  const nome = quemE(quem);
  romper(e, reg, quem, origem);
  return nome;
}

/** Tira de verdade, e diz o que tirou (vazio se não havia o que tirar). */
export function perder(e: EstadoVida, c: Conteudo, reg: Mudanca[], p: Perda, ator: string | undefined, origem: number | null): string {
  const de = ator ? e.entidades[ator] : undefined;
  const parte = Math.min(0.9, p.parte * pesoDaForca(de));
  if (p.de === 'paises') return perderPaises(e, c, reg, parte, de);
  if (p.de === 'fortuna') return perderFortuna(e, reg, parte);
  if (p.de === 'pesquisas') return perderPesquisas(e, c, reg, parte);
  if (p.de === 'aliados') return perderAliado(e, reg, origem);
  return perderFamilia(e, reg, origem);
}

/** O que há para tirar de cada coisa: a cena que tira países não chega a quem não tem nenhum. */
export function haOQueTirar(e: EstadoVida, c: Conteudo, de: Alvo, imp = imperioDe(e, c)): boolean {
  if (de === 'paises') return imp.paises >= 3;
  if (de === 'pesquisas') return imp.pesquisas >= 4;
  if (de === 'fortuna') return imp.fortuna >= TOPO.fortuna * escala(e) * 0.2;
  if (de === 'aliados') return imp.aliados >= 1;
  return familiaDe(e).some((x) => !ehFilho(x.id) || idadeDe(e, x) >= 16);
}

// ---------------------------------------------------------------- os herdeiros

/** Quem disputa o que vai ficar: os filhos crescidos e, para fechar três, o par, o braço direito, um irmão e um amigo. */
export function pretendentes(e: EstadoVida): Entidade[] {
  const filhos = FILHOS.map((id) => e.entidades[id]).filter((x): x is Entidade => x !== undefined && x.vivo !== false && x.tipo === 'pessoa' && idadeDe(e, x) >= 16);
  const outros = ['amor', 'gestor', ...IRMAOS, ...AMIGOS].map((id) => e.entidades[id]).filter((x): x is Entidade => x !== undefined && x.vivo !== false && x.tipo === 'pessoa' && !x.q['ausente'] && idadeDe(e, x) < 75);
  return [...filhos, ...outros.slice(0, Math.max(0, 3 - filhos.length))].slice(0, 4);
}

const JEITO: Record<string, [string, string]> = {
  carinhoso: ['o carinhoso', 'a carinhosa'], generoso: ['o generoso', 'a generosa'], mao_fechada: ['o mão-fechada', 'a mão-fechada'], brigao: ['o brigão', 'a brigona'],
  ausente: ['o ausente', 'a ausente'], trabalhador: ['o trabalhador', 'a trabalhadora'], gastador: ['o gastador', 'a gastadora'], fragil: ['o frágil', 'a frágil'],
  rigido: ['o rígido', 'a rígida'], piadista: ['o piadista', 'a piadista'], devoto: ['o devoto', 'a devota'], ambicioso: ['o ambicioso', 'a ambiciosa'],
};
/** "o ambicioso", "a generosa": o jeito de cada herdeiro, pelo traço. */
export const jeitoDe = (x: Entidade): string => JEITO[x.t['traco'] ?? '']?.[x.genero === 'f' ? 1 : 0] ?? (x.genero === 'f' ? 'a calada' : 'o calado');
/** O que o herdeiro quer do império, pelo jeito dele. */
export function querDe(x: Entidade): string {
  const t = x.t['traco'] ?? '';
  if (t === 'ambicioso' || t === 'brigao') return 'quer tudo, e sozinho';
  if (t === 'gastador') return 'quer vender e viver';
  if (t === 'mao_fechada' || t === 'rigido') return 'quer guardar e não arriscar nada';
  if (t === 'generoso' || t === 'devoto' || t === 'carinhoso') return 'quer dividir entre todos';
  if (t === 'trabalhador') return 'quer tocar o que já toca';
  return 'ainda não disse o que quer';
}
/** "Rafael, o ambicioso; Bia, a generosa; e Caio, o trabalhador". */
export function herdeirosEmTexto(e: EstadoVida): string {
  const p = pretendentes(e).map((x) => `${x.nome}, ${jeitoDe(x)}`);
  return p.length <= 1 ? (p[0] ?? '') : `${p.slice(0, -1).join('; ')}; e ${p.at(-1)}`;
}
/** O herdeiro que mais tem motivo para trair: o de mais mágoa, e entre iguais o mais ambicioso. */
export function quemTrai(e: EstadoVida, papeis?: readonly string[]): Entidade | undefined {
  const peso = (x: Entidade): number => (x.n['magoa'] ?? 0) + (x.t['traco'] === 'ambicioso' || x.t['traco'] === 'brigao' ? 25 : 0) + (x.t['traco'] === 'gastador' ? 12 : 0) - laco(x) / 4;
  return pretendentes(e).filter((x) => !x.q['rompido'] && (!papeis || papeis.includes(papelBase(x.id)))).sort((a, b) => peso(b) - peso(a))[0];
}

/**
 * O império repartido: quem morre sem resolver a sucessão (ou a divide em vida) deixa a cada herdeiro uma parte dos
 * países; quem continua a história fica com a sua. Devolve em quantas partes, e quantos países foram com os outros.
 */
export function repartir(antiga: EstadoVida, nova: EstadoVida, c: Conteudo, quemContinua: string | undefined): { partes: number; foram: number; ficaram: number; com: string[] } | null {
  const eu = antiga.entidades['eu']!;
  if (!noTopo(antiga) || eu.q['sucessor_nomeado'] || !(eu.q['disputa_aberta'] || eu.q['imperio_dividido'])) return null;
  const outros = pretendentes(antiga).filter((x) => x.nome !== quemContinua);
  const partes = Math.min(4, outros.length + 1);
  if (partes < 2) return null;
  const pais = nova.entidades['pais']!;
  const la = presentes(nova, c).sort((a, b) => a.regiao.localeCompare(b.regiao) || pibDaNacao(nova, b) - pibDaNacao(nova, a));
  if (la.length < partes) return null;
  let foram = 0;
  la.forEach((d, i) => {
    if (i % partes === 0) return;
    delete pais.n[`fr_nac_${d.id}`];
    delete pais.t[`ft_mae_${d.id}`];
    foram++;
  });
  for (const [k, v] of Object.entries(pais.t)) if (k.startsWith('ft_mae_') && !pais.n[`fr_nac_${v}`]) delete pais.t[k];
  return { partes, foram, ficaram: la.length - foram, com: outros.slice(0, partes - 1).map((x) => x.nome ?? '') };
}

// ---------------------------------------------------------------- o ano do topo

const cenasDoTopo = new WeakMap<Conteudo, Storylet[]>();
export function cenasDeTopo(c: Conteudo): Storylet[] {
  let v = cenasDoTopo.get(c);
  if (!v) cenasDoTopo.set(c, (v = c.storylets.filter((s) => s.topo !== undefined)));
  return v;
}
const ehDoTopo = (c: Conteudo, id: string): boolean => c.porId.get(id)?.topo !== undefined;
/** A idade em que esta vida viu a cena pela última vez, com qualquer pessoa no papel (−99 se nunca viu). */
function ultimaVez(e: EstadoVida, id: string): number {
  let ultima = e.vistos[id]?.at(-1) ?? -99;
  const comAlguem = `${id}#`;
  for (const k in e.vistos) if (k.startsWith(comAlguem)) ultima = Math.max(ultima, e.vistos[k]!.at(-1) ?? -99);
  return ultima;
}
const marcar = (e: EstadoVida, item: ItemAgenda): void => void e.agenda.push(item);

/** A entrada que explica por que este rival veio: a última coisa que quem joga fez com ele. Sem isso, ele veio porque quis. */
function porQueVeio(x: Entidade): number | null {
  const marcas = ['humilhado', 'acordo', 'venceu'].map((m) => x.q[m]).filter((q) => q !== undefined).sort((a, b) => (b!.ano ?? 0) - (a!.ano ?? 0));
  return marcas[0]?.causa ?? null;
}

function marcarAtaque(e: EstadoVida, c: Conteudo, imp: Imperio): boolean {
  const podem = rivaisDe(e).filter((x) => {
    const d = defDoRival(c, x);
    const acordo = x.q['acordo'];
    return d !== undefined && haOQueTirar(e, c, d.alvo, imp) && !(acordo && e.ano - acordo.ano < TOPO.tregua) && d.ataques.some((a) => e.idade - ultimaVez(e, a) >= (c.porId.get(a)?.intervalo ?? 5));
  });
  if (podem.length === 0) return false;
  // Quem foi humilhado volta antes; quem já levou o que quis, também.
  const pesos = podem.map((x) => 1 + (x.n['magoa'] ?? 0) / 40 + (x.q['venceu'] ? 0.6 : 0) + (ultimaVezDoRival(e, x) < e.idade - 6 ? 0.8 : 0));
  const x = podem[sortearIndice(e.rng, pesos)]!;
  const d = defDoRival(c, x)!;
  // O ataque que esta vida viu há mais tempo (ou nunca viu), respeitado o intervalo da cena.
  const cena = [...d.ataques].filter((a) => e.idade - ultimaVez(e, a) >= (c.porId.get(a)?.intervalo ?? 5)).sort((a, b) => ultimaVez(e, a) - ultimaVez(e, b))[0];
  if (!cena) return false;
  marcar(e, { evento: cena, ano: e.ano, origem: porQueVeio(x), ator: x.id });
  return true;
}
function ultimaVezDoRival(e: EstadoVida, x: Entidade): number {
  for (let i = e.historico.length - 1; i >= 0; i--) if (e.historico[i]!.ator === x.id && e.historico[i]!.escolha) return e.historico[i]!.idade;
  return -99;
}

function marcarCrise(e: EstadoVida, c: Conteudo, imp: Imperio): boolean {
  const cabem = cenasDeTopo(c).filter((s) => s.topo!.tipo === 'crise' && haOQueTirar(e, c, s.topo!.tira!, imp) && e.idade - ultimaVez(e, s.id) >= (s.intervalo ?? TOPO.entreCrises));
  if (cabem.length === 0) return false;
  // A crise que esta vida ainda não viu vem antes.
  const novas = cabem.filter((s) => ultimaVez(e, s.id) < 0);
  const s = (novas.length > 0 ? novas : cabem)[Math.floor(aleatorio(e.rng) * (novas.length > 0 ? novas : cabem).length)]!;
  marcar(e, { evento: s.id, ano: e.ano, origem: null });
  return true;
}

function marcarSucessao(e: EstadoVida, c: Conteudo): boolean {
  const eu = e.entidades['eu']!;
  const p = pretendentes(e);
  if (p.length < 2) return false;
  const velho = e.idade >= TOPO.idadeDaSucessao || ((eu.n['saude'] ?? 100) <= 40 && e.idade >= 40);
  if (!velho) return false;
  const resolvida = eu.q['sucessor_nomeado'] || eu.q['imperio_dividido'];
  const aberta = eu.q['disputa_aberta'];
  const cabem = cenasDeTopo(c).filter((s) => {
    if (s.topo!.tipo !== 'sucessao' || ultimaVez(e, s.id) >= 0) return false;
    if (s.topo!.fase === 'abre') return !resolvida && !aberta;
    if (s.topo!.fase === 'disputa') return aberta !== undefined && !resolvida;
    // A última palavra: a disputa que ninguém fechou, quando o tempo aperta.
    return aberta !== undefined && !resolvida && (e.idade >= 72 || (eu.n['saude'] ?? 100) <= 35);
  });
  const s = cabem.sort((a, b) => Number(b.topo!.fase === 'abre') - Number(a.topo!.fase === 'abre'))[0];
  if (!s) return false;
  const ator = s.ator ? quemTrai(e, s.ator)?.id : undefined;
  if (s.ator && !ator) return false;
  marcar(e, { evento: s.id, ano: e.ano, origem: aberta?.causa ?? null, ...(ator ? { ator } : {}) });
  return true;
}

/** Há quantos anos esta vida não vê uma cena do topo (deste tipo, se disser qual). */
function anosSem(e: EstadoVida, c: Conteudo, tipo?: string): number {
  for (let i = e.historico.length - 1; i >= 0; i--) {
    const h = e.historico[i]!;
    const t = h.ref === undefined ? undefined : c.porId.get(h.ref)?.topo;
    if (t !== undefined && (tipo === undefined || t.tipo === tipo)) return e.ano - h.ano;
  }
  return 99;
}

/**
 * O ano de quem está no topo: os picos, os rivais no lugar e, na maior parte dos anos, uma cena marcada (o ataque de um
 * rival, uma crise ou a disputa dos herdeiros). A cena vem logo atrás da história do ano (storylets.ts › voltaDoAno): o topo
 * dá mais trabalho, não troca uma história por outra.
 */
export function anoDoTopo(e: EstadoVida, c: Conteudo): void {
  if (!e.vivo) return;
  const imp = imperioDe(e, c);
  const reg: Mudanca[] = [];
  if (!noTopo(e)) {
    if (e.idade < 18 || !tamanhoDeTopo(e, imp)) return;
    porNum(e, reg, 'topo', e.ano);
    porNum(e, reg, 'pico_paises', imp.paises);
    porNum(e, reg, 'pico_pesquisas', imp.pesquisas);
    porNum(e, reg, 'pico_fortuna', Math.round(imp.fortuna));
    porNum(e, reg, 'pico_aliados', imp.aliados);
    porNum(e, reg, 'pico_familia', imp.familia);
    cuidarDosRivais(e, c, reg);
    const nomes = rivaisDe(e).map((x) => x.nome ?? '');
    const porque = imp.paises >= TOPO.paises ? `Você opera em ${imp.paises} países` : imp.pesquisas >= TOPO.pesquisas ? `Os seus laboratórios já fizeram ${imp.pesquisas} descobertas` : `A sua fortuna passou de ${reais(TOPO.fortuna * escala(e))}`;
    contar(e, 'topo', `${porque}, e isso tem nome: topo. Seis pessoas notaram: ${lista(nomes)}. Nenhuma delas vai esperar você provocar.`, 'chegou ao topo, e seis rivais notaram', reg);
    if (c.porId.has('o_topo_tem_vizinhos')) marcar(e, { evento: 'o_topo_tem_vizinhos', ano: e.ano, origem: e.historico.at(-1)!.id });
    return;
  }
  if (imp.paises > num(e, 'pico_paises')) porNum(e, reg, 'pico_paises', imp.paises);
  if (imp.pesquisas > num(e, 'pico_pesquisas')) porNum(e, reg, 'pico_pesquisas', imp.pesquisas);
  if (imp.fortuna > num(e, 'pico_fortuna')) porNum(e, reg, 'pico_fortuna', Math.round(imp.fortuna));
  if (imp.aliados > num(e, 'pico_aliados')) porNum(e, reg, 'pico_aliados', imp.aliados);
  if (imp.familia > num(e, 'pico_familia')) porNum(e, reg, 'pico_familia', imp.familia);
  const trocas = cuidarDosRivais(e, c, reg);
  // A força de cada rival volta devagar para o meio: quem apanhou se levanta, quem ganhou se acomoda.
  for (const x of rivaisDe(e)) {
    const f = forcaDe(x);
    if (f !== 50) definirNumero(e, reg, x.id, 'fr_forca', f + Math.sign(50 - f));
  }
  if (reg.length > 0) contar(e, 'topo_ano', trocas.join(' ') || 'O topo, mais um ano.', trocas.length > 0 ? 'um rival trocou de rosto' : 'ficou no topo', reg, [], trocas.length === 0);
  if (e.idade < 18 || e.agenda.some((a) => ehDoTopo(c, a.evento))) return;
  const sorteio = raiz(e.rng);
  comRamo(e, `topo:${e.ano}`, () => {
    // A disputa dos herdeiros anda de três em três anos: entre um passo e outro, a vida e os rivais.
    if (anosSem(e, c, 'sucessao') >= 3 && marcarSucessao(e, c)) return;
    // O topo não fica mais de dois anos calado: quem está lá em cima é sempre o assunto de alguém.
    if (aleatorio(e.rng) >= TOPO.cenaPorAno && anosSem(e, c) < 2) return;
    // Seis ataques para cada quatro crises: os rivais têm rosto, a crise não avisa.
    if (aleatorio(e.rng) < 0.6 ? !marcarAtaque(e, c, imp) && !marcarCrise(e, c, imp) : !marcarCrise(e, c, imp) && !marcarAtaque(e, c, imp)) return;
  }, sorteio);
}

/** O que o texto de uma cena do topo pode citar: a memória do rival e os herdeiros pelo nome e pelo jeito. */
export function textosDoTopo(e: EstadoVida, c: Conteudo, s: Storylet, ator: string | undefined): Record<string, string> {
  if (s.topo === undefined) return {};
  const x = ator ? e.entidades[ator] : undefined;
  const d = defDoRival(c, x);
  const longe = familiaDe(e).filter((y) => !ehFilho(y.id) || idadeDe(e, y) >= 16).sort((p, q) => laco(p) - laco(q))[0];
  const perto = aliadosDe(e).sort((p, q) => laco(q) - laco(p))[0];
  return {
    lembra: x && ehOpositor(x.id) ? lembraDe(e, x) : '',
    herdeiros: herdeirosEmTexto(e),
    estilo: d?.estilo ?? '',
    jeito_de: x ? jeitoDe(x) : '',
    quer: x ? querDe(x) : '',
    familia_longe: longe ? quemE(longe) : 'alguém da sua casa',
    aliado_perto: perto ? quemE(perto) : 'alguém do seu lado',
  };
}

/** O que o topo já tirou desta vida, do livro: o ano, quem (se foi um rival) e a frase. As mais novas primeiro. */
export function perdasDoLivro(e: EstadoVida, c: Conteudo): { ano: number; quem: string; texto: string; cedeu: boolean }[] {
  const lista: { ano: number; quem: string; texto: string; cedeu: boolean }[] = [];
  for (let i = e.historico.length - 1; i >= 0 && lista.length < 12; i--) {
    const h = e.historico[i]!;
    const s = h.ref === undefined ? undefined : c.porId.get(h.ref);
    if (!s?.topo || !h.escolha) continue;
    const tirou = (h.mudancas ?? []).some((m) => /\.fr_nac_|\.fr_pq_|\.rompido$/.test(m.c) || (m.r === 'topo' && (m.d ?? 0) < 0));
    if (!tirou) continue;
    const opcoes = s.escolhas?.length ?? 0;
    lista.push({ ano: h.ano, quem: h.ator && ehOpositor(h.ator) ? (e.entidades[h.ator]?.nome ?? '') : '', texto: h.escolha.resumo, cedeu: opcoes > 0 && h.escolha.indice === opcoes - 1 });
  }
  return lista;
}

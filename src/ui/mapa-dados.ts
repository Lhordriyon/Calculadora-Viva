/**
 * O que o mapa mostra (I-22, I-118), lido do estado e do livro: onde quem joga mora e morou, onde tem bens e empresas,
 * onde estão as pessoas da vida dele e onde há crise. Só leitura. O que o jogo não sabe, o mapa não mostra: nenhum lugar
 * é inventado aqui, e o que o jogo só sabe pelo bloco (a filial, a sanção, a guerra) aparece no bloco inteiro.
 */
import { bensDe, empresasDe } from '../motor/campos.ts';
import { PAPEIS } from '../motor/constantes.ts';
import type { Conteudo } from '../motor/conteudo.ts';
import { parceirosDe } from '../motor/diplomacia.ts';
import { moraFora, nacaoDaCidade } from '../motor/fora.ts';
import { TERRAS } from '../motor/gaia.ts';
import { cidadeDeQuemMoraLonge } from '../motor/mudanca.ts';
import { regiaoDa } from '../motor/origem.ts';
import type { Entidade, EstadoVida } from '../motor/tipos.ts';
import { cidadeDaSede, unidadesDe } from '../motor/unidades.ts';

export type TipoDeMarca = 'mora' | 'morou' | 'bem' | 'empresa' | 'pessoa' | 'crise';

/** Uma coisa num lugar. `iso` é o país ("BRA" no Brasil); no Brasil, a cidade e o estado quando o jogo sabe. */
export interface Marca {
  tipo: TipoDeMarca;
  iso: string;
  uf?: string;
  cidade?: string;
  /** O que há ali. A cidade só entra na frase da casa (a tela a escreve ao lado quando lista um país inteiro). */
  texto: string;
}

export const ROTULOS: Record<TipoDeMarca, string> = { mora: 'Sua casa', morou: 'Casas de antes', bem: 'Bens', empresa: 'Empresas', pessoa: 'Pessoas', crise: 'Crise' };
/** A ordem em que as marcas aparecem (e qual pinta o lugar quando há mais de uma). */
export const ORDEM: readonly TipoDeMarca[] = ['mora', 'crise', 'empresa', 'bem', 'pessoa', 'morou'];

const BRASIL = 'BRA';
const PAPEL: Record<string, [string, string]> = {
  mae: ['mãe', 'mãe'],
  pai: ['pai', 'pai'],
  avo: ['avô', 'avó'],
  amigo: ['amigo', 'amiga'],
  amor: ['par', 'par'],
  paixao: ['paixão', 'paixão'],
  filho: ['filho', 'filha'],
  irmao: ['irmão', 'irmã'],
  ex: ['ex', 'ex'],
  colega: ['colega', 'colega'],
  chefe: ['chefe', 'chefe'],
  rival: ['concorrente', 'concorrente'],
  aprendiz: ['aprendiz', 'aprendiz'],
  gestor: ['gestor', 'gestora'],
};
/** Gente que fica na cidade quando quem joga se muda, sem o jogo anotar onde (mudanca.ts › LACOS não a inclui). */
const SEM_ENDERECO: ReadonlySet<string> = new Set(['ex', 'paixao', 'aprendiz', 'rival', 'gestor']);
const TERRA: Record<string, string> = { seca: 'Seca', cheia: 'Cheia', epidemia: 'Epidemia' };

/** O papel de um id ("filho2" → "filho"), se for de pessoa. */
function papelDoId(id: string): string | undefined {
  const base = id.replace(/\d+$/, '');
  return (PAPEIS as readonly string[]).includes(base) && base !== 'pet' ? base : undefined;
}

/** Onde fica uma cidade que o jogo conhece: no Brasil (com o estado) ou num dos países de fora. Desconhecida: undefined. */
export function ondeFica(c: Conteudo, cidade: string | undefined): { iso: string; uf?: string; cidade: string } | undefined {
  if (!cidade) return undefined;
  const aqui = c.mundo.cidades.find((x) => x.nome === cidade);
  if (aqui) return { iso: BRASIL, uf: aqui.uf, cidade };
  const la = nacaoDaCidade(c, cidade);
  return la ? { iso: la.iso, cidade } : undefined;
}

/** As cidades em que quem joga já morou, da primeira à de hoje, com o ano em que chegou a cada uma (o livro guarda cada mudança). */
export function ondeMorou(vida: EstadoVida): { cidade: string; desde: number }[] {
  const lugar = vida.entidades['lugar'];
  if (!lugar) return [];
  const mudancas: { cidade: string; desde: number }[] = [];
  for (const h of vida.historico) for (const m of h.mudancas ?? []) if (m.c === 'lugar.nome' && m.t) mudancas.push({ cidade: m.t, desde: h.ano });
  // Antes da primeira mudança, a cidade natal (o motor a guarda na primeira mudança); sem mudança nenhuma, a de hoje.
  const primeira = mudancas.length > 0 ? vida.entidades['eu']?.t['cidade_natal'] : lugar.nome;
  return [...(primeira ? [{ cidade: primeira, desde: vida.anoNascimento }] : []), ...mudancas];
}

const nomeDaEmpresa = (emp: Entidade): string => emp.nome || 'A empresa';

/** Tudo o que o mapa marca nesta vida. */
export function marcasDoMapa(vida: EstadoVida, c: Conteudo): Marca[] {
  const marcas: Marca[] = [];
  const lugar = vida.entidades['lugar'];
  const pais = vida.entidades['pais'];
  const fora = moraFora(vida);
  const por = (tipo: TipoDeMarca, cidade: string | undefined, texto: string): void => {
    const onde = ondeFica(c, cidade);
    if (onde) marcas.push({ tipo, ...onde, texto });
  };
  const blocos = (id: string | undefined, tipo: TipoDeMarca, texto: string): void => {
    if (!id) return;
    for (const d of c.frentes.nacoes) if (d.bloco === id) marcas.push({ tipo, iso: d.iso, texto });
  };

  // Onde mora e onde morou.
  const casas = ondeMorou(vida);
  const hoje = lugar?.nome;
  por('mora', hoje, `${vida.vivo ? 'Você mora' : 'Você morava'} em ${hoje}${casas.length > 1 ? `, desde ${casas.at(-1)!.desde}` : ''}`);
  const vistas = new Set([hoje]);
  for (let i = casas.length - 2; i >= 0; i--) {
    const k = casas[i]!;
    if (vistas.has(k.cidade)) continue;
    vistas.add(k.cidade);
    por('morou', k.cidade, `Você morou em ${k.cidade}, de ${k.desde} a ${casas[i + 1]!.desde}`);
  }

  // Os bens: o que tem cidade escrita fica nela; o resto está onde quem joga mora (no Brasil).
  for (const b of bensDe(vida)) {
    const def = c.mundo.bens.find((x) => x.id === b.t['item']);
    const cidade = b.t['cidade'] || (fora ? undefined : hoje);
    por('bem', cidade, def ? def.nome[0]!.toUpperCase() + def.nome.slice(1) : 'Um bem');
  }

  // As empresas: cada unidade na cidade dela; a filial, no bloco em que o jogo a põe; a rede, país a país.
  for (const emp of empresasDe(vida)) {
    const nome = nomeDaEmpresa(emp);
    const unidades = unidadesDe(vida, emp);
    const porCidade = new Map<string, number>();
    for (const u of unidades) if (u.t['cidade']) porCidade.set(u.t['cidade'], (porCidade.get(u.t['cidade']) ?? 0) + 1);
    for (const [cidade, n] of porCidade) por('empresa', cidade, `${nome}: ${n === 1 ? 'uma unidade' : `${n} unidades`}`);
    const bloco = c.mundo.estrangeiros.find((x) => x.id === emp.t['pais']);
    if (bloco) blocos(bloco.id, 'empresa', `${nome}: filial no bloco ${bloco.nome}`);
    else if (porCidade.size === 0) por('empresa', cidadeDaSede(vida, emp), `${nome}: a sede`);
  }
  for (const d of c.frentes.nacoes) {
    const passo = pais?.n[`fr_nac_${d.id}`] ?? 0;
    if (passo > 0) marcas.push({ tipo: 'empresa', iso: d.iso, texto: `A rede do grupo está aqui (passo ${passo} de 6)` });
  }

  // As pessoas vivas: quem mora longe está na cidade dela; os outros, onde quem joga mora. Quem é ausente não tem lugar, e
  // de quem não é da família o jogo não diz se ficou na cidade antiga: depois de uma mudança, o mapa não chuta.
  for (const id in vida.entidades) {
    const en = vida.entidades[id]!;
    const papel = en.tipo === 'pessoa' && en.vivo !== false ? papelDoId(id) : undefined;
    if (!papel || en.q['ausente'] || (casas.length > 1 && !en.q['mora_longe'] && SEM_ENDERECO.has(papel))) continue;
    const cidade = en.q['mora_longe'] ? cidadeDeQuemMoraLonge(vida, c, en) : hoje;
    por('pessoa', cidade, `${en.nome} (${PAPEL[papel]?.[en.genero === 'f' ? 1 : 0] ?? papel})`);
  }

  // A crise: a do país, a da terra onde quem joga mora (a região inteira) e a dos blocos (a sanção, a guerra).
  if (pais?.q['crise']) marcas.push({ tipo: 'crise', iso: BRASIL, texto: 'O país está em crise' });
  else if (pais?.q['recessao']) marcas.push({ tipo: 'crise', iso: BRASIL, texto: 'O país está em recessão' });
  if (lugar && !fora) {
    for (const t of TERRAS) {
      if (!lugar.q[t] || !TERRA[t]) continue;
      const regiao = lugar.t['regiao'];
      for (const uf of new Set(c.mundo.cidades.map((x) => x.uf))) if (regiaoDa(uf) === regiao) marcas.push({ tipo: 'crise', iso: BRASIL, uf, texto: `${TERRA[t]} na região, desde ${lugar.q[t]!.ano}` });
    }
  }
  for (const en of parceirosDe(vida)) {
    if (en.q['guerra']) {
      blocos(en.id, 'crise', `Em guerra com o Brasil (bloco ${en.nome})`);
      marcas.push({ tipo: 'crise', iso: BRASIL, texto: `O Brasil está em guerra com o bloco ${en.nome}` });
    }
    if (en.q['crise']) blocos(en.id, 'crise', `A economia do bloco ${en.nome} está em crise`);
    if (en.q['sancao'] && !en.q['guerra']) blocos(en.id, 'crise', `Sanção contra o Brasil (bloco ${en.nome})`);
  }
  return marcas;
}

/** A marca que pinta um lugar: a primeira da ordem entre as que ele tem. */
export function marcaPrincipal(marcas: readonly Marca[]): TipoDeMarca | undefined {
  return ORDEM.find((t) => marcas.some((m) => m.tipo === t));
}

/** A moldura de um caminho de SVG do arquivo de contornos (passos relativos): só o primeiro polígono (o maior), ou todos. */
export function molduraDe(d: string, todos = false): { x: number; y: number; l: number; a: number } {
  let x0 = Infinity;
  let y0 = Infinity;
  let x1 = -Infinity;
  let y1 = -Infinity;
  for (const parte of todos ? d.split('z') : [d.slice(0, d.indexOf('z'))]) {
    const n = parte.match(/-?\d+/g);
    if (!n) continue;
    let x = 0;
    let y = 0;
    for (let i = 0; i + 1 < n.length; i += 2) {
      // O primeiro par é absoluto (M); os outros andam a partir do anterior (l).
      x = i === 0 ? Number(n[0]) : x + Number(n[i]);
      y = i === 0 ? Number(n[1]) : y + Number(n[i + 1]);
      if (x < x0) x0 = x;
      if (x > x1) x1 = x;
      if (y < y0) y0 = y;
      if (y > y1) y1 = y;
    }
  }
  return { x: x0, y: y0, l: x1 - x0, a: y1 - y0 };
}

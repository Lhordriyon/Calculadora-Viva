/**
 * A pesquisa que não acaba (I-217): 300 linhas (frentes.json › areas), dez passos em cada, e depois gerações sem fim. A
 * empresa que paga põe uma parte do caixa livre todo ano; o dinheiro anda pelas linhas escolhidas, alguns testes não dão
 * certo, e cada passo dado muda o país um pouco (frentes.ts › efeitoNoPais).
 *
 * No país: `fr_pq_<area>_<i>` são os passos de uma linha, `fr_cie_<area>` o peso do que a área já entregou, `fr_royalties`
 * o que as patentes rendem por ano.
 */
import { bonusGuardado, empresasDe, garantiasDe } from './campos.ts';
import type { Conteudo } from './conteudo.ts';
import { atualizarDona } from './dona.ts';
import { AREAS_DA_CIENCIA, PARCEIROS } from './constantes.ts';
import type { AreaDaCiencia, DefArea } from './esquema.ts';
import { avancoDa, contar, decisaoSobre, escala, livreDe, num, operadora, paisDe, pagar, porNum, receber, txt, umDe, cabe, pibDaqui } from './frentes.ts';
import { perder, somar } from './livro.ts';
import { CONTATO, SABER } from './regras.ts';
import { aleatorio } from './rng.ts';
import { formatarDinheiro as reais } from './texto.ts';
import type { Entidade, EstadoVida, Mudanca } from './tipos.ts';

export const PASSOS_DA_LINHA = ['A pergunta', 'A hipótese', 'A bancada', 'O protótipo', 'O teste', 'O piloto', 'A revisão', 'A fábrica', 'O acesso', 'A rotina'] as const;
export const VERBAS = [0, 0.02, 0.05, 0.15, 0.3] as const;
/** O máximo de passos que os laboratórios do país dão num ano, com qualquer dinheiro: falta gente, não verba. */
const LABORATORIOS = { base: 6, porTecnologia: 0.34 } as const;
const CHANCE_DE_FALHA = 0.14;

export const passosDa = (e: EstadoVida, area: AreaDaCiencia, i: number): number => num(e, `pq_${area}_${i}`);
export const geracaoDa = (passos: number): number => Math.floor(passos / 10) + 1;
/**
 * Métis: o que o vizinho já sabe se aprende com contato. Cada bloco com acordo barateia a primeira geração de toda linha;
 * cada um que nos sanciona encarece. Da segunda em diante ninguém sabe ainda, e não há de quem copiar.
 */
export function contatoNoCusto(e: EstadoVida): number {
  const com = (q: string): number => PARCEIROS.filter((p) => e.entidades[p]?.q[q]).length;
  return 1 - CONTATO.acordo * com('acordo') + CONTATO.sancao * com('sancao');
}

/**
 * O próximo passo de uma linha: a pergunta é barata, a fábrica é cara, e cada geração custa 25 vezes a anterior. O que o
 * país já inventou (eras.ts) barateia: quem vem depois não começa do zero.
 */
export function custoDoPasso(e: EstadoVida, i: number, passos: number): number {
  return Math.round(40_000 * 1.5 ** i * 1.55 ** (passos % 10) * 25 ** Math.floor(passos / 10) * escala(e) * (passos < 10 ? contatoNoCusto(e) : 1) / Math.min(SABER.barateiaAte, 1 + (paisDe(e).n['saber'] ?? 0) / SABER.barateia));
}
export const defArea = (c: Conteudo, area: string): DefArea | undefined => c.frentes.areas.find((a) => a.id === area);
/**
 * Métis e Prometeu (I-294): há invenção que só vem depois de outra. Uma linha abre quando as de antes já funcionam (a
 * primeira geração pronta); a que já começou num save de antes segue aberta. Devolve as que faltam.
 */
export function faltaAntes(e: EstadoVida, c: Conteudo, area: AreaDaCiencia, i: number): [AreaDaCiencia, number][] {
  if (passosDa(e, area, i) > 0) return [];
  return (defArea(c, area)?.linhas[i]?.depois ?? [])
    .map((x): [AreaDaCiencia, number] => [x.split('.')[0] as AreaDaCiencia, Number(x.split('.')[1])])
    .filter(([a, k]) => passosDa(e, a, k) < 10);
}

/** Por onde começar para chegar a uma linha: ela mesma, se já abriu, ou a primeira das que faltam, de trás para a frente. */
export function porOndeComecar(e: EstadoVida, c: Conteudo, area: AreaDaCiencia, i: number): [AreaDaCiencia, number] {
  const [falta] = faltaAntes(e, c, area, i);
  return falta ? porOndeComecar(e, c, falta[0], falta[1]) : [area, i];
}

export const linhasProntas = (e: EstadoVida, area: AreaDaCiencia): number => {
  let n = 0;
  for (let i = 0; i < 25; i++) if (passosDa(e, area, i) >= 10) n++;
  return n;
};
export function passosDados(e: EstadoVida, area?: AreaDaCiencia): number {
  let n = 0;
  for (const a of area ? [area] : AREAS_DA_CIENCIA) for (let i = 0; i < 25; i++) n += passosDa(e, a, i);
  return n;
}
export const verbaDaCiencia = (e: EstadoVida): number => num(e, 'ciencia_verba');
export const ritmoDosLaboratorios = (e: EstadoVida): number => Math.round(LABORATORIOS.base + LABORATORIOS.porTecnologia * (paisDe(e).n['tecnologia'] ?? 50));

/** O que cada área muda de verdade, em palavras (a tela mostra ao lado do quanto já mudou). */
export const O_QUE_MUDA: Record<AreaDaCiencia, string> = {
  saude: 'a saúde pública sobe, e o posto de saúde sai mais barato lá fora',
  vida: 'morre-se mais tarde, você inclusive',
  energia: 'o país cresce mais, e levar luz a outro país custa menos',
  alimento: 'a pobreza cai, e levar água e comida custa menos',
  clima: 'a saúde pública melhora com o ar e a água',
  computacao: 'a tecnologia do país sobe, e a escola vai junto',
  robotica: 'o país cresce mais',
  materiais: 'a tecnologia e a defesa sobem',
  mente: 'a educação sobe, e abrir escola custa menos',
  cidades: 'a violência cai, e o transporte custa menos',
  sociedade: 'a pobreza e a violência caem',
  espaco: 'o caminho para fora da Terra se abre',
};

const chaveDaLinha = (e: EstadoVida): [AreaDaCiencia, number] | null => {
  const [a, i] = txt(e, 'ciencia_linha').split('-');
  return a && i !== undefined && (AREAS_DA_CIENCIA as readonly string[]).includes(a) ? [a as AreaDaCiencia, Number(i)] : null;
};
export const linhaEscolhida = chaveDaLinha;

export interface AnoDaCiencia {
  verba: number;
  passos: number;
}
/** O bônus reservado para a pesquisa em cada empresa: quem paga os laboratórios primeiro, e o que ainda há no caixa. */
function guardados(e: EstadoVida): { x: Entidade; valor: number }[] {
  const labs = operadora(e);
  if (!labs) return [];
  // O save de antes não dizia em qual empresa estava: é o de quem paga os laboratórios.
  const semDono = txt(e, 'extra_de') === '' ? num(e, 'ciencia_extra') : 0;
  return [labs, ...empresasDe(e).filter((x) => x !== labs && !x.t['pais'])]
    .map((x) => ({ x, valor: Math.min(bonusGuardado(e, x) + (x === labs ? semDono : 0), Math.max(0, (x.n['caixa'] ?? 0) - garantiasDe(e, x))) }))
    .filter((g) => g.valor > 0);
}
export const bonusDaPesquisa = (e: EstadoVida): number => guardados(e).reduce((s, g) => s + g.valor, 0);

/** Os laboratórios gastam `valor` do bônus: sai de quem guarda, passando pelo caixa de quem paga. */
function gastarBonus(e: EstadoVida, reg: Mudanca[], labs: Entidade, valor: number): void {
  let falta = valor;
  for (const g of guardados(e)) {
    const v = Math.min(falta, g.valor);
    if (v < 0.5) break;
    falta -= v;
    if (g.x !== labs) {
      somar(e, reg, g.x.id, 'caixa', -v, 'bonus', labs.id);
      somar(e, reg, labs.id, 'caixa', v, 'bonus', g.x.id);
    }
    const daqui = Math.min(v, g.x.n['fr_bonus_ciencia'] ?? 0);
    if (daqui > 0) somar(e, reg, g.x.id, 'fr_bonus_ciencia', -daqui);
    if (v > daqui) porNum(e, reg, 'ciencia_extra', Math.max(0, Math.round(num(e, 'ciencia_extra') - (v - daqui))));
  }
}
/** Quanto a pesquisa pode gastar neste ano: a parte do caixa livre mais o bônus que quem joga mandou para ela. */
export function verbaDoAno(e: EstadoVida): number {
  const x = operadora(e);
  if (!x) return 0;
  return Math.min(livreDe(e, x) * verbaDaCiencia(e) + bonusDaPesquisa(e), pibDaqui(e) * 0.05);
}

export function anoDaCiencia(e: EstadoVida, c: Conteudo): void {
  const x = operadora(e);
  const royalties = num(e, 'royalties');
  if (!x || e.idade < 18) return;
  const reg: Mudanca[] = [];
  if (royalties >= 1) {
    receber(e, reg, x, royalties, 'mercado', 'patente');
    porNum(e, reg, 'royalties', Math.floor(royalties * 0.9));
    atualizarDona(e, c, reg, x);
  }
  let verba = verbaDoAno(e);
  const quemMandou = decisaoSobre(e, 'frente:bonus', 'pais.fr_ciencia_extra', ...guardados(e).map((g) => `${g.x.id}.fr_bonus_ciencia`));
  const recorrente = Math.min(verba, livreDe(e, x) * verbaDaCiencia(e));
  // Num ano sem passo nenhum, o que as patentes renderam ainda vai para o livro.
  const soPatentes = (): void => {
    if (reg.length > 0) contar(e, 'patentes', `As patentes renderam ${reais(royalties)}.`, 'recebeu das patentes', reg, decisaoSobre(e, 'frente:ciencia', 'pais.fr_ciencia_verba'), true);
  };
  if (!(verba > 0)) return soPatentes();
  const foco = txt(e, 'ciencia_area');
  const areas = AREAS_DA_CIENCIA.filter((a) => !foco || a === foco);
  const marcada = chaveDaLinha(e);
  // Um save de antes pode ter a linha de uma área e o foco em outra: o foco manda.
  // A escolhida que ainda não abriu manda pesquisar primeiro o que vem antes dela, mesmo em outra área.
  const escolhida = marcada && areas.includes(marcada[0]) ? porOndeComecar(e, c, marcada[0], marcada[1]) : null;
  // A fila: a linha escolhida primeiro, depois a mais barata das áreas em foco (um passo por linha e por ano).
  const fila = areas.flatMap((a) => Array.from({ length: 25 }, (_, i) => ({ a, i, custo: custoDoPasso(e, i, passosDa(e, a, i)) }))).filter((p) => faltaAntes(e, c, p.a, p.i).length === 0).sort((p, q) => p.custo - q.custo);
  if (escolhida) fila.unshift({ a: escolhida[0], i: escolhida[1], custo: custoDoPasso(e, escolhida[1], passosDa(e, escolhida[0], escolhida[1])) });
  const aberta = txt(e, 'ciencia_destino') === 'aberta';
  const feitas = new Set<string>();
  const peso = new Map<AreaDaCiencia, number>();
  const chegaram: { a: AreaDaCiencia; i: number; geracao: number }[] = [];
  let gasto = 0;
  let deramCerto = 0;
  let falharam = 0;
  let novas = 0;
  const maximo = ritmoDosLaboratorios(e);
  const falha = CHANCE_DE_FALHA * (1 - 0.6 * avancoDa(e, 'computacao'));
  for (const p of fila) {
    if (deramCerto + falharam >= maximo) break;
    const chave = `${p.a}-${p.i}`;
    if (feitas.has(chave) || p.custo > verba) continue;
    feitas.add(chave);
    verba -= p.custo;
    gasto += p.custo;
    if (aleatorio(e.rng) < falha) {
      falharam++;
      continue;
    }
    deramCerto++;
    const passos = passosDa(e, p.a, p.i) + 1;
    porNum(e, reg, `pq_${p.a}_${p.i}`, passos);
    peso.set(p.a, (peso.get(p.a) ?? 0) + 0.25 ** (geracaoDa(passos - 1) - 1) * (aberta ? 1.5 : 1));
    if (!aberta) novas += p.custo * 0.14;
    if (passos % 10 === 0) chegaram.push({ a: p.a, i: p.i, geracao: passos / 10 });
  }
  if (gasto <= 0) return soPatentes();
  // Do bônus sai só o que passou da verba de todo ano; o resto continua reservado.
  const doBonus = Math.max(0, gasto - recorrente);
  if (doBonus > 0) gastarBonus(e, reg, x, doBonus);
  pagar(e, reg, x, gasto, 'mercado', 'pesquisa');
  for (const [a, v] of peso) porNum(e, reg, `cie_${a}`, Math.round((num(e, `cie_${a}`) + v) * 100) / 100);
  if (novas >= 1) {
    porNum(e, reg, 'royalties', Math.round(cabe(e, num(e, 'royalties') + novas, 0.015)));
    atualizarDona(e, c, reg, x);
  }
  // Quem mandou pesquisar: a verba de todo ano ou, sem ela, o bônus.
  const daVerba = decisaoSobre(e, 'frente:ciencia', 'pais.fr_ciencia_verba');
  const causas = verbaDaCiencia(e) > 0 && daVerba.length > 0 ? daVerba : doBonus > 0 ? quemMandou : [];
  if (chegaram.length === 0) {
    contar(e, 'pesquisa', `Os laboratórios deram ${deramCerto} ${deramCerto === 1 ? 'passo' : 'passos'} com ${reais(gasto)}${falharam > 0 ? `, e ${falharam === 1 ? 'um teste não deu' : `${falharam} testes não deram`} certo` : ''}.`, 'pagou um ano de pesquisa', reg, causas, true);
    return;
  }
  // A linha que quem joga escolheu conta primeiro; senão, a mais difícil das que chegaram.
  const de = (y: (typeof chegaram)[number]): boolean => escolhida !== null && y.a === escolhida[0] && y.i === escolhida[1];
  const maior = chegaram.sort((p, q) => Number(de(q)) - Number(de(p)) || q.geracao - p.geracao || q.i - p.i)[0]!;
  const def = defArea(c, maior.a)!.linhas[maior.i]!;
  if (aberta) somar(e, reg, 'pais', 'aprovacao', 1, 'frente');
  const curado = maior.a === 'saude' || maior.a === 'vida' ? primeiroPaciente(e, reg) : '';
  const abre = umDe(e, ['Saiu do laboratório e chegou à rua', 'Dez anos de pergunta viraram resposta', 'Ficou pronto, e já parece óbvio', 'A última revisão passou'], maior.i);
  const texto =
    maior.geracao === 1
      ? `${abre}: ${minuscula(def.nome)}. Agora ${def.muda}.${curado}${aberta ? ' Você deixou a descoberta aberta, e qualquer um pode copiar.' : ''}`
      : `${def.nome}, ${maior.geracao}ª geração: o que já funcionava ficou melhor e mais barato.${curado}`;
  // Que linhas esta descoberta abriu: as que pediam por ela e agora não esperam mais nada.
  const abriu = maior.geracao === 1 ? c.frentes.areas.flatMap((a) => a.linhas.flatMap((l, i) => (l.depois?.includes(`${maior.a}.${maior.i}`) && passosDa(e, a.id as AreaDaCiencia, i) === 0 && faltaAntes(e, c, a.id as AreaDaCiencia, i).length === 0 ? [minuscula(l.nome)] : []))) : [];
  const caminho = abriu.length > 0 ? ` Com isso, dá para começar ${abriu.slice(0, 2).join(' e ')}.` : '';
  const daFila = de(maior) ? decisaoSobre(e, 'frente:ciencia', 'pais.ft_ciencia_linha') : [];
  contar(e, 'descoberta', `${texto}${chegaram.length > 1 ? ` No mesmo ano, mais ${chegaram.length - 1 === 1 ? 'uma linha chegou' : `${chegaram.length - 1} linhas chegaram`} ao fim.` : ''}${caminho}`, `a pesquisa que você pagou entregou: ${minuscula(def.nome)}`, reg, daFila.length > 0 ? daFila : causas);
}

/** "Vacina de RNA…" vira "vacina de RNA…" no meio da frase; a sigla fica como está. */
export const minuscula = (s: string): string => (/^[A-ZÁÉÍÓÚÂÊÔÃÕÇ]{2}/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1));

/** A descoberta da saúde acha alguém da vida de quem joga que está doente: a ciência deixa de ser número. */
function primeiroPaciente(e: EstadoVida, reg: Mudanca[]): string {
  const doente = Object.values(e.entidades).find((x) => x.tipo === 'pessoa' && x.id !== 'eu' && x.vivo !== false && x.q['doente'] && !/^(pet|rival|chefe|colega)/.test(x.id));
  if (!doente || aleatorio(e.rng) > 0.5) return '';
  perder(e, reg, doente.id, 'doente');
  somar(e, reg, doente.id, 'saude', 12, 'frente');
  return ` ${doente.nome} foi uma das primeiras pessoas a receber o tratamento, e melhorou.`;
}

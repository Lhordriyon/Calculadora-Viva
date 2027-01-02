/**
 * O que vem com a escolha: a linha embaixo do botão nas cenas de faculdade, de trabalho e de mudança de cidade. O efeito
 * roda numa cópia da vida, com as mesmas funções que valem quando se escolhe, e a linha diz o que saiu. Nada é gravado e
 * o sorteio da vida não anda. O que depende da sorte aparece como faixa.
 */
import { indiceDeSalarios } from './campos.ts';
import { carreiraDe, defCarreira, nomeDoCargo, noGenero, salarioDoCargo } from './carreira.ts';
import { PRIMEIRO_OFICIO } from './constantes.ts';
import type { Conteudo } from './conteudo.ts';
import { aplicarEfeitos } from './efeitos.ts';
import type { DefCarreira, Efeitos, Storylet } from './esquema.ts';
import { ANOS_DO_CURSO } from './regras.ts';
import { formatarDinheiro } from './texto.ts';
import type { EstadoVida } from './tipos.ts';

type Escolha = NonNullable<Storylet['escolhas']>[number];

/** Quantas vezes a cópia sorteia, para achar a faixa do que depende da sorte. */
const VEZES = 8;
const porMes = (v: number): string => formatarDinheiro(v / 12);
/** "R$ 9,8 a 86 mil/mês": a faixa numa linha só, no botão que já diz o curso. */
const curta = (a: string, b: string): string => (a.endsWith(' mil') && b.endsWith(' mil') ? `${a.slice(0, -4)} a ${b.replace(/^R\$\s/, '')}/mês` : `${a} a ${b}/mês`);

function ensaiar(e: EstadoVida, c: Conteudo, blocos: Efeitos[], ator: string | undefined, vez: number, s: Storylet): EstadoVida {
  const copia: EstadoVida = { ...e, entidades: structuredClone(e.entidades), agenda: [...e.agenda], vistos: { ...e.vistos }, historico: [...e.historico], rng: { s: (e.rng.s + vez * 7919) | 0 } };
  for (const ef of blocos) aplicarEfeitos(copia, c, ef, { origem: e.historico.at(-1)?.id ?? 0, ator, reg: [], valores: {}, trechos: s.trechos });
  return copia;
}

const nomes = (l: string[]): string => (l.length > 3 ? `${l.slice(0, 2).join(', ')} e mais ${l.length - 2}` : l.length > 1 ? `${l.slice(0, -1).join(', ')} e ${l.at(-1)}` : (l[0] ?? ''));

/** "de R$ 2 mil a R$ 3 mil/mês", ou um valor só: no botão, a unidade curta poupa uma linha da história. */
function faixa(valores: number[]): string {
  const [a, b] = [porMes(Math.min(...valores)), porMes(Math.max(...valores))];
  return a === b ? `${a}/mês` : `de ${a} a ${b}/mês`;
}

function doCurso(e: EstadoVida, c: Conteudo, curso: string, medicina: boolean): string | undefined {
  const quais = PRIMEIRO_OFICIO[curso] ?? [];
  const def = defCarreira(c, medicina ? 'medico' : quais.find((x) => x !== 'medico'));
  if (!def) return undefined;
  const indice = indiceDeSalarios(e);
  return `${medicina ? 6 : (ANOS_DO_CURSO[curso] ?? 4)} anos · ${curta(porMes(salarioDoCargo(def, 0) * indice), porMes(salarioDoCargo(def, def.cargos.length - 1) * indice))}`;
}

function daProfissao(e: EstadoVida, def: DefCarreira, comeca: number, chega: number): string {
  const nome = noGenero(def.nome, e.entidades['eu']!.genero);
  return `${nome.charAt(0).toUpperCase()}${nome.slice(1)}: de ${porMes(comeca)} a ${porMes(chega)}/mês`;
}

/** O curso técnico marca a prova do fim, e é ela que dá a vaga. */
function doTecnico(e: EstadoVida, c: Conteudo, ef: Efeitos): string | undefined {
  for (const a of ef.agendar ?? []) {
    for (const esc of c.porId.get(a.evento)?.escolhas ?? []) {
      const emprego = (esc.sucesso ?? esc.resultado)?.efeitos?.emprego;
      const def = typeof emprego === 'string' ? defCarreira(c, emprego) : undefined;
      if (def?.tecnico) return `${typeof a.em === 'number' ? a.em : a.em[0]} anos. ${daProfissao(e, def, salarioDoCargo(def, def.tecnico.nivel) * indiceDeSalarios(e), salarioDoCargo(def, def.cargos.length - 1) * indiceDeSalarios(e))}`;
    }
  }
  return undefined;
}

/** A linha de uma escolha, ou nada, quando ela não mexe com curso, emprego nem cidade. */
export function oQueVemDepois(e: EstadoVida, c: Conteudo, s: Storylet, esc: Escolha, ator: string | undefined): string | undefined {
  const certo = esc.resultado?.efeitos ?? esc.sucesso?.efeitos;
  const blocos = [esc.efeitos, certo].filter((x) => x !== undefined);
  const eu = e.entidades['eu']!;
  for (const ef of blocos) {
    const curso = ef['eu.curso'];
    if (curso && typeof curso === 'object' && 'definir' in curso) return doCurso(e, c, String(curso.definir), Boolean(ef.marcas?.includes('medicina')));
    if (ef.marcas?.includes('no_curso_tecnico')) return doTecnico(e, c, ef);
  }
  const emprego = blocos.some((x) => x.emprego);
  if (!emprego && !blocos.some((x) => x.mudarCidade)) return undefined;
  const vidas = Array.from({ length: VEZES }, (_, i) => ensaiar(e, c, blocos, ator, i, s));
  const partes: string[] = [];
  const hoje = eu.n['renda'] ?? 0;
  const rendas = vidas.map((v) => v.entidades['eu']!.n['renda'] ?? 0);
  const cidades = [...new Set(vidas.map((v) => v.entidades['lugar']!.nome))];
  const mudou = cidades.length > 1 || cidades[0] !== e.entidades['lugar']!.nome;
  if (emprego) {
    const cargos = [...new Set(vidas.map((v) => { const x = v.entidades['eu']!; const def = carreiraDe(v, c); return def ? nomeDoCargo(def, x.n['nivel'] ?? 0, x.genero) : ''; }))];
    const cargo = cargos.length === 1 && cargos[0] ? cargos[0] : 'A vaga que chamar';
    partes.push(`${cargo.charAt(0).toUpperCase()}${cargo.slice(1)}: ${faixa(rendas)}${hoje >= 1 ? ` (hoje, ${porMes(hoje)})` : ''}`);
  }
  if (mudou && cidades.length === 1 && !esc.texto.includes(cidades[0]!)) partes.push(cidades[0]!);
  if (mudou && e.idade >= 18) {
    if (!emprego && hoje >= 1 && rendas.some((r) => Math.abs(r - hoje) > hoje * 0.02)) partes.push(`ganha ${faixa(rendas)} (hoje, ${porMes(hoje)})`);
    const custo = eu.n['custo'] ?? 0;
    if (custo >= 1) partes.push(`gasta ${faixa(vidas.map((v) => v.entidades['eu']!.n['custo'] ?? 0))} (hoje, ${porMes(custo)})`);
  }
  if (mudou) {
    const longe = (v: EstadoVida, id: string): boolean => Boolean(v.entidades[id]?.q['mora_longe']);
    const ids = Object.keys(e.entidades).filter((id) => e.entidades[id]!.tipo === 'pessoa' && e.entidades[id]!.vivo !== false);
    const vao = ids.filter((id) => !longe(e, id) && vidas.every((v) => longe(v, id))).map((id) => e.entidades[id]!.nome);
    const voltam = ids.filter((id) => longe(e, id) && vidas.every((v) => v.entidades[id] && !longe(v, id))).map((id) => e.entidades[id]!.nome);
    if (vao.length > 0) partes.push(`longe de ${nomes(vao)}`);
    if (voltam.length > 0) partes.push(`perto de ${nomes(voltam)}`);
  }
  if (partes.length === 0) return undefined;
  const linha = partes.join(' · ');
  return esc.teste ? `Se der certo: ${linha.charAt(0).toLowerCase()}${linha.slice(1)}` : linha.charAt(0).toUpperCase() + linha.slice(1);
}

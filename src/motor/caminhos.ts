/**
 * O menu Agir: o que quem joga pode começar em qualquer ano (mudar de cidade ou de país, trocar de trabalho, entrar na
 * faculdade ou largar). Só monta a lista e a conta de cada passo, com as funções que valem na hora de fazer.
 */
import { carreiraDe, cargoDeEntrada, chanceDeEntrar, nomeDoCargo, noGenero, salarioDoCargo } from './carreira.ts';
import { indiceDeSalarios } from './campos.ts';
import { motivoParaNaoOperar, type Operacao } from './carteira.ts';
import type { Conteudo } from './conteudo.ts';
import type { DefCarreira } from './esquema.ts';
import { moraFora, nacaoOndeMora, salarioDaNacao } from './fora.ts';
import { acertarCidade } from './frase.ts';
import { anosDoCurso, chanceNaPublica, CURSOS_DA_MATRICULA, precoDaMatricula, type OperacaoMatricula } from './matricula.ts';
import { previaDaMudanca, type PreviaDaMudanca } from './mudanca.ts';
import { MENSALIDADE } from './regras.ts';
import { formatarDinheiro } from './texto.ts';
import type { EstadoVida } from './tipos.ts';

export type Rumo = 'cidade' | 'pais' | 'trabalho' | 'faculdade';
export const RUMOS: readonly Rumo[] = ['cidade', 'pais', 'trabalho', 'faculdade'];

/** Um passo que se pode dar neste ano, com o que ele custa em dinheiro, em tempo e em gente. */
export interface Passo {
  id: string;
  op: Operacao;
  titulo: string;
  /** A linha curta da lista. */
  linha: string;
  dinheiro: string[];
  tempo: string[];
  gente: string[];
  /** A chance de dar certo, em palavras com o número; vazia quando é certo. */
  chance: string;
  /** Por que não dá agora (ou null). */
  motivo: string | null;
}

const porMes = (anual: number): string => `${formatarDinheiro(anual / 12)} por mês`;
/** A forma curta, para a linha da lista. */
const noMes = (anual: number): string => `${formatarDinheiro(anual / 12)}/mês`;
const pct = (p: number): string => `${Math.round(p * 100)}%`;
const maiuscula = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);

function nomes(e: EstadoVida, ids: string[]): string {
  const l = ids.map((id) => e.entidades[id]?.nome ?? '').filter(Boolean);
  if (l.length > 3) return `${l.slice(0, 2).join(', ')} e mais ${l.length - 2}`;
  return l.length > 1 ? `${l.slice(0, -1).join(', ')} e ${l.at(-1)}` : (l[0] ?? '');
}

/** Quem criou você e soube primeiro da notícia. */
function paisVivos(e: EstadoVida): string {
  const x = ['mae', 'pai'].map((id) => e.entidades[id]).find((y) => y && y.vivo !== false && !y.q['ausente']);
  return x?.nome ?? '';
}

/** O passo de mudar de lugar: a prévia da mudança (mudanca.ts) em frases. */
function mudanca(e: EstadoVida, c: Conteudo, cidade: string, titulo?: string): Passo | null {
  const p: PreviaDaMudanca | null = previaDaMudanca(e, c, cidade);
  if (!p) return null;
  const op: Operacao = { tipo: 'mudar_cidade', cidade };
  const eu = e.entidades['eu']!;
  const par = e.entidades['amor'];
  const dinheiro = [`A mudança custa ${formatarDinheiro(p.preco + p.precoDoVisto)}${p.precoDoVisto > 0 ? `, com ${formatarDinheiro(p.precoDoVisto)} de visto` : ''}.`];
  if (e.idade >= 18) dinheiro.push(`As contas da casa lá: ${porMes(p.despesaLa)}${p.despesaHoje >= 1 ? ` (hoje, ${porMes(p.despesaHoje)})` : ''}.`);
  if (p.trabalho === 'fixo') dinheiro.push(`A sua renda continua em ${porMes(p.rendaHoje)}.`);
  else if (p.trabalho === 'procura') dinheiro.push(`Com trabalho na área, ganha ${porMes(p.rendaLa)} (hoje, ${porMes(p.rendaHoje)}). Se não achar, recomeça com ${porMes(p.rendaRecomeco)}.`);
  else if (p.trabalho === 'desempregado') dinheiro.push(`Se achar trabalho, ganha uns ${porMes(p.rendaLa)}.`);
  const tempo = ['São dois anos até dar para se mudar de novo.'];
  if (p.pais && eu.q['servidor']) tempo.push('Você deixa o concurso, e não volta por ele.');
  const gente: string[] = [];
  if (p.ficam.length > 0) gente.push(`Passa a morar longe de ${nomes(e, p.ficam)}.`);
  if (p.voltam.length > 0) gente.push(`Volta a morar perto de ${nomes(e, p.voltam)}.`);
  for (const x of p.naoVao) gente.push(`${e.entidades[x.quem]!.nome} não quer ir e fica com ${e.entidades[x.com]!.nome}.`);
  if (par && p.vao.includes('amor')) gente.push(`${par.nome} decide se vai. Se não quiser, ninguém vai.`);
  if (gente.length === 0) gente.push('Ninguém próximo fica para trás.');
  const chances = [
    p.visto && p.visto.chance < 1 ? `${pct(p.visto.chance)} de chance de sair o visto: ${p.visto.porque}` : '',
    p.trabalho === 'procura' || p.trabalho === 'desempregado' ? `${pct(p.chance)} de chance de achar trabalho${p.trabalho === 'procura' ? ' na sua área' : ''}` : '',
  ].filter(Boolean);
  return {
    id: `cidade:${cidade}`,
    op,
    titulo: titulo ?? (p.pais ? `${maiuscula(p.pais.nome)}` : `${p.cidade}, ${p.uf}`),
    linha: `${formatarDinheiro(p.preco + p.precoDoVisto)} para ir${e.idade >= 18 ? ` · contas de ${noMes(p.despesaLa)}` : ''}`,
    dinheiro,
    tempo,
    gente,
    chance: chances.length > 0 ? `${maiuscula(chances.join('; '))}.` : '',
    motivo: motivoParaNaoOperar(e, c, op),
  };
}

/** Para onde faz sentido ir: a terra, a cidade grande, onde sobra trabalho e onde a vida é barata. */
function cidades(e: EstadoVida, c: Conteudo): Passo[] {
  const eu = e.entidades['eu']!;
  const aqui = e.entidades['lugar']?.nome;
  const lista: [string, string][] = [];
  const por = (nome: string | undefined, porque: string): void => {
    if (nome && nome !== aqui && !lista.some(([x]) => x === nome)) lista.push([nome, porque]);
  };
  if (eu.q['longe_da_terra'] || moraFora(e)) por(eu.t['cidade_natal'], 'a sua terra');
  for (const en of ['mae', 'pai', 'filho', 'filho2']) if (e.entidades[en]?.vivo !== false && e.entidades[en]?.q['mora_longe']) por(e.entidades[en]!.t['cidade'], `onde mora ${e.entidades[en]!.nome}`);
  const previas = c.mundo.cidades.filter((x) => x.nome !== aqui).map((x) => previaDaMudanca(e, c, x.nome)).filter((x) => x !== null);
  const sobra = (p: PreviaDaMudanca): number => p.rendaLa * p.chance + p.rendaRecomeco * (1 - p.chance) - p.despesaLa;
  por(c.mundo.cidades.find((x) => x.marcas.includes('cidade_sp'))?.nome, 'a maior cidade do país');
  por([...previas].sort((a, b) => a.desemprego - b.desemprego)[0]?.cidade, 'onde mais sobra vaga');
  por([...previas].sort((a, b) => a.despesaLa - b.despesaLa)[0]?.cidade, 'onde a vida é mais barata');
  por([...previas].sort((a, b) => sobra(b) - sobra(a))[0]?.cidade, 'onde o dinheiro rende mais');
  return lista.slice(0, 5).map(([nome, porque]) => mudanca(e, c, nome, `${nome}: ${porque}`)).filter((x) => x !== null);
}

/** Para onde os brasileiros mais vão: os maiores destinos, com os que dão visto agora na frente. */
const DESTINOS = ['altohudson', 'lusitanianova', 'guaranesia', 'ilhadanevoa', 'terradosolcedo', 'lombardiaunida', 'iberiadosol', 'republicadoprata', 'grandeboreal', 'hansalivre'];
function paises(e: EstadoVida, c: Conteudo): Passo[] {
  const la = nacaoOndeMora(e, c)?.id;
  return DESTINOS.map((id) => c.frentes.nacoes.find((d) => d.id === id))
    .filter((d) => d !== undefined && d.id !== la)
    .slice(0, 7)
    .map((d) => mudanca(e, c, d!.cidade, `${maiuscula(d!.nome)}, em ${d!.cidade}`))
    .filter((x) => x !== null);
}

function trabalho(e: EstadoVida, c: Conteudo, def: DefCarreira): Passo {
  const eu = e.entidades['eu']!;
  const op: Operacao = { tipo: 'candidatar', carreira: def.id };
  const fora = nacaoOndeMora(e, c);
  const nivel = cargoDeEntrada(e, def);
  const salario = salarioDoCargo(def, nivel) * (fora ? salarioDaNacao(fora) : 1) * indiceDeSalarios(e);
  const topo = salarioDoCargo(def, def.cargos.length - 1) * (fora ? salarioDaNacao(fora) : 1) * indiceDeSalarios(e);
  const hoje = eu.n['renda'] ?? 0;
  const atual = carreiraDe(e, c);
  const tempo = [`Entra como ${nomeDoCargo(def, nivel, eu.genero)}, com ${def.cargos.length - 1 - nivel === 1 ? 'um degrau' : `${def.cargos.length - 1 - nivel} degraus`} até o topo.`];
  if (atual) tempo.push(`O cargo de ${nomeDoCargo(atual, eu.n['nivel'] ?? 0, eu.genero)} fica para trás.`);
  if (eu.q['servidor'] && !def.estavel) tempo.push('Você deixa a estabilidade do concurso.');
  const equipe = ['colega', 'chefe'].map((id) => e.entidades[id]).filter((x) => x && x.vivo !== false && x.t['trabalho']).map((x) => x!.id);
  return {
    id: `trabalho:${def.id}`,
    op,
    titulo: maiuscula(noGenero(def.nome, eu.genero)),
    linha: `${noMes(salario)} · ${pct(chanceDeEntrar(e, def))} de chance`,
    dinheiro: [`Começa com ${porMes(salario)}${hoje >= 1 ? ` (hoje, ${porMes(hoje)})` : ''}. No topo, ${porMes(topo)}.`],
    tempo,
    gente: [equipe.length > 0 && atual ? `${nomes(e, equipe)} ${equipe.length > 1 ? 'ficam' : 'fica'} no trabalho antigo.` : 'Ninguém próximo fica para trás.'],
    chance: `${pct(chanceDeEntrar(e, def))} de chance de passar. Se não passar, nada muda, e a próxima tentativa é no ano que vem.`,
    motivo: motivoParaNaoOperar(e, c, op),
  };
}

/** As vagas que dá para tentar: as que pagam mais do que hoje primeiro, pesadas pela chance. */
function trabalhos(e: EstadoVida, c: Conteudo): Passo[] {
  const abertas = c.mundo.carreiras.filter((d) => motivoParaNaoOperar(e, c, { tipo: 'candidatar', carreira: d.id }) === null);
  const nota = (d: DefCarreira): number => chanceDeEntrar(e, d) * salarioDoCargo(d, cargoDeEntrada(e, d));
  const ordem = abertas.sort((a, b) => nota(b) - nota(a));
  // Quatro com o pé no chão e um palco: a fama paga muito a pouca gente.
  const lista = [...ordem.filter((d) => !d.fama).slice(0, 4), ...ordem.filter((d) => d.fama).slice(0, 1)].map((d) => trabalho(e, c, d));
  if (motivoParaNaoOperar(e, c, { tipo: 'demitir' }) === null) {
    const eu = e.entidades['eu']!;
    lista.push({
      id: 'trabalho:demitir', op: { tipo: 'demitir' }, titulo: 'Pedir demissão', linha: 'a renda vai a zero até achar outra',
      dinheiro: [`Você deixa de ganhar ${porMes(eu.n['renda'] ?? 0)}. Pedindo demissão, não há seguro-desemprego.`],
      tempo: [eu.q['servidor'] ? 'A estabilidade do concurso não volta.' : 'O cargo fica para trás; quem volta à profissão entra um degrau abaixo.'], gente: ['A equipe fica.'], chance: '', motivo: null,
    });
  }
  return lista;
}

function curso(e: EstadoVida, c: Conteudo, op: OperacaoMatricula & { acao: 'entrar' }): Passo {
  const def = CURSOS_DA_MATRICULA.find((x) => x.id === op.curso)!;
  const publica = op.via === 'publica';
  const anos = anosDoCurso(op.curso);
  const trabalha = (e.entidades['eu']!.n['renda'] ?? 0) > 0;
  return {
    id: `faculdade:${op.curso}:${op.via}`,
    op,
    titulo: `${def.nome}, na ${publica ? 'pública' : 'particular'}`,
    linha: publica ? `sem mensalidade · ${pct(chanceNaPublica(e, op.curso))} de chance de passar` : `${noMes(MENSALIDADE)} · sem prova difícil`,
    dinheiro: [publica ? `A inscrição custa ${formatarDinheiro(precoDaMatricula(op))}. Não há mensalidade.` : `${formatarDinheiro(MENSALIDADE)} por ano, ${formatarDinheiro(MENSALIDADE * anos)} até o diploma.`],
    tempo: [`São ${anos} anos: você se forma aos ${e.idade + anos}.${trabalha ? ' Trabalhando junto, as notas sofrem.' : ''}`],
    gente: [paisVivos(e) ? `${paisVivos(e)} vai gostar.` : 'Ninguém próximo fica para trás.'],
    chance: publica ? `${pct(chanceNaPublica(e, op.curso))} de chance de passar. Se não passar, a próxima prova é no ano que vem.` : '',
    motivo: motivoParaNaoOperar(e, c, op),
  };
}

function estudos(e: EstadoVida, c: Conteudo): Passo[] {
  const eu = e.entidades['eu']!;
  if (eu.q['cursando']) {
    const op: Operacao = { tipo: 'faculdade', acao: 'largar' };
    const anos = e.ano - eu.q['cursando'].ano;
    return [{
      id: 'faculdade:largar', op, titulo: 'Largar a faculdade', linha: `${anos < 1 ? 'o primeiro ano' : anos === 1 ? 'um ano de aula' : `${anos} anos de aula`} que não ${anos > 1 ? 'viram' : 'vira'} diploma`,
      dinheiro: [eu.q['particular'] && !eu.q['bolsa_integral'] ? `Você deixa de pagar ${porMes(MENSALIDADE)}.` : 'Não muda a conta do mês.'],
      tempo: [`Anos que faltam para o diploma: ${Math.max(1, Number(eu.q['medicina'] ? 6 : (CURSOS_DA_MATRICULA.find((x) => x.area === eu.t['curso'] && x.id !== 'medicina') ? anosDoCurso(CURSOS_DA_MATRICULA.find((x) => x.area === eu.t['curso'] && x.id !== 'medicina')!.id) : 4)) - anos)}. Se voltar um dia, é do começo.`],
      gente: [paisVivos(e) ? `${paisVivos(e)} vai sentir.` : 'Ninguém espera por esse diploma além de você.'], chance: '', motivo: motivoParaNaoOperar(e, c, op),
    }];
  }
  if (eu.q['formado']) return [];
  const publicas = CURSOS_DA_MATRICULA.map((x) => curso(e, c, { tipo: 'faculdade', acao: 'entrar', curso: x.id, via: 'publica' }));
  const particulares = CURSOS_DA_MATRICULA.filter((x) => x.id !== 'medicina').map((x) => curso(e, c, { tipo: 'faculdade', acao: 'entrar', curso: x.id, via: 'particular' }));
  return [...publicas, ...particulares];
}

/** Os passos de um rumo, com os que dão para fazer agora na frente. */
export function passosDe(e: EstadoVida, c: Conteudo, rumo: Rumo): Passo[] {
  const lista = rumo === 'cidade' ? cidades(e, c) : rumo === 'pais' ? paises(e, c) : rumo === 'trabalho' ? trabalhos(e, c) : estudos(e, c);
  return lista.map((p) => ({ ...p, titulo: acertarCidade(p.titulo) })).sort((a, b) => Number(a.motivo !== null) - Number(b.motivo !== null));
}

/** Por que o rumo inteiro está fechado (a idade, o cargo, a aposentadoria), ou null se há algo para fazer nele. */
export function rumoFechado(e: EstadoVida, passos: readonly Passo[], rumo: Rumo): string | null {
  if (passos.some((p) => p.motivo === null)) return null;
  if (passos[0]) return passos[0].motivo;
  if (rumo === 'faculdade') return 'você já tem um diploma';
  return rumo === 'trabalho' ? (e.idade < 16 ? 'só a partir dos 16 anos' : e.entidades['eu']!.q['aposentado'] ? 'você já se aposentou' : 'nenhuma vaga aberta este ano; tente de novo no ano que vem') : 'nada aberto este ano';
}


/**
 * Entrar na faculdade e largar, por vontade de quem joga e em qualquer idade adulta. A pública tem prova; a particular
 * tem boleto. A matrícula é a mesma das cenas (as marcas `cursando`, `particular`), e a formatura vem pelo mesmo caminho.
 */
import { definirTexto, definirNumero, ganhar, perder, somar } from './livro.ts';
import { tirarDeQuemJoga } from './empresa.ts';
import { faltaNaMao } from './bolso.ts';
import { tentouEsteAno } from './carreira.ts';
import { moraFora } from './fora.ts';
import { ANOS_DO_CURSO, MENSALIDADE } from './regras.ts';
import { aleatorio } from './rng.ts';
import { formatarDinheiro } from './texto.ts';
import type { Entidade, EstadoVida, Mudanca } from './tipos.ts';

/** Os cursos que se escolhem, com a área do diploma e a nota que a prova da pública pede. */
export const CURSOS_DA_MATRICULA = [
  { id: 'medicina', area: 'saude', nome: 'Medicina', dificuldade: 88 },
  { id: 'saude', area: 'saude', nome: 'Enfermagem', dificuldade: 58 },
  { id: 'direito', area: 'direito', nome: 'Direito', dificuldade: 68 },
  { id: 'engenharia', area: 'engenharia', nome: 'Engenharia', dificuldade: 66 },
  { id: 'tecnologia', area: 'tecnologia', nome: 'Computação', dificuldade: 64 },
  { id: 'negocios', area: 'negocios', nome: 'Administração', dificuldade: 54 },
  { id: 'educacao', area: 'educacao', nome: 'Pedagogia', dificuldade: 48 },
  { id: 'artes', area: 'artes', nome: 'Comunicação', dificuldade: 54 },
] as const;
export type CursoDaMatricula = (typeof CURSOS_DA_MATRICULA)[number]['id'];

export type OperacaoMatricula = { tipo: 'faculdade'; acao: 'entrar'; curso: CursoDaMatricula; via: 'publica' | 'particular' } | { tipo: 'faculdade'; acao: 'largar' };

/** A inscrição na prova da pública. */
export const INSCRICAO = 85;
const IDADES = [17, 70] as const;
const cursoDe = (id: string) => CURSOS_DA_MATRICULA.find((x) => x.id === id);

export const anosDoCurso = (id: CursoDaMatricula): number => (id === 'medicina' ? 6 : (ANOS_DO_CURSO[id] ?? 4));

/** A chance de passar na pública: a mesma conta das provas das cenas. */
export function chanceNaPublica(e: EstadoVida, id: CursoDaMatricula): number {
  return Math.min(0.95, Math.max(0.05, 0.5 + ((e.entidades['eu']!.n['inteligencia'] ?? 50) - cursoDe(id)!.dificuldade) / 50));
}

/** O que sai do bolso no primeiro ano. */
export const precoDaMatricula = (op: OperacaoMatricula): number => (op.acao === 'largar' ? 0 : op.via === 'particular' ? MENSALIDADE : INSCRICAO);

export function motivoParaNaoMatricular(e: EstadoVida, op: OperacaoMatricula): string | null {
  const eu = e.entidades['eu']!;
  if (op.acao === 'largar') return eu.q['cursando'] ? null : 'você não está na faculdade';
  if (e.idade < IDADES[0]) return `só a partir dos ${IDADES[0]} anos`;
  if (e.idade > IDADES[1]) return `a prova vai até os ${IDADES[1]} anos`;
  if (!cursoDe(op.curso)) return 'escolha o curso';
  if (eu.q['cursando']) return 'você já está na faculdade';
  if (eu.q['formado']) return 'você já tem um diploma';
  if (eu.q['no_curso_tecnico']) return 'você está no curso técnico';
  if (moraFora(e)) return 'só no Brasil';
  if (op.via === 'particular' && op.curso === 'medicina') return 'medicina particular custa R$ 10 mil por mês';
  if (tentouEsteAno(e, 'faculdade:entrar')) return 'uma prova por ano';
  return faltaNaMao(e, precoDaMatricula(op));
}

/** Quem criou você e está por perto da notícia. */
const pais = (e: EstadoVida): Entidade[] => ['mae', 'pai'].map((id) => e.entidades[id]).filter((x): x is Entidade => x !== undefined && x.vivo !== false && !x.q['ausente']);

export function operarMatricula(e: EstadoVida, op: OperacaoMatricula, reg: Mudanca[], origem: number): { texto: string; resumo: string } {
  const eu = e.entidades['eu']!;
  const familia = pais(e);
  if (op.acao === 'largar') {
    const anos = e.ano - eu.q['cursando']!.ano;
    for (const m of ['cursando', 'medicina', 'particular', 'faculdade_da_familia', 'bolsa_integral']) perder(e, reg, 'eu', m);
    ganhar(e, reg, 'eu', 'largou_faculdade', origem);
    e.agenda = e.agenda.filter((a) => a.evento !== 'jubilamento');
    somar(e, reg, 'eu', 'felicidade', 2);
    for (const p of familia) somar(e, reg, p.id, 'vinculo', -4);
    const quem = familia[0]?.nome;
    return {
      texto: `Você trancou a matrícula ${anos < 1 ? 'antes de decorar o caminho da biblioteca' : `depois de ${anos === 1 ? 'um ano' : `${anos} anos`} de aula`} e não voltou. ${quem ? `${quem} perguntou se era só um semestre.` : 'Ninguém veio perguntar por quê.'} Sobrou tempo, e o diploma ficou para outra pessoa.`,
      resumo: 'largou a faculdade',
    };
  }
  const curso = cursoDe(op.curso)!;
  tirarDeQuemJoga(e, reg, precoDaMatricula(op), 'mercado');
  if (op.via === 'publica' && aleatorio(e.rng) >= chanceNaPublica(e, op.curso)) {
    somar(e, reg, 'eu', 'felicidade', -3);
    somar(e, reg, 'eu', 'inteligencia', 1);
    return { texto: `Você fez a prova para ${curso.nome} na pública e não passou. A lista tinha dois mil nomes, e você leu duas vezes para ter certeza. A próxima é no ano que vem.`, resumo: `tentou ${curso.nome} na pública e não passou` };
  }
  for (const m of ['trabalhou_cedo', 'largou_faculdade', 'medicina']) perder(e, reg, 'eu', m);
  ganhar(e, reg, 'eu', 'cursando', origem);
  if (op.via === 'particular') ganhar(e, reg, 'eu', 'particular', origem);
  if (op.curso === 'medicina') ganhar(e, reg, 'eu', 'medicina', origem);
  definirTexto(e, reg, 'eu', 'curso', curso.area);
  definirNumero(e, reg, 'eu', 'notas', 50);
  somar(e, reg, 'eu', 'felicidade', 4);
  for (const p of familia) somar(e, reg, p.id, 'vinculo', 3);
  const quem = familia[0]?.nome;
  const fala = quem ? ` ${quem} contou para o prédio inteiro.` : '';
  return op.via === 'publica'
    ? { texto: `Passou em ${curso.nome} na universidade pública!${fala} São ${anosDoCurso(op.curso)} anos, sem mensalidade.`, resumo: `entrou em ${curso.nome} na pública` }
    : { texto: `Matrícula feita em ${curso.nome}, à noite.${fala} São ${anosDoCurso(op.curso)} anos, com boleto de ${formatarDinheiro(MENSALIDADE / 12)} todo mês.`, resumo: `entrou em ${curso.nome} na particular` };
}

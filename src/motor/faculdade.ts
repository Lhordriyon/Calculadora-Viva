/**
 * A faculdade por dentro: as notas de cada ano (o talento, o trabalho e as escolhas), a mensalidade de quem paga, o
 * último aviso de quem vai mal e o que o histórico leva para o primeiro emprego. Não sorteia nada.
 */
import type { Conteudo } from './conteudo.ts';
import { naArea } from './campos.ts';
import { movimentar } from './economia.ts';
import { moraFora } from './fora.ts';
import { ganhar, perder, somar } from './livro.ts';
import { ANOS_DO_DIPLOMA_NOVO, AVISO_DE_JUBILAMENTO, MENSALIDADE, NOTAS_NO_NOME, NOTAS_PARADAS, NOTAS_POR_ANO, PESO_DE_TER_COLADO, PESO_DO_BOM_ESTAGIO, PESO_DO_TRABALHO_NAS_NOTAS } from './regras.ts';
import type { EstadoVida, Mudanca } from './tipos.ts';

/** As notas para onde o ano puxa: o talento, menos o cansaço de quem trabalha e estuda. */
export function alvoDasNotas(e: EstadoVida): number {
  const eu = e.entidades['eu']!;
  return Math.max(0, Math.min(100, NOTAS_PARADAS + (eu.n['inteligencia'] ?? 50) * 0.7 - ((eu.n['renda'] ?? 0) > 0 ? PESO_DO_TRABALHO_NAS_NOTAS : 0)));
}

/** A mensalidade que a família prometeu sai do bolso dos pais. Quando ele não alcança, o boleto muda de nome: é de quem estuda. */
function aFamiliaPaga(e: EstadoVida, reg: Mudanca[], escola: string): void {
  const quem = ['mae', 'pai']
    .map((p) => e.entidades[p])
    .filter((x) => x !== undefined && x.vivo !== false && !x.q['ausente'] && (x.n['dinheiro'] ?? 0) >= MENSALIDADE)
    .sort((a, b) => (b!.n['dinheiro'] ?? 0) - (a!.n['dinheiro'] ?? 0))[0];
  if (quem) {
    somar(e, reg, quem.id, 'dinheiro', -MENSALIDADE, 'faculdade', escola);
    return;
  }
  const eu = e.entidades['eu']!;
  const causa = eu.q['faculdade_da_familia']!.causa;
  perder(e, reg, 'eu', 'faculdade_da_familia', 'faculdade');
  ganhar(e, reg, 'eu', 'particular', causa, 'faculdade');
}

export function anoDaFaculdade(e: EstadoVida, _c: Conteudo, reg: Mudanca[]): void {
  const eu = e.entidades['eu']!;
  const cursando = eu.q['cursando'];
  if (!cursando || !eu.t['curso']) return;
  const notas = eu.n['notas'] ?? 50;
  somar(e, reg, 'eu', 'notas', (alvoDasNotas(e) - notas) * NOTAS_POR_ANO, 'faculdade');
  const escola = moraFora(e) ? 'exterior' : 'mercado';
  if (eu.q['particular']) {
    if (!eu.q['bolsa_integral']) movimentar(e, reg, { dinheiro: -MENSALIDADE, contraparte: escola }, 'eu', 'faculdade');
  } else if (eu.q['faculdade_da_familia']?.ano === cursando.ano) aFamiliaPaga(e, reg, escola);
  // O último aviso vem uma vez por curso, com a matrícula de causa.
  const avisado = e.agenda.some((a) => a.evento === 'jubilamento') || e.historico.some((h) => h.ref === 'jubilamento' && h.ano >= cursando.ano);
  if (!avisado && e.ano - cursando.ano >= 2 && (eu.n['notas'] ?? 50) < AVISO_DE_JUBILAMENTO) {
    e.agenda.push({ evento: 'jubilamento', ano: e.ano, origem: cursando.causa });
  }
}

/** Com o diploma novo, quem contrata ainda pergunta das notas e do estágio: elas são o nome de quem não tem nome. */
export function nomeDoDiploma(e: EstadoVida): number {
  const eu = e.entidades['eu']!;
  const formado = eu.q['formado'];
  if (!formado || naArea(eu) || e.ano - formado.ano > ANOS_DO_DIPLOMA_NOVO) return 0;
  return ((eu.n['notas'] ?? 50) - 50) * NOTAS_NO_NOME + (eu.q['bom_estagio'] ? PESO_DO_BOM_ESTAGIO : 0) - (eu.q['colou_na_faculdade'] ? PESO_DE_TER_COLADO : 0);
}

/** O que falam das suas notas, em palavras (a folha Carreira). */
export function fraseDasNotas(notas: number): string {
  if (notas >= 78) return 'As suas notas viraram assunto de corredor.';
  if (notas >= 60) return 'As notas vão bem.';
  if (notas >= 40) return 'As notas passam, sem folga.';
  return 'As notas vão mal, e a faculdade já percebeu.';
}

/** O curso pelo nome que quem joga escolheu ("Engenharia", "Direito"), tirado do livro; minúsculo, para o meio da frase. */
export function nomeDoCurso(e: EstadoVida): string {
  // A saúde é uma área: o diploma abre a enfermagem, o consultório, a clínica e a veterinária, e quem diz a profissão é a vaga. Só a medicina tem nome próprio.
  const eu = e.entidades['eu']!;
  if (eu.t['curso'] === 'saude') return eu.q['medicina'] ? 'medicina' : 'saúde';
  const h = e.historico.findLast((x) => x.escolha && x.mudancas?.some((m) => m.c === 'eu.curso' && m.t));
  return h?.ref?.startsWith('curso_nota') ? h.escolha!.texto.toLowerCase() : (NOME_DA_AREA[e.entidades['eu']!.t['curso'] ?? ''] ?? '');
}
/** Quem chegou à história com o diploma (quem herda) não escolheu o curso numa cena: vale a área dele. */
const NOME_DA_AREA: Record<string, string> = { saude: 'saúde', tecnologia: 'sistemas de informação', educacao: 'pedagogia', negocios: 'administração', direito: 'direito', engenharia: 'engenharia', artes: 'artes visuais' };

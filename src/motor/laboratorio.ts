import { empresasDe } from './campos.ts';
import { aEmpresa } from './empresa.ts';
import { ENSAIOS, ensaio, type Cadeira, type Ensaio, type Ramo } from './fronteiras.ts';
import { definirNumero, definirTexto, lancar, novaEntrada, somar } from './livro.ts';
import { reserva, sisicAtivo } from './mandato-sisic.ts';
import { misturar } from './rng.ts';
import { formatarDinheiro as reais } from './texto.ts';
import type { Entidade, EstadoVida, Mudanca } from './tipos.ts';

export const pais = (e: EstadoVida) => e.entidades['pais']!;
export const eu = (e: EstadoVida) => e.entidades['eu']!;
export const cadeira = (e: EstadoVida, id: Cadeira) => eu(e).t['pasta_' + id] === 'sim';
export const passos = (e: EstadoVida, id: string) => pais(e).n['estudo_' + id] ?? 0;
export const descobriu = (e: EstadoVida, id: string) => passos(e, id) >= (ensaio(id)?.meta ?? Infinity);
export const prontas = (e: EstadoVida) => ENSAIOS.filter(p => descobriu(e, p.id));
export const faltam = (e: EstadoVida, p: Ensaio) => p.precisa.filter(x => !descobriu(e, x));
export const dinheiroLivre = (e: EstadoVida, x: Entidade) => Math.max(0, (x.n['caixa'] ?? 0) - reserva(e, x));
export const grupo = (e: EstadoVida) => empresasDe(e).filter(x => !x.q['holding']);
export const unidade = (e: EstadoVida, r: Ramo) => grupo(e).find(x => x.t['nucleo'] === r);
export const financiadora = (e: EstadoVida) => grupo(e).sort((a, b) => dinheiroLivre(e, b) - dinheiroLivre(e, a))[0];
export const sorte = (e: EstadoVida, chave: number) => misturar(e.semente, e.ano, chave) % 100;
export const causas = (e: EstadoVida, refs: string[]) => [...new Set(refs.map(ref => e.historico.findLast(h => h.ref === ref)?.id).filter((id): id is number => id !== undefined))];

/** Como uma experiência dá errado: cada tentativa da vida conta de um jeito. */
const ERROS_DE_LABORATORIO = [
  'O teste deu certo na segunda-feira e nunca mais.',
  'O resultado bonito era um cabo solto.',
  'Funcionou com todo mundo da equipe e com ninguém de fora.',
  'Refizeram a conta três vezes, e nas três ela apontou para o começo.',
  'Descobriram um jeito que não funciona, e mais dois parecidos.',
  'A chuva entrou pelo teto do laboratório e levou seis meses de caderno.',
  'Uma pesquisadora provou que a pergunta estava errada. Ganhou um bolo, e todo mundo ganhou mais um ano de trabalho.',
  'O protótipo passou em tudo, menos na mão de quem ia usar.',
];

/** O andamento de rotina: fica no livro, com as contas, e fora da linha do tempo. */
const MIUDEZA = /^(oficina|linha|oferta):(?!viagem)/;
/**
 * O que aconteceu, com a causa de verdade. `por` são só decisões capazes de levar a isto, e quem conta é a última delas:
 * o que veio antes foi trocado por ela. `extras` são entradas que pesaram na conta (uma marca lida na hora). Sem causa
 * conhecida, a notícia sai sem porquê, em vez de apontar o assunto mais parecido.
 */
export function noticia(e: EstadoVida, ref: string, texto: string, por: string[], reg: Mudanca[] = [], extras: number[] = []) {
  const decisao = Math.max(-1, ...causas(e, por));
  const ids = [...new Set([...(decisao >= 0 ? [decisao] : []), ...extras])];
  const h = novaEntrada(e, { tipo: 'regra', causa: 'regra', ref, texto, resumo: texto.split('.')[0]!, ...(ids.length ? { causas: ids } : {}), ...(MIUDEZA.test(ref) ? { calada: true as const } : {}) });
  lancar(e, h, reg);
}

export function proposta(e: EstadoVida, p: Ensaio) {
  const empresa = financiadora(e);
  const disponivel = empresa ? dinheiroLivre(e, empresa) : 0;
  const feitos = passos(e, p.id);
  const apoio = (pais(e).n['tecnologia'] ?? 0) >= 65 || !!pais(e).q['patente'];
  const cadeia = !!unidade(e, p.ramo);
  const revisao = cadeira(e, 'pesquisa');
  const custo = Math.round(p.custo * (1 - (cadeia ? 0.15 : 0) - (apoio ? 0.1 : 0)));
  const n = pais(e).n;
  const ia = descobriu(e, 'iris');
  const memoria = Math.min(8, n['falhas_h'] ?? 0);
  const risco = Math.max(2, Math.ceil((12 + (p.meta - 2) * 3 + (pais(e).q['crise'] ? 10 : 0) - (ia ? 5 + memoria : 0)) * (revisao ? 0.5 : 1)));
  const passo = Math.min(p.meta - feitos, 1 + Number(descobriu(e, 'atlas')) + Number(apoio && ia)
    + Number(!!pais(e).n.cap_ensino && p.ramo === 'vida') + Number(!!pais(e).n.cap_robo && p.ramo === 'rede'));
  const portas = ENSAIOS.filter(x => x.precisa.includes(p.id)).length;
  const urgencia = (p.id === 'agua' && (n['saude'] ?? 50) < 55) || (p.id === 'pulso' && (eu(e).n['saude'] ?? 50) < 60);
  const nota = (1 + portas + Number(cadeia) * 2 + Number(urgencia) * 5 + Number(p.id === 'iris') * 2) *
    (100 - risco) / (custo * Math.ceil((p.meta - feitos) / Math.max(1, passo)));
  const motivo = feitos >= p.meta ? 'já entregue' : faltam(e, p).length ? 'faltam descobertas anteriores' :
    !empresa ? 'abra uma empresa' :
    custo > disponivel ? 'faltam ' + reais(custo - disponivel) + ' acima da reserva' : '';
  return { p, empresa, disponivel, custo, risco, passo, portas, urgencia, nota, motivo, apoio, cadeia };
}

export function candidatas(e: EstadoVida) {
  return ENSAIOS.filter(p => !descobriu(e, p.id) && !faltam(e, p).length)
    .map(p => proposta(e, p)).sort((a, b) => Number(!!a.motivo) - Number(!!b.motivo) || b.nota - a.nota);
}
export const teto = (e: EstadoVida) => eu(e).n['teto_h'] ?? 0;
export function emCurso(e: EstadoVida) {
  const p = ensaio(eu(e).t['projeto_h']);
  if (p && !descobriu(e, p.id)) return proposta(e, p);
  if (teto(e) && sisicAtivo(e)) return candidatas(e).find(x => x.custo <= teto(e) && !x.motivo);
  return undefined;
}

export function anoDoLaboratorio(e: EstadoVida, reg: Mudanca[]) {
  if (e.idade < 18 || (!eu(e).t['projeto_h'] && !teto(e))) return;
  const a = emCurso(e);
  const relatar = (s: string) => definirTexto(e, reg, 'eu', 'relatorio_h', s);
  if (!a || a.motivo || !a.empresa) {
    relatar(a?.motivo || (!sisicAtivo(e) ? 'O mandato do conselho está suspenso.' :
      prontas(e).length === ENSAIOS.length ? 'O consórcio está pronto.' : 'Nenhuma pesquisa cabe no dinheiro que sobra.'));
    return;
  }
  const { p, custo, risco, passo, empresa } = a;
  const falhou = sorte(e, 500 + ENSAIOS.indexOf(p)) < risco;
  const r: Mudanca[] = [];
  somar(e, r, empresa.id, 'caixa', -custo, 'laboratorio', 'mercado');
  somar(e, r, empresa.id, 'lucro', -custo, 'laboratorio');
  somar(e, r, empresa.id, 'valor', -custo, 'laboratorio');
  somar(e, r, 'pais', 'investido_h', custo);
  const origem = eu(e).t['projeto_h'] === p.id ? ['horizonte:estudar'] : ['horizonte:mandato', 'governanca:sisic'];
  const pago = aEmpresa(empresa, 'A') + ' investiu ' + reais(custo) + '.';
  if (falhou) {
    somar(e, r, 'pais', 'falhas_h', 1);
    // A falha não se conta duas vezes do mesmo jeito: anda uma frase a cada tentativa desta vida.
    const erros = pais(e).n['falhas_h'] ?? 0;
    const relato = '“' + p.nome + '” não saiu do lugar este ano. ' + ERROS_DE_LABORATORIO[(erros + ENSAIOS.indexOf(p)) % ERROS_DE_LABORATORIO.length]! + ' ' + pago + (descobriu(e, 'iris') ? ' Íris anotou o erro para não repetir.' : '');
    relatar(relato);
    // A experiência que o conselho escolheu e não deu certo é rotina de laboratório: fica no relatório, sem virar notícia da vida.
    if (eu(e).t['projeto_h'] !== p.id) {
      reg.push(...r);
      return;
    }
    noticia(e, 'laboratorio:' + p.id, relato, origem, r);
    return;
  }
  somar(e, r, 'pais', 'estudo_' + p.id, passo);
  relatar(p.nome + ': ' + passos(e, p.id) + ' de ' + p.meta + ' etapas. ' + pago);
  if (!descobriu(e, p.id)) {
    // As medições rotineiras ficam no fechamento. Só a descoberta ganha uma cena.
    reg.push(...r);
    return;
  }
  definirTexto(e, r, 'eu', 'projeto_h', '');
  definirNumero(e, r, 'pais', 'ano_' + p.id, e.ano);
  somar(e, r, 'pais', 'tecnologia', 0.15);
  if (p.id === 'agua') somar(e, r, 'pais', 'saude', 0.05);
  noticia(e, 'descoberta:' + p.id, p.nome + '. ' + p.cena, origem, r);
}

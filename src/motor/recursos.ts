/**
 * O recurso (I-553): a remessa que deixaria a folha de uma subsidiária descoberta pode ser contestada por quem a dirige.
 * O dinheiro não anda enquanto ninguém decide, e quem decide é o conselho fiscal: nem quem deu a ordem, nem quem a
 * contestou. Prazo vencido não vale como assinatura: fica como estava.
 *
 * Só para cima, da subsidiária para a controladora. Da sua empresa para a sua conta, e da controladora para baixo, nada
 * muda. O conselho e a dupla do valor já guardam mais do que isto antes de mandar (mandato-sisic.ts › reserva, valor.ts).
 */
import { caixaSolto, donaDe, empresasDe, refDaEmpresa } from './campos.ts';
import type { Conteudo } from './conteudo.ts';
import { ceoDe } from './governanca.ts';
import { controladoraEmpresa, operarGrupo, type OperacaoGrupo } from './grupo.ts';
import { definirTexto, lancar, novaEntrada, somar } from './livro.ts';
import { folhaDoAno } from './negocio.ts';
import { aleatorio, criarRng, misturar, sortear } from './rng.ts';
import { aEmpresa } from './empresa.ts';
import { formatarDinheiro } from './texto.ts';
import type { Entidade, EstadoVida, Mudanca } from './tipos.ts';

/** Quantos meses de folha a subsidiária pode exigir antes de mandar o caixa. */
export const MESES_DE_FOLHA = 3;
/** Quantos anos o conselho fiscal tem para assinar. */
export const PRAZO_DO_RECURSO = 2;

export interface OperacaoRecurso {
  tipo: 'retirarOrdem';
  empresa: string;
}
export const ehOperacaoDeRecurso = (op: { tipo: string }): op is OperacaoRecurso => op.tipo === 'retirarOrdem';

export const folhaProtegida = (e: EstadoVida, c: Conteudo, emp: Entidade): number => (emp.q['holding'] ? 0 : (folhaDoAno(e, c, emp) * MESES_DE_FOLHA) / 12);
/** Quanto sobe na hora, sem ninguém contestar. */
export const passaNaHora = (e: EstadoVida, c: Conteudo, emp: Entidade): number => Math.max(0, Math.floor(caixaSolto(e, emp) - folhaProtegida(e, c, emp)));

/** A ordem de quem joga que a subsidiária contesta. */
export function contestada(e: EstadoVida, c: Conteudo, op: OperacaoGrupo): boolean {
  if (op.tipo !== 'transferirCaixa' || op.para === 'eu') return false;
  const de = e.entidades[op.de];
  const para = e.entidades[op.para];
  return !!de && !!para && !de.q['holding'] && donaDe(de) === refDaEmpresa(para) && op.valor > passaNaHora(e, c, de) + 0.5;
}

/** Quem assina pelo conselho fiscal: o nome sai do sorteio da vida, e nunca é o de quem dirige a empresa. */
export function fiscalDe(e: EstadoVida, c: Conteudo, emp: Entidade): { nome: string; genero: 'f' | 'm' } {
  const rng = criarRng(misturar(e.semente, emp.registro ?? 0, 5519));
  const genero = aleatorio(rng) < 0.5 ? 'f' : 'm';
  const daCasa = new Set([...(ceoDe(e, c, emp)?.nome.split(' ') ?? []), ...e.sobrenome.split(' ')]);
  const livres = (lista: readonly string[]): string[] => lista.filter((x) => !daCasa.has(x));
  return { nome: `${sortear(rng, livres(c.mundo.nomes[genero]))} ${sortear(rng, livres(c.mundo.sobrenomes))}`, genero };
}
const fiscal = (e: EstadoVida, c: Conteudo, emp: Entidade): string => {
  const f = fiscalDe(e, c, emp);
  return `${f.genero === 'f' ? 'a conselheira' : 'o conselheiro'} fiscal ${f.nome}`;
};
const maiuscula = (t: string): string => t[0]!.toUpperCase() + t.slice(1);

/** A ordem da empresa que ainda espera resposta: uma por vez. */
const abertoDe = (e: EstadoVida, emp: Entidade): Entidade | undefined => Object.values(e.entidades).find((x) => x.tipo === 'recurso' && x.t['empresa'] === refDaEmpresa(emp));
/** A entrada que deu a ordem está no nome do recurso. */
const ordemDe = (x: Entidade): number => Number(x.id.slice(3));
export function recursoDe(e: EstadoVida, c: Conteudo, emp: Entidade): { valor: number; prazo: number; quem: string } | undefined {
  const x = abertoDe(e, emp);
  return x && { valor: x.n['valor'] ?? 0, prazo: x.n['prazo'] ?? e.ano, quem: fiscal(e, c, emp) };
}

export function motivoParaNaoRecorrer(e: EstadoVida, c: Conteudo, op: OperacaoGrupo): string | null {
  if (op.tipo !== 'transferirCaixa') return null;
  const emp = e.entidades[op.de];
  return emp && contestada(e, c, op) && recursoDe(e, c, emp) ? `já há uma ordem ${aEmpresa(emp, 'da')} esperando o conselho fiscal; passa na hora até ${formatarDinheiro(passaNaHora(e, c, emp))}` : null;
}

/** A ordem fica no papel: o dinheiro continua na subsidiária até alguém que não deu a ordem decidir. */
export function abrirRecurso(e: EstadoVida, c: Conteudo, op: OperacaoGrupo & { tipo: 'transferirCaixa' }, reg: Mudanca[], origem: number): { texto: string; resumo: string } {
  const emp = e.entidades[op.de]!;
  const id = `rec${origem}`;
  e.entidades[id] = { id, tipo: 'recurso', nome: emp.nome, nascimento: e.ano, vivo: true, n: {}, t: {}, q: {} };
  definirTexto(e, reg, id, 'empresa', refDaEmpresa(emp));
  somar(e, reg, id, 'valor', Math.floor(op.valor));
  somar(e, reg, id, 'prazo', e.ano + PRAZO_DO_RECURSO);
  const ceo = ceoDe(e, c, emp);
  const quem = ceo ? `${ceo.nome}, que dirige ${aEmpresa(emp)},` : `A diretoria ${aEmpresa(emp, 'da')}`;
  return {
    texto: `${quem} contestou a remessa de ${formatarDinheiro(op.valor)}: ela deixaria sem cobertura os ${formatarDinheiro(folhaProtegida(e, c, emp))} de ${MESES_DE_FOLHA} meses de folha. Quem decide é ${fiscal(e, c, emp)}, até ${e.ano + PRAZO_DO_RECURSO}. Até lá, o dinheiro fica onde está.`,
    resumo: `mandou subir ${formatarDinheiro(op.valor)} ${aEmpresa(emp, 'da')} e ouviu um recurso`,
  };
}

function fechar(e: EstadoVida, reg: Mudanca[], x: Entidade, fecho: string): void {
  somar(e, reg, x.id, 'valor', -(x.n['valor'] ?? 0), fecho);
  somar(e, reg, x.id, 'prazo', -(x.n['prazo'] ?? 0), fecho);
  definirTexto(e, reg, x.id, 'empresa', '', fecho);
  delete e.entidades[x.id];
}

export function motivoParaNaoRetirar(e: EstadoVida, op: OperacaoRecurso): string | null {
  const emp = e.entidades[op.empresa];
  return emp && abertoDe(e, emp) ? null : 'não há ordem esperando resposta';
}
export function retirarOrdem(e: EstadoVida, op: OperacaoRecurso, reg: Mudanca[]): { texto: string; resumo: string; causas: number[] } {
  const emp = e.entidades[op.empresa]!;
  const x = abertoDe(e, emp)!;
  fechar(e, reg, x, 'retirado');
  return { texto: `Você retirou a ordem. O caixa ${aEmpresa(emp, 'da')} fica na empresa.`, resumo: `retirou a ordem de mandar o caixa ${aEmpresa(emp, 'da')}`, causas: [ordemDe(x)] };
}

/** O conselho fiscal lê o ano que fechou: assina se a folha fica coberta, nega se a empresa perdeu dinheiro, e o prazo que vence não assina por ninguém. */
export function anoDosRecursos(e: EstadoVida, c: Conteudo): void {
  for (const x of Object.values(e.entidades).filter((y) => y.tipo === 'recurso')) {
    const emp = empresasDe(e).find((y) => refDaEmpresa(y) === x.t['empresa']);
    if (!emp) {
      const seu: Mudanca[] = [];
      const h = novaEntrada(e, { tipo: 'dinheiro', causa: 'regra', ref: 'regra:recurso_sem_empresa', texto: `${x.nome} saiu do grupo, e a ordem de mandar o caixa dela caiu junto.` });
      h.calada = true;
      h.causas = [ordemDe(x)];
      fechar(e, seu, x, 'sem_empresa');
      lancar(e, h, seu);
      continue;
    }
    const r = recursoDe(e, c, emp)!;
    const mae = controladoraEmpresa(e, emp);
    const coberta = r.valor <= passaNaHora(e, c, emp);
    const fecho = !mae ? 'sem_dona' : coberta ? 'assinado' : (emp.n['lucro'] ?? 0) < 0 ? 'negado' : e.ano >= r.prazo ? 'vencido' : '';
    if (!fecho) continue;
    const quem = maiuscula(r.quem);
    const valor = formatarDinheiro(r.valor);
    const texto = {
      sem_dona: `${aEmpresa(emp, 'A')} mudou de dona, e a ordem de mandar ${valor} perdeu o sentido.`,
      assinado: `${quem} leu o balanço ${aEmpresa(emp, 'da')} e assinou: a folha está coberta, e os ${valor} subiram.`,
      negado: `${quem} negou a remessa de ${valor}: ${aEmpresa(emp)} fechou o ano no vermelho, e a folha vem primeiro.`,
      vencido: `O prazo venceu sem a assinatura do conselho fiscal, e silêncio não assina nada. Os ${valor} continuam no caixa ${aEmpresa(emp, 'da')}.`,
    }[fecho]!;
    const h = novaEntrada(e, { tipo: 'dinheiro', causa: 'regra', ref: `regra:recurso_${fecho}`, texto, resumo: `viu o recurso ${aEmpresa(emp, 'da')} terminar` });
    h.causas = [ordemDe(x)];
    const seu: Mudanca[] = [];
    fechar(e, seu, x, fecho);
    if (fecho === 'assinado') operarGrupo(e, c, { tipo: 'transferirCaixa', de: emp.id, para: mae!.id, valor: r.valor }, seu, h.id);
    lancar(e, h, seu);
  }
}

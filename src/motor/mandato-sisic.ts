import { donaDe, empresasDe } from './campos.ts';
import { movimentar } from './economia.ts';
import { definirTexto, perder, somar } from './livro.ts';
import { HOLDING } from './regras.ts';
import type { Entidade, EstadoVida, Mudanca } from './tipos.ts';

// A preferência pertence ao proprietário. O mandato individual fica intacto ao delegar.
export function sisicAtivo(e: EstadoVida): boolean {
  return e.entidades['eu']?.t['sisic'] === 'geral';
}

export function delegar(e: EstadoVida, reg: Mudanca[], ativo: boolean): { texto: string; resumo: string } {
  if (ativo) {
    for (const x of empresasDe(e)) if (x.q['dupla_do_valor']) perder(e, reg, x.id, 'dupla_do_valor', 'dupla');
  }
  definirTexto(e, reg, 'eu', 'sisic', ativo ? 'geral' : '');
  return ativo
    ? { texto: 'Você delegou o grupo inteiro ao SISIC, inclusive o pró-labore e as próximas empresas. As diretorias prestarão contas a cada ano.', resumo: 'delegou o grupo ao SISIC' }
    : { texto: 'Você retomou o grupo. Voltam os mandatos e dividendos individuais. O pró-labore automático termina aqui.', resumo: 'retomou o comando do grupo' };
}

export function reserva(e: EstadoVida, emp: Entidade, custos = (emp.n['receita'] ?? 0) - (emp.n['lucro'] ?? 0)): number {
  if (emp.q['holding']) return HOLDING.estrutura * 1.25;
  const pais = e.entidades['pais'];
  const meses = pais?.q['crise'] ? 6 : pais?.q['recessao'] || (emp.n['divida'] ?? 0) > 0 ? 4 : 3;
  return Math.max(0, custos) * meses / 12;
}

// Remuneração variável após impostos no modelo anual. Só as controladoras diretas
// pagam. O pró-labore é despesa, nunca uma segunda distribuição do mesmo lucro.
export function remunerar(e: EstadoVida, reg: Mudanca[], x: Entidade, resultado: number, custos: number): number {
  if (!sisicAtivo(e) || donaDe(x) !== 'eu' || resultado <= 0 || x.t['pais']) return resultado;
  const livre = (x.n['caixa'] ?? 0) - reserva(e, x, custos);
  const pago = Math.floor(Math.min(resultado * 0.08 * (x.n['participacao'] ?? 1), livre * 0.15));
  if (pago < 1) return resultado;
  somar(e, reg, x.id, 'caixa', -pago, 'pro_labore', 'eu');
  movimentar(e, reg, { dinheiro: pago, contraparte: x.id }, 'eu', 'pro_labore');
  return resultado - pago;
}

export function distribuicao(e: EstadoVida, x: Entidade, lucro: number, custos: number): number {
  const caixa = Math.max(0, x.n['caixa'] ?? 0);
  if (!sisicAtivo(e)) return Math.min(caixa, lucro * (x.n['retirada'] ?? 0));
  // A controladora financia novos mercados. A empresa com fila retém mais para a obra.
  if (donaDe(x) === 'eu') return 0;
  const fila = (x.n['demanda'] ?? 0) > (x.n['capacidade'] ?? 0);
  return Math.max(0, Math.min(caixa - reserva(e, x, custos), lucro * (fila ? 0.25 : 0.65)));
}

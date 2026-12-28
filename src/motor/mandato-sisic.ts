import { caixaSolto, donaDe, empresasDe, parteEfetiva, refDaEmpresa, reservaOperacional } from './campos.ts';
import { movimentar } from './economia.ts';
import { definirNumero, definirTexto, perder, somar } from './livro.ts';
import type { Entidade, EstadoVida, Mudanca } from './tipos.ts';

// A preferência pertence ao proprietário. O mandato individual fica intacto ao delegar.
// Geral: o conselho decide tudo do grupo. Parcial: cuida do dia a dia e gasta até a alçada; compra, empresa nova e
// recompra chegam a quem joga como proposta. Em nenhum dos dois ele mexe no dinheiro pessoal.
export type Mandato = '' | 'parcial' | 'geral';
export const NIVEIS: readonly Mandato[] = ['', 'parcial', 'geral'];
/** No mandato parcial, a parte do caixa livre da empresa que o conselho gasta num projeto sem perguntar. */
export const ALCADA = 0.25;

export function mandatoDoConselho(e: EstadoVida): Mandato {
  const t = e.entidades['eu']?.t['sisic'];
  return t === 'geral' || t === 'parcial' ? t : '';
}

export function sisicAtivo(e: EstadoVida): boolean {
  return mandatoDoConselho(e) !== '';
}

/** O que retomar o grupo não desfaz: a alçada lá fora é outra ordem, com botão próprio na aba Mundo. */
function continua(e: EstadoVida): string {
  const n = e.entidades['pais']?.n ?? {};
  return ['local', 'regional', 'global'].some((a) => (n[`fr_alc_${a}`] ?? 0) > 0) ? ' As alçadas que você deu lá fora continuam valendo: dá para tirar na aba Mundo.' : '';
}

export function delegar(e: EstadoVida, reg: Mudanca[], ativo: boolean, completo = false, parcial = false): { texto: string; resumo: string } {
  if (ativo) {
    for (const x of empresasDe(e)) if (x.q['dupla_do_valor']) perder(e, reg, x.id, 'dupla_do_valor', 'dupla');
  }
  if (ativo && parcial) {
    for (const campo of ['auto_v', 'incubar_h']) if (e.entidades.eu!.t[campo] === 'sim') definirTexto(e, reg, 'eu', campo, '');
    if (e.entidades.eu!.n.teto_h) definirNumero(e, reg, 'eu', 'teto_h', 0);
    definirTexto(e, reg, 'eu', 'sisic', 'parcial');
    return {
      texto: 'O conselho cuida do dia a dia das empresas: preço, equipe, produto, dívida e o seu salário. Comprar, abrir empresa e recomprar ações continua com você.',
      resumo: 'deixou o dia a dia das empresas com o conselho',
    };
  }
  if (ativo && completo) {
    definirTexto(e, reg, 'eu', 'tesouraria_v', 'sim');
    definirTexto(e, reg, 'eu', 'auto_v', 'sim');
    definirTexto(e, reg, 'eu', 'incubar_h', 'sim');
    if (!e.entidades.eu!.t.projeto_h && !e.entidades.eu!.n.teto_h) definirNumero(e, reg, 'eu', 'teto_h', 12000);
  }
  if (!ativo && e.entidades.eu!.n.linha_v === 4) definirNumero(e,reg,'eu','linha_v',0);
  definirTexto(e, reg, 'eu', 'sisic', ativo ? 'geral' : '');
  return ativo
    ? { texto: 'Você entregou o grupo ao conselho: as empresas de hoje, as próximas e o seu salário. A sua conta pessoal fica de fora, e dá para retomar quando quiser.', resumo: 'entregou o grupo ao conselho' }
    : { texto: `Você voltou a decidir tudo no grupo. ${e.entidades.eu!.t['ft_salario'] ? 'O salário que você mesmo escolheu continua' : 'O salário que o conselho pagava acaba aqui'}, e cada empresa volta a distribuir lucro do jeito que você tinha deixado.${continua(e)}`, resumo: 'retomou o comando do grupo' };
}

export const reserva = reservaOperacional;

/** O lucro do ano que cabe a quem joga por esta empresa: o dela ou, se for maior, o das que ela controla (que fecham o
 * ano antes). O maior dos dois, e não a soma: o dividendo que subiu já está no resultado dela. */
function lucroDoDono(e: EstadoVida, x: Entidade, resultado: number): number {
  const ref = refDaEmpresa(x);
  const deBaixo = empresasDe(e).reduce((s, y) => s + (y === x || donaDe(y) === 'eu' ? 0 : (y.n['lucro'] ?? 0) * parteEfetiva(e, y, ref)), 0);
  return Math.max(resultado, deBaixo) * (x.n['participacao'] ?? 1);
}

/** O salário de quem é dono, pago pela empresa que é dele direto: a parte do lucro que quem joga escolheu (salario.ts;
 * sem escolha, 8% com o conselho e nada sem ele), e nunca mais que uma fatia do que sobra no caixa depois da reserva. É
 * despesa da empresa, não uma segunda distribuição do mesmo lucro. */
export function remunerar(e: EstadoVida, reg: Mudanca[], x: Entidade, resultado: number, custos: number): number {
  if (donaDe(x) !== 'eu' || x.t['pais']) return resultado;
  const escolha = e.entidades['eu']?.t['ft_salario'];
  const parte = escolha ? (Number(escolha) || 0) / 100 : sisicAtivo(e) ? 0.08 : 0;
  if (parte <= 0) return resultado;
  const livre = (x.n['caixa'] ?? 0) - reserva(e, x, custos);
  const pago = Math.floor(Math.min(lucroDoDono(e, x, resultado) * parte, livre * Math.max(0.15, parte * 1.6)));
  if (pago < 1) return resultado;
  somar(e, reg, x.id, 'caixa', -pago, 'pro_labore', 'eu');
  movimentar(e, reg, { dinheiro: pago, contraparte: x.id }, 'eu', 'pro_labore');
  return resultado - pago;
}

export function distribuicao(e: EstadoVida, x: Entidade, lucro: number, custos: number): number {
  const caixa = Math.max(0, x.n['caixa'] ?? 0);
  if (!sisicAtivo(e)) return Math.min(caixaSolto(e, x), lucro * (x.n['retirada'] ?? 0));
  // A controladora financia novos mercados. A empresa com fila retém mais para a obra.
  if (donaDe(x) === 'eu') return 0;
  const fila = (x.n['demanda'] ?? 0) > (x.n['capacidade'] ?? 0);
  return Math.max(0, Math.min(caixa - reserva(e, x, custos), lucro * (fila ? 0.25 : 0.65)));
}

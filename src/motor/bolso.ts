/**
 * O que quem joga tem à mão, e a frase de quem não tem o bastante. Uma regra só para tudo o que se paga: a conta e os
 * investimentos, que se vendem na hora (economia.ts › acertarCaixa). O imóvel, a empresa e o título do Tesouro não
 * contam: têm de ser vendidos antes. Antes, cada botão olhava só a conta, e quem deixava o dinheiro aplicado (ou tinha
 * uma gestora que aplica a sobra) ouvia que não tinha R$ 107 mil com bilhões rendendo (I-320).
 */
import { empresasDe, investidoDe, parteNasEmpresas } from './campos.ts';
import { formatarDinheiro } from './texto.ts';
import type { EstadoVida } from './tipos.ts';

export function naMao(e: EstadoVida): number {
  const eu = e.entidades['eu']!;
  return Math.max(0, eu.n['dinheiro'] ?? 0) + investidoDe(eu);
}

/** Ninguém esvazia a conta numa festa: o gasto grande sai à vista quando sobra pelo menos outro tanto. */
export function cabeAVista(e: EstadoVida, valor: number): boolean {
  return naMao(e) >= valor * 2;
}

/** Dá para pagar? Se não, quanto falta e onde está o resto. */
export function faltaNaMao(e: EstadoVida, valor: number): string | null {
  const tem = naMao(e);
  if (tem + 0.5 >= valor) return null;
  const resto = empresasDe(e).length > 0 && parteNasEmpresas(e) >= valor ? '; o resto do seu dinheiro está nas empresas, e passa para a conta em Dinheiro › Empresas' : '';
  return `custa ${formatarDinheiro(valor)}, e você tem ${formatarDinheiro(tem)} entre conta e investimentos${resto}`;
}

/**
 * O que quem joga tem à mão, e a frase de quem não tem o bastante. Uma regra só para tudo o que se paga: a conta e os
 * investimentos, que se vendem na hora (economia.ts › acertarCaixa). O imóvel, a empresa e o título do Tesouro não
 * contam: têm de ser vendidos antes. Antes, cada botão olhava só a conta, e quem deixava o dinheiro aplicado (ou tinha
 * uma gestora que aplica a sobra) ouvia que não tinha R$ 107 mil com bilhões rendendo (I-320).
 */
import { empresasDe, indiceDeSalarios, investidoDe, moraEmOutraCasa, parteNasEmpresas } from './campos.ts';
import { formatarDinheiro } from './texto.ts';
import type { Entidade, Entrada, EstadoVida } from './tipos.ts';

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

/** O dinheiro de quem cria: a mãe, o pai e a avó vivos. Sem ninguém, não há família para contar. */
export function dinheiroDaFamilia(vida: EstadoVida): number | null {
  const quem = ['mae', 'pai', 'avo'].map((p) => vida.entidades[p]).filter((p) => p && p.vivo !== false && !p.q['rompido']);
  return quem.length ? quem.reduce((t, p) => t + (p!.n['dinheiro'] ?? 0), 0) : null;
}

/** O que entra em casa por ano: o de quem cria e está presente (sem mãe nem pai em casa, o da avó). É o que cai no dia da demissão. */
export function rendaDaFamilia(vida: EstadoVida): number | null {
  const em = (papeis: string[]): Entidade[] => papeis.map((p) => vida.entidades[p]).filter((p): p is Entidade => p !== undefined && p.vivo !== false && !p.q['rompido'] && !p.q['ausente']);
  const pais = em(['mae', 'pai']);
  // A avó que mora junto põe a aposentadoria na conta; a que mora na casa dela, quando ninguém mais ganha.
  const ganham = pais.some((p) => (p.n['renda'] ?? 0) > 0);
  const quem = [...pais, ...em(['avo']).filter((a) => !ganham || a.q['mora_junto'])];
  // Quem foi para outra casa (na separação, ou o pai que voltou a aparecer) manda a pensão.
  return quem.length ? quem.reduce((t, p) => t + (p.n['renda'] ?? 0) * (moraEmOutraCasa(vida, p.id) || p.q['voltou'] ? PENSAO : 1), 0) : null;
}
/** Quem largou o emprego para criar a criança ganhava isto: está no livro, na escolha que zerou a renda. */
export function salarioDeAntes(vida: EstadoVida): number {
  const causa = vida.entidades['eu']?.q['mae_em_casa']?.causa;
  const perdeu = vida.historico.find((h) => h.id === causa)?.mudancas?.find((m) => m.c === 'mae.renda' && (m.d ?? 0) < 0);
  return Math.round(-(perdeu?.d ?? -18_000));
}
const somaDe = (h: Entrada, campo: string): number => (h.mudancas ?? []).reduce((t, m) => t + (m.c === campo ? (m.d ?? 0) : 0), 0);
/** A entrada em que quem joga saiu do último emprego (pediu as contas, foi demitido): está no livro. */
const saidaDoEmprego = (vida: EstadoVida): number => vida.historico.findLastIndex((h) => -somaDe(h, 'eu.renda') > 1000);
/** O último salário que quem joga perdeu. */
export function salarioPerdido(vida: EstadoVida): number {
  const saida = vida.historico[saidaDoEmprego(vida)];
  return saida ? Math.round(-somaDe(saida, 'eu.renda')) : 0;
}
/** O trabalho de onde quem joga saiu por último: a ocupação, a profissão e o cargo. */
export function trabalhoPerdido(vida: EstadoVida): { ocupacao: string; carreira: string; nivel: number } {
  const i = saidaDoEmprego(vida);
  const saida = vida.historico[i];
  const antes = vida.historico.slice(0, Math.max(0, i));
  const era = (campo: string): string => antes.findLast((h) => h.mudancas?.some((m) => m.c === campo && m.t !== undefined))?.mudancas?.findLast((m) => m.c === campo && m.t !== undefined)?.t ?? '';
  const carreira = saida?.mudancas?.some((m) => m.c === 'eu.carreira') ? era('eu.carreira') : '';
  return { ocupacao: era('eu.ocupacao'), carreira, nivel: carreira && saida ? Math.max(0, -somaDe(saida, 'eu.nivel')) : 0 };
}
/** O salário depois do ajuste de uma cena (esquema.ts › AjusteDoSalario). */
export function salarioNovo(vida: EstadoVida, atual: number, ajuste: { definir: number } | { aoMenos: number } | { deAntes: number }): number {
  if ('definir' in ajuste) return ajuste.definir;
  if ('aoMenos' in ajuste) return Math.max(atual, Math.round(ajuste.aoMenos * indiceDeSalarios(vida)));
  return Math.max(atual, Math.round(salarioPerdido(vida) * ajuste.deAntes));
}
/** A parte do salário que quem saiu de casa manda para a criança. */
const PENSAO = 0.3;

/**
 * Do que a família tinha quando você nasceu, a parte que era a casa: não se gasta no mercado. Quem tinha pouco morava de
 * aluguel ou de favor; quem tinha muito tinha mais que a casa.
 */
export function casaDaFamilia(vida: EstadoVida): number {
  const tinha = vida.entidades['eu']?.n['riqueza_origem'] ?? 0;
  const tem = Math.max(0, dinheiroDaFamilia(vida) ?? 0);
  return tinha < 35_000 ? 0 : Math.min(tem, tinha * 0.8, 400_000 + tinha * 0.05);
}

/** O que a família tem guardado, fora a casa: é daqui que sai o mês sem salário. */
export const reservaDaFamilia = (vida: EstadoVida): number => Math.max(0, (dinheiroDaFamilia(vida) ?? 0) - casaDaFamilia(vida));

/** O aperto que se vê na casa de quem ainda mora com a família: quem perdeu o emprego e quanto sobrou. */
export function apertoDaFamilia(vida: EstadoVida): 0 | 1 | 2 {
  const tem = dinheiroDaFamilia(vida);
  if (vida.idade >= 18 || tem === null) return 0;
  const parado = ['mae', 'pai'].some((k) => { const p = vida.entidades[k]; return p && p.vivo !== false && !p.q['ausente'] && p.q['desempregado'] && (p.q['desempregado'].idade ?? 0) > 0; });
  const guardado = reservaDaFamilia(vida);
  return tem < 300 || (parado && guardado < 1500) ? 2 : tem < 1500 || (parado && guardado < 30000) ? 1 : 0;
}

/** A cena de uma pessoa fica guardada com quem ela foi vivida (`cena#mae`): vale ter vindo com qualquer uma. */
export const jaVeio = (vida: EstadoVida, cena: string): boolean => Object.keys(vida.vistos).some((k) => k === cena || k.startsWith(`${cena}#`));

/**
 * A sala está sem televisão: quem joga viu levarem e ela não voltou (familia.ts › aTelevisaoDaSala), ou nunca houve uma.
 * O desenho da casa segue a história, e não o saldo: ela só some e só volta com alguém contando.
 */
export function semTelevisao(vida: EstadoVida): boolean {
  const eu = vida.entidades['eu']!;
  if (vida.idade >= 18 || jaVeio(vida, 'a_tv_voltou')) return false;
  if (jaVeio(vida, 'a_tv_foi_embora') || eu.q['nunca_teve_tv']) return true;
  return (eu.n['classe_origem'] ?? 2) < 1 && apertoDaFamilia(vida) === 2;
}

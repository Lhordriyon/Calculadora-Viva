/**
 * Negócios dentro do negócio (I-221): cada setor tem oito frentes (a construção, dezesseis, com os imóveis), da carrocinha ao centro de dados. A empresa abre uma
 * a uma, na ordem que quiser entre as que já alcança; cada uma traz estrutura, clientela e nome. `empresa.fr_neg` guarda
 * quais (um bit por frente).
 */
import { aEmpresa } from './empresa.ts';
import type { Conteudo } from './conteudo.ts';
import type { DefNegocio } from './esquema.ts';
import { escala, livreDe, pagar } from './frentes.ts';
import { definirNumero, somar } from './livro.ts';
import { economiaDo, espacoNoMercado } from './negocio.ts';
import { formatarDinheiro as reais } from './texto.ts';
import { mudarCapacidade } from './unidades.ts';
import type { Entidade, EstadoVida, Mudanca } from './tipos.ts';

export const negociosDo = (c: Conteudo, setor: string | undefined): DefNegocio[] => c.frentes.negocios.filter((x) => x.setor === setor);
export const temNegocio = (emp: Entidade, i: number): boolean => Math.floor((emp.n['fr_neg'] ?? 0) / 2 ** i) % 2 === 1;
export const quantosNegocios = (emp: Entidade): number => Array.from({ length: 16 }, (_, i) => Number(temNegocio(emp, i))).reduce((a, b) => a + b, 0);
export const custoDoNegocio = (e: EstadoVida, d: DefNegocio): number => Math.round(d.custo * escala(e));
/** O que a frente acrescenta à estrutura da empresa, em vendas por ano. */
export function estruturaDoNegocio(e: EstadoVida, c: Conteudo, emp: Entidade, d: DefNegocio): number {
  return (custoDoNegocio(e, d) * 0.85) / Math.max(0.1, economiaDo(c.setores.get(emp.t['setor'] ?? '')).giro);
}
export function motivoDoNegocio(e: EstadoVida, c: Conteudo, emp: Entidade | undefined, id: string): string | null {
  if (!emp || emp.vivo === false) return 'escolha uma empresa sua';
  if (emp.q['holding']) return 'a holding não opera: abra numa empresa dela';
  const lista = negociosDo(c, emp.t['setor']);
  const i = lista.findIndex((x) => x.id === id);
  if (i < 0) return 'esse negócio é de outro setor';
  if (temNegocio(emp, i)) return 'já está aberto';
  if (emp.n['capacidade'] === undefined) return 'a empresa ainda não completou um ano';
  const custo = custoDoNegocio(e, lista[i]!);
  const falta = custo - livreDe(e, emp);
  if (falta > 0.5) return `faltam ${reais(falta)} no caixa livre dela`;
  return espacoNoMercado(e, c, emp) <= 1 ? 'o mercado dela já está cheio' : null;
}
export function abrirNegocio(e: EstadoVida, c: Conteudo, reg: Mudanca[], emp: Entidade, id: string): { texto: string; resumo: string } {
  const lista = negociosDo(c, emp.t['setor']);
  const i = lista.findIndex((x) => x.id === id);
  const d = lista[i]!;
  const custo = custoDoNegocio(e, d);
  const mais = estruturaDoNegocio(e, c, emp, d);
  pagar(e, reg, emp, custo, 'mercado', 'negocio_novo');
  definirNumero(e, reg, emp.id, 'fr_neg', (emp.n['fr_neg'] ?? 0) + 2 ** i);
  mudarCapacidade(e, c, reg, emp, Math.round(mais), 'negocio');
  const cabe = Math.max(0, espacoNoMercado(e, c, emp) - (emp.n['demanda'] ?? 0));
  somar(e, reg, emp.id, 'demanda', Math.round(Math.min(cabe, mais * 0.8)), 'negocio');
  if (emp.n['marca'] !== undefined) somar(e, reg, emp.id, 'marca', Math.min(2, 100 - emp.n['marca']!));
  const n = quantosNegocios(emp);
  return {
    texto: `${aEmpresa(emp, 'A')} abriu uma frente nova: ${d.nome.charAt(0).toLowerCase()}${d.nome.slice(1)}. ${d.frase} Custou ${reais(custo)} e dá para vender até ${reais(mais)} a mais por ano.${n === lista.length ? ' Com ela, a empresa faz tudo o que o setor sabe fazer.' : ''}`,
    resumo: `abriu uma frente nova na empresa (${d.nome.toLowerCase()})`,
  };
}

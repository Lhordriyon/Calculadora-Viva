/**
 * As camadas do dinheiro (Ploutos; I-288). O dinheiro que circula não está todo na mão: parte está na conta, pronta para
 * gastar (M1); parte na poupança e nos papéis dos bancos (M2); parte nos fundos (M3); e o público guarda título do
 * governo (M4). O juro real move as pessoas entre as camadas, e cada uma pesa num lugar: o que está na conta vira preço
 * mais depressa, a poupança é o que o banco tem para emprestar às empresas, e quanto mais gente quer título, menos o
 * governo paga por ele. Tudo sai do estado (o que circula, o juro, a inflação e a dívida): nenhum número novo no save.
 */
import { CAMADAS, JURO_REAL_NEUTRO, JUROS_MEDIOS, META_DE_INFLACAO } from './regras.ts';
import type { EstadoVida } from './tipos.ts';

const entre = (v: number, a: number, b: number): number => Math.max(a, Math.min(b, v));

/** Quanto o juro real está acima (ou abaixo) do neutro, em pontos, com limite. */
function aperto(e: EstadoVida): number {
  const n = e.entidades['pais']?.n;
  return entre((n?.['juros'] ?? JUROS_MEDIOS) - (n?.['inflacao'] ?? META_DE_INFLACAO) - JURO_REAL_NEUTRO, -CAMADAS.alcance, CAMADAS.alcance);
}

export interface Camadas {
  /** Na conta e na mão, na poupança e nos bancos, nos fundos: partes do que circula, somando 1. */
  conta: number;
  poupanca: number;
  fundos: number;
  /** A parte da dívida do governo que está com o público. */
  titulos: number;
}

export function camadasDoDinheiro(e: EstadoVida): Camadas {
  const a = aperto(e);
  const conta = CAMADAS.conta - CAMADAS.passo * a;
  const fundos = CAMADAS.fundos + CAMADAS.passo * a * 0.4;
  return { conta, fundos, poupanca: 1 - conta - fundos, titulos: CAMADAS.titulos + CAMADAS.passo * a };
}

/** O agregado em reais, do que gira mais depressa ao que dorme mais (cada um contém o anterior). */
export function agregados(e: EstadoVida): { m1: number; m2: number; m3: number; m4: number } {
  const k = camadasDoDinheiro(e);
  const circula = Math.max(0, e.entidades['mercado']?.n['dinheiro'] ?? 0);
  const n = e.entidades['pais']?.n ?? {};
  const m1 = circula * k.conta;
  const m2 = m1 + circula * k.poupanca;
  return { m1, m2, m3: circula, m4: circula + ((n['divida'] ?? 0) / 100) * (n['pib'] ?? 0) * k.titulos };
}

/** O que está na conta vira preço: com o juro alto o dinheiro dorme, e o mesmo excesso pesa menos. */
export const pesoNoPreco = (e: EstadoVida): number => camadasDoDinheiro(e).conta / CAMADAS.conta;
/** O que o banco tem para emprestar às empresas vem da poupança. */
export const pesoNoCredito = (e: EstadoVida): number => camadasDoDinheiro(e).poupanca / (1 - CAMADAS.conta - CAMADAS.fundos);
/** Quanto a procura do público tira (ou põe) na taxa do título, em pontos por ano. */
export const procuraPorTitulo = (e: EstadoVida): number => -(camadasDoDinheiro(e).titulos - CAMADAS.titulos) * CAMADAS.noTitulo;

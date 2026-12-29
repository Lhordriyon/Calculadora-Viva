/**
 * O acordo da família (I-463). Quando quem tinha um grupo morre, a partilha divide as ações: metade fica com o par, e os
 * irmãos levam a parte deles. Quem herda podia acordar com 48% da holding, e o motor, que só reconhece dono com mais da
 * metade, parava o grupo inteiro: o caixa não subia, nenhuma obra era bancada, e ninguém avisava.
 *
 * - Se a família junta tem a maioria, ela assina um acordo de acionistas: o voto dela segue o de quem toca o grupo.
 * - Quando o pai ou a mãe que assinou morre, as ações voltam: a parte da herança que eram ações compra as ações de volta,
 *   pelo preço justo (a partilha as tinha passado a dinheiro).
 * - Se nem a família junta tem a maioria, quem herda fica sabendo que não manda, e onde se resolve.
 */
import { donaDe, empresasDe } from './campos.ts';
import { IRMAOS } from './constantes.ts';
import { contexto } from './contexto.ts';
import { precoIntegral } from './controle.ts';
import { movimentar } from './economia.ts';
import { aEmpresa } from './empresa.ts';
import { ganhar, lancar, novaEntrada, perder, somar } from './livro.ts';
import { capitalizar, renderizar } from './texto.ts';
import type { Entidade, EstadoVida, Mudanca } from './tipos.ts';

const PAIS_DE_QUEM_HERDA = ['mae', 'pai'] as const;
/** Quem ficou com ações na partilha tem ao menos esta parte do que elas valem: a mãe do sobrinho que herdou não tem. */
const SINAL_DA_PARTILHA = 0.25;
const parteDe = (x: Entidade): number => x.n['participacao'] ?? 1;
const pct = (n: number): string => `${Math.round(n * 100)}%`;

/** Quem recebeu a outra parte na partilha e está vivo para assinar. */
function quemAssina(e: EstadoVida, x: Entidade): string[] {
  const vale = precoIntegral(e, x) * parteDe(x);
  return [...PAIS_DE_QUEM_HERDA, ...IRMAOS].filter((p) => {
    const en = e.entidades[p];
    return en !== undefined && en.vivo !== false && (en.n['dinheiro'] ?? 0) >= vale * SINAL_DA_PARTILHA;
  });
}

const mexeuNaParte = (e: EstadoVida, x: Entidade): boolean => e.historico.some((h) => h.mudancas?.some((m) => m.c === `${x.id}.participacao`));

export function acordoDaFamilia(e: EstadoVida): void {
  if ((e.dinastia?.geracao ?? 1) < 2 || e.entidades['eu']?.vivo === false) return;
  const abertura = e.historico[0];
  if (!abertura) return;
  for (const x of empresasDe(e)) {
    if (donaDe(x) !== 'eu') continue;
    if (x.q['acordo_de_acionistas']) voltamAsAcoes(e, x);
    else if (parteDe(x) <= 0.5 && !mexeuNaParte(e, x)) assinar(e, x, abertura.id);
  }
}

function assinar(e: EstadoVida, x: Entidade, causa: number): void {
  const quem = quemAssina(e, x);
  // Cada um deles recebeu mais ou menos o que quem herdou recebeu.
  if (quem.length > 0 && parteDe(x) * (1 + quem.length) > 0.5) {
    const ctx = contexto(e, {});
    const nomes = quem.length === 1 ? renderizar(`{${quem[0]}.quem}`, ctx) : 'a família';
    const assinou = `${capitalizar(nomes)} assinou um acordo de acionistas`;
    const entrada = novaEntrada(e, {
      tipo: 'dinheiro', causa: 'regra', ref: 'acordo:familia', causas: [causa],
      texto: `Pela partilha, você ficou com ${pct(parteDe(x))} ${aEmpresa(x, 'da')}, e com menos da metade ninguém manda. ${assinou}: o voto segue o seu.`,
      resumo: `teve o voto da família para mandar ${aEmpresa(x, 'na')}`,
    });
    const reg: Mudanca[] = [];
    ganhar(e, reg, x.id, 'acordo_de_acionistas', entrada.id);
    lancar(e, entrada, reg);
    return;
  }
  if (e.historico.some((h) => h.ref === 'acordo:sem_maioria')) return;
  lancar(e, novaEntrada(e, {
    tipo: 'dinheiro', causa: 'regra', ref: 'acordo:sem_maioria', causas: [causa],
    texto: `Pela partilha, você ficou com ${pct(parteDe(x))} ${aEmpresa(x, 'da')}. A maioria é dos outros sócios, e são eles que mandam. Na folha Dinheiro dá para comprar o que falta.`,
    resumo: `herdou uma parte ${aEmpresa(x, 'da')} sem o comando`,
  }), []);
}

function voltamAsAcoes(e: EstadoVida, x: Entidade): void {
  const papel = PAIS_DE_QUEM_HERDA.find((p) => {
    const en = e.entidades[p];
    const morte = en?.q['faleceu'];
    return en?.vivo === false && morte !== undefined && e.ano - morte.ano <= 1 && !e.historico.some((h) => h.ref === 'acordo:voltou' && h.ator === p && h.instancia === `acordo:voltou#${x.id}`);
  });
  if (!papel) return;
  const morte = e.entidades[papel]!.q['faleceu']!.causa;
  const livro = morte === null ? undefined : e.historico.find((h) => h.id === morte);
  // O que chegou da herança, e só o que ainda está na conta.
  const veio = livro?.mudancas?.filter((m) => m.c === 'eu.dinheiro' && m.p === papel).reduce((s, m) => s + (m.d ?? 0), 0) ?? 0;
  const inteira = precoIntegral(e, x);
  const antes = parteDe(x);
  const aVenda = Math.max(0, 1 - antes - (x.n['participacao_socia'] ?? 0));
  const lote = Math.min(aVenda, antes, Math.min(veio, Math.max(0, e.entidades['eu']!.n['dinheiro'] ?? 0)) / Math.max(1, inteira));
  if (lote < 0.005) return;
  const ctx = contexto(e, {});
  const entrada = novaEntrada(e, {
    tipo: 'dinheiro', causa: 'regra', ref: 'acordo:voltou', instancia: `acordo:voltou#${x.id}`, ator: papel, ...(morte === null ? {} : { causas: [morte] }),
    texto: `No inventário de ${renderizar(`{${papel}.quem}`, ctx)}, as ações voltaram para você: agora são ${pct(antes + lote)} ${aEmpresa(x, 'da')}.${antes + lote > 0.5 ? ' O acordo ficou na gaveta: a maioria é sua.' : ''}`,
    resumo: `herdou as ações da família e ficou com ${pct(antes + lote)} ${aEmpresa(x, 'da')}`,
  });
  const reg: Mudanca[] = [];
  movimentar(e, reg, { dinheiro: -lote * inteira, contraparte: 'mercado' });
  somar(e, reg, x.id, 'participacao', lote);
  if (antes + lote > 0.5) perder(e, reg, x.id, 'acordo_de_acionistas');
  lancar(e, entrada, reg);
}

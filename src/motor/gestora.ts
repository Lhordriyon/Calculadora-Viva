/**
 * A gestora do patrimônio (I-310, pedido do dono em 28/12: "ainda não uma empresa para cuidar de bens e investimentos"):
 * uma empresa de verdade do grupo, no setor de finanças, que cuida do que está no nome de quem joga. Todo ano ela:
 *
 * - põe para alugar o imóvel parado (nunca a casa onde a família mora);
 * - aplica, pelo perfil de quem joga, o que passa de um ano de despesas na conta;
 * - com a ordem de crescer, compra um imóvel de renda por ano, à vista, com até um décimo do que está livre;
 * - cobra por isso, e o dinheiro sai da conta de quem joga e entra no caixa dela.
 *
 * Ela não vende nada sem ordem e não aplica enquanto houver dívida cara. Se for vendida ou quebrar, o serviço acaba.
 */
import { bensDe, empresasDe, investidoDe } from './campos.ts';
import { defDoBem, ehImovel, motivoParaNaoOperarBem, operarBem, taxaDeAluguel } from './bens.ts';
import { pesosDoPerfil } from './carteira.ts';
import type { Conteudo } from './conteudo.ts';
import { contratosDe, modalidadeDe } from './contratos.ts';
import { movimentar } from './economia.ts';
import { fundar, liquidoDe, lugarLivre, tirarDeQuemJoga } from './empresa.ts';
import { anotar, definirTexto, lancar, novaEntrada, somar } from './livro.ts';
import { CAPITAL_MINIMO_EMPRESA } from './regras.ts';
import { formatarDinheiro as reais } from './texto.ts';
import type { Entidade, EstadoVida, Mudanca } from './tipos.ts';

export const ORDENS_DA_GESTORA = { cuidar: 'Só cuidar', crescer: 'Cuidar e comprar imóveis', nenhuma: 'Parar' } as const;
export type OrdemDaGestora = keyof typeof ORDENS_DA_GESTORA;
export const O_QUE_A_GESTORA_FAZ: Record<OrdemDaGestora, string> = {
  cuidar: 'Aluga o imóvel que está parado e aplica, pelo seu perfil, o que passa de um ano de despesas na conta.',
  crescer: 'Além de cuidar, compra um imóvel para alugar por ano, à vista, com até um décimo do que você tem livre.',
  nenhuma: 'Ela continua sendo sua empresa, com outros clientes, e não mexe mais no seu patrimônio.',
};
export type OperacaoGestora =
  /** Abre a gestora com o capital da conta. */
  | { tipo: 'gestora'; acao: 'abrir'; valor: number }
  /** Entrega o patrimônio a uma empresa de finanças que já é do grupo, ou muda a ordem. */
  | { tipo: 'gestora'; acao: 'ordem'; empresa: string; ordem: OrdemDaGestora };

/** O preço do serviço, por ano: uma parte do que está investido e uma parte do que vale o imóvel alugado. */
const TAXA = { investido: 0.004, imovel: 0.003 } as const;
/** O que ela pode gastar num imóvel novo, do que está livre. */
const PARTE_DO_IMOVEL = 0.1;

export const gestoraDe = (e: EstadoVida): Entidade | undefined => empresasDe(e).find((x) => x.vivo !== false && x.t['gestao']);
/** As empresas de finanças do grupo, daqui, que podem cuidar do patrimônio. */
export const podemGerir = (e: EstadoVida): Entidade[] => empresasDe(e).filter((x) => x.t['setor'] === 'financas' && !x.q['holding'] && !x.t['pais']);

export const ehOperacaoDaGestora = (op: { tipo: string }): op is OperacaoGestora => op.tipo === 'gestora';
export function motivoParaNaoOperarGestora(e: EstadoVida, op: OperacaoGestora): string | null {
  if (e.idade < 18) return 'só a partir dos 18 anos';
  if (op.acao === 'abrir') {
    if (gestoraDe(e)) return 'você já tem uma gestora';
    if (!lugarLivre(e)) return 'o grupo está cheio de empresas';
    if (!(op.valor >= CAPITAL_MINIMO_EMPRESA)) return `o mínimo para abrir é ${reais(CAPITAL_MINIMO_EMPRESA)}`;
    const falta = op.valor - liquidoDe(e);
    return falta > 0.5 ? `faltam ${reais(falta)} na sua conta e nos seus investimentos` : null;
  }
  const x = podemGerir(e).find((y) => y.id === op.empresa);
  if (!x) return 'escolha uma empresa de finanças sua, no Brasil';
  if (!(op.ordem in ORDENS_DA_GESTORA)) return 'ordem desconhecida';
  return (x.t['gestao'] || 'nenhuma') === op.ordem ? 'já é assim' : null;
}
export function operarGestora(e: EstadoVida, c: Conteudo, op: OperacaoGestora, reg: Mudanca[], origem: number): { texto: string; resumo: string } {
  if (op.acao === 'abrir') {
    const lugar = lugarLivre(e)!;
    const valor = tirarDeQuemJoga(e, reg, op.valor, lugar);
    const x = fundar(e, c, reg, { setor: 'financas', valor, de: 'eu' }, origem, lugar, `${e.sobrenome.split(' ').at(-1)} Patrimônio`)!;
    definirTexto(e, reg, x.id, 'gestao', 'cuidar');
    // A lista de tudo o que é seu fica pronta no ano seguinte.
    if (!e.historico.some((h) => h.ref === 'a_lista_do_que_e_seu')) e.agenda.push({ evento: 'a_lista_do_que_e_seu', ano: e.ano + 1, origem });
    return { texto: `Abriu a ${x.nome}, com ${reais(valor)}, para cuidar dos seus bens e investimentos. Na primeira reunião, ela pediu a lista de tudo o que é seu. Você descobriu que não tinha uma.`, resumo: `abriu a ${x.nome} para cuidar do patrimônio` };
  }
  const x = e.entidades[op.empresa]!;
  const antes = gestoraDe(e);
  if (antes && antes !== x) definirTexto(e, reg, antes.id, 'gestao', '');
  definirTexto(e, reg, x.id, 'gestao', op.ordem === 'nenhuma' ? '' : op.ordem);
  return op.ordem === 'nenhuma'
    ? { texto: `A ${x.nome} parou de cuidar do seu patrimônio e devolveu a pasta com as chaves.`, resumo: 'voltou a cuidar do próprio patrimônio' }
    : { texto: `A ${x.nome} cuida do seu patrimônio: ${O_QUE_A_GESTORA_FAZ[op.ordem].replace(/^./, (l) => l.toLowerCase())}`, resumo: `mudou a ordem da ${x.nome}` };
}

/** Quanto ela cobraria hoje por um ano de serviço. */
export function honorarioDaGestora(e: EstadoVida, c: Conteudo): number {
  const imoveis = bensDe(e).filter((b) => b.q['alugado'] && defDoBem(c, b)).reduce((s, b) => s + (b.n['valor'] ?? 0), 0);
  return investidoDe(e.entidades['eu']!) * TAXA.investido + imoveis * TAXA.imovel;
}

/** O ano da gestora, depois do ano dos bens. */
export function anoDaGestora(e: EstadoVida, c: Conteudo, reg: Mudanca[]): void {
  const x = gestoraDe(e);
  if (!x || e.idade < 18) return;
  const ordem = x.t['gestao'];
  const eu = e.entidades['eu']!;
  const causa = e.historico.findLast((h) => h.ref === 'gestora:gestora')?.id;
  const r: Mudanca[] = [];
  const entrada = novaEntrada(e, { tipo: 'regra', causa: 'regra', ref: 'gestora:ano', texto: '', ...(causa !== undefined ? { causas: [causa] } : {}) });
  const fez: string[] = [];
  let conta = false;
  let aplicou = 0;
  const parados = bensDe(e).filter((b) => {
    const def = defDoBem(c, b);
    return def && ehImovel(def) && !b.q['moradia'] && motivoParaNaoOperarBem(e, c, { tipo: 'alugar', id: b.id, alugar: true }) === null;
  });
  for (const b of parados) operarBem(e, c, { tipo: 'alugar', id: b.id, alugar: true }, r, entrada.id);
  conta = parados.length > 0;
  if (conta) fez.push(parados.length === 1 ? 'pôs para alugar um imóvel que estava parado' : `pôs para alugar ${parados.length} imóveis que estavam parados`);
  // Dívida cara primeiro: ninguém aplica devendo no cheque especial. O financiamento do imóvel não conta.
  const devendo = contratosDe(e).some((k) => modalidadeDe(k) !== 'financiamento' && (k.n['saldo'] ?? 0) >= 1);
  if (!devendo) {
    if (ordem === 'crescer') {
      const pode = liquidoDe(e) * PARTE_DO_IMOVEL;
      const rende = (d: (typeof c.mundo.bens)[number]): number => taxaDeAluguel(d) - d.manutencao + d.valorizacao;
      const alvo = c.mundo.bens
        .filter((d) => ehImovel(d) && d.categoria !== 'moradia' && d.preco <= pode && rende(d) > 0.03 && motivoParaNaoOperarBem(e, c, { tipo: 'comprar', item: d.id }) === null)
        .sort((a, b) => rende(b) * b.preco - rende(a) * a.preco)[0];
      if (alvo) {
        const tinha = new Set(bensDe(e).map((b) => b.id));
        operarBem(e, c, { tipo: 'comprar', item: alvo.id }, r, entrada.id);
        const novo = bensDe(e).find((b) => !tinha.has(b.id));
        if (novo && motivoParaNaoOperarBem(e, c, { tipo: 'alugar', id: novo.id, alugar: true }) === null) operarBem(e, c, { tipo: 'alugar', id: novo.id, alugar: true }, r, entrada.id);
        conta = true;
        fez.push(`comprou ${alvo.feminino ? 'uma' : 'um'} ${alvo.nome} por ${reais(alvo.preco)}, para alugar`);
      }
    }
    const sobra = Math.floor((eu.n['dinheiro'] ?? 0) - Math.max(0, eu.n['custo'] ?? 0));
    if (sobra >= 1000) {
      movimentar(e, r, { investir: sobra, pesos: pesosDoPerfil(e, c) }, 'eu', 'gestao');
      aplicou = sobra;
      fez.push(`aplicou ${reais(sobra)} que estavam na conta`);
    }
  }
  // O pagamento: sai de quem joga e entra no caixa dela, até o que há na conta e nos investimentos.
  const taxa = Math.floor(Math.min(honorarioDaGestora(e, c), liquidoDe(e)));
  if (taxa >= 1) {
    const daConta = Math.min(taxa, Math.max(0, eu.n['dinheiro'] ?? 0));
    if (taxa > daConta) movimentar(e, r, { investir: -(taxa - daConta) }, 'eu', 'gestao');
    movimentar(e, r, { dinheiro: -taxa, contraparte: x.id }, 'eu', 'gestao');
    somar(e, r, x.id, 'caixa', taxa, 'gestao', 'eu');
  }
  // Aplicar a sobra é rotina: só vira linha na primeira vez ou quando é dinheiro de mudar o ano (uma herança, uma venda).
  if (!conta && !(aplicou > 0 && (aplicou >= liquidoDe(e) * 0.2 || !e.historico.some((h) => h.ref === 'gestora:ano')))) {
    // No registro do ano, cada conta tem uma linha só: anotar soma em cima da que já existe.
    for (const m of r) if (m.d) anotar(reg, m.c, m.d, m.r, m.p);
    return;
  }
  const frase = fez.length > 1 ? `${fez.slice(0, -1).join(', ')} e ${fez.at(-1)}` : fez[0]!;
  entrada.texto = `A ${x.nome} ${frase}.${taxa >= 1 ? ` Cobrou ${reais(taxa)} pelo ano.` : ''}`;
  entrada.resumo = `a ${x.nome} cuidou do patrimônio`;
  lancar(e, entrada, r);
}

/**
 * O capital do grupo (I-305, pedido do dono em 28/12: "o conselho e toda a hierarquia da holding não sabem usar o fluxo de
 * caixa livre, a DRE e o balanço para gerar mais patrimônio"). A régua mostrou: um grupo de R$ 200 milhões crescia 14% ao
 * ano, o de R$ 2 trilhões, 6%, com até 61% do valor parado no caixa e empresas usando um terço da própria estrutura.
 *
 * Aqui ficam as contas que o conselho lê antes de decidir, todas tiradas do livro e do balanço de cada empresa:
 *
 * - o caixa livre do ano (o que a operação deixou, menos as obras e o produto novo);
 * - o retorno do capital que trabalha (o lucro da operação sobre o valor sem o caixa que sobra);
 * - o tamanho certo de uma empresa nova (o que o mercado compra, e não o que o caixa aguenta);
 * - quanto um produto novo rende de verdade, com a demanda e a estrutura que a empresa tem.
 *
 * E o que ele faz com elas: vende a estrutura parada, manda para cima o caixa que uma empresa não usa e manda para baixo
 * o que falta a quem tem fila de pedidos.
 */
import { donaDe, empresasDe } from './campos.ts';
import type { Conteudo } from './conteudo.ts';
import { controladoraEmpresa, motivoParaNaoOperarGrupo, operarGrupo } from './grupo.ts';
import { reserva } from './mandato-sisic.ts';
import { atratividade, custoDaObra, custoDoLancamento, economiaDo, fatorDoInsumo, forcaDaConcorrente, mercadoDoSetor, motivoParaNaoOperarNegocio, ocupacaoDe, ofertaDe, operarNegocio, precoDoSetor, PRECOS, procura, type Preco } from './negocio.ts';
import { estruturaDe } from './unidades.ts';
import { livreDe, operadora } from './frentes.ts';
import { mercadoNoPais } from './mundo-das-empresas.ts';
import type { Parceiro } from './constantes.ts';
import { ATRATIVIDADE_NO_CRESCIMENTO, CAPACIDADE_DA_FUNDACAO, CAPITAL_MINIMO_EMPRESA, CONCORRENCIA, DEMANDA_DA_FUNDACAO, PRODUTO } from './regras.ts';
import { controladaPor } from './societario.ts';
import { formatarDinheiro as reais } from './texto.ts';
import type { Entidade, EstadoVida, Mudanca } from './tipos.ts';

/** O dinheiro que muda de bolso sem ser da operação: o que os sócios põem ou tiram, o banco, a compra de empresas, o juro. */
const NAO_E_OPERACAO = new Set(['capital', 'aporte', 'dividendos', 'credito', 'carteira', 'inflacao', 'pro_labore', 'resgate_grupo', 'aquisicao', 'papel', 'bonus', 'garantia', 'recompra']);

/** Quanto do que passou no caixa das empresas neste ano veio da operação, e quanto foi para crescer. */
export interface CaixaDoAno {
  operacao: number;
  crescer: number;
}
export function caixaDoAno(e: EstadoVida, ids: ReadonlySet<string>, emCurso: readonly Mudanca[] = []): CaixaDoAno {
  const r: CaixaDoAno = { operacao: 0, crescer: 0 };
  const somar = (m: Mudanca): void => {
    if (!m.d || !m.c.endsWith('.caixa') || !ids.has(m.c.slice(0, -6)) || ids.has(m.p ?? '')) return;
    if (m.r === 'obra' || m.r === 'lancamento' || m.r === 'integracao' || m.r === 'exportar') r.crescer -= m.d;
    else if (m.r === 'aquisicao' || (m.r === 'capital' && m.d < 0)) r.crescer -= m.d;
    else if (!NAO_E_OPERACAO.has(m.r ?? '')) r.operacao += m.d;
  };
  for (let i = e.historico.length - 1; i >= 0 && e.historico[i]!.ano === e.ano; i--) for (const m of e.historico[i]!.mudancas ?? []) somar(m);
  for (const m of emCurso) somar(m);
  return r;
}

/** O retorno do capital que trabalha: o lucro sobre o que a empresa vale, sem contar o caixa que ela não usa. */
export function retornoDoCapital(e: EstadoVida, x: Entidade): number {
  const parado = Math.max(0, (x.n['caixa'] ?? 0) - reserva(e, x));
  return (x.n['lucro'] ?? 0) / Math.max(1, (x.n['valor'] ?? 0) - parado);
}

/** A parte do mercado livre que uma empresa nova consegue disputar nos primeiros anos. */
const FATIA_DE_QUEM_CHEGA = 0.1;
/** O tamanho certo de uma empresa nova: a estrutura que os clientes que ela consegue disputar ocupam, e nem um galpão a mais. */
export function capitalDaNova(e: EstadoVida, c: Conteudo, setor: string, pais: Parceiro | undefined, teto: number): number {
  const eco = economiaDo(c.setores.get(setor));
  const mercado = pais ? mercadoNoPais(e, c, c.setores.get(setor), pais, eco.peso) : mercadoDoSetor(e, eco);
  let ocupado = 0;
  for (const x of Object.values(e.entidades)) if (x.tipo === 'empresa' && x.vivo !== false && x.t['setor'] === setor && (x.t['pais'] ?? '') === (pais ?? '')) ocupado += x.n['demanda'] ?? 0;
  const clientes = Math.max(0, mercado - ocupado) * FATIA_DE_QUEM_CHEGA;
  return Math.floor(Math.min(teto, Math.max(CAPITAL_MINIMO_EMPRESA, (clientes / DEMANDA_DA_FUNDACAO) * (eco.giro / CAPACIDADE_DA_FUNDACAO))));
}

/**
 * O que um produto novo rende por ano, sobre o que custa: quatro anos com ele e sem ele, com a mesma concorrente, a mesma
 * estrutura e os mesmos pedidos. `contribuicao` é o que sobra de cada real vendido.
 */
export function retornoDoLancamento(e: EstadoVida, c: Conteudo, x: Entidade, contribuicao: number, demanda = procura(e, c, x)): number {
  const rival = forcaDaConcorrente(x);
  const teto = (x.n['capacidade'] ?? 0) + (x.n['obra'] ?? 0);
  const vender = (qualidade: number, marca: number): number => {
    const sim = { ...x, n: { ...x.n, qualidade: Math.min(100, (x.n['qualidade'] ?? 50) + qualidade), marca: Math.min(100, (x.n['marca'] ?? 50) + marca) } };
    const passo = 1 + (x.n['tracao'] ?? 0) / 100 + (atratividade(sim) - rival) * ATRATIVIDADE_NO_CRESCIMENTO;
    let pedidos = demanda;
    let total = 0;
    for (let ano = 0; ano < 4; ano++) total += Math.min(teto, (pedidos *= Math.max(0.5, passo)));
    return total;
  };
  const ganho = (vender(PRODUTO.qualidade, PRODUTO.marca) - vender(0, 0)) * Math.max(0, contribuicao);
  return ganho / 4 / Math.max(1, custoDoLancamento(x));
}

/** O que sobra de cada real vendido, com o preço, as verbas e o insumo de hoje: é o que a estrutura nova vai render. */
export function contribuicaoDe(e: EstadoVida, c: Conteudo, x: Entidade): number {
  const nivel = PRECOS[(x.t['preco'] as Preco | undefined) ?? 'medio'];
  const tarifa = precoDoSetor(ofertaDe(e, x.t['setor'])) * (x.q['guerra'] ? 1 - CONCORRENCIA.corteNaGuerra : 1) * nivel.preco;
  const custo = (1 - economiaDo(c.setores.get(x.t['setor'] ?? '')).margem) * fatorDoInsumo(e, c, x) * estruturaDe(e, c, x).fatorDoCentro * nivel.custo;
  return tarifa * (1 - (x.n['marketing'] ?? 0) - (x.n['pd'] ?? 0)) - custo;
}

/**
 * O que uma obra rende por ano sobre o que custa: a venda a mais que os pedidos parados garantem, menos o custo fixo da
 * estrutura nova. A média da empresa (o lucro sobre o valor) não serve para isso: a que tem cem vezes mais pedidos do que
 * atende ouvia "7% de retorno" para o escritório que se pagava no ano (I-466).
 */
export function retornoDaObra(e: EstadoVida, c: Conteudo, x: Entidade, fracao: number, contribuicao = contribuicaoDe(e, c, x), fila = ocupacaoDe(e, c, x) - 1): number {
  const ganho = (x.n['capacidade'] ?? 0) * (contribuicao * Math.min(fracao, Math.max(0, fila)) - economiaDo(c.setores.get(x.t['setor'] ?? '')).fixo * fracao) * 0.75;
  return ganho / Math.max(1, custoDaObra(c, x, fracao, e));
}

/** A folga que uma empresa guarda na estrutura para crescer; o que passa disso, com os pedidos caindo ou parados, é máquina parada. */
const FOLGA_DA_ESTRUTURA = 1.2;
const OCIOSA_ABAIXO_DE = 0.7;

/**
 * O fim do ano do capital, depois de o conselho decidir os projetos. Devolve o que foi feito, em frases. Só mexe no que quem
 * joga controla, e só sobe o caixa de quem é inteira do grupo (com sócio, mandar dinheiro para cima é decisão dos dois).
 */
export function porCapitalParaTrabalhar(e: EstadoVida, c: Conteudo, grupo: readonly Entidade[], ocupadas: ReadonlySet<string>, reg: Mudanca[], origem: number): { frases: string[]; vendeu: number; subiu: number; desceu: number } {
  const frases: string[] = [];
  let vendeu = 0;
  let subiu = 0;
  let desceu = 0;
  const vivas = grupo.filter((x) => x.vivo !== false && e.entidades[x.id] === x && controladaPor(e, x));
  const paradas: string[] = [];
  for (const x of vivas) {
    if (x.q['holding'] || !x.n['capacidade'] || (x.n['obra'] ?? 0) > 0 || ocupadas.has(x.id)) continue;
    const ocupacao = ocupacaoDe(e, c, x);
    // A empresa nova ainda está fazendo a freguesia: três anos antes de julgar.
    if (ocupacao >= OCIOSA_ABAIXO_DE || e.ano - (x.nascimento ?? e.ano) < 3) continue;
    const fracao = Math.min(0.5, Math.floor((1 - ocupacao * FOLGA_DA_ESTRUTURA) * 100) / 100);
    const op = { tipo: 'cortar' as const, empresa: x.id, fracao };
    if (fracao < 0.1 || (x.n['capacidade'] ?? 0) * (1 - fracao) < 20_000 || motivoParaNaoOperarNegocio(e, c, op)) continue;
    const antes = x.n['caixa'] ?? 0;
    operarNegocio(e, c, op, reg, x.nome);
    vendeu += (x.n['caixa'] ?? 0) - antes;
    paradas.push(`${x.nome} (${Math.round(fracao * 100)}%)`);
  }
  if (paradas.length > 0) frases.push(`O conselho vendeu estrutura parada: ${paradas.join(', ')}. Entraram ${reais(vendeu)}.`);
  // De baixo para cima: o caixa que a empresa não usa vai para quem controla e decide onde ele rende mais.
  // Menos o de quem paga a pesquisa, o espaço e os países: a verba deles é uma parte do caixa livre dela.
  const pagadora = operadora(e);
  for (const x of [...vivas].reverse()) {
    if (x === pagadora) continue;
    const mae = controladoraEmpresa(e, x);
    if (!mae || x.t['pais'] && e.entidades[x.t['pais']]?.q['sancao'] || (x.n['participacao'] ?? 1) < 0.9999 || !controladaPor(e, mae)) continue;
    if ((x.n['divida'] ?? 0) >= 1) continue;
    const valor = Math.floor((x.n['caixa'] ?? 0) - reserva(e, x) * 1.5);
    const op = { tipo: 'transferirCaixa' as const, de: x.id, para: mae.id, valor };
    if (valor < Math.max(10_000, (x.n['valor'] ?? 0) * 0.05) || motivoParaNaoOperarGrupo(e, c, op)) continue;
    operarGrupo(e, c, op, reg, origem);
    subiu += valor;
  }
  if (subiu >= 1) frases.push(`${reais(subiu)} que sobravam nas empresas subiram para quem controla, para virar investimento.`);
  // De cima para baixo: quem tem mais pedido do que entrega e rende bem recebe o dinheiro da próxima obra.
  const comFila = vivas
    .filter((x) => !x.q['holding'] && donaDe(x) !== 'eu' && (x.n['participacao'] ?? 1) >= 0.9999 && (x.n['obra'] ?? 0) <= 0 && ocupacaoDe(e, c, x) > 1.05 && (x.n['lucro'] ?? 0) > 0)
    .sort((a, b) => retornoDoCapital(e, b) - retornoDoCapital(e, a));
  for (const x of comFila) {
    const mae = controladoraEmpresa(e, x);
    if (!mae || !controladaPor(e, mae)) continue;
    // O dinheiro da obra que os pedidos pedem: até dobrar a estrutura, e nunca mais que um quarto do que a dona tem livre.
    const eco = economiaDo(c.setores.get(x.t['setor'] ?? ''));
    const obra = (x.n['capacidade'] ?? 0) * Math.min(1, ocupacaoDe(e, c, x) - 1) * eco.giro;
    const falta = obra + reserva(e, x) - (x.n['caixa'] ?? 0);
    const valor = Math.floor(Math.min(falta, Math.max(0, (mae.n['caixa'] ?? 0) - reserva(e, mae)) * 0.25));
    const op = { tipo: 'transferirCaixa' as const, de: mae.id, para: x.id, valor };
    if (valor < 10_000 || motivoParaNaoOperarGrupo(e, c, op)) continue;
    operarGrupo(e, c, op, reg, origem);
    desceu += valor;
    frases.push(`${mae.nome} pôs ${reais(valor)} em ${x.nome}, que tem mais pedido do que entrega.`);
  }
  return { frases, vendeu, subiu, desceu };
}

/**
 * As empresas que podem mandar o caixa livre até a que paga as grandes obras, da mais funda para a mais alta: inteiras do
 * grupo, abaixo dela, sem dívida e fora de país com sanção. Com 35 empresas, juntar uma por uma eram 35 formulários (o dono,
 * 28/12: o grupo tinha R$ 4.680 trilhões em caixa, e a empresa que paga, R$ 25 trilhões).
 */
function abaixoDaPagadora(e: EstadoVida): { x: Entidade; mae: Entidade }[] {
  const pagadora = operadora(e);
  if (!pagadora) return [];
  const saida: { x: Entidade; mae: Entidade; fundo: number }[] = [];
  for (const x of empresasDe(e)) {
    const primeira = controladoraEmpresa(e, x);
    let fundo = 0;
    let y: Entidade | undefined = x;
    while (y && y !== pagadora && fundo < 30) {
      if ((y.n['participacao'] ?? 1) < 0.9999 || (y.n['divida'] ?? 0) >= 1 || (y.t['pais'] && e.entidades[y.t['pais']]?.q['sancao'])) break;
      y = controladoraEmpresa(e, y);
      fundo++;
    }
    if (primeira && y === pagadora && fundo > 0) saida.push({ x, mae: primeira, fundo });
  }
  return saida.sort((a, b) => b.fundo - a.fundo);
}
/** Quanto o grupo tem livre abaixo de quem paga, e em quantas empresas. */
export function caixaParaJuntar(e: EstadoVida): { valor: number; empresas: number } {
  const livres = abaixoDaPagadora(e).map(({ x }) => Math.floor(livreDe(e, x))).filter((v) => v >= 10_000);
  return { valor: livres.reduce((t, v) => t + v, 0), empresas: livres.length };
}
export function juntarCaixa(e: EstadoVida, c: Conteudo, reg: Mudanca[]): { texto: string; resumo: string } {
  const { empresas } = caixaParaJuntar(e);
  const pagadora = operadora(e)!;
  const antes = pagadora.n['caixa'] ?? 0;
  for (const { x, mae } of abaixoDaPagadora(e)) {
    const op = { tipo: 'transferirCaixa' as const, de: x.id, para: mae.id, valor: Math.floor(livreDe(e, x)) };
    if (op.valor >= 10_000 && !motivoParaNaoOperarGrupo(e, c, op)) operarGrupo(e, c, op, reg, e.historico.at(-1)?.id ?? 0);
  }
  const chegou = reais((pagadora.n['caixa'] ?? 0) - antes);
  return {
    texto: `${chegou} que estavam parados em ${empresas === 1 ? 'uma empresa do grupo' : `${empresas} empresas do grupo`} chegaram ao caixa da ${pagadora.nome}. Cada uma ficou com a reserva dela.`,
    resumo: `juntou ${chegou} do caixa do grupo numa empresa só`,
  };
}

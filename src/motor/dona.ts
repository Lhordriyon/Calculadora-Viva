/**
 * De quem é o que as frentes rendem (I-251, I-252): a rede de países, o que há no espaço e as patentes são da empresa que
 * os montou. O valor de cada um mora nela (`empresa.fr_rede`, `fr_espaco`, `fr_patentes`), entra no preço e vai com ela
 * na venda, na fusão e na herança. As três têm a mesma dona, a que paga e recebe (frentes.ts › operadora).
 */
import { rendaDoEspaco } from './alem.ts';
import { VALORES_DAS_FRENTES } from './campos.ts';
import type { Conteudo } from './conteudo.ts';
import { contar, donaDasFrentes, frentesSairam, num, operadora, porNum, porTxt, receber, txt, decisao } from './frentes.ts';
import { definirNumero } from './livro.ts';
import { passoEm, vendaDa } from './nacoes.ts';
import { formatarDinheiro as reais } from './texto.ts';
import type { Entidade, EstadoVida, Mudanca } from './tipos.ts';

/** Quantos anos de renda quem compra paga: o espaço, como a rede (7); a patente vence um pouco todo ano, e vale menos. */
const ANOS_DE_RENDA = { espaco: 7, patentes: 4 } as const;

/** Quanto vale cada coisa hoje. Existe e não rende (o telescópio): vale R$ 1, só para ter dona. */
function valores(e: EstadoVida, c: Conteudo): Record<(typeof VALORES_DAS_FRENTES)[number], number> {
  const la = c.frentes.nacoes.filter((d) => passoEm(e, d.id) > 0);
  const fora = c.frentes.espaco.filter((d) => num(e, `esp_${d.id}`) > 0);
  const royalties = num(e, 'royalties');
  return {
    fr_rede: la.length === 0 ? 0 : Math.max(1, la.reduce((s, d) => s + vendaDa(e, d), 0)),
    fr_espaco: fora.length === 0 ? 0 : Math.max(1, Math.round(fora.reduce((s, d) => s + rendaDoEspaco(e, c, d), 0) * ANOS_DE_RENDA.espaco)),
    fr_patentes: royalties < 1 ? 0 : Math.round(royalties * ANOS_DE_RENDA.patentes),
  };
}

/** Depois de qualquer mudança no que as frentes têm: o valor fica na empresa que as toca. */
export function atualizarDona(e: EstadoVida, c: Conteudo, reg: Mudanca[], x: Entidade): void {
  const v = valores(e, c);
  // Quem abre o primeiro país já entra pelo mapa certo; o save de antes acertou a conta dele ao abrir.
  if (num(e, 'mapa') === 0 && v.fr_rede > 0) porNum(e, reg, 'mapa', 1);
  for (const k of VALORES_DAS_FRENTES) definirNumero(e, reg, x.id, k, v[k]);
  porNum(e, reg, 'tem_dona', VALORES_DAS_FRENTES.some((k) => v[k] > 0) ? 1 : 0);
}

/** Quanto valia a rede no mapa de antes (I-255): o valor guardado na dona ou, no save sem ele, o que foi pago, pela régua da venda. */
function redeDeAntes(e: EstadoVida, x: Entidade): number {
  if ((x.n['fr_rede'] ?? 0) > 0) return x.n['fr_rede']!;
  if (num(e, 'tem_dona') > 0) return 0;
  // País por país: no livro, o passo vem logo depois do pagamento dele. O que já foi vendido não conta.
  const pago = new Map<string, number>();
  for (const h of e.historico) {
    let ultimo = 0;
    for (const m of h.mudancas ?? []) {
      if (m.r === 'nacao' && m.c.endsWith('.caixa') && (m.d ?? 0) < 0) ultimo = -m.d!;
      else if (m.c.startsWith('pais.fr_nac_')) {
        const id = m.c.slice(12);
        if (h.ref === 'frente:sair') pago.delete(id);
        else if ((m.d ?? 0) > 0) pago.set(id, (pago.get(id) ?? 0) + ultimo);
        ultimo = 0;
      }
    }
  }
  let v = 0;
  for (const [id, p] of pago) if (passoEm(e, id) > 0) v += p;
  return Math.round(v * 0.7);
}

/**
 * O save de antes tinha países inventados: com os de verdade, a operação que passou a valer menos é devolvida em dinheiro.
 * Roda ao abrir o save, antes de qualquer ordem: uma compra ou uma venda no meio mudava a conta.
 */
export function acertarMapa(e: EstadoVida, c: Conteudo): void {
  const x = donaDasFrentes(e) ?? operadora(e);
  if (num(e, 'mapa') > 0 || !x || !Object.entries(e.entidades['pais']?.n ?? {}).some(([k, v]) => v > 0 && k.startsWith('fr_nac_'))) return;
  const reg: Mudanca[] = [];
  const causas = decisao(e, 'frente:nacao');
  const volta = Math.max(0, redeDeAntes(e, x) - valores(e, c).fr_rede);
  porNum(e, reg, 'mapa', 1);
  receber(e, reg, x, volta, 'exterior', 'nacao');
  definirNumero(e, reg, x.id, 'fr_rede', valores(e, c).fr_rede);
  const sobra = volta >= 1 ? ` A rede ${x.genero === 'm' ? 'do' : 'da'} ${x.nome} vale menos na conta certa, e a diferença, ${reais(volta)}, voltou para o caixa.` : '';
  contar(e, 'mapa', `O mapa do mundo foi corrigido: cada país agora tem o nome, a gente e a renda de verdade. As suas operações continuam de pé.${sobra}`, 'viu o mapa do mundo ser corrigido', reg, causas);
}

/** No começo do ano das frentes: conta o que saiu com a empresa, e nunca deixa a renda cair no colo de outra do grupo. */
export function conferirDona(e: EstadoVida, c: Conteudo): void {
  acertarMapa(e, c);
  const foi = txt(e, 'foi');
  if (foi) {
    const reg: Mudanca[] = [];
    const o = txt(e, 'foi_o');
    // A causa é a entrada que levou a empresa.
    const levou = e.historico.findLast((h) => h.mudancas?.some((m) => m.c === 'pais.ft_foi' && m.t));
    porTxt(e, reg, 'foi', '');
    porTxt(e, reg, 'foi_o', '');
    contar(e, 'fim', `${foi} saiu do grupo e levou o que era dela: ${o}. O que rendia agora rende para outro dono.`, `ficou sem ${o}`, reg, levou ? [levou.id] : []);
  }
  // Sem a empresa (quem herdou sem ela), não há a quem pagar. O save de antes, sem a marca, fica com a que já recebia.
  const algo = Object.entries(e.entidades['pais']?.n ?? {}).some(([k, v]) => v > 0 && /^fr_(nac_|esp_|royalties$)/.test(k));
  if (algo && !(num(e, 'tem_dona') > 0 ? donaDasFrentes(e) : operadora(e))) {
    const reg: Mudanca[] = [];
    frentesSairam(e, reg);
    contar(e, 'fim', 'Sem a empresa que respondia por elas, as operações lá fora, as do espaço e as patentes ficaram com quem já tocava cada uma.', 'perdeu o que a empresa tinha lá fora', reg);
  }
}

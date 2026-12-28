/**
 * As obras de uma geração (I-313, pedido do dono em 28/12: "o tamanho do meu capital parece ser gigante demais até para o
 * que foi feito para ele"). O maior feito custava 3,5% da fortuna dele. Estas custam de 3% a 6% do PIB, pagas ano a ano
 * por dez a quinze anos: o país não constrói tudo de uma vez, e cada ano pago já muda um pedaço.
 *
 * Quem começa se compromete. Sem caixa, a obra para e espera (o que ficou pronto fica); com caixa de novo, ela volta.
 * No país: `fr_ger_<id>` é quantos anos já foram pagos e `fr_gera_<id>`, se está de pé (1), parada (2) ou não (0).
 */
import type { AreaDaCiencia, AreaDaObra } from './esquema.ts';
import { cabeConstruir, contar, decisaoSobre, livreDe, num, operadora, pagar, pibDaqui, porNum } from './frentes.ts';
import { somar } from './livro.ts';
import { formatarDinheiro as reais } from './texto.ts';
import type { EstadoVida, Mudanca } from './tipos.ts';

export interface ObraDeGeracao {
  id: string;
  nome: string;
  frase: string;
  anos: number;
  /** O custo inteiro, em parte do PIB do ano em que cada parcela é paga. */
  custo: number;
  muda: string;
  obras?: Partial<Record<AreaDaObra, number>>;
  ciencia?: Partial<Record<AreaDaCiencia, number>>;
  comeco: string;
  metade: string;
  fim: string;
}
export const OBRAS_DE_GERACAO: readonly ObraDeGeracao[] = [
  { id: 'agua', nome: 'Água e esgoto em toda casa', frase: 'Cano embaixo da terra não dá foto. Dá criança sem dor de barriga.', anos: 10, custo: 0.03, muda: 'a saúde pública sobe muito, e a pobreza cai', obras: { saude: 14, pobreza: 5 }, comeco: 'A primeira vala abriu na rua mais baixa do bairro mais longe. Um senhor pôs a cadeira na calçada para assistir.', metade: 'Metade das casas já tem esgoto. Um posto de saúde fechou a sala do soro por falta de criança desidratada, e virou sala de leitura.', fim: 'A última casa foi ligada numa quinta-feira. A dona abriu a torneira, fechou, abriu de novo e chamou a vizinha para ver.' },
  { id: 'escolas', nome: 'Uma escola boa em cada bairro', frase: 'A mesma escola para o filho da faxineira e o da patroa.', anos: 12, custo: 0.04, muda: 'a educação sobe muito, e a violência cai', obras: { educacao: 16, violencia: 4 }, comeco: 'As primeiras escolas abriram com biblioteca, horta e professor bem pago. Teve mãe que dormiu na fila da matrícula.', metade: 'Metade dos bairros já tem a sua escola. Uma turma ganhou da escola particular num torneio de matemática e pediu desculpas pelo barulho.', fim: 'A última escola abriu. A professora da primeira turma tinha sido aluna da primeira escola.' },
  { id: 'casas', nome: 'Ninguém sem teto', frase: 'Uma chave para cada família, e o endereço no papel.', anos: 15, custo: 0.06, muda: 'a pobreza e a violência caem muito', obras: { pobreza: 14, violencia: 8 }, comeco: 'As primeiras famílias receberam a chave. Um menino perguntou qual era o quarto dele, e ninguém soube responder: ele nunca tinha tido um.', metade: 'Metade das casas está de pé. Numa delas, a primeira conta de luz foi para a moldura, porque tinha nome e endereço.', fim: 'A última chave foi entregue. Embaixo do viaduto só ficou um sofá, e a prefeitura fez uma praça em volta dele.' },
  { id: 'rio', nome: 'O rio no sertão', frase: 'Levar água aonde a chuva não vai, sem secar de onde ela vem.', anos: 12, custo: 0.05, muda: 'a seca pesa menos, o país cresce e a comida rende', obras: { clima: 12, renda: 6 }, ciencia: { alimento: 15 }, comeco: 'As máquinas chegaram antes da água. Uma senhora de noventa anos disse que já tinha visto essa promessa quatro vezes.', metade: 'A água chegou à metade do caminho. A senhora molhou os pés e avisou que ainda não estava convencida.', fim: 'O rio chegou ao fim da linha. Plantaram manga, melancia e, na casa da senhora, uma roseira, porque agora dava.' },
  { id: 'luz', nome: 'O último apagão', frase: 'Sol, vento e fio enterrado, até faltar vela para vender.', anos: 10, custo: 0.04, muda: 'a energia e o clima avançam, e o país cresce', obras: { renda: 5, clima: 5 }, ciencia: { energia: 18, clima: 14 }, comeco: 'Os primeiros painéis subiram em cima de escola e de estacionamento. A sombra virou o melhor ponto do bairro.', metade: 'Metade do país já não apaga. Um elevador que vivia parando completou um ano sem prender ninguém, e o porteiro fez bolo.', fim: 'O último fio velho saiu do poste. Naquela noite choveu muito, e nenhuma luz piscou. Pouca gente notou, que era a ideia.' },
];
/** Quantas ao mesmo tempo: mais do que isso, falta gente e cimento. */
export const OBRAS_JUNTAS = 2;

export const anosPagos = (e: EstadoVida, id: string): number => num(e, `ger_${id}`);
export const obraDePe = (e: EstadoVida, id: string): 'nao' | 'andando' | 'parada' => (['nao', 'andando', 'parada'] as const)[num(e, `gera_${id}`)] ?? 'nao';
export const obraPronta = (e: EstadoVida, o: ObraDeGeracao): boolean => anosPagos(e, o.id) >= o.anos;
export const parcelaDaObra = (e: EstadoVida, o: ObraDeGeracao): number => Math.round((pibDaqui(e) * o.custo) / o.anos);
export const obrasDePe = (e: EstadoVida): ObraDeGeracao[] => OBRAS_DE_GERACAO.filter((o) => obraDePe(e, o.id) !== 'nao');

export function motivoGeracao(e: EstadoVida, id: string, sim: boolean): string | null {
  const o = OBRAS_DE_GERACAO.find((x) => x.id === id);
  if (!o) return 'obra desconhecida';
  if (!sim) return obraDePe(e, id) === 'nao' ? 'ela não está em andamento' : null;
  if (obraPronta(e, o)) return 'já está pronta';
  if (obraDePe(e, id) !== 'nao') return 'já está em andamento';
  if (obrasDePe(e).length >= OBRAS_JUNTAS) return `o país só toca ${OBRAS_JUNTAS} obras deste tamanho ao mesmo tempo`;
  const x = operadora(e);
  if (!x) return 'você precisa de uma empresa no Brasil';
  const falta = parcelaDaObra(e, o) * 2 - livreDe(e, x);
  return falta > 0.5 ? `é preciso ter dois anos de obra no caixa livre, e faltam ${reais(falta)}` : null;
}
export function operarGeracao(e: EstadoVida, reg: Mudanca[], id: string, sim: boolean): { texto: string; resumo: string } {
  const o = OBRAS_DE_GERACAO.find((x) => x.id === id)!;
  porNum(e, reg, `gera_${id}`, sim ? 1 : 0);
  if (!sim) return { texto: `Você parou a obra (${o.nome}) com ${anosPagos(e, id)} de ${o.anos} anos feitos. O que está pronto fica. O resto virou tapume.`, resumo: `parou uma obra de geração: ${o.nome}` };
  const volta = anosPagos(e, id) > 0;
  return { texto: volta ? `As máquinas voltaram (${o.nome}). Faltam ${o.anos - anosPagos(e, id)} anos.` : `Você assinou a obra (${o.nome}): ${o.anos} anos, ${reais(parcelaDaObra(e, o))} por ano. ${o.comeco}`, resumo: `${volta ? 'retomou' : 'começou'} uma obra de geração: ${o.nome}` };
}

/** O ano das obras: cada uma paga a parcela e entrega um pedaço, ou para por falta de dinheiro. */
export function anoDaGeracao(e: EstadoVida): void {
  for (const o of obrasDePe(e)) {
    const causa = decisaoSobre(e, 'frente:geracao', `pais.fr_gera_${o.id}`);
    const x = operadora(e);
    const parcela = parcelaDaObra(e, o);
    const reg: Mudanca[] = [];
    if (!x || livreDe(e, x) < parcela || cabeConstruir(e) < parcela) {
      if (obraDePe(e, o.id) === 'parada') continue;
      porNum(e, reg, `gera_${o.id}`, 2);
      contar(e, 'geracao_ano', `A obra parou (${o.nome}): ${!x || livreDe(e, x) < parcela ? `faltou dinheiro para os ${reais(parcela)} do ano` : 'o país já constrói tudo o que consegue'}. Ela volta sozinha quando der.`, `viu parar uma obra de geração: ${o.nome}`, reg, causa);
      continue;
    }
    pagar(e, reg, x, parcela, 'mercado', 'feito');
    const n = anosPagos(e, o.id) + 1;
    porNum(e, reg, `ger_${o.id}`, n);
    if (obraDePe(e, o.id) === 'parada') porNum(e, reg, `gera_${o.id}`, 1);
    for (const [a, v] of Object.entries(o.obras ?? {})) porNum(e, reg, `obra_${a}`, Math.round((num(e, `obra_${a}`) + v / o.anos) * 100) / 100);
    for (const [a, v] of Object.entries(o.ciencia ?? {})) porNum(e, reg, `cie_${a}`, Math.round((num(e, `cie_${a}`) + v / o.anos) * 100) / 100);
    if (n >= o.anos) {
      porNum(e, reg, `gera_${o.id}`, 0);
      somar(e, reg, 'eu', 'fama', 6);
      somar(e, reg, 'eu', 'influencia', 4);
      somar(e, reg, 'eu', 'felicidade', 6);
      contar(e, 'geracao_ano', o.fim, `terminou uma obra de geração: ${o.nome}`, reg, causa);
    } else contar(e, 'geracao_ano', n === Math.ceil(o.anos / 2) ? o.metade : `Mais um ano de obra (${o.nome}): ${n} de ${o.anos}.`, `pagou um ano da obra: ${o.nome}`, reg, causa, n !== Math.ceil(o.anos / 2));
  }
}

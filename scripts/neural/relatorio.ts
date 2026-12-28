/** A parte do relatório que fala de erros (I-265 a I-268): o que o inspetor achou, o que o jogador neural tentou e o que a rede estranhou. */
import { ERROS, juntarAchados, type ErroJunto } from '../../src/motor/inspetor.ts';
import { dec, numero } from '../../src/motor/inteligencia.ts';
import type { VidaObservada } from '../../src/motor/observacao.ts';
import type { VidaExplorada } from './explorador.ts';
import { SITUACOES, type Mudanca } from './comparar.ts';
import { VARIAVEIS } from './mundo.ts';
import { TIPOS_DE_OPERACAO } from './operacoes.ts';
import type { EstudoDoMundo } from './prova.ts';

const pct = (x: number): string => `${dec(100 * x, x < 0.1 && x > 0 ? 1 : 0)}%`;
const limpar = (t: string): string => t.replace(/\s+/g, ' ').replace(/\|/g, '/').trim();

function tabela(lista: readonly ErroJunto[], total: number): string[] {
  return [
    '| O que é | Onde | Vidas | Medida | Para ver |',
    '|---|---|---|---|---|',
    ...lista.map((x) => `| ${ERROS[x.erro].nome} | \`${limpar(x.onde)}\` | ${x.vidas} de ${total} | ${limpar(x.medida)}${x.parte !== undefined ? ` (${pct(x.parte)} das vezes)` : ''}${x.trecho ? `: “${limpar(x.trecho).slice(0, 110)}”` : ''} | semente ${x.exemplo.semente}${x.exemplo.geracao > 1 ? `, geração ${x.exemplo.geracao}` : ''}${x.exemplo.estrategia ? `, ${x.exemplo.estrategia}` : ''}, ${x.exemplo.ano} |`),
    '',
  ];
}

export interface Aprendizado {
  perdaSequencia: number;
  perdaGosto: number;
  aoAcaso: { sequencia: number; gosto: number };
  pesos: { traco: string; peso: number }[];
}

export interface Neural {
  aprendizado: Aprendizado;
  exploradas: readonly VidaExplorada[];
  mundo?: EstudoDoMundo;
}

export function secaoDeErros(vidas: readonly VidaObservada[], n?: Neural): string[] {
  const l = ['## Erros encontrados', ''];
  const todas = [...vidas, ...(n?.exploradas.map((x) => x.vida) ?? [])];
  const achados = juntarAchados(todas);
  const fatos = achados.filter((x) => ERROS[x.erro].natureza === 'fato');
  const hipoteses = achados.filter((x) => ERROS[x.erro].natureza !== 'fato');
  l.push(`O inspetor leu cada toque e cada ano de ${todas.length} vidas${n ? ` (${vidas.length} observadas e ${n.exploradas.length} jogadas pelo jogador neural)` : ''} e procurou ${Object.keys(ERROS).length} tipos de erro. **Fato** é o que está errado em qualquer leitura; **hipótese** é o que merece um olhar.`, '');
  l.push(`### Fatos (${fatos.length})`, '', ...(fatos.length > 0 ? tabela(fatos.slice(0, 40), todas.length) : ['Nenhum nesta rodada.', '']));
  l.push(`### Hipóteses (${hipoteses.length})`, '', ...(hipoteses.length > 0 ? tabela(hipoteses.slice(0, 40), todas.length) : ['Nenhuma nesta rodada.', '']));
  if (hipoteses.length > 40 || fatos.length > 40) l.push(`A tabela mostra 40 de cada; há ${Math.max(0, hipoteses.length - 40) + Math.max(0, fatos.length - 40)} a mais.`, '');
  if (!n) return l;
  const { aprendizado: a, exploradas } = n;
  const feitas = new Set(exploradas.flatMap((x) => Object.keys(x.feitas)));
  const nunca = TIPOS_DE_OPERACAO.filter((k) => !feitas.has(k));
  l.push('## O jogador neural', '');
  l.push(`Duas redes pequenas aprenderam a jogar com as vidas observadas: uma gera a próxima decisão, a outra escolhe nos eventos. Uma parte joga como as vidas que viu; a outra é curiosa e procura o que quase ninguém faz. Rodou ${exploradas.length} vidas e fez ${TIPOS_DE_OPERACAO.length - nunca.length} dos ${TIPOS_DE_OPERACAO.length} tipos de operação do jogo${nunca.length > 0 ? ` (faltaram: ${nunca.map((k) => `\`${k}\``).join(', ')})` : ''}.`, '');
  l.push(`- A próxima decisão: a rede dá a ela, em média, ${pct(Math.exp(-a.perdaSequencia))} de chance; ao acaso seria ${pct(Math.exp(-a.aoAcaso.sequencia))}. Nos eventos, ${pct(Math.exp(-a.perdaGosto))} contra ${pct(Math.exp(-a.aoAcaso.gosto))}. (Medido nas vidas em que aprendeu.)`);
  l.push(`- O que mais pesou nas escolhas: ${a.pesos.slice(0, 5).map((p) => `${p.traco} (${p.peso > 0 ? '+' : '−'}${dec(Math.abs(p.peso), 1)})`).join(', ')}.`, '');
  if (vidas.length < 10) l.push(`${vidas.length === 1 ? 'Uma vida só ensina' : `${vidas.length} vidas ensinam`} pouco: o jeito aprendido ainda é quase o acaso. Vale a parte curiosa, que não depende disso.`, '');
  if (n.mundo) {
    const m = n.mundo;
    l.push('## A rede do mundo', '');
    l.push(`Uma rede generativa aprendeu como um ano vira o outro (${m.transicoes.toLocaleString('pt-BR')} anos) e disse que anos ela não geraria. Para saber se vale a pena, erros foram plantados em ${m.deFora} vidas que ela nunca viu; ao lado, a régua simples (a distância da média). As duas apitam à toa em 1 a cada 100 anos.`, '');
    l.push('| Erro plantado | Rede achou | Régua achou |', '|---|---|---|', ...m.prova.anos.map((x) => `| ${x.nome} | ${pct(x.rede)} | ${pct(x.regua)} |`), '');
    l.push('Os anos que ela menos esperava (hipóteses; estranho não é errado):', '', ...m.estranhos.map((x) => `- ${x.numero}: de ${numero(x.de)} para ${numero(x.para)} em ${x.ano} (${x.vida})`), '');
  }
  return l;
}

export function secaoDaComparacao(lista: readonly Mudanca[], corte: number, antes: number, agora: number): string[] {
  const l = ['## O que mudou desde a rodada de referência', '', `${antes} vidas de antes contra ${agora} de agora. Entra o que se afastou mais de ${dec(corte, 1)} desvios em alguma situação.`, ''];
  const fortes = lista.filter((x) => Math.abs(x.z) > corte).slice(0, 20);
  if (fortes.length === 0) return [...l, 'Nada mudou além do acaso.', ''];
  return [...l, ...fortes.map((x) => `- ${VARIAVEIS[x.variavel]!.nome} ${SITUACOES[x.situacao]!.nome}: ${x.z > 0 ? 'sobe mais' : 'sobe menos ou cai mais'} por ano do que antes (${dec(x.z, 1)} desvios, ${x.vidas} vidas)`), ''];
}

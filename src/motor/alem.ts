/**
 * Além do que cabe numa empresa: o espaço (I-218) e os grandes feitos (I-223). Os dois respondem à mesma pergunta: o que
 * fazer com dinheiro que não acaba. O espaço pede ciência antes, tem níveis sem teto, gente morando e receita; os feitos
 * se repetem em escala crescente, e a cada três o mundo reage a quem pode tanto.
 */
import { PARCEIROS } from './constantes.ts';
import type { Conteudo } from './conteudo.ts';
import { atualizarDona } from './dona.ts';
import { linhasProntas } from './ciencia.ts';
import type { AreaDaCiencia, AreaDaObra, DefEspaco } from './esquema.ts';
import { contar, decisao, decisaoSobre, escala, faltaCaixa, num, operadora, pagar, pibDaqui, porNum, porTxt, receber, txt, cabe } from './frentes.ts';
import { somar } from './livro.ts';
import { aleatorio } from './rng.ts';
import { formatarDinheiro as reais } from './texto.ts';
import type { EstadoVida, Mudanca } from './tipos.ts';

// ---------------------------------------------------------------- o espaço

export const nivelNoEspaco = (e: EstadoVida, id: string): number => num(e, `esp_${id}`);
export const defEspaco = (c: Conteudo, id: string): DefEspaco | undefined => c.frentes.espaco.find((x) => x.id === id);
export const custoNoEspaco = (e: EstadoVida, d: DefEspaco): number => Math.round(d.custo * 1.5 ** nivelNoEspaco(e, d.id) * escala(e));
/** Quanto do que foi posto volta por ano: o cinturão e a refinaria vendem; o telescópio, não. */
const VOLTA: Record<string, number> = { orbita: 0.05, estufa: 0.03, lua: 0.05, oculto: 0, orbital: 0.07, cinturao: 0.12, marte: 0.04, fobos: 0.08, venus: 0.04, europa: 0, tita: 0.1, habitat: 0.05, netuno: 0, estrela: 0 };
/** Quem mora em cada lugar, no primeiro nível. */
const MORADORES: Record<string, number> = { orbita: 6, estufa: 2, lua: 40, oculto: 4, orbital: 30, cinturao: 12, marte: 120, fobos: 25, venus: 80, europa: 3, tita: 16, habitat: 10_000, netuno: 2, estrela: 0 };

export const moradoresDe = (e: EstadoVida, id: string): number => Math.round((MORADORES[id] ?? 0) * (nivelNoEspaco(e, id) === 0 ? 0 : 2.2 ** (nivelNoEspaco(e, id) - 1)));
/** O que os lugares do espaço vendem à Terra num ano, juntos, até 4% do PIB: o minério não vale nada sem quem compre. */
const ESPACO_NO_PIB = 0.04;
export function rendaDoEspaco(e: EstadoVida, c: Conteudo, d: DefEspaco): number {
  const total = c.frentes.espaco.reduce((s, x) => s + brutoDoEspaco(e, x), 0);
  return total > 0 ? (brutoDoEspaco(e, d) / total) * cabe(e, total, ESPACO_NO_PIB) : 0;
}
function brutoDoEspaco(e: EstadoVida, d: DefEspaco): number {
  const n = nivelNoEspaco(e, d.id);
  if (n === 0) return 0;
  const posto = (d.custo * escala(e) * (1.5 ** n - 1)) / 0.5;
  return posto * (VOLTA[d.id] ?? 0) * (d.id === 'marte' && txt(e, 'marte') === 'livre' ? 0.5 : 1);
}
export function motivoEspaco(e: EstadoVida, c: Conteudo, id: string): string | null {
  const d = defEspaco(c, id);
  if (!d) return 'lugar desconhecido';
  const falta = d.precisa - linhasProntas(e, 'espaco');
  if (falta > 0) return `${falta === 1 ? 'falta uma linha' : `faltam ${falta} linhas`} de pesquisa do espaço`;
  return faltaCaixa(e, custoNoEspaco(e, d), reais);
}
export function fazerEspaco(e: EstadoVida, c: Conteudo, reg: Mudanca[], id: string): { texto: string; resumo: string } {
  const d = defEspaco(c, id)!;
  const x = operadora(e)!;
  const custo = custoNoEspaco(e, d);
  const n = nivelNoEspaco(e, id);
  pagar(e, reg, x, custo, 'mercado', 'espaco');
  porNum(e, reg, `esp_${id}`, n + 1);
  porNum(e, reg, 'cie_espaco', num(e, 'cie_espaco') + 3);
  atualizarDona(e, c, reg, x);
  const gente = moradoresDe(e, id);
  return n === 0
    ? { texto: `${d.nome}: pronto. ${d.frase} Custou ${reais(custo)}, e o nome da ${x.nome} está pintado do lado de fora.`, resumo: `abriu ${d.curto} no espaço` }
    : { texto: `Você ampliou ${d.curto} por ${reais(custo)}.${gente > 0 ? ` Agora ${gente === 1 ? 'mora lá uma pessoa' : `moram lá ${gente.toLocaleString('pt-BR')} pessoas`}.` : ''}`, resumo: `ampliou ${d.curto} no espaço` };
}

export const marteEspera = (e: EstadoVida): boolean => nivelNoEspaco(e, 'marte') >= 4 && txt(e, 'marte') === '';
export function responderAMarte(e: EstadoVida, c: Conteudo, reg: Mudanca[], livre: boolean): { texto: string; resumo: string } {
  porTxt(e, reg, 'marte', livre ? 'livre' : 'presa');
  // A colônia rende outra coisa a partir de agora, e a empresa que a tem vale outra coisa também.
  const x = operadora(e);
  if (x) atualizarDona(e, c, reg, x);
  if (livre) {
    somar(e, reg, 'eu', 'influencia', 6);
    for (const p of PARCEIROS) if (e.entidades[p]) somar(e, reg, p, 'relacao', 3, 'frente');
    return { texto: 'Você assinou a carta de Marte. A colônia passa a decidir o próprio destino e fica com metade do que produz. A primeira lei deles proíbe cobrar pelo ar.', resumo: 'reconheceu a autonomia de Marte' };
  }
  somar(e, reg, 'eu', 'influencia', -4);
  return { texto: 'Você recusou a carta de Marte. A colônia continua sua. O recado de volta levou catorze minutos para chegar e tinha uma palavra só: "entendido".', resumo: 'recusou a autonomia de Marte' };
}

export function anoDoEspaco(e: EstadoVida, c: Conteudo): void {
  const x = operadora(e);
  const la = c.frentes.espaco.filter((d) => nivelNoEspaco(e, d.id) > 0);
  if (!x || la.length === 0) return;
  const reg: Mudanca[] = [];
  // A colônia que pediu autonomia e ouviu não faz greve de tempos em tempos.
  const greve = txt(e, 'marte') === 'presa' && aleatorio(e.rng) < 0.25;
  const total = la.reduce((s, d) => s + (greve && d.id === 'marte' ? 0 : rendaDoEspaco(e, c, d)), 0);
  receber(e, reg, x, total, 'mercado', 'espaco');
  atualizarDona(e, c, reg, x);
  if (greve) {
    contar(e, 'marte', 'A colônia de Marte parou por um ano. Ninguém de lá explicou nada: ligaram a música alto e desligaram o rádio.', 'Marte parou contra a sua recusa', reg, decisao(e, 'frente:marte'));
    return;
  }
  if (marteEspera(e) && num(e, 'marte_pediu') === 0) {
    porNum(e, reg, 'marte_pediu', e.ano);
    contar(e, 'marte', 'Chegou uma carta de Marte. Já há gente que nasceu lá e nunca viu o mar, e ela quer votar, cobrar imposto e escolher o próprio nome para as montanhas. A resposta está na aba Espaço.', 'Marte pediu autonomia', reg, decisaoSobre(e, 'frente:espaco', 'pais.fr_esp_marte'));
    return;
  }
  const moradores = la.reduce((s, d) => s + moradoresDe(e, d.id), 0);
  const marco = [100, 1000, 10_000, 100_000, 1_000_000].filter((m) => moradores >= m).at(-1) ?? 0;
  if (marco > num(e, 'marco_espaco')) {
    porNum(e, reg, 'marco_espaco', marco);
    contar(e, 'fora', `Já moram fora da Terra mais de ${marco.toLocaleString('pt-BR')} pessoas. ${marco <= 100 ? 'Nasceu a primeira criança que chama a Terra de "aquela ali".' : 'Há bairros, times de futebol e, claro, um boleto de condomínio.'}`, `levou mais de ${marco.toLocaleString('pt-BR')} pessoas para fora da Terra`, reg, decisao(e, 'frente:espaco'));
    return;
  }
  if (total >= 1) contar(e, 'orbita', `As operações no espaço renderam ${reais(total)}.`, 'recebeu das operações no espaço', reg, decisao(e, 'frente:espaco'), true);
}

// ---------------------------------------------------------------- os grandes feitos

export interface Feito {
  id: string;
  nome: string;
  frase: string;
  /** Quanto custa a primeira vez, em parte do PIB daqui; cada repetição custa 1,7 vez a anterior. */
  custo: number;
  muda: string;
  obras?: Partial<Record<AreaDaObra, number>>;
  ciencia?: Partial<Record<AreaDaCiencia, number>>;
  relacao?: number;
  influencia?: number;
  fama?: number;
  feito: string;
}
export const FEITOS: readonly Feito[] = [
  { id: 'povo', nome: 'Fundo do Povo', frase: 'Um dinheiro que rende todo mês na conta de quem mais precisa.', custo: 0.004, muda: 'a pobreza cai', obras: { pobreza: 3 }, fama: 3, feito: 'O primeiro pagamento caiu numa terça-feira. Na quarta, faltou carne moída nos mercados de três estados.' },
  { id: 'hospital', nome: 'Hospital do Mundo', frase: 'Quem chega é atendido. O passaporte fica na porta.', custo: 0.003, muda: 'a saúde pública e a relação com o mundo sobem', obras: { saude: 3 }, relacao: 2, feito: 'O hospital abriu com médicos de quarenta países e uma regra pintada na parede: aqui ninguém pergunta quanto você ganha.' },
  { id: 'escola', nome: 'Universidade sem vestibular', frase: 'Entra quem quer. Sai quem estudou.', custo: 0.002, muda: 'a educação sobe', obras: { educacao: 3 }, feito: 'No primeiro dia apareceram uma avó de oitenta anos e o neto dela. Sentaram juntos.' },
  { id: 'negocios', nome: 'Cem mil negócios', frase: 'Dinheiro sem juro para quem quer abrir uma porta.', custo: 0.003, muda: 'o país cresce mais, e a pobreza cai um pouco', obras: { renda: 2, pobreza: 1 }, feito: 'Dois em cada três fecham em cinco anos. O terceiro emprega os outros dois.' },
  { id: 'trens', nome: 'Trem de ponta a ponta', frase: 'Do Oiapoque ao Chuí, sem trocar de vagão.', custo: 0.006, muda: 'o país cresce mais', obras: { renda: 4 }, influencia: 2, feito: 'A viagem inaugural atrasou quarenta minutos. O país inteiro perdoou.' },
  { id: 'cidade', nome: 'Uma cidade que não existia', frase: 'Praça primeiro, casa depois, muro nunca.', custo: 0.008, muda: 'a violência e a pobreza caem', obras: { violencia: 3, pobreza: 2 }, fama: 3, feito: 'A primeira briga da cidade nova foi pelo nome da padaria. Então ela já era uma cidade.' },
  { id: 'floresta', nome: 'Devolver a floresta', frase: 'Comprar terra cansada e deixar em paz.', custo: 0.003, muda: 'o clima melhora, e a saúde vai atrás', ciencia: { clima: 12 }, relacao: 2, feito: 'No quinto ano, uma câmera filmou uma onça atravessando um antigo estacionamento.' },
  { id: 'oceano', nome: 'Limpar o oceano', frase: 'Cem navios, vinte anos, uma ilha de plástico a menos.', custo: 0.005, muda: 'o clima melhora, e o mundo agradece', ciencia: { clima: 10 }, relacao: 4, feito: 'Os navios voltaram com garrafas de 1974. Uma delas tinha um bilhete de amor, ainda legível.' },
  { id: 'divida', nome: 'Perdoar uma dívida', frase: 'Comprar o que um povo deve e rasgar o papel.', custo: 0.004, muda: 'a relação com o mundo inteiro sobe', relacao: 7, influencia: 3, feito: 'O ministro da Fazenda de lá pediu para ler o contrato duas vezes, procurando a pegadinha. Não tinha.' },
  { id: 'perguntas', nome: 'Prêmio das perguntas difíceis', frase: 'Paga por perguntas que ninguém sabe responder.', custo: 0.002, muda: 'todas as áreas da ciência avançam', ciencia: { saude: 2, vida: 2, energia: 2, alimento: 2, clima: 2, computacao: 2, robotica: 2, materiais: 2, mente: 2, cidades: 2, sociedade: 2, espaco: 2 }, feito: 'A vencedora tinha dezesseis anos e perguntou por que a gente esquece os sonhos.' },
  { id: 'museu', nome: 'Museu das coisas comuns', frase: 'O radinho, o bilhete, a colher de pau: a história de quem não teve estátua.', custo: 0.001, muda: 'a sua fama e a educação sobem', obras: { educacao: 1 }, fama: 6, feito: 'A peça mais visitada é uma lista de compras de 1962. Muita gente chora na frente dela e não sabe explicar.' },
  { id: 'paz', nome: 'Mesa da Paz', frase: 'Um lugar neutro, café forte e tempo para conversar.', custo: 0.002, muda: 'a relação com os blocos sobe, e a violência daqui cai', relacao: 5, obras: { violencia: 1 }, influencia: 2, feito: 'Dois inimigos de trinta anos dividiram a mesma garrafa térmica. O acordo veio depois; o café veio antes.' },
];
export const vezesDoFeito = (e: EstadoVida, id: string): number => num(e, `feito_${id}`);
export const custoDoFeito = (e: EstadoVida, f: Feito): number => Math.round(pibDaqui(e) * f.custo * 1.7 ** vezesDoFeito(e, f.id));

const REACOES = [
  'O Congresso abriu uma comissão para saber quem manda no país. Convidaram você para explicar o que é um presente.',
  'Um editorial perguntou se é bom que uma pessoa só possa tanto. A pergunta ficou no ar, e é boa.',
  'O governo anunciou que ia fazer a mesma coisa, só que maior. Fez menor, mas fez.',
  'Começaram a deixar cartas no seu portão. São pedidos, quase todos pequenos: uma cadeira de rodas, uma ponte, um emprego.',
] as const;

export function motivoFeito(e: EstadoVida, id: string): string | null {
  const f = FEITOS.find((x) => x.id === id);
  return f ? faltaCaixa(e, custoDoFeito(e, f), reais) : 'feito desconhecido';
}
export function fazerFeito(e: EstadoVida, reg: Mudanca[], id: string): { texto: string; resumo: string } {
  const f = FEITOS.find((x) => x.id === id)!;
  const x = operadora(e)!;
  const n = vezesDoFeito(e, id) + 1;
  const custo = custoDoFeito(e, f);
  pagar(e, reg, x, custo, 'mercado', 'feito');
  porNum(e, reg, `feito_${id}`, n);
  for (const [a, v] of Object.entries(f.obras ?? {})) porNum(e, reg, `obra_${a}`, num(e, `obra_${a}`) + v);
  for (const [a, v] of Object.entries(f.ciencia ?? {})) porNum(e, reg, `cie_${a}`, num(e, `cie_${a}`) + v);
  if (f.relacao) for (const p of PARCEIROS) if (e.entidades[p]) somar(e, reg, p, 'relacao', f.relacao, 'frente');
  if (f.influencia) somar(e, reg, 'eu', 'influencia', f.influencia);
  if (f.fama) somar(e, reg, 'eu', 'fama', f.fama);
  const total = num(e, 'feitos') + 1;
  porNum(e, reg, 'feitos', total);
  let reacao = '';
  if (total % 3 === 0) {
    reacao = ` ${REACOES[(total / 3 - 1) % REACOES.length]!}`;
    // Quem governa e não fez perde um pouco do brilho.
    somar(e, reg, 'pais', 'aprovacao', -2, 'frente');
  }
  return {
    texto: `${n === 1 ? f.feito : `${f.nome}, pela ${n}ª vez, e maior: ${reais(custo)}. Já existe uma geração que não lembra de como era antes.`}${reacao}`,
    resumo: n === 1 ? `fez: ${f.nome}` : `repetiu em escala maior: ${f.nome}`,
  };
}

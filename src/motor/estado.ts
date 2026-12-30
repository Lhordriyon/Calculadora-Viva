/**
 * O Estado por dentro (I-219) e as licitações (I-220). Oito ministérios, cada um com secretarias e uma autarquia: quem
 * governa nomeia e decide se a autarquia é autônoma; a autonomia sobrevive ao mandato, a nomeação não. As licitações
 * nascem do que o país tem de pior, e quem ganha tem contrato de oito anos, com proteção contra a concorrência.
 */
import { aEmpresa } from './empresa.ts';
import { donaDe, GARANTIA, empresaDoRegistro, empresasDe, refDaEmpresa } from './campos.ts';
import { PARCEIROS } from './constantes.ts';
import type { Conteudo } from './conteudo.ts';
import { AREAS_DA_OBRA } from './constantes.ts';
import { terraAqui } from './gaia.ts';
import type { AreaDaObra, DefObra } from './esquema.ts';
import { contar, decisao, decisaoSobre, livreDe, num, orgao, paisDe, pagar, pibDaqui, porNum, porTxt, receber, txt, umDe } from './frentes.ts';
import { influenciaPolitica } from './influencia.ts';
import { somar } from './livro.ts';
import { jogadorGoverna, motivoParaNaoGovernar } from './pais.ts';
import { aleatorio, comRamo, misturar, raiz } from './rng.ts';
import { formatarDinheiro as reais } from './texto.ts';
import type { Entidade, EstadoVida, Mudanca } from './tipos.ts';

// ---------------------------------------------------------------- os órgãos

export interface Ministerio {
  id: string;
  nome: string;
  secretarias: readonly [string, string];
  autarquia: string;
  muda: string;
}
export const MINISTERIOS: readonly Ministerio[] = [
  { id: 'saude', nome: 'Saúde', secretarias: ['Atenção Básica', 'Vacinas e Remédios'], autarquia: 'Agência de Vigilância', muda: 'a saúde pública' },
  { id: 'educacao', nome: 'Educação', secretarias: ['Ensino Básico', 'Universidades'], autarquia: 'Instituto da Avaliação', muda: 'a educação' },
  { id: 'trabalho', nome: 'Trabalho e Renda', secretarias: ['Emprego', 'Assistência'], autarquia: 'Instituto do Seguro', muda: 'a pobreza' },
  { id: 'justica', nome: 'Justiça', secretarias: ['Segurança', 'Sistema Prisional'], autarquia: 'Controladoria', muda: 'a violência' },
  { id: 'ciencia', nome: 'Ciência', secretarias: ['Bolsas', 'Laboratórios'], autarquia: 'Conselho de Pesquisa', muda: 'a tecnologia' },
  { id: 'obras', nome: 'Obras', secretarias: ['Transportes', 'Saneamento'], autarquia: 'Departamento de Estradas', muda: 'o crescimento e a entrega das licitações' },
  { id: 'ambiente', nome: 'Ambiente', secretarias: ['Florestas', 'Clima'], autarquia: 'Instituto da Mata', muda: 'a saúde pública, devagar' },
  { id: 'exterior', nome: 'Relações Exteriores', secretarias: ['Comércio', 'Diáspora'], autarquia: 'Agência de Cooperação', muda: 'a relação com os blocos' },
];
export const PERFIS_DE_MINISTRO = {
  tecnico: { nome: 'Técnico', alvo: 0.9, frase: 'Entrega mais, e ninguém sabe o nome.' },
  politico: { nome: 'Político', alvo: 0.15, frase: 'Traz votos no Congresso. O resto anda sozinho.' },
  aliado: { nome: 'De confiança', alvo: -0.35, frase: 'Faz o que você pedir. É esse o problema.' },
} as const;
export type PerfilDeMinistro = keyof typeof PERFIS_DE_MINISTRO;
export const ministroDe = (e: EstadoVida, id: string): PerfilDeMinistro | '' => {
  const p = txt(e, `min_${id}`);
  return p in PERFIS_DE_MINISTRO ? (p as PerfilDeMinistro) : '';
};
export const ehAutonoma = (e: EstadoVida, id: string): boolean => num(e, `aut_${id}`) > 0;

export function motivoDoOrgao(e: EstadoVida, c: Conteudo, id: string, perfil?: string): string | null {
  if (!MINISTERIOS.some((m) => m.id === id)) return 'órgão desconhecido';
  const motivo = motivoParaNaoGovernar(e, c, 'só quem governa o país nomeia');
  if (motivo) return motivo;
  return perfil !== undefined && ministroDe(e, id) === perfil ? 'já está no cargo' : null;
}
export function nomear(e: EstadoVida, reg: Mudanca[], id: string, perfil: PerfilDeMinistro): { texto: string; resumo: string } {
  const m = MINISTERIOS.find((x) => x.id === id)!;
  porTxt(e, reg, `min_${id}`, perfil);
  if (perfil === 'politico') somar(e, reg, 'eu', 'popularidade', 2);
  if (perfil === 'aliado') somar(e, reg, 'eu', 'influencia', 2);
  const texto = {
    tecnico: `O ministério (${m.nome}) ficou com quem entende do assunto. ${daVez(e, m.id, ['A imprensa procurou uma foto e não achou.', 'Chegou de ônibus no primeiro dia.', 'Pediu os números antes de pedir o gabinete.', 'O discurso de posse teve onze palavras e uma tabela.'])}`,
    politico: `O ministério (${m.nome}) foi para o partido que faltava na conta. ${daVez(e, m.id, ['A votação de quinta passou.', 'O partido mandou flores.', 'A sala ganhou três assessores antes de ganhar uma mesa.'])}`,
    aliado: `O ministério (${m.nome}) ficou com gente sua. ${daVez(e, m.id, ['Os servidores antigos trocaram um olhar.', 'Você não precisou explicar duas vezes.', 'O telefone de lá atende no primeiro toque.'])}`,
  }[perfil];
  return { texto, resumo: `nomeou um ministro ${{ tecnico: 'técnico', politico: 'político', aliado: 'de confiança' }[perfil]} (${m.nome})` };
}
export function darAutonomia(e: EstadoVida, reg: Mudanca[], id: string, sim: boolean): { texto: string; resumo: string } {
  const m = MINISTERIOS.find((x) => x.id === id)!;
  porNum(e, reg, `aut_${id}`, sim ? 1 : 0);
  return sim
    ? { texto: `${m.autarquia}: agora com mandato, orçamento e concurso próprios. Você não pode mais telefonar para lá. Quem vier depois de você também não.`, resumo: `deu autonomia a um órgão (${m.autarquia})` }
    : { texto: `${m.autarquia}: a autonomia acabou, e o telefone voltou a tocar.`, resumo: `tirou a autonomia de um órgão (${m.autarquia})` };
}

function anoDosOrgaos(e: EstadoVida, c: Conteudo): void {
  const governa = jogadorGoverna(e, c);
  const reg: Mudanca[] = [];
  for (const m of MINISTERIOS) {
    const perfil = ministroDe(e, m.id);
    const atual = orgao(e, m.id);
    if (!perfil && atual === 0) continue;
    // Fora do governo, a nomeação cai; o que é autônomo continua como estava, e o resto volta ao de sempre.
    if (!governa && perfil) porTxt(e, reg, `min_${m.id}`, '');
    const alvo = governa && perfil ? PERFIS_DE_MINISTRO[perfil].alvo * (ehAutonoma(e, m.id) ? 0.85 : 1) : ehAutonoma(e, m.id) ? atual : 0;
    const novo = Math.round((atual + (alvo - atual) * 0.3) * 100) / 100;
    if (novo !== atual) porNum(e, reg, `org_${m.id}`, Math.abs(novo) < 0.02 && alvo === 0 ? 0 : novo);
  }
  const fora = orgao(e, 'exterior');
  if (fora !== 0) for (const p of PARCEIROS) if (e.entidades[p]) somar(e, reg, p, 'relacao', Math.round(fora * 10) / 10, 'frente');
  // O aliado no cargo, sem ninguém para vigiar, um dia vira manchete.
  const aliados = MINISTERIOS.filter((m) => ministroDe(e, m.id) === 'aliado');
  if (governa && aliados.length > 0 && !ehAutonoma(e, 'justica') && aleatorio(e.rng) < 0.06 * aliados.length) {
    const m = aliados[Math.floor(aleatorio(e.rng) * aliados.length)]!;
    porTxt(e, reg, `min_${m.id}`, '');
    somar(e, reg, 'eu', 'popularidade', -9);
    contar(e, 'escandalo', `Quem você pôs no ministério (${m.nome}) caiu: notas frias, um primo e uma piscina. Perguntaram quem nomeou. Todo mundo sabia a resposta.`, 'um ministro da sua confiança caiu num escândalo', reg, decisao(e, 'frente:ministro'));
    return;
  }
  if (reg.length > 0) contar(e, 'orgaos', 'Os ministérios andaram.', 'os ministérios andaram', reg, decisao(e, 'frente:ministro'), true);
}

// ---------------------------------------------------------------- as licitações

export const ANOS_DE_CONTRATO = 8;
export const PRECOS_DO_LANCE = {
  baixo: { nome: 'Apertado', margem: 0.04, chance: 0.22, frase: 'Ganha fácil. Lucro magro, e qualquer atraso dá prejuízo.' },
  justo: { nome: 'Justo', margem: 0.11, chance: 0, frase: 'O preço que a obra custa, mais o que é seu.' },
  alto: { nome: 'Gordo', margem: 0.2, chance: -0.22, frase: 'Se passar, rende muito. A imprensa lê edital.' },
} as const;
export type PrecoDoLance = keyof typeof PRECOS_DO_LANCE;

export const contratoAte = (e: EstadoVida, id: string): number => num(e, `lic_${id}`);
export const emContrato = (e: EstadoVida, id: string): boolean => contratoAte(e, id) >= e.ano;

/** Quanto o país precisa de cada área (0 é o de sempre). */
export function faltaEm(e: EstadoVida, area: AreaDaObra): number {
  const n = paisDe(e).n;
  switch (area) {
    case 'saude':
      return (60 - (n['saude'] ?? 50)) / 20;
    case 'educacao':
      return (60 - (n['educacao'] ?? 50)) / 20;
    case 'pobreza':
      return ((n['pobreza'] ?? 25) - 15) / 15;
    case 'violencia':
      return ((n['violencia'] ?? 22) - 12) / 15;
    case 'renda':
      return ((n['desemprego'] ?? 9) - 6) / 6;
    case 'tecnologia':
      return (60 - (n['tecnologia'] ?? 50)) / 25;
    case 'clima':
      // A terra pede obra quando já castigou: a seca ou a cheia de agora, e o calor dos anos.
      return (terraAqui(e) === 'seca' || terraAqui(e) === 'cheia' ? 1.5 : 0) + Math.min(1, (e.ano - 2026) / 120);
  }
}

export interface Edital {
  obra: DefObra;
  /** A empresa do grupo que pode disputar (a do setor, com mais fôlego). */
  empresa?: Entidade;
  /** O que o governo paga por ano à vencedora, no tamanho que ela dá conta. */
  valor: number;
  garantia: number;
}
/** Um número do nome da obra: a nota dela não muda quando outra sai da lista. */
const marcaDa = (id: string): number => [...id].reduce((s, l) => (Math.imul(s, 31) + l.charCodeAt(0)) >>> 0, 7);
const disputado = (e: EstadoVida, id: string): boolean => num(e, `lance_${id}`) === e.ano;
/** Quem do grupo pode disputar: a do setor, inclusive a filial lá fora, que entra em consórcio (o dono tinha uma construtora lá e o edital dizia que não). */
const podeDisputar = (x: Entidade, o: DefObra): boolean => !x.q['holding'] && x.n['capacidade'] !== undefined && x.t['setor'] === o.setor;
/** O consórcio de quem vem de fora pontua um pouco menos: a comissão pede documento traduzido. */
const DE_FORA_NO_EDITAL = 0.08;
/** Abaixo disto, por ano, a empresa ganhou um pedaço da obra, e não a ferrovia inteira. */
const LOTE_PEQUENO = 20_000_000;
/** Os editais de obra de verdade, com placa e engenheiro; os outros são serviço entregue. */
const DE_CHAO: ReadonlySet<string> = new Set(['hospital', 'escola', 'saneamento', 'moradia', 'iluminacao', 'centro', 'ferrovia', 'porto', 'energia', 'rodovia', 'laboratorio', 'acude', 'drenagem']);
/** Os três editais do ano: o que mais falta ao país, com um pouco de acaso no que chega à mesa. O disputado continua entre os três: ganhar um não abre outro. */
export function editaisDoAno(e: EstadoVida, c: Conteudo): Edital[] {
  const pib = pibDaqui(e);
  return c.frentes.obras
    .filter((o) => disputado(e, o.id) || !emContrato(e, o.id))
    .map((o) => ({ o, nota: faltaEm(e, o.area) + (misturar(e.semente, e.ano, marcaDa(o.id)) % 100) / 60 + (empresasDe(e).some((x) => podeDisputar(x, o)) ? 0.7 : 0) }))
    .sort((a, b) => Number(disputado(e, b.o.id)) - Number(disputado(e, a.o.id)) || b.nota - a.nota)
    .slice(0, 3)
    .map(({ o }) => {
      const empresa = empresasDe(e)
        .filter((x) => podeDisputar(x, o))
        .sort((a, b) => Number(Boolean(a.t['pais'])) - Number(Boolean(b.t['pais'])) || (b.n['receita'] ?? 0) - (a.n['receita'] ?? 0))[0];
      const valor = Math.round(Math.min(pib * 0.0005, Math.max(150_000, (empresa?.n['receita'] ?? 0) * 0.35)));
      return { obra: o, valor, garantia: Math.round(valor * GARANTIA), ...(empresa ? { empresa } : {}) };
    });
}
export function chanceDoLance(e: EstadoVida, c: Conteudo, x: Entidade, preco: PrecoDoLance): number {
  const tecnico = orgao(e, 'obras') > 0.3;
  const p = 0.42 + PRECOS_DO_LANCE[preco].chance * (tecnico ? 1.2 : 1) + ((x.n['qualidade'] ?? 50) - 50) / 220 + ((x.n['marca'] ?? 50) - 50) / 400 + influenciaPolitica(e, c) / (tecnico ? 1000 : 450) + (jogadorGoverna(e, c) ? 0.25 : 0) - (x.t['pais'] ? DE_FORA_NO_EDITAL : 0);
  return Math.max(0.05, Math.min(0.95, p));
}
/** Quem põe a garantia: a empresa que disputa ou, se o caixa dela não alcança, a controladora (a do grupo com o dinheiro). */
export function fiadora(e: EstadoVida, x: Entidade, garantia: number): Entidade | null {
  if (livreDe(e, x) >= garantia) return x;
  const dona = empresaDoRegistro(e, donaDe(x));
  return dona && dona.vivo !== false && (x.n['participacao'] ?? 1) > 0.5 && livreDe(e, dona) >= garantia ? dona : null;
}
/** Uma frase da lista, que muda com o ano e com o assunto, sem gastar sorteio. */
const daVez = (e: EstadoVida, assunto: string, frases: readonly string[]): string => umDe(e, frases, [...assunto].reduce((s, l) => s * 31 + l.charCodeAt(0), 7) % 9973);
export function motivoDoLance(e: EstadoVida, c: Conteudo, id: string): string | null {
  const ed = editaisDoAno(e, c).find((x) => x.obra.id === id);
  if (!ed) return 'este edital já fechou';
  if (!ed.empresa) return `precisa de uma empresa de ${c.setores.get(ed.obra.setor)?.nome ?? ed.obra.setor}`;
  if (disputado(e, id)) return emContrato(e, id) ? 'este contrato já é seu' : 'você já disputou este edital';
  return fiadora(e, ed.empresa, ed.garantia) ? null : `faltam ${reais(ed.garantia - livreDe(e, ed.empresa))} no caixa dela para a garantia`;
}
export function disputar(e: EstadoVida, c: Conteudo, reg: Mudanca[], id: string, preco: PrecoDoLance, origem: number): { texto: string; resumo: string } {
  const { obra, valor, garantia, empresa } = editaisDoAno(e, c).find((x) => x.obra.id === id)!;
  const x = empresa!;
  porNum(e, reg, `lance_${id}`, e.ano);
  const chance = chanceDoLance(e, c, x, preco);
  const fiador = fiadora(e, x, garantia)!;
  if (aleatorio(e.rng) >= chance) {
    pagar(e, reg, fiador, garantia * 0.2, 'mercado', 'licitacao');
    const porque = preco === 'alto' ? 'A proposta vencedora era bem mais barata.' : (x.n['qualidade'] ?? 50) < 50 ? 'A comissão achou a qualidade abaixo do pedido.' : 'Outra empresa fez a mesma conta e tirou um pouco mais.';
    return { texto: `${aEmpresa(x, 'A')} perdeu a licitação (${obra.nome}). ${porque} Ficaram ${reais(garantia * 0.2)} em papelada.`, resumo: `perdeu uma licitação (${obra.nome})` };
  }
  porNum(e, reg, `lic_${id}`, e.ano + ANOS_DE_CONTRATO);
  porNum(e, reg, `licv_${id}`, valor);
  porTxt(e, reg, `licd_${id}`, refDaEmpresa(x));
  porTxt(e, reg, `licp_${id}`, preco);
  porTxt(e, reg, `licg_${id}`, refDaEmpresa(fiador));
  somar(e, reg, x.id, 'concorrente', -4, 'licitacao');
  // A primeira obra ganha: no ano seguinte, quem espera por ela aparece.
  // A vala na frente da escola é de quem ganhou obra de chão; quem ganhou serviço (a internet, a merenda, o remédio) recebe quem espera o serviço (I-438).
  const quemEspera = obra.setor === 'construcao' || ['ferrovia', 'escola', 'hospital'].includes(obra.id) ? 'a_diretora_e_a_obra' : 'a_mulher_da_cadeira';
  if (!e.agenda.some((a) => a.evento === quemEspera) && !e.historico.some((h) => h.ref === quemEspera)) e.agenda.push({ evento: quemEspera, ano: e.ano + 1, origem });
  let extra = x.t['pais'] ? ' Ela veio de fora e trabalha aqui em consórcio, com gente contratada na região.' : '';
  if (jogadorGoverna(e, c)) {
    somar(e, reg, 'eu', 'popularidade', -6);
    extra += ' Quem governa é você, e a manchete escreveu isso com letras grandes.';
  }
  return {
    texto: `${aEmpresa(x, 'A')} ganhou a licitação (${obra.nome}${valor < LOTE_PEQUENO ? ', um lote pequeno' : ''}): ${reais(valor)} por ano até ${e.ano + ANOS_DE_CONTRATO}, com o contrato protegido da concorrência. A garantia de ${reais(garantia)} fica presa no caixa ${aEmpresa(fiador, 'da')} até o fim. Agora é entregar ${valor < LOTE_PEQUENO ? `a sua parte contra ${obra.falta}` : `o que falta: acabar com ${obra.falta}`}.${extra}`,
    resumo: `ganhou uma licitação (${obra.nome})`,
  };
}

/** O ano dos contratos: o governo paga, a empresa entrega (ou atrasa), e o país sente. */
function anoDosContratos(e: EstadoVida, c: Conteudo): void {
  const reg: Mudanca[] = [];
  const atrasos: DefObra[] = [];
  const fins: DefObra[] = [];
  const andaram: DefObra[] = [];
  let noBanco = 0;
  const sorteio = raiz(e.rng);
  const perdidos: DefObra[] = [];
  const minhas = empresasDe(e);
  for (const o of c.frentes.obras) {
    const ate = contratoAte(e, o.id);
    if (ate === 0) continue;
    const x = minhas.find((y) => refDaEmpresa(y) === txt(e, `licd_${o.id}`));
    if (!x || ate < e.ano) {
      (x ? fins : perdidos).push(o);
      porNum(e, reg, `lic_${o.id}`, 0);
      porNum(e, reg, `licv_${o.id}`, 0);
      porTxt(e, reg, `licd_${o.id}`, '');
      porTxt(e, reg, `licp_${o.id}`, '');
      porTxt(e, reg, `licg_${o.id}`, '');
      continue;
    }
    const valor = num(e, `licv_${o.id}`);
    const atrasa = comRamo(e, o.id, () => aleatorio(e.rng), sorteio) < 0.12 - 0.08 * orgao(e, 'obras');
    (atrasa ? atrasos : andaram).push(o);
    const preco = PRECOS_DO_LANCE[(txt(e, `licp_${o.id}`) as PrecoDoLance) || 'justo'] ?? PRECOS_DO_LANCE.justo;
    const margem = preco.margem + ((x.n['qualidade'] ?? 50) - 50) / 1500 - (atrasa ? 0.18 : 0);
    receber(e, reg, x, valor, 'tesouro', 'licitacao');
    // Quem forneceu recebe tudo: o que o caixa não cobre, a garantia cobre, e o resto a empresa pega no banco.
    const custo = Math.round(valor * (1 - margem));
    let falta = Math.max(0, custo - Math.floor(Math.max(0, x.n['caixa'] ?? 0)));
    const fiador = empresaDoRegistro(e, txt(e, `licg_${o.id}`));
    if (falta > 0 && fiador && fiador !== x && fiador.vivo !== false) {
      const cobre = Math.min(falta, Math.round(valor * GARANTIA), Math.floor(Math.max(0, fiador.n['caixa'] ?? 0)));
      if (cobre >= 1) {
        somar(e, reg, fiador.id, 'caixa', -cobre, 'garantia', x.id);
        somar(e, reg, x.id, 'caixa', cobre, 'garantia', fiador.id);
        falta -= cobre;
      }
    }
    if (falta >= 1) {
      somar(e, reg, x.id, 'caixa', falta, 'credito', 'banco');
      somar(e, reg, x.id, 'divida', falta, 'credito');
      noBanco += falta;
    }
    pagar(e, reg, x, custo, 'mercado', 'licitacao');
    // O contrato pequeno melhora uma cidade, e o grande, o país: nunca some na conta.
    const peso = Math.max(0.05, Math.min(1.5, valor / (pibDaqui(e) * 0.0005)));
    porNum(e, reg, `obra_${o.area}`, Math.round((num(e, `obra_${o.area}`) + peso * (atrasa ? 0.2 : 0.35 + (x.n['qualidade'] ?? 50) / 200)) * 1000) / 1000);
    if (!atrasa) somar(e, reg, x.id, 'concorrente', -1, 'licitacao');
  }
  // O que foi construído envelhece: sem obra nova, some em algumas décadas.
  for (const a of AREAS_DA_OBRA) {
    const v = num(e, `obra_${a}`);
    if (v > 0) porNum(e, reg, `obra_${a}`, v < 0.005 ? 0 : Math.floor(v * 970) / 1000);
  }
  if (reg.length === 0) return;
  // Cada notícia aponta o lance que pôs aquela obra no ano, e não o último lance dado.
  const lances = (l: readonly DefObra[]): number[] => [...new Set(l.flatMap((o) => decisaoSobre(e, 'frente:lance', `pais.fr_lic_${o.id}`)))];
  if (atrasos.length > 0) {
    const nome = atrasos[0]!.nome;
    const servico = !DE_CHAO.has(atrasos[0]!.id);
    contar(e, 'atraso', `${servico ? 'O serviço' : 'A obra'} atrasou (${nome}). O custo subiu, e ${noBanco >= 1 ? `faltou caixa: ${reais(noBanco)} viraram dívida no banco` : 'a empresa pagou a diferença'}. ${daVez(e, nome, servico ? ['A primeira entrega chegou, e era da segunda.', 'O fiscal ligou três vezes. Na quarta, veio.', 'O caminhão saiu. A nota fiscal ficou.', 'A reunião para explicar o atraso começou atrasada.'] : ['A placa com a data de entrega ganhou um adesivo.', 'Culparam a chuva. Não choveu.', 'O engenheiro parou de atender no terceiro mês.', 'O prefeito inaugurou a metade que ficou pronta.'])}`, `atrasou ${servico ? 'um serviço público' : 'uma obra pública'} (${nome})`, reg, lances(atrasos));
  } else if (fins.length > 0) contar(e, 'entrega', `Contrato cumprido (${fins[0]!.nome}). A proteção acaba aqui: no próximo edital, a concorrência volta a entrar pela porta da frente.`, `entregou uma obra pública (${fins[0]!.nome})`, reg, lances(fins));
  else contar(e, 'contratos', perdidos.length > 0 ? 'O contrato público seguiu com quem ficou com a empresa.' : 'Os contratos com o governo andaram.', 'os contratos com o governo andaram', reg, lances(perdidos.length > 0 ? perdidos : andaram), true);
}

export function anoDoEstado(e: EstadoVida, c: Conteudo): void {
  anoDosOrgaos(e, c);
  anoDosContratos(e, c);
}

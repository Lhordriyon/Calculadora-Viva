/**
 * Carreira: a profissão que quem joga escolhe e tenta pela folha Carreira
 * (mundo.json › carreiras). Cada uma tem requisitos (as mesmas condições dos
 * storylets), chance de passar pelo talento e pela fase do país, cargos que
 * sobem com os anos (salário de cada cargo entre o primeiro e o último) e fama
 * nas profissões de palco. Tentar uma vaga não gasta ficha, mas é uma por ano.
 * Mudar de emprego por um storylet (a demissão, o bico) tira a carreira.
 */
import { moraFora, nacaoOndeMora, salarioDaNacao } from './fora.ts';
import { entradaQueDefiniu, indiceDeSalarios, patrimonioTotal, viveDoProprioNegocio } from './campos.ts';
import { O_QUE_APARECER, OFICIOS_POR_CONTA, PRIMEIRO_OFICIO } from './constantes.ts';
import { influenciaPessoal } from './influencia.ts';
import { atende } from './condicoes.ts';
import type { Conteudo } from './conteudo.ts';
import { candidatosDe, fatorDaVaga, lugarNaFila, semVaga, vagasDe, vezesNaFila } from './vagas.ts';
import { momentoDe, momentoDoPais } from './pais.ts';
import type { DefCarreira } from './esquema.ts';
import { definirNumero, definirTexto, ganhar, lancar, novaEntrada, perder, somar } from './livro.ts';
import { verbaDe } from './pesquisa.ts';
import { nomeDoDiploma } from './faculdade.ts';
import { DIPLOMA_NA_AREA, fatorDoChefe, fatorDoNome, GARRA_DO_SONHO, IDADE_APOSENTADORIA, VIVE_DE_RENDA, NOME_ESFRIA, NOME_QUE_VAI_JUNTO, PIRAMIDE, PALCO_SEM_PADRINHO, PIRAMIDE_DA_FAMA, idadeDeSubir, tempoNoCargo } from './regras.ts';
import { aleatorio, sortear, sortearIndice } from './rng.ts';
import { formatarDinheiro } from './texto.ts';
import type { EstadoVida, Genero, Mudanca } from './tipos.ts';

export type OperacaoCarreira = { tipo: 'candidatar'; carreira: string } | { tipo: 'demitir' };

export function ehOperacaoDeCarreira(op: { tipo: string }): op is OperacaoCarreira {
  return op.tipo === 'candidatar' || op.tipo === 'demitir';
}

/** "médico|médica" → a forma do gênero; sem "|", o texto como está. */
export function noGenero(texto: string, genero: Genero | undefined): string {
  const i = texto.indexOf('|');
  if (i < 0) return texto;
  return genero === 'f' ? texto.slice(i + 1) : texto.slice(0, i);
}

export function defCarreira(c: Conteudo, id: string | undefined): DefCarreira | undefined {
  return c.mundo.carreiras.find((x) => x.id === id);
}

export function carreiraDe(e: EstadoVida, c: Conteudo): DefCarreira | undefined {
  return defCarreira(c, e.entidades['eu']?.t['carreira']);
}

/** Salário anual de um cargo: do primeiro ao último, crescendo por igual em proporção. */
export function salarioDoCargo(def: DefCarreira, nivel: number): number {
  const [a, b] = def.salario;
  const n = def.cargos.length - 1;
  return a * Math.pow(b / a, Math.min(nivel, n) / n);
}

export function nomeDoCargo(def: DefCarreira, nivel: number, genero: Genero | undefined): string {
  return noGenero(def.cargos[Math.min(nivel, def.cargos.length - 1)]!, genero);
}

/**
 * A profissão com o cargo entre parênteses só quando ele diz algo novo: "médica (residente)". Quando um começa pelo
 * outro, fica o mais longo ("cantor de barzinho", "atendente de telemarketing"), em vez de "cantor (cantor de barzinho)";
 * quando só a primeira palavra é a mesma, o cargo já diz a profissão ("professor adjunto", "jogador da segunda divisão").
 */
export function profissaoComCargo(nome: string, cargo: string): string {
  const n = nome.toLocaleLowerCase('pt-BR');
  const k = cargo.toLocaleLowerCase('pt-BR');
  if (n === k || n.startsWith(`${k} `)) return nome;
  if (k.startsWith(`${n} `) || n.split(' ')[0] === k.split(' ')[0]) return cargo;
  return `${nome} (${cargo})`;
}

/** Quem fez o curso técnico que forma para esta vaga (I-309). */
export const temOTecnico = (e: EstadoVida, def: DefCarreira): boolean => def.tecnico !== undefined && Boolean(e.entidades['eu']!.q[def.tecnico.marca]);
/** O cargo por onde se entra: quem tem o curso técnico não começa de ajudante, e quem já esteve na profissão volta perto de onde parou. */
export const cargoDeEntrada = (e: EstadoVida, def: DefCarreira): number => Math.max(temOTecnico(e, def) ? def.tecnico!.nivel : 0, cargoDeQuemVolta(e, def));

/** Quem volta entra um degrau abaixo do mais alto que teve, e mais um a cada dez anos fora (a autora publicada voltava como inédita). */
const ANOS_FORA_POR_CARGO = 10;
export function cargoDeQuemVolta(e: EstadoVida, def: DefCarreira): number {
  let nela = false;
  let nivel = 0;
  let maior = 0;
  let saiu = 0;
  for (const h of e.historico) {
    for (const m of h.mudancas ?? []) {
      if (m.c === 'eu.nivel') nivel += m.d ?? 0;
      else if (m.c === 'eu.carreira') {
        if (nela && m.t !== def.id) saiu = h.ano;
        nela = m.t === def.id;
      }
    }
    if (nela && nivel > maior) maior = nivel;
  }
  return Math.max(0, Math.min(def.cargos.length - 1, Math.round(maior) - 1 - Math.floor(Math.max(0, e.ano - (nela ? e.ano : saiu)) / ANOS_FORA_POR_CARGO)));
}

/** Quanto o seu diploma, da faculdade ou do curso técnico, pesa numa vaga da área dele (1 quando não pesa). */
export function pesoDoDiploma(e: EstadoVida, def: DefCarreira): number {
  const eu = e.entidades['eu']!;
  return temOTecnico(e, def) || (eu.q['formado'] && (def.area as readonly string[] | undefined)?.includes(eu.t['curso'] ?? '')) ? DIPLOMA_NA_AREA : 1;
}

/** Lá fora pesam duas coisas: o diploma que ninguém reconhece e a língua que ainda não sai (I-532). Juntas, a vaga cai a 0,6. */
const VAGA_SEM_O_DIPLOMA = 0.77;
const VAGA_SEM_A_LINGUA = 0.78;
const vagaDeQuemChega = (e: EstadoVida): number =>
  moraFora(e) ? (e.entidades['eu']!.q['reconhecido_la'] ? 1 : VAGA_SEM_O_DIPLOMA) * (faltaALingua(e) ? VAGA_SEM_A_LINGUA : 1) : 1;
/** Mora onde se fala outra língua e ainda não aprendeu a de lá. */
export const faltaALingua = (e: EstadoVida): boolean => moraFora(e) && !e.entidades['lugar']!.q['fala_portugues'] && !e.entidades['eu']!.q['lingua_de_la'];
/** Quem esconde o sorriso (o dente arrancado porque tratar era caro, 78-pobreza.json) passa menos nas seleções. */
const VAGA_DE_QUEM_ESCONDE_O_SORRISO = 0.85;

/** O resumo de quem tentou e ficou de fora: é por ele que a fila sabe quantas vezes você já tentou. */
const naoPassou = (e: EstadoVida, def: DefCarreira): string => `tentou ser ${noGenero(def.nome, e.entidades['eu']!.genero)} e não passou`;

/** Chance de passar na seleção: a base da profissão, o diploma da área, o talento, a cidade e a fila (vagas.ts), o desemprego da fase e a verba de quem paga a vaga (a ciência paga quem é cientista). */
export function chanceDeEntrar(e: EstadoVida, def: DefCarreira): number {
  const talento = e.entidades['eu']!.n[def.talento] ?? 50;
  // Lá fora, o aperto é o da cidade onde se procura, que anda com a economia de lá (la-fora.ts).
  const fase = moraFora(e) ? momentoDe('normal', 0, (e.entidades['lugar']!.n['desemprego'] ?? 0.08) * 100, 0) : momentoDoPais(e);
  // Quem conhece gente entra mais fácil: a influência pessoal (os laços fortes e a fama) abre a porta.
  return Math.min(0.95, Math.max(0.02, ((def.chance * pesoDoDiploma(e, def) * (1 + (talento - 55) / 60) * verbaDe(e, def.verba)) / Math.sqrt(fase.desemprego)) * (1 + influenciaPessoal(e) / 200) * fatorDoNome(Math.max(0, Math.min(100, (e.entidades['eu']!.t['setor'] === def.setor ? (e.entidades['eu']!.n['nome_no_oficio'] ?? 50) : 50) + (def.requisitos ? nomeDoDiploma(e) : 0)))).vaga * vagaDeQuemChega(e) * (e.entidades['eu']!.q['sorriso_fechado'] ? VAGA_DE_QUEM_ESCONDE_O_SORRISO : 1) * fatorDaVaga(e, def, vezesNaFila(e, naoPassou(e, def)))));
}

/** Já tentou uma vaga neste ano (as tentativas ficam no livro). */
export function tentouEsteAno(e: EstadoVida, ref: string): boolean {
  for (let i = e.historico.length - 1; i >= 0 && e.historico[i]!.ano === e.ano; i--) if (e.historico[i]!.ref === ref) return true;
  return false;
}

export function faixaDeIdade(def: DefCarreira): readonly [number, number] {
  return def.idade ?? [18, 64];
}

/** A profissão que ainda não deixava mulher entrar no ano (mundo.json › carreiras › mulherDesde). */
function portaFechada(e: EstadoVida, def: DefCarreira): boolean {
  return def.mulherDesde !== undefined && e.ano < def.mulherDesde && e.entidades['eu']!.genero === 'f';
}

export function motivoParaNaoOperarCarreira(e: EstadoVida, c: Conteudo, op: OperacaoCarreira): string | null {
  const eu = e.entidades['eu']!;
  if (e.idade < 16) return 'só a partir dos 16 anos';
  if (eu.q['aposentado']) return 'você já se aposentou';
  if (op.tipo === 'demitir') return (eu.n['renda'] ?? 0) > 0 && eu.t['ocupacao'] ? null : 'você não tem emprego';
  const def = defCarreira(c, op.carreira);
  if (!def) return 'escolha a profissão';
  const [min, max] = faixaDeIdade(def);
  if (e.idade < min || e.idade > max) return `só entre ${min} e ${max} anos`;
  if (eu.t['carreira'] === def.id) return 'já é o seu trabalho';
  if (eu.t['cargo']) return 'você tem um cargo de poder';
  if (portaFechada(e, def)) return `em ${e.ano}, nenhuma mulher tinha entrado nesta profissão`;
  if (def.estavel && moraFora(e)) return 'é concurso, e só no Brasil';
  if (tentouEsteAno(e, 'carreira:candidatar')) return 'uma tentativa por ano';
  if (def.requisitos && !temOTecnico(e, def) && !atende(def.requisitos, e)) return `exige ${def.exige}`;
  return semVaga(e, def);
}

/** Quem vive do próprio negócio: tem empresa que o sustenta e nenhuma profissão. Quem abriu a loja e arrumou emprego vive do emprego. */
export function viveDoNegocio(e: EstadoVida): boolean {
  return viveDoProprioNegocio(e.entidades['eu']!);
}

/** Larga o emprego atual (de qualquer origem): o salário em dólar, que era dele, acaba junto. */
export function largarEmprego(e: EstadoVida, reg: Mudanca[]): void {
  // A vaga de chefe e a equipe eram daquele trabalho.
  if (e.agenda.some((a) => DAQUELE_TRABALHO.has(a.evento))) e.agenda = e.agenda.filter((a) => !DAQUELE_TRABALHO.has(a.evento));
  definirNumero(e, reg, 'eu', 'renda', 0);
  definirTexto(e, reg, 'eu', 'ocupacao', '');
  definirTexto(e, reg, 'eu', 'carreira', '');
  definirNumero(e, reg, 'eu', 'nivel', 0);
  perder(e, reg, 'eu', 'servidor');
  // A chave é da casa, não de quem sai: a promessa vai junto, a autoridade fica (compromissos.ts).
  perder(e, reg, 'eu', 'tem_a_chave');
  perder(e, reg, 'eu', 'ficou_no_oficio');
  perder(e, reg, 'eu', 'ano_sabatico');
  perder(e, reg, 'eu', 'salario_em_dolar');
}

/** Entra na profissão pelo primeiro cargo, por qualquer porta (a seleção da folha ou a cena que deu o emprego). O salário fica com quem chama. */
function entrarNaProfissao(e: EstadoVida, reg: Mudanca[], def: DefCarreira, setorAntes = e.entidades['eu']!.t['setor']): void {
  const eu = e.entidades['eu']!;
  // O nome é da área: quem muda de ramo começa quase do zero, para o bem e para o mal.
  if (setorAntes !== def.setor) somar(e, reg, 'eu', 'nome_no_oficio', (50 - (eu.n['nome_no_oficio'] ?? 50)) * (1 - NOME_QUE_VAI_JUNTO));
  if (def.requisitos) somar(e, reg, 'eu', 'nome_no_oficio', nomeDoDiploma(e), 'faculdade');
  largarEmprego(e, reg);
  // O salário agora vem do emprego: a empresa deixa de ser o sustento (fechar a loja não zera o salário de quem arrumou outro trabalho).
  for (const x of Object.values(e.entidades)) if (x.q['sustenta']) perder(e, reg, x.id, 'sustenta');
  definirTexto(e, reg, 'eu', 'ocupacao', noGenero(def.nome, eu.genero));
  definirTexto(e, reg, 'eu', 'setor', def.setor);
  definirTexto(e, reg, 'eu', 'carreira', def.id);
  const cargo = cargoDeEntrada(e, def);
  if (cargo > 0) definirNumero(e, reg, 'eu', 'nivel', cargo);
}

/** O emprego que uma cena deu (efeito `emprego`): a profissão começa, com o salário da cena ou, sem ele, o do primeiro cargo. */
export function empregarPorEfeito(e: EstadoVida, c: Conteudo, reg: Mudanca[], quais: string | readonly string[], renda: number | null, setorAntes: string | undefined): void {
  const eu = e.entidades['eu']!;
  const qualquer = quais === 'o_que_aparecer';
  const lista = qualquer ? O_QUE_APARECER : quais === 'da_area' ? (PRIMEIRO_OFICIO[eu.t['curso'] ?? ''] ?? []) : typeof quais === 'string' ? [quais] : quais;
  const defs = lista.map((x) => defCarreira(c, x)).filter((x) => x !== undefined);
  const cabem = defs.filter((d) => !d.requisitos || atende(d.requisitos, e));
  if (eu.t['cargo']) return;
  const def = (qualquer && cabem.length > 0 ? sortear(e.rng, cabem) : cabem[0]) ?? defs.at(-1);
  if (!def) return;
  const setor = eu.t['setor'];
  if (eu.t['carreira'] !== def.id) entrarNaProfissao(e, reg, def, setorAntes);
  perder(e, reg, 'eu', 'vive_do_que_tem');
  perder(e, reg, 'eu', 'ano_sabatico');
  // Quem trabalha no setor de outro (o programador do banco) fica com o setor que a cena disse.
  if (renda !== null && setor && !qualquer) definirTexto(e, reg, 'eu', 'setor', setor);
  const fora = nacaoOndeMora(e, c);
  definirNumero(e, reg, 'eu', 'renda', renda ?? Math.round(salarioDoCargo(def, eu.n['nivel'] ?? 0) * (fora ? salarioDaNacao(fora) : 1) * indiceDeSalarios(e)));
}

/** O registro do emprego: o concurso (estável), a carteira assinada, ou nada, para quem trabalha por conta. A aposentadoria conta os anos por ele. */
function registrar(e: EstadoVida, reg: Mudanca[], def: DefCarreira, origem: number): void {
  if (def.estavel) ganhar(e, reg, 'eu', 'servidor', origem);
  else if (!OFICIOS_POR_CONTA.has(def.id) && !e.entidades['eu']!.q['clt']) ganhar(e, reg, 'eu', 'clt', origem);
}

/** De quantos em quantos anos, mais ou menos, um adulto que ninguém jogou subiu um cargo. */
const ANOS_POR_CARGO = 9;

/**
 * O trabalho que quem herda já adulto tinha antes de a história chegar nele: uma profissão do jogo, com o cargo da idade
 * e o salário dela, a que mais se parece com a renda da família em que cresceu. Antes vinha da lista de empregos dos
 * pais ricos, e quem herdava R$ 2 milhões era "banqueira" ou "dona de construtora", sem banco nem construtora (I-330).
 */
export function trabalhoDeQuemHerda(e: EstadoVida, c: Conteudo, reg: Mudanca[], rendaDaFamilia: number, origem: number): void {
  const eu = e.entidades['eu']!;
  const cargoDe = (def: DefCarreira): number => Math.min(def.cargos.length - 1, Math.floor((Math.min(e.idade, IDADE_APOSENTADORIA) - 22) / ANOS_POR_CARGO));
  const cabem = c.mundo.carreiras.filter((d) => !d.fama && !OFICIOS_POR_CONTA.has(d.id) && atende(d.requisitos, e) && (!d.fim || e.idade < d.fim));
  const pesos = cabem.map((d) => Math.exp(-2 * Math.log(salarioDoCargo(d, cargoDe(d)) / rendaDaFamilia) ** 2));
  const def = cabem[sortearIndice(e.rng, pesos)];
  if (!def) return;
  const nivel = cargoDe(def);
  definirTexto(e, reg, 'eu', 'ocupacao', noGenero(def.nome, eu.genero));
  definirTexto(e, reg, 'eu', 'setor', def.setor);
  definirTexto(e, reg, 'eu', 'carreira', def.id);
  definirNumero(e, reg, 'eu', 'nivel', nivel);
  definirNumero(e, reg, 'eu', 'renda', Math.round(salarioDoCargo(def, nivel) * indiceDeSalarios(e)));
  registrar(e, reg, def, origem);
}

/** Faz a operação (já conferida) e devolve o texto e o resumo da entrada. */
export function operarCarreira(e: EstadoVida, c: Conteudo, op: OperacaoCarreira, reg: Mudanca[], origem: number): { texto: string; resumo: string } {
  const eu = e.entidades['eu']!;
  if (op.tipo === 'demitir') {
    const era = eu.t['ocupacao'] ?? '';
    largarEmprego(e, reg);
    // O boleto só assusta quem vive do salário: com fortuna, a frase é outra (a fortuna é a de `VIVE_DE_RENDA`).
    const depois = patrimonioTotal(e) >= VIVE_DE_RENDA ? 'O salário era a menor das suas rendas, e no RH todo mundo sabia.' : 'A sensação de liberdade durou até o primeiro boleto.';
    return { texto: `Pediu demissão${era ? ` (era ${era})` : ''}. ${depois}`, resumo: 'pediu demissão' };
  }
  const def = defCarreira(c, op.carreira)!;
  const nome = noGenero(def.nome, eu.genero);
  const chance = chanceDeEntrar(e, def);
  const sorteio = aleatorio(e.rng);
  if (sorteio >= chance) {
    // Quem insiste vê as tentativas contadas e o lugar na fila, não a mesma frase de novo.
    const resumo = naoPassou(e, def);
    const vez = e.historico.filter((h) => h.resumo === resumo).length + 1;
    const vagas = moraFora(e) ? 0 : vagasDe(e, def);
    const lugar = vagas > 0 ? ` Ficou em ${lugarNaFila(sorteio, chance, vagas, candidatosDe(vagas, def))}º para ${vagas === 1 ? 'uma vaga' : `${vagas} vagas`}; quem volta passa na frente.` : '';
    const texto = `${vez === 1 ? `Tentou uma vaga de ${nome} e não passou.` : vez === 2 ? `Tentou de novo uma vaga de ${nome}, e de novo não passou.` : `Tentou pela ${vez}ª vez uma vaga de ${nome}, e não foi desta vez.`}${lugar}`;
    return { texto, resumo };
  }
  entrarNaProfissao(e, reg, def);
  const fora = nacaoOndeMora(e, c);
  const nivel = cargoDeEntrada(e, def);
  const salario = salarioDoCargo(def, nivel) * (fora ? salarioDaNacao(fora) : 1);
  definirNumero(e, reg, 'eu', 'renda', Math.round(salario * indiceDeSalarios(e)));
  registrar(e, reg, def, origem);
  const cargo = nomeDoCargo(def, nivel, eu.genero);
  return {
    texto: `${nivel > 0 && cargoDeQuemVolta(e, def) === nivel ? 'Passou, e o ofício lembrava de você' : 'Passou'}! Agora é ${profissaoComCargo(nome, cargo)}, com ${formatarDinheiro((eu.n['renda'] ?? 0) / 12)} por mês.`,
    resumo: `virou ${nome}`,
  };
}

/** Sobe um degrau na profissão, com o salário e o que ele traz. Devolve o cargo novo e se a pessoa deixou o serviço público. */
export function subirDeCargo(e: EstadoVida, c: Conteudo, reg: Mudanca[]): { cargo: string; saiuDoEstado: boolean } | null {
  const eu = e.entidades['eu']!;
  const def = carreiraDe(e, c);
  const nivel = eu.n['nivel'] ?? 0;
  if (!def || nivel >= def.cargos.length - 1) return null;
  definirNumero(e, reg, 'eu', 'nivel', nivel + 1);
  somar(e, reg, 'eu', 'renda', (eu.n['renda'] ?? 0) * (salarioDoCargo(def, nivel + 1) / salarioDoCargo(def, nivel) - 1));
  // A assessoria da prefeitura não promove a âncora do jornal: quem sobe no próprio ofício deixa o serviço público, e a estabilidade fica lá.
  const saiuDoEstado = Boolean(eu.q['servidor']) && !def.estavel && eu.t['setor'] === 'publico' && def.setor !== 'publico';
  if (saiuDoEstado) {
    perder(e, reg, 'eu', 'servidor');
    definirTexto(e, reg, 'eu', 'setor', def.setor);
  }
  return { cargo: nomeDoCargo(def, nivel + 1, eu.genero), saiuDoEstado };
}

/** As cenas marcadas que só valem no trabalho em que nasceram. */
const DAQUELE_TRABALHO: ReadonlySet<string> = new Set(['a_cadeira_da_chefia', 'o_nome_na_lista', 'quem_voce_indicou', 'quem_aprende_com_voce']);

/** A cadeira de chefe se oferece uma vez na vida; quem a recusou fica no ofício, e ninguém pergunta de novo no mesmo trabalho. */
const CADEIRA = 'a_cadeira_da_chefia';
/** O que a subida até a chefia vira: a pergunta deste ano (`true`: ninguém sobe por sorteio), ou nada (sobe como qualquer cargo). */
function aCadeiraEstaVaga(e: EstadoVida, def: DefCarreira, nivel: number): boolean {
  if (def.chefia !== nivel + 1) return false;
  const colega = e.entidades['colega'];
  if (!colega || colega.vivo === false || e.historico.some((h) => h.ref === CADEIRA)) return false;
  e.agenda.push({ evento: CADEIRA, ano: e.ano, origem: entradaQueDefiniu(e, 'eu', 'carreira'), ator: 'colega' });
  return true;
}

/** O que a coroa, o Regime e a ilha viram na vida de quem os assume. */
const OQUE_VIROU_O_TRABALHO: Record<string, string> = { rei: 'A coroa virou o trabalho', ditador: 'O Regime virou o trabalho', soberano: 'A ilha virou o trabalho' };

/** O ano da carreira: a fama anda para a do cargo, e o cargo pode subir (com o salário junto). */
export function regraDaCarreira(e: EstadoVida, c: Conteudo, reg: Mudanca[]): void {
  const eu = e.entidades['eu']!;
  const def = carreiraDe(e, c);
  const trabalhando = def !== undefined && (eu.n['renda'] ?? 0) > 0 && !eu.q['aposentado'];
  const nivel = eu.n['nivel'] ?? 0;
  const ultimo = (def?.cargos.length ?? 1) - 1;
  const alvo = trabalhando && def?.fama ? (def.fama * nivel) / Math.max(1, ultimo) : 0;
  const fama = eu.n['fama'] ?? 0;
  if (Math.abs(alvo - fama) >= 0.5) somar(e, reg, 'eu', 'fama', (alvo - fama) * (alvo > fama ? 0.35 : 0.08), 'carreira');
  const nome = eu.n['nome_no_oficio'] ?? 50;
  if (Math.abs(nome - 50) >= 1) somar(e, reg, 'eu', 'nome_no_oficio', (50 - nome) * NOME_ESFRIA, 'carreira');
  // Quem tem coroa, Regime ou ilha larga a carreira de antes: o cargo virou o trabalho, e a renda é a dele (D-04).
  const politico = c.mundo.cargos.find((k) => k.id === eu.t['cargo']);
  if (politico?.esfera === 'vitalicio' && def) {
    const fim: Mudanca[] = [];
    const posse = entradaQueDefiniu(e, 'eu', 'cargo');
    const entrada = novaEntrada(e, { tipo: 'regra', causa: 'regra', ref: 'carreira:coroa', texto: '', ...(posse !== null ? { causas: [posse] } : {}) });
    const nome = noGenero(def.nome, eu.genero);
    definirTexto(e, fim, 'eu', 'carreira', '');
    definirNumero(e, fim, 'eu', 'nivel', 0);
    definirTexto(e, fim, 'eu', 'ocupacao', noGenero(politico.nome, eu.genero));
    perder(e, fim, 'eu', 'servidor');
    entrada.texto = `${OQUE_VIROU_O_TRABALHO[politico.id] ?? 'O cargo virou o trabalho'}: a carreira de ${nome} ficou para trás.`;
    entrada.resumo = `largou a carreira de ${nome}`;
    lancar(e, entrada, fim);
    return;
  }
  // Com mandato, a carreira espera: ninguém é promovido no emprego que deixou para governar.
  if (eu.t['cargo']) return;
  if (trabalhando && def?.fim !== undefined && e.idade >= def.fim) {
    // Atleta e modelo têm prazo: a carreira acaba sozinha, com a fama indo embora devagar.
    const fim: Mudanca[] = [];
    const entrada = novaEntrada(e, { tipo: 'regra', causa: 'regra', ref: 'carreira:fim', texto: '' });
    const nome = noGenero(def.nome, eu.genero);
    largarEmprego(e, fim);
    entrada.texto = `Aos ${e.idade}, o corpo avisou: acabou a carreira de ${nome}. Ficaram as fotos, as histórias e a fama, que vai embora devagar.`;
    entrada.resumo = `encerrou a carreira de ${nome}`;
    lancar(e, entrada, fim);
    return;
  }
  if (!trabalhando || !def || nivel >= ultimo) return;
  // Quem já está na lista de cortes não é promovido no mesmo ano.
  if (e.agenda.some((a) => a.evento === 'demissao' || a.evento === 'demissao_com_fortuna' || a.evento === 'o_contrato_de_la')) return;
  // A cadeira está na mesa, ou já foi recusada neste trabalho: não há sorteio.
  if (def.chefia === nivel + 1 && (eu.q['ficou_no_oficio'] || e.agenda.some((a) => a.evento === CADEIRA))) return;
  const talento = eu.n[def.talento] ?? 50;
  // Pirâmide: cada degrau é mais difícil que o anterior; no palco, muito mais (pouca gente chega ao topo).
  const piramide = Math.pow(def.fama ? PIRAMIDE_DA_FAMA : PIRAMIDE, nivel);
  // Sem verba, ninguém sobe: com a ciência cortada, o laboratório não abre vaga de chefe.
  // O chefe pesa: quem gosta de você promove mais; magoado, segura a promoção.
  const chefe = e.entidades['chefe'];
  const doChefe = chefe && chefe.vivo !== false ? fatorDoChefe(chefe.n['vinculo'] ?? 50, chefe.n['magoa'] ?? 0).promocao : def.fama ? PALCO_SEM_PADRINHO : 1;
  // Quem sonha em virar estrela treina mais, ensaia mais e aparece mais: sobe com o dobro da chance no palco (bloco S1).
  const garra = def.fama && eu.q['projeto_estrela'] ? GARRA_DO_SONHO : 1;
  // No palco e no campo, um ano muda tudo; no resto, o tempo de casa conta.
  const desde = def.fama ? undefined : e.historico.findLast((h) => h.mudancas?.some((m) => m.c === 'eu.nivel' || m.c === 'eu.carreira'));
  // Quem herda a história já exercia o ofício antes da primeira linha do livro: conta como tempo cheio.
  const espera = def.fama ? 1 : tempoNoCargo(desde ? e.ano - desde.ano : 3 + nivel, nivel) * idadeDeSubir(e.idade);
  const chance = Math.min(0.9, Math.max(0, def.promocao * espera * (1 + (talento - 60) / 80) * piramide * verbaDe(e, def.verba) * doChefe * garra * fatorDoNome(eu.n['nome_no_oficio'] ?? 50).promocao));
  if (aleatorio(e.rng) >= chance) return;
  if (aCadeiraEstaVaga(e, def, nivel)) return;
  const sobe: Mudanca[] = [];
  const entrada = novaEntrada(e, { tipo: 'regra', causa: 'regra', ref: 'carreira:promocao', texto: '' });
  const { cargo, saiuDoEstado } = subirDeCargo(e, c, sobe)!;
  entrada.texto = `${saiuDoEstado ? 'Trocou o serviço público pelo mercado, sem estabilidade' : 'Subiu de cargo'}: agora é ${cargo}, com ${formatarDinheiro((eu.n['renda'] ?? 0) / 12)} por mês.`;
  entrada.resumo = `virou ${cargo}`;
  lancar(e, entrada, sobe);
}

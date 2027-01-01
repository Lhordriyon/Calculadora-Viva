import { muralDe } from './encena/mural.ts';
import { terraAqui } from '../motor/gaia.ts';
import { anoDeEleicao, faseDe } from '../motor/pais.ts';
import { oMundoNaRua, type Sinais } from './mundo-na-rua.ts';
import { oQueTem, posses } from './objetos.ts';
import { eraDe } from '../motor/eras.ts';
import { calcadaDaEpoca, ceuDaEpoca, EPOCAS, type Epoca } from './epoca.ts';
import { bensDe, inimigoDe, patrimonioTotal } from '../motor/campos.ts';
import type { Conteudo } from '../motor/conteudo.ts';
import { nacaoOndeMora } from '../motor/fora.ts';
import type { EstadoVida } from '../motor/tipos.ts';
import type { Palco } from '../motor/constantes.ts';
import type { Ctx } from './base.ts';
import { casa, NIVEIS_DE_CASA } from './casa.ts';
import { cidade, NOME_DO_TIPO, tipoDaCidade } from './cidade.ts';
import { LUGARES, type NomeLugar } from './lugares.ts';
import { pais } from './pais.ts';
import { sorte, type Quadro } from './quadro.ts';

/** Onde a cena acontece: em casa, na rua (a cidade ou o país onde se mora), no trabalho ou num dos lugares da vida. */
export type Onde = 'casa' | 'rua' | NomeLugar;

/** O cenário de cada ofício. */
const DO_OFICIO: readonly (readonly [NomeLugar, string])[] = [
  ['estrada', 'entregador motorista_app caminhoneiro motorista_onibus piloto'], ['loja', 'vendedor caixa feirante cabeleireiro'], ['cozinha', 'garcom cozinheiro chef domestica'],
  ['obra', 'pedreiro engenheiro arquiteto eletricista gari zelador_de_rua'], ['fabrica', 'operario costureira'], ['oficina', 'mecanico mecanico_de_baterias'],
  ['escritorio', 'telemarketing administrativo programador publicitario jornalista escritor treinador_de_maquinas servidor_publico'], ['hospital', 'cuidador agente_saude tecnico_enfermagem enfermeiro medico dentista psicologo tecnico_de_proteses'],
  ['escola', 'professor professor_universitario'], ['quartel', 'seguranca policial bombeiro militar delegado'], ['tribunal', 'advogado juiz diplomata'], ['laboratorio', 'pesquisador cientista_dados'],
  ['banco', 'contador analista_investimentos bancario'], ['palco', 'cantor ator influenciador modelo'], ['estadio', 'jogador_futebol atleta'], ['roca', 'rural veterinario agronomo'], ['orbita', 'tecnico_de_orbita'],
];
const OFICIO = new Map<string, NomeLugar>(DO_OFICIO.flatMap(([l, s]) => s.split(' ').map((o) => [o, l] as const)));
const DO_SETOR: Record<string, NomeLugar> = { comercio: 'loja', servicos: 'escritorio', construcao: 'obra', industria: 'fabrica', transporte: 'estrada', agro: 'roca', saude: 'hospital', educacao: 'escola', tecnologia: 'escritorio', financas: 'banco', cultura: 'palco', publico: 'quartel', energia: 'fabrica', internet: 'escritorio', alimentos: 'cozinha' };

/** O trabalho de quem joga, se ele tem um. */
export function ondeTrabalha(vida: EstadoVida): NomeLugar | null {
  const eu = vida.entidades['eu']!;
  if (eu.q['na_prisao']) return 'prisao';
  if (eu.t['cargo']) return 'gabinete';
  const carreira = OFICIO.get(eu.t['carreira'] ?? '');
  if (carreira) return carreira;
  const empresa = vida.entidades['empresa'];
  if (empresa) return DO_SETOR[empresa.t['setor'] ?? ''] ?? 'escritorio';
  if ((eu.n['renda'] ?? 0) >= 1 && !eu.q['aposentado']) return DO_SETOR[eu.t['setor'] ?? ''] ?? 'escritorio';
  if (vida.idade >= 6 && vida.idade < 18) return 'escola';
  return eu.q['cursando'] ? 'faculdade' : null;
}

/** As pistas do texto, da mais certa à mais fraca. */
const PISTAS: readonly (readonly [RegExp, Onde | 'trabalho'])[] = [
  [/\b(vel[óo]rio|caix[ãa]o|enterro|cemit[ée]rio|coroa de flores)/i, 'velorio'],
  [/\b(cela|pres[íi]dio|cadeia|penitenci[áa]ria)\b/i, 'prisao'],
  [/\b(hospital|UTI|m[ée]dic[oa]|pronto-socorro|posto de sa[úu]de|cirurgia|consult[óo]rio|enferm|exame de sangue|vacina|parto|maternidade|SUS)\b/i, 'hospital'],
  [/\b(delegacia|delegad[oa]|pol[íi]cia|viatura|blitz|alistamento|quartel)\b/i, 'quartel'],
  [/\b(tribunal|ju[íi]z[a]?|audi[êe]ncia|processo na justi[çc]a|advogad[oa]|cart[óo]rio|testamento|inventário)\b/i, 'tribunal'],
  [/\b(prefeit[oa]|vereador|deputad|senador|presidente da rep|governador|elei[çc][ãa]o|urna|candidat|minist[ée]rio|Congresso|palanque|Constitui[çc][ãa]o|decreto|soberan|coroa|Regime|ministr[oa]|partidos?|campanha|gener(?:al|ais)|CPI|assessor(?:es)?|governo quer)\b/i, 'gabinete'],
  [/\b(aeroporto|embarque|passaporte|voo|avi[ãa]o)\b/i, 'aeroporto'],
  [/\b(formatura|vestibular|campus|faculdade|universidade|TCC|calouro|reitor)\b/i, 'faculdade'],
  [/\b(sala de aula|recreio|professora?|escola|prova de|turma|li[çc][ãa]o|merenda|ENEM|boletim|feira de ci[êe]ncias|diretora? da escola|col[ée]gio)\b/i, 'escola'],
  [/\b(est[áa]dio|gol|campeonato|pelada|futebol|torcida|treino|est[áa]dio)\b/i, 'estadio'],
  [/\b(palco|show|plateia|microfone|teatro|banda|viol[ãa]o|ensaio|c[âa]mera|televis[ãa]o te)\b/i, 'palco'],
  [/\b(praia|mar|areia|guarda-sol|litoral)\b/i, 'praia'],
  [/\b(S[ãa]o Jo[ãa]o|quermesse|festa junina|arraial|rodeio|festa da cidade)\b/i, 'arraial'],
  [/\b(festa|anivers[áa]rio|bolo|casamento|carnaval|Natal|r[ée]veillon|balada|baile)\b/i, 'festa'],
  [/\b(bar|boteco|chope|cerveja|cacha[çc]a|roda de samba)\b/i, 'bar'],
  [/\b(ro[çc]a|fazenda|s[íi]tio|colheita|lavoura|safra|gado|planta[çc][ãa]o|horta)\b/i, 'roca'],
  [/\b(laborat[óo]rio|pesquisa|cientista|experimento|patente)\b/i, 'laboratorio'],
  [/\b([óo]rbita|foguete|astronauta|a Lua|Marte|sat[ée]lite|esta[çc][ãa]o espacial)\b/i, 'orbita'],
  [/\b((?:o|do|ao|os|um) bancos?(?! d[oe] )|gerente do banco|empr[ée]stimo|a bolsa|a[çc][õo]es|investimento|bilh(?:ão|ões)|corretora|acionista|conselho)\b/i, 'banco'],
  [/\b(oficina|conserto|motor|pneu)\b/i, 'oficina'],
  [/\b(obra|reforma|pedreiro|tijolo|laje)\b/i, 'obra'],
  [/\b(f[áa]brica|linha de montagem|galp[ãa]o)\b/i, 'fabrica'],
  [/\b(padaria|restaurante|cozinha do|gar[çc]om|receita)\b/i, 'cozinha'],
  [/\b(loja|mercad(?:o|inho)|feira|vitrine|shopping|supermercado|camel[ôo])\b/i, 'loja'],
  [/\b(estrada|rodovi[áa]ria|caminh[ãa]o|viagem de carro|van das dez|van)\b/i, 'estrada'],
  [/\b(chefe|colega de|escrit[óo]rio|reuni[ãa]o|crach[áa]|demiss|promo[çc][ãa]o|sal[áa]rio|expediente|plant[ãa]o|cliente|fornecedor|empresa|neg[óo]cio|s[óo]ci[oa]|concorrente|RH|curr[íi]culo|entrevista)\b/i, 'trabalho'],
  [/\b(rua|cal[çc]ada|pra[çc]a|esquina|[ôo]nibus|metr[ôo]|bairro|vizinh|port[ãa]o|parque|ponto de|tr[âa]nsito|cidade|sem[áa]foro|passeata|protesto)\b/i, 'rua'],
];
/** Onde a cena se passa: o que o conteúdo disse (`palco`), ou as pistas do texto. */
export function ondeAcontece(vida: EstadoVida, texto: string, id: string, palco?: Palco): Onde {
  if (palco) return palco === 'trabalho' ? (ondeTrabalha(vida) ?? 'escritorio') : palco;
  if (/^(luto|vo_partiu)/.test(id)) return 'velorio';
  const achou = PISTAS.find(([r]) => r.test(texto))?.[1];
  if (achou === 'trabalho') return ondeTrabalha(vida) ?? 'escritorio';
  // Antes dos 4, a criança está em casa ou no posto; a escola de quem já cresceu é a dos filhos.
  if (vida.idade < 4 && achou && !['hospital', 'rua', 'festa', 'arraial', 'praia', 'velorio'].includes(achou)) return 'casa';
  return achou ?? 'casa';
}

/** O dinheiro de quem cria: a mãe, o pai e a avó vivos. Sem ninguém, não há família para contar. */
export function dinheiroDaFamilia(vida: EstadoVida): number | null {
  const quem = ['mae', 'pai', 'avo'].map((p) => vida.entidades[p]).filter((p) => p && p.vivo !== false && !p.q['rompido']);
  return quem.length ? quem.reduce((t, p) => t + (p!.n['dinheiro'] ?? 0), 0) : null;
}
/** Até onde o dinheiro da família vai em cada classe: a casa só muda quando ele sai muito dessa faixa. */
const FAIXAS: readonly (readonly [number, number])[] = [[-Infinity, 4e3], [3e3, 4e4], [4e4, 2e5], [2e5, 1.1e6], [1.1e6, 5.2e6], [5.2e6, 1e8], [1e8, Infinity]];
function classeDaFamilia(vida: EstadoVida): number {
  const nasceu = Math.max(0, Math.min(6, Math.round(vida.entidades['eu']!.n['classe_origem'] ?? 3)));
  const tem = dinheiroDaFamilia(vida);
  if (tem === null) return nasceu;
  const [de, ate] = FAIXAS[nasceu]!;
  if (tem >= de / 4 && tem <= ate * 4) return nasceu;
  const agora = FAIXAS.findIndex(([a, b]) => tem >= a && tem < b);
  // Quem já vivia apertado não troca de casa por um mês ruim: aperta mais.
  return agora < 0 || (nasceu <= 2 && agora < nasceu) ? nasceu : agora;
}

/** O nível da casa: a que se comprou, a da família na infância e a que o dinheiro aluga. */
export function nivelDaCasa(vida: EstadoVida): number {
  const eu = vida.entidades['eu']!;
  if (['rei', 'ditador', 'soberano', 'presidente'].includes(eu.t['cargo'] ?? '') || (eu.q['principe'] && vida.idade < 25 && (dinheiroDaFamilia(vida) ?? 1e9) > 1e7)) return 9;
  const bens = bensDe(vida);
  const tem = (m: string): boolean => bens.some((b) => b.t['item'] === m);
  const mora = bens.find((b) => b.q['moradia'])?.t['item'];
  if (mora === 'mansao' && (tem('casa_de_praia') || tem('ilha'))) return 8;
  const comprada = ({ kitnet: 1, apartamento: 4, casa: 5, cobertura: 6, mansao: 7 } as Record<string, number>)[mora ?? ''];
  if (comprada !== undefined) return comprada;
  const antigo = vida.ano < 1945;
  const conta = (k: number): number => (antigo && (k === 1 || k === 3 || k === 4) ? 2 : antigo && k === 6 ? 7 : k);
  if (vida.idade < 18 || (vida.idade < 27 && !(eu.n['custo'] ?? 0))) return conta([0, 2, 3, 4, 6, 7, 8, 8][classeDaFamilia(vida)]!);
  const p = patrimonioTotal(vida);
  const r = eu.n['renda'] ?? 0;
  return conta(p > 40e6 ? 7 : p > 4e6 || r > 900000 ? 6 : r > 260000 || p > 1.2e6 ? 5 : r > 95000 || p > 250000 ? 4 : r > 45000 || p > 60000 ? 3 : r > 19000 || p > 9000 ? 1 : 0);
}

/** O aperto que se vê na casa de quem ainda mora com a família: quem perdeu o emprego e quanto sobrou. */
export function apertoDaFamilia(vida: EstadoVida): 0 | 1 | 2 {
  const tem = dinheiroDaFamilia(vida);
  if (vida.idade >= 18 || tem === null) return 0;
  const parado = ['mae', 'pai'].some((k) => { const p = vida.entidades[k]; return p && p.vivo !== false && !p.q['ausente'] && p.q['desempregado'] && (p.q['desempregado'].idade ?? 0) > 0; });
  return tem < 300 || (parado && tem < 1500) ? 2 : tem < 1500 || (parado && tem < 30000) ? 1 : 0;
}
/** A criança do circo cresce no trailer, enquanto o dinheiro é o de sempre. */
const noTrailer = (vida: EstadoVida): boolean => vida.idade < 18 && Boolean(vida.entidades['eu']!.q['filho_do_circo']) && !bensDe(vida).some((b) => b.q['moradia']) && nivelDaCasa(vida) <= 5;

/** O que o ano trouxe e a rua mostra. Lá fora, só a chuva e a guerra: a terra, o ciclo e a urna são do Brasil. */
export function sinaisDe(vida: EstadoVida, fora: boolean): Sinais {
  const chuva = sorte(vida.semente, `chuva${vida.ano}`) < 0.18;
  const guerra = Boolean(inimigoDe(vida)?.q['guerra']);
  if (fora) return { chuva, guerra };
  const fase = faseDe(vida);
  const terra = terraAqui(vida);
  return { chuva: chuva && terra !== 'seca', guerra, ...(terra ? { terra } : {}), ...(fase !== 'normal' ? { fase } : {}), eleicao: anoDeEleicao(vida.ano) };
}

/** O que o desenho precisa saber da vida: a época, a era e o nível da casa. */
export function ctxDe(vida: EstadoVida, c: Conteudo, x: Omit<Ctx, 'nivel' | 'epoca' | 'era'>, comCasa = true): Ctx {
  const era = eraDe(vida, c).id as Epoca;
  return { ...x, era, epoca: vida.ano < 1945 ? 'antiga' : EPOCAS.indexOf(era) >= 8 ? 'futuro' : 'hoje', nivel: comCasa ? nivelDaCasa(vida) : 0, mural: muralDe(vida), ...(comCasa ? { aperto: apertoDaFamilia(vida), trailer: noTrailer(vida) } : {}) };
}

export function desenharLugar(q: Quadro, onde: Onde, vida: EstadoVida, c: Conteudo, x: Omit<Ctx, 'nivel' | 'epoca' | 'era'>, fotos: readonly Quadro[] = []): void {
  const ctx = ctxDe(vida, c, x, onde === 'casa');
  const era = ctx.era;
  if (onde === 'casa') { casa(q, ctx); return posses(q, onde, oQueTem(vida), x.t, ctx.nivel, era === 'telas' ? 0 : 1, fotos); }
  if (onde !== 'rua') { LUGARES[onde](q, ctx); return posses(q, onde, oQueTem(vida), x.t, 0); }
  const fora = nacaoOndeMora(vida, c);
  if (fora) pais(q, fora.iso, fora.regiao, ctx);
  else cidade(q, tipoDaCidade(vida.entidades['lugar']?.nome ?? '', vida.ano, vida.entidades['eu']!.n['classe_origem'] ?? 3), ctx);
  ceuDaEpoca(q, era, ctx);
  calcadaDaEpoca(q, era, ctx);
  oMundoNaRua(q, sinaisDe(vida, Boolean(fora)), ctx);
  posses(q, onde, oQueTem(vida), x.t, 0);
}

const NOMES: Record<NomeLugar, string> = {
  arraial: 'no arraial', loja: 'na loja', cozinha: 'na cozinha', obra: 'na obra', fabrica: 'na fábrica', oficina: 'na oficina', escritorio: 'no escritório', hospital: 'no hospital', escola: 'na escola', quartel: 'na delegacia', tribunal: 'no tribunal', laboratorio: 'no laboratório', banco: 'na mesa de negócios', palco: 'no palco', estadio: 'no campo', roca: 'na roça', estrada: 'na estrada', gabinete: 'no gabinete', orbita: 'em órbita', velorio: 'no velório', prisao: 'na prisão', praia: 'na praia', festa: 'na festa', bar: 'no bar', faculdade: 'na faculdade', aeroporto: 'no aeroporto',
};
export function nomeDoLugar(onde: Onde, vida: EstadoVida, c: Conteudo): string {
  if (onde === 'casa') return `em casa: ${noTrailer(vida) ? 'o trailer do circo' : NIVEIS_DE_CASA[nivelDaCasa(vida)]}`;
  if (onde !== 'rua') return NOMES[onde];
  const fora = nacaoOndeMora(vida, c);
  const lugar = vida.entidades['lugar']?.nome ?? '';
  return fora ? `em ${lugar}, ${fora.nome}` : `em ${lugar}: ${NOME_DO_TIPO[tipoDaCidade(lugar, vida.ano, vida.entidades['eu']!.n['classe_origem'] ?? 3)]}`;
}

/** De quem é o retrato na parede: primeiro quem já morreu, depois quem se ama e não mora mais aqui. */
export function naParede(vida: EstadoVida, emCasa: readonly string[]): string[] {
  const e = vida.entidades;
  const ha = (id: string): boolean => e[id] !== undefined && e[id]!.tipo === 'pessoa';
  const filhos = Object.keys(e).filter((k) => k.startsWith('filho') && ha(k));
  const mortos = ['mae', 'pai', 'amor', ...filhos, 'avo'].filter((id) => ha(id) && e[id]!.vivo === false);
  const longe = ['amor', ...filhos, 'mae', 'pai', 'avo'].filter((id) => ha(id) && e[id]!.vivo !== false && !emCasa.includes(id));
  const perto = ['mae', 'pai', 'amor'].filter((id) => ha(id) && e[id]!.vivo !== false);
  return [...new Set([...mortos, ...longe, ...perto])].slice(0, 2);
}

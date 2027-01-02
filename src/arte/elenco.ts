import { FILHOS, IRMAOS, papelBase } from '../motor/constantes.ts';
import { patrimonioTotal } from '../motor/campos.ts';
import type { Entidade, EstadoVida } from '../motor/tipos.ts';
import { COR_BRANCO, COR_GRISALHO, herdar, type Aparencia, type Estado } from './gente.ts';
import { escolher, sorte } from './quadro.ts';
import type { NomeRoupa } from './roupas.ts';

/** O rosto com que a pessoa nasceu: não muda com a idade, a roupa nem o papel que ela ocupa. */
export type Tracos = ReturnType<typeof herdar>;
/** Os rostos já conhecidos, pelo nome e pelo ano de nascimento: quem era filho numa vida é quem joga na outra, com a mesma cara. */
export type Rostos = Map<string, Tracos>;

export const chaveDoRosto = (en: Entidade): string => `${en.nome}|${en.nascimento ?? 0}`;
const IRMAO = new Set<string>(IRMAOS);
const FILHO = new Set<string>(FILHOS);

/** A cor da pele do Brasil dos censos: metade da gente no meio da escala. */
function peleDoBrasil(chave: string): number {
  const s = sorte(chave, 'censo');
  return s < 0.13 ? 0 : s < 0.29 ? 1 : s < 0.45 ? 2 : s < 0.61 ? 3 : s < 0.75 ? 4 : s < 0.86 ? 5 : s < 0.94 ? 6 : 7;
}

export function tracosDe(vida: EstadoVida, id: string, rostos: Rostos): Tracos {
  const en = vida.entidades[id];
  if (!en) return herdar(id, false);
  const chave = chaveDoRosto(en);
  const pronto = rostos.get(chave);
  if (pronto) return pronto;
  const mulher = en.genero === 'f';
  const de = (x: string): Aparencia | undefined => (vida.entidades[x] ? ({ ...tracosDe(vida, x, rostos), idade: 30, roupa: 'camiseta', estado: 'saudavel' } as Aparencia) : undefined);
  let t: Tracos;
  if (id === 'eu' || IRMAO.has(id)) t = herdar(chave, mulher, de('mae'), de('pai'));
  else if (FILHO.has(id)) t = herdar(chave, mulher, vida.entidades['eu']!.genero === 'f' ? de('eu') : de('amor'), vida.entidades['eu']!.genero === 'f' ? de('amor') : de('eu'));
  else if (id === 'mae' && vida.entidades['avo'] && vida.entidades['avo']!.genero === 'f') t = herdar(chave, true, de('avo'));
  else {
    t = herdar(chave, mulher);
    // Fora do sangue, a pele segue o censo, e o cabelo de tinta clara fica para quem tem a pele para ele.
    const pele = peleDoBrasil(chave);
    t = { ...t, pele, corCabelo: pele >= 4 ? [0, 0, 1][Math.floor(sorte(chave, 'cc') * 3)]! : t.corCabelo };
  }
  rostos.set(chave, t);
  return t;
}

export const CORES_DE_ROUPA: readonly (readonly [number, number])[] = [[17, 16], [27, 26], [23, 22], [19, 18], [29, 21], [31, 30], [16, 15], [6, 5], [26, 25], [22, 21]];

/** A roupa de todo dia muda de cor de pessoa para pessoa; o jaleco é branco e o luto é preto em todo mundo. */
const DE_TODO_DIA: readonly string[] = ['camiseta', 'listrada', 'polo', 'moletom', 'regata', 'florido', 'blazer', 'body', 'social', 'vestidinho'];
/** O uniforme de cada ofício, pelo nome do trabalho (o de quem joga vem da carreira; o dos outros, da ocupação escrita). */
const OFICIOS: readonly (readonly [RegExp, NomeRoupa])[] = [
  [/m[ée]dic|enferm|dentista|cirurgi|veterin|farmac|cuidador|agente de sa|agente_saude|pesquisador|cientista|biom|fisio|protes/i, 'jaleco'],
  [/policia|delegad|seguran|vigia|vigilante/i, 'policia'],
  [/bombeir/i, 'bombeiro'],
  [/militar|sargento|general|coronel/i, 'general'],
  [/juiz|juíza|desembarg/i, 'toga'],
  [/advogad|contador|contabil|analista|bancári|bancari|diplomata|corretor|economista|gerente|diretor|execut|empres|financ|investi/i, 'terno'],
  [/profess/i, 'professor'],
  [/mecân|mecan|operári|operari|eletric|solda|metal|orbita|encanador|técnic|tecnic/i, 'mecanico'],
  [/pedreir|obra|engenheir|arquitet|gari|pintor|carpint/i, 'obra'],
  [/cozinh|chef|padeir|confeit|garç|garcom|merend/i, 'cozinha'],
  [/rural|agro|boia|pescador|marisq|lavrador|fazend|sitiant|roça|agricult/i, 'roca'],
  [/entregador|motoboy|carteiro/i, 'entregador'],
  [/piloto|comissári|motorista_onibus|motorista de ônibus/i, 'piloto'],
  [/futebol|atleta|treinador|jogador/i, 'atleta'],
  [/cantor|ator|atriz|modelo|influenc|músic|music|artista|palco/i, 'palco'],
  [/jornal|public|program|desenv|escrit|social|admin|servidor|telemark|recepc|secret|psic/i, 'social'],
];

/** O que cada um veste, pela ordem do que mais pesa: o estado, a idade, a época, o trabalho e o dinheiro. */
function roupaDe(vida: EstadoVida, en: Entidade, idade: number, estado: Estado, emCasa: boolean): NomeRoupa {
  const eu = vida.entidades['eu']!;
  const sou = en.id === 'eu';
  if (estado === 'preso') return 'preso';
  if (estado === 'luto') return 'luto';
  if (idade < 1) return 'body';
  if (idade < 4) return 'macacaozinho';
  const antiga = vida.ano < 1945;
  const chave = chaveDoRosto(en);
  if (antiga && idade >= 14) return en.genero === 'f' ? 'antiga_saia' : 'antiga';
  // A roupa de casa também cresce: a jardineira e o vestidinho até os 6, a listrada até os 11, a camiseta com calça, e o moletom e a jaqueta dos 15 em diante.
  if (idade < 18) {
    if (!emCasa) return 'escolar';
    const um = sorte(chave, 'rm') < 0.5;
    if (idade < 7) return en.genero === 'f' && um ? 'vestidinho' : 'jardineira';
    return idade < 12 ? (um ? 'listrada' : 'regata') : idade < 15 ? (um ? 'camiseta' : 'listrada') : um ? 'moletom' : 'jaqueta';
  }
  if (estado === 'doente') return emCasa ? 'listrada' : 'hospital';
  if (sou) {
    const cargo = eu.t['cargo'] ?? '';
    if (cargo) return /monarca|rei|soberan|coroa/i.test(cargo) ? 'realeza' : /presidente|regime|ditador/i.test(cargo) ? 'presidente' : 'terno';
  }
  const oficio = sou ? (eu.t['carreira'] ?? '') : (en.t['ocupacao'] ?? '');
  const trabalha = oficio !== '' && !en.q['aposentado'] && !(sou ? (en.n['renda'] ?? 0) < 1 : false);
  const farda = trabalha ? OFICIOS.find(([r]) => r.test(oficio))?.[1] : undefined;
  // Em casa, o terno está no cabide: a mãe contadora brinca na areia de roupa de casa.
  if (farda && !(emCasa && (!sou || sorte(chave, `folga${vida.ano >> 1}`) < 0.35))) return farda;
  const rico = sou ? patrimonioTotal(vida) : ['amor', 'filho'].includes(papelBase(en.id)) ? patrimonioTotal(vida) * 0.7 : (en.n['dinheiro'] ?? 0);
  const classe = sou || en.id !== 'amor' ? (eu.n['classe_origem'] ?? 3) : 3;
  if (vida.ano >= 2120) return 'futuro';
  if (rico > 20e6 && !(emCasa && !sou && vida.idade < 18)) return en.genero === 'f' ? escolher(['gala', 'blazer', 'gala'], chave, 'r') : escolher(['terno', 'linho', 'terno'], chave, 'r');
  if (rico > 1.5e6) return en.genero === 'f' ? escolher(['blazer', 'florido'], chave, 'r') : escolher(['linho', 'polo', 'social'], chave, 'r');
  if (rico < 4000 && classe <= 1) return escolher(['gasta', 'regata', 'camiseta'], chave, 'p');
  return en.genero === 'f' ? escolher(['florido', 'camiseta', 'moletom', 'polo', 'florido'], chave, 'v') : escolher(['camiseta', 'polo', 'regata', 'listrada', 'moletom'], chave, 'v');
}

export function estadoDe(vida: EstadoVida, en: Entidade): Estado {
  const n = en.n;
  const deEsteAno = (q: string, anos = 0): boolean => en.q[q] !== undefined && vida.ano - en.q[q]!.ano <= anos;
  if (en.id === 'eu') {
    if (en.q['na_prisao']) return 'preso';
    const partiu = Object.values(vida.entidades).some((x) => x.id !== 'eu' && x.tipo === 'pessoa' && x.vivo === false && x.morte !== undefined && vida.ano - x.morte <= 0 && ['mae', 'pai', 'avo', 'amor', 'filho', 'irmao', 'amigo'].includes(papelBase(x.id)));
    if (partiu && vida.idade >= 4) return 'luto';
    if ((n['saude'] ?? 80) < 28) return 'doente';
    if (deEsteAno('acidentado')) return 'ferido';
    // Os óculos escuros são de quem já foge de foto: príncipe recém-nascido não usa.
    if ((n['fama'] ?? 0) >= 60 && vida.idade >= 14) return 'famoso';
    if ((n['felicidade'] ?? 50) < 22 || (en.q['workaholic'] && (n['felicidade'] ?? 50) < 45)) return 'exausto';
    return (n['felicidade'] ?? 50) >= 72 ? 'feliz' : 'saudavel';
  }
  if (en.q['doente'] || (n['saude'] ?? 80) < 22) return 'doente';
  if ((n['magoa'] ?? 0) >= 45 || en.q['desempregado']) return 'exausto';
  return (n['vinculo'] ?? 50) >= 78 ? 'feliz' : 'saudavel';
}

/** O corte de cada idade (até 6, até 12, até 18): menina de cuia ou de cabelo raspado lia como menino, e ninguém atravessa a infância com o mesmo penteado. */
const DE_MENINA: Readonly<Record<number, readonly [number, number, number]>> = { 4: [12, 5, 13], 5: [5, 8, 6], 6: [12, 6, 6], 7: [8, 7, 7], 8: [8, 8, 7], 9: [9, 8, 9], 10: [9, 11, 11], 11: [9, 11, 11], 12: [12, 12, 13], 13: [5, 13, 13] };
const DE_MENINO: Readonly<Record<number, readonly [number, number, number]>> = { 0: [1, 1, 1], 1: [1, 1, 3], 2: [4, 2, 2], 3: [4, 3, 2], 4: [4, 4, 2], 13: [4, 10, 10], 14: [2, 4, 3] };
function corteDaIdade(cabelo: number, mulher: boolean, idade: number): number {
  return idade < 19 ? ((mulher ? DE_MENINA : DE_MENINO)[cabelo]?.[idade < 7 ? 0 : idade < 13 ? 1 : 2] ?? cabelo) : cabelo;
}

/** Quem raspou a cabeça em casa fica raspado até o barbeiro ver: o cabelo não volta de uma cena para a outra. */
const raspado = (vida: EstadoVida): boolean => {
  const anos = vida.vistos['cortar_o_proprio_cabelo'];
  if (!anos?.length || (vida.vistos['o_barbeiro_percebeu']?.length ?? 0) > 0) return false;
  const h = vida.historico.findLast((x) => x.ref === 'cortar_o_proprio_cabelo' && x.escolha);
  return h?.escolha?.indice === 1 && vida.idade - h.idade < 3;
};

/** A pessoa como ela está hoje: o rosto de nascença, a idade, o cabelo que embranquece, a roupa e o estado. */
export function aparenciaDe(vida: EstadoVida, id: string, rostos: Rostos, emCasa = true): Aparencia {
  const en = vida.entidades[id]!;
  const idade = Math.max(0, id === 'eu' ? vida.idade : (en.vivo === false && en.morte ? en.morte : vida.ano) - (en.nascimento ?? vida.ano));
  const chave = chaveDoRosto(en);
  const t = tracosDe(vida, id, rostos);
  const estado = estadoDe(vida, en);
  const roupa = roupaDe(vida, en, idade, estado, emCasa);
  // Mãe de criança não fica mais grisalha do que a avó: o branco dela começa perto dos 50, e a avó já chega com o seu.
  const grisalho = id === 'avo' ? 46 + sorte(chave, 'gr') * 8 : 49 + sorte(chave, 'gr') * 13;
  const corCabelo = idade > grisalho + 20 ? COR_BRANCO : idade > grisalho ? COR_GRISALHO : t.corCabelo;
  // O branco chega aos poucos: uns fios sete anos antes, mais a cada dois, até a cabeça inteira.
  const fios = idade > grisalho - 7 && idade <= grisalho ? Math.min(3, 1 + Math.floor((idade - (grisalho - 7)) / 2.4)) : 0;
  // O homem perde cabelo com a idade, e a criança ainda não tem barba nem o corte de gente grande.
  const calvo = !t.mulher && idade > 48 && sorte(chave, 'calvo') < 0.35;
  return {
    ...t,
    ...(id === 'eu' && en.q['cicatriz_no_queixo'] ? { queda: vida.ano - en.q['cicatriz_no_queixo'].ano < 1 ? ('gesso' as const) : ('cicatriz' as const) } : {}),
    idade,
    corCabelo,
    ...(fios ? { fios } : {}),
    // Sem barba, homem de cabelo até o ombro lia como mulher neste tamanho: o corte comprido vem com ela.
    cabelo: id === 'eu' && raspado(vida) ? 1 : calvo ? 0 : !t.mulher && t.cabelo === 13 && idade >= 19 && !t.barba ? 10 : corteDaIdade(t.cabelo, t.mulher, idade),
    barba: idade < 19 ? 0 : t.barba,
    // Quem joga só ganha os óculos aos 13: antes disso, os óculos do recreio são os do amigo, e ele não os tira mais.
    oculos: t.oculos ? idade > (id === 'eu' ? 12 : 7) : (id === 'amigo' && Boolean(vida.vistos['bullying_recreio#amigo'] ?? vida.vistos['bullying_recreio'])) || (idade > 46 && sorte(chave, 'oc') < 0.5),
    roupa,
    estado,
    ...(DE_TODO_DIA.includes(roupa) ? { tinta: escolher(CORES_DE_ROUPA, `${chave}${vida.ano >> 2}`, 'tinta') } : {}),
  };
}

/** Gente que quem joga não conhece pelo nome: o rosto sai do lugar que ela ocupa na cena. */
export function figurante(semente: string, idade: number, mulher: boolean, roupa: NomeRoupa, estado: Estado = 'saudavel'): Aparencia {
  const t = herdar(semente, mulher);
  const pele = peleDoBrasil(semente);
  return { ...t, cabelo: corteDaIdade(t.cabelo, mulher, idade), pele, corCabelo: idade > 60 ? COR_BRANCO : idade > 50 ? COR_GRISALHO : pele >= 4 ? 0 : t.corCabelo, idade, roupa, estado, ...(DE_TODO_DIA.includes(roupa) ? { tinta: escolher(CORES_DE_ROUPA, semente, 't') } : {}) };
}

const ESCAPAR = /[.*+?^${}()|[\]\\]/g;
/** Quem está na cena: quem o texto diz pelo nome, quem é o assunto dela e, sem ninguém, quem mora com quem joga. */
export function quemAparece(vida: EstadoVida, texto: string, ator?: string, fonte?: string): string[] {
  const vivos = Object.values(vida.entidades).filter((x) => (x.tipo === 'pessoa' || x.tipo === 'animal') && x.id !== 'eu');
  const lista: string[] = [];
  const por = (id: string | undefined): void => {
    if (id && id !== 'eu' && vida.entidades[id] && !lista.includes(id)) lista.push(id);
  };
  if (ator && vida.entidades[ator]?.vivo !== false) por(ator);
  if (fonte && vida.entidades[fonte]?.vivo !== false) por(fonte);
  for (const x of vivos) if (x.vivo !== false && x.nome && new RegExp(`(^|[^\\p{L}])${x.nome.replace(ESCAPAR, '\\$&')}([^\\p{L}]|$)`, 'u').test(texto)) por(x.id);
  // "a sua mãe", "os seus pais", "seu irmão": o texto que diz o parentesco sem o nome.
  const dito: readonly [RegExp, string][] = [[/\b(sua|a) mãe\b|\bseus pais\b|\bsua família\b/i, 'mae'], [/\b(seu|o) pai\b|\bseus pais\b|\bsua família\b/i, 'pai'], [/\bsua avó\b|\ba vó\b|\bsua vó\b/i, 'avo']];
  for (const [r, id] of dito) if (r.test(texto) && vida.entidades[id]?.vivo !== false) por(id);
  return lista.slice(0, 4);
}

/** Quem mora com quem joga: os pais até ele sair de casa; depois, o par, os filhos pequenos e o bicho. */
export function deCasa(vida: EstadoVida): string[] {
  const e = vida.entidades;
  const vivo = (id: string): boolean => e[id] !== undefined && e[id]!.vivo !== false;
  const eu = e['eu']!;
  const lista: string[] = [];
  const comPais = vida.idade < 18 || (vida.idade < 27 && !(eu.n['custo'] ?? 0));
  if (comPais) {
    // Depois da separação, a casa é a de quem ficou com a criança.
    const separados = Boolean(eu.q['pais_separados']); const comOPai = Boolean(eu.q['guarda_do_pai']) && vivo('pai');
    if (vivo('mae') && !(separados && comOPai)) lista.push('mae');
    // Quem foi embora não está na sala (e quem voltou, voltou para o domingo, não para a casa). A avó que mora junto está.
    if (vivo('pai') && !e['pai']!.q['ausente'] && !e['pai']!.q['voltou'] && (!separados || comOPai)) lista.push('pai');
    if (vivo('avo') && (!lista.length || e['avo']!.q['mora_junto'])) lista.push('avo');
    // Com muitos irmãos, a sala não cabe todos: a cada ano é outro que está nela.
    const irmaos = IRMAOS.filter((i) => vivo(i) && vida.ano - (e[i]!.nascimento ?? 0) < 22);
    for (let k = 0; k < irmaos.length && lista.length < (vivo('pet') ? 3 : 4); k++) lista.push(irmaos[(k + vida.idade) % irmaos.length]!);
  } else {
    if (vivo('amor') && (eu.q['casado'] || eu.q['mora_junto'] || eu.q['namoro'])) lista.push('amor');
    for (const f of FILHOS) if (vivo(f) && vida.ano - (e[f]!.nascimento ?? 0) < 21) lista.push(f);
  }
  if (vivo('pet')) lista.push('pet');
  return lista.slice(0, 4);
}

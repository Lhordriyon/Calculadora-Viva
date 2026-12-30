/**
 * As vagas (Ergane, `docs/visao/panteao.md`): cada ofício abre um tanto de vagas por ano em cada cidade, com gente na
 * fila. A cidade pesa pelo tamanho, pelo ramo que é forte nela e pelo desemprego do lugar; quem já tentou sobe na fila.
 * Tudo sai do estado e da semente (a mesma cidade tem as mesmas vagas no mesmo ano): não gasta sorteio nem campo no save.
 */
import type { Conteudo } from './conteudo.ts';
import { vagasNaEra } from './eras.ts';
import type { DefCarreira } from './esquema.ts';
import { acertarCidade } from './frase.ts';
import { moraFora } from './fora.ts';
import { ANOS_NA_FILA, FILA_ANDA, FORCA_DO_POLO, FORCA_DO_RAMO, TAMANHO_DA_CIDADE, VAGA_NO_BOLSO, VAGAS_DO_OFICIO } from './regras.ts';
import { aleatorio, criarRng, misturar } from './rng.ts';
import type { EstadoVida } from './tipos.ts';

function numeroDe(texto: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < texto.length; i++) h = Math.imul(h ^ texto.charCodeAt(i), 0x01000193) >>> 0;
  return h;
}

const limitar = (v: number, de: number, ate: number): number => Math.min(ate, Math.max(de, v));
const entre = (semente: number, [de, ate]: readonly [number, number]): number => de + (ate - de) * aleatorio(criarRng(semente));

/** O quanto o ramo é forte na cidade, a vida inteira (1 = na média). */
export function ramoNaCidade(e: EstadoVida, cidade: string, setor: string): number {
  return entre(misturar(e.semente, numeroDe(cidade), numeroDe(setor)), FORCA_DO_RAMO);
}

/** O polo de calçados vive da fábrica: lá, a indústria sempre abre mais vaga que em qualquer cidade do tamanho dela. */
const ramo = (e: EstadoVida, cidade: string, marcas: readonly string[], setor: string): number => (setor === 'industria' && marcas.includes('polo_calcado') ? FORCA_DO_POLO : ramoNaCidade(e, cidade, setor));

const tamanho = (marcas: readonly string[]): number => (marcas.includes('cidade_sp') ? TAMANHO_DA_CIDADE.maior : marcas.includes('capital') ? TAMANHO_DA_CIDADE.capital : TAMANHO_DA_CIDADE.interior);

/** Quantas vagas o ofício abre neste ano onde você mora. O trabalho que não exige nada sempre tem uma. */
export function vagasDe(e: EstadoVida, def: DefCarreira): number {
  const lugar = e.entidades['lugar'];
  const cidade = lugar?.nome ?? '';
  const doAno = misturar(e.semente, numeroDe(def.estavel ? '' : cidade), numeroDe(def.id), e.ano);
  // O concurso vem de fora da cidade; o resto depende do tamanho dela, do ramo e de quanta gente procura.
  const local = def.estavel ? 1 : tamanho(Object.keys(lugar?.q ?? {})) * ramo(e, cidade, Object.keys(lugar?.q ?? {}), def.setor) * aperto(e);
  const n = Math.floor(VAGAS_DO_OFICIO * def.chance ** 2 * local * vagasNaEra(e, def) * entre(doAno, [0.5, 1.5]) + aleatorio(criarRng(misturar(doAno, 1))));
  return def.requisitos ? n : Math.max(1, n);
}

/** O desemprego do lugar: com mais gente procurando, sobra menos vaga. */
function aperto(e: EstadoVida): number {
  return limitar(Math.sqrt(0.08 / Math.max(0.02, e.entidades['lugar']?.n['desemprego'] ?? 0.08)), 0.6, 1.4);
}

/** Quantas vezes seguidas, nos últimos anos, você tentou este ofício e ficou na fila. */
export function vezesNaFila(e: EstadoVida, resumoDeQuemNaoPassou: string): number {
  let vezes = 0;
  for (let i = e.historico.length - 1; i >= 0; i--) {
    const h = e.historico[i]!;
    if (e.ano - h.ano > ANOS_NA_FILA) break;
    if (h.ref === 'mudanca:mudar_cidade') break;
    if (h.ref === 'carreira:candidatar' && h.ano < e.ano && h.resumo === resumoDeQuemNaoPassou) vezes++;
  }
  return vezes;
}

/** O que a cidade e a fila fazem com a chance de entrar. Lá fora, a vaga segue as regras de fora.ts. */
export function fatorDaVaga(e: EstadoVida, def: DefCarreira, vezes: number): number {
  const fila = 1 + FILA_ANDA * Math.min(3, vezes);
  // A época vale em qualquer lugar: o ofício que a máquina levou fica difícil aqui e lá fora.
  const epoca = Math.sqrt(vagasNaEra(e, def));
  if (moraFora(e)) return fila * epoca;
  return epoca * limitar(ramo(e, e.entidades['lugar']?.nome ?? '', Object.keys(e.entidades['lugar']?.q ?? {}), def.setor) * aperto(e), VAGA_NO_BOLSO[0], VAGA_NO_BOLSO[1]) * fila;
}

/** Não abriu vaga neste ano, na cidade onde você mora. */
export function semVaga(e: EstadoVida, def: DefCarreira): string | null {
  if (moraFora(e) || vagasDe(e, def) > 0) return null;
  return def.estavel ? 'não abriu concurso este ano' : acertarCidade(`não abriu vaga em ${e.entidades['lugar']?.nome ?? 'sua cidade'} este ano`);
}

/** Quanta gente disputa as vagas, para a chance de quem é mediano. */
export function candidatosDe(vagas: number, def: DefCarreira): number {
  return Math.max(vagas + 1, Math.round(vagas / Math.max(0.05, def.chance * 0.6)));
}

/** O lugar na fila de quem não passou: quanto mais perto o sorteio, mais perto da vaga. */
export function lugarNaFila(sorteio: number, chance: number, vagas: number, candidatos: number): number {
  return vagas + 1 + Math.floor(((sorteio - chance) / Math.max(0.001, 1 - chance)) * Math.max(1, candidatos - vagas));
}

/** A cidade onde o ramo é mais forte, se ele é bem mais forte que onde você mora. */
export function ondeAbreMais(e: EstadoVida, c: Conteudo, def: DefCarreira): string | null {
  if (moraFora(e)) return null;
  const aqui = e.entidades['lugar'];
  const nota = (nome: string, marcas: readonly string[]): number => tamanho(marcas) * ramo(e, nome, marcas, def.setor);
  const daqui = nota(aqui?.nome ?? '', Object.keys(aqui?.q ?? {}));
  const melhor = c.mundo.cidades.map((x) => ({ nome: x.nome, n: nota(x.nome, x.marcas) })).sort((a, b) => b.n - a.n)[0];
  return melhor && melhor.nome !== aqui?.nome && melhor.n > daqui * 1.5 ? melhor.nome : null;
}

/**
 * A frase que esta vida ainda não leu. O mesmo acontecimento volta muitas vezes numa vida (a seca, a recessão, o pai
 * desempregado), e o sorteio repetia a frase palavra por palavra: 18 linhas iguais por vida. Vale também para o desfecho. Aqui o texto é sorteado de
 * novo, algumas vezes, até sair um com frases novas; se todos já foram lidos, sai o que menos se repete (I-329).
 */
import type { Entrada, EstadoVida } from './tipos.ts';

const TENTATIVAS = 6;
/** Frase curta demais ("Deu certo.") pode voltar. */
const LETRAS = 14;

/** As frases já lidas do livro: a conta anda com ele (só cresce) e se refaz sozinha num save aberto de novo. */
const lidas = new WeakMap<readonly Entrada[], { ate: number; vezes: Map<string, number> }>();

const PARENTES = /(?<!\p{L})(mãe|pai|av[óô]|v[óô]|irmã|irmão|filh[ao]|espos[ao]|marido|mulher|amig[ao]|sogr[ao]|cunhad[ao]|sobrinh[ao]|net[ao]|ti[ao])(?!\p{L})/gu;
/** A frase sem os nomes nem o parentesco: "Eduardo pechinchou até o pastel" e "sua mãe pechinchou até o pastel" são a mesma piada, e "os exames dela" e "os exames de Daniel" também. */
export const semNomes = (frase: string): string => frase.replace(/(?<!\p{L})d(ele|ela)(?!\p{L})/gu, 'de N').replace(/(?<!\p{L})(ele|ela)(?!\p{L})/gu, 'N').replace(PARENTES, 'p').replace(/\p{Lu}[\p{L}]+(?: p(?!\p{L}))?(?: \p{Lu}[\p{L}]+)*/gu, 'N').replace(/\d+/g, '0');
export const frasesDe = (texto: string): string[] => texto.split(/(?<=[.!?”"])\s+/).filter((f) => f.length >= LETRAS).map(semNomes);

function vezesDe(e: EstadoVida): Map<string, number> {
  let l = lidas.get(e.historico);
  if (!l || l.ate > e.historico.length) lidas.set(e.historico, (l = { ate: 0, vezes: new Map() }));
  for (; l.ate < e.historico.length; l.ate++) {
    const h = e.historico[l.ate]!;
    if (h.calada) continue;
    for (const f of [...frasesDe(h.texto ?? ''), ...frasesDe(h.resultado ?? '')]) l.vezes.set(f, (l.vezes.get(f) ?? 0) + 1);
  }
  return l.vezes;
}

/** Sorteia o texto até sair um que esta vida não leu (ou o que ela leu menos). `gerar` usa o sorteio da vida. */
export function inedito(e: EstadoVida, gerar: () => string): string {
  const vezes = vezesDe(e);
  let melhor = '';
  let menos = Infinity;
  for (let i = 0; i < TENTATIVAS; i++) {
    const texto = gerar();
    const repete = frasesDe(texto).reduce((s, f) => s + (vezes.get(f) ?? 0), 0);
    if (repete < menos) {
      melhor = texto;
      menos = repete;
    }
    if (repete === 0) break;
  }
  return melhor;
}

/** O primeiro destes textos que esta vida não leu (ou o primeiro de todos). */
export function primeiroInedito(e: EstadoVida, textos: readonly string[]): string {
  const vezes = vezesDe(e);
  return textos.find((t) => frasesDe(t).every((f) => !vezes.has(f))) ?? textos[0]!;
}

/** Esta vida já leu todas as frases do texto. O que traz número é informação nova: o valor e o ano são outros. */
export function tudoLido(e: EstadoVida, texto: string): boolean {
  if (/\d/.test(texto)) return false;
  const vezes = vezesDe(e);
  const fs = frasesDe(texto);
  return fs.length > 0 && fs.every((f) => vezes.has(f));
}

const ORDINAL_DA_VEZ = ['segunda', 'terceira', 'quarta', 'quinta', 'sexta', 'sétima', 'oitava', 'nona', 'décima'];
/**
 * O que quem joga faz de novo sem frase nova para contar: uma linha curta que lembra a vez anterior ("Pediu conselho a
 * Gustavo, como aos 31."), em vez da mesma cena palavra por palavra (I-522). `anos` são as idades desta mesma história,
 * com a de agora; com outra pessoa é a primeira vez, e a linha não diz "de novo".
 */
export function linhaDeVolta(e: EstadoVida, fez: string, anos: readonly number[]): string {
  if (anos.length < 2) return `${fez}.`;
  const vezes = vezesDe(e);
  const jeitos = [`${fez}, de novo.`, `${fez}, outra vez.`, `${fez}, como aos ${anos.at(-2)}.`];
  const n = anos.length;
  return jeitos.find((t) => frasesDe(t).every((f) => !vezes.has(f))) ?? `${fez}, pela ${ORDINAL_DA_VEZ[n - 2] ?? `${n}ª`} vez.`;
}

/**
 * O remate já lido não se repete: a ação que quem joga faz todo ano perde, do fim para o começo, as frases que esta vida
 * já leu, e fica o que aconteceu ("Você sentou para conversar com Ana."). A primeira frase fica sempre, e a que diz o que
 * quem joga fez também: sem ela, sobrava só "José perguntou se estava tudo bem" (I-522).
 */
export function semRemateVelho(e: EstadoVida, texto: string): string {
  const vezes = vezesDe(e);
  const partes = texto.split(/(?<=[.!?”"])\s+/);
  const lida = (f: string): boolean => f.length >= LETRAS && !/(?<!\p{L})vocês?(?!\p{L})/iu.test(f) && (vezes.get(semNomes(f)) ?? 0) > 0;
  while (partes.length > 1 && lida(partes.at(-1)!)) partes.pop();
  return partes.join(' ');
}

/**
 * A operação da folha repetida perde a explicação que esta vida já leu ("O dinheiro não existia: o banco o criou ao
 * emprestar", quatro vezes no mesmo ano, I-505). A frase com número fica: é informação, e o número é outro.
 */
export function semExplicacaoVelha(e: EstadoVida, texto: string): string {
  const vezes = vezesDe(e);
  return texto.split(/(?<=[.!?”"])\s+(?=[\p{Lu}“"])/u).filter((f, i) => i === 0 || /\d/.test(f) || f.length < LETRAS || !vezes.has(semNomes(f))).join(' ');
}

/** Uma destas cenas aconteceu, com qualquer pessoa, há menos de tantos anos. */
export const cenaRecente = (e: EstadoVida, ids: readonly string[], anos: number): boolean => Object.entries(e.vistos).some(([k, v]) => ids.some((id) => k === id || k.startsWith(`${id}#`)) && e.idade - (v.at(-1) ?? -Infinity) < anos);

/** O mesmo assunto com a mesma pessoa espera estes anos: quem perdeu o emprego no ano passado não bate à porta de novo com outro aperto. */
export const ENTRE_CENAS_DO_TEMA = 6;
const doTema = new WeakMap<object, string[]>();

/** Junta as cenas do mesmo assunto, uma vez, ao indexar o conteúdo. */
export function agruparTemas(lista: readonly { id: string; tema?: string | undefined }[]): void {
  const por = new Map<string, string[]>();
  for (const s of lista) if (s.tema) por.set(s.tema, [...(por.get(s.tema) ?? []), s.id]);
  for (const s of lista) if (s.tema) doTema.set(s, por.get(s.tema)!.filter((id) => id !== s.id));
}

/** Outra cena do mesmo assunto, com esta pessoa, faz pouco tempo. */
export function temaRecente(e: EstadoVida, s: object, ator: string | undefined): boolean {
  if (!ator) return false;
  return (doTema.get(s) ?? []).some((id) => e.idade - (e.vistos[`${id}#${ator}`]?.at(-1) ?? -99) < ENTRE_CENAS_DO_TEMA);
}

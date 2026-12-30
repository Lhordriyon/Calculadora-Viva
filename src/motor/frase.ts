/** A maiúscula depois do ponto: "sua irmã" no começo da segunda frase vira "Sua irmã". */
export function acertarNome(s: string): string {
  return s.replace(/(^|[.!?]\s+)(\p{Ll})/gu, (_, a: string, b: string) => a + b.toUpperCase());
}

/** As cidades que pedem artigo: "no Rio de Janeiro", "da Cidade do México", "pelo Porto" (e "em Porto Alegre", sem ele). */
const RE_CIDADE = /(?<!\p{L})(em|de|por|a|para) (?:(Rio de Janeiro|Cairo|Porto)(?![ -]\p{Lu})|(Cidade d[aeo] (?=\p{Lu})))/giu;
const CONTRACAO: Readonly<Record<string, readonly [string, string]>> = { em: ['no', 'na'], de: ['do', 'da'], por: ['pelo', 'pela'], a: ['ao', 'à'], para: ['para o', 'para a'] };

/** "Apartamento novo em Rio de Janeiro" vira "no Rio de Janeiro": a preposição e o artigo da cidade, juntos (I-501). */
export function acertarCidade(s: string): string {
  if (!/Rio de Janeiro|Cairo|Porto|Cidade d/.test(s)) return s;
  return s.replace(RE_CIDADE, (tudo, prep: string, ele: string | undefined, ela: string | undefined) => {
    if (!/\p{Lu}/u.test((ele ?? ela ?? '')[0] ?? '')) return tudo;
    const nova = CONTRACAO[prep.toLowerCase()]![ele ? 0 : 1];
    return `${/^\p{Lu}/u.test(prep) ? nova[0]!.toUpperCase() + nova.slice(1) : nova} ${ele ?? ela}`;
  });
}

const DA_EMPRESA: Readonly<Record<string, readonly [string, string]>> = { em: ['no', 'na'], de: ['do', 'da'], por: ['pelo', 'pela'], a: ['ao', 'à'] };
/** "O produto de A Batista Eventos" vira "da Batista Eventos": a preposição e o artigo com que o nome da empresa vem (I-504). */
export function acertarArtigo(s: string): string {
  return s.replace(/(?<!\p{L})(em|de|por|a) ([AO]) (?=\p{Lu})/gu, (_, prep: string, artigo: string) => `${DA_EMPRESA[prep]![artigo === 'O' ? 0 : 1]} `).replace(/(?<=\p{L},? )([AO]) (?=\p{Lu})/gu, (_, artigo: string) => `${artigo.toLowerCase()} `);
}

/** Papéis que o leitor pode não lembrar pelo nome: a mãe e o pai já vêm na primeira linha da vida, e o par, na cena em que chega. */
const PAPEL_ESQUECIVEL = /^(irmao|amigo|avo|chefe|colega|rival)\d*$/;
/**
 * A primeira vez que alguém entra na vida pelo nome, o texto diz quem é: "contou para Francisco" vira "contou para seu
 * amigo Francisco" (I-511). `quem` é a pessoa com o parentesco ("seu amigo Francisco").
 */
export function dizerQuemE(texto: string, papel: string, nome: string, quem: string): string {
  if (!PAPEL_ESQUECIVEL.test(papel) || !nome || !quem.endsWith(nome) || quem === nome || texto.toLocaleLowerCase('pt-BR').includes(quem.toLocaleLowerCase('pt-BR'))) return texto;
  const i = texto.indexOf(nome);
  if (i < 0) return texto;
  const antes = texto.slice(0, i);
  // Na fala de alguém, com o artigo ou com o parentesco já dito, o nome fica como está.
  const aspas = (antes.match(/["“”]/g) ?? []).length;
  if (aspas % 2 === 1 || /(?:^|[^\p{L}])(?:o|a|do|da|no|na|ao|à|pelo|pela|dona|vó|vô|tia|tio|amig[oa]|irmã|irmão|chefe|colega|rival|avó|avô)\s$/iu.test(antes)) return texto;
  if (/\p{L}/u.test(texto[i + nome.length] ?? '')) return texto;
  const dito = antes.trim() === '' || /[.!?]["”]?\s+$/.test(antes) ? quem[0]!.toLocaleUpperCase('pt-BR') + quem.slice(1) : quem;
  return antes + dito + texto.slice(i + nome.length);
}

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

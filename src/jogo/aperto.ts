/**
 * O texto apertado. O livro de uma vida no topo repete as mesmas frases e os mesmos caminhos milhares de vezes, e o save
 * passava de 1 MB. Aqui o texto vira códigos de sequências já vistas (LZW sobre os bytes, com a largura do código
 * crescendo) escritos em 64 letras comuns, que cabem em qualquer arquivo. Nada se perde: `soltar(apertar(x)) === x`.
 */
const LETRAS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
const VALOR = new Uint8Array(128);
for (let i = 0; i < LETRAS.length; i++) VALOR[LETRAS.charCodeAt(i)] = i;
const LARGURA_INICIAL = 9;
/** Daqui em diante o dicionário para de crescer (16 milhões de sequências: um texto de dezenas de megabytes). */
const LIMITE = 1 << 24;

/**
 * O dicionário de quem já leu `antes`: as sequências que o texto anterior ensina, na ordem em que apareceram. Quem
 * aperta e quem solta montam o mesmo, e o bloco novo já começa sabendo as frases do bloco de antes.
 */
function aprender(antes: string, aoSomar?: (codigo: number, prefixo: number, byte: number) => void): { dicionario: Map<number, number>; proximo: number; largura: number } {
  const dicionario = new Map<number, number>();
  let proximo = 256;
  let largura = LARGURA_INICIAL;
  const bytes = new TextEncoder().encode(antes);
  if (bytes.length > 0) {
    let w = bytes[0]!;
    for (let i = 1; i < bytes.length && proximo < LIMITE; i++) {
      const c = bytes[i]!;
      const chave = w * 256 + c;
      const achado = dicionario.get(chave);
      if (achado !== undefined) {
        w = achado;
        continue;
      }
      aoSomar?.(proximo, w, c);
      dicionario.set(chave, proximo++);
      if (proximo > 1 << largura) largura++;
      w = c;
    }
  }
  return { dicionario, proximo, largura };
}

/** Aperta o texto. Com `antes` (um texto que quem for soltar também tem), as frases dele já valem como conhecidas. */
export function apertar(texto: string, antes = ''): string {
  const bytes = new TextEncoder().encode(texto);
  if (bytes.length === 0) return '';
  const aprendido = aprender(antes);
  const dicionario = aprendido.dicionario;
  let proximo = aprendido.proximo;
  let largura = aprendido.largura;
  let saida = new Uint8Array(Math.max(64, bytes.length >> 1));
  let fim = 0;
  let acumulado = 0;
  let bits = 0;
  const emitir = (codigo: number): void => {
    acumulado |= codigo << bits;
    bits += largura;
    // O código de 24 bits não cabe inteiro com os bits que sobraram: o que passa de 30 sai antes.
    while (bits >= 6) {
      if (fim === saida.length) {
        const maior = new Uint8Array(saida.length * 2);
        maior.set(saida);
        saida = maior;
      }
      saida[fim++] = LETRAS.charCodeAt(acumulado & 63);
      acumulado >>>= 6;
      bits -= 6;
    }
  };
  let w = bytes[0]!;
  for (let i = 1; i < bytes.length; i++) {
    const c = bytes[i]!;
    const chave = w * 256 + c;
    const achado = dicionario.get(chave);
    if (achado !== undefined) {
      w = achado;
      continue;
    }
    emitir(w);
    if (proximo < LIMITE) {
      dicionario.set(chave, proximo++);
      if (proximo > 1 << largura) largura++;
    }
    w = c;
  }
  emitir(w);
  if (bits > 0) {
    bits = 6;
    largura = 0;
    emitir(0);
  }
  return new TextDecoder().decode(saida.subarray(0, fim));
}

export function soltar(apertado: string, textoDeAntes = ''): string {
  if (apertado === '') return '';
  // Cada sequência do dicionário é a anterior mais um byte: guarda-se o código de antes e o byte, e o texto sai de trás para a frente.
  let antes = new Int32Array(1 << 12);
  let ultimo = new Uint8Array(1 << 12);
  const crescer = (ate: number): void => {
    if (ate < antes.length) return;
    let tamanho = antes.length;
    while (tamanho <= ate) tamanho *= 2;
    const a = new Int32Array(tamanho);
    a.set(antes);
    antes = a;
    const u = new Uint8Array(tamanho);
    u.set(ultimo);
    ultimo = u;
  };
  const aprendido = aprender(textoDeAntes, (codigo, prefixo, byte) => {
    crescer(codigo);
    antes[codigo] = prefixo;
    ultimo[codigo] = byte;
  });
  let saida = new Uint8Array(apertado.length * 2);
  let fim = 0;
  let pilha = new Uint8Array(256);
  let proximo = aprendido.proximo;
  let largura = aprendido.largura;
  let acumulado = 0;
  let bits = 0;
  let lido = 0;
  const ler = (): number => {
    while (bits < largura && lido < apertado.length) {
      acumulado |= VALOR[apertado.charCodeAt(lido++) & 127]! << bits;
      bits += 6;
    }
    if (bits < largura) return -1;
    const codigo = acumulado & ((1 << largura) - 1);
    acumulado >>>= largura;
    bits -= largura;
    return codigo;
  };
  /** Escreve a sequência do código na saída e devolve o primeiro byte dela. */
  const escrever = (codigo: number): number => {
    let n = 0;
    let c = codigo;
    while (c >= 256) {
      if (n === pilha.length) {
        const maior = new Uint8Array(pilha.length * 2);
        maior.set(pilha);
        pilha = maior;
      }
      pilha[n++] = ultimo[c]!;
      c = antes[c]!;
    }
    if (fim + n + 1 > saida.length) {
      const maior = new Uint8Array(Math.max(saida.length * 2, fim + n + 1));
      maior.set(saida);
      saida = maior;
    }
    saida[fim++] = c;
    while (n > 0) saida[fim++] = pilha[--n]!;
    return c;
  };
  let w = ler();
  if (w < 0 || w >= proximo) throw new Error('texto apertado inválido');
  escrever(w);
  for (;;) {
    // Quem apertou já tinha somado a sequência deste passo quando escolheu a largura do código.
    if (proximo < LIMITE && proximo + 1 > 1 << largura) largura++;
    const codigo = ler();
    if (codigo < 0) break;
    if (codigo > proximo || (codigo === proximo && proximo >= LIMITE)) throw new Error('texto apertado inválido');
    let primeiro: number;
    if (codigo < proximo) primeiro = escrever(codigo);
    else {
      // A sequência que ainda não está no dicionário é a anterior mais o primeiro byte dela mesma.
      const comeco = fim;
      primeiro = escrever(w);
      if (fim === saida.length) {
        const maior = new Uint8Array(saida.length * 2);
        maior.set(saida);
        saida = maior;
      }
      saida[fim++] = saida[comeco]!;
    }
    if (proximo < LIMITE) {
      crescer(proximo);
      antes[proximo] = w;
      ultimo[proximo] = primeiro;
      proximo++;
    }
    w = codigo;
  }
  return new TextDecoder('utf-8', { fatal: true }).decode(saida.subarray(0, fim));
}

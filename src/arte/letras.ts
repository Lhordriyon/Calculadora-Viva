import type { Quadro } from './quadro.ts';

/** O alfabeto de 3 × 5 das placas: cada letra são cinco linhas de três bits. */
const G: Record<string, string> = {
  A: '25755', B: '65656', C: '34443', D: '65556', E: '74647', F: '74644', G: '34553', H: '55755', I: '72227', J: '11152', K: '55655', L: '44447', M: '57755', N: '65555', O: '25552', P: '65644', Q: '25563', R: '65655', S: '34216', T: '72222', U: '55557', V: '55552', W: '55775', X: '55255', Y: '55222', Z: '71247',
  '0': '75557', '1': '26227', '2': '61247', '3': '61216', '4': '55711', '5': '74616', '6': '34757', '7': '71222', '8': '75757', '9': '75716', '-': '00700', '.': '00002', '!': '22202', $: '34216', '%': '51245', '+': '02720', ' ': '00000', '?': '61202', ':': '02020', '/': '11244', '&': '25257', '(': '12221', ')': '42224', '=': '07070', '#': '57575', '@': '25546', '*': '05250',
};
/** O acento vai um ponto acima da letra, e a cedilha, logo embaixo: placa sem acento parece erro de português. */
const ACENTO: Record<string, readonly (readonly [number, number])[]> = { '\u0301': [[1, -2], [2, -2]], '\u0300': [[0, -2], [1, -2]], '\u0302': [[0, -2], [1, -3], [2, -2]], '\u0303': [[0, -2], [1, -2], [2, -2]], '\u0327': [[1, 5], [0, 6]] };
export function escrever(q: Quadro, x: number, y: number, texto: string, c: number, k = 1): void {
  let i = x - 4 * k;
  for (const l of texto.toUpperCase().normalize('NFD')) {
    const sinal = ACENTO[l];
    if (sinal) { for (const [a, b] of sinal) q.ret(i + a * k, y + b * k, k, k, c); continue; }
    i += 4 * k;
    const g = G[l] ?? G[' ']!;
    if (l === '$') { q.ret(i + k, y - k, k, k, c); q.ret(i + k, y + 5 * k, k, k, c); }
    for (let j = 0; j < 5; j++) for (let b = 0; b < 3; b++) if (Number(g[j]) & (4 >> b)) q.ret(i + b * k, y + j * k, k, k, c);
  }
}
export const larguraDe = (texto: string, k = 1): number => texto.length * 4 * k - k;

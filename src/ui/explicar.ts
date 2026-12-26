/**
 * As explicações da tela: completas para quem chega, recolhidas para quem já viveu três vidas (quem volta não precisa da
 * aula de novo). A chave no menu vale mais que a conta de vidas, e fica no aparelho, como a da vibração. O que diz
 * preço, risco ou por que não dá nunca some: só some o que ensina (a classe `ensina`).
 */
const CHAVE = 'trajetoria:explicar';
const VIDAS_DE_VETERANO = 3;

export function explica(vidas: number): boolean {
  try {
    const v = globalThis.localStorage?.getItem(CHAVE);
    if (v === '1' || v === '0') return v === '1';
  } catch {
    // Sem armazenamento, vale a conta de vidas.
  }
  return vidas < VIDAS_DE_VETERANO;
}

export function ligarExplicacoes(ligadas: boolean): void {
  try {
    globalThis.localStorage?.setItem(CHAVE, ligadas ? '1' : '0');
  } catch {
    // Sem armazenamento, a escolha vale só até fechar.
  }
  aplicarExplicacoes(ligadas);
}

export function aplicarExplicacoes(ligadas: boolean): void {
  document.documentElement.classList.toggle('sem-aula', !ligadas);
}

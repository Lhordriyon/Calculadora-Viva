/** A maiúscula depois do ponto: "sua irmã" no começo da segunda frase vira "Sua irmã". */
export function acertarNome(s: string): string {
  return s.replace(/(^|[.!?]\s+)(\p{Ll})/gu, (_, a: string, b: string) => a + b.toUpperCase());
}

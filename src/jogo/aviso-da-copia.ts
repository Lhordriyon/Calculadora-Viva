/**
 * O pedido para guardar uma cópia da partida antes da troca da chave que assina o app (I-204). Só no app Android, só com
 * uma vida em andamento, e volta uma vez por semana até a cópia ser guardada. Fica numa chave à parte do save. Sai do
 * jogo depois da troca.
 */
export const CHAVE_DO_AVISO = 'trajetoria:guardar-copia';
const SEMANA = 7 * 24 * 60 * 60 * 1000;

export function pedirACopia(noApp: boolean, temVida: boolean, agora = Date.now()): boolean {
  if (!noApp || !temVida) return false;
  try {
    const guardado = globalThis.localStorage?.getItem(CHAVE_DO_AVISO) ?? null;
    if (guardado === 'feito') return false;
    const visto = Number(guardado ?? 0);
    return !(visto > 0 && agora >= visto && agora - visto < SEMANA);
  } catch {
    // Sem onde lembrar, o pedido voltaria a cada abertura: melhor não pedir.
    return false;
  }
}

export function respostaAoPedido(feito: boolean, agora = Date.now()): void {
  try {
    globalThis.localStorage?.setItem(CHAVE_DO_AVISO, feito ? 'feito' : String(agora));
  } catch {
    // Armazenamento cheio: o pedido volta na próxima abertura.
  }
}

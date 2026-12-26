/**
 * O save sai do aparelho como arquivo de texto: guardado na pasta escolhida (no app), compartilhado ou baixado. Usado pelo menu
 * e pelas telas de erro (o save é o que quem joga manda quando algo dá errado). Devolve a frase para mostrar, ou null
 * se quem joga cancelou o compartilhamento.
 */
import { baixar } from './cartaoImagem.ts';
import { NO_APP } from './formato.ts';

/** A resposta de quando o app não conseguiu gravar: ninguém pode achar que tem uma cópia que não existe. */
export const NAO_GUARDOU = 'Não deu para guardar o arquivo. Nada foi salvo fora do jogo. Tente de novo, em outra pasta.';

/** A ponte do Capacitor com o lado nativo (ArquivoPlugin.java); só existe dentro do app. */
interface PonteDoApp {
  Capacitor?: { nativePromise?: (plugin: string, metodo: string, dados: object) => Promise<{ guardado?: boolean }> };
}

export async function exportarSave(texto: string): Promise<string | null> {
  return exportarTexto(texto, { prefixo: 'trajetoria-save', titulo: 'Trajetória: save', oQue: 'Save', volta: 'Para trazer de volta, use “Importar um save”.' });
}

/** O mesmo caminho para outro arquivo de texto (a observação do jeito de jogar). */
export async function exportarTexto(texto: string, a: { prefixo: string; titulo: string; oQue: string; volta: string }): Promise<string | null> {
  const nome = `${a.prefixo}-${new Date().toISOString().slice(0, 10)}.txt`;
  const volta = a.volta;
  if (NO_APP) {
    // No app, a WebView não baixa nem compartilha arquivos, e a área de transferência não aguenta um save grande.
    const pedir = (globalThis as PonteDoApp).Capacitor?.nativePromise;
    if (!pedir) return NAO_GUARDOU;
    try {
      const r = await pedir('Arquivo', 'guardar', { nome, texto });
      return r.guardado ? `${a.oQue} guardado no arquivo ${nome}. ${volta}`.trim() : null;
    } catch {
      return NAO_GUARDOU;
    }
  }
  try {
    const doc = new File([texto], nome, { type: 'text/plain' });
    if (typeof navigator.share === 'function' && navigator.canShare?.({ files: [doc] })) {
      await navigator.share({ files: [doc], title: a.titulo });
      return `${a.oQue} enviado. ${volta}`.trim();
    }
  } catch (e) {
    if ((e as Error).name === 'AbortError') return null;
  }
  baixar(new Blob([texto], { type: 'text/plain' }), nome);
  return `${a.oQue} baixado (${nome}). ${volta}`.trim();
}

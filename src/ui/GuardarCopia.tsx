import { useState } from 'preact/hooks';
import { respostaAoPedido } from '../jogo/aviso-da-copia.ts';
import { exportarSave, NAO_GUARDOU } from './exportar.ts';
import { Folha } from './Folha.tsx';

/** O pedido para guardar uma cópia antes da troca da chave do app (jogo/aviso-da-copia.ts diz quando). */
export function GuardarCopia({ texto, aoFechar }: { texto: () => string; aoFechar: () => void }) {
  const [frase, setFrase] = useState('');
  const feito = frase !== '' && frase !== NAO_GUARDOU;
  function fechar(): void {
    if (!feito) respostaAoPedido(false);
    aoFechar();
  }
  async function guardar(): Promise<void> {
    const f = await exportarSave(texto());
    if (!f) return;
    if (f !== NAO_GUARDOU) respostaAoPedido(true);
    setFrase(f);
  }
  return (
    <Folha id="titulo-copia" titulo="Guarde uma cópia da partida" aoFechar={fechar}>
      <p class="meta">Uma das próximas atualizações troca a chave que protege o app contra versões falsas. A sua partida deve continuar igual. Por garantia, guarde uma cópia agora.</p>
      <p class="meta">Atualize sempre por cima, sem desinstalar o jogo: desinstalar apaga a partida.</p>
      <div class="acoes">
        <button class="botao" type="button" autoFocus onClick={() => (feito ? fechar() : void guardar())}>
          {feito ? 'Continuar jogando' : 'Guardar a cópia'}
        </button>
        {!feito && (
          <button class="botao secundario" type="button" onClick={fechar}>
            Agora não
          </button>
        )}
      </div>
      {frase && (
        <p class="aviso" role="status">
          {frase}
        </p>
      )}
    </Folha>
  );
}

import type { Conteudo } from '../motor/conteudo.ts';
import type { EstadoVida } from '../motor/tipos.ts';
import { Folha } from './Folha.tsx';

export function Mapa({ aoFechar }: { vida: EstadoVida; conteudo: Conteudo; aoFechar: () => void }) {
  return (
    <Folha id="titulo-mapa" titulo="Mapa" aoFechar={aoFechar}>
      <p class="meta">…</p>
    </Folha>
  );
}

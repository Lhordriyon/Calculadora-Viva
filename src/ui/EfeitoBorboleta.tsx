import { useMemo, useState } from 'preact/hooks';
import { conteudo } from '../conteudo.ts';
import { capitalizar } from '../motor/texto.ts';
import type { Entrada } from '../motor/tipos.ts';
import { efeitosBorboleta } from '../motor/virada.ts';
import { anos } from './formato.ts';

function Cena({ h }: { h: Entrada }) {
  const quem = h.escolha ? 'Sua escolha' : h.causa === 'acao' ? 'Sua ação' : 'O mundo';
  const titulo = <><b>{anos(h.idade)} · {quem}</b>{capitalizar(h.escolha?.resumo ?? h.resumo!)}</>;
  if (!h.texto) return <li>{titulo}</li>;
  return (
    <li>
      <details>
        <summary>{titulo}</summary>
        <p>{h.texto}</p>
        {h.escolha && <p>→ {h.escolha.texto}</p>}
        {h.resultado && <p>{h.resultado}</p>}
      </details>
    </li>
  );
}

/** Só lê o livro quando o menu ou o cartão está aberto. Rever não refaz o sorteio. */
export function EfeitoBorboleta({ historico }: { historico: readonly Entrada[] }) {
  const caminhos = useMemo(() => efeitosBorboleta(historico, conteudo), [historico]);
  const [indice, selecionar] = useState(0);
  const cenas = caminhos[indice];
  if (!cenas) return null;
  return (
    <details class="borboleta">
      <summary>Efeito borboleta</summary>
      {caminhos.length > 1 && (
        <button class="botao secundario" type="button" onClick={() => selecionar((indice + 1) % caminhos.length)}>
          Ver outra história
        </button>
      )}
      <div aria-live="polite">
        <p class="meta">
          {caminhos.length > 1 && `História ${indice + 1} de ${caminhos.length} · `}
          {anos(cenas.at(-1)!.idade - cenas[0]!.idade)} entre o começo e o desfecho
        </p>
        <ol>
          {cenas.map((h) => <Cena key={h.id} h={h} />)}
        </ol>
      </div>
    </details>
  );
}

import type { Retorno } from '../motor/tipos.ts';

/** A porta aberta (retorno.ts): nascer antes de um dia que a vida anterior nunca entendeu. */
export function Retornos({ vidas, aoVoltar }: { vidas: readonly Retorno[]; aoVoltar: (r: Retorno) => void }) {
  if (vidas.length === 0) return null;
  return (
    <fieldset class="grupo">
      <legend>A porta ficou aberta</legend>
      <p class="meta">Alguém passou por esta vida e não deixou o nome. Você pode nascer de novo antes daquele dia.</p>
      {vidas.map((r) => (
        <button class="opcao" type="button" key={`${r.cena}-${r.ano}-${r.nome}`} onClick={() => aoVoltar(r)}>
          Nascer em {r.nasce}, em {r.cidade}
          <small>
            Em {r.ano}, alguém {r.feito} {r.nome}. Ninguém soube quem.
          </small>
        </button>
      ))}
    </fieldset>
  );
}

/** Quem cuida dos bens e dos investimentos de quem joga (gestora.ts): abrir, escolher a empresa e dar a ordem. */
import { motivoParaNaoOperar, type Operacao } from '../motor/carteira.ts';
import type { Conteudo } from '../motor/conteudo.ts';
import { liquidoDe } from '../motor/empresa.ts';
import { gestoraDe, honorarioDaGestora, O_QUE_A_GESTORA_FAZ, ORDENS_DA_GESTORA, podemGerir, type OrdemDaGestora } from '../motor/gestora.ts';
import { CAPITAL_MINIMO_EMPRESA } from '../motor/regras.ts';
import { formatarDinheiro as reais } from '../motor/texto.ts';
import type { EstadoVida } from '../motor/tipos.ts';

export function Gestora({ vida, conteudo, aoOperar }: { vida: EstadoVida; conteudo: Conteudo; aoOperar: (op: Operacao) => void }) {
  if (vida.idade < 18) return null;
  const x = gestoraDe(vida);
  const ano = vida.historico.findLast((h) => h.ref === 'gestora:ano');
  if (x) {
    const honorario = honorarioDaGestora(vida, conteudo);
    const ordem = x.t['gestao'] as OrdemDaGestora;
    return (
      <fieldset class="grupo">
        <legend>Quem cuida do patrimônio</legend>
        <p class="nota">
          <b>{x.nome}</b> {honorario >= 1 ? `cobra ${reais(honorario)} por ano, e esse dinheiro entra no caixa dela.` : 'ainda não cobra nada: cobra uma parte do que estiver investido e alugado.'}
        </p>
        <div class="escolhas-origem" role="group" aria-label="A ordem para a gestora">
          {(Object.keys(ORDENS_DA_GESTORA) as OrdemDaGestora[]).map((k) => (
            <button type="button" class="chip-origem" key={k} aria-pressed={k === ordem} onClick={() => k !== ordem && aoOperar({ tipo: 'gestora', acao: 'ordem', empresa: x.id, ordem: k })}>
              {ORDENS_DA_GESTORA[k]}
            </button>
          ))}
        </div>
        <p class="nota">{O_QUE_A_GESTORA_FAZ[ordem]} Ela não vende nada sem você mandar.</p>
        {ano && <p class="nota explica">Em {ano.ano}: {ano.texto}</p>}
      </fieldset>
    );
  }
  const prontas = podemGerir(vida);
  const valor = Math.min(1e7, Math.max(CAPITAL_MINIMO_EMPRESA, Math.round((liquidoDe(vida) * 0.05) / 1000) * 1000));
  const abrir: Operacao = { tipo: 'gestora', acao: 'abrir', valor };
  const motivo = motivoParaNaoOperar(vida, conteudo, abrir);
  return (
    <fieldset class="grupo">
      <legend>Quem cuida do patrimônio</legend>
      <p class="nota">Uma gestora sua cuida dos bens e dos investimentos todo ano. {O_QUE_A_GESTORA_FAZ.cuidar}</p>
      {prontas.map((y) => (
        <button type="button" class="botao secundario" key={y.id} onClick={() => aoOperar({ tipo: 'gestora', acao: 'ordem', empresa: y.id, ordem: 'cuidar' })}>
          Entregar a {y.nome}
        </button>
      ))}
      <button type="button" class="botao secundario" aria-disabled={motivo !== null} onClick={() => aoOperar(abrir)}>
        Abrir uma gestora com {reais(valor)}
      </button>
      {motivo && <p class="nota">Agora não: {motivo}.</p>}
    </fieldset>
  );
}

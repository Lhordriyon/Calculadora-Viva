/** As peças que as frentes (I-214 a I-224) usam na tela: o botão que diz por que não dá, a escolha entre poucas opções e o próximo passo. */
import type { ComponentChildren } from 'preact';
import { motivoParaNaoOperar, type Operacao } from '../motor/carteira.ts';
import type { Conteudo } from '../motor/conteudo.ts';
import type { EscolhaDeFrente } from '../motor/frente-operar.ts';
import { proximosPassos, type Proximo } from '../motor/proximos.ts';
import type { EstadoVida } from '../motor/tipos.ts';

export interface PropsDaFrente {
  vida: EstadoVida;
  conteudo: Conteudo;
  aoOperar: (op: Operacao | Operacao[]) => void;
}

export function Fazer({ vida, conteudo, aoOperar, op, children, secundario = false }: PropsDaFrente & { op: EscolhaDeFrente; children: ComponentChildren; secundario?: boolean }) {
  const ordem: Operacao = { tipo: 'frente', ...op };
  const motivo = motivoParaNaoOperar(vida, conteudo, ordem);
  return (
    <div class="fazer">
      <button type="button" class={secundario ? 'botao secundario' : 'botao'} aria-disabled={motivo !== null} onClick={() => aoOperar(ordem)}>
        {children}
      </button>
      {motivo && <p class="nota">Agora não: {motivo}.</p>}
    </div>
  );
}

/** Uma escolha entre poucas opções: a de agora fica marcada, e a frase embaixo diz o que ela faz. */
export function Escolha<T extends string | number>({
  titulo,
  opcoes,
  atual,
  op,
  frase,
  ...p
}: PropsDaFrente & { titulo: string; opcoes: readonly { valor: T; nome: string }[]; atual: T; op: (v: T) => EscolhaDeFrente; frase?: string }) {
  return (
    <div class="escolha-unica">
      <h4>{titulo}</h4>
      <div class="escolhas-origem" role="group" aria-label={titulo}>
        {opcoes.map((o) => {
          const ordem: Operacao = { tipo: 'frente', ...op(o.valor) };
          return (
            <button type="button" class="chip-origem" key={o.valor} aria-pressed={o.valor === atual} aria-disabled={o.valor !== atual && motivoParaNaoOperar(p.vida, p.conteudo, ordem) !== null} onClick={() => o.valor !== atual && p.aoOperar(ordem)}>
              {o.nome}
            </button>
          );
        })}
      </div>
      {frase && <p class="nota">{frase}</p>}
    </div>
  );
}

/** O que dá para fazer agora, com o porquê: um toque faz, ou leva ao lugar. */
export function ProximosPassos({ vida, conteudo, aoOperar, abas, quantos = 3, aoIr }: PropsDaFrente & { abas?: Proximo['aba'][]; quantos?: number; aoIr?: (aba: Proximo['aba']) => void }) {
  if (!vida.vivo || vida.pendente) return null;
  const lista = proximosPassos(vida, conteudo, 9).filter((x) => (!abas || abas.includes(x.aba)) && (x.op || aoIr)).slice(0, quantos);
  if (lista.length === 0) return null;
  return (
    <section class="proximos" aria-label="O que dá para fazer agora">
      <h3>Dá para fazer agora</h3>
      {lista.map((x) => (
        <article key={x.id}>
          <b>{x.titulo}</b>
          <p>{x.porque}</p>
          <div class="escolhas-origem">
            {x.op && (
              <button type="button" class="chip-origem forte" onClick={() => aoOperar({ tipo: 'frente', ...x.op! })}>
                Fazer
              </button>
            )}
            {aoIr && (
              <button type="button" class="chip-origem" onClick={() => aoIr(x.aba)}>
                Ver os detalhes
              </button>
            )}
          </div>
        </article>
      ))}
    </section>
  );
}

/** O quanto de um caminho já foi andado, em passos. */
export function Passos({ feitos, total, rotulo }: { feitos: number; total: number; rotulo: string }) {
  return (
    <div class="passos" role="img" aria-label={`${rotulo}: ${feitos} de ${total}`}>
      {Array.from({ length: total }, (_, i) => (
        <span key={i} class={i < feitos ? 'feito' : ''} />
      ))}
    </div>
  );
}

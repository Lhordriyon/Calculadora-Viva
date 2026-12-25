import { useState } from 'preact/hooks';
import { motivoParaNaoOperar, type Operacao } from '../motor/carteira.ts';
import type { Conteudo } from '../motor/conteudo.ts';
import { FAMILIAS, type Familia } from '../motor/fronteiras.ts';
import type { EstadoVida } from '../motor/tipos.ts';
import { Fazer } from './Horizontes.tsx';

/** Combinar um filho: por qual caminho e para quando. A resposta depende do par e da vida. */
export function PlanejarFamilia(props: { vida: EstadoVida; conteudo: Conteudo; aoOperar: (op: Operacao) => void }) {
  const e = props.vida;
  const [anos, prazo] = useState(2);
  const eu = e.entidades['eu']!;
  const atual = eu.t['via_h'] as Familia;
  if (!e.vivo || e.idade < 18) return null;
  const vias = (Object.keys(FAMILIAS) as Familia[]).filter(via => !motivoParaNaoOperar(e, props.conteudo, { tipo: 'horizonte', acao: 'familia', via, anos: 5 }));
  if (!atual && !vias.length) return null;
  return <details class="hz-bloco hz">
    <summary>{atual ? `${FAMILIAS[atual]}, para ${eu.n['ano_familia']}` : 'Planejar um filho'}</summary>
    {atual ? <Fazer {...props} op={{ acao: 'familia', via: '', anos: 0 }} texto="Mudar de ideia" /> : <>
      <p>Um filho custa uns R$ 12 mil por ano. Pode não acontecer na hora combinada, e quem participa também precisa querer.</p>
      <div class="v-abas" role="group" aria-label="Daqui a quantos anos">{[1, 2, 3, 5].map(v =>
        <button type="button" key={v} aria-pressed={v === anos} onClick={() => prazo(v)}>{v === 1 ? 'Já' : `Em ${v} anos`}</button>)}</div>
      {vias.map(via => <Fazer key={via} {...props} op={{ acao: 'familia', via, anos }} texto={FAMILIAS[via]} />)}
    </>}
  </details>;
}

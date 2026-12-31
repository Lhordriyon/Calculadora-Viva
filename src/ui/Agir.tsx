import { useMemo, useState } from 'preact/hooks';
import { passosDe, rumoFechado, RUMOS, type Passo, type Rumo } from '../motor/caminhos.ts';
import type { Operacao } from '../motor/carteira.ts';
import type { Conteudo } from '../motor/conteudo.ts';
import type { EstadoVida } from '../motor/tipos.ts';
import { Folha } from './Folha.tsx';
import { Icone, type NomeIcone } from './Icones.tsx';

interface Props {
  vida: EstadoVida;
  conteudo: Conteudo;
  aoOperar: (op: Operacao) => void;
  /** A folha com a lista inteira (todas as cidades, os países e as profissões). */
  aoVerTudo: () => void;
  aoFechar: () => void;
}

const ICONE: Record<Rumo, NomeIcone> = { cidade: 'sair', pais: 'estavel', trabalho: 'trabalhar', faculdade: 'estudar' };

/** O nome de cada rumo e onde você está nele. */
function rotulo(vida: EstadoVida, r: Rumo): [string, string] {
  const eu = vida.entidades['eu']!;
  const lugar = vida.entidades['lugar'];
  if (r === 'cidade') return ['Mudar de cidade', `hoje, ${lugar?.nome ?? ''}`];
  if (r === 'pais') return ['Mudar de país', lugar?.q['exterior'] ? `hoje, ${lugar.t['uf']}` : 'hoje, Brasil'];
  if (r === 'trabalho') return ['Trocar de trabalho', eu.t['ocupacao'] ? `hoje, ${eu.t['ocupacao']}` : (eu.n['renda'] ?? 0) > 0 ? 'hoje, bicos' : 'hoje, sem trabalho'];
  return eu.q['cursando'] ? ['Largar a faculdade', 'hoje, na faculdade'] : ['Entrar na faculdade', eu.q['formado'] ? 'você já tem diploma' : 'hoje, sem diploma'];
}

function Linhas({ titulo, linhas }: { titulo: string; linhas: string[] }) {
  if (linhas.length === 0) return null;
  return (
    <div class="custo">
      <dt>{titulo}</dt>
      <dd>
        {linhas.map((x) => (
          <p key={x}>{x}</p>
        ))}
      </dd>
    </div>
  );
}

/** O menu Agir: o que você começa, com o preço à vista antes de confirmar. */
export function Agir({ vida, conteudo, aoOperar, aoVerTudo, aoFechar }: Props) {
  const [rumo, setRumo] = useState<Rumo | null>(null);
  const [escolhido, setEscolhido] = useState<string | null>(null);
  const passos = useMemo(() => Object.fromEntries(RUMOS.map((r) => [r, passosDe(vida, conteudo, r)])) as Record<Rumo, Passo[]>, [vida]);
  const p = rumo && passos[rumo].find((x) => x.id === escolhido);
  const voltar = () => (escolhido ? setEscolhido(null) : setRumo(null));
  return (
    <Folha id="titulo-agir" titulo={p ? p.titulo : rumo ? rotulo(vida, rumo)[0] : 'Agir'} classe="agir" aoFechar={aoFechar}>
      {!rumo && (
        <>
          <p class="nota">Aqui é você que começa. Nada acontece antes de ver o preço e confirmar.</p>
          <div class="rumos">
            {RUMOS.map((r) => {
              const [nome, hoje] = rotulo(vida, r);
              const fechado = rumoFechado(vida, passos[r], r);
              return (
                <button key={r} type="button" class="rumo" aria-disabled={fechado !== null && passos[r].length === 0} onClick={() => passos[r].length > 0 && setRumo(r)}>
                  <Icone nome={ICONE[r]} tamanho={22} classe="ico" />
                  <span>
                    <b>{nome}</b>
                    <small>{fechado ? `Agora não: ${fechado}` : hoje}</small>
                  </span>
                </button>
              );
            })}
          </div>
        </>
      )}
      {rumo && !p && (
        <>
          <div class="rumos">
            {passos[rumo].map((x) => (
              <button key={x.id} type="button" class={`rumo${x.motivo ? ' fechado' : ''}`} onClick={() => setEscolhido(x.id)}>
                <span>
                  <b>{x.titulo}</b>
                  <small>{x.motivo ? `Agora não: ${x.motivo}` : x.linha}</small>
                </span>
              </button>
            ))}
          </div>
          {rumo !== 'faculdade' && (
            <button type="button" class="botao secundario" onClick={aoVerTudo}>
              {rumo === 'cidade' ? 'Ver todas as cidades' : rumo === 'pais' ? 'Ver todos os países' : 'Ver todas as profissões'}
            </button>
          )}
        </>
      )}
      {p && (
        <>
          <dl class="custos">
            <Linhas titulo="Dinheiro" linhas={p.dinheiro} />
            <Linhas titulo="Tempo" linhas={p.tempo} />
            <Linhas titulo="Pessoas" linhas={p.gente} />
            <Linhas titulo="Chance" linhas={p.chance ? [p.chance] : []} />
          </dl>
          {p.motivo && <p class="nota">Agora não: {p.motivo}.</p>}
          <button type="button" class="botao" aria-disabled={p.motivo !== null} onClick={() => p.motivo === null && aoOperar(p.op)}>
            {p.chance ? 'Tentar' : 'Confirmar'}
          </button>
        </>
      )}
      {rumo && (
        <button type="button" class="botao secundario" onClick={voltar}>
          Voltar
        </button>
      )}
    </Folha>
  );
}

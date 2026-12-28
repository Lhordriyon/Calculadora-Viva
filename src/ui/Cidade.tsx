import { useState } from 'preact/hooks';
import { motivoParaNaoOperar, type Operacao } from '../motor/carteira.ts';
import type { Conteudo } from '../motor/conteudo.ts';
import { previaDaMudanca, type PreviaDaMudanca } from '../motor/mudanca.ts';
import { cidadesPorRegiao } from '../motor/origem.ts';
import { formatarDinheiro } from '../motor/texto.ts';
import type { EstadoVida } from '../motor/tipos.ts';

const REGIAO: Record<string, string> = { norte: 'Norte', nordeste: 'Nordeste', centro_oeste: 'Centro-Oeste', sudeste: 'Sudeste', sul: 'Sul' };
const porMes = (anual: number): string => `${formatarDinheiro(anual / 12)}/mês`;
const pct = (p: number): string => `${Math.round(p * 100)}%`;

/** "Ana, Rui e mais 2". */
function nomes(vida: EstadoVida, ids: string[]): string {
  const lista = ids.map((id) => vida.entidades[id]?.nome ?? '').filter(Boolean);
  if (lista.length <= 3) return lista.length < 2 ? lista.join('') : `${lista.slice(0, -1).join(', ')} e ${lista.at(-1)}`;
  return `${lista.slice(0, 2).join(', ')} e mais ${lista.length - 2}`;
}

/** O que acontece com o trabalho, em uma frase. */
function oTrabalho(p: PreviaDaMudanca): string {
  if (p.trabalho === 'fixo') return 'A sua renda não muda com a cidade.';
  if (p.trabalho === 'nenhum') return '';
  if (p.trabalho === 'desempregado') return `Você tem ${pct(p.chance)} de chance de achar trabalho lá, por uns ${porMes(p.rendaLa)}.`;
  return `Você tem ${pct(p.chance)} de chance de achar trabalho na sua área, por ${porMes(p.rendaLa)}. Se não der, recomeça por ${porMes(p.rendaRecomeco)}.`;
}

/** Onde você mora, e como seria morar em outra cidade: a despesa, o salário, a chance de emprego e quem fica longe. */
export function Cidade({ vida, conteudo, aoOperar }: { vida: EstadoVida; conteudo: Conteudo; aoOperar: (op: Operacao | Operacao[]) => void }) {
  const lugar = vida.entidades['lugar'];
  const eu = vida.entidades['eu']!;
  const [cidade, setCidade] = useState('');
  if (!lugar || vida.idade < 18) return null;
  const natal = eu.q['longe_da_terra'] ? eu.t['cidade_natal'] : undefined;
  const p = cidade ? previaDaMudanca(vida, conteudo, cidade) : null;
  const op: Operacao = { tipo: 'mudar_cidade', cidade };
  const motivo = p ? motivoParaNaoOperar(vida, conteudo, op) : null;
  const par = vida.entidades['amor'];
  const comPar = par && par.vivo !== false && (eu.q['namoro'] || eu.q['casado']) ? par.nome : '';
  const trabalho = p ? oTrabalho(p) : '';
  return (
    <fieldset class="grupo">
      <legend>Onde você mora</legend>
      <p class="nota">
        {lugar.nome}, {lugar.t['uf']}. De cada cem pessoas que procuram trabalho aqui, {Math.round((lugar.n['desemprego'] ?? 0) * 100)} não acham.
        {natal ? ` Você é de ${natal}.` : ''}
      </p>
      <label>
        <span class="nota">Mudar para</span>
        <select class="campo" value={cidade} onChange={(ev) => setCidade((ev.target as HTMLSelectElement).value)}>
          <option value="">Escolha a cidade</option>
          {natal && <option value={natal}>{natal}, a sua terra</option>}
          {cidadesPorRegiao(conteudo).map((g) => (
            <optgroup key={g.regiao} label={REGIAO[g.regiao] ?? g.regiao}>
              {g.cidades
                .filter((x) => x.nome !== lugar.nome && x.nome !== natal)
                .map((x) => (
                  <option key={x.nome} value={x.nome}>
                    {x.nome}, {x.uf}
                  </option>
                ))}
            </optgroup>
          ))}
        </select>
      </label>
      {p && (
        <div class="confirmar">
          <p>
            <b>
              {p.cidade}, {p.uf}
            </b>
            : viver lá custa {porMes(p.despesaLa)} ({p.despesaHoje >= 1 ? `hoje, ${porMes(p.despesaHoje)}` : 'a sua primeira casa'}). A mudança custa {formatarDinheiro(p.preco)}.
          </p>
          {trabalho && <p>{trabalho}</p>}
          {(p.ficam.length > 0 || p.voltam.length > 0) && (
            <p>
              {p.voltam.length > 0 ? `Você volta a morar perto de ${nomes(vida, p.voltam)}. ` : ''}
              {p.ficam.length > 0 ? `Passa a morar longe de ${nomes(vida, p.ficam)}.` : ''}
            </p>
          )}
          {comPar && <p>{comPar} decide se vai com você. Se não quiser, a mudança não acontece.</p>}
          {motivo && <p class="nota">Agora não: {motivo}.</p>}
          <div class="escolhas-origem">
            <button type="button" class="botao" disabled={motivo !== null} onClick={() => aoOperar(op)}>
              Mudar para {p.cidade}
            </button>
            <button type="button" class="botao secundario" onClick={() => setCidade('')}>
              Ficar aqui
            </button>
          </div>
        </div>
      )}
    </fieldset>
  );
}

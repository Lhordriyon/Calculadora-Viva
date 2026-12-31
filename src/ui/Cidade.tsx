import { useState } from 'preact/hooks';
import { motivoParaNaoOperar, type Operacao } from '../motor/carteira.ts';
import type { Conteudo } from '../motor/conteudo.ts';
import type { DefNacao } from '../motor/esquema.ts';
import { cidadesDaNacao, moraFora, nacaoOndeMora } from '../motor/fora.ts';
import { acertarCidade } from '../motor/frase.ts';
import { daNacao } from '../motor/nacoes.ts';
import { previaDaMudanca, type PreviaDaMudanca } from '../motor/mudanca.ts';
import { cidadesPorRegiao } from '../motor/origem.ts';
import { capitalizar, formatarDinheiro } from '../motor/texto.ts';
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
  if (p.pais && p.visto && p.trabalho === 'procura') return `Trabalhar na sua área: ${pct(p.chance)} de chance, por ${porMes(p.rendaLa)}. Se não der, você recomeça por baixo, com ${porMes(p.rendaRecomeco)}.`;
  if (p.trabalho === 'fixo') return p.pais ? 'A sua renda continua a mesma, em reais.' : 'A sua renda não muda com a cidade.';
  if (p.trabalho === 'nenhum') return '';
  if (p.trabalho === 'desempregado') return `Você tem ${pct(p.chance)} de chance de achar trabalho lá, por uns ${porMes(p.rendaLa)}.`;
  return `Você tem ${pct(p.chance)} de chance de achar trabalho na sua área, por ${porMes(p.rendaLa)}. Se não der, recomeça por ${porMes(p.rendaRecomeco)}.`;
}

/** As cidades de um país de fora, com o que cada uma custa diante da principal. */
function CidadesDeLa({ d, atual }: { d: DefNacao; atual: string }) {
  return (
    <>
      {cidadesDaNacao(d)
        .filter((x) => x.nome !== atual)
        .map((x) => (
          <option key={x.nome} value={x.nome}>
            {x.nome}
            {x.custo > 1.02 ? ', mais cara' : x.custo < 0.98 ? ', mais barata' : ''}
          </option>
        ))}
    </>
  );
}

/** Os países, por região; primeiro, os que têm uma comunidade brasileira. */
function Paises({ conteudo, atual }: { conteudo: Conteudo; atual: string | undefined }) {
  const { nacoes, regioes } = conteudo.frentes;
  const linha = (d: (typeof nacoes)[number]) => (
    <option key={d.id} value={d.id}>
      {d.nome}
    </option>
  );
  const ordem = (lista: typeof nacoes) => lista.filter((d) => d.id !== atual).sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
  return (
    <>
      <optgroup label="Onde há mais brasileiros">{ordem(nacoes.filter((d) => d.brasileiros)).map(linha)}</optgroup>
      {regioes.map((r) => (
        <optgroup key={r.id} label={r.nome}>
          {ordem(nacoes.filter((d) => d.regiao === r.id && !d.brasileiros)).map(linha)}
        </optgroup>
      ))}
    </>
  );
}

/** Onde você mora, e como seria morar em outra cidade: a despesa, o salário, a chance de emprego e quem fica longe. */
export function Cidade({ vida, conteudo, aoOperar }: { vida: EstadoVida; conteudo: Conteudo; aoOperar: (op: Operacao | Operacao[]) => void }) {
  const lugar = vida.entidades['lugar'];
  const eu = vida.entidades['eu']!;
  const [cidade, setCidade] = useState('');
  // Quem mora fora procura primeiro no país onde está.
  const la = nacaoOndeMora(vida, conteudo);
  const [ondeBusca, setOndeBusca] = useState<'aqui' | 'brasil' | 'fora'>(la ? 'aqui' : 'brasil');
  const [pais, setPais] = useState('');
  if (!lugar || vida.idade < 18) return null;
  const fora = moraFora(vida);
  const destino = ondeBusca === 'aqui' ? la : conteudo.frentes.nacoes.find((d) => d.id === pais);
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
        {lugar.nome}, {lugar.t['uf']}. {fora ? 'As contas daqui aparecem em reais. ' : ''}De cada cem pessoas que procuram trabalho aqui, {Math.round((lugar.n['desemprego'] ?? 0) * 100)} não acham.
        {natal ? ` Você é de ${natal}.` : ''}
      </p>
      <div class="escolhas-origem" role="group" aria-label="Onde procurar">
        {(la ? (['aqui', 'fora', 'brasil'] as const) : (['brasil', 'fora'] as const)).map((k) => (
          <button key={k} type="button" class="chip-origem" aria-pressed={ondeBusca === k} onClick={() => (setOndeBusca(k), setPais(''), setCidade(''))}>
            {k === 'aqui' ? capitalizar(daNacao(la!, 'na')) : k === 'brasil' ? (fora ? 'Voltar ao Brasil' : 'No Brasil') : fora ? 'Outro país' : 'Em outro país'}
          </button>
        ))}
      </div>
      {ondeBusca === 'fora' && (
        <label>
          <span class="nota">Morar em</span>
          <select
            class="campo"
            value={pais}
            onChange={(ev) => {
              const d = conteudo.frentes.nacoes.find((x) => x.id === (ev.target as HTMLSelectElement).value);
              setPais(d?.id ?? '');
              setCidade(d?.cidade ?? '');
            }}
          >
            <option value="">Escolha o país</option>
            <Paises conteudo={conteudo} atual={la?.id} />
          </select>
        </label>
      )}
      {ondeBusca === 'aqui' && la && !la.cidades && <p class="nota">Não há outra cidade para onde se mudar {daNacao(la, 'na')}.</p>}
      {(ondeBusca === 'brasil' || destino?.cidades) && (
      <label>
        <span class="nota">{ondeBusca === 'fora' ? 'Em que cidade' : 'Mudar para'}</span>
        <select class="campo" value={cidade} onChange={(ev) => setCidade((ev.target as HTMLSelectElement).value)}>
          {ondeBusca !== 'fora' && <option value="">Escolha a cidade</option>}
          {ondeBusca !== 'brasil' && destino && <CidadesDeLa d={destino} atual={lugar.nome} />}
          {ondeBusca === 'brasil' && natal && <option value={natal}>{natal}, a sua terra</option>}
          {ondeBusca === 'brasil' && cidadesPorRegiao(conteudo).map((g) => (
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
      )}
      {p && (
        <div class="confirmar">
          <p>
            <b>
              {p.cidade}, {p.uf}
            </b>
            : viver lá custa {porMes(p.despesaLa)} ({p.despesaHoje >= 1 ? `hoje, ${porMes(p.despesaHoje)}` : 'a sua primeira casa'}). A mudança custa {formatarDinheiro(p.preco)}.
          </p>
          {p.pais && p.visto && (
            <p>
              {p.visto.chance >= 1
                ? `Você entra sem pedir visto: ${p.visto.porque}.`
                : `O visto custa ${formatarDinheiro(p.precoDoVisto)} e tem ${pct(p.visto.chance)} de chance de sair: ${p.visto.porque}. Se negarem, a taxa não volta.`}
            </p>
          )}
          {trabalho && <p>{trabalho}</p>}
          {p.pais && !fora && <p>O dinheiro que você tem fica no Brasil. A relação com quem fica esfria mais rápido.{eu.q['servidor'] ? ' Você deixa o concurso.' : ''}</p>}
          {p.vao.length > (comPar ? 1 : 0) && <p>Vão junto: {nomes(vida, p.vao.filter((id) => id !== 'amor'))}. Quem herdar de você e morar lá começa a vida lá.</p>}
          {p.casa.filter((x) => !x.vai).map((x) => (
            <p key={x.quem}>
              {vida.entidades[x.quem]!.nome} mora com você e não quer ir, {x.porque}. Fica aqui, e a casa de vocês deixa de ser uma só.
            </p>
          ))}
          {p.naoVao.map((x) => (
            <p key={x.quem}>
              {vida.entidades[x.quem]!.nome} não quer ir: fica na casa de {vida.entidades[x.com]!.nome}.
            </p>
          ))}
          {(p.ficam.length > 0 || p.voltam.length > 0) && (
            <p>
              {p.voltam.length > 0 ? `Você volta a morar perto de ${nomes(vida, p.voltam)}. ` : ''}
              {p.ficam.length > 0 ? `Passa a morar longe de ${nomes(vida, p.ficam)}.` : ''}
            </p>
          )}
          {comPar && <p>{comPar} decide se vai com você. Se não quiser, a mudança não acontece.</p>}
          {motivo && <p class="nota">Agora não: {motivo}.</p>}
          <div class="escolhas-origem">
            <button type="button" class="botao" aria-disabled={motivo !== null} onClick={() => aoOperar(op)}>
              {p.pais ? (p.visto && p.visto.chance < 1 ? 'Pedir o visto e ir' : p.visto ? `Morar ${daNacao(p.pais, 'na')}` : acertarCidade(`Mudar para ${p.cidade}`)) : acertarCidade(`Mudar para ${p.cidade}`)}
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

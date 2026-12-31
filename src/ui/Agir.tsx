import { useMemo, useState } from 'preact/hooks';
import { passosDe, rumoFechado, RUMOS, type Passo, type Rumo } from '../motor/caminhos.ts';
import type { Operacao } from '../motor/carteira.ts';
import type { JeitoLivre } from '../motor/constantes.ts';
import { JEITOS_LIVRES } from '../motor/constantes.ts';
import { LIVRES_POR_ANO, livresDe, livresNoAno, type JogadaDisponivel } from '../motor/fortuna.ts';
import { formatarDinheiro } from '../motor/texto.ts';
import type { Conteudo } from '../motor/conteudo.ts';
import type { EstadoVida } from '../motor/tipos.ts';
import { Folha } from './Folha.tsx';
import { Icone, type NomeIcone } from './Icones.tsx';
import { Vista } from './Vista.tsx';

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

/** Os quatro jeitos de aprontar: o nome do grupo e a promessa dele. */
const JEITO: Record<JeitoLivre, [string, string]> = {
  errada: ['Errado', 'a conta chega depois'],
  arriscada: ['Arriscado', 'história ou gesso'],
  engracada: ['Engraçado', 'porque sim'],
  ousada: ['Ousado', 'o que você adia'],
};

/** O que a opção custa, dito no botão: o preço ou a sorte. */
function custoDe(j: JogadaDisponivel, i: number): string {
  // O botão que já diz o preço ("Pôr os R$ 2 mil") não o repete embaixo.
  const custo = j.opcoes[i]?.texto.includes('R$') ? 0 : (j.custos[i] ?? 0);
  const sorte = j.s.escolhas?.[i]?.teste ? 'pode dar errado' : '';
  return [custo > 0 ? formatarDinheiro(custo) : '', sorte].filter(Boolean).join(' · ');
}

/** O menu Agir: o que você começa, com o preço à vista antes de confirmar. */
export function Agir({ vida, conteudo, aoOperar, aoVerTudo, aoFechar }: Props) {
  const [rumo, setRumo] = useState<Rumo | null>(null);
  const [escolhido, setEscolhido] = useState<string | null>(null);
  const passos = useMemo(() => Object.fromEntries(RUMOS.map((r) => [r, passosDe(vida, conteudo, r)])) as Record<Rumo, Passo[]>, [vida]);
  const p = rumo && passos[rumo].find((x) => x.id === escolhido);
  const [jeito, setJeito] = useState<JeitoLivre | null>(null);
  const [livre, setLivre] = useState<string | null>(null);
  const livres = useMemo(() => livresDe(vida, conteudo), [vida]);
  const restam = LIVRES_POR_ANO - livresNoAno(vida, conteudo);
  const j = livre ? livres.find((x) => x.s.id === livre) : undefined;
  const largura = Math.min(560, typeof innerWidth === 'number' ? innerWidth : 390) - 32;
  const voltar = () => (livre ? setLivre(null) : jeito ? setJeito(null) : escolhido ? setEscolhido(null) : setRumo(null));
  return (
    <Folha id="titulo-agir" titulo={j ? j.s.rotulo![0]!.toUpperCase() + j.s.rotulo!.slice(1) : jeito ? JEITO[jeito][0] : p ? p.titulo : rumo ? rotulo(vida, rumo)[0] : 'Agir'} classe="agir" aoFechar={aoFechar}>
      {!rumo && !jeito && (
        <>
          {vida.idade >= 7 && (
            <>
              <h3 class="subtitulo primeiro">Dar na telha</h3>
              <p class="nota">
                {restam > 0 ? `Faça o que quiser. Tudo o que fizer aqui volta anos depois${restam < LIVRES_POR_ANO ? ` (ainda ${restam === 1 ? 'cabe uma' : `cabem ${restam}`} este ano)` : ''}.` : 'Você já aprontou bastante este ano. No ano que vem tem mais.'}
              </p>
              <div class="jeitos">
                {JEITOS_LIVRES.map((x) => {
                  const n = livres.filter((l) => l.s.livre === x).length;
                  return (
                    <button key={x} type="button" class={`jeito ${x}`} aria-disabled={n === 0 || restam <= 0} onClick={() => n > 0 && restam > 0 && setJeito(x)}>
                      <b>{JEITO[x][0]}</b>
                      <small>
                        {n > 0 && <span class="quantas">{n}</span>}
                        {n > 0 ? JEITO[x][1] : 'nada para agora'}
                      </small>
                    </button>
                  );
                })}
              </div>
            </>
          )}
          {vida.idade >= 16 && (
            <>
          <h3 class="subtitulo">Mudar de vida</h3>
          <p class="nota">Nada acontece antes de ver o preço e confirmar.</p>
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
        </>
      )}
      {jeito && !j && (
        <div class="rumos">
          {livres
            .filter((l) => l.s.livre === jeito)
            .map((l) => (
              <button key={l.s.id} type="button" class="rumo" onClick={() => setLivre(l.s.id)}>
                <span>
                  <b>{l.s.rotulo![0]!.toUpperCase() + l.s.rotulo!.slice(1)}</b>
                  <small>{l.preco > 0 ? `a partir de ${formatarDinheiro(l.preco)}` : 'não custa dinheiro'}</small>
                </span>
              </button>
            ))}
        </div>
      )}
      {j && (
        <>
          <Vista vida={vida} conteudo={conteudo} texto={j.texto} id={j.s.id} largura={largura} />
          <p class="texto-livre">{j.texto}</p>
          <div class="opcoes">
            {j.opcoes.map((o, i) => (
              <button class="opcao" type="button" key={i} aria-disabled={!o.disponivel} onClick={() => o.disponivel && aoOperar({ tipo: 'jogada', id: j.s.id, escolha: i })}>
                {o.texto}
                {(o.motivo || custoDe(j, i)) && <small>{o.motivo ?? custoDe(j, i)}</small>}
              </button>
            ))}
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
      {(rumo || jeito) && (
        <button type="button" class="botao secundario" onClick={voltar}>
          Voltar
        </button>
      )}
    </Folha>
  );
}

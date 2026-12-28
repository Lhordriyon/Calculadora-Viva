import type { Conteudo } from '../motor/conteudo.ts';
import { cidadesDaNacao, falaPortugues } from '../motor/fora.ts';
import { GOVERNO_E_IMIGRANTE, type PaisDeLa as Pais } from '../motor/la-fora.ts';
import { blocoDa, daNacao, FE, IDEOLOGIA, pessoas, REGIME } from '../motor/nacoes.ts';
import { indicadoresDoPais } from '../motor/campos.ts';
import { defFase } from '../motor/pais.ts';
import { capitalizar, formatarDinheiro } from '../motor/texto.ts';
import type { EstadoVida } from '../motor/tipos.ts';

const num = (v: number): string => v.toFixed(1).replace('.', ',').replace('-', '−').replace(/,0$/, '');

/** Uma linha: o nome, o valor e o que ele quer dizer para quem mora lá. */
function Linha({ nome, valor, nota }: { nome: string; valor: string; nota: string }) {
  return (
    <div class="estatistica">
      <dt>{nome}</dt>
      <dd>
        <b>{valor}</b>
        <small>{nota}</small>
      </dd>
    </div>
  );
}

/** "18% mais cara", "8% mais barata": a cidade diante da em que se mora. */
function custoDiante(custo: number, daqui: number): string {
  const p = Math.round((custo / daqui - 1) * 100);
  return p === 0 ? 'custa o mesmo' : p > 0 ? `${p}% mais cara` : `${-p}% mais barata`;
}

/** O país onde quem joga vive, quando não é o Brasil: a economia, o tamanho, quem governa, os seus papéis e as cidades de lá. */
export function PaisDeLa({ vida, conteudo, la, aoCarreira }: { vida: EstadoVida; conteudo: Conteudo; la: Pais; aoCarreira?: (() => void) | undefined }) {
  const { d } = la;
  const eu = vida.entidades['eu']!;
  const chegada = eu.q['mora_fora'];
  const anos = chegada ? vida.ano - chegada.ano : 0;
  const cidadao = (eu.t['cidadania'] ?? '').split(',').includes(d.id);
  const bloco = blocoDa(vida, d);
  const relacao = bloco?.n['relacao'] ?? 50;
  const daqui = indicadoresDoPais(vida.entidades['pais']!).pibPerCapita;
  const vezes = la.porPessoa / Math.max(1, daqui);
  const cidades = cidadesDaNacao(d);
  const minha = cidades.find((x) => x.nome === vida.entidades['lugar']!.nome) ?? cidades[0]!;
  return (
    <>
      <p class="meta">
        Você mora aqui · {la.fase === 'normal' ? 'economia normal' : defFase(conteudo, la.fase).nome} · governo de linha <b>{IDEOLOGIA[la.ideologia].nome}</b>
        {la.eleicao ? ` · próxima eleição em ${la.eleicao}` : ' · sem eleição que mude quem manda'}
      </p>
      <fieldset class="grupo">
        <legend>Como está</legend>
        <dl class="estatisticas">
          <Linha nome="Crescimento" valor={`${num(la.crescimento)}% ao ano`} nota={`num ano comum, ${num(la.normal)}%; mexe no seu salário e nas vagas`} />
          <Linha nome="Desemprego" valor={`${num(la.desemprego)}%`} nota="quem chegou por último sai primeiro" />
          <Linha nome="Inflação" valor={`${num(la.inflacao)}% ao ano`} nota="o preço do mercado de lá, na moeda de lá" />
          <Linha nome="Violência" valor={`${num(la.violencia)} homicídios por 100 mil`} nota={`no Brasil, ${Math.round(vida.entidades['pais']!.n['violencia'] ?? 22)}`} />
          <Linha nome="Saúde pública" valor={`${la.saude} de 100`} nota={`no Brasil, ${Math.round(vida.entidades['pais']!.n['saude'] ?? 50)}`} />
        </dl>
      </fieldset>
      <fieldset class="grupo">
        <legend>Você {daNacao(d, 'na')}</legend>
        <dl class="estatisticas">
          <Linha nome="Tempo" valor={anos < 1 ? 'chegou neste ano' : anos === 1 ? '1 ano' : `${anos} anos`} nota={chegada ? `desde ${chegada.ano}` : 'desde sempre'} />
          <Linha
            nome="Papéis"
            valor={cidadao ? 'cidadania' : eu.q['papeis_em_dia'] ? 'residência em dia' : 'visto de quem chegou'}
            nota={cidadao ? 'ninguém mais manda você embora' : eu.q['papeis_em_dia'] ? 'você pode ficar e trabalhar' : 'cada renovação é uma fila'}
          />
          <Linha nome="Língua" valor={falaPortugues(d) ? 'português' : eu.q['lingua_de_la'] ? 'já sai sem pensar' : 'ainda custa'} nota={falaPortugues(d) ? 'com outro sotaque e outras palavras' : eu.q['lingua_de_la'] ? 'os sonhos vêm misturados' : 'as piadas passam por cima da sua cabeça'} />
          {bloco && <Linha nome={`${bloco.nome} e o Brasil`} valor={bloco.q['sancao'] ? 'sanção em vigor' : relacao >= 55 ? 'amigos' : relacao >= 35 ? 'neutros' : 'brigados'} nota={bloco.q['sancao'] || relacao < 35 ? 'brasileiro espera mais por um visto' : 'nada pesa contra um brasileiro'} />}
        </dl>
      </fieldset>
      <fieldset class="grupo">
        <legend>Quem governa</legend>
        <p class="nota">
          {capitalizar(REGIME[la.regime].nome)}, de linha {IDEOLOGIA[la.ideologia].nome}{la.desde ? `, desde ${la.desde}` : ''}. {GOVERNO_E_IMIGRANTE[la.ideologia]}
        </p>
      </fieldset>
      <fieldset class="grupo">
        <legend>As cidades</legend>
        <ul class="cidades-de-la">
          {cidades.map((x) => (
            <li key={x.nome}>
              <b>{x.nome}</b> <span>{x.nome === minha.nome ? 'você mora aqui' : custoDiante(x.custo, minha.custo)}</span>
            </li>
          ))}
        </ul>
        {aoCarreira && cidades.length > 1 && (
          <button type="button" class="botao secundario" onClick={aoCarreira}>
            Mudar de cidade
          </button>
        )}
      </fieldset>
      <details class="grupo">
        <summary>O tamanho do país, em números</summary>
        <dl class="estatisticas">
          <Linha nome="PIB" valor={`${formatarDinheiro(la.pib)} por ano`} nota="tudo o que o país produz, em reais" />
          <Linha nome="População" valor={pessoas(d.populacao)} nota={FE[d.fe]} />
          <Linha nome="Renda por pessoa" valor={`${formatarDinheiro(la.porPessoa)} por ano`} nota={vezes >= 1.05 ? `${num(vezes)} vezes a do Brasil` : vezes <= 0.95 ? `${Math.round(vezes * 100)}% da do Brasil` : 'parecida com a do Brasil'} />
        </dl>
      </details>
    </>
  );
}

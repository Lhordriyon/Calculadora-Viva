import { CADEIRAS, PASTAS, RAMOS, type Ramo } from '../motor/fronteiras.ts';
import { cadeira } from '../motor/laboratorio.ts';
import { empresasDe } from '../motor/campos.ts';
import { motivoParaNaoOperar, type Operacao } from '../motor/carteira.ts';
import type { Conteudo } from '../motor/conteudo.ts';
import { consolidada, fluxoDoGrupo } from '../motor/demonstracoes.ts';
import { reserva, sisicAtivo } from '../motor/mandato-sisic.ts';
import { perspectivas } from '../motor/sisic.ts';
import { formatarDinheiro as reais } from '../motor/texto.ts';
import type { EstadoVida } from '../motor/tipos.ts';

interface Props {
  vida: EstadoVida;
  conteudo: Conteudo;
  aoOperar: (op: Operacao) => void;
}

const exato = (valor: number) => valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
function Linha({ nome, valor }: { nome: string; valor: number }) {
  return <div class="sisic-linha"><span>{nome}</span><b>{exato(valor)}</b></div>;
}

export function Sisic({ vida, conteudo, aoOperar }: Props) {
  const ativo = sisicAtivo(vida);
  const extras = PASTAS.filter(x => cadeira(vida, x));
  const op = { tipo: 'sisic' as const, ativo: !ativo };
  const motivo = motivoParaNaoOperar(vida, conteudo, op);
  const empresas = empresasDe(vida);
  const g = consolidada(vida);
  const fluxo = fluxoDoGrupo(vida);
  const ata = vida.historico.slice().reverse().find(h => h.ref === 'sisic:ano');
  const dupla = empresas.some(x => x.q['dupla_do_valor']);
  const falta = empresas.reduce((s, x) => s + Math.max(0, reserva(vida, x) - (x.n['caixa'] ?? 0)), 0);
  const lider = g.individuais.filter(x => !x.holding).sort((a, b) => b.receita - a.receita)[0];
  const margem = g.receita > 0 ? Math.round(g.lucro / g.receita * 100) : null;
  const foco = falta >= 1 ? 'Repor ' + reais(falta) + ' nas empresas abaixo da reserva.'
    : g.lucro < 0 ? 'Rever custos antes de investir.'
    : lider?.receita ? lider.nome + ' lidera as vendas com ' + reais(lider.receita) + '.' : 'Avance um ano para ver as primeiras vendas.';
  return (
    <section class="sisic" aria-label="SISIC">
      <div class="sisic-capa">
        <div class="sisic-marca"><strong>SISIC</strong><span>{ativo ? 'Conselho ativo' : 'Gestão individual'}</span></div>
        <div class="sisic-caixa"><small>Caixa do grupo</small><b>{reais(g.caixa)}</b></div>
        <div class="sisic-indices">
          <div><small>Receita anual</small><b>{reais(g.receita)}</b></div>
          <div><small>{g.lucro < 0 ? 'Prejuízo' : 'Lucro'}{margem !== null ? ' · ' + margem + '%' : ''}</small><b class={g.lucro < 0 ? 'sisic-perda' : 'sisic-ganho'}>{reais(g.lucro)}</b></div>
        </div>
        <div class="sisic-pagamento">Seu pró-labore no ano <b>{reais(fluxo.pago)}</b></div>
      </div>
      <p class="sisic-foco">{foco}</p>
      <button class={ativo ? 'botao secundario' : 'botao'} type="button" disabled={!!motivo} onClick={() => aoOperar(op)}>
        {ativo ? 'Retomar o comando' : 'Delegar tudo ao conselho'}
      </button>
      <p class="nota">{motivo || (ativo ? 'O conselho cuida do grupo, das novas empresas e do seu pró-labore.' : 'Inclui a holding, as subsidiárias, os dividendos e seu pró-labore. Você pode retomar a gestão.')}</p>
      {dupla && <p class="nota">Delegar encerra o contrato da dupla do valor.</p>}
      <details>
        <summary>Por onde passou o dinheiro</summary>
        {fluxo.linhas.length ? <>
          <p class="nota">Fechamento de {fluxo.ano} · sem repasses internos</p>
          <Linha nome="Entrou" valor={fluxo.entradas} />
          <Linha nome="Saiu" valor={fluxo.saidas} />
          <Linha nome="Variação no fechamento" valor={fluxo.saldo} />
          {fluxo.linhas.map(([k, v]) => <Linha key={k} nome={k} valor={Math.abs(v)} />)}
          <p class="nota">Obras e parcelas consomem caixa. O lucro mede o resultado das vendas após despesas e impostos.</p>
        </> : <p class="nota">Os movimentos aparecem após fechar o ano.</p>}
      </details>
      <details>
        <summary>Resultado e orçamento</summary>
        <Linha nome="Receita consolidada" valor={g.receita} />
        <Linha nome="Custos e despesas" valor={g.receita - g.lucro} />
        <Linha nome="Resultado líquido" valor={g.lucro} />
        <Linha nome="Dívida atual" valor={g.divida} />
        {empresas.map(x => <div class="sisic-plano" key={x.id}>
          <strong>{x.nome}</strong>
          {x.t['nucleo'] && <p class="nota">{RAMOS[x.t['nucleo'] as Ramo]?.nome} · {x.n['clientes_h'] ?? 0} clientes externos</p>}
          <Linha nome={x.q['holding'] ? 'Dividendos recebidos' : 'Receita'} valor={x.n['receita'] ?? 0} />
          <Linha nome="Lucro" valor={x.n['lucro'] ?? 0} />
          <Linha nome="Caixa" valor={x.n['caixa'] ?? 0} />
          <Linha nome="Reserva sugerida" valor={reserva(vida, x)} />
          {!x.q['holding'] && <p class="nota">Próximo ano · {Math.round((x.n['marketing'] ?? 0) * 100)}% das vendas para marketing e {Math.round((x.n['pd'] ?? 0) * 100)}% para pesquisa.</p>}
        </div>)}
      </details>
      <details>
        <summary>Conselho e decisões{ata ? ' · ' + ata.ano : ''}</summary>
        {ata && ata.texto.split('\n').map((fala, i) => <p class="sisic-fala" key={i}>{fala}</p>)}
        <p class="nota">O pró-labore anual chega a 8% da sua parte no lucro das empresas diretas. Sem lucro ou sem sobra após a reserva, o pagamento fica em zero.</p>
        <p class="nota">Cada projeto precisa de maioria dos votos, retorno estimado acima da meta e dinheiro livre depois da reserva.</p>
        <h4>{7 + extras.length} cadeiras simuladas</h4>
        {perspectivas.map(([nome, papel]) => <p class="nota" key={nome}><b>{nome}</b> · {papel}</p>)}
        {extras.map(p => <p key={p} class="nota"><b>{CADEIRAS[p].nome}</b> · {CADEIRAS[p].pasta}</p>)}
      </details>
    </section>
  );
}

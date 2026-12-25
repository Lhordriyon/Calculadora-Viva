import { Participacoes, UniaoNacional } from './Participacoes.tsx';
import { CADEIRAS, PASTAS, RAMOS, type Ramo } from '../motor/fronteiras.ts';
import { cadeira } from '../motor/laboratorio.ts';
import { caixaDeTesouraria, empresasDe } from '../motor/campos.ts';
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
  const op = { tipo: 'sisic' as const, ativo: !ativo, completo: true };
  const motivo = motivoParaNaoOperar(vida, conteudo, op);
  const empresas = empresasDe(vida);
  const g = consolidada(vida);
  const fluxo = fluxoDoGrupo(vida);
  const escala = Math.max(1, fluxo.entradas, fluxo.saidas);
  const ata = vida.historico.slice().reverse().find(h => h.ref === 'sisic:ano');
  const dupla = empresas.some(x => x.q['dupla_do_valor']);
  const falta = empresas.reduce((s, x) => s + Math.max(0, reserva(vida, x) - (x.n['caixa'] ?? 0)), 0);
  const tesouraria = empresas.reduce((s,x)=>s+caixaDeTesouraria(vida,x),0);
  const totalReserva = empresas.reduce((s, x) => s + reserva(vida,x),0);
  const receber = empresas.reduce((s,x) => s + (x.n.receber_v ?? 0),0);
  const livre = empresas.reduce((s,x) => s + Math.max(0,(x.n.caixa ?? 0) - reserva(vida,x)),0);
  const perfil = vida.entidades.eu!.t.prioridade_v || 'equilibrio';
  const lider = g.individuais.filter(x => !x.holding).sort((a, b) => b.receita - a.receita)[0];
  const margem = g.receita > 0 ? Math.round(g.lucro / g.receita * 100) : null;
  const foco = falta >= 1 ? 'Repor ' + reais(falta) + ' nas empresas abaixo da reserva.'
    : g.lucro < 0 ? 'Rever custos antes de investir.'
    : lider?.receita ? lider.nome + ' lidera as vendas com ' + reais(lider.receita) + '.' : 'Avance um ano para ver as primeiras vendas.';
  return (
    <section id="mesa-do-sisic" tabIndex={-1} class="sisic" aria-label="SISIC">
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
      <p class="nota">{motivo || (ativo ? 'O conselho cuida do grupo, das novas empresas e do seu pró-labore.' : 'Inclui pró-labore, tesouraria, expansão, serviços e pesquisa de até R$ 12 mil/ano. Mantém tetos menores e ensaios manuais. Decisões pessoais continuam suas.')}</p>
      <Participacoes vida={vida} aoOperar={aoOperar} />
      {dupla && <p class="nota">Delegar encerra o contrato da dupla do valor.</p>}
      {!!receber && <p class="sisic-fala">A receber · {reais(receber)}. Essa venda já entrou no resultado. O dinheiro só chega na liquidação.</p>}
      <UniaoNacional vida={vida} conteudo={conteudo} aoOperar={aoOperar} />
      <details>
        <summary>Patrimônio do fundador</summary>
        <Linha nome="Sua parte no grupo" valor={g.valorParaQuemJoga} />
        <Linha nome="Sua parte no lucro" valor={g.lucroDeQuemJoga} />
        <Linha nome="Dinheiro pessoal" valor={vida.entidades.eu!.n.dinheiro ?? 0} />
        <Linha nome="Dívida empresarial" valor={g.divida} />
        <Linha nome="Reserva operacional" valor={totalReserva} />
        <Linha nome="Caixa livre nas empresas" valor={livre} />
        <p class="nota">A reserva é calculada por empresa. As subsidiárias não podem gastar o caixa umas das outras sem transferência.</p>
        {ativo && vida.entidades.eu!.t.tesouraria_v === 'sim' && <>
          <Linha nome="Elegível para renda fixa" valor={tesouraria} />
          <p class="nota">Parte do caixa livre nacional. O retorno pode ser negativo. Reservas e dívidas ficam de fora. O limite do mercado é compartilhado com a carteira pessoal.</p>
        </>}
        <h4>Prioridade do conselho</h4>
        <div class="v-abas">{(['caixa','equilibrio','crescer'] as const).map((via,i) =>
          <button key={via} type="button" disabled={!ativo || !!vida.pendente} aria-pressed={perfil === via} onClick={() => aoOperar({tipo:'horizonte',acao:'prioridade',via})}>{['Proteger','Equilibrar','Expandir'][i]}</button>)}</div>
        <p class="nota">{!ativo ? 'Ative a delegação para orientar o conselho.' : perfil === 'caixa' ? 'Três meses adicionais de reserva e retorno mínimo mais alto.' : perfil === 'crescer' ? 'Libera um mês de reserva em tempos estáveis. Maior risco de falta de caixa.' : 'De três a seis meses de custos, conforme dívidas e crise.'}</p>
      </details>
      <details>
        <summary>Por onde passou o dinheiro</summary>
        {fluxo.linhas.length ? <>
          <p class="nota">Fechamento de {fluxo.ano} · sem repasses internos</p>
          <Linha nome="Entrou" valor={fluxo.entradas} />
          <div class="v-barra-caixa" aria-hidden="true"><i style={{width: 100 * fluxo.entradas / escala + '%'}} /></div>
          <Linha nome="Saiu" valor={fluxo.saidas} />
          <div class="v-barra-caixa saida" aria-hidden="true"><i style={{width: 100 * fluxo.saidas / escala + '%'}} /></div>
          <Linha nome="Variação no fechamento" valor={fluxo.saldo} />
          {fluxo.linhas.map(([k, v]) => <details key={k} class="v-conta">
            <summary>{k} · {exato(Math.abs(v))}</summary>
            {fluxo.origem.get(k)?.map(({nome,valor,motivo},i)=><div key={i}>
              <Linha nome={nome} valor={valor} />
              {motivo && <small>{motivo}</small>}
            </div>)}
          </details>)}
          <p class="nota">Obras e parcelas consomem caixa. O lucro mede o resultado das vendas após despesas e impostos.</p>
        </> : <p class="nota">Os movimentos aparecem após fechar o ano.</p>}
      </details>
      <details>
        <summary>Resultado e orçamento</summary>
        <Linha nome="Receita consolidada" valor={g.receita} />
        {!!fluxo.financeiro && <Linha nome="Resultado da tesouraria" valor={fluxo.financeiro} />}
        <Linha nome="Custos e despesas" valor={g.receita + fluxo.financeiro - g.lucro} />
        <Linha nome="Resultado líquido" valor={g.lucro} />
        <Linha nome="Dívida atual" valor={g.divida} />
        {empresas.map(x => <div class="sisic-plano" key={x.id}>
          <strong>{x.nome}</strong>
          {x.t['nucleo'] && <p class="nota">{RAMOS[x.t['nucleo'] as Ramo]?.nome} · {x.n['clientes_h'] ?? 0} clientes externos</p>}
          <Linha nome={x.q['holding'] ? 'Dividendos recebidos' : 'Receita'} valor={x.n['receita'] ?? 0} />
          <Linha nome="Lucro" valor={x.n['lucro'] ?? 0} />
          <Linha nome="Caixa" valor={x.n['caixa'] ?? 0} />
          {Number(x.t.plano_v)>0 && <Linha nome="Vendas previstas no próximo ano" valor={Number(x.t.plano_v)} />}
          <Linha nome="Reserva sugerida" valor={reserva(vida, x)} />
          {!x.q['holding'] && <p class="nota">Próximo ano · {Math.round((x.n['marketing'] ?? 0) * 100)}% das vendas para marketing e {Math.round((x.n['pd'] ?? 0) * 100)}% para pesquisa.</p>}
        </div>)}
      </details>
      <details>
        <summary>Conselho e decisões{ata ? ' · ' + ata.ano : ''}</summary>
        {ata && ata.texto.split('\n').map((fala, i) => <p class="sisic-fala" key={i}>{fala}</p>)}
        <p class="nota">O pró-labore anual chega a 8% da sua parte no lucro das empresas diretas. Sem lucro ou sem sobra após a reserva, o pagamento fica em zero.</p>
        <p class="nota">Cada projeto precisa de maioria dos votos, retorno estimado acima da meta e dinheiro livre depois da reserva.</p>
        <p class="nota">Perfis inspirados em práticas públicas. As decisões e falas são ficção da partida.</p>
        <h4>{7 + extras.length} cadeiras simuladas</h4>
        {perspectivas.map(([nome, papel]) => <p class="nota" key={nome}><b>{nome}</b> · {papel}</p>)}
        {extras.map(p => <p key={p} class="nota"><b>{CADEIRAS[p].nome}</b> · {CADEIRAS[p].pasta}</p>)}
      </details>
    </section>
  );
}

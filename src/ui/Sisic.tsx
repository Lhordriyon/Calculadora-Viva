import { Participacoes, UniaoNacional } from './Participacoes.tsx';
import { CADEIRAS, PASTAS } from '../motor/fronteiras.ts';
import { cadeira } from '../motor/laboratorio.ts';
import { empresasDe } from '../motor/campos.ts';
import { motivoParaNaoOperar, type Operacao } from '../motor/carteira.ts';
import type { Conteudo } from '../motor/conteudo.ts';
import { consolidada, fluxoDoGrupo } from '../motor/demonstracoes.ts';
import { autonomiaDe } from '../motor/governanca.ts';
import { mandatoDoConselho, NIVEIS, reserva, type Mandato } from '../motor/mandato-sisic.ts';
import { perspectivas } from '../motor/sisic.ts';
import { formatarDinheiro as reais } from '../motor/texto.ts';
import type { EstadoVida } from '../motor/tipos.ts';

interface Props {
  vida: EstadoVida;
  conteudo: Conteudo;
  aoOperar: (op: Operacao) => void;
}

function Linha({ nome, valor }: { nome: string; valor: number }) {
  return <div class="sisic-linha"><span>{nome}</span><b>{reais(valor)}</b></div>;
}

const NOMES: Record<Mandato, string> = { '': 'Eu decido', parcial: 'O dia a dia', geral: 'Tudo' };
const EXPLICA: Record<Mandato, string> = {
  '': 'Preço, equipe, obra e compra: nada acontece sem você.',
  parcial: 'O conselho cuida de preço, equipe, produto e dívida, e gasta até um quarto do caixa livre de cada empresa. Compra, empresa nova e recompra de ações esperam você.',
  geral: 'O conselho também abre e compra empresas e recompra ações até você ter a maioria. O que ele gasta sai do caixa das empresas, nunca da sua conta.',
};

export function Sisic({ vida, conteudo, aoOperar }: Props) {
  const mandato = mandatoDoConselho(vida);
  const ativo = mandato !== '';
  const empresas = empresasDe(vida);
  const g = consolidada(vida);
  const fluxo = fluxoDoGrupo(vida);
  const ata = vida.historico.findLast(h => h.ref === 'sisic:ano');
  const dupla = empresas.some(x => x.q['dupla_do_valor']);
  // Sem o conselho, as diretorias com autonomia decidem sozinhas: a tela não pode dizer que nada acontece sem você.
  const sozinhas = ativo ? 0 : empresas.filter((x) => ['delegada', 'autonoma', 'carta_branca'].includes(autonomiaDe(x))).length;
  // O caixa que sobra na holding cobre a empresa que está com pouco: só falta o que ela não cobre.
  const cobertura = empresas.reduce((s, x) => s + (x.q['holding'] ? Math.max(0, (x.n['caixa'] ?? 0) - reserva(vida, x)) : 0), 0);
  const falta = empresas.reduce((s, x) => s + Math.max(0, reserva(vida, x) - (x.n['caixa'] ?? 0)), 0) - cobertura;
  const receber = empresas.reduce((s, x) => s + (x.n.receber_v ?? 0) + (x.n.fatura ?? 0), 0);
  const livre = empresas.reduce((s, x) => s + Math.max(0, (x.n.caixa ?? 0) - reserva(vida, x)), 0);
  const perfil = vida.entidades.eu!.t.prioridade_v || 'equilibrio';
  return (
    <section id="mesa-do-sisic" tabIndex={-1} class="sisic" aria-label="O conselho do grupo">
      <div class="sisic-capa">
        <div class="sisic-marca"><strong>SISIC</strong><span>{mandato === 'geral' ? 'O conselho decide' : ativo ? 'O conselho cuida do dia a dia' : dupla ? 'A dupla do valor decide' : sozinhas > 0 ? 'As diretorias decidem' : 'Você decide'}</span></div>
        <div class="sisic-caixa"><small>Caixa das empresas</small><b>{reais(g.caixa)}</b></div>
        <div class="sisic-indices">
          <div><small>Vendas no ano</small><b>{reais(g.receita)}</b></div>
          <div><small>{g.lucro < 0 ? 'Prejuízo' : 'Lucro'}</small><b class={g.lucro < 0 ? 'sisic-perda' : 'sisic-ganho'}>{reais(Math.abs(g.lucro))}</b></div>
        </div>
        <div class="sisic-pagamento">A sua parte vale <b>{reais(g.valorParaQuemJoga)}</b></div>
      </div>
      {ativo && ata && <div class="sisic-ata">
        <h4>O que o conselho fez em {ata.ano}</h4>
        {ata.texto.split('\n').slice(0, 3).map((fala, i) => <p key={i}>{fala}</p>)}
        {ata.detalhe && <details>
          <summary>Os pareceres da reunião</summary>
          {ata.detalhe.split('\n').map((fala, i) => <p class="sisic-fala" key={i}>{fala}</p>)}
        </details>}
      </div>}
      {falta >= 1 && <p class="sisic-foco">Faltam {reais(falta)} no caixa das empresas para aguentar três meses de custos{vida.entidades.pais!.q.crise || vida.entidades.pais!.q.recessao ? ' com folga para a crise' : ''}.</p>}
      <h4>O que o conselho pode decidir</h4>
      <div class="v-abas" role="group" aria-label="O que o conselho pode decidir">{NIVEIS.map(nivel => {
        const op = { tipo: 'sisic' as const, ativo: nivel !== '', completo: nivel === 'geral', parcial: nivel === 'parcial' };
        const motivo = nivel === mandato ? null : motivoParaNaoOperar(vida, conteudo, op);
        return <button key={nivel} type="button" aria-pressed={nivel === mandato} disabled={!!motivo} title={motivo ?? ''}
          onClick={() => nivel !== mandato && aoOperar(op)}>{NOMES[nivel]}</button>;
      })}</div>
      <p class="nota">{sozinhas > 0 ? `O conselho está fora. ${sozinhas === 1 ? 'Uma empresa tem diretoria que decide' : `${sozinhas} empresas têm diretoria que decide`} sozinha: para mudar, abra a empresa na estrutura do grupo.` : EXPLICA[mandato]}{ativo && ` Você recebe até 8% da sua parte no lucro como salário${fluxo.pago >= 100 ? `: ${reais(fluxo.pago)} neste ano` : ', quando sobra caixa'}.`}</p>
      {dupla && <p class="nota">Chamar o conselho encerra o contrato da dupla do valor.</p>}
      <Participacoes vida={vida} aoOperar={aoOperar} />
      <UniaoNacional vida={vida} conteudo={conteudo} aoOperar={aoOperar} />
      <details>
        <summary>Para onde foi o dinheiro</summary>
        {fluxo.linhas.length ? <>
          <Linha nome={`Entrou em ${fluxo.ano}`} valor={fluxo.entradas} />
          <Linha nome="Saiu" valor={fluxo.saidas} />
          <Linha nome="Mudou no caixa" valor={fluxo.saldo} />
          {fluxo.linhas.map(([k, v]) => <details key={k} class="v-conta">
            <summary>{k} · {reais(Math.abs(v))}</summary>
            {fluxo.origem.get(k)?.map(({ nome, valor, motivo }, i) => <div key={i}>
              <Linha nome={nome} valor={valor} />
              {motivo && <small>{motivo}</small>}
            </div>)}
          </details>)}
        </> : <p class="nota">As contas aparecem depois do primeiro ano.</p>}
        <Linha nome="Livre, acima da reserva" valor={livre} />
        {g.divida >= 1 && <Linha nome="Dívida das empresas" valor={g.divida} />}
        {receber >= 1 && <Linha nome="Já vendido, ainda a receber" valor={receber} />}
        <p class="nota ensina">Cada empresa tem o próprio caixa. Obra e dívida tiram dinheiro do caixa sem mexer no lucro.</p>
      </details>
      {ativo && <details>
        <summary>O que o conselho põe na frente</summary>
        <div class="v-abas">{(['caixa', 'equilibrio', 'crescer'] as const).map((via, i) =>
          <button key={via} type="button" disabled={!!vida.pendente} aria-pressed={perfil === via} onClick={() => aoOperar({ tipo: 'horizonte', acao: 'prioridade', via })}>{['Proteger', 'Equilibrar', 'Crescer'][i]}</button>)}</div>
        <p class="nota">{perfil === 'caixa' ? 'Mais três meses de custos guardados, e só entra em negócio que renda bem.' : perfil === 'crescer' ? 'Guarda menos e aceita render menos para crescer. Um ano ruim pega o caixa mais vazio.' : 'Guarda uns meses de custos e investe o resto no que paga o próprio risco.'}</p>
      </details>}
      <details>
        <summary>Quem senta no conselho</summary>
        {perspectivas.map(([nome, papel]) => <p class="nota" key={nome}><b>{nome}</b> · {papel}</p>)}
        {ativo && PASTAS.map(pasta => <div key={pasta}>
          <p class="nota"><b>{CADEIRAS[pasta].nome}</b> · {CADEIRAS[pasta].pasta}. {CADEIRAS[pasta].efeito}</p>
          <button class="botao secundario" type="button" disabled={!!motivoParaNaoOperar(vida, conteudo, { tipo: 'horizonte', acao: 'cadeira', pasta })}
            onClick={() => aoOperar({ tipo: 'horizonte', acao: 'cadeira', pasta })}>{cadeira(vida, pasta) ? 'Dispensar' : 'Convidar para o conselho'}</button>
        </div>)}
        <p class="nota ensina">Cada investimento precisa da maioria dos votos. Os conselheiros são personagens inventados.</p>
      </details>
    </section>
  );
}

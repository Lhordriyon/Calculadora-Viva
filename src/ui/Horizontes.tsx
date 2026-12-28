import { useState } from 'preact/hooks';
import { projeto } from '../motor/atlas.ts';
import { empresasDe } from '../motor/campos.ts';
import { motivoParaNaoOperar, type Operacao } from '../motor/carteira.ts';
import { memoriaDoBairro, missao, PROGRAMAS } from '../motor/conexoes.ts';
import type { Conteudo } from '../motor/conteudo.ts';
import { ENSAIOS, PLANOS, RAMOS, RAMO_IDS, type Ramo } from '../motor/fronteiras.ts';
import { capitalDoServico, motivoDoRamo, type EscolhaH } from '../motor/horizontes.ts';
import { candidatas, descobriu, dinheiroLivre, emCurso, eu, pais, passos, prontas, teto, unidade } from '../motor/laboratorio.ts';
import { adesao, apoioLocal, concierge, convite, motivoDoPacto, participacao, plano, preco, REGIOES, rosto } from '../motor/rede.ts';
import { formatarDinheiro as reais } from '../motor/texto.ts';
import type { EstadoVida } from '../motor/tipos.ts';
import { Folha } from './Folha.tsx';

interface Props {
  vida: EstadoVida;
  conteudo: Conteudo;
  aoOperar: (op: Operacao) => void;
}

/** A entrada da pesquisa, no fim de Empresas e de Planos: só para quem tem empresa ou já descobriu alguma coisa. */
export function Portal({ abrir, vida }: { abrir: () => void; vida: EstadoVida }) {
  if (!vida.vivo || vida.idade < 18 || (!empresasDe(vida).length && !prontas(vida).length)) return null;
  const atual = emCurso(vida);
  return <button type="button" class="hz-portal" onClick={abrir}>
    <span><b>Laboratório da cidade</b>
      <small>{atual ? `Em curso: ${atual.p.nome}` : prontas(vida).length ? 'O que já se descobriu, e o que vem depois' : 'Pôr uma pergunta para alguém responder'}</small>
    </span><span aria-hidden="true">›</span>
  </button>;
}

export function Fazer({ vida, conteudo, aoOperar, op, texto, principal }: Props & { op: EscolhaH; texto: string; principal?: boolean }) {
  const ordem = { tipo: 'horizonte' as const, ...op };
  const motivo = motivoParaNaoOperar(vida, conteudo, ordem);
  return <div class="hz-acao">
    <button type="button" class={principal ? 'hz-fazer' : ''} aria-disabled={!!motivo} onClick={() => aoOperar(ordem)}>{texto}</button>
    {motivo && <small>{motivo}</small>}
  </div>;
}

export function Horizontes(props: Props & { aoFechar: () => void; empresas: () => void }) {
  const e = props.vida;
  return <Folha id="titulo-horizontes" titulo="Laboratório da cidade" aoFechar={props.aoFechar}>
    <div class="hz">
      {e.pendente && <p role="status">Responda primeiro ao que aconteceu este ano.</p>}
      <Pergunta {...props} />
      <Servicos {...props} />
      <Cidades {...props} />
      <Orbita {...props} />
      <EmAndamento {...props} />
      <Diario vida={e} />
    </div>
  </Folha>;
}

/** A pesquisa de agora, ou as três perguntas que dá para começar. */
function Pergunta(props: Props & { empresas: () => void }) {
  const e = props.vida;
  const atual = emCurso(e);
  if (!empresasDe(e).length) return <section class="hz-bloco">
    <p>Quem paga a pesquisa é uma empresa sua, com o que sobra no caixa.</p>
    <button type="button" class="hz-fazer" onClick={props.empresas}>Abrir uma empresa</button>
  </section>;
  const outras = candidatas(e).filter(x => x.p !== atual?.p).slice(0, 3);
  const conselho = teto(e) > 0;
  return <>
    {atual && <section class="hz-bloco">
      <h3>{atual.p.nome}</h3>
      <p class="hz-fala">{atual.p.pergunta}</p>
      <progress aria-label="Andamento da pesquisa" value={passos(e, atual.p.id)} max={atual.p.meta} />
      <p>{atual.motivo ? `Parada: ${atual.motivo}.` : `${atual.empresa?.nome} paga ${reais(atual.custo)} por ano. Em ${atual.risco} de cada 100 anos, nada dá certo e o dinheiro se perde.`}</p>
      <Fazer {...props} op={conselho ? { acao: 'mandato', teto: 0 } : { acao: 'estudar', id: '' }} texto={conselho ? 'Tirar a pesquisa das mãos do conselho' : 'Parar esta pesquisa'} />
    </section>}
    {outras.length > 0 && <section class="hz-bloco">
      <h3>{atual ? 'Ou trocar de pergunta' : 'O que vale descobrir?'}</h3>
      {outras.map(x => <div class="hz-item" key={x.p.id}>
        <p>{x.p.pergunta}</p>
        <Fazer {...props} principal={!atual} op={{ acao: 'estudar', id: x.p.id }} texto={`${x.p.nome} · ${reais(x.custo)} por ano`} />
      </div>)}
    </section>}
    {!atual && !outras.length && <p>Não há pergunta nova por enquanto. O que foi descoberto fica para quem vier depois.</p>}
  </>;
}

const SERVE: Record<Ramo, string> = {
  vida: 'Alguém cuida da sua agenda e, uma vez por ano, convida você para sair de casa.',
  fabrica: 'Íris ajuda nos estudos. Com o robô em casa, sobra tempo para você.',
  cidade: 'O atendimento perto de casa ajuda a sua saúde.',
  rede: 'Viagens mais fáceis e mais longe.',
};

function Servicos(props: Props) {
  const e = props.vida;
  const lista = RAMO_IDS.filter(r => unidade(e, r) || !motivoDoRamo(e, r));
  if (!lista.length) return null;
  const guia = concierge(e);
  const passeio = convite(e);
  const convidou = !!unidade(e, 'vida') && plano(e, 'vida') > 0 && eu(e).n['ano_guia'] === e.ano;
  return <section class="hz-bloco">
    <h3>O que saiu do laboratório</h3>
    {convidou && <div class="hz-item">
      {eu(e).n['convite_h'] === e.ano ? <p class="hz-fala" role="status">{e.historico.findLast(x => x.ref === 'horizonte:passeio')?.texto}</p> : <>
        <p class="hz-fala">{guia.nome}: “{guia.texto}”</p>
        <p>O convite deste ano: {passeio.programa.toLowerCase()}.</p>
        {passeio.pessoa && <Fazer principal {...props} op={{ acao: 'passeio', junto: true }} texto={`Chamar ${passeio.pessoa.nome}`} />}
        <Fazer {...props} op={{ acao: 'passeio', junto: false }} texto="Ir só" />
      </>}
    </div>}
    {lista.map(r => <Servico key={r} {...props} ramo={r} />)}
  </section>;
}

function Servico(props: Props & { ramo: Ramo }) {
  const { vida: e, ramo } = props;
  const x = unidade(e, ramo);
  // A assinatura acaba com a empresa que prestava o serviço (o motor a encerra na virada do ano).
  const atual = x ? plano(e, ramo) : 0;
  const grupo = empresasDe(e).filter(a => !a.t['pais']).sort((a, b) => dinheiroLivre(e, b) - dinheiroLivre(e, a));
  const pronta = grupo.find(a => !a.q['holding'] && !a.t['nucleo'] && a.t['setor'] === RAMOS[ramo].setor);
  return <details>
    <summary>{RAMOS[ramo].produto}{atual ? ' · você assina' : ''}</summary>
    <p>{SERVE[ramo]}</p>
    {x ? <>
      <p>{x.nome} atende {x.n['clientes_h'] ?? 0} clientes. A assinatura sai da sua conta uma vez por ano.</p>
      {(ramo === 'vida' ? [1, 2, 3] : [1]).filter(v => v !== atual).map(nivel =>
        <Fazer key={nivel} {...props} op={{ acao: 'plano', ramo, nivel }} texto={`${ramo === 'vida' ? `Plano ${PLANOS[nivel]!.toLowerCase()}` : 'Assinar'} · ${reais(preco(ramo, nivel))} por ano`} />)}
      {atual > 0 && <Fazer {...props} op={{ acao: 'plano', ramo, nivel: 0 }} texto="Cancelar a assinatura" />}
    </> : pronta ? <Fazer principal {...props} op={{ acao: 'especializar', ramo, empresa: pronta.id }} texto={`Oferecer pela ${pronta.nome}`} />
      : grupo[0] ? <Fazer principal {...props} op={{ acao: 'abrir', ramo, mae: grupo[0].id }} texto={`Abrir uma empresa para isso · ${reais(capitalDoServico(e, grupo[0]))} do caixa de ${grupo[0].nome}`} />
        : <p>Falta uma empresa sua que ofereça isso.</p>}
  </details>;
}

function Cidades(props: Props) {
  const e = props.vida;
  const consulta = eu(e).t['consulta_h'];
  const lugares = REGIOES.filter(r => e.entidades[r] && (adesao(e, r) > 0 || !motivoDoPacto(e, r)));
  if (!lugares.length && !consulta) return null;
  const carta = !consulta && participacao(e) < 2 && !motivoParaNaoOperar(e, props.conteudo, { tipo: 'horizonte', acao: 'consulta', local: 'carta' });
  return <section class="hz-bloco">
    <h3>Quem quer usar</h3>
    <p>Cada lugar vota se entra e pode sair quando quiser. Quem entra ganha um pouco de saúde pública por ano, e a empresa ganha clientes.</p>
    {consulta && <><p>A votação {consulta === 'carta' ? 'sobre as assembleias de bairro' : `em ${e.entidades[consulta]?.nome}`} sai no ano que vem.</p>
      <Fazer {...props} op={{ acao: 'consulta', local: '' }} texto="Retirar a proposta" /></>}
    {lugares.map(r => <div class="hz-item" key={r}>
      {adesao(e, r) > 0 ? <p><b>{e.entidades[r]!.nome}</b>: {adesao(e, r)} de cada 100 pessoas usam.</p>
        : <Fazer {...props} op={{ acao: 'consulta', local: r }} texto={`Propor a ${e.entidades[r]!.nome} · ${apoioLocal(e, r)}% a favor hoje`} />}
    </div>)}
    {carta && <Fazer {...props} op={{ acao: 'consulta', local: 'carta' }} texto="Propor que os bairros decidam o dinheiro" />}
  </section>;
}

/** A estufa só aparece para quem chegou à órbita, e uma missão de cada vez. */
function Orbita(props: Props) {
  const e = props.vida;
  if (!descobriu(e, 'orbita')) return null;
  const m = missao(e);
  if (m.falta && !m.via && m.indice > 0) return null;
  return <section class="hz-bloco">
    <h3>{m.titulo}</h3><p>{m.cena}</p>
    <progress aria-label="Andamento da missão" value={m.feitas} max={m.meta} />
    <p>{m.falta ? `Falta: ${m.falta}.` : `Custa ${reais(m.anual)} por ano a ${m.x?.nome}.`}</p>
    {m.via ? <Fazer {...props} op={{ acao: 'missao', via: 'pausa' }} texto="Parar de pagar a missão" /> : !m.falta && <>
      <Fazer {...props} op={{ acao: 'missao', via: 'reserva' }} texto={m.a} />
      <Fazer {...props} op={{ acao: 'missao', via: 'dados' }} texto={m.b} />
      {m.redundancia && <Fazer {...props} principal op={{ acao: 'missao', via: 'dupla' }} texto="Fazer as duas coisas" />}
    </>}
  </section>;
}

/** O que gasta dinheiro todo ano sem perguntar: tudo à vista, e tudo com um botão de parar. */
function EmAndamento(props: Props) {
  const e = props.vida;
  const n = eu(e).n;
  const estudo = projeto(n['oficina_v'] ?? 0);
  const linhas: { id: string; texto: string; op: EscolhaH; parar: string }[] = [];
  if (n['linha_v']) linhas.push({ id: 'linha', texto: n['passageiros_v'] ? `A van das dez leva ${n['passageiros_v']} pessoas para casa.` : 'A van das dez está combinada para o ano que vem.', op: { acao: 'linha', via: 0 }, parar: 'Parar a van' });
  if (estudo) linhas.push({ id: 'oficina', texto: `O laboratório testa ${estudo.nome}.`, op: { acao: 'oficina', id: 0 }, parar: 'Parar o teste' });
  for (const r of RAMO_IDS) {
    const x = unidade(e, r);
    const p = projeto(x?.n['produto_v'] ?? 0);
    if (x && p) linhas.push({ id: r, texto: `${x.nome} vende ${p.nome} a ${x.n['atendidos_v'] ?? 0} clientes.`, op: { acao: 'produzir', id: p.id, retirar: true }, parar: 'Parar de vender' });
  }
  if (eu(e).t['pauta_v']) linhas.push({ id: 'pauta', texto: `O bairro vota no ano que vem: ${PROGRAMAS[Number(eu(e).t['pauta_v'])]?.[0]}.`, op: { acao: 'assembleia', via: 0 }, parar: 'Retirar a proposta' });
  if (rosto(e)) linhas.push({ id: 'rosto', texto: 'Você é o rosto público da pesquisa.', op: { acao: 'rosto' }, parar: 'Voltar aos bastidores' });
  const programa = pais(e).n['programa_v'] ?? 0;
  if (!linhas.length && !programa) return null;
  return <section class="hz-bloco">
    <h3>Em andamento</h3>
    {programa > 0 && <p>{PROGRAMAS[programa]?.[0]}: o Tesouro paga até o terceiro ano, e o bairro vota de novo.</p>}
    {linhas.map(l => <div class="hz-item" key={l.id}><p>{l.texto}</p><Fazer {...props} op={l.op} texto={l.parar} /></div>)}
  </section>;
}

function Diario({ vida: e }: { vida: EstadoVida }) {
  const [aberto, abrir] = useState('');
  const feitas = prontas(e).sort((a, b) => pais(e).n[`ano_${b.id}`]! - pais(e).n[`ano_${a.id}`]!);
  const bairro = memoriaDoBairro(e);
  if (!feitas.length && !bairro.length) return null;
  return <section class="hz-bloco">
    <h3>O que ficou</h3>
    {feitas.map(x => <details key={x.id} open={aberto === x.id} onToggle={ev => ev.currentTarget.open && abrir(x.id)}>
      <summary>{pais(e).n[`ano_${x.id}`]} · {x.nome}</summary><p>{x.cena}</p>
    </details>)}
    {feitas.length > 0 && <small>{feitas.length} de {ENSAIOS.length} descobertas.</small>}
    {bairro.length > 0 && <details><summary>A padaria de Helena</summary>{bairro.map(m => <p key={m}>{m}</p>)}</details>}
  </section>;
}

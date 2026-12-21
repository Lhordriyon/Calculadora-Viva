import { useMemo, useState } from 'preact/hooks';
import { CAMPOS, LINHAS, TECNICAS, TOTAL, codigo, projeto } from '../motor/atlas.ts';
import { estimarLinha, memoriaDaLinha, parecerDaLinha, TURNOS } from '../motor/linha-noturna.ts';
import { memoriaDoBairro, conselhoDaRua, PROGRAMAS, simularPrograma, MERCADOS, barreira, destino, mandato, mercado, missao, necessidade, noBairro, propostaV, validar, type OrdemV } from '../motor/conexoes.ts';
import { motivoParaNaoOperar, type Operacao } from '../motor/carteira.ts';
import type { Conteudo } from '../motor/conteudo.ts';
import { RAMOS } from '../motor/fronteiras.ts';
import { ENCONTROS } from '../motor/horizontes.ts';
import { eu, pais, unidade } from '../motor/laboratorio.ts';
import { sisicAtivo } from '../motor/mandato-sisic.ts';
import { formatarDinheiro as reais } from '../motor/texto.ts';
import type { EstadoVida } from '../motor/tipos.ts';

interface Props {
  vida: EstadoVida;
  conteudo: Conteudo;
  aoOperar: (op: Operacao) => void;
}
const limpar = (s:string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();

function Catalogo({vistos, abrir}: {vistos:Set<number>; abrir:(id:number)=>void}) {
  const [texto, buscar] = useState('');
  const [somente, filtrar] = useState(false);
  const [limite, mostrar] = useState(8);
  const filtro = limpar(texto).trim().replace(/^#/,'');
  const itens = useMemo(()=>{
    if (!filtro && !somente) return [];
    const partes = filtro.split(/\s+/);
    const codigos = somente ? [...vistos].reverse() : Array.from({length:TOTAL},(_,i)=>i+1);
    if (/^\d+$/.test(filtro)) return codigos.includes(Number(filtro)) ? [Number(filtro)] : [];
    const nomes = new Map<number,string>();
    return codigos.filter(k=>{
      if (!filtro) return true;
      const indice = (k-1) - ((k-1)%10);
      if (!nomes.has(indice)) {
        const v = projeto(indice+1)!;
        nomes.set(indice,limpar(v.titulo+' '+v.area+' '+v.publico+' '+v.teste));
      }
      const s = nomes.get(indice)!+' '+limpar(TECNICAS[(k-1)%10]![0]);
      return partes.every(parte=>s.includes(parte));
    });
  },[filtro,somente,vistos]);
  return <details class="v-causas">
    <summary>Buscar por nome ou número</summary>
    <label>Catálogo da oficina
      <input type="search" class="v-busca" placeholder="Ex. padarias ou 301" value={texto}
        onInput={ev=>{buscar(ev.currentTarget.value);mostrar(8);}} />
    </label>
    {!!vistos.size && <button aria-pressed={somente} type="button" onClick={()=>{filtrar(!somente);mostrar(8);}}>
      {somente ? 'Incluir hipóteses' : 'Ver só validadas'} · {vistos.size}</button>}
    {(!!filtro || somente) && <small role="status">{itens.length} {itens.length===1 ? 'resultado' : 'resultados'}</small>}
    {itens.slice(0,limite).map(k=><button type="button" key={k} onClick={ev=>{
      abrir(k);
      const bloco=ev.currentTarget.closest('details');
      if (bloco) { bloco.open=false; bloco.querySelector('summary')?.focus(); }
    }}>#{k} · {projeto(k)!.nome}</button>)}
    {itens.length>limite && <button type="button" onClick={()=>mostrar(limite+8)}>Ver mais</button>}
  </details>;
}

function Acao({ vida, conteudo, aoOperar, op, nome, forte }: Props & { op: OrdemV; nome: string; forte?: boolean }) {
  const ordem = { tipo: 'horizonte' as const, ...op };
  const trava = motivoParaNaoOperar(vida, conteudo, ordem);
  return <div class="hz-acao">
    <button type="button" disabled={!!trava} class={forte ? 'hz-fazer' : ''} onClick={() => aoOperar(ordem)}>{nome}</button>
    {trava && <small>{trava}</small>}
  </div>;
}
export function Causas({ vida, padrao }: { vida: EstadoVida; padrao: RegExp }) {
  const recentes = vida.historico.filter(h => padrao.test(h.ref || '')).slice(-6).reverse();
  if (!recentes.length) return null;
  const ids = new Set(recentes.flatMap(h => h.causas ?? []));
  const origem = vida.historico.filter(h => ids.has(h.id) && !recentes.includes(h)).slice(-4);
  return <details class="v-causas"><summary>Por que isso aconteceu?</summary>
    {[...recentes,...origem].sort((a,b) => b.id - a.id).map(h => <section key={h.id}>
      <small>{h.ano} · {recentes.includes(h) ? 'Acontecimento' : 'Decisão anterior'}</small>
      <p>{h.texto || h.resumo}</p>
      {h.mudancas?.filter(m => m.c.endsWith('.caixa') && m.d).map((m,i) =>
        <small key={i}>{vida.entidades[m.c.split('.')[0]!]?.nome ?? 'Caixa'} · {m.d! > 0 ? '+' : '−'} {reais(Math.abs(m.d!))}</small>)}
    </section>)}
  </details>;
}

function Memoria({ vida }: { vida: EstadoVida }) {
  const marcos = memoriaDoBairro(vida);
  return marcos.length > 1 ? <details class="v-causas">
    <summary>Da padaria à órbita</summary>
    {marcos.map(m => <p key={m}>{m}</p>)}
  </details> : null;
}

const imagem = (nome:string) => import.meta.env.BASE_URL + 'cenas/' + nome + '.webp';

function LinhaNoturna(props: Props) {
  const e = props.vida;
  const ativa = eu(e).n.linha_v ?? 0;
  const {x,opcoes,melhor} = parecerDaLinha(e);
  const [selecionada,ver] = useState(ativa && ativa<4 ? ativa : melhor?.via ?? 1);
  const m = opcoes[selecionada-1]!;
  const memorias = memoriaDaLinha(e);
  const formados = pais(e).n.formados_v ?? 0;
  const ultima = e.historico.findLast(h => h.ref === 'linha:viagem');
  const reserva = estimarLinha(e,selecionada,true).custo;
  return <details class="hz-bloco v-turno">
    <summary>Linha das Dez · {ativa ? TURNOS[ativa] : 'Abrir trajeto'}</summary>
    <div class="v-turno-corpo">
      <img class="v-panorama" src={imagem('joana')} alt="Joana na saída da escola, olhando o último ônibus." />
      <p>O último ônibus sai antes do fim da aula. Quem a sua empresa leva para casa?</p>
      <div class="v-abas" role="group" aria-label="Comparar trajetos">
        {opcoes.map(a=><button type="button" key={a.via} aria-pressed={a.via===selecionada}
          onClick={()=>ver(a.via)}>{TURNOS[a.via]}</button>)}
      </div>
      <div class="hz-linha"><span>Ocupação prevista</span><b>{m.usuarios} de {m.lotacao}</b></div>
      <div class="v-bancos" aria-hidden="true">
        {Array.from({length:m.lotacao},(_,i)=><i key={i} class={i<m.alunos?'aluno':i<m.usuarios?'turno':''} />)}
      </div>
      <small>{m.alunos} estudantes · {m.equipe} trabalhadores · até {m.formados} formados por ano</small>
      <div class="hz-linha"><span>Resultado anual estimado</span><b>{reais(m.esperado)}</b></div>
      <details><summary>Quanto custa rodar?</summary>
        <p>A escola paga R$ 85 por aluno ao mês e a fábrica, R$ 115 por funcionário. São dez meses de serviço.</p>
        <p>Sem pane, entram {reais(m.receita)} e saem {reais(m.custo)}. Há {m.risco}% de risco de perder dois meses e pagar R$ 2.100 em reparos.</p>
        <p>É preciso ter {reais(reserva)} livres para começar. A estimativa considera o risco antes dos impostos.</p>
      </details>
      {x && <small>Operação de {x.nome}. Serviços públicos têm preferência. Na ausência deles, assume a empresa brasileira com mais caixa livre.</small>}
      <Acao {...props} op={{acao:'linha',via:selecionada}} nome={ativa===selecionada?'Trajeto em operação':'Escolher ' + TURNOS[selecionada]} forte />
      {sisicAtivo(e) && ativa!==4 && <Acao {...props} op={{acao:'linha',via:4}} nome="Deixar o conselho escolher a cada ano" />}
      {ativa>0 && <Acao {...props} op={{acao:'linha',via:0}} nome="Suspender a linha" />}
      {ultima && <p class="hz-fala" role="status">{ultima.texto}</p>}
      <div class="hz-linha"><span>Manutenção do observatório</span><b>{Math.min(8,formados)} de 8</b></div>
      <progress value={Math.min(8,formados)} max={8} aria-label="Técnicos formados" />
      <small>{formados>=8 ? 'A turma já pode manter as baterias em uma missão.' : 'Forme oito técnicos para manter a reserva elétrica na missão dupla.'}</small>
      {!!memorias.length && <details>
        <summary>O que você trouxe para a linha</summary>
        {memorias.map(f=><p key={f.id}>{f.ano} · {f.texto}</p>)}
      </details>}
      <Causas vida={e} padrao={/^(linha:viagem|horizonte:linha)$/} />
    </div>
  </details>;
}


function Encontros({vida,conteudo,aoOperar}: Props) {
  const disponiveis = (Object.keys(ENCONTROS) as (keyof typeof ENCONTROS)[])
    .filter(id => !motivoParaNaoOperar(vida,conteudo,{tipo:'horizonte',acao:'encontro',id}));
  if (!disponiveis.length) return null;
  return <article class="hz-bloco">
    <h3>Encontros do bairro</h3>
    {disponiveis.map(id => <button key={id} type="button" class="v-encontro"
      onClick={()=>aoOperar({tipo:'horizonte', acao:'encontro',id})}>
      <img src={imagem(ENCONTROS[id].arte)} alt="" />
      <span>{ENCONTROS[id].nome}</span>
    </button>)}
  </article>;
}

export function Bairro(props: Props) {
  const e = props.vida;
  const b = noBairro(e);
  const ata = conselhoDaRua(e);
  const proposta = eu(e).t.contrato_v;
  const ultima = e.historico.findLast(h => h.ref?.startsWith('rua:') || h.ref === 'horizonte:bairro');
  const fase = b.fase;
  const n = pais(e).n;
  return <><article class="hz-bloco v-padaria">
    <img class="v-panorama" width="1152" height="384" src={imagem('helena')} alt="Helena recebe um técnico na padaria. Na colina, as luzes do observatório." />
    <small class="hz-tag">{e.entidades.lugar?.nome || 'Bairro'} · {e.ano}</small>
    <h3>{fase < 2 ? 'A padaria no escuro' : fase === 2 ? 'Lucro hoje, caixa depois' : 'A rua de Helena'}</h3>
    {!fase && <><p>Terça-feira. Uma queda de energia estragou a massa de amanhã. Helena vai adiar uma contratação. Quem mais perderá com isso?</p>
      <Acao {...props} op={{ acao:'bairro', via:'ouvir' }} nome="Ouvir Helena e Caio" forte /></>}
    {!!fase && <p class="hz-fala" role="status">{ultima?.texto || 'O bairro preservou o legado da geração anterior.'}</p>}
    {fase === 1 && <>
      <p>A seleção de fornecedores termina em {n.prazo_v}. {b.x ? 'A empresa ' + b.x.nome + ' pode oferecer energia de reserva.' : 'Você pode abrir uma empresa ou deixar a comunidade negociar.'}</p>
      <div class="hz-linha"><span>Prazo de 60 dias após a entrega</span><b>R$ 12 mil</b></div>
      <div class="hz-linha"><span>Risco de recusa</span><b>{b.risco}%</b></div>
      <details><summary>Conselho · {ata.sim} de {ata.votos.length} a favor</summary>
        <p>{ata.aprova ? 'Recomendação de ' + (b.integrado ? 'produção própria.' : 'contratar o fornecedor.') : 'A direção recomenda esperar.'}</p>
        {ata.votos.map(([nome,voto,argumento]) => <p key={nome}><b>{nome} · {voto ? 'sim' : 'não'}</b> · {argumento}</p>)}
      </details>
      {proposta && <small>Aguardando a avaliação de Helena. Escolher outra proposta substitui a anterior.</small>}
      {!b.x && <small>Você também pode aguardar a proposta de uma cooperativa independente.</small>}
      <Acao {...props} op={{ acao:'bairro', via:'contratar' }} nome="Contratar fornecedor · R$ 10 mil" forte />
      <details><summary>Produzir ou disputar o edital</summary>
        <Acao {...props} op={{ acao:'bairro', via:'integrar' }} nome={'Produzir no grupo · ' + reais(b.integrado ? b.custo : 7100)} />
        <Acao {...props} op={{ acao:'bairro', via:'publico' }} nome="Contrato municipal · R$ 10 mil" />
        <small>A prefeitura só paga após a entrega. O custo entra nas contas públicas.</small>
      </details>
      <Acao {...props} op={{ acao:'bairro', via:'recusar' }} nome="Deixar a cooperativa negociar" />
    </>}
    {fase > 1 && <><div class="hz-linha"><span>Reserva elétrica</span><b>{n.bateria_v ? 'Disponível' : 'Sem reserva'}</b></div>
      <div class="hz-linha"><span>Caio</span><b>{['Aguardando','Na padaria','Oficina própria','Mudou de cidade'][n.caio_v ?? 0]}</b></div>
      {b.formou && <small>A oficina permite manter as baterias da missão enquanto o observatório viaja.</small>}
    </>}
    <Memoria vida={e} />
    <Causas vida={e} padrao={/^(rua:|horizonte:bairro)/} />
  </article>
  <LinhaNoturna {...props} />
  <Encontros {...props} />
  </>;
}

export function Oficina(props: Props & { servicos: () => void }) {
  const e = props.vida;
  const n = eu(e).n;
  const vistos = useMemo(()=>validar(e),[pais(e).t.patentes_v]);
  const [id, escolher] = useState(n.oficina_v || [...vistos].at(-1) || 1);
  const p = projeto(id)!;
  const q = propostaV(e,p);
  const x = unidade(e,p.ramo);
  const ativa = x?.n.produto_v === p.id;
  const m = x ? mercado(e,p,x) : undefined;
  const pressao = necessidade(e,p);
  const estudo = projeto(n.oficina_v ?? 0);
  const mediu = pais(e).t.medidas_v?.split(',').includes(String(id));
  const atual = estudo?.id === p.id;
  const pronta = vistos.has(p.id);
  return <>
    <article class="hz-bloco">
      <small class="hz-tag">Oficina · {vistos.size} de {TOTAL.toLocaleString('pt-BR')} validadas</small>
      <h3>Que problema vale resolver?</h3>
      <Catalogo vistos={vistos} abrir={escolher} />
      {estudo && !atual && <button onClick={() => escolher(estudo.id)}>Em curso · {estudo.nome} ›</button>}
      <label class="v-select">Linha de pesquisa
        <select value={p.linha} onChange={ev => escolher(codigo(+ev.currentTarget.value,p.nicho,p.metodo))}>
          {CAMPOS.map(([area],i) => <optgroup key={area} label={area}>{LINHAS.slice(i*5,i*5+5).map(([titulo],j) =>
            <option value={i*5+j} key={titulo}>{titulo}</option>)}</optgroup>)}
        </select>
      </label>
      <div class="v-filtros">
        <label class="v-select">Público
          <select value={p.nicho} onChange={ev => escolher(codigo(p.linha,+ev.currentTarget.value,p.metodo))}>
            {CAMPOS[Math.floor(p.linha/5)]!.slice(1).map((nome,i) => <option value={i} key={nome}>{nome}</option>)}
          </select>
        </label>
        <label class="v-select">Técnica
          <select value={p.metodo} onChange={ev => escolher(codigo(p.linha,p.nicho,+ev.currentTarget.value))}>
            {TECNICAS.map(([nome],i) => <option value={i} key={nome}>{nome}</option>)}
          </select>
        </label>
      </div>
      <div class="hz-item">
        <small class="hz-tag">{p.area} · #{id} · {ativa ? 'Em produção' : pronta ? 'Validada' : 'Hipótese de ficção'}</small>
        <p>A equipe quer {p.teste}. Para atender {p.publico}, propõe {p.objetivo}.</p>
        <small>Demanda · {pressao.rotulo} ({pressao.valor}/100)</small>
      </div>
      {!pronta ? <>
        <div class="hz-linha"><span>Por ensaio · {q.risco}% de risco</span><b>{reais(q.custo)}</b></div>
        <div class="hz-linha"><span>{mediu ? 'Reprodução pendente' : 'Duas medições necessárias'}</span><b>{mediu ? '1' : '0'}/2</b></div>
        {atual && <small role="status">{q.motivo || (n.escolha_v && (!mandato(e) || q.custo > (n.teto_h ?? 0)) ? 'O conselho aguarda mandato e orçamento.' : 'A próxima tentativa ocorre no fechamento anual, se houver verba.')}</small>}
        <Acao {...props} op={{ acao:'oficina', id:atual ? 0 : id }} nome={atual ? 'Pausar ensaio' : 'Financiar esta hipótese'} forte />
        {!atual && <small>O dinheiro sai de uma empresa a cada tentativa. Ensaios manuais usam autorização própria.</small>}
      </> : <>
        <p>Produto para {RAMOS[p.ramo].nome}. {x ? 'Operação de ' + x.nome + '.' : 'É preciso ter uma unidade do setor.'}</p>
        {m && <><div class="hz-linha"><span>Clientes previstos · {m.nome}</span><b>{m.clientes}</b></div>
          <div class="hz-linha"><span>Preço anual</span><b>{reais(m.preco)}</b></div>
          <div class="hz-linha"><span>Resultado antes de imposto</span><b>{reais(m.saldo)}</b></div>
          {m.falta && <small>{m.falta}</small>}
          {ativa && <p>Última entrega · {x?.n.atendidos_v ?? 0} clientes</p>}</>}
        {!x ? <button onClick={props.servicos}>Ir aos serviços ›</button> :
          <Acao {...props} op={{ acao:'produzir',id,retirar:ativa }} nome={ativa ? 'Encerrar a produção' : (x.n.produto_v ? 'Substituir linha' : 'Lançar produto') + ' · ' + reais(p.custo)} forte />}
      </>}
      <Causas vida={e} padrao={new RegExp('^(oficina|oferta|linha):' + id + '$')} />
    </article>
    <details class="hz-bloco"><summary>Destino das vendas · {destino(e)[0]}</summary>
      <p>Os oito países fictícios usam a diplomacia dos blocos. A escolha vale para os produtos da oficina.</p>
      {MERCADOS.map(([nome,bloco,,frete,setor],i) => <div class="hz-item" key={nome}>
        <small>{e.entidades[bloco]?.nome} · {setor} · frete {frete}%</small>
        <button disabled={!!barreira(e,i) || !!e.pendente} aria-pressed={(n.porto_v ?? 0) === i} onClick={() => props.aoOperar({tipo:'horizonte',acao:'porto',indice:i})}>{nome}</button>
        {barreira(e,i) && <small>{barreira(e,i)}</small>}
      </div>)}
    </details>
    {sisicAtivo(e) && <article class="hz-bloco"><h4>Mandato da oficina</h4>
      <p>O conselho usa a sobra do teto de pesquisa para testar novos produtos. Pode abrir linhas e negociar no bairro.</p>
      <Acao {...props} op={{ acao:'automatico',sim:!mandato(e) }} nome={mandato(e) ? 'Assumir novos projetos' : 'Autorizar o SISIC'} />
    </article>}
  </>;
}

export function Expedicao(props: Props) {
  const e = props.vida;
  const m = missao(e);
  const n = pais(e).n;
  return <article class="hz-bloco">
    <small class="hz-tag">Programa de pesquisa · {e.ano}</small>
    <h3>{m.titulo}</h3><p>{m.cena}</p>
    <div class="hz-linha"><span>Cota anual do grupo</span><b>{reais(m.anual)}</b></div>
    <progress aria-label="Etapas de engenharia" value={m.feitas} max={m.meta} />
    <small>{m.feitas} de {m.meta} etapas · {n.dados_v ?? 0} evidências · {(n.potencia_v ?? 0)/1000} kW instalados</small>
    {m.falta && <p class="hz-fala">{m.via ? 'Verba suspensa' : 'Próximo passo'} · {m.falta}.</p>}
    {m.via ? <>
      <p>O aporte sai de {m.x?.nome || 'uma empresa operacional'} por ano de teste. Falhas custam recursos.</p>
      <Acao {...props} op={{ acao:'missao',via:'pausa' }} nome="Suspender aportes" />
    </> : !m.falta && <>
      <Acao {...props} op={{ acao:'missao',via:'reserva' }} nome={m.a} />
      <Acao {...props} op={{ acao:'missao',via:'dados' }} nome={m.b} />
      <Acao {...props} op={{ acao:'missao',via:'dupla' }} nome="Manter as duas frentes" forte />
    </>}
    {m.via && <p class="hz-fala" role="status">{e.historico.findLast(h => h.ref === 'missao:obra')?.texto}</p>}
    <small>Financie a pesquisa no ano atual. As viagens distantes e o destino do universo continuam sendo projeções.</small>
    {!!n.formados_v && <small>Linha das Dez · {n.formados_v} técnicos formados. {n.formados_v>=8?'Já há uma equipe de manutenção.':'Faltam '+(8-n.formados_v)+' para manter as baterias.'}</small>}
    <Memoria vida={e} />
    <Causas vida={e} padrao={/^(missao:|horizonte:missao)/} />
  </article>;
}

export function Assembleia(props: Props) {
  const e = props.vida;
  const [via,ver] = useState(1);
  const n = pais(e).n;
  const v = simularPrograma(e,via);
  const pauta = Number(eu(e).t.pauta_v || 0);
  return <details class="hz-bloco">
    <summary>Orçamento do bairro</summary>
    <p>Vigente · {PROGRAMAS[n.programa_v ?? 0]![0]}</p>
    {n.programa_v ? <small>Ano {n.exercicio_v} de 3 · {n.beneficio_v} atendimentos acumulados</small> : null}
    {pauta ? <>
      <p>Em votação · {PROGRAMAS[pauta]![0]}</p>
      <Acao {...props} op={{acao:'assembleia',via:0}} nome="Retirar da pauta" />
    </> : <>
      <label>Escolher proposta
        <select value={via} onChange={ev => ver(+ev.currentTarget.value)}>
          {PROGRAMAS.slice(1).map(([nome],i) => <option key={nome} value={i+1}>{nome}</option>)}
        </select>
      </label>
      <p>{PROGRAMAS[via]![2]}</p>
      {via !== 4 && <p>{v.atendidos} de {v.inscritos} vagas · {reais(v.orcamento)} por ano. A comunidade pode interromper o contrato.</p>}
      <p>Apoio estimado · {v.apoio}%</p>
      <Acao {...props} op={{acao:'assembleia',via}} nome="Submeter à votação" forte />
    </>}
    <Causas vida={e} padrao={/^assembleia:/} />
  </details>;
}

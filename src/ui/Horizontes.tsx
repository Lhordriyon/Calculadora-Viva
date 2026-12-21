import { useLayoutEffect, useRef, useState } from 'preact/hooks';
import { empresasDe } from '../motor/campos.ts';
import { motivoParaNaoOperar, type Operacao } from '../motor/carteira.ts';
import type { Conteudo } from '../motor/conteudo.ts';
import { lugarLivre } from '../motor/empresa.ts';
import { futuro, kardashev } from '../motor/eras.ts';
import { DECISOES, PERGUNTAS, CADEIRAS, ENSAIOS, FAMILIAS, PASTAS, PLANOS, RAMOS, RAMO_IDS, ROTINAS, ensaio, type Familia, type Ramo, type Rotina } from '../motor/fronteiras.ts';
import { capital, motivoDoRamo, podeProjetar, type EscolhaH } from '../motor/horizontes.ts';
import { cadeira, candidatas, descobriu, dinheiroLivre, emCurso, eu, faltam, pais, passos, prontas, teto, unidade } from '../motor/laboratorio.ts';
import { sisicAtivo } from '../motor/mandato-sisic.ts';
import { REGIOES, adesao, anuidade, apoioLocal, concierge, convite, convenios, ficha, participacao, plano, preco, rosto, type Regiao } from '../motor/rede.ts';
import { perspectivas } from '../motor/sisic.ts';
import { formatarDinheiro as reais } from '../motor/texto.ts';
import type { EstadoVida } from '../motor/tipos.ts';
import { Assembleia, Bairro, Expedicao, Oficina } from './Impacto.tsx';
import { Folha } from './Folha.tsx';

const tarifa = (n: number) => 'R$ ' + n.toLocaleString('pt-BR');
const ABAS = ['Ciência', 'Vida', 'Mundo', 'Cosmos'] as const;
type Aba = typeof ABAS[number];
interface Props {
  vida: EstadoVida;
  conteudo: Conteudo;
  aoOperar: (op: Operacao) => void;
}
type Painel = Props & { ir: (aba: Aba) => void };

export function Portal({ abrir, vida }: { abrir: () => void; vida: EstadoVida }) {
  if (!vida.vivo || vida.idade < 18) return null;
  const atual = emCurso(vida);
  return <button type="button" class="hz-portal" onClick={abrir}>
    <span aria-hidden="true">✦</span><span><b>Horizontes</b>
      <small>{atual ? atual.p.nome + ' · ' + passos(vida, atual.p.id) + '/' + atual.p.meta : 'Ciência, vida e civilização'}</small>
    </span><span aria-hidden="true">›</span>
  </button>;
}

function Fazer({ vida, conteudo, aoOperar, op, texto, principal, compacto }: Props & { op: EscolhaH; texto: string; principal?: boolean; compacto?: boolean }) {
  const ordem = { tipo: 'horizonte' as const, ...op };
  const motivo = motivoParaNaoOperar(vida, conteudo, ordem);
  return <div class="hz-acao">
    <button type="button" class={principal ? 'hz-fazer' : ''} disabled={!!motivo} onClick={() => aoOperar(ordem)} title={motivo ?? ''}>{texto}</button>
    {motivo && !compacto && <small>{motivo}</small>}
  </div>;
}

function Ceu({ aba }: { aba: Aba }) {
  return <svg class="hz-ceu" viewBox="0 0 160 115" aria-hidden="true" focusable="false">
    <defs>
      <radialGradient id="hz-luz" cx=".22" cy=".14" r=".84">
        <stop stop-color={aba === 'Cosmos' ? '#ffcc8a' : '#bdf9df'} />
        <stop offset=".37" stop-color={aba === 'Cosmos' ? '#b97159' : '#46b8b3'} />
        <stop offset="1" stop-color="#102337" />
      </radialGradient>
    </defs>
    {Array.from({ length: 23 }, (_, i) => <circle key={i} cx={(i * 59) % 159} cy={(i * i * 83) % 109} r={i % 3 ? .6 : 1.2} fill="#f3dfbb" />)}
    <circle cx="98" cy="66" r="44" fill="url(#hz-luz)" />
    {aba === 'Cosmos' && <circle cx="98" cy="66" r="35" fill="#070f1d" />}
    <g transform="rotate(-24 98 66)" fill="none" stroke="#f6d490">
      <path d="M54 53 C-12 62 17 92 98 92 S207 62 142 53" />
      <ellipse cx="98" cy="66" rx="84" ry="37" stroke-opacity=".36" />
      <circle cx="42" cy="38" r="4" fill="#fff3cf" />
    </g>
  </svg>;
}

export function Horizontes(props: Props & { aoFechar: () => void; inicial: Aba; empresas: () => void }) {
  const e = props.vida;
  const [aba, ir] = useState<Aba>(props.inicial);
  const [pagina, ver] = useState('Pesquisa');
  const menu = useRef<HTMLElement>(null);
  useLayoutEffect(() => { menu.current?.parentElement?.scrollTo(0, 0); }, [aba, pagina]);
  const total = prontas(e).length;
  const frase = {
    Ciência: total ? total + (total === 1 ? ' descoberta' : ' descobertas') : 'A primeira pista',
    Vida: eu(e).nome,
    Mundo: convenios(e).length + ' de 5 territórios',
    Cosmos: futuro(e).ciclo ? 'Outro universo' : 'Além da Terra',
  }[aba];
  return <Folha id="titulo-horizontes" titulo="Horizontes" classe="horizontes" aoFechar={props.aoFechar}>
    <nav ref={menu} class="financas-nav" aria-label="Explorar Horizontes">{ABAS.map(a =>
      <button key={a} type="button" aria-pressed={aba === a} onClick={() => ir(a)}>{a}</button>)}</nav>
    <div class="hz" key={aba}>
      {!(aba === 'Ciência' && pagina !== 'Pesquisa') && <header class="hz-capa"><Ceu aba={aba} />
        <small>{aba === 'Cosmos' ? 'Missões e projeções' : 'SISIC · ' + e.ano}</small><h3>{frase}</h3>
        <span>{aba === 'Ciência' ? reais(pais(e).n['investido_h'] ?? 0) + ' em pesquisa' :
          aba === 'Vida' ? e.idade + ' anos · ' + e.entidades['lugar']?.nome :
          aba === 'Mundo' ? 'Rede de serviços' : 'Operação e cenários'}</span>
      </header>}
      {e.pendente && <p role="status">Responda ao cartão do ano para tomar decisões.</p>}
      {aba === 'Ciência' && <>
        <div class="v-abas" role="group" aria-label="Projetos">
          {['Pesquisa','Oficina','Bairro'].map(k => <button key={k} type="button" aria-pressed={pagina === k} onClick={() => ver(k)}>{k}</button>)}
        </div>
        {pagina === 'Pesquisa' ? <Ciencia {...props} ir={ir} /> :
          pagina === 'Oficina' ? <Oficina {...props} servicos={() => ir('Vida')} /> : <Bairro {...props} />}
      </>}
      {aba === 'Vida' && <Vida {...props} ir={ir} />}
      {aba === 'Mundo' && <Mundo {...props} ir={ir} />}
      {aba === 'Cosmos' && <>
        <Expedicao {...props} />
        <details class="hz-bloco"><summary>Arquivo de futuros possíveis</summary>
          <p>Simule outras escolhas sem alterar a economia. As projeções antigas ficam aqui.</p>
          <Cosmos {...props} ir={ir} />
        </details>
      </>}
    </div>
  </Folha>;
}

function Ciencia(props: Painel & { empresas: () => void }) {
  const { vida: e, ir } = props;
  const [id, ver] = useState('');
  const lista = candidatas(e);
  const atual = emCurso(e);
  const leitura = lista.find(x => x.p.id === id) ?? atual ?? lista[0];
  const p = leitura?.p;
  const ativo = atual && atual.p === p;
  const concluidas = prontas(e).sort((a, b) => pais(e).n['ano_' + b.id]! - pais(e).n['ano_' + a.id]!);
  const ultima = concluidas[0];
  const semEmpresa = !empresasDe(e).length;
  return <>
    {ultima && !unidade(e, ultima.ramo) && <button class="hz-convite" onClick={() => ir('Vida')}>Disponível · {RAMOS[ultima.ramo].nome} ›</button>}
    {p && leitura ? <article class="hz-bloco">
      <small class="hz-tag">{ativo ? (teto(e) ? 'Escolha do SISIC' : 'Em pesquisa') : id && id === p.id ? 'Projeto' : 'Sugestão do conselho'}</small>
      <h3>{p.nome}</h3><p>{p.pergunta}</p>
      <div class="hz-linha"><span>Entrega</span><b>{p.entrega}</b></div>
      <div class="hz-linha"><span>Por tentativa</span><b>{reais(leitura.custo)}</b></div>
      <div class="hz-linha"><span>Risco de falha</span><b>{leitura.risco}%</b></div>
      <progress aria-label="Medições" value={passos(e, p.id)} max={p.meta} />
      <small>{passos(e, p.id)} de {p.meta} medições · até {leitura.passo} por ano</small>
      {semEmpresa ? <button class="hz-fazer" onClick={props.empresas}>Abrir minha empresa</button> : ativo ?
        <><p>{leitura.motivo || 'Avance um ano para testar com o caixa de ' + leitura.empresa?.nome + '.'}</p>
          <Fazer {...props} op={teto(e) ? { acao: 'mandato', teto: 0 } : { acao: 'estudar', id: '' }} texto="Pausar pesquisa" /></> :
        <Fazer {...props} principal op={{ acao: 'estudar', id: p.id }} texto={atual || teto(e) ? 'Trocar para este projeto' : 'Iniciar pesquisa'} />}
      {eu(e).t['relatorio_h'] && <p class="hz-fala" role="status">{eu(e).t['relatorio_h']}</p>}
      <details><summary>Por que investir aqui?</summary>
        <p>{leitura.urgencia ? 'A saúde pede atenção. ' : ''}{leitura.portas ? 'Abre caminho para ' + ENSAIOS.filter(x => x.precisa.includes(p.id)).map(x => x.nome).join(' e ') + '.' : 'O resultado vai direto para a linha de serviços.'}</p>
        {leitura.empresa && <p>{leitura.empresa.nome} tem {reais(leitura.disponivel)} acima da reserva. Cada tentativa usa caixa, inclusive se falhar. {leitura.apoio && 'A pesquisa pública reduz o custo em 10%. '}{leitura.cadeia && 'A equipe do ramo economiza 15%.'}</p>}
        {teto(e) > 0 && <small>Escolher um projeto manualmente suspende a seleção automática.</small>}
      </details>
    </article> : <button class="hz-fazer" onClick={() => ir('Cosmos')}>Explorar o futuro do consórcio</button>}
    {lista.length > 1 && <details class="hz-bloco"><summary>Outras prioridades · {lista.length - 1}</summary>
      {lista.filter(x => x.p !== p).map(x => <button key={x.p.id} onClick={ev => {
        ver(x.p.id);
        ev.currentTarget.closest('.folha-corpo')?.scrollTo(0, 0);
      }}>{x.p.nome} · {reais(x.custo)}</button>)}
    </details>}
    <Decisoes {...props} />
    <Conselho {...props} />
    <details class="hz-bloco"><summary>Diário de descobertas · {concluidas.length}/{ENSAIOS.length}</summary>
      {concluidas.map(x => <details key={x.id}><summary>{pais(e).n['ano_' + x.id]} · {x.nome}</summary><p>{x.cena}</p><small>{x.entrega}</small></details>)}
      {ENSAIOS.filter(x => faltam(e, x).length).map(x => <p key={x.id}><b>{x.nome}</b><small>Falta concluir {faltam(e, x).map(a => ensaio(a)!.nome).join(' e ')}.</small></p>)}
    </details>
  </>;
}

function Decisoes(props: Painel) {
  const e = props.vida;
  const disponiveis = PERGUNTAS.filter(x => descobriu(e, x) && (x !== 'ciclo' || !pais(e).n['era'] || pais(e).n['via_ciclo']));
  if (!disponiveis.length) return null;
  const faltam = disponiveis.filter(id => !pais(e).n['via_' + id]).length;
  return <details class="hz-bloco"><summary>{faltam ? 'Sua decisão · ' + faltam + (faltam === 1 ? ' proposta' : ' propostas') : 'Legado das decisões'}</summary>
    <small>Estas escolhas passam para a próxima geração. Você também pode deixá-las em aberto.</small>
    {disponiveis.map(id => {
      const d = DECISOES[id];
      const via = pais(e).n['via_' + id] ?? 0;
      return <details key={id}><summary>{d.titulo}</summary>
        {via ? <><b>{d.escolhas[via - 1]?.[0]}</b><p>{d.respostas[via - 1]}</p><small>{d.escolhas[via - 1]?.[1]}</small></> : <>
          <p>{d.fala}</p>
          {([0, 1] as const).map(v => <div key={v}>
            <small>{d.escolhas[v][1]}</small>
            <Fazer {...props} op={{ acao: 'legado', id, via: v }} texto={d.escolhas[v][0]} />
          </div>)}
        </>}
      </details>;
    })}
  </details>;
}

function Conselho(props: Painel & { empresas: () => void }) {
  const e = props.vida;
  const sugestao = candidatas(e)[0];
  return <details class="hz-bloco"><summary>Conselho · {7 + PASTAS.filter(x => cadeira(e, x)).length} cadeiras</summary>
    {sugestao && <p class="hz-fala">Ciência propõe {sugestao.p.nome}. {sugestao.motivo ? 'Finanças aguarda caixa livre.' : 'Finanças autoriza ' + reais(sugestao.custo) + ' sem consumir a reserva.'}</p>}
    <h4>Pesquisa automática</h4>
    {sisicAtivo(e) ? <>
      <p>O conselho escolhe uma tentativa por ano, dentro do teto. Você continua decidindo sobre sua vida.</p>
      <div class="hz-opcoes">{[0, 2000, 6000, 12000].map(v => <button type="button" key={v} disabled={!!e.pendente} aria-pressed={teto(e) === v} onClick={() => props.aoOperar({ tipo: 'horizonte', acao: 'mandato', teto: v })}>{v ? reais(v) : 'Manual'}</button>)}</div>
    </> : <button onClick={props.empresas}>Delegar em Empresas ›</button>}
    {teto(e) > 0 && !emCurso(e) && <small>{eu(e).t['relatorio_h'] || 'Seleção pausada até haver caixa e um projeto dentro do teto.'}</small>}
    {sisicAtivo(e) && <><h4>Novos serviços</h4>
      <p>Até uma linha por ano. Usar uma empresa do setor é gratuito. Uma subsidiária ou um departamento novo usa {reais(capital)} do caixa livre, além do teto de pesquisa.</p>
      <Fazer {...props} op={{ acao: 'incubar', permitir: eu(e).t['incubar_h'] !== 'sim' }} texto={eu(e).t['incubar_h'] === 'sim' ? 'Retomar abertura de serviços' : 'Autorizar abertura automática'} /></>}
    <details><summary>As sete cadeiras originais</summary>{perspectivas.map(([nome, pasta]) => <p key={nome}><b>{nome}</b> · {pasta}</p>)}</details>
    <h4>Novas cadeiras</h4>
    {PASTAS.map(pasta => <div key={pasta} class="hz-item"><b>{CADEIRAS[pasta].pasta}</b><small>{CADEIRAS[pasta].efeito}</small>
      <Fazer {...props} op={{ acao: 'cadeira', pasta }} texto={(cadeira(e, pasta) ? 'Dispensar ' : 'Convidar ') + CADEIRAS[pasta].nome} />
    </div>)}
  </details>;
}

function Vida(props: Painel) {
  const e = props.vida;
  const guia = concierge(e);
  const passeio = convite(e);
  const lista = RAMO_IDS.filter(r => unidade(e, r) || !motivoDoRamo(e, r));
  return <>
    {plano(e, 'vida') > 0 && <article class="hz-bloco">
      <small class="hz-tag">{guia.mulher ? 'Sua' : 'Seu'} concierge · {guia.idade} anos</small>
      <h3>{guia.nome}</h3>
      <p class="hz-fala">{guia.texto}</p>
      {eu(e).n['ano_guia'] === e.ano && (eu(e).n['convite_h'] === e.ano ?
        <p role="status">{e.historico.findLast(x => x.ref === 'horizonte:passeio')?.texto}</p> :
        <><h4>{passeio.programa}</h4><small>Experiência incluída neste ano</small>
          {passeio.pessoa && <Fazer principal {...props} op={{ acao: 'passeio', junto: true }} texto={'Convidar ' + passeio.pessoa.nome} />}
          <Fazer {...props} op={{ acao: 'passeio', junto: false }} texto="Tirar um tempo para mim" />
        </>)}
      <details><summary>Personalizar minha rotina</summary>
        <div class="hz-opcoes">{(Object.keys(ROTINAS) as Rotina[]).filter(x => x !== 'estilo' || descobriu(e, 'pele')).map(estilo =>
          <button key={estilo} aria-pressed={(eu(e).t['rotina_h'] || 'livre') === estilo} disabled={!!e.pendente} onClick={() => props.aoOperar({ tipo: 'horizonte', acao: 'rotina', estilo })}>{ROTINAS[estilo]}</button>)}</div>
        {eu(e).t['diario_h'] && <small>Última experiência · {eu(e).t['diario_h']}</small>}
      </details>
    </article>}
    <section class="hz-bloco">
      <h3>Seus serviços</h3>
      <p>A cobrança sai da sua conta pessoal ao avançar o ano. Sem saldo, o serviço é encerrado.</p>
      <div class="hz-linha"><span>Por ano</span><b>{tarifa(anuidade(e))}</b></div>
      {lista.map(r => <Servico key={r} {...props} ramo={r} />)}
      {lista.length < RAMO_IDS.length && <details><summary>Serviços para descobrir</summary>
        {RAMO_IDS.filter(r => !lista.includes(r)).map(r => <p key={r}><b>{RAMOS[r].nome}</b><small>{motivoDoRamo(e, r)}</small></p>)}
        <button onClick={() => props.ir('Ciência')}>Ver pesquisas ›</button>
      </details>}
    </section>
    <PlanejarFamilia {...props} />
    <details class="hz-bloco"><summary>Imagem pública</summary>
      <p>{rosto(e) ? eu(e).nome + ' representa a missão do SISIC.' : 'Você está nos bastidores.'} Como porta-voz, sua popularidade afeta as consultas e a procura por serviços.</p>
      <Fazer {...props} op={{ acao: 'rosto' }} texto={rosto(e) ? 'Sair de cena' : 'Representar o SISIC'} />
    </details>
  </>;
}

function Servico(props: Painel & { ramo: Ramo }) {
  const { vida: e, ramo } = props;
  const dados = RAMOS[ramo];
  const x = unidade(e, ramo);
  const grupo = empresasDe(e).sort((a, b) => dinheiroLivre(e, b) - dinheiroLivre(e, a));
  const [mae, escolher] = useState('');
  const controladora = grupo.find(a => a.id === mae) ?? grupo[0];
  const opcoes = grupo.filter(a => !a.q['holding'] && !a.t['nucleo'] && (a.t['setor'] === dados.setor || !lugarLivre(e)));
  const atual = plano(e, ramo);
  const explicacoes = {
    vida: 'Cada nível acrescenta 1 ponto à atividade escolhida. Pessoal inclui Pulso e Integral inclui o ateliê após as descobertas.',
    fabrica: 'Íris ajuda nos estudos. Com o robô em casa, sobra tempo para se divertir.',
    cidade: 'O acesso a serviços locais melhora o cuidado com a saúde.',
    rede: 'Sua curadoria de viagens amplia as experiências de lazer.',
  };
  return <details>
    <summary>{dados.nome} · {atual ? PLANOS[atual] : x ? 'Assinar' : 'Abrir'}</summary>
    {x ? <>
      <b>{x.nome}</b><small>{x.n['clientes_h'] ?? 0} clientes externos · {dados.produto}</small>
      <p>{explicacoes[ramo]}</p>
      {(ramo === 'vida' ? [1, 2, 3] : [1]).filter(v => v !== atual).map(nivel =>
        <Fazer key={nivel} {...props} op={{ acao: 'plano', ramo, nivel }} texto={(ramo === 'vida' ? PLANOS[nivel] : 'Assinar') + ' · ' + tarifa(preco(ramo, nivel)) + '/ano'} />)}
      {atual > 0 && <Fazer {...props} op={{ acao: 'plano', ramo, nivel: 0 }} texto="Cancelar assinatura" />}
    </> : controladora ? <>
      <label>Capital da empresa
        <select value={controladora.id} onChange={ev => escolher(ev.currentTarget.value)}>{grupo.map(a =>
          <option value={a.id} key={a.id}>{a.nome} · {reais(dinheiroLivre(e, a))} livres</option>)}</select>
      </label>
      <Fazer principal {...props} op={{ acao: 'abrir', ramo, mae: controladora.id }} texto={'Abrir subsidiária · ' + reais(capital)} />
      {opcoes.length > 0 && <details><summary>Usar uma empresa do grupo</summary>
        <p>Uma especialidade por empresa. No mesmo setor, sem novo aporte. A operação atual continua.</p>
        {opcoes.map(a => <Fazer key={a.id} {...props} op={{ acao: 'especializar', ramo, empresa: a.id }} texto={a.t['setor'] === dados.setor ? 'Usar ' + a.nome : 'Criar departamento em ' + a.nome + ' · ' + reais(capital)} />)}
      </details>}
    </> : <p>Abra uma empresa em Dinheiro para prestar esse serviço.</p>}
    {ramo === 'cidade' || ramo === 'rede' ? <button onClick={() => props.ir('Mundo')}>Ver convênios ›</button> : null}
  </details>;
}

function PlanejarFamilia(props: Props) {
  const e = props.vida;
  const [via, mudar] = useState<Familia>('adocao');
  const [anos, prazo] = useState(2);
  const atual = eu(e).t['via_h'] as Familia;
  return <details class="hz-bloco">
    <summary>{atual ? FAMILIAS[atual] + ' · ' + eu(e).n['ano_familia'] : 'Planejar a família'}</summary>
    {atual ? <>
      <p>A decisão será revista em {eu(e).n['ano_familia']}. Mudanças na família ou a recusa do par interrompem o plano.</p>
      <Fazer {...props} op={{ acao: 'familia', via: '', anos: 0 }} texto="Cancelar plano familiar" />
    </> : <>
      <p>Você decide quando tentar. A chegada depende das circunstâncias e da concordância de quem participa. Um filho acrescenta R$ 12 mil às despesas do ano.</p>
      <label>Caminho<select value={via} onChange={ev => {
        const valor = ev.currentTarget.value as Familia;
        mudar(valor);
        if (valor === 'adocao' && anos < 2) prazo(2);
      }}>{Object.entries(FAMILIAS).map(([chave, nome]) => <option key={chave} value={chave}>{nome}</option>)}</select></label>
      <label>Quando<select value={anos} onChange={ev => prazo(Number(ev.currentTarget.value))}>{[1, 2, 3, 5].filter(v => via !== 'adocao' || v >= 2).map(v =>
        <option value={v} key={v}>{e.ano + v} · aos {e.idade + v} anos</option>)}</select></label>
      <Fazer principal {...props} op={{ acao: 'familia', via, anos }} texto="Guardar plano" />
    </>}
  </details>;
}

function Mapa({ e, ativo }: { e: EstadoVida; ativo: Regiao }) {
  const pontos = [[105, 83], [62, 32], [238, 42], [161, 31], [253, 94]];
  return <svg class="hz-mapa" viewBox="0 0 300 130" role="img" aria-label="Rede de convênios sobre o mapa do mundo">
    <defs><pattern id="hz-grade" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M0 20V0H20" stroke="#264456" fill="none" /></pattern></defs>
    <rect width="300" height="130" fill="url(#hz-grade)" />
    <image href={import.meta.env.BASE_URL + 'terra.svg'} width="300" height="130" />
    {pontos.map(([x, y], i) => {
      const regiao = REGIOES[i]!;
      const conectada = !!adesao(e, regiao);
      return <g key={i}>
        {i > 0 && <path fill="none" stroke={conectada ? '#64e3c4' : '#8ea6b2'} strokeDasharray={conectada ? '' : '3 4'} d={'M109 87 Q' + x + ' 12 ' + x + ' ' + y} />}
        <circle cx={x} cy={y} r={ativo === regiao ? 7 : 4} stroke={ativo === regiao ? '#ffce78' : '#e5f3ff'} stroke-width="2" fill={conectada ? '#64e3c4' : '#112839'} />
        <text x={x} y={y! + 17} text-anchor="middle" font-size="10" fill="#fff">{['Brasil', 'Norte', 'Celeste', 'Liga', 'Pacto'][i]}</text>
      </g>;
    })}
  </svg>;
}
function Mundo(props: Painel) {
  const { vida: e, conteudo: c } = props;
  const [id, ir] = useState<Regiao>('pais');
  const info = ficha(e, c, id);
  const consulta = eu(e).t['consulta_h'];
  const local = e.entidades[id]!;
  return <>
    <section class="hz-bloco">
      <Mapa e={e} ativo={id} />
      <small>Base Natural Earth · posições fictícias dos blocos</small>
      <label>Território<select value={id} onChange={ev => ir(ev.currentTarget.value as Regiao)}>{REGIOES.map(r =>
        <option key={r} value={r}>{e.entidades[r]?.nome} · {adesao(e, r)}%</option>)}</select></label>
      <div class="hz-linha"><span>Adesão ao piloto</span><b>{adesao(e, id)}%</b></div>
      <progress aria-label="Adesão voluntária" value={adesao(e, id)} max={100} />
      {consulta ? <><p>Votação no próximo ano · {consulta === 'carta' ? 'Gestão participativa' : e.entidades[consulta]?.nome}.</p>
        <Fazer {...props} op={{ acao: 'consulta', local: '' }} texto="Retirar proposta" /></> :
        !adesao(e, id) ? <>
          <p>Apoio estimado em {apoioLocal(e, id)}%. A comunidade decide por maioria e pode sair.</p>
          <Fazer principal {...props} op={{ acao: 'consulta', local: id }} texto="Propor convênio" />
        </> : <small>O convênio é revisto todo ano. Crises e incidentes de segurança podem afastar participantes.</small>}
      <details><summary>Governo e sociedade</summary>
        <p>{info.forma} · {info.linha}</p><p>{info.cargo} · {info.lider}</p>
        <small>Perfil narrativo · {info.cultura}. Crença individual não entra no cálculo de adesão.</small>
        {id === 'pais' ? <>
          <div class="hz-linha"><span>População</span><b>{Math.round(local.n['populacao'] ?? 0).toLocaleString('pt-BR')}</b></div>
          <div class="hz-linha"><span>PIB anual</span><b>{reais(local.n['pib'] ?? 0)}</b></div>
          <div class="hz-linha"><span>Saúde pública</span><b>{Math.round(local.n['saude'] ?? 0)}/100</b></div>
        </> : <p>Relação com o Brasil · {Math.round(local.n['relacao'] ?? 0)}/100</p>}
        <p>Crescimento · {(local.n['crescimento'] ?? 0).toFixed(1).replace('.', ',')}%</p>
      </details>
    </section>
    {id === 'pais' && <Assembleia {...props} />}
    <details class="hz-bloco"><summary>Decisões da comunidade</summary>
      <p>Etapa {participacao(e)} de 2. A primeira votação abre assembleias locais. A segunda permite decidir prioridades da educação. A empresa continua prestadora de serviços.</p>
      <p>O atendimento beneficia a saúde. As assembleias ampliam o efeito na educação conforme a adesão.</p>
      {descobriu(e, 'mata') && <small>{pais(e).n['habitat_h'] ?? 0} trechos de habitat recuperados.</small>}
      {!consulta && participacao(e) < 2 && <Fazer {...props} op={{ acao: 'consulta', local: 'carta' }} texto="Propor votação no Brasil" />}
    </details>
  </>;
}

function Cosmos(props: Painel) {
  const e = props.vida;
  const f = futuro(e);
  const bloqueio = podeProjetar(e);
  return <article class="hz-bloco">
    <small class="hz-tag">{f.ciclo ? 'Ficção livre' : f.etapa >= 6 ? 'Ficção especulativa' : 'Cenário de ficção científica'}</small>
    <h3>{f.era.titulo}</h3>
    {f.watts > 0 && <div class="hz-linha"><span>Kardashev · {kardashev(f.watts).toFixed(3).replace('.', ',')}</span><b>{f.watts.toExponential(2).replace('.', ',')} W</b></div>}
    {f.memoria && <p class="hz-fala" role="status">{f.memoria}</p>}
    {bloqueio ? <><p>Para simular as primeiras cidades orbitais, {bloqueio}. Seu personagem continua em {e.ano}.</p>
      <button class="hz-fazer" onClick={() => props.ir(descobriu(e, 'orbita') ? 'Mundo' : 'Ciência')}>Ver próximo passo ›</button></> : <>
      {!f.etapa && !pais(e).n['via_ciclo'] && <button onClick={() => props.ir('Ciência')}>Antes de partir · escolher a carga em Ciência ›</button>}
      <p>{f.era.cena}</p>
      <small>{f.era.prazo} · seu personagem continua em {e.ano}</small>
      <div class="hz-linha"><b>Reserva {f.margem}</b><b>Evidência {f.dados}</b></div>
      {f.falta && <p>{f.falta}</p>}
      {([0, 1] as const).map(opcao => {
        const [nome, , m, d] = f.era.opcoes[opcao];
        return <div key={opcao}>
          <Fazer {...props} op={{ acao: 'era', opcao }} texto={nome} compacto={!!f.falta} />
          <small>Reserva {m > 0 ? '+' : ''}{m} · Evidência {d > 0 ? '+' : ''}{d}</small>
        </div>;
      })}
      {(f.falta || f.margem < 4 || f.dados < 3) && <Fazer principal {...props} op={{ acao: 'era', opcao: 2 }} texto="Reorganizar a expedição" />}
    </>}
    <details><summary>Como ler a escala</summary>
      <p>A escala mede potência. O ponto de partida usa a oferta mundial de energia de 2024, 592 exajoules divididos pelos segundos do ano. Cada salto de 0,1 equivale a dez vezes mais potência.</p>
      <small>Fonte · Energy Institute, Statistical Review 2025. Os valores futuros são hipóteses do jogo. Uma saída para a morte térmica pertence à ficção.</small>
    </details>
  </article>;
}

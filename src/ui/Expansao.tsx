/**
 * A folha Expansão: o que a empresa faz no mundo, na ciência, no espaço e com o dinheiro que sobra. Cinco abas, do simples
 * ao fundo: "Agora" diz o próximo passo e de onde vem e para onde vai o dinheiro; as outras abrem um assunto por vez, e
 * o detalhe de cada país, pesquisa ou lugar só aparece quando se toca nele.
 */
import { useState } from 'preact/hooks';
import { custoDoFeito, custoNoEspaco, FEITOS, marteEspera, moradoresDe, motivoEspaco, nivelNoEspaco, rendaDoEspaco, vezesDoFeito } from '../motor/alem.ts';
import { empresasDe } from '../motor/campos.ts';
import { bonusDaPesquisa, contatoNoCusto, custoDoLaboratorio, custoDoPasso, defArea, faltaAntes, geracaoDa, linhaEscolhida, linhasProntas, maisAdiantada, minuscula, O_QUE_MUDA, PASSOS_DA_LINHA, PASSOS_POR_LABORATORIO, passosDa, passosDados, ritmoDosLaboratorios, VERBAS, verbaDaCiencia, previsaoDaCiencia } from '../motor/ciencia.ts';
import type { AreaDaCiencia, DefNacao } from '../motor/esquema.ts';
import { anosPagos, OBRAS_DE_GERACAO, obraDePe, obraPronta, parcelaDaObra } from '../motor/geracao.ts';
import { caixaParaJuntar } from '../motor/capital.ts';
import { avancoDa, donaDasFrentes, livreDe, oQueTemNasFrentes, num, operadora, txt } from '../motor/frentes.ts';
import { ALCADAS, blocoDa, chefeDa, contaDa, daNacao, FE, oQueFalta, paisRico, pessoas, genteAtendida, IDEOLOGIA, PASSOS, podemComandar, posturaDe, POSTURAS, REGIME, regimeDe, rendimentoDa, retratoDoMundo, SERVICO, TETOS, tetoDaExpansao, vendaDa, type Alcada, type Postura } from '../motor/nacoes.ts';
import type { Proximo } from '../motor/proximos.ts';
import { capitalizar, formatarDinheiro as reais } from '../motor/texto.ts';
import type { EstadoVida } from '../motor/tipos.ts';
import { BrincarDeDeus } from './Dinheiro.tsx';
import { Escolha, Fazer, Passos, ProximosPassos, type PropsDaFrente } from './Fazer.tsx';
import { Folha } from './Folha.tsx';
import { Portal } from './Horizontes.tsx';

const ABAS = ['Agora', 'Mundo', 'Ciência', 'Espaço', 'Feitos'] as const;
type Aba = (typeof ABAS)[number];
const ABA_DE: Partial<Record<Proximo['aba'], Aba>> = { mundo: 'Mundo', ciencia: 'Ciência', espaco: 'Espaço', feitos: 'Feitos' };
const pct = (v: number): string => `${(v * 100).toLocaleString('pt-BR', { maximumFractionDigits: v < 0.1 ? 1 : 0 })}%`;
const quantos = (n: number, um: string, muitos: string): string => `${n.toLocaleString('pt-BR')} ${n === 1 ? um : muitos}`;

/** De onde veio e para onde foi o dinheiro da empresa que paga, nas frentes, do último ano inteiro. */
const RAZOES: Record<string, [entra: string, sai: string]> = {
  nacao: ['Operações lá fora', 'Abrir e ampliar países'],
  indenizacao: ['Indenizações', 'Indenizações'],
  patente: ['Patentes', 'Patentes'],
  pesquisa: ['Pesquisa', 'Pesquisa'],
  espaco: ['Operações no espaço', 'Obras no espaço'],
  licitacao: ['Contratos com o governo', 'Fazer as obras públicas'],
  feito: ['Feitos', 'Grandes feitos'],
  parado: ['Imposto', 'Imposto do dinheiro parado'],
  salario: ['Salários', 'Quem comanda as regiões'],
};
function dinheiroDoAno(vida: EstadoVida, id: string): { nome: string; valor: number }[] {
  const soma = new Map<string, number>();
  for (let i = vida.historico.length - 1; i >= 0 && vida.historico[i]!.ano >= vida.ano - 1; i--)
    for (const m of vida.historico[i]!.mudancas ?? []) {
      if (m.c !== `${id}.caixa` || m.d === undefined || !m.r || !(m.r in RAZOES)) continue;
      const nome = RAZOES[m.r]![m.d > 0 ? 0 : 1];
      soma.set(nome, (soma.get(nome) ?? 0) + m.d);
    }
  return [...soma].map(([nome, valor]) => ({ nome, valor })).sort((a, b) => b.valor - a.valor);
}

/** O caixa livre espalhado pelo grupo, a um toque da empresa que paga. */
function Juntar(p: PropsDaFrente) {
  const { valor, empresas } = caixaParaJuntar(p.vida);
  const x = operadora(p.vida);
  if (!x || valor < Math.max(10_000, livreDe(p.vida, x) * 0.05)) return null;
  return (
    <div class="empresa-cartao">
      <p>
        Quem paga tem <b>{reais(livreDe(p.vida, x))}</b> livres. Há mais <b>{reais(valor)}</b> livres em {quantos(empresas, 'empresa', 'empresas')} do grupo.
      </p>
      <Fazer {...p} op={{ acao: 'juntar' }} secundario>
        Juntar tudo em {x.nome}
      </Fazer>
      <p class="nota ensina">Cada empresa guarda a reserva dela. O dinheiro continua no grupo.</p>
    </div>
  );
}

function Agora(p: PropsDaFrente & { irPara: (a: Aba) => void }) {
  const { vida, conteudo } = p;
  const x = operadora(vida);
  if (!x)
    return (
      <p class="nota">
        Aqui a sua empresa vai para o mundo, pesquisa e chega ao espaço. Comece abrindo uma empresa no Brasil, em Dinheiro › Empresas.
      </p>
    );
  const minhas = empresasDe(vida).filter((y) => !y.t['pais']);
  const contas = dinheiroDoAno(vida, x.id);
  const m = retratoDoMundo(vida, conteudo);
  const fora = conteudo.frentes.espaco.filter((d) => nivelNoEspaco(vida, d.id) > 0).length;
  return (
    <>
      <ProximosPassos {...p} abas={['mundo', 'ciencia', 'espaco', 'feitos']} aoIr={(a) => p.irPara(ABA_DE[a] ?? 'Agora')} />
      <fieldset class="grupo">
        <legend>O dinheiro</legend>
        <p class="meta">
          Quem paga: <b>{x.nome}</b> · livre para gastar <b>{reais(livreDe(vida, x))}</b>
        </p>
        <p class="nota ensina">O que está livre é o caixa menos a reserva que mantém a empresa de pé. Nada aqui sai da sua conta.</p>
        <Juntar {...p} />
        {minhas.length > 1 && (
          <details>
            <summary>Trocar quem paga</summary>
            {donaDasFrentes(vida) && <p class="nota ensina">É de {x.nome}: {oQueTemNasFrentes(x)}. Se ela for vendida, vai tudo junto. Trocar passa tudo para a outra.</p>}
            <Escolha {...p} titulo="Empresa que paga e recebe" atual={x.id} opcoes={minhas.map((y) => ({ valor: y.id, nome: `${y.nome} (${reais(livreDe(vida, y))})` }))} op={(empresa) => ({ acao: 'operadora', empresa })} />
          </details>
        )}
        {contas.length > 0 && (
          <dl class="fluxo">
            {contas.map((k) => (
              <div key={k.nome}>
                <dt>{k.nome}</dt>
                <dd class={k.valor > 0 ? 'bom' : 'ruim'}>
                  {k.valor > 0 ? 'entrou' : 'saiu'} {reais(Math.abs(k.valor))}
                </dd>
              </div>
            ))}
          </dl>
        )}
        {contas.length > 0 && <p class="nota ensina">Do ano passado para cá.</p>}
      </fieldset>
      <ul class="vagas" aria-label="Assuntos">
        {(
          [
            ['Mundo', m.paises > 0 ? `${quantos(m.paises, 'país', 'países')} de 194 · ${pessoas(m.gente)} atendidas` : 'Levar serviço a quem o Estado não alcança'],
            ['Ciência', passosDados(vida) > 0 ? `${passosDados(vida).toLocaleString('pt-BR')} passos de pesquisa dados` : '300 linhas de pesquisa, e nenhuma acaba'],
            ['Espaço', fora > 0 ? `${quantos(fora, 'lugar', 'lugares')} fora da Terra` : 'Começa pela pesquisa do espaço'],
            ['Feitos', num(vida, 'feitos') > 0 ? `${quantos(num(vida, 'feitos'), 'feito', 'feitos')} até aqui` : 'O que só muito dinheiro faz'],
          ] as [Aba, string][]
        ).map(([nome, frase]) => (
          <li key={nome}>
            <button type="button" class="vaga" onClick={() => p.irPara(nome)}>
              <b>{nome}</b>
              <small>{frase}</small>
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}

// ---------------------------------------------------------------- o mundo

const ALCADA: Record<Alcada, { nome: string; frase: string }> = {
  global: { nome: 'Conselho global', frase: 'Abre regiões novas, uma por ano.' },
  regional: { nome: 'Conselhos regionais', frase: 'Entram no país vizinho, a partir da operação que já existe na região.' },
  local: { nome: 'Gerências de cada país', frase: 'Ampliam o serviço onde a empresa já está.' },
};

function CartaoDoPais({ d, ...p }: PropsDaFrente & { d: DefNacao }) {
  const { vida, conteudo } = p;
  const [saindo, setSaindo] = useState(false);
  const conta = contaDa(vida, conteudo, d);
  const r = REGIME[regimeDe(vida, d)];
  const mae = conteudo.frentes.nacoes.find((x) => x.id === txt(vida, `mae_${d.id}`));
  const bloco = blocoDa(vida, d);
  return (
    <div class="empresa-cartao">
      <p class="nota">
        {pessoas(d.populacao)} · renda de {reais(d.renda * 1000)} por pessoa ao ano · {r.nome}, de linha {IDEOLOGIA[d.ideologia].nome} · {FE[d.fe]}
        {bloco ? ` · membro ${bloco.genero === 'f' ? 'da' : 'do'} ${bloco.nome}` : ''}. {r.jeito}
      </p>
      <p class="nota">
        {paisRico(d) ? 'Onde dá para melhorar' : 'O que o Estado não entrega'}: {d.carencias.map((x) => (paisRico(d) ? SERVICO[x].leva : SERVICO[x].falta)).join(', ')}.{mae ? ` Quem abriu foi a operação ${daNacao(mae, 'da')}.` : ''}
      </p>
      <Passos feitos={conta.passo} total={PASSOS} rotulo="Operação" />
      {conta.passo > 0 && (
        <p>
          Atende <b>{pessoas(genteAtendida(vida, d))}</b> e rende <b>{reais(rendimentoDa(vida, d))}</b> por ano.
        </p>
      )}
      {conta.passo < PASSOS && (
        <>
          <p>
            {conta.passo === 0 ? 'Entrar com' : 'Próximo passo:'} {SERVICO[conta.servico].leva}. Custa <b>{reais(conta.custo)}</b> uma vez e rende <b>{reais(conta.rende)}</b> por ano. Risco de perder um passo: {pct(conta.risco)} ao ano.
          </p>
          <Fazer {...p} op={{ acao: 'nacao', id: d.id }}>
            {conta.passo === 0 ? `Entrar ${daNacao(d, 'na')}` : 'Ampliar'}
          </Fazer>
        </>
      )}
      {conta.passo > 0 &&
        (saindo ? (
          <div class="confirmar">
            <p>Vender a operação {daNacao(d, 'na')} por {reais(vendaDa(vida, d))}?</p>
            <div class="escolhas-origem">
              <Fazer {...p} op={{ acao: 'sair', id: d.id }}>
                Vender
              </Fazer>
              <button type="button" class="botao secundario" onClick={() => setSaindo(false)}>
                Ficar
              </button>
            </div>
          </div>
        ) : (
          <button type="button" class="chip-origem" onClick={() => setSaindo(true)}>
            Vender a operação
          </button>
        ))}
    </div>
  );
}

function Regiao({ id, nome, ...p }: PropsDaFrente & { id: string; nome: string }) {
  const { vida, conteudo } = p;
  const [aberto, setAberto] = useState<string | null>(null);
  const livre = operadora(vida) ? livreDe(vida, operadora(vida)!) : 0;
  const paises = conteudo.frentes.nacoes
    .filter((d) => d.regiao === id)
    .map((d) => ({ d, conta: contaDa(vida, conteudo, d) }))
    .sort((a, b) => b.conta.passo - a.conta.passo || Number(b.conta.custo <= livre) - Number(a.conta.custo <= livre) || b.conta.custo - a.conta.custo);
  const tem = paises.some((x) => x.conta.passo > 0);
  const chefe = chefeDa(vida, id);
  const podem = podemComandar(vida);
  return (
    <div class="regiao">
      {tem && podem.length > 0 && (
        <Escolha
          {...p}
          titulo={`Quem comanda: ${nome}`}
          atual={chefe?.id ?? ''}
          opcoes={[{ valor: '', nome: 'O conselho' }, ...podem.map((x) => ({ valor: x.id, nome: x.nome }))]}
          op={(quem) => ({ acao: 'chefe', regiao: id, quem })}
          frase="Alguém da família recebe 1% do que a região rende, e o jeito da pessoa muda o rendimento e o risco. Tirar magoa."
        />
      )}
      <ul class="vagas" aria-label={`Países: ${nome}`}>
        {paises.map(({ d, conta }) => (
          <li key={d.id}>
            <button type="button" class="vaga" aria-expanded={aberto === d.id} onClick={() => setAberto(aberto === d.id ? null : d.id)}>
              <b>{d.nome}</b>
              <small>
                {conta.passo > 0 ? `${conta.passo} de ${PASSOS} passos · rende ${reais(rendimentoDa(vida, d))} por ano` : `${oQueFalta(d, conta.servico)} · entrar custa ${reais(conta.custo)}`}
              </small>
            </button>
            {aberto === d.id && <CartaoDoPais {...p} d={d} />}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Mundo(p: PropsDaFrente) {
  const { vida, conteudo } = p;
  const [regiao, setRegiao] = useState<string | null>(null);
  const m = retratoDoMundo(vida, conteudo);
  const x = operadora(vida);
  const postura = posturaDe(vida);
  const teto = tetoDaExpansao(vida);
  return (
    <>
      <p class="meta">
        {m.paises === 0 ? (
          'Você ainda não chegou a nenhum país por aqui.'
        ) : (
          <>
            <b>{quantos(m.paises, 'país', 'países')}</b> · {pessoas(m.gente)} atendidas · rende <b>{reais(m.rende)}</b> por ano
            {m.netas > 0 ? ` · ${quantos(m.netas, 'operação aberta', 'operações abertas')} por outra operação, sem passar pela sede` : ''}
          </>
        )}
      </p>
      <p class="nota ensina">São os 194 países do mundo além do Brasil, com a população e a renda de 2025. Em cada um falta alguma coisa, ou dá para fazer melhor. A empresa leva, cobra pouco de muita gente e cresce em seis passos.</p>
      <ul class="vagas" aria-label="Regiões">
        {m.regioes.map((r) => (
          <li key={r.id}>
            <button type="button" class="vaga" aria-expanded={regiao === r.id} onClick={() => setRegiao(regiao === r.id ? null : r.id)}>
              <b>{capitalizar(r.nome)}</b>
              <small>
                {r.paises > 0 ? `${r.paises} de ${r.total} países · ${reais(r.rende)} por ano` : `${r.total} países`}
                {chefeDa(vida, r.id) ? ` · com ${chefeDa(vida, r.id)!.nome}` : ''}
              </small>
            </button>
            {regiao === r.id && <Regiao {...p} id={r.id} nome={r.nome} />}
          </li>
        ))}
      </ul>
      <fieldset class="grupo">
        <legend>Quem decide sem perguntar</legend>
        <p class="nota ensina">Cada nível da empresa pode expandir sozinho. Você liga, põe o limite e lê o que fizeram na linha do tempo.</p>
        {[...ALCADAS].reverse().map((a, i) => (
          <div class="nivel" style={{ marginLeft: `${i * 12}px` }} key={a}>
            <Escolha
              {...p}
              titulo={ALCADA[a].nome}
              atual={num(vida, `alc_${a}`) > 0 ? 'sim' : 'nao'}
              opcoes={[
                { valor: 'nao', nome: 'Pergunta antes' },
                { valor: 'sim', nome: 'Decide' },
              ]}
              op={(v) => ({ acao: 'alcada', nivel: a, sim: v === 'sim' })}
              frase={ALCADA[a].frase}
            />
          </div>
        ))}
        <Escolha
          {...p}
          titulo="Limite por ano, somando todos"
          atual={teto}
          opcoes={TETOS.map((t) => ({ valor: t as number, nome: pct(t) }))}
          op={(t) => ({ acao: 'teto', teto: t })}
          frase={x ? `Hoje, até ${reais(livreDe(vida, x) * teto)} do caixa livre. Numa crise no Brasil, eles usam um terço disso.` : 'É uma parte do caixa livre.'}
        />
        <Escolha {...p} titulo="O jeito de chegar" atual={postura} opcoes={(Object.keys(POSTURAS) as Postura[]).map((k) => ({ valor: k, nome: POSTURAS[k].nome }))} op={(v) => ({ acao: 'postura', postura: v })} frase={POSTURAS[postura].frase} />
      </fieldset>
    </>
  );
}

// ---------------------------------------------------------------- a ciência

function Area({ id, ...p }: PropsDaFrente & { id: AreaDaCiencia }) {
  const { vida, conteudo } = p;
  const [aberta, setAberta] = useState<number | null>(null);
  const def = conteudo.frentes.areas.find((a) => a.id === id)!;
  const escolhida = linhaEscolhida(vida);
  const focada = txt(vida, 'ciencia_area') === id;
  return (
    <div class="regiao">
      <p class="nota">Quando avança: {O_QUE_MUDA[id]}.</p>
      <Fazer {...p} secundario op={{ acao: 'ciencia', area: focada ? '' : id }}>
        {focada ? 'Voltar a pesquisar todas as áreas' : 'Pôr toda a verba nesta área'}
      </Fazer>
      <ul class="vagas" aria-label={def.nome}>
        {def.linhas.map((l, i) => {
          const n = passosDa(vida, id, i);
          const passo = n % 10;
          const g = geracaoDa(n);
          const primeira = escolhida?.[0] === id && escolhida[1] === i;
          const antes = faltaAntes(vida, conteudo, id, i).map(([a, k]) => minuscula(defArea(conteudo, a)!.linhas[k]!.nome));
          return (
            <li key={i}>
              <button type="button" class="vaga" aria-expanded={aberta === i} onClick={() => setAberta(aberta === i ? null : i)}>
                <b>{l.nome}</b>
                <small>
                  {n === 0 ? (antes.length > 0 ? `Depois de ${antes.join(' e ')}` : 'Ninguém começou') : n >= 10 ? `Já funciona · ${g}ª geração, passo ${passo} de 10` : `${PASSOS_DA_LINHA[n - 1]} (${n} de 10)`}
                  {primeira ? ' · na frente da fila' : ''}
                </small>
              </button>
              {aberta === i && (
                <div class="empresa-cartao">
                  <p>
                    <i>{l.pergunta}</i>
                  </p>
                  <Passos feitos={passo} total={10} rotulo="Passos desta geração" />
                  <p class="nota">Quando chegar à rua, {l.muda}.</p>
                  <p>
                    Falta agora: {PASSOS_DA_LINHA[passo]!.toLowerCase()}, por <b>{reais(custoDoPasso(vida, i, n))}</b>.
                  </p>
                  {antes.length > 0 && <p class="nota">Antes vem {antes.join(' e ')}. Com esta na frente da fila, os laboratórios começam por lá.</p>}
                  <Fazer {...p} op={{ acao: 'ciencia', linha: primeira ? '' : `${id}-${i}` }} secundario={primeira}>
                    {primeira ? 'Deixar os laboratórios escolherem' : 'Pôr na frente da fila'}
                  </Fazer>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Ciencia(p: PropsDaFrente & { abrirCidade: () => void }) {
  const { vida, conteudo } = p;
  const [area, setArea] = useState<string | null>(null);
  const verba = verbaDaCiencia(vida);
  const aberta = txt(vida, 'ciencia_destino') === 'aberta';
  const dados = passosDados(vida);
  const chegando = maisAdiantada(vida);
  const royalties = num(vida, 'royalties');
  const bonus = bonusDaPesquisa(vida);
  const plano = previsaoDaCiencia(vida, conteudo);
  const sobra = plano.teto - plano.gasto;
  // O mesmo número que o resumo mostra depois como "saiu": o que será gasto, e não o teto.
  const gastoPrevisto = `Com o caixa de hoje, o próximo ano gasta ${reais(plano.gasto)} em ${quantos(plano.passos, 'passo', 'passos')}.${plano.faltaGente && sobra >= 1 ? ` A verba daria para ${reais(plano.teto)}, mas faltam laboratórios: o resto fica no caixa.` : ''}${bonus >= 1 ? ` Isso conta com ${reais(bonus)} do bônus reservado${verba === 0 ? ', e sem verba de todo ano a pesquisa para quando ele acabar' : ''}.` : ''}`;
  return (
    <>
      <p class="meta">
        <b>{dados.toLocaleString('pt-BR')}</b> passos dados · <b>{conteudo.frentes.areas.reduce((t, a) => t + linhasProntas(vida, a.id), 0)}</b> de 300 pesquisas já funcionam
        {royalties >= 1 ? ` · patentes rendem ${reais(royalties)} por ano` : ''}
      </p>
      {chegando && (
        <p class="nota">
          Mais perto de funcionar: <b>{defArea(conteudo, chegando.a)?.linhas[chegando.i]?.nome}</b>, no passo {chegando.passos} de 10.
        </p>
      )}
      {contatoNoCusto(vida) !== 1 && (
        <p class="nota">
          {contatoNoCusto(vida) < 1
            ? `Os acordos com outros blocos ensinam o que já se sabe lá: a primeira geração de cada linha custa ${pct(1 - contatoNoCusto(vida))} menos.`
            : `As sanções fecham as portas dos laboratórios de fora: a primeira geração de cada linha custa ${pct(contatoNoCusto(vida) - 1)} mais.`}
        </p>
      )}
      <Escolha
        {...p}
        titulo="Quanto do caixa livre por ano"
        atual={verba}
        opcoes={VERBAS.map((v) => ({ valor: v as number, nome: v === 0 ? 'Nada' : pct(v) }))}
        op={(v) => ({ acao: 'ciencia', verba: v })}
        frase={verba === 0 && bonus < 1 ? 'Sem verba, ninguém pesquisa.' : gastoPrevisto}
      />
      {verba > 0 && (
        <div class="empresa-cartao">
          <p>
            Os laboratórios dão conta de <b>{ritmoDosLaboratorios(vida)}</b> passos por ano. Um laboratório a mais dá {PASSOS_POR_LABORATORIO} e custa o que eles gastam em dez anos.
          </p>
          <Fazer {...p} op={{ acao: 'laboratorio' }} secundario={!plano.faltaGente}>
            Construir por {reais(custoDoLaboratorio(vida, conteudo))}
          </Fazer>
        </div>
      )}
      <Escolha
        {...p}
        titulo="O que fazer com o que se descobre"
        atual={aberta ? 'aberta' : 'patente'}
        opcoes={[
          { valor: 'patente', nome: 'Patentear' },
          { valor: 'aberta', nome: 'Deixar aberto' },
        ]}
        op={(v) => ({ acao: 'ciencia', aberta: v === 'aberta' })}
        frase={aberta ? 'Qualquer um copia: o país muda uma vez e meia mais depressa, e a empresa não ganha nada.' : 'A empresa recebe por alguns anos, cada vez menos.'}
      />
      <ul class="vagas" aria-label="Áreas da pesquisa">
        {conteudo.frentes.areas.map((a) => (
          <li key={a.id}>
            <button type="button" class="vaga" aria-expanded={area === a.id} onClick={() => setArea(area === a.id ? null : a.id)}>
              <b>{a.nome}</b>
              <small>
                {passosDados(vida, a.id) === 0 ? '25 pesquisas por começar' : `${linhasProntas(vida, a.id)} de 25 já funcionam · ${quantos(passosDados(vida, a.id), 'passo dado', 'passos dados')}`}{txt(vida, 'ciencia_area') === a.id ? ' · toda a verba aqui' : ''}
              </small>
              <span class="fio" aria-hidden="true">
                <span style={{ width: pct(avancoDa(vida, a.id)).replace(',', '.') }} />
              </span>
            </button>
            {area === a.id && <Area {...p} id={a.id} />}
          </li>
        ))}
      </ul>
      <Portal vida={vida} abrir={p.abrirCidade} />
    </>
  );
}

// ---------------------------------------------------------------- o espaço e os feitos

function Espaco(p: PropsDaFrente) {
  const { vida, conteudo } = p;
  const [aberto, setAberto] = useState<string | null>(null);
  const prontas = linhasProntas(vida, 'espaco');
  const moradores = conteudo.frentes.espaco.reduce((s, d) => s + moradoresDe(vida, d.id), 0);
  return (
    <>
      <p class="meta">
        {prontas} de 25 pesquisas do espaço prontas{moradores > 0 ? ` · ${quantos(moradores, 'pessoa mora', 'pessoas moram')} fora da Terra` : ''}
      </p>
      {marteEspera(vida) && (
        <div class="confirmar">
          <p>
            <b>A carta de Marte.</b> Quem nasceu lá quer decidir o próprio destino. Livre, a colônia manda metade do que manda hoje, e o mundo respeita você por isso. Presa, manda tudo, até o dia em que parar.
          </p>
          <div class="escolhas-origem">
            <Fazer {...p} op={{ acao: 'marte', livre: true }}>
              Assinar
            </Fazer>
            <Fazer {...p} op={{ acao: 'marte', livre: false }} secundario>
              Recusar
            </Fazer>
          </div>
        </div>
      )}
      <ul class="vagas" aria-label="Lugares fora da Terra">
        {conteudo.frentes.espaco.map((d) => {
          const n = nivelNoEspaco(vida, d.id);
          const espera = d.precisa > prontas;
          const mora = moradoresDe(vida, d.id);
          return (
            <li key={d.id}>
              <button type="button" class="vaga" aria-expanded={aberto === d.id} onClick={() => setAberto(aberto === d.id ? null : d.id)}>
                <b>{d.nome}</b>
                <small>{n > 0 ? `Tamanho ${n}${mora > 0 ? ` · ${quantos(mora, 'morador', 'moradores')}` : ''}` : espera ? `Pede ${d.precisa} pesquisas do espaço prontas` : `Dá para começar por ${reais(custoNoEspaco(vida, d))}`}</small>
              </button>
              {aberto === d.id && (
                <div class="empresa-cartao">
                  <p>{d.frase}</p>
                  {n > 0 && rendaDoEspaco(vida, conteudo, d) >= 1 && (
                    <p>
                      Rende <b>{reais(rendaDoEspaco(vida, conteudo, d))}</b> por ano.
                    </p>
                  )}
                  {espera && <p class="nota">Ponha a área do espaço no foco da pesquisa para chegar lá.</p>}
                  <Fazer {...p} op={{ acao: 'espaco', id: d.id }} secundario={motivoEspaco(vida, conteudo, d.id) !== null}>
                    {n > 0 ? 'Ampliar' : 'Construir'} por {reais(custoNoEspaco(vida, d))}
                  </Fazer>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </>
  );
}

/** As obras que uma pessoa começa e uma geração termina: a parcela do ano, o andamento e o que muda. */
function ObrasDeGeracao(p: PropsDaFrente) {
  const { vida } = p;
  return (
    <fieldset class="grupo">
      <legend>Obras de uma geração</legend>
      <p class="nota ensina">São pagas ano a ano, com o caixa livre da empresa que paga. Cada ano já muda um pedaço do país. Se faltar dinheiro, a obra para e espera.</p>
      {OBRAS_DE_GERACAO.map((o) => {
        const feitos = anosPagos(vida, o.id);
        const estado = obraDePe(vida, o.id);
        const pronta = obraPronta(vida, o);
        return (
          <details key={o.id} open={estado !== 'nao'}>
            <summary>
              {o.nome} · {pronta ? 'pronta' : estado === 'andando' ? `${feitos} de ${o.anos} anos` : estado === 'parada' ? 'parada, esperando dinheiro' : `${o.anos} anos`}
            </summary>
            <p>{pronta ? o.fim : o.frase}</p>
            <p class="nota">
              O que muda: {o.muda}.{!pronta && ` Custa ${reais(parcelaDaObra(vida, o))} por ano, ${reais(parcelaDaObra(vida, o) * (o.anos - feitos))} até o fim.`}
            </p>
            {(feitos > 0 || estado !== 'nao') && <Passos feitos={feitos} total={o.anos} rotulo="Anos de obra prontos" />}
            {!pronta && (
              <Fazer {...p} op={{ acao: 'geracao', id: o.id, sim: estado === 'nao' }} secundario={estado !== 'nao'}>
                {estado !== 'nao' ? 'Parar a obra' : feitos > 0 ? 'Retomar a obra' : 'Começar a obra'}
              </Fazer>
            )}
          </details>
        );
      })}
    </fieldset>
  );
}

function Feitos(p: PropsDaFrente) {
  const { vida } = p;
  const [aberto, setAberto] = useState<string | null>(null);
  return (
    <>
      <fieldset class="grupo">
        <legend>Com o caixa da empresa</legend>
        <Juntar {...p} />
        <p class="nota ensina">Cada feito muda o país de verdade e pode ser repetido, maior e mais caro. A cada três, o mundo reage a quem pode tanto.</p>
        <ul class="vagas" aria-label="Grandes feitos">
          {FEITOS.map((f) => {
            const n = vezesDoFeito(vida, f.id);
            return (
              <li key={f.id}>
                <button type="button" class="vaga" aria-expanded={aberto === f.id} onClick={() => setAberto(aberto === f.id ? null : f.id)}>
                  <b>{f.nome}</b>
                  <small>
                    {reais(custoDoFeito(vida, f))}
                    {n > 0 ? ` · já feito ${n === 1 ? 'uma vez' : `${n} vezes`}` : ''}
                  </small>
                </button>
                {aberto === f.id && (
                  <div class="empresa-cartao">
                    <p>{f.frase}</p>
                    <p class="nota">O que muda: {f.muda}.</p>
                    <Fazer {...p} op={{ acao: 'feito', id: f.id }}>
                      {n > 0 ? 'Fazer de novo, maior' : 'Fazer'}
                    </Fazer>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </fieldset>
      <ObrasDeGeracao {...p} />
      <BrincarDeDeus {...p} />
    </>
  );
}

export function Expansao({ aoFechar, abrirCidade, inicio, ...p }: PropsDaFrente & { aoFechar: () => void; abrirCidade: () => void; inicio?: Aba }) {
  const [aba, setAba] = useState<Aba>(inicio ?? 'Agora');
  return (
    <Folha id="titulo-expansao" titulo="Expansão" classe="dinheiro-folha" aoFechar={aoFechar}>
      <nav class="financas-nav cinco" aria-label="Assuntos da expansão">
        {ABAS.map((a) => (
          <button key={a} type="button" aria-pressed={aba === a} onClick={() => setAba(a)}>
            {a}
          </button>
        ))}
      </nav>
      {p.vida.pendente && <p role="status">Responda primeiro ao que aconteceu este ano.</p>}
      {aba === 'Agora' && <Agora {...p} irPara={setAba} />}
      {aba === 'Mundo' && <Mundo {...p} />}
      {aba === 'Ciência' && <Ciencia {...p} abrirCidade={abrirCidade} />}
      {aba === 'Espaço' && <Espaco {...p} />}
      {aba === 'Feitos' && <Feitos {...p} />}
      <div class="acoes">
        <button class="botao secundario" type="button" onClick={aoFechar}>
          Voltar
        </button>
      </div>
    </Folha>
  );
}

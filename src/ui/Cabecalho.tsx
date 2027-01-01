import { rendaDaFamilia } from '../motor/bolso.ts';
import { useRef } from 'preact/hooks';
import { conteudo } from '../conteudo.ts';
import { paisDeLa } from '../motor/la-fora.ts';
import { defFase, faseDe } from '../motor/pais.ts';
import { patrimonioTotal } from '../motor/campos.ts';
import { carreiraDe, noGenero, nomeDoCargo } from '../motor/carreira.ts';
import { cargoDe } from '../motor/poder.ts';
import { ATRIBUTOS } from '../motor/constantes.ts';
import { capitalizar } from '../motor/texto.ts';
import type { Entrada, EstadoVida } from '../motor/tipos.ts';
import { IDADE_DO_NOTICIARIO } from '../motor/regras.ts';
import { anos, CORES, dinheiroCurto, NOMES } from './formato.ts';
import { Cena } from './Cena.tsx';
import { Icone } from './Icones.tsx';
import { Rosto } from './Rosto.tsx';

interface Props {
  vida: EstadoVida;
  aoAbrirFamilia: () => void;
  aoAbrirCarreira: () => void;
  aoAbrirDinheiro: () => void;
  /** A linha do lugar e do ano abre a folha do país. */
  aoAbrirPais: () => void;
  aoAbrirMenu: () => void;
  /** Durante um evento: só o nome, os botões e o dinheiro, para o cartão do evento ter a tela. */
  compacto?: boolean;
  /** A ação livre que acabou de acontecer: a cena vai para o lugar dela. */
  feita?: Entrada | null;
  /** Uma folha cobre a tela: a cena para. */
  parada?: boolean;
}

/** A variação a partir da qual o número do cabeçalho dá o pulso (o vaivém de um ponto por ano não conta). */
const PULSO_A_PARTIR_DE = 2;

/**
 * O número que mudou de verdade dá um pulso na cor (sobe em verde, desce em vermelho) e volta: a consequência do toque
 * aparece onde o olho já está, sem nada mudar de lugar. A chave refaz a animação a cada mudança.
 */
function Numero({ valor }: { valor: number }) {
  const mem = useRef({ valor, sentido: 0 });
  if (mem.current.valor !== valor) mem.current = { valor, sentido: Math.abs(valor - mem.current.valor) >= PULSO_A_PARTIR_DE ? Math.sign(valor - mem.current.valor) : 0 };
  const sentido = mem.current.sentido;
  return (
    <b key={valor} class={sentido > 0 ? 'subiu' : sentido < 0 ? 'desceu' : undefined}>
      {valor}
    </b>
  );
}

export function Cabecalho({ vida, aoAbrirFamilia, aoAbrirCarreira, aoAbrirDinheiro, aoAbrirPais, aoAbrirMenu, compacto = false, parada = false, feita = null }: Props) {
  const eu = vida.entidades['eu']!;
  const n = eu.n;
  const dinheiro = n['dinheiro'] ?? 0;
  const daFamilia = rendaDaFamilia(vida);
  // O resto do dinheiro (investido, empresas, bens) entra no patrimônio; o detalhe fica na folha Dinheiro.
  const patrimonio = patrimonioTotal(vida);
  const divida = n['divida'] ?? 0;
  const renda = n['renda'] ?? 0;
  // Morando fora, o selo é do país onde se vive (la-fora.ts); a folha abre nele.
  const la = paisDeLa(vida, conteudo);
  const fase = la?.fase ?? faseDe(vida);
  const nomeFase = fase === 'normal' ? '' : defFase(conteudo, fase).nome;
  const carreira = carreiraDe(vida, conteudo);
  const cargo = cargoDe(vida, conteudo);
  const setor =
    renda < 1
      ? undefined
      : cargo
        ? noGenero(cargo.nome, eu.genero)
        : carreira
          ? nomeDoCargo(carreira, n['nivel'] ?? 0, eu.genero)
          : conteudo.setores.get(eu.t['setor'] ?? '')?.nome;
  const titulo =
    cargo?.esfera === 'vitalicio'
      ? noGenero(cargo.nome, eu.genero)
      : eu.q['principe']
        ? eu.genero === 'f'
          ? 'princesa'
          : 'príncipe'
        : eu.q['herdeiro_regime']
          ? eu.genero === 'f'
            ? 'herdeira do Regime'
            : 'herdeiro do Regime'
          : '';
  const icoFase = fase === 'expansao' ? 'sobe' : fase === 'normal' ? 'estavel' : 'desce';
  const nomeDaFase = nomeFase ? capitalizar(nomeFase) : 'Economia normal';
  const pais = la?.d.nome ?? vida.entidades['pais']?.nome ?? 'país';
  return (
    <>
      <Cena vida={vida} conteudo={conteudo} parada={parada} feita={feita}>
        <div class="topo">
          <Rosto vida={vida} id="eu" tamanho={62} />
          <span class="idade-curta" aria-hidden="true">
            {vida.idade}
          </span>
          <div class="placa">
            <h1 class={eu.nome.length >= 8 ? 'nome-longo' : undefined}>
              {eu.nome} <span class="sobrenome">{vida.sobrenome}</span>
            </h1>
            <p class="sub">{anos(vida.idade)}</p>
            {titulo && <b class="titulo-nobre">{titulo}</b>}
          </div>
          <div class="botoes-topo">
            <button class="icone" type="button" aria-label="Família" onClick={aoAbrirFamilia}>
              <Icone nome="familia" />
            </button>
            <button class="icone" type="button" aria-label="Menu" onClick={aoAbrirMenu}>
              <Icone nome="menu" />
            </button>
            {/* No meio de uma história da infância a carreira não ajuda a decidir, e o botão tapava a cena. */}
            {(vida.idade >= 18 || (!vida.pendente && !feita)) && (
              <button class="icone" type="button" aria-label="Carreira e poder" onClick={aoAbrirCarreira}>
                <Icone nome="trabalhar" />
              </button>
            )}
          </div>
        </div>
      </Cena>
      <header class={`cabecalho${compacto ? ' compacto' : ''}`}>
      {/* O estado é terciário: rótulo suave, número e uma barra fina na cor do atributo, sem caixa. */}
      <div class="indicadores" key={vida.semente}>
        {ATRIBUTOS.map((a) => {
          const valor = Math.round(n[a] ?? 0);
          return (
            <div class="indicador" key={a} style={{ '--cor': CORES[a] }}>
              <span class="rotulo">{NOMES[a]}</span>
              <Numero valor={valor} />
              <div class="barra" role="meter" aria-label={NOMES[a]} aria-valuemin={0} aria-valuemax={100} aria-valuenow={valor} style={{ '--v': valor / 100 }}>
                <span />
              </div>
            </div>
          );
        })}
      </div>
      <div class="linha-do-dinheiro">
      {/* O dinheiro numa linha de texto que quebra: nenhum valor é cortado. Abre a folha Dinheiro. */}
      <button class="saldo" type="button" onClick={aoAbrirDinheiro}>
        <span class="item dinheiro">
          {/* Criança tem bolso, não conta: o que ela vê é o que entra em casa no mês, e é ele que cai no dia da demissão. A casa e o guardado ficam na folha. */}
          {vida.idade < 18 && daFamilia !== null ? (
            <>
              Família <b key={`f${Math.round(daFamilia / 12)}`}>{dinheiroCurto(Math.max(0, daFamilia / 12))}/mês</b>
              {dinheiro >= 1 && (
                <>
                  {' '}
                  <span class="inteiro">· seu <b>{dinheiroCurto(dinheiro)}</b></span>
                </>
              )}
            </>
          ) : (
            <>
              {/* Aos 18 o número troca de dono: até ontem era o da família. */}
              {vida.idade < 22 && daFamilia !== null ? 'Seu dinheiro' : 'Dinheiro'} <b>{dinheiroCurto(dinheiro)}</b>
            </>
          )}
          {divida >= 1 && (
            <span class="divida">
              {' '}
              · dívida <b>{dinheiroCurto(divida)}</b>
            </span>
          )}
        </span>
        {Math.abs(patrimonio - dinheiro) >= 1 && (
          <span class="item">
            Patrimônio <b>{dinheiroCurto(patrimonio)}</b>
          </span>
        )}
        {vida.vivo && (renda >= 1 || setor) && (
          <span class="item">
            Renda <b>{renda >= 1 ? `${dinheiroCurto(renda / 12)}/mês` : 'nenhuma'}</b>
            {setor && setor !== titulo && <span class="cargo"> · {setor}</span>}
          </span>
        )}
      </button>
      {/* O selo da economia abre a folha do país; o "›" diz que é tocável. */}
      <button class={`selo-pais ${fase}`} type="button" aria-label={`${nomeDaFase}, ${pais}, ${vida.ano}: ver o país`} onClick={aoAbrirPais}>
        {/* Criança pequena não acompanha a economia: fica o ano, e a história ganha a linha. */}
        {vida.idade >= IDADE_DO_NOTICIARIO && <span class="nome-fase">
          <Icone nome={icoFase} tamanho={16} classe="ico" />
          {capitalizar(nomeDaFase.replace(/^Economia /, ''))}
        </span>}
        <span class="ano-pais">
          {feita ? feita.ano : vida.ano}
          <span class="seta-pais" aria-hidden="true">
            ›
          </span>
        </span>
      </button>
      </div>
      </header>
    </>
  );
}

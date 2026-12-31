import { useLayoutEffect, useMemo, useRef, useState } from 'preact/hooks';
import { conteudo } from '../conteudo.ts';
import type { Operacao } from '../motor/carteira.ts';
import { oQueVemDepois } from '../motor/depois.ts';
import { esperasDe, motivoParaNaoResponder } from '../motor/prazos.ts';
import { ehDireta, fichasUsadas, NOMES_VERBO, type AcaoDisponivel } from '../motor/acoes.ts';
import type { Parentesco } from '../motor/herdeiro.ts';
import { fichasDoAno } from '../motor/regras.ts';
import type { Verbo } from '../motor/constantes.ts';
import type { EstadoVida } from '../motor/tipos.ts';
import { anos, parentesco } from './formato.ts';
import { COR_DO_VERBO, Icone, ICONE_DO_VERBO } from './Icones.tsx';
import { useVoltar } from './voltar.ts';

/** Tempo em que as opções ignoram toques logo depois de aparecer (evita escolher sem querer num toque duplo). */
const CARENCIA_MS = 450;
/** Com que idade o menu Agir aparece: a primeira porta (o trabalho) abre aos 16. */
const IDADE_DE_AGIR = 16;

interface Props {
  vida: EstadoVida;
  acoes: AcaoDisponivel[];
  aoAvancar: () => void;
  /** Gasta uma ficha: no verbo, numa ação escolhida (id e ator) ou, sem escolha, na do botão. */
  aoAgir: (verbo: Verbo, escolha?: { id: string; ator?: string | undefined }) => void;
  aoEscolher: (indice: number) => void;
  aoVerCartao: () => void;
  aoNovaVida: () => void;
  /** Os planos de quem joga (a folha Planos): começar, ver as etapas, desistir. */
  aoAbrirPlanos: () => void;
  /** O menu Agir: mudar de cidade ou de país, trocar de trabalho, entrar na faculdade ou largar. */
  aoAbrirAgir: () => void;
  /** Quem pode continuar a história depois da morte (filho ou filha viva; sem filho, sobrinho ou sobrinha). */
  herdeiro: { nome: string; idade: number; genero: 'f' | 'm'; parentesco: Parentesco } | null;
  aoContinuar: () => void;
  aoOperar: (op: Operacao) => void;
}

export function Palco({ vida, acoes, aoAvancar, aoAgir, aoEscolher, aoVerCartao, aoNovaVida, aoAbrirPlanos, aoAbrirAgir, herdeiro, aoContinuar, aoOperar }: Props) {
  const p = vida.pendente;
  // A carência: logo depois que um evento aparece ou fecha, ou que a lista de um verbo abre ou fecha, os toques
  // são ignorados (o segundo toque de um toque duplo não pode escolher nem passar o ano por você). Um ano novo
  // sem evento não tem carência, para quem avança rápido.
  const mudouEm = useRef(-Infinity);
  const cedo = () => performance.now() - mudouEm.current < CARENCIA_MS;
  const chave = p ? `${vida.idade}:${p.instancia}` : '';
  const primeira = useRef(true);
  // O verbo aberto (a lista das ações dele); fecha quando o ano ou a ficha mudam.
  // A lista pertence à ficha em que foi aberta. Um efeito atrasado do ano
  // anterior não pode fechar uma escolha que o jogador acabou de abrir.
  const momento = `${vida.idade}:${vida.historico.length}`;
  const [menu, setMenu] = useState<{verbo:Verbo; momento:string} | null>(null);
  const aberto = menu?.momento===momento ? menu.verbo : null;
  const setAberto = (verbo:Verbo|null) => setMenu(verbo ? {verbo,momento} : null);
  useLayoutEffect(() => {
    if (primeira.current) {
      primeira.current = false;
      return;
    }
    mudouEm.current = performance.now();
  }, [chave, aberto]);
  // O voltar do celular fecha a lista do verbo.
  useVoltar(aberto !== null, () => setAberto(null));
  // O evento é o que se lê agora: as opções nunca saem da tela, e o texto dele só rola por dentro quando a história
  // de trás já cedeu tudo (só neste evento). Com a letra do dono (1,45), o texto ficava cortado em 56% dos eventos
  // com a história ainda na tela. O que sobraria dela em menos de uma linha e meia é uma fresta: sai inteira.
  const cartao = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const c = cartao.current;
    const linha = c?.closest('#app')?.querySelector<HTMLElement>('main.vida');
    if (!c || !linha) return;
    const texto = c.querySelector<HTMLElement>('.texto');
    const ceder = () => {
      const falta = c.scrollHeight - c.clientHeight + (texto ? texto.scrollHeight - texto.clientHeight : 0);
      if (falta <= 1) return;
      const sobra = Math.max(0, linha.clientHeight - falta);
      const fresta = (texto ? parseFloat(getComputedStyle(texto).lineHeight) || 28 : 28) * 1.5;
      linha.style.setProperty('--min-vida', `${sobra}px`);
      linha.classList.toggle('sem-historia', sobra < fresta);
      // A história já saiu e ainda falta: um quarto dos textos que rolavam escondia menos de uma linha. O respiro cede (I-525).
      if (sobra < fresta && texto && texto.scrollHeight > texto.clientHeight + 1) c.classList.add('apertado');
    };
    ceder();
    const olho = new ResizeObserver(ceder);
    olho.observe(c);
    return () => {
      olho.disconnect();
      linha.style.removeProperty('--min-vida');
      linha.classList.remove('sem-historia');
    };
  }, [chave]);

  // Nas cenas de faculdade, de trabalho e de mudança, cada opção diz o que vem com ela.
  const depois = useMemo(() => {
    const cena = p ? conteudo.porId.get(p.storylet) : undefined;
    if (!p || !cena) return [];
    return p.opcoes.map((_, i) => {
      const esc = cena.escolhas?.[i];
      try {
        return esc && oQueVemDepois(vida, conteudo, cena, esc, p.ator);
      } catch {
        return undefined;
      }
    });
  }, [chave]);

  if (p) {
    const ilustra = ['o_onibus_das_dez','dezoito_assinaturas','a_conta_da_van','a_ladeira_das_dez','a_chave_de_boca'].includes(p.storylet)
      ? 'joana' : ['o_radio_da_cozinha','o_chiado_no_telescopio','o_arquivo_da_chuva','a_primeira_escuta'].includes(p.storylet) ? 'bia' : ['a_padaria_apagada','a_visita_de_caio'].includes(p.storylet) ? 'helena' : '';
    return (
      <div class="palco com-evento">
        <section class="cartao-evento" key={chave} ref={cartao} aria-live="polite" aria-labelledby="texto-evento">
          {ilustra && <img width="1152" height="384" class="v-panorama" alt="" src={import.meta.env.BASE_URL+'cenas/'+ilustra+'.webp'} />}
          <p class="quando">
            {anos(vida.idade)} · {vida.ano} · <b>o que você faz?</b>
          </p>
          <p class="texto" id="texto-evento">
            {p.texto}
          </p>
          <div class="opcoes">
            {p.opcoes.map((o, i) => o.fora ? null : (
              <button
                class="opcao"
                type="button"
                key={`${chave}:${i}`}
                disabled={!o.disponivel}
                onClick={() => {
                  if (cedo()) return;
                  aoEscolher(i);
                }}
              >
                {o.texto}
                {o.motivo && <small>{o.motivo}</small>}
                {o.disponivel && !o.motivo && depois[i] && <small>{depois[i]}</small>}
              </button>
            ))}
          </div>
        </section>
      </div>
    );
  }

  const lista = aberto ? acoes.find((a) => a.verbo === aberto) : undefined;
  const restantes = fichasDoAno(vida.idade) - fichasUsadas(vida);
  // Os planos de pé: as qualidades `projeto_…` de quem joga (projetos.ts).
  const planos = Object.entries(vida.entidades['eu']!.q).filter(([k, q]) => k.startsWith('projeto_') && q.v > 0).length;
  if (vida.vivo && lista) {
    return (
      <div class="palco">
        <section class="ficha" aria-labelledby="titulo-ficha">
          <p class="quando" id="titulo-ficha">
            {NOMES_VERBO[lista.verbo]}: o que, exatamente?
          </p>
          <div class="opcoes-acao">
            {lista.opcoes.map((o) => (
              <button
                class="verbo"
                type="button"
                key={`${o.s.id}#${o.ator ?? ''}`}
                onClick={() => {
                  if (cedo()) return;
                  setAberto(null);
                  aoAgir(lista.verbo, { id: o.s.id, ator: o.ator });
                }}
              >
                <b>
                  {o.rotulo}
                  {o.novo && <span class="novo">novo</span>}
                </b>
                {o.dica && <small class="dica">{o.dica}</small>}
              </button>
            ))}
          </div>
        </section>
        <button class="botao secundario" type="button" onClick={() => setAberto(null)}>
          Voltar
        </button>
      </div>
    );
  }

  if (vida.vivo) {
    const espera = esperasDe(vida, conteudo).find((x) => motivoParaNaoResponder(vida, conteudo, { tipo: 'responder', evento: x.evento }) === null);
    return (
      <div class="palco">
        {acoes.length > 0 && (
          <section class="ficha" aria-labelledby="titulo-ficha">
            <p class="quando titulo-escolhas" id="titulo-ficha">
              <b>Suas escolhas</b> ·{' '}
              {fichasUsadas(vida) > 0 ? 'mais ' : ''}
              {restantes === 1 ? 'uma' : restantes} este ano
              {vida.idade >= 17 && (
                <>
                  {' · '}
                  <button class="link-planos" type="button" onClick={aoAbrirPlanos}>
                    {planos > 0 ? `Planos (${planos})` : 'Planos'}
                  </button>
                </>
              )}
            </p>
            {/* O verbo é um botão curto; tocar abre a lista das ações dele (o ponto marca o que é novo). Com uma ação só, a
                lista não decidia nada: o botão já diz qual é, e um toque faz (I-539).
                O ícone só aparece quando cabe sem cortar o nome. */}
            <div class="verbos">
              {acoes.map((a) => (
                <button
                  class="verbo"
                  type="button"
                  key={a.verbo}
                  style={{ '--cor': COR_DO_VERBO[a.verbo] }}
                  onClick={(ev) => {
                    if (cedo()) return;
                    // Só faz num toque o botão que está dizendo o que faz: com a letra grande, ele mostra o verbo e abre a lista.
                    if (!ev.currentTarget.querySelector<HTMLElement>('.acao-direta')?.offsetParent) return setAberto(a.verbo);
                    mudouEm.current = performance.now();
                    aoAgir(a.verbo, { id: a.s.id, ator: a.ator });
                  }}
                >
                  <Icone nome={ICONE_DO_VERBO[a.verbo]} tamanho={20} classe="ico" />
                  {ehDireta(a.opcoes) && <b class="acao-direta">{a.rotulo}</b>}
                  <b class="nome-do-verbo">{NOMES_VERBO[a.verbo]}</b>
                  {a.opcoes.some((o) => o.novo) && (
                    <span class="ponto-novo">
                      <span class="so-leitor">, tem novidade</span>
                    </span>
                  )}
                </button>
              ))}
            </div>
          </section>
        )}
        {/* A pergunta que espera resposta (prazos.ts): a de prazo mais curto, com o ano em que a vida responde sozinha. */}
        {espera && (
          <button class="botao secundario" type="button" onClick={() => {
            if (cedo()) return;
            aoOperar({ tipo: 'responder', evento: espera.evento });
          }}>
            Responder: {espera.assunto} <small>até {espera.ano}</small>
          </button>
        )}
        {vida.idade >= IDADE_DE_AGIR && (
          <button
            class="botao botao-agir"
            type="button"
            onClick={() => {
              if (cedo()) return;
              aoAbrirAgir();
            }}
          >
            Agir <small>cidade, país, trabalho, faculdade</small>
          </button>
        )}
        {/* Com escolhas sobrando, viver o ano é a opção secundária; sem nenhuma (o bebê), é a principal. */}
        <button
          class={`botao grande viver${acoes.length > 0 ? ' secundario' : ''}`}
          type="button"
          onClick={() => {
            if (cedo()) return;
            aoAvancar();
          }}
          aria-label={acoes.length > 0 ? `Viver mais 1 ano, ${restantes === 1 ? 'sem usar a escolha que sobra' : `sem usar as ${restantes} escolhas que sobram`}` : `Viver mais 1 ano: fazer ${vida.idade + 1}`}
        >
          <span class="rotulo-viver">
            Viver mais 1 ano
            {acoes.length > 0 && <small class="sobram"> · sobram {restantes}</small>}
          </span>
        </button>
      </div>
    );
  }

  return (
    <div class="palco">
      <div class="acoes">
        {herdeiro && (
          <button class="botao" type="button" onClick={aoContinuar}>
            Continuar como {herdeiro.nome}, {parentesco(herdeiro)} <small>{anos(herdeiro.idade)}</small>
          </button>
        )}
        <button class={`botao${herdeiro ? ' secundario' : ''}`} type="button" onClick={aoVerCartao}>
          Ver o cartão da vida
        </button>
        <button class="botao secundario" type="button" onClick={aoNovaVida}>
          Nova vida
        </button>
      </div>
    </div>
  );
}

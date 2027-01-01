import { porqueDe } from '../motor/virada.ts';
import { useLayoutEffect, useMemo, useRef, useState } from 'preact/hooks';
import { idDaRef } from '../arte/encenar.ts';
import { conteudo } from '../conteudo.ts';
import type { Operacao } from '../motor/carteira.ts';
import { oQueVemDepois } from '../motor/depois.ts';
import { esperasDe, motivoParaNaoResponder } from '../motor/prazos.ts';
import { fichasUsadas, nomeDoVerbo, type AcaoDisponivel } from '../motor/acoes.ts';
import type { Parentesco } from '../motor/herdeiro.ts';
import { fichasDoAno } from '../motor/regras.ts';
import type { Verbo } from '../motor/constantes.ts';
import type { Entrada, EstadoVida } from '../motor/tipos.ts';
import { aosAnos, anos, chipsDe, parentesco } from './formato.ts';
import { COR_DO_VERBO, Icone, ICONE_DO_VERBO } from './Icones.tsx';
import { useVoltar } from './voltar.ts';

/** Tempo em que as opções ignoram toques logo depois de aparecer (evita escolher sem querer num toque duplo). */
const CARENCIA_MS = 450;
/** A menor altura da cena num evento comprido (px): cabe a pessoa em pé, com o nome por cima da parede. */
const MENOR_CENA = 188;
/** Com que idade o menu Agir aparece: é quando dá para aprontar por conta própria (as ações livres começam aos 7). */
const IDADE_DE_AGIR = 7;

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
  /** O que quem joga acabou de aprontar no menu Agir e ainda não leu: fica na tela, no lugar da ficha, até seguir. */
  feita: Entrada | null;
  aoSeguir: () => void;
}

export function Palco({ vida, acoes, aoAvancar, aoAgir, aoEscolher, aoVerCartao, aoNovaVida, aoAbrirPlanos, aoAbrirAgir, herdeiro, aoContinuar, aoOperar, feita, aoSeguir }: Props) {
  const p = vida.pendente;
  // A carência: logo depois que um evento aparece ou fecha, ou que a lista de um verbo abre ou fecha, os toques
  // são ignorados (o segundo toque de um toque duplo não pode escolher nem passar o ano por você). Um ano novo
  // sem evento não tem carência, para quem avança rápido.
  const mudouEm = useRef(-Infinity);
  const cedo = () => performance.now() - mudouEm.current < CARENCIA_MS;
  const chave = p ? `${vida.idade}:${p.instancia}` : feita ? `feita:${feita.id}` : '';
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
    // A raiz fica guardada: na hora de desfazer, o cartão já saiu da página.
    const raiz = c?.closest('#app');
    const linha = raiz?.querySelector<HTMLElement>('main.vida');
    if (!c || !raiz || !linha) return;
    const texto = c.querySelector<HTMLElement>('.texto');
    const cena = raiz.querySelector<HTMLElement>('.cena');
    const faixa = raiz.querySelector<HTMLElement>('.cabecalho');
    const daCena = (px: number) => cena?.style.setProperty('--cena', `${Math.round(px)}px`);
    const desfazer = () => {
      linha.style.removeProperty('--min-vida');
      linha.classList.remove('sem-historia');
      cena?.style.removeProperty('--cena');
      faixa?.classList.remove('sai');
      c.classList.remove('apertado');
    };
    const falta = () => c.scrollHeight - c.clientHeight + (texto ? texto.scrollHeight - texto.clientHeight : 0);
    // Quem cede, nesta ordem: a história de trás, a parede da cena (as pessoas, embaixo, ficam inteiras), a faixa do
    // dinheiro e o respiro do cartão. Só a escolha nunca cede.
    const ceder = () => {
      desfazer();
      // O que se acabou de fazer é a notícia: a história de trás sai e a cena do lugar fica com a altura dela.
      // Na pergunta também, quando só caberiam poucas linhas: uma frase cortada no meio não conta história nenhuma.
      if (cena && (c.classList.contains('feito') || linha.clientHeight < 8 * (texto ? parseFloat(getComputedStyle(texto).lineHeight) || 28 : 28))) {
        linha.style.setProperty('--min-vida', '0px');
        linha.classList.add('sem-historia');
        if (falta() <= 1) {
          const antes = cena.clientHeight;
          daCena(antes + linha.clientHeight);
          if (falta() > 1) daCena(antes);
          return;
        }
      }
      let f = falta();
      if (f <= 1) return;
      const sobra = linha.clientHeight - f;
      const fresta = (texto ? parseFloat(getComputedStyle(texto).lineHeight) || 28 : 28) * 1.5;
      linha.style.setProperty('--min-vida', `${sobra < fresta ? 0 : sobra}px`);
      if (sobra >= fresta) return;
      linha.classList.add('sem-historia');
      if (cena && (f = falta()) > 1) daCena(Math.max(MENOR_CENA, cena.clientHeight - f));
      if (falta() > 1) faixa?.classList.add('sai');
      if (falta() > 1) c.classList.add('apertado');
      if (cena && (f = c.scrollHeight - c.clientHeight) > 1) daCena(Math.max(0, cena.clientHeight - f));
      // O que sobrou da conta volta para a cena.
      const antes = cena?.clientHeight ?? 0;
      if (falta() <= 1 && linha.clientHeight > 1) {
        daCena(antes + linha.clientHeight);
        if (falta() > 1) daCena(antes);
      }
    };
    ceder();
    const olho = new ResizeObserver(ceder);
    olho.observe(c);
    return () => {
      olho.disconnect();
      desfazer();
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
    return (
      <div class="palco com-evento">
        <section class="cartao-evento" key={chave} ref={cartao} aria-live="polite" aria-labelledby="texto-evento">
          <p class="quando">
            {anos(vida.idade)} · {vida.ano} · <b>{vida.idade < 4 ? 'e agora?' : 'o que você faz?'}</b>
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

  if (feita) {
    const chips = chipsDe(feita, (papel) => vida.entidades[papel]?.nome);
    const esc = conteudo.porId.get(idDaRef(feita.ref))?.escolhas?.[feita.escolha?.indice ?? 0];
    // A volta de uma escolha antiga diz de onde veio na hora em que acontece; na linha do tempo, a frase às vezes não cabe.
    const porque = porqueDe(feita, new Map(vida.historico.map((h) => [h.id, h])));
    const volta = [esc?.efeitos, esc?.resultado?.efeitos, esc?.sucesso?.efeitos, esc?.fracasso?.efeitos].some((ef) => ef?.agendar?.length);
    return (
      <div class="palco com-evento">
        <section class="cartao-evento feito" key={chave} ref={cartao} aria-live="polite" aria-labelledby="texto-evento">
          <p class="quando">
            {anos(feita.idade)} · {feita.ano} · <b>{feita.idade < 4 ? 'e foi assim' : 'você fez'}</b>
          </p>
          {feita.escolha && <p class="escolhida">→ {feita.escolha.texto}</p>}
          <p class="texto" id="texto-evento">
            {feita.resultado ?? feita.texto}
          </p>
          {porque && <p class="porque">Porque {aosAnos(porque.idade)}, {porque.texto}.</p>}
          {chips.length > 0 && (
            <ul class="chips">
              {chips.map((c) => (
                <li class={`chip${c.ruim ? ' ruim' : ''}${c.neutro ? ' neutro' : ''}`} style={c.cor && !c.ruim ? { '--cor': c.cor } : undefined} key={c.texto}>
                  {c.texto}
                </li>
              ))}
            </ul>
          )}
          {volta && <p class="volta">Isso ainda volta.</p>}
          <button
            class="botao"
            type="button"
            onClick={() => {
              if (cedo()) return;
              aoSeguir();
            }}
          >
            Seguir
          </button>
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
            {nomeDoVerbo(lista.verbo, vida.idade)}: o que, exatamente?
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
    /* Com escolhas sobrando, viver o ano é a opção secundária; sem nenhuma (o bebê), é a principal. */
    const viver = (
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
    );
    // Na infância são quatro verbos: o ano cabe na segunda linha deles.
    const junto = acoes.length === 4 && vida.idade < IDADE_DE_AGIR && !espera;
    return (
      <div class="palco">
        {acoes.length > 0 && (
          <section class="ficha" aria-labelledby="titulo-ficha">
            <p class="quando titulo-escolhas" id="titulo-ficha">
              <b>Suas escolhas</b> ·{' '}
              {fichasUsadas(vida) > 0 ? 'mais ' : ''}
              {restantes === 1 ? 'uma' : restantes}
              <span class="este-ano"> este ano</span>
              {vida.idade >= 17 && (
                <>
                  {' · '}
                  <button class="link-planos" type="button" onClick={aoAbrirPlanos}>
                    {planos > 0 ? `Planos (${planos})` : 'Planos'}
                  </button>
                </>
              )}
            </p>
            {/* O verbo é um botão curto; tocar abre a lista das ações dele (o ponto marca o que é novo). Três por linha: a
                história do ano fica à vista. O ícone só aparece quando cabe sem cortar o nome. */}
            <div class="verbos">
              {acoes.map((a) => (
                <button
                  class="verbo"
                  type="button"
                  key={a.verbo}
                  style={{ '--cor': COR_DO_VERBO[a.verbo] }}
                  onClick={() => {
                    if (cedo()) return;
                    setAberto(a.verbo);
                  }}
                >
                  <Icone nome={ICONE_DO_VERBO[a.verbo]} tamanho={20} classe="ico" />
                  <b>{nomeDoVerbo(a.verbo, vida.idade)}</b>
                  {a.opcoes.some((o) => o.novo) && (
                    <span class="ponto-novo">
                      <span class="so-leitor">, tem novidade</span>
                    </span>
                  )}
                </button>
              ))}
              {junto && viver}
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
        {!junto && (
        <div class="pe">
        {vida.idade >= IDADE_DE_AGIR && (
          <button
            class="botao botao-agir"
            type="button"
            onClick={() => {
              if (cedo()) return;
              aoAbrirAgir();
            }}
          >
            Agir
          </button>
        )}
        {viver}
        </div>
        )}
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

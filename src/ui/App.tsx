import { cenarioDe } from '../arte/encenar.ts';
import { momentosEntre, UMA_VEZ, type Chegou } from '../arte/quando.ts';
import { nascerDeRetorno, vidasDeRetorno } from '../motor/retorno.ts';
import type { Retorno } from '../motor/tipos.ts';
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { conteudo } from '../conteudo.ts';
import { doTempo } from '../motor/tempo.ts';
import { avisarSeNaoGravar, carregar, confirmarAbertura, escreverSave, gravarJa, cobrarSeEncheu, salvarDepois, type Save } from '../jogo/salvar.ts';
import { copiarVida } from '../motor/livro.ts';
import type { Verbo } from '../motor/constantes.ts';
import { motivoParaNaoOperar, operar, type Operacao } from '../motor/carteira.ts';
import { lembrarCenas, lembrarVida } from '../motor/memoria.ts';
import { avancarRegua, horasEmTexto, novaRegua } from '../motor/novidade.ts';
import type { EscolhaOrigem } from '../motor/origem.ts';
import type { EstadoVida } from '../motor/tipos.ts';
import { livreRecente } from '../motor/fortuna.ts';
import { jaAgiu } from '../motor/acoes.ts';
import { acoesDisponiveis, agir, avancarAno, escolher, nascer } from '../motor/vida.ts';
import { geracaoSozinha } from '../motor/daimon.ts';
import { continuarComoHerdeiro } from '../motor/herdeiro.ts';
import { resumirVida } from '../motor/virada.ts';
import { caminhoNaoTomado, escolhasGravadas, novaGravacao, type Comando } from '../motor/caminho.ts';
import { Abertura } from './Abertura.tsx';
import { Cabecalho } from './Cabecalho.tsx';
import { Carreira } from './Carreira.tsx';
import { Expansao } from './Expansao.tsx';
import { Horizontes } from './Horizontes.tsx';
import { Dinheiro } from './Dinheiro.tsx';
import { CartaoVida, type VidaNaoVivida } from './CartaoVida.tsx';
import { momentoDeTeste, momentoJaVisto, momentosLigados, marcarMomento, TelaDoMomento } from './Momento.tsx';
import { Familia } from './Familia.tsx';
import { Agir } from './Agir.tsx';
import { Folha, IrAPergunta } from './Folha.tsx';
import { Graficos } from './Graficos.tsx';
import { Mapa } from './Mapa.tsx';
import { Novidades, novidadesPorVer, viuNovidades } from './Novidades.tsx';
import { Pais } from './Pais.tsx';
import { Projetos } from './Projetos.tsx';
import { LinhaDoTempo } from './LinhaDoTempo.tsx';
import { Menu } from './Menu.tsx';
import { Palco } from './Palco.tsx';
import { ehMarco, naLinhaDoTempo, NO_APP } from './formato.ts';
import { pedirACopia } from '../jogo/aviso-da-copia.ts';
import { exportarSave } from './exportar.ts';
import { GuardarCopia } from './GuardarCopia.tsx';
import { semLer, semPressa } from '../motor/krisis.ts';
import { comecarPartida, lerObservacao, observarVidaQueAcabou } from '../jogo/observacao.ts';
import { aplicarExplicacoes, explica } from './explicar.ts';
import { vibrar } from './vibrar.ts';
import { useVoltar } from './voltar.ts';

/** Rola a linha do tempo até a entrada `id` (o começo da história do ano), ou até o fim se ela couber. */
function rolar(linha: HTMLElement, id: number | null, suave: boolean): void {
  // O que acabou de ser lido no cartão não volta cortado no meio da frase: quando não cabe, a letra dele encolhe e as
  // contas saem (já foram vistas); se ainda não couber, fica a linha do que se fez, e o texto inteiro a um toque.
  linha.removeAttribute('data-aperto');
  linha.removeAttribute('data-mais');
  linha.style.removeProperty('--folga');
  const itens = [...linha.querySelectorAll<HTMLElement>('.ano')];
  for (const x of itens) x.style.removeProperty('margin-top');
  if (itens.length === 0) return;
  const desde = Math.max(0, id === null ? itens.length - 1 : itens.findIndex((x) => x.dataset.id === String(id)));
  // No nascimento, a primeira frase da vida é a que se lê: ela e o lugar da família no país cabem juntos.
  const nasceu = id === null && itens.length <= 2;
  // O que ainda não foi lido passa na frente do que já foi: a notícia do ano não fica atrás da cena que a pessoa acabou de ver.
  const nova = nasceu ? itens[0] : itens.slice(desde).find((x) => !x.querySelector('.entrada.foi-lida'));
  const vez = nova ?? itens[desde]!;
  // As notícias seguidas do mesmo ano contam juntas: a segunda não aparece cortada embaixo da primeira.
  const fimDaVez = nasceu || nova ? itens.at(-1)! : vez;
  // A pergunta acabou de ser lida no palco: quando a história respondida não cabe inteira, ela começa pela resposta.
  const cartao = (x: HTMLElement) => (x.querySelector<HTMLElement>('.entrada.marco .escolhida, .entrada.marco .ja-lida, .entrada:not(.foi-lida) .escolhida') ?? x).getBoundingClientRect().top;
  const base = () => fimDaVez.querySelector('.entrada')!.getBoundingClientRect().bottom;
  // No aperto maior, as margens também cedem: antes a última palavra da notícia ficava meio apagada na dobra.
  const margem = () => (['00', '1', '2'].includes(linha.dataset.aperto ?? '') ? { cima: 4, baixo: 8 } : { cima: 12, baixo: 14 });
  const sobraPara = (topo: number) => { const m = margem(); return base() - topo + m.cima + m.baixo <= linha.clientHeight; };
  const cabe = () => sobraPara(cartao(vez));
  for (const x of linha.querySelectorAll<HTMLElement>('.frases > [hidden]')) x.hidden = false;
  for (const aperto of nova ? ['0', '00'] : ['1', '2']) if (!cabe()) linha.setAttribute('data-aperto', aperto);
  // O texto inteiro não coube: ficam as frases que cabem inteiras, da primeira em diante. Só o nome da escolha não contava nada.
  if (linha.dataset.aperto === '2') {
    const frases = [...vez.querySelectorAll<HTMLElement>('.frases > *')];
    for (let n = frases.length - 1; n > 0 && !cabe(); n--) frases[n]!.hidden = true;
    for (let n = 1; n < frases.length && !cabe(); n++) for (const [i, x] of frases.entries()) x.hidden = i !== n;
    if (!cabe()) for (const x of frases) x.hidden = true;
  }
  // O marco que só caberia sem a borda de cima encolhe a letra antes de perdê-la.
  const marco = nova ? null : vez.querySelector<HTMLElement>('.entrada.marco');
  if (marco && !linha.dataset.aperto && !sobraPara(marco.getBoundingClientRect().top)) {
    linha.setAttribute('data-aperto', '1');
    if (!sobraPara(marco.getBoundingClientRect().top)) linha.removeAttribute('data-aperto');
  }
  // Acima dela fica a entrada anterior inteira, quando cabe; nunca o rabo de uma frase.
  let i = itens.indexOf(vez);
  while (i > 0 && sobraPara(itens[i - 1]!.getBoundingClientRect().top)) i--;
  const primeiro = itens[i]!;
  // O marco aparece com as contas do ano em cima, quando cabem; senão, o cartão inteiro, com a borda; senão, pela escolha.
  const tentativas = primeiro === vez ? [vez, vez.querySelector('.entrada.marco')].map((x) => x?.getBoundingClientRect().top ?? Infinity) : [primeiro.getBoundingClientRect().top];
  const comeco = tentativas.find((topo) => topo < Infinity && sobraPara(topo)) ?? cartao(vez);
  // A notícia que sairia cortada desce para depois da dobra, e a linha das escolhas avisa que tem mais.
  const { cima, baixo } = margem();
  const fim = comeco - cima + linha.clientHeight;
  for (let j = i + 1; j < itens.length; j++) {
    const r = itens[j]!.getBoundingClientRect();
    const sobra = fim - r.top;
    const texto = itens[j]!.querySelector('.entrada')!.getBoundingClientRect().bottom;
    if (sobra <= 0 || texto + baixo <= fim || sobra > linha.clientHeight * 0.75) continue;
    itens[j]!.style.marginTop = `${Math.ceil(sobra)}px`;
    break;
  }
  if (nova && itens.at(-1)!.getBoundingClientRect().top >= fim - 1) linha.dataset.mais = '';
  const alvo = Math.max(0, comeco - linha.getBoundingClientRect().top + linha.scrollTop - cima);
  const falta = alvo - (linha.scrollHeight - linha.clientHeight);
  if (falta > 0) linha.style.setProperty('--folga', `${Math.ceil(falta)}px`);
  linha.scrollTo({ top: alvo, behavior: suave ? 'smooth' : 'auto' });
}

function sementeNova(): number {
  try {
    return crypto.getRandomValues(new Uint32Array(1))[0]!;
  } catch {
    return Math.floor(Math.random() * 2 ** 32);
  }
}

const endereco = (() => {
  // No app Android o endereço é local: o cartão mostra onde jogar no navegador.
  if (NO_APP) return 'lhordriyon.github.io/Calculadora-Viva';
  try {
    const url = new URL(import.meta.env.BASE_URL, location.href);
    return `${url.host}${url.pathname}`.replace(/\/$/, '');
  } catch {
    return 'Trajetória';
  }
})();

type Folha = 'agir' | 'cartao' | 'menu' | 'familia' | 'dinheiro' | 'carreira' | 'pais' | 'planos' | 'horizontes' | 'expansao' | 'empresas' | 'graficos' | 'mapa' | 'novidades' | null;

/** A vida sem a pergunta de agora, sempre o mesmo objeto para a mesma vida (a cena não recomeça a cada toque). */
const caladas = new WeakMap<EstadoVida, EstadoVida>();
function semPergunta(vida: EstadoVida): EstadoVida {
  let v = caladas.get(vida);
  if (!v) caladas.set(vida, (v = { ...vida, pendente: null }));
  return v;
}

export function App() {
  const [save, setSave] = useState<Save>(() => carregar(conteudo));
  // Quem atualizou vê uma vez o que há de novo; quem nunca jogou começa direto a vida.
  const [folha, setFolha] = useState<Folha>(() => (save.vida && novidadesPorVer() ? 'novidades' : null));
  /** "Nova vida" (no menu, no palco, no cartão) abre a escolha da origem em vez de sortear. */
  const [escolhendoVida, setEscolhendoVida] = useState(false);
  /** O que deu errado e quem joga precisa saber: o motor que tropeçou num toque, ou o save que o aparelho não gravou. */
  const [tropeco, setTropeco] = useState<{ tipo: 'motor' | 'save'; erro?: string; mensagem?: string } | null>(null);
  /** O cartão abriu sozinho porque a vida acabou agora (a despedida: a frase da morte chega antes do resto). */
  const [despedida, setDespedida] = useState(false);
  /** Os momentos grandes à espera da tela inteira: um por vez, na ordem em que pesam. */
  const [momentos, setMomentos] = useState<(Chegou & { previa?: boolean })[]>(() => momentoDeTeste());
  const vistas = useRef(save.vida?.historico.length ?? 0);
  const novasDesde = vistas.current;
  // Com um desfecho no palco, o que o ano trouxe ainda não foi visto na linha do tempo.
  const lendoAgora = useRef(false);
  const vida = save.vida;

  useEffect(viuNovidades, []);
  useEffect(() => aplicarExplicacoes(explica(save.vidas)), [save.vidas]);

  useEffect(() => {
    if (!lendoAgora.current) vistas.current = vida?.historico.length ?? 0;
  });

  // A linha do tempo rola por dentro, entre o cabeçalho e o palco. Quando cresce, ela mostra o começo da
  // primeira entrada nova (a história do ano), e não o fim (o balanço); se o que é novo cabe, desce até o fim.
  // Quando o palco muda de altura (evento, lista de ações), ela volta para o mesmo ponto.
  const [linha, setLinha] = useState<HTMLElement | null>(null);
  const tamanho = vida?.historico.length ?? 0;
  const ancora = useRef<number | null>(null);
  // Quando a história que espera resposta apareceu na tela.
  const mostrouEm = useRef(0);
  const naTela = save.vida?.pendente ? `${save.vida.semente}:${save.vida.ano}:${save.vida.pendente.instancia}` : '';
  useEffect(() => {
    mostrouEm.current = performance.now();
  }, [naTela]);
  const contados = useRef(tamanho);
  useEffect(() => {
    if (!linha || !vida) return;
    const desde = Math.min(contados.current, tamanho);
    contados.current = tamanho;
    ancora.current = vida.historico.slice(desde).find(naLinhaDoTempo)?.id ?? null;
    rolar(linha, ancora.current, !matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, [linha, tamanho, vida?.pendente?.instancia]);
  useEffect(() => {
    if (!linha || typeof ResizeObserver === 'undefined') return;
    const observador = new ResizeObserver(() => rolar(linha, ancora.current, false));
    observador.observe(linha);
    // Quem desceu até a última notícia já viu que tinha mais.
    const desceu = () => {
      const ultima = [...linha.querySelectorAll('.ano')].at(-1);
      if (ultima && ultima.getBoundingClientRect().top < linha.getBoundingClientRect().bottom - 40) linha.removeAttribute('data-mais');
    };
    linha.addEventListener('scroll', desceu, { passive: true });
    return () => {
      observador.disconnect();
      linha.removeEventListener('scroll', desceu);
    };
  }, [linha]);

  // O voltar do celular fecha a folha aberta (e só ela).
  useVoltar(folha !== null, () => setFolha(null));

  /** O mundo do ano da vida: o que as folhas mostram antes de hoje (tempo.ts). */
  const mundo = vida ? doTempo(conteudo, vida.ano) : conteudo;
  const resumo = useMemo(() => (vida && !vida.vivo ? resumirVida(vida, conteudo) : null), [vida]);
  // As escolhas que ficaram gravadas (o caminho não tomado só troca o que a gravação desta vida tem).
  const gravacao = save.gravacao;
  const gravadas = useMemo(() => new Set(gravacao && vida && !vida.vivo ? escolhasGravadas(gravacao) : []), [gravacao, vida]);
  /** A vida que não foi vivida, trocando a escolha da entrada (refeita do começo, num experimento do modelo). */
  function imaginar(entrada: number): VidaNaoVivida | { erro: string } {
    if (!gravacao) return { erro: 'esta vida começou antes de o jogo guardar os passos' };
    const r = caminhoNaoTomado(conteudo, gravacao, entrada);
    if ('erro' in r) return r;
    const outro = resumirVida(r.vida, conteudo);
    return {
      idade: r.idade,
      escolhida: r.escolhida,
      outra: r.outra,
      estrategia: r.estrategia,
      ate: outro.idade,
      vivo: outro.vivo,
      causa: outro.causa,
      patrimonio: outro.patrimonio,
      felicidadeMedia: outro.felicidadeMedia,
      capitulos: outro.capitulos.slice(0, 2).map((k) => k.titulo),
    };
  }
  const acoes = useMemo(() => (vida?.vivo && !vida.pendente ? acoesDisponiveis(vida, conteudo, save.memoria) : []), [vida, save.memoria]);

  // O save grava depois que a tela responde (o toque não espera ~250 KB de JSON); sair do app ou trocar de aba grava já.
  useEffect(() => {
    const aoEsconder = () => document.visibilityState === 'hidden' && gravarJa();
    document.addEventListener('visibilitychange', aoEsconder);
    window.addEventListener('pagehide', gravarJa);
    return () => {
      document.removeEventListener('visibilitychange', aoEsconder);
      window.removeEventListener('pagehide', gravarJa);
    };
  }, []);

  // A tela desenhou com o save que foi lido: só agora ele vira a cópia de segurança (salvar.ts › confirmarAbertura).
  useEffect(() => confirmarAbertura(), []);

  // O save que não grava (armazenamento cheio ou bloqueado) avisa uma vez por sessão: o jogo continua, mas a vida pode
  // se perder ao fechar, e exportar é a saída.
  // O pedido da cópia antes da troca da chave do app: decidido uma vez, ao abrir com uma vida em andamento.
  const [pedeCopia, setPedeCopia] = useState(() => pedirACopia(NO_APP, Boolean(save.vida)));
  const avisouDoSave = useRef(false);
  // As horas boas desta sessão são as de agora menos as que o aparelho já tinha ao abrir.
  const boasNoComeco = useRef(save.regua?.boas ?? 0);
  const [recado, setRecado] = useState<string | null>(null);
  // O último desfecho lido, nesta vida: o que veio antes dele também já foi lido (com um número só, a ação do ano e a travessura se revezavam no Seguir, sem fim).
  const [lida, setLida] = useState<{ semente: number; id: number } | null>(null);
  // Depois do "Seguir", a entrada que acabou de ser lida entra na linha: é nela que a história recomeça.
  useEffect(() => {
    if (linha) rolar(linha, ancora.current, false);
  }, [linha, lida]);
  /** A entrada da história com cena própria que acabou de ser respondida: o desfecho se vê antes de a vida seguir. */
  const [encenada, setEncenada] = useState<number | null>(null);
  /** A vida no fim do ato, antes de o ano virar: o topo da cena conta a renda e o país do ano em que ela aconteceu. */
  const [noAto, setNoAto] = useState<EstadoVida | null>(null);
  const relogioDoRecado = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => {
    avisarSeNaoGravar(() => {
      if (avisouDoSave.current) return;
      avisouDoSave.current = true;
      setTropeco({ tipo: 'save' });
    });
    return () => avisarSeNaoGravar(null);
  }, []);

  function guardar(semRegua: Save) {
    // A régua lê o que a vida escreveu desde a última vez (novidade.ts). O que já foi visto é o que a memória tinha
    // no começo desta vida: a do fim já inclui as cenas dela, e a última leitura não pode contar como repetida.
    const medida = semRegua.regua ?? save.regua ?? novaRegua();
    const mesmaVida = save.vida && semRegua.vida && save.vida.semente === semRegua.vida.semente && save.vida.anoNascimento === semRegua.vida.anoNascimento;
    const doComeco = semRegua.gravacao?.memoria ?? (mesmaVida ? save.memoria : semRegua.memoria);
    const novo: Save = { ...semRegua, regua: semRegua.vida ? avancarRegua(medida, semRegua.vida, conteudo, doComeco) : medida };
    // Os momentos grandes saem da diferença entre a vida de antes e a de depois: o motor não sabe que eles existem.
    if (save.vida && novo.vida && momentosLigados()) {
      const chegou = momentosEntre(save.vida, novo.vida, conteudo).filter((m) => !UMA_VEZ.includes(m.id) || !momentoJaVisto(novo.vida!, m.id));
      if (chegou.length) {
        for (const m of chegou) if (UMA_VEZ.includes(m.id)) marcarMomento(novo.vida, m.id);
        setMomentos((fila) => [...fila, ...chegou.slice(0, 2)]);
      }
    }
    // O save encheu: as contas antigas fecham agora, e a vida da tela e a gravada continuam a mesma.
    const { save: cabe, encurtou } = cobrarSeEncheu(novo);
    vistas.current = Math.max(0, vistas.current - encurtou);
    salvarDepois(cabe);
    setSave(cabe);
  }

  /**
   * O motor mexe numa cópia da vida: se ele lançar um erro no meio, a vida da tela continua inteira. Antes, o toque
   * não fazia nada e o erro se repetia calado a cada toque; agora quem joga fica sabendo e tem como sair.
   */
  function tentar(passo: () => void): void {
    try {
      passo();
    } catch (erro) {
      setTropeco({ tipo: 'motor', erro: erro instanceof Error ? erro.message : String(erro) });
    }
  }

  /** A vida largada no meio não acabou, mas o que ela mostrou foi visto: entra no registro permanente antes da próxima. */
  function memoriaComALargada() {
    return save.vida?.vivo ? lembrarCenas(save.memoria, save.vida, conteudo) : save.memoria;
  }

  function novaVida(origem?: EscolhaOrigem, ano?: number) {
    setEscolhendoVida(false);
    const nova = nascer(conteudo, { semente: sementeNova(), ano: ano ?? new Date().getFullYear(), ...(origem ? { origem } : {}) });
    vistas.current = 0;
    const memoria = memoriaComALargada();
    guardar({ versao: save.versao, vida: nova, memoria, vidas: save.vidas, gravacao: novaGravacao(nova, memoria) });
    comecarPartida(nova);
    setFolha(null);
  }

  /** Quem joga volta por uma lacuna da vida que acabou (retorno.ts): outra família, antes daquele dia. */
  function voltar(r: Retorno) {
    tentar(() => {
      const nova = nascerDeRetorno(conteudo, sementeNova(), r);
      setEscolhendoVida(false);
      vistas.current = 0;
      const memoria = memoriaComALargada();
      guardar({ versao: save.versao, vida: nova, memoria, vidas: save.vidas, gravacao: novaGravacao(nova, memoria) });
      comecarPartida(nova);
      setFolha(null);
    });
  }

  /** O save que veio de fora (o menu confirma antes): a vida e a memória dele passam a ser as deste aparelho. */
  function importar(novo: Save) {
    boasNoComeco.current = novo.regua?.boas ?? save.regua?.boas ?? 0;
    vistas.current = novo.vida?.historico.length ?? 0;
    setEscolhendoVida(false);
    setFolha(null);
    guardar(novo);
  }

  function entendiAviso() {
    setSave({ versao: save.versao, vida: save.vida, memoria: save.memoria, vidas: save.vidas, ...(save.regua ? { regua: save.regua } : {}) });
  }

  function pedirNovaVida() {
    setFolha(null);
    setEscolhendoVida(true);
  }

  /** A história segue com quem herda, no mesmo mundo, com o que sobrou da herança. */
  function continuar() {
    if (!vida || vida.vivo) return;
    tentar(() => {
      const nova = continuarComoHerdeiro(vida, conteudo);
      vistas.current = 0;
      guardar({ ...save, vida: nova, gravacao: novaGravacao(nova, save.memoria) });
      comecarPartida(nova);
      setFolha(null);
    });
  }

  /**
   * Quem herda vive por conta própria, até o fim (daimon.ts), e o cartão dele abre no lugar deste. A memória entre vidas
   * não conta as histórias dela (quem joga não as leu), e não há gravação: ninguém escolheu nada.
   */
  function deixarViver() {
    if (!vida || vida.vivo) return;
    tentar(() => {
      const nova = geracaoSozinha(vida, conteudo, save.memoria);
      vistas.current = nova.historico.length;
      guardar({ versao: save.versao, vida: nova, memoria: save.memoria, vidas: save.vidas });
      setDespedida(false);
      setFolha('cartao');
    });
  }

  /** Guarda a vida e o comando que a levou até ali (a gravação do caminho não tomado; caminho.ts). */
  function concluir(nova: EstadoVida, comando: Comando, ...mais: Comando[]) {
    const gravacao = save.gravacao ? { ...save.gravacao, comandos: [...save.gravacao.comandos, comando, ...mais] } : undefined;
    const comGravacao = gravacao ? { gravacao } : {};
    if (!nova.vivo && save.vida?.vivo) {
      guardar({ ...save, vida: nova, memoria: lembrarVida(save.memoria, nova, conteudo), vidas: save.vidas + 1, ...comGravacao });
      setDespedida(true);
      setFolha('cartao');
      vibrar('morte');
      // A observação da vida que acabou (só leitura, refeita pela gravação) roda depois de o cartão aparecer, fora do toque.
      setTimeout(() => void observarVidaQueAcabou(conteudo, nova, gravacao), 400);
    } else {
      guardar({ ...save, vida: nova, ...comGravacao });
      // O momento se sente: o marco e o sonho realizado que o toque trouxe; senão, o aceno curto de quem decidiu.
      const novas = nova.historico.slice(save.vida?.historico.length ?? 0);
      if (novas.some((h) => ehMarco(h, conteudo))) vibrar('marco');
      else if (comando.t === 'escolher' || comando.t === 'agir') vibrar('decisao');
    }
  }

  function maisUmAno() {
    if (!vida?.vivo || vida.pendente) return;
    tentar(() => {
      const nova = copiarVida(vida);
      avancarAno(nova, conteudo, save.memoria);
      concluir(nova, { t: 'ano' });
    });
  }

  /** Gasta uma ficha do ano na ação escolhida; quando as fichas acabam, o ano passa. */
  function agirNoAno(verbo: Verbo, escolha?: { id: string; ator?: string | undefined }) {
    if (!vida?.vivo || vida.pendente) return;
    tentar(() => {
      const nova = copiarVida(vida);
      const entrada = nova.proximoId;
      agir(nova, conteudo, verbo, escolha);
      // O que a criança faz se vê na hora, antes de o ano seguinte perguntar outra coisa.
      const ato = nova.historico.find((h) => h.id >= entrada && h.tipo === 'acao');
      const emQuadro = ato !== undefined && vida.idade < 18 && Boolean(cenarioDe(ato.ref ?? ''));
      const vira = nova.vivo && !nova.pendente && jaAgiu(nova);
      setEncenada(emQuadro ? ato.id : null);
      setNoAto(emQuadro && vira ? copiarVida(nova) : null);
      if (vira) avancarAno(nova, conteudo, save.memoria);
      concluir(nova, { t: 'agir', verbo, ...(escolha ? { escolha } : {}) });
    });
  }

  function dizer(texto: string) {
    clearTimeout(relogioDoRecado.current);
    setRecado(texto);
    relogioDoRecado.current = setTimeout(() => setRecado(null), 5000);
  }

  /** Mexer no dinheiro, comprar, tentar vaga e se candidatar não gastam a ficha do ano nem passam o tempo. */
  function operarDinheiro(pedido: Operacao | Operacao[]) {
    if (!vida?.vivo) return;
    // Uma lista de ordens num toque só (os três editais, os bens parados): cada uma é um comando, como se fosse tocada.
    const ops = Array.isArray(pedido) ? pedido : [pedido];
    const nova = copiarVida(vida);
    const feitas: Operacao[] = [];
    let porque: string | null = null;
    try {
      for (const op of ops) {
        // A ordem que não cabe mais (o caixa acabou na anterior) fica de fora; as outras valem.
        const motivo = motivoParaNaoOperar(nova, conteudo, op);
        if (motivo) {
          porque ??= motivo;
          continue;
        }
        operar(nova, conteudo, op);
        feitas.push(op);
      }
    } catch {
      return;
    }
    const [primeira, ...outras] = feitas.map((op): Comando => ({ t: 'operar', op }));
    // Nenhum toque fica sem resposta: a ordem que não cabe diz por quê (o dono, 28/12: "clico no botão e não muda").
    if (!primeira) return porque ? dizer(`Agora não: ${porque}.`) : undefined;
    setRecado(null);
    // A jogada conta uma história: a folha fecha para ela aparecer na linha do tempo (e uma ida à Lua pode acabar a vida).
    // O que se começa no menu Agir também: o resultado se lê na hora.
    if (folha === 'agir' || feitas.some((op) => op.tipo === 'jogada') || nova.pendente) setFolha(null);
    concluir(nova, primeira, ...outras);
  }

  function responder(indice: number) {
    if (!vida?.pendente) return;
    tentar(() => {
      const nova = copiarVida(vida);
      // A entrada que a escolha vai fazer: o ponto em que o caminho não tomado troca a opção.
      const entrada = nova.proximoId;
      // Sem tempo de ler, a história aparece menos para quem joga; só com a observação ligada (krisis.ts).
      const pressa = semLer(performance.now() - mostrouEm.current, vida.pendente!.texto) && lerObservacao().ligada;
      const cena = cenarioDe(vida.pendente!.storylet);
      escolher(nova, conteudo, indice, pressa);
      setEncenada(cena ? entrada : null);
      // A cópia do ano que passou é da ação de antes: com ela, o topo escondia o dinheiro que já tinha entrado.
      setNoAto(null);
      concluir(nova, { t: 'escolher', i: indice, entrada, ...(pressa ? { pressa } : {}) });
    });
  }

  if (!vida || escolhendoVida) {
    return (
      <Abertura
        conteudo={conteudo}
        vidas={save.vidas}
        aviso={save.aviso}
        aoNascer={novaVida}
        retornos={vida && !vida.vivo ? vidasDeRetorno(vida, conteudo) : []}
        aoVoltarNoTempo={voltar}
        escolherDeInicio={escolhendoVida}
        {...(vida && escolhendoVida ? { aoVoltar: () => setEscolhendoVida(false) } : {})}
      />
    );
  }

  // O que você acabou de aprontar no menu Agir (I-540) fica na tela até você seguir: a cena vai para lá e o cartão conta.
  const recente = vida.vivo && !vida.pendente ? livreRecente(vida, mundo) : null;
  const porLer = (id: number): boolean => lida === null || lida.semente !== vida.semente || id > lida.id;
  const emCena = encenada !== null && porLer(encenada) ? (vida.historico.findLast((h) => h.id === encenada) ?? null) : null;
  const feita = emCena ?? (recente && porLer(recente.id) ? recente : null);
  lendoAgora.current = feita !== null;
  // Enquanto o desfecho está na tela, a pergunta seguinte espera.
  const visao = emCena && vida.pendente ? semPergunta(vida) : vida;
  const boasDaSessao = Math.max(0, (save.regua?.boas ?? 0) - boasNoComeco.current);
  return (
    <IrAPergunta.Provider value={vida.pendente && folha !== null && folha !== 'menu' && folha !== 'cartao' ? () => setFolha(null) : null}>
      <Cabecalho
        vida={emCena && noAto?.semente === vida.semente ? noAto : visao}
        aoAbrirFamilia={() => setFolha('familia')}
        aoAbrirCarreira={() => setFolha('carreira')}
        aoAbrirDinheiro={() => setFolha('dinheiro')}
        aoAbrirPais={() => setFolha('pais')}
        aoAbrirMenu={() => setFolha('menu')}
        compacto={Boolean(vida.pendente) || feita !== null}
        feita={feita}
        parada={folha !== null}
      />
      <main class={`vida${vida.pendente || feita ? ' com-evento' : ''}`} ref={setLinha}>
        {!vida.pendente && !feita && (
          <button class="horas-boas" type="button" onClick={() => setFolha('menu')} aria-label={`Horas boas: ${horasEmTexto(boasDaSessao)} nesta sessão, ${horasEmTexto(save.regua?.boas ?? 0)} ao todo. Abrir o menu.`}>
            <b>Horas boas</b> {horasEmTexto(boasDaSessao)} · {horasEmTexto(save.regua?.boas ?? 0)} ao todo
          </button>
        )}
        <LinhaDoTempo vida={vida} novasDesde={novasDesde} lendo={feita?.id} />
      </main>
      <Palco
        vida={visao}
        acoes={acoes}
        aoAvancar={maisUmAno}
        aoAgir={agirNoAno}
        aoEscolher={responder}
        aoVerCartao={() => setFolha('cartao')}
        aoNovaVida={pedirNovaVida}
        aoAbrirPlanos={() => setFolha('planos')}
        aoAbrirAgir={() => setFolha('agir')}
        herdeiro={resumo?.herdeiro ?? null}
        aoContinuar={continuar}
        aoOperar={operarDinheiro}
        feita={feita}
        aoSeguir={() => setLida(feita ? { semente: vida.semente, id: feita.id } : null)}
      />
      {folha === 'cartao' && resumo && (
        <CartaoVida
          key={vida.semente}
          resumo={resumo}
          historico={vida.historico}
          endereco={endereco}
          aoFechar={() => {
            setFolha(null);
            setDespedida(false);
          }}
          aoNovaVida={pedirNovaVida}
          aoContinuar={continuar}
          aoDeixarViver={deixarViver}
          porConta={vida.porConta === true}
          aoVoltarNoTempo={voltar}
          gravadas={gravadas}
          aoImaginar={imaginar}
          despedida={despedida}
        />
      )}
      {folha === 'familia' && (
        <Familia
          vida={vida}
          conteudo={mundo}
          aoOperar={operarDinheiro}
          aoAgir={(verbo, escolha) => {
            setFolha(null);
            agirNoAno(verbo, escolha);
          }}
          aoFechar={() => setFolha(null)}
        />
      )}
      {(folha === 'dinheiro' || folha === 'empresas') && <Dinheiro iniciarEmpresas={folha === 'empresas'} aoExpansao={() => setFolha('expansao')} aoHorizonte={() => setFolha('horizontes')} vida={vida} conteudo={mundo} aoOperar={operarDinheiro} aoFechar={() => setFolha(null)} />}
      {folha === 'expansao' && <Expansao abrirCidade={() => setFolha('horizontes')} vida={vida} conteudo={mundo} aoOperar={operarDinheiro} aoFechar={() => setFolha(null)} />}
      {folha === 'horizontes' && <Horizontes vida={vida} conteudo={mundo} aoOperar={operarDinheiro} aoFechar={() => setFolha(null)} empresas={() => setFolha('empresas')} />}
      {folha === 'agir' && <Agir vida={vida} conteudo={mundo} aoOperar={operarDinheiro} aoVerTudo={() => setFolha('carreira')} aoFechar={() => setFolha(null)} />}
      {folha === 'carreira' && <Carreira vida={vida} conteudo={mundo} aoOperar={operarDinheiro} aoFechar={() => setFolha(null)} />}
      {folha === 'pais' && <Pais aoCarreira={() => setFolha('carreira')} aoExpansao={() => setFolha('expansao')} vida={vida} conteudo={mundo} aoOperar={operarDinheiro} aoFechar={() => setFolha(null)} />}
      {folha === 'planos' && <Projetos aoHorizonte={() => setFolha('horizontes')} vida={vida} conteudo={mundo} aoOperar={operarDinheiro} aoFechar={() => setFolha(null)} />}
      {folha === 'menu' && <Menu viva={vida.vivo} save={save} conteudo={mundo} boasDaSessao={boasDaSessao} aoFechar={() => setFolha(null)} aoNovaVida={pedirNovaVida} aoImportar={importar} aoEsquecerPressa={() => guardar({ ...save, memoria: semPressa(save.memoria) })} aoNovidades={() => setFolha('novidades')} aoGraficos={() => setFolha('graficos')} aoMapa={() => setFolha('mapa')} />}
      {folha === 'novidades' && <Novidades aoFechar={() => setFolha(null)} aoVer={vida?.vivo ? (id) => setMomentos([{ id, previa: true }]) : undefined} />}
      {folha === 'graficos' && <Graficos vida={vida} aoFechar={() => setFolha(null)} />}
      {folha === 'mapa' && <Mapa vida={vida} conteudo={mundo} aoFechar={() => setFolha(null)} />}
      {momentos[0] && vida && <TelaDoMomento key={`${momentos[0].id}${momentos.length}`} momento={momentos[0]} vida={vida} conteudo={mundo} aoFechar={() => setMomentos((fila) => fila.slice(1))} />}
      {tropeco && (
        <Folha id="titulo-tropeco" titulo={tropeco.tipo === 'motor' ? 'O jogo tropeçou' : 'O save não gravou'} aoFechar={() => setTropeco(null)}>
          {tropeco.tipo === 'motor' ? (
            <p class="meta">Algo deu errado ao viver este momento. A sua vida ficou como estava, nada se perdeu. Tente de novo; se o erro voltar, exporte o save (ele mostra o problema a quem cuida do jogo) e comece outra vida pelo menu.</p>
          ) : (
            <p class="meta">O aparelho não deixou guardar a vida (armazenamento cheio ou bloqueado). O jogo continua, mas o que você viver agora pode se perder ao fechar. Exporte o save para não depender do aparelho.</p>
          )}
          <div class="acoes">
            <button class="botao" type="button" autoFocus onClick={() => setTropeco(null)}>
              {tropeco.tipo === 'motor' ? 'Tentar de novo' : 'Continuar jogando'}
            </button>
            <button
              class="botao secundario"
              type="button"
              onClick={() =>
                void exportarSave(escreverSave(save)).then((frase) => {
                  if (frase) setTropeco({ ...tropeco, mensagem: frase });
                })
              }
            >
              Exportar o save
            </button>
          </div>
          {tropeco.mensagem && (
            <p class="aviso" role="status">
              {tropeco.mensagem}
            </p>
          )}
          {tropeco.erro && <p class="meta tropeco-erro">O erro: {tropeco.erro}</p>}
        </Folha>
      )}
      {recado && (
        <div role="alert">
          <button type="button" class="recado" onClick={() => { setRecado(null); if (vida.pendente) setFolha(null); }}>
            {recado}
            {vida.pendente && folha !== null && <small> Toque aqui para ir até ela.</small>}
          </button>
        </div>
      )}
      {pedeCopia && !save.aviso && folha === null && !tropeco && <GuardarCopia texto={() => escreverSave(save)} aoFechar={() => setPedeCopia(false)} />}
      {save.aviso && folha === null && !tropeco && (
        <Folha id="titulo-aviso" titulo="Aviso" aoFechar={entendiAviso}>
          <p class="meta">{save.aviso}</p>
          <div class="acoes">
            <button class="botao" type="button" autoFocus onClick={entendiAviso}>
              Entendi
            </button>
          </div>
        </Folha>
      )}
    </IrAPergunta.Provider>
  );
}

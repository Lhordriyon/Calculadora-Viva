import { Retornos } from './Retornos.tsx';
import type { Retorno } from '../motor/tipos.ts';
import { useState } from 'preact/hooks';
import type { TipoFamilia } from '../motor/constantes.ts';
import type { Conteudo } from '../motor/conteudo.ts';
import { cidadesPorRegiao, TALENTOS_DA_CRIACAO, type EscolhaOrigem, type Gosto, type Talento, type Talentos } from '../motor/origem.ts';
import { doTempo, HOJE } from '../motor/tempo.ts';
import type { Genero } from '../motor/tipos.ts';
import { Marca } from './Marca.tsx';
import { Consentimento } from './Observacao.tsx';
import { LINK_APK, NO_APP } from './formato.ts';

interface Props {
  conteudo: Conteudo;
  vidas: number;
  aviso: string | undefined;
  aoNascer: (origem?: EscolhaOrigem, ano?: number) => void;
  /** As vidas que a anterior deixou em aberto (retorno.ts). */
  retornos: readonly Retorno[];
  aoVoltarNoTempo: (r: Retorno) => void;
  /** Vindo de "Nova vida": a escolha da origem já aberta. */
  escolherDeInicio?: boolean;
  /** Voltar para a vida que estava em andamento. */
  aoVoltar?: () => void;
}

const REGIOES: Record<string, string> = { norte: 'Norte', nordeste: 'Nordeste', centro_oeste: 'Centro-Oeste', sudeste: 'Sudeste', sul: 'Sul' };
const TALENTOS: { id: Talento; nome: string }[] = [
  { id: 'saude', nome: 'Saúde' },
  { id: 'inteligencia', nome: 'Inteligência' },
  { id: 'aparencia', nome: 'Aparência' },
  { id: 'felicidade', nome: 'Alegria' },
];
const NIVEIS = ['Pouco', 'Médio', 'Muito'];
const MEDIOS: Record<Talento, number> = { saude: 1, inteligencia: 1, aparencia: 1, felicidade: 1 };

/** Os anos em que dá para nascer antes de hoje (tempo.ts): cada um começa numa época. */
const ANOS_DE_ANTES: { id: number; nome: string; nota: string }[] = [
  { id: 1822, nome: '1822', nota: 'A época da vela: o ano da Independência. Você cresce com um imperador criança, vê o primeiro trem e envelhece até a República.' },
  { id: 1872, nome: '1872', nota: 'A época do Império: o ano em que o Brasil se contou pela primeira vez. Você vê a escravidão acabar aos 16, a República chegar aos 17 e o lampião virar luz.' },
  { id: 1900, nome: '1900', nota: 'A época do lampião: o bonde, o telegrama e a rua que acaba onde acaba a luz. Quem atravessa o século inteiro chega às chaminés, e com sorte aos botões.' },
  { id: 1940, nome: '1940', nota: 'A época das chaminés: rádio na janela, carta que demora e o apito da fábrica. Você chega aos dias de hoje com 86 anos, se chegar.' },
  { id: 1970, nome: '1970', nota: 'O fim das chaminés: televisão na sala, fila do telefone e preço que muda no meio da compra.' },
  { id: 1990, nome: '1990', nota: 'A época dos botões: jornal de domingo, computador com ar-condicionado e a internet chegando aos seus oito anos.' },
];

/** Uma fileira de chips com "Sortear" (undefined) e as opções. */
function Opcoes<T extends string | number>({ rotulo, valor, opcoes, aoMudar }: { rotulo: string; valor: T | undefined; opcoes: { id: T; nome: string }[]; aoMudar: (v: T | undefined) => void }) {
  return (
    <div class="escolhas-origem" role="group" aria-label={rotulo}>
      <button type="button" class="chip-origem" aria-pressed={valor === undefined} onClick={() => aoMudar(undefined)}>
        Sortear
      </button>
      {opcoes.map((o) => (
        <button type="button" class="chip-origem" key={String(o.id)} aria-pressed={valor === o.id} onClick={() => aoMudar(o.id)}>
          {o.nome}
        </button>
      ))}
    </div>
  );
}

/** Talentos em pontos: quatro médios, ou um "muito" à custa de um "pouco". */
function EscolherTalentos({ talentos, aoMudar }: { talentos: Talentos | undefined; aoMudar: (t: Talentos | undefined) => void }) {
  const usados = talentos ? Object.values(talentos).reduce((s, n) => s + n, 0) : 0;
  const livres = TALENTOS_DA_CRIACAO - usados;
  return (
    <>
      <div class="escolhas-origem" role="group" aria-label="Talentos">
        <button type="button" class="chip-origem" aria-pressed={!talentos} onClick={() => aoMudar(undefined)}>
          Sortear
        </button>
        <button type="button" class="chip-origem" aria-pressed={Boolean(talentos)} onClick={() => aoMudar(talentos ?? { ...MEDIOS })}>
          Escolher
        </button>
      </div>
      {talentos && (
        <div class="talentos">
          <p class="nota-origem">{livres > 0 ? `${livres} ${livres === 1 ? 'ponto livre' : 'pontos livres'}.` : 'Para subir um, baixe outro.'}</p>
          {TALENTOS.map((t) => (
            <div class="talento" key={t.id}>
              <span>{t.nome}</span>
              <div class="escolhas-origem" role="group" aria-label={t.nome}>
                {NIVEIS.map((n, nivel) => {
                  const atual = talentos[t.id] ?? 1;
                  const cabe = nivel <= atual || nivel - atual <= livres;
                  return (
                    <button
                      type="button"
                      class="chip-origem"
                      key={n}
                      aria-pressed={atual === nivel}
                      disabled={!cabe}
                      onClick={() => aoMudar({ ...talentos, [t.id]: nivel })}
                    >
                      {n}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

/** Um toque para nascer; criar o personagem é opcional e fica recolhido. O que não for escolhido é sorteado. */
export function Abertura({ conteudo, vidas, aviso, aoNascer, retornos, aoVoltarNoTempo, escolherDeInicio = false, aoVoltar }: Props) {
  const [escolhendo, setEscolhendo] = useState(escolherDeInicio);
  const [nome, setNome] = useState('');
  const [sobrenome, setSobrenome] = useState('');
  const [genero, setGenero] = useState<Genero | undefined>(undefined);
  const [gosta, setGosta] = useState<Gosto | undefined>(undefined);
  const [cidade, setCidade] = useState('');
  const [classe, setClasse] = useState<number | undefined>(undefined);
  const [familia, setFamilia] = useState<TipoFamilia | undefined>(undefined);
  const [linhagem, setLinhagem] = useState<string | undefined>(undefined);
  const [irmaos, setIrmaos] = useState<number | undefined>(undefined);
  const [traco, setTraco] = useState<string | undefined>(undefined);
  const [ano, setAno] = useState<number | undefined>(undefined);
  const [talentos, setTalentos] = useState<Talentos | undefined>(undefined);
  const { classes, familias, tracosJogador } = conteudo.mundo;
  const { linhagens } = doTempo(conteudo, ano ?? HOJE).mundo;
  const defLinhagem = linhagens.find((l) => l.id === linhagem);
  const f = genero === 'f';

  /** A cidade escolhida pode ainda não existir no ano novo: aí volta para o sorteio. */
  const mudarAno = (novo: number | undefined): void => {
    setAno(novo);
    if (!doTempo(conteudo, novo ?? HOJE).mundo.cidades.some((x) => x.nome === cidade)) setCidade('');
  };

  const escolha = (): EscolhaOrigem => ({
    ...(nome.trim() ? { nome } : {}),
    ...(sobrenome.trim() ? { sobrenome } : {}),
    ...(genero ? { genero } : {}),
    ...(gosta ? { gosta } : {}),
    ...(cidade ? { cidade } : {}),
    ...(classe !== undefined ? { classe } : {}),
    ...(familia ? { familia } : {}),
    ...(linhagem ? { linhagem } : {}),
    ...(irmaos !== undefined ? { irmaos } : {}),
    ...(traco ? { traco } : {}),
    ...(talentos ? { talentos } : {}),
  });

  return (
    <main class={escolhendo ? 'abertura' : 'abertura v-inicio'}>
      {escolhendo ? <header class="v-criar"><Marca /><h1>Criar o personagem</h1></header> : <>
        <header class="v-capa">
          <img src={import.meta.env.BASE_URL + 'cenas/trajetoria.webp'} alt="" />
          <h1>Trajetória<small>sua vida, suas escolhas</small></h1>
        </header>
        <p class="v-lema">O que você faz hoje pode mudar a vida de quem vem depois.</p>
      </>}
      {aviso && (
        <p class="aviso-save" role="status">
          {aviso}
        </p>
      )}
      <Retornos vidas={retornos} aoVoltar={aoVoltarNoTempo} />
      {escolhendo && (
        <section class="origem" aria-label="Criar o personagem">
          <fieldset>
            <legend>Quem</legend>
            <div class="campos-nome">
              <input class="campo" type="text" value={nome} maxLength={24} placeholder="Nome (ou sorteado)" aria-label="Nome" onInput={(ev) => setNome(ev.currentTarget.value)} />
              <input
                class="campo"
                type="text"
                value={sobrenome}
                maxLength={24}
                placeholder="Sobrenome (ou sorteado)"
                aria-label="Sobrenome"
                onInput={(ev) => setSobrenome(ev.currentTarget.value)}
              />
            </div>
            <Opcoes
              rotulo="Gênero"
              valor={genero}
              opcoes={[
                { id: 'f', nome: 'Menina' },
                { id: 'm', nome: 'Menino' },
              ]}
              aoMudar={setGenero}
            />
            <Opcoes
              rotulo="No amor, gosta de"
              valor={gosta}
              opcoes={[
                { id: 'f', nome: 'Mulheres' },
                { id: 'm', nome: 'Homens' },
                { id: 'todos', nome: 'Todos' },
              ]}
              aoMudar={setGosta}
            />
          </fieldset>
          <fieldset>
            <legend>Quando</legend>
            <div class="escolhas-origem" role="group" aria-label="Quando nascer">
              <button type="button" class="chip-origem" aria-pressed={ano === undefined} onClick={() => mudarAno(undefined)}>
                Hoje
              </button>
              {ANOS_DE_ANTES.map((x) => (
                <button type="button" class="chip-origem" key={x.id} aria-pressed={ano === x.id} onClick={() => mudarAno(x.id)}>
                  {x.nome}
                </button>
              ))}
            </div>
            {ano !== undefined && <p class="nota-origem">{ANOS_DE_ANTES.find((x) => x.id === ano)!.nota} O dinheiro aparece em reais de hoje.</p>}
          </fieldset>
          <fieldset>
            <legend>Cidade</legend>
            <select class="campo" value={cidade} aria-label="Cidade" onChange={(ev) => setCidade(ev.currentTarget.value)}>
              <option value="">Sortear</option>
              {cidadesPorRegiao(doTempo(conteudo, ano ?? HOJE)).map((g) => (
                <optgroup label={REGIOES[g.regiao] ?? g.regiao} key={g.regiao}>
                  {g.cidades.map((x) => (
                    <option value={x.nome} key={x.nome}>
                      {x.nome} ({x.uf})
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </fieldset>
          <fieldset>
            <legend>Linhagem</legend>
            <div class="escolhas-origem">
              <button type="button" class="chip-origem" aria-pressed={linhagem === undefined} onClick={() => setLinhagem(undefined)}>
                Nenhuma
              </button>
              {linhagens.map((l) => (
                <button type="button" class="chip-origem" key={l.id} aria-pressed={linhagem === l.id} onClick={() => setLinhagem(l.id)}>
                  {l.nome.replace(/^família /, '')}
                </button>
              ))}
            </div>
            {defLinhagem && <p class="nota-origem">{defLinhagem.descricao}</p>}
          </fieldset>
          <fieldset disabled={linhagem !== undefined}>
            <legend>Onde nascer</legend>
            <Opcoes rotulo="Classe" valor={classe} opcoes={classes.map((k, i) => ({ id: i, nome: k.nome.replace(/^família /, '') }))} aoMudar={setClasse} />
          </fieldset>
          <fieldset>
            <legend>Que família</legend>
            <Opcoes rotulo="Família" valor={familia} opcoes={familias.map((x) => ({ id: x.id, nome: x.nome.replace(/^família /, '') }))} aoMudar={setFamilia} />
          </fieldset>
          <fieldset>
            <legend>Irmãos</legend>
            <Opcoes rotulo="Irmãos" valor={irmaos} opcoes={[0, 1, 2, 3, 4, 5].map((n) => ({ id: n, nome: n === 0 ? 'Filho único' : String(n) }))} aoMudar={setIrmaos} />
          </fieldset>
          <fieldset>
            <legend>Jeito</legend>
            <Opcoes rotulo="Jeito" valor={traco} opcoes={tracosJogador.map((t) => ({ id: t.id, nome: f ? t.nome.f : t.nome.m }))} aoMudar={setTraco} />
          </fieldset>
          <fieldset>
            <legend>Talentos</legend>
            <EscolherTalentos talentos={talentos} aoMudar={setTalentos} />
          </fieldset>
        </section>
      )}
      <button class="botao grande" type="button" onClick={() => aoNascer(escolhendo ? escolha() : undefined, escolhendo ? ano : undefined)}>
        {escolhendo ? 'Nascer assim' : vidas > 0 ? 'Nascer de novo' : 'Nascer'}
      </button>
      {!escolhendo && (
        <button class="botao secundario" type="button" onClick={() => setEscolhendo(true)}>
          Criar o personagem
        </button>
      )}
      {escolhendo && (
        <button class="botao secundario" type="button" onClick={() => aoNascer(undefined)}>
          Sortear tudo
        </button>
      )}
      {aoVoltar && (
        <button class="botao secundario" type="button" onClick={aoVoltar}>
          Voltar para a vida atual
        </button>
      )}
      {!NO_APP && !aoVoltar && (
        <a class="botao secundario" href={LINK_APK}>
          Baixar o app para Android
        </a>
      )}
      {!escolhendo && <Consentimento />}
    </main>
  );
}

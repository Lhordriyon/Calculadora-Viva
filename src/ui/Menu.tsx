import { useEffect, useRef, useState } from 'preact/hooks';
import { Folha } from './Folha.tsx';
import { escreverSave, importarSave, type Save } from '../jogo/salvar.ts';
import type { Conteudo } from '../motor/conteudo.ts';
import { horasEmTexto } from '../motor/novidade.ts';
import { exportarSave } from './exportar.ts';
import { anos, LINK_APK, NO_APP } from './formato.ts';
import { explica, ligarExplicacoes } from './explicar.ts';
import { ligarMomentos, momentosLigados } from './Momento.tsx';
import { ligarVibracao, podeVibrar, vibracaoLigada, vibrar } from './vibrar.ts';
import { EfeitoBorboleta } from './EfeitoBorboleta.tsx';
import { JeitoDeJogar } from './Observacao.tsx';

interface Props {
  viva: boolean;
  save: Save;
  conteudo: Conteudo;
  aoFechar: () => void;
  aoNovaVida: () => void;
  /** Troca o save do aparelho pelo que veio de fora (a vida e a memória entre vidas). */
  aoImportar: (save: Save) => void;
  /** Quem joga apagou a observação: o que ele pulou é esquecido também. */
  aoEsquecerPressa: () => void;
  /** Os gráficos da vida e do país, e o mapa (as duas folhas abrem no lugar do menu). */
  aoGraficos?: () => void;
  aoMapa?: () => void;
  /** A tela de novidades do lançamento. */
  aoNovidades?: () => void;
  /** As horas boas desta sessão, em segundos (o total está no save). */
  boasDaSessao?: number;
}

/** O que o save trazido tem, para quem vai trocar saber o que está trocando. */
function descrever(s: Save): string {
  const eu = s.vida?.entidades['eu'];
  const vida = s.vida && eu ? `${eu.nome} ${s.vida.sobrenome}, ${anos(s.vida.idade)}${s.vida.vivo ? '' : ' (vida terminada)'}` : 'nenhuma vida em andamento';
  const terminadas = s.vidas === 0 ? 'nenhuma vida terminada' : s.vidas === 1 ? '1 vida terminada' : `${s.vidas} vidas terminadas`;
  return `${vida}; ${terminadas} neste save.`;
}

export function Menu({ viva, save, conteudo, aoFechar, aoNovaVida, aoImportar, aoEsquecerPressa, aoGraficos, aoMapa, aoNovidades, boasDaSessao }: Props) {
  const [mensagem, setMensagem] = useState('');
  const [colando, setColando] = useState(false);
  const [trazido, setTrazido] = useState<Save | null>(null);
  const [vibra, setVibra] = useState(vibracaoLigada);
  const [momentos, setMomentos] = useState(momentosLigados);
  const [aula, setAula] = useState(() => explica(save.vidas));
  const arquivo = useRef<HTMLInputElement>(null);
  const colado = useRef<HTMLTextAreaElement>(null);
  const resposta = useRef<HTMLDivElement>(null);

  // O resumo do save trazido e as mensagens ficam no fim da folha: ela rola até eles.
  useEffect(() => {
    if (trazido || mensagem) resposta.current?.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }, [trazido, mensagem]);


  async function exportar() {
    const frase = await exportarSave(escreverSave(save));
    if (frase) setMensagem(frase);
  }

  function ler(texto: string) {
    const s = importarSave(texto, conteudo);
    setTrazido(s);
    setMensagem(s ? '' : 'Isso não é um save do Trajetória. Nada mudou.');
  }

  async function lerArquivo(e: Event) {
    const f = (e.currentTarget as HTMLInputElement).files?.[0];
    (e.currentTarget as HTMLInputElement).value = '';
    if (f) ler(await f.text());
  }

  return (
    <Folha id="titulo-menu" titulo="Menu" aoFechar={aoFechar}>
        {save.vida && (aoGraficos || aoMapa) && (
          <div class="acoes">
            {aoNovidades && (
              <button class="botao" type="button" onClick={aoNovidades}>
                Novidades: Carne e Osso
              </button>
            )}
            {aoGraficos && (
              <button class="botao secundario" type="button" onClick={aoGraficos}>
                Gráficos da vida e do país
              </button>
            )}
            {aoMapa && (
              <button class="botao secundario" type="button" onClick={aoMapa}>
                Mapa
              </button>
            )}
          </div>
        )}
        <div class="acoes">
          <button class="botao secundario" type="button" onClick={aoNovaVida}>
            Começar outra vida
          </button>
          {viva && <p class="meta">Na próxima tela você escolhe como vai ser a nova vida. Esta só acaba quando a outra nascer.</p>}
          {!NO_APP && (
            <a class="botao secundario" href={LINK_APK}>
              Baixar o app para Android
            </a>
          )}
        </div>
        <h3 class="menu-save">Horas boas</h3>
        <dl class="medidor">
          <div>
            <dt>Nesta sessão</dt>
            <dd>{horasEmTexto(boasDaSessao ?? 0)}</dd>
          </div>
          <div>
            <dt>Ao todo</dt>
            <dd>{horasEmTexto(save.regua?.boas ?? 0)}</dd>
          </div>
          <div>
            <dt>Tempo lido</dt>
            <dd>{horasEmTexto(save.regua?.lidos ?? 0)}</dd>
          </div>
        </dl>
        <p class="meta">
          Conta o tempo de ler uma situação que este aparelho nunca mostrou: {new Set([...Object.keys(save.memoria.lidas ?? {}), ...(save.regua?.nesta ?? [])]).size} cenas já passaram por aqui, em todas as vidas. Cena repetida, relatório do ano e
          menu valem zero.
        </p>
        <h3 class="menu-save">O aparelho</h3>
        <div class="acoes">
          <button
            class="botao secundario"
            type="button"
            role="switch"
            aria-checked={aula}
            onClick={() => {
              ligarExplicacoes(!aula);
              setAula(!aula);
            }}
          >
            Explicações nas telas: {aula ? 'ligadas' : 'recolhidas'}
          </button>
        </div>
        {podeVibrar() && (
          <>
            <div class="acoes">
              <button
                class="botao secundario"
                type="button"
                role="switch"
                aria-checked={vibra}
                onClick={() => {
                  ligarVibracao(!vibra);
                  setVibra(!vibra);
                  if (!vibra) vibrar('decisao');
                }}
              >
                Vibração nas escolhas: {vibra ? 'ligada' : 'desligada'}
              </button>
            </div>
          </>
        )}
        <div class="acoes">
          <button
            class="botao secundario"
            type="button"
            role="switch"
            aria-checked={momentos}
            onClick={() => {
              ligarMomentos(!momentos);
              setMomentos(!momentos);
            }}
          >
            Momentos em tela cheia: {momentos ? 'ligados' : 'desligados'}
          </button>
        </div>
        {save.vida && <EfeitoBorboleta historico={save.vida.historico} />}
        <JeitoDeJogar vida={save.vida ?? null} conteudo={conteudo} memoria={save.memoria} aoApagar={aoEsquecerPressa} aoMensagem={setMensagem} />
        <h3 class="menu-save">O save</h3>
        <p class="meta">Fica neste aparelho. Exporte para guardar uma cópia ou levar para outro aparelho.</p>
        <div class="acoes">
          <button class="botao secundario" type="button" onClick={() => void exportar()}>
            Exportar o save
          </button>
          <button class="botao secundario" type="button" onClick={() => arquivo.current?.click()}>
            Importar um save
          </button>
          <input ref={arquivo} type="file" accept=".txt,.json,text/plain,application/json" hidden onChange={(e) => void lerArquivo(e)} />
          {!colando ? (
            <button class="botao secundario" type="button" onClick={() => setColando(true)}>
              Colar um save
            </button>
          ) : (
            <>
              <label class="meta" for="save-colado">
                Cole aqui o texto do save:
              </label>
              <textarea id="save-colado" class="save-colado" ref={colado} rows={3} />
              <button class="botao secundario" type="button" onClick={() => ler(colado.current?.value ?? '')}>
                Ler o save colado
              </button>
            </>
          )}
        </div>
        <div ref={resposta}>
          {trazido && (
            <div class="save-trazido" role="status">
              <p>{descrever(trazido)}</p>
              {trazido.aviso && <p class="meta">{trazido.aviso}</p>}
              <p class="meta">Trocar apaga a vida e a memória deste aparelho e põe as do save no lugar.</p>
              <div class="acoes">
                <button class="botao" type="button" onClick={() => aoImportar(trazido)}>
                  Trocar pelo save importado
                </button>
                <button class="botao secundario" type="button" onClick={() => setTrazido(null)}>
                  Cancelar
                </button>
              </div>
            </div>
          )}
          {mensagem && (
            <p class="aviso" role="status">
              {mensagem}
            </p>
          )}
        </div>
    </Folha>
  );
}

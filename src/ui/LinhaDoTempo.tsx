import { memo } from 'preact/compat';
import { useMemo } from 'preact/hooks';
import { parteEfetiva } from '../motor/campos.ts';
import { nomeNaEpoca } from '../motor/pessoas.ts';
import { cenarioDe, idDaRef } from '../arte/encenar.ts';
import { nomeDoVerbo } from '../motor/acoes.ts';
import type { Conteudo } from '../motor/conteudo.ts';
import type { Entrada, EstadoVida } from '../motor/tipos.ts';
import { capitulosDe, type Capitulo } from '../motor/capitulos.ts';
import { porqueDe } from '../motor/virada.ts';
import { conteudo } from '../conteudo.ts';
import { aosAnos, chipsDoBalanco, chipDosAlugueis, chipsDe, contasSaoNoticia, contasVistas, type ContasVistas, ehMarco, naLinhaDoTempo, resumirDiretorias, semContaRepetida, type Chip } from './formato.ts';
import { Icone } from './Icones.tsx';
import { frasesDe } from './frases.ts';

/** O verbo de uma ação ("Estudar"), para a etiqueta da entrada. */
function verboDe(h: Entrada, c: Conteudo): string | undefined {
  if (h.tipo !== 'acao' || !h.ref) return undefined;
  const s = c.porId.get(h.ref);
  return s?.verbo ? nomeDoVerbo(s.verbo, h.idade) : undefined;
}

/** Operações da folha (e regras que contam algo) pelo grupo do ref: "empresa:abrir" → Empresa. */
const GRUPOS: Record<string, string> = { horizonte: 'Horizontes', descoberta: 'Descoberta', rede: 'Comunidade', laboratorio: 'Ciência', empresa: 'Empresa', bens: 'Compra', carreira: 'Carreira', faculdade: 'Faculdade', mudanca: 'Mudança', poder: 'Política', carteira: 'Dinheiro', testamento: 'Testamento', jogada: 'Fortuna', lugar: 'No país', porte: 'Grupo', conselho: 'Grupo', valor: 'Grupo' };
/** O que aconteceu fora da sua casa, pelo assunto: a posse é política, a crise lá de fora é do mundo, o ciclo é economia. */
const DO_MUNDO: Record<string, string> = { governo: 'Política', exterior: 'O mundo', guerra: 'O mundo', defesa: 'O mundo', era: 'A época', pesquisa: 'Ciência', grandes: 'Os mais ricos', crenca: 'O país' };
function etiquetaDoMundo(ref: string | undefined): string {
  return DO_MUNDO[ref?.split(':')[0] ?? ''] ?? 'Economia';
}
function etiquetaDoGrupo(ref: string | undefined): string | undefined {
  const grupo = ref?.split(':')[0] ?? '';
  return GRUPOS[grupo];
}

interface PropsItem {
  h: Entrada;
  /** Tem cena própria e acabou de ser lida inteira no palco: aqui ficam a escolha e o que deu, e a pergunta a um toque. */
  lida: boolean;
  /** O que a criança fez no ano também passou inteiro no palco: se não couber de novo, encolhe (App.tsx › rolar). */
  feita: boolean;
  nova: boolean;
  nomeDe: (papel: string, entrada: number) => string | undefined;
  /** O balanço do ano (e os aluguéis), numa linha discreta antes da primeira entrada visível dele. */
  balanco: Chip[];
  /** A causa de um ano anterior, no que aconteceu com quem joga (eventos, iniciativas dos outros, a morte). */
  porque: { idade: number; texto: string } | null;
  /** O capítulo da vida que esta entrada fecha (capitulos.ts). */
  capitulo: Capitulo | undefined;
  /** Longe do fim do livro: só é desenhada perto da tela (estilo.css › .ano.antiga). */
  antiga: boolean;
  /** O ano das diretorias (formato.ts › resumirDiretorias): o que cada uma decidiu, a um toque. */
  detalhes?: string[] | undefined;
}

function ItemDoLivro({ h, lida, feita, nova, nomeDe, balanco, porque, capitulo, antiga, detalhes }: PropsItem) {
  const chips = chipsDe(h, (papel) => nomeDe(papel, h.id));
  const verbo = h.tipo === 'mundo' ? etiquetaDoMundo(h.ref) : h.tipo === 'dinheiro' || h.tipo === 'regra' ? etiquetaDoGrupo(h.ref) : verboDe(h, conteudo);
  // Os marcos da vida (o ENEM, o primeiro emprego, a aposentadoria…) ganham o destaque dourado.
  // E as conquistas da influência (poder.ts › conquistasDoAno) e o sonho realizado.
  const marco = ehMarco(h, conteudo);
  return (
    <li class={`ano ${h.tipo}${marco ? ' marco' : ''}${antiga ? ' antiga' : ''}`} data-id={h.id}>
      {/* As contas do ano vêm antes da cena, em linha própria: não são efeito do que aconteceu nela. */}
      {balanco.length > 0 && (
        <p class="balanco">
          Contas do ano:{' '}
          {balanco.map((c, i) => (
            <span class={[c.ruim && 'ruim', i > 1 && 'extra'].filter(Boolean).join(' ') || undefined} key={c.texto}>
              {i > 0 ? ' · ' : ''}
              {c.texto}
            </span>
          ))}
        </p>
      )}
      <span class="idade" aria-label={`${h.idade} anos`}>
        {h.idade}
      </span>
      <div class={`entrada ${h.tipo}${marco ? ' marco' : ''}${nova ? ' nova' : ''}${lida || feita ? ' foi-lida' : ''}`}>
        {marco ? (
          <span class="etiqueta etiqueta-marco">
            <Icone nome="coroa" tamanho={15} /> Marco da trajetória{verbo ? ` · ${verbo}` : ''}
          </span>
        ) : (
          verbo && <span class="etiqueta">{verbo}</span>
        )}
        {feita && (
          <details class="ja-lida curta">
            <summary class="escolhida">→ {h.escolha?.texto ?? h.resumo}</summary>
            <p>{h.resultado ?? h.texto}</p>
          </details>
        )}
        {!lida && <p>{h.ref === 'sisic:ano' ? h.texto.split('\n')[0] : h.texto}</p>}
        {h.ref === 'sisic:ano' && h.texto.includes('\n') && (
          <details class="diretorias">
            <summary>As contas do ano</summary>
            {h.texto.split('\n').slice(1).map((t) => (
              <p key={t}>{t}</p>
            ))}
          </details>
        )}
        {detalhes && (
          <details class="diretorias">
            <summary>O que cada uma decidiu</summary>
            {detalhes.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </details>
        )}
        {lida ? (
          <details class="ja-lida">
            <summary class="escolhida">→ {h.escolha!.texto}</summary>
            <p>{h.texto}</p>
            <p class="so-no-aperto">{h.resultado}</p>
            {porque && <p class="porque">Porque {aosAnos(porque.idade)}, {porque.texto}.</p>}
          </details>
        ) : (
          <>
            {h.escolha && <p class="escolhida">→ {h.escolha.texto}</p>}
          </>
        )}
        {h.resultado && <p class="resultado">{h.resultado}</p>}
        {(lida || feita) && (
          <p class="frases">
            {frasesDe(h.resultado ?? h.texto).map((f) => (
              <span key={f}>{f} </span>
            ))}
          </p>
        )}
        {capitulo && (
          <p class="capitulo">
            <span class="etiqueta">capítulo</span> {capitulo.titulo}, {capitulo.de === capitulo.ate ? `aos ${capitulo.de}` : `dos ${capitulo.de} aos ${capitulo.ate}`}
          </p>
        )}
        {/* Acabou de ser lido inteiro no cartão: aqui vai junto do texto, e não cortado no fim da linha. */}
        {porque && !lida && (
          <p class="porque">
            Porque {aosAnos(porque.idade)}, {porque.texto}.
          </p>
        )}
        {chips.length > 0 && (
          <ul class="chips">
            {chips.map((c) => (
              <li
                class={`chip${c.ruim ? ' ruim' : ''}${c.neutro ? ' neutro' : ''}`}
                style={c.cor && !c.ruim ? { '--cor': c.cor } : undefined}
                key={c.texto}
              >
                {c.texto}
              </li>
            ))}
          </ul>
        )}
      </div>
    </li>
  );
}

const mesmosChips = (a: Chip[], b: Chip[]): boolean => a.length === b.length && a.every((x, i) => x.texto === b[i]!.texto && x.ruim === b[i]!.ruim);

/**
 * Uma entrada lançada não muda mais (o livro só cresce, e a cópia da vida a cada toque divide as antigas): só
 * redesenha a que ficou nova, ganhou o balanço do ano ou o porquê.
 */
const Item = memo(
  ItemDoLivro,
  (a, b) =>
    a.h === b.h &&
    a.lida === b.lida &&
    a.feita === b.feita &&
    a.nova === b.nova &&
    mesmosChips(a.balanco, b.balanco) &&
    a.porque?.idade === b.porque?.idade &&
    a.porque?.texto === b.porque?.texto &&
    a.capitulo?.fim === b.capitulo?.fim &&
    a.antiga === b.antiga,
);

/** O porquê de cada entrada, calculado uma vez: ele só olha as causas, que são entradas mais antigas. */
const porques = new WeakMap<Entrada, { idade: number; texto: string } | null>();
function porqueGuardado(h: Entrada, porId: ReadonlyMap<number, Entrada>): { idade: number; texto: string } | null {
  let p = porques.get(h);
  if (p === undefined) {
    p = porqueDe(h, porId);
    porques.set(h, p);
  }
  return p;
}

/** O balanço de cada ano, calculado uma vez para cada parte nas empresas (o chip mostra a parte de quem joga). */
const balancosGuardados = new WeakMap<Entrada, { partes: string; chips: Chip[]; contas: ContasVistas }>();
function balancoGuardado(regra: Entrada, partes: string, participacao: Record<string, number>): { chips: Chip[]; contas: ContasVistas } {
  const x = balancosGuardados.get(regra);
  if (x && x.partes === partes) return x;
  const chips = [...chipsDoBalanco(regra, participacao), chipDosAlugueis(regra)].filter((c): c is Chip => c !== null);
  const novo = { partes, chips, contas: contasVistas(regra, participacao) };
  balancosGuardados.set(regra, novo);
  return novo;
}

/** As últimas entradas do livro, sempre desenhadas (uns dez anos de história: a rolagem até o ano novo mede alturas de verdade). */
const RECENTES = 48;

/** Quantos anos o mesmo porquê fica sem aparecer de novo embaixo das cenas. */
const ANOS_SEM_REPETIR = 12;

/** `lendo` é a entrada que o palco está mostrando num cartão (a ação livre recém-feita): ela só entra na linha depois de lida. */
export function LinhaDoTempo({ vida, novasDesde, lendo }: { vida: EstadoVida; novasDesde: number; lendo?: number | undefined }) {
  const historico = vida.historico;
  const nomeDe = (papel: string, entrada: number) => nomeNaEpoca(vida, papel, entrada);
  // A parte de quem joga em cada empresa (a chave muda só quando alguma parte muda).
  const partes = Object.values(vida.entidades)
    .filter((x) => x.tipo === 'empresa')
    .map((x) => `${x.id}:${parteEfetiva(vida,x)}`)
    .join(',');
  const participacao = useMemo(() => Object.fromEntries(partes.split(',').filter(Boolean).map((p) => [p.split(':')[0]!, Number(p.split(':')[1])])), [partes]);
  const porId = useMemo(() => new Map(historico.map((h) => [h.id, h])), [historico]);
  // O capítulo que cada entrada fecha: a peneira lê o livro inteiro uma vez por mudança dele.
  const capitulos = useMemo(() => new Map(capitulosDe(vida, conteudo).map((k) => [k.fim, k])), [historico.length, historico.at(-1)]);
  // Cada ano tem uma entrada invisível com as regras (salário, rendimentos, inflação, empresa): o balanço dela vai na primeira entrada visível do ano.
  const balancos = useMemo(() => {
    const m = new Map<number, Chip[]>();
    let regra: Entrada | undefined;
    let vistas: ContasVistas | undefined;
    let contaDita: ContasVistas | undefined;
    let ditaAos = 0;
    for (const h of historico) {
      // Só a entrada das regras do ano tem as contas: a notícia calada que vem depois dela não ocupa o lugar.
      if (h.ref === 'ano') regra = h;
      else if (regra && h.idade === regra.idade && naLinhaDoTempo(h)) {
        const { chips, contas } = balancoGuardado(regra, partes, participacao);
        // O mesmo número todo ano é ruído: a linha volta quando as contas mudaram.
        if (chips.length > 0 && contasSaoNoticia(contas, vistas)) {
          m.set(h.id, semContaRepetida(chips, contas, contaDita));
          vistas = contas;
          // A conta dita vale por dez anos: depois disso, ninguém lembra do número.
          if (!contaDita || h.idade - ditaAos >= 10 || semContaRepetida(chips, contas, contaDita).length === chips.length) [contaDita, ditaAos] = [contas, h.idade];
        }
        regra = undefined;
      }
    }
    return m;
  }, [historico, partes, participacao]);
  // O mesmo porquê não se repete em cenas vizinhas: cinco anos de faculdade não precisam lembrar cinco vezes da prova.
  const repetidos = useMemo(() => {
    const dito = new Map<string, number>();
    const fora = new Set<number>();
    for (const h of historico) {
      if (!naLinhaDoTempo(h)) continue;
      const p = porqueGuardado(h, porId);
      if (!p) continue;
      const chave = `${p.idade}:${p.texto}`;
      const antes = dito.get(chave);
      if (antes !== undefined && h.idade - antes < ANOS_SEM_REPETIR) fora.add(h.id);
      else dito.set(chave, h.idade);
    }
    return fora;
  }, [historico, porId]);
  const { resumos, dentro } = useMemo(() => resumirDiretorias(historico), [historico]);
  return (
    <ol class="linha-do-tempo" aria-label="Linha do tempo da vida">
      {historico.map((h, i) =>
        !naLinhaDoTempo(h) || dentro.has(h.id) || h.id === lendo ? null : (
          <Item
            h={resumos.get(h.id)?.entrada ?? h}
            detalhes={resumos.get(h.id)?.detalhes}
            lida={h.idade === vida.idade && h.tipo !== 'acao' && Boolean(h.escolha && h.resultado && cenarioDe(idDaRef(h.ref))) && !resumos.has(h.id)}
            feita={h.tipo === 'acao' && h.idade < 18 && h.idade >= vida.idade - 1 && Boolean((h.escolha || h.resumo) && cenarioDe(idDaRef(h.ref)))}
            nova={i >= novasDesde}
            nomeDe={nomeDe}
            balanco={balancos.get(h.id) ?? []}
            porque={repetidos.has(h.id) ? null : porqueGuardado(h, porId)}
            capitulo={capitulos.get(h.id)}
            antiga={i < historico.length - RECENTES}
            key={h.id}
          />
        ),
      )}
    </ol>
  );
}

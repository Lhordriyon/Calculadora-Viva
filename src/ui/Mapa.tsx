import { useEffect, useMemo, useState } from 'preact/hooks';
import type { Conteudo } from '../motor/conteudo.ts';
import type { EstadoVida } from '../motor/tipos.ts';
import { Folha } from './Folha.tsx';
import { marcaPrincipal, marcasDoMapa, molduraDe, ORDEM, ROTULOS, type Marca, type TipoDeMarca } from './mapa-dados.ts';

type Contornos = typeof import('./mapa-contornos.ts');
/** Onde o mapa está: o mundo, uma das regiões do jogo ou o Brasil por estado. */
type Nivel = { t: 'mundo' } | { t: 'regiao'; id: string } | { t: 'brasil' };
interface Moldura {
  x: number;
  y: number;
  l: number;
  a: number;
}

const BRASIL = 'BRA';
/** A volta do mundo na grade dos contornos: quem fica do outro lado da linha de data é desenhado uma volta adiante. */
const VOLTA = 3600;
const MUNDO: Moldura = { x: 0, y: 60, l: VOLTA, a: 1440 };
const COR: Record<TipoDeMarca, string> = { mora: '--destaque', crise: '--ruim', empresa: '--inteligencia', bem: '--dinheiro', pessoa: '--vinculo', morou: '--texto-suave' };

const centro = (m: Moldura): [number, number] => [m.x + m.l / 2, m.y + m.a / 2];
const com = (m: Moldura, folga: number): Moldura => ({ x: m.x - folga, y: m.y - folga, l: m.l + 2 * folga, a: m.a + 2 * folga });
function juntar(ms: readonly Moldura[]): Moldura {
  const x = Math.min(...ms.map((m) => m.x));
  const y = Math.min(...ms.map((m) => m.y));
  return { x, y, l: Math.max(...ms.map((m) => m.x + m.l)) - x, a: Math.max(...ms.map((m) => m.y + m.a)) - y };
}

function porChave(marcas: readonly Marca[], chave: (m: Marca) => string | undefined): Map<string, Marca[]> {
  const mapa = new Map<string, Marca[]>();
  for (const m of marcas) {
    const k = chave(m);
    if (k === undefined) continue;
    const lista = mapa.get(k);
    if (lista) lista.push(m);
    else mapa.set(k, [m]);
  }
  return mapa;
}

/** As marcas de um lugar, agrupadas pelo tipo, na ordem da legenda; a mesma frase não se repete. */
function ListaDeMarcas({ marcas, comCidade = false }: { marcas: readonly Marca[]; comCidade?: boolean }) {
  return (
    <ul class="mapa-marcas">
      {ORDEM.filter((t) => marcas.some((m) => m.tipo === t)).map((t) => {
        const textos = new Map<string, number>();
        for (const m of marcas) {
          if (m.tipo !== t) continue;
          const texto = comCidade && m.cidade && t !== 'mora' && t !== 'morou' ? `${m.texto}, em ${m.cidade}` : m.texto;
          textos.set(texto, (textos.get(texto) ?? 0) + 1);
        }
        return (
          <li key={t}>
            <i class="mapa-bolinha" style={{ '--cor': `var(${COR[t]})` }} />
            <span>
              <b>{ROTULOS[t]}</b>
              {[...textos].map(([texto, n]) => (
                <span key={texto}>{n > 1 ? `${texto} (${n})` : texto}</span>
              ))}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

function Legenda({ tipos }: { tipos: readonly TipoDeMarca[] }) {
  if (tipos.length === 0) return null;
  return (
    <p class="mapa-legenda">
      {tipos.map((t) => (
        <span key={t}>
          <i class={t === 'crise' ? 'mapa-bolinha area' : 'mapa-bolinha'} style={{ '--cor': `var(${COR[t]})` }} />
          {t === 'mora' ? 'onde mora' : t === 'morou' ? 'onde morou' : ROTULOS[t].toLowerCase()}
        </span>
      ))}
    </p>
  );
}

/** O mapa navegável (I-22, I-118): do mundo à região, ao Brasil e às cidades que o jogo tem. Só mostra o que o estado sabe. */
export function Mapa({ vida, conteudo, aoFechar }: { vida: EstadoVida; conteudo: Conteudo; aoFechar: () => void }) {
  const [contornos, setContornos] = useState<Contornos | null | 'erro'>(null);
  useEffect(() => {
    let vale = true;
    // Os contornos vêm num arquivo à parte, que só é lido aqui (e fica guardado no aparelho com o resto do jogo).
    import('./mapa-contornos.ts').then(
      (m) => vale && setContornos(m),
      () => vale && setContornos('erro'),
    );
    return () => {
      vale = false;
    };
  }, []);

  const marcas = useMemo(() => marcasDoMapa(vida, conteudo), [vida, conteudo]);
  const nacoes = conteudo.frentes.nacoes;
  const porIso = useMemo(() => porChave(marcas, (m) => m.iso), [marcas]);
  const porUf = useMemo(() => porChave(marcas, (m) => (m.iso === BRASIL ? m.uf : undefined)), [marcas]);
  const regiaoDoIso = useMemo(() => new Map<string, string>([[BRASIL, 'sul'], ...nacoes.map((d) => [d.iso, d.regiao] as [string, string])]), [nacoes]);
  const nomeDoIso = useMemo(() => new Map<string, string>([[BRASIL, 'Brasil'], ...nacoes.map((d) => [d.iso, d.nome] as [string, string])]), [nacoes]);
  const casa = marcas.find((m) => m.tipo === 'mora');

  const [nivel, setNivel] = useState<Nivel>(() => (!casa || casa.iso === BRASIL ? { t: 'brasil' } : { t: 'regiao', id: regiaoDoIso.get(casa.iso) ?? 'sul' }));
  const [escolhido, setEscolhido] = useState<string | null>(() => (casa ? (casa.iso === BRASIL ? (casa.uf ?? null) : casa.iso) : null));
  const ir = (n: Nivel, e: string | null = null): void => {
    setNivel(n);
    setEscolhido(e);
  };

  /** As molduras do maior polígono de cada país e de cada estado (o centro e o enquadramento saem delas). */
  const molduras = useMemo(() => {
    if (!contornos || contornos === 'erro') return null;
    const de = (o: Readonly<Record<string, string>>): Map<string, Moldura> => new Map(Object.entries(o).map(([k, d]) => [k, molduraDe(d)]));
    return { paises: de(contornos.PAISES), estados: de(contornos.ESTADOS) };
  }, [contornos]);

  const regiao = nivel.t === 'regiao' ? conteudo.frentes.regioes.find((r) => r.id === nivel.id) : undefined;
  /** O que este nível desenha: os contornos, quanto cada um anda para o lado (a linha de data) e a moldura da tela. */
  const cena = useMemo(() => {
    if (!contornos || contornos === 'erro' || !molduras) return null;
    if (nivel.t === 'brasil') {
      const ids = Object.keys(contornos.ESTADOS);
      return { ids, d: contornos.ESTADOS, m: molduras.estados, dx: new Map<string, number>(), vista: com(juntar(ids.map((k) => molduraDe(contornos.ESTADOS[k]!, true))), 30), dentro: new Set(ids) };
    }
    const ids = Object.keys(contornos.PAISES);
    if (nivel.t === 'mundo') return { ids, d: contornos.PAISES, m: molduras.paises, dx: new Map<string, number>(), vista: MUNDO, dentro: new Set(ids) };
    const dentro = new Set(ids.filter((k) => regiaoDoIso.get(k) === nivel.id));
    // O meio da região pela mediana dos centros: quem está a mais de meia volta dele é desenhado do outro lado.
    const xs = [...dentro].map((k) => centro(molduras.paises.get(k)!)[0]).sort((a, b) => a - b);
    const meio = xs[Math.floor(xs.length / 2)] ?? VOLTA / 2;
    const dx = new Map<string, number>();
    for (const k of ids) {
      const x = centro(molduras.paises.get(k)!)[0];
      if (x - meio > VOLTA / 2) dx.set(k, -VOLTA);
      else if (meio - x > VOLTA / 2) dx.set(k, VOLTA);
    }
    // O enquadramento: os países da região inteiros. Quem atravessa meio mundo (a Rússia) entra só até onde os outros
    // vão, com 12 graus de folga, para não esticar a tela.
    const caixa = (k: string): Moldura => ({ ...molduras.paises.get(k)!, x: molduras.paises.get(k)!.x + (dx.get(k) ?? 0) });
    const comuns = [...dentro].filter((k) => molduras.paises.get(k)!.l <= 1000);
    const base = juntar((comuns.length > 0 ? comuns : [...dentro]).map(caixa));
    const teto = com(base, 120);
    const caixas = [...dentro].map((k) => {
      const m = caixa(k);
      if (m.l <= 1000 || comuns.length === 0) return m;
      const x = Math.max(m.x, teto.x);
      const y = Math.max(m.y, teto.y);
      return { x, y, l: Math.max(1, Math.min(m.x + m.l, teto.x + teto.l) - x), a: Math.max(1, Math.min(m.y + m.a, teto.y + teto.a) - y) };
    });
    return { ids, d: contornos.PAISES, m: molduras.paises, dx, vista: com(juntar(caixas), 25), dentro };
  }, [contornos, molduras, nivel, regiaoDoIso]);

  const doLugar = (id: string): readonly Marca[] => (nivel.t === 'brasil' ? porUf.get(id) : porIso.get(id)) ?? [];
  /** As marcas do Brasil inteiro (a crise do país), que não são de um estado. */
  const doPais = (porIso.get(BRASIL) ?? []).filter((m) => !m.uf);

  function tocar(id: string): void {
    if (nivel.t === 'mundo') ir({ t: 'regiao', id: regiaoDoIso.get(id) ?? 'sul' }, id);
    else if (nivel.t === 'regiao' && id === BRASIL && escolhido === BRASIL) ir({ t: 'brasil' });
    else setEscolhido(id);
  }

  // Os lugares deste nível, para a lista de botões: primeiro os que têm alguma coisa, depois os outros.
  const lugares = useMemo(() => {
    if (!cena) return { com: [] as string[], sem: [] as string[] };
    const nome = (k: string): string => (nivel.t === 'brasil' ? k : (nomeDoIso.get(k) ?? k));
    const ids = [...cena.dentro].sort((a, b) => nome(a).localeCompare(nome(b), 'pt-BR'));
    const tem = (k: string): boolean => (nivel.t === 'brasil' ? porUf.has(k) : porIso.has(k));
    return { com: ids.filter(tem), sem: ids.filter((k) => !tem(k)) };
  }, [cena, nivel, porIso, porUf, nomeDoIso]);

  const tiposNaTela = useMemo(() => {
    const vistos = new Set<TipoDeMarca>();
    if (cena) for (const k of cena.dentro) for (const m of doLugar(k)) vistos.add(m.tipo);
    return ORDEM.filter((t) => vistos.has(t));
  }, [cena, porIso, porUf, nivel]);

  const nomeDe = (k: string): string => (nivel.t === 'brasil' ? k : (nomeDoIso.get(k) ?? k));
  const nacao = nivel.t !== 'brasil' && escolhido ? nacoes.find((d) => d.iso === escolhido) : undefined;
  const bloco = nacao?.bloco ? conteudo.mundo.estrangeiros.find((x) => x.id === nacao.bloco) : undefined;
  const cidadesDaUf = nivel.t === 'brasil' && escolhido ? conteudo.mundo.cidades.filter((x) => x.uf === escolhido) : [];
  const marcasDoEscolhido = escolhido ? doLugar(escolhido) : [];

  // O tamanho das marcas acompanha o zoom: o mesmo ponto na tela em qualquer nível.
  const escala = cena ? Math.max(cena.vista.l / 328, cena.vista.a / (328 / Math.min(2, Math.max(1.15, cena.vista.l / cena.vista.a)))) : 1;

  return (
    <Folha id="titulo-mapa" titulo="Mapa" aoFechar={aoFechar}>
      <nav class="mapa-abas" aria-label="Nível do mapa">
        <button type="button" aria-pressed={nivel.t === 'mundo'} onClick={() => ir({ t: 'mundo' })}>
          Mundo
        </button>
        <button type="button" aria-pressed={nivel.t === 'regiao'} onClick={() => ir({ t: 'regiao', id: nivel.t === 'regiao' ? nivel.id : (regiaoDoIso.get(casa?.iso ?? BRASIL) ?? 'sul') }, nivel.t === 'brasil' ? BRASIL : null)}>
          Região
        </button>
        <button type="button" aria-pressed={nivel.t === 'brasil'} onClick={() => ir({ t: 'brasil' }, casa?.iso === BRASIL ? (casa.uf ?? null) : null)}>
          Brasil
        </button>
      </nav>
      <p class="meta mapa-onde">
        {nivel.t === 'mundo' ? 'O mundo. Toque num país para ir à região dele.' : nivel.t === 'regiao' ? `${regiao?.nome ?? 'Região'}. Toque num país para ver o que há nele.` : 'O Brasil. Toque num estado para ver as cidades.'}
      </p>
      <div class="mapa-tela" style={cena ? { aspectRatio: String(Math.min(2, Math.max(1.15, cena.vista.l / cena.vista.a))) } : {}}>
        {contornos === null && <p class="meta">Abrindo o mapa…</p>}
        {contornos === 'erro' && <p class="aviso">O mapa não abriu. Feche e tente de novo.</p>}
        {cena && (
          <svg viewBox={`${cena.vista.x} ${cena.vista.y} ${cena.vista.l} ${cena.vista.a}`} role="img" aria-label={nivel.t === 'brasil' ? 'Mapa do Brasil por estado' : nivel.t === 'mundo' ? 'Mapa do mundo' : `Mapa: ${regiao?.nome ?? ''}`}>
            {cena.ids.map((k) => {
              const d = cena.d[k]!;
              const fora = !cena.dentro.has(k);
              const tipo = fora ? undefined : marcaPrincipal(doLugar(k));
              const classe = `${fora ? 'fora' : ''}${tipo ? ' tem' : ''}${tipo === 'crise' || doLugar(k).some((m) => m.tipo === 'crise') ? ' crise' : ''}${k === escolhido ? ' escolhido' : ''}`.trim();
              return <path key={k} d={d} class={classe} {...(cena.dx.get(k) ? { transform: `translate(${cena.dx.get(k)})` } : {})} {...(fora ? {} : { onClick: () => tocar(k) })} />;
            })}
            {[...cena.dentro].map((k) => {
              const m = cena.m.get(k)!;
              // A crise pinta o lugar inteiro; os pontos são do que é de quem joga.
              const tipos = ORDEM.filter((t) => t !== 'crise' && doLugar(k).some((x) => x.tipo === t));
              const miudo = m.l < 6 * escala && m.a < 6 * escala;
              if (tipos.length === 0 && !(miudo && nivel.t === 'regiao')) return null;
              const [cx, cy] = centro(m);
              const x = cx + (cena.dx.get(k) ?? 0);
              // No mundo, um ponto por país (a marca principal); mais perto, um ponto por tipo, lado a lado.
              const pontos = nivel.t === 'mundo' ? tipos.slice(0, 1) : tipos;
              const r = (nivel.t === 'mundo' ? 3.5 : 4.5) * escala;
              return (
                <g key={k} onClick={() => tocar(k)} class={k === escolhido ? 'escolhido' : ''}>
                  {pontos.length === 0 && <circle class="mapa-miudo" cx={x} cy={cy} r={2.5 * escala} />}
                  {pontos.map((t, n) => (
                    <circle key={t} class="mapa-ponto" cx={x + (n - (pontos.length - 1) / 2) * r * 2.3} cy={cy} r={r} style={{ fill: `var(${COR[t]})` }} />
                  ))}
                </g>
              );
            })}
          </svg>
        )}
      </div>
      <Legenda tipos={tiposNaTela} />
      {nivel.t === 'brasil' && doPais.length > 0 && (
        <div class="mapa-ficha">
          <h3>O país inteiro</h3>
          <ListaDeMarcas marcas={doPais} />
        </div>
      )}

      {escolhido && cena?.dentro.has(escolhido) && (
        <div class="mapa-ficha" aria-live="polite">
          <h3>
            {nomeDe(escolhido)}
            {nacao && <small>{[regiao?.nome, bloco ? `bloco ${bloco.nome}` : ''].filter(Boolean).join(' · ')}</small>}
          </h3>
          {marcasDoEscolhido.length === 0 && nivel.t !== 'brasil' && <p class="meta">Nada da sua vida aqui.</p>}
          {nivel.t !== 'brasil' && <ListaDeMarcas comCidade marcas={escolhido === BRASIL ? marcasDoEscolhido.filter((m) => (!m.uf && m.tipo === 'crise') || m.tipo === 'mora') : marcasDoEscolhido} />}
          {nivel.t !== 'brasil' && escolhido === BRASIL && (
            <div class="acoes">
              <button class="botao secundario" type="button" onClick={() => ir({ t: 'brasil' }, casa?.iso === BRASIL ? (casa.uf ?? null) : null)}>
                Ver o Brasil por estado
              </button>
            </div>
          )}
          {nivel.t === 'brasil' && (
            <>
              {marcasDoEscolhido.some((m) => !m.cidade) && <ListaDeMarcas marcas={marcasDoEscolhido.filter((m) => !m.cidade)} />}
              {cidadesDaUf
                .filter((x) => marcasDoEscolhido.some((m) => m.cidade === x.nome))
                .map((x) => (
                  <div key={x.nome}>
                    <h4>{x.nome}</h4>
                    <ListaDeMarcas marcas={marcasDoEscolhido.filter((m) => m.cidade === x.nome)} />
                  </div>
                ))}
              {(() => {
                const outras = cidadesDaUf.filter((x) => !marcasDoEscolhido.some((m) => m.cidade === x.nome)).map((x) => x.nome);
                if (outras.length === 0) return null;
                return (
                  <p class="meta">
                    {outras.length === cidadesDaUf.length ? 'Nada da sua vida aqui. As cidades do jogo neste estado: ' : 'Também neste estado: '}
                    {outras.join(', ')}.
                  </p>
                );
              })()}
            </>
          )}
        </div>
      )}

      {nivel.t === 'mundo' && (
        <div class="mapa-lugares">
          {conteudo.frentes.regioes.map((r) => {
            const n = nacoes.filter((d) => d.regiao === r.id && porIso.has(d.iso)).length + (r.id === 'sul' && porIso.has(BRASIL) ? 1 : 0);
            return (
              <button type="button" key={r.id} class={n > 0 ? 'tem' : ''} onClick={() => ir({ t: 'regiao', id: r.id })}>
                {r.nome}
                {n > 0 && <small>{n === 1 ? '1 país com algo seu' : `${n} países com algo seu`}</small>}
              </button>
            );
          })}
        </div>
      )}
      {nivel.t !== 'mundo' && cena && (
        <>
          {lugares.com.length > 0 && (
            <div class="mapa-lugares curtos">
              {lugares.com.map((k) => (
                <button type="button" key={k} class="tem" aria-pressed={k === escolhido} onClick={() => setEscolhido(k)}>
                  {nomeDe(k)}
                </button>
              ))}
            </div>
          )}
          {lugares.sem.length > 0 && (
            <details class="mapa-outros">
              <summary>{nivel.t === 'brasil' ? `Os outros estados (${lugares.sem.length})` : `Os outros países da região (${lugares.sem.length})`}</summary>
              <div class="mapa-lugares curtos">
                {lugares.sem.map((k) => (
                  <button type="button" key={k} aria-pressed={k === escolhido} onClick={() => setEscolhido(k)}>
                    {nomeDe(k)}
                  </button>
                ))}
              </div>
            </details>
          )}
          {nivel.t === 'regiao' && (
            <details class="mapa-outros">
              <summary>Outras regiões</summary>
              <div class="mapa-lugares">
                {conteudo.frentes.regioes
                  .filter((r) => r.id !== nivel.id)
                  .map((r) => (
                    <button type="button" key={r.id} onClick={() => ir({ t: 'regiao', id: r.id })}>
                      {r.nome}
                    </button>
                  ))}
              </div>
            </details>
          )}
        </>
      )}
    </Folha>
  );
}

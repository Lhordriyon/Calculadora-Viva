import { agregados } from '../motor/camadas.ts';
import { crencaDe, fraseDaCrenca } from '../motor/doxa.ts';
import { anosAteAProximaEra, eraDe } from '../motor/eras.ts';
import type { ComponentChildren } from 'preact';
import { useState } from 'preact/hooks';
import { paisDeLa } from '../motor/la-fora.ts';
import { PaisDeLa } from './PaisDeLa.tsx';
import { PortalDaExpansao } from './Dono.tsx';
import { Licitacoes, Ministerios } from './Estado.tsx';
import { ProximosPassos } from './Fazer.tsx';
import { Folha } from './Folha.tsx';
import { motivoParaNaoOperar, type Operacao } from '../motor/carteira.ts';
import type { Conteudo } from '../motor/conteudo.ts';
import type { Politica } from '../motor/constantes.ts';
import { ACOES_DIPLOMATICAS, chanceDeSancao, defEstrangeiro, oPais, parceirosDe, type AcaoDiplomatica } from '../motor/diplomacia.ts';
import type { DefPolitica, EfeitoDePolitica } from '../motor/esquema.ts';
import { indicadoresDoPais, inimigoDe, valorDosTitulos } from '../motor/campos.ts';
import { ameacaDeGuerra, chancesDoFim, encomendasPendentes } from '../motor/guerra.ts';
import { chanceDeCalote, dividaEmReais } from '../motor/tesouro.ts';
import { gastoEmPesquisa } from '../motor/pesquisa.ts';
import { defFase, defGoverno, faseDe, governoAtual, jogadorGoverna, motivoParaNaoGovernar, nivelDe, nomeDoGoverno, proximaEleicaoGeral, rumoDoPais, type Estatistica } from '../motor/pais.ts';
import { ACORDO, ATO, DEFESA, META_DE_INFLACAO, SANCAO } from '../motor/regras.ts';
import { capitalizar, formatarDinheiro } from '../motor/texto.ts';
import { dinheiroDoAno } from '../motor/moeda.ts';
import { ofertaDe, precoDoSetor } from '../motor/negocio.ts';
import type { EstadoVida } from '../motor/tipos.ts';

interface Props {
  vida: EstadoVida;
  conteudo: Conteudo;
  aoOperar: (op: Operacao | Operacao[]) => void;
  aoFechar: () => void;
}

/** "2,1" (uma casa, vírgula). */
const num = (v: number): string => v.toFixed(1).replace('.', ',').replace('-', '−');
const inteiro = (v: number): string => String(Math.round(v)).replace('-', '−');
/** "2" ou "1,2": uma casa só quando ela existe. */
const curto = (v: number): string => num(v).replace(/,0$/, '');

/** Como cada estatística aparece, e se subir é bom (1), ruim (−1) ou depende (0: juros alto é bom para quem guarda). */
const ESTATISTICA: Record<Estatistica, { nome: string; valor: (v: number) => string; bom: 1 | -1 | 0 }> = {
  crescimento: { nome: 'Crescimento', valor: (v) => `${num(v)}% ao ano`, bom: 1 },
  desemprego: { nome: 'Desemprego', valor: (v) => `${num(v)}%`, bom: -1 },
  inflacao: { nome: 'Inflação', valor: (v) => `${num(v)}% ao ano`, bom: -1 },
  juros: { nome: 'Juros (Selic)', valor: (v) => `${num(v)}% ao ano`, bom: 0 },
  divida: { nome: 'Dívida do governo', valor: (v) => `${inteiro(v)}% do PIB`, bom: -1 },
  pobreza: { nome: 'Pobreza', valor: (v) => `${inteiro(v)}% da população`, bom: -1 },
  violencia: { nome: 'Violência', valor: (v) => `${inteiro(v)} homicídios por 100 mil`, bom: -1 },
  saude: { nome: 'Saúde pública', valor: (v) => `${inteiro(v)} de 100`, bom: 1 },
  educacao: { nome: 'Educação pública', valor: (v) => `${inteiro(v)} de 100`, bom: 1 },
  tecnologia: { nome: 'Tecnologia', valor: (v) => `${inteiro(v)} de 100`, bom: 1 },
  defesa: { nome: 'Defesa', valor: (v) => `${inteiro(v)} de 100`, bom: 1 },
  aprovacao: { nome: 'Aprovação do governo', valor: (v) => `${inteiro(v)}%`, bom: 1 },
};

/** O quanto cada estatística andou no último ano (as regras do ano ficam numa entrada escondida do livro). */
function variacoesDoAno(vida: EstadoVida): Map<string, number> {
  const m = new Map<string, number>();
  for (let i = vida.historico.length - 1; i >= 0; i--) {
    const h = vida.historico[i]!;
    if (h.tipo !== 'regra' || h.ref !== 'ano') continue;
    for (const x of h.mudancas ?? []) if (x.r === 'pais' && x.d !== undefined && x.c.startsWith('pais.')) m.set(x.c.slice(5), (m.get(x.c.slice(5)) ?? 0) + x.d);
    break;
  }
  return m;
}

/** O que muda ao trocar o nível de uma política, em palavras. */
const EFEITO: Record<EfeitoDePolitica, (d: number) => string> = {
  receita: (d) => `arrecadação ${d > 0 ? '+' : '−'}${num(Math.abs(d))} ponto do PIB`,
  gasto: (d) => `gasto do governo ${d > 0 ? '+' : '−'}${num(Math.abs(d))} ponto do PIB`,
  potencial: (d) => `crescimento ${d > 0 ? '+' : '−'}${num(Math.abs(d))} ponto por ano`,
  aprovacao: (d) => `aprovação ${d > 0 ? '+' : '−'}${inteiro(Math.abs(d))}`,
  pobreza: (d) => `pobreza ${d > 0 ? '+' : '−'}${inteiro(Math.abs(d))} pontos, com o tempo`,
  violencia: (d) => `violência ${d > 0 ? '+' : '−'}${inteiro(Math.abs(d))}, com o tempo`,
  saude: (d) => `saúde pública ${d > 0 ? '+' : '−'}${inteiro(Math.abs(d))}, com o tempo`,
  educacao: (d) => `educação pública ${d > 0 ? '+' : '−'}${inteiro(Math.abs(d))}, em uma geração`,
  tecnologia: (d) => `tecnologia ${d > 0 ? '+' : '−'}${inteiro(Math.abs(d))}, em uma década`,
  defesa: (d) => `capacidade das Forças Armadas ${d > 0 ? '+' : '−'}${inteiro(Math.abs(d))}, em uma década`,
  renda: (d) => `renda de quem não é pobre ${d > 0 ? '+' : '−'}${inteiro(Math.abs(d) * 100)}%`,
  auxilio: (d) => `auxílio de quem é pobre ${d > 0 ? '+' : '−'}${formatarDinheiro(Math.abs(d) / 12)} por mês`,
  inflacao: (d) => `inflação ${d > 0 ? '+' : '−'}${num(Math.abs(d))} ponto`,
  relacao: (d) => `relação com os blocos de fora ${d > 0 ? '+' : '−'}${inteiro(Math.abs(d))}, com o tempo`,
};

function efeitosDaMudanca(def: DefPolitica, de: number, para: number): string {
  const partes: string[] = [];
  for (const [k, niveis] of Object.entries(def.efeitos) as [EfeitoDePolitica, [number, number, number]][]) {
    const d = (niveis[para] ?? 0) - (niveis[de] ?? 0);
    if (Math.abs(d) > 1e-9) partes.push(EFEITO[k](d));
  }
  return partes.join('; ');
}

/** As estatísticas por assunto, para achar sem procurar. */
const GRUPOS: { nome: string; campos: Estatistica[] }[] = [
  { nome: 'A vida das pessoas', campos: ['desemprego', 'pobreza', 'violencia', 'saude', 'educacao'] },
  { nome: 'A economia', campos: ['crescimento', 'inflacao', 'juros', 'divida'] },
  { nome: 'O Estado', campos: ['aprovacao', 'tecnologia', 'defesa'] },
];
/** De 0 (ruim) a 1 (bom), para dizer em uma frase o que mais aperta e o que vai melhor. */
const NOTA: Partial<Record<Estatistica, [ruim: number, bom: number]>> = {
  desemprego: [18, 4],
  pobreza: [45, 5],
  violencia: [45, 5],
  saude: [20, 90],
  educacao: [20, 90],
  crescimento: [-3, 4],
  inflacao: [15, 3],
  divida: [130, 40],
  tecnologia: [20, 90],
};
function extremosDoPais(n: Record<string, number>): [Estatistica | undefined, Estatistica | undefined] {
  const notas = (Object.entries(NOTA) as [Estatistica, [number, number]][])
    .filter(([k]) => n[k] !== undefined)
    .map(([k, [ruim, bom]]) => ({ k, v: (n[k]! - ruim) / (bom - ruim) }))
    .sort((a, b) => a.v - b.v);
  return [notas[0]?.k, notas.at(-1)?.k];
}

/** As estatísticas: o valor, a seta do último ano e para onde caminham com as políticas de agora. */
function Estatisticas({ vida, conteudo }: Pick<Props, 'vida' | 'conteudo'>) {
  const n = vida.entidades['pais']!.n;
  const variou = variacoesDoAno(vida);
  const rumo = rumoDoPais(vida, conteudo);
  const juroReal = (n['juros'] ?? 0) - (n['inflacao'] ?? 0);
  const rumoDe: Partial<Record<Estatistica, string>> = {
    crescimento: `volta para ${num(rumo.potencial)}%`,
    desemprego: `natural: ${num(rumo.natural)}%`,
    inflacao: `meta: ${num(META_DE_INFLACAO)}%`,
    juros: `juro real: ${num(juroReal)}%`,
    divida: rumo.primario >= 0 ? `arrecada ${num(rumo.primario)} ponto do PIB a mais do que gasta` : `gasta ${num(-rumo.primario)} ponto do PIB a mais do que arrecada`,
    pobreza: `vai para ${inteiro(Math.max(0, rumo.pobreza))}%`,
    violencia: `vai para ${inteiro(Math.max(0, rumo.violencia))}`,
    saude: `vai para ${inteiro(Math.max(0, rumo.saude))}`,
    educacao: `vai para ${inteiro(Math.max(0, rumo.educacao))}`,
    tecnologia: `vai para ${inteiro(Math.max(0, rumo.tecnologia))}`,
    defesa: `vai para ${inteiro(Math.max(0, rumo.defesa))}`,
  };
  const [aperta, alivia] = extremosDoPais(n);
  return (
    <>
    {aperta && alivia && (
      <p class="resumo-do-pais">
        O que mais aperta: <b>{ESTATISTICA[aperta].nome.toLowerCase()}</b>. O que vai melhor: <b>{ESTATISTICA[alivia].nome.toLowerCase()}</b>.
      </p>
    )}
    {GRUPOS.map((g) => (
    <section key={g.nome}>
    <h4 class="subtitulo">{g.nome}</h4>
    <dl class="estatisticas">
      {/* Num save de antes da pesquisa (ou da defesa), a tecnologia (a defesa) nasce no primeiro ano: até lá, ela não aparece. */}
      {g.campos.filter((k) => n[k] !== undefined).map((k) => {
        const def = ESTATISTICA[k];
        const d = variou.get(k) ?? 0;
        const seta = Math.abs(d) < 0.05 ? '' : d > 0 ? '▲' : '▼';
        const tom = def.bom === 0 || !seta ? '' : (d > 0) === (def.bom > 0) ? 'bom' : 'ruim';
        return (
          <div class="estatistica" key={k}>
            <dt>{vida.ano < 1979 ? def.nome.replace(" (Selic)", "") : def.nome}</dt>
            <dd>
              <b>{def.valor(n[k] ?? 0)}</b>
              {seta && (
                <span class={`seta ${tom}`} aria-label={`${d > 0 ? 'subiu' : 'caiu'} ${num(Math.abs(d))} no ano`}>
                  {' '}
                  {seta} {num(Math.abs(d))}
                </span>
              )}
              {rumoDe[k] && <small>{rumoDe[k]}</small>}
            </dd>
          </div>
        );
      })}
    </dl>
    </section>
    ))}
    </>
  );
}

/** A faixa do IDH, como a ONU chama. */
function faixaDoIdh(idh: number): string {
  if (idh >= 0.8) return 'muito alto';
  if (idh >= 0.7) return 'alto';
  if (idh >= 0.55) return 'médio';
  return 'baixo';
}

/** Quem empresta ao governo (bancos, fundos, gente de fora e quem compra título, você inclusive) e o risco de calote. */
function quemEmpresta(vida: EstadoVida): string {
  const seus = valorDosTitulos(vida);
  const divida = dividaEmReais(vida) ?? 0;
  const parte = seus >= 1 ? `você empresta ${formatarDinheiro(seus)}${divida > 0 && seus / divida >= 0.001 ? `, ${num((100 * seus) / divida)}% dela` : ''}` : 'quem compra título do Tesouro empresta a ele';
  const calote = chanceDeCalote(vida);
  return `o que o governo deve a bancos, fundos e gente de fora; ${parte}${calote > 0 ? `. Risco de calote neste ano: ${Math.round(calote * 100)}%` : ''}`;
}

/** O tamanho do país: PIB e população (com a seta do ano em %), a renda por pessoa, a desigualdade, o IDH, a dívida e a pesquisa em reais. */
function Numeros({ vida, conteudo }: Pick<Props, 'vida' | 'conteudo'>) {
  const pais = vida.entidades['pais']!;
  const n = pais.n;
  const variou = variacoesDoAno(vida);
  const { pibPerCapita, gini, idh } = indicadoresDoPais(pais);
  const pct = (campo: string): { seta: string; tom: string; texto: string } | null => {
    const d = variou.get(campo) ?? 0;
    const antes = (n[campo] ?? 0) - d;
    if (antes <= 0 || Math.abs(d / antes) < 0.0005) return null;
    const p = (100 * d) / antes;
    return { seta: p > 0 ? '▲' : '▼', tom: campo === 'pib' ? (p > 0 ? 'bom' : 'ruim') : '', texto: `${num(Math.abs(p))}%` };
  };
  const linhas: { nome: string; valor: string; seta?: ReturnType<typeof pct>; nota: string }[] = [
    { nome: 'PIB', valor: `${formatarDinheiro(n['pib'] ?? 0)} por ano`, seta: pct('pib'), nota: 'tudo o que o país produz; anda com o crescimento' },
    { nome: 'Crença', valor: `${Math.round(crencaDe(vida))} de 100`, nota: fraseDaCrenca(vida) },
    { nome: 'Época', valor: eraDe(vida, conteudo).nome.replace(/^a época /, ''), nota: `${eraDe(vida, conteudo).muda}${anosAteAProximaEra(vida, conteudo) ? ` No ritmo de agora, o mundo muda de época em ${anosAteAProximaEra(vida, conteudo) === 1 ? 'um ano' : `${anosAteAProximaEra(vida, conteudo)} anos`}; mais ciência chega antes.` : ''}` },
    { nome: 'População', valor: `${num((n['populacao'] ?? 0) / 1e6)} milhões`, seta: pct('populacao'), nota: 'nasce mais quando a saúde melhora; a pobreza também enche a casa' },
    { nome: 'PIB per capita', valor: `${formatarDinheiro(pibPerCapita)} por pessoa`, nota: 'o PIB dividido por todo mundo, que é a média e não o seu salário' },
    { nome: 'Desigualdade (Gini)', valor: gini.toFixed(2).replace('.', ','), nota: '0 é todo mundo igual; 1, um só tem tudo. Sobe com a pobreza, cai com a educação' },
    { nome: 'IDH', valor: `${idh.toFixed(2).replace('.', ',')} (${faixaDoIdh(idh)})`, nota: 'saúde, educação e renda numa nota de 0 a 1' },
    // Num save de antes do país ter tamanho, o PIB nasce no primeiro ano: até lá, a dívida e a pesquisa em reais não aparecem.
    ...(dividaEmReais(vida) !== undefined ? [{ nome: 'Dívida pública', valor: formatarDinheiro(dividaEmReais(vida)!), nota: quemEmpresta(vida) }] : []),
    ...(vida.entidades['mercado'] ? linhasDaMoeda(vida) : []),
    ...linhaDosSetores(vida, conteudo),
    ...(n['pib'] !== undefined ? [{ nome: 'Pesquisa pública', valor: `${formatarDinheiro(gastoEmPesquisa(vida, conteudo).reais)} por ano`, nota: `${num(gastoEmPesquisa(vida, conteudo).pontos)}% do PIB, pagos pelo Tesouro; vira tecnologia em uma década` }] : []),
  ];
  return (
    <dl class="estatisticas">
      {linhas.map((l) => (
        <div class="estatistica" key={l.nome}>
          <dt>{l.nome}</dt>
          <dd>
            <b>{l.valor}</b>
            {l.seta && (
              <span class={`seta ${l.seta.tom}`} aria-label={`${l.seta.seta === '▲' ? 'subiu' : 'caiu'} ${l.seta.texto} no ano`}>
                {' '}
                {l.seta.seta} {l.seta.texto}
              </span>
            )}
            <small>{l.nota}</small>
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Os mercados (negocio.ts › anoDosSetores): o setor com o preço mais acima e o mais abaixo do normal. */
function linhaDosSetores(vida: EstadoVida, conteudo: Props['conteudo']): { nome: string; valor: string; nota: string }[] {
  const precos = conteudo.mundo.setores
    .filter((s) => vida.entidades[`setor_${s.id}`])
    .map((s) => ({ nome: s.nome, p: Math.round((precoDoSetor(ofertaDe(vida, s.id)) - 1) * 100) }))
    .sort((a, b) => b.p - a.p);
  if (precos.length === 0) return [];
  const alta = precos[0]!;
  const baixa = precos.at(-1)!;
  const sinal = (p: number): string => `${p > 0 ? '+' : p < 0 ? '−' : ''}${Math.abs(p)}%`;
  return [{ nome: 'Setores', valor: `${alta.nome} ${sinal(alta.p)} · ${baixa.nome} ${sinal(baixa.p)}`, nota: 'o preço de cada setor anda com a sobra e a falta de oferta: quem constrói na alta encontra a sobra' }];
}

/** O dinheiro do país (moeda.ts): o que circula contra o que a economia precisa, e o que o Banco Central fez no ano. */
function linhasDaMoeda(vida: EstadoVida): { nome: string; valor: string; nota: string }[] {
  const x = vida.entidades['pais']!.n['moeda'] ?? 0;
  const { emitido, inflacao } = dinheiroDoAno(vida);
  const medida = x >= 6 ? `${num(x)}% acima do que a economia precisa: os preços sobem` : x <= -6 ? `${num(-x)}% abaixo do que a economia precisa: o crédito some` : 'na medida do que a economia precisa';
  const bc = emitido > 0 ? `emitiu ${formatarDinheiro(emitido)}` : emitido < 0 ? `enxugou ${formatarDinheiro(-emitido)}` : 'não emitiu';
  const k = agregados(vida);
  return [
    { nome: 'Dinheiro circulando', valor: formatarDinheiro(vida.entidades['mercado']!.n['dinheiro'] ?? 0), nota: `nas mãos das empresas e das famílias; ${medida}` },
    { nome: 'Banco Central', valor: `${bc} no ano`, nota: `a inflação levou ${formatarDinheiro(inflacao)} do dinheiro de todo mundo, e foi para quem emitiu` },
    { nome: 'Onde o dinheiro dorme', valor: `M1 ${formatarDinheiro(k.m1)} · M2 ${formatarDinheiro(k.m2)}`, nota: `M3 ${formatarDinheiro(k.m3)} · M4 ${formatarDinheiro(k.m4)}. Da conta à poupança, aos fundos e aos títulos: juro alto põe para dormir, juro baixo põe na rua, e na rua vira preço` },
  ];
}

/** Quanto o dólar andou no último ano (a regra do ano o escreve com o mundo lá fora). */
function variacaoDoCambio(vida: EstadoVida): number {
  for (let i = vida.historico.length - 1; i >= 0; i--) {
    const h = vida.historico[i]!;
    if (h.tipo !== 'regra' || h.ref !== 'ano') continue;
    return (h.mudancas ?? []).reduce((soma, x) => soma + (x.c === 'pais.cambio' ? (x.d ?? 0) : 0), 0);
  }
  return 0;
}

/** A relação com um bloco de fora, em palavras, no gênero dele ("a OCX é amiga", "o Mercosul é frio"). */
function nivelDaRelacao(r: number, genero: 'm' | 'f'): string {
  const [m, f] = r >= 75 ? ['aliado', 'aliada'] : r >= 55 ? ['amigo', 'amiga'] : r >= 35 ? ['neutro', 'neutra'] : r >= 20 ? ['frio', 'fria'] : ['hostil', 'hostil'];
  return genero === 'm' ? m : f;
}

const ROTULO_DO_ATO: Record<AcaoDiplomatica, string> = { aproximar: 'Visita de Estado', acordo: 'Assinar acordo comercial', romper: 'Romper relações' };

/** O mundo lá fora: o dólar e cada país (a economia, a relação com o Brasil, sanção, acordo, crise); quem governa faz um ato por ano. */
function LaFora({ vida, conteudo, aoOperar }: Omit<Props, 'aoFechar'>) {
  const [aberto, setAberto] = useState<string | null>(null);
  const [rompendo, setRompendo] = useState(false);
  const governa = motivoParaNaoGovernar(vida, conteudo) === null;
  const cambio = vida.entidades['pais']!.n['cambio'] ?? 5;
  const d = variacaoDoCambio(vida);
  const pct = cambio - d > 0 ? (100 * d) / (cambio - d) : 0;
  const paises = parceirosDe(vida);
  return (
    <>
      <dl class="estatisticas">
        <div class="estatistica">
          <dt>Dólar</dt>
          <dd>
            <b>R$ {cambio.toFixed(2).replace('.', ',')}</b>
            {Math.abs(pct) >= 0.5 && (
              <span class={`seta ${pct > 0 ? 'ruim' : 'bom'}`} aria-label={`${pct > 0 ? 'subiu' : 'caiu'} ${inteiro(Math.abs(pct))}% no ano`}>
                {' '}
                {pct > 0 ? '▲' : '▼'} {inteiro(Math.abs(pct))}%
              </span>
            )}
            <small>sobe com a dívida, a economia fraca, a crise lá fora e as sanções; cai com juro alto e o mundo comprando do Brasil</small>
          </dd>
        </div>
      </dl>
      <ul class="vagas" aria-label="Blocos de países lá fora">
        {paises.map((en) => {
          const def = defEstrangeiro(conteudo, en.id);
          if (!def) return null;
          const rel = en.n['relacao'] ?? 50;
          const estado = [en.q['sancao'] ? 'sanção contra o Brasil' : '', en.q['acordo'] ? 'acordo comercial' : '', en.q['crise'] ? 'em crise' : ''].filter(Boolean);
          const rival = def.rival ? vida.entidades[def.rival] : undefined;
          const ato = (acao: AcaoDiplomatica): { op: Operacao; motivo: string | null } => {
            const op: Operacao = { tipo: 'diplomacia', parceiro: def.id, acao };
            return { op, motivo: motivoParaNaoOperar(vida, conteudo, op) };
          };
          return (
            <li key={en.id}>
              <button
                type="button"
                class="vaga"
                aria-expanded={aberto === en.id}
                onClick={() => {
                  setAberto(aberto === en.id ? null : en.id);
                  setRompendo(false);
                }}
              >
                <b>{en.nome}</b>
                <small>
                  {capitalizar(nivelDaRelacao(rel, en.genero === 'm' ? 'm' : 'f'))} ({inteiro(rel)}) · cresce {num(en.n['crescimento'] ?? 0)}% ao ano{estado.length ? ` · ${estado.join(' · ')}` : ''}
                </small>
              </button>
              {aberto === en.id && (
                <div class="empresa-cartao">
                  <p class="nota">
                    {capitalizar(def.descricao)}. Compra do Brasil {def.produtos}: {inteiro(def.peso * 100)}% do que o Brasil vende lá fora.
                    {rival ? ` Rival ${oPais(rival, 'da')}.` : ''}{' '}
                    {en.q['sancao']
                      ? `A sanção acaba quando a relação passa de ${SANCAO.acaba}.`
                      : chanceDeSancao(rel) > 0
                        ? `Com a relação abaixo de ${SANCAO.abaixo}, a chance de uma sanção deles é de ${chanceDeSancao(rel) < 0.01 ? 'menos de 1' : inteiro(100 * chanceDeSancao(rel))}% ao ano.`
                        : `Abaixo de ${SANCAO.abaixo}, a relação pode virar sanção; acima de ${ACORDO.acima}, acordo.`}
                  </p>
                  {governa &&
                    (rompendo ? (
                      <div class="confirmar">
                        <p>
                          Romper com os {en.t['paises']}? A sua popularidade sobe {ATO.popularidade} pontos agora; a relação cai para {inteiro(Math.max(0, rel + ATO.romper))}
                          {en.q['acordo'] ? ', o acordo acaba' : ''} e a chance de uma sanção deles passa a {inteiro(100 * chanceDeSancao(Math.max(0, rel + ATO.romper)))}% ao ano.
                        </p>
                        <div class="escolhas-origem">
                          <button
                            type="button"
                            class="botao"
                            aria-disabled={ato('romper').motivo !== null}
                            onClick={() => {
                              setRompendo(false);
                              aoOperar(ato('romper').op);
                            }}
                          >
                            Romper
                          </button>
                          <button type="button" class="botao secundario" onClick={() => setRompendo(false)}>
                            Voltar
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div class="acoes">
                        {ACOES_DIPLOMATICAS.map((acao) => {
                          const { op, motivo } = ato(acao);
                          return (
                            <button
                              type="button"
                              class="botao secundario"
                              key={acao}
                              aria-disabled={motivo !== null}
                              onClick={() => (acao === 'romper' && !motivo ? setRompendo(true) : aoOperar(op))}
                            >
                              {ROTULO_DO_ATO[acao]}
                              {motivo ? <small> · {motivo}</small> : null}
                            </button>
                          );
                        })}
                      </div>
                    ))}
                </div>
              )}
            </li>
          );
        })}
      </ul>
      <p class="nota">
        {governa
          ? 'Um ato lá fora por ano: a visita de Estado esquenta a relação (e esfria a do rival), o acordo soma crescimento e o rompimento rende popularidade agora e a conta depois.'
          : 'A crise de lá vira crise aqui, a sanção tira crescimento e o acordo soma. Quem governa escolhe de quem se aproximar.'}
      </p>
    </>
  );
}

/**
 * A defesa: a guerra em curso (o custo do ano e as chances do fim) ou a ameaça dela, e o que foi encomendado; quem
 * governa pede a paz e encomenda um sistema de armamento por ano, com o custo e a entrega à vista.
 */
function Defesa({ vida, conteudo, aoOperar }: Omit<Props, 'aoFechar'>) {
  const [confirmando, setConfirmando] = useState<string | null>(null);
  const governa = motivoParaNaoGovernar(vida, conteudo) === null;
  const pib = vida.entidades['pais']!.n['pib'] ?? 0;
  const inimigo = inimigoDe(vida);
  const ameaca = ameacaDeGuerra(vida);
  const pendentes = encomendasPendentes(vida, conteudo);
  const paz: Operacao = { tipo: 'paz' };
  const motivoDaPaz = motivoParaNaoOperar(vida, conteudo, paz);
  const { ano, fim, guerra } = DEFESA;
  const chances = inimigo ? chancesDoFim(vida, conteudo, inimigo) : null;
  const aCaminho = conteudo.mundo.sistemas.filter((s) => pendentes.has(s.id)).map((s) => `${s.artigo} (${pendentes.get(s.id)!.entrega})`);
  return (
    <>
      {inimigo && chances ? (
        <p class="nota">
          Em guerra com os {inimigo.t['paises']} desde {inimigo.q['guerra']!.ano}. Cada ano custa crescimento (−{curto(-ano.choque)} ponto, que se acumula), inflação (+{curto(ano.inflacao)}) e gasto (+
          {curto(ano.gasto)} pontos do PIB). A partir do segundo ano, ela pode acabar: {inteiro(100 * fim.chance)}% ao ano, {inteiro(100 * (fim.chance + fim.paz))}% depois de um pedido de paz. Pela
          capacidade daqui contra a força de lá: vitória {inteiro(100 * chances.vitoria)}%, derrota {inteiro(100 * chances.derrota)}%, cessar-fogo {inteiro(100 * chances.cessarFogo)}%.
        </p>
      ) : ameaca ? (
        <p class="nota">
          Os {ameaca.pais.t['paises']} sancionam o Brasil, e a relação está no chão: a chance de uma guerra neste ano é de {inteiro(100 * ameaca.chance)}%. Quanto mais forte a defesa,
          menor ela fica.
        </p>
      ) : (
        <p class="nota">
          Sem guerra à vista. Ela só vem de um país que já sanciona o Brasil, com a relação abaixo de {guerra.relacao}; a capacidade das Forças Armadas dissuade (a chance dobra a cada{' '}
          {guerra.dobra} pontos abaixo de 50).
        </p>
      )}
      {governa && inimigo && (
        <div class="acoes">
          <button type="button" class="botao secundario" aria-disabled={motivoDaPaz !== null} onClick={() => aoOperar(paz)}>
            Pedir a paz
            {motivoDaPaz ? <small> · {motivoDaPaz}</small> : null}
          </button>
        </div>
      )}
      {!governa && aCaminho.length > 0 && <p class="nota">Encomendado e a caminho: {aCaminho.join(', ')}.</p>}
      {governa && (
        <div class="politicas">
          {conteudo.mundo.sistemas.map((def) => {
            const op: Operacao = { tipo: 'sistema', sistema: def.id };
            const motivo = motivoParaNaoOperar(vida, conteudo, op);
            const pendente = pendentes.get(def.id);
            return (
              <div class="politica" key={def.id}>
                <div class="politica-topo">
                  <b>{def.nome}</b>
                  <span>{pendente ? `chega em ${pendente.entrega}` : `+${def.capacidade} de capacidade`}</span>
                </div>
                <p class="nota">
                  {num(def.custo)} ponto do PIB ({formatarDinheiro((pib * def.custo) / 100)}) na dívida, na hora; a entrega leva {def.anos} anos
                  {def.tecnologia !== undefined ? `, e pede tecnologia ${def.tecnologia}` : ''}.
                </p>
                {confirmando === def.id ? (
                  <div class="confirmar">
                    <p>
                      Encomendar {def.artigo}? A dívida sobe {num(def.custo)} ponto do PIB agora; a entrega é em {vida.ano + def.anos}, com +{def.capacidade} de capacidade.
                    </p>
                    <div class="escolhas-origem">
                      <button
                        type="button"
                        class="botao"
                        aria-disabled={motivo !== null}
                        onClick={() => {
                          setConfirmando(null);
                          aoOperar(op);
                        }}
                      >
                        Encomendar
                      </button>
                      <button type="button" class="botao secundario" onClick={() => setConfirmando(null)}>
                        Voltar
                      </button>
                    </div>
                  </div>
                ) : (
                  <div class="acoes">
                    <button type="button" class="botao secundario" aria-disabled={motivo !== null} onClick={() => (motivo ? aoOperar(op) : setConfirmando(def.id))}>
                      Encomendar
                      {motivo ? <small> · {motivo}</small> : null}
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
      <p class="nota">
        {governa
          ? 'Uma encomenda por ano. O equipamento novo soma à capacidade e envelhece de volta para onde a política de defesa e a tecnologia levam.'
          : 'A capacidade anda com a política de defesa e a tecnologia; quem governa encomenda o armamento e pede a paz.'}
      </p>
    </>
  );
}

/** As políticas em vigor; quem governa muda uma por ano. */
function Politicas({ vida, conteudo, aoOperar }: Omit<Props, 'aoFechar'>) {
  const governa = motivoParaNaoGovernar(vida, conteudo) === null;
  const [sel, setSel] = useState<{ politica: Politica; nivel: number } | null>(null);
  return (
    <div class="politicas">
      {conteudo.mundo.politicas.map((def) => {
        const nivel = nivelDe(vida, def.id);
        const aberta = sel?.politica === def.id && sel.nivel !== nivel ? sel : null;
        const op: Operacao | null = aberta ? { tipo: 'politica', politica: def.id, nivel: aberta.nivel } : null;
        const motivo = op ? motivoParaNaoOperar(vida, conteudo, op) : null;
        return (
          <div class="politica" key={def.id}>
            <details>
              <summary class="politica-topo">
                <b>{def.nome}</b>
                <span>{def.niveis[nivel]}</span>
              </summary>
              <p class="nota">{def.descricao}</p>
            </details>
            {governa && (
              <div class="escolhas-origem" role="group" aria-label={def.nome}>
                {def.niveis.map((nome, k) => (
                  <button type="button" class="chip-origem" key={nome} aria-pressed={k === (aberta?.nivel ?? nivel)} onClick={() => setSel({ politica: def.id, nivel: k })}>
                    {nome}
                  </button>
                ))}
              </div>
            )}
            {aberta && op && (
              <div class="confirmar">
                <p>
                  De {def.niveis[nivel]} para {def.niveis[aberta.nivel]}: {efeitosDaMudanca(def, nivel, aberta.nivel)}.{motivo ? ` Agora não: ${motivo}.` : ' Uma reforma por ano.'}
                </p>
                <div class="escolhas-origem">
                  <button
                    type="button"
                    class="botao"
                    aria-disabled={motivo !== null}
                    onClick={() => {
                      aoOperar(op);
                      setSel(null);
                    }}
                  >
                    Aprovar a reforma
                  </button>
                  <button type="button" class="botao secundario" onClick={() => setSel(null)}>
                    Voltar
                  </button>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

const ABAS = ['Hoje', 'Governo', 'Licitações', 'Lá fora'] as const;

/** A folha País: quem governa, como está o país, para onde ele vai e (para quem governa) as políticas. */
export function Pais({ aoCarreira, ...p }: Props & { aoExpansao?: () => void; aoCarreira?: () => void }) {
  const { vida, conteudo, aoFechar } = p;
  // Quem mora fora abre a folha no país onde vive; o Brasil fica a um toque (I-319).
  const la = paisDeLa(vida, conteudo);
  const [vendoLa, setVendoLa] = useState(true);
  if (!la) return <Brasil {...p} />;
  const escolha = (
    <div class="escolhas-origem" role="group" aria-label="O país onde você mora, ou o Brasil">
      <button type="button" class="chip-origem" aria-pressed={vendoLa} onClick={() => setVendoLa(true)}>
        {la.d.nome}
      </button>
      <button type="button" class="chip-origem" aria-pressed={!vendoLa} onClick={() => setVendoLa(false)}>
        Brasil
      </button>
    </div>
  );
  if (!vendoLa) return <Brasil {...p} escolha={escolha} />;
  return (
    <Folha id="titulo-pais" titulo={la.d.nome} classe="dinheiro-folha" aoFechar={aoFechar}>
      {escolha}
      <PaisDeLa vida={vida} conteudo={conteudo} la={la} aoCarreira={aoCarreira} />
      <div class="acoes">
        <button class="botao secundario" type="button" onClick={aoFechar}>
          Voltar
        </button>
      </div>
    </Folha>
  );
}

function Brasil({ vida, conteudo, aoOperar, aoFechar, aoExpansao, escolha }: Props & { aoExpansao?: () => void; escolha?: ComponentChildren }) {
  const [aba, setAba] = useState<(typeof ABAS)[number]>('Hoje');
  const pais = vida.entidades['pais']!;
  const fase = faseDe(vida);
  const id = governoAtual(vida);
  const bloco = defGoverno(conteudo, id);
  const governa = motivoParaNaoGovernar(vida, conteudo) === null;
  // O governo ainda é de quem joga, mas o cargo acabou no meio do ano (fundou um país, caiu, renunciou): a transição é no ano que vem.
  const saindo = id === 'voce' && !governa;
  const eleicao = proximaEleicaoGeral(vida.ano);
  const voto = Object.entries(vida.entidades['eu']!.q).find(([k, q]) => k.startsWith('voto_') && q.v > 0);
  const votouEm = voto ? defGoverno(conteudo, voto[0].slice('voto_'.length)) : undefined;

  return (
    <Folha id="titulo-pais" titulo={pais.nome} classe="dinheiro-folha" aoFechar={aoFechar}>
        {escolha}
        <nav class="financas-nav" aria-label="Assuntos do país">
          {ABAS.map((a) => (
            <button key={a} type="button" aria-pressed={aba === a} onClick={() => setAba(a)}>
              {a}
            </button>
          ))}
        </nav>
        <p class="meta">
          {fase === 'normal' ? ((vida.entidades['pais']?.n['crescimento'] ?? 0) < 0 ? 'O país encolhe devagar' : 'Economia normal') : capitalizar(defFase(conteudo, fase).nome)} · governo: <b>{nomeDoGoverno(vida, conteudo)}</b>
          {inimigoDe(vida) ? ` · em guerra com os ${inimigoDe(vida)!.t['paises']}` : ''}
          {bloco?.eleito !== false && !governa ? (eleicao === vida.ano ? ' · eleição para presidente neste ano' : ` · próxima eleição para presidente em ${eleicao}`) : ''}
        </p>
        {aba === 'Hoje' && (
          <>
            <fieldset class="grupo">
              <legend>Como está</legend>
              <Estatisticas vida={vida} conteudo={conteudo} />
            </fieldset>
            <details class="grupo">
              <summary>O tamanho do país, em números</summary>
              <Numeros vida={vida} conteudo={conteudo} />
            </details>
          </>
        )}
        {aba === 'Governo' && (
          <>
        {governa ? (
          <p class="nota">Você governa o país. A aprovação do governo é a sua popularidade: abaixo de 30%, o cargo balança.</p>
        ) : saindo ? (
          <p class="nota">Você deixou o governo do país neste ano. Quem assume entra no ano que vem; até lá, as políticas ficam como estão.</p>
        ) : bloco ? (
          <p class="nota">
            {capitalizar(bloco.nome)} {bloco.eleito ? 'governa prometendo' : 'manda prometendo'} {bloco.promessa}.
            {jogadorGoverna(vida, conteudo) ? ' Você toma posse no ano que vem.' : bloco.eleito ? ' Para mudar as políticas, só ganhando a eleição para presidente (folha Carreira e poder).' : ''}
          </p>
        ) : null}
        {votouEm && voto && (
          <p class="nota">
            Seu último voto: {votouEm.nome}, em {voto[1].ano}.
          </p>
        )}
            <ProximosPassos vida={vida} conteudo={conteudo} aoOperar={aoOperar} abas={['governo']} quantos={1} />
            <fieldset class="grupo">
              <legend>Políticas</legend>
              <Politicas vida={vida} conteudo={conteudo} aoOperar={aoOperar} />
            </fieldset>
            <fieldset class="grupo">
              <legend>Ministérios</legend>
              <Ministerios vida={vida} conteudo={conteudo} aoOperar={aoOperar} />
            </fieldset>
            <fieldset class="grupo">
              <legend>Defesa</legend>
              <Defesa vida={vida} conteudo={conteudo} aoOperar={aoOperar} />
            </fieldset>
          </>
        )}
        {aba === 'Licitações' && <Licitacoes vida={vida} conteudo={conteudo} aoOperar={aoOperar} />}
        {aba === 'Lá fora' && (
          <>
            <fieldset class="grupo">
              <legend>Os blocos e o dólar</legend>
              <LaFora vida={vida} conteudo={conteudo} aoOperar={aoOperar} />
            </fieldset>
            {aoExpansao && <PortalDaExpansao vida={vida} abrir={aoExpansao} />}
          </>
        )}
        <div class="acoes">
          <button class="botao secundario" type="button" onClick={aoFechar}>
            Voltar
          </button>
        </div>
    </Folha>
  );
}

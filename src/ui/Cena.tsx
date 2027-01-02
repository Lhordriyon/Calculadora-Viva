import type { ComponentChildren } from 'preact';
import { ESPALHADOS, rotinas } from '../arte/cotidiano.ts';
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { ALTURA, LARGURA, PES } from '../arte/base.ts';
import { aparenciaDe, chaveDoRosto, deCasa, figurante, quemAparece } from '../arte/elenco.ts';
import { pessoa, retrato, type Aparencia } from '../arte/gente.ts';
import type { NomeLugar } from '../arte/lugares.ts';
import { sombra } from '../arte/moveis.ts';
import type { Toque } from '../arte/encena/pecas.ts';
import { cenarioDe, idDaRef } from '../arte/encenar.ts';
import { cenaDaLinha } from '../arte/encena/linhas.ts';
import { bichoDe, naFrente } from '../arte/objetos.ts';
import { desenharLugar, naParede, nomeDoLugar, ondeAcontece, ondeTrabalha, type Onde } from '../arte/onde.ts';
import { Quadro, sorte } from '../arte/quadro.ts';
import type { NomeRoupa } from '../arte/roupas.ts';
import type { Conteudo } from '../motor/conteudo.ts';
import { lembrancasDe, semONome, temRelacao } from '../motor/relacoes.ts';
import type { Entrada, EstadoVida } from '../motor/tipos.ts';
import { pintar, pontosDaTela, semMovimento } from './pintar.ts';
import { gravarRostos, rostos } from './rostos.ts';
import { vibrar } from './vibrar.ts';
import { comQuemVem, elencoDe, encenadaDe, naquelaIdade } from './encenada.ts';

/** O tempo de um quadro da cena: oito por segundo. */
const QUADRO_MS = 125;
/** O que a placa do nome ocupa no alto da cena baixa (px). */
const CIMA = 56;
/** Onde cada um fica, pela quantidade de gente: quem joga primeiro. */
const LUGARES_EM_CENA: readonly (readonly (readonly [number, number])[])[] = [
  [[100, 0]],
  [[80, 0], [120, 0]],
  [[100, 2], [62, 0], [138, 0]],
  [[82, 2], [46, 0], [118, 0], [154, 2]],
  [[100, 4], [66, 0], [134, 0], [42, 3], [158, 3]],
];
/** Quem trabalha em cada lugar: ninguém entra num hospital vazio. */
const DE_PLANTAO: Partial<Record<NomeLugar, readonly (readonly [NomeRoupa, number, boolean, number])[]>> = {
  loja: [['polo', 28, true, 158]], cozinha: [['cozinha', 45, false, 44]], obra: [['obra', 38, false, 40]], fabrica: [['mecanico', 41, true, 34]], oficina: [['mecanico', 50, false, 70]],
  escritorio: [['social', 33, true, 42], ['blazer', 47, false, 158]], hospital: [['jaleco', 44, true, 150]], escola: [['professor', 52, true, 156]], quartel: [['policia', 39, false, 152]], tribunal: [['toga', 63, true, 150]],
  laboratorio: [['jaleco', 36, false, 156]], banco: [['terno', 40, false, 46]], palco: [['palco', 26, true, 44]], estadio: [['atleta', 22, false, 44], ['atleta', 25, false, 160]], roca: [['roca', 58, false, 46]],
  arraial: [['florido', 41, true, 34], ['listrada', 52, false, 166]], festa: [['florido', 34, true, 40], ['camiseta', 29, false, 162]], praia: [['regata', 31, false, 164]],
  gabinete: [['terno', 55, false, 42]], orbita: [['astronauta', 40, true, 40]], velorio: [['luto', 60, true, 40], ['luto', 35, false, 164]], prisao: [['policia', 45, false, 166]], bar: [['camiseta', 57, false, 60]], faculdade: [['moletom', 20, true, 48]], aeroporto: [['piloto', 42, true, 150]],
};

interface Figura { id: string; x: number; y: number; ap: Aparencia | null; nome: string; fase: number }
interface Balao { x: number; y: number; nome: string; texto: string; chave: number; fica?: boolean }

/** A notícia de casa na boca de quem a viveu: sem ela, o pai aparecia lendo os classificados e ninguém tinha dito por quê. */
const NOTICIAS: Record<string, string> = {
  'regra:demitido': 'Perdi o emprego.', 'regra:faliu': 'Fechei o negócio.',
  'regra:empregado': 'Arrumei trabalho!', 'regra:achou_trabalho': 'Arrumei trabalho!', 'regra:voltou_pelo_mes': 'Volto antes do jantar!',
  'regra:adoeceu': 'Não é nada. Atchim! Quase nada.',
  'regra:curou': 'Sarei! Podem parar com a sopa.',
};
const SAROU = ['Sarei! Podem parar com a sopa.', 'Olha só: em pé e com fome.', 'Passou! E o resto do bolo?', 'Já posso carregar as compras.'];
function noticiaDeCasa(vida: EstadoVida, figuras: readonly Figura[]): { de: Figura; texto: string } | null {
  if (vida.idade >= 18 || !vida.vivo) return null;
  for (let i = vida.historico.length - 1; i >= 0; i--) {
    const h = vida.historico[i]!;
    if (h.idade < vida.idade) return null;
    // A notícia que a linha do tempo cala, a casa também cala: "Sarei!" vinha de quem ninguém sabia doente.
    if (h.calada) continue;
    const bebe = h.ref === 'irmao_nasce' ? vida.entidades['irmao'] : undefined;
    const texto = bebe ? `Nasceu ${bebe.nome}!` : h.ref === 'regra:curou' ? SAROU[(h.idade + (h.ator?.length ?? 0)) % SAROU.length] : NOTICIAS[h.ref ?? ''];
    const de = texto ? figuras.find((f) => f.id === (bebe ? 'mae' : h.ator)) ?? (bebe ? figuras.find((f) => f.id === 'pai') : undefined) : undefined;
    if (de && texto) return { de, texto };
  }
  return null;
}

/** O que a pessoa diz quando você toca nela: a lembrança que ela guarda de você, do livro, ou como ela está. */
function fala(vida: EstadoVida, id: string, vez: number): string {
  const en = vida.entidades[id]!;
  const eu = vida.entidades['eu']!;
  if (id === 'eu') {
    const n = eu.n;
    const opcoes = [
      (n['felicidade'] ?? 50) < 30 ? 'Faz tempo que eu não rio de verdade.' : (n['felicidade'] ?? 50) > 70 ? 'Hoje o dia está do meu lado.' : 'Um dia de cada vez.',
      (n['saude'] ?? 80) < 40 ? 'O corpo está cobrando.' : (n['saude'] ?? 80) > 80 ? 'Subo a escada sem sentir.' : 'Preciso me cuidar mais.',
      (n['divida'] ?? 0) > (n['dinheiro'] ?? 0) + 1000 ? 'A conta não fecha.' : (n['dinheiro'] ?? 0) > 1e6 ? 'Dinheiro não falta. E agora?' : 'Dá para viver.',
    ];
    return vida.idade < 2 ? 'Gu!' : vida.idade < 5 ? 'Mais! Mais!' : opcoes[vez % opcoes.length]!;
  }
  if (en.tipo === 'animal') return ['Au!', 'Rrr…', '♥'][vez % 3]!;
  const idade = vida.ano - (en.nascimento ?? vida.ano);
  if (idade < 2) return 'Bá!';
  if (temRelacao(id, en)) {
    const { boa, ruim } = lembrancasDe(vida, id);
    const falas: string[] = [];
    if (ruim && (en.n['magoa'] ?? 0) > 8) falas.push(`Não esqueci: aos ${ruim.idade}, você ${semONome(ruim.texto, id, en)}.`);
    if (boa) falas.push(`Lembro de quando você ${semONome(boa.texto, id, en)}, aos ${boa.idade}.`);
    if (falas.length) return falas[vez % falas.length]!;
  }
  const v = en.n['vinculo'] ?? 50;
  return v >= 70 ? 'Conta comigo.' : v >= 40 ? 'E aí, tudo bem?' : v >= 20 ? 'A gente se vê tão pouco.' : 'Hum.';
}

interface Props {
  vida: EstadoVida;
  conteudo: Conteudo;
  /** Uma folha cobre a tela: a cena para, e a bateria agradece. */
  parada: boolean;
  /** O nome e os botões, por cima da cena. */
  children?: ComponentChildren;
  /** A ação livre que acabou de acontecer (I-540): a cena vai para o lugar dela, com quem o texto cita. */
  feita?: Entrada | null;
}

/** Onde o ano de uma criança aconteceu, na aba da tela do ano. */
const NOME_DO_ANO: Partial<Record<Onde, string>> = { arraial: 'São João', praia: 'Praia', festa: 'Festa', estadio: 'Campinho', palco: 'Ensaio', roca: 'Roça', loja: 'Feira', hospital: 'Posto' };

export function Cena({ vida, conteudo, parada, children, feita = null }: Props) {
  const p = vida.pendente;
  const [aba, setAba] = useState<'casa' | 'rua' | 'trabalho' | 'ano'>('casa');
  // No ano em que a marca ficou na calçada, a tela do ano abre na rua: é lá que se vê.
  const daRua = ['caramelo_da_rua', 'patas_na_calcada'].some((m) => { const k = vida.entidades['eu']!.q[m]; return k !== undefined && k.v === 1 && k.ano === vida.ano; });
  const trabalho = ondeTrabalha(vida);
  // O ano sem história, na infância, abre onde ele aconteceu: a rua do futebol, a praia das férias, o pátio da escola.
  const linha = vida.idade < 18 ? vida.historico.at(-1) : undefined;
  const cidade = vida.entidades['lugar']?.nome;
  // O texto do ano pede espaço: a cena cede altura para ele aparecer inteiro.
  const doTexto = vida.idade < 18 ? vida.historico.slice(-6).filter((x) => x.idade === vida.idade && x.texto).at(-1) : undefined;
  const comprida = doTexto && !doTexto.escolha ? doTexto.texto.length : 0;
  const doAno: Onde | undefined = linha && linha.tipo === 'linha' && linha.idade === vida.idade ? ondeAcontece(vida, linha.texto, '') : undefined;
  const fora = doAno && ['arraial', 'praia', 'festa', 'estadio', 'palco', 'roca', 'loja', 'hospital'].includes(doAno) ? doAno : undefined;
  // O que o ano contou sem perguntar nada tem desenho próprio: a bicicleta, as pedras, o domingo com os primos.
  // Só quando é dele a frase que está na tela: com uma escolha por último, o desenho contaria uma coisa e o texto, outra.
  const ultima = !p && vida.vivo && vida.idade < 18 ? vida.historico.slice(-8).findLast((h) => h.idade === vida.idade && !h.calada) : undefined;
  const contado = ultima && !ultima.escolha && cenaDaLinha(ultima.texto) ? ultima : undefined;
  useEffect(() => setAba(contado ? 'ano' : daRua || doAno === 'rua' ? 'rua' : doAno === 'escola' && trabalho === 'escola' ? 'trabalho' : fora ? 'ano' : 'casa'), [contado?.id, daRua, doAno, fora, trabalho, vida.idade, vida.semente]);
  const noAno = aba === 'ano' && !feita ? contado : undefined;
  const ali = p ? null : (feita ?? noAno ?? null);
  const onde: Onde = p ? ondeAcontece(vida, p.texto, p.storylet, conteudo.porId.get(p.storylet)?.palco) : ali ? ondeAcontece(vida, ali.texto, idDaRef(ali.ref), conteudo.porId.get(idDaRef(ali.ref))?.palco) : aba === 'ano' && fora ? fora : aba === 'trabalho' && trabalho ? trabalho : aba === 'rua' ? 'rua' : 'casa';
  // A história com cena própria desenha tudo: o lugar, a pose e, depois da escolha, o que aconteceu.
  const cenario = noAno && ali === noAno ? cenaDaLinha(noAno.texto) : cenarioDe(p ? p.storylet : ali ? idDaRef(ali.ref) : '');
  const partes = useRef<Toque[]>([]);
  const caixa = useRef<HTMLDivElement>(null);
  const tela = useRef<HTMLCanvasElement>(null);
  const [balao, setBalao] = useState<Balao | null>(null);
  const [{ largura, altura: alta }, setTamanho] = useState(() => ({ largura: typeof innerWidth === 'number' ? Math.min(560, innerWidth) : 390, altura: 320 }));
  const toques = useRef<{ ligado: Record<string, boolean>; canal: Record<string, number>; pula: Record<string, number>; pontos: { x: number; y: number; t: number }[]; vez: number }>({ ligado: {}, canal: {}, pula: {}, pontos: [], vez: 0 });
  const t = useRef(0);
  const entrou = useRef(0);

  const figuras = useMemo<Figura[]>(() => {
    const emCasa = onde === 'casa';
    let outros = p ? quemAparece(vida, p.texto, p.ator, p.fonte) : ali ? quemAparece(vida, ali.texto) : [];
    if (!p && !ali) outros = onde === 'rua' ? [...(['pet', 'amigo'] as const).filter((x) => vida.entidades[x] && vida.entidades[x]!.vivo !== false)] : emCasa || (aba === 'ano' && vida.idade < 18) ? deCasa(vida).slice(0, emCasa ? 4 : 2) : ['colega', 'chefe', 'gestor'].filter((x) => vida.entidades[x] && vida.entidades[x]!.vivo !== false).slice(0, 2);
    else if (!outros.length && emCasa) outros = deCasa(vida).slice(0, 2);
    // Quem sarou vem contar em casa, mesmo sem morar nela: a avó do hospital não some da história.
    if (emCasa && !p && !ali && vida.idade < 18) {
      const sarou = vida.historico.findLast((h) => h.ref === 'regra:curou' && !h.calada && h.idade === vida.idade)?.ator;
      if (sarou && !outros.includes(sarou) && vida.entidades[sarou]?.vivo !== false) outros = [sarou, ...outros].slice(0, 4);
    }
    // O bebê nunca está só.
    if (vida.idade < 6 && !outros.some((x) => ['mae', 'pai', 'avo'].includes(x))) outros = [...deCasa(vida).filter((x) => x !== 'pet').slice(0, 1), ...outros].slice(0, 4);
    const pessoas = ['eu', ...outros.filter((x) => vida.entidades[x]?.tipo !== 'animal')];
    const bichos = outros.filter((x) => vida.entidades[x]?.tipo === 'animal');
    // Sem nada acontecendo, a casa vive: cada um no seu canto, fazendo a sua coisa.
    const postos = (emCasa && !p && !ali ? ESPALHADOS : LUGARES_EM_CENA)[Math.min(4, pessoas.length - 1)]!;
    const lista: Figura[] = pessoas.map((id, i) => ({ id, x: postos[i]![0], y: postos[i]![1], ap: aparenciaDe(vida, id, rostos, emCasa || aba === 'ano'), nome: vida.entidades[id]!.nome, fase: Math.floor(sorte(chaveDoRosto(vida.entidades[id]!), 'f') * 30) }));
    for (const id of bichos) lista.push({ id, x: postos.length > 3 ? 100 : postos[postos.length - 1]![0] + 30, y: 6, ap: null, nome: vida.entidades[id]!.nome, fase: 3 });
    return lista;
    // `ali` na conta: sem ele, a casa guardava a foto de três pessoas em pé da cena que acabou de passar.
  }, [vida, onde, ali]);
  useEffect(gravarRostos);
  const afazeres = useMemo(() => (onde === 'casa' && !p && !ali && vida.vivo ? rotinas(vida, figuras.flatMap((f) => (f.ap ? [{ id: f.id, ap: f.ap }] : []))) : null), [figuras]);
  const elenco = useMemo(() => {
    if (!cenario) return null;
    return elencoDe(p ? comQuemVem(vida, conteudo) : naquelaIdade(vida, ali), p ? p.ator : ali?.ator);
  }, [vida, cenario]);

  // O que acabou de acontecer aparece em cima da cabeça: moedas, coração, nuvem.
  const antes = useRef<{ s: number; f: number; d: number; semente: number } | null>(null);
  const reacao = useRef<{ tipo: 'bom' | 'ruim' | 'ganhou' | 'perdeu' | 'dor'; t: number } | null>(null);
  const n = vida.entidades['eu']!.n;
  useEffect(() => {
    const agora = { s: n['saude'] ?? 0, f: n['felicidade'] ?? 0, d: n['dinheiro'] ?? 0, semente: vida.semente };
    const a = antes.current;
    antes.current = agora;
    // A criança reage ao que viveu, não ao humor do ano: a nuvenzinha na praia não tinha motivo nenhum.
    if (!a || a.semente !== agora.semente || (vida.idade < 18 && vida.historico.at(-1)?.tipo === 'linha')) return;
    const dinheiro = agora.d - a.d;
    const tipo = agora.s <= a.s - 5 ? 'dor' : agora.f >= a.f + 3 ? 'bom' : agora.f <= a.f - 3 ? 'ruim' : Math.abs(dinheiro) > Math.max(500, Math.abs(a.d) * 0.15) ? (dinheiro > 0 ? 'ganhou' : 'perdeu') : null;
    if (tipo) reacao.current = { tipo, t: t.current };
  }, [vida]);

  const chave = `${vida.semente}:${onde}:${p?.instancia ?? ''}:${cenario && ali ? ali.id : ''}`;
  useEffect(() => {
    entrou.current = t.current;
    const nova = onde === 'casa' && !p && !ali && comprida <= 80 ? noticiaDeCasa(vida, figuras) : null;
    setBalao(nova ? { x: nova.de.x, y: altura(nova.de), nome: nova.de.nome, texto: nova.texto, chave: ++toques.current.vez, fica: true } : null);
  }, [chave, vida.idade]);

  useEffect(() => {
    const c = caixa.current;
    if (!c || typeof ResizeObserver !== 'function') return;
    const olho = new ResizeObserver(() => setTamanho((a) => (a.largura === c.clientWidth && a.altura === c.clientHeight ? a : { largura: c.clientWidth || 390, altura: c.clientHeight || 320 })));
    olho.observe(c);
    return () => olho.disconnect();
  }, []);

  // O retrato na parede é o rosto da pessoa, recortado do retrato dela.
  const fotos = useMemo(() => (onde === 'casa' ? naParede(vida, figuras.map((f) => f.id)).map((id) => { const r = retrato({ ...aparenciaDe(vida, id, rostos, true), estado: 'saudavel' }, {}); const f = new Quadro(14, 14, 27); f.colar(r, -9, -11, false); return f; }) : []), [vida, onde, figuras]);
  const dpr = pontosDaTela();
  let k = Math.max(1, Math.round((largura * dpr) / 160));
  while (LARGURA * k < largura * dpr) k++;
  // Na cena baixa (letra grande, evento comprido), o desenho encolhe um passo: as cabeças e o que está na parede ficam abaixo do nome.
  while ((alta - CIMA) / (k / dpr) < 112 && LARGURA * (k - 1) >= largura * dpr) k--;
  // A câmera enquadra quem está na cena: só chega perto quando todo mundo cabe, e anda para o lado de quem ficaria cortado.
  const visto = useMemo(() => {
    if (!cenario || !elenco) return null;
    const xs: [number, number][] = [], corpos: [number, number][] = [], coisas: [number, number][] = [];
    for (const passou of [3, 12, 30, 60]) {
      const q = new Quadro(LARGURA, ALTURA, 9); q.cabecas = []; q.corpos = [];
      const partes = cenario(q, encenadaDe(naquelaIdade(vida, ali), conteudo, elenco, passou, cenaDe(ali, p)));
      for (const [x] of q.cabecas) if (x > 8 && x < LARGURA - 8) xs.push([x - 17, x + 17]);
      for (const [a, b] of q.corpos) if (b > 16 && a < LARGURA - 16) corpos.push([a, b]);
      for (const a of partes) if (a.w < 110) coisas.push([a.x, a.x + a.w]);
    }
    const faixa = (l: readonly [number, number][]): [number, number] => [Math.max(0, Math.min(...l.map((a) => a[0]))), Math.min(LARGURA, Math.max(...l.map((a) => a[1])))];
    return xs.length ? { gente: faixa(xs), corpos: faixa([...xs, ...corpos]), tudo: faixa([...xs, ...corpos, ...coisas]) } : null;
  }, [vida, cenario, elenco]);
  let centro = LARGURA / 2;
  if (visto) {
    const cabe = ([a, b]: readonly [number, number], n: number): boolean => b - a <= (largura * dpr) / n;
    while (!cabe(visto.tudo, k) && LARGURA * (k - 1) >= largura * dpr) k--;
    const meia = (largura * dpr) / k / 2;
    const [a, b] = cabe(visto.tudo, k) ? visto.tudo : cabe(visto.corpos, k) ? visto.corpos : visto.gente;
    centro = b - a > meia * 2 ? (a + b) / 2 : Math.min(a + meia, Math.max(b - meia, centro));
    centro = Math.round(Math.max(meia, Math.min(LARGURA - meia, centro)) * 2) / 2;
  }
  const escala = k / dpr;

  const noite = /\b(noite|madrugada|jantar|de noite|dormir|insônia|sono)\b/i.test(p?.texto ?? '') || (!p && vida.idade % 4 === 3);
  const quieto = semMovimento();
  const quadro = (): void => {
    const el = tela.current;
    if (!el) return;
    const q = new Quadro(LARGURA, ALTURA, 9);
    const k = t.current;
    const mao = toques.current;
    if (cenario && elenco) {
      // Sem movimento, a cena fica no quadro que conta a história: o começo da pergunta, o fim da resposta.
      const passou = quieto ? (ali ? 60 : 3) : k - entrou.current;
      partes.current = cenario(q, encenadaDe(naquelaIdade(vida, ali), conteudo, elenco, passou, cenaDe(ali, p)));
      mao.pontos = mao.pontos.filter((a) => k - a.t < 5);
      for (const a of mao.pontos) for (let i = 0; i < 6; i++) { const d = 2 + (k - a.t) * 3; q.px(Math.round(a.x + Math.cos((i * Math.PI) / 3) * d), Math.round(a.y + Math.sin((i * Math.PI) / 3) * d), i % 2 ? 20 : 6); }
      return pintar(el, q);
    }
    desenharLugar(q, onde, vida, conteudo, { t: k, semente: vida.semente % 1000, noite, ligado: (nome, padrao) => (mao.ligado[nome] ? !padrao : padrao), canal: (nome) => mao.canal[nome] ?? 0 }, fotos);
    const andou = quieto ? 9 : k - entrou.current;
    for (const [i, [roupa, idade, mulher, x]] of (onde !== 'casa' && onde !== 'rua' ? (DE_PLANTAO[onde] ?? []) : []).entries()) {
      if (figuras.some((f) => Math.abs(f.x - x) < 16) && figuras.length > 3) continue;
      const g = pessoa(figurante(`${onde}${i}${vida.semente % 97}${Math.floor(vida.idade / 6)}`, idade, mulher, vida.ano < 1945 && ['social', 'blazer', 'terno', 'polo', 'moletom', 'camiseta'].includes(roupa) ? (mulher ? 'antiga_saia' : 'antiga') : roupa), { pisca: (k + i * 9) % 31 === 0, respira: ((k + i * 5) >> 3) % 2 });
      sombra(q, x, PES - 14, 13, 13);
      q.colar(g, x - 20, PES - 12 - g.h, x > 100);
    }
    for (const f of [...figuras].sort((a, b) => a.y - b.y)) {
      const pulo = k - (mao.pula[f.id] ?? -99);
      const sobe = pulo < 4 ? [3, 6, 5, 2][pulo]! : 0;
      const afazer = afazeres?.get(f.id);
      if (afazer) {
        sombra(q, f.x, PES + f.y, 16, 13);
        afazer.faz(q, afazer.ap, f.x, PES + f.y - sobe, k + f.fase, pulo < 14);
        continue;
      }
      const chega = f.id === 'eu' && andou < 7 ? (7 - andou) * -7 : 0;
      const passo = f.id === 'eu' && andou < 7 ? andou % 2 : 0;
      const x = f.x + chega;
      const g = f.ap ? pessoa(f.ap, { pisca: (k + f.fase) % 27 === 0, respira: ((k + f.fase) >> 3) % 2, acena: pulo < 14 && (pulo >> 1) % 2 === 0, fala: pulo < 14 && (k >> 1) % 2 === 0 }) : bichoDe(vida, f.id, k + f.fase, pulo < 4);
      sombra(q, x, PES + f.y, f.ap ? 14 : 10, 13);
      q.colar(g, x - (g.w >> 1), PES + f.y - g.h + 2 - sobe - passo, f.x > 100 && f.id !== 'eu');
    }
    if (onde === 'casa') naFrente(q, vida, k);
    const r = reacao.current;
    if (r && k - r.t < 18) efeito(q, r.tipo, figuras[0]?.x ?? 100, k - r.t, altura(figuras[0]));
    mao.pontos = mao.pontos.filter((a) => k - a.t < 5);
    for (const a of mao.pontos) for (let i = 0; i < 6; i++) { const d = 2 + (k - a.t) * 3; q.px(Math.round(a.x + Math.cos((i * Math.PI) / 3) * d), Math.round(a.y + Math.sin((i * Math.PI) / 3) * d), i % 2 ? 20 : 6); }
    pintar(el, q);
  };
  const desenhar = useRef(quadro);
  desenhar.current = quadro;
  useEffect(() => desenhar.current(), [vida, onde, escala]);
  useEffect(() => {
    if (parada || quieto) return;
    const relogio = setInterval(() => {
      if (document.hidden) return;
      t.current++;
      desenhar.current();
    }, QUADRO_MS);
    return () => clearInterval(relogio);
  }, [parada, quieto]);
  useEffect(() => {
    if (!balao || balao.fica) return;
    const fim = setTimeout(() => setBalao(null), 4200);
    return () => clearTimeout(fim);
  }, [balao]);


  const tocar = (ev: MouseEvent): void => {
    const el = tela.current;
    if (!el) return;
    const caixaDaTela = el.getBoundingClientRect();
    const x = (ev.clientX - caixaDaTela.left) / escala;
    const y = (ev.clientY - caixaDaTela.top) / escala;
    const mao = toques.current;
    const alvo = [...figuras].sort((a, b) => b.y - a.y || Math.abs(a.x - x) - Math.abs(b.x - x)).find((f) => Math.abs(f.x - x) < (f.ap ? 15 : 13) && y > PES - altura(f) - 4 && y < PES + 10);
    vibrar('decisao');
    if (cenario) {
      mao.pontos.push({ x, y, t: t.current });
      const parte = [...partes.current].reverse().find((a) => x >= a.x - 2 && x <= a.x + a.w + 2 && y >= a.y - 2 && y <= a.y + a.h + 2);
      if (parte?.fala) ouvir(parte);
      return desenhar.current();
    }
    if (alvo) return falar(alvo);
    mao.pontos.push({ x, y, t: t.current });
    if (onde === 'casa') {
      if (y < 60) mao.ligado['luz'] = !mao.ligado['luz'];
      else mao.canal['tv'] = (mao.canal['tv'] ?? 0) + 1;
    }
    desenhar.current();
  };
  const ouvir = (a: Toque): void => {
    const nome = a.quem && a.quem !== 'eu' ? (vida.entidades[a.quem]?.nome ?? '') : '';
    setBalao({ x: a.x + a.w / 2, y: PES - a.y, nome, texto: a.fala!, chave: ++toques.current.vez });
  };
  const falar = (f: Figura): void => {
    const mao = toques.current;
    mao.pula[f.id] = t.current;
    setBalao({ x: f.x, y: altura(f), nome: f.id === 'eu' ? '' : f.nome, texto: fala(vida, f.id, mao.vez++), chave: mao.vez });
    desenhar.current();
  };
  const meio = largura / 2;
  const noTrabalho = vida.idade < 18 ? 'Escola' : trabalho === 'faculdade' ? 'Estudo' : trabalho === 'prisao' ? 'Cela' : 'Trabalho';
  return (
    <div class={`cena${p || (ali && ali !== noAno) ? ' com-evento' : vida.vivo ? ` com-abas${vida.idade >= 18 ? ' de-adulto' : ''}${comprida > 80 ? ` com-leitura${comprida > 110 ? ' longa' : ''}` : ''}` : ''}`} ref={caixa}>
      <canvas
        ref={tela}
        class="desenho cena-tela"
        role="img"
        aria-label={cenario ? `A cena: ${ali ? (ali.resultado ?? ali.texto) : p!.texto}` : `${figuras.map((f) => (f.id === 'eu' ? 'Você' : f.nome)).join(', ')}, ${nomeDoLugar(onde, vida, conteudo)}`}
        style={{ width: `${LARGURA * escala}px`, height: `${ALTURA * escala}px`, marginLeft: `${-centro * escala}px` }}
        onClick={tocar}
      />
      {children}
      {balao && (
        <p class={`balao${balao.fica ? ' noticia' : ''}`} role="status" key={balao.chave} style={{ bottom: `calc(${(ALTURA - PES + balao.y + 4) * escala}px + ${p ? '0px' : '1.8em'})`, '--x': `${Math.max(12, Math.min(largura - 12, meio + (balao.x - centro) * escala))}px` }}>
          {balao.nome && <b>{balao.nome}: </b>}
          {balao.texto}
        </p>
      )}
      {!p && !feita && vida.vivo && (
        <div class="abas-da-cena" role="group" aria-label="Onde olhar">
          {([...(fora || contado ? ['ano' as const] : []), 'casa', 'rua', ...(trabalho && !fora && !contado ? ['trabalho' as const] : [])] as const).map((a) => (
            <button type="button" key={a} aria-pressed={aba === a || (a === 'casa' && aba === 'trabalho' && !trabalho)} onClick={() => setAba(a)}>
              <span>{a === 'ano' ? ((fora && NOME_DO_ANO[fora]) ?? 'Este ano') : a === 'casa' ? 'Casa' : a === 'rua' ? (cidade && cidade.length < (trabalho || fora || contado ? 10 : 15) ? cidade : 'Cidade') : noTrabalho}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/** A hora da cena que se desenha: a pergunta, ou o que veio da resposta. */
const cenaDe = (ali: Entrada | null, p: EstadoVida['pendente']): Parameters<typeof encenadaDe>[4] => ({ quando: ali ? 'depois' : 'antes', escolha: ali?.escolha?.indice ?? 0, certo: ali?.certo ?? true, ator: p ? p.ator : ali?.ator, texto: p ? p.texto : ali?.texto, resultado: ali?.resultado });

/** Até onde a cabeça chega, em pontos acima dos pés. */
function altura(f: Figura | undefined): number {
  if (!f) return 60;
  if (!f.ap) return 20;
  const i = f.ap.idade;
  return i < 3 ? 34 : i < 12 ? 40 : i < 18 ? 48 : 54;
}

function efeito(q: Quadro, tipo: 'bom' | 'ruim' | 'ganhou' | 'perdeu' | 'dor', x: number, k: number, topo: number): void {
  const y = PES - topo - 8;
  if (tipo === 'bom') for (let i = 0; i < 3; i++) { const v = k - i * 3; if (v < 0) continue; const a = x - 12 + i * 12 + Math.round(Math.sin(v / 2) * 2); const b = y - v * 2; q.ret(a - 2, b, 2, 2, 16); q.ret(a + 1, b, 2, 2, 16); q.ret(a - 2, b + 1, 5, 2, 16); q.ret(a - 1, b + 3, 3, 1, 16); q.px(a, b + 4, 16); q.px(a - 1, b + 1, 6); }
  if (tipo === 'ruim') { q.elipse(x, y - 4, 8, 3, 3); q.elipse(x - 3, y - 7, 5, 3, 3); for (let i = 0; i < 5; i++) q.ret(x - 7 + i * 3, y + ((k * 2 + i * 3) % 10), 1, 3, 27); }
  if (tipo === 'ganhou' || tipo === 'perdeu') for (let i = 0; i < 6; i++) { const v = k - i; if (v < 0) continue; const a = x - 16 + i * 6; const b = tipo === 'ganhou' ? y - 20 + Math.min(20, v * 2) : y - v * 2; q.elipse(a, b, 2, 2, 18); q.ret(a - 1, b - 1, 2, 2, v % 4 < 2 ? 20 : 19); }
  if (tipo === 'dor' && k % 4 < 2) { q.ret(x - 1, y - 9, 3, 8, 16); q.ret(x - 1, y + 1, 3, 3, 16); }
}

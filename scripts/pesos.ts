/**
 * O peso das cenas, medido (I-449): `npm run pesos` joga vidas de robô (com sementes que o túnel não usa), conta em quantas
 * cada cena coube e em quantas apareceu, e sobe o peso da que cabe em poucos anos e quase nunca tem a vez.
 * E desce o da que aparece em mais de TETO_GERAL das vidas.
 * A regra: quem chega a caber na vida aparece em pelo menos ALVO_DE_QUEM_COUBE dessas vidas, ou em ALVO_GERAL de todas, o que for menor.
 * Só mede sem `--gravar`; com ele, reescreve só o número do `peso` nos JSON, no lugar.
 *   npm run pesos -- --vidas=3000 --rodadas=3 --gravar
 */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { cpus } from 'node:os';
import { isMainThread, parentPort, Worker, workerData } from 'node:worker_threads';
import { jaAgiu } from '../src/motor/acoes.ts';
import { motivoParaNaoOperar, operar } from '../src/motor/carteira.ts';
import type { Conteudo } from '../src/motor/conteudo.ts';
import type { Storylet } from '../src/motor/esquema.ts';
import { lembrarVida, novaMemoria } from '../src/motor/memoria.ts';
import { criarRng, misturar } from '../src/motor/rng.ts';
import { decidir, decidirAcao, decidirDinheiro, type Estrategia } from '../src/motor/robos.ts';
import { aceitaMorto, elegivel } from '../src/motor/storylets.ts';
import { agir, avancarAno, escolher, nascer } from '../src/motor/vida.ts';
import { carregarConteudo } from './disco.ts';

const epocasNaLinha = process.argv.includes('--epocas');
const ESTRATEGIAS: Estrategia[] = ['cautelosa', 'arriscada', 'aleatoria', 'primeira'];
const ALVO_DE_QUEM_COUBE = 0.3;
const ALVO_GERAL = 0.003;
/** O túnel joga 600 vidas do passado, cem de cada época: com 0,6% delas, duas ou três cenas sumiam a cada prova. */
const ALVO_DO_PASSADO = 0.03;
/** A cena que vem em mais vidas do que isto cansa quem joga a segunda: o peso desce na mesma proporção. */
const TETO_GERAL = 0.2;
/** O primeiro encontro é de toda vida: não é cena para rarear. */
const DE_TODA_VIDA: ReadonlySet<string> = new Set(['namoro']);
/** A cena que abre uma mecânica de anos (a lacuna do retorno, o costume que vira povo, o segredo): sem ela, o motor inteiro fica parado. */
const ALVO_DE_QUEM_ABRE = 0.06;
const PESO_DE_QUEM_ABRE = 9000;
const abre = (s: Storylet): boolean => s.lacuna !== undefined || /"comecou_um_costume"|"marcas":\[[^\]]*escondido_/.test(JSON.stringify(s.escolhas ?? []));
/** A cena marcada por outra vem em pelo menos esta parte das vidas; senão, a que abre a cadeia sobe, até TETO_DA_RAIZ. */
const ALVO_DA_CADEIA = epocasNaLinha ? 0.012 : 0.002;
const TETO_DA_RAIZ = epocasNaLinha ? 0.15 : 0.06;
const PASSO_MAXIMO = 5;
const PESO_MAXIMO = 12_000;
/** A cena que cabe em menos de uma vida em dez pode pesar mais: ela não toma a vez de ninguém nas outras nove. */
const PESO_DA_QUE_QUASE_NUNCA_CABE = 15000;
const QUASE_NUNCA_CABE = 0.1;
/** `--epocas`: vidas que nascem no passado, para medir as cenas que só existem lá (o túnel usa os mesmos anos). */
const ANOS_DE_ANTES = [1822, 1872, 1900, 1940, 1970, 1990];
const PASTA = new URL('../conteudo/storylets/', import.meta.url);

/** As cenas que o sorteio do ano escolhe: as marcadas, as ações, os marcos e as que têm a vez própria não disputam por peso. */
const sorteada = (s: Storylet): boolean => (s.tipo === undefined || s.tipo === 'evento' || s.tipo === 'npc') && !s.apenasAgendado && !s.marco && (s.situacao === undefined || s.situacao === 'salario_curto' || s.situacao === 'negocio' || s.situacao === 'posses');

/** Quem nasce em 2026 não chega à idade da cena dentro da época dela: ela só existe para quem nasceu antes (I-496). */
const doPassado = (s: Storylet): boolean => (s.epoca?.[1] ?? 9999) < 2026 + (s.idade?.[0] ?? 0);

/** O nome da marca sem o dono ("ator.escondido_demissao", "amor.escondido_demissao"). */
const semDono = (m: string): string => m.replace(/^(ator|amor|mae|pai|avo|filho|irmao|amigo|eu|pet|ex|rival|chefe|colega)\./, '');
const listas = (o: unknown, chave: string): string[] => [...JSON.stringify(o ?? {}).matchAll(new RegExp(`"${chave}":\\[([^\\]]*)\\]`, 'g'))].flatMap((m) => [...m[1]!.matchAll(/"([^"]+)"/g)].map((x) => semDono(x[1]!)));
/** As marcas que os desfechos da cena dão (sem olhar o que ela pede). */
const marcasQueDa = (s: Storylet): Set<string> => new Set([s.efeitos, ...(s.escolhas ?? []).flatMap((x) => [x.efeitos, x.resultado?.efeitos, x.sucesso?.efeitos, x.fracasso?.efeitos])].flatMap((ef) => listas(ef, 'marcas')));
const marcasQuePede = (s: Storylet): string[] => [...(s.condicoes?.marcas ?? []), ...(s.condicoes?.marcaHa ?? []).map((x) => x.marca)].map(semDono);

type Conta = Record<string, [coube: number, veio: number]>;

function contar(c: Conteudo, semente: number, jogadores: number[], vidasPorJogador: number, epocas: boolean): Conta {
  const conta: Conta = {};
  const cenas = c.storylets.filter(sorteada);
  const dePessoa = cenas.filter((s) => s.tipo === 'npc');
  for (const j of jogadores) {
    const est = ESTRATEGIAS[j % ESTRATEGIAS.length]!;
    let memoria = novaMemoria();
    for (let k = 0; k < vidasPorJogador; k++) {
      const s = misturar(semente, j, k, 449);
      const e = nascer(c, { semente: s, ano: epocas ? ANOS_DE_ANTES[(j + k) % ANOS_DE_ANTES.length]! : 2026 });
      const robo = criarRng(misturar(s, 77));
      const coube = new Set<string>();
      while (e.vivo) {
        if (e.pendente) {
          escolher(e, c, decidir(est, e, c, robo));
          continue;
        }
        for (const op of decidirDinheiro(est, e, c, robo)) if (motivoParaNaoOperar(e, c, op) === null) operar(e, c, op);
        for (let a = decidirAcao(est, e, c, robo); a && e.vivo && !e.pendente; a = jaAgiu(e) ? null : decidirAcao(est, e, c, robo)) agir(e, c, a.verbo, a.escolha);
        if (!e.vivo || e.pendente) continue;
        avancarAno(e, c, memoria);
        // Dois anos em cada três bastam: a cena que cabe num ano só ainda é vista em dois terços das vidas dela.
        if (e.vivo && e.idade % 3 !== 0) for (const x of [...(c.eventosPorIdade[e.idade] ?? []), ...dePessoa.filter((y) => e.idade >= (y.idade?.[0] ?? 0) && e.idade <= (y.idade?.[1] ?? 120))]) {
          if (coube.has(x.id) || !sorteada(x)) continue;
          if (x.ator ? x.ator.some((a) => e.entidades[a] !== undefined && (e.entidades[a]!.vivo !== false || aceitaMorto(x)) && elegivel(x, e, a)) : elegivel(x, e, undefined)) coube.add(x.id);
        }
      }
      const veio = new Set(Object.keys(e.vistos).map((i) => i.split('#')[0]!));
      for (const x of c.storylets) if (!sorteada(x) && veio.has(x.id)) (conta[x.id] ??= [0, 0])[1]++;
      for (const x of cenas) {
        const v = veio.has(x.id);
        if (!v && !coube.has(x.id)) continue;
        const n = (conta[x.id] ??= [0, 0]);
        n[0]++;
        if (v) n[1]++;
      }
      memoria = lembrarVida(memoria, e);
    }
  }
  return conta;
}

/** Troca (ou põe) o `peso` da cena no texto do arquivo, sem mexer em mais nada. */
export function gravarPeso(texto: string, id: string, peso: number): string {
  const ini = texto.search(new RegExp(`"id": "${id}"`));
  if (ini < 0) return texto;
  const corpo = texto.slice(ini);
  const fim = corpo.slice(1).search(/\n {2}\{\n|\n {2}\{ ?"id"/);
  const bloco = fim < 0 ? corpo : corpo.slice(0, fim + 1);
  const novo = /"peso": [\d.]+/.test(bloco) ? bloco.replace(/"peso": [\d.]+/, `"peso": ${peso}`) : bloco.replace(`"id": "${id}"`, `"id": "${id}", "peso": ${peso}`);
  return texto.slice(0, ini) + novo + corpo.slice(bloco.length);
}

if (!isMainThread) {
  const { semente, jogadores, vidasPorJogador, epocas } = workerData as { semente: number; jogadores: number[]; vidasPorJogador: number; epocas: boolean };
  parentPort!.postMessage(contar(carregarConteudo(), semente, jogadores, vidasPorJogador, epocas));
} else {
  const arg = (nome: string, padrao: number): number => Number(process.argv.find((a) => a.startsWith(`--${nome}=`))?.split('=')[1] ?? padrao);
  const vidas = arg('vidas', 3000);
  const rodadas = arg('rodadas', 1);
  const gravar = process.argv.includes('--gravar');
  const epocas = process.argv.includes('--epocas');
  const vidasPorJogador = 10;
  const nucleos = arg('paralelo', cpus().length);
  for (let r = 1; r <= rodadas; r++) {
    const jogadores = Array.from({ length: Math.ceil(vidas / vidasPorJogador) }, (_, i) => i);
    const partes = await Promise.all(Array.from({ length: nucleos }, (_, n) => new Promise<Conta>((ok, erro) => {
      const w = new Worker(new URL(import.meta.url), { workerData: { semente: 90_000 + r, jogadores: jogadores.filter((j) => j % nucleos === n), vidasPorJogador, epocas } });
      w.once('message', ok);
      w.once('error', erro);
    })));
    const conta: Conta = {};
    for (const p of partes) for (const [id, [a, b]] of Object.entries(p)) {
      const n = (conta[id] ??= [0, 0]);
      n[0] += a;
      n[1] += b;
    }
    const total = jogadores.length * vidasPorJogador;
    const c = carregarConteudo();
    const rara = (n: readonly [number, number]): boolean => n[0] < QUASE_NUNCA_CABE * total;
    const tetoDe = (n: readonly [number, number]): number => (rara(n) ? PESO_DA_QUE_QUASE_NUNCA_CABE : PESO_MAXIMO);
    const cenas = c.storylets.filter(sorteada);
    const nunca = cenas.filter((s) => !conta[s.id]);
    const mudar = new Map<string, number>();
    for (const s of cenas) {
      const n = conta[s.id];
      if (!n) continue;
      // Nas vidas do passado, só se acerta a cena que é do passado: o resto se mede em quem nasce hoje.
      if (epocas && !doPassado(s)) continue;
      if (n[1] > TETO_GERAL * total && s.tipo !== 'npc' && !DE_TODA_VIDA.has(s.id)) {
        mudar.set(s.id, Math.max(1, Number((((s.peso ?? 1) * TETO_GERAL * total * 0.85) / n[1]).toPrecision(2))));
        continue;
      }
      const alvo = Math.min(ALVO_DE_QUEM_COUBE * n[0], (abre(s) ? ALVO_DE_QUEM_ABRE : epocas ? ALVO_DO_PASSADO : ALVO_GERAL) * total);
      // A comum que passou muito do alvo devolve o peso: as vagas de uma vida são poucas (umas oito, de adulto), e o que uma ganha outra perde.
      // E a que cabe em quase toda vida não leva o peso das raras, que têm a vez delas na frente da fila (I-509).
      // A rara que veio, veio porque tem a vez das raras: tirar o peso dela a devolve à fila em que nunca chegava (a Zona Franca, a banda).
      if ((!rara(n) && n[1] > 5 * alvo && (s.peso ?? 1) > 500) || (!rara(n) && (s.peso ?? 1) > PESO_MAXIMO)) mudar.set(s.id, Number(Math.min(PESO_MAXIMO, (s.peso ?? 1) * 0.6).toPrecision(2)));
      if (n[1] >= alvo) continue;
      const passo = Math.min(PASSO_MAXIMO, (alvo + 0.5) / (n[1] + 0.5));
      const peso = Math.min(abre(s) ? PESO_DE_QUEM_ABRE : tetoDe(n), Number(((s.peso ?? 1) * passo).toPrecision(2)));
      if (peso > (s.peso ?? 1)) mudar.set(s.id, peso);
    }
    // A cena que só vem marcada depende de quem a marca: se ela quase não chega, sobe o peso da cena sorteada que abre a cadeia.
    const pais = new Map<string, Storylet[]>();
    for (const s of c.storylets) for (const m of JSON.stringify(s).matchAll(/"(?:evento|silencio)":"([^"]+)"/g)) pais.set(m[1]!, [...(pais.get(m[1]!) ?? []), s]);
    const raizesDe = (id: string, vistos = new Set<string>()): Storylet[] => (pais.get(id) ?? []).filter((s) => !vistos.has(s.id) && vistos.add(s.id)).flatMap((s) => (sorteada(s) ? [s] : s.apenasAgendado ? raizesDe(s.id, vistos) : []));
    const secas: string[] = [];
    for (const s of c.storylets) {
      if (!s.apenasAgendado) continue;
      const veio = conta[s.id]?.[1] ?? 0;
      if (veio >= ALVO_DA_CADEIA * total) continue;
      const passo = Math.min(PASSO_MAXIMO, (ALVO_DA_CADEIA * total + 0.5) / (veio + 0.5));
      for (const x of new Set(raizesDe(s.id))) {
        const n = conta[x.id];
        if (!n) continue;
        // A raiz que já vem bastante, ou que não coube em nenhuma destas vidas, não é o que falta.
        if (n[1] >= TETO_DA_RAIZ * total || (epocas && !doPassado(x))) continue;
        const peso = Math.min(tetoDe(n), Number(((x.peso ?? 1) * Math.min(passo, (TETO_DA_RAIZ * total) / (n[1] + 0.5))).toPrecision(2)));
        if (peso > (mudar.get(x.id) ?? x.peso ?? 1)) { mudar.set(x.id, peso); secas.push(`${s.id} (${veio}) ← ${x.id} ${x.peso ?? 1}→${peso}`); }
      }
    }
    // A cena que pede uma marca rara (o síndico, a memória que falha, a demissão escondida) depende das cenas que dão a marca
    // (I-509): se quase não coube em vida nenhuma, sobe a que dá a marca mais rara das que ela pede.
    const dao = new Map<string, Storylet[]>();
    for (const x of c.storylets) for (const m of marcasQueDa(x)) dao.set(m, [...(dao.get(m) ?? []), x]);
    const oferta = (m: string): number => (dao.has(m) ? dao.get(m)!.reduce((n, x) => n + (conta[x.id]?.[1] ?? 0), 0) : Infinity);
    for (const s of c.storylets) {
      // A que o motor marca (o barco de mudança, o padrão que aperta) também depende da marca; a que outra cena marca já foi vista acima.
      if ((s.apenasAgendado && pais.has(s.id)) || (epocas && !doPassado(s))) continue;
      const veio = conta[s.id]?.[1] ?? 0;
      if (veio >= ALVO_DA_CADEIA * total || (conta[s.id]?.[0] ?? 0) >= 4 * ALVO_DA_CADEIA * total) continue;
      const marca = marcasQuePede(s).filter((m) => dao.has(m)).sort((a, b) => oferta(a) - oferta(b))[0];
      if (!marca || oferta(marca) >= TETO_DA_RAIZ * total) continue;
      for (const x of new Set(dao.get(marca)!.flatMap((y) => (sorteada(y) ? [y] : y.apenasAgendado ? raizesDe(y.id) : [])))) {
        const n = conta[x.id];
        if (!n || n[1] >= TETO_DA_RAIZ * total) continue;
        const peso = Math.min(tetoDe(n), Number(((x.peso ?? 1) * Math.min(3, (TETO_DA_RAIZ * total) / (n[1] + 0.5))).toPrecision(2)));
        if (peso > (mudar.get(x.id) ?? x.peso ?? 1)) { mudar.set(x.id, peso); secas.push(`${s.id} (${veio}) ← ${marca} ← ${x.id} ${x.peso ?? 1}→${peso}`); }
      }
    }
    console.log(`  cadeias secas: ${secas.join(', ')}`);
    const raras = cenas.filter((s) => conta[s.id] && conta[s.id]![1] < 0.005 * total).length;
    console.log(`Rodada ${r}: ${total} vidas · ${cenas.length} cenas sorteadas · ${raras} em menos de 0,5% das vidas · ${mudar.size} abaixo do alvo · ${nunca.length} não couberam em vida nenhuma`);
    console.log(`  não couberam: ${nunca.map((s) => s.id).join(', ')}`);
    console.log(`  couberam e não vieram: ${cenas.filter((s) => conta[s.id] && conta[s.id]![1] === 0).map((s) => `${s.id} (${conta[s.id]![0]})`).join(', ')}`);
    const vieram = cenas.filter((s) => conta[s.id]).map((s) => [s.id, conta[s.id]![1]] as const).sort((a, b) => b[1] - a[1]);
    const soma = vieram.reduce((n, x) => n + x[1], 0);
    console.log(`  ${(soma / total).toFixed(1)} cenas sorteadas por vida; as 100 mais comuns ficam com ${((100 * vieram.slice(0, 100).reduce((n, x) => n + x[1], 0)) / soma).toFixed(0)}%: ${vieram.slice(0, 100).map(([id, n]) => `${id} ${((100 * n) / total).toFixed(1)}%`).join(', ')}`);
    if (!gravar) continue;
    for (const nome of readdirSync(PASTA).filter((x) => x.endsWith('.json'))) {
      const caminho = new URL(nome, PASTA);
      const antes = readFileSync(caminho, 'utf8');
      const ids = (JSON.parse(antes) as Storylet[]).map((s) => s.id);
      let texto = antes;
      for (const id of ids) if (mudar.has(id)) texto = gravarPeso(texto, id, mudar.get(id)!);
      if (texto === antes) continue;
      const lido = JSON.parse(texto) as Storylet[];
      for (const s of lido) if (mudar.has(s.id) && s.peso !== mudar.get(s.id)) throw new Error(`${nome} › ${s.id}: o peso não entrou no lugar certo`);
      writeFileSync(caminho, texto);
    }
  }
}

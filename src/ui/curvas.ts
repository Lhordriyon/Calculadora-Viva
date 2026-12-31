/**
 * As curvas da vida e do país (I-80, I-119), tiradas do livro que o jogo já guarda. Só leitura: nada aqui escreve no
 * estado nem tira do sorteio.
 *
 * O livro fecha (começo + soma das variações = estado final, para toda entidade), então o valor de um campo num ano
 * antigo é o de hoje menos as variações que vieram depois. A saúde, a felicidade e os números do país saem assim, um
 * campo de cada vez. O patrimônio é uma conta sobre muitos campos (a conta, os investimentos, a dívida, os bens, os
 * títulos, a parte nas empresas, as promissórias): o estado inteiro é desfeito de trás para frente, e a conta do motor
 * (`patrimonioTotal`) é refeita no fim de cada ano.
 */
import { ATIVOS } from '../motor/constantes.ts';
import { patrimonioTotal } from '../motor/campos.ts';
import { impacto } from '../motor/virada.ts';
import type { Entidade, Entrada, EstadoVida, Mudanca, TipoEntidade } from '../motor/tipos.ts';
import { naLinhaDoTempo, visivel } from './formato.ts';

export type Indicador = 'patrimonio' | 'felicidade' | 'saude' | 'crescimento' | 'inflacao' | 'divida';
export type Unidade = 'reais' | 'pontos' | 'porcento';

export interface Ponto {
  ano: number;
  idade: number;
  valor: number;
  /** O que aconteceu ali: a entrada do ano que mais mexeu no indicador (ou a que mais pesou na vida); null no ano calado. */
  entrada: Entrada | null;
  /** A entrada é só do mesmo ano: ela não mexeu no indicador, e a tela não a mostra como a causa (I-519). */
  soDoAno?: true;
  /** O livro não guarda tudo o que a conta pedia neste ano: o valor é aproximado. */
  incompleto?: true;
}

export interface Curva {
  id: Indicador;
  nome: string;
  unidade: Unidade;
  /** A variável de cor do tema (estilo.css). */
  cor: string;
  /** Um ponto por ano vivido, do nascimento a hoje. */
  pontos: Ponto[];
}

const DEFS: Record<Indicador, { nome: string; unidade: Unidade; cor: string; caminho?: string }> = {
  patrimonio: { nome: 'Patrimônio', unidade: 'reais', cor: '--dinheiro' },
  felicidade: { nome: 'Felicidade', unidade: 'pontos', cor: '--felicidade', caminho: 'eu.felicidade' },
  saude: { nome: 'Saúde', unidade: 'pontos', cor: '--saude', caminho: 'eu.saude' },
  crescimento: { nome: 'Crescimento do PIB', unidade: 'porcento', cor: '--turquesa', caminho: 'pais.crescimento' },
  inflacao: { nome: 'Inflação', unidade: 'porcento', cor: '--violeta', caminho: 'pais.inflacao' },
  divida: { nome: 'Dívida pública', unidade: 'porcento', cor: '--inteligencia', caminho: 'pais.divida' },
};

export const DA_VIDA: readonly Indicador[] = ['patrimonio', 'felicidade', 'saude'];
export const DO_PAIS: readonly Indicador[] = ['crescimento', 'inflacao', 'divida'];

/** Os anos da vida, em ordem, com a idade de cada um. */
function anosDa(vida: EstadoVida): { ano: number; idade: number }[] {
  const saida: { ano: number; idade: number }[] = [];
  for (let ano = vida.ano - vida.idade; ano <= vida.ano; ano++) saida.push({ ano, idade: ano - (vida.ano - vida.idade) });
  return saida;
}

/** O valor de um campo no fim de cada ano: o de hoje menos o que o livro somou depois. */
export function campoPorAno(vida: EstadoVida, caminho: string): Map<number, number> {
  const ponto = caminho.indexOf('.');
  let valor = vida.entidades[caminho.slice(0, ponto)]?.n[caminho.slice(ponto + 1)] ?? 0;
  const saida = new Map<number, number>([[vida.ano, valor]]);
  let ano = vida.ano;
  for (let i = vida.historico.length - 1; i >= 0; i--) {
    const h = vida.historico[i]!;
    // Tudo o que é de um ano mais novo já foi desfeito: o que sobra é o fim deste ano (e dos anos sem entrada no meio).
    while (h.ano < ano) saida.set(--ano, valor);
    for (const m of h.mudancas ?? []) if (m.c === caminho && m.d !== undefined) valor -= m.d;
  }
  return saida;
}

const TIPO_PELO_ID: [RegExp, TipoEntidade][] = [
  [/^bem\d/, 'bem'],
  [/^tit\d/, 'titulo'],
  [/^prm\d/, 'promissoria'],
  [/^cmp\d/, 'compromisso'],
  [/^rec\d/, 'recurso'],
  [/^lote(_b)?$/, 'lote'],
  [/^ctr\d/, 'contrato'],
  [/^empresa/, 'empresa'],
  [/^unidade/, 'unidade'],
];

/**
 * O patrimônio no fim de cada ano. O estado é copiado e desfeito de trás para frente: os números, pelas variações; de quem
 * é cada empresa, pelo que o livro tinha escrito até ali; o que já saiu do estado (o bem vendido, o título que venceu)
 * volta com o que o livro diz que ele tinha.
 *
 * O limite: a empresa que veio na herança não tem a dona escrita no livro, e, se ela sai do grupo durante a vida, ninguém
 * mais sabe de quem era. `incompletos` recebe esses anos, e a tela avisa. Medido em 160 vidas e nos 136 herdeiros delas: a
 * primeira geração bate em todos os anos, e todo ano que não bate num herdeiro vem marcado.
 */
export function patrimonioPorAno(vida: EstadoVida, incompletos?: Set<number>): Map<number, number> {
  const entidades: Record<string, Entidade> = {};
  for (const id in vida.entidades) {
    const en = vida.entidades[id]!;
    entidades[id] = { ...en, n: { ...en.n }, t: { ...en.t } };
  }
  const copia: EstadoVida = { ...vida, entidades };
  // A empresa que muda de lugar no grupo (`papel`): o livro anota os números e os textos que mudam, e o resto (o número
  // permanente, o nome, o texto que ficou vazio) vai junto sem anotação. Desfazer a troca é trocar isso de volta.
  const trocas = new Map<Mudanca, [string, string]>();
  for (const h of vida.historico) {
    let par: string[] = [];
    let fim: Mudanca | null = null;
    let textos = false;
    const fechar = (): void => {
      if (fim && par.length === 2) trocas.set(fim, [par[0]!, par[1]!]);
      par = [];
      fim = null;
      textos = false;
    };
    for (const m of h.mudancas ?? []) {
      if (m.r !== 'papel' || !m.c.startsWith('empresa')) continue;
      const id = m.c.slice(0, m.c.indexOf('.'));
      if (m.d !== undefined && (textos || (par.length === 2 && !par.includes(id)))) fechar();
      if (m.t !== undefined) textos = true;
      if (!par.includes(id)) par.push(id);
      fim = m;
    }
    fechar();
  }
  // O texto que cada mudança apagou ('' antes da primeira), para o que não é empresa.
  const antes = new Map<Mudanca, string>();
  const ultimo = new Map<string, string>();
  // De quem era cada empresa, lugar por lugar e entrada por entrada: a dona e a sócia que o livro escreveu até ali.
  type Donos = Record<string, string>;
  const donos = new Map<string, { i: number; t: Donos }[]>();
  const agora = new Map<string, Donos>();
  const partes = new Map<string, number>();
  // A empresa que já veio com a vida (a herança) não tem a dona escrita no livro: leva uma ficha ('?empresa3.dona'), que
  // anda com ela pelas trocas. A que chega ao fim se lê no estado de hoje; a que se perdeu no caminho fica sem resposta.
  for (const h of vida.historico) {
    for (const m of h.mudancas ?? []) if (m.d !== undefined && /^empresa\w*\.participacao$/.test(m.c)) partes.set(m.c.slice(0, m.c.indexOf('.')), (partes.get(m.c.slice(0, m.c.indexOf('.'))) ?? 0) - m.d);
  }
  for (const id in vida.entidades) if (vida.entidades[id]!.tipo === 'empresa') partes.set(id, (partes.get(id) ?? 0) + (vida.entidades[id]!.n['participacao'] ?? 0));
  const iniciais = new Map<string, Donos>();
  for (const [id, parte] of partes) if (Math.abs(parte) > 1e-6) iniciais.set(id, { dona: `?${id}.dona`, socia: `?${id}.socia` });
  for (const [id, t] of iniciais) agora.set(id, t);
  vida.historico.forEach((h, i) => {
    const mexidas = new Set<string>();
    let daTroca: [string, string, string][] = [];
    for (const m of h.mudancas ?? []) {
      const ponto = m.c.indexOf('.');
      const id = m.c.slice(0, ponto);
      const campo = m.c.slice(ponto + 1);
      if (!id.startsWith('empresa')) {
        if (m.t !== undefined) {
          antes.set(m, ultimo.get(m.c) ?? '');
          ultimo.set(m.c, m.t);
        }
        continue;
      }
      if (campo === 'participacao' && m.d !== undefined) partes.set(id, (partes.get(id) ?? 0) + m.d);
      if (m.t !== undefined && (campo === 'dona' || campo === 'socia')) {
        if (m.r === 'papel') daTroca.push([id, campo, m.t]);
        else agora.set(id, { ...agora.get(id), [campo]: m.t });
        mexidas.add(id);
      }
      const troca = trocas.get(m);
      if (!troca) continue;
      const [a, b] = troca;
      const [da, db] = [agora.get(a) ?? {}, agora.get(b) ?? {}];
      agora.set(a, db);
      agora.set(b, da);
      for (const [x, k, t] of daTroca) agora.set(x, { ...agora.get(x), [k]: t });
      daTroca = [];
      // O lugar que ficou vazio não tem dona: a próxima empresa que entrar nele começa do zero.
      for (const x of troca) {
        if (partes.has(x) && Math.abs(partes.get(x)!) < 1e-6) agora.set(x, {});
        mexidas.add(x);
      }
    }
    for (const id of mexidas) {
      const lista = donos.get(id) ?? [];
      lista.push({ i, t: agora.get(id) ?? {} });
      donos.set(id, lista);
    }
  });
  const fichas = new Map<string, string>();
  for (const [id, t] of agora) for (const k of ['dona', 'socia']) if (t[k]?.[0] === '?') fichas.set(t[k], vida.entidades[id]?.t[k] ?? '');
  const vazia = (id: string): Entidade => ({ id, tipo: 'empresa', nome: '', n: {}, t: {}, q: {} });
  const conta = (): number => {
    const v = patrimonioTotal(copia);
    return Number.isFinite(v) ? v : 0;
  };
  /** Põe em cada empresa a dona e a sócia que ela tinha logo depois da entrada `i`. */
  let semResposta = false;
  const acertarDonos = (i: number): void => {
    semResposta = false;
    for (const [id, lista] of donos) {
      const x = entidades[id];
      if (!x) continue;
      const t = lista.findLast((k) => k.i <= i)?.t ?? iniciais.get(id) ?? {};
      const ler = (k: string, sem: string): string => {
        const v = t[k];
        if (v?.[0] !== '?') return v ?? sem;
        if (!fichas.has(v) && (x.n['valor'] ?? 0) > 0) semResposta = true;
        return fichas.get(v) ?? sem;
      };
      x.t = { ...x.t, dona: ler('dona', id.startsWith('empresaR') ? 'mercado' : ''), socia: ler('socia', '') };
    }
  };
  /**
   * A empresa que fechou volta sem o número (o livro não o guarda). Se só ela está sem número e só um número é citado
   * como dona sem ninguém o ter, é o dela. Diz se ainda falta alguém: a dona citada que nenhuma empresa é.
   */
  const numerar = (): boolean => {
    const dePe = Object.values(entidades).filter((x) => x.tipo === 'empresa' && x.vivo !== false && ((x.n['valor'] ?? 0) > 0.5 || (x.n['participacao'] ?? 0) > 1e-6));
    const numeros = new Set(dePe.map((x) => x.registro));
    const orfaos = new Set<number>();
    for (const x of dePe) for (const ref of [x.t['dona'], x.t['socia']]) if (ref?.[0] === '#' && !numeros.has(Number(ref.slice(1)))) orfaos.add(Number(ref.slice(1)));
    if (orfaos.size === 0) return false;
    // Ninguém é dono de si mesmo: a que cita o número como dona não é a do número.
    const sem = dePe.filter((x) => x.registro === undefined && !x.id.startsWith('empresaR') && !orfaos.has(Number(x.t['dona']?.slice(1))));
    if (sem.length !== 1 || orfaos.size !== 1) return true;
    sem[0]!.registro = [...orfaos][0]!;
    return false;
  };
  let faltava = false;
  const saida = new Map<number, number>([[vida.ano, conta()]]);
  let ano = vida.ano;
  let mexeu = false;
  let valor = saida.get(ano)!;
  for (let i = vida.historico.length - 1; i >= 0; i--) {
    const h = vida.historico[i]!;
    if (h.ano < ano) {
      if (mexeu) {
        acertarDonos(i);
        faltava = numerar() || semResposta;
        valor = conta();
      }
      mexeu = false;
      while (h.ano < ano) {
        saida.set(--ano, valor);
        if (faltava) incompletos?.add(ano);
      }
    }
    const ms = h.mudancas;
    if (!ms) continue;
    for (let k = ms.length - 1; k >= 0; k--) {
      const m = ms[k]!;
      if (m.d === undefined && m.t === undefined) continue;
      const troca = trocas.get(m);
      if (troca) {
        const [a, b] = troca;
        const ea = (entidades[a] ??= vazia(a));
        const eb = (entidades[b] ??= vazia(b));
        entidades[a] = { ...eb, id: a, n: ea.n };
        entidades[b] = { ...ea, id: b, n: eb.n };
        mexeu = true;
      }
      // Os textos das empresas vêm de `acertarDonos`.
      if (m.t !== undefined && m.c.startsWith('empresa')) continue;
      const ponto = m.c.indexOf('.');
      const id = m.c.slice(0, ponto);
      const campo = m.c.slice(ponto + 1);
      let en = entidades[id];
      const voltou = !en || (en.vivo === false && en.tipo !== 'pessoa' && en.tipo !== 'animal');
      if (!en) {
        const tipo = TIPO_PELO_ID.find(([r]) => r.test(id))?.[1];
        // Uma pessoa que já saiu da vida não entra na conta do patrimônio: só o que tem valor volta.
        if (!tipo) continue;
        en = entidades[id] = { id, tipo, nome: '', n: {}, t: {}, q: {} };
      }
      if (voltou) {
        // O que saiu ou fechou depois deste ponto ainda estava de pé aqui, com os textos com que saiu (de quem era, quem
        // devia): os últimos que o livro escreveu. A concorrente sem dona escrita era do mercado, nunca de quem joga.
        en.vivo = true;
        for (const [c, t] of ultimo) if (c.startsWith(`${id}.`) && !en.t[c.slice(id.length + 1)]) en.t[c.slice(id.length + 1)] = t;
        if (/^empresaR/.test(id) && !en.t['dona']) en.t['dona'] = 'mercado';
      }
      if (m.d !== undefined) en.n[campo] = (en.n[campo] ?? 0) - m.d;
      else en.t[campo] = antes.get(m) ?? '';
      mexeu = true;
    }
    // Desfeita a fundação (ou a compra), o lugar está vazio: a empresa que esteve ali antes tinha outro número.
    for (const m of ms) {
      const id = m.c.slice(0, m.c.indexOf('.'));
      const x = m.c.endsWith('.participacao') && id.startsWith('empresa') ? entidades[id] : undefined;
      if (x && Math.abs(x.n['participacao'] ?? 0) < 1e-6 && Math.abs(x.n['valor'] ?? 0) < 1) entidades[id] = vazia(id);
    }
  }
  return saida;
}

const VALOR = /^(empresa[R\d]*|bem\d+|tit\d+)\.valor$/;
const DINHEIRO: ReadonlySet<string> = new Set(['eu.dinheiro', ...ATIVOS.map((a) => `eu.${a}`)]);

/** Quanto a entrada mexeu no indicador (no patrimônio, a troca de um bolso por outro se anula). */
function peso(h: Entrada, id: Indicador): number {
  const caminho = DEFS[id].caminho;
  let s = 0;
  for (const m of h.mudancas ?? []) {
    if (m.d === undefined) continue;
    if (caminho) {
      if (m.c === caminho) s += m.d;
    } else if (DINHEIRO.has(m.c) || VALOR.test(m.c)) s += m.d;
    else if (m.c === 'eu.divida' || /^bem\d+\.financiado$/.test(m.c)) s -= m.d;
  }
  return Math.abs(s);
}

/**
 * A entrada de cada ano que a curva aponta: a que mais mexeu no indicador. Sem nenhuma, na vida, a que mais pesou; no
 * país, a notícia do ano, e nunca uma história de quem joga (a festa de família não explica o PIB).
 */
function oQueAconteceu(vida: EstadoVida, id: Indicador): Map<number, { h: Entrada; pesou: boolean }> {
  const doPais = DEFS[id].caminho?.startsWith('pais.') ?? false;
  const melhor = new Map<number, { h: Entrada; pesou: boolean; nota: number }>();
  for (const h of vida.historico) {
    if (!h.texto || !(doPais ? visivel(h) : naLinhaDoTempo(h))) continue;
    const p = peso(h, id);
    if (doPais && p === 0 && h.tipo !== 'mundo') continue;
    // Primeiro quem mexeu no indicador; depois, o tamanho do acontecimento.
    const nota = (p > 0 ? 1e6 + Math.min(p, 9e5) + (p > 9e5 ? Math.log10(p) : 0) : 0) + Math.min(impacto(h), 900);
    const atual = melhor.get(h.ano);
    if (!atual || nota > atual.nota) melhor.set(h.ano, { h, pesou: p > 0, nota });
  }
  return melhor;
}

export function curva(vida: EstadoVida, id: Indicador): Curva {
  const def = DEFS[id];
  const incompletos = new Set<number>();
  const valores = def.caminho ? campoPorAno(vida, def.caminho) : patrimonioPorAno(vida, incompletos);
  const entradas = oQueAconteceu(vida, id);
  const pontos = anosDa(vida).map(({ ano, idade }): Ponto => ({ ano, idade, valor: valores.get(ano) ?? 0, entrada: entradas.get(ano)?.h ?? null, ...(entradas.get(ano)?.pesou === false ? { soDoAno: true as const } : {}), ...(incompletos.has(ano) ? { incompleto: true as const } : {}) }));
  return { id, nome: def.nome, unidade: def.unidade, cor: def.cor, pontos };
}

/** Os anos marcados no eixo, pela idade: no máximo quatro, para caberem lado a lado com a letra grande. */
export function marcasDeAno(pontos: readonly Ponto[]): Ponto[] {
  const n = pontos.length - 1;
  const passo = [1, 2, 5, 10, 20, 25, 50].find((p) => n / p < 4) ?? 50;
  return pontos.filter((p) => p.idade % passo === 0);
}

/** A escala do eixo vertical: o mínimo e o máximo com folga, nunca um intervalo vazio; pontos de 0 a 100 ficam em 0–100. */
export function escalaDe(c: Curva): { min: number; max: number } {
  if (c.unidade === 'pontos') return { min: 0, max: 100 };
  let min = Infinity;
  let max = -Infinity;
  for (const p of c.pontos) {
    if (p.valor < min) min = p.valor;
    if (p.valor > max) max = p.valor;
  }
  if (!Number.isFinite(min)) return { min: 0, max: 1 };
  // O zero entra sempre: a dívida de 70% não parece o dobro da de 60%, e o patrimônio negativo se vê abaixo da linha.
  min = Math.min(0, min);
  max = Math.max(0, max);
  if (max - min < 1e-9) max = min + 1;
  return { min, max };
}

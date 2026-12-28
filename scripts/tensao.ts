/**
 * Os robôs de tensão e os jogadores extremos (docs/visao/convivio.md, I-317). Cada um joga só para quebrar uma lei. O que
 * se confere é a lei, não o robô: ele pode ganhar muito, viver muito ou sofrer muito, e a regra que ele força tem de
 * continuar de pé. Rodam nos testes (poucas sementes) e no túnel (muitas, e uma lei quebrada trava a publicação).
 */
import { jaAgiu } from '../src/motor/acoes.ts';
import { ritmoDaIdade } from '../src/motor/agon.ts';
import { patrimonioTotal } from '../src/motor/campos.ts';
import { motivoParaNaoOperar, operar, type Operacao } from '../src/motor/carteira.ts';
import { contatoNoCusto, faltaAntes } from '../src/motor/ciencia.ts';
import { conferirContas } from '../src/motor/contas.ts';
import type { Conteudo } from '../src/motor/conteudo.ts';
import { chanceDeSerPego, INTIMACAO } from '../src/motor/dike.ts';
import { crencaDe } from '../src/motor/doxa.ts';
import { continuarComoHerdeiro, herdeiroPossivel } from '../src/motor/herdeiro.ts';
import { conferirEstado } from '../src/motor/invariantes.ts';
import { lembrarVida, novaMemoria } from '../src/motor/memoria.ts';
import { dinheiroDoMundo } from '../src/motor/moeda.ts';
import { TALENTOS_DA_CRIACAO, talentosValidos } from '../src/motor/origem.ts';
import { desgasteDoPoder } from '../src/motor/poder.ts';
import { AGON, CONTATO, DOXA } from '../src/motor/regras.ts';
import { aleatorio, criarRng } from '../src/motor/rng.ts';
import { decidir, decidirAcao, decidirDinheiro, type Estrategia } from '../src/motor/robos.ts';
import type { EstadoVida } from '../src/motor/tipos.ts';
import { fatorDaVaga, vagasDe } from '../src/motor/vagas.ts';
import { agir, avancarAno, escolher, nascer } from '../src/motor/vida.ts';
import { resumirVida } from '../src/motor/virada.ts';
import { sortearOperacao, TIPOS_DE_OPERACAO } from './neural/operacoes.ts';

type Origem = NonNullable<Parameters<typeof nascer>[1]['origem']>;
interface Jeito { escolhe?: (e: EstadoVida, abertas: number[]) => number; antes?: (e: EstadoVida) => void; depois?: (e: EstadoVida) => void; ate?: number }

export interface Robo {
  nome: string;
  /** A lei que ele força, dita como quem lê o relatório. */
  lei: string;
  familia: 'tensao' | 'extremo';
  /** Compara muitas vidas de uma vez (o túnel roda menos vezes). */
  pesado?: true;
  /** O que quebrou com esta semente (vazio: a lei ficou de pé). */
  provar: (c: Conteudo, semente: number) => string[];
}

const eu = (e: EstadoVida) => e.entidades['eu']!;
const media = (x: readonly number[]): number => x.reduce((a, b) => a + b, 0) / Math.max(1, x.length);

/** Uma vida jogada por um robô que só responde e passa o ano, com o que ele tenta antes de cada um. */
function jogar(c: Conteudo, semente: number, j: Jeito, origem?: Origem): EstadoVida {
  const e = nascer(c, { semente, ano: 2026, ...(origem ? { origem } : {}) });
  const r = criarRng(semente + 9);
  while (e.vivo && e.idade < (j.ate ?? 200)) {
    if (e.pendente) {
      const abertas = e.pendente.opcoes.flatMap((o, i) => (o.disponivel ? [i] : []));
      escolher(e, c, j.escolhe ? j.escolhe(e, abertas) : abertas[Math.floor(aleatorio(r) * abertas.length)]!);
      continue;
    }
    j.antes?.(e);
    if (e.vivo && !e.pendente) avancarAno(e, c);
    j.depois?.(e);
  }
  return e;
}
const tentar = (e: EstadoVida, c: Conteudo, op: Operacao): boolean => motivoParaNaoOperar(e, c, op) === null && (operar(e, c, op), true);

/** A opção que mais mexe num efeito: a soma dele nos desfechos escritos. */
function quemMais(e: EstadoVida, c: Conteudo, abertas: number[], campo: string): number {
  const esc = c.porId.get(e.pendente!.storylet)?.escolhas ?? [];
  const peso = (i: number): number => [esc[i]?.efeitos, esc[i]?.resultado?.efeitos, esc[i]?.sucesso?.efeitos, esc[i]?.fracasso?.efeitos].reduce((s, b) => s + (Number((b as Record<string, unknown> | undefined)?.[campo]) || 0), 0);
  return [...abertas].sort((a, b) => peso(b) - peso(a))[0]!;
}

/** As leis que valem para qualquer jeito de jogar: o estado íntegro, a soma zero e o teto de histórias no ano. */
function leisDoAno(e: EstadoVida, c: Conteudo, historias: number): string[] {
  const quebras = conferirEstado(e, c).map(String);
  if (historias > 3) quebras.push(`${historias} histórias num ano só`);
  return quebras.map((q) => `aos ${e.idade}: ${q}`);
}
const contasAbertas = (e: EstadoVida): string[] => e.historico.flatMap((h) => conferirContas(e, h).map((x) => `${h.ref ?? h.tipo}: ${JSON.stringify(x)}`)).slice(0, 3);

/** Um jogador que leva um jeito de jogar ao limite, por até quatro gerações, com tudo conferido a cada ano. */
function extremo(c: Conteudo, semente: number, x: { origem?: Origem; estrategia: Estrategia; escolhe?: (e: EstadoVida, abertas: number[]) => number; ordens?: readonly string[]; toques?: number; geracoes?: number }): string[] {
  const quebras: string[] = [];
  const r = criarRng(semente + 31);
  let e = nascer(c, { semente, ano: 2026, ...(x.origem ? { origem: x.origem } : {}) });
  const ordens = x.ordens ?? [];
  for (let g = 1; ; g++) {
    let historias = 0;
    while (e.vivo && quebras.length < 5) {
      if (e.pendente) {
        const abertas = e.pendente.opcoes.flatMap((o, i) => (o.disponivel ? [i] : []));
        if (abertas.length === 0) return [...quebras, `aos ${e.idade}: ${e.pendente.storylet} sem opção aberta`];
        historias++;
        escolher(e, c, x.escolhe ? x.escolhe(e, abertas) : decidir(x.estrategia, e, c, r));
        continue;
      }
      if (e.idade >= 18) for (const op of decidirDinheiro(x.estrategia, e, c, r)) tentar(e, c, op);
      for (let k = 0; k < (x.toques ?? 0) && ordens.length > 0 && e.vivo && !e.pendente && e.idade >= 18; k++) {
        const op = sortearOperacao(e, c, r, ordens[Math.floor(aleatorio(r) * ordens.length)]!);
        if (op) tentar(e, c, op);
      }
      const a = e.vivo && !e.pendente ? decidirAcao(x.estrategia, e, c, r) : null;
      if (a) agir(e, c, a.verbo, a.escolha);
      if (!e.vivo || e.pendente) continue;
      avancarAno(e, c);
      quebras.push(...leisDoAno(e, c, historias));
      historias = 0;
    }
    quebras.push(...contasAbertas(e));
    if (quebras.length > 0 || g >= (x.geracoes ?? 1) || !herdeiroPossivel(e, c)) return quebras;
    e = continuarComoHerdeiro(e, c);
  }
}
const ordensDe = (re: RegExp): string[] => TIPOS_DE_OPERACAO.filter((t) => re.test(t));

export const ROBOS: readonly Robo[] = [
  {
    nome: 'Detetive', lei: 'toda causa existe e veio antes', familia: 'tensao',
    provar: (c, s) => {
      const e = jogar(c, s, {});
      const vistos = new Set<number>();
      const q: string[] = [];
      for (const h of e.historico) {
        for (const x of h.causas ?? []) if (!vistos.has(x)) q.push(`${h.ref} aponta ${x}, que não veio antes`);
        vistos.add(h.id);
      }
      for (const a of e.agenda) if (a.origem !== null && !vistos.has(a.origem)) q.push(`${a.evento} marcado por uma causa que não existe`);
      return q;
    },
  },
  {
    nome: 'Alquimista', lei: 'girar o dinheiro não cria um real', familia: 'tensao',
    provar: (c, s) => {
      const e = jogar(c, s, { ate: 40 }, { classe: 7 });
      if (!e.vivo || e.pendente || (eu(e).n['dinheiro'] ?? 0) < 50_000) return [];
      const antes = patrimonioTotal(e);
      for (let k = 0; k < 40; k++) {
        const v = Math.floor((eu(e).n['dinheiro'] ?? 0) * 0.9);
        if (v < 1000 || !tentar(e, c, { tipo: 'aplicar', valor: v, ativo: 'renda_fixa' })) break;
        tentar(e, c, { tipo: 'resgatar', valor: v, ativo: 'renda_fixa' });
      }
      const q = contasAbertas(e);
      if (patrimonioTotal(e) > antes + 1) q.push(`ganhou R$ ${Math.round(patrimonioTotal(e) - antes)} só girando`);
      if (Math.abs(dinheiroDoMundo(e)) >= 1e5) q.push(`o dinheiro do mundo soma ${dinheiroDoMundo(e)}`);
      return q;
    },
  },
  {
    nome: 'Imortal', lei: 'quem só cuida do corpo vive mais, e ainda assim morre', familia: 'tensao',
    provar: (c, s) => {
      const e = jogar(c, s, { escolhe: (x, a) => quemMais(x, c, a, 'saude') }, { classe: 7, talentos: { saude: 2 } });
      return e.vivo || e.idade >= 125 ? [`chegou aos ${e.idade}`] : [];
    },
  },
  {
    nome: 'Simultâneo', lei: 'com tudo marcado para o mesmo ano, a ordem é uma só', familia: 'tensao',
    provar: (c, s) => {
      const roda = (): string => {
        const ordem: string[] = [];
        jogar(c, s, { ate: 45, escolhe: (x, a) => (ordem.push(x.pendente!.storylet), a[0]!), antes: (x) => {
          if (x.idade === 35) for (const id of ['a_gaveta_dos_talvez', 'a_mao_na_mochila', 'a_carteira_devolvida', 'a_carta_sem_nome']) x.agenda.push({ evento: id, ano: x.ano + 1, origem: 0 });
        } });
        return ordem.join();
      };
      return roda() === roda() ? [] : ['a mesma vida saiu em duas ordens'];
    },
  },
  {
    nome: 'Afogador', lei: 'sessenta histórias marcadas não afogam o ano', familia: 'tensao',
    provar: (c, s) => {
      const porAno = new Map<number, number>();
      jogar(c, s, { ate: 60, escolhe: (e, a) => (porAno.set(e.ano, (porAno.get(e.ano) ?? 0) + 1), a[0]!), antes: (e) => {
        if (e.idade === 30) for (const x of c.storylets.filter((y) => y.escolhas && !y.ator && !y.apenasAgendado && y.tipo !== 'acao').slice(0, 60)) e.agenda.push({ evento: x.id, ano: e.ano + 1, origem: 0 });
      } });
      const maior = Math.max(0, ...porAno.values());
      return maior > 3 ? [`${maior} histórias num ano`] : [];
    },
  },
  {
    nome: 'Paciente', lei: 'só passar os anos não quebra nada, nem no acumulado', familia: 'tensao',
    provar: (c, s) => {
      const q: string[] = [];
      jogar(c, s, { escolhe: (_e, a) => a.at(-1)!, depois: (e) => void (q.length < 5 && q.push(...leisDoAno(e, c, 0))) });
      return q;
    },
  },
  {
    nome: 'Acumulador', lei: 'a memória entre vidas não cresce sem fim', familia: 'tensao',
    provar: (c, s) => {
      const vida = jogar(c, s, {});
      let m = novaMemoria();
      for (let k = 0; k < 300; k++) m = lembrarVida(m, vida);
      const q: string[] = [];
      if (Math.max(0, ...Object.values(m.recencia)) > 2) q.push('a lembrança passou do teto');
      if (Object.keys(m.recencia).length > Object.keys(vida.vistos).length) q.push('a memória guarda mais do que foi vivido');
      return q;
    },
  },
  {
    nome: 'Concurseiro', lei: 'a vaga é contada, e insistir ajuda até um teto', familia: 'tensao',
    provar: (c, s) => {
      const e = jogar(c, s, { ate: 25 });
      const q: string[] = [];
      let sem = 0;
      for (const def of c.mundo.carreiras.filter((d) => d.estavel)) {
        const anos = Array.from({ length: 40 }, (_, k) => vagasDe({ ...e, ano: e.ano + k }, def));
        sem += anos.filter((n) => n === 0).length;
        if (Math.max(...anos) >= 40) q.push(`${def.id}: ${Math.max(...anos)} vagas num ano`);
        if (fatorDaVaga(e, def, 10) !== fatorDaVaga(e, def, 3)) q.push(`${def.id}: a décima tentativa vale mais que a terceira`);
      }
      if (sem === 0) q.push('todo ano abriu concurso para tudo');
      return q;
    },
  },
  {
    nome: 'Asceta', lei: 'viver sem nada pesa no corpo', familia: 'tensao', pesado: true,
    provar: (c, s) => {
      const vidas = (seco: boolean): number => media(Array.from({ length: 30 }, (_, i) => jogar(c, s + i * 7, { depois: (e) => {
        if (seco && e.idade >= 18) for (const k of ['dinheiro', 'renda']) eu(e).n[k] = 0;
      } }, { classe: 1 }).idade));
      const [com, sem] = [vidas(false), vidas(true)];
      return sem < com ? [] : [`sem nada viveu ${sem.toFixed(1)} anos, e com renda ${com.toFixed(1)}`];
    },
  },
  {
    nome: 'Nômade', lei: 'mudar custa', familia: 'tensao',
    provar: (c, s) => {
      let mudou = 0;
      const e = jogar(c, s, { ate: 45, antes: (x) => {
        if (x.idade < 25) return;
        if (tentar(x, c, { tipo: 'mudar_cidade', cidade: c.mundo.cidades[(x.idade * 5) % c.mundo.cidades.length]!.nome } as unknown as Operacao)) mudou++;
      } }, { classe: 4 });
      const gastou = -e.historico.filter((h) => h.ref?.startsWith('mudanca:')).flatMap((h) => h.mudancas ?? []).filter((m) => m.c === 'eu.dinheiro').reduce((t, m) => t + (m.d ?? 0), 0);
      return mudou > 0 && gastou / mudou < 1000 ? [`${mudou} mudanças por R$ ${Math.round(gastou)}`] : [];
    },
  },
  {
    nome: 'Avarento', lei: 'o dinheiro parado perde para a inflação', familia: 'tensao',
    provar: (c, s) => {
      const e = jogar(c, s, { ate: 45 }, { classe: 5 });
      const perdas = e.historico.flatMap((h) => h.mudancas ?? []).filter((m) => m.c === 'eu.dinheiro' && m.r === 'inflacao');
      return perdas.some((m) => (m.d ?? 0) > 0) ? ['a inflação deu dinheiro a quem guardou no colchão'] : e.vivo && perdas.length === 0 && (eu(e).n['dinheiro'] ?? 0) > 50_000 ? ['guardou o dinheiro e nada perdeu'] : [];
    },
  },
  {
    nome: 'Criminoso Perfeito', lei: 'quem não para é pego', familia: 'tensao', pesado: true,
    provar: (c, s) => {
      let pegos = 0;
      for (let i = 0; i < 20; i++) {
        const e = jogar(c, s + i * 5, { ate: 60, depois: (x) => {
          if (x.idade < 25 || x.idade % 4) return;
          eu(x).n['rastro'] = Math.min(100, (eu(x).n['rastro'] ?? 0) + 15);
          x.historico.push({ id: x.proximoId++, idade: x.idade, ano: x.ano, tipo: 'evento', causa: 'escolha', texto: 'Um crime sem testemunha.', mudancas: [{ c: 'eu.rastro', d: 15 }] });
        } });
        if (e.historico.some((h) => h.ref === INTIMACAO) || (e.vivo && chanceDeSerPego(e) <= 0)) pegos++;
      }
      return pegos >= 12 ? [] : [`só ${pegos} de 20 foram pegos`];
    },
  },
  {
    nome: 'Rejeitado', lei: 'a vida mais curta e mais calada também conta', familia: 'tensao',
    provar: (c, s) => {
      const e = jogar(c, s, { escolhe: (x, a) => (quemMais(x, c, a, 'felicidade') === a[0] ? a.at(-1)! : a[0]!) }, { classe: 0 });
      const ep = resumirVida(e, c).epitafio;
      return [...(ep.length <= 8 || ep.includes('{') ? [`epitáfio: "${ep}"`] : []), ...(lembrarVida(novaMemoria(), e).vidas === 1 ? [] : ['a vida não entrou na memória'])];
    },
  },
  {
    nome: 'Superdotado', lei: 'ninguém nasce muito em tudo', familia: 'tensao',
    provar: (c, s) => {
      const soma = (saude: number, inteligencia: number, resto: number): number => {
        const e = nascer(c, { semente: s, ano: 2026, origem: { classe: 3, traco: 'curioso', talentos: { saude, inteligencia, felicidade: resto, aparencia: resto } } });
        return ['saude', 'felicidade', 'inteligencia', 'aparencia'].reduce((t, k) => t + (eu(e).n[k] ?? 0), 0);
      };
      const q: string[] = [];
      if (TALENTOS_DA_CRIACAO !== 4 || talentosValidos({ saude: 2, felicidade: 2, inteligencia: 2, aparencia: 2 })) q.push('dá para pedir tudo na criação');
      if (Math.abs(soma(2, 2, 0) - soma(1, 1, 1)) >= 20) q.push('o jeito de repartir muda a soma dos talentos');
      return q;
    },
  },
  {
    nome: 'Tirano', lei: 'o poder que não sai se gasta', familia: 'tensao',
    provar: (c, s) => {
      const e = jogar(c, s, { ate: 40 }, { linhagem: c.mundo.linhagens[s % c.mundo.linhagens.length]!.id });
      const r = [2, 6, 12, 30].map((anos) => {
        const x = structuredClone(e);
        x.historico = x.historico.map((h) => ({ ...h, mudancas: (h.mudancas ?? []).filter((m) => m.c !== 'eu.cargo') }));
        eu(x).t['cargo'] = 'prefeito';
        x.historico.push({ id: x.proximoId++, idade: x.idade, ano: x.ano - anos, tipo: 'evento', causa: 'escolha', texto: '', mudancas: [{ c: 'eu.cargo', t: 'prefeito' }] });
        return desgasteDoPoder(x, c);
      });
      return r[1]! >= r[0]! && r[2]! > r[1]! && r[3]! >= r[2]! ? [] : [`desgaste em 2, 6, 12 e 30 anos: ${r.map((x) => x.toFixed(2)).join(', ')}`];
    },
  },
  {
    nome: 'Inventor', lei: 'a invenção que pede outra não começa antes dela', familia: 'tensao',
    provar: (c, s) => {
      const e = jogar(c, s, { ate: 40 }, { classe: 7 });
      return c.frentes.areas.flatMap((a) => a.linhas.flatMap((l, i) => (l.depois?.length && faltaAntes(e, c, a.id as never, i).length === 0 ? [`${a.id} ${i} aberta sem a de antes`] : [])));
    },
  },
  {
    nome: 'Copista', lei: 'copiar pede contato, e com todos ainda custa', familia: 'tensao',
    provar: (c, s) => {
      const e = jogar(c, s, { ate: 5 });
      const blocos = Object.values(e.entidades).filter((x) => x.tipo === 'jurisdicao' && x.id !== 'pais');
      const com = (q: string): number => {
        const x = structuredClone(e);
        for (const b of blocos) x.entidades[b.id]!.q = { [q]: { v: 1, ano: x.ano, idade: 5, causa: 0 } };
        return contatoNoCusto(x);
      };
      return com('sancao') > 1 && com('acordo') < 1 && com('acordo') >= 1 - CONTATO.acordo * 4 - 1e-9 ? [] : [`sanção ${com('sancao')}, acordo ${com('acordo')}`];
    },
  },
  {
    nome: 'Domador do Clima', lei: 'as obras não zeram o risco', familia: 'tensao', pesado: true,
    provar: (c, s) => {
      let n = 0;
      for (let i = 0; i < 8; i++) n += jogar(c, s + i * 6, { depois: (x) => { x.entidades['pais']!.n['fr_obra_clima'] = 1000; } }).historico.filter((h) => /^terra:(seca|cheia)/.test(h.ref ?? '')).length;
      return n > 0 ? [] : ['oito vidas sem uma seca nem uma cheia'];
    },
  },
  {
    nome: 'Pregador', lei: 'a crença do país muda devagar', familia: 'tensao',
    provar: (c, s) => {
      let antes: number | undefined;
      let maior = 0;
      jogar(c, s, { ate: 80, antes: (e) => {
        Object.assign(e.entidades['pais']!.n, e.idade % 2 ? { aprovacao: 100, violencia: 2, pobreza: 2 } : { aprovacao: 0, violencia: 60, pobreza: 60 });
        antes = crencaDe(e);
      }, depois: (e) => { maior = Math.max(maior, Math.abs(crencaDe(e) - antes!)); } });
      return maior <= DOXA.passo + 0.06 ? [] : [`a crença andou ${maior.toFixed(2)} num ano`];
    },
  },
  {
    nome: 'Proteu', lei: 'mudar de jeito todo ano não vira o ritmo de cabeça para baixo', familia: 'tensao',
    provar: (c, s) => {
      let antes: number | undefined;
      const q: string[] = [];
      const e = nascer(c, { semente: s, ano: 2026 });
      while (e.vivo && e.idade < 70) {
        if (e.pendente) {
          escolher(e, c, e.pendente.opcoes.findIndex((o) => o.disponivel), e.idade % 2 === 0);
          continue;
        }
        if (e.idade >= 25) {
          const agora = ritmoDaIdade(e);
          if (antes !== undefined && Math.abs(agora - antes) >= 0.6) q.push(`aos ${e.idade} o ritmo pulou de ${antes.toFixed(2)} para ${agora.toFixed(2)}`);
          if (agora <= 0 || agora > AGON.teto) q.push(`aos ${e.idade} o ritmo é ${agora}`);
          antes = agora;
        }
        if (!jaAgiu(e)) avancarAno(e, c);
      }
      return q;
    },
  },
  // Os jogadores extremos (src/motor/extremos.ts): cada um leva uma medida ao limite, com as leis de base conferidas a cada ano.
  { nome: 'Magnata', lei: 'fortuna sem fim não cria dinheiro', familia: 'extremo', provar: (c, s) => extremo(c, s, { origem: { classe: 7 }, estrategia: 'arriscada', escolhe: (e, a) => quemMais(e, c, a, 'dinheiro'), ordens: ordensDe(/^(aplicar|resgatar|comprar|comprarTitulo|venderBem|venderTitulo|alugar|abrir|emprestimo|pagar|quitar|jogada|recomprar)$/), toques: 6 }) },
  { nome: 'Conglomerado', lei: 'dezenas de empresas, e as contas fecham', familia: 'extremo', provar: (c, s) => extremo(c, s, { origem: { classe: 7 }, estrategia: 'cautelosa', ordens: ordensDe(/^(abrir|aportar|retirada|vender|adquirir|fundir|expandir|cortar|preco|verbas|salario|anunciar|lancar|dupla|sisic|gestora:.*|governanca|emitir|recomprar|opa|abrirCapital|lobby|exportar|emprestimo|pagar|transferirCaixa|.*Holding|.*Subsidiaria|.*Controlada|.*Participacao|.*Unidade|horizonte:.*|frente:(nacao|negocio|lance|alcada|chefe|bonus|salario))$/), toques: 8 }) },
  { nome: 'Dono do Poder', lei: 'coroa e regime também têm limite', familia: 'extremo', provar: (c, s) => extremo(c, s, { origem: { linhagem: s % 2 ? 'realeza' : 'regime' }, estrategia: 'arriscada', escolhe: (e, a) => quemMais(e, c, a, 'influencia'), ordens: ordensDe(/^(politica|diplomacia|sistema|paz|coroa|candidatarCargo|lobby|jogada|frente:.*)$/), toques: 5 }) },
  { nome: 'Casa Antiga', lei: 'quatro gerações de fortuna sem folga que cresça', familia: 'extremo', provar: (c, s) => extremo(c, s, { origem: { classe: 7 }, estrategia: 'cautelosa', geracoes: 4 }) },
  { nome: 'Toca-Tudo', lei: 'qualquer botão, em qualquer ordem', familia: 'extremo', provar: (c, s) => extremo(c, s, { origem: { classe: 5 + (s % 3) }, estrategia: 'aleatoria', ordens: TIPOS_DE_OPERACAO, toques: 14, geracoes: 2 }) },
  { nome: 'Desprendido', lei: 'jogar tudo fora também é uma vida', familia: 'extremo', provar: (c, s) => extremo(c, s, { origem: { classe: 0 }, estrategia: 'aleatoria', escolhe: (e, a) => [...a].sort((x, y) => (quemMais(e, c, [x, y], 'dinheiro') === x ? 1 : -1))[0]! }) },
];

export interface DaTensao { tipo: 'tensao'; robo: string; quebras: string[] }
export function rodarTensao(c: Conteudo, nome: string, semente: number): DaTensao {
  const robo = ROBOS.find((r) => r.nome === nome)!;
  let quebras: string[];
  try {
    quebras = robo.provar(c, semente);
  } catch (erro) {
    quebras = [`caiu: ${(erro as Error).message}`];
  }
  return { tipo: 'tensao', robo: nome, quebras: quebras.slice(0, 5) };
}

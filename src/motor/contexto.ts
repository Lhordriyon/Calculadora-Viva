/**
 * O contexto do texto: resolve {variáveis} lendo o estado. Aceita caminhos
 * ({mae.ocupacao}, {ator.quem}, {lugar.nome}), nomes de personagens ({mae},
 * {ator}), valores do storylet ({preco}) e trechos escolhidos pelo estado.
 */
import { caculaDe, defCampo, entidadeDe, ler, patrimonioTotal, separar } from './campos.ts';
import { atende } from './condicoes.ts';
import { CACULA, NOS } from './constantes.ts';
import type { Storylet } from './esquema.ts';
import { formatarDinheiro, renderizar, type ContextoTexto } from './texto.ts';
import type { EstadoVida, Genero } from './tipos.ts';

export interface OpcoesContexto {
  ator?: string | undefined;
  /** Valores em reais (do storylet ou calculados na hora, como {transferido}). */
  valores?: Record<string, number> | undefined;
  /** Textos prontos ({como}, {doenca}). */
  textos?: Record<string, string> | undefined;
  /** Trechos do storylet, escolhidos pelo estado na hora de renderizar. */
  trechos?: Storylet['trechos'];
  /** Quem o storylet acabou de criar, pelo papel ({filho} é o filho que nasceu agora, mesmo que seja `filho2`). */
  apelidos?: Record<string, string> | undefined;
}

function formatar(ent: string, campo: string, v: number | string | boolean | undefined): string | undefined {
  if (v === undefined) return undefined;
  if (typeof v === 'string') return v;
  if (typeof v === 'boolean') return v ? 'sim' : 'não';
  const def = defCampo(ent, campo);
  if (def?.centavos) return `R$ ${v.toFixed(2).replace('.', ',')}`;
  if (def?.reais) return formatarDinheiro(v);
  if (def?.casas !== undefined) return v.toFixed(def.casas).replace('.', ',');
  if (def?.milhoes) return `${Math.round(v / 1e6)} milhões`;
  if (def?.milhar) return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return String(Math.round(v));
}

/**
 * O trecho de cada nome escolhido agora, antes de os efeitos da cena mexerem no estado: quem começa a guardar para a
 * aposentadoria lê que começou (a marca que a cena dá já dizia que ele tinha voltado ao plano), e quem leva o remorso ao
 * cemitério lê o pedido de desculpas que o tira.
 */
export function fixarTrechos(e: EstadoVida, trechos: Storylet['trechos'], ator: string | undefined): Storylet['trechos'] {
  if (!trechos) return undefined;
  return Object.fromEntries(Object.entries(trechos).map(([nome, lista]) => [nome, [lista.find((t) => atende(t.se, e, ator)) ?? lista[lista.length - 1]!]]));
}

export function contexto(e: EstadoVida, op: OpcoesContexto = {}): ContextoTexto {
  const eu = e.entidades['eu']!;
  const quem = (ent: string): string => op.apelidos?.[ent] ?? (ent === CACULA ? caculaDe(e) : entidadeDe(ent, op.ator));
  const ctx: ContextoTexto = {
    rng: e.rng,
    genero: eu.genero ?? 'm',
    // A empresa sem gênero (de antes do grupo) é "a" empresa.
    generoDe: (papel) => {
      // {nos:os dois|as duas}: quem joga e a outra pessoa da cena (sem ator, o par). No plural, o feminino é só de duas mulheres.
      if (papel === NOS) return eu.genero === 'f' && e.entidades[quem(op.ator ?? 'amor')]?.genero === 'f' ? 'f' : 'm';
      const en = e.entidades[quem(papel)];
      return (en?.genero ?? (en?.tipo === 'empresa' ? 'f' : undefined)) as Genero | undefined;
    },
    variavel: (nome) => {
      switch (nome) {
        case 'nome':
          return eu.nome;
        case 'sobrenome':
          return e.sobrenome;
        case 'nomeCompleto':
          return `${eu.nome} ${e.sobrenome}`;
        case 'cidade':
          return e.entidades['lugar']?.nome;
        case 'nacao_de_la':
          return e.entidades['lugar']?.t['uf'] ?? '';
        case 'cidade_natal':
          return eu.t['cidade_natal'] || e.entidades['lugar']?.nome;
        case 'uf':
          return e.entidades['lugar']?.t['uf'];
        case 'idade':
          return String(e.idade);
        case 'ano':
          return String(e.ano);
        case 'dinheiro':
          return formatarDinheiro(eu.n['dinheiro'] ?? 0);
        case 'patrimonio':
          return formatarDinheiro(patrimonioTotal(e));
        case 'salario':
          return formatarDinheiro((eu.n['renda'] ?? 0) / 12);
        case 'divida':
          return formatarDinheiro(eu.n['divida'] ?? 0);
        case 'prejuizo':
          return formatarDinheiro(Math.max(0, -(e.entidades['empresa']?.n['lucro'] ?? 0)));
      }
      const valor = op.valores?.[nome];
      if (valor !== undefined) return formatarDinheiro(valor);
      const texto = op.textos?.[nome];
      if (texto !== undefined) return texto;
      const opcoes = op.trechos?.[nome];
      if (opcoes) {
        const escolhido = opcoes.find((t) => atende(t.se, e, op.ator)) ?? opcoes[opcoes.length - 1]!;
        return renderizar(escolhido.texto, ctx);
      }
      if (nome.includes('.')) {
        const { ent, campo } = separar(nome);
        const id = quem(ent);
        return formatar(id, campo, ler(e, id, campo));
      }
      return e.entidades[quem(nome)]?.nome;
    },
  };
  return ctx;
}

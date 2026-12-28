/**
 * A árvore da família: quem é filho de quem, tirado do que a vida já registrou. O sobrinho não é inventado na hora da
 * herança: ele nasceu num ano, de um irmão certo, e o nome dele sai do número desse irmão. É a mesma pessoa na folha
 * Família e no testamento. Puro: não gasta sorteio nem guarda campo novo no save.
 */
import type { Conteudo } from './conteudo.ts';
import { IRMAOS } from './constantes.ts';
import { lembrancaDosAvos } from './netos.ts';
import { aleatorio, criarRng, inteiro, misturar, sortear } from './rng.ts';
import type { Entidade, EstadoVida, Genero } from './tipos.ts';

export interface Sobrinho {
  /** O irmão que é pai ou mãe dele. */
  de: string;
  nome: string;
  genero: Genero;
  nascimento: number;
}

/** O ano de cada filho de um irmão: os que a vida viu nascer e, antes deles, os que o irmão já tinha. */
function anosDosFilhos(e: EstadoVida, irmao: Entidade): number[] {
  const total = irmao.n['filhos'] ?? 0;
  const vistos: number[] = [];
  for (const h of e.historico) for (const m of h.mudancas ?? []) if (m.c === `${irmao.id}.filhos` && (m.d ?? 0) > 0) vistos.push(h.ano);
  const daVida = vistos.slice(-total);
  const antes: number[] = [];
  const primeiro = lembrancaDosAvos(irmao)?.nascimento ?? irmao.q['pai_mae']?.ano;
  const rng = criarRng(misturar(e.semente, irmao.pessoa ?? 0, 7019));
  for (let i = daVida.length; i < total; i++) {
    const adulto = (irmao.nascimento ?? e.ano) + inteiro(rng, 22, 34);
    antes.push(Math.min(e.ano, i === daVida.length && primeiro !== undefined ? primeiro : adulto + i * 2));
  }
  return [...antes, ...daVida].sort((a, b) => a - b);
}

/** Os sobrinhos, do mais velho ao mais novo. */
export function sobrinhosDe(e: EstadoVida, c: Conteudo): Sobrinho[] {
  const saida: Sobrinho[] = [];
  const usados = new Set<string>([e.entidades['eu']?.nome ?? '']);
  for (const id of IRMAOS) if (e.entidades[id]) usados.add(e.entidades[id]!.nome);
  for (const id of IRMAOS) {
    const irmao = e.entidades[id];
    if (!irmao || (irmao.n['filhos'] ?? 0) < 1) continue;
    anosDosFilhos(e, irmao).forEach((nascimento, i) => {
      const rng = criarRng(misturar(e.semente, irmao.pessoa ?? 0, 7043, i));
      const genero: Genero = aleatorio(rng) < 0.5 ? 'f' : 'm';
      let nome = sortear(rng, c.mundo.nomes[genero]);
      for (let k = 0; k < 30 && usados.has(nome); k++) nome = sortear(rng, c.mundo.nomes[genero]);
      usados.add(nome);
      saida.push({ de: id, nome, genero, nascimento });
    });
  }
  return saida.sort((a, b) => a.nascimento - b.nascimento);
}

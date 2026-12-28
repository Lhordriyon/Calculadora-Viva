/**
 * O retorno da Psyche e as lacunas da Mnemósine. Em algumas histórias, alguém ajuda quem joga e vai embora sem nome. A
 * lacuna fica guardada (`e.lacunas`): o que a pessoa nunca soube. Quando a história da família acaba, quem joga pode
 * nascer antes daquele dia, noutra família, e um dia estar ali. O laço é fechado: a cena de volta oferece jeitos
 * diferentes de fazer o que já tinha sido feito, e nenhum muda o que a outra pessoa viveu.
 */
import type { Conteudo } from './conteudo.ts';
import { RETORNO } from './regras.ts';
import { misturar } from './rng.ts';
import type { EstadoVida, Retorno } from './tipos.ts';
import { nascer } from './vida.ts';

/** As vidas que a porta aberta oferece: até três, das lacunas mais novas às mais antigas, uma por pessoa e cena. */
export function vidasDeRetorno(e: EstadoVida, c: Conteudo): Retorno[] {
  if (e.vivo) return [];
  const comeco = e.dinastia?.antepassados[0]?.anoNascimento ?? e.anoNascimento;
  const saida: Retorno[] = [];
  for (const l of [...(e.lacunas ?? [])].reverse()) {
    const s = c.porId.get(l.cena);
    if (!s?.lacuna || !c.mundo.cidades.some((x) => x.nome === l.cidade)) continue;
    const idade = RETORNO.idade[0] + (misturar(e.semente, l.ano) % (RETORNO.idade[1] - RETORNO.idade[0] + 1));
    const nasce = Math.max(comeco, l.ano - idade);
    if (l.ano - nasce < RETORNO.idade[0]) continue;
    saida.push({ ...l, nasce, volta: s.lacuna.volta, feito: s.lacuna.feito });
    if (saida.length >= RETORNO.oferece) break;
  }
  return saida;
}

/** A vida nova, com o encontro marcado: ele só acontece se ela chegar até lá. */
export function nascerDeRetorno(c: Conteudo, semente: number, r: Retorno): EstadoVida {
  const e = nascer(c, { semente, ano: r.nasce, origem: { cidade: r.cidade } });
  e.retorno = r;
  e.agenda.push({ evento: r.volta, ano: r.ano, origem: 0 });
  return e;
}


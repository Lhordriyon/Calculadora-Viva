/**
 * O retorno da Psyche e as lacunas da Mnemósine. Em algumas histórias, alguém ajuda quem joga e vai embora sem nome. A
 * lacuna fica guardada (`e.lacunas`): o que a pessoa nunca soube. Quando a história da família acaba, quem joga pode
 * nascer antes daquele dia, noutra família, e um dia estar ali. O laço é fechado: a cena de volta oferece jeitos
 * diferentes de fazer o que já tinha sido feito, e nenhum muda o que a outra pessoa viveu.
 */
import type { Conteudo } from './conteudo.ts';
import { faseDe } from './pais.ts';
import { RETORNO } from './regras.ts';
import { misturar } from './rng.ts';
import type { EstadoVida, Retorno } from './tipos.ts';
import { nascer } from './vida.ts';

/**
 * O país que esta vida viveu, ano a ano, lido do livro de trás para a frente: o crescimento, a inflação, a fase e quem
 * ganhou cada eleição. Os anos em que quem joga governava ficam de fora: aquele país era dele.
 */
export function paisVivido(e: EstadoVida, desde: number): NonNullable<Retorno['pais']> {
  const n = e.entidades['pais']?.n ?? {};
  let crescimento = n['crescimento'] ?? 0;
  let inflacao = n['inflacao'] ?? 0;
  let fase = faseDe(e) as string;
  let governo = e.entidades['pais']?.t['governo'] ?? '';
  const saida: NonNullable<Retorno['pais']> = {};
  for (let i = e.historico.length - 1; i >= 0; i--) {
    const h = e.historico[i]!;
    if (h.ano < desde) break;
    const eleito = h.ref?.startsWith('governo:') ? h.ref.slice(8) : '';
    const doAno = (saida[h.ano] ??= [crescimento, inflacao, fase, '']);
    if (eleito) {
      doAno[3] ||= eleito;
      governo = eleito;
    }
    if (governo === 'voce') doAno[3] = 'voce';
    for (const m of h.mudancas ?? []) {
      if (m.c === 'pais.crescimento') crescimento -= m.d ?? 0;
      else if (m.c === 'pais.inflacao') inflacao -= m.d ?? 0;
      else if (m.c === 'pais.governo' && m.t === 'voce') governo = '';
    }
    if (h.ref?.startsWith('ciclo:')) fase = e.historico.findLast((x) => x.id < h.id && x.ref?.startsWith('ciclo:'))?.ref!.slice(6) ?? 'normal';
  }
  for (const [ano, x] of Object.entries(saida)) {
    if (x[3] === 'voce') delete saida[ano];
    else saida[ano] = [Math.round(x[0] * 100) / 100 + 0, Math.round(x[1] * 100) / 100 + 0, x[2], x[3]];
  }
  return saida;
}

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
    saida.push({ ...l, nasce, volta: s.lacuna.volta, feito: s.lacuna.feito, pais: paisVivido(e, nasce + 1) });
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


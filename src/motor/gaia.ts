/**
 * Gaia (I-294): a terra de cada região. Todo ano, cada uma das cinco regiões pode ter seca, cheia, safra cheia ou
 * epidemia. O clima esquenta com os anos, e a política de saúde de quem governa decide o quanto a epidemia pega. O
 * campo do país inteiro sente (a oferta do agro, e com ela o preço); a região de quem joga ganha a marca no lugar, que
 * mexe no custo da comida, na vaga do campo e no corpo, e abre as histórias dela.
 */
import type { Conteudo } from './conteudo.ts';
import { contexto } from './contexto.ts';
import { crencaDe } from './doxa.ts';
import { obrasEm } from './frentes.ts';
import { moraFora } from './fora.ts';
import { inedito } from './inedito.ts';
import { definirNumero, ganhar, lancar, novaEntrada, perder } from './livro.ts';
import { GAIA } from './regras.ts';
import { aleatorio, comRamo, sortear } from './rng.ts';
import { capitalizar, renderizar } from './texto.ts';
import type { Entrada, EstadoVida, Mudanca } from './tipos.ts';

export type Terra = 'seca' | 'cheia' | 'safra' | 'epidemia';
export const TERRAS: readonly Terra[] = ['seca', 'cheia', 'safra', 'epidemia'];

const ONDE: Record<string, string> = { norte: 'no Norte', nordeste: 'no Nordeste', centro_oeste: 'no Centro-Oeste', sudeste: 'no Sudeste', sul: 'no Sul' };

/** O que a linha do tempo conta quando a coisa começa ou acaba (mundo.json › terra), sem repetir a frase já lida. */
function contar(e: EstadoVida, c: Conteudo, qual: Terra, quando: 'comeca' | 'acaba', regiao: string): string {
  const ctx = contexto(e, { textos: { onde: ONDE[regiao]! } });
  return inedito(e, () => capitalizar(renderizar(sortear(e.rng, c.mundo.terra[qual][quando]), ctx)));
}

/**
 * A mesma seca não é notícia todo ano: a coisa conta quando é nova na vida, ou quando faz tempo da última. O fim só conta
 * se o começo foi contado e a coisa durou (a seca de três anos que acaba, sim; a cheia de um verão, não). O preço, a vaga
 * e o corpo sentem do mesmo jeito.
 */
function eNoticia(e: EstadoVida, ref: string, desde?: number): boolean {
  const ultima = e.historico.findLast((h) => h.ref === ref && !h.calada);
  if (desde !== undefined) return ultima?.ano === desde && e.ano - desde >= GAIA.durou;
  return !ultima || e.ano - ultima.ano >= GAIA.deNovo;
}

/** O que a terra está fazendo onde quem joga mora. */
export const terraAqui = (e: EstadoVida): Terra | undefined => TERRAS.find((t) => e.entidades['lugar']?.q[t]);
/** O preço da comida e do aluguel com a seca, a cheia ou a safra. */
export const custoDaTerra = (e: EstadoVida): number => GAIA.custo[terraAqui(e) ?? 'nada'];
/** O corpo na epidemia: pesa mais em quem já está fraco. */
export function corpoNaEpidemia(e: EstadoVida): number {
  return terraAqui(e) === 'epidemia' ? 1 + GAIA.epidemia * (1.5 - (e.entidades['eu']!.n['saude'] ?? 50) / 100) : 1;
}
/** A vaga no campo: a seca e a cheia demitem, a safra contrata. */
export const campoNaTerra = (e: EstadoVida): number => (e.entidades['eu']?.t['setor'] === 'agro' ? GAIA.campo[terraAqui(e) ?? 'nada'] : 1);

/** A chance de cada coisa numa região, com o calor dos anos e a saúde pública. */
function chances(e: EstadoVida, regiao: string): [Terra, number][] {
  const calor = 1 + Math.min(1, Math.max(0, e.ano - 2026) * GAIA.calor);
  const semSaude = Math.max(0.4, 1.6 - (e.entidades['pais']?.n['saude'] ?? 50) / 80);
  const b = GAIA.chance[regiao as keyof typeof GAIA.chance] ?? GAIA.chance.sudeste;
  // A obra muda a chance e nunca zera: o açude segura a seca, a drenagem segura a cheia, até a metade.
  const obra = 1 - GAIA.obra * obrasEm(e, 'clima');
  // Quem não acredita no posto não vai ao posto (doxa.ts).
  const posto = (1 + (50 - crencaDe(e)) / 200) * (1 - (GAIA.obra / 2) * obrasEm(e, 'saude'));
  return [['seca', b.seca * calor * obra], ['cheia', b.cheia * calor * obra], ['safra', b.safra / calor], ['epidemia', b.epidemia * semSaude * posto]];
}

/** A decisão de saúde que pesou na epidemia: a última mudança da política, se cortou a verba. */
const causaDaEpidemia = (e: EstadoVida): Entrada | undefined =>
  e.historico.findLast((h) => e.ano - h.ano <= GAIA.memoria && h.mudancas?.some((m) => m.c === 'pais.pol_saude' && (m.d ?? 0) < 0));

export function anoDaTerra(e: EstadoVida, c: Conteudo, reg: Mudanca[]): void {
  const lugar = e.entidades['lugar'];
  const minha = lugar && !moraFora(e) ? lugar.t['regiao'] : undefined;
  const agora = terraAqui(e);
  let campo = 0;
  for (const regiao of Object.keys(ONDE)) {
    const aqui = regiao === minha;
    if (aqui && agora) {
      // Cada ano a mais tem metade da chance: a seca de dois anos existe, a de cinco é rara.
      const q = lugar!.q[agora]!;
      if (comRamo(e, `${e.ano}:terra:${regiao}`, () => aleatorio(e.rng)) < GAIA.acaba[agora]) {
        // A safra que acaba não pede nada de ninguém: fica no livro, fora da tela. A seca e a cheia que acabam aliviam a rua.
        const h = novaEntrada(e, { tipo: 'regra', causa: 'regra', ref: `terra:fim_${agora}`, ...(agora === 'safra' || !eNoticia(e, `terra:${agora}`, q.ano) ? { calada: true as const } : {}), texto: comRamo(e, `${e.ano}:terra:texto`, () => contar(e, c, agora, 'acaba', regiao)), ...(q.causa !== null ? { causas: [q.causa] } : {}) });
        const r: Mudanca[] = [];
        perder(e, r, 'lugar', agora);
        lancar(e, h, r);
      } else campo += GAIA.oferta[agora];
      continue;
    }
    const veio = comRamo(e, `${e.ano}:terra:${regiao}`, () => {
      let x = aleatorio(e.rng);
      for (const [t, p] of chances(e, regiao)) if ((x -= p) < 0) return t;
      return undefined;
    });
    if (!veio) continue;
    campo += GAIA.oferta[veio];
    if (!aqui) continue;
    const pesou = veio === 'epidemia' ? causaDaEpidemia(e) : undefined;
    const h = novaEntrada(e, { tipo: 'regra', causa: 'regra', ref: `terra:${veio}`, ...(eNoticia(e, `terra:${veio}`) ? {} : { calada: true as const }), texto: comRamo(e, `${e.ano}:terra:texto`, () => contar(e, c, veio, 'comeca', regiao)), ...(pesou ? { causas: [pesou.id] } : {}) });
    const r: Mudanca[] = [];
    ganhar(e, r, 'lugar', veio, h.id);
    lancar(e, h, r);
  }
  const agro = e.entidades['setor_agro'];
  if (agro && campo !== 0) definirNumero(e, reg, 'setor_agro', 'oferta', Math.round(Math.max(60, Math.min(160, (agro.n['oferta'] ?? 100) * (1 + campo))) * 100) / 100, 'terra');
}

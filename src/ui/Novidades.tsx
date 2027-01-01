import { useMemo } from 'preact/hooks';
import { casa } from '../arte/casa.ts';
import { ALTURA, LARGURA, PES, type Ctx } from '../arte/base.ts';
import { CIDADES, cidade } from '../arte/cidade.ts';
import { figurante } from '../arte/elenco.ts';
import { pessoa, retrato } from '../arte/gente.ts';
import { LUGARES, type NomeLugar } from '../arte/lugares.ts';
import { ALTURA_DO_MOMENTO, pintarMomento, type Momento } from '../arte/momentos.ts';
import { sombra } from '../arte/moveis.ts';
import { calcadaDaEpoca, ceuDaEpoca, EPOCAS } from '../arte/epoca.ts';
import { oMundoNaRua, type Sinais } from '../arte/mundo-na-rua.ts';
import { bicho, NO_CHAO, posses } from '../arte/objetos.ts';
import { painelDoImperio } from '../arte/imperio.ts';
import { pais } from '../arte/pais.ts';
import { Quadro } from '../arte/quadro.ts';
import type { NomeRoupa } from '../arte/roupas.ts';
import { Folha } from './Folha.tsx';
import { Desenho } from './Rosto.tsx';

/** O número do lançamento que este aparelho já viu. Cresce a cada etapa: a tela abre uma vez por etapa nova. */
const CHAVE = 'trajetoria.novidades';
const ETAPA = '5';
export function novidadesPorVer(): boolean {
  try {
    return localStorage.getItem(CHAVE) !== ETAPA;
  } catch {
    return false;
  }
}
export function viuNovidades(): void {
  try {
    localStorage.setItem(CHAVE, ETAPA);
  } catch {
    // Sem armazenamento, a tela aparece de novo na próxima vez.
  }
}

const ctx = (t: number, nivel = 0, noite = false): Ctx => ({ t, semente: 41, noite, nivel, epoca: 'hoje', era: 'telas', ligado: (_, p) => p, canal: () => t >> 4 });
function gente(q: Quadro, t: number, quem: readonly (readonly [number, number, boolean, NomeRoupa, string])[]): void {
  for (const [i, [x, idade, mulher, roupa, semente]] of quem.entries()) {
    const g = pessoa(figurante(semente, idade, mulher, roupa), { pisca: (t + i * 7) % 25 === 0, respira: ((t + i * 5) >> 3) % 2, acena: (t + i * 23) % 60 < 10 && (t >> 1) % 2 === 0 });
    sombra(q, x, PES, 13, 13);
    q.colar(g, x - 20, PES + 2 - g.h, false);
  }
}
const cena = (desenha: (q: Quadro, t: number) => void) => (t: number): Quadro => {
  const q = new Quadro(LARGURA, ALTURA, 9);
  desenha(q, t);
  // Só a parte de baixo da cena: o que a tela mostra.
  const r = new Quadro(160, 104);
  r.colar(q, -20, -56);
  return r;
};
/** Quanto tempo cada desenho fica antes de trocar pelo seguinte (quadros). */
const TROCA = 16;
const TRABALHOS: readonly (readonly [NomeLugar, NomeRoupa])[] = [['hospital', 'jaleco'], ['cozinha', 'cozinha'], ['palco', 'palco'], ['obra', 'obra'], ['tribunal', 'toga'], ['roca', 'roca'], ['estadio', 'atleta'], ['orbita', 'astronauta']];
/** Onde se apronta: o lugar, a roupa e a idade de quem está lá. */
const TELHA: readonly (readonly [NomeLugar, NomeRoupa, number])[] = [['praia', 'camiseta', 24], ['bar', 'social', 33], ['palco', 'palco', 19], ['estrada', 'moletom', 27], ['festa', 'florido', 45], ['estadio', 'atleta', 38], ['escola', 'camiseta', 11]];
const FORA: readonly (readonly [string, string])[] = [['JPN', 'extremo'], ['EGY', 'oriente'], ['FRA', 'europa'], ['USA', 'norte'], ['IND', 'asia'], ['KEN', 'austral']];

/** Os seis rivais na vitrine: onde ficam, a idade, a roupa de cada ofício. */
const RIVAIS: readonly (readonly [number, number, boolean, NomeRoupa, string])[] = [[44, 52, false, 'terno', 'vasco'], [66, 47, true, 'terno', 'irene'], [88, 61, false, 'general', 'aurelio'], [110, 44, true, 'jaleco', 'ligia'], [132, 58, false, 'social', 'otto'], [154, 39, true, 'gala', 'marina']];
const NOMES_DAS_TORRES = ['PAISES', 'CIENCIA', 'FORTUNA', 'ALIADOS', 'FAMILIA'] as const;
/** O império inteiro, depois de uma crise e depois de anos sem defender. */
const QUEDAS: readonly (readonly number[])[] = [[1, 1, 1, 1, 1], [0.7, 1, 0.8, 0.66, 1], [0.42, 0.8, 0.5, 0.33, 0.5]];
const NA_RUA: readonly (readonly [Sinais, number])[] = [[{ chuva: true }, 2], [{ fase: 'crise' }, 8], [{ eleicao: true }, 5], [{ fase: 'expansao' }, 8], [{ terra: 'seca' }, 1], [{ terra: 'cheia' }, 3]];
const RUA_DA_EPOCA = [0, 5, 5, 2, 6, 8, 8, 4, 1, 7, 8] as const;
const COMPRADO = new Set(['formado', 'arte', 'chave0', 'chave1', 'musico']);
const FOTOS = (['vo', 'pa'] as const).map((n, i) => { const f = new Quadro(14, 14, 27); f.colar(retrato(figurante(n, 70 - i * 30, i === 0, 'camiseta'), {}), -9, -11, false); return f; });

/** Os momentos na vitrine: cada um com quem o vive e a roupa do dia. */
const VITRINE: readonly (readonly [Momento, NomeRoupa, number])[] = [['casamento', 'noivo', 31], ['formatura', 'beca', 23], ['fama', 'palco', 28], ['filho', 'camiseta', 30], ['posse', 'presidente', 52], ['milhao', 'terno', 44], ['partida', 'moletom', 26], ['aposentadoria', 'linho', 66], ['falencia', 'social', 47], ['prisao', 'preso', 39]];
const momento = (lista: readonly (readonly [Momento, NomeRoupa, number])[]) => (t: number): Quadro => {
  const [id, roupa, idade] = lista[Math.floor(t / (TROCA * 2)) % lista.length]!;
  const q = new Quadro(LARGURA, ALTURA_DO_MOMENTO, 9);
  const eu = { ...figurante('eu', idade, false, roupa, id === 'prisao' ? 'preso' : id === 'falencia' ? 'exausto' : 'feliz'), tinta: undefined };
  pintarMomento(q, id, t % (TROCA * 2), { eu, par: figurante('par', idade - 2, true, id === 'casamento' ? 'noiva' : 'florido', 'feliz'), bebe: figurante('be', 0, true, 'body'), nome: 'VOCÊ', iso: 'PRT', nivel: 4, era: 'telas', semente: 7 });
  const r = new Quadro(160, 104);
  r.colar(q, -20, id === 'casamento' || id === 'formatura' || id === 'posse' ? -112 : -108);
  return r;
};
/** O que dá para ver agora, com o rosto de quem joga: a morte e o luto ficam para a hora deles. */
export const PREVIAS: readonly (readonly [Momento, string])[] = [['casamento', 'Casamento'], ['formatura', 'Formatura'], ['fama', 'Fama'], ['posse', 'Posse'], ['milhao', 'Um milhão'], ['partida', 'Partida'], ['aposentadoria', 'Aposentadoria'], ['falencia', 'Falência'], ['prisao', 'Prisão']];

const ITENS: readonly { titulo: string; texto: string; novo?: boolean; previas?: boolean; desenho: (t: number) => Quadro }[] = [
  { titulo: 'O topo tem vizinhos', novo: true, texto: 'Quem chega a 10 países, 30 descobertas ou R$ 1 bilhão ganha seis rivais com rosto, nome e jeito: o comprador, a tribuna, o general, a cientista, o dono da manchete e a herdeira antiga. Atacam sem você provocar, e lembram do que você fez com cada um.', desenho: cena((q, t) => { LUGARES.gabinete(q, ctx(t)); gente(q, t, RIVAIS.map(([x, idade, mulher, roupa, semente]) => [x, idade, mulher, roupa, semente] as const)); }) },
  { titulo: 'O império em pé e em ruína', novo: true, texto: 'Uma coroa aparece ao lado do seu nome. Toque nela: cinco torres mostram o que está de pé e o que já foi, em países, pesquisas, fortuna, aliados e família. Quinze crises tiram de verdade, e a lista do que você perdeu fica lá, com o ano.', desenho: (t) => { const k = Math.floor(t / (TROCA * 2)) % QUEDAS.length; const q = painelDoImperio(QUEDAS[k]!.map((dePe, i) => ({ nome: NOMES_DAS_TORRES[i]!, dePe, tem: true })), t, 'novidades'); const r = new Quadro(160, 104, 0); r.colar(q, 0, 7); return r; } },
  { titulo: 'Quem fica com tudo', novo: true, texto: 'Depois dos 55, os herdeiros sentam à mesa, cada um com o seu jeito. Você nomeia um, divide com régua ou deixa que disputem. Quem fica de fora pode vender você a um rival, e quem morre sem decidir deixa o império repartido.', desenho: cena((q, t) => { casa(q, ctx(t, 9)); gente(q, t, [[66, 71, false, 'terno', 'velho'], [96, 44, true, 'blazer', 'h1'], [124, 39, false, 'linho', 'h2'], [152, 31, true, 'gala', 'h3']]); }) },
  { titulo: 'Dar na telha', texto: 'No botão Agir, a partir dos 7 anos: 80 coisas que você começa quando quiser. Erradas, arriscadas, engraçadas e as que você vive adiando. Cada uma tem a sua cena, o efeito na hora e até três por ano.', desenho: cena((q, t) => { const [l, r, idade] = TELHA[Math.floor(t / TROCA) % TELHA.length]!; LUGARES[l](q, ctx(t)); gente(q, t, [[100, idade, Math.floor(t / TROCA) % 2 === 0, r, 'eu']]); }) },
  { titulo: 'Tudo volta', texto: 'O que você apronta não some. Anos depois a cena chega, no lugar em que aconteceu, dizendo de qual decisão veio: a árvore plantada, o nome emprestado, a carta para a pessoa errada.', desenho: cena((q, t) => { const k = Math.floor(t / (TROCA * 2)) % 3; cidade(q, 'interior', { ...ctx(t), semente: 9 }); gente(q, t, [[100, [19, 41, 68][k]!, true, k === 2 ? 'linho' : 'camiseta', 'eu'], ...(k > 0 ? [[58, [30, 12][k - 1]!, false, 'moletom', 'ou'] as const] : [])]); }) },
  { titulo: 'Doze momentos que param a vida', previas: true, texto: 'O casamento, o filho que chega, a formatura, a posse, a fama, o primeiro milhão, a partida para outro país, a aposentadoria, a falência, a prisão, o luto e a morte tomam a tela inteira, com você e os seus em cena.', desenho: momento(VITRINE) },
  { titulo: 'A prisão existe', texto: 'Crime deixa rastro. Quem some com as provas recebe a polícia em casa, e lá dentro a vida é outra: a cela, o pátio, o dia de visita e a porta que só abre anos depois.', desenho: momento([['prisao', 'preso', 39]]) },
  { titulo: 'A rua conta o ano', texto: 'Chuva, cheia e seca. Placa de aluga na crise, obra quando a economia aquece, bandeirinha em ano de eleição. Olhe a rua pelo botão com o nome da sua cidade.', desenho: cena((q, t) => { const [s, tipo] = NA_RUA[Math.floor(t / TROCA) % NA_RUA.length]!; const x = ctx(t); cidade(q, CIDADES[tipo]!, x); oMundoNaRua(q, s, x); }) },
  { titulo: 'Onze épocas', texto: 'Da vela ao céu habitado, cada época tem a sua rua, a sua luz e o seu aparelho na sala. Antes de 1930 a oficina é ferraria e o caminhão é carro de boi. Na criação do personagem, escolha o ano em que nasce.', desenho: cena((q, t) => { const n = Math.floor(t / TROCA) % EPOCAS.length; const x = { ...ctx(t), era: EPOCAS[n]!, epoca: n < 3 ? ('antiga' as const) : ('hoje' as const) }; cidade(q, CIDADES[RUA_DA_EPOCA[n]!]!, x); ceuDaEpoca(q, x.era, x); calcadaDaEpoca(q, x.era, x); }) },
  { titulo: 'A sua casa conta a sua vida', texto: 'O retrato de quem você ama na parede, com o rosto da pessoa. O diploma, o quadro, as chaves dos imóveis. No chão, o brinquedo do filho, a conta atrasada, o remédio.', desenho: cena((q, t) => { const nivel = [4, 3, 1, 5][Math.floor(t / (TROCA * 2)) % 4]!; casa(q, ctx(t, nivel)); posses(q, 'casa', COMPRADO, t, nivel, 0, FOTOS); gente(q, t, [[100, 34, true, 'florido', 'ma']]); for (const [i, nome] of (['contas', 'brinquedos'] as const).entries()) NO_CHAO[nome]!(q, t, i === 0 ? 34 : 148, 145); }) },
  { titulo: 'Mais lugar, menos placa', texto: 'O nome e os botões ocupam uma linha só. O resto é a cena.', desenho: cena((q, t) => { casa(q, ctx(t, 7)); gente(q, t, [[86, 44, true, 'gala', 'ri'], [122, 12, false, 'escolar', 'fr']]); }) },

  { titulo: 'A sua vida em cena', texto: 'O terço de cima da tela mostra onde você está e quem está com você. Muda a cada história.', desenho: cena((q, t) => { casa(q, ctx(t, 4)); gente(q, t, [[74, 34, false, 'social', 'pa'], [126, 32, true, 'florido', 'ma'], [100, 6, true, 'escolar', 'fi']]); }) },
  { titulo: 'Rostos que envelhecem', texto: 'Você e cada pessoa da sua vida têm rosto. Os filhos puxam os pais, e o cabelo embranquece com os anos.', desenho: cena((q, t) => { casa(q, ctx(t, 3)); gente(q, t, ([1, 7, 15, 28, 48, 66, 86] as const).map((i, k) => [36 + k * 21, i, true, (i < 2 ? 'body' : i < 12 ? 'escolar' : i < 20 ? 'moletom' : 'camiseta') as NomeRoupa, 'helo'] as const)); }) },
  { titulo: 'Toque em quem quiser', texto: 'A pessoa acena e diz o que lembra de você. O bicho pula, a luz apaga, a televisão muda de canal.', desenho: cena((q, t) => { casa(q, ctx(t, 5, t % 48 > 30)); gente(q, t % 60 < 30 ? t % 10 : t, [[88, 58, true, 'camiseta', 'vo']]); const b = bicho('Pipoca', t, t % 14 < 4); q.colar(b, 116, PES + 4 - b.h - (t % 14 < 4 ? 4 : 0)); }) },
  { titulo: 'Dez casas', texto: 'Do quarto alugado ao palácio. Olhe a sua pelo botão Casa: ela muda quando o seu dinheiro muda.', desenho: cena((q, t) => casa(q, ctx(t, Math.floor(t / TROCA) % 10))) },
  { titulo: 'O seu trabalho por dentro', texto: 'Cada profissão tem o seu lugar e o seu uniforme. Está no botão Trabalho.', desenho: cena((q, t) => { const [l, r] = TRABALHOS[Math.floor(t / TROCA) % TRABALHOS.length]!; LUGARES[l](q, ctx(t)); gente(q, t, [[100, 36, Math.floor(t / TROCA) % 2 === 0, r, `t${Math.floor(t / TROCA) % 8}`]]); }) },
  { titulo: 'A rua da sua cidade', texto: 'Do povoado à metrópole. Quem se muda vê outra rua pelo botão Rua.', desenho: cena((q, t) => { cidade(q, CIDADES[Math.floor(t / TROCA) % CIDADES.length]!, ctx(t)); }) },
  { titulo: '195 países, cada um com a sua bandeira', texto: 'More fora e a rua vira a de lá.', desenho: cena((q, t) => { const [iso, regiao] = FORA[Math.floor(t / TROCA) % FORA.length]!; pais(q, iso, regiao, ctx(t)); }) },
  { titulo: 'Mudar de vida', texto: 'Também no botão Agir, a partir dos 16: mude de cidade ou de país, troque de trabalho, entre na faculdade ou largue, quando quiser.', desenho: cena((q, t) => { LUGARES.aeroporto(q, ctx(t)); gente(q, t, [[100, 27, false, 'moletom', 'vi']]); }) },
];

export function Novidades({ aoFechar, aoVer }: { aoFechar: () => void; aoVer?: ((m: Momento) => void) | undefined }) {
  const tamanho = useMemo(() => Math.min(480, (typeof innerWidth === 'number' ? innerWidth : 390) - 40), []);
  return (
    <Folha id="titulo-novidades" titulo="Carne e Osso" classe="novidades" aoFechar={aoFechar}>
      <p class="meta">O Trajetória agora se vê. As três primeiras são desta atualização:</p>
      <ul class="lista-novidades">
        {ITENS.map((i) => (
          <li key={i.titulo}>
            <Desenho w={160} h={104} tamanho={tamanho} desenhar={i.desenho} />
            <h3>
              {i.novo && <b class="novo">novo</b>} {i.titulo}
            </h3>
            <p>{i.texto}</p>
            {i.previas && aoVer && (
              <div class="previas" role="group" aria-label="Ver um momento com o seu rosto">
                {PREVIAS.map(([id, nome]) => (
                  <button key={id} type="button" onClick={() => aoVer(id)}>
                    {nome}
                  </button>
                ))}
              </div>
            )}
          </li>
        ))}
      </ul>
      <div class="acoes">
        <button class="botao" type="button" onClick={aoFechar}>
          Jogar
        </button>
      </div>
    </Folha>
  );
}

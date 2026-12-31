import { useMemo } from 'preact/hooks';
import { casa } from '../arte/casa.ts';
import { ALTURA, LARGURA, PES, type Ctx } from '../arte/base.ts';
import { CIDADES, cidade } from '../arte/cidade.ts';
import { figurante } from '../arte/elenco.ts';
import { pessoa } from '../arte/gente.ts';
import { LUGARES, type NomeLugar } from '../arte/lugares.ts';
import { sombra } from '../arte/moveis.ts';
import { bicho } from '../arte/objetos.ts';
import { pais } from '../arte/pais.ts';
import { Quadro } from '../arte/quadro.ts';
import type { NomeRoupa } from '../arte/roupas.ts';
import { Folha } from './Folha.tsx';
import { Desenho } from './Rosto.tsx';

/** O número do lançamento que este aparelho já viu. Cresce a cada etapa: a tela abre uma vez por etapa nova. */
const CHAVE = 'trajetoria.novidades';
const ETAPA = '1';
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

const ctx = (t: number, nivel = 0, noite = false): Ctx => ({ t, semente: 41, noite, nivel, epoca: 'hoje', ligado: (_, p) => p, canal: () => t >> 4 });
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
const FORA: readonly (readonly [string, string])[] = [['JPN', 'extremo'], ['EGY', 'oriente'], ['FRA', 'europa'], ['USA', 'norte'], ['IND', 'asia'], ['KEN', 'austral']];

const ITENS: readonly { titulo: string; texto: string; desenho: (t: number) => Quadro }[] = [
  { titulo: 'A sua vida em cena', texto: 'O terço de cima da tela mostra onde você está e quem está com você. Muda a cada história.', desenho: cena((q, t) => { casa(q, ctx(t, 4)); gente(q, t, [[74, 34, false, 'social', 'pa'], [126, 32, true, 'florido', 'ma'], [100, 6, true, 'escolar', 'fi']]); }) },
  { titulo: 'Rostos que envelhecem', texto: 'Você e cada pessoa da sua vida têm rosto. Os filhos puxam os pais, e o cabelo embranquece com os anos.', desenho: cena((q, t) => { casa(q, ctx(t, 3)); gente(q, t, ([1, 7, 15, 28, 48, 66, 86] as const).map((i, k) => [36 + k * 21, i, true, (i < 2 ? 'body' : i < 12 ? 'escolar' : i < 20 ? 'moletom' : 'camiseta') as NomeRoupa, 'helo'] as const)); }) },
  { titulo: 'Toque em quem quiser', texto: 'A pessoa acena e diz o que lembra de você. O bicho pula, a luz apaga, a televisão muda de canal.', desenho: cena((q, t) => { casa(q, ctx(t, 5, t % 48 > 30)); gente(q, t % 60 < 30 ? t % 10 : t, [[88, 58, true, 'camiseta', 'vo']]); const b = bicho('Pipoca', t, t % 14 < 4); q.colar(b, 116, PES + 4 - b.h - (t % 14 < 4 ? 4 : 0)); }) },
  { titulo: 'Dez casas', texto: 'Do quarto alugado ao palácio. Olhe a sua pelo botão Casa: ela muda quando o seu dinheiro muda.', desenho: cena((q, t) => casa(q, ctx(t, Math.floor(t / TROCA) % 10))) },
  { titulo: 'O seu trabalho por dentro', texto: 'Cada profissão tem o seu lugar e o seu uniforme. Está no botão Trabalho.', desenho: cena((q, t) => { const [l, r] = TRABALHOS[Math.floor(t / TROCA) % TRABALHOS.length]!; LUGARES[l](q, ctx(t)); gente(q, t, [[100, 36, Math.floor(t / TROCA) % 2 === 0, r, `t${Math.floor(t / TROCA) % 8}`]]); }) },
  { titulo: 'A rua da sua cidade', texto: 'Do povoado à metrópole. Quem se muda vê outra rua pelo botão Rua.', desenho: cena((q, t) => { cidade(q, CIDADES[Math.floor(t / TROCA) % CIDADES.length]!, ctx(t)); }) },
  { titulo: '195 países, cada um com a sua bandeira', texto: 'More fora e a rua vira a de lá.', desenho: cena((q, t) => { const [iso, regiao] = FORA[Math.floor(t / TROCA) % FORA.length]!; pais(q, iso, regiao, ctx(t)); }) },
  { titulo: 'O botão Agir', texto: 'A partir dos 16: mude de cidade ou de país, troque de trabalho, entre na faculdade ou largue, quando quiser.', desenho: cena((q, t) => { LUGARES.aeroporto(q, ctx(t)); gente(q, t, [[100, 27, false, 'moletom', 'vi']]); }) },
];

export function Novidades({ aoFechar }: { aoFechar: () => void }) {
  const tamanho = useMemo(() => Math.min(480, (typeof innerWidth === 'number' ? innerWidth : 390) - 40), []);
  return (
    <Folha id="titulo-novidades" titulo="Carne e Osso" classe="novidades" aoFechar={aoFechar}>
      <p class="meta">O Trajetória agora se vê. O que mudou nesta atualização:</p>
      <ul class="lista-novidades">
        {ITENS.map((i) => (
          <li key={i.titulo}>
            <Desenho w={160} h={104} tamanho={tamanho} desenhar={i.desenho} />
            <h3>{i.titulo}</h3>
            <p>{i.texto}</p>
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

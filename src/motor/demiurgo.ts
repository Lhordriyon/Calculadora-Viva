/**
 * O Demiurgo monta histórias novas com peças de três motores: o motivo de quem chega (a mágoa, o desemprego, o segredo),
 * o que o mundo vive naquele dia (a seca, a época, o preço) e o que a pessoa pede. Cria conteúdo, nunca lei: o que sai
 * daqui é um storylet comum, que passa pelo mesmo esquema, pelo mesmo validador e pelo mesmo portão. As peças são frases
 * inteiras, escritas à mão (conteudo/demiurgo.json), e só se juntam as que combinam.
 */
import type { Storylet } from './esquema.ts';

type Condicoes = NonNullable<Storylet['condicoes']>;

export interface PecasDoDemiurgo {
  atores: NonNullable<Storylet['ator']>;
  idade: [number, number];
  peso: number;
  /** O motivo raro pode trazer quem mais chega por ele, a idade e o peso dele. */
  motivos: { id: string; motor: string; se: Condicoes; texto: string; atores?: NonNullable<Storylet['ator']>; idade?: [number, number]; peso?: number }[];
  mundos: { id: string; motor: string; se?: Condicoes; texto: string }[];
  pedidos: { id: string; motor: string; combina: string[]; texto: string; resumo: string; escolhas: NonNullable<Storylet['escolhas']> }[];
}

/** As cenas que as peças permitem: uma por pedido e motivo que combinam, com o mundo escolhido pelo estado no dia. */
export function comporCenas(p: PecasDoDemiurgo): Storylet[] {
  return p.pedidos.flatMap((pedido, k) =>
    pedido.combina.map((id, j): Storylet => {
      const motivo = p.motivos.find((m) => m.id === id);
      if (!motivo) throw new Error(`demiurgo.json: ${pedido.id} combina com um motivo que não existe: ${id}`);
      // Três motores de verdade: o mundo não repete o do motivo nem o do pedido. Cada cena começa a procurar de um ponto.
      const cabem = p.mundos.filter((m) => m.motor !== motivo.motor && m.motor !== pedido.motor);
      const comCondicao = cabem.filter((m) => m.se);
      const giro = (k * 3 + j * 2) % Math.max(1, comCondicao.length);
      const mundos = [...comCondicao.slice(giro), ...comCondicao.slice(0, giro), ...cabem.filter((m) => !m.se)];
      return {
        id: `demiurgo_${pedido.id}_${motivo.id}`,
        onde: 'qualquer',
        ator: [...p.atores, ...(motivo.atores ?? [])],
        // Todas acontecem na sua casa, com a pessoa ali.
        perto: true,
        // E a pessoa chega de fora: a filha de 3 anos propunha a barraca meio a meio, e a de 1 entrava com a chave.
        visita: true,
        // O mesmo motivo com a mesma pessoa espera uns anos: a foto da casa não chega duas vezes seguidas com um pedido diferente.
        tema: `demiurgo_${motivo.id}`,
        idade: motivo.idade ?? p.idade,
        condicoes: motivo.se,
        peso: motivo.peso ?? p.peso,
        trechos: { mundo: mundos.map((m) => ({ ...(m.se ? { se: m.se } : {}), texto: m.texto })) },
        texto: `${motivo.texto} {mundo} ${pedido.texto}`,
        resumo: pedido.resumo,
        escolhas: pedido.escolhas,
      };
    }),
  );
}

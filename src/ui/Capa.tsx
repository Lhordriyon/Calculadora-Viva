import { useMemo } from 'preact/hooks';
import { ALTURA, LARGURA, PES, type Ctx } from '../arte/base.ts';
import { cidade, type TipoCidade } from '../arte/cidade.ts';
import { figurante } from '../arte/elenco.ts';
import { pessoa } from '../arte/gente.ts';
import { sombra } from '../arte/moveis.ts';
import { bicho } from '../arte/objetos.ts';
import { Quadro } from '../arte/quadro.ts';
import type { NomeRoupa } from '../arte/roupas.ts';
import { Desenho } from './Rosto.tsx';

/** A vida inteira de uma pessoa, lado a lado, na rua: a mesma cara em cinco idades. A rua muda de cidade e de hora. */
const IDADES: readonly (readonly [number, number, NomeRoupa])[] = [[38, 1, 'body'], [66, 8, 'escolar'], [98, 17, 'moletom'], [131, 36, 'social'], [163, 74, 'florido']];
const RUAS: readonly TipoCidade[] = ['ladeira', 'litoral', 'metropole', 'interior', 'serra', 'ribeirinha'];
/** Quantos quadros cada rua fica na tela. */
const FICA = 44;

export function Capa() {
  const largura = useMemo(() => Math.min(560, typeof innerWidth === 'number' ? innerWidth : 390), []);
  const quem = useMemo(() => `capa${Math.floor(Math.random() * 1000)}`, []);
  const desenhar = useMemo(
    () =>
      (t: number): Quadro => {
        const n = Math.floor(t / FICA);
        const q = new Quadro(LARGURA, ALTURA, 9);
        const ctx: Ctx = { t, semente: 41, noite: n % 3 === 2, nivel: 0, epoca: 'hoje', era: 'telas', ligado: (_, p) => p, canal: () => 0 };
        cidade(q, RUAS[n % RUAS.length]!, ctx);
        for (const [i, [x, idade, roupa]] of IDADES.entries()) {
          const vez = t % 40 >= i * 8 && t % 40 < i * 8 + 8;
          const g = pessoa(figurante(quem, idade, true, roupa), { pisca: (t + i * 7) % 25 === 0, respira: ((t + i * 5) >> 3) % 2, acena: vez && (t >> 1) % 2 === 0 });
          sombra(q, x, PES, 13, 13);
          q.colar(g, x - 20, PES + 2 - g.h - (vez && t % 8 < 2 ? 2 : 0));
        }
        const b = bicho('Pipoca', t);
        q.colar(b, 74, PES + 7 - b.h);
        const r = new Quadro(168, 142);
        r.colar(q, -16, -18);
        return r;
      },
    [quem],
  );
  return <Desenho w={168} h={142} tamanho={largura * 1.18} desenhar={desenhar} />;
}

import { useCallback, useMemo } from 'preact/hooks';
import { PES } from '../arte/base.ts';
import { aparenciaDe, quemAparece } from '../arte/elenco.ts';
import { pessoa } from '../arte/gente.ts';
import { sombra } from '../arte/moveis.ts';
import { bichoDe } from '../arte/objetos.ts';
import { cenarioDe } from '../arte/encenar.ts';
import { desenharLugar, ondeAcontece } from '../arte/onde.ts';
import { Quadro } from '../arte/quadro.ts';
import type { Conteudo } from '../motor/conteudo.ts';
import type { EstadoVida } from '../motor/tipos.ts';
import { Desenho } from './Rosto.tsx';
import { elencoDe, encenadaDe } from './encenada.ts';
import { rostos } from './rostos.ts';

const POSTOS: readonly (readonly number[])[] = [[100], [84, 122], [100, 66, 134]];
const NOITE = /\b(noite|madrugada|jantar|de noite|dormir|insônia|sono)\b/i;

/**
 * A cena de uma história dentro de uma folha: o lugar que o texto diz, você e quem o texto cita, respirando. É o mesmo
 * desenho do palco (o lugar, a casa, a época), sem os toques: nenhuma história aparece só com texto.
 */
export function Vista({ vida, conteudo, texto, id, largura }: { vida: EstadoVida; conteudo: Conteudo; texto: string; id: string; largura: number }) {
  const cenario = cenarioDe(id);
  const elenco = useMemo(() => (cenario ? elencoDe(vida, undefined) : null), [vida, cenario]);
  const desenhar = useCallback(
    (t: number): Quadro => {
      if (cenario && elenco) {
        const q = new Quadro(200, 160, 9);
        cenario(q, encenadaDe(vida, conteudo, elenco, t, { quando: 'antes', escolha: 0, certo: true, ator: undefined, texto, resultado: undefined }));
        return q;
      }
      const onde = ondeAcontece(vida, texto, id, conteudo.porId.get(id)?.palco);
      const emCasa = onde === 'casa';
      const gente = ['eu', ...quemAparece(vida, texto).filter((x) => vida.entidades[x])].slice(0, 3);
      const postos = POSTOS[gente.length - 1]!;
      const q = new Quadro(200, 160, 9);
      desenharLugar(q, onde, vida, conteudo, { t, semente: vida.semente % 1000, noite: NOITE.test(texto), ligado: (_, padrao) => padrao, canal: () => 0 });
      gente.forEach((quem, i) => {
        const en = vida.entidades[quem]!;
        const x = postos[i]!;
        const g = en.tipo === 'animal' ? bichoDe(vida, quem, t + i * 5) : pessoa(aparenciaDe(vida, quem, rostos, emCasa), { pisca: (t + i * 7) % 23 === 0, respira: ((t + i * 3) >> 3) % 2, acena: false, fala: i > 0 && (t >> 2) % 5 === 0 });
        sombra(q, x, PES, en.tipo === 'animal' ? 10 : 14, 13);
        q.colar(g, x - (g.w >> 1), PES - g.h + 2, x > 100 && quem !== 'eu');
      });
      return q;
    },
    [vida, texto, id],
  );
  // O quadro tem 200 de largura e a folha mostra o meio dele (como o palco); a altura corta o céu, nunca o chão.
  return (
    <div class="vista" style={{ height: `${Math.round(largura * 0.56)}px` }}>
      <Desenho w={200} h={160} tamanho={largura * 1.2} desenhar={desenhar} passo={150} />
    </div>
  );
}

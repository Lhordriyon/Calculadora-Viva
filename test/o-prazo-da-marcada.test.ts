/** A cena marcada que só vale neste ano passa na frente da que está atrasada e ainda pode esperar (a apuração do Carnaval). */
import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { decidir } from '../src/motor/robos.ts';
import { criarRng } from '../src/motor/rng.ts';
import { avancarAno, escolher, nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();

describe('o prazo da história marcada', () => {
  it('a apuração do Carnaval chega no ano dela, mesmo com outra história atrasada na fila', () => {
    let vieram = 0;
    let provas = 0;
    for (let semente = 1; semente <= 12; semente++) {
      const e = nascer(c, { semente, ano: 2026 });
      const robo = criarRng(semente);
      for (let g = 0; e.vivo && (e.idade < 45 || e.pendente) && g < 900; g++) {
        if (e.pendente) escolher(e, c, decidir('cautelosa', e, c, robo));
        else avancarAno(e, c);
      }
      if (!e.vivo) continue;
      const ultima = e.historico.at(-1)!;
      e.entidades['eu']!.q['enredo'] = { v: 1, ano: e.ano, idade: e.idade, causa: ultima.id };
      const antiga = e.historico.find((h) => h.ano === e.ano - 1)!;
      e.agenda = [
        { evento: 'o_joelho_da_vizinha', ano: e.ano - 2, origem: antiga.id, desde: e.ano - 2 },
        { evento: 'apuracao_do_carnaval', ano: e.ano + 1, origem: ultima.id },
      ];
      avancarAno(e, c);
      if (!e.vivo) continue;
      provas++;
      if (e.historico.some((h) => h.ref === 'apuracao_do_carnaval' && h.ano === e.ano)) vieram++;
    }
    expect(provas).toBeGreaterThan(6);
    // O velório e a urna também têm data: a apuração não ganha sempre, mas ganha da que podia esperar (sem isso, 2 em 12).
    expect(vieram / provas).toBeGreaterThan(0.5);
  });
});

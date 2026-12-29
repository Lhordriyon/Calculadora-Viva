/** O dono novo da concorrente fica com o mesmo ponto (I-448): o nome que a notícia diz é o da empresa que está no mercado. */
import { describe, expect, it } from 'vitest';
import { conteudo as c } from '../src/conteudo.ts';
import { donaDe } from '../src/motor/campos.ts';
import { decidir } from '../src/motor/robos.ts';
import { criarRng } from '../src/motor/rng.ts';
import { refDaPessoa } from '../src/motor/societario.ts';
import { avancarAno, escolher, nascer } from '../src/motor/vida.ts';

describe('a troca de dono da concorrente', () => {
  it('em qualquer ano, o negócio da rival tem o nome da empresa que é dela', () => {
    let anos = 0;
    let trocas = 0;
    for (let s = 1; s <= 240 && (anos <= 50 || trocas === 0); s++) {
      const e = nascer(c, { semente: s * 131, ano: 2026 });
      const r = criarRng(s);
      while (e.vivo) {
        const n = e.historico.length;
        avancarAno(e, c);
        trocas += e.historico.slice(n).filter((h) => h.texto.includes('vendeu o ponto')).length;
        const rival = e.entidades['rival'];
        if (e.vivo && rival && rival.vivo !== false) {
          const dela = Object.values(e.entidades).find((x) => x.tipo === 'empresa' && x.vivo !== false && donaDe(x) === refDaPessoa(rival));
          if (dela) {
            anos++;
            expect(rival.t['negocio'], `semente ${s * 131}, aos ${e.idade}`).toBe(dela.nome);
          }
        }
        while (e.vivo && e.pendente) escolher(e, c, decidir(s % 2 ? 'arriscada' : 'cautelosa', e, c, r));
      }
    }
    expect(anos).toBeGreaterThan(50);
    expect(trocas).toBeGreaterThan(0);
  }, 300_000);
});

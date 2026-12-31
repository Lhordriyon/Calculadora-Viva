/** O que a vida diz, lido como quem joga lê (I-504): a varredura que achou "o produto de A Batista", "cresceu -2%" e o hospital "em" lugar nenhum. */
import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { jogar } from '../scripts/tunel-vida.ts';
import { acertarArtigo } from '../src/motor/frase.ts';
import { semExplicacaoVelha } from '../src/motor/inedito.ts';
import type { Entidade, Entrada } from '../src/motor/tipos.ts';
import { semONome } from '../src/motor/relacoes.ts';

const c = carregarConteudo();
const DEFEITOS: Record<string, RegExp> = {
  'número negativo que sobe': /(cresceu|subiu|aumentou|rendeu|lucrou) (?:R\$ )?[-−]\s?\d/i,
  'nada vezes nada': /(cresceu|subiu|aumentou|mandou|emprestou) (?:R\$ )?0(?![,.\d])/i,
  'artigo solto': /(?<!\p{L})(em|de|por) [AO] (?=\p{Lu})/u,
  'lugar vazio': /(?<!\p{L})(em|de|com)\s+[.,;:!?]/u,
  'palavra dobrada': /(?<!\p{L})(el[ae]|você|que|para|com|em) \1(?!\p{L})/iu,
  'resto de código': /NaN|undefined|Infinity|[{}]/,
};

describe('as frases da vida', () => {
  it('nenhuma frase de 60 vidas contradiz o próprio número nem deixa buraco', () => {
    const achados: string[] = [];
    for (const [k, estrategia] of (['primeira', 'cautelosa', 'arriscada', 'aleatoria'] as const).entries()) {
      for (let i = 0; i < 15; i++) {
        const { e } = jogar(c, estrategia, 90_000 + k * 100 + i, undefined);
        for (const h of e.historico) {
          if (h.calada) continue;
          for (const t of [h.texto, h.resultado, h.resumo]) for (const [nome, r] of Object.entries(DEFEITOS)) if (t && r.test(t)) achados.push(`${nome} · ${h.ref}: ${t}`);
        }
      }
    }
    expect(achados).toEqual([]);
  }, 120_000);

  it('a preposição e o artigo da empresa se juntam, e o resto fica como está', () => {
    expect(acertarArtigo('lançou a geração nova do produto de A Batista Eventos')).toBe('lançou a geração nova do produto da Batista Eventos');
    expect(acertarArtigo('pôs o preço premium em O Colégio Silva')).toBe('pôs o preço premium no Colégio Silva');
    expect(acertarArtigo('mandou A Daiane.app crescer 20%')).toBe('mandou a Daiane.app crescer 20%');
    expect(acertarArtigo('A Daiane.app cresceu. A Batista, não.')).toBe('A Daiane.app cresceu. A Batista, não.');
  });

  it('quem é chamado pelo papel e pelo nome vira um pronome só', () => {
    const ana = { nome: 'Ana', genero: 'f' } as Entidade;
    expect(semONome('foi com sua filha Ana comemorar', 'filho', ana)).toBe('foi com ela comemorar');
  });

  it('a explicação da folha aparece uma vez na vida; o número novo aparece sempre (I-505)', () => {
    const { e } = jogar(c, 'primeira', 90_500, undefined);
    const texto = 'A Clínica pegou R$ 16 mil no banco. O dinheiro não existia: o banco o criou ao emprestar. Faltam 3 parcelas.';
    e.historico.length = 0;
    expect(semExplicacaoVelha(e, texto)).toBe(texto);
    e.historico.push({ id: 1, ano: e.ano, idade: 40, tipo: 'dinheiro', causa: 'acao', texto } as Entrada);
    expect(semExplicacaoVelha(e, texto.replace('16', '40').replace('3', '9'))).toBe('A Clínica pegou R$ 40 mil no banco. Faltam 9 parcelas.');
  });

  it('a mesma pessoa não explica duas respostas com a mesma lembrança, e o motivo continua verdadeiro (I-505)', () => {
    let conferidas = 0;
    for (let i = 0; i < 24; i++) {
      const { e } = jogar(c, 'arriscada', 90_600 + i, undefined);
      const vistas = new Set<string>();
      for (const h of e.historico) {
        const m = h.resposta && h.resultado?.match(/(?:porque|desde que) [^.]*?(você [^.]*, aos \d+)/u);
        if (!m) continue;
        const chave = `${h.ator}·${m[1]}`;
        // O papel pode trocar de pessoa (a amiga de hoje não é a de ontem): a frase com a idade já separa as duas.
        expect(vistas.has(chave), `${i}: ${h.resultado}`).toBe(false);
        vistas.add(chave);
        conferidas++;
      }
    }
    expect(conferidas).toBeGreaterThan(40);
  }, 180_000);
});

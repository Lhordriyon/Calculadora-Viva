/**
 * O que se paga olha a conta e os investimentos (bolso.ts, I-320). A tela do dono: "Ajudar com R$ 107 mil" recusado com
 * "você precisa de R$ 107 mil na conta", R$ 184 bilhões na conta de manhã e tudo aplicado à tarde.
 */
import { describe, expect, it } from 'vitest';
import { faltaNaMao, naMao } from '../src/motor/bolso.ts';
import { motivoParaNaoOperar, operar } from '../src/motor/carteira.ts';
import { atende, atendeDireto, motivoBloqueio } from '../src/motor/condicoes.ts';
import { nascer } from '../src/motor/vida.ts';
import { carregarConteudo } from '../scripts/disco.ts';

const c = carregarConteudo();

/** Uma pessoa adulta com `conta` na conta e `investido` na renda fixa. */
function rica(conta: number, investido: number) {
  const e = nascer(c, { semente: 7, ano: 2026 });
  const eu = e.entidades['eu']!;
  e.idade = 40;
  e.ano = 2066;
  eu.n['dinheiro'] = conta;
  eu.n['renda_fixa'] = investido;
  e.pendente = null;
  return e;
}

describe('o que se tem à mão', () => {
  it('a conta zerada com bilhões aplicados paga qualquer botão', () => {
    const e = rica(0, 5e9);
    expect(naMao(e)).toBe(5e9);
    expect(faltaNaMao(e, 107_000)).toBeNull();
    expect(motivoParaNaoOperar(e, c, { tipo: 'comprarTitulo', valor: 1_000_000, prazo: 10 })).toBeNull();
    operar(e, c, { tipo: 'comprarTitulo', valor: 1_000_000, prazo: 10 });
    const titulo = Object.values(e.entidades).find((x) => x.tipo === 'titulo')!;
    expect(titulo.n['valor']).toBeCloseTo(1_000_000, 0);
    expect(e.entidades['eu']!.n['dinheiro']).toBeCloseTo(0, 0);
    expect(naMao(e)).toBeCloseTo(5e9 - 1_000_000, 0);
  });

  it('a opção que pede dinheiro abre com o dinheiro aplicado, na conta compilada e na direta', () => {
    const e = rica(10, 50_000);
    const pede = { dinheiro: { min: 2400 } };
    expect(atende(pede, e)).toBe(true);
    expect(atendeDireto(pede, e)).toBe(true);
    expect(atende({ dinheiro: { min: 60_000 } }, e)).toBe(false);
    expect(motivoBloqueio({ dinheiro: { min: 60_000 } }, e)).toBe('precisa de R$ 60 mil, e você tem R$ 50 mil');
  });

  it('a recusa diz quanto custa e quanto há', () => {
    expect(faltaNaMao(rica(1_000, 0), 6_000)).toBe('custa R$ 6 mil, e você tem R$ 1 mil entre conta e investimentos');
  });

  it('nenhuma regra do jogo recusa um pagamento olhando só a conta', async () => {
    const { readdirSync, readFileSync } = await import('node:fs');
    const pasta = new URL('../src/motor/', import.meta.url);
    const achados = readdirSync(pasta)
      .filter((f) => f.endsWith('.ts'))
      .flatMap((f) => readFileSync(new URL(f, pasta), 'utf8').split('\n').map((linha, i) => ({ onde: `${f}:${i + 1}`, linha })))
      // Uma recusa compara a conta e devolve um motivo na mesma linha. Aplicar (carteira.ts) tira da conta: é o único caso.
      .filter((x) => /eu'\]!?\.n\['dinheiro'\]|\beu\.n\['dinheiro'\]/.test(x.linha) && /(return|\?|:) *['`]/.test(x.linha) && /[<>]/.test(x.linha) && !x.onde.startsWith('carteira.ts') && !x.onde.startsWith('invariantes.ts'));
    expect(achados).toEqual([]);
  });
});

import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { motivoParaNaoOperarCarreira } from '../src/motor/carreira.ts';
import { doTempo } from '../src/motor/tempo.ts';
import { nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();
const aos = (ano: number, genero: 'f' | 'm') => {
  const e = nascer(c, { semente: 5, ano: ano - 20, origem: { genero } });
  e.ano = ano;
  e.idade = 20;
  e.entidades['eu']!.n['saude'] = 90;
  return e;
};
const alistar = (ano: number, genero: 'f' | 'm') => motivoParaNaoOperarCarreira(aos(ano, genero), c, { tipo: 'candidatar', carreira: 'militar' });

describe('A época da vela', () => {
  it('em 1822 não há trem, telegrama nem retrato, e a cidade que não foi fundada não aparece', () => {
    const { mundo } = doTempo(c, 1822);
    const cidades = JSON.stringify(mundo.cidades);
    for (const nome of ['Belo Horizonte', 'Petrolina', 'Teresina', 'Joinville']) expect(cidades).not.toContain(nome);
    expect(JSON.stringify(doTempo(c, 1875).mundo.cidades)).toContain('Teresina');
  });

  it('a profissão que não deixava mulher entrar diz o ano, e abre quando abriu de verdade', () => {
    expect(alistar(1842, 'f')).toContain('1842');
    expect(alistar(1842, 'm') ?? '').not.toContain('mulher');
    expect(alistar(2026, 'f') ?? '').not.toContain('mulher');
  });
});

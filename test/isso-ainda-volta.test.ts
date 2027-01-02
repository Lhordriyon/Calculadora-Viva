import { describe, expect, it } from 'vitest';
import { voltaDe } from '../src/ui/formato.ts';
import type { Entrada, EstadoVida } from '../src/motor/tipos.ts';

const vida = (idade: number, agenda: { ano: number; origem: number | null }[]): EstadoVida => ({ idade, ano: 2040, agenda: agenda.map((a) => ({ evento: 'x', ...a })) }) as unknown as EstadoVida;
const feita = { id: 7 } as unknown as Entrada;

describe('o aviso de que a escolha ainda volta', () => {
  it('só aparece quando esta escolha deixou uma história marcada', () => {
    expect(voltaDe(vida(9, []), feita)).toBe(null);
    expect(voltaDe(vida(9, [{ ano: 2043, origem: 3 }]), feita)).toBe(null);
    expect(voltaDe(vida(9, [{ ano: 2043, origem: 7 }]), feita)).toBe('Isso ainda volta.');
  });
  it('avisa a criança quando a história só chega depois dos 18', () => {
    expect(voltaDe(vida(9, [{ ano: 2049, origem: 7 }]), feita)).toBe('Isso ainda volta, mas só depois dos 18.');
    expect(voltaDe(vida(9, [{ ano: 2049, origem: 7 }, { ano: 2041, origem: 7 }]), feita)).toBe('Isso ainda volta.');
    expect(voltaDe(vida(30, [{ ano: 2049, origem: 7 }]), feita)).toBe('Isso ainda volta.');
  });
});

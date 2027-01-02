import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

/** O que é de maior de idade não chega a quem tem menos de 18: o bar, a cerveja, o aplicativo de namoro, a tatuagem. */
const DE_ADULTO = /aplicativo de namoro|boteco|cerveja|chope|caipirinha|bar da esquina|No bar,|tatuagem|cassino/;
type Trecho = { se?: { idade?: { min?: number; max?: number } }; texto: string };
type Historia = { id: string; idade: [number, number]; apenasAgendado?: boolean; texto?: string; trechos?: Record<string, Trecho[]>; escolhas?: { texto: string }[] };

const historias = readdirSync('conteudo/storylets').filter((f) => f.endsWith('.json'))
  .flatMap((f) => JSON.parse(readFileSync(`conteudo/storylets/${f}`, 'utf8')) as Historia[])
  .filter((h) => !h.apenasAgendado && h.idade[0] < 18);

describe('antes dos 18', () => {
  it('a pergunta não fala de bar, cerveja, aplicativo de namoro nem tatuagem', () => {
    expect(historias.length).toBeGreaterThan(200);
    expect(historias.filter((h) => DE_ADULTO.test(h.texto ?? '')).map((h) => h.id)).toEqual([]);
  });
  it('a frase sorteada de adulto só existe ao lado da de quem ainda não fez 18', () => {
    const faltam = historias.flatMap((h) => Object.entries(h.trechos ?? {})
      .filter(([, ts]) => ts.some((t) => DE_ADULTO.test(t.texto) && !((t.se?.idade?.min ?? 0) >= 18)) && !ts.some((t) => (t.se?.idade?.max ?? 99) <= 17))
      .map(([nome]) => `${h.id}.${nome}`));
    expect(faltam).toEqual([]);
    const menor = historias.flatMap((h) => Object.values(h.trechos ?? {}).flat()).filter((t) => (t.se?.idade?.max ?? 99) <= 17 && DE_ADULTO.test(t.texto));
    expect(menor).toEqual([]);
  });
});

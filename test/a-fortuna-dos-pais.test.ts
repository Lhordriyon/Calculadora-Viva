/** O que a décima primeira família lida inteira mostrou (I-514): a fortuna que era dos pais, o sonho feito duas vezes e a briga de casal sem casal. */
import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { ganhar, lancar, novaEntrada } from '../src/motor/livro.ts';
import { anoDoLugar } from '../src/motor/lugar.ts';
import { apresentarStorylet, elegivel, opcoesDe } from '../src/motor/storylets.ts';
import type { EstadoVida, Mudanca } from '../src/motor/tipos.ts';
import { nascer } from '../src/motor/vida.ts';
import { chipsDe } from '../src/ui/formato.ts';

const c = carregarConteudo();
const cena = (id: string) => c.porId.get(id)!;
const texto = (e: EstadoVida, id: string, ator?: string): string => {
  apresentarStorylet(e, cena(id), ator, 'diretor', [], undefined, c);
  return e.pendente!.texto;
};
const daCasaRica = (idade: number): EstadoVida => {
  const e = nascer(c, { semente: 5, ano: 2026 });
  e.ano += idade;
  e.idade = idade;
  e.agenda = [];
  const eu = e.entidades['eu']!;
  Object.assign(eu.n, { dinheiro: 40_000, renda_fixa: 0, acoes: 0, fii: 0, dolar: 0, cripto: 0, divida: 0, estrato: 7, estrato_max: 7 });
  return e;
};
const oAno = (e: EstadoVida): Mudanca[] => {
  const reg: Mudanca[] = [];
  anoDoLugar(e, c, reg);
  return reg;
};

describe('a fortuna que era dos pais', () => {
  it('sair da casa rica não é perder dinheiro: ninguém some, porque ninguém veio por causa dele', () => {
    const e = daCasaRica(30);
    oAno(e);
    expect(e.entidades['eu']!.q['teve_dinheiro']).toBeUndefined();
    expect(e.agenda.some((a) => a.evento === 'os_amigos_de_antes')).toBe(false);
  });

  it('quem teve o dinheiro e o perdeu continua vendo a roda sumir', () => {
    const e = daCasaRica(40);
    ganhar(e, [], 'eu', 'teve_dinheiro', null);
    oAno(e);
    expect(e.agenda.some((a) => a.evento === 'os_amigos_de_antes')).toBe(true);
  });

  it('a maior faixa passa a ser a da própria pessoa: a fortuna feita aos 42 entra, e não volta', () => {
    const e = daCasaRica(30);
    oAno(e);
    e.ano++;
    e.idade++;
    oAno(e);
    const eu = e.entidades['eu']!;
    expect(eu.n['estrato_max']).toBe(eu.n['estrato']);
    e.ano += 11;
    e.idade += 11;
    eu.n['dinheiro'] = 80_000_000;
    oAno(e);
    const linha = e.historico.filter((h) => h.ref?.startsWith('lugar:') && !h.ref.startsWith('lugar:nasceu')).at(-1)!;
    expect(linha.ref).toMatch(/^lugar:marco:/);
    expect(linha.texto).not.toMatch(/voltou/);
  });
});

describe('o sonho realizado', () => {
  it('não volta à mesa como novidade', () => {
    const e = daCasaRica(66);
    const antes = opcoesDe(e, cena('e_agora_com_tudo'), undefined);
    expect(antes[0]!.disponivel).toBe(true);
    lancar(e, novaEntrada(e, { tipo: 'regra', causa: 'regra', ref: 'regra:projeto_conquista', instancia: 'projeto:volta_ao_mundo#conquista', texto: 'Você deu a volta ao mundo.' }), []);
    const depois = opcoesDe(e, cena('e_agora_com_tudo'), undefined);
    expect(depois[0]).toMatchObject({ disponivel: false, fora: true });
    expect(depois.some((o) => o.disponivel)).toBe(true);
  });
});

describe('a casa sem pai', () => {
  const conflituosa = (idade: number): EstadoVida => {
    const e = daCasaRica(idade);
    e.entidades['eu']!.t['familia'] = 'conflituosa';
    e.entidades['pai']!.q['ausente'] = { v: 1, ano: 2026, idade: 0, causa: null };
    return e;
  };
  it('tem briga ao telefone de madrugada, e não de casal', () => {
    expect(texto(conflituosa(3), 'brigas_de_madrugada')).toMatch(/telefone/);
  });
  it('não tem os pais brigando na cozinha', () => {
    expect(elegivel(cena('briga_na_cozinha'), conflituosa(8), undefined)).toBe(false);
  });
});

describe('o que se lê', () => {
  it('a compra paga com o que estava aplicado mostra o preço, e a operação da folha mostra o resgate', () => {
    const e = daCasaRica(40);
    const compra = { ...novaEntrada(e, { tipo: 'acao', causa: 'acao', ref: 'jantar', texto: 'Jantar.' }), mudancas: [{ c: 'eu.renda_fixa', d: -600 }] };
    expect(chipsDe(compra, () => undefined).map((x) => x.texto)).toEqual(['−R$ 600']);
    const resgate = { ...novaEntrada(e, { tipo: 'dinheiro', causa: 'acao', ref: 'carteira:resgatar', texto: 'Resgatou.' }), mudancas: [{ c: 'eu.renda_fixa', d: -600 }, { c: 'eu.dinheiro', d: 600 }] };
    expect(chipsDe(resgate, () => undefined).map((x) => x.texto)).toContain('resgatou R$ 600');
  });

  it('a mãe com quem se falava até uns anos atrás não tem uma foto de dez anos', () => {
    const e = daCasaRica(54);
    const mae = e.entidades['mae']!;
    mae.vivo = false;
    mae.morte = e.ano;
    Object.assign(mae.n, { sem_contato: 4, vinculo: 40, magoa: 0 });
    expect(texto(e, 'luto_de_quem_estava_longe', 'mae')).toMatch(/ia ligar/);
    mae.n['sem_contato'] = 15;
    expect(texto(e, 'luto_de_quem_estava_longe', 'mae')).toMatch(/aniversário, e nem sempre/);
  });
});

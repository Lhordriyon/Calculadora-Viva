/** Quem tem uma fortuna não vive como quem conta moeda (I-510): o emprego pequeno, a casa dos pais, o mapa e os planos da família. */
import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { mesaDePlanos } from '../src/motor/ambicoes.ts';
import { patrimonioTotal } from '../src/motor/campos.ts';
import { atende } from '../src/motor/condicoes.ts';
import { dizerQuemE } from '../src/motor/frase.ts';
import { regraDaCasa } from '../src/motor/familia.ts';
import { ganhar, perder } from '../src/motor/livro.ts';
import { opcoesDe } from '../src/motor/storylets.ts';
import { avancarAno, escolher, nascer } from '../src/motor/vida.ts';
import type { EstadoVida } from '../src/motor/tipos.ts';

const c = carregarConteudo();
function comIdade(semente: number, idade: number): EstadoVida {
  const e = nascer(c, { semente, ano: 2026 });
  while (e.vivo && e.idade < idade) {
    avancarAno(e, c);
    while (e.vivo && e.pendente) escolher(e, c, e.pendente.opcoes.findIndex((o) => o.disponivel));
  }
  return e;
}

describe('quem tem uma fortuna', () => {
  it('não segue nas entregas sem ninguém perguntar por quê', () => {
    const e = comIdade(5, 24);
    const s = c.porId.get('o_cracha_e_o_extrato')!;
    const eu = e.entidades['eu']!;
    for (const q of ['aposentado', 'profissional', 'influencer', 'empreendedor', 'socio', 'herdeiro_negocio']) perder(e, [], 'eu', q);
    ganhar(e, [], 'eu', 'entregador', null);
    eu.n['renda'] = 40_000;
    eu.n['dinheiro'] = 50_000;
    expect(atende(s.condicoes, e, undefined)).toBe(false);
    eu.n['dinheiro'] = 60_000_000;
    expect(atende(s.condicoes, e, undefined)).toBe(true);
  });

  it('não ouve que um quarto custa R$ 1,2 mil', () => {
    for (const [dinheiro, evento] of [[10_000, 'sair_de_casa'], [60_000_000, 'a_chave_no_criado_mudo']] as const) {
      const e = comIdade(3, 25);
      for (const q of ['independente', 'mora_com_pais', 'casado', 'casa_propria']) perder(e, [], 'eu', q);
      e.agenda = [];
      e.vistos = {};
      e.entidades['eu']!.n['dinheiro'] = dinheiro;
      regraDaCasa(e, c);
      expect(e.agenda.map((a) => a.evento)).toEqual([evento]);
    }
  });

  it('compra a passagem em vez de abrir a caixinha, e quem começa pelo Brasil ainda tem para onde ir', () => {
    const e = comIdade(5, 40);
    const s = c.porId.get('o_mapa_na_parede')!;
    const textos = (): string[] => opcoesDe(e, s, undefined).filter((o) => !o.fora).map((o) => o.texto);
    e.entidades['eu']!.n['dinheiro'] = 60_000_000;
    expect(patrimonioTotal(e)).toBeGreaterThan(2e6);
    expect(textos().join()).not.toMatch(/Juntar|cartão/);
    expect(textos().join()).toMatch(/mais longe/);
    for (const id of ['o_alfinete_de_longe', 'o_ultimo_alfinete', 'o_carrinho_de_novo']) expect(c.porId.has(id)).toBe(true);
  });

  it('não tem filho juntando moeda para a entrada da casa', () => {
    let filhos = 0;
    for (let s = 1; s <= 40 && filhos < 3; s++) {
      const e = comIdade(s, 60);
      const filho = Object.values(e.entidades).find((x) => /^filho\d*$/.test(x.id) && x.vivo !== false && e.ano - (x.nascimento ?? e.ano) >= 25);
      if (!e.vivo || !filho) continue;
      filhos++;
      e.entidades['eu']!.n['dinheiro'] = 900_000_000;
      expect(mesaDePlanos(e, c, filho).map((p) => p.id)).not.toEqual(expect.arrayContaining(['casa']));
      expect(mesaDePlanos(e, c, filho).map((p) => p.id)).not.toContain('poupar');
    }
    expect(filhos).toBeGreaterThan(0);
  });
});

describe('o que a leitura de duas vidas mostrou (I-511)', () => {
  it('diz quem é a pessoa na primeira vez que o nome aparece, e não mexe na fala, no artigo nem no que já foi dito', () => {
    const f = (texto: string): string => dizerQuemE(texto, 'amigo', 'Francisco', 'seu amigo Francisco');
    expect(f('Você contou para Francisco a decisão.')).toBe('Você contou para seu amigo Francisco a decisão.');
    expect(f('Francisco chegou. Francisco riu.')).toBe('Seu amigo Francisco chegou. Francisco riu.');
    for (const igual of ['O Francisco chegou.', 'A mensagem dizia "Francisco, vem".', 'Seu amigo Francisco chegou.', 'Você viu São Franciscozinho.']) expect(f(igual)).toBe(igual);
    expect(dizerQuemE('Cecília riu.', 'mae', 'Cecília', 'sua mãe Cecília')).toBe('Cecília riu.');
  });

  it('a família não tem o nome dos vizinhos de sempre', () => {
    for (const nome of ['Helena', 'Caio', 'Joana']) expect([...c.mundo.nomes.f, ...c.mundo.nomes.m]).not.toContain(nome);
  });

  it('o que tem hora vem marcado: a roda que some, a casa dos pais, a placa do lugar', () => {
    for (const id of ['os_amigos_de_antes', 'casa_dos_pais', 'a_placa_ainda_torta']) expect(c.porId.get(id)?.apenasAgendado).toBe(true);
    let casas = 0;
    for (let s = 1; s <= 30; s++) {
      const e = comIdade(s, 95);
      const casa = e.historico.find((h) => h.ref === 'casa_dos_pais');
      if (!casa) continue;
      casas++;
      const ultimo = Math.max(...['mae', 'pai'].map((p) => e.entidades[p]!.morte ?? 0));
      expect(casa.ano - ultimo).toBeLessThanOrEqual(6);
    }
    expect(casas).toBeGreaterThan(5);
  });
});

/**
 * O tamanho do dinheiro na vida de quem ganha bem: a hora extra, o aumento, o que se guarda e a aposentadoria seguem o
 * salário, e o que é de quem vive apertado (o bico, a fila do SUS) não chega a quem tem de sobra.
 */
import { describe, expect, it } from 'vitest';
import { conteudo } from '../src/conteudo.ts';
import { custoDoPlano, mesaDePlanos } from '../src/motor/ambicoes.ts';
import { lerCaminho } from '../src/motor/campos.ts';
import { atende } from '../src/motor/condicoes.ts';
import { aplicarEfeitos } from '../src/motor/efeitos.ts';
import { aplicarStorylet } from '../src/motor/storylets.ts';
import type { EstadoVida, Mudanca, Qualidade } from '../src/motor/tipos.ts';
import { nascer } from '../src/motor/vida.ts';

const c = conteudo;
const marca = (e: EstadoVida): Qualidade => ({ v: 1, ano: e.ano, idade: e.idade, causa: null });

function adulto(renda: number, dinheiro = 50_000): EstadoVida {
  const e = nascer(c, { semente: 11, ano: 2026 });
  e.idade = 40;
  e.ano += 40;
  const eu = e.entidades['eu']!;
  Object.assign(eu.n, { renda, dinheiro });
  eu.t['ocupacao'] = 'programador';
  eu.q['clt'] = marca(e);
  return e;
}

const ganhoNaConta = (e: EstadoVida, id: string): number => {
  const antes = e.entidades['eu']!.n['dinheiro']!;
  aplicarStorylet(e, c, c.porId.get(id)!, undefined, 'acao');
  return e.entidades['eu']!.n['dinheiro']! - antes;
};

describe('o dinheiro segue o tamanho do salário', () => {
  it('a hora extra de quem ganha dez vezes mais vale dez vezes mais', () => {
    const comum = ganhoNaConta(adulto(60_000), 'hora_extra');
    expect(comum).toBeGreaterThan(4000);
    expect(ganhoNaConta(adulto(600_000), 'hora_extra') / comum).toBeCloseTo(10, 0);
  });

  it('o aumento escrito para um salário comum vale a mesma proporção num salário grande, com teto', () => {
    const aumento = (renda: number, d: number): number => {
      const e = adulto(renda);
      const reg: Mudanca[] = [];
      aplicarEfeitos(e, c, { renda: d }, { origem: 0, ator: undefined, reg, valores: {} });
      return e.entidades['eu']!.n['renda']! - renda;
    };
    expect(aumento(40_000, 6000)).toBe(6000);
    expect(aumento(1_200_000, 6000)).toBe(120_000);
    // Nem todo aumento escrito vira o dobro do salário de quem já ganha muito.
    expect(aumento(1_200_000, 60_000)).toBe(180_000);
    expect(aumento(1_200_000, -6000)).toBe(-120_000);
  });

  it('quem tem muito parado na conta não separa só R$ 2 mil', () => {
    const e = adulto(600_000, 1_000_000);
    aplicarStorylet(e, c, c.porId.get('guardar_dinheiro')!, undefined, 'acao');
    expect(lerCaminho(e, 'eu.investido')).toBeGreaterThanOrEqual(290_000);
    expect(e.entidades['eu']!.n['dinheiro']!).toBeGreaterThanOrEqual(690_000);
  });

  it('a aposentadoria sai da média dos salários: do mínimo ao teto do INSS, e mais no serviço público', () => {
    expect(lerCaminho(adulto(18_000), 'eu.beneficio')).toBe(20_000);
    expect(lerCaminho(adulto(60_000), 'eu.beneficio')).toBe(48_000);
    expect(lerCaminho(adulto(2_400_000), 'eu.beneficio')).toBe(98_000);
    const servidor = adulto(300_000);
    servidor.entidades['eu']!.q['servidor'] = marca(servidor);
    // Quem acabou de passar no concurso se aposenta pelo INSS; com vinte anos de serviço, a pensão é a inteira (I-491).
    expect(lerCaminho(servidor, 'eu.beneficio')).toBe(98_000);
    servidor.entidades['eu']!.q['servidor']!.idade = 20;
    expect(lerCaminho(servidor, 'eu.beneficio')).toBe(210_000);
  });

  it('o bico é de quem precisa dele', () => {
    const bico = c.porId.get('bico_adulto')!;
    expect(atende(bico.condicoes, adulto(30_000))).toBe(true);
    expect(atende(bico.condicoes, adulto(900_000))).toBe(false);
  });
});

describe('quem se aposentou não exerce o ofício', () => {
  it('`carreira`, numa condição, é o ofício de hoje', () => {
    const e = adulto(100_000);
    e.entidades['eu']!.t['carreira'] = 'medico';
    expect(atende({ carreira: ['medico'] }, e)).toBe(true);
    e.entidades['eu']!.q['aposentado'] = marca(e);
    expect(atende({ carreira: ['medico'] }, e)).toBe(false);
    expect(lerCaminho(e, 'eu.carreira')).toBe('medico');
  });
});

describe('os planos das pessoas cabem no bolso delas', () => {
  it('quem tem de sobra não junta para a casa própria, e quem já tem um negócio não abre o primeiro', () => {
    const e = adulto(60_000);
    const mae = e.entidades['mae']!;
    mae.vivo = true;
    mae.nascimento = e.ano - 50;
    const planos = (): string[] => mesaDePlanos(e, c, mae).map((p) => p.id);
    mae.n['dinheiro'] = 5000;
    mae.t['ocupacao'] = 'professora';
    expect(planos()).toEqual(expect.arrayContaining(['casa', 'poupar', 'oficina']));
    mae.n['dinheiro'] = 20 * custoDoPlano(e, c.frentes.planos.find((p) => p.id === 'casa')!);
    mae.t['ocupacao'] = 'dona de uma rede de academias';
    const rica = planos();
    for (const id of ['casa', 'poupar', 'oficina']) expect(rica).not.toContain(id);
  });
});

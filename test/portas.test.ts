/** A casa de portas diferentes (1.114, I-560): quem mora com você responde por si, e quem sai para de dividir a conta. */
import { describe, expect, it } from 'vitest';
import { conteudo as c } from '../src/conteudo.ts';
import { lerCaminho, portaDe } from '../src/motor/campos.ts';
import { pessoaDoTrabalho } from '../src/motor/familia.ts';
import { conferirEstado } from '../src/motor/invariantes.ts';
import { ganhar, lancar, novaEntrada } from '../src/motor/livro.ts';
import { operarMudanca, previaDaMudanca } from '../src/motor/mudanca.ts';
import { anoDaCasa, dividirACasa } from '../src/motor/portas.ts';
import { apresentarStorylet } from '../src/motor/storylets.ts';
import type { Entidade, EstadoVida, Mudanca } from '../src/motor/tipos.ts';
import { escolher, nascer } from '../src/motor/vida.ts';

function adulto(semente = 5): EstadoVida {
  const e = nascer(c, { semente, ano: 2026 });
  e.idade = 40;
  e.ano += 40;
  e.agenda = [];
  Object.assign(e.entidades['eu']!.n, { renda: 60_000, custo: 30_000 });
  e.entidades['eu']!.t['ocupacao'] = 'padeiro';
  for (const id of Object.keys(e.entidades)) if (['pai', 'avo', 'irmao', 'irmao2', 'irmao3', 'amor', 'amigo'].includes(id)) delete e.entidades[id];
  const mae = e.entidades['mae']!;
  Object.assign(mae, { vivo: true, nascimento: e.ano - 70 });
  Object.assign(mae.n, { saude: 80, sem_contato: 0 });
  mae.q = {};
  const amigo: Entidade = { ...pessoaDoTrabalho(e, c, 'colega', 'padeiro'), id: 'amigo', nome: 'Caio' };
  amigo.nascimento = e.ano - 40;
  Object.assign(amigo.n, { vinculo: 60, confianca: 60, magoa: 0 });
  e.entidades['amigo'] = amigo;
  return e;
}
/** Uma mudança de estado com causa, como as cenas fazem. */
function anotar(e: EstadoVida, faz: (reg: Mudanca[], id: number) => void): void {
  const h = novaEntrada(e, { tipo: 'regra', causa: 'regra', ref: 'teste', texto: '', calada: true });
  const reg: Mudanca[] = [];
  faz(reg, h.id);
  lancar(e, h, reg);
}
const sentir = (e: EstadoVida, id: string, bem: boolean): void => {
  Object.assign(e.entidades[id]!.n, bem ? { vinculo: 100, confianca: 100, magoa: 0 } : { vinculo: 10, confianca: 10, magoa: 30 });
};
function responder(e: EstadoVida, id: string, comeco: string, ator: string): string {
  apresentarStorylet(e, c.porId.get(id)!, ator, 'diretor', [], undefined, c);
  const i = e.pendente!.opcoes.findIndex((o) => o.texto.startsWith(comeco));
  expect(e.pendente!.opcoes[i]?.disponivel).toBe(true);
  escolher(e, c, i);
  return e.historico.findLast((h) => h.ref === id)!.resultado ?? '';
}

describe('cada morador responde por si', () => {
  it('o que a pessoa quer da casa vem do jeito dela, e o corpo passa na frente', () => {
    const e = adulto();
    const mae = e.entidades['mae']!;
    for (const [traco, porta] of [['rigido', 'privacidade'], ['carinhoso', 'cuidado'], ['trabalhador', 'endereco']] as const) {
      mae.t['traco'] = traco;
      expect(portaDe(e, mae)).toBe(porta);
      expect(lerCaminho(e, 'mae.porta')).toBe(porta);
    }
    mae.n['saude'] = 30;
    expect(portaDe(e, mae)).toBe('cuidado');
  });

  it('sem o sim, a mudança dela não acontece: a prévia avisa e a cidade nova cumpre', () => {
    for (const quer of [true, false]) {
      const e = adulto();
      e.entidades['mae']!.t['traco'] = quer ? 'carinhoso' : 'trabalhador';
      sentir(e, 'mae', quer);
      anotar(e, (reg, id) => ganhar(e, reg, 'mae', 'mora_junto', id));
      const destino = e.entidades['lugar']!.nome === 'Recife' ? 'Curitiba' : 'Recife';
      const p = previaDaMudanca(e, c, destino)!;
      expect(p.casa).toHaveLength(1);
      expect(p.casa[0]!.vai).toBe(quer);
      expect(p.vao.includes('mae')).toBe(quer);
      expect(p.ficam.includes('mae')).toBe(!quer);
      let texto = '';
      anotar(e, (reg, id) => { texto = operarMudanca(e, c, { tipo: 'mudar_cidade', cidade: destino }, reg, id).texto; });
      const mae = e.entidades['mae']!;
      expect(texto).toContain(`${mae.nome} ${quer ? 'foi junto' : 'não quis ir'}`);
      expect(Boolean(mae.q['mora_junto'])).toBe(quer);
      expect(Boolean(mae.q['mora_longe'])).toBe(!quer);
    }
  });

  it('convidar para morar junto também espera o sim', () => {
    for (const quer of [true, false]) {
      const e = adulto();
      sentir(e, 'mae', quer);
      e.entidades['mae']!.n['magoa'] = quer ? 0 : 60;
      responder(e, 'mae_quer_morar_junto', 'Levar', 'mae');
      expect(Boolean(e.entidades['mae']!.q['mora_junto'])).toBe(quer);
      expect(Boolean(e.entidades['mae']!.q['por_perto'])).toBe(!quer);
    }
  });
});

describe('dividir a casa', () => {
  const dividindo = (): EstadoVida => {
    const e = adulto();
    anotar(e, (reg, id) => { expect(dividirACasa(e, reg, id)).toBe('Caio'); });
    return e;
  };

  it('quem não fala com você não divide o aluguel', () => {
    const e = adulto();
    anotar(e, (reg, id) => {
      ganhar(e, reg, 'amigo', 'rompido', id);
      expect(dividirACasa(e, reg, id)).toBe('');
    });
    expect(e.entidades['amigo']!.q['divide_a_casa']).toBeUndefined();
  });

  it('a saída acaba com a divisão dali em diante e não mexe no que já foi pago', () => {
    const e = dividindo();
    e.ano += 3;
    e.idade += 3;
    const eu = e.entidades['eu']!;
    // O recorte da vida tira gente do estado: o que se confere é que a cena não estragou nada a mais.
    const deAntes = conferirEstado(e, c);
    const [dinheiro, custo, antes] = [eu.n['dinheiro'], eu.n['custo']!, JSON.stringify(e.historico)];
    const n = e.historico.length;
    responder(e, 'a_mala_na_sala', 'Ficar com a casa', 'amigo');
    expect(eu.n['custo']).toBe(custo + 14_400);
    expect(eu.n['dinheiro']).toBe(dinheiro);
    expect(e.entidades['amigo']!.q['divide_a_casa']).toBeUndefined();
    expect(JSON.stringify(e.historico.slice(0, n))).toBe(antes);
    expect(conferirEstado(e, c)).toEqual(deAntes);
  });

  it('quem combinou a casa avisa antes, e quem casa deixa de dividir sem cobrança', () => {
    const e = dividindo();
    responder(e, 'a_porta_do_quarto', 'Combinar', 'amigo');
    apresentarStorylet(e, c.porId.get('a_mala_na_sala')!, 'amigo', 'diretor', [], undefined, c);
    expect(e.pendente!.texto).toContain('como vocês combinaram');
    e.pendente = null;
    const custo = e.entidades['eu']!.n['custo'];
    anotar(e, (reg, id) => ganhar(e, reg, 'eu', 'casado', id));
    anoDaCasa(e, c, () => 0);
    expect(e.entidades['amigo']!.q['divide_a_casa']).toBeUndefined();
    expect(e.entidades['eu']!.n['custo']).toBe(custo);
    expect(e.agenda.some((a) => a.evento === 'a_mala_na_sala')).toBe(false);
  });

  it('quem mora com você e não precisa de cuidado pode querer a própria casa', () => {
    const e = adulto();
    anotar(e, (reg, id) => ganhar(e, reg, 'mae', 'mora_junto', id));
    e.ano += 3;
    e.idade += 3;
    e.entidades['mae']!.t['traco'] = 'carinhoso';
    anoDaCasa(e, c, () => 0);
    expect(e.agenda).toEqual([]);
    e.entidades['mae']!.t['traco'] = 'rigido';
    anoDaCasa(e, c, () => 0);
    expect(e.agenda.map((a) => a.evento)).toEqual(['a_casa_de_quem_mora_com_voce']);
    const custo = e.entidades['eu']!.n['custo']!;
    responder(e, 'a_casa_de_quem_mora_com_voce', 'Ajudar', 'mae');
    expect(e.entidades['mae']!.q['mora_junto']).toBeUndefined();
    expect(e.entidades['eu']!.n['custo']).toBe(custo - 6_000);
  });
});

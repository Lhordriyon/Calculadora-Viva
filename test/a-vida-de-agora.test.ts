import { describe, expect, it } from 'vitest';
import { carregarConteudo } from '../scripts/disco.ts';
import { lerCaminho } from '../src/motor/campos.ts';
import { ganhar } from '../src/motor/livro.ts';
import { ANOS_INELEGIVEL, inelegivel, motivoParaNaoOperarPoder } from '../src/motor/poder.ts';
import { esperasDe, motivoParaNaoResponder } from '../src/motor/prazos.ts';
import { aplicarEscolha, aplicarStorylet, opcoesDe } from '../src/motor/storylets.ts';
import type { EstadoVida } from '../src/motor/tipos.ts';
import { avancarAno, escolher, nascer } from '../src/motor/vida.ts';

const c = carregarConteudo();
function ate(semente: number, idade: number): EstadoVida {
  for (let s = semente; ; s += 1000) {
    const e = nascer(c, { semente: s, ano: 2026 });
    while (e.vivo && e.idade < idade) if (e.pendente) escolher(e, c, Math.max(0, e.pendente.opcoes.findIndex((o) => o.disponivel))); else avancarAno(e, c);
    if (e.vivo) return e;
  }
}
const cena = (id: string) => c.porId.get(id)!;

describe('a cena olha a vida de agora (I-518)', () => {
  it('o bebê que nasce não olha dentro do próprio berço', () => {
    let vistos = 0;
    for (let s = 1; s <= 60 && vistos < 3; s++) {
      const e = ate(s, 34);
      const antes = Object.values(e.entidades).filter((x) => /^filho/.test(x.id) && x.vivo !== false);
      if (!antes.length || !e.entidades['amor'] || e.entidades['amor']!.vivo === false) continue;
      const idade = Math.max(...antes.map((x) => x.nascimento!));
      const cacula = antes.find((x) => x.nascimento === idade)!;
      const h = aplicarEscolha(e, c, cena('mais_um_filho'), 0, { tipo: 'npc', ref: 'mais_um_filho', instancia: 'mais_um_filho#amor', texto: '', opcao: '', ator: 'amor' });
      const novo = Object.values(e.entidades).find((x) => /^filho/.test(x.id) && x.nascimento === e.ano)!;
      if (/olhou dentro do berço/.test(h.resultado!)) {
        vistos++;
        expect(h.resultado).toContain(`${cacula.nome} olhou dentro do berço`);
        expect(h.resultado).not.toContain(`${novo.nome} olhou`);
      }
    }
    expect(vistos).toBeGreaterThan(0);
  });

  it('quem foi condenado fica oito anos fora da urna, na folha e na cena', () => {
    const e = ate(5, 34);
    const eu = e.entidades['eu']!;
    delete eu.q['condenado'];
    expect(inelegivel(e)).toBeNull();
    ganhar(e, [], 'eu', 'condenado', null);
    expect(inelegivel(e)).toMatch(/direitos políticos/);
    const urna = opcoesDe(e, cena('vereador'), undefined).find((o) => /campanha/.test(o.texto))!;
    expect(urna.disponivel).toBe(false);
    e.ano += ANOS_INELEGIVEL;
    expect(inelegivel(e)).toBeNull();
  });

  it('quem deixou a eleição para a próxima não se candidata no mesmo ano', () => {
    const e = ate(5, 38);
    e.ano += (4 - (e.ano % 4)) % 4;
    const eu = e.entidades['eu']!;
    delete eu.q['condenado'];
    delete eu.t['cargo'];
    eu.n['influencia'] = 90;
    eu.n['dinheiro'] = 5e6;
    const op = { tipo: 'candidatarCargo', cargo: 'vereador' } as never;
    expect(motivoParaNaoOperarPoder(e, c, op)).toBeNull();
    aplicarEscolha(e, c, cena('a_urna_do_sonho'), 2, { tipo: 'evento', ref: 'a_urna_do_sonho', instancia: 'a_urna_do_sonho', texto: '', opcao: '' });
    expect(motivoParaNaoOperarPoder(e, c, op)).toMatch(/fora desta eleição/);
  });

  it('o elevador e o vizinho de cima são de quem mora em prédio', () => {
    const e = ate(5, 40);
    for (const b of Object.values(e.entidades)) if (b.tipo === 'bem') delete b.q['moradia'];
    e.entidades['eu']!.n['classe_origem'] = 2;
    delete e.entidades['eu']!.t['cargo'];
    expect(lerCaminho(e, 'eu.em_predio')).toBe(1);
    e.entidades['eu']!.t['cargo'] = 'presidente';
    expect(lerCaminho(e, 'eu.em_predio')).toBe(0);
  });

  it('a morte de repente não tem despedida na cama, e a cheia só leva quem mora aqui', () => {
    const deRepente = c.mundo.mortesPersonagem.filter((m) => /infarto|derrame|atropel|bala perdida|assalto|estrada/.test(m.texto));
    expect(deRepente.length).toBeGreaterThan(4);
    for (const m of deRepente) expect(m.se?.['ator.doente'], m.texto).toBe(false);
    expect(c.mundo.mortesPersonagem.find((m) => /cheia/.test(m.texto))!.se?.semMarcas).toContain('ator.mora_longe');
  });

  it('a culpa do trabalho não fala de quem morreu', () => {
    const e = ate(5, 40);
    const eu = e.entidades['eu']!;
    delete eu.q['remorso'];
    ganhar(e, [], 'eu', 'culpa_do_oficio', null);
    const h = aplicarEscolha(e, c, cena('remorso_aperta'), 2, { tipo: 'evento', ref: 'remorso_aperta', instancia: 'remorso_aperta', texto: '', opcao: '' });
    expect(h.resumo).toMatch(/erro no trabalho/);
  });

  it('o prazo vencido não aceita mais resposta, mesmo com o silêncio na fila', () => {
    const e = ate(5, 34);
    e.agenda.push({ evento: 'a_pergunta_que_ninguem_repetiu', ano: e.ano, origem: null, ator: 'amor', responde: 'amor_quer_casar' });
    expect(esperasDe(e, c).some((x) => x.evento === 'amor_quer_casar')).toBe(true);
    e.ano++;
    expect(esperasDe(e, c).some((x) => x.evento === 'amor_quer_casar')).toBe(false);
    // A fila remarca o silêncio para o ano seguinte, e o prazo combinado continua o mesmo.
    const item = e.agenda.at(-1)!;
    item.desde = item.ano;
    item.ano = e.ano + 1;
    expect(esperasDe(e, c).some((x) => x.evento === 'amor_quer_casar')).toBe(false);
    expect(motivoParaNaoResponder(e, c, { tipo: 'responder', evento: 'amor_quer_casar' } as never)).toMatch(/ninguém espera/);
  });

  it('a pelada do bairro não aproxima o amigo que mora longe', () => {
    const e = ate(5, 34);
    const amigo = e.entidades['amigo']!;
    amigo.vivo = true;
    amigo.n['vinculo'] = 50;
    ganhar(e, [], 'amigo', 'mora_longe', null);
    aplicarStorylet(e, c, cena('pelada'), undefined, 'acao');
    expect(amigo.n['vinculo']).toBe(50);
    delete amigo.q['mora_longe'];
    aplicarStorylet(e, c, cena('pelada'), undefined, 'acao');
    expect(amigo.n['vinculo']).toBeGreaterThan(50);
  });
});

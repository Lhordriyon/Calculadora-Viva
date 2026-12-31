/**
 * A casa de portas diferentes (I-560): quem mora com quem joga tem um jeito próprio de morar (a porta fechada, alguém
 * por perto, ou o endereço) e responde por si. Sem o sim da pessoa, ela não se muda. Quem divide o aluguel pode ir
 * embora: a divisão acaba daquele dia em diante, e o que já foi pago continua pago.
 */
import { idadeDe, portaDe } from './campos.ts';
import type { Conteudo } from './conteudo.ts';
import { decidir, porqueDaResposta } from './decisao.ts';
import { ganhar, lancar, novaEntrada, perder } from './livro.ts';
import { moraJunto } from './relacoes.ts';
import type { Entidade, EstadoVida, Mudanca } from './tipos.ts';

/** A marca de quem divide o aluguel com quem joga. */
export const DIVIDE = 'divide_a_casa';
const CENA_DA_PORTA = 'a_porta_do_quarto';
const CENA_DA_MALA = 'a_mala_na_sala';
const CENA_DA_CASA_DELA = 'a_casa_de_quem_mora_com_voce';
/** Quanto trocar de cidade pesa contra, pelo que a pessoa quer: quem precisa de cuidado vai atrás de quem cuida; quem quer o endereço fica. */
const TROCAR_DE_CIDADE = { cuidado: 0.4, privacidade: -0.9, endereco: -1.8 } as const;
/** Por ano, a chance de quem divide a casa sair dela; menos se vocês combinaram, mais se ninguém ouviu o que a pessoa pediu. */
const SAIR = { combinou: 0.06, comum: 0.16, magoa: 0.35 } as const;
/** Por ano, a chance de quem mora com você e não precisa de cuidado querer a própria casa, depois destes anos. */
const CASA_PROPRIA_DELA = { chance: 0.12, anos: 2 } as const;

export interface QuemMora {
  quem: string;
  vai: boolean;
  porque: string;
  entrada?: number;
}

/** Os adultos que você levou para morar com você, cada um com a resposta à mudança: a prévia mostra, e a mudança cumpre. */
export function respostasDaCasa(e: EstadoVida, c: Conteudo): QuemMora[] {
  if (e.idade < 18) return [];
  return ['mae', 'pai', 'avo'].flatMap((id) => {
    const en = e.entidades[id];
    if (!en || en.vivo === false || en.q['mora_longe'] || !moraJunto(e, en)) return [];
    const d = decidir(e, c, id, 'aceitar', undefined, TROCAR_DE_CIDADE[portaDe(e, en)]);
    const vai = d.chance >= 0.5;
    const pq = porqueDaResposta(e, c, id, 'aceitar', d, vai);
    return [{ quem: id, vai, porque: pq.texto, ...(pq.entrada !== undefined ? { entrada: pq.entrada } : {}) }];
  });
}

/** Quem pode dividir a casa: o amigo adulto, daqui, que fala com você. */
const podeDividir = (e: EstadoVida, en: Entidade | undefined): en is Entidade =>
  Boolean(en) && en!.vivo !== false && idadeDe(e, en!) >= 18 && !['rompido', 'encerrou', 'mora_longe', 'ausente'].some((q) => en!.q[q]);

/** Dividir o aluguel: o amigo que aceita entra com a metade dele. Devolve o nome de quem veio, ou vazio. */
export function dividirACasa(e: EstadoVida, reg: Mudanca[], origem: number): string {
  const amigo = e.entidades['amigo'];
  if (!podeDividir(e, amigo) || (amigo.n['magoa'] ?? 0) > 20) return '';
  ganhar(e, reg, 'amigo', DIVIDE, origem);
  if (!e.agenda.some((a) => a.evento === CENA_DA_PORTA)) e.agenda.push({ evento: CENA_DA_PORTA, ano: e.ano + 1, origem, ator: 'amigo' });
  return amigo.nome;
}

/** O ano da casa: a divisão acaba quando um dos dois sai, e quem mora com você pode querer a própria porta. */
export function anoDaCasa(e: EstadoVida, c: Conteudo, sorte: () => number): void {
  const eu = e.entidades['eu']!;
  const amigo = e.entidades['amigo'];
  const divide = amigo?.q[DIVIDE];
  if (amigo && divide) {
    const saiuVoce = ['casado', 'casa_propria', 'mora_com_pais'].some((q) => eu.q[q]) || amigo.q['mora_longe'];
    if (saiuVoce || !podeDividir(e, amigo)) {
      const h = novaEntrada(e, { tipo: 'regra', causa: 'regra', ref: 'fim_da_divisao', texto: '', calada: true, ...(divide.causa !== null ? { causas: [divide.causa] } : {}) });
      const reg: Mudanca[] = [];
      perder(e, reg, 'amigo', DIVIDE);
      lancar(e, h, reg);
      e.agenda = e.agenda.filter((a) => a.evento !== CENA_DA_PORTA && a.evento !== CENA_DA_MALA);
    } else if (e.ano - divide.ano >= 2 && c.porId.has(CENA_DA_MALA) && !e.agenda.some((a) => a.evento === CENA_DA_MALA)) {
      const chance = amigo.q['combinou_a_casa'] ? SAIR.combinou : (amigo.n['magoa'] ?? 0) >= 8 ? SAIR.magoa : SAIR.comum;
      if (sorte() < chance) e.agenda.push({ evento: CENA_DA_MALA, ano: e.ano, origem: divide.causa, ator: 'amigo' });
    }
  }
  if (e.idade < 20 || !c.porId.has(CENA_DA_CASA_DELA) || e.agenda.some((a) => a.evento === CENA_DA_CASA_DELA)) return;
  for (const id of ['mae', 'pai', 'avo']) {
    const en = e.entidades[id];
    const q = en?.q['mora_junto'];
    if (!en || en.vivo === false || !q || !moraJunto(e, en) || e.ano - q.ano < CASA_PROPRIA_DELA.anos || en.q['mora_longe'] || e.vistos[`${CENA_DA_CASA_DELA}#${id}`] || portaDe(e, en) === 'cuidado') continue;
    if (sorte() < CASA_PROPRIA_DELA.chance) {
      e.agenda.push({ evento: CENA_DA_CASA_DELA, ano: e.ano, origem: q.causa, ator: id });
      return;
    }
  }
}

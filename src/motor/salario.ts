/**
 * O que a empresa paga a quem é dono (I-214): o salário, que quem joga escolhe (com ou sem conselho), e o bônus dos anos
 * bons, que ele aceita, divide, deixa na empresa ou manda para a pesquisa. A conta do salário é de mandato-sisic.ts ›
 * remunerar, no ano de cada empresa; aqui ficam a escolha, a oferta do bônus e o que cada resposta muda.
 */
import { empresasDe, donaDe } from './campos.ts';
import { movimentar } from './economia.ts';
import { decisao, livreDe, num, porNum } from './frentes.ts';
import { definirNumero, definirTexto, lancar, novaEntrada, somar } from './livro.ts';
import { sisicAtivo } from './mandato-sisic.ts';
import { formatarDinheiro as reais } from './texto.ts';
import type { Entidade, EstadoVida, Mudanca } from './tipos.ts';

export const SALARIOS_DO_DONO = [0, 3, 8, 15, 25] as const;
/** A parte do lucro que vira salário, em %: a escolhida ou, sem escolha, a de sempre do conselho. */
export function salarioDoDono(e: EstadoVida): number {
  const t = e.entidades['eu']?.t['ft_salario'];
  return t ? Number(t) || 0 : sisicAtivo(e) ? 8 : 0;
}

export const RESPOSTAS_AO_BONUS = {
  aceitar: { nome: 'Aceitar', frase: 'Vai para a sua conta. A equipe fica sabendo, sempre fica.' },
  equipe: { nome: 'Dividir com a equipe', frase: 'Qualidade e marca sobem, e quem trabalha lá não esquece.' },
  empresa: { nome: 'Deixar na empresa', frase: 'O dinheiro vira melhoria: a concorrência perde terreno.' },
  ciencia: { nome: 'Mandar para a pesquisa', frase: 'Soma na verba de pesquisa do ano que vem.' },
} as const;
export type RespostaAoBonus = keyof typeof RESPOSTAS_AO_BONUS;

export interface Bonus {
  empresa: Entidade;
  valor: number;
}
/** O bônus que está na mesa neste ano. */
export function bonusNaMesa(e: EstadoVida): Bonus | null {
  const eu = e.entidades['eu']!;
  if ((eu.n['fr_bonus_ano'] ?? 0) !== e.ano) return null;
  const empresa = empresasDe(e).find((x) => x.id === eu.t['ft_bonus_de']);
  const valor = Math.min(eu.n['fr_bonus'] ?? 0, empresa ? livreDe(e, empresa) : 0);
  return empresa && valor >= 1 ? { empresa, valor } : null;
}

/** No ano em que o lucro bate o melhor ano, a empresa oferece bônus. Sem resposta, o dinheiro fica nela. */
export function anoDoSalario(e: EstadoVida): void {
  const eu = e.entidades['eu']!;
  if (e.idade < 18) return;
  const emp = empresasDe(e)
    .filter((x) => donaDe(x) === 'eu' && !x.t['pais'])
    .sort((a, b) => (b.n['lucro'] ?? 0) - (a.n['lucro'] ?? 0))[0];
  if (!emp) return;
  const lucro = emp.n['lucro'] ?? 0;
  const melhor = eu.n['fr_melhor_lucro'] ?? 0;
  if (lucro < 60_000 || lucro <= melhor * 1.1 || e.ano - (eu.n['fr_bonus_ano'] ?? 0) < 2) return;
  const valor = Math.round(Math.min(lucro * 0.12, livreDe(e, emp) * 0.25));
  if (valor < 1000) return;
  const reg: Mudanca[] = [];
  definirNumero(e, reg, 'eu', 'fr_melhor_lucro', Math.round(lucro));
  definirNumero(e, reg, 'eu', 'fr_bonus', valor);
  definirNumero(e, reg, 'eu', 'fr_bonus_ano', e.ano);
  definirTexto(e, reg, 'eu', 'ft_bonus_de', emp.id);
  lancar(e, novaEntrada(e, { tipo: 'regra', causa: 'regra', ref: 'frente:oferta_de_bonus', texto: `${emp.nome} teve o melhor ano da história dela e ofereceu a você um bônus de ${reais(valor)}. A resposta está na folha Dinheiro.`, resumo: `${emp.nome} ofereceu um bônus a você`, causas: decisao(e, 'negocio:*', 'empresa:*', 'unidade:*') }), reg);
}

export function responderAoBonus(e: EstadoVida, reg: Mudanca[], resposta: RespostaAoBonus): { texto: string; resumo: string } {
  const { empresa, valor } = bonusNaMesa(e)!;
  definirNumero(e, reg, 'eu', 'fr_bonus', 0);
  const gestor = e.entidades['gestor'];
  const comGestor = gestor && gestor.vivo !== false;
  if (resposta === 'aceitar') {
    somar(e, reg, empresa.id, 'caixa', -valor, 'bonus', 'eu');
    movimentar(e, reg, { dinheiro: valor, contraparte: empresa.id }, 'eu', 'bonus');
    somar(e, reg, empresa.id, 'marca', -1);
    // Com dívida no banco, o bônus do dono é a conversa do café.
    const divida = (empresa.n['divida'] ?? 0) > valor;
    if (divida && comGestor) somar(e, reg, 'gestor', 'magoa', 8);
    return { texto: `Você aceitou o bônus de ${reais(valor)}.${divida ? ' A empresa ainda deve ao banco, e o café da copa ficou mais quieto.' : ' Foi um bom ano, e você estava lá.'}`, resumo: 'aceitou o bônus da empresa' };
  }
  if (resposta === 'equipe') {
    somar(e, reg, empresa.id, 'caixa', -valor, 'bonus', 'mercado');
    if (empresa.n['qualidade'] !== undefined) somar(e, reg, empresa.id, 'qualidade', Math.min(4, 100 - empresa.n['qualidade']!));
    if (empresa.n['marca'] !== undefined) somar(e, reg, empresa.id, 'marca', Math.min(3, 100 - empresa.n['marca']!));
    if (comGestor) {
      somar(e, reg, 'gestor', 'vinculo', 6);
      somar(e, reg, 'gestor', 'confianca', 5);
    }
    return { texto: `Você dividiu os ${reais(valor)} com quem trabalha na ${empresa.nome}. Teve gente que conferiu o extrato três vezes.`, resumo: 'dividiu o bônus com a equipe' };
  }
  if (resposta === 'empresa') {
    somar(e, reg, empresa.id, 'caixa', -valor, 'melhoria', 'mercado');
    if (empresa.n['concorrente'] !== undefined) somar(e, reg, empresa.id, 'concorrente', -4);
    if (empresa.n['qualidade'] !== undefined) somar(e, reg, empresa.id, 'qualidade', Math.min(2, 100 - empresa.n['qualidade']!));
    return { texto: `Você devolveu os ${reais(valor)} à empresa: máquina nova, telhado sem goteira e um prazo de entrega que a concorrência não alcança.`, resumo: 'deixou o bônus na empresa' };
  }
  porNum(e, reg, 'ciencia_extra', num(e, 'ciencia_extra') + valor);
  return { texto: `Os ${reais(valor)} do bônus vão para os laboratórios no ano que vem. Alguém de jaleco já fez a lista.`, resumo: 'mandou o bônus para a pesquisa' };
}

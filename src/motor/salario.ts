/**
 * O que a empresa paga a quem é dono (I-214): o salário, que quem joga escolhe (com ou sem conselho), e o bônus dos anos
 * bons, que ele aceita, divide, deixa na empresa ou manda para a pesquisa. A conta do salário é de mandato-sisic.ts ›
 * remunerar, no ano de cada empresa; aqui ficam a escolha, a oferta do bônus e o que cada resposta muda.
 */
import { aEmpresa } from './empresa.ts';
import { empresaDoRegistro, empresasDe, donaDe, refDaEmpresa } from './campos.ts';
import { movimentar } from './economia.ts';
import { livreDe, operadora } from './frentes.ts';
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
  ciencia: { nome: 'Mandar para a pesquisa', frase: 'Vai para a empresa que paga os laboratórios, só para a pesquisa, até ser usado.' },
} as const;
export type RespostaAoBonus = keyof typeof RESPOSTAS_AO_BONUS;

/** Quem pode pagar salário de dono: a empresa que é sua direto, no Brasil. */
export const podePagarSalario = (x: Entidade): boolean => donaDe(x) === 'eu' && !x.t['pais'];

export interface Bonus {
  empresa: Entidade;
  valor: number;
}
/** O bônus que está na mesa neste ano. */
export function bonusNaMesa(e: EstadoVida): Bonus | null {
  const eu = e.entidades['eu']!;
  if ((eu.n['fr_bonus_ano'] ?? 0) !== e.ano) return null;
  const empresa = quemOfereceu(e, eu.t['ft_bonus_de'] ?? '');
  const valor = Math.min(eu.n['fr_bonus'] ?? 0, empresa ? livreDe(e, empresa) : 0);
  return empresa && valor >= 1 ? { empresa, valor } : null;
}

/**
 * Quem ofereceu, pelo número permanente. O save de antes guardava o lugar no grupo, que muda numa reorganização: aí vale o
 * nome que está na oferta, e na dúvida a oferta fecha.
 */
function quemOfereceu(e: EstadoVida, de: string): Entidade | undefined {
  const minhas = empresasDe(e).filter(podePagarSalario);
  if (de[0] === '#') {
    const x = empresaDoRegistro(e, de);
    return x && minhas.includes(x) ? x : undefined;
  }
  const oferta = e.historico.findLast((h) => h.ref === 'frente:oferta_de_bonus' && h.ano === e.ano)?.texto;
  // A frase já saiu sem artigo (“Farma Boa teve…”) e hoje sai com ele (“A Farma Boa teve…”).
  const nela = minhas.filter((x) => oferta?.replace(/^[OA] /, '').startsWith(`${x.nome} teve`));
  return nela.length === 1 ? nela[0] : undefined;
}

/** A última decisão de quem joga que mexeu nesta empresa (e não na de outra): é ela que o lucro responde. */
function decisaoSobre(e: EstadoVida, id: string): number[] {
  const h = e.historico.findLast((x) => /^(negocio|empresa|unidade):/.test(x.ref ?? '') && x.causa !== 'regra' && x.mudancas?.some((m) => m.c.startsWith(`${id}.`)));
  return h ? [h.id] : [];
}

/** No ano em que o lucro passa o do último bônus dela, a empresa oferece outro. Sem resposta, o dinheiro fica nela. */
export function anoDoSalario(e: EstadoVida): void {
  const eu = e.entidades['eu']!;
  if (e.idade < 18) return;
  if (e.ano - (eu.n['fr_bonus_ano'] ?? 0) < 2) return;
  // A régua é de cada empresa. A de antes era uma só, de quem joga: vale para a que está na última oferta.
  const antiga = eu.n['fr_melhor_lucro'] ? e.historico.findLast((h) => h.ref === 'frente:oferta_de_bonus')?.texto : undefined;
  const melhorDe = (x: Entidade): number => x.n['fr_melhor_lucro'] ?? (antiga?.startsWith(`${x.nome} teve`) ? eu.n['fr_melhor_lucro']! : 0);
  const quanto = (x: Entidade): number => Math.round(Math.min((x.n['lucro'] ?? 0) * 0.12, livreDe(e, x) * 0.25));
  // Quem deixou a última oferta sem resposta não ouve outra por qualquer ano bom (eram vinte e sete numa vida).
  const salto = (eu.n['fr_bonus'] ?? 0) > 0 ? 4 : 2;
  // Oferece a de maior lucro entre as que têm o que oferecer: a líder num ano comum não cala a que teve o melhor ano dela.
  const emp = empresasDe(e)
    .filter((x) => podePagarSalario(x) && (x.n['lucro'] ?? 0) >= 60_000 && x.n['lucro']! > melhorDe(x) * salto && quanto(x) >= 1000)
    .sort((a, b) => b.n['lucro']! - a.n['lucro']!)[0];
  if (!emp) return;
  const lucro = emp.n['lucro']!;
  const melhor = melhorDe(emp);
  const valor = quanto(emp);
  const reg: Mudanca[] = [];
  definirNumero(e, reg, emp.id, 'fr_melhor_lucro', Math.round(lucro));
  definirNumero(e, reg, 'eu', 'fr_bonus', valor);
  definirNumero(e, reg, 'eu', 'fr_bonus_ano', e.ano);
  definirTexto(e, reg, 'eu', 'ft_bonus_de', refDaEmpresa(emp));
  lancar(e, novaEntrada(e, { tipo: 'regra', causa: 'regra', ref: 'frente:oferta_de_bonus', texto: `${aEmpresa(emp, 'A')} teve ${melhor > 0 ? 'um ano melhor que o do último bônus' : 'um ano muito bom'} e ofereceu a você um bônus de ${reais(valor)}. A resposta está na folha Dinheiro.`, resumo: `${emp.nome} ofereceu um bônus a você`, causas: decisaoSobre(e, emp.id) }), reg);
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
  // O dinheiro muda de empresa agora: a promessa não pode ser paga depois por outra.
  const labs = operadora(e) ?? empresa;
  if (labs !== empresa) {
    somar(e, reg, empresa.id, 'caixa', -valor, 'bonus', labs.id);
    somar(e, reg, labs.id, 'caixa', valor, 'bonus', empresa.id);
  }
  somar(e, reg, labs.id, 'fr_bonus_ciencia', valor);
  return { texto: `Os ${reais(valor)} do bônus ${labs === empresa ? 'ficam reservados' : `foram para o caixa da ${labs.nome}, reservados`} para a pesquisa. Alguém de jaleco já fez a lista.`, resumo: 'mandou o bônus para a pesquisa' };
}

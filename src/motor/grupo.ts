/**
 * O grupo econômico de quem joga (missão Capitalismo vivo, I-156): as operações societárias da folha.
 *
 * - **Criar a holding:** uma pessoa jurídica sem operação, com capital de quem joga.
 * - **Levar para a holding:** a parte de quem joga numa empresa passa a ser da holding (a propriedade muda de mão; não
 *   é dinheiro, e o patrimônio dele não muda: a parte efetiva é a mesma).
 * - **Fundar uma subsidiária:** o capital sai do caixa da controladora e entra no da empresa nova, que nasce com o
 *   número dela, o setor, a estrutura e a controladora escrita.
 * - **Aportar na controlada:** do caixa da controladora para o da controlada; com sócios, a parte da controladora cresce.
 * - **A política de dividendos da controlada:** quanto do lucro sobe para a controladora.
 * - **Vender participação:** a controladora vende uma fração da parte dela no mercado e recebe no caixa; vendida a parte
 *   inteira, a empresa continua existindo, fora do grupo (com o nome, o caixa, a clientela e a história).
 *
 * As regras de cada uma estão em `motivoParaNaoOperarGrupo`; o que muda o estado, em `operarGrupo`.
 */
import { sisicAtivo } from './mandato-sisic.ts';
import { caixaSolto, presoDe, valorDasFrentes, valorDasParticipacoes, donaDe, empresaDoRegistro, parteNaEmpresa, refDaEmpresa, empresasDe } from './campos.ts';
import type { Conteudo } from './conteudo.ts';
import { aEmpresa, vendeInteira, fundar, liquidoDe, lugarLivre, precoSemOCaixa, semComprador, setoresDeEmpresa, tirarDeQuemJoga } from './empresa.ts';
import { frentesSairam, jaContou, oQueTemNasFrentes } from './frentes.ts';
import { definirNumero, ganhar, perder, somar } from './livro.ts';
import { holdingDaDupla, honorarioDaDupla, NOMES_DA_DUPLA, QUALIDADE_DA_DUPLA } from './valor.ts';
import { ceoDe } from './governanca.ts';
import { momentoDoPais } from './pais.ts';
import { CAPITAL_MINIMO_EMPRESA, MAX_EMPRESAS, precoDeVenda } from './regras.ts';
import { controladaPor, diluirPeloAporte, formaCiclo, liberarParticipadas, mudarDona, pagarDividendos } from './societario.ts';
import { formatarDinheiro } from './texto.ts';
import type { Entidade, EstadoVida, Mudanca } from './tipos.ts';
import { defDoPais, oPais } from './mundo-das-empresas.ts';
import type { Parceiro } from './constantes.ts';
import { moverEmpresa } from './empresa.ts';

export type OperacaoGrupo =
  | { tipo: 'criarHolding'; valor: number }
  | { tipo: 'paraAHolding'; empresa: string; holding: string }
  /** Com `pais`, a filial lá fora (mundo-das-empresas.ts): vende no mercado daquele país. */
  | { tipo: 'fundarSubsidiaria'; controladora: string; setor: string; valor: number; pais?: Parceiro }
  | { tipo: 'aportarNaControlada'; de: string; para: string; valor: number }
  | { tipo: 'dividendosDaControlada'; empresa: string; fracao: number }
  | { tipo: 'venderParticipacao'; empresa: string; fracao: number }
  /**
   * Mover caixa em qualquer valor (I-175): da empresa que é sua direto para a sua conta (`para: 'eu'`, dividendo
   * extraordinário), da controladora para a controlada (aporte) ou da controlada para a controladora (dividendo
   * extraordinário). Os sócios de quem paga recebem a parte deles.
   */
  | { tipo: 'transferirCaixa'; de: string; para: string; valor: number }
  /** Contratar (ou dispensar) a dupla do valor na holding (valor.ts, I-179). */
  | { tipo: 'dupla'; holding: string; contratar: boolean };

const TIPOS = new Set(['criarHolding', 'paraAHolding', 'fundarSubsidiaria', 'aportarNaControlada', 'dividendosDaControlada', 'venderParticipacao', 'transferirCaixa', 'dupla']);
export function ehOperacaoDeGrupo(op: { tipo: string }): op is OperacaoGrupo {
  return TIPOS.has(op.tipo);
}

/** O capital mínimo de uma holding: a estrutura de um ano mais um pouco. */
export const CAPITAL_MINIMO_HOLDING = 10_000;

/** A empresa viva com esse id, se for uma empresa. */
function viva(e: EstadoVida, id: string | undefined): Entidade | undefined {
  const x = id ? e.entidades[id] : undefined;
  return x && x.tipo === 'empresa' && x.vivo !== false ? x : undefined;
}

/** A empresa é do grupo de quem joga (a cadeia de controle chega nele)? */
export function doGrupo(e: EstadoVida, emp: Entidade): boolean {
  return donaDe(emp) === 'eu' || controladaPor(e, emp, 'eu');
}

/** A controladora da empresa, se for uma empresa (a holding de uma subsidiária). */
export function controladoraEmpresa(e: EstadoVida, emp: Entidade): Entidade | undefined {
  const d = donaDe(emp);
  return d[0] === '#' ? empresaDoRegistro(e, d) : undefined;
}

/**
 * O preço de uma fração da parte da controladora, pela fase do país (o mesmo da venda de quem joga). Na venda de um pedaço,
 * quem compra leva junto a parte dele nas empresas que ela tem, e paga por isso; na venda inteira, elas ficam no grupo.
 */
export function precoDaParticipacao(e: EstadoVida, emp: Entidade, fracao: number): number {
  const parte = emp.n['participacao'] ?? 1;
  const alem = vendeInteira(parte, fracao) ? valorDasFrentes(emp) : valorDasParticipacoes(e, emp);
  return precoSemOCaixa(emp, Math.max(0, emp.n['valor'] ?? 0) + alem, precoDeVenda(momentoDoPais(e).empresa)) * parte * Math.max(0, Math.min(1, fracao));
}

/** Por que não dá para tirar tanto do caixa: o que falta, e o que está lá mas já tem dono. */
function faltaNoCaixa(e: EstadoVida, x: Entidade, valor: number): string | null {
  const solto = caixaSolto(e, x);
  if (valor <= solto + 0.5) return null;
  const preso = presoDe(e, x);
  return preso >= 1 && (x.n['caixa'] ?? 0) >= 1
    ? `o caixa ${aEmpresa(x, 'da')} só pode soltar ${formatarDinheiro(solto)}: ${formatarDinheiro(preso)} estão presos em garantia de obra ou na pesquisa`
    : `o caixa ${aEmpresa(x, 'da')} só tem ${formatarDinheiro(solto)}`;
}

export function motivoParaNaoOperarGrupo(e: EstadoVida, c: Conteudo, op: OperacaoGrupo): string | null {
  if (e.idade < 18) return 'só a partir dos 18 anos';
  switch (op.tipo) {
    case 'criarHolding':
      if (!lugarLivre(e)) return `já são ${MAX_EMPRESAS} empresas no grupo`;
      if (!e.entidades['empresa'] || e.entidades['empresa']!.vivo === false) return 'a holding precisa ter o que controlar: abra uma empresa antes';
      if (!(op.valor >= CAPITAL_MINIMO_HOLDING)) return `o capital mínimo de uma holding é ${formatarDinheiro(CAPITAL_MINIMO_HOLDING)}`;
      return op.valor > liquidoDe(e) + 0.5 ? `faltam ${formatarDinheiro(op.valor - liquidoDe(e))} na sua conta e nos seus investimentos` : null;
    case 'paraAHolding': {
      const emp = viva(e, op.empresa);
      const holding = viva(e, op.holding);
      if (!emp || !holding) return 'essa empresa não existe';
      if (!holding.q['holding']) return 'só uma holding recebe participações';
      if (emp.q['holding']) return 'uma holding não vai para dentro de outra por aqui';
      if (donaDe(emp) !== 'eu') return 'essa empresa já é de outra empresa do grupo';
      if (donaDe(holding) !== 'eu') return 'a holding precisa ser sua';
      return formaCiclo(e, emp, refDaEmpresa(holding)) ? 'isso faria a holding ser dona dela mesma' : null;
    }
    case 'fundarSubsidiaria': {
      const mae = viva(e, op.controladora);
      if (!mae || !doGrupo(e, mae)) return 'essa empresa não é do seu grupo';
      if (!lugarLivre(e)) return `já são ${MAX_EMPRESAS} empresas no grupo`;
      if (!setoresDeEmpresa(c).some((s) => s.id === op.setor)) return 'escolha o ramo';
      if (!(op.valor >= CAPITAL_MINIMO_EMPRESA)) return `o mínimo para abrir é ${formatarDinheiro(CAPITAL_MINIMO_EMPRESA)}`;
      if (op.pais) {
        const la = e.entidades[op.pais];
        if (!la || !c.mundo.estrangeiros.some((x) => x.id === op.pais)) return 'escolha o bloco';
        if (la.q['sancao']) return `sob sanção, ${oPais(c, op.pais)} não deixa empresa brasileira abrir filial`;
        if ((la.n['relacao'] ?? 50) < 30) return `com a relação fria, ${oPais(c, op.pais)} não aprova a filial`;
      }
      return faltaNoCaixa(e, mae, op.valor);
    }
    case 'aportarNaControlada': {
      const de = viva(e, op.de);
      const para = viva(e, op.para);
      if (!de || !para) return 'essa empresa não existe';
      if (!doGrupo(e, de)) return 'essa empresa não é do seu grupo';
      if (donaDe(para) !== refDaEmpresa(de)) return `${aEmpresa(para)} não é controlada ${aEmpresa(de, 'da')}`;
      if (!(op.valor >= 1)) return 'escolha quanto pôr';
      return faltaNoCaixa(e, de, op.valor);
    }
    case 'dividendosDaControlada': {
      if (sisicAtivo(e)) return 'o conselho decide quanto do lucro sai';
      const emp = viva(e, op.empresa);
      if (!emp || !doGrupo(e, emp) || donaDe(emp) === 'eu') return 'essa empresa não é controlada por outra do seu grupo';
      if (!(op.fracao >= 0 && op.fracao <= 1)) return 'escolha a parte do lucro';
      return Math.abs((emp.n['retirada'] ?? 0) - op.fracao) < 1e-9 ? 'já é assim' : null;
    }
    case 'dupla': {
      if (sisicAtivo(e)) return 'quem decide é o conselho. Escolha “Eu decido” antes';
      const h = viva(e, op.holding);
      if (!h || !h.q['holding']) return 'a dupla do valor dirige uma holding';
      if (donaDe(h) !== 'eu') return 'a holding precisa ser sua';
      if (!op.contratar) return h.q[QUALIDADE_DA_DUPLA] ? null : 'a dupla não trabalha para esta holding';
      if (h.q[QUALIDADE_DA_DUPLA]) return 'a dupla já dirige esta holding';
      if (holdingDaDupla(e)) return 'a dupla já dirige outra holding sua';
      const honorario = honorarioDaDupla(e, h);
      return caixaSolto(e, h) < honorario ? `o honorário do primeiro ano é ${formatarDinheiro(honorario)}, e o caixa da holding não tem` : null;
    }
    case 'transferirCaixa': {
      const de = viva(e, op.de);
      if (!de || !doGrupo(e, de)) return 'essa empresa não é do seu grupo';
      if (!(op.valor >= 1)) return 'escolha quanto mover';
      const falta = faltaNoCaixa(e, de, op.valor);
      if (falta) return falta;
      if (op.para === 'eu') return donaDe(de) === 'eu' ? null : `${aEmpresa(de)} não é sua direto: o dinheiro dela sobe para ${aEmpresa(controladoraEmpresa(e, de) ?? de)} primeiro`;
      const para = viva(e, op.para);
      if (!para || !doGrupo(e, para)) return 'essa empresa não é do seu grupo';
      if (donaDe(para) === refDaEmpresa(de) || donaDe(de) === refDaEmpresa(para)) return null;
      return 'o caixa só anda entre uma empresa e quem a controla (e da que é sua direto para a sua conta)';
    }
    case 'venderParticipacao': {
      const emp = viva(e, op.empresa);
      if (!emp || !doGrupo(e, emp) || !controladoraEmpresa(e, emp)) return 'essa empresa não é controlada por outra do seu grupo';
      if (!(op.fracao > 0 && op.fracao <= 1)) return 'escolha quanto vender';
      const preco = precoDaParticipacao(e, emp, op.fracao);
      return preco < 1 ? 'essa participação não vale nada agora' : semComprador(e, preco);
    }
  }
}

/** O id fora do grupo de uma empresa que deixou de ser dele (continua existindo, com o número dela). */
export function idForaDoGrupo(emp: Entidade): string {
  return `empresaR${emp.registro ?? 0}`;
}

export function operarGrupo(e: EstadoVida, c: Conteudo, op: OperacaoGrupo, reg: Mudanca[], origem: number): { texto: string; resumo: string } {
  switch (op.tipo) {
    case 'criarHolding': {
      const lugar = lugarLivre(e)!;
      const valor = tirarDeQuemJoga(e, reg, op.valor, lugar);
      const holding = fundar(e, c, reg, { setor: 'financas', valor, de: 'eu', holding: true }, origem, lugar, `${e.sobrenome} Participações`)!;
      return {
        texto: `Nasceu ${aEmpresa(holding)}, a holding da família, com ${formatarDinheiro(valor)} de capital. Ela não fabrica nem vende nada: é dona das outras.`,
        resumo: `criou a holding ${holding.nome}`,
      };
    }
    case 'paraAHolding': {
      const emp = e.entidades[op.empresa]!;
      const holding = e.entidades[op.holding]!;
      // A holding remunera o aporte de ações com novas cotas. Assim os
      // demais sócios não recebem parte da empresa transferida de graça.
      const aporte = parteNaEmpresa(e,emp.id) + (emp.n.participacao ?? 1) * valorDasParticipacoes(e,emp);
      if ((holding.n.participacao ?? 1)<1) diluirPeloAporte(e,reg,holding,aporte,(holding.n.valor ?? 0)+valorDasParticipacoes(e,holding));
      mudarDona(e, reg, emp, refDaEmpresa(holding), emp.n['participacao'] ?? 1);
      return {
        texto: `A sua parte ${aEmpresa(emp, 'da')} passou para ${aEmpresa(holding)}. Os dividendos ${aEmpresa(emp, 'da')} sobem para a holding agora, e ela decide o que sobe para você.`,
        resumo: `pôs ${aEmpresa(emp)} dentro da holding`,
      };
    }
    case 'fundarSubsidiaria': {
      const mae = e.entidades[op.controladora]!;
      const lugar = lugarLivre(e)!;
      // O capital sai do caixa da controladora e entra no da filha, no mesmo lançamento; o valor da controladora (que
      // inclui o caixa) desce o mesmo tanto, e a filha entra pela parte dela (sem contar duas vezes).
      somar(e, reg, mae.id, 'caixa', -op.valor, 'capital', lugar);
      somar(e, reg, mae.id, 'valor', -Math.min(op.valor, Math.max(0, mae.n['valor'] ?? 0)), 'empresa');
      // A filial lá fora leva o nome da controladora e o do país.
      const base = mae.nome.replace(/ Participações$/, '');
      // Noutro ramo (ou com o nome já usado), o ramo entra no nome: três "Fulano Mercosul" não dizem qual é qual.
      const curto = (c.setores.get(op.setor)?.nome ?? op.setor).split(' e ')[0]!;
      const comRamo = `${base} ${curto[0]!.toUpperCase()}${curto.slice(1)}`;
      const usado = (n: string): boolean => empresasDe(e).some((x) => x.nome === n);
      const doPais = (n: string): string => `${n} ${defDoPais(c, op.pais!)?.nome ?? ''}`.trim();
      const nome = !op.pais ? undefined : mae.t['setor'] !== op.setor || usado(doPais(base)) ? doPais(comRamo) : doPais(base);
      const filha = fundar(e, c, reg, { setor: op.setor, valor: op.valor, de: mae.id, dona: refDaEmpresa(mae), pais: op.pais }, origem, lugar, nome)!;
      // Quem cuida da subsidiária é a diretoria dela: ela depende pouco de quem joga.
      definirNumero(e, reg, lugar, 'dependencia', 15);
      // E a diretoria dela já começa com carta branca (I-178): menos autonomia é decisão de quem joga, em Quem decide.
      const ceo = ceoDe(e, c, filha);
      const quem = ceo ? ` ${ceo.genero === 'f' ? 'A CEO' : 'O CEO'}, ${ceo.nome}, dirige com carta branca: constrói, abre filial e compra a concorrente com o caixa dela; em Quem decide, você dá menos autonomia se quiser.` : '';
      const ramo = c.setores.get(op.setor)?.nome ?? op.setor;
      if (op.pais) {
        const cidade = defDoPais(c, op.pais)?.cidades[0] ?? '';
        return {
          texto: `${aEmpresa(mae, 'A')} abriu ${aEmpresa(filha)}, de ${ramo}, ${oPais(c, op.pais, 'na')}, com ${formatarDinheiro(op.valor)} do caixa dela e a sede em ${cidade}. Ela vende no mercado de lá, paga o imposto de lá e sente o dólar e a relação com o Brasil.${quem}`,
          resumo: `abriu uma filial ${oPais(c, op.pais, 'na')}`,
        };
      }
      return {
        texto: `${aEmpresa(mae, 'A')} fundou ${aEmpresa(filha)}, de ${ramo}, com ${formatarDinheiro(op.valor)} do caixa dela. É outra pessoa jurídica: tem o caixa, a estrutura e as contas dela.${quem}`,
        resumo: `fundou a subsidiária ${filha.nome}`,
      };
    }
    case 'aportarNaControlada': {
      const de = e.entidades[op.de]!;
      const para = e.entidades[op.para]!;
      const antes = Math.max(0, para.n['valor'] ?? 0) + valorDasParticipacoes(e,para);
      const parte = para.n['participacao'] ?? 1;
      somar(e, reg, de.id, 'caixa', -op.valor, 'aporte', para.id);
      somar(e, reg, de.id, 'valor', -Math.min(op.valor, Math.max(0, de.n['valor'] ?? 0)), 'empresa');
      somar(e, reg, para.id, 'caixa', op.valor, 'aporte', de.id);
      somar(e, reg, para.id, 'valor', op.valor, 'empresa');
      // Os outros sócios não puseram nada: a parte da controladora cresce.
      if (parte < 1 || (para.n['participacao_socia'] ?? 0) > 0) diluirPeloAporte(e, reg, para, op.valor, antes);
      return { texto: `${aEmpresa(de, 'A')} pôs ${formatarDinheiro(op.valor)} no caixa ${aEmpresa(para, 'da')}.`, resumo: `aportou ${formatarDinheiro(op.valor)} na controlada ${para.nome}` };
    }
    case 'dividendosDaControlada': {
      const emp = e.entidades[op.empresa]!;
      definirNumero(e, reg, emp.id, 'retirada', op.fracao);
      const mae = controladoraEmpresa(e, emp);
      return {
        texto: `${aEmpresa(emp, 'A')} passa a distribuir ${Math.round(op.fracao * 100)}% do lucro${mae ? `, que sobe para ${aEmpresa(mae)}` : ''}.`,
        resumo: `mudou os dividendos ${aEmpresa(emp, 'da')}`,
      };
    }
    case 'dupla': {
      const h = e.entidades[op.holding]!;
      if (!op.contratar) {
        perder(e, reg, h.id, QUALIDADE_DA_DUPLA, 'dupla');
        return { texto: `Você dispensou a dupla do valor ${aEmpresa(h, 'da')}. As diretorias voltam a decidir sem pedir a ninguém.`, resumo: 'dispensou a dupla do valor' };
      }
      ganhar(e, reg, h.id, QUALIDADE_DA_DUPLA, origem, 'dupla');
      return {
        texto: `${aEmpresa(h, 'A')} contratou a dupla do valor, ${NOMES_DA_DUPLA}. A partir de agora, o caixa de cada empresa sobe para a holding, a dívida acaba, a concorrente só se compra com margem de segurança e cada diretoria pede a eles antes de crescer. O honorário é de ${formatarDinheiro(honorarioDaDupla(e, h))} por ano.`,
        resumo: 'contratou a dupla do valor para dirigir o grupo',
      };
    }
    case 'transferirCaixa': {
      const de = e.entidades[op.de]!;
      const v = Math.min(op.valor, caixaSolto(e, de));
      // Para baixo é aporte (a mesma operação, com a diluição de quem não pôs nada).
      if (op.para !== 'eu' && donaDe(e.entidades[op.para]!) === refDaEmpresa(de)) return operarGrupo(e, c, { tipo: 'aportarNaControlada', de: de.id, para: op.para, valor: v }, reg, origem);
      // Para cima é dividendo extraordinário: cada dona recebe a parte dela (quem joga, a controladora, os sócios).
      const antes = Math.max(0, de.n['caixa'] ?? 0);
      pagarDividendos(e, reg, de, v);
      const saiu = antes - Math.max(0, de.n['caixa'] ?? 0);
      somar(e, reg, de.id, 'valor', -Math.min(saiu, Math.max(0, de.n['valor'] ?? 0)), 'empresa');
      if (op.para === 'eu') {
        const seu = v * (de.n['participacao'] ?? 1);
        const socios = saiu - seu >= 1 ? ` Os sócios receberam ${formatarDinheiro(saiu - seu)}, a parte deles.` : '';
        return {
          texto: `${aEmpresa(de, 'A')} mandou ${formatarDinheiro(seu)} do caixa para a sua conta.${socios}`,
          resumo: `tirou ${formatarDinheiro(seu)} do caixa ${aEmpresa(de, 'da')} para a própria conta`,
        };
      }
      const mae = e.entidades[op.para]!;
      const recebeu = v * (de.n['participacao'] ?? 1);
      // O valor da controladora inclui o caixa (o da holding é o caixa).
      if (recebeu >= 0.01) somar(e, reg, mae.id, 'valor', recebeu, 'empresa');
      return {
        texto: `${aEmpresa(de, 'A')} mandou ${formatarDinheiro(recebeu)} do caixa para ${aEmpresa(mae)}, a controladora.`,
        resumo: `subiu ${formatarDinheiro(recebeu)} do caixa ${aEmpresa(de, 'da')} para ${aEmpresa(mae)}`,
      };
    }
    case 'venderParticipacao': {
      const emp = e.entidades[op.empresa]!;
      const mae = controladoraEmpresa(e, emp)!;
      const preco = precoDaParticipacao(e, emp, op.fracao);
      const parte = emp.n['participacao'] ?? 1;
      const vendida = parte * Math.min(1, op.fracao);
      // Quem compra é o mercado (os investidores): o dinheiro entra no caixa da controladora.
      somar(e, reg, mae.id, 'caixa', preco, 'venda', 'mercado');
      somar(e, reg, mae.id, 'valor', preco, 'empresa');
      if (vendeInteira(parte, op.fracao)) {
        // A empresa continua existindo, fora do grupo: com o nome, o caixa, a clientela e a história (missão Capitalismo vivo).
        // O que ela controlava fica no grupo: o preço foi o do negócio dela sozinha.
        // O que ela montou nas frentes vai com ela, já no preço.
        const junto = oQueTemNasFrentes(emp);
        frentesSairam(e, reg, emp);
        if (junto) jaContou(e, reg);
        liberarParticipadas(e, reg, emp);
        definirNumero(e, reg, emp.id, 'participacao', 1 - (emp.n['participacao_socia'] ?? 0));
        mudarDona(e, reg, emp, 'mercado', 1 - (emp.n['participacao_socia'] ?? 0));
        const nome = emp.nome;
        moverEmpresa(e, reg, emp.id, idForaDoGrupo(emp));
        return {
          texto: `${aEmpresa(mae, 'A')} vendeu a parte inteira ${aEmpresa({ nome, genero: emp.genero }, 'da')} por ${formatarDinheiro(preco)}. A empresa segue a vida dela, com dono novo, fora do grupo.${junto ? ` Foi junto, e entrou no preço: ${junto}.` : ''}`,
          resumo: `vendeu ${nome} inteira`,
        };
      }
      definirNumero(e, reg, emp.id, 'participacao', parte - vendida);
      return {
        texto: `${aEmpresa(mae, 'A')} vendeu ${Math.round(op.fracao * 100)}% da parte dela ${aEmpresa(emp, 'na')} por ${formatarDinheiro(preco)}; continua com ${Math.round((parte - vendida) * 100)}%.`,
        resumo: `vendeu parte ${aEmpresa(emp, 'da')}`,
      };
    }
  }
}

/** O que a parte de quem joga no grupo vale, empresa por empresa (para a folha): sem dupla contagem, pela parte efetiva. */
export function valorDoGrupoParaQuemJoga(e: EstadoVida, empresas: readonly Entidade[]): number {
  return empresas.reduce((s, x) => s + parteNaEmpresa(e, x.id), 0);
}

/**
 * As operações e o ano das frentes (I-214 a I-224): uma porta só para a interface, os robôs e o motor. Cada frente faz a
 * conta no arquivo dela.
 */
import { anoDoEspaco, fazerEspaco, fazerFeito, marteEspera, motivoEspaco, motivoFeito, responderAMarte } from './alem.ts';
import { anoDasAmbicoes, apoiar, motivoDoApoio } from './ambicoes.ts';
import { defDoBem, ehImovel } from './bens.ts';
import { empresasDe, parteEfetiva, refDaEmpresa, valorDasFrentes } from './campos.ts';
import { anoDaCiencia, construirLaboratorio, defArea, motivoDoLaboratorio, minuscula, O_QUE_MUDA, VERBAS } from './ciencia.ts';
import { caixaParaJuntar, juntarCaixa } from './capital.ts';
import type { Conteudo } from './conteudo.ts';
import { conferirDona } from './dona.ts';
import { faltaNaMao } from './bolso.ts';
import { movimentar } from './economia.ts';
import { AREAS_DA_CIENCIA, AREAS_DA_OBRA } from './constantes.ts';
import { anoDaGeracao, motivoGeracao, operarGeracao } from './geracao.ts';
import type { AreaDaCiencia, AreaDaObra } from './esquema.ts';
import { anoDoEstado, darAutonomia, disputar, ehAutonoma, motivoDoLance, motivoDoOrgao, nomear, PERFIS_DE_MINISTRO, PRECOS_DO_LANCE, type PerfilDeMinistro, type PrecoDoLance } from './estado.ts';
import { donaDasFrentes, faltaCaixa, livreDe, pagar, num, operadora, oQueTemNasFrentes, passarFrentes, pibDaqui, porNum, porTxt, txt, impostoDoParado } from './frentes.ts';
import { definirNumero, definirTexto, somar } from './livro.ts';
import { comRamo, raiz } from './rng.ts';
import { ALCADAS, anoDasNacoes, chefeDa, custoDaPostura, fazerNacao, motivoNacao, passoEm, podemComandar, posturaDe, POSTURAS, sairDa, TETOS, tetoDaExpansao, vendaDa, type Alcada, type Postura } from './nacoes.ts';
import { abrirNegocio, motivoDoNegocio } from './negocios.ts';
import { anoDoSalario, bonusNaMesa, podePagarSalario, RESPOSTAS_AO_BONUS, responderAoBonus, salarioDoDono, SALARIOS_DO_DONO, type RespostaAoBonus } from './salario.ts';
import { motivoParaNaoOperarTesouro, operarTesouro, type Prazo } from './tesouro.ts';
import { formatarDinheiro as reais } from './texto.ts';
import type { Entidade, EstadoVida, Mudanca } from './tipos.ts';

export type EscolhaDeFrente =
  /** Mais um passo num país (abre a operação, se ainda não há), ou vender o que há lá. */
  | { acao: 'nacao'; id: string }
  | { acao: 'sair'; id: string }
  | { acao: 'postura'; postura: Postura }
  /** A alçada de cada nível da hierarquia e a parte do caixa livre que os conselhos podem usar por ano. */
  | { acao: 'alcada'; nivel: Alcada; sim: boolean }
  | { acao: 'teto'; teto: number }
  | { acao: 'chefe'; regiao: string; quem: string }
  | { acao: 'operadora'; empresa: string }
  /** O caixa livre das empresas de baixo sobe para a que paga, de uma vez. */
  | { acao: 'juntar' }
  | { acao: 'ciencia'; verba?: number; area?: AreaDaCiencia | ''; linha?: string; aberta?: boolean }
  | { acao: 'laboratorio' }
  | { acao: 'espaco'; id: string }
  | { acao: 'marte'; livre: boolean }
  | { acao: 'feito'; id: string }
  /** Uma obra de geração (geracao.ts): começar ou retomar (sim), ou parar. */
  | { acao: 'geracao'; id: string; sim: boolean }
  | { acao: 'ministro'; orgao: string; perfil: PerfilDeMinistro }
  | { acao: 'autonomia'; orgao: string; sim: boolean }
  | { acao: 'lance'; id: string; preco: PrecoDoLance }
  | { acao: 'salario'; parte: number }
  | { acao: 'bonus'; resposta: RespostaAoBonus }
  | { acao: 'negocio'; empresa: string; id: string }
  | { acao: 'apoiar'; quem: string }
  | { acao: 'reformar'; bem: string }
  | { acao: 'abrir'; bem: string }
  | { acao: 'emprestar'; valor: number; prazo: Prazo; area: AreaDaObra };
export type OperacaoFrente = { tipo: 'frente' } & EscolhaDeFrente;

/** Entre uma reforma (ou uma temporada de portas abertas) e outra, em anos. */
const ESPERA = { reforma: 8, aberto: 4 } as const;
export const custoDaReforma = (b: Entidade): number => Math.round((b.n['valor'] ?? 0) * 0.09);
export const custoDeAbrir = (b: Entidade): number => Math.round((b.n['valor'] ?? 0) * 0.02);

export function motivoFrente(e: EstadoVida, c: Conteudo, op: EscolhaDeFrente): string | null {
  if (op.acao === 'apoiar') return motivoDoApoio(e, c, op.quem);
  if (e.idade < 18) return 'só a partir dos 18 anos';
  switch (op.acao) {
    case 'nacao':
      return motivoNacao(e, c, op.id);
    case 'sair':
      return passoEm(e, op.id) > 0 ? null : 'você não tem operação lá';
    case 'postura':
      return !(op.postura in POSTURAS) ? 'jeito desconhecido' : !c.frentes.nacoes.some((d) => passoEm(e, d.id) > 0) ? 'abra uma operação em outro país primeiro' : posturaDe(e) === op.postura ? 'já é assim' : faltaCaixa(e, custoDaPostura(e, c, op.postura), reais, true);
    case 'alcada':
      if (!ALCADAS.includes(op.nivel)) return 'nível desconhecido';
      if (num(e, `alc_${op.nivel}`) > 0 === op.sim) return 'já é assim';
      return operadora(e) ? null : 'você precisa de uma empresa no Brasil';
    case 'teto':
      return !(TETOS as readonly number[]).includes(op.teto) ? 'escolha uma das partes' : tetoDaExpansao(e) === op.teto ? 'já é assim' : null;
    case 'chefe': {
      if (!c.frentes.regioes.some((r) => r.id === op.regiao)) return 'região desconhecida';
      if (!op.quem) return chefeDa(e, op.regiao) ? null : 'ninguém comanda essa região';
      const x = podemComandar(e).find((y) => y.id === op.quem);
      if (!x) return 'essa pessoa não pode agora';
      if ((x.n['magoa'] ?? 0) >= 45) return `${x.nome} está com muita mágoa de você para aceitar`;
      if (chefeDa(e, op.regiao)?.id === op.quem) return 'já comanda essa região';
      return c.frentes.nacoes.some((d) => d.regiao === op.regiao && passoEm(e, d.id) > 0) ? null : 'abra um país dessa região primeiro';
    }
    case 'operadora': {
      const x = empresasDe(e).find((y) => y.id === op.empresa && !y.t['pais']);
      if (!x) return 'escolha uma empresa sua no Brasil';
      const dona = donaDasFrentes(e);
      if (dona ? dona.id === x.id : txt(e, 'operadora') === refDaEmpresa(x)) return 'já é ela';
      const falta = precoDaTroca(e, x) - livreDe(e, x);
      return falta > 0.5 ? `há sócios no meio: ${x.nome} precisa comprar ${oQueTemNasFrentes(dona!)}, e faltam ${reais(falta)} no caixa livre` : null;
    }
    case 'juntar':
      return caixaParaJuntar(e).valor >= 10_000 ? null : 'nenhuma empresa abaixo dela tem caixa sobrando';
    case 'ciencia': {
      if (!operadora(e)) return 'você precisa de uma empresa no Brasil';
      if (op.verba !== undefined && !(VERBAS as readonly number[]).includes(op.verba)) return 'escolha uma das partes';
      if (op.area && !(AREAS_DA_CIENCIA as readonly string[]).includes(op.area)) return 'área desconhecida';
      if (op.linha) {
        const [a, i] = op.linha.split('-');
        if (!defArea(c, a ?? '')?.linhas[Number(i)]) return 'pesquisa desconhecida';
      }
      return null;
    }
    case 'laboratorio':
      return motivoDoLaboratorio(e, c);
    case 'espaco':
      return motivoEspaco(e, c, op.id);
    case 'marte':
      return marteEspera(e) ? null : 'Marte não pediu nada';
    case 'feito':
      return motivoFeito(e, op.id);
    case 'geracao':
      return motivoGeracao(e, op.id, op.sim);
    case 'ministro':
      return op.perfil in PERFIS_DE_MINISTRO ? motivoDoOrgao(e, c, op.orgao, op.perfil) : 'perfil desconhecido';
    case 'autonomia':
      return motivoDoOrgao(e, c, op.orgao) ?? (ehAutonoma(e, op.orgao) === op.sim ? 'já é assim' : null);
    case 'lance':
      return op.preco in PRECOS_DO_LANCE ? motivoDoLance(e, c, op.id) : 'escolha o preço';
    case 'salario':
      if (!(SALARIOS_DO_DONO as readonly number[]).includes(op.parte)) return 'escolha uma das partes';
      if (!empresasDe(e).some(podePagarSalario)) return 'você precisa de uma empresa sua, direto e no Brasil: é ela que paga';
      return salarioDoDono(e) === op.parte && e.entidades['eu']!.t['ft_salario'] ? 'já é assim' : null;
    case 'bonus':
      return !(op.resposta in RESPOSTAS_AO_BONUS) ? 'resposta desconhecida' : bonusNaMesa(e) ? null : 'não há bônus na mesa';
    case 'negocio':
      return motivoDoNegocio(e, c, empresasDe(e).find((x) => x.id === op.empresa), op.id);
    case 'reformar':
    case 'abrir': {
      const b = e.entidades[op.bem];
      const def = b && b.tipo === 'bem' ? defDoBem(c, b) : undefined;
      if (!b || !def || !ehImovel(def)) return 'só imóvel seu';
      const [campo, espera, custo] = op.acao === 'reformar' ? (['fr_reforma', ESPERA.reforma, custoDaReforma(b)] as const) : (['fr_aberto', ESPERA.aberto, custoDeAbrir(b)] as const);
      const falta = (b.n[campo] ?? -99) + espera - e.ano;
      if (falta > 0) return `de novo só daqui a ${falta === 1 ? 'um ano' : `${falta} anos`}`;
      return faltaNaMao(e, custo);
    }
    case 'emprestar':
      return (AREAS_DA_OBRA as readonly string[]).includes(op.area) ? motivoParaNaoOperarTesouro(e, { tipo: 'comprarTitulo', valor: op.valor, prazo: op.prazo }) : 'escolha o destino';
  }
}

const NOME_DA_AREA: Record<AreaDaObra, string> = { saude: 'hospitais e postos', educacao: 'escolas', pobreza: 'moradia e saneamento', violencia: 'segurança e praças', renda: 'estradas e energia', tecnologia: 'laboratórios', clima: 'açudes e drenagem' };
export { NOME_DA_AREA };

/** Passar o que as frentes montaram de uma empresa a outra: de graça quando as duas são só suas; com sócios em alguma, a que recebe paga o valor. */
export function precoDaTroca(e: EstadoVida, x: Entidade): number {
  const dona = donaDasFrentes(e);
  return !dona || dona.id === x.id || (parteEfetiva(e, dona) > 1 - 1e-9 && parteEfetiva(e, x) > 1 - 1e-9) ? 0 : Math.round(valorDasFrentes(dona));
}

/** Os países sem litoral (código ISO): lá não chega navio. */
const SEM_MAR = new Set('AFG AND ARM AUT AZE BLR BOL BWA BFA BDI BTN KAZ TCD SVK SWZ ETH HUN LAO LSO LIE LUX MKD MWI MLI MDA MNG NPL NER PRY KGZ CAF CZE RWA SMR SRB SSD CHE TJK TKM UGA UZB VAT ZMB ZWE XKX'.split(' '));
const temMar = (d: { iso?: string | undefined } | undefined): boolean => d?.iso !== undefined && !SEM_MAR.has(d.iso);

export function operarFrente(e: EstadoVida, c: Conteudo, op: EscolhaDeFrente, reg: Mudanca[], origem: number): { texto: string; resumo: string } {
  const relato = (resumo: string, texto = `Você ${resumo}.`): { texto: string; resumo: string } => ({ texto, resumo });
  switch (op.acao) {
    case 'nacao':
      // O primeiro país da rede com mar: dois anos depois, o porto que a abastece fecha na época do vento.
      if (temMar(c.frentes.nacoes.find((d) => d.id === op.id)) && c.frentes.nacoes.every((d) => !temMar(d) || passoEm(e, d.id) === 0)) e.agenda.push({ evento: 'o_ultimo_navio_do_ano', ano: e.ano + 2, origem });
      return fazerNacao(e, c, reg, op.id);
    case 'sair':
      return sairDa(e, c, reg, op.id);
    case 'postura': {
      const custo = custoDaPostura(e, c, op.postura);
      if (custo >= 1) pagar(e, reg, operadora(e)!, custo, 'exterior', 'nacao');
      porTxt(e, reg, 'postura', op.postura);
      return relato('mudou o jeito de chegar aos outros países', `Agora a ordem lá fora é outra: ${POSTURAS[op.postura].nome.toLowerCase()}. ${POSTURAS[op.postura].frase}${custo >= 1 ? ` Adaptar o que já estava aberto custou ${reais(custo)}.` : ''}`);
    }
    case 'alcada': {
      porNum(e, reg, `alc_${op.nivel}`, op.sim ? 1 : 0);
      const quem = { local: 'As gerências de cada país', regional: 'Os conselhos regionais', global: 'O conselho global' }[op.nivel];
      const faz = { local: 'ampliar o que já existe', regional: 'entrar nos países vizinhos', global: 'abrir regiões novas' }[op.nivel];
      const plural = op.nivel !== 'global';
      return op.sim
        ? relato(`deu alçada para decidir lá fora (${op.nivel})`, `${quem} ${plural ? 'podem' : 'pode'} ${faz} sem perguntar, até ${Math.round(tetoDaExpansao(e) * 100)}% do caixa livre por ano, somando todos os níveis.`)
        : relato(`tirou a alçada de decidir lá fora (${op.nivel})`, `${quem} ${plural ? 'voltam' : 'volta'} a perguntar antes de ${faz}.`);
    }
    case 'teto':
      porNum(e, reg, 'teto', op.teto);
      return relato(`deixou os conselhos usarem ${Math.round(op.teto * 100)}% do caixa livre por ano`);
    case 'chefe': {
      const regiao = c.frentes.regioes.find((r) => r.id === op.regiao)!.nome;
      if (!op.quem) {
        const sai = chefeDa(e, op.regiao)!;
        porTxt(e, reg, `chefe_${op.regiao}`, '');
        somar(e, reg, sai.id, 'magoa', 14);
        return relato(`tirou ${sai.nome} do comando de uma região`, `${sai.nome} deixou o comando da região ${regiao}. Entregou o crachá sem dizer nada, o que disse bastante.`);
      }
      const x = e.entidades[op.quem]!;
      // Quem perde a cadeira para outro parente também sente.
      const antes = chefeDa(e, op.regiao);
      if (antes) somar(e, reg, antes.id, 'magoa', 14);
      porTxt(e, reg, `chefe_${op.regiao}`, x.id);
      porTxt(e, reg, `nome_${op.regiao}`, x.nome);
      somar(e, reg, x.id, 'vinculo', 5);
      somar(e, reg, x.id, 'confianca', 6);
      return relato(`entregou uma região do mundo a ${x.nome}`, `${x.nome} agora comanda a região ${regiao}. Vai comandar daqui, com o relógio de lá na parede: comprou uma mala boa para as viagens e perguntou se você confia mesmo.`);
    }
    case 'operadora': {
      const x = e.entidades[op.empresa]!;
      const dona = donaDasFrentes(e);
      const preco = precoDaTroca(e, x);
      const tem = dona ? oQueTemNasFrentes(dona) : '';
      if (dona) {
        if (preco > 0) {
          somar(e, reg, x.id, 'caixa', -preco, 'rede', dona.id);
          somar(e, reg, dona.id, 'caixa', preco, 'rede', x.id);
        }
        passarFrentes(e, reg, dona, x);
      }
      porTxt(e, reg, 'operadora', refDaEmpresa(x));
      const rede = !dona ? '' : preco > 0 ? ` Comprou da empresa ${dona.nome}, por ${reais(preco)}, porque há sócios no meio: ${tem}.` : ` Passou para ela o que era da empresa ${dona.nome}: ${tem}.`;
      return relato(`escolheu quem paga as grandes obras (${x.nome})`, `${x.nome} passa a pagar e a receber pelas operações lá fora, pela pesquisa e pelo espaço.${rede}`);
    }
    case 'ciencia': {
      const partes: string[] = [];
      if (op.verba !== undefined) {
        porNum(e, reg, 'ciencia_verba', op.verba);
        partes.push(op.verba > 0 ? `${String(Math.round(op.verba * 100))}% do caixa livre vai para a pesquisa todo ano` : 'a pesquisa parou de receber dinheiro');
      }
      if (op.area !== undefined) {
        porTxt(e, reg, 'ciencia_area', op.area);
        // A linha marcada em outra área sai da frente da fila: toda a verba vai para esta.
        if (op.area && op.linha === undefined && txt(e, 'ciencia_linha') && !txt(e, 'ciencia_linha').startsWith(`${op.area}-`)) porTxt(e, reg, 'ciencia_linha', '');
        partes.push(op.area ? `o foco agora é ${defArea(c, op.area)!.nome.toLowerCase()}: ${O_QUE_MUDA[op.area]}` : 'todas as áreas dividem a verba');
      }
      if (op.linha !== undefined) {
        porTxt(e, reg, 'ciencia_linha', op.linha);
        if (op.linha) {
          const [a, i] = op.linha.split('-');
          const l = defArea(c, a!)!.linhas[Number(i)]!;
          if (txt(e, 'ciencia_area') && txt(e, 'ciencia_area') !== a) {
            porTxt(e, reg, 'ciencia_area', a!);
            partes.push(`o foco passa para ${defArea(c, a!)!.nome.toLowerCase()}`);
          }
          partes.push(`os laboratórios começam por ${minuscula(l.nome)}. ${l.pergunta}`);
        } else partes.push('os laboratórios escolhem a ordem');
      }
      if (op.aberta !== undefined) {
        porTxt(e, reg, 'ciencia_destino', op.aberta ? 'aberta' : '');
        partes.push(op.aberta ? 'o que for descoberto fica aberto: muda o país mais depressa e não rende patente' : 'o que for descoberto vira patente e rende por alguns anos');
      }
      const s = partes.join('; ');
      return relato('mexeu na pesquisa da empresa', `${s.charAt(0).toUpperCase()}${s.slice(1)}${/[.?!]$/.test(s) ? '' : '.'}`);
    }
    case 'juntar':
      return juntarCaixa(e, c, reg);
    case 'laboratorio':
      return construirLaboratorio(e, c, reg);
    case 'espaco':
      return fazerEspaco(e, c, reg, op.id);
    case 'marte':
      return responderAMarte(e, c, reg, op.livre);
    case 'feito':
      return fazerFeito(e, reg, op.id);
    case 'geracao':
      return operarGeracao(e, reg, op.id, op.sim);
    case 'ministro':
      return nomear(e, reg, op.orgao, op.perfil);
    case 'autonomia':
      return darAutonomia(e, reg, op.orgao, op.sim);
    case 'lance':
      return disputar(e, c, reg, op.id, op.preco, origem);
    case 'salario':
      definirTexto(e, reg, 'eu', 'ft_salario', String(op.parte));
      return op.parte === 0
        ? relato('abriu mão do salário de dono', 'Você abriu mão do salário de dono. O lucro fica na empresa ou sai como dividendo, do jeito que você deixou.')
        : relato(`fixou o próprio salário em ${op.parte}% do lucro`, `Seu salário de dono passa a ser ${op.parte}% do lucro que cabe a você, todo ano que houver lucro e caixa.${op.parte >= 15 ? ' É menos dinheiro para a empresa crescer.' : ''}`);
    case 'bonus':
      return responderAoBonus(e, reg, op.resposta);
    case 'negocio':
      return abrirNegocio(e, c, reg, e.entidades[op.empresa]!, op.id);
    case 'apoiar':
      return apoiar(e, c, reg, op.quem);
    case 'reformar': {
      const b = e.entidades[op.bem]!;
      const custo = custoDaReforma(b);
      movimentar(e, reg, { dinheiro: -custo, contraparte: 'mercado' }, 'eu', 'reforma');
      somar(e, reg, b.id, 'valor', Math.round(custo * 1.25), 'reforma');
      definirNumero(e, reg, b.id, 'fr_reforma', e.ano);
      somar(e, reg, 'eu', 'felicidade', 1);
      return relato('reformou um imóvel', `Reforma pronta (${b.nome}): ${reais(custo)} e três prazos furados. O imóvel vale ${reais(custo * 1.25)} a mais, e o aluguel vai junto.`);
    }
    case 'abrir': {
      const b = e.entidades[op.bem]!;
      const custo = custoDeAbrir(b);
      movimentar(e, reg, { dinheiro: -custo, contraparte: 'mercado' }, 'eu', 'portas_abertas');
      definirNumero(e, reg, b.id, 'fr_aberto', e.ano);
      somar(e, reg, 'eu', 'fama', 2);
      somar(e, reg, 'eu', 'influencia', 1);
      somar(e, reg, 'eu', 'felicidade', 2);
      return relato('abriu as portas de um imóvel para o bairro', `Você abriu as portas (${b.nome}) por uma temporada: cursinho de manhã, baile à noite. Sumiram duas colheres e apareceram trinta amigos.`);
    }
    case 'emprestar': {
      const r = operarTesouro(e, { tipo: 'comprarTitulo', valor: op.valor, prazo: op.prazo }, reg, origem);
      porNum(e, reg, `obra_${op.area}`, Math.round((num(e, `obra_${op.area}`) + Math.min(3, op.valor / (pibDaqui(e) * 0.0008))) * 100) / 100);
      return relato(`emprestou dinheiro ao governo para ${NOME_DA_AREA[op.area]}`, `${r.texto} O contrato diz para onde vai: ${NOME_DA_AREA[op.area]}.`);
    }
  }
}

/** O ano das frentes, depois do ano das empresas (o caixa que sobrou é o que se decide). */
export function anoDasFrentes(e: EstadoVida, c: Conteudo): void {
  // Cada assunto sorteia do próprio ramo: um passo a mais na pesquisa não muda a obra nem o plano de um irmão.
  const sorteio = raiz(e.rng);
  conferirDona(e, c);
  anoDoSalario(e);
  comRamo(e, 'ciencia', () => anoDaCiencia(e, c), sorteio);
  comRamo(e, 'nacoes', () => anoDasNacoes(e, c), sorteio);
  comRamo(e, 'espaco', () => anoDoEspaco(e, c), sorteio);
  comRamo(e, 'estado', () => anoDoEstado(e, c), sorteio);
  anoDaGeracao(e);
  impostoDoParado(e);
  comRamo(e, 'planos', () => anoDasAmbicoes(e, c), sorteio);
}

/** Quanto a operação de um país vale se vendida (a tela confirma antes). */
export { vendaDa };

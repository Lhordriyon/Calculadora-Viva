/**
 * Aplica os efeitos de um storylet. Toda mudança vai para o registro da
 * entrada que a causou (o livro-razão); `ator` resolve os caminhos "ator.x".
 */
import { DESCOBERTA_SOZINHA } from './segredos.ts';
import { moraFora } from './fora.ts';
import { seguirProposta } from './diretoria.ts';
import { aplicarV, motivoV } from './conexoes.ts';
import { largarSonhoHerdado, passarSonho, responderAoPrazo, sonhar } from './projetos.ts';
import { ATIVOS, ATRIBUTOS, type PapelNovo } from './constantes.ts';
import { cidadeDeQuemMoraLonge, ganharCidadania, mudarPorEfeito } from './mudanca.ts';
import { pesosDoPerfil, realocar } from './carteira.ts';
import { comprarPorEfeito, venderParteDosTitulos } from './tesouro.ts';
import { motivoParaNaoOperarBem, operarBem } from './bens.ts';
import { acertarDotacao, fundarIlha } from './coroa.ts';
import { corrigir, espalhar } from './versoes.ts';
import { dividirACasa } from './portas.ts';
import { fecharDomingo, guardarDomingo } from './domingo.ts';
import { compromissosCom, quemFechava, defCampo, entidadeDe, lerCaminho, patrimonioDe, separar, quemCuida } from './campos.ts';
import { abrirCompromisso, fecharCompromisso, responderAEquipe } from './compromissos.ts';
import { negociarVotos, votosParaMaioria } from './controle.ts';
import { mexerNosPares } from './pares.ts';
import { lugarDeAmigo } from './familia.ts';
import { oQueLevou } from './decisao.ts';
import type { Conteudo } from './conteudo.ts';
import { abaterDivida, contrairEmprestimo, multiplicarDivida, renegociar } from './dividas.ts';
import { movimentar } from './economia.ts';
import { abrirCapital, abrirPorEfeito, empresaComSubsidiarias, fecharEmpresa, multiplicarEmpresa, recomprar, rodadaDeInvestimento, unirRival, venderParte, venderSubsidiarias } from './empresa.ts';
import { decidirNoNegocio, valorNaEmpresa } from './negocio.ts';
import { cabeAVista, salarioDeAntes, salarioNovo, trabalhoPerdido } from './bolso.ts';
import type { Efeitos, Storylet } from './esquema.ts';
import { definirNumero, definirTexto, ganhar, perder, somar, somarQualidade } from './livro.ts';
import { colegaViraChefe, criarPersonagem, morrerPersonagem, partir, promover } from './pessoas.ts';
import { abrirPromissoria, fecharPromissoria, pagarPromissoria, promissoriasCom, prorrogarPromissoria } from './promissorias.ts';
import { inteiro } from './rng.ts';
import { empregarPorEfeito, noGenero, subirDeCargo } from './carreira.ts';
import type { EstadoVida, Genero, Mudanca } from './tipos.ts';
import { magoaQueDoi } from './regras.ts';

export interface ContextoEfeito {
  /** Entrada do livro que está sendo escrita (vira a causa das qualidades e agendamentos). */
  origem: number;
  ator?: string | undefined;
  /** A outra pessoa da cena ({fonte}): quem contou, ou o outro lado da briga. */
  fonte?: string | undefined;
  reg: Mudanca[];
  /** Valores calculados na hora (ex.: {transferido}) para o texto. */
  valores: Record<string, number>;
  /** Quem os efeitos criaram, pelo papel: o segundo filho é `filho2`, e o texto que diz {filho} fala dele. */
  criados?: Record<string, string>;
  /** Palavras que os efeitos decidiram, para o texto ({pagou}: "à vista" ou "em parcelas"). */
  textos?: Record<string, string>;
  /** Os trechos que a cena mostrou: o ofício que ela nomeou é o que a pessoa passa a ter. */
  trechos?: Storylet['trechos'];
  /** A ação é de estar junto (a pelada, a festa da cidade): só aproxima quem mora perto. */
  presencial?: boolean;
}

/** O ofício que a cena dá: "roupeiro|roupeira" no gênero de quem joga, ou "{virar}", o trecho que a própria cena mostrou. */
function oficioDaCena(texto: string, ctx: ContextoEfeito, genero: Genero | undefined): string {
  const trecho = /^\{([a-z_]+)\}$/.exec(texto)?.[1];
  if (!trecho) return noGenero(texto, genero);
  return (ctx.trechos?.[trecho]?.[0]?.texto ?? '').replace(/\{([^{}|]*)\|([^{}|]*)\}/g, genero === 'f' ? '$2' : '$1');
}

function ajustar(atual: number, ajuste: number | { definir: number }): number {
  return Math.max(0, typeof ajuste === 'number' ? atual + ajuste : ajuste.definir);
}

/** Os campos do caixa de uma pessoa: o dinheiro, as classes investidas e a dívida (mudança neles tem contraparte). */
const CAMPOS_DE_CAIXA = new Set<string>(['dinheiro', ...ATIVOS, 'divida']);

/** Os caminhos de qualidade em efeitos aceitam "ator.x"; sem ponto, são de quem joga. */
function qualidade(caminho: string, ator: string | undefined): { ent: string; nome: string } {
  const { ent, campo } = separar(caminho);
  return { ent: entidadeDe(ent, ator), nome: campo };
}

/** Os campos do laço com alguém: só se mexem com quem está na vida. */
const RELACAO: ReadonlySet<string> = new Set(['vinculo', 'confianca', 'magoa']);

/** A pessoa (ou o bicho) deste papel já morreu? */
const jaMorreu = (e: EstadoVida, id: string): boolean => {
  const en = e.entidades[id];
  return en !== undefined && id !== 'eu' && en.vivo === false && (en.tipo === 'pessoa' || en.tipo === 'animal');
};

/** O salário que o conteúdo tem em mente quando escreve um aumento, e o maior aumento que uma cena dá em proporção. */
const SALARIO_ESCRITO = 60_000;
const AUMENTO_MAXIMO = 0.15;

/** O aumento (ou o corte) de R$ 500 por mês escrito para um salário comum vale a mesma proporção num salário grande. */
function noTamanhoDoSalario(d: number, renda: number): number {
  return renda <= SALARIO_ESCRITO ? d : Math.sign(d) * Math.max(Math.abs(d), Math.round(Math.min(Math.abs(d) / SALARIO_ESCRITO, AUMENTO_MAXIMO) * renda));
}

export function aplicarEfeitos(e: EstadoVida, c: Conteudo, ef: Efeitos | undefined, ctx: ContextoEfeito): void {
  if (!ef) return;
  const { reg, ator, origem } = ctx;
  for (const at of ATRIBUTOS) {
    const v = ef[at];
    if (v) somar(e, reg, 'eu', at, v);
  }
  const eu = e.entidades['eu']!;
  const setorAntes = eu.t['setor'];
  // A cidade muda antes do resto: a renda e a despesa que a cena define são as de lá.
  if (ef.mudarCidade) mudarPorEfeito(e, c, reg, ef.mudarCidade, origem);
  // Ninguém reina de longe: a coroa e o Regime trazem quem mora fora de volta.
  else if (moraFora(e) && ef.marcas?.some((m) => m === 'monarca' || m === 'ditador')) mudarPorEfeito(e, c, reg, 'natal', origem);
  if (ef.cidadania) ganharCidadania(e, c, reg, origem);
  // O dinheiro do conteúdo é com o mercado (quem vende, quem paga, quem dá o golpe), salvo quando o bloco diz outra
  // contraparte; a dívida é contrato com o banco (dividas.ts): a nova é um empréstimo que nasce desta entrada.
  const contraparte = ef.contraparte ?? (moraFora(e) ? 'exterior' : 'mercado');
  if (ef.dividaFator !== undefined) multiplicarDivida(e, reg, ef.dividaFator);
  if (ef.renegociar) renegociar(e, reg, ef.renegociar.desconto, origem);
  if (ef.pagar) {
    const aVista = cabeAVista(e, ef.pagar);
    if (aVista) movimentar(e, reg, { dinheiro: -ef.pagar, contraparte: 'mercado' });
    else contrairEmprestimo(e, reg, ef.pagar, origem);
    (ctx.textos ??= {})['pagou'] = aVista ? 'à vista' : 'em parcelas';
  }
  if (ef.divida && ef.divida > 0) contrairEmprestimo(e, reg, ef.divida, origem);
  else if (ef.divida && ef.divida < 0) abaterDivida(e, reg, -ef.divida);
  if (ef.patrimonioFator !== undefined) {
    const f = ef.patrimonioFator - 1;
    somar(e, reg, 'eu', 'dinheiro', Math.max(0, eu.n['dinheiro'] ?? 0) * f, undefined, contraparte);
    for (const a of ATIVOS) if (eu.n[a]) somar(e, reg, 'eu', a, (eu.n[a] ?? 0) * f, undefined, contraparte);
  }
  const guarda = ef.investirParte ? Math.max(ef.investir ?? 0, Math.round(Math.max(0, eu.n['dinheiro'] ?? 0) * ef.investirParte)) : ef.investir;
  if (ef.dinheiro || guarda) movimentar(e, reg, { dinheiro: ef.dinheiro, investir: guarda, pesos: pesosDoPerfil(e, c), contraparte });
  if (ef.realocar) realocar(e, reg, ef.realocar.de, ef.realocar.para, ef.realocar.fracao);
  if (ef.venderTitulos !== undefined) venderParteDosTitulos(e, reg, ef.venderTitulos);
  if (ef.comprarTitulo) comprarPorEfeito(e, reg, ef.comprarTitulo, ef.comprarTitulo.prazo, origem);
  if (ef.comprarBem && motivoParaNaoOperarBem(e, c, { tipo: 'comprar', item: ef.comprarBem }) === null) operarBem(e, c, { tipo: 'comprar', item: ef.comprarBem }, reg, origem);
  if (ef.fundarIlha) fundarIlha(e, reg);
  if (ef.rendaFator !== undefined) somar(e, reg, 'eu', 'renda', (eu.n['renda'] ?? 0) * (ef.rendaFator - 1));
  if (ef.renda !== undefined) definirNumero(e, reg, 'eu', 'renda', typeof ef.renda === 'number' ? ajustar(eu.n['renda'] ?? 0, noTamanhoDoSalario(ef.renda, eu.n['renda'] ?? 0)) : salarioNovo(e, eu.n['renda'] ?? 0, ef.renda));
  if (ef.custo !== undefined) definirNumero(e, reg, 'eu', 'custo', ajustar(eu.n['custo'] ?? 0, ef.custo));
  if (ef.custoDoPatrimonio !== undefined) somar(e, reg, 'eu', 'custo', Math.max(0, patrimonioDe(eu)) * ef.custoDoPatrimonio);
  if (ef.custoFator !== undefined) somar(e, reg, 'eu', 'custo', (eu.n['custo'] ?? 0) * (ef.custoFator - 1));
  // A empresa nasce antes dos caminhos: "empresa.tracao" no mesmo bloco já vale para ela.
  if (ef.abrirEmpresa) ctx.valores['capital'] = abrirPorEfeito(e, c, reg, ef.abrirEmpresa, ator, origem);
  if (ef.empresaFator !== undefined) multiplicarEmpresa(e, c, reg, ef.empresaFator);
  if (ef.negocio) decidirNoNegocio(e, c, reg, ef.negocio, origem);
  if (ef.unirRival) unirRival(e,c,reg,origem);
  if (ef.rodada) ctx.valores['rodada'] = rodadaDeInvestimento(e, reg, ef.rodada.parte);

  if (ef.aoOutro && ctx.fonte && e.entidades[ctx.fonte] && !jaMorreu(e, ctx.fonte)) for (const [k, v] of Object.entries(ef.aoOutro)) if (v) somar(e, reg, ctx.fonte, k, v);

  // O carinho do dia a dia é de quem mora com a criança: com a mãe em outra casa, a louça lavada aproxima o pai.
  const cuida = ef.quemCuida ? quemCuida(e) : undefined;
  if (cuida && !jaMorreu(e, cuida)) somar(e, reg, cuida, 'vinculo', ef.quemCuida!);

  // Campos por caminho ("mae.vinculo": 10, "ator.ocupacao": {"definir": "..."}).
  for (const [chave, valor] of Object.entries(ef)) {
    if (!chave.includes('.') || valor === undefined) continue;
    const { ent: bruto, campo } = separar(chave);
    const ent = entidadeDe(bruto, ator);
    // Quem morreu não sente mais nada: o almoço de domingo aproxima a mãe, não o pai que se foi.
    if (!e.entidades[ent] || jaMorreu(e, ent)) continue;
    // Nem se aproxima quem foi embora: o almoço de domingo e a ligação para casa são com quem ficou (I-440). A cena que é com
    // a pessoa (o ator, ou o pai que reaparece) continua valendo.
    if (ent !== ator && RELACAO.has(campo) && e.entidades[ent]!.q['ausente']) continue;
    // A pelada de sábado não aproxima o amigo que mora a três mil quilômetros (I-518).
    if (ctx.presencial && ent !== ator && RELACAO.has(campo) && typeof valor === 'number' && valor > 0 && e.entidades[ent]!.q['mora_longe']) continue;
    const def = defCampo(ent, campo);
    if (!def || def.derivado) continue;
    // Dinheiro, investimento e dívida de alguém por caminho ("mae.dinheiro": 5000) também têm contraparte.
    const p = CAMPOS_DE_CAIXA.has(campo) ? (campo === 'divida' ? 'banco' : contraparte) : undefined;
    if (ent === 'eu' && campo === 'divida' && typeof valor === 'number') {
      // A dívida de quem joga é a soma dos contratos: por caminho, ela nasce ou encolhe como pelo bloco.
      if (valor > 0) contrairEmprestimo(e, reg, valor, origem);
      else abaterDivida(e, reg, -valor);
    } else if (typeof valor === 'number') {
      if (ent === 'eu' && def.sistema === 'dinheiro' && campo === 'dinheiro') movimentar(e, reg, { dinheiro: valor, contraparte });
      // O valor da empresa que já é negócio anda pelo negócio (negocio.ts): o ganho vira estrutura, a perda sai do caixa.
      else if (campo === 'valor' && e.entidades[ent]!.tipo === 'empresa' && e.entidades[ent]!.n['capacidade'] !== undefined) valorNaEmpresa(e, c, reg, ent, valor);
      else somar(e, reg, ent, campo, campo === 'magoa' ? magoaQueDoi(e.entidades[ent]!.n['magoa'] ?? 0, valor) : valor, undefined, p);
    } else if (typeof valor === 'object' && 'definir' in valor) {
      if (typeof valor.definir === 'string') definirTexto(e, reg, ent, campo, ent === 'eu' && campo === 'ocupacao' ? oficioDaCena(valor.definir, ctx, eu.genero) : valor.definir);
      else definirNumero(e, reg, ent, campo, valor.definir, undefined, p);
    } else if (typeof valor === 'object' && 'copiar' in valor) {
      const v = lerCaminho(e, String(valor.copiar), ator);
      if (typeof v === 'string' && v !== '') definirTexto(e, reg, ent, campo, v);
      else if (typeof v === 'number') definirNumero(e, reg, ent, campo, v);
    }
  }
  // A escolha que muda a forma da coroa (voltar ao salário depois do protesto) já vale para a dotação do ano que vem.
  if ('pais.coroa' in ef || 'ilha.coroa' in ef) acertarDotacao(e, c, reg);

  // Um storylet que troca a ocupação ou zera a renda (a demissão, o bico) encerra a carreira escolhida na folha,
  // e o salário em dólar, que era daquele emprego.
  const zerou = ef.renda !== undefined && typeof ef.renda === 'object' && 'definir' in ef.renda && ef.renda.definir === 0;
  // Quem passa a viver da própria empresa também largou o emprego (o engenheiro que pegou a rescisão e abriu a loja não é mais promovido).
  const virouDono = (ef.marcas ?? []).includes('empresa.sustenta');
  const trocou = ef['eu.ocupacao'] !== undefined || ef['eu.setor'] !== undefined || zerou || virouDono;
  if (ef['eu.ocupacao'] === undefined && ef.emprego === undefined && (zerou || virouDono)) definirTexto(e, reg, 'eu', 'ocupacao', zerou ? '' : eu.genero === 'f' ? 'dona do próprio negócio' : 'dono do próprio negócio');
  if (ef['eu.carreira'] === undefined && trocou && (eu.t['carreira'] ?? '') !== '') {
    definirTexto(e, reg, 'eu', 'carreira', '');
    definirNumero(e, reg, 'eu', 'nivel', 0);
  }
  if (trocou && !(ef.marcas ?? []).includes('salario_em_dolar')) perder(e, reg, 'eu', 'salario_em_dolar');
  // Quem volta ao emprego de onde saiu volta ao mesmo crachá: a ocupação e o cargo que tinha, pelo livro.
  if (typeof ef.renda === 'object' && 'deAntes' in ef.renda && ef.renda.deAntes === 1 && !eu.t['ocupacao']) {
    const volta = trabalhoPerdido(e);
    definirTexto(e, reg, 'eu', 'ocupacao', volta.ocupacao);
    definirTexto(e, reg, 'eu', 'carreira', volta.carreira);
    definirNumero(e, reg, 'eu', 'nivel', volta.nivel);
  }
  // O emprego da história é uma profissão: tem cargo, promoção e nome na área. A marca de servidor, que a cena já deu, volta.
  if (ef.emprego) {
    // O diploma do curso técnico, dado na mesma cena, já conta para o cargo de entrada.
    for (const m of ef.marcas ?? []) if (m.startsWith('tecnico_') && !eu.q[m]) ganhar(e, reg, 'eu', m, origem);
    empregarPorEfeito(e, c, reg, ef.emprego, ef.renda !== undefined ? (eu.n['renda'] ?? 0) : null, setorAntes);
    for (const m of ['servidor', 'salario_em_dolar']) if (ef.marcas?.includes(m)) ganhar(e, reg, 'eu', m, origem);
  }

  if (ef.transferir) {
    const t = ef.transferir;
    const de = entidadeDe(t.de, ator);
    const para = entidadeDe(t.para, ator);
    const quem = e.entidades[de];
    if (quem && e.entidades[para] && !jaMorreu(e, de) && !jaMorreu(e, para)) {
      const disponivel = Math.max(0, de === 'eu' ? patrimonioDe(quem) : (quem.n['dinheiro'] ?? 0));
      let valor = t.devolve ? oQueLevou(e, de) : (t.valor ?? disponivel * (t.fracao ?? 0));
      if (t.max !== undefined) valor = Math.min(valor, t.max);
      valor = Math.round(Math.min(valor, disponivel) / 50) * 50;
      if (valor > 0) {
        if (de === 'eu') movimentar(e, reg, { dinheiro: -valor, contraparte: para });
        else somar(e, reg, de, 'dinheiro', -valor, undefined, para);
        if (para === 'eu') movimentar(e, reg, { dinheiro: valor, contraparte: de });
        else somar(e, reg, para, 'dinheiro', valor, undefined, de);
      }
      ctx.valores['transferido'] = valor;
    }
  }

  // O empréstimo entre pessoas: o dinheiro anda como na transferência, e nasce a promissória (promissorias.ts).
  if (ef.emprestar) {
    const t = ef.emprestar;
    const de = entidadeDe(t.de, ator);
    const para = entidadeDe(t.para, ator);
    const quem = e.entidades[de];
    if (quem && e.entidades[para] && !jaMorreu(e, de) && !jaMorreu(e, para)) {
      const disponivel = Math.max(0, de === 'eu' ? patrimonioDe(quem) : (quem.n['dinheiro'] ?? 0));
      let valor = t.valor ?? disponivel * (t.fracao ?? 0);
      if (t.max !== undefined) valor = Math.min(valor, t.max);
      valor = Math.round(Math.min(valor, disponivel) / 50) * 50;
      if (valor > 0) {
        if (de === 'eu') movimentar(e, reg, { dinheiro: -valor, contraparte: para }, 'eu', 'emprestimo');
        else somar(e, reg, de, 'dinheiro', -valor, 'emprestimo', para);
        if (para === 'eu') movimentar(e, reg, { dinheiro: valor, contraparte: de }, 'eu', 'emprestimo');
        else somar(e, reg, para, 'dinheiro', valor, 'emprestimo', de);
        abrirPromissoria(e, reg, de, para, valor, t.anos, origem);
      }
      ctx.valores['emprestado'] = valor;
    }
  }
  if (ef.acertar) {
    let total = 0;
    for (const ct of promissoriasCom(e, entidadeDe(ef.acertar, ator))) {
      total += pagarPromissoria(e, reg, ct, ct.n['saldo'] ?? 0, 'quitacao');
      fecharPromissoria(e, reg, ct, 'quitada');
    }
    ctx.valores['acertado'] = total;
  }
  if (ef.perdoar) {
    let total = 0;
    for (const ct of promissoriasCom(e, entidadeDe(ef.perdoar, ator))) {
      total += ct.n['saldo'] ?? 0;
      fecharPromissoria(e, reg, ct, 'perdao');
    }
    ctx.valores['perdoado'] = total;
  }
  if (ef.prorrogar) for (const ct of promissoriasCom(e, entidadeDe(ef.prorrogar.com, ator))) prorrogarPromissoria(e, reg, ct, ef.prorrogar.anos);

  // Vender ou fechar vem depois dos caminhos: a empresa ainda existe para o que o bloco muda nela.
  if (ef.venderEmpresa) ctx.valores['venda'] = venderParte(e, reg, ef.venderEmpresa.fracao, ef.venderEmpresa.premio ?? 1);
  if (ef.fecharEmpresa) ctx.valores['sobra'] = fecharEmpresa(e, reg, ef.fecharEmpresa.sobra);
  if (ef.venderSubsidiarias) {
    const v = ef.venderSubsidiarias;
    // As subsidiárias pequenas (o contador dentro do valor) podem estar em qualquer empresa sua no grupo (a concorrente
    // comprada vem com as dela): vende da que você cuida de perto, ou da sua que tiver mais.
    const id = empresaComSubsidiarias(e);
    const subs = (id ? e.entidades[id]?.n['subsidiarias'] : 0) ?? 0;
    const quantas = v.fracao !== undefined ? Math.ceil(subs * v.fracao) : v.quantas;
    ctx.valores['venda'] = id ? venderSubsidiarias(e, c, reg, v.premio ?? 1, id, quantas).preco : 0;
  }
  if (ef.abrirCapital) ctx.valores['venda'] = abrirCapital(e, reg, origem);

  for (const caminho of ef.removerMarcas ?? []) {
    // Quem volta a trabalhar volta a ganhar o que ganhava: somar R$ 18 mil por ano servia à diarista e sumia na conta da médica.
    if (caminho === 'mae_em_casa' && eu.q['mae_em_casa']) definirNumero(e, reg, 'mae', 'renda', salarioDeAntes(e));
    const q = qualidade(caminho, ator);
    perder(e, reg, q.ent, q.nome);
    // Quem confessou não é descoberto depois: o botão que a neta devolveu não aparece na terra quinze anos mais tarde (I-518).
    const sozinho = q.nome.startsWith('escondido_') ? DESCOBERTA_SOZINHA[q.nome.slice(10)] : undefined;
    if (sozinho) e.agenda = e.agenda.filter((a) => a.evento !== sozinho);
  }
  for (const caminho of ef.marcas ?? []) {
    const q = qualidade(caminho, ator);
    // Quem vai embora numa cena vai para algum lugar: sem a cidade, o telefonema de anos depois vinha do hospital "em" nada (I-504).
    const foi = q.nome === 'mora_longe' ? e.entidades[q.ent] : undefined;
    if (foi && !foi.t['cidade'] && c && !jaMorreu(e, q.ent)) definirTexto(e, reg, q.ent, 'cidade', cidadeDeQuemMoraLonge(e, c, foi));
    if (q.ent === ator || !jaMorreu(e, q.ent)) ganhar(e, reg, q.ent, q.nome, origem);
  }
  for (const [caminho, delta] of Object.entries(ef.qualidades ?? {})) {
    const q = qualidade(caminho, ator);
    if (q.ent === ator || !jaMorreu(e, q.ent)) somarQualidade(e, reg, q.ent, q.nome, delta, origem);
  }
  for (const papel of ef.personagens ?? []) {
    const id = criarPersonagem(e, c, papel as PapelNovo, reg);
    if (id) (ctx.criados ??= {})[papel] = id;
  }
  if (ef.proposta !== undefined) seguirProposta(e, c, reg, ef.proposta, origem);
  if (ef.recomprar) ctx.valores['custo'] = recomprar(e, reg);
  if (ef.planoAvisado) responderAoPrazo(e, c, reg, ef.planoAvisado);
  if (ef.sonhar) sonhar(e, c, reg, ef.sonhar, origem);
  if (ef.bairro) {
    if (!e.entidades['pais']!.n['rua_v']) aplicarV(e, { acao: 'bairro', via: 'ouvir' }, reg);
    aplicarV(e, { acao: 'bairro', via: ef.bairro }, reg);
  }
  if (ef.van && !motivoV(e, { acao: 'linha', via: 1 })) aplicarV(e, { acao: 'linha', via: 1 }, reg);
  if (ef.legado) definirNumero(e, reg, 'pais', `via_${ef.legado.id}`, ef.legado.via + 1);
  if (ef.passarSonho) passarSonho(e, c, reg);
  if (ef.largarSonhoHerdado) largarSonhoHerdado(e, c, reg);
  if (ef.subirDeCargo) {
    const subiu = subirDeCargo(e, c, reg);
    if (subiu) (ctx.textos ??= {})['cargo'] = subiu.cargo;
  }
  if (ef.colega === 'vira_chefe') {
    colegaViraChefe(e, reg);
    // É a mesma pessoa no papel novo: dali em diante, o texto e o que se agenda falam dela como chefe.
    if (ator === 'colega') (ctx.criados ??= {})['ator'] = 'chefe';
  } else if (ef.colega === 'sai') {
    // Quem saiu deixa o papel vazio, e o desfecho ainda fala dessa pessoa.
    const quem = e.entidades['colega'];
    if (quem && ator === 'colega') ctx.textos = { ...ctx.textos, ator: quem.nome, 'ator.quem': quem.nome };
    partir(e, 'colega', reg);
  }
  if (ef.prometer) abrirCompromisso(e, reg, ef.prometer.trato, ef.prometer.com ?? ator ?? '', ef.prometer.anos, origem);
  if (ef.guardarDomingo) (ctx.textos ??= {})['quem_veio'] = guardarDomingo(e, c, reg, ef.guardarDomingo, ator, origem);
  if (ef.fecharDomingo) fecharDomingo(e, reg);
  if (ef.dividirACasa) (ctx.textos ??= {})['divide'] = dividirACasa(e, reg, origem) || 'amigos';
  if (ef.espalhar) (ctx.textos ??= {})['ouviram'] = espalhar(e, reg, ef.espalhar, origem);
  if (ef.corrigir) (ctx.textos ??= {})['correcao'] = corrigir(e, reg, ef.corrigir === 'ator' ? ator : undefined);
  if (ef.equipe) responderAEquipe(e, reg, ef.equipe, origem);
  if (ef.pares) mexerNosPares(e, reg, ef.pares.faz, ef.pares.prometidos);
  if (ef.votos) {
    const emp = e.entidades['empresa'];
    const como = ef.votos === 'comprar' ? 'comprar' : 'cancelar';
    if (emp) ctx.valores['custo'] = negociarVotos(e, reg, emp, como, votosParaMaioria(emp.n['participacao'] ?? 1, como) - (ef.votos === 'empatar' ? 1 : 0));
  }
  if (ef.cumprir) for (const x of compromissosCom(e, ator)) fecharCompromisso(e, reg, x, ef.cumprir);
  // Quem aprendeu com você e comprou a empresa fica na sua vida.
  const chegando = ef.virarAmigo ? ator : ef.equipe === 'vendeu' && quemFechava(e) === 'aprendiz' ? 'aprendiz' : undefined;
  if (chegando) {
    const vaga = lugarDeAmigo(e);
    if (vaga) {
      promover(e, c, chegando, vaga, reg);
      (ctx.criados ??= {})['ator'] = vaga;
    }
  }
  if (ef.promover) {
    const de = ef.promover.de === 'ator' ? (ator ?? 'ator') : ef.promover.de;
    const quem = e.entidades[de];
    promover(e, c, de, ef.promover.para, reg);
    // O ex que volta é a mesma pessoa no papel novo: dali em diante, o texto do storylet chama o ator por ele.
    if (ef.promover.de === 'ator' && quem && e.entidades[ef.promover.para] === quem) (ctx.criados ??= {})['ator'] = ef.promover.para;
  }
  // O que se agenda junto com o nascimento de um filho (a adolescência, a formatura) é sobre esse filho.
  // O colega que virou chefe é a mesma pessoa, noutro papel; o que saiu do trabalho deixa o papel para outro, e a cena de depois não é sobre ele.
  const sobre = ctx.criados?.['filho'] ?? (ef.colega === 'vira_chefe' ? 'chefe' : ef.colega === 'sai' ? undefined : ator);
  for (const ag of ef.agendar ?? []) {
    const sorteado = typeof ag.em === 'number' ? ag.em : inteiro(e.rng, ag.em[0], ag.em[1]);
    // O que se fez criança volta antes dos 18: a cena desenhada da infância que caía aos 21 tomava o ano da formatura e do primeiro emprego.
    // O que precisa de tempo não encurta à força: a muda plantada aos 16 não passa do telhado aos 17.
    const cabem = 17 - e.idade; const minimo = typeof ag.em === 'number' ? ag.em : ag.em[0];
    const anos = cabem > 0 && cabem * 2 >= minimo && c.porId.get(ag.evento)?.encenada ? Math.min(sorteado, cabem) : sorteado;
    const quem = ag.sobre ?? sobre;
    // Quem contou o segredo é o ator de agora (a chantagem recusada): a revelação agendada fala dele como {fonte}.
    const fonte = ag.fonte === 'ator' && ator ? { fonte: ator } : {};
    e.agenda.push(quem ? { evento: ag.evento, ano: e.ano + anos, origem, ator: quem, ...fonte } : { evento: ag.evento, ano: e.ano + anos, origem });
  }
  if (ef.matar) {
    const papel = entidadeDe(ef.matar, ator);
    if (papel !== 'eu') morrerPersonagem(e, papel, reg, origem);
  }
}

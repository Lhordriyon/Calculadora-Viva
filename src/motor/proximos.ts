/**
 * O próximo passo (I-224): até três coisas que dá para fazer agora, com o porquê, tiradas do estado. É o que o iniciante
 * vê primeiro, o que o robô segue e o que evita que alguém com dinheiro parado ache que o jogo acabou. Só entra o que é
 * possível neste ano; a ordem é a da folga (o que pede resposta, o que falta ao país, o que o caixa já paga).
 */
import { anosPagos, motivoGeracao, OBRAS_DE_GERACAO, parcelaDaObra } from './geracao.ts';
import { caixaParaJuntar } from './capital.ts';
import { custoDoFeito, custoNoEspaco, FEITOS, marteEspera, motivoEspaco, motivoFeito, nivelNoEspaco, vezesDoFeito } from './alem.ts';
import { faltaNoPlano, motivoDoApoio, planoDe } from './ambicoes.ts';
import { empresasDe } from './campos.ts';
import { custoDoLaboratorio, minuscula, PASSOS_POR_LABORATORIO, previsaoDaCiencia, verbaDaCiencia } from './ciencia.ts';
import type { Conteudo } from './conteudo.ts';
import { editaisDoAno, ministroDe, MINISTERIOS, motivoDoLance } from './estado.ts';
import { motivoFrente, type EscolhaDeFrente } from './frente-operar.ts';
import { livreDe, num, operadora, pibDaqui } from './frentes.ts';
import { ALCADAS, blocoDa, contaDa, daNacao, passoEm, oQueFalta } from './nacoes.ts';
import { custoDoNegocio, negociosDo, temNegocio } from './negocios.ts';
import { jogadorGoverna } from './pais.ts';
import { bonusNaMesa } from './salario.ts';
import { formatarDinheiro as reais } from './texto.ts';
import type { EstadoVida } from './tipos.ts';

export interface Proximo {
  id: string;
  /** Onde fica na tela. */
  aba: 'familia' | 'empresas' | 'mundo' | 'ciencia' | 'espaco' | 'feitos' | 'governo' | 'licitacoes';
  titulo: string;
  porque: string;
  /** O que um toque faz; sem ela, a sugestão só leva à aba. */
  op?: EscolhaDeFrente;
}

export function proximosPassos(e: EstadoVida, c: Conteudo, quantos = 3): Proximo[] {
  const saida: Proximo[] = [];
  const por = (p: Proximo): void => {
    if (!p.op || motivoFrente(e, c, p.op) === null) saida.push(p);
  };
  if (!e.vivo) return [];
  const bonus = bonusNaMesa(e);
  if (bonus) por({ id: 'bonus', aba: 'empresas', titulo: 'Responder ao bônus', porque: `${bonus.empresa.nome} ofereceu ${reais(bonus.valor)}. A oferta vale só neste ano.` });
  if (marteEspera(e)) por({ id: 'marte', aba: 'espaco', titulo: 'Responder a Marte', porque: 'A colônia pediu autonomia e espera a sua resposta.' });
  const comPlano = Object.values(e.entidades).find((x) => x.tipo === 'pessoa' && x.vivo !== false && (x.n['vinculo'] ?? 0) >= 60 && planoDe(c, x) && (x.n['fr_plano_ajuda'] ?? 0) === 0 && motivoDoApoio(e, c, x.id) === null && faltaNoPlano(e, c, x) < (e.entidades['eu']!.n['dinheiro'] ?? 0) * 0.25);
  if (comPlano) por({ id: 'apoiar', aba: 'familia', titulo: `Ajudar ${comPlano.nome}`, porque: `Quer ${planoDe(c, comPlano)!.quer}. Faltam ${reais(faltaNoPlano(e, c, comPlano))}, menos de um quarto do que você tem na conta.`, op: { acao: 'apoiar', quem: comPlano.id } });
  if (e.idade < 18) return saida.slice(0, quantos);

  if (jogadorGoverna(e, c)) {
    const vago = MINISTERIOS.find((m) => !ministroDe(e, m.id));
    if (vago) por({ id: 'ministro', aba: 'governo', titulo: `Nomear o ministério (${vago.nome})`, porque: `Está sem ninguém seu. É ele que muda ${vago.muda}.`, op: { acao: 'ministro', orgao: vago.id, perfil: 'tecnico' } });
  }
  const x = operadora(e);
  if (!x) return saida.slice(0, quantos);
  const livre = livreDe(e, x);
  const junto = caixaParaJuntar(e);
  if (junto.valor > Math.max(livre * 4, pibDaqui(e) * 0.001)) por({ id: 'juntar', aba: 'feitos', titulo: 'Juntar o caixa do grupo', porque: `${x.nome} paga as grandes obras e tem ${reais(livre)} livres. Há ${reais(junto.valor)} parados em ${junto.empresas === 1 ? 'outra empresa' : `outras ${junto.empresas} empresas`}.`, op: { acao: 'juntar' } });
  const edital = editaisDoAno(e, c).find((y) => motivoDoLance(e, c, y.obra.id) === null);
  if (edital) por({ id: 'lance', aba: 'licitacoes', titulo: `Disputar a licitação (${minuscula(edital.obra.nome)})`, porque: `O governo paga ${reais(edital.valor)} por ano, durante oito anos, para acabar com ${edital.obra.falta}.`, op: { acao: 'lance', id: edital.obra.id, preco: 'justo' } });
  // A frente nova mais barata que cabe com folga no caixa de alguma empresa.
  const frente = empresasDe(e)
    .flatMap((emp) => negociosDo(c, emp.t['setor']).map((d, i) => ({ emp, d, i })))
    .filter((y) => !temNegocio(y.emp, y.i) && custoDoNegocio(e, y.d) <= livreDe(e, y.emp) * 0.5 && (y.emp.n['ociosidade'] ?? 0) < 25)
    .sort((a, b) => b.d.custo - a.d.custo)[0];
  if (frente) por({ id: 'negocio', aba: 'empresas', titulo: `Abrir na ${frente.emp.nome}: ${minuscula(frente.d.nome)}`, porque: `${frente.d.frase} Custa ${reais(custoDoNegocio(e, frente.d))}, menos da metade do caixa livre dela.`, op: { acao: 'negocio', empresa: frente.emp.id, id: frente.d.id } });
  if (verbaDaCiencia(e) === 0 && livre > 0) por({ id: 'ciencia', aba: 'ciencia', titulo: 'Começar a pesquisar', porque: 'Com 5% do caixa livre por ano, os laboratórios já começam. O que eles descobrem muda o país.', op: { acao: 'ciencia', verba: 0.05 } });
  // Sobra verba porque falta laboratório: aí o dinheiro parado vira mais descoberta.
  if (verbaDaCiencia(e) > 0 && custoDoLaboratorio(e, c) <= livre / 5 && previsaoDaCiencia(e, c).faltaGente) por({ id: 'laboratorio', aba: 'ciencia', titulo: 'Construir um laboratório', porque: `Sobra verba e falta laboratório. Custa ${reais(custoDoLaboratorio(e, c))} e dá mais ${PASSOS_POR_LABORATORIO} passos por ano.`, op: { acao: 'laboratorio' } });
  // O país que rende mais pelo que custa, entre os que cabem em um terço do caixa.
  const la = c.frentes.nacoes.filter((d) => passoEm(e, d.id) > 0);
  let melhor: { d: (typeof la)[number]; conta: ReturnType<typeof contaDa>; nota: number } | undefined;
  for (const d of c.frentes.nacoes) {
    if (passoEm(e, d.id) > 0 || blocoDa(e, d)?.q['sancao']) continue;
    const conta = contaDa(e, c, d, la);
    if (conta.custo > livre / 3) continue;
    const nota = (conta.rende / conta.custo) * (1 - Math.min(0.9, conta.risco * 6)) * Math.log10(conta.custo);
    if (!melhor || nota > melhor.nota) melhor = { d, conta, nota };
  }
  if (melhor && la.length < 5) por({ id: 'nacao', aba: 'mundo', titulo: `Entrar ${daNacao(melhor.d, 'na')}`, porque: `${oQueFalta(melhor.d, melhor.conta.servico)} lá. Custa ${reais(melhor.conta.custo)} e rende ${reais(melhor.conta.rende)} por ano.`, op: { acao: 'nacao', id: melhor.d.id } });
  if (la.length >= 2) {
    const nivel = ALCADAS.find((a) => num(e, `alc_${a}`) === 0);
    if (nivel) por({ id: 'alcada', aba: 'mundo', titulo: { local: 'Deixar as gerências ampliarem', regional: 'Deixar os conselhos regionais abrirem países', global: 'Deixar o conselho global abrir regiões' }[nivel], porque: `Você já está em ${la.length} países. Com um limite de gasto, eles decidem sem você.`, op: { acao: 'alcada', nivel, sim: true } });
  }
  const espaco = c.frentes.espaco.filter((d) => custoNoEspaco(e, d) <= livre / 3 && motivoEspaco(e, c, d.id) === null).sort((a, b) => nivelNoEspaco(e, a.id) - nivelNoEspaco(e, b.id) || b.custo - a.custo)[0];
  if (espaco) por({ id: 'espaco', aba: 'espaco', titulo: nivelNoEspaco(e, espaco.id) > 0 ? `Ampliar ${espaco.curto}` : espaco.nome, porque: `${espaco.frase} Custa ${reais(custoNoEspaco(e, espaco))}, menos de um terço do caixa livre.`, op: { acao: 'espaco', id: espaco.id } });
  const obra = OBRAS_DE_GERACAO.find((o) => anosPagos(e, o.id) === 0 && parcelaDaObra(e, o) * 5 <= livre && motivoGeracao(e, o.id, true) === null);
  if (obra) por({ id: 'geracao', aba: 'feitos', titulo: obra.nome, porque: `${obra.frase} São ${obra.anos} anos de obra, e o caixa livre já paga cinco.`, op: { acao: 'geracao', id: obra.id, sim: true } });
  const feito = FEITOS.filter((f) => custoDoFeito(e, f) <= livre / 5 && motivoFeito(e, f.id) === null).sort((a, b) => vezesDoFeito(e, a.id) - vezesDoFeito(e, b.id))[0];
  if (feito) por({ id: 'feito', aba: 'feitos', titulo: feito.nome, porque: `${feito.frase} Custa ${reais(custoDoFeito(e, feito))}, menos de um quinto do caixa livre.`, op: { acao: 'feito', id: feito.id } });
  return saida.slice(0, quantos);
}

import { aCartaEntregueErrado, aCicatrizDaLadeira, aGalinhaEOSindico, aMateriaQueVoceColou, aSombraDaArvore, abrirACapsula, capsulaDoTempo, cartaParaAPessoaErrada, colarNaProva, cortarOProprioCabelo, criarUmaGalinha, oBarbeiroPercebeu, plantarArvore, quemGuardouACarta } from './encena/telhas2.ts';
import { aSenhoraDoTrote, levarDaVenda, oCobradorLembra, oDonoDaquelaVenda, oPapagaioAtende, oPapagaioFala, palavraoNoPapagaio, pularACatraca, troteNoTelefone } from './encena/telhas.ts';
import { aTvFoiEmbora, aTvVoltou, oCanalUnico, oSofaDoVizinho } from './encena/tv.ts';
import { boletimNaMochila, fiado, jaComi, oPratoComPires, sapatoGrande } from './encena/apertos.ts';
import { acidenteEmCasa, aAlcaDeArame, baldeDaPracinha, primeiraPalavra, primeiroDia } from './encena/comecos.ts';
import { festaEscondida, festaTema, noiteDaVela, radioDaAvo, sonho } from './encena/crescidos.ts';
import { brigaEmCasa, brigaIrmao, historiasOuTelas, lutoCedo, peitoChiando, separacao } from './encena/entreNos.ts';
import { bullying, esporte, primeiroPalco } from './encena/tentativas.ts';
import { asma, crescer, leuAntes, naoPara, ouvido, surto } from './encena/escola.ts';
import { babaFoi, contaramDoRadio, doisNatais, irmaoViu, maeTrabalha, peneira, receitaDaVo, ultimoBiscoito } from './encena/lacos.ts';
import { boletimVolta, marquinha, pressao, vizinha } from './encena/respostas.ts';
import { aCataporaDaTurma, aFestaNaSala, oBancoDoRecreio, oOnibusDaEscola, osOculosSemLente } from './encena/recreio.ts';
import { aCartaDoVizinho, aMusicaDaBaba, osCemCartoes, oSapatoPassaAdiante } from './encena/adiante.ts';
import { aFotoDaFesta, botaoNaSamambaia, carreiraFutebol, donoDaVenda, naoAcreditaMais, oBoatoCresceu, oVideoQueViralizou, sateliteNaTv, vacinaNoPosto, voPartiu } from './encena/faltavam.ts';
import { comSegundo } from './encena/segundo.ts';
import { cafeDosDezoito, canhotoDoCheque } from './encena/cheque.ts';
import { curso, primeiroEmprego } from './encena/curso.ts';
import { enem, namoro, paiVolta, listaNoCelular } from './encena/partidas.ts';
import { catapora, crecheOuVo, fomeNoFim, preEscola, vacina } from './encena/pequenos.ts';
import { aCoroaPergunta } from './encena/coroa.ts';
import { esquinaParaAlugar } from './encena/esquina.ts';
import { ladeira } from './encena/ladeira.ts';
import { VOLTARAM } from './encena/voltaram.ts';
import { NOVAS0 } from './encena/novas0.ts';
import { NOVAS1 } from './encena/novas1.ts';
import { NOVAS2 } from './encena/novas2.ts';
import { NOVAS3 } from './encena/novas3.ts';
import { NOVAS4 } from './encena/novas4.ts';
import { NOVAS5 } from './encena/novas5.ts';
import { NOVAS6 } from './encena/novas6.ts';
import { NOVAS7 } from './encena/novas7.ts';
import { NOVAS8 } from './encena/novas8.ts';
import { NOVAS9 } from './encena/novas9.ts';
import { NOVAS10 } from './encena/novas10.ts';
import { cenasDe, SO_DO_TEXTO } from './encena/sodotexto.ts';
import { primeiroComicio } from './encena/show.ts';
import { birra } from './encena/mercado.ts';
import { bilheteNoTenis, crachaNaCarteira, poteDeBrigadeiro, tercaEmCasa } from './encena/terca.ts';
import { gelatinaDoQuarto, portaDo204, suaVezDeDeitar } from './encena/quarto204.ts';
import { bebeNovo, caixaDaDevolucao, copoDoIrmao, musicaDoBerco } from './encena/berco.ts';
import { maquinaDaSala } from './encena/maquina.ts';
import { mangaComprida, redacaoNoPresente } from './encena/saudade.ts';
import type { Cenario } from './encena/pecas.ts';
import { caramelada } from './encena/portao.ts';
import { dividaDaMelancia, feiraDoChinelo, listaDeNovo, patasNaCalcada, quintalDaTia, visitaETapete, vizinhaECarrinho } from './encena/retornos.ts';
import { carameloVelho, maoNaParede, ultimaFileira } from './encena/voltas.ts';
import { carroNaPorta, etiquetaReal, garfoDoJantar, golDoMuro, greveDoOnibus, motoristaSemQuepe } from './encena/ricos.ts';
import { aCaixaDeCartoes, aCeiaDosDois, aFichaDaBiblioteca, aJanelaDasSeis, oPratoDaVizinha, oRiscoNoBatente, osGibisDoPrimo, oSegundoBolo } from './encena/devolvidas.ts';
import { ATOS } from './encena/atos2.ts';

/** As histórias com cena própria: o lugar, os objetos, a pose e o rosto de antes da escolha e de cada desfecho. */
export const CENARIOS: Readonly<Record<string, Cenario>> = {
  ...VOLTARAM,
  ...SO_DO_TEXTO,
  ...cenasDe(NOVAS0),
  ...cenasDe(NOVAS1),
  ...cenasDe(NOVAS2),
  ...cenasDe(NOVAS3),
  ...cenasDe(NOVAS4),
  ...cenasDe(NOVAS5),
  ...cenasDe(NOVAS6),
  ...cenasDe(NOVAS7), ...cenasDe(NOVAS8), ...cenasDe(NOVAS9), ...cenasDe(NOVAS10),
  etiqueta_real: etiquetaReal, o_garfo_do_jantar: garfoDoJantar, o_gol_do_muro: golDoMuro, o_carro_na_porta: carroNaPorta, o_motorista_sem_quepe: motoristaSemQuepe, a_greve_do_onibus: greveDoOnibus,
  vacina_no_posto: vacina,
  o_prato_da_vizinha: oPratoDaVizinha, o_risco_no_batente: oRiscoNoBatente, a_ficha_da_biblioteca: aFichaDaBiblioteca, os_gibis_do_primo: osGibisDoPrimo,
  a_caixa_de_cartoes: aCaixaDeCartoes, o_segundo_bolo: oSegundoBolo, a_ceia_dos_dois: aCeiaDosDois, a_janela_das_seis: aJanelaDasSeis,
  a_esquina_para_alugar: esquinaParaAlugar,
  fome_no_fim_do_mes: fomeNoFim,
  creche_ou_vo: crecheOuVo,
  catapora,
  pre_escola: preEscola,
  festa_tema: festaTema,
  o_radio_da_avo: radioDaAvo,
  a_festa_escondida: festaEscondida,
  a_noite_da_vela: noiteDaVela,
  o_que_voce_quer_da_vida: sonho,
  enem,
  primeiro_emprego: primeiroEmprego,
  o_cafe_dos_dezoito: cafeDosDezoito,
  o_canhoto_do_cheque: canhotoDoCheque,
  sucessao_coroa: aCoroaPergunta,
  a_terca_em_casa: tercaEmCasa,
  a_tv_foi_embora: aTvFoiEmbora,
  o_canal_unico: oCanalUnico,
  o_sofa_do_vizinho: oSofaDoVizinho,
  a_tv_voltou: aTvVoltou,
  o_bilhete_no_tenis: bilheteNoTenis,
  o_cracha_na_carteira: crachaNaCarteira,
  o_pote_de_brigadeiro: poteDeBrigadeiro,
  curso_nota_alta: curso(['medicina', 'engenharia', 'computacao', 'direito']),
  curso_nota_media: curso(['saude', 'computacao', 'licenciatura', 'comunicacao']),
  curso_nota_baixa: curso(['distancia', 'licenciatura', 'comunicacao', 'saude']),
  pai_ausente_volta: paiVolta,
  namoro,
  briga_com_o_irmao: brigaIrmao,
  briga_em_casa: brigaEmCasa,
  separacao_dos_pais: separacao,
  luto_cedo: lutoCedo,
  a_manga_comprida: mangaComprida,
  a_lista_no_celular: listaNoCelular,
  ciume_do_bebe_novo: bebeNovo,
  a_musica_do_berco: musicaDoBerco,
  o_copo_do_irmao: copoDoIrmao,
  a_caixa_da_devolucao: caixaDaDevolucao,
  a_maquina_da_sala: maquinaDaSala,
  a_gelatina_do_quarto: gelatinaDoQuarto,
  a_sua_vez_de_deitar: suaVezDeDeitar,
  a_porta_do_204: portaDo204,
  a_redacao_no_presente: redacaoNoPresente,
  historias_ou_telas: historiasOuTelas,
  peito_chiando: peitoChiando,
  bullying_recreio: bullying,
  esporte_depois_da_aula: esporte,
  o_primeiro_palco: primeiroPalco,
  leu_antes_dos_colegas: leuAntes,
  nao_para_quieto: naoPara,
  surto_no_bairro: surto,
  crescer_devagar: crescer,
  ouvido_para_musica: ouvido,
  asma_na_educacao_fisica: asma,
  a_baba_foi_embora: babaFoi,
  mae_quer_voltar_a_trabalhar: maeTrabalha,
  peneira,
  pais_separados_natal: doisNatais,
  vo_receita: receitaDaVo,
  o_irmao_viu: irmaoViu,
  o_ultimo_biscoito: ultimoBiscoito,
  contaram_do_radio: contaramDoRadio,
  o_boletim_vem_a_tona: boletimVolta,
  pressao_carreira: pressao,
  a_marquinha_no_braco: marquinha,
  a_vizinha_do_curativo: vizinha,
  o_botao_na_samambaia: botaoNaSamambaia,
  satelite_na_tv: sateliteNaTv,
  nao_acredita_mais: naoAcreditaMais,
  a_vacina_no_posto: vacinaNoPosto,
  o_dono_da_venda: donoDaVenda,
  vo_partiu: voPartiu,
  o_boato_cresceu: oBoatoCresceu,
  o_video_que_viralizou: oVideoQueViralizou,
  a_foto_da_festa: aFotoDaFesta,
  carreira_futebol: carreiraFutebol,
  a_musica_da_baba: aMusicaDaBaba,
  a_carta_do_vizinho: aCartaDoVizinho,
  o_sapato_passa_adiante: oSapatoPassaAdiante,
  os_cem_cartoes: osCemCartoes,
  o_banco_do_recreio: oBancoDoRecreio,
  a_catapora_da_turma: aCataporaDaTurma,
  o_onibus_da_escola: oOnibusDaEscola,
  os_oculos_sem_lente: osOculosSemLente,
  a_festa_na_sala: aFestaNaSala,
  ja_comi: jaComi,
  o_prato_com_pires: oPratoComPires,
  o_fiado_no_caderno: fiado,
  o_boletim_na_mochila: boletimNaMochila,
  o_sapato_do_ano_que_vem: sapatoGrande,
  primeira_palavra: primeiraPalavra,
  acidente_em_casa: acidenteEmCasa,
  balde_da_pracinha: baldeDaPracinha,
  a_alca_de_arame: aAlcaDeArame,
  primeiro_dia_escola: primeiroDia,
  birra_no_mercado: birra,
  cachorro_caramelo: caramelada,
  piloto_de_teste: ladeira,
  o_primeiro_comicio: primeiroComicio,
  a_mao_na_parede: maoNaParede,
  o_caramelo_na_porta: carameloVelho,
  a_historia_do_queixo: ultimaFileira,
  a_lista_de_novo: listaDeNovo,
  a_visita_e_o_tapete: visitaETapete,
  o_quintal_da_tia: quintalDaTia,
  as_patas_na_calcada: patasNaCalcada,
  a_vizinha_e_o_carrinho: vizinhaECarrinho,
  o_pe_do_chinelo: feiraDoChinelo,
  a_divida_da_melancia: dividaDaMelancia,
  // o que se apronta pelo botão Agir, e a volta
  pular_a_catraca: pularACatraca,
  o_cobrador_lembra: oCobradorLembra,
  levar_da_venda: levarDaVenda,
  o_dono_daquela_venda: oDonoDaquelaVenda,
  palavrao_no_papagaio: palavraoNoPapagaio,
  o_papagaio_fala_na_visita: oPapagaioFala,
  o_papagaio_atende: oPapagaioAtende,
  trote_no_telefone: troteNoTelefone,
  a_senhora_do_trote: aSenhoraDoTrote,
  plantar_uma_arvore: plantarArvore,
  a_sombra_da_arvore: aSombraDaArvore,
  capsula_do_tempo: capsulaDoTempo,
  abrir_a_capsula: abrirACapsula,
  criar_uma_galinha: criarUmaGalinha,
  a_galinha_e_o_sindico: aGalinhaEOSindico,
  cortar_o_proprio_cabelo: cortarOProprioCabelo,
  o_barbeiro_percebeu: oBarbeiroPercebeu,
  colar_na_prova: colarNaProva,
  a_materia_que_voce_colou: aMateriaQueVoceColou,
  carta_para_a_pessoa_errada: cartaParaAPessoaErrada,
  quem_guardou_a_carta: quemGuardouACarta,
  a_carta_entregue_errado: aCartaEntregueErrado,
  descer_de_rolima: ladeira,
  a_cicatriz_da_ladeira: aCicatrizDaLadeira,
};
/** O storylet de uma entrada do livro: a ação do menu Agir vem com o prefixo dela. */
/** O desenho de uma história, de uma travessura ou de uma ação do ano. */
const PRONTOS = new Map<string, Cenario | undefined>();
/** A cena da história, com o segundo momento de cada escolha. A mesma função a cada pedido: a tela compara. */
export const cenarioDe = (id: string): Cenario | undefined => {
  if (!PRONTOS.has(id)) { const cena = CENARIOS[id] ?? ATOS[id]; PRONTOS.set(id, cena && comSegundo(id, cena)); }
  return PRONTOS.get(id);
};
export const idDaRef = (ref: string | undefined): string => (ref ?? '').replace(/^jogada:/, '');

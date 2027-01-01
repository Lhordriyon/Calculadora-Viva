# Métricas do túnel de vento

Gerado por `npm run tunel`. Não edite à mão: rode o túnel e faça commit do resultado.

**10.000 vidas** (4 estratégias × 125 jogadores × 20 vidas seguidas, com memória entre vidas) · semente 20261006 · conteúdo: 1527 eventos, 161 de personagens, 139 ações, 4574 escolhas, 265 linhas, 364 cadeias de 3+ anos.

## Metas permanentes

| Meta | Situação | Detalhe |
|---|---|---|
| Zero storylets mortos | ✅ | 0 mortos |
| O estado é íntegro depois de cada ano: números finitos e nos limites, o dinheiro do mundo somando zero, as dívidas nos contratos, o tempo e a família coerentes, a clientela dentro do mercado (missão AAA) | ✅ | 0 problemas em 794944 anos (as vidas sorteadas e as de origem escolhida), mais as gerações das dinastias |
| Todo real tem contraparte: as contas fecham em toda entrada (fatia 1.1) | ✅ | 0 problemas em 5560413 entradas |
| Toda dívida tem credor: o que se deve é o que o banco tem a receber, em toda entrada (fatia 1.2) | ✅ | 0 problemas em 6615708 entradas (as vidas sorteadas, as de origem escolhida e as gerações das dinastias) |
| Nenhum filho apaga outro: os filhos que a vida teve estão todos no estado (fatia 1.4a) | ✅ | 0 em 11308 vidas |
| Nenhuma história barrada pelo portão (sem causa, com quem não existe ou já morreu) | ✅ | nenhuma |
| Cada coisa tem o seu ano: quem nasce em 1822, 1872, 1900, 1940, 1970 ou 1990 não lê nada que ainda não existia (I-296) | ✅ | 0 em 1512 vidas |
| Nenhum robô de tensão nem jogador extremo quebra uma lei (I-317) | ✅ | 0 em 722 tentativas de 26 robôs |
| O passado também é íntegro: contas, dívidas, invariantes e portão nas vidas que nascem antes de hoje | ✅ | 0 em 1512 vidas |
| Nenhum storylet não-repetível repetido na mesma vida | ✅ | 0 repetições |
| Nenhuma estratégia fixa domina | ✅ | nenhuma domina |

## O dinheiro de uma vida, por contraparte (fatia 1.1)

De quem veio e para quem foi o dinheiro de quem joga na vida inteira, pelo extrato do livro: a mediana entre as vidas que tiveram o fluxo (positivo entrou). Os 16 fluxos mais comuns.

| Fluxo | Contraparte | Vidas com ele | Mediana por vida |
|---|---|---|---|
| Ações do ano | o mercado | 99,9% | R$ 82 mil |
| Inflação no dinheiro parado | os preços | 99,9% | -R$ 723 mil |
| Acontecimentos | o mercado | 99,8% | R$ 13 mil |
| Custo de vida | o mercado | 99,8% | -R$ 712 mil |
| Padrão de vida | o mercado | 99,8% | -R$ 11 milhões |
| Salário | o mercado | 99,3% | R$ 9,4 milhões |
| Imposto | o governo | 91,9% | -R$ 90 mil |
| Imposto mais baixo | o governo | 89,3% | R$ 101 mil |
| Dividendos | a empresa | 79,4% | R$ 193 mil |
| Manutenção dos bens | o mercado | 76,8% | -R$ 894 mil |
| Juro da renda fixa | o governo | 76,2% | R$ 587 mil |
| Cotação dos investimentos | os preços | 75,4% | R$ 619 mil |
| Compras e vendas | o mercado | 74,1% | -R$ 2,8 milhões |
| Bico | o mercado | 72,4% | R$ 18 mil |
| Auxílio | o governo | 65,5% | R$ 5,4 mil |
| Gastos da velhice | o mercado | 64,2% | -R$ 1,4 milhão |

## As dívidas como contrato (fatia 1.2)

Toda dívida de quem joga é um contrato com o banco: o cheque especial, o empréstimo de uma escolha, o financiamento (com o imóvel em garantia) e o acordo de uma renegociação. Por estratégia, nas vidas sorteadas:

| Estratégia | Financiou | Nome sujo | Anos sujo (mediana, entre as sujas) | Acordo | Caducou | Leilão | Nome limpo de novo |
|---|---|---|---|---|---|---|---|
| primeira | 0,0% | 0,1% | 4,0 | 0,0% | 0,1% | 0,0% | 0,1% |
| cautelosa | 0,0% | 0,4% | 0,0 | 0,4% | 0,0% | 0,0% | 0,0% |
| arriscada | 96,3% | 21,6% | 2,0 | 5,1% | 4,5% | 15,5% | 18,5% |
| aleatoria | 56,4% | 14,4% | 1,0 | 8,2% | 1,2% | 9,0% | 10,1% |

| Portão | Situação | Valor |
|---|---|---|
| O nome sujo acontece, mas não é a regra: entre 2% e 25% das vidas | ✅ | 9,1% |
| Renegociar muda a história: pela dívida sem garantia, o nome fica sujo menos tempo com acordo do que esperando (média por vez que sujou) | ✅ | 0,73 anos com acordo (389 vezes) × 2,13 sem (302 vezes; p90 4) |
| Financiar tem risco, não sentença: de quem financiou, entre 1% e 25% perde o imóvel em leilão | ✅ | 16,0% de 3816 vidas que financiaram |
| Dívida atrasada caduca: acontece, e em no máximo metade das vidas com o nome sujo | ✅ | 1,4% das vidas; 15,8% das sujas |

## Morar em outro país (I-23)

| Portão | Passa | Valor |
|---|---|---|
| Morar em outro país: entre 5% e 30% das vidas | ✅ | 9,3%, 19,7 anos em média; visto negado em 2,2% das vidas |
| Ir embora não é sempre melhor nem pior: de 30% a 70% de quem foi termina acima da mediana de quem ficou | ✅ | 56,6% |

## O Tesouro (bloco B)

Quem joga empresta ao governo comprando título: a taxa fica travada na compra, o cupom cai na conta todo ano (o tesouro paga), o valor volta no vencimento e vender antes é pelo preço do dia. Com a dívida acima de 100% do PIB, numa recessão ou numa crise, o governo pode dar calote: quem tinha título e renda fixa perde. Por estratégia, nas vidas sorteadas:

| Estratégia | Comprou pela folha | Compras (média de quem comprou) | Ganhou título numa história | Cupons na vida (mediana de quem teve título) | Venceram | Vendeu antes (com lucro) | Viu um calote | Perdeu no calote (mediana de quem perdeu) |
|---|---|---|---|---|---|---|---|---|
| primeira | 0,0% | — | 0,5% | R$ 119 mil | 9 | 0 (0) | 0,6% | — |
| cautelosa | 98,1% | 5,1 | 2,2% | R$ 553 mil | 11246 | 68 (56) | 0,3% | R$ 219 mil (3 vidas) |
| arriscada | 0,0% | — | 0,3% | R$ 10 mil | 1 | 4 (3) | 1,7% | R$ 367 milhões (19 vidas) |
| aleatoria | 90,5% | 2,7 | 73,9% | R$ 74 mil | 6109 | 2247 (1178) | 0,8% | R$ 264 mil (4 vidas) |

| Portão | Situação | Valor |
|---|---|---|
| Emprestar ao governo é escolha: alguma estratégia compra título pela folha em pelo menos 30% das vidas, e outra em menos de 5% | ✅ | primeira 0,0%, cautelosa 98,1%, arriscada 0,0%, aleatoria 90,5% |
| O calote é raro: entre 0,2% e 5% das vidas veem um | ✅ | 0,8% (84 vidas) |
| Quem perde no calote é quem tinha a dívida: nada sai de quem joga fora dos títulos e da renda fixa | ✅ | 0 vidas |

## A coroa (bloco C)

Quem tem coroa (o monarca do Brasil e quem é soberano da ilha que fundou) escolhe como ela recebe: o salário da Casa Real, uma parte dos impostos ou a taxa da coroa. A dotação é a renda de quem reina, paga pelo tesouro ou pela ilha, e a aprovação anda para mais baixo com a parte dos impostos e mais ainda com a taxa. 185 vidas tiveram coroa (todas as vidas do túnel, com as de origem escolhida e as dinastias):

| Forma | Anos de coroa | Dotação por ano (média) | Quedas por 100 anos |
|---|---|---|---|
| salário da Casa Real | 2762 | R$ 9,4 milhões | 0,4 |
| parte dos impostos | 820 | R$ 863 milhões | 0,7 |
| taxa da coroa | 1357 | R$ 21 bilhões | 0,4 |

A ilha: 39 vidas fundaram ou herdaram uma. População no fim: p10 2014, mediana 2552, p90 3444.

| Portão | Situação | Valor |
|---|---|---|
| A taxa da coroa tem preço: por ano de coroa, ela cai mais com a taxa do que com o salário | ❌ | 0,4 quedas por 100 anos com a taxa (1357 anos) × 0,4 com o salário (2762 anos) |
| A ilha vive: a população de toda ilha andou desde a fundação, e a taxa da coroa a esvazia | ✅ | 39 ilhas; mediana de 2938 habitantes sem a taxa (27) e 1882 com 5 anos ou mais de taxa (7) |
| Toda dotação tem coroa por trás: nenhum real dela para quem não reina | ✅ | 0 vidas |

## O Estado pesquisa (bloco D)

Quem governa decide quanto do orçamento vai para a ciência: cortada, regular ou prioridade (de 0,3% a 0,9% do PIB, pagos pelo Tesouro). A tecnologia do país anda devagar para onde a ciência e a escola levam e volta como crescimento, saúde pública e tração das empresas. Nas vidas sorteadas:

| Ciência | Anos | A tecnologia por ano |
|---|---|---|
| cortada | 188292 | -0,77 |
| regular | 297015 | -0,04 |
| prioridade | 212949 | +0,78 |

A tecnologia ao morrer: p10 41,9, mediana 50,3, p90 58,9. Descobertas por 100 vidas: a cura 19,4, o satélite 19,5, a patente 18,8; 32,1% das vidas veem uma. A fuga de cérebros: 31,0% das vidas.

| Portão | Situação | Valor |
|---|---|---|
| A ciência paga vira tecnologia: com a prioridade, a tecnologia do país sobe; com a ciência cortada, cai | ✅ | cortada -0,77 por ano (188292 anos) · regular -0,04 por ano (297015 anos) · prioridade +0,78 por ano (212949 anos) |
| O país termina diferente: a tecnologia ao morrer tem p90 − p10 ≥ 10 pontos | ✅ | p10 41,9 · mediana 50,3 · p90 58,9 |
| A descoberta acontece e tem porquê: em 10% a 70% das vidas, e ≥ 60% delas apontam a decisão que pôs a ciência como prioridade | ✅ | 32,1% das vidas; 91,0% de 5764 descobertas com a decisão de causa |

## A defesa (bloco E)

Quem governa decide a defesa (desmobilizada, regular ou reforçada) e encomenda sistemas de armamento, que vão para a dívida na hora e somam à capacidade quando chegam. A capacidade das Forças Armadas dissuade: com um país que sanciona e anda frio, a guerra pode começar, e a chance dobra a cada 15 pontos abaixo de 50. Nas vidas sorteadas:

| Defesa | Anos | A capacidade por ano |
|---|---|---|
| desmobilizada | 204437 | -0,87 |
| regular | 291121 | +0,01 |
| reforçada | 202698 | +0,86 |

A capacidade ao morrer: p10 43,2, mediana 49,7, p90 57,2. Encomendas por 100 vidas: 4,5 (407 entregas). Guerras por 100 vidas: 3,6, em 3,5% das vidas; acabaram em vitória 69, derrota 97 e cessar-fogo 182, com 3,5 anos em média. Pedidos de paz: 3; convocações: 31; 0,1% das vidas voltaram da guerra com a marca.

| Portão | Situação | Valor |
|---|---|---|
| A defesa paga vira capacidade: com a defesa reforçada, a capacidade sobe; desmobilizada, cai | ✅ | desmobilizada -0,87 por ano (204437 anos) · regular +0,01 por ano (291121 anos) · reforçada +0,86 por ano (202698 anos) |
| A guerra é rara e tem porquê: em 0,5% a 8% das vidas, e ≥ 70% dos começos apontam a decisão que esfriou a relação | ✅ | 3,5% das vidas; 80,3% de 360 guerras com a decisão de causa |
| A capacidade dissuade: nos anos de ameaça, a guerra começa mais com o quartel abaixo de 60 do que acima | ✅ | quartel fraco: 3,7% de 6638 anos · forte: 2,7% de 4268 anos |
| A guerra custa: o crescimento nos anos de guerra fica ≥ 1,5 ponto abaixo do dos anos de paz | ✅ | -2,64% em 1272 anos de guerra · 1,05% nos de paz |
| Toda guerra acaba: nenhuma passa do oitavo ano | ✅ | a mais longa: 8 anos |

## O poder que passa (bloco F)

A coroa, o Regime e a ilha passam a quem continua a história: em vida (o pai ou a mãe que reinava morre) e na herança (seja quem for que herde), agora ou aos 18, e quem governava espera a resposta, sem interregno. Quem tem cargo vive dele, e o poder também se toma: o golpe, o autogolpe, a emenda e a coroa restaurada. Nas vidas sorteadas, nas de origem escolhida e nas gerações das dinastias (com 80 dinastias que nascem na família real ou no Regime):

Sucessões que chegaram a quem tinha 18 anos ou mais: 388 em vida (100,0% com resposta) e 124 na herança (100,0%). De 130 herdeiros que começaram na fila, 99,2% reinaram.

| Jogada | Tentativas | Deram certo | Por estratégia (tentativas nas vidas sorteadas) |
|---|---|---|---|
| Tomar o poder (liderar os quartéis ou financiar os generais) | 100 | 61,0% | primeira 0 · cautelosa 0 · arriscada 0 · aleatoria 0 |
| Fechar o Congresso (o autogolpe de quem é presidente) | 17 | 35,3% | primeira 0 · cautelosa 0 · arriscada 1 · aleatoria 7 |
| Mudar a Constituição para mais um mandato | 12 | 50,0% | primeira 0 · cautelosa 0 · arriscada 0 · aleatoria 3 |
| Restaurar a monarquia no plebiscito | 82 | 41,5% | primeira 0 · cautelosa 0 · arriscada 0 · aleatoria 1 |

| Portão | Situação | Valor |
|---|---|---|
| A coroa passa: toda coroa, Regime ou ilha que chega a quem joga com 18 anos ou mais tem resposta, em vida e na herança (≥ 20 casos de cada) | ✅ | em vida 100,0% de 388 · na herança 100,0% de 124 |
| O poder se toma, e é aposta: golpes e autogolpes são tentados (≥ 20 vezes) e dão certo em 15% a 85% das tentativas | ✅ | 117 tentativas, 57,3% deram certo |

## A rede (missão Ω1)

As pessoas passam a ter identidade: o amor que vai embora vira ex, os irmãos nascem e vivem ao fundo, o colega e o chefe vêm com o trabalho (`docs/auditoria-omega.md`). Nas vidas sorteadas, cada vida tem em média 19,0 pessoas diferentes, 0,26 ex, 1,57 irmãos (0,86 nascidos depois de quem joga) e 9,05 pessoas do trabalho.

| Portão | Situação | Valor |
|---|---|---|
| A rede vive: ≥ 25% das vidas têm um ex e ≥ 60% têm um irmão | ❌ | ex em 23,8% · irmão em 80,0% |
| As pessoas da rede contam a vida: ≥ 3 entradas visíveis por vida com um irmão, um ex, o colega ou o chefe | ✅ | 3,6 entradas por vida, com 19,0 pessoas por vida |
| A mesma pessoa muda de papel: o ex que volta, o colega que vira amigo e o romance do trabalho acontecem (≥ 10 vezes cada) | ❌ | ex que voltou 2 · colega que virou amigo 38 · romance do trabalho 23 |

## Os verbos sociais (missão Ω2)

Quando a resposta é de uma pessoa, ela decide pelo estado e pela memória dela e diz por quê (`decisao.ts`); o empréstimo entre pessoas é uma promissória, com parcela, atraso, quitação e calote (`promissorias.ts`). Nas vidas sorteadas: 14,3 respostas por vida, sim em 54,5%, e 40,9% delas com o porquê apontando um ano anterior.

| Portão | Situação | Valor |
|---|---|---|
| A pessoa decide: ≥ 60% das vidas têm um pedido respondido por alguém, e o sim fica entre 30% e 80% das respostas | ✅ | 82,0% das vidas · 14,3 respostas por vida · sim em 54,5% |
| O porquê cita o passado: ≥ 25% das respostas dizem a lembrança que pesou ("…, aos 31") ou a dívida em aberto | ✅ | 40,9% das respostas |
| O empréstimo entre pessoas acontece e acaba dos dois jeitos: em ≥ 10% das vidas, e dos que acabam, ≥ 50% quitados e ≥ 3% em calote | ✅ | em 30,2% das vidas (9711 empréstimos: 9670 pegos, 41 feitos) · 7969 quitados, 1383 calotes, 3883 parcelas atrasadas |

## Os projetos (missão Ω3)

Quem joga declara o que quer da vida; as etapas são condições do estado, e o fim vai para o livro com o começo de causa (`projetos.ts`). Por projeto, começados / conquistados: sair_das_dividas 1273 / 1037 · casa_propria 4285 / 2625 · ter_um_filho 2937 / 2170 · negocio_proprio 3839 / 433 · reparar_relacao 163 / 28 · cuidar_da_saude 3867 / 145 · primeiro_milhao 3550 / 2937 · casar 2586 / 1965 · diploma 2404 / 1777 · estrela 748 / 934 · imperio 971 / 26 · presidencia 1505 / 152 · familia_grande 780 / 1110 · amor_da_vida 795 / 737 · fortuna 1117 / 115 · lugar_no_mundo 1074 / 1270 · volta_ao_mundo 1421 / 1082 · os_netos 433 / 284.

| Portão | Situação | Valor |
|---|---|---|
| Os planos existem: ≥ 40% das vidas começam um plano | ✅ | 73,9% das vidas · 3,37 planos por vida |
| Os planos acabam dos dois jeitos: dos que acabam, as conquistas ficam entre 20% e 80% | ✅ | 18827 conquistas, 14101 prazos vencidos, 6415 desistências, 8 sem tempo (conquista em 47,8%) |
| Todo plano acontece: cada um é começado e conquistado em alguma vida | ✅ | 18 de 18 |

## Os segredos (missão Ω4)

Quem joga esconde coisas de alguém; quem sabe pode contar pelos círculos (a família e o par, os amigos, os ex, o trabalho), e a notícia que chega ao alvo vira revelação, com quem contou e a causa (`segredos.ts`). Por tema, nascidos / contados ao alvo: caso 76 / 36 · divida 90 / 6 · festa 884 / 51 · esquema 663 / 192 · exame 209 / 16 · boletim 817 / 52 · demissao 46 / 3 · radio 295 / 53 · historia 390 / 137.

| Portão | Situação | Valor |
|---|---|---|
| Os segredos existem: ≥ 15% das vidas guardam um | ✅ | 29,7% das vidas · 0,35 por vida |
| A notícia corre: um boato (alguém que soube pela boca de outro) para cada 4 segredos ou mais | ✅ | 2317 boatos para 3470 segredos · 546 chegaram a quem não devia · 39 chantagens |
| Os segredos acabam de todo jeito: contados, descobertos, confessados e calados, cada um em ≥ 5% dos que acabam | ✅ | contados 14,9% · descobertos 38,2% · confessados 16,2% · calados 30,7% (de 3405) |
| Todo segredo chega a quem não devia: cada tema nasce e é contado ao alvo em alguma vida | ✅ | 9 de 9 |

## Os capítulos (missão Ω5)

A peneira lê o livro de cada vida e reconhece os arcos com começo e fim, que a linha do tempo e o cartão mostram (`capitulos.ts`).

| Portão | Situação | Valor |
|---|---|---|
| A vida tem capítulos: ≥ 50% das vidas têm um arco reconhecido no livro | ✅ | 88,2% das vidas · 2,34 por vida · 29,9% com dois tipos ou mais |
| Todo tipo de capítulo acontece (o plano, o segredo, a volta, o calote, o favor e as pazes) | ✅ | plano 18835 · segredo 2211 · volta 2 · calote 1383 · favor 212 · pazes 789 |

## O caminho e o ritmo (missão Ω6)

A variedade das vidas medida pela estrutura causal (as causas dos pontos de virada e os capítulos, ao lado da assinatura do destino), os elos de causa distintos e o ritmo: depois de um ano pesado, as histórias leves ganham a vez (`diretor.ts › ritmoDoAno`).

| Portão | Situação | Valor |
|---|---|---|
| O caminho varia mais que o destino: as assinaturas do caminho (as causas dos pontos de virada, com a escolha, os capítulos e o arco do sonho) passam as do destino | ✅ | caminho 890 (sem o arco do sonho, 674) · destino 586 por 1.000 vidas · 86,1 elos causais por vida, 7628 distintos no túnel |
| A vida respira: depois de um ano pesado, o seguinte também é pesado em ≤ 10% das vezes | ✅ | 6,0% de 38787 anos pesados |

## O capitalismo com rosto (bloco H6)

A concorrente da empresa que quem joga cuida de perto tem nome e dono, e o gestor que chega com a empresa grande propõe a jogada do ano pelo jeito dele (diretoria.ts). Avisos do gestor que tinha razão: 2; gestores que foram para a concorrência: 0.

| Portão | Situação | Valor |
|---|---|---|
| A concorrência tem rosto: ≥ 60% de quem abre empresa conhece a rival pelo nome | ✅ | 100,0% |
| O rival que já era da vida (um ex, um amigo) existe: ≥ 1% de quem abre empresa | ✅ | 2,06% |
| O gestor chega em 15% a 40% das vidas com empresa | ✅ | 22,1% |
| Das propostas do gestor, as seguidas ficam entre 30% e 70% | ✅ | 49,5% de 182 |
| Seguir o gestor não domina: o patrimônio mediano de quem mais seguiu fica abaixo de 1,5 vez o de quem mais recusou | ✅ | R$ 47 milhões contra R$ 257 milhões (5 e 2 vidas) |

## O capitalismo vivo (missão Capitalismo vivo)

Nos setores em que o grupo produz, a concorrência é feita de empresas de verdade (concorrentes.ts), que rodam o mesmo negócio e decidem sozinhas. Vidas com concorrente de verdade: 76,8%; concorrentes que quebraram: 1382; compras que preservaram a comprada: 974 (o Cade: livre 974). Filiais lá fora: 219. A diretoria com carta branca, sozinha (I-178): 10457 unidades construídas, 168 filiais lá fora e 115 concorrentes compradas. A dupla do valor (I-179 a I-181): contratada em 35 vidas, dirigiu 302 anos; as CEOs pediram e levaram 99 vezes e ouviram não 375; 103 negócios comprados na baixa, 21 vendidos; o caixa aplicado rendeu -R$ 44 bilhões. Unidades construídas pela folha: 341; anos com decisão de conselho: 35672; lançamentos de produto: 14251; campanha paga à mídia do grupo: R$ 130 bilhões. O peso do grupo no PIB, pelo valor adicionado, entre as vidas que pesaram: mediana 0,0700%, máximo 0,58%.

## O mundo à vista (I-170 a I-173)

Todo jogador vê o próprio lugar no país (lugar.ts): a linha do nascimento e, a partir dos 18, a faixa nova, a queda com causa e a volta. Vidas com alguma linha do lugar ou do grupo depois do nascimento: 96,9%; linhas por vida: 2,32 (douradas: 0,97).

| Nasceu em ↓ · terminou em → | a metade de baixo | a metade de cima (até os 10%) | o 1% e acima |
|---|---|---|---|
| a metade de baixo (3257 vidas) | 1,5% | 42,0% | 56,5% |
| a metade de cima (até os 10%) (4504 vidas) | 0,6% | 38,1% | 61,3% |
| o 1% e acima (2239 vidas) | 0,2% | 13,5% | 86,3% |

Os grandes do país (I-173): a pessoa mais rica e a maior empresa trocaram de lugar, com notícia, 1,18 vezes por vida.

Vidas que chegaram a cada marco: milesimo do mercado 126 · grupo mil 80 · grupo la fora 60 · centesimo do mercado 32 · entre os mais ricos 31 · grupo dez mil 28 · grupo cem mil 5 · entre as maiores 4 · o mais rico do pais 1.

## O sonho da vida (bloco S1)

Aos 15, a pergunta do que quer da vida (a estrela, o império, o topo do país); no primeiro namoro sério, a do amor (a casa cheia, o amor para a vida toda). Cada sonho é um projeto com cenas próprias e um fim que o cartão conta.

| Portão | Situação | Valor |
|---|---|---|
| Quase toda vida sonha: ≥ 60% das vidas que chegam aos 20 têm um sonho | ✅ | 89,8% |
| O sonho não é garantido: dos sonhos que acabaram, os realizados ficam entre 10% e 70% | ✅ | 48,4% de 11803 |
| Todo sonho se realiza em alguma vida | ✅ | 9 de 9 (amor_da_vida 737, estrela 934, familia_grande 1110, fortuna 115, imperio 26, lugar_no_mundo 1270, os_netos 284, presidencia 152, volta_ao_mundo 1082) |

## O segundo ato (bloco S2)

O sonho realizado traz o dia do sonho (a cena do topo); o fim de qualquer sonho traz, no ano seguinte, a pergunta do que vem depois; e a segunda metade da vida tem sonhos próprios (a fortuna, o lugar no mundo, a volta ao mundo, os netos).

| Portão | Situação | Valor |
|---|---|---|
| O dia do sonho chega: ≥ 95% dos sonhos realizados (os que têm a cena) vivem o dia do sonho | ✅ | 97,1% de 2959 |
| Depois do sonho, a pergunta: ≥ 50% dos sonhos que acabaram chegam ao "e agora?" ou ao "sonho que ficou" | ✅ | 64,9% de 11803 |
| A segunda metade tem direção: ≥ 50% dos anos dos 50 em diante com um sonho de pé (eram 30%) | ✅ | 51,4% |

## O sonho que passa adiante (bloco S3)

O sonho que não veio pode ser contado a quem vem depois: o filho mais velho o carrega, e quem continua a história começa a vida com ele de pé. Medido nas gerações das dinastias.

| Portão | Situação | Valor |
|---|---|---|
| O sonho passa adiante: alguma geração herdeira começa a vida com o sonho de quem veio antes (≥ 2% das herdeiras) | ✅ | 36,1% de 424 gerações herdeiras (3 gerações passaram um sonho adiante) |
| O sonho herdado se realiza em alguma vida | ✅ | 39 de 153 |

## A sorte grande e o efeito borboleta (bloco S4)

A oportunidade depende do sonho e do caminho percorrido. A oficina e a repórter só voltam por uma escolha. O menu e o cartão mostram até três histórias distintas de três a cinco cenas ligadas pelo livro.

| Portão | Situação | Valor |
|---|---|---|
| A sorte grande aparece e chega no máximo uma vez por vida | ✅ | 334 vidas, 0 com repetição |
| Toda volta aponta a oportunidade que a causou | ✅ | 240 de 240 |
| Efeito borboleta em pelo menos 80% das vidas | ✅ | 99,8% (9977 vidas) |

## A cantiga e o bolo de sábado (bloco S5)

Nas dinastias de origem sorteada, o túnel compara o ano e a escolha do anúncio com a abertura da vida seguinte quando quem deu a notícia herda diretamente. A cena espera a criança completar sete anos. A aula depende de uma escolha e do vínculo dois anos depois.

| Portão | Situação | Valor |
|---|---|---|
| O primeiro neto é anunciado no máximo uma vez por vida | ✅ | 0 repetições em 10000 vidas |
| Quem deu a notícia e herdou mantém a criança, o ano e a lembrança | ✅ | 99 de 99 passagens |
| As duas lembranças voltam e alguém ensina o que aprendeu | ✅ | 63 cantigas, 8 receitas, 61 aulas |

## De quem é a receita? (bloco S6)

Nas vidas de origem sorteada, a banca e o café do bairro precisam apontar para a aula do mesmo filho. Uma cobrança de autoria precisa apontar para quem tomou o crédito na placa ou na foto.

| Portão | Situação | Valor |
|---|---|---|
| Há convites aceitos e recusados | ✅ | 3760 aceites, 1406 recusas |
| Os filhos dão os dois destinos à receita | ✅ | 38 bancas, 119 cafés |
| As iniciativas e as cobranças têm a origem, a pessoa e o intervalo corretos | ✅ | 12 cobranças, 0 erros |
| Pedir desculpas pode dar certo ou não | ✅ | 3486 perdões, 10800 recusas |

## A bolsa de verdade (bloco H7)

A empresa na bolsa emite ações (o dinheiro vai para o caixa e a parte de quem joga encolhe), recompra a maioria e toma a concorrente numa oferta hostil, sem pedir ao dono; sem a maioria, alguém pode comprar o controle dela.

| Portão | Situação | Valor |
|---|---|---|
| A oferta hostil acontece: ≥ 0,1% das vidas tentam tomar a concorrente na bolsa | ✅ | 0,38% |
| A oferta hostil nem sempre passa: das ofertas, as que passam ficam entre 30% e 85% | ✅ | 58,1% de 86 |
| Quem perde a maioria na bolsa pode perder a empresa: a oferta contra quem joga acontece (≥ 0,05% das vidas) | ✅ | 0,09% das vidas · recomprou 1, vendeu 2, brigou 7 |
| Emitir ações acontece: ≥ 0,2% das vidas | ✅ | 0,42% (recompras: 8) |

## O ano em etapas (fatia 1.3)

O ano é uma lista de 32 etapas, cada uma com o que lê e escreve declarado (`manifesto.ts › ETAPAS_DO_ANO`); `test/ano.test.ts` joga vidas com um gravador e falha se uma etapa lê ou escreve o que não declarou. Pelas declarações, cada etapa lê o valor deste ano do que uma etapa anterior escreveu, e o do ano passado do que vem depois dela. A CPU é a de uma amostra de 240 vidas rodada sozinha, depois das outras (que rodam em 4 trabalhadores); o livro, o que cada etapa deixa no save, em 1 jogador de cada 10.

| Etapa | CPU por vida | Da CPU | Livro por vida | Lê deste ano, de | Lê do ano passado, de |
|---|---|---|---|---|---|
| exterior (o mundo lá fora: a economia de cada país, a relação, sanções e acordos) | 3,31 ms | 0,9% | 32,4 KB | — | guerra, pais, moeda, pesquisa, empresa, frentes, poder, coroa, iniciativas, diretor |
| guerra (a defesa: o armamento encomendado chega, e a guerra começa, segue ou acaba) | 0,79 ms | 0,2% | 0,0 KB | exterior | pais, moeda, pesquisa, empresa, frentes, compromissos, personagens, poder, coroa, iniciativas, diretor |
| pais (o país: as estatísticas, a eleição, quem governa, a fase do ciclo e o calote) | 8,60 ms | 2,4% | 65,5 KB | exterior, guerra | moeda, pesquisa, economia, empresa, frentes, bens, gestora, tesouro, dividas, promissorias, personagens, carreira, poder, coroa, regras, iniciativas, diretor |
| moeda (o dinheiro: a inflação que vai para quem emitiu, o caixa do governo, o câmbio, o crédito dos bancos e a emissão do Banco Central) | 0,72 ms | 0,2% | 31,6 KB | guerra, pais | empresa, frentes, bens, gestora, tesouro, dividas, personagens, regras, iniciativas, diretor |
| setores (a terra de cada região (a seca, a cheia, a safra, a epidemia) e os mercados de cada setor: a obra que fica pronta, a procura do ano e o preço que decide a obra do ano que vem) | 3,81 ms | 1,0% | 97,4 KB | pais | pesquisa, empresa, frentes, iniciativas, diretor |
| pesquisa (a pesquisa: a tecnologia do país vira descoberta (a cura, o satélite, a patente) ou fuga de cérebros, e o que se inventou, somado, muda a época) | 3,07 ms | 0,8% | 8,8 KB | guerra, pais | empresa, frentes, poder, coroa, iniciativas, diretor |
| mercado (o mercado do ano: quanto cada classe de investimento rendeu) | 0,68 ms | 0,2% | 18,3 KB | pais | iniciativas, diretor |
| economia (a economia de quem joga: inflação, juros, salário, imposto, gastos) | 3,23 ms | 0,9% | 27,6 KB | pais, setores, mercado | empresa, frentes, bens, gestora, tesouro, dividas, promissorias, compromissos, personagens, trabalho, carreira, poder, coroa, amor, iniciativas, diretor |
| empresa (as empresas: o negócio do ano (vendas, custos, imposto, caixa, dividendos, obra), os empregos da cidade e a quebra) | 18,12 ms | 5,0% | 66,5 KB | tudo o que veio antes | frentes, bens, gestora, tesouro, dividas, promissorias, compromissos, privacao, corpo, personagens, trabalho, carreira, poder, coroa, padrao, projetos, segredos, lugar, regras, morte, amor, iniciativas, diretor |
| frentes (as frentes: o bônus de quem é dono, a pesquisa, as operações lá fora, o espaço, os ministérios, as licitações e os planos das pessoas) | 24,76 ms | 6,8% | 31,5 KB | tudo o que veio antes | bens, gestora, tesouro, dividas, promissorias, compromissos, privacao, corpo, personagens, trabalho, carreira, poder, coroa, padrao, projetos, segredos, lugar, regras, morte, amor, iniciativas, diretor |
| bens (os bens: valor, manutenção, aluguel e o financiamento) | 2,10 ms | 0,6% | 16,6 KB | pais, moeda, mercado, economia, empresa, frentes | gestora, tesouro, dividas, promissorias, compromissos, personagens, trabalho, carreira, poder, coroa, regras, iniciativas, diretor |
| gestora (a gestora do patrimônio: aluga o que está parado, aplica o que sobra na conta, compra para alugar e cobra o serviço) | 0,70 ms | 0,2% | 1,7 KB | tudo o que veio antes | tesouro, dividas, promissorias, compromissos, privacao, corpo, personagens, trabalho, carreira, poder, coroa, padrao, projetos, segredos, lugar, regras, morte, amor, iniciativas, diretor |
| tesouro (os títulos do Tesouro: o cupom do ano e o que venceu) | 0,38 ms | 0,1% | 2,5 KB | pais, moeda, economia, empresa, frentes, bens, gestora | dividas, promissorias, personagens, carreira, regras, iniciativas, diretor |
| dividas (as dívidas: a parcela do acordo, o limite, o que caduca e o nome) | 0,47 ms | 0,1% | 0,2 KB | pais, moeda, economia, empresa, frentes, bens, gestora, tesouro | promissorias, personagens, trabalho, carreira, poder, coroa, regras, iniciativas, diretor |
| promissorias (os empréstimos entre pessoas: a parcela, o atraso que magoa, a quitação e o calote) | 0,43 ms | 0,1% | 1,3 KB | pais, economia, empresa, frentes, bens, gestora, tesouro, dividas | compromissos, personagens, carreira, segredos, iniciativas, diretor |
| compromissos (o que quem joga prometeu: a chave da casa, quem aprende, a noite que se deve e a noite do coral) | 0,44 ms | 0,1% | 0,1 KB | exterior, guerra, pais, moeda, pesquisa, economia, empresa, frentes, bens, gestora, tesouro, dividas, promissorias | corpo, personagens, trabalho, carreira, poder, coroa, padrao, projetos, segredos, lugar, regras, amor, iniciativas, diretor |
| privacao (a privação: o buraco que nem o crédito cobriu) | 0,09 ms | 0,0% | 0,0 KB | economia, empresa, frentes, gestora, compromissos | corpo, personagens, projetos, segredos, iniciativas, diretor |
| corpo (o corpo e o humor de quem joga: idade, escola, marcas, dívida pesada, conforto) | 3,15 ms | 0,9% | 23,6 KB | guerra, pais, pesquisa, economia, empresa, frentes, bens, gestora, tesouro, dividas, promissorias, compromissos, privacao | personagens, trabalho, carreira, poder, coroa, projetos, segredos, lugar, morte, amor, iniciativas, diretor |
| personagens (a família e os amigos: saúde, vínculo, dinheiro, trabalho, morte) | 15,96 ms | 4,4% | 95,5 KB | exterior, guerra, pais, moeda, setores, pesquisa, mercado, economia, empresa, frentes, bens, gestora, tesouro, dividas, promissorias, compromissos, privacao, corpo | trabalho, carreira, poder, coroa, projetos, segredos, lugar, regras, morte, amor, iniciativas, diretor |
| trabalho (o trabalho de quem joga: salário e demissão) | 0,52 ms | 0,1% | 1,9 KB | exterior, pais, setores, pesquisa, economia, empresa, frentes, bens, gestora, tesouro, dividas, promissorias, compromissos, personagens | carreira, poder, coroa, segredos, morte, iniciativas, diretor |
| carreira (a faculdade (notas, mensalidade, o último aviso) e a carreira: promoção, fama e o fim da carreira) | 1,56 ms | 0,4% | 4,8 KB | guerra, pais, pesquisa, economia, empresa, frentes, bens, gestora, tesouro, dividas, promissorias, compromissos, corpo, personagens, trabalho | poder, coroa, padrao, projetos, segredos, lugar, morte, amor, iniciativas, diretor |
| poder (o poder: influência, popularidade, mandato e queda) | 3,66 ms | 1,0% | 3,9 KB | guerra, pais, pesquisa, economia, empresa, frentes, bens, gestora, tesouro, dividas, promissorias, compromissos, personagens, trabalho, carreira | coroa, segredos, morte, iniciativas, diretor |
| coroa (a coroa: a ilha anda e quem tem coroa recebe a dotação da forma) | 0,19 ms | 0,1% | 0,0 KB | guerra, pais, pesquisa, empresa, frentes, trabalho, carreira, poder | iniciativas, diretor |
| padrao (o padrão de vida: a conta que chega quando a reserva acaba, e de onde vem o dinheiro de quem vive de bico) | 0,17 ms | 0,0% | 0,3 KB | pais, economia, empresa, bens, gestora, tesouro, dividas, promissorias, compromissos, personagens, carreira | morte, iniciativas, diretor |
| projetos (os projetos: a meta alcançada vira conquista, o prazo passado vira fracasso) | 2,99 ms | 0,8% | 2,5 KB | tudo o que veio antes | segredos, lugar, regras, morte, amor, iniciativas, diretor |
| segredos (os segredos: quem sabe pode contar, e a notícia que chega ao alvo agenda a revelação; o rastro dos crimes e a intimação; a casa dividida e quem quer a própria porta) | 8,65 ms | 2,4% | 1,9 KB | tudo o que veio antes | lugar, regras, morte, amor, iniciativas, diretor |
| lugar (o lugar no país e os marcos do grupo: a faixa nova, a volta e a queda, com o porquê) | 7,05 ms | 1,9% | 1,6 KB | exterior, guerra, pais, moeda, setores, pesquisa, mercado, economia, empresa, frentes, bens, gestora, tesouro, dividas, promissorias, compromissos, personagens, trabalho, carreira, poder, coroa, projetos, segredos | morte, iniciativas, diretor |
| regras (fecha as regras do ano numa entrada invisível do livro) | 4,66 ms | 1,3% | 17,6 KB | exterior, guerra, pais, moeda, setores, pesquisa, mercado, economia, empresa, frentes, bens, gestora, tesouro, dividas, promissorias, compromissos, privacao, corpo, personagens, trabalho, carreira, poder, coroa, projetos, segredos, lugar | morte, amor, iniciativas, diretor |
| morte (a morte: a do corpo e a da violência) | 1,36 ms | 0,4% | 0,4 KB | guerra, pais, setores, pesquisa, economia, empresa, frentes, bens, gestora, tesouro, dividas, promissorias, compromissos, privacao, corpo, personagens, trabalho, carreira, poder, coroa, projetos, segredos, lugar | amor, iniciativas, diretor |
| amor (o amor que aparece, o namoro que esfria, a hora de sair da casa dos pais e a do fundo da família) | 0,60 ms | 0,2% | 0,1 KB | pais, economia, empresa, frentes, bens, gestora, tesouro, dividas, promissorias, compromissos, corpo, personagens, trabalho, carreira, poder, coroa, segredos, morte | iniciativas, diretor |
| iniciativas (o que os personagens resolvem fazer (o conteúdo)) | 49,37 ms | 13,5% | 1,5 KB | tudo o que veio antes | diretor |
| diretor (o storylet do ano, o agendado ou a linha curta (o conteúdo)) | 47,23 ms | 13,0% | 0,9 KB | tudo o que veio antes | — |
| fora das etapas (nascer, escolher, agir, operar e os robôs) | 145,74 ms | 40,0% | — | — | — |

O save de uma vida (amostra de 1040): mediana 329 KB, p90 427 KB, máximo 798 KB; o livro é 94,3% dele. A vida de quem herda começa um livro novo, então o save de uma dinastia é o da geração que está viva.

| Portão | Situação | Valor |
|---|---|---|
| O save de uma vida cabe no orçamento: o maior da amostra ≤ 1 MB | ✅ | 798 KB (mediana 329 KB, 1040 vidas) |
| A CPU por vida não passa de +10% da fatia 1.2 sem decisão registrada | ❌ | 364,57 ms (base 43,74 ms, teto 48,11 ms) |

## Os filhos (fatia 1.4a)

Um filho novo não toma o lugar de outro: cada um tem id próprio (`filho`, `filho2`…), vive o ano, e o conteúdo escrito para "filho" vale para qualquer um. Sem testamento, a herança se divide entre os filhos vivos.

| Filhos por vida | Nenhum | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Vidas | 31,3% | 28,1% | 24,1% | 13,9% | 2,5% |

Entre as vidas com filhos (68,7%), a média é de 1,87 filhos.

| Portão | Situação | Valor |
|---|---|---|
| Família de mais de um filho acontece, sem virar regra: entre 5% e 60% das vidas | ✅ | 40,6% |
| Herança dividida entre irmãos acontece: de quem tem filho para continuar, entre 5% e 70% tem irmãos | ✅ | 47,5% |

## Portões do incremento 1

| Portão | Situação | Valor |
|---|---|---|
| Saturação V5 ≤ 80% | ✅ | 53,5% (base 94,5%) |
| Assinaturas ≥ 1,5× a linha de base | ✅ | 934 (base 563, alvo 845) |
| Desvio da felicidade ≥ 1,3× a linha de base | ✅ | 8,32 (base 5,73, alvo 7,45) |
| Toques por vida ≤ 480 (subiu no incremento 4: três ações escolhidas por ano) | ❌ | 495,2 (base 110,8, teto 480) |

## Portões do incremento 2

| Portão | Situação | Valor |
|---|---|---|
| O mundo nos pontos de virada ≥ 2× (o mundo reage) | ❌ | 2,0% (base 2,9%, alvo 5,8%) |
| Do quintil mais pobre ao mais rico ≥ 1,5× | ✅ | 10,8% (base 3,0%, alvo 4,5%) |
| Do quintil mais rico ao mais pobre ≥ a linha de base (era 1,5× até o incremento 2) | ✅ | 4,8% (base 3,0%) |
| Mobilidade nem determinista nem aleatória (Spearman entre 0,3 e 0,7) | ✅ | 0,32 |
| Saturação V20 ≤ 95% | ✅ | 83,3% (base 95,9%) |
| Assinaturas sem regressão | ✅ | 934 (base 893) |
| CPU por vida ≤ 30 ms | ❌ | 364,57 ms (base 14,5 ms) |

## Portões do incremento 3

| Portão | Situação | Valor |
|---|---|---|
| Herdeiro possível em ≥ 40% das vidas (a dinastia é comum, não rara) | ✅ | 82,4% |
| Dinastias que chegam à 3ª geração ≥ 25% | ✅ | 72,0% (168 dinastias, média de 3,5 gerações) |
| A herança importa sem decidir tudo (Spearman entre gerações entre 0,3 e 0,8) | ❌ | 0,82 dentro de cada estratégia (0,89 com as quatro juntas, que mede também o jeito de jogar; 424 heranças) |
| O perfil importa: em 30 anos, o arrojado rende mais na mediana e perde mais no pior caso (laboratório de R$ 100 mil) | ✅ | mediana R$ 276 mil / R$ 370 mil / R$ 664 mil; p10 R$ 228 mil / R$ 195 mil / R$ 159 mil |
| Sem teto de milhões: ≥ 0,5% de quem nasce sem fortuna passa de R$ 100 milhões | ✅ | 4,51% (p99 R$ 748 milhões, maior R$ 7,5 bilhões) |
| Bilionário feito existe e é raro: entre 0,02% e 1% de quem nasce sem fortuna | ✅ | 0,75% |
| Empresa tem risco de verdade: quebram entre 15% e 55% de quem abre | ✅ | 19,2% de 76,8% das vidas que abriram empresa |
| Anos adultos sem acontecimento ≤ 20% (era 30%) | ✅ | 0,1% |
| Saturação V20 sem regressão (≤ 95%) | ✅ | 83,3% |
| Assinaturas sem regressão (≥ 918) | ✅ | 934 |
| Toques por vida ≤ 480 (três ações escolhidas por ano, cada uma em dois toques) | ❌ | 495,2 |
| CPU por vida ≤ 30 ms | ❌ | 364,57 ms |

## Portões do incremento 5 (brincar de deus)

756 vidas que nascem bilionárias ou trilionárias (63 e 126 por estratégia), além das sorteadas e das dinastias.

| Portão | Situação | Valor |
|---|---|---|
| Toda jogada acontece em alguma vida | ✅ | 106 de 106 |
| Quem nasce com fortuna brinca de deus: ≥ 60% das vidas fazem uma jogada | ✅ | 99,3% (16,7 jogadas por vida, 567 vidas) |
| O mundo responde: ≥ 50% das jogadas causam um acontecimento depois | ✅ | 61,8% de 9487 jogadas |

- **Jogadas mais feitas pelos robôs:** Tomar o poder (674), Patrocinar o Carnaval (621), Inventar um desafio (615), A festa do século (578), Um conselho que diz não (537), Pix para a cidade inteira (434), Testar uma ideia no bairro (353), Testar um jeito de morar (353), Uma estátua sua (335), Um mural de problemas (332), Uma equipe para desmontar (320), Guardar o que se perde (308), Bancar quem quer sair (308), Tornar-se dispensável (306), Bancar um presidente (256), Uma fundação com seu nome (242), Trazer a Copa do Mundo (216), Pagar a cura de uma doença (213), Um programa espacial (172), Restaurar a monarquia (122), Comprar a estatal (106), Fundar uma cidade (87), Salvar o país da crise (63), plantar uma árvore (62), espalhar um boato (52), puxar um gato na luz (46), saltar de paraquedas (43), levar sem pagar (41), fazer a simpatia completa (39), comprar sem nota (38), dar o que tem (37), ajudar um desconhecido (37), entrar no "negócio" (36), Fundar um país (36), escrever um livro (35), criar uma galinha em casa (34), pedir uma desculpa antiga (33), ser fiador (33), ensinar alguém a ler (32), falar mal no grupo errado (31), cortar o próprio cabelo (31), partir para a briga (31), emprestar a juros (31), apostar no dominó (30), subir a serra sozinho (30), vender falsificado (30), correr a prova de rua (29), entrar no mar bravo (29), procurar um desafeto (28), emprestar o nome (28), pular a catraca (28), molhar a mão do fiscal (28), apostar o salário (28), Uma colônia em Marte (28), cantar no karaokê (27), sumir no mundo (26), comprar na madrugada (25), aprender a nadar (25), testar um remédio (25), pular a cerca (24), inventar no currículo (24), fazer a dieta maluca (24), entrar no concurso de comer (23), doar sangue (23), comprar um atestado (23), passar um tempo na roça (22), candidatar-se a síndico (22), pedir em casamento já (22), esconder renda do Leão (22), tentar a sorte no garimpo (22), se apresentar na rua (21), ir ao show de calouros (21), pichar um muro (21), operar na promoção (21), estourar o cartão (21), platinar o cabelo em casa (20), levar um pacote (19), vender rifa fantasma (19), subir no ringue (19), colar na prova (19), arrematar no leilão (19), aprender um instrumento (19), entrar de penetra (18), entrar na dança de salão (18), ligar para o ex às 3h (17), enterrar uma cápsula (17), Ficar no poder (17), pegar do caixa (15), pular na fonte da praça (12), dizer ao pai que ama (12), pedir aumento (12), passar um trote (11), dizer tudo ao chefe (11), descer a ladeira de rolimã (10), ir fantasiado ao trabalho (10), ensinar o papagaio (10), declarar-se (9), fingir que é de fora (8), mandar carta anônima (8), tatuar o nome do amor (8), denunciar o esquema (6), comprar o TCC pronto (5), dirigir depois de beber (4), pedir as contas hoje (3), voltar a estudar (2), tirar um racha (1).
- **Mortes numa jogada (a caminho da Lua ou de Marte):** 6 de 756 vidas.

## Portões do incremento 6 (quem manda na empresa e o porquê)

| Portão | Situação | Valor |
|---|---|---|
| Quem manda é decisão: ≥ 30% de quem morre com empresa de R$ 1 milhão mudou a dependência numa escolha | ✅ | 31,8% de 2300 vidas |
| As duas histórias existem: entre quem morre com empresa de R$ 15 milhões, ≥ 10% delegou (dependência ≤ 30) e ≥ 10% centralizou (≥ 60) | ✅ | 28,1% delegaram, 62,2% centralizaram (648 vidas) |
| O porquê à vista: ≥ 20% dos acontecimentos mostram a causa de um ano anterior | ✅ | 49,3% (83,9 por vida) |

- **Jogadas na empresa mais feitas pelos robôs:** Um conselho que diz não (1188), Um mural de problemas (577), Bancar quem quer sair (549), Uma equipe para desmontar (520), Tornar-se dispensável (510).
- **Na morte de quem manda:** a empresa perde em média 26,8% do valor; dependência p10 / mediana / p90: 18 / 80 / 80.

## Portões do incremento 7 (as crises acabam, a vida começa sua)

| Portão | Situação | Valor |
|---|---|---|
| Toda crise acaba: 99% duram até 8 anos | ✅ | mediana 2, p99 8, maior 15 anos (14167 crises) |
| Cada vida começa diferente: ≥ 800 começos distintos por 1.000 vidas (histórias até os 6 anos, com a escolha) | ✅ | 985 |
| Decidir desde cedo: ≥ 80% das vidas têm 2 decisões ou mais antes dos 5 anos | ✅ | 100,0% |
| A infância volta: ≥ 30% das vidas têm algo dos 5 aos 12 causado pelos anos até os 4 | ✅ | 52,9% |

## Portões do incremento 8 (o país vivo)

| Portão | Situação | Valor |
|---|---|---|
| As fases têm o tamanho de um Brasil que envelhece: normal 45–72%, aquecida 15–30%, recessão 7–22%, crise 1–8% dos anos | ✅ | 52,1% / 24,8% / 18,1% / 5,0% |
| O país não pisca: até 18 viradas de fase a cada 70 anos | ✅ | 17,8 |
| Os governos se alternam: cada bloco governa de 12% a 40% dos anos, com 2 trocas ou mais por vida | ✅ | a frente popular 16,3%, o bloco liberal 13,5%, a aliança da ordem 14,5%, o centrão 14,2%, a corrente verde 13,4%, o bloco do trabalho 14,4%, a coalizão dos costumes 13,8%; 9,7 trocas por vida |
| A política muda o país: as 4 direções certas | ✅ | ✓ pobreza menor com a frente popular que com o bloco liberal (18,0% × 31,1%); ✓ violência menor com a aliança da ordem que com o bloco liberal (19,2 × 23,8); ✓ crescimento maior com o bloco liberal que com a frente popular (1,43% × 0,78%); ✓ dívida menor com a aliança da ordem que com o centrão (68% × 79% do PIB) |
| O país pesa no trabalho: com desemprego de 10,5% ou mais, a demissão é ≥ 2× mais provável do que com 6,5% ou menos | ✅ | 2,09% contra 0,76% por ano (47193 e 58482 anos de trabalho) |
| O voto aparece e conta: ≥ 1,5 voto por vida, e ≥ 25% dos votos ajudam a eleger quem ganha | ❌ | 1,82 votos por vida, 22,1% elegeram |
| Quem governa decide: no poder, a dívida sobe mais com a populista (arriscada) do que com a responsável (cautelosa), e ≥ 80% de quem governa reforma | ✅ | 2,38 × 0,84 pontos do PIB por ano (224 e 124 governos); 85,2% reformaram |
| A violência do país mata, e pouco: entre 0,5% e 6% das vidas | ✅ | 5,1% |

| Governo | Anos | Crescimento | Desemprego | Inflação | Dívida | Pobreza | Violência | Saúde | Educação | Aprovação |
|---|---|---|---|---|---|---|---|---|---|---|
| a frente popular | 126.459 | 0,8% | 8,3% | 5,1% | 78% | 18,0% | 17,7 | 57 | 55 | 53% |
| a aliança da ordem | 112.651 | 0,8% | 8,4% | 5,5% | 68% | 28,9% | 19,2 | 50 | 44 | 52% |
| o bloco do trabalho | 112.028 | 1,2% | 8,5% | 5,1% | 78% | 22,1% | 20,7 | 47 | 50 | 54% |
| o centrão | 109.939 | 1,3% | 8,4% | 4,9% | 79% | 24,8% | 21,2 | 50 | 50 | 56% |
| a coalizão dos costumes | 106.902 | 1,1% | 8,5% | 4,9% | 73% | 24,8% | 18,5 | 47 | 44 | 54% |
| o bloco liberal | 104.574 | 1,4% | 8,6% | 3,3% | 72% | 31,1% | 23,8 | 40 | 49 | 48% |
| a corrente verde | 104.098 | 0,9% | 8,1% | 4,9% | 67% | 24,7% | 21,1 | 52 | 54 | 47% |
| quem joga | 10.779 | 0,6% | 8,6% | 6,7% | 66% | 25,9% | 19,1 | 49 | 48 | 46% |
| o regime | 7.514 | 1,1% | 8,9% | 9,4% | 17% | 34,4% | 21,1 | 32 | 34 | 43% |

## Portões do incremento 9 (o grupo de empresas)

| Portão | Situação | Valor |
|---|---|---|
| O grupo existe: ≥ 10% de quem tem empresa chega a ter duas ou mais de uma vez | ✅ | 32,4% de 9245 vidas com empresa |
| Fundir e abrir o capital acontecem: ≥ 2% de quem tem empresa funde e ≥ 2% vai para a bolsa | ✅ | 4,5% fundiram, 3,3% abriram o capital |
| Centenas de subsidiárias são possíveis: um grupo de R$ 10 bilhões que compra uma concorrente por ano chega a 100 em até 10 anos | ❌ | nunca (26); nas vidas jogadas, o maior grupo teve 1233 (p99 160) |
| A mesa pesa: com várias empresas dependendo de quem tem talento, cada uma perde ≥ 0,5 ponto de tração | ✅ | 1,22 ponto em média (85622 empresas-ano) |
| Na bolsa, o valor anda com o mercado: a correlação de postos do crescimento com o humor da bolsa é ≥ 0,2 maior que a das fechadas | ✅ | 0,51 na bolsa (5831 empresas-ano) × 0,00 fechadas (260042); a linear, que os saltos enormes puxam: 0,37 × 0,00 |

## Portões do incremento 10 (o mundo lá fora)

| Portão | Situação | Valor |
|---|---|---|
| A crise lá fora chega aqui: ≥ 10% das viradas para recessão ou crise apontam a crise de um país de fora como causa | ✅ | 35,6% de 63399 viradas |
| O dólar anda e volta: p90 ≥ 1,3× o p10, com a mediana entre R$ 4 e R$ 6 | ✅ | p10 R$ 4,06 · mediana R$ 5,00 · p90 R$ 6,20 |
| O dólar pesa na inflação: nos anos em que ele sobe 10% ou mais, a inflação é ≥ 1 ponto maior do que nos anos em que cai 10% ou mais | ✅ | 6,2% × 4,0% |
| O dólar divide os setores: na alta do dólar, a empresa do agro cresce mais e a do comércio menos | ✅ | 0,43 no agro (6300 empresas-ano) × -0,42 no comércio (12565), por ponto de alta |
| Sanções e acordos acontecem e acabam: sanção em 5% a 40% das vidas, acordo em ≥ 30%, e ≥ 90% das sanções acabam em até 15 anos | ✅ | sanção em 38,7%, acordo em 58,0%; 95,6% das sanções acabam em até 15 anos (mediana 4, p90 10) |
| Toda sanção tem um porquê: ≥ 80% apontam a decisão que esfriou a relação (a posse de um governo, a tarifa, o ato de quem governa, uma escolha) | ✅ | 82,1% de 6411 sanções |
| Alinhar-se tem preço e abrir tem prêmio: as 2 direções certas | ✅ | ✓ a OCX sanciona mais com a aliança da ordem (amiga da rival dela) que com a frente popular (amiga dela) (1,90% × 0,15% por ano); ✓ mais acordos com a fronteira aberta (bloco liberal) que fechada (aliança da ordem) (1,38% × 0,24% por ano) |
| Quem governa decide lá fora: ≥ 50% de quem governa faz um ato, e romper traz sanção em até 5 anos em ≥ 30% dos casos, a visita de Estado em ≤ 5% | ✅ | 52,3% de 640 governos; sanção depois de romper 33,6%, depois da visita 1,2% (laboratório de 250 governos) |

| Governo | Anos | Sanções que começaram (por ano) | Acordos que começaram (por ano) |
|---|---|---|---|
| a frente popular | 126.459 | 0,19% | 2,60% |
| a aliança da ordem | 112.651 | 1,94% | 0,24% |
| o bloco do trabalho | 112.028 | 0,28% | 0,84% |
| o centrão | 109.939 | 0,19% | 0,38% |
| a coalizão dos costumes | 106.902 | 1,62% | 0,37% |
| o bloco liberal | 104.574 | 0,56% | 1,38% |
| a corrente verde | 104.098 | 0,22% | 2,21% |
| quem joga | 10.779 | 3,21% | 2,43% |
| o regime | 7.514 | 7,67% | 0,00% |

## Portões do bloco A (o país em números)

| Portão | Situação | Valor |
|---|---|---|
| Os números do país são plausíveis no fim da vida: IDH mediano entre 0,75 e 0,95, Gini mediano entre 0,42 e 0,6 e população mediana entre 150 e 230 milhões | ✅ | IDH 0,810, Gini 0,520, população 191 milhões |
| O país termina diferente de vida para vida: p90 − p10 ≥ 0,03 no IDH e no Gini | ✅ | IDH 0,776–0,849, Gini 0,476–0,561 |
| Os números viram história: cada uma das 5 histórias do país em números aparece em ≥ 2% das vidas | ❌ | pib_recorde 0,3% · desigualdade_no_jornal 0,4% · idh_muito_alto 0,5% · idh_em_queda 7,9% · pais_envelhece 0,9% |

| No fim da vida | p10 | mediana | p90 |
|---|---|---|---|
| IDH | 0,776 | 0,810 | 0,849 |
| Desigualdade (Gini) | 0,476 | 0,520 | 0,561 |
| População (milhões) | 180 | 191 | 203 |
| PIB per capita | R$ 88 mil | R$ 127 mil | R$ 184 mil |

## Life simulator

| Métrica | Valor |
|---|---|
| Saturação V5 / V20 (instâncias já vistas em vidas anteriores) | 53,5% / 83,3% |
| Saturação V5 contando as narrativas de regra (adoeceu, perdeu o emprego…) | 61,7% |
| Efeito da memória (aleatória, V5 sem → com memória) | 55,9% → 48,5% |
| Assinaturas de vida distintas por 1.000 vidas (sem a origem) | 934 (586) |
| Mobilidade: mesmo quintil da origem ao fim | 28,0% |
| Mobilidade: correlação de postos origem × fim (Spearman) | 0,32 |
| Do quintil mais pobre ao mais rico / do mais rico ao mais pobre | 10,8% / 4,8% |
| Patrimônio p90/p10 | 140,7× (p10 R$ 626 mil, p90 R$ 88 milhões) |
| Desvio-padrão da felicidade média da vida | 8,32 |
| Vidas com patrimônio negativo ao morrer | 0,4% |
| Mudanças de estado causadas pelo jogador | 42,5% |
| Toques por vida | 495,2 |
| Tempo de CPU por vida | 364,57 ms |
| Ações (fichas usadas) por vida | 152,0 |
| Mortes na família por vida | 3,9 |
| Pontos de virada que vêm do mundo (não do jogador) | 2,0% |

### Dinheiro e dinastia

| Métrica | Valor |
|---|---|
| Operações na carteira por vida (aplicar, resgatar, trocar o perfil) | 48,0 |
| Vidas que terminam com alguém para continuar a história | 82,4% (filho ou filha 65,1%, sobrinho ou sobrinha 5,8%, o par 9,2%, o amigo 2,3%) |
| Dinastias: gerações em média / chegam à 3ª / chegam à 5ª | 3,5 / 72,0% / 40,5% |
| Idade de quem herda ao começar (mediana) / herança mediana | 38 anos / R$ 7,5 milhões |
| Mobilidade entre gerações (Spearman, patrimônio de quem morreu × do herdeiro) | 0,82 |

### Empresa e riqueza

| Métrica | Valor |
|---|---|
| Vidas que abriram empresa (pela folha ou por um storylet) | 76,8% |
| Entre quem abriu: quebrou / vendeu | 19,2% / 42,9% |
| Quem nasce sem fortuna (classes 0 a 3, 7069 vidas): mediana / p90 / p99 / maior | R$ 5,6 milhões / R$ 49 milhões / R$ 748 milhões / R$ 7,5 bilhões |
| Quem nasce sem fortuna e passa de R$ 10 milhões / R$ 100 milhões / R$ 1 bilhão | 35,27% / 4,51% / 0,75% |

### Anos com vida

| Métrica | Valor |
|---|---|
| Anos adultos (18+) sem nenhum acontecimento, só a linha curta | 0,1% |
| Storylets apresentados por vida / ações (fichas usadas) por vida | 70,7 / 152,0 |

Laboratório de perfis: R$ 100 mil por 30 anos, rebalanceados todo ano, nos mesmos 750 sorteios do país para os três perfis:

| Perfil | p10 | Mediana | p90 |
|---|---|---|---|
| conservador | R$ 228 mil | R$ 276 mil | R$ 330 mil |
| moderado | R$ 195 mil | R$ 370 mil | R$ 644 mil |
| arrojado | R$ 159 mil | R$ 664 mil | R$ 2,2 milhões |

Patrimônio ao morrer por perfil de investidor (estratégia aleatória, perfil sorteado aos 18):

| Perfil | Vidas | p10 | Mediana | p90 |
|---|---|---|---|---|
| conservador | 886 | R$ 431 mil | R$ 3,6 milhões | R$ 46 milhões |
| moderado | 822 | R$ 323 mil | R$ 3,2 milhões | R$ 40 milhões |
| arrojado | 792 | R$ 353 mil | R$ 3,9 milhões | R$ 70 milhões |

Origem escolhida (6 vidas por estratégia e classe, fora das métricas acima):

| Origem | Vidas | Idade média | Patrimônio mediano ao morrer | Felicidade média |
|---|---|---|---|---|
| extrema pobreza | 24 | 65,7 | R$ 3,4 milhões | 79,4 |
| pobre | 104 | 67,6 | R$ 5,4 milhões | 79,4 |
| remediada | 24 | 70,5 | R$ 7 milhões | 81,0 |
| media | 64 | 71,8 | R$ 5,8 milhões | 78,6 |
| rica | 64 | 72,3 | R$ 11 milhões | 80,7 |
| muito rica | 144 | 74,3 | R$ 26 milhões | 80,6 |
| bilionaria | 356 | 75,7 | R$ 2,2 bilhões | 80,5 |
| trilionaria | 528 | 74,9 | R$ 578 bilhões | 81,0 |

### O mundo reage

| Métrica | Valor |
|---|---|
| Anos em cada fase do ciclo (normal / economia aquecida / recessão / crise) | 52% / 25% / 18% / 5% |
| Notícias do país por vida | 50,5 |
| Demissões por vida / vindas de uma recessão ou crise | 0,48 / 30,6% |
| Carreiras distintas (setor × jeito de trabalhar) por 1.000 vidas | 24 |
| Setor do último trabalho | serviço público 28% · saúde 27% · cultura e internet 20% · tecnologia 13% · serviços 7% · transporte e entregas 1% · agro 1% · comércio 1% · educação 1% · indústria 1% · finanças 1% · construção 1% · sem setor 0% |

| Vida | 2ª | 3ª | 4ª | 5ª | 10ª | 15ª | 20ª |
|---|---|---|---|---|---|---|---|
| Já visto antes | 26% | 37% | 45% | 54% | 72% | 79% | 83% |

Matriz de mobilidade (linhas: quintil da riqueza da família ao nascer; colunas: quintil do patrimônio ao morrer):

| Origem ↓ / Fim → | Q1 | Q2 | Q3 | Q4 | Q5 |
|---|---|---|---|---|---|
| Q1 | 28% | 22% | 22% | 18% | 11% |
| Q2 | 25% | 23% | 21% | 17% | 14% |
| Q3 | 24% | 23% | 20% | 19% | 14% |
| Q4 | 19% | 21% | 20% | 24% | 17% |
| Q5 | 5% | 11% | 17% | 23% | 45% |

Por classe de origem:

| Classe de origem | Vidas | Idade média | Patrimônio mediano | Felicidade média |
|---|---|---|---|---|
| extrema pobreza | 8% | 65,4 | R$ 3,9 milhões | 79,3 |
| família pobre | 24% | 67,5 | R$ 5,3 milhões | 79,9 |
| família remediada | 20% | 69,4 | R$ 5,7 milhões | 79,5 |
| classe média | 18% | 70,8 | R$ 6,7 milhões | 79,3 |
| família rica | 13% | 72,2 | R$ 9,1 milhões | 79,2 |
| família muito rica | 13% | 72,4 | R$ 25 milhões | 80,1 |
| família bilionária | 3% | 76,0 | R$ 2 bilhões | 81,6 |

## Repetição

- **Dentro de uma vida:** 6,0% das aparições repetem uma instância já vista na mesma vida; pior vida: 25,0%.
- **Texto repetido entre vidas:** 19,0% dos textos de uma vida (eventos, personagens e linhas, já renderizados) são idênticos a algum texto de uma vida anterior.

### Quanto do jogo é diferente de verdade (I-295)

Contado no que apareceu em 10.000 vidas (eventos, iniciativas das pessoas e ações). "Versão" é o texto que se lê diferente: trocar só um nome ou um valor não conta.

| Medida | Valor |
|---|---|
| Cenas distintas que apareceram | 1.718 |
| Versões por cena (média · mediana · 10% mais variadas) | 60,1 · 2 · 67 |
| Versões de cena ao todo | 103.300 (404.544 contando nomes e valores) |
| Combinações de cena, escolha e desfecho | 78.710 |
| Cenas numa vida | 222,7, das quais 90,5 diferentes |
| Cenas com uma versão só | 761 |

- **Mais repetidos na mesma vida** (repetições a cada 100 aparições): `namoro` 1,5 · `a_urna_do_sonho` 0,6 · `avo_mesada_escondida#avo` 0,5 · `irmao_nasce` 0,5 · `o_degrau_do_estado` 0,4 · `a_cadeira_do_prefeito` 0,2

## Dilemas

Medidos em três bolsos de adulto: pobre (R$ 1 mil na conta e R$ 18 mil de renda por ano), típico (R$ 10 mil na conta e R$ 30 mil de renda por ano), rico (R$ 50 milhões na conta e R$ 600 mil de renda por ano). Os storylets que pedem empresa se medem com uma de R$ 1 milhão, inteira de quem joga.

- **Falsos dilemas** (uma opção é melhor ou igual em tudo, com as mesmas consequências futuras): nenhum, nos três bolsos
- **Arriscar nunca compensa** (há opção arriscada, mas a mais segura também tem o maior valor esperado, num estado típico da idade; contam só os storylets com 2 ou mais opções sem condição e alguma com risco, os que a conta olha): pobre 378 de 682 (55%) · típico 375 de 682 (55%) · rico 393 de 682 (58%). Algumas são armadilhas de propósito.
  - No típico: `esporte_depois_da_aula`, `fome_no_fim_do_mes`, `brigas_de_madrugada`, `peito_chiando`, `acidente_em_casa`, `surto_no_bairro`, `crescer_devagar`, `crianca_ansiosa`, `asma_na_educacao_fisica`, `vape_festa`, `apagao_no_morro`, `briga_na_cozinha`, `bet`, `vicio_aposta`, `burnout`, `o_domino_da_terca`, `pressao_alta`, `vereador`, `o_balcao_do_inss`, `queda`, `o_extrato_na_mesa`, `amor_proposta_fora`, `amor_sempre_trabalhando`, `filho_saude_fragil`, `ex_liga_de_madrugada`, `ex_nas_redes`, `ex_cobra`, `irmao_mais_velho_defende`, `cobranca_da_magoa`, `chefe_hora_extra`, `chefe_magoado_cobra`, `colega_rouba_ideia`, `romance_no_trabalho`, `colega_de_licenca`, `o_caso_vem_a_tona`, `devedor_some`, `planilha_das_dividas`, `casamento_dos_outros`, `o_primeiro_palco`, `o_video_que_viralizou`, `a_fila_do_teste`, `o_debate_na_tv`, `o_natal_barulhento`, `a_esquina_de_novo`, `o_radio_da_cozinha`, `a_convocacao`, `filho_convocado`, `racionamento`, `fabrica_de_municao`, `o_veterano`, `quartel_sem_verba`, `quem_aprendeu_ensina`, `a_volta_do_carrinho`, `o_guiche_fechado`, `a_bateria_disputada`, `a_caixa_de_formas`, `a_foto_da_fila`, `a_vaga_que_ja_foi`, `a_encomenda_grande`, `olimpiada_do_instituto`, `contaram_do_caso`, `a_divida_escondida`, `a_divida_vem_a_tona`, `a_festa_escondida`, `a_foto_da_festa`, `contaram_do_esquema`, `a_auditoria`, `o_exame_na_gaveta`, `contaram_do_exame`, `o_boletim_na_mochila`, `o_boletim_vem_a_tona`, `o_neto_no_fim_de_semana`, `sorte_grande_estrela`, `sorte_grande_presidencia`, `a_janela_da_sala`, `a_pasta_dos_filhos`, `o_sapato_que_molha`, `a_carteira_do_fundo`, `a_prova_da_noite`, `a_fila_dos_brinquedos`, `o_convite_da_roda`, `cheiro_da_fabrica`, `domingo_de_folga`, `contrato_por_hora`, `geladeira_vazia`, `bolsa_de_estudos`, `dizimo`, `briga_dos_pais`, `aperto_do_mes`, `recaida_cigarro`, `investimento_furado`, `quarto_dividido`, `briga_por_heranca`, `o_corpo_lembra`, `a_ladeira_de_sempre`, `o_joelho_que_adivinha_chuva`, `trazer_para_perto`, `transferencia_da_firma`, `o_acompanhante`, `a_mao_que_formigou`, `a_resposta_atrasada`, `a_prancheta`, `o_ano_livre`, `a_fatura_lembra`, `o_tijolo_solto`, `tomas_no_portao`, `o_retirante_na_porta`, `a_oficina_de_bento`, `treze_de_maio`, `o_dia_seguinte`, `a_piada_que_voce_entendeu`, `os_brasileiros_de_la`, `noite_as_quatro_da_tarde`, `o_mesmo_gesto`, `a_vaquinha_do_buraco`, `o_cartaz_da_vacina`, `o_titulo_de_1932`, `o_primo_agora_constroi`, `a_carta_que_demora`, `a_etiqueta_por_cima`, `a_rua_que_era_de_terra`, `praticamente_da_familia`, `a_auditoria_da_planilha`, `a_carga_de_flores`, `o_ultimo_da_linha`, `o_vestido_de_madrinha`, `a_carta_da_familia`, `a_casa_do_portao_azul`, `o_ponto_da_feira`, `o_sapato_que_apertava`, `a_mesa_nove`, `a_parede_que_ninguem_vai_ver`, `o_sal_do_patrao`, `a_ultima_chuva`, `a_franja`, `o_gato_no_telhado`, `a_ordem_errada`, `o_processo_da_dona_lazara`, `a_dose_na_letra_do_medico`, `o_silencio_de_quinta`, `a_causa_da_empregada`, `a_testemunha_de_oito_anos`, `a_palavra_do_tratado`, `a_caixa_de_sapato`, `o_dinheiro_da_professora`, `o_senhor_da_senha`, `a_fonte_no_estacionamento`, `o_cachorro_do_morador_de_rua`, `o_resultado_que_nao_se_repete`, `a_plateia_de_onze`, `o_texto_que_sumiu`, `o_personagem_que_era_o_tio`, `a_proposta_do_outro_lado`, `o_ultimo_dia_de_oficio`, `o_diploma_de_leis_e_contas`, `o_diploma_de_contas`, `o_diploma_de_engenharia`, `o_diploma_de_tecnologia`, `o_diploma_de_professor`, `a_mao_que_acena_sozinha`, `a_bateria_do_hospital`, `o_parafuso_de_reserva`, `a_mesa_vazia_de_dona_neide`, `o_primo_que_reapareceu`, `o_almoco_de_sabado`, `a_pedra_que_ficou`, `a_chave_do_vizinho`, `o_papel_do_cartorio`, `a_mesa_do_canto`, `a_prova_de_novo`, `a_dp`, `o_professor_que_viu`, `o_estagio`, `o_semestre_la_fora`, `a_turma_de_vinte_anos`, `a_ponte_de_macarrao`, `o_juri_de_mentira`, `a_mostra_no_corredor`, `o_trabalho_de_conclusao`, `jubilamento`, `o_mestrado`, `o_primeiro_cliente_de_fora`, `a_diretora_e_a_obra`, `a_data_na_porta`, `a_intimacao`, `o_bonde_vazio`, `o_trem_do_retrato`, `o_bone_denunciou`, `o_primeiro_dia_la_dentro`, `a_certidao_na_entrevista`, `mudar_de_teto_de_novo`, `a_chave_do_carro`, `o_nome_que_nao_veio`, `operar_ou_nao`, `o_tombo_e_a_casa`, `voltar_ao_lugar`, `a_ultima_teimosia`, `o_conselho_da_rua`, `quem_cuida_do_par`, `a_cadeira_vazia_na_calcada`, `o_joelho_da_vizinha`, `colar_na_prova`, `levar_da_venda`, `mentir_no_curriculo`, `gato_na_luz`, `beber_e_dirigir`, `molhar_a_mao`, `mao_no_caixa`, `partir_para_a_briga`, `pichar_o_muro`, `levar_o_pacote`, `o_dono_do_pacote`, `apostar_o_salario`, `saltar_de_paraquedas`, `racha_na_avenida`, `largar_tudo_e_viajar`, `nadar_na_ressaca`, `o_salva_vidas`, `o_cliente_do_comeco`, `plastica_na_promocao`, `dizer_tudo_ao_chefe`, `carro_de_leilao`, `pedir_a_mao_cedo`, `jejum_de_sete_dias`, `o_corpo_cobrou_a_dieta`, `subir_no_ringue`, `cobaia_de_remedio`, `o_remedio_foi_aprovado`, `cantar_no_karaoke`, `show_de_calouros`, `concurso_de_pastel`, `o_recorde_no_mural`, `o_mandato_de_sindico`, `entrar_de_penetra`, `cortar_o_proprio_cabelo`, `desafiar_no_domino`, `sotaque_de_estrangeiro`, `declarar_se`, `voltar_para_a_escola`, `denunciar_o_esquema`, `doar_sangue_por_conta`, `tocar_na_rua`, `escrever_um_livro`, `ja_comi`, `o_fiado_no_caderno`, `a_caminhada_ate_a_vaga`, `mais_um_a_caminho`, `o_berco_vazio`, `menos_ovo_que_prato`, `seca_no_sertao`, `a_fila_do_carro_pipa`, `ceu_de_fumaca`, `consorcio`, `crise_de_ansiedade`, `bater_o_pe_com_o_chefe`, `curso_nota_media`, `curso_nota_baixa`, `emprego_saude`, `emprego_tecnologia`, `emprego_engenharia`, `emprego_artes`, `negocio_no_aperto`, `proposta_na_expansao`, `bico_na_expansao`, `fila_do_emprego`, `plantao_lotado`, `black_friday`, `a_cadeira_da_chefia`, `a_equipe_que_ficou`, `quem_voce_indicou`, `o_ultimo_onibus_da_noite`, `a_mao_na_escada`, `o_cheiro_no_corredor`, `alavancagem`, `negocio_da_familia_quebra`, `hospital_sem_insumo`, `giz_do_proprio_bolso`, `turno_extra_na_fabrica`, `shows_cancelados`, `clinica_particular_contrata`, `ferias_coletivas`, `padrao_aperta`, `piramide_no_grupo`, `fiador`, `fazenda_a_venda`, `o_envelope_apareceu`, `cidadania_do_bisavo`, `royalties_secaram`, `mensalidade_da_escola`, `construtora_quebrou`, `a_porta_do_quarto`, `a_mala_na_sala`, `a_casa_de_quem_mora_com_voce`, `arrojado_na_queda`, `pai_rico_filho_nobre_neto_pobre`, `holding_da_familia`, `rumo_a_lua`, `prefeito_da_cidade_nova`, `onu_nao_reconhece`, `greve_na_ilha`, `taxar_grandes_fortunas`, `documentario`, `convite_para_ministro`, `empresa_quebrou`, `investidor_anjo`, `processo_trabalhista`, `fiscalizacao`, `depois_da_venda`, `choque_de_culturas`, `conglomerado_com_desconto`, `o_conselho_vetou`, `acampamento_na_porta`, `ferias_do_dono`, `o_primeiro_bilhao`, `dalva_disse_nao`, `quando_voce_vende`, `pelada_de_quinta`, `joelho_da_pelada`, `obra_do_predio`, `colesterol_alto`, `chefe_novo`, `compra_por_impulso`, `reforma_da_casa`, `festa_de_sao_joao`, `gravidez_surpresa`, `celular_dos_pais`, `copa_do_mundo`, `bateu_o_carro`, `aposentadoria_ativa`, `cirurgia_de_catarata`, `doar_em_vida`, `o_recall`, `a_licitacao`, `eleicao_de_fachada`, `teste_por_indicacao`, `acusado_de_nepotismo`, `plantao_que_nao_acaba`, `paciente_famoso`, `cliente_preso`, `caso_do_poderoso`, `ocorrencia_perigosa`, `deploy_de_sexta`, `pane_no_voo`, `critico_no_salao`, `noite_de_corridas`, `dono_do_clube`, `viagem_la_para_fora`, `a_opa_da_rival`, `a_opa_do_fundo`, `idh_em_queda`, `governo_que_voce_elegeu_frente_popular`, `governo_que_voce_elegeu_centrao`, `desemprego_em_alta`, `vaga_sobrando`, `assalto_no_onibus`, `grade_na_janela`, `fila_do_posto`, `protesto_na_avenida`, `blitz_toda_noite`, `enchente_na_cidade`, `operacao_policial`, `presidir_cpi`, `queda_do_cargo`, `queda_do_trono`, `escandalo_do_lobby`, `cade_investiga`, `a_urna_do_sonho`, `a_cadeira_do_prefeito`, `o_degrau_do_estado`, `o_palacio_do_estado`, `a_faixa_na_vitrine`, `mais_quatro_anos`, `o_processo_da_marca`, `tomar_o_poder`, `restaurar_a_monarquia`.
  - No pobre, a mais que no típico: `entregador_chuva`, `a_maquina_do_escritorio`, `a_vitrine_da_esquina`, `a_outra_metade`, `frete_sumiu`, `imovel_na_baixa`, `proposta_em_dolar`, `pib_recorde`; a menos: `o_domino_da_terca`, `a_caminhada_ate_a_vaga`, `fila_do_emprego`, `chefe_novo`, `cliente_preso`.
  - No rico, a mais que no típico: `carreira_futebol`, `mei_negocio`, `confeitaria_da_vo`, `viralizou`, `sociedade_amigo`, `crise_40`, `herdeiro_gastao`, `o_numero_novo_na_conta`, `tentar_outra_cidade`, `o_apito_da_fabrica`, `zona_franca`, `vaga_no_agro`, `emprego_negocios`, `emprego_direito`, `atendimento_robo`, `franquia`, `montadora_vai_fechar`, `gerente_do_banco`, `seguranca_particular`, `lista_dos_mais_ricos`, `fundacao_com_seu_nome`, `time_a_venda`, `o_ministro_na_sala`, `largar_tudo`, `lesao_grave`, `pib_recorde`, `pais_envelhece`; a menos: `negocio_no_aperto`, `alavancagem`, `giz_do_proprio_bolso`, `fazenda_a_venda`, `royalties_secaram`, `depois_da_venda`, `desemprego_em_alta`, `queda_do_cargo`, `queda_do_trono`.

## Storylets

- **Mortos (nunca aparecem):** nenhum
- **Raros (em menos de 0,5% das vidas):** `a_baba_foi_embora`, `titulo_eleitor`, `entregador_chuva`, `cartao_credito`, `nome_sujo`, `bet`, `vicio_aposta`, `casamento`, `carro`, `primeiro_investimento`, `mei_negocio`, `viralizou`, `promocao`, `burnout`, `casa_propria`, `pais_envelhecem`, `crise_40`, `voltar_estudar`, `a_ultima_prova_da_noite`, `juros_compostos`, `investimento_rotina`, `o_plano_deixa_parar`, `hobby_horta`, `hidroginastica`, `oferece_ajuda`, `pede_ajuda`, `passou_mal_de_novo`, `parcela_da_tv`, `reconciliacao`, `padrinho_casamento`, `amigo_devolve`, `amigo_lembra_zoeira`, `pais_aposentados`, `briga_de_casal`, `fim_do_amor`, `filho_adolescente_porta`, `filho_pede_ajuda`, `filho_distante`, `caramelo_envelhece`, `luto_do_bicho`, `amor_gastador`, `amor_igreja`, `amor_planilha`, `amor_sempre_trabalhando`, `amor_quadro_de_tarefas`, `amor_paga_a_conta`, `amor_viaja_demais`, `amor_saude_fragil`, `filho_briga_na_escola`, `filho_passou_longe`, `filho_foi_embora`, `filho_primeiro_salario`, `filho_planilha_da_velhice`, `ex_casou`, `ex_liga_de_madrugada`, `ex_internado`, `voltar_com_o_ex`, `segunda_chance`, `ex_nas_redes`, `ex_saudade_de_quem_foi`, `irmao_doente`, `irmao_desempregado`, `sabado_com_os_sobrinhos`, `irmao_mora_longe`, `irmao_aposentou`, `a_banca_de_bolos`, `a_assinatura_na_receita`, `chefe_elogia`, `chefe_injusto`, `chefe_magoado_cobra`, `colega_rouba_ideia`, `colega_happy_hour`, `colega_cobre_voce`, `romance_no_trabalho`, `homenagem_no_trabalho`, `o_caso_vem_a_tona`, `amor_desconfia`, `cobrar_divida`, `cobra_voce`, `devedor_some`, `levar_ao_mar`, `excursao_ao_mar`, `levar_a_terra_natal`, `cobranca_do_filho`, `um_bicho_para_o_filho`, `ajudar_com_a_casa`, `viajar_com_o_amigo`, `festa_de_80`, `so_aparece_por_dinheiro`, `amigo_pede_de_novo`, `voce_mudou`, `jantar_esfriou`, `filho_parou_de_contar`, `filho_nao_veio`, `escolheu_bem`, `esperou_por_voce`, `planilha_das_dividas`, `apartamento_decorado`, `a_conversa_que_faltava`, `casamento_dos_outros`, `academia_de_janeiro`, `o_preco_do_imperio`, `depois_do_calote`, `a_conta_da_van`, `o_chiado_no_telescopio`, `o_arquivo_da_chuva`, `a_primeira_escuta`, `a_visita_de_caio`, `quem_cuida_de_quem_cuida`, `a_ultima_vaga`, `rua_contra_a_taxa_da_coroa`, `a_conta_da_coroa`, `a_convocacao`, `filho_convocado`, `racionamento`, `fabrica_de_municao`, `o_veterano`, `quartel_sem_verba`, `meia_hora_sem_ninguem`, `a_cobranca_da_escola`, `seis_minutos_antes`, `um_envelope_sem_nome`, `onde_os_minutos_se_perdiam`, `o_lote_borrado`, `os_dois_carimbos`, `a_tarde_que_sobrou`, `a_roupa_sem_a_foto`, `companhia_para_a_praca`, `a_moradora_e_o_robo`, `o_guiche_fechado`, `a_bateria_disputada`, `a_placa_ou_a_bolsa`, `a_caixa_de_formas`, `o_sapato_de_volta`, `a_foto_da_fila`, `a_vaga_que_ja_foi`, `a_maquina_parou`, `edital_da_ciencia`, `o_laboratorio_apaga_a_luz`, `a_folha_rosa`, `quatro_consertos`, `dois_nomes_no_pedido`, `o_numero_que_faltou`, `a_sola_que_abriu`, `uma_assinatura_curta`, `dezessete_minutos`, `a_primeira_cadeira_vazia`, `sem_lista_de_presenca`, `a_ultima_pagina`, `comprar_de_quem`, `oito_segundos`, `depois_da_assembleia`, `a_primeira_turma`, `o_livro_de_chamada`, `antes_do_sinal`, `o_caderno_molhado`, `so_por_hoje`, `a_manchete_do_onibus`, `um_minuto_em_branco`, `a_correia`, `a_janela_das_onze`, `a_caixa_na_prateleira`, `a_demissao_vem_a_tona`, `contaram_da_demissao`, `confessar_a_demissao`, `contaram_do_caso`, `chantagem_do_caso`, `confessar_o_caso`, `desabafar_o_caso`, `a_aposta_escondida`, `a_divida_vem_a_tona`, `contaram_da_divida`, `confessar_a_divida`, `o_irmao_viu`, `chantagem_do_esquema`, `a_auditoria`, `contaram_do_exame`, `confessar_o_boletim`, `o_dia_do_sonho_imperio`, `a_promessa_cobrada`, `sorte_grande_presidencia`, `a_janela_da_sala`, `o_trabalho_em_dupla`, `a_prova_da_noite`, `a_fila_dos_brinquedos`, `o_convite_da_roda`, `cripto_de_novo`, `blindar_contas`, `contrato_por_hora`, `cursinho_comunitario`, `carro_de_presente`, `estagio_do_pai`, `herdeiro_gastao`, `casamento_na_igreja`, `sair_de_casa_cedo`, `assumir_negocio`, `negocio_em_crise`, `festa_surpresa`, `cofrinho_cheio`, `alguem_especial`, `heranca`, `o_numero_novo_na_conta`, `tentar_outra_cidade`, `aluguel_caro`, `doenca_de_quem_ama`, `lembranca_primeiro_amor`, `oportunidade_de_negocio`, `uma_vida_menor`, `a_casa_que_ficou`, `a_caixa_que_nunca_abre`, `o_caderno_lido`, `a_vaga_que_volta`, `quem_cria_voce_agora`, `a_casa_que_te_recebeu`, `a_piada_que_voce_entendeu`, `a_vaga_na_sua_area`, `onde_enterrar`, `o_guarana_a_preco_de_joia`, `os_brasileiros_de_la`, `os_papeis`, `o_juramento`, `o_filho_traduz`, `o_amor_quer_voltar`, `nem_daqui_nem_de_la`, `as_ferias_no_brasil`, `envelhecer_em_que_lingua`, `a_ceia_as_seis`, `o_casaco_no_armario`, `o_convite_de_la`, `o_seu_outro_passaporte`, `a_cuia_que_nao_voltou`, `a_propina_da_escola`, `o_lado_errado_da_rua`, `a_meia_furada`, `noite_as_quatro_da_tarde`, `o_dia_igual_ao_outro`, `a_fila_que_andou`, `retorno_conta`, `retorno_carta`, `o_cartaz_da_vacina`, `o_troco_da_lata`, `o_ultimo_da_linha`, `o_menino_da_linha`, `o_vestido_de_madrinha`, `a_vitrine_da_esquina`, `o_telefone_dobrado`, `a_corrida_para_a_maternidade`, `a_ligacao_de_quarenta_minutos`, `o_artigo_da_orientanda`, `o_sorriso_do_casamento`, `o_silencio_de_quinta`, `a_sentenca_do_vizinho`, `a_testemunha_de_oito_anos`, `a_palavra_do_tratado`, `a_casa_do_casal_que_briga`, `a_caixa_de_sapato`, `o_senhor_da_senha`, `o_cachorro_do_morador_de_rua`, `o_veneno_do_vizinho`, `o_frasco_sem_rotulo`, `o_diploma_de_saude`, `o_diploma_de_leis_e_contas`, `o_diploma_de_tecnologia`, `o_diploma_de_artes`, `a_bateria_do_hospital`, `o_buraco_de_estimacao`, `a_lista_a_lapis`, `a_mesa_vazia_de_dona_neide`, `o_primo_que_reapareceu`, `os_doze_da_lista`, `o_barco_da_contabilidade`, `a_pedra_que_ficou`, `a_mesma_fila`, `a_foto_da_neve`, `a_queda_que_viram`, `a_gaveta_de_baixo`, `a_chefe_do_estagio_ligou`, `o_mestrado`, `o_que_voce_colou`, `duas_empresas_numa_so`, `a_antiga_metade`, `a_folha_que_correu`, `o_que_ravi_aprendeu`, `a_emenda`, `a_data_na_ata`, `quatro_postes_acesos`, `o_leito_do_corredor`, `a_receita_de_sete_linhas`, `a_carta_para_depois`, `o_tombo_e_a_casa`, `contar_do_namoro`, `a_vaga_no_banco`, `o_neto_do_telefone`, `repartir_em_vida`, `a_quinta_sem_cafe`, `a_primeira_jabuticaba`, `a_janela_acesa_la_em_cima`, `comprar_o_trabalho`, `o_trabalho_tinha_gemeo`, `racha_na_avenida`, `a_mureta_da_avenida`, `voltar_para_a_escola`, `o_diploma_na_parede`, `a_balanca_emprestada`, `a_despensa_cheia`, `o_prato_no_lixo`, `a_vaga_e_o_endereco`, `a_primeira_conta_zerada`, `o_caminhao_pintado`, `a_porta_que_abriu_sem_voce`, `a_mala_no_corredor`, `o_voto_que_faltou`, `o_ministro_que_nao_foi`, `a_janela_fechou`, `a_oferta_que_esfriou`, `a_mesa_com_outro_nome`, `o_onibus_que_parou_de_sair`, `a_ajuda_que_nao_foi`, `proposta_sao_paulo`, `zona_franca`, `vaga_no_agro`, `cidadania_italiana`, `tentar_a_vida_na_europa`, `transito_de_sp`, `vaga_na_capital`, `mutirao_da_laje`, `despejo`, `crise_de_ansiedade`, `convite_para_candidatura`, `apresentacao_para_a_diretoria`, `bater_o_pe_com_o_chefe`, `cara_de_comercial`, `carregar_a_geladeira`, `este_e_o_ano`, `proposta_na_expansao`, `bolsa_derreteu`, `dolar_disparou`, `bico_na_expansao`, `fila_do_emprego`, `pais_na_crise`, `ex_aluno`, `black_friday`, `robos_na_fabrica`, `obra_parada`, `safra_recorde`, `tarifa_do_app`, `bonus_do_banco`, `greve_do_servidor`, `a_equipe_que_ficou`, `quem_voce_indicou`, `o_caderno_de_volta`, `o_folheto_da_escola_tecnica`, `o_ultimo_onibus_da_noite`, `a_prova_do_quadro_de_luz`, `a_primeira_veia`, `o_prato_da_banca`, `a_rua_que_voce_acendeu`, `a_mao_na_escada`, `o_cheiro_no_corredor`, `estudar_no_tecnico`, `a_noite_que_voce_deve`, `a_primeira_noite_sozinha`, `a_ordem_da_casa`, `a_porta_do_outro_lado`, `a_foto_de_uma_porta`, `a_chave_de_volta`, `padrao_de_vida`, `negocio_da_familia_quebra`, `vaga_na_empresa_dele`, `aposentadoria_nao_da`, `os_trinta_dias`, `os_votos_que_faltam`, `filial_fechando`, `vendas_recorde`, `turno_extra_na_fabrica`, `segundo_carro`, `clientes_em_panico`, `pedreiro_vale_ouro`, `quebra_de_safra`, `ferias_coletivas`, `frete_sumiu`, `acoes_da_startup`, `padrao_aperta`, `fiador`, `filho_quer_capital`, `pousada_na_praia`, `cidadania_do_bisavo`, `agro_na_cidade`, `obra_grande_no_norte`, `programa_de_moradia`, `imovel_na_baixa`, `mensalidade_da_escola`, `chaves_do_apartamento`, `construtora_quebrou`, `cripto_disparou`, `cripto_derreteu`, `juros_altos`, `arrojado_na_queda`, `holding_da_familia`, `trazer_a_copa`, `cura_de_doenca`, `programa_espacial`, `fundar_uma_cidade`, `noite_da_apuracao`, `os_dois_lados`, `a_copa_chegou`, `resultado_da_pesquisa`, `lancamento`, `inauguracao_da_cidade`, `fundacao_premio`, `desvio_na_fundacao`, `ex_aluna_da_fundacao`, `hospital_da_fundacao`, `floresta_invadida`, `cozinha_da_fundacao`, `favor_do_presidente`, `cpi_da_campanha`, `elefante_branco`, `patente_da_cura`, `nova_tentativa_da_pesquisa`, `desfile_das_campeas`, `receita_no_seu_pe`, `taxar_grandes_fortunas`, `documentario`, `rival_bilionario`, `herdeiros_de_olho`, `os_onibus_de_novo`, `a_escola_de_novo`, `as_visitas_de_novo`, `as_casas_de_novo`, `a_agua_de_novo`, `a_medida_das_arvores`, `as_arvores_de_novo`, `a_lingua_de_novo`, `a_sirene_de_novo`, `casamento_de_fortuna`, `abrir_capital`, `acionistas_furiosos`, `capa_de_revista`, `o_grupo_no_pib`, `subsidiaria_esquecida`, `oferta_pela_subsidiaria`, `conglomerado_com_desconto`, `primeiro_balanco_na_bolsa`, `fusao_de_iguais`, `o_mural_do_boton`, `presidente_pediu_as_contas`, `acampamento_na_porta`, `startup_dos_ex_funcionarios`, `quem_manda_se_voce_faltar`, `a_empresa_anda_sozinha`, `a_lista_da_revista`, `os_amigos_de_antes`, `o_sindicato_dos_dez_mil`, `a_avenida_com_o_seu_nome`, `o_logo_no_aeroporto`, `o_mais_rico_na_tv`, `a_carta_de_quem_ficou_pequeno`, `a_cidade_sem_onibus`, `a_caixa_dos_nao`, `ninguem_diz_nao`, `dalva_disse_nao`, `quando_voce_vende`, `o_ministro_na_sala`, `quanto_e_isso`, `os_partidos_na_sua_sala`, `pelada_de_quinta`, `joelho_da_pelada`, `assembleia_do_predio`, `obra_do_predio`, `emprestimo_de_volta`, `chefe_novo`, `bolao_do_trabalho`, `heranca_do_tio`, `reforma_sem_fim`, `cobrir_a_tatuagem`, `festa_de_sao_joao`, `festival_do_boi`, `ressaca_do_mar`, `noite_de_stand_up`, `convite_para_o_palco_grande`, `cobranca_no_telefone`, `aluguel_com_nome_sujo`, `feirao_limpa_nome`, `carona_de_madrugada`, `festa_surpresa_para`, `pai_namorando_de_novo`, `faculdade_depois_dos_60`, `segredo_de_familia`, `amigo_sumiu_e_voltou`, `amigo_ficou_rico`, `filho_quer_curso_caro`, `filho_apresenta_namoro`, `amor_quer_mudar_de_carreira`, `ferias_com_a_familia_do_amor`, `aposentado_quer_ajudar_na_empresa`, `filho_quer_trabalhar_na_empresa`, `sucessao_na_empresa`, `assalto_na_rua`, `greve_dos_onibus`, `namorar_depois_dos_60`, `aposentadoria_ativa`, `netos_nas_ferias`, `cirurgia_de_catarata`, `conselho_quer_ceo`, `greve_do_piso`, `imposto_do_ano`, `receita_recorde`, `a_engenheira_saiu`, `casamento_real`, `jubileu`, `conta_na_suica`, `teste_por_indicacao`, `naturalizacao`, `anos_depois_do_poder`, `tribunal_internacional`, `acusado_de_nepotismo`, `vida_depois_da_coroa`, `o_preco_remarcado`, `a_impressora_ligada`, `o_credito_sumiu`, `caso_do_poderoso`, `aluno_impossivel`, `paparazzi`, `contrato_publicitario`, `fa_obcecado`, `guerra_de_precos`, `faltou_gente`, `inquilino_dos_sonhos`, `shopping_lotado`, `ilha_particular`, `helicoptero_no_teto`, `festa_no_iate`, `jatinho_para_onde`, `ramo_em_crise`, `exportacao_bate_recorde`, `importado_ficou_caro`, `dolar_virou_salario`, `crise_la_fora`, `sancao_parou_o_porto`, `saudade_de_la`, `ameaca_de_sancao`, `guerra_comercial`, `fronteira_fechada`, `importado_invadiu`, `a_opa_da_rival`, `a_opa_do_fundo`, `o_partido_bate_na_porta`, `pib_recorde`, `desigualdade_no_jornal`, `idh_muito_alto`, `governo_que_voce_elegeu_frente_popular`, `governo_que_voce_elegeu_bloco_liberal`, `governo_que_voce_elegeu_corrente_verde`, `governo_que_voce_elegeu_coalizao_dos_costumes`, `desemprego_em_alta`, `inflacao_no_mercado`, `juros_altos_na_fatura`, `juros_altos_rendendo`, `fila_do_posto`, `posto_que_funciona`, `escola_integral`, `auxilio_na_conta`, `imposto_baixo_sobrou`, `divida_publica_assusta`, `protesto_na_avenida`, `blitz_toda_noite`, `oposicao_na_tv`, `ministro_pede_ajuste`, `violencia_vira_manchete`, `greve_geral`, `bonanca_no_governo`, `convite_do_partido`, `queda_do_cargo`, `escandalo_do_lobby`, `jornal_e_o_aliado`, `familia_descobre_o_testamento`, `o_bicho_herdeiro`, `o_dia_de_abrir_o_envelope`, `a_tregua_do_rival`, `o_cartel_vazou`, `o_rival_quer_comprar`, `o_rival_levou_seu_gerente`, `o_processo_da_marca`, `o_dono_quebrado_pede_emprego`, `o_rival_na_festa`, `ficar_no_poder`, `restaurar_a_monarquia`, `demiurgo_quarto_sem_trabalho`, `demiurgo_quarto_doente`, `demiurgo_papel_sem_trabalho`, `demiurgo_papel_casa`, `demiurgo_papel_plano`, `demiurgo_barraca_sem_trabalho`, `demiurgo_barraca_casa`, `demiurgo_barraca_viagem`, `demiurgo_barraca_plano`, `demiurgo_chaves_viagem`, `demiurgo_chaves_casa`, `demiurgo_chaves_sem_trabalho`, `demiurgo_palavra_sem_trabalho`, `demiurgo_palavra_plano`, `demiurgo_gravador_doente`, `demiurgo_gravador_viagem`, `demiurgo_oficio_sem_trabalho`, `demiurgo_oficio_plano`, `demiurgo_oficio_viagem`, `demiurgo_visita_plano`, `demiurgo_visita_sem_trabalho`
- **Na beira (as 20 que menos aparecem, em vidas de 10000):** `segunda_chance` 1 · `cobrar_divida` 1 · `a_vaga_na_sua_area` 1 · `o_mestrado` 1 · `o_voto_que_faltou` 1 · `o_cheiro_no_corredor` 1 · `a_foto_de_uma_porta` 1 · `fundar_uma_cidade` 1 · `inauguracao_da_cidade` 1 · `floresta_invadida` 1 · `patente_da_cura` 1 · `abrir_capital` 1 · `subsidiaria_esquecida` 1 · `dalva_disse_nao` 1 · `quando_voce_vende` 1 · `o_ministro_na_sala` 1 · `cobrir_a_tatuagem` 1 · `demiurgo_oficio_viagem` 1 · `dezessete_minutos` 2 · `a_janela_da_sala` 2
- **Apresentados por vida:** 70,7 · **com causa anterior (cadeia):** 137,5 · **maior distância causa→consequência:** 48,3 anos em média
- **Vidas com 3 pontos de virada no cartão:** 99,9%

<details><summary>Frequência de cada storylet (% das vidas em que aparece)</summary>

| Storylet | Tipo | Vidas |
|---|---|---|
| `namoro` | evento | 99,5% |
| `primeiro_dia_escola` | evento | 99,3% |
| `enem` | evento | 98,5% |
| `o_que_voce_quer_da_vida` | evento | 89,8% |
| `primeiro_voto` | evento | 88,3% |
| `luto_de_quem_te_criou` | evento | 79,9% |
| `luto` | evento | 78,7% |
| `trabalho_grande` | acao | 72,8% |
| `programa_junto` | acao | 68,2% |
| `a_hora_da_visita` | evento | 64,4% |
| `caprichar_no_oficio` | acao | 64,0% |
| `pos_graduacao` | acao | 63,5% |
| `o_convite_de_quem_conseguiu` | evento | 62,9% |
| `filho_adolescente` | evento | 60,8% |
| `correr_no_quintal` | acao | 60,5% |
| `ler_gibi` | acao | 58,0% |
| `parquinho` | acao | 57,4% |
| `curso_online` | acao | 55,8% |
| `formatura` | evento | 54,8% |
| `avo_mesada_escondida` | npc | 53,2% |
| `almoco_domingo` | acao | 53,1% |
| `irmao_nasce` | evento | 52,9% |
| `tocar_empresa` | acao | 51,9% |
| `filho_formatura` | evento | 51,9% |
| `amor_quer_casar` | npc | 50,1% |
| `mochilao` | acao | 49,0% |
| `conversar_de_verdade` | acao | 48,8% |
| `mesa_na_calcada` | acao | 48,5% |
| `sair_de_casa` | evento | 48,1% |
| `bico_adulto` | acao | 47,6% |
| `dizer_umas_verdades` | acao | 46,8% |
| `academia` | acao | 45,7% |
| `filho` | npc | 44,4% |
| `o_diploma_e_o_cracha` | evento | 42,4% |
| `estudar_faculdade` | acao | 42,4% |
| `tempo_com_amor` | acao | 40,4% |
| `o_primeiro_palco` | evento | 39,8% |
| `pedido_de_casamento` | acao | 39,6% |
| `curso_nota_alta` | evento | 39,6% |
| `eleicao_das_bandeiras` | evento | 39,0% |
| `visitar_de_longe` | acao | 38,8% |
| `eleicao_geral` | evento | 38,7% |
| `cortar_gastos` | acao | 38,7% |
| `oferecer_ajuda` | acao | 38,2% |
| `paquerar` | acao | 37,9% |
| `caminhada` | acao | 37,8% |
| `o_sonho_que_ficou` | evento | 37,7% |
| `mais_um_filho` | npc | 37,4% |
| `curso_nota_media` | evento | 37,1% |
| `o_seu_jeito_nele` | evento | 36,7% |
| `ouvir_historia` | acao | 35,9% |
| `demissao` | evento | 35,7% |
| `casa_dos_pais` | evento | 35,5% |
| `encontro` | acao | 35,4% |
| `estudar_escola` | acao | 35,4% |
| `pedir_um_pix` | acao | 35,3% |
| `o_que_ficou_no_armario` | evento | 35,0% |
| `ler_livros` | acao | 35,0% |
| `o_video_que_viralizou` | evento | 34,9% |
| `estudar_concurso` | acao | 34,7% |
| `hidro_com_a_turma` | acao | 34,2% |
| `o_domingo_livre` | npc | 34,1% |
| `telefone_de_longe` | evento | 33,8% |
| `pedir_emprestado` | acao | 33,5% |
| `o_trabalho_de_conclusao` | evento | 33,5% |
| `namoro_esfriou` | evento | 33,5% |
| `rabiscar_parede` | acao | 32,9% |
| `o_luto_que_esperou` | evento | 32,6% |
| `e_agora` | evento | 32,0% |
| `perguntar_porque` | acao | 31,9% |
| `a_giria_de_volta` | evento | 31,5% |
| `estudar_enem` | acao | 31,5% |
| `aposentadoria` | evento | 31,4% |
| `falando_bem_de_voce` | npc | 31,1% |
| `correr` | acao | 31,0% |
| `videogame_do_amigo` | acao | 30,9% |
| `o_que_voce_quer_do_amor` | evento | 30,9% |
| `a_fila_do_teste` | evento | 30,8% |
| `andar_ate_a_padaria` | acao | 30,6% |
| `o_povo_da_rua_1` | evento | 30,4% |
| `hora_extra` | acao | 30,3% |
| `ligar_amigo` | acao | 30,2% |
| `estudar_tabuada` | acao | 30,0% |
| `quem_ensina_iris` | evento | 29,9% |
| `cuidar_de_doente` | acao | 29,6% |
| `tempo_com_filho` | acao | 29,5% |
| `presente_certo` | acao | 29,1% |
| `o_degrau_do_estado` | evento | 29,1% |
| `show_no_estadio` | acao | 29,0% |
| `ajudar_em_casa` | acao | 28,7% |
| `guardar_dinheiro` | acao | 28,7% |
| `natacao_no_clube` | acao | 28,3% |
| `check_up` | acao | 28,1% |
| `primeiro_emprego` | evento | 28,1% |
| `casamento_do_filho` | evento | 27,9% |
| `a_urna_do_sonho` | evento | 27,5% |
| `role` | acao | 27,3% |
| `bilhete_carinhoso` | npc | 26,8% |
| `primeiro_domingo_longe` | evento | 26,5% |
| `formatura_de_medicina` | evento | 26,2% |
| `acidente_em_casa` | evento | 25,5% |
| `o_mapa_na_parede` | evento | 25,5% |
| `piada_no_grupo` | npc | 25,4% |
| `pedir_conselho` | acao | 25,4% |
| `a_cadeira_do_prefeito` | evento | 25,3% |
| `emprego_saude` | evento | 25,2% |
| `um_sabado_em_casa` | acao | 24,9% |
| `o_joelho_da_vizinha` | evento | 24,6% |
| `cupido_do_irmao` | acao | 24,6% |
| `balde_da_pracinha` | evento | 24,4% |
| `a_maquina_da_sala` | evento | 24,2% |
| `pedir_desculpas` | acao | 24,1% |
| `casamento_do_irmao` | evento | 23,8% |
| `festa_da_cidade` | acao | 23,8% |
| `ensinar_o_bolo` | acao | 23,7% |
| `perdeu_aniversario` | npc | 23,5% |
| `visitar_o_tumulo` | acao | 23,1% |
| `a_conta_do_plano` | evento | 22,8% |
| `bico_adolescente` | acao | 22,7% |
| `rebalancear` | acao | 22,6% |
| `a_volta_de_quem_tentou` | evento | 22,4% |
| `o_contrato_que_pode_tudo` | evento | 22,4% |
| `netos` | evento | 21,7% |
| `creche_ou_vo` | evento | 21,5% |
| `doente_crianca` | npc | 21,5% |
| `a_primeira_segunda_feira` | evento | 21,2% |
| `festa_80` | evento | 21,0% |
| `cozinhar_com_a_avo` | acao | 21,0% |
| `a_intimacao` | evento | 20,9% |
| `avo_conta_historias` | npc | 20,7% |
| `pelada` | acao | 20,6% |
| `separacao` | evento | 20,6% |
| `briga_com_o_irmao` | evento | 20,3% |
| `futebol_de_varzea` | acao | 20,2% |
| `a_mulher_da_cadeira` | evento | 20,2% |
| `empresa_quebrou` | evento | 20,0% |
| `o_envelope_da_quadra` | evento | 19,9% |
| `a_aposta_da_fortuna` | evento | 19,7% |
| `o_carro_branco_na_esquina` | evento | 19,6% |
| `catapora` | evento | 19,5% |
| `luto_do_par` | evento | 19,4% |
| `o_fiado_no_caderno` | evento | 19,2% |
| `o_jantar_sem_celular` | evento | 19,2% |
| `vacina_no_posto` | evento | 19,1% |
| `ciumes_do_irmao` | evento | 19,1% |
| `a_lista_do_que_e_seu` | evento | 19,0% |
| `primeira_palavra` | evento | 18,9% |
| `fome_no_fim_do_mes` | evento | 18,9% |
| `luto_de_quem_estava_longe` | evento | 18,9% |
| `pre_escola` | evento | 18,9% |
| `festa_tema` | evento | 18,8% |
| `o_ultimo_biscoito` | evento | 18,8% |
| `a_casa_ficou_grande` | evento | 18,7% |
| `ja_comi` | evento | 18,7% |
| `historias_ou_telas` | evento | 18,7% |
| `o_radio_da_avo` | evento | 18,7% |
| `baile_terceira_idade` | acao | 18,5% |
| `cursinho_pago` | acao | 18,5% |
| `socorro_com_as_criancas` | acao | 18,4% |
| `a_sua_vez_de_dizer` | evento | 18,4% |
| `o_primeiro_comicio` | evento | 18,3% |
| `o_boletim_na_mochila` | evento | 18,1% |
| `o_rapaz_do_pastel` | evento | 18,1% |
| `visitar_familia` | acao | 17,8% |
| `previdencia` | acao | 17,7% |
| `vender_doce` | acao | 17,7% |
| `o_sapato_do_ano_que_vem` | evento | 17,5% |
| `bullying_recreio` | evento | 17,4% |
| `a_crise_dos_cinquenta` | evento | 17,4% |
| `o_palacio_do_estado` | evento | 17,2% |
| `a_cadeira_guardada` | evento | 17,1% |
| `a_vo_no_hospital` | npc | 17,0% |
| `mais_quatro_anos` | evento | 16,9% |
| `a_cadeira_da_chefia` | evento | 16,9% |
| `a_prova_de_novo` | evento | 16,6% |
| `a_mao_na_mochila` | evento | 16,3% |
| `o_povo_da_rua_2` | evento | 16,1% |
| `a_campainha_quatro_vezes` | evento | 16,1% |
| `o_nome_da_nascente` | evento | 16,0% |
| `a_conta_de_luz` | evento | 16,0% |
| `visitar_a_avo` | acao | 15,8% |
| `o_nome_no_papel` | evento | 15,7% |
| `pai_ausente_volta` | npc | 15,7% |
| `orgulho_da_formatura` | npc | 15,7% |
| `a_turne_ou_a_casa` | evento | 15,4% |
| `cachorro_caramelo` | evento | 15,4% |
| `brigas_de_madrugada` | evento | 15,2% |
| `a_festa_escondida` | evento | 15,2% |
| `tentar_um_filho` | acao | 15,0% |
| `ingles_crianca` | acao | 14,8% |
| `fundo_da_familia` | evento | 14,8% |
| `a_volta_ao_mundo` | evento | 14,7% |
| `o_sofa_novo` | evento | 14,5% |
| `filho_desenho` | npc | 14,5% |
| `padrinho_do_sobrinho` | evento | 14,4% |
| `mais_um_para_a_mesa` | evento | 14,3% |
| `a_doacao_em_vida` | evento | 14,3% |
| `festa_junina` | evento | 14,0% |
| `sao_joao` | acao | 13,9% |
| `a_marquinha_no_braco` | evento | 13,5% |
| `o_estagio` | evento | 13,5% |
| `a_noite_da_vela` | npc | 13,4% |
| `cuidar_da_doenca` | npc | 13,2% |
| `a_carteira_devolvida` | evento | 13,2% |
| `luto_cedo` | evento | 13,1% |
| `primeiro_celular` | evento | 13,1% |
| `peito_chiando` | evento | 13,0% |
| `o_dinheiro_entre_eles` | evento | 13,0% |
| `esporte_depois_da_aula` | evento | 12,8% |
| `o_jantar_dos_ricos` | evento | 12,8% |
| `pressao_carreira` | npc | 12,7% |
| `o_terreno_do_fim_da_linha` | evento | 12,6% |
| `o_debate_na_tv` | evento | 12,6% |
| `o_canudo_no_armario` | evento | 12,4% |
| `o_padrinho_politico` | evento | 12,3% |
| `a_cadeira_de_volta` | evento | 12,3% |
| `na_cara_ou_nao_e` | evento | 12,3% |
| `a_porta_do_quarto` | evento | 12,2% |
| `o_ultimo_dia_de_oficio` | evento | 12,1% |
| `o_quarto_azul` | evento | 12,0% |
| `a_caixa_da_infancia` | evento | 12,0% |
| `a_vela_de_proposito` | npc | 12,0% |
| `o_envelope_na_gaveta` | evento | 12,0% |
| `o_plano_na_mesa_da_cozinha` | evento | 11,8% |
| `a_mochila_no_seu_ombro` | evento | 11,8% |
| `o_brinde_na_cozinha` | evento | 11,8% |
| `o_joelho_que_adivinha_chuva` | evento | 11,7% |
| `balcao_negocio` | acao | 11,6% |
| `o_dente_da_frente` | evento | 11,5% |
| `gravidez_surpresa` | npc | 11,2% |
| `a_roda_dos_tombos` | evento | 11,2% |
| `a_pergunta_da_crianca` | evento | 11,1% |
| `o_dia_do_sonho_familia_grande` | evento | 11,1% |
| `greve_da_federal` | evento | 11,1% |
| `feira_ciencias` | evento | 11,0% |
| `o_nome_dito_rindo` | evento | 11,0% |
| `o_nome_na_lista` | evento | 11,0% |
| `chimarrao` | acao | 11,0% |
| `o_alfinete_de_longe` | evento | 10,9% |
| `voltar_a_estudar` | acao | 10,9% |
| `entregas` | acao | 10,8% |
| `a_vacina_no_posto` | evento | 10,7% |
| `praia` | acao | 10,7% |
| `mesada` | evento | 10,6% |
| `cofrinho` | acao | 10,6% |
| `o_retrato_na_parede` | evento | 10,6% |
| `ciume_do_bebe_novo` | evento | 10,5% |
| `brincar_com_irmao_avo` | acao | 10,5% |
| `o_natal_barulhento` | evento | 10,4% |
| `a_pagina_vinte_e_seis` | evento | 10,3% |
| `o_aprendiz` | evento | 10,2% |
| `primeiro_beijo` | evento | 10,1% |
| `biblioteca_fechada` | evento | 9,9% |
| `o_quarto_vazio` | evento | 9,8% |
| `a_visita_prometida` | acao | 9,7% |
| `esporte_escola` | acao | 9,7% |
| `copa_na_infancia` | evento | 9,7% |
| `o_restaurante_do_primeiro_encontro` | evento | 9,6% |
| `a_primeira_semana` | evento | 9,6% |
| `o_sapato_que_molha` | evento | 9,5% |
| `comer_tudo` | acao | 9,4% |
| `vestibular_preparado` | evento | 9,3% |
| `votacao_polemica` | evento | 9,3% |
| `o_dia_do_sonho_estrela` | evento | 9,3% |
| `a_maquina_que_pede_desculpa` | evento | 9,3% |
| `ele_veio_direto_em_voce` | evento | 9,2% |
| `a_conta_do_partido` | evento | 9,2% |
| `a_casa_em_silencio` | evento | 9,2% |
| `o_bebe_chegou` | evento | 9,1% |
| `a_crise_do_setimo_ano` | evento | 9,1% |
| `briga_em_casa` | npc | 9,0% |
| `banda_garagem` | evento | 8,9% |
| `colo_da_avo` | acao | 8,9% |
| `quem_consertava_a_impressora` | evento | 8,9% |
| `carreira_futebol` | evento | 8,8% |
| `conteudo_extra` | acao | 8,8% |
| `brincar_com_o_pai` | acao | 8,8% |
| `a_linha_da_profissao` | evento | 8,7% |
| `brincar_na_rua` | acao | 8,7% |
| `o_lugar_que_voce_viu` | evento | 8,6% |
| `o_primeiro_inverno` | evento | 8,6% |
| `do_outro_lado_da_mesa` | evento | 8,4% |
| `cobranca_de_notas` | npc | 8,3% |
| `propina_da_empreiteira` | evento | 8,3% |
| `curso_nota_baixa` | evento | 8,2% |
| `boi_bumba` | acao | 8,2% |
| `convite_igreja` | npc | 8,0% |
| `brincar_amigos` | acao | 8,0% |
| `bodas_de_prata` | evento | 8,0% |
| `passear_de_carrinho` | acao | 7,9% |
| `idh_em_queda` | evento | 7,9% |
| `fugir_inflacao` | acao | 7,9% |
| `o_corpo_lembra` | evento | 7,9% |
| `a_ladeira_de_sempre` | evento | 7,8% |
| `o_preco_de_falar` | evento | 7,8% |
| `pular_corda` | acao | 7,7% |
| `filho_dos_dois` | npc | 7,6% |
| `o_esquema_do_colega` | evento | 7,6% |
| `o_ano_livre` | evento | 7,5% |
| `figurinha_repetida` | acao | 7,4% |
| `inventar_um_desafio` | jogada | 7,4% |
| `o_semestre_la_fora` | evento | 7,3% |
| `edital_de_cultura` | evento | 7,3% |
| `a_chave_no_criado_mudo` | evento | 7,3% |
| `operar_ou_nao` | evento | 7,3% |
| `vo_partiu` | evento | 7,3% |
| `o_nome_no_fundo_do_acude` | evento | 7,2% |
| `leu_antes_dos_colegas` | evento | 7,2% |
| `a_escola_na_varanda` | evento | 7,2% |
| `as_bodas` | evento | 7,2% |
| `o_exame_na_gaveta` | evento | 7,1% |
| `o_boletim_vem_a_tona` | evento | 7,1% |
| `soltar_pipa` | acao | 7,0% |
| `a_fatura_lembra` | evento | 7,0% |
| `o_envelope_do_gabinete` | evento | 7,0% |
| `aula_de_musica` | evento | 7,0% |
| `o_bolo_na_calcada` | evento | 6,9% |
| `a_cerca_da_mata` | evento | 6,9% |
| `plantar_uma_arvore` | jogada | 6,9% |
| `visitar_o_brasil` | acao | 6,8% |
| `voce_nao_lembra_de_mim` | evento | 6,8% |
| `tocar_no_bar` | acao | 6,8% |
| `cachoeira` | acao | 6,7% |
| `o_dia_do_sonho_amor_da_vida` | evento | 6,6% |
| `aniversario_da_infancia` | evento | 6,5% |
| `formatura_tardia` | evento | 6,5% |
| `a_prancheta` | evento | 6,4% |
| `a_emenda_do_ginasio` | evento | 6,4% |
| `a_conta_no_envelope` | evento | 6,4% |
| `a_mao_que_acena_sozinha` | evento | 6,4% |
| `o_almoco_de_sabado` | evento | 6,3% |
| `o_dono_da_venda` | evento | 6,3% |
| `o_texto_que_sumiu` | evento | 6,3% |
| `quem_fala_dormindo` | evento | 6,3% |
| `a_resposta_atrasada` | evento | 6,3% |
| `quem_lembra_de_voce` | evento | 6,2% |
| `os_dentes_de_noite` | evento | 6,1% |
| `feira_de_ciencias` | evento | 6,0% |
| `surpresa_do_amor` | npc | 6,0% |
| `a_sombra_da_arvore` | evento | 6,0% |
| `a_dp` | evento | 6,0% |
| `separacao_dos_pais` | evento | 5,9% |
| `rompimento` | npc | 5,9% |
| `filho_imitacao` | npc | 5,9% |
| `a_volta_de_fora` | evento | 5,8% |
| `a_festa_do_buraco` | evento | 5,8% |
| `a_mao_que_formigou` | evento | 5,8% |
| `faculdade_vida` | evento | 5,7% |
| `fazer_as_pazes` | acao | 5,7% |
| `testar_uma_ideia` | jogada | 5,7% |
| `testar_o_que_se_perde` | jogada | 5,7% |
| `adocao_chegou` | evento | 5,7% |
| `o_segredo_da_pelucia` | evento | 5,6% |
| `viagem_realizada` | evento | 5,6% |
| `casa_cheia` | evento | 5,5% |
| `qual_e_o_seu_passatempo` | evento | 5,5% |
| `levar_da_venda` | jogada | 5,5% |
| `o_dono_daquela_venda` | evento | 5,5% |
| `mudanca_de_escola` | evento | 5,5% |
| `a_proposta_do_outro_lado` | evento | 5,5% |
| `depois_da_venda` | evento | 5,4% |
| `recomecar_amor` | acao | 5,4% |
| `testar_onde_se_mora` | jogada | 5,4% |
| `bolsa_de_iniciacao` | evento | 5,4% |
| `o_recibo_que_ninguem_pediu` | evento | 5,4% |
| `o_sorriso_de_volta` | evento | 5,4% |
| `briga_dos_pais` | evento | 5,3% |
| `o_produto_envelheceu` | evento | 5,3% |
| `apagao_no_morro` | evento | 5,3% |
| `espalhar_boato` | jogada | 5,2% |
| `filho_cuida` | npc | 5,2% |
| `a_visita_da_outra_mala` | evento | 5,2% |
| `o_patrocinio_do_domingo` | evento | 5,1% |
| `a_esquina_para_alugar` | evento | 5,1% |
| `paquerar_timido` | acao | 5,1% |
| `faculdade_a_noite` | acao | 5,1% |
| `a_encomenda_grande` | evento | 5,1% |
| `a_vizinha_do_curativo` | evento | 5,0% |
| `o_caminhao_de_tomate` | evento | 5,0% |
| `ligaram_do_terreno` | evento | 5,0% |
| `o_carimbo_na_gaveta` | evento | 5,0% |
| `o_boato_tem_dono` | evento | 5,0% |
| `emprego_artes` | evento | 5,0% |
| `o_grupo_do_trabalho` | evento | 4,9% |
| `a_rua_com_o_nome_da_avo` | evento | 4,8% |
| `a_carga_barata` | evento | 4,8% |
| `o_mandado_dos_papeis` | evento | 4,8% |
| `o_chao_firme` | evento | 4,8% |
| `a_assembleia_dos_velhos` | evento | 4,8% |
| `os_recibos_do_primo` | evento | 4,7% |
| `a_republica` | evento | 4,7% |
| `peneira` | evento | 4,6% |
| `conselho_que_diz_nao` | jogada | 4,6% |
| `a_faixa_na_vitrine` | evento | 4,6% |
| `a_volta_do_carrinho` | evento | 4,6% |
| `o_balcao_do_inss` | evento | 4,6% |
| `ceu_de_fumaca` | evento | 4,5% |
| `a_vigesima_quinta_hora` | evento | 4,5% |
| `quarto_dividido` | evento | 4,5% |
| `a_chave_no_bolso` | evento | 4,5% |
| `paciente_famoso` | evento | 4,5% |
| `satelite_na_tv` | evento | 4,5% |
| `show_no_bar` | evento | 4,5% |
| `dente_de_leite` | evento | 4,5% |
| `amigo_muda_de_cidade` | npc | 4,4% |
| `vender_doce_nato` | acao | 4,4% |
| `nadar_na_ressaca` | jogada | 4,4% |
| `dois_que_nao_se_falam` | evento | 4,4% |
| `a_noticia_no_corredor` | evento | 4,4% |
| `ensinar_o_que_sabe` | acao | 4,4% |
| `o_cheiro_de_antigamente` | evento | 4,3% |
| `a_medida_da_lingua` | evento | 4,3% |
| `a_gaveta_dos_quase` | evento | 4,3% |
| `e_agora_com_tudo` | evento | 4,3% |
| `irmao_mais_velho_defende` | evento | 4,2% |
| `plantao_lotado` | evento | 4,2% |
| `abracar_um_estranho` | jogada | 4,2% |
| `ajudar_na_coleta` | evento | 4,1% |
| `estatua` | jogada | 4,1% |
| `vontade_ver_o_mar` | npc | 4,1% |
| `produto_viralizou` | evento | 4,1% |
| `operacao_policial` | evento | 4,1% |
| `ninguem_ensinou` | evento | 4,1% |
| `o_ultimo_navio_do_ano` | evento | 4,0% |
| `quem_chamou_foi_outro` | evento | 4,0% |
| `ouvido_para_musica` | evento | 4,0% |
| `o_que_voce_faria` | evento | 4,0% |
| `demissao_com_fortuna` | evento | 4,0% |
| `jejum_de_sete_dias` | jogada | 4,0% |
| `a_medida_dos_onibus` | evento | 4,0% |
| `fila_de_pedidos` | evento | 4,0% |
| `pes_soltos` | evento | 4,0% |
| `o_personagem_que_era_o_tio` | evento | 4,0% |
| `trabalho_do_pai` | acao | 3,9% |
| `a_medida_das_casas` | evento | 3,9% |
| `a_divida_escondida` | evento | 3,9% |
| `o_professor_que_viu` | evento | 3,9% |
| `cortar_o_proprio_cabelo` | jogada | 3,9% |
| `alguem_no_baile` | evento | 3,8% |
| `o_barbeiro_percebeu` | evento | 3,8% |
| `plantao_que_nao_acaba` | evento | 3,8% |
| `criar_uma_galinha` | jogada | 3,8% |
| `a_volta_para_casa` | evento | 3,7% |
| `a_primeira_autopsia` | evento | 3,7% |
| `ensinar_a_ler` | jogada | 3,7% |
| `o_desconhecido_lembrou` | evento | 3,7% |
| `a_pergunta_que_ninguem_repetiu` | evento | 3,7% |
| `o_envelope_apareceu` | evento | 3,7% |
| `vontade_voltar_a_terra` | npc | 3,7% |
| `filho_cuida_de_voce` | npc | 3,7% |
| `desafiar_no_domino` | jogada | 3,7% |
| `escrever_um_livro` | jogada | 3,7% |
| `a_receita_do_ajudante` | evento | 3,7% |
| `a_galinha_e_o_sindico` | evento | 3,7% |
| `vape_festa` | evento | 3,7% |
| `o_corpo_cobrou_a_dieta` | evento | 3,6% |
| `gato_na_luz` | jogada | 3,6% |
| `audio_no_grupo_errado` | jogada | 3,6% |
| `emprego_educacao` | evento | 3,6% |
| `vontade_de_um_bicho` | npc | 3,6% |
| `pedir_desculpa_antiga` | jogada | 3,6% |
| `a_revanche_do_domino` | evento | 3,6% |
| `a_marca_na_parede` | evento | 3,6% |
| `a_entrega_dos_pares` | evento | 3,6% |
| `desempregado` | evento | 3,5% |
| `investidor_anjo` | evento | 3,5% |
| `as_tres_noites_do_irmao` | evento | 3,5% |
| `o_primeiro_neto` | evento | 3,5% |
| `quadra_iluminada` | evento | 3,5% |
| `celular_barato_demais` | jogada | 3,5% |
| `molhar_a_mao` | jogada | 3,5% |
| `festa_do_seculo` | jogada | 3,5% |
| `o_almoco_depois_do_audio` | evento | 3,5% |
| `entrar_na_piramide` | jogada | 3,5% |
| `mestrado_fora` | evento | 3,5% |
| `asma_na_educacao_fisica` | evento | 3,5% |
| `socio_da_patente` | evento | 3,5% |
| `o_contrato_de_la` | evento | 3,5% |
| `cuidar_netos` | acao | 3,4% |
| `apostar_o_salario` | jogada | 3,4% |
| `vender_falsificado` | jogada | 3,4% |
| `emprestar_a_juros` | jogada | 3,4% |
| `o_cracha_e_o_extrato` | evento | 3,4% |
| `a_casa_de_quem_mora_com_voce` | evento | 3,4% |
| `vontade_viagem_com_amigo` | npc | 3,4% |
| `a_freguesa_voltou` | evento | 3,4% |
| `a_piramide_caiu` | evento | 3,4% |
| `o_salva_vidas` | evento | 3,4% |
| `a_resposta_da_desculpa` | evento | 3,4% |
| `escola_de_samba` | jogada | 3,4% |
| `simpatia_de_ano_novo` | jogada | 3,4% |
| `a_carta_de_quem_aprendeu` | evento | 3,4% |
| `emprestar_o_nome` | jogada | 3,4% |
| `bolsa_de_estudos` | evento | 3,3% |
| `subir_de_padrao` | evento | 3,3% |
| `cantar_no_karaoke` | jogada | 3,3% |
| `papel_da_vida` | evento | 3,3% |
| `a_vistoria_da_luz` | evento | 3,3% |
| `family_office` | evento | 3,3% |
| `o_aparelho_tinha_dono` | evento | 3,3% |
| `fiscalizacao` | evento | 3,3% |
| `fazer_as_pazes_antigas` | jogada | 3,3% |
| `presidir_cpi` | evento | 3,3% |
| `o_pedido_da_virada` | evento | 3,3% |
| `a_aposta_chama_de_novo` | evento | 3,3% |
| `o_primeiro_dia_la_dentro` | evento | 3,2% |
| `concorrente_gigante` | evento | 3,2% |
| `compra_da_madrugada` | jogada | 3,2% |
| `o_onibus_que_parou_de_passar` | evento | 3,2% |
| `confessar_o_esquema` | acao | 3,2% |
| `alguem_leu_o_livro` | evento | 3,2% |
| `a_cobranca_no_seu_nome` | evento | 3,2% |
| `trilha_sozinho` | jogada | 3,1% |
| `o_desafeto_bateu_na_porta` | evento | 3,1% |
| `a_rede_na_varanda_dos_outros` | evento | 3,1% |
| `o_fiscal_delatou` | evento | 3,1% |
| `emprego_tecnologia` | evento | 3,1% |
| `happy_hour` | acao | 3,1% |
| `vontade_festa_de_80` | npc | 3,1% |
| `flexao_no_patio` | acao | 3,1% |
| `esquecer_no_imposto` | jogada | 3,1% |
| `o_celular_na_gaveta` | evento | 3,1% |
| `o_devedor_sumiu` | evento | 3,1% |
| `a_porta_abre` | evento | 3,1% |
| `retirada_demais` | evento | 3,1% |
| `onze_passos_secos` | evento | 3,1% |
| `saltar_de_paraquedas` | jogada | 3,1% |
| `doar_parte_do_salario` | jogada | 3,0% |
| `testamento` | evento | 3,0% |
| `olimpiada_matematica` | evento | 3,0% |
| `partir_para_a_briga` | jogada | 3,0% |
| `o_video_do_karaoke` | evento | 3,0% |
| `o_cabide_mais_caro` | evento | 3,0% |
| `greve_dos_professores` | evento | 3,0% |
| `o_domino_da_terca` | evento | 3,0% |
| `filho_na_escola_nova` | evento | 3,0% |
| `escola_publica_boa` | evento | 3,0% |
| `pular_a_catraca` | jogada | 3,0% |
| `o_cobrador_lembra` | evento | 3,0% |
| `estourar_o_cartao` | jogada | 2,9% |
| `a_serra_chama` | evento | 2,9% |
| `show_de_calouros` | jogada | 2,9% |
| `o_turno_disputado` | evento | 2,9% |
| `plastica_na_promocao` | jogada | 2,9% |
| `tocar_na_rua` | jogada | 2,9% |
| `mentir_no_curriculo` | jogada | 2,9% |
| `o_homem_do_bar` | evento | 2,9% |
| `danca_de_salao` | jogada | 2,9% |
| `a_aula_que_desandou` | evento | 2,9% |
| `o_fiscal_e_o_chapeu` | evento | 2,9% |
| `aprender_um_instrumento` | jogada | 2,8% |
| `correr_a_maratona` | jogada | 2,8% |
| `hospital_sem_insumo` | evento | 2,8% |
| `socio_sumiu` | evento | 2,8% |
| `cozinha_da_ala` | acao | 2,8% |
| `a_malha_fina` | evento | 2,8% |
| `o_video_do_salto` | evento | 2,8% |
| `cobaia_de_remedio` | jogada | 2,8% |
| `festa_vazou` | evento | 2,8% |
| `o_cliente_do_comeco` | evento | 2,8% |
| `shows_cancelados` | evento | 2,8% |
| `a_fila_da_creche` | evento | 2,8% |
| `a_reprise_do_programa` | evento | 2,8% |
| `a_caixa_do_sapato` | evento | 2,8% |
| `pediram_o_que_voce_inventou` | evento | 2,8% |
| `a_medalha_na_gaveta` | evento | 2,8% |
| `cheia_do_rio` | evento | 2,8% |
| `olimpiada` | acao | 2,8% |
| `vo_receita` | evento | 2,7% |
| `a_certidao_na_entrevista` | evento | 2,7% |
| `primeiro_container` | evento | 2,7% |
| `fiador_do_aluguel` | jogada | 2,7% |
| `foto_de_campanha` | evento | 2,7% |
| `a_carta_sem_nome` | evento | 2,7% |
| `o_baile_de_fim_de_ano` | evento | 2,7% |
| `o_boato_cresceu` | evento | 2,7% |
| `vender_picole` | acao | 2,6% |
| `atestado_falso` | jogada | 2,6% |
| `morar_um_tempo_na_roca` | jogada | 2,6% |
| `crise_no_setor` | evento | 2,6% |
| `rifa_que_nao_sorteia` | jogada | 2,6% |
| `o_sitio_ficou_na_cabeca` | evento | 2,6% |
| `o_ganhador_da_rifa` | evento | 2,6% |
| `levar_o_pacote` | jogada | 2,6% |
| `imposto_alto_no_contracheque` | evento | 2,6% |
| `prova_concurso` | evento | 2,6% |
| `a_mostra_no_corredor` | evento | 2,6% |
| `o_remedio_foi_aprovado` | evento | 2,6% |
| `briga_na_cozinha` | evento | 2,6% |
| `concurso_de_pastel` | jogada | 2,6% |
| `o_recorde_no_mural` | evento | 2,5% |
| `quem_recebeu_voltou` | evento | 2,5% |
| `joias_no_cofre` | evento | 2,5% |
| `tomar_o_poder` | jogada | 2,5% |
| `tocar_na_festa` | evento | 2,5% |
| `garimpo_de_fim_de_semana` | jogada | 2,5% |
| `o_penalti_que_nao_foi` | evento | 2,5% |
| `vista_da_cobertura` | evento | 2,5% |
| `colar_na_prova` | jogada | 2,5% |
| `a_materia_que_voce_colou` | evento | 2,5% |
| `o_ano_sabatico_acabou` | evento | 2,5% |
| `o_dono_do_pacote` | evento | 2,5% |
| `a_lista_do_doutor` | evento | 2,5% |
| `enchente_na_rua` | evento | 2,5% |
| `estatua_pichada` | evento | 2,5% |
| `o_primeiro_cliente_de_fora` | evento | 2,4% |
| `a_clausula_setima` | evento | 2,4% |
| `os_professores_na_porta` | evento | 2,4% |
| `capsula_do_tempo` | jogada | 2,4% |
| `filho_hamburgueria` | npc | 2,4% |
| `a_ponte_de_macarrao` | evento | 2,4% |
| `ler_na_cela` | acao | 2,4% |
| `a_pepita_do_primo` | evento | 2,4% |
| `abrir_a_capsula` | evento | 2,4% |
| `marca_em_alta` | evento | 2,4% |
| `amor_piada_interna` | npc | 2,4% |
| `governo_que_voce_elegeu_centrao` | evento | 2,4% |
| `pichar_o_muro` | jogada | 2,4% |
| `o_muro_ainda_tem_seu_nome` | evento | 2,4% |
| `a_mesa_do_canto` | evento | 2,4% |
| `largar_tudo_e_viajar` | jogada | 2,4% |
| `aprender_a_nadar_tarde` | jogada | 2,4% |
| `duas_empresas_uma_agenda` | evento | 2,4% |
| `retorno_calcada` | evento | 2,3% |
| `sorte_grande_imperio` | evento | 2,3% |
| `pedir_a_mao_cedo` | jogada | 2,3% |
| `obra_ou_hospital` | evento | 2,3% |
| `a_sexta_de_lucia` | evento | 2,3% |
| `a_carta_da_estrada` | evento | 2,3% |
| `primeiro_funcionario` | evento | 2,3% |
| `aprovado_concurso_estudo` | evento | 2,2% |
| `o_mar_depois_de_aprender` | evento | 2,2% |
| `rio_do_bairro` | evento | 2,2% |
| `ano_de_prejuizo` | evento | 2,2% |
| `entrar_de_penetra` | jogada | 2,2% |
| `critico_no_salao` | evento | 2,2% |
| `setor_aquecido` | evento | 2,2% |
| `as_fotos_do_casamento` | evento | 2,2% |
| `confeitaria_da_vo` | evento | 2,2% |
| `funcionario_genial` | evento | 2,2% |
| `enchente_na_cidade` | evento | 2,2% |
| `birra_no_mercado` | evento | 2,1% |
| `crescer_devagar` | evento | 2,1% |
| `trote_no_telefone` | jogada | 2,1% |
| `a_senhora_do_trote` | evento | 2,1% |
| `demiurgo_visita_magoa` | evento | 2,1% |
| `ajudar_na_roca` | acao | 2,1% |
| `surto_no_bairro` | evento | 2,1% |
| `pescaria_no_rio` | evento | 2,1% |
| `demiurgo_gravador_magoa` | evento | 2,1% |
| `sociedade_amigo` | evento | 2,1% |
| `palavrao_no_papagaio` | jogada | 2,1% |
| `a_mala_na_sala` | evento | 2,1% |
| `processo_trabalhista` | evento | 2,1% |
| `demiurgo_papel_magoa` | evento | 2,1% |
| `como_pagar_a_faculdade` | evento | 2,0% |
| `a_diretora_e_a_obra` | evento | 2,0% |
| `carro_de_leilao` | jogada | 2,0% |
| `doar_sangue_por_conta` | jogada | 2,0% |
| `a_carta_do_hemocentro` | evento | 2,0% |
| `o_hemocentro_ligou` | evento | 2,0% |
| `a_ponte_prometida` | evento | 2,0% |
| `missa_em_familia` | acao | 2,0% |
| `reencontro_amigo` | evento | 2,0% |
| `dia_de_visita` | evento | 2,0% |
| `carta_da_cela` | acao | 2,0% |
| `aniversario_de_gemeos` | evento | 2,0% |
| `pais_separados_natal` | evento | 2,0% |
| `o_degrau_do_onibus` | evento | 2,0% |
| `saudade_de_voce` | npc | 2,0% |
| `parar_de_fumar` | acao | 2,0% |
| `demiurgo_quarto_magoa` | evento | 2,0% |
| `o_papagaio_fala_na_visita` | evento | 2,0% |
| `candidatar_a_sindico` | jogada | 2,0% |
| `bola_autografada` | evento | 2,0% |
| `demiurgo_barraca_perto` | evento | 2,0% |
| `demiurgo_chaves_magoa` | evento | 2,0% |
| `o_neto_no_fim_de_semana` | evento | 1,9% |
| `qualidade_premiada` | evento | 1,9% |
| `fim_de_semana_no_sitio` | evento | 1,9% |
| `o_curso_errado` | evento | 1,9% |
| `reajuste_dos_servidores` | evento | 1,9% |
| `convite_para_ministro` | evento | 1,9% |
| `demiurgo_gravador_perto` | evento | 1,9% |
| `transferencia_da_firma` | evento | 1,9% |
| `mutirao_de_cirurgias` | evento | 1,9% |
| `crianca_ansiosa` | evento | 1,9% |
| `contaram_do_esquema` | evento | 1,9% |
| `o_filtro_de_barro` | evento | 1,9% |
| `clinica_particular_contrata` | evento | 1,9% |
| `imposto_sobre_fortunas` | evento | 1,9% |
| `demiurgo_oficio_perto` | evento | 1,9% |
| `o_dia_sem_postar` | evento | 1,9% |
| `negocio_no_aperto` | evento | 1,9% |
| `o_mandato_de_sindico` | evento | 1,9% |
| `a_placa_ainda_torta` | evento | 1,9% |
| `pular_a_cerca` | jogada | 1,9% |
| `a_clinica_no_jornal` | evento | 1,9% |
| `bancar_quem_sai` | jogada | 1,9% |
| `demiurgo_palavra_magoa` | evento | 1,9% |
| `balcao_da_familia` | evento | 1,9% |
| `descer_de_rolima` | jogada | 1,9% |
| `a_cicatriz_da_ladeira` | evento | 1,9% |
| `sotaque_de_estrangeiro` | jogada | 1,9% |
| `o_personagem_da_festa` | evento | 1,9% |
| `demiurgo_quarto_perto` | evento | 1,9% |
| `mural_de_problemas` | jogada | 1,9% |
| `proposta_da_europa` | evento | 1,8% |
| `hit_viral` | evento | 1,8% |
| `piramide_no_grupo` | npc | 1,8% |
| `a_bola_no_portao` | evento | 1,8% |
| `tradutor_da_familia` | evento | 1,8% |
| `a_oficina_prometida` | evento | 1,8% |
| `montadora_vai_fechar` | evento | 1,8% |
| `ate_dar_o_ponto` | evento | 1,8% |
| `a_senha_214` | evento | 1,8% |
| `retorno_carteira` | evento | 1,8% |
| `dizer_eu_te_amo_ao_pai` | jogada | 1,8% |
| `subir_no_ringue` | jogada | 1,8% |
| `o_adversario_do_ringue` | evento | 1,8% |
| `o_processo_da_dona_lazara` | evento | 1,8% |
| `salario_parcelado` | evento | 1,8% |
| `descolorir_em_casa` | jogada | 1,7% |
| `a_foto_do_documento` | evento | 1,7% |
| `a_cadeira_que_ninguem_quer` | evento | 1,7% |
| `a_proposta_do_gestor` | npc | 1,7% |
| `geladeira_vazia` | evento | 1,7% |
| `o_macacao_na_doacao` | evento | 1,7% |
| `ex_cobra` | npc | 1,7% |
| `a_outra_metade` | evento | 1,7% |
| `o_anel_de_guardanapo` | evento | 1,6% |
| `mae_quer_morar_junto` | npc | 1,6% |
| `o_cracha_na_mochila` | evento | 1,6% |
| `a_campanha_do_xarope` | evento | 1,6% |
| `concorrente_de_fora` | evento | 1,6% |
| `o_radio_do_pai` | evento | 1,6% |
| `merenda` | evento | 1,6% |
| `renegociar_cartao` | acao | 1,6% |
| `depois_do_cargo` | evento | 1,6% |
| `demiurgo_barraca_longe` | evento | 1,6% |
| `tatuagem` | evento | 1,6% |
| `declarar_se` | jogada | 1,5% |
| `a_turma_de_vinte_anos` | evento | 1,5% |
| `sessenta_pares` | evento | 1,5% |
| `o_neto_pergunta_do_sonho` | evento | 1,5% |
| `terapia` | acao | 1,5% |
| `pede_um_favor_a_voce` | npc | 1,5% |
| `as_criancas_perguntam` | npc | 1,5% |
| `o_carrinho_de_novo` | evento | 1,5% |
| `balcao_de_crianca` | evento | 1,5% |
| `a_pessoa_da_declaracao` | evento | 1,5% |
| `livro_viralizou` | evento | 1,5% |
| `demiurgo_quarto_longe` | evento | 1,5% |
| `demiurgo_gravador_longe` | evento | 1,5% |
| `o_dia_do_sonho_presidencia` | evento | 1,5% |
| `fundacao_com_seu_nome` | evento | 1,5% |
| `a_gaveta_vazia` | evento | 1,5% |
| `o_onibus_das_dez` | evento | 1,5% |
| `o_acompanhante` | evento | 1,5% |
| `demiurgo_palavra_longe` | evento | 1,5% |
| `o_conselho_vetou` | evento | 1,4% |
| `amigo_pede_dinheiro` | evento | 1,4% |
| `mansao_vazia` | evento | 1,4% |
| `recaida_cigarro` | evento | 1,4% |
| `o_programa_que_ninguem_pediu` | evento | 1,4% |
| `a_sola_na_cozinha` | evento | 1,4% |
| `ferias_do_dono` | evento | 1,4% |
| `o_aniversario_no_mudo` | evento | 1,4% |
| `o_piano_da_casa` | evento | 1,4% |
| `mergulhar_na_fonte` | jogada | 1,4% |
| `a_foto_da_fonte` | evento | 1,4% |
| `burnout_empresa` | evento | 1,4% |
| `grupo_de_jovens` | evento | 1,4% |
| `a_mensagem_apareceu` | evento | 1,4% |
| `a_foto_sem_voce` | evento | 1,4% |
| `tornar_se_dispensavel` | jogada | 1,4% |
| `o_ex_quer_um_cafe` | npc | 1,4% |
| `tatuar_o_nome` | jogada | 1,4% |
| `contaram_da_historia` | evento | 1,4% |
| `reforma_da_casa` | evento | 1,4% |
| `bolsa_na_faculdade` | evento | 1,4% |
| `ligar_de_madrugada` | jogada | 1,4% |
| `peneira_do_sobrenome` | evento | 1,4% |
| `demiurgo_visita_longe` | evento | 1,4% |
| `a_panela_na_calcada` | evento | 1,3% |
| `o_nome_que_nao_veio` | evento | 1,3% |
| `a_resposta_da_madrugada` | evento | 1,3% |
| `denunciar_o_esquema` | jogada | 1,3% |
| `o_esquema_estourou` | evento | 1,3% |
| `a_medida_da_escola` | evento | 1,3% |
| `investir_tesouro` | acao | 1,3% |
| `aperto_do_mes` | evento | 1,3% |
| `feriado_na_praia` | evento | 1,3% |
| `o_bolao_da_firma` | evento | 1,3% |
| `a_rua_sem_barulho` | evento | 1,3% |
| `dizer_tudo_ao_chefe` | jogada | 1,3% |
| `quem_aprende_com_voce` | evento | 1,3% |
| `rua_com_seu_nome` | evento | 1,3% |
| `governo_que_voce_elegeu_alianca_da_ordem` | evento | 1,3% |
| `ir_fantasiado` | jogada | 1,3% |
| `o_ultimo_alfinete` | evento | 1,3% |
| `a_vila_do_poco` | evento | 1,3% |
| `o_documento_do_leilao` | evento | 1,3% |
| `o_nome_na_pele` | evento | 1,3% |
| `pedir_aumento` | jogada | 1,3% |
| `proposta_remota` | evento | 1,3% |
| `rua_tranquila` | evento | 1,3% |
| `a_chave_de_boca` | evento | 1,3% |
| `a_ligacao_de_domingo` | npc | 1,3% |
| `a_quinta_do_cafe` | evento | 1,3% |
| `a_terca_da_fantasia` | evento | 1,3% |
| `picadeiro` | evento | 1,3% |
| `reencontro_paixao` | evento | 1,3% |
| `a_medida_da_agua` | evento | 1,3% |
| `a_capa_da_revista` | evento | 1,3% |
| `dizimo` | evento | 1,3% |
| `o_dia_do_aumento_rendeu` | evento | 1,3% |
| `a_medida_da_sirene` | evento | 1,3% |
| `sucessao_coroa` | evento | 1,2% |
| `o_diploma_de_um_lado_so` | evento | 1,2% |
| `conselho_de_fachada` | evento | 1,2% |
| `setor_afundou` | evento | 1,2% |
| `o_colega_que_ouviu` | evento | 1,2% |
| `proposta_de_compra` | evento | 1,2% |
| `internato_real` | evento | 1,2% |
| `desfile_de_sete_de_setembro` | evento | 1,2% |
| `passear_pet` | acao | 1,2% |
| `beber_e_dirigir` | jogada | 1,2% |
| `governo_que_voce_elegeu_bloco_do_trabalho` | evento | 1,2% |
| `domingo_sem_visita` | evento | 1,2% |
| `o_cafe_da_praca` | npc | 1,2% |
| `festa_de_15` | evento | 1,2% |
| `pedir_as_contas_no_impulso` | jogada | 1,2% |
| `a_fila_do_carro_pipa` | evento | 1,2% |
| `o_diploma_de_engenharia` | evento | 1,2% |
| `seis_meses_sem_cracha` | evento | 1,2% |
| `turne_nacional` | evento | 1,2% |
| `remorso_aperta` | evento | 1,2% |
| `festival_lotado` | evento | 1,2% |
| `assalto_no_onibus` | evento | 1,1% |
| `a_casa_com_um_salario` | npc | 1,1% |
| `cavalo_campeao` | evento | 1,1% |
| `sucessao_regime` | evento | 1,1% |
| `o_dado_que_sobrou` | evento | 1,1% |
| `concurso_em_brasilia` | evento | 1,1% |
| `a_licitacao` | evento | 1,1% |
| `infancia_no_palacio` | evento | 1,1% |
| `cade_investiga` | evento | 1,1% |
| `o_barco_de_papel` | evento | 1,1% |
| `mao_no_caixa` | jogada | 1,1% |
| `a_sirene_das_sete` | evento | 1,1% |
| `a_redacao_de_seis_linhas` | evento | 1,1% |
| `circo_vai_embora` | evento | 1,1% |
| `a_historia_no_almoco` | evento | 1,1% |
| `decreto_da_economia` | evento | 1,1% |
| `a_neblina_e_o_aniversario` | evento | 1,1% |
| `cliente_duvidoso` | evento | 1,1% |
| `emprego_engenharia` | evento | 1,1% |
| `voltar_ao_lugar` | evento | 1,1% |
| `a_auditoria_do_caixa` | evento | 1,1% |
| `clientes_sumiram` | evento | 1,1% |
| `equipe_para_desmontar` | jogada | 1,1% |
| `etiqueta_real` | evento | 1,1% |
| `a_contabilidade_nao_veio` | evento | 1,1% |
| `carta_para_a_pessoa_errada` | jogada | 1,1% |
| `quem_guardou_a_carta` | evento | 1,1% |
| `set_de_gravacao` | evento | 1,1% |
| `final_da_copa` | evento | 1,1% |
| `festa_sem_pais` | evento | 1,0% |
| `o_dinheiro_da_professora` | evento | 1,0% |
| `duas_paradas_no_mesmo_dia` | evento | 1,0% |
| `perdeu_emprego_na_crise` | npc | 1,0% |
| `cursinho_paga_bem` | evento | 1,0% |
| `escrever_memorias` | evento | 1,0% |
| `obra_atrasada` | evento | 1,0% |
| `cobranca_da_magoa` | npc | 1,0% |
| `oitocentas_cadeiras` | evento | 1,0% |
| `olimpiada_do_instituto` | evento | 1,0% |
| `a_foto_da_festa` | evento | 1,0% |
| `o_povo_da_rua_3` | evento | 1,0% |
| `a_fonte_no_estacionamento` | evento | 1,0% |
| `apuracao_do_carnaval` | evento | 1,0% |
| `concorrente_nova` | evento | 1,0% |
| `demiurgo_papel_sabe` | evento | 1,0% |
| `mesa_cheia` | evento | 1,0% |
| `o_juri_de_mentira` | evento | 1,0% |
| `jubilamento` | evento | 1,0% |
| `demiurgo_quarto_sabe` | evento | 1,0% |
| `a_plateia_de_onze` | evento | 1,0% |
| `seguranca_particular` | evento | 1,0% |
| `intercambio_pago` | evento | 1,0% |
| `o_diploma_de_contas` | evento | 1,0% |
| `o_conselho_da_rua` | evento | 1,0% |
| `estrutura_parada` | evento | 1,0% |
| `o_recall` | evento | 1,0% |
| `tocar_o_negocio` | acao | 1,0% |
| `time_a_venda` | evento | 1,0% |
| `o_menino_e_o_pacote_de_fralda` | evento | 1,0% |
| `cliente_perdeu_tudo` | evento | 1,0% |
| `ceia_de_natal` | evento | 0,9% |
| `confessar_o_radio` | acao | 0,9% |
| `plano_de_saude_subiu` | evento | 0,9% |
| `gorjeta_boa` | evento | 0,9% |
| `pix_para_a_cidade` | jogada | 0,9% |
| `tentacao_no_trabalho` | evento | 0,9% |
| `a_visita_de_quinze_dias` | npc | 0,9% |
| `o_relogio_que_anda_devagar` | evento | 0,9% |
| `tudo_pela_sua_mesa` | evento | 0,9% |
| `deploy_de_sexta` | evento | 0,9% |
| `carro_de_luxo_na_rua` | evento | 0,9% |
| `rebaixamento` | evento | 0,9% |
| `o_que_pensa_de_voce` | npc | 0,9% |
| `emprego_direito` | evento | 0,9% |
| `cliente_preso` | evento | 0,9% |
| `nao_acredita_mais` | npc | 0,9% |
| `o_botao_na_samambaia` | evento | 0,9% |
| `uma_terca_sem_nada` | evento | 0,9% |
| `a_dor_em_outra_lingua` | evento | 0,9% |
| `o_sal_do_patrao` | evento | 0,9% |
| `a_franja` | evento | 0,9% |
| `a_peca_que_vem_de_navio` | evento | 0,9% |
| `royalties_secaram` | evento | 0,9% |
| `compativel_para_medula` | evento | 0,9% |
| `noite_de_corridas` | evento | 0,9% |
| `o_envelope_no_lixo` | evento | 0,9% |
| `a_maior_empresa_na_cidade` | evento | 0,9% |
| `ano_no_prejuizo` | evento | 0,9% |
| `criptomoeda` | evento | 0,9% |
| `dois_cartazes` | evento | 0,9% |
| `voce_e_de_onde` | evento | 0,9% |
| `filho_quer_carro` | evento | 0,9% |
| `a_rua_do_envelope` | evento | 0,9% |
| `a_ordem_errada` | evento | 0,9% |
| `assumir_a_fazenda` | evento | 0,9% |
| `la_fora_comprando` | evento | 0,9% |
| `investimento_furado` | evento | 0,9% |
| `o_vizinho_que_so_acenava` | evento | 0,9% |
| `a_noite_do_volante_volta` | evento | 0,9% |
| `caixa_sobrando` | evento | 0,9% |
| `proposta_em_dolar` | evento | 0,9% |
| `a_planilha_do_chefe` | evento | 0,9% |
| `o_nome_no_relatorio` | evento | 0,9% |
| `a_matricula_e_o_turno` | evento | 0,9% |
| `pais_envelhece` | evento | 0,9% |
| `o_exame_vem_a_tona` | evento | 0,9% |
| `o_nome_trocado` | evento | 0,9% |
| `a_escova_a_mais` | evento | 0,9% |
| `emprestimo_ao_irmao` | evento | 0,9% |
| `vizinho_barulhento` | evento | 0,9% |
| `lesao_grave` | evento | 0,9% |
| `safra_ou_geada` | evento | 0,9% |
| `ainda_mora_com_pais` | evento | 0,8% |
| `tosse_cronica` | evento | 0,8% |
| `giz_do_proprio_bolso` | evento | 0,8% |
| `gerente_do_banco` | evento | 0,8% |
| `mais_uma_mudanca` | evento | 0,8% |
| `apartamento_de_presente` | evento | 0,8% |
| `a_cadeira_com_o_seu_nome` | evento | 0,8% |
| `a_mao_da_madrugada` | evento | 0,8% |
| `casa_na_praia` | evento | 0,8% |
| `expandir_na_alta` | evento | 0,8% |
| `escola_militar` | evento | 0,8% |
| `nega_ajuda` | npc | 0,8% |
| `a_carta_da_familia` | evento | 0,8% |
| `o_ponto_da_feira` | evento | 0,8% |
| `a_mesa_nove` | evento | 0,8% |
| `consorcio` | evento | 0,8% |
| `mudar_para_a_praia` | evento | 0,8% |
| `cobranca_do_casamento` | npc | 0,8% |
| `a_auditoria_da_planilha` | evento | 0,8% |
| `a_dose_na_letra_do_medico` | evento | 0,8% |
| `juros_baixos_euforia` | evento | 0,8% |
| `bloco_de_carnaval` | evento | 0,8% |
| `praticamente_da_familia` | evento | 0,8% |
| `o_quarto_andar_sem_elevador` | evento | 0,8% |
| `alavancagem` | evento | 0,8% |
| `o_convite_do_clube` | evento | 0,8% |
| `o_primeiro_da_familia` | evento | 0,8% |
| `domingo_de_folga` | evento | 0,8% |
| `quem_cuida_do_par` | evento | 0,8% |
| `proposta_pelo_negocio` | evento | 0,8% |
| `trator_aos_dez` | evento | 0,8% |
| `dolar_barato` | evento | 0,8% |
| `o_conselho_te_chama` | evento | 0,8% |
| `a_volta_do_seu_zito` | evento | 0,8% |
| `o_botao_de_parada` | evento | 0,8% |
| `retiro_da_igreja` | evento | 0,8% |
| `ninguem_conhece` | evento | 0,8% |
| `fim_carreira` | evento | 0,8% |
| `ex_namora_amigo` | evento | 0,8% |
| `moto_na_chuva` | evento | 0,8% |
| `volta_terra` | evento | 0,7% |
| `irmao_separou` | npc | 0,7% |
| `chefe_hora_extra` | npc | 0,7% |
| `primeiro_cupom` | evento | 0,7% |
| `o_sapato_que_apertava` | evento | 0,7% |
| `convite_do_luxo` | evento | 0,7% |
| `a_louca_de_tres_dias` | evento | 0,7% |
| `a_ladeira_das_dez` | evento | 0,7% |
| `tem_medico_a_bordo` | evento | 0,7% |
| `a_foto_retocada` | evento | 0,7% |
| `o_ultimo_da_turma` | evento | 0,7% |
| `o_cachorro_que_nao_late` | evento | 0,7% |
| `pensar_em_adotar` | evento | 0,7% |
| `filho_saude_fragil` | npc | 0,7% |
| `a_esquina_de_novo` | evento | 0,7% |
| `cento_e_vinte_dias` | evento | 0,7% |
| `a_parede_que_ninguem_vai_ver` | evento | 0,7% |
| `safra_da_fazenda` | evento | 0,7% |
| `choque_de_culturas` | evento | 0,7% |
| `o_mais_rico_quer_a_sua_empresa` | evento | 0,7% |
| `golpe_pix` | evento | 0,7% |
| `a_conta_ja_paga` | evento | 0,7% |
| `a_causa_da_empregada` | evento | 0,7% |
| `o_museu_do_que_era_novo` | evento | 0,7% |
| `natal_com_politica` | evento | 0,7% |
| `viagem_dos_sonhos` | evento | 0,7% |
| `assinatura_real` | evento | 0,7% |
| `concorrente_quebrou` | evento | 0,7% |
| `leilao_da_obra` | evento | 0,7% |
| `a_diferenca` | evento | 0,7% |
| `o_seu_sonho_nas_maos` | evento | 0,7% |
| `o_grafico_que_o_diretor_queria` | evento | 0,7% |
| `a_ideia_na_ata` | evento | 0,7% |
| `carteira_da_diarista` | evento | 0,7% |
| `promessa_da_mae` | evento | 0,7% |
| `dez_anos_de_empresa` | evento | 0,7% |
| `ocorrencia_perigosa` | evento | 0,7% |
| `ponto_comercial` | evento | 0,7% |
| `vida_depois_da_condenacao` | evento | 0,7% |
| `regra_sob_medida` | evento | 0,7% |
| `mae_quer_voltar_a_trabalhar` | evento | 0,7% |
| `quem_ficou_ate_mais_tarde` | evento | 0,7% |
| `comecar_terapia` | evento | 0,7% |
| `pobreza_na_porta` | evento | 0,7% |
| `chefe_amigo` | evento | 0,7% |
| `vereador` | evento | 0,7% |
| `filho_missao` | npc | 0,7% |
| `o_ano_a_mais` | evento | 0,7% |
| `treinar_no_clube` | acao | 0,7% |
| `a_gambiarra_da_creche` | evento | 0,7% |
| `a_peca_que_estava_boa` | evento | 0,7% |
| `estudar_com_crianca_no_colo` | evento | 0,7% |
| `a_metade_da_historia` | evento | 0,7% |
| `o_bone_denunciou` | evento | 0,7% |
| `a_cadeira_vazia_na_calcada` | evento | 0,7% |
| `preco_do_pao` | evento | 0,7% |
| `cargo_no_gabinete` | evento | 0,7% |
| `viagem_la_para_fora` | evento | 0,7% |
| `queda_do_trono` | evento | 0,7% |
| `queda` | evento | 0,7% |
| `sorte_grande_estrela` | evento | 0,7% |
| `trazer_para_perto` | evento | 0,7% |
| `o_gato_no_telhado` | evento | 0,7% |
| `emprego_negocios` | evento | 0,7% |
| `sovina_ou_sabio` | evento | 0,7% |
| `cupula_la_fora` | evento | 0,7% |
| `contas_do_milhao` | evento | 0,7% |
| `bancar_presidente` | jogada | 0,7% |
| `mordomias_reais` | evento | 0,7% |
| `nao_para_quieto` | evento | 0,7% |
| `quinze_de_quinze` | evento | 0,7% |
| `a_gaveta_dos_talvez` | evento | 0,7% |
| `o_pe_de_cada_cor` | evento | 0,7% |
| `corte_de_salario` | evento | 0,7% |
| `sequestro_frustrado` | evento | 0,7% |
| `solucao_inesperada` | evento | 0,7% |
| `trabalhar_para_que` | evento | 0,7% |
| `quem_achou_o_tesouro` | evento | 0,6% |
| `quarenta_e_nove` | evento | 0,6% |
| `rua_em_obra` | evento | 0,6% |
| `a_empresa_de_mentira` | evento | 0,6% |
| `quem_sabe_abrir` | evento | 0,6% |
| `alugueis_dos_fundos` | evento | 0,6% |
| `doar_em_vida` | evento | 0,6% |
| `paparazzi_real` | evento | 0,6% |
| `demiurgo_chaves_doente` | evento | 0,6% |
| `amor_proposta_fora` | npc | 0,6% |
| `o_pacote_de_leite` | evento | 0,6% |
| `a_carga_de_flores` | evento | 0,6% |
| `a_fama_que_chega_antes` | evento | 0,6% |
| `fazenda_a_venda` | evento | 0,6% |
| `lista_dos_mais_ricos` | evento | 0,6% |
| `doar_sangue` | evento | 0,6% |
| `pane_no_voo` | evento | 0,6% |
| `embaixador_pede` | evento | 0,6% |
| `confessar_o_exame` | acao | 0,6% |
| `a_remessa` | npc | 0,6% |
| `o_ultimo_que_vinha` | evento | 0,6% |
| `apartamento_na_planta` | evento | 0,6% |
| `estatua_derrubada` | evento | 0,6% |
| `reencontro_da_turma` | evento | 0,6% |
| `grade_na_janela` | evento | 0,6% |
| `guerra_na_escola` | evento | 0,6% |
| `a_pasta_dos_filhos` | evento | 0,6% |
| `o_telefone_de_madrugada` | npc | 0,6% |
| `a_casa_do_portao_azul` | evento | 0,6% |
| `seca_no_sertao` | evento | 0,6% |
| `imovel_valorizou` | evento | 0,6% |
| `a_empresa_sem_voce` | evento | 0,6% |
| `o_quarto_dos_fundos` | evento | 0,6% |
| `intercambio` | evento | 0,6% |
| `data_da_partida` | evento | 0,6% |
| `vontade_casa_propria` | npc | 0,6% |
| `reclama_que_voce_sumiu` | npc | 0,6% |
| `o_radio_da_cozinha` | evento | 0,6% |
| `visita_na_sua_cidade` | evento | 0,6% |
| `luto_do_filho` | evento | 0,6% |
| `a_vaquinha_do_buraco` | evento | 0,6% |
| `a_curva_da_estrada` | evento | 0,6% |
| `o_aprendiz_voltou` | evento | 0,6% |
| `atendimento_robo` | evento | 0,6% |
| `layoff_por_email` | evento | 0,6% |
| `a_sala_das_cartas` | evento | 0,6% |
| `pescaria_no_pantanal` | evento | 0,6% |
| `copa_do_mundo` | evento | 0,6% |
| `cancelado` | evento | 0,6% |
| `a_parcela_do_banco` | evento | 0,6% |
| `reuniao_de_condominio` | evento | 0,6% |
| `demiurgo_visita_doente` | evento | 0,6% |
| `plano_de_negocios` | evento | 0,6% |
| `concurso_lotado` | evento | 0,6% |
| `moeda_digital` | evento | 0,6% |
| `bolsa_subiu_sem_voce` | evento | 0,6% |
| `o_primeiro_bilhao` | evento | 0,6% |
| `colesterol_alto` | evento | 0,6% |
| `vaga_sobrando` | evento | 0,6% |
| `pede_emprestado_a_voce` | npc | 0,6% |
| `a_fita_na_porta` | evento | 0,6% |
| `o_cracha_guardado` | evento | 0,6% |
| `briga_por_heranca` | evento | 0,6% |
| `a_reuniao_que_ninguem_foi` | evento | 0,6% |
| `a_chave_do_vizinho` | evento | 0,6% |
| `a_ultima_teimosia` | evento | 0,6% |
| `rodada_grande` | evento | 0,6% |
| `general_ambicioso` | evento | 0,6% |
| `demiurgo_palavra_casa` | evento | 0,6% |
| `ex_reencontro` | evento | 0,6% |
| `pisa_em_ovos` | npc | 0,6% |
| `o_caderno_de_fiado` | evento | 0,6% |
| `a_trinca_da_viga` | evento | 0,6% |
| `carta_branca` | evento | 0,6% |
| `o_ministro_liga` | evento | 0,6% |
| `celular_dos_pais` | npc | 0,6% |
| `acordo_abriu_mercado` | evento | 0,6% |
| `bolsa_la_fora` | evento | 0,6% |
| `a_carteira_do_fundo` | evento | 0,6% |
| `operacao_no_gabinete` | evento | 0,6% |
| `promocao_em_outra_cidade` | evento | 0,6% |
| `a_primeira_frase` | evento | 0,5% |
| `a_ultima_chuva` | evento | 0,5% |
| `o_turno_sem_ravi` | evento | 0,5% |
| `o_que_eu_ainda_nao_fiz` | evento | 0,5% |
| `a_caminhada_ate_a_vaga` | evento | 0,5% |
| `cripto_fomo` | evento | 0,5% |
| `a_seguranca_da_lista` | evento | 0,5% |
| `golpe_do_falso_neto` | evento | 0,5% |
| `protesto_na_praca` | evento | 0,5% |
| `inquilino_sumiu` | evento | 0,5% |
| `vontade_ver_o_neto` | npc | 0,5% |
| `a_torneira_da_ultima_casa` | evento | 0,5% |
| `as_duas_conducoes` | evento | 0,5% |
| `o_ponto_com_rampa` | evento | 0,5% |
| `a_cadeira_da_quinta` | evento | 0,5% |
| `a_passagem_no_calendario` | evento | 0,5% |
| `a_chave_do_carro` | evento | 0,5% |
| `grupo_na_capa` | evento | 0,5% |
| `multa_e_batida` | evento | 0,5% |
| `contaram_do_radio` | evento | 0,5% |
| `viaduto_pela_metade` | evento | 0,5% |
| `reencontro_amigo_brigado` | evento | 0,5% |
| `a_cor_do_banco` | evento | 0,5% |
| `a_menina_da_casa` | evento | 0,5% |
| `o_reencontro_da_turma` | evento | 0,5% |
| `fundacao` | jogada | 0,5% |
| `pressao_alta` | evento | 0,5% |
| `amigo_em_apuros` | npc | 0,5% |
| `colega_de_licenca` | evento | 0,5% |
| `contaram_do_boletim` | evento | 0,5% |
| `o_banco_da_praca` | evento | 0,5% |
| `como_eu_quero_o_fim` | evento | 0,5% |
| `franquia` | evento | 0,5% |
| `convite_para_palestrar` | evento | 0,5% |
| `compra_por_impulso` | evento | 0,5% |
| `bateu_o_carro` | evento | 0,5% |
| `baile_da_terceira_idade` | evento | 0,5% |
| `crise_internacional` | evento | 0,5% |
| `renegociar_divida` | evento | 0,5% |
| `irmaos_brigam` | evento | 0,5% |
| `amor_vai_embora` | npc | 0,5% |
| `dezoito_assinaturas` | evento | 0,5% |
| `a_padaria_apagada` | evento | 0,5% |
| `quem_aprendeu_ensina` | evento | 0,5% |
| `contaram_da_festa` | evento | 0,5% |
| `cheiro_da_fabrica` | evento | 0,5% |
| `o_seu_sotaque` | evento | 0,5% |
| `o_diploma_de_professor` | evento | 0,5% |
| `mudar_de_teto_de_novo` | evento | 0,5% |
| `a_medida_das_visitas` | evento | 0,5% |
| `largar_tudo` | evento | 0,5% |
| `geada_no_sul` | evento | 0,5% |
| `eleicao_de_fachada` | evento | 0,5% |
| `conselho_dos_generais` | evento | 0,5% |
| `pedem_sua_opiniao` | evento | 0,5% |
| `maratona` | evento | 0,5% |
| `calote_no_noticiario` | evento | 0,5% |
| `o_resultado_que_nao_se_repete` | evento | 0,5% |
| `a_data_na_porta` | evento | 0,5% |
| `o_pacote_pequeno` | evento | 0,5% |
| `vaquinha_do_vizinho` | evento | 0,5% |
| `salario_em_dolar` | evento | 0,5% |
| `a_tarde_que_sobrou` | evento | 0,5% |
| `comprar_de_quem` | evento | 0,5% |
| `festa_surpresa` | evento | 0,5% |
| `oportunidade_de_negocio` | evento | 0,5% |
| `o_cartaz_da_vacina` | evento | 0,5% |
| `o_artigo_da_orientanda` | evento | 0,5% |
| `o_neto_do_telefone` | evento | 0,5% |
| `cidadania_italiana` | evento | 0,5% |
| `dolar_disparou` | evento | 0,5% |
| `faculdade_depois_dos_60` | npc | 0,5% |
| `guerra_de_precos` | evento | 0,5% |
| `inquilino_dos_sonhos` | evento | 0,5% |
| `idh_muito_alto` | evento | 0,5% |
| `nome_sujo` | evento | 0,5% |
| `primeiro_investimento` | evento | 0,5% |
| `promocao` | evento | 0,5% |
| `voce_mudou` | npc | 0,5% |
| `duas_empresas_numa_so` | evento | 0,5% |
| `quatro_postes_acesos` | evento | 0,5% |
| `o_mais_rico_na_tv` | evento | 0,5% |
| `ressaca_do_mar` | evento | 0,5% |
| `crise_la_fora` | evento | 0,5% |
| `demiurgo_gravador_doente` | evento | 0,5% |
| `hobby_horta` | evento | 0,5% |
| `racionamento` | evento | 0,5% |
| `a_ultima_pagina` | evento | 0,5% |
| `a_piada_que_voce_entendeu` | evento | 0,5% |
| `os_brasileiros_de_la` | evento | 0,5% |
| `a_ceia_as_seis` | evento | 0,5% |
| `repartir_em_vida` | evento | 0,5% |
| `black_friday` | evento | 0,5% |
| `a_lista_da_revista` | evento | 0,5% |
| `pelada_de_quinta` | evento | 0,5% |
| `assembleia_do_predio` | evento | 0,5% |
| `assalto_na_rua` | evento | 0,5% |
| `cirurgia_de_catarata` | evento | 0,5% |
| `a_engenheira_saiu` | evento | 0,5% |
| `a_impressora_ligada` | evento | 0,5% |
| `paparazzi` | evento | 0,5% |
| `divida_publica_assusta` | evento | 0,5% |
| `convite_do_partido` | evento | 0,5% |
| `demiurgo_papel_casa` | evento | 0,5% |
| `demiurgo_barraca_casa` | evento | 0,5% |
| `demiurgo_chaves_casa` | evento | 0,5% |
| `romance_no_trabalho` | evento | 0,5% |
| `academia_de_janeiro` | evento | 0,5% |
| `a_foto_da_fila` | evento | 0,5% |
| `envelhecer_em_que_lingua` | evento | 0,5% |
| `o_casaco_no_armario` | evento | 0,5% |
| `o_caminhao_pintado` | evento | 0,5% |
| `convite_para_candidatura` | evento | 0,5% |
| `cara_de_comercial` | evento | 0,5% |
| `frete_sumiu` | evento | 0,5% |
| `festival_do_boi` | evento | 0,5% |
| `namorar_depois_dos_60` | evento | 0,5% |
| `imposto_baixo_sobrou` | evento | 0,5% |
| `demiurgo_quarto_doente` | evento | 0,5% |
| `titulo_eleitor` | evento | 0,4% |
| `bet` | evento | 0,4% |
| `amor_gastador` | npc | 0,4% |
| `chefe_injusto` | evento | 0,4% |
| `confessar_o_boletim` | acao | 0,4% |
| `o_diploma_de_artes` | evento | 0,4% |
| `a_quinta_sem_cafe` | evento | 0,4% |
| `a_despensa_cheia` | evento | 0,4% |
| `apresentacao_para_a_diretoria` | evento | 0,4% |
| `a_medida_das_arvores` | evento | 0,4% |
| `a_caixa_dos_nao` | evento | 0,4% |
| `ex_nas_redes` | evento | 0,4% |
| `o_lote_borrado` | evento | 0,4% |
| `oito_segundos` | evento | 0,4% |
| `o_convite_da_roda` | evento | 0,4% |
| `cursinho_comunitario` | evento | 0,4% |
| `o_convite_de_la` | evento | 0,4% |
| `retorno_carta` | evento | 0,4% |
| `imovel_na_baixa` | evento | 0,4% |
| `acusado_de_nepotismo` | evento | 0,4% |
| `o_dia_de_abrir_o_envelope` | evento | 0,4% |
| `hidroginastica` | evento | 0,4% |
| `amigo_pede_de_novo` | npc | 0,4% |
| `o_dia_igual_ao_outro` | evento | 0,4% |
| `este_e_o_ano` | evento | 0,4% |
| `pais_na_crise` | npc | 0,4% |
| `robos_na_fabrica` | evento | 0,4% |
| `acoes_da_startup` | evento | 0,4% |
| `filho_quer_capital` | npc | 0,4% |
| `chefe_novo` | evento | 0,4% |
| `aposentadoria_ativa` | evento | 0,4% |
| `netos_nas_ferias` | evento | 0,4% |
| `escandalo_do_lobby` | evento | 0,4% |
| `os_papeis` | evento | 0,4% |
| `o_vestido_de_madrinha` | evento | 0,4% |
| `a_bateria_do_hospital` | evento | 0,4% |
| `a_gaveta_de_baixo` | evento | 0,4% |
| `proposta_na_expansao` | evento | 0,4% |
| `pousada_na_praia` | evento | 0,4% |
| `bolao_do_trabalho` | evento | 0,4% |
| `feirao_limpa_nome` | evento | 0,4% |
| `desigualdade_no_jornal` | evento | 0,4% |
| `blitz_toda_noite` | evento | 0,4% |
| `pais_envelhecem` | npc | 0,4% |
| `filho_distante` | npc | 0,4% |
| `a_auditoria` | evento | 0,4% |
| `a_receita_de_sete_linhas` | evento | 0,4% |
| `aluguel_com_nome_sujo` | evento | 0,4% |
| `juros_compostos` | evento | 0,4% |
| `a_primeira_cadeira_vazia` | evento | 0,4% |
| `o_lado_errado_da_rua` | evento | 0,4% |
| `o_sorriso_do_casamento` | evento | 0,4% |
| `chaves_do_apartamento` | evento | 0,4% |
| `contrato_publicitario` | evento | 0,4% |
| `desemprego_em_alta` | evento | 0,4% |
| `crise_40` | evento | 0,4% |
| `a_folha_rosa` | evento | 0,4% |
| `nem_daqui_nem_de_la` | evento | 0,4% |
| `o_senhor_da_senha` | evento | 0,4% |
| `o_tombo_e_a_casa` | evento | 0,4% |
| `crise_de_ansiedade` | evento | 0,4% |
| `a_avenida_com_o_seu_nome` | evento | 0,4% |
| `escola_integral` | evento | 0,4% |
| `a_baba_foi_embora` | evento | 0,4% |
| `carro` | evento | 0,4% |
| `investimento_rotina` | evento | 0,4% |
| `irmao_aposentou` | evento | 0,4% |
| `a_banca_de_bolos` | npc | 0,4% |
| `colega_happy_hour` | npc | 0,4% |
| `o_livro_de_chamada` | evento | 0,4% |
| `sair_de_casa_cedo` | evento | 0,4% |
| `o_numero_novo_na_conta` | evento | 0,4% |
| `o_guarana_a_preco_de_joia` | evento | 0,4% |
| `o_telefone_dobrado` | evento | 0,4% |
| `aposentadoria_nao_da` | npc | 0,4% |
| `festa_de_sao_joao` | evento | 0,4% |
| `fila_do_posto` | evento | 0,4% |
| `demiurgo_visita_plano` | evento | 0,4% |
| `vicio_aposta` | evento | 0,4% |
| `amor_quadro_de_tarefas` | npc | 0,4% |
| `ex_saudade_de_quem_foi` | evento | 0,4% |
| `apartamento_decorado` | evento | 0,4% |
| `herdeiro_gastao` | evento | 0,4% |
| `voltar_para_a_escola` | jogada | 0,4% |
| `o_prato_no_lixo` | evento | 0,4% |
| `bonus_do_banco` | evento | 0,4% |
| `juros_altos` | evento | 0,4% |
| `noite_da_apuracao` | evento | 0,4% |
| `naturalizacao` | evento | 0,4% |
| `o_preco_remarcado` | evento | 0,4% |
| `aluno_impossivel` | evento | 0,4% |
| `demiurgo_papel_plano` | evento | 0,4% |
| `demiurgo_palavra_plano` | evento | 0,4% |
| `casamento_dos_outros` | evento | 0,4% |
| `contaram_do_caso` | evento | 0,4% |
| `doenca_de_quem_ama` | evento | 0,4% |
| `as_ferias_no_brasil` | evento | 0,4% |
| `ex_aluno` | evento | 0,4% |
| `a_noite_que_voce_deve` | evento | 0,4% |
| `os_votos_que_faltam` | evento | 0,4% |
| `desfile_das_campeas` | evento | 0,4% |
| `imposto_do_ano` | evento | 0,4% |
| `amor_igreja` | npc | 0,4% |
| `irmao_mora_longe` | evento | 0,4% |
| `sorte_grande_presidencia` | evento | 0,4% |
| `o_caderno_lido` | evento | 0,4% |
| `a_cuia_que_nao_voltou` | evento | 0,4% |
| `o_ultimo_da_linha` | evento | 0,4% |
| `o_leito_do_corredor` | evento | 0,4% |
| `noite_de_stand_up` | evento | 0,4% |
| `carona_de_madrugada` | npc | 0,4% |
| `pai_namorando_de_novo` | npc | 0,4% |
| `segredo_de_familia` | npc | 0,4% |
| `greve_dos_onibus` | evento | 0,4% |
| `juros_altos_rendendo` | evento | 0,4% |
| `a_caixa_de_formas` | evento | 0,3% |
| `a_caixa_que_nunca_abre` | evento | 0,3% |
| `o_troco_da_lata` | evento | 0,3% |
| `a_foto_da_neve` | evento | 0,3% |
| `o_diploma_na_parede` | evento | 0,3% |
| `vaga_na_capital` | evento | 0,3% |
| `clientes_em_panico` | evento | 0,3% |
| `irmao_doente` | evento | 0,3% |
| `filho_nao_veio` | npc | 0,3% |
| `a_bateria_disputada` | evento | 0,3% |
| `holding_da_familia` | evento | 0,3% |
| `acampamento_na_porta` | evento | 0,3% |
| `o_logo_no_aeroporto` | evento | 0,3% |
| `pib_recorde` | evento | 0,3% |
| `amor_saude_fragil` | npc | 0,3% |
| `o_preco_do_imperio` | evento | 0,3% |
| `companhia_para_a_praca` | evento | 0,3% |
| `a_moradora_e_o_robo` | evento | 0,3% |
| `o_numero_que_faltou` | evento | 0,3% |
| `a_vaga_que_volta` | evento | 0,3% |
| `comprar_o_trabalho` | jogada | 0,3% |
| `bater_o_pe_com_o_chefe` | evento | 0,3% |
| `filho_apresenta_namoro` | npc | 0,3% |
| `o_partido_bate_na_porta` | evento | 0,3% |
| `queda_do_cargo` | evento | 0,3% |
| `colega_cobre_voce` | npc | 0,3% |
| `escolheu_bem` | npc | 0,3% |
| `quatro_consertos` | evento | 0,3% |
| `a_meia_furada` | evento | 0,3% |
| `o_diploma_de_tecnologia` | evento | 0,3% |
| `inflacao_no_mercado` | evento | 0,3% |
| `a_tregua_do_rival` | npc | 0,3% |
| `passou_mal_de_novo` | npc | 0,3% |
| `parcela_da_tv` | npc | 0,3% |
| `o_trabalho_tinha_gemeo` | evento | 0,3% |
| `obra_parada` | evento | 0,3% |
| `amigo_ficou_rico` | npc | 0,3% |
| `saudade_de_la` | evento | 0,3% |
| `demiurgo_oficio_plano` | evento | 0,3% |
| `burnout` | evento | 0,3% |
| `a_vaga_que_ja_foi` | evento | 0,3% |
| `a_maquina_parou` | evento | 0,3% |
| `a_sola_que_abriu` | evento | 0,3% |
| `o_juramento` | evento | 0,3% |
| `startup_dos_ex_funcionarios` | evento | 0,3% |
| `festa_surpresa_para` | npc | 0,3% |
| `guerra_comercial` | evento | 0,3% |
| `demiurgo_papel_sem_trabalho` | evento | 0,3% |
| `demiurgo_barraca_plano` | evento | 0,3% |
| `pede_ajuda` | npc | 0,3% |
| `filho_primeiro_salario` | npc | 0,3% |
| `cobra_voce` | npc | 0,3% |
| `quartel_sem_verba` | evento | 0,3% |
| `a_aposta_escondida` | evento | 0,3% |
| `o_irmao_viu` | npc | 0,3% |
| `a_ligacao_de_quarenta_minutos` | evento | 0,3% |
| `o_cachorro_do_morador_de_rua` | evento | 0,3% |
| `fiador` | npc | 0,3% |
| `aposentado_quer_ajudar_na_empresa` | npc | 0,3% |
| `casamento_real` | evento | 0,3% |
| `casa_propria` | evento | 0,3% |
| `ex_casou` | npc | 0,3% |
| `so_aparece_por_dinheiro` | npc | 0,3% |
| `sem_lista_de_presenca` | evento | 0,3% |
| `a_propina_da_escola` | evento | 0,3% |
| `transito_de_sp` | evento | 0,3% |
| `a_chave_de_volta` | evento | 0,3% |
| `cidadania_do_bisavo` | evento | 0,3% |
| `favor_do_presidente` | evento | 0,3% |
| `obra_do_predio` | evento | 0,3% |
| `fa_obcecado` | evento | 0,3% |
| `padrinho_casamento` | npc | 0,3% |
| `filho_pede_ajuda` | npc | 0,3% |
| `rua_contra_a_taxa_da_coroa` | evento | 0,3% |
| `o_dia_do_sonho_imperio` | evento | 0,3% |
| `a_promessa_cobrada` | evento | 0,3% |
| `a_caixa_de_sapato` | evento | 0,3% |
| `heranca_do_tio` | evento | 0,3% |
| `teste_por_indicacao` | evento | 0,3% |
| `fronteira_fechada` | evento | 0,3% |
| `o_dono_quebrado_pede_emprego` | npc | 0,3% |
| `voltar_estudar` | evento | 0,3% |
| `fim_do_amor` | npc | 0,3% |
| `o_caso_vem_a_tona` | evento | 0,3% |
| `esperou_por_voce` | npc | 0,3% |
| `depois_da_assembleia` | evento | 0,3% |
| `o_diploma_de_saude` | evento | 0,3% |
| `o_ministro_que_nao_foi` | evento | 0,3% |
| `carregar_a_geladeira` | evento | 0,3% |
| `o_folheto_da_escola_tecnica` | evento | 0,3% |
| `oferta_pela_subsidiaria` | evento | 0,3% |
| `o_mural_do_boton` | evento | 0,3% |
| `conta_na_suica` | evento | 0,3% |
| `dolar_virou_salario` | evento | 0,3% |
| `demiurgo_oficio_sem_trabalho` | evento | 0,3% |
| `colega_rouba_ideia` | npc | 0,2% |
| `a_primeira_escuta` | evento | 0,2% |
| `a_conta_da_coroa` | evento | 0,2% |
| `seis_minutos_antes` | evento | 0,2% |
| `a_primeira_turma` | evento | 0,2% |
| `negocio_em_crise` | evento | 0,2% |
| `a_fila_que_andou` | evento | 0,2% |
| `fila_do_emprego` | evento | 0,2% |
| `cozinha_da_fundacao` | evento | 0,2% |
| `herdeiros_de_olho` | evento | 0,2% |
| `filho_quer_trabalhar_na_empresa` | npc | 0,2% |
| `familia_descobre_o_testamento` | evento | 0,2% |
| `demiurgo_barraca_sem_trabalho` | evento | 0,2% |
| `demiurgo_visita_sem_trabalho` | evento | 0,2% |
| `reconciliacao` | npc | 0,2% |
| `amor_planilha` | npc | 0,2% |
| `a_roupa_sem_a_foto` | evento | 0,2% |
| `uma_assinatura_curta` | evento | 0,2% |
| `chantagem_do_caso` | npc | 0,2% |
| `estagio_do_pai` | evento | 0,2% |
| `bolsa_derreteu` | evento | 0,2% |
| `shopping_lotado` | evento | 0,2% |
| `o_processo_da_marca` | npc | 0,2% |
| `demiurgo_quarto_sem_trabalho` | evento | 0,2% |
| `filho_planilha_da_velhice` | npc | 0,2% |
| `ex_liga_de_madrugada` | npc | 0,2% |
| `a_conversa_que_faltava` | npc | 0,2% |
| `o_chiado_no_telescopio` | evento | 0,2% |
| `quem_cuida_de_quem_cuida` | evento | 0,2% |
| `a_fila_dos_brinquedos` | evento | 0,2% |
| `o_menino_da_linha` | evento | 0,2% |
| `a_vitrine_da_esquina` | evento | 0,2% |
| `a_corrida_para_a_maternidade` | evento | 0,2% |
| `o_frasco_sem_rotulo` | evento | 0,2% |
| `racha_na_avenida` | jogada | 0,2% |
| `a_mureta_da_avenida` | evento | 0,2% |
| `a_primeira_conta_zerada` | evento | 0,2% |
| `ferias_coletivas` | evento | 0,2% |
| `os_partidos_na_sua_sala` | evento | 0,2% |
| `convite_para_o_palco_grande` | evento | 0,2% |
| `demiurgo_chaves_sem_trabalho` | evento | 0,2% |
| `demiurgo_palavra_sem_trabalho` | evento | 0,2% |
| `amigo_lembra_zoeira` | npc | 0,2% |
| `pais_aposentados` | npc | 0,2% |
| `caramelo_envelhece` | npc | 0,2% |
| `luto_do_bicho` | npc | 0,2% |
| `ex_internado` | evento | 0,2% |
| `cobranca_do_filho` | npc | 0,2% |
| `lembranca_primeiro_amor` | evento | 0,2% |
| `o_amor_quer_voltar` | npc | 0,2% |
| `noite_as_quatro_da_tarde` | evento | 0,2% |
| `agro_na_cidade` | evento | 0,2% |
| `cripto_disparou` | evento | 0,2% |
| `amigo_sumiu_e_voltou` | npc | 0,2% |
| `ramo_em_crise` | evento | 0,2% |
| `importado_ficou_caro` | evento | 0,2% |
| `oposicao_na_tv` | evento | 0,2% |
| `o_rival_levou_seu_gerente` | npc | 0,2% |
| `chefe_elogia` | npc | 0,2% |
| `os_doze_da_lista` | evento | 0,2% |
| `despejo` | evento | 0,2% |
| `bico_na_expansao` | evento | 0,2% |
| `obra_grande_no_norte` | evento | 0,2% |
| `ameaca_de_sancao` | evento | 0,2% |
| `amor_paga_a_conta` | npc | 0,2% |
| `amor_viaja_demais` | npc | 0,2% |
| `heranca` | evento | 0,2% |
| `a_casa_do_casal_que_briga` | evento | 0,2% |
| `a_queda_que_viram` | evento | 0,2% |
| `a_janela_fechou` | evento | 0,2% |
| `zona_franca` | evento | 0,2% |
| `padrao_de_vida` | evento | 0,2% |
| `exportacao_bate_recorde` | evento | 0,2% |
| `posto_que_funciona` | evento | 0,2% |
| `viajar_com_o_amigo` | acao | 0,2% |
| `o_guiche_fechado` | evento | 0,2% |
| `a_casa_que_ficou` | evento | 0,2% |
| `quem_voce_indicou` | evento | 0,2% |
| `filial_fechando` | evento | 0,2% |
| `quebra_de_safra` | evento | 0,2% |
| `receita_recorde` | evento | 0,2% |
| `o_rival_quer_comprar` | npc | 0,2% |
| `ajudar_com_a_casa` | acao | 0,2% |
| `a_convocacao` | evento | 0,2% |
| `uma_vida_menor` | evento | 0,2% |
| `o_que_ravi_aprendeu` | evento | 0,2% |
| `contar_do_namoro` | evento | 0,2% |
| `a_lingua_de_novo` | evento | 0,2% |
| `o_rival_na_festa` | npc | 0,2% |
| `sabado_com_os_sobrinhos` | evento | 0,2% |
| `levar_ao_mar` | acao | 0,2% |
| `excursao_ao_mar` | acao | 0,2% |
| `chantagem_do_esquema` | npc | 0,2% |
| `contaram_do_exame` | evento | 0,2% |
| `o_trabalho_em_dupla` | evento | 0,2% |
| `o_filho_traduz` | npc | 0,2% |
| `o_primo_que_reapareceu` | evento | 0,2% |
| `o_que_voce_colou` | evento | 0,2% |
| `a_emenda` | evento | 0,2% |
| `a_vaga_no_banco` | evento | 0,2% |
| `a_mesa_com_outro_nome` | evento | 0,2% |
| `primeiro_balanco_na_bolsa` | evento | 0,2% |
| `presidente_pediu_as_contas` | evento | 0,2% |
| `a_empresa_anda_sozinha` | evento | 0,2% |
| `ferias_com_a_familia_do_amor` | npc | 0,2% |
| `faltou_gente` | evento | 0,2% |
| `helicoptero_no_teto` | evento | 0,2% |
| `protesto_na_avenida` | evento | 0,2% |
| `ficar_no_poder` | jogada | 0,2% |
| `casamento` | npc | 0,1% |
| `filho_briga_na_escola` | npc | 0,1% |
| `irmao_desempregado` | npc | 0,1% |
| `a_visita_de_caio` | evento | 0,1% |
| `tentar_outra_cidade` | evento | 0,1% |
| `a_mala_no_corredor` | evento | 0,1% |
| `fusao_de_iguais` | evento | 0,1% |
| `a_cidade_sem_onibus` | evento | 0,1% |
| `cobranca_no_telefone` | evento | 0,1% |
| `o_credito_sumiu` | evento | 0,1% |
| `o_cartel_vazou` | evento | 0,1% |
| `amigo_devolve` | npc | 0,1% |
| `amor_sempre_trabalhando` | npc | 0,1% |
| `filho_passou_longe` | npc | 0,1% |
| `filho_convocado` | evento | 0,1% |
| `um_envelope_sem_nome` | evento | 0,1% |
| `o_laboratorio_apaga_a_luz` | evento | 0,1% |
| `a_correia` | evento | 0,1% |
| `o_veneno_do_vizinho` | evento | 0,1% |
| `a_lista_a_lapis` | evento | 0,1% |
| `a_primeira_noite_sozinha` | evento | 0,1% |
| `turno_extra_na_fabrica` | evento | 0,1% |
| `trazer_a_copa` | jogada | 0,1% |
| `a_carta_de_quem_ficou_pequeno` | evento | 0,1% |
| `tribunal_internacional` | evento | 0,1% |
| `viralizou` | evento | 0,1% |
| `o_plano_deixa_parar` | evento | 0,1% |
| `briga_de_casal` | npc | 0,1% |
| `filho_parou_de_contar` | npc | 0,1% |
| `os_dois_carimbos` | evento | 0,1% |
| `a_prova_da_noite` | evento | 0,1% |
| `cripto_de_novo` | acao | 0,1% |
| `cofrinho_cheio` | evento | 0,1% |
| `aluguel_caro` | evento | 0,1% |
| `a_data_na_ata` | evento | 0,1% |
| `tentar_a_vida_na_europa` | evento | 0,1% |
| `mutirao_da_laje` | evento | 0,1% |
| `tarifa_do_app` | evento | 0,1% |
| `vendas_recorde` | evento | 0,1% |
| `cripto_derreteu` | evento | 0,1% |
| `rival_bilionario` | evento | 0,1% |
| `os_onibus_de_novo` | evento | 0,1% |
| `o_sindicato_dos_dez_mil` | evento | 0,1% |
| `ninguem_diz_nao` | evento | 0,1% |
| `filho_foi_embora` | npc | 0,1% |
| `a_assinatura_na_receita` | evento | 0,1% |
| `jantar_esfriou` | npc | 0,1% |
| `a_primeira_jabuticaba` | evento | 0,1% |
| `as_visitas_de_novo` | evento | 0,1% |
| `as_casas_de_novo` | evento | 0,1% |
| `juros_altos_na_fatura` | evento | 0,1% |
| `violencia_vira_manchete` | evento | 0,1% |
| `entregador_chuva` | evento | 0,1% |
| `levar_a_terra_natal` | acao | 0,1% |
| `o_sapato_de_volta` | evento | 0,1% |
| `a_janela_das_onze` | evento | 0,1% |
| `a_demissao_vem_a_tona` | evento | 0,1% |
| `confessar_a_divida` | acao | 0,1% |
| `o_silencio_de_quinta` | evento | 0,1% |
| `a_mesa_vazia_de_dona_neide` | evento | 0,1% |
| `o_barco_da_contabilidade` | evento | 0,1% |
| `a_chefe_do_estagio_ligou` | evento | 0,1% |
| `a_folha_que_correu` | evento | 0,1% |
| `safra_recorde` | evento | 0,1% |
| `greve_do_servidor` | evento | 0,1% |
| `os_trinta_dias` | evento | 0,1% |
| `taxar_grandes_fortunas` | evento | 0,1% |
| `casamento_de_fortuna` | npc | 0,1% |
| `joelho_da_pelada` | evento | 0,1% |
| `jornal_e_o_aliado` | evento | 0,1% |
| `mei_negocio` | evento | 0,1% |
| `a_conta_da_van` | evento | 0,1% |
| `fabrica_de_municao` | evento | 0,1% |
| `dois_nomes_no_pedido` | evento | 0,1% |
| `antes_do_sinal` | evento | 0,1% |
| `a_carta_para_depois` | evento | 0,1% |
| `a_balanca_emprestada` | evento | 0,1% |
| `segundo_carro` | evento | 0,1% |
| `arrojado_na_queda` | evento | 0,1% |
| `a_agua_de_novo` | evento | 0,1% |
| `as_arvores_de_novo` | evento | 0,1% |
| `filho_quer_curso_caro` | npc | 0,1% |
| `ministro_pede_ajuste` | evento | 0,1% |
| `meia_hora_sem_ninguem` | evento | 0,1% |
| `a_caixa_na_prateleira` | evento | 0,1% |
| `confessar_a_demissao` | acao | 0,1% |
| `confessar_o_caso` | acao | 0,1% |
| `retorno_conta` | evento | 0,1% |
| `a_palavra_do_tratado` | evento | 0,1% |
| `o_ultimo_onibus_da_noite` | evento | 0,1% |
| `pedreiro_vale_ouro` | evento | 0,1% |
| `cura_de_doenca` | jogada | 0,1% |
| `a_escola_de_novo` | evento | 0,1% |
| `emprestimo_de_volta` | evento | 0,1% |
| `anos_depois_do_poder` | evento | 0,1% |
| `caso_do_poderoso` | evento | 0,1% |
| `festa_no_iate` | evento | 0,1% |
| `governo_que_voce_elegeu_corrente_verde` | evento | 0,1% |
| `greve_geral` | evento | 0,1% |
| `cartao_credito` | evento | 0,1% |
| `filho_adolescente_porta` | npc | 0,1% |
| `chefe_magoado_cobra` | npc | 0,1% |
| `o_veterano` | evento | 0,1% |
| `o_caderno_molhado` | evento | 0,1% |
| `desabafar_o_caso` | acao | 0,1% |
| `contrato_por_hora` | evento | 0,1% |
| `assumir_negocio` | evento | 0,1% |
| `quem_cria_voce_agora` | evento | 0,1% |
| `a_sentenca_do_vizinho` | evento | 0,1% |
| `a_vaga_e_o_endereco` | evento | 0,1% |
| `a_porta_que_abriu_sem_voce` | evento | 0,1% |
| `a_oferta_que_esfriou` | evento | 0,1% |
| `o_onibus_que_parou_de_sair` | evento | 0,1% |
| `a_ajuda_que_nao_foi` | evento | 0,1% |
| `a_sirene_de_novo` | evento | 0,1% |
| `quanto_e_isso` | evento | 0,1% |
| `reforma_sem_fim` | evento | 0,1% |
| `sucessao_na_empresa` | evento | 0,1% |
| `governo_que_voce_elegeu_coalizao_dos_costumes` | evento | 0,1% |
| `oferece_ajuda` | npc | 0,1% |
| `planilha_das_dividas` | evento | 0,1% |
| `o_arquivo_da_chuva` | evento | 0,1% |
| `a_placa_ou_a_bolsa` | evento | 0,1% |
| `edital_da_ciencia` | evento | 0,1% |
| `a_casa_que_te_recebeu` | evento | 0,1% |
| `o_diploma_de_leis_e_contas` | evento | 0,1% |
| `vaga_na_empresa_dele` | npc | 0,1% |
| `hospital_da_fundacao` | evento | 0,1% |
| `documentario` | evento | 0,1% |
| `amor_quer_mudar_de_carreira` | npc | 0,1% |
| `greve_do_piso` | evento | 0,1% |
| `jubileu` | evento | 0,1% |
| `ilha_particular` | evento | 0,1% |
| `importado_invadiu` | evento | 0,1% |
| `a_opa_do_fundo` | evento | 0,1% |
| `bonanca_no_governo` | evento | 0,1% |
| `demiurgo_chaves_viagem` | evento | 0,1% |
| `homenagem_no_trabalho` | evento | 0,1% |
| `a_ultima_vaga` | evento | 0,1% |
| `contaram_da_divida` | evento | 0,1% |
| `blindar_contas` | acao | 0,1% |
| `onde_enterrar` | npc | 0,1% |
| `a_testemunha_de_oito_anos` | evento | 0,1% |
| `o_buraco_de_estimacao` | evento | 0,1% |
| `a_antiga_metade` | evento | 0,1% |
| `proposta_sao_paulo` | evento | 0,1% |
| `o_caderno_de_volta` | evento | 0,1% |
| `os_amigos_de_antes` | evento | 0,1% |
| `vida_depois_da_coroa` | evento | 0,1% |
| `jatinho_para_onde` | evento | 0,1% |
| `a_ultima_prova_da_noite` | evento | 0,1% |
| `devedor_some` | npc | 0,1% |
| `a_manchete_do_onibus` | evento | 0,1% |
| `a_divida_vem_a_tona` | evento | 0,1% |
| `o_seu_outro_passaporte` | npc | 0,1% |
| `a_pedra_que_ficou` | evento | 0,1% |
| `vaga_no_agro` | evento | 0,1% |
| `a_primeira_veia` | evento | 0,1% |
| `a_mao_na_escada` | evento | 0,1% |
| `mensalidade_da_escola` | npc | 0,1% |
| `os_dois_lados` | evento | 0,1% |
| `conselho_quer_ceo` | evento | 0,1% |
| `demiurgo_gravador_viagem` | evento | 0,1% |
| `amor_desconfia` | npc | 0,0% |
| `festa_de_80` | acao | 0,0% |
| `a_cobranca_da_escola` | evento | 0,0% |
| `so_por_hoje` | evento | 0,0% |
| `a_equipe_que_ficou` | evento | 0,0% |
| `a_prova_do_quadro_de_luz` | evento | 0,0% |
| `a_rua_que_voce_acendeu` | evento | 0,0% |
| `programa_de_moradia` | evento | 0,0% |
| `a_copa_chegou` | evento | 0,0% |
| `resultado_da_pesquisa` | evento | 0,0% |
| `desvio_na_fundacao` | evento | 0,0% |
| `ex_aluna_da_fundacao` | evento | 0,0% |
| `conglomerado_com_desconto` | evento | 0,0% |
| `governo_que_voce_elegeu_frente_popular` | evento | 0,0% |
| `o_bicho_herdeiro` | evento | 0,0% |
| `demiurgo_barraca_viagem` | evento | 0,0% |
| `voltar_com_o_ex` | npc | 0,0% |
| `um_bicho_para_o_filho` | acao | 0,0% |
| `depois_do_calote` | evento | 0,0% |
| `onde_os_minutos_se_perdiam` | evento | 0,0% |
| `um_minuto_em_branco` | evento | 0,0% |
| `contaram_da_demissao` | evento | 0,0% |
| `carro_de_presente` | evento | 0,0% |
| `casamento_na_igreja` | npc | 0,0% |
| `negocio_da_familia_quebra` | evento | 0,0% |
| `programa_espacial` | jogada | 0,0% |
| `fundacao_premio` | evento | 0,0% |
| `cpi_da_campanha` | evento | 0,0% |
| `receita_no_seu_pe` | evento | 0,0% |
| `quem_manda_se_voce_faltar` | evento | 0,0% |
| `a_opa_da_rival` | evento | 0,0% |
| `auxilio_na_conta` | evento | 0,0% |
| `dezessete_minutos` | evento | 0,0% |
| `a_janela_da_sala` | evento | 0,0% |
| `alguem_especial` | evento | 0,0% |
| `a_mesma_fila` | evento | 0,0% |
| `a_janela_acesa_la_em_cima` | evento | 0,0% |
| `o_prato_da_banca` | evento | 0,0% |
| `estudar_no_tecnico` | acao | 0,0% |
| `a_ordem_da_casa` | evento | 0,0% |
| `a_porta_do_outro_lado` | evento | 0,0% |
| `padrao_aperta` | evento | 0,0% |
| `construtora_quebrou` | evento | 0,0% |
| `lancamento` | evento | 0,0% |
| `elefante_branco` | evento | 0,0% |
| `nova_tentativa_da_pesquisa` | evento | 0,0% |
| `acionistas_furiosos` | evento | 0,0% |
| `capa_de_revista` | evento | 0,0% |
| `o_grupo_no_pib` | evento | 0,0% |
| `sancao_parou_o_porto` | evento | 0,0% |
| `governo_que_voce_elegeu_bloco_liberal` | evento | 0,0% |
| `restaurar_a_monarquia` | jogada | 0,0% |
| `segunda_chance` | npc | 0,0% |
| `cobrar_divida` | acao | 0,0% |
| `a_vaga_na_sua_area` | evento | 0,0% |
| `o_mestrado` | evento | 0,0% |
| `o_voto_que_faltou` | evento | 0,0% |
| `o_cheiro_no_corredor` | evento | 0,0% |
| `a_foto_de_uma_porta` | evento | 0,0% |
| `fundar_uma_cidade` | jogada | 0,0% |
| `inauguracao_da_cidade` | evento | 0,0% |
| `floresta_invadida` | evento | 0,0% |
| `patente_da_cura` | evento | 0,0% |
| `abrir_capital` | evento | 0,0% |
| `subsidiaria_esquecida` | evento | 0,0% |
| `dalva_disse_nao` | evento | 0,0% |
| `quando_voce_vende` | evento | 0,0% |
| `o_ministro_na_sala` | evento | 0,0% |
| `cobrir_a_tatuagem` | evento | 0,0% |
| `demiurgo_oficio_viagem` | evento | 0,0% |
| `o_extrato_na_mesa` | npc | 0,0% |
| `a_ilha_cresceu` | evento | 0,0% |
| `barco_de_mudanca` | evento | 0,0% |
| `o_bocejo_no_fim` | evento | 0,0% |
| `o_papel_com_duas_letras` | evento | 0,0% |
| `a_pasta_do_sonho` | evento | 0,0% |
| `quem_criou_voce` | evento | 0,0% |
| `a_filha_de_joana` | evento | 0,0% |
| `a_lousa_de_areia` | evento | 0,0% |
| `o_imperador_tem_cinco_anos` | evento | 0,0% |
| `o_papel_que_ninguem_le` | evento | 0,0% |
| `o_tijolo_solto` | evento | 0,0% |
| `a_guerra_do_limao_de_cheiro` | evento | 0,0% |
| `a_carta_que_quem_recebe_paga` | evento | 0,0% |
| `quero_ja` | evento | 0,0% |
| `o_namoro_de_leque` | evento | 0,0% |
| `o_navio_sem_luz` | evento | 0,0% |
| `o_homem_que_ouviu_o_sino` | evento | 0,0% |
| `a_bandeira_amarela_no_cais` | evento | 0,0% |
| `a_primeira_fumaca` | evento | 0,0% |
| `o_fio_que_fala` | evento | 0,0% |
| `o_voluntario` | evento | 0,0% |
| `tomas_no_portao` | evento | 0,0% |
| `a_lei_do_ventre` | evento | 0,0% |
| `o_sineiro_doente` | evento | 0,0% |
| `a_porta_da_faculdade` | evento | 0,0% |
| `o_retirante_na_porta` | evento | 0,0% |
| `a_moringa_de_volta` | evento | 0,0% |
| `o_burro_do_bonde` | evento | 0,0% |
| `o_burro_sem_bonde` | evento | 0,0% |
| `o_saquinho_no_pescoco` | evento | 0,0% |
| `o_papel_da_avo` | evento | 0,0% |
| `livre_no_papel` | evento | 0,0% |
| `a_oficina_de_bento` | evento | 0,0% |
| `a_caixa_da_liberdade` | evento | 0,0% |
| `treze_de_maio` | evento | 0,0% |
| `o_dia_seguinte` | evento | 0,0% |
| `quinze_de_novembro` | evento | 0,0% |
| `a_moeda_na_gaveta` | evento | 0,0% |
| `quem_le_a_carta` | evento | 0,0% |
| `o_retrato_sem_respirar` | evento | 0,0% |
| `a_bola_no_bau` | evento | 0,0% |
| `o_mesmo_gesto` | evento | 0,0% |
| `o_povo_da_rua_4` | evento | 0,0% |
| `o_dia_de_votar_dos_outros` | evento | 0,0% |
| `o_titulo_de_1932` | evento | 0,0% |
| `o_voto_que_ela_nao_contou` | evento | 0,0% |
| `a_cartilha` | evento | 0,0% |
| `a_luz_chegou` | evento | 0,0% |
| `a_janela_do_radio` | evento | 0,0% |
| `a_gotinha_na_praca` | evento | 0,0% |
| `a_primeira_televisao` | evento | 0,0% |
| `o_apito_da_fabrica` | evento | 0,0% |
| `os_classificados` | evento | 0,0% |
| `o_vestibular` | evento | 0,0% |
| `o_banco_do_portao` | evento | 0,0% |
| `os_primos_da_roca` | evento | 0,0% |
| `o_primo_agora_constroi` | evento | 0,0% |
| `os_bracos_cruzados` | evento | 0,0% |
| `a_chamine_apagada` | evento | 0,0% |
| `a_carta_que_demora` | evento | 0,0% |
| `a_terceira_pagina` | evento | 0,0% |
| `a_fila_do_telefone` | evento | 0,0% |
| `o_telefone_tocou` | evento | 0,0% |
| `a_etiqueta_por_cima` | evento | 0,0% |
| `a_maquina_do_escritorio` | evento | 0,0% |
| `a_menina_ensina` | evento | 0,0% |
| `a_rua_que_era_de_terra` | evento | 0,0% |
| `o_parafuso_de_reserva` | evento | 0,0% |
| `o_papel_do_cartorio` | evento | 0,0% |
| `o_acendedor` | evento | 0,0% |
| `o_trigesimo_segundo` | evento | 0,0% |
| `a_assinatura` | evento | 0,0% |
| `o_nome_da_vizinha` | evento | 0,0% |
| `o_bonde_vazio` | evento | 0,0% |
| `o_limoeiro` | evento | 0,0% |
| `o_trem_do_retrato` | evento | 0,0% |
| `a_nuvem_na_parede` | evento | 0,0% |
| `o_recado_da_estacao` | evento | 0,0% |
| `quarenta_sacas` | evento | 0,0% |
| `mais_um_a_caminho` | npc | 0,0% |
| `o_berco_vazio` | evento | 0,0% |
| `a_certidao_na_gaveta` | evento | 0,0% |
| `a_data_na_folhinha` | evento | 0,0% |
| `menos_ovo_que_prato` | evento | 0,0% |
| `quem_manda_e_quem_criou` | evento | 0,0% |
| `a_vez_de_quem_criou` | evento | 0,0% |
| `a_cartela_de_21` | evento | 0,0% |
| `o_soro_da_colherinha` | evento | 0,0% |
| `a_versao_antiga` | evento | 0,0% |
| `peso_do_sobrenome` | evento | 0,0% |
| `pai_rico_filho_nobre_neto_pobre` | evento | 0,0% |
| `carta_na_gaveta` | evento | 0,0% |
| `comprar_a_estatal` | jogada | 0,0% |
| `salvar_o_pais` | jogada | 0,0% |
| `fundar_um_pais` | jogada | 0,0% |
| `colonia_em_marte` | jogada | 0,0% |
| `rumo_a_lua` | evento | 0,0% |
| `os_bancos_pagam` | evento | 0,0% |
| `chegada_em_marte` | evento | 0,0% |
| `asteroide_com_seu_nome` | evento | 0,0% |
| `cidade_alagou` | evento | 0,0% |
| `prefeito_da_cidade_nova` | evento | 0,0% |
| `apagao` | evento | 0,0% |
| `dono_do_brasil` | evento | 0,0% |
| `boicote_ao_traidor` | evento | 0,0% |
| `onu_nao_reconhece` | evento | 0,0% |
| `greve_na_ilha` | evento | 0,0% |
| `segundo_foguete` | evento | 0,0% |
| `memorial_da_missao` | evento | 0,0% |
| `mensagem_de_marte` | evento | 0,0% |
| `o_hospital_que_fecha_as_seis` | evento | 0,0% |
| `dono_do_clube` | evento | 0,0% |

</details>

## Os robôs que tentam quebrar as leis

Cada um joga só para derrubar uma lei do jogo (`scripts/tensao.ts`); os extremos levam um jeito de jogar ao limite. O que se confere é a lei.

| Robô | A lei que ele força | Tentativas | Quebrou |
|---|---|---|---|
| Detetive | toda causa existe e veio antes | 31 | 0 |
| Alquimista | girar o dinheiro não cria um real | 31 | 0 |
| Imortal | quem só cuida do corpo vive mais, e ainda assim morre | 31 | 0 |
| Simultâneo | com tudo marcado para o mesmo ano, a ordem é uma só | 31 | 0 |
| Afogador | sessenta histórias marcadas não afogam o ano | 31 | 0 |
| Paciente | só passar os anos não quebra nada, nem no acumulado | 31 | 0 |
| Acumulador | a memória entre vidas não cresce sem fim | 31 | 0 |
| Concurseiro | a vaga é contada, e insistir ajuda até um teto | 31 | 0 |
| Asceta | viver sem nada pesa no corpo | 3 | 0 |
| Nômade | mudar custa | 31 | 0 |
| Avarento | o dinheiro parado perde para a inflação | 31 | 0 |
| Criminoso Perfeito | quem não para é pego | 3 | 0 |
| Rejeitado | a vida mais curta e mais calada também conta | 31 | 0 |
| Superdotado | ninguém nasce muito em tudo | 31 | 0 |
| Tirano | o poder que não sai se gasta | 31 | 0 |
| Inventor | a invenção que pede outra não começa antes dela | 31 | 0 |
| Copista | copiar pede contato, e com todos ainda custa | 31 | 0 |
| Domador do Clima | as obras não zeram o risco | 3 | 0 |
| Pregador | a crença do país muda devagar | 31 | 0 |
| Proteu | mudar de jeito todo ano não vira o ritmo de cabeça para baixo | 31 | 0 |
| Magnata (extremo) | fortuna sem fim não cria dinheiro | 31 | 0 |
| Conglomerado (extremo) | dezenas de empresas, e as contas fecham | 31 | 0 |
| Dono do Poder (extremo) | coroa e regime também têm limite | 31 | 0 |
| Casa Antiga (extremo) | quatro gerações de fortuna sem folga que cresça | 31 | 0 |
| Toca-Tudo (extremo) | qualquer botão, em qualquer ordem | 31 | 0 |
| Desprendido (extremo) | jogar tudo fora também é uma vida | 31 | 0 |

## Qualidades

- **Ganhas na simulação (de quem joga):** 311 · **mudaram algo em pelo menos uma vida:** 299
- **Qualidades que nunca dispararam nada:** `acordo_assinado`, `bolsa_integral`, `comecou_um_costume`, `corrigiu_a_historia`, `domingo_com_faixa`, `domingo_tradicao`, `faculdade_da_familia`, `guarda_do_pai`, `meio_irmao`, `mudou_de_cidade`, `papeis_em_dia`, `reconhecido_la`, `vendeu_a_equipe`

## Distribuições

**Idade de morte** — média 69,8 · p10 53 · p25 61 · mediana 70 · p75 80 · p90 87

```
até 19                                        0,2%
20–29                                         0,4%
30–39          █                              0,8%
40–49          ██████                         4,8%
50–59          ███████████████████            16,7%
60–69          ██████████████████████████████ 25,7%
70–79          █████████████████████████████  24,7%
80–89          █████████████████████████      21,2%
90–99          ██████                         5,3%
100+                                          0,4%
```

**Patrimônio ao morrer** (reais de hoje) — p10 R$ 626 mil · p25 R$ 2,1 milhões · mediana R$ 7,8 milhões · p75 R$ 26 milhões · p90 R$ 88 milhões

```
negativo                                      0,4%
até 10 mil                                    0,4%
10–50 mil                                     0,4%
50–200 mil     █                              1,8%
200 mil–1 mi   ██████                         12,1%
1–5 mi         █████████████                  25,0%
5 mi+          ██████████████████████████████ 59,9%
```

**Felicidade média ao longo da vida** — p10 68 · mediana 81 · p90 89

```
até 29                                        0,0%
30–39                                         0,0%
40–49                                         0,1%
50–59          █                              2,2%
60–69          ██████                         11,5%
70–79          █████████████████              31,6%
80+            ██████████████████████████████ 54,7%
```

## Estratégias

Uma estratégia fixa que vence todas as outras nos três critérios (idade, patrimônio e felicidade) significa que o jogo tem resposta certa.

| Estratégia | Idade média de morte | Patrimônio mediano | Felicidade média | Storylets por vida | Ações por vida | Com causa | Vidas com 3 viradas | Saturação V5 |
|---|---|---|---|---|---|---|---|---|
| primeira | 66,4 | R$ 4,8 milhões | 73,3 | 64,8 | 162,9 | 112,6 | 100% | 61% |
| cautelosa | 80,1 🏆 | R$ 32 milhões 🏆 | 83,8 | 81,6 | 170,0 | 178,7 | 100% | 53% |
| arriscada | 56,6 | R$ 6 milhões | 84,9 🏆 | 58,0 | 137,4 | 127,0 | 100% | 51% |
| aleatoria | 76,2 | R$ 3,6 milhões | 76,6 | 78,4 | 137,6 | 131,7 | 100% | 48% |

Nenhuma estratégia fixa vence nos três critérios.

### Causas de morte mais comuns

- 12,3% — de um AVC, numa terça-feira sem graça
- 11,4% — num hospital particular com piano no saguão, que também não teve o que fazer
- 10,4% — de câncer, descoberto tarde, com piadas ruins até a última semana
- 7,5% — de pneumonia, depois de teimar que era só uma gripe
- 6,8% — numa cirurgia simples que não foi tão simples
- 5,3% — de complicações de uma queda no banheiro
- 4,6% — de velhice, dormindo, num domingo depois do almoço
- 4,4% — em paz, no meio de uma soneca que era para ser rápida

## Como medimos

- **Saturação Vk:** das instâncias de storylet distintas apresentadas na k-ésima vida de um jogador (eventos do diretor e iniciativas de personagens; ações do jogador, linhas curtas e narrativas de regra não contam), a fração que já tinha aparecido em alguma vida anterior do mesmo jogador. Instância = storylet + papel envolvido; alternâncias de texto não contam.
- **Assinatura da vida:** origem (classe e tipo de família), classe final (6 faixas de patrimônio), carreira, estado civil, marca principal (a que mais causou eventos depois) e categoria da causa da morte. Contamos as distintas em blocos intercalados de 1.000 vidas; entre parênteses, a mesma conta sem a origem.
- **Mobilidade:** quintis da riqueza da família ao nascer × quintis do patrimônio ao morrer. Nem determinista (tudo na diagonal) nem aleatória (correlação perto de zero).
- **Mudança de estado:** atributo de quem joga que andou 0,5 ponto ou mais, patrimônio R$ 500 ou mais, renda R$ 600 por ano ou mais, qualidade ganha ou perdida, contada por entrada do livro-razão. É do jogador quando a entrada é uma escolha ou uma ação dele.
- **CPU por vida:** o tempo de uma vida (nascer, os robôs decidindo e o motor), medido numa amostra de 240 vidas rodada sozinha depois das outras. As outras rodam em 4 trabalhadores, um por núcleo, e cada vida demora mais quando elas dividem a máquina. O relatório sai igual com qualquer número de trabalhadores, menos o tempo.
- **Toques:** nascer + um por verbo da ficha (dos 18 aos 40, até dois por ano) ou pelo +1 ano + um por escolha + três por operação na folha Dinheiro (abrir, escolher, confirmar).

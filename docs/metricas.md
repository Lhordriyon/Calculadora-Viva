# Métricas do túnel de vento

Gerado por `npm run tunel`. Não edite à mão: rode o túnel e faça commit do resultado.

**10.000 vidas** (4 estratégias × 125 jogadores × 20 vidas seguidas, com memória entre vidas) · semente 20261006 · conteúdo: 1197 eventos, 157 de personagens, 126 ações, 3505 escolhas, 263 linhas, 283 cadeias de 3+ anos.

## Metas permanentes

| Meta | Situação | Detalhe |
|---|---|---|
| Zero storylets mortos | ✅ | 0 mortos |
| O estado é íntegro depois de cada ano: números finitos e nos limites, o dinheiro do mundo somando zero, as dívidas nos contratos, o tempo e a família coerentes, a clientela dentro do mercado (missão AAA) | ✅ | 0 problemas em 798112 anos (as vidas sorteadas e as de origem escolhida), mais as gerações das dinastias |
| Todo real tem contraparte: as contas fecham em toda entrada (fatia 1.1) | ✅ | 0 problemas em 5362695 entradas |
| Toda dívida tem credor: o que se deve é o que o banco tem a receber, em toda entrada (fatia 1.2) | ✅ | 0 problemas em 6194361 entradas (as vidas sorteadas, as de origem escolhida e as gerações das dinastias) |
| Nenhum filho apaga outro: os filhos que a vida teve estão todos no estado (fatia 1.4a) | ✅ | 0 em 11056 vidas |
| Nenhuma história barrada pelo portão (sem causa, com quem não existe ou já morreu) | ✅ | nenhuma |
| Cada coisa tem o seu ano: quem nasce em 1900, 1940, 1970 ou 1990 não lê nada que ainda não existia (I-296) | ✅ | 0 em 400 vidas |
| O passado também é íntegro: contas, dívidas, invariantes e portão nas vidas que nascem antes de hoje | ✅ | 0 em 400 vidas |
| Nenhum storylet não-repetível repetido na mesma vida | ✅ | 0 repetições |
| Nenhuma estratégia fixa domina | ✅ | nenhuma domina |

## O dinheiro de uma vida, por contraparte (fatia 1.1)

De quem veio e para quem foi o dinheiro de quem joga na vida inteira, pelo extrato do livro: a mediana entre as vidas que tiveram o fluxo (positivo entrou). Os 16 fluxos mais comuns.

| Fluxo | Contraparte | Vidas com ele | Mediana por vida |
|---|---|---|---|
| Ações do ano | o mercado | 99,9% | R$ 21 mil |
| Inflação no dinheiro parado | os preços | 99,9% | -R$ 845 mil |
| Custo de vida | o mercado | 99,8% | -R$ 641 mil |
| Padrão de vida | o mercado | 99,7% | -R$ 9,6 milhões |
| Acontecimentos | o mercado | 99,7% | -R$ 9,3 mil |
| Bico | o mercado | 99,5% | R$ 54 mil |
| Salário | o mercado | 98,6% | R$ 4,6 milhões |
| Auxílio | o governo | 89,8% | R$ 13 mil |
| Imposto | o governo | 86,5% | -R$ 75 mil |
| Imposto mais baixo | o governo | 83,5% | R$ 95 mil |
| Juros da dívida | o banco | 80,7% | -R$ 2,2 mil |
| Juro da renda fixa | o governo | 78,1% | R$ 341 mil |
| Cotação dos investimentos | os preços | 76,6% | R$ 520 mil |
| Compras e vendas | o mercado | 74,1% | -R$ 2,5 milhões |
| Manutenção dos bens | o mercado | 74,1% | -R$ 904 mil |
| Gastos da velhice | o mercado | 70,3% | -R$ 1,1 milhão |

## As dívidas como contrato (fatia 1.2)

Toda dívida de quem joga é um contrato com o banco: o cheque especial, o empréstimo de uma escolha, o financiamento (com o imóvel em garantia) e o acordo de uma renegociação. Por estratégia, nas vidas sorteadas:

| Estratégia | Financiou | Nome sujo | Anos sujo (mediana, entre as sujas) | Acordo | Caducou | Leilão | Nome limpo de novo |
|---|---|---|---|---|---|---|---|
| primeira | 0,0% | 3,4% | 5,0 | 2,6% | 2,1% | 0,0% | 2,5% |
| cautelosa | 0,0% | 1,5% | 0,0 | 1,5% | 0,0% | 0,0% | 0,3% |
| arriscada | 97,2% | 21,5% | 1,0 | 8,3% | 3,1% | 15,7% | 16,9% |
| aleatoria | 54,4% | 16,3% | 2,0 | 9,5% | 2,7% | 9,6% | 9,0% |

| Portão | Situação | Valor |
|---|---|---|
| O nome sujo acontece, mas não é a regra: entre 2% e 25% das vidas | ✅ | 10,7% |
| Renegociar muda a história: pela dívida sem garantia, o nome fica sujo menos tempo com acordo do que esperando (média por vez que sujou) | ✅ | 0,49 anos com acordo (1161 vezes) × 2,38 sem (504 vezes; p90 4) |
| Financiar tem risco, não sentença: de quem financiou, entre 1% e 25% perde o imóvel em leilão | ✅ | 16,7% de 3789 vidas que financiaram |
| Dívida atrasada caduca: acontece, e em no máximo metade das vidas com o nome sujo | ✅ | 2,0% das vidas; 18,5% das sujas |

## Morar em outro país (I-23)

| Portão | Passa | Valor |
|---|---|---|
| Morar em outro país: entre 5% e 30% das vidas | ✅ | 7,8%, 19,9 anos em média; visto negado em 2,4% das vidas |
| Ir embora não é sempre melhor nem pior: de 30% a 70% de quem foi termina acima da mediana de quem ficou | ✅ | 53,7% |

## O Tesouro (bloco B)

Quem joga empresta ao governo comprando título: a taxa fica travada na compra, o cupom cai na conta todo ano (o tesouro paga), o valor volta no vencimento e vender antes é pelo preço do dia. Com a dívida acima de 100% do PIB, numa recessão ou numa crise, o governo pode dar calote: quem tinha título e renda fixa perde. Por estratégia, nas vidas sorteadas:

| Estratégia | Comprou pela folha | Compras (média de quem comprou) | Ganhou título numa história | Cupons na vida (mediana de quem teve título) | Venceram | Vendeu antes (com lucro) | Viu um calote | Perdeu no calote (mediana de quem perdeu) |
|---|---|---|---|---|---|---|---|---|
| primeira | 0,0% | — | 12,0% | R$ 79 mil | 252 | 0 (0) | 0,8% | R$ 32 mil (1 vidas) |
| cautelosa | 98,6% | 5,3 | 15,8% | R$ 1,1 milhão | 12424 | 83 (72) | 0,6% | R$ 137 mil (8 vidas) |
| arriscada | 0,0% | — | 4,0% | R$ 6,3 mil | 38 | 40 (17) | 2,6% | R$ 289 milhões (31 vidas) |
| aleatoria | 89,9% | 2,6 | 69,9% | R$ 78 mil | 5586 | 2245 (1180) | 1,2% | R$ 30 mil (9 vidas) |

| Portão | Situação | Valor |
|---|---|---|
| Emprestar ao governo é escolha: alguma estratégia compra título pela folha em pelo menos 30% das vidas, e outra em menos de 5% | ✅ | primeira 0,0%, cautelosa 98,6%, arriscada 0,0%, aleatoria 89,9% |
| O calote é raro: entre 0,2% e 5% das vidas veem um | ✅ | 1,3% (129 vidas) |
| Quem perde no calote é quem tinha a dívida: nada sai de quem joga fora dos títulos e da renda fixa | ✅ | 0 vidas |

## A coroa (bloco C)

Quem tem coroa (o monarca do Brasil e quem é soberano da ilha que fundou) escolhe como ela recebe: o salário da Casa Real, uma parte dos impostos ou a taxa da coroa. A dotação é a renda de quem reina, paga pelo tesouro ou pela ilha, e a aprovação anda para mais baixo com a parte dos impostos e mais ainda com a taxa. 179 vidas tiveram coroa (todas as vidas do túnel, com as de origem escolhida e as dinastias):

| Forma | Anos de coroa | Dotação por ano (média) | Quedas por 100 anos |
|---|---|---|---|
| salário da Casa Real | 3966 | R$ 8,7 milhões | 0,3 |
| parte dos impostos | 773 | R$ 1,1 bilhão | 0,6 |
| taxa da coroa | 1777 | R$ 19 bilhões | 0,5 |

A ilha: 28 vidas fundaram ou herdaram uma. População no fim: p10 1518, mediana 2561, p90 3743.

| Portão | Situação | Valor |
|---|---|---|
| A taxa da coroa tem preço: por ano de coroa, ela cai mais com a taxa do que com o salário | ✅ | 0,5 quedas por 100 anos com a taxa (1777 anos) × 0,3 com o salário (3966 anos) |
| A ilha vive: a população de toda ilha andou desde a fundação, e a taxa da coroa a esvazia | ✅ | 28 ilhas; mediana de 2633 habitantes sem a taxa (19) e 1470 com 5 anos ou mais de taxa (4) |
| Toda dotação tem coroa por trás: nenhum real dela para quem não reina | ✅ | 0 vidas |

## O Estado pesquisa (bloco D)

Quem governa decide quanto do orçamento vai para a ciência: cortada, regular ou prioridade (de 0,3% a 0,9% do PIB, pagos pelo Tesouro). A tecnologia do país anda devagar para onde a ciência e a escola levam e volta como crescimento, saúde pública e tração das empresas. Nas vidas sorteadas:

| Ciência | Anos | A tecnologia por ano |
|---|---|---|
| cortada | 195531 | -0,71 |
| regular | 308892 | -0,04 |
| prioridade | 215185 | +0,75 |

A tecnologia ao morrer: p10 39,7, mediana 49,9, p90 60,5. Descobertas por 100 vidas: a cura 23,7, o satélite 23,9, a patente 22,6; 35,3% das vidas veem uma. A fuga de cérebros: 35,5% das vidas.

| Portão | Situação | Valor |
|---|---|---|
| A ciência paga vira tecnologia: com a prioridade, a tecnologia do país sobe; com a ciência cortada, cai | ✅ | cortada -0,71 por ano (195531 anos) · regular -0,04 por ano (308892 anos) · prioridade +0,75 por ano (215185 anos) |
| O país termina diferente: a tecnologia ao morrer tem p90 − p10 ≥ 10 pontos | ✅ | p10 39,7 · mediana 49,9 · p90 60,5 |
| A descoberta acontece e tem porquê: em 10% a 70% das vidas, e ≥ 60% delas apontam a decisão que pôs a ciência como prioridade | ✅ | 35,3% das vidas; 91,5% de 7021 descobertas com a decisão de causa |

## A defesa (bloco E)

Quem governa decide a defesa (desmobilizada, regular ou reforçada) e encomenda sistemas de armamento, que vão para a dívida na hora e somam à capacidade quando chegam. A capacidade das Forças Armadas dissuade: com um país que sanciona e anda frio, a guerra pode começar, e a chance dobra a cada 15 pontos abaixo de 50. Nas vidas sorteadas:

| Defesa | Anos | A capacidade por ano |
|---|---|---|
| desmobilizada | 206702 | -0,79 |
| regular | 304287 | -0,00 |
| reforçada | 208619 | +0,77 |

A capacidade ao morrer: p10 42,3, mediana 49,8, p90 58,2. Encomendas por 100 vidas: 7,3 (683 entregas). Guerras por 100 vidas: 4,2, em 4,1% das vidas; acabaram em vitória 87, derrota 134 e cessar-fogo 190, com 3,5 anos em média. Pedidos de paz: 2; convocações: 95; 0,3% das vidas voltaram da guerra com a marca.

| Portão | Situação | Valor |
|---|---|---|
| A defesa paga vira capacidade: com a defesa reforçada, a capacidade sobe; desmobilizada, cai | ✅ | desmobilizada -0,79 por ano (206702 anos) · regular -0,00 por ano (304287 anos) · reforçada +0,77 por ano (208619 anos) |
| A guerra é rara e tem porquê: em 0,5% a 8% das vidas, e ≥ 70% dos começos apontam a decisão que esfriou a relação | ✅ | 4,1% das vidas; 85,8% de 424 guerras com a decisão de causa |
| A capacidade dissuade: nos anos de ameaça, a guerra começa mais com o quartel abaixo de 60 do que acima | ✅ | quartel fraco: 3,6% de 7278 anos · forte: 2,5% de 6518 anos |
| A guerra custa: o crescimento nos anos de guerra fica ≥ 1,5 ponto abaixo do dos anos de paz | ✅ | -2,68% em 1474 anos de guerra · 1,04% nos de paz |
| Toda guerra acaba: nenhuma passa do oitavo ano | ✅ | a mais longa: 8 anos |

## O poder que passa (bloco F)

A coroa, o Regime e a ilha passam a quem continua a história: em vida (o pai ou a mãe que reinava morre) e na herança (seja quem for que herde), agora ou aos 18, e quem governava espera a resposta, sem interregno. Quem tem cargo vive dele, e o poder também se toma: o golpe, o autogolpe, a emenda e a coroa restaurada. Nas vidas sorteadas, nas de origem escolhida e nas gerações das dinastias (com 80 dinastias que nascem na família real ou no Regime):

Sucessões que chegaram a quem tinha 18 anos ou mais: 402 em vida (100,0% com resposta) e 106 na herança (100,0%). De 109 herdeiros que começaram na fila, 66,1% reinaram.

| Jogada | Tentativas | Deram certo | Por estratégia (tentativas nas vidas sorteadas) |
|---|---|---|---|
| Tomar o poder (liderar os quartéis ou financiar os generais) | 28 | 53,6% | primeira 0 · cautelosa 0 · arriscada 0 · aleatoria 1 |
| Fechar o Congresso (o autogolpe de quem é presidente) | 59 | 55,9% | primeira 0 · cautelosa 0 · arriscada 4 · aleatoria 1 |
| Mudar a Constituição para mais um mandato | 2 | 100,0% | primeira 0 · cautelosa 0 · arriscada 0 · aleatoria 0 |
| Restaurar a monarquia no plebiscito | 56 | 28,6% | primeira 0 · cautelosa 0 · arriscada 0 · aleatoria 0 |

| Portão | Situação | Valor |
|---|---|---|
| A coroa passa: toda coroa, Regime ou ilha que chega a quem joga com 18 anos ou mais tem resposta, em vida e na herança (≥ 20 casos de cada) | ✅ | em vida 100,0% de 402 · na herança 100,0% de 106 |
| O poder se toma, e é aposta: golpes e autogolpes são tentados (≥ 20 vezes) e dão certo em 15% a 85% das tentativas | ✅ | 87 tentativas, 55,2% deram certo |

## A rede (missão Ω1)

As pessoas passam a ter identidade: o amor que vai embora vira ex, os irmãos nascem e vivem ao fundo, o colega e o chefe vêm com o trabalho (`docs/auditoria-omega.md`). Nas vidas sorteadas, cada vida tem em média 19,0 pessoas diferentes, 0,31 ex, 1,58 irmãos (0,86 nascidos depois de quem joga) e 9,12 pessoas do trabalho.

| Portão | Situação | Valor |
|---|---|---|
| A rede vive: ≥ 25% das vidas têm um ex e ≥ 60% têm um irmão | ✅ | ex em 26,8% · irmão em 80,5% |
| As pessoas da rede contam a vida: ≥ 3 entradas visíveis por vida com um irmão, um ex, o colega ou o chefe | ✅ | 5,4 entradas por vida, com 19,0 pessoas por vida |
| A mesma pessoa muda de papel: o ex que volta, o colega que vira amigo e o romance do trabalho acontecem (≥ 10 vezes cada) | ✅ | ex que voltou 15 · colega que virou amigo 56 · romance do trabalho 48 |

## Os verbos sociais (missão Ω2)

Quando a resposta é de uma pessoa, ela decide pelo estado e pela memória dela e diz por quê (`decisao.ts`); o empréstimo entre pessoas é uma promissória, com parcela, atraso, quitação e calote (`promissorias.ts`). Nas vidas sorteadas: 17,2 respostas por vida, sim em 46,8%, e 58,7% delas com o porquê apontando um ano anterior.

| Portão | Situação | Valor |
|---|---|---|
| A pessoa decide: ≥ 60% das vidas têm um pedido respondido por alguém, e o sim fica entre 30% e 80% das respostas | ✅ | 78,2% das vidas · 17,2 respostas por vida · sim em 46,8% |
| O porquê cita o passado: ≥ 25% das respostas dizem a lembrança que pesou ("…, aos 31") ou a dívida em aberto | ✅ | 58,7% das respostas |
| O empréstimo entre pessoas acontece e acaba dos dois jeitos: em ≥ 10% das vidas, e dos que acabam, ≥ 50% quitados e ≥ 3% em calote | ✅ | em 40,1% das vidas (19555 empréstimos: 19396 pegos, 159 feitos) · 15156 quitados, 1931 calotes, 5141 parcelas atrasadas |

## Os projetos (missão Ω3)

Quem joga declara o que quer da vida; as etapas são condições do estado, e o fim vai para o livro com o começo de causa (`projetos.ts`). Por projeto, começados / conquistados: sair_das_dividas 1905 / 1584 · casa_propria 3979 / 2359 · ter_um_filho 1765 / 1395 · negocio_proprio 6973 / 47 · reparar_relacao 312 / 37 · cuidar_da_saude 3515 / 59 · primeiro_milhao 3311 / 2640 · casar 2869 / 1218 · diploma 3453 / 764 · estrela 682 / 253 · imperio 873 / 17 · presidencia 1419 / 34 · familia_grande 704 / 154 · amor_da_vida 727 / 407 · fortuna 1048 / 89 · lugar_no_mundo 993 / 1081 · volta_ao_mundo 1305 / 50 · os_netos 370 / 37.

| Portão | Situação | Valor |
|---|---|---|
| Os planos existem: ≥ 40% das vidas começam um plano | ✅ | 74,5% das vidas · 3,62 planos por vida |
| Os planos acabam dos dois jeitos: dos que acabam, as conquistas ficam entre 20% e 80% | ✅ | 12225 conquistas, 24821 prazos vencidos, 6623 desistências, 125 sem tempo (conquista em 27,9%) |
| Todo plano acontece: cada um é começado e conquistado em alguma vida | ✅ | 18 de 18 |

## Os segredos (missão Ω4)

Quem joga esconde coisas de alguém; quem sabe pode contar pelos círculos (a família e o par, os amigos, os ex, o trabalho), e a notícia que chega ao alvo vira revelação, com quem contou e a causa (`segredos.ts`). Por tema, nascidos / contados ao alvo: caso 33 / 5 · divida 66 / 5 · festa 801 / 7 · esquema 554 / 102.

| Portão | Situação | Valor |
|---|---|---|
| Os segredos existem: ≥ 15% das vidas guardam um | ❌ | 13,8% das vidas · 0,15 por vida |
| A notícia corre: um boato (alguém que soube pela boca de outro) para cada 4 segredos ou mais | ✅ | 541 boatos para 1454 segredos · 119 chegaram a quem não devia · 55 chantagens |
| Os segredos acabam de todo jeito: contados, descobertos, confessados e calados, cada um em ≥ 5% dos que acabam | ✅ | contados 7,3% · descobertos 58,1% · confessados 21,3% · calados 13,3% (de 1447) |
| Todo segredo chega a quem não devia: cada tema nasce e é contado ao alvo em alguma vida | ✅ | 4 de 4 |

## Os capítulos (missão Ω5)

A peneira lê o livro de cada vida e reconhece os arcos com começo e fim, que a linha do tempo e o cartão mostram (`capitulos.ts`).

| Portão | Situação | Valor |
|---|---|---|
| A vida tem capítulos: ≥ 50% das vidas têm um arco reconhecido no livro | ✅ | 72,4% das vidas · 1,59 por vida · 19,1% com dois tipos ou mais |
| Todo tipo de capítulo acontece (o plano, o segredo, a volta, o calote, o favor e as pazes) | ✅ | plano 12348 · segredo 1136 · volta 14 · calote 1931 · favor 428 · pazes 42 |

## O caminho e o ritmo (missão Ω6)

A variedade das vidas medida pela estrutura causal (as causas dos pontos de virada e os capítulos, ao lado da assinatura do destino), os elos de causa distintos e o ritmo: depois de um ano pesado, as histórias leves ganham a vez (`diretor.ts › ritmoDoAno`).

| Portão | Situação | Valor |
|---|---|---|
| O caminho varia mais que o destino: as assinaturas do caminho (as causas dos pontos de virada, com a escolha, os capítulos e o arco do sonho) passam as do destino | ✅ | caminho 867 (sem o arco do sonho, 600) · destino 518 por 1.000 vidas · 67,3 elos causais por vida, 5433 distintos no túnel |
| A vida respira: depois de um ano pesado, o seguinte também é pesado em ≤ 10% das vezes | ✅ | 6,7% de 49540 anos pesados |

## O capitalismo com rosto (bloco H6)

A concorrente da empresa que quem joga cuida de perto tem nome e dono, e o gestor que chega com a empresa grande propõe a jogada do ano pelo jeito dele (diretoria.ts). Avisos do gestor que tinha razão: 23; gestores que foram para a concorrência: 1.

| Portão | Situação | Valor |
|---|---|---|
| A concorrência tem rosto: ≥ 60% de quem abre empresa conhece a rival pelo nome | ✅ | 100,0% |
| O rival que já era da vida (um ex, um amigo) existe: ≥ 1% de quem abre empresa | ✅ | 1,95% |
| O gestor chega em 15% a 40% das vidas com empresa | ✅ | 22,7% |
| Das propostas do gestor, as seguidas ficam entre 30% e 70% | ✅ | 48,8% de 1548 |
| Seguir o gestor não domina: o patrimônio mediano de quem mais seguiu fica abaixo de 1,5 vez o de quem mais recusou | ✅ | R$ 43 milhões contra R$ 48 milhões (142 e 148 vidas) |

## O capitalismo vivo (missão Capitalismo vivo)

Nos setores em que o grupo produz, a concorrência é feita de empresas de verdade (concorrentes.ts), que rodam o mesmo negócio e decidem sozinhas. Vidas com concorrente de verdade: 60,4%; concorrentes que quebraram: 1222; compras que preservaram a comprada: 1715 (o Cade: livre 1715). Filiais lá fora: 199. A diretoria com carta branca, sozinha (I-178): 6899 unidades construídas, 131 filiais lá fora e 66 concorrentes compradas. A dupla do valor (I-179 a I-181): contratada em 40 vidas, dirigiu 465 anos; as CEOs pediram e levaram 31 vezes e ouviram não 350; 148 negócios comprados na baixa, 39 vendidos; o caixa aplicado rendeu R$ 59 bilhões. Unidades construídas pela folha: 394; anos com decisão de conselho: 24134; lançamentos de produto: 10979; campanha paga à mídia do grupo: R$ 234 bilhões. O peso do grupo no PIB, pelo valor adicionado, entre as vidas que pesaram: mediana 0,0700%, máximo 0,78%.

## O mundo à vista (I-170 a I-173)

Todo jogador vê o próprio lugar no país (lugar.ts): a linha do nascimento e, a partir dos 18, a faixa nova, a queda com causa e a volta. Vidas com alguma linha do lugar ou do grupo depois do nascimento: 78,1%; linhas por vida: 1,75 (douradas: 0,56).

| Nasceu em ↓ · terminou em → | a metade de baixo | a metade de cima (até os 10%) | o 1% e acima |
|---|---|---|---|
| a metade de baixo (3258 vidas) | 3,8% | 52,0% | 44,1% |
| a metade de cima (até os 10%) (4507 vidas) | 1,7% | 48,4% | 49,9% |
| o 1% e acima (2235 vidas) | 0,0% | 21,8% | 78,1% |

Os grandes do país (I-173): a pessoa mais rica e a maior empresa trocaram de lugar, com notícia, 1,78 vezes por vida.

Vidas que chegaram a cada marco: milesimo do mercado 138 · grupo mil 83 · grupo la fora 75 · entre os mais ricos 32 · centesimo do mercado 31 · grupo dez mil 23 · grupo cem mil 8 · entre as maiores 5 · grupo um milhao 1 · o mais rico do pais 1.

## O sonho da vida (bloco S1)

Aos 15, a pergunta do que quer da vida (a estrela, o império, o topo do país); no primeiro namoro sério, a do amor (a casa cheia, o amor para a vida toda). Cada sonho é um projeto com cenas próprias e um fim que o cartão conta.

| Portão | Situação | Valor |
|---|---|---|
| Quase toda vida sonha: ≥ 60% das vidas que chegam aos 20 têm um sonho | ✅ | 93,3% |
| O sonho não é garantido: dos sonhos que acabaram, os realizados ficam entre 10% e 70% | ✅ | 14,8% de 14345 |
| Todo sonho se realiza em alguma vida | ✅ | 9 de 9 (amor_da_vida 407, estrela 253, familia_grande 154, fortuna 89, imperio 17, lugar_no_mundo 1081, os_netos 37, presidencia 34, volta_ao_mundo 50) |

## O segundo ato (bloco S2)

O sonho realizado traz o dia do sonho (a cena do topo); o fim de qualquer sonho traz, no ano seguinte, a pergunta do que vem depois; e a segunda metade da vida tem sonhos próprios (a fortuna, o lugar no mundo, a volta ao mundo, os netos).

| Portão | Situação | Valor |
|---|---|---|
| O dia do sonho chega: ≥ 95% dos sonhos realizados (os que têm a cena) vivem o dia do sonho | ✅ | 98,0% de 865 |
| Depois do sonho, a pergunta: ≥ 50% dos sonhos que acabaram chegam ao "e agora?" ou ao "sonho que ficou" | ✅ | 87,1% de 14345 |
| A segunda metade tem direção: ≥ 50% dos anos dos 50 em diante com um sonho de pé (eram 30%) | ✅ | 56,5% |

## O sonho que passa adiante (bloco S3)

O sonho que não veio pode ser contado a quem vem depois: o filho mais velho o carrega, e quem continua a história começa a vida com ele de pé. Medido nas gerações das dinastias.

| Portão | Situação | Valor |
|---|---|---|
| O sonho passa adiante: alguma geração herdeira começa a vida com o sonho de quem veio antes (≥ 2% das herdeiras) | ✅ | 38,4% de 393 gerações herdeiras (8 gerações passaram um sonho adiante) |
| O sonho herdado se realiza em alguma vida | ✅ | 5 de 151 |

## A sorte grande e o efeito borboleta (bloco S4)

A oportunidade depende do sonho e do caminho percorrido. A oficina e a repórter só voltam por uma escolha. O menu e o cartão mostram até três histórias distintas de três a cinco cenas ligadas pelo livro.

| Portão | Situação | Valor |
|---|---|---|
| A sorte grande aparece e chega no máximo uma vez por vida | ✅ | 277 vidas, 0 com repetição |
| Toda volta aponta a oportunidade que a causou | ✅ | 165 de 165 |
| Efeito borboleta em pelo menos 80% das vidas | ✅ | 99,7% (9974 vidas) |

## A cantiga e o bolo de sábado (bloco S5)

Nas dinastias de origem sorteada, o túnel compara o ano e a escolha do anúncio com a abertura da vida seguinte quando quem deu a notícia herda diretamente. A cena espera a criança completar sete anos. A aula depende de uma escolha e do vínculo dois anos depois.

| Portão | Situação | Valor |
|---|---|---|
| O primeiro neto é anunciado no máximo uma vez por vida | ✅ | 0 repetições em 10000 vidas |
| Quem deu a notícia e herdou mantém a criança, o ano e a lembrança | ✅ | 23 de 23 passagens |
| As duas lembranças voltam e alguém ensina o que aprendeu | ✅ | 17 cantigas, 7 receitas, 23 aulas |

## De quem é a receita? (bloco S6)

Nas vidas de origem sorteada, a banca e o café do bairro precisam apontar para a aula do mesmo filho. Uma cobrança de autoria precisa apontar para quem tomou o crédito na placa ou na foto.

| Portão | Situação | Valor |
|---|---|---|
| Há convites aceitos e recusados | ✅ | 2788 aceites, 1119 recusas |
| Os filhos dão os dois destinos à receita | ✅ | 144 bancas, 445 cafés |
| As iniciativas e as cobranças têm a origem, a pessoa e o intervalo corretos | ✅ | 63 cobranças, 0 erros |
| Pedir desculpas pode dar certo ou não | ✅ | 30 perdões, 4 recusas |

## A bolsa de verdade (bloco H7)

A empresa na bolsa emite ações (o dinheiro vai para o caixa e a parte de quem joga encolhe), recompra a maioria e toma a concorrente numa oferta hostil, sem pedir ao dono; sem a maioria, alguém pode comprar o controle dela.

| Portão | Situação | Valor |
|---|---|---|
| A oferta hostil acontece: ≥ 0,1% das vidas tentam tomar a concorrente na bolsa | ✅ | 0,17% |
| A oferta hostil nem sempre passa: das ofertas, as que passam ficam entre 30% e 85% | ✅ | 71,4% de 21 |
| Quem perde a maioria na bolsa pode perder a empresa: a oferta contra quem joga acontece (≥ 0,05% das vidas) | ✅ | 0,14% das vidas · recomprou 1, vendeu 0, brigou 15 |
| Emitir ações acontece: ≥ 0,2% das vidas | ✅ | 0,30% (recompras: 0) |

## O ano em etapas (fatia 1.3)

O ano é uma lista de 30 etapas, cada uma com o que lê e escreve declarado (`manifesto.ts › ETAPAS_DO_ANO`); `test/ano.test.ts` joga vidas com um gravador e falha se uma etapa lê ou escreve o que não declarou. Pelas declarações, cada etapa lê o valor deste ano do que uma etapa anterior escreveu, e o do ano passado do que vem depois dela. A CPU é a de uma amostra de 240 vidas rodada sozinha, depois das outras (que rodam em 4 trabalhadores); o livro, o que cada etapa deixa no save, em 1 jogador de cada 10.

| Etapa | CPU por vida | Da CPU | Livro por vida | Lê deste ano, de | Lê do ano passado, de |
|---|---|---|---|---|---|
| exterior (o mundo lá fora: a economia de cada país, a relação, sanções e acordos) | 2,20 ms | 1,2% | 33,3 KB | — | guerra, pais, moeda, pesquisa, empresa, frentes, poder, coroa, iniciativas, diretor |
| guerra (a defesa: o armamento encomendado chega, e a guerra começa, segue ou acaba) | 0,61 ms | 0,3% | 0,0 KB | exterior | pais, moeda, pesquisa, empresa, frentes, personagens, poder, coroa, iniciativas, diretor |
| pais (o país: as estatísticas, a eleição, quem governa, a fase do ciclo e o calote) | 5,99 ms | 3,2% | 66,1 KB | exterior, guerra | moeda, pesquisa, economia, empresa, frentes, bens, tesouro, dividas, promissorias, personagens, carreira, poder, coroa, regras, iniciativas, diretor |
| moeda (o dinheiro: a inflação que vai para quem emitiu, o caixa do governo, o câmbio, o crédito dos bancos e a emissão do Banco Central) | 0,56 ms | 0,3% | 32,5 KB | guerra, pais | empresa, frentes, bens, tesouro, dividas, personagens, regras, iniciativas, diretor |
| setores (a terra de cada região (a seca, a cheia, a safra, a epidemia) e os mercados de cada setor: a obra que fica pronta, a procura do ano e o preço que decide a obra do ano que vem) | 2,44 ms | 1,3% | 100,5 KB | pais | pesquisa, empresa, frentes, iniciativas, diretor |
| pesquisa (a pesquisa: a tecnologia do país vira descoberta (a cura, o satélite, a patente) ou fuga de cérebros, e o que se inventou, somado, muda a época) | 1,50 ms | 0,8% | 8,9 KB | guerra, pais | empresa, frentes, poder, coroa, iniciativas, diretor |
| mercado (o mercado do ano: quanto cada classe de investimento rendeu) | 0,55 ms | 0,3% | 18,9 KB | pais | iniciativas, diretor |
| economia (a economia de quem joga: inflação, juros, salário, imposto, gastos) | 1,81 ms | 1,0% | 29,5 KB | pais, setores, mercado | empresa, frentes, bens, tesouro, dividas, promissorias, personagens, trabalho, carreira, poder, coroa, iniciativas, diretor |
| empresa (as empresas: o negócio do ano (vendas, custos, imposto, caixa, dividendos, obra), os empregos da cidade e a quebra) | 10,08 ms | 5,4% | 58,5 KB | tudo o que veio antes | frentes, bens, tesouro, dividas, promissorias, privacao, corpo, personagens, trabalho, carreira, poder, coroa, padrao, projetos, segredos, lugar, regras, morte, amor, iniciativas, diretor |
| frentes (as frentes: o bônus de quem é dono, a pesquisa, as operações lá fora, o espaço, os ministérios, as licitações e os planos das pessoas) | 11,47 ms | 6,1% | 25,1 KB | tudo o que veio antes | bens, tesouro, dividas, promissorias, privacao, corpo, personagens, trabalho, carreira, poder, coroa, padrao, projetos, segredos, lugar, regras, morte, amor, iniciativas, diretor |
| bens (os bens: valor, manutenção, aluguel e o financiamento) | 1,39 ms | 0,7% | 16,9 KB | pais, moeda, mercado, economia, empresa, frentes | tesouro, dividas, promissorias, personagens, trabalho, carreira, poder, coroa, regras, iniciativas, diretor |
| tesouro (os títulos do Tesouro: o cupom do ano e o que venceu) | 0,30 ms | 0,2% | 2,8 KB | pais, moeda, economia, empresa, frentes, bens | dividas, promissorias, personagens, carreira, regras, iniciativas, diretor |
| dividas (as dívidas: a parcela do acordo, o limite, o que caduca e o nome) | 0,36 ms | 0,2% | 0,3 KB | pais, moeda, economia, empresa, frentes, bens, tesouro | promissorias, personagens, trabalho, carreira, poder, coroa, regras, iniciativas, diretor |
| promissorias (os empréstimos entre pessoas: a parcela, o atraso que magoa, a quitação e o calote) | 0,35 ms | 0,2% | 2,4 KB | pais, economia, empresa, frentes, bens, tesouro, dividas | personagens, carreira, segredos, iniciativas, diretor |
| privacao (a privação: o buraco que nem o crédito cobriu) | 0,05 ms | 0,0% | 0,0 KB | economia, empresa | corpo, personagens, projetos, iniciativas, diretor |
| corpo (o corpo e o humor de quem joga: idade, escola, marcas, dívida pesada, conforto) | 2,20 ms | 1,2% | 24,7 KB | guerra, pais, pesquisa, economia, empresa, frentes, bens, tesouro, dividas, promissorias, privacao | personagens, trabalho, carreira, poder, coroa, projetos, segredos, lugar, morte, iniciativas, diretor |
| personagens (a família e os amigos: saúde, vínculo, dinheiro, trabalho, morte) | 8,04 ms | 4,3% | 88,9 KB | exterior, guerra, pais, moeda, setores, pesquisa, mercado, economia, empresa, frentes, bens, tesouro, dividas, promissorias, privacao, corpo | trabalho, carreira, poder, coroa, projetos, segredos, lugar, regras, morte, iniciativas, diretor |
| trabalho (o trabalho de quem joga: salário e demissão) | 0,26 ms | 0,1% | 1,6 KB | pais, setores, pesquisa, economia, empresa, frentes, bens, tesouro, dividas, promissorias, personagens | carreira, poder, coroa, morte, iniciativas, diretor |
| carreira (a faculdade (notas, mensalidade, o último aviso) e a carreira: promoção, fama e o fim da carreira) | 0,50 ms | 0,3% | 4,1 KB | guerra, pais, pesquisa, economia, empresa, frentes, bens, tesouro, dividas, promissorias, corpo, personagens, trabalho | poder, coroa, padrao, projetos, segredos, morte, amor, iniciativas, diretor |
| poder (o poder: influência, popularidade, mandato e queda) | 3,69 ms | 2,0% | 4,7 KB | guerra, pais, pesquisa, economia, empresa, frentes, bens, tesouro, dividas, promissorias, personagens, trabalho, carreira | coroa, morte, iniciativas, diretor |
| coroa (a coroa: a ilha anda e quem tem coroa recebe a dotação da forma) | 0,12 ms | 0,1% | 0,0 KB | guerra, pais, pesquisa, empresa, frentes, trabalho, carreira, poder | iniciativas, diretor |
| padrao (o padrão de vida: a conta que chega quando a reserva acaba) | 0,05 ms | 0,0% | 0,0 KB | pais, economia, empresa, bens, tesouro, dividas, promissorias, personagens, carreira | iniciativas, diretor |
| projetos (os projetos: a meta alcançada vira conquista, o prazo passado vira fracasso) | 1,91 ms | 1,0% | 2,6 KB | tudo o que veio antes | segredos, lugar, regras, morte, amor, iniciativas, diretor |
| segredos (os segredos: quem sabe pode contar, e a notícia que chega ao alvo agenda a revelação; o rastro dos crimes e a intimação) | 2,92 ms | 1,5% | 0,3 KB | tudo o que veio antes | lugar, regras, morte, amor, iniciativas, diretor |
| lugar (o lugar no país e os marcos do grupo: a faixa nova, a volta e a queda, com o porquê) | 3,91 ms | 2,1% | 1,6 KB | exterior, guerra, pais, moeda, setores, pesquisa, mercado, economia, empresa, frentes, bens, tesouro, dividas, promissorias, personagens, carreira, projetos, segredos | morte, iniciativas, diretor |
| regras (fecha as regras do ano numa entrada invisível do livro) | 3,80 ms | 2,0% | 18,1 KB | exterior, guerra, pais, moeda, setores, pesquisa, mercado, economia, empresa, frentes, bens, tesouro, dividas, promissorias, privacao, corpo, personagens, trabalho, carreira, poder, coroa, projetos, segredos, lugar | morte, iniciativas, diretor |
| morte (a morte: a do corpo e a da violência) | 0,85 ms | 0,5% | 0,4 KB | guerra, pais, setores, pesquisa, economia, empresa, frentes, bens, tesouro, dividas, promissorias, privacao, corpo, personagens, trabalho, carreira, poder, coroa, projetos, segredos, lugar | iniciativas, diretor |
| amor (o amor que aparece e o namoro que esfria) | 0,16 ms | 0,1% | 0,0 KB | empresa, frentes, promissorias, corpo, personagens | iniciativas, diretor |
| iniciativas (o que os personagens resolvem fazer (o conteúdo)) | 28,21 ms | 15,0% | 2,3 KB | tudo o que veio antes | diretor |
| diretor (o storylet do ano, o agendado ou a linha curta (o conteúdo)) | 25,95 ms | 13,8% | 1,0 KB | tudo o que veio antes | — |
| fora das etapas (nascer, escolher, agir, operar e os robôs) | 65,95 ms | 35,0% | — | — | — |

O save de uma vida (amostra de 1040): mediana 324 KB, p90 408 KB, máximo 936 KB; o livro é 94,6% dele. A vida de quem herda começa um livro novo, então o save de uma dinastia é o da geração que está viva.

| Portão | Situação | Valor |
|---|---|---|
| O save de uma vida cabe no orçamento: o maior da amostra ≤ 1 MB | ✅ | 936 KB (mediana 324 KB, 1040 vidas) |
| A CPU por vida não passa de +10% da fatia 1.2 sem decisão registrada | ❌ | 188,18 ms (base 43,74 ms, teto 48,11 ms) |

## Os filhos (fatia 1.4a)

Um filho novo não toma o lugar de outro: cada um tem id próprio (`filho`, `filho2`…), vive o ano, e o conteúdo escrito para "filho" vale para qualquer um. Sem testamento, a herança se divide entre os filhos vivos.

| Filhos por vida | Nenhum | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Vidas | 32,6% | 48,8% | 16,5% | 2,1% | 0,1% |

Entre as vidas com filhos (67,4%), a média é de 1,31 filhos.

| Portão | Situação | Valor |
|---|---|---|
| Família de mais de um filho acontece, sem virar regra: entre 5% e 40% das vidas | ✅ | 18,7% |
| Herança dividida entre irmãos acontece: de quem tem filho para continuar, entre 5% e 50% tem irmãos | ✅ | 21,0% |

## Portões do incremento 1

| Portão | Situação | Valor |
|---|---|---|
| Saturação V5 ≤ 80% | ✅ | 51,2% (base 94,5%) |
| Assinaturas ≥ 1,5× a linha de base | ✅ | 899 (base 563, alvo 845) |
| Desvio da felicidade ≥ 1,3× a linha de base | ✅ | 10,22 (base 5,73, alvo 7,45) |
| Toques por vida ≤ 480 (subiu no incremento 4: três ações escolhidas por ano) | ❌ | 526,8 (base 110,8, teto 480) |

## Portões do incremento 2

| Portão | Situação | Valor |
|---|---|---|
| O mundo nos pontos de virada ≥ 2× (o mundo reage) | ✅ | 10,4% (base 2,9%, alvo 5,8%) |
| Do quintil mais pobre ao mais rico ≥ 1,5× | ✅ | 11,6% (base 3,0%, alvo 4,5%) |
| Do quintil mais rico ao mais pobre ≥ a linha de base (era 1,5× até o incremento 2) | ✅ | 4,5% (base 3,0%) |
| Mobilidade nem determinista nem aleatória (Spearman entre 0,3 e 0,7) | ✅ | 0,33 |
| Saturação V20 ≤ 95% | ✅ | 82,9% (base 95,9%) |
| Assinaturas sem regressão | ✅ | 899 (base 893) |
| CPU por vida ≤ 30 ms | ❌ | 188,18 ms (base 14,5 ms) |

## Portões do incremento 3

| Portão | Situação | Valor |
|---|---|---|
| Herdeiro possível em ≥ 40% das vidas (a dinastia é comum, não rara) | ✅ | 84,0% |
| Dinastias que chegam à 3ª geração ≥ 25% | ✅ | 67,3% (168 dinastias, média de 3,3 gerações) |
| A herança importa sem decidir tudo (Spearman entre gerações entre 0,3 e 0,8) | ❌ | 0,89 (393 heranças) |
| O perfil importa: em 30 anos, o arrojado rende mais na mediana e perde mais no pior caso (laboratório de R$ 100 mil) | ✅ | mediana R$ 274 mil / R$ 379 mil / R$ 688 mil; p10 R$ 227 mil / R$ 183 mil / R$ 128 mil |
| Sem teto de milhões: ≥ 0,5% de quem nasce sem fortuna passa de R$ 100 milhões | ✅ | 1,73% (p99 R$ 171 milhões, maior R$ 5,4 bilhões) |
| Bilionário feito existe e é raro: entre 0,02% e 1% de quem nasce sem fortuna | ✅ | 0,17% |
| Empresa tem risco de verdade: quebram entre 15% e 55% de quem abre | ✅ | 31,8% de 60,4% das vidas que abriram empresa |
| Anos adultos sem acontecimento ≤ 20% (era 30%) | ✅ | 7,5% |
| Saturação V20 sem regressão (≤ 95%) | ✅ | 82,9% |
| Assinaturas sem regressão (≥ 918) | ❌ | 899 |
| Toques por vida ≤ 480 (três ações escolhidas por ano, cada uma em dois toques) | ❌ | 526,8 |
| CPU por vida ≤ 30 ms | ❌ | 188,18 ms |

## Portões do incremento 5 (brincar de deus)

504 vidas que nascem bilionárias ou trilionárias (63 por classe e estratégia), além das sorteadas e das dinastias.

| Portão | Situação | Valor |
|---|---|---|
| Toda jogada acontece em alguma vida | ✅ | 26 de 26 |
| Quem nasce com fortuna brinca de deus: ≥ 60% das vidas fazem uma jogada | ✅ | 95,8% (9,6 jogadas por vida, 378 vidas) |
| O mundo responde: ≥ 50% das jogadas causam um acontecimento depois | ✅ | 78,3% de 3629 jogadas |

- **Jogadas mais feitas pelos robôs:** Inventar um desafio (347), Patrocinar o Carnaval (331), A festa do século (308), Testar um jeito de morar (292), Testar uma ideia no bairro (290), Guardar o que se perde (252), Uma estátua sua (205), Pix para a cidade inteira (199), Um conselho que diz não (161), Bancar um presidente (128), Uma fundação com seu nome (120), Uma equipe para desmontar (104), Pagar a cura de uma doença (96), Trazer a Copa do Mundo (93), Um mural de problemas (90), Um programa espacial (83), Tomar o poder (82), Bancar quem quer sair (75), Tornar-se dispensável (72), Fundar uma cidade (62), Restaurar a monarquia (60), Ficar no poder (56), Comprar a estatal (54), Salvar o país da crise (29), Fundar um país (25), Uma colônia em Marte (15).
- **Mortes numa jogada (a caminho da Lua ou de Marte):** 2 de 504 vidas.

## Portões do incremento 6 (quem manda na empresa e o porquê)

| Portão | Situação | Valor |
|---|---|---|
| Quem manda é decisão: ≥ 30% de quem morre com empresa de R$ 1 milhão mudou a dependência numa escolha | ✅ | 41,3% de 2014 vidas |
| As duas histórias existem: entre quem morre com empresa de R$ 15 milhões, ≥ 10% delegou (dependência ≤ 30) e ≥ 10% centralizou (≥ 60) | ✅ | 24,5% delegaram, 63,9% centralizaram (538 vidas) |
| O porquê à vista: ≥ 20% dos acontecimentos mostram a causa de um ano anterior | ✅ | 44,3% (70,4 por vida) |

- **Jogadas na empresa mais feitas pelos robôs:** Um conselho que diz não (631), Bancar quem quer sair (293), Uma equipe para desmontar (270), Um mural de problemas (265), Tornar-se dispensável (180).
- **Na morte de quem manda:** a empresa perde em média 25,8% do valor; dependência p10 / mediana / p90: 19 / 80 / 80.

## Portões do incremento 7 (as crises acabam, a vida começa sua)

| Portão | Situação | Valor |
|---|---|---|
| Toda crise acaba: 99% duram até 8 anos | ❌ | mediana 2, p99 9, maior 15 anos (14957 crises) |
| Cada vida começa diferente: ≥ 800 começos distintos por 1.000 vidas (histórias até os 6 anos, com a escolha) | ✅ | 986 |
| Decidir desde cedo: ≥ 80% das vidas têm 2 decisões ou mais antes dos 5 anos | ✅ | 100,0% |
| A infância volta: ≥ 30% das vidas têm algo dos 5 aos 12 causado pelos anos até os 4 | ✅ | 61,2% |

## Portões do incremento 8 (o país vivo)

| Portão | Situação | Valor |
|---|---|---|
| As fases têm o tamanho de um Brasil que envelhece: normal 45–72%, aquecida 15–30%, recessão 7–22%, crise 1–8% dos anos | ✅ | 51,7% / 24,9% / 18,3% / 5,1% |
| O país não pisca: até 18 viradas de fase a cada 70 anos | ✅ | 17,8 |
| Os governos se alternam: cada bloco governa de 12% a 40% dos anos, com 2 trocas ou mais por vida | ✅ | a frente popular 16,4%, o bloco liberal 13,3%, a aliança da ordem 14,2%, o centrão 14,5%, a corrente verde 12,7%, o bloco do trabalho 14,8%, a coalizão dos costumes 14,1%; 8,5 trocas por vida |
| A política muda o país: as 4 direções certas | ✅ | ✓ pobreza menor com a frente popular que com o bloco liberal (17,4% × 31,4%); ✓ violência menor com a aliança da ordem que com o bloco liberal (19,3 × 24,3); ✓ crescimento maior com o bloco liberal que com a frente popular (1,42% × 0,84%); ✓ dívida menor com a aliança da ordem que com o centrão (67% × 81% do PIB) |
| O país pesa no trabalho: com desemprego de 10,5% ou mais, a demissão é ≥ 2× mais provável do que com 6,5% ou menos | ✅ | 2,99% contra 0,80% por ano (45367 e 58054 anos de trabalho) |
| O voto aparece e conta: ≥ 1,5 voto por vida, e ≥ 25% dos votos ajudam a eleger quem ganha | ❌ | 0,69 votos por vida, 20,6% elegeram |
| Quem governa decide: no poder, a dívida sobe mais com a populista (arriscada) do que com a responsável (cautelosa), e ≥ 80% de quem governa reforma | ✅ | 1,98 × 0,78 pontos do PIB por ano (145 e 131 governos); 96,9% reformaram |
| A violência do país mata, e pouco: entre 0,5% e 6% das vidas | ✅ | 4,0% |

| Governo | Anos | Crescimento | Desemprego | Inflação | Dívida | Pobreza | Violência | Saúde | Educação | Aprovação |
|---|---|---|---|---|---|---|---|---|---|---|
| a frente popular | 127.416 | 0,8% | 8,2% | 5,2% | 79% | 17,4% | 17,2 | 58 | 56 | 53% |
| o bloco do trabalho | 115.302 | 1,2% | 8,5% | 5,1% | 79% | 21,9% | 20,8 | 47 | 50 | 54% |
| o centrão | 112.867 | 1,2% | 8,4% | 5,0% | 81% | 24,8% | 21,4 | 50 | 50 | 56% |
| a aliança da ordem | 110.373 | 0,7% | 8,5% | 5,5% | 67% | 29,3% | 19,3 | 50 | 43 | 52% |
| a coalizão dos costumes | 109.445 | 1,0% | 8,5% | 4,9% | 73% | 24,9% | 18,5 | 46 | 43 | 54% |
| o bloco liberal | 103.868 | 1,4% | 8,6% | 3,2% | 71% | 31,4% | 24,3 | 39 | 49 | 48% |
| a corrente verde | 99.230 | 0,9% | 8,1% | 4,9% | 66% | 24,7% | 21,2 | 53 | 55 | 47% |
| quem joga | 13.221 | 0,6% | 8,6% | 6,8% | 71% | 25,2% | 18,0 | 52 | 50 | 44% |
| o regime | 6.390 | 1,0% | 9,0% | 9,4% | 18% | 34,6% | 21,1 | 31 | 34 | 43% |

## Portões do incremento 9 (o grupo de empresas)

| Portão | Situação | Valor |
|---|---|---|
| O grupo existe: ≥ 10% de quem tem empresa chega a ter duas ou mais de uma vez | ✅ | 29,8% de 6984 vidas com empresa |
| Fundir e abrir o capital acontecem: ≥ 2% de quem tem empresa funde e ≥ 2% vai para a bolsa | ✅ | 5,8% fundiram, 2,6% abriram o capital |
| Centenas de subsidiárias são possíveis: um grupo de R$ 10 bilhões que compra uma concorrente por ano chega a 100 em até 10 anos | ❌ | nunca (26); nas vidas jogadas, o maior grupo teve 1035 (p99 41) |
| A mesa pesa: com várias empresas dependendo de quem tem talento, cada uma perde ≥ 0,5 ponto de tração | ✅ | 1,23 ponto em média (48757 empresas-ano) |
| Na bolsa, o valor anda com o mercado: a correlação de postos do crescimento com o humor da bolsa é ≥ 0,2 maior que a das fechadas | ✅ | 0,56 na bolsa (2966 empresas-ano) × 0,00 fechadas (184180); a linear, que os saltos enormes puxam: 0,47 × -0,00 |

## Portões do incremento 10 (o mundo lá fora)

| Portão | Situação | Valor |
|---|---|---|
| A crise lá fora chega aqui: ≥ 10% das viradas para recessão ou crise apontam a crise de um país de fora como causa | ✅ | 34,7% de 64179 viradas |
| O dólar anda e volta: p90 ≥ 1,3× o p10, com a mediana entre R$ 4 e R$ 6 | ✅ | p10 R$ 4,07 · mediana R$ 5,01 · p90 R$ 6,21 |
| O dólar pesa na inflação: nos anos em que ele sobe 10% ou mais, a inflação é ≥ 1 ponto maior do que nos anos em que cai 10% ou mais | ✅ | 6,2% × 4,0% |
| O dólar divide os setores: na alta do dólar, a empresa do agro cresce mais e a do comércio menos | ✅ | 0,44 no agro (4645 empresas-ano) × -0,43 no comércio (11778), por ponto de alta (fora da conta: 3 com dinheiro de fora do negócio) |
| Sanções e acordos acontecem e acabam: sanção em 5% a 40% das vidas, acordo em ≥ 30%, e ≥ 90% das sanções acabam em até 15 anos | ❌ | sanção em 41,3%, acordo em 60,8%; 94,5% das sanções acabam em até 15 anos (mediana 4, p90 10) |
| Toda sanção tem um porquê: ≥ 80% apontam a decisão que esfriou a relação (a posse de um governo, a tarifa, o ato de quem governa, uma escolha) | ✅ | 84,3% de 7035 sanções |
| Alinhar-se tem preço e abrir tem prêmio: as 2 direções certas | ✅ | ✓ a OCX sanciona mais com a aliança da ordem (amiga da rival dela) que com a frente popular (amiga dela) (2,22% × 0,12% por ano); ✓ mais acordos com a fronteira aberta (bloco liberal) que fechada (aliança da ordem) (1,56% × 0,18% por ano) |
| Quem governa decide lá fora: ≥ 50% de quem governa faz um ato, e romper traz sanção em até 5 anos em ≥ 30% dos casos, a visita de Estado em ≤ 5% | ✅ | 78,9% de 350 governos; sanção depois de romper 31,6%, depois da visita 1,2% (laboratório de 250 governos) |

| Governo | Anos | Sanções que começaram (por ano) | Acordos que começaram (por ano) |
|---|---|---|---|
| a frente popular | 127.416 | 0,17% | 2,90% |
| o bloco do trabalho | 115.302 | 0,27% | 0,82% |
| o centrão | 112.867 | 0,16% | 0,31% |
| a aliança da ordem | 110.373 | 2,27% | 0,18% |
| a coalizão dos costumes | 109.445 | 1,88% | 0,31% |
| o bloco liberal | 103.868 | 0,59% | 1,56% |
| a corrente verde | 99.230 | 0,18% | 2,50% |
| quem joga | 13.221 | 3,34% | 3,01% |
| o regime | 6.390 | 8,12% | 0,00% |

## Portões do bloco A (o país em números)

| Portão | Situação | Valor |
|---|---|---|
| Os números do país são plausíveis no fim da vida: IDH mediano entre 0,75 e 0,95, Gini mediano entre 0,42 e 0,6 e população mediana entre 150 e 230 milhões | ✅ | IDH 0,810, Gini 0,520, população 190 milhões |
| O país termina diferente de vida para vida: p90 − p10 ≥ 0,03 no IDH e no Gini | ✅ | IDH 0,774–0,853, Gini 0,473–0,564 |
| Os números viram história: cada uma das 5 histórias do país em números aparece em ≥ 2% das vidas | ❌ | pib_recorde 1,0% · desigualdade_no_jornal 0,8% · idh_muito_alto 0,9% · idh_em_queda 1,7% · pais_envelhece 2,3% |

| No fim da vida | p10 | mediana | p90 |
|---|---|---|---|
| IDH | 0,774 | 0,810 | 0,853 |
| Desigualdade (Gini) | 0,473 | 0,520 | 0,564 |
| População (milhões) | 178 | 190 | 202 |
| PIB per capita | R$ 88 mil | R$ 130 mil | R$ 190 mil |

## Life simulator

| Métrica | Valor |
|---|---|
| Saturação V5 / V20 (instâncias já vistas em vidas anteriores) | 51,2% / 82,9% |
| Saturação V5 contando as narrativas de regra (adoeceu, perdeu o emprego…) | 60,4% |
| Efeito da memória (aleatória, V5 sem → com memória) | 53,6% → 47,1% |
| Assinaturas de vida distintas por 1.000 vidas (sem a origem) | 899 (518) |
| Mobilidade: mesmo quintil da origem ao fim | 27,5% |
| Mobilidade: correlação de postos origem × fim (Spearman) | 0,33 |
| Do quintil mais pobre ao mais rico / do mais rico ao mais pobre | 11,6% / 4,5% |
| Patrimônio p90/p10 | 188,3× (p10 R$ 299 mil, p90 R$ 56 milhões) |
| Desvio-padrão da felicidade média da vida | 10,22 |
| Vidas com patrimônio negativo ao morrer | 0,8% |
| Mudanças de estado causadas pelo jogador | 41,2% |
| Toques por vida | 526,8 |
| Tempo de CPU por vida | 188,18 ms |
| Ações (fichas usadas) por vida | 159,2 |
| Mortes na família por vida | 5,8 |
| Pontos de virada que vêm do mundo (não do jogador) | 10,4% |

### Dinheiro e dinastia

| Métrica | Valor |
|---|---|
| Operações na carteira por vida (aplicar, resgatar, trocar o perfil) | 45,8 |
| Vidas que terminam com alguém para continuar a história | 84,0% (filho ou filha 62,0%, sobrinho ou sobrinha 19,1%, o par 2,5%, o amigo 0,4%) |
| Dinastias: gerações em média / chegam à 3ª / chegam à 5ª | 3,3 / 67,3% / 34,5% |
| Idade de quem herda ao começar (mediana) / herança mediana | 43 anos / R$ 9,8 milhões |
| Mobilidade entre gerações (Spearman, patrimônio de quem morreu × do herdeiro) | 0,89 |

### Empresa e riqueza

| Métrica | Valor |
|---|---|
| Vidas que abriram empresa (pela folha ou por um storylet) | 60,4% |
| Entre quem abriu: quebrou / vendeu | 31,8% / 26,4% |
| Quem nasce sem fortuna (classes 0 a 3, 7069 vidas): mediana / p90 / p99 / maior | R$ 3,2 milhões / R$ 33 milhões / R$ 171 milhões / R$ 5,4 bilhões |
| Quem nasce sem fortuna e passa de R$ 10 milhões / R$ 100 milhões / R$ 1 bilhão | 30,07% / 1,73% / 0,17% |

### Anos com vida

| Métrica | Valor |
|---|---|
| Anos adultos (18+) sem nenhum acontecimento, só a linha curta | 7,5% |
| Storylets apresentados por vida / ações (fichas usadas) por vida | 68,3 / 159,2 |

Laboratório de perfis: R$ 100 mil por 30 anos, rebalanceados todo ano, nos mesmos 750 sorteios do país para os três perfis:

| Perfil | p10 | Mediana | p90 |
|---|---|---|---|
| conservador | R$ 227 mil | R$ 274 mil | R$ 332 mil |
| moderado | R$ 183 mil | R$ 379 mil | R$ 696 mil |
| arrojado | R$ 128 mil | R$ 688 mil | R$ 3 milhões |

Patrimônio ao morrer por perfil de investidor (estratégia aleatória, perfil sorteado aos 18):

| Perfil | Vidas | p10 | Mediana | p90 |
|---|---|---|---|---|
| conservador | 815 | R$ 343 mil | R$ 2,8 milhões | R$ 31 milhões |
| moderado | 850 | R$ 236 mil | R$ 2,7 milhões | R$ 34 milhões |
| arrojado | 835 | R$ 270 mil | R$ 3,3 milhões | R$ 54 milhões |

Origem escolhida (6 vidas por estratégia e classe, fora das métricas acima):

| Origem | Vidas | Idade média | Patrimônio mediano ao morrer | Felicidade média |
|---|---|---|---|---|
| extrema pobreza | 24 | 64,5 | R$ 1,1 milhão | 73,9 |
| pobre | 104 | 68,0 | R$ 4,6 milhões | 74,2 |
| remediada | 24 | 70,0 | R$ 4,5 milhões | 76,4 |
| media | 64 | 72,5 | R$ 7,6 milhões | 73,7 |
| rica | 64 | 74,5 | R$ 8,6 milhões | 76,0 |
| muito rica | 144 | 75,0 | R$ 22 milhões | 75,5 |
| bilionaria | 356 | 76,8 | R$ 1,9 bilhão | 75,5 |
| trilionaria | 276 | 74,8 | R$ 455 bilhões | 76,2 |

### O mundo reage

| Métrica | Valor |
|---|---|
| Anos em cada fase do ciclo (normal / economia aquecida / recessão / crise) | 52% / 25% / 18% / 5% |
| Notícias do país por vida | 51,2 |
| Demissões por vida / vindas de uma recessão ou crise | 0,60 / 48,0% |
| Carreiras distintas (setor × jeito de trabalhar) por 1.000 vidas | 22 |
| Setor do último trabalho | serviço público 58% · saúde 19% · serviços 12% · tecnologia 4% · cultura e internet 3% · transporte e entregas 1% · sem setor 1% · comércio 1% · construção 1% · agro 0% · indústria 0% · finanças 0% · educação 0% |

| Vida | 2ª | 3ª | 4ª | 5ª | 10ª | 15ª | 20ª |
|---|---|---|---|---|---|---|---|
| Já visto antes | 25% | 37% | 45% | 51% | 70% | 77% | 83% |

Matriz de mobilidade (linhas: quintil da riqueza da família ao nascer; colunas: quintil do patrimônio ao morrer):

| Origem ↓ / Fim → | Q1 | Q2 | Q3 | Q4 | Q5 |
|---|---|---|---|---|---|
| Q1 | 28% | 21% | 21% | 18% | 12% |
| Q2 | 28% | 22% | 20% | 19% | 11% |
| Q3 | 23% | 23% | 20% | 20% | 14% |
| Q4 | 16% | 22% | 22% | 22% | 19% |
| Q5 | 5% | 12% | 18% | 21% | 45% |

Por classe de origem:

| Classe de origem | Vidas | Idade média | Patrimônio mediano | Felicidade média |
|---|---|---|---|---|
| extrema pobreza | 8% | 67,3 | R$ 2,3 milhões | 73,5 |
| família pobre | 24% | 69,4 | R$ 2,8 milhões | 73,9 |
| família remediada | 20% | 71,6 | R$ 3 milhões | 74,4 |
| classe média | 18% | 73,1 | R$ 4,1 milhões | 74,6 |
| família rica | 13% | 74,2 | R$ 6,7 milhões | 74,7 |
| família muito rica | 13% | 74,7 | R$ 20 milhões | 74,8 |
| família bilionária | 3% | 79,4 | R$ 3,2 bilhões | 75,9 |

## Repetição

- **Dentro de uma vida:** 6,2% das aparições repetem uma instância já vista na mesma vida; pior vida: 25,0%.
- **Texto repetido entre vidas:** 24,8% dos textos de uma vida (eventos, personagens e linhas, já renderizados) são idênticos a algum texto de uma vida anterior.

### Quanto do jogo é diferente de verdade (I-295)

Contado no que apareceu em 10.000 vidas (eventos, iniciativas das pessoas e ações). "Versão" é o texto que se lê diferente: trocar só um nome ou um valor não conta.

| Medida | Valor |
|---|---|
| Cenas distintas que apareceram | 1.425 |
| Versões por cena (média · mediana · 10% mais variadas) | 36,1 · 2 · 105 |
| Versões de cena ao todo | 51.450 (170.346 contando nomes e valores) |
| Combinações de cena, escolha e desfecho | 70.464 |
| Cenas numa vida | 227,5, das quais 86,1 diferentes |
| Cenas com uma versão só | 687 |

- **Mais repetidos na mesma vida** (repetições a cada 100 aparições): `namoro` 1,8 · `aposentadoria` 1,0 · `o_sonho_que_ficou` 0,5 · `irmao_nasce` 0,5 · `namoro_esfriou#amor` 0,4 · `avo_mesada_escondida#avo` 0,4

## Dilemas

Medidos em três bolsos de adulto: pobre (R$ 1 mil na conta e R$ 18 mil de renda por ano), típico (R$ 10 mil na conta e R$ 30 mil de renda por ano), rico (R$ 50 milhões na conta e R$ 600 mil de renda por ano). Os storylets que pedem empresa se medem com uma de R$ 1 milhão, inteira de quem joga.

- **Falsos dilemas** (uma opção é melhor ou igual em tudo, com as mesmas consequências futuras): nenhum, nos três bolsos
- **Arriscar nunca compensa** (há opção arriscada, mas a mais segura também tem o maior valor esperado, num estado típico da idade; contam só os storylets com 2 ou mais opções sem condição e alguma com risco, os que a conta olha): pobre 270 de 526 (51%) · típico 268 de 526 (51%) · rico 285 de 526 (54%). Algumas são armadilhas de propósito.
  - No típico: `esporte_depois_da_aula`, `fome_no_fim_do_mes`, `brigas_de_madrugada`, `peito_chiando`, `acidente_em_casa`, `surto_no_bairro`, `crescer_devagar`, `crianca_ansiosa`, `asma_na_educacao_fisica`, `vape_festa`, `apagao_no_morro`, `briga_na_cozinha`, `bet`, `vicio_aposta`, `casamento`, `burnout`, `pressao_alta`, `queda`, `amor_proposta_fora`, `amor_sempre_trabalhando`, `filho_saude_fragil`, `ex_liga_de_madrugada`, `ex_nas_redes`, `ex_cobra`, `irmao_mais_velho_defende`, `cobranca_da_magoa`, `chefe_hora_extra`, `chefe_magoado_cobra`, `colega_rouba_ideia`, `romance_no_trabalho`, `colega_de_licenca`, `o_caso_vem_a_tona`, `devedor_some`, `planilha_das_dividas`, `casamento_dos_outros`, `o_primeiro_palco`, `o_video_que_viralizou`, `o_debate_na_tv`, `o_natal_barulhento`, `o_radio_da_cozinha`, `a_convocacao`, `filho_convocado`, `racionamento`, `fabrica_de_municao`, `o_veterano`, `quartel_sem_verba`, `quem_aprendeu_ensina`, `a_volta_do_carrinho`, `o_guiche_fechado`, `a_bateria_disputada`, `a_caixa_de_formas`, `a_foto_da_fila`, `a_vaga_que_ja_foi`, `a_encomenda_grande`, `olimpiada_do_instituto`, `contaram_do_caso`, `a_divida_escondida`, `a_divida_vem_a_tona`, `a_festa_escondida`, `a_foto_da_festa`, `contaram_do_esquema`, `a_auditoria`, `o_neto_no_fim_de_semana`, `sorte_grande_estrela`, `sorte_grande_presidencia`, `a_janela_da_sala`, `a_pasta_dos_filhos`, `o_sapato_que_molha`, `a_carteira_do_fundo`, `a_prova_da_noite`, `a_fila_dos_brinquedos`, `o_convite_da_roda`, `cheiro_da_fabrica`, `domingo_de_folga`, `contrato_por_hora`, `geladeira_vazia`, `bolsa_de_estudos`, `dizimo`, `briga_dos_pais`, `aperto_do_mes`, `recaida_cigarro`, `investimento_furado`, `quarto_dividido`, `briga_por_heranca`, `o_corpo_lembra`, `trazer_para_perto`, `transferencia_da_firma`, `o_acompanhante`, `a_mao_que_formigou`, `a_resposta_atrasada`, `a_prancheta`, `o_ano_livre`, `a_fatura_lembra`, `a_piada_que_voce_entendeu`, `os_brasileiros_de_la`, `noite_as_quatro_da_tarde`, `o_mesmo_gesto`, `o_primo_agora_constroi`, `a_carta_que_demora`, `a_etiqueta_por_cima`, `a_rua_que_era_de_terra`, `o_sapato_que_apertava`, `a_mesa_nove`, `a_parede_que_ninguem_vai_ver`, `o_sal_do_patrao`, `a_ultima_chuva`, `a_franja`, `o_gato_no_telhado`, `a_ordem_errada`, `o_processo_da_dona_lazara`, `a_dose_na_letra_do_medico`, `o_silencio_de_quinta`, `a_causa_da_empregada`, `a_testemunha_de_oito_anos`, `a_palavra_do_tratado`, `a_caixa_de_sapato`, `o_dinheiro_da_professora`, `o_senhor_da_senha`, `a_fonte_no_estacionamento`, `o_cachorro_do_morador_de_rua`, `o_resultado_que_nao_se_repete`, `a_plateia_de_onze`, `o_texto_que_sumiu`, `o_personagem_que_era_o_tio`, `a_proposta_do_outro_lado`, `o_ultimo_dia_de_oficio`, `o_diploma_de_leis_e_contas`, `o_diploma_de_engenharia`, `o_diploma_de_tecnologia`, `o_diploma_de_professor`, `a_mao_que_acena_sozinha`, `a_bateria_do_hospital`, `o_parafuso_de_reserva`, `a_dp`, `o_professor_que_viu`, `o_estagio`, `o_semestre_la_fora`, `a_turma_de_vinte_anos`, `a_ponte_de_macarrao`, `o_juri_de_mentira`, `a_mostra_no_corredor`, `o_trabalho_de_conclusao`, `jubilamento`, `o_mestrado`, `a_diretora_e_a_obra`, `a_data_na_porta`, `a_intimacao`, `o_bonde_vazio`, `o_trem_do_retrato`, `mudar_de_teto_de_novo`, `a_chave_do_carro`, `o_nome_que_nao_veio`, `operar_ou_nao`, `o_tombo_e_a_casa`, `voltar_ao_lugar`, `a_ultima_teimosia`, `o_conselho_da_rua`, `quem_cuida_do_par`, `a_cadeira_vazia_na_calcada`, `o_joelho_da_vizinha`, `seca_no_sertao`, `ceu_de_fumaca`, `consorcio`, `crise_de_ansiedade`, `bater_o_pe_com_o_chefe`, `curso_nota_media`, `curso_nota_baixa`, `emprego_saude`, `emprego_tecnologia`, `emprego_engenharia`, `emprego_artes`, `negocio_no_aperto`, `proposta_na_expansao`, `bico_na_expansao`, `fila_do_emprego`, `plantao_lotado`, `black_friday`, `alavancagem`, `negocio_da_familia_quebra`, `hospital_sem_insumo`, `giz_do_proprio_bolso`, `turno_extra_na_fabrica`, `shows_cancelados`, `clinica_particular_contrata`, `ferias_coletivas`, `padrao_aperta`, `piramide_no_grupo`, `fiador`, `fazenda_a_venda`, `cidadania_do_bisavo`, `royalties_secaram`, `mensalidade_da_escola`, `construtora_quebrou`, `arrojado_na_queda`, `pai_rico_filho_nobre_neto_pobre`, `holding_da_familia`, `rumo_a_lua`, `prefeito_da_cidade_nova`, `onu_nao_reconhece`, `greve_na_ilha`, `taxar_grandes_fortunas`, `documentario`, `convite_para_ministro`, `empresa_quebrou`, `investidor_anjo`, `processo_trabalhista`, `fiscalizacao`, `depois_da_venda`, `choque_de_culturas`, `conglomerado_com_desconto`, `o_conselho_vetou`, `acampamento_na_porta`, `ferias_do_dono`, `o_primeiro_bilhao`, `dalva_disse_nao`, `quando_voce_vende`, `pelada_de_quinta`, `joelho_da_pelada`, `obra_do_predio`, `colesterol_alto`, `chefe_novo`, `compra_por_impulso`, `reforma_da_casa`, `festa_de_sao_joao`, `gravidez_surpresa`, `celular_dos_pais`, `copa_do_mundo`, `bateu_o_carro`, `aposentadoria_ativa`, `cirurgia_de_catarata`, `doar_em_vida`, `o_recall`, `a_licitacao`, `eleicao_de_fachada`, `teste_por_indicacao`, `acusado_de_nepotismo`, `plantao_que_nao_acaba`, `paciente_famoso`, `cliente_preso`, `caso_do_poderoso`, `ocorrencia_perigosa`, `deploy_de_sexta`, `pane_no_voo`, `critico_no_salao`, `noite_de_corridas`, `dono_do_clube`, `viagem_la_para_fora`, `a_opa_da_rival`, `a_opa_do_fundo`, `idh_em_queda`, `governo_que_voce_elegeu_frente_popular`, `governo_que_voce_elegeu_centrao`, `desemprego_em_alta`, `vaga_sobrando`, `assalto_no_onibus`, `grade_na_janela`, `fila_do_posto`, `protesto_na_avenida`, `blitz_toda_noite`, `enchente_na_cidade`, `operacao_policial`, `presidir_cpi`, `queda_do_cargo`, `escandalo_do_lobby`, `cade_investiga`, `o_processo_da_marca`, `tomar_o_poder`, `restaurar_a_monarquia`.
  - No pobre, a mais que no típico: `entregador_chuva`, `a_maquina_do_escritorio`, `frete_sumiu`, `imovel_na_baixa`, `pib_recorde`; a menos: `fila_do_emprego`, `chefe_novo`, `cliente_preso`.
  - No rico, a mais que no típico: `carreira_futebol`, `mei_negocio`, `confeitaria_da_vo`, `viralizou`, `sociedade_amigo`, `crise_40`, `vereador`, `herdeiro_gastao`, `tentar_outra_cidade`, `o_apito_da_fabrica`, `zona_franca`, `vaga_no_agro`, `emprego_negocios`, `franquia`, `montadora_vai_fechar`, `gerente_do_banco`, `seguranca_particular`, `lista_dos_mais_ricos`, `fundacao_com_seu_nome`, `time_a_venda`, `o_ministro_na_sala`, `largar_tudo`, `lesao_grave`, `pib_recorde`, `pais_envelhece`; a menos: `negocio_no_aperto`, `alavancagem`, `giz_do_proprio_bolso`, `fazenda_a_venda`, `royalties_secaram`, `depois_da_venda`, `desemprego_em_alta`, `queda_do_cargo`.

## Storylets

- **Mortos (nunca aparecem):** nenhum
- **Raros (em menos de 0,5% das vidas):** `a_baba_foi_embora`, `faculdade_vida`, `vicio_aposta`, `intercambio`, `confeitaria_da_vo`, `show_no_bar`, `viralizou`, `ainda_mora_com_pais`, `burnout`, `chefe_amigo`, `reencontro_paixao`, `pais_envelhecem`, `vereador`, `rebaixamento`, `tosse_cronica`, `fim_carreira`, `renegociar_divida`, `passou_mal_de_novo`, `parcela_da_tv`, `reconciliacao`, `padrinho_casamento`, `pais_aposentados`, `briga_de_casal`, `filho_adolescente_porta`, `filho_distante`, `caramelo_envelhece`, `amor_sempre_trabalhando`, `filho_briga_na_escola`, `filho_hamburgueria`, `filho_missao`, `ex_reencontro`, `ex_casou`, `ex_liga_de_madrugada`, `ex_internado`, `voltar_com_o_ex`, `segunda_chance`, `ex_nas_redes`, `ex_cobra`, `ex_namora_amigo`, `ex_saudade_de_quem_foi`, `irmaos_brigam`, `irmao_desempregado`, `irmao_separou`, `irmao_aposentou`, `fazer_as_pazes`, `chefe_elogia`, `chefe_magoado_cobra`, `colega_cobre_voce`, `homenagem_no_trabalho`, `o_caso_vem_a_tona`, `amor_desconfia`, `cobrar_divida`, `devedor_some`, `ajudar_com_a_casa`, `festa_de_80`, `o_que_pensa_de_voce`, `as_criancas_perguntam`, `amor_vai_embora`, `planilha_das_dividas`, `a_capa_da_revista`, `o_preco_do_imperio`, `as_bodas`, `calote_no_noticiario`, `a_conta_da_van`, `a_ultima_vaga`, `rua_contra_a_taxa_da_coroa`, `a_conta_da_coroa`, `filho_convocado`, `racionamento`, `fabrica_de_municao`, `guerra_na_escola`, `o_veterano`, `desfile_de_sete_de_setembro`, `quartel_sem_verba`, `ate_dar_o_ponto`, `quem_aprendeu_ensina`, `meia_hora_sem_ninguem`, `a_cobranca_da_escola`, `seis_minutos_antes`, `um_envelope_sem_nome`, `onde_os_minutos_se_perdiam`, `quinze_de_quinze`, `a_volta_do_carrinho`, `a_moradora_e_o_robo`, `o_diploma_de_um_lado_so`, `a_placa_ou_a_bolsa`, `a_maquina_parou`, `cento_e_vinte_dias`, `a_primeira_frase`, `bolsa_de_iniciacao`, `greve_da_federal`, `edital_da_ciencia`, `o_laboratorio_apaga_a_luz`, `dois_nomes_no_pedido`, `dezessete_minutos`, `quarenta_e_nove`, `a_ultima_pagina`, `comprar_de_quem`, `oito_segundos`, `depois_da_assembleia`, `antes_do_sinal`, `o_caderno_molhado`, `so_por_hoje`, `a_manchete_do_onibus`, `um_minuto_em_branco`, `o_ex_quer_um_cafe`, `contaram_do_caso`, `chantagem_do_caso`, `confessar_o_caso`, `desabafar_o_caso`, `a_divida_vem_a_tona`, `contaram_da_divida`, `confessar_a_divida`, `contaram_da_festa`, `chantagem_do_esquema`, `a_auditoria`, `o_dia_do_sonho_imperio`, `o_dia_do_sonho_presidencia`, `a_promessa_cobrada`, `o_seu_sonho_nas_maos`, `a_rede_na_varanda_dos_outros`, `o_neto_no_fim_de_semana`, `o_neto_pergunta_do_sonho`, `o_cracha_guardado`, `o_banco_da_praca`, `a_janela_da_sala`, `o_ponto_com_rampa`, `tocar_o_negocio`, `happy_hour`, `renegociar_cartao`, `treinar_no_clube`, `intercambio_pago`, `carro_de_presente`, `apartamento_de_presente`, `dizimo`, `assumir_negocio`, `negocio_em_crise`, `cofrinho_cheio`, `vestibular_preparado`, `aprovado_concurso_estudo`, `aperto_do_mes`, `tentar_outra_cidade`, `aluguel_caro`, `recaida_cigarro`, `reencontro_amigo_brigado`, `lembranca_primeiro_amor`, `bolsa_na_faculdade`, `briga_por_heranca`, `uma_vida_menor`, `a_casa_que_ficou`, `o_filho_traduz`, `o_amor_quer_voltar`, `o_seu_outro_passaporte`, `a_meia_furada`, `noite_as_quatro_da_tarde`, `a_corrida_para_a_maternidade`, `o_sapato_que_apertava`, `a_mesa_nove`, `a_parede_que_ninguem_vai_ver`, `o_sal_do_patrao`, `a_ultima_chuva`, `o_botao_de_parada`, `o_menino_e_o_pacote_de_fralda`, `a_franja`, `a_gambiarra_da_creche`, `a_peca_que_estava_boa`, `a_mao_da_madrugada`, `o_nome_no_relatorio`, `o_gato_no_telhado`, `a_ordem_errada`, `o_processo_da_dona_lazara`, `a_redacao_de_seis_linhas`, `o_artigo_da_orientanda`, `a_dose_na_letra_do_medico`, `o_silencio_de_quinta`, `a_causa_da_empregada`, `a_sentenca_do_vizinho`, `a_testemunha_de_oito_anos`, `a_palavra_do_tratado`, `a_trinca_da_viga`, `a_casa_do_casal_que_briga`, `o_dado_que_sobrou`, `o_grafico_que_o_diretor_queria`, `a_caixa_de_sapato`, `o_dinheiro_da_professora`, `o_senhor_da_senha`, `a_fonte_no_estacionamento`, `a_campanha_do_xarope`, `o_cachorro_do_morador_de_rua`, `o_veneno_do_vizinho`, `a_neblina_e_o_aniversario`, `o_resultado_que_nao_se_repete`, `o_dia_sem_postar`, `a_foto_retocada`, `o_frasco_sem_rotulo`, `a_fama_que_chega_antes`, `a_bateria_do_hospital`, `o_buraco_de_estimacao`, `como_pagar_a_faculdade`, `estudar_com_crianca_no_colo`, `a_turma_de_vinte_anos`, `a_ponte_de_macarrao`, `o_programa_que_ninguem_pediu`, `o_juri_de_mentira`, `a_aula_que_desandou`, `a_mostra_no_corredor`, `jubilamento`, `o_que_voce_colou`, `a_antiga_metade`, `a_folha_que_correu`, `o_que_ravi_aprendeu`, `a_quinta_sem_cafe`, `a_primeira_jabuticaba`, `a_janela_acesa_la_em_cima`, `a_porta_que_abriu_sem_voce`, `o_voto_que_faltou`, `o_ministro_que_nao_foi`, `a_janela_fechou`, `a_oferta_que_esfriou`, `proposta_sao_paulo`, `zona_franca`, `vaga_no_agro`, `tentar_a_vida_na_europa`, `transito_de_sp`, `vaga_na_capital`, `mutirao_da_laje`, `despejo`, `plano_de_saude_subiu`, `convite_para_candidatura`, `apresentacao_para_a_diretoria`, `bater_o_pe_com_o_chefe`, `cara_de_comercial`, `carregar_a_geladeira`, `este_e_o_ano`, `natal_com_politica`, `proposta_pelo_negocio`, `promessa_da_mae`, `emprego_educacao`, `emprego_negocios`, `emprego_engenharia`, `bolsa_derreteu`, `bico_na_expansao`, `fila_do_emprego`, `ex_aluno`, `black_friday`, `robos_na_fabrica`, `obra_parada`, `safra_recorde`, `tarifa_do_app`, `bonus_do_banco`, `greve_do_servidor`, `negocio_da_familia_quebra`, `vaga_na_empresa_dele`, `giz_do_proprio_bolso`, `filial_fechando`, `vendas_recorde`, `turno_extra_na_fabrica`, `segundo_carro`, `clientes_em_panico`, `salario_parcelado`, `shows_cancelados`, `gorjeta_boa`, `pedreiro_vale_ouro`, `quebra_de_safra`, `cursinho_paga_bem`, `ferias_coletivas`, `frete_sumiu`, `acoes_da_startup`, `festival_lotado`, `reajuste_dos_servidores`, `padrao_aperta`, `piramide_no_grupo`, `fiador`, `cidadania_do_bisavo`, `royalties_secaram`, `montadora_vai_fechar`, `programa_de_moradia`, `construtora_quebrou`, `cripto_derreteu`, `arrojado_na_queda`, `lista_dos_mais_ricos`, `fundacao_com_seu_nome`, `time_a_venda`, `imposto_sobre_fortunas`, `trazer_a_copa`, `cura_de_doenca`, `programa_espacial`, `fundar_uma_cidade`, `os_dois_lados`, `a_copa_chegou`, `resultado_da_pesquisa`, `lancamento`, `inauguracao_da_cidade`, `fundacao_premio`, `desvio_na_fundacao`, `ex_aluna_da_fundacao`, `hospital_da_fundacao`, `floresta_invadida`, `cozinha_da_fundacao`, `cpi_da_campanha`, `elefante_branco`, `patente_da_cura`, `nova_tentativa_da_pesquisa`, `asteroide_com_seu_nome`, `cidade_alagou`, `prefeito_da_cidade_nova`, `desfile_das_campeas`, `receita_no_seu_pe`, `taxar_grandes_fortunas`, `sequestro_frustrado`, `documentario`, `rival_bilionario`, `convite_para_ministro`, `herdeiros_de_olho`, `rua_com_seu_nome`, `os_onibus_de_novo`, `a_escola_de_novo`, `as_visitas_de_novo`, `as_casas_de_novo`, `a_agua_de_novo`, `as_arvores_de_novo`, `a_lingua_de_novo`, `a_sirene_de_novo`, `primeiro_funcionario`, `rodada_grande`, `abrir_capital`, `acionistas_furiosos`, `burnout_empresa`, `dez_anos_de_empresa`, `capa_de_revista`, `ano_de_prejuizo`, `funcionario_genial`, `expandir_na_alta`, `safra_da_fazenda`, `depois_da_venda`, `o_grupo_no_pib`, `duas_empresas_uma_agenda`, `choque_de_culturas`, `subsidiaria_esquecida`, `oferta_pela_subsidiaria`, `primeiro_balanco_na_bolsa`, `grupo_na_capa`, `fusao_de_iguais`, `a_empresa_sem_voce`, `presidente_pediu_as_contas`, `startup_dos_ex_funcionarios`, `ferias_do_dono`, `carta_branca`, `quem_manda_se_voce_faltar`, `a_empresa_anda_sozinha`, `a_lista_da_revista`, `os_amigos_de_antes`, `a_avenida_com_o_seu_nome`, `o_logo_no_aeroporto`, `o_ministro_liga`, `a_seguranca_da_lista`, `o_primeiro_bilhao`, `trabalhar_para_que`, `a_cidade_sem_onibus`, `a_sala_das_cartas`, `a_caixa_dos_nao`, `ninguem_diz_nao`, `quando_voce_vende`, `o_ministro_na_sala`, `quanto_e_isso`, `os_partidos_na_sua_sala`, `joelho_da_pelada`, `assembleia_do_predio`, `obra_do_predio`, `emprestimo_de_volta`, `compativel_para_medula`, `reforma_sem_fim`, `bodas_de_prata`, `cobrir_a_tatuagem`, `convite_para_o_palco_grande`, `cobranca_no_telefone`, `aluguel_com_nome_sujo`, `feirao_limpa_nome`, `carona_de_madrugada`, `festa_surpresa_para`, `pai_namorando_de_novo`, `celular_dos_pais`, `faculdade_depois_dos_60`, `segredo_de_familia`, `amigo_sumiu_e_voltou`, `filho_quer_curso_caro`, `amor_quer_mudar_de_carreira`, `ferias_com_a_familia_do_amor`, `aposentado_quer_ajudar_na_empresa`, `sucessao_na_empresa`, `conselho_quer_ceo`, `estrutura_parada`, `caixa_sobrando`, `ano_no_prejuizo`, `greve_do_piso`, `o_recall`, `imposto_do_ano`, `qualidade_premiada`, `receita_recorde`, `a_licitacao`, `etiqueta_real`, `internato_real`, `paparazzi_real`, `casamento_real`, `assinatura_real`, `mordomias_reais`, `jubileu`, `infancia_no_palacio`, `conta_na_suica`, `protesto_na_praca`, `general_ambicioso`, `eleicao_de_fachada`, `teste_por_indicacao`, `bola_autografada`, `operacao_no_gabinete`, `assumir_a_fazenda`, `picadeiro`, `circo_vai_embora`, `tradutor_da_familia`, `escola_militar`, `anos_depois_do_poder`, `tribunal_internacional`, `conselho_dos_generais`, `acusado_de_nepotismo`, `vida_depois_da_coroa`, `o_preco_remarcado`, `a_impressora_ligada`, `plantao_que_nao_acaba`, `paciente_famoso`, `cliente_duvidoso`, `cliente_preso`, `caso_do_poderoso`, `ocorrencia_perigosa`, `deploy_de_sexta`, `proposta_em_dolar`, `aluno_impossivel`, `pane_no_voo`, `final_da_copa`, `lesao_grave`, `hit_viral`, `turne_nacional`, `papel_da_vida`, `critico_no_salao`, `cliente_perdeu_tudo`, `noite_de_corridas`, `obra_atrasada`, `promocao_em_outra_cidade`, `paparazzi`, `contrato_publicitario`, `cancelado`, `guerra_de_precos`, `concorrente_nova`, `concorrente_quebrou`, `a_parcela_do_banco`, `faltou_gente`, `vista_da_cobertura`, `mansao_vazia`, `shopping_lotado`, `fim_de_semana_no_sitio`, `feriado_na_praia`, `safra_ou_geada`, `ilha_particular`, `carro_de_luxo_na_rua`, `helicoptero_no_teto`, `festa_no_iate`, `jatinho_para_onde`, `joias_no_cofre`, `leilao_da_obra`, `cavalo_campeao`, `dono_do_clube`, `setor_aquecido`, `setor_afundou`, `ramo_em_crise`, `exportacao_bate_recorde`, `importado_ficou_caro`, `dolar_virou_salario`, `la_fora_comprando`, `sancao_parou_o_porto`, `acordo_abriu_mercado`, `saudade_de_la`, `ameaca_de_sancao`, `guerra_comercial`, `fronteira_fechada`, `importado_invadiu`, `a_opa_da_rival`, `a_opa_do_fundo`, `o_conselho_te_chama`, `governo_que_voce_elegeu_frente_popular`, `governo_que_voce_elegeu_bloco_liberal`, `governo_que_voce_elegeu_corrente_verde`, `governo_que_voce_elegeu_bloco_do_trabalho`, `governo_que_voce_elegeu_coalizao_dos_costumes`, `governo_que_voce_elegeu_alianca_da_ordem`, `governo_que_voce_elegeu_centrao`, `inflacao_no_mercado`, `juros_altos_na_fatura`, `fila_do_posto`, `posto_que_funciona`, `escola_integral`, `auxilio_na_conta`, `divida_publica_assusta`, `protesto_na_avenida`, `oposicao_na_tv`, `ministro_pede_ajuste`, `violencia_vira_manchete`, `greve_geral`, `bonanca_no_governo`, `convite_do_partido`, `obra_ou_hospital`, `enchente_na_cidade`, `vida_depois_da_condenacao`, `presidir_cpi`, `decreto_da_economia`, `crise_internacional`, `regra_sob_medida`, `escandalo_do_lobby`, `cade_investiga`, `jornal_e_o_aliado`, `familia_descobre_o_testamento`, `o_bicho_herdeiro`, `a_tregua_do_rival`, `o_cartel_vazou`, `o_rival_quer_comprar`, `o_processo_da_marca`, `o_rival_na_festa`, `ficar_no_poder`, `tomar_o_poder`, `restaurar_a_monarquia`, `demiurgo_quarto_magoa`, `demiurgo_quarto_sabe`, `demiurgo_papel_magoa`, `demiurgo_papel_casa`, `demiurgo_papel_sabe`, `demiurgo_barraca_casa`, `demiurgo_chaves_viagem`, `demiurgo_chaves_casa`, `demiurgo_chaves_magoa`, `demiurgo_palavra_magoa`, `demiurgo_palavra_casa`, `demiurgo_gravador_viagem`, `demiurgo_gravador_magoa`, `demiurgo_oficio_viagem`, `demiurgo_visita_magoa`, `demiurgo_visita_casa`
- **Na beira (as 20 que menos aparecem, em vidas de 10000):** `capa_de_revista` 1 · `trabalhar_para_que` 1 · `o_ministro_na_sala` 1 · `restaurar_a_monarquia` 1 · `a_promessa_cobrada` 2 · `fundar_uma_cidade` 2 · `inauguracao_da_cidade` 2 · `cidade_alagou` 2 · `prefeito_da_cidade_nova` 2 · `acionistas_furiosos` 2 · `subsidiaria_esquecida` 2 · `quem_manda_se_voce_faltar` 2 · `a_avenida_com_o_seu_nome` 2 · `governo_que_voce_elegeu_bloco_do_trabalho` 2 · `confessar_a_divida` 3 · `programa_espacial` 3 · `lancamento` 3 · `asteroide_com_seu_nome` 3 · `o_grupo_no_pib` 3 · `carta_branca` 3
- **Apresentados por vida:** 68,3 · **com causa anterior (cadeia):** 122,0 · **maior distância causa→consequência:** 50,1 anos em média
- **Vidas com 3 pontos de virada no cartão:** 99,9%

<details><summary>Frequência de cada storylet (% das vidas em que aparece)</summary>

| Storylet | Tipo | Vidas |
|---|---|---|
| `primeiro_dia_escola` | evento | 99,5% |
| `namoro` | evento | 98,7% |
| `o_que_voce_quer_da_vida` | evento | 96,1% |
| `o_joelho_da_vizinha` | evento | 95,2% |
| `a_maquina_da_sala` | evento | 94,4% |
| `luto` | npc | 83,2% |
| `o_convite_de_quem_conseguiu` | evento | 74,4% |
| `trabalho_grande` | acao | 73,4% |
| `o_sonho_que_ficou` | evento | 73,4% |
| `programa_junto` | acao | 69,8% |
| `a_volta_de_quem_tentou` | evento | 68,5% |
| `casamento_do_irmao` | evento | 68,5% |
| `o_que_voce_quer_do_amor` | evento | 68,2% |
| `enem` | evento | 67,6% |
| `filho_adolescente` | evento | 65,7% |
| `aposentadoria` | evento | 64,1% |
| `caprichar_no_oficio` | acao | 63,6% |
| `filho_formatura` | evento | 61,5% |
| `correr_no_quintal` | acao | 60,7% |
| `curso_online` | acao | 60,2% |
| `bico_adulto` | acao | 59,3% |
| `ler_gibi` | acao | 58,0% |
| `parquinho` | acao | 57,3% |
| `almoco_domingo` | acao | 54,3% |
| `a_conta_de_luz` | evento | 54,2% |
| `irmao_nasce` | evento | 53,3% |
| `namoro_esfriou` | evento | 52,2% |
| `tocar_empresa` | acao | 51,9% |
| `filho` | npc | 51,7% |
| `o_sofa_novo` | evento | 51,5% |
| `padrinho_do_sobrinho` | evento | 51,4% |
| `conversar_de_verdade` | acao | 51,3% |
| `mochilao` | acao | 49,1% |
| `avo_mesada_escondida` | npc | 48,6% |
| `demissao` | evento | 47,1% |
| `dizer_umas_verdades` | acao | 46,5% |
| `pedir_emprestado` | acao | 45,8% |
| `a_conta_do_plano` | evento | 45,6% |
| `pedir_um_pix` | acao | 45,0% |
| `o_que_ficou_no_armario` | evento | 44,9% |
| `vontade_de_um_bicho` | npc | 44,7% |
| `doente_crianca` | npc | 41,8% |
| `paquerar` | acao | 41,8% |
| `primeiro_emprego` | evento | 40,8% |
| `a_giria_de_volta` | evento | 40,3% |
| `tempo_com_amor` | acao | 39,8% |
| `oferecer_ajuda` | acao | 39,7% |
| `cuidar_da_doenca` | npc | 39,1% |
| `cortar_gastos` | acao | 38,7% |
| `perdeu_emprego_na_crise` | npc | 37,9% |
| `visitar_familia` | acao | 37,3% |
| `a_casa_ficou_grande` | evento | 37,1% |
| `ler_livros` | acao | 37,1% |
| `estudar_concurso` | acao | 36,9% |
| `estudar_escola` | acao | 36,3% |
| `academia` | acao | 36,0% |
| `ouvir_historia` | acao | 35,9% |
| `presente_certo` | acao | 35,7% |
| `encontro` | acao | 35,5% |
| `caminhada` | acao | 35,3% |
| `tempo_com_filho` | acao | 35,1% |
| `andar_ate_a_padaria` | acao | 34,8% |
| `primeiro_voto` | evento | 34,0% |
| `o_dinheiro_entre_eles` | evento | 33,6% |
| `pos_graduacao` | acao | 33,4% |
| `rabiscar_parede` | acao | 33,1% |
| `o_nome_dito_rindo` | evento | 33,1% |
| `vontade_ver_o_mar` | npc | 32,9% |
| `saudade_de_voce` | npc | 32,9% |
| `estudar_enem` | acao | 32,6% |
| `o_seu_jeito_nele` | evento | 32,6% |
| `hidro_com_a_turma` | acao | 32,3% |
| `ligar_amigo` | acao | 32,2% |
| `perguntar_porque` | acao | 31,8% |
| `balde_da_pracinha` | evento | 31,0% |
| `quem_ensina_iris` | evento | 31,0% |
| `cupido_do_irmao` | acao | 30,9% |
| `videogame_do_amigo` | acao | 30,8% |
| `creche_ou_vo` | evento | 30,1% |
| `estudar_tabuada` | acao | 29,6% |
| `curso_nota_alta` | evento | 29,4% |
| `a_metade_da_historia` | evento | 29,2% |
| `show_no_estadio` | acao | 29,2% |
| `briga_com_o_irmao` | evento | 29,2% |
| `o_ultimo_biscoito` | evento | 29,0% |
| `a_primeira_segunda_feira` | evento | 28,9% |
| `primeiro_domingo_longe` | evento | 28,9% |
| `role` | acao | 28,6% |
| `ajudar_em_casa` | acao | 28,4% |
| `natacao_no_clube` | acao | 28,4% |
| `falando_bem_de_voce` | npc | 28,4% |
| `pedir_conselho` | acao | 28,2% |
| `pre_escola` | evento | 28,1% |
| `o_quarto_azul` | evento | 28,1% |
| `pedir_desculpas` | acao | 27,9% |
| `guardar_dinheiro` | acao | 27,8% |
| `correr` | acao | 27,7% |
| `acidente_em_casa` | evento | 27,4% |
| `cuidar_de_doente` | acao | 27,2% |
| `bilhete_carinhoso` | npc | 27,1% |
| `estudar_faculdade` | acao | 26,8% |
| `bullying_recreio` | evento | 26,5% |
| `check_up` | acao | 26,0% |
| `socorro_com_as_criancas` | acao | 25,9% |
| `formatura` | evento | 25,8% |
| `piada_no_grupo` | npc | 25,7% |
| `festa_da_cidade` | acao | 24,8% |
| `amor_quer_casar` | npc | 24,7% |
| `visitar_o_tumulo` | acao | 24,3% |
| `perdeu_aniversario` | npc | 24,3% |
| `ensinar_o_bolo` | acao | 24,3% |
| `historias_ou_telas` | evento | 24,0% |
| `baile_terceira_idade` | acao | 23,8% |
| `esperou_por_voce` | npc | 23,0% |
| `o_luto_que_esperou` | evento | 23,0% |
| `o_museu_do_que_era_novo` | evento | 22,9% |
| `empresa_quebrou` | evento | 22,7% |
| `bico_adolescente` | acao | 22,6% |
| `festa_80` | evento | 22,4% |
| `reclama_que_voce_sumiu` | npc | 22,3% |
| `vacina_no_posto` | evento | 22,1% |
| `a_panela_na_calcada` | evento | 22,0% |
| `o_jantar_sem_celular` | evento | 22,0% |
| `a_gaveta_dos_talvez` | evento | 22,0% |
| `cursinho_pago` | acao | 21,5% |
| `casamento` | npc | 21,3% |
| `avo_conta_historias` | npc | 21,3% |
| `surpresa_do_amor` | npc | 21,1% |
| `rebalancear` | acao | 21,1% |
| `a_mao_na_mochila` | evento | 20,7% |
| `seca_no_sertao` | evento | 20,3% |
| `cozinhar_com_a_avo` | acao | 20,3% |
| `vontade_viagem_com_amigo` | npc | 20,1% |
| `a_intimacao` | evento | 19,9% |
| `previdencia` | acao | 19,8% |
| `cachorro_caramelo` | evento | 19,8% |
| `futebol_de_varzea` | acao | 19,8% |
| `a_casa_em_silencio` | evento | 19,4% |
| `festa_tema` | evento | 19,3% |
| `visitar_de_longe` | acao | 19,1% |
| `filho_imitacao` | npc | 18,9% |
| `a_crise_dos_cinquenta` | evento | 18,8% |
| `vontade_voltar_a_terra` | npc | 18,6% |
| `festa_junina` | evento | 18,6% |
| `filho_desenho` | npc | 18,5% |
| `pelada` | acao | 18,5% |
| `hora_extra` | acao | 18,4% |
| `a_diretora_e_a_obra` | evento | 18,2% |
| `esporte_depois_da_aula` | evento | 17,9% |
| `primeira_palavra` | evento | 17,9% |
| `primeiro_celular` | evento | 17,7% |
| `o_nome_no_fundo_do_acude` | evento | 17,7% |
| `vontade_ver_o_neto` | npc | 17,5% |
| `vender_doce` | acao | 17,5% |
| `formatura_de_medicina` | evento | 17,4% |
| `mais_um_filho` | npc | 17,0% |
| `demiurgo_gravador_longe` | evento | 16,9% |
| `demiurgo_palavra_longe` | evento | 16,9% |
| `curso_nota_media` | evento | 16,7% |
| `o_nome_da_nascente` | evento | 16,6% |
| `a_marquinha_no_braco` | evento | 16,6% |
| `demiurgo_barraca_longe` | evento | 16,6% |
| `pai_ausente_volta` | npc | 16,6% |
| `demiurgo_quarto_longe` | evento | 16,4% |
| `e_agora` | evento | 16,3% |
| `emprego_saude` | evento | 16,3% |
| `eleicao_das_bandeiras` | evento | 16,2% |
| `eleicao_geral` | evento | 16,2% |
| `a_carteira_devolvida` | evento | 16,1% |
| `a_cadeira_guardada` | evento | 16,0% |
| `amigo_em_apuros` | npc | 15,8% |
| `demiurgo_visita_longe` | evento | 15,8% |
| `o_povo_da_rua_1` | evento | 15,7% |
| `biblioteca_fechada` | evento | 15,6% |
| `a_vacina_no_posto` | evento | 15,3% |
| `um_bicho_para_o_filho` | acao | 15,1% |
| `a_maquina_que_pede_desculpa` | evento | 15,0% |
| `a_vaga_que_volta` | evento | 14,9% |
| `ingles_crianca` | acao | 14,8% |
| `sao_joao` | acao | 14,8% |
| `primeiro_beijo` | evento | 14,7% |
| `mesada` | evento | 14,6% |
| `a_campainha_quatro_vezes` | evento | 14,5% |
| `feira_ciencias` | evento | 14,5% |
| `copa_na_infancia` | evento | 14,4% |
| `catapora` | evento | 14,3% |
| `o_nome_no_papel` | evento | 14,3% |
| `a_carga_barata` | evento | 14,1% |
| `a_carta_sem_nome` | evento | 14,1% |
| `a_festa_escondida` | evento | 13,9% |
| `o_retrato_na_parede` | evento | 13,9% |
| `voltar_a_estudar` | acao | 13,8% |
| `entregas` | acao | 13,6% |
| `o_recibo_que_ninguem_pediu` | evento | 13,6% |
| `fome_no_fim_do_mes` | evento | 13,2% |
| `banda_garagem` | evento | 13,1% |
| `viajar_com_o_amigo` | acao | 12,9% |
| `a_ideia_na_ata` | evento | 12,7% |
| `o_sapato_que_molha` | evento | 12,6% |
| `chimarrao` | acao | 12,5% |
| `praia` | acao | 12,2% |
| `a_marca_na_parede` | evento | 11,8% |
| `a_assembleia_dos_velhos` | evento | 11,8% |
| `pisa_em_ovos` | npc | 11,8% |
| `balcao_negocio` | acao | 11,6% |
| `leu_antes_dos_colegas` | evento | 11,4% |
| `a_pergunta_da_crianca` | evento | 11,2% |
| `brigas_de_madrugada` | evento | 11,1% |
| `filho_cuida` | npc | 11,1% |
| `o_trabalho_de_conclusao` | evento | 11,0% |
| `cofrinho` | acao | 10,9% |
| `amor_piada_interna` | npc | 10,8% |
| `o_caminhao_de_tomate` | evento | 10,8% |
| `esporte_escola` | acao | 10,7% |
| `o_estagio` | evento | 10,6% |
| `ciumes_do_irmao` | evento | 10,2% |
| `o_dia_igual_ao_outro` | evento | 10,2% |
| `levar_ao_mar` | acao | 10,2% |
| `primeiro_investimento` | evento | 10,1% |
| `brincar_com_irmao_avo` | acao | 10,1% |
| `recomecar_amor` | acao | 10,1% |
| `orgulho_da_formatura` | npc | 9,8% |
| `aula_de_musica` | evento | 9,7% |
| `gravidez_surpresa` | npc | 9,6% |
| `mudar_de_teto_de_novo` | evento | 9,5% |
| `comer_tudo` | acao | 9,4% |
| `demiurgo_gravador_perto` | evento | 9,4% |
| `queda_do_cargo` | evento | 9,1% |
| `tentar_um_filho` | acao | 9,1% |
| `colo_da_avo` | acao | 9,1% |
| `a_conta_ja_paga` | evento | 9,0% |
| `brincar_na_rua` | acao | 8,9% |
| `aniversario_da_infancia` | evento | 8,9% |
| `brincar_com_o_pai` | acao | 8,8% |
| `a_caixa_da_infancia` | evento | 8,8% |
| `faculdade_a_noite` | acao | 8,8% |
| `boi_bumba` | acao | 8,8% |
| `peito_chiando` | evento | 8,7% |
| `a_escola_na_varanda` | evento | 8,7% |
| `demiurgo_barraca_perto` | evento | 8,7% |
| `o_leito_do_corredor` | evento | 8,7% |
| `demiurgo_oficio_perto` | evento | 8,6% |
| `filho_dos_dois` | npc | 8,6% |
| `casamento_na_igreja` | npc | 8,5% |
| `vape_festa` | evento | 8,4% |
| `a_proposta_do_gestor` | npc | 8,4% |
| `demiurgo_quarto_perto` | evento | 8,4% |
| `o_segredo_da_pelucia` | evento | 8,3% |
| `luto_do_bicho` | npc | 8,2% |
| `brincar_amigos` | acao | 8,2% |
| `feira_de_ciencias` | evento | 8,0% |
| `fugir_inflacao` | acao | 8,0% |
| `quarto_dividido` | evento | 7,9% |
| `passear_de_carrinho` | acao | 7,9% |
| `separacao_dos_pais` | evento | 7,8% |
| `o_primeiro_inverno` | evento | 7,7% |
| `viagem_la_para_fora` | evento | 7,7% |
| `quem_lembra_de_voce` | evento | 7,6% |
| `amor_gastador` | npc | 7,6% |
| `ciume_do_bebe_novo` | evento | 7,6% |
| `o_povo_da_rua_2` | evento | 7,6% |
| `ceu_de_fumaca` | evento | 7,4% |
| `o_primeiro_palco` | evento | 7,4% |
| `casa_cheia` | evento | 7,4% |
| `formatura_tardia` | evento | 7,3% |
| `pular_corda` | acao | 7,3% |
| `amor_igreja` | npc | 7,3% |
| `a_reuniao_que_ninguem_foi` | evento | 7,3% |
| `adocao_chegou` | evento | 7,3% |
| `mudanca_de_escola` | evento | 7,2% |
| `filho_cuida_de_voce` | npc | 7,2% |
| `na_cara_ou_nao_e` | evento | 7,2% |
| `pedido_de_casamento` | acao | 7,2% |
| `a_mao_que_acena_sozinha` | evento | 7,2% |
| `pressao_carreira` | npc | 7,2% |
| `o_bolo_na_calcada` | evento | 7,2% |
| `o_carimbo_na_gaveta` | evento | 7,1% |
| `quatro_postes_acesos` | evento | 7,1% |
| `cachoeira` | acao | 7,1% |
| `soltar_pipa` | acao | 7,0% |
| `o_esquema_do_colega` | evento | 7,0% |
| `o_carro_branco_na_esquina` | evento | 7,0% |
| `figurinha_repetida` | acao | 7,0% |
| `a_padaria_apagada` | evento | 7,0% |
| `o_ano_livre` | evento | 7,0% |
| `visita_na_sua_cidade` | evento | 6,8% |
| `o_reencontro_da_turma` | evento | 6,8% |
| `peneira` | evento | 6,7% |
| `viagem_realizada` | evento | 6,7% |
| `o_bebe_chegou` | evento | 6,7% |
| `a_caixa_de_formas` | evento | 6,7% |
| `amigo_devolve` | npc | 6,6% |
| `o_corpo_lembra` | evento | 6,6% |
| `dente_de_leite` | evento | 6,6% |
| `a_fatura_lembra` | evento | 6,5% |
| `a_foto_da_festa` | evento | 6,5% |
| `conteudo_extra` | acao | 6,5% |
| `dois_cartazes` | evento | 6,5% |
| `voce_nao_lembra_de_mim` | evento | 6,5% |
| `enchente_na_rua` | evento | 6,4% |
| `voce_mudou` | npc | 6,4% |
| `a_foto_da_fila` | evento | 6,3% |
| `o_aprendiz` | evento | 6,3% |
| `pede_ajuda` | npc | 6,3% |
| `vontade_casa_propria` | npc | 6,3% |
| `sessenta_pares` | evento | 6,3% |
| `uma_terca_sem_nada` | evento | 6,3% |
| `negocio_no_aperto` | evento | 6,3% |
| `amor_proposta_fora` | npc | 6,2% |
| `ouvido_para_musica` | evento | 6,2% |
| `irmao_mais_velho_defende` | evento | 6,1% |
| `alguem_no_baile` | evento | 6,1% |
| `a_vizinha_do_curativo` | evento | 6,0% |
| `nao_acredita_mais` | npc | 6,0% |
| `a_prancheta` | evento | 5,9% |
| `tocar_no_bar` | acao | 5,9% |
| `filho_saude_fragil` | npc | 5,9% |
| `quadra_iluminada` | evento | 5,9% |
| `socio_da_patente` | evento | 5,9% |
| `transferencia_da_firma` | evento | 5,9% |
| `a_volta_de_fora` | evento | 5,8% |
| `escolheu_bem` | npc | 5,7% |
| `apagao_no_morro` | evento | 5,7% |
| `paquerar_timido` | acao | 5,6% |
| `netos` | evento | 5,6% |
| `ensinar_o_que_sabe` | acao | 5,6% |
| `levar_a_terra_natal` | acao | 5,6% |
| `olimpiada_matematica` | evento | 5,5% |
| `quem_cuida_do_par` | evento | 5,5% |
| `o_radio_da_cozinha` | evento | 5,4% |
| `a_sexta_de_lucia` | evento | 5,4% |
| `filho_na_escola_nova` | evento | 5,4% |
| `mensalidade_da_escola` | npc | 5,4% |
| `o_semestre_la_fora` | evento | 5,3% |
| `corte_de_salario` | evento | 5,3% |
| `a_cadeira_que_ninguem_quer` | evento | 5,3% |
| `a_diferenca` | evento | 5,2% |
| `vender_doce_nato` | acao | 5,2% |
| `nome_sujo` | evento | 5,1% |
| `satelite_na_tv` | evento | 5,1% |
| `bolsa_de_estudos` | evento | 5,1% |
| `filho_quer_capital` | npc | 5,0% |
| `a_tarde_que_sobrou` | evento | 5,0% |
| `a_fita_na_porta` | evento | 5,0% |
| `viagem_dos_sonhos` | evento | 4,9% |
| `as_tres_noites_do_irmao` | evento | 4,9% |
| `colesterol_alto` | evento | 4,9% |
| `a_torneira_da_ultima_casa` | evento | 4,9% |
| `o_cheiro_de_antigamente` | evento | 4,9% |
| `a_peca_que_vem_de_navio` | evento | 4,8% |
| `como_eu_quero_o_fim` | evento | 4,8% |
| `a_receita_de_sete_linhas` | evento | 4,8% |
| `a_data_na_porta` | evento | 4,7% |
| `investir_tesouro` | acao | 4,7% |
| `amor_planilha` | npc | 4,7% |
| `escola_publica_boa` | evento | 4,7% |
| `qual_e_o_seu_passatempo` | evento | 4,7% |
| `filho_parou_de_contar` | npc | 4,7% |
| `operar_ou_nao` | evento | 4,7% |
| `o_nome_que_nao_veio` | evento | 4,7% |
| `repartir_em_vida` | evento | 4,6% |
| `o_caderno_de_fiado` | evento | 4,6% |
| `a_vaga_que_ja_foi` | evento | 4,6% |
| `visitar_o_brasil` | acao | 4,6% |
| `a_ultima_teimosia` | evento | 4,6% |
| `a_roda_dos_tombos` | evento | 4,5% |
| `testar_o_que_se_perde` | jogada | 4,5% |
| `briga_dos_pais` | evento | 4,5% |
| `greve_dos_professores` | evento | 4,5% |
| `a_proposta_do_outro_lado` | evento | 4,5% |
| `merenda` | evento | 4,5% |
| `cheia_do_rio` | evento | 4,5% |
| `inventar_um_desafio` | jogada | 4,4% |
| `o_piano_da_casa` | evento | 4,4% |
| `o_ultimo_navio_do_ano` | evento | 4,4% |
| `o_mapa_na_parede` | evento | 4,4% |
| `o_cafe_da_praca` | npc | 4,3% |
| `rio_do_bairro` | evento | 4,3% |
| `testar_onde_se_mora` | jogada | 4,3% |
| `carro` | evento | 4,3% |
| `onze_passos_secos` | evento | 4,3% |
| `mais_um_para_a_mesa` | evento | 4,2% |
| `a_caixa_do_sapato` | evento | 4,2% |
| `amigo_pede_dinheiro` | evento | 4,2% |
| `o_telefone_de_madrugada` | npc | 4,2% |
| `o_livro_de_chamada` | evento | 4,2% |
| `o_tombo_e_a_casa` | evento | 4,2% |
| `cheiro_da_fabrica` | evento | 4,1% |
| `geladeira_vazia` | evento | 4,1% |
| `golpe_pix` | evento | 4,1% |
| `doar_sangue` | evento | 4,1% |
| `trabalho_do_pai` | acao | 4,1% |
| `a_emenda` | evento | 4,0% |
| `os_dentes_de_noite` | evento | 4,0% |
| `voltar_ao_lugar` | evento | 4,0% |
| `vo_receita` | evento | 4,0% |
| `testar_uma_ideia` | jogada | 4,0% |
| `o_ultimo_da_turma` | evento | 4,0% |
| `o_conselho_da_rua` | evento | 4,0% |
| `amor_saude_fragil` | npc | 4,0% |
| `o_que_eu_ainda_nao_fiz` | evento | 4,0% |
| `tem_medico_a_bordo` | evento | 3,9% |
| `casa_dos_pais` | evento | 3,9% |
| `o_dia_do_sonho_amor_da_vida` | evento | 3,9% |
| `a_resposta_atrasada` | evento | 3,9% |
| `investimento_furado` | evento | 3,9% |
| `o_ultimo_dia_de_oficio` | evento | 3,9% |
| `curso_nota_baixa` | evento | 3,8% |
| `briga_na_cozinha` | evento | 3,8% |
| `o_credito_sumiu` | evento | 3,8% |
| `data_da_partida` | evento | 3,8% |
| `parar_de_fumar` | acao | 3,8% |
| `casamento_de_fortuna` | npc | 3,8% |
| `mae_quer_morar_junto` | npc | 3,7% |
| `asma_na_educacao_fisica` | evento | 3,7% |
| `bet` | evento | 3,7% |
| `so_aparece_por_dinheiro` | npc | 3,7% |
| `o_preco_de_falar` | evento | 3,7% |
| `a_medida_da_lingua` | evento | 3,6% |
| `terapia` | acao | 3,6% |
| `olimpiada` | acao | 3,6% |
| `a_chave_do_carro` | evento | 3,6% |
| `oportunidade_de_negocio` | evento | 3,6% |
| `briga_em_casa` | npc | 3,6% |
| `largar_tudo` | evento | 3,6% |
| `a_noticia_no_corredor` | evento | 3,5% |
| `conselho_que_diz_nao` | jogada | 3,5% |
| `subir_de_padrao` | evento | 3,5% |
| `o_convite_da_roda` | evento | 3,5% |
| `a_data_na_ata` | evento | 3,5% |
| `o_natal_barulhento` | evento | 3,4% |
| `demiurgo_visita_doente` | evento | 3,4% |
| `demiurgo_gravador_doente` | evento | 3,4% |
| `proposta_na_expansao` | evento | 3,4% |
| `demiurgo_quarto_doente` | evento | 3,4% |
| `demiurgo_chaves_doente` | evento | 3,4% |
| `o_mais_rico_na_tv` | evento | 3,4% |
| `a_maior_empresa_na_cidade` | evento | 3,3% |
| `primeiro_cupom` | evento | 3,3% |
| `a_medida_das_casas` | evento | 3,3% |
| `a_medida_dos_onibus` | evento | 3,3% |
| `o_onibus_das_dez` | evento | 3,2% |
| `a_mao_que_formigou` | evento | 3,2% |
| `a_chave_de_boca` | evento | 3,2% |
| `salario_em_dolar` | evento | 3,2% |
| `hobby_horta` | evento | 3,2% |
| `copa_do_mundo` | evento | 3,1% |
| `ajudar_na_roca` | acao | 3,1% |
| `criptomoeda` | evento | 3,1% |
| `vo_partiu` | npc | 3,1% |
| `crise_la_fora` | evento | 3,1% |
| `o_que_voce_faria` | evento | 3,1% |
| `a_ligacao_de_quarenta_minutos` | evento | 3,1% |
| `amor_viaja_demais` | npc | 3,1% |
| `o_celular_na_gaveta` | evento | 3,1% |
| `o_juramento` | evento | 3,1% |
| `o_barco_de_papel` | evento | 3,0% |
| `a_gaveta_dos_quase` | evento | 3,0% |
| `ele_veio_direto_em_voce` | evento | 3,0% |
| `estatua` | jogada | 3,0% |
| `o_primeiro_comicio` | evento | 3,0% |
| `a_cadeira_da_quinta` | evento | 3,0% |
| `a_rua_sem_barulho` | evento | 3,0% |
| `confessar_o_esquema` | acao | 3,0% |
| `prova_concurso` | evento | 2,9% |
| `vizinho_barulhento` | evento | 2,9% |
| `reencontro_da_turma` | evento | 2,9% |
| `vender_picole` | acao | 2,9% |
| `os_papeis` | evento | 2,9% |
| `pelada_de_quinta` | evento | 2,9% |
| `o_neto_do_telefone` | evento | 2,9% |
| `filho_nao_veio` | npc | 2,9% |
| `desempregado` | evento | 2,8% |
| `assalto_na_rua` | evento | 2,8% |
| `a_primeira_escuta` | evento | 2,8% |
| `o_contrato_de_la` | evento | 2,8% |
| `a_carteira_do_fundo` | evento | 2,8% |
| `demiurgo_palavra_plano` | evento | 2,8% |
| `demiurgo_visita_plano` | evento | 2,8% |
| `hidroginastica` | evento | 2,8% |
| `pede_emprestado_a_voce` | npc | 2,8% |
| `a_correia` | evento | 2,8% |
| `vaquinha_do_vizinho` | evento | 2,8% |
| `demiurgo_barraca_sem_trabalho` | evento | 2,8% |
| `excursao_ao_mar` | acao | 2,8% |
| `o_diploma_de_saude` | evento | 2,8% |
| `demiurgo_chaves_sem_trabalho` | evento | 2,8% |
| `festa_do_seculo` | jogada | 2,7% |
| `domingo_de_folga` | evento | 2,7% |
| `golpe_do_falso_neto` | evento | 2,7% |
| `fila_de_pedidos` | evento | 2,7% |
| `demiurgo_palavra_sem_trabalho` | evento | 2,7% |
| `demiurgo_papel_sem_trabalho` | evento | 2,7% |
| `o_chao_firme` | evento | 2,7% |
| `pescaria_no_rio` | evento | 2,7% |
| `rua_tranquila` | evento | 2,7% |
| `demiurgo_oficio_plano` | evento | 2,7% |
| `a_janela_das_onze` | evento | 2,7% |
| `a_divida_escondida` | evento | 2,7% |
| `crescer_devagar` | evento | 2,6% |
| `irmao_mora_longe` | evento | 2,6% |
| `rua_em_obra` | evento | 2,6% |
| `escola_de_samba` | jogada | 2,6% |
| `tatuagem` | evento | 2,6% |
| `mudar_para_a_praia` | evento | 2,6% |
| `o_convite_de_la` | evento | 2,6% |
| `demiurgo_papel_plano` | evento | 2,6% |
| `festa_vazou` | evento | 2,6% |
| `bolao_do_trabalho` | evento | 2,6% |
| `demiurgo_barraca_plano` | evento | 2,6% |
| `o_contrato_que_pode_tudo` | evento | 2,6% |
| `balcao_da_familia` | evento | 2,6% |
| `casa_propria` | evento | 2,6% |
| `franquia` | evento | 2,5% |
| `reforma_da_casa` | evento | 2,5% |
| `a_caixa_na_prateleira` | evento | 2,5% |
| `o_dia_do_sonho_estrela` | evento | 2,5% |
| `a_vigesima_quinta_hora` | evento | 2,5% |
| `cirurgia_de_catarata` | evento | 2,5% |
| `testamento` | evento | 2,5% |
| `o_professor_que_viu` | evento | 2,5% |
| `doar_em_vida` | evento | 2,5% |
| `heranca_do_tio` | evento | 2,5% |
| `pais_na_crise` | npc | 2,5% |
| `e_agora_com_tudo` | evento | 2,5% |
| `a_volta_para_casa` | evento | 2,4% |
| `demiurgo_quarto_sem_trabalho` | evento | 2,4% |
| `o_acompanhante` | evento | 2,4% |
| `fazenda_a_venda` | evento | 2,4% |
| `o_seu_sotaque` | evento | 2,4% |
| `o_aniversario_no_mudo` | evento | 2,4% |
| `demiurgo_oficio_sem_trabalho` | evento | 2,4% |
| `festa_de_sao_joao` | evento | 2,4% |
| `assalto_no_onibus` | evento | 2,3% |
| `cobra_voce` | npc | 2,3% |
| `amigo_pede_de_novo` | npc | 2,3% |
| `a_foto_sem_voce` | evento | 2,3% |
| `sovina_ou_sabio` | evento | 2,3% |
| `a_piada_que_voce_entendeu` | evento | 2,3% |
| `pais_envelhece` | evento | 2,3% |
| `cobranca_de_notas` | npc | 2,2% |
| `queda` | evento | 2,2% |
| `companhia_para_a_praca` | evento | 2,2% |
| `a_primeira_turma` | evento | 2,2% |
| `retorno_carteira` | evento | 2,2% |
| `baile_da_terceira_idade` | evento | 2,2% |
| `surto_no_bairro` | evento | 2,2% |
| `o_sapato_de_volta` | evento | 2,2% |
| `retorno_carta` | evento | 2,2% |
| `gerente_do_banco` | evento | 2,2% |
| `missa_em_familia` | acao | 2,1% |
| `escrever_memorias` | evento | 2,1% |
| `bloco_de_carnaval` | evento | 2,1% |
| `reuniao_de_condominio` | evento | 2,1% |
| `plano_de_negocios` | evento | 2,1% |
| `imposto_alto_no_contracheque` | evento | 2,1% |
| `grupo_de_jovens` | evento | 2,1% |
| `concorrente_gigante` | evento | 2,1% |
| `bateu_o_carro` | evento | 2,1% |
| `o_filtro_de_barro` | evento | 2,0% |
| `o_lote_borrado` | evento | 2,0% |
| `a_pasta_dos_filhos` | evento | 2,0% |
| `namorar_depois_dos_60` | evento | 2,0% |
| `carteira_da_diarista` | evento | 2,0% |
| `crianca_ansiosa` | evento | 2,0% |
| `uma_assinatura_curta` | evento | 1,9% |
| `alavancagem` | evento | 1,9% |
| `tentacao_no_trabalho` | evento | 1,9% |
| `a_fila_que_andou` | evento | 1,9% |
| `conselho_de_fachada` | evento | 1,9% |
| `balcao_de_crianca` | evento | 1,9% |
| `moeda_digital` | evento | 1,9% |
| `titulo_eleitor` | evento | 1,9% |
| `sair_de_casa` | evento | 1,9% |
| `remorso_aperta` | evento | 1,9% |
| `a_folha_rosa` | evento | 1,9% |
| `dolar_barato` | evento | 1,9% |
| `entregador_chuva` | evento | 1,9% |
| `ceia_de_natal` | evento | 1,8% |
| `a_cadeira_com_o_seu_nome` | evento | 1,8% |
| `o_numero_que_faltou` | evento | 1,8% |
| `convite_do_luxo` | evento | 1,8% |
| `a_medida_da_sirene` | evento | 1,8% |
| `a_fila_dos_brinquedos` | evento | 1,8% |
| `as_ferias_no_brasil` | evento | 1,8% |
| `o_primeiro_da_familia` | evento | 1,8% |
| `nem_daqui_nem_de_la` | evento | 1,8% |
| `birra_no_mercado` | evento | 1,8% |
| `separacao` | evento | 1,8% |
| `imovel_valorizou` | evento | 1,8% |
| `cripto_fomo` | evento | 1,8% |
| `pede_um_favor_a_voce` | npc | 1,8% |
| `alugueis_dos_fundos` | evento | 1,8% |
| `bancar_quem_sai` | jogada | 1,8% |
| `a_sola_que_abriu` | evento | 1,7% |
| `a_matricula_e_o_turno` | evento | 1,7% |
| `idh_em_queda` | evento | 1,7% |
| `jantar_esfriou` | npc | 1,7% |
| `a_ladeira_das_dez` | evento | 1,7% |
| `reencontro_amigo` | evento | 1,7% |
| `quem_ficou_ate_mais_tarde` | evento | 1,7% |
| `a_receita_do_ajudante` | evento | 1,7% |
| `produto_viralizou` | evento | 1,7% |
| `filho_foi_embora` | npc | 1,7% |
| `contar_do_namoro` | evento | 1,7% |
| `casamento_do_filho` | evento | 1,7% |
| `greve_dos_onibus` | evento | 1,7% |
| `filho_primeiro_salario` | npc | 1,7% |
| `cobranca_do_casamento` | npc | 1,7% |
| `estatua_pichada` | evento | 1,7% |
| `o_produto_envelheceu` | evento | 1,6% |
| `chefe_hora_extra` | npc | 1,6% |
| `o_dono_quebrado_pede_emprego` | npc | 1,6% |
| `o_chiado_no_telescopio` | evento | 1,6% |
| `maratona` | evento | 1,6% |
| `festa_de_15` | evento | 1,6% |
| `a_cadeira_vazia_na_calcada` | evento | 1,6% |
| `as_duas_conducoes` | evento | 1,6% |
| `multa_e_batida` | evento | 1,6% |
| `olimpiada_do_instituto` | evento | 1,6% |
| `festa_sem_pais` | evento | 1,5% |
| `o_dia_do_sonho_familia_grande` | evento | 1,5% |
| `a_vila_do_poco` | evento | 1,5% |
| `investidor_anjo` | evento | 1,5% |
| `retirada_demais` | evento | 1,5% |
| `o_debate_na_tv` | evento | 1,5% |
| `o_quarto_andar_sem_elevador` | evento | 1,5% |
| `convite_para_palestrar` | evento | 1,5% |
| `voltar_estudar` | evento | 1,5% |
| `o_vizinho_que_so_acenava` | evento | 1,5% |
| `vaga_sobrando` | evento | 1,5% |
| `o_video_que_viralizou` | evento | 1,5% |
| `apartamento_na_planta` | evento | 1,5% |
| `a_medida_da_escola` | evento | 1,5% |
| `o_convite_do_clube` | evento | 1,5% |
| `juros_baixos_euforia` | evento | 1,5% |
| `promocao` | evento | 1,5% |
| `juros_compostos` | evento | 1,5% |
| `passear_pet` | acao | 1,5% |
| `os_brasileiros_de_la` | evento | 1,5% |
| `pedem_sua_opiniao` | evento | 1,5% |
| `quatro_consertos` | evento | 1,5% |
| `retorno_calcada` | evento | 1,5% |
| `a_engenheira_saiu` | evento | 1,5% |
| `livro_viralizou` | evento | 1,5% |
| `a_primeira_cadeira_vazia` | evento | 1,5% |
| `convite_igreja` | npc | 1,4% |
| `a_banca_de_bolos` | npc | 1,4% |
| `pais_separados_natal` | evento | 1,4% |
| `a_ceia_as_seis` | evento | 1,4% |
| `concurso_lotado` | evento | 1,4% |
| `o_arquivo_da_chuva` | evento | 1,4% |
| `fundo_da_familia` | npc | 1,4% |
| `bolsa_la_fora` | evento | 1,4% |
| `pobreza_na_porta` | evento | 1,4% |
| `o_restaurante_do_primeiro_encontro` | evento | 1,4% |
| `pensar_em_adotar` | evento | 1,4% |
| `rompimento` | npc | 1,4% |
| `casa_na_praia` | evento | 1,4% |
| `seguranca_particular` | evento | 1,4% |
| `sem_lista_de_presenca` | evento | 1,4% |
| `a_aposta_da_fortuna` | evento | 1,4% |
| `filho_planilha_da_velhice` | npc | 1,4% |
| `chefe_injusto` | evento | 1,4% |
| `colega_de_licenca` | evento | 1,4% |
| `o_padrinho_politico` | evento | 1,4% |
| `retorno_conta` | evento | 1,4% |
| `o_texto_que_sumiu` | evento | 1,4% |
| `ponto_comercial` | evento | 1,4% |
| `a_roupa_sem_a_foto` | evento | 1,3% |
| `o_casaco_no_armario` | evento | 1,3% |
| `a_plateia_de_onze` | evento | 1,3% |
| `bolsa_subiu_sem_voce` | evento | 1,3% |
| `mural_de_problemas` | jogada | 1,3% |
| `a_cuia_que_nao_voltou` | evento | 1,3% |
| `inquilino_sumiu` | evento | 1,3% |
| `a_caixa_que_nunca_abre` | evento | 1,3% |
| `a_dor_em_outra_lingua` | evento | 1,3% |
| `sorte_grande_imperio` | evento | 1,3% |
| `cuidar_netos` | acao | 1,3% |
| `inquilino_dos_sonhos` | evento | 1,3% |
| `a_vaga_no_banco` | evento | 1,3% |
| `mestrado_fora` | evento | 1,3% |
| `compra_por_impulso` | evento | 1,3% |
| `ninguem_conhece` | evento | 1,3% |
| `sucessao_coroa` | evento | 1,3% |
| `o_boato_cresceu` | evento | 1,3% |
| `volta_terra` | evento | 1,3% |
| `o_mestrado` | evento | 1,3% |
| `a_encomenda_grande` | evento | 1,2% |
| `a_oficina_prometida` | evento | 1,2% |
| `a_medida_da_agua` | evento | 1,2% |
| `o_aprendiz_voltou` | evento | 1,2% |
| `consorcio` | evento | 1,2% |
| `a_ligacao_de_domingo` | npc | 1,2% |
| `cobranca_da_magoa` | npc | 1,2% |
| `pousada_na_praia` | evento | 1,2% |
| `o_guarana_a_preco_de_joia` | evento | 1,2% |
| `plantao_lotado` | evento | 1,2% |
| `apuracao_do_carnaval` | evento | 1,2% |
| `retiro_da_igreja` | evento | 1,2% |
| `filho_pede_ajuda` | npc | 1,2% |
| `viaduto_pela_metade` | evento | 1,2% |
| `o_ano_a_mais` | evento | 1,2% |
| `festival_do_boi` | evento | 1,2% |
| `sucessao_regime` | evento | 1,2% |
| `o_penalti_que_nao_foi` | evento | 1,1% |
| `juros_altos_rendendo` | evento | 1,1% |
| `o_quarto_vazio` | evento | 1,1% |
| `dezoito_assinaturas` | evento | 1,1% |
| `a_mala_no_corredor` | evento | 1,1% |
| `a_primeira_semana` | evento | 1,1% |
| `duas_paradas_no_mesmo_dia` | evento | 1,1% |
| `emprestimo_ao_irmao` | evento | 1,1% |
| `primeiro_container` | evento | 1,1% |
| `oitocentas_cadeiras` | evento | 1,1% |
| `o_turno_sem_ravi` | evento | 1,1% |
| `atendimento_robo` | evento | 1,1% |
| `chefe_novo` | evento | 1,1% |
| `aposentadoria_ativa` | evento | 1,1% |
| `o_personagem_que_era_o_tio` | evento | 1,1% |
| `colega_rouba_ideia` | npc | 1,1% |
| `a_republica` | evento | 1,1% |
| `a_dp` | evento | 1,1% |
| `aposentadoria_nao_da` | npc | 1,1% |
| `propina_da_empreiteira` | evento | 1,1% |
| `a_vaga_na_sua_area` | evento | 1,1% |
| `a_primeira_autopsia` | evento | 1,1% |
| `demissao_com_fortuna` | evento | 1,1% |
| `equipe_para_desmontar` | jogada | 1,1% |
| `carreira_futebol` | evento | 1,0% |
| `academia_de_janeiro` | evento | 1,0% |
| `ajudar_na_coleta` | evento | 1,0% |
| `geada_no_sul` | evento | 1,0% |
| `desemprego_em_alta` | evento | 1,0% |
| `a_cerca_da_mata` | evento | 1,0% |
| `padrao_de_vida` | evento | 1,0% |
| `a_crise_do_setimo_ano` | evento | 1,0% |
| `contaram_do_esquema` | evento | 1,0% |
| `ressaca_do_mar` | evento | 1,0% |
| `o_conselho_vetou` | evento | 1,0% |
| `romance_no_trabalho` | evento | 1,0% |
| `doenca_de_quem_ama` | evento | 1,0% |
| `pib_recorde` | evento | 1,0% |
| `contas_do_milhao` | evento | 1,0% |
| `pescaria_no_pantanal` | evento | 1,0% |
| `o_partido_bate_na_porta` | evento | 1,0% |
| `imposto_baixo_sobrou` | evento | 1,0% |
| `mae_quer_voltar_a_trabalhar` | evento | 1,0% |
| `mei_negocio` | evento | 1,0% |
| `o_irmao_viu` | npc | 1,0% |
| `contrato_por_hora` | evento | 1,0% |
| `holding_da_familia` | evento | 1,0% |
| `tudo_pela_sua_mesa` | evento | 1,0% |
| `amor_paga_a_conta` | npc | 1,0% |
| `apartamento_decorado` | evento | 1,0% |
| `a_historia_no_almoco` | evento | 1,0% |
| `depois_do_cargo` | evento | 1,0% |
| `o_grupo_do_trabalho` | evento | 0,9% |
| `proposta_da_europa` | evento | 0,9% |
| `a_bateria_disputada` | evento | 0,9% |
| `sorte_grande_presidencia` | evento | 0,9% |
| `chaves_do_apartamento` | evento | 0,9% |
| `estatua_derrubada` | evento | 0,9% |
| `o_diploma_de_tecnologia` | evento | 0,9% |
| `fim_do_amor` | npc | 0,9% |
| `idh_muito_alto` | evento | 0,9% |
| `cartao_credito` | evento | 0,9% |
| `o_degrau_do_onibus` | evento | 0,9% |
| `pix_para_a_cidade` | jogada | 0,9% |
| `amor_quadro_de_tarefas` | npc | 0,9% |
| `o_lado_errado_da_rua` | evento | 0,9% |
| `festa_surpresa` | evento | 0,9% |
| `cidadania_italiana` | evento | 0,9% |
| `preco_do_pao` | evento | 0,9% |
| `a_carta_do_hemocentro` | evento | 0,9% |
| `onde_enterrar` | npc | 0,9% |
| `voce_e_de_onde` | evento | 0,9% |
| `o_rival_levou_seu_gerente` | npc | 0,9% |
| `irmao_doente` | evento | 0,9% |
| `socio_sumiu` | evento | 0,9% |
| `fiscalizacao` | evento | 0,9% |
| `quem_cuida_de_quem_cuida` | evento | 0,9% |
| `a_aposta_escondida` | evento | 0,9% |
| `telefone_de_longe` | evento | 0,9% |
| `quem_sabe_abrir` | evento | 0,9% |
| `votacao_polemica` | evento | 0,9% |
| `oferece_ajuda` | npc | 0,8% |
| `desigualdade_no_jornal` | evento | 0,8% |
| `blitz_toda_noite` | evento | 0,8% |
| `pressao_alta` | evento | 0,8% |
| `crise_40` | evento | 0,8% |
| `a_medida_das_arvores` | evento | 0,8% |
| `noite_de_stand_up` | evento | 0,8% |
| `cripto_de_novo` | acao | 0,8% |
| `a_chefe_do_estagio_ligou` | evento | 0,8% |
| `operacao_policial` | evento | 0,8% |
| `nao_para_quieto` | evento | 0,8% |
| `filho_quer_carro` | evento | 0,8% |
| `mesa_cheia` | evento | 0,8% |
| `a_conversa_que_faltava` | npc | 0,8% |
| `o_trabalho_em_dupla` | evento | 0,8% |
| `a_prova_da_noite` | evento | 0,8% |
| `a_visita_de_quinze_dias` | npc | 0,8% |
| `o_diploma_de_professor` | evento | 0,8% |
| `filho_quer_trabalhar_na_empresa` | npc | 0,8% |
| `a_medida_das_visitas` | evento | 0,8% |
| `tornar_se_dispensavel` | jogada | 0,8% |
| `amigo_muda_de_cidade` | npc | 0,8% |
| `quem_achou_o_tesouro` | evento | 0,8% |
| `blindar_contas` | acao | 0,8% |
| `o_diploma_de_artes` | evento | 0,8% |
| `o_jantar_dos_ricos` | evento | 0,8% |
| `bancar_presidente` | jogada | 0,8% |
| `naturalizacao` | evento | 0,8% |
| `amigo_lembra_zoeira` | npc | 0,7% |
| `a_remessa` | npc | 0,7% |
| `o_diploma_de_leis_e_contas` | evento | 0,7% |
| `concurso_em_brasilia` | evento | 0,7% |
| `juros_altos` | evento | 0,7% |
| `crise_no_setor` | evento | 0,7% |
| `grade_na_janela` | evento | 0,7% |
| `o_turno_disputado` | evento | 0,7% |
| `o_caderno_lido` | evento | 0,7% |
| `o_povo_da_rua_3` | evento | 0,7% |
| `duas_empresas_numa_so` | evento | 0,7% |
| `clientes_sumiram` | evento | 0,7% |
| `foto_de_campanha` | evento | 0,7% |
| `sociedade_amigo` | evento | 0,7% |
| `sabado_com_os_sobrinhos` | evento | 0,7% |
| `vontade_festa_de_80` | npc | 0,7% |
| `proposta_remota` | evento | 0,7% |
| `aniversario_de_gemeos` | evento | 0,7% |
| `herdeiro_gastao` | evento | 0,7% |
| `envelhecer_em_que_lingua` | evento | 0,7% |
| `a_volta_ao_mundo` | evento | 0,7% |
| `dois_que_nao_se_falam` | evento | 0,7% |
| `o_mais_rico_quer_a_sua_empresa` | evento | 0,7% |
| `a_turne_ou_a_casa` | evento | 0,7% |
| `clinica_particular_contrata` | evento | 0,7% |
| `fa_obcecado` | evento | 0,7% |
| `hospital_sem_insumo` | evento | 0,7% |
| `depois_do_calote` | evento | 0,7% |
| `cursinho_comunitario` | evento | 0,7% |
| `comecar_terapia` | evento | 0,7% |
| `filho_apresenta_namoro` | npc | 0,7% |
| `cobranca_do_filho` | npc | 0,6% |
| `o_curso_errado` | evento | 0,6% |
| `emprego_artes` | evento | 0,6% |
| `edital_de_cultura` | evento | 0,6% |
| `fundacao` | jogada | 0,6% |
| `investimento_rotina` | evento | 0,6% |
| `nega_ajuda` | npc | 0,6% |
| `a_assinatura_na_receita` | evento | 0,6% |
| `mais_uma_mudanca` | evento | 0,6% |
| `filho_passou_longe` | npc | 0,6% |
| `o_lugar_que_voce_viu` | evento | 0,6% |
| `layoff_por_email` | evento | 0,6% |
| `obra_grande_no_norte` | evento | 0,6% |
| `imovel_na_baixa` | evento | 0,6% |
| `acampamento_na_porta` | evento | 0,6% |
| `concorrente_de_fora` | evento | 0,6% |
| `casamento_dos_outros` | evento | 0,6% |
| `cripto_disparou` | evento | 0,6% |
| `a_visita_de_caio` | evento | 0,6% |
| `dolar_disparou` | evento | 0,6% |
| `favor_do_presidente` | evento | 0,6% |
| `netos_nas_ferias` | evento | 0,6% |
| `o_diploma_de_engenharia` | evento | 0,6% |
| `proposta_de_compra` | evento | 0,6% |
| `os_dois_carimbos` | evento | 0,6% |
| `sair_de_casa_cedo` | evento | 0,6% |
| `solucao_inesperada` | evento | 0,6% |
| `amigo_ficou_rico` | npc | 0,6% |
| `o_sorriso_do_casamento` | evento | 0,6% |
| `emprego_tecnologia` | evento | 0,6% |
| `trator_aos_dez` | evento | 0,6% |
| `cupula_la_fora` | evento | 0,6% |
| `o_guiche_fechado` | evento | 0,5% |
| `trazer_para_perto` | evento | 0,5% |
| `a_propina_da_escola` | evento | 0,5% |
| `family_office` | evento | 0,5% |
| `colega_happy_hour` | npc | 0,5% |
| `sorte_grande_estrela` | evento | 0,5% |
| `a_carta_para_depois` | evento | 0,5% |
| `crise_de_ansiedade` | evento | 0,5% |
| `agro_na_cidade` | evento | 0,5% |
| `processo_trabalhista` | evento | 0,5% |
| `o_mural_do_boton` | evento | 0,5% |
| `embaixador_pede` | evento | 0,5% |
| `noite_da_apuracao` | evento | 0,5% |
| `o_primeiro_neto` | evento | 0,5% |
| `estagio_do_pai` | evento | 0,5% |
| `marca_em_alta` | evento | 0,5% |
| `mutirao_de_cirurgias` | evento | 0,5% |
| `a_convocacao` | evento | 0,5% |
| `alguem_especial` | evento | 0,5% |
| `heranca` | evento | 0,5% |
| `set_de_gravacao` | evento | 0,5% |
| `peneira_do_sobrenome` | evento | 0,5% |
| `cargo_no_gabinete` | evento | 0,5% |
| `moto_na_chuva` | evento | 0,5% |
| `demiurgo_barraca_viagem` | evento | 0,5% |
| `fazer_as_pazes` | acao | 0,5% |
| `a_rede_na_varanda_dos_outros` | evento | 0,5% |
| `mutirao_da_laje` | evento | 0,5% |
| `despejo` | evento | 0,5% |
| `cidadania_do_bisavo` | evento | 0,5% |
| `tradutor_da_familia` | evento | 0,5% |
| `inflacao_no_mercado` | evento | 0,5% |
| `ex_nas_redes` | evento | 0,5% |
| `a_empresa_sem_voce` | evento | 0,5% |
| `guerra_na_escola` | evento | 0,5% |
| `a_bateria_do_hospital` | evento | 0,5% |
| `estudar_com_crianca_no_colo` | evento | 0,5% |
| `as_bodas` | evento | 0,5% |
| `rua_contra_a_taxa_da_coroa` | evento | 0,5% |
| `dois_nomes_no_pedido` | evento | 0,5% |
| `a_auditoria` | evento | 0,5% |
| `promessa_da_mae` | evento | 0,5% |
| `desfile_das_campeas` | evento | 0,5% |
| `critico_no_salao` | evento | 0,5% |
| `fila_do_posto` | evento | 0,5% |
| `tomar_o_poder` | jogada | 0,5% |
| `a_primeira_frase` | evento | 0,4% |
| `como_pagar_a_faculdade` | evento | 0,4% |
| `bolsa_derreteu` | evento | 0,4% |
| `acoes_da_startup` | evento | 0,4% |
| `festival_lotado` | evento | 0,4% |
| `operacao_no_gabinete` | evento | 0,4% |
| `escola_militar` | evento | 0,4% |
| `demiurgo_gravador_viagem` | evento | 0,4% |
| `ex_reencontro` | evento | 0,4% |
| `filho_convocado` | evento | 0,4% |
| `joias_no_cofre` | evento | 0,4% |
| `auxilio_na_conta` | evento | 0,4% |
| `confeitaria_da_vo` | evento | 0,4% |
| `a_quinta_sem_cafe` | evento | 0,4% |
| `burnout_empresa` | evento | 0,4% |
| `funcionario_genial` | evento | 0,4% |
| `a_lista_da_revista` | evento | 0,4% |
| `qualidade_premiada` | evento | 0,4% |
| `final_da_copa` | evento | 0,4% |
| `demiurgo_chaves_viagem` | evento | 0,4% |
| `demiurgo_oficio_viagem` | evento | 0,4% |
| `o_cracha_guardado` | evento | 0,4% |
| `o_dado_que_sobrou` | evento | 0,4% |
| `a_turma_de_vinte_anos` | evento | 0,4% |
| `safra_recorde` | evento | 0,4% |
| `assembleia_do_predio` | evento | 0,4% |
| `o_que_voce_colou` | evento | 0,4% |
| `bola_autografada` | evento | 0,4% |
| `o_que_pensa_de_voce` | npc | 0,4% |
| `desfile_de_sete_de_setembro` | evento | 0,4% |
| `meia_hora_sem_ninguem` | evento | 0,4% |
| `chantagem_do_esquema` | npc | 0,4% |
| `intercambio_pago` | evento | 0,4% |
| `emprego_educacao` | evento | 0,4% |
| `pane_no_voo` | evento | 0,4% |
| `setor_aquecido` | evento | 0,4% |
| `noite_as_quatro_da_tarde` | evento | 0,4% |
| `shows_cancelados` | evento | 0,4% |
| `filho_briga_na_escola` | npc | 0,4% |
| `o_seu_sonho_nas_maos` | evento | 0,4% |
| `o_frasco_sem_rotulo` | evento | 0,4% |
| `o_que_ravi_aprendeu` | evento | 0,4% |
| `cozinha_da_fundacao` | evento | 0,4% |
| `passou_mal_de_novo` | npc | 0,4% |
| `o_processo_da_dona_lazara` | evento | 0,4% |
| `duas_empresas_uma_agenda` | evento | 0,4% |
| `emprestimo_de_volta` | evento | 0,4% |
| `bodas_de_prata` | evento | 0,4% |
| `escola_integral` | evento | 0,4% |
| `viralizou` | evento | 0,4% |
| `devedor_some` | npc | 0,4% |
| `carro_de_presente` | evento | 0,4% |
| `fila_do_emprego` | evento | 0,4% |
| `noite_de_corridas` | evento | 0,4% |
| `voltar_com_o_ex` | npc | 0,4% |
| `colega_cobre_voce` | npc | 0,4% |
| `a_conta_da_van` | evento | 0,4% |
| `ate_dar_o_ponto` | evento | 0,4% |
| `a_primeira_jabuticaba` | evento | 0,4% |
| `emprego_engenharia` | evento | 0,4% |
| `arrojado_na_queda` | evento | 0,4% |
| `ano_no_prejuizo` | evento | 0,4% |
| `plantao_que_nao_acaba` | evento | 0,4% |
| `la_fora_comprando` | evento | 0,4% |
| `o_dia_do_sonho_presidencia` | evento | 0,3% |
| `depois_da_venda` | evento | 0,3% |
| `celular_dos_pais` | npc | 0,3% |
| `infancia_no_palacio` | evento | 0,3% |
| `a_ultima_vaga` | evento | 0,3% |
| `o_banco_da_praca` | evento | 0,3% |
| `treinar_no_clube` | acao | 0,3% |
| `turno_extra_na_fabrica` | evento | 0,3% |
| `imposto_sobre_fortunas` | evento | 0,3% |
| `convite_para_ministro` | evento | 0,3% |
| `fronteira_fechada` | evento | 0,3% |
| `a_baba_foi_embora` | evento | 0,3% |
| `o_programa_que_ninguem_pediu` | evento | 0,3% |
| `jubilamento` | evento | 0,3% |
| `natal_com_politica` | evento | 0,3% |
| `gorjeta_boa` | evento | 0,3% |
| `fim_de_semana_no_sitio` | evento | 0,3% |
| `importado_ficou_caro` | evento | 0,3% |
| `ajudar_com_a_casa` | acao | 0,3% |
| `a_conta_da_coroa` | evento | 0,3% |
| `a_ordem_errada` | evento | 0,3% |
| `o_dia_sem_postar` | evento | 0,3% |
| `bater_o_pe_com_o_chefe` | evento | 0,3% |
| `este_e_o_ano` | evento | 0,3% |
| `emprego_negocios` | evento | 0,3% |
| `bico_na_expansao` | evento | 0,3% |
| `cripto_derreteu` | evento | 0,3% |
| `obra_do_predio` | evento | 0,3% |
| `o_rival_na_festa` | npc | 0,3% |
| `demiurgo_quarto_sabe` | evento | 0,3% |
| `seis_minutos_antes` | evento | 0,3% |
| `o_primeiro_bilhao` | evento | 0,3% |
| `demiurgo_papel_magoa` | evento | 0,3% |
| `quarenta_e_nove` | evento | 0,3% |
| `happy_hour` | acao | 0,3% |
| `aprovado_concurso_estudo` | evento | 0,3% |
| `a_mao_da_madrugada` | evento | 0,3% |
| `a_mostra_no_corredor` | evento | 0,3% |
| `tarifa_do_app` | evento | 0,3% |
| `primeiro_funcionario` | evento | 0,3% |
| `os_amigos_de_antes` | evento | 0,3% |
| `paparazzi` | evento | 0,3% |
| `posto_que_funciona` | evento | 0,3% |
| `obra_ou_hospital` | evento | 0,3% |
| `enchente_na_cidade` | evento | 0,3% |
| `demiurgo_papel_sabe` | evento | 0,3% |
| `ex_namora_amigo` | evento | 0,3% |
| `cento_e_vinte_dias` | evento | 0,3% |
| `comprar_de_quem` | evento | 0,3% |
| `o_gato_no_telhado` | evento | 0,3% |
| `herdeiros_de_olho` | evento | 0,3% |
| `carona_de_madrugada` | npc | 0,3% |
| `safra_ou_geada` | evento | 0,3% |
| `ramo_em_crise` | evento | 0,3% |
| `ex_saudade_de_quem_foi` | evento | 0,3% |
| `a_ultima_pagina` | evento | 0,3% |
| `a_aula_que_desandou` | evento | 0,3% |
| `convite_para_candidatura` | evento | 0,3% |
| `piramide_no_grupo` | npc | 0,3% |
| `programa_de_moradia` | evento | 0,3% |
| `ferias_do_dono` | evento | 0,3% |
| `feirao_limpa_nome` | evento | 0,3% |
| `presidir_cpi` | evento | 0,3% |
| `demiurgo_quarto_magoa` | evento | 0,3% |
| `demiurgo_chaves_magoa` | evento | 0,3% |
| `amor_sempre_trabalhando` | npc | 0,3% |
| `oito_segundos` | evento | 0,3% |
| `lembranca_primeiro_amor` | evento | 0,3% |
| `o_amor_quer_voltar` | npc | 0,3% |
| `a_fonte_no_estacionamento` | evento | 0,3% |
| `convite_para_o_palco_grande` | evento | 0,3% |
| `o_preco_remarcado` | evento | 0,3% |
| `leilao_da_obra` | evento | 0,3% |
| `a_tregua_do_rival` | npc | 0,3% |
| `demiurgo_visita_magoa` | evento | 0,3% |
| `caramelo_envelhece` | npc | 0,3% |
| `o_sal_do_patrao` | evento | 0,3% |
| `a_gambiarra_da_creche` | evento | 0,3% |
| `o_resultado_que_nao_se_repete` | evento | 0,3% |
| `ano_de_prejuizo` | evento | 0,3% |
| `expandir_na_alta` | evento | 0,3% |
| `decreto_da_economia` | evento | 0,3% |
| `padrinho_casamento` | npc | 0,2% |
| `filho_hamburgueria` | npc | 0,2% |
| `quinze_de_quinze` | evento | 0,2% |
| `o_menino_e_o_pacote_de_fralda` | evento | 0,2% |
| `apresentacao_para_a_diretoria` | evento | 0,2% |
| `fundacao_com_seu_nome` | evento | 0,2% |
| `trazer_a_copa` | jogada | 0,2% |
| `rua_com_seu_nome` | evento | 0,2% |
| `a_escola_de_novo` | evento | 0,2% |
| `as_visitas_de_novo` | evento | 0,2% |
| `picadeiro` | evento | 0,2% |
| `o_rival_quer_comprar` | npc | 0,2% |
| `demiurgo_gravador_magoa` | evento | 0,2% |
| `a_moradora_e_o_robo` | evento | 0,2% |
| `dezessete_minutos` | evento | 0,2% |
| `vestibular_preparado` | evento | 0,2% |
| `a_parede_que_ninguem_vai_ver` | evento | 0,2% |
| `o_nome_no_relatorio` | evento | 0,2% |
| `a_janela_fechou` | evento | 0,2% |
| `zona_franca` | evento | 0,2% |
| `transito_de_sp` | evento | 0,2% |
| `black_friday` | evento | 0,2% |
| `amigo_sumiu_e_voltou` | npc | 0,2% |
| `sucessao_na_empresa` | evento | 0,2% |
| `demiurgo_palavra_magoa` | evento | 0,2% |
| `show_no_bar` | evento | 0,2% |
| `vereador` | evento | 0,2% |
| `ex_casou` | npc | 0,2% |
| `irmao_desempregado` | npc | 0,2% |
| `irmao_aposentou` | evento | 0,2% |
| `um_envelope_sem_nome` | evento | 0,2% |
| `depois_da_assembleia` | evento | 0,2% |
| `a_divida_vem_a_tona` | evento | 0,2% |
| `a_foto_retocada` | evento | 0,2% |
| `presidente_pediu_as_contas` | evento | 0,2% |
| `startup_dos_ex_funcionarios` | evento | 0,2% |
| `amor_quer_mudar_de_carreira` | npc | 0,2% |
| `estrutura_parada` | evento | 0,2% |
| `conta_na_suica` | evento | 0,2% |
| `paciente_famoso` | evento | 0,2% |
| `demiurgo_visita_casa` | evento | 0,2% |
| `irmaos_brigam` | evento | 0,2% |
| `o_diploma_de_um_lado_so` | evento | 0,2% |
| `o_laboratorio_apaga_a_luz` | evento | 0,2% |
| `assumir_negocio` | evento | 0,2% |
| `a_ultima_chuva` | evento | 0,2% |
| `a_franja` | evento | 0,2% |
| `a_neblina_e_o_aniversario` | evento | 0,2% |
| `plano_de_saude_subiu` | evento | 0,2% |
| `padrao_aperta` | evento | 0,2% |
| `filho_quer_curso_caro` | npc | 0,2% |
| `filho_distante` | npc | 0,2% |
| `homenagem_no_trabalho` | evento | 0,2% |
| `festa_de_80` | acao | 0,2% |
| `a_meia_furada` | evento | 0,2% |
| `o_juri_de_mentira` | evento | 0,2% |
| `os_dois_lados` | evento | 0,2% |
| `os_onibus_de_novo` | evento | 0,2% |
| `segredo_de_familia` | npc | 0,2% |
| `faculdade_vida` | evento | 0,2% |
| `tosse_cronica` | evento | 0,2% |
| `renegociar_divida` | evento | 0,2% |
| `a_maquina_parou` | evento | 0,2% |
| `antes_do_sinal` | evento | 0,2% |
| `tentar_outra_cidade` | evento | 0,2% |
| `o_seu_outro_passaporte` | npc | 0,2% |
| `o_botao_de_parada` | evento | 0,2% |
| `a_peca_que_estava_boa` | evento | 0,2% |
| `a_campanha_do_xarope` | evento | 0,2% |
| `proposta_sao_paulo` | evento | 0,2% |
| `frete_sumiu` | evento | 0,2% |
| `fiador` | npc | 0,2% |
| `o_recall` | evento | 0,2% |
| `jubileu` | evento | 0,2% |
| `vista_da_cobertura` | evento | 0,2% |
| `o_conselho_te_chama` | evento | 0,2% |
| `demiurgo_chaves_casa` | evento | 0,2% |
| `intercambio` | evento | 0,2% |
| `tocar_o_negocio` | acao | 0,2% |
| `o_sapato_que_apertava` | evento | 0,2% |
| `reforma_sem_fim` | evento | 0,2% |
| `festa_surpresa_para` | npc | 0,2% |
| `shopping_lotado` | evento | 0,2% |
| `dolar_virou_salario` | evento | 0,2% |
| `oposicao_na_tv` | evento | 0,2% |
| `o_bicho_herdeiro` | evento | 0,2% |
| `o_processo_da_marca` | npc | 0,2% |
| `demiurgo_papel_casa` | evento | 0,2% |
| `reencontro_paixao` | evento | 0,2% |
| `o_dia_do_sonho_imperio` | evento | 0,2% |
| `a_mesa_nove` | evento | 0,2% |
| `a_redacao_de_seis_linhas` | evento | 0,2% |
| `o_dinheiro_da_professora` | evento | 0,2% |
| `carregar_a_geladeira` | evento | 0,2% |
| `ferias_coletivas` | evento | 0,2% |
| `a_sirene_de_novo` | evento | 0,2% |
| `imposto_do_ano` | evento | 0,2% |
| `internato_real` | evento | 0,2% |
| `assumir_a_fazenda` | evento | 0,2% |
| `cliente_duvidoso` | evento | 0,2% |
| `turne_nacional` | evento | 0,2% |
| `guerra_comercial` | evento | 0,2% |
| `protesto_na_avenida` | evento | 0,2% |
| `ministro_pede_ajuste` | evento | 0,2% |
| `regra_sob_medida` | evento | 0,2% |
| `familia_descobre_o_testamento` | evento | 0,2% |
| `demiurgo_barraca_casa` | evento | 0,2% |
| `demiurgo_palavra_casa` | evento | 0,2% |
| `vicio_aposta` | evento | 0,2% |
| `o_caso_vem_a_tona` | evento | 0,2% |
| `a_ponte_de_macarrao` | evento | 0,2% |
| `time_a_venda` | evento | 0,2% |
| `cpi_da_campanha` | evento | 0,2% |
| `os_partidos_na_sua_sala` | evento | 0,2% |
| `ferias_com_a_familia_do_amor` | npc | 0,2% |
| `aposentado_quer_ajudar_na_empresa` | npc | 0,2% |
| `assinatura_real` | evento | 0,2% |
| `lesao_grave` | evento | 0,2% |
| `concorrente_nova` | evento | 0,2% |
| `divida_publica_assusta` | evento | 0,2% |
| `parcela_da_tv` | npc | 0,1% |
| `briga_de_casal` | npc | 0,1% |
| `a_volta_do_carrinho` | evento | 0,1% |
| `o_ex_quer_um_cafe` | npc | 0,1% |
| `cofrinho_cheio` | evento | 0,1% |
| `recaida_cigarro` | evento | 0,1% |
| `a_folha_que_correu` | evento | 0,1% |
| `greve_do_servidor` | evento | 0,1% |
| `reajuste_dos_servidores` | evento | 0,1% |
| `cura_de_doenca` | jogada | 0,1% |
| `dez_anos_de_empresa` | evento | 0,1% |
| `choque_de_culturas` | evento | 0,1% |
| `pai_namorando_de_novo` | npc | 0,1% |
| `faculdade_depois_dos_60` | npc | 0,1% |
| `etiqueta_real` | evento | 0,1% |
| `paparazzi_real` | evento | 0,1% |
| `mordomias_reais` | evento | 0,1% |
| `conselho_dos_generais` | evento | 0,1% |
| `cliente_preso` | evento | 0,1% |
| `helicoptero_no_teto` | evento | 0,1% |
| `governo_que_voce_elegeu_frente_popular` | evento | 0,1% |
| `convite_do_partido` | evento | 0,1% |
| `ainda_mora_com_pais` | evento | 0,1% |
| `chefe_amigo` | evento | 0,1% |
| `filho_adolescente_porta` | npc | 0,1% |
| `planilha_das_dividas` | evento | 0,1% |
| `racionamento` | evento | 0,1% |
| `cara_de_comercial` | evento | 0,1% |
| `resultado_da_pesquisa` | evento | 0,1% |
| `cobranca_no_telefone` | evento | 0,1% |
| `circo_vai_embora` | evento | 0,1% |
| `feriado_na_praia` | evento | 0,1% |
| `cavalo_campeao` | evento | 0,1% |
| `ameaca_de_sancao` | evento | 0,1% |
| `violencia_vira_manchete` | evento | 0,1% |
| `bonanca_no_governo` | evento | 0,1% |
| `pais_envelhecem` | npc | 0,1% |
| `o_veterano` | evento | 0,1% |
| `a_placa_ou_a_bolsa` | evento | 0,1% |
| `bolsa_de_iniciacao` | evento | 0,1% |
| `chantagem_do_caso` | npc | 0,1% |
| `cursinho_paga_bem` | evento | 0,1% |
| `a_lingua_de_novo` | evento | 0,1% |
| `oferta_pela_subsidiaria` | evento | 0,1% |
| `a_seguranca_da_lista` | evento | 0,1% |
| `ninguem_diz_nao` | evento | 0,1% |
| `cliente_perdeu_tudo` | evento | 0,1% |
| `festa_no_iate` | evento | 0,1% |
| `governo_que_voce_elegeu_corrente_verde` | evento | 0,1% |
| `ex_internado` | evento | 0,1% |
| `amor_vai_embora` | npc | 0,1% |
| `fabrica_de_municao` | evento | 0,1% |
| `quem_aprendeu_ensina` | evento | 0,1% |
| `o_caderno_molhado` | evento | 0,1% |
| `so_por_hoje` | evento | 0,1% |
| `briga_por_heranca` | evento | 0,1% |
| `a_fama_que_chega_antes` | evento | 0,1% |
| `vaga_no_agro` | evento | 0,1% |
| `salario_parcelado` | evento | 0,1% |
| `montadora_vai_fechar` | evento | 0,1% |
| `lista_dos_mais_ricos` | evento | 0,1% |
| `ex_aluna_da_fundacao` | evento | 0,1% |
| `as_arvores_de_novo` | evento | 0,1% |
| `safra_da_fazenda` | evento | 0,1% |
| `hit_viral` | evento | 0,1% |
| `jatinho_para_onde` | evento | 0,1% |
| `setor_afundou` | evento | 0,1% |
| `acordo_abriu_mercado` | evento | 0,1% |
| `cade_investiga` | evento | 0,1% |
| `ex_liga_de_madrugada` | npc | 0,1% |
| `amor_desconfia` | npc | 0,1% |
| `cobrar_divida` | acao | 0,1% |
| `a_cobranca_da_escola` | evento | 0,1% |
| `um_minuto_em_branco` | evento | 0,1% |
| `dizimo` | evento | 0,1% |
| `a_corrida_para_a_maternidade` | evento | 0,1% |
| `o_silencio_de_quinta` | evento | 0,1% |
| `a_testemunha_de_oito_anos` | evento | 0,1% |
| `a_casa_do_casal_que_briga` | evento | 0,1% |
| `o_senhor_da_senha` | evento | 0,1% |
| `proposta_pelo_negocio` | evento | 0,1% |
| `rodada_grande` | evento | 0,1% |
| `grupo_na_capa` | evento | 0,1% |
| `fusao_de_iguais` | evento | 0,1% |
| `quando_voce_vende` | evento | 0,1% |
| `receita_recorde` | evento | 0,1% |
| `casamento_real` | evento | 0,1% |
| `general_ambicioso` | evento | 0,1% |
| `teste_por_indicacao` | evento | 0,1% |
| `caso_do_poderoso` | evento | 0,1% |
| `mansao_vazia` | evento | 0,1% |
| `saudade_de_la` | evento | 0,1% |
| `greve_geral` | evento | 0,1% |
| `reconciliacao` | npc | 0,1% |
| `a_capa_da_revista` | evento | 0,1% |
| `desabafar_o_caso` | acao | 0,1% |
| `apartamento_de_presente` | evento | 0,1% |
| `aluguel_caro` | evento | 0,1% |
| `o_grafico_que_o_diretor_queria` | evento | 0,1% |
| `o_veneno_do_vizinho` | evento | 0,1% |
| `filial_fechando` | evento | 0,1% |
| `construtora_quebrou` | evento | 0,1% |
| `a_copa_chegou` | evento | 0,1% |
| `fundacao_premio` | evento | 0,1% |
| `as_casas_de_novo` | evento | 0,1% |
| `a_cidade_sem_onibus` | evento | 0,1% |
| `quanto_e_isso` | evento | 0,1% |
| `conselho_quer_ceo` | evento | 0,1% |
| `anos_depois_do_poder` | evento | 0,1% |
| `a_impressora_ligada` | evento | 0,1% |
| `ilha_particular` | evento | 0,1% |
| `dono_do_clube` | evento | 0,1% |
| `escandalo_do_lobby` | evento | 0,1% |
| `confessar_o_caso` | acao | 0,1% |
| `o_neto_no_fim_de_semana` | evento | 0,1% |
| `negocio_em_crise` | evento | 0,1% |
| `aperto_do_mes` | evento | 0,1% |
| `a_caixa_de_sapato` | evento | 0,1% |
| `o_cachorro_do_morador_de_rua` | evento | 0,1% |
| `a_janela_acesa_la_em_cima` | evento | 0,1% |
| `tentar_a_vida_na_europa` | evento | 0,1% |
| `bonus_do_banco` | evento | 0,1% |
| `vendas_recorde` | evento | 0,1% |
| `o_logo_no_aeroporto` | evento | 0,1% |
| `a_sala_das_cartas` | evento | 0,1% |
| `a_caixa_dos_nao` | evento | 0,1% |
| `eleicao_de_fachada` | evento | 0,1% |
| `papel_da_vida` | evento | 0,1% |
| `guerra_de_precos` | evento | 0,1% |
| `carro_de_luxo_na_rua` | evento | 0,1% |
| `sancao_parou_o_porto` | evento | 0,1% |
| `a_opa_do_fundo` | evento | 0,1% |
| `vida_depois_da_condenacao` | evento | 0,1% |
| `filho_missao` | npc | 0,1% |
| `chefe_elogia` | npc | 0,1% |
| `edital_da_ciencia` | evento | 0,1% |
| `o_neto_pergunta_do_sonho` | evento | 0,1% |
| `o_ponto_com_rampa` | evento | 0,1% |
| `o_filho_traduz` | npc | 0,1% |
| `a_dose_na_letra_do_medico` | evento | 0,1% |
| `a_antiga_metade` | evento | 0,1% |
| `ex_aluno` | evento | 0,1% |
| `segundo_carro` | evento | 0,1% |
| `hospital_da_fundacao` | evento | 0,1% |
| `patente_da_cura` | evento | 0,1% |
| `nova_tentativa_da_pesquisa` | evento | 0,1% |
| `taxar_grandes_fortunas` | evento | 0,1% |
| `rival_bilionario` | evento | 0,1% |
| `a_licitacao` | evento | 0,1% |
| `vida_depois_da_coroa` | evento | 0,1% |
| `deploy_de_sexta` | evento | 0,1% |
| `proposta_em_dolar` | evento | 0,1% |
| `aluno_impossivel` | evento | 0,1% |
| `concorrente_quebrou` | evento | 0,1% |
| `crise_internacional` | evento | 0,1% |
| `burnout` | evento | 0,1% |
| `fim_carreira` | evento | 0,1% |
| `calote_no_noticiario` | evento | 0,1% |
| `contaram_da_festa` | evento | 0,1% |
| `renegociar_cartao` | acao | 0,1% |
| `reencontro_amigo_brigado` | evento | 0,1% |
| `bolsa_na_faculdade` | evento | 0,1% |
| `o_artigo_da_orientanda` | evento | 0,1% |
| `a_sentenca_do_vizinho` | evento | 0,1% |
| `a_trinca_da_viga` | evento | 0,1% |
| `o_buraco_de_estimacao` | evento | 0,1% |
| `vaga_na_capital` | evento | 0,1% |
| `vaga_na_empresa_dele` | npc | 0,1% |
| `desvio_na_fundacao` | evento | 0,1% |
| `receita_no_seu_pe` | evento | 0,1% |
| `documentario` | evento | 0,1% |
| `a_agua_de_novo` | evento | 0,1% |
| `primeiro_balanco_na_bolsa` | evento | 0,1% |
| `o_ministro_liga` | evento | 0,1% |
| `compativel_para_medula` | evento | 0,1% |
| `cancelado` | evento | 0,1% |
| `a_opa_da_rival` | evento | 0,1% |
| `ficar_no_poder` | jogada | 0,1% |
| `pais_aposentados` | npc | 0,1% |
| `segunda_chance` | npc | 0,1% |
| `ex_cobra` | npc | 0,1% |
| `chefe_magoado_cobra` | npc | 0,1% |
| `a_janela_da_sala` | evento | 0,1% |
| `uma_vida_menor` | evento | 0,1% |
| `a_casa_que_ficou` | evento | 0,1% |
| `negocio_da_familia_quebra` | evento | 0,1% |
| `royalties_secaram` | evento | 0,1% |
| `a_empresa_anda_sozinha` | evento | 0,1% |
| `cobrir_a_tatuagem` | evento | 0,1% |
| `aluguel_com_nome_sujo` | evento | 0,1% |
| `acusado_de_nepotismo` | evento | 0,1% |
| `promocao_em_outra_cidade` | evento | 0,1% |
| `contrato_publicitario` | evento | 0,1% |
| `a_parcela_do_banco` | evento | 0,1% |
| `irmao_separou` | npc | 0,1% |
| `as_criancas_perguntam` | npc | 0,1% |
| `o_preco_do_imperio` | evento | 0,1% |
| `quartel_sem_verba` | evento | 0,1% |
| `contaram_do_caso` | evento | 0,1% |
| `contaram_da_divida` | evento | 0,1% |
| `a_causa_da_empregada` | evento | 0,1% |
| `a_palavra_do_tratado` | evento | 0,1% |
| `a_porta_que_abriu_sem_voce` | evento | 0,1% |
| `o_voto_que_faltou` | evento | 0,1% |
| `a_oferta_que_esfriou` | evento | 0,1% |
| `robos_na_fabrica` | evento | 0,1% |
| `giz_do_proprio_bolso` | evento | 0,1% |
| `clientes_em_panico` | evento | 0,1% |
| `pedreiro_vale_ouro` | evento | 0,1% |
| `quebra_de_safra` | evento | 0,1% |
| `joelho_da_pelada` | evento | 0,1% |
| `caixa_sobrando` | evento | 0,1% |
| `protesto_na_praca` | evento | 0,1% |
| `ocorrencia_perigosa` | evento | 0,1% |
| `faltou_gente` | evento | 0,1% |
| `exportacao_bate_recorde` | evento | 0,1% |
| `governo_que_voce_elegeu_bloco_liberal` | evento | 0,1% |
| `jornal_e_o_aliado` | evento | 0,1% |
| `rebaixamento` | evento | 0,0% |
| `onde_os_minutos_se_perdiam` | evento | 0,0% |
| `greve_da_federal` | evento | 0,0% |
| `a_manchete_do_onibus` | evento | 0,0% |
| `o_ministro_que_nao_foi` | evento | 0,0% |
| `obra_parada` | evento | 0,0% |
| `floresta_invadida` | evento | 0,0% |
| `elefante_branco` | evento | 0,0% |
| `sequestro_frustrado` | evento | 0,0% |
| `abrir_capital` | evento | 0,0% |
| `obra_atrasada` | evento | 0,0% |
| `importado_invadiu` | evento | 0,0% |
| `governo_que_voce_elegeu_coalizao_dos_costumes` | evento | 0,0% |
| `governo_que_voce_elegeu_alianca_da_ordem` | evento | 0,0% |
| `o_cartel_vazou` | evento | 0,0% |
| `confessar_a_divida` | acao | 0,0% |
| `programa_espacial` | jogada | 0,0% |
| `lancamento` | evento | 0,0% |
| `asteroide_com_seu_nome` | evento | 0,0% |
| `o_grupo_no_pib` | evento | 0,0% |
| `carta_branca` | evento | 0,0% |
| `greve_do_piso` | evento | 0,0% |
| `tribunal_internacional` | evento | 0,0% |
| `governo_que_voce_elegeu_centrao` | evento | 0,0% |
| `juros_altos_na_fatura` | evento | 0,0% |
| `a_promessa_cobrada` | evento | 0,0% |
| `fundar_uma_cidade` | jogada | 0,0% |
| `inauguracao_da_cidade` | evento | 0,0% |
| `cidade_alagou` | evento | 0,0% |
| `prefeito_da_cidade_nova` | evento | 0,0% |
| `acionistas_furiosos` | evento | 0,0% |
| `subsidiaria_esquecida` | evento | 0,0% |
| `quem_manda_se_voce_faltar` | evento | 0,0% |
| `a_avenida_com_o_seu_nome` | evento | 0,0% |
| `governo_que_voce_elegeu_bloco_do_trabalho` | evento | 0,0% |
| `capa_de_revista` | evento | 0,0% |
| `trabalhar_para_que` | evento | 0,0% |
| `o_ministro_na_sala` | evento | 0,0% |
| `restaurar_a_monarquia` | jogada | 0,0% |
| `a_ilha_cresceu` | evento | 0,0% |
| `barco_de_mudanca` | evento | 0,0% |
| `o_bocejo_no_fim` | evento | 0,0% |
| `a_pasta_do_sonho` | evento | 0,0% |
| `o_mesmo_gesto` | evento | 0,0% |
| `o_povo_da_rua_4` | evento | 0,0% |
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
| `apagao` | evento | 0,0% |
| `dono_do_brasil` | evento | 0,0% |
| `boicote_ao_traidor` | evento | 0,0% |
| `onu_nao_reconhece` | evento | 0,0% |
| `greve_na_ilha` | evento | 0,0% |
| `segundo_foguete` | evento | 0,0% |
| `memorial_da_missao` | evento | 0,0% |
| `mensagem_de_marte` | evento | 0,0% |
| `conglomerado_com_desconto` | evento | 0,0% |
| `o_sindicato_dos_dez_mil` | evento | 0,0% |
| `dalva_disse_nao` | evento | 0,0% |

</details>

## Qualidades

- **Ganhas na simulação (de quem joga):** 283 · **mudaram algo em pelo menos uma vida:** 278
- **Qualidades que nunca dispararam nada:** `aposentadoria_ativa`, `comecou_um_costume`, `mora_na_praia`, `mudou_de_cidade`, `papeis_em_dia`, `reconhecido_la`

## Distribuições

**Idade de morte** — média 72,0 · p10 55 · p25 63 · mediana 72 · p75 81 · p90 88

```
até 19                                        0,3%
20–29                                         0,4%
30–39          █                              0,6%
40–49          ███                            3,1%
50–59          █████████████                  12,1%
60–69          ████████████████████████████   25,6%
70–79          ██████████████████████████████ 28,0%
80–89          ███████████████████████        21,6%
90–99          ███████                        6,9%
100+           ██                             1,5%
```

**Patrimônio ao morrer** (reais de hoje) — p10 R$ 299 mil · p25 R$ 1 milhão · mediana R$ 4,9 milhões · p75 R$ 22 milhões · p90 R$ 56 milhões

```
negativo       █                              0,8%
até 10 mil                                    0,4%
10–50 mil      █                              0,8%
50–200 mil     ███                            4,5%
200 mil–1 mi   ███████████                    17,9%
1–5 mi         ████████████████               26,0%
5 mi+          ██████████████████████████████ 49,5%
```

**Felicidade média ao longo da vida** — p10 60 · mediana 75 · p90 87

```
até 29                                        0,0%
30–39                                         0,0%
40–49          █                              1,1%
50–59          ████████                       8,9%
60–69          ████████████████████           23,1%
70–79          ███████████████████████████    31,7%
80+            ██████████████████████████████ 35,1%
```

## Estratégias

Uma estratégia fixa que vence todas as outras nos três critérios (idade, patrimônio e felicidade) significa que o jogo tem resposta certa.

| Estratégia | Idade média de morte | Patrimônio mediano | Felicidade média | Storylets por vida | Ações por vida | Com causa | Vidas com 3 viradas | Saturação V5 |
|---|---|---|---|---|---|---|---|---|
| primeira | 68,3 | R$ 1,3 milhão | 66,8 | 64,7 | 167,2 | 82,5 | 100% | 53% |
| cautelosa | 82,3 🏆 | R$ 25 milhões 🏆 | 80,8 | 78,3 | 183,3 | 156,9 | 100% | 52% |
| arriscada | 60,1 | R$ 3,5 milhões | 81,4 🏆 | 58,2 | 146,9 | 137,8 | 100% | 52% |
| aleatoria | 77,2 | R$ 2,9 milhões | 68,4 | 71,9 | 139,3 | 110,8 | 100% | 47% |

Nenhuma estratégia fixa vence nos três critérios.

### Causas de morte mais comuns

- 13,1% — de câncer, depois de uma luta longa e cheia de piadas ruins
- 12,4% — num hospital do SUS que fez tudo o que podia, e fez muito
- 11,7% — de um AVC, numa terça-feira sem graça
- 7,7% — de pneumonia, depois de teimar que era só uma gripe
- 6,4% — numa cirurgia simples que não foi tão simples
- 6,2% — de complicações de uma queda no banheiro
- 5,1% — de velhice, dormindo, num domingo depois do almoço
- 4,8% — em paz, no meio de uma soneca que era para ser rápida

## Como medimos

- **Saturação Vk:** das instâncias de storylet distintas apresentadas na k-ésima vida de um jogador (eventos do diretor e iniciativas de personagens; ações do jogador, linhas curtas e narrativas de regra não contam), a fração que já tinha aparecido em alguma vida anterior do mesmo jogador. Instância = storylet + papel envolvido; alternâncias de texto não contam.
- **Assinatura da vida:** origem (classe e tipo de família), classe final (6 faixas de patrimônio), carreira, estado civil, marca principal (a que mais causou eventos depois) e categoria da causa da morte. Contamos as distintas em blocos intercalados de 1.000 vidas; entre parênteses, a mesma conta sem a origem.
- **Mobilidade:** quintis da riqueza da família ao nascer × quintis do patrimônio ao morrer. Nem determinista (tudo na diagonal) nem aleatória (correlação perto de zero).
- **Mudança de estado:** atributo de quem joga que andou 0,5 ponto ou mais, patrimônio R$ 500 ou mais, renda R$ 600 por ano ou mais, qualidade ganha ou perdida, contada por entrada do livro-razão. É do jogador quando a entrada é uma escolha ou uma ação dele.
- **CPU por vida:** o tempo de uma vida (nascer, os robôs decidindo e o motor), medido numa amostra de 240 vidas rodada sozinha depois das outras. As outras rodam em 4 trabalhadores, um por núcleo, e cada vida demora mais quando elas dividem a máquina. O relatório sai igual com qualquer número de trabalhadores, menos o tempo.
- **Toques:** nascer + um por verbo da ficha (dos 18 aos 40, até dois por ano) ou pelo +1 ano + um por escolha + três por operação na folha Dinheiro (abrir, escolher, confirmar).

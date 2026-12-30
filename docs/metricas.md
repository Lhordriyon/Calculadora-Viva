# Métricas do túnel de vento

Gerado por `npm run tunel`. Não edite à mão: rode o túnel e faça commit do resultado.

**10.000 vidas** (4 estratégias × 125 jogadores × 20 vidas seguidas, com memória entre vidas) · semente 20261006 · conteúdo: 1370 eventos, 160 de personagens, 135 ações, 4028 escolhas, 265 linhas, 332 cadeias de 3+ anos.

## Metas permanentes

| Meta | Situação | Detalhe |
|---|---|---|
| Zero storylets mortos | ✅ | 0 mortos |
| O estado é íntegro depois de cada ano: números finitos e nos limites, o dinheiro do mundo somando zero, as dívidas nos contratos, o tempo e a família coerentes, a clientela dentro do mercado (missão AAA) | ✅ | 0 problemas em 794544 anos (as vidas sorteadas e as de origem escolhida), mais as gerações das dinastias |
| Todo real tem contraparte: as contas fecham em toda entrada (fatia 1.1) | ✅ | 0 problemas em 5394556 entradas |
| Toda dívida tem credor: o que se deve é o que o banco tem a receber, em toda entrada (fatia 1.2) | ✅ | 0 problemas em 6400127 entradas (as vidas sorteadas, as de origem escolhida e as gerações das dinastias) |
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
| Ações do ano | o mercado | 99,9% | R$ 91 mil |
| Inflação no dinheiro parado | os preços | 99,9% | -R$ 811 mil |
| Custo de vida | o mercado | 99,8% | -R$ 693 mil |
| Padrão de vida | o mercado | 99,8% | -R$ 12 milhões |
| Acontecimentos | o mercado | 99,8% | R$ 13 mil |
| Salário | o mercado | 98,9% | R$ 10 milhões |
| Imposto | o governo | 92,1% | -R$ 104 mil |
| Imposto mais baixo | o governo | 89,4% | R$ 119 mil |
| Dividendos | a empresa | 80,4% | R$ 201 mil |
| Manutenção dos bens | o mercado | 77,1% | -R$ 946 mil |
| Juro da renda fixa | o governo | 76,6% | R$ 640 mil |
| Cotação dos investimentos | os preços | 76,0% | R$ 692 mil |
| Compras e vendas | o mercado | 74,2% | -R$ 3,1 milhões |
| Bico | o mercado | 70,4% | R$ 18 mil |
| Gastos da velhice | o mercado | 65,0% | -R$ 1,4 milhão |
| Auxílio | o governo | 63,7% | R$ 5,4 mil |

## As dívidas como contrato (fatia 1.2)

Toda dívida de quem joga é um contrato com o banco: o cheque especial, o empréstimo de uma escolha, o financiamento (com o imóvel em garantia) e o acordo de uma renegociação. Por estratégia, nas vidas sorteadas:

| Estratégia | Financiou | Nome sujo | Anos sujo (mediana, entre as sujas) | Acordo | Caducou | Leilão | Nome limpo de novo |
|---|---|---|---|---|---|---|---|
| primeira | 0,0% | 0,5% | 4,0 | 0,2% | 0,2% | 0,0% | 0,4% |
| cautelosa | 0,0% | 0,5% | 0,0 | 0,5% | 0,0% | 0,0% | 0,0% |
| arriscada | 95,3% | 19,3% | 2,0 | 5,2% | 5,4% | 13,1% | 15,9% |
| aleatoria | 55,6% | 11,7% | 1,0 | 6,1% | 1,0% | 7,4% | 7,7% |

| Portão | Situação | Valor |
|---|---|---|
| O nome sujo acontece, mas não é a regra: entre 2% e 25% das vidas | ✅ | 8,0% |
| Renegociar muda a história: pela dívida sem garantia, o nome fica sujo menos tempo com acordo do que esperando (média por vez que sujou) | ✅ | 0,65 anos com acordo (433 vezes) × 2,19 sem (238 vezes; p90 4) |
| Financiar tem risco, não sentença: de quem financiou, entre 1% e 25% perde o imóvel em leilão | ✅ | 13,6% de 3773 vidas que financiaram |
| Dívida atrasada caduca: acontece, e em no máximo metade das vidas com o nome sujo | ✅ | 1,6% das vidas; 20,5% das sujas |

## Morar em outro país (I-23)

| Portão | Passa | Valor |
|---|---|---|
| Morar em outro país: entre 5% e 30% das vidas | ✅ | 9,3%, 19,3 anos em média; visto negado em 2,2% das vidas |
| Ir embora não é sempre melhor nem pior: de 30% a 70% de quem foi termina acima da mediana de quem ficou | ✅ | 61,0% |

## O Tesouro (bloco B)

Quem joga empresta ao governo comprando título: a taxa fica travada na compra, o cupom cai na conta todo ano (o tesouro paga), o valor volta no vencimento e vender antes é pelo preço do dia. Com a dívida acima de 100% do PIB, numa recessão ou numa crise, o governo pode dar calote: quem tinha título e renda fixa perde. Por estratégia, nas vidas sorteadas:

| Estratégia | Comprou pela folha | Compras (média de quem comprou) | Ganhou título numa história | Cupons na vida (mediana de quem teve título) | Venceram | Vendeu antes (com lucro) | Viu um calote | Perdeu no calote (mediana de quem perdeu) |
|---|---|---|---|---|---|---|---|---|
| primeira | 0,0% | — | 1,0% | R$ 616 mil | 20 | 0 (0) | 0,7% | — |
| cautelosa | 97,8% | 5,0 | 2,8% | R$ 592 mil | 11110 | 95 (81) | 0,3% | R$ 1 milhão (3 vidas) |
| arriscada | 0,0% | — | 0,3% | R$ 14 mil | 2 | 5 (4) | 1,5% | R$ 513 milhões (17 vidas) |
| aleatoria | 91,2% | 2,7 | 74,1% | R$ 82 mil | 6106 | 2228 (1145) | 0,7% | R$ 4,8 mil (3 vidas) |

| Portão | Situação | Valor |
|---|---|---|
| Emprestar ao governo é escolha: alguma estratégia compra título pela folha em pelo menos 30% das vidas, e outra em menos de 5% | ✅ | primeira 0,0%, cautelosa 97,8%, arriscada 0,0%, aleatoria 91,2% |
| O calote é raro: entre 0,2% e 5% das vidas veem um | ✅ | 0,8% (80 vidas) |
| Quem perde no calote é quem tinha a dívida: nada sai de quem joga fora dos títulos e da renda fixa | ✅ | 0 vidas |

## A coroa (bloco C)

Quem tem coroa (o monarca do Brasil e quem é soberano da ilha que fundou) escolhe como ela recebe: o salário da Casa Real, uma parte dos impostos ou a taxa da coroa. A dotação é a renda de quem reina, paga pelo tesouro ou pela ilha, e a aprovação anda para mais baixo com a parte dos impostos e mais ainda com a taxa. 189 vidas tiveram coroa (todas as vidas do túnel, com as de origem escolhida e as dinastias):

| Forma | Anos de coroa | Dotação por ano (média) | Quedas por 100 anos |
|---|---|---|---|
| salário da Casa Real | 2956 | R$ 9,4 milhões | 0,3 |
| parte dos impostos | 681 | R$ 870 milhões | 1,0 |
| taxa da coroa | 1446 | R$ 19 bilhões | 0,5 |

A ilha: 36 vidas fundaram ou herdaram uma. População no fim: p10 1728, mediana 2551, p90 3653.

| Portão | Situação | Valor |
|---|---|---|
| A taxa da coroa tem preço: por ano de coroa, ela cai mais com a taxa do que com o salário | ✅ | 0,5 quedas por 100 anos com a taxa (1446 anos) × 0,3 com o salário (2956 anos) |
| A ilha vive: a população de toda ilha andou desde a fundação, e a taxa da coroa a esvazia | ✅ | 36 ilhas; mediana de 2812 habitantes sem a taxa (21) e 1841 com 5 anos ou mais de taxa (10) |
| Toda dotação tem coroa por trás: nenhum real dela para quem não reina | ✅ | 0 vidas |

## O Estado pesquisa (bloco D)

Quem governa decide quanto do orçamento vai para a ciência: cortada, regular ou prioridade (de 0,3% a 0,9% do PIB, pagos pelo Tesouro). A tecnologia do país anda devagar para onde a ciência e a escola levam e volta como crescimento, saúde pública e tração das empresas. Nas vidas sorteadas:

| Ciência | Anos | A tecnologia por ano |
|---|---|---|
| cortada | 188745 | -0,77 |
| regular | 297100 | -0,04 |
| prioridade | 212059 | +0,79 |

A tecnologia ao morrer: p10 41,7, mediana 50,2, p90 58,8. Descobertas por 100 vidas: a cura 19,2, o satélite 19,7, a patente 18,6; 32,3% das vidas veem uma. A fuga de cérebros: 31,2% das vidas.

| Portão | Situação | Valor |
|---|---|---|
| A ciência paga vira tecnologia: com a prioridade, a tecnologia do país sobe; com a ciência cortada, cai | ✅ | cortada -0,77 por ano (188745 anos) · regular -0,04 por ano (297100 anos) · prioridade +0,79 por ano (212059 anos) |
| O país termina diferente: a tecnologia ao morrer tem p90 − p10 ≥ 10 pontos | ✅ | p10 41,7 · mediana 50,2 · p90 58,8 |
| A descoberta acontece e tem porquê: em 10% a 70% das vidas, e ≥ 60% delas apontam a decisão que pôs a ciência como prioridade | ✅ | 32,3% das vidas; 90,9% de 5751 descobertas com a decisão de causa |

## A defesa (bloco E)

Quem governa decide a defesa (desmobilizada, regular ou reforçada) e encomenda sistemas de armamento, que vão para a dívida na hora e somam à capacidade quando chegam. A capacidade das Forças Armadas dissuade: com um país que sanciona e anda frio, a guerra pode começar, e a chance dobra a cada 15 pontos abaixo de 50. Nas vidas sorteadas:

| Defesa | Anos | A capacidade por ano |
|---|---|---|
| desmobilizada | 203554 | -0,87 |
| regular | 291865 | +0,01 |
| reforçada | 202485 | +0,86 |

A capacidade ao morrer: p10 43,3, mediana 49,8, p90 57,2. Encomendas por 100 vidas: 4,8 (439 entregas). Guerras por 100 vidas: 3,5, em 3,4% das vidas; acabaram em vitória 59, derrota 105 e cessar-fogo 170, com 3,5 anos em média. Pedidos de paz: 9; convocações: 35; 0,1% das vidas voltaram da guerra com a marca.

| Portão | Situação | Valor |
|---|---|---|
| A defesa paga vira capacidade: com a defesa reforçada, a capacidade sobe; desmobilizada, cai | ✅ | desmobilizada -0,87 por ano (203554 anos) · regular +0,01 por ano (291865 anos) · reforçada +0,86 por ano (202485 anos) |
| A guerra é rara e tem porquê: em 0,5% a 8% das vidas, e ≥ 70% dos começos apontam a decisão que esfriou a relação | ✅ | 3,4% das vidas; 81,1% de 349 guerras com a decisão de causa |
| A capacidade dissuade: nos anos de ameaça, a guerra começa mais com o quartel abaixo de 60 do que acima | ✅ | quartel fraco: 3,6% de 6493 anos · forte: 2,8% de 4167 anos |
| A guerra custa: o crescimento nos anos de guerra fica ≥ 1,5 ponto abaixo do dos anos de paz | ✅ | -2,57% em 1242 anos de guerra · 1,06% nos de paz |
| Toda guerra acaba: nenhuma passa do oitavo ano | ✅ | a mais longa: 8 anos |

## O poder que passa (bloco F)

A coroa, o Regime e a ilha passam a quem continua a história: em vida (o pai ou a mãe que reinava morre) e na herança (seja quem for que herde), agora ou aos 18, e quem governava espera a resposta, sem interregno. Quem tem cargo vive dele, e o poder também se toma: o golpe, o autogolpe, a emenda e a coroa restaurada. Nas vidas sorteadas, nas de origem escolhida e nas gerações das dinastias (com 80 dinastias que nascem na família real ou no Regime):

Sucessões que chegaram a quem tinha 18 anos ou mais: 391 em vida (100,0% com resposta) e 99 na herança (100,0%). De 106 herdeiros que começaram na fila, 96,2% reinaram.

| Jogada | Tentativas | Deram certo | Por estratégia (tentativas nas vidas sorteadas) |
|---|---|---|---|
| Tomar o poder (liderar os quartéis ou financiar os generais) | 103 | 68,9% | primeira 0 · cautelosa 0 · arriscada 0 · aleatoria 1 |
| Fechar o Congresso (o autogolpe de quem é presidente) | 19 | 31,6% | primeira 0 · cautelosa 0 · arriscada 1 · aleatoria 10 |
| Mudar a Constituição para mais um mandato | 10 | 50,0% | primeira 0 · cautelosa 0 · arriscada 0 · aleatoria 6 |
| Restaurar a monarquia no plebiscito | 73 | 39,7% | primeira 0 · cautelosa 0 · arriscada 0 · aleatoria 0 |

| Portão | Situação | Valor |
|---|---|---|
| A coroa passa: toda coroa, Regime ou ilha que chega a quem joga com 18 anos ou mais tem resposta, em vida e na herança (≥ 20 casos de cada) | ✅ | em vida 100,0% de 391 · na herança 100,0% de 99 |
| O poder se toma, e é aposta: golpes e autogolpes são tentados (≥ 20 vezes) e dão certo em 15% a 85% das tentativas | ✅ | 122 tentativas, 63,1% deram certo |

## A rede (missão Ω1)

As pessoas passam a ter identidade: o amor que vai embora vira ex, os irmãos nascem e vivem ao fundo, o colega e o chefe vêm com o trabalho (`docs/auditoria-omega.md`). Nas vidas sorteadas, cada vida tem em média 19,7 pessoas diferentes, 0,31 ex, 1,57 irmãos (0,86 nascidos depois de quem joga) e 9,89 pessoas do trabalho.

| Portão | Situação | Valor |
|---|---|---|
| A rede vive: ≥ 25% das vidas têm um ex e ≥ 60% têm um irmão | ✅ | ex em 27,6% · irmão em 80,1% |
| As pessoas da rede contam a vida: ≥ 3 entradas visíveis por vida com um irmão, um ex, o colega ou o chefe | ✅ | 3,1 entradas por vida, com 19,7 pessoas por vida |
| A mesma pessoa muda de papel: o ex que volta, o colega que vira amigo e o romance do trabalho acontecem (≥ 10 vezes cada) | ❌ | ex que voltou 3 · colega que virou amigo 42 · romance do trabalho 40 |

## Os verbos sociais (missão Ω2)

Quando a resposta é de uma pessoa, ela decide pelo estado e pela memória dela e diz por quê (`decisao.ts`); o empréstimo entre pessoas é uma promissória, com parcela, atraso, quitação e calote (`promissorias.ts`). Nas vidas sorteadas: 13,8 respostas por vida, sim em 49,9%, e 40,0% delas com o porquê apontando um ano anterior.

| Portão | Situação | Valor |
|---|---|---|
| A pessoa decide: ≥ 60% das vidas têm um pedido respondido por alguém, e o sim fica entre 30% e 80% das respostas | ✅ | 84,0% das vidas · 13,8 respostas por vida · sim em 49,9% |
| O porquê cita o passado: ≥ 25% das respostas dizem a lembrança que pesou ("…, aos 31") ou a dívida em aberto | ✅ | 40,0% das respostas |
| O empréstimo entre pessoas acontece e acaba dos dois jeitos: em ≥ 10% das vidas, e dos que acabam, ≥ 50% quitados e ≥ 3% em calote | ✅ | em 29,5% das vidas (9006 empréstimos: 8927 pegos, 79 feitos) · 7419 quitados, 1238 calotes, 3669 parcelas atrasadas |

## Os projetos (missão Ω3)

Quem joga declara o que quer da vida; as etapas são condições do estado, e o fim vai para o livro com o começo de causa (`projetos.ts`). Por projeto, começados / conquistados: sair_das_dividas 1293 / 1070 · casa_propria 4108 / 2552 · ter_um_filho 2629 / 1930 · negocio_proprio 3797 / 446 · reparar_relacao 63 / 14 · cuidar_da_saude 3903 / 102 · primeiro_milhao 3468 / 2891 · casar 3572 / 1430 · diploma 2443 / 1652 · estrela 714 / 1000 · imperio 967 / 24 · presidencia 1470 / 181 · familia_grande 773 / 1266 · amor_da_vida 829 / 235 · fortuna 1123 / 159 · lugar_no_mundo 1147 / 1334 · volta_ao_mundo 1435 / 1447 · os_netos 365 / 280.

| Portão | Situação | Valor |
|---|---|---|
| Os planos existem: ≥ 40% das vidas começam um plano | ✅ | 73,7% das vidas · 3,41 planos por vida |
| Os planos acabam dos dois jeitos: dos que acabam, as conquistas ficam entre 20% e 80% | ✅ | 18013 conquistas, 15169 prazos vencidos, 6153 desistências, 6 sem tempo (conquista em 45,8%) |
| Todo plano acontece: cada um é começado e conquistado em alguma vida | ✅ | 18 de 18 |

## Os segredos (missão Ω4)

Quem joga esconde coisas de alguém; quem sabe pode contar pelos círculos (a família e o par, os amigos, os ex, o trabalho), e a notícia que chega ao alvo vira revelação, com quem contou e a causa (`segredos.ts`). Por tema, nascidos / contados ao alvo: caso 96 / 36 · divida 87 / 8 · festa 868 / 45 · esquema 1044 / 288 · exame 231 / 22 · boletim 825 / 55 · demissao 34 / 5 · radio 309 / 65.

| Portão | Situação | Valor |
|---|---|---|
| Os segredos existem: ≥ 15% das vidas guardam um | ✅ | 30,3% das vidas · 0,35 por vida |
| A notícia corre: um boato (alguém que soube pela boca de outro) para cada 4 segredos ou mais | ✅ | 1528 boatos para 3494 segredos · 524 chegaram a quem não devia · 41 chantagens |
| Os segredos acabam de todo jeito: contados, descobertos, confessados e calados, cada um em ≥ 5% dos que acabam | ✅ | contados 13,7% · descobertos 35,6% · confessados 23,1% · calados 27,6% (de 3437) |
| Todo segredo chega a quem não devia: cada tema nasce e é contado ao alvo em alguma vida | ✅ | 8 de 8 |

## Os capítulos (missão Ω5)

A peneira lê o livro de cada vida e reconhece os arcos com começo e fim, que a linha do tempo e o cartão mostram (`capitulos.ts`).

| Portão | Situação | Valor |
|---|---|---|
| A vida tem capítulos: ≥ 50% das vidas têm um arco reconhecido no livro | ✅ | 88,9% das vidas · 2,24 por vida · 29,3% com dois tipos ou mais |
| Todo tipo de capítulo acontece (o plano, o segredo, a volta, o calote, o favor e as pazes) | ✅ | plano 18019 · segredo 2293 · volta 3 · calote 1238 · favor 216 · pazes 602 |

## O caminho e o ritmo (missão Ω6)

A variedade das vidas medida pela estrutura causal (as causas dos pontos de virada e os capítulos, ao lado da assinatura do destino), os elos de causa distintos e o ritmo: depois de um ano pesado, as histórias leves ganham a vez (`diretor.ts › ritmoDoAno`).

| Portão | Situação | Valor |
|---|---|---|
| O caminho varia mais que o destino: as assinaturas do caminho (as causas dos pontos de virada, com a escolha, os capítulos e o arco do sonho) passam as do destino | ✅ | caminho 887 (sem o arco do sonho, 650) · destino 513 por 1.000 vidas · 77,3 elos causais por vida, 6374 distintos no túnel |
| A vida respira: depois de um ano pesado, o seguinte também é pesado em ≤ 10% das vezes | ✅ | 5,6% de 36530 anos pesados |

## O capitalismo com rosto (bloco H6)

A concorrente da empresa que quem joga cuida de perto tem nome e dono, e o gestor que chega com a empresa grande propõe a jogada do ano pelo jeito dele (diretoria.ts). Avisos do gestor que tinha razão: 0; gestores que foram para a concorrência: 0.

| Portão | Situação | Valor |
|---|---|---|
| A concorrência tem rosto: ≥ 60% de quem abre empresa conhece a rival pelo nome | ✅ | 100,0% |
| O rival que já era da vida (um ex, um amigo) existe: ≥ 1% de quem abre empresa | ✅ | 1,81% |
| O gestor chega em 15% a 40% das vidas com empresa | ✅ | 23,3% |
| Das propostas do gestor, as seguidas ficam entre 30% e 70% | ✅ | 51,3% de 224 |
| Seguir o gestor não domina: o patrimônio mediano de quem mais seguiu fica abaixo de 1,5 vez o de quem mais recusou | ✅ | R$ 69 milhões contra R$ 136 milhões (6 e 6 vidas) |

## O capitalismo vivo (missão Capitalismo vivo)

Nos setores em que o grupo produz, a concorrência é feita de empresas de verdade (concorrentes.ts), que rodam o mesmo negócio e decidem sozinhas. Vidas com concorrente de verdade: 77,2%; concorrentes que quebraram: 1388; compras que preservaram a comprada: 1056 (o Cade: livre 1056, aprovada 1, barrada 1, concentrada 1). Filiais lá fora: 204. A diretoria com carta branca, sozinha (I-178): 10649 unidades construídas, 151 filiais lá fora e 139 concorrentes compradas. A dupla do valor (I-179 a I-181): contratada em 43 vidas, dirigiu 367 anos; as CEOs pediram e levaram 25 vezes e ouviram não 81; 95 negócios comprados na baixa, 15 vendidos; o caixa aplicado rendeu R$ 9,8 bilhões. Unidades construídas pela folha: 360; anos com decisão de conselho: 37017; lançamentos de produto: 14512; campanha paga à mídia do grupo: R$ 210 bilhões. O peso do grupo no PIB, pelo valor adicionado, entre as vidas que pesaram: mediana 0,0300%, máximo 1,29%.

## O mundo à vista (I-170 a I-173)

Todo jogador vê o próprio lugar no país (lugar.ts): a linha do nascimento e, a partir dos 18, a faixa nova, a queda com causa e a volta. Vidas com alguma linha do lugar ou do grupo depois do nascimento: 82,6%; linhas por vida: 1,95 (douradas: 0,71).

| Nasceu em ↓ · terminou em → | a metade de baixo | a metade de cima (até os 10%) | o 1% e acima |
|---|---|---|---|
| a metade de baixo (3254 vidas) | 1,1% | 40,8% | 58,1% |
| a metade de cima (até os 10%) (4510 vidas) | 0,5% | 37,1% | 62,4% |
| o 1% e acima (2236 vidas) | 0,0% | 11,9% | 88,0% |

Os grandes do país (I-173): a pessoa mais rica e a maior empresa trocaram de lugar, com notícia, 1,18 vezes por vida.

Vidas que chegaram a cada marco: milesimo do mercado 141 · grupo mil 92 · grupo la fora 69 · centesimo do mercado 35 · grupo dez mil 27 · entre os mais ricos 14 · grupo cem mil 4 · entre as maiores 3 · o mais rico do pais 2 · grupo um milhao 1.

## O sonho da vida (bloco S1)

Aos 15, a pergunta do que quer da vida (a estrela, o império, o topo do país); no primeiro namoro sério, a do amor (a casa cheia, o amor para a vida toda). Cada sonho é um projeto com cenas próprias e um fim que o cartão conta.

| Portão | Situação | Valor |
|---|---|---|
| Quase toda vida sonha: ≥ 60% das vidas que chegam aos 20 têm um sonho | ✅ | 91,2% |
| O sonho não é garantido: dos sonhos que acabaram, os realizados ficam entre 10% e 70% | ✅ | 48,7% de 12159 |
| Todo sonho se realiza em alguma vida | ✅ | 9 de 9 (amor_da_vida 235, estrela 1000, familia_grande 1266, fortuna 159, imperio 24, lugar_no_mundo 1334, os_netos 280, presidencia 181, volta_ao_mundo 1447) |

## O segundo ato (bloco S2)

O sonho realizado traz o dia do sonho (a cena do topo); o fim de qualquer sonho traz, no ano seguinte, a pergunta do que vem depois; e a segunda metade da vida tem sonhos próprios (a fortuna, o lugar no mundo, a volta ao mundo, os netos).

| Portão | Situação | Valor |
|---|---|---|
| O dia do sonho chega: ≥ 95% dos sonhos realizados (os que têm a cena) vivem o dia do sonho | ✅ | 95,6% de 2706 |
| Depois do sonho, a pergunta: ≥ 50% dos sonhos que acabaram chegam ao "e agora?" ou ao "sonho que ficou" | ✅ | 56,1% de 12159 |
| A segunda metade tem direção: ≥ 50% dos anos dos 50 em diante com um sonho de pé (eram 30%) | ✅ | 58,2% |

## O sonho que passa adiante (bloco S3)

O sonho que não veio pode ser contado a quem vem depois: o filho mais velho o carrega, e quem continua a história começa a vida com ele de pé. Medido nas gerações das dinastias.

| Portão | Situação | Valor |
|---|---|---|
| O sonho passa adiante: alguma geração herdeira começa a vida com o sonho de quem veio antes (≥ 2% das herdeiras) | ✅ | 34,6% de 356 gerações herdeiras (4 gerações passaram um sonho adiante) |
| O sonho herdado se realiza em alguma vida | ✅ | 22 de 123 |

## A sorte grande e o efeito borboleta (bloco S4)

A oportunidade depende do sonho e do caminho percorrido. A oficina e a repórter só voltam por uma escolha. O menu e o cartão mostram até três histórias distintas de três a cinco cenas ligadas pelo livro.

| Portão | Situação | Valor |
|---|---|---|
| A sorte grande aparece e chega no máximo uma vez por vida | ✅ | 535 vidas, 0 com repetição |
| Toda volta aponta a oportunidade que a causou | ✅ | 360 de 360 |
| Efeito borboleta em pelo menos 80% das vidas | ✅ | 99,7% (9974 vidas) |

## A cantiga e o bolo de sábado (bloco S5)

Nas dinastias de origem sorteada, o túnel compara o ano e a escolha do anúncio com a abertura da vida seguinte quando quem deu a notícia herda diretamente. A cena espera a criança completar sete anos. A aula depende de uma escolha e do vínculo dois anos depois.

| Portão | Situação | Valor |
|---|---|---|
| O primeiro neto é anunciado no máximo uma vez por vida | ✅ | 0 repetições em 10000 vidas |
| Quem deu a notícia e herdou mantém a criança, o ano e a lembrança | ✅ | 71 de 71 passagens |
| As duas lembranças voltam e alguém ensina o que aprendeu | ✅ | 58 cantigas, 15 receitas, 58 aulas |

## De quem é a receita? (bloco S6)

Nas vidas de origem sorteada, a banca e o café do bairro precisam apontar para a aula do mesmo filho. Uma cobrança de autoria precisa apontar para quem tomou o crédito na placa ou na foto.

| Portão | Situação | Valor |
|---|---|---|
| Há convites aceitos e recusados | ✅ | 3410 aceites, 1241 recusas |
| Os filhos dão os dois destinos à receita | ✅ | 75 bancas, 130 cafés |
| As iniciativas e as cobranças têm a origem, a pessoa e o intervalo corretos | ✅ | 13 cobranças, 0 erros |
| Pedir desculpas pode dar certo ou não | ✅ | 5 perdões, 2 recusas |

## A bolsa de verdade (bloco H7)

A empresa na bolsa emite ações (o dinheiro vai para o caixa e a parte de quem joga encolhe), recompra a maioria e toma a concorrente numa oferta hostil, sem pedir ao dono; sem a maioria, alguém pode comprar o controle dela.

| Portão | Situação | Valor |
|---|---|---|
| A oferta hostil acontece: ≥ 0,1% das vidas tentam tomar a concorrente na bolsa | ✅ | 0,35% |
| A oferta hostil nem sempre passa: das ofertas, as que passam ficam entre 30% e 85% | ✅ | 60,0% de 80 |
| Quem perde a maioria na bolsa pode perder a empresa: a oferta contra quem joga acontece (≥ 0,05% das vidas) | ✅ | 0,10% das vidas · recomprou 1, vendeu 0, brigou 11 |
| Emitir ações acontece: ≥ 0,2% das vidas | ✅ | 0,38% (recompras: 0) |

## O ano em etapas (fatia 1.3)

O ano é uma lista de 31 etapas, cada uma com o que lê e escreve declarado (`manifesto.ts › ETAPAS_DO_ANO`); `test/ano.test.ts` joga vidas com um gravador e falha se uma etapa lê ou escreve o que não declarou. Pelas declarações, cada etapa lê o valor deste ano do que uma etapa anterior escreveu, e o do ano passado do que vem depois dela. A CPU é a de uma amostra de 240 vidas rodada sozinha, depois das outras (que rodam em 4 trabalhadores); o livro, o que cada etapa deixa no save, em 1 jogador de cada 10.

| Etapa | CPU por vida | Da CPU | Livro por vida | Lê deste ano, de | Lê do ano passado, de |
|---|---|---|---|---|---|
| exterior (o mundo lá fora: a economia de cada país, a relação, sanções e acordos) | 2,66 ms | 0,9% | 32,0 KB | — | guerra, pais, moeda, pesquisa, empresa, frentes, poder, coroa, iniciativas, diretor |
| guerra (a defesa: o armamento encomendado chega, e a guerra começa, segue ou acaba) | 0,64 ms | 0,2% | 0,0 KB | exterior | pais, moeda, pesquisa, empresa, frentes, personagens, poder, coroa, iniciativas, diretor |
| pais (o país: as estatísticas, a eleição, quem governa, a fase do ciclo e o calote) | 6,96 ms | 2,3% | 65,0 KB | exterior, guerra | moeda, pesquisa, economia, empresa, frentes, bens, gestora, tesouro, dividas, promissorias, personagens, carreira, poder, coroa, regras, iniciativas, diretor |
| moeda (o dinheiro: a inflação que vai para quem emitiu, o caixa do governo, o câmbio, o crédito dos bancos e a emissão do Banco Central) | 0,59 ms | 0,2% | 31,5 KB | guerra, pais | empresa, frentes, bens, gestora, tesouro, dividas, personagens, regras, iniciativas, diretor |
| setores (a terra de cada região (a seca, a cheia, a safra, a epidemia) e os mercados de cada setor: a obra que fica pronta, a procura do ano e o preço que decide a obra do ano que vem) | 3,11 ms | 1,0% | 96,8 KB | pais | pesquisa, empresa, frentes, iniciativas, diretor |
| pesquisa (a pesquisa: a tecnologia do país vira descoberta (a cura, o satélite, a patente) ou fuga de cérebros, e o que se inventou, somado, muda a época) | 2,36 ms | 0,8% | 8,8 KB | guerra, pais | empresa, frentes, poder, coroa, iniciativas, diretor |
| mercado (o mercado do ano: quanto cada classe de investimento rendeu) | 0,59 ms | 0,2% | 18,2 KB | pais | iniciativas, diretor |
| economia (a economia de quem joga: inflação, juros, salário, imposto, gastos) | 2,44 ms | 0,8% | 27,3 KB | pais, setores, mercado | empresa, frentes, bens, gestora, tesouro, dividas, promissorias, personagens, trabalho, carreira, poder, coroa, amor, iniciativas, diretor |
| empresa (as empresas: o negócio do ano (vendas, custos, imposto, caixa, dividendos, obra), os empregos da cidade e a quebra) | 13,65 ms | 4,4% | 70,5 KB | tudo o que veio antes | frentes, bens, gestora, tesouro, dividas, promissorias, privacao, corpo, personagens, trabalho, carreira, poder, coroa, padrao, projetos, segredos, lugar, regras, morte, amor, iniciativas, diretor |
| frentes (as frentes: o bônus de quem é dono, a pesquisa, as operações lá fora, o espaço, os ministérios, as licitações e os planos das pessoas) | 19,66 ms | 6,4% | 31,2 KB | tudo o que veio antes | bens, gestora, tesouro, dividas, promissorias, privacao, corpo, personagens, trabalho, carreira, poder, coroa, padrao, projetos, segredos, lugar, regras, morte, amor, iniciativas, diretor |
| bens (os bens: valor, manutenção, aluguel e o financiamento) | 1,64 ms | 0,5% | 16,9 KB | pais, moeda, mercado, economia, empresa, frentes | gestora, tesouro, dividas, promissorias, personagens, trabalho, carreira, poder, coroa, regras, iniciativas, diretor |
| gestora (a gestora do patrimônio: aluga o que está parado, aplica o que sobra na conta, compra para alugar e cobra o serviço) | 0,56 ms | 0,2% | 1,8 KB | tudo o que veio antes | tesouro, dividas, promissorias, privacao, corpo, personagens, trabalho, carreira, poder, coroa, padrao, projetos, segredos, lugar, regras, morte, amor, iniciativas, diretor |
| tesouro (os títulos do Tesouro: o cupom do ano e o que venceu) | 0,31 ms | 0,1% | 2,4 KB | pais, moeda, economia, empresa, frentes, bens, gestora | dividas, promissorias, personagens, carreira, regras, iniciativas, diretor |
| dividas (as dívidas: a parcela do acordo, o limite, o que caduca e o nome) | 0,39 ms | 0,1% | 0,2 KB | pais, moeda, economia, empresa, frentes, bens, gestora, tesouro | promissorias, personagens, trabalho, carreira, poder, coroa, regras, iniciativas, diretor |
| promissorias (os empréstimos entre pessoas: a parcela, o atraso que magoa, a quitação e o calote) | 0,35 ms | 0,1% | 1,2 KB | pais, economia, empresa, frentes, bens, gestora, tesouro, dividas | personagens, carreira, segredos, iniciativas, diretor |
| privacao (a privação: o buraco que nem o crédito cobriu) | 0,07 ms | 0,0% | 0,0 KB | economia, empresa, frentes, gestora | corpo, personagens, projetos, iniciativas, diretor |
| corpo (o corpo e o humor de quem joga: idade, escola, marcas, dívida pesada, conforto) | 2,38 ms | 0,8% | 23,4 KB | guerra, pais, pesquisa, economia, empresa, frentes, bens, gestora, tesouro, dividas, promissorias, privacao | personagens, trabalho, carreira, poder, coroa, projetos, segredos, lugar, morte, amor, iniciativas, diretor |
| personagens (a família e os amigos: saúde, vínculo, dinheiro, trabalho, morte) | 12,80 ms | 4,1% | 94,6 KB | exterior, guerra, pais, moeda, setores, pesquisa, mercado, economia, empresa, frentes, bens, gestora, tesouro, dividas, promissorias, privacao, corpo | trabalho, carreira, poder, coroa, projetos, segredos, lugar, regras, morte, amor, iniciativas, diretor |
| trabalho (o trabalho de quem joga: salário e demissão) | 0,40 ms | 0,1% | 1,9 KB | exterior, pais, setores, pesquisa, economia, empresa, frentes, bens, gestora, tesouro, dividas, promissorias, personagens | carreira, poder, coroa, morte, iniciativas, diretor |
| carreira (a faculdade (notas, mensalidade, o último aviso) e a carreira: promoção, fama e o fim da carreira) | 1,06 ms | 0,3% | 4,9 KB | guerra, pais, pesquisa, economia, empresa, frentes, bens, gestora, tesouro, dividas, promissorias, corpo, personagens, trabalho | poder, coroa, padrao, projetos, segredos, lugar, morte, amor, iniciativas, diretor |
| poder (o poder: influência, popularidade, mandato e queda) | 3,30 ms | 1,1% | 4,1 KB | guerra, pais, pesquisa, economia, empresa, frentes, bens, gestora, tesouro, dividas, promissorias, personagens, trabalho, carreira | coroa, morte, iniciativas, diretor |
| coroa (a coroa: a ilha anda e quem tem coroa recebe a dotação da forma) | 0,14 ms | 0,0% | 0,0 KB | guerra, pais, pesquisa, empresa, frentes, trabalho, carreira, poder | iniciativas, diretor |
| padrao (o padrão de vida: a conta que chega quando a reserva acaba, e de onde vem o dinheiro de quem vive de bico) | 0,13 ms | 0,0% | 0,3 KB | pais, economia, empresa, bens, gestora, tesouro, dividas, promissorias, personagens, carreira | morte, iniciativas, diretor |
| projetos (os projetos: a meta alcançada vira conquista, o prazo passado vira fracasso) | 2,53 ms | 0,8% | 2,5 KB | tudo o que veio antes | segredos, lugar, regras, morte, amor, iniciativas, diretor |
| segredos (os segredos: quem sabe pode contar, e a notícia que chega ao alvo agenda a revelação; o rastro dos crimes e a intimação) | 4,98 ms | 1,6% | 0,2 KB | tudo o que veio antes | lugar, regras, morte, amor, iniciativas, diretor |
| lugar (o lugar no país e os marcos do grupo: a faixa nova, a volta e a queda, com o porquê) | 4,88 ms | 1,6% | 1,5 KB | exterior, guerra, pais, moeda, setores, pesquisa, mercado, economia, empresa, frentes, bens, gestora, tesouro, dividas, promissorias, personagens, trabalho, carreira, poder, coroa, projetos, segredos | morte, iniciativas, diretor |
| regras (fecha as regras do ano numa entrada invisível do livro) | 4,07 ms | 1,3% | 17,5 KB | exterior, guerra, pais, moeda, setores, pesquisa, mercado, economia, empresa, frentes, bens, gestora, tesouro, dividas, promissorias, privacao, corpo, personagens, trabalho, carreira, poder, coroa, projetos, segredos, lugar | morte, amor, iniciativas, diretor |
| morte (a morte: a do corpo e a da violência) | 0,97 ms | 0,3% | 0,4 KB | guerra, pais, setores, pesquisa, economia, empresa, frentes, bens, gestora, tesouro, dividas, promissorias, privacao, corpo, personagens, trabalho, carreira, poder, coroa, projetos, segredos, lugar | amor, iniciativas, diretor |
| amor (o amor que aparece, o namoro que esfria, a hora de sair da casa dos pais e a do fundo da família) | 0,37 ms | 0,1% | 0,1 KB | pais, economia, empresa, frentes, bens, gestora, tesouro, dividas, promissorias, corpo, personagens, trabalho, carreira, poder, coroa, morte | iniciativas, diretor |
| iniciativas (o que os personagens resolvem fazer (o conteúdo)) | 54,02 ms | 17,5% | 1,6 KB | tudo o que veio antes | diretor |
| diretor (o storylet do ano, o agendado ou a linha curta (o conteúdo)) | 49,66 ms | 16,1% | 0,9 KB | tudo o que veio antes | — |
| fora das etapas (nascer, escolher, agir, operar e os robôs) | 111,51 ms | 36,1% | — | — | — |

O save de uma vida (amostra de 1040): mediana 328 KB, p90 426 KB, máximo 754 KB; o livro é 94,4% dele. A vida de quem herda começa um livro novo, então o save de uma dinastia é o da geração que está viva.

| Portão | Situação | Valor |
|---|---|---|
| O save de uma vida cabe no orçamento: o maior da amostra ≤ 1 MB | ✅ | 754 KB (mediana 328 KB, 1040 vidas) |
| A CPU por vida não passa de +10% da fatia 1.2 sem decisão registrada | ❌ | 309,18 ms (base 43,74 ms, teto 48,11 ms) |

## Os filhos (fatia 1.4a)

Um filho novo não toma o lugar de outro: cada um tem id próprio (`filho`, `filho2`…), vive o ano, e o conteúdo escrito para "filho" vale para qualquer um. Sem testamento, a herança se divide entre os filhos vivos.

| Filhos por vida | Nenhum | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Vidas | 35,8% | 24,3% | 21,8% | 14,8% | 3,2% |

Entre as vidas com filhos (64,2%), a média é de 1,95 filhos.

| Portão | Situação | Valor |
|---|---|---|
| Família de mais de um filho acontece, sem virar regra: entre 5% e 60% das vidas | ✅ | 39,8% |
| Herança dividida entre irmãos acontece: de quem tem filho para continuar, entre 5% e 70% tem irmãos | ✅ | 49,8% |

## Portões do incremento 1

| Portão | Situação | Valor |
|---|---|---|
| Saturação V5 ≤ 80% | ✅ | 53,8% (base 94,5%) |
| Assinaturas ≥ 1,5× a linha de base | ✅ | 901 (base 563, alvo 845) |
| Desvio da felicidade ≥ 1,3× a linha de base | ✅ | 8,57 (base 5,73, alvo 7,45) |
| Toques por vida ≤ 480 (subiu no incremento 4: três ações escolhidas por ano) | ❌ | 514,0 (base 110,8, teto 480) |

## Portões do incremento 2

| Portão | Situação | Valor |
|---|---|---|
| O mundo nos pontos de virada ≥ 2× (o mundo reage) | ❌ | 3,8% (base 2,9%, alvo 5,8%) |
| Do quintil mais pobre ao mais rico ≥ 1,5× | ✅ | 11,5% (base 3,0%, alvo 4,5%) |
| Do quintil mais rico ao mais pobre ≥ a linha de base (era 1,5× até o incremento 2) | ✅ | 4,3% (base 3,0%) |
| Mobilidade nem determinista nem aleatória (Spearman entre 0,3 e 0,7) | ✅ | 0,31 |
| Saturação V20 ≤ 95% | ✅ | 83,0% (base 95,9%) |
| Assinaturas sem regressão | ✅ | 901 (base 893) |
| CPU por vida ≤ 30 ms | ❌ | 309,18 ms (base 14,5 ms) |

## Portões do incremento 3

| Portão | Situação | Valor |
|---|---|---|
| Herdeiro possível em ≥ 40% das vidas (a dinastia é comum, não rara) | ✅ | 77,7% |
| Dinastias que chegam à 3ª geração ≥ 25% | ✅ | 63,1% (168 dinastias, média de 3,1 gerações) |
| A herança importa sem decidir tudo (Spearman entre gerações entre 0,3 e 0,8) | ✅ | 0,76 dentro de cada estratégia (0,86 com as quatro juntas, que mede também o jeito de jogar; 356 heranças) |
| O perfil importa: em 30 anos, o arrojado rende mais na mediana e perde mais no pior caso (laboratório de R$ 100 mil) | ✅ | mediana R$ 276 mil / R$ 369 mil / R$ 662 mil; p10 R$ 228 mil / R$ 193 mil / R$ 150 mil |
| Sem teto de milhões: ≥ 0,5% de quem nasce sem fortuna passa de R$ 100 milhões | ✅ | 4,80% (p99 R$ 567 milhões, maior R$ 30 bilhões) |
| Bilionário feito existe e é raro: entre 0,02% e 1% de quem nasce sem fortuna | ✅ | 0,62% |
| Empresa tem risco de verdade: quebram entre 15% e 55% de quem abre | ✅ | 20,2% de 77,2% das vidas que abriram empresa |
| Anos adultos sem acontecimento ≤ 20% (era 30%) | ✅ | 0,1% |
| Saturação V20 sem regressão (≤ 95%) | ✅ | 83,0% |
| Assinaturas sem regressão (≥ 918) | ❌ | 901 |
| Toques por vida ≤ 480 (três ações escolhidas por ano, cada uma em dois toques) | ❌ | 514,0 |
| CPU por vida ≤ 30 ms | ❌ | 309,18 ms |

## Portões do incremento 5 (brincar de deus)

756 vidas que nascem bilionárias ou trilionárias (63 e 126 por estratégia), além das sorteadas e das dinastias.

| Portão | Situação | Valor |
|---|---|---|
| Toda jogada acontece em alguma vida | ✅ | 26 de 26 |
| Quem nasce com fortuna brinca de deus: ≥ 60% das vidas fazem uma jogada | ✅ | 97,2% (13,8 jogadas por vida, 567 vidas) |
| O mundo responde: ≥ 50% das jogadas causam um acontecimento depois | ✅ | 62,1% de 7834 jogadas |

- **Jogadas mais feitas pelos robôs:** A festa do século (620), Patrocinar o Carnaval (619), Um conselho que diz não (604), Inventar um desafio (593), Tomar o poder (585), Pix para a cidade inteira (421), Testar um jeito de morar (389), Guardar o que se perde (383), Testar uma ideia no bairro (379), Um mural de problemas (369), Tornar-se dispensável (344), Uma estátua sua (341), Uma equipe para desmontar (297), Bancar quem quer sair (296), Uma fundação com seu nome (254), Bancar um presidente (249), Pagar a cura de uma doença (221), Trazer a Copa do Mundo (212), Um programa espacial (174), Restaurar a monarquia (139), Comprar a estatal (105), Fundar uma cidade (104), Salvar o país da crise (61), Fundar um país (34), Uma colônia em Marte (28), Ficar no poder (13).
- **Mortes numa jogada (a caminho da Lua ou de Marte):** 5 de 756 vidas.

## Portões do incremento 6 (quem manda na empresa e o porquê)

| Portão | Situação | Valor |
|---|---|---|
| Quem manda é decisão: ≥ 30% de quem morre com empresa de R$ 1 milhão mudou a dependência numa escolha | ✅ | 34,1% de 2363 vidas |
| As duas histórias existem: entre quem morre com empresa de R$ 15 milhões, ≥ 10% delegou (dependência ≤ 30) e ≥ 10% centralizou (≥ 60) | ✅ | 27,6% delegaram, 60,8% centralizaram (693 vidas) |
| O porquê à vista: ≥ 20% dos acontecimentos mostram a causa de um ano anterior | ✅ | 42,7% (70,5 por vida) |

- **Jogadas na empresa mais feitas pelos robôs:** Um conselho que diz não (1313), Um mural de problemas (617), Bancar quem quer sair (565), Tornar-se dispensável (550), Uma equipe para desmontar (517).
- **Na morte de quem manda:** a empresa perde em média 26,7% do valor; dependência p10 / mediana / p90: 15 / 80 / 80.

## Portões do incremento 7 (as crises acabam, a vida começa sua)

| Portão | Situação | Valor |
|---|---|---|
| Toda crise acaba: 99% duram até 8 anos | ✅ | mediana 2, p99 8, maior 15 anos (14111 crises) |
| Cada vida começa diferente: ≥ 800 começos distintos por 1.000 vidas (histórias até os 6 anos, com a escolha) | ✅ | 985 |
| Decidir desde cedo: ≥ 80% das vidas têm 2 decisões ou mais antes dos 5 anos | ✅ | 100,0% |
| A infância volta: ≥ 30% das vidas têm algo dos 5 aos 12 causado pelos anos até os 4 | ✅ | 52,9% |

## Portões do incremento 8 (o país vivo)

| Portão | Situação | Valor |
|---|---|---|
| As fases têm o tamanho de um Brasil que envelhece: normal 45–72%, aquecida 15–30%, recessão 7–22%, crise 1–8% dos anos | ✅ | 52,1% / 24,8% / 18,0% / 5,0% |
| O país não pisca: até 18 viradas de fase a cada 70 anos | ✅ | 17,7 |
| Os governos se alternam: cada bloco governa de 12% a 40% dos anos, com 2 trocas ou mais por vida | ✅ | a frente popular 16,2%, o bloco liberal 13,5%, a aliança da ordem 14,4%, o centrão 14,2%, a corrente verde 13,4%, o bloco do trabalho 14,4%, a coalizão dos costumes 13,8%; 9,7 trocas por vida |
| A política muda o país: as 4 direções certas | ✅ | ✓ pobreza menor com a frente popular que com o bloco liberal (18,0% × 31,1%); ✓ violência menor com a aliança da ordem que com o bloco liberal (19,2 × 23,8); ✓ crescimento maior com o bloco liberal que com a frente popular (1,44% × 0,79%); ✓ dívida menor com a aliança da ordem que com o centrão (68% × 79% do PIB) |
| O país pesa no trabalho: com desemprego de 10,5% ou mais, a demissão é ≥ 2× mais provável do que com 6,5% ou menos | ✅ | 2,09% contra 0,70% por ano (47974 e 59465 anos de trabalho) |
| O voto aparece e conta: ≥ 1,5 voto por vida, e ≥ 25% dos votos ajudam a eleger quem ganha | ❌ | 1,92 votos por vida, 21,7% elegeram |
| Quem governa decide: no poder, a dívida sobe mais com a populista (arriscada) do que com a responsável (cautelosa), e ≥ 80% de quem governa reforma | ✅ | 2,40 × 0,67 pontos do PIB por ano (247 e 125 governos); 84,0% reformaram |
| A violência do país mata, e pouco: entre 0,5% e 6% das vidas | ✅ | 5,0% |

| Governo | Anos | Crescimento | Desemprego | Inflação | Dívida | Pobreza | Violência | Saúde | Educação | Aprovação |
|---|---|---|---|---|---|---|---|---|---|---|
| a frente popular | 125.719 | 0,8% | 8,3% | 5,1% | 78% | 18,0% | 17,7 | 57 | 55 | 53% |
| a aliança da ordem | 111.821 | 0,8% | 8,4% | 5,5% | 68% | 28,9% | 19,2 | 50 | 45 | 52% |
| o bloco do trabalho | 111.750 | 1,2% | 8,5% | 5,1% | 78% | 22,1% | 20,8 | 47 | 50 | 54% |
| o centrão | 110.331 | 1,3% | 8,4% | 4,9% | 79% | 24,8% | 21,2 | 50 | 50 | 56% |
| a coalizão dos costumes | 106.998 | 1,1% | 8,4% | 4,9% | 73% | 24,8% | 18,5 | 47 | 44 | 54% |
| o bloco liberal | 104.587 | 1,4% | 8,6% | 3,3% | 72% | 31,1% | 23,8 | 40 | 49 | 48% |
| a corrente verde | 103.824 | 0,9% | 8,1% | 4,9% | 67% | 24,7% | 21,1 | 52 | 54 | 47% |
| quem joga | 11.941 | 0,7% | 8,5% | 6,5% | 68% | 25,6% | 19,1 | 49 | 48 | 45% |
| o regime | 7.573 | 1,0% | 9,0% | 9,5% | 17% | 34,5% | 21,1 | 31 | 34 | 43% |

## Portões do incremento 9 (o grupo de empresas)

| Portão | Situação | Valor |
|---|---|---|
| O grupo existe: ≥ 10% de quem tem empresa chega a ter duas ou mais de uma vez | ✅ | 33,8% de 9286 vidas com empresa |
| Fundir e abrir o capital acontecem: ≥ 2% de quem tem empresa funde e ≥ 2% vai para a bolsa | ✅ | 4,4% fundiram, 3,7% abriram o capital |
| Centenas de subsidiárias são possíveis: um grupo de R$ 10 bilhões que compra uma concorrente por ano chega a 100 em até 10 anos | ❌ | nunca (26); nas vidas jogadas, o maior grupo teve 1442 (p99 226) |
| A mesa pesa: com várias empresas dependendo de quem tem talento, cada uma perde ≥ 0,5 ponto de tração | ✅ | 1,18 ponto em média (88444 empresas-ano) |
| Na bolsa, o valor anda com o mercado: a correlação de postos do crescimento com o humor da bolsa é ≥ 0,2 maior que a das fechadas | ✅ | 0,50 na bolsa (7347 empresas-ano) × 0,00 fechadas (271968); a linear, que os saltos enormes puxam: 0,40 × 0,01 |

## Portões do incremento 10 (o mundo lá fora)

| Portão | Situação | Valor |
|---|---|---|
| A crise lá fora chega aqui: ≥ 10% das viradas para recessão ou crise apontam a crise de um país de fora como causa | ✅ | 35,5% de 63048 viradas |
| O dólar anda e volta: p90 ≥ 1,3× o p10, com a mediana entre R$ 4 e R$ 6 | ✅ | p10 R$ 4,06 · mediana R$ 5,00 · p90 R$ 6,20 |
| O dólar pesa na inflação: nos anos em que ele sobe 10% ou mais, a inflação é ≥ 1 ponto maior do que nos anos em que cai 10% ou mais | ✅ | 6,2% × 4,0% |
| O dólar divide os setores: na alta do dólar, a empresa do agro cresce mais e a do comércio menos | ✅ | 0,44 no agro (6945 empresas-ano) × -0,44 no comércio (13853), por ponto de alta (fora da conta: 1 com dinheiro de fora do negócio) |
| Sanções e acordos acontecem e acabam: sanção em 5% a 40% das vidas, acordo em ≥ 30%, e ≥ 90% das sanções acabam em até 15 anos | ✅ | sanção em 38,2%, acordo em 58,2%; 95,4% das sanções acabam em até 15 anos (mediana 4, p90 10) |
| Toda sanção tem um porquê: ≥ 80% apontam a decisão que esfriou a relação (a posse de um governo, a tarifa, o ato de quem governa, uma escolha) | ✅ | 82,0% de 6316 sanções |
| Alinhar-se tem preço e abrir tem prêmio: as 2 direções certas | ✅ | ✓ a OCX sanciona mais com a aliança da ordem (amiga da rival dela) que com a frente popular (amiga dela) (1,86% × 0,14% por ano); ✓ mais acordos com a fronteira aberta (bloco liberal) que fechada (aliança da ordem) (1,37% × 0,24% por ano) |
| Quem governa decide lá fora: ≥ 50% de quem governa faz um ato, e romper traz sanção em até 5 anos em ≥ 30% dos casos, a visita de Estado em ≤ 5% | ❌ | 49,9% de 694 governos; sanção depois de romper 33,6%, depois da visita 1,2% (laboratório de 250 governos) |

| Governo | Anos | Sanções que começaram (por ano) | Acordos que começaram (por ano) |
|---|---|---|---|
| a frente popular | 125.719 | 0,18% | 2,60% |
| a aliança da ordem | 111.821 | 1,90% | 0,24% |
| o bloco do trabalho | 111.750 | 0,29% | 0,82% |
| o centrão | 110.331 | 0,18% | 0,37% |
| a coalizão dos costumes | 106.998 | 1,59% | 0,36% |
| o bloco liberal | 104.587 | 0,56% | 1,37% |
| a corrente verde | 103.824 | 0,22% | 2,26% |
| quem joga | 11.941 | 2,81% | 3,09% |
| o regime | 7.573 | 7,70% | 0,00% |

## Portões do bloco A (o país em números)

| Portão | Situação | Valor |
|---|---|---|
| Os números do país são plausíveis no fim da vida: IDH mediano entre 0,75 e 0,95, Gini mediano entre 0,42 e 0,6 e população mediana entre 150 e 230 milhões | ✅ | IDH 0,810, Gini 0,521, população 191 milhões |
| O país termina diferente de vida para vida: p90 − p10 ≥ 0,03 no IDH e no Gini | ✅ | IDH 0,777–0,848, Gini 0,478–0,561 |
| Os números viram história: cada uma das 5 histórias do país em números aparece em ≥ 2% das vidas | ❌ | pib_recorde 0,5% · desigualdade_no_jornal 0,5% · idh_muito_alto 0,7% · idh_em_queda 8,0% · pais_envelhece 1,1% |

| No fim da vida | p10 | mediana | p90 |
|---|---|---|---|
| IDH | 0,777 | 0,810 | 0,848 |
| Desigualdade (Gini) | 0,478 | 0,521 | 0,561 |
| População (milhões) | 180 | 191 | 203 |
| PIB per capita | R$ 88 mil | R$ 127 mil | R$ 183 mil |

## Life simulator

| Métrica | Valor |
|---|---|
| Saturação V5 / V20 (instâncias já vistas em vidas anteriores) | 53,8% / 83,0% |
| Saturação V5 contando as narrativas de regra (adoeceu, perdeu o emprego…) | 62,1% |
| Efeito da memória (aleatória, V5 sem → com memória) | 57,0% → 50,8% |
| Assinaturas de vida distintas por 1.000 vidas (sem a origem) | 901 (513) |
| Mobilidade: mesmo quintil da origem ao fim | 27,0% |
| Mobilidade: correlação de postos origem × fim (Spearman) | 0,31 |
| Do quintil mais pobre ao mais rico / do mais rico ao mais pobre | 11,5% / 4,3% |
| Patrimônio p90/p10 | 123,6× (p10 R$ 729 mil, p90 R$ 90 milhões) |
| Desvio-padrão da felicidade média da vida | 8,57 |
| Vidas com patrimônio negativo ao morrer | 0,3% |
| Mudanças de estado causadas pelo jogador | 42,5% |
| Toques por vida | 514,0 |
| Tempo de CPU por vida | 309,18 ms |
| Ações (fichas usadas) por vida | 148,6 |
| Mortes na família por vida | 3,9 |
| Pontos de virada que vêm do mundo (não do jogador) | 3,8% |

### Dinheiro e dinastia

| Métrica | Valor |
|---|---|
| Operações na carteira por vida (aplicar, resgatar, trocar o perfil) | 47,0 |
| Vidas que terminam com alguém para continuar a história | 77,7% (filho ou filha 60,9%, sobrinho ou sobrinha 5,6%, o par 8,8%, o amigo 2,4%) |
| Dinastias: gerações em média / chegam à 3ª / chegam à 5ª | 3,1 / 63,1% / 25,6% |
| Idade de quem herda ao começar (mediana) / herança mediana | 38 anos / R$ 6,6 milhões |
| Mobilidade entre gerações (Spearman, patrimônio de quem morreu × do herdeiro) | 0,76 |

### Empresa e riqueza

| Métrica | Valor |
|---|---|
| Vidas que abriram empresa (pela folha ou por um storylet) | 77,2% |
| Entre quem abriu: quebrou / vendeu | 20,2% / 42,9% |
| Quem nasce sem fortuna (classes 0 a 3, 7069 vidas): mediana / p90 / p99 / maior | R$ 6 milhões / R$ 48 milhões / R$ 567 milhões / R$ 30 bilhões |
| Quem nasce sem fortuna e passa de R$ 10 milhões / R$ 100 milhões / R$ 1 bilhão | 36,50% / 4,80% / 0,62% |

### Anos com vida

| Métrica | Valor |
|---|---|
| Anos adultos (18+) sem nenhum acontecimento, só a linha curta | 0,1% |
| Storylets apresentados por vida / ações (fichas usadas) por vida | 68,8 / 148,6 |

Laboratório de perfis: R$ 100 mil por 30 anos, rebalanceados todo ano, nos mesmos 750 sorteios do país para os três perfis:

| Perfil | p10 | Mediana | p90 |
|---|---|---|---|
| conservador | R$ 228 mil | R$ 276 mil | R$ 330 mil |
| moderado | R$ 193 mil | R$ 369 mil | R$ 644 mil |
| arrojado | R$ 150 mil | R$ 662 mil | R$ 2,2 milhões |

Patrimônio ao morrer por perfil de investidor (estratégia aleatória, perfil sorteado aos 18):

| Perfil | Vidas | p10 | Mediana | p90 |
|---|---|---|---|---|
| conservador | 923 | R$ 525 mil | R$ 5,7 milhões | R$ 51 milhões |
| moderado | 807 | R$ 430 mil | R$ 3,9 milhões | R$ 40 milhões |
| arrojado | 770 | R$ 528 mil | R$ 4,3 milhões | R$ 69 milhões |

Origem escolhida (6 vidas por estratégia e classe, fora das métricas acima):

| Origem | Vidas | Idade média | Patrimônio mediano ao morrer | Felicidade média |
|---|---|---|---|---|
| extrema pobreza | 24 | 64,9 | R$ 3,4 milhões | 75,2 |
| pobre | 104 | 68,2 | R$ 7,1 milhões | 77,6 |
| remediada | 24 | 69,9 | R$ 6,8 milhões | 79,5 |
| media | 64 | 71,8 | R$ 7,2 milhões | 76,2 |
| rica | 64 | 72,4 | R$ 10 milhões | 77,8 |
| muito rica | 144 | 74,6 | R$ 24 milhões | 79,0 |
| bilionaria | 356 | 75,4 | R$ 2,1 bilhões | 78,9 |
| trilionaria | 528 | 74,8 | R$ 641 bilhões | 79,5 |

### O mundo reage

| Métrica | Valor |
|---|---|
| Anos em cada fase do ciclo (normal / economia aquecida / recessão / crise) | 52% / 25% / 18% / 5% |
| Notícias do país por vida | 50,4 |
| Demissões por vida / vindas de uma recessão ou crise | 0,47 / 31,5% |
| Carreiras distintas (setor × jeito de trabalhar) por 1.000 vidas | 23 |
| Setor do último trabalho | serviço público 30% · saúde 25% · cultura e internet 22% · tecnologia 12% · serviços 7% · agro 1% · transporte e entregas 1% · educação 1% · indústria 1% · construção 1% · finanças 1% · comércio 0% · sem setor 0% |

| Vida | 2ª | 3ª | 4ª | 5ª | 10ª | 15ª | 20ª |
|---|---|---|---|---|---|---|---|
| Já visto antes | 26% | 37% | 44% | 54% | 72% | 78% | 83% |

Matriz de mobilidade (linhas: quintil da riqueza da família ao nascer; colunas: quintil do patrimônio ao morrer):

| Origem ↓ / Fim → | Q1 | Q2 | Q3 | Q4 | Q5 |
|---|---|---|---|---|---|
| Q1 | 28% | 23% | 20% | 18% | 11% |
| Q2 | 25% | 22% | 22% | 18% | 13% |
| Q3 | 23% | 24% | 20% | 18% | 15% |
| Q4 | 20% | 20% | 21% | 22% | 17% |
| Q5 | 4% | 12% | 17% | 24% | 44% |

Por classe de origem:

| Classe de origem | Vidas | Idade média | Patrimônio mediano | Felicidade média |
|---|---|---|---|---|
| extrema pobreza | 8% | 65,4 | R$ 4,9 milhões | 77,1 |
| família pobre | 24% | 67,4 | R$ 5,6 milhões | 77,8 |
| família remediada | 20% | 69,5 | R$ 5,9 milhões | 77,3 |
| classe média | 18% | 70,7 | R$ 7 milhões | 77,0 |
| família rica | 13% | 71,7 | R$ 9,2 milhões | 77,0 |
| família muito rica | 13% | 72,9 | R$ 27 milhões | 77,9 |
| família bilionária | 3% | 75,4 | R$ 2,7 bilhões | 79,6 |

## Repetição

- **Dentro de uma vida:** 6,8% das aparições repetem uma instância já vista na mesma vida; pior vida: 26,9%.
- **Texto repetido entre vidas:** 20,0% dos textos de uma vida (eventos, personagens e linhas, já renderizados) são idênticos a algum texto de uma vida anterior.

### Quanto do jogo é diferente de verdade (I-295)

Contado no que apareceu em 10.000 vidas (eventos, iniciativas das pessoas e ações). "Versão" é o texto que se lê diferente: trocar só um nome ou um valor não conta.

| Medida | Valor |
|---|---|
| Cenas distintas que apareceram | 1.559 |
| Versões por cena (média · mediana · 10% mais variadas) | 57,5 · 2 · 83 |
| Versões de cena ao todo | 89.600 (323.433 contando nomes e valores) |
| Combinações de cena, escolha e desfecho | 70.440 |
| Cenas numa vida | 217,5, das quais 87,8 diferentes |
| Cenas com uma versão só | 698 |

- **Mais repetidos na mesma vida** (repetições a cada 100 aparições): `namoro` 1,3 · `o_degrau_do_estado` 0,7 · `a_urna_do_sonho` 0,5 · `avo_mesada_escondida#avo` 0,5 · `irmao_nasce` 0,5 · `namoro_esfriou#amor` 0,3

## Dilemas

Medidos em três bolsos de adulto: pobre (R$ 1 mil na conta e R$ 18 mil de renda por ano), típico (R$ 10 mil na conta e R$ 30 mil de renda por ano), rico (R$ 50 milhões na conta e R$ 600 mil de renda por ano). Os storylets que pedem empresa se medem com uma de R$ 1 milhão, inteira de quem joga.

- **Falsos dilemas** (uma opção é melhor ou igual em tudo, com as mesmas consequências futuras): nenhum, nos três bolsos
- **Arriscar nunca compensa** (há opção arriscada, mas a mais segura também tem o maior valor esperado, num estado típico da idade; contam só os storylets com 2 ou mais opções sem condição e alguma com risco, os que a conta olha): pobre 310 de 587 (53%) · típico 309 de 587 (53%) · rico 327 de 587 (56%). Algumas são armadilhas de propósito.
  - No típico: `esporte_depois_da_aula`, `fome_no_fim_do_mes`, `brigas_de_madrugada`, `peito_chiando`, `acidente_em_casa`, `surto_no_bairro`, `crescer_devagar`, `crianca_ansiosa`, `asma_na_educacao_fisica`, `vape_festa`, `apagao_no_morro`, `briga_na_cozinha`, `bet`, `vicio_aposta`, `burnout`, `o_domino_da_terca`, `pressao_alta`, `vereador`, `queda`, `o_extrato_na_mesa`, `amor_proposta_fora`, `amor_sempre_trabalhando`, `filho_saude_fragil`, `ex_liga_de_madrugada`, `ex_nas_redes`, `ex_cobra`, `irmao_mais_velho_defende`, `cobranca_da_magoa`, `chefe_hora_extra`, `chefe_magoado_cobra`, `colega_rouba_ideia`, `romance_no_trabalho`, `colega_de_licenca`, `o_caso_vem_a_tona`, `devedor_some`, `planilha_das_dividas`, `casamento_dos_outros`, `o_primeiro_palco`, `o_video_que_viralizou`, `a_fila_do_teste`, `o_debate_na_tv`, `o_natal_barulhento`, `a_esquina_de_novo`, `o_radio_da_cozinha`, `a_convocacao`, `filho_convocado`, `racionamento`, `fabrica_de_municao`, `o_veterano`, `quartel_sem_verba`, `quem_aprendeu_ensina`, `a_volta_do_carrinho`, `o_guiche_fechado`, `a_bateria_disputada`, `a_caixa_de_formas`, `a_foto_da_fila`, `a_vaga_que_ja_foi`, `a_encomenda_grande`, `olimpiada_do_instituto`, `contaram_do_caso`, `a_divida_escondida`, `a_divida_vem_a_tona`, `a_festa_escondida`, `a_foto_da_festa`, `contaram_do_esquema`, `a_auditoria`, `o_exame_na_gaveta`, `contaram_do_exame`, `o_boletim_na_mochila`, `o_boletim_vem_a_tona`, `o_neto_no_fim_de_semana`, `sorte_grande_estrela`, `sorte_grande_presidencia`, `a_janela_da_sala`, `a_pasta_dos_filhos`, `o_sapato_que_molha`, `a_carteira_do_fundo`, `a_prova_da_noite`, `a_fila_dos_brinquedos`, `o_convite_da_roda`, `cheiro_da_fabrica`, `domingo_de_folga`, `contrato_por_hora`, `geladeira_vazia`, `bolsa_de_estudos`, `dizimo`, `briga_dos_pais`, `aperto_do_mes`, `recaida_cigarro`, `investimento_furado`, `quarto_dividido`, `briga_por_heranca`, `o_corpo_lembra`, `a_ladeira_de_sempre`, `o_joelho_que_adivinha_chuva`, `trazer_para_perto`, `transferencia_da_firma`, `o_acompanhante`, `a_mao_que_formigou`, `a_resposta_atrasada`, `a_prancheta`, `o_ano_livre`, `a_fatura_lembra`, `o_tijolo_solto`, `tomas_no_portao`, `o_retirante_na_porta`, `a_oficina_de_bento`, `treze_de_maio`, `o_dia_seguinte`, `a_piada_que_voce_entendeu`, `os_brasileiros_de_la`, `noite_as_quatro_da_tarde`, `o_mesmo_gesto`, `a_vaquinha_do_buraco`, `o_cartaz_da_vacina`, `o_titulo_de_1932`, `o_primo_agora_constroi`, `a_carta_que_demora`, `a_etiqueta_por_cima`, `a_rua_que_era_de_terra`, `o_sapato_que_apertava`, `a_mesa_nove`, `a_parede_que_ninguem_vai_ver`, `o_sal_do_patrao`, `a_ultima_chuva`, `a_franja`, `o_gato_no_telhado`, `a_ordem_errada`, `o_processo_da_dona_lazara`, `a_dose_na_letra_do_medico`, `o_silencio_de_quinta`, `a_causa_da_empregada`, `a_testemunha_de_oito_anos`, `a_palavra_do_tratado`, `a_caixa_de_sapato`, `o_dinheiro_da_professora`, `o_senhor_da_senha`, `a_fonte_no_estacionamento`, `o_cachorro_do_morador_de_rua`, `o_resultado_que_nao_se_repete`, `a_plateia_de_onze`, `o_texto_que_sumiu`, `o_personagem_que_era_o_tio`, `a_proposta_do_outro_lado`, `o_ultimo_dia_de_oficio`, `o_diploma_de_leis_e_contas`, `o_diploma_de_contas`, `o_diploma_de_engenharia`, `o_diploma_de_tecnologia`, `o_diploma_de_professor`, `a_mao_que_acena_sozinha`, `a_bateria_do_hospital`, `o_parafuso_de_reserva`, `a_mesa_vazia_de_dona_neide`, `o_primo_que_reapareceu`, `a_prova_de_novo`, `a_dp`, `o_professor_que_viu`, `o_estagio`, `o_semestre_la_fora`, `a_turma_de_vinte_anos`, `a_ponte_de_macarrao`, `o_juri_de_mentira`, `a_mostra_no_corredor`, `o_trabalho_de_conclusao`, `jubilamento`, `o_mestrado`, `o_primeiro_cliente_de_fora`, `a_diretora_e_a_obra`, `a_data_na_porta`, `a_intimacao`, `o_bonde_vazio`, `o_trem_do_retrato`, `mudar_de_teto_de_novo`, `a_chave_do_carro`, `o_nome_que_nao_veio`, `operar_ou_nao`, `o_tombo_e_a_casa`, `voltar_ao_lugar`, `a_ultima_teimosia`, `o_conselho_da_rua`, `quem_cuida_do_par`, `a_cadeira_vazia_na_calcada`, `o_joelho_da_vizinha`, `ja_comi`, `o_fiado_no_caderno`, `a_caminhada_ate_a_vaga`, `mais_um_a_caminho`, `o_berco_vazio`, `menos_ovo_que_prato`, `seca_no_sertao`, `a_fila_do_carro_pipa`, `ceu_de_fumaca`, `consorcio`, `crise_de_ansiedade`, `bater_o_pe_com_o_chefe`, `curso_nota_media`, `curso_nota_baixa`, `emprego_saude`, `emprego_tecnologia`, `emprego_engenharia`, `emprego_artes`, `negocio_no_aperto`, `proposta_na_expansao`, `bico_na_expansao`, `fila_do_emprego`, `plantao_lotado`, `black_friday`, `o_ultimo_onibus_da_noite`, `a_mao_na_escada`, `o_cheiro_no_corredor`, `alavancagem`, `negocio_da_familia_quebra`, `hospital_sem_insumo`, `giz_do_proprio_bolso`, `turno_extra_na_fabrica`, `shows_cancelados`, `clinica_particular_contrata`, `ferias_coletivas`, `padrao_aperta`, `piramide_no_grupo`, `fiador`, `fazenda_a_venda`, `cidadania_do_bisavo`, `royalties_secaram`, `mensalidade_da_escola`, `construtora_quebrou`, `arrojado_na_queda`, `pai_rico_filho_nobre_neto_pobre`, `holding_da_familia`, `rumo_a_lua`, `prefeito_da_cidade_nova`, `onu_nao_reconhece`, `greve_na_ilha`, `taxar_grandes_fortunas`, `documentario`, `convite_para_ministro`, `empresa_quebrou`, `investidor_anjo`, `processo_trabalhista`, `fiscalizacao`, `depois_da_venda`, `choque_de_culturas`, `conglomerado_com_desconto`, `o_conselho_vetou`, `acampamento_na_porta`, `ferias_do_dono`, `o_primeiro_bilhao`, `dalva_disse_nao`, `quando_voce_vende`, `pelada_de_quinta`, `joelho_da_pelada`, `obra_do_predio`, `colesterol_alto`, `chefe_novo`, `compra_por_impulso`, `reforma_da_casa`, `festa_de_sao_joao`, `gravidez_surpresa`, `celular_dos_pais`, `copa_do_mundo`, `bateu_o_carro`, `aposentadoria_ativa`, `cirurgia_de_catarata`, `doar_em_vida`, `o_recall`, `a_licitacao`, `eleicao_de_fachada`, `teste_por_indicacao`, `acusado_de_nepotismo`, `plantao_que_nao_acaba`, `paciente_famoso`, `cliente_preso`, `caso_do_poderoso`, `ocorrencia_perigosa`, `deploy_de_sexta`, `pane_no_voo`, `critico_no_salao`, `noite_de_corridas`, `dono_do_clube`, `viagem_la_para_fora`, `a_opa_da_rival`, `a_opa_do_fundo`, `idh_em_queda`, `governo_que_voce_elegeu_frente_popular`, `governo_que_voce_elegeu_centrao`, `desemprego_em_alta`, `vaga_sobrando`, `assalto_no_onibus`, `grade_na_janela`, `fila_do_posto`, `protesto_na_avenida`, `blitz_toda_noite`, `enchente_na_cidade`, `operacao_policial`, `presidir_cpi`, `queda_do_cargo`, `queda_do_trono`, `escandalo_do_lobby`, `cade_investiga`, `a_urna_do_sonho`, `a_cadeira_do_prefeito`, `o_degrau_do_estado`, `o_palacio_do_estado`, `a_faixa_na_vitrine`, `mais_quatro_anos`, `o_processo_da_marca`, `tomar_o_poder`, `restaurar_a_monarquia`.
  - No pobre, a mais que no típico: `entregador_chuva`, `a_maquina_do_escritorio`, `frete_sumiu`, `imovel_na_baixa`, `proposta_em_dolar`, `pib_recorde`; a menos: `o_domino_da_terca`, `a_caminhada_ate_a_vaga`, `fila_do_emprego`, `chefe_novo`, `cliente_preso`.
  - No rico, a mais que no típico: `carreira_futebol`, `mei_negocio`, `confeitaria_da_vo`, `viralizou`, `sociedade_amigo`, `crise_40`, `herdeiro_gastao`, `o_numero_novo_na_conta`, `tentar_outra_cidade`, `o_apito_da_fabrica`, `zona_franca`, `vaga_no_agro`, `emprego_negocios`, `emprego_direito`, `atendimento_robo`, `franquia`, `montadora_vai_fechar`, `gerente_do_banco`, `seguranca_particular`, `lista_dos_mais_ricos`, `fundacao_com_seu_nome`, `time_a_venda`, `o_ministro_na_sala`, `largar_tudo`, `lesao_grave`, `pib_recorde`, `pais_envelhece`; a menos: `negocio_no_aperto`, `alavancagem`, `giz_do_proprio_bolso`, `fazenda_a_venda`, `royalties_secaram`, `depois_da_venda`, `desemprego_em_alta`, `queda_do_cargo`, `queda_do_trono`.

## Storylets

- **Mortos (nunca aparecem):** nenhum
- **Raros (em menos de 0,5% das vidas):** `a_baba_foi_embora`, `entregador_chuva`, `cartao_credito`, `nome_sujo`, `vicio_aposta`, `mei_negocio`, `show_no_bar`, `viralizou`, `burnout`, `casa_propria`, `pais_envelhecem`, `fim_carreira`, `o_plano_deixa_parar`, `oferece_ajuda`, `o_extrato_na_mesa`, `passou_mal_de_novo`, `parcela_da_tv`, `reconciliacao`, `amigo_lembra_zoeira`, `pais_aposentados`, `briga_de_casal`, `filho_adolescente_porta`, `filho_pede_ajuda`, `luto_do_bicho`, `amor_planilha`, `amor_sempre_trabalhando`, `amor_paga_a_conta`, `amor_viaja_demais`, `amor_saude_fragil`, `filho_passou_longe`, `filho_foi_embora`, `filho_primeiro_salario`, `filho_planilha_da_velhice`, `ex_casou`, `ex_liga_de_madrugada`, `ex_internado`, `voltar_com_o_ex`, `segunda_chance`, `ex_saudade_de_quem_foi`, `irmao_doente`, `irmao_desempregado`, `sabado_com_os_sobrinhos`, `a_assinatura_na_receita`, `chefe_elogia`, `chefe_magoado_cobra`, `homenagem_no_trabalho`, `o_caso_vem_a_tona`, `amor_desconfia`, `cobrar_divida`, `cobra_voce`, `devedor_some`, `levar_ao_mar`, `excursao_ao_mar`, `levar_a_terra_natal`, `cobranca_do_casamento`, `cobranca_do_filho`, `um_bicho_para_o_filho`, `ajudar_com_a_casa`, `festa_de_80`, `so_aparece_por_dinheiro`, `amigo_pede_de_novo`, `jantar_esfriou`, `esperou_por_voce`, `planilha_das_dividas`, `a_conversa_que_faltava`, `o_preco_do_imperio`, `a_esquina_de_novo`, `depois_do_calote`, `a_conta_da_van`, `o_chiado_no_telescopio`, `o_arquivo_da_chuva`, `a_primeira_escuta`, `a_visita_de_caio`, `quem_cuida_de_quem_cuida`, `a_ultima_vaga`, `rua_contra_a_taxa_da_coroa`, `a_conta_da_coroa`, `a_convocacao`, `filho_convocado`, `fabrica_de_municao`, `o_veterano`, `quartel_sem_verba`, `meia_hora_sem_ninguem`, `a_cobranca_da_escola`, `seis_minutos_antes`, `um_envelope_sem_nome`, `onde_os_minutos_se_perdiam`, `os_dois_carimbos`, `a_moradora_e_o_robo`, `o_guiche_fechado`, `a_placa_ou_a_bolsa`, `o_sapato_de_volta`, `a_maquina_parou`, `edital_da_ciencia`, `o_laboratorio_apaga_a_luz`, `dois_nomes_no_pedido`, `a_sola_que_abriu`, `uma_assinatura_curta`, `dezessete_minutos`, `oito_segundos`, `depois_da_assembleia`, `a_primeira_turma`, `antes_do_sinal`, `o_caderno_molhado`, `so_por_hoje`, `a_manchete_do_onibus`, `um_minuto_em_branco`, `a_correia`, `a_janela_das_onze`, `a_caixa_na_prateleira`, `a_demissao_vem_a_tona`, `contaram_da_demissao`, `contaram_do_caso`, `chantagem_do_caso`, `confessar_o_caso`, `desabafar_o_caso`, `a_aposta_escondida`, `a_divida_vem_a_tona`, `contaram_da_divida`, `confessar_a_divida`, `o_irmao_viu`, `contaram_da_festa`, `chantagem_do_esquema`, `a_auditoria`, `contaram_do_exame`, `confessar_o_boletim`, `o_dia_do_sonho_imperio`, `a_promessa_cobrada`, `a_janela_da_sala`, `o_trabalho_em_dupla`, `a_prova_da_noite`, `a_fila_dos_brinquedos`, `cripto_de_novo`, `blindar_contas`, `contrato_por_hora`, `carro_de_presente`, `estagio_do_pai`, `casamento_na_igreja`, `assumir_negocio`, `negocio_em_crise`, `cofrinho_cheio`, `alguem_especial`, `aprovado_concurso_estudo`, `heranca`, `tentar_outra_cidade`, `aluguel_caro`, `lembranca_primeiro_amor`, `uma_vida_menor`, `a_casa_que_ficou`, `a_caixa_que_nunca_abre`, `a_carta_do_hemocentro`, `o_caderno_lido`, `a_vaga_que_volta`, `quem_cria_voce_agora`, `a_casa_que_te_recebeu`, `onde_enterrar`, `o_juramento`, `voce_e_de_onde`, `o_filho_traduz`, `o_amor_quer_voltar`, `o_vizinho_que_so_acenava`, `o_convite_de_la`, `o_seu_outro_passaporte`, `a_propina_da_escola`, `a_meia_furada`, `noite_as_quatro_da_tarde`, `a_fila_que_andou`, `retorno_conta`, `a_corrida_para_a_maternidade`, `a_ligacao_de_quarenta_minutos`, `o_artigo_da_orientanda`, `o_sorriso_do_casamento`, `o_silencio_de_quinta`, `a_sentenca_do_vizinho`, `a_testemunha_de_oito_anos`, `a_palavra_do_tratado`, `a_casa_do_casal_que_briga`, `a_caixa_de_sapato`, `o_cachorro_do_morador_de_rua`, `o_veneno_do_vizinho`, `o_frasco_sem_rotulo`, `o_diploma_de_saude`, `o_diploma_de_leis_e_contas`, `o_diploma_de_tecnologia`, `a_bateria_do_hospital`, `o_buraco_de_estimacao`, `a_lista_a_lapis`, `a_mesa_vazia_de_dona_neide`, `o_primo_que_reapareceu`, `os_doze_da_lista`, `o_barco_da_contabilidade`, `estudar_com_crianca_no_colo`, `a_empresa_de_mentira`, `a_chefe_do_estagio_ligou`, `o_mestrado`, `o_que_voce_colou`, `duas_empresas_numa_so`, `a_antiga_metade`, `a_folha_que_correu`, `o_que_ravi_aprendeu`, `a_emenda`, `a_data_na_ata`, `o_leito_do_corredor`, `a_carta_para_depois`, `contar_do_namoro`, `a_vaga_no_banco`, `quem_cuida_do_par`, `a_primeira_jabuticaba`, `a_janela_acesa_la_em_cima`, `o_pacote_pequeno`, `a_balanca_emprestada`, `o_prato_no_lixo`, `a_vaga_e_o_endereco`, `a_primeira_conta_zerada`, `a_porta_que_abriu_sem_voce`, `a_mala_no_corredor`, `o_voto_que_faltou`, `o_ministro_que_nao_foi`, `a_janela_fechou`, `a_oferta_que_esfriou`, `a_pergunta_que_ninguem_repetiu`, `a_mesa_com_outro_nome`, `o_onibus_que_parou_de_sair`, `a_ajuda_que_nao_foi`, `proposta_sao_paulo`, `zona_franca`, `vaga_no_agro`, `tentar_a_vida_na_europa`, `transito_de_sp`, `mutirao_da_laje`, `despejo`, `carregar_a_geladeira`, `bolsa_derreteu`, `bico_na_expansao`, `fila_do_emprego`, `ex_aluno`, `black_friday`, `safra_recorde`, `tarifa_do_app`, `bonus_do_banco`, `greve_do_servidor`, `o_ultimo_onibus_da_noite`, `a_prova_do_quadro_de_luz`, `a_primeira_veia`, `o_prato_da_banca`, `a_rua_que_voce_acendeu`, `a_mao_na_escada`, `o_cheiro_no_corredor`, `estudar_no_tecnico`, `padrao_de_vida`, `negocio_da_familia_quebra`, `vaga_na_empresa_dele`, `aposentadoria_nao_da`, `filial_fechando`, `vendas_recorde`, `turno_extra_na_fabrica`, `segundo_carro`, `clientes_em_panico`, `pedreiro_vale_ouro`, `quebra_de_safra`, `ferias_coletivas`, `padrao_aperta`, `fiador`, `cidadania_do_bisavo`, `agro_na_cidade`, `obra_grande_no_norte`, `programa_de_moradia`, `mensalidade_da_escola`, `construtora_quebrou`, `cripto_disparou`, `cripto_derreteu`, `arrojado_na_queda`, `trazer_a_copa`, `cura_de_doenca`, `programa_espacial`, `fundar_uma_cidade`, `comprar_a_estatal`, `noite_da_apuracao`, `os_dois_lados`, `a_copa_chegou`, `resultado_da_pesquisa`, `lancamento`, `inauguracao_da_cidade`, `fundacao_premio`, `desvio_na_fundacao`, `ex_aluna_da_fundacao`, `hospital_da_fundacao`, `floresta_invadida`, `cozinha_da_fundacao`, `favor_do_presidente`, `cpi_da_campanha`, `nova_tentativa_da_pesquisa`, `asteroide_com_seu_nome`, `desfile_das_campeas`, `receita_no_seu_pe`, `taxar_grandes_fortunas`, `documentario`, `rival_bilionario`, `herdeiros_de_olho`, `os_onibus_de_novo`, `a_escola_de_novo`, `as_visitas_de_novo`, `as_casas_de_novo`, `a_agua_de_novo`, `as_arvores_de_novo`, `a_lingua_de_novo`, `a_sirene_de_novo`, `abrir_capital`, `acionistas_furiosos`, `capa_de_revista`, `o_grupo_no_pib`, `subsidiaria_esquecida`, `oferta_pela_subsidiaria`, `conglomerado_com_desconto`, `primeiro_balanco_na_bolsa`, `fusao_de_iguais`, `o_mural_do_boton`, `presidente_pediu_as_contas`, `acampamento_na_porta`, `startup_dos_ex_funcionarios`, `quem_manda_se_voce_faltar`, `a_empresa_anda_sozinha`, `o_sindicato_dos_dez_mil`, `a_avenida_com_o_seu_nome`, `o_logo_no_aeroporto`, `o_hospital_que_fecha_as_seis`, `a_carta_de_quem_ficou_pequeno`, `a_cidade_sem_onibus`, `a_caixa_dos_nao`, `ninguem_diz_nao`, `dalva_disse_nao`, `quando_voce_vende`, `o_ministro_na_sala`, `quanto_e_isso`, `os_partidos_na_sua_sala`, `joelho_da_pelada`, `obra_do_predio`, `emprestimo_de_volta`, `compativel_para_medula`, `heranca_do_tio`, `reforma_sem_fim`, `cobrir_a_tatuagem`, `convite_para_o_palco_grande`, `cobranca_no_telefone`, `aluguel_com_nome_sujo`, `feirao_limpa_nome`, `carona_de_madrugada`, `festa_surpresa_para`, `filho_quer_curso_caro`, `filho_apresenta_namoro`, `amor_quer_mudar_de_carreira`, `ferias_com_a_familia_do_amor`, `aposentado_quer_ajudar_na_empresa`, `filho_quer_trabalhar_na_empresa`, `sucessao_na_empresa`, `namorar_depois_dos_60`, `conselho_quer_ceo`, `greve_do_piso`, `receita_recorde`, `casamento_real`, `jubileu`, `conta_na_suica`, `eleicao_de_fachada`, `teste_por_indicacao`, `naturalizacao`, `anos_depois_do_poder`, `tribunal_internacional`, `acusado_de_nepotismo`, `vida_depois_da_coroa`, `o_preco_remarcado`, `o_credito_sumiu`, `caso_do_poderoso`, `fa_obcecado`, `faltou_gente`, `shopping_lotado`, `ilha_particular`, `helicoptero_no_teto`, `festa_no_iate`, `jatinho_para_onde`, `ramo_em_crise`, `exportacao_bate_recorde`, `importado_ficou_caro`, `dolar_virou_salario`, `sancao_parou_o_porto`, `ameaca_de_sancao`, `guerra_comercial`, `fronteira_fechada`, `importado_invadiu`, `a_opa_da_rival`, `a_opa_do_fundo`, `governo_que_voce_elegeu_frente_popular`, `governo_que_voce_elegeu_bloco_liberal`, `governo_que_voce_elegeu_corrente_verde`, `governo_que_voce_elegeu_coalizao_dos_costumes`, `inflacao_no_mercado`, `juros_altos_na_fatura`, `posto_que_funciona`, `auxilio_na_conta`, `protesto_na_avenida`, `oposicao_na_tv`, `ministro_pede_ajuste`, `violencia_vira_manchete`, `greve_geral`, `bonanca_no_governo`, `vida_depois_da_condenacao`, `jornal_e_o_aliado`, `familia_descobre_o_testamento`, `o_bicho_herdeiro`, `a_tregua_do_rival`, `o_cartel_vazou`, `o_rival_quer_comprar`, `o_rival_levou_seu_gerente`, `o_processo_da_marca`, `o_dono_quebrado_pede_emprego`, `o_rival_na_festa`, `ficar_no_poder`, `restaurar_a_monarquia`, `demiurgo_quarto_sem_trabalho`, `demiurgo_quarto_doente`, `demiurgo_papel_sem_trabalho`, `demiurgo_papel_casa`, `demiurgo_papel_plano`, `demiurgo_barraca_sem_trabalho`, `demiurgo_barraca_casa`, `demiurgo_barraca_viagem`, `demiurgo_barraca_plano`, `demiurgo_chaves_viagem`, `demiurgo_chaves_doente`, `demiurgo_chaves_casa`, `demiurgo_chaves_sem_trabalho`, `demiurgo_palavra_sem_trabalho`, `demiurgo_palavra_plano`, `demiurgo_palavra_casa`, `demiurgo_gravador_longe`, `demiurgo_gravador_doente`, `demiurgo_gravador_viagem`, `demiurgo_oficio_sem_trabalho`, `demiurgo_oficio_plano`, `demiurgo_oficio_viagem`, `demiurgo_visita_doente`, `demiurgo_visita_longe`, `demiurgo_visita_plano`, `demiurgo_visita_sem_trabalho`
- **Na beira (as 20 que menos aparecem, em vidas de 10000):** `o_extrato_na_mesa` 1 · `cobrar_divida` 1 · `zona_franca` 1 · `programa_de_moradia` 1 · `comprar_a_estatal` 1 · `inauguracao_da_cidade` 1 · `fundacao_premio` 1 · `capa_de_revista` 1 · `subsidiaria_esquecida` 1 · `o_ministro_na_sala` 1 · `show_no_bar` 2 · `fundar_uma_cidade` 2 · `a_copa_chegou` 2 · `o_hospital_que_fecha_as_seis` 2 · `segunda_chance` 3 · `carro_de_presente` 3 · `a_porta_que_abriu_sem_voce` 3 · `estudar_no_tecnico` 3 · `hospital_da_fundacao` 3 · `nova_tentativa_da_pesquisa` 3
- **Apresentados por vida:** 68,8 · **com causa anterior (cadeia):** 122,9 · **maior distância causa→consequência:** 47,8 anos em média
- **Vidas com 3 pontos de virada no cartão:** 99,9%

<details><summary>Frequência de cada storylet (% das vidas em que aparece)</summary>

| Storylet | Tipo | Vidas |
|---|---|---|
| `primeiro_dia_escola` | evento | 99,3% |
| `namoro` | evento | 98,6% |
| `enem` | evento | 98,5% |
| `o_que_voce_quer_da_vida` | evento | 93,6% |
| `primeiro_voto` | evento | 86,6% |
| `luto_de_quem_te_criou` | evento | 80,8% |
| `luto` | evento | 78,6% |
| `trabalho_grande` | acao | 72,8% |
| `programa_junto` | acao | 68,3% |
| `caprichar_no_oficio` | acao | 63,0% |
| `pos_graduacao` | acao | 61,7% |
| `correr_no_quintal` | acao | 60,5% |
| `a_hora_da_visita` | evento | 58,8% |
| `ler_gibi` | acao | 58,0% |
| `parquinho` | acao | 57,5% |
| `formatura` | evento | 57,3% |
| `filho_adolescente` | evento | 56,4% |
| `curso_online` | acao | 56,4% |
| `o_convite_de_quem_conseguiu` | evento | 54,1% |
| `almoco_domingo` | acao | 54,1% |
| `avo_mesada_escondida` | npc | 53,4% |
| `irmao_nasce` | evento | 52,9% |
| `namoro_esfriou` | evento | 52,0% |
| `tocar_empresa` | acao | 51,4% |
| `conversar_de_verdade` | acao | 49,5% |
| `mochilao` | acao | 49,2% |
| `filho_formatura` | evento | 48,8% |
| `mesa_na_calcada` | acao | 47,8% |
| `sair_de_casa` | evento | 47,7% |
| `dizer_umas_verdades` | acao | 46,9% |
| `o_trabalho_de_conclusao` | evento | 46,9% |
| `bico_adulto` | acao | 46,8% |
| `academia` | acao | 45,8% |
| `casa_dos_pais` | evento | 45,8% |
| `o_diploma_e_o_cracha` | evento | 44,3% |
| `eleicao_das_bandeiras` | evento | 43,0% |
| `eleicao_geral` | evento | 42,8% |
| `filho` | npc | 42,3% |
| `o_primeiro_palco` | evento | 41,5% |
| `paquerar` | acao | 41,0% |
| `estudar_faculdade` | acao | 41,0% |
| `curso_nota_alta` | evento | 40,0% |
| `curso_nota_media` | evento | 39,0% |
| `visitar_de_longe` | acao | 39,0% |
| `caminhada` | acao | 38,1% |
| `oferecer_ajuda` | acao | 37,9% |
| `o_video_que_viralizou` | evento | 37,6% |
| `tempo_com_amor` | acao | 37,5% |
| `ouvir_historia` | acao | 35,9% |
| `mais_um_filho` | npc | 35,9% |
| `o_que_ficou_no_armario` | evento | 35,5% |
| `ler_livros` | acao | 35,4% |
| `estudar_escola` | acao | 35,2% |
| `demissao` | evento | 35,1% |
| `pedir_um_pix` | acao | 34,8% |
| `hidro_com_a_turma` | acao | 34,2% |
| `cortar_gastos` | acao | 34,2% |
| `o_luto_que_esperou` | evento | 34,0% |
| `estudar_concurso` | acao | 34,0% |
| `a_fila_do_teste` | evento | 33,8% |
| `pedir_emprestado` | acao | 32,8% |
| `rabiscar_parede` | acao | 32,8% |
| `o_povo_da_rua_1` | evento | 32,5% |
| `o_que_voce_quer_do_amor` | evento | 32,5% |
| `o_sonho_que_ficou` | evento | 32,3% |
| `encontro` | acao | 32,2% |
| `perguntar_porque` | acao | 31,9% |
| `andar_ate_a_padaria` | acao | 31,9% |
| `aposentadoria` | evento | 31,6% |
| `ligar_amigo` | acao | 31,3% |
| `o_degrau_do_estado` | evento | 31,3% |
| `correr` | acao | 31,1% |
| `falando_bem_de_voce` | npc | 31,1% |
| `videogame_do_amigo` | acao | 31,0% |
| `estudar_enem` | acao | 30,6% |
| `hora_extra` | acao | 30,5% |
| `telefone_de_longe` | evento | 30,4% |
| `estudar_tabuada` | acao | 30,1% |
| `presente_certo` | acao | 29,5% |
| `e_agora` | evento | 29,3% |
| `cuidar_de_doente` | acao | 29,3% |
| `ajudar_em_casa` | acao | 29,0% |
| `show_no_estadio` | acao | 29,0% |
| `tempo_com_filho` | acao | 28,4% |
| `guardar_dinheiro` | acao | 28,3% |
| `natacao_no_clube` | acao | 28,3% |
| `check_up` | acao | 27,8% |
| `a_urna_do_sonho` | evento | 27,8% |
| `role` | acao | 27,7% |
| `o_seu_jeito_nele` | evento | 27,6% |
| `bilhete_carinhoso` | npc | 27,1% |
| `primeiro_emprego` | evento | 27,0% |
| `a_giria_de_volta` | evento | 26,9% |
| `formatura_de_medicina` | evento | 26,4% |
| `pedir_conselho` | acao | 26,4% |
| `um_sabado_em_casa` | acao | 26,0% |
| `emprego_saude` | evento | 25,8% |
| `cupido_do_irmao` | acao | 25,6% |
| `acidente_em_casa` | evento | 25,5% |
| `o_mapa_na_parede` | evento | 25,5% |
| `piada_no_grupo` | npc | 25,3% |
| `a_cadeira_do_prefeito` | evento | 24,9% |
| `o_joelho_da_vizinha` | evento | 24,3% |
| `a_maquina_da_sala` | evento | 24,3% |
| `balde_da_pracinha` | evento | 24,1% |
| `quem_ensina_iris` | evento | 24,0% |
| `festa_da_cidade` | acao | 23,8% |
| `casamento_do_irmao` | evento | 23,7% |
| `perdeu_aniversario` | npc | 23,7% |
| `visitar_o_tumulo` | acao | 23,3% |
| `rebalancear` | acao | 23,3% |
| `pedir_desculpas` | acao | 23,2% |
| `o_contrato_que_pode_tudo` | evento | 23,1% |
| `a_volta_de_quem_tentou` | evento | 22,8% |
| `bico_adolescente` | acao | 22,7% |
| `casamento_do_filho` | evento | 22,5% |
| `a_aposta_da_fortuna` | evento | 22,2% |
| `filho_desenho` | npc | 22,2% |
| `a_conta_do_plano` | evento | 22,1% |
| `creche_ou_vo` | evento | 21,8% |
| `ensinar_o_bolo` | acao | 21,8% |
| `o_palacio_do_estado` | evento | 21,6% |
| `doente_crianca` | npc | 21,5% |
| `cozinhar_com_a_avo` | acao | 20,7% |
| `empresa_quebrou` | evento | 20,7% |
| `avo_conta_historias` | npc | 20,6% |
| `pelada` | acao | 20,6% |
| `festa_80` | evento | 20,5% |
| `a_lista_do_que_e_seu` | evento | 20,3% |
| `futebol_de_varzea` | acao | 20,2% |
| `briga_com_o_irmao` | evento | 20,2% |
| `vacina_no_posto` | evento | 19,4% |
| `catapora` | evento | 19,4% |
| `o_fiado_no_caderno` | evento | 19,3% |
| `baile_terceira_idade` | acao | 19,3% |
| `o_estagio` | evento | 19,0% |
| `fome_no_fim_do_mes` | evento | 18,9% |
| `pre_escola` | evento | 18,9% |
| `o_radio_da_avo` | evento | 18,8% |
| `o_ultimo_biscoito` | evento | 18,8% |
| `a_crise_dos_cinquenta` | evento | 18,8% |
| `luto_de_quem_estava_longe` | evento | 18,8% |
| `primeira_palavra` | evento | 18,8% |
| `festa_tema` | evento | 18,7% |
| `cursinho_pago` | acao | 18,7% |
| `primeiro_domingo_longe` | evento | 18,6% |
| `ja_comi` | evento | 18,6% |
| `o_jantar_sem_celular` | evento | 18,6% |
| `historias_ou_telas` | evento | 18,6% |
| `a_prova_de_novo` | evento | 18,4% |
| `a_sua_vez_de_dizer` | evento | 18,4% |
| `a_primeira_segunda_feira` | evento | 18,3% |
| `o_primeiro_comicio` | evento | 18,2% |
| `a_casa_ficou_grande` | evento | 18,2% |
| `a_mao_na_mochila` | evento | 18,2% |
| `o_boletim_na_mochila` | evento | 18,2% |
| `previdencia` | acao | 18,1% |
| `o_povo_da_rua_2` | evento | 18,1% |
| `visitar_familia` | acao | 18,1% |
| `a_cadeira_guardada` | evento | 18,0% |
| `vender_doce` | acao | 17,9% |
| `o_carro_branco_na_esquina` | evento | 17,8% |
| `o_sapato_do_ano_que_vem` | evento | 17,4% |
| `ciumes_do_irmao` | evento | 17,3% |
| `socorro_com_as_criancas` | acao | 17,3% |
| `bullying_recreio` | evento | 17,1% |
| `a_campainha_quatro_vezes` | evento | 17,1% |
| `luto_do_par` | evento | 17,0% |
| `mais_quatro_anos` | evento | 17,0% |
| `a_vo_no_hospital` | npc | 16,9% |
| `a_turne_ou_a_casa` | evento | 16,9% |
| `o_retrato_na_parede` | evento | 16,9% |
| `netos` | evento | 16,9% |
| `o_nome_no_papel` | evento | 16,7% |
| `o_debate_na_tv` | evento | 16,4% |
| `o_padrinho_politico` | evento | 16,4% |
| `a_mulher_da_cadeira` | evento | 16,2% |
| `visitar_a_avo` | acao | 16,2% |
| `a_volta_ao_mundo` | evento | 16,1% |
| `orgulho_da_formatura` | npc | 16,0% |
| `pai_ausente_volta` | npc | 15,8% |
| `votacao_polemica` | evento | 15,7% |
| `mais_um_para_a_mesa` | evento | 15,6% |
| `a_doacao_em_vida` | evento | 15,6% |
| `fundo_da_familia` | evento | 15,3% |
| `a_carteira_devolvida` | evento | 15,3% |
| `brigas_de_madrugada` | evento | 15,2% |
| `cachorro_caramelo` | evento | 15,1% |
| `a_festa_escondida` | evento | 15,1% |
| `ingles_crianca` | acao | 14,9% |
| `o_jantar_dos_ricos` | evento | 14,9% |
| `a_conta_de_luz` | evento | 14,6% |
| `o_sofa_novo` | evento | 14,4% |
| `cuidar_da_doenca` | npc | 14,2% |
| `greve_da_federal` | evento | 14,2% |
| `propina_da_empreiteira` | evento | 14,1% |
| `festa_junina` | evento | 13,9% |
| `sao_joao` | acao | 13,8% |
| `a_caixa_da_infancia` | evento | 13,8% |
| `o_nome_da_nascente` | evento | 13,8% |
| `tentar_um_filho` | acao | 13,5% |
| `luto_cedo` | evento | 13,5% |
| `pressao_carreira` | npc | 13,3% |
| `filho_imitacao` | npc | 13,3% |
| `o_terreno_do_fim_da_linha` | evento | 13,3% |
| `primeiro_celular` | evento | 13,3% |
| `na_cara_ou_nao_e` | evento | 13,2% |
| `peito_chiando` | evento | 13,1% |
| `a_noite_da_vela` | npc | 13,1% |
| `a_marquinha_no_braco` | evento | 13,0% |
| `esporte_depois_da_aula` | evento | 12,8% |
| `o_dia_do_sonho_familia_grande` | evento | 12,6% |
| `o_envelope_do_gabinete` | evento | 12,6% |
| `o_envelope_na_gaveta` | evento | 12,6% |
| `o_ultimo_dia_de_oficio` | evento | 12,5% |
| `o_joelho_que_adivinha_chuva` | evento | 12,4% |
| `o_nome_dito_rindo` | evento | 12,4% |
| `o_dinheiro_entre_eles` | evento | 12,4% |
| `o_canudo_no_armario` | evento | 12,3% |
| `a_intimacao` | evento | 12,3% |
| `pedido_de_casamento` | acao | 12,3% |
| `padrinho_do_sobrinho` | evento | 12,2% |
| `a_casa_em_silencio` | evento | 12,2% |
| `o_esquema_do_colega` | evento | 12,2% |
| `o_alfinete_de_longe` | evento | 12,0% |
| `a_primeira_semana` | evento | 12,0% |
| `a_pergunta_da_crianca` | evento | 11,9% |
| `a_vela_de_proposito` | npc | 11,8% |
| `quem_fala_dormindo` | evento | 11,7% |
| `balcao_negocio` | acao | 11,7% |
| `o_semestre_la_fora` | evento | 11,4% |
| `a_vacina_no_posto` | evento | 11,1% |
| `feira_ciencias` | evento | 11,1% |
| `o_quarto_azul` | evento | 11,0% |
| `a_emenda_do_ginasio` | evento | 11,0% |
| `vontade_de_um_bicho` | npc | 11,0% |
| `chimarrao` | acao | 11,0% |
| `praia` | acao | 10,8% |
| `ciume_do_bebe_novo` | evento | 10,7% |
| `o_natal_barulhento` | evento | 10,7% |
| `entregas` | acao | 10,7% |
| `gravidez_surpresa` | npc | 10,7% |
| `o_aprendiz` | evento | 10,6% |
| `cofrinho` | acao | 10,6% |
| `brincar_com_irmao_avo` | acao | 10,5% |
| `mesada` | evento | 10,5% |
| `a_cadeira_de_volta` | evento | 10,5% |
| `o_quarto_vazio` | evento | 10,4% |
| `a_conta_do_partido` | evento | 10,2% |
| `biblioteca_fechada` | evento | 10,2% |
| `o_dia_do_sonho_estrela` | evento | 10,0% |
| `esporte_escola` | acao | 9,8% |
| `copa_na_infancia` | evento | 9,8% |
| `a_maquina_que_pede_desculpa` | evento | 9,8% |
| `vestibular_preparado` | evento | 9,8% |
| `o_sapato_que_molha` | evento | 9,7% |
| `primeiro_beijo` | evento | 9,6% |
| `o_lugar_que_voce_viu` | evento | 9,4% |
| `comer_tudo` | acao | 9,4% |
| `quem_lembra_de_voce` | evento | 9,3% |
| `a_festa_do_buraco` | evento | 9,3% |
| `a_roda_dos_tombos` | evento | 9,3% |
| `banda_garagem` | evento | 9,2% |
| `o_plano_na_mesa_da_cozinha` | evento | 9,1% |
| `faculdade_vida` | evento | 9,0% |
| `colo_da_avo` | acao | 8,9% |
| `o_primeiro_inverno` | evento | 8,9% |
| `surpresa_do_amor` | npc | 8,8% |
| `brincar_com_o_pai` | acao | 8,8% |
| `briga_em_casa` | npc | 8,8% |
| `brincar_na_rua` | acao | 8,8% |
| `conteudo_extra` | acao | 8,7% |
| `o_corpo_lembra` | evento | 8,6% |
| `voltar_a_estudar` | acao | 8,5% |
| `o_exame_na_gaveta` | evento | 8,4% |
| `a_rua_com_o_nome_da_avo` | evento | 8,4% |
| `bolsa_de_iniciacao` | evento | 8,4% |
| `a_ladeira_de_sempre` | evento | 8,3% |
| `curso_nota_baixa` | evento | 8,3% |
| `a_visita_prometida` | acao | 8,3% |
| `o_preco_de_falar` | evento | 8,3% |
| `cobranca_de_notas` | npc | 8,2% |
| `brincar_amigos` | acao | 8,1% |
| `fugir_inflacao` | acao | 8,1% |
| `idh_em_queda` | evento | 8,0% |
| `convite_igreja` | npc | 8,0% |
| `o_brinde_na_cozinha` | evento | 8,0% |
| `operacao_policial` | evento | 8,0% |
| `passear_de_carrinho` | acao | 8,0% |
| `a_chave_no_criado_mudo` | evento | 7,9% |
| `qual_e_o_seu_passatempo` | evento | 7,9% |
| `ele_veio_direto_em_voce` | evento | 7,9% |
| `edital_de_cultura` | evento | 7,9% |
| `boi_bumba` | acao | 7,8% |
| `pular_corda` | acao | 7,8% |
| `a_mao_que_formigou` | evento | 7,8% |
| `o_ultimo_navio_do_ano` | evento | 7,8% |
| `a_dp` | evento | 7,8% |
| `operar_ou_nao` | evento | 7,6% |
| `a_resposta_atrasada` | evento | 7,4% |
| `figurinha_repetida` | acao | 7,3% |
| `o_boletim_vem_a_tona` | evento | 7,3% |
| `vo_partiu` | evento | 7,3% |
| `leu_antes_dos_colegas` | evento | 7,3% |
| `o_nome_no_fundo_do_acude` | evento | 7,2% |
| `rompimento` | npc | 7,2% |
| `filho_dos_dois` | npc | 7,1% |
| `a_faixa_na_vitrine` | evento | 7,1% |
| `aula_de_musica` | evento | 7,0% |
| `a_republica` | evento | 7,0% |
| `soltar_pipa` | acao | 7,0% |
| `o_bebe_chegou` | evento | 7,0% |
| `o_recibo_que_ninguem_pediu` | evento | 7,0% |
| `a_escola_na_varanda` | evento | 7,0% |
| `fazer_as_pazes` | acao | 6,9% |
| `presidir_cpi` | evento | 6,9% |
| `aniversario_da_infancia` | evento | 6,9% |
| `os_dentes_de_noite` | evento | 6,8% |
| `a_cerca_da_mata` | evento | 6,8% |
| `a_linha_da_profissao` | evento | 6,7% |
| `o_ano_livre` | evento | 6,7% |
| `inventar_um_desafio` | jogada | 6,7% |
| `o_grupo_do_trabalho` | evento | 6,5% |
| `o_texto_que_sumiu` | evento | 6,5% |
| `a_fatura_lembra` | evento | 6,4% |
| `cachoeira` | acao | 6,4% |
| `visitar_o_brasil` | acao | 6,4% |
| `o_dono_da_venda` | evento | 6,4% |
| `a_volta_de_fora` | evento | 6,3% |
| `a_prancheta` | evento | 6,3% |
| `o_bolo_na_calcada` | evento | 6,3% |
| `a_assembleia_dos_velhos` | evento | 6,3% |
| `voce_nao_lembra_de_mim` | evento | 6,3% |
| `ligaram_do_terreno` | evento | 6,3% |
| `viagem_realizada` | evento | 6,3% |
| `a_conta_no_envelope` | evento | 6,2% |
| `separacao_dos_pais` | evento | 6,2% |
| `a_carga_barata` | evento | 6,2% |
| `os_recibos_do_primo` | evento | 6,1% |
| `a_mao_que_acena_sozinha` | evento | 6,1% |
| `a_proposta_do_outro_lado` | evento | 6,0% |
| `depois_da_venda` | evento | 5,9% |
| `o_onibus_que_parou_de_passar` | evento | 5,8% |
| `o_produto_envelheceu` | evento | 5,8% |
| `a_encomenda_grande` | evento | 5,7% |
| `feira_de_ciencias` | evento | 5,7% |
| `testar_uma_ideia` | jogada | 5,7% |
| `confessar_o_esquema` | acao | 5,6% |
| `vontade_ver_o_mar` | npc | 5,6% |
| `a_fila_da_creche` | evento | 5,5% |
| `testar_o_que_se_perde` | jogada | 5,5% |
| `mudanca_de_escola` | evento | 5,5% |
| `briga_dos_pais` | evento | 5,5% |
| `paquerar_timido` | acao | 5,5% |
| `o_professor_que_viu` | evento | 5,4% |
| `filho_cuida` | npc | 5,4% |
| `o_segredo_da_pelucia` | evento | 5,4% |
| `casa_cheia` | evento | 5,4% |
| `a_ponte_prometida` | evento | 5,4% |
| `amor_piada_interna` | npc | 5,3% |
| `vontade_viagem_com_amigo` | npc | 5,3% |
| `amor_quer_casar` | npc | 5,3% |
| `testar_onde_se_mora` | jogada | 5,3% |
| `o_chao_firme` | evento | 5,3% |
| `os_professores_na_porta` | evento | 5,2% |
| `a_primeira_autopsia` | evento | 5,2% |
| `faculdade_a_noite` | acao | 5,2% |
| `paciente_famoso` | evento | 5,2% |
| `apagao_no_morro` | evento | 5,2% |
| `happy_hour` | acao | 5,1% |
| `a_noticia_no_corredor` | evento | 5,1% |
| `o_carimbo_na_gaveta` | evento | 5,1% |
| `tocar_no_bar` | acao | 5,0% |
| `emprego_artes` | evento | 5,0% |
| `a_vizinha_do_curativo` | evento | 5,0% |
| `adocao_chegou` | evento | 5,0% |
| `plantao_lotado` | evento | 4,9% |
| `amigo_muda_de_cidade` | npc | 4,9% |
| `o_caminhao_de_tomate` | evento | 4,9% |
| `a_carta_sem_nome` | evento | 4,8% |
| `enchente_na_cidade` | evento | 4,8% |
| `peneira` | evento | 4,8% |
| `obra_ou_hospital` | evento | 4,8% |
| `conselho_que_diz_nao` | jogada | 4,7% |
| `vontade_voltar_a_terra` | npc | 4,7% |
| `dente_de_leite` | evento | 4,6% |
| `vender_doce_nato` | acao | 4,6% |
| `irmao_mais_velho_defende` | evento | 4,6% |
| `subir_de_padrao` | evento | 4,6% |
| `as_tres_noites_do_irmao` | evento | 4,6% |
| `a_gaveta_dos_quase` | evento | 4,6% |
| `produto_viralizou` | evento | 4,6% |
| `alguem_no_baile` | evento | 4,5% |
| `a_esquina_para_alugar` | evento | 4,5% |
| `fila_de_pedidos` | evento | 4,5% |
| `ceu_de_fumaca` | evento | 4,5% |
| `emprego_educacao` | evento | 4,5% |
| `quarto_dividido` | evento | 4,5% |
| `estatua` | jogada | 4,4% |
| `a_volta_do_carrinho` | evento | 4,4% |
| `satelite_na_tv` | evento | 4,4% |
| `plantao_que_nao_acaba` | evento | 4,3% |
| `o_que_voce_faria` | evento | 4,3% |
| `a_medida_da_lingua` | evento | 4,3% |
| `emprego_tecnologia` | evento | 4,3% |
| `a_receita_do_ajudante` | evento | 4,2% |
| `a_divida_escondida` | evento | 4,2% |
| `e_agora_com_tudo` | evento | 4,2% |
| `a_vigesima_quinta_hora` | evento | 4,1% |
| `ajudar_na_coleta` | evento | 4,1% |
| `o_cracha_e_o_extrato` | evento | 4,1% |
| `investidor_anjo` | evento | 4,0% |
| `mestrado_fora` | evento | 4,0% |
| `a_medida_dos_onibus` | evento | 4,0% |
| `fiscalizacao` | evento | 4,0% |
| `carreira_futebol` | evento | 4,0% |
| `ouvido_para_musica` | evento | 4,0% |
| `demissao_com_fortuna` | evento | 3,9% |
| `papel_da_vida` | evento | 3,9% |
| `o_cheiro_de_antigamente` | evento | 3,9% |
| `o_balcao_do_inss` | evento | 3,9% |
| `vontade_festa_de_80` | npc | 3,9% |
| `formatura_tardia` | evento | 3,8% |
| `a_aula_que_desandou` | evento | 3,8% |
| `retirada_demais` | evento | 3,8% |
| `dois_que_nao_se_falam` | evento | 3,8% |
| `trabalho_do_pai` | acao | 3,8% |
| `concorrente_gigante` | evento | 3,8% |
| `ensinar_o_que_sabe` | acao | 3,8% |
| `a_medida_das_casas` | evento | 3,8% |
| `festa_do_seculo` | jogada | 3,7% |
| `vape_festa` | evento | 3,7% |
| `o_turno_disputado` | evento | 3,7% |
| `a_sexta_de_lucia` | evento | 3,7% |
| `o_contrato_de_la` | evento | 3,6% |
| `a_marca_na_parede` | evento | 3,6% |
| `a_mostra_no_corredor` | evento | 3,6% |
| `o_penalti_que_nao_foi` | evento | 3,6% |
| `asma_na_educacao_fisica` | evento | 3,6% |
| `recomecar_amor` | acao | 3,5% |
| `quadra_iluminada` | evento | 3,5% |
| `escola_de_samba` | jogada | 3,5% |
| `filho_cuida_de_voce` | npc | 3,5% |
| `hospital_sem_insumo` | evento | 3,5% |
| `o_personagem_que_era_o_tio` | evento | 3,5% |
| `socio_da_patente` | evento | 3,5% |
| `sorte_grande_imperio` | evento | 3,3% |
| `shows_cancelados` | evento | 3,3% |
| `imposto_alto_no_contracheque` | evento | 3,3% |
| `o_degrau_do_onibus` | evento | 3,3% |
| `socio_sumiu` | evento | 3,3% |
| `a_senha_214` | evento | 3,2% |
| `primeiro_container` | evento | 3,2% |
| `a_volta_para_casa` | evento | 3,2% |
| `crise_no_setor` | evento | 3,2% |
| `bolsa_de_estudos` | evento | 3,2% |
| `festa_vazou` | evento | 3,2% |
| `o_primeiro_neto` | evento | 3,1% |
| `escola_publica_boa` | evento | 3,1% |
| `family_office` | evento | 3,1% |
| `primeiro_funcionario` | evento | 3,1% |
| `o_curso_errado` | evento | 3,0% |
| `o_celular_na_gaveta` | evento | 3,0% |
| `greve_dos_professores` | evento | 3,0% |
| `onze_passos_secos` | evento | 3,0% |
| `demiurgo_papel_magoa` | evento | 2,9% |
| `olimpiada_matematica` | evento | 2,9% |
| `contaram_do_esquema` | evento | 2,9% |
| `piramide_no_grupo` | npc | 2,9% |
| `o_restaurante_do_primeiro_encontro` | evento | 2,9% |
| `demiurgo_visita_magoa` | evento | 2,9% |
| `a_caixa_do_sapato` | evento | 2,8% |
| `a_rede_na_varanda_dos_outros` | evento | 2,8% |
| `vo_receita` | evento | 2,8% |
| `a_oficina_prometida` | evento | 2,8% |
| `o_dente_da_frente` | evento | 2,8% |
| `joias_no_cofre` | evento | 2,8% |
| `demiurgo_chaves_magoa` | evento | 2,8% |
| `demiurgo_gravador_magoa` | evento | 2,8% |
| `a_ponte_de_macarrao` | evento | 2,8% |
| `critico_no_salao` | evento | 2,8% |
| `foto_de_campanha` | evento | 2,7% |
| `demiurgo_quarto_magoa` | evento | 2,7% |
| `as_criancas_perguntam` | npc | 2,7% |
| `duas_empresas_uma_agenda` | evento | 2,7% |
| `demiurgo_palavra_magoa` | evento | 2,7% |
| `transferencia_da_firma` | evento | 2,7% |
| `olimpiada` | acao | 2,7% |
| `ano_de_prejuizo` | evento | 2,7% |
| `filho_hamburgueria` | npc | 2,6% |
| `vender_picole` | acao | 2,6% |
| `o_primeiro_cliente_de_fora` | evento | 2,6% |
| `governo_que_voce_elegeu_centrao` | evento | 2,6% |
| `estatua_pichada` | evento | 2,6% |
| `retorno_calcada` | evento | 2,6% |
| `processo_trabalhista` | evento | 2,6% |
| `setor_aquecido` | evento | 2,6% |
| `pede_um_favor_a_voce` | npc | 2,6% |
| `marca_em_alta` | evento | 2,6% |
| `confeitaria_da_vo` | evento | 2,6% |
| `cheia_do_rio` | evento | 2,5% |
| `briga_na_cozinha` | evento | 2,5% |
| `prova_concurso` | evento | 2,5% |
| `funcionario_genial` | evento | 2,5% |
| `enchente_na_rua` | evento | 2,5% |
| `a_crise_do_setimo_ano` | evento | 2,5% |
| `clinica_particular_contrata` | evento | 2,4% |
| `proposta_da_europa` | evento | 2,4% |
| `vista_da_cobertura` | evento | 2,4% |
| `o_programa_que_ninguem_pediu` | evento | 2,4% |
| `a_panela_na_calcada` | evento | 2,4% |
| `tatuagem` | evento | 2,4% |
| `hit_viral` | evento | 2,4% |
| `saudade_de_voce` | npc | 2,4% |
| `como_pagar_a_faculdade` | evento | 2,4% |
| `bodas_de_prata` | evento | 2,4% |
| `a_licitacao` | evento | 2,3% |
| `tomar_o_poder` | jogada | 2,3% |
| `o_onibus_das_dez` | evento | 2,3% |
| `cuidar_netos` | acao | 2,3% |
| `montadora_vai_fechar` | evento | 2,3% |
| `rio_do_bairro` | evento | 2,3% |
| `ex_cobra` | npc | 2,3% |
| `sessenta_pares` | evento | 2,2% |
| `surto_no_bairro` | evento | 2,2% |
| `a_chave_de_boca` | evento | 2,2% |
| `o_filtro_de_barro` | evento | 2,2% |
| `crescer_devagar` | evento | 2,2% |
| `amigo_pede_dinheiro` | evento | 2,2% |
| `qualidade_premiada` | evento | 2,2% |
| `sociedade_amigo` | evento | 2,2% |
| `pais_separados_natal` | evento | 2,2% |
| `concorrente_de_fora` | evento | 2,2% |
| `fim_de_semana_no_sitio` | evento | 2,1% |
| `ajudar_na_roca` | acao | 2,1% |
| `livro_viralizou` | evento | 2,1% |
| `pescaria_no_rio` | evento | 2,1% |
| `convite_para_ministro` | evento | 2,1% |
| `a_proposta_do_gestor` | npc | 2,1% |
| `desempregado` | evento | 2,1% |
| `o_dia_sem_postar` | evento | 2,1% |
| `a_placa_ainda_torta` | evento | 2,1% |
| `ainda_mora_com_pais` | evento | 2,1% |
| `o_ano_sabatico_acabou` | evento | 2,1% |
| `o_domino_da_terca` | evento | 2,0% |
| `reforma_da_casa` | evento | 2,0% |
| `a_cadeira_que_ninguem_quer` | evento | 2,0% |
| `o_cracha_na_mochila` | evento | 2,0% |
| `fila_do_posto` | evento | 2,0% |
| `birra_no_mercado` | evento | 2,0% |
| `bancar_quem_sai` | jogada | 2,0% |
| `queda_do_cargo` | evento | 2,0% |
| `o_barco_de_papel` | evento | 2,0% |
| `parar_de_fumar` | acao | 2,0% |
| `o_boato_cresceu` | evento | 2,0% |
| `a_campanha_do_xarope` | evento | 2,0% |
| `missa_em_familia` | acao | 2,0% |
| `bola_autografada` | evento | 2,0% |
| `amigo_em_apuros` | npc | 1,9% |
| `terapia` | acao | 1,9% |
| `o_relogio_que_anda_devagar` | evento | 1,9% |
| `negocio_no_aperto` | evento | 1,9% |
| `mae_quer_morar_junto` | npc | 1,9% |
| `balcao_da_familia` | evento | 1,9% |
| `aniversario_de_gemeos` | evento | 1,9% |
| `crianca_ansiosa` | evento | 1,9% |
| `tradutor_da_familia` | evento | 1,8% |
| `o_botao_na_samambaia` | evento | 1,8% |
| `retorno_carteira` | evento | 1,8% |
| `o_bolao_da_firma` | evento | 1,8% |
| `reajuste_dos_servidores` | evento | 1,8% |
| `investir_tesouro` | acao | 1,8% |
| `imposto_sobre_fortunas` | evento | 1,8% |
| `as_bodas` | evento | 1,8% |
| `mural_de_problemas` | jogada | 1,8% |
| `o_nome_que_nao_veio` | evento | 1,8% |
| `o_dia_do_sonho_presidencia` | evento | 1,8% |
| `o_conselho_vetou` | evento | 1,8% |
| `rua_com_seu_nome` | evento | 1,7% |
| `tentacao_no_trabalho` | evento | 1,7% |
| `ferias_do_dono` | evento | 1,7% |
| `casamento` | npc | 1,7% |
| `a_fila_do_carro_pipa` | evento | 1,7% |
| `geladeira_vazia` | evento | 1,7% |
| `filho_na_escola_nova` | evento | 1,7% |
| `merenda` | evento | 1,7% |
| `a_diretora_e_a_obra` | evento | 1,7% |
| `a_vila_do_poco` | evento | 1,7% |
| `o_piano_da_casa` | evento | 1,7% |
| `salario_parcelado` | evento | 1,6% |
| `dizimo` | evento | 1,6% |
| `a_capa_da_revista` | evento | 1,6% |
| `noite_de_corridas` | evento | 1,6% |
| `conselho_de_fachada` | evento | 1,6% |
| `recaida_cigarro` | evento | 1,6% |
| `proposta_remota` | evento | 1,6% |
| `reencontro_paixao` | evento | 1,6% |
| `o_ultimo_alfinete` | evento | 1,6% |
| `obra_atrasada` | evento | 1,6% |
| `amor_proposta_fora` | npc | 1,6% |
| `ate_dar_o_ponto` | evento | 1,6% |
| `proposta_de_compra` | evento | 1,6% |
| `festa_sem_pais` | evento | 1,5% |
| `a_foto_da_festa` | evento | 1,5% |
| `a_contabilidade_nao_veio` | evento | 1,5% |
| `a_louca_de_tres_dias` | evento | 1,5% |
| `o_ex_quer_um_cafe` | npc | 1,5% |
| `plano_de_saude_subiu` | evento | 1,5% |
| `burnout_empresa` | evento | 1,5% |
| `renegociar_cartao` | acao | 1,5% |
| `balcao_de_crianca` | evento | 1,5% |
| `a_rua_sem_barulho` | evento | 1,5% |
| `a_medida_da_sirene` | evento | 1,5% |
| `escolheu_bem` | npc | 1,5% |
| `cobranca_da_magoa` | npc | 1,5% |
| `casamento_dos_outros` | evento | 1,5% |
| `filho_saude_fragil` | npc | 1,4% |
| `dois_cartazes` | evento | 1,4% |
| `o_carrinho_de_novo` | evento | 1,4% |
| `a_ligacao_de_domingo` | npc | 1,4% |
| `escrever_memorias` | evento | 1,4% |
| `a_foto_sem_voce` | evento | 1,4% |
| `governo_que_voce_elegeu_alianca_da_ordem` | evento | 1,4% |
| `demiurgo_papel_sabe` | evento | 1,4% |
| `o_quarto_andar_sem_elevador` | evento | 1,4% |
| `a_sola_na_cozinha` | evento | 1,4% |
| `concorrente_nova` | evento | 1,4% |
| `governo_que_voce_elegeu_bloco_do_trabalho` | evento | 1,4% |
| `criptomoeda` | evento | 1,4% |
| `intercambio_pago` | evento | 1,4% |
| `a_fonte_no_estacionamento` | evento | 1,4% |
| `mansao_vazia` | evento | 1,4% |
| `o_neto_no_fim_de_semana` | evento | 1,4% |
| `bolsa_na_faculdade` | evento | 1,4% |
| `voltar_ao_lugar` | evento | 1,4% |
| `festival_lotado` | evento | 1,4% |
| `viagem_dos_sonhos` | evento | 1,4% |
| `concurso_em_brasilia` | evento | 1,4% |
| `casa_na_praia` | evento | 1,4% |
| `o_aniversario_no_mudo` | evento | 1,4% |
| `a_ordem_errada` | evento | 1,4% |
| `a_escova_a_mais` | evento | 1,4% |
| `feriado_na_praia` | evento | 1,3% |
| `grupo_de_jovens` | evento | 1,3% |
| `a_redacao_de_seis_linhas` | evento | 1,3% |
| `final_da_copa` | evento | 1,3% |
| `vaga_sobrando` | evento | 1,3% |
| `cade_investiga` | evento | 1,3% |
| `festa_de_15` | evento | 1,3% |
| `peneira_do_sobrenome` | evento | 1,3% |
| `mutirao_de_cirurgias` | evento | 1,3% |
| `demiurgo_quarto_sabe` | evento | 1,3% |
| `mesa_cheia` | evento | 1,3% |
| `tocar_o_negocio` | acao | 1,3% |
| `estrutura_parada` | evento | 1,3% |
| `o_cafe_da_praca` | npc | 1,3% |
| `a_medida_da_escola` | evento | 1,3% |
| `setor_afundou` | evento | 1,3% |
| `decreto_da_economia` | evento | 1,3% |
| `o_dia_do_sonho_amor_da_vida` | evento | 1,3% |
| `clientes_sumiram` | evento | 1,3% |
| `sucessao_coroa` | evento | 1,3% |
| `a_cadeira_com_o_seu_nome` | evento | 1,3% |
| `o_juri_de_mentira` | evento | 1,3% |
| `a_ideia_na_ata` | evento | 1,3% |
| `o_conselho_da_rua` | evento | 1,3% |
| `royalties_secaram` | evento | 1,3% |
| `turne_nacional` | evento | 1,3% |
| `a_ladeira_das_dez` | evento | 1,3% |
| `tornar_se_dispensavel` | jogada | 1,3% |
| `dolar_barato` | evento | 1,3% |
| `o_neto_pergunta_do_sonho` | evento | 1,3% |
| `a_historia_no_almoco` | evento | 1,3% |
| `a_medida_da_agua` | evento | 1,3% |
| `rua_tranquila` | evento | 1,3% |
| `o_diploma_de_um_lado_so` | evento | 1,3% |
| `uma_terca_sem_nada` | evento | 1,3% |
| `o_menino_e_o_pacote_de_fralda` | evento | 1,3% |
| `perdeu_emprego_na_crise` | npc | 1,3% |
| `picadeiro` | evento | 1,3% |
| `o_que_pensa_de_voce` | npc | 1,2% |
| `o_macacao_na_doacao` | evento | 1,2% |
| `intercambio` | evento | 1,2% |
| `desfile_de_sete_de_setembro` | evento | 1,2% |
| `o_dado_que_sobrou` | evento | 1,2% |
| `emprego_direito` | evento | 1,2% |
| `a_mao_da_madrugada` | evento | 1,2% |
| `carteira_da_diarista` | evento | 1,2% |
| `a_gaveta_dos_talvez` | evento | 1,2% |
| `a_plateia_de_onze` | evento | 1,2% |
| `o_diploma_de_engenharia` | evento | 1,2% |
| `a_sirene_das_sete` | evento | 1,2% |
| `gorjeta_boa` | evento | 1,2% |
| `fundacao_com_seu_nome` | evento | 1,2% |
| `internato_real` | evento | 1,2% |
| `a_turma_de_vinte_anos` | evento | 1,2% |
| `cursinho_paga_bem` | evento | 1,2% |
| `o_cachorro_que_nao_late` | evento | 1,2% |
| `cavalo_campeao` | evento | 1,2% |
| `tem_medico_a_bordo` | evento | 1,2% |
| `gerente_do_banco` | evento | 1,2% |
| `escola_militar` | evento | 1,2% |
| `ocorrencia_perigosa` | evento | 1,2% |
| `o_acompanhante` | evento | 1,2% |
| `a_visita_de_quinze_dias` | npc | 1,2% |
| `equipe_para_desmontar` | jogada | 1,2% |
| `comecar_terapia` | evento | 1,2% |
| `sorte_grande_estrela` | evento | 1,1% |
| `emprestimo_ao_irmao` | evento | 1,1% |
| `tudo_pela_sua_mesa` | evento | 1,1% |
| `cliente_duvidoso` | evento | 1,1% |
| `chefe_hora_extra` | npc | 1,1% |
| `o_nome_no_relatorio` | evento | 1,1% |
| `oitocentas_cadeiras` | evento | 1,1% |
| `o_recall` | evento | 1,1% |
| `concorrente_quebrou` | evento | 1,1% |
| `viagem_la_para_fora` | evento | 1,1% |
| `depois_do_cargo` | evento | 1,1% |
| `vereador` | evento | 1,1% |
| `voce_mudou` | npc | 1,1% |
| `olimpiada_do_instituto` | evento | 1,1% |
| `a_diferenca` | evento | 1,1% |
| `sucessao_regime` | evento | 1,1% |
| `assalto_no_onibus` | evento | 1,1% |
| `remorso_aperta` | evento | 1,1% |
| `apuracao_do_carnaval` | evento | 1,1% |
| `a_maior_empresa_na_cidade` | evento | 1,1% |
| `pensar_em_adotar` | evento | 1,1% |
| `infancia_no_palacio` | evento | 1,1% |
| `lesao_grave` | evento | 1,1% |
| `promocao_em_outra_cidade` | evento | 1,1% |
| `pais_envelhece` | evento | 1,1% |
| `filho_parou_de_contar` | npc | 1,1% |
| `primeiro_cupom` | evento | 1,1% |
| `a_peca_que_estava_boa` | evento | 1,1% |
| `emprego_engenharia` | evento | 1,1% |
| `pede_emprestado_a_voce` | npc | 1,1% |
| `reencontro_da_turma` | evento | 1,1% |
| `rebaixamento` | evento | 1,1% |
| `quem_ficou_ate_mais_tarde` | evento | 1,1% |
| `a_mesa_nove` | evento | 1,1% |
| `a_franja` | evento | 1,1% |
| `a_matricula_e_o_turno` | evento | 1,1% |
| `natal_com_politica` | evento | 1,1% |
| `corte_de_salario` | evento | 1,1% |
| `alavancagem` | evento | 1,1% |
| `bloco_de_carnaval` | evento | 1,1% |
| `caixa_sobrando` | evento | 1,1% |
| `etiqueta_real` | evento | 1,1% |
| `domingo_de_folga` | evento | 1,1% |
| `duas_paradas_no_mesmo_dia` | evento | 1,1% |
| `o_convite_do_clube` | evento | 1,1% |
| `o_povo_da_rua_3` | evento | 1,1% |
| `o_sal_do_patrao` | evento | 1,1% |
| `assumir_a_fazenda` | evento | 1,1% |
| `circo_vai_embora` | evento | 1,1% |
| `imposto_baixo_sobrou` | evento | 1,1% |
| `filho_missao` | npc | 1,1% |
| `consorcio` | evento | 1,1% |
| `atendimento_robo` | evento | 1,1% |
| `sovina_ou_sabio` | evento | 1,1% |
| `safra_da_fazenda` | evento | 1,1% |
| `a_peca_que_vem_de_navio` | evento | 1,0% |
| `proposta_em_dolar` | evento | 1,0% |
| `pisa_em_ovos` | npc | 1,0% |
| `a_neblina_e_o_aniversario` | evento | 1,0% |
| `apartamento_na_planta` | evento | 1,0% |
| `pix_para_a_cidade` | jogada | 1,0% |
| `carro_de_luxo_na_rua` | evento | 1,0% |
| `aperto_do_mes` | evento | 1,0% |
| `a_parede_que_ninguem_vai_ver` | evento | 1,0% |
| `a_gambiarra_da_creche` | evento | 1,0% |
| `concurso_lotado` | evento | 1,0% |
| `expandir_na_alta` | evento | 1,0% |
| `mudar_para_a_praia` | evento | 1,0% |
| `irmao_separou` | npc | 1,0% |
| `ceia_de_natal` | evento | 1,0% |
| `moeda_digital` | evento | 1,0% |
| `convite_do_luxo` | evento | 1,0% |
| `o_primeiro_da_familia` | evento | 1,0% |
| `set_de_gravacao` | evento | 1,0% |
| `amor_igreja` | npc | 1,0% |
| `o_banco_da_praca` | evento | 1,0% |
| `investimento_furado` | evento | 1,0% |
| `ano_no_prejuizo` | evento | 1,0% |
| `cliente_perdeu_tudo` | evento | 1,0% |
| `a_fita_na_porta` | evento | 1,0% |
| `confessar_o_radio` | acao | 1,0% |
| `a_metade_da_historia` | evento | 1,0% |
| `largar_tudo` | evento | 1,0% |
| `deploy_de_sexta` | evento | 1,0% |
| `amor_gastador` | npc | 1,0% |
| `nao_acredita_mais` | npc | 1,0% |
| `trazer_para_perto` | evento | 1,0% |
| `o_processo_da_dona_lazara` | evento | 1,0% |
| `o_sorriso_de_volta` | evento | 1,0% |
| `giz_do_proprio_bolso` | evento | 1,0% |
| `filho_quer_carro` | evento | 1,0% |
| `demiurgo_barraca_perto` | evento | 1,0% |
| `viaduto_pela_metade` | evento | 1,0% |
| `holding_da_familia` | evento | 1,0% |
| `vizinho_barulhento` | evento | 1,0% |
| `moto_na_chuva` | evento | 1,0% |
| `cargo_no_gabinete` | evento | 1,0% |
| `la_fora_comprando` | evento | 1,0% |
| `juros_baixos_euforia` | evento | 1,0% |
| `o_dia_de_abrir_o_envelope` | evento | 1,0% |
| `ex_namora_amigo` | evento | 0,9% |
| `plano_de_negocios` | evento | 0,9% |
| `seguranca_particular` | evento | 0,9% |
| `cancelado` | evento | 0,9% |
| `o_conselho_te_chama` | evento | 0,9% |
| `demiurgo_quarto_perto` | evento | 0,9% |
| `o_exame_vem_a_tona` | evento | 0,9% |
| `a_cadeira_da_quinta` | evento | 0,9% |
| `cripto_fomo` | evento | 0,9% |
| `o_mais_rico_na_tv` | evento | 0,9% |
| `aposentadoria_ativa` | evento | 0,9% |
| `cliente_preso` | evento | 0,9% |
| `grade_na_janela` | evento | 0,9% |
| `convite_do_partido` | evento | 0,9% |
| `volta_terra` | evento | 0,9% |
| `cento_e_vinte_dias` | evento | 0,9% |
| `o_botao_de_parada` | evento | 0,9% |
| `seca_no_sertao` | evento | 0,9% |
| `proposta_pelo_negocio` | evento | 0,9% |
| `promessa_da_mae` | evento | 0,9% |
| `as_duas_conducoes` | evento | 0,9% |
| `dez_anos_de_empresa` | evento | 0,9% |
| `carta_branca` | evento | 0,9% |
| `convite_para_palestrar` | evento | 0,9% |
| `oportunidade_de_negocio` | evento | 0,9% |
| `a_ultima_chuva` | evento | 0,9% |
| `o_diploma_de_contas` | evento | 0,9% |
| `ponto_comercial` | evento | 0,9% |
| `regra_sob_medida` | evento | 0,9% |
| `tosse_cronica` | evento | 0,9% |
| `cursinho_comunitario` | evento | 0,9% |
| `visita_na_sua_cidade` | evento | 0,9% |
| `o_ultimo_da_turma` | evento | 0,9% |
| `rodada_grande` | evento | 0,9% |
| `bateu_o_carro` | evento | 0,9% |
| `safra_ou_geada` | evento | 0,9% |
| `pedem_sua_opiniao` | evento | 0,9% |
| `a_dose_na_letra_do_medico` | evento | 0,9% |
| `separacao` | evento | 0,9% |
| `juros_compostos` | evento | 0,9% |
| `investimento_rotina` | evento | 0,9% |
| `golpe_do_falso_neto` | evento | 0,9% |
| `embaixador_pede` | evento | 0,9% |
| `bet` | evento | 0,9% |
| `chefe_amigo` | evento | 0,9% |
| `sorte_grande_presidencia` | evento | 0,9% |
| `a_carteira_do_fundo` | evento | 0,9% |
| `a_foto_retocada` | evento | 0,9% |
| `o_quarto_dos_fundos` | evento | 0,9% |
| `operacao_no_gabinete` | evento | 0,9% |
| `irmaos_brigam` | evento | 0,9% |
| `romance_no_trabalho` | evento | 0,9% |
| `academia_de_janeiro` | evento | 0,9% |
| `time_a_venda` | evento | 0,9% |
| `solucao_inesperada` | evento | 0,9% |
| `o_mais_rico_quer_a_sua_empresa` | evento | 0,9% |
| `passear_pet` | acao | 0,9% |
| `grupo_na_capa` | evento | 0,9% |
| `dezoito_assinaturas` | evento | 0,8% |
| `colesterol_alto` | evento | 0,8% |
| `paparazzi_real` | evento | 0,8% |
| `chefe_injusto` | evento | 0,8% |
| `o_ponto_com_rampa` | evento | 0,8% |
| `rua_em_obra` | evento | 0,8% |
| `a_conta_ja_paga` | evento | 0,8% |
| `a_cadeira_vazia_na_calcada` | evento | 0,8% |
| `proposta_na_expansao` | evento | 0,8% |
| `pelada_de_quinta` | evento | 0,8% |
| `mais_uma_mudanca` | evento | 0,8% |
| `demiurgo_gravador_perto` | evento | 0,8% |
| `promocao` | evento | 0,8% |
| `data_da_partida` | evento | 0,8% |
| `quinze_de_quinze` | evento | 0,8% |
| `a_foto_da_fila` | evento | 0,8% |
| `a_primeira_cadeira_vazia` | evento | 0,8% |
| `o_cracha_guardado` | evento | 0,8% |
| `cidadania_italiana` | evento | 0,8% |
| `dolar_disparou` | evento | 0,8% |
| `fazenda_a_venda` | evento | 0,8% |
| `alugueis_dos_fundos` | evento | 0,8% |
| `queda` | evento | 0,8% |
| `testamento` | evento | 0,8% |
| `ex_nas_redes` | evento | 0,8% |
| `reclama_que_voce_sumiu` | npc | 0,8% |
| `a_cor_do_banco` | evento | 0,8% |
| `leilao_da_obra` | evento | 0,8% |
| `carro` | evento | 0,8% |
| `primeiro_investimento` | evento | 0,8% |
| `maratona` | evento | 0,8% |
| `reencontro_amigo` | evento | 0,8% |
| `o_lote_borrado` | evento | 0,8% |
| `choque_de_culturas` | evento | 0,8% |
| `a_empresa_sem_voce` | evento | 0,8% |
| `o_ministro_liga` | evento | 0,8% |
| `paparazzi` | evento | 0,8% |
| `golpe_pix` | evento | 0,8% |
| `ex_reencontro` | evento | 0,8% |
| `o_gato_no_telhado` | evento | 0,8% |
| `o_dinheiro_da_professora` | evento | 0,8% |
| `retiro_da_igreja` | evento | 0,8% |
| `vaquinha_do_vizinho` | evento | 0,8% |
| `queda_do_trono` | evento | 0,8% |
| `pressao_alta` | evento | 0,8% |
| `retorno_carta` | evento | 0,8% |
| `o_sapato_que_apertava` | evento | 0,8% |
| `estatua_derrubada` | evento | 0,8% |
| `preco_do_pao` | evento | 0,8% |
| `assalto_na_rua` | evento | 0,8% |
| `cupula_la_fora` | evento | 0,8% |
| `cheiro_da_fabrica` | evento | 0,8% |
| `imovel_valorizou` | evento | 0,8% |
| `baile_da_terceira_idade` | evento | 0,8% |
| `crise_internacional` | evento | 0,8% |
| `voltar_estudar` | evento | 0,8% |
| `amigo_devolve` | npc | 0,8% |
| `a_vaquinha_do_buraco` | evento | 0,8% |
| `o_cartaz_da_vacina` | evento | 0,8% |
| `o_grafico_que_o_diretor_queria` | evento | 0,8% |
| `quatro_postes_acesos` | evento | 0,8% |
| `noite_de_stand_up` | evento | 0,8% |
| `a_banca_de_bolos` | npc | 0,8% |
| `o_radio_da_cozinha` | evento | 0,8% |
| `a_caixa_de_formas` | evento | 0,8% |
| `a_remessa` | npc | 0,8% |
| `o_que_eu_ainda_nao_fiz` | evento | 0,8% |
| `pousada_na_praia` | evento | 0,8% |
| `a_medida_das_visitas` | evento | 0,8% |
| `ninguem_conhece` | evento | 0,8% |
| `assinatura_real` | evento | 0,8% |
| `mordomias_reais` | evento | 0,8% |
| `quarenta_e_nove` | evento | 0,7% |
| `o_ano_a_mais` | evento | 0,7% |
| `layoff_por_email` | evento | 0,7% |
| `casamento_de_fortuna` | npc | 0,7% |
| `ressaca_do_mar` | evento | 0,7% |
| `trator_aos_dez` | evento | 0,7% |
| `inquilino_sumiu` | evento | 0,7% |
| `o_partido_bate_na_porta` | evento | 0,7% |
| `os_amigos_de_antes` | evento | 0,7% |
| `doar_sangue` | evento | 0,7% |
| `multa_e_batida` | evento | 0,7% |
| `bolsa_la_fora` | evento | 0,7% |
| `idh_muito_alto` | evento | 0,7% |
| `os_papeis` | evento | 0,7% |
| `a_reuniao_que_ninguem_foi` | evento | 0,7% |
| `a_fama_que_chega_antes` | evento | 0,7% |
| `o_aprendiz_voltou` | evento | 0,7% |
| `vaga_na_capital` | evento | 0,7% |
| `este_e_o_ano` | evento | 0,7% |
| `reuniao_de_condominio` | evento | 0,7% |
| `blitz_toda_noite` | evento | 0,7% |
| `hidroginastica` | evento | 0,7% |
| `companhia_para_a_praca` | evento | 0,7% |
| `a_pasta_dos_filhos` | evento | 0,7% |
| `o_diploma_de_professor` | evento | 0,7% |
| `compra_por_impulso` | evento | 0,7% |
| `mae_quer_voltar_a_trabalhar` | evento | 0,7% |
| `crise_40` | evento | 0,7% |
| `vontade_ver_o_neto` | npc | 0,7% |
| `contas_do_milhao` | evento | 0,7% |
| `a_folha_rosa` | evento | 0,7% |
| `o_folheto_da_escola_tecnica` | evento | 0,7% |
| `divida_publica_assusta` | evento | 0,7% |
| `a_padaria_apagada` | evento | 0,7% |
| `a_tarde_que_sobrou` | evento | 0,7% |
| `a_torneira_da_ultima_casa` | evento | 0,7% |
| `confessar_o_exame` | acao | 0,7% |
| `o_seu_sotaque` | evento | 0,7% |
| `acoes_da_startup` | evento | 0,7% |
| `o_primeiro_bilhao` | evento | 0,7% |
| `pescaria_no_pantanal` | evento | 0,7% |
| `a_parcela_do_banco` | evento | 0,7% |
| `crise_la_fora` | evento | 0,7% |
| `o_caderno_de_fiado` | evento | 0,7% |
| `sem_lista_de_presenca` | evento | 0,7% |
| `a_dor_em_outra_lingua` | evento | 0,7% |
| `convite_para_candidatura` | evento | 0,7% |
| `celular_dos_pais` | npc | 0,7% |
| `general_ambicioso` | evento | 0,7% |
| `titulo_eleitor` | evento | 0,7% |
| `treinar_no_clube` | acao | 0,7% |
| `o_dia_igual_ao_outro` | evento | 0,7% |
| `mudar_de_teto_de_novo` | evento | 0,7% |
| `o_museu_do_que_era_novo` | evento | 0,7% |
| `bolsa_subiu_sem_voce` | evento | 0,7% |
| `doar_em_vida` | evento | 0,7% |
| `demiurgo_oficio_perto` | evento | 0,7% |
| `filho_distante` | npc | 0,7% |
| `o_convite_da_roda` | evento | 0,7% |
| `a_ceia_as_seis` | evento | 0,7% |
| `o_diploma_de_artes` | evento | 0,7% |
| `apresentacao_para_a_diretoria` | evento | 0,7% |
| `cara_de_comercial` | evento | 0,7% |
| `a_medida_das_arvores` | evento | 0,7% |
| `chefe_novo` | evento | 0,7% |
| `desemprego_em_alta` | evento | 0,7% |
| `colega_de_licenca` | evento | 0,7% |
| `contaram_do_radio` | evento | 0,7% |
| `festa_surpresa` | evento | 0,7% |
| `o_guarana_a_preco_de_joia` | evento | 0,7% |
| `a_despensa_cheia` | evento | 0,7% |
| `franquia` | evento | 0,7% |
| `festival_do_boi` | evento | 0,7% |
| `nao_para_quieto` | evento | 0,6% |
| `colega_rouba_ideia` | npc | 0,6% |
| `comprar_de_quem` | evento | 0,6% |
| `o_livro_de_chamada` | evento | 0,6% |
| `quem_sabe_abrir` | evento | 0,6% |
| `a_quinta_sem_cafe` | evento | 0,6% |
| `a_sala_das_cartas` | evento | 0,6% |
| `demiurgo_palavra_longe` | evento | 0,6% |
| `nega_ajuda` | npc | 0,6% |
| `amor_vai_embora` | npc | 0,6% |
| `o_turno_sem_ravi` | evento | 0,6% |
| `fundacao` | jogada | 0,6% |
| `a_seguranca_da_lista` | evento | 0,6% |
| `a_engenheira_saiu` | evento | 0,6% |
| `filho_briga_na_escola` | npc | 0,6% |
| `colega_cobre_voce` | npc | 0,6% |
| `herdeiro_gastao` | evento | 0,6% |
| `o_lado_errado_da_rua` | evento | 0,6% |
| `o_neto_do_telefone` | evento | 0,6% |
| `copa_do_mundo` | evento | 0,6% |
| `salario_em_dolar` | evento | 0,6% |
| `pobreza_na_porta` | evento | 0,6% |
| `renegociar_divida` | evento | 0,6% |
| `a_roupa_sem_a_foto` | evento | 0,6% |
| `quem_achou_o_tesouro` | evento | 0,6% |
| `envelhecer_em_que_lingua` | evento | 0,6% |
| `o_senhor_da_senha` | evento | 0,6% |
| `o_reencontro_da_turma` | evento | 0,6% |
| `bancar_presidente` | jogada | 0,6% |
| `cirurgia_de_catarata` | evento | 0,6% |
| `pane_no_voo` | evento | 0,6% |
| `inquilino_dos_sonhos` | evento | 0,6% |
| `saudade_de_la` | evento | 0,6% |
| `irmao_aposentou` | evento | 0,6% |
| `vontade_casa_propria` | npc | 0,6% |
| `apartamento_decorado` | evento | 0,6% |
| `quatro_consertos` | evento | 0,6% |
| `a_piada_que_voce_entendeu` | evento | 0,6% |
| `o_pe_de_cada_cor` | evento | 0,6% |
| `guerra_na_escola` | evento | 0,6% |
| `doenca_de_quem_ama` | evento | 0,6% |
| `a_vaga_na_sua_area` | evento | 0,6% |
| `as_ferias_no_brasil` | evento | 0,6% |
| `repartir_em_vida` | evento | 0,6% |
| `a_ultima_teimosia` | evento | 0,6% |
| `filho_quer_capital` | npc | 0,6% |
| `chaves_do_apartamento` | evento | 0,6% |
| `a_lista_da_revista` | evento | 0,6% |
| `segredo_de_familia` | npc | 0,6% |
| `greve_dos_onibus` | evento | 0,6% |
| `imposto_do_ano` | evento | 0,6% |
| `contrato_publicitario` | evento | 0,6% |
| `hobby_horta` | evento | 0,6% |
| `o_seu_sonho_nas_maos` | evento | 0,6% |
| `a_causa_da_empregada` | evento | 0,6% |
| `a_receita_de_sete_linhas` | evento | 0,6% |
| `crise_de_ansiedade` | evento | 0,6% |
| `bater_o_pe_com_o_chefe` | evento | 0,6% |
| `robos_na_fabrica` | evento | 0,6% |
| `bolao_do_trabalho` | evento | 0,6% |
| `geada_no_sul` | evento | 0,6% |
| `protesto_na_praca` | evento | 0,6% |
| `aluno_impossivel` | evento | 0,6% |
| `escandalo_do_lobby` | evento | 0,6% |
| `padrinho_casamento` | npc | 0,6% |
| `calote_no_noticiario` | evento | 0,6% |
| `o_telefone_de_madrugada` | npc | 0,6% |
| `o_tombo_e_a_casa` | evento | 0,6% |
| `racionamento` | evento | 0,6% |
| `a_primeira_frase` | evento | 0,6% |
| `a_ultima_pagina` | evento | 0,6% |
| `apartamento_de_presente` | evento | 0,6% |
| `emprego_negocios` | evento | 0,6% |
| `frete_sumiu` | evento | 0,6% |
| `lista_dos_mais_ricos` | evento | 0,6% |
| `assembleia_do_predio` | evento | 0,6% |
| `caramelo_envelhece` | npc | 0,5% |
| `amor_quadro_de_tarefas` | npc | 0,5% |
| `filho_nao_veio` | npc | 0,5% |
| `o_numero_que_faltou` | evento | 0,5% |
| `contaram_do_boletim` | evento | 0,5% |
| `o_numero_novo_na_conta` | evento | 0,5% |
| `pais_na_crise` | npc | 0,5% |
| `pai_namorando_de_novo` | npc | 0,5% |
| `acordo_abriu_mercado` | evento | 0,5% |
| `juros_altos_rendendo` | evento | 0,5% |
| `escola_integral` | evento | 0,5% |
| `demiurgo_barraca_longe` | evento | 0,5% |
| `viajar_com_o_amigo` | acao | 0,5% |
| `sair_de_casa_cedo` | evento | 0,5% |
| `a_cuia_que_nao_voltou` | evento | 0,5% |
| `a_trinca_da_viga` | evento | 0,5% |
| `jubilamento` | evento | 0,5% |
| `trabalhar_para_que` | evento | 0,5% |
| `festa_de_sao_joao` | evento | 0,5% |
| `amigo_sumiu_e_voltou` | npc | 0,5% |
| `demiurgo_quarto_longe` | evento | 0,5% |
| `luto_do_filho` | evento | 0,5% |
| `a_data_na_porta` | evento | 0,5% |
| `como_eu_quero_o_fim` | evento | 0,5% |
| `a_caminhada_ate_a_vaga` | evento | 0,5% |
| `faculdade_depois_dos_60` | npc | 0,5% |
| `a_impressora_ligada` | evento | 0,5% |
| `pib_recorde` | evento | 0,5% |
| `quem_aprendeu_ensina` | evento | 0,5% |
| `a_bateria_disputada` | evento | 0,5% |
| `os_brasileiros_de_la` | evento | 0,5% |
| `o_casaco_no_armario` | evento | 0,5% |
| `o_resultado_que_nao_se_repete` | evento | 0,5% |
| `o_caminhao_pintado` | evento | 0,5% |
| `obra_parada` | evento | 0,5% |
| `juros_altos` | evento | 0,5% |
| `pede_ajuda` | npc | 0,5% |
| `fim_do_amor` | npc | 0,5% |
| `irmao_mora_longe` | evento | 0,5% |
| `a_vaga_que_ja_foi` | evento | 0,5% |
| `briga_por_heranca` | evento | 0,5% |
| `nem_daqui_nem_de_la` | evento | 0,5% |
| `a_chave_do_carro` | evento | 0,5% |
| `amigo_ficou_rico` | npc | 0,5% |
| `netos_nas_ferias` | evento | 0,5% |
| `desigualdade_no_jornal` | evento | 0,5% |
| `colega_happy_hour` | npc | 0,5% |
| `reencontro_amigo_brigado` | evento | 0,5% |
| `a_casa_com_um_salario` | npc | 0,5% |
| `imovel_na_baixa` | evento | 0,5% |
| `sequestro_frustrado` | evento | 0,5% |
| `conselho_dos_generais` | evento | 0,5% |
| `guerra_de_precos` | evento | 0,5% |
| `a_sola_que_abriu` | evento | 0,5% |
| `casamento_na_igreja` | npc | 0,5% |
| `o_diploma_de_tecnologia` | evento | 0,5% |
| `mensalidade_da_escola` | npc | 0,5% |
| `o_logo_no_aeroporto` | evento | 0,5% |
| `amor_quer_mudar_de_carreira` | npc | 0,5% |
| `o_preco_remarcado` | evento | 0,5% |
| `demiurgo_gravador_longe` | evento | 0,5% |
| `a_carta_do_hemocentro` | evento | 0,5% |
| `aposentadoria_nao_da` | npc | 0,5% |
| `acampamento_na_porta` | evento | 0,5% |
| `a_caixa_dos_nao` | evento | 0,5% |
| `namorar_depois_dos_60` | evento | 0,5% |
| `guerra_comercial` | evento | 0,5% |
| `burnout` | evento | 0,5% |
| `pais_envelhecem` | npc | 0,5% |
| `passou_mal_de_novo` | npc | 0,5% |
| `amor_sempre_trabalhando` | npc | 0,5% |
| `amor_saude_fragil` | npc | 0,5% |
| `a_esquina_de_novo` | evento | 0,5% |
| `a_auditoria` | evento | 0,5% |
| `voce_e_de_onde` | evento | 0,5% |
| `o_prato_no_lixo` | evento | 0,5% |
| `demiurgo_visita_longe` | evento | 0,5% |
| `casa_propria` | evento | 0,5% |
| `quartel_sem_verba` | evento | 0,5% |
| `oito_segundos` | evento | 0,5% |
| `o_caderno_lido` | evento | 0,5% |
| `a_empresa_de_mentira` | evento | 0,5% |
| `convite_para_o_palco_grande` | evento | 0,5% |
| `carona_de_madrugada` | npc | 0,5% |
| `naturalizacao` | evento | 0,5% |
| `irmao_doente` | evento | 0,4% |
| `contaram_da_festa` | evento | 0,4% |
| `o_amor_quer_voltar` | npc | 0,4% |
| `o_vizinho_que_so_acenava` | evento | 0,4% |
| `o_sorriso_do_casamento` | evento | 0,4% |
| `bonus_do_banco` | evento | 0,4% |
| `a_avenida_com_o_seu_nome` | evento | 0,4% |
| `ex_saudade_de_quem_foi` | evento | 0,4% |
| `o_juramento` | evento | 0,4% |
| `o_artigo_da_orientanda` | evento | 0,4% |
| `o_leito_do_corredor` | evento | 0,4% |
| `black_friday` | evento | 0,4% |
| `feirao_limpa_nome` | evento | 0,4% |
| `aposentado_quer_ajudar_na_empresa` | npc | 0,4% |
| `eleicao_de_fachada` | evento | 0,4% |
| `a_vaga_que_volta` | evento | 0,4% |
| `tentar_a_vida_na_europa` | evento | 0,4% |
| `ex_aluno` | evento | 0,4% |
| `fim_carreira` | evento | 0,4% |
| `o_convite_de_la` | evento | 0,4% |
| `a_bateria_do_hospital` | evento | 0,4% |
| `fiador` | npc | 0,4% |
| `casamento_real` | evento | 0,4% |
| `acusado_de_nepotismo` | evento | 0,4% |
| `importado_ficou_caro` | evento | 0,4% |
| `a_tregua_do_rival` | npc | 0,4% |
| `nome_sujo` | evento | 0,4% |
| `luto_do_bicho` | npc | 0,4% |
| `o_preco_do_imperio` | evento | 0,4% |
| `uma_assinatura_curta` | evento | 0,4% |
| `depois_da_assembleia` | evento | 0,4% |
| `confessar_o_boletim` | acao | 0,4% |
| `heranca_do_tio` | evento | 0,4% |
| `vida_depois_da_condenacao` | evento | 0,4% |
| `aprovado_concurso_estudo` | evento | 0,4% |
| `a_caixa_que_nunca_abre` | evento | 0,4% |
| `a_propina_da_escola` | evento | 0,4% |
| `a_chefe_do_estagio_ligou` | evento | 0,4% |
| `cidadania_do_bisavo` | evento | 0,4% |
| `startup_dos_ex_funcionarios` | evento | 0,4% |
| `demiurgo_quarto_doente` | evento | 0,4% |
| `demiurgo_chaves_doente` | evento | 0,4% |
| `amigo_pede_de_novo` | npc | 0,4% |
| `a_fila_que_andou` | evento | 0,4% |
| `teste_por_indicacao` | evento | 0,4% |
| `o_rival_levou_seu_gerente` | npc | 0,4% |
| `demiurgo_gravador_doente` | evento | 0,4% |
| `o_irmao_viu` | npc | 0,4% |
| `quem_cuida_do_par` | evento | 0,4% |
| `obra_grande_no_norte` | evento | 0,4% |
| `o_mural_do_boton` | evento | 0,4% |
| `fa_obcecado` | evento | 0,4% |
| `parcela_da_tv` | npc | 0,4% |
| `reconciliacao` | npc | 0,4% |
| `pais_aposentados` | npc | 0,4% |
| `ex_internado` | evento | 0,4% |
| `a_moradora_e_o_robo` | evento | 0,4% |
| `noite_as_quatro_da_tarde` | evento | 0,4% |
| `a_ligacao_de_quarenta_minutos` | evento | 0,4% |
| `duas_empresas_numa_so` | evento | 0,4% |
| `noite_da_apuracao` | evento | 0,4% |
| `oferta_pela_subsidiaria` | evento | 0,4% |
| `ramo_em_crise` | evento | 0,4% |
| `demiurgo_visita_doente` | evento | 0,4% |
| `briga_de_casal` | npc | 0,4% |
| `amor_paga_a_conta` | npc | 0,4% |
| `so_aparece_por_dinheiro` | npc | 0,4% |
| `a_maquina_parou` | evento | 0,4% |
| `contaram_do_caso` | evento | 0,4% |
| `o_filho_traduz` | npc | 0,4% |
| `a_baba_foi_embora` | evento | 0,4% |
| `amor_planilha` | npc | 0,4% |
| `jantar_esfriou` | npc | 0,4% |
| `rua_contra_a_taxa_da_coroa` | evento | 0,4% |
| `o_diploma_de_saude` | evento | 0,4% |
| `contar_do_namoro` | evento | 0,4% |
| `filho_passou_longe` | npc | 0,3% |
| `a_correia` | evento | 0,3% |
| `negocio_em_crise` | evento | 0,3% |
| `o_que_voce_colou` | evento | 0,3% |
| `a_pergunta_que_ninguem_repetiu` | evento | 0,3% |
| `transito_de_sp` | evento | 0,3% |
| `carregar_a_geladeira` | evento | 0,3% |
| `clientes_em_panico` | evento | 0,3% |
| `ferias_com_a_familia_do_amor` | npc | 0,3% |
| `familia_descobre_o_testamento` | evento | 0,3% |
| `filho_primeiro_salario` | npc | 0,3% |
| `sabado_com_os_sobrinhos` | evento | 0,3% |
| `estudar_com_crianca_no_colo` | evento | 0,3% |
| `a_emenda` | evento | 0,3% |
| `o_pacote_pequeno` | evento | 0,3% |
| `safra_recorde` | evento | 0,3% |
| `obra_do_predio` | evento | 0,3% |
| `festa_surpresa_para` | npc | 0,3% |
| `filho_apresenta_namoro` | npc | 0,3% |
| `o_processo_da_marca` | npc | 0,3% |
| `a_janela_das_onze` | evento | 0,3% |
| `estagio_do_pai` | evento | 0,3% |
| `a_casa_que_ficou` | evento | 0,3% |
| `a_meia_furada` | evento | 0,3% |
| `os_partidos_na_sua_sala` | evento | 0,3% |
| `fronteira_fechada` | evento | 0,3% |
| `o_dono_quebrado_pede_emprego` | npc | 0,3% |
| `demiurgo_papel_casa` | evento | 0,3% |
| `demiurgo_chaves_casa` | evento | 0,3% |
| `demiurgo_visita_sem_trabalho` | evento | 0,3% |
| `vicio_aposta` | evento | 0,3% |
| `filho_pede_ajuda` | npc | 0,3% |
| `a_conta_da_coroa` | evento | 0,3% |
| `desfile_das_campeas` | evento | 0,3% |
| `o_rival_na_festa` | npc | 0,3% |
| `demiurgo_barraca_casa` | evento | 0,3% |
| `demiurgo_visita_plano` | evento | 0,3% |
| `irmao_desempregado` | npc | 0,3% |
| `o_caso_vem_a_tona` | evento | 0,3% |
| `a_fila_dos_brinquedos` | evento | 0,3% |
| `a_caixa_de_sapato` | evento | 0,3% |
| `quebra_de_safra` | evento | 0,3% |
| `cripto_disparou` | evento | 0,3% |
| `joelho_da_pelada` | evento | 0,3% |
| `inflacao_no_mercado` | evento | 0,3% |
| `demiurgo_oficio_sem_trabalho` | evento | 0,3% |
| `ferias_coletivas` | evento | 0,3% |
| `cripto_derreteu` | evento | 0,3% |
| `cozinha_da_fundacao` | evento | 0,3% |
| `herdeiros_de_olho` | evento | 0,3% |
| `amigo_lembra_zoeira` | npc | 0,3% |
| `filho_adolescente_porta` | npc | 0,3% |
| `cobranca_do_filho` | npc | 0,3% |
| `a_primeira_escuta` | evento | 0,3% |
| `o_laboratorio_apaga_a_luz` | evento | 0,3% |
| `a_primeira_conta_zerada` | evento | 0,3% |
| `o_ministro_que_nao_foi` | evento | 0,3% |
| `bico_na_expansao` | evento | 0,3% |
| `agro_na_cidade` | evento | 0,3% |
| `favor_do_presidente` | evento | 0,3% |
| `filho_quer_trabalhar_na_empresa` | npc | 0,3% |
| `protesto_na_avenida` | evento | 0,3% |
| `demiurgo_palavra_casa` | evento | 0,3% |
| `cobra_voce` | npc | 0,3% |
| `esperou_por_voce` | npc | 0,3% |
| `a_primeira_turma` | evento | 0,3% |
| `cripto_de_novo` | acao | 0,3% |
| `os_doze_da_lista` | evento | 0,3% |
| `o_cartel_vazou` | evento | 0,3% |
| `demiurgo_palavra_plano` | evento | 0,3% |
| `ex_casou` | npc | 0,3% |
| `a_caixa_na_prateleira` | evento | 0,3% |
| `heranca` | evento | 0,3% |
| `o_frasco_sem_rotulo` | evento | 0,3% |
| `o_que_ravi_aprendeu` | evento | 0,3% |
| `a_data_na_ata` | evento | 0,3% |
| `filho_quer_curso_caro` | npc | 0,3% |
| `helicoptero_no_teto` | evento | 0,3% |
| `meia_hora_sem_ninguem` | evento | 0,3% |
| `seis_minutos_antes` | evento | 0,3% |
| `chantagem_do_caso` | npc | 0,3% |
| `a_vaga_e_o_endereco` | evento | 0,3% |
| `bolsa_derreteu` | evento | 0,3% |
| `ficar_no_poder` | jogada | 0,3% |
| `cartao_credito` | evento | 0,2% |
| `amor_viaja_demais` | npc | 0,2% |
| `cobranca_do_casamento` | npc | 0,2% |
| `o_sapato_de_volta` | evento | 0,2% |
| `o_dia_do_sonho_imperio` | evento | 0,2% |
| `o_cachorro_do_morador_de_rua` | evento | 0,2% |
| `o_primo_que_reapareceu` | evento | 0,2% |
| `despejo` | evento | 0,2% |
| `padrao_de_vida` | evento | 0,2% |
| `exportacao_bate_recorde` | evento | 0,2% |
| `oposicao_na_tv` | evento | 0,2% |
| `mei_negocio` | evento | 0,2% |
| `viralizou` | evento | 0,2% |
| `tentar_outra_cidade` | evento | 0,2% |
| `uma_vida_menor` | evento | 0,2% |
| `a_janela_fechou` | evento | 0,2% |
| `a_mesa_com_outro_nome` | evento | 0,2% |
| `o_credito_sumiu` | evento | 0,2% |
| `demiurgo_palavra_sem_trabalho` | evento | 0,2% |
| `entregador_chuva` | evento | 0,2% |
| `chefe_elogia` | npc | 0,2% |
| `o_chiado_no_telescopio` | evento | 0,2% |
| `a_visita_de_caio` | evento | 0,2% |
| `quem_cuida_de_quem_cuida` | evento | 0,2% |
| `a_aposta_escondida` | evento | 0,2% |
| `contaram_do_exame` | evento | 0,2% |
| `a_promessa_cobrada` | evento | 0,2% |
| `a_lista_a_lapis` | evento | 0,2% |
| `compativel_para_medula` | evento | 0,2% |
| `faltou_gente` | evento | 0,2% |
| `ameaca_de_sancao` | evento | 0,2% |
| `demiurgo_chaves_sem_trabalho` | evento | 0,2% |
| `levar_a_terra_natal` | acao | 0,2% |
| `planilha_das_dividas` | evento | 0,2% |
| `a_convocacao` | evento | 0,2% |
| `fabrica_de_municao` | evento | 0,2% |
| `o_guiche_fechado` | evento | 0,2% |
| `a_carta_para_depois` | evento | 0,2% |
| `proposta_sao_paulo` | evento | 0,2% |
| `pedreiro_vale_ouro` | evento | 0,2% |
| `arrojado_na_queda` | evento | 0,2% |
| `primeiro_balanco_na_bolsa` | evento | 0,2% |
| `a_cidade_sem_onibus` | evento | 0,2% |
| `ninguem_diz_nao` | evento | 0,2% |
| `receita_recorde` | evento | 0,2% |
| `conta_na_suica` | evento | 0,2% |
| `dolar_virou_salario` | evento | 0,2% |
| `edital_da_ciencia` | evento | 0,2% |
| `fila_do_emprego` | evento | 0,2% |
| `a_empresa_anda_sozinha` | evento | 0,2% |
| `shopping_lotado` | evento | 0,2% |
| `demiurgo_oficio_plano` | evento | 0,2% |
| `aluguel_caro` | evento | 0,2% |
| `a_casa_do_casal_que_briga` | evento | 0,2% |
| `o_barco_da_contabilidade` | evento | 0,2% |
| `demiurgo_quarto_sem_trabalho` | evento | 0,2% |
| `demiurgo_papel_plano` | evento | 0,2% |
| `o_plano_deixa_parar` | evento | 0,2% |
| `ex_liga_de_madrugada` | npc | 0,2% |
| `rival_bilionario` | evento | 0,2% |
| `as_arvores_de_novo` | evento | 0,2% |
| `a_lingua_de_novo` | evento | 0,2% |
| `aluguel_com_nome_sujo` | evento | 0,2% |
| `o_rival_quer_comprar` | npc | 0,2% |
| `demiurgo_barraca_plano` | evento | 0,2% |
| `filho_foi_embora` | npc | 0,2% |
| `filho_planilha_da_velhice` | npc | 0,2% |
| `devedor_some` | npc | 0,2% |
| `excursao_ao_mar` | acao | 0,2% |
| `a_conta_da_van` | evento | 0,2% |
| `um_envelope_sem_nome` | evento | 0,2% |
| `a_corrida_para_a_maternidade` | evento | 0,2% |
| `a_mala_no_corredor` | evento | 0,2% |
| `a_ajuda_que_nao_foi` | evento | 0,2% |
| `filial_fechando` | evento | 0,2% |
| `presidente_pediu_as_contas` | evento | 0,2% |
| `tribunal_internacional` | evento | 0,2% |
| `governo_que_voce_elegeu_frente_popular` | evento | 0,2% |
| `demiurgo_papel_sem_trabalho` | evento | 0,2% |
| `chantagem_do_esquema` | npc | 0,2% |
| `lembranca_primeiro_amor` | evento | 0,2% |
| `mutirao_da_laje` | evento | 0,2% |
| `o_ultimo_onibus_da_noite` | evento | 0,2% |
| `turno_extra_na_fabrica` | evento | 0,2% |
| `a_escola_de_novo` | evento | 0,2% |
| `fusao_de_iguais` | evento | 0,2% |
| `cobranca_no_telefone` | evento | 0,2% |
| `ministro_pede_ajuste` | evento | 0,2% |
| `demiurgo_barraca_sem_trabalho` | evento | 0,2% |
| `ajudar_com_a_casa` | acao | 0,1% |
| `antes_do_sinal` | evento | 0,1% |
| `a_demissao_vem_a_tona` | evento | 0,1% |
| `blindar_contas` | acao | 0,1% |
| `cofrinho_cheio` | evento | 0,1% |
| `retorno_conta` | evento | 0,1% |
| `o_onibus_que_parou_de_sair` | evento | 0,1% |
| `vendas_recorde` | evento | 0,1% |
| `as_visitas_de_novo` | evento | 0,1% |
| `chefe_magoado_cobra` | npc | 0,1% |
| `filho_convocado` | evento | 0,1% |
| `os_dois_carimbos` | evento | 0,1% |
| `confessar_o_caso` | acao | 0,1% |
| `a_janela_da_sala` | evento | 0,1% |
| `o_trabalho_em_dupla` | evento | 0,1% |
| `o_mestrado` | evento | 0,1% |
| `taxar_grandes_fortunas` | evento | 0,1% |
| `a_sirene_de_novo` | evento | 0,1% |
| `a_carta_de_quem_ficou_pequeno` | evento | 0,1% |
| `a_assinatura_na_receita` | evento | 0,1% |
| `confessar_a_divida` | acao | 0,1% |
| `assumir_negocio` | evento | 0,1% |
| `o_silencio_de_quinta` | evento | 0,1% |
| `a_mesa_vazia_de_dona_neide` | evento | 0,1% |
| `greve_do_servidor` | evento | 0,1% |
| `segundo_carro` | evento | 0,1% |
| `as_casas_de_novo` | evento | 0,1% |
| `reforma_sem_fim` | evento | 0,1% |
| `jubileu` | evento | 0,1% |
| `posto_que_funciona` | evento | 0,1% |
| `violencia_vira_manchete` | evento | 0,1% |
| `greve_geral` | evento | 0,1% |
| `demiurgo_chaves_viagem` | evento | 0,1% |
| `demiurgo_gravador_viagem` | evento | 0,1% |
| `o_caderno_molhado` | evento | 0,1% |
| `a_divida_vem_a_tona` | evento | 0,1% |
| `a_prova_da_noite` | evento | 0,1% |
| `o_diploma_de_leis_e_contas` | evento | 0,1% |
| `a_primeira_jabuticaba` | evento | 0,1% |
| `trazer_a_copa` | jogada | 0,1% |
| `emprestimo_de_volta` | evento | 0,1% |
| `conselho_quer_ceo` | evento | 0,1% |
| `governo_que_voce_elegeu_corrente_verde` | evento | 0,1% |
| `juros_altos_na_fatura` | evento | 0,1% |
| `levar_ao_mar` | acao | 0,1% |
| `a_vaga_no_banco` | evento | 0,1% |
| `negocio_da_familia_quebra` | evento | 0,1% |
| `os_onibus_de_novo` | evento | 0,1% |
| `bonanca_no_governo` | evento | 0,1% |
| `oferece_ajuda` | npc | 0,1% |
| `voltar_com_o_ex` | npc | 0,1% |
| `homenagem_no_trabalho` | evento | 0,1% |
| `o_arquivo_da_chuva` | evento | 0,1% |
| `a_placa_ou_a_bolsa` | evento | 0,1% |
| `a_manchete_do_onibus` | evento | 0,1% |
| `a_sentenca_do_vizinho` | evento | 0,1% |
| `o_veneno_do_vizinho` | evento | 0,1% |
| `a_balanca_emprestada` | evento | 0,1% |
| `vaga_na_empresa_dele` | npc | 0,1% |
| `a_agua_de_novo` | evento | 0,1% |
| `o_sindicato_dos_dez_mil` | evento | 0,1% |
| `anos_depois_do_poder` | evento | 0,1% |
| `amor_desconfia` | npc | 0,1% |
| `a_cobranca_da_escola` | evento | 0,1% |
| `dois_nomes_no_pedido` | evento | 0,1% |
| `dezessete_minutos` | evento | 0,1% |
| `a_palavra_do_tratado` | evento | 0,1% |
| `vaga_no_agro` | evento | 0,1% |
| `tarifa_do_app` | evento | 0,1% |
| `a_prova_do_quadro_de_luz` | evento | 0,1% |
| `construtora_quebrou` | evento | 0,1% |
| `ex_aluna_da_fundacao` | evento | 0,1% |
| `greve_do_piso` | evento | 0,1% |
| `sancao_parou_o_porto` | evento | 0,1% |
| `auxilio_na_conta` | evento | 0,1% |
| `jornal_e_o_aliado` | evento | 0,1% |
| `demiurgo_barraca_viagem` | evento | 0,1% |
| `festa_de_80` | acao | 0,1% |
| `contaram_da_divida` | evento | 0,1% |
| `a_rua_que_voce_acendeu` | evento | 0,1% |
| `sucessao_na_empresa` | evento | 0,1% |
| `festa_no_iate` | evento | 0,1% |
| `importado_invadiu` | evento | 0,1% |
| `a_opa_da_rival` | evento | 0,1% |
| `demiurgo_oficio_viagem` | evento | 0,1% |
| `um_bicho_para_o_filho` | acao | 0,1% |
| `a_conversa_que_faltava` | npc | 0,1% |
| `so_por_hoje` | evento | 0,1% |
| `quem_cria_voce_agora` | evento | 0,1% |
| `o_seu_outro_passaporte` | npc | 0,1% |
| `a_oferta_que_esfriou` | evento | 0,1% |
| `cura_de_doenca` | jogada | 0,1% |
| `os_dois_lados` | evento | 0,1% |
| `cpi_da_campanha` | evento | 0,1% |
| `caso_do_poderoso` | evento | 0,1% |
| `a_ultima_vaga` | evento | 0,1% |
| `o_veterano` | evento | 0,1% |
| `um_minuto_em_branco` | evento | 0,1% |
| `contrato_por_hora` | evento | 0,1% |
| `onde_enterrar` | npc | 0,1% |
| `a_antiga_metade` | evento | 0,1% |
| `a_folha_que_correu` | evento | 0,1% |
| `o_voto_que_faltou` | evento | 0,1% |
| `a_primeira_veia` | evento | 0,1% |
| `resultado_da_pesquisa` | evento | 0,1% |
| `conglomerado_com_desconto` | evento | 0,1% |
| `quem_manda_se_voce_faltar` | evento | 0,1% |
| `quanto_e_isso` | evento | 0,1% |
| `governo_que_voce_elegeu_bloco_liberal` | evento | 0,1% |
| `governo_que_voce_elegeu_coalizao_dos_costumes` | evento | 0,1% |
| `onde_os_minutos_se_perdiam` | evento | 0,1% |
| `contaram_da_demissao` | evento | 0,1% |
| `desabafar_o_caso` | acao | 0,1% |
| `a_casa_que_te_recebeu` | evento | 0,1% |
| `o_buraco_de_estimacao` | evento | 0,1% |
| `a_janela_acesa_la_em_cima` | evento | 0,1% |
| `o_prato_da_banca` | evento | 0,1% |
| `a_mao_na_escada` | evento | 0,1% |
| `o_cheiro_no_corredor` | evento | 0,1% |
| `padrao_aperta` | evento | 0,1% |
| `floresta_invadida` | evento | 0,1% |
| `acionistas_furiosos` | evento | 0,1% |
| `ilha_particular` | evento | 0,1% |
| `jatinho_para_onde` | evento | 0,1% |
| `depois_do_calote` | evento | 0,0% |
| `alguem_especial` | evento | 0,0% |
| `a_testemunha_de_oito_anos` | evento | 0,0% |
| `programa_espacial` | jogada | 0,0% |
| `lancamento` | evento | 0,0% |
| `desvio_na_fundacao` | evento | 0,0% |
| `documentario` | evento | 0,0% |
| `abrir_capital` | evento | 0,0% |
| `dalva_disse_nao` | evento | 0,0% |
| `cobrir_a_tatuagem` | evento | 0,0% |
| `a_opa_do_fundo` | evento | 0,0% |
| `o_bicho_herdeiro` | evento | 0,0% |
| `segunda_chance` | npc | 0,0% |
| `carro_de_presente` | evento | 0,0% |
| `a_porta_que_abriu_sem_voce` | evento | 0,0% |
| `estudar_no_tecnico` | acao | 0,0% |
| `hospital_da_fundacao` | evento | 0,0% |
| `nova_tentativa_da_pesquisa` | evento | 0,0% |
| `asteroide_com_seu_nome` | evento | 0,0% |
| `receita_no_seu_pe` | evento | 0,0% |
| `o_grupo_no_pib` | evento | 0,0% |
| `quando_voce_vende` | evento | 0,0% |
| `vida_depois_da_coroa` | evento | 0,0% |
| `restaurar_a_monarquia` | jogada | 0,0% |
| `show_no_bar` | evento | 0,0% |
| `fundar_uma_cidade` | jogada | 0,0% |
| `a_copa_chegou` | evento | 0,0% |
| `o_hospital_que_fecha_as_seis` | evento | 0,0% |
| `o_extrato_na_mesa` | npc | 0,0% |
| `cobrar_divida` | acao | 0,0% |
| `zona_franca` | evento | 0,0% |
| `programa_de_moradia` | evento | 0,0% |
| `comprar_a_estatal` | jogada | 0,0% |
| `inauguracao_da_cidade` | evento | 0,0% |
| `fundacao_premio` | evento | 0,0% |
| `capa_de_revista` | evento | 0,0% |
| `subsidiaria_esquecida` | evento | 0,0% |
| `o_ministro_na_sala` | evento | 0,0% |
| `a_ilha_cresceu` | evento | 0,0% |
| `barco_de_mudanca` | evento | 0,0% |
| `o_bocejo_no_fim` | evento | 0,0% |
| `confessar_a_demissao` | acao | 0,0% |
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
| `peso_do_sobrenome` | evento | 0,0% |
| `pai_rico_filho_nobre_neto_pobre` | evento | 0,0% |
| `carta_na_gaveta` | evento | 0,0% |
| `salvar_o_pais` | jogada | 0,0% |
| `fundar_um_pais` | jogada | 0,0% |
| `colonia_em_marte` | jogada | 0,0% |
| `rumo_a_lua` | evento | 0,0% |
| `os_bancos_pagam` | evento | 0,0% |
| `chegada_em_marte` | evento | 0,0% |
| `elefante_branco` | evento | 0,0% |
| `patente_da_cura` | evento | 0,0% |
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

- **Ganhas na simulação (de quem joga):** 296 · **mudaram algo em pelo menos uma vida:** 284
- **Qualidades que nunca dispararam nada:** `aposentadoria_ativa`, `bolsa_integral`, `comecou_um_costume`, `faculdade_da_familia`, `garantia_no_conserto`, `guarda_do_pai`, `joelho_ruim`, `meio_irmao`, `mora_na_praia`, `mudou_de_cidade`, `operou_catarata`, `papeis_em_dia`, `reconhecido_la`

## Distribuições

**Idade de morte** — média 69,8 · p10 53 · p25 61 · mediana 70 · p75 80 · p90 86

```
até 19                                        0,2%
20–29                                         0,4%
30–39          █                              0,8%
40–49          █████                          4,5%
50–59          ██████████████████             15,6%
60–69          ██████████████████████████████ 26,4%
70–79          ██████████████████████████████ 26,3%
80–89          ████████████████████████       21,1%
90–99          █████                          4,3%
100+                                          0,4%
```

**Patrimônio ao morrer** (reais de hoje) — p10 R$ 729 mil · p25 R$ 2,4 milhões · mediana R$ 8,1 milhões · p75 R$ 27 milhões · p90 R$ 90 milhões

```
negativo                                      0,3%
até 10 mil                                    0,3%
10–50 mil                                     0,3%
50–200 mil     █                              1,4%
200 mil–1 mi   ██████                         11,3%
1–5 mi         ████████████                   25,1%
5 mi+          ██████████████████████████████ 61,3%
```

**Felicidade média ao longo da vida** — p10 65 · mediana 79 · p90 88

```
até 29                                        0,0%
30–39                                         0,0%
40–49                                         0,2%
50–59          ██                             3,5%
60–69          ███████████                    16,1%
70–79          █████████████████████████      36,1%
80+            ██████████████████████████████ 44,1%
```

## Estratégias

Uma estratégia fixa que vence todas as outras nos três critérios (idade, patrimônio e felicidade) significa que o jogo tem resposta certa.

| Estratégia | Idade média de morte | Patrimônio mediano | Felicidade média | Storylets por vida | Ações por vida | Com causa | Vidas com 3 viradas | Saturação V5 |
|---|---|---|---|---|---|---|---|---|
| primeira | 66,7 | R$ 4,7 milhões | 72,3 | 65,4 | 163,6 | 86,6 | 100% | 60% |
| cautelosa | 79,4 🏆 | R$ 28 milhões 🏆 | 80,4 | 79,2 | 154,6 | 162,5 | 100% | 53% |
| arriscada | 57,0 | R$ 6,6 milhões | 83,4 🏆 | 56,1 | 138,7 | 121,3 | 100% | 52% |
| aleatoria | 76,0 | R$ 4,5 milhões | 73,8 | 74,7 | 137,7 | 121,3 | 100% | 51% |

Nenhuma estratégia fixa vence nos três critérios.

### Causas de morte mais comuns

- 11,9% — de um AVC, numa terça-feira sem graça
- 11,9% — num hospital particular com piano no saguão, que também não teve o que fazer
- 10,1% — de câncer, depois de uma luta longa e cheia de piadas ruins
- 7,7% — de pneumonia, depois de teimar que era só uma gripe
- 7,0% — numa cirurgia simples que não foi tão simples
- 5,4% — de complicações de uma queda no banheiro
- 4,3% — de velhice, dormindo, num domingo depois do almoço
- 4,2% — em paz, no meio de uma soneca que era para ser rápida

## Como medimos

- **Saturação Vk:** das instâncias de storylet distintas apresentadas na k-ésima vida de um jogador (eventos do diretor e iniciativas de personagens; ações do jogador, linhas curtas e narrativas de regra não contam), a fração que já tinha aparecido em alguma vida anterior do mesmo jogador. Instância = storylet + papel envolvido; alternâncias de texto não contam.
- **Assinatura da vida:** origem (classe e tipo de família), classe final (6 faixas de patrimônio), carreira, estado civil, marca principal (a que mais causou eventos depois) e categoria da causa da morte. Contamos as distintas em blocos intercalados de 1.000 vidas; entre parênteses, a mesma conta sem a origem.
- **Mobilidade:** quintis da riqueza da família ao nascer × quintis do patrimônio ao morrer. Nem determinista (tudo na diagonal) nem aleatória (correlação perto de zero).
- **Mudança de estado:** atributo de quem joga que andou 0,5 ponto ou mais, patrimônio R$ 500 ou mais, renda R$ 600 por ano ou mais, qualidade ganha ou perdida, contada por entrada do livro-razão. É do jogador quando a entrada é uma escolha ou uma ação dele.
- **CPU por vida:** o tempo de uma vida (nascer, os robôs decidindo e o motor), medido numa amostra de 240 vidas rodada sozinha depois das outras. As outras rodam em 4 trabalhadores, um por núcleo, e cada vida demora mais quando elas dividem a máquina. O relatório sai igual com qualquer número de trabalhadores, menos o tempo.
- **Toques:** nascer + um por verbo da ficha (dos 18 aos 40, até dois por ano) ou pelo +1 ano + um por escolha + três por operação na folha Dinheiro (abrir, escolher, confirmar).

# Métricas do túnel de vento

Gerado por `npm run tunel`. Não edite à mão: rode o túnel e faça commit do resultado.

**10.000 vidas** (4 estratégias × 125 jogadores × 20 vidas seguidas, com memória entre vidas) · semente 20261006 · conteúdo: 724 eventos, 145 de personagens, 121 ações, 2115 escolhas, 239 linhas, 202 cadeias de 3+ anos.

## Metas permanentes

| Meta | Situação | Detalhe |
|---|---|---|
| Zero storylets mortos | ✅ | 0 mortos |
| O estado é íntegro depois de cada ano: números finitos e nos limites, o dinheiro do mundo somando zero, as dívidas nos contratos, o tempo e a família coerentes, a clientela dentro do mercado (missão AAA) | ✅ | 0 problemas em 779541 anos (as vidas sorteadas e as de origem escolhida), mais as gerações das dinastias |
| Todo real tem contraparte: as contas fecham em toda entrada (fatia 1.1) | ✅ | 0 problemas em 4257743 entradas |
| Toda dívida tem credor: o que se deve é o que o banco tem a receber, em toda entrada (fatia 1.2) | ✅ | 0 problemas em 4908472 entradas (as vidas sorteadas, as de origem escolhida e as gerações das dinastias) |
| Nenhum filho apaga outro: os filhos que a vida teve estão todos no estado (fatia 1.4a) | ✅ | 0 em 11056 vidas |
| Nenhum storylet não-repetível repetido na mesma vida | ✅ | 0 repetições |
| Nenhuma estratégia fixa domina | ✅ | nenhuma domina |

## O dinheiro de uma vida, por contraparte (fatia 1.1)

De quem veio e para quem foi o dinheiro de quem joga na vida inteira, pelo extrato do livro: a mediana entre as vidas que tiveram o fluxo (positivo entrou). Os 16 fluxos mais comuns.

| Fluxo | Contraparte | Vidas com ele | Mediana por vida |
|---|---|---|---|
| Ações do ano | o mercado | 99,9% | R$ 27 mil |
| Inflação no dinheiro parado | os preços | 99,8% | -R$ 589 mil |
| Acontecimentos | o mercado | 99,8% | -R$ 10 mil |
| Custo de vida | o mercado | 99,8% | -R$ 627 mil |
| Padrão de vida | o mercado | 99,6% | -R$ 8,4 milhões |
| Bico | o mercado | 99,6% | R$ 45 mil |
| Salário | o mercado | 96,6% | R$ 3,5 milhões |
| Juro da renda fixa | o governo | 86,6% | R$ 230 mil |
| Imposto | o governo | 84,8% | -R$ 104 mil |
| Cotação dos investimentos | os preços | 83,7% | R$ 497 mil |
| Imposto mais baixo | o governo | 82,2% | R$ 102 mil |
| Auxílio | o governo | 79,6% | R$ 14 mil |
| Juros da dívida | o banco | 79,4% | -R$ 2 mil |
| Compras e vendas | o mercado | 74,0% | -R$ 2,4 milhões |
| Manutenção dos bens | o mercado | 74,0% | -R$ 884 mil |
| Gastos da velhice | o mercado | 66,5% | -R$ 916 mil |

## As dívidas como contrato (fatia 1.2)

Toda dívida de quem joga é um contrato com o banco: o cheque especial, o empréstimo de uma escolha, o financiamento (com o imóvel em garantia) e o acordo de uma renegociação. Por estratégia, nas vidas sorteadas:

| Estratégia | Financiou | Nome sujo | Anos sujo (mediana, entre as sujas) | Acordo | Caducou | Leilão | Nome limpo de novo |
|---|---|---|---|---|---|---|---|
| primeira | 0,0% | 8,5% | 6,0 | 8,2% | 5,3% | 0,0% | 6,6% |
| cautelosa | 0,0% | 0,9% | 0,0 | 1,0% | 0,0% | 0,0% | 0,0% |
| arriscada | 95,8% | 21,4% | 1,0 | 12,4% | 2,9% | 15,7% | 15,2% |
| aleatoria | 50,8% | 14,4% | 1,0 | 8,3% | 2,2% | 9,0% | 8,8% |

| Portão | Situação | Valor |
|---|---|---|
| O nome sujo acontece, mas não é a regra: entre 2% e 25% das vidas | ✅ | 11,3% |
| Renegociar muda a história: pela dívida sem garantia, o nome fica sujo menos tempo com acordo do que esperando (média por vez que sujou) | ✅ | 0,92 anos com acordo (756 vezes) × 3,18 sem (611 vezes; p90 5) |
| Financiar tem risco, não sentença: de quem financiou, entre 1% e 25% perde o imóvel em leilão | ✅ | 16,9% de 3666 vidas que financiaram |
| Dívida atrasada caduca: acontece, e em no máximo metade das vidas com o nome sujo | ✅ | 2,6% das vidas; 22,8% das sujas |

## O Tesouro (bloco B)

Quem joga empresta ao governo comprando título: a taxa fica travada na compra, o cupom cai na conta todo ano (o tesouro paga), o valor volta no vencimento e vender antes é pelo preço do dia. Com a dívida acima de 100% do PIB, numa recessão ou numa crise, o governo pode dar calote: quem tinha título e renda fixa perde. Por estratégia, nas vidas sorteadas:

| Estratégia | Comprou pela folha | Compras (média de quem comprou) | Ganhou título numa história | Cupons na vida (mediana de quem teve título) | Venceram | Vendeu antes (com lucro) | Viu um calote | Perdeu no calote (mediana de quem perdeu) |
|---|---|---|---|---|---|---|---|---|
| primeira | 0,0% | — | 31,9% | R$ 51 mil | 672 | 0 (0) | 0,8% | R$ 482 mil (2 vidas) |
| cautelosa | 98,9% | 5,4 | 50,3% | R$ 1,5 milhão | 13684 | 28 (16) | 1,8% | R$ 388 mil (20 vidas) |
| arriscada | 0,0% | — | 13,6% | R$ 11 mil | 154 | 123 (69) | 2,4% | R$ 680 milhões (26 vidas) |
| aleatoria | 88,0% | 2,5 | 13,6% | R$ 43 mil | 3460 | 1706 (875) | 0,9% | R$ 8,4 mil (5 vidas) |

| Portão | Situação | Valor |
|---|---|---|
| Emprestar ao governo é escolha: alguma estratégia compra título pela folha em pelo menos 30% das vidas, e outra em menos de 5% | ✅ | primeira 0,0%, cautelosa 98,9%, arriscada 0,0%, aleatoria 88,0% |
| O calote é raro: entre 0,2% e 5% das vidas veem um | ✅ | 1,5% (146 vidas) |
| Quem perde no calote é quem tinha a dívida: nada sai de quem joga fora dos títulos e da renda fixa | ✅ | 0 vidas |

## A coroa (bloco C)

Quem tem coroa (o monarca do Brasil e quem é soberano da ilha que fundou) escolhe como ela recebe: o salário da Casa Real, uma parte dos impostos ou a taxa da coroa. A dotação é a renda de quem reina, paga pelo tesouro ou pela ilha, e a aprovação anda para mais baixo com a parte dos impostos e mais ainda com a taxa. 190 vidas tiveram coroa (todas as vidas do túnel, com as de origem escolhida e as dinastias):

| Forma | Anos de coroa | Dotação por ano (média) | Quedas por 100 anos |
|---|---|---|---|
| salário da Casa Real | 2701 | R$ 8 milhões | 0,4 |
| parte dos impostos | 1175 | R$ 1 bilhão | 0,6 |
| taxa da coroa | 1807 | R$ 19 bilhões | 0,7 |

A ilha: 26 vidas fundaram ou herdaram uma. População no fim: p10 1817, mediana 2589, p90 3298.

| Portão | Situação | Valor |
|---|---|---|
| A taxa da coroa tem preço: por ano de coroa, ela cai mais com a taxa do que com o salário | ✅ | 0,7 quedas por 100 anos com a taxa (1807 anos) × 0,4 com o salário (2701 anos) |
| A ilha vive: a população de toda ilha andou desde a fundação, e a taxa da coroa a esvazia | ✅ | 26 ilhas; mediana de 2780 habitantes sem a taxa (13) e 1817 com 5 anos ou mais de taxa (6) |
| Toda dotação tem coroa por trás: nenhum real dela para quem não reina | ✅ | 0 vidas |

## O Estado pesquisa (bloco D)

Quem governa decide quanto do orçamento vai para a ciência: cortada, regular ou prioridade (de 0,3% a 0,9% do PIB, pagos pelo Tesouro). A tecnologia do país anda devagar para onde a ciência e a escola levam e volta como crescimento, saúde pública e tração das empresas. Nas vidas sorteadas:

| Ciência | Anos | A tecnologia por ano |
|---|---|---|
| cortada | 171283 | -0,70 |
| regular | 344246 | -0,05 |
| prioridade | 189023 | +0,76 |

A tecnologia ao morrer: p10 42,5, mediana 49,7, p90 58,6. Descobertas por 100 vidas: a cura 16,4, o satélite 16,9, a patente 16,7; 28,2% das vidas veem uma. A fuga de cérebros: 25,4% das vidas.

| Portão | Situação | Valor |
|---|---|---|
| A ciência paga vira tecnologia: com a prioridade, a tecnologia do país sobe; com a ciência cortada, cai | ✅ | cortada -0,70 por ano (171283 anos) · regular -0,05 por ano (344246 anos) · prioridade +0,76 por ano (189023 anos) |
| O país termina diferente: a tecnologia ao morrer tem p90 − p10 ≥ 10 pontos | ✅ | p10 42,5 · mediana 49,7 · p90 58,6 |
| A descoberta acontece e tem porquê: em 10% a 70% das vidas, e ≥ 60% delas apontam a decisão que pôs a ciência como prioridade | ✅ | 28,2% das vidas; 88,4% de 5007 descobertas com a decisão de causa |

## A defesa (bloco E)

Quem governa decide a defesa (desmobilizada, regular ou reforçada) e encomenda sistemas de armamento, que vão para a dívida na hora e somam à capacidade quando chegam. A capacidade das Forças Armadas dissuade: com um país que sanciona e anda frio, a guerra pode começar, e a chance dobra a cada 15 pontos abaixo de 50. Nas vidas sorteadas:

| Defesa | Anos | A capacidade por ano |
|---|---|---|
| desmobilizada | 181124 | -0,84 |
| regular | 341841 | -0,01 |
| reforçada | 181587 | +0,84 |

A capacidade ao morrer: p10 43,1, mediana 49,7, p90 57,7. Encomendas por 100 vidas: 6,8 (635 entregas). Guerras por 100 vidas: 3,2, em 3,1% das vidas; acabaram em vitória 66, derrota 75 e cessar-fogo 157, com 3,5 anos em média. Pedidos de paz: 1; convocações: 71; 0,2% das vidas voltaram da guerra com a marca.

| Portão | Situação | Valor |
|---|---|---|
| A defesa paga vira capacidade: com a defesa reforçada, a capacidade sobe; desmobilizada, cai | ✅ | desmobilizada -0,84 por ano (181124 anos) · regular -0,01 por ano (341841 anos) · reforçada +0,84 por ano (181587 anos) |
| A guerra é rara e tem porquê: em 0,5% a 8% das vidas, e ≥ 70% dos começos apontam a decisão que esfriou a relação | ✅ | 3,1% das vidas; 90,5% de 317 guerras com a decisão de causa |
| A capacidade dissuade: nos anos de ameaça, a guerra começa mais com o quartel abaixo de 60 do que acima | ✅ | quartel fraco: 3,8% de 4867 anos · forte: 2,7% de 4931 anos |
| A guerra custa: o crescimento nos anos de guerra fica ≥ 1,5 ponto abaixo do dos anos de paz | ✅ | -3,08% em 1094 anos de guerra · 1,14% nos de paz |
| Toda guerra acaba: nenhuma passa do oitavo ano | ✅ | a mais longa: 8 anos |

## O poder que passa (bloco F)

A coroa, o Regime e a ilha passam a quem continua a história: em vida (o pai ou a mãe que reinava morre) e na herança (seja quem for que herde), agora ou aos 18, e quem governava espera a resposta, sem interregno. Quem tem cargo vive dele, e o poder também se toma: o golpe, o autogolpe, a emenda e a coroa restaurada. Nas vidas sorteadas, nas de origem escolhida e nas gerações das dinastias (com 80 dinastias que nascem na família real ou no Regime):

Sucessões que chegaram a quem tinha 18 anos ou mais: 402 em vida (100,0% com resposta) e 119 na herança (100,0%). De 121 herdeiros que começaram na fila, 73,6% reinaram.

| Jogada | Tentativas | Deram certo | Por estratégia (tentativas nas vidas sorteadas) |
|---|---|---|---|
| Tomar o poder (liderar os quartéis ou financiar os generais) | 30 | 60,0% | primeira 0 · cautelosa 0 · arriscada 0 · aleatoria 0 |
| Fechar o Congresso (o autogolpe de quem é presidente) | 49 | 55,1% | primeira 0 · cautelosa 0 · arriscada 1 · aleatoria 0 |
| Mudar a Constituição para mais um mandato | 5 | 40,0% | primeira 0 · cautelosa 0 · arriscada 0 · aleatoria 0 |
| Restaurar a monarquia no plebiscito | 87 | 33,3% | primeira 0 · cautelosa 0 · arriscada 1 · aleatoria 1 |

| Portão | Situação | Valor |
|---|---|---|
| A coroa passa: toda coroa, Regime ou ilha que chega a quem joga com 18 anos ou mais tem resposta, em vida e na herança (≥ 20 casos de cada) | ✅ | em vida 100,0% de 402 · na herança 100,0% de 119 |
| O poder se toma, e é aposta: golpes e autogolpes são tentados (≥ 20 vezes) e dão certo em 15% a 85% das tentativas | ✅ | 79 tentativas, 57,0% deram certo |

## A rede (missão Ω1)

As pessoas passam a ter identidade: o amor que vai embora vira ex, os irmãos nascem e vivem ao fundo, o colega e o chefe vêm com o trabalho (`docs/auditoria-omega.md`). Nas vidas sorteadas, cada vida tem em média 13,4 pessoas diferentes, 0,32 ex, 1,57 irmãos (0,86 nascidos depois de quem joga) e 4,35 pessoas do trabalho.

| Portão | Situação | Valor |
|---|---|---|
| A rede vive: ≥ 25% das vidas têm um ex e ≥ 60% têm um irmão | ✅ | ex em 26,2% · irmão em 80,0% |
| As pessoas da rede contam a vida: ≥ 3 entradas visíveis por vida com um irmão, um ex, o colega ou o chefe | ✅ | 4,2 entradas por vida, com 13,4 pessoas por vida |
| A mesma pessoa muda de papel: o ex que volta, o colega que vira amigo e o romance do trabalho acontecem (≥ 10 vezes cada) | ✅ | ex que voltou 49 · colega que virou amigo 17 · romance do trabalho 52 |

## Os verbos sociais (missão Ω2)

Quando a resposta é de uma pessoa, ela decide pelo estado e pela memória dela e diz por quê (`decisao.ts`); o empréstimo entre pessoas é uma promissória, com parcela, atraso, quitação e calote (`promissorias.ts`). Nas vidas sorteadas: 17,0 respostas por vida, sim em 39,6%, e 47,4% delas com o porquê apontando um ano anterior.

| Portão | Situação | Valor |
|---|---|---|
| A pessoa decide: ≥ 60% das vidas têm um pedido respondido por alguém, e o sim fica entre 30% e 80% das respostas | ✅ | 66,1% das vidas · 17,0 respostas por vida · sim em 39,6% |
| O porquê cita o passado: ≥ 25% das respostas dizem a lembrança que pesou ("…, aos 31") ou a dívida em aberto | ✅ | 47,4% das respostas |
| O empréstimo entre pessoas acontece e acaba dos dois jeitos: em ≥ 10% das vidas, e dos que acabam, ≥ 50% quitados e ≥ 3% em calote | ✅ | em 35,9% das vidas (12260 empréstimos: 11807 pegos, 453 feitos) · 9359 quitados, 1207 calotes, 3431 parcelas atrasadas |

## Os projetos (missão Ω3)

Quem joga declara o que quer da vida; as etapas são condições do estado, e o fim vai para o livro com o começo de causa (`projetos.ts`). Por projeto, começados / conquistados: sair_das_dividas 1785 / 1463 · casa_propria 3631 / 2241 · ter_um_filho 2339 / 1871 · negocio_proprio 6841 / 61 · reparar_relacao 255 / 54 · cuidar_da_saude 3305 / 44 · primeiro_milhao 3339 / 2615 · casar 1077 / 721 · diploma 3223 / 498 · estrela 628 / 282 · imperio 878 / 27 · presidencia 1380 / 43 · familia_grande 688 / 502 · amor_da_vida 774 / 283 · fortuna 970 / 90 · lugar_no_mundo 974 / 1010 · volta_ao_mundo 1258 / 424 · os_netos 272 / 91.

| Portão | Situação | Valor |
|---|---|---|
| Os planos existem: ≥ 40% das vidas começam um plano | ✅ | 74,6% das vidas · 3,36 planos por vida |
| Os planos acabam dos dois jeitos: dos que acabam, as conquistas ficam entre 20% e 80% | ✅ | 12320 conquistas, 24042 prazos vencidos, 6507 desistências, 79 sem tempo (conquista em 28,7%) |
| Todo plano acontece: cada um é começado e conquistado em alguma vida | ✅ | 18 de 18 |

## Os segredos (missão Ω4)

Quem joga esconde coisas de alguém; quem sabe pode contar pelos círculos (a família e o par, os amigos, os ex, o trabalho), e a notícia que chega ao alvo vira revelação, com quem contou e a causa (`segredos.ts`). Por tema, nascidos / contados ao alvo: caso 102 / 20 · divida 88 / 3 · festa 883 / 19 · esquema 777 / 174.

| Portão | Situação | Valor |
|---|---|---|
| Os segredos existem: ≥ 15% das vidas guardam um | ✅ | 17,5% das vidas · 0,18 por vida |
| A notícia corre: um boato (alguém que soube pela boca de outro) para cada 4 segredos ou mais | ✅ | 601 boatos para 1850 segredos · 216 chegaram a quem não devia · 211 chantagens |
| Os segredos acabam de todo jeito: contados, descobertos, confessados e calados, cada um em ≥ 5% dos que acabam | ✅ | contados 12,0% · descobertos 57,1% · confessados 16,3% · calados 14,6% (de 1666) |
| Todo segredo chega a quem não devia: cada tema nasce e é contado ao alvo em alguma vida | ✅ | 4 de 4 |

## Os capítulos (missão Ω5)

A peneira lê o livro de cada vida e reconhece os arcos com começo e fim, que a linha do tempo e o cartão mostram (`capitulos.ts`).

| Portão | Situação | Valor |
|---|---|---|
| A vida tem capítulos: ≥ 50% das vidas têm um arco reconhecido no livro | ✅ | 72,7% das vidas · 1,52 por vida · 16,9% com dois tipos ou mais |
| Todo tipo de capítulo acontece (o plano, o segredo, a volta, o calote, o favor e as pazes) | ✅ | plano 12399 · segredo 1423 · volta 46 · calote 1207 · favor 50 · pazes 26 |

## O caminho e o ritmo (missão Ω6)

A variedade das vidas medida pela estrutura causal (as causas dos pontos de virada e os capítulos, ao lado da assinatura do destino), os elos de causa distintos e o ritmo: depois de um ano pesado, as histórias leves ganham a vez (`diretor.ts › ritmoDoAno`).

| Portão | Situação | Valor |
|---|---|---|
| O caminho varia mais que o destino: as assinaturas do caminho (as causas dos pontos de virada, com a escolha, os capítulos e o arco do sonho) passam as do destino | ✅ | caminho 833 (sem o arco do sonho, 580) · destino 563 por 1.000 vidas · 52,1 elos causais por vida, 2869 distintos no túnel |
| A vida respira: depois de um ano pesado, o seguinte também é pesado em ≤ 10% das vezes | ✅ | 5,6% de 43878 anos pesados |

## O capitalismo com rosto (bloco H6)

A concorrente da empresa que quem joga cuida de perto tem nome e dono, e o gestor que chega com a empresa grande propõe a jogada do ano pelo jeito dele (diretoria.ts). Avisos do gestor que tinha razão: 23; gestores que foram para a concorrência: 0.

| Portão | Situação | Valor |
|---|---|---|
| A concorrência tem rosto: ≥ 60% de quem abre empresa conhece a rival pelo nome | ✅ | 100,0% |
| O rival que já era da vida (um ex, um amigo) existe: ≥ 1% de quem abre empresa | ✅ | 2,06% |
| O gestor chega em 15% a 40% das vidas com empresa | ✅ | 21,2% |
| Das propostas do gestor, as seguidas ficam entre 30% e 70% | ✅ | 51,6% de 2655 |
| Seguir o gestor não domina: o patrimônio mediano de quem mais seguiu fica abaixo de 1,5 vez o de quem mais recusou | ✅ | R$ 45 milhões contra R$ 42 milhões (254 e 233 vidas) |

## O capitalismo vivo (missão Capitalismo vivo)

Nos setores em que o grupo produz, a concorrência é feita de empresas de verdade (concorrentes.ts), que rodam o mesmo negócio e decidem sozinhas. Vidas com concorrente de verdade: 64,0%; concorrentes que quebraram: 1258; compras que preservaram a comprada: 1535 (o Cade: livre 1535). Filiais lá fora: 154. A diretoria com carta branca, sozinha (I-178): 6164 unidades construídas, 106 filiais lá fora e 50 concorrentes compradas. A dupla do valor (I-179 a I-181): contratada em 52 vidas, dirigiu 446 anos; as CEOs pediram e levaram 11 vezes e ouviram não 207; 132 negócios comprados na baixa, 34 vendidos; o caixa aplicado rendeu R$ 21 bilhões. Unidades construídas pela folha: 292; anos com decisão de conselho: 22013; lançamentos de produto: 10784; campanha paga à mídia do grupo: R$ 134 bilhões. O peso do grupo no PIB, pelo valor adicionado, entre as vidas que pesaram: mediana 0,0500%, máximo 1,13%.

## O mundo à vista (I-170 a I-173)

Todo jogador vê o próprio lugar no país (lugar.ts): a linha do nascimento e, a partir dos 18, a faixa nova, a queda com causa e a volta. Vidas com alguma linha do lugar ou do grupo depois do nascimento: 77,4%; linhas por vida: 1,81 (douradas: 0,51).

| Nasceu em ↓ · terminou em → | a metade de baixo | a metade de cima (até os 10%) | o 1% e acima |
|---|---|---|---|
| a metade de baixo (3238 vidas) | 6,8% | 56,6% | 36,7% |
| a metade de cima (até os 10%) (4530 vidas) | 2,3% | 54,6% | 43,1% |
| o 1% e acima (2232 vidas) | 0,3% | 21,6% | 78,1% |

Os grandes do país (I-173): a pessoa mais rica e a maior empresa trocaram de lugar, com notícia, 1,74 vezes por vida.

Vidas que chegaram a cada marco: milesimo do mercado 146 · grupo mil 114 · grupo la fora 66 · grupo dez mil 41 · entre os mais ricos 32 · centesimo do mercado 31 · grupo cem mil 10 · grupo um milhao 2 · entre as maiores 2 · o mais rico do pais 2 · a maior do pais 1.

## O sonho da vida (bloco S1)

Aos 15, a pergunta do que quer da vida (a estrela, o império, o topo do país); no primeiro namoro sério, a do amor (a casa cheia, o amor para a vida toda). Cada sonho é um projeto com cenas próprias e um fim que o cartão conta.

| Portão | Situação | Valor |
|---|---|---|
| Quase toda vida sonha: ≥ 60% das vidas que chegam aos 20 têm um sonho | ✅ | 90,8% |
| O sonho não é garantido: dos sonhos que acabaram, os realizados ficam entre 10% e 70% | ✅ | 19,7% de 13988 |
| Todo sonho se realiza em alguma vida | ✅ | 9 de 9 (amor_da_vida 283, estrela 282, familia_grande 502, fortuna 90, imperio 27, lugar_no_mundo 1010, os_netos 91, presidencia 43, volta_ao_mundo 424) |

## O segundo ato (bloco S2)

O sonho realizado traz o dia do sonho (a cena do topo); o fim de qualquer sonho traz, no ano seguinte, a pergunta do que vem depois; e a segunda metade da vida tem sonhos próprios (a fortuna, o lugar no mundo, a volta ao mundo, os netos).

| Portão | Situação | Valor |
|---|---|---|
| O dia do sonho chega: ≥ 95% dos sonhos realizados (os que têm a cena) vivem o dia do sonho | ✅ | 98,9% de 1137 |
| Depois do sonho, a pergunta: ≥ 50% dos sonhos que acabaram chegam ao "e agora?" ou ao "sonho que ficou" | ✅ | 88,5% de 13988 |
| A segunda metade tem direção: ≥ 50% dos anos dos 50 em diante com um sonho de pé (eram 30%) | ✅ | 52,0% |

## O sonho que passa adiante (bloco S3)

O sonho que não veio pode ser contado a quem vem depois: o filho mais velho o carrega, e quem continua a história começa a vida com ele de pé. Medido nas gerações das dinastias.

| Portão | Situação | Valor |
|---|---|---|
| O sonho passa adiante: alguma geração herdeira começa a vida com o sonho de quem veio antes (≥ 2% das herdeiras) | ✅ | 50,5% de 410 gerações herdeiras (7 gerações passaram um sonho adiante) |
| O sonho herdado se realiza em alguma vida | ✅ | 25 de 207 |

## A sorte grande e o efeito borboleta (bloco S4)

A oportunidade depende do sonho e do caminho percorrido. A oficina e a repórter só voltam por uma escolha. O menu e o cartão mostram até três histórias distintas de três a cinco cenas ligadas pelo livro.

| Portão | Situação | Valor |
|---|---|---|
| A sorte grande aparece e chega no máximo uma vez por vida | ✅ | 1553 vidas, 0 com repetição |
| Toda volta aponta a oportunidade que a causou | ✅ | 857 de 857 |
| Efeito borboleta em pelo menos 80% das vidas | ✅ | 99,5% (9954 vidas) |

## A cantiga e o bolo de sábado (bloco S5)

Nas dinastias de origem sorteada, o túnel compara o ano e a escolha do anúncio com a abertura da vida seguinte quando quem deu a notícia herda diretamente. A cena espera a criança completar sete anos. A aula depende de uma escolha e do vínculo dois anos depois.

| Portão | Situação | Valor |
|---|---|---|
| O primeiro neto é anunciado no máximo uma vez por vida | ✅ | 0 repetições em 10000 vidas |
| Quem deu a notícia e herdou mantém a criança, o ano e a lembrança | ✅ | 72 de 72 passagens |
| As duas lembranças voltam e alguém ensina o que aprendeu | ✅ | 57 cantigas, 16 receitas, 61 aulas |

## A bolsa de verdade (bloco H7)

A empresa na bolsa emite ações (o dinheiro vai para o caixa e a parte de quem joga encolhe), recompra a maioria e toma a concorrente numa oferta hostil, sem pedir ao dono; sem a maioria, alguém pode comprar o controle dela.

| Portão | Situação | Valor |
|---|---|---|
| A oferta hostil acontece: ≥ 0,1% das vidas tentam tomar a concorrente na bolsa | ✅ | 0,15% |
| A oferta hostil nem sempre passa: das ofertas, as que passam ficam entre 30% e 85% | ✅ | 54,3% de 46 |
| Quem perde a maioria na bolsa pode perder a empresa: a oferta contra quem joga acontece (≥ 0,05% das vidas) | ✅ | 0,11% das vidas · recomprou 0, vendeu 0, brigou 12 |
| Emitir ações acontece: ≥ 0,2% das vidas | ✅ | 0,20% (recompras: 0) |

## O ano em etapas (fatia 1.3)

O ano é uma lista de 29 etapas, cada uma com o que lê e escreve declarado (`manifesto.ts › ETAPAS_DO_ANO`); `test/ano.test.ts` joga vidas com um gravador e falha se uma etapa lê ou escreve o que não declarou. Pelas declarações, cada etapa lê o valor deste ano do que uma etapa anterior escreveu, e o do ano passado do que vem depois dela. A CPU é a de uma amostra de 240 vidas rodada sozinha, depois das outras (que rodam em 4 trabalhadores); o livro, o que cada etapa deixa no save, em 1 jogador de cada 10.

| Etapa | CPU por vida | Da CPU | Livro por vida | Lê deste ano, de | Lê do ano passado, de |
|---|---|---|---|---|---|
| exterior (o mundo lá fora: a economia de cada país, a relação, sanções e acordos) | 2,02 ms | 1,2% | 32,5 KB | — | guerra, pais, moeda, pesquisa, empresa, poder, coroa, iniciativas, diretor |
| guerra (a defesa: o armamento encomendado chega, e a guerra começa, segue ou acaba) | 0,53 ms | 0,3% | 0,0 KB | exterior | pais, moeda, pesquisa, empresa, personagens, poder, coroa, iniciativas, diretor |
| pais (o país: as estatísticas, a eleição, quem governa, a fase do ciclo e o calote) | 4,87 ms | 3,0% | 63,3 KB | exterior, guerra | moeda, pesquisa, economia, empresa, bens, tesouro, dividas, promissorias, personagens, poder, coroa, regras, iniciativas, diretor |
| moeda (o dinheiro: a inflação que vai para quem emitiu, o caixa do governo, o câmbio, o crédito dos bancos e a emissão do Banco Central) | 0,75 ms | 0,5% | 31,7 KB | guerra, pais | empresa, bens, tesouro, dividas, personagens, regras, iniciativas, diretor |
| setores (os mercados de cada setor: a obra que fica pronta, a procura do ano e o preço que decide a obra do ano que vem) | 2,27 ms | 1,4% | 91,3 KB | pais | empresa, iniciativas, diretor |
| pesquisa (a pesquisa: a tecnologia do país vira descoberta (a cura, o satélite, a patente) ou fuga de cérebros) | 0,21 ms | 0,1% | 0,3 KB | guerra, pais | empresa, poder, coroa, iniciativas, diretor |
| mercado (o mercado do ano: quanto cada classe de investimento rendeu) | 0,58 ms | 0,4% | 18,3 KB | pais | iniciativas, diretor |
| economia (a economia de quem joga: inflação, juros, salário, imposto, gastos) | 2,17 ms | 1,3% | 28,6 KB | pais, mercado | empresa, bens, tesouro, dividas, promissorias, personagens, trabalho, carreira, poder, coroa, iniciativas, diretor |
| empresa (as empresas: o negócio do ano (vendas, custos, imposto, caixa, dividendos, obra), os empregos da cidade e a quebra) | 10,10 ms | 6,2% | 48,9 KB | tudo o que veio antes | bens, tesouro, dividas, promissorias, privacao, corpo, personagens, trabalho, carreira, poder, coroa, padrao, projetos, segredos, lugar, regras, morte, amor, iniciativas, diretor |
| bens (os bens: valor, manutenção, aluguel e o financiamento) | 1,36 ms | 0,8% | 15,5 KB | pais, moeda, mercado, economia, empresa | tesouro, dividas, promissorias, personagens, trabalho, carreira, poder, coroa, regras, iniciativas, diretor |
| tesouro (os títulos do Tesouro: o cupom do ano e o que venceu) | 0,37 ms | 0,2% | 2,7 KB | pais, moeda, economia, empresa, bens | dividas, promissorias, personagens, regras, iniciativas, diretor |
| dividas (as dívidas: a parcela do acordo, o limite, o que caduca e o nome) | 0,34 ms | 0,2% | 0,2 KB | pais, moeda, economia, empresa, bens, tesouro | promissorias, personagens, trabalho, carreira, poder, coroa, regras, iniciativas, diretor |
| promissorias (os empréstimos entre pessoas: a parcela, o atraso que magoa, a quitação e o calote) | 0,30 ms | 0,2% | 1,5 KB | pais, economia, empresa, bens, tesouro, dividas | personagens, segredos, iniciativas, diretor |
| privacao (a privação: o buraco que nem o crédito cobriu) | 0,05 ms | 0,0% | 0,0 KB | economia | corpo, personagens, projetos, iniciativas, diretor |
| corpo (o corpo e o humor de quem joga: idade, escola, marcas, dívida pesada, conforto) | 2,10 ms | 1,3% | 21,6 KB | guerra, pais, pesquisa, economia, empresa, bens, tesouro, dividas, promissorias, privacao | personagens, trabalho, carreira, poder, coroa, projetos, lugar, morte, iniciativas, diretor |
| personagens (a família e os amigos: saúde, vínculo, dinheiro, trabalho, morte) | 5,48 ms | 3,4% | 77,1 KB | exterior, guerra, pais, moeda, setores, pesquisa, economia, empresa, bens, tesouro, dividas, promissorias, privacao, corpo | trabalho, carreira, poder, coroa, projetos, segredos, regras, morte, iniciativas, diretor |
| trabalho (o trabalho de quem joga: salário e demissão) | 0,21 ms | 0,1% | 1,4 KB | pais, setores, pesquisa, empresa, promissorias, personagens | carreira, poder, coroa, iniciativas, diretor |
| carreira (a carreira: promoção, fama e o fim da carreira) | 0,52 ms | 0,3% | 2,1 KB | guerra, pais, pesquisa, empresa, bens, promissorias, corpo, personagens, trabalho | poder, coroa, projetos, morte, iniciativas, diretor |
| poder (o poder: influência, popularidade, mandato e queda) | 2,37 ms | 1,5% | 4,8 KB | guerra, pais, pesquisa, economia, empresa, bens, tesouro, dividas, promissorias, personagens, trabalho, carreira | coroa, morte, iniciativas, diretor |
| coroa (a coroa: a ilha anda e quem tem coroa recebe a dotação da forma) | 0,11 ms | 0,1% | 0,0 KB | guerra, pais, pesquisa, empresa, trabalho, carreira, poder | iniciativas, diretor |
| padrao (o padrão de vida: a conta que chega quando a reserva acaba) | 0,05 ms | 0,0% | 0,0 KB | pais, economia, empresa, bens, tesouro, dividas, promissorias, personagens | iniciativas, diretor |
| projetos (os projetos: a meta alcançada vira conquista, o prazo passado vira fracasso) | 2,24 ms | 1,4% | 2,4 KB | tudo o que veio antes | segredos, lugar, regras, morte, amor, iniciativas, diretor |
| segredos (os segredos: quem sabe pode contar, e a notícia que chega ao alvo agenda a revelação) | 2,44 ms | 1,5% | 0,1 KB | tudo o que veio antes | lugar, regras, morte, amor, iniciativas, diretor |
| lugar (o lugar no país e os marcos do grupo: a faixa nova, a volta e a queda, com o porquê) | 4,46 ms | 2,8% | 1,5 KB | exterior, guerra, pais, moeda, setores, pesquisa, mercado, economia, empresa, bens, tesouro, dividas, promissorias, personagens, projetos, segredos | morte, iniciativas, diretor |
| regras (fecha as regras do ano numa entrada invisível do livro) | 3,46 ms | 2,1% | 17,4 KB | pais, moeda, setores, empresa, bens, tesouro, dividas, privacao, corpo, personagens, projetos | morte, iniciativas, diretor |
| morte (a morte: a do corpo e a da violência) | 0,95 ms | 0,6% | 0,4 KB | guerra, pais, pesquisa, economia, empresa, bens, tesouro, dividas, promissorias, privacao, corpo, personagens, trabalho, carreira, poder, coroa, projetos, lugar | iniciativas, diretor |
| amor (o amor que aparece e o namoro que esfria) | 0,13 ms | 0,1% | 0,0 KB | empresa, promissorias, corpo, personagens | iniciativas, diretor |
| iniciativas (o que os personagens resolvem fazer (o conteúdo)) | 26,50 ms | 16,4% | 2,2 KB | tudo o que veio antes | diretor |
| diretor (o storylet do ano, o agendado ou a linha curta (o conteúdo)) | 20,54 ms | 12,7% | 1,5 KB | tudo o que veio antes | — |
| fora das etapas (nascer, escolher, agir, operar e os robôs) | 64,42 ms | 39,8% | — | — | — |

O save de uma vida (amostra de 1040): mediana 541 KB, p90 668 KB, máximo 958 KB; o livro é 97,2% dele. A vida de quem herda começa um livro novo, então o save de uma dinastia é o da geração que está viva.

| Portão | Situação | Valor |
|---|---|---|
| O save de uma vida cabe no orçamento: o maior da amostra ≤ 1 MB | ✅ | 958 KB (mediana 541 KB, 1040 vidas) |
| A CPU por vida não passa de +10% da fatia 1.2 sem decisão registrada | ❌ | 161,88 ms (base 43,74 ms, teto 48,11 ms) |

## Os filhos (fatia 1.4a)

Um filho novo não toma o lugar de outro: cada um tem id próprio (`filho`, `filho2`…), vive o ano, e o conteúdo escrito para "filho" vale para qualquer um. Sem testamento, a herança se divide entre os filhos vivos.

| Filhos por vida | Nenhum | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Vidas | 55,3% | 24,6% | 14,7% | 5,2% | 0,3% |

Entre as vidas com filhos (44,8%), a média é de 1,58 filhos.

| Portão | Situação | Valor |
|---|---|---|
| Família de mais de um filho acontece, sem virar regra: entre 5% e 40% das vidas | ✅ | 20,2% |
| Herança dividida entre irmãos acontece: de quem tem filho para continuar, entre 5% e 50% tem irmãos | ✅ | 22,6% |

## Portões do incremento 1

| Portão | Situação | Valor |
|---|---|---|
| Saturação V5 ≤ 80% | ✅ | 53,4% (base 94,5%) |
| Assinaturas ≥ 1,5× a linha de base | ✅ | 899 (base 563, alvo 845) |
| Desvio da felicidade ≥ 1,3× a linha de base | ✅ | 9,26 (base 5,73, alvo 7,45) |
| Toques por vida ≤ 480 (subiu no incremento 4: três ações escolhidas por ano) | ❌ | 486,0 (base 110,8, teto 480) |

## Portões do incremento 2

| Portão | Situação | Valor |
|---|---|---|
| O mundo nos pontos de virada ≥ 2× (o mundo reage) | ✅ | 11,1% (base 2,9%, alvo 5,8%) |
| Do quintil mais pobre ao mais rico ≥ 1,5× | ✅ | 13,6% (base 3,0%, alvo 4,5%) |
| Do quintil mais rico ao mais pobre ≥ a linha de base (era 1,5× até o incremento 2) | ✅ | 3,6% (base 3,0%) |
| Mobilidade nem determinista nem aleatória (Spearman entre 0,3 e 0,7) | ✅ | 0,34 |
| Saturação V20 ≤ 95% | ✅ | 86,6% (base 95,9%) |
| Assinaturas sem regressão | ✅ | 899 (base 893) |
| CPU por vida ≤ 30 ms | ❌ | 161,88 ms (base 14,5 ms) |

## Portões do incremento 3

| Portão | Situação | Valor |
|---|---|---|
| Herdeiro possível em ≥ 40% das vidas (a dinastia é comum, não rara) | ✅ | 85,6% |
| Dinastias que chegam à 3ª geração ≥ 25% | ✅ | 66,7% (168 dinastias, média de 3,4 gerações) |
| A herança importa sem decidir tudo (Spearman entre gerações entre 0,3 e 0,8) | ❌ | 0,88 (410 heranças) |
| O perfil importa: em 30 anos, o arrojado rende mais na mediana e perde mais no pior caso (laboratório de R$ 100 mil) | ✅ | mediana R$ 276 mil / R$ 378 mil / R$ 699 mil; p10 R$ 223 mil / R$ 190 mil / R$ 126 mil |
| Sem teto de milhões: ≥ 0,5% de quem nasce sem fortuna passa de R$ 100 milhões | ✅ | 3,21% (p99 R$ 347 milhões, maior R$ 37 bilhões) |
| Bilionário feito existe e é raro: entre 0,02% e 1% de quem nasce sem fortuna | ✅ | 0,33% |
| Empresa tem risco de verdade: quebram entre 15% e 55% de quem abre | ✅ | 33,6% de 64,0% das vidas que abriram empresa |
| Anos adultos sem acontecimento ≤ 20% (era 30%) | ✅ | 14,2% |
| Saturação V20 sem regressão (≤ 95%) | ✅ | 86,6% |
| Assinaturas sem regressão (≥ 918) | ❌ | 899 |
| Toques por vida ≤ 480 (três ações escolhidas por ano, cada uma em dois toques) | ❌ | 486,0 |
| CPU por vida ≤ 30 ms | ❌ | 161,88 ms |

## Portões do incremento 5 (brincar de deus)

504 vidas que nascem bilionárias ou trilionárias (63 por classe e estratégia), além das sorteadas e das dinastias.

| Portão | Situação | Valor |
|---|---|---|
| Toda jogada acontece em alguma vida | ✅ | 22 de 22 |
| Quem nasce com fortuna brinca de deus: ≥ 60% das vidas fazem uma jogada | ✅ | 97,6% (10,2 jogadas por vida, 378 vidas) |
| O mundo responde: ≥ 50% das jogadas causam um acontecimento depois | ✅ | 71,2% de 3866 jogadas |

- **Jogadas mais feitas pelos robôs:** Patrocinar o Carnaval (676), A festa do século (579), Pix para a cidade inteira (357), Uma estátua sua (282), Um conselho que diz não (234), Uma fundação com seu nome (180), Bancar um presidente (168), Um mural de problemas (143), Trazer a Copa do Mundo (141), Pagar a cura de uma doença (135), Uma equipe para desmontar (132), Tornar-se dispensável (123), Bancar quem quer sair (120), Um programa espacial (114), Tomar o poder (95), Restaurar a monarquia (94), Fundar uma cidade (73), Comprar a estatal (68), Ficar no poder (63), Salvar o país da crise (45), Fundar um país (25), Uma colônia em Marte (19).
- **Mortes numa jogada (a caminho da Lua ou de Marte):** 5 de 504 vidas.

## Portões do incremento 6 (quem manda na empresa e o porquê)

| Portão | Situação | Valor |
|---|---|---|
| Quem manda é decisão: ≥ 30% de quem morre com empresa de R$ 1 milhão mudou a dependência numa escolha | ✅ | 32,2% de 1950 vidas |
| As duas histórias existem: entre quem morre com empresa de R$ 15 milhões, ≥ 10% delegou (dependência ≤ 30) e ≥ 10% centralizou (≥ 60) | ✅ | 25,4% delegaram, 63,9% centralizaram (559 vidas) |
| O porquê à vista: ≥ 20% dos acontecimentos mostram a causa de um ano anterior | ✅ | 45,3% (43,9 por vida) |

- **Jogadas na empresa mais feitas pelos robôs:** Um conselho que diz não (738), Bancar quem quer sair (368), Um mural de problemas (347), Uma equipe para desmontar (338), Tornar-se dispensável (272).
- **Na morte de quem manda:** a empresa perde em média 26,9% do valor; dependência p10 / mediana / p90: 24 / 80 / 80.

## Portões do incremento 7 (as crises acabam, a vida começa sua)

| Portão | Situação | Valor |
|---|---|---|
| Toda crise acaba: 99% duram até 8 anos | ✅ | mediana 2, p99 8, maior 21 anos (14944 crises) |
| Cada vida começa diferente: ≥ 800 começos distintos por 1.000 vidas (histórias até os 6 anos, com a escolha) | ✅ | 981 |
| Decidir desde cedo: ≥ 80% das vidas têm 2 decisões ou mais antes dos 5 anos | ✅ | 100,0% |
| A infância volta: ≥ 30% das vidas têm algo dos 5 aos 12 causado pelos anos até os 4 | ✅ | 53,0% |

## Portões do incremento 8 (o país vivo)

| Portão | Situação | Valor |
|---|---|---|
| As fases têm o tamanho de um Brasil que envelhece: normal 45–72%, aquecida 15–30%, recessão 7–22%, crise 1–8% dos anos | ✅ | 50,3% / 26,7% / 17,7% / 5,3% |
| O país não pisca: até 18 viradas de fase a cada 70 anos | ✅ | 17,8 |
| Os governos se alternam: cada bloco governa de 12% a 40% dos anos, com 2 trocas ou mais por vida | ✅ | a frente popular 26,0%, o bloco liberal 24,4%, a aliança da ordem 25,0%, o centrão 24,5%; 8,3 trocas por vida |
| A política muda o país: as 4 direções certas | ✅ | ✓ pobreza menor com a frente popular que com o bloco liberal (21,0% × 29,5%); ✓ violência menor com a aliança da ordem que com o bloco liberal (17,6 × 22,1); ✓ crescimento maior com o bloco liberal que com a frente popular (1,60% × 0,99%); ✓ dívida menor com a aliança da ordem que com o centrão (73% × 84% do PIB) |
| O país pesa no trabalho: com desemprego de 10,5% ou mais, a demissão é ≥ 2× mais provável do que com 6,5% ou menos | ✅ | 3,38% contra 0,67% por ano (40716 e 61490 anos de trabalho) |
| O voto aparece e conta: ≥ 1,5 voto por vida, e ≥ 25% dos votos ajudam a eleger quem ganha | ❌ | 1,19 votos por vida, 30,3% elegeram |
| Quem governa decide: no poder, a dívida sobe mais com a populista (arriscada) do que com a responsável (cautelosa), e ≥ 80% de quem governa reforma | ✅ | 1,86 × 0,79 pontos do PIB por ano (159 e 160 governos); 94,3% reformaram |
| A violência do país mata, e pouco: entre 0,5% e 6% das vidas | ✅ | 4,5% |

| Governo | Anos | Crescimento | Desemprego | Inflação | Dívida | Pobreza | Violência | Saúde | Educação | Aprovação |
|---|---|---|---|---|---|---|---|---|---|---|
| a frente popular | 197.942 | 1,0% | 8,2% | 4,9% | 82% | 21,0% | 20,5 | 58 | 55 | 51% |
| a aliança da ordem | 190.444 | 0,8% | 8,4% | 5,4% | 73% | 29,5% | 17,6 | 50 | 45 | 53% |
| o centrão | 186.671 | 1,2% | 8,3% | 4,9% | 84% | 25,1% | 21,4 | 50 | 50 | 55% |
| o bloco liberal | 185.606 | 1,6% | 8,5% | 3,3% | 81% | 29,5% | 22,1 | 42 | 50 | 52% |
| quem joga | 12.991 | 0,7% | 8,4% | 7,0% | 68% | 25,3% | 18,6 | 51 | 49 | 50% |
| o regime | 5.887 | 0,9% | 9,0% | 10,3% | 12% | 31,5% | 17,0 | 37 | 37 | 43% |

## Portões do incremento 9 (o grupo de empresas)

| Portão | Situação | Valor |
|---|---|---|
| O grupo existe: ≥ 10% de quem tem empresa chega a ter duas ou mais de uma vez | ✅ | 27,2% de 7458 vidas com empresa |
| Fundir e abrir o capital acontecem: ≥ 2% de quem tem empresa funde e ≥ 2% vai para a bolsa | ✅ | 4,7% fundiram, 3,5% abriram o capital |
| Centenas de subsidiárias são possíveis: um grupo de R$ 10 bilhões que compra uma concorrente por ano passa de 100 em até 10 anos | ❌ | nunca (26); nas vidas jogadas, o maior grupo teve 1987 (p99 116) |
| A mesa pesa: com várias empresas dependendo de quem tem talento, cada uma perde ≥ 0,5 ponto de tração | ✅ | 1,15 ponto em média (49914 empresas-ano) |
| Na bolsa, o valor anda com o mercado: a correlação do crescimento com o humor da bolsa é ≥ 0,2 maior que a das fechadas | ❌ | 0,20 na bolsa (6066 empresas-ano) × 0,00 fechadas (185742) |

## Portões do incremento 10 (o mundo lá fora)

| Portão | Situação | Valor |
|---|---|---|
| A crise lá fora chega aqui: ≥ 10% das viradas para recessão ou crise apontam a crise de um país de fora como causa | ✅ | 38,6% de 62168 viradas |
| O dólar anda e volta: p90 ≥ 1,3× o p10, com a mediana entre R$ 4 e R$ 6 | ✅ | p10 R$ 4,16 · mediana R$ 5,13 · p90 R$ 6,40 |
| O dólar pesa na inflação: nos anos em que ele sobe 10% ou mais, a inflação é ≥ 1 ponto maior do que nos anos em que cai 10% ou mais | ✅ | 6,1% × 3,7% |
| O dólar divide os setores: na alta do dólar, a empresa do agro cresce mais e a do comércio menos | ✅ | 0,46 no agro (5206 empresas-ano) × -0,40 no comércio (25455), por ponto de alta |
| Sanções e acordos acontecem e acabam: sanção em 5% a 40% das vidas, acordo em ≥ 30%, e ≥ 90% das sanções acabam em até 15 anos | ✅ | sanção em 34,5%, acordo em 74,8%; 95,8% das sanções acabam em até 15 anos (mediana 4, p90 10) |
| Toda sanção tem um porquê: ≥ 80% apontam a decisão que esfriou a relação (a posse de um governo, a tarifa, o ato de quem governa, uma escolha) | ✅ | 86,5% de 5298 sanções |
| Alinhar-se tem preço e abrir tem prêmio: as 2 direções certas | ✅ | ✓ a Celeste sanciona mais com a aliança da ordem (amiga da rival dela) que com a frente popular (amiga dela) (1,87% × 0,14% por ano); ✓ mais acordos com a fronteira aberta (bloco liberal) que fechada (aliança da ordem) (3,73% × 0,35% por ano) |
| Quem governa decide lá fora: ≥ 50% de quem governa faz um ato, e romper traz sanção em até 5 anos em ≥ 30% dos casos, a visita de Estado em ≤ 5% | ✅ | 69,7% de 403 governos; sanção depois de romper 32,8%, depois da visita 2,4% (laboratório de 250 governos) |

| Governo | Anos | Sanções que começaram (por ano) | Acordos que começaram (por ano) |
|---|---|---|---|
| a frente popular | 197.942 | 0,17% | 2,92% |
| a aliança da ordem | 190.444 | 1,91% | 0,35% |
| o centrão | 186.671 | 0,17% | 0,58% |
| o bloco liberal | 185.606 | 0,26% | 3,73% |
| quem joga | 12.991 | 2,07% | 3,59% |
| o regime | 5.887 | 3,99% | 0,00% |

## Portões do bloco A (o país em números)

| Portão | Situação | Valor |
|---|---|---|
| Os números do país são plausíveis no fim da vida: IDH mediano entre 0,75 e 0,95, Gini mediano entre 0,42 e 0,6 e população mediana entre 150 e 230 milhões | ✅ | IDH 0,812, Gini 0,529, população 194 milhões |
| O país termina diferente de vida para vida: p90 − p10 ≥ 0,03 no IDH e no Gini | ✅ | IDH 0,780–0,850, Gini 0,482–0,562 |
| Os números viram história: cada uma das 5 histórias do país em números aparece em ≥ 2% das vidas | ✅ | pib_recorde 2,5% · desigualdade_no_jornal 5,4% · idh_muito_alto 5,9% · idh_em_queda 4,3% · pais_envelhece 9,3% |

| No fim da vida | p10 | mediana | p90 |
|---|---|---|---|
| IDH | 0,780 | 0,812 | 0,850 |
| Desigualdade (Gini) | 0,482 | 0,529 | 0,562 |
| População (milhões) | 183 | 194 | 205 |
| PIB per capita | R$ 87 mil | R$ 132 mil | R$ 198 mil |

## Life simulator

| Métrica | Valor |
|---|---|
| Saturação V5 / V20 (instâncias já vistas em vidas anteriores) | 53,4% / 86,6% |
| Saturação V5 contando as narrativas de regra (adoeceu, perdeu o emprego…) | 62,7% |
| Efeito da memória (aleatória, V5 sem → com memória) | 56,5% → 48,0% |
| Assinaturas de vida distintas por 1.000 vidas (sem a origem) | 899 (563) |
| Mobilidade: mesmo quintil da origem ao fim | 27,6% |
| Mobilidade: correlação de postos origem × fim (Spearman) | 0,34 |
| Do quintil mais pobre ao mais rico / do mais rico ao mais pobre | 13,6% / 3,6% |
| Patrimônio p90/p10 | 301,4× (p10 R$ 214 mil, p90 R$ 65 milhões) |
| Desvio-padrão da felicidade média da vida | 9,26 |
| Vidas com patrimônio negativo ao morrer | 0,9% |
| Mudanças de estado causadas pelo jogador | 43,2% |
| Toques por vida | 486,0 |
| Tempo de CPU por vida | 161,88 ms |
| Ações (fichas usadas) por vida | 154,6 |
| Mortes na família por vida | 4,9 |
| Pontos de virada que vêm do mundo (não do jogador) | 11,1% |

### Dinheiro e dinastia

| Métrica | Valor |
|---|---|
| Operações na carteira por vida (aplicar, resgatar, trocar o perfil) | 37,1 |
| Vidas que terminam com alguém para continuar a história | 85,6% (filho ou filha 41,6%, sobrinho ou sobrinha 42,5%, o par 0,6%, o amigo 0,9%) |
| Dinastias: gerações em média / chegam à 3ª / chegam à 5ª | 3,4 / 66,7% / 41,1% |
| Idade de quem herda ao começar (mediana) / herança mediana | 38 anos / R$ 4,3 milhões |
| Mobilidade entre gerações (Spearman, patrimônio de quem morreu × do herdeiro) | 0,88 |

### Empresa e riqueza

| Métrica | Valor |
|---|---|
| Vidas que abriram empresa (pela folha ou por um storylet) | 64,0% |
| Entre quem abriu: quebrou / vendeu | 33,6% / 22,0% |
| Quem nasce sem fortuna (classes 0 a 3, 7069 vidas): mediana / p90 / p99 / maior | R$ 1,9 milhão / R$ 39 milhões / R$ 347 milhões / R$ 37 bilhões |
| Quem nasce sem fortuna e passa de R$ 10 milhões / R$ 100 milhões / R$ 1 bilhão | 29,28% / 3,21% / 0,33% |

### Anos com vida

| Métrica | Valor |
|---|---|
| Anos adultos (18+) sem nenhum acontecimento, só a linha curta | 14,2% |
| Storylets apresentados por vida / ações (fichas usadas) por vida | 62,5 / 154,6 |

Laboratório de perfis: R$ 100 mil por 30 anos, rebalanceados todo ano, nos mesmos 750 sorteios do país para os três perfis:

| Perfil | p10 | Mediana | p90 |
|---|---|---|---|
| conservador | R$ 223 mil | R$ 276 mil | R$ 336 mil |
| moderado | R$ 190 mil | R$ 378 mil | R$ 685 mil |
| arrojado | R$ 126 mil | R$ 699 mil | R$ 3 milhões |

Patrimônio ao morrer por perfil de investidor (estratégia aleatória, perfil sorteado aos 18):

| Perfil | Vidas | p10 | Mediana | p90 |
|---|---|---|---|---|
| conservador | 787 | R$ 195 mil | R$ 2,2 milhões | R$ 40 milhões |
| moderado | 902 | R$ 145 mil | R$ 2 milhões | R$ 26 milhões |
| arrojado | 811 | R$ 160 mil | R$ 2,2 milhões | R$ 38 milhões |

Origem escolhida (6 vidas por estratégia e classe, fora das métricas acima):

| Origem | Vidas | Idade média | Patrimônio mediano ao morrer | Felicidade média |
|---|---|---|---|---|
| extrema pobreza | 24 | 68,2 | R$ 1,7 milhão | 72,6 |
| pobre | 104 | 70,4 | R$ 1,7 milhão | 74,9 |
| remediada | 24 | 70,0 | R$ 1 milhão | 74,8 |
| media | 64 | 71,0 | R$ 3,3 milhões | 73,6 |
| rica | 64 | 70,0 | R$ 7,3 milhões | 74,4 |
| muito rica | 144 | 70,8 | R$ 21 milhões | 74,7 |
| bilionaria | 356 | 71,3 | R$ 1,9 bilhão | 75,7 |
| trilionaria | 276 | 71,5 | R$ 613 bilhões | 76,5 |

### O mundo reage

| Métrica | Valor |
|---|---|
| Anos em cada fase do ciclo (normal / economia aquecida / recessão / crise) | 50% / 27% / 18% / 5% |
| Notícias do país por vida | 47,6 |
| Demissões por vida / vindas de uma recessão ou crise | 0,53 / 48,9% |
| Carreiras distintas (setor × jeito de trabalhar) por 1.000 vidas | 26 |
| Setor do último trabalho | serviço público 61% · serviços 12% · saúde 12% · cultura e internet 4% · comércio 3% · sem setor 2% · agro 2% · transporte e entregas 2% · construção 1% · indústria 1% · tecnologia 1% · finanças 0% · educação 0% |

| Vida | 2ª | 3ª | 4ª | 5ª | 10ª | 15ª | 20ª |
|---|---|---|---|---|---|---|---|
| Já visto antes | 23% | 35% | 44% | 53% | 74% | 82% | 87% |

Matriz de mobilidade (linhas: quintil da riqueza da família ao nascer; colunas: quintil do patrimônio ao morrer):

| Origem ↓ / Fim → | Q1 | Q2 | Q3 | Q4 | Q5 |
|---|---|---|---|---|---|
| Q1 | 31% | 22% | 17% | 17% | 14% |
| Q2 | 30% | 22% | 18% | 15% | 16% |
| Q3 | 24% | 24% | 19% | 19% | 14% |
| Q4 | 12% | 24% | 27% | 23% | 14% |
| Q5 | 4% | 8% | 19% | 26% | 43% |

Por classe de origem:

| Classe de origem | Vidas | Idade média | Patrimônio mediano | Felicidade média |
|---|---|---|---|---|
| extrema pobreza | 8% | 70,3 | R$ 1,5 milhão | 73,5 |
| família pobre | 24% | 70,0 | R$ 1,5 milhão | 73,6 |
| família remediada | 20% | 71,2 | R$ 1,8 milhão | 73,8 |
| classe média | 18% | 70,0 | R$ 2,9 milhões | 73,6 |
| família rica | 13% | 70,8 | R$ 5,2 milhões | 73,8 |
| família muito rica | 13% | 70,0 | R$ 20 milhões | 74,4 |
| família bilionária | 3% | 72,9 | R$ 2,4 bilhões | 76,7 |

## Repetição

- **Dentro de uma vida:** 9,0% das aparições repetem uma instância já vista na mesma vida; pior vida: 37,5%.
- **Texto repetido entre vidas:** 27,5% dos textos de uma vida (eventos, personagens e linhas, já renderizados) são idênticos a algum texto de uma vida anterior.
- **Mais repetidos na mesma vida** (repetições a cada 100 aparições): `namoro` 3,3 · `aposentadoria` 1,6 · `irmao_nasce` 0,5 · `avo_mesada_escondida#avo` 0,4 · `o_sonho_que_ficou` 0,4 · `namoro_esfriou#amor` 0,3

## Dilemas

Medidos em três bolsos de adulto: pobre (R$ 1 mil na conta e R$ 18 mil de renda por ano), típico (R$ 10 mil na conta e R$ 30 mil de renda por ano), rico (R$ 50 milhões na conta e R$ 600 mil de renda por ano). Os storylets que pedem empresa se medem com uma de R$ 1 milhão, inteira de quem joga.

- **Falsos dilemas** (uma opção é melhor ou igual em tudo, com as mesmas consequências futuras): nenhum, nos três bolsos
- **Arriscar nunca compensa** (há opção arriscada, mas a mais segura também tem o maior valor esperado, num estado típico da idade; contam só os storylets com 2 ou mais opções sem condição e alguma com risco, os que a conta olha): pobre 171 de 366 (47%) · típico 170 de 366 (46%) · rico 184 de 366 (50%). Algumas são armadilhas de propósito.
  - No típico: `esporte_depois_da_aula`, `fome_no_fim_do_mes`, `brigas_de_madrugada`, `peito_chiando`, `surto_no_bairro`, `crescer_devagar`, `crianca_ansiosa`, `vape_festa`, `apagao_no_morro`, `briga_na_cozinha`, `bet`, `vicio_aposta`, `casamento`, `filho`, `burnout`, `pressao_alta`, `queda`, `luto`, `amor_proposta_fora`, `amor_sempre_trabalhando`, `ex_liga_de_madrugada`, `ex_nas_redes`, `ex_cobra`, `mais_um_filho`, `irmao_mais_velho_defende`, `cobranca_da_magoa`, `chefe_hora_extra`, `chefe_magoado_cobra`, `colega_rouba_ideia`, `romance_no_trabalho`, `colega_de_licenca`, `o_caso_vem_a_tona`, `devedor_some`, `cobranca_do_filho`, `planilha_das_dividas`, `casamento_dos_outros`, `o_primeiro_palco`, `o_video_que_viralizou`, `o_debate_na_tv`, `o_quarto_vazio`, `o_natal_barulhento`, `mais_um_para_a_mesa`, `a_convocacao`, `filho_convocado`, `racionamento`, `fabrica_de_municao`, `o_veterano`, `quartel_sem_verba`, `quem_aprendeu_ensina`, `olimpiada_do_instituto`, `contaram_do_caso`, `a_divida_escondida`, `a_divida_vem_a_tona`, `a_festa_escondida`, `a_foto_da_festa`, `contaram_do_esquema`, `a_auditoria`, `o_neto_no_fim_de_semana`, `sorte_grande_estrela`, `sorte_grande_presidencia`, `geladeira_vazia`, `bolsa_de_estudos`, `dizimo`, `aperto_do_mes`, `recaida_cigarro`, `investimento_furado`, `quarto_dividido`, `briga_por_heranca`, `seca_no_sertao`, `ceu_de_fumaca`, `consorcio`, `crise_de_ansiedade`, `bater_o_pe_com_o_chefe`, `curso_nota_media`, `curso_nota_baixa`, `emprego_saude`, `emprego_tecnologia`, `emprego_engenharia`, `negocio_no_aperto`, `proposta_na_expansao`, `bico_na_expansao`, `fila_do_emprego`, `plantao_lotado`, `black_friday`, `alavancagem`, `negocio_da_familia_quebra`, `hospital_sem_insumo`, `giz_do_proprio_bolso`, `turno_extra_na_fabrica`, `shows_cancelados`, `clinica_particular_contrata`, `ferias_coletivas`, `padrao_aperta`, `piramide_no_grupo`, `fiador`, `fazenda_a_venda`, `cidadania_do_bisavo`, `royalties_secaram`, `mensalidade_da_escola`, `construtora_quebrou`, `arrojado_na_queda`, `pai_rico_filho_nobre_neto_pobre`, `holding_da_familia`, `rumo_a_lua`, `prefeito_da_cidade_nova`, `onu_nao_reconhece`, `greve_na_ilha`, `taxar_grandes_fortunas`, `documentario`, `convite_para_ministro`, `empresa_quebrou`, `investidor_anjo`, `processo_trabalhista`, `fiscalizacao`, `depois_da_venda`, `choque_de_culturas`, `o_conselho_vetou`, `acampamento_na_porta`, `ferias_do_dono`, `o_primeiro_bilhao`, `pelada_de_quinta`, `joelho_da_pelada`, `obra_do_predio`, `colesterol_alto`, `chefe_novo`, `compra_por_impulso`, `reforma_da_casa`, `festa_de_sao_joao`, `gravidez_surpresa`, `celular_dos_pais`, `copa_do_mundo`, `bateu_o_carro`, `aposentadoria_ativa`, `cirurgia_de_catarata`, `doar_em_vida`, `o_recall`, `a_licitacao`, `eleicao_de_fachada`, `teste_por_indicacao`, `acusado_de_nepotismo`, `plantao_que_nao_acaba`, `paciente_famoso`, `cliente_preso`, `caso_do_poderoso`, `ocorrencia_perigosa`, `deploy_de_sexta`, `pane_no_voo`, `critico_no_salao`, `noite_de_corridas`, `dono_do_clube`, `a_opa_da_rival`, `a_opa_do_fundo`, `idh_em_queda`, `governo_que_voce_elegeu_frente_popular`, `governo_que_voce_elegeu_centrao`, `desemprego_em_alta`, `vaga_sobrando`, `assalto_no_onibus`, `grade_na_janela`, `fila_do_posto`, `protesto_na_avenida`, `blitz_toda_noite`, `enchente_na_cidade`, `operacao_policial`, `presidir_cpi`, `queda_do_cargo`, `escandalo_do_lobby`, `o_processo_da_marca`, `tomar_o_poder`, `restaurar_a_monarquia`.
  - No pobre, a mais que no típico: `entregador_chuva`, `frete_sumiu`, `imovel_na_baixa`, `pib_recorde`; a menos: `fila_do_emprego`, `chefe_novo`, `cliente_preso`.
  - No rico, a mais que no típico: `carreira_futebol`, `mei_negocio`, `confeitaria_da_vo`, `viralizou`, `sociedade_amigo`, `crise_40`, `vereador`, `herdeiro_gastao`, `zona_franca`, `vaga_no_agro`, `emprego_negocios`, `franquia`, `montadora_vai_fechar`, `gerente_do_banco`, `seguranca_particular`, `lista_dos_mais_ricos`, `fundacao_com_seu_nome`, `time_a_venda`, `largar_tudo`, `lesao_grave`, `pib_recorde`, `pais_envelhece`; a menos: `negocio_no_aperto`, `alavancagem`, `giz_do_proprio_bolso`, `fazenda_a_venda`, `royalties_secaram`, `depois_da_venda`, `desemprego_em_alta`, `queda_do_cargo`.

## Storylets

- **Mortos (nunca aparecem):** nenhum
- **Raros (em menos de 0,5% das vidas):** `a_baba_foi_embora`, `intercambio`, `burnout`, `pais_envelhecem`, `rebaixamento`, `fim_carreira`, `passou_mal_de_novo`, `pressao_carreira`, `parcela_da_tv`, `reconciliacao`, `padrinho_casamento`, `pais_aposentados`, `briga_de_casal`, `filho_adolescente_porta`, `filho_pede_ajuda`, `filho_distante`, `caramelo_envelhece`, `amor_gastador`, `amor_igreja`, `amor_sempre_trabalhando`, `amor_quadro_de_tarefas`, `filho_briga_na_escola`, `filho_hamburgueria`, `filho_foi_embora`, `filho_missao`, `filho_planilha_da_velhice`, `segunda_chance`, `irmao_separou`, `chefe_elogia`, `chefe_magoado_cobra`, `homenagem_no_trabalho`, `o_caso_vem_a_tona`, `cobrar_divida`, `devedor_some`, `ajudar_com_a_casa`, `festa_de_80`, `as_criancas_perguntam`, `amor_vai_embora`, `planilha_das_dividas`, `a_capa_da_revista`, `o_preco_do_imperio`, `rua_contra_a_taxa_da_coroa`, `a_conta_da_coroa`, `filho_convocado`, `racionamento`, `fabrica_de_municao`, `guerra_na_escola`, `o_veterano`, `quartel_sem_verba`, `edital_da_ciencia`, `o_laboratorio_apaga_a_luz`, `contaram_do_caso`, `chantagem_do_caso`, `confessar_o_caso`, `desabafar_o_caso`, `a_divida_vem_a_tona`, `contaram_da_divida`, `confessar_a_divida`, `contaram_da_festa`, `o_dia_do_sonho_imperio`, `o_dia_do_sonho_presidencia`, `a_promessa_cobrada`, `o_seu_sonho_nas_maos`, `o_neto_no_fim_de_semana`, `o_neto_pergunta_do_sonho`, `renegociar_cartao`, `treinar_no_clube`, `carro_de_presente`, `estagio_do_pai`, `negocio_em_crise`, `cofrinho_cheio`, `vestibular_preparado`, `aperto_do_mes`, `aluguel_caro`, `reencontro_amigo_brigado`, `bolsa_na_faculdade`, `zona_franca`, `concurso_em_brasilia`, `vaga_no_agro`, `tentar_a_vida_na_europa`, `transito_de_sp`, `despejo`, `mestrado_fora`, `proposta_pelo_negocio`, `emprego_negocios`, `emprego_engenharia`, `emprego_artes`, `ex_aluno`, `proposta_remota`, `robos_na_fabrica`, `obra_parada`, `safra_recorde`, `bonus_do_banco`, `negocio_da_familia_quebra`, `vaga_na_empresa_dele`, `giz_do_proprio_bolso`, `vendas_recorde`, `turno_extra_na_fabrica`, `layoff_por_email`, `clientes_em_panico`, `pedreiro_vale_ouro`, `quebra_de_safra`, `cursinho_paga_bem`, `ferias_coletivas`, `acoes_da_startup`, `filho_quer_capital`, `royalties_secaram`, `construtora_quebrou`, `lista_dos_mais_ricos`, `trazer_a_copa`, `cura_de_doenca`, `programa_espacial`, `os_dois_lados`, `a_copa_chegou`, `resultado_da_pesquisa`, `lancamento`, `fundacao_premio`, `desvio_na_fundacao`, `ex_aluna_da_fundacao`, `hospital_da_fundacao`, `floresta_invadida`, `cozinha_da_fundacao`, `cpi_da_campanha`, `elefante_branco`, `patente_da_cura`, `nova_tentativa_da_pesquisa`, `asteroide_com_seu_nome`, `receita_no_seu_pe`, `segundo_foguete`, `taxar_grandes_fortunas`, `sequestro_frustrado`, `documentario`, `rival_bilionario`, `convite_para_ministro`, `herdeiros_de_olho`, `rua_com_seu_nome`, `abrir_capital`, `acionistas_furiosos`, `capa_de_revista`, `o_grupo_no_pib`, `choque_de_culturas`, `subsidiaria_esquecida`, `oferta_pela_subsidiaria`, `grupo_na_capa`, `fusao_de_iguais`, `presidente_pediu_as_contas`, `startup_dos_ex_funcionarios`, `carta_branca`, `tudo_pela_sua_mesa`, `quem_manda_se_voce_faltar`, `a_empresa_anda_sozinha`, `o_sindicato_dos_dez_mil`, `a_avenida_com_o_seu_nome`, `o_logo_no_aeroporto`, `o_ministro_liga`, `a_seguranca_da_lista`, `o_primeiro_bilhao`, `o_mais_rico_quer_a_sua_empresa`, `cobrir_a_tatuagem`, `aluguel_com_nome_sujo`, `celular_dos_pais`, `segredo_de_familia`, `filho_quer_curso_caro`, `filho_apresenta_namoro`, `filho_quer_trabalhar_na_empresa`, `sucessao_na_empresa`, `conselho_quer_ceo`, `caixa_sobrando`, `greve_do_piso`, `imposto_do_ano`, `receita_recorde`, `etiqueta_real`, `internato_real`, `paparazzi_real`, `casamento_real`, `assinatura_real`, `mordomias_reais`, `jubileu`, `conta_na_suica`, `protesto_na_praca`, `general_ambicioso`, `eleicao_de_fachada`, `teste_por_indicacao`, `bola_autografada`, `peneira_do_sobrenome`, `cargo_no_gabinete`, `operacao_no_gabinete`, `assumir_a_fazenda`, `picadeiro`, `circo_vai_embora`, `naturalizacao`, `escola_militar`, `anos_depois_do_poder`, `tribunal_internacional`, `conselho_dos_generais`, `acusado_de_nepotismo`, `vida_depois_da_coroa`, `o_preco_remarcado`, `a_impressora_ligada`, `o_credito_sumiu`, `plantao_que_nao_acaba`, `paciente_famoso`, `cliente_duvidoso`, `cliente_preso`, `caso_do_poderoso`, `deploy_de_sexta`, `proposta_em_dolar`, `aluno_impossivel`, `pane_no_voo`, `final_da_copa`, `turne_nacional`, `livro_viralizou`, `critico_no_salao`, `cliente_perdeu_tudo`, `noite_de_corridas`, `obra_atrasada`, `promocao_em_outra_cidade`, `contrato_publicitario`, `fa_obcecado`, `guerra_de_precos`, `concorrente_quebrou`, `a_parcela_do_banco`, `faltou_gente`, `vista_da_cobertura`, `mansao_vazia`, `shopping_lotado`, `safra_ou_geada`, `ilha_particular`, `carro_de_luxo_na_rua`, `helicoptero_no_teto`, `festa_no_iate`, `jatinho_para_onde`, `leilao_da_obra`, `cavalo_campeao`, `dono_do_clube`, `exportacao_bate_recorde`, `sancao_parou_o_porto`, `ameaca_de_sancao`, `guerra_comercial`, `importado_invadiu`, `a_opa_da_rival`, `a_opa_do_fundo`, `juros_altos_na_fatura`, `divida_publica_assusta`, `oposicao_na_tv`, `ministro_pede_ajuste`, `violencia_vira_manchete`, `greve_geral`, `bonanca_no_governo`, `decreto_da_economia`, `crise_internacional`, `regra_sob_medida`, `escandalo_do_lobby`, `cade_investiga`, `jornal_e_o_aliado`, `o_bicho_herdeiro`, `o_cartel_vazou`, `o_rival_quer_comprar`, `o_processo_da_marca`, `ficar_no_poder`, `tomar_o_poder`, `restaurar_a_monarquia`
- **Na beira (as 20 que menos aparecem, em vidas de 10000):** `o_grupo_no_pib` 1 · `desvio_na_fundacao` 2 · `segundo_foguete` 2 · `conta_na_suica` 2 · `a_opa_da_rival` 2 · `caramelo_envelhece` 3 · `contaram_da_divida` 3 · `a_promessa_cobrada` 3 · `fundacao_premio` 3 · `asteroide_com_seu_nome` 3 · `herdeiros_de_olho` 3 · `subsidiaria_esquecida` 3 · `sucessao_na_empresa` 3 · `ilha_particular` 3 · `dono_do_clube` 3 · `lancamento` 4 · `patente_da_cura` 4 · `convite_para_ministro` 4 · `capa_de_revista` 4 · `fusao_de_iguais` 4
- **Apresentados por vida:** 62,5 · **com causa anterior (cadeia):** 88,5 · **maior distância causa→consequência:** 48,4 anos em média
- **Vidas com 3 pontos de virada no cartão:** 99,8%

<details><summary>Frequência de cada storylet (% das vidas em que aparece)</summary>

| Storylet | Tipo | Vidas |
|---|---|---|
| `o_que_voce_quer_da_vida` | evento | 99,7% |
| `primeiro_dia_escola` | evento | 99,4% |
| `namoro` | evento | 99,0% |
| `luto` | npc | 94,2% |
| `enem` | evento | 90,4% |
| `trabalho_grande` | acao | 73,5% |
| `o_sonho_que_ficou` | evento | 72,6% |
| `programa_junto` | acao | 70,1% |
| `casamento_do_irmao` | evento | 67,5% |
| `primeiro_voto` | evento | 66,2% |
| `aposentadoria` | evento | 65,5% |
| `curso_online` | acao | 63,7% |
| `bico_adulto` | acao | 62,3% |
| `correr_no_quintal` | acao | 60,5% |
| `ler_gibi` | acao | 57,6% |
| `parquinho` | acao | 57,5% |
| `formatura` | evento | 55,8% |
| `tocar_empresa` | acao | 54,4% |
| `almoco_domingo` | acao | 54,4% |
| `o_que_voce_quer_do_amor` | evento | 53,1% |
| `irmao_nasce` | evento | 53,0% |
| `conversar_de_verdade` | acao | 52,5% |
| `padrinho_do_sobrinho` | evento | 51,8% |
| `cuidar_da_doenca` | npc | 50,7% |
| `saudade_de_voce` | npc | 50,4% |
| `mochilao` | acao | 49,4% |
| `avo_mesada_escondida` | npc | 49,1% |
| `perdeu_emprego_na_crise` | npc | 48,6% |
| `presente_certo` | acao | 47,5% |
| `dizer_umas_verdades` | acao | 46,9% |
| `pedir_conselho` | acao | 46,9% |
| `ligar_amigo` | acao | 46,5% |
| `visitar_familia` | acao | 46,2% |
| `oferecer_ajuda` | acao | 46,1% |
| `eleicao_geral` | evento | 42,8% |
| `doente_crianca` | npc | 41,8% |
| `primeiro_emprego` | evento | 41,8% |
| `demissao` | evento | 41,6% |
| `pos_graduacao` | acao | 41,5% |
| `paquerar` | acao | 41,5% |
| `filho_adolescente` | evento | 41,5% |
| `pedir_um_pix` | acao | 41,0% |
| `estudar_concurso` | acao | 40,5% |
| `academia` | acao | 40,2% |
| `baile_terceira_idade` | acao | 39,5% |
| `namoro_esfriou` | evento | 39,4% |
| `pedir_emprestado` | acao | 39,0% |
| `caminhada` | acao | 38,7% |
| `reclama_que_voce_sumiu` | npc | 38,6% |
| `vontade_ver_o_mar` | npc | 37,7% |
| `esperou_por_voce` | npc | 37,6% |
| `ouvir_historia` | acao | 35,6% |
| `estudar_escola` | acao | 35,4% |
| `briga_com_o_irmao` | evento | 35,3% |
| `filho_formatura` | evento | 34,6% |
| `ler_livros` | acao | 34,6% |
| `vontade_de_um_bicho` | npc | 33,4% |
| `hidro_com_a_turma` | acao | 33,2% |
| `rabiscar_parede` | acao | 33,2% |
| `correr` | acao | 33,0% |
| `estudar_enem` | acao | 32,0% |
| `viagem_la_para_fora` | evento | 31,8% |
| `perguntar_porque` | acao | 31,7% |
| `cupido_do_irmao` | acao | 31,1% |
| `videogame_do_amigo` | acao | 31,0% |
| `balde_da_pracinha` | evento | 30,7% |
| `creche_ou_vo` | evento | 30,4% |
| `estudar_faculdade` | acao | 29,8% |
| `role` | acao | 29,8% |
| `bullying_recreio` | evento | 29,7% |
| `falando_bem_de_voce` | npc | 29,7% |
| `pedir_desculpas` | acao | 29,5% |
| `estudar_tabuada` | acao | 29,2% |
| `cuidar_de_doente` | acao | 29,1% |
| `check_up` | acao | 28,9% |
| `guardar_dinheiro` | acao | 28,8% |
| `primeiro_investimento` | evento | 28,5% |
| `natacao_no_clube` | acao | 28,4% |
| `ajudar_em_casa` | acao | 28,4% |
| `pre_escola` | evento | 28,1% |
| `a_crise_dos_cinquenta` | evento | 28,0% |
| `bilhete_carinhoso` | npc | 27,2% |
| `amigo_em_apuros` | npc | 27,1% |
| `acidente_em_casa` | evento | 27,0% |
| `vontade_viagem_com_amigo` | npc | 26,6% |
| `piada_no_grupo` | npc | 26,2% |
| `encontro` | acao | 25,7% |
| `pelada` | acao | 25,3% |
| `festa_da_cidade` | acao | 25,0% |
| `visitar_o_tumulo` | acao | 24,8% |
| `socorro_com_as_criancas` | acao | 24,7% |
| `show_no_estadio` | acao | 24,5% |
| `perdeu_aniversario` | npc | 24,3% |
| `copa_do_mundo` | evento | 24,1% |
| `viagem_realizada` | evento | 24,1% |
| `amor_quer_casar` | npc | 23,8% |
| `vontade_voltar_a_terra` | npc | 23,6% |
| `cachorro_caramelo` | evento | 23,5% |
| `festa_80` | evento | 23,3% |
| `historias_ou_telas` | evento | 23,3% |
| `e_agora` | evento | 22,8% |
| `empresa_quebrou` | evento | 22,7% |
| `vacina_no_posto` | evento | 22,5% |
| `bico_adolescente` | acao | 22,4% |
| `primeiro_celular` | evento | 22,1% |
| `curso_nota_alta` | evento | 22,1% |
| `investir_tesouro` | acao | 21,9% |
| `rebalancear` | acao | 21,7% |
| `primeiro_beijo` | evento | 21,7% |
| `avo_conta_historias` | npc | 21,3% |
| `viagem_dos_sonhos` | evento | 21,1% |
| `festa_junina` | evento | 21,0% |
| `esporte_depois_da_aula` | evento | 20,8% |
| `cursinho_pago` | acao | 20,5% |
| `casamento` | npc | 20,4% |
| `cozinhar_com_a_avo` | acao | 20,2% |
| `o_primeiro_palco` | evento | 20,1% |
| `previdencia` | acao | 20,0% |
| `tentar_um_filho` | acao | 20,0% |
| `futebol_de_varzea` | acao | 19,9% |
| `colesterol_alto` | evento | 19,7% |
| `festa_tema` | evento | 19,5% |
| `emprego_saude` | evento | 19,2% |
| `banda_garagem` | evento | 19,1% |
| `tempo_com_amor` | acao | 19,1% |
| `hora_extra` | acao | 19,1% |
| `cortar_gastos` | acao | 18,6% |
| `amigo_pede_dinheiro` | evento | 18,5% |
| `primeira_palavra` | evento | 18,3% |
| `pisa_em_ovos` | npc | 18,2% |
| `voltar_a_estudar` | acao | 18,0% |
| `corte_de_salario` | evento | 17,9% |
| `golpe_pix` | evento | 17,6% |
| `viajar_com_o_amigo` | acao | 17,6% |
| `vender_doce` | acao | 17,5% |
| `pai_ausente_volta` | npc | 17,2% |
| `oportunidade_de_negocio` | evento | 17,2% |
| `o_bebe_chegou` | evento | 17,1% |
| `mesada` | evento | 17,1% |
| `doar_sangue` | evento | 17,1% |
| `feira_ciencias` | evento | 17,0% |
| `carro` | evento | 17,0% |
| `investimento_furado` | evento | 17,0% |
| `filho` | npc | 16,9% |
| `salario_em_dolar` | evento | 16,8% |
| `bet` | evento | 16,4% |
| `largar_tudo` | evento | 15,9% |
| `pelada_de_quinta` | evento | 15,8% |
| `mais_um_filho` | npc | 15,8% |
| `entregas` | acao | 15,7% |
| `a_maior_empresa_na_cidade` | evento | 15,7% |
| `o_mais_rico_na_tv` | evento | 15,4% |
| `curso_nota_media` | evento | 15,4% |
| `criptomoeda` | evento | 15,1% |
| `tempo_com_filho` | acao | 15,1% |
| `ingles_crianca` | acao | 15,0% |
| `a_festa_escondida` | evento | 15,0% |
| `catapora` | evento | 14,9% |
| `vape_festa` | evento | 14,8% |
| `vontade_ver_o_neto` | npc | 14,5% |
| `crise_la_fora` | evento | 14,4% |
| `casa_dos_pais` | evento | 14,2% |
| `data_da_partida` | evento | 14,1% |
| `tatuagem` | evento | 14,1% |
| `subir_de_padrao` | evento | 14,0% |
| `orgulho_da_formatura` | npc | 14,0% |
| `filho_desenho` | npc | 14,0% |
| `pede_ajuda` | npc | 13,9% |
| `reforma_da_casa` | evento | 13,8% |
| `desempregado` | evento | 13,6% |
| `ciumes_do_irmao` | evento | 13,6% |
| `vizinho_barulhento` | evento | 13,5% |
| `sao_joao` | acao | 13,5% |
| `hobby_horta` | evento | 13,4% |
| `fome_no_fim_do_mes` | evento | 13,2% |
| `vaquinha_do_vizinho` | evento | 13,2% |
| `ceia_de_natal` | evento | 13,2% |
| `proposta_na_expansao` | evento | 13,1% |
| `sair_de_casa` | evento | 12,9% |
| `bolao_do_trabalho` | evento | 12,9% |
| `fila_de_pedidos` | evento | 12,7% |
| `pensar_em_adotar` | evento | 12,7% |
| `reencontro_da_turma` | evento | 12,6% |
| `leu_antes_dos_colegas` | evento | 12,4% |
| `praia` | acao | 12,1% |
| `amigo_devolve` | npc | 11,9% |
| `juros_compostos` | evento | 11,9% |
| `heranca_do_tio` | evento | 11,9% |
| `pede_um_favor_a_voce` | npc | 11,8% |
| `assalto_na_rua` | evento | 11,8% |
| `surpresa_do_amor` | npc | 11,7% |
| `balcao_negocio` | acao | 11,7% |
| `ceu_de_fumaca` | evento | 11,6% |
| `primeiro_cupom` | evento | 11,5% |
| `aula_de_musica` | evento | 11,4% |
| `irmao_mora_longe` | evento | 11,3% |
| `levar_ao_mar` | acao | 11,3% |
| `o_esquema_do_colega` | evento | 11,2% |
| `franquia` | evento | 11,1% |
| `bateu_o_carro` | evento | 11,0% |
| `chimarrao` | acao | 11,0% |
| `moeda_digital` | evento | 11,0% |
| `filho_imitacao` | npc | 11,0% |
| `cofrinho` | acao | 10,9% |
| `brigas_de_madrugada` | evento | 10,9% |
| `bloco_de_carnaval` | evento | 10,9% |
| `o_primeiro_comicio` | evento | 10,8% |
| `a_proposta_do_gestor` | npc | 10,8% |
| `a_vacina_no_posto` | evento | 10,7% |
| `mudar_para_a_praia` | evento | 10,7% |
| `fazenda_a_venda` | evento | 10,7% |
| `o_mapa_na_parede` | evento | 10,7% |
| `o_quarto_vazio` | evento | 10,4% |
| `carteira_da_diarista` | evento | 10,4% |
| `festa_de_sao_joao` | evento | 10,4% |
| `reencontro_amigo` | evento | 10,4% |
| `o_contrato_que_pode_tudo` | evento | 10,4% |
| `aniversario_da_infancia` | evento | 10,4% |
| `brincar_com_irmao_avo` | acao | 10,3% |
| `plano_de_negocios` | evento | 10,3% |
| `voltar_estudar` | evento | 10,2% |
| `concorrente_gigante` | evento | 10,1% |
| `baile_da_terceira_idade` | evento | 10,0% |
| `alavancagem` | evento | 10,0% |
| `hidroginastica` | evento | 9,9% |
| `casa_propria` | evento | 9,9% |
| `esporte_escola` | acao | 9,8% |
| `imovel_valorizou` | evento | 9,8% |
| `recomecar_amor` | acao | 9,7% |
| `imposto_baixo_sobrou` | evento | 9,7% |
| `feira_de_ciencias` | evento | 9,6% |
| `sovina_ou_sabio` | evento | 9,6% |
| `entregador_chuva` | evento | 9,5% |
| `mais_um_para_a_mesa` | evento | 9,5% |
| `casa_cheia` | evento | 9,5% |
| `quarto_dividido` | evento | 9,4% |
| `cirurgia_de_catarata` | evento | 9,4% |
| `separacao_dos_pais` | evento | 9,4% |
| `negocio_no_aperto` | evento | 9,3% |
| `comer_tudo` | acao | 9,3% |
| `cripto_fomo` | evento | 9,3% |
| `peneira` | evento | 9,3% |
| `pais_envelhece` | evento | 9,3% |
| `colo_da_avo` | acao | 9,2% |
| `reuniao_de_condominio` | evento | 9,2% |
| `brincar_com_o_pai` | acao | 9,1% |
| `casamento_na_igreja` | npc | 9,0% |
| `imposto_alto_no_contracheque` | evento | 9,0% |
| `brincar_na_rua` | acao | 9,0% |
| `boi_bumba` | acao | 9,0% |
| `escrever_memorias` | evento | 8,9% |
| `golpe_do_falso_neto` | evento | 8,8% |
| `maratona` | evento | 8,8% |
| `dolar_barato` | evento | 8,7% |
| `peito_chiando` | evento | 8,7% |
| `alugueis_dos_fundos` | evento | 8,7% |
| `produto_viralizou` | evento | 8,6% |
| `o_produto_envelheceu` | evento | 8,6% |
| `voce_mudou` | npc | 8,6% |
| `convite_do_luxo` | evento | 8,6% |
| `conteudo_extra` | acao | 8,5% |
| `convite_para_palestrar` | evento | 8,5% |
| `investimento_rotina` | evento | 8,4% |
| `multa_e_batida` | evento | 8,4% |
| `netos` | evento | 8,3% |
| `amor_piada_interna` | npc | 8,3% |
| `juros_baixos_euforia` | evento | 8,2% |
| `brincar_amigos` | acao | 8,1% |
| `irmao_mais_velho_defende` | evento | 8,1% |
| `faculdade_a_noite` | acao | 8,0% |
| `mudanca_de_escola` | evento | 8,0% |
| `passear_de_carrinho` | acao | 8,0% |
| `vaga_sobrando` | evento | 8,0% |
| `investidor_anjo` | evento | 7,8% |
| `casa_na_praia` | evento | 7,8% |
| `o_primeiro_da_familia` | evento | 7,8% |
| `dente_de_leite` | evento | 7,7% |
| `retirada_demais` | evento | 7,7% |
| `gerente_do_banco` | evento | 7,6% |
| `sabado_com_os_sobrinhos` | evento | 7,6% |
| `concurso_lotado` | evento | 7,6% |
| `o_natal_barulhento` | evento | 7,5% |
| `testamento` | evento | 7,5% |
| `o_video_que_viralizou` | evento | 7,5% |
| `tocar_no_bar` | acao | 7,5% |
| `bolsa_la_fora` | evento | 7,5% |
| `greve_dos_onibus` | evento | 7,4% |
| `cheia_do_rio` | evento | 7,4% |
| `seca_no_sertao` | evento | 7,4% |
| `promocao` | evento | 7,3% |
| `pular_corda` | acao | 7,3% |
| `ciume_do_bebe_novo` | evento | 7,2% |
| `vontade_casa_propria` | npc | 7,2% |
| `mensalidade_da_escola` | npc | 7,2% |
| `figurinha_repetida` | acao | 7,1% |
| `rua_tranquila` | evento | 7,1% |
| `compra_por_impulso` | evento | 7,1% |
| `remorso_aperta` | evento | 7,1% |
| `pobreza_na_porta` | evento | 7,1% |
| `bolsa_de_estudos` | evento | 7,1% |
| `soltar_pipa` | acao | 7,0% |
| `cartao_credito` | evento | 7,0% |
| `levar_a_terra_natal` | acao | 7,0% |
| `apartamento_na_planta` | evento | 7,0% |
| `emprestimo_ao_irmao` | evento | 7,0% |
| `fundo_da_familia` | npc | 7,0% |
| `parar_de_fumar` | acao | 7,0% |
| `a_foto_da_festa` | evento | 7,0% |
| `sorte_grande_imperio` | evento | 6,9% |
| `amor_proposta_fora` | npc | 6,9% |
| `separacao` | evento | 6,9% |
| `fugir_inflacao` | acao | 6,8% |
| `retiro_da_igreja` | evento | 6,8% |
| `nome_sujo` | evento | 6,8% |
| `ouvido_para_musica` | evento | 6,8% |
| `apagao_no_morro` | evento | 6,7% |
| `filho_nao_veio` | npc | 6,7% |
| `pedido_de_casamento` | acao | 6,7% |
| `queda` | evento | 6,6% |
| `bolsa_subiu_sem_voce` | evento | 6,6% |
| `o_padrinho_politico` | evento | 6,5% |
| `mae_quer_morar_junto` | npc | 6,4% |
| `propina_da_empreiteira` | evento | 6,4% |
| `assalto_no_onibus` | evento | 6,4% |
| `pedem_sua_opiniao` | evento | 6,3% |
| `irmao_doente` | evento | 6,3% |
| `o_debate_na_tv` | evento | 6,3% |
| `inquilino_dos_sonhos` | evento | 6,3% |
| `ressaca_do_mar` | evento | 6,3% |
| `consorcio` | evento | 6,2% |
| `o_convite_do_clube` | evento | 6,2% |
| `socio_sumiu` | evento | 6,2% |
| `olimpiada_matematica` | evento | 6,2% |
| `ponto_comercial` | evento | 6,2% |
| `vender_doce_nato` | acao | 6,0% |
| `pousada_na_praia` | evento | 6,0% |
| `briga_em_casa` | npc | 6,0% |
| `festival_do_boi` | evento | 5,9% |
| `idh_muito_alto` | evento | 5,9% |
| `juros_altos_rendendo` | evento | 5,9% |
| `cachoeira` | acao | 5,9% |
| `inquilino_sumiu` | evento | 5,7% |
| `a_volta_ao_mundo` | evento | 5,6% |
| `crise_40` | evento | 5,6% |
| `fiscalizacao` | evento | 5,6% |
| `geladeira_vazia` | evento | 5,6% |
| `a_engenheira_saiu` | evento | 5,6% |
| `chefe_novo` | evento | 5,6% |
| `estatua` | jogada | 5,5% |
| `desemprego_em_alta` | evento | 5,5% |
| `paquerar_timido` | acao | 5,5% |
| `faculdade_vida` | evento | 5,5% |
| `nao_acredita_mais` | npc | 5,5% |
| `primeiro_container` | evento | 5,5% |
| `dolar_disparou` | evento | 5,5% |
| `pede_emprestado_a_voce` | npc | 5,5% |
| `padrao_de_vida` | evento | 5,4% |
| `desigualdade_no_jornal` | evento | 5,4% |
| `o_partido_bate_na_porta` | evento | 5,4% |
| `operacao_policial` | evento | 5,3% |
| `aposentadoria_ativa` | evento | 5,3% |
| `ninguem_conhece` | evento | 5,3% |
| `noite_de_stand_up` | evento | 5,3% |
| `festa_sem_pais` | evento | 5,2% |
| `filho_saude_fragil` | npc | 5,2% |
| `apartamento_decorado` | evento | 5,2% |
| `edital_de_cultura` | evento | 5,2% |
| `merenda` | evento | 5,1% |
| `pais_na_crise` | npc | 5,1% |
| `o_dia_do_sonho_familia_grande` | evento | 5,0% |
| `a_oficina_prometida` | evento | 5,0% |
| `titulo_eleitor` | evento | 5,0% |
| `geada_no_sul` | evento | 4,9% |
| `mei_negocio` | evento | 4,9% |
| `herdeiro_gastao` | evento | 4,9% |
| `enchente_na_rua` | evento | 4,8% |
| `briga_dos_pais` | evento | 4,8% |
| `blitz_toda_noite` | evento | 4,8% |
| `votacao_polemica` | evento | 4,8% |
| `o_rival_levou_seu_gerente` | npc | 4,8% |
| `chefe_hora_extra` | npc | 4,8% |
| `cidadania_italiana` | evento | 4,7% |
| `sorte_grande_presidencia` | evento | 4,7% |
| `a_aposta_da_fortuna` | evento | 4,7% |
| `bolsa_derreteu` | evento | 4,7% |
| `vo_receita` | evento | 4,7% |
| `pescaria_no_pantanal` | evento | 4,6% |
| `atendimento_robo` | evento | 4,6% |
| `asma_na_educacao_fisica` | evento | 4,5% |
| `luto_do_bicho` | npc | 4,5% |
| `escola_publica_boa` | evento | 4,5% |
| `festa_surpresa` | evento | 4,5% |
| `curso_nota_baixa` | evento | 4,5% |
| `crise_no_setor` | evento | 4,4% |
| `cripto_disparou` | evento | 4,4% |
| `briga_na_cozinha` | evento | 4,3% |
| `amor_planilha` | npc | 4,3% |
| `academia_de_janeiro` | evento | 4,3% |
| `juros_altos` | evento | 4,3% |
| `idh_em_queda` | evento | 4,3% |
| `vo_partiu` | npc | 4,3% |
| `festa_do_seculo` | jogada | 4,3% |
| `amor_saude_fragil` | npc | 4,2% |
| `socio_da_patente` | evento | 4,2% |
| `aposentadoria_nao_da` | npc | 4,2% |
| `assembleia_do_predio` | evento | 4,2% |
| `chefe_injusto` | evento | 4,1% |
| `contas_do_milhao` | evento | 4,1% |
| `trabalho_do_pai` | acao | 4,1% |
| `chaves_do_apartamento` | evento | 4,1% |
| `festa_vazou` | evento | 4,1% |
| `adocao_chegou` | evento | 4,1% |
| `filho_primeiro_salario` | npc | 4,0% |
| `filho_cuida` | npc | 4,0% |
| `grupo_de_jovens` | evento | 4,0% |
| `sorte_grande_estrela` | evento | 3,9% |
| `escola_de_samba` | jogada | 3,9% |
| `pressao_alta` | evento | 3,9% |
| `estatua_pichada` | evento | 3,9% |
| `plantao_lotado` | evento | 3,9% |
| `proposta_de_compra` | evento | 3,9% |
| `um_bicho_para_o_filho` | acao | 3,8% |
| `auxilio_na_conta` | evento | 3,8% |
| `mutirao_de_cirurgias` | evento | 3,7% |
| `a_turne_ou_a_casa` | evento | 3,7% |
| `imovel_na_baixa` | evento | 3,7% |
| `obra_grande_no_norte` | evento | 3,6% |
| `excursao_ao_mar` | acao | 3,6% |
| `o_cracha_guardado` | evento | 3,6% |
| `cripto_de_novo` | acao | 3,6% |
| `conselho_que_diz_nao` | jogada | 3,6% |
| `doenca_de_quem_ama` | evento | 3,6% |
| `comecar_terapia` | evento | 3,6% |
| `pescaria_no_rio` | evento | 3,5% |
| `bico_na_expansao` | evento | 3,5% |
| `o_restaurante_do_primeiro_encontro` | evento | 3,5% |
| `festival_lotado` | evento | 3,5% |
| `olimpiada` | acao | 3,5% |
| `amor_viaja_demais` | npc | 3,5% |
| `casamento_do_filho` | evento | 3,5% |
| `balcao_da_familia` | evento | 3,5% |
| `satelite_na_tv` | evento | 3,4% |
| `cobranca_de_notas` | npc | 3,4% |
| `a_aposta_escondida` | evento | 3,4% |
| `agro_na_cidade` | evento | 3,3% |
| `processo_trabalhista` | evento | 3,3% |
| `prova_concurso` | evento | 3,2% |
| `vicio_aposta` | evento | 3,2% |
| `family_office` | evento | 3,1% |
| `romance_no_trabalho` | evento | 3,1% |
| `cuidar_netos` | acao | 3,1% |
| `namorar_depois_dos_60` | evento | 3,1% |
| `marca_em_alta` | evento | 3,1% |
| `crise_de_ansiedade` | evento | 3,1% |
| `ajudar_na_roca` | acao | 3,1% |
| `blindar_contas` | acao | 3,1% |
| `inflacao_no_mercado` | evento | 3,1% |
| `o_lugar_que_voce_viu` | evento | 3,0% |
| `festa_de_15` | evento | 3,0% |
| `crescer_devagar` | evento | 3,0% |
| `cobranca_do_casamento` | npc | 3,0% |
| `a_crise_do_setimo_ano` | evento | 3,0% |
| `cidadania_do_bisavo` | evento | 3,0% |
| `concorrente_de_fora` | evento | 3,0% |
| `depois_do_cargo` | evento | 3,0% |
| `moto_na_chuva` | evento | 3,0% |
| `burnout_empresa` | evento | 3,0% |
| `filho_passou_longe` | npc | 2,9% |
| `heranca` | evento | 2,9% |
| `pais_separados_natal` | evento | 2,9% |
| `funcionario_genial` | evento | 2,9% |
| `clientes_sumiram` | evento | 2,9% |
| `setor_aquecido` | evento | 2,9% |
| `colega_rouba_ideia` | npc | 2,9% |
| `natal_com_politica` | evento | 2,9% |
| `ex_reencontro` | evento | 2,9% |
| `balcao_de_crianca` | evento | 2,9% |
| `greve_dos_professores` | evento | 2,9% |
| `ano_no_prejuizo` | evento | 2,9% |
| `vender_picole` | acao | 2,9% |
| `a_lista_da_revista` | evento | 2,8% |
| `o_dia_do_sonho_estrela` | evento | 2,8% |
| `clinica_particular_contrata` | evento | 2,8% |
| `a_divida_escondida` | evento | 2,8% |
| `shows_cancelados` | evento | 2,8% |
| `alguem_especial` | evento | 2,8% |
| `promessa_da_mae` | evento | 2,7% |
| `ex_nas_redes` | evento | 2,7% |
| `o_dia_do_sonho_amor_da_vida` | evento | 2,7% |
| `hospital_sem_insumo` | evento | 2,7% |
| `greve_do_servidor` | evento | 2,6% |
| `obra_ou_hospital` | evento | 2,6% |
| `viralizou` | evento | 2,6% |
| `terapia` | acao | 2,6% |
| `show_no_bar` | evento | 2,6% |
| `escolheu_bem` | npc | 2,6% |
| `enchente_na_cidade` | evento | 2,6% |
| `amigo_pede_de_novo` | npc | 2,5% |
| `pib_recorde` | evento | 2,5% |
| `confeitaria_da_vo` | evento | 2,5% |
| `cobra_voce` | npc | 2,5% |
| `o_que_pensa_de_voce` | npc | 2,5% |
| `cripto_derreteu` | evento | 2,4% |
| `filho_quer_carro` | evento | 2,4% |
| `aprovado_concurso_estudo` | evento | 2,4% |
| `joelho_da_pelada` | evento | 2,4% |
| `sociedade_amigo` | evento | 2,3% |
| `duas_empresas_uma_agenda` | evento | 2,3% |
| `posto_que_funciona` | evento | 2,3% |
| `colega_happy_hour` | npc | 2,3% |
| `tentacao_no_trabalho` | evento | 2,3% |
| `o_dono_quebrado_pede_emprego` | npc | 2,3% |
| `confessar_o_esquema` | acao | 2,2% |
| `mutirao_da_laje` | evento | 2,2% |
| `a_rede_na_varanda_dos_outros` | evento | 2,2% |
| `depois_da_venda` | evento | 2,2% |
| `surto_no_bairro` | evento | 2,2% |
| `convite_igreja` | npc | 2,1% |
| `convite_para_candidatura` | evento | 2,1% |
| `amigo_muda_de_cidade` | npc | 2,1% |
| `tarifa_do_app` | evento | 2,1% |
| `la_fora_comprando` | evento | 2,1% |
| `ex_namora_amigo` | evento | 2,1% |
| `piramide_no_grupo` | npc | 2,1% |
| `birra_no_mercado` | evento | 2,0% |
| `colega_de_licenca` | evento | 2,0% |
| `este_e_o_ano` | evento | 2,0% |
| `crianca_ansiosa` | evento | 2,0% |
| `so_aparece_por_dinheiro` | npc | 2,0% |
| `bater_o_pe_com_o_chefe` | evento | 2,0% |
| `olimpiada_do_instituto` | evento | 2,0% |
| `cursinho_comunitario` | evento | 2,0% |
| `qualidade_premiada` | evento | 2,0% |
| `festa_surpresa_para` | npc | 2,0% |
| `conselho_de_fachada` | evento | 2,0% |
| `chantagem_do_esquema` | npc | 1,9% |
| `fila_do_posto` | evento | 1,9% |
| `missa_em_familia` | acao | 1,9% |
| `assumir_negocio` | evento | 1,9% |
| `a_tregua_do_rival` | npc | 1,9% |
| `irmao_desempregado` | npc | 1,9% |
| `primeiro_funcionario` | evento | 1,9% |
| `fim_do_amor` | npc | 1,9% |
| `os_amigos_de_antes` | evento | 1,9% |
| `bancar_quem_sai` | jogada | 1,9% |
| `o_jantar_dos_ricos` | evento | 1,9% |
| `ferias_do_dono` | evento | 1,9% |
| `escola_integral` | evento | 1,9% |
| `fiador` | npc | 1,8% |
| `fundacao_com_seu_nome` | evento | 1,8% |
| `vereador` | evento | 1,8% |
| `acordo_abriu_mercado` | evento | 1,8% |
| `apresentacao_para_a_diretoria` | evento | 1,8% |
| `o_rival_na_festa` | npc | 1,8% |
| `contaram_do_esquema` | evento | 1,7% |
| `programa_de_moradia` | evento | 1,7% |
| `presidir_cpi` | evento | 1,7% |
| `vaga_na_capital` | evento | 1,7% |
| `imposto_sobre_fortunas` | evento | 1,7% |
| `seguranca_particular` | evento | 1,7% |
| `arrojado_na_queda` | evento | 1,7% |
| `joias_no_cofre` | evento | 1,7% |
| `irmaos_brigam` | evento | 1,6% |
| `saudade_de_la` | evento | 1,6% |
| `apuracao_do_carnaval` | evento | 1,6% |
| `emprego_tecnologia` | evento | 1,6% |
| `reajuste_dos_servidores` | evento | 1,6% |
| `importado_ficou_caro` | evento | 1,6% |
| `tentar_outra_cidade` | evento | 1,6% |
| `tosse_cronica` | evento | 1,6% |
| `expandir_na_alta` | evento | 1,6% |
| `governo_que_voce_elegeu_frente_popular` | evento | 1,6% |
| `mural_de_problemas` | jogada | 1,6% |
| `carreira_futebol` | evento | 1,5% |
| `estrutura_parada` | evento | 1,5% |
| `cobranca_da_magoa` | npc | 1,5% |
| `colega_cobre_voce` | npc | 1,5% |
| `gorjeta_boa` | evento | 1,5% |
| `passear_pet` | acao | 1,5% |
| `plano_de_saude_subiu` | evento | 1,5% |
| `ramo_em_crise` | evento | 1,5% |
| `ajudar_na_coleta` | evento | 1,4% |
| `proposta_sao_paulo` | evento | 1,4% |
| `emprego_educacao` | evento | 1,4% |
| `as_bodas` | evento | 1,4% |
| `carregar_a_geladeira` | evento | 1,4% |
| `compativel_para_medula` | evento | 1,4% |
| `voltar_com_o_ex` | npc | 1,4% |
| `pai_namorando_de_novo` | npc | 1,4% |
| `ex_casou` | npc | 1,4% |
| `intercambio_pago` | evento | 1,4% |
| `aposentado_quer_ajudar_na_empresa` | npc | 1,4% |
| `amor_paga_a_conta` | npc | 1,3% |
| `a_licitacao` | evento | 1,3% |
| `cupula_la_fora` | evento | 1,3% |
| `emprestimo_de_volta` | evento | 1,3% |
| `salario_parcelado` | evento | 1,3% |
| `sucessao_coroa` | evento | 1,3% |
| `filho_cuida_de_voce` | npc | 1,3% |
| `pix_para_a_cidade` | jogada | 1,3% |
| `amor_quer_mudar_de_carreira` | npc | 1,3% |
| `mae_quer_voltar_a_trabalhar` | evento | 1,2% |
| `ainda_mora_com_pais` | evento | 1,2% |
| `dolar_virou_salario` | evento | 1,2% |
| `amigo_lembra_zoeira` | npc | 1,2% |
| `equipe_para_desmontar` | jogada | 1,2% |
| `convite_do_partido` | evento | 1,2% |
| `rompimento` | npc | 1,2% |
| `obra_do_predio` | evento | 1,2% |
| `faculdade_depois_dos_60` | npc | 1,2% |
| `sair_de_casa_cedo` | evento | 1,2% |
| `setor_afundou` | evento | 1,2% |
| `embaixador_pede` | evento | 1,2% |
| `nega_ajuda` | npc | 1,2% |
| `ex_saudade_de_quem_foi` | evento | 1,2% |
| `rodada_grande` | evento | 1,2% |
| `a_conversa_que_faltava` | npc | 1,2% |
| `o_primeiro_neto` | evento | 1,2% |
| `foto_de_campanha` | evento | 1,2% |
| `o_irmao_viu` | npc | 1,2% |
| `preco_do_pao` | evento | 1,1% |
| `sucessao_regime` | evento | 1,1% |
| `padrao_aperta` | evento | 1,1% |
| `gravidez_surpresa` | npc | 1,1% |
| `amigo_sumiu_e_voltou` | npc | 1,1% |
| `frete_sumiu` | evento | 1,1% |
| `reforma_sem_fim` | evento | 1,1% |
| `fila_do_emprego` | evento | 1,1% |
| `briga_por_heranca` | evento | 1,1% |
| `o_conselho_vetou` | evento | 1,1% |
| `volta_terra` | evento | 1,0% |
| `o_recall` | evento | 1,0% |
| `vida_depois_da_condenacao` | evento | 1,0% |
| `oferece_ajuda` | npc | 1,0% |
| `ano_de_prejuizo` | evento | 1,0% |
| `estatua_derrubada` | evento | 1,0% |
| `carona_de_madrugada` | npc | 1,0% |
| `formatura_tardia` | evento | 1,0% |
| `bolsa_de_iniciacao` | evento | 1,0% |
| `ferias_com_a_familia_do_amor` | npc | 1,0% |
| `queda_do_cargo` | evento | 1,0% |
| `reencontro_paixao` | evento | 0,9% |
| `casamento_dos_outros` | evento | 0,9% |
| `o_conselho_te_chama` | evento | 0,9% |
| `tornar_se_dispensavel` | jogada | 0,9% |
| `lesao_grave` | evento | 0,9% |
| `visitar_de_longe` | acao | 0,9% |
| `ex_liga_de_madrugada` | npc | 0,9% |
| `renegociar_divida` | evento | 0,9% |
| `mesa_cheia` | evento | 0,9% |
| `aniversario_de_gemeos` | evento | 0,9% |
| `depois_do_calote` | evento | 0,9% |
| `cancelado` | evento | 0,9% |
| `irmao_aposentou` | evento | 0,8% |
| `happy_hour` | acao | 0,8% |
| `ocorrencia_perigosa` | evento | 0,8% |
| `governo_que_voce_elegeu_centrao` | evento | 0,8% |
| `familia_descobre_o_testamento` | evento | 0,8% |
| `vontade_festa_de_80` | npc | 0,8% |
| `cara_de_comercial` | evento | 0,8% |
| `time_a_venda` | evento | 0,8% |
| `solucao_inesperada` | evento | 0,8% |
| `dizimo` | evento | 0,8% |
| `governo_que_voce_elegeu_alianca_da_ordem` | evento | 0,8% |
| `black_friday` | evento | 0,8% |
| `bancar_presidente` | jogada | 0,8% |
| `cobranca_do_filho` | npc | 0,8% |
| `o_ex_quer_um_cafe` | npc | 0,8% |
| `safra_da_fazenda` | evento | 0,8% |
| `a_empresa_sem_voce` | evento | 0,8% |
| `mais_uma_mudanca` | evento | 0,8% |
| `concorrente_nova` | evento | 0,8% |
| `montadora_vai_fechar` | evento | 0,7% |
| `cobranca_no_telefone` | evento | 0,7% |
| `proposta_da_europa` | evento | 0,7% |
| `fim_de_semana_no_sitio` | evento | 0,7% |
| `desfile_das_campeas` | evento | 0,7% |
| `greve_da_federal` | evento | 0,7% |
| `recaida_cigarro` | evento | 0,7% |
| `trator_aos_dez` | evento | 0,7% |
| `segundo_carro` | evento | 0,7% |
| `fundacao` | jogada | 0,7% |
| `convite_para_o_palco_grande` | evento | 0,7% |
| `nao_para_quieto` | evento | 0,7% |
| `ex_cobra` | npc | 0,7% |
| `doar_em_vida` | evento | 0,7% |
| `apartamento_de_presente` | evento | 0,7% |
| `chefe_amigo` | evento | 0,7% |
| `grade_na_janela` | evento | 0,7% |
| `governo_que_voce_elegeu_bloco_liberal` | evento | 0,7% |
| `a_auditoria` | evento | 0,7% |
| `acampamento_na_porta` | evento | 0,7% |
| `set_de_gravacao` | evento | 0,7% |
| `feriado_na_praia` | evento | 0,7% |
| `bodas_de_prata` | evento | 0,6% |
| `feirao_limpa_nome` | evento | 0,6% |
| `hit_viral` | evento | 0,6% |
| `protesto_na_avenida` | evento | 0,6% |
| `desfile_de_sete_de_setembro` | evento | 0,6% |
| `fronteira_fechada` | evento | 0,6% |
| `filho_parou_de_contar` | npc | 0,6% |
| `calote_no_noticiario` | evento | 0,6% |
| `noite_da_apuracao` | evento | 0,6% |
| `netos_nas_ferias` | evento | 0,6% |
| `favor_do_presidente` | evento | 0,6% |
| `paparazzi` | evento | 0,6% |
| `o_mural_do_boton` | evento | 0,6% |
| `amigo_ficou_rico` | npc | 0,6% |
| `dez_anos_de_empresa` | evento | 0,6% |
| `tradutor_da_familia` | evento | 0,6% |
| `papel_da_vida` | evento | 0,5% |
| `amor_desconfia` | npc | 0,5% |
| `a_convocacao` | evento | 0,5% |
| `tocar_o_negocio` | acao | 0,5% |
| `jantar_esfriou` | npc | 0,5% |
| `holding_da_familia` | evento | 0,5% |
| `ex_internado` | evento | 0,5% |
| `infancia_no_palacio` | evento | 0,5% |
| `lembranca_primeiro_amor` | evento | 0,5% |
| `filial_fechando` | evento | 0,5% |
| `fazer_as_pazes` | acao | 0,5% |
| `filho_briga_na_escola` | npc | 0,5% |
| `robos_na_fabrica` | evento | 0,5% |
| `contrato_publicitario` | evento | 0,5% |
| `rebaixamento` | evento | 0,5% |
| `acoes_da_startup` | evento | 0,5% |
| `homenagem_no_trabalho` | evento | 0,5% |
| `o_primeiro_bilhao` | evento | 0,5% |
| `divida_publica_assusta` | evento | 0,5% |
| `o_caso_vem_a_tona` | evento | 0,5% |
| `amor_quadro_de_tarefas` | npc | 0,4% |
| `a_capa_da_revista` | evento | 0,4% |
| `rua_contra_a_taxa_da_coroa` | evento | 0,4% |
| `guerra_comercial` | evento | 0,4% |
| `despejo` | evento | 0,4% |
| `construtora_quebrou` | evento | 0,4% |
| `cozinha_da_fundacao` | evento | 0,4% |
| `ajudar_com_a_casa` | acao | 0,4% |
| `o_dia_do_sonho_presidencia` | evento | 0,4% |
| `obra_atrasada` | evento | 0,4% |
| `o_seu_sonho_nas_maos` | evento | 0,4% |
| `emprego_artes` | evento | 0,4% |
| `cobrar_divida` | acao | 0,4% |
| `emprego_negocios` | evento | 0,4% |
| `obra_parada` | evento | 0,4% |
| `layoff_por_email` | evento | 0,4% |
| `lista_dos_mais_ricos` | evento | 0,4% |
| `tomar_o_poder` | jogada | 0,4% |
| `planilha_das_dividas` | evento | 0,4% |
| `racionamento` | evento | 0,4% |
| `o_mais_rico_quer_a_sua_empresa` | evento | 0,4% |
| `regra_sob_medida` | evento | 0,4% |
| `briga_de_casal` | npc | 0,4% |
| `guerra_na_escola` | evento | 0,4% |
| `segredo_de_familia` | npc | 0,4% |
| `critico_no_salao` | evento | 0,4% |
| `exportacao_bate_recorde` | evento | 0,4% |
| `desabafar_o_caso` | acao | 0,4% |
| `vaga_no_agro` | evento | 0,4% |
| `filho_apresenta_namoro` | npc | 0,4% |
| `turne_nacional` | evento | 0,4% |
| `ameaca_de_sancao` | evento | 0,4% |
| `treinar_no_clube` | acao | 0,4% |
| `mestrado_fora` | evento | 0,4% |
| `vendas_recorde` | evento | 0,4% |
| `peneira_do_sobrenome` | evento | 0,4% |
| `a_parcela_do_banco` | evento | 0,4% |
| `a_baba_foi_embora` | evento | 0,4% |
| `vaga_na_empresa_dele` | npc | 0,4% |
| `bola_autografada` | evento | 0,4% |
| `proposta_em_dolar` | evento | 0,4% |
| `quebra_de_safra` | evento | 0,4% |
| `juros_altos_na_fatura` | evento | 0,4% |
| `intercambio` | evento | 0,3% |
| `o_laboratorio_apaga_a_luz` | evento | 0,3% |
| `o_bicho_herdeiro` | evento | 0,3% |
| `quartel_sem_verba` | evento | 0,3% |
| `aperto_do_mes` | evento | 0,3% |
| `startup_dos_ex_funcionarios` | evento | 0,3% |
| `celular_dos_pais` | npc | 0,3% |
| `picadeiro` | evento | 0,3% |
| `a_conta_da_coroa` | evento | 0,3% |
| `confessar_o_caso` | acao | 0,3% |
| `pedreiro_vale_ouro` | evento | 0,3% |
| `filho_quer_trabalhar_na_empresa` | npc | 0,3% |
| `sancao_parou_o_porto` | evento | 0,3% |
| `burnout` | evento | 0,3% |
| `segunda_chance` | npc | 0,3% |
| `aluguel_caro` | evento | 0,3% |
| `choque_de_culturas` | evento | 0,3% |
| `aluguel_com_nome_sujo` | evento | 0,3% |
| `concorrente_quebrou` | evento | 0,3% |
| `carro_de_presente` | evento | 0,3% |
| `a_seguranca_da_lista` | evento | 0,3% |
| `a_impressora_ligada` | evento | 0,3% |
| `livro_viralizou` | evento | 0,3% |
| `escandalo_do_lobby` | evento | 0,3% |
| `filho_quer_capital` | npc | 0,3% |
| `etiqueta_real` | evento | 0,3% |
| `internato_real` | evento | 0,3% |
| `faltou_gente` | evento | 0,3% |
| `cavalo_campeao` | evento | 0,3% |
| `o_dia_do_sonho_imperio` | evento | 0,3% |
| `assinatura_real` | evento | 0,3% |
| `violencia_vira_manchete` | evento | 0,3% |
| `transito_de_sp` | evento | 0,3% |
| `mordomias_reais` | evento | 0,3% |
| `final_da_copa` | evento | 0,3% |
| `renegociar_cartao` | acao | 0,3% |
| `filho_quer_curso_caro` | npc | 0,3% |
| `caixa_sobrando` | evento | 0,3% |
| `o_preco_remarcado` | evento | 0,3% |
| `fa_obcecado` | evento | 0,3% |
| `o_cartel_vazou` | evento | 0,3% |
| `chefe_elogia` | npc | 0,2% |
| `as_criancas_perguntam` | npc | 0,2% |
| `estagio_do_pai` | evento | 0,2% |
| `negocio_da_familia_quebra` | evento | 0,2% |
| `royalties_secaram` | evento | 0,2% |
| `irmao_separou` | npc | 0,2% |
| `concurso_em_brasilia` | evento | 0,2% |
| `trazer_a_copa` | jogada | 0,2% |
| `deploy_de_sexta` | evento | 0,2% |
| `carro_de_luxo_na_rua` | evento | 0,2% |
| `ministro_pede_ajuste` | evento | 0,2% |
| `greve_geral` | evento | 0,2% |
| `pais_envelhecem` | npc | 0,2% |
| `ferias_coletivas` | evento | 0,2% |
| `o_ministro_liga` | evento | 0,2% |
| `cargo_no_gabinete` | evento | 0,2% |
| `o_credito_sumiu` | evento | 0,2% |
| `pane_no_voo` | evento | 0,2% |
| `promocao_em_outra_cidade` | evento | 0,2% |
| `o_rival_quer_comprar` | npc | 0,2% |
| `filho_hamburgueria` | npc | 0,2% |
| `festa_de_80` | acao | 0,2% |
| `contaram_do_caso` | evento | 0,2% |
| `oferta_pela_subsidiaria` | evento | 0,2% |
| `plantao_que_nao_acaba` | evento | 0,2% |
| `noite_de_corridas` | evento | 0,2% |
| `filho_adolescente_porta` | npc | 0,2% |
| `contaram_da_festa` | evento | 0,2% |
| `o_neto_no_fim_de_semana` | evento | 0,2% |
| `vestibular_preparado` | evento | 0,2% |
| `turno_extra_na_fabrica` | evento | 0,2% |
| `rua_com_seu_nome` | evento | 0,2% |
| `operacao_no_gabinete` | evento | 0,2% |
| `padrinho_casamento` | npc | 0,2% |
| `amor_sempre_trabalhando` | npc | 0,2% |
| `filho_foi_embora` | npc | 0,2% |
| `fabrica_de_municao` | evento | 0,2% |
| `a_avenida_com_o_seu_nome` | evento | 0,2% |
| `jubileu` | evento | 0,2% |
| `circo_vai_embora` | evento | 0,2% |
| `vista_da_cobertura` | evento | 0,2% |
| `pressao_carreira` | npc | 0,2% |
| `filho_convocado` | evento | 0,2% |
| `edital_da_ciencia` | evento | 0,2% |
| `assumir_a_fazenda` | evento | 0,2% |
| `safra_ou_geada` | evento | 0,2% |
| `chefe_magoado_cobra` | npc | 0,2% |
| `imposto_do_ano` | evento | 0,2% |
| `protesto_na_praca` | evento | 0,2% |
| `filho_planilha_da_velhice` | npc | 0,1% |
| `confessar_a_divida` | acao | 0,1% |
| `proposta_pelo_negocio` | evento | 0,1% |
| `proposta_remota` | evento | 0,1% |
| `os_dois_lados` | evento | 0,1% |
| `general_ambicioso` | evento | 0,1% |
| `naturalizacao` | evento | 0,1% |
| `mansao_vazia` | evento | 0,1% |
| `oposicao_na_tv` | evento | 0,1% |
| `o_processo_da_marca` | npc | 0,1% |
| `o_preco_do_imperio` | evento | 0,1% |
| `emprego_engenharia` | evento | 0,1% |
| `giz_do_proprio_bolso` | evento | 0,1% |
| `cura_de_doenca` | jogada | 0,1% |
| `tribunal_internacional` | evento | 0,1% |
| `pais_aposentados` | npc | 0,1% |
| `filho_pede_ajuda` | npc | 0,1% |
| `reencontro_amigo_brigado` | evento | 0,1% |
| `grupo_na_capa` | evento | 0,1% |
| `presidente_pediu_as_contas` | evento | 0,1% |
| `paciente_famoso` | evento | 0,1% |
| `crise_internacional` | evento | 0,1% |
| `fim_carreira` | evento | 0,1% |
| `amor_gastador` | npc | 0,1% |
| `devedor_some` | npc | 0,1% |
| `safra_recorde` | evento | 0,1% |
| `a_copa_chegou` | evento | 0,1% |
| `resultado_da_pesquisa` | evento | 0,1% |
| `receita_recorde` | evento | 0,1% |
| `leilao_da_obra` | evento | 0,1% |
| `chantagem_do_caso` | npc | 0,1% |
| `tentar_a_vida_na_europa` | evento | 0,1% |
| `cpi_da_campanha` | evento | 0,1% |
| `o_logo_no_aeroporto` | evento | 0,1% |
| `conselho_quer_ceo` | evento | 0,1% |
| `guerra_de_precos` | evento | 0,1% |
| `cade_investiga` | evento | 0,1% |
| `parcela_da_tv` | npc | 0,1% |
| `filho_distante` | npc | 0,1% |
| `amor_igreja` | npc | 0,1% |
| `a_divida_vem_a_tona` | evento | 0,1% |
| `ex_aluno` | evento | 0,1% |
| `floresta_invadida` | evento | 0,1% |
| `elefante_branco` | evento | 0,1% |
| `sequestro_frustrado` | evento | 0,1% |
| `rival_bilionario` | evento | 0,1% |
| `eleicao_de_fachada` | evento | 0,1% |
| `teste_por_indicacao` | evento | 0,1% |
| `conselho_dos_generais` | evento | 0,1% |
| `vida_depois_da_coroa` | evento | 0,1% |
| `a_opa_do_fundo` | evento | 0,1% |
| `jornal_e_o_aliado` | evento | 0,1% |
| `filho_missao` | npc | 0,1% |
| `o_veterano` | evento | 0,1% |
| `o_neto_pergunta_do_sonho` | evento | 0,1% |
| `bonus_do_banco` | evento | 0,1% |
| `cursinho_paga_bem` | evento | 0,1% |
| `receita_no_seu_pe` | evento | 0,1% |
| `documentario` | evento | 0,1% |
| `carta_branca` | evento | 0,1% |
| `quem_manda_se_voce_faltar` | evento | 0,1% |
| `decreto_da_economia` | evento | 0,1% |
| `ficar_no_poder` | jogada | 0,1% |
| `amor_vai_embora` | npc | 0,1% |
| `clientes_em_panico` | evento | 0,1% |
| `nova_tentativa_da_pesquisa` | evento | 0,1% |
| `a_empresa_anda_sozinha` | evento | 0,1% |
| `shopping_lotado` | evento | 0,1% |
| `importado_invadiu` | evento | 0,1% |
| `bonanca_no_governo` | evento | 0,1% |
| `reconciliacao` | npc | 0,1% |
| `zona_franca` | evento | 0,1% |
| `ex_aluna_da_fundacao` | evento | 0,1% |
| `o_sindicato_dos_dez_mil` | evento | 0,1% |
| `greve_do_piso` | evento | 0,1% |
| `paparazzi_real` | evento | 0,1% |
| `casamento_real` | evento | 0,1% |
| `acusado_de_nepotismo` | evento | 0,1% |
| `cliente_duvidoso` | evento | 0,1% |
| `helicoptero_no_teto` | evento | 0,1% |
| `festa_no_iate` | evento | 0,1% |
| `bolsa_na_faculdade` | evento | 0,1% |
| `abrir_capital` | evento | 0,1% |
| `tudo_pela_sua_mesa` | evento | 0,1% |
| `anos_depois_do_poder` | evento | 0,1% |
| `aluno_impossivel` | evento | 0,1% |
| `cliente_perdeu_tudo` | evento | 0,1% |
| `jatinho_para_onde` | evento | 0,1% |
| `passou_mal_de_novo` | npc | 0,1% |
| `negocio_em_crise` | evento | 0,1% |
| `cofrinho_cheio` | evento | 0,1% |
| `programa_espacial` | jogada | 0,1% |
| `hospital_da_fundacao` | evento | 0,1% |
| `taxar_grandes_fortunas` | evento | 0,1% |
| `acionistas_furiosos` | evento | 0,1% |
| `escola_militar` | evento | 0,1% |
| `restaurar_a_monarquia` | jogada | 0,1% |
| `lancamento` | evento | 0,0% |
| `patente_da_cura` | evento | 0,0% |
| `convite_para_ministro` | evento | 0,0% |
| `capa_de_revista` | evento | 0,0% |
| `fusao_de_iguais` | evento | 0,0% |
| `cobrir_a_tatuagem` | evento | 0,0% |
| `cliente_preso` | evento | 0,0% |
| `caso_do_poderoso` | evento | 0,0% |
| `caramelo_envelhece` | npc | 0,0% |
| `contaram_da_divida` | evento | 0,0% |
| `a_promessa_cobrada` | evento | 0,0% |
| `fundacao_premio` | evento | 0,0% |
| `asteroide_com_seu_nome` | evento | 0,0% |
| `herdeiros_de_olho` | evento | 0,0% |
| `subsidiaria_esquecida` | evento | 0,0% |
| `sucessao_na_empresa` | evento | 0,0% |
| `ilha_particular` | evento | 0,0% |
| `dono_do_clube` | evento | 0,0% |
| `desvio_na_fundacao` | evento | 0,0% |
| `segundo_foguete` | evento | 0,0% |
| `conta_na_suica` | evento | 0,0% |
| `a_opa_da_rival` | evento | 0,0% |
| `o_grupo_no_pib` | evento | 0,0% |
| `a_ilha_cresceu` | evento | 0,0% |
| `barco_de_mudanca` | evento | 0,0% |
| `o_bocejo_no_fim` | evento | 0,0% |
| `ate_dar_o_ponto` | evento | 0,0% |
| `quem_aprendeu_ensina` | evento | 0,0% |
| `a_pasta_do_sonho` | evento | 0,0% |
| `peso_do_sobrenome` | evento | 0,0% |
| `pai_rico_filho_nobre_neto_pobre` | evento | 0,0% |
| `carta_na_gaveta` | evento | 0,0% |
| `fundar_uma_cidade` | jogada | 0,0% |
| `comprar_a_estatal` | jogada | 0,0% |
| `salvar_o_pais` | jogada | 0,0% |
| `fundar_um_pais` | jogada | 0,0% |
| `colonia_em_marte` | jogada | 0,0% |
| `rumo_a_lua` | evento | 0,0% |
| `inauguracao_da_cidade` | evento | 0,0% |
| `os_bancos_pagam` | evento | 0,0% |
| `chegada_em_marte` | evento | 0,0% |
| `cidade_alagou` | evento | 0,0% |
| `prefeito_da_cidade_nova` | evento | 0,0% |
| `apagao` | evento | 0,0% |
| `dono_do_brasil` | evento | 0,0% |
| `boicote_ao_traidor` | evento | 0,0% |
| `onu_nao_reconhece` | evento | 0,0% |
| `greve_na_ilha` | evento | 0,0% |
| `memorial_da_missao` | evento | 0,0% |
| `mensagem_de_marte` | evento | 0,0% |
| `conglomerado_com_desconto` | evento | 0,0% |
| `primeiro_balanco_na_bolsa` | evento | 0,0% |

</details>

## Qualidades

- **Ganhas na simulação (de quem joga):** 238 · **mudaram algo em pelo menos uma vida:** 239
- **Qualidades que nunca dispararam nada:** nenhuma

## Distribuições

**Idade de morte** — média 70,5 · p10 54 · p25 61 · mediana 70 · p75 80 · p90 87

```
até 19                                        0,4%
20–29                                         0,4%
30–39          █                              0,6%
40–49          ████                           3,4%
50–59          █████████████████              15,3%
60–69          ██████████████████████████████ 27,7%
70–79          ████████████████████████████   25,7%
80–89          █████████████████████          19,4%
90–99          ███████                        6,4%
100+           █                              0,8%
```

**Patrimônio ao morrer** (reais de hoje) — p10 R$ 214 mil · p25 R$ 716 mil · mediana R$ 3,7 milhões · p75 R$ 23 milhões · p90 R$ 65 milhões

```
negativo       █                              0,9%
até 10 mil                                    0,7%
10–50 mil      █                              1,3%
50–200 mil     ████                           6,5%
200 mil–1 mi   ██████████████                 21,4%
1–5 mi         ███████████████                22,9%
5 mi+          ██████████████████████████████ 46,3%
```

**Felicidade média ao longo da vida** — p10 61 · mediana 75 · p90 86

```
até 29                                        0,0%
30–39                                         0,0%
40–49          █                              0,9%
50–59          █████                          7,0%
60–69          ██████████████████             24,1%
70–79          ██████████████████████████████ 40,4%
80+            ████████████████████           27,5%
```

## Estratégias

Uma estratégia fixa que vence todas as outras nos três critérios (idade, patrimônio e felicidade) significa que o jogo tem resposta certa.

| Estratégia | Idade média de morte | Patrimônio mediano | Felicidade média | Storylets por vida | Ações por vida | Com causa | Vidas com 3 viradas | Saturação V5 |
|---|---|---|---|---|---|---|---|---|
| primeira | 65,7 | R$ 672 mil | 67,9 | 60,0 | 161,4 | 73,0 | 100% | 55% |
| cautelosa | 83,0 🏆 | R$ 30 milhões 🏆 | 75,5 | 68,9 | 179,1 | 78,0 | 100% | 58% |
| arriscada | 58,7 | R$ 3,8 milhões | 81,1 🏆 | 55,8 | 143,3 | 115,0 | 100% | 53% |
| aleatoria | 74,4 | R$ 2,1 milhões | 70,9 | 65,2 | 134,6 | 87,9 | 100% | 48% |

Nenhuma estratégia fixa vence nos três critérios.

### Causas de morte mais comuns

- 13,7% — de câncer, depois de uma luta longa e cheia de piadas ruins
- 12,7% — num hospital do SUS que fez tudo o que podia, e fez muito
- 12,2% — de um AVC, numa terça-feira sem graça
- 7,9% — de pneumonia, depois de teimar que era só uma gripe
- 6,6% — numa cirurgia simples que não foi tão simples
- 6,0% — de complicações de uma queda no banheiro
- 5,2% — de velhice, dormindo, num domingo depois do almoço
- 4,4% — em paz, no meio de uma soneca que era para ser rápida

## Como medimos

- **Saturação Vk:** das instâncias de storylet distintas apresentadas na k-ésima vida de um jogador (eventos do diretor e iniciativas de personagens; ações do jogador, linhas curtas e narrativas de regra não contam), a fração que já tinha aparecido em alguma vida anterior do mesmo jogador. Instância = storylet + papel envolvido; alternâncias de texto não contam.
- **Assinatura da vida:** origem (classe e tipo de família), classe final (6 faixas de patrimônio), carreira, estado civil, marca principal (a que mais causou eventos depois) e categoria da causa da morte. Contamos as distintas em blocos intercalados de 1.000 vidas; entre parênteses, a mesma conta sem a origem.
- **Mobilidade:** quintis da riqueza da família ao nascer × quintis do patrimônio ao morrer. Nem determinista (tudo na diagonal) nem aleatória (correlação perto de zero).
- **Mudança de estado:** atributo de quem joga que andou 0,5 ponto ou mais, patrimônio R$ 500 ou mais, renda R$ 600 por ano ou mais, qualidade ganha ou perdida, contada por entrada do livro-razão. É do jogador quando a entrada é uma escolha ou uma ação dele.
- **CPU por vida:** o tempo de uma vida (nascer, os robôs decidindo e o motor), medido numa amostra de 240 vidas rodada sozinha depois das outras. As outras rodam em 4 trabalhadores, um por núcleo, e cada vida demora mais quando elas dividem a máquina. O relatório sai igual com qualquer número de trabalhadores, menos o tempo.
- **Toques:** nascer + um por verbo da ficha (dos 18 aos 40, até dois por ano) ou pelo +1 ano + um por escolha + três por operação na folha Dinheiro (abrir, escolher, confirmar).

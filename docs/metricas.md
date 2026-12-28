# Métricas do túnel de vento

Gerado por `npm run tunel`. Não edite à mão: rode o túnel e faça commit do resultado.

**10.000 vidas** (4 estratégias × 125 jogadores × 20 vidas seguidas, com memória entre vidas) · semente 20261006 · conteúdo: 935 eventos, 156 de personagens, 123 ações, 2762 escolhas, 253 linhas, 231 cadeias de 3+ anos.

## Metas permanentes

| Meta | Situação | Detalhe |
|---|---|---|
| Zero storylets mortos | ✅ | 0 mortos |
| O estado é íntegro depois de cada ano: números finitos e nos limites, o dinheiro do mundo somando zero, as dívidas nos contratos, o tempo e a família coerentes, a clientela dentro do mercado (missão AAA) | ✅ | 0 problemas em 787013 anos (as vidas sorteadas e as de origem escolhida), mais as gerações das dinastias |
| Todo real tem contraparte: as contas fecham em toda entrada (fatia 1.1) | ✅ | 0 problemas em 4840359 entradas |
| Toda dívida tem credor: o que se deve é o que o banco tem a receber, em toda entrada (fatia 1.2) | ✅ | 0 problemas em 5600937 entradas (as vidas sorteadas, as de origem escolhida e as gerações das dinastias) |
| Nenhum filho apaga outro: os filhos que a vida teve estão todos no estado (fatia 1.4a) | ✅ | 0 em 11056 vidas |
| Nenhum storylet não-repetível repetido na mesma vida | ✅ | 0 repetições |
| Nenhuma estratégia fixa domina | ✅ | nenhuma domina |

## O dinheiro de uma vida, por contraparte (fatia 1.1)

De quem veio e para quem foi o dinheiro de quem joga na vida inteira, pelo extrato do livro: a mediana entre as vidas que tiveram o fluxo (positivo entrou). Os 16 fluxos mais comuns.

| Fluxo | Contraparte | Vidas com ele | Mediana por vida |
|---|---|---|---|
| Ações do ano | o mercado | 99,9% | R$ 25 mil |
| Inflação no dinheiro parado | os preços | 99,9% | -R$ 632 mil |
| Acontecimentos | o mercado | 99,8% | -R$ 5 mil |
| Custo de vida | o mercado | 99,8% | -R$ 639 mil |
| Padrão de vida | o mercado | 99,6% | -R$ 7,1 milhões |
| Bico | o mercado | 99,6% | R$ 45 mil |
| Salário | o mercado | 96,8% | R$ 3 milhões |
| Auxílio | o governo | 89,5% | R$ 14 mil |
| Imposto | o governo | 83,5% | -R$ 56 mil |
| Juro da renda fixa | o governo | 81,5% | R$ 244 mil |
| Imposto mais baixo | o governo | 80,8% | R$ 68 mil |
| Juros da dívida | o banco | 79,5% | -R$ 2,1 mil |
| Cotação dos investimentos | os preços | 78,8% | R$ 434 mil |
| Compras e vendas | o mercado | 74,1% | -R$ 2,4 milhões |
| Manutenção dos bens | o mercado | 74,1% | -R$ 871 mil |
| Gastos da velhice | o mercado | 67,8% | -R$ 825 mil |

## As dívidas como contrato (fatia 1.2)

Toda dívida de quem joga é um contrato com o banco: o cheque especial, o empréstimo de uma escolha, o financiamento (com o imóvel em garantia) e o acordo de uma renegociação. Por estratégia, nas vidas sorteadas:

| Estratégia | Financiou | Nome sujo | Anos sujo (mediana, entre as sujas) | Acordo | Caducou | Leilão | Nome limpo de novo |
|---|---|---|---|---|---|---|---|
| primeira | 0,0% | 9,3% | 6,0 | 8,8% | 5,5% | 0,0% | 6,6% |
| cautelosa | 0,0% | 2,2% | 0,0 | 2,2% | 0,0% | 0,0% | 0,4% |
| arriscada | 95,9% | 26,7% | 1,0 | 12,6% | 4,0% | 20,6% | 21,0% |
| aleatoria | 53,6% | 16,8% | 1,0 | 8,7% | 2,4% | 10,4% | 11,0% |

| Portão | Situação | Valor |
|---|---|---|
| O nome sujo acontece, mas não é a regra: entre 2% e 25% das vidas | ✅ | 13,7% |
| Renegociar muda a história: pela dívida sem garantia, o nome fica sujo menos tempo com acordo do que esperando (média por vez que sujou) | ✅ | 0,54 anos com acordo (1514 vezes) × 2,95 sem (754 vezes; p90 5) |
| Financiar tem risco, não sentença: de quem financiou, entre 1% e 25% perde o imóvel em leilão | ✅ | 20,8% de 3739 vidas que financiaram |
| Dívida atrasada caduca: acontece, e em no máximo metade das vidas com o nome sujo | ✅ | 3,0% das vidas; 21,8% das sujas |

## Morar em outro país (I-23)

| Portão | Passa | Valor |
|---|---|---|
| Morar em outro país: entre 5% e 30% das vidas | ✅ | 10,6%, 19,4 anos em média; visto negado em 2,5% das vidas |
| Ir embora não é sempre melhor nem pior: de 30% a 70% de quem foi termina acima da mediana de quem ficou | ✅ | 48,7% |

## O Tesouro (bloco B)

Quem joga empresta ao governo comprando título: a taxa fica travada na compra, o cupom cai na conta todo ano (o tesouro paga), o valor volta no vencimento e vender antes é pelo preço do dia. Com a dívida acima de 100% do PIB, numa recessão ou numa crise, o governo pode dar calote: quem tinha título e renda fixa perde. Por estratégia, nas vidas sorteadas:

| Estratégia | Comprou pela folha | Compras (média de quem comprou) | Ganhou título numa história | Cupons na vida (mediana de quem teve título) | Venceram | Vendeu antes (com lucro) | Viu um calote | Perdeu no calote (mediana de quem perdeu) |
|---|---|---|---|---|---|---|---|---|
| primeira | 0,0% | — | 25,0% | R$ 38 mil | 539 | 0 (0) | 1,0% | R$ 28 mil (1 vidas) |
| cautelosa | 99,1% | 5,6 | 33,2% | R$ 1,5 milhão | 13721 | 91 (67) | 0,7% | R$ 625 mil (11 vidas) |
| arriscada | 0,0% | — | 8,6% | R$ 6,4 mil | 87 | 89 (57) | 2,2% | R$ 630 milhões (28 vidas) |
| aleatoria | 87,8% | 2,5 | 69,1% | R$ 51 mil | 5259 | 2226 (1197) | 1,1% | R$ 13 mil (7 vidas) |

| Portão | Situação | Valor |
|---|---|---|
| Emprestar ao governo é escolha: alguma estratégia compra título pela folha em pelo menos 30% das vidas, e outra em menos de 5% | ✅ | primeira 0,0%, cautelosa 99,1%, arriscada 0,0%, aleatoria 87,8% |
| O calote é raro: entre 0,2% e 5% das vidas veem um | ✅ | 1,2% (123 vidas) |
| Quem perde no calote é quem tinha a dívida: nada sai de quem joga fora dos títulos e da renda fixa | ✅ | 0 vidas |

## A coroa (bloco C)

Quem tem coroa (o monarca do Brasil e quem é soberano da ilha que fundou) escolhe como ela recebe: o salário da Casa Real, uma parte dos impostos ou a taxa da coroa. A dotação é a renda de quem reina, paga pelo tesouro ou pela ilha, e a aprovação anda para mais baixo com a parte dos impostos e mais ainda com a taxa. 171 vidas tiveram coroa (todas as vidas do túnel, com as de origem escolhida e as dinastias):

| Forma | Anos de coroa | Dotação por ano (média) | Quedas por 100 anos |
|---|---|---|---|
| salário da Casa Real | 2802 | R$ 7,7 milhões | 0,2 |
| parte dos impostos | 1424 | R$ 1 bilhão | 0,1 |
| taxa da coroa | 1539 | R$ 20 bilhões | 0,3 |

A ilha: 21 vidas fundaram ou herdaram uma. População no fim: p10 1941, mediana 2453, p90 3092.

| Portão | Situação | Valor |
|---|---|---|
| A taxa da coroa tem preço: por ano de coroa, ela cai mais com a taxa do que com o salário | ✅ | 0,3 quedas por 100 anos com a taxa (1539 anos) × 0,2 com o salário (2802 anos) |
| A ilha vive: a população de toda ilha andou desde a fundação, e a taxa da coroa a esvazia | ❌ | 21 ilhas; mediana de 2631 habitantes sem a taxa (14) e 1941 com 5 anos ou mais de taxa (5) |
| Toda dotação tem coroa por trás: nenhum real dela para quem não reina | ✅ | 0 vidas |

## O Estado pesquisa (bloco D)

Quem governa decide quanto do orçamento vai para a ciência: cortada, regular ou prioridade (de 0,3% a 0,9% do PIB, pagos pelo Tesouro). A tecnologia do país anda devagar para onde a ciência e a escola levam e volta como crescimento, saúde pública e tração das empresas. Nas vidas sorteadas:

| Ciência | Anos | A tecnologia por ano |
|---|---|---|
| cortada | 192074 | -0,71 |
| regular | 306098 | -0,04 |
| prioridade | 213390 | +0,75 |

A tecnologia ao morrer: p10 39,6, mediana 49,9, p90 60,6. Descobertas por 100 vidas: a cura 23,7, o satélite 23,9, a patente 22,9; 35,4% das vidas veem uma. A fuga de cérebros: 35,0% das vidas.

| Portão | Situação | Valor |
|---|---|---|
| A ciência paga vira tecnologia: com a prioridade, a tecnologia do país sobe; com a ciência cortada, cai | ✅ | cortada -0,71 por ano (192074 anos) · regular -0,04 por ano (306098 anos) · prioridade +0,75 por ano (213390 anos) |
| O país termina diferente: a tecnologia ao morrer tem p90 − p10 ≥ 10 pontos | ✅ | p10 39,6 · mediana 49,9 · p90 60,6 |
| A descoberta acontece e tem porquê: em 10% a 70% das vidas, e ≥ 60% delas apontam a decisão que pôs a ciência como prioridade | ✅ | 35,4% das vidas; 92,2% de 7043 descobertas com a decisão de causa |

## A defesa (bloco E)

Quem governa decide a defesa (desmobilizada, regular ou reforçada) e encomenda sistemas de armamento, que vão para a dívida na hora e somam à capacidade quando chegam. A capacidade das Forças Armadas dissuade: com um país que sanciona e anda frio, a guerra pode começar, e a chance dobra a cada 15 pontos abaixo de 50. Nas vidas sorteadas:

| Defesa | Anos | A capacidade por ano |
|---|---|---|
| desmobilizada | 205024 | -0,78 |
| regular | 300580 | -0,00 |
| reforçada | 205958 | +0,77 |

A capacidade ao morrer: p10 42,2, mediana 49,7, p90 58,3. Encomendas por 100 vidas: 6,7 (627 entregas). Guerras por 100 vidas: 4,3, em 4,2% das vidas; acabaram em vitória 83, derrota 133 e cessar-fogo 196, com 3,4 anos em média. Pedidos de paz: 11; convocações: 88; 0,4% das vidas voltaram da guerra com a marca.

| Portão | Situação | Valor |
|---|---|---|
| A defesa paga vira capacidade: com a defesa reforçada, a capacidade sobe; desmobilizada, cai | ✅ | desmobilizada -0,78 por ano (205024 anos) · regular -0,00 por ano (300580 anos) · reforçada +0,77 por ano (205958 anos) |
| A guerra é rara e tem porquê: em 0,5% a 8% das vidas, e ≥ 70% dos começos apontam a decisão que esfriou a relação | ✅ | 4,2% das vidas; 86,3% de 430 guerras com a decisão de causa |
| A capacidade dissuade: nos anos de ameaça, a guerra começa mais com o quartel abaixo de 60 do que acima | ✅ | quartel fraco: 3,7% de 7340 anos · forte: 2,5% de 6286 anos |
| A guerra custa: o crescimento nos anos de guerra fica ≥ 1,5 ponto abaixo do dos anos de paz | ✅ | -2,81% em 1481 anos de guerra · 1,06% nos de paz |
| Toda guerra acaba: nenhuma passa do oitavo ano | ✅ | a mais longa: 8 anos |

## O poder que passa (bloco F)

A coroa, o Regime e a ilha passam a quem continua a história: em vida (o pai ou a mãe que reinava morre) e na herança (seja quem for que herde), agora ou aos 18, e quem governava espera a resposta, sem interregno. Quem tem cargo vive dele, e o poder também se toma: o golpe, o autogolpe, a emenda e a coroa restaurada. Nas vidas sorteadas, nas de origem escolhida e nas gerações das dinastias (com 80 dinastias que nascem na família real ou no Regime):

Sucessões que chegaram a quem tinha 18 anos ou mais: 397 em vida (100,0% com resposta) e 112 na herança (100,0%). De 119 herdeiros que começaram na fila, 68,9% reinaram.

| Jogada | Tentativas | Deram certo | Por estratégia (tentativas nas vidas sorteadas) |
|---|---|---|---|
| Tomar o poder (liderar os quartéis ou financiar os generais) | 35 | 51,4% | primeira 0 · cautelosa 0 · arriscada 0 · aleatoria 1 |
| Fechar o Congresso (o autogolpe de quem é presidente) | 64 | 67,2% | primeira 0 · cautelosa 0 · arriscada 2 · aleatoria 1 |
| Mudar a Constituição para mais um mandato | 1 | 0,0% | primeira 0 · cautelosa 0 · arriscada 0 · aleatoria 0 |
| Restaurar a monarquia no plebiscito | 47 | 34,0% | primeira 0 · cautelosa 0 · arriscada 0 · aleatoria 0 |

| Portão | Situação | Valor |
|---|---|---|
| A coroa passa: toda coroa, Regime ou ilha que chega a quem joga com 18 anos ou mais tem resposta, em vida e na herança (≥ 20 casos de cada) | ✅ | em vida 100,0% de 397 · na herança 100,0% de 112 |
| O poder se toma, e é aposta: golpes e autogolpes são tentados (≥ 20 vezes) e dão certo em 15% a 85% das tentativas | ✅ | 99 tentativas, 61,6% deram certo |

## A rede (missão Ω1)

As pessoas passam a ter identidade: o amor que vai embora vira ex, os irmãos nascem e vivem ao fundo, o colega e o chefe vêm com o trabalho (`docs/auditoria-omega.md`). Nas vidas sorteadas, cada vida tem em média 14,4 pessoas diferentes, 0,29 ex, 1,57 irmãos (0,86 nascidos depois de quem joga) e 5,60 pessoas do trabalho.

| Portão | Situação | Valor |
|---|---|---|
| A rede vive: ≥ 25% das vidas têm um ex e ≥ 60% têm um irmão | ❌ | ex em 24,4% · irmão em 80,0% |
| As pessoas da rede contam a vida: ≥ 3 entradas visíveis por vida com um irmão, um ex, o colega ou o chefe | ✅ | 4,4 entradas por vida, com 14,4 pessoas por vida |
| A mesma pessoa muda de papel: o ex que volta, o colega que vira amigo e o romance do trabalho acontecem (≥ 10 vezes cada) | ✅ | ex que voltou 18 · colega que virou amigo 28 · romance do trabalho 53 |

## Os verbos sociais (missão Ω2)

Quando a resposta é de uma pessoa, ela decide pelo estado e pela memória dela e diz por quê (`decisao.ts`); o empréstimo entre pessoas é uma promissória, com parcela, atraso, quitação e calote (`promissorias.ts`). Nas vidas sorteadas: 17,1 respostas por vida, sim em 45,5%, e 57,0% delas com o porquê apontando um ano anterior.

| Portão | Situação | Valor |
|---|---|---|
| A pessoa decide: ≥ 60% das vidas têm um pedido respondido por alguém, e o sim fica entre 30% e 80% das respostas | ✅ | 65,0% das vidas · 17,1 respostas por vida · sim em 45,5% |
| O porquê cita o passado: ≥ 25% das respostas dizem a lembrança que pesou ("…, aos 31") ou a dívida em aberto | ✅ | 57,0% das respostas |
| O empréstimo entre pessoas acontece e acaba dos dois jeitos: em ≥ 10% das vidas, e dos que acabam, ≥ 50% quitados e ≥ 3% em calote | ✅ | em 39,9% das vidas (17969 empréstimos: 17797 pegos, 172 feitos) · 13709 quitados, 1856 calotes, 4731 parcelas atrasadas |

## Os projetos (missão Ω3)

Quem joga declara o que quer da vida; as etapas são condições do estado, e o fim vai para o livro com o começo de causa (`projetos.ts`). Por projeto, começados / conquistados: sair_das_dividas 1962 / 1555 · casa_propria 3996 / 2219 · ter_um_filho 2302 / 1802 · negocio_proprio 6921 / 36 · reparar_relacao 280 / 57 · cuidar_da_saude 3232 / 41 · primeiro_milhao 3170 / 2448 · casar 1061 / 722 · diploma 3374 / 520 · estrela 651 / 228 · imperio 846 / 38 · presidencia 1338 / 35 · familia_grande 738 / 215 · amor_da_vida 728 / 267 · fortuna 1080 / 82 · lugar_no_mundo 976 / 987 · volta_ao_mundo 1255 / 204 · os_netos 245 / 53.

| Portão | Situação | Valor |
|---|---|---|
| Os planos existem: ≥ 40% das vidas começam um plano | ✅ | 74,6% das vidas · 3,42 planos por vida |
| Os planos acabam dos dois jeitos: dos que acabam, as conquistas ficam entre 20% e 80% | ✅ | 11509 conquistas, 25249 prazos vencidos, 6554 desistências, 90 sem tempo (conquista em 26,5%) |
| Todo plano acontece: cada um é começado e conquistado em alguma vida | ✅ | 18 de 18 |

## Os segredos (missão Ω4)

Quem joga esconde coisas de alguém; quem sabe pode contar pelos círculos (a família e o par, os amigos, os ex, o trabalho), e a notícia que chega ao alvo vira revelação, com quem contou e a causa (`segredos.ts`). Por tema, nascidos / contados ao alvo: caso 112 / 12 · divida 58 / 4 · festa 1068 / 15 · esquema 721 / 181.

| Portão | Situação | Valor |
|---|---|---|
| Os segredos existem: ≥ 15% das vidas guardam um | ✅ | 18,6% das vidas · 0,20 por vida |
| A notícia corre: um boato (alguém que soube pela boca de outro) para cada 4 segredos ou mais | ✅ | 707 boatos para 1959 segredos · 212 chegaram a quem não devia · 145 chantagens |
| Os segredos acabam de todo jeito: contados, descobertos, confessados e calados, cada um em ≥ 5% dos que acabam | ✅ | contados 9,5% · descobertos 63,8% · confessados 12,9% · calados 13,8% (de 1948) |
| Todo segredo chega a quem não devia: cada tema nasce e é contado ao alvo em alguma vida | ✅ | 4 de 4 |

## Os capítulos (missão Ω5)

A peneira lê o livro de cada vida e reconhece os arcos com começo e fim, que a linha do tempo e o cartão mostram (`capitulos.ts`).

| Portão | Situação | Valor |
|---|---|---|
| A vida tem capítulos: ≥ 50% das vidas têm um arco reconhecido no livro | ✅ | 69,6% das vidas · 1,54 por vida · 21,1% com dois tipos ou mais |
| Todo tipo de capítulo acontece (o plano, o segredo, a volta, o calote, o favor e as pazes) | ✅ | plano 11599 · segredo 1485 · volta 18 · calote 1856 · favor 362 · pazes 39 |

## O caminho e o ritmo (missão Ω6)

A variedade das vidas medida pela estrutura causal (as causas dos pontos de virada e os capítulos, ao lado da assinatura do destino), os elos de causa distintos e o ritmo: depois de um ano pesado, as histórias leves ganham a vez (`diretor.ts › ritmoDoAno`).

| Portão | Situação | Valor |
|---|---|---|
| O caminho varia mais que o destino: as assinaturas do caminho (as causas dos pontos de virada, com a escolha, os capítulos e o arco do sonho) passam as do destino | ✅ | caminho 864 (sem o arco do sonho, 664) · destino 566 por 1.000 vidas · 61,2 elos causais por vida, 4675 distintos no túnel |
| A vida respira: depois de um ano pesado, o seguinte também é pesado em ≤ 10% das vezes | ✅ | 5,6% de 44276 anos pesados |

## O capitalismo com rosto (bloco H6)

A concorrente da empresa que quem joga cuida de perto tem nome e dono, e o gestor que chega com a empresa grande propõe a jogada do ano pelo jeito dele (diretoria.ts). Avisos do gestor que tinha razão: 23; gestores que foram para a concorrência: 0.

| Portão | Situação | Valor |
|---|---|---|
| A concorrência tem rosto: ≥ 60% de quem abre empresa conhece a rival pelo nome | ✅ | 100,0% |
| O rival que já era da vida (um ex, um amigo) existe: ≥ 1% de quem abre empresa | ✅ | 2,08% |
| O gestor chega em 15% a 40% das vidas com empresa | ✅ | 22,6% |
| Das propostas do gestor, as seguidas ficam entre 30% e 70% | ✅ | 52,6% de 2042 |
| Seguir o gestor não domina: o patrimônio mediano de quem mais seguiu fica abaixo de 1,5 vez o de quem mais recusou | ✅ | R$ 30 milhões contra R$ 41 milhões (210 e 176 vidas) |

## O capitalismo vivo (missão Capitalismo vivo)

Nos setores em que o grupo produz, a concorrência é feita de empresas de verdade (concorrentes.ts), que rodam o mesmo negócio e decidem sozinhas. Vidas com concorrente de verdade: 62,1%; concorrentes que quebraram: 1291; compras que preservaram a comprada: 1586 (o Cade: livre 1586). Filiais lá fora: 209. A diretoria com carta branca, sozinha (I-178): 6128 unidades construídas, 151 filiais lá fora e 53 concorrentes compradas. A dupla do valor (I-179 a I-181): contratada em 50 vidas, dirigiu 509 anos; as CEOs pediram e levaram 13 vezes e ouviram não 337; 161 negócios comprados na baixa, 29 vendidos; o caixa aplicado rendeu R$ 5,5 bilhões. Unidades construídas pela folha: 354; anos com decisão de conselho: 22104; lançamentos de produto: 10255; campanha paga à mídia do grupo: R$ 190 bilhões. O peso do grupo no PIB, pelo valor adicionado, entre as vidas que pesaram: mediana 0,0600%, máximo 1,88%.

## O mundo à vista (I-170 a I-173)

Todo jogador vê o próprio lugar no país (lugar.ts): a linha do nascimento e, a partir dos 18, a faixa nova, a queda com causa e a volta. Vidas com alguma linha do lugar ou do grupo depois do nascimento: 74,8%; linhas por vida: 1,71 (douradas: 0,50).

| Nasceu em ↓ · terminou em → | a metade de baixo | a metade de cima (até os 10%) | o 1% e acima |
|---|---|---|---|
| a metade de baixo (3238 vidas) | 7,2% | 55,3% | 37,6% |
| a metade de cima (até os 10%) (4506 vidas) | 2,9% | 54,3% | 42,7% |
| o 1% e acima (2256 vidas) | 0,2% | 23,0% | 76,8% |

Os grandes do país (I-173): a pessoa mais rica e a maior empresa trocaram de lugar, com notícia, 1,74 vezes por vida.

Vidas que chegaram a cada marco: milesimo do mercado 121 · grupo mil 75 · grupo la fora 64 · entre os mais ricos 33 · centesimo do mercado 30 · grupo dez mil 24 · grupo cem mil 9 · o mais rico do pais 7 · entre as maiores 6 · grupo um milhao 4 · a maior do pais 2.

## O sonho da vida (bloco S1)

Aos 15, a pergunta do que quer da vida (a estrela, o império, o topo do país); no primeiro namoro sério, a do amor (a casa cheia, o amor para a vida toda). Cada sonho é um projeto com cenas próprias e um fim que o cartão conta.

| Portão | Situação | Valor |
|---|---|---|
| Quase toda vida sonha: ≥ 60% das vidas que chegam aos 20 têm um sonho | ✅ | 90,6% |
| O sonho não é garantido: dos sonhos que acabaram, os realizados ficam entre 10% e 70% | ✅ | 15,1% de 13997 |
| Todo sonho se realiza em alguma vida | ✅ | 9 de 9 (amor_da_vida 267, estrela 228, familia_grande 215, fortuna 82, imperio 38, lugar_no_mundo 987, os_netos 53, presidencia 35, volta_ao_mundo 204) |

## O segundo ato (bloco S2)

O sonho realizado traz o dia do sonho (a cena do topo); o fim de qualquer sonho traz, no ano seguinte, a pergunta do que vem depois; e a segunda metade da vida tem sonhos próprios (a fortuna, o lugar no mundo, a volta ao mundo, os netos).

| Portão | Situação | Valor |
|---|---|---|
| O dia do sonho chega: ≥ 95% dos sonhos realizados (os que têm a cena) vivem o dia do sonho | ✅ | 98,2% de 783 |
| Depois do sonho, a pergunta: ≥ 50% dos sonhos que acabaram chegam ao "e agora?" ou ao "sonho que ficou" | ✅ | 85,3% de 13997 |
| A segunda metade tem direção: ≥ 50% dos anos dos 50 em diante com um sonho de pé (eram 30%) | ✅ | 53,0% |

## O sonho que passa adiante (bloco S3)

O sonho que não veio pode ser contado a quem vem depois: o filho mais velho o carrega, e quem continua a história começa a vida com ele de pé. Medido nas gerações das dinastias.

| Portão | Situação | Valor |
|---|---|---|
| O sonho passa adiante: alguma geração herdeira começa a vida com o sonho de quem veio antes (≥ 2% das herdeiras) | ✅ | 43,3% de 383 gerações herdeiras (6 gerações passaram um sonho adiante) |
| O sonho herdado se realiza em alguma vida | ✅ | 21 de 166 |

## A sorte grande e o efeito borboleta (bloco S4)

A oportunidade depende do sonho e do caminho percorrido. A oficina e a repórter só voltam por uma escolha. O menu e o cartão mostram até três histórias distintas de três a cinco cenas ligadas pelo livro.

| Portão | Situação | Valor |
|---|---|---|
| A sorte grande aparece e chega no máximo uma vez por vida | ✅ | 788 vidas, 0 com repetição |
| Toda volta aponta a oportunidade que a causou | ✅ | 410 de 410 |
| Efeito borboleta em pelo menos 80% das vidas | ✅ | 99,8% (9975 vidas) |

## A cantiga e o bolo de sábado (bloco S5)

Nas dinastias de origem sorteada, o túnel compara o ano e a escolha do anúncio com a abertura da vida seguinte quando quem deu a notícia herda diretamente. A cena espera a criança completar sete anos. A aula depende de uma escolha e do vínculo dois anos depois.

| Portão | Situação | Valor |
|---|---|---|
| O primeiro neto é anunciado no máximo uma vez por vida | ✅ | 0 repetições em 10000 vidas |
| Quem deu a notícia e herdou mantém a criança, o ano e a lembrança | ✅ | 36 de 36 passagens |
| As duas lembranças voltam e alguém ensina o que aprendeu | ✅ | 17 cantigas, 19 receitas, 32 aulas |

## De quem é a receita? (bloco S6)

Nas vidas de origem sorteada, a banca e o café do bairro precisam apontar para a aula do mesmo filho. Uma cobrança de autoria precisa apontar para quem tomou o crédito na placa ou na foto.

| Portão | Situação | Valor |
|---|---|---|
| Há convites aceitos e recusados | ✅ | 2498 aceites, 956 recusas |
| Os filhos dão os dois destinos à receita | ✅ | 372 bancas, 564 cafés |
| As iniciativas e as cobranças têm a origem, a pessoa e o intervalo corretos | ✅ | 51 cobranças, 0 erros |
| Pedir desculpas pode dar certo ou não | ✅ | 26 perdões, 1 recusas |

## A bolsa de verdade (bloco H7)

A empresa na bolsa emite ações (o dinheiro vai para o caixa e a parte de quem joga encolhe), recompra a maioria e toma a concorrente numa oferta hostil, sem pedir ao dono; sem a maioria, alguém pode comprar o controle dela.

| Portão | Situação | Valor |
|---|---|---|
| A oferta hostil acontece: ≥ 0,1% das vidas tentam tomar a concorrente na bolsa | ✅ | 0,16% |
| A oferta hostil nem sempre passa: das ofertas, as que passam ficam entre 30% e 85% | ❌ | 86,2% de 29 |
| Quem perde a maioria na bolsa pode perder a empresa: a oferta contra quem joga acontece (≥ 0,05% das vidas) | ✅ | 0,18% das vidas · recomprou 0, vendeu 0, brigou 23 |
| Emitir ações acontece: ≥ 0,2% das vidas | ✅ | 0,30% (recompras: 0) |

## O ano em etapas (fatia 1.3)

O ano é uma lista de 30 etapas, cada uma com o que lê e escreve declarado (`manifesto.ts › ETAPAS_DO_ANO`); `test/ano.test.ts` joga vidas com um gravador e falha se uma etapa lê ou escreve o que não declarou. Pelas declarações, cada etapa lê o valor deste ano do que uma etapa anterior escreveu, e o do ano passado do que vem depois dela. A CPU é a de uma amostra de 240 vidas rodada sozinha, depois das outras (que rodam em 4 trabalhadores); o livro, o que cada etapa deixa no save, em 1 jogador de cada 10.

| Etapa | CPU por vida | Da CPU | Livro por vida | Lê deste ano, de | Lê do ano passado, de |
|---|---|---|---|---|---|
| exterior (o mundo lá fora: a economia de cada país, a relação, sanções e acordos) | 2,03 ms | 1,4% | 32,8 KB | — | guerra, pais, moeda, pesquisa, empresa, frentes, poder, coroa, iniciativas, diretor |
| guerra (a defesa: o armamento encomendado chega, e a guerra começa, segue ou acaba) | 0,51 ms | 0,3% | 0,1 KB | exterior | pais, moeda, pesquisa, empresa, frentes, personagens, poder, coroa, iniciativas, diretor |
| pais (o país: as estatísticas, a eleição, quem governa, a fase do ciclo e o calote) | 5,33 ms | 3,6% | 65,1 KB | exterior, guerra | moeda, pesquisa, economia, empresa, frentes, bens, tesouro, dividas, promissorias, personagens, poder, coroa, regras, iniciativas, diretor |
| moeda (o dinheiro: a inflação que vai para quem emitiu, o caixa do governo, o câmbio, o crédito dos bancos e a emissão do Banco Central) | 0,53 ms | 0,4% | 31,9 KB | guerra, pais | empresa, frentes, bens, tesouro, dividas, personagens, regras, iniciativas, diretor |
| setores (os mercados de cada setor: a obra que fica pronta, a procura do ano e o preço que decide a obra do ano que vem) | 1,69 ms | 1,1% | 92,9 KB | pais | empresa, iniciativas, diretor |
| pesquisa (a pesquisa: a tecnologia do país vira descoberta (a cura, o satélite, a patente) ou fuga de cérebros) | 0,19 ms | 0,1% | 0,5 KB | guerra, pais | empresa, frentes, poder, coroa, iniciativas, diretor |
| mercado (o mercado do ano: quanto cada classe de investimento rendeu) | 0,53 ms | 0,4% | 18,7 KB | pais | iniciativas, diretor |
| economia (a economia de quem joga: inflação, juros, salário, imposto, gastos) | 1,74 ms | 1,2% | 29,0 KB | pais, mercado | empresa, frentes, bens, tesouro, dividas, promissorias, personagens, trabalho, carreira, poder, coroa, iniciativas, diretor |
| empresa (as empresas: o negócio do ano (vendas, custos, imposto, caixa, dividendos, obra), os empregos da cidade e a quebra) | 9,58 ms | 6,4% | 52,4 KB | tudo o que veio antes | frentes, bens, tesouro, dividas, promissorias, privacao, corpo, personagens, trabalho, carreira, poder, coroa, padrao, projetos, segredos, lugar, regras, morte, amor, iniciativas, diretor |
| frentes (as frentes: o bônus de quem é dono, a pesquisa, as operações lá fora, o espaço, os ministérios, as licitações e os planos das pessoas) | 9,01 ms | 6,0% | 17,0 KB | tudo o que veio antes | bens, tesouro, dividas, promissorias, privacao, corpo, personagens, trabalho, carreira, poder, coroa, padrao, projetos, segredos, lugar, regras, morte, amor, iniciativas, diretor |
| bens (os bens: valor, manutenção, aluguel e o financiamento) | 1,41 ms | 0,9% | 17,0 KB | pais, moeda, mercado, economia, empresa, frentes | tesouro, dividas, promissorias, personagens, trabalho, carreira, poder, coroa, regras, iniciativas, diretor |
| tesouro (os títulos do Tesouro: o cupom do ano e o que venceu) | 0,29 ms | 0,2% | 2,9 KB | pais, moeda, economia, empresa, frentes, bens | dividas, promissorias, personagens, regras, iniciativas, diretor |
| dividas (as dívidas: a parcela do acordo, o limite, o que caduca e o nome) | 0,41 ms | 0,3% | 0,3 KB | pais, moeda, economia, empresa, frentes, bens, tesouro | promissorias, personagens, trabalho, carreira, poder, coroa, regras, iniciativas, diretor |
| promissorias (os empréstimos entre pessoas: a parcela, o atraso que magoa, a quitação e o calote) | 0,35 ms | 0,2% | 2,3 KB | pais, economia, empresa, frentes, bens, tesouro, dividas | personagens, segredos, iniciativas, diretor |
| privacao (a privação: o buraco que nem o crédito cobriu) | 0,05 ms | 0,0% | 0,0 KB | economia, empresa | corpo, personagens, projetos, iniciativas, diretor |
| corpo (o corpo e o humor de quem joga: idade, escola, marcas, dívida pesada, conforto) | 1,70 ms | 1,1% | 21,8 KB | guerra, pais, pesquisa, economia, empresa, frentes, bens, tesouro, dividas, promissorias, privacao | personagens, trabalho, carreira, poder, coroa, projetos, lugar, morte, iniciativas, diretor |
| personagens (a família e os amigos: saúde, vínculo, dinheiro, trabalho, morte) | 4,63 ms | 3,1% | 80,0 KB | exterior, guerra, pais, moeda, setores, pesquisa, mercado, economia, empresa, frentes, bens, tesouro, dividas, promissorias, privacao, corpo | trabalho, carreira, poder, coroa, projetos, segredos, lugar, regras, morte, iniciativas, diretor |
| trabalho (o trabalho de quem joga: salário e demissão) | 0,23 ms | 0,2% | 1,6 KB | pais, setores, pesquisa, economia, empresa, frentes, bens, tesouro, dividas, promissorias, personagens | carreira, poder, coroa, morte, iniciativas, diretor |
| carreira (a carreira: promoção, fama e o fim da carreira) | 0,38 ms | 0,3% | 2,0 KB | guerra, pais, pesquisa, empresa, frentes, bens, promissorias, corpo, personagens, trabalho | poder, coroa, projetos, morte, iniciativas, diretor |
| poder (o poder: influência, popularidade, mandato e queda) | 1,70 ms | 1,1% | 4,8 KB | guerra, pais, pesquisa, economia, empresa, frentes, bens, tesouro, dividas, promissorias, personagens, trabalho, carreira | coroa, morte, iniciativas, diretor |
| coroa (a coroa: a ilha anda e quem tem coroa recebe a dotação da forma) | 0,11 ms | 0,1% | 0,0 KB | guerra, pais, pesquisa, empresa, frentes, trabalho, carreira, poder | iniciativas, diretor |
| padrao (o padrão de vida: a conta que chega quando a reserva acaba) | 0,04 ms | 0,0% | 0,0 KB | pais, economia, empresa, bens, tesouro, dividas, promissorias, personagens | iniciativas, diretor |
| projetos (os projetos: a meta alcançada vira conquista, o prazo passado vira fracasso) | 1,53 ms | 1,0% | 2,4 KB | tudo o que veio antes | segredos, lugar, regras, morte, amor, iniciativas, diretor |
| segredos (os segredos: quem sabe pode contar, e a notícia que chega ao alvo agenda a revelação) | 1,97 ms | 1,3% | 0,1 KB | tudo o que veio antes | lugar, regras, morte, amor, iniciativas, diretor |
| lugar (o lugar no país e os marcos do grupo: a faixa nova, a volta e a queda, com o porquê) | 3,60 ms | 2,4% | 1,5 KB | exterior, guerra, pais, moeda, setores, pesquisa, mercado, economia, empresa, frentes, bens, tesouro, dividas, promissorias, personagens, projetos, segredos | morte, iniciativas, diretor |
| regras (fecha as regras do ano numa entrada invisível do livro) | 3,47 ms | 2,3% | 17,8 KB | exterior, guerra, pais, moeda, setores, pesquisa, mercado, economia, empresa, frentes, bens, tesouro, dividas, promissorias, privacao, corpo, personagens, trabalho, carreira, poder, coroa, projetos, segredos, lugar | morte, iniciativas, diretor |
| morte (a morte: a do corpo e a da violência) | 0,77 ms | 0,5% | 0,4 KB | guerra, pais, pesquisa, economia, empresa, frentes, bens, tesouro, dividas, promissorias, privacao, corpo, personagens, trabalho, carreira, poder, coroa, projetos, lugar | iniciativas, diretor |
| amor (o amor que aparece e o namoro que esfria) | 0,08 ms | 0,1% | 0,0 KB | empresa, frentes, promissorias, corpo, personagens | iniciativas, diretor |
| iniciativas (o que os personagens resolvem fazer (o conteúdo)) | 21,75 ms | 14,5% | 2,0 KB | tudo o que veio antes | diretor |
| diretor (o storylet do ano, o agendado ou a linha curta (o conteúdo)) | 19,44 ms | 13,0% | 1,3 KB | tudo o que veio antes | — |
| fora das etapas (nascer, escolher, agir, operar e os robôs) | 54,90 ms | 36,6% | — | — | — |

O save de uma vida (amostra de 1040): mediana 583 KB, p90 724 KB, máximo 1352 KB; o livro é 97,2% dele. A vida de quem herda começa um livro novo, então o save de uma dinastia é o da geração que está viva.

| Portão | Situação | Valor |
|---|---|---|
| O save de uma vida cabe no orçamento: o maior da amostra ≤ 1 MB | ❌ | 1352 KB (mediana 583 KB, 1040 vidas) |
| A CPU por vida não passa de +10% da fatia 1.2 sem decisão registrada | ❌ | 149,98 ms (base 43,74 ms, teto 48,11 ms) |

## Os filhos (fatia 1.4a)

Um filho novo não toma o lugar de outro: cada um tem id próprio (`filho`, `filho2`…), vive o ano, e o conteúdo escrito para "filho" vale para qualquer um. Sem testamento, a herança se divide entre os filhos vivos.

| Filhos por vida | Nenhum | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Vidas | 62,2% | 23,5% | 11,9% | 2,3% | 0,1% |

Entre as vidas com filhos (37,8%), a média é de 1,44 filhos.

| Portão | Situação | Valor |
|---|---|---|
| Família de mais de um filho acontece, sem virar regra: entre 5% e 40% das vidas | ✅ | 14,3% |
| Herança dividida entre irmãos acontece: de quem tem filho para continuar, entre 5% e 50% tem irmãos | ✅ | 16,2% |

## Portões do incremento 1

| Portão | Situação | Valor |
|---|---|---|
| Saturação V5 ≤ 80% | ✅ | 49,1% (base 94,5%) |
| Assinaturas ≥ 1,5× a linha de base | ✅ | 916 (base 563, alvo 845) |
| Desvio da felicidade ≥ 1,3× a linha de base | ✅ | 9,53 (base 5,73, alvo 7,45) |
| Toques por vida ≤ 480 (subiu no incremento 4: três ações escolhidas por ano) | ❌ | 512,1 (base 110,8, teto 480) |

## Portões do incremento 2

| Portão | Situação | Valor |
|---|---|---|
| O mundo nos pontos de virada ≥ 2× (o mundo reage) | ✅ | 11,4% (base 2,9%, alvo 5,8%) |
| Do quintil mais pobre ao mais rico ≥ 1,5× | ✅ | 14,3% (base 3,0%, alvo 4,5%) |
| Do quintil mais rico ao mais pobre ≥ a linha de base (era 1,5× até o incremento 2) | ❌ | 2,7% (base 3,0%) |
| Mobilidade nem determinista nem aleatória (Spearman entre 0,3 e 0,7) | ✅ | 0,34 |
| Saturação V20 ≤ 95% | ✅ | 84,9% (base 95,9%) |
| Assinaturas sem regressão | ✅ | 916 (base 893) |
| CPU por vida ≤ 30 ms | ❌ | 149,98 ms (base 14,5 ms) |

## Portões do incremento 3

| Portão | Situação | Valor |
|---|---|---|
| Herdeiro possível em ≥ 40% das vidas (a dinastia é comum, não rara) | ✅ | 84,4% |
| Dinastias que chegam à 3ª geração ≥ 25% | ✅ | 60,7% (168 dinastias, média de 3,3 gerações) |
| A herança importa sem decidir tudo (Spearman entre gerações entre 0,3 e 0,8) | ❌ | 0,91 (383 heranças) |
| O perfil importa: em 30 anos, o arrojado rende mais na mediana e perde mais no pior caso (laboratório de R$ 100 mil) | ✅ | mediana R$ 274 mil / R$ 379 mil / R$ 688 mil; p10 R$ 227 mil / R$ 183 mil / R$ 128 mil |
| Sem teto de milhões: ≥ 0,5% de quem nasce sem fortuna passa de R$ 100 milhões | ✅ | 2,55% (p99 R$ 207 milhões, maior R$ 5,5 bilhões) |
| Bilionário feito existe e é raro: entre 0,02% e 1% de quem nasce sem fortuna | ✅ | 0,18% |
| Empresa tem risco de verdade: quebram entre 15% e 55% de quem abre | ✅ | 33,9% de 62,1% das vidas que abriram empresa |
| Anos adultos sem acontecimento ≤ 20% (era 30%) | ✅ | 12,5% |
| Saturação V20 sem regressão (≤ 95%) | ✅ | 84,9% |
| Assinaturas sem regressão (≥ 918) | ❌ | 916 |
| Toques por vida ≤ 480 (três ações escolhidas por ano, cada uma em dois toques) | ❌ | 512,1 |
| CPU por vida ≤ 30 ms | ❌ | 149,98 ms |

## Portões do incremento 5 (brincar de deus)

504 vidas que nascem bilionárias ou trilionárias (63 por classe e estratégia), além das sorteadas e das dinastias.

| Portão | Situação | Valor |
|---|---|---|
| Toda jogada acontece em alguma vida | ✅ | 26 de 26 |
| Quem nasce com fortuna brinca de deus: ≥ 60% das vidas fazem uma jogada | ✅ | 95,5% (10,4 jogadas por vida, 378 vidas) |
| O mundo responde: ≥ 50% das jogadas causam um acontecimento depois | ✅ | 76,5% de 3923 jogadas |

- **Jogadas mais feitas pelos robôs:** Inventar um desafio (342), Patrocinar o Carnaval (328), A festa do século (327), Testar uma ideia no bairro (306), Guardar o que se perde (295), Testar um jeito de morar (291), Um conselho que diz não (226), Pix para a cidade inteira (209), Uma estátua sua (189), Uma equipe para desmontar (154), Um mural de problemas (153), Bancar quem quer sair (136), Tornar-se dispensável (130), Uma fundação com seu nome (119), Bancar um presidente (110), Pagar a cura de uma doença (94), Tomar o poder (89), Trazer a Copa do Mundo (89), Ficar no poder (65), Um programa espacial (65), Fundar uma cidade (55), Comprar a estatal (53), Restaurar a monarquia (47), Salvar o país da crise (25), Fundar um país (16), Uma colônia em Marte (10).
- **Mortes numa jogada (a caminho da Lua ou de Marte):** 0 de 504 vidas.

## Portões do incremento 6 (quem manda na empresa e o porquê)

| Portão | Situação | Valor |
|---|---|---|
| Quem manda é decisão: ≥ 30% de quem morre com empresa de R$ 1 milhão mudou a dependência numa escolha | ✅ | 31,6% de 1910 vidas |
| As duas histórias existem: entre quem morre com empresa de R$ 15 milhões, ≥ 10% delegou (dependência ≤ 30) e ≥ 10% centralizou (≥ 60) | ✅ | 26,7% delegaram, 62,6% centralizaram (551 vidas) |
| O porquê à vista: ≥ 20% dos acontecimentos mostram a causa de um ano anterior | ✅ | 41,7% (56,7 por vida) |

- **Jogadas na empresa mais feitas pelos robôs:** Um conselho que diz não (732), Bancar quem quer sair (374), Uma equipe para desmontar (340), Um mural de problemas (333), Tornar-se dispensável (277).
- **Na morte de quem manda:** a empresa perde em média 26,5% do valor; dependência p10 / mediana / p90: 18 / 80 / 80.

## Portões do incremento 7 (as crises acabam, a vida começa sua)

| Portão | Situação | Valor |
|---|---|---|
| Toda crise acaba: 99% duram até 8 anos | ✅ | mediana 2, p99 8, maior 15 anos (14509 crises) |
| Cada vida começa diferente: ≥ 800 começos distintos por 1.000 vidas (histórias até os 6 anos, com a escolha) | ✅ | 985 |
| Decidir desde cedo: ≥ 80% das vidas têm 2 decisões ou mais antes dos 5 anos | ✅ | 100,0% |
| A infância volta: ≥ 30% das vidas têm algo dos 5 aos 12 causado pelos anos até os 4 | ✅ | 51,7% |

## Portões do incremento 8 (o país vivo)

| Portão | Situação | Valor |
|---|---|---|
| As fases têm o tamanho de um Brasil que envelhece: normal 45–72%, aquecida 15–30%, recessão 7–22%, crise 1–8% dos anos | ✅ | 52,0% / 24,9% / 18,0% / 5,0% |
| O país não pisca: até 18 viradas de fase a cada 70 anos | ✅ | 17,7 |
| Os governos se alternam: cada bloco governa de 12% a 40% dos anos, com 2 trocas ou mais por vida | ✅ | a frente popular 16,5%, o bloco liberal 13,2%, a aliança da ordem 14,2%, o centrão 14,6%, a corrente verde 12,7%, o bloco do trabalho 14,8%, a coalizão dos costumes 14,0%; 8,4 trocas por vida |
| A política muda o país: as 4 direções certas | ✅ | ✓ pobreza menor com a frente popular que com o bloco liberal (17,4% × 31,4%); ✓ violência menor com a aliança da ordem que com o bloco liberal (19,3 × 24,3); ✓ crescimento maior com o bloco liberal que com a frente popular (1,45% × 0,86%); ✓ dívida menor com a aliança da ordem que com o centrão (67% × 81% do PIB) |
| O país pesa no trabalho: com desemprego de 10,5% ou mais, a demissão é ≥ 2× mais provável do que com 6,5% ou menos | ✅ | 2,92% contra 0,64% por ano (43252 e 56283 anos de trabalho) |
| O voto aparece e conta: ≥ 1,5 voto por vida, e ≥ 25% dos votos ajudam a eleger quem ganha | ❌ | 1,20 votos por vida, 22,1% elegeram |
| Quem governa decide: no poder, a dívida sobe mais com a populista (arriscada) do que com a responsável (cautelosa), e ≥ 80% de quem governa reforma | ✅ | 2,22 × 0,80 pontos do PIB por ano (149 e 150 governos); 95,9% reformaram |
| A violência do país mata, e pouco: entre 0,5% e 6% das vidas | ✅ | 4,1% |

| Governo | Anos | Crescimento | Desemprego | Inflação | Dívida | Pobreza | Violência | Saúde | Educação | Aprovação |
|---|---|---|---|---|---|---|---|---|---|---|
| a frente popular | 126.599 | 0,9% | 8,2% | 5,1% | 79% | 17,4% | 17,2 | 58 | 57 | 53% |
| o bloco do trabalho | 113.517 | 1,2% | 8,5% | 5,1% | 79% | 21,9% | 20,8 | 47 | 50 | 54% |
| o centrão | 111.827 | 1,3% | 8,4% | 4,9% | 81% | 24,8% | 21,4 | 50 | 50 | 56% |
| a aliança da ordem | 109.268 | 0,7% | 8,5% | 5,5% | 67% | 29,3% | 19,3 | 50 | 43 | 52% |
| a coalizão dos costumes | 107.486 | 1,0% | 8,5% | 4,9% | 73% | 24,9% | 18,5 | 46 | 43 | 54% |
| o bloco liberal | 101.684 | 1,4% | 8,6% | 3,2% | 71% | 31,4% | 24,3 | 39 | 49 | 48% |
| a corrente verde | 97.909 | 0,9% | 8,1% | 4,9% | 65% | 24,7% | 21,1 | 53 | 55 | 47% |
| quem joga | 12.714 | 0,7% | 8,6% | 6,9% | 69% | 25,3% | 18,3 | 53 | 51 | 50% |
| o regime | 6.009 | 1,0% | 9,2% | 10,2% | 19% | 34,7% | 21,1 | 31 | 34 | 41% |

## Portões do incremento 9 (o grupo de empresas)

| Portão | Situação | Valor |
|---|---|---|
| O grupo existe: ≥ 10% de quem tem empresa chega a ter duas ou mais de uma vez | ✅ | 27,1% de 7213 vidas com empresa |
| Fundir e abrir o capital acontecem: ≥ 2% de quem tem empresa funde e ≥ 2% vai para a bolsa | ✅ | 4,6% fundiram, 3,1% abriram o capital |
| Centenas de subsidiárias são possíveis: um grupo de R$ 10 bilhões que compra uma concorrente por ano chega a 100 em até 10 anos | ❌ | nunca (26); nas vidas jogadas, o maior grupo teve 1757 (p99 70) |
| A mesa pesa: com várias empresas dependendo de quem tem talento, cada uma perde ≥ 0,5 ponto de tração | ✅ | 1,19 ponto em média (50418 empresas-ano) |
| Na bolsa, o valor anda com o mercado: a correlação do crescimento com o humor da bolsa é ≥ 0,2 maior que a das fechadas | ✅ | 0,32 na bolsa (4036 empresas-ano) × -0,00 fechadas (179817) |

## Portões do incremento 10 (o mundo lá fora)

| Portão | Situação | Valor |
|---|---|---|
| A crise lá fora chega aqui: ≥ 10% das viradas para recessão ou crise apontam a crise de um país de fora como causa | ✅ | 36,5% de 62670 viradas |
| O dólar anda e volta: p90 ≥ 1,3× o p10, com a mediana entre R$ 4 e R$ 6 | ✅ | p10 R$ 4,07 · mediana R$ 5,01 · p90 R$ 6,21 |
| O dólar pesa na inflação: nos anos em que ele sobe 10% ou mais, a inflação é ≥ 1 ponto maior do que nos anos em que cai 10% ou mais | ✅ | 6,3% × 3,9% |
| O dólar divide os setores: na alta do dólar, a empresa do agro cresce mais e a do comércio menos | ✅ | 0,43 no agro (4101 empresas-ano) × -0,44 no comércio (21305), por ponto de alta (fora da conta: 2 com dinheiro de fora do negócio) |
| Sanções e acordos acontecem e acabam: sanção em 5% a 40% das vidas, acordo em ≥ 30%, e ≥ 90% das sanções acabam em até 15 anos | ❌ | sanção em 41,4%, acordo em 60,6%; 94,4% das sanções acabam em até 15 anos (mediana 4, p90 11) |
| Toda sanção tem um porquê: ≥ 80% apontam a decisão que esfriou a relação (a posse de um governo, a tarifa, o ato de quem governa, uma escolha) | ✅ | 85,1% de 6908 sanções |
| Alinhar-se tem preço e abrir tem prêmio: as 2 direções certas | ✅ | ✓ a OCX sanciona mais com a aliança da ordem (amiga da rival dela) que com a frente popular (amiga dela) (2,26% × 0,12% por ano); ✓ mais acordos com a fronteira aberta (bloco liberal) que fechada (aliança da ordem) (1,54% × 0,18% por ano) |
| Quem governa decide lá fora: ≥ 50% de quem governa faz um ato, e romper traz sanção em até 5 anos em ≥ 30% dos casos, a visita de Estado em ≤ 5% | ✅ | 71,8% de 369 governos; sanção depois de romper 31,6%, depois da visita 1,2% (laboratório de 250 governos) |

| Governo | Anos | Sanções que começaram (por ano) | Acordos que começaram (por ano) |
|---|---|---|---|
| a frente popular | 126.599 | 0,17% | 2,93% |
| o bloco do trabalho | 113.517 | 0,27% | 0,81% |
| o centrão | 111.827 | 0,17% | 0,31% |
| a aliança da ordem | 109.268 | 2,30% | 0,18% |
| a coalizão dos costumes | 107.486 | 1,91% | 0,31% |
| o bloco liberal | 101.684 | 0,59% | 1,54% |
| a corrente verde | 97.909 | 0,18% | 2,49% |
| quem joga | 12.714 | 2,79% | 3,30% |
| o regime | 6.009 | 8,20% | 0,00% |

## Portões do bloco A (o país em números)

| Portão | Situação | Valor |
|---|---|---|
| Os números do país são plausíveis no fim da vida: IDH mediano entre 0,75 e 0,95, Gini mediano entre 0,42 e 0,6 e população mediana entre 150 e 230 milhões | ✅ | IDH 0,809, Gini 0,520, população 191 milhões |
| O país termina diferente de vida para vida: p90 − p10 ≥ 0,03 no IDH e no Gini | ✅ | IDH 0,774–0,853, Gini 0,472–0,563 |
| Os números viram história: cada uma das 5 histórias do país em números aparece em ≥ 2% das vidas | ✅ | pib_recorde 2,4% · desigualdade_no_jornal 2,5% · idh_muito_alto 2,6% · idh_em_queda 3,2% · pais_envelhece 4,9% |

| No fim da vida | p10 | mediana | p90 |
|---|---|---|---|
| IDH | 0,774 | 0,809 | 0,853 |
| Desigualdade (Gini) | 0,472 | 0,520 | 0,563 |
| População (milhões) | 180 | 191 | 202 |
| PIB per capita | R$ 87 mil | R$ 128 mil | R$ 184 mil |

## Life simulator

| Métrica | Valor |
|---|---|
| Saturação V5 / V20 (instâncias já vistas em vidas anteriores) | 49,1% / 84,9% |
| Saturação V5 contando as narrativas de regra (adoeceu, perdeu o emprego…) | 59,4% |
| Efeito da memória (aleatória, V5 sem → com memória) | 53,8% → 45,2% |
| Assinaturas de vida distintas por 1.000 vidas (sem a origem) | 916 (566) |
| Mobilidade: mesmo quintil da origem ao fim | 27,8% |
| Mobilidade: correlação de postos origem × fim (Spearman) | 0,34 |
| Do quintil mais pobre ao mais rico / do mais rico ao mais pobre | 14,3% / 2,7% |
| Patrimônio p90/p10 | 321,2× (p10 R$ 183 mil, p90 R$ 59 milhões) |
| Desvio-padrão da felicidade média da vida | 9,53 |
| Vidas com patrimônio negativo ao morrer | 1,1% |
| Mudanças de estado causadas pelo jogador | 44,3% |
| Toques por vida | 512,1 |
| Tempo de CPU por vida | 149,98 ms |
| Ações (fichas usadas) por vida | 156,0 |
| Mortes na família por vida | 5,0 |
| Pontos de virada que vêm do mundo (não do jogador) | 11,4% |

### Dinheiro e dinastia

| Métrica | Valor |
|---|---|
| Operações na carteira por vida (aplicar, resgatar, trocar o perfil) | 44,2 |
| Vidas que terminam com alguém para continuar a história | 84,4% (filho ou filha 35,0%, sobrinho ou sobrinha 47,9%, o par 0,5%, o amigo 0,9%) |
| Dinastias: gerações em média / chegam à 3ª / chegam à 5ª | 3,3 / 60,7% / 34,5% |
| Idade de quem herda ao começar (mediana) / herança mediana | 38 anos / R$ 4,6 milhões |
| Mobilidade entre gerações (Spearman, patrimônio de quem morreu × do herdeiro) | 0,91 |

### Empresa e riqueza

| Métrica | Valor |
|---|---|
| Vidas que abriram empresa (pela folha ou por um storylet) | 62,1% |
| Entre quem abriu: quebrou / vendeu | 33,9% / 26,7% |
| Quem nasce sem fortuna (classes 0 a 3, 7069 vidas): mediana / p90 / p99 / maior | R$ 1,7 milhão / R$ 38 milhões / R$ 207 milhões / R$ 5,5 bilhões |
| Quem nasce sem fortuna e passa de R$ 10 milhões / R$ 100 milhões / R$ 1 bilhão | 29,52% / 2,55% / 0,18% |

### Anos com vida

| Métrica | Valor |
|---|---|
| Anos adultos (18+) sem nenhum acontecimento, só a linha curta | 12,5% |
| Storylets apresentados por vida / ações (fichas usadas) por vida | 63,9 / 156,0 |

Laboratório de perfis: R$ 100 mil por 30 anos, rebalanceados todo ano, nos mesmos 750 sorteios do país para os três perfis:

| Perfil | p10 | Mediana | p90 |
|---|---|---|---|
| conservador | R$ 227 mil | R$ 274 mil | R$ 332 mil |
| moderado | R$ 183 mil | R$ 379 mil | R$ 696 mil |
| arrojado | R$ 128 mil | R$ 688 mil | R$ 3 milhões |

Patrimônio ao morrer por perfil de investidor (estratégia aleatória, perfil sorteado aos 18):

| Perfil | Vidas | p10 | Mediana | p90 |
|---|---|---|---|---|
| conservador | 831 | R$ 161 mil | R$ 2 milhões | R$ 28 milhões |
| moderado | 858 | R$ 164 mil | R$ 2 milhões | R$ 27 milhões |
| arrojado | 811 | R$ 172 mil | R$ 2 milhões | R$ 46 milhões |

Origem escolhida (6 vidas por estratégia e classe, fora das métricas acima):

| Origem | Vidas | Idade média | Patrimônio mediano ao morrer | Felicidade média |
|---|---|---|---|---|
| extrema pobreza | 24 | 69,6 | R$ 1,4 milhão | 73,5 |
| pobre | 104 | 69,4 | R$ 1,6 milhão | 73,7 |
| remediada | 24 | 72,2 | R$ 1,3 milhão | 76,0 |
| media | 64 | 71,8 | R$ 3 milhões | 73,2 |
| rica | 64 | 69,8 | R$ 7,3 milhões | 76,0 |
| muito rica | 144 | 71,8 | R$ 17 milhões | 76,0 |
| bilionaria | 356 | 72,6 | R$ 2,5 bilhões | 75,5 |
| trilionaria | 276 | 70,9 | R$ 546 bilhões | 76,5 |

### O mundo reage

| Métrica | Valor |
|---|---|
| Anos em cada fase do ciclo (normal / economia aquecida / recessão / crise) | 52% / 25% / 18% / 5% |
| Notícias do país por vida | 48,0 |
| Demissões por vida / vindas de uma recessão ou crise | 0,53 / 47,4% |
| Carreiras distintas (setor × jeito de trabalhar) por 1.000 vidas | 23 |
| Setor do último trabalho | serviço público 59% · serviços 14% · saúde 11% · cultura e internet 5% · sem setor 4% · comércio 2% · construção 2% · transporte e entregas 2% · agro 1% · indústria 1% · tecnologia 1% · finanças 0% · educação 0% |

| Vida | 2ª | 3ª | 4ª | 5ª | 10ª | 15ª | 20ª |
|---|---|---|---|---|---|---|---|
| Já visto antes | 21% | 33% | 42% | 49% | 70% | 80% | 85% |

Matriz de mobilidade (linhas: quintil da riqueza da família ao nascer; colunas: quintil do patrimônio ao morrer):

| Origem ↓ / Fim → | Q1 | Q2 | Q3 | Q4 | Q5 |
|---|---|---|---|---|---|
| Q1 | 31% | 21% | 17% | 17% | 14% |
| Q2 | 30% | 23% | 16% | 18% | 13% |
| Q3 | 24% | 25% | 20% | 18% | 14% |
| Q4 | 13% | 24% | 25% | 23% | 16% |
| Q5 | 3% | 8% | 23% | 24% | 43% |

Por classe de origem:

| Classe de origem | Vidas | Idade média | Patrimônio mediano | Felicidade média |
|---|---|---|---|---|
| extrema pobreza | 8% | 70,7 | R$ 1,3 milhão | 73,3 |
| família pobre | 24% | 70,6 | R$ 1,4 milhão | 73,7 |
| família remediada | 20% | 71,6 | R$ 1,6 milhão | 74,1 |
| classe média | 18% | 71,1 | R$ 2,3 milhões | 73,9 |
| família rica | 13% | 70,9 | R$ 5 milhões | 74,4 |
| família muito rica | 13% | 71,4 | R$ 19 milhões | 74,6 |
| família bilionária | 3% | 74,7 | R$ 3,3 bilhões | 77,0 |

## Repetição

- **Dentro de uma vida:** 8,1% das aparições repetem uma instância já vista na mesma vida; pior vida: 28,9%.
- **Texto repetido entre vidas:** 24,3% dos textos de uma vida (eventos, personagens e linhas, já renderizados) são idênticos a algum texto de uma vida anterior.
- **Mais repetidos na mesma vida** (repetições a cada 100 aparições): `namoro` 3,0 · `aposentadoria` 1,5 · `irmao_nasce` 0,5 · `o_sonho_que_ficou` 0,5 · `avo_mesada_escondida#avo` 0,4 · `namoro_esfriou#amor` 0,3

## Dilemas

Medidos em três bolsos de adulto: pobre (R$ 1 mil na conta e R$ 18 mil de renda por ano), típico (R$ 10 mil na conta e R$ 30 mil de renda por ano), rico (R$ 50 milhões na conta e R$ 600 mil de renda por ano). Os storylets que pedem empresa se medem com uma de R$ 1 milhão, inteira de quem joga.

- **Falsos dilemas** (uma opção é melhor ou igual em tudo, com as mesmas consequências futuras): nenhum, nos três bolsos
- **Arriscar nunca compensa** (há opção arriscada, mas a mais segura também tem o maior valor esperado, num estado típico da idade; contam só os storylets com 2 ou mais opções sem condição e alguma com risco, os que a conta olha): pobre 207 de 421 (49%) · típico 206 de 421 (49%) · rico 222 de 421 (53%). Algumas são armadilhas de propósito.
  - No típico: `esporte_depois_da_aula`, `fome_no_fim_do_mes`, `brigas_de_madrugada`, `peito_chiando`, `acidente_em_casa`, `surto_no_bairro`, `crescer_devagar`, `crianca_ansiosa`, `asma_na_educacao_fisica`, `vape_festa`, `apagao_no_morro`, `briga_na_cozinha`, `bet`, `vicio_aposta`, `casamento`, `filho`, `burnout`, `pressao_alta`, `queda`, `amor_proposta_fora`, `amor_sempre_trabalhando`, `filho_saude_fragil`, `ex_liga_de_madrugada`, `ex_nas_redes`, `ex_cobra`, `mais_um_filho`, `irmao_mais_velho_defende`, `cobranca_da_magoa`, `chefe_hora_extra`, `chefe_magoado_cobra`, `colega_rouba_ideia`, `romance_no_trabalho`, `colega_de_licenca`, `o_caso_vem_a_tona`, `devedor_some`, `cobranca_do_filho`, `planilha_das_dividas`, `casamento_dos_outros`, `o_primeiro_palco`, `o_video_que_viralizou`, `o_debate_na_tv`, `o_quarto_vazio`, `o_natal_barulhento`, `mais_um_para_a_mesa`, `o_radio_da_cozinha`, `a_convocacao`, `filho_convocado`, `racionamento`, `fabrica_de_municao`, `o_veterano`, `quartel_sem_verba`, `quem_aprendeu_ensina`, `a_volta_do_carrinho`, `o_guiche_fechado`, `a_bateria_disputada`, `a_caixa_de_formas`, `a_foto_da_fila`, `a_vaga_que_ja_foi`, `a_encomenda_grande`, `olimpiada_do_instituto`, `contaram_do_caso`, `a_divida_escondida`, `a_divida_vem_a_tona`, `a_festa_escondida`, `a_foto_da_festa`, `contaram_do_esquema`, `a_auditoria`, `o_neto_no_fim_de_semana`, `sorte_grande_estrela`, `sorte_grande_presidencia`, `a_janela_da_sala`, `a_pasta_dos_filhos`, `o_sapato_que_molha`, `a_carteira_do_fundo`, `a_prova_da_noite`, `a_fila_dos_brinquedos`, `o_convite_da_roda`, `cheiro_da_fabrica`, `domingo_de_folga`, `contrato_por_hora`, `geladeira_vazia`, `bolsa_de_estudos`, `dizimo`, `briga_dos_pais`, `aperto_do_mes`, `recaida_cigarro`, `investimento_furado`, `quarto_dividido`, `briga_por_heranca`, `trazer_para_perto`, `transferencia_da_firma`, `o_acompanhante`, `a_mao_que_formigou`, `a_resposta_atrasada`, `a_prancheta`, `o_ano_livre`, `a_fatura_lembra`, `a_piada_que_voce_entendeu`, `os_brasileiros_de_la`, `seca_no_sertao`, `ceu_de_fumaca`, `consorcio`, `crise_de_ansiedade`, `bater_o_pe_com_o_chefe`, `curso_nota_media`, `curso_nota_baixa`, `emprego_saude`, `emprego_tecnologia`, `emprego_engenharia`, `negocio_no_aperto`, `proposta_na_expansao`, `bico_na_expansao`, `fila_do_emprego`, `plantao_lotado`, `black_friday`, `alavancagem`, `negocio_da_familia_quebra`, `hospital_sem_insumo`, `giz_do_proprio_bolso`, `turno_extra_na_fabrica`, `shows_cancelados`, `clinica_particular_contrata`, `ferias_coletivas`, `padrao_aperta`, `piramide_no_grupo`, `fiador`, `fazenda_a_venda`, `cidadania_do_bisavo`, `royalties_secaram`, `mensalidade_da_escola`, `construtora_quebrou`, `arrojado_na_queda`, `pai_rico_filho_nobre_neto_pobre`, `holding_da_familia`, `rumo_a_lua`, `prefeito_da_cidade_nova`, `onu_nao_reconhece`, `greve_na_ilha`, `taxar_grandes_fortunas`, `documentario`, `convite_para_ministro`, `empresa_quebrou`, `investidor_anjo`, `processo_trabalhista`, `fiscalizacao`, `depois_da_venda`, `choque_de_culturas`, `conglomerado_com_desconto`, `o_conselho_vetou`, `acampamento_na_porta`, `ferias_do_dono`, `o_primeiro_bilhao`, `dalva_disse_nao`, `quando_voce_vende`, `pelada_de_quinta`, `joelho_da_pelada`, `obra_do_predio`, `colesterol_alto`, `chefe_novo`, `compra_por_impulso`, `reforma_da_casa`, `festa_de_sao_joao`, `gravidez_surpresa`, `celular_dos_pais`, `copa_do_mundo`, `bateu_o_carro`, `aposentadoria_ativa`, `cirurgia_de_catarata`, `doar_em_vida`, `o_recall`, `a_licitacao`, `eleicao_de_fachada`, `teste_por_indicacao`, `acusado_de_nepotismo`, `plantao_que_nao_acaba`, `paciente_famoso`, `cliente_preso`, `caso_do_poderoso`, `ocorrencia_perigosa`, `deploy_de_sexta`, `pane_no_voo`, `critico_no_salao`, `noite_de_corridas`, `dono_do_clube`, `viagem_la_para_fora`, `a_opa_da_rival`, `a_opa_do_fundo`, `idh_em_queda`, `governo_que_voce_elegeu_frente_popular`, `governo_que_voce_elegeu_centrao`, `desemprego_em_alta`, `vaga_sobrando`, `assalto_no_onibus`, `grade_na_janela`, `fila_do_posto`, `protesto_na_avenida`, `blitz_toda_noite`, `enchente_na_cidade`, `operacao_policial`, `presidir_cpi`, `queda_do_cargo`, `escandalo_do_lobby`, `cade_investiga`, `o_processo_da_marca`, `tomar_o_poder`, `restaurar_a_monarquia`.
  - No pobre, a mais que no típico: `entregador_chuva`, `frete_sumiu`, `imovel_na_baixa`, `pib_recorde`; a menos: `fila_do_emprego`, `chefe_novo`, `cliente_preso`.
  - No rico, a mais que no típico: `carreira_futebol`, `mei_negocio`, `confeitaria_da_vo`, `viralizou`, `sociedade_amigo`, `crise_40`, `vereador`, `herdeiro_gastao`, `tentar_outra_cidade`, `zona_franca`, `vaga_no_agro`, `emprego_negocios`, `franquia`, `montadora_vai_fechar`, `gerente_do_banco`, `seguranca_particular`, `lista_dos_mais_ricos`, `fundacao_com_seu_nome`, `time_a_venda`, `o_ministro_na_sala`, `largar_tudo`, `lesao_grave`, `pib_recorde`, `pais_envelhece`; a menos: `negocio_no_aperto`, `alavancagem`, `giz_do_proprio_bolso`, `fazenda_a_venda`, `royalties_secaram`, `depois_da_venda`, `desemprego_em_alta`, `queda_do_cargo`.

## Storylets

- **Mortos (nunca aparecem):** nenhum
- **Raros (em menos de 0,5% das vidas):** `a_baba_foi_embora`, `intercambio`, `ainda_mora_com_pais`, `burnout`, `chefe_amigo`, `reencontro_paixao`, `pais_envelhecem`, `vereador`, `rebaixamento`, `fim_carreira`, `parcela_da_tv`, `reconciliacao`, `padrinho_casamento`, `pais_aposentados`, `briga_de_casal`, `filho_adolescente_porta`, `filho_pede_ajuda`, `filho_distante`, `caramelo_envelhece`, `amor_sempre_trabalhando`, `amor_quadro_de_tarefas`, `filho_briga_na_escola`, `filho_hamburgueria`, `filho_foi_embora`, `filho_missao`, `filho_planilha_da_velhice`, `ex_liga_de_madrugada`, `ex_internado`, `segunda_chance`, `ex_cobra`, `ex_saudade_de_quem_foi`, `irmaos_brigam`, `mesa_cheia`, `irmao_separou`, `chefe_elogia`, `chefe_magoado_cobra`, `homenagem_no_trabalho`, `o_caso_vem_a_tona`, `amor_desconfia`, `cobrar_divida`, `devedor_some`, `ajudar_com_a_casa`, `festa_de_80`, `as_criancas_perguntam`, `amor_vai_embora`, `formatura_tardia`, `planilha_das_dividas`, `casamento_dos_outros`, `a_capa_da_revista`, `o_preco_do_imperio`, `calote_no_noticiario`, `quem_cuida_de_quem_cuida`, `a_ultima_vaga`, `rua_contra_a_taxa_da_coroa`, `a_conta_da_coroa`, `filho_convocado`, `racionamento`, `fabrica_de_municao`, `guerra_na_escola`, `o_veterano`, `desfile_de_sete_de_setembro`, `quartel_sem_verba`, `a_cobranca_da_escola`, `onde_os_minutos_se_perdiam`, `quinze_de_quinze`, `a_volta_do_carrinho`, `a_moradora_e_o_robo`, `o_diploma_de_um_lado_so`, `a_placa_ou_a_bolsa`, `a_maquina_parou`, `a_primeira_frase`, `bolsa_de_iniciacao`, `greve_da_federal`, `edital_da_ciencia`, `o_laboratorio_apaga_a_luz`, `dezessete_minutos`, `a_manchete_do_onibus`, `contaram_do_caso`, `chantagem_do_caso`, `confessar_o_caso`, `desabafar_o_caso`, `a_divida_vem_a_tona`, `contaram_da_divida`, `confessar_a_divida`, `contaram_da_festa`, `o_dia_do_sonho_imperio`, `o_dia_do_sonho_presidencia`, `a_promessa_cobrada`, `o_seu_sonho_nas_maos`, `o_neto_no_fim_de_semana`, `o_neto_pergunta_do_sonho`, `a_janela_da_sala`, `o_ponto_com_rampa`, `a_pasta_dos_filhos`, `tocar_o_negocio`, `happy_hour`, `renegociar_cartao`, `treinar_no_clube`, `carro_de_presente`, `estagio_do_pai`, `apartamento_de_presente`, `dizimo`, `sair_de_casa_cedo`, `negocio_em_crise`, `cofrinho_cheio`, `vestibular_preparado`, `aperto_do_mes`, `aluguel_caro`, `recaida_cigarro`, `reencontro_amigo_brigado`, `lembranca_primeiro_amor`, `bolsa_na_faculdade`, `briga_por_heranca`, `uma_vida_menor`, `a_casa_que_ficou`, `o_filho_traduz`, `o_seu_outro_passaporte`, `zona_franca`, `concurso_em_brasilia`, `vaga_no_agro`, `tentar_a_vida_na_europa`, `transito_de_sp`, `despejo`, `cara_de_comercial`, `mestrado_fora`, `proposta_pelo_negocio`, `emprego_negocios`, `emprego_engenharia`, `emprego_artes`, `fila_do_emprego`, `ex_aluno`, `proposta_remota`, `black_friday`, `robos_na_fabrica`, `obra_parada`, `safra_recorde`, `bonus_do_banco`, `negocio_da_familia_quebra`, `vaga_na_empresa_dele`, `giz_do_proprio_bolso`, `filial_fechando`, `vendas_recorde`, `turno_extra_na_fabrica`, `segundo_carro`, `layoff_por_email`, `clientes_em_panico`, `pedreiro_vale_ouro`, `quebra_de_safra`, `cursinho_paga_bem`, `ferias_coletivas`, `acoes_da_startup`, `filho_quer_capital`, `royalties_secaram`, `montadora_vai_fechar`, `construtora_quebrou`, `lista_dos_mais_ricos`, `time_a_venda`, `holding_da_familia`, `trazer_a_copa`, `cura_de_doenca`, `programa_espacial`, `fundar_uma_cidade`, `os_dois_lados`, `a_copa_chegou`, `resultado_da_pesquisa`, `lancamento`, `inauguracao_da_cidade`, `fundacao_premio`, `desvio_na_fundacao`, `ex_aluna_da_fundacao`, `hospital_da_fundacao`, `floresta_invadida`, `cozinha_da_fundacao`, `cpi_da_campanha`, `elefante_branco`, `patente_da_cura`, `nova_tentativa_da_pesquisa`, `asteroide_com_seu_nome`, `cidade_alagou`, `prefeito_da_cidade_nova`, `desfile_das_campeas`, `receita_no_seu_pe`, `segundo_foguete`, `taxar_grandes_fortunas`, `sequestro_frustrado`, `documentario`, `rival_bilionario`, `convite_para_ministro`, `herdeiros_de_olho`, `rua_com_seu_nome`, `os_onibus_de_novo`, `a_escola_de_novo`, `as_visitas_de_novo`, `as_casas_de_novo`, `a_agua_de_novo`, `as_arvores_de_novo`, `a_lingua_de_novo`, `a_sirene_de_novo`, `rodada_grande`, `abrir_capital`, `acionistas_furiosos`, `dez_anos_de_empresa`, `capa_de_revista`, `safra_da_fazenda`, `choque_de_culturas`, `subsidiaria_esquecida`, `oferta_pela_subsidiaria`, `conglomerado_com_desconto`, `primeiro_balanco_na_bolsa`, `grupo_na_capa`, `fusao_de_iguais`, `o_mural_do_boton`, `presidente_pediu_as_contas`, `startup_dos_ex_funcionarios`, `carta_branca`, `quem_manda_se_voce_faltar`, `a_empresa_anda_sozinha`, `o_sindicato_dos_dez_mil`, `a_avenida_com_o_seu_nome`, `o_logo_no_aeroporto`, `o_ministro_liga`, `a_seguranca_da_lista`, `o_primeiro_bilhao`, `o_mais_rico_quer_a_sua_empresa`, `trabalhar_para_que`, `a_cidade_sem_onibus`, `a_sala_das_cartas`, `a_caixa_dos_nao`, `ninguem_diz_nao`, `dalva_disse_nao`, `quando_voce_vende`, `o_ministro_na_sala`, `quanto_e_isso`, `os_partidos_na_sua_sala`, `obra_do_predio`, `compativel_para_medula`, `bodas_de_prata`, `cobrir_a_tatuagem`, `convite_para_o_palco_grande`, `gravidez_surpresa`, `aluguel_com_nome_sujo`, `feirao_limpa_nome`, `carona_de_madrugada`, `pai_namorando_de_novo`, `celular_dos_pais`, `faculdade_depois_dos_60`, `segredo_de_familia`, `amigo_sumiu_e_voltou`, `amigo_ficou_rico`, `filho_apresenta_namoro`, `ferias_com_a_familia_do_amor`, `aposentado_quer_ajudar_na_empresa`, `filho_quer_trabalhar_na_empresa`, `sucessao_na_empresa`, `netos_nas_ferias`, `doar_em_vida`, `caixa_sobrando`, `ano_no_prejuizo`, `greve_do_piso`, `o_recall`, `imposto_do_ano`, `receita_recorde`, `a_licitacao`, `etiqueta_real`, `internato_real`, `paparazzi_real`, `casamento_real`, `assinatura_real`, `mordomias_reais`, `jubileu`, `infancia_no_palacio`, `conta_na_suica`, `protesto_na_praca`, `general_ambicioso`, `eleicao_de_fachada`, `teste_por_indicacao`, `bola_autografada`, `peneira_do_sobrenome`, `cargo_no_gabinete`, `operacao_no_gabinete`, `assumir_a_fazenda`, `picadeiro`, `circo_vai_embora`, `naturalizacao`, `escola_militar`, `anos_depois_do_poder`, `tribunal_internacional`, `conselho_dos_generais`, `acusado_de_nepotismo`, `vida_depois_da_coroa`, `o_preco_remarcado`, `a_impressora_ligada`, `plantao_que_nao_acaba`, `paciente_famoso`, `cliente_duvidoso`, `cliente_preso`, `caso_do_poderoso`, `ocorrencia_perigosa`, `deploy_de_sexta`, `proposta_em_dolar`, `aluno_impossivel`, `pane_no_voo`, `final_da_copa`, `proposta_da_europa`, `lesao_grave`, `hit_viral`, `turne_nacional`, `papel_da_vida`, `livro_viralizou`, `critico_no_salao`, `cliente_perdeu_tudo`, `noite_de_corridas`, `obra_atrasada`, `promocao_em_outra_cidade`, `paparazzi`, `contrato_publicitario`, `cancelado`, `fa_obcecado`, `guerra_de_precos`, `concorrente_nova`, `concorrente_quebrou`, `a_parcela_do_banco`, `faltou_gente`, `vista_da_cobertura`, `mansao_vazia`, `shopping_lotado`, `fim_de_semana_no_sitio`, `feriado_na_praia`, `safra_ou_geada`, `ilha_particular`, `carro_de_luxo_na_rua`, `helicoptero_no_teto`, `festa_no_iate`, `jatinho_para_onde`, `leilao_da_obra`, `cavalo_campeao`, `dono_do_clube`, `setor_afundou`, `exportacao_bate_recorde`, `importado_ficou_caro`, `dolar_virou_salario`, `sancao_parou_o_porto`, `ameaca_de_sancao`, `guerra_comercial`, `fronteira_fechada`, `importado_invadiu`, `a_opa_da_rival`, `a_opa_do_fundo`, `o_conselho_te_chama`, `governo_que_voce_elegeu_frente_popular`, `governo_que_voce_elegeu_bloco_liberal`, `governo_que_voce_elegeu_corrente_verde`, `governo_que_voce_elegeu_bloco_do_trabalho`, `governo_que_voce_elegeu_coalizao_dos_costumes`, `governo_que_voce_elegeu_alianca_da_ordem`, `governo_que_voce_elegeu_centrao`, `juros_altos_na_fatura`, `divida_publica_assusta`, `protesto_na_avenida`, `oposicao_na_tv`, `ministro_pede_ajuste`, `violencia_vira_manchete`, `greve_geral`, `bonanca_no_governo`, `convite_do_partido`, `vida_depois_da_condenacao`, `decreto_da_economia`, `crise_internacional`, `regra_sob_medida`, `escandalo_do_lobby`, `cade_investiga`, `jornal_e_o_aliado`, `familia_descobre_o_testamento`, `o_bicho_herdeiro`, `o_cartel_vazou`, `o_rival_quer_comprar`, `o_processo_da_marca`, `ficar_no_poder`, `tomar_o_poder`, `restaurar_a_monarquia`
- **Na beira (as 20 que menos aparecem, em vidas de 10000):** `clientes_em_panico` 1 · `inauguracao_da_cidade` 1 · `cidade_alagou` 1 · `prefeito_da_cidade_nova` 1 · `abrir_capital` 1 · `trabalhar_para_que` 1 · `greve_do_piso` 1 · `dono_do_clube` 1 · `restaurar_a_monarquia` 1 · `filho_planilha_da_velhice` 2 · `o_preco_do_imperio` 2 · `a_placa_ou_a_bolsa` 2 · `cursinho_paga_bem` 2 · `fundar_uma_cidade` 2 · `floresta_invadida` 2 · `asteroide_com_seu_nome` 2 · `taxar_grandes_fortunas` 2 · `subsidiaria_esquecida` 2 · `fusao_de_iguais` 2 · `carta_branca` 2
- **Apresentados por vida:** 63,9 · **com causa anterior (cadeia):** 101,6 · **maior distância causa→consequência:** 50,0 anos em média
- **Vidas com 3 pontos de virada no cartão:** 99,9%

<details><summary>Frequência de cada storylet (% das vidas em que aparece)</summary>

| Storylet | Tipo | Vidas |
|---|---|---|
| `primeiro_dia_escola` | evento | 99,5% |
| `namoro` | evento | 98,7% |
| `o_que_voce_quer_da_vida` | evento | 98,2% |
| `luto` | npc | 89,3% |
| `enem` | evento | 82,4% |
| `o_sonho_que_ficou` | evento | 73,8% |
| `trabalho_grande` | acao | 73,5% |
| `programa_junto` | acao | 69,9% |
| `casamento_do_irmao` | evento | 68,3% |
| `aposentadoria` | evento | 64,2% |
| `curso_online` | acao | 64,1% |
| `bico_adulto` | acao | 63,4% |
| `correr_no_quintal` | acao | 60,9% |
| `ler_gibi` | acao | 58,0% |
| `primeiro_voto` | evento | 57,9% |
| `parquinho` | acao | 57,2% |
| `almoco_domingo` | acao | 54,2% |
| `irmao_nasce` | evento | 53,0% |
| `tocar_empresa` | acao | 52,6% |
| `conversar_de_verdade` | acao | 52,4% |
| `padrinho_do_sobrinho` | evento | 51,6% |
| `o_que_voce_quer_do_amor` | evento | 51,1% |
| `formatura` | evento | 50,5% |
| `mochilao` | acao | 49,3% |
| `avo_mesada_escondida` | npc | 48,9% |
| `o_que_ficou_no_armario` | evento | 47,6% |
| `dizer_umas_verdades` | acao | 46,6% |
| `ligar_amigo` | acao | 45,7% |
| `pedir_emprestado` | acao | 45,5% |
| `presente_certo` | acao | 44,8% |
| `primeiro_emprego` | evento | 44,8% |
| `pedir_um_pix` | acao | 44,6% |
| `pedir_conselho` | acao | 43,9% |
| `visitar_familia` | acao | 43,9% |
| `cuidar_da_doenca` | npc | 43,3% |
| `saudade_de_voce` | npc | 43,1% |
| `perdeu_emprego_na_crise` | npc | 42,7% |
| `doente_crianca` | npc | 42,3% |
| `demissao` | evento | 42,0% |
| `paquerar` | acao | 41,8% |
| `oferecer_ajuda` | acao | 40,9% |
| `estudar_concurso` | acao | 40,3% |
| `caminhada` | acao | 40,1% |
| `academia` | acao | 39,9% |
| `baile_terceira_idade` | acao | 39,0% |
| `namoro_esfriou` | evento | 38,0% |
| `vontade_ver_o_mar` | npc | 37,8% |
| `o_nome_dito_rindo` | evento | 37,6% |
| `estudar_escola` | acao | 36,3% |
| `ler_livros` | acao | 36,1% |
| `ouvir_historia` | acao | 35,8% |
| `pos_graduacao` | acao | 34,9% |
| `filho_adolescente` | evento | 34,9% |
| `hidro_com_a_turma` | acao | 34,1% |
| `esperou_por_voce` | npc | 33,3% |
| `rabiscar_parede` | acao | 33,3% |
| `correr` | acao | 32,8% |
| `estudar_enem` | acao | 32,7% |
| `primeiro_domingo_longe` | evento | 32,5% |
| `briga_com_o_irmao` | evento | 32,2% |
| `o_ultimo_biscoito` | evento | 31,9% |
| `perguntar_porque` | acao | 31,8% |
| `reclama_que_voce_sumiu` | npc | 31,1% |
| `balde_da_pracinha` | evento | 31,0% |
| `videogame_do_amigo` | acao | 30,9% |
| `cupido_do_irmao` | acao | 30,9% |
| `creche_ou_vo` | evento | 30,4% |
| `check_up` | acao | 30,3% |
| `cortar_gastos` | acao | 29,8% |
| `estudar_tabuada` | acao | 29,7% |
| `falando_bem_de_voce` | npc | 29,5% |
| `guardar_dinheiro` | acao | 29,5% |
| `a_primeira_segunda_feira` | evento | 29,0% |
| `filho_formatura` | evento | 29,0% |
| `role` | acao | 28,9% |
| `show_no_estadio` | acao | 28,7% |
| `natacao_no_clube` | acao | 28,4% |
| `ajudar_em_casa` | acao | 28,3% |
| `pedir_desculpas` | acao | 28,2% |
| `quem_ensina_iris` | evento | 28,2% |
| `pre_escola` | evento | 28,1% |
| `estudar_faculdade` | acao | 28,1% |
| `festa_da_cidade` | acao | 27,9% |
| `eleicao_geral` | evento | 27,5% |
| `eleicao_das_bandeiras` | evento | 27,5% |
| `bullying_recreio` | evento | 27,4% |
| `acidente_em_casa` | evento | 27,4% |
| `bilhete_carinhoso` | npc | 27,3% |
| `cuidar_de_doente` | acao | 27,1% |
| `o_luto_que_esperou` | evento | 26,7% |
| `vontade_viagem_com_amigo` | npc | 26,7% |
| `piada_no_grupo` | npc | 26,3% |
| `vontade_de_um_bicho` | npc | 26,2% |
| `a_crise_dos_cinquenta` | evento | 25,9% |
| `amigo_em_apuros` | npc | 25,4% |
| `encontro` | acao | 25,0% |
| `visitar_o_tumulo` | acao | 24,6% |
| `perdeu_aniversario` | npc | 24,3% |
| `empresa_quebrou` | evento | 24,3% |
| `historias_ou_telas` | evento | 23,7% |
| `pelada` | acao | 23,7% |
| `a_cadeira_guardada` | evento | 23,4% |
| `bico_adolescente` | acao | 22,6% |
| `rebalancear` | acao | 22,3% |
| `festa_80` | evento | 22,3% |
| `vontade_voltar_a_terra` | npc | 22,3% |
| `socorro_com_as_criancas` | acao | 22,2% |
| `vacina_no_posto` | evento | 22,1% |
| `cachorro_caramelo` | evento | 21,2% |
| `avo_conta_historias` | npc | 21,2% |
| `a_campainha_quatro_vezes` | evento | 21,2% |
| `cursinho_pago` | acao | 21,1% |
| `previdencia` | acao | 20,6% |
| `o_nome_no_papel` | evento | 20,4% |
| `cozinhar_com_a_avo` | acao | 20,4% |
| `primeiro_investimento` | evento | 20,1% |
| `ensinar_o_bolo` | acao | 20,1% |
| `amor_quer_casar` | npc | 20,0% |
| `tentar_um_filho` | acao | 19,8% |
| `primeiro_celular` | evento | 19,8% |
| `futebol_de_varzea` | acao | 19,7% |
| `biblioteca_fechada` | evento | 19,5% |
| `visitar_de_longe` | acao | 19,4% |
| `festa_junina` | evento | 19,4% |
| `festa_tema` | evento | 19,2% |
| `hora_extra` | acao | 18,9% |
| `tempo_com_amor` | acao | 18,6% |
| `esporte_depois_da_aula` | evento | 18,6% |
| `a_giria_de_volta` | evento | 18,5% |
| `a_festa_escondida` | evento | 18,2% |
| `casamento` | npc | 18,1% |
| `a_caixa_da_infancia` | evento | 18,0% |
| `viajar_com_o_amigo` | acao | 17,9% |
| `vender_doce` | acao | 17,9% |
| `primeiro_beijo` | evento | 17,8% |
| `a_caixa_de_formas` | evento | 17,8% |
| `a_pergunta_da_crianca` | evento | 17,7% |
| `primeira_palavra` | evento | 17,6% |
| `viagem_la_para_fora` | evento | 17,3% |
| `curso_nota_alta` | evento | 17,3% |
| `o_bebe_chegou` | evento | 17,1% |
| `pai_ausente_volta` | npc | 17,0% |
| `a_marquinha_no_braco` | evento | 16,4% |
| `voltar_a_estudar` | acao | 16,0% |
| `quem_lembra_de_voce` | evento | 15,9% |
| `o_ano_livre` | evento | 15,9% |
| `entregas` | acao | 15,9% |
| `a_padaria_apagada` | evento | 15,5% |
| `a_fatura_lembra` | evento | 15,5% |
| `filho` | npc | 15,5% |
| `banda_garagem` | evento | 15,5% |
| `copa_na_infancia` | evento | 15,5% |
| `mesada` | evento | 15,4% |
| `sao_joao` | acao | 15,4% |
| `e_agora` | evento | 15,4% |
| `feira_ciencias` | evento | 15,2% |
| `a_vacina_no_posto` | evento | 15,1% |
| `pisa_em_ovos` | npc | 15,1% |
| `dois_cartazes` | evento | 15,0% |
| `ingles_crianca` | acao | 14,9% |
| `visita_na_sua_cidade` | evento | 14,7% |
| `chimarrao` | acao | 14,4% |
| `emprego_saude` | evento | 14,4% |
| `catapora` | evento | 14,4% |
| `investir_tesouro` | acao | 14,4% |
| `a_foto_da_fila` | evento | 14,1% |
| `sessenta_pares` | evento | 14,0% |
| `uma_terca_sem_nada` | evento | 13,9% |
| `o_nome_da_nascente` | evento | 13,8% |
| `praia` | acao | 13,8% |
| `o_jantar_sem_celular` | evento | 13,5% |
| `o_primeiro_palco` | evento | 13,4% |
| `viagem_realizada` | evento | 13,4% |
| `o_sapato_que_molha` | evento | 13,3% |
| `fome_no_fim_do_mes` | evento | 13,2% |
| `a_sexta_de_lucia` | evento | 13,1% |
| `curso_nota_media` | evento | 13,0% |
| `a_vaga_que_volta` | evento | 12,7% |
| `orgulho_da_formatura` | npc | 12,7% |
| `o_radio_da_cozinha` | evento | 12,7% |
| `o_bolo_na_calcada` | evento | 12,7% |
| `a_diferenca` | evento | 12,5% |
| `tempo_com_filho` | acao | 12,3% |
| `voce_nao_lembra_de_mim` | evento | 12,2% |
| `o_caderno_de_fiado` | evento | 12,1% |
| `a_prancheta` | evento | 12,1% |
| `as_tres_noites_do_irmao` | evento | 11,9% |
| `surpresa_do_amor` | npc | 11,8% |
| `pede_ajuda` | npc | 11,8% |
| `colesterol_alto` | evento | 11,8% |
| `mais_um_filho` | npc | 11,8% |
| `balcao_negocio` | acao | 11,8% |
| `leu_antes_dos_colegas` | evento | 11,6% |
| `levar_ao_mar` | acao | 11,5% |
| `a_fita_na_porta` | evento | 11,3% |
| `filho_desenho` | npc | 11,2% |
| `os_dentes_de_noite` | evento | 11,2% |
| `vape_festa` | evento | 11,1% |
| `corte_de_salario` | evento | 11,1% |
| `amigo_devolve` | npc | 11,0% |
| `cofrinho` | acao | 10,9% |
| `brigas_de_madrugada` | evento | 10,9% |
| `viagem_dos_sonhos` | evento | 10,7% |
| `esporte_escola` | acao | 10,7% |
| `o_primeiro_inverno` | evento | 10,6% |
| `a_resposta_atrasada` | evento | 10,5% |
| `boi_bumba` | acao | 10,4% |
| `o_segredo_da_pelucia` | evento | 10,3% |
| `carro` | evento | 10,3% |
| `aula_de_musica` | evento | 10,2% |
| `cheiro_da_fabrica` | evento | 10,2% |
| `brincar_com_irmao_avo` | acao | 10,1% |
| `transferencia_da_firma` | evento | 10,1% |
| `recomecar_amor` | acao | 10,1% |
| `a_cadeira_da_quinta` | evento | 10,1% |
| `doar_sangue` | evento | 10,1% |
| `o_esquema_do_colega` | evento | 10,1% |
| `a_vaga_que_ja_foi` | evento | 10,0% |
| `amigo_pede_dinheiro` | evento | 10,0% |
| `o_onibus_das_dez` | evento | 9,9% |
| `o_livro_de_chamada` | evento | 9,8% |
| `aniversario_da_infancia` | evento | 9,8% |
| `oportunidade_de_negocio` | evento | 9,8% |
| `a_chave_de_boca` | evento | 9,8% |
| `a_proposta_do_gestor` | npc | 9,8% |
| `bet` | evento | 9,8% |
| `vontade_ver_o_neto` | npc | 9,5% |
| `ciumes_do_irmao` | evento | 9,4% |
| `ceu_de_fumaca` | evento | 9,4% |
| `comer_tudo` | acao | 9,3% |
| `o_convite_de_la` | evento | 9,3% |
| `golpe_pix` | evento | 9,3% |
| `criptomoeda` | evento | 9,2% |
| `filho_imitacao` | npc | 9,1% |
| `colo_da_avo` | acao | 9,0% |
| `largar_tudo` | evento | 9,0% |
| `feira_de_ciencias` | evento | 8,9% |
| `brincar_na_rua` | acao | 8,9% |
| `brincar_com_o_pai` | acao | 8,9% |
| `o_mais_rico_na_tv` | evento | 8,7% |
| `investimento_furado` | evento | 8,7% |
| `faculdade_a_noite` | acao | 8,6% |
| `a_torneira_da_ultima_casa` | evento | 8,6% |
| `salario_em_dolar` | evento | 8,6% |
| `na_cara_ou_nao_e` | evento | 8,6% |
| `pelada_de_quinta` | evento | 8,6% |
| `a_foto_da_festa` | evento | 8,6% |
| `pressao_carreira` | npc | 8,5% |
| `quarto_dividido` | evento | 8,5% |
| `peito_chiando` | evento | 8,5% |
| `separacao_dos_pais` | evento | 8,5% |
| `o_carimbo_na_gaveta` | evento | 8,3% |
| `a_tarde_que_sobrou` | evento | 8,2% |
| `o_chao_firme` | evento | 8,2% |
| `irmao_mora_longe` | evento | 8,2% |
| `brincar_amigos` | acao | 8,2% |
| `desempregado` | evento | 8,2% |
| `a_carteira_do_fundo` | evento | 8,2% |
| `tatuagem` | evento | 8,1% |
| `quadra_iluminada` | evento | 8,1% |
| `casa_cheia` | evento | 8,0% |
| `peneira` | evento | 8,0% |
| `a_gaveta_dos_quase` | evento | 8,0% |
| `a_volta_de_fora` | evento | 8,0% |
| `crise_la_fora` | evento | 7,9% |
| `amor_piada_interna` | npc | 7,9% |
| `subir_de_padrao` | evento | 7,8% |
| `fugir_inflacao` | acao | 7,8% |
| `passear_de_carrinho` | acao | 7,8% |
| `o_convite_da_roda` | evento | 7,7% |
| `conteudo_extra` | acao | 7,7% |
| `data_da_partida` | evento | 7,7% |
| `a_maior_empresa_na_cidade` | evento | 7,7% |
| `o_credito_sumiu` | evento | 7,6% |
| `nome_sujo` | evento | 7,6% |
| `casamento_na_igreja` | npc | 7,5% |
| `o_que_voce_faria` | evento | 7,5% |
| `casa_dos_pais` | evento | 7,5% |
| `negocio_no_aperto` | evento | 7,5% |
| `nao_acredita_mais` | npc | 7,4% |
| `hobby_horta` | evento | 7,4% |
| `cachoeira` | acao | 7,4% |
| `irmao_mais_velho_defende` | evento | 7,4% |
| `o_barco_de_papel` | evento | 7,4% |
| `copa_do_mundo` | evento | 7,3% |
| `ciume_do_bebe_novo` | evento | 7,3% |
| `sair_de_casa` | evento | 7,3% |
| `soltar_pipa` | acao | 7,2% |
| `pular_corda` | acao | 7,2% |
| `primeiro_cupom` | evento | 7,2% |
| `mudanca_de_escola` | evento | 7,1% |
| `domingo_de_folga` | evento | 7,0% |
| `vizinho_barulhento` | evento | 7,0% |
| `figurinha_repetida` | acao | 7,0% |
| `proposta_na_expansao` | evento | 7,0% |
| `a_correia` | evento | 7,0% |
| `dente_de_leite` | evento | 7,0% |
| `o_preco_de_falar` | evento | 7,0% |
| `rio_do_bairro` | evento | 6,9% |
| `bolao_do_trabalho` | evento | 6,9% |
| `ceia_de_natal` | evento | 6,9% |
| `a_janela_das_onze` | evento | 6,8% |
| `qual_e_o_seu_passatempo` | evento | 6,8% |
| `o_mapa_na_parede` | evento | 6,8% |
| `rua_em_obra` | evento | 6,8% |
| `vaquinha_do_vizinho` | evento | 6,7% |
| `pensar_em_adotar` | evento | 6,7% |
| `reforma_da_casa` | evento | 6,6% |
| `levar_a_terra_natal` | acao | 6,6% |
| `o_quarto_vazio` | evento | 6,6% |
| `tocar_no_bar` | acao | 6,6% |
| `assalto_na_rua` | evento | 6,6% |
| `reencontro_da_turma` | evento | 6,5% |
| `a_caixa_na_prateleira` | evento | 6,5% |
| `o_contrato_que_pode_tudo` | evento | 6,5% |
| `pedido_de_casamento` | acao | 6,4% |
| `fila_de_pedidos` | evento | 6,4% |
| `o_primeiro_comicio` | evento | 6,4% |
| `a_primeira_escuta` | evento | 6,4% |
| `ouvido_para_musica` | evento | 6,3% |
| `a_vizinha_do_curativo` | evento | 6,3% |
| `so_aparece_por_dinheiro` | npc | 6,2% |
| `o_sapato_de_volta` | evento | 6,2% |
| `mae_quer_morar_junto` | npc | 6,2% |
| `o_telefone_de_madrugada` | npc | 6,1% |
| `amor_igreja` | npc | 6,1% |
| `juros_compostos` | evento | 6,0% |
| `heranca_do_tio` | evento | 6,0% |
| `o_juramento` | evento | 6,0% |
| `socio_da_patente` | evento | 6,0% |
| `bolsa_de_estudos` | evento | 6,0% |
| `entregador_chuva` | evento | 5,9% |
| `o_seu_sotaque` | evento | 5,9% |
| `a_mao_que_formigou` | evento | 5,8% |
| `fundo_da_familia` | npc | 5,8% |
| `paquerar_timido` | acao | 5,8% |
| `sovina_ou_sabio` | evento | 5,8% |
| `apagao_no_morro` | evento | 5,8% |
| `o_cheiro_de_antigamente` | evento | 5,8% |
| `hidroginastica` | evento | 5,8% |
| `a_ladeira_das_dez` | evento | 5,8% |
| `mudar_para_a_praia` | evento | 5,7% |
| `amor_gastador` | npc | 5,7% |
| `visitar_o_brasil` | acao | 5,7% |
| `a_roda_dos_tombos` | evento | 5,7% |
| `franquia` | evento | 5,7% |
| `reencontro_amigo` | evento | 5,6% |
| `plano_de_negocios` | evento | 5,6% |
| `seca_no_sertao` | evento | 5,5% |
| `cheia_do_rio` | evento | 5,5% |
| `tem_medico_a_bordo` | evento | 5,5% |
| `amor_proposta_fora` | npc | 5,5% |
| `a_piada_que_voce_entendeu` | evento | 5,4% |
| `fazenda_a_venda` | evento | 5,4% |
| `festa_de_sao_joao` | evento | 5,4% |
| `bateu_o_carro` | evento | 5,4% |
| `vontade_casa_propria` | npc | 5,4% |
| `escola_publica_boa` | evento | 5,4% |
| `voce_mudou` | npc | 5,3% |
| `o_cafe_da_praca` | npc | 5,3% |
| `cirurgia_de_catarata` | evento | 5,3% |
| `mais_um_para_a_mesa` | evento | 5,3% |
| `vender_doce_nato` | acao | 5,3% |
| `o_aniversario_no_mudo` | evento | 5,3% |
| `casa_propria` | evento | 5,3% |
| `as_ferias_no_brasil` | evento | 5,3% |
| `moeda_digital` | evento | 5,2% |
| `bloco_de_carnaval` | evento | 5,2% |
| `baile_da_terceira_idade` | evento | 5,1% |
| `olimpiada_matematica` | evento | 5,1% |
| `satelite_na_tv` | evento | 5,0% |
| `a_primeira_turma` | evento | 5,0% |
| `concorrente_gigante` | evento | 5,0% |
| `greve_dos_professores` | evento | 5,0% |
| `carteira_da_diarista` | evento | 5,0% |
| `escrever_memorias` | evento | 4,9% |
| `briga_dos_pais` | evento | 4,9% |
| `a_foto_sem_voce` | evento | 4,9% |
| `imposto_alto_no_contracheque` | evento | 4,9% |
| `pede_um_favor_a_voce` | npc | 4,9% |
| `inventar_um_desafio` | jogada | 4,9% |
| `testar_uma_ideia` | jogada | 4,9% |
| `pais_envelhece` | evento | 4,9% |
| `parar_de_fumar` | acao | 4,9% |
| `reuniao_de_condominio` | evento | 4,8% |
| `testar_onde_se_mora` | jogada | 4,8% |
| `gerente_do_banco` | evento | 4,8% |
| `dolar_barato` | evento | 4,8% |
| `voltar_estudar` | evento | 4,7% |
| `briga_em_casa` | npc | 4,7% |
| `mensalidade_da_escola` | npc | 4,7% |
| `geladeira_vazia` | evento | 4,7% |
| `golpe_do_falso_neto` | evento | 4,7% |
| `o_acompanhante` | evento | 4,7% |
| `testar_o_que_se_perde` | jogada | 4,6% |
| `nem_daqui_nem_de_la` | evento | 4,6% |
| `produto_viralizou` | evento | 4,6% |
| `merenda` | evento | 4,6% |
| `rua_tranquila` | evento | 4,6% |
| `a_cadeira_com_o_seu_nome` | evento | 4,5% |
| `alavancagem` | evento | 4,5% |
| `o_lote_borrado` | evento | 4,5% |
| `pais_na_crise` | npc | 4,5% |
| `cripto_fomo` | evento | 4,5% |
| `testamento` | evento | 4,5% |
| `a_ligacao_de_domingo` | npc | 4,4% |
| `os_papeis` | evento | 4,4% |
| `o_vizinho_que_so_acenava` | evento | 4,4% |
| `imovel_valorizou` | evento | 4,4% |
| `maratona` | evento | 4,4% |
| `a_folha_rosa` | evento | 4,4% |
| `uma_assinatura_curta` | evento | 4,3% |
| `volta_terra` | evento | 4,3% |
| `vo_receita` | evento | 4,3% |
| `onze_passos_secos` | evento | 4,3% |
| `cartao_credito` | evento | 4,3% |
| `curso_nota_baixa` | evento | 4,3% |
| `a_caixa_do_sapato` | evento | 4,3% |
| `os_brasileiros_de_la` | evento | 4,3% |
| `assalto_no_onibus` | evento | 4,3% |
| `filho_nao_veio` | npc | 4,2% |
| `amigo_pede_de_novo` | npc | 4,2% |
| `multa_e_batida` | evento | 4,2% |
| `o_numero_que_faltou` | evento | 4,2% |
| `ele_veio_direto_em_voce` | evento | 4,2% |
| `a_fila_dos_brinquedos` | evento | 4,2% |
| `quem_ficou_ate_mais_tarde` | evento | 4,1% |
| `alugueis_dos_fundos` | evento | 4,1% |
| `trabalho_do_pai` | acao | 4,1% |
| `a_sola_que_abriu` | evento | 4,1% |
| `bolsa_la_fora` | evento | 4,1% |
| `convite_do_luxo` | evento | 4,0% |
| `vaga_sobrando` | evento | 4,0% |
| `o_primeiro_da_familia` | evento | 4,0% |
| `enchente_na_rua` | evento | 4,0% |
| `o_guarana_a_preco_de_joia` | evento | 4,0% |
| `a_medida_dos_onibus` | evento | 4,0% |
| `a_medida_da_lingua` | evento | 4,0% |
| `o_video_que_viralizou` | evento | 3,9% |
| `asma_na_educacao_fisica` | evento | 3,9% |
| `vo_partiu` | npc | 3,9% |
| `filho_saude_fragil` | npc | 3,9% |
| `concurso_lotado` | evento | 3,9% |
| `netos` | evento | 3,9% |
| `a_vaga_na_sua_area` | evento | 3,9% |
| `briga_na_cozinha` | evento | 3,9% |
| `o_chiado_no_telescopio` | evento | 3,9% |
| `a_ceia_as_seis` | evento | 3,8% |
| `greve_dos_onibus` | evento | 3,8% |
| `o_produto_envelheceu` | evento | 3,8% |
| `as_duas_conducoes` | evento | 3,7% |
| `amor_saude_fragil` | npc | 3,7% |
| `investimento_rotina` | evento | 3,7% |
| `companhia_para_a_praca` | evento | 3,7% |
| `a_medida_das_casas` | evento | 3,7% |
| `convite_para_palestrar` | evento | 3,7% |
| `o_natal_barulhento` | evento | 3,7% |
| `a_primeira_cadeira_vazia` | evento | 3,7% |
| `juros_baixos_euforia` | evento | 3,7% |
| `pedem_sua_opiniao` | evento | 3,6% |
| `investidor_anjo` | evento | 3,6% |
| `queda` | evento | 3,6% |
| `amor_planilha` | npc | 3,6% |
| `sem_lista_de_presenca` | evento | 3,6% |
| `a_banca_de_bolos` | npc | 3,6% |
| `o_convite_do_clube` | evento | 3,6% |
| `compra_por_impulso` | evento | 3,6% |
| `promocao` | evento | 3,6% |
| `a_dor_em_outra_lingua` | evento | 3,6% |
| `bolsa_subiu_sem_voce` | evento | 3,5% |
| `quatro_consertos` | evento | 3,5% |
| `conselho_que_diz_nao` | jogada | 3,5% |
| `o_contrato_de_la` | evento | 3,5% |
| `viaduto_pela_metade` | evento | 3,5% |
| `retiro_da_igreja` | evento | 3,5% |
| `excursao_ao_mar` | acao | 3,4% |
| `chefe_hora_extra` | npc | 3,4% |
| `o_padrinho_politico` | evento | 3,4% |
| `emprestimo_ao_irmao` | evento | 3,4% |
| `dezoito_assinaturas` | evento | 3,4% |
| `prova_concurso` | evento | 3,4% |
| `ponto_comercial` | evento | 3,4% |
| `separacao` | evento | 3,4% |
| `sorte_grande_imperio` | evento | 3,4% |
| `remorso_aperta` | evento | 3,4% |
| `o_debate_na_tv` | evento | 3,4% |
| `pobreza_na_porta` | evento | 3,4% |
| `propina_da_empreiteira` | evento | 3,4% |
| `retirada_demais` | evento | 3,3% |
| `inquilino_sumiu` | evento | 3,3% |
| `apartamento_na_planta` | evento | 3,3% |
| `a_divida_escondida` | evento | 3,3% |
| `a_caixa_que_nunca_abre` | evento | 3,3% |
| `luto_do_bicho` | npc | 3,2% |
| `filho_cuida` | npc | 3,2% |
| `aposentadoria_nao_da` | npc | 3,2% |
| `cobra_voce` | npc | 3,2% |
| `olimpiada` | acao | 3,2% |
| `idh_em_queda` | evento | 3,2% |
| `a_historia_no_almoco` | evento | 3,1% |
| `casa_na_praia` | evento | 3,1% |
| `o_arquivo_da_chuva` | evento | 3,1% |
| `o_casaco_no_armario` | evento | 3,1% |
| `telefone_de_longe` | evento | 3,1% |
| `o_partido_bate_na_porta` | evento | 3,1% |
| `a_volta_para_casa` | evento | 3,0% |
| `atendimento_robo` | evento | 3,0% |
| `ajudar_na_roca` | acao | 3,0% |
| `chefe_injusto` | evento | 3,0% |
| `a_vigesima_quinta_hora` | evento | 3,0% |
| `chefe_novo` | evento | 3,0% |
| `padrao_de_vida` | evento | 3,0% |
| `estatua` | jogada | 3,0% |
| `inquilino_dos_sonhos` | evento | 3,0% |
| `crise_40` | evento | 3,0% |
| `festival_do_boi` | evento | 3,0% |
| `voce_e_de_onde` | evento | 2,9% |
| `juros_altos_rendendo` | evento | 2,9% |
| `crescer_devagar` | evento | 2,9% |
| `blitz_toda_noite` | evento | 2,9% |
| `ressaca_do_mar` | evento | 2,9% |
| `faculdade_vida` | evento | 2,9% |
| `pescaria_no_rio` | evento | 2,8% |
| `vender_picole` | acao | 2,8% |
| `balcao_da_familia` | evento | 2,8% |
| `geada_no_sul` | evento | 2,8% |
| `a_visita_de_quinze_dias` | npc | 2,8% |
| `amor_viaja_demais` | npc | 2,8% |
| `terapia` | acao | 2,8% |
| `apartamento_decorado` | evento | 2,7% |
| `titulo_eleitor` | evento | 2,7% |
| `operacao_policial` | evento | 2,7% |
| `cobranca_de_notas` | npc | 2,7% |
| `contrato_por_hora` | evento | 2,7% |
| `a_engenheira_saiu` | evento | 2,7% |
| `ninguem_conhece` | evento | 2,7% |
| `escolheu_bem` | npc | 2,7% |
| `consorcio` | evento | 2,7% |
| `festa_sem_pais` | evento | 2,7% |
| `sabado_com_os_sobrinhos` | evento | 2,7% |
| `desemprego_em_alta` | evento | 2,7% |
| `um_bicho_para_o_filho` | acao | 2,6% |
| `sorte_grande_presidencia` | evento | 2,6% |
| `festa_do_seculo` | jogada | 2,6% |
| `idh_muito_alto` | evento | 2,6% |
| `colega_de_licenca` | evento | 2,6% |
| `cidadania_italiana` | evento | 2,6% |
| `mei_negocio` | evento | 2,6% |
| `o_dia_do_sonho_amor_da_vida` | evento | 2,6% |
| `pousada_na_praia` | evento | 2,6% |
| `festa_vazou` | evento | 2,6% |
| `pescaria_no_pantanal` | evento | 2,5% |
| `grupo_de_jovens` | evento | 2,5% |
| `a_encomenda_grande` | evento | 2,5% |
| `socio_sumiu` | evento | 2,5% |
| `desigualdade_no_jornal` | evento | 2,5% |
| `o_degrau_do_onibus` | evento | 2,5% |
| `romance_no_trabalho` | evento | 2,5% |
| `tudo_pela_sua_mesa` | evento | 2,5% |
| `filho_primeiro_salario` | npc | 2,5% |
| `escola_de_samba` | jogada | 2,4% |
| `irmao_doente` | evento | 2,4% |
| `pib_recorde` | evento | 2,4% |
| `filho_na_escola_nova` | evento | 2,4% |
| `noite_de_stand_up` | evento | 2,4% |
| `o_caderno_lido` | evento | 2,4% |
| `o_dono_quebrado_pede_emprego` | npc | 2,4% |
| `cobranca_do_casamento` | npc | 2,3% |
| `e_agora_com_tudo` | evento | 2,3% |
| `festa_de_15` | evento | 2,3% |
| `a_remessa` | npc | 2,3% |
| `primeiro_container` | evento | 2,3% |
| `balcao_de_crianca` | evento | 2,3% |
| `a_visita_de_caio` | evento | 2,3% |
| `o_dia_do_sonho_estrela` | evento | 2,3% |
| `a_oficina_prometida` | evento | 2,3% |
| `imposto_baixo_sobrou` | evento | 2,3% |
| `votacao_polemica` | evento | 2,3% |
| `herdeiro_gastao` | evento | 2,3% |
| `fiscalizacao` | evento | 2,3% |
| `o_rival_levou_seu_gerente` | npc | 2,2% |
| `pressao_alta` | evento | 2,2% |
| `tentacao_no_trabalho` | evento | 2,2% |
| `surto_no_bairro` | evento | 2,2% |
| `o_ano_a_mais` | evento | 2,2% |
| `edital_de_cultura` | evento | 2,2% |
| `academia_de_janeiro` | evento | 2,1% |
| `contas_do_milhao` | evento | 2,1% |
| `o_dia_do_sonho_familia_grande` | evento | 2,1% |
| `confessar_o_esquema` | acao | 2,1% |
| `festa_surpresa` | evento | 2,1% |
| `juros_altos` | evento | 2,1% |
| `grade_na_janela` | evento | 2,1% |
| `missa_em_familia` | acao | 2,0% |
| `aposentadoria_ativa` | evento | 2,0% |
| `olimpiada_do_instituto` | evento | 2,0% |
| `pais_separados_natal` | evento | 2,0% |
| `a_volta_ao_mundo` | evento | 2,0% |
| `envelhecer_em_que_lingua` | evento | 2,0% |
| `o_trabalho_em_dupla` | evento | 2,0% |
| `adocao_chegou` | evento | 2,0% |
| `o_celular_na_gaveta` | evento | 2,0% |
| `crianca_ansiosa` | evento | 1,9% |
| `a_prova_da_noite` | evento | 1,9% |
| `a_aposta_da_fortuna` | evento | 1,9% |
| `chaves_do_apartamento` | evento | 1,9% |
| `a_carta_do_hemocentro` | evento | 1,9% |
| `estatua_pichada` | evento | 1,9% |
| `casamento_de_fortuna` | npc | 1,9% |
| `cripto_de_novo` | acao | 1,9% |
| `colega_rouba_ideia` | npc | 1,8% |
| `sorte_grande_estrela` | evento | 1,8% |
| `dolar_disparou` | evento | 1,8% |
| `conselho_de_fachada` | evento | 1,8% |
| `o_cracha_guardado` | evento | 1,8% |
| `trazer_para_perto` | evento | 1,8% |
| `a_cerca_da_mata` | evento | 1,8% |
| `contaram_do_esquema` | evento | 1,8% |
| `o_restaurante_do_primeiro_encontro` | evento | 1,8% |
| `crise_de_ansiedade` | evento | 1,8% |
| `birra_no_mercado` | evento | 1,8% |
| `convite_igreja` | npc | 1,8% |
| `plantao_lotado` | evento | 1,8% |
| `imovel_na_baixa` | evento | 1,7% |
| `bancar_quem_sai` | jogada | 1,7% |
| `oferece_ajuda` | npc | 1,7% |
| `bico_na_expansao` | evento | 1,7% |
| `a_roupa_sem_a_foto` | evento | 1,7% |
| `a_turne_ou_a_casa` | evento | 1,7% |
| `proposta_de_compra` | evento | 1,7% |
| `crise_no_setor` | evento | 1,7% |
| `o_lugar_que_voce_viu` | evento | 1,7% |
| `obra_grande_no_norte` | evento | 1,7% |
| `a_medida_da_sirene` | evento | 1,7% |
| `blindar_contas` | acao | 1,6% |
| `o_turno_disputado` | evento | 1,6% |
| `bolsa_derreteu` | evento | 1,6% |
| `cripto_disparou` | evento | 1,6% |
| `ex_nas_redes` | evento | 1,6% |
| `clientes_sumiram` | evento | 1,6% |
| `doenca_de_quem_ama` | evento | 1,6% |
| `cidadania_do_bisavo` | evento | 1,6% |
| `a_medida_da_escola` | evento | 1,5% |
| `a_medida_da_agua` | evento | 1,5% |
| `pede_emprestado_a_voce` | npc | 1,5% |
| `festival_lotado` | evento | 1,5% |
| `cobranca_da_magoa` | npc | 1,5% |
| `a_crise_do_setimo_ano` | evento | 1,5% |
| `seguranca_particular` | evento | 1,5% |
| `agro_na_cidade` | evento | 1,5% |
| `seis_minutos_antes` | evento | 1,5% |
| `mutirao_da_laje` | evento | 1,5% |
| `promessa_da_mae` | evento | 1,4% |
| `nega_ajuda` | npc | 1,4% |
| `family_office` | evento | 1,4% |
| `passear_pet` | acao | 1,4% |
| `a_lista_da_revista` | evento | 1,4% |
| `chantagem_do_esquema` | npc | 1,4% |
| `amigo_muda_de_cidade` | npc | 1,4% |
| `alguem_especial` | evento | 1,4% |
| `obra_ou_hospital` | evento | 1,4% |
| `aprovado_concurso_estudo` | evento | 1,4% |
| `inflacao_no_mercado` | evento | 1,4% |
| `cuidar_netos` | acao | 1,3% |
| `o_irmao_viu` | npc | 1,3% |
| `emprego_tecnologia` | evento | 1,3% |
| `comecar_terapia` | evento | 1,3% |
| `casamento_do_filho` | evento | 1,3% |
| `a_aposta_escondida` | evento | 1,3% |
| `sucessao_coroa` | evento | 1,3% |
| `mural_de_problemas` | jogada | 1,3% |
| `ex_reencontro` | evento | 1,3% |
| `natal_com_politica` | evento | 1,3% |
| `enchente_na_cidade` | evento | 1,3% |
| `depois_do_cargo` | evento | 1,3% |
| `shows_cancelados` | evento | 1,3% |
| `marca_em_alta` | evento | 1,3% |
| `confeitaria_da_vo` | evento | 1,3% |
| `moto_na_chuva` | evento | 1,2% |
| `hospital_sem_insumo` | evento | 1,2% |
| `namorar_depois_dos_60` | evento | 1,2% |
| `fim_do_amor` | npc | 1,2% |
| `amor_paga_a_conta` | npc | 1,2% |
| `rompimento` | npc | 1,2% |
| `sociedade_amigo` | evento | 1,2% |
| `cento_e_vinte_dias` | evento | 1,2% |
| `carreira_futebol` | evento | 1,2% |
| `concorrente_de_fora` | evento | 1,2% |
| `viralizou` | evento | 1,2% |
| `oitocentas_cadeiras` | evento | 1,2% |
| `processo_trabalhista` | evento | 1,2% |
| `funcionario_genial` | evento | 1,2% |
| `filho_cuida_de_voce` | npc | 1,2% |
| `piramide_no_grupo` | npc | 1,2% |
| `onde_enterrar` | npc | 1,1% |
| `clinica_particular_contrata` | evento | 1,1% |
| `sucessao_regime` | evento | 1,1% |
| `a_bateria_disputada` | evento | 1,1% |
| `os_dois_carimbos` | evento | 1,1% |
| `bater_o_pe_com_o_chefe` | evento | 1,1% |
| `o_que_pensa_de_voce` | npc | 1,1% |
| `emprego_educacao` | evento | 1,1% |
| `a_rede_na_varanda_dos_outros` | evento | 1,1% |
| `ajudar_na_coleta` | evento | 1,1% |
| `setor_aquecido` | evento | 1,1% |
| `assembleia_do_predio` | evento | 1,1% |
| `show_no_bar` | evento | 1,1% |
| `um_envelope_sem_nome` | evento | 1,1% |
| `cursinho_comunitario` | evento | 1,1% |
| `apuracao_do_carnaval` | evento | 1,1% |
| `antes_do_sinal` | evento | 1,1% |
| `duas_empresas_uma_agenda` | evento | 1,1% |
| `greve_do_servidor` | evento | 1,0% |
| `os_amigos_de_antes` | evento | 1,0% |
| `mae_quer_voltar_a_trabalhar` | evento | 1,0% |
| `colega_cobre_voce` | npc | 1,0% |
| `burnout_empresa` | evento | 1,0% |
| `equipe_para_desmontar` | jogada | 1,0% |
| `o_conselho_vetou` | evento | 1,0% |
| `auxilio_na_conta` | evento | 1,0% |
| `colega_happy_hour` | npc | 1,0% |
| `convite_para_candidatura` | evento | 1,0% |
| `la_fora_comprando` | evento | 1,0% |
| `amigo_lembra_zoeira` | npc | 1,0% |
| `filho_parou_de_contar` | npc | 1,0% |
| `fila_do_posto` | evento | 1,0% |
| `a_conversa_que_faltava` | npc | 1,0% |
| `heranca` | evento | 1,0% |
| `vicio_aposta` | evento | 1,0% |
| `tornar_se_dispensavel` | jogada | 1,0% |
| `a_medida_das_arvores` | evento | 1,0% |
| `o_jantar_dos_ricos` | evento | 0,9% |
| `apresentacao_para_a_diretoria` | evento | 0,9% |
| `programa_de_moradia` | evento | 0,9% |
| `meia_hora_sem_ninguem` | evento | 0,9% |
| `demissao_com_fortuna` | evento | 0,9% |
| `mutirao_de_cirurgias` | evento | 0,9% |
| `nao_para_quieto` | evento | 0,9% |
| `jantar_esfriou` | npc | 0,9% |
| `qualidade_premiada` | evento | 0,9% |
| `assumir_negocio` | evento | 0,9% |
| `imposto_sobre_fortunas` | evento | 0,9% |
| `o_amor_quer_voltar` | npc | 0,9% |
| `a_tregua_do_rival` | npc | 0,9% |
| `cupula_la_fora` | evento | 0,9% |
| `filho_passou_longe` | npc | 0,9% |
| `ex_namora_amigo` | evento | 0,9% |
| `cripto_derreteu` | evento | 0,9% |
| `depois_da_venda` | evento | 0,9% |
| `o_banco_da_praca` | evento | 0,9% |
| `tentar_outra_cidade` | evento | 0,9% |
| `irmao_desempregado` | npc | 0,8% |
| `este_e_o_ano` | evento | 0,8% |
| `a_medida_das_visitas` | evento | 0,8% |
| `primeiro_funcionario` | evento | 0,8% |
| `foto_de_campanha` | evento | 0,8% |
| `posto_que_funciona` | evento | 0,8% |
| `dois_nomes_no_pedido` | evento | 0,8% |
| `aniversario_de_gemeos` | evento | 0,8% |
| `vontade_festa_de_80` | npc | 0,8% |
| `ferias_do_dono` | evento | 0,8% |
| `pix_para_a_cidade` | jogada | 0,8% |
| `tarifa_do_app` | evento | 0,8% |
| `presidir_cpi` | evento | 0,8% |
| `intercambio_pago` | evento | 0,8% |
| `arrojado_na_queda` | evento | 0,8% |
| `preco_do_pao` | evento | 0,8% |
| `joelho_da_pelada` | evento | 0,8% |
| `passou_mal_de_novo` | npc | 0,8% |
| `festa_surpresa_para` | npc | 0,8% |
| `embaixador_pede` | evento | 0,8% |
| `queda_do_cargo` | evento | 0,8% |
| `estatua_derrubada` | evento | 0,8% |
| `vaga_na_capital` | evento | 0,8% |
| `ramo_em_crise` | evento | 0,7% |
| `gorjeta_boa` | evento | 0,7% |
| `fundacao_com_seu_nome` | evento | 0,7% |
| `solucao_inesperada` | evento | 0,7% |
| `a_empresa_sem_voce` | evento | 0,7% |
| `mais_uma_mudanca` | evento | 0,7% |
| `tosse_cronica` | evento | 0,7% |
| `padrao_aperta` | evento | 0,7% |
| `o_rival_na_festa` | npc | 0,7% |
| `cobranca_do_filho` | npc | 0,7% |
| `o_caderno_molhado` | evento | 0,7% |
| `a_conta_da_van` | evento | 0,7% |
| `a_convocacao` | evento | 0,7% |
| `so_por_hoje` | evento | 0,7% |
| `a_auditoria` | evento | 0,7% |
| `escola_integral` | evento | 0,7% |
| `depois_do_calote` | evento | 0,7% |
| `o_guiche_fechado` | evento | 0,7% |
| `um_minuto_em_branco` | evento | 0,7% |
| `frete_sumiu` | evento | 0,7% |
| `bancar_presidente` | jogada | 0,7% |
| `renegociar_divida` | evento | 0,6% |
| `filho_quer_carro` | evento | 0,6% |
| `joias_no_cofre` | evento | 0,6% |
| `voltar_com_o_ex` | npc | 0,6% |
| `quarenta_e_nove` | evento | 0,6% |
| `o_ex_quer_um_cafe` | npc | 0,6% |
| `proposta_sao_paulo` | evento | 0,6% |
| `emprestimo_de_volta` | evento | 0,6% |
| `o_primeiro_neto` | evento | 0,6% |
| `plano_de_saude_subiu` | evento | 0,6% |
| `reajuste_dos_servidores` | evento | 0,6% |
| `expandir_na_alta` | evento | 0,6% |
| `carregar_a_geladeira` | evento | 0,6% |
| `cobranca_no_telefone` | evento | 0,6% |
| `comprar_de_quem` | evento | 0,6% |
| `irmao_aposentou` | evento | 0,6% |
| `ano_de_prejuizo` | evento | 0,6% |
| `fundacao` | jogada | 0,6% |
| `favor_do_presidente` | evento | 0,6% |
| `acampamento_na_porta` | evento | 0,6% |
| `set_de_gravacao` | evento | 0,6% |
| `saudade_de_la` | evento | 0,6% |
| `as_bodas` | evento | 0,6% |
| `trator_aos_dez` | evento | 0,6% |
| `acordo_abriu_mercado` | evento | 0,6% |
| `a_ultima_pagina` | evento | 0,5% |
| `fiador` | npc | 0,5% |
| `estrutura_parada` | evento | 0,5% |
| `oito_segundos` | evento | 0,5% |
| `depois_da_assembleia` | evento | 0,5% |
| `salario_parcelado` | evento | 0,5% |
| `reforma_sem_fim` | evento | 0,5% |
| `amor_quer_mudar_de_carreira` | npc | 0,5% |
| `tradutor_da_familia` | evento | 0,5% |
| `ex_casou` | npc | 0,5% |
| `a_assinatura_na_receita` | evento | 0,5% |
| `fazer_as_pazes` | acao | 0,5% |
| `quem_achou_o_tesouro` | evento | 0,5% |
| `filho_quer_curso_caro` | npc | 0,5% |
| `noite_da_apuracao` | evento | 0,5% |
| `planilha_das_dividas` | evento | 0,5% |
| `faculdade_depois_dos_60` | npc | 0,5% |
| `importado_ficou_caro` | evento | 0,5% |
| `quem_cuida_de_quem_cuida` | evento | 0,5% |
| `tomar_o_poder` | jogada | 0,5% |
| `irmaos_brigam` | evento | 0,5% |
| `desfile_de_sete_de_setembro` | evento | 0,5% |
| `amigo_sumiu_e_voltou` | npc | 0,5% |
| `ex_liga_de_madrugada` | npc | 0,5% |
| `o_caso_vem_a_tona` | evento | 0,5% |
| `guerra_na_escola` | evento | 0,5% |
| `sair_de_casa_cedo` | evento | 0,5% |
| `feirao_limpa_nome` | evento | 0,5% |
| `chefe_amigo` | evento | 0,4% |
| `pais_envelhecem` | npc | 0,4% |
| `rua_contra_a_taxa_da_coroa` | evento | 0,4% |
| `bolsa_de_iniciacao` | evento | 0,4% |
| `tocar_o_negocio` | acao | 0,4% |
| `rodada_grande` | evento | 0,4% |
| `greve_da_federal` | evento | 0,4% |
| `dezessete_minutos` | evento | 0,4% |
| `pai_namorando_de_novo` | npc | 0,4% |
| `bola_autografada` | evento | 0,4% |
| `governo_que_voce_elegeu_frente_popular` | evento | 0,4% |
| `ex_saudade_de_quem_foi` | evento | 0,4% |
| `fila_do_emprego` | evento | 0,4% |
| `black_friday` | evento | 0,4% |
| `aposentado_quer_ajudar_na_empresa` | npc | 0,4% |
| `homenagem_no_trabalho` | evento | 0,4% |
| `ajudar_com_a_casa` | acao | 0,4% |
| `a_primeira_frase` | evento | 0,4% |
| `cara_de_comercial` | evento | 0,4% |
| `o_mural_do_boton` | evento | 0,4% |
| `compativel_para_medula` | evento | 0,4% |
| `o_recall` | evento | 0,4% |
| `cancelado` | evento | 0,4% |
| `convite_do_partido` | evento | 0,4% |
| `amor_desconfia` | npc | 0,4% |
| `happy_hour` | acao | 0,4% |
| `time_a_venda` | evento | 0,4% |
| `burnout` | evento | 0,4% |
| `amor_sempre_trabalhando` | npc | 0,4% |
| `dizimo` | evento | 0,4% |
| `ferias_com_a_familia_do_amor` | npc | 0,4% |
| `ocorrencia_perigosa` | evento | 0,4% |
| `governo_que_voce_elegeu_centrao` | evento | 0,4% |
| `gravidez_surpresa` | npc | 0,4% |
| `ameaca_de_sancao` | evento | 0,4% |
| `guerra_comercial` | evento | 0,4% |
| `casamento_dos_outros` | evento | 0,4% |
| `o_ponto_com_rampa` | evento | 0,4% |
| `lesao_grave` | evento | 0,4% |
| `o_conselho_te_chama` | evento | 0,4% |
| `briga_por_heranca` | evento | 0,4% |
| `desfile_das_campeas` | evento | 0,4% |
| `ano_no_prejuizo` | evento | 0,4% |
| `a_licitacao` | evento | 0,4% |
| `vereador` | evento | 0,4% |
| `formatura_tardia` | evento | 0,4% |
| `a_volta_do_carrinho` | evento | 0,4% |
| `o_dia_do_sonho_imperio` | evento | 0,4% |
| `emprego_artes` | evento | 0,4% |
| `montadora_vai_fechar` | evento | 0,4% |
| `holding_da_familia` | evento | 0,4% |
| `carona_de_madrugada` | npc | 0,4% |
| `setor_afundou` | evento | 0,4% |
| `a_maquina_parou` | evento | 0,4% |
| `o_dia_do_sonho_presidencia` | evento | 0,4% |
| `startup_dos_ex_funcionarios` | evento | 0,4% |
| `infancia_no_palacio` | evento | 0,4% |
| `reencontro_paixao` | evento | 0,3% |
| `transito_de_sp` | evento | 0,3% |
| `a_conta_da_coroa` | evento | 0,3% |
| `a_pasta_dos_filhos` | evento | 0,3% |
| `a_casa_que_ficou` | evento | 0,3% |
| `proposta_da_europa` | evento | 0,3% |
| `protesto_na_avenida` | evento | 0,3% |
| `confessar_o_caso` | acao | 0,3% |
| `o_filho_traduz` | npc | 0,3% |
| `segundo_carro` | evento | 0,3% |
| `vista_da_cobertura` | evento | 0,3% |
| `vida_depois_da_condenacao` | evento | 0,3% |
| `a_baba_foi_embora` | evento | 0,3% |
| `exportacao_bate_recorde` | evento | 0,3% |
| `pais_aposentados` | npc | 0,3% |
| `treinar_no_clube` | acao | 0,3% |
| `safra_da_fazenda` | evento | 0,3% |
| `doar_em_vida` | evento | 0,3% |
| `governo_que_voce_elegeu_alianca_da_ordem` | evento | 0,3% |
| `filho_pede_ajuda` | npc | 0,3% |
| `a_cobranca_da_escola` | evento | 0,3% |
| `lista_dos_mais_ricos` | evento | 0,3% |
| `cozinha_da_fundacao` | evento | 0,3% |
| `a_sala_das_cartas` | evento | 0,3% |
| `ninguem_diz_nao` | evento | 0,3% |
| `bodas_de_prata` | evento | 0,3% |
| `papel_da_vida` | evento | 0,3% |
| `desabafar_o_caso` | acao | 0,3% |
| `lembranca_primeiro_amor` | evento | 0,3% |
| `uma_vida_menor` | evento | 0,3% |
| `os_onibus_de_novo` | evento | 0,3% |
| `os_partidos_na_sua_sala` | evento | 0,3% |
| `feriado_na_praia` | evento | 0,3% |
| `familia_descobre_o_testamento` | evento | 0,3% |
| `ex_internado` | evento | 0,3% |
| `quinze_de_quinze` | evento | 0,3% |
| `concorrente_nova` | evento | 0,3% |
| `a_manchete_do_onibus` | evento | 0,3% |
| `filial_fechando` | evento | 0,3% |
| `concorrente_quebrou` | evento | 0,3% |
| `o_bicho_herdeiro` | evento | 0,3% |
| `ex_cobra` | npc | 0,3% |
| `festa_de_80` | acao | 0,3% |
| `robos_na_fabrica` | evento | 0,3% |
| `amigo_ficou_rico` | npc | 0,3% |
| `teste_por_indicacao` | evento | 0,3% |
| `picadeiro` | evento | 0,3% |
| `reconciliacao` | npc | 0,2% |
| `mesa_cheia` | evento | 0,2% |
| `a_capa_da_revista` | evento | 0,2% |
| `vaga_no_agro` | evento | 0,2% |
| `construtora_quebrou` | evento | 0,2% |
| `as_visitas_de_novo` | evento | 0,2% |
| `a_caixa_dos_nao` | evento | 0,2% |
| `amor_quadro_de_tarefas` | npc | 0,2% |
| `apartamento_de_presente` | evento | 0,2% |
| `emprego_negocios` | evento | 0,2% |
| `dez_anos_de_empresa` | evento | 0,2% |
| `ainda_mora_com_pais` | evento | 0,2% |
| `filho_distante` | npc | 0,2% |
| `filho_convocado` | evento | 0,2% |
| `o_seu_outro_passaporte` | npc | 0,2% |
| `despejo` | evento | 0,2% |
| `mordomias_reais` | evento | 0,2% |
| `paparazzi` | evento | 0,2% |
| `dolar_virou_salario` | evento | 0,2% |
| `juros_altos_na_fatura` | evento | 0,2% |
| `proposta_pelo_negocio` | evento | 0,2% |
| `obra_parada` | evento | 0,2% |
| `a_escola_de_novo` | evento | 0,2% |
| `hit_viral` | evento | 0,2% |
| `governo_que_voce_elegeu_bloco_liberal` | evento | 0,2% |
| `rebaixamento` | evento | 0,2% |
| `recaida_cigarro` | evento | 0,2% |
| `quebra_de_safra` | evento | 0,2% |
| `acoes_da_startup` | evento | 0,2% |
| `a_seguranca_da_lista` | evento | 0,2% |
| `etiqueta_real` | evento | 0,2% |
| `parcela_da_tv` | npc | 0,2% |
| `racionamento` | evento | 0,2% |
| `o_diploma_de_um_lado_so` | evento | 0,2% |
| `mestrado_fora` | evento | 0,2% |
| `layoff_por_email` | evento | 0,2% |
| `pedreiro_vale_ouro` | evento | 0,2% |
| `obra_do_predio` | evento | 0,2% |
| `peneira_do_sobrenome` | evento | 0,2% |
| `o_preco_remarcado` | evento | 0,2% |
| `fim_de_semana_no_sitio` | evento | 0,2% |
| `greve_geral` | evento | 0,2% |
| `o_cartel_vazou` | evento | 0,2% |
| `vendas_recorde` | evento | 0,2% |
| `o_primeiro_bilhao` | evento | 0,2% |
| `governo_que_voce_elegeu_corrente_verde` | evento | 0,2% |
| `renegociar_cartao` | acao | 0,2% |
| `aperto_do_mes` | evento | 0,2% |
| `ferias_coletivas` | evento | 0,2% |
| `royalties_secaram` | evento | 0,2% |
| `presidente_pediu_as_contas` | evento | 0,2% |
| `internato_real` | evento | 0,2% |
| `proposta_em_dolar` | evento | 0,2% |
| `obra_atrasada` | evento | 0,2% |
| `contrato_publicitario` | evento | 0,2% |
| `mansao_vazia` | evento | 0,2% |
| `ministro_pede_ajuste` | evento | 0,2% |
| `chefe_magoado_cobra` | npc | 0,2% |
| `carro_de_presente` | evento | 0,2% |
| `emprego_engenharia` | evento | 0,2% |
| `vaga_na_empresa_dele` | npc | 0,2% |
| `trazer_a_copa` | jogada | 0,2% |
| `a_cidade_sem_onibus` | evento | 0,2% |
| `aluno_impossivel` | evento | 0,2% |
| `o_rival_quer_comprar` | npc | 0,2% |
| `a_ultima_vaga` | evento | 0,1% |
| `quartel_sem_verba` | evento | 0,1% |
| `contaram_da_festa` | evento | 0,1% |
| `convite_para_o_palco_grande` | evento | 0,1% |
| `segredo_de_familia` | npc | 0,1% |
| `receita_recorde` | evento | 0,1% |
| `assinatura_real` | evento | 0,1% |
| `promocao_em_outra_cidade` | evento | 0,1% |
| `intercambio` | evento | 0,1% |
| `fabrica_de_municao` | evento | 0,1% |
| `onde_os_minutos_se_perdiam` | evento | 0,1% |
| `reencontro_amigo_brigado` | evento | 0,1% |
| `os_dois_lados` | evento | 0,1% |
| `aluguel_com_nome_sujo` | evento | 0,1% |
| `circo_vai_embora` | evento | 0,1% |
| `a_impressora_ligada` | evento | 0,1% |
| `critico_no_salao` | evento | 0,1% |
| `noite_de_corridas` | evento | 0,1% |
| `regra_sob_medida` | evento | 0,1% |
| `cobrar_divida` | acao | 0,1% |
| `calote_no_noticiario` | evento | 0,1% |
| `vestibular_preparado` | evento | 0,1% |
| `turno_extra_na_fabrica` | evento | 0,1% |
| `a_lingua_de_novo` | evento | 0,1% |
| `o_mais_rico_quer_a_sua_empresa` | evento | 0,1% |
| `acusado_de_nepotismo` | evento | 0,1% |
| `deploy_de_sexta` | evento | 0,1% |
| `cavalo_campeao` | evento | 0,1% |
| `sancao_parou_o_porto` | evento | 0,1% |
| `oposicao_na_tv` | evento | 0,1% |
| `briga_de_casal` | npc | 0,1% |
| `filho_briga_na_escola` | npc | 0,1% |
| `segunda_chance` | npc | 0,1% |
| `contaram_do_caso` | evento | 0,1% |
| `estagio_do_pai` | evento | 0,1% |
| `hospital_da_fundacao` | evento | 0,1% |
| `a_agua_de_novo` | evento | 0,1% |
| `cargo_no_gabinete` | evento | 0,1% |
| `turne_nacional` | evento | 0,1% |
| `livro_viralizou` | evento | 0,1% |
| `fronteira_fechada` | evento | 0,1% |
| `a_opa_do_fundo` | evento | 0,1% |
| `governo_que_voce_elegeu_coalizao_dos_costumes` | evento | 0,1% |
| `violencia_vira_manchete` | evento | 0,1% |
| `filho_missao` | npc | 0,1% |
| `chefe_elogia` | npc | 0,1% |
| `o_laboratorio_apaga_a_luz` | evento | 0,1% |
| `o_seu_sonho_nas_maos` | evento | 0,1% |
| `aluguel_caro` | evento | 0,1% |
| `convite_para_ministro` | evento | 0,1% |
| `as_casas_de_novo` | evento | 0,1% |
| `a_sirene_de_novo` | evento | 0,1% |
| `acionistas_furiosos` | evento | 0,1% |
| `jubileu` | evento | 0,1% |
| `assumir_a_fazenda` | evento | 0,1% |
| `naturalizacao` | evento | 0,1% |
| `cliente_duvidoso` | evento | 0,1% |
| `caso_do_poderoso` | evento | 0,1% |
| `a_parcela_do_banco` | evento | 0,1% |
| `a_opa_da_rival` | evento | 0,1% |
| `escandalo_do_lobby` | evento | 0,1% |
| `edital_da_ciencia` | evento | 0,1% |
| `o_neto_pergunta_do_sonho` | evento | 0,1% |
| `negocio_da_familia_quebra` | evento | 0,1% |
| `cura_de_doenca` | jogada | 0,1% |
| `choque_de_culturas` | evento | 0,1% |
| `cobrir_a_tatuagem` | evento | 0,1% |
| `operacao_no_gabinete` | evento | 0,1% |
| `carro_de_luxo_na_rua` | evento | 0,1% |
| `governo_que_voce_elegeu_bloco_do_trabalho` | evento | 0,1% |
| `divida_publica_assusta` | evento | 0,1% |
| `decreto_da_economia` | evento | 0,1% |
| `fim_carreira` | evento | 0,1% |
| `irmao_separou` | npc | 0,1% |
| `o_veterano` | evento | 0,1% |
| `a_moradora_e_o_robo` | evento | 0,1% |
| `confessar_a_divida` | acao | 0,1% |
| `a_janela_da_sala` | evento | 0,1% |
| `tentar_a_vida_na_europa` | evento | 0,1% |
| `giz_do_proprio_bolso` | evento | 0,1% |
| `sequestro_frustrado` | evento | 0,1% |
| `as_arvores_de_novo` | evento | 0,1% |
| `a_empresa_anda_sozinha` | evento | 0,1% |
| `filho_quer_trabalhar_na_empresa` | npc | 0,1% |
| `cliente_preso` | evento | 0,1% |
| `pane_no_voo` | evento | 0,1% |
| `faltou_gente` | evento | 0,1% |
| `safra_ou_geada` | evento | 0,1% |
| `importado_invadiu` | evento | 0,1% |
| `o_processo_da_marca` | npc | 0,1% |
| `padrinho_casamento` | npc | 0,1% |
| `filho_foi_embora` | npc | 0,1% |
| `a_divida_vem_a_tona` | evento | 0,1% |
| `bolsa_na_faculdade` | evento | 0,1% |
| `resultado_da_pesquisa` | evento | 0,1% |
| `ex_aluna_da_fundacao` | evento | 0,1% |
| `oferta_pela_subsidiaria` | evento | 0,1% |
| `quanto_e_isso` | evento | 0,1% |
| `paparazzi_real` | evento | 0,1% |
| `protesto_na_praca` | evento | 0,1% |
| `final_da_copa` | evento | 0,1% |
| `jatinho_para_onde` | evento | 0,1% |
| `crise_internacional` | evento | 0,1% |
| `jornal_e_o_aliado` | evento | 0,1% |
| `amor_vai_embora` | npc | 0,1% |
| `concurso_em_brasilia` | evento | 0,1% |
| `ex_aluno` | evento | 0,1% |
| `safra_recorde` | evento | 0,1% |
| `bonus_do_banco` | evento | 0,1% |
| `filho_quer_capital` | npc | 0,1% |
| `programa_espacial` | jogada | 0,1% |
| `a_copa_chegou` | evento | 0,1% |
| `o_ministro_liga` | evento | 0,1% |
| `celular_dos_pais` | npc | 0,1% |
| `caixa_sobrando` | evento | 0,1% |
| `imposto_do_ano` | evento | 0,1% |
| `conta_na_suica` | evento | 0,1% |
| `plantao_que_nao_acaba` | evento | 0,1% |
| `paciente_famoso` | evento | 0,1% |
| `bonanca_no_governo` | evento | 0,1% |
| `caramelo_envelhece` | npc | 0,1% |
| `o_neto_no_fim_de_semana` | evento | 0,1% |
| `negocio_em_crise` | evento | 0,1% |
| `zona_franca` | evento | 0,1% |
| `lancamento` | evento | 0,1% |
| `elefante_branco` | evento | 0,1% |
| `grupo_na_capa` | evento | 0,1% |
| `a_avenida_com_o_seu_nome` | evento | 0,1% |
| `o_logo_no_aeroporto` | evento | 0,1% |
| `quando_voce_vende` | evento | 0,1% |
| `netos_nas_ferias` | evento | 0,1% |
| `fa_obcecado` | evento | 0,1% |
| `shopping_lotado` | evento | 0,1% |
| `ilha_particular` | evento | 0,1% |
| `cade_investiga` | evento | 0,1% |
| `ficar_no_poder` | jogada | 0,1% |
| `filho_hamburgueria` | npc | 0,1% |
| `chantagem_do_caso` | npc | 0,1% |
| `receita_no_seu_pe` | evento | 0,1% |
| `rival_bilionario` | evento | 0,1% |
| `rua_com_seu_nome` | evento | 0,1% |
| `dalva_disse_nao` | evento | 0,1% |
| `filho_apresenta_namoro` | npc | 0,1% |
| `anos_depois_do_poder` | evento | 0,1% |
| `conselho_dos_generais` | evento | 0,1% |
| `cliente_perdeu_tudo` | evento | 0,1% |
| `guerra_de_precos` | evento | 0,1% |
| `leilao_da_obra` | evento | 0,1% |
| `filho_adolescente_porta` | npc | 0,0% |
| `devedor_some` | npc | 0,0% |
| `as_criancas_perguntam` | npc | 0,0% |
| `contaram_da_divida` | evento | 0,0% |
| `patente_da_cura` | evento | 0,0% |
| `nova_tentativa_da_pesquisa` | evento | 0,0% |
| `documentario` | evento | 0,0% |
| `herdeiros_de_olho` | evento | 0,0% |
| `conglomerado_com_desconto` | evento | 0,0% |
| `o_sindicato_dos_dez_mil` | evento | 0,0% |
| `sucessao_na_empresa` | evento | 0,0% |
| `general_ambicioso` | evento | 0,0% |
| `escola_militar` | evento | 0,0% |
| `a_promessa_cobrada` | evento | 0,0% |
| `cofrinho_cheio` | evento | 0,0% |
| `proposta_remota` | evento | 0,0% |
| `fundacao_premio` | evento | 0,0% |
| `desvio_na_fundacao` | evento | 0,0% |
| `cpi_da_campanha` | evento | 0,0% |
| `segundo_foguete` | evento | 0,0% |
| `capa_de_revista` | evento | 0,0% |
| `primeiro_balanco_na_bolsa` | evento | 0,0% |
| `quem_manda_se_voce_faltar` | evento | 0,0% |
| `casamento_real` | evento | 0,0% |
| `tribunal_internacional` | evento | 0,0% |
| `vida_depois_da_coroa` | evento | 0,0% |
| `helicoptero_no_teto` | evento | 0,0% |
| `festa_no_iate` | evento | 0,0% |
| `filho_planilha_da_velhice` | npc | 0,0% |
| `o_preco_do_imperio` | evento | 0,0% |
| `a_placa_ou_a_bolsa` | evento | 0,0% |
| `cursinho_paga_bem` | evento | 0,0% |
| `fundar_uma_cidade` | jogada | 0,0% |
| `floresta_invadida` | evento | 0,0% |
| `asteroide_com_seu_nome` | evento | 0,0% |
| `taxar_grandes_fortunas` | evento | 0,0% |
| `subsidiaria_esquecida` | evento | 0,0% |
| `fusao_de_iguais` | evento | 0,0% |
| `carta_branca` | evento | 0,0% |
| `o_ministro_na_sala` | evento | 0,0% |
| `eleicao_de_fachada` | evento | 0,0% |
| `clientes_em_panico` | evento | 0,0% |
| `inauguracao_da_cidade` | evento | 0,0% |
| `cidade_alagou` | evento | 0,0% |
| `prefeito_da_cidade_nova` | evento | 0,0% |
| `abrir_capital` | evento | 0,0% |
| `trabalhar_para_que` | evento | 0,0% |
| `greve_do_piso` | evento | 0,0% |
| `dono_do_clube` | evento | 0,0% |
| `restaurar_a_monarquia` | jogada | 0,0% |
| `a_ilha_cresceu` | evento | 0,0% |
| `barco_de_mudanca` | evento | 0,0% |
| `o_bocejo_no_fim` | evento | 0,0% |
| `ate_dar_o_ponto` | evento | 0,0% |
| `quem_aprendeu_ensina` | evento | 0,0% |
| `a_pasta_do_sonho` | evento | 0,0% |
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
| `memorial_da_missao` | evento | 0,0% |
| `mensagem_de_marte` | evento | 0,0% |
| `o_grupo_no_pib` | evento | 0,0% |
| `conselho_quer_ceo` | evento | 0,0% |

</details>

## Qualidades

- **Ganhas na simulação (de quem joga):** 267 · **mudaram algo em pelo menos uma vida:** 265
- **Qualidades que nunca dispararam nada:** `mudou_de_cidade`, `papeis_em_dia`, `reconhecido_la`

## Distribuições

**Idade de morte** — média 71,2 · p10 55 · p25 62 · mediana 71 · p75 81 · p90 88

```
até 19                                        0,3%
20–29                                         0,4%
30–39          █                              0,6%
40–49          ████                           3,3%
50–59          ███████████████                13,8%
60–69          █████████████████████████████  26,3%
70–79          ██████████████████████████████ 27,0%
80–89          ███████████████████████        20,9%
90–99          ███████                        6,6%
100+           █                              0,8%
```

**Patrimônio ao morrer** (reais de hoje) — p10 R$ 183 mil · p25 R$ 609 mil · mediana R$ 3,4 milhões · p75 R$ 23 milhões · p90 R$ 59 milhões

```
negativo       █                              1,1%
até 10 mil                                    0,4%
10–50 mil      █                              1,7%
50–200 mil     █████                          7,6%
200 mil–1 mi   ██████████████                 21,9%
1–5 mi         ██████████████                 21,7%
5 mi+          ██████████████████████████████ 45,6%
```

**Felicidade média ao longo da vida** — p10 61 · mediana 75 · p90 86

```
até 29                                        0,0%
30–39                                         0,0%
40–49          █                              0,9%
50–59          ██████                         7,4%
60–69          ██████████████████             23,4%
70–79          ██████████████████████████████ 38,3%
80+            ███████████████████████        29,9%
```

## Estratégias

Uma estratégia fixa que vence todas as outras nos três critérios (idade, patrimônio e felicidade) significa que o jogo tem resposta certa.

| Estratégia | Idade média de morte | Patrimônio mediano | Felicidade média | Storylets por vida | Ações por vida | Com causa | Vidas com 3 viradas | Saturação V5 |
|---|---|---|---|---|---|---|---|---|
| primeira | 67,2 | R$ 523 mil | 67,0 | 61,4 | 164,9 | 77,2 | 100% | 49% |
| cautelosa | 83,1 🏆 | R$ 30 milhões 🏆 | 77,4 | 70,3 | 178,6 | 98,6 | 100% | 51% |
| arriscada | 59,2 | R$ 3,4 milhões | 81,1 🏆 | 56,8 | 144,7 | 129,4 | 100% | 50% |
| aleatoria | 75,0 | R$ 2 milhões | 70,9 | 67,0 | 135,8 | 101,3 | 100% | 45% |

Nenhuma estratégia fixa vence nos três critérios.

### Causas de morte mais comuns

- 13,4% — de câncer, depois de uma luta longa e cheia de piadas ruins
- 12,9% — num hospital do SUS que fez tudo o que podia, e fez muito
- 12,2% — de um AVC, numa terça-feira sem graça
- 7,9% — de pneumonia, depois de teimar que era só uma gripe
- 6,6% — numa cirurgia simples que não foi tão simples
- 5,9% — de complicações de uma queda no banheiro
- 5,2% — em paz, no meio de uma soneca que era para ser rápida
- 5,1% — de velhice, dormindo, num domingo depois do almoço

## Como medimos

- **Saturação Vk:** das instâncias de storylet distintas apresentadas na k-ésima vida de um jogador (eventos do diretor e iniciativas de personagens; ações do jogador, linhas curtas e narrativas de regra não contam), a fração que já tinha aparecido em alguma vida anterior do mesmo jogador. Instância = storylet + papel envolvido; alternâncias de texto não contam.
- **Assinatura da vida:** origem (classe e tipo de família), classe final (6 faixas de patrimônio), carreira, estado civil, marca principal (a que mais causou eventos depois) e categoria da causa da morte. Contamos as distintas em blocos intercalados de 1.000 vidas; entre parênteses, a mesma conta sem a origem.
- **Mobilidade:** quintis da riqueza da família ao nascer × quintis do patrimônio ao morrer. Nem determinista (tudo na diagonal) nem aleatória (correlação perto de zero).
- **Mudança de estado:** atributo de quem joga que andou 0,5 ponto ou mais, patrimônio R$ 500 ou mais, renda R$ 600 por ano ou mais, qualidade ganha ou perdida, contada por entrada do livro-razão. É do jogador quando a entrada é uma escolha ou uma ação dele.
- **CPU por vida:** o tempo de uma vida (nascer, os robôs decidindo e o motor), medido numa amostra de 240 vidas rodada sozinha depois das outras. As outras rodam em 4 trabalhadores, um por núcleo, e cada vida demora mais quando elas dividem a máquina. O relatório sai igual com qualquer número de trabalhadores, menos o tempo.
- **Toques:** nascer + um por verbo da ficha (dos 18 aos 40, até dois por ano) ou pelo +1 ano + um por escolha + três por operação na folha Dinheiro (abrir, escolher, confirmar).

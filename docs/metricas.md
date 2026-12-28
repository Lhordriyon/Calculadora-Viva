# Métricas do túnel de vento

Gerado por `npm run tunel`. Não edite à mão: rode o túnel e faça commit do resultado.

**10.000 vidas** (4 estratégias × 125 jogadores × 20 vidas seguidas, com memória entre vidas) · semente 20261006 · conteúdo: 1045 eventos, 156 de personagens, 126 ações, 3102 escolhas, 253 linhas, 250 cadeias de 3+ anos.

## Metas permanentes

| Meta | Situação | Detalhe |
|---|---|---|
| Zero storylets mortos | ✅ | 0 mortos |
| O estado é íntegro depois de cada ano: números finitos e nos limites, o dinheiro do mundo somando zero, as dívidas nos contratos, o tempo e a família coerentes, a clientela dentro do mercado (missão AAA) | ✅ | 0 problemas em 790160 anos (as vidas sorteadas e as de origem escolhida), mais as gerações das dinastias |
| Todo real tem contraparte: as contas fecham em toda entrada (fatia 1.1) | ✅ | 0 problemas em 4861949 entradas |
| Toda dívida tem credor: o que se deve é o que o banco tem a receber, em toda entrada (fatia 1.2) | ✅ | 0 problemas em 5597398 entradas (as vidas sorteadas, as de origem escolhida e as gerações das dinastias) |
| Nenhum filho apaga outro: os filhos que a vida teve estão todos no estado (fatia 1.4a) | ✅ | 0 em 11056 vidas |
| Nenhum storylet não-repetível repetido na mesma vida | ✅ | 0 repetições |
| Nenhuma estratégia fixa domina | ✅ | nenhuma domina |

## O dinheiro de uma vida, por contraparte (fatia 1.1)

De quem veio e para quem foi o dinheiro de quem joga na vida inteira, pelo extrato do livro: a mediana entre as vidas que tiveram o fluxo (positivo entrou). Os 16 fluxos mais comuns.

| Fluxo | Contraparte | Vidas com ele | Mediana por vida |
|---|---|---|---|
| Ações do ano | o mercado | 99,9% | R$ 22 mil |
| Inflação no dinheiro parado | os preços | 99,9% | -R$ 815 mil |
| Custo de vida | o mercado | 99,8% | -R$ 638 mil |
| Acontecimentos | o mercado | 99,7% | -R$ 1,4 mil |
| Padrão de vida | o mercado | 99,7% | -R$ 10 milhões |
| Bico | o mercado | 99,3% | R$ 54 mil |
| Salário | o mercado | 97,4% | R$ 3,9 milhões |
| Auxílio | o governo | 89,4% | R$ 13 mil |
| Imposto | o governo | 86,7% | -R$ 78 mil |
| Imposto mais baixo | o governo | 83,9% | R$ 94 mil |
| Juro da renda fixa | o governo | 80,8% | R$ 263 mil |
| Cotação dos investimentos | os preços | 78,9% | R$ 417 mil |
| Juros da dívida | o banco | 77,5% | -R$ 1,8 mil |
| Compras e vendas | o mercado | 74,1% | -R$ 2,2 milhões |
| Manutenção dos bens | o mercado | 74,1% | -R$ 765 mil |
| Gastos da velhice | o mercado | 65,3% | -R$ 1 milhão |

## As dívidas como contrato (fatia 1.2)

Toda dívida de quem joga é um contrato com o banco: o cheque especial, o empréstimo de uma escolha, o financiamento (com o imóvel em garantia) e o acordo de uma renegociação. Por estratégia, nas vidas sorteadas:

| Estratégia | Financiou | Nome sujo | Anos sujo (mediana, entre as sujas) | Acordo | Caducou | Leilão | Nome limpo de novo |
|---|---|---|---|---|---|---|---|
| primeira | 0,0% | 1,6% | 5,0 | 1,4% | 1,0% | 0,0% | 1,1% |
| cautelosa | 0,0% | 1,5% | 0,0 | 1,5% | 0,0% | 0,0% | 0,2% |
| arriscada | 97,5% | 24,4% | 1,0 | 10,9% | 3,4% | 18,2% | 18,7% |
| aleatoria | 53,4% | 16,5% | 1,0 | 9,2% | 1,9% | 10,1% | 9,4% |

| Portão | Situação | Valor |
|---|---|---|
| O nome sujo acontece, mas não é a regra: entre 2% e 25% das vidas | ✅ | 11,0% |
| Renegociar muda a história: pela dívida sem garantia, o nome fica sujo menos tempo com acordo do que esperando (média por vez que sujou) | ✅ | 0,48 anos com acordo (1176 vezes) × 2,50 sem (434 vezes; p90 5) |
| Financiar tem risco, não sentença: de quem financiou, entre 1% e 25% perde o imóvel em leilão | ✅ | 18,7% de 3774 vidas que financiaram |
| Dívida atrasada caduca: acontece, e em no máximo metade das vidas com o nome sujo | ✅ | 1,6% das vidas; 14,3% das sujas |

## Morar em outro país (I-23)

| Portão | Passa | Valor |
|---|---|---|
| Morar em outro país: entre 5% e 30% das vidas | ✅ | 8,7%, 18,5 anos em média; visto negado em 2,4% das vidas |
| Ir embora não é sempre melhor nem pior: de 30% a 70% de quem foi termina acima da mediana de quem ficou | ✅ | 47,7% |

## O Tesouro (bloco B)

Quem joga empresta ao governo comprando título: a taxa fica travada na compra, o cupom cai na conta todo ano (o tesouro paga), o valor volta no vencimento e vender antes é pelo preço do dia. Com a dívida acima de 100% do PIB, numa recessão ou numa crise, o governo pode dar calote: quem tinha título e renda fixa perde. Por estratégia, nas vidas sorteadas:

| Estratégia | Comprou pela folha | Compras (média de quem comprou) | Ganhou título numa história | Cupons na vida (mediana de quem teve título) | Venceram | Vendeu antes (com lucro) | Viu um calote | Perdeu no calote (mediana de quem perdeu) |
|---|---|---|---|---|---|---|---|---|
| primeira | 0,0% | — | 20,0% | R$ 129 mil | 409 | 0 (0) | 0,9% | R$ 486 mil (2 vidas) |
| cautelosa | 99,2% | 5,9 | 32,1% | R$ 1,1 milhão | 14439 | 46 (39) | 0,7% | R$ 146 mil (12 vidas) |
| arriscada | 0,0% | — | 7,8% | R$ 8,6 mil | 88 | 68 (37) | 2,2% | R$ 480 milhões (30 vidas) |
| aleatoria | 88,3% | 2,5 | 68,1% | R$ 56 mil | 5199 | 2276 (1183) | 1,0% | R$ 19 mil (6 vidas) |

| Portão | Situação | Valor |
|---|---|---|
| Emprestar ao governo é escolha: alguma estratégia compra título pela folha em pelo menos 30% das vidas, e outra em menos de 5% | ✅ | primeira 0,0%, cautelosa 99,2%, arriscada 0,0%, aleatoria 88,3% |
| O calote é raro: entre 0,2% e 5% das vidas veem um | ✅ | 1,2% (123 vidas) |
| Quem perde no calote é quem tinha a dívida: nada sai de quem joga fora dos títulos e da renda fixa | ✅ | 0 vidas |

## A coroa (bloco C)

Quem tem coroa (o monarca do Brasil e quem é soberano da ilha que fundou) escolhe como ela recebe: o salário da Casa Real, uma parte dos impostos ou a taxa da coroa. A dotação é a renda de quem reina, paga pelo tesouro ou pela ilha, e a aprovação anda para mais baixo com a parte dos impostos e mais ainda com a taxa. 177 vidas tiveram coroa (todas as vidas do túnel, com as de origem escolhida e as dinastias):

| Forma | Anos de coroa | Dotação por ano (média) | Quedas por 100 anos |
|---|---|---|---|
| salário da Casa Real | 2915 | R$ 8 milhões | 0,4 |
| parte dos impostos | 1372 | R$ 1,1 bilhão | 0,1 |
| taxa da coroa | 1523 | R$ 20 bilhões | 0,3 |

A ilha: 22 vidas fundaram ou herdaram uma. População no fim: p10 2142, mediana 2474, p90 3482.

| Portão | Situação | Valor |
|---|---|---|
| A taxa da coroa tem preço: por ano de coroa, ela cai mais com a taxa do que com o salário | ❌ | 0,3 quedas por 100 anos com a taxa (1523 anos) × 0,4 com o salário (2915 anos) |
| A ilha vive: a população de toda ilha andou desde a fundação, e a taxa da coroa a esvazia | ✅ | 22 ilhas; mediana de 2578 habitantes sem a taxa (16) e 2519 com 5 anos ou mais de taxa (2) |
| Toda dotação tem coroa por trás: nenhum real dela para quem não reina | ✅ | 0 vidas |

## O Estado pesquisa (bloco D)

Quem governa decide quanto do orçamento vai para a ciência: cortada, regular ou prioridade (de 0,3% a 0,9% do PIB, pagos pelo Tesouro). A tecnologia do país anda devagar para onde a ciência e a escola levam e volta como crescimento, saúde pública e tração das empresas. Nas vidas sorteadas:

| Ciência | Anos | A tecnologia por ano |
|---|---|---|
| cortada | 193191 | -0,71 |
| regular | 306868 | -0,04 |
| prioridade | 214396 | +0,75 |

A tecnologia ao morrer: p10 39,6, mediana 50,0, p90 60,5. Descobertas por 100 vidas: a cura 23,9, o satélite 23,9, a patente 22,7; 35,5% das vidas veem uma. A fuga de cérebros: 35,2% das vidas.

| Portão | Situação | Valor |
|---|---|---|
| A ciência paga vira tecnologia: com a prioridade, a tecnologia do país sobe; com a ciência cortada, cai | ✅ | cortada -0,71 por ano (193191 anos) · regular -0,04 por ano (306868 anos) · prioridade +0,75 por ano (214396 anos) |
| O país termina diferente: a tecnologia ao morrer tem p90 − p10 ≥ 10 pontos | ✅ | p10 39,6 · mediana 50,0 · p90 60,5 |
| A descoberta acontece e tem porquê: em 10% a 70% das vidas, e ≥ 60% delas apontam a decisão que pôs a ciência como prioridade | ✅ | 35,5% das vidas; 92,3% de 7046 descobertas com a decisão de causa |

## A defesa (bloco E)

Quem governa decide a defesa (desmobilizada, regular ou reforçada) e encomenda sistemas de armamento, que vão para a dívida na hora e somam à capacidade quando chegam. A capacidade das Forças Armadas dissuade: com um país que sanciona e anda frio, a guerra pode começar, e a chance dobra a cada 15 pontos abaixo de 50. Nas vidas sorteadas:

| Defesa | Anos | A capacidade por ano |
|---|---|---|
| desmobilizada | 205959 | -0,79 |
| regular | 300830 | -0,00 |
| reforçada | 207666 | +0,76 |

A capacidade ao morrer: p10 42,2, mediana 49,8, p90 58,3. Encomendas por 100 vidas: 6,8 (625 entregas). Guerras por 100 vidas: 4,3, em 4,3% das vidas; acabaram em vitória 94, derrota 126 e cessar-fogo 198, com 3,5 anos em média. Pedidos de paz: 2; convocações: 82; 0,4% das vidas voltaram da guerra com a marca.

| Portão | Situação | Valor |
|---|---|---|
| A defesa paga vira capacidade: com a defesa reforçada, a capacidade sobe; desmobilizada, cai | ✅ | desmobilizada -0,79 por ano (205959 anos) · regular -0,00 por ano (300830 anos) · reforçada +0,76 por ano (207666 anos) |
| A guerra é rara e tem porquê: em 0,5% a 8% das vidas, e ≥ 70% dos começos apontam a decisão que esfriou a relação | ✅ | 4,3% das vidas; 85,5% de 435 guerras com a decisão de causa |
| A capacidade dissuade: nos anos de ameaça, a guerra começa mais com o quartel abaixo de 60 do que acima | ✅ | quartel fraco: 3,6% de 7342 anos · forte: 2,7% de 6396 anos |
| A guerra custa: o crescimento nos anos de guerra fica ≥ 1,5 ponto abaixo do dos anos de paz | ✅ | -2,84% em 1517 anos de guerra · 1,06% nos de paz |
| Toda guerra acaba: nenhuma passa do oitavo ano | ✅ | a mais longa: 8 anos |

## O poder que passa (bloco F)

A coroa, o Regime e a ilha passam a quem continua a história: em vida (o pai ou a mãe que reinava morre) e na herança (seja quem for que herde), agora ou aos 18, e quem governava espera a resposta, sem interregno. Quem tem cargo vive dele, e o poder também se toma: o golpe, o autogolpe, a emenda e a coroa restaurada. Nas vidas sorteadas, nas de origem escolhida e nas gerações das dinastias (com 80 dinastias que nascem na família real ou no Regime):

Sucessões que chegaram a quem tinha 18 anos ou mais: 398 em vida (100,0% com resposta) e 92 na herança (100,0%). De 99 herdeiros que começaram na fila, 69,7% reinaram.

| Jogada | Tentativas | Deram certo | Por estratégia (tentativas nas vidas sorteadas) |
|---|---|---|---|
| Tomar o poder (liderar os quartéis ou financiar os generais) | 21 | 61,9% | primeira 0 · cautelosa 0 · arriscada 0 · aleatoria 0 |
| Fechar o Congresso (o autogolpe de quem é presidente) | 50 | 56,0% | primeira 0 · cautelosa 0 · arriscada 1 · aleatoria 1 |
| Mudar a Constituição para mais um mandato | 2 | 50,0% | primeira 0 · cautelosa 0 · arriscada 0 · aleatoria 0 |
| Restaurar a monarquia no plebiscito | 42 | 47,6% | primeira 0 · cautelosa 0 · arriscada 0 · aleatoria 1 |

| Portão | Situação | Valor |
|---|---|---|
| A coroa passa: toda coroa, Regime ou ilha que chega a quem joga com 18 anos ou mais tem resposta, em vida e na herança (≥ 20 casos de cada) | ✅ | em vida 100,0% de 398 · na herança 100,0% de 92 |
| O poder se toma, e é aposta: golpes e autogolpes são tentados (≥ 20 vezes) e dão certo em 15% a 85% das tentativas | ✅ | 71 tentativas, 57,7% deram certo |

## A rede (missão Ω1)

As pessoas passam a ter identidade: o amor que vai embora vira ex, os irmãos nascem e vivem ao fundo, o colega e o chefe vêm com o trabalho (`docs/auditoria-omega.md`). Nas vidas sorteadas, cada vida tem em média 16,8 pessoas diferentes, 0,30 ex, 1,57 irmãos (0,86 nascidos depois de quem joga) e 8,04 pessoas do trabalho.

| Portão | Situação | Valor |
|---|---|---|
| A rede vive: ≥ 25% das vidas têm um ex e ≥ 60% têm um irmão | ✅ | ex em 25,0% · irmão em 80,0% |
| As pessoas da rede contam a vida: ≥ 3 entradas visíveis por vida com um irmão, um ex, o colega ou o chefe | ✅ | 4,4 entradas por vida, com 16,8 pessoas por vida |
| A mesma pessoa muda de papel: o ex que volta, o colega que vira amigo e o romance do trabalho acontecem (≥ 10 vezes cada) | ✅ | ex que voltou 19 · colega que virou amigo 40 · romance do trabalho 57 |

## Os verbos sociais (missão Ω2)

Quando a resposta é de uma pessoa, ela decide pelo estado e pela memória dela e diz por quê (`decisao.ts`); o empréstimo entre pessoas é uma promissória, com parcela, atraso, quitação e calote (`promissorias.ts`). Nas vidas sorteadas: 17,2 respostas por vida, sim em 44,9%, e 56,2% delas com o porquê apontando um ano anterior.

| Portão | Situação | Valor |
|---|---|---|
| A pessoa decide: ≥ 60% das vidas têm um pedido respondido por alguém, e o sim fica entre 30% e 80% das respostas | ✅ | 67,5% das vidas · 17,2 respostas por vida · sim em 44,9% |
| O porquê cita o passado: ≥ 25% das respostas dizem a lembrança que pesou ("…, aos 31") ou a dívida em aberto | ✅ | 56,2% das respostas |
| O empréstimo entre pessoas acontece e acaba dos dois jeitos: em ≥ 10% das vidas, e dos que acabam, ≥ 50% quitados e ≥ 3% em calote | ✅ | em 38,9% das vidas (17688 empréstimos: 17515 pegos, 173 feitos) · 13429 quitados, 1888 calotes, 4774 parcelas atrasadas |

## Os projetos (missão Ω3)

Quem joga declara o que quer da vida; as etapas são condições do estado, e o fim vai para o livro com o começo de causa (`projetos.ts`). Por projeto, começados / conquistados: sair_das_dividas 1854 / 1490 · casa_propria 4145 / 2460 · ter_um_filho 2367 / 1818 · negocio_proprio 6931 / 55 · reparar_relacao 258 / 41 · cuidar_da_saude 2956 / 77 · primeiro_milhao 3690 / 2957 · casar 1077 / 679 · diploma 3407 / 752 · estrela 637 / 255 · imperio 872 / 30 · presidencia 1360 / 32 · familia_grande 702 / 167 · amor_da_vida 732 / 239 · fortuna 1013 / 92 · lugar_no_mundo 988 / 1028 · volta_ao_mundo 1198 / 118 · os_netos 250 / 56.

| Portão | Situação | Valor |
|---|---|---|
| Os planos existem: ≥ 40% das vidas começam um plano | ✅ | 74,6% das vidas · 3,44 planos por vida |
| Os planos acabam dos dois jeitos: dos que acabam, as conquistas ficam entre 20% e 80% | ✅ | 12346 conquistas, 24597 prazos vencidos, 6369 desistências, 90 sem tempo (conquista em 28,4%) |
| Todo plano acontece: cada um é começado e conquistado em alguma vida | ✅ | 18 de 18 |

## Os segredos (missão Ω4)

Quem joga esconde coisas de alguém; quem sabe pode contar pelos círculos (a família e o par, os amigos, os ex, o trabalho), e a notícia que chega ao alvo vira revelação, com quem contou e a causa (`segredos.ts`). Por tema, nascidos / contados ao alvo: caso 99 / 12 · divida 106 / 2 · festa 1053 / 13 · esquema 1110 / 189.

| Portão | Situação | Valor |
|---|---|---|
| Os segredos existem: ≥ 15% das vidas guardam um | ✅ | 21,8% das vidas · 0,24 por vida |
| A notícia corre: um boato (alguém que soube pela boca de outro) para cada 4 segredos ou mais | ✅ | 708 boatos para 2368 segredos · 216 chegaram a quem não devia · 192 chantagens |
| Os segredos acabam de todo jeito: contados, descobertos, confessados e calados, cada um em ≥ 5% dos que acabam | ✅ | contados 8,3% · descobertos 53,1% · confessados 26,7% · calados 11,9% (de 2357) |
| Todo segredo chega a quem não devia: cada tema nasce e é contado ao alvo em alguma vida | ✅ | 4 de 4 |

## Os capítulos (missão Ω5)

A peneira lê o livro de cada vida e reconhece os arcos com começo e fim, que a linha do tempo e o cartão mostram (`capitulos.ts`).

| Portão | Situação | Valor |
|---|---|---|
| A vida tem capítulos: ≥ 50% das vidas têm um arco reconhecido no livro | ✅ | 75,3% das vidas · 1,66 por vida · 22,2% com dois tipos ou mais |
| Todo tipo de capítulo acontece (o plano, o segredo, a volta, o calote, o favor e as pazes) | ✅ | plano 12435 · segredo 1908 · volta 18 · calote 1888 · favor 314 · pazes 39 |

## O caminho e o ritmo (missão Ω6)

A variedade das vidas medida pela estrutura causal (as causas dos pontos de virada e os capítulos, ao lado da assinatura do destino), os elos de causa distintos e o ritmo: depois de um ano pesado, as histórias leves ganham a vez (`diretor.ts › ritmoDoAno`).

| Portão | Situação | Valor |
|---|---|---|
| O caminho varia mais que o destino: as assinaturas do caminho (as causas dos pontos de virada, com a escolha, os capítulos e o arco do sonho) passam as do destino | ✅ | caminho 853 (sem o arco do sonho, 636) · destino 556 por 1.000 vidas · 62,0 elos causais por vida, 5360 distintos no túnel |
| A vida respira: depois de um ano pesado, o seguinte também é pesado em ≤ 10% das vezes | ✅ | 5,6% de 43888 anos pesados |

## O capitalismo com rosto (bloco H6)

A concorrente da empresa que quem joga cuida de perto tem nome e dono, e o gestor que chega com a empresa grande propõe a jogada do ano pelo jeito dele (diretoria.ts). Avisos do gestor que tinha razão: 22; gestores que foram para a concorrência: 0.

| Portão | Situação | Valor |
|---|---|---|
| A concorrência tem rosto: ≥ 60% de quem abre empresa conhece a rival pelo nome | ✅ | 100,0% |
| O rival que já era da vida (um ex, um amigo) existe: ≥ 1% de quem abre empresa | ✅ | 1,86% |
| O gestor chega em 15% a 40% das vidas com empresa | ✅ | 21,6% |
| Das propostas do gestor, as seguidas ficam entre 30% e 70% | ✅ | 51,0% de 1937 |
| Seguir o gestor não domina: o patrimônio mediano de quem mais seguiu fica abaixo de 1,5 vez o de quem mais recusou | ✅ | R$ 37 milhões contra R$ 41 milhões (176 e 185 vidas) |

## O capitalismo vivo (missão Capitalismo vivo)

Nos setores em que o grupo produz, a concorrência é feita de empresas de verdade (concorrentes.ts), que rodam o mesmo negócio e decidem sozinhas. Vidas com concorrente de verdade: 61,7%; concorrentes que quebraram: 1265; compras que preservaram a comprada: 1689 (o Cade: livre 1689). Filiais lá fora: 190. A diretoria com carta branca, sozinha (I-178): 6201 unidades construídas, 146 filiais lá fora e 49 concorrentes compradas. A dupla do valor (I-179 a I-181): contratada em 49 vidas, dirigiu 461 anos; as CEOs pediram e levaram 33 vezes e ouviram não 389; 162 negócios comprados na baixa, 37 vendidos; o caixa aplicado rendeu R$ 3,6 bilhões. Unidades construídas pela folha: 325; anos com decisão de conselho: 22063; lançamentos de produto: 10078; campanha paga à mídia do grupo: R$ 210 bilhões. O peso do grupo no PIB, pelo valor adicionado, entre as vidas que pesaram: mediana 0,0200%, máximo 0,71%.

## O mundo à vista (I-170 a I-173)

Todo jogador vê o próprio lugar no país (lugar.ts): a linha do nascimento e, a partir dos 18, a faixa nova, a queda com causa e a volta. Vidas com alguma linha do lugar ou do grupo depois do nascimento: 78,2%; linhas por vida: 1,78 (douradas: 0,56).

| Nasceu em ↓ · terminou em → | a metade de baixo | a metade de cima (até os 10%) | o 1% e acima |
|---|---|---|---|
| a metade de baixo (3238 vidas) | 3,9% | 49,9% | 46,2% |
| a metade de cima (até os 10%) (4506 vidas) | 1,7% | 48,1% | 50,1% |
| o 1% e acima (2256 vidas) | 0,1% | 16,9% | 83,0% |

Os grandes do país (I-173): a pessoa mais rica e a maior empresa trocaram de lugar, com notícia, 1,75 vezes por vida.

Vidas que chegaram a cada marco: milesimo do mercado 110 · grupo mil 76 · grupo la fora 58 · entre os mais ricos 35 · grupo dez mil 30 · centesimo do mercado 26 · grupo cem mil 8 · entre as maiores 5 · o mais rico do pais 2 · grupo um milhao 1.

## O sonho da vida (bloco S1)

Aos 15, a pergunta do que quer da vida (a estrela, o império, o topo do país); no primeiro namoro sério, a do amor (a casa cheia, o amor para a vida toda). Cada sonho é um projeto com cenas próprias e um fim que o cartão conta.

| Portão | Situação | Valor |
|---|---|---|
| Quase toda vida sonha: ≥ 60% das vidas que chegam aos 20 têm um sonho | ✅ | 90,5% |
| O sonho não é garantido: dos sonhos que acabaram, os realizados ficam entre 10% e 70% | ✅ | 14,9% de 13517 |
| Todo sonho se realiza em alguma vida | ✅ | 9 de 9 (amor_da_vida 239, estrela 255, familia_grande 167, fortuna 92, imperio 30, lugar_no_mundo 1028, os_netos 56, presidencia 32, volta_ao_mundo 118) |

## O segundo ato (bloco S2)

O sonho realizado traz o dia do sonho (a cena do topo); o fim de qualquer sonho traz, no ano seguinte, a pergunta do que vem depois; e a segunda metade da vida tem sonhos próprios (a fortuna, o lugar no mundo, a volta ao mundo, os netos).

| Portão | Situação | Valor |
|---|---|---|
| O dia do sonho chega: ≥ 95% dos sonhos realizados (os que têm a cena) vivem o dia do sonho | ✅ | 97,5% de 723 |
| Depois do sonho, a pergunta: ≥ 50% dos sonhos que acabaram chegam ao "e agora?" ou ao "sonho que ficou" | ✅ | 85,7% de 13517 |
| A segunda metade tem direção: ≥ 50% dos anos dos 50 em diante com um sonho de pé (eram 30%) | ✅ | 50,1% |

## O sonho que passa adiante (bloco S3)

O sonho que não veio pode ser contado a quem vem depois: o filho mais velho o carrega, e quem continua a história começa a vida com ele de pé. Medido nas gerações das dinastias.

| Portão | Situação | Valor |
|---|---|---|
| O sonho passa adiante: alguma geração herdeira começa a vida com o sonho de quem veio antes (≥ 2% das herdeiras) | ✅ | 43,3% de 337 gerações herdeiras (9 gerações passaram um sonho adiante) |
| O sonho herdado se realiza em alguma vida | ✅ | 15 de 146 |

## A sorte grande e o efeito borboleta (bloco S4)

A oportunidade depende do sonho e do caminho percorrido. A oficina e a repórter só voltam por uma escolha. O menu e o cartão mostram até três histórias distintas de três a cinco cenas ligadas pelo livro.

| Portão | Situação | Valor |
|---|---|---|
| A sorte grande aparece e chega no máximo uma vez por vida | ✅ | 679 vidas, 0 com repetição |
| Toda volta aponta a oportunidade que a causou | ✅ | 367 de 367 |
| Efeito borboleta em pelo menos 80% das vidas | ✅ | 99,7% (9972 vidas) |

## A cantiga e o bolo de sábado (bloco S5)

Nas dinastias de origem sorteada, o túnel compara o ano e a escolha do anúncio com a abertura da vida seguinte quando quem deu a notícia herda diretamente. A cena espera a criança completar sete anos. A aula depende de uma escolha e do vínculo dois anos depois.

| Portão | Situação | Valor |
|---|---|---|
| O primeiro neto é anunciado no máximo uma vez por vida | ✅ | 0 repetições em 10000 vidas |
| Quem deu a notícia e herdou mantém a criança, o ano e a lembrança | ✅ | 26 de 26 passagens |
| As duas lembranças voltam e alguém ensina o que aprendeu | ✅ | 13 cantigas, 11 receitas, 21 aulas |

## De quem é a receita? (bloco S6)

Nas vidas de origem sorteada, a banca e o café do bairro precisam apontar para a aula do mesmo filho. Uma cobrança de autoria precisa apontar para quem tomou o crédito na placa ou na foto.

| Portão | Situação | Valor |
|---|---|---|
| Há convites aceitos e recusados | ✅ | 2530 aceites, 866 recusas |
| Os filhos dão os dois destinos à receita | ✅ | 206 bancas, 405 cafés |
| As iniciativas e as cobranças têm a origem, a pessoa e o intervalo corretos | ✅ | 35 cobranças, 0 erros |
| Pedir desculpas pode dar certo ou não | ✅ | 19 perdões, 1 recusas |

## A bolsa de verdade (bloco H7)

A empresa na bolsa emite ações (o dinheiro vai para o caixa e a parte de quem joga encolhe), recompra a maioria e toma a concorrente numa oferta hostil, sem pedir ao dono; sem a maioria, alguém pode comprar o controle dela.

| Portão | Situação | Valor |
|---|---|---|
| A oferta hostil acontece: ≥ 0,1% das vidas tentam tomar a concorrente na bolsa | ✅ | 0,11% |
| A oferta hostil nem sempre passa: das ofertas, as que passam ficam entre 30% e 85% | ❌ | 87,5% de 16 |
| Quem perde a maioria na bolsa pode perder a empresa: a oferta contra quem joga acontece (≥ 0,05% das vidas) | ✅ | 0,16% das vidas · recomprou 0, vendeu 1, brigou 17 |
| Emitir ações acontece: ≥ 0,2% das vidas | ❌ | 0,17% (recompras: 1) |

## O ano em etapas (fatia 1.3)

O ano é uma lista de 30 etapas, cada uma com o que lê e escreve declarado (`manifesto.ts › ETAPAS_DO_ANO`); `test/ano.test.ts` joga vidas com um gravador e falha se uma etapa lê ou escreve o que não declarou. Pelas declarações, cada etapa lê o valor deste ano do que uma etapa anterior escreveu, e o do ano passado do que vem depois dela. A CPU é a de uma amostra de 240 vidas rodada sozinha, depois das outras (que rodam em 4 trabalhadores); o livro, o que cada etapa deixa no save, em 1 jogador de cada 10.

| Etapa | CPU por vida | Da CPU | Livro por vida | Lê deste ano, de | Lê do ano passado, de |
|---|---|---|---|---|---|
| exterior (o mundo lá fora: a economia de cada país, a relação, sanções e acordos) | 2,09 ms | 1,3% | 33,1 KB | — | guerra, pais, moeda, pesquisa, empresa, frentes, poder, coroa, iniciativas, diretor |
| guerra (a defesa: o armamento encomendado chega, e a guerra começa, segue ou acaba) | 0,52 ms | 0,3% | 0,1 KB | exterior | pais, moeda, pesquisa, empresa, frentes, personagens, poder, coroa, iniciativas, diretor |
| pais (o país: as estatísticas, a eleição, quem governa, a fase do ciclo e o calote) | 5,42 ms | 3,5% | 65,6 KB | exterior, guerra | moeda, pesquisa, economia, empresa, frentes, bens, tesouro, dividas, promissorias, personagens, carreira, poder, coroa, regras, iniciativas, diretor |
| moeda (o dinheiro: a inflação que vai para quem emitiu, o caixa do governo, o câmbio, o crédito dos bancos e a emissão do Banco Central) | 0,53 ms | 0,3% | 32,1 KB | guerra, pais | empresa, frentes, bens, tesouro, dividas, personagens, regras, iniciativas, diretor |
| setores (os mercados de cada setor: a obra que fica pronta, a procura do ano e o preço que decide a obra do ano que vem) | 1,71 ms | 1,1% | 93,6 KB | pais | empresa, iniciativas, diretor |
| pesquisa (a pesquisa: a tecnologia do país vira descoberta (a cura, o satélite, a patente) ou fuga de cérebros) | 0,19 ms | 0,1% | 0,5 KB | guerra, pais | empresa, frentes, poder, coroa, iniciativas, diretor |
| mercado (o mercado do ano: quanto cada classe de investimento rendeu) | 0,52 ms | 0,3% | 18,8 KB | pais | iniciativas, diretor |
| economia (a economia de quem joga: inflação, juros, salário, imposto, gastos) | 1,72 ms | 1,1% | 29,5 KB | pais, mercado | empresa, frentes, bens, tesouro, dividas, promissorias, personagens, trabalho, carreira, poder, coroa, iniciativas, diretor |
| empresa (as empresas: o negócio do ano (vendas, custos, imposto, caixa, dividendos, obra), os empregos da cidade e a quebra) | 9,16 ms | 5,8% | 51,7 KB | tudo o que veio antes | frentes, bens, tesouro, dividas, promissorias, privacao, corpo, personagens, trabalho, carreira, poder, coroa, padrao, projetos, segredos, lugar, regras, morte, amor, iniciativas, diretor |
| frentes (as frentes: o bônus de quem é dono, a pesquisa, as operações lá fora, o espaço, os ministérios, as licitações e os planos das pessoas) | 8,72 ms | 5,6% | 17,2 KB | tudo o que veio antes | bens, tesouro, dividas, promissorias, privacao, corpo, personagens, trabalho, carreira, poder, coroa, padrao, projetos, segredos, lugar, regras, morte, amor, iniciativas, diretor |
| bens (os bens: valor, manutenção, aluguel e o financiamento) | 1,35 ms | 0,9% | 16,5 KB | pais, moeda, mercado, economia, empresa, frentes | tesouro, dividas, promissorias, personagens, trabalho, carreira, poder, coroa, regras, iniciativas, diretor |
| tesouro (os títulos do Tesouro: o cupom do ano e o que venceu) | 0,29 ms | 0,2% | 2,9 KB | pais, moeda, economia, empresa, frentes, bens | dividas, promissorias, personagens, carreira, regras, iniciativas, diretor |
| dividas (as dívidas: a parcela do acordo, o limite, o que caduca e o nome) | 0,34 ms | 0,2% | 0,3 KB | pais, moeda, economia, empresa, frentes, bens, tesouro | promissorias, personagens, trabalho, carreira, poder, coroa, regras, iniciativas, diretor |
| promissorias (os empréstimos entre pessoas: a parcela, o atraso que magoa, a quitação e o calote) | 0,32 ms | 0,2% | 2,2 KB | pais, economia, empresa, frentes, bens, tesouro, dividas | personagens, carreira, segredos, iniciativas, diretor |
| privacao (a privação: o buraco que nem o crédito cobriu) | 0,05 ms | 0,0% | 0,0 KB | economia, empresa | corpo, personagens, projetos, iniciativas, diretor |
| corpo (o corpo e o humor de quem joga: idade, escola, marcas, dívida pesada, conforto) | 1,74 ms | 1,1% | 22,0 KB | guerra, pais, pesquisa, economia, empresa, frentes, bens, tesouro, dividas, promissorias, privacao | personagens, trabalho, carreira, poder, coroa, projetos, lugar, morte, iniciativas, diretor |
| personagens (a família e os amigos: saúde, vínculo, dinheiro, trabalho, morte) | 4,73 ms | 3,0% | 82,8 KB | exterior, guerra, pais, moeda, setores, pesquisa, mercado, economia, empresa, frentes, bens, tesouro, dividas, promissorias, privacao, corpo | trabalho, carreira, poder, coroa, projetos, segredos, lugar, regras, morte, iniciativas, diretor |
| trabalho (o trabalho de quem joga: salário e demissão) | 0,20 ms | 0,1% | 1,6 KB | pais, setores, pesquisa, economia, empresa, frentes, bens, tesouro, dividas, promissorias, personagens | carreira, poder, coroa, morte, iniciativas, diretor |
| carreira (a faculdade (notas, mensalidade, o último aviso) e a carreira: promoção, fama e o fim da carreira) | 0,51 ms | 0,3% | 3,9 KB | guerra, pais, pesquisa, economia, empresa, frentes, bens, tesouro, dividas, promissorias, corpo, personagens, trabalho | poder, coroa, padrao, projetos, segredos, morte, amor, iniciativas, diretor |
| poder (o poder: influência, popularidade, mandato e queda) | 1,74 ms | 1,1% | 4,7 KB | guerra, pais, pesquisa, economia, empresa, frentes, bens, tesouro, dividas, promissorias, personagens, trabalho, carreira | coroa, morte, iniciativas, diretor |
| coroa (a coroa: a ilha anda e quem tem coroa recebe a dotação da forma) | 0,12 ms | 0,1% | 0,0 KB | guerra, pais, pesquisa, empresa, frentes, trabalho, carreira, poder | iniciativas, diretor |
| padrao (o padrão de vida: a conta que chega quando a reserva acaba) | 0,06 ms | 0,0% | 0,0 KB | pais, economia, empresa, bens, tesouro, dividas, promissorias, personagens, carreira | iniciativas, diretor |
| projetos (os projetos: a meta alcançada vira conquista, o prazo passado vira fracasso) | 1,51 ms | 1,0% | 2,4 KB | tudo o que veio antes | segredos, lugar, regras, morte, amor, iniciativas, diretor |
| segredos (os segredos: quem sabe pode contar, e a notícia que chega ao alvo agenda a revelação) | 2,05 ms | 1,3% | 0,1 KB | tudo o que veio antes | lugar, regras, morte, amor, iniciativas, diretor |
| lugar (o lugar no país e os marcos do grupo: a faixa nova, a volta e a queda, com o porquê) | 3,70 ms | 2,4% | 1,6 KB | exterior, guerra, pais, moeda, setores, pesquisa, mercado, economia, empresa, frentes, bens, tesouro, dividas, promissorias, personagens, carreira, projetos, segredos | morte, iniciativas, diretor |
| regras (fecha as regras do ano numa entrada invisível do livro) | 3,49 ms | 2,2% | 17,9 KB | exterior, guerra, pais, moeda, setores, pesquisa, mercado, economia, empresa, frentes, bens, tesouro, dividas, promissorias, privacao, corpo, personagens, trabalho, carreira, poder, coroa, projetos, segredos, lugar | morte, iniciativas, diretor |
| morte (a morte: a do corpo e a da violência) | 0,79 ms | 0,5% | 0,4 KB | guerra, pais, pesquisa, economia, empresa, frentes, bens, tesouro, dividas, promissorias, privacao, corpo, personagens, trabalho, carreira, poder, coroa, projetos, lugar | iniciativas, diretor |
| amor (o amor que aparece e o namoro que esfria) | 0,11 ms | 0,1% | 0,0 KB | empresa, frentes, promissorias, corpo, personagens | iniciativas, diretor |
| iniciativas (o que os personagens resolvem fazer (o conteúdo)) | 22,32 ms | 14,2% | 1,9 KB | tudo o que veio antes | diretor |
| diretor (o storylet do ano, o agendado ou a linha curta (o conteúdo)) | 23,62 ms | 15,0% | 1,2 KB | tudo o que veio antes | — |
| fora das etapas (nascer, escolher, agir, operar e os robôs) | 57,29 ms | 36,5% | — | — | — |

O save de uma vida (amostra de 1040): mediana 579 KB, p90 741 KB, máximo 1913 KB; o livro é 97,2% dele. A vida de quem herda começa um livro novo, então o save de uma dinastia é o da geração que está viva.

| Portão | Situação | Valor |
|---|---|---|
| O save de uma vida cabe no orçamento: o maior da amostra ≤ 1 MB | ❌ | 1913 KB (mediana 579 KB, 1040 vidas) |
| A CPU por vida não passa de +10% da fatia 1.2 sem decisão registrada | ❌ | 156,91 ms (base 43,74 ms, teto 48,11 ms) |

## Os filhos (fatia 1.4a)

Um filho novo não toma o lugar de outro: cada um tem id próprio (`filho`, `filho2`…), vive o ano, e o conteúdo escrito para "filho" vale para qualquer um. Sem testamento, a herança se divide entre os filhos vivos.

| Filhos por vida | Nenhum | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Vidas | 63,8% | 24,2% | 10,0% | 1,9% | 0,1% |

Entre as vidas com filhos (36,2%), a média é de 1,39 filhos.

| Portão | Situação | Valor |
|---|---|---|
| Família de mais de um filho acontece, sem virar regra: entre 5% e 40% das vidas | ✅ | 12,0% |
| Herança dividida entre irmãos acontece: de quem tem filho para continuar, entre 5% e 50% tem irmãos | ✅ | 13,8% |

## Portões do incremento 1

| Portão | Situação | Valor |
|---|---|---|
| Saturação V5 ≤ 80% | ✅ | 49,6% (base 94,5%) |
| Assinaturas ≥ 1,5× a linha de base | ✅ | 919 (base 563, alvo 845) |
| Desvio da felicidade ≥ 1,3× a linha de base | ✅ | 9,22 (base 5,73, alvo 7,45) |
| Toques por vida ≤ 480 (subiu no incremento 4: três ações escolhidas por ano) | ❌ | 514,6 (base 110,8, teto 480) |

## Portões do incremento 2

| Portão | Situação | Valor |
|---|---|---|
| O mundo nos pontos de virada ≥ 2× (o mundo reage) | ✅ | 10,2% (base 2,9%, alvo 5,8%) |
| Do quintil mais pobre ao mais rico ≥ 1,5× | ✅ | 13,0% (base 3,0%, alvo 4,5%) |
| Do quintil mais rico ao mais pobre ≥ a linha de base (era 1,5× até o incremento 2) | ✅ | 3,6% (base 3,0%) |
| Mobilidade nem determinista nem aleatória (Spearman entre 0,3 e 0,7) | ✅ | 0,33 |
| Saturação V20 ≤ 95% | ✅ | 83,7% (base 95,9%) |
| Assinaturas sem regressão | ✅ | 919 (base 893) |
| CPU por vida ≤ 30 ms | ❌ | 156,91 ms (base 14,5 ms) |

## Portões do incremento 3

| Portão | Situação | Valor |
|---|---|---|
| Herdeiro possível em ≥ 40% das vidas (a dinastia é comum, não rara) | ✅ | 84,2% |
| Dinastias que chegam à 3ª geração ≥ 25% | ✅ | 54,8% (168 dinastias, média de 3,0 gerações) |
| A herança importa sem decidir tudo (Spearman entre gerações entre 0,3 e 0,8) | ❌ | 0,86 (337 heranças) |
| O perfil importa: em 30 anos, o arrojado rende mais na mediana e perde mais no pior caso (laboratório de R$ 100 mil) | ✅ | mediana R$ 274 mil / R$ 379 mil / R$ 688 mil; p10 R$ 227 mil / R$ 183 mil / R$ 128 mil |
| Sem teto de milhões: ≥ 0,5% de quem nasce sem fortuna passa de R$ 100 milhões | ✅ | 2,46% (p99 R$ 243 milhões, maior R$ 3,5 bilhões) |
| Bilionário feito existe e é raro: entre 0,02% e 1% de quem nasce sem fortuna | ✅ | 0,17% |
| Empresa tem risco de verdade: quebram entre 15% e 55% de quem abre | ✅ | 33,9% de 61,7% das vidas que abriram empresa |
| Anos adultos sem acontecimento ≤ 20% (era 30%) | ✅ | 10,1% |
| Saturação V20 sem regressão (≤ 95%) | ✅ | 83,7% |
| Assinaturas sem regressão (≥ 918) | ✅ | 919 |
| Toques por vida ≤ 480 (três ações escolhidas por ano, cada uma em dois toques) | ❌ | 514,6 |
| CPU por vida ≤ 30 ms | ❌ | 156,91 ms |

## Portões do incremento 5 (brincar de deus)

504 vidas que nascem bilionárias ou trilionárias (63 por classe e estratégia), além das sorteadas e das dinastias.

| Portão | Situação | Valor |
|---|---|---|
| Toda jogada acontece em alguma vida | ✅ | 26 de 26 |
| Quem nasce com fortuna brinca de deus: ≥ 60% das vidas fazem uma jogada | ✅ | 93,9% (8,3 jogadas por vida, 378 vidas) |
| O mundo responde: ≥ 50% das jogadas causam um acontecimento depois | ✅ | 76,9% de 3152 jogadas |

- **Jogadas mais feitas pelos robôs:** A festa do século (287), Patrocinar o Carnaval (285), Inventar um desafio (273), Testar um jeito de morar (269), Testar uma ideia no bairro (247), Guardar o que se perde (222), Uma estátua sua (178), Pix para a cidade inteira (155), Um conselho que diz não (127), Bancar um presidente (118), Uma fundação com seu nome (115), Trazer a Copa do Mundo (101), Tomar o poder (83), Uma equipe para desmontar (80), Um mural de problemas (79), Pagar a cura de uma doença (76), Bancar quem quer sair (72), Um programa espacial (70), Tornar-se dispensável (69), Ficar no poder (55), Comprar a estatal (46), Restaurar a monarquia (41), Fundar uma cidade (37), Salvar o país da crise (29), Fundar um país (21), Uma colônia em Marte (17).
- **Mortes numa jogada (a caminho da Lua ou de Marte):** 4 de 504 vidas.

## Portões do incremento 6 (quem manda na empresa e o porquê)

| Portão | Situação | Valor |
|---|---|---|
| Quem manda é decisão: ≥ 30% de quem morre com empresa de R$ 1 milhão mudou a dependência numa escolha | ❌ | 29,1% de 1953 vidas |
| As duas histórias existem: entre quem morre com empresa de R$ 15 milhões, ≥ 10% delegou (dependência ≤ 30) e ≥ 10% centralizou (≥ 60) | ✅ | 22,2% delegaram, 69,2% centralizaram (496 vidas) |
| O porquê à vista: ≥ 20% dos acontecimentos mostram a causa de um ano anterior | ✅ | 41,8% (57,2 por vida) |

- **Jogadas na empresa mais feitas pelos robôs:** Um conselho que diz não (571), Bancar quem quer sair (306), Uma equipe para desmontar (246), Um mural de problemas (231), Tornar-se dispensável (197).
- **Na morte de quem manda:** a empresa perde em média 27,1% do valor; dependência p10 / mediana / p90: 24 / 80 / 80.

## Portões do incremento 7 (as crises acabam, a vida começa sua)

| Portão | Situação | Valor |
|---|---|---|
| Toda crise acaba: 99% duram até 8 anos | ✅ | mediana 2, p99 8, maior 15 anos (14578 crises) |
| Cada vida começa diferente: ≥ 800 começos distintos por 1.000 vidas (histórias até os 6 anos, com a escolha) | ✅ | 984 |
| Decidir desde cedo: ≥ 80% das vidas têm 2 decisões ou mais antes dos 5 anos | ✅ | 100,0% |
| A infância volta: ≥ 30% das vidas têm algo dos 5 aos 12 causado pelos anos até os 4 | ✅ | 51,9% |

## Portões do incremento 8 (o país vivo)

| Portão | Situação | Valor |
|---|---|---|
| As fases têm o tamanho de um Brasil que envelhece: normal 45–72%, aquecida 15–30%, recessão 7–22%, crise 1–8% dos anos | ✅ | 51,9% / 24,9% / 18,1% / 5,1% |
| O país não pisca: até 18 viradas de fase a cada 70 anos | ✅ | 17,7 |
| Os governos se alternam: cada bloco governa de 12% a 40% dos anos, com 2 trocas ou mais por vida | ✅ | a frente popular 16,4%, o bloco liberal 13,2%, a aliança da ordem 14,2%, o centrão 14,5%, a corrente verde 12,8%, o bloco do trabalho 14,8%, a coalizão dos costumes 14,0%; 8,5 trocas por vida |
| A política muda o país: as 4 direções certas | ✅ | ✓ pobreza menor com a frente popular que com o bloco liberal (17,4% × 31,4%); ✓ violência menor com a aliança da ordem que com o bloco liberal (19,3 × 24,3); ✓ crescimento maior com o bloco liberal que com a frente popular (1,44% × 0,85%); ✓ dívida menor com a aliança da ordem que com o centrão (67% × 81% do PIB) |
| O país pesa no trabalho: com desemprego de 10,5% ou mais, a demissão é ≥ 2× mais provável do que com 6,5% ou menos | ✅ | 2,97% contra 0,74% por ano (43192 e 55997 anos de trabalho) |
| O voto aparece e conta: ≥ 1,5 voto por vida, e ≥ 25% dos votos ajudam a eleger quem ganha | ❌ | 1,15 votos por vida, 21,8% elegeram |
| Quem governa decide: no poder, a dívida sobe mais com a populista (arriscada) do que com a responsável (cautelosa), e ≥ 80% de quem governa reforma | ✅ | 2,17 × 0,74 pontos do PIB por ano (141 e 145 governos); 96,6% reformaram |
| A violência do país mata, e pouco: entre 0,5% e 6% das vidas | ✅ | 4,2% |

| Governo | Anos | Crescimento | Desemprego | Inflação | Dívida | Pobreza | Violência | Saúde | Educação | Aprovação |
|---|---|---|---|---|---|---|---|---|---|---|
| a frente popular | 126.689 | 0,9% | 8,2% | 5,1% | 79% | 17,4% | 17,2 | 58 | 56 | 53% |
| o bloco do trabalho | 113.805 | 1,2% | 8,5% | 5,1% | 79% | 21,9% | 20,8 | 47 | 50 | 54% |
| o centrão | 111.967 | 1,3% | 8,4% | 4,9% | 81% | 24,8% | 21,4 | 50 | 50 | 56% |
| a aliança da ordem | 109.838 | 0,7% | 8,5% | 5,5% | 67% | 29,3% | 19,3 | 50 | 43 | 52% |
| a coalizão dos costumes | 108.258 | 1,0% | 8,5% | 4,9% | 73% | 24,9% | 18,5 | 46 | 43 | 54% |
| o bloco liberal | 101.825 | 1,4% | 8,6% | 3,2% | 71% | 31,4% | 24,3 | 39 | 49 | 48% |
| a corrente verde | 98.809 | 0,9% | 8,1% | 4,9% | 66% | 24,7% | 21,1 | 53 | 55 | 47% |
| quem joga | 12.400 | 0,7% | 8,5% | 6,9% | 69% | 25,6% | 18,3 | 52 | 50 | 50% |
| o regime | 6.569 | 0,9% | 9,2% | 10,3% | 19% | 34,8% | 21,2 | 31 | 34 | 41% |

## Portões do incremento 9 (o grupo de empresas)

| Portão | Situação | Valor |
|---|---|---|
| O grupo existe: ≥ 10% de quem tem empresa chega a ter duas ou mais de uma vez | ✅ | 27,5% de 7128 vidas com empresa |
| Fundir e abrir o capital acontecem: ≥ 2% de quem tem empresa funde e ≥ 2% vai para a bolsa | ✅ | 4,5% fundiram, 2,4% abriram o capital |
| Centenas de subsidiárias são possíveis: um grupo de R$ 10 bilhões que compra uma concorrente por ano chega a 100 em até 10 anos | ❌ | nunca (26); nas vidas jogadas, o maior grupo teve 1430 (p99 40) |
| A mesa pesa: com várias empresas dependendo de quem tem talento, cada uma perde ≥ 0,5 ponto de tração | ✅ | 1,20 ponto em média (45187 empresas-ano) |
| Na bolsa, o valor anda com o mercado: a correlação do crescimento com o humor da bolsa é ≥ 0,2 maior que a das fechadas | ✅ | 0,46 na bolsa (2998 empresas-ano) × 0,00 fechadas (167289) |

## Portões do incremento 10 (o mundo lá fora)

| Portão | Situação | Valor |
|---|---|---|
| A crise lá fora chega aqui: ≥ 10% das viradas para recessão ou crise apontam a crise de um país de fora como causa | ✅ | 36,5% de 63033 viradas |
| O dólar anda e volta: p90 ≥ 1,3× o p10, com a mediana entre R$ 4 e R$ 6 | ✅ | p10 R$ 4,07 · mediana R$ 5,01 · p90 R$ 6,21 |
| O dólar pesa na inflação: nos anos em que ele sobe 10% ou mais, a inflação é ≥ 1 ponto maior do que nos anos em que cai 10% ou mais | ✅ | 6,3% × 3,9% |
| O dólar divide os setores: na alta do dólar, a empresa do agro cresce mais e a do comércio menos | ✅ | 0,42 no agro (3995 empresas-ano) × -0,42 no comércio (15631), por ponto de alta (fora da conta: 1 com dinheiro de fora do negócio) |
| Sanções e acordos acontecem e acabam: sanção em 5% a 40% das vidas, acordo em ≥ 30%, e ≥ 90% das sanções acabam em até 15 anos | ❌ | sanção em 41,5%, acordo em 60,4%; 94,5% das sanções acabam em até 15 anos (mediana 4, p90 11) |
| Toda sanção tem um porquê: ≥ 80% apontam a decisão que esfriou a relação (a posse de um governo, a tarifa, o ato de quem governa, uma escolha) | ✅ | 84,4% de 6978 sanções |
| Alinhar-se tem preço e abrir tem prêmio: as 2 direções certas | ✅ | ✓ a OCX sanciona mais com a aliança da ordem (amiga da rival dela) que com a frente popular (amiga dela) (2,25% × 0,12% por ano); ✓ mais acordos com a fronteira aberta (bloco liberal) que fechada (aliança da ordem) (1,55% × 0,17% por ano) |
| Quem governa decide lá fora: ≥ 50% de quem governa faz um ato, e romper traz sanção em até 5 anos em ≥ 30% dos casos, a visita de Estado em ≤ 5% | ✅ | 73,7% de 353 governos; sanção depois de romper 31,6%, depois da visita 1,2% (laboratório de 250 governos) |

| Governo | Anos | Sanções que começaram (por ano) | Acordos que começaram (por ano) |
|---|---|---|---|
| a frente popular | 126.689 | 0,17% | 2,91% |
| o bloco do trabalho | 113.805 | 0,27% | 0,82% |
| o centrão | 111.967 | 0,17% | 0,30% |
| a aliança da ordem | 109.838 | 2,29% | 0,17% |
| a coalizão dos costumes | 108.258 | 1,93% | 0,31% |
| o bloco liberal | 101.825 | 0,60% | 1,55% |
| a corrente verde | 98.809 | 0,19% | 2,52% |
| quem joga | 12.400 | 2,73% | 3,27% |
| o regime | 6.569 | 8,13% | 0,00% |

## Portões do bloco A (o país em números)

| Portão | Situação | Valor |
|---|---|---|
| Os números do país são plausíveis no fim da vida: IDH mediano entre 0,75 e 0,95, Gini mediano entre 0,42 e 0,6 e população mediana entre 150 e 230 milhões | ✅ | IDH 0,809, Gini 0,520, população 191 milhões |
| O país termina diferente de vida para vida: p90 − p10 ≥ 0,03 no IDH e no Gini | ✅ | IDH 0,773–0,854, Gini 0,473–0,564 |
| Os números viram história: cada uma das 5 histórias do país em números aparece em ≥ 2% das vidas | ❌ | pib_recorde 2,2% · desigualdade_no_jornal 2,0% · idh_muito_alto 2,6% · idh_em_queda 2,7% · pais_envelhece 4,8% |

| No fim da vida | p10 | mediana | p90 |
|---|---|---|---|
| IDH | 0,773 | 0,809 | 0,854 |
| Desigualdade (Gini) | 0,473 | 0,520 | 0,564 |
| População (milhões) | 178 | 191 | 203 |
| PIB per capita | R$ 87 mil | R$ 128 mil | R$ 186 mil |

## Life simulator

| Métrica | Valor |
|---|---|
| Saturação V5 / V20 (instâncias já vistas em vidas anteriores) | 49,6% / 83,7% |
| Saturação V5 contando as narrativas de regra (adoeceu, perdeu o emprego…) | 59,6% |
| Efeito da memória (aleatória, V5 sem → com memória) | 52,4% → 44,4% |
| Assinaturas de vida distintas por 1.000 vidas (sem a origem) | 919 (556) |
| Mobilidade: mesmo quintil da origem ao fim | 28,3% |
| Mobilidade: correlação de postos origem × fim (Spearman) | 0,33 |
| Do quintil mais pobre ao mais rico / do mais rico ao mais pobre | 13,0% / 3,6% |
| Patrimônio p90/p10 | 163,0× (p10 R$ 339 mil, p90 R$ 55 milhões) |
| Desvio-padrão da felicidade média da vida | 9,22 |
| Vidas com patrimônio negativo ao morrer | 0,9% |
| Mudanças de estado causadas pelo jogador | 43,7% |
| Toques por vida | 514,6 |
| Tempo de CPU por vida | 156,91 ms |
| Ações (fichas usadas) por vida | 156,3 |
| Mortes na família por vida | 5,1 |
| Pontos de virada que vêm do mundo (não do jogador) | 10,2% |

### Dinheiro e dinastia

| Métrica | Valor |
|---|---|
| Operações na carteira por vida (aplicar, resgatar, trocar o perfil) | 44,3 |
| Vidas que terminam com alguém para continuar a história | 84,2% (filho ou filha 33,7%, sobrinho ou sobrinha 48,8%, o par 0,7%, o amigo 1,0%) |
| Dinastias: gerações em média / chegam à 3ª / chegam à 5ª | 3,0 / 54,8% / 26,2% |
| Idade de quem herda ao começar (mediana) / herança mediana | 39 anos / R$ 6 milhões |
| Mobilidade entre gerações (Spearman, patrimônio de quem morreu × do herdeiro) | 0,86 |

### Empresa e riqueza

| Métrica | Valor |
|---|---|
| Vidas que abriram empresa (pela folha ou por um storylet) | 61,7% |
| Entre quem abriu: quebrou / vendeu | 33,9% / 25,4% |
| Quem nasce sem fortuna (classes 0 a 3, 7069 vidas): mediana / p90 / p99 / maior | R$ 3,4 milhões / R$ 34 milhões / R$ 243 milhões / R$ 3,5 bilhões |
| Quem nasce sem fortuna e passa de R$ 10 milhões / R$ 100 milhões / R$ 1 bilhão | 29,01% / 2,46% / 0,17% |

### Anos com vida

| Métrica | Valor |
|---|---|
| Anos adultos (18+) sem nenhum acontecimento, só a linha curta | 10,1% |
| Storylets apresentados por vida / ações (fichas usadas) por vida | 65,3 / 156,3 |

Laboratório de perfis: R$ 100 mil por 30 anos, rebalanceados todo ano, nos mesmos 750 sorteios do país para os três perfis:

| Perfil | p10 | Mediana | p90 |
|---|---|---|---|
| conservador | R$ 227 mil | R$ 274 mil | R$ 332 mil |
| moderado | R$ 183 mil | R$ 379 mil | R$ 696 mil |
| arrojado | R$ 128 mil | R$ 688 mil | R$ 3 milhões |

Patrimônio ao morrer por perfil de investidor (estratégia aleatória, perfil sorteado aos 18):

| Perfil | Vidas | p10 | Mediana | p90 |
|---|---|---|---|---|
| conservador | 820 | R$ 192 mil | R$ 2,1 milhões | R$ 35 milhões |
| moderado | 866 | R$ 179 mil | R$ 2,1 milhões | R$ 30 milhões |
| arrojado | 814 | R$ 178 mil | R$ 2,6 milhões | R$ 52 milhões |

Origem escolhida (6 vidas por estratégia e classe, fora das métricas acima):

| Origem | Vidas | Idade média | Patrimônio mediano ao morrer | Felicidade média |
|---|---|---|---|---|
| extrema pobreza | 24 | 70,9 | R$ 2,3 milhões | 74,1 |
| pobre | 104 | 70,3 | R$ 4,7 milhões | 75,0 |
| remediada | 24 | 71,9 | R$ 4,3 milhões | 76,9 |
| media | 64 | 72,0 | R$ 6,3 milhões | 74,4 |
| rica | 64 | 70,0 | R$ 9,8 milhões | 77,5 |
| muito rica | 144 | 71,9 | R$ 17 milhões | 76,5 |
| bilionaria | 356 | 73,0 | R$ 2,2 bilhões | 75,8 |
| trilionaria | 276 | 70,8 | R$ 497 bilhões | 76,1 |

### O mundo reage

| Métrica | Valor |
|---|---|
| Anos em cada fase do ciclo (normal / economia aquecida / recessão / crise) | 52% / 25% / 18% / 5% |
| Notícias do país por vida | 48,2 |
| Demissões por vida / vindas de uma recessão ou crise | 0,56 / 47,7% |
| Carreiras distintas (setor × jeito de trabalhar) por 1.000 vidas | 25 |
| Setor do último trabalho | serviço público 59% · saúde 17% · serviços 11% · cultura e internet 4% · transporte e entregas 2% · comércio 2% · construção 1% · agro 1% · indústria 1% · tecnologia 1% · sem setor 0% · educação 0% · finanças 0% |

| Vida | 2ª | 3ª | 4ª | 5ª | 10ª | 15ª | 20ª |
|---|---|---|---|---|---|---|---|
| Já visto antes | 22% | 33% | 41% | 50% | 70% | 79% | 84% |

Matriz de mobilidade (linhas: quintil da riqueza da família ao nascer; colunas: quintil do patrimônio ao morrer):

| Origem ↓ / Fim → | Q1 | Q2 | Q3 | Q4 | Q5 |
|---|---|---|---|---|---|
| Q1 | 30% | 20% | 20% | 18% | 13% |
| Q2 | 28% | 23% | 19% | 17% | 13% |
| Q3 | 25% | 23% | 21% | 18% | 13% |
| Q4 | 14% | 24% | 23% | 23% | 16% |
| Q5 | 4% | 11% | 18% | 24% | 44% |

Por classe de origem:

| Classe de origem | Vidas | Idade média | Patrimônio mediano | Felicidade média |
|---|---|---|---|---|
| extrema pobreza | 8% | 71,2 | R$ 3 milhões | 74,5 |
| família pobre | 24% | 70,5 | R$ 3,1 milhões | 74,9 |
| família remediada | 20% | 71,9 | R$ 3,1 milhões | 75,1 |
| classe média | 18% | 71,3 | R$ 4,1 milhões | 75,1 |
| família rica | 13% | 71,5 | R$ 6,7 milhões | 75,1 |
| família muito rica | 13% | 71,9 | R$ 20 milhões | 75,3 |
| família bilionária | 3% | 75,2 | R$ 3,1 bilhões | 77,1 |

## Repetição

- **Dentro de uma vida:** 7,7% das aparições repetem uma instância já vista na mesma vida; pior vida: 27,1%.
- **Texto repetido entre vidas:** 25,3% dos textos de uma vida (eventos, personagens e linhas, já renderizados) são idênticos a algum texto de uma vida anterior.
- **Mais repetidos na mesma vida** (repetições a cada 100 aparições): `namoro` 3,0 · `aposentadoria` 1,3 · `irmao_nasce` 0,5 · `o_sonho_que_ficou` 0,4 · `avo_mesada_escondida#avo` 0,4 · `namoro_esfriou#amor` 0,3

## Dilemas

Medidos em três bolsos de adulto: pobre (R$ 1 mil na conta e R$ 18 mil de renda por ano), típico (R$ 10 mil na conta e R$ 30 mil de renda por ano), rico (R$ 50 milhões na conta e R$ 600 mil de renda por ano). Os storylets que pedem empresa se medem com uma de R$ 1 milhão, inteira de quem joga.

- **Falsos dilemas** (uma opção é melhor ou igual em tudo, com as mesmas consequências futuras): nenhum, nos três bolsos
- **Arriscar nunca compensa** (há opção arriscada, mas a mais segura também tem o maior valor esperado, num estado típico da idade; contam só os storylets com 2 ou mais opções sem condição e alguma com risco, os que a conta olha): pobre 258 de 485 (53%) · típico 257 de 485 (53%) · rico 273 de 485 (56%). Algumas são armadilhas de propósito.
  - No típico: `esporte_depois_da_aula`, `fome_no_fim_do_mes`, `brigas_de_madrugada`, `peito_chiando`, `acidente_em_casa`, `surto_no_bairro`, `crescer_devagar`, `crianca_ansiosa`, `asma_na_educacao_fisica`, `vape_festa`, `apagao_no_morro`, `briga_na_cozinha`, `bet`, `vicio_aposta`, `casamento`, `filho`, `burnout`, `pressao_alta`, `queda`, `amor_proposta_fora`, `amor_sempre_trabalhando`, `filho_saude_fragil`, `ex_liga_de_madrugada`, `ex_nas_redes`, `ex_cobra`, `mais_um_filho`, `irmao_mais_velho_defende`, `cobranca_da_magoa`, `chefe_hora_extra`, `chefe_magoado_cobra`, `colega_rouba_ideia`, `romance_no_trabalho`, `colega_de_licenca`, `o_caso_vem_a_tona`, `devedor_some`, `cobranca_do_filho`, `planilha_das_dividas`, `casamento_dos_outros`, `o_primeiro_palco`, `o_video_que_viralizou`, `o_debate_na_tv`, `o_quarto_vazio`, `o_natal_barulhento`, `mais_um_para_a_mesa`, `o_radio_da_cozinha`, `a_convocacao`, `filho_convocado`, `racionamento`, `fabrica_de_municao`, `o_veterano`, `quartel_sem_verba`, `quem_aprendeu_ensina`, `a_volta_do_carrinho`, `o_guiche_fechado`, `a_bateria_disputada`, `a_caixa_de_formas`, `a_foto_da_fila`, `a_vaga_que_ja_foi`, `a_encomenda_grande`, `olimpiada_do_instituto`, `contaram_do_caso`, `a_divida_escondida`, `a_divida_vem_a_tona`, `a_festa_escondida`, `a_foto_da_festa`, `contaram_do_esquema`, `a_auditoria`, `o_neto_no_fim_de_semana`, `sorte_grande_estrela`, `sorte_grande_presidencia`, `a_janela_da_sala`, `a_pasta_dos_filhos`, `o_sapato_que_molha`, `a_carteira_do_fundo`, `a_prova_da_noite`, `a_fila_dos_brinquedos`, `o_convite_da_roda`, `cheiro_da_fabrica`, `domingo_de_folga`, `contrato_por_hora`, `geladeira_vazia`, `bolsa_de_estudos`, `dizimo`, `briga_dos_pais`, `aperto_do_mes`, `recaida_cigarro`, `investimento_furado`, `quarto_dividido`, `briga_por_heranca`, `trazer_para_perto`, `transferencia_da_firma`, `o_acompanhante`, `a_mao_que_formigou`, `a_resposta_atrasada`, `a_prancheta`, `o_ano_livre`, `a_fatura_lembra`, `a_piada_que_voce_entendeu`, `os_brasileiros_de_la`, `o_sapato_que_apertava`, `a_mesa_nove`, `a_parede_que_ninguem_vai_ver`, `o_sal_do_patrao`, `a_ultima_chuva`, `a_franja`, `o_gato_no_telhado`, `a_ordem_errada`, `o_processo_da_dona_lazara`, `a_dose_na_letra_do_medico`, `o_silencio_de_quinta`, `a_causa_da_empregada`, `a_testemunha_de_oito_anos`, `a_palavra_do_tratado`, `a_caixa_de_sapato`, `o_dinheiro_da_professora`, `o_senhor_da_senha`, `a_fonte_no_estacionamento`, `o_cachorro_do_morador_de_rua`, `o_resultado_que_nao_se_repete`, `a_plateia_de_onze`, `o_texto_que_sumiu`, `o_personagem_que_era_o_tio`, `a_proposta_do_outro_lado`, `o_ultimo_dia_de_oficio`, `o_diploma_de_leis_e_contas`, `o_diploma_de_engenharia`, `o_diploma_de_tecnologia`, `o_diploma_de_professor`, `a_dp`, `o_professor_que_viu`, `o_estagio`, `o_semestre_la_fora`, `a_turma_de_vinte_anos`, `a_ponte_de_macarrao`, `o_juri_de_mentira`, `a_mostra_no_corredor`, `o_trabalho_de_conclusao`, `jubilamento`, `o_mestrado`, `mudar_de_teto_de_novo`, `a_chave_do_carro`, `o_nome_que_nao_veio`, `operar_ou_nao`, `o_tombo_e_a_casa`, `voltar_ao_lugar`, `a_ultima_teimosia`, `o_conselho_da_rua`, `quem_cuida_do_par`, `a_cadeira_vazia_na_calcada`, `seca_no_sertao`, `ceu_de_fumaca`, `consorcio`, `crise_de_ansiedade`, `bater_o_pe_com_o_chefe`, `curso_nota_media`, `curso_nota_baixa`, `emprego_saude`, `emprego_tecnologia`, `emprego_engenharia`, `emprego_artes`, `negocio_no_aperto`, `proposta_na_expansao`, `bico_na_expansao`, `fila_do_emprego`, `plantao_lotado`, `black_friday`, `alavancagem`, `negocio_da_familia_quebra`, `hospital_sem_insumo`, `giz_do_proprio_bolso`, `turno_extra_na_fabrica`, `shows_cancelados`, `clinica_particular_contrata`, `ferias_coletivas`, `padrao_aperta`, `piramide_no_grupo`, `fiador`, `fazenda_a_venda`, `cidadania_do_bisavo`, `royalties_secaram`, `mensalidade_da_escola`, `construtora_quebrou`, `arrojado_na_queda`, `pai_rico_filho_nobre_neto_pobre`, `holding_da_familia`, `rumo_a_lua`, `prefeito_da_cidade_nova`, `onu_nao_reconhece`, `greve_na_ilha`, `taxar_grandes_fortunas`, `documentario`, `convite_para_ministro`, `empresa_quebrou`, `investidor_anjo`, `processo_trabalhista`, `fiscalizacao`, `depois_da_venda`, `choque_de_culturas`, `conglomerado_com_desconto`, `o_conselho_vetou`, `acampamento_na_porta`, `ferias_do_dono`, `o_primeiro_bilhao`, `dalva_disse_nao`, `quando_voce_vende`, `pelada_de_quinta`, `joelho_da_pelada`, `obra_do_predio`, `colesterol_alto`, `chefe_novo`, `compra_por_impulso`, `reforma_da_casa`, `festa_de_sao_joao`, `gravidez_surpresa`, `celular_dos_pais`, `copa_do_mundo`, `bateu_o_carro`, `aposentadoria_ativa`, `cirurgia_de_catarata`, `doar_em_vida`, `o_recall`, `a_licitacao`, `eleicao_de_fachada`, `teste_por_indicacao`, `acusado_de_nepotismo`, `plantao_que_nao_acaba`, `paciente_famoso`, `cliente_preso`, `caso_do_poderoso`, `ocorrencia_perigosa`, `deploy_de_sexta`, `pane_no_voo`, `critico_no_salao`, `noite_de_corridas`, `dono_do_clube`, `viagem_la_para_fora`, `a_opa_da_rival`, `a_opa_do_fundo`, `idh_em_queda`, `governo_que_voce_elegeu_frente_popular`, `governo_que_voce_elegeu_centrao`, `desemprego_em_alta`, `vaga_sobrando`, `assalto_no_onibus`, `grade_na_janela`, `fila_do_posto`, `protesto_na_avenida`, `blitz_toda_noite`, `enchente_na_cidade`, `operacao_policial`, `presidir_cpi`, `queda_do_cargo`, `escandalo_do_lobby`, `cade_investiga`, `o_processo_da_marca`, `tomar_o_poder`, `restaurar_a_monarquia`.
  - No pobre, a mais que no típico: `entregador_chuva`, `frete_sumiu`, `imovel_na_baixa`, `pib_recorde`; a menos: `fila_do_emprego`, `chefe_novo`, `cliente_preso`.
  - No rico, a mais que no típico: `carreira_futebol`, `mei_negocio`, `confeitaria_da_vo`, `viralizou`, `sociedade_amigo`, `crise_40`, `vereador`, `herdeiro_gastao`, `tentar_outra_cidade`, `zona_franca`, `vaga_no_agro`, `emprego_negocios`, `franquia`, `montadora_vai_fechar`, `gerente_do_banco`, `seguranca_particular`, `lista_dos_mais_ricos`, `fundacao_com_seu_nome`, `time_a_venda`, `o_ministro_na_sala`, `largar_tudo`, `lesao_grave`, `pib_recorde`, `pais_envelhece`; a menos: `negocio_no_aperto`, `alavancagem`, `giz_do_proprio_bolso`, `fazenda_a_venda`, `royalties_secaram`, `depois_da_venda`, `desemprego_em_alta`, `queda_do_cargo`.

## Storylets

- **Mortos (nunca aparecem):** nenhum
- **Raros (em menos de 0,5% das vidas):** `a_baba_foi_embora`, `intercambio`, `ainda_mora_com_pais`, `burnout`, `chefe_amigo`, `reencontro_paixao`, `pais_envelhecem`, `rebaixamento`, `fim_carreira`, `renegociar_divida`, `parcela_da_tv`, `reconciliacao`, `pais_aposentados`, `briga_de_casal`, `filho_adolescente_porta`, `filho_pede_ajuda`, `filho_distante`, `caramelo_envelhece`, `amor_sempre_trabalhando`, `filho_briga_na_escola`, `filho_hamburgueria`, `filho_missao`, `ex_liga_de_madrugada`, `ex_internado`, `segunda_chance`, `ex_cobra`, `ex_saudade_de_quem_foi`, `irmaos_brigam`, `irmao_separou`, `a_assinatura_na_receita`, `chefe_elogia`, `chefe_magoado_cobra`, `homenagem_no_trabalho`, `o_caso_vem_a_tona`, `amor_desconfia`, `cobrar_divida`, `devedor_some`, `cobranca_do_filho`, `ajudar_com_a_casa`, `festa_de_80`, `as_criancas_perguntam`, `amor_vai_embora`, `planilha_das_dividas`, `casamento_dos_outros`, `a_capa_da_revista`, `o_preco_do_imperio`, `as_bodas`, `calote_no_noticiario`, `quem_cuida_de_quem_cuida`, `a_ultima_vaga`, `rua_contra_a_taxa_da_coroa`, `a_conta_da_coroa`, `filho_convocado`, `racionamento`, `fabrica_de_municao`, `guerra_na_escola`, `o_veterano`, `desfile_de_sete_de_setembro`, `a_cobranca_da_escola`, `onde_os_minutos_se_perdiam`, `quinze_de_quinze`, `a_volta_do_carrinho`, `a_moradora_e_o_robo`, `o_diploma_de_um_lado_so`, `a_placa_ou_a_bolsa`, `a_maquina_parou`, `quem_achou_o_tesouro`, `a_primeira_frase`, `bolsa_de_iniciacao`, `greve_da_federal`, `dezessete_minutos`, `depois_da_assembleia`, `o_caderno_molhado`, `a_manchete_do_onibus`, `o_ex_quer_um_cafe`, `contaram_do_caso`, `chantagem_do_caso`, `confessar_o_caso`, `desabafar_o_caso`, `a_divida_vem_a_tona`, `contaram_da_divida`, `confessar_a_divida`, `contaram_da_festa`, `o_dia_do_sonho_imperio`, `o_dia_do_sonho_presidencia`, `a_promessa_cobrada`, `o_seu_sonho_nas_maos`, `o_primeiro_neto`, `o_neto_no_fim_de_semana`, `o_neto_pergunta_do_sonho`, `a_janela_da_sala`, `o_ponto_com_rampa`, `a_pasta_dos_filhos`, `tocar_o_negocio`, `happy_hour`, `renegociar_cartao`, `treinar_no_clube`, `apartamento_de_presente`, `dizimo`, `sair_de_casa_cedo`, `negocio_em_crise`, `cofrinho_cheio`, `aperto_do_mes`, `aluguel_caro`, `recaida_cigarro`, `reencontro_amigo_brigado`, `lembranca_primeiro_amor`, `bolsa_na_faculdade`, `briga_por_heranca`, `uma_vida_menor`, `a_casa_que_ficou`, `o_filho_traduz`, `o_amor_quer_voltar`, `o_seu_outro_passaporte`, `a_corrida_para_a_maternidade`, `o_artigo_da_orientanda`, `a_dose_na_letra_do_medico`, `o_silencio_de_quinta`, `a_causa_da_empregada`, `a_sentenca_do_vizinho`, `a_testemunha_de_oito_anos`, `a_palavra_do_tratado`, `a_trinca_da_viga`, `a_casa_do_casal_que_briga`, `o_grafico_que_o_diretor_queria`, `a_caixa_de_sapato`, `o_dinheiro_da_professora`, `o_senhor_da_senha`, `o_cachorro_do_morador_de_rua`, `o_veneno_do_vizinho`, `a_foto_retocada`, `o_frasco_sem_rotulo`, `a_fama_que_chega_antes`, `estudar_com_crianca_no_colo`, `a_ponte_de_macarrao`, `jubilamento`, `contar_do_namoro`, `proposta_sao_paulo`, `zona_franca`, `tentar_a_vida_na_europa`, `transito_de_sp`, `vaga_na_capital`, `plano_de_saude_subiu`, `cara_de_comercial`, `proposta_pelo_negocio`, `ex_aluno`, `proposta_remota`, `black_friday`, `robos_na_fabrica`, `obra_parada`, `bonus_do_banco`, `negocio_da_familia_quebra`, `vaga_na_empresa_dele`, `giz_do_proprio_bolso`, `vendas_recorde`, `segundo_carro`, `layoff_por_email`, `clientes_em_panico`, `pedreiro_vale_ouro`, `quebra_de_safra`, `ferias_coletivas`, `acoes_da_startup`, `reajuste_dos_servidores`, `padrao_aperta`, `fiador`, `royalties_secaram`, `montadora_vai_fechar`, `programa_de_moradia`, `construtora_quebrou`, `lista_dos_mais_ricos`, `time_a_venda`, `holding_da_familia`, `trazer_a_copa`, `cura_de_doenca`, `programa_espacial`, `noite_da_apuracao`, `os_dois_lados`, `a_copa_chegou`, `resultado_da_pesquisa`, `lancamento`, `fundacao_premio`, `desvio_na_fundacao`, `ex_aluna_da_fundacao`, `hospital_da_fundacao`, `floresta_invadida`, `cozinha_da_fundacao`, `cpi_da_campanha`, `elefante_branco`, `patente_da_cura`, `nova_tentativa_da_pesquisa`, `asteroide_com_seu_nome`, `desfile_das_campeas`, `receita_no_seu_pe`, `segundo_foguete`, `taxar_grandes_fortunas`, `sequestro_frustrado`, `documentario`, `rival_bilionario`, `convite_para_ministro`, `herdeiros_de_olho`, `rua_com_seu_nome`, `os_onibus_de_novo`, `a_escola_de_novo`, `as_visitas_de_novo`, `as_casas_de_novo`, `a_agua_de_novo`, `as_arvores_de_novo`, `a_lingua_de_novo`, `a_sirene_de_novo`, `rodada_grande`, `abrir_capital`, `acionistas_furiosos`, `dez_anos_de_empresa`, `capa_de_revista`, `ano_de_prejuizo`, `safra_da_fazenda`, `o_grupo_no_pib`, `choque_de_culturas`, `subsidiaria_esquecida`, `oferta_pela_subsidiaria`, `conglomerado_com_desconto`, `primeiro_balanco_na_bolsa`, `grupo_na_capa`, `fusao_de_iguais`, `o_mural_do_boton`, `presidente_pediu_as_contas`, `startup_dos_ex_funcionarios`, `carta_branca`, `quem_manda_se_voce_faltar`, `a_empresa_anda_sozinha`, `o_sindicato_dos_dez_mil`, `a_avenida_com_o_seu_nome`, `o_logo_no_aeroporto`, `o_ministro_liga`, `a_seguranca_da_lista`, `o_primeiro_bilhao`, `o_mais_rico_quer_a_sua_empresa`, `a_cidade_sem_onibus`, `a_sala_das_cartas`, `a_caixa_dos_nao`, `ninguem_diz_nao`, `dalva_disse_nao`, `quando_voce_vende`, `o_ministro_na_sala`, `quanto_e_isso`, `os_partidos_na_sua_sala`, `joelho_da_pelada`, `obra_do_predio`, `compativel_para_medula`, `reforma_sem_fim`, `filho_quer_carro`, `bodas_de_prata`, `cobrir_a_tatuagem`, `cobranca_no_telefone`, `aluguel_com_nome_sujo`, `feirao_limpa_nome`, `carona_de_madrugada`, `festa_surpresa_para`, `pai_namorando_de_novo`, `faculdade_depois_dos_60`, `segredo_de_familia`, `amigo_sumiu_e_voltou`, `filho_quer_curso_caro`, `amor_quer_mudar_de_carreira`, `ferias_com_a_familia_do_amor`, `aposentado_quer_ajudar_na_empresa`, `sucessao_na_empresa`, `netos_nas_ferias`, `conselho_quer_ceo`, `estrutura_parada`, `caixa_sobrando`, `ano_no_prejuizo`, `greve_do_piso`, `o_recall`, `imposto_do_ano`, `receita_recorde`, `a_licitacao`, `etiqueta_real`, `internato_real`, `paparazzi_real`, `casamento_real`, `assinatura_real`, `mordomias_reais`, `jubileu`, `infancia_no_palacio`, `conta_na_suica`, `protesto_na_praca`, `general_ambicioso`, `eleicao_de_fachada`, `teste_por_indicacao`, `bola_autografada`, `assumir_a_fazenda`, `picadeiro`, `circo_vai_embora`, `naturalizacao`, `anos_depois_do_poder`, `tribunal_internacional`, `conselho_dos_generais`, `acusado_de_nepotismo`, `vida_depois_da_coroa`, `o_preco_remarcado`, `a_impressora_ligada`, `cliente_duvidoso`, `cliente_preso`, `caso_do_poderoso`, `ocorrencia_perigosa`, `deploy_de_sexta`, `proposta_em_dolar`, `aluno_impossivel`, `pane_no_voo`, `proposta_da_europa`, `lesao_grave`, `hit_viral`, `turne_nacional`, `papel_da_vida`, `critico_no_salao`, `cliente_perdeu_tudo`, `obra_atrasada`, `promocao_em_outra_cidade`, `paparazzi`, `contrato_publicitario`, `cancelado`, `guerra_de_precos`, `concorrente_nova`, `concorrente_quebrou`, `a_parcela_do_banco`, `faltou_gente`, `mansao_vazia`, `shopping_lotado`, `fim_de_semana_no_sitio`, `feriado_na_praia`, `safra_ou_geada`, `ilha_particular`, `carro_de_luxo_na_rua`, `helicoptero_no_teto`, `festa_no_iate`, `jatinho_para_onde`, `joias_no_cofre`, `leilao_da_obra`, `cavalo_campeao`, `dono_do_clube`, `setor_afundou`, `exportacao_bate_recorde`, `dolar_virou_salario`, `sancao_parou_o_porto`, `saudade_de_la`, `ameaca_de_sancao`, `guerra_comercial`, `fronteira_fechada`, `importado_invadiu`, `a_opa_da_rival`, `a_opa_do_fundo`, `o_conselho_te_chama`, `governo_que_voce_elegeu_bloco_liberal`, `governo_que_voce_elegeu_corrente_verde`, `governo_que_voce_elegeu_bloco_do_trabalho`, `governo_que_voce_elegeu_coalizao_dos_costumes`, `governo_que_voce_elegeu_alianca_da_ordem`, `governo_que_voce_elegeu_centrao`, `juros_altos_na_fatura`, `escola_integral`, `divida_publica_assusta`, `protesto_na_avenida`, `oposicao_na_tv`, `ministro_pede_ajuste`, `violencia_vira_manchete`, `greve_geral`, `bonanca_no_governo`, `convite_do_partido`, `vida_depois_da_condenacao`, `crise_internacional`, `regra_sob_medida`, `escandalo_do_lobby`, `cade_investiga`, `jornal_e_o_aliado`, `familia_descobre_o_testamento`, `o_bicho_herdeiro`, `o_cartel_vazou`, `o_rival_quer_comprar`, `o_processo_da_marca`, `o_rival_na_festa`, `ficar_no_poder`, `tomar_o_poder`, `restaurar_a_monarquia`
- **Na beira (as 20 que menos aparecem, em vidas de 10000):** `receita_no_seu_pe` 1 · `o_grupo_no_pib` 1 · `conglomerado_com_desconto` 1 · `o_sindicato_dos_dez_mil` 1 · `restaurar_a_monarquia` 1 · `contaram_da_divida` 2 · `a_promessa_cobrada` 2 · `happy_hour` 2 · `asteroide_com_seu_nome` 2 · `segundo_foguete` 2 · `dalva_disse_nao` 2 · `o_seu_outro_passaporte` 3 · `jubilamento` 3 · `capa_de_revista` 3 · `primeiro_balanco_na_bolsa` 3 · `carta_branca` 3 · `o_ministro_na_sala` 3 · `naturalizacao` 3 · `patente_da_cura` 4 · `conselho_quer_ceo` 4
- **Apresentados por vida:** 65,3 · **com causa anterior (cadeia):** 100,5 · **maior distância causa→consequência:** 49,7 anos em média
- **Vidas com 3 pontos de virada no cartão:** 99,9%

<details><summary>Frequência de cada storylet (% das vidas em que aparece)</summary>

| Storylet | Tipo | Vidas |
|---|---|---|
| `primeiro_dia_escola` | evento | 99,5% |
| `namoro` | evento | 98,7% |
| `o_que_voce_quer_da_vida` | evento | 98,1% |
| `luto` | npc | 88,9% |
| `enem` | evento | 82,1% |
| `trabalho_grande` | acao | 73,4% |
| `o_sonho_que_ficou` | evento | 72,8% |
| `programa_junto` | acao | 69,8% |
| `casamento_do_irmao` | evento | 68,2% |
| `curso_online` | acao | 65,3% |
| `caprichar_no_oficio` | acao | 62,9% |
| `aposentadoria` | evento | 62,9% |
| `correr_no_quintal` | acao | 60,9% |
| `bico_adulto` | acao | 58,9% |
| `ler_gibi` | acao | 58,0% |
| `primeiro_voto` | evento | 57,3% |
| `parquinho` | acao | 57,2% |
| `almoco_domingo` | acao | 54,3% |
| `irmao_nasce` | evento | 53,0% |
| `conversar_de_verdade` | acao | 52,5% |
| `tocar_empresa` | acao | 52,2% |
| `padrinho_do_sobrinho` | evento | 51,8% |
| `o_que_voce_quer_do_amor` | evento | 50,7% |
| `mochilao` | acao | 49,2% |
| `avo_mesada_escondida` | npc | 48,9% |
| `o_que_ficou_no_armario` | evento | 46,9% |
| `dizer_umas_verdades` | acao | 46,5% |
| `pedir_emprestado` | acao | 45,2% |
| `pedir_um_pix` | acao | 44,9% |
| `ligar_amigo` | acao | 44,9% |
| `primeiro_emprego` | evento | 44,4% |
| `presente_certo` | acao | 44,1% |
| `demissao` | evento | 44,0% |
| `visitar_familia` | acao | 43,2% |
| `doente_crianca` | npc | 42,3% |
| `paquerar` | acao | 41,5% |
| `pedir_conselho` | acao | 41,1% |
| `oferecer_ajuda` | acao | 40,9% |
| `estudar_concurso` | acao | 40,6% |
| `cuidar_da_doenca` | npc | 39,8% |
| `saudade_de_voce` | npc | 39,6% |
| `namoro_esfriou` | evento | 39,5% |
| `perdeu_emprego_na_crise` | npc | 39,4% |
| `a_casa_em_silencio` | evento | 38,2% |
| `academia` | acao | 37,3% |
| `pos_graduacao` | acao | 37,1% |
| `vontade_ver_o_mar` | npc | 36,9% |
| `o_nome_dito_rindo` | evento | 36,4% |
| `estudar_escola` | acao | 36,3% |
| `ouvir_historia` | acao | 35,8% |
| `andar_ate_a_padaria` | acao | 35,6% |
| `ler_livros` | acao | 34,0% |
| `primeiro_domingo_longe` | evento | 33,8% |
| `baile_terceira_idade` | acao | 33,6% |
| `caminhada` | acao | 33,5% |
| `rabiscar_parede` | acao | 33,3% |
| `filho_adolescente` | evento | 32,9% |
| `correr` | acao | 32,4% |
| `estudar_enem` | acao | 32,2% |
| `briga_com_o_irmao` | evento | 32,2% |
| `o_ultimo_biscoito` | evento | 31,9% |
| `perguntar_porque` | acao | 31,8% |
| `videogame_do_amigo` | acao | 31,0% |
| `cupido_do_irmao` | acao | 30,9% |
| `balde_da_pracinha` | evento | 30,9% |
| `formatura` | evento | 30,4% |
| `creche_ou_vo` | evento | 30,3% |
| `esperou_por_voce` | npc | 30,3% |
| `curso_nota_alta` | evento | 30,1% |
| `estudar_tabuada` | acao | 29,8% |
| `cortar_gastos` | acao | 29,6% |
| `estudar_faculdade` | acao | 29,6% |
| `quem_ensina_iris` | evento | 29,4% |
| `reclama_que_voce_sumiu` | npc | 29,1% |
| `role` | acao | 29,0% |
| `show_no_estadio` | acao | 28,8% |
| `guardar_dinheiro` | acao | 28,7% |
| `falando_bem_de_voce` | npc | 28,6% |
| `ajudar_em_casa` | acao | 28,5% |
| `natacao_no_clube` | acao | 28,4% |
| `pre_escola` | evento | 28,2% |
| `a_assembleia_dos_velhos` | evento | 28,1% |
| `pedir_desculpas` | acao | 27,9% |
| `bullying_recreio` | evento | 27,7% |
| `a_primeira_segunda_feira` | evento | 27,6% |
| `hidro_com_a_turma` | acao | 27,5% |
| `acidente_em_casa` | evento | 27,4% |
| `bilhete_carinhoso` | npc | 27,3% |
| `cuidar_de_doente` | acao | 27,1% |
| `o_luto_que_esperou` | evento | 26,7% |
| `filho_formatura` | evento | 26,7% |
| `festa_da_cidade` | acao | 26,2% |
| `piada_no_grupo` | npc | 26,0% |
| `eleicao_geral` | evento | 25,9% |
| `a_crise_dos_cinquenta` | evento | 25,8% |
| `check_up` | acao | 25,7% |
| `eleicao_das_bandeiras` | evento | 25,6% |
| `a_cadeira_guardada` | evento | 24,6% |
| `perdeu_aniversario` | npc | 24,3% |
| `visitar_o_tumulo` | acao | 24,2% |
| `empresa_quebrou` | evento | 24,2% |
| `encontro` | acao | 24,0% |
| `historias_ou_telas` | evento | 23,8% |
| `vontade_de_um_bicho` | npc | 23,8% |
| `pelada` | acao | 23,4% |
| `vontade_viagem_com_amigo` | npc | 22,8% |
| `bico_adolescente` | acao | 22,7% |
| `festa_80` | evento | 22,6% |
| `a_campainha_quatro_vezes` | evento | 22,4% |
| `vacina_no_posto` | evento | 22,1% |
| `socorro_com_as_criancas` | acao | 22,1% |
| `amigo_em_apuros` | npc | 21,9% |
| `avo_conta_historias` | npc | 21,2% |
| `o_nome_no_papel` | evento | 21,2% |
| `cachorro_caramelo` | evento | 21,1% |
| `cursinho_pago` | acao | 21,1% |
| `visitar_de_longe` | acao | 20,9% |
| `rebalancear` | acao | 20,9% |
| `previdencia` | acao | 20,8% |
| `vontade_voltar_a_terra` | npc | 20,4% |
| `ensinar_o_bolo` | acao | 20,4% |
| `cozinhar_com_a_avo` | acao | 20,4% |
| `tentar_um_filho` | acao | 20,1% |
| `formatura_de_medicina` | evento | 19,8% |
| `primeiro_celular` | evento | 19,8% |
| `futebol_de_varzea` | acao | 19,7% |
| `emprego_saude` | evento | 19,6% |
| `curso_nota_media` | evento | 19,5% |
| `festa_junina` | evento | 19,4% |
| `festa_tema` | evento | 19,2% |
| `amor_quer_casar` | npc | 19,0% |
| `biblioteca_fechada` | evento | 18,9% |
| `a_giria_de_volta` | evento | 18,6% |
| `esporte_depois_da_aula` | evento | 18,5% |
| `tempo_com_amor` | acao | 18,4% |
| `hora_extra` | acao | 18,2% |
| `a_festa_escondida` | evento | 18,0% |
| `primeiro_investimento` | evento | 17,8% |
| `vender_doce` | acao | 17,8% |
| `primeiro_beijo` | evento | 17,7% |
| `o_trabalho_de_conclusao` | evento | 17,6% |
| `primeira_palavra` | evento | 17,6% |
| `o_estagio` | evento | 17,5% |
| `o_bebe_chegou` | evento | 17,2% |
| `a_pergunta_da_crianca` | evento | 17,2% |
| `casamento` | npc | 16,9% |
| `pai_ausente_volta` | npc | 16,7% |
| `a_marquinha_no_braco` | evento | 16,3% |
| `a_caixa_da_infancia` | evento | 16,2% |
| `viagem_la_para_fora` | evento | 16,0% |
| `voltar_a_estudar` | acao | 16,0% |
| `copa_na_infancia` | evento | 15,9% |
| `viajar_com_o_amigo` | acao | 15,4% |
| `feira_ciencias` | evento | 15,4% |
| `mesada` | evento | 15,4% |
| `chimarrao` | acao | 15,4% |
| `banda_garagem` | evento | 15,3% |
| `a_vacina_no_posto` | evento | 15,2% |
| `sao_joao` | acao | 15,1% |
| `entregas` | acao | 14,9% |
| `ingles_crianca` | acao | 14,9% |
| `e_agora` | evento | 14,8% |
| `catapora` | evento | 14,8% |
| `a_caixa_de_formas` | evento | 14,7% |
| `o_ano_livre` | evento | 14,5% |
| `visita_na_sua_cidade` | evento | 14,4% |
| `pisa_em_ovos` | npc | 14,3% |
| `o_nome_da_nascente` | evento | 14,2% |
| `filho` | npc | 14,2% |
| `a_fatura_lembra` | evento | 14,1% |
| `o_reencontro_da_turma` | evento | 13,9% |
| `o_esquema_do_colega` | evento | 13,8% |
| `na_cara_ou_nao_e` | evento | 13,8% |
| `a_padaria_apagada` | evento | 13,6% |
| `mudar_de_teto_de_novo` | evento | 13,6% |
| `quem_lembra_de_voce` | evento | 13,5% |
| `o_sapato_que_molha` | evento | 13,3% |
| `fome_no_fim_do_mes` | evento | 13,2% |
| `uma_terca_sem_nada` | evento | 12,6% |
| `dois_cartazes` | evento | 12,5% |
| `praia` | acao | 12,5% |
| `a_foto_da_fila` | evento | 12,5% |
| `o_bolo_na_calcada` | evento | 12,4% |
| `orgulho_da_formatura` | npc | 12,4% |
| `os_dentes_de_noite` | evento | 12,0% |
| `sessenta_pares` | evento | 11,9% |
| `o_primeiro_palco` | evento | 11,8% |
| `balcao_negocio` | acao | 11,8% |
| `tempo_com_filho` | acao | 11,8% |
| `viagem_realizada` | evento | 11,8% |
| `leu_antes_dos_colegas` | evento | 11,7% |
| `voce_nao_lembra_de_mim` | evento | 11,7% |
| `o_radio_da_cozinha` | evento | 11,7% |
| `o_aprendiz` | evento | 11,7% |
| `a_resposta_atrasada` | evento | 11,6% |
| `o_jantar_sem_celular` | evento | 11,5% |
| `a_vaga_que_volta` | evento | 11,4% |
| `a_sexta_de_lucia` | evento | 11,4% |
| `a_prancheta` | evento | 11,3% |
| `investir_tesouro` | acao | 11,2% |
| `vape_festa` | evento | 11,2% |
| `pede_ajuda` | npc | 11,2% |
| `a_roda_dos_tombos` | evento | 11,1% |
| `as_tres_noites_do_irmao` | evento | 11,1% |
| `alguem_no_baile` | evento | 11,1% |
| `levar_ao_mar` | acao | 11,0% |
| `transferencia_da_firma` | evento | 11,0% |
| `cofrinho` | acao | 11,0% |
| `brigas_de_madrugada` | evento | 10,8% |
| `esporte_escola` | acao | 10,8% |
| `a_casa_ficou_grande` | evento | 10,7% |
| `surpresa_do_amor` | npc | 10,7% |
| `filho_desenho` | npc | 10,7% |
| `a_diferenca` | evento | 10,5% |
| `aula_de_musica` | evento | 10,5% |
| `corte_de_salario` | evento | 10,3% |
| `mais_um_filho` | npc | 10,3% |
| `colesterol_alto` | evento | 10,3% |
| `o_caderno_de_fiado` | evento | 10,1% |
| `brincar_com_irmao_avo` | acao | 10,1% |
| `o_segredo_da_pelucia` | evento | 10,1% |
| `viagem_dos_sonhos` | evento | 9,7% |
| `amigo_devolve` | npc | 9,6% |
| `a_fita_na_porta` | evento | 9,5% |
| `o_semestre_la_fora` | evento | 9,4% |
| `carro` | evento | 9,4% |
| `aniversario_da_infancia` | evento | 9,3% |
| `a_cadeira_da_quinta` | evento | 9,3% |
| `comer_tudo` | acao | 9,3% |
| `data_da_partida` | evento | 9,3% |
| `boi_bumba` | acao | 9,2% |
| `ceu_de_fumaca` | evento | 9,2% |
| `a_proposta_do_gestor` | npc | 9,1% |
| `colo_da_avo` | acao | 9,0% |
| `amigo_pede_dinheiro` | evento | 9,0% |
| `o_chao_firme` | evento | 9,0% |
| `feira_de_ciencias` | evento | 8,9% |
| `brincar_na_rua` | acao | 8,9% |
| `brincar_com_o_pai` | acao | 8,9% |
| `a_vaga_que_ja_foi` | evento | 8,8% |
| `ele_veio_direto_em_voce` | evento | 8,8% |
| `a_gaveta_dos_quase` | evento | 8,8% |
| `recomecar_amor` | acao | 8,8% |
| `o_preco_de_falar` | evento | 8,8% |
| `quarto_dividido` | evento | 8,7% |
| `como_eu_quero_o_fim` | evento | 8,7% |
| `vontade_ver_o_neto` | npc | 8,7% |
| `o_primeiro_inverno` | evento | 8,7% |
| `o_carimbo_na_gaveta` | evento | 8,6% |
| `a_foto_da_festa` | evento | 8,6% |
| `doar_sangue` | evento | 8,6% |
| `peito_chiando` | evento | 8,5% |
| `o_que_voce_faria` | evento | 8,5% |
| `o_livro_de_chamada` | evento | 8,5% |
| `pressao_carreira` | npc | 8,5% |
| `bet` | evento | 8,5% |
| `cheiro_da_fabrica` | evento | 8,4% |
| `a_tarde_que_sobrou` | evento | 8,4% |
| `separacao_dos_pais` | evento | 8,3% |
| `a_torneira_da_ultima_casa` | evento | 8,3% |
| `largar_tudo` | evento | 8,3% |
| `a_receita_de_sete_linhas` | evento | 8,3% |
| `a_ultima_teimosia` | evento | 8,3% |
| `golpe_pix` | evento | 8,3% |
| `faculdade_a_noite` | acao | 8,2% |
| `brincar_amigos` | acao | 8,2% |
| `quadra_iluminada` | evento | 8,1% |
| `qual_e_o_seu_passatempo` | evento | 8,0% |
| `peneira` | evento | 8,0% |
| `o_onibus_das_dez` | evento | 8,0% |
| `investimento_furado` | evento | 8,0% |
| `criptomoeda` | evento | 7,9% |
| `casa_cheia` | evento | 7,9% |
| `o_ultimo_da_turma` | evento | 7,9% |
| `a_chave_de_boca` | evento | 7,8% |
| `ciumes_do_irmao` | evento | 7,8% |
| `repartir_em_vida` | evento | 7,8% |
| `casa_dos_pais` | evento | 7,8% |
| `oportunidade_de_negocio` | evento | 7,8% |
| `passear_de_carrinho` | acao | 7,8% |
| `o_mais_rico_na_tv` | evento | 7,8% |
| `o_nome_que_nao_veio` | evento | 7,7% |
| `o_tombo_e_a_casa` | evento | 7,7% |
| `subir_de_padrao` | evento | 7,6% |
| `cachoeira` | acao | 7,6% |
| `copa_do_mundo` | evento | 7,5% |
| `conteudo_extra` | acao | 7,5% |
| `a_maior_empresa_na_cidade` | evento | 7,5% |
| `a_proposta_do_outro_lado` | evento | 7,4% |
| `a_carteira_do_fundo` | evento | 7,4% |
| `o_conselho_da_rua` | evento | 7,4% |
| `salario_em_dolar` | evento | 7,4% |
| `o_convite_da_roda` | evento | 7,4% |
| `ciume_do_bebe_novo` | evento | 7,3% |
| `fugir_inflacao` | acao | 7,3% |
| `amor_piada_interna` | npc | 7,3% |
| `voce_mudou` | npc | 7,2% |
| `soltar_pipa` | acao | 7,2% |
| `pular_corda` | acao | 7,2% |
| `casamento_na_igreja` | npc | 7,1% |
| `proposta_na_expansao` | evento | 7,1% |
| `nao_acredita_mais` | npc | 7,0% |
| `o_que_eu_ainda_nao_fiz` | evento | 7,0% |
| `pelada_de_quinta` | evento | 7,0% |
| `figurinha_repetida` | acao | 7,0% |
| `mudanca_de_escola` | evento | 7,0% |
| `irmao_mais_velho_defende` | evento | 7,0% |
| `crise_la_fora` | evento | 7,0% |
| `o_barco_de_papel` | evento | 6,9% |
| `voltar_ao_lugar` | evento | 6,9% |
| `reforma_da_casa` | evento | 6,9% |
| `primeiro_cupom` | evento | 6,8% |
| `a_mao_que_formigou` | evento | 6,8% |
| `o_credito_sumiu` | evento | 6,8% |
| `negocio_no_aperto` | evento | 6,8% |
| `dente_de_leite` | evento | 6,7% |
| `filho_imitacao` | npc | 6,7% |
| `irmao_mora_longe` | evento | 6,6% |
| `a_volta_de_fora` | evento | 6,6% |
| `tem_medico_a_bordo` | evento | 6,6% |
| `tocar_no_bar` | acao | 6,5% |
| `tatuagem` | evento | 6,5% |
| `ouvido_para_musica` | evento | 6,4% |
| `o_convite_de_la` | evento | 6,4% |
| `pedido_de_casamento` | acao | 6,3% |
| `a_vizinha_do_curativo` | evento | 6,3% |
| `rio_do_bairro` | evento | 6,3% |
| `bolao_do_trabalho` | evento | 6,3% |
| `a_correia` | evento | 6,2% |
| `rua_em_obra` | evento | 6,1% |
| `a_noticia_no_corredor` | evento | 6,1% |
| `o_ultimo_dia_de_oficio` | evento | 6,1% |
| `levar_a_terra_natal` | acao | 6,0% |
| `hobby_horta` | evento | 6,0% |
| `vizinho_barulhento` | evento | 6,0% |
| `formatura_tardia` | evento | 6,0% |
| `bolsa_de_estudos` | evento | 5,9% |
| `o_cheiro_de_antigamente` | evento | 5,9% |
| `a_janela_das_onze` | evento | 5,9% |
| `pensar_em_adotar` | evento | 5,9% |
| `vaquinha_do_vizinho` | evento | 5,9% |
| `paquerar_timido` | acao | 5,9% |
| `o_primeiro_comicio` | evento | 5,9% |
| `so_aparece_por_dinheiro` | npc | 5,8% |
| `domingo_de_folga` | evento | 5,8% |
| `amor_igreja` | npc | 5,8% |
| `o_contrato_que_pode_tudo` | evento | 5,8% |
| `apagao_no_morro` | evento | 5,7% |
| `confessar_o_esquema` | acao | 5,7% |
| `assalto_na_rua` | evento | 5,7% |
| `a_caixa_na_prateleira` | evento | 5,7% |
| `o_mapa_na_parede` | evento | 5,7% |
| `o_quarto_vazio` | evento | 5,7% |
| `socio_da_patente` | evento | 5,7% |
| `amor_gastador` | npc | 5,6% |
| `ceia_de_natal` | evento | 5,6% |
| `desempregado` | evento | 5,6% |
| `reencontro_da_turma` | evento | 5,6% |
| `fazenda_a_venda` | evento | 5,5% |
| `o_seu_sotaque` | evento | 5,5% |
| `franquia` | evento | 5,5% |
| `mudar_para_a_praia` | evento | 5,5% |
| `a_primeira_escuta` | evento | 5,5% |
| `o_diploma_de_saude` | evento | 5,4% |
| `mae_quer_morar_junto` | npc | 5,4% |
| `nome_sujo` | evento | 5,4% |
| `curso_nota_baixa` | evento | 5,4% |
| `fila_de_pedidos` | evento | 5,4% |
| `escrever_memorias` | evento | 5,4% |
| `casa_propria` | evento | 5,3% |
| `escola_publica_boa` | evento | 5,3% |
| `cirurgia_de_catarata` | evento | 5,3% |
| `operar_ou_nao` | evento | 5,3% |
| `golpe_do_falso_neto` | evento | 5,3% |
| `hidroginastica` | evento | 5,3% |
| `vender_doce_nato` | acao | 5,3% |
| `amor_proposta_fora` | npc | 5,2% |
| `o_quarto_andar_sem_elevador` | evento | 5,2% |
| `o_quarto_azul` | evento | 5,2% |
| `o_professor_que_viu` | evento | 5,2% |
| `seca_no_sertao` | evento | 5,2% |
| `heranca_do_tio` | evento | 5,1% |
| `plano_de_negocios` | evento | 5,1% |
| `o_sapato_de_volta` | evento | 5,1% |
| `sovina_ou_sabio` | evento | 5,1% |
| `juros_compostos` | evento | 5,1% |
| `cheia_do_rio` | evento | 5,1% |
| `olimpiada_matematica` | evento | 5,0% |
| `entregador_chuva` | evento | 5,0% |
| `satelite_na_tv` | evento | 5,0% |
| `bateu_o_carro` | evento | 5,0% |
| `greve_dos_professores` | evento | 5,0% |
| `sair_de_casa` | evento | 5,0% |
| `queda` | evento | 4,9% |
| `carteira_da_diarista` | evento | 4,9% |
| `parar_de_fumar` | acao | 4,8% |
| `briga_dos_pais` | evento | 4,8% |
| `o_telefone_de_madrugada` | npc | 4,8% |
| `a_ladeira_das_dez` | evento | 4,8% |
| `pais_envelhece` | evento | 4,8% |
| `moeda_digital` | evento | 4,8% |
| `testamento` | evento | 4,7% |
| `o_aniversario_no_mudo` | evento | 4,7% |
| `visitar_o_brasil` | acao | 4,7% |
| `alavancagem` | evento | 4,7% |
| `bloco_de_carnaval` | evento | 4,7% |
| `baile_da_terceira_idade` | evento | 4,7% |
| `imposto_alto_no_contracheque` | evento | 4,7% |
| `reuniao_de_condominio` | evento | 4,6% |
| `briga_em_casa` | npc | 4,5% |
| `o_juramento` | evento | 4,5% |
| `merenda` | evento | 4,5% |
| `geladeira_vazia` | evento | 4,5% |
| `filho_parou_de_contar` | npc | 4,5% |
| `a_ligacao_de_quarenta_minutos` | evento | 4,5% |
| `testar_o_que_se_perde` | jogada | 4,4% |
| `rua_tranquila` | evento | 4,4% |
| `festa_de_sao_joao` | evento | 4,4% |
| `inventar_um_desafio` | jogada | 4,3% |
| `a_divida_escondida` | evento | 4,3% |
| `onze_passos_secos` | evento | 4,3% |
| `a_caixa_do_sapato` | evento | 4,3% |
| `alugueis_dos_fundos` | evento | 4,3% |
| `testar_onde_se_mora` | jogada | 4,3% |
| `imovel_valorizou` | evento | 4,3% |
| `vo_receita` | evento | 4,3% |
| `a_foto_sem_voce` | evento | 4,3% |
| `reencontro_amigo` | evento | 4,3% |
| `testar_uma_ideia` | jogada | 4,3% |
| `pede_um_favor_a_voce` | npc | 4,2% |
| `dolar_barato` | evento | 4,2% |
| `voltar_estudar` | evento | 4,2% |
| `trabalho_do_pai` | acao | 4,2% |
| `volta_terra` | evento | 4,1% |
| `pais_na_crise` | npc | 4,1% |
| `o_primeiro_da_familia` | evento | 4,1% |
| `o_acompanhante` | evento | 4,1% |
| `os_papeis` | evento | 4,1% |
| `maratona` | evento | 4,1% |
| `mais_um_para_a_mesa` | evento | 4,1% |
| `a_primeira_turma` | evento | 4,0% |
| `assalto_no_onibus` | evento | 4,0% |
| `chefe_hora_extra` | npc | 4,0% |
| `cripto_fomo` | evento | 4,0% |
| `asma_na_educacao_fisica` | evento | 4,0% |
| `a_piada_que_voce_entendeu` | evento | 3,9% |
| `o_cafe_da_praca` | npc | 3,9% |
| `convite_para_palestrar` | evento | 3,9% |
| `amigo_pede_de_novo` | npc | 3,9% |
| `multa_e_batida` | evento | 3,9% |
| `gerente_do_banco` | evento | 3,8% |
| `concorrente_gigante` | evento | 3,8% |
| `quem_cuida_do_par` | evento | 3,8% |
| `vo_partiu` | npc | 3,8% |
| `a_medida_da_lingua` | evento | 3,8% |
| `promocao` | evento | 3,7% |
| `as_ferias_no_brasil` | evento | 3,7% |
| `o_piano_da_casa` | evento | 3,7% |
| `briga_na_cozinha` | evento | 3,7% |
| `enchente_na_rua` | evento | 3,7% |
| `convite_do_luxo` | evento | 3,6% |
| `o_video_que_viralizou` | evento | 3,6% |
| `o_lote_borrado` | evento | 3,6% |
| `prova_concurso` | evento | 3,6% |
| `companhia_para_a_praca` | evento | 3,5% |
| `remorso_aperta` | evento | 3,5% |
| `excursao_ao_mar` | acao | 3,5% |
| `o_aprendiz_voltou` | evento | 3,5% |
| `a_medida_dos_onibus` | evento | 3,5% |
| `amor_planilha` | npc | 3,5% |
| `a_fila_dos_brinquedos` | evento | 3,5% |
| `a_cadeira_com_o_seu_nome` | evento | 3,5% |
| `casa_na_praia` | evento | 3,4% |
| `o_produto_envelheceu` | evento | 3,4% |
| `jantar_esfriou` | npc | 3,4% |
| `o_vizinho_que_so_acenava` | evento | 3,4% |
| `concurso_lotado` | evento | 3,4% |
| `a_folha_rosa` | evento | 3,4% |
| `uma_assinatura_curta` | evento | 3,4% |
| `ponto_comercial` | evento | 3,4% |
| `o_chiado_no_telescopio` | evento | 3,4% |
| `emprestimo_ao_irmao` | evento | 3,4% |
| `o_numero_que_faltou` | evento | 3,3% |
| `a_receita_do_ajudante` | evento | 3,3% |
| `filho_saude_fragil` | npc | 3,3% |
| `amor_saude_fragil` | npc | 3,3% |
| `juros_baixos_euforia` | evento | 3,3% |
| `a_medida_das_casas` | evento | 3,3% |
| `chefe_injusto` | evento | 3,2% |
| `o_padrinho_politico` | evento | 3,2% |
| `tentacao_no_trabalho` | evento | 3,2% |
| `luto_do_bicho` | npc | 3,2% |
| `conselho_que_diz_nao` | jogada | 3,2% |
| `quem_ficou_ate_mais_tarde` | evento | 3,2% |
| `produto_viralizou` | evento | 3,2% |
| `apartamento_na_planta` | evento | 3,1% |
| `retirada_demais` | evento | 3,1% |
| `o_convite_do_clube` | evento | 3,1% |
| `chefe_novo` | evento | 3,1% |
| `a_sola_que_abriu` | evento | 3,1% |
| `inquilino_dos_sonhos` | evento | 3,1% |
| `greve_dos_onibus` | evento | 3,1% |
| `a_volta_para_casa` | evento | 3,1% |
| `o_debate_na_tv` | evento | 3,1% |
| `bolsa_subiu_sem_voce` | evento | 3,1% |
| `vaga_sobrando` | evento | 3,1% |
| `olimpiada` | acao | 3,1% |
| `pobreza_na_porta` | evento | 3,0% |
| `inquilino_sumiu` | evento | 3,0% |
| `propina_da_empreiteira` | evento | 3,0% |
| `ajudar_na_roca` | acao | 3,0% |
| `cobra_voce` | npc | 3,0% |
| `colega_de_licenca` | evento | 3,0% |
| `pescaria_no_rio` | evento | 3,0% |
| `nem_daqui_nem_de_la` | evento | 3,0% |
| `a_vaga_na_sua_area` | evento | 2,9% |
| `os_brasileiros_de_la` | evento | 2,9% |
| `juros_altos_rendendo` | evento | 2,9% |
| `o_natal_barulhento` | evento | 2,9% |
| `a_historia_no_almoco` | evento | 2,9% |
| `sorte_grande_imperio` | evento | 2,9% |
| `aposentadoria_nao_da` | npc | 2,9% |
| `o_caderno_lido` | evento | 2,9% |
| `mensalidade_da_escola` | npc | 2,9% |
| `a_ligacao_de_domingo` | npc | 2,9% |
| `compra_por_impulso` | evento | 2,9% |
| `investimento_rotina` | evento | 2,9% |
| `o_guarana_a_preco_de_joia` | evento | 2,9% |
| `a_primeira_autopsia` | evento | 2,9% |
| `estatua` | jogada | 2,9% |
| `a_caixa_que_nunca_abre` | evento | 2,9% |
| `as_duas_conducoes` | evento | 2,9% |
| `o_contrato_de_la` | evento | 2,8% |
| `o_penalti_que_nao_foi` | evento | 2,8% |
| `crescer_devagar` | evento | 2,8% |
| `vender_picole` | acao | 2,8% |
| `a_engenheira_saiu` | evento | 2,8% |
| `ninguem_conhece` | evento | 2,8% |
| `bolsa_la_fora` | evento | 2,8% |
| `netos` | evento | 2,8% |
| `a_dor_em_outra_lingua` | evento | 2,8% |
| `a_chefe_do_estagio_ligou` | evento | 2,8% |
| `cartao_credito` | evento | 2,7% |
| `o_arquivo_da_chuva` | evento | 2,7% |
| `a_primeira_cadeira_vazia` | evento | 2,7% |
| `investidor_anjo` | evento | 2,7% |
| `titulo_eleitor` | evento | 2,7% |
| `geada_no_sul` | evento | 2,7% |
| `idh_em_queda` | evento | 2,7% |
| `festa_do_seculo` | jogada | 2,7% |
| `grupo_de_jovens` | evento | 2,7% |
| `atendimento_robo` | evento | 2,7% |
| `cobranca_de_notas` | npc | 2,7% |
| `sem_lista_de_presenca` | evento | 2,7% |
| `pedem_sua_opiniao` | evento | 2,7% |
| `o_partido_bate_na_porta` | evento | 2,7% |
| `viaduto_pela_metade` | evento | 2,6% |
| `retiro_da_igreja` | evento | 2,6% |
| `a_dp` | evento | 2,6% |
| `a_aposta_escondida` | evento | 2,6% |
| `telefone_de_longe` | evento | 2,6% |
| `ensinar_o_que_sabe` | acao | 2,6% |
| `a_vigesima_quinta_hora` | evento | 2,6% |
| `um_bicho_para_o_filho` | acao | 2,6% |
| `o_mestrado` | evento | 2,6% |
| `festa_sem_pais` | evento | 2,6% |
| `quatro_consertos` | evento | 2,6% |
| `balcao_da_familia` | evento | 2,6% |
| `a_plateia_de_onze` | evento | 2,6% |
| `idh_muito_alto` | evento | 2,6% |
| `operacao_policial` | evento | 2,6% |
| `dezoito_assinaturas` | evento | 2,6% |
| `o_dia_do_sonho_estrela` | evento | 2,5% |
| `festa_vazou` | evento | 2,5% |
| `a_ceia_as_seis` | evento | 2,5% |
| `colega_rouba_ideia` | npc | 2,5% |
| `e_agora_com_tudo` | evento | 2,5% |
| `consorcio` | evento | 2,5% |
| `contas_do_milhao` | evento | 2,5% |
| `festival_do_boi` | evento | 2,5% |
| `contrato_por_hora` | evento | 2,5% |
| `escolheu_bem` | npc | 2,4% |
| `separacao` | evento | 2,4% |
| `livro_viralizou` | evento | 2,4% |
| `escola_de_samba` | jogada | 2,4% |
| `a_oficina_prometida` | evento | 2,4% |
| `a_republica` | evento | 2,4% |
| `romance_no_trabalho` | evento | 2,4% |
| `o_casaco_no_armario` | evento | 2,4% |
| `o_grupo_do_trabalho` | evento | 2,4% |
| `cidadania_italiana` | evento | 2,4% |
| `irmao_doente` | evento | 2,3% |
| `terapia` | acao | 2,3% |
| `sorte_grande_presidencia` | evento | 2,3% |
| `o_texto_que_sumiu` | evento | 2,3% |
| `amor_viaja_demais` | npc | 2,3% |
| `o_dia_do_sonho_amor_da_vida` | evento | 2,3% |
| `primeiro_container` | evento | 2,3% |
| `desemprego_em_alta` | evento | 2,3% |
| `filho_na_escola_nova` | evento | 2,3% |
| `mestrado_fora` | evento | 2,3% |
| `pousada_na_praia` | evento | 2,3% |
| `mei_negocio` | evento | 2,2% |
| `festa_de_15` | evento | 2,2% |
| `padrao_de_vida` | evento | 2,2% |
| `pib_recorde` | evento | 2,2% |
| `a_visita_de_caio` | evento | 2,2% |
| `a_aposta_da_fortuna` | evento | 2,2% |
| `imposto_baixo_sobrou` | evento | 2,2% |
| `blitz_toda_noite` | evento | 2,2% |
| `surto_no_bairro` | evento | 2,2% |
| `apartamento_decorado` | evento | 2,2% |
| `a_primeira_semana` | evento | 2,2% |
| `pescaria_no_pantanal` | evento | 2,2% |
| `votacao_polemica` | evento | 2,2% |
| `crise_40` | evento | 2,2% |
| `ressaca_do_mar` | evento | 2,2% |
| `balcao_de_crianca` | evento | 2,1% |
| `pressao_alta` | evento | 2,1% |
| `plantao_lotado` | evento | 2,1% |
| `tudo_pela_sua_mesa` | evento | 2,1% |
| `sabado_com_os_sobrinhos` | evento | 2,1% |
| `olimpiada_do_instituto` | evento | 2,1% |
| `o_diploma_de_artes` | evento | 2,1% |
| `missa_em_familia` | acao | 2,1% |
| `amigo_ficou_rico` | npc | 2,1% |
| `o_degrau_do_onibus` | evento | 2,1% |
| `o_celular_na_gaveta` | evento | 2,0% |
| `a_banca_de_bolos` | npc | 2,0% |
| `o_ano_a_mais` | evento | 2,0% |
| `o_dono_quebrado_pede_emprego` | npc | 2,0% |
| `crianca_ansiosa` | evento | 2,0% |
| `noite_de_stand_up` | evento | 2,0% |
| `desigualdade_no_jornal` | evento | 2,0% |
| `o_trabalho_em_dupla` | evento | 1,9% |
| `grade_na_janela` | evento | 1,9% |
| `dolar_disparou` | evento | 1,9% |
| `a_encomenda_grande` | evento | 1,9% |
| `juros_altos` | evento | 1,9% |
| `bancar_quem_sai` | jogada | 1,9% |
| `contaram_do_esquema` | evento | 1,9% |
| `voce_e_de_onde` | evento | 1,9% |
| `a_prova_da_noite` | evento | 1,9% |
| `herdeiro_gastao` | evento | 1,9% |
| `o_diploma_de_professor` | evento | 1,9% |
| `filho_cuida` | npc | 1,9% |
| `o_restaurante_do_primeiro_encontro` | evento | 1,9% |
| `pais_separados_natal` | evento | 1,9% |
| `a_vaga_no_banco` | evento | 1,9% |
| `vontade_casa_propria` | npc | 1,8% |
| `o_diploma_de_leis_e_contas` | evento | 1,8% |
| `fiscalizacao` | evento | 1,8% |
| `adocao_chegou` | evento | 1,8% |
| `cobranca_do_casamento` | npc | 1,8% |
| `a_visita_de_quinze_dias` | npc | 1,8% |
| `fundo_da_familia` | npc | 1,8% |
| `o_rival_levou_seu_gerente` | npc | 1,8% |
| `a_medida_da_sirene` | evento | 1,8% |
| `casamento_de_fortuna` | npc | 1,8% |
| `conselho_de_fachada` | evento | 1,8% |
| `birra_no_mercado` | evento | 1,8% |
| `a_cerca_da_mata` | evento | 1,8% |
| `chantagem_do_esquema` | npc | 1,8% |
| `o_diploma_de_tecnologia` | evento | 1,8% |
| `crise_no_setor` | evento | 1,8% |
| `filho_quer_capital` | npc | 1,8% |
| `estatua_pichada` | evento | 1,8% |
| `festa_surpresa` | evento | 1,8% |
| `a_roupa_sem_a_foto` | evento | 1,7% |
| `a_cadeira_vazia_na_calcada` | evento | 1,7% |
| `edital_de_cultura` | evento | 1,7% |
| `o_personagem_que_era_o_tio` | evento | 1,7% |
| `convite_igreja` | npc | 1,7% |
| `o_dia_do_sonho_familia_grande` | evento | 1,7% |
| `imovel_na_baixa` | evento | 1,7% |
| `cripto_de_novo` | acao | 1,6% |
| `chaves_do_apartamento` | evento | 1,6% |
| `aposentadoria_ativa` | evento | 1,6% |
| `trazer_para_perto` | evento | 1,6% |
| `sorte_grande_estrela` | evento | 1,6% |
| `hospital_sem_insumo` | evento | 1,6% |
| `a_remessa` | npc | 1,6% |
| `bolsa_derreteu` | evento | 1,6% |
| `socio_sumiu` | evento | 1,6% |
| `a_volta_ao_mundo` | evento | 1,6% |
| `emprego_artes` | evento | 1,5% |
| `a_medida_da_agua` | evento | 1,5% |
| `a_ordem_errada` | evento | 1,5% |
| `clientes_sumiram` | evento | 1,5% |
| `o_dado_que_sobrou` | evento | 1,5% |
| `a_neblina_e_o_aniversario` | evento | 1,5% |
| `o_curso_errado` | evento | 1,5% |
| `seguranca_particular` | evento | 1,5% |
| `noite_de_corridas` | evento | 1,5% |
| `a_carta_do_hemocentro` | evento | 1,5% |
| `o_sorriso_do_casamento` | evento | 1,5% |
| `academia_de_janeiro` | evento | 1,5% |
| `clinica_particular_contrata` | evento | 1,4% |
| `a_medida_da_escola` | evento | 1,4% |
| `a_turne_ou_a_casa` | evento | 1,4% |
| `la_fora_comprando` | evento | 1,4% |
| `obra_grande_no_norte` | evento | 1,4% |
| `passear_pet` | acao | 1,4% |
| `tarifa_do_app` | evento | 1,4% |
| `cobranca_da_magoa` | npc | 1,4% |
| `o_lugar_que_voce_viu` | evento | 1,4% |
| `inflacao_no_mercado` | evento | 1,3% |
| `colega_happy_hour` | npc | 1,3% |
| `filho_nao_veio` | npc | 1,3% |
| `fa_obcecado` | evento | 1,3% |
| `amigo_muda_de_cidade` | npc | 1,3% |
| `o_irmao_viu` | npc | 1,3% |
| `cidadania_do_bisavo` | evento | 1,3% |
| `o_cracha_guardado` | evento | 1,3% |
| `sucessao_coroa` | evento | 1,3% |
| `cuidar_netos` | acao | 1,3% |
| `blindar_contas` | acao | 1,3% |
| `envelhecer_em_que_lingua` | evento | 1,3% |
| `o_nome_no_relatorio` | evento | 1,3% |
| `o_que_voce_colou` | evento | 1,3% |
| `a_crise_do_setimo_ano` | evento | 1,2% |
| `rompimento` | npc | 1,2% |
| `estagio_do_pai` | evento | 1,2% |
| `concurso_em_brasilia` | evento | 1,2% |
| `colega_cobre_voce` | npc | 1,2% |
| `doenca_de_quem_ama` | evento | 1,2% |
| `cripto_disparou` | evento | 1,2% |
| `pede_emprestado_a_voce` | npc | 1,2% |
| `crise_de_ansiedade` | evento | 1,2% |
| `agro_na_cidade` | evento | 1,2% |
| `proposta_de_compra` | evento | 1,2% |
| `cargo_no_gabinete` | evento | 1,2% |
| `depois_do_cargo` | evento | 1,2% |
| `carreira_futebol` | evento | 1,2% |
| `ajudar_na_coleta` | evento | 1,2% |
| `mural_de_problemas` | jogada | 1,2% |
| `sucessao_regime` | evento | 1,2% |
| `obra_ou_hospital` | evento | 1,1% |
| `ex_nas_redes` | evento | 1,1% |
| `funcionario_genial` | evento | 1,1% |
| `oferece_ajuda` | npc | 1,1% |
| `o_turno_disputado` | evento | 1,1% |
| `celular_dos_pais` | npc | 1,1% |
| `o_jantar_dos_ricos` | evento | 1,1% |
| `confeitaria_da_vo` | evento | 1,1% |
| `apuracao_do_carnaval` | evento | 1,1% |
| `o_menino_e_o_pacote_de_fralda` | evento | 1,1% |
| `natal_com_politica` | evento | 1,1% |
| `amor_quadro_de_tarefas` | npc | 1,1% |
| `seis_minutos_antes` | evento | 1,1% |
| `mutirao_da_laje` | evento | 1,1% |
| `festival_lotado` | evento | 1,1% |
| `concorrente_de_fora` | evento | 1,1% |
| `marca_em_alta` | evento | 1,1% |
| `final_da_copa` | evento | 1,1% |
| `alguem_especial` | evento | 1,1% |
| `a_parede_que_ninguem_vai_ver` | evento | 1,1% |
| `bater_o_pe_com_o_chefe` | evento | 1,1% |
| `operacao_no_gabinete` | evento | 1,1% |
| `oitocentas_cadeiras` | evento | 1,1% |
| `o_processo_da_dona_lazara` | evento | 1,1% |
| `o_gato_no_telhado` | evento | 1,0% |
| `family_office` | evento | 1,0% |
| `mae_quer_voltar_a_trabalhar` | evento | 1,0% |
| `viralizou` | evento | 1,0% |
| `cursinho_comunitario` | evento | 1,0% |
| `a_lista_da_revista` | evento | 1,0% |
| `processo_trabalhista` | evento | 1,0% |
| `equipe_para_desmontar` | jogada | 1,0% |
| `enchente_na_cidade` | evento | 1,0% |
| `fim_do_amor` | npc | 1,0% |
| `a_mao_da_madrugada` | evento | 1,0% |
| `a_redacao_de_seis_linhas` | evento | 1,0% |
| `a_campanha_do_xarope` | evento | 1,0% |
| `assembleia_do_predio` | evento | 1,0% |
| `o_sapato_que_apertava` | evento | 1,0% |
| `pix_para_a_cidade` | jogada | 1,0% |
| `burnout_empresa` | evento | 1,0% |
| `a_conversa_que_faltava` | npc | 0,9% |
| `este_e_o_ano` | evento | 0,9% |
| `a_peca_que_estava_boa` | evento | 0,9% |
| `safra_recorde` | evento | 0,9% |
| `a_medida_das_arvores` | evento | 0,9% |
| `setor_aquecido` | evento | 0,9% |
| `heranca` | evento | 0,9% |
| `comecar_terapia` | evento | 0,9% |
| `sociedade_amigo` | evento | 0,9% |
| `o_laboratorio_apaga_a_luz` | evento | 0,9% |
| `como_pagar_a_faculdade` | evento | 0,9% |
| `promessa_da_mae` | evento | 0,9% |
| `gravidez_surpresa` | npc | 0,9% |
| `amigo_lembra_zoeira` | npc | 0,9% |
| `preco_do_pao` | evento | 0,9% |
| `plantao_que_nao_acaba` | evento | 0,9% |
| `primeiro_funcionario` | evento | 0,9% |
| `o_conselho_vetou` | evento | 0,9% |
| `paciente_famoso` | evento | 0,9% |
| `vereador` | evento | 0,9% |
| `filho_foi_embora` | npc | 0,9% |
| `o_botao_de_parada` | evento | 0,9% |
| `frete_sumiu` | evento | 0,9% |
| `cripto_derreteu` | evento | 0,9% |
| `a_bateria_disputada` | evento | 0,9% |
| `demissao_com_fortuna` | evento | 0,9% |
| `padrinho_casamento` | npc | 0,9% |
| `a_rede_na_varanda_dos_outros` | evento | 0,9% |
| `convite_para_candidatura` | evento | 0,9% |
| `greve_do_servidor` | evento | 0,9% |
| `duas_empresas_uma_agenda` | evento | 0,9% |
| `moto_na_chuva` | evento | 0,9% |
| `auxilio_na_conta` | evento | 0,9% |
| `nao_para_quieto` | evento | 0,9% |
| `filho_primeiro_salario` | npc | 0,9% |
| `um_envelope_sem_nome` | evento | 0,9% |
| `dois_nomes_no_pedido` | evento | 0,9% |
| `antes_do_sinal` | evento | 0,9% |
| `emprego_tecnologia` | evento | 0,9% |
| `queda_do_cargo` | evento | 0,9% |
| `despejo` | evento | 0,8% |
| `piramide_no_grupo` | npc | 0,8% |
| `a_medida_das_visitas` | evento | 0,8% |
| `cupula_la_fora` | evento | 0,8% |
| `ex_namora_amigo` | evento | 0,8% |
| `o_que_pensa_de_voce` | npc | 0,8% |
| `a_ultima_chuva` | evento | 0,8% |
| `depois_da_venda` | evento | 0,8% |
| `namorar_depois_dos_60` | evento | 0,8% |
| `meia_hora_sem_ninguem` | evento | 0,8% |
| `onde_enterrar` | npc | 0,8% |
| `bico_na_expansao` | evento | 0,8% |
| `shows_cancelados` | evento | 0,8% |
| `estatua_derrubada` | evento | 0,8% |
| `foto_de_campanha` | evento | 0,8% |
| `a_tregua_do_rival` | npc | 0,8% |
| `cento_e_vinte_dias` | evento | 0,8% |
| `a_fonte_no_estacionamento` | evento | 0,8% |
| `tornar_se_dispensavel` | jogada | 0,8% |
| `qualidade_premiada` | evento | 0,8% |
| `fila_do_posto` | evento | 0,8% |
| `aprovado_concurso_estudo` | evento | 0,8% |
| `o_neto_do_telefone` | evento | 0,8% |
| `fundacao_com_seu_nome` | evento | 0,8% |
| `intercambio_pago` | evento | 0,8% |
| `o_sal_do_patrao` | evento | 0,8% |
| `a_gambiarra_da_creche` | evento | 0,8% |
| `os_dois_carimbos` | evento | 0,8% |
| `presidir_cpi` | evento | 0,8% |
| `amor_paga_a_conta` | npc | 0,8% |
| `aniversario_de_gemeos` | evento | 0,8% |
| `irmao_desempregado` | npc | 0,8% |
| `filho_cuida_de_voce` | npc | 0,8% |
| `a_mostra_no_corredor` | evento | 0,8% |
| `emprego_negocios` | evento | 0,8% |
| `o_diploma_de_engenharia` | evento | 0,7% |
| `filho_quer_trabalhar_na_empresa` | npc | 0,7% |
| `turno_extra_na_fabrica` | evento | 0,7% |
| `casamento_do_filho` | evento | 0,7% |
| `a_auditoria` | evento | 0,7% |
| `a_aula_que_desandou` | evento | 0,7% |
| `emprego_educacao` | evento | 0,7% |
| `show_no_bar` | evento | 0,7% |
| `nega_ajuda` | npc | 0,7% |
| `gorjeta_boa` | evento | 0,7% |
| `a_convocacao` | evento | 0,7% |
| `arrojado_na_queda` | evento | 0,7% |
| `ferias_do_dono` | evento | 0,7% |
| `mais_uma_mudanca` | evento | 0,7% |
| `ramo_em_crise` | evento | 0,7% |
| `ex_reencontro` | evento | 0,7% |
| `assumir_negocio` | evento | 0,7% |
| `a_mesa_nove` | evento | 0,7% |
| `a_quinta_sem_cafe` | evento | 0,7% |
| `filho_apresenta_namoro` | npc | 0,7% |
| `peneira_do_sobrenome` | evento | 0,7% |
| `embaixador_pede` | evento | 0,7% |
| `depois_do_calote` | evento | 0,7% |
| `o_banco_da_praca` | evento | 0,7% |
| `expandir_na_alta` | evento | 0,7% |
| `filho_planilha_da_velhice` | npc | 0,7% |
| `irmao_aposentou` | evento | 0,7% |
| `carro_de_presente` | evento | 0,7% |
| `o_programa_que_ninguem_pediu` | evento | 0,7% |
| `mutirao_de_cirurgias` | evento | 0,7% |
| `vontade_festa_de_80` | npc | 0,7% |
| `o_dia_sem_postar` | evento | 0,7% |
| `edital_da_ciencia` | evento | 0,6% |
| `a_franja` | evento | 0,6% |
| `imposto_sobre_fortunas` | evento | 0,6% |
| `bancar_presidente` | jogada | 0,6% |
| `governo_que_voce_elegeu_frente_popular` | evento | 0,6% |
| `tosse_cronica` | evento | 0,6% |
| `a_chave_do_carro` | evento | 0,6% |
| `os_amigos_de_antes` | evento | 0,6% |
| `quarenta_e_nove` | evento | 0,6% |
| `vestibular_preparado` | evento | 0,6% |
| `emprestimo_de_volta` | evento | 0,6% |
| `o_juri_de_mentira` | evento | 0,6% |
| `a_turma_de_vinte_anos` | evento | 0,6% |
| `fila_do_emprego` | evento | 0,6% |
| `apresentacao_para_a_diretoria` | evento | 0,6% |
| `cursinho_paga_bem` | evento | 0,6% |
| `vista_da_cobertura` | evento | 0,6% |
| `voltar_com_o_ex` | npc | 0,6% |
| `a_conta_da_van` | evento | 0,6% |
| `posto_que_funciona` | evento | 0,6% |
| `passou_mal_de_novo` | npc | 0,6% |
| `emprego_engenharia` | evento | 0,6% |
| `importado_ficou_caro` | evento | 0,6% |
| `comprar_de_quem` | evento | 0,5% |
| `um_minuto_em_branco` | evento | 0,5% |
| `salario_parcelado` | evento | 0,5% |
| `solucao_inesperada` | evento | 0,5% |
| `a_empresa_sem_voce` | evento | 0,5% |
| `doar_em_vida` | evento | 0,5% |
| `trator_aos_dez` | evento | 0,5% |
| `vicio_aposta` | evento | 0,5% |
| `a_carta_para_depois` | evento | 0,5% |
| `convite_para_o_palco_grande` | evento | 0,5% |
| `set_de_gravacao` | evento | 0,5% |
| `o_guiche_fechado` | evento | 0,5% |
| `a_ultima_pagina` | evento | 0,5% |
| `filial_fechando` | evento | 0,5% |
| `acampamento_na_porta` | evento | 0,5% |
| `escola_militar` | evento | 0,5% |
| `oito_segundos` | evento | 0,5% |
| `so_por_hoje` | evento | 0,5% |
| `vaga_no_agro` | evento | 0,5% |
| `fundacao` | jogada | 0,5% |
| `tradutor_da_familia` | evento | 0,5% |
| `faculdade_vida` | evento | 0,5% |
| `mesa_cheia` | evento | 0,5% |
| `tentar_outra_cidade` | evento | 0,5% |
| `favor_do_presidente` | evento | 0,5% |
| `decreto_da_economia` | evento | 0,5% |
| `filho_passou_longe` | npc | 0,5% |
| `ex_casou` | npc | 0,5% |
| `fazer_as_pazes` | acao | 0,5% |
| `quartel_sem_verba` | evento | 0,5% |
| `o_resultado_que_nao_se_repete` | evento | 0,5% |
| `carregar_a_geladeira` | evento | 0,5% |
| `acordo_abriu_mercado` | evento | 0,5% |
| `homenagem_no_trabalho` | evento | 0,5% |
| `o_caso_vem_a_tona` | evento | 0,5% |
| `a_primeira_frase` | evento | 0,5% |
| `depois_da_assembleia` | evento | 0,5% |
| `o_amor_quer_voltar` | npc | 0,5% |
| `plano_de_saude_subiu` | evento | 0,5% |
| `vendas_recorde` | evento | 0,5% |
| `segundo_carro` | evento | 0,5% |
| `reajuste_dos_servidores` | evento | 0,5% |
| `fiador` | npc | 0,5% |
| `programa_de_moradia` | evento | 0,5% |
| `bodas_de_prata` | evento | 0,5% |
| `o_rival_na_festa` | npc | 0,5% |
| `quem_cuida_de_quem_cuida` | evento | 0,5% |
| `o_caderno_molhado` | evento | 0,5% |
| `o_ex_quer_um_cafe` | npc | 0,5% |
| `o_mural_do_boton` | evento | 0,5% |
| `festa_surpresa_para` | npc | 0,5% |
| `a_corrida_para_a_maternidade` | evento | 0,5% |
| `o_dinheiro_da_professora` | evento | 0,5% |
| `zona_franca` | evento | 0,5% |
| `reforma_sem_fim` | evento | 0,5% |
| `feirao_limpa_nome` | evento | 0,5% |
| `amor_quer_mudar_de_carreira` | npc | 0,5% |
| `joias_no_cofre` | evento | 0,5% |
| `tomar_o_poder` | jogada | 0,5% |
| `guerra_na_escola` | evento | 0,5% |
| `filho_quer_carro` | evento | 0,5% |
| `aluno_impossivel` | evento | 0,5% |
| `cobranca_do_filho` | npc | 0,4% |
| `rua_contra_a_taxa_da_coroa` | evento | 0,4% |
| `racionamento` | evento | 0,4% |
| `desfile_de_sete_de_setembro` | evento | 0,4% |
| `o_primeiro_neto` | evento | 0,4% |
| `o_primeiro_bilhao` | evento | 0,4% |
| `o_rival_quer_comprar` | npc | 0,4% |
| `quem_achou_o_tesouro` | evento | 0,4% |
| `treinar_no_clube` | acao | 0,4% |
| `desfile_das_campeas` | evento | 0,4% |
| `escola_integral` | evento | 0,4% |
| `protesto_na_avenida` | evento | 0,4% |
| `sair_de_casa_cedo` | evento | 0,4% |
| `o_cachorro_do_morador_de_rua` | evento | 0,4% |
| `tentar_a_vida_na_europa` | evento | 0,4% |
| `noite_da_apuracao` | evento | 0,4% |
| `bola_autografada` | evento | 0,4% |
| `deploy_de_sexta` | evento | 0,4% |
| `ainda_mora_com_pais` | evento | 0,4% |
| `filho_briga_na_escola` | npc | 0,4% |
| `amor_desconfia` | npc | 0,4% |
| `casamento_dos_outros` | evento | 0,4% |
| `tocar_o_negocio` | acao | 0,4% |
| `dizimo` | evento | 0,4% |
| `o_senhor_da_senha` | evento | 0,4% |
| `proposta_pelo_negocio` | evento | 0,4% |
| `rua_com_seu_nome` | evento | 0,4% |
| `joelho_da_pelada` | evento | 0,4% |
| `faculdade_depois_dos_60` | npc | 0,4% |
| `dez_anos_de_empresa` | evento | 0,4% |
| `pane_no_voo` | evento | 0,4% |
| `safra_ou_geada` | evento | 0,4% |
| `convite_do_partido` | evento | 0,4% |
| `o_recall` | evento | 0,4% |
| `fim_de_semana_no_sitio` | evento | 0,4% |
| `sancao_parou_o_porto` | evento | 0,4% |
| `ex_saudade_de_quem_foi` | evento | 0,4% |
| `lembranca_primeiro_amor` | evento | 0,4% |
| `a_dose_na_letra_do_medico` | evento | 0,4% |
| `a_foto_retocada` | evento | 0,4% |
| `obra_do_predio` | evento | 0,4% |
| `amigo_sumiu_e_voltou` | npc | 0,4% |
| `chefe_amigo` | evento | 0,4% |
| `renegociar_divida` | evento | 0,4% |
| `negocio_em_crise` | evento | 0,4% |
| `ferias_coletivas` | evento | 0,4% |
| `estrutura_parada` | evento | 0,4% |
| `proposta_em_dolar` | evento | 0,4% |
| `turne_nacional` | evento | 0,4% |
| `dolar_virou_salario` | evento | 0,4% |
| `burnout` | evento | 0,4% |
| `parcela_da_tv` | npc | 0,4% |
| `padrao_aperta` | evento | 0,4% |
| `segredo_de_familia` | npc | 0,4% |
| `hit_viral` | evento | 0,4% |
| `setor_afundou` | evento | 0,4% |
| `filho_pede_ajuda` | npc | 0,4% |
| `a_assinatura_na_receita` | evento | 0,4% |
| `a_pasta_dos_filhos` | evento | 0,4% |
| `construtora_quebrou` | evento | 0,4% |
| `infancia_no_palacio` | evento | 0,4% |
| `o_preco_remarcado` | evento | 0,4% |
| `ameaca_de_sancao` | evento | 0,4% |
| `o_grafico_que_o_diretor_queria` | evento | 0,3% |
| `time_a_venda` | evento | 0,3% |
| `ano_de_prejuizo` | evento | 0,3% |
| `mordomias_reais` | evento | 0,3% |
| `ex_internado` | evento | 0,3% |
| `a_volta_do_carrinho` | evento | 0,3% |
| `confessar_o_caso` | acao | 0,3% |
| `desabafar_o_caso` | acao | 0,3% |
| `montadora_vai_fechar` | evento | 0,3% |
| `pai_namorando_de_novo` | npc | 0,3% |
| `caso_do_poderoso` | evento | 0,3% |
| `mansao_vazia` | evento | 0,3% |
| `o_cartel_vazou` | evento | 0,3% |
| `ex_liga_de_madrugada` | npc | 0,3% |
| `o_seu_sonho_nas_maos` | evento | 0,3% |
| `a_casa_do_casal_que_briga` | evento | 0,3% |
| `o_frasco_sem_rotulo` | evento | 0,3% |
| `os_onibus_de_novo` | evento | 0,3% |
| `aposentado_quer_ajudar_na_empresa` | npc | 0,3% |
| `jubileu` | evento | 0,3% |
| `regra_sob_medida` | evento | 0,3% |
| `a_baba_foi_embora` | evento | 0,3% |
| `amor_sempre_trabalhando` | npc | 0,3% |
| `as_bodas` | evento | 0,3% |
| `a_conta_da_coroa` | evento | 0,3% |
| `a_cobranca_da_escola` | evento | 0,3% |
| `o_dia_do_sonho_presidencia` | evento | 0,3% |
| `o_ponto_com_rampa` | evento | 0,3% |
| `startup_dos_ex_funcionarios` | evento | 0,3% |
| `a_cidade_sem_onibus` | evento | 0,3% |
| `a_sala_das_cartas` | evento | 0,3% |
| `cliente_duvidoso` | evento | 0,3% |
| `irmaos_brigam` | evento | 0,3% |
| `fabrica_de_municao` | evento | 0,3% |
| `quinze_de_quinze` | evento | 0,3% |
| `proposta_sao_paulo` | evento | 0,3% |
| `bonus_do_banco` | evento | 0,3% |
| `vaga_na_empresa_dele` | npc | 0,3% |
| `layoff_por_email` | evento | 0,3% |
| `holding_da_familia` | evento | 0,3% |
| `rodada_grande` | evento | 0,3% |
| `ferias_com_a_familia_do_amor` | npc | 0,3% |
| `papel_da_vida` | evento | 0,3% |
| `pais_envelhecem` | npc | 0,3% |
| `a_ponte_de_macarrao` | evento | 0,3% |
| `cara_de_comercial` | evento | 0,3% |
| `black_friday` | evento | 0,3% |
| `a_caixa_dos_nao` | evento | 0,3% |
| `caixa_sobrando` | evento | 0,3% |
| `a_licitacao` | evento | 0,3% |
| `assinatura_real` | evento | 0,3% |
| `helicoptero_no_teto` | evento | 0,3% |
| `fronteira_fechada` | evento | 0,3% |
| `ministro_pede_ajuste` | evento | 0,3% |
| `filho_distante` | npc | 0,3% |
| `filho_hamburgueria` | npc | 0,3% |
| `o_dia_do_sonho_imperio` | evento | 0,3% |
| `apartamento_de_presente` | evento | 0,3% |
| `aluguel_caro` | evento | 0,3% |
| `briga_por_heranca` | evento | 0,3% |
| `safra_da_fazenda` | evento | 0,3% |
| `cobranca_no_telefone` | evento | 0,3% |
| `leilao_da_obra` | evento | 0,3% |
| `exportacao_bate_recorde` | evento | 0,3% |
| `saudade_de_la` | evento | 0,3% |
| `guerra_comercial` | evento | 0,3% |
| `governo_que_voce_elegeu_centrao` | evento | 0,3% |
| `reencontro_paixao` | evento | 0,3% |
| `vaga_na_capital` | evento | 0,3% |
| `royalties_secaram` | evento | 0,3% |
| `a_impressora_ligada` | evento | 0,3% |
| `importado_invadiu` | evento | 0,3% |
| `devedor_some` | npc | 0,3% |
| `planilha_das_dividas` | evento | 0,3% |
| `a_maquina_parou` | evento | 0,3% |
| `dezessete_minutos` | evento | 0,3% |
| `a_caixa_de_sapato` | evento | 0,3% |
| `lista_dos_mais_ricos` | evento | 0,3% |
| `cozinha_da_fundacao` | evento | 0,3% |
| `fusao_de_iguais` | evento | 0,3% |
| `sucessao_na_empresa` | evento | 0,3% |
| `picadeiro` | evento | 0,3% |
| `cliente_preso` | evento | 0,3% |
| `ocorrencia_perigosa` | evento | 0,3% |
| `governo_que_voce_elegeu_coalizao_dos_costumes` | evento | 0,3% |
| `reencontro_amigo_brigado` | evento | 0,3% |
| `grupo_na_capa` | evento | 0,3% |
| `ano_no_prejuizo` | evento | 0,3% |
| `conta_na_suica` | evento | 0,3% |
| `critico_no_salao` | evento | 0,3% |
| `o_bicho_herdeiro` | evento | 0,3% |
| `bolsa_de_iniciacao` | evento | 0,2% |
| `confessar_a_divida` | acao | 0,2% |
| `a_sentenca_do_vizinho` | evento | 0,2% |
| `compativel_para_medula` | evento | 0,2% |
| `assumir_a_fazenda` | evento | 0,2% |
| `o_processo_da_marca` | npc | 0,2% |
| `greve_da_federal` | evento | 0,2% |
| `a_manchete_do_onibus` | evento | 0,2% |
| `transito_de_sp` | evento | 0,2% |
| `obra_parada` | evento | 0,2% |
| `presidente_pediu_as_contas` | evento | 0,2% |
| `receita_recorde` | evento | 0,2% |
| `paparazzi` | evento | 0,2% |
| `vida_depois_da_condenacao` | evento | 0,2% |
| `filho_adolescente_porta` | npc | 0,2% |
| `recaida_cigarro` | evento | 0,2% |
| `a_lingua_de_novo` | evento | 0,2% |
| `oferta_pela_subsidiaria` | evento | 0,2% |
| `concorrente_nova` | evento | 0,2% |
| `governo_que_voce_elegeu_alianca_da_ordem` | evento | 0,2% |
| `briga_de_casal` | npc | 0,2% |
| `o_preco_do_imperio` | evento | 0,2% |
| `aperto_do_mes` | evento | 0,2% |
| `ninguem_diz_nao` | evento | 0,2% |
| `netos_nas_ferias` | evento | 0,2% |
| `conselho_dos_generais` | evento | 0,2% |
| `lesao_grave` | evento | 0,2% |
| `obra_atrasada` | evento | 0,2% |
| `contrato_publicitario` | evento | 0,2% |
| `shopping_lotado` | evento | 0,2% |
| `o_conselho_te_chama` | evento | 0,2% |
| `oposicao_na_tv` | evento | 0,2% |
| `cade_investiga` | evento | 0,2% |
| `a_capa_da_revista` | evento | 0,2% |
| `uma_vida_menor` | evento | 0,2% |
| `o_artigo_da_orientanda` | evento | 0,2% |
| `a_testemunha_de_oito_anos` | evento | 0,2% |
| `estudar_com_crianca_no_colo` | evento | 0,2% |
| `giz_do_proprio_bolso` | evento | 0,2% |
| `quebra_de_safra` | evento | 0,2% |
| `as_visitas_de_novo` | evento | 0,2% |
| `carona_de_madrugada` | npc | 0,2% |
| `etiqueta_real` | evento | 0,2% |
| `promocao_em_outra_cidade` | evento | 0,2% |
| `guerra_de_precos` | evento | 0,2% |
| `concorrente_quebrou` | evento | 0,2% |
| `dono_do_clube` | evento | 0,2% |
| `ex_cobra` | npc | 0,2% |
| `festa_de_80` | acao | 0,2% |
| `o_silencio_de_quinta` | evento | 0,2% |
| `contar_do_namoro` | evento | 0,2% |
| `proposta_remota` | evento | 0,2% |
| `robos_na_fabrica` | evento | 0,2% |
| `trazer_a_copa` | jogada | 0,2% |
| `a_escola_de_novo` | evento | 0,2% |
| `choque_de_culturas` | evento | 0,2% |
| `a_seguranca_da_lista` | evento | 0,2% |
| `greve_geral` | evento | 0,2% |
| `chefe_elogia` | npc | 0,2% |
| `a_casa_que_ficou` | evento | 0,2% |
| `internato_real` | evento | 0,2% |
| `paparazzi_real` | evento | 0,2% |
| `eleicao_de_fachada` | evento | 0,2% |
| `tribunal_internacional` | evento | 0,2% |
| `cancelado` | evento | 0,2% |
| `governo_que_voce_elegeu_corrente_verde` | evento | 0,2% |
| `familia_descobre_o_testamento` | evento | 0,2% |
| `intercambio` | evento | 0,2% |
| `rebaixamento` | evento | 0,2% |
| `fim_carreira` | evento | 0,2% |
| `reconciliacao` | npc | 0,2% |
| `pais_aposentados` | npc | 0,2% |
| `renegociar_cartao` | acao | 0,2% |
| `pedreiro_vale_ouro` | evento | 0,2% |
| `sequestro_frustrado` | evento | 0,2% |
| `rival_bilionario` | evento | 0,2% |
| `casamento_real` | evento | 0,2% |
| `acusado_de_nepotismo` | evento | 0,2% |
| `cliente_perdeu_tudo` | evento | 0,2% |
| `escandalo_do_lobby` | evento | 0,2% |
| `irmao_separou` | npc | 0,2% |
| `o_diploma_de_um_lado_so` | evento | 0,2% |
| `o_neto_pergunta_do_sonho` | evento | 0,2% |
| `taxar_grandes_fortunas` | evento | 0,2% |
| `os_partidos_na_sua_sala` | evento | 0,2% |
| `a_parcela_do_banco` | evento | 0,2% |
| `ilha_particular` | evento | 0,2% |
| `cavalo_campeao` | evento | 0,2% |
| `chefe_magoado_cobra` | npc | 0,1% |
| `bolsa_na_faculdade` | evento | 0,1% |
| `a_causa_da_empregada` | evento | 0,1% |
| `a_fama_que_chega_antes` | evento | 0,1% |
| `ex_aluno` | evento | 0,1% |
| `acoes_da_startup` | evento | 0,1% |
| `os_dois_lados` | evento | 0,1% |
| `filho_quer_curso_caro` | npc | 0,1% |
| `teste_por_indicacao` | evento | 0,1% |
| `faltou_gente` | evento | 0,1% |
| `governo_que_voce_elegeu_bloco_liberal` | evento | 0,1% |
| `calote_no_noticiario` | evento | 0,1% |
| `cofrinho_cheio` | evento | 0,1% |
| `a_copa_chegou` | evento | 0,1% |
| `feriado_na_praia` | evento | 0,1% |
| `a_opa_da_rival` | evento | 0,1% |
| `ajudar_com_a_casa` | acao | 0,1% |
| `a_ultima_vaga` | evento | 0,1% |
| `filho_convocado` | evento | 0,1% |
| `contaram_da_festa` | evento | 0,1% |
| `clientes_em_panico` | evento | 0,1% |
| `fundacao_premio` | evento | 0,1% |
| `a_agua_de_novo` | evento | 0,1% |
| `a_sirene_de_novo` | evento | 0,1% |
| `quando_voce_vende` | evento | 0,1% |
| `circo_vai_embora` | evento | 0,1% |
| `carro_de_luxo_na_rua` | evento | 0,1% |
| `violencia_vira_manchete` | evento | 0,1% |
| `caramelo_envelhece` | npc | 0,1% |
| `contaram_do_caso` | evento | 0,1% |
| `chantagem_do_caso` | npc | 0,1% |
| `a_palavra_do_tratado` | evento | 0,1% |
| `cpi_da_campanha` | evento | 0,1% |
| `aluguel_com_nome_sujo` | evento | 0,1% |
| `general_ambicioso` | evento | 0,1% |
| `filho_missao` | npc | 0,1% |
| `cobrar_divida` | acao | 0,1% |
| `amor_vai_embora` | npc | 0,1% |
| `o_neto_no_fim_de_semana` | evento | 0,1% |
| `cura_de_doenca` | jogada | 0,1% |
| `elefante_branco` | evento | 0,1% |
| `o_ministro_liga` | evento | 0,1% |
| `imposto_do_ano` | evento | 0,1% |
| `festa_no_iate` | evento | 0,1% |
| `jatinho_para_onde` | evento | 0,1% |
| `a_divida_vem_a_tona` | evento | 0,1% |
| `a_trinca_da_viga` | evento | 0,1% |
| `desvio_na_fundacao` | evento | 0,1% |
| `quanto_e_isso` | evento | 0,1% |
| `anos_depois_do_poder` | evento | 0,1% |
| `governo_que_voce_elegeu_bloco_do_trabalho` | evento | 0,1% |
| `divida_publica_assusta` | evento | 0,1% |
| `o_veterano` | evento | 0,1% |
| `o_filho_traduz` | npc | 0,1% |
| `negocio_da_familia_quebra` | evento | 0,1% |
| `resultado_da_pesquisa` | evento | 0,1% |
| `a_empresa_anda_sozinha` | evento | 0,1% |
| `o_mais_rico_quer_a_sua_empresa` | evento | 0,1% |
| `vida_depois_da_coroa` | evento | 0,1% |
| `a_moradora_e_o_robo` | evento | 0,1% |
| `hospital_da_fundacao` | evento | 0,1% |
| `convite_para_ministro` | evento | 0,1% |
| `as_arvores_de_novo` | evento | 0,1% |
| `a_avenida_com_o_seu_nome` | evento | 0,1% |
| `proposta_da_europa` | evento | 0,1% |
| `juros_altos_na_fatura` | evento | 0,1% |
| `segunda_chance` | npc | 0,1% |
| `onde_os_minutos_se_perdiam` | evento | 0,1% |
| `o_veneno_do_vizinho` | evento | 0,1% |
| `ex_aluna_da_fundacao` | evento | 0,1% |
| `documentario` | evento | 0,1% |
| `quem_manda_se_voce_faltar` | evento | 0,1% |
| `protesto_na_praca` | evento | 0,1% |
| `jornal_e_o_aliado` | evento | 0,1% |
| `a_placa_ou_a_bolsa` | evento | 0,1% |
| `programa_espacial` | jogada | 0,1% |
| `floresta_invadida` | evento | 0,1% |
| `as_casas_de_novo` | evento | 0,1% |
| `subsidiaria_esquecida` | evento | 0,1% |
| `o_logo_no_aeroporto` | evento | 0,1% |
| `greve_do_piso` | evento | 0,1% |
| `bonanca_no_governo` | evento | 0,1% |
| `as_criancas_perguntam` | npc | 0,1% |
| `a_janela_da_sala` | evento | 0,1% |
| `lancamento` | evento | 0,1% |
| `nova_tentativa_da_pesquisa` | evento | 0,1% |
| `herdeiros_de_olho` | evento | 0,1% |
| `abrir_capital` | evento | 0,1% |
| `acionistas_furiosos` | evento | 0,1% |
| `cobrir_a_tatuagem` | evento | 0,1% |
| `patente_da_cura` | evento | 0,0% |
| `conselho_quer_ceo` | evento | 0,0% |
| `a_opa_do_fundo` | evento | 0,0% |
| `crise_internacional` | evento | 0,0% |
| `ficar_no_poder` | jogada | 0,0% |
| `o_seu_outro_passaporte` | npc | 0,0% |
| `jubilamento` | evento | 0,0% |
| `capa_de_revista` | evento | 0,0% |
| `primeiro_balanco_na_bolsa` | evento | 0,0% |
| `carta_branca` | evento | 0,0% |
| `o_ministro_na_sala` | evento | 0,0% |
| `naturalizacao` | evento | 0,0% |
| `contaram_da_divida` | evento | 0,0% |
| `a_promessa_cobrada` | evento | 0,0% |
| `happy_hour` | acao | 0,0% |
| `asteroide_com_seu_nome` | evento | 0,0% |
| `segundo_foguete` | evento | 0,0% |
| `dalva_disse_nao` | evento | 0,0% |
| `receita_no_seu_pe` | evento | 0,0% |
| `o_grupo_no_pib` | evento | 0,0% |
| `conglomerado_com_desconto` | evento | 0,0% |
| `o_sindicato_dos_dez_mil` | evento | 0,0% |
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
| `trabalhar_para_que` | evento | 0,0% |

</details>

## Qualidades

- **Ganhas na simulação (de quem joga):** 280 · **mudaram algo em pelo menos uma vida:** 277
- **Qualidades que nunca dispararam nada:** `mora_na_praia`, `mudou_de_cidade`, `papeis_em_dia`, `reconhecido_la`

## Distribuições

**Idade de morte** — média 71,4 · p10 54 · p25 62 · mediana 70 · p75 81 · p90 92

```
até 19                                        0,3%
20–29                                         0,4%
30–39          █                              0,7%
40–49          ████                           3,6%
50–59          ████████████████               15,0%
60–69          ██████████████████████████████ 28,6%
70–79          █████████████████████████      23,5%
80–89          █████████████████              15,8%
90–99          ████████                       7,8%
100+           █████                          4,4%
```

**Patrimônio ao morrer** (reais de hoje) — p10 R$ 339 mil · p25 R$ 1,2 milhão · mediana R$ 5,3 milhões · p75 R$ 21 milhões · p90 R$ 55 milhões

```
negativo       █                              0,9%
até 10 mil                                    0,3%
10–50 mil      █                              1,0%
50–200 mil     ██                             4,0%
200 mil–1 mi   ██████████                     16,9%
1–5 mi         ███████████████                25,7%
5 mi+          ██████████████████████████████ 51,3%
```

**Felicidade média ao longo da vida** — p10 62 · mediana 76 · p90 86

```
até 29                                        0,0%
30–39                                         0,0%
40–49                                         0,5%
50–59          █████                          6,3%
60–69          █████████████████              21,6%
70–79          ██████████████████████████████ 37,8%
80+            ███████████████████████████    33,7%
```

## Estratégias

Uma estratégia fixa que vence todas as outras nos três critérios (idade, patrimônio e felicidade) significa que o jogo tem resposta certa.

| Estratégia | Idade média de morte | Patrimônio mediano | Felicidade média | Storylets por vida | Ações por vida | Com causa | Vidas com 3 viradas | Saturação V5 |
|---|---|---|---|---|---|---|---|---|
| primeira | 65,1 | R$ 2,5 milhões | 69,0 | 60,0 | 159,9 | 73,4 | 100% | 51% |
| cautelosa | 86,8 🏆 | R$ 26 milhões 🏆 | 79,0 | 76,5 | 185,6 | 99,8 | 100% | 53% |
| arriscada | 59,0 | R$ 3,8 milhões | 81,2 🏆 | 56,2 | 144,1 | 128,2 | 100% | 50% |
| aleatoria | 74,9 | R$ 2,3 milhões | 71,2 | 68,6 | 135,5 | 100,5 | 100% | 44% |

Nenhuma estratégia fixa vence nos três critérios.

### Causas de morte mais comuns

- 13,2% — de câncer, depois de uma luta longa e cheia de piadas ruins
- 13,1% — num hospital do SUS que fez tudo o que podia, e fez muito
- 12,5% — de um AVC, numa terça-feira sem graça
- 7,8% — de pneumonia, depois de teimar que era só uma gripe
- 6,7% — numa cirurgia simples que não foi tão simples
- 5,6% — de complicações de uma queda no banheiro
- 5,4% — de velhice, dormindo, num domingo depois do almoço
- 4,9% — em paz, no meio de uma soneca que era para ser rápida

## Como medimos

- **Saturação Vk:** das instâncias de storylet distintas apresentadas na k-ésima vida de um jogador (eventos do diretor e iniciativas de personagens; ações do jogador, linhas curtas e narrativas de regra não contam), a fração que já tinha aparecido em alguma vida anterior do mesmo jogador. Instância = storylet + papel envolvido; alternâncias de texto não contam.
- **Assinatura da vida:** origem (classe e tipo de família), classe final (6 faixas de patrimônio), carreira, estado civil, marca principal (a que mais causou eventos depois) e categoria da causa da morte. Contamos as distintas em blocos intercalados de 1.000 vidas; entre parênteses, a mesma conta sem a origem.
- **Mobilidade:** quintis da riqueza da família ao nascer × quintis do patrimônio ao morrer. Nem determinista (tudo na diagonal) nem aleatória (correlação perto de zero).
- **Mudança de estado:** atributo de quem joga que andou 0,5 ponto ou mais, patrimônio R$ 500 ou mais, renda R$ 600 por ano ou mais, qualidade ganha ou perdida, contada por entrada do livro-razão. É do jogador quando a entrada é uma escolha ou uma ação dele.
- **CPU por vida:** o tempo de uma vida (nascer, os robôs decidindo e o motor), medido numa amostra de 240 vidas rodada sozinha depois das outras. As outras rodam em 4 trabalhadores, um por núcleo, e cada vida demora mais quando elas dividem a máquina. O relatório sai igual com qualquer número de trabalhadores, menos o tempo.
- **Toques:** nascer + um por verbo da ficha (dos 18 aos 40, até dois por ano) ou pelo +1 ano + um por escolha + três por operação na folha Dinheiro (abrir, escolher, confirmar).

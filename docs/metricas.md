# Métricas do túnel de vento

Gerado por `npm run tunel`. Não edite à mão: rode o túnel e faça commit do resultado.

**10.000 vidas** (4 estratégias × 125 jogadores × 20 vidas seguidas, com memória entre vidas) · semente 20261006 · conteúdo: 863 eventos, 148 de personagens, 122 ações, 2528 escolhas, 242 linhas, 226 cadeias de 3+ anos.

## Metas permanentes

| Meta | Situação | Detalhe |
|---|---|---|
| Zero storylets mortos | ✅ | 0 mortos |
| O estado é íntegro depois de cada ano: números finitos e nos limites, o dinheiro do mundo somando zero, as dívidas nos contratos, o tempo e a família coerentes, a clientela dentro do mercado (missão AAA) | ✅ | 0 problemas em 785231 anos (as vidas sorteadas e as de origem escolhida), mais as gerações das dinastias |
| Todo real tem contraparte: as contas fecham em toda entrada (fatia 1.1) | ✅ | 0 problemas em 4851709 entradas |
| Toda dívida tem credor: o que se deve é o que o banco tem a receber, em toda entrada (fatia 1.2) | ✅ | 0 problemas em 5613905 entradas (as vidas sorteadas, as de origem escolhida e as gerações das dinastias) |
| Nenhum filho apaga outro: os filhos que a vida teve estão todos no estado (fatia 1.4a) | ✅ | 0 em 11056 vidas |
| Nenhum storylet não-repetível repetido na mesma vida | ✅ | 0 repetições |
| Nenhuma estratégia fixa domina | ✅ | nenhuma domina |

## O dinheiro de uma vida, por contraparte (fatia 1.1)

De quem veio e para quem foi o dinheiro de quem joga na vida inteira, pelo extrato do livro: a mediana entre as vidas que tiveram o fluxo (positivo entrou). Os 16 fluxos mais comuns.

| Fluxo | Contraparte | Vidas com ele | Mediana por vida |
|---|---|---|---|
| Ações do ano | o mercado | 100,0% | R$ 25 mil |
| Inflação no dinheiro parado | os preços | 99,9% | -R$ 657 mil |
| Acontecimentos | o mercado | 99,8% | -R$ 6 mil |
| Custo de vida | o mercado | 99,8% | -R$ 612 mil |
| Padrão de vida | o mercado | 99,7% | -R$ 7,9 milhões |
| Bico | o mercado | 99,5% | R$ 45 mil |
| Salário | o mercado | 96,7% | R$ 3,3 milhões |
| Auxílio | o governo | 90,5% | R$ 14 mil |
| Imposto | o governo | 86,2% | -R$ 61 mil |
| Juro da renda fixa | o governo | 83,7% | R$ 256 mil |
| Imposto mais baixo | o governo | 82,8% | R$ 72 mil |
| Cotação dos investimentos | os preços | 80,9% | R$ 500 mil |
| Juros da dívida | o banco | 78,4% | -R$ 1,7 mil |
| Compras e vendas | o mercado | 74,0% | -R$ 2,5 milhões |
| Manutenção dos bens | o mercado | 74,0% | -R$ 875 mil |
| Gastos da velhice | o mercado | 68,7% | -R$ 861 mil |

## As dívidas como contrato (fatia 1.2)

Toda dívida de quem joga é um contrato com o banco: o cheque especial, o empréstimo de uma escolha, o financiamento (com o imóvel em garantia) e o acordo de uma renegociação. Por estratégia, nas vidas sorteadas:

| Estratégia | Financiou | Nome sujo | Anos sujo (mediana, entre as sujas) | Acordo | Caducou | Leilão | Nome limpo de novo |
|---|---|---|---|---|---|---|---|
| primeira | 0,0% | 7,9% | 6,0 | 7,4% | 4,9% | 0,0% | 6,0% |
| cautelosa | 0,0% | 1,0% | 0,0 | 1,0% | 0,0% | 0,0% | 0,0% |
| arriscada | 95,3% | 20,4% | 1,0 | 10,0% | 2,8% | 15,4% | 15,0% |
| aleatoria | 51,1% | 13,5% | 1,0 | 7,8% | 1,6% | 8,0% | 7,7% |

| Portão | Situação | Valor |
|---|---|---|
| O nome sujo acontece, mas não é a regra: entre 2% e 25% das vidas | ✅ | 10,7% |
| Renegociar muda a história: pela dívida sem garantia, o nome fica sujo menos tempo com acordo do que esperando (média por vez que sujou) | ✅ | 0,98 anos com acordo (617 vezes) × 3,09 sem (566 vezes; p90 5) |
| Financiar tem risco, não sentença: de quem financiou, entre 1% e 25% perde o imóvel em leilão | ✅ | 16,0% de 3661 vidas que financiaram |
| Dívida atrasada caduca: acontece, e em no máximo metade das vidas com o nome sujo | ✅ | 2,3% das vidas; 21,6% das sujas |

## O Tesouro (bloco B)

Quem joga empresta ao governo comprando título: a taxa fica travada na compra, o cupom cai na conta todo ano (o tesouro paga), o valor volta no vencimento e vender antes é pelo preço do dia. Com a dívida acima de 100% do PIB, numa recessão ou numa crise, o governo pode dar calote: quem tinha título e renda fixa perde. Por estratégia, nas vidas sorteadas:

| Estratégia | Comprou pela folha | Compras (média de quem comprou) | Ganhou título numa história | Cupons na vida (mediana de quem teve título) | Venceram | Vendeu antes (com lucro) | Viu um calote | Perdeu no calote (mediana de quem perdeu) |
|---|---|---|---|---|---|---|---|---|
| primeira | 0,0% | — | 27,1% | R$ 49 mil | 556 | 0 (0) | 0,9% | R$ 3 mil (1 vidas) |
| cautelosa | 99,2% | 5,7 | 39,4% | R$ 1,6 milhão | 14117 | 30 (23) | 0,6% | R$ 624 mil (9 vidas) |
| arriscada | 0,0% | — | 10,5% | R$ 9,5 mil | 136 | 85 (41) | 2,3% | R$ 451 milhões (32 vidas) |
| aleatoria | 87,9% | 2,5 | 69,2% | R$ 50 mil | 5170 | 2383 (1273) | 1,2% | R$ 48 mil (11 vidas) |

| Portão | Situação | Valor |
|---|---|---|
| Emprestar ao governo é escolha: alguma estratégia compra título pela folha em pelo menos 30% das vidas, e outra em menos de 5% | ✅ | primeira 0,0%, cautelosa 99,2%, arriscada 0,0%, aleatoria 87,9% |
| O calote é raro: entre 0,2% e 5% das vidas veem um | ✅ | 1,3% (126 vidas) |
| Quem perde no calote é quem tinha a dívida: nada sai de quem joga fora dos títulos e da renda fixa | ✅ | 0 vidas |

## A coroa (bloco C)

Quem tem coroa (o monarca do Brasil e quem é soberano da ilha que fundou) escolhe como ela recebe: o salário da Casa Real, uma parte dos impostos ou a taxa da coroa. A dotação é a renda de quem reina, paga pelo tesouro ou pela ilha, e a aprovação anda para mais baixo com a parte dos impostos e mais ainda com a taxa. 175 vidas tiveram coroa (todas as vidas do túnel, com as de origem escolhida e as dinastias):

| Forma | Anos de coroa | Dotação por ano (média) | Quedas por 100 anos |
|---|---|---|---|
| salário da Casa Real | 2821 | R$ 7,9 milhões | 0,3 |
| parte dos impostos | 1336 | R$ 1 bilhão | 0,5 |
| taxa da coroa | 1605 | R$ 20 bilhões | 0,5 |

A ilha: 27 vidas fundaram ou herdaram uma. População no fim: p10 2084, mediana 2539, p90 3607.

| Portão | Situação | Valor |
|---|---|---|
| A taxa da coroa tem preço: por ano de coroa, ela cai mais com a taxa do que com o salário | ✅ | 0,5 quedas por 100 anos com a taxa (1605 anos) × 0,3 com o salário (2821 anos) |
| A ilha vive: a população de toda ilha andou desde a fundação, e a taxa da coroa a esvazia | ✅ | 27 ilhas; mediana de 2555 habitantes sem a taxa (17) e 1994 com 5 anos ou mais de taxa (3) |
| Toda dotação tem coroa por trás: nenhum real dela para quem não reina | ✅ | 0 vidas |

## O Estado pesquisa (bloco D)

Quem governa decide quanto do orçamento vai para a ciência: cortada, regular ou prioridade (de 0,3% a 0,9% do PIB, pagos pelo Tesouro). A tecnologia do país anda devagar para onde a ciência e a escola levam e volta como crescimento, saúde pública e tração das empresas. Nas vidas sorteadas:

| Ciência | Anos | A tecnologia por ano |
|---|---|---|
| cortada | 191606 | -0,71 |
| regular | 305354 | -0,04 |
| prioridade | 212774 | +0,75 |

A tecnologia ao morrer: p10 39,6, mediana 49,9, p90 60,6. Descobertas por 100 vidas: a cura 23,8, o satélite 23,9, a patente 23,0; 35,5% das vidas veem uma. A fuga de cérebros: 34,9% das vidas.

| Portão | Situação | Valor |
|---|---|---|
| A ciência paga vira tecnologia: com a prioridade, a tecnologia do país sobe; com a ciência cortada, cai | ✅ | cortada -0,71 por ano (191606 anos) · regular -0,04 por ano (305354 anos) · prioridade +0,75 por ano (212774 anos) |
| O país termina diferente: a tecnologia ao morrer tem p90 − p10 ≥ 10 pontos | ✅ | p10 39,6 · mediana 49,9 · p90 60,6 |
| A descoberta acontece e tem porquê: em 10% a 70% das vidas, e ≥ 60% delas apontam a decisão que pôs a ciência como prioridade | ✅ | 35,5% das vidas; 92,2% de 7066 descobertas com a decisão de causa |

## A defesa (bloco E)

Quem governa decide a defesa (desmobilizada, regular ou reforçada) e encomenda sistemas de armamento, que vão para a dívida na hora e somam à capacidade quando chegam. A capacidade das Forças Armadas dissuade: com um país que sanciona e anda frio, a guerra pode começar, e a chance dobra a cada 15 pontos abaixo de 50. Nas vidas sorteadas:

| Defesa | Anos | A capacidade por ano |
|---|---|---|
| desmobilizada | 204462 | -0,78 |
| regular | 300373 | +0,00 |
| reforçada | 204899 | +0,77 |

A capacidade ao morrer: p10 42,2, mediana 49,8, p90 58,4. Encomendas por 100 vidas: 7,2 (664 entregas). Guerras por 100 vidas: 4,2, em 4,2% das vidas; acabaram em vitória 87, derrota 130 e cessar-fogo 185, com 3,4 anos em média. Pedidos de paz: 5; convocações: 92; 0,4% das vidas voltaram da guerra com a marca.

| Portão | Situação | Valor |
|---|---|---|
| A defesa paga vira capacidade: com a defesa reforçada, a capacidade sobe; desmobilizada, cai | ✅ | desmobilizada -0,78 por ano (204462 anos) · regular +0,00 por ano (300373 anos) · reforçada +0,77 por ano (204899 anos) |
| A guerra é rara e tem porquê: em 0,5% a 8% das vidas, e ≥ 70% dos começos apontam a decisão que esfriou a relação | ✅ | 4,2% das vidas; 86,3% de 423 guerras com a decisão de causa |
| A capacidade dissuade: nos anos de ameaça, a guerra começa mais com o quartel abaixo de 60 do que acima | ✅ | quartel fraco: 3,6% de 7237 anos · forte: 2,6% de 6162 anos |
| A guerra custa: o crescimento nos anos de guerra fica ≥ 1,5 ponto abaixo do dos anos de paz | ✅ | -2,81% em 1453 anos de guerra · 1,06% nos de paz |
| Toda guerra acaba: nenhuma passa do oitavo ano | ✅ | a mais longa: 8 anos |

## O poder que passa (bloco F)

A coroa, o Regime e a ilha passam a quem continua a história: em vida (o pai ou a mãe que reinava morre) e na herança (seja quem for que herde), agora ou aos 18, e quem governava espera a resposta, sem interregno. Quem tem cargo vive dele, e o poder também se toma: o golpe, o autogolpe, a emenda e a coroa restaurada. Nas vidas sorteadas, nas de origem escolhida e nas gerações das dinastias (com 80 dinastias que nascem na família real ou no Regime):

Sucessões que chegaram a quem tinha 18 anos ou mais: 399 em vida (100,0% com resposta) e 107 na herança (100,0%). De 112 herdeiros que começaram na fila, 70,5% reinaram.

| Jogada | Tentativas | Deram certo | Por estratégia (tentativas nas vidas sorteadas) |
|---|---|---|---|
| Tomar o poder (liderar os quartéis ou financiar os generais) | 35 | 77,1% | primeira 0 · cautelosa 0 · arriscada 0 · aleatoria 1 |
| Fechar o Congresso (o autogolpe de quem é presidente) | 68 | 60,3% | primeira 0 · cautelosa 0 · arriscada 1 · aleatoria 0 |
| Mudar a Constituição para mais um mandato | 2 | 100,0% | primeira 0 · cautelosa 0 · arriscada 0 · aleatoria 0 |
| Restaurar a monarquia no plebiscito | 39 | 35,9% | primeira 0 · cautelosa 0 · arriscada 0 · aleatoria 2 |

| Portão | Situação | Valor |
|---|---|---|
| A coroa passa: toda coroa, Regime ou ilha que chega a quem joga com 18 anos ou mais tem resposta, em vida e na herança (≥ 20 casos de cada) | ✅ | em vida 100,0% de 399 · na herança 100,0% de 107 |
| O poder se toma, e é aposta: golpes e autogolpes são tentados (≥ 20 vezes) e dão certo em 15% a 85% das tentativas | ✅ | 103 tentativas, 66,0% deram certo |

## A rede (missão Ω1)

As pessoas passam a ter identidade: o amor que vai embora vira ex, os irmãos nascem e vivem ao fundo, o colega e o chefe vêm com o trabalho (`docs/auditoria-omega.md`). Nas vidas sorteadas, cada vida tem em média 13,4 pessoas diferentes, 0,30 ex, 1,57 irmãos (0,86 nascidos depois de quem joga) e 4,33 pessoas do trabalho.

| Portão | Situação | Valor |
|---|---|---|
| A rede vive: ≥ 25% das vidas têm um ex e ≥ 60% têm um irmão | ❌ | ex em 25,0% · irmão em 80,0% |
| As pessoas da rede contam a vida: ≥ 3 entradas visíveis por vida com um irmão, um ex, o colega ou o chefe | ✅ | 4,1 entradas por vida, com 13,4 pessoas por vida |
| A mesma pessoa muda de papel: o ex que volta, o colega que vira amigo e o romance do trabalho acontecem (≥ 10 vezes cada) | ✅ | ex que voltou 36 · colega que virou amigo 22 · romance do trabalho 37 |

## Os verbos sociais (missão Ω2)

Quando a resposta é de uma pessoa, ela decide pelo estado e pela memória dela e diz por quê (`decisao.ts`); o empréstimo entre pessoas é uma promissória, com parcela, atraso, quitação e calote (`promissorias.ts`). Nas vidas sorteadas: 18,3 respostas por vida, sim em 45,4%, e 56,9% delas com o porquê apontando um ano anterior.

| Portão | Situação | Valor |
|---|---|---|
| A pessoa decide: ≥ 60% das vidas têm um pedido respondido por alguém, e o sim fica entre 30% e 80% das respostas | ✅ | 65,0% das vidas · 18,3 respostas por vida · sim em 45,4% |
| O porquê cita o passado: ≥ 25% das respostas dizem a lembrança que pesou ("…, aos 31") ou a dívida em aberto | ✅ | 56,9% das respostas |
| O empréstimo entre pessoas acontece e acaba dos dois jeitos: em ≥ 10% das vidas, e dos que acabam, ≥ 50% quitados e ≥ 3% em calote | ✅ | em 40,9% das vidas (19487 empréstimos: 19218 pegos, 269 feitos) · 15220 quitados, 1651 calotes, 4517 parcelas atrasadas |

## Os projetos (missão Ω3)

Quem joga declara o que quer da vida; as etapas são condições do estado, e o fim vai para o livro com o começo de causa (`projetos.ts`). Por projeto, começados / conquistados: sair_das_dividas 1758 / 1442 · casa_propria 3662 / 2209 · ter_um_filho 2382 / 1892 · negocio_proprio 6929 / 55 · reparar_relacao 270 / 55 · cuidar_da_saude 3260 / 31 · primeiro_milhao 3327 / 2613 · casar 1065 / 741 · diploma 3258 / 521 · estrela 628 / 233 · imperio 865 / 31 · presidencia 1363 / 39 · familia_grande 689 / 324 · amor_da_vida 745 / 310 · fortuna 1058 / 103 · lugar_no_mundo 978 / 999 · volta_ao_mundo 1221 / 371 · os_netos 265 / 81.

| Portão | Situação | Valor |
|---|---|---|
| Os planos existem: ≥ 40% das vidas começam um plano | ✅ | 74,6% das vidas · 3,37 planos por vida |
| Os planos acabam dos dois jeitos: dos que acabam, as conquistas ficam entre 20% e 80% | ✅ | 12050 conquistas, 24710 prazos vencidos, 6314 desistências, 93 sem tempo (conquista em 27,9%) |
| Todo plano acontece: cada um é começado e conquistado em alguma vida | ✅ | 18 de 18 |

## Os segredos (missão Ω4)

Quem joga esconde coisas de alguém; quem sabe pode contar pelos círculos (a família e o par, os amigos, os ex, o trabalho), e a notícia que chega ao alvo vira revelação, com quem contou e a causa (`segredos.ts`). Por tema, nascidos / contados ao alvo: caso 79 / 17 · divida 66 / 6 · festa 783 / 13 · esquema 594 / 132.

| Portão | Situação | Valor |
|---|---|---|
| Os segredos existem: ≥ 15% das vidas guardam um | ❌ | 14,6% das vidas · 0,15 por vida |
| A notícia corre: um boato (alguém que soube pela boca de outro) para cada 4 segredos ou mais | ✅ | 483 boatos para 1522 segredos · 168 chegaram a quem não devia · 142 chantagens |
| Os segredos acabam de todo jeito: contados, descobertos, confessados e calados, cada um em ≥ 5% dos que acabam | ✅ | contados 10,9% · descobertos 58,3% · confessados 15,2% · calados 15,6% (de 1372) |
| Todo segredo chega a quem não devia: cada tema nasce e é contado ao alvo em alguma vida | ✅ | 4 de 4 |

## Os capítulos (missão Ω5)

A peneira lê o livro de cada vida e reconhece os arcos com começo e fim, que a linha do tempo e o cartão mostram (`capitulos.ts`).

| Portão | Situação | Valor |
|---|---|---|
| A vida tem capítulos: ≥ 50% das vidas têm um arco reconhecido no livro | ✅ | 70,4% das vidas · 1,54 por vida · 19,1% com dois tipos ou mais |
| Todo tipo de capítulo acontece (o plano, o segredo, a volta, o calote, o favor e as pazes) | ✅ | plano 12143 · segredo 1158 · volta 34 · calote 1651 · favor 381 · pazes 35 |

## O caminho e o ritmo (missão Ω6)

A variedade das vidas medida pela estrutura causal (as causas dos pontos de virada e os capítulos, ao lado da assinatura do destino), os elos de causa distintos e o ritmo: depois de um ano pesado, as histórias leves ganham a vez (`diretor.ts › ritmoDoAno`).

| Portão | Situação | Valor |
|---|---|---|
| O caminho varia mais que o destino: as assinaturas do caminho (as causas dos pontos de virada, com a escolha, os capítulos e o arco do sonho) passam as do destino | ✅ | caminho 829 (sem o arco do sonho, 590) · destino 555 por 1.000 vidas · 55,6 elos causais por vida, 3233 distintos no túnel |
| A vida respira: depois de um ano pesado, o seguinte também é pesado em ≤ 10% das vezes | ✅ | 5,5% de 44425 anos pesados |

## O capitalismo com rosto (bloco H6)

A concorrente da empresa que quem joga cuida de perto tem nome e dono, e o gestor que chega com a empresa grande propõe a jogada do ano pelo jeito dele (diretoria.ts). Avisos do gestor que tinha razão: 34; gestores que foram para a concorrência: 0.

| Portão | Situação | Valor |
|---|---|---|
| A concorrência tem rosto: ≥ 60% de quem abre empresa conhece a rival pelo nome | ✅ | 100,0% |
| O rival que já era da vida (um ex, um amigo) existe: ≥ 1% de quem abre empresa | ✅ | 1,86% |
| O gestor chega em 15% a 40% das vidas com empresa | ✅ | 22,4% |
| Das propostas do gestor, as seguidas ficam entre 30% e 70% | ✅ | 52,3% de 2408 |
| Seguir o gestor não domina: o patrimônio mediano de quem mais seguiu fica abaixo de 1,5 vez o de quem mais recusou | ✅ | R$ 48 milhões contra R$ 51 milhões (242 e 222 vidas) |

## O capitalismo vivo (missão Capitalismo vivo)

Nos setores em que o grupo produz, a concorrência é feita de empresas de verdade (concorrentes.ts), que rodam o mesmo negócio e decidem sozinhas. Vidas com concorrente de verdade: 64,1%; concorrentes que quebraram: 1317; compras que preservaram a comprada: 1715 (o Cade: livre 1715). Filiais lá fora: 259. A diretoria com carta branca, sozinha (I-178): 6201 unidades construídas, 155 filiais lá fora e 64 concorrentes compradas. A dupla do valor (I-179 a I-181): contratada em 62 vidas, dirigiu 641 anos; as CEOs pediram e levaram 22 vezes e ouviram não 223; 179 negócios comprados na baixa, 57 vendidos; o caixa aplicado rendeu R$ 24 bilhões. Unidades construídas pela folha: 440; anos com decisão de conselho: 22831; lançamentos de produto: 10838; campanha paga à mídia do grupo: R$ 158 bilhões. O peso do grupo no PIB, pelo valor adicionado, entre as vidas que pesaram: mediana 0,0400%, máximo 0,87%.

## O mundo à vista (I-170 a I-173)

Todo jogador vê o próprio lugar no país (lugar.ts): a linha do nascimento e, a partir dos 18, a faixa nova, a queda com causa e a volta. Vidas com alguma linha do lugar ou do grupo depois do nascimento: 76,7%; linhas por vida: 1,77 (douradas: 0,52).

| Nasceu em ↓ · terminou em → | a metade de baixo | a metade de cima (até os 10%) | o 1% e acima |
|---|---|---|---|
| a metade de baixo (3238 vidas) | 5,5% | 56,1% | 38,4% |
| a metade de cima (até os 10%) (4506 vidas) | 2,9% | 52,4% | 44,7% |
| o 1% e acima (2256 vidas) | 0,3% | 22,1% | 77,6% |

Os grandes do país (I-173): a pessoa mais rica e a maior empresa trocaram de lugar, com notícia, 1,74 vezes por vida.

Vidas que chegaram a cada marco: milesimo do mercado 132 · grupo mil 106 · grupo la fora 89 · entre os mais ricos 36 · grupo dez mil 31 · centesimo do mercado 31 · grupo cem mil 11 · o mais rico do pais 8 · entre as maiores 5 · grupo um milhao 1.

## O sonho da vida (bloco S1)

Aos 15, a pergunta do que quer da vida (a estrela, o império, o topo do país); no primeiro namoro sério, a do amor (a casa cheia, o amor para a vida toda). Cada sonho é um projeto com cenas próprias e um fim que o cartão conta.

| Portão | Situação | Valor |
|---|---|---|
| Quase toda vida sonha: ≥ 60% das vidas que chegam aos 20 têm um sonho | ✅ | 90,9% |
| O sonho não é garantido: dos sonhos que acabaram, os realizados ficam entre 10% e 70% | ✅ | 17,6% de 14166 |
| Todo sonho se realiza em alguma vida | ✅ | 9 de 9 (amor_da_vida 310, estrela 233, familia_grande 324, fortuna 103, imperio 31, lugar_no_mundo 999, os_netos 81, presidencia 39, volta_ao_mundo 371) |

## O segundo ato (bloco S2)

O sonho realizado traz o dia do sonho (a cena do topo); o fim de qualquer sonho traz, no ano seguinte, a pergunta do que vem depois; e a segunda metade da vida tem sonhos próprios (a fortuna, o lugar no mundo, a volta ao mundo, os netos).

| Portão | Situação | Valor |
|---|---|---|
| O dia do sonho chega: ≥ 95% dos sonhos realizados (os que têm a cena) vivem o dia do sonho | ✅ | 98,4% de 937 |
| Depois do sonho, a pergunta: ≥ 50% dos sonhos que acabaram chegam ao "e agora?" ou ao "sonho que ficou" | ✅ | 85,2% de 14166 |
| A segunda metade tem direção: ≥ 50% dos anos dos 50 em diante com um sonho de pé (eram 30%) | ✅ | 51,8% |

## O sonho que passa adiante (bloco S3)

O sonho que não veio pode ser contado a quem vem depois: o filho mais velho o carrega, e quem continua a história começa a vida com ele de pé. Medido nas gerações das dinastias.

| Portão | Situação | Valor |
|---|---|---|
| O sonho passa adiante: alguma geração herdeira começa a vida com o sonho de quem veio antes (≥ 2% das herdeiras) | ✅ | 43,5% de 377 gerações herdeiras (7 gerações passaram um sonho adiante) |
| O sonho herdado se realiza em alguma vida | ✅ | 19 de 164 |

## A sorte grande e o efeito borboleta (bloco S4)

A oportunidade depende do sonho e do caminho percorrido. A oficina e a repórter só voltam por uma escolha. O menu e o cartão mostram até três histórias distintas de três a cinco cenas ligadas pelo livro.

| Portão | Situação | Valor |
|---|---|---|
| A sorte grande aparece e chega no máximo uma vez por vida | ✅ | 1132 vidas, 0 com repetição |
| Toda volta aponta a oportunidade que a causou | ✅ | 614 de 614 |
| Efeito borboleta em pelo menos 80% das vidas | ✅ | 99,7% (9965 vidas) |

## A cantiga e o bolo de sábado (bloco S5)

Nas dinastias de origem sorteada, o túnel compara o ano e a escolha do anúncio com a abertura da vida seguinte quando quem deu a notícia herda diretamente. A cena espera a criança completar sete anos. A aula depende de uma escolha e do vínculo dois anos depois.

| Portão | Situação | Valor |
|---|---|---|
| O primeiro neto é anunciado no máximo uma vez por vida | ✅ | 0 repetições em 10000 vidas |
| Quem deu a notícia e herdou mantém a criança, o ano e a lembrança | ✅ | 51 de 51 passagens |
| As duas lembranças voltam e alguém ensina o que aprendeu | ✅ | 27 cantigas, 22 receitas, 43 aulas |

## De quem é a receita? (bloco S6)

Nas vidas de origem sorteada, a banca e o café do bairro precisam apontar para a aula do mesmo filho. Uma cobrança de autoria precisa apontar para quem tomou o crédito na placa ou na foto.

| Portão | Situação | Valor |
|---|---|---|
| Há convites aceitos e recusados | ✅ | 2893 aceites, 1104 recusas |
| Os filhos dão os dois destinos à receita | ✅ | 582 bancas, 831 cafés |
| As iniciativas e as cobranças têm a origem, a pessoa e o intervalo corretos | ✅ | 77 cobranças, 0 erros |
| Pedir desculpas pode dar certo ou não | ✅ | 33 perdões, 6 recusas |

## A bolsa de verdade (bloco H7)

A empresa na bolsa emite ações (o dinheiro vai para o caixa e a parte de quem joga encolhe), recompra a maioria e toma a concorrente numa oferta hostil, sem pedir ao dono; sem a maioria, alguém pode comprar o controle dela.

| Portão | Situação | Valor |
|---|---|---|
| A oferta hostil acontece: ≥ 0,1% das vidas tentam tomar a concorrente na bolsa | ✅ | 0,14% |
| A oferta hostil nem sempre passa: das ofertas, as que passam ficam entre 30% e 85% | ✅ | 73,1% de 26 |
| Quem perde a maioria na bolsa pode perder a empresa: a oferta contra quem joga acontece (≥ 0,05% das vidas) | ✅ | 0,15% das vidas · recomprou 0, vendeu 0, brigou 20 |
| Emitir ações acontece: ≥ 0,2% das vidas | ✅ | 0,21% (recompras: 0) |

## O ano em etapas (fatia 1.3)

O ano é uma lista de 30 etapas, cada uma com o que lê e escreve declarado (`manifesto.ts › ETAPAS_DO_ANO`); `test/ano.test.ts` joga vidas com um gravador e falha se uma etapa lê ou escreve o que não declarou. Pelas declarações, cada etapa lê o valor deste ano do que uma etapa anterior escreveu, e o do ano passado do que vem depois dela. A CPU é a de uma amostra de 240 vidas rodada sozinha, depois das outras (que rodam em 4 trabalhadores); o livro, o que cada etapa deixa no save, em 1 jogador de cada 10.

| Etapa | CPU por vida | Da CPU | Livro por vida | Lê deste ano, de | Lê do ano passado, de |
|---|---|---|---|---|---|
| exterior (o mundo lá fora: a economia de cada país, a relação, sanções e acordos) | 1,97 ms | 1,4% | 32,7 KB | — | guerra, pais, moeda, pesquisa, empresa, frentes, poder, coroa, iniciativas, diretor |
| guerra (a defesa: o armamento encomendado chega, e a guerra começa, segue ou acaba) | 0,51 ms | 0,4% | 0,0 KB | exterior | pais, moeda, pesquisa, empresa, frentes, personagens, poder, coroa, iniciativas, diretor |
| pais (o país: as estatísticas, a eleição, quem governa, a fase do ciclo e o calote) | 5,14 ms | 3,6% | 64,8 KB | exterior, guerra | moeda, pesquisa, economia, empresa, frentes, bens, tesouro, dividas, promissorias, personagens, poder, coroa, regras, iniciativas, diretor |
| moeda (o dinheiro: a inflação que vai para quem emitiu, o caixa do governo, o câmbio, o crédito dos bancos e a emissão do Banco Central) | 0,52 ms | 0,4% | 31,6 KB | guerra, pais | empresa, frentes, bens, tesouro, dividas, personagens, regras, iniciativas, diretor |
| setores (os mercados de cada setor: a obra que fica pronta, a procura do ano e o preço que decide a obra do ano que vem) | 1,68 ms | 1,2% | 92,5 KB | pais | empresa, iniciativas, diretor |
| pesquisa (a pesquisa: a tecnologia do país vira descoberta (a cura, o satélite, a patente) ou fuga de cérebros) | 0,19 ms | 0,1% | 0,5 KB | guerra, pais | empresa, frentes, poder, coroa, iniciativas, diretor |
| mercado (o mercado do ano: quanto cada classe de investimento rendeu) | 0,51 ms | 0,4% | 18,6 KB | pais | iniciativas, diretor |
| economia (a economia de quem joga: inflação, juros, salário, imposto, gastos) | 1,68 ms | 1,2% | 29,2 KB | pais, mercado | empresa, frentes, bens, tesouro, dividas, promissorias, personagens, trabalho, carreira, poder, coroa, iniciativas, diretor |
| empresa (as empresas: o negócio do ano (vendas, custos, imposto, caixa, dividendos, obra), os empregos da cidade e a quebra) | 9,56 ms | 6,7% | 54,6 KB | tudo o que veio antes | frentes, bens, tesouro, dividas, promissorias, privacao, corpo, personagens, trabalho, carreira, poder, coroa, padrao, projetos, segredos, lugar, regras, morte, amor, iniciativas, diretor |
| frentes (as frentes: o bônus de quem é dono, a pesquisa, as operações lá fora, o espaço, os ministérios, as licitações e os planos das pessoas) | 8,79 ms | 6,2% | 17,6 KB | tudo o que veio antes | bens, tesouro, dividas, promissorias, privacao, corpo, personagens, trabalho, carreira, poder, coroa, padrao, projetos, segredos, lugar, regras, morte, amor, iniciativas, diretor |
| bens (os bens: valor, manutenção, aluguel e o financiamento) | 1,25 ms | 0,9% | 15,9 KB | pais, moeda, mercado, economia, empresa, frentes | tesouro, dividas, promissorias, personagens, trabalho, carreira, poder, coroa, regras, iniciativas, diretor |
| tesouro (os títulos do Tesouro: o cupom do ano e o que venceu) | 0,30 ms | 0,2% | 2,9 KB | pais, moeda, economia, empresa, frentes, bens | dividas, promissorias, personagens, regras, iniciativas, diretor |
| dividas (as dívidas: a parcela do acordo, o limite, o que caduca e o nome) | 0,35 ms | 0,2% | 0,2 KB | pais, moeda, economia, empresa, frentes, bens, tesouro | promissorias, personagens, trabalho, carreira, poder, coroa, regras, iniciativas, diretor |
| promissorias (os empréstimos entre pessoas: a parcela, o atraso que magoa, a quitação e o calote) | 0,35 ms | 0,2% | 2,4 KB | pais, economia, empresa, frentes, bens, tesouro, dividas | personagens, segredos, iniciativas, diretor |
| privacao (a privação: o buraco que nem o crédito cobriu) | 0,05 ms | 0,0% | 0,0 KB | economia, empresa | corpo, personagens, projetos, iniciativas, diretor |
| corpo (o corpo e o humor de quem joga: idade, escola, marcas, dívida pesada, conforto) | 1,64 ms | 1,2% | 21,7 KB | guerra, pais, pesquisa, economia, empresa, frentes, bens, tesouro, dividas, promissorias, privacao | personagens, trabalho, carreira, poder, coroa, projetos, lugar, morte, iniciativas, diretor |
| personagens (a família e os amigos: saúde, vínculo, dinheiro, trabalho, morte) | 4,41 ms | 3,1% | 78,7 KB | exterior, guerra, pais, moeda, setores, pesquisa, mercado, economia, empresa, frentes, bens, tesouro, dividas, promissorias, privacao, corpo | trabalho, carreira, poder, coroa, projetos, segredos, lugar, regras, morte, iniciativas, diretor |
| trabalho (o trabalho de quem joga: salário e demissão) | 0,21 ms | 0,1% | 1,4 KB | pais, setores, pesquisa, economia, empresa, frentes, bens, tesouro, dividas, promissorias, personagens | carreira, poder, coroa, morte, iniciativas, diretor |
| carreira (a carreira: promoção, fama e o fim da carreira) | 0,34 ms | 0,2% | 2,0 KB | guerra, pais, pesquisa, empresa, frentes, bens, promissorias, corpo, personagens, trabalho | poder, coroa, projetos, morte, iniciativas, diretor |
| poder (o poder: influência, popularidade, mandato e queda) | 1,58 ms | 1,1% | 4,9 KB | guerra, pais, pesquisa, economia, empresa, frentes, bens, tesouro, dividas, promissorias, personagens, trabalho, carreira | coroa, morte, iniciativas, diretor |
| coroa (a coroa: a ilha anda e quem tem coroa recebe a dotação da forma) | 0,12 ms | 0,1% | 0,0 KB | guerra, pais, pesquisa, empresa, frentes, trabalho, carreira, poder | iniciativas, diretor |
| padrao (o padrão de vida: a conta que chega quando a reserva acaba) | 0,04 ms | 0,0% | 0,0 KB | pais, economia, empresa, bens, tesouro, dividas, promissorias, personagens | iniciativas, diretor |
| projetos (os projetos: a meta alcançada vira conquista, o prazo passado vira fracasso) | 1,47 ms | 1,0% | 2,4 KB | tudo o que veio antes | segredos, lugar, regras, morte, amor, iniciativas, diretor |
| segredos (os segredos: quem sabe pode contar, e a notícia que chega ao alvo agenda a revelação) | 1,95 ms | 1,4% | 0,0 KB | tudo o que veio antes | lugar, regras, morte, amor, iniciativas, diretor |
| lugar (o lugar no país e os marcos do grupo: a faixa nova, a volta e a queda, com o porquê) | 3,62 ms | 2,5% | 1,5 KB | exterior, guerra, pais, moeda, setores, pesquisa, mercado, economia, empresa, frentes, bens, tesouro, dividas, promissorias, personagens, projetos, segredos | morte, iniciativas, diretor |
| regras (fecha as regras do ano numa entrada invisível do livro) | 3,30 ms | 2,3% | 17,7 KB | pais, moeda, setores, empresa, frentes, bens, tesouro, dividas, privacao, corpo, personagens, projetos | morte, iniciativas, diretor |
| morte (a morte: a do corpo e a da violência) | 0,73 ms | 0,5% | 0,4 KB | guerra, pais, pesquisa, economia, empresa, frentes, bens, tesouro, dividas, promissorias, privacao, corpo, personagens, trabalho, carreira, poder, coroa, projetos, lugar | iniciativas, diretor |
| amor (o amor que aparece e o namoro que esfria) | 0,09 ms | 0,1% | 0,0 KB | empresa, frentes, promissorias, corpo, personagens | iniciativas, diretor |
| iniciativas (o que os personagens resolvem fazer (o conteúdo)) | 20,35 ms | 14,3% | 2,2 KB | tudo o que veio antes | diretor |
| diretor (o storylet do ano, o agendado ou a linha curta (o conteúdo)) | 17,42 ms | 12,3% | 1,3 KB | tudo o que veio antes | — |
| fora das etapas (nascer, escolher, agir, operar e os robôs) | 52,02 ms | 36,6% | — | — | — |

O save de uma vida (amostra de 1040): mediana 577 KB, p90 723 KB, máximo 1231 KB; o livro é 97,2% dele. A vida de quem herda começa um livro novo, então o save de uma dinastia é o da geração que está viva.

| Portão | Situação | Valor |
|---|---|---|
| O save de uma vida cabe no orçamento: o maior da amostra ≤ 1 MB | ❌ | 1231 KB (mediana 577 KB, 1040 vidas) |
| A CPU por vida não passa de +10% da fatia 1.2 sem decisão registrada | ❌ | 142,12 ms (base 43,74 ms, teto 48,11 ms) |

## Os filhos (fatia 1.4a)

Um filho novo não toma o lugar de outro: cada um tem id próprio (`filho`, `filho2`…), vive o ano, e o conteúdo escrito para "filho" vale para qualquer um. Sem testamento, a herança se divide entre os filhos vivos.

| Filhos por vida | Nenhum | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Vidas | 59,0% | 23,9% | 13,4% | 3,5% | 0,2% |

Entre as vidas com filhos (41,0%), a média é de 1,51 filhos.

| Portão | Situação | Valor |
|---|---|---|
| Família de mais de um filho acontece, sem virar regra: entre 5% e 40% das vidas | ✅ | 17,1% |
| Herança dividida entre irmãos acontece: de quem tem filho para continuar, entre 5% e 50% tem irmãos | ✅ | 19,4% |

## Portões do incremento 1

| Portão | Situação | Valor |
|---|---|---|
| Saturação V5 ≤ 80% | ✅ | 50,5% (base 94,5%) |
| Assinaturas ≥ 1,5× a linha de base | ✅ | 897 (base 563, alvo 845) |
| Desvio da felicidade ≥ 1,3× a linha de base | ✅ | 9,70 (base 5,73, alvo 7,45) |
| Toques por vida ≤ 480 (subiu no incremento 4: três ações escolhidas por ano) | ❌ | 512,3 (base 110,8, teto 480) |

## Portões do incremento 2

| Portão | Situação | Valor |
|---|---|---|
| O mundo nos pontos de virada ≥ 2× (o mundo reage) | ✅ | 10,5% (base 2,9%, alvo 5,8%) |
| Do quintil mais pobre ao mais rico ≥ 1,5× | ✅ | 14,4% (base 3,0%, alvo 4,5%) |
| Do quintil mais rico ao mais pobre ≥ a linha de base (era 1,5× até o incremento 2) | ❌ | 2,8% (base 3,0%) |
| Mobilidade nem determinista nem aleatória (Spearman entre 0,3 e 0,7) | ✅ | 0,33 |
| Saturação V20 ≤ 95% | ✅ | 85,6% (base 95,9%) |
| Assinaturas sem regressão | ✅ | 897 (base 893) |
| CPU por vida ≤ 30 ms | ❌ | 142,12 ms (base 14,5 ms) |

## Portões do incremento 3

| Portão | Situação | Valor |
|---|---|---|
| Herdeiro possível em ≥ 40% das vidas (a dinastia é comum, não rara) | ✅ | 85,0% |
| Dinastias que chegam à 3ª geração ≥ 25% | ✅ | 58,9% (168 dinastias, média de 3,2 gerações) |
| A herança importa sem decidir tudo (Spearman entre gerações entre 0,3 e 0,8) | ❌ | 0,90 (377 heranças) |
| O perfil importa: em 30 anos, o arrojado rende mais na mediana e perde mais no pior caso (laboratório de R$ 100 mil) | ✅ | mediana R$ 274 mil / R$ 379 mil / R$ 688 mil; p10 R$ 227 mil / R$ 183 mil / R$ 128 mil |
| Sem teto de milhões: ≥ 0,5% de quem nasce sem fortuna passa de R$ 100 milhões | ✅ | 2,87% (p99 R$ 272 milhões, maior R$ 5,6 bilhões) |
| Bilionário feito existe e é raro: entre 0,02% e 1% de quem nasce sem fortuna | ✅ | 0,13% |
| Empresa tem risco de verdade: quebram entre 15% e 55% de quem abre | ✅ | 35,8% de 64,1% das vidas que abriram empresa |
| Anos adultos sem acontecimento ≤ 20% (era 30%) | ✅ | 13,0% |
| Saturação V20 sem regressão (≤ 95%) | ✅ | 85,6% |
| Assinaturas sem regressão (≥ 918) | ❌ | 897 |
| Toques por vida ≤ 480 (três ações escolhidas por ano, cada uma em dois toques) | ❌ | 512,3 |
| CPU por vida ≤ 30 ms | ❌ | 142,12 ms |

## Portões do incremento 5 (brincar de deus)

504 vidas que nascem bilionárias ou trilionárias (63 por classe e estratégia), além das sorteadas e das dinastias.

| Portão | Situação | Valor |
|---|---|---|
| Toda jogada acontece em alguma vida | ✅ | 26 de 26 |
| Quem nasce com fortuna brinca de deus: ≥ 60% das vidas fazem uma jogada | ✅ | 95,8% (10,8 jogadas por vida, 378 vidas) |
| O mundo responde: ≥ 50% das jogadas causam um acontecimento depois | ✅ | 76,5% de 4066 jogadas |

- **Jogadas mais feitas pelos robôs:** Patrocinar o Carnaval (354), A festa do século (342), Inventar um desafio (332), Testar uma ideia no bairro (332), Testar um jeito de morar (307), Guardar o que se perde (288), Um conselho que diz não (241), Uma estátua sua (218), Pix para a cidade inteira (211), Um mural de problemas (146), Uma equipe para desmontar (141), Bancar um presidente (132), Bancar quem quer sair (131), Tornar-se dispensável (128), Uma fundação com seu nome (114), Pagar a cura de uma doença (101), Tomar o poder (100), Trazer a Copa do Mundo (97), Um programa espacial (77), Ficar no poder (74), Comprar a estatal (49), Fundar uma cidade (46), Restaurar a monarquia (40), Salvar o país da crise (29), Fundar um país (24), Uma colônia em Marte (12).
- **Mortes numa jogada (a caminho da Lua ou de Marte):** 3 de 504 vidas.

## Portões do incremento 6 (quem manda na empresa e o porquê)

| Portão | Situação | Valor |
|---|---|---|
| Quem manda é decisão: ≥ 30% de quem morre com empresa de R$ 1 milhão mudou a dependência numa escolha | ✅ | 37,7% de 1969 vidas |
| As duas histórias existem: entre quem morre com empresa de R$ 15 milhões, ≥ 10% delegou (dependência ≤ 30) e ≥ 10% centralizou (≥ 60) | ✅ | 30,3% delegaram, 60,2% centralizaram (613 vidas) |
| O porquê à vista: ≥ 20% dos acontecimentos mostram a causa de um ano anterior | ✅ | 41,1% (56,0 por vida) |

- **Jogadas na empresa mais feitas pelos robôs:** Um conselho que diz não (823), Bancar quem quer sair (421), Um mural de problemas (372), Uma equipe para desmontar (350), Tornar-se dispensável (320).
- **Na morte de quem manda:** a empresa perde em média 25,3% do valor; dependência p10 / mediana / p90: 5 / 80 / 80.

## Portões do incremento 7 (as crises acabam, a vida começa sua)

| Portão | Situação | Valor |
|---|---|---|
| Toda crise acaba: 99% duram até 8 anos | ✅ | mediana 2, p99 8, maior 15 anos (14384 crises) |
| Cada vida começa diferente: ≥ 800 começos distintos por 1.000 vidas (histórias até os 6 anos, com a escolha) | ✅ | 985 |
| Decidir desde cedo: ≥ 80% das vidas têm 2 decisões ou mais antes dos 5 anos | ✅ | 100,0% |
| A infância volta: ≥ 30% das vidas têm algo dos 5 aos 12 causado pelos anos até os 4 | ✅ | 51,7% |

## Portões do incremento 8 (o país vivo)

| Portão | Situação | Valor |
|---|---|---|
| As fases têm o tamanho de um Brasil que envelhece: normal 45–72%, aquecida 15–30%, recessão 7–22%, crise 1–8% dos anos | ✅ | 52,0% / 24,9% / 18,0% / 5,0% |
| O país não pisca: até 18 viradas de fase a cada 70 anos | ✅ | 17,7 |
| Os governos se alternam: cada bloco governa de 12% a 40% dos anos, com 2 trocas ou mais por vida | ✅ | a frente popular 16,5%, o bloco liberal 13,2%, a aliança da ordem 14,1%, o centrão 14,6%, a corrente verde 12,7%, o bloco do trabalho 14,8%, a coalizão dos costumes 14,0%; 8,4 trocas por vida |
| A política muda o país: as 4 direções certas | ✅ | ✓ pobreza menor com a frente popular que com o bloco liberal (17,4% × 31,4%); ✓ violência menor com a aliança da ordem que com o bloco liberal (19,3 × 24,3); ✓ crescimento maior com o bloco liberal que com a frente popular (1,45% × 0,86%); ✓ dívida menor com a aliança da ordem que com o centrão (67% × 81% do PIB) |
| O país pesa no trabalho: com desemprego de 10,5% ou mais, a demissão é ≥ 2× mais provável do que com 6,5% ou menos | ✅ | 3,20% contra 0,73% por ano (41565 e 54354 anos de trabalho) |
| O voto aparece e conta: ≥ 1,5 voto por vida, e ≥ 25% dos votos ajudam a eleger quem ganha | ❌ | 1,43 votos por vida, 22,5% elegeram |
| Quem governa decide: no poder, a dívida sobe mais com a populista (arriscada) do que com a responsável (cautelosa), e ≥ 80% de quem governa reforma | ✅ | 2,16 × 0,83 pontos do PIB por ano (151 e 156 governos); 94,9% reformaram |
| A violência do país mata, e pouco: entre 0,5% e 6% das vidas | ✅ | 4,0% |

| Governo | Anos | Crescimento | Desemprego | Inflação | Dívida | Pobreza | Violência | Saúde | Educação | Aprovação |
|---|---|---|---|---|---|---|---|---|---|---|
| a frente popular | 126.566 | 0,9% | 8,2% | 5,1% | 79% | 17,4% | 17,2 | 58 | 57 | 53% |
| o bloco do trabalho | 113.418 | 1,2% | 8,5% | 5,1% | 79% | 21,9% | 20,8 | 47 | 50 | 54% |
| o centrão | 111.832 | 1,3% | 8,4% | 4,9% | 81% | 24,8% | 21,3 | 50 | 50 | 56% |
| a aliança da ordem | 108.324 | 0,7% | 8,5% | 5,5% | 67% | 29,3% | 19,3 | 50 | 43 | 52% |
| a coalizão dos costumes | 107.321 | 1,0% | 8,5% | 4,9% | 73% | 24,9% | 18,5 | 46 | 43 | 54% |
| o bloco liberal | 101.296 | 1,4% | 8,6% | 3,2% | 71% | 31,4% | 24,3 | 39 | 49 | 48% |
| a corrente verde | 97.337 | 1,0% | 8,1% | 4,9% | 65% | 24,6% | 21,1 | 53 | 55 | 47% |
| quem joga | 13.164 | 0,7% | 8,6% | 6,9% | 70% | 25,3% | 18,2 | 52 | 50 | 50% |
| o regime | 5.973 | 1,0% | 9,2% | 10,2% | 20% | 34,7% | 21,1 | 31 | 34 | 41% |

## Portões do incremento 9 (o grupo de empresas)

| Portão | Situação | Valor |
|---|---|---|
| O grupo existe: ≥ 10% de quem tem empresa chega a ter duas ou mais de uma vez | ✅ | 27,1% de 7398 vidas com empresa |
| Fundir e abrir o capital acontecem: ≥ 2% de quem tem empresa funde e ≥ 2% vai para a bolsa | ✅ | 4,3% fundiram, 2,9% abriram o capital |
| Centenas de subsidiárias são possíveis: um grupo de R$ 10 bilhões que compra uma concorrente por ano chega a 100 em até 10 anos | ❌ | nunca (26); nas vidas jogadas, o maior grupo teve 1467 (p99 105) |
| A mesa pesa: com várias empresas dependendo de quem tem talento, cada uma perde ≥ 0,5 ponto de tração | ✅ | 1,12 ponto em média (50928 empresas-ano) |
| Na bolsa, o valor anda com o mercado: a correlação do crescimento com o humor da bolsa é ≥ 0,2 maior que a das fechadas | ✅ | 0,23 na bolsa (4398 empresas-ano) × 0,00 fechadas (190202) |

## Portões do incremento 10 (o mundo lá fora)

| Portão | Situação | Valor |
|---|---|---|
| A crise lá fora chega aqui: ≥ 10% das viradas para recessão ou crise apontam a crise de um país de fora como causa | ✅ | 36,6% de 62548 viradas |
| O dólar anda e volta: p90 ≥ 1,3× o p10, com a mediana entre R$ 4 e R$ 6 | ✅ | p10 R$ 4,07 · mediana R$ 5,01 · p90 R$ 6,21 |
| O dólar pesa na inflação: nos anos em que ele sobe 10% ou mais, a inflação é ≥ 1 ponto maior do que nos anos em que cai 10% ou mais | ✅ | 6,3% × 3,9% |
| O dólar divide os setores: na alta do dólar, a empresa do agro cresce mais e a do comércio menos | ✅ | 0,43 no agro (4895 empresas-ano) × -0,44 no comércio (22629), por ponto de alta |
| Sanções e acordos acontecem e acabam: sanção em 5% a 40% das vidas, acordo em ≥ 30%, e ≥ 90% das sanções acabam em até 15 anos | ❌ | sanção em 41,2%, acordo em 60,5%; 94,6% das sanções acabam em até 15 anos (mediana 4, p90 10) |
| Toda sanção tem um porquê: ≥ 80% apontam a decisão que esfriou a relação (a posse de um governo, a tarifa, o ato de quem governa, uma escolha) | ✅ | 84,8% de 6880 sanções |
| Alinhar-se tem preço e abrir tem prêmio: as 2 direções certas | ✅ | ✓ a OCX sanciona mais com a aliança da ordem (amiga da rival dela) que com a frente popular (amiga dela) (2,25% × 0,12% por ano); ✓ mais acordos com a fronteira aberta (bloco liberal) que fechada (aliança da ordem) (1,55% × 0,19% por ano) |
| Quem governa decide lá fora: ≥ 50% de quem governa faz um ato, e romper traz sanção em até 5 anos em ≥ 30% dos casos, a visita de Estado em ≤ 5% | ✅ | 71,8% de 394 governos; sanção depois de romper 31,6%, depois da visita 1,2% (laboratório de 250 governos) |

| Governo | Anos | Sanções que começaram (por ano) | Acordos que começaram (por ano) |
|---|---|---|---|
| a frente popular | 126.566 | 0,17% | 2,94% |
| o bloco do trabalho | 113.418 | 0,27% | 0,82% |
| o centrão | 111.832 | 0,17% | 0,29% |
| a aliança da ordem | 108.324 | 2,29% | 0,19% |
| a coalizão dos costumes | 107.321 | 1,90% | 0,30% |
| o bloco liberal | 101.296 | 0,60% | 1,55% |
| a corrente verde | 97.337 | 0,19% | 2,52% |
| quem joga | 13.164 | 2,82% | 3,33% |
| o regime | 5.973 | 8,10% | 0,00% |

## Portões do bloco A (o país em números)

| Portão | Situação | Valor |
|---|---|---|
| Os números do país são plausíveis no fim da vida: IDH mediano entre 0,75 e 0,95, Gini mediano entre 0,42 e 0,6 e população mediana entre 150 e 230 milhões | ✅ | IDH 0,809, Gini 0,520, população 191 milhões |
| O país termina diferente de vida para vida: p90 − p10 ≥ 0,03 no IDH e no Gini | ✅ | IDH 0,773–0,853, Gini 0,473–0,564 |
| Os números viram história: cada uma das 5 histórias do país em números aparece em ≥ 2% das vidas | ❌ | pib_recorde 1,7% · desigualdade_no_jornal 3,8% · idh_muito_alto 4,3% · idh_em_queda 4,3% · pais_envelhece 7,7% |

| No fim da vida | p10 | mediana | p90 |
|---|---|---|---|
| IDH | 0,773 | 0,809 | 0,853 |
| Desigualdade (Gini) | 0,473 | 0,520 | 0,564 |
| População (milhões) | 180 | 191 | 202 |
| PIB per capita | R$ 87 mil | R$ 128 mil | R$ 185 mil |

## Life simulator

| Métrica | Valor |
|---|---|
| Saturação V5 / V20 (instâncias já vistas em vidas anteriores) | 50,5% / 85,6% |
| Saturação V5 contando as narrativas de regra (adoeceu, perdeu o emprego…) | 60,7% |
| Efeito da memória (aleatória, V5 sem → com memória) | 56,6% → 46,4% |
| Assinaturas de vida distintas por 1.000 vidas (sem a origem) | 897 (555) |
| Mobilidade: mesmo quintil da origem ao fim | 27,4% |
| Mobilidade: correlação de postos origem × fim (Spearman) | 0,33 |
| Do quintil mais pobre ao mais rico / do mais rico ao mais pobre | 14,4% / 2,8% |
| Patrimônio p90/p10 | 308,9× (p10 R$ 209 mil, p90 R$ 64 milhões) |
| Desvio-padrão da felicidade média da vida | 9,70 |
| Vidas com patrimônio negativo ao morrer | 0,9% |
| Mudanças de estado causadas pelo jogador | 43,6% |
| Toques por vida | 512,3 |
| Tempo de CPU por vida | 142,12 ms |
| Ações (fichas usadas) por vida | 155,8 |
| Mortes na família por vida | 5,0 |
| Pontos de virada que vêm do mundo (não do jogador) | 10,5% |

### Dinheiro e dinastia

| Métrica | Valor |
|---|---|
| Operações na carteira por vida (aplicar, resgatar, trocar o perfil) | 44,6 |
| Vidas que terminam com alguém para continuar a história | 85,0% (filho ou filha 37,9%, sobrinho ou sobrinha 45,5%, o par 0,7%, o amigo 0,9%) |
| Dinastias: gerações em média / chegam à 3ª / chegam à 5ª | 3,2 / 58,9% / 35,1% |
| Idade de quem herda ao começar (mediana) / herança mediana | 39 anos / R$ 4,8 milhões |
| Mobilidade entre gerações (Spearman, patrimônio de quem morreu × do herdeiro) | 0,90 |

### Empresa e riqueza

| Métrica | Valor |
|---|---|
| Vidas que abriram empresa (pela folha ou por um storylet) | 64,1% |
| Entre quem abriu: quebrou / vendeu | 35,8% / 27,1% |
| Quem nasce sem fortuna (classes 0 a 3, 7069 vidas): mediana / p90 / p99 / maior | R$ 1,8 milhão / R$ 42 milhões / R$ 272 milhões / R$ 5,6 bilhões |
| Quem nasce sem fortuna e passa de R$ 10 milhões / R$ 100 milhões / R$ 1 bilhão | 30,19% / 2,87% / 0,13% |

### Anos com vida

| Métrica | Valor |
|---|---|
| Anos adultos (18+) sem nenhum acontecimento, só a linha curta | 13,0% |
| Storylets apresentados por vida / ações (fichas usadas) por vida | 63,6 / 155,8 |

Laboratório de perfis: R$ 100 mil por 30 anos, rebalanceados todo ano, nos mesmos 750 sorteios do país para os três perfis:

| Perfil | p10 | Mediana | p90 |
|---|---|---|---|
| conservador | R$ 227 mil | R$ 274 mil | R$ 332 mil |
| moderado | R$ 183 mil | R$ 379 mil | R$ 696 mil |
| arrojado | R$ 128 mil | R$ 688 mil | R$ 3 milhões |

Patrimônio ao morrer por perfil de investidor (estratégia aleatória, perfil sorteado aos 18):

| Perfil | Vidas | p10 | Mediana | p90 |
|---|---|---|---|---|
| conservador | 823 | R$ 179 mil | R$ 2,2 milhões | R$ 33 milhões |
| moderado | 865 | R$ 182 mil | R$ 2,1 milhões | R$ 30 milhões |
| arrojado | 812 | R$ 189 mil | R$ 2,3 milhões | R$ 42 milhões |

Origem escolhida (6 vidas por estratégia e classe, fora das métricas acima):

| Origem | Vidas | Idade média | Patrimônio mediano ao morrer | Felicidade média |
|---|---|---|---|---|
| extrema pobreza | 24 | 71,0 | R$ 1,2 milhão | 73,4 |
| pobre | 104 | 69,5 | R$ 1,8 milhão | 73,4 |
| remediada | 24 | 70,2 | R$ 1,6 milhão | 75,2 |
| media | 64 | 71,8 | R$ 4,1 milhões | 73,1 |
| rica | 64 | 70,3 | R$ 8 milhões | 76,2 |
| muito rica | 144 | 71,9 | R$ 22 milhões | 75,2 |
| bilionaria | 356 | 72,3 | R$ 2,1 bilhões | 75,5 |
| trilionaria | 276 | 71,4 | R$ 551 bilhões | 76,2 |

### O mundo reage

| Métrica | Valor |
|---|---|
| Anos em cada fase do ciclo (normal / economia aquecida / recessão / crise) | 52% / 25% / 18% / 5% |
| Notícias do país por vida | 47,9 |
| Demissões por vida / vindas de uma recessão ou crise | 0,56 / 47,3% |
| Carreiras distintas (setor × jeito de trabalhar) por 1.000 vidas | 24 |
| Setor do último trabalho | serviço público 61% · saúde 13% · serviços 12% · cultura e internet 4% · sem setor 2% · comércio 2% · transporte e entregas 2% · construção 1% · agro 1% · indústria 1% · tecnologia 1% · educação 0% · finanças 0% |

| Vida | 2ª | 3ª | 4ª | 5ª | 10ª | 15ª | 20ª |
|---|---|---|---|---|---|---|---|
| Já visto antes | 22% | 33% | 42% | 51% | 71% | 80% | 86% |

Matriz de mobilidade (linhas: quintil da riqueza da família ao nascer; colunas: quintil do patrimônio ao morrer):

| Origem ↓ / Fim → | Q1 | Q2 | Q3 | Q4 | Q5 |
|---|---|---|---|---|---|
| Q1 | 30% | 21% | 18% | 16% | 14% |
| Q2 | 29% | 22% | 17% | 17% | 14% |
| Q3 | 24% | 24% | 18% | 18% | 15% |
| Q4 | 14% | 22% | 26% | 24% | 14% |
| Q5 | 3% | 9% | 21% | 25% | 42% |

Por classe de origem:

| Classe de origem | Vidas | Idade média | Patrimônio mediano | Felicidade média |
|---|---|---|---|---|
| extrema pobreza | 8% | 70,7 | R$ 1,4 milhão | 72,9 |
| família pobre | 24% | 70,4 | R$ 1,6 milhão | 73,3 |
| família remediada | 20% | 71,4 | R$ 1,7 milhão | 73,5 |
| classe média | 18% | 70,7 | R$ 2,6 milhões | 73,5 |
| família rica | 13% | 70,7 | R$ 5,3 milhões | 73,8 |
| família muito rica | 13% | 71,4 | R$ 20 milhões | 74,5 |
| família bilionária | 3% | 74,9 | R$ 5 bilhões | 76,6 |

## Repetição

- **Dentro de uma vida:** 8,6% das aparições repetem uma instância já vista na mesma vida; pior vida: 28,3%.
- **Texto repetido entre vidas:** 25,6% dos textos de uma vida (eventos, personagens e linhas, já renderizados) são idênticos a algum texto de uma vida anterior.
- **Mais repetidos na mesma vida** (repetições a cada 100 aparições): `namoro` 3,2 · `aposentadoria` 1,6 · `irmao_nasce` 0,5 · `o_sonho_que_ficou` 0,4 · `avo_mesada_escondida#avo` 0,4 · `namoro_esfriou#amor` 0,3

## Dilemas

Medidos em três bolsos de adulto: pobre (R$ 1 mil na conta e R$ 18 mil de renda por ano), típico (R$ 10 mil na conta e R$ 30 mil de renda por ano), rico (R$ 50 milhões na conta e R$ 600 mil de renda por ano). Os storylets que pedem empresa se medem com uma de R$ 1 milhão, inteira de quem joga.

- **Falsos dilemas** (uma opção é melhor ou igual em tudo, com as mesmas consequências futuras): nenhum, nos três bolsos
- **Arriscar nunca compensa** (há opção arriscada, mas a mais segura também tem o maior valor esperado, num estado típico da idade; contam só os storylets com 2 ou mais opções sem condição e alguma com risco, os que a conta olha): pobre 198 de 408 (49%) · típico 197 de 408 (48%) · rico 212 de 408 (52%). Algumas são armadilhas de propósito.
  - No típico: `esporte_depois_da_aula`, `fome_no_fim_do_mes`, `brigas_de_madrugada`, `peito_chiando`, `acidente_em_casa`, `surto_no_bairro`, `crescer_devagar`, `crianca_ansiosa`, `asma_na_educacao_fisica`, `vape_festa`, `apagao_no_morro`, `briga_na_cozinha`, `bet`, `vicio_aposta`, `casamento`, `filho`, `burnout`, `pressao_alta`, `queda`, `luto`, `amor_proposta_fora`, `amor_sempre_trabalhando`, `filho_saude_fragil`, `ex_liga_de_madrugada`, `ex_nas_redes`, `ex_cobra`, `mais_um_filho`, `irmao_mais_velho_defende`, `cobranca_da_magoa`, `chefe_hora_extra`, `chefe_magoado_cobra`, `colega_rouba_ideia`, `romance_no_trabalho`, `colega_de_licenca`, `o_caso_vem_a_tona`, `devedor_some`, `cobranca_do_filho`, `planilha_das_dividas`, `casamento_dos_outros`, `o_primeiro_palco`, `o_video_que_viralizou`, `o_debate_na_tv`, `o_quarto_vazio`, `o_natal_barulhento`, `mais_um_para_a_mesa`, `o_radio_da_cozinha`, `a_convocacao`, `filho_convocado`, `racionamento`, `fabrica_de_municao`, `o_veterano`, `quartel_sem_verba`, `quem_aprendeu_ensina`, `a_volta_do_carrinho`, `o_guiche_fechado`, `a_bateria_disputada`, `a_caixa_de_formas`, `a_foto_da_fila`, `a_vaga_que_ja_foi`, `a_encomenda_grande`, `olimpiada_do_instituto`, `contaram_do_caso`, `a_divida_escondida`, `a_divida_vem_a_tona`, `a_festa_escondida`, `a_foto_da_festa`, `contaram_do_esquema`, `a_auditoria`, `o_neto_no_fim_de_semana`, `sorte_grande_estrela`, `sorte_grande_presidencia`, `a_janela_da_sala`, `a_pasta_dos_filhos`, `o_sapato_que_molha`, `a_carteira_do_fundo`, `a_prova_da_noite`, `a_fila_dos_brinquedos`, `o_convite_da_roda`, `cheiro_da_fabrica`, `domingo_de_folga`, `contrato_por_hora`, `geladeira_vazia`, `bolsa_de_estudos`, `dizimo`, `briga_dos_pais`, `aperto_do_mes`, `recaida_cigarro`, `investimento_furado`, `quarto_dividido`, `briga_por_heranca`, `seca_no_sertao`, `ceu_de_fumaca`, `consorcio`, `crise_de_ansiedade`, `bater_o_pe_com_o_chefe`, `curso_nota_media`, `curso_nota_baixa`, `emprego_saude`, `emprego_tecnologia`, `emprego_engenharia`, `negocio_no_aperto`, `proposta_na_expansao`, `bico_na_expansao`, `fila_do_emprego`, `plantao_lotado`, `black_friday`, `alavancagem`, `negocio_da_familia_quebra`, `hospital_sem_insumo`, `giz_do_proprio_bolso`, `turno_extra_na_fabrica`, `shows_cancelados`, `clinica_particular_contrata`, `ferias_coletivas`, `padrao_aperta`, `piramide_no_grupo`, `fiador`, `fazenda_a_venda`, `cidadania_do_bisavo`, `royalties_secaram`, `mensalidade_da_escola`, `construtora_quebrou`, `arrojado_na_queda`, `pai_rico_filho_nobre_neto_pobre`, `holding_da_familia`, `rumo_a_lua`, `prefeito_da_cidade_nova`, `onu_nao_reconhece`, `greve_na_ilha`, `taxar_grandes_fortunas`, `documentario`, `convite_para_ministro`, `empresa_quebrou`, `investidor_anjo`, `processo_trabalhista`, `fiscalizacao`, `depois_da_venda`, `choque_de_culturas`, `conglomerado_com_desconto`, `o_conselho_vetou`, `acampamento_na_porta`, `ferias_do_dono`, `o_primeiro_bilhao`, `dalva_disse_nao`, `quando_voce_vende`, `pelada_de_quinta`, `joelho_da_pelada`, `obra_do_predio`, `colesterol_alto`, `chefe_novo`, `compra_por_impulso`, `reforma_da_casa`, `festa_de_sao_joao`, `gravidez_surpresa`, `celular_dos_pais`, `copa_do_mundo`, `bateu_o_carro`, `aposentadoria_ativa`, `cirurgia_de_catarata`, `doar_em_vida`, `o_recall`, `a_licitacao`, `eleicao_de_fachada`, `teste_por_indicacao`, `acusado_de_nepotismo`, `plantao_que_nao_acaba`, `paciente_famoso`, `cliente_preso`, `caso_do_poderoso`, `ocorrencia_perigosa`, `deploy_de_sexta`, `pane_no_voo`, `critico_no_salao`, `noite_de_corridas`, `dono_do_clube`, `viagem_la_para_fora`, `a_opa_da_rival`, `a_opa_do_fundo`, `idh_em_queda`, `governo_que_voce_elegeu_frente_popular`, `governo_que_voce_elegeu_centrao`, `desemprego_em_alta`, `vaga_sobrando`, `assalto_no_onibus`, `grade_na_janela`, `fila_do_posto`, `protesto_na_avenida`, `blitz_toda_noite`, `enchente_na_cidade`, `operacao_policial`, `presidir_cpi`, `queda_do_cargo`, `escandalo_do_lobby`, `cade_investiga`, `o_processo_da_marca`, `tomar_o_poder`, `restaurar_a_monarquia`.
  - No pobre, a mais que no típico: `entregador_chuva`, `frete_sumiu`, `imovel_na_baixa`, `pib_recorde`; a menos: `fila_do_emprego`, `chefe_novo`, `cliente_preso`.
  - No rico, a mais que no típico: `carreira_futebol`, `mei_negocio`, `confeitaria_da_vo`, `viralizou`, `sociedade_amigo`, `crise_40`, `vereador`, `herdeiro_gastao`, `zona_franca`, `vaga_no_agro`, `emprego_negocios`, `franquia`, `montadora_vai_fechar`, `gerente_do_banco`, `seguranca_particular`, `lista_dos_mais_ricos`, `fundacao_com_seu_nome`, `time_a_venda`, `o_ministro_na_sala`, `largar_tudo`, `lesao_grave`, `pib_recorde`, `pais_envelhece`; a menos: `negocio_no_aperto`, `alavancagem`, `giz_do_proprio_bolso`, `fazenda_a_venda`, `royalties_secaram`, `depois_da_venda`, `desemprego_em_alta`, `queda_do_cargo`.

## Storylets

- **Mortos (nunca aparecem):** nenhum
- **Raros (em menos de 0,5% das vidas):** `a_baba_foi_embora`, `intercambio`, `burnout`, `pais_envelhecem`, `rebaixamento`, `fim_carreira`, `parcela_da_tv`, `reconciliacao`, `padrinho_casamento`, `pais_aposentados`, `briga_de_casal`, `filho_adolescente_porta`, `filho_pede_ajuda`, `filho_distante`, `caramelo_envelhece`, `amor_sempre_trabalhando`, `amor_quadro_de_tarefas`, `filho_briga_na_escola`, `filho_hamburgueria`, `filho_foi_embora`, `filho_missao`, `filho_planilha_da_velhice`, `ex_internado`, `segunda_chance`, `mesa_cheia`, `irmao_separou`, `fazer_as_pazes`, `chefe_elogia`, `chefe_magoado_cobra`, `homenagem_no_trabalho`, `o_caso_vem_a_tona`, `amor_desconfia`, `cobrar_divida`, `devedor_some`, `ajudar_com_a_casa`, `festa_de_80`, `jantar_esfriou`, `filho_parou_de_contar`, `as_criancas_perguntam`, `amor_vai_embora`, `planilha_das_dividas`, `a_capa_da_revista`, `o_preco_do_imperio`, `calote_no_noticiario`, `quem_cuida_de_quem_cuida`, `a_ultima_vaga`, `a_conta_da_coroa`, `filho_convocado`, `racionamento`, `fabrica_de_municao`, `guerra_na_escola`, `o_veterano`, `desfile_de_sete_de_setembro`, `quartel_sem_verba`, `a_cobranca_da_escola`, `onde_os_minutos_se_perdiam`, `quinze_de_quinze`, `a_moradora_e_o_robo`, `o_diploma_de_um_lado_so`, `a_placa_ou_a_bolsa`, `edital_da_ciencia`, `o_laboratorio_apaga_a_luz`, `o_ex_quer_um_cafe`, `contaram_do_caso`, `chantagem_do_caso`, `confessar_o_caso`, `desabafar_o_caso`, `a_divida_vem_a_tona`, `contaram_da_divida`, `confessar_a_divida`, `contaram_da_festa`, `o_dia_do_sonho_imperio`, `o_dia_do_sonho_presidencia`, `a_promessa_cobrada`, `o_seu_sonho_nas_maos`, `o_neto_no_fim_de_semana`, `o_neto_pergunta_do_sonho`, `a_janela_da_sala`, `renegociar_cartao`, `treinar_no_clube`, `carro_de_presente`, `estagio_do_pai`, `apartamento_de_presente`, `negocio_em_crise`, `cofrinho_cheio`, `vestibular_preparado`, `aperto_do_mes`, `aluguel_caro`, `recaida_cigarro`, `reencontro_amigo_brigado`, `lembranca_primeiro_amor`, `bolsa_na_faculdade`, `zona_franca`, `concurso_em_brasilia`, `vaga_no_agro`, `tentar_a_vida_na_europa`, `transito_de_sp`, `despejo`, `mestrado_fora`, `proposta_pelo_negocio`, `emprego_negocios`, `emprego_engenharia`, `emprego_artes`, `ex_aluno`, `proposta_remota`, `black_friday`, `robos_na_fabrica`, `obra_parada`, `safra_recorde`, `bonus_do_banco`, `negocio_da_familia_quebra`, `vaga_na_empresa_dele`, `giz_do_proprio_bolso`, `filial_fechando`, `vendas_recorde`, `turno_extra_na_fabrica`, `segundo_carro`, `layoff_por_email`, `clientes_em_panico`, `pedreiro_vale_ouro`, `quebra_de_safra`, `cursinho_paga_bem`, `ferias_coletivas`, `acoes_da_startup`, `filho_quer_capital`, `royalties_secaram`, `montadora_vai_fechar`, `construtora_quebrou`, `lista_dos_mais_ricos`, `holding_da_familia`, `trazer_a_copa`, `cura_de_doenca`, `programa_espacial`, `fundar_uma_cidade`, `os_dois_lados`, `a_copa_chegou`, `resultado_da_pesquisa`, `lancamento`, `inauguracao_da_cidade`, `desvio_na_fundacao`, `ex_aluna_da_fundacao`, `hospital_da_fundacao`, `floresta_invadida`, `cozinha_da_fundacao`, `cpi_da_campanha`, `elefante_branco`, `patente_da_cura`, `nova_tentativa_da_pesquisa`, `asteroide_com_seu_nome`, `cidade_alagou`, `prefeito_da_cidade_nova`, `desfile_das_campeas`, `receita_no_seu_pe`, `taxar_grandes_fortunas`, `sequestro_frustrado`, `rival_bilionario`, `convite_para_ministro`, `herdeiros_de_olho`, `rua_com_seu_nome`, `os_onibus_de_novo`, `a_escola_de_novo`, `as_visitas_de_novo`, `as_casas_de_novo`, `a_agua_de_novo`, `as_arvores_de_novo`, `a_lingua_de_novo`, `a_sirene_de_novo`, `abrir_capital`, `acionistas_furiosos`, `capa_de_revista`, `choque_de_culturas`, `subsidiaria_esquecida`, `oferta_pela_subsidiaria`, `conglomerado_com_desconto`, `primeiro_balanco_na_bolsa`, `grupo_na_capa`, `fusao_de_iguais`, `presidente_pediu_as_contas`, `startup_dos_ex_funcionarios`, `carta_branca`, `quem_manda_se_voce_faltar`, `a_empresa_anda_sozinha`, `o_sindicato_dos_dez_mil`, `a_avenida_com_o_seu_nome`, `o_logo_no_aeroporto`, `o_ministro_liga`, `a_seguranca_da_lista`, `o_primeiro_bilhao`, `o_mais_rico_quer_a_sua_empresa`, `a_cidade_sem_onibus`, `a_sala_das_cartas`, `a_caixa_dos_nao`, `ninguem_diz_nao`, `dalva_disse_nao`, `quando_voce_vende`, `quanto_e_isso`, `os_partidos_na_sua_sala`, `obra_do_predio`, `cobrir_a_tatuagem`, `convite_para_o_palco_grande`, `cobranca_no_telefone`, `aluguel_com_nome_sujo`, `feirao_limpa_nome`, `celular_dos_pais`, `segredo_de_familia`, `amigo_ficou_rico`, `filho_quer_curso_caro`, `filho_apresenta_namoro`, `filho_quer_trabalhar_na_empresa`, `sucessao_na_empresa`, `netos_nas_ferias`, `conselho_quer_ceo`, `caixa_sobrando`, `ano_no_prejuizo`, `greve_do_piso`, `imposto_do_ano`, `receita_recorde`, `etiqueta_real`, `internato_real`, `paparazzi_real`, `casamento_real`, `assinatura_real`, `mordomias_reais`, `jubileu`, `infancia_no_palacio`, `conta_na_suica`, `protesto_na_praca`, `general_ambicioso`, `eleicao_de_fachada`, `teste_por_indicacao`, `bola_autografada`, `peneira_do_sobrenome`, `cargo_no_gabinete`, `operacao_no_gabinete`, `assumir_a_fazenda`, `picadeiro`, `circo_vai_embora`, `naturalizacao`, `escola_militar`, `anos_depois_do_poder`, `tribunal_internacional`, `conselho_dos_generais`, `acusado_de_nepotismo`, `vida_depois_da_coroa`, `o_preco_remarcado`, `a_impressora_ligada`, `o_credito_sumiu`, `plantao_que_nao_acaba`, `paciente_famoso`, `cliente_duvidoso`, `cliente_preso`, `caso_do_poderoso`, `ocorrencia_perigosa`, `deploy_de_sexta`, `proposta_em_dolar`, `aluno_impossivel`, `pane_no_voo`, `final_da_copa`, `hit_viral`, `turne_nacional`, `papel_da_vida`, `livro_viralizou`, `critico_no_salao`, `cliente_perdeu_tudo`, `noite_de_corridas`, `obra_atrasada`, `promocao_em_outra_cidade`, `paparazzi`, `contrato_publicitario`, `cancelado`, `fa_obcecado`, `guerra_de_precos`, `concorrente_nova`, `concorrente_quebrou`, `a_parcela_do_banco`, `faltou_gente`, `vista_da_cobertura`, `mansao_vazia`, `shopping_lotado`, `fim_de_semana_no_sitio`, `feriado_na_praia`, `safra_ou_geada`, `ilha_particular`, `carro_de_luxo_na_rua`, `helicoptero_no_teto`, `festa_no_iate`, `jatinho_para_onde`, `leilao_da_obra`, `cavalo_campeao`, `dono_do_clube`, `exportacao_bate_recorde`, `dolar_virou_salario`, `sancao_parou_o_porto`, `ameaca_de_sancao`, `guerra_comercial`, `fronteira_fechada`, `importado_invadiu`, `a_opa_da_rival`, `a_opa_do_fundo`, `governo_que_voce_elegeu_bloco_liberal`, `governo_que_voce_elegeu_corrente_verde`, `governo_que_voce_elegeu_bloco_do_trabalho`, `governo_que_voce_elegeu_coalizao_dos_costumes`, `governo_que_voce_elegeu_alianca_da_ordem`, `governo_que_voce_elegeu_centrao`, `juros_altos_na_fatura`, `divida_publica_assusta`, `oposicao_na_tv`, `ministro_pede_ajuste`, `violencia_vira_manchete`, `greve_geral`, `bonanca_no_governo`, `decreto_da_economia`, `crise_internacional`, `regra_sob_medida`, `escandalo_do_lobby`, `cade_investiga`, `jornal_e_o_aliado`, `o_bicho_herdeiro`, `o_cartel_vazou`, `o_rival_quer_comprar`, `o_processo_da_marca`, `ficar_no_poder`, `tomar_o_poder`, `restaurar_a_monarquia`
- **Na beira (as 20 que menos aparecem, em vidas de 10000):** `a_placa_ou_a_bolsa` 1 · `a_promessa_cobrada` 1 · `cidade_alagou` 1 · `prefeito_da_cidade_nova` 1 · `taxar_grandes_fortunas` 1 · `conglomerado_com_desconto` 1 · `a_empresa_anda_sozinha` 1 · `o_credito_sumiu` 1 · `filho_missao` 2 · `o_preco_do_imperio` 2 · `fundar_uma_cidade` 2 · `inauguracao_da_cidade` 2 · `desvio_na_fundacao` 2 · `abrir_capital` 2 · `acionistas_furiosos` 2 · `subsidiaria_esquecida` 2 · `primeiro_balanco_na_bolsa` 2 · `greve_do_piso` 2 · `conta_na_suica` 2 · `tribunal_internacional` 2
- **Apresentados por vida:** 63,6 · **com causa anterior (cadeia):** 94,7 · **maior distância causa→consequência:** 48,2 anos em média
- **Vidas com 3 pontos de virada no cartão:** 99,9%

<details><summary>Frequência de cada storylet (% das vidas em que aparece)</summary>

| Storylet | Tipo | Vidas |
|---|---|---|
| `o_que_voce_quer_da_vida` | evento | 99,6% |
| `primeiro_dia_escola` | evento | 99,5% |
| `namoro` | evento | 99,0% |
| `luto` | npc | 92,5% |
| `enem` | evento | 90,1% |
| `o_sonho_que_ficou` | evento | 74,4% |
| `trabalho_grande` | acao | 73,5% |
| `programa_junto` | acao | 70,2% |
| `casamento_do_irmao` | evento | 68,3% |
| `aposentadoria` | evento | 65,4% |
| `primeiro_voto` | evento | 64,0% |
| `curso_online` | acao | 63,4% |
| `bico_adulto` | acao | 62,3% |
| `correr_no_quintal` | acao | 60,9% |
| `ler_gibi` | acao | 58,1% |
| `parquinho` | acao | 57,2% |
| `formatura` | evento | 55,7% |
| `almoco_domingo` | acao | 54,1% |
| `tocar_empresa` | acao | 53,9% |
| `irmao_nasce` | evento | 53,0% |
| `padrinho_do_sobrinho` | evento | 52,7% |
| `conversar_de_verdade` | acao | 52,7% |
| `o_que_voce_quer_do_amor` | evento | 52,2% |
| `mochilao` | acao | 49,4% |
| `avo_mesada_escondida` | npc | 48,9% |
| `presente_certo` | acao | 47,6% |
| `cuidar_da_doenca` | npc | 47,5% |
| `pedir_conselho` | acao | 47,0% |
| `dizer_umas_verdades` | acao | 46,9% |
| `visitar_familia` | acao | 46,6% |
| `ligar_amigo` | acao | 46,2% |
| `perdeu_emprego_na_crise` | npc | 46,2% |
| `saudade_de_voce` | npc | 45,8% |
| `pedir_emprestado` | acao | 45,6% |
| `pedir_um_pix` | acao | 45,6% |
| `demissao` | evento | 43,5% |
| `primeiro_emprego` | evento | 42,4% |
| `doente_crianca` | npc | 42,3% |
| `oferecer_ajuda` | acao | 42,0% |
| `paquerar` | acao | 41,0% |
| `estudar_concurso` | acao | 40,8% |
| `academia` | acao | 40,2% |
| `pos_graduacao` | acao | 40,1% |
| `baile_terceira_idade` | acao | 39,8% |
| `namoro_esfriou` | evento | 38,7% |
| `caminhada` | acao | 38,2% |
| `filho_adolescente` | evento | 38,1% |
| `vontade_ver_o_mar` | npc | 38,0% |
| `estudar_escola` | acao | 36,4% |
| `esperou_por_voce` | npc | 36,0% |
| `ouvir_historia` | acao | 35,8% |
| `ler_livros` | acao | 35,2% |
| `eleicao_geral` | evento | 34,2% |
| `eleicao_das_bandeiras` | evento | 34,1% |
| `reclama_que_voce_sumiu` | npc | 33,6% |
| `hidro_com_a_turma` | acao | 33,3% |
| `rabiscar_parede` | acao | 33,3% |
| `briga_com_o_irmao` | evento | 33,2% |
| `correr` | acao | 33,0% |
| `estudar_enem` | acao | 32,2% |
| `perguntar_porque` | acao | 31,8% |
| `filho_formatura` | evento | 31,5% |
| `cupido_do_irmao` | acao | 31,3% |
| `balde_da_pracinha` | evento | 31,1% |
| `videogame_do_amigo` | acao | 31,0% |
| `falando_bem_de_voce` | npc | 30,5% |
| `creche_ou_vo` | evento | 30,3% |
| `quem_ensina_iris` | evento | 30,3% |
| `vontade_de_um_bicho` | npc | 29,9% |
| `estudar_tabuada` | acao | 29,8% |
| `estudar_faculdade` | acao | 29,8% |
| `role` | acao | 29,5% |
| `guardar_dinheiro` | acao | 29,2% |
| `pedir_desculpas` | acao | 29,0% |
| `check_up` | acao | 28,7% |
| `natacao_no_clube` | acao | 28,4% |
| `ajudar_em_casa` | acao | 28,4% |
| `cuidar_de_doente` | acao | 28,2% |
| `vontade_viagem_com_amigo` | npc | 28,2% |
| `pre_escola` | evento | 28,1% |
| `bullying_recreio` | evento | 27,9% |
| `acidente_em_casa` | evento | 27,4% |
| `bilhete_carinhoso` | npc | 27,4% |
| `amigo_em_apuros` | npc | 26,8% |
| `a_caixa_de_formas` | evento | 26,5% |
| `piada_no_grupo` | npc | 26,3% |
| `a_crise_dos_cinquenta` | evento | 26,2% |
| `encontro` | acao | 25,6% |
| `empresa_quebrou` | evento | 25,2% |
| `festa_da_cidade` | acao | 25,2% |
| `visitar_o_tumulo` | acao | 24,9% |
| `show_no_estadio` | acao | 24,5% |
| `perdeu_aniversario` | npc | 24,4% |
| `pelada` | acao | 24,2% |
| `socorro_com_as_criancas` | acao | 23,9% |
| `vontade_voltar_a_terra` | npc | 23,7% |
| `historias_ou_telas` | evento | 23,7% |
| `viagem_la_para_fora` | evento | 23,7% |
| `primeiro_investimento` | evento | 23,2% |
| `bico_adolescente` | acao | 22,6% |
| `festa_80` | evento | 22,5% |
| `amor_quer_casar` | npc | 22,4% |
| `rebalancear` | acao | 22,4% |
| `ensinar_o_bolo` | acao | 22,3% |
| `vacina_no_posto` | evento | 22,2% |
| `cachorro_caramelo` | evento | 21,4% |
| `curso_nota_alta` | evento | 21,4% |
| `avo_conta_historias` | npc | 21,2% |
| `biblioteca_fechada` | evento | 21,2% |
| `cursinho_pago` | acao | 20,9% |
| `previdencia` | acao | 20,8% |
| `a_padaria_apagada` | evento | 20,7% |
| `tentar_um_filho` | acao | 20,6% |
| `cozinhar_com_a_avo` | acao | 20,4% |
| `primeiro_celular` | evento | 20,1% |
| `primeiro_beijo` | evento | 19,8% |
| `futebol_de_varzea` | acao | 19,7% |
| `a_foto_da_fila` | evento | 19,7% |
| `dois_cartazes` | evento | 19,5% |
| `casamento` | npc | 19,5% |
| `o_caderno_de_fiado` | evento | 19,4% |
| `festa_junina` | evento | 19,4% |
| `festa_tema` | evento | 19,3% |
| `sessenta_pares` | evento | 19,0% |
| `uma_terca_sem_nada` | evento | 18,8% |
| `viajar_com_o_amigo` | acao | 18,7% |
| `tempo_com_amor` | acao | 18,5% |
| `emprego_saude` | evento | 18,5% |
| `viagem_realizada` | evento | 18,4% |
| `esporte_depois_da_aula` | evento | 18,3% |
| `hora_extra` | acao | 18,1% |
| `vender_doce` | acao | 18,1% |
| `e_agora` | evento | 17,9% |
| `a_sexta_de_lucia` | evento | 17,9% |
| `primeira_palavra` | evento | 17,6% |
| `o_bebe_chegou` | evento | 17,5% |
| `o_radio_da_cozinha` | evento | 17,5% |
| `voltar_a_estudar` | acao | 17,4% |
| `investir_tesouro` | acao | 17,4% |
| `o_primeiro_palco` | evento | 17,2% |
| `pai_ausente_volta` | npc | 17,0% |
| `banda_garagem` | evento | 16,9% |
| `as_tres_noites_do_irmao` | evento | 16,7% |
| `filho` | npc | 16,6% |
| `pisa_em_ovos` | npc | 16,5% |
| `copa_na_infancia` | evento | 16,4% |
| `a_diferenca` | evento | 16,0% |
| `feira_ciencias` | evento | 15,5% |
| `mesada` | evento | 15,4% |
| `entregas` | acao | 15,4% |
| `o_nome_da_nascente` | evento | 15,3% |
| `cortar_gastos` | acao | 15,3% |
| `a_vacina_no_posto` | evento | 15,3% |
| `curso_nota_media` | evento | 15,2% |
| `viagem_dos_sonhos` | evento | 15,0% |
| `colesterol_alto` | evento | 15,0% |
| `ingles_crianca` | acao | 14,9% |
| `a_fita_na_porta` | evento | 14,8% |
| `orgulho_da_formatura` | npc | 14,7% |
| `catapora` | evento | 14,6% |
| `tempo_com_filho` | acao | 14,5% |
| `amigo_pede_dinheiro` | evento | 14,4% |
| `mais_um_filho` | npc | 14,1% |
| `a_vaga_que_ja_foi` | evento | 14,0% |
| `golpe_pix` | evento | 13,7% |
| `a_festa_escondida` | evento | 13,6% |
| `vape_festa` | evento | 13,5% |
| `carro` | evento | 13,5% |
| `o_onibus_das_dez` | evento | 13,4% |
| `sao_joao` | acao | 13,4% |
| `a_chave_de_boca` | evento | 13,3% |
| `o_sapato_que_molha` | evento | 13,3% |
| `fome_no_fim_do_mes` | evento | 13,2% |
| `doar_sangue` | evento | 13,1% |
| `bet` | evento | 13,0% |
| `pede_ajuda` | npc | 12,9% |
| `filho_desenho` | npc | 12,9% |
| `cheiro_da_fabrica` | evento | 12,9% |
| `corte_de_salario` | evento | 12,7% |
| `o_livro_de_chamada` | evento | 12,7% |
| `oportunidade_de_negocio` | evento | 12,5% |
| `salario_em_dolar` | evento | 12,3% |
| `investimento_furado` | evento | 12,1% |
| `surpresa_do_amor` | npc | 12,1% |
| `praia` | acao | 12,0% |
| `o_mais_rico_na_tv` | evento | 12,0% |
| `a_torneira_da_ultima_casa` | evento | 11,9% |
| `criptomoeda` | evento | 11,9% |
| `balcao_negocio` | acao | 11,8% |
| `leu_antes_dos_colegas` | evento | 11,7% |
| `levar_ao_mar` | acao | 11,7% |
| `amigo_devolve` | npc | 11,6% |
| `pelada_de_quinta` | evento | 11,6% |
| `crise_la_fora` | evento | 11,6% |
| `ciumes_do_irmao` | evento | 11,5% |
| `a_maior_empresa_na_cidade` | evento | 11,3% |
| `casa_dos_pais` | evento | 11,2% |
| `vontade_ver_o_neto` | npc | 11,2% |
| `a_carteira_do_fundo` | evento | 11,2% |
| `cofrinho` | acao | 10,9% |
| `data_da_partida` | evento | 10,9% |
| `largar_tudo` | evento | 10,9% |
| `brigas_de_madrugada` | evento | 10,8% |
| `a_tarde_que_sobrou` | evento | 10,8% |
| `a_proposta_do_gestor` | npc | 10,7% |
| `chimarrao` | acao | 10,7% |
| `desempregado` | evento | 10,7% |
| `copa_do_mundo` | evento | 10,6% |
| `esporte_escola` | acao | 10,6% |
| `aula_de_musica` | evento | 10,5% |
| `o_convite_da_roda` | evento | 10,5% |
| `filho_imitacao` | npc | 10,4% |
| `recomecar_amor` | acao | 10,3% |
| `reforma_da_casa` | evento | 10,3% |
| `o_barco_de_papel` | evento | 10,2% |
| `subir_de_padrao` | evento | 10,2% |
| `hobby_horta` | evento | 10,2% |
| `ceu_de_fumaca` | evento | 10,1% |
| `brincar_com_irmao_avo` | acao | 10,1% |
| `domingo_de_folga` | evento | 10,1% |
| `rua_em_obra` | evento | 10,0% |
| `tatuagem` | evento | 10,0% |
| `bolao_do_trabalho` | evento | 9,9% |
| `vaquinha_do_vizinho` | evento | 9,9% |
| `vizinho_barulhento` | evento | 9,9% |
| `sair_de_casa` | evento | 9,8% |
| `primeiro_cupom` | evento | 9,8% |
| `pressao_carreira` | npc | 9,7% |
| `reencontro_da_turma` | evento | 9,7% |
| `proposta_na_expansao` | evento | 9,5% |
| `quadra_iluminada` | evento | 9,5% |
| `aniversario_da_infancia` | evento | 9,4% |
| `ceia_de_natal` | evento | 9,4% |
| `comer_tudo` | acao | 9,3% |
| `pensar_em_adotar` | evento | 9,3% |
| `fila_de_pedidos` | evento | 9,1% |
| `a_primeira_escuta` | evento | 9,1% |
| `colo_da_avo` | acao | 9,0% |
| `o_mapa_na_parede` | evento | 9,0% |
| `a_correia` | evento | 9,0% |
| `feira_de_ciencias` | evento | 9,0% |
| `brincar_na_rua` | acao | 8,9% |
| `brincar_com_o_pai` | acao | 8,9% |
| `o_sapato_de_volta` | evento | 8,9% |
| `assalto_na_rua` | evento | 8,8% |
| `a_janela_das_onze` | evento | 8,7% |
| `quarto_dividido` | evento | 8,7% |
| `juros_compostos` | evento | 8,7% |
| `boi_bumba` | acao | 8,7% |
| `separacao_dos_pais` | evento | 8,7% |
| `heranca_do_tio` | evento | 8,7% |
| `rio_do_bairro` | evento | 8,6% |
| `hidroginastica` | evento | 8,5% |
| `peito_chiando` | evento | 8,5% |
| `faculdade_a_noite` | acao | 8,5% |
| `o_esquema_do_colega` | evento | 8,5% |
| `fazenda_a_venda` | evento | 8,4% |
| `franquia` | evento | 8,4% |
| `a_caixa_na_prateleira` | evento | 8,4% |
| `peneira` | evento | 8,4% |
| `negocio_no_aperto` | evento | 8,4% |
| `baile_da_terceira_idade` | evento | 8,4% |
| `casamento_na_igreja` | npc | 8,3% |
| `amor_piada_interna` | npc | 8,3% |
| `mudar_para_a_praia` | evento | 8,3% |
| `o_contrato_que_pode_tudo` | evento | 8,3% |
| `casa_cheia` | evento | 8,3% |
| `moeda_digital` | evento | 8,2% |
| `brincar_amigos` | acao | 8,2% |
| `bateu_o_carro` | evento | 8,1% |
| `o_primeiro_comicio` | evento | 8,1% |
| `cirurgia_de_catarata` | evento | 8,0% |
| `irmao_mora_longe` | evento | 8,0% |
| `festa_de_sao_joao` | evento | 7,9% |
| `irmao_mais_velho_defende` | evento | 7,9% |
| `conteudo_extra` | acao | 7,9% |
| `fugir_inflacao` | acao | 7,8% |
| `o_quarto_vazio` | evento | 7,8% |
| `reencontro_amigo` | evento | 7,8% |
| `a_ladeira_das_dez` | evento | 7,8% |
| `passear_de_carrinho` | acao | 7,8% |
| `bloco_de_carnaval` | evento | 7,8% |
| `entregador_chuva` | evento | 7,7% |
| `pede_um_favor_a_voce` | npc | 7,7% |
| `pais_envelhece` | evento | 7,7% |
| `plano_de_negocios` | evento | 7,5% |
| `so_aparece_por_dinheiro` | npc | 7,5% |
| `nao_acredita_mais` | npc | 7,5% |
| `o_cafe_da_praca` | npc | 7,5% |
| `carteira_da_diarista` | evento | 7,4% |
| `mae_quer_morar_junto` | npc | 7,4% |
| `levar_a_terra_natal` | acao | 7,3% |
| `sovina_ou_sabio` | evento | 7,3% |
| `ciume_do_bebe_novo` | evento | 7,2% |
| `casa_propria` | evento | 7,2% |
| `pular_corda` | acao | 7,2% |
| `dolar_barato` | evento | 7,2% |
| `soltar_pipa` | acao | 7,1% |
| `voltar_estudar` | evento | 7,1% |
| `reuniao_de_condominio` | evento | 7,1% |
| `golpe_do_falso_neto` | evento | 7,1% |
| `escrever_memorias` | evento | 7,0% |
| `concorrente_gigante` | evento | 7,0% |
| `figurinha_repetida` | acao | 6,9% |
| `dente_de_leite` | evento | 6,9% |
| `mudanca_de_escola` | evento | 6,9% |
| `cripto_fomo` | evento | 6,9% |
| `imposto_alto_no_contracheque` | evento | 6,9% |
| `a_primeira_turma` | evento | 6,8% |
| `fundo_da_familia` | npc | 6,8% |
| `tocar_no_bar` | acao | 6,8% |
| `alugueis_dos_fundos` | evento | 6,7% |
| `mais_um_para_a_mesa` | evento | 6,7% |
| `vontade_casa_propria` | npc | 6,6% |
| `imovel_valorizou` | evento | 6,6% |
| `testamento` | evento | 6,5% |
| `alavancagem` | evento | 6,5% |
| `pedido_de_casamento` | acao | 6,4% |
| `cheia_do_rio` | evento | 6,4% |
| `amor_proposta_fora` | npc | 6,4% |
| `maratona` | evento | 6,3% |
| `amor_gastador` | npc | 6,3% |
| `voce_mudou` | npc | 6,3% |
| `produto_viralizou` | evento | 6,3% |
| `ouvido_para_musica` | evento | 6,3% |
| `parar_de_fumar` | acao | 6,3% |
| `multa_e_batida` | evento | 6,3% |
| `seca_no_sertao` | evento | 6,2% |
| `a_foto_da_festa` | evento | 6,2% |
| `gerente_do_banco` | evento | 6,2% |
| `o_primeiro_da_familia` | evento | 6,2% |
| `assalto_no_onibus` | evento | 6,1% |
| `mensalidade_da_escola` | npc | 6,1% |
| `uma_assinatura_curta` | evento | 6,1% |
| `convite_para_palestrar` | evento | 6,1% |
| `amor_igreja` | npc | 6,0% |
| `socio_da_patente` | evento | 6,0% |
| `nome_sujo` | evento | 6,0% |
| `bolsa_de_estudos` | evento | 5,9% |
| `a_cadeira_com_o_seu_nome` | evento | 5,9% |
| `o_lote_borrado` | evento | 5,9% |
| `rua_tranquila` | evento | 5,9% |
| `apagao_no_morro` | evento | 5,9% |
| `o_produto_envelheceu` | evento | 5,9% |
| `cachoeira` | acao | 5,8% |
| `a_folha_rosa` | evento | 5,8% |
| `escola_publica_boa` | evento | 5,7% |
| `bolsa_la_fora` | evento | 5,7% |
| `o_numero_que_faltou` | evento | 5,7% |
| `concurso_lotado` | evento | 5,7% |
| `greve_dos_onibus` | evento | 5,7% |
| `paquerar_timido` | acao | 5,7% |
| `convite_do_luxo` | evento | 5,7% |
| `juros_baixos_euforia` | evento | 5,7% |
| `a_sola_que_abriu` | evento | 5,7% |
| `netos` | evento | 5,6% |
| `vaga_sobrando` | evento | 5,6% |
| `quem_ficou_ate_mais_tarde` | evento | 5,6% |
| `cartao_credito` | evento | 5,5% |
| `emprestimo_ao_irmao` | evento | 5,5% |
| `a_fila_dos_brinquedos` | evento | 5,5% |
| `o_video_que_viralizou` | evento | 5,5% |
| `filho_nao_veio` | npc | 5,5% |
| `companhia_para_a_praca` | evento | 5,5% |
| `a_banca_de_bolos` | npc | 5,5% |
| `investimento_rotina` | evento | 5,4% |
| `o_natal_barulhento` | evento | 5,4% |
| `inventar_um_desafio` | jogada | 5,4% |
| `o_convite_do_clube` | evento | 5,4% |
| `o_chiado_no_telescopio` | evento | 5,4% |
| `greve_dos_professores` | evento | 5,3% |
| `retirada_demais` | evento | 5,3% |
| `queda` | evento | 5,3% |
| `olimpiada_matematica` | evento | 5,3% |
| `o_padrinho_politico` | evento | 5,2% |
| `bolsa_subiu_sem_voce` | evento | 5,2% |
| `viaduto_pela_metade` | evento | 5,2% |
| `investidor_anjo` | evento | 5,2% |
| `testar_onde_se_mora` | jogada | 5,1% |
| `pedem_sua_opiniao` | evento | 5,1% |
| `separacao` | evento | 5,1% |
| `casa_na_praia` | evento | 5,1% |
| `briga_em_casa` | npc | 5,1% |
| `vender_doce_nato` | acao | 5,1% |
| `o_debate_na_tv` | evento | 5,1% |
| `pais_na_crise` | npc | 5,1% |
| `as_duas_conducoes` | evento | 5,1% |
| `satelite_na_tv` | evento | 5,0% |
| `pobreza_na_porta` | evento | 5,0% |
| `testar_o_que_se_perde` | jogada | 5,0% |
| `a_primeira_cadeira_vazia` | evento | 5,0% |
| `testar_uma_ideia` | jogada | 5,0% |
| `briga_dos_pais` | evento | 4,9% |
| `propina_da_empreiteira` | evento | 4,9% |
| `sem_lista_de_presenca` | evento | 4,9% |
| `ponto_comercial` | evento | 4,9% |
| `retiro_da_igreja` | evento | 4,9% |
| `sabado_com_os_sobrinhos` | evento | 4,8% |
| `inquilino_sumiu` | evento | 4,8% |
| `promocao` | evento | 4,8% |
| `sorte_grande_imperio` | evento | 4,8% |
| `geladeira_vazia` | evento | 4,8% |
| `curso_nota_baixa` | evento | 4,8% |
| `a_historia_no_almoco` | evento | 4,8% |
| `filho_saude_fragil` | npc | 4,8% |
| `inquilino_dos_sonhos` | evento | 4,7% |
| `quatro_consertos` | evento | 4,6% |
| `dezoito_assinaturas` | evento | 4,6% |
| `merenda` | evento | 4,6% |
| `irmao_doente` | evento | 4,6% |
| `ressaca_do_mar` | evento | 4,6% |
| `a_engenheira_saiu` | evento | 4,6% |
| `remorso_aperta` | evento | 4,5% |
| `festival_do_boi` | evento | 4,5% |
| `enchente_na_rua` | evento | 4,5% |
| `compra_por_impulso` | evento | 4,5% |
| `juros_altos_rendendo` | evento | 4,5% |
| `o_partido_bate_na_porta` | evento | 4,5% |
| `o_arquivo_da_chuva` | evento | 4,4% |
| `consorcio` | evento | 4,4% |
| `apartamento_na_planta` | evento | 4,4% |
| `a_medida_da_lingua` | evento | 4,4% |
| `titulo_eleitor` | evento | 4,4% |
| `onze_passos_secos` | evento | 4,3% |
| `a_caixa_do_sapato` | evento | 4,3% |
| `idh_em_queda` | evento | 4,3% |
| `idh_muito_alto` | evento | 4,3% |
| `ninguem_conhece` | evento | 4,3% |
| `vo_receita` | evento | 4,3% |
| `pousada_na_praia` | evento | 4,3% |
| `a_medida_das_casas` | evento | 4,2% |
| `aposentadoria_nao_da` | npc | 4,2% |
| `filho_cuida` | npc | 4,2% |
| `conselho_que_diz_nao` | jogada | 4,2% |
| `festa_sem_pais` | evento | 4,2% |
| `padrao_de_vida` | evento | 4,1% |
| `amor_planilha` | npc | 4,1% |
| `vo_partiu` | npc | 4,1% |
| `trabalho_do_pai` | acao | 4,1% |
| `operacao_policial` | evento | 4,1% |
| `a_medida_dos_onibus` | evento | 4,0% |
| `a_encomenda_grande` | evento | 4,0% |
| `contrato_por_hora` | evento | 4,0% |
| `briga_na_cozinha` | evento | 4,0% |
| `faculdade_vida` | evento | 3,9% |
| `o_degrau_do_onibus` | evento | 3,9% |
| `crise_40` | evento | 3,9% |
| `asma_na_educacao_fisica` | evento | 3,9% |
| `blitz_toda_noite` | evento | 3,9% |
| `primeiro_container` | evento | 3,8% |
| `chefe_novo` | evento | 3,8% |
| `aposentadoria_ativa` | evento | 3,8% |
| `desemprego_em_alta` | evento | 3,8% |
| `noite_de_stand_up` | evento | 3,8% |
| `desigualdade_no_jornal` | evento | 3,8% |
| `amor_saude_fragil` | npc | 3,8% |
| `luto_do_bicho` | npc | 3,8% |
| `votacao_polemica` | evento | 3,7% |
| `a_volta_ao_mundo` | evento | 3,7% |
| `mei_negocio` | evento | 3,7% |
| `atendimento_robo` | evento | 3,7% |
| `sorte_grande_presidencia` | evento | 3,6% |
| `socio_sumiu` | evento | 3,6% |
| `tudo_pela_sua_mesa` | evento | 3,6% |
| `geada_no_sul` | evento | 3,6% |
| `apartamento_decorado` | evento | 3,6% |
| `a_divida_escondida` | evento | 3,6% |
| `a_visita_de_caio` | evento | 3,6% |
| `academia_de_janeiro` | evento | 3,5% |
| `excursao_ao_mar` | acao | 3,5% |
| `a_vigesima_quinta_hora` | evento | 3,5% |
| `edital_de_cultura` | evento | 3,5% |
| `o_rival_levou_seu_gerente` | npc | 3,5% |
| `a_oficina_prometida` | evento | 3,5% |
| `imposto_baixo_sobrou` | evento | 3,5% |
| `grade_na_janela` | evento | 3,5% |
| `cidadania_italiana` | evento | 3,4% |
| `fiscalizacao` | evento | 3,4% |
| `filho_primeiro_salario` | npc | 3,4% |
| `chefe_hora_extra` | npc | 3,4% |
| `pescaria_no_pantanal` | evento | 3,4% |
| `cobra_voce` | npc | 3,3% |
| `dolar_disparou` | evento | 3,3% |
| `herdeiro_gastao` | evento | 3,3% |
| `a_aposta_da_fortuna` | evento | 3,2% |
| `prova_concurso` | evento | 3,2% |
| `o_dia_do_sonho_familia_grande` | evento | 3,2% |
| `o_ano_a_mais` | evento | 3,1% |
| `um_bicho_para_o_filho` | acao | 3,1% |
| `terapia` | acao | 3,1% |
| `amor_viaja_demais` | npc | 3,1% |
| `estatua` | jogada | 3,1% |
| `festa_surpresa` | evento | 3,1% |
| `o_trabalho_em_dupla` | evento | 3,0% |
| `pescaria_no_rio` | evento | 3,0% |
| `olimpiada` | acao | 3,0% |
| `grupo_de_jovens` | evento | 3,0% |
| `ajudar_na_roca` | acao | 3,0% |
| `a_prova_da_noite` | evento | 3,0% |
| `o_dia_do_sonho_amor_da_vida` | evento | 3,0% |
| `seis_minutos_antes` | evento | 3,0% |
| `cripto_de_novo` | acao | 2,9% |
| `contas_do_milhao` | evento | 2,9% |
| `adocao_chegou` | evento | 2,9% |
| `bolsa_derreteu` | evento | 2,9% |
| `juros_altos` | evento | 2,9% |
| `sorte_grande_estrela` | evento | 2,9% |
| `cobranca_de_notas` | npc | 2,9% |
| `crescer_devagar` | evento | 2,9% |
| `vender_picole` | acao | 2,9% |
| `pressao_alta` | evento | 2,9% |
| `a_roupa_sem_a_foto` | evento | 2,9% |
| `escolheu_bem` | npc | 2,8% |
| `balcao_da_familia` | evento | 2,8% |
| `chefe_injusto` | evento | 2,8% |
| `plantao_lotado` | evento | 2,8% |
| `imovel_na_baixa` | evento | 2,8% |
| `crise_no_setor` | evento | 2,8% |
| `o_turno_disputado` | evento | 2,8% |
| `o_restaurante_do_primeiro_encontro` | evento | 2,7% |
| `e_agora_com_tudo` | evento | 2,7% |
| `festa_do_seculo` | jogada | 2,7% |
| `o_cracha_guardado` | evento | 2,7% |
| `a_cerca_da_mata` | evento | 2,7% |
| `festa_de_15` | evento | 2,6% |
| `cripto_disparou` | evento | 2,6% |
| `festa_vazou` | evento | 2,6% |
| `cobranca_do_casamento` | npc | 2,5% |
| `chaves_do_apartamento` | evento | 2,5% |
| `a_turne_ou_a_casa` | evento | 2,5% |
| `olimpiada_do_instituto` | evento | 2,5% |
| `balcao_de_crianca` | evento | 2,5% |
| `a_lista_da_revista` | evento | 2,5% |
| `romance_no_trabalho` | evento | 2,5% |
| `cuidar_netos` | acao | 2,5% |
| `comecar_terapia` | evento | 2,4% |
| `festival_lotado` | evento | 2,4% |
| `escola_de_samba` | jogada | 2,4% |
| `o_lugar_que_voce_viu` | evento | 2,4% |
| `um_envelope_sem_nome` | evento | 2,4% |
| `family_office` | evento | 2,4% |
| `obra_grande_no_norte` | evento | 2,4% |
| `doenca_de_quem_ama` | evento | 2,4% |
| `proposta_de_compra` | evento | 2,4% |
| `casamento_do_filho` | evento | 2,3% |
| `o_dia_do_sonho_estrela` | evento | 2,3% |
| `pede_emprestado_a_voce` | npc | 2,3% |
| `blindar_contas` | acao | 2,3% |
| `bico_na_expansao` | evento | 2,3% |
| `antes_do_sinal` | evento | 2,3% |
| `namorar_depois_dos_60` | evento | 2,3% |
| `clientes_sumiram` | evento | 2,3% |
| `bancar_quem_sai` | jogada | 2,3% |
| `casamento_de_fortuna` | npc | 2,2% |
| `obra_ou_hospital` | evento | 2,2% |
| `crise_de_ansiedade` | evento | 2,2% |
| `assembleia_do_predio` | evento | 2,2% |
| `surto_no_bairro` | evento | 2,2% |
| `natal_com_politica` | evento | 2,2% |
| `a_aposta_escondida` | evento | 2,2% |
| `o_dono_quebrado_pede_emprego` | npc | 2,2% |
| `filho_passou_longe` | npc | 2,1% |
| `a_crise_do_setimo_ano` | evento | 2,1% |
| `pais_separados_natal` | evento | 2,1% |
| `conselho_de_fachada` | evento | 2,1% |
| `enchente_na_cidade` | evento | 2,1% |
| `inflacao_no_mercado` | evento | 2,1% |
| `mutirao_da_laje` | evento | 2,1% |
| `hospital_sem_insumo` | evento | 2,1% |
| `missa_em_familia` | acao | 2,0% |
| `shows_cancelados` | evento | 2,0% |
| `marca_em_alta` | evento | 2,0% |
| `processo_trabalhista` | evento | 2,0% |
| `crianca_ansiosa` | evento | 2,0% |
| `estatua_pichada` | evento | 2,0% |
| `heranca` | evento | 2,0% |
| `clinica_particular_contrata` | evento | 2,0% |
| `agro_na_cidade` | evento | 2,0% |
| `vicio_aposta` | evento | 2,0% |
| `cento_e_vinte_dias` | evento | 2,0% |
| `burnout_empresa` | evento | 2,0% |
| `colega_rouba_ideia` | npc | 1,9% |
| `cidadania_do_bisavo` | evento | 1,9% |
| `moto_na_chuva` | evento | 1,9% |
| `depois_do_cargo` | evento | 1,9% |
| `ex_nas_redes` | evento | 1,9% |
| `aprovado_concurso_estudo` | evento | 1,9% |
| `funcionario_genial` | evento | 1,9% |
| `auxilio_na_conta` | evento | 1,9% |
| `mutirao_de_cirurgias` | evento | 1,8% |
| `promessa_da_mae` | evento | 1,8% |
| `convite_igreja` | npc | 1,8% |
| `alguem_especial` | evento | 1,8% |
| `a_rede_na_varanda_dos_outros` | evento | 1,8% |
| `birra_no_mercado` | evento | 1,8% |
| `ex_reencontro` | evento | 1,8% |
| `oferece_ajuda` | npc | 1,7% |
| `concorrente_de_fora` | evento | 1,7% |
| `pib_recorde` | evento | 1,7% |
| `viralizou` | evento | 1,7% |
| `sociedade_amigo` | evento | 1,7% |
| `piramide_no_grupo` | npc | 1,7% |
| `cripto_derreteu` | evento | 1,7% |
| `a_medida_da_sirene` | evento | 1,7% |
| `setor_aquecido` | evento | 1,7% |
| `fila_do_posto` | evento | 1,7% |
| `amigo_pede_de_novo` | npc | 1,7% |
| `os_dois_carimbos` | evento | 1,7% |
| `confessar_o_esquema` | acao | 1,7% |
| `amigo_muda_de_cidade` | npc | 1,7% |
| `a_medida_da_agua` | evento | 1,7% |
| `greve_do_servidor` | evento | 1,7% |
| `a_bateria_disputada` | evento | 1,6% |
| `mural_de_problemas` | jogada | 1,6% |
| `show_no_bar` | evento | 1,6% |
| `emprego_tecnologia` | evento | 1,6% |
| `seguranca_particular` | evento | 1,6% |
| `tentacao_no_trabalho` | evento | 1,6% |
| `o_jantar_dos_ricos` | evento | 1,6% |
| `confeitaria_da_vo` | evento | 1,6% |
| `fim_do_amor` | npc | 1,6% |
| `so_por_hoje` | evento | 1,6% |
| `convite_para_candidatura` | evento | 1,6% |
| `cobranca_da_magoa` | npc | 1,6% |
| `a_medida_da_escola` | evento | 1,6% |
| `cursinho_comunitario` | evento | 1,5% |
| `filho_quer_carro` | evento | 1,5% |
| `o_caderno_molhado` | evento | 1,5% |
| `colega_happy_hour` | npc | 1,5% |
| `irmao_desempregado` | npc | 1,5% |
| `depois_da_venda` | evento | 1,5% |
| `o_que_pensa_de_voce` | npc | 1,5% |
| `dois_nomes_no_pedido` | evento | 1,5% |
| `bater_o_pe_com_o_chefe` | evento | 1,5% |
| `passear_pet` | acao | 1,4% |
| `emprego_educacao` | evento | 1,4% |
| `um_minuto_em_branco` | evento | 1,4% |
| `joelho_da_pelada` | evento | 1,4% |
| `la_fora_comprando` | evento | 1,4% |
| `meia_hora_sem_ninguem` | evento | 1,4% |
| `os_amigos_de_antes` | evento | 1,4% |
| `chantagem_do_esquema` | npc | 1,3% |
| `primeiro_funcionario` | evento | 1,3% |
| `duas_empresas_uma_agenda` | evento | 1,3% |
| `tarifa_do_app` | evento | 1,3% |
| `presidir_cpi` | evento | 1,3% |
| `contaram_do_esquema` | evento | 1,3% |
| `filho_cuida_de_voce` | npc | 1,3% |
| `equipe_para_desmontar` | jogada | 1,3% |
| `o_conselho_vetou` | evento | 1,3% |
| `sucessao_coroa` | evento | 1,3% |
| `escola_integral` | evento | 1,3% |
| `o_banco_da_praca` | evento | 1,3% |
| `festa_surpresa_para` | npc | 1,3% |
| `este_e_o_ano` | evento | 1,3% |
| `a_tregua_do_rival` | npc | 1,3% |
| `imposto_sobre_fortunas` | evento | 1,3% |
| `qualidade_premiada` | evento | 1,3% |
| `ex_namora_amigo` | evento | 1,2% |
| `rompimento` | npc | 1,2% |
| `colega_de_licenca` | evento | 1,2% |
| `ajudar_na_coleta` | evento | 1,2% |
| `carreira_futebol` | evento | 1,2% |
| `fiador` | npc | 1,2% |
| `posto_que_funciona` | evento | 1,2% |
| `tornar_se_dispensavel` | jogada | 1,2% |
| `assumir_negocio` | evento | 1,2% |
| `amor_paga_a_conta` | npc | 1,2% |
| `carregar_a_geladeira` | evento | 1,2% |
| `programa_de_moradia` | evento | 1,1% |
| `sucessao_regime` | evento | 1,1% |
| `nega_ajuda` | npc | 1,1% |
| `intercambio_pago` | evento | 1,1% |
| `embaixador_pede` | evento | 1,1% |
| `quarenta_e_nove` | evento | 1,1% |
| `passou_mal_de_novo` | npc | 1,1% |
| `amigo_lembra_zoeira` | npc | 1,1% |
| `cupula_la_fora` | evento | 1,1% |
| `o_rival_na_festa` | npc | 1,1% |
| `mae_quer_voltar_a_trabalhar` | evento | 1,1% |
| `fundacao_com_seu_nome` | evento | 1,1% |
| `proposta_sao_paulo` | evento | 1,1% |
| `vaga_na_capital` | evento | 1,1% |
| `ramo_em_crise` | evento | 1,1% |
| `tentar_outra_cidade` | evento | 1,1% |
| `joias_no_cofre` | evento | 1,1% |
| `ex_casou` | npc | 1,0% |
| `estrutura_parada` | evento | 1,0% |
| `irmaos_brigam` | evento | 1,0% |
| `tosse_cronica` | evento | 1,0% |
| `a_conta_da_van` | evento | 1,0% |
| `o_irmao_viu` | npc | 1,0% |
| `apresentacao_para_a_diretoria` | evento | 1,0% |
| `ferias_do_dono` | evento | 1,0% |
| `vereador` | evento | 1,0% |
| `a_conversa_que_faltava` | npc | 1,0% |
| `oitocentas_cadeiras` | evento | 1,0% |
| `comprar_de_quem` | evento | 1,0% |
| `arrojado_na_queda` | evento | 1,0% |
| `expandir_na_alta` | evento | 1,0% |
| `voltar_com_o_ex` | npc | 1,0% |
| `as_bodas` | evento | 1,0% |
| `gorjeta_boa` | evento | 1,0% |
| `depois_da_assembleia` | evento | 1,0% |
| `a_ultima_pagina` | evento | 0,9% |
| `oito_segundos` | evento | 0,9% |
| `apuracao_do_carnaval` | evento | 0,9% |
| `vontade_festa_de_80` | npc | 0,9% |
| `foto_de_campanha` | evento | 0,9% |
| `colega_cobre_voce` | npc | 0,9% |
| `a_medida_das_visitas` | evento | 0,9% |
| `demissao_com_fortuna` | evento | 0,9% |
| `a_empresa_sem_voce` | evento | 0,9% |
| `frete_sumiu` | evento | 0,9% |
| `reajuste_dos_servidores` | evento | 0,9% |
| `pix_para_a_cidade` | jogada | 0,9% |
| `faculdade_depois_dos_60` | npc | 0,9% |
| `saudade_de_la` | evento | 0,9% |
| `queda_do_cargo` | evento | 0,9% |
| `fila_do_emprego` | evento | 0,9% |
| `padrao_aperta` | evento | 0,9% |
| `rodada_grande` | evento | 0,9% |
| `compativel_para_medula` | evento | 0,9% |
| `aposentado_quer_ajudar_na_empresa` | npc | 0,9% |
| `nao_para_quieto` | evento | 0,9% |
| `aniversario_de_gemeos` | evento | 0,9% |
| `o_primeiro_neto` | evento | 0,9% |
| `emprestimo_de_volta` | evento | 0,9% |
| `a_medida_das_arvores` | evento | 0,8% |
| `preco_do_pao` | evento | 0,8% |
| `acampamento_na_porta` | evento | 0,8% |
| `solucao_inesperada` | evento | 0,8% |
| `salario_parcelado` | evento | 0,8% |
| `acordo_abriu_mercado` | evento | 0,8% |
| `bolsa_de_iniciacao` | evento | 0,8% |
| `amor_quer_mudar_de_carreira` | npc | 0,8% |
| `a_licitacao` | evento | 0,8% |
| `sair_de_casa_cedo` | evento | 0,8% |
| `a_assinatura_na_receita` | evento | 0,8% |
| `a_pasta_dos_filhos` | evento | 0,8% |
| `visitar_de_longe` | acao | 0,8% |
| `cara_de_comercial` | evento | 0,8% |
| `pai_namorando_de_novo` | npc | 0,8% |
| `importado_ficou_caro` | evento | 0,8% |
| `governo_que_voce_elegeu_frente_popular` | evento | 0,8% |
| `convite_do_partido` | evento | 0,8% |
| `ano_de_prejuizo` | evento | 0,7% |
| `o_guiche_fechado` | evento | 0,7% |
| `bancar_presidente` | jogada | 0,7% |
| `a_maquina_parou` | evento | 0,7% |
| `o_mural_do_boton` | evento | 0,7% |
| `mais_uma_mudanca` | evento | 0,7% |
| `setor_afundou` | evento | 0,7% |
| `casamento_dos_outros` | evento | 0,7% |
| `a_convocacao` | evento | 0,7% |
| `reforma_sem_fim` | evento | 0,7% |
| `o_recall` | evento | 0,7% |
| `depois_do_calote` | evento | 0,7% |
| `o_conselho_te_chama` | evento | 0,7% |
| `quem_achou_o_tesouro` | evento | 0,7% |
| `carona_de_madrugada` | npc | 0,7% |
| `lesao_grave` | evento | 0,7% |
| `greve_da_federal` | evento | 0,6% |
| `dizimo` | evento | 0,6% |
| `amigo_sumiu_e_voltou` | npc | 0,6% |
| `ferias_com_a_familia_do_amor` | npc | 0,6% |
| `vida_depois_da_condenacao` | evento | 0,6% |
| `ex_saudade_de_quem_foi` | evento | 0,6% |
| `irmao_aposentou` | evento | 0,6% |
| `dezessete_minutos` | evento | 0,6% |
| `happy_hour` | acao | 0,6% |
| `briga_por_heranca` | evento | 0,6% |
| `ainda_mora_com_pais` | evento | 0,6% |
| `volta_terra` | evento | 0,6% |
| `o_ponto_com_rampa` | evento | 0,6% |
| `estatua_derrubada` | evento | 0,6% |
| `tocar_o_negocio` | acao | 0,6% |
| `plano_de_saude_subiu` | evento | 0,6% |
| `trator_aos_dez` | evento | 0,6% |
| `renegociar_divida` | evento | 0,6% |
| `safra_da_fazenda` | evento | 0,6% |
| `bodas_de_prata` | evento | 0,6% |
| `gravidez_surpresa` | npc | 0,6% |
| `a_manchete_do_onibus` | evento | 0,6% |
| `favor_do_presidente` | evento | 0,6% |
| `familia_descobre_o_testamento` | evento | 0,6% |
| `a_volta_do_carrinho` | evento | 0,6% |
| `set_de_gravacao` | evento | 0,6% |
| `formatura_tardia` | evento | 0,5% |
| `a_auditoria` | evento | 0,5% |
| `doar_em_vida` | evento | 0,5% |
| `noite_da_apuracao` | evento | 0,5% |
| `fundacao` | jogada | 0,5% |
| `chefe_amigo` | evento | 0,5% |
| `a_primeira_frase` | evento | 0,5% |
| `time_a_venda` | evento | 0,5% |
| `tradutor_da_familia` | evento | 0,5% |
| `protesto_na_avenida` | evento | 0,5% |
| `ex_cobra` | npc | 0,5% |
| `proposta_da_europa` | evento | 0,5% |
| `reencontro_paixao` | evento | 0,5% |
| `ex_liga_de_madrugada` | npc | 0,5% |
| `cobranca_do_filho` | npc | 0,5% |
| `rua_contra_a_taxa_da_coroa` | evento | 0,5% |
| `dez_anos_de_empresa` | evento | 0,5% |
| `fazer_as_pazes` | acao | 0,5% |
| `feriado_na_praia` | evento | 0,5% |
| `rebaixamento` | evento | 0,5% |
| `segundo_carro` | evento | 0,5% |
| `obra_do_predio` | evento | 0,5% |
| `ano_no_prejuizo` | evento | 0,5% |
| `governo_que_voce_elegeu_centrao` | evento | 0,5% |
| `jantar_esfriou` | npc | 0,5% |
| `filho_parou_de_contar` | npc | 0,5% |
| `racionamento` | evento | 0,5% |
| `guerra_na_escola` | evento | 0,5% |
| `mesa_cheia` | evento | 0,4% |
| `desfile_de_sete_de_setembro` | evento | 0,4% |
| `apartamento_de_presente` | evento | 0,4% |
| `black_friday` | evento | 0,4% |
| `bola_autografada` | evento | 0,4% |
| `quem_cuida_de_quem_cuida` | evento | 0,4% |
| `a_cobranca_da_escola` | evento | 0,4% |
| `holding_da_familia` | evento | 0,4% |
| `ocorrencia_perigosa` | evento | 0,4% |
| `ajudar_com_a_casa` | acao | 0,4% |
| `o_ex_quer_um_cafe` | npc | 0,4% |
| `startup_dos_ex_funcionarios` | evento | 0,4% |
| `teste_por_indicacao` | evento | 0,4% |
| `desfile_das_campeas` | evento | 0,4% |
| `cancelado` | evento | 0,4% |
| `o_caso_vem_a_tona` | evento | 0,4% |
| `recaida_cigarro` | evento | 0,4% |
| `filial_fechando` | evento | 0,4% |
| `amigo_ficou_rico` | npc | 0,4% |
| `ninguem_diz_nao` | evento | 0,4% |
| `cobranca_no_telefone` | evento | 0,4% |
| `ameaca_de_sancao` | evento | 0,4% |
| `guerra_comercial` | evento | 0,4% |
| `o_dia_do_sonho_presidencia` | evento | 0,4% |
| `filho_quer_trabalhar_na_empresa` | npc | 0,4% |
| `papel_da_vida` | evento | 0,4% |
| `paparazzi` | evento | 0,4% |
| `concorrente_nova` | evento | 0,4% |
| `dolar_virou_salario` | evento | 0,4% |
| `tomar_o_poder` | jogada | 0,4% |
| `planilha_das_dividas` | evento | 0,4% |
| `desabafar_o_caso` | acao | 0,4% |
| `proposta_pelo_negocio` | evento | 0,4% |
| `emprego_artes` | evento | 0,4% |
| `construtora_quebrou` | evento | 0,4% |
| `a_sala_das_cartas` | evento | 0,4% |
| `fim_de_semana_no_sitio` | evento | 0,4% |
| `governo_que_voce_elegeu_alianca_da_ordem` | evento | 0,4% |
| `filho_distante` | npc | 0,4% |
| `a_conta_da_coroa` | evento | 0,4% |
| `lista_dos_mais_ricos` | evento | 0,4% |
| `feirao_limpa_nome` | evento | 0,4% |
| `infancia_no_palacio` | evento | 0,4% |
| `governo_que_voce_elegeu_bloco_liberal` | evento | 0,4% |
| `reconciliacao` | npc | 0,4% |
| `amor_desconfia` | npc | 0,3% |
| `quinze_de_quinze` | evento | 0,3% |
| `montadora_vai_fechar` | evento | 0,3% |
| `noite_de_corridas` | evento | 0,3% |
| `governo_que_voce_elegeu_corrente_verde` | evento | 0,3% |
| `calote_no_noticiario` | evento | 0,3% |
| `o_diploma_de_um_lado_so` | evento | 0,3% |
| `despejo` | evento | 0,3% |
| `o_mais_rico_quer_a_sua_empresa` | evento | 0,3% |
| `hit_viral` | evento | 0,3% |
| `a_capa_da_revista` | evento | 0,3% |
| `lembranca_primeiro_amor` | evento | 0,3% |
| `acoes_da_startup` | evento | 0,3% |
| `convite_para_o_palco_grande` | evento | 0,3% |
| `aluno_impossivel` | evento | 0,3% |
| `a_baba_foi_embora` | evento | 0,3% |
| `o_dia_do_sonho_imperio` | evento | 0,3% |
| `obra_parada` | evento | 0,3% |
| `os_partidos_na_sua_sala` | evento | 0,3% |
| `homenagem_no_trabalho` | evento | 0,3% |
| `treinar_no_clube` | acao | 0,3% |
| `robos_na_fabrica` | evento | 0,3% |
| `presidente_pediu_as_contas` | evento | 0,3% |
| `proposta_em_dolar` | evento | 0,3% |
| `promocao_em_outra_cidade` | evento | 0,3% |
| `a_caixa_dos_nao` | evento | 0,3% |
| `mordomias_reais` | evento | 0,3% |
| `a_parcela_do_banco` | evento | 0,3% |
| `intercambio` | evento | 0,3% |
| `o_laboratorio_apaga_a_luz` | evento | 0,3% |
| `royalties_secaram` | evento | 0,3% |
| `picadeiro` | evento | 0,3% |
| `obra_atrasada` | evento | 0,3% |
| `regra_sob_medida` | evento | 0,3% |
| `briga_de_casal` | npc | 0,3% |
| `filho_briga_na_escola` | npc | 0,3% |
| `confessar_o_caso` | acao | 0,3% |
| `a_seguranca_da_lista` | evento | 0,3% |
| `o_primeiro_bilhao` | evento | 0,3% |
| `o_rival_quer_comprar` | npc | 0,3% |
| `cobrar_divida` | acao | 0,3% |
| `festa_de_80` | acao | 0,3% |
| `cozinha_da_fundacao` | evento | 0,3% |
| `livro_viralizou` | evento | 0,3% |
| `critico_no_salao` | evento | 0,3% |
| `concorrente_quebrou` | evento | 0,3% |
| `emprego_negocios` | evento | 0,3% |
| `pedreiro_vale_ouro` | evento | 0,3% |
| `cliente_duvidoso` | evento | 0,3% |
| `ministro_pede_ajuste` | evento | 0,3% |
| `filho_convocado` | evento | 0,2% |
| `mestrado_fora` | evento | 0,2% |
| `vendas_recorde` | evento | 0,2% |
| `quebra_de_safra` | evento | 0,2% |
| `assinatura_real` | evento | 0,2% |
| `acusado_de_nepotismo` | evento | 0,2% |
| `amor_quadro_de_tarefas` | npc | 0,2% |
| `ex_internado` | evento | 0,2% |
| `renegociar_cartao` | acao | 0,2% |
| `a_escola_de_novo` | evento | 0,2% |
| `choque_de_culturas` | evento | 0,2% |
| `netos_nas_ferias` | evento | 0,2% |
| `deploy_de_sexta` | evento | 0,2% |
| `contrato_publicitario` | evento | 0,2% |
| `o_bicho_herdeiro` | evento | 0,2% |
| `quartel_sem_verba` | evento | 0,2% |
| `reencontro_amigo_brigado` | evento | 0,2% |
| `a_impressora_ligada` | evento | 0,2% |
| `turne_nacional` | evento | 0,2% |
| `edital_da_ciencia` | evento | 0,2% |
| `o_seu_sonho_nas_maos` | evento | 0,2% |
| `vaga_na_empresa_dele` | npc | 0,2% |
| `layoff_por_email` | evento | 0,2% |
| `trazer_a_copa` | jogada | 0,2% |
| `as_visitas_de_novo` | evento | 0,2% |
| `segredo_de_familia` | npc | 0,2% |
| `greve_geral` | evento | 0,2% |
| `escandalo_do_lobby` | evento | 0,2% |
| `onde_os_minutos_se_perdiam` | evento | 0,2% |
| `filho_apresenta_namoro` | npc | 0,2% |
| `etiqueta_real` | evento | 0,2% |
| `peneira_do_sobrenome` | evento | 0,2% |
| `governo_que_voce_elegeu_coalizao_dos_costumes` | evento | 0,2% |
| `burnout` | evento | 0,2% |
| `carro_de_presente` | evento | 0,2% |
| `emprego_engenharia` | evento | 0,2% |
| `a_cidade_sem_onibus` | evento | 0,2% |
| `celular_dos_pais` | npc | 0,2% |
| `internato_real` | evento | 0,2% |
| `pane_no_voo` | evento | 0,2% |
| `sancao_parou_o_porto` | evento | 0,2% |
| `governo_que_voce_elegeu_bloco_do_trabalho` | evento | 0,2% |
| `juros_altos_na_fatura` | evento | 0,2% |
| `decreto_da_economia` | evento | 0,2% |
| `a_ultima_vaga` | evento | 0,2% |
| `os_onibus_de_novo` | evento | 0,2% |
| `aluguel_com_nome_sujo` | evento | 0,2% |
| `naturalizacao` | evento | 0,2% |
| `cliente_preso` | evento | 0,2% |
| `carro_de_luxo_na_rua` | evento | 0,2% |
| `divida_publica_assusta` | evento | 0,2% |
| `segunda_chance` | npc | 0,2% |
| `contaram_do_caso` | evento | 0,2% |
| `estagio_do_pai` | evento | 0,2% |
| `circo_vai_embora` | evento | 0,2% |
| `o_preco_remarcado` | evento | 0,2% |
| `violencia_vira_manchete` | evento | 0,2% |
| `a_janela_da_sala` | evento | 0,2% |
| `aperto_do_mes` | evento | 0,2% |
| `vaga_no_agro` | evento | 0,2% |
| `ex_aluno` | evento | 0,2% |
| `filho_quer_capital` | npc | 0,2% |
| `cliente_perdeu_tudo` | evento | 0,2% |
| `vista_da_cobertura` | evento | 0,2% |
| `safra_recorde` | evento | 0,1% |
| `caixa_sobrando` | evento | 0,1% |
| `cargo_no_gabinete` | evento | 0,1% |
| `final_da_copa` | evento | 0,1% |
| `oposicao_na_tv` | evento | 0,1% |
| `chefe_elogia` | npc | 0,1% |
| `o_veterano` | evento | 0,1% |
| `confessar_a_divida` | acao | 0,1% |
| `negocio_em_crise` | evento | 0,1% |
| `vestibular_preparado` | evento | 0,1% |
| `transito_de_sp` | evento | 0,1% |
| `turno_extra_na_fabrica` | evento | 0,1% |
| `os_dois_lados` | evento | 0,1% |
| `filho_quer_curso_caro` | npc | 0,1% |
| `protesto_na_praca` | evento | 0,1% |
| `cavalo_campeao` | evento | 0,1% |
| `padrinho_casamento` | npc | 0,1% |
| `irmao_separou` | npc | 0,1% |
| `devedor_some` | npc | 0,1% |
| `contaram_da_festa` | evento | 0,1% |
| `as_casas_de_novo` | evento | 0,1% |
| `a_lingua_de_novo` | evento | 0,1% |
| `o_ministro_liga` | evento | 0,1% |
| `general_ambicioso` | evento | 0,1% |
| `operacao_no_gabinete` | evento | 0,1% |
| `assumir_a_fazenda` | evento | 0,1% |
| `paciente_famoso` | evento | 0,1% |
| `exportacao_bate_recorde` | evento | 0,1% |
| `a_opa_da_rival` | evento | 0,1% |
| `filho_adolescente_porta` | npc | 0,1% |
| `filho_planilha_da_velhice` | npc | 0,1% |
| `a_copa_chegou` | evento | 0,1% |
| `a_sirene_de_novo` | evento | 0,1% |
| `a_avenida_com_o_seu_nome` | evento | 0,1% |
| `o_logo_no_aeroporto` | evento | 0,1% |
| `quanto_e_isso` | evento | 0,1% |
| `mansao_vazia` | evento | 0,1% |
| `fronteira_fechada` | evento | 0,1% |
| `o_cartel_vazou` | evento | 0,1% |
| `chefe_magoado_cobra` | npc | 0,1% |
| `fabrica_de_municao` | evento | 0,1% |
| `proposta_remota` | evento | 0,1% |
| `bonus_do_banco` | evento | 0,1% |
| `ferias_coletivas` | evento | 0,1% |
| `rival_bilionario` | evento | 0,1% |
| `oferta_pela_subsidiaria` | evento | 0,1% |
| `paparazzi_real` | evento | 0,1% |
| `caso_do_poderoso` | evento | 0,1% |
| `safra_ou_geada` | evento | 0,1% |
| `tentar_a_vida_na_europa` | evento | 0,1% |
| `cura_de_doenca` | jogada | 0,1% |
| `quando_voce_vende` | evento | 0,1% |
| `crise_internacional` | evento | 0,1% |
| `o_processo_da_marca` | npc | 0,1% |
| `filho_hamburgueria` | npc | 0,1% |
| `a_moradora_e_o_robo` | evento | 0,1% |
| `grupo_na_capa` | evento | 0,1% |
| `dalva_disse_nao` | evento | 0,1% |
| `conselho_quer_ceo` | evento | 0,1% |
| `imposto_do_ano` | evento | 0,1% |
| `pais_envelhecem` | npc | 0,1% |
| `pais_aposentados` | npc | 0,1% |
| `caramelo_envelhece` | npc | 0,1% |
| `chantagem_do_caso` | npc | 0,1% |
| `a_divida_vem_a_tona` | evento | 0,1% |
| `aluguel_caro` | evento | 0,1% |
| `concurso_em_brasilia` | evento | 0,1% |
| `programa_espacial` | jogada | 0,1% |
| `resultado_da_pesquisa` | evento | 0,1% |
| `floresta_invadida` | evento | 0,1% |
| `a_agua_de_novo` | evento | 0,1% |
| `eleicao_de_fachada` | evento | 0,1% |
| `escola_militar` | evento | 0,1% |
| `ficar_no_poder` | jogada | 0,1% |
| `amor_vai_embora` | npc | 0,1% |
| `o_neto_no_fim_de_semana` | evento | 0,1% |
| `elefante_branco` | evento | 0,1% |
| `sequestro_frustrado` | evento | 0,1% |
| `as_arvores_de_novo` | evento | 0,1% |
| `jubileu` | evento | 0,1% |
| `a_opa_do_fundo` | evento | 0,1% |
| `parcela_da_tv` | npc | 0,1% |
| `filho_pede_ajuda` | npc | 0,1% |
| `amor_sempre_trabalhando` | npc | 0,1% |
| `contaram_da_divida` | evento | 0,1% |
| `bolsa_na_faculdade` | evento | 0,1% |
| `negocio_da_familia_quebra` | evento | 0,1% |
| `giz_do_proprio_bolso` | evento | 0,1% |
| `lancamento` | evento | 0,1% |
| `ex_aluna_da_fundacao` | evento | 0,1% |
| `sucessao_na_empresa` | evento | 0,1% |
| `conselho_dos_generais` | evento | 0,1% |
| `plantao_que_nao_acaba` | evento | 0,1% |
| `fa_obcecado` | evento | 0,1% |
| `guerra_de_precos` | evento | 0,1% |
| `faltou_gente` | evento | 0,1% |
| `leilao_da_obra` | evento | 0,1% |
| `bonanca_no_governo` | evento | 0,1% |
| `fim_carreira` | evento | 0,1% |
| `filho_foi_embora` | npc | 0,1% |
| `cursinho_paga_bem` | evento | 0,1% |
| `hospital_da_fundacao` | evento | 0,1% |
| `patente_da_cura` | evento | 0,1% |
| `asteroide_com_seu_nome` | evento | 0,1% |
| `receita_no_seu_pe` | evento | 0,1% |
| `herdeiros_de_olho` | evento | 0,1% |
| `rua_com_seu_nome` | evento | 0,1% |
| `fusao_de_iguais` | evento | 0,1% |
| `o_sindicato_dos_dez_mil` | evento | 0,1% |
| `receita_recorde` | evento | 0,1% |
| `casamento_real` | evento | 0,1% |
| `anos_depois_do_poder` | evento | 0,1% |
| `importado_invadiu` | evento | 0,1% |
| `zona_franca` | evento | 0,0% |
| `clientes_em_panico` | evento | 0,0% |
| `nova_tentativa_da_pesquisa` | evento | 0,0% |
| `convite_para_ministro` | evento | 0,0% |
| `capa_de_revista` | evento | 0,0% |
| `cobrir_a_tatuagem` | evento | 0,0% |
| `cade_investiga` | evento | 0,0% |
| `as_criancas_perguntam` | npc | 0,0% |
| `o_neto_pergunta_do_sonho` | evento | 0,0% |
| `cofrinho_cheio` | evento | 0,0% |
| `cpi_da_campanha` | evento | 0,0% |
| `carta_branca` | evento | 0,0% |
| `quem_manda_se_voce_faltar` | evento | 0,0% |
| `vida_depois_da_coroa` | evento | 0,0% |
| `shopping_lotado` | evento | 0,0% |
| `helicoptero_no_teto` | evento | 0,0% |
| `jatinho_para_onde` | evento | 0,0% |
| `dono_do_clube` | evento | 0,0% |
| `filho_missao` | npc | 0,0% |
| `o_preco_do_imperio` | evento | 0,0% |
| `fundar_uma_cidade` | jogada | 0,0% |
| `inauguracao_da_cidade` | evento | 0,0% |
| `desvio_na_fundacao` | evento | 0,0% |
| `abrir_capital` | evento | 0,0% |
| `acionistas_furiosos` | evento | 0,0% |
| `subsidiaria_esquecida` | evento | 0,0% |
| `primeiro_balanco_na_bolsa` | evento | 0,0% |
| `greve_do_piso` | evento | 0,0% |
| `conta_na_suica` | evento | 0,0% |
| `tribunal_internacional` | evento | 0,0% |
| `ilha_particular` | evento | 0,0% |
| `festa_no_iate` | evento | 0,0% |
| `jornal_e_o_aliado` | evento | 0,0% |
| `restaurar_a_monarquia` | jogada | 0,0% |
| `a_placa_ou_a_bolsa` | evento | 0,0% |
| `a_promessa_cobrada` | evento | 0,0% |
| `cidade_alagou` | evento | 0,0% |
| `prefeito_da_cidade_nova` | evento | 0,0% |
| `taxar_grandes_fortunas` | evento | 0,0% |
| `conglomerado_com_desconto` | evento | 0,0% |
| `a_empresa_anda_sozinha` | evento | 0,0% |
| `o_credito_sumiu` | evento | 0,0% |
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
| `fundacao_premio` | evento | 0,0% |
| `apagao` | evento | 0,0% |
| `dono_do_brasil` | evento | 0,0% |
| `boicote_ao_traidor` | evento | 0,0% |
| `onu_nao_reconhece` | evento | 0,0% |
| `greve_na_ilha` | evento | 0,0% |
| `segundo_foguete` | evento | 0,0% |
| `memorial_da_missao` | evento | 0,0% |
| `mensagem_de_marte` | evento | 0,0% |
| `documentario` | evento | 0,0% |
| `o_grupo_no_pib` | evento | 0,0% |
| `trabalhar_para_que` | evento | 0,0% |
| `o_ministro_na_sala` | evento | 0,0% |

</details>

## Qualidades

- **Ganhas na simulação (de quem joga):** 257 · **mudaram algo em pelo menos uma vida:** 257
- **Qualidades que nunca dispararam nada:** `meio_irmao`

## Distribuições

**Idade de morte** — média 71,0 · p10 55 · p25 62 · mediana 71 · p75 80 · p90 88

```
até 19                                        0,3%
20–29                                         0,4%
30–39          █                              0,6%
40–49          ███                            3,3%
50–59          ██████████████                 13,5%
60–69          ██████████████████████████████ 28,2%
70–79          ████████████████████████████   26,3%
80–89          █████████████████████          19,8%
90–99          ███████                        6,8%
100+           █                              0,8%
```

**Patrimônio ao morrer** (reais de hoje) — p10 R$ 209 mil · p25 R$ 703 mil · mediana R$ 3,6 milhões · p75 R$ 25 milhões · p90 R$ 64 milhões

```
negativo       █                              0,9%
até 10 mil                                    0,5%
10–50 mil      █                              1,5%
50–200 mil     ████                           6,9%
200 mil–1 mi   ██████████████                 21,0%
1–5 mi         ███████████████                22,9%
5 mi+          ██████████████████████████████ 46,4%
```

**Felicidade média ao longo da vida** — p10 60 · mediana 75 · p90 86

```
até 29                                        0,0%
30–39                                         0,1%
40–49          █                              1,2%
50–59          ███████                        8,2%
60–69          ███████████████████            24,4%
70–79          ██████████████████████████████ 37,8%
80+            ██████████████████████         28,2%
```

## Estratégias

Uma estratégia fixa que vence todas as outras nos três critérios (idade, patrimônio e felicidade) significa que o jogo tem resposta certa.

| Estratégia | Idade média de morte | Patrimônio mediano | Felicidade média | Storylets por vida | Ações por vida | Com causa | Vidas com 3 viradas | Saturação V5 |
|---|---|---|---|---|---|---|---|---|
| primeira | 66,2 | R$ 608 mil | 66,3 | 60,7 | 162,6 | 73,5 | 100% | 52% |
| cautelosa | 83,4 🏆 | R$ 31 milhões 🏆 | 76,0 | 70,1 | 179,4 | 82,2 | 100% | 53% |
| arriscada | 59,7 | R$ 3,8 milhões | 81,6 🏆 | 57,2 | 146,0 | 129,5 | 100% | 51% |
| aleatoria | 74,5 | R$ 2,2 milhões | 70,7 | 66,3 | 135,1 | 93,5 | 100% | 46% |

Nenhuma estratégia fixa vence nos três critérios.

### Causas de morte mais comuns

- 13,5% — de câncer, depois de uma luta longa e cheia de piadas ruins
- 13,1% — num hospital do SUS que fez tudo o que podia, e fez muito
- 12,3% — de um AVC, numa terça-feira sem graça
- 8,2% — de pneumonia, depois de teimar que era só uma gripe
- 6,8% — numa cirurgia simples que não foi tão simples
- 6,1% — de complicações de uma queda no banheiro
- 5,2% — de velhice, dormindo, num domingo depois do almoço
- 4,8% — em paz, no meio de uma soneca que era para ser rápida

## Como medimos

- **Saturação Vk:** das instâncias de storylet distintas apresentadas na k-ésima vida de um jogador (eventos do diretor e iniciativas de personagens; ações do jogador, linhas curtas e narrativas de regra não contam), a fração que já tinha aparecido em alguma vida anterior do mesmo jogador. Instância = storylet + papel envolvido; alternâncias de texto não contam.
- **Assinatura da vida:** origem (classe e tipo de família), classe final (6 faixas de patrimônio), carreira, estado civil, marca principal (a que mais causou eventos depois) e categoria da causa da morte. Contamos as distintas em blocos intercalados de 1.000 vidas; entre parênteses, a mesma conta sem a origem.
- **Mobilidade:** quintis da riqueza da família ao nascer × quintis do patrimônio ao morrer. Nem determinista (tudo na diagonal) nem aleatória (correlação perto de zero).
- **Mudança de estado:** atributo de quem joga que andou 0,5 ponto ou mais, patrimônio R$ 500 ou mais, renda R$ 600 por ano ou mais, qualidade ganha ou perdida, contada por entrada do livro-razão. É do jogador quando a entrada é uma escolha ou uma ação dele.
- **CPU por vida:** o tempo de uma vida (nascer, os robôs decidindo e o motor), medido numa amostra de 240 vidas rodada sozinha depois das outras. As outras rodam em 4 trabalhadores, um por núcleo, e cada vida demora mais quando elas dividem a máquina. O relatório sai igual com qualquer número de trabalhadores, menos o tempo.
- **Toques:** nascer + um por verbo da ficha (dos 18 aos 40, até dois por ano) ou pelo +1 ano + um por escolha + três por operação na folha Dinheiro (abrir, escolher, confirmar).

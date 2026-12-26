# Métricas do túnel de vento

Gerado por `npm run tunel`. Não edite à mão: rode o túnel e faça commit do resultado.

**10.000 vidas** (4 estratégias × 125 jogadores × 20 vidas seguidas, com memória entre vidas) · semente 20261006 · conteúdo: 748 eventos, 148 de personagens, 122 ações, 2184 escolhas, 239 linhas, 214 cadeias de 3+ anos.

## Metas permanentes

| Meta | Situação | Detalhe |
|---|---|---|
| Zero storylets mortos | ✅ | 0 mortos |
| O estado é íntegro depois de cada ano: números finitos e nos limites, o dinheiro do mundo somando zero, as dívidas nos contratos, o tempo e a família coerentes, a clientela dentro do mercado (missão AAA) | ✅ | 0 problemas em 782458 anos (as vidas sorteadas e as de origem escolhida), mais as gerações das dinastias |
| Todo real tem contraparte: as contas fecham em toda entrada (fatia 1.1) | ✅ | 0 problemas em 4332686 entradas |
| Toda dívida tem credor: o que se deve é o que o banco tem a receber, em toda entrada (fatia 1.2) | ✅ | 0 problemas em 4990973 entradas (as vidas sorteadas, as de origem escolhida e as gerações das dinastias) |
| Nenhum filho apaga outro: os filhos que a vida teve estão todos no estado (fatia 1.4a) | ✅ | 0 em 11056 vidas |
| Nenhum storylet não-repetível repetido na mesma vida | ✅ | 0 repetições |
| Nenhuma estratégia fixa domina | ✅ | nenhuma domina |

## O dinheiro de uma vida, por contraparte (fatia 1.1)

De quem veio e para quem foi o dinheiro de quem joga na vida inteira, pelo extrato do livro: a mediana entre as vidas que tiveram o fluxo (positivo entrou). Os 16 fluxos mais comuns.

| Fluxo | Contraparte | Vidas com ele | Mediana por vida |
|---|---|---|---|
| Ações do ano | o mercado | 100,0% | R$ 25 mil |
| Inflação no dinheiro parado | os preços | 99,9% | -R$ 595 mil |
| Acontecimentos | o mercado | 99,9% | -R$ 5,1 mil |
| Custo de vida | o mercado | 99,8% | -R$ 627 mil |
| Padrão de vida | o mercado | 99,6% | -R$ 8,3 milhões |
| Bico | o mercado | 99,6% | R$ 45 mil |
| Salário | o mercado | 96,7% | R$ 3,4 milhões |
| Juro da renda fixa | o governo | 86,0% | R$ 240 mil |
| Imposto | o governo | 84,9% | -R$ 105 mil |
| Cotação dos investimentos | os preços | 82,8% | R$ 550 mil |
| Imposto mais baixo | o governo | 82,5% | R$ 101 mil |
| Auxílio | o governo | 79,6% | R$ 14 mil |
| Juros da dívida | o banco | 79,4% | -R$ 1,8 mil |
| Compras e vendas | o mercado | 74,0% | -R$ 2,6 milhões |
| Manutenção dos bens | o mercado | 74,0% | -R$ 920 mil |
| Gastos da velhice | o mercado | 67,5% | -R$ 857 mil |

## As dívidas como contrato (fatia 1.2)

Toda dívida de quem joga é um contrato com o banco: o cheque especial, o empréstimo de uma escolha, o financiamento (com o imóvel em garantia) e o acordo de uma renegociação. Por estratégia, nas vidas sorteadas:

| Estratégia | Financiou | Nome sujo | Anos sujo (mediana, entre as sujas) | Acordo | Caducou | Leilão | Nome limpo de novo |
|---|---|---|---|---|---|---|---|
| primeira | 0,0% | 9,0% | 6,0 | 8,6% | 5,6% | 0,0% | 7,2% |
| cautelosa | 0,0% | 1,4% | 0,0 | 1,4% | 0,0% | 0,0% | 0,0% |
| arriscada | 95,4% | 21,0% | 1,0 | 10,4% | 3,5% | 15,3% | 16,0% |
| aleatoria | 50,6% | 15,0% | 1,0 | 9,3% | 1,9% | 7,5% | 7,7% |

| Portão | Situação | Valor |
|---|---|---|
| O nome sujo acontece, mas não é a regra: entre 2% e 25% das vidas | ✅ | 11,6% |
| Renegociar muda a história: pela dívida sem garantia, o nome fica sujo menos tempo com acordo do que esperando (média por vez que sujou) | ✅ | 0,95 anos com acordo (821 vezes) × 3,15 sem (660 vezes; p90 5) |
| Financiar tem risco, não sentença: de quem financiou, entre 1% e 25% perde o imóvel em leilão | ✅ | 15,6% de 3651 vidas que financiaram |
| Dívida atrasada caduca: acontece, e em no máximo metade das vidas com o nome sujo | ✅ | 2,8% das vidas; 23,7% das sujas |

## O Tesouro (bloco B)

Quem joga empresta ao governo comprando título: a taxa fica travada na compra, o cupom cai na conta todo ano (o tesouro paga), o valor volta no vencimento e vender antes é pelo preço do dia. Com a dívida acima de 100% do PIB, numa recessão ou numa crise, o governo pode dar calote: quem tinha título e renda fixa perde. Por estratégia, nas vidas sorteadas:

| Estratégia | Comprou pela folha | Compras (média de quem comprou) | Ganhou título numa história | Cupons na vida (mediana de quem teve título) | Venceram | Vendeu antes (com lucro) | Viu um calote | Perdeu no calote (mediana de quem perdeu) |
|---|---|---|---|---|---|---|---|---|
| primeira | 0,0% | — | 32,2% | R$ 45 mil | 674 | 0 (0) | 1,0% | R$ 105 mil (3 vidas) |
| cautelosa | 99,0% | 5,4 | 46,1% | R$ 1,5 milhão | 13701 | 30 (22) | 1,4% | R$ 472 mil (15 vidas) |
| arriscada | 0,0% | — | 13,2% | R$ 7,6 mil | 142 | 122 (55) | 2,2% | R$ 391 milhões (33 vidas) |
| aleatoria | 88,2% | 2,5 | 14,2% | R$ 42 mil | 3418 | 1742 (896) | 1,2% | R$ 8,5 mil (9 vidas) |

| Portão | Situação | Valor |
|---|---|---|
| Emprestar ao governo é escolha: alguma estratégia compra título pela folha em pelo menos 30% das vidas, e outra em menos de 5% | ✅ | primeira 0,0%, cautelosa 99,0%, arriscada 0,0%, aleatoria 88,2% |
| O calote é raro: entre 0,2% e 5% das vidas veem um | ✅ | 1,4% (143 vidas) |
| Quem perde no calote é quem tinha a dívida: nada sai de quem joga fora dos títulos e da renda fixa | ✅ | 0 vidas |

## A coroa (bloco C)

Quem tem coroa (o monarca do Brasil e quem é soberano da ilha que fundou) escolhe como ela recebe: o salário da Casa Real, uma parte dos impostos ou a taxa da coroa. A dotação é a renda de quem reina, paga pelo tesouro ou pela ilha, e a aprovação anda para mais baixo com a parte dos impostos e mais ainda com a taxa. 192 vidas tiveram coroa (todas as vidas do túnel, com as de origem escolhida e as dinastias):

| Forma | Anos de coroa | Dotação por ano (média) | Quedas por 100 anos |
|---|---|---|---|
| salário da Casa Real | 2960 | R$ 8,2 milhões | 0,4 |
| parte dos impostos | 1223 | R$ 969 milhões | 0,3 |
| taxa da coroa | 1792 | R$ 20 bilhões | 0,6 |

A ilha: 31 vidas fundaram ou herdaram uma. População no fim: p10 1767, mediana 2544, p90 3296.

| Portão | Situação | Valor |
|---|---|---|
| A taxa da coroa tem preço: por ano de coroa, ela cai mais com a taxa do que com o salário | ✅ | 0,6 quedas por 100 anos com a taxa (1792 anos) × 0,4 com o salário (2960 anos) |
| A ilha vive: a população de toda ilha andou desde a fundação, e a taxa da coroa a esvazia | ✅ | 31 ilhas; mediana de 2920 habitantes sem a taxa (18) e 1767 com 5 anos ou mais de taxa (6) |
| Toda dotação tem coroa por trás: nenhum real dela para quem não reina | ✅ | 0 vidas |

## O Estado pesquisa (bloco D)

Quem governa decide quanto do orçamento vai para a ciência: cortada, regular ou prioridade (de 0,3% a 0,9% do PIB, pagos pelo Tesouro). A tecnologia do país anda devagar para onde a ciência e a escola levam e volta como crescimento, saúde pública e tração das empresas. Nas vidas sorteadas:

| Ciência | Anos | A tecnologia por ano |
|---|---|---|
| cortada | 172858 | -0,70 |
| regular | 346151 | -0,04 |
| prioridade | 188374 | +0,75 |

A tecnologia ao morrer: p10 42,5, mediana 49,9, p90 58,4. Descobertas por 100 vidas: a cura 16,9, o satélite 17,1, a patente 16,7; 28,6% das vidas veem uma. A fuga de cérebros: 26,0% das vidas.

| Portão | Situação | Valor |
|---|---|---|
| A ciência paga vira tecnologia: com a prioridade, a tecnologia do país sobe; com a ciência cortada, cai | ✅ | cortada -0,70 por ano (172858 anos) · regular -0,04 por ano (346151 anos) · prioridade +0,75 por ano (188374 anos) |
| O país termina diferente: a tecnologia ao morrer tem p90 − p10 ≥ 10 pontos | ✅ | p10 42,5 · mediana 49,9 · p90 58,4 |
| A descoberta acontece e tem porquê: em 10% a 70% das vidas, e ≥ 60% delas apontam a decisão que pôs a ciência como prioridade | ✅ | 28,6% das vidas; 89,4% de 5073 descobertas com a decisão de causa |

## A defesa (bloco E)

Quem governa decide a defesa (desmobilizada, regular ou reforçada) e encomenda sistemas de armamento, que vão para a dívida na hora e somam à capacidade quando chegam. A capacidade das Forças Armadas dissuade: com um país que sanciona e anda frio, a guerra pode começar, e a chance dobra a cada 15 pontos abaixo de 50. Nas vidas sorteadas:

| Defesa | Anos | A capacidade por ano |
|---|---|---|
| desmobilizada | 180222 | -0,84 |
| regular | 348261 | -0,01 |
| reforçada | 178900 | +0,85 |

A capacidade ao morrer: p10 43,3, mediana 49,6, p90 57,7. Encomendas por 100 vidas: 7,0 (645 entregas). Guerras por 100 vidas: 3,3, em 3,3% das vidas; acabaram em vitória 70, derrota 87 e cessar-fogo 159, com 3,6 anos em média. Pedidos de paz: 2; convocações: 80; 0,3% das vidas voltaram da guerra com a marca.

| Portão | Situação | Valor |
|---|---|---|
| A defesa paga vira capacidade: com a defesa reforçada, a capacidade sobe; desmobilizada, cai | ✅ | desmobilizada -0,84 por ano (180222 anos) · regular -0,01 por ano (348261 anos) · reforçada +0,85 por ano (178900 anos) |
| A guerra é rara e tem porquê: em 0,5% a 8% das vidas, e ≥ 70% dos começos apontam a decisão que esfriou a relação | ✅ | 3,3% das vidas; 91,3% de 332 guerras com a decisão de causa |
| A capacidade dissuade: nos anos de ameaça, a guerra começa mais com o quartel abaixo de 60 do que acima | ✅ | quartel fraco: 3,8% de 4912 anos · forte: 3,0% de 4940 anos |
| A guerra custa: o crescimento nos anos de guerra fica ≥ 1,5 ponto abaixo do dos anos de paz | ✅ | -2,95% em 1184 anos de guerra · 1,14% nos de paz |
| Toda guerra acaba: nenhuma passa do oitavo ano | ✅ | a mais longa: 8 anos |

## O poder que passa (bloco F)

A coroa, o Regime e a ilha passam a quem continua a história: em vida (o pai ou a mãe que reinava morre) e na herança (seja quem for que herde), agora ou aos 18, e quem governava espera a resposta, sem interregno. Quem tem cargo vive dele, e o poder também se toma: o golpe, o autogolpe, a emenda e a coroa restaurada. Nas vidas sorteadas, nas de origem escolhida e nas gerações das dinastias (com 80 dinastias que nascem na família real ou no Regime):

Sucessões que chegaram a quem tinha 18 anos ou mais: 398 em vida (100,0% com resposta) e 109 na herança (99,1%). De 112 herdeiros que começaram na fila, 63,4% reinaram.

| Jogada | Tentativas | Deram certo | Por estratégia (tentativas nas vidas sorteadas) |
|---|---|---|---|
| Tomar o poder (liderar os quartéis ou financiar os generais) | 32 | 68,8% | primeira 0 · cautelosa 0 · arriscada 0 · aleatoria 2 |
| Fechar o Congresso (o autogolpe de quem é presidente) | 45 | 57,8% | primeira 0 · cautelosa 0 · arriscada 1 · aleatoria 0 |
| Mudar a Constituição para mais um mandato | 2 | 100,0% | primeira 0 · cautelosa 0 · arriscada 0 · aleatoria 1 |
| Restaurar a monarquia no plebiscito | 66 | 33,3% | primeira 0 · cautelosa 0 · arriscada 0 · aleatoria 0 |

| Portão | Situação | Valor |
|---|---|---|
| A coroa passa: toda coroa, Regime ou ilha que chega a quem joga com 18 anos ou mais tem resposta, em vida e na herança (≥ 20 casos de cada) | ❌ | em vida 100,0% de 398 · na herança 99,1% de 109 |
| O poder se toma, e é aposta: golpes e autogolpes são tentados (≥ 20 vezes) e dão certo em 15% a 85% das tentativas | ✅ | 77 tentativas, 62,3% deram certo |

## A rede (missão Ω1)

As pessoas passam a ter identidade: o amor que vai embora vira ex, os irmãos nascem e vivem ao fundo, o colega e o chefe vêm com o trabalho (`docs/auditoria-omega.md`). Nas vidas sorteadas, cada vida tem em média 13,4 pessoas diferentes, 0,31 ex, 1,57 irmãos (0,86 nascidos depois de quem joga) e 4,32 pessoas do trabalho.

| Portão | Situação | Valor |
|---|---|---|
| A rede vive: ≥ 25% das vidas têm um ex e ≥ 60% têm um irmão | ✅ | ex em 25,4% · irmão em 80,0% |
| As pessoas da rede contam a vida: ≥ 3 entradas visíveis por vida com um irmão, um ex, o colega ou o chefe | ✅ | 4,1 entradas por vida, com 13,4 pessoas por vida |
| A mesma pessoa muda de papel: o ex que volta, o colega que vira amigo e o romance do trabalho acontecem (≥ 10 vezes cada) | ✅ | ex que voltou 51 · colega que virou amigo 20 · romance do trabalho 46 |

## Os verbos sociais (missão Ω2)

Quando a resposta é de uma pessoa, ela decide pelo estado e pela memória dela e diz por quê (`decisao.ts`); o empréstimo entre pessoas é uma promissória, com parcela, atraso, quitação e calote (`promissorias.ts`). Nas vidas sorteadas: 17,5 respostas por vida, sim em 45,8%, e 56,3% delas com o porquê apontando um ano anterior.

| Portão | Situação | Valor |
|---|---|---|
| A pessoa decide: ≥ 60% das vidas têm um pedido respondido por alguém, e o sim fica entre 30% e 80% das respostas | ✅ | 65,5% das vidas · 17,5 respostas por vida · sim em 45,8% |
| O porquê cita o passado: ≥ 25% das respostas dizem a lembrança que pesou ("…, aos 31") ou a dívida em aberto | ✅ | 56,3% das respostas |
| O empréstimo entre pessoas acontece e acaba dos dois jeitos: em ≥ 10% das vidas, e dos que acabam, ≥ 50% quitados e ≥ 3% em calote | ✅ | em 36,4% das vidas (16444 empréstimos: 16045 pegos, 399 feitos) · 12503 quitados, 1578 calotes, 4193 parcelas atrasadas |

## Os projetos (missão Ω3)

Quem joga declara o que quer da vida; as etapas são condições do estado, e o fim vai para o livro com o começo de causa (`projetos.ts`). Por projeto, começados / conquistados: sair_das_dividas 1782 / 1440 · casa_propria 3682 / 2199 · ter_um_filho 2286 / 1804 · negocio_proprio 6892 / 58 · reparar_relacao 237 / 51 · cuidar_da_saude 3253 / 38 · primeiro_milhao 3255 / 2551 · casar 1011 / 688 · diploma 3250 / 544 · estrela 628 / 266 · imperio 894 / 42 · presidencia 1344 / 38 · familia_grande 712 / 462 · amor_da_vida 715 / 310 · fortuna 1033 / 100 · lugar_no_mundo 970 / 1006 · volta_ao_mundo 1242 / 396 · os_netos 302 / 97.

| Portão | Situação | Valor |
|---|---|---|
| Os planos existem: ≥ 40% das vidas começam um plano | ✅ | 74,6% das vidas · 3,35 planos por vida |
| Os planos acabam dos dois jeitos: dos que acabam, as conquistas ficam entre 20% e 80% | ✅ | 12090 conquistas, 24403 prazos vencidos, 6416 desistências, 67 sem tempo (conquista em 28,1%) |
| Todo plano acontece: cada um é começado e conquistado em alguma vida | ✅ | 18 de 18 |

## Os segredos (missão Ω4)

Quem joga esconde coisas de alguém; quem sabe pode contar pelos círculos (a família e o par, os amigos, os ex, o trabalho), e a notícia que chega ao alvo vira revelação, com quem contou e a causa (`segredos.ts`). Por tema, nascidos / contados ao alvo: caso 83 / 11 · divida 78 / 1 · festa 855 / 18 · esquema 734 / 188.

| Portão | Situação | Valor |
|---|---|---|
| Os segredos existem: ≥ 15% das vidas guardam um | ✅ | 16,5% das vidas · 0,17 por vida |
| A notícia corre: um boato (alguém que soube pela boca de outro) para cada 4 segredos ou mais | ✅ | 552 boatos para 1750 segredos · 218 chegaram a quem não devia · 180 chantagens |
| Os segredos acabam de todo jeito: contados, descobertos, confessados e calados, cada um em ≥ 5% dos que acabam | ✅ | contados 12,6% · descobertos 56,8% · confessados 14,8% · calados 15,8% (de 1573) |
| Todo segredo chega a quem não devia: cada tema nasce e é contado ao alvo em alguma vida | ✅ | 4 de 4 |

## Os capítulos (missão Ω5)

A peneira lê o livro de cada vida e reconhece os arcos com começo e fim, que a linha do tempo e o cartão mostram (`capitulos.ts`).

| Portão | Situação | Valor |
|---|---|---|
| A vida tem capítulos: ≥ 50% das vidas têm um arco reconhecido no livro | ✅ | 72,5% das vidas · 1,52 por vida · 17,8% com dois tipos ou mais |
| Todo tipo de capítulo acontece (o plano, o segredo, a volta, o calote, o favor e as pazes) | ✅ | plano 12156 · segredo 1324 · volta 48 · calote 1578 · favor 51 · pazes 16 |

## O caminho e o ritmo (missão Ω6)

A variedade das vidas medida pela estrutura causal (as causas dos pontos de virada e os capítulos, ao lado da assinatura do destino), os elos de causa distintos e o ritmo: depois de um ano pesado, as histórias leves ganham a vez (`diretor.ts › ritmoDoAno`).

| Portão | Situação | Valor |
|---|---|---|
| O caminho varia mais que o destino: as assinaturas do caminho (as causas dos pontos de virada, com a escolha, os capítulos e o arco do sonho) passam as do destino | ✅ | caminho 831 (sem o arco do sonho, 585) · destino 562 por 1.000 vidas · 53,1 elos causais por vida, 3000 distintos no túnel |
| A vida respira: depois de um ano pesado, o seguinte também é pesado em ≤ 10% das vezes | ✅ | 5,5% de 44096 anos pesados |

## O capitalismo com rosto (bloco H6)

A concorrente da empresa que quem joga cuida de perto tem nome e dono, e o gestor que chega com a empresa grande propõe a jogada do ano pelo jeito dele (diretoria.ts). Avisos do gestor que tinha razão: 45; gestores que foram para a concorrência: 0.

| Portão | Situação | Valor |
|---|---|---|
| A concorrência tem rosto: ≥ 60% de quem abre empresa conhece a rival pelo nome | ✅ | 100,0% |
| O rival que já era da vida (um ex, um amigo) existe: ≥ 1% de quem abre empresa | ✅ | 2,09% |
| O gestor chega em 15% a 40% das vidas com empresa | ✅ | 21,7% |
| Das propostas do gestor, as seguidas ficam entre 30% e 70% | ✅ | 52,1% de 2445 |
| Seguir o gestor não domina: o patrimônio mediano de quem mais seguiu fica abaixo de 1,5 vez o de quem mais recusou | ✅ | R$ 32 milhões contra R$ 49 milhões (245 e 235 vidas) |

## O capitalismo vivo (missão Capitalismo vivo)

Nos setores em que o grupo produz, a concorrência é feita de empresas de verdade (concorrentes.ts), que rodam o mesmo negócio e decidem sozinhas. Vidas com concorrente de verdade: 64,2%; concorrentes que quebraram: 1273; compras que preservaram a comprada: 1717 (o Cade: livre 1717). Filiais lá fora: 206. A diretoria com carta branca, sozinha (I-178): 6213 unidades construídas, 133 filiais lá fora e 42 concorrentes compradas. A dupla do valor (I-179 a I-181): contratada em 57 vidas, dirigiu 540 anos; as CEOs pediram e levaram 17 vezes e ouviram não 227; 159 negócios comprados na baixa, 47 vendidos; o caixa aplicado rendeu R$ 64 milhões. Unidades construídas pela folha: 320; anos com decisão de conselho: 23161; lançamentos de produto: 10540; campanha paga à mídia do grupo: R$ 203 bilhões. O peso do grupo no PIB, pelo valor adicionado, entre as vidas que pesaram: mediana 0,0400%, máximo 0,39%.

## O mundo à vista (I-170 a I-173)

Todo jogador vê o próprio lugar no país (lugar.ts): a linha do nascimento e, a partir dos 18, a faixa nova, a queda com causa e a volta. Vidas com alguma linha do lugar ou do grupo depois do nascimento: 77,4%; linhas por vida: 1,82 (douradas: 0,52).

| Nasceu em ↓ · terminou em → | a metade de baixo | a metade de cima (até os 10%) | o 1% e acima |
|---|---|---|---|
| a metade de baixo (3238 vidas) | 6,4% | 55,7% | 37,9% |
| a metade de cima (até os 10%) (4530 vidas) | 2,6% | 53,9% | 43,5% |
| o 1% e acima (2232 vidas) | 0,2% | 22,5% | 77,3% |

Os grandes do país (I-173): a pessoa mais rica e a maior empresa trocaram de lugar, com notícia, 1,73 vezes por vida.

Vidas que chegaram a cada marco: milesimo do mercado 155 · grupo mil 137 · grupo la fora 77 · entre os mais ricos 37 · grupo dez mil 34 · centesimo do mercado 29 · grupo cem mil 11 · o mais rico do pais 3 · entre as maiores 2.

## O sonho da vida (bloco S1)

Aos 15, a pergunta do que quer da vida (a estrela, o império, o topo do país); no primeiro namoro sério, a do amor (a casa cheia, o amor para a vida toda). Cada sonho é um projeto com cenas próprias e um fim que o cartão conta.

| Portão | Situação | Valor |
|---|---|---|
| Quase toda vida sonha: ≥ 60% das vidas que chegam aos 20 têm um sonho | ✅ | 90,9% |
| O sonho não é garantido: dos sonhos que acabaram, os realizados ficam entre 10% e 70% | ✅ | 19,2% de 14153 |
| Todo sonho se realiza em alguma vida | ✅ | 9 de 9 (amor_da_vida 310, estrela 266, familia_grande 462, fortuna 100, imperio 42, lugar_no_mundo 1006, os_netos 97, presidencia 38, volta_ao_mundo 396) |

## O segundo ato (bloco S2)

O sonho realizado traz o dia do sonho (a cena do topo); o fim de qualquer sonho traz, no ano seguinte, a pergunta do que vem depois; e a segunda metade da vida tem sonhos próprios (a fortuna, o lugar no mundo, a volta ao mundo, os netos).

| Portão | Situação | Valor |
|---|---|---|
| O dia do sonho chega: ≥ 95% dos sonhos realizados (os que têm a cena) vivem o dia do sonho | ✅ | 98,8% de 1118 |
| Depois do sonho, a pergunta: ≥ 50% dos sonhos que acabaram chegam ao "e agora?" ou ao "sonho que ficou" | ✅ | 87,9% de 14153 |
| A segunda metade tem direção: ≥ 50% dos anos dos 50 em diante com um sonho de pé (eram 30%) | ✅ | 51,6% |

## O sonho que passa adiante (bloco S3)

O sonho que não veio pode ser contado a quem vem depois: o filho mais velho o carrega, e quem continua a história começa a vida com ele de pé. Medido nas gerações das dinastias.

| Portão | Situação | Valor |
|---|---|---|
| O sonho passa adiante: alguma geração herdeira começa a vida com o sonho de quem veio antes (≥ 2% das herdeiras) | ✅ | 48,6% de 393 gerações herdeiras (10 gerações passaram um sonho adiante) |
| O sonho herdado se realiza em alguma vida | ✅ | 20 de 191 |

## A sorte grande e o efeito borboleta (bloco S4)

A oportunidade depende do sonho e do caminho percorrido. A oficina e a repórter só voltam por uma escolha. O menu e o cartão mostram até três histórias distintas de três a cinco cenas ligadas pelo livro.

| Portão | Situação | Valor |
|---|---|---|
| A sorte grande aparece e chega no máximo uma vez por vida | ✅ | 1468 vidas, 0 com repetição |
| Toda volta aponta a oportunidade que a causou | ✅ | 844 de 844 |
| Efeito borboleta em pelo menos 80% das vidas | ✅ | 99,6% (9960 vidas) |

## A cantiga e o bolo de sábado (bloco S5)

Nas dinastias de origem sorteada, o túnel compara o ano e a escolha do anúncio com a abertura da vida seguinte quando quem deu a notícia herda diretamente. A cena espera a criança completar sete anos. A aula depende de uma escolha e do vínculo dois anos depois.

| Portão | Situação | Valor |
|---|---|---|
| O primeiro neto é anunciado no máximo uma vez por vida | ✅ | 0 repetições em 10000 vidas |
| Quem deu a notícia e herdou mantém a criança, o ano e a lembrança | ✅ | 64 de 64 passagens |
| As duas lembranças voltam e alguém ensina o que aprendeu | ✅ | 42 cantigas, 22 receitas, 56 aulas |

## De quem é a receita? (bloco S6)

Nas vidas de origem sorteada, a banca e o café do bairro precisam apontar para a aula do mesmo filho. Uma cobrança de autoria precisa apontar para quem tomou o crédito na placa ou na foto.

| Portão | Situação | Valor |
|---|---|---|
| Há convites aceitos e recusados | ✅ | 3009 aceites, 1132 recusas |
| Os filhos dão os dois destinos à receita | ✅ | 645 bancas, 902 cafés |
| As iniciativas e as cobranças têm a origem, a pessoa e o intervalo corretos | ✅ | 82 cobranças, 0 erros |
| Pedir desculpas pode dar certo ou não | ✅ | 31 perdões, 8 recusas |

## A bolsa de verdade (bloco H7)

A empresa na bolsa emite ações (o dinheiro vai para o caixa e a parte de quem joga encolhe), recompra a maioria e toma a concorrente numa oferta hostil, sem pedir ao dono; sem a maioria, alguém pode comprar o controle dela.

| Portão | Situação | Valor |
|---|---|---|
| A oferta hostil acontece: ≥ 0,1% das vidas tentam tomar a concorrente na bolsa | ✅ | 0,18% |
| A oferta hostil nem sempre passa: das ofertas, as que passam ficam entre 30% e 85% | ✅ | 62,9% de 35 |
| Quem perde a maioria na bolsa pode perder a empresa: a oferta contra quem joga acontece (≥ 0,05% das vidas) | ✅ | 0,17% das vidas · recomprou 0, vendeu 0, brigou 24 |
| Emitir ações acontece: ≥ 0,2% das vidas | ✅ | 0,27% (recompras: 0) |

## O ano em etapas (fatia 1.3)

O ano é uma lista de 29 etapas, cada uma com o que lê e escreve declarado (`manifesto.ts › ETAPAS_DO_ANO`); `test/ano.test.ts` joga vidas com um gravador e falha se uma etapa lê ou escreve o que não declarou. Pelas declarações, cada etapa lê o valor deste ano do que uma etapa anterior escreveu, e o do ano passado do que vem depois dela. A CPU é a de uma amostra de 240 vidas rodada sozinha, depois das outras (que rodam em 4 trabalhadores); o livro, o que cada etapa deixa no save, em 1 jogador de cada 10.

| Etapa | CPU por vida | Da CPU | Livro por vida | Lê deste ano, de | Lê do ano passado, de |
|---|---|---|---|---|---|
| exterior (o mundo lá fora: a economia de cada país, a relação, sanções e acordos) | 4,71 ms | 1,4% | 32,9 KB | — | guerra, pais, moeda, pesquisa, empresa, poder, coroa, iniciativas, diretor |
| guerra (a defesa: o armamento encomendado chega, e a guerra começa, segue ou acaba) | 1,39 ms | 0,4% | 0,0 KB | exterior | pais, moeda, pesquisa, empresa, personagens, poder, coroa, iniciativas, diretor |
| pais (o país: as estatísticas, a eleição, quem governa, a fase do ciclo e o calote) | 10,64 ms | 3,1% | 63,7 KB | exterior, guerra | moeda, pesquisa, economia, empresa, bens, tesouro, dividas, promissorias, personagens, poder, coroa, regras, iniciativas, diretor |
| moeda (o dinheiro: a inflação que vai para quem emitiu, o caixa do governo, o câmbio, o crédito dos bancos e a emissão do Banco Central) | 1,28 ms | 0,4% | 32,0 KB | guerra, pais | empresa, bens, tesouro, dividas, personagens, regras, iniciativas, diretor |
| setores (os mercados de cada setor: a obra que fica pronta, a procura do ano e o preço que decide a obra do ano que vem) | 4,09 ms | 1,2% | 92,2 KB | pais | empresa, iniciativas, diretor |
| pesquisa (a pesquisa: a tecnologia do país vira descoberta (a cura, o satélite, a patente) ou fuga de cérebros) | 0,44 ms | 0,1% | 0,4 KB | guerra, pais | empresa, poder, coroa, iniciativas, diretor |
| mercado (o mercado do ano: quanto cada classe de investimento rendeu) | 1,34 ms | 0,4% | 18,5 KB | pais | iniciativas, diretor |
| economia (a economia de quem joga: inflação, juros, salário, imposto, gastos) | 4,29 ms | 1,2% | 28,7 KB | pais, mercado | empresa, bens, tesouro, dividas, promissorias, personagens, trabalho, carreira, poder, coroa, iniciativas, diretor |
| empresa (as empresas: o negócio do ano (vendas, custos, imposto, caixa, dividendos, obra), os empregos da cidade e a quebra) | 24,84 ms | 7,2% | 52,6 KB | tudo o que veio antes | bens, tesouro, dividas, promissorias, privacao, corpo, personagens, trabalho, carreira, poder, coroa, padrao, projetos, segredos, lugar, regras, morte, amor, iniciativas, diretor |
| bens (os bens: valor, manutenção, aluguel e o financiamento) | 2,84 ms | 0,8% | 15,7 KB | pais, moeda, mercado, economia, empresa | tesouro, dividas, promissorias, personagens, trabalho, carreira, poder, coroa, regras, iniciativas, diretor |
| tesouro (os títulos do Tesouro: o cupom do ano e o que venceu) | 0,69 ms | 0,2% | 2,6 KB | pais, moeda, economia, empresa, bens | dividas, promissorias, personagens, regras, iniciativas, diretor |
| dividas (as dívidas: a parcela do acordo, o limite, o que caduca e o nome) | 0,92 ms | 0,3% | 0,3 KB | pais, moeda, economia, empresa, bens, tesouro | promissorias, personagens, trabalho, carreira, poder, coroa, regras, iniciativas, diretor |
| promissorias (os empréstimos entre pessoas: a parcela, o atraso que magoa, a quitação e o calote) | 0,84 ms | 0,2% | 2,1 KB | pais, economia, empresa, bens, tesouro, dividas | personagens, segredos, iniciativas, diretor |
| privacao (a privação: o buraco que nem o crédito cobriu) | 0,13 ms | 0,0% | 0,0 KB | economia, empresa | corpo, personagens, projetos, iniciativas, diretor |
| corpo (o corpo e o humor de quem joga: idade, escola, marcas, dívida pesada, conforto) | 4,22 ms | 1,2% | 21,8 KB | guerra, pais, pesquisa, economia, empresa, bens, tesouro, dividas, promissorias, privacao | personagens, trabalho, carreira, poder, coroa, projetos, lugar, morte, iniciativas, diretor |
| personagens (a família e os amigos: saúde, vínculo, dinheiro, trabalho, morte) | 10,95 ms | 3,2% | 78,0 KB | exterior, guerra, pais, moeda, setores, pesquisa, economia, empresa, bens, tesouro, dividas, promissorias, privacao, corpo | trabalho, carreira, poder, coroa, projetos, segredos, regras, morte, iniciativas, diretor |
| trabalho (o trabalho de quem joga: salário e demissão) | 0,51 ms | 0,1% | 1,4 KB | pais, setores, pesquisa, economia, empresa, bens, tesouro, dividas, promissorias, personagens | carreira, poder, coroa, morte, iniciativas, diretor |
| carreira (a carreira: promoção, fama e o fim da carreira) | 1,32 ms | 0,4% | 2,1 KB | guerra, pais, pesquisa, empresa, bens, promissorias, corpo, personagens, trabalho | poder, coroa, projetos, morte, iniciativas, diretor |
| poder (o poder: influência, popularidade, mandato e queda) | 4,57 ms | 1,3% | 4,8 KB | guerra, pais, pesquisa, economia, empresa, bens, tesouro, dividas, promissorias, personagens, trabalho, carreira | coroa, morte, iniciativas, diretor |
| coroa (a coroa: a ilha anda e quem tem coroa recebe a dotação da forma) | 0,35 ms | 0,1% | 0,0 KB | guerra, pais, pesquisa, empresa, trabalho, carreira, poder | iniciativas, diretor |
| padrao (o padrão de vida: a conta que chega quando a reserva acaba) | 0,13 ms | 0,0% | 0,0 KB | pais, economia, empresa, bens, tesouro, dividas, promissorias, personagens | iniciativas, diretor |
| projetos (os projetos: a meta alcançada vira conquista, o prazo passado vira fracasso) | 4,39 ms | 1,3% | 2,4 KB | tudo o que veio antes | segredos, lugar, regras, morte, amor, iniciativas, diretor |
| segredos (os segredos: quem sabe pode contar, e a notícia que chega ao alvo agenda a revelação) | 5,13 ms | 1,5% | 0,0 KB | tudo o que veio antes | lugar, regras, morte, amor, iniciativas, diretor |
| lugar (o lugar no país e os marcos do grupo: a faixa nova, a volta e a queda, com o porquê) | 9,71 ms | 2,8% | 1,5 KB | exterior, guerra, pais, moeda, setores, pesquisa, mercado, economia, empresa, bens, tesouro, dividas, promissorias, personagens, projetos, segredos | morte, iniciativas, diretor |
| regras (fecha as regras do ano numa entrada invisível do livro) | 7,42 ms | 2,1% | 17,6 KB | pais, moeda, setores, empresa, bens, tesouro, dividas, privacao, corpo, personagens, projetos | morte, iniciativas, diretor |
| morte (a morte: a do corpo e a da violência) | 1,88 ms | 0,5% | 0,4 KB | guerra, pais, pesquisa, economia, empresa, bens, tesouro, dividas, promissorias, privacao, corpo, personagens, trabalho, carreira, poder, coroa, projetos, lugar | iniciativas, diretor |
| amor (o amor que aparece e o namoro que esfria) | 0,24 ms | 0,1% | 0,0 KB | empresa, promissorias, corpo, personagens | iniciativas, diretor |
| iniciativas (o que os personagens resolvem fazer (o conteúdo)) | 57,49 ms | 16,6% | 2,2 KB | tudo o que veio antes | diretor |
| diretor (o storylet do ano, o agendado ou a linha curta (o conteúdo)) | 37,99 ms | 11,0% | 1,5 KB | tudo o que veio antes | — |
| fora das etapas (nascer, escolher, agir, operar e os robôs) | 141,09 ms | 40,8% | — | — | — |

O save de uma vida (amostra de 1040): mediana 555 KB, p90 685 KB, máximo 938 KB; o livro é 97,2% dele. A vida de quem herda começa um livro novo, então o save de uma dinastia é o da geração que está viva.

| Portão | Situação | Valor |
|---|---|---|
| O save de uma vida cabe no orçamento: o maior da amostra ≤ 1 MB | ✅ | 938 KB (mediana 555 KB, 1040 vidas) |
| A CPU por vida não passa de +10% da fatia 1.2 sem decisão registrada | ❌ | 345,83 ms (base 43,74 ms, teto 48,11 ms) |

## Os filhos (fatia 1.4a)

Um filho novo não toma o lugar de outro: cada um tem id próprio (`filho`, `filho2`…), vive o ano, e o conteúdo escrito para "filho" vale para qualquer um. Sem testamento, a herança se divide entre os filhos vivos.

| Filhos por vida | Nenhum | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Vidas | 56,4% | 23,9% | 14,7% | 4,8% | 0,3% |

Entre as vidas com filhos (43,6%), a média é de 1,57 filhos.

| Portão | Situação | Valor |
|---|---|---|
| Família de mais de um filho acontece, sem virar regra: entre 5% e 40% das vidas | ✅ | 19,7% |
| Herança dividida entre irmãos acontece: de quem tem filho para continuar, entre 5% e 50% tem irmãos | ✅ | 22,1% |

## Portões do incremento 1

| Portão | Situação | Valor |
|---|---|---|
| Saturação V5 ≤ 80% | ✅ | 52,2% (base 94,5%) |
| Assinaturas ≥ 1,5× a linha de base | ✅ | 900 (base 563, alvo 845) |
| Desvio da felicidade ≥ 1,3× a linha de base | ✅ | 9,41 (base 5,73, alvo 7,45) |
| Toques por vida ≤ 480 (subiu no incremento 4: três ações escolhidas por ano) | ❌ | 495,1 (base 110,8, teto 480) |

## Portões do incremento 2

| Portão | Situação | Valor |
|---|---|---|
| O mundo nos pontos de virada ≥ 2× (o mundo reage) | ✅ | 11,0% (base 2,9%, alvo 5,8%) |
| Do quintil mais pobre ao mais rico ≥ 1,5× | ✅ | 14,2% (base 3,0%, alvo 4,5%) |
| Do quintil mais rico ao mais pobre ≥ a linha de base (era 1,5× até o incremento 2) | ❌ | 2,9% (base 3,0%) |
| Mobilidade nem determinista nem aleatória (Spearman entre 0,3 e 0,7) | ✅ | 0,34 |
| Saturação V20 ≤ 95% | ✅ | 87,0% (base 95,9%) |
| Assinaturas sem regressão | ✅ | 900 (base 893) |
| CPU por vida ≤ 30 ms | ❌ | 345,83 ms (base 14,5 ms) |

## Portões do incremento 3

| Portão | Situação | Valor |
|---|---|---|
| Herdeiro possível em ≥ 40% das vidas (a dinastia é comum, não rara) | ✅ | 85,1% |
| Dinastias que chegam à 3ª geração ≥ 25% | ✅ | 61,9% (168 dinastias, média de 3,3 gerações) |
| A herança importa sem decidir tudo (Spearman entre gerações entre 0,3 e 0,8) | ❌ | 0,88 (393 heranças) |
| O perfil importa: em 30 anos, o arrojado rende mais na mediana e perde mais no pior caso (laboratório de R$ 100 mil) | ✅ | mediana R$ 276 mil / R$ 378 mil / R$ 699 mil; p10 R$ 223 mil / R$ 190 mil / R$ 126 mil |
| Sem teto de milhões: ≥ 0,5% de quem nasce sem fortuna passa de R$ 100 milhões | ✅ | 3,21% (p99 R$ 311 milhões, maior R$ 16 bilhões) |
| Bilionário feito existe e é raro: entre 0,02% e 1% de quem nasce sem fortuna | ✅ | 0,25% |
| Empresa tem risco de verdade: quebram entre 15% e 55% de quem abre | ✅ | 35,4% de 64,3% das vidas que abriram empresa |
| Anos adultos sem acontecimento ≤ 20% (era 30%) | ✅ | 13,9% |
| Saturação V20 sem regressão (≤ 95%) | ✅ | 87,0% |
| Assinaturas sem regressão (≥ 918) | ❌ | 900 |
| Toques por vida ≤ 480 (três ações escolhidas por ano, cada uma em dois toques) | ❌ | 495,1 |
| CPU por vida ≤ 30 ms | ❌ | 345,83 ms |

## Portões do incremento 5 (brincar de deus)

504 vidas que nascem bilionárias ou trilionárias (63 por classe e estratégia), além das sorteadas e das dinastias.

| Portão | Situação | Valor |
|---|---|---|
| Toda jogada acontece em alguma vida | ✅ | 23 de 23 |
| Quem nasce com fortuna brinca de deus: ≥ 60% das vidas fazem uma jogada | ✅ | 96,6% (10,0 jogadas por vida, 378 vidas) |
| O mundo responde: ≥ 50% das jogadas causam um acontecimento depois | ✅ | 72,1% de 3789 jogadas |

- **Jogadas mais feitas pelos robôs:** Patrocinar o Carnaval (604), A festa do século (527), Pix para a cidade inteira (314), Uma estátua sua (271), Um conselho que diz não (242), Testar uma ideia no bairro (234), Bancar um presidente (169), Uma fundação com seu nome (151), Um mural de problemas (143), Tornar-se dispensável (140), Uma equipe para desmontar (129), Bancar quem quer sair (122), Trazer a Copa do Mundo (116), Pagar a cura de uma doença (110), Um programa espacial (98), Tomar o poder (96), Restaurar a monarquia (74), Comprar a estatal (61), Ficar no poder (54), Fundar uma cidade (54), Salvar o país da crise (33), Fundar um país (29), Uma colônia em Marte (18).
- **Mortes numa jogada (a caminho da Lua ou de Marte):** 5 de 504 vidas.

## Portões do incremento 6 (quem manda na empresa e o porquê)

| Portão | Situação | Valor |
|---|---|---|
| Quem manda é decisão: ≥ 30% de quem morre com empresa de R$ 1 milhão mudou a dependência numa escolha | ✅ | 33,1% de 1850 vidas |
| As duas histórias existem: entre quem morre com empresa de R$ 15 milhões, ≥ 10% delegou (dependência ≤ 30) e ≥ 10% centralizou (≥ 60) | ✅ | 32,0% delegaram, 60,5% centralizaram (590 vidas) |
| O porquê à vista: ≥ 20% dos acontecimentos mostram a causa de um ano anterior | ✅ | 48,6% (47,5 por vida) |

- **Jogadas na empresa mais feitas pelos robôs:** Um conselho que diz não (805), Bancar quem quer sair (373), Um mural de problemas (337), Tornar-se dispensável (329), Uma equipe para desmontar (324).
- **Na morte de quem manda:** a empresa perde em média 26,0% do valor; dependência p10 / mediana / p90: 5 / 80 / 80.

## Portões do incremento 7 (as crises acabam, a vida começa sua)

| Portão | Situação | Valor |
|---|---|---|
| Toda crise acaba: 99% duram até 8 anos | ❌ | mediana 2, p99 9, maior 21 anos (14770 crises) |
| Cada vida começa diferente: ≥ 800 começos distintos por 1.000 vidas (histórias até os 6 anos, com a escolha) | ✅ | 984 |
| Decidir desde cedo: ≥ 80% das vidas têm 2 decisões ou mais antes dos 5 anos | ✅ | 100,0% |
| A infância volta: ≥ 30% das vidas têm algo dos 5 aos 12 causado pelos anos até os 4 | ✅ | 53,7% |

## Portões do incremento 8 (o país vivo)

| Portão | Situação | Valor |
|---|---|---|
| As fases têm o tamanho de um Brasil que envelhece: normal 45–72%, aquecida 15–30%, recessão 7–22%, crise 1–8% dos anos | ✅ | 50,3% / 26,7% / 17,8% / 5,3% |
| O país não pisca: até 18 viradas de fase a cada 70 anos | ✅ | 17,7 |
| Os governos se alternam: cada bloco governa de 12% a 40% dos anos, com 2 trocas ou mais por vida | ✅ | a frente popular 25,9%, o bloco liberal 24,6%, a aliança da ordem 24,5%, o centrão 25,0%; 8,3 trocas por vida |
| A política muda o país: as 4 direções certas | ✅ | ✓ pobreza menor com a frente popular que com o bloco liberal (21,0% × 29,6%); ✓ violência menor com a aliança da ordem que com o bloco liberal (17,6 × 22,1); ✓ crescimento maior com o bloco liberal que com a frente popular (1,59% × 0,99%); ✓ dívida menor com a aliança da ordem que com o centrão (73% × 84% do PIB) |
| O país pesa no trabalho: com desemprego de 10,5% ou mais, a demissão é ≥ 2× mais provável do que com 6,5% ou menos | ✅ | 3,25% contra 0,64% por ano (41578 e 61555 anos de trabalho) |
| O voto aparece e conta: ≥ 1,5 voto por vida, e ≥ 25% dos votos ajudam a eleger quem ganha | ❌ | 1,16 votos por vida, 32,0% elegeram |
| Quem governa decide: no poder, a dívida sobe mais com a populista (arriscada) do que com a responsável (cautelosa), e ≥ 80% de quem governa reforma | ✅ | 1,78 × 0,75 pontos do PIB por ano (153 e 161 governos); 94,8% reformaram |
| A violência do país mata, e pouco: entre 0,5% e 6% das vidas | ✅ | 4,4% |

| Governo | Anos | Crescimento | Desemprego | Inflação | Dívida | Pobreza | Violência | Saúde | Educação | Aprovação |
|---|---|---|---|---|---|---|---|---|---|---|
| a frente popular | 197.625 | 1,0% | 8,2% | 4,9% | 82% | 21,0% | 20,4 | 58 | 55 | 51% |
| o centrão | 191.250 | 1,2% | 8,3% | 4,9% | 84% | 25,1% | 21,4 | 50 | 50 | 55% |
| o bloco liberal | 187.532 | 1,6% | 8,5% | 3,3% | 81% | 29,6% | 22,1 | 43 | 50 | 51% |
| a aliança da ordem | 187.259 | 0,8% | 8,4% | 5,4% | 73% | 29,4% | 17,6 | 50 | 45 | 53% |
| quem joga | 12.810 | 0,6% | 8,5% | 7,0% | 71% | 25,1% | 18,4 | 52 | 50 | 50% |
| o regime | 5.982 | 0,8% | 9,1% | 10,3% | 12% | 31,6% | 17,0 | 37 | 37 | 43% |

## Portões do incremento 9 (o grupo de empresas)

| Portão | Situação | Valor |
|---|---|---|
| O grupo existe: ≥ 10% de quem tem empresa chega a ter duas ou mais de uma vez | ✅ | 27,8% de 7436 vidas com empresa |
| Fundir e abrir o capital acontecem: ≥ 2% de quem tem empresa funde e ≥ 2% vai para a bolsa | ✅ | 4,5% fundiram, 2,9% abriram o capital |
| Centenas de subsidiárias são possíveis: um grupo de R$ 10 bilhões que compra uma concorrente por ano passa de 100 em até 10 anos | ❌ | nunca (26); nas vidas jogadas, o maior grupo teve 1382 (p99 86) |
| A mesa pesa: com várias empresas dependendo de quem tem talento, cada uma perde ≥ 0,5 ponto de tração | ✅ | 1,10 ponto em média (52365 empresas-ano) |
| Na bolsa, o valor anda com o mercado: a correlação do crescimento com o humor da bolsa é ≥ 0,2 maior que a das fechadas | ✅ | 0,22 na bolsa (4317 empresas-ano) × -0,00 fechadas (189952) |

## Portões do incremento 10 (o mundo lá fora)

| Portão | Situação | Valor |
|---|---|---|
| A crise lá fora chega aqui: ≥ 10% das viradas para recessão ou crise apontam a crise de um país de fora como causa | ✅ | 38,7% de 62124 viradas |
| O dólar anda e volta: p90 ≥ 1,3× o p10, com a mediana entre R$ 4 e R$ 6 | ✅ | p10 R$ 4,16 · mediana R$ 5,14 · p90 R$ 6,40 |
| O dólar pesa na inflação: nos anos em que ele sobe 10% ou mais, a inflação é ≥ 1 ponto maior do que nos anos em que cai 10% ou mais | ✅ | 6,0% × 3,7% |
| O dólar divide os setores: na alta do dólar, a empresa do agro cresce mais e a do comércio menos | ✅ | 0,45 no agro (4938 empresas-ano) × -0,39 no comércio (24156), por ponto de alta |
| Sanções e acordos acontecem e acabam: sanção em 5% a 40% das vidas, acordo em ≥ 30%, e ≥ 90% das sanções acabam em até 15 anos | ✅ | sanção em 35,4%, acordo em 75,3%; 95,3% das sanções acabam em até 15 anos (mediana 4, p90 10) |
| Toda sanção tem um porquê: ≥ 80% apontam a decisão que esfriou a relação (a posse de um governo, a tarifa, o ato de quem governa, uma escolha) | ✅ | 87,5% de 5358 sanções |
| Alinhar-se tem preço e abrir tem prêmio: as 2 direções certas | ✅ | ✓ a Celeste sanciona mais com a aliança da ordem (amiga da rival dela) que com a frente popular (amiga dela) (1,92% × 0,14% por ano); ✓ mais acordos com a fronteira aberta (bloco liberal) que fechada (aliança da ordem) (3,70% × 0,37% por ano) |
| Quem governa decide lá fora: ≥ 50% de quem governa faz um ato, e romper traz sanção em até 5 anos em ≥ 30% dos casos, a visita de Estado em ≤ 5% | ❌ | 74,5% de 388 governos; sanção depois de romper 28,0%, depois da visita 0,8% (laboratório de 250 governos) |

| Governo | Anos | Sanções que começaram (por ano) | Acordos que começaram (por ano) |
|---|---|---|---|
| a frente popular | 197.625 | 0,18% | 2,89% |
| o centrão | 191.250 | 0,15% | 0,58% |
| o bloco liberal | 187.532 | 0,27% | 3,70% |
| a aliança da ordem | 187.259 | 1,97% | 0,37% |
| quem joga | 12.810 | 2,23% | 3,30% |
| o regime | 5.982 | 3,93% | 0,00% |

## Portões do bloco A (o país em números)

| Portão | Situação | Valor |
|---|---|---|
| Os números do país são plausíveis no fim da vida: IDH mediano entre 0,75 e 0,95, Gini mediano entre 0,42 e 0,6 e população mediana entre 150 e 230 milhões | ✅ | IDH 0,813, Gini 0,530, população 193 milhões |
| O país termina diferente de vida para vida: p90 − p10 ≥ 0,03 no IDH e no Gini | ✅ | IDH 0,780–0,850, Gini 0,483–0,562 |
| Os números viram história: cada uma das 5 histórias do país em números aparece em ≥ 2% das vidas | ✅ | pib_recorde 2,2% · desigualdade_no_jornal 5,2% · idh_muito_alto 5,7% · idh_em_queda 4,2% · pais_envelhece 9,6% |

| No fim da vida | p10 | mediana | p90 |
|---|---|---|---|
| IDH | 0,780 | 0,813 | 0,850 |
| Desigualdade (Gini) | 0,483 | 0,530 | 0,562 |
| População (milhões) | 182 | 193 | 204 |
| PIB per capita | R$ 87 mil | R$ 132 mil | R$ 199 mil |

## Life simulator

| Métrica | Valor |
|---|---|
| Saturação V5 / V20 (instâncias já vistas em vidas anteriores) | 52,2% / 87,0% |
| Saturação V5 contando as narrativas de regra (adoeceu, perdeu o emprego…) | 61,5% |
| Efeito da memória (aleatória, V5 sem → com memória) | 55,7% → 47,2% |
| Assinaturas de vida distintas por 1.000 vidas (sem a origem) | 900 (562) |
| Mobilidade: mesmo quintil da origem ao fim | 28,1% |
| Mobilidade: correlação de postos origem × fim (Spearman) | 0,34 |
| Do quintil mais pobre ao mais rico / do mais rico ao mais pobre | 14,2% / 2,9% |
| Patrimônio p90/p10 | 327,1× (p10 R$ 215 mil, p90 R$ 70 milhões) |
| Desvio-padrão da felicidade média da vida | 9,41 |
| Vidas com patrimônio negativo ao morrer | 0,9% |
| Mudanças de estado causadas pelo jogador | 43,3% |
| Toques por vida | 495,1 |
| Tempo de CPU por vida | 345,83 ms |
| Ações (fichas usadas) por vida | 155,4 |
| Mortes na família por vida | 5,0 |
| Pontos de virada que vêm do mundo (não do jogador) | 11,0% |

### Dinheiro e dinastia

| Métrica | Valor |
|---|---|
| Operações na carteira por vida (aplicar, resgatar, trocar o perfil) | 39,5 |
| Vidas que terminam com alguém para continuar a história | 85,1% (filho ou filha 40,3%, sobrinho ou sobrinha 43,1%, o par 0,7%, o amigo 1,0%) |
| Dinastias: gerações em média / chegam à 3ª / chegam à 5ª | 3,3 / 61,9% / 38,1% |
| Idade de quem herda ao começar (mediana) / herança mediana | 39 anos / R$ 2,4 milhões |
| Mobilidade entre gerações (Spearman, patrimônio de quem morreu × do herdeiro) | 0,88 |

### Empresa e riqueza

| Métrica | Valor |
|---|---|
| Vidas que abriram empresa (pela folha ou por um storylet) | 64,3% |
| Entre quem abriu: quebrou / vendeu | 35,4% / 28,3% |
| Quem nasce sem fortuna (classes 0 a 3, 7069 vidas): mediana / p90 / p99 / maior | R$ 1,9 milhão / R$ 41 milhões / R$ 311 milhões / R$ 16 bilhões |
| Quem nasce sem fortuna e passa de R$ 10 milhões / R$ 100 milhões / R$ 1 bilhão | 30,06% / 3,21% / 0,25% |

### Anos com vida

| Métrica | Valor |
|---|---|
| Anos adultos (18+) sem nenhum acontecimento, só a linha curta | 13,9% |
| Storylets apresentados por vida / ações (fichas usadas) por vida | 62,9 / 155,4 |

Laboratório de perfis: R$ 100 mil por 30 anos, rebalanceados todo ano, nos mesmos 750 sorteios do país para os três perfis:

| Perfil | p10 | Mediana | p90 |
|---|---|---|---|
| conservador | R$ 223 mil | R$ 276 mil | R$ 336 mil |
| moderado | R$ 190 mil | R$ 378 mil | R$ 685 mil |
| arrojado | R$ 126 mil | R$ 699 mil | R$ 3 milhões |

Patrimônio ao morrer por perfil de investidor (estratégia aleatória, perfil sorteado aos 18):

| Perfil | Vidas | p10 | Mediana | p90 |
|---|---|---|---|---|
| conservador | 830 | R$ 183 mil | R$ 2,1 milhões | R$ 32 milhões |
| moderado | 879 | R$ 181 mil | R$ 1,8 milhão | R$ 30 milhões |
| arrojado | 791 | R$ 180 mil | R$ 2,2 milhões | R$ 35 milhões |

Origem escolhida (6 vidas por estratégia e classe, fora das métricas acima):

| Origem | Vidas | Idade média | Patrimônio mediano ao morrer | Felicidade média |
|---|---|---|---|---|
| extrema pobreza | 24 | 68,6 | R$ 2,1 milhões | 73,7 |
| pobre | 104 | 70,6 | R$ 2 milhões | 74,0 |
| remediada | 24 | 74,1 | R$ 3,5 milhões | 75,8 |
| media | 64 | 72,0 | R$ 4,7 milhões | 73,7 |
| rica | 64 | 69,4 | R$ 6,7 milhões | 75,7 |
| muito rica | 144 | 71,4 | R$ 20 milhões | 75,5 |
| bilionaria | 356 | 71,9 | R$ 2 bilhões | 76,1 |
| trilionaria | 276 | 70,3 | R$ 569 bilhões | 76,9 |

### O mundo reage

| Métrica | Valor |
|---|---|
| Anos em cada fase do ciclo (normal / economia aquecida / recessão / crise) | 50% / 27% / 18% / 5% |
| Notícias do país por vida | 47,7 |
| Demissões por vida / vindas de uma recessão ou crise | 0,54 / 48,0% |
| Carreiras distintas (setor × jeito de trabalhar) por 1.000 vidas | 25 |
| Setor do último trabalho | serviço público 61% · serviços 13% · saúde 12% · cultura e internet 3% · comércio 2% · sem setor 2% · agro 2% · construção 2% · transporte e entregas 1% · tecnologia 1% · indústria 1% · educação 0% · finanças 0% |

| Vida | 2ª | 3ª | 4ª | 5ª | 10ª | 15ª | 20ª |
|---|---|---|---|---|---|---|---|
| Já visto antes | 23% | 35% | 44% | 52% | 73% | 82% | 87% |

Matriz de mobilidade (linhas: quintil da riqueza da família ao nascer; colunas: quintil do patrimônio ao morrer):

| Origem ↓ / Fim → | Q1 | Q2 | Q3 | Q4 | Q5 |
|---|---|---|---|---|---|
| Q1 | 31% | 22% | 16% | 17% | 14% |
| Q2 | 30% | 22% | 16% | 17% | 14% |
| Q3 | 24% | 24% | 20% | 18% | 14% |
| Q4 | 13% | 23% | 26% | 24% | 14% |
| Q5 | 3% | 9% | 21% | 23% | 44% |

Por classe de origem:

| Classe de origem | Vidas | Idade média | Patrimônio mediano | Felicidade média |
|---|---|---|---|---|
| extrema pobreza | 8% | 70,5 | R$ 1,5 milhão | 73,3 |
| família pobre | 24% | 70,3 | R$ 1,5 milhão | 73,8 |
| família remediada | 20% | 71,1 | R$ 1,8 milhão | 73,9 |
| classe média | 18% | 70,6 | R$ 2,8 milhões | 73,7 |
| família rica | 13% | 70,6 | R$ 5,1 milhões | 74,1 |
| família muito rica | 13% | 70,8 | R$ 21 milhões | 74,5 |
| família bilionária | 3% | 74,4 | R$ 3,7 bilhões | 77,4 |

## Repetição

- **Dentro de uma vida:** 8,8% das aparições repetem uma instância já vista na mesma vida; pior vida: 31,3%.
- **Texto repetido entre vidas:** 28,2% dos textos de uma vida (eventos, personagens e linhas, já renderizados) são idênticos a algum texto de uma vida anterior.
- **Mais repetidos na mesma vida** (repetições a cada 100 aparições): `namoro` 3,2 · `aposentadoria` 1,6 · `irmao_nasce` 0,5 · `avo_mesada_escondida#avo` 0,4 · `o_sonho_que_ficou` 0,4 · `namoro_esfriou#amor` 0,3

## Dilemas

Medidos em três bolsos de adulto: pobre (R$ 1 mil na conta e R$ 18 mil de renda por ano), típico (R$ 10 mil na conta e R$ 30 mil de renda por ano), rico (R$ 50 milhões na conta e R$ 600 mil de renda por ano). Os storylets que pedem empresa se medem com uma de R$ 1 milhão, inteira de quem joga.

- **Falsos dilemas** (uma opção é melhor ou igual em tudo, com as mesmas consequências futuras): nenhum, nos três bolsos
- **Arriscar nunca compensa** (há opção arriscada, mas a mais segura também tem o maior valor esperado, num estado típico da idade; contam só os storylets com 2 ou mais opções sem condição e alguma com risco, os que a conta olha): pobre 172 de 371 (46%) · típico 171 de 371 (46%) · rico 185 de 371 (50%). Algumas são armadilhas de propósito.
  - No típico: `esporte_depois_da_aula`, `fome_no_fim_do_mes`, `brigas_de_madrugada`, `peito_chiando`, `surto_no_bairro`, `crescer_devagar`, `crianca_ansiosa`, `vape_festa`, `apagao_no_morro`, `briga_na_cozinha`, `bet`, `vicio_aposta`, `casamento`, `filho`, `burnout`, `pressao_alta`, `queda`, `luto`, `amor_proposta_fora`, `amor_sempre_trabalhando`, `ex_liga_de_madrugada`, `ex_nas_redes`, `ex_cobra`, `mais_um_filho`, `irmao_mais_velho_defende`, `cobranca_da_magoa`, `chefe_hora_extra`, `chefe_magoado_cobra`, `colega_rouba_ideia`, `romance_no_trabalho`, `colega_de_licenca`, `o_caso_vem_a_tona`, `devedor_some`, `cobranca_do_filho`, `planilha_das_dividas`, `casamento_dos_outros`, `o_primeiro_palco`, `o_video_que_viralizou`, `o_debate_na_tv`, `o_quarto_vazio`, `o_natal_barulhento`, `mais_um_para_a_mesa`, `o_radio_da_cozinha`, `a_convocacao`, `filho_convocado`, `racionamento`, `fabrica_de_municao`, `o_veterano`, `quartel_sem_verba`, `quem_aprendeu_ensina`, `olimpiada_do_instituto`, `contaram_do_caso`, `a_divida_escondida`, `a_divida_vem_a_tona`, `a_festa_escondida`, `a_foto_da_festa`, `contaram_do_esquema`, `a_auditoria`, `o_neto_no_fim_de_semana`, `sorte_grande_estrela`, `sorte_grande_presidencia`, `geladeira_vazia`, `bolsa_de_estudos`, `dizimo`, `aperto_do_mes`, `recaida_cigarro`, `investimento_furado`, `quarto_dividido`, `briga_por_heranca`, `seca_no_sertao`, `ceu_de_fumaca`, `consorcio`, `crise_de_ansiedade`, `bater_o_pe_com_o_chefe`, `curso_nota_media`, `curso_nota_baixa`, `emprego_saude`, `emprego_tecnologia`, `emprego_engenharia`, `negocio_no_aperto`, `proposta_na_expansao`, `bico_na_expansao`, `fila_do_emprego`, `plantao_lotado`, `black_friday`, `alavancagem`, `negocio_da_familia_quebra`, `hospital_sem_insumo`, `giz_do_proprio_bolso`, `turno_extra_na_fabrica`, `shows_cancelados`, `clinica_particular_contrata`, `ferias_coletivas`, `padrao_aperta`, `piramide_no_grupo`, `fiador`, `fazenda_a_venda`, `cidadania_do_bisavo`, `royalties_secaram`, `mensalidade_da_escola`, `construtora_quebrou`, `arrojado_na_queda`, `pai_rico_filho_nobre_neto_pobre`, `holding_da_familia`, `rumo_a_lua`, `prefeito_da_cidade_nova`, `onu_nao_reconhece`, `greve_na_ilha`, `taxar_grandes_fortunas`, `documentario`, `convite_para_ministro`, `empresa_quebrou`, `investidor_anjo`, `processo_trabalhista`, `fiscalizacao`, `depois_da_venda`, `choque_de_culturas`, `o_conselho_vetou`, `acampamento_na_porta`, `ferias_do_dono`, `o_primeiro_bilhao`, `pelada_de_quinta`, `joelho_da_pelada`, `obra_do_predio`, `colesterol_alto`, `chefe_novo`, `compra_por_impulso`, `reforma_da_casa`, `festa_de_sao_joao`, `gravidez_surpresa`, `celular_dos_pais`, `copa_do_mundo`, `bateu_o_carro`, `aposentadoria_ativa`, `cirurgia_de_catarata`, `doar_em_vida`, `o_recall`, `a_licitacao`, `eleicao_de_fachada`, `teste_por_indicacao`, `acusado_de_nepotismo`, `plantao_que_nao_acaba`, `paciente_famoso`, `cliente_preso`, `caso_do_poderoso`, `ocorrencia_perigosa`, `deploy_de_sexta`, `pane_no_voo`, `critico_no_salao`, `noite_de_corridas`, `dono_do_clube`, `a_opa_da_rival`, `a_opa_do_fundo`, `idh_em_queda`, `governo_que_voce_elegeu_frente_popular`, `governo_que_voce_elegeu_centrao`, `desemprego_em_alta`, `vaga_sobrando`, `assalto_no_onibus`, `grade_na_janela`, `fila_do_posto`, `protesto_na_avenida`, `blitz_toda_noite`, `enchente_na_cidade`, `operacao_policial`, `presidir_cpi`, `queda_do_cargo`, `escandalo_do_lobby`, `o_processo_da_marca`, `tomar_o_poder`, `restaurar_a_monarquia`.
  - No pobre, a mais que no típico: `entregador_chuva`, `frete_sumiu`, `imovel_na_baixa`, `pib_recorde`; a menos: `fila_do_emprego`, `chefe_novo`, `cliente_preso`.
  - No rico, a mais que no típico: `carreira_futebol`, `mei_negocio`, `confeitaria_da_vo`, `viralizou`, `sociedade_amigo`, `crise_40`, `vereador`, `herdeiro_gastao`, `zona_franca`, `vaga_no_agro`, `emprego_negocios`, `franquia`, `montadora_vai_fechar`, `gerente_do_banco`, `seguranca_particular`, `lista_dos_mais_ricos`, `fundacao_com_seu_nome`, `time_a_venda`, `largar_tudo`, `lesao_grave`, `pib_recorde`, `pais_envelhece`; a menos: `negocio_no_aperto`, `alavancagem`, `giz_do_proprio_bolso`, `fazenda_a_venda`, `royalties_secaram`, `depois_da_venda`, `desemprego_em_alta`, `queda_do_cargo`.

## Storylets

- **Mortos (nunca aparecem):** nenhum
- **Raros (em menos de 0,5% das vidas):** `a_baba_foi_embora`, `intercambio`, `burnout`, `pais_envelhecem`, `rebaixamento`, `fim_carreira`, `passou_mal_de_novo`, `pressao_carreira`, `parcela_da_tv`, `reconciliacao`, `padrinho_casamento`, `pais_aposentados`, `briga_de_casal`, `filho_adolescente_porta`, `filho_pede_ajuda`, `filho_distante`, `caramelo_envelhece`, `amor_gastador`, `amor_igreja`, `amor_sempre_trabalhando`, `amor_quadro_de_tarefas`, `filho_briga_na_escola`, `filho_hamburgueria`, `filho_foi_embora`, `filho_missao`, `filho_planilha_da_velhice`, `ex_internado`, `segunda_chance`, `irmao_separou`, `fazer_as_pazes`, `chefe_elogia`, `chefe_magoado_cobra`, `homenagem_no_trabalho`, `o_caso_vem_a_tona`, `amor_desconfia`, `cobrar_divida`, `devedor_some`, `festa_de_80`, `filho_parou_de_contar`, `as_criancas_perguntam`, `amor_vai_embora`, `o_preco_do_imperio`, `quem_cuida_de_quem_cuida`, `a_ultima_vaga`, `a_conta_da_coroa`, `filho_convocado`, `racionamento`, `fabrica_de_municao`, `guerra_na_escola`, `o_veterano`, `quartel_sem_verba`, `edital_da_ciencia`, `o_laboratorio_apaga_a_luz`, `contaram_do_caso`, `chantagem_do_caso`, `confessar_o_caso`, `desabafar_o_caso`, `a_divida_vem_a_tona`, `contaram_da_divida`, `confessar_a_divida`, `contaram_da_festa`, `o_dia_do_sonho_imperio`, `o_dia_do_sonho_presidencia`, `a_promessa_cobrada`, `o_seu_sonho_nas_maos`, `o_neto_no_fim_de_semana`, `o_neto_pergunta_do_sonho`, `renegociar_cartao`, `treinar_no_clube`, `carro_de_presente`, `estagio_do_pai`, `negocio_em_crise`, `cofrinho_cheio`, `vestibular_preparado`, `aperto_do_mes`, `aluguel_caro`, `recaida_cigarro`, `reencontro_amigo_brigado`, `bolsa_na_faculdade`, `zona_franca`, `concurso_em_brasilia`, `vaga_no_agro`, `tentar_a_vida_na_europa`, `transito_de_sp`, `despejo`, `mestrado_fora`, `proposta_pelo_negocio`, `emprego_negocios`, `emprego_engenharia`, `emprego_artes`, `ex_aluno`, `proposta_remota`, `robos_na_fabrica`, `obra_parada`, `safra_recorde`, `bonus_do_banco`, `negocio_da_familia_quebra`, `vaga_na_empresa_dele`, `giz_do_proprio_bolso`, `vendas_recorde`, `turno_extra_na_fabrica`, `layoff_por_email`, `clientes_em_panico`, `pedreiro_vale_ouro`, `quebra_de_safra`, `cursinho_paga_bem`, `ferias_coletivas`, `acoes_da_startup`, `filho_quer_capital`, `royalties_secaram`, `lista_dos_mais_ricos`, `trazer_a_copa`, `cura_de_doenca`, `programa_espacial`, `comprar_a_estatal`, `salvar_o_pais`, `os_dois_lados`, `a_copa_chegou`, `resultado_da_pesquisa`, `lancamento`, `fundacao_premio`, `desvio_na_fundacao`, `ex_aluna_da_fundacao`, `hospital_da_fundacao`, `floresta_invadida`, `cozinha_da_fundacao`, `cpi_da_campanha`, `elefante_branco`, `patente_da_cura`, `nova_tentativa_da_pesquisa`, `asteroide_com_seu_nome`, `boicote_ao_traidor`, `receita_no_seu_pe`, `segundo_foguete`, `taxar_grandes_fortunas`, `sequestro_frustrado`, `documentario`, `rival_bilionario`, `convite_para_ministro`, `herdeiros_de_olho`, `rua_com_seu_nome`, `os_onibus_de_novo`, `a_escola_de_novo`, `as_visitas_de_novo`, `abrir_capital`, `acionistas_furiosos`, `capa_de_revista`, `o_grupo_no_pib`, `choque_de_culturas`, `subsidiaria_esquecida`, `oferta_pela_subsidiaria`, `conglomerado_com_desconto`, `primeiro_balanco_na_bolsa`, `grupo_na_capa`, `fusao_de_iguais`, `o_mural_do_boton`, `presidente_pediu_as_contas`, `startup_dos_ex_funcionarios`, `carta_branca`, `tudo_pela_sua_mesa`, `quem_manda_se_voce_faltar`, `a_empresa_anda_sozinha`, `o_sindicato_dos_dez_mil`, `a_avenida_com_o_seu_nome`, `o_logo_no_aeroporto`, `o_ministro_liga`, `a_seguranca_da_lista`, `o_primeiro_bilhao`, `o_mais_rico_quer_a_sua_empresa`, `cobrir_a_tatuagem`, `convite_para_o_palco_grande`, `aluguel_com_nome_sujo`, `celular_dos_pais`, `segredo_de_familia`, `amigo_ficou_rico`, `filho_quer_curso_caro`, `filho_apresenta_namoro`, `filho_quer_trabalhar_na_empresa`, `sucessao_na_empresa`, `conselho_quer_ceo`, `caixa_sobrando`, `greve_do_piso`, `imposto_do_ano`, `receita_recorde`, `etiqueta_real`, `internato_real`, `paparazzi_real`, `casamento_real`, `assinatura_real`, `mordomias_reais`, `jubileu`, `infancia_no_palacio`, `conta_na_suica`, `protesto_na_praca`, `general_ambicioso`, `eleicao_de_fachada`, `teste_por_indicacao`, `bola_autografada`, `peneira_do_sobrenome`, `cargo_no_gabinete`, `operacao_no_gabinete`, `assumir_a_fazenda`, `picadeiro`, `circo_vai_embora`, `naturalizacao`, `escola_militar`, `anos_depois_do_poder`, `tribunal_internacional`, `conselho_dos_generais`, `acusado_de_nepotismo`, `vida_depois_da_coroa`, `o_preco_remarcado`, `a_impressora_ligada`, `o_credito_sumiu`, `plantao_que_nao_acaba`, `paciente_famoso`, `cliente_duvidoso`, `cliente_preso`, `caso_do_poderoso`, `deploy_de_sexta`, `proposta_em_dolar`, `aluno_impossivel`, `pane_no_voo`, `final_da_copa`, `turne_nacional`, `livro_viralizou`, `critico_no_salao`, `cliente_perdeu_tudo`, `noite_de_corridas`, `obra_atrasada`, `promocao_em_outra_cidade`, `contrato_publicitario`, `fa_obcecado`, `guerra_de_precos`, `concorrente_quebrou`, `a_parcela_do_banco`, `faltou_gente`, `vista_da_cobertura`, `mansao_vazia`, `shopping_lotado`, `safra_ou_geada`, `ilha_particular`, `carro_de_luxo_na_rua`, `helicoptero_no_teto`, `festa_no_iate`, `jatinho_para_onde`, `leilao_da_obra`, `cavalo_campeao`, `exportacao_bate_recorde`, `sancao_parou_o_porto`, `ameaca_de_sancao`, `importado_invadiu`, `a_opa_da_rival`, `a_opa_do_fundo`, `juros_altos_na_fatura`, `divida_publica_assusta`, `oposicao_na_tv`, `ministro_pede_ajuste`, `violencia_vira_manchete`, `greve_geral`, `bonanca_no_governo`, `decreto_da_economia`, `crise_internacional`, `regra_sob_medida`, `escandalo_do_lobby`, `cade_investiga`, `jornal_e_o_aliado`, `o_bicho_herdeiro`, `o_cartel_vazou`, `o_rival_quer_comprar`, `o_processo_da_marca`, `ficar_no_poder`, `tomar_o_poder`, `restaurar_a_monarquia`
- **Na beira (as 20 que menos aparecem, em vidas de 10000):** `passou_mal_de_novo` 1 · `contaram_da_divida` 1 · `comprar_a_estatal` 1 · `salvar_o_pais` 1 · `boicote_ao_traidor` 1 · `capa_de_revista` 1 · `o_grupo_no_pib` 1 · `conglomerado_com_desconto` 1 · `primeiro_balanco_na_bolsa` 1 · `fusao_de_iguais` 1 · `caramelo_envelhece` 2 · `convite_para_ministro` 2 · `cobrir_a_tatuagem` 2 · `conta_na_suica` 2 · `aluno_impossivel` 2 · `festa_no_iate` 2 · `restaurar_a_monarquia` 2 · `amor_igreja` 3 · `asteroide_com_seu_nome` 3 · `abrir_capital` 3
- **Apresentados por vida:** 62,9 · **com causa anterior (cadeia):** 92,4 · **maior distância causa→consequência:** 48,5 anos em média
- **Vidas com 3 pontos de virada no cartão:** 99,9%

<details><summary>Frequência de cada storylet (% das vidas em que aparece)</summary>

| Storylet | Tipo | Vidas |
|---|---|---|
| `o_que_voce_quer_da_vida` | evento | 99,7% |
| `primeiro_dia_escola` | evento | 99,5% |
| `namoro` | evento | 98,9% |
| `luto` | npc | 93,6% |
| `enem` | evento | 90,0% |
| `o_sonho_que_ficou` | evento | 73,6% |
| `trabalho_grande` | acao | 73,3% |
| `programa_junto` | acao | 70,5% |
| `casamento_do_irmao` | evento | 68,0% |
| `aposentadoria` | evento | 66,0% |
| `primeiro_voto` | evento | 64,8% |
| `curso_online` | acao | 63,8% |
| `bico_adulto` | acao | 62,2% |
| `correr_no_quintal` | acao | 60,9% |
| `ler_gibi` | acao | 58,1% |
| `parquinho` | acao | 57,2% |
| `formatura` | evento | 55,5% |
| `almoco_domingo` | acao | 54,5% |
| `tocar_empresa` | acao | 54,4% |
| `irmao_nasce` | evento | 53,0% |
| `conversar_de_verdade` | acao | 52,8% |
| `o_que_voce_quer_do_amor` | evento | 52,7% |
| `padrinho_do_sobrinho` | evento | 52,1% |
| `mochilao` | acao | 49,4% |
| `cuidar_da_doenca` | npc | 49,1% |
| `avo_mesada_escondida` | npc | 48,9% |
| `perdeu_emprego_na_crise` | npc | 47,9% |
| `presente_certo` | acao | 47,6% |
| `pedir_conselho` | acao | 47,0% |
| `saudade_de_voce` | npc | 46,9% |
| `dizer_umas_verdades` | acao | 46,8% |
| `ligar_amigo` | acao | 46,3% |
| `visitar_familia` | acao | 46,2% |
| `oferecer_ajuda` | acao | 45,8% |
| `primeiro_emprego` | evento | 42,6% |
| `doente_crianca` | npc | 42,3% |
| `demissao` | evento | 41,6% |
| `eleicao_geral` | evento | 41,3% |
| `pedir_um_pix` | acao | 41,2% |
| `pos_graduacao` | acao | 41,1% |
| `estudar_concurso` | acao | 40,8% |
| `paquerar` | acao | 40,8% |
| `filho_adolescente` | evento | 40,2% |
| `academia` | acao | 39,5% |
| `baile_terceira_idade` | acao | 39,4% |
| `pedir_emprestado` | acao | 39,1% |
| `caminhada` | acao | 38,4% |
| `namoro_esfriou` | evento | 38,4% |
| `vontade_ver_o_mar` | npc | 38,3% |
| `esperou_por_voce` | npc | 36,9% |
| `estudar_escola` | acao | 36,1% |
| `briga_com_o_irmao` | evento | 35,9% |
| `ouvir_historia` | acao | 35,8% |
| `ler_livros` | acao | 34,5% |
| `hidro_com_a_turma` | acao | 34,0% |
| `filho_formatura` | evento | 33,8% |
| `reclama_que_voce_sumiu` | npc | 33,6% |
| `rabiscar_parede` | acao | 33,3% |
| `correr` | acao | 32,6% |
| `vontade_de_um_bicho` | npc | 32,4% |
| `estudar_enem` | acao | 32,1% |
| `perguntar_porque` | acao | 31,8% |
| `cupido_do_irmao` | acao | 31,5% |
| `balde_da_pracinha` | evento | 31,0% |
| `videogame_do_amigo` | acao | 31,0% |
| `falando_bem_de_voce` | npc | 30,6% |
| `quem_ensina_iris` | evento | 30,4% |
| `creche_ou_vo` | evento | 30,3% |
| `bullying_recreio` | evento | 30,1% |
| `estudar_faculdade` | acao | 30,0% |
| `viagem_la_para_fora` | evento | 30,0% |
| `estudar_tabuada` | acao | 29,7% |
| `role` | acao | 29,4% |
| `guardar_dinheiro` | acao | 29,2% |
| `pedir_desculpas` | acao | 28,9% |
| `check_up` | acao | 28,8% |
| `cuidar_de_doente` | acao | 28,6% |
| `natacao_no_clube` | acao | 28,3% |
| `pre_escola` | evento | 28,2% |
| `ajudar_em_casa` | acao | 27,9% |
| `primeiro_investimento` | evento | 27,8% |
| `a_crise_dos_cinquenta` | evento | 27,8% |
| `amigo_em_apuros` | npc | 27,5% |
| `bilhete_carinhoso` | npc | 27,4% |
| `acidente_em_casa` | evento | 27,4% |
| `vontade_viagem_com_amigo` | npc | 26,8% |
| `piada_no_grupo` | npc | 26,2% |
| `encontro` | acao | 25,7% |
| `empresa_quebrou` | evento | 25,0% |
| `festa_da_cidade` | acao | 24,9% |
| `a_padaria_apagada` | evento | 24,8% |
| `visitar_o_tumulo` | acao | 24,6% |
| `pelada` | acao | 24,6% |
| `perdeu_aniversario` | npc | 24,5% |
| `show_no_estadio` | acao | 24,4% |
| `socorro_com_as_criancas` | acao | 24,2% |
| `historias_ou_telas` | evento | 23,6% |
| `festa_80` | evento | 23,5% |
| `vontade_voltar_a_terra` | npc | 23,3% |
| `ensinar_o_bolo` | acao | 22,9% |
| `cachorro_caramelo` | evento | 22,9% |
| `e_agora` | evento | 22,5% |
| `primeiro_beijo` | evento | 22,3% |
| `amor_quer_casar` | npc | 22,2% |
| `bico_adolescente` | acao | 22,2% |
| `vacina_no_posto` | evento | 22,1% |
| `primeiro_celular` | evento | 21,9% |
| `viagem_realizada` | evento | 21,8% |
| `rebalancear` | acao | 21,7% |
| `o_radio_da_cozinha` | evento | 21,6% |
| `curso_nota_alta` | evento | 21,4% |
| `avo_conta_historias` | npc | 21,3% |
| `cursinho_pago` | acao | 20,9% |
| `festa_junina` | evento | 20,7% |
| `esporte_depois_da_aula` | evento | 20,7% |
| `cozinhar_com_a_avo` | acao | 20,4% |
| `casamento` | npc | 20,4% |
| `investir_tesouro` | acao | 20,3% |
| `previdencia` | acao | 20,1% |
| `tentar_um_filho` | acao | 19,8% |
| `o_primeiro_palco` | evento | 19,8% |
| `futebol_de_varzea` | acao | 19,7% |
| `festa_tema` | evento | 19,3% |
| `hora_extra` | acao | 19,1% |
| `colesterol_alto` | evento | 19,1% |
| `tempo_com_amor` | acao | 18,9% |
| `banda_garagem` | evento | 18,6% |
| `emprego_saude` | evento | 18,3% |
| `viagem_dos_sonhos` | evento | 18,3% |
| `viajar_com_o_amigo` | acao | 18,1% |
| `copa_na_infancia` | evento | 18,0% |
| `vender_doce` | acao | 17,9% |
| `cortar_gastos` | acao | 17,9% |
| `amigo_pede_dinheiro` | evento | 17,7% |
| `primeira_palavra` | evento | 17,6% |
| `voltar_a_estudar` | acao | 17,4% |
| `pisa_em_ovos` | npc | 17,3% |
| `feira_ciencias` | evento | 17,2% |
| `pai_ausente_volta` | npc | 17,2% |
| `filho` | npc | 17,1% |
| `o_bebe_chegou` | evento | 17,0% |
| `o_onibus_das_dez` | evento | 16,8% |
| `mesada` | evento | 16,7% |
| `a_chave_de_boca` | evento | 16,7% |
| `golpe_pix` | evento | 16,6% |
| `corte_de_salario` | evento | 16,6% |
| `oportunidade_de_negocio` | evento | 16,5% |
| `investimento_furado` | evento | 16,3% |
| `carro` | evento | 16,1% |
| `entregas` | acao | 16,1% |
| `doar_sangue` | evento | 15,8% |
| `salario_em_dolar` | evento | 15,8% |
| `tempo_com_filho` | acao | 15,8% |
| `mais_um_filho` | npc | 15,6% |
| `bet` | evento | 15,2% |
| `pelada_de_quinta` | evento | 15,2% |
| `catapora` | evento | 15,2% |
| `a_festa_escondida` | evento | 15,2% |
| `curso_nota_media` | evento | 15,1% |
| `vape_festa` | evento | 15,0% |
| `o_mais_rico_na_tv` | evento | 15,0% |
| `ingles_crianca` | acao | 14,9% |
| `orgulho_da_formatura` | npc | 14,5% |
| `o_nome_da_nascente` | evento | 14,5% |
| `a_maior_empresa_na_cidade` | evento | 14,5% |
| `largar_tudo` | evento | 14,4% |
| `filho_desenho` | npc | 14,3% |
| `casa_dos_pais` | evento | 13,9% |
| `criptomoeda` | evento | 13,8% |
| `crise_la_fora` | evento | 13,7% |
| `sao_joao` | acao | 13,5% |
| `subir_de_padrao` | evento | 13,4% |
| `reforma_da_casa` | evento | 13,4% |
| `fome_no_fim_do_mes` | evento | 13,2% |
| `data_da_partida` | evento | 13,2% |
| `ciumes_do_irmao` | evento | 13,2% |
| `desempregado` | evento | 13,2% |
| `pede_ajuda` | npc | 13,2% |
| `hobby_horta` | evento | 13,1% |
| `copa_do_mundo` | evento | 13,0% |
| `tatuagem` | evento | 13,0% |
| `vizinho_barulhento` | evento | 12,6% |
| `leu_antes_dos_colegas` | evento | 12,4% |
| `vaquinha_do_vizinho` | evento | 12,4% |
| `reencontro_da_turma` | evento | 12,4% |
| `bolao_do_trabalho` | evento | 12,3% |
| `proposta_na_expansao` | evento | 12,3% |
| `fila_de_pedidos` | evento | 12,2% |
| `ceia_de_natal` | evento | 12,2% |
| `vontade_ver_o_neto` | npc | 12,2% |
| `praia` | acao | 12,2% |
| `sair_de_casa` | evento | 12,1% |
| `ceu_de_fumaca` | evento | 12,0% |
| `pensar_em_adotar` | evento | 11,8% |
| `balcao_negocio` | acao | 11,8% |
| `amigo_devolve` | npc | 11,7% |
| `aula_de_musica` | evento | 11,7% |
| `juros_compostos` | evento | 11,6% |
| `heranca_do_tio` | evento | 11,6% |
| `surpresa_do_amor` | npc | 11,6% |
| `primeiro_cupom` | evento | 11,6% |
| `levar_ao_mar` | acao | 11,4% |
| `filho_imitacao` | npc | 11,4% |
| `a_primeira_escuta` | evento | 11,3% |
| `a_vacina_no_posto` | evento | 11,1% |
| `assalto_na_rua` | evento | 11,0% |
| `brigas_de_madrugada` | evento | 10,9% |
| `pede_um_favor_a_voce` | npc | 10,9% |
| `cofrinho` | acao | 10,8% |
| `irmao_mora_longe` | evento | 10,8% |
| `chimarrao` | acao | 10,7% |
| `a_proposta_do_gestor` | npc | 10,7% |
| `fazenda_a_venda` | evento | 10,7% |
| `franquia` | evento | 10,5% |
| `o_mapa_na_parede` | evento | 10,5% |
| `o_esquema_do_colega` | evento | 10,4% |
| `bateu_o_carro` | evento | 10,4% |
| `esporte_escola` | acao | 10,3% |
| `o_contrato_que_pode_tudo` | evento | 10,3% |
| `feira_de_ciencias` | evento | 10,2% |
| `hidroginastica` | evento | 10,2% |
| `mudar_para_a_praia` | evento | 10,2% |
| `festa_de_sao_joao` | evento | 10,2% |
| `o_primeiro_comicio` | evento | 10,2% |
| `brincar_com_irmao_avo` | acao | 10,2% |
| `recomecar_amor` | acao | 10,1% |
| `aniversario_da_infancia` | evento | 10,1% |
| `carteira_da_diarista` | evento | 9,9% |
| `moeda_digital` | evento | 9,9% |
| `quarto_dividido` | evento | 9,7% |
| `o_quarto_vazio` | evento | 9,7% |
| `reencontro_amigo` | evento | 9,7% |
| `a_ladeira_das_dez` | evento | 9,7% |
| `plano_de_negocios` | evento | 9,6% |
| `pais_envelhece` | evento | 9,6% |
| `casa_cheia` | evento | 9,5% |
| `separacao_dos_pais` | evento | 9,5% |
| `imovel_valorizou` | evento | 9,5% |
| `bloco_de_carnaval` | evento | 9,5% |
| `cirurgia_de_catarata` | evento | 9,5% |
| `entregador_chuva` | evento | 9,4% |
| `concorrente_gigante` | evento | 9,4% |
| `comer_tudo` | acao | 9,3% |
| `voltar_estudar` | evento | 9,3% |
| `peneira` | evento | 9,2% |
| `casa_propria` | evento | 9,2% |
| `alavancagem` | evento | 9,2% |
| `mais_um_para_a_mesa` | evento | 9,1% |
| `reuniao_de_condominio` | evento | 9,0% |
| `colo_da_avo` | acao | 9,0% |
| `cripto_fomo` | evento | 9,0% |
| `baile_da_terceira_idade` | evento | 9,0% |
| `imposto_baixo_sobrou` | evento | 9,0% |
| `sovina_ou_sabio` | evento | 9,0% |
| `brincar_com_o_pai` | acao | 8,9% |
| `brincar_na_rua` | acao | 8,9% |
| `boi_bumba` | acao | 8,8% |
| `faculdade_a_noite` | acao | 8,7% |
| `casamento_na_igreja` | npc | 8,7% |
| `imposto_alto_no_contracheque` | evento | 8,7% |
| `conteudo_extra` | acao | 8,7% |
| `golpe_do_falso_neto` | evento | 8,6% |
| `irmao_mais_velho_defende` | evento | 8,5% |
| `escrever_memorias` | evento | 8,5% |
| `negocio_no_aperto` | evento | 8,5% |
| `peito_chiando` | evento | 8,5% |
| `produto_viralizou` | evento | 8,4% |
| `amor_piada_interna` | npc | 8,3% |
| `o_cafe_da_praca` | npc | 8,2% |
| `brincar_amigos` | acao | 8,2% |
| `alugueis_dos_fundos` | evento | 8,1% |
| `maratona` | evento | 8,1% |
| `netos` | evento | 8,0% |
| `convite_para_palestrar` | evento | 8,0% |
| `mudanca_de_escola` | evento | 7,9% |
| `tocar_no_bar` | acao | 7,8% |
| `investimento_rotina` | evento | 7,8% |
| `multa_e_batida` | evento | 7,8% |
| `dolar_barato` | evento | 7,8% |
| `passear_de_carrinho` | acao | 7,8% |
| `juros_baixos_euforia` | evento | 7,7% |
| `convite_do_luxo` | evento | 7,7% |
| `o_produto_envelheceu` | evento | 7,6% |
| `vaga_sobrando` | evento | 7,5% |
| `ciume_do_bebe_novo` | evento | 7,5% |
| `testamento` | evento | 7,5% |
| `dente_de_leite` | evento | 7,4% |
| `vontade_casa_propria` | npc | 7,3% |
| `bolsa_la_fora` | evento | 7,3% |
| `gerente_do_banco` | evento | 7,3% |
| `voce_mudou` | npc | 7,3% |
| `casa_na_praia` | evento | 7,2% |
| `nao_acredita_mais` | npc | 7,2% |
| `o_primeiro_da_familia` | evento | 7,2% |
| `pular_corda` | acao | 7,2% |
| `o_natal_barulhento` | evento | 7,2% |
| `soltar_pipa` | acao | 7,2% |
| `seca_no_sertao` | evento | 7,2% |
| `levar_a_terra_natal` | acao | 7,1% |
| `bolsa_de_estudos` | evento | 7,1% |
| `investidor_anjo` | evento | 7,1% |
| `pobreza_na_porta` | evento | 7,0% |
| `sabado_com_os_sobrinhos` | evento | 7,0% |
| `concurso_lotado` | evento | 7,0% |
| `o_video_que_viralizou` | evento | 6,9% |
| `amor_proposta_fora` | npc | 6,9% |
| `rua_tranquila` | evento | 6,9% |
| `fundo_da_familia` | npc | 6,8% |
| `figurinha_repetida` | acao | 6,8% |
| `so_aparece_por_dinheiro` | npc | 6,8% |
| `retirada_demais` | evento | 6,8% |
| `promocao` | evento | 6,8% |
| `parar_de_fumar` | acao | 6,8% |
| `separacao` | evento | 6,8% |
| `cheia_do_rio` | evento | 6,8% |
| `emprestimo_ao_irmao` | evento | 6,8% |
| `greve_dos_onibus` | evento | 6,8% |
| `mensalidade_da_escola` | npc | 6,7% |
| `ouvido_para_musica` | evento | 6,7% |
| `fugir_inflacao` | acao | 6,7% |
| `o_chiado_no_telescopio` | evento | 6,6% |
| `a_foto_da_festa` | evento | 6,6% |
| `compra_por_impulso` | evento | 6,6% |
| `apartamento_na_planta` | evento | 6,6% |
| `mae_quer_morar_junto` | npc | 6,6% |
| `bolsa_subiu_sem_voce` | evento | 6,5% |
| `olimpiada_matematica` | evento | 6,5% |
| `nome_sujo` | evento | 6,5% |
| `queda` | evento | 6,5% |
| `sorte_grande_imperio` | evento | 6,5% |
| `remorso_aperta` | evento | 6,4% |
| `apagao_no_morro` | evento | 6,4% |
| `pedido_de_casamento` | acao | 6,4% |
| `o_debate_na_tv` | evento | 6,3% |
| `filho_nao_veio` | npc | 6,3% |
| `pousada_na_praia` | evento | 6,2% |
| `pedem_sua_opiniao` | evento | 6,2% |
| `cartao_credito` | evento | 6,2% |
| `retiro_da_igreja` | evento | 6,2% |
| `ponto_comercial` | evento | 6,1% |
| `a_banca_de_bolos` | npc | 6,0% |
| `o_padrinho_politico` | evento | 6,0% |
| `dezoito_assinaturas` | evento | 5,9% |
| `inquilino_sumiu` | evento | 5,9% |
| `briga_em_casa` | npc | 5,9% |
| `cachoeira` | acao | 5,9% |
| `o_convite_do_clube` | evento | 5,8% |
| `a_engenheira_saiu` | evento | 5,8% |
| `irmao_doente` | evento | 5,8% |
| `festival_do_boi` | evento | 5,8% |
| `vender_doce_nato` | acao | 5,7% |
| `ressaca_do_mar` | evento | 5,7% |
| `inquilino_dos_sonhos` | evento | 5,7% |
| `propina_da_empreiteira` | evento | 5,7% |
| `estatua` | jogada | 5,7% |
| `idh_muito_alto` | evento | 5,7% |
| `juros_altos_rendendo` | evento | 5,7% |
| `consorcio` | evento | 5,6% |
| `ninguem_conhece` | evento | 5,6% |
| `o_arquivo_da_chuva` | evento | 5,6% |
| `paquerar_timido` | acao | 5,6% |
| `assalto_no_onibus` | evento | 5,5% |
| `padrao_de_vida` | evento | 5,4% |
| `merenda` | evento | 5,4% |
| `festa_sem_pais` | evento | 5,3% |
| `noite_de_stand_up` | evento | 5,3% |
| `filho_saude_fragil` | npc | 5,3% |
| `crise_40` | evento | 5,2% |
| `socio_sumiu` | evento | 5,2% |
| `desigualdade_no_jornal` | evento | 5,2% |
| `a_volta_ao_mundo` | evento | 5,2% |
| `briga_dos_pais` | evento | 5,1% |
| `chefe_novo` | evento | 5,1% |
| `a_visita_de_caio` | evento | 5,1% |
| `geladeira_vazia` | evento | 5,1% |
| `desemprego_em_alta` | evento | 5,1% |
| `pais_na_crise` | npc | 5,0% |
| `geada_no_sul` | evento | 5,0% |
| `dolar_disparou` | evento | 5,0% |
| `a_oficina_prometida` | evento | 4,9% |
| `fiscalizacao` | evento | 4,9% |
| `aposentadoria_ativa` | evento | 4,9% |
| `o_partido_bate_na_porta` | evento | 4,9% |
| `enchente_na_rua` | evento | 4,8% |
| `titulo_eleitor` | evento | 4,8% |
| `faculdade_vida` | evento | 4,8% |
| `pede_emprestado_a_voce` | npc | 4,8% |
| `atendimento_robo` | evento | 4,8% |
| `curso_nota_baixa` | evento | 4,7% |
| `o_rival_levou_seu_gerente` | npc | 4,7% |
| `votacao_polemica` | evento | 4,7% |
| `apartamento_decorado` | evento | 4,6% |
| `operacao_policial` | evento | 4,6% |
| `o_dia_do_sonho_familia_grande` | evento | 4,6% |
| `cidadania_italiana` | evento | 4,6% |
| `pescaria_no_pantanal` | evento | 4,6% |
| `sorte_grande_presidencia` | evento | 4,6% |
| `edital_de_cultura` | evento | 4,6% |
| `vo_receita` | evento | 4,6% |
| `a_aposta_da_fortuna` | evento | 4,5% |
| `primeiro_container` | evento | 4,5% |
| `filho_cuida` | npc | 4,5% |
| `herdeiro_gastao` | evento | 4,5% |
| `aposentadoria_nao_da` | npc | 4,5% |
| `socio_da_patente` | evento | 4,4% |
| `blitz_toda_noite` | evento | 4,4% |
| `luto_do_bicho` | npc | 4,4% |
| `briga_na_cozinha` | evento | 4,4% |
| `academia_de_janeiro` | evento | 4,3% |
| `amor_planilha` | npc | 4,3% |
| `vo_partiu` | npc | 4,3% |
| `mei_negocio` | evento | 4,2% |
| `asma_na_educacao_fisica` | evento | 4,2% |
| `festa_do_seculo` | jogada | 4,2% |
| `escola_publica_boa` | evento | 4,2% |
| `chefe_hora_extra` | npc | 4,2% |
| `crise_no_setor` | evento | 4,2% |
| `bolsa_derreteu` | evento | 4,2% |
| `idh_em_queda` | evento | 4,2% |
| `trabalho_do_pai` | acao | 4,1% |
| `chefe_injusto` | evento | 4,1% |
| `filho_primeiro_salario` | npc | 4,1% |
| `contas_do_milhao` | evento | 4,1% |
| `estatua_pichada` | evento | 4,0% |
| `festa_vazou` | evento | 4,0% |
| `amor_saude_fragil` | npc | 4,0% |
| `grupo_de_jovens` | evento | 3,9% |
| `escola_de_samba` | jogada | 3,9% |
| `conselho_que_diz_nao` | jogada | 3,9% |
| `cripto_disparou` | evento | 3,8% |
| `adocao_chegou` | evento | 3,8% |
| `obra_grande_no_norte` | evento | 3,8% |
| `satelite_na_tv` | evento | 3,7% |
| `um_bicho_para_o_filho` | acao | 3,7% |
| `chaves_do_apartamento` | evento | 3,7% |
| `festa_surpresa` | evento | 3,7% |
| `juros_altos` | evento | 3,7% |
| `sorte_grande_estrela` | evento | 3,6% |
| `proposta_de_compra` | evento | 3,6% |
| `festival_lotado` | evento | 3,6% |
| `olimpiada` | acao | 3,6% |
| `assembleia_do_predio` | evento | 3,6% |
| `pressao_alta` | evento | 3,6% |
| `imovel_na_baixa` | evento | 3,6% |
| `o_cracha_guardado` | evento | 3,5% |
| `auxilio_na_conta` | evento | 3,5% |
| `mutirao_de_cirurgias` | evento | 3,5% |
| `a_turne_ou_a_casa` | evento | 3,4% |
| `comecar_terapia` | evento | 3,4% |
| `excursao_ao_mar` | acao | 3,4% |
| `casamento_do_filho` | evento | 3,4% |
| `plantao_lotado` | evento | 3,4% |
| `o_restaurante_do_primeiro_encontro` | evento | 3,3% |
| `romance_no_trabalho` | evento | 3,3% |
| `ano_no_prejuizo` | evento | 3,3% |
| `balcao_da_familia` | evento | 3,2% |
| `cuidar_netos` | acao | 3,2% |
| `doenca_de_quem_ama` | evento | 3,2% |
| `prova_concurso` | evento | 3,2% |
| `festa_de_15` | evento | 3,2% |
| `amor_viaja_demais` | npc | 3,1% |
| `escolheu_bem` | npc | 3,1% |
| `ajudar_na_roca` | acao | 3,1% |
| `cobranca_de_notas` | npc | 3,1% |
| `pescaria_no_rio` | evento | 3,1% |
| `o_lugar_que_voce_viu` | evento | 3,1% |
| `crise_de_ansiedade` | evento | 3,1% |
| `cobra_voce` | npc | 3,0% |
| `cripto_de_novo` | acao | 3,0% |
| `agro_na_cidade` | evento | 3,0% |
| `moto_na_chuva` | evento | 3,0% |
| `clientes_sumiram` | evento | 3,0% |
| `o_dia_do_sonho_amor_da_vida` | evento | 3,0% |
| `family_office` | evento | 3,0% |
| `concorrente_de_fora` | evento | 2,9% |
| `crescer_devagar` | evento | 2,9% |
| `a_aposta_escondida` | evento | 2,9% |
| `blindar_contas` | acao | 2,9% |
| `ex_nas_redes` | evento | 2,9% |
| `bico_na_expansao` | evento | 2,9% |
| `a_divida_escondida` | evento | 2,8% |
| `greve_dos_professores` | evento | 2,8% |
| `vicio_aposta` | evento | 2,8% |
| `cobranca_do_casamento` | npc | 2,8% |
| `vender_picole` | acao | 2,8% |
| `obra_ou_hospital` | evento | 2,8% |
| `pais_separados_natal` | evento | 2,7% |
| `promessa_da_mae` | evento | 2,7% |
| `ex_reencontro` | evento | 2,7% |
| `processo_trabalhista` | evento | 2,7% |
| `namorar_depois_dos_60` | evento | 2,7% |
| `terapia` | acao | 2,7% |
| `colega_rouba_ideia` | npc | 2,7% |
| `o_dia_do_sonho_estrela` | evento | 2,7% |
| `filho_passou_longe` | npc | 2,6% |
| `a_lista_da_revista` | evento | 2,6% |
| `depois_do_cargo` | evento | 2,6% |
| `amigo_pede_de_novo` | npc | 2,6% |
| `balcao_de_crianca` | evento | 2,6% |
| `marca_em_alta` | evento | 2,6% |
| `a_crise_do_setimo_ano` | evento | 2,6% |
| `cidadania_do_bisavo` | evento | 2,6% |
| `burnout_empresa` | evento | 2,6% |
| `inflacao_no_mercado` | evento | 2,5% |
| `heranca` | evento | 2,5% |
| `clinica_particular_contrata` | evento | 2,5% |
| `shows_cancelados` | evento | 2,5% |
| `alguem_especial` | evento | 2,5% |
| `natal_com_politica` | evento | 2,5% |
| `show_no_bar` | evento | 2,4% |
| `hospital_sem_insumo` | evento | 2,4% |
| `enchente_na_cidade` | evento | 2,4% |
| `setor_aquecido` | evento | 2,4% |
| `aprovado_concurso_estudo` | evento | 2,4% |
| `funcionario_genial` | evento | 2,3% |
| `duas_empresas_uma_agenda` | evento | 2,3% |
| `greve_do_servidor` | evento | 2,3% |
| `casamento_de_fortuna` | npc | 2,3% |
| `o_dono_quebrado_pede_emprego` | npc | 2,3% |
| `surto_no_bairro` | evento | 2,3% |
| `mutirao_da_laje` | evento | 2,3% |
| `piramide_no_grupo` | npc | 2,3% |
| `confeitaria_da_vo` | evento | 2,3% |
| `pib_recorde` | evento | 2,2% |
| `filho_quer_carro` | evento | 2,2% |
| `cripto_derreteu` | evento | 2,2% |
| `joelho_da_pelada` | evento | 2,2% |
| `amigo_muda_de_cidade` | npc | 2,2% |
| `convite_igreja` | npc | 2,1% |
| `o_que_pensa_de_voce` | npc | 2,1% |
| `a_rede_na_varanda_dos_outros` | evento | 2,1% |
| `sociedade_amigo` | evento | 2,1% |
| `viralizou` | evento | 2,1% |
| `primeiro_funcionario` | evento | 2,1% |
| `crianca_ansiosa` | evento | 2,1% |
| `missa_em_familia` | acao | 2,1% |
| `colega_de_licenca` | evento | 2,0% |
| `convite_para_candidatura` | evento | 2,0% |
| `fila_do_posto` | evento | 2,0% |
| `depois_da_venda` | evento | 2,0% |
| `cursinho_comunitario` | evento | 2,0% |
| `conselho_de_fachada` | evento | 2,0% |
| `olimpiada_do_instituto` | evento | 2,0% |
| `qualidade_premiada` | evento | 2,0% |
| `tentacao_no_trabalho` | evento | 1,9% |
| `confessar_o_esquema` | acao | 1,9% |
| `a_tregua_do_rival` | npc | 1,9% |
| `presidir_cpi` | evento | 1,9% |
| `bancar_quem_sai` | jogada | 1,9% |
| `contaram_do_esquema` | evento | 1,9% |
| `ferias_do_dono` | evento | 1,9% |
| `tarifa_do_app` | evento | 1,9% |
| `la_fora_comprando` | evento | 1,9% |
| `o_jantar_dos_ricos` | evento | 1,8% |
| `posto_que_funciona` | evento | 1,8% |
| `ex_namora_amigo` | evento | 1,8% |
| `birra_no_mercado` | evento | 1,8% |
| `bater_o_pe_com_o_chefe` | evento | 1,8% |
| `este_e_o_ano` | evento | 1,8% |
| `os_amigos_de_antes` | evento | 1,8% |
| `colega_happy_hour` | npc | 1,8% |
| `fim_do_amor` | npc | 1,8% |
| `imposto_sobre_fortunas` | evento | 1,8% |
| `assumir_negocio` | evento | 1,8% |
| `programa_de_moradia` | evento | 1,7% |
| `fundacao_com_seu_nome` | evento | 1,7% |
| `chantagem_do_esquema` | npc | 1,7% |
| `irmao_desempregado` | npc | 1,7% |
| `filho_cuida_de_voce` | npc | 1,7% |
| `testar_uma_ideia` | jogada | 1,7% |
| `joias_no_cofre` | evento | 1,7% |
| `festa_surpresa_para` | npc | 1,7% |
| `tosse_cronica` | evento | 1,7% |
| `acordo_abriu_mercado` | evento | 1,7% |
| `seguranca_particular` | evento | 1,6% |
| `fiador` | npc | 1,6% |
| `o_rival_na_festa` | npc | 1,6% |
| `irmaos_brigam` | evento | 1,6% |
| `vaga_na_capital` | evento | 1,6% |
| `emprego_tecnologia` | evento | 1,6% |
| `carreira_futebol` | evento | 1,5% |
| `carregar_a_geladeira` | evento | 1,5% |
| `emprego_educacao` | evento | 1,5% |
| `governo_que_voce_elegeu_frente_popular` | evento | 1,5% |
| `gorjeta_boa` | evento | 1,5% |
| `ramo_em_crise` | evento | 1,5% |
| `amor_paga_a_conta` | npc | 1,5% |
| `passear_pet` | acao | 1,5% |
| `apuracao_do_carnaval` | evento | 1,5% |
| `vereador` | evento | 1,5% |
| `cobranca_da_magoa` | npc | 1,5% |
| `voltar_com_o_ex` | npc | 1,5% |
| `arrojado_na_queda` | evento | 1,5% |
| `expandir_na_alta` | evento | 1,5% |
| `escola_integral` | evento | 1,5% |
| `tentar_outra_cidade` | evento | 1,4% |
| `apresentacao_para_a_diretoria` | evento | 1,4% |
| `importado_ficou_caro` | evento | 1,4% |
| `oferece_ajuda` | npc | 1,4% |
| `reajuste_dos_servidores` | evento | 1,4% |
| `proposta_sao_paulo` | evento | 1,4% |
| `padrao_aperta` | evento | 1,4% |
| `mural_de_problemas` | jogada | 1,4% |
| `compativel_para_medula` | evento | 1,3% |
| `saudade_de_la` | evento | 1,3% |
| `cupula_la_fora` | evento | 1,3% |
| `emprestimo_de_volta` | evento | 1,3% |
| `sucessao_coroa` | evento | 1,3% |
| `amigo_sumiu_e_voltou` | npc | 1,3% |
| `nega_ajuda` | npc | 1,3% |
| `o_conselho_vetou` | evento | 1,3% |
| `amigo_lembra_zoeira` | npc | 1,2% |
| `embaixador_pede` | evento | 1,2% |
| `ajudar_na_coleta` | evento | 1,2% |
| `pix_para_a_cidade` | jogada | 1,2% |
| `amor_quer_mudar_de_carreira` | npc | 1,2% |
| `aposentado_quer_ajudar_na_empresa` | npc | 1,2% |
| `intercambio_pago` | evento | 1,2% |
| `fila_do_emprego` | evento | 1,2% |
| `rodada_grande` | evento | 1,2% |
| `preco_do_pao` | evento | 1,2% |
| `estrutura_parada` | evento | 1,2% |
| `as_bodas` | evento | 1,2% |
| `demissao_com_fortuna` | evento | 1,2% |
| `tornar_se_dispensavel` | jogada | 1,2% |
| `o_irmao_viu` | npc | 1,1% |
| `convite_do_partido` | evento | 1,1% |
| `cara_de_comercial` | evento | 1,1% |
| `sucessao_regime` | evento | 1,1% |
| `a_conta_da_van` | evento | 1,1% |
| `faculdade_depois_dos_60` | npc | 1,1% |
| `ex_casou` | npc | 1,1% |
| `colega_cobre_voce` | npc | 1,1% |
| `a_licitacao` | evento | 1,1% |
| `pai_namorando_de_novo` | npc | 1,1% |
| `plano_de_saude_subiu` | evento | 1,1% |
| `ainda_mora_com_pais` | evento | 1,1% |
| `a_conversa_que_faltava` | npc | 1,1% |
| `volta_terra` | evento | 1,0% |
| `equipe_para_desmontar` | jogada | 1,0% |
| `estatua_derrubada` | evento | 1,0% |
| `mae_quer_voltar_a_trabalhar` | evento | 1,0% |
| `irmao_aposentou` | evento | 1,0% |
| `o_recall` | evento | 1,0% |
| `foto_de_campanha` | evento | 1,0% |
| `ano_de_prejuizo` | evento | 1,0% |
| `briga_por_heranca` | evento | 1,0% |
| `obra_do_predio` | evento | 1,0% |
| `renegociar_divida` | evento | 1,0% |
| `frete_sumiu` | evento | 1,0% |
| `a_medida_dos_onibus` | evento | 0,9% |
| `aniversario_de_gemeos` | evento | 0,9% |
| `rompimento` | npc | 0,9% |
| `o_primeiro_neto` | evento | 0,9% |
| `nao_para_quieto` | evento | 0,9% |
| `gravidez_surpresa` | npc | 0,9% |
| `queda_do_cargo` | evento | 0,9% |
| `reencontro_paixao` | evento | 0,9% |
| `reforma_sem_fim` | evento | 0,9% |
| `sair_de_casa_cedo` | evento | 0,9% |
| `vida_depois_da_condenacao` | evento | 0,9% |
| `visitar_de_longe` | acao | 0,9% |
| `salario_parcelado` | evento | 0,9% |
| `formatura_tardia` | evento | 0,9% |
| `a_medida_das_visitas` | evento | 0,9% |
| `a_empresa_sem_voce` | evento | 0,9% |
| `dolar_virou_salario` | evento | 0,9% |
| `governo_que_voce_elegeu_centrao` | evento | 0,9% |
| `ferias_com_a_familia_do_amor` | npc | 0,9% |
| `setor_afundou` | evento | 0,9% |
| `cobranca_do_filho` | npc | 0,8% |
| `mais_uma_mudanca` | evento | 0,8% |
| `ocorrencia_perigosa` | evento | 0,8% |
| `lesao_grave` | evento | 0,8% |
| `a_assinatura_na_receita` | evento | 0,8% |
| `depois_do_calote` | evento | 0,8% |
| `greve_da_federal` | evento | 0,8% |
| `bancar_presidente` | jogada | 0,8% |
| `tocar_o_negocio` | acao | 0,8% |
| `a_medida_da_escola` | evento | 0,8% |
| `governo_que_voce_elegeu_bloco_liberal` | evento | 0,8% |
| `governo_que_voce_elegeu_alianca_da_ordem` | evento | 0,8% |
| `ex_liga_de_madrugada` | npc | 0,8% |
| `o_conselho_te_chama` | evento | 0,8% |
| `fundacao` | jogada | 0,8% |
| `solucao_inesperada` | evento | 0,8% |
| `bodas_de_prata` | evento | 0,8% |
| `ex_saudade_de_quem_foi` | evento | 0,7% |
| `vontade_festa_de_80` | npc | 0,7% |
| `doar_em_vida` | evento | 0,7% |
| `chefe_amigo` | evento | 0,7% |
| `black_friday` | evento | 0,7% |
| `time_a_venda` | evento | 0,7% |
| `grade_na_janela` | evento | 0,7% |
| `dez_anos_de_empresa` | evento | 0,7% |
| `trator_aos_dez` | evento | 0,7% |
| `cobranca_no_telefone` | evento | 0,7% |
| `cancelado` | evento | 0,7% |
| `a_auditoria` | evento | 0,7% |
| `dizimo` | evento | 0,7% |
| `carona_de_madrugada` | npc | 0,7% |
| `familia_descobre_o_testamento` | evento | 0,7% |
| `happy_hour` | acao | 0,7% |
| `favor_do_presidente` | evento | 0,7% |
| `feriado_na_praia` | evento | 0,7% |
| `montadora_vai_fechar` | evento | 0,7% |
| `feirao_limpa_nome` | evento | 0,7% |
| `ex_cobra` | npc | 0,7% |
| `o_ex_quer_um_cafe` | npc | 0,7% |
| `safra_da_fazenda` | evento | 0,7% |
| `fim_de_semana_no_sitio` | evento | 0,7% |
| `acampamento_na_porta` | evento | 0,6% |
| `mesa_cheia` | evento | 0,6% |
| `concorrente_nova` | evento | 0,6% |
| `bolsa_de_iniciacao` | evento | 0,6% |
| `fronteira_fechada` | evento | 0,6% |
| `desfile_das_campeas` | evento | 0,6% |
| `a_convocacao` | evento | 0,6% |
| `set_de_gravacao` | evento | 0,6% |
| `paparazzi` | evento | 0,6% |
| `a_capa_da_revista` | evento | 0,6% |
| `jantar_esfriou` | npc | 0,6% |
| `apartamento_de_presente` | evento | 0,6% |
| `casamento_dos_outros` | evento | 0,6% |
| `proposta_da_europa` | evento | 0,6% |
| `hit_viral` | evento | 0,6% |
| `planilha_das_dividas` | evento | 0,5% |
| `calote_no_noticiario` | evento | 0,5% |
| `desfile_de_sete_de_setembro` | evento | 0,5% |
| `lembranca_primeiro_amor` | evento | 0,5% |
| `segundo_carro` | evento | 0,5% |
| `protesto_na_avenida` | evento | 0,5% |
| `noite_da_apuracao` | evento | 0,5% |
| `tradutor_da_familia` | evento | 0,5% |
| `ajudar_com_a_casa` | acao | 0,5% |
| `filial_fechando` | evento | 0,5% |
| `holding_da_familia` | evento | 0,5% |
| `construtora_quebrou` | evento | 0,5% |
| `rua_contra_a_taxa_da_coroa` | evento | 0,5% |
| `netos_nas_ferias` | evento | 0,5% |
| `papel_da_vida` | evento | 0,5% |
| `guerra_comercial` | evento | 0,5% |
| `o_seu_sonho_nas_maos` | evento | 0,5% |
| `recaida_cigarro` | evento | 0,5% |
| `os_onibus_de_novo` | evento | 0,5% |
| `convite_para_o_palco_grande` | evento | 0,5% |
| `bola_autografada` | evento | 0,5% |
| `filho_parou_de_contar` | npc | 0,5% |
| `homenagem_no_trabalho` | evento | 0,5% |
| `o_mural_do_boton` | evento | 0,5% |
| `amigo_ficou_rico` | npc | 0,5% |
| `o_preco_remarcado` | evento | 0,5% |
| `guerra_na_escola` | evento | 0,4% |
| `as_visitas_de_novo` | evento | 0,4% |
| `o_primeiro_bilhao` | evento | 0,4% |
| `cobrar_divida` | acao | 0,4% |
| `emprego_artes` | evento | 0,4% |
| `tomar_o_poder` | jogada | 0,4% |
| `o_caso_vem_a_tona` | evento | 0,4% |
| `pedreiro_vale_ouro` | evento | 0,4% |
| `a_escola_de_novo` | evento | 0,4% |
| `o_mais_rico_quer_a_sua_empresa` | evento | 0,4% |
| `divida_publica_assusta` | evento | 0,4% |
| `ex_internado` | evento | 0,4% |
| `amor_desconfia` | npc | 0,4% |
| `vendas_recorde` | evento | 0,4% |
| `a_seguranca_da_lista` | evento | 0,4% |
| `carro_de_luxo_na_rua` | evento | 0,4% |
| `filho_briga_na_escola` | npc | 0,4% |
| `o_dia_do_sonho_imperio` | evento | 0,4% |
| `obra_parada` | evento | 0,4% |
| `rebaixamento` | evento | 0,4% |
| `critico_no_salao` | evento | 0,4% |
| `acoes_da_startup` | evento | 0,4% |
| `infancia_no_palacio` | evento | 0,4% |
| `regra_sob_medida` | evento | 0,4% |
| `a_conta_da_coroa` | evento | 0,4% |
| `quebra_de_safra` | evento | 0,4% |
| `racionamento` | evento | 0,4% |
| `o_dia_do_sonho_presidencia` | evento | 0,4% |
| `treinar_no_clube` | acao | 0,4% |
| `lista_dos_mais_ricos` | evento | 0,4% |
| `cozinha_da_fundacao` | evento | 0,4% |
| `amor_quadro_de_tarefas` | npc | 0,4% |
| `mestrado_fora` | evento | 0,4% |
| `robos_na_fabrica` | evento | 0,4% |
| `layoff_por_email` | evento | 0,4% |
| `choque_de_culturas` | evento | 0,4% |
| `segredo_de_familia` | npc | 0,4% |
| `picadeiro` | evento | 0,4% |
| `contrato_publicitario` | evento | 0,4% |
| `o_rival_quer_comprar` | npc | 0,4% |
| `fazer_as_pazes` | acao | 0,4% |
| `intercambio` | evento | 0,3% |
| `a_impressora_ligada` | evento | 0,3% |
| `briga_de_casal` | npc | 0,3% |
| `vaga_no_agro` | evento | 0,3% |
| `vaga_na_empresa_dele` | npc | 0,3% |
| `startup_dos_ex_funcionarios` | evento | 0,3% |
| `a_baba_foi_embora` | evento | 0,3% |
| `segunda_chance` | npc | 0,3% |
| `desabafar_o_caso` | acao | 0,3% |
| `despejo` | evento | 0,3% |
| `emprego_negocios` | evento | 0,3% |
| `filho_quer_capital` | npc | 0,3% |
| `filho_quer_trabalhar_na_empresa` | npc | 0,3% |
| `escandalo_do_lobby` | evento | 0,3% |
| `aluguel_com_nome_sujo` | evento | 0,3% |
| `mordomias_reais` | evento | 0,3% |
| `transito_de_sp` | evento | 0,3% |
| `promocao_em_outra_cidade` | evento | 0,3% |
| `ameaca_de_sancao` | evento | 0,3% |
| `aperto_do_mes` | evento | 0,3% |
| `concorrente_quebrou` | evento | 0,3% |
| `quartel_sem_verba` | evento | 0,3% |
| `aluguel_caro` | evento | 0,3% |
| `royalties_secaram` | evento | 0,3% |
| `proposta_em_dolar` | evento | 0,3% |
| `obra_atrasada` | evento | 0,3% |
| `sancao_parou_o_porto` | evento | 0,3% |
| `o_bicho_herdeiro` | evento | 0,3% |
| `exportacao_bate_recorde` | evento | 0,3% |
| `quem_cuida_de_quem_cuida` | evento | 0,3% |
| `deploy_de_sexta` | evento | 0,3% |
| `turne_nacional` | evento | 0,3% |
| `a_parcela_do_banco` | evento | 0,3% |
| `o_cartel_vazou` | evento | 0,3% |
| `chefe_elogia` | npc | 0,3% |
| `filho_apresenta_namoro` | npc | 0,3% |
| `juros_altos_na_fatura` | evento | 0,3% |
| `o_laboratorio_apaga_a_luz` | evento | 0,2% |
| `peneira_do_sobrenome` | evento | 0,2% |
| `pane_no_voo` | evento | 0,2% |
| `livro_viralizou` | evento | 0,2% |
| `padrinho_casamento` | npc | 0,2% |
| `confessar_o_caso` | acao | 0,2% |
| `os_dois_lados` | evento | 0,2% |
| `presidente_pediu_as_contas` | evento | 0,2% |
| `internato_real` | evento | 0,2% |
| `ministro_pede_ajuste` | evento | 0,2% |
| `burnout` | evento | 0,2% |
| `renegociar_cartao` | acao | 0,2% |
| `carro_de_presente` | evento | 0,2% |
| `etiqueta_real` | evento | 0,2% |
| `assinatura_real` | evento | 0,2% |
| `paciente_famoso` | evento | 0,2% |
| `irmao_separou` | npc | 0,2% |
| `filho_convocado` | evento | 0,2% |
| `estagio_do_pai` | evento | 0,2% |
| `trazer_a_copa` | jogada | 0,2% |
| `celular_dos_pais` | npc | 0,2% |
| `final_da_copa` | evento | 0,2% |
| `safra_ou_geada` | evento | 0,2% |
| `greve_geral` | evento | 0,2% |
| `fabrica_de_municao` | evento | 0,2% |
| `a_divida_vem_a_tona` | evento | 0,2% |
| `decreto_da_economia` | evento | 0,2% |
| `filho_adolescente_porta` | npc | 0,2% |
| `caixa_sobrando` | evento | 0,2% |
| `faltou_gente` | evento | 0,2% |
| `cavalo_campeao` | evento | 0,2% |
| `oposicao_na_tv` | evento | 0,2% |
| `filho_pede_ajuda` | npc | 0,2% |
| `edital_da_ciencia` | evento | 0,2% |
| `contaram_da_festa` | evento | 0,2% |
| `emprego_engenharia` | evento | 0,2% |
| `cura_de_doenca` | jogada | 0,2% |
| `filho_quer_curso_caro` | npc | 0,2% |
| `naturalizacao` | evento | 0,2% |
| `noite_de_corridas` | evento | 0,2% |
| `vista_da_cobertura` | evento | 0,2% |
| `o_veterano` | evento | 0,2% |
| `confessar_a_divida` | acao | 0,2% |
| `resultado_da_pesquisa` | evento | 0,2% |
| `receita_recorde` | evento | 0,2% |
| `a_opa_da_rival` | evento | 0,2% |
| `crise_internacional` | evento | 0,2% |
| `amor_sempre_trabalhando` | npc | 0,2% |
| `filho_foi_embora` | npc | 0,2% |
| `a_avenida_com_o_seu_nome` | evento | 0,2% |
| `o_ministro_liga` | evento | 0,2% |
| `circo_vai_embora` | evento | 0,2% |
| `plantao_que_nao_acaba` | evento | 0,2% |
| `filho_planilha_da_velhice` | npc | 0,1% |
| `proposta_pelo_negocio` | evento | 0,1% |
| `bonus_do_banco` | evento | 0,1% |
| `negocio_da_familia_quebra` | evento | 0,1% |
| `imposto_do_ano` | evento | 0,1% |
| `jubileu` | evento | 0,1% |
| `violencia_vira_manchete` | evento | 0,1% |
| `o_processo_da_marca` | npc | 0,1% |
| `clientes_em_panico` | evento | 0,1% |
| `ferias_coletivas` | evento | 0,1% |
| `sequestro_frustrado` | evento | 0,1% |
| `leilao_da_obra` | evento | 0,1% |
| `festa_de_80` | acao | 0,1% |
| `vestibular_preparado` | evento | 0,1% |
| `safra_recorde` | evento | 0,1% |
| `turno_extra_na_fabrica` | evento | 0,1% |
| `oferta_pela_subsidiaria` | evento | 0,1% |
| `assumir_a_fazenda` | evento | 0,1% |
| `shopping_lotado` | evento | 0,1% |
| `concurso_em_brasilia` | evento | 0,1% |
| `giz_do_proprio_bolso` | evento | 0,1% |
| `a_copa_chegou` | evento | 0,1% |
| `cpi_da_campanha` | evento | 0,1% |
| `o_logo_no_aeroporto` | evento | 0,1% |
| `conselho_quer_ceo` | evento | 0,1% |
| `general_ambicioso` | evento | 0,1% |
| `o_credito_sumiu` | evento | 0,1% |
| `bonanca_no_governo` | evento | 0,1% |
| `filho_hamburgueria` | npc | 0,1% |
| `contaram_do_caso` | evento | 0,1% |
| `o_neto_pergunta_do_sonho` | evento | 0,1% |
| `programa_espacial` | jogada | 0,1% |
| `lancamento` | evento | 0,1% |
| `hospital_da_fundacao` | evento | 0,1% |
| `floresta_invadida` | evento | 0,1% |
| `rua_com_seu_nome` | evento | 0,1% |
| `grupo_na_capa` | evento | 0,1% |
| `cargo_no_gabinete` | evento | 0,1% |
| `operacao_no_gabinete` | evento | 0,1% |
| `escola_militar` | evento | 0,1% |
| `mansao_vazia` | evento | 0,1% |
| `importado_invadiu` | evento | 0,1% |
| `pressao_carreira` | npc | 0,1% |
| `amor_vai_embora` | npc | 0,1% |
| `bolsa_na_faculdade` | evento | 0,1% |
| `tentar_a_vida_na_europa` | evento | 0,1% |
| `ex_aluna_da_fundacao` | evento | 0,1% |
| `a_empresa_anda_sozinha` | evento | 0,1% |
| `paparazzi_real` | evento | 0,1% |
| `protesto_na_praca` | evento | 0,1% |
| `cliente_duvidoso` | evento | 0,1% |
| `fa_obcecado` | evento | 0,1% |
| `filho_missao` | npc | 0,1% |
| `chefe_magoado_cobra` | npc | 0,1% |
| `o_preco_do_imperio` | evento | 0,1% |
| `a_ultima_vaga` | evento | 0,1% |
| `o_neto_no_fim_de_semana` | evento | 0,1% |
| `negocio_em_crise` | evento | 0,1% |
| `cursinho_paga_bem` | evento | 0,1% |
| `patente_da_cura` | evento | 0,1% |
| `teste_por_indicacao` | evento | 0,1% |
| `caso_do_poderoso` | evento | 0,1% |
| `ficar_no_poder` | jogada | 0,1% |
| `pais_envelhecem` | npc | 0,1% |
| `fim_carreira` | evento | 0,1% |
| `chantagem_do_caso` | npc | 0,1% |
| `elefante_branco` | evento | 0,1% |
| `nova_tentativa_da_pesquisa` | evento | 0,1% |
| `greve_do_piso` | evento | 0,1% |
| `eleicao_de_fachada` | evento | 0,1% |
| `anos_depois_do_poder` | evento | 0,1% |
| `guerra_de_precos` | evento | 0,1% |
| `helicoptero_no_teto` | evento | 0,1% |
| `parcela_da_tv` | npc | 0,1% |
| `reconciliacao` | npc | 0,1% |
| `amor_gastador` | npc | 0,1% |
| `desvio_na_fundacao` | evento | 0,1% |
| `receita_no_seu_pe` | evento | 0,1% |
| `herdeiros_de_olho` | evento | 0,1% |
| `quem_manda_se_voce_faltar` | evento | 0,1% |
| `acusado_de_nepotismo` | evento | 0,1% |
| `vida_depois_da_coroa` | evento | 0,1% |
| `cliente_preso` | evento | 0,1% |
| `a_opa_do_fundo` | evento | 0,1% |
| `devedor_some` | npc | 0,1% |
| `as_criancas_perguntam` | npc | 0,1% |
| `cofrinho_cheio` | evento | 0,1% |
| `reencontro_amigo_brigado` | evento | 0,1% |
| `proposta_remota` | evento | 0,1% |
| `rival_bilionario` | evento | 0,1% |
| `sucessao_na_empresa` | evento | 0,1% |
| `casamento_real` | evento | 0,1% |
| `tribunal_internacional` | evento | 0,1% |
| `pais_aposentados` | npc | 0,1% |
| `filho_distante` | npc | 0,1% |
| `a_promessa_cobrada` | evento | 0,1% |
| `ex_aluno` | evento | 0,1% |
| `fundacao_premio` | evento | 0,1% |
| `conselho_dos_generais` | evento | 0,1% |
| `cliente_perdeu_tudo` | evento | 0,1% |
| `zona_franca` | evento | 0,0% |
| `segundo_foguete` | evento | 0,0% |
| `taxar_grandes_fortunas` | evento | 0,0% |
| `documentario` | evento | 0,0% |
| `carta_branca` | evento | 0,0% |
| `tudo_pela_sua_mesa` | evento | 0,0% |
| `o_sindicato_dos_dez_mil` | evento | 0,0% |
| `ilha_particular` | evento | 0,0% |
| `jatinho_para_onde` | evento | 0,0% |
| `jornal_e_o_aliado` | evento | 0,0% |
| `amor_igreja` | npc | 0,0% |
| `asteroide_com_seu_nome` | evento | 0,0% |
| `abrir_capital` | evento | 0,0% |
| `acionistas_furiosos` | evento | 0,0% |
| `subsidiaria_esquecida` | evento | 0,0% |
| `cade_investiga` | evento | 0,0% |
| `caramelo_envelhece` | npc | 0,0% |
| `convite_para_ministro` | evento | 0,0% |
| `cobrir_a_tatuagem` | evento | 0,0% |
| `conta_na_suica` | evento | 0,0% |
| `aluno_impossivel` | evento | 0,0% |
| `festa_no_iate` | evento | 0,0% |
| `restaurar_a_monarquia` | jogada | 0,0% |
| `passou_mal_de_novo` | npc | 0,0% |
| `contaram_da_divida` | evento | 0,0% |
| `comprar_a_estatal` | jogada | 0,0% |
| `salvar_o_pais` | jogada | 0,0% |
| `boicote_ao_traidor` | evento | 0,0% |
| `capa_de_revista` | evento | 0,0% |
| `o_grupo_no_pib` | evento | 0,0% |
| `conglomerado_com_desconto` | evento | 0,0% |
| `primeiro_balanco_na_bolsa` | evento | 0,0% |
| `fusao_de_iguais` | evento | 0,0% |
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
| `onu_nao_reconhece` | evento | 0,0% |
| `greve_na_ilha` | evento | 0,0% |
| `memorial_da_missao` | evento | 0,0% |
| `mensagem_de_marte` | evento | 0,0% |
| `dono_do_clube` | evento | 0,0% |

</details>

## Qualidades

- **Ganhas na simulação (de quem joga):** 251 · **mudaram algo em pelo menos uma vida:** 252
- **Qualidades que nunca dispararam nada:** nenhuma

## Distribuições

**Idade de morte** — média 70,7 · p10 55 · p25 62 · mediana 71 · p75 80 · p90 88

```
até 19                                        0,3%
20–29                                         0,4%
30–39          █                              0,6%
40–49          ████                           3,4%
50–59          ███████████████                14,1%
60–69          ██████████████████████████████ 28,6%
70–79          ███████████████████████████    25,6%
80–89          ████████████████████           19,4%
90–99          ███████                        6,8%
100+           █                              0,8%
```

**Patrimônio ao morrer** (reais de hoje) — p10 R$ 215 mil · p25 R$ 728 mil · mediana R$ 3,8 milhões · p75 R$ 24 milhões · p90 R$ 70 milhões

```
negativo       █                              0,9%
até 10 mil                                    0,5%
10–50 mil      █                              1,5%
50–200 mil     ████                           6,6%
200 mil–1 mi   █████████████                  20,6%
1–5 mi         ███████████████                23,4%
5 mi+          ██████████████████████████████ 46,5%
```

**Felicidade média ao longo da vida** — p10 61 · mediana 75 · p90 86

```
até 29                                        0,0%
30–39                                         0,0%
40–49          █                              0,8%
50–59          ██████                         7,4%
60–69          ██████████████████             23,9%
70–79          ██████████████████████████████ 39,4%
80+            ██████████████████████         28,4%
```

## Estratégias

Uma estratégia fixa que vence todas as outras nos três critérios (idade, patrimônio e felicidade) significa que o jogo tem resposta certa.

| Estratégia | Idade média de morte | Patrimônio mediano | Felicidade média | Storylets por vida | Ações por vida | Com causa | Vidas com 3 viradas | Saturação V5 |
|---|---|---|---|---|---|---|---|---|
| primeira | 65,7 | R$ 665 mil | 67,5 | 60,0 | 161,6 | 73,0 | 100% | 54% |
| cautelosa | 83,4 🏆 | R$ 30 milhões 🏆 | 75,6 | 69,2 | 179,6 | 78,5 | 100% | 56% |
| arriscada | 59,5 | R$ 4 milhões | 81,8 🏆 | 56,8 | 145,5 | 127,1 | 100% | 52% |
| aleatoria | 74,3 | R$ 2,1 milhões | 71,0 | 65,6 | 134,8 | 90,9 | 100% | 47% |

Nenhuma estratégia fixa vence nos três critérios.

### Causas de morte mais comuns

- 13,9% — de câncer, depois de uma luta longa e cheia de piadas ruins
- 13,2% — num hospital do SUS que fez tudo o que podia, e fez muito
- 11,9% — de um AVC, numa terça-feira sem graça
- 8,0% — de pneumonia, depois de teimar que era só uma gripe
- 6,6% — numa cirurgia simples que não foi tão simples
- 5,7% — de complicações de uma queda no banheiro
- 5,1% — de velhice, dormindo, num domingo depois do almoço
- 4,9% — em paz, no meio de uma soneca que era para ser rápida

## Como medimos

- **Saturação Vk:** das instâncias de storylet distintas apresentadas na k-ésima vida de um jogador (eventos do diretor e iniciativas de personagens; ações do jogador, linhas curtas e narrativas de regra não contam), a fração que já tinha aparecido em alguma vida anterior do mesmo jogador. Instância = storylet + papel envolvido; alternâncias de texto não contam.
- **Assinatura da vida:** origem (classe e tipo de família), classe final (6 faixas de patrimônio), carreira, estado civil, marca principal (a que mais causou eventos depois) e categoria da causa da morte. Contamos as distintas em blocos intercalados de 1.000 vidas; entre parênteses, a mesma conta sem a origem.
- **Mobilidade:** quintis da riqueza da família ao nascer × quintis do patrimônio ao morrer. Nem determinista (tudo na diagonal) nem aleatória (correlação perto de zero).
- **Mudança de estado:** atributo de quem joga que andou 0,5 ponto ou mais, patrimônio R$ 500 ou mais, renda R$ 600 por ano ou mais, qualidade ganha ou perdida, contada por entrada do livro-razão. É do jogador quando a entrada é uma escolha ou uma ação dele.
- **CPU por vida:** o tempo de uma vida (nascer, os robôs decidindo e o motor), medido numa amostra de 240 vidas rodada sozinha depois das outras. As outras rodam em 4 trabalhadores, um por núcleo, e cada vida demora mais quando elas dividem a máquina. O relatório sai igual com qualquer número de trabalhadores, menos o tempo.
- **Toques:** nascer + um por verbo da ficha (dos 18 aos 40, até dois por ano) ou pelo +1 ano + um por escolha + três por operação na folha Dinheiro (abrir, escolher, confirmar).

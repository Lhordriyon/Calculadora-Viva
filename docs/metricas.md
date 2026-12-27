# Métricas do túnel de vento

Gerado por `npm run tunel`. Não edite à mão: rode o túnel e faça commit do resultado.

**10.000 vidas** (4 estratégias × 125 jogadores × 20 vidas seguidas, com memória entre vidas) · semente 20261006 · conteúdo: 824 eventos, 148 de personagens, 122 ações, 2399 escolhas, 242 linhas, 224 cadeias de 3+ anos.

## Metas permanentes

| Meta | Situação | Detalhe |
|---|---|---|
| Zero storylets mortos | ✅ | 0 mortos |
| O estado é íntegro depois de cada ano: números finitos e nos limites, o dinheiro do mundo somando zero, as dívidas nos contratos, o tempo e a família coerentes, a clientela dentro do mercado (missão AAA) | ✅ | 0 problemas em 784081 anos (as vidas sorteadas e as de origem escolhida), mais as gerações das dinastias |
| Todo real tem contraparte: as contas fecham em toda entrada (fatia 1.1) | ✅ | 0 problemas em 4843009 entradas |
| Toda dívida tem credor: o que se deve é o que o banco tem a receber, em toda entrada (fatia 1.2) | ✅ | 0 problemas em 5609887 entradas (as vidas sorteadas, as de origem escolhida e as gerações das dinastias) |
| Nenhum filho apaga outro: os filhos que a vida teve estão todos no estado (fatia 1.4a) | ✅ | 0 em 11056 vidas |
| Nenhum storylet não-repetível repetido na mesma vida | ✅ | 0 repetições |
| Nenhuma estratégia fixa domina | ✅ | nenhuma domina |

## O dinheiro de uma vida, por contraparte (fatia 1.1)

De quem veio e para quem foi o dinheiro de quem joga na vida inteira, pelo extrato do livro: a mediana entre as vidas que tiveram o fluxo (positivo entrou). Os 16 fluxos mais comuns.

| Fluxo | Contraparte | Vidas com ele | Mediana por vida |
|---|---|---|---|
| Ações do ano | o mercado | 99,9% | R$ 25 mil |
| Inflação no dinheiro parado | os preços | 99,9% | -R$ 637 mil |
| Acontecimentos | o mercado | 99,8% | -R$ 5,5 mil |
| Custo de vida | o mercado | 99,8% | -R$ 614 mil |
| Padrão de vida | o mercado | 99,7% | -R$ 8 milhões |
| Bico | o mercado | 99,4% | R$ 45 mil |
| Salário | o mercado | 96,5% | R$ 3,3 milhões |
| Auxílio | o governo | 90,6% | R$ 13 mil |
| Imposto | o governo | 85,7% | -R$ 60 mil |
| Juro da renda fixa | o governo | 84,2% | R$ 265 mil |
| Imposto mais baixo | o governo | 82,5% | R$ 70 mil |
| Cotação dos investimentos | os preços | 81,4% | R$ 486 mil |
| Juros da dívida | o banco | 78,5% | -R$ 1,7 mil |
| Compras e vendas | o mercado | 74,1% | -R$ 2,4 milhões |
| Manutenção dos bens | o mercado | 74,1% | -R$ 888 mil |
| Gastos da velhice | o mercado | 68,1% | -R$ 854 mil |

## As dívidas como contrato (fatia 1.2)

Toda dívida de quem joga é um contrato com o banco: o cheque especial, o empréstimo de uma escolha, o financiamento (com o imóvel em garantia) e o acordo de uma renegociação. Por estratégia, nas vidas sorteadas:

| Estratégia | Financiou | Nome sujo | Anos sujo (mediana, entre as sujas) | Acordo | Caducou | Leilão | Nome limpo de novo |
|---|---|---|---|---|---|---|---|
| primeira | 0,0% | 8,8% | 6,0 | 8,4% | 5,7% | 0,0% | 7,1% |
| cautelosa | 0,0% | 0,7% | 0,0 | 0,7% | 0,0% | 0,0% | 0,0% |
| arriscada | 95,6% | 21,1% | 1,0 | 11,0% | 2,9% | 16,2% | 15,8% |
| aleatoria | 53,4% | 15,6% | 1,0 | 8,3% | 1,9% | 9,8% | 9,5% |

| Portão | Situação | Valor |
|---|---|---|
| O nome sujo acontece, mas não é a regra: entre 2% e 25% das vidas | ✅ | 11,5% |
| Renegociar muda a história: pela dívida sem garantia, o nome fica sujo menos tempo com acordo do que esperando (média por vez que sujou) | ✅ | 1,07 anos com acordo (663 vezes) × 3,16 sem (629 vezes; p90 5) |
| Financiar tem risco, não sentença: de quem financiou, entre 1% e 25% perde o imóvel em leilão | ✅ | 17,5% de 3724 vidas que financiaram |
| Dívida atrasada caduca: acontece, e em no máximo metade das vidas com o nome sujo | ✅ | 2,6% das vidas; 22,6% das sujas |

## O Tesouro (bloco B)

Quem joga empresta ao governo comprando título: a taxa fica travada na compra, o cupom cai na conta todo ano (o tesouro paga), o valor volta no vencimento e vender antes é pelo preço do dia. Com a dívida acima de 100% do PIB, numa recessão ou numa crise, o governo pode dar calote: quem tinha título e renda fixa perde. Por estratégia, nas vidas sorteadas:

| Estratégia | Comprou pela folha | Compras (média de quem comprou) | Ganhou título numa história | Cupons na vida (mediana de quem teve título) | Venceram | Vendeu antes (com lucro) | Viu um calote | Perdeu no calote (mediana de quem perdeu) |
|---|---|---|---|---|---|---|---|---|
| primeira | 0,0% | — | 29,1% | R$ 47 mil | 605 | 0 (0) | 0,9% | — |
| cautelosa | 99,1% | 5,7 | 41,0% | R$ 1,6 milhão | 14157 | 20 (15) | 0,6% | R$ 295 mil (11 vidas) |
| arriscada | 0,0% | — | 10,8% | R$ 9,5 mil | 133 | 82 (42) | 2,4% | R$ 472 milhões (33 vidas) |
| aleatoria | 87,7% | 2,5 | 69,5% | R$ 52 mil | 5253 | 2291 (1203) | 1,2% | R$ 20 mil (11 vidas) |

| Portão | Situação | Valor |
|---|---|---|
| Emprestar ao governo é escolha: alguma estratégia compra título pela folha em pelo menos 30% das vidas, e outra em menos de 5% | ✅ | primeira 0,0%, cautelosa 99,1%, arriscada 0,0%, aleatoria 87,7% |
| O calote é raro: entre 0,2% e 5% das vidas veem um | ✅ | 1,3% (126 vidas) |
| Quem perde no calote é quem tinha a dívida: nada sai de quem joga fora dos títulos e da renda fixa | ✅ | 0 vidas |

## A coroa (bloco C)

Quem tem coroa (o monarca do Brasil e quem é soberano da ilha que fundou) escolhe como ela recebe: o salário da Casa Real, uma parte dos impostos ou a taxa da coroa. A dotação é a renda de quem reina, paga pelo tesouro ou pela ilha, e a aprovação anda para mais baixo com a parte dos impostos e mais ainda com a taxa. 176 vidas tiveram coroa (todas as vidas do túnel, com as de origem escolhida e as dinastias):

| Forma | Anos de coroa | Dotação por ano (média) | Quedas por 100 anos |
|---|---|---|---|
| salário da Casa Real | 2877 | R$ 8,1 milhões | 0,2 |
| parte dos impostos | 1390 | R$ 1 bilhão | 0,3 |
| taxa da coroa | 1668 | R$ 20 bilhões | 0,4 |

A ilha: 23 vidas fundaram ou herdaram uma. População no fim: p10 1730, mediana 2530, p90 3808.

| Portão | Situação | Valor |
|---|---|---|
| A taxa da coroa tem preço: por ano de coroa, ela cai mais com a taxa do que com o salário | ✅ | 0,4 quedas por 100 anos com a taxa (1668 anos) × 0,2 com o salário (2877 anos) |
| A ilha vive: a população de toda ilha andou desde a fundação, e a taxa da coroa a esvazia | ✅ | 23 ilhas; mediana de 2958 habitantes sem a taxa (15) e 1514 com 5 anos ou mais de taxa (3) |
| Toda dotação tem coroa por trás: nenhum real dela para quem não reina | ✅ | 0 vidas |

## O Estado pesquisa (bloco D)

Quem governa decide quanto do orçamento vai para a ciência: cortada, regular ou prioridade (de 0,3% a 0,9% do PIB, pagos pelo Tesouro). A tecnologia do país anda devagar para onde a ciência e a escola levam e volta como crescimento, saúde pública e tração das empresas. Nas vidas sorteadas:

| Ciência | Anos | A tecnologia por ano |
|---|---|---|
| cortada | 191510 | -0,71 |
| regular | 304719 | -0,04 |
| prioridade | 212663 | +0,75 |

A tecnologia ao morrer: p10 39,5, mediana 50,0, p90 60,5. Descobertas por 100 vidas: a cura 23,6, o satélite 23,8, a patente 22,9; 35,3% das vidas veem uma. A fuga de cérebros: 35,1% das vidas.

| Portão | Situação | Valor |
|---|---|---|
| A ciência paga vira tecnologia: com a prioridade, a tecnologia do país sobe; com a ciência cortada, cai | ✅ | cortada -0,71 por ano (191510 anos) · regular -0,04 por ano (304719 anos) · prioridade +0,75 por ano (212663 anos) |
| O país termina diferente: a tecnologia ao morrer tem p90 − p10 ≥ 10 pontos | ✅ | p10 39,5 · mediana 50,0 · p90 60,5 |
| A descoberta acontece e tem porquê: em 10% a 70% das vidas, e ≥ 60% delas apontam a decisão que pôs a ciência como prioridade | ✅ | 35,3% das vidas; 92,3% de 7018 descobertas com a decisão de causa |

## A defesa (bloco E)

Quem governa decide a defesa (desmobilizada, regular ou reforçada) e encomenda sistemas de armamento, que vão para a dívida na hora e somam à capacidade quando chegam. A capacidade das Forças Armadas dissuade: com um país que sanciona e anda frio, a guerra pode começar, e a chance dobra a cada 15 pontos abaixo de 50. Nas vidas sorteadas:

| Defesa | Anos | A capacidade por ano |
|---|---|---|
| desmobilizada | 204433 | -0,78 |
| regular | 299294 | -0,00 |
| reforçada | 205165 | +0,77 |

A capacidade ao morrer: p10 42,2, mediana 49,7, p90 58,3. Encomendas por 100 vidas: 7,2 (672 entregas). Guerras por 100 vidas: 4,2, em 4,1% das vidas; acabaram em vitória 85, derrota 133 e cessar-fogo 185, com 3,5 anos em média. Pedidos de paz: 3; convocações: 88; 0,4% das vidas voltaram da guerra com a marca.

| Portão | Situação | Valor |
|---|---|---|
| A defesa paga vira capacidade: com a defesa reforçada, a capacidade sobe; desmobilizada, cai | ✅ | desmobilizada -0,78 por ano (204433 anos) · regular -0,00 por ano (299294 anos) · reforçada +0,77 por ano (205165 anos) |
| A guerra é rara e tem porquê: em 0,5% a 8% das vidas, e ≥ 70% dos começos apontam a decisão que esfriou a relação | ✅ | 4,1% das vidas; 86,8% de 417 guerras com a decisão de causa |
| A capacidade dissuade: nos anos de ameaça, a guerra começa mais com o quartel abaixo de 60 do que acima | ✅ | quartel fraco: 3,6% de 7227 anos · forte: 2,5% de 6257 anos |
| A guerra custa: o crescimento nos anos de guerra fica ≥ 1,5 ponto abaixo do dos anos de paz | ✅ | -2,81% em 1443 anos de guerra · 1,06% nos de paz |
| Toda guerra acaba: nenhuma passa do oitavo ano | ✅ | a mais longa: 8 anos |

## O poder que passa (bloco F)

A coroa, o Regime e a ilha passam a quem continua a história: em vida (o pai ou a mãe que reinava morre) e na herança (seja quem for que herde), agora ou aos 18, e quem governava espera a resposta, sem interregno. Quem tem cargo vive dele, e o poder também se toma: o golpe, o autogolpe, a emenda e a coroa restaurada. Nas vidas sorteadas, nas de origem escolhida e nas gerações das dinastias (com 80 dinastias que nascem na família real ou no Regime):

Sucessões que chegaram a quem tinha 18 anos ou mais: 396 em vida (100,0% com resposta) e 103 na herança (100,0%). De 108 herdeiros que começaram na fila, 66,7% reinaram.

| Jogada | Tentativas | Deram certo | Por estratégia (tentativas nas vidas sorteadas) |
|---|---|---|---|
| Tomar o poder (liderar os quartéis ou financiar os generais) | 23 | 52,2% | primeira 0 · cautelosa 0 · arriscada 0 · aleatoria 0 |
| Fechar o Congresso (o autogolpe de quem é presidente) | 47 | 51,1% | primeira 0 · cautelosa 0 · arriscada 2 · aleatoria 0 |
| Mudar a Constituição para mais um mandato | 2 | 50,0% | primeira 0 · cautelosa 0 · arriscada 0 · aleatoria 0 |
| Restaurar a monarquia no plebiscito | 43 | 37,2% | primeira 0 · cautelosa 0 · arriscada 0 · aleatoria 0 |

| Portão | Situação | Valor |
|---|---|---|
| A coroa passa: toda coroa, Regime ou ilha que chega a quem joga com 18 anos ou mais tem resposta, em vida e na herança (≥ 20 casos de cada) | ✅ | em vida 100,0% de 396 · na herança 100,0% de 103 |
| O poder se toma, e é aposta: golpes e autogolpes são tentados (≥ 20 vezes) e dão certo em 15% a 85% das tentativas | ✅ | 70 tentativas, 51,4% deram certo |

## A rede (missão Ω1)

As pessoas passam a ter identidade: o amor que vai embora vira ex, os irmãos nascem e vivem ao fundo, o colega e o chefe vêm com o trabalho (`docs/auditoria-omega.md`). Nas vidas sorteadas, cada vida tem em média 13,3 pessoas diferentes, 0,31 ex, 1,57 irmãos (0,86 nascidos depois de quem joga) e 4,29 pessoas do trabalho.

| Portão | Situação | Valor |
|---|---|---|
| A rede vive: ≥ 25% das vidas têm um ex e ≥ 60% têm um irmão | ✅ | ex em 25,5% · irmão em 80,0% |
| As pessoas da rede contam a vida: ≥ 3 entradas visíveis por vida com um irmão, um ex, o colega ou o chefe | ✅ | 4,2 entradas por vida, com 13,3 pessoas por vida |
| A mesma pessoa muda de papel: o ex que volta, o colega que vira amigo e o romance do trabalho acontecem (≥ 10 vezes cada) | ✅ | ex que voltou 43 · colega que virou amigo 22 · romance do trabalho 40 |

## Os verbos sociais (missão Ω2)

Quando a resposta é de uma pessoa, ela decide pelo estado e pela memória dela e diz por quê (`decisao.ts`); o empréstimo entre pessoas é uma promissória, com parcela, atraso, quitação e calote (`promissorias.ts`). Nas vidas sorteadas: 18,3 respostas por vida, sim em 45,4%, e 57,0% delas com o porquê apontando um ano anterior.

| Portão | Situação | Valor |
|---|---|---|
| A pessoa decide: ≥ 60% das vidas têm um pedido respondido por alguém, e o sim fica entre 30% e 80% das respostas | ✅ | 65,2% das vidas · 18,3 respostas por vida · sim em 45,4% |
| O porquê cita o passado: ≥ 25% das respostas dizem a lembrança que pesou ("…, aos 31") ou a dívida em aberto | ✅ | 57,0% das respostas |
| O empréstimo entre pessoas acontece e acaba dos dois jeitos: em ≥ 10% das vidas, e dos que acabam, ≥ 50% quitados e ≥ 3% em calote | ✅ | em 40,7% das vidas (19208 empréstimos: 18903 pegos, 305 feitos) · 14974 quitados, 1661 calotes, 4454 parcelas atrasadas |

## Os projetos (missão Ω3)

Quem joga declara o que quer da vida; as etapas são condições do estado, e o fim vai para o livro com o começo de causa (`projetos.ts`). Por projeto, começados / conquistados: sair_das_dividas 1708 / 1398 · casa_propria 3607 / 2202 · ter_um_filho 2381 / 1901 · negocio_proprio 6891 / 48 · reparar_relacao 262 / 65 · cuidar_da_saude 3248 / 40 · primeiro_milhao 3385 / 2635 · casar 1039 / 731 · diploma 3236 / 508 · estrela 636 / 255 · imperio 877 / 31 · presidencia 1340 / 39 · familia_grande 722 / 400 · amor_da_vida 725 / 326 · fortuna 983 / 91 · lugar_no_mundo 952 / 997 · volta_ao_mundo 1226 / 308 · os_netos 304 / 90.

| Portão | Situação | Valor |
|---|---|---|
| Os planos existem: ≥ 40% das vidas começam um plano | ✅ | 74,6% das vidas · 3,35 planos por vida |
| Os planos acabam dos dois jeitos: dos que acabam, as conquistas ficam entre 20% e 80% | ✅ | 12065 conquistas, 24562 prazos vencidos, 6293 desistências, 77 sem tempo (conquista em 28,1%) |
| Todo plano acontece: cada um é começado e conquistado em alguma vida | ✅ | 18 de 18 |

## Os segredos (missão Ω4)

Quem joga esconde coisas de alguém; quem sabe pode contar pelos círculos (a família e o par, os amigos, os ex, o trabalho), e a notícia que chega ao alvo vira revelação, com quem contou e a causa (`segredos.ts`). Por tema, nascidos / contados ao alvo: caso 72 / 12 · divida 74 / 3 · festa 782 / 11 · esquema 625 / 162.

| Portão | Situação | Valor |
|---|---|---|
| Os segredos existem: ≥ 15% das vidas guardam um | ❌ | 14,8% das vidas · 0,16 por vida |
| A notícia corre: um boato (alguém que soube pela boca de outro) para cada 4 segredos ou mais | ✅ | 492 boatos para 1553 segredos · 188 chegaram a quem não devia · 143 chantagens |
| Os segredos acabam de todo jeito: contados, descobertos, confessados e calados, cada um em ≥ 5% dos que acabam | ✅ | contados 12,2% · descobertos 56,9% · confessados 14,4% · calados 16,4% (de 1396) |
| Todo segredo chega a quem não devia: cada tema nasce e é contado ao alvo em alguma vida | ✅ | 4 de 4 |

## Os capítulos (missão Ω5)

A peneira lê o livro de cada vida e reconhece os arcos com começo e fim, que a linha do tempo e o cartão mostram (`capitulos.ts`).

| Portão | Situação | Valor |
|---|---|---|
| A vida tem capítulos: ≥ 50% das vidas têm um arco reconhecido no livro | ✅ | 71,0% das vidas · 1,54 por vida · 19,6% com dois tipos ou mais |
| Todo tipo de capítulo acontece (o plano, o segredo, a volta, o calote, o favor e as pazes) | ✅ | plano 12142 · segredo 1167 · volta 39 · calote 1661 · favor 385 · pazes 30 |

## O caminho e o ritmo (missão Ω6)

A variedade das vidas medida pela estrutura causal (as causas dos pontos de virada e os capítulos, ao lado da assinatura do destino), os elos de causa distintos e o ritmo: depois de um ano pesado, as histórias leves ganham a vez (`diretor.ts › ritmoDoAno`).

| Portão | Situação | Valor |
|---|---|---|
| O caminho varia mais que o destino: as assinaturas do caminho (as causas dos pontos de virada, com a escolha, os capítulos e o arco do sonho) passam as do destino | ✅ | caminho 828 (sem o arco do sonho, 580) · destino 561 por 1.000 vidas · 54,9 elos causais por vida, 3182 distintos no túnel |
| A vida respira: depois de um ano pesado, o seguinte também é pesado em ≤ 10% das vezes | ✅ | 5,6% de 44422 anos pesados |

## O capitalismo com rosto (bloco H6)

A concorrente da empresa que quem joga cuida de perto tem nome e dono, e o gestor que chega com a empresa grande propõe a jogada do ano pelo jeito dele (diretoria.ts). Avisos do gestor que tinha razão: 45; gestores que foram para a concorrência: 1.

| Portão | Situação | Valor |
|---|---|---|
| A concorrência tem rosto: ≥ 60% de quem abre empresa conhece a rival pelo nome | ✅ | 100,0% |
| O rival que já era da vida (um ex, um amigo) existe: ≥ 1% de quem abre empresa | ✅ | 1,83% |
| O gestor chega em 15% a 40% das vidas com empresa | ✅ | 21,5% |
| Das propostas do gestor, as seguidas ficam entre 30% e 70% | ✅ | 52,4% de 2450 |
| Seguir o gestor não domina: o patrimônio mediano de quem mais seguiu fica abaixo de 1,5 vez o de quem mais recusou | ✅ | R$ 38 milhões contra R$ 50 milhões (236 e 206 vidas) |

## O capitalismo vivo (missão Capitalismo vivo)

Nos setores em que o grupo produz, a concorrência é feita de empresas de verdade (concorrentes.ts), que rodam o mesmo negócio e decidem sozinhas. Vidas com concorrente de verdade: 64,0%; concorrentes que quebraram: 1330; compras que preservaram a comprada: 1652 (o Cade: livre 1652). Filiais lá fora: 205. A diretoria com carta branca, sozinha (I-178): 6081 unidades construídas, 139 filiais lá fora e 48 concorrentes compradas. A dupla do valor (I-179 a I-181): contratada em 67 vidas, dirigiu 716 anos; as CEOs pediram e levaram 34 vezes e ouviram não 448; 213 negócios comprados na baixa, 78 vendidos; o caixa aplicado rendeu R$ 43 bilhões. Unidades construídas pela folha: 404; anos com decisão de conselho: 22596; lançamentos de produto: 10660; campanha paga à mídia do grupo: R$ 212 bilhões. O peso do grupo no PIB, pelo valor adicionado, entre as vidas que pesaram: mediana 0,0300%, máximo 1,43%.

## O mundo à vista (I-170 a I-173)

Todo jogador vê o próprio lugar no país (lugar.ts): a linha do nascimento e, a partir dos 18, a faixa nova, a queda com causa e a volta. Vidas com alguma linha do lugar ou do grupo depois do nascimento: 76,7%; linhas por vida: 1,79 (douradas: 0,52).

| Nasceu em ↓ · terminou em → | a metade de baixo | a metade de cima (até os 10%) | o 1% e acima |
|---|---|---|---|
| a metade de baixo (3238 vidas) | 5,7% | 56,0% | 38,3% |
| a metade de cima (até os 10%) (4506 vidas) | 2,8% | 53,5% | 43,7% |
| o 1% e acima (2256 vidas) | 0,3% | 21,2% | 78,5% |

Os grandes do país (I-173): a pessoa mais rica e a maior empresa trocaram de lugar, com notícia, 1,74 vezes por vida.

Vidas que chegaram a cada marco: grupo mil 129 · milesimo do mercado 128 · grupo la fora 69 · grupo dez mil 41 · entre os mais ricos 39 · centesimo do mercado 32 · grupo cem mil 11 · o mais rico do pais 6 · entre as maiores 4 · grupo um milhao 3 · a maior do pais 1.

## O sonho da vida (bloco S1)

Aos 15, a pergunta do que quer da vida (a estrela, o império, o topo do país); no primeiro namoro sério, a do amor (a casa cheia, o amor para a vida toda). Cada sonho é um projeto com cenas próprias e um fim que o cartão conta.

| Portão | Situação | Valor |
|---|---|---|
| Quase toda vida sonha: ≥ 60% das vidas que chegam aos 20 têm um sonho | ✅ | 90,9% |
| O sonho não é garantido: dos sonhos que acabaram, os realizados ficam entre 10% e 70% | ✅ | 17,9% de 14156 |
| Todo sonho se realiza em alguma vida | ✅ | 9 de 9 (amor_da_vida 326, estrela 255, familia_grande 400, fortuna 91, imperio 31, lugar_no_mundo 997, os_netos 90, presidencia 39, volta_ao_mundo 308) |

## O segundo ato (bloco S2)

O sonho realizado traz o dia do sonho (a cena do topo); o fim de qualquer sonho traz, no ano seguinte, a pergunta do que vem depois; e a segunda metade da vida tem sonhos próprios (a fortuna, o lugar no mundo, a volta ao mundo, os netos).

| Portão | Situação | Valor |
|---|---|---|
| O dia do sonho chega: ≥ 95% dos sonhos realizados (os que têm a cena) vivem o dia do sonho | ✅ | 98,9% de 1051 |
| Depois do sonho, a pergunta: ≥ 50% dos sonhos que acabaram chegam ao "e agora?" ou ao "sonho que ficou" | ✅ | 88,2% de 14156 |
| A segunda metade tem direção: ≥ 50% dos anos dos 50 em diante com um sonho de pé (eram 30%) | ✅ | 51,7% |

## O sonho que passa adiante (bloco S3)

O sonho que não veio pode ser contado a quem vem depois: o filho mais velho o carrega, e quem continua a história começa a vida com ele de pé. Medido nas gerações das dinastias.

| Portão | Situação | Valor |
|---|---|---|
| O sonho passa adiante: alguma geração herdeira começa a vida com o sonho de quem veio antes (≥ 2% das herdeiras) | ✅ | 46,4% de 416 gerações herdeiras (8 gerações passaram um sonho adiante) |
| O sonho herdado se realiza em alguma vida | ✅ | 24 de 193 |

## A sorte grande e o efeito borboleta (bloco S4)

A oportunidade depende do sonho e do caminho percorrido. A oficina e a repórter só voltam por uma escolha. O menu e o cartão mostram até três histórias distintas de três a cinco cenas ligadas pelo livro.

| Portão | Situação | Valor |
|---|---|---|
| A sorte grande aparece e chega no máximo uma vez por vida | ✅ | 1149 vidas, 0 com repetição |
| Toda volta aponta a oportunidade que a causou | ✅ | 624 de 624 |
| Efeito borboleta em pelo menos 80% das vidas | ✅ | 99,7% (9966 vidas) |

## A cantiga e o bolo de sábado (bloco S5)

Nas dinastias de origem sorteada, o túnel compara o ano e a escolha do anúncio com a abertura da vida seguinte quando quem deu a notícia herda diretamente. A cena espera a criança completar sete anos. A aula depende de uma escolha e do vínculo dois anos depois.

| Portão | Situação | Valor |
|---|---|---|
| O primeiro neto é anunciado no máximo uma vez por vida | ✅ | 0 repetições em 10000 vidas |
| Quem deu a notícia e herdou mantém a criança, o ano e a lembrança | ✅ | 61 de 61 passagens |
| As duas lembranças voltam e alguém ensina o que aprendeu | ✅ | 45 cantigas, 16 receitas, 56 aulas |

## De quem é a receita? (bloco S6)

Nas vidas de origem sorteada, a banca e o café do bairro precisam apontar para a aula do mesmo filho. Uma cobrança de autoria precisa apontar para quem tomou o crédito na placa ou na foto.

| Portão | Situação | Valor |
|---|---|---|
| Há convites aceitos e recusados | ✅ | 2925 aceites, 1114 recusas |
| Os filhos dão os dois destinos à receita | ✅ | 628 bancas, 881 cafés |
| As iniciativas e as cobranças têm a origem, a pessoa e o intervalo corretos | ✅ | 91 cobranças, 0 erros |
| Pedir desculpas pode dar certo ou não | ✅ | 34 perdões, 11 recusas |

## A bolsa de verdade (bloco H7)

A empresa na bolsa emite ações (o dinheiro vai para o caixa e a parte de quem joga encolhe), recompra a maioria e toma a concorrente numa oferta hostil, sem pedir ao dono; sem a maioria, alguém pode comprar o controle dela.

| Portão | Situação | Valor |
|---|---|---|
| A oferta hostil acontece: ≥ 0,1% das vidas tentam tomar a concorrente na bolsa | ✅ | 0,14% |
| A oferta hostil nem sempre passa: das ofertas, as que passam ficam entre 30% e 85% | ✅ | 76,9% de 26 |
| Quem perde a maioria na bolsa pode perder a empresa: a oferta contra quem joga acontece (≥ 0,05% das vidas) | ✅ | 0,17% das vidas · recomprou 0, vendeu 0, brigou 23 |
| Emitir ações acontece: ≥ 0,2% das vidas | ✅ | 0,26% (recompras: 0) |

## O ano em etapas (fatia 1.3)

O ano é uma lista de 30 etapas, cada uma com o que lê e escreve declarado (`manifesto.ts › ETAPAS_DO_ANO`); `test/ano.test.ts` joga vidas com um gravador e falha se uma etapa lê ou escreve o que não declarou. Pelas declarações, cada etapa lê o valor deste ano do que uma etapa anterior escreveu, e o do ano passado do que vem depois dela. A CPU é a de uma amostra de 240 vidas rodada sozinha, depois das outras (que rodam em 4 trabalhadores); o livro, o que cada etapa deixa no save, em 1 jogador de cada 10.

| Etapa | CPU por vida | Da CPU | Livro por vida | Lê deste ano, de | Lê do ano passado, de |
|---|---|---|---|---|---|
| exterior (o mundo lá fora: a economia de cada país, a relação, sanções e acordos) | 2,77 ms | 1,4% | 32,6 KB | — | guerra, pais, moeda, pesquisa, empresa, frentes, poder, coroa, iniciativas, diretor |
| guerra (a defesa: o armamento encomendado chega, e a guerra começa, segue ou acaba) | 0,66 ms | 0,3% | 0,1 KB | exterior | pais, moeda, pesquisa, empresa, frentes, personagens, poder, coroa, iniciativas, diretor |
| pais (o país: as estatísticas, a eleição, quem governa, a fase do ciclo e o calote) | 6,83 ms | 3,5% | 64,7 KB | exterior, guerra | moeda, pesquisa, economia, empresa, frentes, bens, tesouro, dividas, promissorias, personagens, poder, coroa, regras, iniciativas, diretor |
| moeda (o dinheiro: a inflação que vai para quem emitiu, o caixa do governo, o câmbio, o crédito dos bancos e a emissão do Banco Central) | 0,70 ms | 0,4% | 31,5 KB | guerra, pais | empresa, frentes, bens, tesouro, dividas, personagens, regras, iniciativas, diretor |
| setores (os mercados de cada setor: a obra que fica pronta, a procura do ano e o preço que decide a obra do ano que vem) | 2,33 ms | 1,2% | 92,3 KB | pais | empresa, iniciativas, diretor |
| pesquisa (a pesquisa: a tecnologia do país vira descoberta (a cura, o satélite, a patente) ou fuga de cérebros) | 0,25 ms | 0,1% | 0,5 KB | guerra, pais | empresa, frentes, poder, coroa, iniciativas, diretor |
| mercado (o mercado do ano: quanto cada classe de investimento rendeu) | 0,66 ms | 0,3% | 18,5 KB | pais | iniciativas, diretor |
| economia (a economia de quem joga: inflação, juros, salário, imposto, gastos) | 2,35 ms | 1,2% | 29,1 KB | pais, mercado | empresa, frentes, bens, tesouro, dividas, promissorias, personagens, trabalho, carreira, poder, coroa, iniciativas, diretor |
| empresa (as empresas: o negócio do ano (vendas, custos, imposto, caixa, dividendos, obra), os empregos da cidade e a quebra) | 13,43 ms | 6,8% | 53,7 KB | tudo o que veio antes | frentes, bens, tesouro, dividas, promissorias, privacao, corpo, personagens, trabalho, carreira, poder, coroa, padrao, projetos, segredos, lugar, regras, morte, amor, iniciativas, diretor |
| frentes (as frentes: o bônus de quem é dono, a pesquisa, as operações lá fora, o espaço, os ministérios, as licitações e os planos das pessoas) | 12,29 ms | 6,3% | 17,2 KB | tudo o que veio antes | bens, tesouro, dividas, promissorias, privacao, corpo, personagens, trabalho, carreira, poder, coroa, padrao, projetos, segredos, lugar, regras, morte, amor, iniciativas, diretor |
| bens (os bens: valor, manutenção, aluguel e o financiamento) | 1,77 ms | 0,9% | 15,9 KB | pais, moeda, mercado, economia, empresa, frentes | tesouro, dividas, promissorias, personagens, trabalho, carreira, poder, coroa, regras, iniciativas, diretor |
| tesouro (os títulos do Tesouro: o cupom do ano e o que venceu) | 0,42 ms | 0,2% | 2,9 KB | pais, moeda, economia, empresa, frentes, bens | dividas, promissorias, personagens, regras, iniciativas, diretor |
| dividas (as dívidas: a parcela do acordo, o limite, o que caduca e o nome) | 0,49 ms | 0,2% | 0,2 KB | pais, moeda, economia, empresa, frentes, bens, tesouro | promissorias, personagens, trabalho, carreira, poder, coroa, regras, iniciativas, diretor |
| promissorias (os empréstimos entre pessoas: a parcela, o atraso que magoa, a quitação e o calote) | 0,49 ms | 0,2% | 2,4 KB | pais, economia, empresa, frentes, bens, tesouro, dividas | personagens, segredos, iniciativas, diretor |
| privacao (a privação: o buraco que nem o crédito cobriu) | 0,08 ms | 0,0% | 0,0 KB | economia, empresa | corpo, personagens, projetos, iniciativas, diretor |
| corpo (o corpo e o humor de quem joga: idade, escola, marcas, dívida pesada, conforto) | 2,36 ms | 1,2% | 21,6 KB | guerra, pais, pesquisa, economia, empresa, frentes, bens, tesouro, dividas, promissorias, privacao | personagens, trabalho, carreira, poder, coroa, projetos, lugar, morte, iniciativas, diretor |
| personagens (a família e os amigos: saúde, vínculo, dinheiro, trabalho, morte) | 5,89 ms | 3,0% | 78,8 KB | exterior, guerra, pais, moeda, setores, pesquisa, economia, empresa, frentes, bens, tesouro, dividas, promissorias, privacao, corpo | trabalho, carreira, poder, coroa, projetos, segredos, regras, morte, iniciativas, diretor |
| trabalho (o trabalho de quem joga: salário e demissão) | 0,30 ms | 0,2% | 1,4 KB | pais, setores, pesquisa, economia, empresa, frentes, bens, tesouro, dividas, promissorias, personagens | carreira, poder, coroa, morte, iniciativas, diretor |
| carreira (a carreira: promoção, fama e o fim da carreira) | 0,57 ms | 0,3% | 2,0 KB | guerra, pais, pesquisa, empresa, frentes, bens, promissorias, corpo, personagens, trabalho | poder, coroa, projetos, morte, iniciativas, diretor |
| poder (o poder: influência, popularidade, mandato e queda) | 2,40 ms | 1,2% | 4,8 KB | guerra, pais, pesquisa, economia, empresa, frentes, bens, tesouro, dividas, promissorias, personagens, trabalho, carreira | coroa, morte, iniciativas, diretor |
| coroa (a coroa: a ilha anda e quem tem coroa recebe a dotação da forma) | 0,18 ms | 0,1% | 0,0 KB | guerra, pais, pesquisa, empresa, frentes, trabalho, carreira, poder | iniciativas, diretor |
| padrao (o padrão de vida: a conta que chega quando a reserva acaba) | 0,06 ms | 0,0% | 0,0 KB | pais, economia, empresa, bens, tesouro, dividas, promissorias, personagens | iniciativas, diretor |
| projetos (os projetos: a meta alcançada vira conquista, o prazo passado vira fracasso) | 2,09 ms | 1,1% | 2,4 KB | tudo o que veio antes | segredos, lugar, regras, morte, amor, iniciativas, diretor |
| segredos (os segredos: quem sabe pode contar, e a notícia que chega ao alvo agenda a revelação) | 2,66 ms | 1,4% | 0,0 KB | tudo o que veio antes | lugar, regras, morte, amor, iniciativas, diretor |
| lugar (o lugar no país e os marcos do grupo: a faixa nova, a volta e a queda, com o porquê) | 5,07 ms | 2,6% | 1,5 KB | exterior, guerra, pais, moeda, setores, pesquisa, mercado, economia, empresa, frentes, bens, tesouro, dividas, promissorias, personagens, projetos, segredos | morte, iniciativas, diretor |
| regras (fecha as regras do ano numa entrada invisível do livro) | 3,96 ms | 2,0% | 17,6 KB | pais, moeda, setores, empresa, frentes, bens, tesouro, dividas, privacao, corpo, personagens, projetos | morte, iniciativas, diretor |
| morte (a morte: a do corpo e a da violência) | 0,98 ms | 0,5% | 0,4 KB | guerra, pais, pesquisa, economia, empresa, frentes, bens, tesouro, dividas, promissorias, privacao, corpo, personagens, trabalho, carreira, poder, coroa, projetos, lugar | iniciativas, diretor |
| amor (o amor que aparece e o namoro que esfria) | 0,12 ms | 0,1% | 0,0 KB | empresa, frentes, promissorias, corpo, personagens | iniciativas, diretor |
| iniciativas (o que os personagens resolvem fazer (o conteúdo)) | 29,40 ms | 15,0% | 2,2 KB | tudo o que veio antes | diretor |
| diretor (o storylet do ano, o agendado ou a linha curta (o conteúdo)) | 22,18 ms | 11,3% | 1,3 KB | tudo o que veio antes | — |
| fora das etapas (nascer, escolher, agir, operar e os robôs) | 72,78 ms | 37,0% | — | — | — |

O save de uma vida (amostra de 1040): mediana 572 KB, p90 722 KB, máximo 1241 KB; o livro é 97,2% dele. A vida de quem herda começa um livro novo, então o save de uma dinastia é o da geração que está viva.

| Portão | Situação | Valor |
|---|---|---|
| O save de uma vida cabe no orçamento: o maior da amostra ≤ 1 MB | ❌ | 1241 KB (mediana 572 KB, 1040 vidas) |
| A CPU por vida não passa de +10% da fatia 1.2 sem decisão registrada | ❌ | 196,52 ms (base 43,74 ms, teto 48,11 ms) |

## Os filhos (fatia 1.4a)

Um filho novo não toma o lugar de outro: cada um tem id próprio (`filho`, `filho2`…), vive o ano, e o conteúdo escrito para "filho" vale para qualquer um. Sem testamento, a herança se divide entre os filhos vivos.

| Filhos por vida | Nenhum | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Vidas | 57,7% | 25,0% | 12,9% | 4,3% | 0,2% |

Entre as vidas com filhos (42,3%), a média é de 1,52 filhos.

| Portão | Situação | Valor |
|---|---|---|
| Família de mais de um filho acontece, sem virar regra: entre 5% e 40% das vidas | ✅ | 17,4% |
| Herança dividida entre irmãos acontece: de quem tem filho para continuar, entre 5% e 50% tem irmãos | ✅ | 19,6% |

## Portões do incremento 1

| Portão | Situação | Valor |
|---|---|---|
| Saturação V5 ≤ 80% | ✅ | 50,3% (base 94,5%) |
| Assinaturas ≥ 1,5× a linha de base | ✅ | 892 (base 563, alvo 845) |
| Desvio da felicidade ≥ 1,3× a linha de base | ✅ | 9,56 (base 5,73, alvo 7,45) |
| Toques por vida ≤ 480 (subiu no incremento 4: três ações escolhidas por ano) | ❌ | 511,0 (base 110,8, teto 480) |

## Portões do incremento 2

| Portão | Situação | Valor |
|---|---|---|
| O mundo nos pontos de virada ≥ 2× (o mundo reage) | ✅ | 12,6% (base 2,9%, alvo 5,8%) |
| Do quintil mais pobre ao mais rico ≥ 1,5× | ✅ | 13,8% (base 3,0%, alvo 4,5%) |
| Do quintil mais rico ao mais pobre ≥ a linha de base (era 1,5× até o incremento 2) | ❌ | 2,9% (base 3,0%) |
| Mobilidade nem determinista nem aleatória (Spearman entre 0,3 e 0,7) | ✅ | 0,34 |
| Saturação V20 ≤ 95% | ✅ | 86,0% (base 95,9%) |
| Assinaturas sem regressão | ❌ | 892 (base 893) |
| CPU por vida ≤ 30 ms | ❌ | 196,52 ms (base 14,5 ms) |

## Portões do incremento 3

| Portão | Situação | Valor |
|---|---|---|
| Herdeiro possível em ≥ 40% das vidas (a dinastia é comum, não rara) | ✅ | 85,0% |
| Dinastias que chegam à 3ª geração ≥ 25% | ✅ | 66,7% (168 dinastias, média de 3,5 gerações) |
| A herança importa sem decidir tudo (Spearman entre gerações entre 0,3 e 0,8) | ❌ | 0,89 (416 heranças) |
| O perfil importa: em 30 anos, o arrojado rende mais na mediana e perde mais no pior caso (laboratório de R$ 100 mil) | ✅ | mediana R$ 273 mil / R$ 374 mil / R$ 660 mil; p10 R$ 226 mil / R$ 184 mil / R$ 127 mil |
| Sem teto de milhões: ≥ 0,5% de quem nasce sem fortuna passa de R$ 100 milhões | ✅ | 2,73% (p99 R$ 229 milhões, maior R$ 3,4 bilhões) |
| Bilionário feito existe e é raro: entre 0,02% e 1% de quem nasce sem fortuna | ✅ | 0,08% |
| Empresa tem risco de verdade: quebram entre 15% e 55% de quem abre | ✅ | 35,1% de 64,0% das vidas que abriram empresa |
| Anos adultos sem acontecimento ≤ 20% (era 30%) | ✅ | 13,4% |
| Saturação V20 sem regressão (≤ 95%) | ✅ | 86,0% |
| Assinaturas sem regressão (≥ 918) | ❌ | 892 |
| Toques por vida ≤ 480 (três ações escolhidas por ano, cada uma em dois toques) | ❌ | 511,0 |
| CPU por vida ≤ 30 ms | ❌ | 196,52 ms |

## Portões do incremento 5 (brincar de deus)

504 vidas que nascem bilionárias ou trilionárias (63 por classe e estratégia), além das sorteadas e das dinastias.

| Portão | Situação | Valor |
|---|---|---|
| Toda jogada acontece em alguma vida | ✅ | 26 de 26 |
| Quem nasce com fortuna brinca de deus: ≥ 60% das vidas fazem uma jogada | ✅ | 94,7% (10,7 jogadas por vida, 378 vidas) |
| O mundo responde: ≥ 50% das jogadas causam um acontecimento depois | ✅ | 75,7% de 4052 jogadas |

- **Jogadas mais feitas pelos robôs:** Inventar um desafio (346), A festa do século (339), Patrocinar o Carnaval (331), Guardar o que se perde (313), Testar uma ideia no bairro (308), Testar um jeito de morar (307), Um conselho que diz não (259), Uma estátua sua (205), Pix para a cidade inteira (187), Um mural de problemas (159), Uma equipe para desmontar (154), Bancar quem quer sair (142), Tornar-se dispensável (138), Bancar um presidente (111), Uma fundação com seu nome (107), Trazer a Copa do Mundo (104), Tomar o poder (103), Pagar a cura de uma doença (85), Um programa espacial (77), Ficar no poder (63), Restaurar a monarquia (51), Fundar uma cidade (51), Comprar a estatal (51), Salvar o país da crise (23), Fundar um país (20), Uma colônia em Marte (18).
- **Mortes numa jogada (a caminho da Lua ou de Marte):** 2 de 504 vidas.

## Portões do incremento 6 (quem manda na empresa e o porquê)

| Portão | Situação | Valor |
|---|---|---|
| Quem manda é decisão: ≥ 30% de quem morre com empresa de R$ 1 milhão mudou a dependência numa escolha | ✅ | 34,0% de 1960 vidas |
| As duas histórias existem: entre quem morre com empresa de R$ 15 milhões, ≥ 10% delegou (dependência ≤ 30) e ≥ 10% centralizou (≥ 60) | ✅ | 28,4% delegaram, 63,2% centralizaram (585 vidas) |
| O porquê à vista: ≥ 20% dos acontecimentos mostram a causa de um ano anterior | ✅ | 42,0% (57,1 por vida) |

- **Jogadas na empresa mais feitas pelos robôs:** Um conselho que diz não (828), Bancar quem quer sair (402), Um mural de problemas (377), Uma equipe para desmontar (355), Tornar-se dispensável (309).
- **Na morte de quem manda:** a empresa perde em média 25,8% do valor; dependência p10 / mediana / p90: 15 / 80 / 80.

## Portões do incremento 7 (as crises acabam, a vida começa sua)

| Portão | Situação | Valor |
|---|---|---|
| Toda crise acaba: 99% duram até 8 anos | ✅ | mediana 2, p99 8, maior 16 anos (14726 crises) |
| Cada vida começa diferente: ≥ 800 começos distintos por 1.000 vidas (histórias até os 6 anos, com a escolha) | ✅ | 984 |
| Decidir desde cedo: ≥ 80% das vidas têm 2 decisões ou mais antes dos 5 anos | ✅ | 100,0% |
| A infância volta: ≥ 30% das vidas têm algo dos 5 aos 12 causado pelos anos até os 4 | ✅ | 51,9% |

## Portões do incremento 8 (o país vivo)

| Portão | Situação | Valor |
|---|---|---|
| As fases têm o tamanho de um Brasil que envelhece: normal 45–72%, aquecida 15–30%, recessão 7–22%, crise 1–8% dos anos | ✅ | 51,5% / 24,9% / 18,4% / 5,2% |
| O país não pisca: até 18 viradas de fase a cada 70 anos | ✅ | 17,8 |
| Os governos se alternam: cada bloco governa de 12% a 40% dos anos, com 2 trocas ou mais por vida | ✅ | a frente popular 16,5%, o bloco liberal 13,2%, a aliança da ordem 14,2%, o centrão 14,6%, a corrente verde 12,8%, o bloco do trabalho 14,7%, a coalizão dos costumes 14,0%; 8,4 trocas por vida |
| A política muda o país: as 4 direções certas | ✅ | ✓ pobreza menor com a frente popular que com o bloco liberal (17,4% × 31,4%); ✓ violência menor com a aliança da ordem que com o bloco liberal (19,3 × 24,3); ✓ crescimento maior com o bloco liberal que com a frente popular (1,45% × 0,86%); ✓ dívida menor com a aliança da ordem que com o centrão (67% × 81% do PIB) |
| O país pesa no trabalho: com desemprego de 10,5% ou mais, a demissão é ≥ 2× mais provável do que com 6,5% ou menos | ✅ | 3,09% contra 0,72% por ano (41667 e 54875 anos de trabalho) |
| O voto aparece e conta: ≥ 1,5 voto por vida, e ≥ 25% dos votos ajudam a eleger quem ganha | ❌ | 1,47 votos por vida, 22,1% elegeram |
| Quem governa decide: no poder, a dívida sobe mais com a populista (arriscada) do que com a responsável (cautelosa), e ≥ 80% de quem governa reforma | ✅ | 2,11 × 0,84 pontos do PIB por ano (148 e 154 governos); 96,2% reformaram |
| A violência do país mata, e pouco: entre 0,5% e 6% das vidas | ✅ | 4,5% |

| Governo | Anos | Crescimento | Desemprego | Inflação | Dívida | Pobreza | Violência | Saúde | Educação | Aprovação |
|---|---|---|---|---|---|---|---|---|---|---|
| a frente popular | 126.160 | 0,9% | 8,2% | 5,1% | 79% | 17,4% | 17,2 | 58 | 57 | 53% |
| o bloco do trabalho | 112.867 | 1,2% | 8,5% | 5,1% | 79% | 21,9% | 20,8 | 47 | 50 | 54% |
| o centrão | 111.680 | 1,3% | 8,4% | 4,9% | 81% | 24,8% | 21,4 | 50 | 50 | 56% |
| a aliança da ordem | 108.575 | 0,7% | 8,5% | 5,5% | 67% | 29,3% | 19,3 | 50 | 43 | 52% |
| a coalizão dos costumes | 107.202 | 1,0% | 8,5% | 4,9% | 73% | 24,9% | 18,5 | 46 | 43 | 54% |
| o bloco liberal | 101.067 | 1,4% | 8,6% | 3,2% | 71% | 31,4% | 24,3 | 39 | 49 | 48% |
| a corrente verde | 97.751 | 1,0% | 8,1% | 4,9% | 65% | 24,6% | 21,1 | 53 | 55 | 47% |
| quem joga | 12.737 | 0,7% | 8,6% | 7,0% | 70% | 25,6% | 18,4 | 52 | 50 | 50% |
| o regime | 6.042 | 1,0% | 9,2% | 10,2% | 20% | 34,7% | 21,1 | 31 | 34 | 41% |

## Portões do incremento 9 (o grupo de empresas)

| Portão | Situação | Valor |
|---|---|---|
| O grupo existe: ≥ 10% de quem tem empresa chega a ter duas ou mais de uma vez | ✅ | 27,4% de 7414 vidas com empresa |
| Fundir e abrir o capital acontecem: ≥ 2% de quem tem empresa funde e ≥ 2% vai para a bolsa | ✅ | 4,4% fundiram, 3,1% abriram o capital |
| Centenas de subsidiárias são possíveis: um grupo de R$ 10 bilhões que compra uma concorrente por ano passa de 100 em até 10 anos | ❌ | nunca (26); nas vidas jogadas, o maior grupo teve 1453 (p99 73) |
| A mesa pesa: com várias empresas dependendo de quem tem talento, cada uma perde ≥ 0,5 ponto de tração | ✅ | 1,15 ponto em média (50627 empresas-ano) |
| Na bolsa, o valor anda com o mercado: a correlação do crescimento com o humor da bolsa é ≥ 0,2 maior que a das fechadas | ✅ | 0,27 na bolsa (3993 empresas-ano) × -0,00 fechadas (189702) |

## Portões do incremento 10 (o mundo lá fora)

| Portão | Situação | Valor |
|---|---|---|
| A crise lá fora chega aqui: ≥ 10% das viradas para recessão ou crise apontam a crise de um país de fora como causa | ✅ | 36,1% de 63293 viradas |
| O dólar anda e volta: p90 ≥ 1,3× o p10, com a mediana entre R$ 4 e R$ 6 | ✅ | p10 R$ 4,07 · mediana R$ 5,01 · p90 R$ 6,21 |
| O dólar pesa na inflação: nos anos em que ele sobe 10% ou mais, a inflação é ≥ 1 ponto maior do que nos anos em que cai 10% ou mais | ✅ | 6,3% × 3,9% |
| O dólar divide os setores: na alta do dólar, a empresa do agro cresce mais e a do comércio menos | ✅ | 0,44 no agro (5554 empresas-ano) × -0,45 no comércio (23392), por ponto de alta |
| Sanções e acordos acontecem e acabam: sanção em 5% a 40% das vidas, acordo em ≥ 30%, e ≥ 90% das sanções acabam em até 15 anos | ❌ | sanção em 40,8%, acordo em 60,4%; 94,5% das sanções acabam em até 15 anos (mediana 4, p90 10) |
| Toda sanção tem um porquê: ≥ 80% apontam a decisão que esfriou a relação (a posse de um governo, a tarifa, o ato de quem governa, uma escolha) | ✅ | 84,9% de 6842 sanções |
| Alinhar-se tem preço e abrir tem prêmio: as 2 direções certas | ✅ | ✓ a OCX sanciona mais com a aliança da ordem (amiga da rival dela) que com a frente popular (amiga dela) (2,24% × 0,12% por ano); ✓ mais acordos com a fronteira aberta (bloco liberal) que fechada (aliança da ordem) (1,56% × 0,18% por ano) |
| Quem governa decide lá fora: ≥ 50% de quem governa faz um ato, e romper traz sanção em até 5 anos em ≥ 30% dos casos, a visita de Estado em ≤ 5% | ✅ | 73,1% de 372 governos; sanção depois de romper 31,2%, depois da visita 1,6% (laboratório de 250 governos) |

| Governo | Anos | Sanções que começaram (por ano) | Acordos que começaram (por ano) |
|---|---|---|---|
| a frente popular | 126.160 | 0,17% | 2,92% |
| o bloco do trabalho | 112.867 | 0,27% | 0,81% |
| o centrão | 111.680 | 0,16% | 0,29% |
| a aliança da ordem | 108.575 | 2,27% | 0,18% |
| a coalizão dos costumes | 107.202 | 1,90% | 0,30% |
| o bloco liberal | 101.067 | 0,59% | 1,56% |
| a corrente verde | 97.751 | 0,19% | 2,54% |
| quem joga | 12.737 | 2,90% | 3,26% |
| o regime | 6.042 | 8,08% | 0,00% |

## Portões do bloco A (o país em números)

| Portão | Situação | Valor |
|---|---|---|
| Os números do país são plausíveis no fim da vida: IDH mediano entre 0,75 e 0,95, Gini mediano entre 0,42 e 0,6 e população mediana entre 150 e 230 milhões | ✅ | IDH 0,809, Gini 0,520, população 191 milhões |
| O país termina diferente de vida para vida: p90 − p10 ≥ 0,03 no IDH e no Gini | ✅ | IDH 0,774–0,853, Gini 0,472–0,564 |
| Os números viram história: cada uma das 5 histórias do país em números aparece em ≥ 2% das vidas | ✅ | pib_recorde 2,3% · desigualdade_no_jornal 3,8% · idh_muito_alto 4,3% · idh_em_queda 4,3% · pais_envelhece 7,7% |

| No fim da vida | p10 | mediana | p90 |
|---|---|---|---|
| IDH | 0,774 | 0,809 | 0,853 |
| Desigualdade (Gini) | 0,472 | 0,520 | 0,564 |
| População (milhões) | 180 | 191 | 202 |
| PIB per capita | R$ 87 mil | R$ 128 mil | R$ 184 mil |

## Life simulator

| Métrica | Valor |
|---|---|
| Saturação V5 / V20 (instâncias já vistas em vidas anteriores) | 50,3% / 86,0% |
| Saturação V5 contando as narrativas de regra (adoeceu, perdeu o emprego…) | 60,6% |
| Efeito da memória (aleatória, V5 sem → com memória) | 55,4% → 45,6% |
| Assinaturas de vida distintas por 1.000 vidas (sem a origem) | 892 (561) |
| Mobilidade: mesmo quintil da origem ao fim | 28,1% |
| Mobilidade: correlação de postos origem × fim (Spearman) | 0,34 |
| Do quintil mais pobre ao mais rico / do mais rico ao mais pobre | 13,8% / 2,9% |
| Patrimônio p90/p10 | 307,1× (p10 R$ 205 mil, p90 R$ 63 milhões) |
| Desvio-padrão da felicidade média da vida | 9,56 |
| Vidas com patrimônio negativo ao morrer | 0,8% |
| Mudanças de estado causadas pelo jogador | 43,6% |
| Toques por vida | 511,0 |
| Tempo de CPU por vida | 196,52 ms |
| Ações (fichas usadas) por vida | 155,6 |
| Mortes na família por vida | 5,0 |
| Pontos de virada que vêm do mundo (não do jogador) | 12,6% |

### Dinheiro e dinastia

| Métrica | Valor |
|---|---|
| Operações na carteira por vida (aplicar, resgatar, trocar o perfil) | 44,4 |
| Vidas que terminam com alguém para continuar a história | 85,0% (filho ou filha 38,9%, sobrinho ou sobrinha 44,3%, o par 0,6%, o amigo 1,1%) |
| Dinastias: gerações em média / chegam à 3ª / chegam à 5ª | 3,5 / 66,7% / 39,9% |
| Idade de quem herda ao começar (mediana) / herança mediana | 39 anos / R$ 3,1 milhões |
| Mobilidade entre gerações (Spearman, patrimônio de quem morreu × do herdeiro) | 0,89 |

### Empresa e riqueza

| Métrica | Valor |
|---|---|
| Vidas que abriram empresa (pela folha ou por um storylet) | 64,0% |
| Entre quem abriu: quebrou / vendeu | 35,1% / 26,7% |
| Quem nasce sem fortuna (classes 0 a 3, 7069 vidas): mediana / p90 / p99 / maior | R$ 1,8 milhão / R$ 39 milhões / R$ 229 milhões / R$ 3,4 bilhões |
| Quem nasce sem fortuna e passa de R$ 10 milhões / R$ 100 milhões / R$ 1 bilhão | 29,86% / 2,73% / 0,08% |

### Anos com vida

| Métrica | Valor |
|---|---|
| Anos adultos (18+) sem nenhum acontecimento, só a linha curta | 13,4% |
| Storylets apresentados por vida / ações (fichas usadas) por vida | 63,3 / 155,6 |

Laboratório de perfis: R$ 100 mil por 30 anos, rebalanceados todo ano, nos mesmos 750 sorteios do país para os três perfis:

| Perfil | p10 | Mediana | p90 |
|---|---|---|---|
| conservador | R$ 226 mil | R$ 273 mil | R$ 332 mil |
| moderado | R$ 184 mil | R$ 374 mil | R$ 691 mil |
| arrojado | R$ 127 mil | R$ 660 mil | R$ 2,8 milhões |

Patrimônio ao morrer por perfil de investidor (estratégia aleatória, perfil sorteado aos 18):

| Perfil | Vidas | p10 | Mediana | p90 |
|---|---|---|---|---|
| conservador | 831 | R$ 199 mil | R$ 2,4 milhões | R$ 32 milhões |
| moderado | 863 | R$ 165 mil | R$ 1,8 milhão | R$ 27 milhões |
| arrojado | 806 | R$ 175 mil | R$ 2,1 milhões | R$ 40 milhões |

Origem escolhida (6 vidas por estratégia e classe, fora das métricas acima):

| Origem | Vidas | Idade média | Patrimônio mediano ao morrer | Felicidade média |
|---|---|---|---|---|
| extrema pobreza | 24 | 67,8 | R$ 1,2 milhão | 73,3 |
| pobre | 104 | 69,3 | R$ 2 milhão | 73,2 |
| remediada | 24 | 70,4 | R$ 2,9 milhões | 75,4 |
| media | 64 | 71,2 | R$ 3,7 milhões | 73,3 |
| rica | 64 | 70,0 | R$ 4,9 milhões | 75,3 |
| muito rica | 144 | 71,0 | R$ 22 milhões | 75,3 |
| bilionaria | 356 | 72,5 | R$ 2,5 bilhões | 75,6 |
| trilionaria | 276 | 71,0 | R$ 623 bilhões | 76,1 |

### O mundo reage

| Métrica | Valor |
|---|---|
| Anos em cada fase do ciclo (normal / economia aquecida / recessão / crise) | 52% / 25% / 18% / 5% |
| Notícias do país por vida | 47,9 |
| Demissões por vida / vindas de uma recessão ou crise | 0,55 / 47,1% |
| Carreiras distintas (setor × jeito de trabalhar) por 1.000 vidas | 25 |
| Setor do último trabalho | serviço público 60% · saúde 13% · serviços 13% · cultura e internet 3% · sem setor 3% · comércio 2% · transporte e entregas 2% · construção 1% · agro 1% · indústria 1% · tecnologia 1% · finanças 0% · educação 0% |

| Vida | 2ª | 3ª | 4ª | 5ª | 10ª | 15ª | 20ª |
|---|---|---|---|---|---|---|---|
| Já visto antes | 22% | 34% | 43% | 50% | 72% | 81% | 86% |

Matriz de mobilidade (linhas: quintil da riqueza da família ao nascer; colunas: quintil do patrimônio ao morrer):

| Origem ↓ / Fim → | Q1 | Q2 | Q3 | Q4 | Q5 |
|---|---|---|---|---|---|
| Q1 | 31% | 21% | 17% | 17% | 14% |
| Q2 | 29% | 23% | 17% | 17% | 14% |
| Q3 | 24% | 24% | 20% | 19% | 14% |
| Q4 | 13% | 24% | 25% | 23% | 15% |
| Q5 | 3% | 8% | 22% | 24% | 43% |

Por classe de origem:

| Classe de origem | Vidas | Idade média | Patrimônio mediano | Felicidade média |
|---|---|---|---|---|
| extrema pobreza | 8% | 70,6 | R$ 1,4 milhão | 72,9 |
| família pobre | 24% | 70,2 | R$ 1,5 milhão | 73,4 |
| família remediada | 20% | 71,4 | R$ 1,8 milhão | 73,6 |
| classe média | 18% | 70,7 | R$ 2,6 milhões | 73,5 |
| família rica | 13% | 70,6 | R$ 4,7 milhões | 73,9 |
| família muito rica | 13% | 71,2 | R$ 20 milhões | 74,5 |
| família bilionária | 3% | 74,8 | R$ 4 bilhões | 76,6 |

## Repetição

- **Dentro de uma vida:** 8,8% das aparições repetem uma instância já vista na mesma vida; pior vida: 27,0%.
- **Texto repetido entre vidas:** 25,7% dos textos de uma vida (eventos, personagens e linhas, já renderizados) são idênticos a algum texto de uma vida anterior.
- **Mais repetidos na mesma vida** (repetições a cada 100 aparições): `namoro` 3,2 · `aposentadoria` 1,6 · `irmao_nasce` 0,5 · `o_sonho_que_ficou` 0,4 · `avo_mesada_escondida#avo` 0,4 · `namoro_esfriou#amor` 0,3

## Dilemas

Medidos em três bolsos de adulto: pobre (R$ 1 mil na conta e R$ 18 mil de renda por ano), típico (R$ 10 mil na conta e R$ 30 mil de renda por ano), rico (R$ 50 milhões na conta e R$ 600 mil de renda por ano). Os storylets que pedem empresa se medem com uma de R$ 1 milhão, inteira de quem joga.

- **Falsos dilemas** (uma opção é melhor ou igual em tudo, com as mesmas consequências futuras): nenhum, nos três bolsos
- **Arriscar nunca compensa** (há opção arriscada, mas a mais segura também tem o maior valor esperado, num estado típico da idade; contam só os storylets com 2 ou mais opções sem condição e alguma com risco, os que a conta olha): pobre 189 de 395 (48%) · típico 188 de 395 (48%) · rico 202 de 395 (51%). Algumas são armadilhas de propósito.
  - No típico: `esporte_depois_da_aula`, `fome_no_fim_do_mes`, `brigas_de_madrugada`, `peito_chiando`, `surto_no_bairro`, `crescer_devagar`, `crianca_ansiosa`, `vape_festa`, `apagao_no_morro`, `briga_na_cozinha`, `bet`, `vicio_aposta`, `casamento`, `filho`, `burnout`, `pressao_alta`, `queda`, `luto`, `amor_proposta_fora`, `amor_sempre_trabalhando`, `ex_liga_de_madrugada`, `ex_nas_redes`, `ex_cobra`, `mais_um_filho`, `irmao_mais_velho_defende`, `cobranca_da_magoa`, `chefe_hora_extra`, `chefe_magoado_cobra`, `colega_rouba_ideia`, `romance_no_trabalho`, `colega_de_licenca`, `o_caso_vem_a_tona`, `devedor_some`, `cobranca_do_filho`, `planilha_das_dividas`, `casamento_dos_outros`, `o_primeiro_palco`, `o_video_que_viralizou`, `o_debate_na_tv`, `o_quarto_vazio`, `o_natal_barulhento`, `mais_um_para_a_mesa`, `o_radio_da_cozinha`, `a_convocacao`, `filho_convocado`, `racionamento`, `fabrica_de_municao`, `o_veterano`, `quartel_sem_verba`, `quem_aprendeu_ensina`, `a_volta_do_carrinho`, `o_guiche_fechado`, `a_bateria_disputada`, `a_caixa_de_formas`, `a_foto_da_fila`, `a_vaga_que_ja_foi`, `a_encomenda_grande`, `olimpiada_do_instituto`, `contaram_do_caso`, `a_divida_escondida`, `a_divida_vem_a_tona`, `a_festa_escondida`, `a_foto_da_festa`, `contaram_do_esquema`, `a_auditoria`, `o_neto_no_fim_de_semana`, `sorte_grande_estrela`, `sorte_grande_presidencia`, `a_janela_da_sala`, `a_pasta_dos_filhos`, `o_sapato_que_molha`, `a_carteira_do_fundo`, `a_prova_da_noite`, `a_fila_dos_brinquedos`, `o_convite_da_roda`, `cheiro_da_fabrica`, `domingo_de_folga`, `contrato_por_hora`, `geladeira_vazia`, `bolsa_de_estudos`, `dizimo`, `aperto_do_mes`, `recaida_cigarro`, `investimento_furado`, `quarto_dividido`, `briga_por_heranca`, `seca_no_sertao`, `ceu_de_fumaca`, `consorcio`, `crise_de_ansiedade`, `bater_o_pe_com_o_chefe`, `curso_nota_media`, `curso_nota_baixa`, `emprego_saude`, `emprego_tecnologia`, `emprego_engenharia`, `negocio_no_aperto`, `proposta_na_expansao`, `bico_na_expansao`, `fila_do_emprego`, `plantao_lotado`, `black_friday`, `alavancagem`, `negocio_da_familia_quebra`, `hospital_sem_insumo`, `giz_do_proprio_bolso`, `turno_extra_na_fabrica`, `shows_cancelados`, `clinica_particular_contrata`, `ferias_coletivas`, `padrao_aperta`, `piramide_no_grupo`, `fiador`, `fazenda_a_venda`, `cidadania_do_bisavo`, `royalties_secaram`, `mensalidade_da_escola`, `construtora_quebrou`, `arrojado_na_queda`, `pai_rico_filho_nobre_neto_pobre`, `holding_da_familia`, `rumo_a_lua`, `prefeito_da_cidade_nova`, `onu_nao_reconhece`, `greve_na_ilha`, `taxar_grandes_fortunas`, `documentario`, `convite_para_ministro`, `empresa_quebrou`, `investidor_anjo`, `processo_trabalhista`, `fiscalizacao`, `depois_da_venda`, `choque_de_culturas`, `o_conselho_vetou`, `acampamento_na_porta`, `ferias_do_dono`, `o_primeiro_bilhao`, `pelada_de_quinta`, `joelho_da_pelada`, `obra_do_predio`, `colesterol_alto`, `chefe_novo`, `compra_por_impulso`, `reforma_da_casa`, `festa_de_sao_joao`, `gravidez_surpresa`, `celular_dos_pais`, `copa_do_mundo`, `bateu_o_carro`, `aposentadoria_ativa`, `cirurgia_de_catarata`, `doar_em_vida`, `o_recall`, `a_licitacao`, `eleicao_de_fachada`, `teste_por_indicacao`, `acusado_de_nepotismo`, `plantao_que_nao_acaba`, `paciente_famoso`, `cliente_preso`, `caso_do_poderoso`, `ocorrencia_perigosa`, `deploy_de_sexta`, `pane_no_voo`, `critico_no_salao`, `noite_de_corridas`, `dono_do_clube`, `a_opa_da_rival`, `a_opa_do_fundo`, `idh_em_queda`, `governo_que_voce_elegeu_frente_popular`, `governo_que_voce_elegeu_centrao`, `desemprego_em_alta`, `vaga_sobrando`, `assalto_no_onibus`, `grade_na_janela`, `fila_do_posto`, `protesto_na_avenida`, `blitz_toda_noite`, `enchente_na_cidade`, `operacao_policial`, `presidir_cpi`, `queda_do_cargo`, `escandalo_do_lobby`, `o_processo_da_marca`, `tomar_o_poder`, `restaurar_a_monarquia`.
  - No pobre, a mais que no típico: `entregador_chuva`, `frete_sumiu`, `imovel_na_baixa`, `pib_recorde`; a menos: `fila_do_emprego`, `chefe_novo`, `cliente_preso`.
  - No rico, a mais que no típico: `carreira_futebol`, `mei_negocio`, `confeitaria_da_vo`, `viralizou`, `sociedade_amigo`, `crise_40`, `vereador`, `herdeiro_gastao`, `zona_franca`, `vaga_no_agro`, `emprego_negocios`, `franquia`, `montadora_vai_fechar`, `gerente_do_banco`, `seguranca_particular`, `lista_dos_mais_ricos`, `fundacao_com_seu_nome`, `time_a_venda`, `largar_tudo`, `lesao_grave`, `pib_recorde`, `pais_envelhece`; a menos: `negocio_no_aperto`, `alavancagem`, `giz_do_proprio_bolso`, `fazenda_a_venda`, `royalties_secaram`, `depois_da_venda`, `desemprego_em_alta`, `queda_do_cargo`.

## Storylets

- **Mortos (nunca aparecem):** nenhum
- **Raros (em menos de 0,5% das vidas):** `a_baba_foi_embora`, `intercambio`, `burnout`, `pais_envelhecem`, `rebaixamento`, `fim_carreira`, `volta_terra`, `parcela_da_tv`, `reconciliacao`, `padrinho_casamento`, `pais_aposentados`, `briga_de_casal`, `filho_adolescente_porta`, `filho_pede_ajuda`, `filho_distante`, `caramelo_envelhece`, `amor_sempre_trabalhando`, `amor_quadro_de_tarefas`, `filho_briga_na_escola`, `filho_hamburgueria`, `filho_foi_embora`, `filho_missao`, `filho_planilha_da_velhice`, `ex_internado`, `segunda_chance`, `ex_cobra`, `irmao_separou`, `fazer_as_pazes`, `chefe_elogia`, `chefe_magoado_cobra`, `homenagem_no_trabalho`, `o_caso_vem_a_tona`, `amor_desconfia`, `cobrar_divida`, `devedor_some`, `festa_de_80`, `jantar_esfriou`, `as_criancas_perguntam`, `amor_vai_embora`, `planilha_das_dividas`, `a_capa_da_revista`, `o_preco_do_imperio`, `calote_no_noticiario`, `quem_cuida_de_quem_cuida`, `a_ultima_vaga`, `rua_contra_a_taxa_da_coroa`, `a_conta_da_coroa`, `filho_convocado`, `racionamento`, `fabrica_de_municao`, `guerra_na_escola`, `o_veterano`, `desfile_de_sete_de_setembro`, `quartel_sem_verba`, `onde_os_minutos_se_perdiam`, `a_volta_do_carrinho`, `a_moradora_e_o_robo`, `o_diploma_de_um_lado_so`, `a_placa_ou_a_bolsa`, `a_primeira_frase`, `edital_da_ciencia`, `o_laboratorio_apaga_a_luz`, `contaram_do_caso`, `chantagem_do_caso`, `confessar_o_caso`, `desabafar_o_caso`, `a_divida_vem_a_tona`, `contaram_da_divida`, `confessar_a_divida`, `contaram_da_festa`, `o_dia_do_sonho_imperio`, `o_dia_do_sonho_presidencia`, `a_promessa_cobrada`, `o_seu_sonho_nas_maos`, `o_neto_no_fim_de_semana`, `o_neto_pergunta_do_sonho`, `a_janela_da_sala`, `renegociar_cartao`, `treinar_no_clube`, `carro_de_presente`, `estagio_do_pai`, `apartamento_de_presente`, `negocio_em_crise`, `cofrinho_cheio`, `vestibular_preparado`, `aperto_do_mes`, `aluguel_caro`, `recaida_cigarro`, `reencontro_amigo_brigado`, `lembranca_primeiro_amor`, `bolsa_na_faculdade`, `zona_franca`, `concurso_em_brasilia`, `vaga_no_agro`, `tentar_a_vida_na_europa`, `transito_de_sp`, `despejo`, `mestrado_fora`, `proposta_pelo_negocio`, `emprego_negocios`, `emprego_engenharia`, `emprego_artes`, `ex_aluno`, `proposta_remota`, `black_friday`, `robos_na_fabrica`, `obra_parada`, `safra_recorde`, `bonus_do_banco`, `negocio_da_familia_quebra`, `vaga_na_empresa_dele`, `giz_do_proprio_bolso`, `filial_fechando`, `vendas_recorde`, `turno_extra_na_fabrica`, `segundo_carro`, `layoff_por_email`, `clientes_em_panico`, `pedreiro_vale_ouro`, `quebra_de_safra`, `cursinho_paga_bem`, `ferias_coletivas`, `acoes_da_startup`, `filho_quer_capital`, `royalties_secaram`, `montadora_vai_fechar`, `construtora_quebrou`, `lista_dos_mais_ricos`, `holding_da_familia`, `trazer_a_copa`, `cura_de_doenca`, `programa_espacial`, `fundar_uma_cidade`, `comprar_a_estatal`, `salvar_o_pais`, `noite_da_apuracao`, `os_dois_lados`, `a_copa_chegou`, `resultado_da_pesquisa`, `lancamento`, `fundacao_premio`, `ex_aluna_da_fundacao`, `hospital_da_fundacao`, `floresta_invadida`, `cozinha_da_fundacao`, `favor_do_presidente`, `cpi_da_campanha`, `elefante_branco`, `patente_da_cura`, `nova_tentativa_da_pesquisa`, `asteroide_com_seu_nome`, `apagao`, `dono_do_brasil`, `desfile_das_campeas`, `receita_no_seu_pe`, `segundo_foguete`, `taxar_grandes_fortunas`, `sequestro_frustrado`, `documentario`, `rival_bilionario`, `convite_para_ministro`, `herdeiros_de_olho`, `rua_com_seu_nome`, `os_onibus_de_novo`, `a_escola_de_novo`, `a_medida_das_visitas`, `as_visitas_de_novo`, `as_casas_de_novo`, `a_medida_da_agua`, `a_agua_de_novo`, `as_arvores_de_novo`, `a_lingua_de_novo`, `a_sirene_de_novo`, `abrir_capital`, `acionistas_furiosos`, `capa_de_revista`, `choque_de_culturas`, `subsidiaria_esquecida`, `oferta_pela_subsidiaria`, `conglomerado_com_desconto`, `grupo_na_capa`, `fusao_de_iguais`, `presidente_pediu_as_contas`, `startup_dos_ex_funcionarios`, `carta_branca`, `quem_manda_se_voce_faltar`, `a_empresa_anda_sozinha`, `o_sindicato_dos_dez_mil`, `a_avenida_com_o_seu_nome`, `o_logo_no_aeroporto`, `o_ministro_liga`, `a_seguranca_da_lista`, `o_primeiro_bilhao`, `o_mais_rico_quer_a_sua_empresa`, `cobrir_a_tatuagem`, `convite_para_o_palco_grande`, `cobranca_no_telefone`, `aluguel_com_nome_sujo`, `celular_dos_pais`, `segredo_de_familia`, `amigo_ficou_rico`, `filho_quer_curso_caro`, `filho_apresenta_namoro`, `filho_quer_trabalhar_na_empresa`, `sucessao_na_empresa`, `netos_nas_ferias`, `doar_em_vida`, `conselho_quer_ceo`, `caixa_sobrando`, `greve_do_piso`, `imposto_do_ano`, `receita_recorde`, `etiqueta_real`, `internato_real`, `paparazzi_real`, `casamento_real`, `assinatura_real`, `mordomias_reais`, `jubileu`, `infancia_no_palacio`, `conta_na_suica`, `protesto_na_praca`, `general_ambicioso`, `eleicao_de_fachada`, `teste_por_indicacao`, `bola_autografada`, `peneira_do_sobrenome`, `cargo_no_gabinete`, `operacao_no_gabinete`, `assumir_a_fazenda`, `picadeiro`, `circo_vai_embora`, `naturalizacao`, `escola_militar`, `anos_depois_do_poder`, `tribunal_internacional`, `conselho_dos_generais`, `acusado_de_nepotismo`, `vida_depois_da_coroa`, `o_preco_remarcado`, `a_impressora_ligada`, `o_credito_sumiu`, `plantao_que_nao_acaba`, `paciente_famoso`, `cliente_duvidoso`, `cliente_preso`, `caso_do_poderoso`, `deploy_de_sexta`, `proposta_em_dolar`, `aluno_impossivel`, `pane_no_voo`, `final_da_copa`, `proposta_da_europa`, `turne_nacional`, `livro_viralizou`, `critico_no_salao`, `cliente_perdeu_tudo`, `obra_atrasada`, `promocao_em_outra_cidade`, `paparazzi`, `contrato_publicitario`, `fa_obcecado`, `guerra_de_precos`, `concorrente_nova`, `concorrente_quebrou`, `a_parcela_do_banco`, `faltou_gente`, `vista_da_cobertura`, `mansao_vazia`, `shopping_lotado`, `fim_de_semana_no_sitio`, `feriado_na_praia`, `safra_ou_geada`, `ilha_particular`, `carro_de_luxo_na_rua`, `helicoptero_no_teto`, `festa_no_iate`, `jatinho_para_onde`, `leilao_da_obra`, `cavalo_campeao`, `dono_do_clube`, `exportacao_bate_recorde`, `dolar_virou_salario`, `sancao_parou_o_porto`, `ameaca_de_sancao`, `guerra_comercial`, `fronteira_fechada`, `importado_invadiu`, `a_opa_da_rival`, `a_opa_do_fundo`, `governo_que_voce_elegeu_bloco_liberal`, `governo_que_voce_elegeu_corrente_verde`, `governo_que_voce_elegeu_bloco_do_trabalho`, `governo_que_voce_elegeu_coalizao_dos_costumes`, `governo_que_voce_elegeu_alianca_da_ordem`, `juros_altos_na_fatura`, `divida_publica_assusta`, `protesto_na_avenida`, `oposicao_na_tv`, `ministro_pede_ajuste`, `violencia_vira_manchete`, `greve_geral`, `bonanca_no_governo`, `decreto_da_economia`, `crise_internacional`, `regra_sob_medida`, `escandalo_do_lobby`, `cade_investiga`, `jornal_e_o_aliado`, `o_bicho_herdeiro`, `o_cartel_vazou`, `o_rival_quer_comprar`, `o_processo_da_marca`, `ficar_no_poder`, `tomar_o_poder`, `restaurar_a_monarquia`
- **Na beira (as 20 que menos aparecem, em vidas de 10000):** `fundar_uma_cidade` 1 · `comprar_a_estatal` 1 · `apagao` 1 · `dono_do_brasil` 1 · `capa_de_revista` 1 · `conglomerado_com_desconto` 1 · `salvar_o_pais` 2 · `segundo_foguete` 2 · `documentario` 2 · `carta_branca` 2 · `jatinho_para_onde` 2 · `cade_investiga` 2 · `jornal_e_o_aliado` 2 · `restaurar_a_monarquia` 2 · `fim_carreira` 3 · `filho_missao` 3 · `a_placa_ou_a_bolsa` 3 · `contaram_da_divida` 3 · `fundacao_premio` 3 · `acionistas_furiosos` 3
- **Apresentados por vida:** 63,3 · **com causa anterior (cadeia):** 94,1 · **maior distância causa→consequência:** 48,1 anos em média
- **Vidas com 3 pontos de virada no cartão:** 99,9%

<details><summary>Frequência de cada storylet (% das vidas em que aparece)</summary>

| Storylet | Tipo | Vidas |
|---|---|---|
| `o_que_voce_quer_da_vida` | evento | 99,6% |
| `primeiro_dia_escola` | evento | 99,5% |
| `namoro` | evento | 98,8% |
| `luto` | npc | 93,1% |
| `enem` | evento | 90,3% |
| `o_sonho_que_ficou` | evento | 74,1% |
| `trabalho_grande` | acao | 73,4% |
| `programa_junto` | acao | 70,1% |
| `casamento_do_irmao` | evento | 68,0% |
| `aposentadoria` | evento | 65,8% |
| `primeiro_voto` | evento | 64,6% |
| `curso_online` | acao | 63,7% |
| `bico_adulto` | acao | 62,1% |
| `correr_no_quintal` | acao | 60,9% |
| `ler_gibi` | acao | 58,0% |
| `parquinho` | acao | 57,2% |
| `formatura` | evento | 55,9% |
| `almoco_domingo` | acao | 54,2% |
| `tocar_empresa` | acao | 54,0% |
| `irmao_nasce` | evento | 53,0% |
| `padrinho_do_sobrinho` | evento | 52,7% |
| `conversar_de_verdade` | acao | 52,6% |
| `o_que_voce_quer_do_amor` | evento | 52,5% |
| `mochilao` | acao | 49,4% |
| `avo_mesada_escondida` | npc | 48,8% |
| `perdeu_emprego_na_crise` | npc | 48,2% |
| `cuidar_da_doenca` | npc | 48,0% |
| `presente_certo` | acao | 47,5% |
| `pedir_conselho` | acao | 47,0% |
| `dizer_umas_verdades` | acao | 46,9% |
| `saudade_de_voce` | npc | 46,6% |
| `visitar_familia` | acao | 46,6% |
| `ligar_amigo` | acao | 46,0% |
| `pedir_emprestado` | acao | 45,4% |
| `pedir_um_pix` | acao | 45,2% |
| `demissao` | evento | 42,9% |
| `doente_crianca` | npc | 42,3% |
| `primeiro_emprego` | evento | 42,2% |
| `oferecer_ajuda` | acao | 42,0% |
| `paquerar` | acao | 41,0% |
| `estudar_concurso` | acao | 40,6% |
| `pos_graduacao` | acao | 40,5% |
| `academia` | acao | 40,4% |
| `baile_terceira_idade` | acao | 39,9% |
| `filho_adolescente` | evento | 39,1% |
| `namoro_esfriou` | evento | 38,5% |
| `caminhada` | acao | 38,1% |
| `vontade_ver_o_mar` | npc | 37,8% |
| `esperou_por_voce` | npc | 37,5% |
| `estudar_escola` | acao | 36,2% |
| `ouvir_historia` | acao | 35,8% |
| `eleicao_das_bandeiras` | evento | 35,2% |
| `eleicao_geral` | evento | 34,9% |
| `ler_livros` | acao | 34,7% |
| `reclama_que_voce_sumiu` | npc | 34,4% |
| `hidro_com_a_turma` | acao | 33,6% |
| `rabiscar_parede` | acao | 33,3% |
| `briga_com_o_irmao` | evento | 33,2% |
| `filho_formatura` | evento | 33,0% |
| `correr` | acao | 32,9% |
| `estudar_enem` | acao | 32,3% |
| `perguntar_porque` | acao | 31,8% |
| `cupido_do_irmao` | acao | 31,3% |
| `videogame_do_amigo` | acao | 31,1% |
| `balde_da_pracinha` | evento | 30,9% |
| `falando_bem_de_voce` | npc | 30,9% |
| `vontade_de_um_bicho` | npc | 30,8% |
| `creche_ou_vo` | evento | 30,3% |
| `quem_ensina_iris` | evento | 30,3% |
| `estudar_tabuada` | acao | 29,8% |
| `estudar_faculdade` | acao | 29,8% |
| `guardar_dinheiro` | acao | 29,5% |
| `role` | acao | 29,4% |
| `pedir_desculpas` | acao | 29,1% |
| `check_up` | acao | 28,8% |
| `natacao_no_clube` | acao | 28,4% |
| `ajudar_em_casa` | acao | 28,3% |
| `cuidar_de_doente` | acao | 28,2% |
| `pre_escola` | evento | 28,1% |
| `bullying_recreio` | evento | 27,9% |
| `vontade_viagem_com_amigo` | npc | 27,7% |
| `acidente_em_casa` | evento | 27,5% |
| `bilhete_carinhoso` | npc | 27,4% |
| `amigo_em_apuros` | npc | 27,2% |
| `a_crise_dos_cinquenta` | evento | 27,2% |
| `a_caixa_de_formas` | evento | 27,1% |
| `piada_no_grupo` | npc | 26,4% |
| `encontro` | acao | 25,4% |
| `empresa_quebrou` | evento | 25,3% |
| `viagem_la_para_fora` | evento | 25,3% |
| `festa_da_cidade` | acao | 25,1% |
| `visitar_o_tumulo` | acao | 24,8% |
| `primeiro_investimento` | evento | 24,5% |
| `show_no_estadio` | acao | 24,5% |
| `perdeu_aniversario` | npc | 24,3% |
| `pelada` | acao | 24,3% |
| `socorro_com_as_criancas` | acao | 24,1% |
| `vontade_voltar_a_terra` | npc | 23,8% |
| `historias_ou_telas` | evento | 23,7% |
| `festa_80` | evento | 23,0% |
| `ensinar_o_bolo` | acao | 22,8% |
| `bico_adolescente` | acao | 22,4% |
| `rebalancear` | acao | 22,2% |
| `vacina_no_posto` | evento | 22,2% |
| `biblioteca_fechada` | evento | 21,9% |
| `amor_quer_casar` | npc | 21,8% |
| `curso_nota_alta` | evento | 21,7% |
| `cachorro_caramelo` | evento | 21,4% |
| `avo_conta_historias` | npc | 21,2% |
| `a_padaria_apagada` | evento | 21,0% |
| `cursinho_pago` | acao | 20,9% |
| `e_agora` | evento | 20,7% |
| `previdencia` | acao | 20,6% |
| `tentar_um_filho` | acao | 20,4% |
| `cozinhar_com_a_avo` | acao | 20,4% |
| `casamento` | npc | 20,3% |
| `primeiro_celular` | evento | 20,0% |
| `futebol_de_varzea` | acao | 19,8% |
| `primeiro_beijo` | evento | 19,7% |
| `uma_terca_sem_nada` | evento | 19,3% |
| `festa_junina` | evento | 19,3% |
| `festa_tema` | evento | 19,3% |
| `a_foto_da_fila` | evento | 19,3% |
| `o_caderno_de_fiado` | evento | 19,3% |
| `sessenta_pares` | evento | 19,2% |
| `viagem_realizada` | evento | 19,1% |
| `a_sexta_de_lucia` | evento | 18,9% |
| `tempo_com_amor` | acao | 18,5% |
| `emprego_saude` | evento | 18,5% |
| `viajar_com_o_amigo` | acao | 18,4% |
| `esporte_depois_da_aula` | evento | 18,4% |
| `o_radio_da_cozinha` | evento | 18,3% |
| `hora_extra` | acao | 18,3% |
| `investir_tesouro` | acao | 18,1% |
| `vender_doce` | acao | 18,0% |
| `primeira_palavra` | evento | 17,6% |
| `o_bebe_chegou` | evento | 17,5% |
| `pisa_em_ovos` | npc | 17,5% |
| `o_primeiro_palco` | evento | 17,5% |
| `as_tres_noites_do_irmao` | evento | 17,3% |
| `pai_ausente_volta` | npc | 17,1% |
| `banda_garagem` | evento | 17,1% |
| `voltar_a_estudar` | acao | 17,1% |
| `filho` | npc | 16,5% |
| `copa_na_infancia` | evento | 16,4% |
| `cortar_gastos` | acao | 15,7% |
| `feira_ciencias` | evento | 15,6% |
| `viagem_dos_sonhos` | evento | 15,6% |
| `colesterol_alto` | evento | 15,4% |
| `entregas` | acao | 15,4% |
| `mesada` | evento | 15,4% |
| `o_nome_da_nascente` | evento | 15,3% |
| `a_vacina_no_posto` | evento | 15,2% |
| `tempo_com_filho` | acao | 15,0% |
| `curso_nota_media` | evento | 15,0% |
| `ingles_crianca` | acao | 14,9% |
| `amigo_pede_dinheiro` | evento | 14,9% |
| `orgulho_da_formatura` | npc | 14,6% |
| `mais_um_filho` | npc | 14,6% |
| `catapora` | evento | 14,5% |
| `corte_de_salario` | evento | 14,5% |
| `cheiro_da_fabrica` | evento | 14,1% |
| `o_onibus_das_dez` | evento | 14,0% |
| `golpe_pix` | evento | 13,9% |
| `a_chave_de_boca` | evento | 13,9% |
| `a_vaga_que_ja_foi` | evento | 13,8% |
| `filho_desenho` | npc | 13,8% |
| `oportunidade_de_negocio` | evento | 13,7% |
| `carro` | evento | 13,7% |
| `doar_sangue` | evento | 13,5% |
| `vape_festa` | evento | 13,5% |
| `a_festa_escondida` | evento | 13,5% |
| `sao_joao` | acao | 13,4% |
| `o_sapato_que_molha` | evento | 13,2% |
| `investimento_furado` | evento | 13,2% |
| `fome_no_fim_do_mes` | evento | 13,2% |
| `pede_ajuda` | npc | 13,0% |
| `salario_em_dolar` | evento | 12,8% |
| `o_mais_rico_na_tv` | evento | 12,7% |
| `bet` | evento | 12,6% |
| `crise_la_fora` | evento | 12,1% |
| `surpresa_do_amor` | npc | 12,0% |
| `praia` | acao | 12,0% |
| `pelada_de_quinta` | evento | 12,0% |
| `a_maior_empresa_na_cidade` | evento | 11,9% |
| `a_carteira_do_fundo` | evento | 11,8% |
| `balcao_negocio` | acao | 11,8% |
| `ciumes_do_irmao` | evento | 11,8% |
| `levar_ao_mar` | acao | 11,8% |
| `a_torneira_da_ultima_casa` | evento | 11,8% |
| `casa_dos_pais` | evento | 11,8% |
| `vontade_ver_o_neto` | npc | 11,7% |
| `leu_antes_dos_colegas` | evento | 11,7% |
| `a_tarde_que_sobrou` | evento | 11,7% |
| `amigo_devolve` | npc | 11,7% |
| `criptomoeda` | evento | 11,4% |
| `largar_tudo` | evento | 11,3% |
| `data_da_partida` | evento | 11,2% |
| `copa_do_mundo` | evento | 11,1% |
| `reforma_da_casa` | evento | 11,1% |
| `desempregado` | evento | 11,1% |
| `cofrinho` | acao | 10,9% |
| `hobby_horta` | evento | 10,9% |
| `brigas_de_madrugada` | evento | 10,8% |
| `chimarrao` | acao | 10,8% |
| `tatuagem` | evento | 10,8% |
| `subir_de_padrao` | evento | 10,8% |
| `o_convite_da_roda` | evento | 10,7% |
| `a_proposta_do_gestor` | npc | 10,7% |
| `o_barco_de_papel` | evento | 10,7% |
| `ceu_de_fumaca` | evento | 10,7% |
| `filho_imitacao` | npc | 10,6% |
| `aula_de_musica` | evento | 10,5% |
| `vizinho_barulhento` | evento | 10,5% |
| `esporte_escola` | acao | 10,5% |
| `bolao_do_trabalho` | evento | 10,3% |
| `vaquinha_do_vizinho` | evento | 10,3% |
| `recomecar_amor` | acao | 10,2% |
| `proposta_na_expansao` | evento | 10,2% |
| `sair_de_casa` | evento | 10,2% |
| `ceia_de_natal` | evento | 10,1% |
| `brincar_com_irmao_avo` | acao | 10,1% |
| `domingo_de_folga` | evento | 10,1% |
| `rua_em_obra` | evento | 10,0% |
| `primeiro_cupom` | evento | 9,8% |
| `pensar_em_adotar` | evento | 9,8% |
| `aniversario_da_infancia` | evento | 9,7% |
| `reencontro_da_turma` | evento | 9,7% |
| `quadra_iluminada` | evento | 9,7% |
| `pressao_carreira` | npc | 9,6% |
| `fila_de_pedidos` | evento | 9,6% |
| `o_mapa_na_parede` | evento | 9,4% |
| `a_primeira_escuta` | evento | 9,4% |
| `juros_compostos` | evento | 9,3% |
| `comer_tudo` | acao | 9,3% |
| `o_sapato_de_volta` | evento | 9,2% |
| `quarto_dividido` | evento | 9,1% |
| `assalto_na_rua` | evento | 9,1% |
| `colo_da_avo` | acao | 9,0% |
| `feira_de_ciencias` | evento | 8,9% |
| `heranca_do_tio` | evento | 8,9% |
| `franquia` | evento | 8,9% |
| `brincar_com_o_pai` | acao | 8,9% |
| `brincar_na_rua` | acao | 8,8% |
| `boi_bumba` | acao | 8,8% |
| `pede_um_favor_a_voce` | npc | 8,8% |
| `o_esquema_do_colega` | evento | 8,7% |
| `festa_de_sao_joao` | evento | 8,7% |
| `separacao_dos_pais` | evento | 8,7% |
| `o_contrato_que_pode_tudo` | evento | 8,7% |
| `mudar_para_a_praia` | evento | 8,6% |
| `peito_chiando` | evento | 8,5% |
| `rio_do_bairro` | evento | 8,5% |
| `o_quarto_vazio` | evento | 8,5% |
| `fazenda_a_venda` | evento | 8,5% |
| `casamento_na_igreja` | npc | 8,5% |
| `hidroginastica` | evento | 8,5% |
| `bateu_o_carro` | evento | 8,5% |
| `peneira` | evento | 8,4% |
| `o_primeiro_comicio` | evento | 8,4% |
| `cirurgia_de_catarata` | evento | 8,4% |
| `amor_piada_interna` | npc | 8,3% |
| `bloco_de_carnaval` | evento | 8,3% |
| `irmao_mora_longe` | evento | 8,2% |
| `a_ladeira_das_dez` | evento | 8,2% |
| `baile_da_terceira_idade` | evento | 8,2% |
| `faculdade_a_noite` | acao | 8,2% |
| `brincar_amigos` | acao | 8,2% |
| `casa_cheia` | evento | 8,1% |
| `negocio_no_aperto` | evento | 8,1% |
| `o_cafe_da_praca` | npc | 8,1% |
| `reencontro_amigo` | evento | 8,0% |
| `irmao_mais_velho_defende` | evento | 8,0% |
| `conteudo_extra` | acao | 7,9% |
| `imposto_alto_no_contracheque` | evento | 7,9% |
| `fugir_inflacao` | acao | 7,8% |
| `passear_de_carrinho` | acao | 7,8% |
| `moeda_digital` | evento | 7,8% |
| `plano_de_negocios` | evento | 7,7% |
| `carteira_da_diarista` | evento | 7,7% |
| `pais_envelhece` | evento | 7,7% |
| `sovina_ou_sabio` | evento | 7,6% |
| `golpe_do_falso_neto` | evento | 7,6% |
| `entregador_chuva` | evento | 7,6% |
| `concorrente_gigante` | evento | 7,6% |
| `voltar_estudar` | evento | 7,5% |
| `mae_quer_morar_junto` | npc | 7,5% |
| `dolar_barato` | evento | 7,5% |
| `escrever_memorias` | evento | 7,3% |
| `alavancagem` | evento | 7,3% |
| `cripto_fomo` | evento | 7,3% |
| `so_aparece_por_dinheiro` | npc | 7,3% |
| `ciume_do_bebe_novo` | evento | 7,2% |
| `casa_propria` | evento | 7,2% |
| `nao_acredita_mais` | npc | 7,2% |
| `soltar_pipa` | acao | 7,2% |
| `pular_corda` | acao | 7,2% |
| `levar_a_terra_natal` | acao | 7,2% |
| `mais_um_para_a_mesa` | evento | 7,1% |
| `reuniao_de_condominio` | evento | 7,0% |
| `mudanca_de_escola` | evento | 7,0% |
| `vontade_casa_propria` | npc | 6,9% |
| `figurinha_repetida` | acao | 6,9% |
| `dente_de_leite` | evento | 6,8% |
| `fundo_da_familia` | npc | 6,8% |
| `tocar_no_bar` | acao | 6,7% |
| `netos` | evento | 6,7% |
| `alugueis_dos_fundos` | evento | 6,7% |
| `maratona` | evento | 6,7% |
| `testamento` | evento | 6,7% |
| `amor_proposta_fora` | npc | 6,6% |
| `imovel_valorizou` | evento | 6,6% |
| `o_lote_borrado` | evento | 6,6% |
| `gerente_do_banco` | evento | 6,6% |
| `produto_viralizou` | evento | 6,6% |
| `voce_mudou` | npc | 6,5% |
| `ouvido_para_musica` | evento | 6,5% |
| `o_primeiro_da_familia` | evento | 6,4% |
| `pedido_de_casamento` | acao | 6,4% |
| `multa_e_batida` | evento | 6,4% |
| `seca_no_sertao` | evento | 6,3% |
| `nome_sujo` | evento | 6,3% |
| `convite_para_palestrar` | evento | 6,3% |
| `cheia_do_rio` | evento | 6,3% |
| `a_cadeira_com_o_seu_nome` | evento | 6,3% |
| `assalto_no_onibus` | evento | 6,2% |
| `bolsa_de_estudos` | evento | 6,2% |
| `o_natal_barulhento` | evento | 6,2% |
| `parar_de_fumar` | acao | 6,2% |
| `amor_igreja` | npc | 6,2% |
| `a_foto_da_festa` | evento | 6,1% |
| `quem_ficou_ate_mais_tarde` | evento | 6,0% |
| `mensalidade_da_escola` | npc | 6,0% |
| `investimento_rotina` | evento | 6,0% |
| `amor_gastador` | npc | 6,0% |
| `apagao_no_morro` | evento | 6,0% |
| `rua_tranquila` | evento | 6,0% |
| `o_video_que_viralizou` | evento | 6,0% |
| `concurso_lotado` | evento | 6,0% |
| `a_banca_de_bolos` | npc | 5,9% |
| `filho_nao_veio` | npc | 5,9% |
| `convite_do_luxo` | evento | 5,9% |
| `o_produto_envelheceu` | evento | 5,9% |
| `a_fila_dos_brinquedos` | evento | 5,8% |
| `bolsa_la_fora` | evento | 5,8% |
| `cachoeira` | acao | 5,8% |
| `casa_na_praia` | evento | 5,8% |
| `socio_da_patente` | evento | 5,7% |
| `escola_publica_boa` | evento | 5,7% |
| `vaga_sobrando` | evento | 5,7% |
| `investidor_anjo` | evento | 5,6% |
| `emprestimo_ao_irmao` | evento | 5,6% |
| `juros_baixos_euforia` | evento | 5,6% |
| `paquerar_timido` | acao | 5,6% |
| `companhia_para_a_praca` | evento | 5,5% |
| `separacao` | evento | 5,5% |
| `o_chiado_no_telescopio` | evento | 5,5% |
| `o_padrinho_politico` | evento | 5,4% |
| `bolsa_subiu_sem_voce` | evento | 5,4% |
| `pedem_sua_opiniao` | evento | 5,4% |
| `olimpiada_matematica` | evento | 5,4% |
| `greve_dos_onibus` | evento | 5,3% |
| `greve_dos_professores` | evento | 5,3% |
| `remorso_aperta` | evento | 5,3% |
| `retirada_demais` | evento | 5,3% |
| `briga_em_casa` | npc | 5,3% |
| `vender_doce_nato` | acao | 5,2% |
| `compra_por_impulso` | evento | 5,2% |
| `o_debate_na_tv` | evento | 5,2% |
| `testar_onde_se_mora` | jogada | 5,2% |
| `inventar_um_desafio` | jogada | 5,2% |
| `ponto_comercial` | evento | 5,2% |
| `queda` | evento | 5,2% |
| `sabado_com_os_sobrinhos` | evento | 5,1% |
| `apartamento_na_planta` | evento | 5,1% |
| `a_historia_no_almoco` | evento | 5,1% |
| `viaduto_pela_metade` | evento | 5,1% |
| `promocao` | evento | 5,1% |
| `pobreza_na_porta` | evento | 5,1% |
| `inquilino_dos_sonhos` | evento | 5,1% |
| `satelite_na_tv` | evento | 5,0% |
| `pais_na_crise` | npc | 5,0% |
| `briga_dos_pais` | evento | 5,0% |
| `sorte_grande_imperio` | evento | 5,0% |
| `testar_uma_ideia` | jogada | 5,0% |
| `retiro_da_igreja` | evento | 4,9% |
| `cartao_credito` | evento | 4,9% |
| `o_convite_do_clube` | evento | 4,9% |
| `inquilino_sumiu` | evento | 4,9% |
| `o_arquivo_da_chuva` | evento | 4,9% |
| `filho_saude_fragil` | npc | 4,8% |
| `curso_nota_baixa` | evento | 4,8% |
| `propina_da_empreiteira` | evento | 4,8% |
| `dezoito_assinaturas` | evento | 4,8% |
| `festival_do_boi` | evento | 4,8% |
| `geladeira_vazia` | evento | 4,8% |
| `testar_o_que_se_perde` | jogada | 4,7% |
| `juros_altos_rendendo` | evento | 4,7% |
| `a_engenheira_saiu` | evento | 4,6% |
| `pousada_na_praia` | evento | 4,6% |
| `ninguem_conhece` | evento | 4,6% |
| `filho_cuida` | npc | 4,5% |
| `enchente_na_rua` | evento | 4,5% |
| `merenda` | evento | 4,5% |
| `irmao_doente` | evento | 4,5% |
| `ressaca_do_mar` | evento | 4,5% |
| `consorcio` | evento | 4,5% |
| `padrao_de_vida` | evento | 4,4% |
| `contrato_por_hora` | evento | 4,4% |
| `idh_em_queda` | evento | 4,3% |
| `onze_passos_secos` | evento | 4,3% |
| `a_caixa_do_sapato` | evento | 4,3% |
| `vo_partiu` | npc | 4,3% |
| `aposentadoria_nao_da` | npc | 4,3% |
| `idh_muito_alto` | evento | 4,3% |
| `imposto_baixo_sobrou` | evento | 4,3% |
| `vo_receita` | evento | 4,2% |
| `titulo_eleitor` | evento | 4,2% |
| `festa_sem_pais` | evento | 4,2% |
| `faculdade_vida` | evento | 4,2% |
| `desemprego_em_alta` | evento | 4,2% |
| `amor_planilha` | npc | 4,2% |
| `o_partido_bate_na_porta` | evento | 4,2% |
| `trabalho_do_pai` | acao | 4,1% |
| `a_medida_das_casas` | evento | 4,1% |
| `luto_do_bicho` | npc | 4,1% |
| `blitz_toda_noite` | evento | 4,1% |
| `aposentadoria_ativa` | evento | 4,1% |
| `a_medida_da_lingua` | evento | 4,0% |
| `conselho_que_diz_nao` | jogada | 4,0% |
| `o_dia_do_sonho_familia_grande` | evento | 4,0% |
| `asma_na_educacao_fisica` | evento | 4,0% |
| `briga_na_cozinha` | evento | 4,0% |
| `a_volta_ao_mundo` | evento | 4,0% |
| `primeiro_container` | evento | 4,0% |
| `crise_40` | evento | 3,9% |
| `a_encomenda_grande` | evento | 3,9% |
| `a_medida_dos_onibus` | evento | 3,9% |
| `geada_no_sul` | evento | 3,9% |
| `votacao_polemica` | evento | 3,9% |
| `sorte_grande_presidencia` | evento | 3,9% |
| `chefe_novo` | evento | 3,9% |
| `amor_saude_fragil` | npc | 3,9% |
| `operacao_policial` | evento | 3,8% |
| `dolar_disparou` | evento | 3,8% |
| `grade_na_janela` | evento | 3,8% |
| `o_degrau_do_onibus` | evento | 3,8% |
| `noite_de_stand_up` | evento | 3,8% |
| `o_rival_levou_seu_gerente` | npc | 3,8% |
| `a_visita_de_caio` | evento | 3,8% |
| `cidadania_italiana` | evento | 3,8% |
| `desigualdade_no_jornal` | evento | 3,8% |
| `apartamento_decorado` | evento | 3,8% |
| `excursao_ao_mar` | acao | 3,7% |
| `edital_de_cultura` | evento | 3,7% |
| `a_aposta_da_fortuna` | evento | 3,7% |
| `academia_de_janeiro` | evento | 3,6% |
| `a_divida_escondida` | evento | 3,6% |
| `socio_sumiu` | evento | 3,6% |
| `pescaria_no_pantanal` | evento | 3,6% |
| `filho_primeiro_salario` | npc | 3,6% |
| `fiscalizacao` | evento | 3,5% |
| `a_oficina_prometida` | evento | 3,5% |
| `tudo_pela_sua_mesa` | evento | 3,4% |
| `herdeiro_gastao` | evento | 3,4% |
| `atendimento_robo` | evento | 3,4% |
| `chefe_hora_extra` | npc | 3,4% |
| `a_vigesima_quinta_hora` | evento | 3,4% |
| `crise_no_setor` | evento | 3,4% |
| `mei_negocio` | evento | 3,4% |
| `terapia` | acao | 3,3% |
| `amor_viaja_demais` | npc | 3,3% |
| `seis_minutos_antes` | evento | 3,3% |
| `um_bicho_para_o_filho` | acao | 3,3% |
| `o_trabalho_em_dupla` | evento | 3,3% |
| `cobra_voce` | npc | 3,3% |
| `a_prova_da_noite` | evento | 3,3% |
| `adocao_chegou` | evento | 3,3% |
| `prova_concurso` | evento | 3,2% |
| `contas_do_milhao` | evento | 3,2% |
| `o_ano_a_mais` | evento | 3,2% |
| `o_dia_do_sonho_amor_da_vida` | evento | 3,2% |
| `pescaria_no_rio` | evento | 3,1% |
| `olimpiada` | acao | 3,1% |
| `escolheu_bem` | npc | 3,1% |
| `a_roupa_sem_a_foto` | evento | 3,1% |
| `plantao_lotado` | evento | 3,1% |
| `estatua` | jogada | 3,0% |
| `ajudar_na_roca` | acao | 3,0% |
| `chefe_injusto` | evento | 3,0% |
| `festa_surpresa` | evento | 3,0% |
| `bolsa_derreteu` | evento | 3,0% |
| `juros_altos` | evento | 3,0% |
| `grupo_de_jovens` | evento | 3,0% |
| `casamento_do_filho` | evento | 2,9% |
| `a_cerca_da_mata` | evento | 2,9% |
| `cripto_disparou` | evento | 2,9% |
| `chaves_do_apartamento` | evento | 2,9% |
| `o_restaurante_do_primeiro_encontro` | evento | 2,9% |
| `crescer_devagar` | evento | 2,8% |
| `cobranca_de_notas` | npc | 2,8% |
| `comecar_terapia` | evento | 2,8% |
| `vender_picole` | acao | 2,8% |
| `o_cracha_guardado` | evento | 2,8% |
| `balcao_da_familia` | evento | 2,8% |
| `obra_grande_no_norte` | evento | 2,8% |
| `pressao_alta` | evento | 2,7% |
| `festa_de_15` | evento | 2,7% |
| `cuidar_netos` | acao | 2,7% |
| `olimpiada_do_instituto` | evento | 2,6% |
| `sorte_grande_estrela` | evento | 2,6% |
| `imovel_na_baixa` | evento | 2,6% |
| `filho_passou_longe` | npc | 2,6% |
| `um_envelope_sem_nome` | evento | 2,6% |
| `festival_lotado` | evento | 2,6% |
| `clientes_sumiram` | evento | 2,6% |
| `festa_do_seculo` | jogada | 2,6% |
| `o_dia_do_sonho_estrela` | evento | 2,5% |
| `assembleia_do_predio` | evento | 2,5% |
| `o_turno_disputado` | evento | 2,5% |
| `proposta_de_compra` | evento | 2,5% |
| `ano_no_prejuizo` | evento | 2,5% |
| `namorar_depois_dos_60` | evento | 2,5% |
| `pede_emprestado_a_voce` | npc | 2,5% |
| `o_lugar_que_voce_viu` | evento | 2,5% |
| `a_turne_ou_a_casa` | evento | 2,5% |
| `a_lista_da_revista` | evento | 2,5% |
| `crise_de_ansiedade` | evento | 2,5% |
| `amigo_pede_de_novo` | npc | 2,4% |
| `festa_vazou` | evento | 2,4% |
| `bico_na_expansao` | evento | 2,4% |
| `cobranca_do_casamento` | npc | 2,4% |
| `cripto_de_novo` | acao | 2,4% |
| `doenca_de_quem_ama` | evento | 2,4% |
| `pais_separados_natal` | evento | 2,4% |
| `romance_no_trabalho` | evento | 2,4% |
| `family_office` | evento | 2,4% |
| `balcao_de_crianca` | evento | 2,3% |
| `escola_de_samba` | jogada | 2,3% |
| `moto_na_chuva` | evento | 2,3% |
| `natal_com_politica` | evento | 2,3% |
| `blindar_contas` | acao | 2,3% |
| `pib_recorde` | evento | 2,3% |
| `o_dono_quebrado_pede_emprego` | npc | 2,3% |
| `surto_no_bairro` | evento | 2,2% |
| `agro_na_cidade` | evento | 2,2% |
| `a_crise_do_setimo_ano` | evento | 2,2% |
| `casamento_de_fortuna` | npc | 2,2% |
| `hospital_sem_insumo` | evento | 2,1% |
| `promessa_da_mae` | evento | 2,1% |
| `marca_em_alta` | evento | 2,1% |
| `ex_reencontro` | evento | 2,1% |
| `a_aposta_escondida` | evento | 2,1% |
| `clinica_particular_contrata` | evento | 2,1% |
| `obra_ou_hospital` | evento | 2,1% |
| `burnout_empresa` | evento | 2,1% |
| `colega_rouba_ideia` | npc | 2,1% |
| `cidadania_do_bisavo` | evento | 2,1% |
| `missa_em_familia` | acao | 2,1% |
| `processo_trabalhista` | evento | 2,1% |
| `inflacao_no_mercado` | evento | 2,1% |
| `shows_cancelados` | evento | 2,0% |
| `bancar_quem_sai` | jogada | 2,0% |
| `ex_nas_redes` | evento | 2,0% |
| `alguem_especial` | evento | 2,0% |
| `conselho_de_fachada` | evento | 2,0% |
| `setor_aquecido` | evento | 2,0% |
| `enchente_na_cidade` | evento | 2,0% |
| `crianca_ansiosa` | evento | 2,0% |
| `concorrente_de_fora` | evento | 2,0% |
| `vicio_aposta` | evento | 1,9% |
| `estatua_pichada` | evento | 1,9% |
| `mutirao_da_laje` | evento | 1,9% |
| `depois_do_cargo` | evento | 1,9% |
| `auxilio_na_conta` | evento | 1,9% |
| `sociedade_amigo` | evento | 1,9% |
| `oferece_ajuda` | npc | 1,9% |
| `heranca` | evento | 1,9% |
| `convite_igreja` | npc | 1,8% |
| `fim_do_amor` | npc | 1,8% |
| `mutirao_de_cirurgias` | evento | 1,8% |
| `aprovado_concurso_estudo` | evento | 1,8% |
| `cento_e_vinte_dias` | evento | 1,8% |
| `birra_no_mercado` | evento | 1,8% |
| `show_no_bar` | evento | 1,8% |
| `viralizou` | evento | 1,8% |
| `seguranca_particular` | evento | 1,7% |
| `filho_quer_carro` | evento | 1,7% |
| `bater_o_pe_com_o_chefe` | evento | 1,7% |
| `amigo_muda_de_cidade` | npc | 1,7% |
| `o_que_pensa_de_voce` | npc | 1,7% |
| `piramide_no_grupo` | npc | 1,7% |
| `a_rede_na_varanda_dos_outros` | evento | 1,7% |
| `funcionario_genial` | evento | 1,7% |
| `cursinho_comunitario` | evento | 1,7% |
| `la_fora_comprando` | evento | 1,7% |
| `cobranca_da_magoa` | npc | 1,7% |
| `mural_de_problemas` | jogada | 1,7% |
| `confessar_o_esquema` | acao | 1,6% |
| `fila_do_posto` | evento | 1,6% |
| `confeitaria_da_vo` | evento | 1,6% |
| `contaram_do_esquema` | evento | 1,6% |
| `depois_da_venda` | evento | 1,6% |
| `meia_hora_sem_ninguem` | evento | 1,6% |
| `greve_do_servidor` | evento | 1,6% |
| `colega_happy_hour` | npc | 1,6% |
| `convite_para_candidatura` | evento | 1,6% |
| `ex_namora_amigo` | evento | 1,6% |
| `irmao_desempregado` | npc | 1,6% |
| `presidir_cpi` | evento | 1,5% |
| `tentacao_no_trabalho` | evento | 1,5% |
| `a_bateria_disputada` | evento | 1,5% |
| `emprego_tecnologia` | evento | 1,5% |
| `duas_empresas_uma_agenda` | evento | 1,5% |
| `os_amigos_de_antes` | evento | 1,5% |
| `primeiro_funcionario` | evento | 1,5% |
| `filho_cuida_de_voce` | npc | 1,5% |
| `passear_pet` | acao | 1,5% |
| `este_e_o_ano` | evento | 1,4% |
| `qualidade_premiada` | evento | 1,4% |
| `colega_de_licenca` | evento | 1,4% |
| `o_conselho_vetou` | evento | 1,4% |
| `cripto_derreteu` | evento | 1,4% |
| `emprego_educacao` | evento | 1,4% |
| `joelho_da_pelada` | evento | 1,4% |
| `chantagem_do_esquema` | npc | 1,4% |
| `posto_que_funciona` | evento | 1,4% |
| `amor_paga_a_conta` | npc | 1,4% |
| `tosse_cronica` | evento | 1,3% |
| `festa_surpresa_para` | npc | 1,3% |
| `o_jantar_dos_ricos` | evento | 1,3% |
| `o_banco_da_praca` | evento | 1,3% |
| `sucessao_coroa` | evento | 1,3% |
| `os_dois_carimbos` | evento | 1,3% |
| `tarifa_do_app` | evento | 1,3% |
| `carregar_a_geladeira` | evento | 1,3% |
| `fundacao_com_seu_nome` | evento | 1,3% |
| `escola_integral` | evento | 1,3% |
| `carreira_futebol` | evento | 1,2% |
| `programa_de_moradia` | evento | 1,2% |
| `ferias_do_dono` | evento | 1,2% |
| `a_tregua_do_rival` | npc | 1,2% |
| `ajudar_na_coleta` | evento | 1,2% |
| `proposta_sao_paulo` | evento | 1,2% |
| `passou_mal_de_novo` | npc | 1,2% |
| `intercambio_pago` | evento | 1,2% |
| `tentar_outra_cidade` | evento | 1,2% |
| `arrojado_na_queda` | evento | 1,2% |
| `imposto_sobre_fortunas` | evento | 1,2% |
| `rompimento` | npc | 1,2% |
| `expandir_na_alta` | evento | 1,2% |
| `equipe_para_desmontar` | jogada | 1,2% |
| `nega_ajuda` | npc | 1,1% |
| `joias_no_cofre` | evento | 1,1% |
| `amigo_lembra_zoeira` | npc | 1,1% |
| `sucessao_regime` | evento | 1,1% |
| `vaga_na_capital` | evento | 1,1% |
| `embaixador_pede` | evento | 1,1% |
| `ramo_em_crise` | evento | 1,1% |
| `cupula_la_fora` | evento | 1,1% |
| `o_rival_na_festa` | npc | 1,1% |
| `fiador` | npc | 1,1% |
| `apuracao_do_carnaval` | evento | 1,1% |
| `demissao_com_fortuna` | evento | 1,1% |
| `tornar_se_dispensavel` | jogada | 1,1% |
| `assumir_negocio` | evento | 1,1% |
| `voltar_com_o_ex` | npc | 1,1% |
| `mae_quer_voltar_a_trabalhar` | evento | 1,0% |
| `vereador` | evento | 1,0% |
| `irmaos_brigam` | evento | 1,0% |
| `oitocentas_cadeiras` | evento | 1,0% |
| `o_primeiro_neto` | evento | 1,0% |
| `a_conversa_que_faltava` | npc | 1,0% |
| `vontade_festa_de_80` | npc | 1,0% |
| `reajuste_dos_servidores` | evento | 1,0% |
| `emprestimo_de_volta` | evento | 1,0% |
| `as_bodas` | evento | 1,0% |
| `faculdade_depois_dos_60` | npc | 1,0% |
| `estrutura_parada` | evento | 1,0% |
| `o_irmao_viu` | npc | 0,9% |
| `a_conta_da_van` | evento | 0,9% |
| `gorjeta_boa` | evento | 0,9% |
| `padrao_aperta` | evento | 0,9% |
| `apresentacao_para_a_diretoria` | evento | 0,9% |
| `convite_do_partido` | evento | 0,9% |
| `fila_do_emprego` | evento | 0,9% |
| `ex_casou` | npc | 0,9% |
| `reforma_sem_fim` | evento | 0,9% |
| `a_assinatura_na_receita` | evento | 0,9% |
| `dizimo` | evento | 0,9% |
| `pix_para_a_cidade` | jogada | 0,9% |
| `foto_de_campanha` | evento | 0,9% |
| `saudade_de_la` | evento | 0,9% |
| `governo_que_voce_elegeu_frente_popular` | evento | 0,9% |
| `queda_do_cargo` | evento | 0,9% |
| `nao_para_quieto` | evento | 0,9% |
| `visitar_de_longe` | acao | 0,9% |
| `estatua_derrubada` | evento | 0,9% |
| `aposentado_quer_ajudar_na_empresa` | npc | 0,9% |
| `importado_ficou_caro` | evento | 0,9% |
| `preco_do_pao` | evento | 0,9% |
| `setor_afundou` | evento | 0,9% |
| `colega_cobre_voce` | npc | 0,9% |
| `amor_quer_mudar_de_carreira` | npc | 0,9% |
| `aniversario_de_gemeos` | evento | 0,8% |
| `salario_parcelado` | evento | 0,8% |
| `pai_namorando_de_novo` | npc | 0,8% |
| `sair_de_casa_cedo` | evento | 0,8% |
| `solucao_inesperada` | evento | 0,8% |
| `bolsa_de_iniciacao` | evento | 0,8% |
| `amigo_sumiu_e_voltou` | npc | 0,8% |
| `a_empresa_sem_voce` | evento | 0,8% |
| `o_guiche_fechado` | evento | 0,8% |
| `a_pasta_dos_filhos` | evento | 0,8% |
| `frete_sumiu` | evento | 0,8% |
| `compativel_para_medula` | evento | 0,8% |
| `rodada_grande` | evento | 0,8% |
| `ferias_com_a_familia_do_amor` | npc | 0,8% |
| `casamento_dos_outros` | evento | 0,7% |
| `greve_da_federal` | evento | 0,7% |
| `ano_de_prejuizo` | evento | 0,7% |
| `ex_saudade_de_quem_foi` | evento | 0,7% |
| `acampamento_na_porta` | evento | 0,7% |
| `obra_do_predio` | evento | 0,7% |
| `acordo_abriu_mercado` | evento | 0,7% |
| `o_recall` | evento | 0,7% |
| `renegociar_divida` | evento | 0,7% |
| `o_ponto_com_rampa` | evento | 0,7% |
| `tocar_o_negocio` | acao | 0,7% |
| `mais_uma_mudanca` | evento | 0,7% |
| `a_convocacao` | evento | 0,7% |
| `a_licitacao` | evento | 0,7% |
| `o_mural_do_boton` | evento | 0,7% |
| `chefe_amigo` | evento | 0,7% |
| `formatura_tardia` | evento | 0,7% |
| `depois_do_calote` | evento | 0,7% |
| `a_maquina_parou` | evento | 0,7% |
| `happy_hour` | acao | 0,7% |
| `briga_por_heranca` | evento | 0,7% |
| `plano_de_saude_subiu` | evento | 0,7% |
| `carona_de_madrugada` | npc | 0,7% |
| `reencontro_paixao` | evento | 0,7% |
| `o_ex_quer_um_cafe` | npc | 0,7% |
| `o_conselho_te_chama` | evento | 0,7% |
| `a_medida_da_sirene` | evento | 0,6% |
| `ainda_mora_com_pais` | evento | 0,6% |
| `mesa_cheia` | evento | 0,6% |
| `a_auditoria` | evento | 0,6% |
| `feirao_limpa_nome` | evento | 0,6% |
| `gravidez_surpresa` | npc | 0,6% |
| `irmao_aposentou` | evento | 0,6% |
| `quem_achou_o_tesouro` | evento | 0,6% |
| `cara_de_comercial` | evento | 0,6% |
| `a_medida_das_arvores` | evento | 0,6% |
| `cancelado` | evento | 0,6% |
| `safra_da_fazenda` | evento | 0,6% |
| `bodas_de_prata` | evento | 0,6% |
| `lesao_grave` | evento | 0,6% |
| `bancar_presidente` | jogada | 0,6% |
| `set_de_gravacao` | evento | 0,6% |
| `vida_depois_da_condenacao` | evento | 0,6% |
| `ex_liga_de_madrugada` | npc | 0,6% |
| `cobranca_do_filho` | npc | 0,6% |
| `a_cobranca_da_escola` | evento | 0,6% |
| `trator_aos_dez` | evento | 0,6% |
| `quinze_de_quinze` | evento | 0,5% |
| `ocorrencia_perigosa` | evento | 0,5% |
| `hit_viral` | evento | 0,5% |
| `time_a_venda` | evento | 0,5% |
| `papel_da_vida` | evento | 0,5% |
| `filho_parou_de_contar` | npc | 0,5% |
| `dez_anos_de_empresa` | evento | 0,5% |
| `governo_que_voce_elegeu_centrao` | evento | 0,5% |
| `ajudar_com_a_casa` | acao | 0,5% |
| `fundacao` | jogada | 0,5% |
| `tradutor_da_familia` | evento | 0,5% |
| `noite_de_corridas` | evento | 0,5% |
| `familia_descobre_o_testamento` | evento | 0,5% |
| `a_medida_da_escola` | evento | 0,5% |
| `volta_terra` | evento | 0,5% |
| `cobranca_no_telefone` | evento | 0,5% |
| `rua_contra_a_taxa_da_coroa` | evento | 0,5% |
| `montadora_vai_fechar` | evento | 0,5% |
| `a_medida_das_visitas` | evento | 0,5% |
| `a_medida_da_agua` | evento | 0,5% |
| `protesto_na_avenida` | evento | 0,5% |
| `guerra_na_escola` | evento | 0,5% |
| `desfile_de_sete_de_setembro` | evento | 0,5% |
| `proposta_da_europa` | evento | 0,5% |
| `dolar_virou_salario` | evento | 0,5% |
| `guerra_comercial` | evento | 0,5% |
| `favor_do_presidente` | evento | 0,5% |
| `desfile_das_campeas` | evento | 0,5% |
| `ex_internado` | evento | 0,4% |
| `ex_cobra` | npc | 0,4% |
| `construtora_quebrou` | evento | 0,4% |
| `bola_autografada` | evento | 0,4% |
| `ameaca_de_sancao` | evento | 0,4% |
| `segundo_carro` | evento | 0,4% |
| `lista_dos_mais_ricos` | evento | 0,4% |
| `black_friday` | evento | 0,4% |
| `jantar_esfriou` | npc | 0,4% |
| `racionamento` | evento | 0,4% |
| `paparazzi` | evento | 0,4% |
| `fim_de_semana_no_sitio` | evento | 0,4% |
| `planilha_das_dividas` | evento | 0,4% |
| `a_primeira_frase` | evento | 0,4% |
| `recaida_cigarro` | evento | 0,4% |
| `amigo_ficou_rico` | npc | 0,4% |
| `teste_por_indicacao` | evento | 0,4% |
| `feriado_na_praia` | evento | 0,4% |
| `reconciliacao` | npc | 0,4% |
| `fazer_as_pazes` | acao | 0,4% |
| `a_volta_do_carrinho` | evento | 0,4% |
| `filho_distante` | npc | 0,4% |
| `o_dia_do_sonho_presidencia` | evento | 0,4% |
| `holding_da_familia` | evento | 0,4% |
| `doar_em_vida` | evento | 0,4% |
| `rebaixamento` | evento | 0,4% |
| `noite_da_apuracao` | evento | 0,4% |
| `obra_parada` | evento | 0,4% |
| `contrato_publicitario` | evento | 0,4% |
| `governo_que_voce_elegeu_bloco_liberal` | evento | 0,4% |
| `governo_que_voce_elegeu_corrente_verde` | evento | 0,4% |
| `governo_que_voce_elegeu_alianca_da_ordem` | evento | 0,4% |
| `quem_cuida_de_quem_cuida` | evento | 0,4% |
| `tomar_o_poder` | jogada | 0,4% |
| `o_caso_vem_a_tona` | evento | 0,4% |
| `a_conta_da_coroa` | evento | 0,4% |
| `pedreiro_vale_ouro` | evento | 0,4% |
| `infancia_no_palacio` | evento | 0,4% |
| `filho_briga_na_escola` | npc | 0,3% |
| `apartamento_de_presente` | evento | 0,3% |
| `proposta_pelo_negocio` | evento | 0,3% |
| `startup_dos_ex_funcionarios` | evento | 0,3% |
| `o_preco_remarcado` | evento | 0,3% |
| `concorrente_nova` | evento | 0,3% |
| `intercambio` | evento | 0,3% |
| `emprego_negocios` | evento | 0,3% |
| `emprego_artes` | evento | 0,3% |
| `filho_quer_trabalhar_na_empresa` | npc | 0,3% |
| `o_bicho_herdeiro` | evento | 0,3% |
| `a_baba_foi_embora` | evento | 0,3% |
| `a_capa_da_revista` | evento | 0,3% |
| `calote_no_noticiario` | evento | 0,3% |
| `o_dia_do_sonho_imperio` | evento | 0,3% |
| `reencontro_amigo_brigado` | evento | 0,3% |
| `cozinha_da_fundacao` | evento | 0,3% |
| `a_seguranca_da_lista` | evento | 0,3% |
| `quartel_sem_verba` | evento | 0,3% |
| `treinar_no_clube` | acao | 0,3% |
| `lembranca_primeiro_amor` | evento | 0,3% |
| `filial_fechando` | evento | 0,3% |
| `quebra_de_safra` | evento | 0,3% |
| `mordomias_reais` | evento | 0,3% |
| `briga_de_casal` | npc | 0,3% |
| `homenagem_no_trabalho` | evento | 0,3% |
| `desabafar_o_caso` | acao | 0,3% |
| `mestrado_fora` | evento | 0,3% |
| `o_primeiro_bilhao` | evento | 0,3% |
| `netos_nas_ferias` | evento | 0,3% |
| `amor_desconfia` | npc | 0,3% |
| `onde_os_minutos_se_perdiam` | evento | 0,3% |
| `o_seu_sonho_nas_maos` | evento | 0,3% |
| `renegociar_cartao` | acao | 0,3% |
| `layoff_por_email` | evento | 0,3% |
| `acoes_da_startup` | evento | 0,3% |
| `segredo_de_familia` | npc | 0,3% |
| `critico_no_salao` | evento | 0,3% |
| `a_parcela_do_banco` | evento | 0,3% |
| `carro_de_luxo_na_rua` | evento | 0,3% |
| `cavalo_campeao` | evento | 0,3% |
| `o_diploma_de_um_lado_so` | evento | 0,3% |
| `o_laboratorio_apaga_a_luz` | evento | 0,3% |
| `despejo` | evento | 0,3% |
| `a_escola_de_novo` | evento | 0,3% |
| `assinatura_real` | evento | 0,3% |
| `turne_nacional` | evento | 0,3% |
| `ministro_pede_ajuste` | evento | 0,3% |
| `festa_de_80` | acao | 0,3% |
| `convite_para_o_palco_grande` | evento | 0,3% |
| `picadeiro` | evento | 0,3% |
| `acusado_de_nepotismo` | evento | 0,3% |
| `robos_na_fabrica` | evento | 0,3% |
| `vaga_na_empresa_dele` | npc | 0,3% |
| `concorrente_quebrou` | evento | 0,3% |
| `governo_que_voce_elegeu_coalizao_dos_costumes` | evento | 0,3% |
| `divida_publica_assusta` | evento | 0,3% |
| `o_rival_quer_comprar` | npc | 0,3% |
| `transito_de_sp` | evento | 0,2% |
| `o_mais_rico_quer_a_sua_empresa` | evento | 0,2% |
| `proposta_em_dolar` | evento | 0,2% |
| `greve_geral` | evento | 0,2% |
| `burnout` | evento | 0,2% |
| `choque_de_culturas` | evento | 0,2% |
| `aluguel_com_nome_sujo` | evento | 0,2% |
| `jubileu` | evento | 0,2% |
| `aluno_impossivel` | evento | 0,2% |
| `juros_altos_na_fatura` | evento | 0,2% |
| `aperto_do_mes` | evento | 0,2% |
| `livro_viralizou` | evento | 0,2% |
| `obra_atrasada` | evento | 0,2% |
| `edital_da_ciencia` | evento | 0,2% |
| `internato_real` | evento | 0,2% |
| `deploy_de_sexta` | evento | 0,2% |
| `final_da_copa` | evento | 0,2% |
| `promocao_em_outra_cidade` | evento | 0,2% |
| `exportacao_bate_recorde` | evento | 0,2% |
| `regra_sob_medida` | evento | 0,2% |
| `amor_quadro_de_tarefas` | npc | 0,2% |
| `segunda_chance` | npc | 0,2% |
| `confessar_a_divida` | acao | 0,2% |
| `carro_de_presente` | evento | 0,2% |
| `vendas_recorde` | evento | 0,2% |
| `etiqueta_real` | evento | 0,2% |
| `pane_no_voo` | evento | 0,2% |
| `filho_convocado` | evento | 0,2% |
| `emprego_engenharia` | evento | 0,2% |
| `royalties_secaram` | evento | 0,2% |
| `peneira_do_sobrenome` | evento | 0,2% |
| `circo_vai_embora` | evento | 0,2% |
| `fronteira_fechada` | evento | 0,2% |
| `decreto_da_economia` | evento | 0,2% |
| `ferias_coletivas` | evento | 0,2% |
| `filho_quer_capital` | npc | 0,2% |
| `trazer_a_copa` | jogada | 0,2% |
| `cura_de_doenca` | jogada | 0,2% |
| `presidente_pediu_as_contas` | evento | 0,2% |
| `sancao_parou_o_porto` | evento | 0,2% |
| `violencia_vira_manchete` | evento | 0,2% |
| `confessar_o_caso` | acao | 0,2% |
| `a_divida_vem_a_tona` | evento | 0,2% |
| `estagio_do_pai` | evento | 0,2% |
| `vaga_no_agro` | evento | 0,2% |
| `filho_apresenta_namoro` | npc | 0,2% |
| `general_ambicioso` | evento | 0,2% |
| `fabrica_de_municao` | evento | 0,2% |
| `os_dois_lados` | evento | 0,2% |
| `resultado_da_pesquisa` | evento | 0,2% |
| `a_lingua_de_novo` | evento | 0,2% |
| `caixa_sobrando` | evento | 0,2% |
| `cargo_no_gabinete` | evento | 0,2% |
| `naturalizacao` | evento | 0,2% |
| `a_impressora_ligada` | evento | 0,2% |
| `cliente_duvidoso` | evento | 0,2% |
| `safra_ou_geada` | evento | 0,2% |
| `escandalo_do_lobby` | evento | 0,2% |
| `negocio_em_crise` | evento | 0,1% |
| `concurso_em_brasilia` | evento | 0,1% |
| `os_onibus_de_novo` | evento | 0,1% |
| `as_casas_de_novo` | evento | 0,1% |
| `celular_dos_pais` | npc | 0,1% |
| `filho_quer_curso_caro` | npc | 0,1% |
| `cliente_preso` | evento | 0,1% |
| `faltou_gente` | evento | 0,1% |
| `a_opa_da_rival` | evento | 0,1% |
| `padrinho_casamento` | npc | 0,1% |
| `cobrar_divida` | acao | 0,1% |
| `devedor_some` | npc | 0,1% |
| `o_veterano` | evento | 0,1% |
| `o_neto_no_fim_de_semana` | evento | 0,1% |
| `a_janela_da_sala` | evento | 0,1% |
| `aluguel_caro` | evento | 0,1% |
| `as_arvores_de_novo` | evento | 0,1% |
| `assumir_a_fazenda` | evento | 0,1% |
| `governo_que_voce_elegeu_bloco_do_trabalho` | evento | 0,1% |
| `o_cartel_vazou` | evento | 0,1% |
| `filho_adolescente_porta` | npc | 0,1% |
| `irmao_separou` | npc | 0,1% |
| `chefe_magoado_cobra` | npc | 0,1% |
| `as_visitas_de_novo` | evento | 0,1% |
| `protesto_na_praca` | evento | 0,1% |
| `operacao_no_gabinete` | evento | 0,1% |
| `pais_envelhecem` | npc | 0,1% |
| `filho_planilha_da_velhice` | npc | 0,1% |
| `chefe_elogia` | npc | 0,1% |
| `contaram_do_caso` | evento | 0,1% |
| `ex_aluno` | evento | 0,1% |
| `a_agua_de_novo` | evento | 0,1% |
| `cliente_perdeu_tudo` | evento | 0,1% |
| `oposicao_na_tv` | evento | 0,1% |
| `pais_aposentados` | npc | 0,1% |
| `a_ultima_vaga` | evento | 0,1% |
| `a_moradora_e_o_robo` | evento | 0,1% |
| `contaram_da_festa` | evento | 0,1% |
| `vestibular_preparado` | evento | 0,1% |
| `bonus_do_banco` | evento | 0,1% |
| `a_copa_chegou` | evento | 0,1% |
| `sequestro_frustrado` | evento | 0,1% |
| `plantao_que_nao_acaba` | evento | 0,1% |
| `caso_do_poderoso` | evento | 0,1% |
| `helicoptero_no_teto` | evento | 0,1% |
| `crise_internacional` | evento | 0,1% |
| `filho_foi_embora` | npc | 0,1% |
| `tentar_a_vida_na_europa` | evento | 0,1% |
| `a_avenida_com_o_seu_nome` | evento | 0,1% |
| `imposto_do_ano` | evento | 0,1% |
| `mansao_vazia` | evento | 0,1% |
| `filho_hamburgueria` | npc | 0,1% |
| `proposta_remota` | evento | 0,1% |
| `safra_recorde` | evento | 0,1% |
| `turno_extra_na_fabrica` | evento | 0,1% |
| `programa_espacial` | jogada | 0,1% |
| `nova_tentativa_da_pesquisa` | evento | 0,1% |
| `conselho_dos_generais` | evento | 0,1% |
| `leilao_da_obra` | evento | 0,1% |
| `o_preco_do_imperio` | evento | 0,1% |
| `bolsa_na_faculdade` | evento | 0,1% |
| `zona_franca` | evento | 0,1% |
| `giz_do_proprio_bolso` | evento | 0,1% |
| `clientes_em_panico` | evento | 0,1% |
| `hospital_da_fundacao` | evento | 0,1% |
| `convite_para_ministro` | evento | 0,1% |
| `quem_manda_se_voce_faltar` | evento | 0,1% |
| `o_ministro_liga` | evento | 0,1% |
| `anos_depois_do_poder` | evento | 0,1% |
| `tribunal_internacional` | evento | 0,1% |
| `a_opa_do_fundo` | evento | 0,1% |
| `ficar_no_poder` | jogada | 0,1% |
| `parcela_da_tv` | npc | 0,1% |
| `filho_pede_ajuda` | npc | 0,1% |
| `amor_sempre_trabalhando` | npc | 0,1% |
| `amor_vai_embora` | npc | 0,1% |
| `o_neto_pergunta_do_sonho` | evento | 0,1% |
| `lancamento` | evento | 0,1% |
| `elefante_branco` | evento | 0,1% |
| `patente_da_cura` | evento | 0,1% |
| `rival_bilionario` | evento | 0,1% |
| `a_sirene_de_novo` | evento | 0,1% |
| `paciente_famoso` | evento | 0,1% |
| `fa_obcecado` | evento | 0,1% |
| `o_processo_da_marca` | npc | 0,1% |
| `caramelo_envelhece` | npc | 0,1% |
| `cofrinho_cheio` | evento | 0,1% |
| `cursinho_paga_bem` | evento | 0,1% |
| `taxar_grandes_fortunas` | evento | 0,1% |
| `herdeiros_de_olho` | evento | 0,1% |
| `rua_com_seu_nome` | evento | 0,1% |
| `escola_militar` | evento | 0,1% |
| `vista_da_cobertura` | evento | 0,1% |
| `bonanca_no_governo` | evento | 0,1% |
| `chantagem_do_caso` | npc | 0,1% |
| `a_promessa_cobrada` | evento | 0,1% |
| `negocio_da_familia_quebra` | evento | 0,1% |
| `ex_aluna_da_fundacao` | evento | 0,1% |
| `cpi_da_campanha` | evento | 0,1% |
| `asteroide_com_seu_nome` | evento | 0,1% |
| `receita_no_seu_pe` | evento | 0,1% |
| `o_logo_no_aeroporto` | evento | 0,1% |
| `sucessao_na_empresa` | evento | 0,1% |
| `conselho_quer_ceo` | evento | 0,1% |
| `greve_do_piso` | evento | 0,1% |
| `receita_recorde` | evento | 0,1% |
| `vida_depois_da_coroa` | evento | 0,1% |
| `ilha_particular` | evento | 0,1% |
| `importado_invadiu` | evento | 0,1% |
| `as_criancas_perguntam` | npc | 0,0% |
| `floresta_invadida` | evento | 0,0% |
| `abrir_capital` | evento | 0,0% |
| `subsidiaria_esquecida` | evento | 0,0% |
| `oferta_pela_subsidiaria` | evento | 0,0% |
| `grupo_na_capa` | evento | 0,0% |
| `cobrir_a_tatuagem` | evento | 0,0% |
| `casamento_real` | evento | 0,0% |
| `conta_na_suica` | evento | 0,0% |
| `eleicao_de_fachada` | evento | 0,0% |
| `guerra_de_precos` | evento | 0,0% |
| `fim_carreira` | evento | 0,0% |
| `filho_missao` | npc | 0,0% |
| `a_placa_ou_a_bolsa` | evento | 0,0% |
| `contaram_da_divida` | evento | 0,0% |
| `fundacao_premio` | evento | 0,0% |
| `acionistas_furiosos` | evento | 0,0% |
| `fusao_de_iguais` | evento | 0,0% |
| `a_empresa_anda_sozinha` | evento | 0,0% |
| `o_sindicato_dos_dez_mil` | evento | 0,0% |
| `paparazzi_real` | evento | 0,0% |
| `o_credito_sumiu` | evento | 0,0% |
| `shopping_lotado` | evento | 0,0% |
| `festa_no_iate` | evento | 0,0% |
| `dono_do_clube` | evento | 0,0% |
| `salvar_o_pais` | jogada | 0,0% |
| `segundo_foguete` | evento | 0,0% |
| `documentario` | evento | 0,0% |
| `carta_branca` | evento | 0,0% |
| `jatinho_para_onde` | evento | 0,0% |
| `cade_investiga` | evento | 0,0% |
| `jornal_e_o_aliado` | evento | 0,0% |
| `restaurar_a_monarquia` | jogada | 0,0% |
| `fundar_uma_cidade` | jogada | 0,0% |
| `comprar_a_estatal` | jogada | 0,0% |
| `apagao` | evento | 0,0% |
| `dono_do_brasil` | evento | 0,0% |
| `capa_de_revista` | evento | 0,0% |
| `conglomerado_com_desconto` | evento | 0,0% |
| `a_ilha_cresceu` | evento | 0,0% |
| `barco_de_mudanca` | evento | 0,0% |
| `o_bocejo_no_fim` | evento | 0,0% |
| `ate_dar_o_ponto` | evento | 0,0% |
| `quem_aprendeu_ensina` | evento | 0,0% |
| `a_pasta_do_sonho` | evento | 0,0% |
| `peso_do_sobrenome` | evento | 0,0% |
| `pai_rico_filho_nobre_neto_pobre` | evento | 0,0% |
| `carta_na_gaveta` | evento | 0,0% |
| `fundar_um_pais` | jogada | 0,0% |
| `colonia_em_marte` | jogada | 0,0% |
| `rumo_a_lua` | evento | 0,0% |
| `inauguracao_da_cidade` | evento | 0,0% |
| `os_bancos_pagam` | evento | 0,0% |
| `chegada_em_marte` | evento | 0,0% |
| `desvio_na_fundacao` | evento | 0,0% |
| `cidade_alagou` | evento | 0,0% |
| `prefeito_da_cidade_nova` | evento | 0,0% |
| `boicote_ao_traidor` | evento | 0,0% |
| `onu_nao_reconhece` | evento | 0,0% |
| `greve_na_ilha` | evento | 0,0% |
| `memorial_da_missao` | evento | 0,0% |
| `mensagem_de_marte` | evento | 0,0% |
| `o_grupo_no_pib` | evento | 0,0% |
| `primeiro_balanco_na_bolsa` | evento | 0,0% |

</details>

## Qualidades

- **Ganhas na simulação (de quem joga):** 258 · **mudaram algo em pelo menos uma vida:** 258
- **Qualidades que nunca dispararam nada:** `cidade_em_obras`

## Distribuições

**Idade de morte** — média 70,9 · p10 55 · p25 62 · mediana 71 · p75 80 · p90 88

```
até 19                                        0,3%
20–29                                         0,4%
30–39          █                              0,6%
40–49          ███                            3,3%
50–59          ██████████████                 13,6%
60–69          ██████████████████████████████ 28,3%
70–79          ████████████████████████████   26,5%
80–89          █████████████████████          19,4%
90–99          ███████                        6,9%
100+           █                              0,7%
```

**Patrimônio ao morrer** (reais de hoje) — p10 R$ 205 mil · p25 R$ 685 mil · mediana R$ 3,7 milhões · p75 R$ 24 milhões · p90 R$ 63 milhões

```
negativo       █                              0,8%
até 10 mil                                    0,4%
10–50 mil      █                              1,6%
50–200 mil     █████                          7,0%
200 mil–1 mi   ██████████████                 21,4%
1–5 mi         ███████████████                22,8%
5 mi+          ██████████████████████████████ 46,0%
```

**Felicidade média ao longo da vida** — p10 61 · mediana 74 · p90 86

```
até 29                                        0,0%
30–39                                         0,0%
40–49          █                              1,1%
50–59          ██████                         7,8%
60–69          ███████████████████            24,5%
70–79          ██████████████████████████████ 38,3%
80+            ██████████████████████         28,3%
```

## Estratégias

Uma estratégia fixa que vence todas as outras nos três critérios (idade, patrimônio e felicidade) significa que o jogo tem resposta certa.

| Estratégia | Idade média de morte | Patrimônio mediano | Felicidade média | Storylets por vida | Ações por vida | Com causa | Vidas com 3 viradas | Saturação V5 |
|---|---|---|---|---|---|---|---|---|
| primeira | 66,1 | R$ 624 mil | 66,6 | 60,4 | 162,4 | 72,6 | 100% | 52% |
| cautelosa | 83,4 🏆 | R$ 30 milhões 🏆 | 75,9 | 69,7 | 179,6 | 81,9 | 100% | 52% |
| arriscada | 59,7 | R$ 3,8 milhões | 81,6 🏆 | 57,2 | 145,9 | 129,1 | 100% | 51% |
| aleatoria | 74,3 | R$ 2,1 milhões | 70,7 | 65,9 | 134,7 | 92,9 | 100% | 46% |

Nenhuma estratégia fixa vence nos três critérios.

### Causas de morte mais comuns

- 13,5% — de câncer, depois de uma luta longa e cheia de piadas ruins
- 13,3% — num hospital do SUS que fez tudo o que podia, e fez muito
- 12,2% — de um AVC, numa terça-feira sem graça
- 8,0% — de pneumonia, depois de teimar que era só uma gripe
- 6,4% — numa cirurgia simples que não foi tão simples
- 5,9% — de complicações de uma queda no banheiro
- 5,3% — de velhice, dormindo, num domingo depois do almoço
- 4,7% — em paz, no meio de uma soneca que era para ser rápida

## Como medimos

- **Saturação Vk:** das instâncias de storylet distintas apresentadas na k-ésima vida de um jogador (eventos do diretor e iniciativas de personagens; ações do jogador, linhas curtas e narrativas de regra não contam), a fração que já tinha aparecido em alguma vida anterior do mesmo jogador. Instância = storylet + papel envolvido; alternâncias de texto não contam.
- **Assinatura da vida:** origem (classe e tipo de família), classe final (6 faixas de patrimônio), carreira, estado civil, marca principal (a que mais causou eventos depois) e categoria da causa da morte. Contamos as distintas em blocos intercalados de 1.000 vidas; entre parênteses, a mesma conta sem a origem.
- **Mobilidade:** quintis da riqueza da família ao nascer × quintis do patrimônio ao morrer. Nem determinista (tudo na diagonal) nem aleatória (correlação perto de zero).
- **Mudança de estado:** atributo de quem joga que andou 0,5 ponto ou mais, patrimônio R$ 500 ou mais, renda R$ 600 por ano ou mais, qualidade ganha ou perdida, contada por entrada do livro-razão. É do jogador quando a entrada é uma escolha ou uma ação dele.
- **CPU por vida:** o tempo de uma vida (nascer, os robôs decidindo e o motor), medido numa amostra de 240 vidas rodada sozinha depois das outras. As outras rodam em 4 trabalhadores, um por núcleo, e cada vida demora mais quando elas dividem a máquina. O relatório sai igual com qualquer número de trabalhadores, menos o tempo.
- **Toques:** nascer + um por verbo da ficha (dos 18 aos 40, até dois por ano) ou pelo +1 ano + um por escolha + três por operação na folha Dinheiro (abrir, escolher, confirmar).

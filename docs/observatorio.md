# Observatório: robôs (não são jogadores)

**Estas vidas são de robôs.** Os quatro robôs do túnel (primeira opção, cautelosa, arriscada e aleatória) decidem por regras fixas: o que eles fazem mede o jogo diante dessas regras, não o comportamento de pessoas. Nenhum dado de jogador real entrou aqui.

População fixa (as mesmas sementes a cada rodada): comuns (as quatro estratégias, jogadores com quatro vidas seguidas e a memória entre elas), extremos (bilionária, trilionária, realeza e regime, com a arriscada e a cautelosa) e as dinastias da bancada (oito gerações). Para ver uma vida década a década: `npm run observatorio -- --vida=SEMENTE[:GERACAO]`.

328 vidas em 265 partidas, 21001 anos vividos, 87953 decisões e passagens de ano registradas; todas observadas comando a comando.

Cada item diz se é **fato observado** nestas vidas ou **hipótese** tirada dele, a confiança (pelo tamanho da amostra) e como reproduzir os exemplos.

## Comportamentos identificados

- **Estrategista político: 38% das vidas** · fato observado · confiança alta (n = 123)
  - probabilidade ≥ 0,6 na vida inteira em 123 de 328 vidas (média 0,45); num exemplo: 68 de 91 anos com cargo ou coroa; 18% das decisões no poder, na diplomacia e na coroa; influência política média de 54
  - Para reproduzir: comum/cautelosa, semente 11072, geração 1; trilionaria/arriscada, semente 21001, geração 1
- **Investidor: 37% das vidas** · fato observado · confiança alta (n = 120)
  - probabilidade ≥ 0,6 na vida inteira em 120 de 328 vidas (média 0,43); num exemplo: 100% do patrimônio aplicado; 11% das decisões em investimentos
  - Para reproduzir: comum/primeira, semente 10033, geração 1; comum/cautelosa, semente 11010, geração 1
- **Empreendedor: 29% das vidas** · fato observado · confiança alta (n = 96)
  - probabilidade ≥ 0,6 na vida inteira em 96 de 328 vidas (média 0,40); num exemplo: 82% do patrimônio em empresas; 33% das decisões na empresa e no grupo; 4 empresa(s)
  - Para reproduzir: comum/arriscada, semente 12001, geração 1; comum/arriscada, semente 12003, geração 1
- **Acumulador de patrimônio: 24% das vidas** · fato observado · confiança alta (n = 78)
  - probabilidade ≥ 0,6 na vida inteira em 78 de 328 vidas (média 0,39); num exemplo: está no percentil 100,0 da riqueza do país; o patrimônio cresceu 0,87 ordem(ns) de grandeza por década; o patrimônio trabalha (aplicado ou em empresas)
  - Para reproduzir: dinastia-rica-arriscada/arriscada, semente 696588854, geração 2; dinastia-bilionaria-arriscada/arriscada, semente 4055631743, geração 2
- **Generalista: 20% das vidas** · fato observado · confiança alta (n = 66)
  - probabilidade ≥ 0,6 na vida inteira em 66 de 328 vidas (média 0,36); num exemplo: áreas equilibradas (entropia 0,81; o comum é 0,75); nenhuma área passa de 24%
  - Para reproduzir: comum/aleatoria, semente 13052, geração 1; bilionaria/arriscada, semente 20005, geração 1
- **Os perfis convivem e mudam com a vida** · fato observado · confiança alta (n = 328)
  - em média 1,9 perfis fortes (≥ 0,6) por vida; o perfil mais forte troca pelo menos uma vez, entre as janelas de dez anos, em 86% das vidas
  - Para reproduzir: comum/primeira, semente 10000, geração 1; comum/primeira, semente 10001, geração 1
- **percentil da riqueza no Brasil real: 183 vidas passam do limiar extremo (0,999)** · fato observado · confiança media (n = 183)
  - o maior: 1,00; por que este limiar: o 1% e o 0,1% mais ricos da régua do lugar (lugar.ts), que anda com o PIB per capita
  - Para reproduzir: trilionaria/arriscada, semente 21000, geração 1, 2026; trilionaria/arriscada, semente 21001, geração 1, 2026; trilionaria/arriscada, semente 21002, geração 1, 2026
- **subsidiárias com uma holding: 23 vidas passam do limiar extremo (8)** · fato observado · confiança baixa (n = 23)
  - o maior: 23,0; por que este limiar: um grupo de verdade, com camadas; oito ou mais é um conglomerado que só se governa delegando
  - Para reproduzir: realeza/arriscada, semente 22001, geração 1, 2084; dinastia-media-arriscada/arriscada, semente 2128864878, geração 6, 2202; dinastia-media-arriscada/arriscada, semente 250288282, geração 7, 2273
- **anos com cargo de governo nacional, coroa ou regime: 56 vidas passam do limiar extremo (12)** · fato observado · confiança media (n = 56)
  - o maior: 90,0; por que este limiar: um mandato inteiro; doze anos é o poder que fica
  - Para reproduzir: regime/cautelosa, semente 23503, geração 1, 2026; regime/cautelosa, semente 23505, geração 1, 2026; regime/cautelosa, semente 23501, geração 1, 2026
- **geração que ainda começa entre os 1% mais ricos: 35 vidas passam do limiar extremo (5)** · fato observado · confiança media (n = 35)
  - o maior: 8,00; por que este limiar: a riqueza que atravessa três gerações já é rara; cinco é uma casa
  - Para reproduzir: dinastia-rica-arriscada/arriscada, semente 2861558263, geração 8, 2312; dinastia-rica-cautelosa/cautelosa, semente 609322372, geração 8, 2295; dinastia-bilionaria-arriscada/arriscada, semente 4081167103, geração 8, 2298
- **gerações da família: 9 vidas passam do limiar extremo (8)** · fato observado · confiança baixa (n = 9)
  - o maior: 8,00; por que este limiar: quatro gerações passam de um século; oito, de dois
  - Para reproduzir: dinastia-rica-arriscada/arriscada, semente 2861558263, geração 8, 2312; dinastia-rica-cautelosa/cautelosa, semente 609322372, geração 8, 2295; dinastia-bilionaria-arriscada/arriscada, semente 4081167103, geração 8, 2298
- **áreas do jogo usadas na vida: 48 vidas passam do limiar extremo (0,85)** · fato observado · confiança media (n = 48)
  - o maior: 0,950; por que este limiar: quem toca mais de 70% das áreas já viu quase tudo o que o jogo oferece
  - Para reproduzir: trilionaria/arriscada, semente 21001, geração 1, 2096; trilionaria/arriscada, semente 21006, geração 1, 2088; realeza/arriscada, semente 22000, geração 1, 2107

| Perfil | Vidas com probabilidade ≥ 0,6 | Probabilidade média |
|---|---|---|
| Empreendedor | 96 (29%) | 0,40 |
| Investidor | 120 (37%) | 0,43 |
| Industrialista | 41 (13%) | 0,16 |
| Estrategista político | 123 (38%) | 0,45 |
| Construtor de dinastias | 43 (13%) | 0,23 |
| Acumulador de patrimônio | 78 (24%) | 0,39 |
| Filantropo | 0 (0%) | 0,08 |
| Explorador | 53 (16%) | 0,23 |
| Generalista | 66 (20%) | 0,36 |
| Orientado à sobrevivência | 9 (3%) | 0,16 |

## Estratégias dominantes

- **Riqueza principalmente em empresas** · fato observado · confiança media (n = 70)
  - 70 vidas; o patrimônio cresce 0,13 ordens de grandeza por década na mediana (p90 0,40); felicidade média 84
  - Para reproduzir: comum/cautelosa, semente 11103, geração 1; comum/arriscada, semente 12001, geração 1
- **Riqueza principalmente em aplicações financeiras** · fato observado · confiança alta (n = 156)
  - 156 vidas; o patrimônio cresce 0,09 ordens de grandeza por década na mediana (p90 0,30); felicidade média 76
  - Para reproduzir: comum/primeira, semente 10000, geração 1; comum/primeira, semente 10001, geração 1
- **Riqueza principalmente em dinheiro parado na conta** · fato observado · confiança media (n = 30)
  - 30 vidas; o patrimônio cresce 0,06 ordens de grandeza por década na mediana (p90 0,18); felicidade média 70
  - Para reproduzir: comum/primeira, semente 10002, geração 1; comum/primeira, semente 10003, geração 1
- **Riqueza principalmente em imóveis e bens** · fato observado · confiança media (n = 60)
  - 60 vidas; o patrimônio cresce 0,05 ordens de grandeza por década na mediana (p90 0,18); felicidade média 77
  - Para reproduzir: comum/cautelosa, semente 11001, geração 1; comum/cautelosa, semente 11012, geração 1
- **19 eventos têm uma opção escolhida em 95% ou mais das vezes** · fato observado · confiança baixa (n = 19)
  - os mais frequentes: festa_vazou (86×), preco_do_pao (48×), oitocentas_cadeiras (47×), o_barco_de_papel (43×), ciumes_do_irmao (41×), a_vigesima_quinta_hora (39×). Com robôs, isso mede a regra de decisão deles, não o conteúdo: é preciso olhar a escolha de pessoas
  - Para reproduzir: comum/aleatoria, semente 13052, geração 1; comum/aleatoria, semente 13052, geração 1

## Sistemas mais utilizados

- **dinheiro: 23% das decisões** · fato observado · confiança alta (n = 40984)
  - 40984 decisões tocaram a área, em 328 de 328 vidas
- **relacoes: 16% das decisões** · fato observado · confiança alta (n = 27671)
  - 27671 decisões tocaram a área, em 328 de 328 vidas
- **familia: 12% das decisões** · fato observado · confiança alta (n = 21580)
  - 21580 decisões tocaram a área, em 281 de 328 vidas
- **corpo: 11% das decisões** · fato observado · confiança alta (n = 18731)
  - 18731 decisões tocaram a área, em 327 de 328 vidas
- **carreira: 7% das decisões** · fato observado · confiança alta (n = 12969)
  - 12969 decisões tocaram a área, em 327 de 328 vidas

| Área | Decisões | Vidas que usaram |
|---|---|---|
| dinheiro | 40984 | 328 (100%) |
| relacoes | 27671 | 328 (100%) |
| familia | 21580 | 281 (86%) |
| corpo | 18731 | 327 (100%) |
| carreira | 12969 | 327 (100%) |
| empresa | 11819 | 294 (90%) |
| estudo | 11172 | 327 (100%) |
| investimentos | 9090 | 305 (93%) |
| lazer | 7359 | 268 (82%) |
| dividas | 5101 | 274 (84%) |
| politica | 3635 | 307 (94%) |
| bens | 2624 | 279 (85%) |
| planos | 2244 | 326 (99%) |
| jogada | 1091 | 138 (42%) |
| diplomacia | 559 | 92 (28%) |
| grupo | 341 | 58 (18%) |
| defesa | 253 | 36 (11%) |
| filantropia | 165 | 100 (30%) |
| coroa | 118 | 54 (16%) |
| dinastia | 67 | 43 (13%) |

## Sistemas negligenciados

- **coroa: abandonada na segunda metade da vida em 75% das vidas que a usaram** · fato observado · confiança baixa (n = 24)
  - 18 de 24 vidas
- **filantropia: abandonada na segunda metade da vida em 64% das vidas que a usaram** · fato observado · confiança media (n = 44)
  - 28 de 44 vidas
- **261 de 1159 storylets não apareceram em nenhuma das 328 vidas** · fato observado · confiança media (n = 261)
  - exemplos: nao_para_quieto, a_baba_foi_embora, burnout, reencontro_paixao, pais_envelhecem, vereador, rebaixamento, fim_carreira. O túnel (10.000 vidas) é a medida de cobertura; aqui a amostra é menor

## Gargalos de progressão

- **Chegar aos 10% mais ricos partindo de baixo: 78%** · fato observado · confiança alta (n = 112)
  - 87 de 112 vidas que começaram abaixo; idade mediana ao chegar: 31
  - Para reproduzir: comum/primeira, semente 10000, geração 1; comum/primeira, semente 10001, geração 1
- **Chegar ao 1% mais rico partindo de baixo: 40%** · fato observado · confiança alta (n = 151)
  - 61 de 151 vidas que começaram abaixo; idade mediana ao chegar: 37
  - Para reproduzir: comum/primeira, semente 10021, geração 1; comum/primeira, semente 10033, geração 1
- **Chegar ao 0,1% mais rico partindo de baixo: 24%** · fato observado · confiança alta (n = 186)
  - 44 de 186 vidas que começaram abaixo; idade mediana ao chegar: 49
  - Para reproduzir: comum/cautelosa, semente 11002, geração 1; comum/cautelosa, semente 11003, geração 1
- **O lugar no país quase não muda dos 30 aos 60 em 37% das vidas** · fato observado · confiança alta (n = 230)
  - percentil da riqueza aos 60 a menos de 2 pontos do de aos 30 em 85 de 230 vidas (inclui quem já estava no topo)
  - Para reproduzir: comum/primeira, semente 10012, geração 1; comum/primeira, semente 10030, geração 1
- **A experiência se esgota (saturação ≥ 0,7 por cinco anos) em 0% das vidas** · fato observado · confiança alta (n = 328)
  - nenhuma vida esgotou

## Situações incoerentes

- **Eventos com uma opção só disponível: 0,4% das escolhas** · fato observado · confiança alta (n = 16712)
  - 61 de 16712 eventos com duas opções ou mais tinham só uma liberada; os mais frequentes: a_medida_das_casas (15), a_medida_da_lingua (13), a_medida_da_sirene (7), a_padaria_apagada (7), depois_do_calote (5). Pela regra do jogo, a opção bloqueada aparece com o motivo: isso é decisão de conteúdo, mas não é escolha
- **Quem está no 0,1% mais rico decide como gente comum: 10% das escolhas mexem em menos de 0,001% do patrimônio** · hipótese · confiança alta (n = 5493)
  - 568 de 5493 escolhas; as mais frequentes: luto (95), a_vacina_no_posto (38), namoro_esfriou (26), pisa_em_ovos (24), padrinho_do_sobrinho (24), casamento_de_fortuna (23). Pode ser vida normal (o jantar com a família), ou pode ser o conteúdo sem escala
- **O patrimônio triplica num ano sem uma decisão de quem joga do mesmo tamanho: 5 vezes** · hipótese · confiança baixa (n = 9890)
  - 5 de 9890 anos olhados (com patrimônio de dez PIBs por pessoa ou mais; a herança e o dinheiro da família ficam de fora); a causa pode ser legítima (a empresa que cresce, a bolsa) e precisa ser lida no livro
  - Para reproduzir: comum/cautelosa, semente 11033, geração 1, 2055; comum/cautelosa, semente 11090, geração 1, 2055; comum/cautelosa, semente 11100, geração 1, 2060

## Conteúdos insuficientes

- **A saturação sobe com a riqueza: 0,04 na metade de baixo, 0,24 no 0,1% mais rico** · fato observado · confiança alta (n = 5663)
  - no topo, os componentes que mais pesam: salario 0,71, consequencia 0,42, repeticao 0,22 (5663 anos de vida adulta)
- **"escala" deixa de servir: fica saturado cinco anos seguidos em 9% das vidas que chegaram ao 1% mais rico (0% das outras)** · fato observado · confiança alta (n = 232)
  - 22 de 232 vidas do topo e 0 de 96 das outras; poucos dos storylets elegíveis mexem em 1% do patrimônio ou mais
  - Para reproduzir: comum/cautelosa, semente 11000, geração 1, 2102; comum/cautelosa, semente 11002, geração 1, 2099; comum/cautelosa, semente 11003, geração 1, 2101
- **"concorrencia" deixa de servir: fica saturado cinco anos seguidos em 3% das vidas que chegaram ao 1% mais rico (1% das outras)** · fato observado · confiança alta (n = 232)
  - 8 de 232 vidas do topo e 1 de 96 das outras; as concorrentes ficaram pequenas diante do grupo
  - Para reproduzir: comum/arriscada, semente 12003, geração 1, 2064; comum/arriscada, semente 12033, geração 1, 2088; comum/aleatoria, semente 13073, geração 1, 2086
- **"objetivos" deixa de servir: fica saturado cinco anos seguidos em 33% das vidas que chegaram ao 1% mais rico (2% das outras)** · fato observado · confiança alta (n = 232)
  - 76 de 232 vidas do topo e 2 de 96 das outras; há poucos planos e sonhos de pé ou por começar
  - Para reproduzir: comum/cautelosa, semente 11000, geração 1, 2102; comum/cautelosa, semente 11001, geração 1, 2102; comum/cautelosa, semente 11002, geração 1, 2102
- **"repeticao" deixa de servir: fica saturado cinco anos seguidos em 6% das vidas que chegaram ao 1% mais rico (1% das outras)** · fato observado · confiança alta (n = 232)
  - 15 de 232 vidas do topo e 1 de 96 das outras; os storylets que aparecem já tinham aparecido antes
  - Para reproduzir: comum/cautelosa, semente 11013, geração 1, 2097; comum/cautelosa, semente 11023, geração 1, 2096; comum/cautelosa, semente 11043, geração 1, 2094
- **"consequencia" deixa de servir: fica saturado cinco anos seguidos em 70% das vidas que chegaram ao 1% mais rico (8% das outras)** · fato observado · confiança alta (n = 232)
  - 162 de 232 vidas do topo e 8 de 96 das outras; as decisões grandes mexem em menos de 0,1% do patrimônio
  - Para reproduzir: comum/primeira, semente 10070, geração 1, 2096; comum/cautelosa, semente 11000, geração 1, 2066; comum/cautelosa, semente 11001, geração 1, 2066
- **"salario" deixa de servir: fica saturado cinco anos seguidos em 53% das vidas que chegaram ao 1% mais rico (4% das outras)** · fato observado · confiança alta (n = 232)
  - 122 de 232 vidas do topo e 4 de 96 das outras; o salário de uma carreira inteira é pouco diante do patrimônio
  - Para reproduzir: comum/primeira, semente 10003, geração 1, 2075; comum/primeira, semente 10031, geração 1, 2067; comum/primeira, semente 10032, geração 1, 2064

| Faixa da riqueza (vida adulta) | Anos | Saturação | escala | investimento | concorrencia | objetivos | repeticao | consequencia | salario |
|---|---|---|---|---|---|---|---|---|---|
| metade de baixo | 730 | 0,04 | 0,00 | 0,00 | 0,02 | 0,01 | 0,20 | 0,01 | 0,00 |
| percentil 50 a 90 | 2628 | 0,04 | 0,00 | 0,00 | 0,02 | 0,01 | 0,18 | 0,02 | 0,02 |
| percentil 90 a 99 | 2562 | 0,06 | 0,02 | 0,00 | 0,02 | 0,02 | 0,18 | 0,20 | 0,06 |
| 1% mais rico (99 a 99,9) | 2738 | 0,19 | 0,24 | 0,00 | 0,06 | 0,11 | 0,25 | 0,51 | 0,15 |
| 0,1% mais rico | 5663 | 0,24 | 0,10 | 0,00 | 0,05 | 0,12 | 0,22 | 0,42 | 0,71 |

## Anomalias econômicas

- **patrimônio sobre o PIB: 38 vidas passam do limiar extremo (0,01)** · fato observado · confiança media (n = 38)
  - o maior: 1,07; por que este limiar: 0,1% do PIB é a fortuna das maiores famílias do país; 1% é a do mais rico do mundo diante do PIB dos Estados Unidos
  - Para reproduzir: trilionaria/cautelosa, semente 21502, geração 1, 2057; trilionaria/cautelosa, semente 21504, geração 1, 2056; trilionaria/cautelosa, semente 21501, geração 1, 2067
- **valor adicionado do grupo em % do PIB: 15 vidas passam do limiar extremo (2)** · fato observado · confiança baixa (n = 15)
  - o maior: 13,9; por que este limiar: meio ponto do PIB é uma das maiores empresas do país; dois pontos, a maior de todas
  - Para reproduzir: dinastia-media-arriscada/arriscada, semente 3416423700, geração 8, 2307; dinastia-regime-arriscada/arriscada, semente 400218604, geração 8, 2305; dinastia-regime-arriscada/arriscada, semente 1399140786, geração 7, 2267
- **maior fatia de um mercado do Brasil: 18 vidas passam do limiar extremo (0,5)** · fato observado · confiança baixa (n = 18)
  - o maior: 1,00; por que este limiar: um quarto de um mercado já passa pelo Cade; metade é domínio
  - Para reproduzir: dinastia-media-arriscada/arriscada, semente 250288282, geração 7, 2273; trilionaria/arriscada, semente 21004, geração 1, 2086; dinastia-regime-arriscada/arriscada, semente 400218604, geração 8, 2305
- **quantas vezes o patrimônio cresceu numa década: 1 vidas passam do limiar extremo (10000)** · fato observado · confiança baixa (n = 1)
  - o maior: 10,6 mil; por que este limiar: cem vezes em dez anos, sem contar herança, é o que só uma empresa ou uma jogada dá; dez mil pede que se leia o livro (a jogada certa ou um defeito). O dinheiro que entrou na década veio sobretudo de: tesouro (em 1 de 1 vidas; num exemplo, R$ 28 bilhões, 100% do que entrou)
  - Para reproduzir: realeza/arriscada, semente 22007, geração 1, 2046
- **Dinheiro sem onde render: 10 anos com mais da metade do aplicado fora do que o mercado comporta** · fato observado · confiança baixa (n = 10)
  - em 1 vidas; o excedente perde a inflação (etapa 02)
  - Para reproduzir: trilionaria/cautelosa, semente 21502, geração 1, 2094; trilionaria/cautelosa, semente 21502, geração 1, 2095; trilionaria/cautelosa, semente 21502, geração 1, 2096

| Extremo | Notáveis | Extremos | Medida |
|---|---|---|---|
| riqueza_relativa | 54 | 183 | percentil da riqueza no Brasil real |
| fortuna_nacional | 29 | 38 | patrimônio sobre o PIB |
| grupo_no_pib | 9 | 15 | valor adicionado do grupo em % do PIB |
| holding_com_subsidiarias | 12 | 23 | subsidiárias com uma holding |
| concentracao_de_mercado | 5 | 18 | maior fatia de um mercado do Brasil |
| poder_politico | 13 | 56 | anos com cargo de governo nacional, coroa ou regime |
| fortuna_entre_geracoes | 15 | 35 | geração que ainda começa entre os 1% mais ricos |
| dinastia_longa | 36 | 9 | gerações da família |
| exploracao_total | 138 | 48 | áreas do jogo usadas na vida |
| crescimento_explosivo | 9 | 1 | quantas vezes o patrimônio cresceu numa década |

## Oportunidades de melhoria

- **Conteúdo para o topo: histórias e decisões com custo e risco proporcionais ao patrimônio** · hipótese · confiança alta (n = 5663)
  - a saturação do topo (0,24) passa a da metade de baixo (0,04) em 0,20; é a A-04 da etapa 01
- **Planos e sonhos para quem já chegou lá e para a velhice** · hipótese · confiança alta (n = 232)
  - "objetivos" fica saturado cinco anos seguidos em 33% das vidas que chegaram ao 1% mais rico (seção Conteúdos insuficientes)
- **Decisões do topo com efeito proporcional: as escolhas grandes de quem está no 1% mexem pouco no que ele tem** · hipótese · confiança alta (n = 232)
  - "consequencia" fica saturado cinco anos seguidos em 70% das vidas que chegaram ao 1% mais rico (seção Conteúdos insuficientes)
- **Dar à carreira de quem é rico outro peso além do salário (o poder, a influência, a fama, o legado)** · hipótese · confiança alta (n = 232)
  - "salario" fica saturado cinco anos seguidos em 53% das vidas que chegaram ao 1% mais rico (seção Conteúdos insuficientes)
- **Dar continuidade à área coroa: o que quem começa por ela encontra depois** · hipótese · confiança baixa (n = 24)
  - coroa: abandonada na segunda metade da vida em 75% das vidas que a usaram. Com robôs, pode ser a regra deles; com pessoas, seria o sinal de que a área não tem segundo ato
- **Dar continuidade à área filantropia: o que quem começa por ela encontra depois** · hipótese · confiança baixa (n = 44)
  - filantropia: abandonada na segunda metade da vida em 64% das vidas que a usaram. Com robôs, pode ser a regra deles; com pessoas, seria o sinal de que a área não tem segundo ato

## Erros encontrados

O inspetor leu cada toque e cada ano de 488 vidas (328 observadas e 160 jogadas pelo jogador neural) e procurou 22 tipos de erro. **Fato** é o que está errado em qualquer leitura; **hipótese** é o que merece um olhar.

### Fatos (2)

| O que é | Onde | Vidas | Medida | Para ver |
|---|---|---|---|---|
| A frase saiu quebrada | `jogada:mural_de_problemas: um no plural` | 1 de 488 | um no plural: “, com prêmio, e deixar qualquer uma das 1 pessoas tentar. Os diretores adoram, desde que o problema” | semente 400218604, geração 8, arriscada, 2324 |
| O toque não muda nada | `horizonte:incubar` | 1 de 488 | três vezes no mesmo ano, sem mudar nada: “Você retomou as decisões sobre novos serviços.” | semente 267145, curioso, 2053 |

### Hipóteses (18)

| O que é | Onde | Vidas | Medida | Para ver |
|---|---|---|---|---|
| Custou dinheiro sem avisar | `a_opa_do_fundo#0` | 1 de 488 | saíram 88141901276 de 841582253217: “Recomprar ações e segurar a maioria” | semente 267051, curioso, 2077 |
| A empresa recebeu muito mais do que vale | `empresa (financas)` | 1 de 488 | recebeu 43691797, valia 1538215 | semente 267061, curioso, 2081 |
| Um número ficou parado no limite | `eu.influencia` | 48 de 488 | quinze anos seguidos em 100 | semente 11072, cautelosa, 2084 |
| A mesma frase volta várias vezes | `defesa:entrega:cacas` | 13 de 488 | quatro vezes ou mais, igual: “Chegaram os caças encomendados: a Força Aérea fez um voo rasante sobre a capital, e o barulho virou assunto po” | semente 21001, arriscada, 2096 |
| O mesmo comando repetido no ano | `emprestimo` | 8 de 488 | oito vezes ou mais num ano | semente 20004, arriscada, 2084 |
| A mesma frase volta várias vezes | `regra:divida_quitada` | 6 de 488 | quatro vezes ou mais, igual: “Você pagou a última parcela do que devia a sua mãe. Vocês dois dormiram melhor naquela noite.” | semente 12001, arriscada, 2078 |
| O valor é pequeno demais para a fortuna | `filho_formatura#0` | 6 de 488 | 200000 de 1318363094627: “Pagar a festa (R$ 200 mil)” | semente 267011, curioso, 2077 |
| A mesma frase volta várias vezes | `ciclo:normal` | 4 de 488 | quatro vezes ou mais, igual: “A economia voltou ao normal, seja lá o que isso signifique. O jornal parou de usar a palavra "crise".” | semente 11001, cautelosa, 2095 |
| O valor é pequeno demais para a fortuna | `perdeu_emprego_na_crise#2` | 3 de 488 | 300000 de 3290244556465: “Emprestar um dinheiro: R$ 300 mil” | semente 267027, curioso, 2078 |
| O valor é pequeno demais para a fortuna | `amigo_em_apuros#0` | 3 de 488 | 200000 de 2696039154783: “Emprestar dinheiro: R$ 200 mil” | semente 1099592792, geração 6, arriscada, 2253 |
| A mesma frase volta várias vezes | `regra:demitido` | 2 de 488 | quatro vezes ou mais, igual: “Sua irmã Rita perdeu o emprego de caixa de supermercado. A empresa chamou de reestruturação.” | semente 13010, aleatoria, 2073 |
| A mesma frase volta várias vezes | `regra:exportacao_barrada` | 2 de 488 | quatro vezes ou mais, igual: “A sanção da União Europeia fechou o mercado da Vieira & Associados: os containers voltaram para o pátio, e a d” | semente 22001, arriscada, 2080 |
| A mesma frase volta várias vezes | `ciclo:recessao` | 1 de 488 | quatro vezes ou mais, igual: “O país entrou em recessão. A palavra "corte" apareceu em todas as reuniões.” | semente 11101, cautelosa, 2100 |
| A mesma frase volta várias vezes | `grandes:mais_rico` | 1 de 488 | quatro vezes ou mais, igual: “Joaquim Ramos caiu para o segundo lugar das fortunas. O primeiro agora é de Bernardo Rocha, dono de Estúdio do” | semente 13073, aleatoria, 2075 |
| O valor é pequeno demais para a fortuna | `expandir_na_alta#1` | 1 de 488 | 150000 de 2737405184408: “Expandir com empréstimo: R$ 150 mil” | semente 21004, arriscada, 2072 |
| A mesma frase volta várias vezes | `apuracao_do_carnaval` | 1 de 488 | quatro vezes ou mais, igual: “Quarta-feira de Cinzas, apuração. A escola que cantou a sua vida precisa de nota dez em quase tudo.” | semente 22000, arriscada, 2097 |
| A mesma frase volta várias vezes | `exterior:crise:pacto` | 1 de 488 | quatro vezes ou mais, igual: “A crise começou no Mercosul e chegou aqui em uma semana: quem vendia para lá parou de vender.” | semente 267107, curioso, 2104 |
| O valor é pequeno demais para a fortuna | `socio_da_patente#0` | 1 de 488 | 50000 de 175734144043: “Entrar de sócio com R$ 50 mil” | semente 267147, curioso, 2064 |

## O jogador neural

Duas redes pequenas aprenderam a jogar com as vidas observadas: uma gera a próxima decisão, a outra escolhe nos eventos. Uma parte joga como as vidas que viu; a outra é curiosa e procura o que quase ninguém faz. Rodou 160 vidas e fez 96 dos 99 tipos de operação do jogo (faltaram: `quitar_promissoria`, `frente:marte`, `horizonte:missao`).

- A próxima decisão: a rede dá a ela, em média, 23% de chance; ao acaso seria 1,7%. Nos eventos, 41% contra 35%. (Medido nas vidas em que aprendeu.)
- O que mais pesou nas escolhas: fortuna (+0,8), risco (−0,8), mágoa (−0,6), posição (−0,5), saúde (+0,4).

## A rede do mundo

Uma rede generativa aprendeu como um ano vira o outro (15.924 anos) e disse que anos ela não geraria. Para saber se vale a pena, erros foram plantados em 48 vidas que ela nunca viu; ao lado, a régua simples (a distância da média). As duas apitam à toa em 1 a cada 100 anos.

| Erro plantado | Rede achou | Régua achou |
|---|---|---|
| o dinheiro que cai na conta errada (a conta × 4) | 1,2% | 1,2% |
| a renda multiplicada por 3 | 0,8% | 2,0% |
| a dívida que some ou nasce sozinha | 65% | 2,0% |
| a empresa que passa a valer 6 vezes mais | 48% | 1,2% |
| a felicidade 30 pontos para cima ou para baixo | 58% | 68% |
| o desemprego 7 pontos maior | 100% | 100% |
| o PIB 25% maior | 100% | 100% |

Os anos que ela menos esperava (hipóteses; estranho não é errado):

- funcionários: de 0,00 para 83,6 mil em 2049 (semente 21003, geração 1, arriscada)
- gasto do ano: de 0,00 para 3,2 milhões em 2085 (semente 20503, geração 1, cautelosa)
- parte nas empresas: de 1,8 milhões para 0,00 em 2070 (semente 101, geração 1, arriscada)
- funcionários: de 0,00 para 75,0 em 2047 (semente 11072, geração 1, cautelosa)
- renda: de 368,0 mil para 0,00 em 2063 (semente 13030, geração 1, aleatoria)
- funcionários: de 6,42e+3 para 206 em 2143 (semente 1806299986, geração 3, arriscada)
- bens: de 0,00 para -9,65e+3 em 2054 (semente 12103, geração 1, arriscada)
- investimentos: de 0,00 para 33,8 bilhões em 2048 (semente 21003, geração 1, arriscada)

## Vidas em detalhe

### trilionaria/cautelosa, semente 21502, geração 1

Viveu de 2026 a 2103 (77 anos), com 309 decisões. Patrimônio final: R$ 52 trilhões (106,7% do PIB, percentil 100,00).

| Década | Perfis fortes (≥ 0,6) | Saturação média | Patrimônio no fim da década |
|---|---|---|---|
| 2026–2035 | — | 0,23 | R$ 0 |
| 2036–2045 | — | 0,00 | R$ 34 mil |
| 2046–2055 | Acumulador de patrimônio 85%, Investidor 60% | 0,03 | R$ 3,2 milhões |
| 2056–2065 | Estrategista político 90%, Investidor 88%, Acumulador de patrimônio 63% | 0,28 | R$ 1,1 trilhão |
| 2066–2075 | Estrategista político 88%, Investidor 85%, Acumulador de patrimônio 70% | 0,32 | R$ 2,2 trilhões |
| 2076–2085 | Estrategista político 89%, Acumulador de patrimônio 83%, Investidor 76% | 0,28 | R$ 10 trilhões |
| 2086–2095 | Estrategista político 90%, Investidor 89%, Acumulador de patrimônio 81% | 0,26 | R$ 40 trilhões |
| 2096–2103 | Investidor 93%, Estrategista político 88%, Acumulador de patrimônio 67% | 0,53 | R$ 52 trilhões |

Extremos: percentil da riqueza no Brasil real = 1,00 (extremo, desde 2026); patrimônio sobre o PIB = 1,07 (extremo, desde 2057); áreas do jogo usadas na vida = 0,700 (notável, desde 2103).

### dinastia-rica-arriscada/arriscada, semente 2861558263, geração 8

Viveu de 2312 a 2348 (76 anos), com 217 decisões. Patrimônio final: R$ 3,3 trilhões (6,51% do PIB, percentil 100,00).

| Década | Perfis fortes (≥ 0,6) | Saturação média | Patrimônio no fim da década |
|---|---|---|---|
| 2312–2321 | Industrialista 100%, Estrategista político 99%, Construtor de dinastias 98%, Empreendedor 98%, Explorador 98%, Generalista 92%, Acumulador de patrimônio 62% | 0,26 | R$ 6,1 trilhões |
| 2322–2331 | Industrialista 100%, Empreendedor 99%, Construtor de dinastias 98%, Estrategista político 98%, Explorador 98%, Generalista 90%, Acumulador de patrimônio 62% | 0,29 | R$ 4,8 trilhões |
| 2332–2341 | Industrialista 100%, Construtor de dinastias 98%, Empreendedor 98%, Estrategista político 98%, Explorador 76%, Generalista 74%, Acumulador de patrimônio 62% | 0,27 | R$ 4,3 trilhões |
| 2342–2348 | Industrialista 99%, Empreendedor 99%, Estrategista político 98%, Construtor de dinastias 98%, Generalista 95%, Explorador 79%, Acumulador de patrimônio 62% | 0,26 | R$ 3,3 trilhões |

Extremos: percentil da riqueza no Brasil real = 1,00 (extremo, desde 2312); patrimônio sobre o PIB = 0,0762 (extremo, desde 2312); valor adicionado do grupo em % do PIB = 3,10 (extremo, desde 2312); subsidiárias com uma holding = 6,00 (notável, desde 2312); maior fatia de um mercado do Brasil = 0,578 (extremo, desde 2312); anos com cargo de governo nacional, coroa ou regime = 37,0 (extremo, desde 2312); geração que ainda começa entre os 1% mais ricos = 8,00 (extremo, desde 2312); gerações da família = 8,00 (extremo, desde 2312); áreas do jogo usadas na vida = 0,950 (extremo, desde 2348).

### dinastia-trilionaria-cautelosa/cautelosa, semente 1415769173, geração 3

Viveu de 2139 a 2179 (93 anos), com 187 decisões. Patrimônio final: R$ 667 bilhões (1,02% do PIB, percentil 100,00).

| Década | Perfis fortes (≥ 0,6) | Saturação média | Patrimônio no fim da década |
|---|---|---|---|
| 2139–2148 | Estrategista político 93%, Investidor 80%, Acumulador de patrimônio 72% | 0,33 | R$ 390 bilhões |
| 2149–2158 | Estrategista político 98%, Investidor 94%, Acumulador de patrimônio 61% | 0,40 | R$ 328 bilhões |
| 2159–2168 | Estrategista político 99%, Explorador 76%, Investidor 68%, Acumulador de patrimônio 66% | 0,48 | R$ 461 bilhões |
| 2169–2178 | Estrategista político 99%, Investidor 71%, Acumulador de patrimônio 67% | 0,41 | R$ 667 bilhões |
| 2179–2179 | Estrategista político 90%, Acumulador de patrimônio 61%, Investidor 60% | - | R$ 667 bilhões |

Extremos: percentil da riqueza no Brasil real = 1,00 (extremo, desde 2139); patrimônio sobre o PIB = 0,0122 (extremo, desde 2139); anos com cargo de governo nacional, coroa ou regime = 25,0 (extremo, desde 2143); geração que ainda começa entre os 1% mais ricos = 3,00 (notável, desde 2139); áreas do jogo usadas na vida = 0,750 (notável, desde 2179).

### comum/primeira, semente 10000, geração 1

Viveu de 2026 a 2098 (72 anos), com 239 decisões. Patrimônio final: R$ 639 mil (0,0000032% do PIB, percentil 89,32).

| Década | Perfis fortes (≥ 0,6) | Saturação média | Patrimônio no fim da década |
|---|---|---|---|
| 2026–2035 | Orientado à sobrevivência 95% | 0,25 | R$ 0 |
| 2036–2045 | Orientado à sobrevivência 95% | 0,00 | R$ 7,8 mil |
| 2046–2055 | — | 0,00 | R$ 239 mil |
| 2056–2065 | — | 0,00 | R$ 327 mil |
| 2066–2075 | — | 0,00 | R$ 521 mil |
| 2076–2085 | — | 0,01 | R$ 718 mil |
| 2086–2095 | — | 0,00 | R$ 679 mil |
| 2096–2098 | — | 0,02 | R$ 639 mil |


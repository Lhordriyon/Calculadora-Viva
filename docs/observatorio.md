# Observatório: robôs (não são jogadores)

**Estas vidas são de robôs.** Os quatro robôs do túnel (primeira opção, cautelosa, arriscada e aleatória) decidem por regras fixas: o que eles fazem mede o jogo diante dessas regras, não o comportamento de pessoas. Nenhum dado de jogador real entrou aqui.

População fixa (as mesmas sementes a cada rodada): comuns (as quatro estratégias, jogadores com quatro vidas seguidas e a memória entre elas), extremos (bilionária, trilionária, realeza e regime, com a arriscada e a cautelosa) e as dinastias da bancada (oito gerações). Para ver uma vida década a década: `npm run observatorio -- --vida=SEMENTE[:GERACAO]`.

328 vidas em 265 partidas, 20992 anos vividos, 87224 decisões e passagens de ano registradas; todas observadas comando a comando.

Cada item diz se é **fato observado** nestas vidas ou **hipótese** tirada dele, a confiança (pelo tamanho da amostra) e como reproduzir os exemplos.

## Comportamentos identificados

- **Estrategista político: 38% das vidas** · fato observado · confiança alta (n = 123)
  - probabilidade ≥ 0,6 na vida inteira em 123 de 328 vidas (média 0,45); num exemplo: 68 de 91 anos com cargo ou coroa; 18% das decisões no poder, na diplomacia e na coroa; influência política média de 54
  - Para reproduzir: comum/cautelosa, semente 11072, geração 1; trilionaria/arriscada, semente 21001, geração 1
- **Investidor: 36% das vidas** · fato observado · confiança alta (n = 118)
  - probabilidade ≥ 0,6 na vida inteira em 118 de 328 vidas (média 0,43); num exemplo: 100% do patrimônio aplicado; 11% das decisões em investimentos
  - Para reproduzir: comum/primeira, semente 10033, geração 1; comum/cautelosa, semente 11010, geração 1
- **Empreendedor: 29% das vidas** · fato observado · confiança alta (n = 95)
  - probabilidade ≥ 0,6 na vida inteira em 95 de 328 vidas (média 0,39); num exemplo: 82% do patrimônio em empresas; 33% das decisões na empresa e no grupo; 4 empresa(s)
  - Para reproduzir: comum/arriscada, semente 12001, geração 1; comum/arriscada, semente 12003, geração 1
- **Acumulador de patrimônio: 24% das vidas** · fato observado · confiança alta (n = 80)
  - probabilidade ≥ 0,6 na vida inteira em 80 de 328 vidas (média 0,39); num exemplo: está no percentil 100,0 da riqueza do país; o patrimônio cresceu 0,87 ordem(ns) de grandeza por década; o patrimônio trabalha (aplicado ou em empresas)
  - Para reproduzir: dinastia-rica-arriscada/arriscada, semente 696588854, geração 2; dinastia-bilionaria-arriscada/arriscada, semente 4055631743, geração 2
- **Generalista: 21% das vidas** · fato observado · confiança alta (n = 70)
  - probabilidade ≥ 0,6 na vida inteira em 70 de 328 vidas (média 0,37); num exemplo: áreas equilibradas (entropia 0,81; o comum é 0,75); nenhuma área passa de 24%
  - Para reproduzir: comum/aleatoria, semente 13052, geração 1; bilionaria/arriscada, semente 20005, geração 1
- **Os perfis convivem e mudam com a vida** · fato observado · confiança alta (n = 328)
  - em média 1,9 perfis fortes (≥ 0,6) por vida; o perfil mais forte troca pelo menos uma vez, entre as janelas de dez anos, em 86% das vidas
  - Para reproduzir: comum/primeira, semente 10000, geração 1; comum/primeira, semente 10001, geração 1
- **percentil da riqueza no Brasil real: 183 vidas passam do limiar extremo (0,999)** · fato observado · confiança media (n = 183)
  - o maior: 1,00; por que este limiar: o 1% e o 0,1% mais ricos da régua do lugar (lugar.ts), que anda com o PIB per capita
  - Para reproduzir: trilionaria/arriscada, semente 21000, geração 1, 2026; trilionaria/arriscada, semente 21001, geração 1, 2026; trilionaria/arriscada, semente 21002, geração 1, 2026
- **subsidiárias com uma holding: 24 vidas passam do limiar extremo (8)** · fato observado · confiança baixa (n = 24)
  - o maior: 23,0; por que este limiar: um grupo de verdade, com camadas; oito ou mais é um conglomerado que só se governa delegando
  - Para reproduzir: trilionaria/arriscada, semente 21002, geração 1, 2072; realeza/arriscada, semente 22001, geração 1, 2084; dinastia-media-arriscada/arriscada, semente 758464546, geração 5, 2168
- **anos com cargo de governo nacional, coroa ou regime: 58 vidas passam do limiar extremo (12)** · fato observado · confiança media (n = 58)
  - o maior: 90,0; por que este limiar: um mandato inteiro; doze anos é o poder que fica
  - Para reproduzir: regime/cautelosa, semente 23503, geração 1, 2026; regime/cautelosa, semente 23505, geração 1, 2026; regime/cautelosa, semente 23501, geração 1, 2026
- **geração que ainda começa entre os 1% mais ricos: 35 vidas passam do limiar extremo (5)** · fato observado · confiança media (n = 35)
  - o maior: 8,00; por que este limiar: a riqueza que atravessa três gerações já é rara; cinco é uma casa
  - Para reproduzir: dinastia-rica-arriscada/arriscada, semente 1759942724, geração 8, 2323; dinastia-rica-cautelosa/cautelosa, semente 1652396441, geração 8, 2286; dinastia-bilionaria-arriscada/arriscada, semente 3686355464, geração 8, 2273
- **gerações da família: 9 vidas passam do limiar extremo (8)** · fato observado · confiança baixa (n = 9)
  - o maior: 8,00; por que este limiar: quatro gerações passam de um século; oito, de dois
  - Para reproduzir: dinastia-rica-arriscada/arriscada, semente 1759942724, geração 8, 2323; dinastia-rica-cautelosa/cautelosa, semente 1652396441, geração 8, 2286; dinastia-bilionaria-arriscada/arriscada, semente 3686355464, geração 8, 2273
- **áreas do jogo usadas na vida: 47 vidas passam do limiar extremo (0,85)** · fato observado · confiança media (n = 47)
  - o maior: 0,950; por que este limiar: quem toca mais de 70% das áreas já viu quase tudo o que o jogo oferece
  - Para reproduzir: trilionaria/arriscada, semente 21001, geração 1, 2096; trilionaria/arriscada, semente 21006, geração 1, 2088; realeza/arriscada, semente 22000, geração 1, 2107

| Perfil | Vidas com probabilidade ≥ 0,6 | Probabilidade média |
|---|---|---|
| Empreendedor | 95 (29%) | 0,39 |
| Investidor | 118 (36%) | 0,43 |
| Industrialista | 42 (13%) | 0,16 |
| Estrategista político | 123 (38%) | 0,45 |
| Construtor de dinastias | 44 (13%) | 0,23 |
| Acumulador de patrimônio | 80 (24%) | 0,39 |
| Filantropo | 0 (0%) | 0,08 |
| Explorador | 55 (17%) | 0,23 |
| Generalista | 70 (21%) | 0,37 |
| Orientado à sobrevivência | 8 (2%) | 0,16 |

## Estratégias dominantes

- **Riqueza principalmente em empresas** · fato observado · confiança media (n = 69)
  - 69 vidas; o patrimônio cresce 0,15 ordens de grandeza por década na mediana (p90 0,41); felicidade média 84
  - Para reproduzir: comum/cautelosa, semente 11103, geração 1; comum/arriscada, semente 12001, geração 1
- **Riqueza principalmente em aplicações financeiras** · fato observado · confiança alta (n = 155)
  - 155 vidas; o patrimônio cresce 0,10 ordens de grandeza por década na mediana (p90 0,30); felicidade média 76
  - Para reproduzir: comum/primeira, semente 10000, geração 1; comum/primeira, semente 10001, geração 1
- **Riqueza principalmente em dinheiro parado na conta** · fato observado · confiança media (n = 30)
  - 30 vidas; o patrimônio cresce 0,06 ordens de grandeza por década na mediana (p90 0,18); felicidade média 70
  - Para reproduzir: comum/primeira, semente 10002, geração 1; comum/primeira, semente 10003, geração 1
- **Riqueza principalmente em imóveis e bens** · fato observado · confiança media (n = 62)
  - 62 vidas; o patrimônio cresce 0,06 ordens de grandeza por década na mediana (p90 0,18); felicidade média 77
  - Para reproduzir: comum/cautelosa, semente 11001, geração 1; comum/cautelosa, semente 11012, geração 1
- **20 eventos têm uma opção escolhida em 95% ou mais das vezes** · fato observado · confiança baixa (n = 20)
  - os mais frequentes: festa_vazou (82×), preco_do_pao (50×), oitocentas_cadeiras (43×), ciumes_do_irmao (41×), o_barco_de_papel (39×), a_vigesima_quinta_hora (37×). Com robôs, isso mede a regra de decisão deles, não o conteúdo: é preciso olhar a escolha de pessoas
  - Para reproduzir: comum/aleatoria, semente 13052, geração 1; comum/aleatoria, semente 13052, geração 1

## Sistemas mais utilizados

- **dinheiro: 23% das decisões** · fato observado · confiança alta (n = 41029)
  - 41029 decisões tocaram a área, em 328 de 328 vidas
- **relacoes: 16% das decisões** · fato observado · confiança alta (n = 27495)
  - 27495 decisões tocaram a área, em 328 de 328 vidas
- **familia: 12% das decisões** · fato observado · confiança alta (n = 21409)
  - 21409 decisões tocaram a área, em 281 de 328 vidas
- **corpo: 11% das decisões** · fato observado · confiança alta (n = 18824)
  - 18824 decisões tocaram a área, em 327 de 328 vidas
- **carreira: 7% das decisões** · fato observado · confiança alta (n = 12957)
  - 12957 decisões tocaram a área, em 327 de 328 vidas

| Área | Decisões | Vidas que usaram |
|---|---|---|
| dinheiro | 41029 | 328 (100%) |
| relacoes | 27495 | 328 (100%) |
| familia | 21409 | 281 (86%) |
| corpo | 18824 | 327 (100%) |
| carreira | 12957 | 327 (100%) |
| estudo | 11176 | 327 (100%) |
| empresa | 11087 | 294 (90%) |
| investimentos | 9093 | 304 (93%) |
| lazer | 7486 | 271 (83%) |
| dividas | 4409 | 274 (84%) |
| politica | 3659 | 308 (94%) |
| bens | 2628 | 279 (85%) |
| planos | 2242 | 324 (99%) |
| jogada | 1080 | 139 (42%) |
| diplomacia | 562 | 95 (29%) |
| grupo | 346 | 58 (18%) |
| defesa | 270 | 39 (12%) |
| filantropia | 163 | 96 (29%) |
| coroa | 116 | 53 (16%) |
| dinastia | 67 | 44 (13%) |

## Sistemas negligenciados

- **coroa: abandonada na segunda metade da vida em 76% das vidas que a usaram** · fato observado · confiança baixa (n = 25)
  - 19 de 25 vidas
- **filantropia: abandonada na segunda metade da vida em 63% das vidas que a usaram** · fato observado · confiança media (n = 41)
  - 26 de 41 vidas
- **255 de 1159 storylets não apareceram em nenhuma das 328 vidas** · fato observado · confiança media (n = 255)
  - exemplos: nao_para_quieto, a_baba_foi_embora, burnout, reencontro_paixao, pais_envelhecem, vereador, rebaixamento, fim_carreira. O túnel (10.000 vidas) é a medida de cobertura; aqui a amostra é menor

## Gargalos de progressão

- **Chegar aos 10% mais ricos partindo de baixo: 78%** · fato observado · confiança alta (n = 112)
  - 87 de 112 vidas que começaram abaixo; idade mediana ao chegar: 31
  - Para reproduzir: comum/primeira, semente 10000, geração 1; comum/primeira, semente 10001, geração 1
- **Chegar ao 1% mais rico partindo de baixo: 40%** · fato observado · confiança alta (n = 151)
  - 61 de 151 vidas que começaram abaixo; idade mediana ao chegar: 37
  - Para reproduzir: comum/primeira, semente 10021, geração 1; comum/primeira, semente 10033, geração 1
- **Chegar ao 0,1% mais rico partindo de baixo: 24%** · fato observado · confiança alta (n = 187)
  - 45 de 187 vidas que começaram abaixo; idade mediana ao chegar: 51
  - Para reproduzir: comum/cautelosa, semente 11002, geração 1; comum/cautelosa, semente 11003, geração 1
- **O lugar no país quase não muda dos 30 aos 60 em 38% das vidas** · fato observado · confiança alta (n = 233)
  - percentil da riqueza aos 60 a menos de 2 pontos do de aos 30 em 88 de 233 vidas (inclui quem já estava no topo)
  - Para reproduzir: comum/primeira, semente 10012, geração 1; comum/primeira, semente 10030, geração 1
- **A experiência se esgota (saturação ≥ 0,7 por cinco anos) em 0% das vidas** · fato observado · confiança alta (n = 328)
  - nenhuma vida esgotou

## Situações incoerentes

- **Eventos com uma opção só disponível: 0,4% das escolhas** · fato observado · confiança alta (n = 16698)
  - 60 de 16698 eventos com duas opções ou mais tinham só uma liberada; os mais frequentes: a_medida_das_casas (13), a_medida_da_lingua (12), a_padaria_apagada (7), a_medida_da_sirene (6), dolar_barato (4). Pela regra do jogo, a opção bloqueada aparece com o motivo: isso é decisão de conteúdo, mas não é escolha
- **Quem está no 0,1% mais rico decide como gente comum: 10% das escolhas mexem em menos de 0,001% do patrimônio** · hipótese · confiança alta (n = 5463)
  - 548 de 5463 escolhas; as mais frequentes: luto (90), a_vacina_no_posto (38), namoro_esfriou (25), pisa_em_ovos (24), padrinho_do_sobrinho (24), casamento_de_fortuna (22). Pode ser vida normal (o jantar com a família), ou pode ser o conteúdo sem escala
- **O patrimônio triplica num ano sem uma decisão de quem joga do mesmo tamanho: 5 vezes** · hipótese · confiança baixa (n = 9861)
  - 5 de 9861 anos olhados (com patrimônio de dez PIBs por pessoa ou mais; a herança e o dinheiro da família ficam de fora); a causa pode ser legítima (a empresa que cresce, a bolsa) e precisa ser lida no livro
  - Para reproduzir: comum/cautelosa, semente 11033, geração 1, 2055; comum/cautelosa, semente 11090, geração 1, 2055; comum/cautelosa, semente 11100, geração 1, 2060

## Conteúdos insuficientes

- **A saturação sobe com a riqueza: 0,04 na metade de baixo, 0,24 no 0,1% mais rico** · fato observado · confiança alta (n = 5658)
  - no topo, os componentes que mais pesam: salario 0,71, consequencia 0,42, repeticao 0,22 (5658 anos de vida adulta)
- **"escala" deixa de servir: fica saturado cinco anos seguidos em 9% das vidas que chegaram ao 1% mais rico (0% das outras)** · fato observado · confiança alta (n = 232)
  - 22 de 232 vidas do topo e 0 de 96 das outras; poucos dos storylets elegíveis mexem em 1% do patrimônio ou mais
  - Para reproduzir: comum/cautelosa, semente 11000, geração 1, 2102; comum/cautelosa, semente 11002, geração 1, 2099; comum/cautelosa, semente 11003, geração 1, 2101
- **"concorrencia" deixa de servir: fica saturado cinco anos seguidos em 4% das vidas que chegaram ao 1% mais rico (1% das outras)** · fato observado · confiança alta (n = 232)
  - 10 de 232 vidas do topo e 1 de 96 das outras; as concorrentes ficaram pequenas diante do grupo
  - Para reproduzir: comum/arriscada, semente 12003, geração 1, 2064; comum/arriscada, semente 12033, geração 1, 2088; comum/aleatoria, semente 13073, geração 1, 2086
- **"objetivos" deixa de servir: fica saturado cinco anos seguidos em 33% das vidas que chegaram ao 1% mais rico (2% das outras)** · fato observado · confiança alta (n = 232)
  - 76 de 232 vidas do topo e 2 de 96 das outras; há poucos planos e sonhos de pé ou por começar
  - Para reproduzir: comum/cautelosa, semente 11000, geração 1, 2102; comum/cautelosa, semente 11001, geração 1, 2102; comum/cautelosa, semente 11002, geração 1, 2102
- **"repeticao" deixa de servir: fica saturado cinco anos seguidos em 7% das vidas que chegaram ao 1% mais rico (1% das outras)** · fato observado · confiança alta (n = 232)
  - 17 de 232 vidas do topo e 1 de 96 das outras; os storylets que aparecem já tinham aparecido antes
  - Para reproduzir: comum/cautelosa, semente 11013, geração 1, 2097; comum/cautelosa, semente 11023, geração 1, 2096; comum/cautelosa, semente 11043, geração 1, 2094
- **"consequencia" deixa de servir: fica saturado cinco anos seguidos em 68% das vidas que chegaram ao 1% mais rico (8% das outras)** · fato observado · confiança alta (n = 232)
  - 158 de 232 vidas do topo e 8 de 96 das outras; as decisões grandes mexem em menos de 0,1% do patrimônio
  - Para reproduzir: comum/primeira, semente 10070, geração 1, 2096; comum/cautelosa, semente 11000, geração 1, 2066; comum/cautelosa, semente 11001, geração 1, 2066
- **"salario" deixa de servir: fica saturado cinco anos seguidos em 53% das vidas que chegaram ao 1% mais rico (4% das outras)** · fato observado · confiança alta (n = 232)
  - 122 de 232 vidas do topo e 4 de 96 das outras; o salário de uma carreira inteira é pouco diante do patrimônio
  - Para reproduzir: comum/primeira, semente 10003, geração 1, 2075; comum/primeira, semente 10031, geração 1, 2067; comum/primeira, semente 10032, geração 1, 2064

| Faixa da riqueza (vida adulta) | Anos | Saturação | escala | investimento | concorrencia | objetivos | repeticao | consequencia | salario |
|---|---|---|---|---|---|---|---|---|---|
| metade de baixo | 731 | 0,04 | 0,00 | 0,00 | 0,02 | 0,01 | 0,20 | 0,01 | 0,00 |
| percentil 50 a 90 | 2625 | 0,04 | 0,00 | 0,00 | 0,02 | 0,01 | 0,18 | 0,02 | 0,02 |
| percentil 90 a 99 | 2596 | 0,06 | 0,02 | 0,00 | 0,02 | 0,02 | 0,18 | 0,20 | 0,06 |
| 1% mais rico (99 a 99,9) | 2727 | 0,19 | 0,24 | 0,00 | 0,06 | 0,11 | 0,25 | 0,51 | 0,15 |
| 0,1% mais rico | 5658 | 0,24 | 0,10 | 0,00 | 0,06 | 0,12 | 0,22 | 0,42 | 0,71 |

## Anomalias econômicas

- **patrimônio sobre o PIB: 40 vidas passam do limiar extremo (0,01)** · fato observado · confiança media (n = 40)
  - o maior: 1,57; por que este limiar: 0,1% do PIB é a fortuna das maiores famílias do país; 1% é a do mais rico do mundo diante do PIB dos Estados Unidos
  - Para reproduzir: dinastia-regime-arriscada/arriscada, semente 3666794067, geração 8, 2297; dinastia-regime-arriscada/arriscada, semente 226230462, geração 7, 2258; trilionaria/cautelosa, semente 21502, geração 1, 2057
- **valor adicionado do grupo em % do PIB: 13 vidas passam do limiar extremo (2)** · fato observado · confiança baixa (n = 13)
  - o maior: 30,9; por que este limiar: meio ponto do PIB é uma das maiores empresas do país; dois pontos, a maior de todas
  - Para reproduzir: dinastia-regime-arriscada/arriscada, semente 3666794067, geração 8, 2297; dinastia-regime-arriscada/arriscada, semente 226230462, geração 7, 2258; dinastia-regime-arriscada/arriscada, semente 296004756, geração 6, 2215
- **maior fatia de um mercado do Brasil: 15 vidas passam do limiar extremo (0,5)** · fato observado · confiança baixa (n = 15)
  - o maior: 1,00; por que este limiar: um quarto de um mercado já passa pelo Cade; metade é domínio
  - Para reproduzir: dinastia-regime-arriscada/arriscada, semente 226230462, geração 7, 2258; trilionaria/arriscada, semente 21004, geração 1, 2086; dinastia-regime-arriscada/arriscada, semente 3666794067, geração 8, 2297
- **quantas vezes o patrimônio cresceu numa década: 1 vidas passam do limiar extremo (10000)** · fato observado · confiança baixa (n = 1)
  - o maior: 10,6 mil; por que este limiar: cem vezes em dez anos, sem contar herança, é o que só uma empresa ou uma jogada dá; dez mil pede que se leia o livro (a jogada certa ou um defeito). O dinheiro que entrou na década veio sobretudo de: tesouro (em 1 de 1 vidas; num exemplo, R$ 28 bilhões, 100% do que entrou)
  - Para reproduzir: realeza/arriscada, semente 22007, geração 1, 2046
- **Dinheiro sem onde render: 10 anos com mais da metade do aplicado fora do que o mercado comporta** · fato observado · confiança baixa (n = 10)
  - em 1 vidas; o excedente perde a inflação (etapa 02)
  - Para reproduzir: trilionaria/cautelosa, semente 21502, geração 1, 2094; trilionaria/cautelosa, semente 21502, geração 1, 2095; trilionaria/cautelosa, semente 21502, geração 1, 2096

| Extremo | Notáveis | Extremos | Medida |
|---|---|---|---|
| riqueza_relativa | 54 | 183 | percentil da riqueza no Brasil real |
| fortuna_nacional | 29 | 40 | patrimônio sobre o PIB |
| grupo_no_pib | 11 | 13 | valor adicionado do grupo em % do PIB |
| holding_com_subsidiarias | 10 | 24 | subsidiárias com uma holding |
| concentracao_de_mercado | 6 | 15 | maior fatia de um mercado do Brasil |
| poder_politico | 13 | 58 | anos com cargo de governo nacional, coroa ou regime |
| fortuna_entre_geracoes | 15 | 35 | geração que ainda começa entre os 1% mais ricos |
| dinastia_longa | 36 | 9 | gerações da família |
| exploracao_total | 138 | 47 | áreas do jogo usadas na vida |
| crescimento_explosivo | 9 | 1 | quantas vezes o patrimônio cresceu numa década |

## Oportunidades de melhoria

- **Conteúdo para o topo: histórias e decisões com custo e risco proporcionais ao patrimônio** · hipótese · confiança alta (n = 5658)
  - a saturação do topo (0,24) passa a da metade de baixo (0,04) em 0,20; é a A-04 da etapa 01
- **Planos e sonhos para quem já chegou lá e para a velhice** · hipótese · confiança alta (n = 232)
  - "objetivos" fica saturado cinco anos seguidos em 33% das vidas que chegaram ao 1% mais rico (seção Conteúdos insuficientes)
- **Decisões do topo com efeito proporcional: as escolhas grandes de quem está no 1% mexem pouco no que ele tem** · hipótese · confiança alta (n = 232)
  - "consequencia" fica saturado cinco anos seguidos em 68% das vidas que chegaram ao 1% mais rico (seção Conteúdos insuficientes)
- **Dar à carreira de quem é rico outro peso além do salário (o poder, a influência, a fama, o legado)** · hipótese · confiança alta (n = 232)
  - "salario" fica saturado cinco anos seguidos em 53% das vidas que chegaram ao 1% mais rico (seção Conteúdos insuficientes)
- **Dar continuidade à área coroa: o que quem começa por ela encontra depois** · hipótese · confiança baixa (n = 25)
  - coroa: abandonada na segunda metade da vida em 76% das vidas que a usaram. Com robôs, pode ser a regra deles; com pessoas, seria o sinal de que a área não tem segundo ato
- **Dar continuidade à área filantropia: o que quem começa por ela encontra depois** · hipótese · confiança baixa (n = 41)
  - filantropia: abandonada na segunda metade da vida em 63% das vidas que a usaram. Com robôs, pode ser a regra deles; com pessoas, seria o sinal de que a área não tem segundo ato

## Erros encontrados

O inspetor leu cada toque e cada ano de 488 vidas (328 observadas e 160 jogadas pelo jogador neural) e procurou 21 tipos de erro. **Fato** é o que está errado em qualquer leitura; **hipótese** é o que merece um olhar.

### Fatos (6)

| O que é | Onde | Vidas | Medida | Para ver |
|---|---|---|---|---|
| A frase saiu quebrada | `regra:demitido: pontuação dobrada` | 3 de 488 | pontuação dobrada: “Seu pai perdeu o emprego de . O conselho chamou de reestruturação, num e-mail com três” | semente 1388983238, geração 4, cautelosa, 2149 |
| A frase saiu quebrada | `regra:rival_chegou: pontuação dobrada` | 1 de 488 | pontuação dobrada: “concorrência agora tem nome: Nunes & Cia., de Carlos, vende o mesmo que você a duas quadras dali. Ca” | semente 13100, aleatoria, 2101 |
| A frase saiu quebrada | `regra:empregado: pontuação dobrada` | 1 de 488 | pontuação dobrada: “Seu pai arrumou trabalho de novo, como . No primeiro salário, teve pizza.” | semente 1388983238, geração 4, cautelosa, 2151 |
| A frase saiu quebrada | `empresa:retirada: pontuação dobrada` | 1 de 488 | pontuação dobrada: “30% do lucro de dividendo da Ramos & Cia..” | semente 13100, aleatoria, 2101 |
| A frase saiu quebrada | `governo:coalizao_dos_costumes: um no plural` | 1 de 488 | um no plural: “dos costumes volta ao governo depois de 1 anos fora, por um fio.” | semente 1165351799, geração 6, cautelosa, 2231 |
| A frase saiu quebrada | `jogada:conselho_que_diz_nao: um no plural` | 1 de 488 | um no plural: “Na André.app, 1 pessoas trabalham e uma opinião decide: a sua. Um conselho” | semente 226230462, geração 7, arriscada, 2272 |

### Hipóteses (24)

| O que é | Onde | Vidas | Medida | Para ver |
|---|---|---|---|---|
| O preço lido não é o preço pago | `emprestimo_ao_irmao#0` | 1 de 488 | escrito 30000, pago 1050: “Emprestar (R$ 30 mil)” | semente 13053, aleatoria, 2079 |
| O preço lido não é o preço pago | `agro_na_cidade#1` | 1 de 488 | escrito 40000, pago 15000: “Comprar um terreno antes que suba (R$ 40 mil)” | semente 22000, arriscada, 2060 |
| A empresa recebeu muito mais do que vale | `empresa (cultura)` | 1 de 488 | recebeu 103181975, valia 0 | semente 267043, curioso, 2126 |
| Um número ficou parado no limite | `eu.influencia` | 46 de 488 | quinze anos seguidos em 100 | semente 11072, cautelosa, 2084 |
| A mesma frase volta várias vezes | `defesa:entrega:cacas` | 27 de 488 | quatro vezes ou mais, igual: “Chegaram os caças encomendados: a Força Aérea fez um voo rasante sobre a capital, e o barulho virou assunto po” | semente 21001, arriscada, 2078 |
| A mesma frase volta várias vezes | `regra:divida_quitada` | 6 de 488 | quatro vezes ou mais, igual: “Você pagou a última parcela do que devia a sua mãe. Vocês dois dormiram melhor naquela noite.” | semente 12001, arriscada, 2078 |
| O valor é pequeno demais para a fortuna | `filho_formatura#0` | 6 de 488 | 200000 de 550602614984: “Pagar a festa (R$ 200 mil)” | semente 267011, curioso, 2076 |
| A mesma frase volta várias vezes | `ciclo:normal` | 5 de 488 | quatro vezes ou mais, igual: “A economia voltou ao normal, seja lá o que isso signifique. O jornal parou de usar a palavra "crise".” | semente 11001, cautelosa, 2095 |
| A escolha tem uma opção só | `asma_na_educacao_fisica` | 4 de 488 | 1 de 2 (40% das vezes) | semente 11033, cautelosa, 2036 |
| A escolha tem uma opção só | `cidadania_italiana` | 4 de 488 | 1 de 2 (31% das vezes) | semente 12111, arriscada, 2071 |
| O valor é pequeno demais para a fortuna | `amigo_em_apuros#0` | 4 de 488 | 200000 de 898382616459: “Emprestar dinheiro: R$ 200 mil” | semente 1059756904, geração 7, arriscada, 2256 |
| O mesmo comando repetido no ano | `emprestimo` | 3 de 488 | oito vezes ou mais num ano | semente 758464546, geração 5, arriscada, 2197 |
| A mesma frase volta várias vezes | `regra:demitido` | 2 de 488 | quatro vezes ou mais, igual: “Sua irmã Rita perdeu o emprego de caixa de supermercado. A empresa chamou de reestruturação.” | semente 13010, aleatoria, 2073 |
| O valor é pequeno demais para a fortuna | `perdeu_emprego_na_crise#2` | 2 de 488 | 300000 de 495664891692: “Emprestar um dinheiro: R$ 300 mil” | semente 267019, curioso, 2081 |
| A mesma frase volta várias vezes | `ciclo:recessao` | 1 de 488 | quatro vezes ou mais, igual: “O país entrou em recessão. A palavra "corte" apareceu em todas as reuniões.” | semente 11101, cautelosa, 2100 |
| A mesma frase volta várias vezes | `grandes:mais_rico` | 1 de 488 | quatro vezes ou mais, igual: “Joaquim Ramos caiu para o segundo lugar das fortunas. O primeiro agora é de Bernardo Rocha, dono de Estúdio do” | semente 13073, aleatoria, 2075 |
| O valor é pequeno demais para a fortuna | `expandir_na_alta#1` | 1 de 488 | 150000 de 2737405184408: “Expandir com empréstimo: R$ 150 mil” | semente 21004, arriscada, 2072 |
| A mesma frase volta várias vezes | `apuracao_do_carnaval` | 1 de 488 | quatro vezes ou mais, igual: “Quarta-feira de Cinzas, apuração. A escola que cantou a sua vida precisa de nota dez em quase tudo.” | semente 22000, arriscada, 2097 |
| A mesma frase volta várias vezes | `regra:exportacao_barrada` | 1 de 488 | quatro vezes ou mais, igual: “A sanção da União Europeia fechou o mercado da Vieira & Associados: os containers voltaram para o pátio, e a d” | semente 22001, arriscada, 2080 |
| O valor é pequeno demais para a fortuna | `as_tres_noites_do_irmao#0` | 1 de 488 | 6000 de 486396800916: “Pagar pelas noites: R$ 6 mil” | semente 267099, curioso, 2070 |
| A mesma frase volta várias vezes | `exterior:crise:pacto` | 1 de 488 | quatro vezes ou mais, igual: “A crise começou no Mercosul e chegou aqui em uma semana: quem vendia para lá parou de vender.” | semente 267107, curioso, 2104 |
| A mesma frase volta várias vezes | `exterior:boom:celeste` | 1 de 488 | quatro vezes ou mais, igual: “A OCX está comprando o mundo: minério que não para de subir. O interior que vende soja, minério e carne para l” | semente 267124, aprendido, 2102 |
| A mesma frase volta várias vezes | `regra:projeto_vencido` | 1 de 488 | quatro vezes ou mais, igual: “Oito anos depois de decidir, o diploma continua só uma ideia. A mochila ficou no armário, pronta.” | semente 267140, aprendido, 2093 |
| O valor é pequeno demais para a fortuna | `socio_da_patente#0` | 1 de 488 | 50000 de 228191609001: “Entrar de sócio com R$ 50 mil” | semente 267147, curioso, 2065 |

## O jogador neural

Duas redes pequenas aprenderam a jogar com as vidas observadas: uma gera a próxima decisão, a outra escolhe nos eventos. Uma parte joga como as vidas que viu; a outra é curiosa e procura o que quase ninguém faz. Rodou 160 vidas e fez 95 dos 99 tipos de operação do jogo (faltaram: `paz`, `morar`, `frente:marte`, `horizonte:missao`).

- A próxima decisão: a rede dá a ela, em média, 23% de chance; ao acaso seria 1,7%. Nos eventos, 41% contra 35%. (Medido nas vidas em que aprendeu.)
- O que mais pesou nas escolhas: risco (−0,8), fortuna (+0,6), posição (−0,6), mágoa (−0,6), saúde (+0,4).

## A rede do mundo

Uma rede generativa aprendeu como um ano vira o outro (15.927 anos) e disse que anos ela não geraria. Para saber se vale a pena, erros foram plantados em 48 vidas que ela nunca viu; ao lado, a régua simples (a distância da média). As duas apitam à toa em 1 a cada 100 anos.

| Erro plantado | Rede achou | Régua achou |
|---|---|---|
| o dinheiro que cai na conta errada (a conta × 4) | 0,8% | 0,8% |
| a renda multiplicada por 3 | 0,8% | 2,8% |
| a dívida que some ou nasce sozinha | 70% | 1,6% |
| a empresa que passa a valer 6 vezes mais | 73% | 1,6% |
| a felicidade 30 pontos para cima ou para baixo | 64% | 69% |
| o desemprego 7 pontos maior | 100% | 100% |
| o PIB 25% maior | 100% | 100% |

Os anos que ela menos esperava (hipóteses; estranho não é errado):

- gasto do ano: de 0,00 para 3,2 milhões em 2085 (semente 20503, geração 1, cautelosa)
- funcionários: de 15,0 para 0,00 em 2070 (semente 101, geração 1, arriscada)
- funcionários: de 0,00 para 81,0 em 2049 (semente 23002, geração 1, arriscada)
- funcionários: de 113 para 0,00 em 2092 (semente 11072, geração 1, cautelosa)
- funcionários: de 215 para 25,0 em 2065 (semente 101, geração 1, arriscada)
- funcionários: de 395 para 3,30e+3 em 2136 (semente 2516875720, geração 2, arriscada)
- investimentos: de 0,00 para 33,8 bilhões em 2048 (semente 21003, geração 1, arriscada)
- bens: de 0,00 para -9,65e+3 em 2054 (semente 12103, geração 1, arriscada)

## O que mudou desde a rodada de referência

328 vidas de antes contra 328 de agora. Entra o que se afastou mais de 4,5 desvios em alguma situação.

Nada mudou além do acaso.

## Vidas em detalhe

### dinastia-regime-arriscada/arriscada, semente 226230462, geração 7

Viveu de 2258 a 2297 (71 anos), com 376 decisões. Patrimônio final: R$ 87 trilhões (120,0% do PIB, percentil 100,00).

| Década | Perfis fortes (≥ 0,6) | Saturação média | Patrimônio no fim da década |
|---|---|---|---|
| 2258–2267 | Industrialista 100%, Empreendedor 100%, Explorador 99%, Construtor de dinastias 96%, Estrategista político 86%, Generalista 85%, Acumulador de patrimônio 78% | 0,32 | R$ 29 trilhões |
| 2268–2277 | Industrialista 100%, Empreendedor 100%, Construtor de dinastias 96%, Estrategista político 94%, Explorador 92%, Generalista 81%, Acumulador de patrimônio 74% | 0,34 | R$ 65 trilhões |
| 2278–2287 | Industrialista 100%, Empreendedor 100%, Construtor de dinastias 96%, Estrategista político 93%, Explorador 92%, Generalista 78%, Acumulador de patrimônio 62% | 0,32 | R$ 58 trilhões |
| 2288–2297 | Industrialista 100%, Empreendedor 100%, Construtor de dinastias 96%, Estrategista político 91%, Explorador 76%, Acumulador de patrimônio 68% | 0,35 | R$ 87 trilhões |

Extremos: percentil da riqueza no Brasil real = 1,00 (extremo, desde 2258); patrimônio sobre o PIB = 1,28 (extremo, desde 2258); valor adicionado do grupo em % do PIB = 25,2 (extremo, desde 2258); subsidiárias com uma holding = 22,0 (extremo, desde 2258); maior fatia de um mercado do Brasil = 1,00 (extremo, desde 2258); geração que ainda começa entre os 1% mais ricos = 7,00 (extremo, desde 2258); gerações da família = 7,00 (notável, desde 2258); áreas do jogo usadas na vida = 0,850 (extremo, desde 2297).

### dinastia-rica-arriscada/arriscada, semente 1759942724, geração 8

Viveu de 2323 a 2351 (69 anos), com 177 decisões. Patrimônio final: R$ 10 trilhões (12,2% do PIB, percentil 100,00).

| Década | Perfis fortes (≥ 0,6) | Saturação média | Patrimônio no fim da década |
|---|---|---|---|
| 2323–2332 | Industrialista 99%, Empreendedor 99%, Construtor de dinastias 98%, Explorador 98%, Estrategista político 92%, Generalista 84%, Acumulador de patrimônio 69% | 0,20 | R$ 4,3 trilhões |
| 2333–2342 | Industrialista 100%, Construtor de dinastias 98%, Empreendedor 98%, Estrategista político 94%, Generalista 75%, Acumulador de patrimônio 67% | 0,28 | R$ 5,8 trilhões |
| 2343–2351 | Industrialista 100%, Construtor de dinastias 98%, Empreendedor 98%, Estrategista político 92%, Generalista 80%, Acumulador de patrimônio 72%, Explorador 60% | 0,24 | R$ 10 trilhões |

Extremos: percentil da riqueza no Brasil real = 1,00 (extremo, desde 2323); patrimônio sobre o PIB = 0,125 (extremo, desde 2323); valor adicionado do grupo em % do PIB = 2,03 (extremo, desde 2323); subsidiárias com uma holding = 8,00 (extremo, desde 2323); maior fatia de um mercado do Brasil = 0,485 (notável, desde 2323); geração que ainda começa entre os 1% mais ricos = 8,00 (extremo, desde 2323); gerações da família = 8,00 (extremo, desde 2323); áreas do jogo usadas na vida = 0,800 (notável, desde 2351).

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


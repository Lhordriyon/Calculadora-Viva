# Os 194 países

Os países de `conteudo/frentes.json › nacoes` são os de verdade desde 27/12/2026 (I-255): os 193 membros da ONU e os dois observadores (Vaticano e Palestina), menos o Brasil. Antes, nomes e números eram inventados.

## De onde vem cada campo

| Campo | Fonte |
|---|---|
| População | Banco Mundial, `SP.POP.TOTL`, 2025 |
| Renda por pessoa | Banco Mundial, PIB per capita em dólares, `NY.GDP.PCAP.CD`, 2025, pelo câmbio médio de 2025 (R$ 5,587, `PA.NUS.FCRF`), em mil reais por ano |
| O que falta (três serviços) | As três piores posições do país entre todos os outros, em oito indicadores do Banco Mundial, no ano mais recente de cada um: água (`SH.H2O.BASW.ZS`), energia (`EG.ELC.ACCS.ZS`), médicos (`SH.MED.PHYS.ZS`), matrícula no ensino médio (`SE.SEC.ENRR`), internet (`IT.NET.USER.ZS`), infraestrutura de transporte (`LP.LPI.INFR.XQ`), subnutrição (`SN.ITK.DEFC.ZS`) e conta em banco (`FX.OWN.TOTL.ZS`; sem ela, o crédito privado, `FS.AST.PRVT.GD.ZS`) |
| Forma de governo | A forma do país no fim de 2026. "Governo com pouca eleição livre" é uma regra: o índice de voz e prestação de contas do Banco Mundial (`GOV_WGI_VA.EST`) abaixo de -0,75. "Junta militar" é quem tomou o poder pelas armas e ainda não passou por eleição |
| Cidade em que se mora | A capital ou, quando outra cidade concentra os brasileiros, essa (Boston, Hamamatsu, Ciudad del Este, Milão, Toronto…). Preenchida à mão; em português |
| Comunidade brasileira | Os 24 países com mais brasileiros, pela ordem de grandeza das estimativas do Itamaraty. Preenchida à mão; serve para o visto e para as histórias, não é contagem |
| Religião | A maioria da população; sem maioria folgada, "nenhuma religião com maioria folgada". Preenchida à mão, sem tabela única de origem |

## O que não é dado, é leitura

- **A linha do governo** (liberal, conservadora, social…) resume um governo inteiro numa palavra. Os que trocaram em 2026 e apareceram nas buscas (Colômbia, Peru, Hungria, Eslovênia, Bulgária, Israel, Nepal, Bangladesh, Cabo Verde) estão atualizados; os outros não foram conferidos um a um. Ela muda pouco a conta.
- **O bloco** é o de verdade, e só para quem é membro: USMCA (3 países), Organização para a Cooperação de Xangai, a OCX (10), União Europeia (27) e Mercosul (Argentina, Paraguai, Uruguai e Bolívia, além do Brasil; a Venezuela está suspensa). Os outros 150 não estão em nenhum dos quatro: a sanção de um bloco não os alcança, e lá conta a imagem do Brasil no mundo (a média das quatro relações).

### O que morar lá calcula

O custo de vida, o salário e o desemprego de quem chega não são dados de cada país: saem da renda por pessoa dele diante da do Brasil (`src/motor/fora.ts`). O custo é a razão elevada a 0,36 (entre 0,7 e 2,4 vezes o daqui), o salário na mesma área, a 0,46 (entre 0,55 e 2,7), e o de quem recomeça, a 0,56. A chance do visto, a saúde e a violência também são leitura do jogo, por faixa de renda.

As cidades de cada país são de verdade; o quanto cada uma é mais cara ou mais barata que a média do país é leitura do jogo. O ano do país onde se mora (crescimento, desemprego, preços e eleição) é simulado a partir dos dados dele, e nenhum ano depois de 2026 é previsão. O bloco da América do Norte tem o nome da época: Nafta de 1994 a 2020, USMCA depois.

## Os quatro blocos (`mundo.json › estrangeiros`)

| Dado | De onde vem |
|---|---|
| Tamanho (PIB do bloco ÷ PIB do Brasil) e resto do mundo | Banco Mundial, `NY.GDP.MKTP.CD`, último ano publicado: USMCA 15,3; OCX 12,0; União Europeia 9,4; Mercosul sem o Brasil 0,39; o resto, 14 |
| Crescimento de sempre | Banco Mundial, `NY.GDP.MKTP.KD.ZG`, média de 2016 a 2025 pesada pelo PIB: 2,3; 5,2; 1,8; 0,7 |
| Custo de vida | Banco Mundial, nível de preços (PIB em dólar ÷ PIB em paridade de compra) diante do Brasil: 2,1; 0,8; 1,6; 1,0 |
| Parte do que o Brasil vende lá fora | MDIC/Secex e Comtrade, 2025, sobre US$ 348,7 bilhões. USMCA 15% (Estados Unidos 10,8, México 2,2, Canadá 2,1). OCX 31% (China 28,7 e Índia 2; os outros oito são uma estimativa por baixo). União Europeia 14%. Mercosul 8% (US$ 25,7 bilhões, mais uma estimativa para a Bolívia) |
| Imposto das empresas | Aproximação das alíquotas nominais dos maiores países de cada bloco: 26%, 25%, 25% e 33% |

O que é do jogo: a relação de partida, a força militar, a chance de crise e a ideia de um bloco inteiro agir junto (sanção, acordo, guerra). Na vida real, quem sanciona e declara guerra são os países; por isso os textos falam dos "países do USMCA" e dos "vizinhos do Mercosul". A crise de um bloco chega aqui pelo que o Brasil vende para lá ou pelo tamanho da economia dele, o que pesar mais.
- **Depois de 2026** o mundo é o da partida: governos mudam por sorteio, e nada ali é previsão.

## Exceções

- **Sem dado de 2025, vale o último ano publicado:** Cuba (2020, pelo câmbio oficial da época, o que infla a renda), Eritreia (2011), Sudão do Sul (2015), Iêmen (2018), Síria (2022) e outros três entre 2023 e 2024.
- **Coreia do Norte:** o Banco Mundial não publica. US$ 1.317, estimativa de 2025 citada na Wikipédia.
- **Vaticano:** 882 moradores (2024). Sem PIB publicado, usa a renda por pessoa da Itália, e os três serviços são escolha do jogo.

## Os `id` antigos

O `id` de cada país é o de antes, porque os saves guardam por ele (`pais.fr_nac_<id>`); quem identifica o país é o `iso`. Quatro ids que imitavam lugares fora da lista da ONU passaram a outros países: `portoperfumado` é a Albânia, `ilhadasorquideas` a Armênia, `ilhadodragaoazul` o Turcomenistão e `macaria` o Vaticano. Na partida antiga, a rede que passou a valer menos volta em dinheiro, uma vez (`dona.ts › acertarMapa`).

## A lista

★ é onde há mais brasileiros.

### América do Norte e Caribe (23)

| País | Onde se mora | ISO | Milhões de pessoas | Mil reais por pessoa ao ano |
|---|---|---|---|---|
| Estados Unidos | Boston ★ | USA | 342 | 503 |
| México | Cidade do México | MEX | 132 | 77,7 |
| Canadá | Toronto ★ | CAN | 41,7 | 311 |
| Guatemala | Cidade da Guatemala | GTM | 18,7 | 36,9 |
| Haiti | Porto Príncipe | HTI | 11,9 | 15,1 |
| República Dominicana | Santo Domingo | DOM | 11,5 | 61,8 |
| Honduras | Tegucigalpa | HND | 11 | 20,1 |
| Cuba | Havana | CUB | 10,9 | 53,7 |
| Nicarágua | Manágua | NIC | 7,01 | 17,7 |
| El Salvador | San Salvador | SLV | 6,37 | 32,2 |
| Costa Rica | San José | CRI | 5,15 | 112 |
| Panamá | Cidade do Panamá | PAN | 4,57 | 111 |
| Jamaica | Kingston | JAM | 2,84 | 44,7 |
| Trinidad e Tobago | Port of Spain | TTO | 1,37 | 106 |
| Belize | Belmopan | BLZ | 0,423 | 44 |
| Bahamas | Nassau | BHS | 0,403 | 239 |
| Barbados | Bridgetown | BRB | 0,283 | 158 |
| Santa Lúcia | Castries | LCA | 0,18 | 82,4 |
| Granada | Saint George's | GRD | 0,117 | 69,6 |
| São Vicente e Granadinas | Kingstown | VCT | 0,0999 | 66,8 |
| Antígua e Barbuda | Saint John's | ATG | 0,0942 | 133 |
| Dominica | Roseau | DMA | 0,0659 | 62,6 |
| São Cristóvão e Névis | Basseterre | KNA | 0,0469 | 140 |

### América do Sul (11)

| País | Onde se mora | ISO | Milhões de pessoas | Mil reais por pessoa ao ano |
|---|---|---|---|---|
| Colômbia | Bogotá | COL | 53,4 | 47,8 |
| Argentina | Buenos Aires ★ | ARG | 45,9 | 83,5 |
| Peru | Lima | PER | 34,6 | 54,1 |
| Venezuela | Caracas | VEN | 28,5 | 19,5 |
| Chile | Santiago ★ | CHL | 19,9 | 101 |
| Equador | Quito | ECU | 18,3 | 39,8 |
| Bolívia | Santa Cruz de la Sierra ★ | BOL | 12,6 | 28,8 |
| Paraguai | Ciudad del Este ★ | PRY | 7,01 | 39,3 |
| Uruguai | Montevidéu ★ | URY | 3,38 | 141 |
| Guiana | Georgetown ★ | GUY | 0,836 | 179 |
| Suriname | Paramaribo ★ | SUR | 0,64 | 41,4 |

### Europa (45)

| País | Onde se mora | ISO | Milhões de pessoas | Mil reais por pessoa ao ano |
|---|---|---|---|---|
| Rússia | Moscou | RUS | 144 | 98 |
| Alemanha | Berlim ★ | DEU | 83,5 | 342 |
| Reino Unido | Londres ★ | GBR | 69,5 | 322 |
| França | Paris ★ | FRA | 69 | 274 |
| Itália | Milão ★ | ITA | 58,9 | 243 |
| Espanha | Madri ★ | ESP | 49,4 | 216 |
| Ucrânia | Kiev | UKR | 39 | 32,8 |
| Polônia | Varsóvia | POL | 36,4 | 160 |
| Romênia | Bucareste | ROU | 19 | 127 |
| Países Baixos | Amsterdã ★ | NLD | 18,1 | 409 |
| Bélgica | Bruxelas ★ | BEL | 11,9 | 340 |
| Portugal | Lisboa ★ | PRT | 11,4 | 171 |
| Tchéquia | Praga | CZE | 10,9 | 200 |
| Suécia | Estocolmo | SWE | 10,6 | 357 |
| Grécia | Atenas | GRC | 10,4 | 151 |
| Hungria | Budapeste | HUN | 9,51 | 145 |
| Áustria | Viena | AUT | 9,21 | 355 |
| Suíça | Genebra ★ | CHE | 9,09 | 642 |
| Belarus | Minsk | BLR | 9,08 | 57,5 |
| Sérvia | Belgrado | SRB | 6,55 | 86,6 |
| Bulgária | Sófia | BGR | 6,43 | 114 |
| Dinamarca | Copenhague | DNK | 6,01 | 438 |
| Finlândia | Helsinque | FIN | 5,64 | 315 |
| Noruega | Oslo | NOR | 5,61 | 528 |
| Irlanda | Dublin ★ | IRL | 5,48 | 695 |
| Eslováquia | Bratislava | SVK | 5,41 | 159 |
| Croácia | Zagreb | HRV | 3,87 | 153 |
| Bósnia e Herzegovina | Sarajevo | BIH | 3,14 | 59,6 |
| Lituânia | Vilnius | LTU | 2,89 | 186 |
| Moldávia | Chisinau | MDA | 2,38 | 47,8 |
| Albânia | Tirana | ALB | 2,35 | 72,6 |
| Eslovênia | Liubliana | SVN | 2,13 | 211 |
| Letônia | Riga | LVA | 1,85 | 149 |
| Macedônia do Norte | Skopje | MKD | 1,82 | 62,1 |
| Estônia | Tallinn | EST | 1,37 | 194 |
| Chipre | Nicósia | CYP | 1,37 | 245 |
| Luxemburgo | Luxemburgo | LUX | 0,686 | 823 |
| Montenegro | Podgorica | MNE | 0,623 | 83,8 |
| Malta | Valeta | MLT | 0,581 | 268 |
| Islândia | Reykjavik | ISL | 0,392 | 548 |
| Andorra | Andorra-a-Velha | AND | 0,0829 | 308 |
| Liechtenstein | Vaduz | LIE | 0,0411 | 1230 |
| Mônaco | Mônaco | MCO | 0,0383 | 1740 |
| San Marino | San Marino | SMR | 0,0341 | 335 |
| Vaticano | Cidade do Vaticano | VAT | 0,000882 | 243 |

### Norte, Oeste e Centro da África (25)

| País | Onde se mora | ISO | Milhões de pessoas | Mil reais por pessoa ao ano |
|---|---|---|---|---|
| Nigéria | Lagos | NGA | 238 | 6,84 |
| Egito | Cairo | EGY | 118 | 17,2 |
| Sudão | Cartum | SDN | 51,7 | 6,51 |
| Argélia | Argel | DZA | 47,4 | 33,8 |
| Marrocos | Rabat | MAR | 38,4 | 26,3 |
| Gana | Acra | GHA | 35,1 | 18,2 |
| Costa do Marfim | Abidjan | CIV | 32,7 | 17 |
| Níger | Niamey | NER | 27,9 | 4,25 |
| Mali | Bamako | MLI | 25,2 | 6,68 |
| Burkina Faso | Uagadugu | BFA | 24,1 | 6,41 |
| Chade | N'Djamena | TCD | 21 | 5,71 |
| Senegal | Dacar | SEN | 18,9 | 12,5 |
| Guiné | Conacri | GIN | 15,1 | 15,7 |
| Benin | Porto-Novo | BEN | 14,8 | 11 |
| Tunísia | Túnis | TUN | 12,3 | 25,9 |
| Serra Leoa | Freetown | SLE | 8,82 | 4,73 |
| Togo | Lomé | TGO | 8,59 | 7,73 |
| Líbia | Trípoli | LBY | 7,46 | 33,4 |
| Libéria | Monróvia | LBR | 5,73 | 5,08 |
| República Centro-Africana | Bangui | CAF | 5,51 | 4,88 |
| Mauritânia | Nouakchott | MRT | 5,32 | 13 |
| Gâmbia | Banjul | GMB | 2,82 | 5,55 |
| Guiné-Bissau | Bissau | GNB | 2,25 | 6,27 |
| Cabo Verde | Praia | CPV | 0,527 | 32,4 |
| São Tomé e Príncipe | São Tomé | STP | 0,24 | 22,6 |

### Leste, Centro e Sul da África (29)

| País | Onde se mora | ISO | Milhões de pessoas | Mil reais por pessoa ao ano |
|---|---|---|---|---|
| Etiópia | Adis Abeba | ETH | 135 | 5,21 |
| República Democrática do Congo | Kinshasa | COD | 113 | 4,6 |
| Tanzânia | Dodoma | TZA | 70,5 | 7,37 |
| África do Sul | Joanesburgo | ZAF | 64,7 | 38,8 |
| Quênia | Nairóbi | KEN | 57,5 | 13,2 |
| Uganda | Kampala | UGA | 51,4 | 6,74 |
| Angola | Luanda ★ | AGO | 39 | 17,4 |
| Moçambique | Maputo | MOZ | 35,6 | 3,69 |
| Madagascar | Antananarivo | MDG | 32,7 | 3,32 |
| Camarões | Iaundé | CMR | 29,9 | 11,1 |
| Malaui | Lilongwe | MWI | 22,2 | 3,56 |
| Zâmbia | Lusaka | ZMB | 21,9 | 7,97 |
| Somália | Mogadíscio | SOM | 19,7 | 3,76 |
| Zimbábue | Harare | ZWE | 17 | 16,1 |
| Ruanda | Kigali | RWA | 14,6 | 6,28 |
| Burundi | Gitega | BDI | 14,4 | 1,42 |
| Sudão do Sul | Juba | SSD | 12,2 | 6,03 |
| República do Congo | Brazzaville | COG | 6,48 | 14 |
| Eritreia | Asmara | ERI | 3,61 | 3,85 |
| Namíbia | Windhoek | NAM | 3,09 | 27,2 |
| Gabão | Libreville | GAB | 2,59 | 51,2 |
| Botsuana | Gaborone | BWA | 2,56 | 43,5 |
| Lesoto | Maseru | LSO | 2,36 | 5,95 |
| Guiné Equatorial | Malabo | GNQ | 1,94 | 37 |
| Essuatíni | Mbabane | SWZ | 1,26 | 24 |
| Maurício | Port Louis | MUS | 1,24 | 79,1 |
| Djibuti | Djibuti | DJI | 1,18 | 21,2 |
| Comores | Moroni | COM | 0,883 | 11,4 |
| Seicheles | Victoria | SYC | 0,123 | 109 |

### Oriente Médio (15)

| País | Onde se mora | ISO | Milhões de pessoas | Mil reais por pessoa ao ano |
|---|---|---|---|---|
| Irã | Teerã | IRN | 92,4 | 26,8 |
| Turquia | Istambul | TUR | 85,9 | 104 |
| Iraque | Bagdá | IRQ | 47 | 27,2 |
| Iêmen | Sanaa | YEM | 41,8 | 3,54 |
| Arábia Saudita | Riade | SAU | 37 | 192 |
| Síria | Damasco | SYR | 25,7 | 5,9 |
| Jordânia | Amã | JOR | 11,5 | 29,9 |
| Emirados Árabes Unidos | Dubai | ARE | 11,5 | 298 |
| Israel | Tel Aviv ★ | ISR | 10,1 | 340 |
| Líbano | Beirute ★ | LBN | 5,85 | 35,2 |
| Omã | Mascate | OMN | 5,49 | 112 |
| Palestina | Ramallah | PSE | 5,41 | 17,7 |
| Kuwait | Cidade do Kuwait | KWT | 4,87 | 181 |
| Catar | Doha | QAT | 2,87 | 419 |
| Bahrein | Manama | BHR | 1,6 | 171 |

### Ásia Central, Cáucaso e Sul da Ásia (16)

| País | Onde se mora | ISO | Milhões de pessoas | Mil reais por pessoa ao ano |
|---|---|---|---|---|
| Índia | Nova Délhi | IND | 1460 | 14,9 |
| Paquistão | Islamabad | PAK | 255 | 8,95 |
| Bangladesh | Daca | BGD | 176 | 14,5 |
| Afeganistão | Cabul | AFG | 43,8 | 2,33 |
| Uzbequistão | Tashkent | UZB | 37,1 | 25,5 |
| Nepal | Katmandu | NPL | 29,6 | 8,58 |
| Sri Lanka | Colombo | LKA | 21,8 | 27,9 |
| Cazaquistão | Astana | KAZ | 20,8 | 82,1 |
| Tajiquistão | Duchambe | TJK | 10,8 | 9,15 |
| Azerbaijão | Baku | AZE | 10,2 | 41,4 |
| Turcomenistão | Ashgabat | TKM | 7,62 | 36,5 |
| Quirguistão | Bishkek | KGZ | 7,34 | 17,2 |
| Geórgia | Tbilisi | GEO | 3,94 | 56,1 |
| Armênia | Ierevan | ARM | 3,09 | 53,1 |
| Butão | Thimphu | BTN | 0,797 | 25,6 |
| Maldivas | Malé | MDV | 0,53 | 81,7 |

### Extremo Oriente e Sudeste (16)

| País | Onde se mora | ISO | Milhões de pessoas | Mil reais por pessoa ao ano |
|---|---|---|---|---|
| China | Xangai | CHN | 1410 | 77,4 |
| Indonésia | Jacarta | IDN | 286 | 28,3 |
| Japão | Hamamatsu ★ | JPN | 123 | 201 |
| Filipinas | Manila | PHL | 117 | 23,3 |
| Vietnã | Hanói | VNM | 102 | 28,3 |
| Tailândia | Bangkok | THA | 71,6 | 45 |
| Mianmar | Naypyidaw | MMR | 54,9 | 8,61 |
| Coreia do Sul | Seul | KOR | 51,7 | 203 |
| Malásia | Kuala Lumpur | MYS | 36 | 73,4 |
| Coreia do Norte | Pyongyang | PRK | 26,6 | 7,36 |
| Camboja | Phnom Penh | KHM | 17,8 | 16 |
| Laos | Vientiane | LAO | 7,87 | 13 |
| Singapura | Singapura | SGP | 6,11 | 552 |
| Mongólia | Ulan Bator | MNG | 3,57 | 39,7 |
| Timor-Leste | Díli | TLS | 1,42 | 7,88 |
| Brunei | Bandar Seri Begawan | BRN | 0,466 | 180 |

### Oceania (14)

| País | Onde se mora | ISO | Milhões de pessoas | Mil reais por pessoa ao ano |
|---|---|---|---|---|
| Austrália | Sydney ★ | AUS | 27,6 | 365 |
| Papua-Nova Guiné | Port Moresby | PNG | 10,8 | 17,2 |
| Nova Zelândia | Auckland | NZL | 5,32 | 277 |
| Fiji | Suva | FJI | 0,933 | 37 |
| Ilhas Salomão | Honiara | SLB | 0,839 | 11,7 |
| Vanuatu | Port Vila | VUT | 0,335 | 22,4 |
| Samoa | Apia | WSM | 0,219 | 32,8 |
| Kiribati | Tarawa | KIR | 0,136 | 15,7 |
| Micronésia | Palikir | FSM | 0,114 | 25,3 |
| Tonga | Nuku'alofa | TON | 0,104 | 36,8 |
| Ilhas Marshall | Majuro | MHL | 0,0363 | 46,7 |
| Palau | Ngerulmud | PLW | 0,0177 | 111 |
| Nauru | Yaren | NRU | 0,012 | 81,8 |
| Tuvalu | Funafuti | TUV | 0,00949 | 41,3 |

## O Brasil antes de 2026

Quem nasce no passado vive num país do tamanho do de verdade (`src/motor/regras.ts › GENTE_DE_ANTES` e `RENDA_DE_ANTES`).

- **Gente:** a população de cada censo do IBGE, de 1872 a 2022. Entre dois censos, o ritmo é constante. Antes do primeiro censo não há contagem: os valores de 1820 (4,5 milhões) e 1850 (7,2 milhões) são estimativas do jogo, e as séries do IBGE para o período também são indiretas.
- **As profissões e as mulheres (`mulherDesde`):** o ensino superior abriu em 1879 (Decreto 7.247), a polícia de São Paulo em 1955 e o Exército em 1992, conferidos em fontes públicas. Medicina (1887), advocacia (1899), engenharia (1917), diplomacia (1918) e magistratura (1954) são as datas que se costuma citar, ainda sem conferência na fonte.
- **Renda por pessoa:** Banco Mundial, PIB por pessoa em dólares constantes (`NY.GDP.PCAP.KD`), de 1960 em diante. Antes, a série de Maddison em dólares de 1990 (1820: 646; 1850: 686; 1900: 678; 1930: 1.048; 1950: 1.672), emendada em 1980. O valor de 1870 é estimativa e só serve para o ritmo de antes de 1900.
- **Filhos por mulher e mortes até os cinco anos:** Banco Mundial (`SP.DYN.TFRT.IN` e `SH.DYN.MORT`), de 1960 em diante (`FILHOS_POR_MULHER` e `MORTES_ATE_OS_CINCO`). Antes, leitura do jogo.
- **Saúde, escola e pobreza:** leitura do jogo, na escala das folhas (`pais.ts › atrasoDaEpoca`), e não um dado do ano.
- **O dinheiro da vida** aparece em reais de hoje, com cada classe do tamanho de hoje. Por isso o lugar da família no país usa a régua da época.

# Os 194 países

Os países de `conteudo/frentes.json › nacoes` são os de verdade desde 27/12/2026 (I-255): os 193 membros da ONU e os dois observadores (Vaticano e Palestina), menos o Brasil. Antes, nomes e números eram inventados.

## De onde vem cada campo

| Campo | Fonte |
|---|---|
| População | Banco Mundial, `SP.POP.TOTL`, 2025 |
| Renda por pessoa | Banco Mundial, PIB per capita em dólares, `NY.GDP.PCAP.CD`, 2025, pelo câmbio médio de 2025 (R$ 5,587, `PA.NUS.FCRF`), em mil reais por ano |
| O que falta (três serviços) | As três piores posições do país entre todos os outros, em oito indicadores do Banco Mundial, no ano mais recente de cada um: água (`SH.H2O.BASW.ZS`), energia (`EG.ELC.ACCS.ZS`), médicos (`SH.MED.PHYS.ZS`), matrícula no ensino médio (`SE.SEC.ENRR`), internet (`IT.NET.USER.ZS`), infraestrutura de transporte (`LP.LPI.INFR.XQ`), subnutrição (`SN.ITK.DEFC.ZS`) e conta em banco (`FX.OWN.TOTL.ZS`; sem ela, o crédito privado, `FS.AST.PRVT.GD.ZS`) |
| Forma de governo | A forma do país no fim de 2026. "Governo com pouca eleição livre" é uma regra: o índice de voz e prestação de contas do Banco Mundial (`GOV_WGI_VA.EST`) abaixo de -0,75. "Junta militar" é quem tomou o poder pelas armas e ainda não passou por eleição |
| Religião | A maioria da população; sem maioria folgada, "nenhuma religião com maioria folgada". Preenchida à mão, sem tabela única de origem |

## O que não é dado, é leitura

- **A linha do governo** (liberal, conservadora, social…) resume um governo inteiro numa palavra. Os que trocaram em 2026 e apareceram nas buscas (Colômbia, Peru, Hungria, Eslovênia, Bulgária, Israel, Nepal, Bangladesh, Cabo Verde) estão atualizados; os outros não foram conferidos um a um. Ela muda pouco a conta.
- **O bloco** é o de verdade, e só para quem é membro: USMCA (3 países), Organização para a Cooperação de Xangai, a OCX (10), União Europeia (27) e Mercosul (Argentina, Paraguai, Uruguai e Bolívia, além do Brasil; a Venezuela está suspensa). Os outros 150 não estão em nenhum dos quatro: a sanção de um bloco não os alcança, e lá conta a imagem do Brasil no mundo (a média das quatro relações).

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

### América do Norte e Caribe (23)

| País | ISO | Milhões de pessoas | Mil reais por pessoa ao ano |
|---|---|---|---|
| Estados Unidos | USA | 342 | 503 |
| México | MEX | 132 | 77,7 |
| Canadá | CAN | 41,7 | 311 |
| Guatemala | GTM | 18,7 | 36,9 |
| Haiti | HTI | 11,9 | 15,1 |
| República Dominicana | DOM | 11,5 | 61,8 |
| Honduras | HND | 11 | 20,1 |
| Cuba | CUB | 10,9 | 53,7 |
| Nicarágua | NIC | 7,01 | 17,7 |
| El Salvador | SLV | 6,37 | 32,2 |
| Costa Rica | CRI | 5,15 | 112 |
| Panamá | PAN | 4,57 | 111 |
| Jamaica | JAM | 2,84 | 44,7 |
| Trinidad e Tobago | TTO | 1,37 | 106 |
| Belize | BLZ | 0,423 | 44 |
| Bahamas | BHS | 0,403 | 239 |
| Barbados | BRB | 0,283 | 158 |
| Santa Lúcia | LCA | 0,18 | 82,4 |
| Granada | GRD | 0,117 | 69,6 |
| São Vicente e Granadinas | VCT | 0,0999 | 66,8 |
| Antígua e Barbuda | ATG | 0,0942 | 133 |
| Dominica | DMA | 0,0659 | 62,6 |
| São Cristóvão e Névis | KNA | 0,0469 | 140 |

### América do Sul (11)

| País | ISO | Milhões de pessoas | Mil reais por pessoa ao ano |
|---|---|---|---|
| Colômbia | COL | 53,4 | 47,8 |
| Argentina | ARG | 45,9 | 83,5 |
| Peru | PER | 34,6 | 54,1 |
| Venezuela | VEN | 28,5 | 19,5 |
| Chile | CHL | 19,9 | 101 |
| Equador | ECU | 18,3 | 39,8 |
| Bolívia | BOL | 12,6 | 28,8 |
| Paraguai | PRY | 7,01 | 39,3 |
| Uruguai | URY | 3,38 | 141 |
| Guiana | GUY | 0,836 | 179 |
| Suriname | SUR | 0,64 | 41,4 |

### Europa (45)

| País | ISO | Milhões de pessoas | Mil reais por pessoa ao ano |
|---|---|---|---|
| Rússia | RUS | 144 | 98 |
| Alemanha | DEU | 83,5 | 342 |
| Reino Unido | GBR | 69,5 | 322 |
| França | FRA | 69 | 274 |
| Itália | ITA | 58,9 | 243 |
| Espanha | ESP | 49,4 | 216 |
| Ucrânia | UKR | 39 | 32,8 |
| Polônia | POL | 36,4 | 160 |
| Romênia | ROU | 19 | 127 |
| Países Baixos | NLD | 18,1 | 409 |
| Bélgica | BEL | 11,9 | 340 |
| Portugal | PRT | 11,4 | 171 |
| Tchéquia | CZE | 10,9 | 200 |
| Suécia | SWE | 10,6 | 357 |
| Grécia | GRC | 10,4 | 151 |
| Hungria | HUN | 9,51 | 145 |
| Áustria | AUT | 9,21 | 355 |
| Suíça | CHE | 9,09 | 642 |
| Belarus | BLR | 9,08 | 57,5 |
| Sérvia | SRB | 6,55 | 86,6 |
| Bulgária | BGR | 6,43 | 114 |
| Dinamarca | DNK | 6,01 | 438 |
| Finlândia | FIN | 5,64 | 315 |
| Noruega | NOR | 5,61 | 528 |
| Irlanda | IRL | 5,48 | 695 |
| Eslováquia | SVK | 5,41 | 159 |
| Croácia | HRV | 3,87 | 153 |
| Bósnia e Herzegovina | BIH | 3,14 | 59,6 |
| Lituânia | LTU | 2,89 | 186 |
| Moldávia | MDA | 2,38 | 47,8 |
| Albânia | ALB | 2,35 | 72,6 |
| Eslovênia | SVN | 2,13 | 211 |
| Letônia | LVA | 1,85 | 149 |
| Macedônia do Norte | MKD | 1,82 | 62,1 |
| Estônia | EST | 1,37 | 194 |
| Chipre | CYP | 1,37 | 245 |
| Luxemburgo | LUX | 0,686 | 823 |
| Montenegro | MNE | 0,623 | 83,8 |
| Malta | MLT | 0,581 | 268 |
| Islândia | ISL | 0,392 | 548 |
| Andorra | AND | 0,0829 | 308 |
| Liechtenstein | LIE | 0,0411 | 1230 |
| Mônaco | MCO | 0,0383 | 1740 |
| San Marino | SMR | 0,0341 | 335 |
| Vaticano | VAT | 0,000882 | 243 |

### Norte, Oeste e Centro da África (25)

| País | ISO | Milhões de pessoas | Mil reais por pessoa ao ano |
|---|---|---|---|
| Nigéria | NGA | 238 | 6,84 |
| Egito | EGY | 118 | 17,2 |
| Sudão | SDN | 51,7 | 6,51 |
| Argélia | DZA | 47,4 | 33,8 |
| Marrocos | MAR | 38,4 | 26,3 |
| Gana | GHA | 35,1 | 18,2 |
| Costa do Marfim | CIV | 32,7 | 17 |
| Níger | NER | 27,9 | 4,25 |
| Mali | MLI | 25,2 | 6,68 |
| Burkina Faso | BFA | 24,1 | 6,41 |
| Chade | TCD | 21 | 5,71 |
| Senegal | SEN | 18,9 | 12,5 |
| Guiné | GIN | 15,1 | 15,7 |
| Benin | BEN | 14,8 | 11 |
| Tunísia | TUN | 12,3 | 25,9 |
| Serra Leoa | SLE | 8,82 | 4,73 |
| Togo | TGO | 8,59 | 7,73 |
| Líbia | LBY | 7,46 | 33,4 |
| Libéria | LBR | 5,73 | 5,08 |
| República Centro-Africana | CAF | 5,51 | 4,88 |
| Mauritânia | MRT | 5,32 | 13 |
| Gâmbia | GMB | 2,82 | 5,55 |
| Guiné-Bissau | GNB | 2,25 | 6,27 |
| Cabo Verde | CPV | 0,527 | 32,4 |
| São Tomé e Príncipe | STP | 0,24 | 22,6 |

### Leste, Centro e Sul da África (29)

| País | ISO | Milhões de pessoas | Mil reais por pessoa ao ano |
|---|---|---|---|
| Etiópia | ETH | 135 | 5,21 |
| República Democrática do Congo | COD | 113 | 4,6 |
| Tanzânia | TZA | 70,5 | 7,37 |
| África do Sul | ZAF | 64,7 | 38,8 |
| Quênia | KEN | 57,5 | 13,2 |
| Uganda | UGA | 51,4 | 6,74 |
| Angola | AGO | 39 | 17,4 |
| Moçambique | MOZ | 35,6 | 3,69 |
| Madagascar | MDG | 32,7 | 3,32 |
| Camarões | CMR | 29,9 | 11,1 |
| Malaui | MWI | 22,2 | 3,56 |
| Zâmbia | ZMB | 21,9 | 7,97 |
| Somália | SOM | 19,7 | 3,76 |
| Zimbábue | ZWE | 17 | 16,1 |
| Ruanda | RWA | 14,6 | 6,28 |
| Burundi | BDI | 14,4 | 1,42 |
| Sudão do Sul | SSD | 12,2 | 6,03 |
| República do Congo | COG | 6,48 | 14 |
| Eritreia | ERI | 3,61 | 3,85 |
| Namíbia | NAM | 3,09 | 27,2 |
| Gabão | GAB | 2,59 | 51,2 |
| Botsuana | BWA | 2,56 | 43,5 |
| Lesoto | LSO | 2,36 | 5,95 |
| Guiné Equatorial | GNQ | 1,94 | 37 |
| Essuatíni | SWZ | 1,26 | 24 |
| Maurício | MUS | 1,24 | 79,1 |
| Djibuti | DJI | 1,18 | 21,2 |
| Comores | COM | 0,883 | 11,4 |
| Seicheles | SYC | 0,123 | 109 |

### Oriente Médio (15)

| País | ISO | Milhões de pessoas | Mil reais por pessoa ao ano |
|---|---|---|---|
| Irã | IRN | 92,4 | 26,8 |
| Turquia | TUR | 85,9 | 104 |
| Iraque | IRQ | 47 | 27,2 |
| Iêmen | YEM | 41,8 | 3,54 |
| Arábia Saudita | SAU | 37 | 192 |
| Síria | SYR | 25,7 | 5,9 |
| Jordânia | JOR | 11,5 | 29,9 |
| Emirados Árabes Unidos | ARE | 11,5 | 298 |
| Israel | ISR | 10,1 | 340 |
| Líbano | LBN | 5,85 | 35,2 |
| Omã | OMN | 5,49 | 112 |
| Palestina | PSE | 5,41 | 17,7 |
| Kuwait | KWT | 4,87 | 181 |
| Catar | QAT | 2,87 | 419 |
| Bahrein | BHR | 1,6 | 171 |

### Ásia Central, Cáucaso e Sul da Ásia (16)

| País | ISO | Milhões de pessoas | Mil reais por pessoa ao ano |
|---|---|---|---|
| Índia | IND | 1460 | 14,9 |
| Paquistão | PAK | 255 | 8,95 |
| Bangladesh | BGD | 176 | 14,5 |
| Afeganistão | AFG | 43,8 | 2,33 |
| Uzbequistão | UZB | 37,1 | 25,5 |
| Nepal | NPL | 29,6 | 8,58 |
| Sri Lanka | LKA | 21,8 | 27,9 |
| Cazaquistão | KAZ | 20,8 | 82,1 |
| Tajiquistão | TJK | 10,8 | 9,15 |
| Azerbaijão | AZE | 10,2 | 41,4 |
| Turcomenistão | TKM | 7,62 | 36,5 |
| Quirguistão | KGZ | 7,34 | 17,2 |
| Geórgia | GEO | 3,94 | 56,1 |
| Armênia | ARM | 3,09 | 53,1 |
| Butão | BTN | 0,797 | 25,6 |
| Maldivas | MDV | 0,53 | 81,7 |

### Extremo Oriente e Sudeste (16)

| País | ISO | Milhões de pessoas | Mil reais por pessoa ao ano |
|---|---|---|---|
| China | CHN | 1410 | 77,4 |
| Indonésia | IDN | 286 | 28,3 |
| Japão | JPN | 123 | 201 |
| Filipinas | PHL | 117 | 23,3 |
| Vietnã | VNM | 102 | 28,3 |
| Tailândia | THA | 71,6 | 45 |
| Mianmar | MMR | 54,9 | 8,61 |
| Coreia do Sul | KOR | 51,7 | 203 |
| Malásia | MYS | 36 | 73,4 |
| Coreia do Norte | PRK | 26,6 | 7,36 |
| Camboja | KHM | 17,8 | 16 |
| Laos | LAO | 7,87 | 13 |
| Singapura | SGP | 6,11 | 552 |
| Mongólia | MNG | 3,57 | 39,7 |
| Timor-Leste | TLS | 1,42 | 7,88 |
| Brunei | BRN | 0,466 | 180 |

### Oceania (14)

| País | ISO | Milhões de pessoas | Mil reais por pessoa ao ano |
|---|---|---|---|
| Austrália | AUS | 27,6 | 365 |
| Papua-Nova Guiné | PNG | 10,8 | 17,2 |
| Nova Zelândia | NZL | 5,32 | 277 |
| Fiji | FJI | 0,933 | 37 |
| Ilhas Salomão | SLB | 0,839 | 11,7 |
| Vanuatu | VUT | 0,335 | 22,4 |
| Samoa | WSM | 0,219 | 32,8 |
| Kiribati | KIR | 0,136 | 15,7 |
| Micronésia | FSM | 0,114 | 25,3 |
| Tonga | TON | 0,104 | 36,8 |
| Ilhas Marshall | MHL | 0,0363 | 46,7 |
| Palau | PLW | 0,0177 | 111 |
| Nauru | NRU | 0,012 | 81,8 |
| Tuvalu | TUV | 0,00949 | 41,3 |

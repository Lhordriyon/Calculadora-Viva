# O panteão: um nome para cada lei

Toda entidade é uma regra ou uma medida do motor. Nenhuma é uma IA, e nenhum nome aparece no jogo. Só entra a que cobre uma função que nenhuma outra cobre. Onde cada uma mora, de que dado é dona e com quem conversa: [arquitetura.md](arquitetura.md).

Estado: ✅ vale · 🟡 vale em parte · ⬜ falta. O ✅ pede mais que código e teste: a lei aparece numa vida jogada (`npm run panteao`).

**Patente 0, o Autor.** Cria a lei, julga o gosto e grava os precedentes.

## I · Primordiais: são a lei

| Nome | O que é | |
|---|---|---|
| Logos | A causalidade | ✅ |
| Ananke | Os limites duros: o corpo, a idade, a morte, o dinheiro que soma zero | ✅ |
| Chronos | Passa o ano e vira a era por causa; comprime gerações por era | ✅ o resumo das gerações (`eco.ts`) |
| Kanon | O texto da Constituição | ✅ |
| Taxis | A ordem fixa de quem age no ano | ✅ |

## II · Guardiões: barram, nunca criam

| Nome | O que é | |
|---|---|---|
| Nomos | Confere as leis antes de cada história | ✅ o portão antes de cada história (`nomos.ts`) |
| Nêmesis | Caça o abuso e mede o acumulado | ✅ |
| Mnemósine | O diário; decide o que vira resumo, sem reescrever o vivido | ✅ as lacunas ficam em `e.lacunas` (`retorno.ts`) |
| Petra | Os testes trancados, com erro plantado de propósito | ✅ erros plantados (`test/petra.test.ts`) e os vinte robôs de tensão (`test/tensao.test.ts`), também dentro do túnel (`scripts/tensao.ts`) |
| Themis | Anota quem tentou mexer na lei e conta ao Autor | ✅ `npm run selar`, `registro-da-lei.md` |
| Nornas | A árvore da família; a herança e quem herda saem dela | ✅ |
| Aidos | O consentimento | ✅ na abertura e no menu |

O Nomos vigia o mundo, a Nêmesis vigia o Nomos e o contrário, e por baixo de tudo fica a Petra.

## III · Medidores: só leem

| Nome | O que é | |
|---|---|---|
| Krisis | O cansaço e o vício, pelo comportamento | ✅ `krisis.ts` |
| Tyche | O sorteio por semente, ano e evento; o peso da sorte contra a escolha | ✅ `npm run sorte` |
| Eco | Os padrões entre gerações | ✅ `eco.ts` |
| Pronoia | Os futuros em faixas; avisa o beco sem saída | ✅ `pronoia.ts` |

## IV · Artífices: agem com causa

| Nome | O que é | |
|---|---|---|
| Kairós | A decisão grande com prazo; "não decidiu" vira causa | ✅ |
| Pheme | O boato e quem sabe o quê | ✅ `segredos.ts` |
| Lete | A mágoa esfria; só ofensa nova reaquece | ✅ e a segunda falta, na ferida aberta, dói quase o dobro |
| Éris | O conflito com causa | ✅ `eris.ts` |
| Hermes | Mover pessoas e coisas custa e enfraquece laços | ✅ e quem mora fora vive o país de lá (`la-fora.ts`); ir ver alguém custa pela distância |
| Ploutos | O dinheiro circula; a inflação corrói o parado | ✅ `camadas.ts` (I-288) |
| Demiurgo | Histórias novas com peças de pelo menos três motores | ✅ `demiurgo.ts` |
| Philia | O laço sem atenção enfraquece | ✅ |
| Mímesis | A imitação de quem está perto | ✅ `mimesis.ts` |
| Thymos | Cada pessoa tem um desejo próprio e age por ele | ✅ |
| Dike | O crime deixa rastro | ✅ |
| Cloto | O nascimento, com causa | ✅ `cloto.ts`: a época e a classe decidem o tamanho da família e o risco do berço |
| Láquesis | O talento com soma fixa | ✅ |
| Átropos | O epitáfio, inclusive o silêncio | ✅ e a morte dos outros tem cena no ano (`luto.ts`) |
| Ergane | As vagas e a fila | ✅ |
| Pênia | A pobreza que pesa no corpo | ✅ e no berço (`cloto.ts`); tem cena e volta (`78-pobreza.json`) |
| Prometeu | A invenção com pré-requisitos | ✅ |
| Kratos | O poder que se gasta | ✅ |
| Ethnos | Os povos que nascem devagar | ✅ `ethnos.ts` |
| Agon | Dosa ritmo e tensão pelo jeito recente de quem joga; nunca o resultado | ✅ `agon.ts` |
| Métis | A pesquisa acumulada por povo; copiar o vizinho pede contato | ✅ |
| Gaia | A natureza por região, com causa; obra muda a chance, nunca zera | ✅ |
| Doxa | A crença que muda devagar; nunca a fé | ✅ `doxa.ts` |
| Daimon | A rede pequena que joga os herdeiros não controlados (I-289) | ✅ `daimon.ts` |

## V · Quem vive

| Nome | O que é | |
|---|---|---|
| Mirmídones | As pessoas do mundo, sob as mesmas regras | ✅ `mirmidones.ts` |
| Psyche | Quem joga, a única que escolhe além da lei | ✅ |

## As eras

Cada uma é um pacote de regras que o Chronos troca: bando, tribo, aldeia agrícola, reinos e impérios, senhores e cidades livres, Estado-nação, revoluções, indústria, era digital (a de hoje) e o futuro aberto. O jogo de hoje começa na era digital, e o futuro já tem seis épocas (`eras.ts`). A primeira de antes a provar é a indústria.

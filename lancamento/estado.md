# O estado dos 0 aos 18

Atualizado em 02/01/2027 (UTC). Tudo está só no ramo de trabalho. O jogo oficial, na web e no celular, não mudou.

## Pronto

| Pedido | Como está |
|---|---|
| Testes, auditoria, dinastias e régua da tela | Passaram na versão de agora: 1.568 testes, auditoria sem problema, 12 gerações sem quebra, régua em 70 de 70 |
| 2.000 vidas, com os pesos antigos | **Não passou** (versão `f88171b`). Uma meta falhou: 12 cenas da vida adulta não apareceram. As outras metas passaram. Ver "A prova de 2.000 vidas" |
| App de teste 8 | Saiu, da versão `f88171b`, e passou no Android emulado. Ainda não tem os consertos da tela da família |
| Telas novas em `infancia/` | Duas vidas inteiras, 277 cenas com as escolhas lado a lado (720 finais), 82 ações do ano |
| Os pontos da lista das 9h36 | Conferidos na tela. Um por um em [`infancia/LEIA-ME.md`](infancia/LEIA-ME.md) |
| Histórias só de texto | 116 ganharam desenho próprio (19 antes, 97 agora): a pergunta e os dois momentos de cada final. Folhas 46 a 70 de `infancia/tres-escolhas/` |
| A regra que trazia histórias só de texto | Retirada, como pedido. Em vez dela, as histórias foram desenhadas |
| Parede de casa | A quinta lembrança não cobre a primeira |

Em 640 infâncias jogadas por programa, em todas as épocas, 3 de 8.391 cenas ficaram sem desenho. Restam 101 histórias de adulto que podem, raramente, começar aos 16 ou 17.

## Revisão de 02/01

Cada ponto da última lista está respondido em [`infancia/LEIA-ME.md`](infancia/LEIA-ME.md). O que mudou no jogo:

- **A televisão volta.** A família endividada ficava sem ela para sempre. Agora ela volta no ano em que sobra dinheiro no mês.
- **O desenho segue a frase sorteada** nas ações com sorte. O barco da Amazônia saía desenhado como estrada.
- **Desenhos novos:** a audiência do rei, o aperto de mão na saída da escola, a louça lavada de novo, o mar até a cintura, o guarda-sol que voa.
- **A tela do ano não corta mais frase**, e a resposta a uma história adulta aparece na hora. Essa parte a régua pegou: uma correção minha a tinha escondido abaixo da dobra.
- **Os pesos das quatro cenas raras voltaram** ao que eram.

## Revisão das 213 telas (02/01, tarde)

Os cinco pontos estão respondidos um a um em [`infancia/LEIA-ME.md`](infancia/LEIA-ME.md). O que mudou na tela:

- **O ano sem escolha tem desenho.** 169 frases, cada uma com o seu, na aba "Este ano".
- **A tela do ano conta o que aconteceu**, e não só o nome do que se escolheu.
- **Uma cor de parede e de sofá por casa**, na tela do ano, nas cenas e no quarto.
- **O galo não some, e a matrícula assinada aos 17 vale aos 18.**
- **Casamento, namoro, bebê, cartas e retratos redesenhados.** Nenhuma fumaça na boca de ninguém.

**A busca das cenas raras parou de segurar o resto.** A prova de 2.000 vidas demorava mais de duas horas porque a infância nova mudou todas as vidas, e as que estavam guardadas como prova de cena rara deixaram de chegar lá. Uma busca local trouxe vidas novas, e conferi todas no jogo de hoje: 99 das 105 cenas raras têm uma vida guardada que chega lá. Faltam `cara_de_comercial`, `idh_em_queda`, `naturalizacao`, `o_papel_que_ninguem_le`, `o_tijolo_solto` e `viralizou`, que a prova do GitHub procura. Nenhum peso mudou.

**Os apps de teste 6 e 7 não saíram, por culpa do teste.** Os dois pararam no app publicado, antes de instalar o novo. A 6 eu expliquei pelo primeiro ano calmo (35% das vidas do app publicado), mas a 7 parou no mesmo ponto já com isso consertado: a explicação estava incompleta. No navegador, na mesma tela do emulador, o cartão do app publicado aparece em 80 vidas de 80, então o defeito parece ser de como o teste lê a tela do Android. Uma falha certa foi consertada: quando a leitura não saía, ele relia a tela anterior como se fosse a de agora. Se reprovar outra vez, agora ele mostra os textos que viu e a foto da tela. A versão seguinte é a 8.

## A tela da família (02/01, depois do app de teste 8)

Vieram quatro defeitos de uma foto do celular. A tela de agora está em [`infancia/familia.png`](infancia/familia.png).

| Defeito | Causa | Conserto |
|---|---|---|
| A filha de 3 anos "lembra" de uma barraca e propõe sociedade | 30 e tantas cenas de visita aceitavam qualquer filho, até bebê ou quem mora na casa | Visita agora é de gente com 18 anos ou mais, que não mora com você. Ninguém lembra do que viveu antes dos 4. Num jogo já salvo, a lembrança errada some |
| "Trabalhadora" aos 3 anos | O jeito da pessoa só tinha nome de adulto | Até os 13 tem nome de criança ("não para quieta"). Bebê ainda não mostra o dele, e quem tem menos de 5 não dá opinião sobre você |
| Retrato de adulto na criança | O rosto era o mesmo dos 3 aos 25; só a roupa mudava | Até os 11, olho grande, boca pequena e cabeça mais baixa no quadro |
| Colega dentro de "Família", "Agora não" antes da ação, "tempo com" em minúscula | A tela era uma lista só | Chama-se "Sua gente", separada em família, amizades, trabalho e quem passou. "Agora não" vem por último, e a ação começa com maiúscula |

O teste `test/a-idade-de-quem-esta-na-cena.test.ts` barra a volta: toda cena nova com um filho precisa dizer a idade dele ou ser marcada como visita.

## A prova de 2.000 vidas

- **O que falhou:** 12 cenas adultas não apareceram nem na busca de 19 mil vidas. São quase todas notícias da cidade e do país: o rio do bairro, a quadra iluminada, a enchente na rua.
- **Nenhuma é impossível.** Joguei 40 vidas para cada uma, e todas couberam em pelo menos uma. Elas perdem a vez no sorteio.
- **A causa:** dos 18 aos 30 sobra lugar para uma notícia dessas a cada quatro vidas, e centenas disputam esse lugar. Na versão publicada é igual ou pior (0,26 por vida no ramo, 0,20 lá).
- **O que fiz:** nada em peso nem em meta. O conserto é abrir lugar para essas notícias, e isso é trabalho dos 18 aos 30, que espera a infância passar.
- **Enquanto isso, a prova do ramo deve continuar vermelha** por essa meta.

## Achado e consertado nesta rodada

- **Salário mensal onde o jogo conta por ano.** Seis escolhas dos 18 em diante faziam isso. Quem pedia demissão no impulso, arranjava outro emprego e recebia o convite do antigo chefe passava a ganhar R$ 4.200 por ano. "Discordar do chefe" prometia aumento e derrubava o salário. A bancada de dinastias foi quem apontou, e a versão `c43f96d` reprovou por isso. Agora quem volta recebe o salário e o cargo que tinha, o aumento aumenta, e um teste barra a volta do erro.
- **Coisa de adulto antes dos 18.** Aplicativo de namoro, bar e anúncio de cerveja saíam no sorteio para quem tinha 16 ou 17. Um teste barra a volta.
- **Largar o emprego para criar a criança não custava nada.** Agora a casa gasta o que guardou e, quando acaba, a mãe volta ao trabalho.
- **Televisão de tubo em 2037.** A cena da televisão que sai e volta desenhava tubo em qualquer ano e trocava de aparelho no meio. Agora é tubo até 2000 e fina depois.
- **"Isso ainda volta" prometia à toa.** Agora só aparece quando há mesmo uma história marcada, e avisa quando ela só vem depois dos 18.
- **Frases erradas no Palácio:** a avó estendendo roupa e a princesa sem dinheiro para o lanche.

- **O jogo deixaria de abrir sem internet.** Com as histórias novas, o arquivo dos desenhos passou de 2 MB, o limite do que o aparelho guarda. Foi dividido em dois.
- **A roda do primeiro beijo acontecia sempre na mesma festa.** Agora é na festa, no quarto do pijama ou no ônibus da excursão, como o texto diz.

## Parado, à espera do dono

- **A leitura por quem não conhece o código.** Tentei rodar com vários leitores, que só abririam as imagens de `lancamento/infancia/`. A trava de permissão da sessão barrou, e barrou também um pedido meu de ajudantes para desenhar. Desenhei sem eles. Não contornei. Até o dono liberar, a única leitura é a de quem fez as telas, e isso não conta como independente.
- **As cenas dos 18 aos 30.** O pedido era levar o padrão para lá *se* a leitura passasse. Como ela não aconteceu, não comecei. Das histórias que começam entre 18 e 30 anos, só 4 têm desenho.

## Decidido sem perguntar, e por quê

- **Quem saiu de casa manda 30% do salário.** É o costume brasileiro para um filho, e some da sala e das cenas que não falam dele.
- **O primeiro beijo e o cigarro eletrônico têm desenho, com cuidado.** São cenas com menores: aparece o antes e o que veio depois, nunca o beijo nem a fumaça na boca.
- **A mãe parada em casa na terça-feira** só aparece com desemprego na casa, e a história vence em um ano.
- **Um teste mudou de tamanho, não de rigor.** O do padrinho exigia 2 vidas em 12 e falhou por acaso. Medi 120 vidas antes e depois da mudança: 30 em cada. Agora ele joga 60 e exige 10, a mesma proporção.
- **Um teste mudou de forma, não de rigor.** Ele exigia que só ação de antes dos 18 tivesse desenho, e o concurso começa aos 18. Agora confere que nenhuma ação da infância fica sem desenho e nenhum desenho sem ação.
- **O desenho segue a frase sorteada:** o rolê e o esporte pelo lugar, o curso pelo cartaz, o luto de preto, o retrato de quem partiu.

## Não mexi

`main`, app oficial, chave do app, dinheiro, acessos, piloto, sistemas novos.

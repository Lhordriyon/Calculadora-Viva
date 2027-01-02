# A infância inteira, tela por tela

Tirado do jogo rodando no navegador, em 360 × 780 com a letra do sistema em 1,45. Ainda no ramo de trabalho: nada disto está no app oficial.

**Para jogar esta versão no celular:** [Trajetoria-Teste.apk](https://github.com/Lhordriyon/Calculadora-Viva/releases/download/teste/Trajetoria-Teste.apk). É outro app, com outro nome. Instala ao lado do jogo, começa vazio e não toca na sua vida salva.

| Pasta | O que é |
|---|---|
| `vida-comum/` | Uma vida de família comum, em Florianópolis, do nascimento aos 18: 108 telas numeradas, na ordem |
| `vida-de-princesa/` | Uma vida que nasce no Palácio, em Rondonópolis, do nascimento aos 18: 105 telas, na ordem |
| `tres-escolhas/` | As 277 cenas que podem vir antes dos 18 ou que voltam de uma escolha dessa idade: a pergunta e, ao lado, o que acontece em **cada** escolha, inclusive quando dá errado (720 finais, com os dois momentos de cada um; as folhas 46 a 70 são as 97 histórias desenhadas por último). `indice.txt` diz em que folha está cada uma |
| `acoes-do-ano/` | As 82 ações do ano que começam antes dos 18, uma vez para cada desenho diferente (369): à esquerda o que se fez, à direita o que veio depois |
| `linhas-do-ano/` | As 169 frases dos anos sem escolha que podem sair antes dos 18, cada uma com o desenho dela |
| `raras-no-jogo-1.png` e `-2.png` | Doze das 97 histórias desenhadas por último, abertas dentro do jogo: a pergunta e os dois momentos da primeira escolha. São as doze primeiras que apareceram em infâncias jogadas por programa |
| `tres-cenas.png` | As três primeiras cenas, as que foram aprovadas |

Nenhuma tela foi escolhida por ser boa. Cada escolha aparece em duas telas seguidas: o primeiro e o segundo momento. Ficou fora só a lista de ações aberta, que repete a tela do ano logo antes dela. As escolhas destas duas vidas foram sorteadas, e por isso uma ação pode se repetir.

Em `tres-escolhas/` e `acoes-do-ano/` a câmera não é a do jogo, e alguém da ponta pode sair cortado. Nelas os nomes são de exemplo ("Léo" ocupa todos os papéis), e as palavras entre chaves, como `{porque}`, no jogo viram texto.

## A revisão das 213 telas, ponto a ponto

1. **Ano sem desenho do ato.** Feito para todos, não só os três apontados. As 169 frases que podem sair antes dos 18 têm desenho próprio, e a tela do ano abre nele, na aba "Este ano": o domingo com primos e cachorro (comum 053), a bicicleta (princesa 038), as pedras (princesa 047). A sala continua a um toque. Com mais de uma notícia, o desenho é o da frase que está escrita embaixo.
2. **Tela do ano só com o nome da escolha.** Feito. Embaixo do nome vem o que aconteceu, em frases inteiras, tantas quantas couberem. Vale nas 36 telas destas duas vidas. A história completa abre com um toque no nome da escolha.
3. **A casa que mudava.** Feito. A parede e o sofá têm uma cor só por casa, na tela do ano, nas cenas e no quarto, de dia e de noite. O sofá rosa (042) e o azul da noite (019) viraram o cinza da família. A televisão nova fica no mesmo móvel nos dois momentos (048 e 049).
4. **História que se contradiz.** Feito. Quem assinou com a faculdade particular aos 17 só escolhe o curso aos 18, e o texto diz isso (105). O galo fica: está na carta do síndico, no sofá, na cerca do sítio e no domingo da visita (099 a 101). Quem levou os dois ganhou uma terceira saída, mandar só o galo.
5. **A lista anterior, que tinha ficado sem resposta.** Feito.
   - Casamento: no quintal com varal de luzes, no salão da igreja com janela em arco, ou no salão claro, conforme o texto. O véu foi redesenhado (folha 63).
   - Casal do namoro: agora há areia embaixo dos pés, e a água fica atrás (65).
   - Bebê: tem rosto, braço, perna e macacão, no colo e no berço (58 e 66).
   - Cigarro eletrônico: nenhuma fumaça sai da boca de ninguém (46).
   - `quem_le_a_carta` passou para a soleira, com fila na calçada, e termina numa aula à luz do lampião; `a_assinatura` ficou à mesa, com os filhos de quem espera a carta olhando. `o_trem_do_retrato` mostra a fotografia da estação, com o trem; `o_retrato_sem_respirar` ficou no estúdio (59, 62 e 63).

## Os seis pedidos da revisão anterior

1. **O dinheiro da família.** Feito. Quem perde o emprego derruba a renda da casa no mesmo ano, e ela volta quando o emprego volta. Quem larga o emprego para criar a criança também: a casa vive do que guardou e, quando acaba, a mãe volta ao trabalho com o salário que tinha. Na vida comum daqui dá para ver: R$ 6,9 mil por mês, R$ 4,2 mil quando o pai perde o emprego, R$ 8,6 mil quando os dois trabalham, e R$ 6,8 mil quando ele perde o emprego de novo. A televisão vai embora aos 4 e volta aos 9, no ano em que a mãe arruma trabalho. Quem nasce no Palácio não recebe bico nem concurso aos 18.
2. **Lugar errado.** Feito. O show é no estádio, o comício é na feira, o trabalho do pai é o da profissão dele, e o passeio no mercado tem banca, queijo e quem venda. Depois, cada frase que o jogo pode sortear foi posta ao lado do desenho dela, na pergunta, na resposta e na ação do ano, e cerca de cinquenta não batiam: a fila da padaria era uma repartição, o luto de um ano atrás era um velório, o violão do armário estava num bar. Todas corrigidas.
3. **O segundo momento.** Feito em todos os 720 finais e nas 82 ações do ano que começam antes dos 18.
4. **Repetição.** Feito no desenho: o passeio com alguém, o presente, o primeiro encontro, o gibi, as perguntas e a conversa com o amigo mudam conforme o texto sorteado. Quem escolhe a mesma ação todo ano ainda repete: uns têm um desenho só.
5. **Detalhes.** Feito: óculos, corpos flutuando, lousa, papel de parede, nome comprido na placa. Nesta rodada, também dois sóis no mesmo céu, duas luas, placa cortada na tela alta, pipa em cima da janela e a princesa que "morava em quitinete".
6. **As 18 escolhas que não voltavam.** Feito, com dezesseis cenas novas. Toda escolha encenada que se abre antes dos 15 deixa marca à vista ou abre uma história antes dos 18. A exceção é a cápsula do tempo, que só volta depois, de propósito.

## A lista de 01/01, ponto a ponto

1. **Pesos das cenas raras.** Voltaram ao que eram. Cena rara que o teste direto alcança é aviso; só a impossível reprova.
2. **Texto cortado na tela do ano.** Nas 36 telas do ano destas duas vidas, com a letra em 1,45, nenhuma frase sai cortada, e o marco dourado aparece com a borda inteira. Se sobrar notícia abaixo da dobra, a linha "Suas escolhas" avisa "↓ tem mais".
3. **Desenhos repetidos.** Cofrinho, quintal, videogame, prova, rua à noite, rabisco, brigas, vulcões e praia mudam com o texto.
4. **A notícia que chegou ao pai e não aparecia.** O que ainda não foi lido passa na frente do que já foi.
5. **Cabelo grisalho.** A mãe só fica grisalha mais tarde.
6. **Histórias só de texto.** Continuam fora da infância até terem desenho.
7. **As duas vidas.** Jogadas de novo, inteiras, nesta versão. Quem fez leu as 213 telas.

**O que essa leitura achou, e já está certo:** a viagem de barco desenhada numa estrada; a corda de olho fechado que terminava em nó; a televisão que nunca voltava, mesmo com os pais trabalhando; o rei trabalhando num escritório com computador; o aperto de mão secreto igual nos dois momentos; a família de milhões pagando o cursinho em 12 vezes; "lavaram tudo de novo" sem ninguém lavando; e "entrou no mar até a cintura" com a pessoa deitada na areia.

## O que ficou de fora

- Dos 18 em diante, só dois consertos: o salário errado de seis escolhas, e a briga de bar, a tatuagem e o karaokê, que agora começam aos 18.
- 101 histórias que podem começar antes dos 18 continuam só com texto. Quase todas são de adulto e raríssimas nessa idade: a faculdade aos 17, a carreira de ator ou de jogador, morar em outro país. Em 8.391 cenas vividas antes dos 18, em todas as épocas, três ficaram sem desenho.
- Arte de fora: nenhuma, por ordem.

## A leitura: o que ainda está feio, confuso ou repetido

Quem leu estas telas foi quem as fez, uma por uma. **Não é uma leitura independente.**

**Feio**
- Com texto muito comprido, a cena encolhe e perde o alto: o "WELCOME" da escola bilíngue e o balão da porta quebrada, na cena do biscoito, ficam cortados.
- Cenas com quatro ou cinco pessoas na largura ficam pequenas.
- Um balão de pensamento ou um calendário, às vezes, tapa os desenhos guardados na parede do quarto.

**Confuso**
- Nas telas da princesa, "Isso ainda volta" às vezes fala de algo que só volta depois dos 18: a cápsula do tempo, o ENEM, a galinha. No jogo, agora o aviso diz "mas só depois dos 18", e some quando nada ficou marcado.
- Recusar a vacina rende +1 de felicidade na hora. O texto agora avisa ("sarampo não ouve áudio"), e o surto, depois, cobra.

**Repetido**
- Na vida comum, o picolé aparece duas vezes com o mesmo primeiro desenho; o segundo muda.
- Na infância da princesa, a louça aparece três vezes: o primeiro desenho é o mesmo, e o segundo muda com a frase.
- Quem escolhe a mesma ação em anos seguidos pode ver o mesmo desenho.

## Medido

O número de escolhas e de finais sai do conteúdo, por programa. A prova de 10.000 vidas não foi rodada, por ordem: no ramo roda a de 2.000, com as mesmas metas.

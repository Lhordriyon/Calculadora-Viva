# O estado dos 0 aos 18

Atualizado em 02/01/2027 (UTC). Tudo está só no ramo de trabalho. O jogo oficial, na web e no celular, não mudou.

## Pronto

| Pedido | Como está |
|---|---|
| Testes, 2.000 vidas, auditoria e régua da tela | Auditoria: nenhum problema. Dinastias: 9 de 9 sem quebra. Régua: 70 de 70. Testes e 2.000 vidas rodam na versão que acabou de subir; o resultado entra aqui |
| Telas novas em `infancia/` | Duas vidas inteiras, 180 cenas com as escolhas lado a lado (471 finais), 82 ações do ano |
| Os pontos da lista das 9h36 | Conferidos na tela. Um por um em [`infancia/LEIA-ME.md`](infancia/LEIA-ME.md) |
| Histórias só de texto | 19 ganharam desenho próprio: a pergunta e os dois momentos de cada final |
| Parede de casa | A quinta lembrança não cobre a primeira |

De cada 100 cenas antes dos 18, 97 têm desenho (medido em 96 infâncias jogadas por programa, antes das últimas sete histórias desenhadas).

## Achado e consertado nesta rodada

- **Salário mensal onde o jogo conta por ano.** Seis escolhas dos 18 em diante faziam isso. Quem pedia demissão no impulso, arranjava outro emprego e recebia o convite do antigo chefe passava a ganhar R$ 4.200 por ano. "Discordar do chefe" prometia aumento e derrubava o salário. A bancada de dinastias foi quem apontou, e a versão `c43f96d` reprovou por isso. Agora quem volta recebe o salário e o cargo que tinha, o aumento aumenta, e um teste barra a volta do erro.
- **Coisa de adulto antes dos 18.** Aplicativo de namoro, bar e anúncio de cerveja saíam no sorteio para quem tinha 16 ou 17. Um teste barra a volta.
- **Largar o emprego para criar a criança não custava nada.** Agora a casa gasta o que guardou e, quando acaba, a mãe volta ao trabalho.
- **Televisão de tubo em 2037.** A cena da televisão que sai e volta desenhava tubo em qualquer ano e trocava de aparelho no meio. Agora é tubo até 2000 e fina depois.
- **"Isso ainda volta" prometia à toa.** Agora só aparece quando há mesmo uma história marcada, e avisa quando ela só vem depois dos 18.
- **Frases erradas no Palácio:** a avó estendendo roupa e a princesa sem dinheiro para o lanche.

## Parado, à espera do dono

- **A leitura por quem não conhece o código.** Tentei rodar com vários leitores, que só abririam as imagens de `lancamento/infancia/`. A trava de permissão da sessão barrou. Não contornei. Até o dono liberar, a única leitura é a de quem fez as telas, e isso não conta como independente.
- **As cenas dos 18 aos 30.** O pedido era levar o padrão para lá *se* a leitura passasse. Como ela não aconteceu, não comecei. Das histórias que começam entre 18 e 30 anos, só 4 têm desenho.

## Decidido sem perguntar, e por quê

- **Quem saiu de casa manda 30% do salário.** É o costume brasileiro para um filho, e some da sala e das cenas que não falam dele.
- **Ficaram sem desenho, de propósito:** o primeiro beijo e o cigarro eletrônico na festa. São cenas com menores, e o texto basta.
- **A mãe parada em casa na terça-feira** só aparece com desemprego na casa, e a história vence em um ano.
- **Um teste mudou de tamanho, não de rigor.** O do padrinho exigia 2 vidas em 12 e falhou por acaso. Medi 120 vidas antes e depois da mudança: 30 em cada. Agora ele joga 60 e exige 10, a mesma proporção.
- **Um teste mudou de forma, não de rigor.** Ele exigia que só ação de antes dos 18 tivesse desenho, e o concurso começa aos 18. Agora confere que nenhuma ação da infância fica sem desenho e nenhum desenho sem ação.
- **O desenho segue a frase sorteada:** o rolê e o esporte pelo lugar, o curso pelo cartaz, o luto de preto, o retrato de quem partiu.

## Não mexi

`main`, app oficial, chave do app, dinheiro, acessos, piloto, sistemas novos.

# A infância inteira, tela por tela

Tirado do jogo rodando no navegador, em 360 × 780 com a letra do sistema em 1,45. Ainda no ramo de trabalho: nada disto está no app oficial.

**Para jogar esta versão no celular:** [Trajetoria-Teste.apk](https://github.com/Lhordriyon/Calculadora-Viva/releases/download/teste/Trajetoria-Teste.apk). É outro app, com outro nome. Instala ao lado do jogo, começa vazio e não toca na sua vida salva.

| Pasta | O que é |
|---|---|
| `vida-comum/` | Uma vida de classe baixa, em Palmas, do nascimento aos 18: 99 telas numeradas, na ordem |
| `vida-de-princesa/` | Uma vida que nasce no Palácio, em Feira de Santana, do nascimento aos 18: 105 telas, na ordem |
| `tres-escolhas/` | As 158 cenas que podem vir antes dos 18 ou que voltam de uma escolha dessa idade: a pergunta e, ao lado, o que acontece em **cada** escolha, inclusive quando dá errado (414 finais, com os dois momentos de cada um). `indice.txt` diz em que folha está cada uma |
| `acoes-do-ano/` | As 81 ações do ano que começam antes dos 18, uma vez para cada desenho diferente (364): à esquerda o que se fez, à direita o que veio depois |
| `tres-cenas.png` | As três primeiras cenas, as que foram aprovadas |

Nenhuma tela foi escolhida por ser boa. Cada escolha aparece em duas telas seguidas: o primeiro e o segundo momento. Ficou fora só a lista de ações aberta, que repete a tela do ano logo antes dela. As escolhas destas duas vidas foram sorteadas, e por isso uma ação pode se repetir.

Em `tres-escolhas/` e `acoes-do-ano/` a câmera não é a do jogo, e alguém da ponta pode sair cortado. Nelas os nomes são de exemplo ("Léo" ocupa todos os papéis), e as palavras entre chaves, como `{porque}`, no jogo viram texto.

## Os seis pedidos da última revisão

1. **O dinheiro da família.** Feito. Quem perde o emprego derruba a renda da casa no mesmo ano, e ela volta quando o emprego volta. Na vida comum, vai de R$ 6,1 mil a R$ 3,9 mil. Quem nasce no Palácio não recebe bico nem concurso aos 18.
2. **Lugar errado.** Feito. O show é no estádio, o comício é na feira, o trabalho do pai é o da profissão dele, e o passeio no mercado tem banca, queijo e quem venda. Depois, cada frase que o jogo pode sortear foi posta ao lado do desenho dela, na pergunta, na resposta e na ação do ano, e cerca de cinquenta não batiam: a fila da padaria era uma repartição, o luto de um ano atrás era um velório, o violão do armário estava num bar. Todas corrigidas.
3. **O segundo momento.** Feito em todos os 414 finais e nas 81 ações do ano que começam antes dos 18.
4. **Repetição.** Feito no desenho: o passeio com alguém, o presente, o primeiro encontro, o gibi, as perguntas e a conversa com o amigo mudam conforme o texto sorteado. Quem escolhe a mesma ação todo ano ainda repete: uns têm um desenho só.
5. **Detalhes.** Feito: óculos, corpos flutuando, lousa, papel de parede, nome comprido na placa. Nesta rodada, também dois sóis no mesmo céu, duas luas, placa cortada na tela alta, pipa em cima da janela e a princesa que "morava em quitinete".
6. **As 18 escolhas que não voltavam.** Feito, com dezesseis cenas novas. Toda escolha encenada que se abre antes dos 15 deixa marca à vista ou abre uma história antes dos 18. A exceção é a cápsula do tempo, que só volta depois, de propósito.

## O que ficou de fora

- Dos 18 em diante, nada mudou.
- As histórias da infância que são só texto continuam sem desenho próprio. Antes dos 18, elas só entram depois que as desenhadas daquela idade já foram lidas no aparelho.
- Arte de fora: nenhuma, por ordem.

## A leitura: o que ainda está feio, confuso ou repetido

Quem leu estas telas foi quem as fez, uma por uma. **Não é uma leitura independente.**

**Feio**
- Com texto muito comprido, a cena encolhe e perde o alto: o "WELCOME" da escola bilíngue e o balão da porta quebrada, na cena do biscoito, ficam cortados.
- Cenas com quatro ou cinco pessoas na largura ficam pequenas.
- Um balão de pensamento ou um calendário, às vezes, tapa os desenhos guardados na parede do quarto.
- No Palácio, aos 17, com cinco coisas guardadas falta prego, e a quinta cobre a primeira.

**Confuso**
- "Isso ainda volta" às vezes fala de algo que só volta depois dos 18: a cápsula do tempo, o ENEM, a galinha.
- Recusar a vacina rende +1 de felicidade na hora, sem sinal de que foi má ideia. O surto, depois, cobra.

**Repetido**
- O São João tem dois segundos momentos para muitos textos: quem vai três anos seguidos vê o mesmo banco.
- Lavar a louça, no Palácio, conta uma piada só, com final diferente.
- Estudar para concurso, aos 18, mostra o mesmo desenho nos dois momentos.

## Medido

O número de escolhas e de finais sai do conteúdo, por programa. A prova de 10.000 vidas não foi rodada, por ordem: no ramo roda a de 2.000, com as mesmas metas.

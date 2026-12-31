# Uma vida que passa de um jogo para o outro (proposta)

**Isto é um desenho. Não há código no jogo, e o formato é decisão do dono.** "O outro mundo" é o outro jogo do dono, onde as pessoas vivem num lugar o tempo todo. Aqui, uma pessoa vive uma vida, ano a ano. Não li o código de lá: o que digo dele é suposição e está marcado com ⚠.

## A ideia em uma frase

Os dois jogos não trocam pessoas nem números. **Trocam fatos**, cada um com quatro partes: **quem, onde, o que houve e por causa de quê**. Cada jogo conta o fato com as palavras dele.

## O registro

```json
{
  "id": "trajetoria:7f3a:112",
  "ano": 2047,
  "quem": { "id": "trajetoria:7f3a:p1", "nome": "Helena Prado", "nasceu": 2026 },
  "com": [{ "id": "trajetoria:7f3a:p6", "nome": "Ícaro Dias", "laco": "amizade" }],
  "onde": { "pais": "Brasil", "cidade": "Imperatriz" },
  "oQue": "ajudou",
  "texto": "trabalhou de graça na barraca de Ícaro",
  "porCausaDe": ["trajetoria:7f3a:97"]
}
```

- **`id`** diz de que jogo e de que vida veio, e não se repete. O mesmo fato lido duas vezes entra uma vez só.
- **`oQue`** é uma palavra de uma lista curta, que os dois jogos entendem. **`texto`** é a frase de quem viveu: quem não conhece a palavra ainda mostra a frase.
- **`porCausaDe`** aponta outros fatos. Sem causa conhecida, fica vazio. Nenhum dos dois inventa.

**A lista de palavras (12):** nasceu, morreu, estudou, trabalhou, fundou, governou, mudou, casou, separou, ajudou, magoou, perdoou.

## O que o Trajetória já tem e o que falta

O livro da vida já guarda o ano, a pessoa, a frase, as causas e o que mudou. Medi 200 vidas, só com os fatos que contam a vida (o marco, o cargo, a empresa, a família, a morte):

| Medida | Resultado | O que quer dizer |
|---|---|---|
| Fatos por vida | 25 | cabe num arquivo pequeno |
| Cabem numa das palavras acima | 60% | o resto é a briga com o concorrente (14%) e marcos pessoais, como o primeiro dia de aula |
| Já dizem a causa | 37% | muitos são o começo da corrente (nascer, a morte de alguém) |
| Já dizem com quem foi | 36% | |

Falta só o tradutor: `id` que valha fora do aparelho, a palavra de cada fato e o lugar escrito em cada um (hoje ele sai da última mudança de cidade).

## As três trocas, da mais simples para a mais ousada

1. **A vida vira lembrança lá.** Ao morrer, quem jogou exporta os fatos dela. No outro mundo, ⚠ alguém pode citá-la: "aqui morou uma mulher que dava aula na garagem". Ninguém muda, só se lembra.
2. **Alguém de lá nasce aqui.** Uma pessoa do outro mundo vira origem de uma vida: a cidade, a família e dois ou três fatos anteriores. As cenas citam esses fatos como citam os de um antepassado, com o motor que já existe (`eco.ts`).
3. **O que se fez aqui mexe lá, e volta.** Uma padaria aberta numa vida existe na rua do outro mundo. Anos depois, um fato de lá volta ("a padaria fechou") e vira cena para quem herdou. Só faz sentido se as duas primeiras forem boas.

## Regras que eu manteria

- **O vivido não muda.** Um fato que chega acrescenta. Nunca corrige o passado de ninguém.
- **Dinheiro e números não atravessam.** Cada jogo tem a própria economia, e as contas daqui fecham real por real. Entra "fundou uma padaria", nunca "tem R$ 2 milhões".
- **Sem servidor.** É um arquivo que a pessoa exporta e abre, como o save.
- **Desconhecido não quebra.** Palavra nova ou campo a mais: mostra a frase e segue. O arquivo diz a versão do formato.
- **Só sai com um toque de quem jogou,** e só com nomes de personagem.

## O que você decide

| Pergunta | O que eu faria | Por quê |
|---|---|---|
| Qual troca vem primeiro? | A 1 | É só leitura: se não emocionar, para aí, e custou pouco |
| A lista de 12 palavras serve? | Sim, e crescer só quando um fato importante não couber | Lista longa vira dois jogos traduzindo um ao outro para sempre |
| Quem manda se os dois discordam (viva lá, morta aqui)? | Cada jogo manda no que aconteceu nele, e o fato diz de onde veio | Evita apagar a história de alguém |
| O tempo é o mesmo? | Não: o fato leva o ano, e cada jogo encaixa no seu | ⚠ Aqui um toque é um ano, e lá talvez seja um dia |

## O primeiro experimento, quando você disser sim

Exportar 20 vidas, sem mexer no jogo, e pedir ao outro mundo só uma coisa: que uma pessoa de lá conte uma delas em duas frases. **Dá certo se você reconhecer a vida pelas duas frases em 15 das 20.** Se não der, o problema é o registro, e se conserta antes de escrever qualquer mecânica.

## Os três cadernos que vêm depois

Os três ficam só no Trajetória e servem mesmo que a troca nunca exista. Cada um testa uma parte do registro.

| Ordem | Caderno | O que se vive | O que ele prova do registro |
|---|---|---|---|
| 1 | A verdade que custa uma amizade | Um fato errado corre, alguém se retrata, e só muda de ideia quem recebeu a mensagem | **quem soube**: um fato que ninguém entregou não muda ninguém |
| 2 | A casa de portas diferentes | Cada morador aceita, recusa ou vai embora, e a conta se divide só daí em diante | **com quem**: o que já aconteceu não se apaga quando alguém sai |
| 3 | O domingo que ninguém vende | Um costume continua quando alguém além de quem começou quer repetir | **o que houve**: um fato pequeno que vale por se repetir |

O primeiro vem antes porque é o mais arriscado: se a opinião mudar à distância, sem ninguém contar, a troca entre os dois jogos teria o mesmo defeito.

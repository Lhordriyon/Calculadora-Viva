# Leitura de 20 vidas: os erros de texto e de lógica, por causa

- **Lidas:** 20 vidas inteiras, do nascimento à morte (sementes 1 a 20, cinco de cada estratégia).
- **Achados:** 578. Resistiram a um segundo leitor 429; caíram 149.
- **Causas:** os 429 achados confirmados nascem de 152 causas, porque o mesmo defeito aparece em várias vidas.
- **Peso das causas:** 20 quebram a história, 95 incomodam e 37 são detalhes.
- **As três mais graves:** o bebê recém-nascido que fala (5 vidas); quem foi condenado, ou recusou a eleição, continua se elegendo (3 vidas); a adoção que nunca chega para quem mora fora (2 vidas).

Este é um retrato parcial. O plano era ler 100 vidas, e a leitura parou nas 20 primeiras. O lote seguinte, de 40, foi interrompido antes de entregar qualquer achado, e nada dele entrou aqui.

## Como foi feito

- **Versão lida:** commit `1b99930` de `claude/brave-shannon-s2q17t`. Nada foi corrigido.
- **As vidas:** saíram de `npm run vida -- <semente> <estratégia>`. Esse comando pula as linhas de regra que aparecem na tela (promoção, nome sujo, etapas do sonho); elas foram lidas junto, para ninguém acusar um sumiço que não existe.
- **A leitura:** cada leitor leu duas vidas, linha por linha. Os registros mostram que todas as entradas das 20 vidas foram abertas.
- **A conferência:** outro leitor releu a vida, a história no conteúdo e a regra no código, tentando derrubar cada achado.
- **O peso de uma causa** é o do seu achado mais grave. A ordem dentro de cada parte é pelo número de vidas atingidas.
- **Os consertos são sugestões** tiradas da leitura do código. Nenhum foi testado.

## Quebram a história (20 causas, 77 achados)

Quem lê percebe que a vida se contradiz ou perdeu um pedaço importante.

### O fim de um plano vencido usa o texto de quem não fez nada

- **Tamanho:** 10 achados, em 8 vidas.
- **Exemplo:** “Trinta e cinco anos atrás dos holofotes, e eles nunca vieram do jeito sonhado. O violão, a câmera e a camisa continuam no armário, prontos para um dia que ainda pode chegar.” (semente 3, arriscada, 50 anos, #386). Contra: “✦ Virar estrela: gente parando você na rua para uma foto. 3 de 3 etapas do sonho; agora falta só ele.” (#385)
- **Onde nasce:** `conteudo/mundo.json:1112`, `src/motor/projetos.ts:208`
- **Conserto sugerido:** No fim por prazo, escolher a frase pelo que foi vivido: etapas cumpridas, carreira, namoro, viuvez, quem mora na casa. Tirar o número fixo de anos.

### Cena de quem está perto aparece com quem mora longe

- **Tamanho:** 10 achados, em 8 vidas.
- **Exemplo:** “A cadeira de Gabriela ficou no lugar de sempre, e ninguém em casa senta nela. O rádio amanheceu ligado na estação dela.” (semente 11, arriscada, 32 anos, #227). Contra: “Morava longe e era de perto.” (#226)
- **Onde nasce:** `conteudo/storylets/50-familia.json:226`, `conteudo/storylets/56-relacoes-vivas.json:49`, `conteudo/storylets/60-acoes.json:604`, `conteudo/storylets/94-gente.json:317` e mais 3
- **Conserto sugerido:** Exigir que a pessoa more perto, ou criar versão por telefone ou com viagem.

### A cena não olha o trabalho que a pessoa já tem

- **Tamanho:** 12 achados, em 7 vidas.
- **Exemplo:** “O chefe da cozinha viu você consertar a planilha da firma em dez minutos. "O que você fazia no seu país?" Você respondeu. Ele parou de cortar cebola.” (semente 20, aleatória, 53 anos, #346). Contra: “Subiu de cargo: agora é professor titular, com R$ 34 mil por mês.” (#308)
- **Onde nasce:** `conteudo/storylets/20-juventude.json:236`, `conteudo/storylets/74-outro-pais.json:165`, `conteudo/storylets/92-empresa.json:769`, `conteudo/storylets/99-pais.json:817` e mais 6
- **Conserto sugerido:** Ler carreira, cargo, empresa e aposentadoria antes de oferecer vaga, emprego ou aumento; se a cena mudar a função, mudar também o estado.

### A cena fala da casa sem olhar o imóvel em que a pessoa mora

- **Tamanho:** 8 achados, em 6 vidas.
- **Exemplo:** “Hoje, à tarde, você percebeu que a última voz que ouviu foi a do elevador, e foi ontem. A casa está limpa. É isso que assusta: ninguém para sujar.” (semente 13, primeira, 78 anos, #508). Contra: “Vazou a planilha de gastos do Palácio: quarenta mil reais por mês só em flores.” (#528)
- **Onde nasce:** `conteudo/storylets/77-velhice.json:34`, `conteudo/storylets/58-sonhos.json:228`, `conteudo/storylets/77-justica.json:96`, `conteudo/storylets/93-vida-adulta.json:87`
- **Conserto sugerido:** Condicionar corredor, quintal, elevador, vizinho de cima e aluguel ao tipo de moradia.

### O bebê que acabou de nascer é tratado como o irmão mais velho

- **Tamanho:** 5 achados, em 5 vidas.
- **Exemplo:** “Nasceu Vanessa, numa madrugada de chuva. Vanessa olhou dentro do berço e perguntou quando devolvem.” (semente 1, primeira, 37 anos, #227). Contra: “O berço de Alice ia para doação hoje.” (#227)
- **Onde nasce:** `conteudo/storylets/56-filhos.json:18`
- **Conserto sugerido:** Guardar quem era o caçula antes do parto e usar essa pessoa no resultado; conferir se ela já fala.

### O fim do namoro esquece os filhos do casal

- **Tamanho:** 4 achados, em 4 vidas.
- **Exemplo:** “Na volta, pediu para descer duas quadras antes de casa, e não era pela vaga. Acabou ali, no meio-fio.” (semente 15, arriscada, 36 anos, #266). Contra: “Foram meses de papelada e uma tarde de abraço. O quarto encheu de uma vez: de fralda, de visita e de um choro que você já reconhece de longe.” (#200)
- **Onde nasce:** `conteudo/storylets/56-ex.json:3`
- **Conserto sugerido:** Criar versão para casal com filhos e para união de muitos anos, dizendo com quem as crianças ficam.

### A cena de sair de casa não olha a vida de quem sai

- **Tamanho:** 4 achados, em 4 vidas.
- **Exemplo:** “Simone comentou, sem olhar para você, que "tem gente da sua idade que já mora sozinha". Um quarto no bairro vizinho custa R$ 1,2 mil por mês.” (semente 19, arriscada, 29 anos, #200). Contra: “Vocês dividem a cama, as contas e a senha da internet, e quase mais nada.” (#137)
- **Onde nasce:** `src/motor/familia.ts:1017`, `conteudo/storylets/20-juventude.json:92`
- **Conserto sugerido:** Não abrir a cena para quem já mora com o par ou tem filho; olhar dinheiro, classe e estudo antes de oferecer o quarto barato.

### Recusar a eleição numa cena não impede a candidatura no mesmo ano

- **Tamanho:** 3 achados, em 3 vidas.
- **Exemplo:** “Deixar para a próxima: A chapa fechou sem você. No domingo da urna, você ficou reparando em como a escola estava mal pintada.” (semente 6, cautelosa, 34 anos, #223). Contra: “Eleições de 2060: você foi eleito vereador de Pelotas, com 63% dos votos e uma campanha de R$ 30 mil.” (#225)
- **Onde nasce:** `src/motor/poder.ts:109`, `conteudo/storylets/99-poder.json:1531`
- **Conserto sugerido:** Gravar a recusa com o ano da eleição e fazer a regra da candidatura ler essa marca.

### A despedida e o velório não olham de que a pessoa morreu

- **Tamanho:** 3 achados, em 3 vidas.
- **Exemplo:** “Sua avó se foi aos 84 anos, de um infarto, na fila do banco. O velório encheu. Ela pediu para abrir a janela e perguntou se você tinha comido. Você tinha.” (semente 8, aleatória, 41 anos, #254)
- **Onde nasce:** `src/motor/familia.ts:267`, `conteudo/mundo.json:4502`, `conteudo/storylets/40-velhice.json:390`
- **Conserto sugerido:** Escolher a despedida pela causa sorteada; a de cabeceira só para morte por doença.

### Dá para mudar o jeito de atuar em outros países sem estar em nenhum

- **Tamanho:** 3 achados, em 3 vidas.
- **Exemplo:** “Agora a ordem lá fora é outra: ouvir antes. Gente de lá na direção. Custa 15% a mais, e o risco cai para menos da metade.” (semente 16, aleatória, 21 anos, #104). Contra: “Carteira assinada, vale-refeição e um fone que aperta a orelha oito horas por dia.” (#87)
- **Onde nasce:** `src/motor/frente-operar.ts:73`
- **Conserto sugerido:** Esconder ou desabilitar a ordem enquanto não houver operação lá fora.

### Cenas do sonho de estrela supõem que toda estrela canta

- **Tamanho:** 3 achados, em 2 vidas.
- **Exemplo:** “Duzentos shows, quarenta cidades, um hotel igual ao outro. Na última noite, o estádio cantou a sua música sem você precisar cantar.” (semente 18, cautelosa, 30 anos, #188). Contra: “Subiu de cargo: agora é titular de time grande, com R$ 28 mil por mês.” (#139)
- **Onde nasce:** `conteudo/storylets/58-sonhos.json:294`, `conteudo/storylets/59-segundo-ato.json:6`
- **Conserto sugerido:** Trocar show, refrão e música por palavras da carreira (jogador, ator, escritor, influenciador), ou exigir a carreira de música.

### A adoção começada fora do Brasil nunca chega nem é desfeita

- **Tamanho:** 2 achados, em 2 vidas.
- **Exemplo:** “Maitê arrumou a estante por ordem de altura antes de a assistente social chegar. Agora é esperar o telefone.” (semente 18, cautelosa, 38 anos, #264)
- **Onde nasce:** `conteudo/storylets/93-vida-adulta.json:1372`, `src/motor/diretor.ts:423`
- **Conserto sugerido:** Fazer a chegada caber também fora do Brasil ou, se não couber, contar o fim da espera e apagar a marca da fila.

### Quem foi condenado e perdeu os direitos políticos continua se elegendo

- **Tamanho:** 2 achados, em 2 vidas.
- **Exemplo:** “Eleições de 2096: 48% dos votos para prefeito de Brasília não bastaram. Foi a 2ª derrota, e a campanha custou R$ 600 mil.” (semente 2, cautelosa, 70 anos, #542). Contra: “Condenado em segunda instância. Perdeu o cargo, os direitos políticos e as fotos com gente importante.” (#541)
- **Onde nasce:** `src/motor/poder.ts:93`
- **Conserto sugerido:** Fazer a regra da candidatura ler a marca de condenado e mostrar o motivo no botão.

### O remorso por alguém que morreu nasce de uma culpa que não tem morte nenhuma

- **Tamanho:** 2 achados, em 2 vidas.
- **Exemplo:** “No meio de um dia qualquer, escovando os dentes, bate a lembrança de quem morreu sem vocês acertarem as contas. Dá vontade de ligar, e não tem para quem.” (semente 20, aleatória, 62 anos, #417). Contra: “Pedir que ela mude de tema: Ela mudou de tema e, em dezembro, de universidade. O erro continua lá, na página onze.” (#282)
- **Onde nasce:** `conteudo/storylets/56-relacoes-vivas.json:263`, `conteudo/storylets/75-oficios.json:1268`
- **Conserto sugerido:** Separar as duas marcas: remorso por pessoa e culpa por ato.

### Desistir do sonho de governar diz que a pessoa largou a política, mesmo no meio do mandato

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Você largou a política. Os amigos da época ainda ligam em ano de eleição, e você deixa tocar.” (semente 16, aleatória, 49 anos, #321). Contra: “Você disse que ainda não sabia, e foi a resposta mais aplaudida do seu mandato.” (#320)
- **Onde nasce:** `conteudo/mundo.json:1268`
- **Conserto sugerido:** Dar um texto próprio para quem está no cargo.

### A morte "na cheia" olha a cidade de quem joga, não a de quem morreu

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Sua mãe morreu aos 83 anos, na cheia que levou a rua de baixo.” (semente 14, cautelosa, 53 anos, #315). Contra: “A sirene do morro tocou no Sul, e dessa vez era verdade. De manhã, faltava um pedaço da encosta.” (#312)
- **Onde nasce:** `conteudo/mundo.json:766`
- **Conserto sugerido:** Só permitir essa causa quando a pessoa mora na região da cheia.

### O nome da rua some: a cena troca o texto pelo nome de quem joga

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “João Em troca, quer o seu para uma praça com o nome da sogra dele. A rua, por enquanto, se chama Projetada 4 e não tem esgoto.” (semente 6, cautelosa, 55 anos, #374)
- **Onde nasce:** `conteudo/storylets/99-poder.json:1261`, `src/motor/contexto.ts:63`
- **Conserto sugerido:** O trecho se chama "nome", palavra reservada. Trocar o nome do trecho e fazer o validador recusar trechos com nome reservado.

### Aceitar o casamento real troca o par sem dizer nada do namoro que existia

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Aceitar o casamento arranjado: Cerimônia na catedral, trezentos convidados e um beijo ensaiado. Simone é educada, distante e ótima em jantar de Estado.” (semente 13, primeira, 30 anos, #166). Contra: “Ana contou a mesma história duas vezes, e a segunda foi melhor, e você se apaixonou.” (#160)
- **Onde nasce:** `conteudo/storylets/96-linhagens.json:89`
- **Conserto sugerido:** Não abrir a cena para quem tem par, ou contar o fim do namoro.

### O amigo que "sumiu" foi visto no ano anterior

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Patrícia sumiu por quase um ano: não respondia, não aparecia, não postava.” (semente 14, cautelosa, 55 anos, #335). Contra: “Você ligou para Patrícia sem ter o que resolver e não olhou para o relógio. Patrícia te contou o que não conta para ninguém.” (#331)
- **Onde nasce:** `conteudo/storylets/94-gente.json:304`
- **Conserto sugerido:** Pedir mais anos sem contato antes da cena.

### A cena do botão vem depois de a pessoa já ter desenterrado o botão e confessado

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “No meio da terra, você achou o botão do rádio. Ela nem levantou os olhos. "Achou? Está aí faz 15 anos."” (semente 4, aleatória, 23 anos, #121). Contra: “Você desenterrou o botão da samambaia, lavou na pia e pôs na mão de Rafaela.” (#57)
- **Onde nasce:** `conteudo/storylets/59-segredos-de-casa.json:232`
- **Conserto sugerido:** Conferir a marca da confissão na hora de mostrar e tirar a cena da agenda.

## Incomodam (95 causas, 290 achados)

O texto está errado, mas a história continua de pé.

### Cenas que voltam não têm texto para a segunda vez

- **Tamanho:** 16 achados, em 11 vidas.
- **Exemplo:** “A Transportadora Cavalcanti chegou no osso: o banco cortou o crédito. O contador mandou um áudio de seis minutos que, resumido, diz "fecha".” (semente 19, arriscada, 31 anos, #222). Contra: “A Transportadora Cavalcanti chegou no osso: o caixa zerou. O contador mandou um áudio de seis minutos que, resumido, diz "fecha".” (#168)
- **Onde nasce:** `conteudo/storylets/58-sonhos.json:813`, `conteudo/storylets/56-irmaos.json:56`, `conteudo/storylets/92-empresa.json:40`, `conteudo/storylets/91-piloto.json:578` e mais 6
- **Conserto sugerido:** Dar abertura e resultado próprios para a volta, ou não deixar a cena voltar.

### Ações repetidas devolvem a mesma frase, palavra por palavra

- **Tamanho:** 22 achados, em 10 vidas.
- **Exemplo:** “Sem data nenhuma, você deu a Mariana uma caminha de bicho que ninguém vai usar, porque o bicho prefere o sofá.” (semente 14, cautelosa, 51 anos, #303). Contra: “Sem data nenhuma, você deu a Mariana uma caminha de bicho que ninguém vai usar, porque o bicho prefere o sofá.” (#270)
- **Onde nasce:** `conteudo/storylets/60-acoes.json:111`, `conteudo/storylets/56-relacoes-vivas.json:3`, `conteudo/storylets/74-outro-pais.json:656`, `conteudo/storylets/75-oficios.json:3224`
- **Conserto sugerido:** Lembrar as aberturas já lidas na vida e usar a linha curta quando elas acabarem; escrever mais variações nas ações mais usadas.

### Notícias do próprio jogo têm frase única e se repetem

- **Tamanho:** 12 achados, em 10 vidas.
- **Exemplo:** “Vanessa se foi aos 73 anos, dormindo, sem incomodar ninguém, do jeito que sempre quis.” (semente 16, aleatória, 70 anos, #473). Contra: “Sua mãe morreu aos 83 anos, dormindo, sem incomodar ninguém, do jeito que sempre quis.” (#430)
- **Onde nasce:** `conteudo/mundo.json:736`, `src/motor/ambicoes.ts:217`, `src/motor/empresa.ts:1240`, `src/motor/governanca.ts:211` e mais 4
- **Conserto sugerido:** Dar mais variações às linhas do motor e não reusar a mesma na vida.

### Textos de loja ou de fábrica saem para qualquer ramo

- **Tamanho:** 10 achados, em 9 vidas.
- **Exemplo:** “Um lote da Transportadora Rodrigues voltou com defeito, e alguém filmou. O vídeo tem mais visualizações que a sua propaganda.” (semente 4, aleatória, 43 anos, #287). Contra: “Abriu a Transportadora Rodrigues, de transporte e entregas, com R$ 11 mil.” (#133)
- **Onde nasce:** `src/motor/ambicoes.ts:326`, `conteudo/storylets/95-negocio.json:183`, `src/motor/gestora.ts:64`, `conteudo/storylets/59-o-que-se-descobre.json:807` e mais 2
- **Conserto sugerido:** Agrupar os setores (loja, indústria, serviço, finanças, transporte) e escolher as palavras por eles.

### O corte de frases já lidas apaga justamente a parte que dava sentido

- **Tamanho:** 8 achados, em 8 vidas.
- **Exemplo:** “José perguntou se estava tudo bem. → José bateu a porta e ficou uma semana sem atender. Ele não quis ouvir, porque acha você cabeça-quente.” (semente 11, arriscada, 40 anos, #322). Contra: “José perguntou se estava tudo bem. Desta vez, você respondeu que não, e por quê.” (#71)
- **Onde nasce:** `src/motor/inedito.ts:58`, `conteudo/storylets/56-relacoes-vivas.json:107`, `src/motor/storylets.ts:291`
- **Conserto sugerido:** Não cortar a frase que traz o nome da pessoa ou o que ela fez; se só sobrar um pedaço solto, usar a linha curta de rotina.

### Masculino fixo para mulher, ou as duas formas juntas

- **Tamanho:** 10 achados, em 7 vidas.
- **Exemplo:** “Você casou, e ainda acha estranho dizer "meu marido" ou "minha mulher" em voz alta.” (semente 8, aleatória, 66 anos, #496). Contra: “Você pediu Heitor em casamento. No restaurante de sempre, com o garçom fingindo que não via.” (#489)
- **Onde nasce:** `conteudo/storylets/59-pesquisa.json:204`, `conteudo/mundo.json:1185`, `conteudo/storylets/96-linhagens.json:92`, `conteudo/storylets/75-oficios.json:1366` e mais 5
- **Conserto sugerido:** Usar a alternância de gênero do jogo e fazer o validador procurar adjetivos fixos.

### Cenas marcadas chegam anos depois e falam como se fosse na hora

- **Tamanho:** 9 achados, em 7 vidas.
- **Exemplo:** “Primeiro domingo de verdade em Fortaleza. A geladeira tem o que sobrou da mudança, e o telefone não toca, porque aqui ninguém tem o seu número.” (semente 20, aleatória, 81 anos, #539). Contra: “Em Fortaleza, você troca o despertador pelo barulho do mar e o trânsito pelo cachorro do vizinho.” (#527)
- **Onde nasce:** `conteudo/storylets/56-filhos.json:62`, `conteudo/storylets/71-mudanca.json:3`, `conteudo/storylets/76-faculdade.json:231`, `conteudo/storylets/91-jogadas.json:1169` e mais 1
- **Conserto sugerido:** Dar prazo curto a elas ou ter um texto para quando atrasam.

### A pesquisa que falha tem sempre a mesma frase, às vezes sem o artigo no nome da empresa

- **Tamanho:** 7 achados, em 7 vidas.
- **Exemplo:** “Água na última casa. A experiência deu errado, e o ano se perdeu. Studio Fernanda investiu R$ 1,2 mil. O que já estava pronto continua valendo.” (semente 7, arriscada, 40 anos, #311). Contra: “Água na última casa. A experiência deu errado, e o ano se perdeu. Studio Fernanda investiu R$ 1,2 mil. O que já estava pronto continua valendo.” (#272)
- **Onde nasce:** `src/motor/laboratorio.ts:90`
- **Conserto sugerido:** Escrever variações por projeto e usar a função que põe o artigo.

### A frase para a "segunda vez" quase nunca entra

- **Tamanho:** 7 achados, em 6 vidas.
- **Exemplo:** “Na fronteira com a Bolívia, uma intoxicação alimentar e um pronto-socorro de plantão.” (semente 3, arriscada, 33 anos, #235). Contra: “Na fronteira com a Bolívia, uma intoxicação alimentar e um pronto-socorro de plantão.” (#139)
- **Onde nasce:** `src/motor/storylets.ts:46`, `conteudo/storylets/50-familia.json:782`, `src/motor/inedito.ts:21`, `conteudo/storylets/74-luto.json:93`
- **Conserto sugerido:** Comparar pela história e pela escolha, e não pelo texto idêntico: hoje basta mudar o objeto ou o gênero para a cena sair como nova.

### O programa com alguém junta duas partes que não combinam ou não dizem com quem foi

- **Tamanho:** 6 achados, em 6 vidas.
- **Exemplo:** “Pegaram a serra devagar, com o vidro aberto, e ele explicou cada curva. Você esqueceu o celular em casa e só percebeu à noite.” (semente 8, aleatória, 41 anos, #259)
- **Onde nasce:** `conteudo/storylets/56-relacoes-vivas.json:92`
- **Conserto sugerido:** Ligar cada fecho ao programa em que ele cabe e pôr o nome na primeira frase.

### Parentes que não existem

- **Tamanho:** 6 achados, em 5 vidas.
- **Exemplo:** “Os irmãos querem vender a parte da família na holding para um fundo estrangeiro. O preço é ótimo; o voto que desempata é o seu.” (semente 12, aleatória, 37 anos, #216). Contra: “Nasceu Lucas, o seu irmão mais novo.” (#4)
- **Onde nasce:** `conteudo/storylets/75-oficios.json:2893`, `conteudo/storylets/91-fortuna.json:250`, `conteudo/mundo.json:902`, `conteudo/storylets/40-velhice.json:353`
- **Conserto sugerido:** Conferir se há crianças, sobrinha, tia viva, irmãos (e quantos) antes de citá-los.

### A piada "agora você é doutor?" sai para quem já é médico e volta a cada pós

- **Tamanho:** 5 achados, em 5 vidas.
- **Exemplo:** “Murilo perguntou se agora você é doutor.” (semente 13, primeira, 24 anos, #130). Contra: “A família já te chama de doutor no grupo.” (#87)
- **Onde nasce:** `conteudo/storylets/60-acoes.json:111`
- **Conserto sugerido:** Trocar a piada para quem é de medicina e usar uma vez por vida.

### O lenço de quem morreu tem manga

- **Tamanho:** 5 achados, em 5 vidas.
- **Exemplo:** “Usar num dia importante: A manga ficou curta. No fim do dia, já parecia feita para você.” (semente 5, primeira, 50 anos, #320). Contra: “O frio chegou antes da hora, e a primeira coisa que a sua mão achou foi o lenço de Maitê.” (#320)
- **Onde nasce:** `conteudo/storylets/73-o-que-ficou.json:76`
- **Conserto sugerido:** Ligar o resultado da manga ao casaco e escrever outro para o lenço.

### "Na casa do amigo" aparece no masculino e sem nome

- **Tamanho:** 5 achados, em 5 vidas.
- **Exemplo:** “porque acha você presente desde que você jogou videogame na casa do amigo, aos 12” (semente 7, arriscada, 17 anos, #80). Contra: “Tarde inteira no videogame de Luana. A mãe de Luana fez pipoca e mandou vocês saírem do sofá três vezes.” (#29)
- **Onde nasce:** `conteudo/storylets/15-infancia.json:137`, `src/motor/decisao.ts:328`
- **Conserto sugerido:** Usar o nome da pessoa no resumo da ação.

### A cena que volta para cada filho sai igual, só com outro nome

- **Tamanho:** 6 achados, em 4 vidas.
- **Exemplo:** “Na sala de espera do pronto-socorro, José sentou no chão ao lado de uma desconhecida que chorava e não disse nada, só ficou. Você conhece esse silêncio: é o seu.” (semente 6, cautelosa, 61 anos, #419). Contra: “Na sala de espera do pronto-socorro, Benedita sentou no chão ao lado de uma desconhecida que chorava e não disse nada, só ficou. Você conhece esse silêncio: é o seu.” (#351)
- **Onde nasce:** `conteudo/storylets/74-panteao.json:3`, `conteudo/storylets/73-o-que-ficou.json:774`, `conteudo/storylets/93-vida-adulta.json:865`, `conteudo/storylets/30-adulto.json:1159`
- **Conserto sugerido:** Escrever mais resultados e um texto que lembre a vez do irmão.

### A aposentadoria e o INSS leem a carteira assinada de décadas atrás

- **Tamanho:** 5 achados, em 4 vidas.
- **Exemplo:** “Você assinou e voltou para o trabalho a tempo da reunião das três. Quem depende de você nem soube que você se aposentou.” (semente 2, cautelosa, 71 anos, #550). Contra: “Condenado em segunda instância. Perdeu o cargo, os direitos políticos e as fotos com gente importante.” (#541)
- **Onde nasce:** `conteudo/storylets/40-velhice.json:64`, `conteudo/storylets/60-acoes.json:552`
- **Conserto sugerido:** Olhar o trabalho de hoje e a história inteira de trabalho.

### O irmão ou a irmã aparece só pelo nome, sem ninguém dizer quem é

- **Tamanho:** 4 achados, em 4 vidas.
- **Exemplo:** “Você pediu dinheiro emprestado a Igor. Explicou tudo num áudio de quatro minutos.” (semente 16, aleatória, 22 anos, #113). Contra: “Você pagou de uma vez os R$ 4,6 mil que devia a seu irmão Igor.” (#124)
- **Onde nasce:** `conteudo/storylets/56-relacoes-vivas.json:133`, `conteudo/storylets/57-emprestimos.json:3`, `conteudo/storylets/56-irmaos.json:276`
- **Conserto sugerido:** Na primeira vez em que a pessoa aparece, escrever "sua irmã Fulana".

### O casal compra a casa própria duas vezes, uma para cada um

- **Tamanho:** 4 achados, em 4 vidas.
- **Exemplo:** “Fazia tempo que sua mãe falava em comprar a casa própria. Faltou um documento, depois outro, e a casa dela foi para quem tinha a pasta completa.” (semente 11, arriscada, 37 anos, #280). Contra: “Seu pai queria comprar a casa própria. Ele assinou a escritura.” (#92)
- **Onde nasce:** `src/motor/ambicoes.ts:75`, `conteudo/frentes.json:362`
- **Conserto sugerido:** Tratar o plano da casa como do casal e olhar quem mora junto.

### O livro "publicado há três anos" é de quem nunca publicou ou já é autor famoso

- **Tamanho:** 4 achados, em 4 vidas.
- **Exemplo:** “Saiu o livro. O vilão tem o bigode, o carro e a frase preferida do seu tio. Ele comprou três exemplares e marcou um almoço.” (semente 7, arriscada, 32 anos, #236). Contra: “Subiu de cargo: agora é autora publicada, com R$ 27 mil por mês.” (#256)
- **Onde nasce:** `conteudo/storylets/97-carreiras.json:480`, `conteudo/storylets/75-oficios.json:3022`
- **Conserto sugerido:** Exigir livro publicado e gravar o ano da publicação.

### Cenas de "primeira vez" para quem já viveu aquilo

- **Tamanho:** 4 achados, em 4 vidas.
- **Exemplo:** “Você desafinou com tanta convicção que o pianista parou para procurar a nota.” (semente 18, cautelosa, 45 anos, #322). Contra: “O professor de música da escola parou a aula no meio: você afina. Nenhum outro da turma afina.” (#31)
- **Onde nasce:** `conteudo/storylets/58-sonhos.json:110`, `conteudo/storylets/74-panteao.json:132`
- **Conserto sugerido:** Olhar carreira, eleições disputadas e fama anterior antes de oferecer a primeira chance.

### Anúncio de plano realizado chega um ano atrasado, como se fosse na hora

- **Tamanho:** 4 achados, em 4 vidas.
- **Exemplo:** “Teve choro, teve tio dançando sozinho e teve sim. Você casou, e ainda acha estranho dizer "meu marido" ou "minha mulher" em voz alta.” (semente 18, cautelosa, 54 anos, #413). Contra: “Cartório, duas testemunhas emprestadas do trabalho, a família numa chamada de vídeo e um sim que Maitê repetiu três vezes para ter certeza.” (#403)
- **Onde nasce:** `conteudo/mundo.json:1089`
- **Conserto sugerido:** Conferir o plano no mesmo ano ou escrever a frase olhando para trás.

### Tempo de casa e de amizade com número fixo

- **Tamanho:** 4 achados, em 4 vidas.
- **Exemplo:** “Começou por causa de um copo fora do lugar. Quando você viu, estava cobrando de Vanessa coisas de dez anos atrás.” (semente 16, aleatória, 64 anos, #436). Contra: “Você conhece alguém no grupo de caminhada da praça. Três horas passam como dez minutos.” (#421)
- **Onde nasce:** `conteudo/storylets/56-relacoes-vivas.json:133`, `conteudo/storylets/20-juventude.json:243`, `conteudo/storylets/76-negocio-e-gente.json:272`, `conteudo/storylets/60-acoes.json:347`
- **Conserto sugerido:** Calcular pelos anos reais.

### Cenas de quem governa voltam palavra por palavra

- **Tamanho:** 8 achados, em 3 vidas.
- **Exemplo:** “Vazou a planilha de gastos do Palácio: quarenta mil reais por mês só em flores. A oposição chama de escândalo; o florista, de contrato.” (semente 13, primeira, 82 anos, #528). Contra: “Cortar as mordomias: Menos flores, menos jantares, mais aplausos.” (#394)
- **Onde nasce:** `conteudo/storylets/99-poder.json:292`, `conteudo/storylets/96-linhagens.json:198`, `conteudo/storylets/98-la-fora.json:463`
- **Conserto sugerido:** Criar texto de retorno para crise, decreto, cúpula, mordomias, assinatura, caravana e pesquisa.

### Criança rica ou da família real vive cenas de outra classe

- **Tamanho:** 5 achados, em 3 vidas.
- **Exemplo:** “A licença acabou, Luciana e Henrique precisam trabalhar e alguém tem que ficar com você. A família se reúne na cozinha, como em toda decisão importante.” (semente 12, aleatória, 2 anos, #7). Contra: “Você nasceu no Palácio, em Feira de Santana, sob vinte e um tiros de canhão e transmissão ao vivo. Luciana, rainha do Brasil, e Henrique, dono de uma rede nacional de…” (#0)
- **Onde nasce:** `conteudo/storylets/00-infancia.json:58`, `conteudo/storylets/60-acoes.json:514`, `conteudo/storylets/80-variedade.json:68`
- **Conserto sugerido:** Criar versão para Palácio e grande fortuna, ou não sortear a cena para elas.

### O morar fora esbarra em cenas que só cabem no Brasil

- **Tamanho:** 5 achados, em 3 vidas.
- **Exemplo:** “A crise veio de fora, e a conta ficou: a economia daqui encolheu.” (semente 2, cautelosa, 32 anos, #182). Contra: “Faz quatro anos em Beirute.” (#177)
- **Onde nasce:** `src/motor/pais.ts:789`, `conteudo/storylets/60-acoes.json:347`, `conteudo/storylets/30-adulto.json:597`, `conteudo/storylets/78-epocas.json:55`
- **Conserto sugerido:** Trocar posto de saúde, samba de sexta, balcão e "aqui" pela versão de fora.

### O texto trata o filho com a idade errada

- **Tamanho:** 4 achados, em 3 vidas.
- **Exemplo:** “Dois adolescentes que você nunca viu usaram a sua gíria, a errada, na fila do mercado. Um deles estuda com Gabriel.” (semente 11, arriscada, 55 anos, #516). Contra: “Gabriel emendou o feriado no trabalho sem avisar e chegou com o cansaço que você trazia na sexta.” (#480)
- **Onde nasce:** `conteudo/storylets/73-o-que-ficou.json:667`, `conteudo/storylets/60-acoes.json:667`
- **Conserto sugerido:** Ler a idade do filho: adulto no portão da escola, "aos catorze" fixo, recém-nascido fazendo coisa de criança maior.

### O resultado cita algo que só existia em outra abertura ou em outra opção

- **Tamanho:** 3 achados, em 3 vidas.
- **Exemplo:** “Agradecer e ficar onde está: Você ficou com o queijo e com o mapa. O próximo da lista deles aceitou e nunca mais voltou àquelas cidades.” (semente 6, cautelosa, 36 anos, #240). Contra: “"Lá não tem ninguém que fale por nós", disseram. Trouxeram queijo.” (#240)
- **Onde nasce:** `conteudo/storylets/99-poder.json:1540`, `conteudo/storylets/58-sonhos.json:243`
- **Conserto sugerido:** Escrever um resultado para cada abertura, ou tirar a referência (o mapa, o telefone no banho, a "vírgula estranha").

### O filho nasce ou chega sem nome e só aparece nomeado anos depois

- **Tamanho:** 3 achados, em 3 vidas.
- **Exemplo:** “Mais um berço, mais um apelido, mais uma cadeira na mesa. A casa ficou menor e a vida, maior.” (semente 1, primeira, 39 anos, #247). Contra: “Alice descobriu que Everton ganha mais colo e passou a fazer birra em horário comercial.” (#274)
- **Onde nasce:** `conteudo/storylets/58-sonhos.json:698`
- **Conserto sugerido:** Dizer o nome na cena do nascimento ou da adoção.

### O remédio anunciado chega ao posto como vacina

- **Tamanho:** 3 achados, em 3 vidas.
- **Exemplo:** “A vacina feita aqui chegou ao posto do bairro: fila dobrando o quarteirão às seis da manhã, enfermeira com isopor e um vizinho jurando que leu no grupo da família que ela pega wi-fi.” (semente 7, arriscada, 30 anos, #219). Contra: “Um laboratório de um instituto público anunciou um remédio barato para a pressão alta: dez anos de pipeta, relatório e congresso pagos pelo Tesouro. O posto de saúde…” (#169)
- **Onde nasce:** `conteudo/storylets/59-pesquisa.json:183`, `conteudo/mundo.json:1768`
- **Conserto sugerido:** Guardar o que foi descoberto (vacina, remédio ou tratamento) e usar na cena seguinte.

### A morte "de câncer, depois de uma luta longa" vem sem doença contada

- **Tamanho:** 3 achados, em 3 vidas.
- **Exemplo:** “Morreu aos 74 anos, de câncer, depois de uma luta longa e cheia de piadas ruins.” (semente 4, aleatória, 74 anos, #569). Contra: “Você fez exame de sangue, de esteira e de paciência. Colesterol no limite, mas tudo bem.” (#554)
- **Onde nasce:** `conteudo/mortes.json:36`
- **Conserto sugerido:** Exigir uma doença já contada, ou avisar antes.

### A doença vira notícia e a cura fica escondida

- **Tamanho:** 3 achados, em 3 vidas.
- **Exemplo:** “Seu pai emagreceu sem fazer dieta, e a família parou de elogiar. O grupo da família só fala disso.” (semente 16, aleatória, 20 anos, #93)
- **Onde nasce:** `src/motor/familia.ts:134`
- **Conserto sugerido:** Se a doença apareceu na tela, mostrar também a cura.

### O cartão final liga dois fatos distantes sem mostrar o caminho

- **Tamanho:** 3 achados, em 3 vidas.
- **Exemplo:** “• Aos 26, você começou a namorar Lívia → aos 78, entrou com tudo no negócio que dobrava o dinheiro (23)” (semente 5, primeira, cartão final)
- **Onde nasce:** `src/motor/virada.ts:318`
- **Conserto sugerido:** Mostrar o elo do meio, ou não formar o par quando ele é longo demais.

### A notícia do país não combina com o Brasil

- **Tamanho:** 3 achados, em 3 vidas.
- **Exemplo:** “O Mercosul entrou em crise: bancos quebrando. Aqui, o dólar acordou nervoso e o noticiário aprendeu a pronunciar o nome do ministro de lá.” (semente 5, primeira, 28 anos, #149)
- **Onde nasce:** `conteudo/mundo.json:1712`, `src/motor/diplomacia.ts:299`, `src/motor/doxa.ts:47`
- **Conserto sugerido:** O Mercosul inclui o Brasil; a crise em curso não é nova; o cansaço de décadas atrás não "passou" agora.

### O bicho de estimação tem velório de gente, e o nome de jogador de futebol não vem

- **Tamanho:** 3 achados, em 3 vidas.
- **Exemplo:** “Tobias se foi aos 18 anos, dormindo no lugar de sempre, com o focinho entre as patas. O velório encheu.” (semente 18, cautelosa, 31 anos, #196). Contra: “O caramelo ganhou o nome de Tobias e o melhor lugar do sofá.” (#52)
- **Onde nasce:** `conteudo/mundo.json:882`, `conteudo/storylets/57-quem-voce-e.json:242`
- **Conserto sugerido:** Molde próprio para a morte do bicho e uma lista de nomes para a promessa.

### A exportação não olha o ramo, o tamanho nem o que a empresa já exporta

- **Tamanho:** 3 achados, em 2 vidas.
- **Exemplo:** “O primeiro container do Studio Fernanda saiu do porto. No escritório, alguém pendurou um mapa-múndi e começou a espetar alfinetes.” (semente 7, arriscada, 33 anos, #245). Contra: “O Studio Fernanda abriu mercado: Mercosul começa a comprar no ano que vem.” (#153)
- **Onde nasce:** `conteudo/storylets/92-empresa.json:622`, `conteudo/storylets/95-negocio.json:250`, `src/motor/negocio.ts:613`
- **Conserto sugerido:** Exigir setor que exporte, tamanho mínimo e ausência da marca de exportação para o "começar a exportar".

### O carro velho, o colar e o primeiro dinheiro que a pessoa nunca teve, ou já tinha

- **Tamanho:** 3 achados, em 2 vidas.
- **Exemplo:** “Trocou o sofá, fez a viagem que vivia adiando e manteve o carro velho, que agora você chama de clássico.” (semente 20, aleatória, 47 anos, #309). Contra: “Comprou um SUV por R$ 280 mil. Alto, largo e impossível de estacionar no centro.” (#325)
- **Onde nasce:** `conteudo/storylets/88-padrao.json:29`, `conteudo/storylets/98-bens.json:481`, `conteudo/storylets/76-faculdade.json:733`
- **Conserto sugerido:** Conferir o bem ou a marca exata antes de citar.

### Comprar a concorrente gera o aviso de "empresa nova"

- **Tamanho:** 2 achados, em 2 vidas.
- **Exemplo:** “Empresa nova, concorrência nova: a de antes ficou para trás. No lugar, chegou Maria, com a Andrade Labs.” (semente 11, arriscada, 43 anos, #355). Contra: “A Freitas Labs comprou 80% da Gonçalves Labs, por R$ 357 mil. Ela continua de pé, com o nome, as unidades e a clientela, agora no seu grupo.” (#343)
- **Onde nasce:** `src/motor/familia.ts:718`
- **Conserto sugerido:** Separar os dois casos: quem abriu outra empresa e quem comprou a rival.

### O parente que abriu o próprio negócio continua desempregado

- **Tamanho:** 2 achados, em 2 vidas.
- **Exemplo:** “Seu pai arrumou trabalho de novo, como cozinheiro. A marmita voltou a sair de casa.” (semente 20, aleatória, 38 anos, #244). Contra: “O plano de André era abrir o próprio negócio. Ele inaugurou a loja numa terça de chuva. Foi pouca gente, e toda ela voltou na quarta.” (#232)
- **Onde nasce:** `src/motor/ambicoes.ts:186`
- **Conserto sugerido:** Trocar a ocupação para dono quando o plano dá certo e contar o que houve se ele fechar.

### O motivo da mudança de cidade do parente não combina com a vida dele

- **Tamanho:** 2 achados, em 2 vidas.
- **Exemplo:** “Sua irmã Benedita se mudou para Porto Alegre, atrás de um amor. Ficou a promessa de visitar no feriado.” (semente 19, arriscada, 27 anos, #177). Contra: “Benedita vai casar e quer você no altar, de madrinha. A lista começou com quarenta convidados e já está em cento e trinta, sem contar crianças.” (#151)
- **Onde nasce:** `conteudo/mundo.json:949`
- **Conserto sugerido:** Olhar o dinheiro da família e se a pessoa é casada antes de sortear o motivo.

### Debate de campanha na TV em ano sem eleição

- **Tamanho:** 2 achados, em 2 vidas.
- **Exemplo:** “O debate da TV, ao vivo, cronômetro na tela. O adversário acabou de mentir sobre você com um sorriso no rosto, e você tem um minuto para responder.” (semente 6, cautelosa, 43 anos, #284). Contra: “Eleições de 2068: você foi eleito vereador de Pelotas para o 3º mandato, com 72% dos votos e uma campanha de R$ 30 mil.” (#281)
- **Onde nasce:** `conteudo/storylets/58-sonhos.json:620`
- **Conserto sugerido:** Exigir ano de eleição e candidatura.

### Aceitar o padrinho político promete uma cobrança que nunca vem

- **Tamanho:** 2 achados, em 2 vidas.
- **Exemplo:** “As portas abriram, a TV ligou e o partido sorriu. Os favores, por enquanto, ficaram num caderninho que não é seu.” (semente 2, cautelosa, 54 anos, #386)
- **Onde nasce:** `conteudo/storylets/58-sonhos.json:566`
- **Conserto sugerido:** Escrever a cena da cobrança ou tirar a promessa.

### O pedido de quem visita não olha quem ele é

- **Tamanho:** 2 achados, em 2 vidas.
- **Exemplo:** “Contar a que todo mundo conta: Você contou a do casamento na chuva. Lívia já sabia de cor, e mexia a boca junto, meio segundo antes.” (semente 5, primeira, 58 anos, #380). Contra: “Acabou ali, no meio-fio.” (#167)
- **Onde nasce:** `conteudo/demiurgo.json:248`
- **Conserto sugerido:** Conferir o parentesco e se a pessoa já tem casa e par.

### O pai virou policial militar aos 16 anos

- **Tamanho:** 2 achados, em 2 vidas.
- **Exemplo:** “Mariana (vendedora de loja) e Cleiton (policial militar) só queriam dormir.” (semente 8, aleatória, 0 anos, #0). Contra: “Sua mãe se foi aos 72 anos, dormindo, sem incomodar ninguém, do jeito que sempre quis.” (#396)
- **Onde nasce:** `src/motor/origem.ts:200`
- **Conserto sugerido:** Sortear a profissão dos pais pela idade.

### Bicos da faculdade contados antes da escolha do curso

- **Tamanho:** 2 achados, em 2 vidas.
- **Exemplo:** “De dia, aula. De noite, bico: garçom, monitor, recepcionista de festa. No ano, entraram R$ 11 mil de bico e de auxílio, e quase tudo foi no mês a mês: sobraram R$ 1,1 mil.” (semente 8, aleatória, 18 anos, #75). Contra: “Você tem cabeça para quase qualquer curso, e a ficha tem espaço para um. A família tem opinião sobre todos; o mercado, sobre alguns.” (#76)
- **Onde nasce:** `src/motor/trabalho.ts:119`
- **Conserto sugerido:** Mostrar o balanço do ano depois da cena.

### O trabalho grande não olha o último resultado nem a aposentadoria

- **Tamanho:** 2 achados, em 2 vidas.
- **Exemplo:** “Deu certo de novo, e o cliente pediu para você não se aposentar.” (semente 9, primeira, 66 anos, #458). Contra: “Um salário mínimo por mês e todo o tempo do mundo. O tempo, pelo menos, é farto.” (#425)
- **Onde nasce:** `conteudo/storylets/60-acoes.json:1150`
- **Conserto sugerido:** Comparar com o último trabalho, e não com qualquer um da vida.

### A mesma lembrança é dita duas vezes na mesma cena

- **Tamanho:** 2 achados, em 2 vidas.
- **Exemplo:** “Eduardo aceitou da boca para fora, porque ainda lembra de quando você disse umas verdades a ele, aos 18.” (semente 15, arriscada, 18 anos, #97). Contra: “Você foi pedir desculpas a Eduardo. A mágoa vinha de quando você disse umas verdades a ele, aos 18, e você sabia.” (#97)
- **Onde nasce:** `conteudo/storylets/56-relacoes-vivas.json:40`
- **Conserto sugerido:** Se a abertura já citou a lembrança, o porquê usa outra.

### A mudança para a praia esquece a casa de praia e a cidade natal

- **Tamanho:** 2 achados, em 2 vidas.
- **Exemplo:** “Você vive dizendo que um dia vai morar na praia. O apartamento da cidade valorizou; uma casa com rede na varanda está à venda, e o "um dia" bateu na porta.” (semente 20, aleatória, 79 anos, #527). Contra: “Comprou uma casa de praia por R$ 1,4 milhão.” (#458)
- **Onde nasce:** `conteudo/storylets/95-maturidade.json:139`
- **Conserto sugerido:** Conferir se já tem casa lá e se a família mora no lugar.

### O mapa é pendurado na parede duas vezes

- **Tamanho:** 2 achados, em 2 vidas.
- **Exemplo:** “Você pendurou um mapa-múndi na parede e começou a espetar alfinetes nos lugares que quer ver.” (semente 5, primeira, 64 anos, #422). Contra: “Dar a volta ao mundo: Você pendurou um mapa-múndi na parede e espetou o primeiro alfinete.” (#408)
- **Onde nasce:** `conteudo/storylets/59-segundo-ato.json:986`
- **Conserto sugerido:** Conferir se a escolha anterior já o pendurou.

### A engenheira "voltou" antes de aparecer

- **Tamanho:** 2 achados, em 2 vidas.
- **Exemplo:** “A engenheira de Feira de Santana voltou com o mapa de outro bairro e três alfinetes: a casa, a água e a rua.” (semente 12, aleatória, 48 anos, #318)
- **Onde nasce:** `conteudo/storylets/91-piloto.json:562`
- **Conserto sugerido:** Exigir a jogada que a apresenta.

### Contrato de serviço atrasa como se fosse obra, e ferrovia custa R$ 150 mil

- **Tamanho:** 2 achados, em 2 vidas.
- **Exemplo:** “A Transportadora Rodrigues ganhou a licitação (Ferrovia Norte-Sul): R$ 150 mil por ano até 2084, com o contrato protegido da concorrência.” (semente 4, aleatória, 50 anos, #344). Contra: “o mercado quer comprar R$ 24 mil por ano, e a estrutura entrega R$ 24 mil.” (#246)
- **Onde nasce:** `src/motor/estado.ts:167`
- **Conserto sugerido:** Separar obra de serviço e pôr o piso pelo tamanho da obra.

### Mudou de cidade ou de país e "recomeçou por baixo", mas segue na mesma carreira

- **Tamanho:** 2 achados, em 1 vida.
- **Exemplo:** “Na sua área ninguém chamou, e você recomeçou por baixo: R$ 30 mil por mês.” (semente 2, cautelosa, 45 anos, #294). Contra: “Subiu de cargo: agora é auditor de máquinas, com R$ 31 mil por mês.” (#263)
- **Onde nasce:** `src/motor/mudanca.ts:391`
- **Conserto sugerido:** Baixar cargo e salário de verdade, ou mudar a frase.

### O diploma aparece antes de chegar, ou fica no armário depois de ser exibido

- **Tamanho:** 2 achados, em 1 vida.
- **Exemplo:** “O diploma chegou num canudo de papelão, com o seu nome escrito por extenso.” (semente 7, arriscada, 23 anos, #137). Contra: “Giovana mostrou o seu diploma para a vizinha, o padeiro e o moço do gás.” (#136)
- **Onde nasce:** `conteudo/storylets/56-relacoes-vivas.json:258`, `conteudo/storylets/85-carreira.json:220`
- **Conserto sugerido:** Ligar as três cenas na ordem.

### O "de novo" vai para a pessoa errada

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Gustavo mandou de novo. O "juízo, hein" veio mais comprido.” (semente 11, arriscada, 17 anos, #79). Contra: “Jaqueline mandou R$ 5 mil na hora, com um "juízo, hein" na mensagem.” (#72)
- **Onde nasce:** `src/motor/storylets.ts:46`
- **Conserto sugerido:** Comparar também de quem se tratava antes de escolher a frase de repetição.

### A pós-graduação cabe inteira no ano da formatura

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Um ano de sábados na sala de aula, e a pós acabou em dezembro.” (semente 17, primeira, 25 anos, #150). Contra: “O jaleco tem o seu nome bordado.” (#148)
- **Onde nasce:** `conteudo/storylets/60-acoes.json:111`
- **Conserto sugerido:** Liberar a pós só a partir do ano seguinte.

### A compra da concorrente diz que o antigo dono fica nela, mas ele vai para a empresa principal

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “O CEO Anderson Silva, da Gonçalves Labs, com o mandato conservador, construiu um escritório em Campinas.” (semente 11, arriscada, 43 anos, #352). Contra: “Luiz ficou para tocar o negócio com você, com 20% da empresa.” (#343)
- **Onde nasce:** `src/motor/empresa.ts:1069`
- **Conserto sugerido:** Fazer o texto e a regra dizerem a mesma coisa.

### A doença do amigo é notícia antes de a criança conhecer esse amigo

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Na carteira do lado, Giovana, que mora na sua rua, oferece metade do biscoito recheado. A metade com mais recheio.” (semente 4, aleatória, 5 anos, #18). Contra: “Sua amiga Giovana passou a noite no pronto-socorro, no colo. A pasta de exames já não fecha.” (#4)
- **Onde nasce:** `src/motor/familia.ts:131`
- **Conserto sugerido:** Calar as notícias do amigo até a cena em que ele aparece.

### O plano de viver do artesanato diz "largou o outro emprego" para quem estava desempregado

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Ela largou o outro emprego. O ateliê paga as contas, e às vezes paga o jantar.” (semente 13, primeira, 56 anos, #371). Contra: “Sua irmã Cláudia perdeu o emprego de fisioterapeuta.” (#363)
- **Onde nasce:** `conteudo/frentes.json:378`
- **Conserto sugerido:** Conferir se a pessoa tem emprego.

### O olheiro promete um chamado que se perde

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Na segunda, o telefone tocou: um clube grande queria ver você treinar.” (semente 18, cautelosa, 16 anos, #69). Contra: “Tentou uma vaga de jogadora de futebol e não passou. Ficou em 6º para 2 vagas; quem volta passa na frente.” (#86)
- **Onde nasce:** `conteudo/storylets/10-adolescencia.json:200`, `conteudo/storylets/58-sonhos.json:176`
- **Conserto sugerido:** Dar um desfecho quando o chamado vence na agenda.

### Quem estuda anos para concurso quase nunca vê o resultado

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Estudou para concurso: 25 anos seguidos.” (semente 1, primeira, 55 anos, #381). Contra: “Você fez um mapa mental do tamanho da parede. O edital ainda não saiu, mas você já sabe a lei de cor.” (#127)
- **Onde nasce:** `conteudo/storylets/70-origem.json:761`
- **Conserto sugerido:** Marcar a prova depois de alguns anos de estudo, em vez de deixar para o sorteio comum.

### O novo namoro da mãe ou do pai some sem fim

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Sua mãe está namorando de novo. Descobriu-se pelas fotos: jantar, praia e uma pessoa sorrindo ao lado que ninguém da família conhece.” (semente 14, cautelosa, 47 anos, #266). Contra: “Depois do velório de Mariana, sobrou a casa: o rádio na mesma estação, os óculos dela em cima da mesa e um telefone que ainda tocava.” (#316)
- **Onde nasce:** `conteudo/storylets/94-gente.json:84`
- **Conserto sugerido:** Gravar o par e citá-lo depois, inclusive no velório.

### A paquera antiga vira causa de um encontro por acaso, anos depois

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Você conhece alguém na fila do posto de saúde. Três horas passam como dez minutos.” (semente 3, arriscada, 24 anos, #143). Contra: “Você saiu para o samba de sexta decidido a conhecer alguém.” (#93)
- **Onde nasce:** `src/motor/familia.ts:982`
- **Conserto sugerido:** Não herdar a causa quando o encontro sai fora do prazo.

### O amigo da pré-escola é apresentado de novo no primeiro dia de escola

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Na carteira do lado, Patrícia, que mora no seu condomínio, oferece metade do biscoito recheado. A metade com mais recheio.” (semente 14, cautelosa, 5 anos, #21). Contra: “Patrícia senta do seu lado desde o primeiro dia.” (#12)
- **Onde nasce:** `conteudo/storylets/00-infancia.json:201`
- **Conserto sugerido:** Usar em todas as classes a versão que lembra da pré-escola.

### O Distrito Federal elege prefeito, vereador e deputado estadual

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Eleições de 2078: você foi eleito deputado estadual por DF, com 60% dos votos e uma campanha de R$ 400 mil.” (semente 2, cautelosa, 52 anos, #364)
- **Onde nasce:** `conteudo/mundo.json:4021`
- **Conserto sugerido:** Trocar pelos cargos que existem lá.

### Quem acabou de mudar de cidade já se elege nela

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Eleições de 2060: você foi eleito vereador de Pelotas, com 63% dos votos e uma campanha de R$ 30 mil.” (semente 6, cautelosa, 34 anos, #225). Contra: “Deixou Joinville num domingo e acordou em Pelotas numa segunda, sem saber onde ficava a padaria.” (#224)
- **Onde nasce:** `src/motor/poder.ts:92`
- **Conserto sugerido:** Pedir um tempo de moradia.

### Quem perde a eleição tem quase sempre 49% dos votos (11 das 17 derrotas destas vidas)

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Eleições de 2074: 49% dos votos para deputado estadual por RS não bastaram. A campanha custou R$ 400 mil, e o seu nome ficou mais conhecido.” (semente 6, cautelosa, 48 anos, #321). Contra: “Eleições de 2056: 49% dos votos para vereador de Joinville não bastaram. A campanha custou R$ 30 mil, e o seu nome ficou mais conhecido.” (#187)
- **Onde nasce:** `src/motor/poder.ts:214`
- **Conserto sugerido:** Sortear a votação dentro da faixa de derrota em vez de cortar em 49.

### "Sabe de uma coisa que você nunca contou" vale até para quem participou

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Sandra sabe de uma coisa sua que você nunca contou, e falou do tempo duas vezes antes de sentar, como quem não sabe.” (semente 14, cautelosa, 50 anos, #289). Contra: “Sandra chamou você para um café fora da firma e explicou, baixinho, como dá para tirar um dinheiro por fora do contrato com o fornecedor.” (#281)
- **Onde nasce:** `conteudo/demiurgo.json:91`
- **Conserto sugerido:** Tirar dessa frase quem propôs ou viveu o segredo.

### O sonho recomeçado festeja como primeira vez o que já foi feito

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “✦ Governar o país: um primeiro mandato. 1 de 3 etapas do sonho.” (semente 16, aleatória, 75 anos, #502). Contra: “✦ Governar o país: um cargo grande: prefeitura, Assembleia ou Congresso. 2 de 3 etapas do sonho.” (#238)
- **Onde nasce:** `src/motor/projetos.ts:76`
- **Conserto sugerido:** Guardar as etapas já vividas.

### O prazo do plano de casar para durante o namoro e ninguém avisa

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Você pôs na cabeça casar, e deu a si mesmo 10 anos.” (semente 6, cautelosa, 29 anos, #178)
- **Onde nasce:** `conteudo/mundo.json:1186`, `src/motor/projetos.ts:351`
- **Conserto sugerido:** Dizer que o prazo parou.

### O fim do plano de sair das dívidas ignora o financiamento em aberto

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Você pagou o último boleto e ficou olhando o saldo zerado por um tempo, sem acreditar.” (semente 19, arriscada, 32 anos, #234). Contra: “Comprou uma kitnet por R$ 190 mil, com R$ 38 mil de entrada e o resto financiado. Pequena, mas a chave é sua.” (#201)
- **Onde nasce:** `conteudo/mundo.json:1053`
- **Conserto sugerido:** Contar o financiamento, ou dizer "as contas atrasadas".

### Voltar a uma carreira começa do zero e esquece o cargo antigo

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Passou! Agora é escritor inédito, com R$ 1,6 mil por mês.” (semente 3, arriscada, 25 anos, #156). Contra: “Subiu de cargo: agora é autor publicado, com R$ 16 mil por mês.” (#99)
- **Onde nasce:** `src/motor/carreira.ts:74`
- **Conserto sugerido:** Lembrar o cargo e entrar perto dele.

### O desabafo em que a pessoa deu razão vira a mágoa que ela guarda

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Benedita bateu a porta e ficou uma semana sem atender. Ela não quis ouvir, porque ainda lembra de quando você disse umas verdades a ela, aos 40.” (semente 19, arriscada, 46 anos, #370). Contra: “Benedita ficou quieta um tempo e depois disse: "você tem razão", porque no fundo já sabia.” (#304)
- **Onde nasce:** `conteudo/storylets/56-relacoes-vivas.json:133`
- **Conserto sugerido:** Não somar mágoa quando o desabafo dá certo.

### A promessa de visitar no hospital é cumprida por qualquer ação

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Prometer ir no fim do mês: Gustavo disse que ia esperar, e já perguntou o que você queria comer quando chegasse.” (semente 11, arriscada, 35 anos, #260)
- **Onde nasce:** `src/motor/familia.ts:287`
- **Conserto sugerido:** Aceitar só uma visita e dizer se ela aconteceu.

### O pai que ficou é lembrado como o que foi embora cedo

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Lucas tinha chegado tarde na sua vida, e foi embora cedo dela.” (semente 2, cautelosa, 62 anos, #474). Contra: “Seu pai morreu aos 80 anos, no melhor hospital da cidade, que também não resolveu.” (#473)
- **Onde nasce:** `conteudo/storylets/74-luto.json:74`
- **Conserto sugerido:** Olhar os anos de convivência depois da volta.

### A viagem de um ano não fecha as ações de casa do mesmo ano

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Você pagou o ano inteiro de academia e pegou o horário das seis, o dos aposentados. Foi a turma mais forte que você já viu.” (semente 5, primeira, 70 anos, #464). Contra: “Você fechou a casa, deixou a planta com a vizinha e foi. Doze países, um ano, e nenhuma vontade de explicar para ninguém.” (#462)
- **Onde nasce:** `conteudo/storylets/59-segundo-ato.json:1049`
- **Conserto sugerido:** Bloquear as ações locais no ano da viagem.

### Briga na Justiça de dez anos termina no ano em que começa

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Dez anos de recursos e o caso morreu de velhice. A Freitas Labs seguiu dona do mercado.” (semente 11, arriscada, 56 anos, #529). Contra: “Morreu aos 59 anos, de complicações do diabetes que ninguém levou a sério.” (#570)
- **Onde nasce:** `conteudo/storylets/99-poder.json:586`
- **Conserto sugerido:** Marcar o fim para depois ou tirar o número.

### O preço no botão usa o dinheiro de quem joga, mas quem paga é a mãe ou o pai

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “A proposta vem num envelope pardo e tem mais zeros do que você esperava.” (semente 5, primeira, 40 anos, #243). Contra: “Assumir a fazenda (R$ 2,2 milhões): Botina, caminhonete e reunião com cooperativa às cinco da manhã. A Grãos Ramos agora é sua.” (#217)
- **Onde nasce:** `src/motor/storylets.ts:351`
- **Conserto sugerido:** Calcular sobre quem paga.

### Uma cena encerra a carreira sem avisar

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Botina, caminhonete e reunião com cooperativa às cinco da manhã. A Grãos Ramos agora é sua.” (semente 5, primeira, 37 anos, #217). Contra: “Subiu de cargo: agora é especialista, com R$ 48 mil por mês.” (#208)
- **Onde nasce:** `src/motor/efeitos.ts:182`
- **Conserto sugerido:** Contar a saída, e devolver a ocupação ao vender o negócio.

### Sócio minoritário vira dono da empresa

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Você virou noites na Ramos Labs: cobriu o funcionário que faltou. O mês fechou no azul.” (semente 5, primeira, 72 anos, #474). Contra: “Uma colega de faculdade está transformando a patente do laboratório público em empresa e procura quem entre com o primeiro dinheiro.” (#472)
- **Onde nasce:** `conteudo/storylets/59-pesquisa.json:237`, `src/motor/empresa.ts:143`
- **Conserto sugerido:** Abrir a empresa com outra dona e só a parte comprada.

### O filho rico vai para o internato e ninguém percebe

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Internato na Suíça: Neve, latim e colegas que eram herdeiros de outras coisas. Você voltou nas férias falando com sotaque de lugar nenhum.” (semente 13, primeira, 11 anos, #49). Contra: “Começou com uma tosse no ônibus, e em um mês o posto no Norte tinha fila na calçada. A escola fechou por duas semanas, que viraram dois meses.” (#57)
- **Onde nasce:** `conteudo/storylets/96-linhagens.json:29`
- **Conserto sugerido:** Gravar onde a criança está e contar a volta.

### Quem vira rei passa a governar numa linha escondida

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “O primeiro-ministro traz uma reforma impopular para a sua assinatura” (semente 13, primeira, 47 anos, #302). Contra: “Ano de urna para presidente, com mais bandeira na rua do que poste.” (#248)
- **Onde nasce:** `src/motor/pais.ts:650`
- **Conserto sugerido:** Mostrar na tela que as eleições acabaram.

### O carro branco oferece procurar a Justiça a quem já foi intimado

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Procurar a justiça antes que ela procure você (R$ 9 mil)” (semente 14, cautelosa, 58 anos, #367). Contra: “O oficial de justiça tocou a campainha e pediu, com educação, para você assinar o recebimento.” (#298)
- **Onde nasce:** `conteudo/storylets/77-justica.json:223`
- **Conserto sugerido:** Não abrir a cena depois da intimação.

### "Nunca mais sozinho", e no ano seguinte vai a pé à padaria

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Você foi a pé até a padaria todo dia, pelo caminho comprido. O pão era pretexto.” (semente 13, primeira, 65 anos, #439). Contra: “Carro blindado, três seguranças e nenhuma ida à padaria sozinho, nunca mais.” (#239)
- **Onde nasce:** `conteudo/storylets/77-velhice.json:1815`
- **Conserto sugerido:** Gravar a escolta e fazer a ação lê-la.

### Parente no comando de uma região do mundo segue a vida de antes

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Lucas agora comanda a região Europa. Comprou uma mala boa e um caderno, e perguntou se você confia mesmo.” (semente 12, aleatória, 51 anos, #352). Contra: “Você fez uma mala pequena de propósito e foi ver Lucas em Anápolis. Lucas esperava no portão, com cara de quem estava lá fazia uma hora.” (#377)
- **Onde nasce:** `src/motor/frente-operar.ts:201`
- **Conserto sugerido:** Mudar cidade e trabalho dele, ou dizer que ele comanda daqui.

### O último navio do ano sai de um país sem mar

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “O porto que abastece a sua operação lá fora fecha por três meses, na época do vento. Sai um navio amanhã, e nele cabe uma coisa só.” (semente 12, aleatória, 56 anos, #411). Contra: “Nuvem Medeiros entrou no Vaticano com transporte.” (#338)
- **Onde nasce:** `src/motor/frente-operar.ts:163`
- **Conserto sugerido:** Marcar no catálogo quem tem porto.

### A mesma empresa toma o primeiro lugar duas vezes

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “A maior empresa do país agora é outra: saiu a Vieira Eventos, entrou a Siderúrgica Marques.” (semente 5, primeira, 62 anos, #407). Contra: “A Vieira Eventos perdeu o primeiro lugar para a Siderúrgica Marques, e a revista já trocou a capa.” (#234)
- **Onde nasce:** `src/motor/lugar.ts:585`
- **Conserto sugerido:** Gravar também a troca silenciosa e anunciar só o que mudou para quem lê.

### A causa da riqueza cita um salário que já acabou

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Você entrou para os 10% mais ricos do país.” (semente 8, aleatória, 34 anos, #198). Contra: “Fazer uma campanha grande (R$ 30 mil, e R$ 25 mil viram dívida)” (#95)
- **Onde nasce:** `src/motor/lugar.ts:229`
- **Conserto sugerido:** Somar só o que foi recebido e olhar as promoções.

### A fila de pedidos mostra dois números iguais

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “A fila de pedidos da Transportadora Rodrigues passou de três meses: o mercado quer comprar R$ 24 mil por ano, e a estrutura entrega R$ 24 mil.” (semente 4, aleatória, 38 anos, #246)
- **Onde nasce:** `conteudo/storylets/95-negocio.json:9`
- **Conserto sugerido:** Mostrar o mesmo número que a regra usa.

### O pedido de casamento de joelhos nunca aconteceu

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Você ajoelha, com o joelho reclamando, e pensa que já fez isso uma vez, com um anel na mão.” (semente 18, cautelosa, 73 anos, #621). Contra: “Maitê perguntou, rindo mas sem rir, se vocês vão casar ou não. Foi no meio do jornal, sem tirar o olho da televisão.” (#403)
- **Onde nasce:** `conteudo/storylets/77-velhice.json:1593`
- **Conserto sugerido:** Citar o que foi vivido no casamento.

### Um segundo amor aparece para quem já tem o da velhice

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Você conhece alguém no baile da terceira idade. Vocês riem das mesmas coisas, o que é raro.” (semente 4, aleatória, 68 anos, #515). Contra: “No cinema, a sessão das duas, quinze lugares ocupados. Vocês deram a mão no comercial. O seu coração, segundo o relógio, fez exercício.” (#505)
- **Onde nasce:** `conteudo/storylets/20-juventude.json:471`
- **Conserto sugerido:** Fazer a cena ler as duas marcas de namoro.

### A festa é no quintal e termina no salão

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “A festa vai ser no quintal da família, com som alugado e gambiarra de luz.” (semente 13, primeira, 31 anos, #176). Contra: “O som parou no meio da valsa, e o salão inteiro cantou o resto.” (#176)
- **Onde nasce:** `conteudo/storylets/56-irmaos.json:286`
- **Conserto sugerido:** Sortear o lugar uma vez só.

### Todo parente mais velho foi sapateiro da rua

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Na partilha das coisas de Edson, sobrou uma caixa que ninguém disputou: formas de sapato, de madeira, cada uma com o nome de um vizinho escrito a lápis.” (semente 14, cautelosa, 41 anos, #230). Contra: “Seu pai perdeu o emprego de cirurgião plástico.” (#44)
- **Onde nasce:** `conteudo/storylets/59-o-que-se-descobre.json:542`
- **Conserto sugerido:** Ler a profissão da pessoa.

### Os tombos lembrados foram acertos

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Na roda, começaram a contar quem já se deu pior. Fizeram silêncio na sua vez: todo mundo queria ouvir. Aos 19, você passou seis meses estudando fora; aos 78, entrou com tudo no negócio que dobrava o dinheiro.” (semente 5, primeira, 82 anos, #544). Contra: “Deu certo, e deu muito certo. O conhecido do clube virou amigo de infância, pelo jeito que você conta.” (#515)
- **Onde nasce:** `conteudo/storylets/72-costumes.json:914`, `src/motor/costumes.ts:41`
- **Conserto sugerido:** Citar só os riscos que deram errado.

### A mesada paga faculdade e aluguel de quem não tem nenhum dos dois

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Sua mãe paga a faculdade, o aluguel e o almoço, e chama isso de investimento. No ano, foram R$ 9 mil.” (semente 5, primeira, 18 anos, #84). Contra: “Aprovado na universidade federal! Débora imprimiu o resultado e colou na geladeira.” (#74)
- **Onde nasce:** `conteudo/mundo.json:845`
- **Conserto sugerido:** Conferir as duas coisas.

### A casa de praia é "de 2009"

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Todo feriado aparece um parente que você não via desde 2009.” (semente 20, aleatória, 68 anos, #458). Contra: “Você nasceu em Dourados, MS, sete semanas antes da hora, com menos de dois quilos.” (#0)
- **Onde nasce:** `conteudo/mundo.json:2589`
- **Conserto sugerido:** Tirar o ano fixo.

### O fracasso do vídeo fala em trezentas pessoas para quem é famoso

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Você postou todo dia para as mesmas trezentas pessoas, e duas eram da família.” (semente 4, aleatória, 32 anos, #195). Contra: “Um vídeo seu explodiu: vinte milhões de visualizações em dois dias. Gravadoras, marcas e um agente de cabelo estranho querem uma reunião.” (#185)
- **Onde nasce:** `conteudo/storylets/60-acoes.json:328`
- **Conserto sugerido:** Ler a fama.

## Detalhes (37 causas, 62 achados)

Pequenos deslizes de texto ou de conta.

### "Por DF", "por BA": falta o artigo do estado

- **Tamanho:** 4 achados, em 4 vidas.
- **Exemplo:** “Eleições de 2066: você foi eleito deputado estadual por RS, com 63% dos votos e uma campanha de R$ 400 mil.” (semente 6, cautelosa, 40 anos, #262)
- **Onde nasce:** `conteudo/mundo.json:4031`
- **Conserto sugerido:** Guardar no conteúdo a preposição de cada estado.

### "Os três falando ao mesmo tempo" com um bebê de colo

- **Tamanho:** 4 achados, em 4 vidas.
- **Exemplo:** “Você olhou a mesa cheia, os três falando ao mesmo tempo, e entendeu que era isso.” (semente 1, primeira, 40 anos, #258). Contra: “Mais um berço, mais um apelido, mais uma cadeira na mesa.” (#247)
- **Onde nasce:** `conteudo/mundo.json:1285`
- **Conserto sugerido:** Conferir a idade do caçula ou trocar a frase.

### Frases coladas trocam o sujeito

- **Tamanho:** 5 achados, em 3 vidas.
- **Exemplo:** “Heitor topou, porque lembra de quando você casou com ele, aos 65. Achou trabalho na sua área, por R$ 1,6 milhão por mês.” (semente 8, aleatória, 66 anos, #498)
- **Onde nasce:** `conteudo/storylets/57-emprestimos.json:19`, `conteudo/demiurgo.json:426`, `conteudo/storylets/73-o-que-ficou.json:149`, `src/motor/mudanca.ts:391`
- **Conserto sugerido:** Repetir o nome da pessoa no começo da segunda frase.

### O vencimento do título do Tesouro repete a mesma piada

- **Tamanho:** 3 achados, em 3 vidas.
- **Exemplo:** “O governo pagou o que devia, e ninguém fez festa.” (semente 2, cautelosa, 71 anos, #548). Contra: “O governo pagou o que devia, e ninguém fez festa.” (#255)
- **Onde nasce:** `src/motor/tesouro.ts:231`
- **Conserto sugerido:** Alternar os fechos.

### A catapora faz faltar à escola quem ainda não estuda

- **Tamanho:** 3 achados, em 3 vidas.
- **Exemplo:** “Catapora. Bolinhas no corpo todo, coceira e uma semana inteira sem escola.” (semente 4, aleatória, 3 anos, #10). Contra: “Primeiro dia na escolinha do bairro, uniforme dois números acima.” (#18)
- **Onde nasce:** `conteudo/storylets/15-infancia.json:307`
- **Conserto sugerido:** Trocar a frase para quem não começou a escola.

### O nome da empresa ou do bloco sai sem artigo

- **Tamanho:** 3 achados, em 3 vidas.
- **Exemplo:** “Teixeira Labs entrou no Vaticano com transporte. Custou R$ 238 mil e deve render R$ 21 mil por ano. Quem respeita o costume trabalha em paz.” (semente 8, aleatória, 68 anos, #518). Contra: “Abriu a Teixeira Labs, de tecnologia, com R$ 507 mil.” (#314)
- **Onde nasce:** `src/motor/laboratorio.ts:90`, `src/motor/nacoes.ts:266`, `src/motor/negocio.ts:716`
- **Conserto sugerido:** Usar a função que já põe o artigo.

### A primeira infância trata idades diferentes como iguais

- **Tamanho:** 3 achados, em 2 vidas.
- **Exemplo:** “Na volta da escola, você lê a placa da padaria, o outdoor e a bula do remédio da vó. Michele olha para Antônio sem acreditar.” (semente 3, arriscada, 7 anos, #29). Contra: “Lanterna, cobertor e uma pilha de gibis. Você leu até a lanterna pedir arrego.” (#21)
- **Onde nasce:** `conteudo/storylets/00-infancia.json:76`, `conteudo/storylets/60-acoes.json:1257`, `conteudo/storylets/15-infancia.json:3`
- **Conserto sugerido:** Dividir por idade: papinha aos 4 anos, licença que acaba aos 2, gibi antes de aprender a ler.

### Vírgula aberta e concordância errada nas peças dos bicos e trabalhos

- **Tamanho:** 3 achados, em 2 vidas.
- **Exemplo:** “Você pegou uma consultoria para um cliente famoso por não pagar e trabalhou nele depois do expediente, até dezembro.” (semente 4, aleatória, 40 anos, #265)
- **Onde nasce:** `conteudo/storylets/60-acoes.json:256`
- **Conserto sugerido:** Fechar a vírgula e dar gênero a cada serviço.

### O plano de viagem do par desfaz por aperto, mesmo casado com alguém rico

- **Tamanho:** 2 achados, em 2 vidas.
- **Exemplo:** “Maitê trocou a viagem por um telhado. No quintal, contando estrelas, diz que também é longe.” (semente 18, cautelosa, 71 anos, #605). Contra: “Sábado de sol na cobertura. Da piscina, dá para ver a cidade inteira e o vizinho de baixo reclamando do barulho.” (#564)
- **Onde nasce:** `src/motor/ambicoes.ts:111`, `conteudo/frentes.json:379`
- **Conserto sugerido:** Olhar o dinheiro da casa, e não só o da pessoa.

### "Passou!" para ofício que não tem prova

- **Tamanho:** 2 achados, em 2 vidas.
- **Exemplo:** “Tentou uma vaga de influenciador digital e não passou. Ficou em 15º para 5 vagas; quem volta passa na frente.” (semente 4, aleatória, 24 anos, #128)
- **Onde nasce:** `src/motor/carreira.ts:231`
- **Conserto sugerido:** Escrever outra frase para escritor, influenciador e afins.

### A morte e o velório dizem a mesma coisa duas vezes

- **Tamanho:** 2 achados, em 2 vidas.
- **Exemplo:** “O velório de Iara encheu a casa. Na volta, a casa parecia maior.” (semente 16, aleatória, 48 anos, #313). Contra: “O velório encheu.” (#312)
- **Onde nasce:** `conteudo/storylets/50-familia.json:772`
- **Conserto sugerido:** Não repetir no luto o que a notícia da morte acabou de contar.

### "Passou o ano, mais um ano" e "na infância" durante a infância

- **Tamanho:** 2 achados, em 2 vidas.
- **Exemplo:** “Passou o ano correndo pelo quintal, mais um ano.” (semente 15, arriscada, 2 anos, #10)
- **Onde nasce:** `conteudo/storylets/60-acoes.json:1248`, `conteudo/storylets/15-infancia.json:13`
- **Conserto sugerido:** Reescrever os resumos dessas ações.

### O empréstimo "sem papel" termina com o papel rasgado, e a conta sobra uma parcela

- **Tamanho:** 2 achados, em 1 vida.
- **Exemplo:** “Você pagou a última parcela do que devia a sua mãe.” (semente 7, arriscada, 27 anos, #187). Contra: “Quatro anos para pagar, sem juros.” (#131)
- **Onde nasce:** `conteudo/mundo.json:997`, `conteudo/storylets/57-emprestimos.json:26`, `src/motor/promissorias.ts:157`
- **Conserto sugerido:** Ligar o fecho ao jeito do acordo e pôr a sobra na última parcela.

### A pesquisa em curso some quando a empresa é vendida

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Você pôs a empresa para pesquisar: Íris, a IA que pergunta.” (semente 10, cautelosa, 63 anos, #490). Contra: “Vendeu a Pinto Patrimônio por R$ 292 mil.” (#508)
- **Onde nasce:** `src/motor/laboratorio.ts:77`
- **Conserto sugerido:** Contar numa linha que a pesquisa parou ou passou ao comprador.

### Aceitar o curso que a família quer não tem consequência

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Patrícia emprestou R$ 150 mil, porque gosta muito de você.” (semente 15, arriscada, 18 anos, #95). Contra: “Você escreveu o curso dos sonhos de Patrícia na capa do caderno. Quem sabe você aprende a gostar.” (#61)
- **Onde nasce:** `conteudo/storylets/50-familia.json:335`
- **Conserto sugerido:** Gravar a promessa e lembrar dela na escolha do curso.

### O número da derrota não diz que conta só um cargo

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Foi a 2ª derrota, e a campanha custou R$ 600 mil.” (semente 2, cautelosa, 70 anos, #542). Contra: “Foi a 2ª derrota, e a campanha custou R$ 30 mil.” (#341)
- **Onde nasce:** `src/motor/poder.ts:226`
- **Conserto sugerido:** Dizer o cargo na frase.

### O plano começa com prazo que não cabe na idade

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Você pôs na cabeça chegar ao topo do país, e deu a si mesmo 40 anos.” (semente 16, aleatória, 69 anos, #465)
- **Onde nasce:** `src/motor/projetos.ts:175`
- **Conserto sugerido:** Ajustar o prazo ou o texto à idade.

### O plano do diploma se diz "o mais antigo da lista" sem conferir

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Você riscou "tirar o diploma" da lista que andava na carteira. O papel estava mole de tanto dobrar, e aquela era a linha mais antiga.” (semente 20, aleatória, 24 anos, #124). Contra: “Você pôs na cabeça tirar o diploma, e deu a si mesmo 8 anos.” (#114)
- **Onde nasce:** `conteudo/mundo.json:1204`
- **Conserto sugerido:** Tirar a frase ou olhar os outros planos.

### A aprovação no ENEM vem um ano antes da escolha do curso

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “A nota dá para muita coisa, mas não para tudo. Na lista de cursos, cada linha é uma vida diferente.” (semente 3, arriscada, 18 anos, #89). Contra: “Aprovado na universidade federal! Você imprimiu o resultado e colou na geladeira.” (#81)
- **Onde nasce:** `conteudo/storylets/85-carreira.json:66`
- **Conserto sugerido:** Fazer as duas no mesmo ano ou dizer que é para o ano seguinte.

### Trocar o ENEM por emprego não dá emprego

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Hora de arrumar trabalho.” (semente 10, cautelosa, 18 anos, #82). Contra: “Enquanto a turma fazia a prova, você recebia o primeiro salário. Os dois lados se acharam espertos.” (#76)
- **Onde nasce:** `conteudo/storylets/10-adolescencia.json:421`
- **Conserto sugerido:** Dar o emprego, ou dizer que a busca começou.

### O diploma trata atleta e artista como autônomo qualquer

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “O trabalho continua o de antes, por conta. A sua mochila já tem o formato das suas costas.” (semente 3, arriscada, 23 anos, #136). Contra: “Passou! Agora é jogador da segunda divisão, com R$ 2,8 mil por mês.” (#127)
- **Onde nasce:** `conteudo/storylets/85-carreira.json:175`
- **Conserto sugerido:** Citar a profissão.

### A contagem de reprovações ignora que a pessoa já passou

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Tentou de novo uma vaga de treinadora de máquinas, e de novo não passou.” (semente 15, arriscada, 35 anos, #258). Contra: “Passou! Agora é treinadora de máquinas (anotadora), com R$ 7,2 mil por mês.” (#191)
- **Onde nasce:** `src/motor/carreira.ts:232`
- **Conserto sugerido:** Zerar ao passar.

### O texto do envelope trata o gabinete novo como o antigo

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Foi hoje o dia ruim. Você fechou a porta, abriu a última gaveta e pegou o envelope que alguém deixou "para quem chegar".” (semente 16, aleatória, 39 anos, #239). Contra: “O envelope foi para o fundo da mesma gaveta. Saber que ele está lá já ajudou duas vezes.” (#207)
- **Onde nasce:** `conteudo/storylets/99-poder.json:926`
- **Conserto sugerido:** Conferir se o cargo é o mesmo.

### A casa do parente ganha notícia de crise em ano sem crise

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Seu pai perdeu um bom pedaço do patrimônio na crise: as ações da família caíram pela metade.” (semente 12, aleatória, 28 anos, #145). Contra: “O país saiu do sufoco. As placas de "aluga-se" no centro começaram a sumir.” (#56)
- **Onde nasce:** `src/motor/familia.ts:507`
- **Conserto sugerido:** Escrever outro motivo quando a causa é só o desemprego.

### "Agora o de caminhoneiro": a terceira demissão é do mesmo emprego

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Seu irmão Josué perdeu mais um emprego, agora o de caminhoneiro.” (semente 8, aleatória, 59 anos, #426). Contra: “Seu irmão Josué tinha arrumado trabalho de novo, como caminhoneiro, e perdeu. A empresa chamou de reestruturação.” (#278)
- **Onde nasce:** `src/motor/familia.ts:181`
- **Conserto sugerido:** Comparar com a ocupação anterior.

### A vida do amigo de infância fica escondida e ele some

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Eduardo continua seu melhor amigo.” (semente 9, primeira, 5 anos, #24)
- **Onde nasce:** `src/motor/ambicoes.ts:220`
- **Conserto sugerido:** Mostrar pelo menos a mudança de cidade.

### A dívida "de cinco anos" caduca em quatro

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Cinco anos depois, o cheque especial caducou: o banco desistiu de cobrar R$ 35 mil.” (semente 1, primeira, 51 anos, #343). Contra: “O cheque especial passou do limite que o banco aceita, e o seu nome foi para o cadastro de devedores.” (#316)
- **Onde nasce:** `src/motor/dividas.ts:259`
- **Conserto sugerido:** Contar o atraso a partir do ano seguinte.

### A ceia já acabou quando se escolhe quem vai cozinhar

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Cozinhar para todo mundo (R$ 2 mil): Você passou o dia na cozinha e comeu em pé. Valeu cada prato que voltou vazio.” (semente 1, primeira, 36 anos, #220). Contra: “O arroz queimou, ninguém contou para você, e todo mundo comeu.” (#220)
- **Onde nasce:** `conteudo/storylets/58-sonhos.json:813`
- **Conserto sugerido:** Reescrever essa variação do Natal com a ceia por fazer.

### A Copa da infância cai em qualquer ano

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “É ano de Copa do Mundo. A rua amanheceu pintada, a escola solta mais cedo em dia de jogo e o álbum de figurinhas está com quatro buracos.” (semente 20, aleatória, 7 anos, #26)
- **Onde nasce:** `conteudo/storylets/94-gente.json:714`
- **Conserto sugerido:** Conferir o ano do calendário.

### A concorrente "na mesma cidade" não está lá

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “A concorrência agora tem nome: Freitas Investimentos, de Bruno, faz o mesmo que você na mesma cidade. Bruno passou na porta para conferir o movimento.” (semente 18, cautelosa, 36 anos, #237). Contra: “Faz quatro anos em Amsterdã.” (#240)
- **Onde nasce:** `conteudo/mundo.json:973`
- **Conserto sugerido:** Conferir a cidade das duas empresas.

### "Referência na cidade" logo depois de mudar

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Conquista: Referência na cidade. Ninguém decide casamento, negócio ou briga sem antes ouvir o que você acha.” (semente 18, cautelosa, 34 anos, #222). Contra: “Em Amsterdã, ninguém ligou para a sua mãe para perguntar se você estava bem.” (#223)
- **Onde nasce:** `src/motor/influencia.ts:58`
- **Conserto sugerido:** Pedir tempo de moradia.

### A pergunta adiada volta com a cena inteira

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Rita pegou no colo o bebê da vizinha e demorou para devolver. No elevador, disse que Benedita já está grande. Não disse mais nada, e disse tudo.” (semente 6, cautelosa, 43 anos, #286). Contra: “Rita pegou no colo o bebê da vizinha e demorou para devolver. No elevador, disse que Benedita já está grande. Não disse mais nada, e disse tudo.” (#261)
- **Onde nasce:** `src/motor/prazos.ts:68`
- **Conserto sugerido:** Resumir a pergunta em vez de repetir o texto.

### Avó de quarenta e poucos anos com aposentadoria

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “A vó Gabriela pagou o seu sorvete com a aposentadoria” (semente 10, cautelosa, 8 anos, #29). Contra: “Sua avó morreu aos 93 anos, do coração, numa tarde de quarta-feira.” (#407)
- **Onde nasce:** `conteudo/storylets/50-familia.json:549`
- **Conserto sugerido:** Conferir a idade.

### O chimarrão do Paraná tem minuano

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “reclamando do minuano.” (semente 14, cautelosa, 55 anos, #339). Contra: “Primeiro domingo de verdade em Curitiba.” (#273)
- **Onde nasce:** `conteudo/storylets/60-acoes.json:992`
- **Conserto sugerido:** Restringir a frase ao Rio Grande do Sul.

### O programa começa série e termina filme

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Você e Daniel maratonaram uma série inteira num fim de semana. Daniel dormiu no meio do filme, e você viu o final por dois.” (semente 14, cautelosa, 60 anos, #391)
- **Onde nasce:** `conteudo/storylets/60-acoes.json:650`
- **Conserto sugerido:** Ligar as duas metades.

### A peneira cita um treino de escolinha que não houve

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Um olheiro de um clube grande vai assistir ao treino da escolinha. É a peneira.” (semente 4, aleatória, 12 anos, #45). Contra: “Campo de terra, trave de chinelo e um juiz que era o dono da bola. Você jogou como se fosse final de Copa.” (#38)
- **Onde nasce:** `conteudo/storylets/10-adolescencia.json:167`
- **Conserto sugerido:** Separar as marcas.

### O amigo manda mensagem no grupo da família

- **Tamanho:** 1 achado, em 1 vida.
- **Exemplo:** “Seu amigo João mandou no grupo da família: um investimento que rende dez por cento ao mês, "tudo registrado", com vídeo de um rapaz de terno numa lancha.” (semente 20, aleatória, 46 anos, #306)
- **Onde nasce:** `conteudo/storylets/88-padrao.json:114`
- **Conserto sugerido:** Usar texto próprio para amigo.

## O que não deu para conferir

- **Só a primeira geração.** O comando joga uma vida por vez, então herança, sucessão e histórias de família entre gerações ficaram de fora.
- **Só vidas que começam em 2026.** As épocas antigas (1822, 1900, 1940) não entraram.
- **Quem joga é um robô.** O que só uma pessoa faria nas folhas da tela pode não ter aparecido.
- **A tela em si.** Foi lido o texto, não o desenho no aparelho.
- **Onde os conferentes divergiram.** Duas causas foram aceitas numa vida e derrubadas em outra: o quarto “perto da faculdade” e o programa que não diz com quem foi (a ficha embaixo da linha mostra o nome). Elas ficaram na lista, com peso menor nesses achados.
- **Achados sem conferência:** nenhum. Todos os 578 receberam veredito.

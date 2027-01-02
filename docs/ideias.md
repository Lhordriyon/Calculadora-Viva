# Registro de ideias

Toda ideia para o Trajetória entra aqui antes de entrar no código. Nenhuma é descartada por estar fora da fase: o que falta para ela fica em "Depende de". Ela só vai para o código quando as dependências estão prontas e `docs/arquitetura.md` diz em que módulo ela mora.

Começou na Fase 0 da missão "Universo de bolso" (12/10/2026), com as ideias da missão, o que sobrou do `docs/roteiro.md` e as propostas abertas de `docs/auditoria.md`.

## Como registrar

Cada ideia tem um bloco com estes campos:

- **Problema:** a experiência que melhora, ou o defeito que resolve.
- **Módulos:** os números de `docs/arquitetura.md`:
  1. tempo;
  2. entidades;
  3. livro e contas;
  4. economia;
  5. patrimônio e empresas;
  6. governo;
  7. geografia;
  8. diplomacia;
  9. defesa;
  10. sociedade;
  11. agentes;
  12. causalidade;
  13. interface.
- **Depende de:** as ideias que precisam vir antes.
- **Custo:**
  - de implementação: P (parte de uma sessão), M (uma sessão), G (várias sessões) ou GG (uma fase);
  - de simulação: CPU por vida e tamanho do save.
- **Consome na simulação:** o recurso finito que ela usa ou cria (dinheiro de alguém, tempo, pessoas, capacidade).
- **Efeitos causais:** o que passa a causar o quê.
- **Riscos de regressão.**
- **Aceitação:** como saber que ficou pronta, de preferência um teste ou uma medida do túnel.
- **Prioridade e fase.**
- **Estado:**
  - proposta;
  - rascunho (código começado, não publicado);
  - em andamento;
  - feita;
  - adiada (com o motivo).

Ideia nova vai no fim da fase dela, com o próximo número livre.

## A ordem do dono (19/10/2026)

O dono pediu atualizações em blocos pequenos, nesta ordem de interesse. A ordem de execução segue as dependências: o Tesouro vem antes de quem recebe dele.

| Bloco | O que o dono pediu | Ideias | Estado |
|---|---|---|---|
| A · O país em números | PIB, PIB per capita, Gini, IDH e população | I-96 (e o começo da I-70) | feito (19/10) |
| B · O Tesouro | dívida soberana comprada vira ativo no balanço, com cupom no caixa pessoal ou da empresa | I-31, I-34 | feito (25/10): o título na conta pessoal e o calote; o da empresa espera o caixa (I-11) |
| C · A coroa recebe | o soberano recebe salário, parte dos impostos ou taxa da coroa | I-41, I-43 | feito (26/10): a forma da coroa e a ilha com população e PIB; a legitimidade (I-42) e o ditador ficam para depois |
| D · O Estado pesquisa | usar o Tesouro do Estado para pagar pesquisa e desenvolvimento | I-54 | feito (26/10): a política de ciência, o estoque de tecnologia e as descobertas; o orçamento item por item e a pesquisa das empresas ficam para depois |
| E · Defesa | sistemas de armamento e guerra | I-60, I-61 | feito (26/10): a política de defesa, a capacidade, os sistemas de armamento e a guerra como processo (o começo, os anos e o fim); a ocupação, a mobilização da economia e as alianças militares ficam para depois |

## A segunda ordem do dono (26/10/2026)

Depois do bloco E, o dono jogou e mandou duas mensagens: uma com defeitos do poder ("não estou herdando o regime, a monarquia ou a soberania", "não consigo dar um golpe de Estado", "não consigo governar a ilha") e outra com tudo o que ele quer do jogo. Resumo dela, nas palavras dele:
- governar o país e a cidade que fundou; tomar o poder e governar vitalício; os herdeiros recebem a sucessão;
- o controle dos impostos é simples demais; com trilhões, financiar o Estado com dinheiro privado;
- as empresas sem caixa, sem expansão física e sem pesquisa e desenvolvimento; um simulador de empresas completo;
- quem funda o país e vira soberano continua no Brasil e continua governando o Brasil;
- o dinheiro emprestado ao Estado, a dívida do Estado comprada e os nomes do SPC e do Serasa não entram no patrimônio nem rendem; outros bens que deveriam render não rendem;
- com riqueza astronômica, não há o que fazer: uma progressão civilizatória;
- resolver a morte pela ciência (a reversão do envelhecimento e a continuação do senso de eu);
- escolher quando ter filhos;
- mais mecânicas, liberdade, histórias e opções; interfaces mais agradáveis; economia e mercado financeiro melhores; mais profissões, diplomas e graduações; o sistema acadêmico e o de carreiras completos; sistemas de governo completos; o mapa-múndi e países de verdade; mais gráficos; causalidade em tudo; os erros de gramática corrigidos; NPCs inteligentes; descobrir coisas que nem sabia que existiam.

Não cabe de uma vez. A ordem abaixo começa pelos defeitos (o que já existe e não funciona) e segue pelo que mais muda o que dá para fazer numa vida, um bloco publicado de cada vez:

| Bloco | O que entra | Ideias | Estado |
|---|---|---|---|
| F · O poder que passa | a sucessão imediata da coroa, do regime e da ilha para quem continua a história (com regência abaixo dos 18); o golpe e o autogolpe (governar vitalício); quem funda o país deixa o cargo no Brasil; o dinheiro que salva o país vira título | I-106, I-107, parte da I-108, D-01, D-03, D-04 | feito (26/10) |
| F2 · Governar o que você fundou | a ilha e a cidade fundadas como territórios: imposto e obras pagas do próprio bolso | o resto da I-108 | próximo |
| C4 · O texto revisado | a varredura de gramática do conteúdo inteiro, com regras novas no validador | I-120 | proposta |
| K · Filhos quando quiser | tentar ter filho, adotar e planejar, com a fertilidade pela idade | I-113 | proposta |
| I · O dinheiro que rende | os bens que produzem (a fazenda, a emissora, o iate fretado), a carteira de dívidas do SPC e do Serasa como ativo, e o empréstimo aos bancos como contrato | I-112 | proposta |
| H · A empresa de verdade | o caixa da empresa, o lucro com origem, a pesquisa e desenvolvimento, as fábricas e lojas, e o título comprado pela empresa | I-11, I-111 | proposta |
| J · A vida longa | a ciência da longevidade, paga pela empresa, pela fundação ou pelo Estado, com etapas até a reversão do envelhecimento e a continuidade do eu | I-114 | proposta |
| G · Os impostos | os impostos um por um (renda, consumo, empresas, fortunas, herança) e o Estado financiado por quem joga | I-109, I-110, I-31 | proposta |
| L · A escola inteira | graduação, mestrado e doutorado, diplomas e bolsas; mais profissões e carreiras completas | I-116, I-117 | proposta |
| M · A civilização | o que fazer com riqueza astronômica: energia, espaço, cidades, inteligência artificial, uma árvore de progresso | I-115 | proposta |
| P · Os gráficos | o patrimônio, a felicidade e o país ao longo da vida | I-80, I-119 | proposta |
| N · Os governos | formas de governo (parlamento, federação, poderes separados) | I-40, I-44 | proposta |
| O · O mundo | o mapa-múndi e os países de verdade | I-20, I-22, I-118 | proposta: pede a decisão do dono sobre a política fictícia (abaixo) |

**A decisão do dono que falta:** os países de verdade batem num requisito dele mesmo, "política fictícia e genérica" (o motivo é a identidade e o risco legal). A proposta da I-118 é manter fictícios os governos, os partidos e as pessoas, e trazer reais a geografia, a economia e os nomes dos países. A guerra com um país de verdade fica de fora até ele decidir.

## A missão Ω (26/10/2026)

O dono pediu um salto, não mais um bloco: "o jogo está muito repetitivo, não tem nada criativo, único, original", "só atualize o jogo quando voltar com algo que de fato se compare a um jogo muito bem construído", e entregou um backlog mestre e uma missão (o jogador passa de "o que acontece agora?" para "o que eu posso fazer?"). O diagnóstico e a decisão estão em `docs/auditoria-omega.md`. As camadas vão para o branch de trabalho, cada uma com o `verificar` passando, e a `main` recebe o conjunto. Os blocos da segunda ordem entram onde cabem (os filhos quando quiser viram um projeto, a I-113).

| Camada | O que entra | Ideias | Estado |
|---|---|---|---|
| Ω1 · A rede | irmãos, ex, amigos novos, colegas e chefe como pessoas com vida própria, em duas escalas; a notícia quando importa | I-05, I-21, I-121, I-130, I-131 | feita (27/10, no branch de trabalho) |
| Ω2 · Os verbos sociais | pedir, oferecer, propor, cobrar, contar e apresentar, para qualquer pessoa, que decide pelo estado e pela memória e diz por quê | I-123 | feita (01/11, no branch de trabalho) |
| Ω3 · Os projetos | o que você quer, com etapas que são ações de verdade e o progresso tirado do estado | I-124, I-113 | feita (01/11, no branch de trabalho) |
| Ω4 · Os segredos | quem sabe o quê, o boato, a revelação, a chantagem | I-125 | feita (01/11) |
| Ω5 · A história reconhecida e o caminho não tomado | a peneira que reconhece os arcos no livro (os capítulos) e a vida que não foi | I-126, I-127 | feita (01/11) |
| Ω6 · O ritmo e a medida | os anos tranquilos, o apoio às histórias começadas e a diversidade pela estrutura causal | I-128, I-129 | feita (01/11) |

### I-130 · O namoro que esfria e o ex que continua
- **Problema:** o namoro só acabava numa crise rara, e quem ia embora sumia: o amor de antes ficava no lugar do amor para sempre, sem vida e sem memória. Só 12% das vidas chegavam a ter um ex.
- **Efeitos causais:** a pessoa tem identidade (um número e quem ocupou cada papel desde quando); o amor que vai embora vira ex, com a memória dele; quem chega no lugar começa do zero. O namoro sem casamento esfria (a chance cresce na juventude e com o vínculo baixo) e quem joga decide: salvar, terminar ou deixar morrer. O ex vive ao fundo (saúde, morte, a relação que esfria) e volta: o reencontro, o convite de casamento, a ligação de madrugada, o hospital, a cobrança, a volta e a segunda chance.
- **Aceitação:** teste: o amor novo não lembra do antigo, o ex lembra, o ex que volta é a mesma pessoa, o livro fecha; no túnel, um terço das vidas tem ex, e o casamento e os filhos ficam onde estavam (59% e 42% em 400 vidas, contra 60% e 41%).
- **Estado:** feita (Ω1).

### I-131 · Os irmãos com vida própria
- **Problema:** os irmãos eram um número: dividiam a herança com "os parentes" e nunca apareciam.
- **Efeitos causais:** os mais velhos nascem com a família (os adultos já trabalham), os mais novos nascem nos primeiros anos (se a mãe estiver viva), e às vezes há um gêmeo. Cada irmão vive ao fundo: o primeiro emprego, a demissão, o casamento, os filhos (os sobrinhos), a separação, a mudança para longe. Com quem está perto, o casamento e o primeiro filho chegam como convite (padrinho, discurso, batizado); com quem está longe, como notícia. A herança dos pais vai para a conta de cada irmão; quem herda leva os irmãos para a vida nova, e o sobrinho que herda é filho de um irmão de verdade.
- **Aceitação:** teste: a escolha de três irmãos dá três; o mais novo nasce no ano marcado; a herança da mãe se divide em partes iguais; o herdeiro leva o irmão; o sobrinho tem o irmão como pai ou mãe.
- **Estado:** feita (Ω1).

### I-123 · Os verbos sociais
- **Problema:** com uma pessoa, hoje, só dá para fazer as ações escritas para o papel dela (visitar, ligar, presentear). Não dá para pedir dinheiro, pedir um emprego, oferecer sociedade, cobrar uma dívida ou contar uma verdade, e a pessoa não decide nada: o storylet decide.
- **Efeitos causais:** um verbo (pedir, oferecer, propor, cobrar, contar, apresentar) com um objeto (dinheiro, ajuda, emprego, perdão, sociedade, casamento, morar junto) vale para qualquer pessoa. Ela decide pelo vínculo, pela confiança, pela mágoa, pelo traço, pelo dinheiro que tem, pelo que acha de você e pelo momento, e diz o porquê. O empréstimo entre pessoas é um contrato com ela de credora; o calote vira mágoa, e o favor pago, confiança. As pessoas também pedem a você.
- **Aceitação:** teste: a mesma pergunta, com a mesma pessoa, sai diferente com a mágoa alta e com a confiança alta; o empréstimo fecha as contas e aparece nas dívidas; o porquê aponta a entrada que pesou.
- **Desenho (Ω2):** em três partes. (a) A decisão (`decisao.ts`): um teste novo, `"decide": <pedido>`, que vale para o conteúdo inteiro; os 14 testes que davam um dado no vínculo ou na confiança de alguém (o perdão, o Pix, a última chance, a folga, o aumento, a volta do ex) passam a ser a pessoa decidindo, com o `{porque}` no texto. (b) A promissória: o empréstimo entre pessoas como contrato próprio (credor e devedor pela pessoa, saldo, parcela, vencimento, atraso), fora da dívida com o banco e do nome sujo; a parcela atrasada vira mágoa, a quitação vira confiança, o calote vira a pior lembrança; quem morre leva a dívida. (c) Os verbos que faltam: oferecer ajuda (o orgulho decide), cobrar o que devem, pedir mais prazo, e as pessoas pedindo a você.
- **Estado:** feita (Ω2, 01/11), menos "propor" (a sociedade) e "contar" (o segredo), que dependem dos projetos (Ω3) e dos segredos (Ω4).

### I-124 · Os projetos
- **Problema:** o jogador não pode querer nada. A vida é uma sequência de respostas.
- **Efeitos causais:** o jogador escolhe até três projetos (sair das dívidas, reparar uma relação, ter um filho, mudar de cidade, abrir uma empresa, chegar a um cargo, comprar a casa, cuidar da saúde, a independência financeira). Cada um mostra as etapas possíveis, que são ações, operações e verbos que já existem; o progresso é lido do estado; o projeto dá histórias próprias e termina em conquista, desistência ou prazo vencido, com a causa no livro.
- **Aceitação:** teste de cada projeto do começo ao fim; no túnel, os robôs perseguem projetos e a saturação cai.
- **Desenho (Ω3):** os projetos são conteúdo (`mundo.json › projetos`), não código: cada um tem quando ele faz sentido (uma condição), as etapas (cada etapa é uma condição do estado, com o texto e o que ajuda: os verbos, as ações e as folhas que já existem), a meta, o prazo e os textos da conquista, da desistência e do prazo vencido. O projeto ativo é uma qualidade de quem joga (`projeto_<id>`, com o ano e a entrada que o começou), até três; o de reparar uma relação guarda a pessoa (pelo número) e lê as condições com ela de ator. Começar e desistir são operações (não gastam a ficha); uma etapa do ano confere as etapas e a meta: a etapa cumprida é notícia quando muda a história, a meta vira conquista com o começo e as etapas de causa, o prazo vencido vira fracasso. O conteúdo escreve storylets do projeto (a visita ao apartamento decorado, o teste de gravidez) lendo a qualidade, e o diretor dá peso a eles enquanto o projeto vive. Os robôs escolhem projetos pelo jeito de cada um e dão preferência ao que ajuda. A interface: uma linha no palco com os projetos e o andamento (etapas cumpridas), e uma folha para escolher, ver o que ajuda e desistir.
- **Estado:** feita (Ω3, 01/11).

### I-125 · Os segredos
- **Problema:** todo mundo sabe o que a vida de quem joga mostra; nada fica escondido, nada é descoberto.
- **Efeitos causais:** algumas escolhas criam segredos (o caso, a dívida escondida, o crime, o filho fora do casamento); cada pessoa sabe o que viu, ouviu ou descobriu; a informação corre pela rede pelo traço e pela proximidade; a opinião só usa o que a pessoa sabe; a revelação e a chantagem são consequências; descobrir quem espalhou vira projeto.
- **Aceitação:** teste: o segredo que ninguém sabe não muda opinião nenhuma; o que a irmã sabe pode chegar à mãe, não ao chefe sem caminho.
- **Desenho (Ω4), como foi feito:** o segredo não virou entidade: quem sabe e de quem é escondido são qualidades da pessoa (`sabe_<tema>` e `escondido_<tema>`, com a entrada de causa), e o tema é conteúdo (`mundo.json › segredos`), como os projetos. O conteúdo cria o segredo numa escolha (a festa da firma, o café com o ex, a fatura escondida, a bet escondida, a festa que era estudo, o esquema do colega). Todo ano, quem sabe pode contar pelos círculos (a família e o par; os amigos, o par e os irmãos; os ex e os amigos; o colega e o chefe), mais quem tem a língua solta, está magoado ou gosta pouco de você, e a fofoca corre de lado antes de chegar ao alvo; muito magoada, a pessoa conta direto ao alvo. Quem fica sabendo perde confiança em você na hora, numa entrada que conta como coisa que você fez. Quando chega ao alvo, a revelação do tema vem no mesmo ano, com quem contou de `{fonte}` e a entrada em que essa pessoa soube de causa. Quem sabe pesa o segredo nas decisões ("porque sabe do caso"); quem te emprestou dinheiro sabe da dívida sem ninguém contar. A chantagem é a iniciativa de quem sabe e gosta pouco de você: pagar, pagar para ver (a pessoa decide, e se contar, a revelação vem no ano seguinte) ou confessar antes. Quem joga pode confessar (uma ação; a pessoa decide se perdoa) ou desabafar (alívio e uma pessoa a mais sabendo). "Descobrir quem espalhou" ficou de fora: a linha do tempo já diz quem contou.
- **Estado:** feita (Ω4, 01/11).

### I-126 · A peneira: os capítulos da vida
- **Problema:** o livro guarda o porquê de tudo, mas a vida aparece como uma lista de anos, e o rastro de uma simulação não é uma história sozinho.
- **Efeitos causais:** padrões declarados sobre o livro (a amizade que virou sociedade, a volta por cima, a dívida que virou briga, o favor devolvido, o amor reencontrado) reconhecem os arcos de cada vida e os mostram como capítulos, na linha do tempo e no cartão; o diretor apoia o arco começado.
- **Aceitação:** teste de cada padrão com uma vida montada; no túnel, a parte das vidas com capítulos e a variedade deles.
- **Como foi feito (Ω5):** seis padrões no código (`capitulos.ts`), lidos do livro e das ocupações: o plano, o segredo que veio à tona, o amor que voltou, a dívida que virou calote, o favor devolvido e as pazes. O título e a frase saem do que o livro já conta (os resumos das duas entradas). "O diretor apoia o arco começado" ficou para o Ω6 (I-128).
- **Estado:** feita (Ω5, 01/11).

### I-127 · O caminho não tomado
- **Problema:** o jogador não tem como saber o peso de uma escolha.
- **Efeitos causais:** o save guarda os comandos; no fim, o jogador escolhe um ponto de virada e vê a vida que não viveu: a mesma semente, as mesmas decisões até ali, a outra opção naquele ponto e um robô com o jeito dele depois. É um experimento dentro do modelo, não uma previsão, e a tela diz isso.
- **Aceitação:** teste: refazer sem trocar nada dá a mesma vida; trocar a escolha muda a vida a partir dali.
- **Como foi feito (Ω5):** a gravação fica no save, ao lado da vida (o começo, a memória do começo e os comandos), e não dentro do estado: o túnel não paga por ela. O robô que segue é o que mais acertou as escolhas de quem joga até ali. Só as escolhas trocam (as ações, não); a vida do herdeiro começa uma gravação nova.
- **Estado:** feita (Ω5, 01/11).

### I-128 · O ritmo e o apoio às histórias
- **Problema:** o diretor não sabe se a vida está agitada ou parada, e o arco começado pode não ter fim.
- **Efeitos causais:** anos tranquilos depois de anos pesados; o storylet que dá continuidade a um arco começado ganha peso.
- **Como foi feito (Ω6):** o apoio às histórias começadas já existia (a causa de até dois anos pesa o dobro; o projeto de pé, também). O ritmo entrou no diretor: depois de um ano pesado, a história leve pesa 1,6 e a pesada 0,6. Medido em A/B, o problema era menor do que parecia: sem a regra, só 5,7% dos anos pesados vinham colados em outro; com ela, 5,1%.
- **Estado:** feita (Ω6, 01/11).

### I-129 · A diversidade pela estrutura causal
- **Problema:** a assinatura de vida mede o destino (classe, carreira, estado civil), não o caminho. Duas vidas com os mesmos números e causas diferentes contam igual.
- **Efeitos causais:** o túnel mede a diversidade pelas cadeias de causa (quem levou a quê) e pelos capítulos, ao lado da saturação.
- **Como foi feito (Ω6):** o túnel mede a assinatura do caminho (as causas dos pontos de virada e os tipos de capítulo de cada vida) ao lado da do destino, e os elos de causa distintos (o storylet que causou e o que aconteceu). Vidas que acabam parecidas chegam por caminhos diferentes: o caminho tem mais assinaturas por 1.000 vidas que o destino.
- **Estado:** feita (Ω6, 01/11).

### I-132 · O negócio de verdade (o pedido do dono, 01/11)
- **Problema:** "o simulador das empresas não está bom: não tem caixa, não tem produto, o conselho fala coisas aleatórias, prédios e emissoras não rendem, fama, influência e poder não mudam nada, eu só subo o patrimônio até o limite". A empresa é um valor que cresce pela tração e pela sorte; o "lucro" é a variação do valor (I-11).
- **Efeitos causais:** a empresa vira negócio: demanda (que a tração, o preço, a qualidade e a marca movem), capacidade (que o investimento constrói com um ano de obra e o tempo desgasta), vendas, custos fixos e variáveis, marketing, P&D, impostos ao Tesouro, lucro, caixa e dividendos; o valor sai dos fundamentos. As decisões (o preço, expandir, marketing, P&D, o salário, os dividendos, exportar, o lobby) mexem no caixa e voltam anos depois. O mundo reage: os empregos da cidade, os impostos, a exportação pela relação, pela sanção e pelo dólar, o lobby pela influência (com risco), a mídia que rende e dá influência, os imóveis de renda alugados, a fama que vira marca, o cargo que traz contrato público (com risco). O conselho fala dos números.
- **Aceitação:** as contas da empresa fecham entrada por entrada (o caixa tem contraparte); teste de cada decisão com a consequência que ela causa; no túnel, a empresa tem lucro e prejuízo, expande, corta e quebra por causa, e nenhuma estratégia domina.
- **Estado:** feita (bloco H, 01/11). Ficaram de fora o crédito da empresa no banco (a empresa ainda não deve), o lobby e o conselho que propõe (I-12).

### I-133 · O dinheiro existe (o pedido do dono, 02/11)
- **Problema:** "parece que o dinheiro do jogo é virtual: quero que cada real exista de fato, que cada uso o movimente na economia, quero emissão monetária de fato, dinheiro que tenha de onde vir e para onde ir". As contrapartes de fora da vida (o mercado, o banco, o tesouro) eram rótulos: pagavam e recebiam sem saldo, um poço sem fundo.
- **Efeitos causais:** as contas do país com saldo e o lado de lá de cada real; a soma do mundo que dá zero; o crédito que cria dinheiro e o empréstimo que o destrói; a emissão e o enxugamento pela política da moeda; o imposto inflacionário; o dinheiro que sobra (ou falta) acende (ou apaga) a inflação e o crescimento; o gasto de quem joga move o que circula.
- **Aceitação:** a soma do mundo é zero no fim de toda vida e em toda entrada (o túnel trava o contrário); a impressora ligada põe dinheiro novo na economia e acende a inflação (teste); o que quem joga paga ao mercado entra na conta do mercado (teste).
- **Estado:** feita (bloco $, 02/11). Ficaram de fora o balanço de cada banco, o Tesouro com a dívida dentro do saldo e o câmbio pela conta de lá fora.

### I-134 · A concorrência e o banco da empresa (o pedido do dono, 02/11)
- **Problema:** "vamos melhorar a simulação da empresa, 10× melhor": a empresa disputava a clientela com uma média fixa (ninguém reagia) e só crescia com o próprio caixa.
- **Efeitos causais:** a concorrente que reage (corre atrás, guerra de preços, chega nova pelo lucro, quebra e entrega a clientela) e o crédito do banco (dinheiro novo, juro real que segue a Selic, parcela, dívida no valor).
- **Aceitação:** o empréstimo cria dinheiro no banco e as contas fecham (teste); a concorrente reage e o lucro alto a atrai (teste); a guerra corta a receita (teste); no túnel, as quatro histórias acontecem e nenhuma estratégia domina.
- **Estado:** feita (bloco H2, 02/11).

### I-135 · Os mercados de cada setor (a teia de aranha da oferta e do preço)
- **Problema:** o preço era o mesmo para todo mundo, e o ciclo vinha só do país. Nenhum setor vivia o boom de quem constrói demais.
- **Efeitos causais:** um número por setor (a oferta relativa) faz o preço; a onda de obras responde ao preço com inércia (ciclos de uns oito anos); o preço entra na receita da empresa; a sobra tira a concorrente fraca e aperta o emprego de quem trabalha no setor (quem joga e a família); a falta chama concorrente nova; o conteúdo lê a sobra do setor da empresa e do emprego.
- **Aceitação:** o setor oscila (teste), a sobra derruba a receita e aperta o emprego (teste), e no túnel as histórias do setor acontecem sem estratégia dominante.
- **Estado:** feita (bloco H3, 02/11).

### I-136 · Comprar no tempo certo e ler o ciclo antes dele chegar
- **Problema:** a concorrente custava sempre 30% do valor, na alta ou na baixa, e quem joga não tinha como ver o ciclo do setor chegando.
- **Efeitos causais:** o preço do dia da concorrente (o preço do setor e a força dela), o negócio que entra pelo preço justo, a concorrente que perde força com a compra; a fatia do mercado e a previsão do preço do setor pela obra em andamento, na folha.
- **Aceitação:** a concorrente sai barata na baixa e quando está fraca, e a compra dá o negócio inteiro e fecha o mercado (teste).
- **Estado:** feita (bloco H4, 02/11).

### I-137 · O capitalismo integrado: o fornecedor, o trabalhador e o governo na conta da empresa
- **Problema:** a empresa vivia numa ilha: o custo não dependia de outro setor, o salário não dependia do mercado de trabalho, o imposto não dependia de quem governa, e o lobby da história não mudava nada.
- **Efeitos causais:** a cadeia de fornecimento (o preço do setor fornecedor no custo; a integração vertical); a folha pelo desemprego; o imposto pela política; o lobby que baixa os impostos do país, com causa e com escândalo de risco.
- **Aceitação:** testes de cada ligação (a cadeia e a integração, a folha e o imposto, o lobby com as contas e a causa), e o túnel sem estratégia dominante.
- **Estado:** feita (bloco H5, 02/11).

### I-138 · A influência que se sente: três esferas e as conquistas
- **Problema:** a influência era um número que pesava na eleição e no voto; quem joga não sentia que ela importava, nem tinha o que conquistar com ela.
- **Efeitos causais:** três esferas tiradas do estado (a pessoal, a política e a de negócios), cada uma com um uso (a vaga; a eleição e o lobby; o crédito e a compra), e três conquistas por esfera, na linha do tempo, no epitáfio e no cartão; três histórias que só a conquista abre.
- **Aceitação:** testes das esferas, dos usos e da conquista que vem uma vez só; no túnel, as histórias abertas pelas conquistas acontecem.
- **Estado:** feita (bloco ★, 02/11).

### I-139 · O capitalismo com rosto: a rival com dono, o que ela faz e a diretora que propõe (o pedido do dono, 02/11)
- **Pedido:** "preparar a execução da próxima atualização, que será melhorar mais o sistema de capitalismo".
- **Problema:**
  - a concorrência é um número (`empresa.concorrente`, de 0 a 100): a guerra de preços, a concorrente que chega e a que quebra não têm nome nem dono, e o conteúdo dela fala de ninguém (no túnel de 02/11: `concorrente_gigante` em 8,9% das vidas, `guerra_de_precos` 0,9%, `concorrente_nova` 0,9%, `concorrente_quebrou` 0,1%);
  - ninguém na empresa propõe nada (I-12): a folha Dinheiro mostra o setor, a previsão, a fatia, os custos de fora e o banco, e cabe a quem joga juntar tudo sozinho;
  - quem joga não tem contra quem jogar: o capitalismo sem rival é uma planilha.
- **As candidatas, nos 12 critérios:**
  - **a rival com dono** (uma pessoa com identidade, no molde do colega e do chefe): alta em história emergente, consequência, rejogabilidade e interação (as pessoas, a decisão, os segredos, a influência, o Cade, os setores); custo médio; reuso alto. **Entra.**
  - **a diretora que propõe com os números** (I-12): alta em compreensão e em decisão (a gestão vira uma escolha de um toque, com o porquê), reuso alto (a proposta é a heurística dos robôs no jeito dela). **Entra.**
  - **a bolsa de verdade** (as ações da rival, a oferta hostil): alta em fantasia, mas custo alto e cara de tela de gestão. **Depois** (H7).
  - **fábricas e lojas como lugares:** média; mais gestão que história. **Depois.**
- **Efeitos causais:**
  - **a rival tem nome e dono:** a concorrente da empresa que quem joga cuida de perto ganha nome (`empresa.rival`, tirado de `mundo.json` e do setor) e dono, a pessoa no papel `rival`, que chega com a concorrente nova e sai quando ela quebra, é comprada ou quem joga troca de empresa. O traço do dono muda a reação da concorrente: o agressivo entra mais na guerra de preços, o caprichoso corre atrás da qualidade, o acomodado volta para a média;
  - **o rival que você conhece:** quando chega concorrente nova, quem já tem motivo pode ser o dono, com a entrada do motivo de causa: o colega de um emprego antigo, um ex, o irmão, o amigo brigado. A troca de papel (`pessoas.ts`) leva a memória junto: ele lembra do que você fez;
  - **comprar a rival é pedir a ela:** a compra da concorrente (H4) passa pela decisão do dono (o pedido `aceitar`, em `decisao.ts`), pela mágoa da guerra de preços e pelo preço do dia em % do justo; a folha diz como ele está ("deve dizer sim", "difícil", "não vende para você");
  - **o que a rival faz:** iniciativas do dono, com `teste decide` quando a resposta é dele:
    - a trégua de preços (o cartel entra nos segredos, com o tema `cartel` em `mundo.json`, e chama o Cade se vazar);
    - a oferta pela sua empresa;
    - o funcionário roubado (cobrir o salário ou perder qualidade);
    - o processo da marca;
    - o dono quebrado que pede emprego;
    - o encontro na festa;
  - **a diretora que propõe:** quando a empresa passa de R$ 10 milhões, ou quando quem joga compra a rival e o dono fica, chega uma pessoa no papel `diretor`, com o jeito dela (cautelosa ou arrojada, pelo traço). No máximo uma vez por ano, ela traz uma proposta com os números do dia:
    - segurar a obra, porque o setor está construindo;
    - pedir crédito, porque o juro real está baixo e a demanda passa da capacidade;
    - comprar a concorrente barata;
    - pagar dividendos do caixa que sobra;
    - subir o piso, porque falta gente.

    A proposta é a heurística do robô do jeito dela (`robos.ts`), num storylet só, com o texto montado do estado. As escolhas são seguir, recusar ou fazer do seu jeito, e um efeito novo, `operacao`, executa a operação da folha pelo storylet, com o motivo de recusa da folha. No ano seguinte, uma regra confere se os números deram razão a ela e anota a confiança dela em você e a lembrança ("lembra quando você não quis segurar a obra"). Quem ignora sempre perde a diretora para a rival.
- **Aceitação (portões do túnel de 10.000 vidas):**
  - zero histórias mortas e nenhuma estratégia dominante;
  - das vidas com empresa, ≥ 60% conhecem a rival pelo nome, e ≥ 3% têm um rival que já era alguém da vida;
  - a diretora chega em 15% a 40% das vidas com empresa;
  - das propostas, as seguidas ficam entre 30% e 70%, e seguir a diretora não domina: na mesma estratégia, o patrimônio mediano de quem mais segue não passa de 1,5 vez o de quem menos segue;
  - sem regressão: quebra entre 15% e 55% de quem abre (hoje 24,7%), bilionário feito entre 0,02% e 1% (hoje 0,51%), toques ≤ 480 (hoje 479,2: as propostas e as iniciativas disputam o lugar do evento do ano, não somam), save ≤ 700 KB e a CPU por vida no máximo 10% acima em A/B na mesma máquina.
- **Depende de:** I-134 (a concorrência), I-136 (a compra pelo preço do dia), I-123 (a pessoa decide), I-125 (os segredos) e a identidade das pessoas (Ω1). Todas feitas.
- **Estado:** feita (bloco H6, 02/11). O cartel ficou uma marca da empresa, e não um segredo (os segredos são de pessoa para pessoa); o rival que você conhece vem de um ex ou de um amigo da vida adulta (o irmão ficou de fora: o papel dele carrega a herança e a família).

### I-140 · A bolsa de verdade: emitir, recomprar, a oferta hostil e o controle em jogo (o pedido do dono, 03/11)
- **Pedido:** "próxima atualização de capitalismo", o passo combinado no fim do H6.
- **Problema:** abrir o capital acontecia uma vez só: o valor subia, um pedaço era vendido, e a bolsa não pedia mais nenhuma decisão. Não havia como financiar sem dívida, nem risco de perder o controle, nem como comprar a concorrente sem pedir ao dono.
- **Efeitos causais:**
  - emitir ações: caixa sem dívida, e a parte de quem joga encolhe;
  - recomprar a maioria;
  - a oferta hostil: o prêmio, a chance pelos acionistas, pela influência e pela garra do dono; a que falha custa e fortalece a rival;
  - sem a maioria, a oferta contra quem joga, da dona da concorrente ou de um fundo, com a causa na diluição.
- **Aceitação:**
  - testes de cada ligação: as contas fecham na emissão e na recompra; a oferta hostil dos dois lados; a oferta contra quem joga, com a causa;
  - no túnel: a oferta hostil em ≥ 0,1% das vidas, passando entre 30% e 85%; a oferta contra quem joga em ≥ 0,05%; a emissão em ≥ 0,2%; zero histórias mortas.
- **Estado:** feita (bloco H7, 03/11).

### I-141 · O sonho: o que você quer da vida, com cenas e um fim (o pedido do dono, 03/11)
- **Pedido:** "o mundo real é chato demais; o player busca o Trajetória para viver nele o que de fato quer viver e no mundo real não tem o poder para isso. O que podemos entregar que resolva o problema existencial dele?", com um loop de atualizações focadas na qualidade de jogo.
- **Problema:** a vida respondia ao mundo, mas não perguntava o que quem joga queria dela. Os planos (Ω3) são práticos (a casa, o diploma, sair das dívidas) e ficam numa folha que muita gente não abre. Ninguém sonhava em virar estrela, construir um império, governar o país, encher a casa de filhos ou viver um amor para a vida toda, e o cartão final não dizia se o sonho tinha se realizado.
- **Candidatas (nos 12 critérios):**
  - o sonho como plano de vida: pontua alto em fantasia, decisão, consequência, história emergente e reuso, porque reaproveita o motor dos planos inteiro (etapas que são o estado, prazo, o fim no livro com a causa);
  - pular até a próxima decisão que importa: alto em diversão e ritmo, médio em liberdade; fica para depois, porque mexe no tempo da vida e pede medir o tédio antes;
  - mais origens fantásticas: alto em fantasia, baixo em consequência; a fantasia sem o caminho até ela é só um começo diferente.
- **Efeitos causais:**
  - o marco dos 15 anos ("o que você quer da vida": estrela, império, governar o país, ou ainda não sei) e o do amor (com o namoro, a casa cheia ou um amor para a vida toda) começam o sonho com a escolha de causa (o efeito `sonhar`);
  - o sonho é um plano com `sonho: true` (`mundo.json › projetos`): as etapas são a fama (até 60), o valor da empresa (até R$ 100 milhões), o cargo (até o Planalto), os filhos (três) e os anos de casado (25), e o prazo é longo (de 30 a 40 anos);
  - os sonhos têm vaga própria (dois de pé, a ambição e o amor), à parte dos três planos: com a vaga dividida, o plano prático sumia das vidas de quem sonhava;
  - a primeira cena da estrela é a porta (o microfone do bar, a câmera, a várzea com o olheiro, o teatro), e cada porta abre uma carreira de holofote diferente; quem sonha em virar estrela sobe com o dobro da chance no palco (a garra do sonho, `regras.ts › GARRA_DO_SONHO`), porque a pirâmide da fama, sem ela, leva mais de 50 anos para o segundo degrau;
  - cada sonho tem três cenas que só aparecem para quem sonha, em momentos diferentes do caminho (o primeiro palco, o vídeo que viralizou, a turnê ou a casa; o contrato que pode tudo, a capa da revista, o preço do império; o primeiro comício, o padrinho, o debate; o quarto vazio, o Natal barulhento, mais um na mesa; o restaurante do primeiro encontro, a crise do sétimo ano, as bodas), e as cenas pesam o dobro pelo plano de pé;
  - o sonho realizado entra na linha do tempo em dourado, e o cartão da vida diz como cada sonho terminou ("realizado aos 34", "que ficou pelo caminho aos 52", "sonhado até o fim").
- **Aceitação:**
  - testes: o marco começa o sonho com a escolha de causa; "ainda não sei" não começa nada; a meta vira conquista com o começo de causa e o cartão conta a idade; as cenas só aparecem para quem sonha;
  - no túnel: ≥ 60% das vidas que chegam aos 20 têm um sonho; entre 10% e 70% dos sonhos que acabaram se realizam (nem impossível, nem garantido); todo sonho se realiza em alguma vida; zero histórias mortas; os toques ficam no teto;
  - os robôs que sonham vão atrás do sonho (a vaga de holofote, a eleição com chance menor, a empresa aberta), como quem joga faria; sem isso, a medida dizia quanto a vida realiza o sonho de quem não faz nada por ele.
- **Estado:** feita (bloco S1, 03/11).

### I-142 · O segundo ato: o dia do sonho, o "e agora?" e os sonhos da segunda metade da vida (o loop da qualidade de jogo, 03/11)
- **Pedido:** a próxima volta do loop ("cubra o tédio do player pela vida"); o dono pediu o projeto antes da construção.
- **O que a medida mostrou** (160 vidas dos robôs): pular os anos sem decisão quase não economizaria nada: 77% dos anos já têm uma decisão, e os trechos sem nenhuma têm mediana de 1 ano e chegam no máximo a 7. O tédio não está em ano vazio. Está no que o S1 deixou: o sonho acaba por volta dos 50 (realizado em 10% das vezes), e a segunda metade da vida fica sem direção; o sonho realizado é uma linha dourada, sem o momento; e ninguém sonha nada aos 50, 60 ou 70.
- **Candidatas (nos 12 critérios):**
  - **o segundo ato** (o dia do sonho, o "e agora?" e sonhos para depois dos 35): alto em fantasia, história emergente, decisão, consequência, variedade e reuso (o motor dos planos inteiro); custo do tamanho do S1;
  - pular até o próximo momento: baixo pela medida;
  - pesar mais a especificidade no diretor: baixo, porque ele já pesa a especificidade e a novidade entre vidas;
  - a sorte grande (a chance extraordinária, uma por vida): alto em fantasia, médio em decisão; fica para depois;
  - o sonho que passa para quem herda: alto em rejogabilidade, mas pede a dinastia; fica para o S3.
- **Efeitos causais:**
  - a conquista de um sonho agenda o dia do sonho no mesmo ano, com a conquista de causa; as três escolhas dizem como se vive o topo, e cada uma volta (a turnê cobra a saúde, a promessa da posse é cobrada, o bônus para todo mundo vira marca);
  - o fim de qualquer sonho (realizado ou não) grava `sonho_acabou` com a entrada do fim de causa; nos três anos seguintes, a vida pergunta "e agora?" (depois do realizado) ou conta "o sonho que ficou" (depois do que não veio), e a resposta começa outro sonho (o efeito `sonhar`), ensina o caminho a alguém ou faz as pazes com o que foi;
  - os sonhos da segunda metade são planos com `sonho: true`, idade de 35 a 75 e prazo de 15 a 25 anos: a fortuna (R$ 50 milhões: com R$ 10 milhões seria fácil demais, porque 25% de quem não nasceu rico já termina a vida com isso), o lugar no mundo (o sítio, a casa de praia ou a fazenda), conhecer o mundo (a volta ao mundo; a viagem longe 26,5% já fazem) e ver os netos crescerem (dez anos de avó ou avô, só se a história dos netos puder vir mais cedo: hoje, 7,5% das vidas têm neto), cada um com duas ou três cenas.
- **Aceitação:**
  - testes: a conquista agenda o dia do sonho com a conquista de causa; o fim grava `sonho_acabou` e o "e agora?" começa outro sonho com a escolha de causa; os sonhos novos aparecem no "e agora?" pela idade e pelo bolso;
  - no túnel: ≥ 95% dos sonhos realizados têm o dia do sonho no mesmo ano; ≥ 50% dos fins de sonho de quem vive três anos depois chegam ao "e agora?"; os anos a partir dos 50 com um sonho de pé passam de 30% para ≥ 50%; todo sonho da segunda metade se realiza em alguma vida; zero histórias mortas; toques no teto (480, hoje em 479,2); saturação V20 sem regressão.
- **O que mudou na construção:** a promessa da posse é cobrada pela agenda (a escolha agenda a cobrança para o ano seguinte), porque dependia de uma presidência rara mais uma escolha e morria no túnel; o "e agora?" e "o sonho que ficou" são repetíveis (quem perde dois sonhos ganha as duas perguntas) e variam o texto; e entrou o marco dos 50 ("o que você quer da segunda metade?") para quem chega lá sem sonho de pé, porque só o "e agora?" deixava a segunda metade em 49,8% dos anos com sonho. Ensinar o caminho a alguém ficou de fora: as quatro opções do cartão foram para sonhos.
- **Estado:** feita (bloco S2, 04/11).

### I-143 · O sonho que passa adiante (o loop da qualidade de jogo, 07/11)
- **Pedido:** a terceira volta do loop ("Atualização", depois da proposta do S3 no relatório do S2).
- **Problema:** o sonho que não vinha acabava com a vida (82% dos sonhos vencem o prazo). A dinastia continuava a história com o dinheiro e a família, mas sem nada do que quem morreu queria; o herdeiro começava a vida sem direção, igual a qualquer outra.
- **Candidatas (nos 12 critérios):**
  - o sonho que passa adiante: alto em história emergente, consequência, rejogabilidade (a dinastia ganha um fio), fantasia e reuso (o motor dos sonhos e o do herdeiro); custo baixo;
  - a sorte grande (uma chance extraordinária por vida, ligada ao sonho): alto em fantasia e diversão, médio em consequência; fica para a próxima volta.
- **Efeitos causais:**
  - em "o sonho que ficou", contar o sonho a quem vem depois (o efeito `passarSonho`): o último sonho que ficou pelo caminho vai para o filho mais velho vivo, que o carrega (o campo `sonho` da pessoa);
  - enquanto quem joga vive, o filho aparece com o sonho nas mãos (contar o que deu errado, dar o dinheiro do começo ou pedir que siga o próprio sonho, que o devolve);
  - quem continua a história começa a vida com o sonho de pé, com a abertura de causa, e a abertura diz "e deixou um sonho para você terminar"; o cartão conta "Virar estrela (o sonho de Larissa)".
- **Aceitação:**
  - testes: contar o sonho entrega ao filho mais velho o sonho que não veio; quem herda começa com ele, a abertura conta, o cartão diz de quem era; sem filhos, a opção fica bloqueada com o motivo;
  - no túnel (as gerações das dinastias): alguma geração herdeira começa com o sonho de quem veio antes (≥ 2%), e o sonho herdado se realiza em alguma vida; zero histórias mortas; toques no teto.
- **O que mudou na construção** (o dono, no meio da construção: "tem que ser divertida e legal e perceptível!"): o sonho que passa adiante só aparecia para quem contava o sonho e continuava como herdeiro. Entrou o que se vê em toda vida e em toda herança:
  - cada etapa nova de qualquer sonho vira uma linha ✦ na linha do tempo ("2 de 3 etapas do sonho"; na última, "agora falta só ele"), com o começo do sonho de causa;
  - quem herda acha a pasta do sonho no primeiro ano (a cena com as anotações nas margens: "não desistir", "ligar pro primo", "tentar de novo em março");
  - a folha Planos diz "o sonho de Larissa, que agora é seu", e o fim do sonho herdado lembra de quem era ("Era o sonho de Larissa, e agora é história").
  - quem morre com um sonho de pé também deixa esse sonho para quem herda (o começado por último): só o sonho contado em vida passava em 1 de 81 gerações herdeiras do túnel rápido, porque dependia de o sonho vencer, de haver filho e de uma das quatro opções do cartão; e a pasta ganhou a quarta opção, guardar numa gaveta, que larga o sonho herdado.
- **Estado:** feita (bloco S3, 07/11).

### A missão "Ascensão AAA" (10/11): I-144 a I-155
- **Pedido:** o dono pediu uma atualização grande, com prioridade para a experiência no Android e para a simulação causal (econômica, financeira, administrativa, contábil e privada): investigar antes de mexer, corrigir pela causa, medir antes e depois, publicar e só então convidar ao teste. O critério (seção 11 da missão): a evolução medida da qualidade, não a quantidade de código.
- **A investigação** (antes de qualquer mudança; os números estão em `docs/decisoes.md › A missão Ascensão AAA`):
  - uma auditoria independente jogou 5.613 vidas em dinastias de até 6 gerações (401 mil anos, 1,58 milhão de entradas) conferindo, ano a ano, o que o túnel só confere no fim da vida: nenhum número não finito, nenhum campo fora do limite, nenhum campo sem declaração, o dinheiro do mundo somando zero (o maior resto foi R$ 5,99), as dívidas batendo com os contratos, nenhum caixa negativo e o livro fechando para toda entidade. O núcleo contábil está íntegro;
  - os retornos reais dos investimentos e o país medidos em 8.488 anos estão no lugar (renda fixa 3,3% ao ano; ações 5,9% geométrico com desvio de 17,6; fundos imobiliários 5,0%; cripto −0,4% geométrico com desvio de 52; dólar 0,0%; inflação 4,6%; Selic 8,75%; crescimento 2,0%; desemprego 8,4%);
  - os erros estão na camada causal e no tempo, quase todos na passagem entre gerações, e na casca do Android (abaixo).
- **I-144 · O tempo das marcas pelo calendário.** "Há quantos anos" uma marca existe se media pela idade de quem joga (`e.idade − q.idade`). Na vida de quem herda, a marca herdada guarda a idade de quem morreu: o velório da avó chegava quando o neto fazia a idade que a mãe tinha na morte dela. Medido em 96 dinastias de 4 gerações: 169 de 345 velórios de herdeiros vinham com 2 anos ou mais de atraso (127 com mais de 11; o maior, 36 anos). Passa a valer o ano (`e.ano − q.ano`), que é o mesmo número dentro de uma vida e o certo entre vidas. Vale para as condições (`marcaHa`), a pressa das vontades, a união que vira viuvez e a folha Família.
- **I-145 · A família de quem herda.** Quando quem continua a história é o par ou o amigo, os pais sorteados para ele nasciam em torno do ano de quem morreu: a "mãe" do herdeiro podia ser mais nova que ele. Passam a nascer de 20 a 38 anos antes de quem herda. O par de quem é adulto é adulto (aos 19 a 21, o par podia ter 17). O amigo de infância não nasce depois de quem joga (aparecia com −1 ano no nascimento). E (achado pela auditoria no próprio `verificar`) quem se separou do outro pai deixa o ex no lugar dele, e não um pai inventado morto antes do irmão mais novo.
- **I-146 · O mercado tem tamanho, para todo ganho.** O crescimento da demanda travava perto de 30% do mercado do setor, mas a concorrente comprada, o contrato do conteúdo e a clientela da rival que quebra somavam sem olhar o mercado: a folha chegava a mostrar "141% do que o país compra do setor", e as vendas, 2,9 vezes o mercado inteiro. Todo ganho de demanda passa a caber no que sobra do mercado (contando as outras empresas de quem joga no setor), e o que o país compra de uma empresa não passa do que ele compra do setor.
- **I-147 · O conteúdo lê a viuvez de quem é.** `pai_namorando_de_novo` e `mae_quer_morar_junto` pediam a marca `viuvo`, que é de quem joga: bastava você ficar viúvo para a sua mãe, casada, "namorar de novo" ou "não dar conta de morar sozinha". Passam a ler a morte do outro (pai ou mãe) ou a separação. `sabado_com_os_sobrinhos` e `escolheu_bem` falavam de "crianças" sem olhar a idade.
- **I-148 · A auditoria como ferramenta.** As conferências da investigação viram `npm run auditoria` (invariantes do estado ano a ano e coerência da família e do tempo nas dinastias) e entram no `npm run verificar`; os invariantes do estado ficam no motor (`src/motor/invariantes.ts`), com teste.
- **I-149 · A marca no Android.** O ícone do app e a tela de abertura do APK ainda eram os da identidade antiga (terracota e creme); a janela nativa abria cinza antes do jogo pintar. Passam ao noite e ouro do jogo, desenhados pelo mesmo `npm run icones`.
- **I-150 · O jogo não cai.** Um erro do motor num toque não mudava nada na tela e se repetia a cada toque; um erro de desenho deixava a tela em branco; o save que não grava (armazenamento cheio) falhava calado. Entram: a fronteira de erro com saída (recarregar, exportar o save, voltar à cópia), o aviso quando o save não grava e a tentativa de liberar espaço.
- **I-151 · Abrir e tocar mais rápido.** Com a CPU 4× mais lenta (um celular intermediário), abrir uma vida de 75 anos levava 907 ms e o toque do ano 77 ms (máximo 220): o navegador desenhava as ~340 entradas da linha do tempo de uma vez. As entradas fora da tela deixam de ser desenhadas (`content-visibility`).
- **I-152 · O evento se lê inteiro com a letra grande.** Com a letra do dono (1,45), o texto do evento era cortado e rolava por dentro enquanto a linha do tempo ainda ocupava a tela. A história cede antes de o texto do evento rolar.
- **I-153 · A infância sem noticiário.** Dos 0 aos 5 anos, 24% das entradas da linha do tempo eram notícias do país (18% dos 6 aos 12); com a letra grande, uma notícia ocupa a faixa inteira da história. Até os 12, a notícia do país fica no livro (as causas continuam valendo) e fora da linha do tempo; o selo da economia e a folha País continuam mostrando tudo.
- **I-154 · O toque que se sente.** Vibração curta nas escolhas e nos momentos (o marco, a morte, o sonho realizado), com chave no menu; só onde o aparelho deixa.
- **I-155 · O momento da morte.** A morte abria direto o cartão da vida; ganha um tempo próprio (o nome, os anos e a frase da morte) antes do cartão.
- **Aceitação:** cada item com a linha de base e a medida depois; `npm run verificar`, `npm run telas` e `npm run auditoria` inteiros antes do push; o que não puder ser verificado daqui (a instalação num aparelho de verdade) dito com precisão.
- **Estado:** feita e publicada (11/11): `4130472`; a auditoria final espera o teste do dono.

### A missão "Capitalismo vivo" (11/11): I-156 a I-165
- **Pedido:** o dono pediu que o sistema empresarial vire uma economia corporativa viva: pessoas jurídicas com identidade permanente, holdings e subsidiárias de verdade, unidades operacionais, produtos, concorrentes que são empresas, mídia, poder de mercado e regulação, conselhos com autonomia regulável, economia interna dos grupos com demonstrações individuais e consolidadas, e tudo integrado ao PIB, ao emprego e à arrecadação. A referência de profundidade é uma simulação empresarial que ele citou; nada dela é copiado (nome, código, interface ou conteúdo).
- **A auditoria (antes de qualquer mudança):**
  - **o que funciona:** cada empresa de quem joga é uma entidade com caixa próprio com contraparte (o túnel confere), demanda, capacidade com um ano de obra, preço, salário, qualidade, marca, marketing, P&D, exportação, dívida no banco, dividendos, valor pelos fundamentos, quebra com causa; o mercado de cada setor (oferta, preço, ciclo); o insumo do setor fornecedor; a concorrente que reage; a bolsa (emitir, recomprar, a oferta hostil); a fusão; o gestor que propõe pelo jeito do traço (`diretoria.ts › jogadasDoNegocio`, a mesma heurística dos robôs);
  - **o que funciona pela metade:** a concorrente é um número de força (`empresa.concorrente`, 0 a 100) com um dono de nome (o papel `rival`), sem caixa, sem clientela, sem decisão; comprar a concorrente engorda a compradora e soma 1 num contador (`subsidiarias`), e a comprada some; as empresas de quem joga ocupam lugares fixos (`empresa`, `empresa2`…) que trocam de id quando ele escolhe qual tocar, sem identidade permanente; a parte de quem joga (`participacao`) é a única relação de propriedade, e não há empresa dona de empresa; a mídia são bens (rádio, jornal, emissora) que dão influência e publicidade;
  - **o que não existe:** holding, subsidiária como pessoa jurídica, participação indireta, sócia corporativa, unidade operacional, produto com ciclo de vida, concorrente como empresa, a parte de cada empresa no mercado somando 100% com o resto, valor adicionado e PIB das empresas, empresa de mídia com audiência e mercado publicitário, campanha da holding na própria mídia, consolidação com eliminação das transações internas, HHI e a autoridade antitruste, conselho com mandato e autonomia regulável.
- **As decisões de arquitetura (do agente, com o motivo):**
  - **I-156 · Identidade e propriedade.** Toda empresa ganha um número permanente (`registro`, como o número da pessoa) que viaja com ela quando troca de lugar; a propriedade se escreve pelo número: a controladora (`dona`: quem joga, outra empresa, uma pessoa ou o mercado) com a parte dela (`participacao`) e, se houver, uma segunda sócia corporativa (`socia`, `participacao_socia`): associadas, minoritárias e joint ventures; o resto do capital é do mercado. Limite declarado: duas sócias corporativas por empresa. Sem ciclo (uma empresa não pode ser dona, direta ou indiretamente, de quem é dona dela) e sem passar de 100% do capital (há invariante).
  - **I-157 · Sem dupla contagem.** O valor guardado de cada empresa é o do negócio dela sozinha; a parte de quem joga no patrimônio é a soma, empresa por empresa, da participação efetiva (direta mais indireta) vezes esse valor; o valor do grupo e o da holding com as participações são calculados de baixo para cima.
  - **I-158 · Subsidiária não é unidade.** A unidade operacional (`unidade`: fábrica, loja, centro de distribuição, escritório, laboratório, emissora, estúdio…) é um estabelecimento de uma pessoa jurídica, com cidade, capacidade e tipo; a capacidade da empresa é a soma das unidades dela (há invariante); construir, vender, fechar e transferir unidades entre as empresas do grupo pagam de caixa a caixa. O resultado de cada unidade é o rateio pela capacidade (declarado como rateio).
  - **I-159 · Concorrentes de verdade, onde quem joga está.** Nos mercados em que o grupo de quem joga atua, até três concorrentes são empresas com caixa, dono, clientela, capacidade, preço, qualidade, marca e decisões próprias, rodando o mesmo motor do negócio (`anoDoNegocio`) e decidindo pela mesma heurística do gestor; o resto do mercado (importação e pequenos produtores) é um agregado, para a soma das partes dar 100%. Limite declarado: nos setores em que o grupo não atua, o mercado continua agregado (o save e a CPU por vida têm teto).
  - **I-160 · Produtos.** Cada pessoa jurídica tem uma linha de produto por vez (a marca, com lançamento, ciclo de vida e tecnologia); várias marcas são várias empresas do grupo. Limite declarado: vários produtos dentro da mesma pessoa jurídica ficam para depois.
  - **I-161 · Contas nacionais.** Valor adicionado de cada empresa = vendas − consumo intermediário (insumos comprados de outros setores e serviços de mídia); o PIB é a soma do valor adicionado das empresas modeladas com o do resto da economia, sem dupla contagem; o investimento e a exportação das empresas empurram o crescimento; receita/PIB, valor adicionado/PIB, capitalização/PIB e participação no mercado são métricas separadas.
  - **I-162 · Mídia.** O setor de mídia vende audiência: o mercado publicitário é o marketing que as empresas compram; a mídia do grupo vende campanha às empresas do grupo de caixa a caixa (a consolidação elimina a receita e a despesa internas, e o efeito na marca fica).
  - **I-163 · Governança.** Cada empresa do grupo tem autonomia (manual, consultiva, delegada, autônoma) e mandato (risco, dividendos, dívida máxima, caixa mínimo, orçamento, aquisições); o conselho decide pela heurística que já existe, só dentro do mandato e do controle que a controladora tem, e cada decisão vai para o livro com o porquê.
  - **I-164 · Poder de mercado e regulação.** HHI de cada mercado pelas partes reais; a compra que concentra passa pela autoridade antitruste (aprova, aprova com condição, bloqueia), e a guerra de preços de quem domina pode virar investigação; dominar não é infração (o mecanismo conta).
  - **I-165 · A interface do grupo.** Uma folha do grupo em camadas (o grupo, a empresa, o mercado, a mídia, a governança), com a holding, as subsidiárias e as unidades visivelmente distintas.
- **A ordem de execução:** propriedade e identidade (I-156, I-157) → unidades (I-158) → concorrentes e mercado (I-159) → contas nacionais (I-161) → produtos (I-160) → mídia (I-162) → governança (I-163) → regulação (I-164) → interface (I-165) → auditoria, túnel e publicação. Cada etapa só vira dependência da seguinte depois de funcionar e passar nos testes.
- **Aceitação:** os 12 testes pedidos pelo dono (holding, separação operacional, aquisição, concorrência, mídia, marketing da holding, governança, monopólio, falência, consolidação, PIB, dinastias e saves), os invariantes novos na auditoria e no túnel, `npm run verificar`, `npm run telas` e o que não ficar pronto dito com precisão.
- **Estado:** feita (11/11). Feito e testado:
  - **I-156 e I-157 (`ecce55b`):** o número permanente de cada empresa, a dona e a sócia, a holding que não opera e vive dos dividendos, a subsidiária fundada com capital do caixa da controladora, o aporte, a venda de parte ou da subsidiária inteira (que continua viva fora do grupo), nenhum ciclo, as partes até 100%, o valor da holding igual ao caixa; o grupo vai a 12 empresas (`test/societario.test.ts`, teste 1).
  - **I-158 (`0046cbe`):** as unidades como entidades (`unidade<n>`), a capacidade da empresa como soma das que produzem, a obra na unidade, a cidade na estrutura e no desemprego, o laboratório e o centro de distribuição, construir, fechar, vender funcionando e transferir entre empresas do grupo; o save antigo ganha a sede com a estrutura que já tinha (`test/unidades.test.ts`, teste 2).
  - **I-159:** a concorrente principal de cada setor do grupo é uma empresa de fora (`empresaR<n>`), com dono (a pessoa da rival ou o mercado), que roda o mesmo ano do negócio, decide pela heurística do gestor e reage a quem joga (o marketing e o P&D atrás, a guerra de preços, a concorrente nova que o lucro chama, a quebra pela mesma regra); a força que o conteúdo lê segue a atratividade dela; as partes do setor somam 100% com o resto do mercado; a clientela do setor nunca passa do que o país compra; a compra leva o controle (80% por padrão) e a comprada continua de pé, com o número, o caixa, as unidades, a marca e a clientela, e o antigo dono como sócio; a subsidiária fecha sozinha (o que sobra vai para a controladora, ninguém acima paga a conta); a controladora que sai da vida deixa as participações para quem era dona dela (`test/concorrentes.test.ts`, testes 3, 4 e 9).
  - **I-160 a I-165:** o valor adicionado e o peso do grupo no PIB (`pais.peso_do_grupo`), a demonstração individual e a consolidada sem o que uma empresa do grupo pagou a outra (`demonstracoes.ts`), a mídia que vende audiência e recebe a campanha das irmãs de caixa para caixa, o produto que envelhece e se troca, o conselho com autonomia e mandato (`governanca.ts`), o Cade pelo HHI, e a interface do grupo em camadas (`src/ui/Grupo.tsx`) (`test/economia-do-grupo.test.ts`, testes 5, 6, 7, 8, 10 e 11).
  - **O que ficou de fora, com o motivo:** vários produtos dentro da mesma pessoa jurídica (várias marcas são várias empresas); o estoque das unidades; os executivos com nome além do gestor; a investigação da guerra de preços de quem domina; a concorrência modelada fora dos setores do grupo (o mercado lá é agregado); a campanha das concorrentes na mídia do grupo; mais de uma sócia corporativa por empresa. Cada um cabe numa volta própria, sem mudar o que entrou.
  - **Decidido sozinho:** a fortuna de quem é de fora da família (o dono da concorrente) não é modelada: o dividendo e o preço da venda que ela recebe vão para a economia (a conta do mercado). As concorrentes são entidades do motor, como os contratos e as unidades (o manifesto declara `empresaR.*`); o conteúdo fala delas pela empresa de quem joga e pela rival. As escolhas do conteúdo que vendem ou abrem o capital da empresa de perto pedem que ela seja de quem joga direto (`empresa.dona`), como a folha já pedia.

### O grupo no mundo (11/11): I-166 a I-169

- **Pedido do dono (11/11):** "abrir filiais em cada país, quanto do mercado individual de cada país nossa empresa domina em cada setor da economia, no mundo, quantos funcionários tem a holding global, quão rica é minha empresa em relação ao planeta, e quão rico sou em relação aos 10 mais ricos do país e das empresas".
- **I-166 · A filial lá fora.** A filial num país de fora é uma subsidiária com país (`empresa.pais`): vende no mercado daquele país (o tamanho dele é a razão do PIB dele para o do Brasil, no catálogo), cresce com o crescimento de lá, recebe e paga lá (o país é a contraparte, como na exportação), ganha com o dólar alto, tem as unidades nas cidades de lá, com o custo de vida de lá, e os empregos são de lá; a sanção corta a demanda e retém o dividendo, o acordo ajuda; abrir pede a relação de 30 ou mais e nenhuma sanção. Limite declarado: lá fora não há concorrente de verdade (o mercado de lá é agregado), e o tamanho de cada país anda com o do Brasil (a crise de lá aparece pelo crescimento dele no ano).
- **I-167 · A fatia de cada país e do mundo.** A parte do grupo no mercado de cada país, em cada setor, e no mundo (o Brasil, os quatro países e o resto do mundo, do catálogo), tirada do estado.
- **I-168 · O grupo diante do planeta.** Os funcionários do grupo inteiro, por país; o valor do grupo e o patrimônio de quem joga diante do PIB do Brasil e do planeta.
- **I-169 · Os 10 mais ricos e as 10 maiores.** Listas fictícias, as mesmas na vida inteira (o sorteio da vida), do tamanho do país (o primeiro perto de 1,4% do PIB, o décimo perto de 0,15%); quem joga e as empresas dele entram na posição em que estão. Tiradas do estado, sem campo novo.
- **Estado:** feita (11/11): `mundo-das-empresas.ts`, a filial pela folha (`fundarSubsidiaria` com `pais`), as fatias, o grupo diante do planeta e as listas na folha Dinheiro (`test/mundo-das-empresas.test.ts`). O que ficou de fora: concorrentes de verdade lá fora, o tamanho de cada país andando por conta própria (ele anda com o do Brasil), uma lista dos mais ricos do mundo, e as fortunas da lista mudando por fatos da vida (elas andam com o PIB e com uma variação de cada ano).

### O mundo à vista (12/11): I-170 a I-173

- **Pedido do dono (12/11):** "achei pouco perceptível, quero que seja perceptível para qualquer player, e mais: a simulação não chegou no nível que eu quero, evolua sem mim". O grupo no mundo e as listas viviam numa seção da folha Dinheiro: quem não abria a folha não via nada, e quem não tinha empresa não tinha o que ver.
- **I-170 · O seu lugar no país, para todo jogador.** A riqueza de quem joga (e, na juventude, a da família: inteira até os 21, sumindo até os 30) na distribuição do Brasil real (a metade de baixo até uns R$ 35 mil, os 10% mais ricos a partir de R$ 300 mil, o 1% a partir de R$ 2 milhões, o 0,1% a partir de R$ 12 milhões), que anda com o PIB per capita e com o Gini do país do jogo. Dez faixas, dos 10% mais pobres à pessoa mais rica do país (as duas últimas pela lista dos 10 mais ricos). A primeira linha da vida diz onde a família está; a partir dos 18, a faixa nova, a queda com causa e a volta depois de uma queda contada viram linhas, com o porquê (a decisão que mais trouxe ou levou dinheiro). Entrar no 1% e acima é marco dourado. A folha Dinheiro mostra a faixa e quantos adultos têm menos; o cartão conta do berço ao fim.
- **I-171 · Os marcos do grupo na linha do tempo.** Mil, dez mil, cem mil e um milhão de funcionários; um quarto e metade do mercado de um setor no Brasil; 1% do mercado mundial de um setor; a entrada na lista das 10 maiores empresas do país e o primeiro lugar. Uma vez por vida cada, com a decisão que mais fez o grupo de causa; o um milhão, a metade do mercado e a maior do país são dourados.
- **I-172 · O mundo reage ao lugar.** Histórias que só o lugar destrava: o convite do clube (o 1%), a lista da revista (o 0,1%), os amigos que somem quando o dinheiro vai embora, o primeiro da família nos 10% mais ricos, o sindicato dos dez mil, a avenida com o seu nome, o Cade diante da metade do mercado, o logo numa vitrine do outro lado do mundo, o ministro que quer anunciar o investimento, a segurança de quem está na lista dos 10 e o dia em que você é a pessoa mais rica do país.
- **I-173 · Os grandes do país vivem.** As maiores empresas e os mais ricos andam com o preço do setor deles (o valor com a força 1,5, a fortuna com 1,2) e com o PIB, e o i-ésimo mais rico é dono da i-ésima grande; quando o primeiro lugar troca por 15% ou mais, o país conta quem passou quem, com o setor que fez a troca (no máximo uma vez a cada seis anos, a partir dos 13). Três histórias falam deles pelo nome: o mais rico dando conselho na TV, a maior empresa chegando à cidade (com o currículo que pode dar certo) e o mais rico querendo comprar a sua empresa. **Estado:** feita (12/11); o sorteio das listas continua o mesmo (os nomes do save de antes não mudam).
- **I-174 · As histórias na beira (achado no caminho).** 72 storylets aparecem em menos de 0,05% das 10.000 vidas do túnel (a tabela mostra 0,0%). Qualquer mudança que mexe no caminho das vidas pode zerar uma delas por acaso, e o portão "zero mortos" trava a `main`: nesta missão, a bolsa na faculdade e o vestibular preparado morreram assim, sem nada a ver com o que mudou. O que resolve de verdade é medir: o túnel mostrar a contagem (não a porcentagem arredondada) das 20 mais raras, e cada uma ganhar peso, uma condição mais larga ou sair. Feito em parte (12/11): o túnel mostra a contagem das 20 que menos aparecem ("Na beira"), e as 42 histórias sorteadas que ficaram em 0,0% ganharam o triplo do peso (no mínimo 3), sem mudar quando podem acontecer. Falta olhar cada uma das da beira: se é rara porque a condição é estreita demais ou porque disputa com outra.
- **Decidido sozinho:** a régua é a do Brasil real, não a da distribuição das origens do jogo (que sorteia mais vidas ricas do que o país tem, porque é o sorteio de quem joga, não o retrato do país); a queda só se conta com causa (sem isso, a família que deixa de pesar aos 30 e a inflação lenta enchiam a linha do tempo de quedas sem porquê); a volta só se conta depois de uma queda contada.

### O comando claro (12/11): I-175 a I-177

- **Pedido do dono (12/11):** "facilite o entendimento do que os botões de controle e regulação da empresa, subsidiárias e holding fazem, mais autonomia para os CEOs das subsidiárias, e poder para transferir caixa em qualquer valor da holding para minha conta corrente, e do caixa da holding para as subsidiárias".
- **I-175 · Mover caixa em qualquer valor.** Uma operação só (`transferirCaixa`): da empresa que é sua direto (a holding, em geral) para a sua conta, como dividendo extraordinário; da controladora para a controlada, como aporte; e da controlada para a controladora, como dividendo extraordinário. O valor é qualquer um até o caixa, digitado ou pelos atalhos (um décimo, a metade, tudo). Os sócios recebem a parte deles; o valor da holding continua igual ao caixa.
- **I-176 · Os CEOs das subsidiárias.** Cada empresa do grupo que não é a que você cuida de perto tem uma CEO ou um CEO com nome (tirado do sorteio da vida e do número da empresa, sem campo novo no save), que assina o que o conselho decide. Um quinto nível de autonomia, a carta branca: além do negócio inteiro, a CEO cuida do caixa (pede aporte à controladora quando o caixa não cobre um ano de custos e manda para cima o que passa de dois). A subsidiária nova já nasce com o dia a dia delegado.
- **I-178 · A diretoria com poder (pedido do dono, 12/11: "mais autoridade e graus de liberdade ao CEO e à mesa diretora, inclusive construir fábricas, filiais, lojas novas, escritórios novos e comprar concorrente, tudo por conta própria; eles já devem começar com autonomia total").** Toda empresa do grupo começa com carta branca (menos a que quem joga cuida de perto e a holding). Com ela, além do negócio e do caixa, a diretoria cresce sozinha, sempre com o caixa da empresa: a unidade do setor (a fábrica, a loja, o escritório, a clínica…) na cidade mais barata quando há fila de pedidos, do tamanho da fila; a filial lá fora no país de melhor relação quando a empresa passa de R$ 100 milhões (uma por empresa, 12% ao ano); e a compra da concorrente inteira quando ela está barata e o Cade não barra (40% ao ano). Tudo vai para a linha do tempo, assinado pela CEO, com a decisão de quem deu a autonomia de causa.
- **I-179 · A dupla do valor (pedido do dono, 12/11: contratar dois investidores famosos como CEOs, com a filosofia do investimento em valor em toda a holding, autonomia de ponta a ponta acima da mesa diretora e das CEOs, e todos se reportando a eles antes).** A holding contrata uma dupla fictícia (Augusto Prudente e Benedito Lacerda: a regra do jogo pede personagens fictícios, pelo risco legal; o nome real é decisão do dono) por um honorário de 0,2% do grupo por ano (mínimo de R$ 2 milhões). Ela decide antes das diretorias: traz para a holding o caixa que passa de três meses de custos, põe o dinheiro na empresa que devolve 15% ou mais e tem fila, quita a dívida de quem pode, vende inteiro o negócio de três anos ou mais que perde mais de 5% do que vale por ano; e as diretorias pedem a ela: nada de crédito, a obra só com 10% de retorno, a filial só com 12%, a compra só até 85% do justo. Os vetos entram na linha do tempo da diretoria; o ano da dupla, na dela, com a contratação de causa. Limite: os robôs não criam holding, então o túnel não passa pela dupla (os testes passam).
- **I-180 · A dupla aloca de verdade (teste do dono, 12/11: "não estão alocando o capital como os do mundo real, os CEOs não expandem nem pedem autorização, e o caixa não é usado em nada").** A primeira dupla só barrava e empilhava caixa. Refeita: debaixo dela, cada CEO pede o dinheiro da oportunidade do ano (a obra que a fila pede, a concorrente barata, a filial) com o retorno esperado, e a dupla aprova o que paga 10% (12% lá fora; a compra só até 85% do justo) e manda o dinheiro da holding; com caixa livre, ela põe dinheiro num negócio novo de um setor em baixa (o preço a 85% do normal ou menos); e o resto do caixa da holding fica aplicado (60% em ações na recessão ou na crise, 25% no normal, o resto no Tesouro) e rende o mercado do ano. Limite: a carteira não é um campo novo, é o caixa da holding rendendo; os robôs não criam holding (os testes cobrem).
- **I-181 · A dupla medida no túnel.** O robô arriscado, com a empresa de R$ 50 milhões e a partir dos 45 anos, cria a holding, põe a empresa nela e contrata a dupla; o túnel conta os anos dela, os pedidos das CEOs (aprovados e negados), os negócios comprados e vendidos e o rendimento do caixa aplicado. A primeira medida mostrou a dupla barrando quase tudo (1 pedido aprovado e 77 negados em 152 anos, nenhum negócio comprado): o bom negócio passou a ser comprado até o preço justo, a compra na baixa vale com o setor a 95% do normal, o dinheiro desce pela cadeia de controle, e a CEO só leva a compra à dupla com o preço perto do teto. **Estado:** feita (16/11).
- **I-177 · Cada botão diz o que faz.** Embaixo de cada botão de estrutura (a holding, a subsidiária, os dividendos, o aporte, a venda, a transferência) e de cada grupo de escolhas (o preço, o salário, as verbas, a autonomia e o mandato), uma frase com o que acontece e o que muda.

### O laboratório de longo prazo (Etapa 02, 16/11): I-182 a I-190

- **Pedido do dono (16/11):** depois da auditoria da etapa 01 (`docs/auditoria-neural.md`), uma bancada permanente de dinastias longas, invariantes econômicos sem folga proporcional, e a correção da economia de longo prazo, sem a rede neural. Relatório: `docs/relatorio-etapa-02.md`.
- **I-182 · A bancada de dinastias.** `npm run dinastias` joga a mesma família por até 100 gerações em nove cenários fixos (as pontas da riqueza, a coroa, o regime, as estratégias) e sementes fixas; mede o país, o salário diante dele, o patrimônio, a holding, o dinheiro do mundo e a precisão por geração; compara com outra rodada (`--comparar`, com a primeira geração diferente), refaz uma dinastia ano a ano (`--reproduzir`) e confere onze invariantes com limites absolutos. A versão curta (12 gerações, `dinastias:ci`) entra no `verificar` e no CI. A família sem herdeiro continua por um sobrinho, contado à parte (sem isso, nenhuma dinastia chega a 25 gerações). **Estado:** feita (16/11).
- **I-183 · O país cresce para uma renda potencial.** O PIB é gente vezes o que cada pessoa produz; o que cada pessoa produz persegue a renda potencial (`pais.renda_potencial`), que anda com a fronteira do mundo, cada vez mais devagar. As políticas e o resto mudam o nível. **Estado:** feita (16/11).
- **I-184 · A população encontra o tamanho.** O espaço que sobra faz as famílias voltarem a crescer. **Estado:** feita (16/11).
- **I-185 · O salário anda com o país.** O salário de entrada (carreira, cargo eletivo, Casa Real, herdeiro adulto) multiplica pelo PIB per capita diante do de 2026; o de quem já trabalha anda com a tendência. **Estado:** feita (16/11).
- **I-186 · O mercado do tamanho do PIB, para a carteira e para a holding.** **Estado:** feita (16/11).
- **I-187 · O caixa parado das empresas perde a inflação.** **Estado:** feita (16/11).
- **I-188 · Quem herda continua no mesmo país** (as contas do país passam inteiras). **Estado:** feita (16/11).
- **I-189 · A precisão.** Ponto flutuante com os números limitados e o invariante de 2^53 no motor; BigInt e decimal avaliados e não adotados (o porquê está em `docs/decisoes.md`). **Estado:** feita (16/11).
- **I-190 · O id livre confere o número (achado da bancada).** Com mais de 26 imóveis herdados no mesmo ano, dois ganhavam o mesmo id. **Estado:** feita (16/11).
- **I-192 · Nada compõe para sempre (achados da bancada final).** A ilha, os bens, as classes pequenas da carteira e o excedente acima do mercado compunham sem fim; cada um ganhou o seu limite econômico (`docs/decisoes.md`). **Estado:** feita (16/11).
- **I-193 · O teto do mercado de um dono (decisão do dono).** 43% do PIB deixa uma família paciente chegar a 1 PIB; uns 10% deixariam perto de 0,2 PIB, mudando o jogo de quem é trilionário. **Estado:** aberta, esperando o dono.
- **I-191 · O que a bancada mostrou e fica para depois.** (a) As dinastias acumulam imóveis: passam de 26 num ano só depois de dezenas de gerações (o save continua abaixo de 1 MB na mediana, mas a lista cresce); (b) o conteúdo não tem nada acima de R$ 1 trilhão (A-04 da etapa 01): com o país limitado, a maior fortuna da bancada ficou perto de 1 PIB num ano (I-193), e o jogo do fim (I-192 em diante) precisa de histórias para esse patamar; (c) a convergência faz a média do crescimento de uma vida inteira ficar perto de zero depois de 2300, com recessões de vidas inteiras quando as políticas pioram muito; medir se isso cansa quem joga dinastias longas; (d) o explorador da bancada (a etapa da rede neural). **Estado:** aberta.

### O observatório de jogadores (Etapa 03, 17/11): I-194 a I-200

- **Pedido do dono (17/11):** um sistema de observação que entenda como diferentes perfis usam o jogo (os que acumulam fortunas, constroem conglomerados, controlam o poder, exploram mercados, fazem dinastias, acham estratégias dominantes, esgotam a progressão, acham incoerências), local, sem servidor, sem dados inventados, e sem mudar a simulação. Relatório: `docs/relatorio-etapa-03.md`.
- **I-194 · O observador que só lê.** Cada comando de quem joga (o mesmo `aplicarComando` da gravação) é observado antes e depois: as opções que estavam na mesa (e as indisponíveis, com o motivo), a escolhida, o que mudou (patrimônio, felicidade, influência, as entradas do livro e os sistemas que elas mexeram) e, a cada ano, a foto da vida e do mundo. Nada entra no estado nem no save. **Estado:** feita (etapa 03, 17/11).
- **I-195 · Os perfis que emergem.** Dez perfis (empreendedor, investidor, industrialista, estrategista político, construtor de dinastias, acumulador, filantropo, explorador, generalista, sobrevivência), cada um com uma probabilidade própria, várias ao mesmo tempo, em janelas de dez anos (o perfil muda com a vida), com o porquê. **Estado:** feita (etapa 03, 17/11).
- **I-196 · O observatório dos extremos.** Riqueza por percentil e por fração do PIB, o grupo no PIB, a holding e as subsidiárias, a fortuna que atravessa gerações, a concentração de mercado, o poder político, a dinastia longa e quem já usou quase todos os sistemas, sempre por medidas relativas. **Estado:** feita (etapa 03, 17/11).
- **I-197 · O indicador de saturação.** O mundo ainda oferece algo do tamanho de quem joga? Pelo que poderia acontecer (os storylets elegíveis e o impacto deles diante do patrimônio), não pelo que apareceu: oportunidades de escala, onde aplicar o dinheiro, concorrentes do tamanho, objetivos abertos, repetição, consequência das decisões, o salário que ainda pesa. **Estado:** feita (etapa 03, 17/11).
- **I-198 · O relatório de inteligência.** `npm run observatorio`: robôs comuns, extremos e dinastias da bancada observados, e o relatório (`docs/observatorio.md`) com comportamentos, estratégias dominantes, sistemas usados e esquecidos, gargalos, incoerências, conteúdo que falta, anomalias e oportunidades; cada item com evidência, exemplo reproduzível, confiança, e fato separado de hipótese. Os robôs são rotulados como robôs. **Estado:** feita (etapa 03, 17/11).
- **I-199 · A observação de quem joga, no aparelho.** Ligada no menu (com chave), guardada à parte do save, refeita pela gravação quando a vida acaba; o menu mostra o jeito de jogar e deixa exportar (por vontade de quem joga) e apagar. Nada sai do aparelho sozinho. **Estado:** feita (etapa 03, 17/11).
- **I-200 · A análise agregada (preparada, não feita).** O formato exportado tem versão, origem (jogador ou robô) e nenhum nome; o relatório lê um arquivo exportado (`--arquivo`). Juntar arquivos de várias pessoas é para depois, com dados que existam. **Estado:** preparada (o formato e a leitura do arquivo); a análise agregada não foi feita.

### I-201 · A sorte grande e o efeito borboleta (S4, 14/12/2026)

A próxima volta do loop junta a chance ligada ao sonho (I-143) ao pedido do dono sobre Fortuna & Virtú. A chance depende do que já se construiu. Quem entra no ar escolhe o que fazer com a exposição e pode ter que responder pela escolha anos depois. O cartão permite seguir os elos registrados entre uma decisão e seu desfecho.

A chance sozinha pontuava pouco em consequência. Com a volta da promessa ou de quem ganhou espaço, ganha em decisão, história, interação e rejogabilidade. O menu e o cartão aproveitam o livro da partida, inclusive nos saves antigos. O túnel mede o limite de uma oportunidade por vida, a origem das voltas e a cobertura das histórias. Feita no S4.

### I-202 · A cantiga e o bolo de sábado (S5, 14/12/2026)

Quando chega um neto, quem deu a notícia já tem uma criança. Em cem famílias de teste com o mesmo intervalo de nove anos até a herança, 39 perderam a criança e 55 trocaram a idade dela. Só seis continuaram como a história contava.

Guardar o ano e o tipo de cuidado no filho certo. Na geração seguinte, a criança pode puxar uma cantiga de ninar ou perguntar quanto de farinha vai no bolo de sábado. A família escolhe o que fica em casa e o que ensina a outras pessoas. A ideia ganha em consequência, decisão, interação, história e reuso. A data muda as despesas e a agenda da família. O livro, os vínculos e a agenda já existem. Feita no S5.

### I-203 · De quem é a receita? (S6, 14/12/2026)

No S5 a criança só pode ensinar se o adulto tiver levado a lembrança ao bairro. E o botão de passar tempo com um filho só enxerga o primeiro. Dar espaço a cada filho para decidir se quer aprender e o que fará com uma receita. A relação pesa no convite, o traço pesa na iniciativa e o adulto pode ajudar ou tomar o crédito. A mágoa pode voltar quando chegar a hora de dar o nome a quem trabalhou.

A cozinha serve de encontro entre família, dinheiro, confiança e história. Uma ação que o jogador pode procurar, duas iniciativas diferentes e uma consequência anos depois. O teste precisa comparar irmãos na mesma casa, acompanhar o pagamento de uma compra nos dois bolsos e conferir a autoria da lembrança. Feita no S6.

## Índice

| Id | Ideia | Fase | Prioridade | Estado |
|---|---|---|---|---|
| I-01 | Contas com contrapartida e o extrato do ano | 1 | Alta | feita (fatia 1.1) |
| I-02 | Dívida e financiamento como contrato | 1 | Alta | feita (fatia 1.2, 12/10) |
| I-03 | O ano em etapas declaradas | 1 | Alta | feita (fatia 1.3) |
| I-04 | Livro compacto (anos antigos em resumo) | 1 | Alta | reavaliada: adiada com números (fatia 1.3) |
| I-05 | Identidade de pessoas e relações como arestas | 1 | Alta | feita: vários filhos (fatia 1.4a) e a identidade de pessoas, com quem ocupou cada papel (Ω1); as relações entre as outras pessoas, não |
| I-06 | Causa com contribuição e explicação incompleta | 1 | Média | proposta |
| I-07 | Comparar cenários ("e se") | 1 | Baixa | proposta |
| I-08 | Túnel mais barato (CPU por vida) | 1 | Alta | feita no critério (fatia 1.3); o próximo ganho é indexar os storylets |
| I-10 | Gestor de patrimônio com mandato | 2 | Alta | proposta |
| I-11 | Caixa da empresa e lucro com origem | 2 | Alta | feita (bloco H, I-132) |
| I-12 | Diretor executivo e conselho que propõem | 2 | Média | proposta |
| I-13 | Holding familiar | 2 | Alta | proposta (estava no roteiro) |
| I-14 | Family office e fundos privados | 2 | Média | proposta |
| I-15 | Fundação com orçamento próprio | 2 | Média | proposta |
| I-16 | Concierge e gestão do estilo de vida | 2 | Média | proposta |
| I-17 | Contrato de serviço genérico | 2 | Alta | proposta |
| I-18 | Sucessão por instrumentos (doação em vida, truste, holding) | 2 | Média | em parte: a doação em vida (I-507) |
| I-20 | Países reais como condição inicial | 3 | Alta | proposta (decisão do dono) |
| I-21 | Nível de detalhe do mundo | 3 | Alta | proposta |
| I-22 | Mapa navegável | 3 | Média | proposta |
| I-23 | Morar em outro país: residência, visto e cidadania | 3 | Alta | feita (28/12) |
| I-24 | Reconhecimento limitado e territórios disputados | 3 | Baixa | proposta |
| I-25 | Mudar de cidade no Brasil | 3 | Média | feita (28/12) |
| I-30 | Banco como entidade (crédito e criação de dinheiro) | 4 | Alta | proposta |
| I-31 | Tesouro: o orçamento do Estado em reais | 4 | Alta | parcial (bloco B): a dívida em reais e quem empresta |
| I-32 | Banco central e política monetária | 4 | Média | proposta |
| I-33 | Moedas por país, regime cambial e moeda de reserva | 4 | Média | proposta |
| I-34 | Dívida soberana com credores, calote e contágio | 4 | Alta | feita em parte (bloco B, 25/10): o título de quem joga e o calote; faltam a empresa e o contágio |
| I-35 | Falência, reestruturação e intervenção | 4 | Média | parcial (bloco H): a falência da empresa por causa (dois anos no vermelho sem caixa); reestruturação e intervenção, não |
| I-36 | Setor privado agregado por país | 4 | Média | proposta |
| I-40 | Poderes separados | 5 | Alta | proposta |
| I-41 | Monarquia institucional e Casa Real | 5 | Alta | feita em parte (bloco C, 26/10): a renda da coroa tem forma e regra; falta a legitimidade à parte (I-42) |
| I-42 | Indicadores separados de poder, riqueza, prestígio e legitimidade | 5 | Média | proposta |
| I-43 | Criar um Estado | 5 | Média | começada (bloco C, 26/10): a ilha com população, PIB e imposto |
| I-44 | Formas de Estado e de governo | 5 | Média | proposta |
| I-50 | Tratados como objetos | 6 | Média | proposta |
| I-51 | Alianças e blocos econômicos | 6 | Média | proposta |
| I-52 | Instituições multilaterais | 6 | Média | proposta |
| I-53 | Poder nacional por dimensões | 6 | Média | proposta |
| I-54 | Pesquisa e tecnologia como estoque | 6 | Média | feita em parte (bloco D, 26/10): o investimento vira estoque e o estoque vira produtividade, com causa no livro; faltam a pesquisa das empresas e o setor privado (I-36) |
| I-60 | Forças armadas como capacidade | 7 | Média | feita (bloco E, 26/10): a capacidade com custo, a política e os sistemas de armamento |
| I-61 | Guerra como processo com custos | 7 | Média | parte feita (bloco E, 26/10): o começo, os anos de guerra e o fim (vitória, derrota ou cessar-fogo); a ocupação e a reconstrução ficam |
| I-62 | Coerção econômica além da sanção | 7 | Baixa | proposta |
| I-63 | Espionagem, influência, ciber e guerra híbrida | 7 | Baixa | proposta |
| I-64 | Mudança de fronteira e suas consequências | 7 | Baixa | proposta |
| I-70 | Demografia por coortes | 8 | Média | parcial: a população como número (bloco A); faltam as coortes |
| I-71 | Religião e cultura como distribuições que mudam | 8 | Baixa | proposta |
| I-72 | Movimentos sociais e ideologias | 8 | Baixa | proposta |
| I-73 | Projetos de sociedade (utopia, distopia, ultrarquia, distrarquia) | 8 | Baixa | proposta |
| I-80 | Histórico de indicadores na interface | 9 | Média | proposta |
| I-81 | Alertas e decisões pendentes num lugar só | 9 | Média | proposta |
| I-82 | Relatórios dos agentes | 9 | Média | proposta |
| I-83 | Orçamento de CPU e de save por módulo no túnel | 9 | Alta | parcial (fatia 1.3) |
| I-84 | Interface sem regra copiada do motor | 9 | Média | proposta (auditoria de 11/10) |
| I-90 | Crime com consequência | — | Baixa | proposta (roteiro) |
| I-91 | Velhice com mais escolhas | — | Baixa | feita (28/12) |
| I-92 | Setores por UF | — | Baixa | proposta (roteiro) |
| I-93 | Famílias artística e com doença hereditária | — | Baixa | proposta (roteiro) |
| I-94 | Narradores | — | Baixa | proposta (roteiro) |
| I-95 | A imagem pública esmaece sem cargo | — | Baixa | proposta (auditoria de 11/10) |
| I-96 | O país em números: PIB, população, PIB per capita, Gini e IDH | — | Alta | feita (bloco A, 19/10) |
| I-97 | A cara nova: tema noite e ouro, retrato, cartões de indicadores e de dinheiro, verbos com ícone, botão dourado, marcos em destaque | — | Alta | feita (bloco V1, 19/10) |
| I-98 | De que é feito o patrimônio: a rosca na folha Dinheiro | — | Média | proposta (bloco V1) |
| I-99 | Escolher o tema (claro, escuro, o do celular) dentro do jogo | — | Baixa | proposta (bloco V1) |
| I-100 | O ícone do app Android na cor nova | — | Baixa | proposta (bloco V1) |
| I-106 | A sucessão que passa (a coroa, o regime e a ilha) | 5 | Alta | feito (bloco F) |
| I-107 | Tomar o poder: o golpe, o autogolpe e o governo vitalício | 5 | Alta | feito (bloco F) |
| I-108 | Governar o que você fundou (a ilha e a cidade) | 5 | Alta | em parte (bloco F; o resto no F2) |
| I-109 | O Estado financiado por quem joga | 4 | Média | proposta (bloco G) |
| I-110 | Os impostos um por um | 5 | Alta | proposta (bloco G) |
| I-111 | A empresa de verdade: caixa, pesquisa, fábricas e lojas | 2 | Alta | proposta (bloco H) |
| I-112 | O dinheiro que rende: bens que produzem, créditos que se compram | 2 | Alta | proposta (bloco I) |
| I-113 | Filhos quando quiser | — | Alta | proposta (bloco K) |
| I-114 | A vida longa: a ciência contra a morte | 8 | Média | proposta (bloco J) |
| I-115 | A progressão civilizatória | 8 | Média | proposta (bloco M) |
| I-116 | O sistema acadêmico completo | — | Média | proposta (bloco L) |
| I-117 | Carreiras completas e mais profissões | — | Média | proposta (bloco L) |
| I-118 | O mapa-múndi e os países de verdade | 3 | Média | proposta (bloco O, decisão do dono) |
| I-119 | Os gráficos da vida e do país | 9 | Média | proposta (bloco P) |
| I-120 | O texto revisado: a gramática do conteúdo inteiro | 9 | Alta | proposta (correção C4) |
| I-121 | NPCs com objetivos próprios | 9 | Média | proposta |
| I-122 | Descobrir o que não se sabia que existia | 9 | Média | proposta |
| I-123 | Os verbos sociais: pedir, oferecer, propor, cobrar, contar, apresentar | Ω | Alta | feita (Ω2) |
| I-130 | O namoro que esfria e o ex que continua | Ω | Alta | feita (Ω1) |
| I-131 | Os irmãos com vida própria | Ω | Alta | feita (Ω1) |
| I-124 | Os projetos: o que o jogador quer, com etapas de verdade | Ω | Alta | feita (Ω3) |
| I-125 | Os segredos: quem sabe o quê | Ω | Alta | feita (Ω4, 01/11) |
| I-126 | A peneira: os capítulos da vida reconhecidos no livro | Ω | Alta | proposta (Ω5) |
| I-127 | O caminho não tomado | Ω | Alta | feita (Ω5, 01/11) |
| I-128 | O ritmo e o apoio às histórias | Ω | Média | feita (Ω6, 01/11) |
| I-129 | A diversidade pela estrutura causal | Ω | Média | feita (Ω6, 01/11) |
| I-165 | A interface do grupo em camadas | CV | Alta | feita (11/11): a estrutura (a árvore, a consolidada, o PIB) e, em cada empresa, as unidades, o mercado, o produto e a mídia, e quem decide (`src/ui/Grupo.tsx`) |
| I-164 | O poder de mercado e o Cade | CV | Alta | feita (11/11): o HHI de antes e de depois decide a compra; a investigação da guerra de preços de quem domina, não |
| I-163 | A governança: a autonomia e o mandato do conselho | CV | Alta | feita (11/11): a autonomia, o mandato e o ano dos conselhos; os executivos com nome, não |
| I-162 | A mídia que vende audiência e o marketing do grupo | CV | Alta | feita (11/11): a audiência, a campanha de caixa para caixa e a consolidação; a programação e as emissoras como unidades próprias, não |
| I-161 | As contas nacionais pelo valor adicionado | CV | Alta | feita (11/11): o valor adicionado, o peso no PIB e o crescimento que ele puxa |
| I-160 | O produto com ciclo de vida | CV | Média | feita (11/11): uma linha por pessoa jurídica, que envelhece e se troca; vários produtos na mesma empresa, não |
| I-159 | As concorrentes de verdade e o mercado que soma 100% | CV | Alta | feita (11/11) |
| I-158 | As unidades operacionais | CV | Alta | feita (11/11): o estoque, não |
| I-157 | Sem dupla contagem: o valor de cada empresa sozinha | CV | Alta | feita (11/11) |
| I-156 | A empresa como pessoa jurídica: o número, a dona, a sócia e a holding | CV | Alta | feita (11/11) |
| I-143 | O sonho que passa adiante | S3 | Alta | feita (bloco S3, 07/11) |
| I-142 | O segundo ato: o dia do sonho, o "e agora?" e os sonhos da segunda metade | S2 | Alta | feita (bloco S2, 04/11) |
| I-141 | O sonho: o que você quer da vida, com cenas e um fim | S1 | Alta | feita (bloco S1, 03/11) |
| I-140 | A bolsa de verdade: emitir, recomprar, a oferta hostil e o controle em jogo | H7 | Alta | feita (bloco H7, 03/11) |
| I-139 | O capitalismo com rosto: a rival com dono, o que ela faz e o gestor que propõe | H6 | Alta | feita (bloco H6, 02/11) |
| I-138 | A influência que se sente: três esferas e as conquistas | ★ | Alta | feita (bloco ★, 02/11) |
| I-137 | O capitalismo integrado: fornecedor, trabalhador e governo na conta da empresa | H | Alta | feita (bloco H5, 02/11) |
| I-136 | Comprar no tempo certo e ler o ciclo antes dele chegar | H | Alta | feita (bloco H4, 02/11) |
| I-135 | Os mercados de cada setor: o ciclo de oferta e preço | H | Alta | feita (bloco H3, 02/11) |
| I-134 | A concorrência que reage e o banco da empresa | H | Alta | feita (bloco H2, 02/11) |
| I-133 | O dinheiro existe: contas com saldo, partidas dobradas, crédito, emissão e imposto inflacionário | $ | Alta | feita (bloco $, 02/11) |
| I-132 | O negócio de verdade: caixa, produto, mercado e o mundo que reage | H | Alta | feita (bloco H, 01/11): o caixa, a demanda, a capacidade, o preço, a qualidade, a marca, as verbas, o salário, os dividendos, a exportação, a falência por causa, os empregos, o imposto, a mídia e o aluguel; o crédito da empresa e o lobby, não |

(os blocos de cada ideia vêm na versão final)

## Fase 1 — o livro e as contas

### I-01 · Contas com contrapartida e o extrato do ano
- **Problema:** 86,6% das entradas do livro que mexem em dinheiro criam ou destroem dinheiro: o salário, o aluguel e o rendimento aparecem do nada, e a compra, a manutenção e a jogada somem (sonda de 450 vidas, `docs/auditoria-universo.md`). Sem contrapartida não existe credor para a dívida, orçamento para o governo, taxa para o gestor nem caixa para a empresa.
- **Módulos:** 3, 4, 13.
- **Depende de:** nada.
- **Custo:**
  - implementação: M;
  - simulação: mais mudanças no livro (medir; aceitação até +10% de CPU e de save).
- **Consome:** nada novo. As contas de fora (`mercado`, `tesouro`, `banco` e `parentes`) são contrapartes no livro, não estado.
- **Efeitos causais:**
  - o salário sai do mercado ou do tesouro;
  - o imposto vai para o tesouro;
  - o juro vai para o banco.
  O extrato do ano mostra para onde foi cada real.
- **Riscos:**
  - mudar números por causa da ordem das somas. Por isso a aritmética do estado fica igual e só a anotação no livro muda;
  - quebrar o fechamento do livro.
- **Aceitação:**
  - conservação entrada por entrada: a soma do dinheiro de todas as contas só muda por reavaliação ou por emissão registrada;
  - 0% de entradas com dinheiro sem contraparte em 10.000 vidas;
  - `docs/metricas.md` igual ao de antes, fora as linhas novas;
  - o extrato na folha Dinheiro.
- **Prioridade:** Alta · Fase 1 (fatia 1.1).
- **Estado:** feita (fatia 1.1, 12/10). O livro guarda a contraparte (`Mudanca.p`); `contas.ts` confere e faz o extrato. O túnel conta 0 problemas, e as métricas das vidas saíram iguais.

### I-02 · Dívida e financiamento como contrato
- **Problema:**
  - a dívida é um número só em quem joga (`eu.divida`);
  - o cheque especial nasce sozinho quando o dinheiro fica negativo (`economia.ts › acertarCaixa`) e é pago sozinho quando sobra dinheiro;
  - não existem credor, prazo, parcela, atraso nem inadimplência.
- **Módulos:** 3, 4, 5, 13.
- **Depende de:** I-01.
- **Custo:**
  - implementação: M;
  - simulação: baixo (poucos contratos por vida).
- **Consome:** o crédito do banco: limite pela renda, como hoje, e mais tarde pelo capital do banco (I-30).
- **Efeitos causais:**
  - parcela atrasada leva a juro de mora, nome sujo e limite menor;
  - garantia executada leva à perda do bem;
  - renegociação é uma decisão.
  `eu.divida` vira um campo derivado (a soma dos saldos), para o conteúdo continuar valendo.
- **Riscos:**
  - mudar a distribuição de patrimônio;
  - storylets que escrevem `divida` precisam virar contratos: o efeito `divida` cria um contrato com o banco.
- **Aceitação:**
  - todo saldo devedor tem um credor;
  - a soma do que se deve é igual à soma do que se tem a receber;
  - juros, pagamentos, atrasos e inadimplência testados;
  - o túnel sem estratégia dominante.
- **Prioridade:** Alta · Fase 1 (fatia 1.2).
- **Estado:** feita (fatia 1.2, 12/10).
  - Toda dívida é um contrato com o banco (`contratos.ts`, `dividas.ts`): cheque especial, empréstimo, financiamento com garantia e acordo.
  - O atraso suja o nome; o financiamento atrasado vai a leilão; a dívida caduca em cinco anos; renegociar é decisão.
  - O túnel confere, em toda entrada, que o que se deve é o que o banco tem a receber.

### I-03 · O ano em etapas declaradas
- **Problema:**
  - a ordem do ano está só no código de `vida.ts › avancarAno`;
  - uma etapa pode ler o que outra escreveu no mesmo ano sem que ninguém declare;
  - o túnel custa 88 ms por vida, e o perfil não tem um gargalo só.
- **Módulos:** 1, 12.
- **Depende de:** nada; fica mais fácil depois de I-01.
- **Custo:**
  - implementação: M;
  - simulação: neutra, ou ganho, se as etapas puderem pular quem não muda.
- **Consome:** nada.
- **Efeitos causais:** a ordem passa a ser dado: "a economia do ano lê o crescimento deste ano, que a diplomacia escreveu antes".
- **Riscos:** mudar a ordem muda as vidas. A primeira versão só declara a ordem atual, sem mudá-la.
- **Aceitação:** a lista de etapas com leituras e escritas, e um teste que falha se uma etapa escreve o que não declarou.
- **Prioridade:** Alta · Fase 1 (fatia 1.3).
- **Estado:** feita (fatia 1.3, 18/10).
  - `manifesto.ts › ETAPAS_DO_ANO`: as 19 etapas do ano, na ordem, cada uma com o que lê e escreve (o estado, a agenda e o que passa entre as etapas). `vida.ts` roda a lista.
  - `test/ano.test.ts` joga vidas com um gravador e falha se uma etapa lê ou escreve o que não declarou.
  - `dependenciasDoAno` tira das declarações o que cada etapa lê deste ano e do ano passado; o túnel mostra a tabela.
  - A ordem não mudou: as vidas são as mesmas.

### I-04 · Livro compacto
- **Problema:**
  - o save tem 275 KB por vida na mediana (447 KB no máximo), quase tudo o livro;
  - dinastias e um mundo maior multiplicam isso, e o localStorage tem uns 5 MB.
- **Módulos:** 3, 12, 13.
- **Depende de:** I-03, para saber o que é resumível.
- **Custo:**
  - implementação: M;
  - simulação: menos memória.
- **Consome:** nada.
- **Efeitos causais:** nenhum. As causas antigas continuam apontáveis: a entrada vira resumo, mas guarda o id e o texto.
- **Riscos:**
  - perder o porquê de um acontecimento antigo;
  - quebrar o teste de fechamento. O resumo guarda o saldo de abertura.
- **Aceitação:**
  - o save de uma dinastia de 5 gerações abaixo de 1 MB;
  - os pontos de virada iguais antes e depois de compactar.
- **Prioridade:** Alta · Fase 1.
- **Estado:** reavaliada e adiada (fatia 1.3, 18/10). Os números do túnel (`docs/metricas.md` › O ano em etapas):
  - o maior save de uma vida fica bem abaixo de 1 MB, e a vida de quem herda começa um livro novo, então uma dinastia não acumula;
  - o que mais pesa no livro é o mundo: o país, o exterior e o mercado anotam todo ano as estatísticas que andaram.
  - Volta quando o mundo crescer (países reais, I-20) ou o save passar de 1 MB. O primeiro alvo é guardar as estatísticas do mundo como série por ano, não como mudanças de quem joga.

### I-05 · Identidade de pessoas e relações como arestas
- **Problema:**
  - o papel é a pessoa: um segundo amor apaga o primeiro;
  - há um filho só;
  - personagens não se relacionam entre si (auditoria de 11/10).
  Agentes, sucessão e sociedade precisam de pessoas com id estável.
- **Módulos:** 2, 11.
- **Depende de:** nada; precisa de migração de save.
- **Custo:**
  - implementação: G;
  - simulação: médio (mais pessoas por vida, com nível de detalhe).
- **Consome:** atenção do diretor: mais personagens disputam o ano.
- **Efeitos causais:**
  - vários filhos dividem a herança de verdade;
  - o ex continua existindo;
  - o gestor e o diretor executivo são pessoas.
- **Riscos:**
  - os caminhos `amor.x` e `filho.x` do conteúdo precisam continuar valendo: o papel aponta para a pessoa;
  - o save precisa migrar.
- **Aceitação:**
  - vários filhos;
  - o texto antigo mantém o nome certo;
  - o livro fecha para toda pessoa;
  - o save antigo migra.
- **Prioridade:** Alta · Fase 1 (fatia 1.4).
- **Estado:** parcial (fatia 1.4a, 19/10).
  - Feito: até quatro filhos com id estável (`filho`, `filho2`…); o conteúdo de "filho" vale para cada um; a herança se divide entre os filhos vivos, e o testamento escolhe quem continua; o save antigo migra.
  - Falta (1.4b): o ex que continua existindo (o papel `amor` ainda troca de pessoa) e as relações entre os personagens.

### I-06 · Causa com contribuição e explicação incompleta
- **Problema:**
  - a causa de hoje é a proveniência: que qualidade habilitou o storylet;
  - números que mudam pela regra do ano (o salário, a inflação) não dizem quanto veio de cada causa;
  - o jogo não diz quando não sabe.
- **Módulos:** 12, 13.
- **Depende de:** I-03.
- **Custo:**
  - implementação: G;
  - simulação: médio (guardar contribuições).
- **Consome:** nada.
- **Efeitos causais:** "o salário caiu 8%: 5 pontos pela recessão, 3 pela tarifa", e "outras causas: não rastreadas".
- **Riscos:** custo de CPU e de save.
- **Aceitação:** a soma das contribuições é igual à variação; a interface mostra a parte não explicada.
- **Prioridade:** Média · Fase 1.
- **Estado:** proposta.

### I-07 · Comparar cenários ("e se")
- **Problema:** a missão pede comparar cenários. O motor determinístico já permite: a mesma semente com uma decisão diferente.
- **Módulos:** 1, 12, 13.
- **Depende de:** I-03.
- **Custo:**
  - implementação: M;
  - simulação: alto quando se usa, porque roda a vida de novo.
- **Consome:** CPU do aparelho.
- **Efeitos causais:** mostra o efeito de uma decisão isolada.
- **Riscos:** o jogador passar a otimizar em vez de viver. Fica só no cartão final, ou no laboratório.
- **Aceitação:** a mesma semente e a mesma decisão reproduzem a vida; uma decisão trocada mostra a diferença.
- **Prioridade:** Baixa · Fase 1.
- **Estado:** proposta.

### I-08 · Túnel mais barato
- **Problema:** 88 ms por vida contra a meta de 30 ms. Cada fase nova soma custo.
- **Módulos:** 1, 9 (contínuo).
- **Depende de:** I-03.
- **Custo:**
  - implementação: M;
  - simulação: é o próprio ganho.
- **Consome:** nada.
- **Efeitos causais:** nenhum.
- **Riscos:** otimização que muda resultado. O `docs/metricas.md` tem de sair igual.
- **Aceitação:** CPU por vida abaixo de 50 ms, com as mesmas métricas.
- **Prioridade:** Alta · Fase 1.
- **Estado:** feita no critério (fatia 1.3, 18/10).
  - O diretor calcula as causas só do storylet sorteado, e os robôs listam as ações uma vez: −12% de CPU, sem mudar nenhuma vida (48 ms por vida na amostra isolada do túnel).
  - O túnel roda um trabalhador por núcleo: 687 s → 199 s nas 10.000 vidas, com o mesmo relatório.
  - O resto está na avaliação das condições de centenas de storylets por ano (o diretor e as iniciativas, um terço da CPU). Indexar os storylets pelas qualidades que exigem é o próximo passo.

## Fase 2 — patrimônio, empresas e agentes

### I-10 · Gestor de patrimônio com mandato
- **Problema:** quem tem fortuna administra tudo à mão. O jogador faz 453 toques por vida, perto do teto de 480. A missão pede delegar com limites.
- **Módulos:** 11, 5, 3, 13.
- **Depende de:** I-01 e I-17; I-05 para que o gestor seja uma pessoa.
- **Custo:**
  - implementação: G;
  - simulação: baixo (o gestor decide uma vez por ano, com as operações que já existem).
- **Consome:** a taxa do contrato (paga ao gestor, com contrapartida) e o capital sob gestão.
- **Efeitos causais:**
  - o gestor aplica, resgata e rebalanceia dentro do mandato: perfil, limites, liquidez mínima e o que não pode tocar;
  - nos níveis assistido, delegado, autônomo e estratégico, ele recomenda, executa e reporta;
  - um gestor ruim custa caro.
- **Riscos:** o gestor virar a estratégia dominante. O túnel compara quem delega com quem não delega.
- **Aceitação:**
  - nenhuma operação fora do mandato (teste);
  - relatório anual;
  - os toques por vida caem;
  - nenhuma estratégia domina.
- **Prioridade:** Alta · Fase 2 (fatia 2.1).
- **Estado:** proposta.

### I-11 · Caixa da empresa e lucro com origem
- **Problema:**
  - a empresa é um valor;
  - o lucro e a retirada saem do nada;
  - o dinheiro da empresa e o de quem joga não se separam, porque não existe dinheiro da empresa.
- **Módulos:** 5, 3, 4.
- **Depende de:** I-01.
- **Custo:**
  - implementação: G;
  - simulação: baixo.
- **Consome:** o caixa da empresa, que paga salários, investe e distribui.
- **Efeitos causais:**
  - receita do mercado, custos para o mercado e imposto para o tesouro;
  - o lucro retido vira investimento (o valor cresce) por decisão;
  - a retirada sai do caixa;
  - sem caixa, não há retirada.
- **Riscos:** mudar a curva de crescimento das empresas e os portões de bilionário e de quebra.
- **Aceitação:**
  - a empresa tem balanço (caixa, valor, dívida) que fecha;
  - os portões de quebra e de bilionário dentro da faixa.
- **Prioridade:** Alta · Fase 2 (fatia 2.2).
- **Estado:** proposta.

### I-12 · Diretor executivo e conselho que propõem
- **Problema:**
  - a mesa de quem manda (`empresa.dependencia`) mede quanto a empresa precisa do dono, mas ninguém propõe nada;
  - a missão pede propostas com capital, custos, prazo, fluxo de caixa, retorno, riscos, cenários adversos e critérios de avaliação.
- **Módulos:** 11, 5.
- **Depende de:** I-10, I-11 e I-05.
- **Custo:**
  - implementação: G;
  - simulação: médio.
- **Consome:** o caixa da empresa e a atenção de quem joga (uma decisão pendente por proposta).
- **Efeitos causais:**
  - proposta aprovada vira projeto com prazo;
  - o resultado é avaliado contra o que foi prometido;
  - o diretor ganha ou perde a confiança do conselho.
- **Riscos:** tela de gestão. A proposta chega como cartão de decisão, uma por vez.
- **Aceitação:**
  - nenhuma proposta acima da autoridade do diretor é executada sem aprovação (teste);
  - a promessa e o realizado ficam no livro.
- **Prioridade:** Média · Fase 2.
- **Estado:** proposta.

### I-13 · Holding familiar
- **Problema:** a herança racha a empresa e paga imposto em cada geração. Estava como próximo incremento no roteiro.
- **Módulos:** 5, 3, 2.
- **Depende de:** I-01 e I-11.
- **Custo:**
  - implementação: M;
  - simulação: baixo.
- **Consome:** o custo de manter (contador, advogado) e a liquidez travada.
- **Efeitos causais:**
  - a holding passa inteira ao herdeiro, sem partilha;
  - o imposto muda;
  - tirar dinheiro dela tem regra.
- **Riscos:** piorar o portão da herança. A correlação entre gerações já está em 0,81, acima do teto de 0,8. A holding pode ter custo e risco que compensem.
- **Aceitação:** a herança pela holding testada, e o Spearman entre gerações dentro da faixa.
- **Prioridade:** Alta · Fase 2 (fatia 2.3).
- **Estado:** proposta.

### I-14 · Family office e fundos privados
- **Problema:** grandes fortunas têm estrutura própria de gestão e investimento, separada da pessoa.
- **Módulos:** 5, 11, 3.
- **Depende de:** I-10 e I-13.
- **Custo:**
  - implementação: G;
  - simulação: baixo.
- **Consome:** o custo fixo anual e os gestores contratados.
- **Efeitos causais:** o family office contrata gestores e fundos, consolida o relatório e cuida da sucessão.
- **Riscos:** virar uma tela de gestão.
- **Aceitação:** as contas do family office separadas das da pessoa, e o relatório anual.
- **Prioridade:** Média · Fase 2.
- **Estado:** proposta.

### I-15 · Fundação com orçamento próprio
- **Problema:** a jogada "fundação" só desconta dinheiro e grava uma marca. A fundação não tem caixa, mandato nem resultado medido.
- **Módulos:** 5, 3, 11.
- **Depende de:** I-01; melhor com I-10.
- **Custo:**
  - implementação: M;
  - simulação: baixo.
- **Consome:** o patrimônio doado, que fica na fundação, rende e paga os programas.
- **Efeitos causais:**
  - os programas mudam estatísticas locais (escola, saúde) na proporção do dinheiro, com atraso;
  - a fundação sobrevive a quem a criou.
- **Riscos:** criar um atalho para mudar o país. O efeito tem tamanho, proporcional ao orçamento do país.
- **Aceitação:** a fundação tem balanço; o efeito tem causa e tamanho; um teste de proporcionalidade.
- **Prioridade:** Média · Fase 2.
- **Estado:** proposta.

### I-16 · Concierge e gestão do estilo de vida
- **Problema:** a missão pede contratar uma empresa que organize a vida pessoal. Ela recebe um objetivo, consulta preferências, avalia recursos, planeja, contrata, executa, pede aprovação, registra e oferece alternativas.
- **Módulos:** 11, 5, 3, 13.
- **Depende de:** I-17, I-10 e I-01.
- **Custo:**
  - implementação: G;
  - simulação: baixo.
- **Consome:** a mensalidade, o orçamento autorizado e a disponibilidade de fornecedores (pode faltar).
- **Efeitos causais:**
  - a viagem, a casa e o evento acontecem com custo e resultado concretos (felicidade, vínculo, imagem);
  - erros, atrasos e conflitos são possíveis.
- **Riscos:** virar diálogo sem efeito. Todo pedido termina em mudança de estado, ou em "não deu, e por quê".
- **Aceitação:** um objetivo vira plano, contratos e entradas no livro; acima do limite, pede aprovação (teste).
- **Prioridade:** Média · Fase 2 (fatia 2.4).
- **Estado:** proposta.

### I-17 · Contrato de serviço genérico
- **Problema:** gestor, concierge, contador e advogado precisam do mesmo formato: custo, remuneração, escopo, autonomia, limites, indicadores e encerramento.
- **Módulos:** 3, 11.
- **Depende de:** I-01.
- **Custo:**
  - implementação: M;
  - simulação: baixo.
- **Consome:** a remuneração paga, com contrapartida.
- **Efeitos causais:** o desempenho medido contra os indicadores leva à renovação ou ao encerramento.
- **Riscos:** nenhum além do custo.
- **Aceitação:** o contrato tem partes, termos e histórico; o encerramento tem regra; testes.
- **Prioridade:** Alta · Fase 2.
- **Estado:** proposta.

### I-18 · Sucessão por instrumentos
- **Problema:** hoje a sucessão é a partilha da lei ou o testamento (`herdeiro.ts`). A missão pede patrimônio familiar e sucessão planejada.
- **Módulos:** 5, 2, 3.
- **Depende de:** I-13 e I-05.
- **Custo:**
  - implementação: M;
  - simulação: baixo.
- **Consome:** impostos e custos de cada instrumento.
- **Efeitos causais:** doação em vida, usufruto e cláusulas de truste mudam quem decide, quanto se paga e o que racha.
- **Riscos:** o portão da herança.
- **Aceitação:** cada instrumento testado na partilha.
- **Prioridade:** Média · Fase 2.
- **Estado:** proposta.


### I-111 · A empresa de verdade: caixa, pesquisa, fábricas e lojas
- **Problema:** o dono: "as empresas não têm caixa nem expansão física", "não podem investir em pesquisa e desenvolvimento para se tornarem competitivas", "um simulador de empresas completo". Hoje, a empresa é um valor que cresce com a tração, e o lucro vira retirada ou crescimento.
- **Módulos:** 5, 4, 3.
- **Depende de:** I-11.
- **Custo:** GG (em partes).
- **Consome:** o caixa da empresa, o tempo de quem manda e o mercado do setor.
- **Efeitos causais:**
  - o caixa: o lucro entra no caixa; dele saem a retirada, o investimento, a pesquisa e a compra de título; sem caixa, a empresa toma empréstimo ou quebra;
  - a pesquisa e desenvolvimento: o caixa vira tecnologia da empresa, que soma à tração e à fatia do mercado (e pode virar patente);
  - a expansão física: fábricas e lojas, cada uma com custo, capacidade e cidade, e a concorrência por fatia de mercado no setor.
- **Riscos:** o patrimônio de quem tem empresa e o portão do bilionário; o tamanho do save.
- **Aceitação:** as contas da empresa fecham entrada por entrada; o túnel mede a pesquisa que vira fatia de mercado.
- **Prioridade:** Alta · Fase 2.
- **Estado:** proposta (bloco H).

### I-112 · O dinheiro que rende: bens que produzem, créditos que se compram
- **Problema:** o dono: "o dinheiro que empresto ao Estado, a dívida do Estado que compro e os nomes do SPC e do Serasa não entram no patrimônio e não rendem", "outros bens que deveriam render também não rendem". O resgate do país (a jogada) tira R$ 200 bilhões da conta e só os devolve num storylet agendado anos depois.
- **Módulos:** 5, 4, 3.
- **Depende de:** I-34.
- **Custo:** M.
- **Consome:** o dinheiro de quem joga.
- **Efeitos causais:**
  - o empréstimo ao país é um título do Tesouro (o bloco F começa por aí), e o empréstimo aos bancos é um contrato com juro e risco;
  - a carteira de dívidas atrasadas (os nomes do SPC e do Serasa): comprada por uma fração do valor, rende o que se recupera, e quem joga decide entre cobrar e perdoar (o que o povo acha muda);
  - os bens que produzem: a fazenda colhe (e sente a seca e o preço), a emissora fatura com a audiência, o iate e o jatinho fretados pagam parte do que custam.
- **Riscos:** a conta do padrão de vida e o portão do patrimônio negativo.
- **Aceitação:** todo crédito e todo bem que rende aparecem no patrimônio e no extrato, com a contraparte.
- **Prioridade:** Alta · Fase 2.
- **Estado:** proposta (bloco I).

## Fase 3 — países reais e geografia

### I-20 · Países reais como condição inicial
- **Problema:** a missão pede países reais com dados documentados. Hoje o mundo são o Brasil e quatro países fictícios, e "política e países fictícios e genéricos" é uma regra do dono.
- **Módulos:** 7, 8, 4.
- **Depende de:**
  - **decisão do dono;**
  - I-21.
- **Custo:**
  - implementação: G (dados, licenças e migração da diplomacia);
  - simulação: depende de I-21.
- **Consome:** nada; dá as condições iniciais.
- **Efeitos causais:** os dados são o ponto de partida; depois, o motor faz o mundo andar.
- **Riscos:**
  - jurídico: nenhum político ou partido real; o que acontece é simulação, e a abertura avisa;
  - bundle maior: os dados vêm sob demanda.
- **Aceitação:**
  - cada número tem fonte, data, unidade e licença;
  - um teste de esquema dos dados;
  - CPU e bundle dentro do orçamento.
- **Prioridade:** Alta · Fase 3.
- **Estado:** proposta (decisão do dono).

### I-21 · Nível de detalhe do mundo
- **Problema:** um ano do país custa 0,23 ms. 190 países nesse detalhe seriam 3,5 s por vida, e o túnel joga 10.000 vidas.
- **Módulos:** 7, 1, 4.
- **Depende de:** I-03.
- **Custo:**
  - implementação: G;
  - simulação: é o ganho; a meta é menos de 5 ms por vida para o mundo todo.
- **Consome:** nada.
- **Efeitos causais:**
  - perto de quem joga, o detalhe e o livro;
  - longe, o modelo reduzido, com sementes derivadas (país, ano) para ser avaliado sob demanda;
  - o livro registra só os fatos (crise, guerra, troca de governo).
- **Riscos:** incoerência entre os níveis, quando um país sobe de nível de detalhe. Um teste de continuidade cobre isso.
- **Aceitação:** um país pode subir e descer de nível sem salto nas estatísticas, e o custo fica medido no túnel.
- **Prioridade:** Alta · Fase 3.
- **Estado:** proposta.

### I-22 · Mapa navegável
- **Problema:** a missão pede um mapa do planeta, dos continentes, dos países, das divisões, dos municípios e das localidades.
- **Módulos:** 13, 7.
- **Depende de:** I-20 e I-21.
- **Custo:**
  - implementação: G;
  - simulação: nenhum, porque é interface;
  - bundle: as malhas vêm sob demanda.
- **Consome:** nada.
- **Efeitos causais:** nenhum. O mapa mostra o estado: onde mora, onde tem bens, empresas, relações, crises.
- **Riscos:** o peso no celular. Usar malhas simplificadas e carregar por nível.
- **Aceitação:** dá para navegar com uma mão, nos dois temas, com 44 px por alvo; abre em menos de 1 s num celular médio.
- **Prioridade:** Média · Fase 3.
- **Estado:** proposta.

### I-23 · Morar em outro país: residência, visto e cidadania
- **Problema:** mudar de país é uma das histórias mais brasileiras e não existe. A missão pede residência, cidadania e mobilidade com custo e regra.
- **Módulos:** 7, 2, 4, 13.
- **Depende de:** nada para os países de hoje; com países reais, de I-20.
- **Custo:**
  - implementação: G;
  - simulação: baixo.
- **Consome:**
  - o custo da mudança e da volta;
  - o vínculo com quem fica, que esfria em dobro;
  - o visto, que pode ser negado.
- **Efeitos causais:**
  - o trabalho de lá: qualificado com estudo e a língua; o de quem chega, sem eles;
  - o custo de vida e o salário andam com o dólar e com a economia de lá;
  - a violência e a saúde de lá;
  - o conteúdo que só existe no Brasil não acontece.
- **Riscos:** o rascunho mostrou taxas de emigração altas demais nos robôs (de 31% a 61% das vidas) e precisa de calibragem.
- **Aceitação:** os portões do desenho:
  - de 5% a 30% das vidas moram fora;
  - mais seguro lá;
  - nem sempre melhor: quem foi termina acima da mediana de quem ficou entre 30% e 70% das vezes.
- **Prioridade:** Alta · Fase 3.
- **Estado:** feita (28/12). O país é mais um destino da mesma mudança, com os 194 países reais:
  - o visto, a taxa, a vaga na área ou o recomeço, o câmbio, a saúde e a violência de lá;
  - 27 histórias, uma viagem para ver a família, 11 linhas e 3 epitáfios; o resto do conteúdo diz onde cabe (`onde`);
  - o rascunho antigo não foi aproveitado: ele supunha países inventados.
  Fica para depois: histórias próprias de cada país (I-248) e imóvel comprado lá.

### I-24 · Reconhecimento limitado e territórios disputados
- **Problema:** a missão pede representar à parte os Estados de reconhecimento limitado e os territórios em disputa.
- **Módulos:** 7, 8.
- **Depende de:** I-20.
- **Custo:** M de implementação.
- **Consome:** nada.
- **Efeitos causais:** o reconhecimento muda comércio, crédito e entrada em instituições.
- **Riscos:** sensibilidade política. Usar dados de fonte reconhecida, sem tomar lado.
- **Aceitação:** o reconhecimento é um dado com fonte, separado do poder material (I-53).
- **Prioridade:** Baixa · Fase 3.
- **Estado:** proposta.

### I-25 · Mudar de cidade no Brasil
- **Problema:** a cidade é sorteada no nascimento e nunca muda, mas já tem desemprego e custo de vida próprios.
- **Módulos:** 7, 4, 2.
- **Depende de:** nada.
- **Custo:**
  - implementação: M;
  - simulação: nenhum.
- **Consome:** o custo da mudança e a distância da família.
- **Efeitos causais:** emprego e custo de vida da cidade nova; a família esfria.
- **Riscos:** os storylets que leem `lugar` precisam do lugar novo; a causa é a entrada da mudança.
- **Aceitação:** mudar de cidade muda emprego e custo, com causa no livro.
- **Prioridade:** Média · Fase 3.
- **Estado:** feita (28/12, `src/motor/mudanca.ts`).


### I-118 · O mapa-múndi e os países de verdade
- **Problema:** o dono: "quero mapa-múndi, quero países de verdade, quero poder governar mais".
- **Módulos:** 7, 8, 13.
- **Depende de:** I-20, I-22 e a decisão do dono sobre a política fictícia.
- **Custo:** GG.
- **Consome:** CPU e save (mais países).
- **Efeitos causais:** os países de fora passam a ser os de verdade (a geografia, a economia, a população), com governos e partidos fictícios; o mapa mostra onde cada coisa acontece.
- **Riscos:** o requisito do dono "política fictícia e genérica" (identidade e risco legal) e a guerra com um país de verdade.
- **Aceitação:** a decisão do dono registrada; o mapa abre no celular em 360 px.
- **Prioridade:** Média · Fase 3.
- **Estado:** proposta (bloco O): pede a decisão do dono.

## Fase 4 — bancos, crédito, moedas e dívida

### I-30 · Banco como entidade
- **Problema:** o banco é implícito: o crédito tem limite pela renda e juros pela fase, e não tem balanço.
- **Módulos:** 4, 3.
- **Depende de:** I-01 e I-02.
- **Custo:** G de implementação; baixo de simulação.
- **Consome:** o capital do banco e a confiança dos depositantes.
- **Efeitos causais:**
  - o banco que perde com inadimplência empresta menos (contágio);
  - a criação de dinheiro pelo crédito é registrada: depósito e empréstimo nascem juntos.
- **Riscos:** o crédito some na crise e prende as vidas.
- **Aceitação:** o balanço do banco fecha; a crise de crédito tem causa no livro.
- **Prioridade:** Alta · Fase 4.
- **Estado:** proposta.

### I-31 · Tesouro: o orçamento do Estado em reais
- **Problema:**
  - a dívida pública é um percentual do PIB, sem credor;
  - o imposto que quem joga paga não vai para lugar nenhum;
  - quem governa não tem orçamento.
- **Módulos:** 6, 4, 3.
- **Depende de:** I-01.
- **Custo:** G de implementação; baixo de simulação.
- **Consome:** a receita e a capacidade de se endividar.
- **Efeitos causais:**
  - política vira receita e despesa;
  - o déficit vira dívida com credores;
  - a dívida cara aperta o orçamento;
  - os bilionários pagam imposto que conta.
- **Riscos:** os portões do país vivo (inflação, crescimento, fases).
- **Aceitação:**
  - o orçamento fecha;
  - a dívida em reais tem credores;
  - as fases do ciclo dentro das faixas atuais.
- **Prioridade:** Alta · Fase 4.
- **Estado:** parcial (bloco B, 25/10): a dívida em reais na folha País, com quem joga entre os credores (o título da I-34). O orçamento item por item fica para depois: muda a conta da dívida e os portões do país.

### I-32 · Banco central e política monetária
- **Problema:** os juros são uma regra do país, e ninguém decide.
- **Módulos:** 4, 6.
- **Depende de:** I-30 e I-31.
- **Custo:** M.
- **Consome:** a credibilidade (expectativas).
- **Efeitos causais:**
  - juros, metas e reservas são decisões, com regra automática quando ninguém decide;
  - a independência é uma escolha institucional.
- **Riscos:** os ciclos.
- **Aceitação:** sem decisão, o comportamento é o de hoje; com ela, o efeito vem com atraso e tem causa.
- **Prioridade:** Média · Fase 4.
- **Estado:** proposta.

### I-33 · Moedas, regime cambial e moeda de reserva
- **Problema:** existe um dólar (`pais.cambio`). A missão pede moedas por país, regimes cambiais e moeda de reserva por fundamentos.
- **Módulos:** 4, 8.
- **Depende de:** I-20, I-21 e I-32.
- **Custo:** G.
- **Consome:** as reservas internacionais e a confiança.
- **Efeitos causais:** a moeda de reserva depende de profundidade, liquidez, comércio, instituições e influência, e pode subir ou cair.
- **Riscos:** complexidade sem decisão para quem joga.
- **Aceitação:** a participação nas reservas muda com os fundamentos, testada em cenários.
- **Prioridade:** Média · Fase 4.
- **Estado:** proposta.

### I-34 · Dívida soberana com credores, calote e contágio
- **Problema:** o "calote do governo" é uma reação de jogada, não um processo.
- **Módulos:** 4, 6, 8.
- **Depende de:** I-31.
- **Custo:** G.
- **Consome:** a confiança dos credores.
- **Efeitos causais:** o calote atinge quem tem títulos (inclusive quem joga), o câmbio e o crédito.
- **Riscos:** os portões do país.
- **Aceitação:** quem perde no calote é quem tinha a dívida.
- **Pedido do dono (19/10):** o título comprado do Tesouro entra no balanço como ativo financeiro e paga cupom no caixa de quem comprou: a conta pessoal ou o caixa da empresa.
- **Desenho do bloco B (25/10):**
  - **O título é um contrato com o governo** (`tit<entrada>`, tipo `titulo`): quem joga empresta ao Tesouro pela folha Dinheiro, por 5, 10 ou 20 anos, a partir dos 18. Campos: o valor (o que volta no vencimento), a taxa (travada na compra), o vencimento (o ano) e a origem (a entrada que comprou). O nome é o do papel: "Tesouro IPCA+ 2045".
  - **A taxa** é o juro real do ano, mais o prêmio do prazo (0,05 ponto por ano de prazo) e o risco da dívida (0,05 ponto por ponto acima de 90% do PIB, até 3), já sem o imposto de renda (15%). Fica travada: a renda fixa anda com o juro de cada ano, o título não.
  - **O cupom** cai na conta todo ano (o tesouro paga: as contas fecham com ele de contraparte). **No vencimento**, o valor volta, numa entrada visível que aponta a compra (ou a herança).
  - **Vender antes** é pelo preço de mercado: o valor descontado pela taxa de hoje para o prazo que falta. O juro que caiu depois da compra dá lucro; o que subiu, prejuízo. Comprar longo na crise (juro alto) é a aposta.
  - **O calote:** com a dívida acima de 100% do PIB, numa recessão ou numa crise, o governo pode não pagar (1% de chance por ponto acima de 100, até 25% ao ano). Quem tem título perde 30% do valor, a renda fixa perde 15%, a dívida do país cai um quarto, a economia afunda mais no ano e o juro fica mais alto por seis anos (a confiança). A notícia aponta quem levou a dívida até ali (a posse do governo, a reforma, o decreto). Quem governa e gasta demais leva o calote para os próprios títulos.
  - **O mundo tem tamanho:** até 5 títulos ao mesmo tempo, a partir de R$ 100, e nunca mais de 30% da dívida do país nas mãos de quem joga.
  - **A herança:** o título passa a quem herda (dividido como o resto do espólio) e vence na vida dele, com a herança como causa.
  - **A dívida em reais** (PIB × dívida) aparece na folha País, com o que quem joga empresta ao governo e o risco de calote à vista.
  - **As histórias também compram:** o efeito `comprarTitulo` (o "Investir no Tesouro Direto" do primeiro investimento) empresta uma fração da conta, com a história de causa; sem como comprar, vai para a renda fixa.
- **Fica para depois, com o motivo:**
  - o título comprado pela empresa: a empresa não tem caixa (é um valor que cresce), e o cupom não teria onde cair; vem com a I-11;
  - o orçamento item por item (receita, gasto e juros em reais): muda a conta da dívida, que hoje é uma reação fiscal em pontos do PIB, e os portões do país vivo (a I-31 inteira);
  - os outros credores como entidades (bancos, fundos, gente de fora) e o contágio no crédito: a I-30 e o resto desta.
- **Aceitação do bloco B:**
  - o cupom, o resgate, a venda e o calote têm o tesouro como contraparte (as contas fecham entrada por entrada);
  - quem perde no calote é quem tinha a dívida: sem título e sem renda fixa, nada se perde (teste);
  - o título passa ao herdeiro e vence na vida dele;
  - mesma semente e mesmas decisões, a mesma vida, salvando no meio com títulos;
  - sem calote, o país vivo não muda (as fases e as estatísticas dentro das faixas atuais);
  - nenhuma estratégia domina.
- **Prioridade:** Alta · bloco B do dono.
- **Estado:** feita em parte (bloco B, 25/10): o título de quem joga, o cupom, o vencimento, a venda, o calote e a herança. Faltam o título da empresa (depois da I-11) e o contágio no crédito (com a I-30).

### I-35 · Falência, reestruturação e intervenção
- **Problema:** a empresa quebra (`empresa_quebrou`), mas não há credores, recuperação nem intervenção.
- **Módulos:** 5, 4, 6.
- **Depende de:** I-02, I-11 e I-30.
- **Custo:** G.
- **Consome:** o valor residual dividido pela ordem dos credores.
- **Efeitos causais:** a quebra contagia fornecedores e bancos; a intervenção custa ao tesouro.
- **Riscos:** os portões de quebra.
- **Aceitação:** a ordem de pagamento é testada.
- **Prioridade:** Média · Fase 4.
- **Estado:** proposta.

### I-36 · Setor privado agregado por país
- **Problema:** o "mercado" da I-01 é só uma conta. Para salário e preço como resultado, ele precisa de produção, emprego e preços.
- **Módulos:** 4.
- **Depende de:** I-01 e I-21.
- **Custo:** G de implementação; médio de simulação.
- **Consome:** trabalho e capital do país.
- **Efeitos causais:** o salário e o desemprego saem da produção e da demanda, não de constantes.
- **Riscos:** todos os portões econômicos.
- **Aceitação:** as identidades contábeis do país fecham (produto, renda, gasto).
- **Prioridade:** Média · Fase 4.
- **Estado:** proposta.


### I-109 · O Estado financiado por quem joga
- **Problema:** o dono: "quando tenho quantidades trilionárias de patrimônio, não consigo financiar o Estado com dinheiro privado". O que existe são as jogadas (salvar o país, a estatal), que gastam e somem do patrimônio.
- **Módulos:** 4, 6, 3.
- **Depende de:** I-31.
- **Custo:** M.
- **Consome:** o dinheiro de quem joga.
- **Efeitos causais:** doar ao Tesouro abate a dívida; pagar um hospital, uma escola ou uma universidade sobe a saúde, a educação ou a tecnologia do país, com a doação de causa; o dinheiro emprestado ao governo é um título (com cupom e vencimento), não um gasto.
- **Riscos:** a dívida do país e o calote mudam com quem doa.
- **Aceitação:** a doação abate a dívida e sobe a estatística paga, com a causa no livro; o empréstimo ao país aparece no patrimônio.
- **Prioridade:** Média · Fase 4.
- **Estado:** proposta (bloco G); o resgate do país vira título no bloco F.

## Fase 5 — governo, regimes e Estados

### I-40 · Poderes separados
- **Problema:** quem governa muda políticas pela folha País, mas não há Legislativo, veto, Judiciário, nomeações nem Forças Armadas.
- **Módulos:** 6.
- **Depende de:** I-31 e I-05.
- **Custo:** G.
- **Consome:** capital político (apoio) e tempo.
- **Efeitos causais:**
  - reforma que exige o Legislativo pode ser barrada;
  - nomeação muda o comportamento da instituição.
- **Riscos:** virar tela de gestão. As decisões entram como cartões.
- **Aceitação:** cada poder com regra, e testes de veto e aprovação.
- **Prioridade:** Alta · Fase 5.
- **Estado:** proposta.

### I-41 · Monarquia institucional e Casa Real
- **Problema:** hoje a coroa paga R$ 4 milhões por ano a quem a herda (`96-linhagens.json › sucessao_coroa`). A missão diz que o monarca é posição, não fonte de renda.
- **Módulos:** 6, 5, 3.
- **Depende de:** I-31 e I-40.
- **Custo:** M.
- **Consome:** a dotação da Casa Real, que sai do tesouro e tem regras; a renda privada vem de bens.
- **Efeitos causais:**
  - constitucional, parlamentar ou absoluta, cada uma com poderes diferentes;
  - mecenato, reforma, repressão e abuso pesam na legitimidade e nas contas.
- **Riscos:** as linhagens reais existentes; a migração é por conteúdo.
- **Aceitação:** a renda do monarca tem origem e regra, e a legitimidade é medida à parte.
- **Pedido do dono (19/10):** "por que o soberano não recebe salário, parte dos impostos ou taxa da coroa". Ele jogou uma soberana bilionária numa ilha que comprou, e a coroa não pagava nada.
- **Desenho do bloco C (26/10):**
  - **Quem tem coroa** (o monarca do Brasil, cargo `rei`, e quem é soberano da ilha, cargo `soberano`) escolhe **como a coroa recebe**, na folha Carreira e poder, uma vez por ano, com o efeito à vista antes:
    - **salário da Casa Real:** fixo (R$ 4 milhões por ano no Brasil, R$ 500 mil na ilha);
    - **parte dos impostos:** uma fatia da arrecadação (0,01% da do Brasil, a escala da dotação britânica, e 10% da da ilha). Sobe e desce com a economia, e a aprovação vai 5 pontos para baixo;
    - **taxa da coroa:** um imposto a mais, só para a coroa (0,1% do PIB do Brasil, 8% do PIB da ilha). É muito dinheiro, a aprovação vai 15 pontos para baixo e, na ilha, gente vai embora.
  - Abaixo de 30 de aprovação, o cargo balança: no Brasil, o plebiscito (a queda do cargo de hoje); na ilha, a greve geral.
  - A forma fica com o país (`pais.coroa`, `ilha.coroa`): quem herda a coroa herda a regra.
  - A dotação é a renda de quem tem coroa (a regra a recalcula todo ano), paga pelo tesouro, no Brasil, ou pela ilha, com o rótulo "Dotação da coroa".
- **Fica para depois, com o motivo:**
  - a legitimidade medida à parte da popularidade: é a I-42, e mexe em todo o poder;
  - o ditador: o Regime tem o salário dele, e não é coroa;
  - o efeito da dotação no orçamento do Brasil: 0,1% do PIB, no máximo, não move a dívida.
- **Prioridade:** Alta · Fase 5.
- **Estado:** feita em parte (bloco C, 26/10): a renda da coroa tem forma e regra. A legitimidade medida à parte é a I-42.

### I-42 · Indicadores separados
- **Problema:** influência e popularidade misturam poder, riqueza, fama e legitimidade.
- **Módulos:** 6, 12.
- **Depende de:** I-40.
- **Custo:** M.
- **Consome:** nada.
- **Efeitos causais:** cada indicador decide coisas diferentes: legitimidade, golpes e protestos; prestígio, alianças.
- **Riscos:** o validador exige que cada um seja lido.
- **Aceitação:** cada indicador com dois leitores e uma decisão.
- **Prioridade:** Média · Fase 5.
- **Estado:** proposta.

### I-43 · Criar um Estado
- **Problema:** "fundar um país" é uma jogada (micronação, país reconhecido), não um processo com território, população, instituições e reconhecimento.
- **Módulos:** 6, 7, 8.
- **Depende de:** I-20, I-21, I-31, I-40 e I-50.
- **Custo:** GG.
- **Consome:** território, população, dinheiro, legitimidade e reconhecimento.
- **Efeitos causais:** independência, secessão ou federação têm custos, dívidas herdadas e reações.
- **Riscos:** escopo. Só depois das fases 3 a 6.
- **Aceitação:** um Estado novo tem balanço, instituições e situação diplomática, e as consequências ficam no livro.
- **O começo, no bloco C (26/10):**
  - a jogada "fundar um país" cria a ilha como entidade (`ilha`, tipo `jurisdicao`, efeito `fundarIlha`). O nome é "Nova" mais a cidade natal de quem fundou, com 2.300 habitantes e R$ 80 mil de PIB por pessoa;
  - o imposto da ilha é 20% do PIB;
  - todo ano, a renda por pessoa cresce 2,5% (3,5% com o país reconhecido) e a população cresce 1% (2% reconhecida), menos 4 pontos com a taxa da coroa e 1 com a parte dos impostos;
  - a ilha passa a quem herda; quem era soberano deixa a coroa da ilha para o herdeiro;
  - a república (a outra escolha da jogada) também cria a ilha, sem coroa para quem fundou.
- **Fica para depois:** o imposto da ilha como decisão (o paraíso fiscal), as empresas que se mudam para lá, as instituições, o reconhecimento como processo e as relações com os países de fora.
- **Prioridade:** Média · Fase 5.
- **Estado:** começada (bloco C, 26/10): a ilha com população, PIB e imposto.

### I-44 · Formas de Estado e de governo
- **Problema:** hoje há governos fictícios, o regime e o "você". A missão pede Estado unitário, federal, confederação, presidencialismo, parlamentarismo, híbridos e autoritários.
- **Módulos:** 6.
- **Depende de:** I-40.
- **Custo:** G.
- **Consome:** nada.
- **Efeitos causais:** a forma muda quem decide, o tempo das decisões e a legitimidade.
- **Riscos:** os portões do país.
- **Aceitação:** cada forma com regras testadas.
- **Prioridade:** Média · Fase 5.
- **Estado:** proposta.


### I-106 · A sucessão que passa (a coroa, o regime e a ilha)
- **Problema:** o dono: "não estou herdando o regime, a monarquia ou a soberania". Medido (26/10) em vidas de linhagem real: dos 19 herdeiros de quem reinou, com a cautelosa, nenhum virou rei em 40 anos; com a arriscada, de 9 filhos herdeiros, 3 viraram reis (depois de 2, 10 e 28 anos) e 6 nunca. As causas:
  - a sucessão é um storylet comum (`sucessao_coroa`, `sucessao_regime`), sorteado pelo diretor: pode levar décadas ou não vir;
  - ele pede o pai ou a mãe morto como ator: quem herda por testamento (o par, o amigo) e o sobrinho nunca se qualificam (o defeito D-01);
  - enquanto ela não vem, o país passa para um governo de transição;
  - a ilha passa a quem herda mesmo criança, e o herdeiro adulto começa com a popularidade baixa: a greve geral tira a coroa em poucos anos.
- **Módulos:** 6, 2, 11.
- **Depende de:** nada.
- **Custo:** M.
- **Consome:** nada novo.
- **Efeitos causais:**
  - quem continua a história herda a coroa, o regime e a ilha, seja quem for (o testamento é a lei da sucessão da dinastia);
  - o motor agenda a sucessão no primeiro ano de quem herda (ou no ano em que faz 18: até lá, a regência), e também quando quem reina morre durante a vida de quem joga;
  - enquanto a sucessão espera a resposta, quem governava continua governando: não há interregno;
  - quem é coroado larga a carreira de antes (o defeito D-04).
- **Riscos:** o túnel tem lotes de linhagem e de dinastia: mais coroas herdadas mudam as vidas de lá.
- **Aceitação:** teste: o herdeiro (filho, par, amigo, sobrinho) de quem reinava recebe a sucessão no primeiro ano, ou aos 18; o governo não troca no ano da sucessão. No túnel, a parte dos herdeiros de quem reinava que reinam.
- **Prioridade:** Alta · Fase 5.
- **Estado:** feito (bloco F, 26/10): `sucessao.ts`; o túnel tem dinastias que nascem na família real e no Regime e mede a resposta de cada sucessão.

### I-107 · Tomar o poder: o golpe, o autogolpe e o governo vitalício
- **Problema:** o dono: "não consigo dar um golpe de Estado", "não consigo tomar o poder ou governar vitalício". Hoje, governar para sempre só vem do berço (a linhagem real ou a do regime).
- **Módulos:** 6, 8, 9.
- **Depende de:** I-106.
- **Custo:** M.
- **Consome:** influência, popularidade, dinheiro e a relação com os países de fora.
- **Efeitos causais:**
  - o autogolpe: quem é presidente fecha o Congresso (ou muda a Constituição pelo voto) e vira chefe do Regime, vitalício; dá errado, cai e é condenado;
  - o golpe: quem tem influência (ou quem é coronel ou general) lidera os quartéis, ou quem tem bilhões financia os generais; dá errado, vai preso;
  - restaurar a monarquia: quem é famoso e rico banca o plebiscito e, se o povo quiser, vira monarca;
  - o mundo reage: os países de fora esfriam a relação (a sanção e, com ela, a guerra do bloco E podem vir), e as histórias do regime passam a valer;
  - sob o Regime, ninguém se candidata a presidente (o defeito D-03).
- **Riscos:** tom: o golpe é história, não apologia; a queda, o exílio e o tribunal também estão lá.
- **Aceitação:** teste dos três caminhos e do fracasso de cada um; no túnel, a parte de quem governa que tenta e consegue.
- **Prioridade:** Alta · Fase 5.
- **Estado:** feito (bloco F, 26/10): as jogadas da folha Carreira e poder (`99-tomar-o-poder.json`); a emenda dá mais quatro anos, não o mandato vitalício.

### I-108 · Governar o que você fundou (a ilha e a cidade)
- **Problema:** o dono: "não consigo governar o país que fundei, a cidade que fundei" e "quando fundo o país e me torno soberano, continuo no Brasil e continuo governando o Brasil". Hoje, a ilha só cresce sozinha (2.300 habitantes, R$ 184 milhões de PIB para quem pagou R$ 300 bilhões) e a cidade é só uma marca.
- **Módulos:** 6, 5, 7.
- **Depende de:** I-43.
- **Custo:** M.
- **Consome:** o dinheiro de quem joga (as obras) e a popularidade (o imposto).
- **Efeitos causais:**
  - quem funda o país deixa o cargo que tinha no Brasil na hora, e o governo daqui não é mais dele;
  - a ilha e a cidade são territórios com população, PIB, imposto e infraestrutura; quem manda nelas escolhe o imposto (o paraíso fiscal atrai gente e empresas e arrecada pouco; o alto arrecada e espanta) e paga obras do próprio bolso (o porto, o aeroporto, a universidade, a cidade nova), que viram infraestrutura e crescimento, com a obra de causa;
  - a popularidade de quem manda sente o imposto e as obras, e a greve geral deixa de ser quase certa.
- **Riscos:** o patrimônio dos mais ricos vira obra: o portão do bilionário feito.
- **Aceitação:** teste: a obra soma infraestrutura e a infraestrutura faz a população e o PIB crescerem; o paraíso fiscal cresce mais e arrecada menos; quem funda o país deixa o cargo daqui.
- **Prioridade:** Alta · Fase 5.
- **Estado:** em parte (bloco F, 26/10): quem funda o país deixa o cargo daqui na hora, e a greve da ilha pode acabar de verdade. O imposto, as obras e a cidade como território são o bloco F2.

### I-110 · Os impostos um por um
- **Problema:** o dono: "o controle dos impostos está muito simples". Hoje, a política de impostos tem três níveis e mexe na arrecadação, no crescimento e na renda de quem não é pobre.
- **Módulos:** 4, 6.
- **Depende de:** I-31.
- **Custo:** G.
- **Consome:** a renda e o patrimônio de quem joga e das empresas.
- **Efeitos causais:** o imposto de renda (com faixas), o imposto sobre o consumo, o das empresas, o das fortunas e o da herança, cada um com alíquota escolhida por quem governa, mexem na arrecadação, no crescimento, na desigualdade, na fuga de capitais e no bolso de quem joga (o extrato mostra cada um).
- **Riscos:** a conta do padrão de vida e o portão do patrimônio negativo.
- **Aceitação:** o extrato mostra cada imposto pago; o túnel mede a arrecadação e o crescimento por combinação.
- **Prioridade:** Alta · Fase 5.
- **Estado:** proposta (bloco G).

## Fase 6 — sistema internacional

### I-50 · Tratados como objetos
- **Problema:** hoje acordo e sanção são qualidades de um país; não há termos, vigência nem violação.
- **Módulos:** 8, 3.
- **Depende de:** I-17 (o formato de contrato).
- **Custo:** M.
- **Consome:** o que o tratado obriga.
- **Efeitos causais:** violar custa relação e crédito.
- **Riscos:** os portões do incremento 10.
- **Aceitação:** um tratado tem partes, termos, vigência e histórico.
- **Prioridade:** Média · Fase 6.
- **Estado:** proposta.

### I-51 · Alianças e blocos econômicos
- **Problema:** o alinhamento existe só como postura do governo.
- **Módulos:** 8.
- **Depende de:** I-50.
- **Custo:** M.
- **Consome:** a autonomia (compromissos).
- **Efeitos causais:** um bloco muda tarifas e defesa coletiva.
- **Riscos:** nenhum específico.
- **Aceitação:** os membros têm interesses próprios que convergem ou não.
- **Prioridade:** Média · Fase 6.
- **Estado:** proposta.

### I-52 · Instituições multilaterais
- **Problema:** a missão pede instituições inspiradas no FMI, no Banco Mundial e no Novo Banco de Desenvolvimento, com mandato, capital e critérios.
- **Módulos:** 8, 4, 3.
- **Depende de:** I-31, I-34 e I-50.
- **Custo:** G.
- **Consome:** o capital da instituição, que é finito.
- **Efeitos causais:** o empréstimo com condições muda as políticas e a dívida.
- **Riscos:** nenhum além do escopo.
- **Aceitação:** recursos finitos, critérios de empréstimo e governança por cotas, testados.
- **Prioridade:** Média · Fase 6.
- **Estado:** proposta.

### I-53 · Poder nacional por dimensões
- **Problema:** a missão pede classificar Estados por capacidades medidas, sem confundir com reconhecimento.
- **Módulos:** 8, 6.
- **Depende de:** I-20 e I-21.
- **Custo:** M.
- **Consome:** nada.
- **Efeitos causais:** a classificação muda com os fundamentos e pesa em negociação e alianças.
- **Riscos:** nenhum.
- **Aceitação:** os critérios são escritos, e a classificação muda quando os fundamentos mudam (teste).
- **Prioridade:** Média · Fase 6.
- **Estado:** proposta.

### I-54 · Pesquisa e tecnologia como estoque
- **Problema:** a tecnologia não existe como variável. As jogadas (cura, foguete) são fatos isolados.
- **Módulos:** 4, 8.
- **Depende de:** I-36.
- **Custo:** G.
- **Consome:** investimento e pesquisadores.
- **Efeitos causais:** o estoque de tecnologia muda a produtividade, com atraso.
- **Riscos:** nenhum além do escopo.
- **Aceitação:** o investimento leva ao estoque e o estoque à produtividade, com causa no livro.
- **Pedido do dono (19/10):** usar o Tesouro do Estado para pagar pesquisa e desenvolvimento. Depende do orçamento em reais (I-31).
- **Desenho do bloco D (26/10):**
  - **A política "Ciência e tecnologia"**, a sétima da folha País, com três níveis: cortada, regular ou prioridade.
    - No nível regular, o governo põe 0,5% do PIB em pesquisa; cortada tira 0,2 ponto do gasto, e prioridade soma 0,4.
    - O dinheiro sai do Tesouro: o gasto entra no primário, e a dívida anda com ele. A folha País mostra quanto é, em reais.
    - Cada bloco tem o seu nível: a frente popular e o Regime pesquisam como prioridade, o bloco liberal corta, a aliança da ordem e o centrão ficam no regular. O voto decide a pesquisa.
  - **O estoque de tecnologia** (`pais.tecnologia`, de 0 a 100) anda devagar para o alvo: 6% do caminho por ano, uma década para chegar perto. O alvo é 50, mais 15 com a prioridade (menos 15 com a ciência cortada), mais 0,4 ponto por ponto de escola acima de 50.
  - **O que a tecnologia faz, com atraso:**
    - o crescimento potencial ganha 0,02 ponto por ponto acima de 50 (com 65, +0,3 ponto por ano);
    - o alvo da saúde pública ganha 0,2 ponto por ponto acima de 50;
    - a tração das empresas sobe com ela no setor de tecnologia e, menos, na saúde, na indústria e no agro;
    - a vaga e a promoção de quem é cientista valem metade com a ciência cortada e 1,6 vez com a prioridade.
  - **As descobertas** são entradas do mundo na linha do tempo, como a virada da fase:
    - acima de 55 de tecnologia, a chance é de 0,8% por ponto por ano, com no máximo uma a cada 4 anos;
    - a cura põe a saúde pública 4 pontos acima, o satélite põe a aprovação de quem governa 3 pontos acima, e a patente soma 2 pontos à tecnologia;
    - a causa é a decisão que pôs a ciência como prioridade (a posse do governo ou a reforma) nos últimos 30 anos.
  - **A fuga de cérebros:** abaixo de 42, os laboratórios esvaziam (12% por ano, no máximo uma a cada 10 anos). A tecnologia perde 3 pontos, e o corte é a causa.
  - **Na vida de quem joga:**
    - quem está na faculdade ganha a chance da bolsa de iniciação (com a prioridade) ou vê a federal parar (com a ciência cortada); quem já pesquisou é chamado para o edital ou vê o antigo laboratório apagar a luz; a decisão do governo é a causa;
    - a vacina daqui chega ao posto, o satélite passa na TV de quem é criança, e quem tem dinheiro pode entrar de sócio na empresa que nasceu da patente;
    - as jogadas de quem é bilionário (a cura e o foguete) somam ao estoque do país.
  - **Ler a política é consultar quem a decidiu:** o storylet que pede `pais.pol_pesquisa` aponta a posse ou a reforma que a pôs ali.
- **Fica para depois, com o motivo:**
  - o orçamento item por item (o resto da I-31, no bloco B2): a pesquisa entra no gasto em pontos do PIB, como a saúde e a escola;
  - a pesquisa privada como estoque de cada empresa: a empresa ainda não tem caixa (I-11);
  - os pesquisadores como pessoas e o setor privado do país (I-36);
  - a corrida tecnológica com os países de fora.
- **Prioridade:** Média · bloco D do dono.
- **Estado:** feita em parte (bloco D, 26/10): o investimento público vira estoque e o estoque vira produtividade, saúde e descoberta, com causa no livro. Faltam a pesquisa das empresas e o setor privado (I-36).

## Fase 7 — defesa e conflito

### I-60 · Forças armadas como capacidade
- **Problema:** não existem.
- **Módulos:** 9, 6, 3.
- **Depende de:** I-31.
- **Custo:** G.
- **Consome:** o orçamento, o pessoal e o equipamento.
- **Efeitos causais:** a capacidade dissuade e custa.
- **Riscos:** nenhum.
- **Aceitação:** a capacidade é um estoque com custo anual.
- **Pedido do dono (19/10):** sistemas de armamento e guerra.
- **Desenho do bloco E (26/10):**
  - **A política "Defesa"**, a oitava da folha País, com três níveis: desmobilizada, regular ou reforçada.
    - O gasto anda −0,3, 0 e +0,5 ponto do PIB, no primário, como a saúde e a ciência.
    - Armar-se preocupa os vizinhos: a relação com os países de fora anda +2, 0 e −3. A farda dá um pouco de aprovação (−1, 0 e +1).
    - Cada bloco tem o seu nível: a aliança da ordem e o Regime reforçam, a frente popular desmobiliza, o bloco liberal e o centrão ficam no regular.
  - **A capacidade das Forças Armadas** (`pais.defesa`, de 0 a 100) anda 8% por ano para 50, mais 15 com a defesa reforçada (menos 15 desmobilizada), mais 0,3 ponto por ponto de tecnologia acima de 50: o armamento moderno vem da pesquisa.
  - **Os sistemas de armamento** (`mundo.json › sistemas`): quem governa encomenda um por ano, pela folha País, com o custo e a entrega à vista:
    - os caças (0,6 ponto do PIB, +6 de capacidade, entregues em 3 anos);
    - o submarino (0,8, +7, em 5 anos);
    - a defesa antiaérea (0,3, +3, em 2 anos);
    - o satélite militar (0,4, +4, em 3 anos), que pede tecnologia 55.
    A encomenda vai para a dívida na hora; a entrega soma à capacidade, com a encomenda de causa, e o equipamento envelhece de volta para o alvo.
  - **A dissuasão:** a capacidade muda a chance da guerra (o dobro a cada 15 pontos abaixo de 50, a metade a cada 15 acima).
  - **A vaga de militar anda com a verba da defesa**, como a de cientista com a da ciência (`carreiras › verba`).
- **O que mudou ao medir (26/10):** nada no desenho da capacidade e dos sistemas. Nas vidas do túnel, quem governa raramente encomenda (os robôs só governam de vez em quando); a encomenda é decisão de quem joga no poder. Entrou uma regra: o que quem governava encomendou e ainda não chegou passa a quem herda, na capacidade do país (o livro novo não tem a encomenda).
- **Prioridade:** Média · Fase 7.
- **Estado:** feita (bloco E, 26/10).

### I-61 · Guerra como processo com custos
- **Problema:** a missão pede guerra com mobilização, logística, perdas, ocupação, impasse, negociação e reconstrução.
- **Módulos:** 9, 4, 6, 8, 10.
- **Depende de:** I-60, I-21 e I-70.
- **Custo:** GG.
- **Consome:** dinheiro, pessoas, equipamento e legitimidade.
- **Efeitos causais:** a guerra muda a economia, a população, a dívida e as relações por anos.
- **Riscos:** tom e sensibilidade. É abstrata e sem glorificação, e nunca uma ação instantânea.
- **Aceitação:** vitória, derrota, impasse e negociação são possíveis; os custos ficam no livro e testados.
- **O começo, no bloco E (26/10):**
  - **Como começa:** com um país de fora que já sanciona o Brasil e com a relação abaixo de 15, a chance por ano é de 5% vezes a dissuasão (até 25%). A guerra é uma qualidade do país de fora e do Brasil, com a notícia de causa; a notícia aponta a decisão que esfriou a relação (o rompimento, a posse, a tarifa) e, com a capacidade abaixo de 45, a decisão que desmobilizou.
  - **Os anos de guerra:** o crescimento perde 2,5 pontos, a inflação ganha 2, o governo gasta 2 pontos do PIB a mais, a população perde 0,1% por ano e a aprovação anda 3 pontos para baixo. No primeiro ano, o país se une: a aprovação sobe 5 na hora.
  - **Como acaba:** a partir do segundo ano, 25% de chance por ano, mais 25 pontos no ano em que quem governa pede a paz. Pela razão entre a capacidade daqui e a força de lá (`estrangeiros › forca`), vem a vitória (o outro recua), a derrota (a reparação soma 4 pontos à dívida) ou o cessar-fogo (a sanção continua). A notícia do fim aponta o começo e o pedido de paz.
  - **Na vida de quem joga:** a convocação (de 18 a 30 anos) e o filho convocado chegam no ano em que a guerra começa, com ela de causa; o racionamento e a fábrica de munição aparecem nos anos de guerra; quem serviu carrega a marca de quem voltou.
  - **O tom:** abstrata e sem glorificação. Ninguém morre num storylet de guerra; a guerra mata pela estatística do país, e o que ela deixa é a dívida, a inflação e quem voltou diferente.
- **O que mudou ao medir (26/10):**
  - com a relação abaixo de 15, nenhuma guerra começou em 1.200 vidas: a sanção com a relação tão baixa acontece em 0,1% dos anos. O limite passou a 25 ("frio", perto de hostil), e a guerra aparece em 2,5% das vidas;
  - o crescimento perdia 2,5 pontos por ano de guerra, mas a persistência do ciclo acumula a perda: os anos de guerra ficavam 6,8 pontos abaixo dos de paz. A perda passou a 1,2 ponto por ano, e a diferença ficou em uns 4;
  - entraram três regras que o desenho não tinha: a guerra acaba de cansaço no oitavo ano (em cessar-fogo), dez anos sem outra depois dela, e a sanção do inimigo não acaba durante a guerra (quem governa também não visita nem rompe com ele: só pede a paz).
- **Fica para depois:** a ocupação e o território, a mobilização da economia, a logística, as alianças militares (I-51), a guerra entre os países de fora e a reconstrução como programa.
- **Prioridade:** Média · Fase 7.
- **Estado:** parte feita (bloco E, 26/10): o começo, os anos de guerra e o fim.

### I-62 · Coerção econômica além da sanção
- **Problema:** já existem sanção e tarifa; faltam embargo, congelamento de reservas e controle de exportação.
- **Módulos:** 8, 4.
- **Depende de:** I-33 e I-50.
- **Custo:** M.
- **Consome:** a relação.
- **Efeitos causais:** atingem setores e reservas específicos.
- **Riscos:** os portões do incremento 10.
- **Aceitação:** cada instrumento tem alvo e custo para quem aplica.
- **Prioridade:** Baixa · Fase 7.
- **Estado:** proposta.

### I-63 · Espionagem, influência, ciber e guerra híbrida
- **Problema:** a missão pede modelos abstratos.
- **Módulos:** 9, 8.
- **Depende de:** I-60.
- **Custo:** G.
- **Consome:** o orçamento de inteligência e o risco de exposição.
- **Efeitos causais:** informação, eleição e infraestrutura do alvo.
- **Riscos:** tom.
- **Aceitação:** cada operação tem custo, chance e consequência quando é descoberta.
- **Prioridade:** Baixa · Fase 7.
- **Estado:** proposta.

### I-64 · Mudança de fronteira e suas consequências
- **Problema:** anexação, ocupação e independência mudam instituições, comércio, dívida e população.
- **Módulos:** 7, 9, 3.
- **Depende de:** I-43 e I-61.
- **Custo:** G.
- **Consome:** território e população.
- **Efeitos causais:** a dívida e a população mudam de dono; o comércio é refeito.
- **Riscos:** nenhum além do escopo.
- **Aceitação:** a conservação de população e de dívida na mudança é testada.
- **Prioridade:** Baixa · Fase 7.
- **Estado:** proposta.

## Fase 8 — sociedade e civilização

### I-70 · Demografia por coortes
- **Problema:** a população não existe como número. (Bloco A, 19/10: agora existe, como um número só, com a transição demográfica, a saúde e a pobreza; faltam as coortes e o efeito no trabalho e na previdência.)
- **Módulos:** 10, 7.
- **Depende de:** I-21.
- **Custo:** G de implementação; médio de simulação.
- **Consome:** nada.
- **Efeitos causais:** o envelhecimento muda a previdência, o trabalho e o crescimento.
- **Riscos:** a CPU.
- **Aceitação:** as coortes andam com natalidade, mortalidade e migração.
- **Prioridade:** Média · Fase 8.
- **Estado:** proposta.

### I-71 · Religião e cultura como distribuições que mudam
- **Problema:** a missão pede diversidade interna e mudança, sem estereótipos fixos.
- **Módulos:** 10.
- **Depende de:** I-70.
- **Custo:** G.
- **Consome:** nada.
- **Efeitos causais:** a distribuição muda com educação, migração e eventos, e pesa em política e costumes.
- **Riscos:** a sensibilidade. Nenhuma sociedade é um rótulo; os resultados vêm de regras.
- **Aceitação:** as distribuições mudam por regras testadas.
- **Prioridade:** Baixa · Fase 8.
- **Estado:** proposta.

### I-72 · Movimentos sociais e ideologias
- **Problema:** hoje há a aprovação do governo e greves como eventos.
- **Módulos:** 10, 6.
- **Depende de:** I-70 e I-42.
- **Custo:** G.
- **Consome:** a atenção pública.
- **Efeitos causais:** os movimentos nascem de condições (desigualdade, repressão) e mudam a política.
- **Riscos:** nenhum além do escopo.
- **Aceitação:** os movimentos têm causa no livro.
- **Prioridade:** Baixa · Fase 8.
- **Estado:** proposta.

### I-73 · Projetos de sociedade
- **Problema:** a missão pede utopias, distopias, ultrarquias e distrarquias, com definição formal quando necessário.
- **Módulos:** 10, 6.
- **Depende de:** I-44 e I-71.
- **Custo:** G.
- **Consome:** a legitimidade e o orçamento.
- **Efeitos causais:** as reformas têm efeitos pretendidos e colaterais.
- **Riscos:** a definição precisa vir antes do código.
- **Aceitação:** cada termo tem uma definição operacional (que indicadores) antes de existir no motor.
- **Prioridade:** Baixa · Fase 8.
- **Estado:** proposta.


### I-114 · A vida longa: a ciência contra a morte
- **Problema:** o dono: "uma coisa que quero muito é resolver o problema da morte física e da descontinuação mental, através da ciência (nanopartículas, a reversão do envelhecimento e a continuação indefinida do senso de eu)".
- **Módulos:** 5, 6, 10.
- **Depende de:** I-54 e I-111 (a pesquisa paga pela empresa).
- **Custo:** G.
- **Consome:** bilhões em pesquisa (da empresa, da fundação ou do Estado), anos e o risco do fracasso.
- **Efeitos causais:** uma árvore de pesquisa com etapas (a terapia do envelhecimento, a reversão, a continuidade do eu); cada etapa vencida diminui a mortalidade de quem joga (e, liberada, a do país) e empurra a idade máxima; a última muda a dinastia (a próxima vida pode ser a sua, de novo).
- **Riscos:** o túnel precisa que as vidas acabem; a fama e a desigualdade (quem tem acesso).
- **Aceitação:** a mortalidade e a idade máxima de quem venceu cada etapa, no túnel; o custo à vista antes.
- **Prioridade:** Média · Fase 8.
- **Estado:** proposta (bloco J).

### I-115 · A progressão civilizatória
- **Problema:** o dono: "quando chega a riquezas astronômicas, não tem mais o que fazer com o dinheiro; poderia ter um sistema de progressão civilizatória".
- **Módulos:** 10, 6, 5.
- **Depende de:** I-54, I-114.
- **Custo:** G.
- **Consome:** trilhões, décadas e a estabilidade do país.
- **Efeitos causais:** uma escada de projetos que dependem uns dos outros (a energia limpa e barata, a cidade inteira automatizada, a órbita, a Lua, Marte, a inteligência artificial geral), cada um mudando o país (crescimento, emprego, desigualdade) e a vida de quem joga.
- **Riscos:** o mundo tem tamanho (o teto da riqueza); o tom.
- **Aceitação:** cada degrau com custo, pré-requisito e consequência no livro; o túnel mede quem sobe.
- **Prioridade:** Média · Fase 8.
- **Estado:** proposta (bloco M).

## Fase 9 — contínuo

### I-80 · Histórico de indicadores
- **Problema:** a folha País mostra a seta do ano, não a história. Patrimônio e indicadores não têm gráfico.
- **Módulos:** 13.
- **Depende de:** nada; melhor depois de I-04.
- **Custo:** M de implementação; simulação nenhum (lê o livro).
- **Consome:** nada.
- **Efeitos causais:** nenhum.
- **Riscos:** o peso na tela pequena.
- **Aceitação:** uma linha por indicador, legível nos dois temas.
- **Prioridade:** Média · Fase 9.
- **Estado:** proposta.

### I-81 · Alertas e decisões pendentes num lugar só
- **Problema:** com agentes, propostas e contratos, as decisões se espalham.
- **Módulos:** 13, 11.
- **Depende de:** I-10.
- **Custo:** M.
- **Consome:** nada.
- **Efeitos causais:** nenhum.
- **Riscos:** nenhum.
- **Aceitação:** toda decisão pendente aparece no palco, uma por vez.
- **Prioridade:** Média · Fase 9.
- **Estado:** proposta.

### I-82 · Relatórios dos agentes
- **Problema:** a missão pede que os agentes reportem o que decidiram, o que gastaram, os riscos e os resultados.
- **Módulos:** 13, 11.
- **Depende de:** I-10.
- **Custo:** M.
- **Consome:** nada.
- **Efeitos causais:** nenhum.
- **Riscos:** nenhum.
- **Aceitação:** o relatório sai do livro, não é texto inventado.
- **Prioridade:** Média · Fase 9.
- **Estado:** proposta.

### I-83 · Orçamento de CPU e de save por módulo
- **Problema:** o túnel mede a CPU total, que já reprova (88 ms contra 30). Não se sabe quanto cada módulo custa.
- **Módulos:** 1, todos.
- **Depende de:** I-03.
- **Custo:** M.
- **Consome:** nada.
- **Efeitos causais:** nenhum.
- **Riscos:** nenhum.
- **Aceitação:** o `metricas.md` mostra a CPU e os bytes por módulo, e cada fase tem teto.
- **Prioridade:** Alta · Fase 9.
- **Estado:** parcial (fatia 1.3, 18/10). O túnel mostra a CPU e o que cada etapa do ano deixa no livro, e o tamanho do save. Há dois portões: o save de uma vida ≤ 1 MB e a CPU ≤ +10% da fatia anterior. Falta o teto por fase.

### I-84 · Interface sem regra copiada do motor
- **Problema:** é uma proposta aberta da auditoria de 11/10: literais e fórmulas do motor na interface, e botões que falham em silêncio.
- **Módulos:** 13.
- **Depende de:** nada.
- **Custo:** P a M.
- **Consome:** nada.
- **Efeitos causais:** nenhum.
- **Riscos:** baixo.
- **Aceitação:** nenhum literal de regra em `src/ui`, e toda operação com motivo.
- **Prioridade:** Média · Fase 9.
- **Estado:** proposta.


### I-119 · Os gráficos da vida e do país
- **Problema:** o dono: "quero mais gráficos". Hoje, os números do ano aparecem com a seta do último ano, sem a curva.
- **Módulos:** 13.
- **Depende de:** I-80.
- **Custo:** M.
- **Consome:** nada (sai do livro).
- **Efeitos causais:** a curva do patrimônio, da felicidade e da saúde ao longo da vida, e a do país (o crescimento, a inflação, a dívida), tiradas do livro.
- **Riscos:** a régua da tela (360 px, letra 1,45).
- **Aceitação:** os 52 critérios da régua passam; o gráfico lê no celular.
- **Prioridade:** Média · Fase 9.
- **Estado:** proposta (bloco P).

### I-120 · O texto revisado: a gramática do conteúdo inteiro
- **Problema:** o dono: "quero que corrija os erros de gramática".
- **Módulos:** 13.
- **Depende de:** nada.
- **Custo:** M.
- **Consome:** nada.
- **Efeitos causais:** uma varredura do conteúdo (concordância, crase, regência, pontuação, a forma do resumo) e regras novas no validador para o que dá para pegar sozinho.
- **Riscos:** nenhum.
- **Aceitação:** a lista do que mudou, e as regras novas no validador.
- **Prioridade:** Alta · Fase 9.
- **Estado:** proposta (correção C4).

### I-121 · NPCs com objetivos próprios
- **Problema:** o dono: "NPCs inteligentes de verdade". O bloco R deu opinião, lembrança e vontade às pessoas; falta elas perseguirem um objetivo ao longo dos anos (a carreira, o casamento, a empresa) e cruzarem o caminho de quem joga por causa dele.
- **Módulos:** 11, 2.
- **Depende de:** I-05.
- **Custo:** G.
- **Consome:** CPU.
- **Efeitos causais:** cada pessoa tem um plano que anda sozinho e bate na vida de quem joga (o amigo que abre a empresa concorrente, a filha que entra na política).
- **Riscos:** CPU por vida.
- **Aceitação:** no túnel, a parte das histórias que nascem do plano de outra pessoa.
- **Prioridade:** Média · Fase 9.
- **Estado:** proposta.

### I-122 · Descobrir o que não se sabia que existia
- **Problema:** o dono: "quero descobrir coisas que nem sabia que existiam".
- **Módulos:** 13, 12.
- **Depende de:** nada.
- **Custo:** M.
- **Consome:** nada.
- **Efeitos causais:** caminhos escondidos (combinações raras de qualidades que abrem histórias, jogadas e cargos), e o caderno de descobertas entre vidas, que conta o que já se viu sem dizer como.
- **Riscos:** o portão dos storylets mortos (o raro precisa acontecer no túnel).
- **Aceitação:** o caderno entre vidas; no túnel, o que cada descoberta pede.
- **Prioridade:** Média · Fase 9.
- **Estado:** proposta.

## Sem fase (do roteiro e da auditoria anterior)

### I-90 · Crime com consequência
- **Problema:** o crime existe só como eventos soltos (propina, operação policial).
- **Módulos:** 6, 2.
- **Depende de:** I-40 (Judiciário).
- **Custo:** G.
- **Consome:** risco e reputação.
- **Efeitos causais:** investigação, processo e pena com atraso.
- **Riscos:** tom.
- **Aceitação:** o crime tem causa e consequência no livro.
- **Prioridade:** Baixa.
- **Estado:** proposta (roteiro).

### I-91 · Velhice com mais escolhas
- **Problema:** depois dos 65, há duas fichas e pouco a decidir.
- **Módulos:** 1, 2.
- **Depende de:** nada.
- **Custo:** M (conteúdo).
- **Consome:** nada.
- **Efeitos causais:** o que se faz na velhice muda a saúde e o vínculo com a família.
- **Riscos:** os portões de saturação.
- **Aceitação:** os anos depois dos 65 sem acontecimento abaixo de 20%.
- **Prioridade:** Baixa.
- **Estado:** feita (28/12): de 35,0% para 19,7% dos anos sem acontecimento.

### I-92 · Setores por UF
- **Problema:** o setor da economia não varia por estado.
- **Módulos:** 7, 4.
- **Depende de:** I-25.
- **Custo:** M.
- **Consome:** nada.
- **Efeitos causais:** emprego e salário dependem da economia local.
- **Riscos:** baixo.
- **Aceitação:** a distribuição de setores por UF vem de dados com fonte.
- **Prioridade:** Baixa.
- **Estado:** proposta (roteiro).

### I-93 · Famílias artística e com doença hereditária
- **Problema:** faltam dois tipos de família previstos no nível 2.
- **Módulos:** 2.
- **Depende de:** nada.
- **Custo:** P.
- **Consome:** nada.
- **Efeitos causais:** o talento e a saúde de origem.
- **Riscos:** baixo.
- **Aceitação:** os dois tipos com storylets que os leem.
- **Prioridade:** Baixa.
- **Estado:** proposta (roteiro).

### I-94 · Narradores
- **Problema:** previstos no nível 6: um diretor com personalidade, que escolhe o tom do ano.
- **Módulos:** 1.
- **Depende de:** I-03.
- **Custo:** M.
- **Consome:** nada.
- **Efeitos causais:** a escolha do storylet muda de acordo com o narrador.
- **Riscos:** os portões de saturação.
- **Aceitação:** o túnel mostra vidas diferentes por narrador.
- **Prioridade:** Baixa.
- **Estado:** proposta (roteiro).

### I-95 · A imagem pública esmaece sem cargo
- **Problema:** sem cargo, a popularidade não anda mais (auditoria de 11/10).
- **Módulos:** 6.
- **Depende de:** nada.
- **Custo:** P.
- **Consome:** nada.
- **Efeitos causais:** um escândalo antigo pesa menos com o tempo.
- **Riscos:** as eleições.
- **Aceitação:** o túnel decide a velocidade.
- **Prioridade:** Baixa.
- **Estado:** proposta (auditoria de 11/10).

### I-96 · O país em números
- **Problema:** o dono perguntou por que o país não tem PIB, PIB per capita, Gini, IDH nem população (19/10). As dez estatísticas eram taxas e notas, sem tamanho.
- **Módulos:** 6, 10, 13.
- **Depende de:** nada (o país vivo do incremento 8).
- **Custo:** P de implementação; nenhum de simulação.
- **Consome:** nada.
- **Efeitos causais:** o PIB anda com o crescimento; a população, com a demografia, a saúde e a pobreza; o Gini lê a pobreza e a educação, e a violência lê o Gini; cinco storylets leem os números.
- **Riscos:** os portões do país vivo (a violência passou a ler a educação pelo Gini).
- **Aceitação:** números plausíveis no fim da vida, diferentes de vida para vida, e as cinco histórias vivas (portões do bloco A).
- **Prioridade:** Alta · bloco A do dono.
- **Estado:** feita (19/10).

### I-97 · A cara nova
- **Problema:** o dono mandou um mockup da tela principal como inspiração (19/10): fundo noite com dourado, retrato, os quatro indicadores em cartões com ícone, o dinheiro em cartões, um destaque para o marco da trajetória, os verbos com ícone e cor e um botão dourado para viver mais um ano. A tela de hoje tem os mesmos elementos, sem identidade visual.
- **Módulos:** 13.
- **Depende de:** nada.
- **Custo:** M de implementação; nenhum de simulação.
- **Consome:** altura da tela. A linha do tempo é a história e não pode virar uma fresta.
- **Efeitos causais:** nenhum no motor. O marco da trajetória aparece na própria linha do tempo, para o destaque ser história e não painel.
- **Riscos:**
  - o cabeçalho maior espremer a linha do tempo;
  - a letra grande do APK;
  - o tema claro (o mockup só tem o escuro).
- **Aceitação:**
  - os dois temas com contraste AA;
  - nenhuma rolagem lateral a 360 px com a letra em 145%;
  - a linha do tempo com pelo menos um terço da tela num celular comum (390 × 844);
  - alvos de toque ≥ 44 px.
- **Prioridade:** Alta · pedido do dono.
- **Estado:** feita (bloco V1, 19/10). A linha do tempo ficou com 342 px num celular comum, de 844 (era 419). Com a letra em 145%, ficou com 166 px (era 152). Corrigida em 20/10 (I-101): o cabeçalho de cartões, o retrato, a barra da marca e o modo de letra grande saíram.

### I-98 · De que é feito o patrimônio
- **Problema:** o mockup do dono tem uma rosca com a composição do patrimônio (empresas, investimentos, bens, dinheiro). No cabeçalho, ela custaria a altura da linha do tempo.
- **Módulos:** 13, 5.
- **Depende de:** nada.
- **Custo:** P.
- **Consome:** nada.
- **Efeitos causais:** nenhum; é leitura do balanço.
- **Riscos:** cores que não se distinguem. É uma paleta categórica de no máximo quatro fatias, validada para daltonismo, com a legenda e os valores.
- **Aceitação:** a folha Dinheiro abre com a rosca e a legenda; tocar numa fatia leva à seção dela.
- **Prioridade:** Média.
- **Estado:** proposta (bloco V1).

### I-99 · Escolher o tema dentro do jogo
- **Problema:** o tema segue o do celular; quem quer o escuro de dia não tem como.
- **Módulos:** 13.
- **Depende de:** nada.
- **Custo:** P.
- **Consome:** nada.
- **Efeitos causais:** nenhum.
- **Riscos:** o save (a escolha fica no aparelho, fora do save da vida).
- **Aceitação:** o menu tem claro, escuro e o do celular, e a escolha volta ao abrir.
- **Prioridade:** Baixa.
- **Estado:** proposta (bloco V1).

### I-100 · O ícone do app Android na cor nova
- **Problema:** os ícones do PWA mudaram para o ouro, mas o ícone do app Android instalado (`android/app/src/main/res/mipmap-*`) é outro arquivo e continua o antigo.
- **Módulos:** 13.
- **Depende de:** nada.
- **Custo:** P.
- **Consome:** nada.
- **Efeitos causais:** nenhum.
- **Riscos:** o build do APK no CI.
- **Aceitação:** `npm run icones` desenha também os ícones do Android, e o APK sai com o ícone novo.
- **Prioridade:** Baixa.
- **Estado:** proposta (bloco V1).

### I-101 · A história de volta ao centro (correção C1 da cara nova)
- **Problema:** o dono jogou o V1 e disse que o jogo perdeu qualidade, hierarquia, dimensionamento, cuidado e diversão (19/10). A auditoria (`docs/decisoes.md`, correção) mediu no aparelho dele, com a letra do sistema em 1,45 numa tela de 360 × 780:
  - a linha do tempo com 20–28% da tela e, durante um evento, 11 px;
  - números do dinheiro cortados com reticências;
  - o botão dourado do ano pulando as escolhas que sobravam;
  - o segundo toque de um toque duplo passando o ano depois de um evento (12 em 40);
  - folhas que só fecham rolando até o fim, e o voltar do Android fechando o app;
  - a Família com o CSS quebrado ("Saúde43");
  - a Carreira com 56 profissões antes do Poder.
- **Módulos:** 13.
- **Depende de:** I-97.
- **Custo:** M de implementação; nenhum de simulação.
- **Consome:** nada.
- **Efeitos causais:** nenhum no motor.
- **Riscos:**
  - desfazer a identidade que o dono pediu (o tema noite e ouro fica);
  - esconder rótulos para caber (proibido: o arranjo cede por quebra de linha);
  - o voltar no APK, que não dá para testar sem o aparelho.
- **Aceitação:** os critérios do plano de correção, item 1 a 10, medidos na matriz 360 × 780 (letra 1,0 a 1,45), 390 × 844, 412 × 915 e 320 × 640, nos dois temas.
- **Prioridade:** Alta · pedido do dono.
- **Estado:** feita (correção C1, 20/10).

### I-102 · Relações de verdade (pedido do dono, 25/10)
- **Problema:** o dono quer relacionamento de verdade. Pediu:
  - progressão, causa e consequência com cada personagem principal;
  - personagens únicos, que parecem vivos e que lembram;
  - emoção forte: a morte que dói pela história que vocês tiveram, a alegria, a raiva;
  - o peso de cada decisão, boa, ruim ou neutra.
  Hoje a relação é um número só (o vínculo), que volta sozinho para o equilíbrio. Ninguém lembra do que você fez, ninguém guarda mágoa, a distância não pesa, e a morte dói igual para todo mundo.
- **Módulos:** 11, 12, 13.
- **Depende de:** I-05 (parcial: as pessoas já têm id estável).
- **Custo:**
  - implementação: G;
  - simulação: pouco (três campos por pessoa; o resto sai do livro).
- **Consome:** fichas do ano. Cuidar de uma relação é uma ação, com custo de oportunidade.
- **Efeitos causais:**
  - **mágoa:** sobe com o que machucou e passa no ritmo do perdão do traço; puxa o vínculo para baixo, faz a pessoa brigar mais e ajudar menos, e a partir de 42 rompe a relação (o par faz as malas a partir de 45, medido no túnel);
  - **confiança:** abre o conselho e o segredo, e decide se a verdade dita vira conversa ou briga;
  - **anos sem contato:** esfriam o vínculo e trazem a saudade;
  - **memória:** a pessoa lembra da melhor e da pior coisa que você fez com ela, e o texto cita ("de quando você…, aos 34");
  - **na morte:** quem morre magoado ou longe deixa remorso; quem estava perto deixa a despedida;
  - **o gosto** de cada pessoa (futebol, pescaria, novela…) decide o presente certo e o programa junto.
- **Riscos:**
  - mudar o equilíbrio do vínculo (o túnel mede);
  - texto que cita lembrança sem lembrança (há o texto de quando não há);
  - storylets novos mortos no túnel;
  - save antigo: a confiança guarda a diferença para 60, então o save antigo lê 60 sem migrar.
- **Aceitação:**
  - o livro fecha para toda pessoa;
  - nenhum storylet morto;
  - nenhuma estratégia dominante;
  - a folha Família mostra o humor, a confiança, a mágoa, a distância, o gosto e as lembranças de cada pessoa;
  - numa vida jogada, a morte de alguém próximo conta o que foi a relação.
- **Prioridade:** Alta · pedido do dono.
- **Estado:** feito (25/10, bloco R).

### I-103 · Pessoas que sabem quem você é (pedido do dono, 25/10)
- **Problema:** depois do I-102, cada pessoa tem mágoa, confiança, saudade e lembranças. O dono pediu mais: que as pessoas decidam sozinhas, tenham vontades, percebam o jeito de quem joga, lembrem do que ele fez e do que deixou de fazer, e ajam pelo que sabem dele. Hoje ninguém tem opinião sobre quem joga, ninguém quer nada da vida, e faltar quando alguém precisou não deixa rastro.
- **O que dá para fazer, e o que não dá:**
  - não há consciência de verdade, nem texto gerado: o jogo não tem servidor, e o motor tem de ser puro e determinístico;
  - o que dá é o comportamento de quem conhece você: a pessoa tira do que viu uma opinião sobre o seu jeito, guarda o que você fez e o que deixou de fazer, quer coisas, cobra e reage;
  - tudo sai do livro-razão, então a pessoa sabe o que viu ou soube, e ninguém sabe o que não tem como saber.
- **Módulos:** 11, 12, 13.
- **Depende de:** I-102.
- **Custo:**
  - implementação: G;
  - simulação: quase zero. A opinião sai do livro, com o que já foi somado guardado fora do estado; as vontades são qualidades.
- **Consome:** fichas do ano. Realizar a vontade de alguém é uma ação da folha Família.
- **Efeitos causais:**
  - **O que a pessoa acha de você** (`ator.visao`) sai do que ela viu:
    - o que você fez com ela: o afeto, a mágoa, a confiança, o dinheiro dado e o pedido;
    - os anos longe e as vezes em que você faltou;
    - o que é público: a formatura, a fama, a fortuna e o cargo;
    - o que só quem está perto sabe: o nome sujo e a encrenca;
    - o amor e os avós também veem como você trata os filhos.
  - **As opiniões possíveis:**
    - orgulho da família, presente, carinhoso, de palavra, generoso;
    - sumido, metido, interesseiro, cabeça-quente, sem palavra, casado com o trabalho.
  - **O que a opinião muda:**
    - as iniciativas: quem acha você sumido procura menos, e quem acha você generoso pede mais;
    - o texto: a opinião vem com o porquê ("acha você generosa: você pagou o conserto do carro dela, aos 31");
    - o que os filhos fazem quando você envelhecer: eles aprenderam com você.
  - **Omissão:**
    - alguém próximo adoece, e você passa o ano sem aparecer;
    - isso vira entrada na linha do tempo ("você não apareceu"), com mágoa e confiança a menos;
    - vira também a pior lembrança, a que a pessoa cita depois.
  - **Vontades:**
    - cada pessoa pode querer uma coisa da vida: ver o mar, voltar à terra onde nasceu, conhecer o neto, casar, ter um filho, um cachorro, uma ajuda para a casa própria;
    - a vontade nasce de uma iniciativa da pessoa e fica gravada com o ano;
    - na folha Família, aparece como "quer…", e realizá-la é uma ação com a pessoa;
    - algumas se realizam pela vida (casar, ter o filho);
    - vontade antiga que pede pressa (casar, ter um filho) vira mágoa a cada ano;
    - quem morre sem ver a vontade realizada deixa remorso, e a morte diz o que faltou ("ela nunca viu o mar").
- **Riscos:**
  - CPU: a opinião varre o livro. A soma do que já foi visto fica guardada por entrada, e o livro só cresce;
  - opinião injusta ou sem porquê: cada opinião aponta a entrada que mais pesou;
  - vontade que nunca se realiza por falta de dinheiro: o custo segue a classe, e há sempre a escolha barata;
  - storylets novos mortos no túnel.
- **Aceitação:**
  - a opinião é determinística e igual com ou sem save no meio;
  - o livro fecha;
  - nenhum storylet morto;
  - nenhuma estratégia dominante;
  - a folha Família mostra a opinião com o porquê e a vontade de cada pessoa;
  - numa vida jogada, uma pessoa cita o que você deixou de fazer, e uma morte diz a vontade que faltou.
- **Prioridade:** Alta · pedido do dono.
- **Estado:** feito (25/10, bloco R).

### I-104 · A convivência faz bem à saúde
- **Problema:** depois do bloco R, cuidar das pessoas custa fichas, e o robô cauteloso troca academia e investimento por família: 36% → 59% das fichas. Ele vive 5,7 anos a menos (91,9 → 86,2) e junta menos (R$ 81 → 59 milhões). É o custo de oportunidade que as fichas pedem. Mas, na vida real, a convivência protege a saúde, e a solidão adoece; o jogo ainda não sabe disso.
- **Módulos:** 11, 12.
- **Depende de:** I-102, I-103.
- **Custo:**
  - implementação: P;
  - simulação: quase zero (o vínculo de quem convive já é lido todo ano).
- **Consome:** nada novo.
- **Efeitos causais:** vínculo alto com quem está perto reduz um pouco a deriva da saúde; anos sem contato com todo mundo e o luto sem despedida aumentam.
- **Riscos:**
  - a cautelosa voltar a dominar idade, patrimônio e felicidade ao mesmo tempo (o túnel mede);
  - a família virar remédio, e não relação.
- **Aceitação:** nenhuma estratégia dominante; a diferença de idade de morte entre quem cuida e quem some fica à vista no túnel.
- **Prioridade:** Média.
- **Estado:** ideia (25/10).

### I-105 · Correção C3: regras que se medem direito
- **Problema:** a auditoria de 20/10 achou regras do motor que medem ou funcionam errado. Os quatro casos:
  - **a régua do túnel:** o "arriscar nunca compensa" divide pelo total de storylets com escolha, não pelos que a conta olha. Os dilemas se medem num bolso só, e os storylets da empresa, sem empresa. No empate, o robô leva a primeira opção e vota 100% num bloco só;
  - **os falsos dilemas:** há opções melhores ou iguais em tudo;
  - **os mandatos sem fim:** 51% das cautelosas ficam mais de 8 anos seguidos no mesmo cargo executivo, e o político faz bico;
  - **a herdeira demitida:** 81% das vidas de família muito rica têm pai ou mãe "demitido", até herdeira e banqueiro, com cesta básica de despedida.
- **Módulos:** 1, 6, 9, 11.
- **Depende de:** nada.
- **Custo:**
  - implementação: P (cada item);
  - simulação: nenhum.
- **Consome:** nada.
- **Efeitos causais:**
  - a régua mede em três bolsos (R$ 1 mil, R$ 10 mil e R$ 50 milhões), com a empresa típica quando o storylet pede uma, e o robô sorteia no empate;
  - toda opção dominada ganha um motivo (custo, teste, consequência lida depois);
  - prefeito, governador e presidente não disputam o terceiro mandato seguido, que aparece desabilitado com o motivo;
  - quem tem cargo, coroa ou regime não faz bico nem entrega;
  - quem vive de patrimônio não é demitido: perde dinheiro na crise, com texto próprio. A demissão de quem é rico não vem com cesta básica.
- **Riscos:** os votos e os dilemas mudam o sorteio das vidas (o túnel inteiro muda), e uma estratégia pode passar a dominar.
- **Aceitação:**
  - cada bloco recebe de 15% a 35% dos últimos votos da cautelosa e da arriscada;
  - 0 falsos dilemas nos três bolsos;
  - 0% das vidas com mais de 8 anos seguidos no mesmo cargo executivo, e 0 bicos em ano de mandato;
  - 0 demissões de quem vive de patrimônio, e no máximo 30% das vidas de família muito rica com pai ou mãe demitido;
  - nenhuma estratégia dominante.
- **Prioridade:** Alta · fecha o plano de correção do dono.
- **Estado:** feito (25/10, correção C3).


### I-113 · Filhos quando quiser
- **Problema:** o dono: "não posso escolher quando ter filhos". Hoje, o filho vem de storylets (o casamento, a gravidez surpresa, mais um filho), e quem reina sem filho perde a dinastia.
- **Módulos:** 2, 11.
- **Depende de:** nada.
- **Custo:** M.
- **Consome:** uma ficha do ano, dinheiro (o tratamento, a adoção) e a saúde.
- **Efeitos causais:** tentar ter um filho (com o par, a chance anda com a idade e a saúde), o tratamento de fertilidade e a adoção (com ou sem par); cada filho entra com a decisão de causa.
- **Riscos:** a demografia das vidas e o tamanho do save (até quatro filhos).
- **Aceitação:** teste das três vias; no túnel, a idade em que se tem o primeiro filho por estratégia.
- **Prioridade:** Alta.
- **Estado:** proposta (bloco K).

### I-116 · O sistema acadêmico completo
- **Problema:** o dono: "mais diplomas, mais graduações, sistema acadêmico completo".
- **Módulos:** 2, 11.
- **Depende de:** nada.
- **Custo:** G.
- **Consome:** anos, mensalidade e fichas.
- **Efeitos causais:** a graduação (curso por área, pública ou particular), o mestrado, o doutorado e a pós, com bolsa, diploma e o que cada um abre nas carreiras.
- **Riscos:** a saturação e o portão das assinaturas.
- **Aceitação:** cada diploma abre ou melhora pelo menos uma carreira; o túnel mede quem chega a cada nível.
- **Prioridade:** Média.
- **Estado:** proposta (bloco L).

### I-117 · Carreiras completas e mais profissões
- **Problema:** o dono: "mais profissões, sistemas de carreiras completo". Hoje, 49 profissões com cargos e promoção.
- **Módulos:** 2, 4.
- **Depende de:** I-116.
- **Custo:** G.
- **Consome:** nada novo.
- **Efeitos causais:** mais profissões, a carreira com mudança de área, o empreendedorismo dentro da profissão (o consultório, o escritório) e a aposentadoria por carreira.
- **Riscos:** a saturação.
- **Aceitação:** o túnel mede a diversidade de carreiras por mil vidas.
- **Prioridade:** Média.
- **Estado:** proposta (bloco L).

## Defeitos conhecidos

Da auditoria de 12/10 (`docs/auditoria-universo.md`). Cada um é corrigido num commit com teste, quando a fatia que mexe naquela parte passar por lá, ou antes se ficar barato.

| Id | Defeito | Onde | Gravidade | Estado |
|---|---|---|---|---|
| D-01 | A coroa vai para a pessoa errada quando quem herda é o par ou o amigo | `herdeiro.ts:437` | Média | corrigido (bloco F, I-106: quem herda recebe a sucessão, seja quem for) |
| D-02 | Qualidades herdadas guardam a idade da geração anterior (`marcaHa` erra a partir da 2ª geração) | `herdeiro.ts:205-208` | Média | aberto |
| D-03 | Dá para ser eleito presidente sob o regime | `poder.ts:59-73` | Média | corrigido (bloco F: sob o Regime, não há eleição geral) |
| D-04 | O monarca coroado continua na carreira de antes e pode ser demitido | `carreira.ts`, `trabalho.ts`, `96-linhagens.json` | Média | corrigido (bloco F: quem tem cargo não é demitido, e a coroa leva a carreira) |
| D-05 | Quatro storylets fazem reforma fora do limite de uma por ano | `99-pais.json` | Baixa | aberto |
| D-06 | A morte do corpo pode sair rotulada como violência | `morte.ts:23-24` | Baixa | aberto |
| D-07 | Os limites do câmbio divergem entre o motor e o campo | `diplomacia.ts:291`, `campos.ts:129` | Baixa | aberto |
| D-08 | O agendado que deixou de valer some sem registro | `diretor.ts:91-93` | Baixa | aberto: a agenda inteira está fora do livro (fatia 1.3) |
| D-09 | Operações da interface que falham em silêncio, e regras copiadas do motor | `App.tsx:154-157`, `Dinheiro.tsx`, `Pais.tsx` | Média | aberto (I-84) |
| D-10 | A chave de assinatura do APK está no repositório | `android/app/build.gradle` | Alta (segurança) | decisão do dono |
| D-11 | O APK sai sem testes e antes do CI terminar | `.github/workflows/android.yml` | Média | aberto |
| D-12 | O save sem cópia nem exportação: JSON corrompido apaga a memória | `src/jogo/salvar.ts` | Média | corrigido (fatia 1.3) |

## Conselho SISIC · 19/12/2026

Delegar o grupo inteiro desde a primeira empresa. Sete perspectivas avaliam o caixa, os produtos, os fornecedores, a escala e a expansão internacional. Mostrar o pró-labore, a origem das entradas, as despesas e as razões dos investimentos. Preservar o modo manual e validar o jogo antes do APK.

## Horizontes · 20/12/2026

- Problema. Fazer a empresa mudar uma vida, depois uma cidade e, com gerações de trabalho, o futuro da civilização. Manter as decisões íntimas nas mãos de quem joga.
- Módulos 1 a 8 e 10 a 13. Depende do livro, da família, da sucessão, das subsidiárias, do SISIC e da pesquisa pública.
- Custo G. Carteira limitada de projetos, um ciclo anual por programa ativo, histórico de marcos e cenários futuros separados.
- Consome caixa real do grupo, tempo, adesão voluntária e renda pessoal. Aplicações em cadeia abrem novos mercados, cuidados e dilemas.
- Riscos de regressão. Dupla contagem de vendas, vazamento de escolhas pessoais entre gerações, decisões repetidas, saltos de tempo e falsa precisão científica.
- Aceitação. Conferir partidas com e sem adesão, herança, falta de caixa, votos e desistência, ciclos de ficção, telas de celular e contas. Prioridade alta. Primeira versão jogável concluída em 20/12/2026.

## A história de volta · 25/12/2026

O dono pediu para corrigir as causas e firmar o básico antes de crescer. Ficam para depois, nesta ordem:

- **I-204 · A chave do app.** A chave que assina o APK e a senha dela estão no repositório público. Trocá-la pode pedir que cada pessoa exporte o save e reinstale: é decisão do dono. *(26/12: o dono disse sim à preparação. A passagem de chave do Android evita reinstalar; ver `docs/chave-do-app.md`.)*
- **I-205 · Mais gente do bairro em cena.** Lúcia, Ravi e Bia só aparecem em falas soltas; cada um merece a própria cadeia, como a de Helena. *(26/12: feita na I-230.)*
- **I-206 · A pesquisa que muda a vida.** Cada descoberta devia abrir uma ação ou uma história, e não só um serviço.
- **I-207 · Países, serviços e ciências novos.** Só depois que as três de cima estiverem firmes.
- **I-208 · A CPU por vida.** O perfil de dezembro é plano: nenhuma função passa de 4% do tempo. Baixar pede guardar entre anos o que hoje se recalcula (as empresas de quem joga, o patrimônio).

## Teste antes, escale depois · 26/12/2026

De um catálogo de mil ideias do dono (40 temas × 25 formas de gastar) e da partida dele na geração 12. O catálogo repete a mesma frase com o tema trocado; o que vale é a regra: teste pequeno, medida, conserto, e só então escala.

- **I-209 · Testar uma ideia no bairro.** Feita: três temas (`91-piloto.json`). A medida traz sempre um ganho e um estrago, e espalhar sem consertar costuma espalhar o estrago.
- **I-210 · Mais temas para o teste.** Candidatos do catálogo: moradia, água, floresta urbana, línguas ameaçadas, preparação para catástrofe. Um tema só entra com um efeito ruim próprio, que mude a decisão.
- **I-211 · As formas que são histórias.** Do catálogo, três viram cena e não só gasto: a caça ao tesouro, o desafio de 24 horas e o campeonato estranho. *(27/12: feita, 59-o-que-se-descobre.json; falta o campeonato estranho.)*
- **I-212 · As partidas de séculos.** Os saves de antes da etapa 02 têm um PIB que passa de 2^53 reais: a conta segue, sem o último real. Uma reforma da moeda que corte zeros resolveria, mas muda os números de quem joga: é decisão do dono.
- **I-213 · Mais escolhas para quem já ganhou.** Na partida do dono foram onze escolhas em onze anos, com 156 histórias possíveis. Medir no túnel quantas escolhas por ano tem quem passa de R$ 1 bilhão antes de mexer no ritmo.

## As frentes · 26/12/2026

O dono pediu, de uma vez, conteúdo para quem já joga há séculos e clareza para quem chega. A causa comum do tédio: a riqueza cresce para sempre, e o que ela decide acaba. Regra desta leva: cada frente gasta dinheiro de verdade, muda o país, o mundo ou uma pessoa, e nenhuma se esgota.

- **I-214 · O salário e o bônus de quem é dono.** Quem joga escolhe quanto a empresa lhe paga, com ou sem conselho, e responde ao bônus dos anos bons: aceitar, dividir com a equipe, deixar na empresa ou mandar para a ciência. Cada resposta muda gente, marca e caixa.
- **I-215 · Um mundo de 195 países.** 194 nações mais o Brasil (fictícias até 27/12; de verdade desde a I-255), cada uma com gente, renda, governo, ideologia, fé e o que falta ao povo dela. As empresas entram onde o Estado não chega (água, energia, saúde, escola, rede, transporte, comida, crédito).
- **I-216 · A hierarquia que decide sozinha.** Gerência local, conselho regional e conselho global, cada um com a sua alçada, a sua parte do caixa e, se quem joga quiser, alguém da família no comando.
- **I-217 · A pesquisa que não acaba.** 300 linhas escritas uma a uma, dez passos em cada (3.000 passos), e depois gerações sem fim. Cada área muda uma coisa medida: a saúde pública, a idade em que se morre, o crescimento, o custo de entrar num país, o caminho para o espaço.
- **I-218 · O espaço além da Terra.** Da órbita baixa à estrela vizinha, dependendo da pesquisa, com receita, gente morando lá e níveis sem teto.
- **I-219 · O Estado com órgãos.** Oito ministérios com secretarias e autarquias; quem governa nomeia e dá autonomia, e a autonomia sobrevive ao mandato.
- **I-220 · Licitações.** Obras que nascem do que falta ao país, preço escolhido por quem disputa, contrato com proteção para quem ganha, entrega que muda a estatística e o escândalo de quem governa e ganha a própria licitação.
- **I-221 · Negócios dentro do negócio.** 96 frentes (oito por setor), da carrocinha ao centro de dados, que a empresa abre uma a uma.
- **I-222 · Gente com planos.** Cada adulto da vida de quem joga quer alguma coisa, junta dinheiro, tenta, consegue ou não; quem joga pode ajudar.
- **I-223 · Os grandes feitos.** O que fazer com trilhões parados: obras que se repetem em escala crescente, com reação do mundo.
- **I-224 · Emprestar com destino, reformar e abrir.** O empréstimo ao Tesouro com destino e o imóvel que se reforma ou se abre ao povo.
- **I-225 · Telas em abas.** Uma pergunta por aba, o próximo passo em cima, o detalhe num toque; explicação completa só para quem está começando.
- **I-226 · Mais governos e mais políticas.** Blocos com outras ideias (verde, trabalho, costumes) e políticas de obras, ambiente, trabalho e cultura.
- **I-227 · Os limites da economia.** A bancada de 100 gerações mostrou a renda do espaço maior que o país, e o PIB indo a zero. O que o mercado compra, o que o país constrói num ano e o dinheiro parado têm limite.
- **I-228 · O que se gasta acaba.** Carro, moto e cavalo têm idade; imóvel e mídia têm piso.
- **I-229 · Explicar só para quem chega.** A partir da terceira vida, as explicações se recolhem; o preço e o risco nunca somem.

## O que fica · 26/12/2026

De um pacote de 36 capítulos que o dono trouxe. Ele deu autonomia com um limite: nada que acrescente de verdade ao jogo se perde. O que não entrou agora fica aqui, com a ordem em que rende mais.

- **I-230 · Quinze cenas em quatro histórias.** Feita: Lúcia e as sextas da escola, Bia e a voz na gravação, Ravi e a cerca da mata, Odete e os sessenta pares (`59-o-que-fica.json`). Um favor que vira obrigação, uma medida que esconde quem sumiu.
- **I-231 · Quatro defeitos de causa.** Feita: o preço do teste no bairro só aparecia depois de pago; a pesquisa do conselho terminava como sua; duas recompras viravam uma na ata; o programa do bairro parava sempre pelo mesmo motivo (`test/causas-verdadeiras.test.ts`).
- **I-232 · Envelhecer com escolha.** Quem criou a van não consegue mais subir o degrau. “Se eu quisesse ficar em casa, tinha mandado entregar o pão.” A disputa é por continuar indo à praça, e a pessoa pode recusar toda ajuda. *(27/12: feita, 59-vida-inteira.json.)*
- **I-233 · Cinco pilotos com prejuízos diferentes (abre a I-210).** Moradia (o aluguel expulsa), água (a parte baixa perde o que a alta ganha), árvores (a sombra tira lugar da feira), língua (nove jovens não se reconhecem na escrita escolhida) e preparo para catástrofe. *(27/12: feita, 91-piloto.json.)*
- **I-234 · Herdeiros e objetos.** A herança separa dinheiro, promessa, saber e lembrança: a caixa de formas de sapato vai para alguém; o turno voluntário acaba; o projeto aberto pergunta se continua, muda ou fecha. *(27/12: feita em parte, 59-o-que-se-descobre.json: a caixa e o caderno; faltam o turno voluntário e o projeto aberto.)*
- **I-235 · Infância com ofício.** Aos oito, desmontar o sapato para descobrir por que molha; aos 14, levar à feira da escola um projeto que ainda não funciona. A caixa volta décadas depois. *(27/12: feita, 59-vida-inteira.json.)*
- **I-236 · Voltar a estudar.** O curso noturno de quem parou: presença, prova e um trabalho em dupla, com o último ônibus no caminho. *(27/12: feita, 59-vida-inteira.json.)*
- **I-237 · A sociedade entre irmãos.** A irmã salvou a primeira venda e quer sair para estudar. A dívida paga em dinheiro continua aberta na memória. *(27/12: feita, 59-vida-inteira.json.)*
- **I-238 · Tempo livre sem virar carreira.** Roda de canto, estrelas, conserto de brinquedo, costura, cozinha de domingo. Parar não é fracasso. *(27/12: feita, 59-vida-inteira.json; estrelas, brinquedo e canto; faltam costura e cozinha.)*
- **I-239 · A notícia errada.** Uma foto da fila diz que ninguém se formou. A correção só chega a quem ouviu a primeira versão, e a vaga perdida não volta com desculpa. *(27/12: feita, 59-o-que-se-descobre.json.)*
- **I-240 · Nova Serrana, MG.** Feita (28/12): `vagas.ts`, `79-calcado.json`. O polo de calçados como cidade de origem e de mudança; mexeu no sorteio do nascimento, e por isso foi medida sozinha.
- **I-241 · A encomenda como contrato.** Pares aceitos, adiantamento e vencimento dentro da empresa: é Odete no simulador de empresas. *(27/12: feita, como cena, em 59-o-que-se-descobre.json; em 28/12, o contrato entrou no simulador: `negocio.ts › aceitarEncomenda`.)*
- **I-242 · Dois usos para a mesma máquina.** A encomenda e a pesquisa querem o mesmo turno: reduzir, terceirizar ou adiar a manutenção. *(27/12: feita, 59-o-que-se-descobre.json.)*
- **I-243 · Vender a conta a receber e a cooperativa de garantia.** Quem compra a dívida assume o atraso; o fundo divide o que tem quando a perda é maior que ele. *(27/12: feita, como cena, em 59-o-que-se-descobre.json.)*
- **I-244 · O que custa caro depois do primeiro bilhão (completa a I-211).** A caça ao tesouro, a plateia que não se compra, o controle que se perde ao dividir a autoria. *(27/12: feita, 59-o-que-se-descobre.json.)*
- **I-245 · Treze descobertas, treze consequências (abre a I-206).** Quatro já têm pergunta em cena. Faltam nove: a tarde livre, a torneira da última casa, a roupa sem a foto, a companhia para a praça, o objeto que a moradora quer montar sozinha, o guichê que fechou, a bateria disputada, o diploma que só vale de um lado, a placa ou a bolsa. *(27/12: feita, 59-o-que-se-descobre.json.)*
- **I-246 · Os sete marcos da órbita, revistos (não entra, 28/12).** O painel da missão saiu da tela em dezembro; só termina o que já estava em curso num save antigo. A órbita vive no espaço das frentes e nas cenas.
- **I-247 · Robôs que param (feita, 28/12).** Manutenção, peça e gente treinada: a máquina parada e a peça atrasada no mesmo dia são uma parada só.
- **I-248 · Duna e Vale de Vidro (feita com países de verdade, 28/12).** Um porto que fecha parte do ano; um país de duas línguas em que o diploma exige prova em praça pública. Cabem nas 194 nações como histórias próprias. Desde a I-255 os países são reais: a cena precisa ser verdadeira no país em que acontece, ou acontecer numa cidade fictícia dele.
- **I-249 · Emendar o que se vota (feita como história, 28/12).** O painel da votação saiu da tela em dezembro; a ideia virou a luz da rua de baixo, em `76-negocio-e-gente.json`: proposta, emenda, prazo e o nome de quem responde.
- **I-250 · Quarenta e nove profissões em cena (feita, 28/12).** Uma cena por ofício, com um dilema que só ele tem. Junto: o emprego da história virou profissão (efeito `emprego`), e o nome no ofício pesa na promoção, na demissão e na próxima vaga.
- **I-251 · A rede de países tem dono (feita em 26/12).** As operações lá fora eram de quem joga e pagavam à empresa que tivesse mais caixa livre: uma mercearia de R$ 182 mil recebeu R$ 2 bilhões num ano (semente 3559097140). Agora a rede é da empresa que a montou: o valor mora em `empresa.fr_rede`, entra no preço (venda, bolsa, recompra, fusão) e vai com ela na venda, na fusão e na herança. Trocar a empresa que paga passa a rede; com sócios, a que recebe compra pelo valor.
- **I-252 · O espaço e as patentes também têm dono (feita em 26/12).** O mesmo conserto da I-251, com a mesma dona (`dona.ts`): o espaço vale 7 anos de renda, as patentes, 4.
- **I-253 · A rede, o espaço e as patentes no patrimônio (feita).** O valor deles entra no preço da empresa, mas não no patrimônio de quem joga nem na conta da partilha: ele só vira dinheiro na venda. Medir antes na bancada de 100 gerações.
- **I-254 · A medida da bolsa pela ordem (feita, 28/12: o portão usa a ordem e o relatório mostra as duas).** A correlação linear entre o crescimento da empresa na bolsa e o humor do mercado oscilou de 0,12 a 0,39 em 10.000 vidas, conforme a versão. Em 2.000 vidas, pela ordem dos valores, ela deu 0,54 antes e 0,49 depois de "Uma vida inteira". Hipótese a conferir nas 10.000: poucos saltos enormes puxam a conta. Trocar a medida pede conferir a meta com ela.
- **I-255 · Os 194 países de verdade.** Pedido do dono em 27/12: os nomes e os dados eram inventados. Nome, gente, renda e o que falta saem de fontes públicas (`docs/paises.md`); a mecânica e os saves ficam como estavam. Feito em 27/12.
- **I-256 · Os blocos lá de fora são de verdade.** Pedido do dono em 27/12: USMCA, OCX, União Europeia e Mercosul no lugar dos quatro inventados, com PIB, crescimento, preços e comércio de verdade (`docs/paises.md`). Os ids e a mecânica ficam; o save antigo ganha os nomes. Só os 44 países membros têm bloco. Feito em 27/12.

## Depois da entrega · 27/12/2026

De um pacote de auditoria da versão dos países de verdade, com 36 cenas. Os defeitos foram reproduzidos em teste antes de mexer (22 falhavam).

- **I-257 · Trinta e tantos defeitos de causa e de conta.** O contrato dava garantia com o mesmo caixa várias vezes, o bônus de um ano valia para outra empresa, sair de um país rendia mais do que entrar, a multa do atraso sumia quando faltava caixa, o sorteio de um lance mudava o de outro. Cada um tem teste em `test/depois-da-entrega.test.ts`. O mercado e o território continuam medidas diferentes, de propósito: população atendida é gente, presença é lugar.
- **I-258 · Seis histórias que continuam as sextas.** Odete e a encomenda da escola, a chave de Lúcia, a cadeira a menos na mesa de quem perdeu a maioria, a obra e os dois inauguradores, o que a rádio não gravou, a aluna da oficina que escreve da órbita. Cada uma anda sozinha, tem saída sem dinheiro e só cita o que aconteceu. Feito em 27/12, 28 cenas em `59-portas-abertas.json`.

## A partida observada · 27/12/2026

De uma vida exportada pelo dono (um grupo de 24 empresas, sexta geração).

- **I-259 · A volta ao tamanho não é recessão.** Com a produção acima da renda potencial, a tendência fica negativa e os limites fixos chamavam vinte anos de recessão. A fase passa a olhar o desvio da tendência quando ela é negativa. Feito em 27/12.
- **I-260 · O emprego anda com a produtividade.** Vendas pela produtividade de 2026 davam um quarto do país empregado por 6% do PIB. Feito em 27/12.
- **I-261 · Evento com uma opção só.** As ofertas pela empresa da holding, o "e agora?" de quem já tem fortuna e a vaga negada por quem tem 24 empresas. Feito em 27/12.
- **I-262 · O observador separa o que se faz com o dinheiro.** Doar, governar e planejar filhos contavam como empresa. Feito em 27/12.
- **I-263 · Uma ordem para a lista.** Quarenta e dois lances e dezessete vendas de bens, um por um. Feito em 27/12.
- **I-264 · Acontecimentos na escala da fortuna.** De 44 escolhas, 5 mexeram menos de 0,001% do patrimônio. Rever quais ainda têm peso na história e quais deviam parar de aparecer para quem tem trilhões. Feito em 27/12: 43 cenas com a conta que cresce (`escala`), 53 do dia a dia com limite de patrimônio e 10 cenas novas do tamanho da fortuna.

## O Observatório que acha erros · 28/12/2026

Pedido do dono: "expandir o algoritmo de observação do player e do game com IA neural generativa, usar o que aprendemos e ensinar o Observatório a encontrar erros de todos os tipos".

- **I-265 · O inspetor.** Os erros achados à mão em dezembro (preço escondido, número que não bate com a conta, causa que não existe, botão que não faz nada, opção única, recessão sem fim, lucro sem risco, comando repetido, frase quebrada) viram detectores que olham cada comando da vida. Só leem.
- **I-266 · A rede do mundo.** Uma rede neural generativa pequena aprende, com vidas observadas, como um ano vira o outro; imagina futuros e aponta o ano que ela não geraria, dizendo qual número. Só vale se achar, em vidas que ela nunca viu, erros plantados que a régua simples não acha.
- **I-267 · O jogador neural.** Outra rede aprende a sequência das decisões e o gosto nas escolhas (de robôs, ou do arquivo que quem joga exporta) e joga vidas novas: no jeito aprendido, ou curiosa, indo aonde ninguém vai. O inspetor vê tudo.
- **I-268 · A vida de quem joga também é inspecionada.** No aparelho, sem nomes nem textos: o que o inspetor achou vai junto quando a pessoa exporta.

Feito em 28/12: as quatro. A rede do mundo ganhou da régua na dívida e na empresa e empatou no resto; imaginar décadas e comparar versões não ganharam e saíram.

## Dinheiro com dono: a auditoria externa de 27/12 (28/12/2026)

Uma auditoria da versão `fcb066f` trouxe 13 defeitos e 10 decisões em aberto. Os 13 procediam.

- **I-269 · Uma conta só do dinheiro preso.** A garantia de uma obra pública e o bônus da pesquisa têm dono. Dividendo, salário, recompra, aporte, obra e compra leem a mesma conta; só as contas do ano podem usar.
- **I-270 · A parte que chega por dois caminhos.** O preço de uma fração leva as empresas de baixo, e encerrar a sócia não apaga a parte que se tinha por ela.
- **I-271 · Quem paga a recompra.** Com pouca ação à venda, comprar rende mais voto que cancelar. A tela diz onde a parte chegaria pelo outro caminho e separa "falta dinheiro" de "ninguém quer vender".
- **I-272 · O texto diz o que a conta diz.** Centavos, porcentagens próximas e plural pelo número que se lê.

Feito em 28/12: as quatro.

Propostas da mesma auditoria que valem uma fatia, por fazer (dizem como o mundo responde, sem motor novo):

- **I-273 · Quem paga as ações (feita, 28/12).** Escolher, antes de confirmar, entre a empresa e a dona dela, com o voto de cada caminho lado a lado.
- **I-274 · A cisão (feita, 28/12).** Separar uma empresa em duas e, um ano depois, a antiga subsidiária decide se continua comprando de quem a vendeu.
- **I-275 · O conselho presta contas (feita, 28/12).** Cada proposta com a previsão, e um ano depois o que se previu ao lado do que aconteceu.
- **I-276 · Quem fica com a descoberta (feita, 28/12).** Uma empresa financia, outra opera, e uma comunidade pede acesso: vender só numa região, abrir ou esperar.
- **I-277 · A herança que ninguém quer tocar (feita, 28/12).** Um filho recusa o cargo, o outro sabe tocar a fábrica e precisa de renda. Treinar, contratar gestão ou vender uma parte.
- **I-278 · O turno da noite (feita, 28/12).** Alguém da família trabalha à noite e quer estudar: mudar a escala, aceitar prazo maior, contratar ou perder a matrícula.
- **I-279 · O boato que volta corrigido (feita, 28/12).** Uma notícia pela metade corre pelos círculos; corrigir em particular, abrir os papéis ou calar para proteger alguém.
- **I-280 · A cadeia de fornecedores (feita, 28/12).** Peça importada, contrato em real e venda a prazo: outro fornecedor, estoque ou renegociar o prazo.
- **I-281 · A última janela de abastecimento (feita, 28/12).** Manter a base distante com peça de reserva, remessa periódica ou menos serviço.
- **I-282 · O custo de prometer (feita, 28/12).** Quem ganhou uma obra pública e quer o dinheiro para outra coisa ouve a diretora da escola: pagar mais gente, subcontratar ou negociar o prazo. O efeito no bairro só chega com a obra entregue.
- **I-283 · Quem compra tem o dinheiro.** Feita (28/12): a venda de uma empresa cabe no que um comprador junta (20% do PIB, metade do mercado). O mesmo limite vale na estreia da bolsa. Na liquidação das frentes, quem paga é do país da operação, e a venda fica perto de 1% do PIB dele (há teste para os 194).
- **I-284 · Quem morreu não sente mais nada.** Feita (28/12): os efeitos pulam quem morreu, com o validador e a auditoria de guarda.
- **I-285 · Toda decisão com a causa certa (feita, 28/12).** O lobby, o produto novo, a doença do colega, a aposentadoria do irmão, os convites e a sede criada depois apontam a entrada que os causou; a troca de papel leva traço, trabalho e qualidades para o livro.
- **I-286 · A escolha que se sente (feita, 28/12).** Medido em 400 vidas: 21,3% das escolhas voltavam como causa em até 15 anos; agora, 31,7% (nas cenas com pessoas, de 15,9% a 48,3%). O costume (`costumes.ts`) junta as escolhas pequenas, e 26 cenas citam duas delas; 17 continuações cuidam do que ficava no ar. Fica para depois: as cenas de empresa e de investimento, que respondem em números e não em cena.
- **I-287 · A faculdade por dentro (feita, 28/12).** As notas de cada ano, a mensalidade, o estágio, uma cena por curso, o último aviso e o que o histórico leva para a primeira vaga (`faculdade.ts`). Falta: o curso técnico separado da faculdade.
- **I-288 · M1, M2, M3 e M4 separados (proposta do dono, 28/12).** O dinheiro que circula vira camadas: a conta corrente e o papel-moeda (M1), a poupança e os títulos dos bancos (M2), os fundos (M3) e os títulos públicos com o público (M4).
  - **Motivo:** hoje `moeda.ts` tem duas camadas, a base e o circulante que o crédito cria. O juro muda quanto se empresta, mas não de onde o dinheiro sai: guardar na poupança e deixar na conta são a mesma coisa para o país.
  - **Depende de:** `moeda.ts` (a soma do mundo dá zero), `carteira.ts` (o que cada um guarda), `tesouro.ts` (os títulos) e a Selic de `pais.ts`.
  - **Riscos:** criar números que nada lê. Cada camada precisa mudar uma decisão (o crédito, a inflação ou o preço do título), pela regra das variáveis. Mexe na economia, então pede a bancada de 100 gerações.
  - **Estado:** feita (28/12, `camadas.ts`): as camadas saem do estado, e cada uma pesa num lugar (a inflação, o crédito das empresas, a taxa do título).
- **I-289 · A rede neural dentro do jogo (proposta do dono, feita, 28/12).** Quem continua a história sem ser jogado passa a viver por uma rede, cada um com o seu jeito.
  - **Motivo:** o jogador neural (I-267) e a rede do mundo (I-266) só existem na bancada. No jogo, a rede jogaria os herdeiros que quem joga não controla depois da morte, e tornaria possível passar gerações rápido, em eras, com quem joga acompanhando.
  - **Tamanho:** o que limita é o treino, não o espaço. A rede do jogador é pequena perto do conteúdo; um milhão de pesos ocuparia cerca de 4 MB. O tempo no celular ainda não foi medido.
  - **Determinismo:** com pesos fixos por versão, a mesma vida sai igual. A versão dos pesos entra no save, senão uma atualização muda a gravação e o caminho não tomado.
  - **Qualidade:** hoje ela imita os robôs. Para jogar melhor que eles, precisa aprender jogando, com um objetivo (a felicidade, o legado).
  - **Depende de:** `scripts/neural/`, `robos.ts`, `herdeiro.ts` e `caminho.ts`.
- **I-290 · O observatório que ensina a rede (proposta do dono, 28/12).** O jogo colhe o que o observatório já registra, um servidor treina a rede e separa o que parece defeito, e a rede nova chega na atualização seguinte. Usar a rede roda no celular; treinar roda fora.
  - **Decidido (28/12):** sem servidor. O registro só sai do aparelho quando quem joga exporta, com a permissão visível desde a abertura; a rede segue na bancada (`docs/visao/constituicao.md`, lei 10).
  - **Cuidados:** consentimento claro, sem nomes nem texto da vida, com como apagar.
  - **Primeiro passo:** treinar com os arquivos que quem joga já pode exportar pelo menu.
- **I-291 · O caçador noturno (feita, 28/12).** Toda noite, 800 dinastias na auditoria e 10.000 vidas no túnel com a semente da data (`.github/workflows/noite.yml`). O que quebra abre uma issue com o comando que reproduz; o que se corrige entra na catraca (`scripts/catraca.json`) e ganha teste.
- **I-292 · Os sete buracos (pedido do dono, feita, 28/12).** As pessoas do mundo agem por desejo próprio (Mirmídones), emprego com vaga (Ergane), herança com causa e quem herda pela árvore (Nornas), filhos (Cloto), eras (Chronos) e a pobreza que pesa (Pênia). Cada um com o número antes e depois. Medido em 28/12 (800 vidas): 59,6% chegam aos 45 anos sem filho, mas um dos quatro robôs nunca tem filho (100%), e os outros ficam entre 21,6% e 71,1%; por isso o sobrinho herda mais que o filho (378 contra 295). Quem nasce na extrema pobreza vive 70,9 anos, e quem nasce rico, 72,7.
- **I-293 · As leis de base como checagem do motor (pedido do dono, feita, 28/12).** Causa em toda mudança, soma zero no fim do ano, ordem fixa, teto de histórias, o acumulado e a mesma semente (`docs/visao/panteao.md`).
- **I-294 · O que dá vida (pedido do dono, feita, 28/12).** Dez mecânicas, uma por vez: Kairós, Hermes, Ploutos, Philia, Dike, Láquesis, Átropos, Gaia, Métis com Prometeu e Kratos.

- **I-295 · Medir a variedade (pedido do dono, feita, 28/12).** O túnel conta as cenas distintas que aparecem, as versões de cada uma (sem contar troca de nome ou de valor), as combinações de cena, escolha e desfecho, e quantas cabem numa vida. Roda de novo a cada motor, para mostrar o ganho.
- **I-296 · O panteão inteiro funcionando (pedido do dono, 28/12).** Tudo o que está em `docs/visao/` vira regra no jogo, na ordem do roteiro. Ficam de fora só o servidor e a fé, que o dono já decidiu.
- **I-297 · A faculdade que se vive (feita, 28/12, do teste do dono).** As cenas do curso ficavam na fila atrás das lembranças e sumiam em ano de eleição: 0,75 por curso virou 2,9. A prova volta para quem não passou, a renda da casa soma mãe e pai, e as notas aparecem na linha do tempo.

- **I-298 · O berço da época (feita, 28/12).** A família tinha dois irmãos em qualquer ano, e nenhuma criança morria. O nascimento agora segue a época e a classe (`cloto.ts`): quase cinco irmãos em 1900, dois hoje, e a perda pesa na mãe e em quem joga.
- **I-299 · Nascer no Império (feita, 28/12).** 1872 é o primeiro censo, e por isso o começo mais antigo com número de verdade. A escravidão aparece com seriedade: gente com nome, vontade e ofício, e uma abolição que não resolve o dia seguinte.
- **I-300 · O voto das mulheres (feita, 28/12).** Uma mulher era eleita prefeita em 1896. A lei de cada ano vale para quem joga, com um jeito de brigar com ela.
- **I-301 · Nascer na Independência (feita, 28/12).** De 1822 a 1871, o país muda na frente de quem joga: o imperador criança, o selo, o trem, o fio, a guerra, a Lei do Ventre Livre. As cenas voltam com quem foi ajudado ou não.
- **I-303 · A pobreza com rosto (feita, 28/12).** A pobreza já tirava anos de vida (62,7 contra 78,5 anos, em 600 vidas), mas em silêncio. Agora ela tem cenas na infância, no aperto e depois dele, e quase todas voltam.
- **I-304 · Quem fica pobre (medido, 28/12).** Depois dos 25, menos de 2% dos anos são de aperto em três dos quatro robôs (7% no arriscado). A causa não é a conta: os robôs insistem na faculdade e na vaga até entrar, e viram médicos e vereadores. É a liberdade de quem joga, e fica. O aperto de verdade mora entre 18 e 24 anos, e é lá que as cenas chegam.
- **I-302 · Antes da Independência (espera).** A colônia, a aldeia e o quilombo não cabem em emprego, banco, eleição e empresa. Precisam de regras próprias de sustento e de poder; com as de hoje, seriam só troca de palavras.
- **I-305 · O capital do grupo trabalha (pedido do dono, feita, 28/12).** O conselho lê o caixa, o resultado e a estrutura de cada empresa e põe o dinheiro parado para render (`capital.ts`).
- **I-306 · Sessenta empresas (pedido do dono, feita, 28/12).** O limite de 24 prendia quem já tinha uma holding.
- **I-307 · O edital, a pesquisa e os laboratórios (pedido do dono, feita, 28/12).** A construtora de fora disputa; a pesquisa termina o que começa, com a mesma conta nas duas telas; o laboratório é um destino para fortuna grande.
- **I-308 · O panteão jogado (pedido do dono, feita, 28/12).** "Não vi funcionando na prática": cada lei do jogo tem de aparecer numa vida jogada, e a medida roda em vidas simuladas e no navegador.
- **I-309 · O curso técnico separado da faculdade (feita, 29/12).** Dois anos à noite, de graça: eletrotécnica, enfermagem ou cozinha. Vale no lugar da nota exigida, pesa como diploma na vaga e já entra pelo segundo cargo. Oito cenas e uma ação (`85-tecnico.json`), com a volta dez anos depois.
- **I-310 · A gestora do patrimônio (pedido do dono, feita, 28/12).** "Ainda não uma empresa para cuidar de bens e investimentos": uma empresa de finanças do grupo aluga, aplica e, com ordem, compra imóveis (`gestora.ts`).
- **I-311 · A holding do tamanho do grupo (pedido do dono, feita, 28/12).** A entrada e a estrutura fixas travavam quem tinha um negócio pequeno.
- **I-312 · Todo toque responde (pedido do dono, feita, 28/12).** "Clico no botão, porém não muda as opções": a ordem que não cabe diz o motivo.
- **I-313 · As obras de uma geração (pedido do dono, feita, 28/12).** "O tamanho do meu capital parece ser gigante demais até para o que foi feito para ele": o maior feito custava 3,5% da fortuna dele (`geracao.ts`).
- **I-314 · Nenhum botão mudo (pedido do dono, feita, 28/12).** "Esses botões na tela não estão funcionando": com a pergunta do ano aberta, todos os botões do conselho ficavam desligados e calados (`carteira.ts › soPreferencia`, `test/botoes.test.ts`).
- **I-315 · O conselho obedece em qualquer época (pedido do dono, feita, 28/12).** Numa vida em 1960, 75%, Crescer e Convidar não faziam nada: toda ordem `horizonte` só existia a partir de 2022 (`tempo.ts › SEM_IDADE`).
- **I-316 · O segundo filho (pedido do dono, "os nascimentos da Cloto", feita, 28/12).** Medido de novo: de 76% a 82% têm par aos 40, e quem fica sem filho quase sempre escolheu ou não teve par. Faltava o segundo filho: a regra parava no primeiro (`familia.ts › assuntoDoSegundo`).

### As incoerências que o dono achou jogando, e as que a leitura das vidas achou (28 e 29/12)

"Mudei de país e os dados são os mesmos"; "E os botões"; "Incoerências"; "Manda os 5". O que segue saiu das partidas dele e de vidas jogadas no navegador e lidas do começo ao fim. Tudo feito.

**Onde se vive**
- **I-319 · O país de onde se mora.** O cabeçalho, a folha País e a Cidade mostram o país, o governo e a economia de lá (`la-fora.ts`, `PaisDeLa.tsx`). O herdeiro abre a vida na cidade e no país onde morava (`herdeiro.ts`).
- **I-339 · O amor e o casamento fora do Brasil.** As cenas de cartório, festa e namoro têm versão de lá.
- **I-340 · A história marcada no Brasil expira** depois de seis anos fora: a obra da rua antiga não chama quem mora em Lisboa.
- **I-337 · Quem mora longe não está na cozinha.** A condição `perto` e as visitas de `mundo.json › visitas` (a pessoa chega de mala, na semana dela).
- **I-342 · `emCasa`:** a cena que se passa em casa não acontece na casa de repouso nem noutra cidade.

**Dinheiro**
- **I-320 · Uma regra só para pagar (`bolso.ts`):** o que se paga olha a conta e os investimentos, e a recusa diz quanto custa e onde está o dinheiro.
- **I-325, I-355, I-369 e I-379 · As contas do ano fora da cena.** Linha própria, com as partes que pesaram pelo nome (padrão de vida, parcelas, remédios e cuidados, inflação do dinheiro parado), e só quando mudam em relação às que a linha do tempo já mostrou (`formato.ts › contasSaoNoticia`).
- **I-326 e I-363 · O bico se explica.** De onde veio, quanto foi e para onde; quem tem reserva não vive de bico nem de auxílio.
- **I-362 · A mesada** sai do bolso do pai ou da mãe, com o valor do ano.
- **I-344 · `soSeCabe`:** a escolha que exige um dinheiro que a pessoa não tem não aparece como se coubesse.
- **I-345 · A conta da criança é da família.**
- **I-352 · A conta do cuidado acaba com a pessoa** (`custoDeCuidar`).
- **I-374 · Cada herança conta de novo.** `herdou` era para sempre, e a herança dos pais ficava muda se a avó já tivesse deixado algo. `eu.heranca` diz quanto caiu, e a fortuna tem cena própria (`o_numero_novo_na_conta`).
- **I-377 · Quem tem fortuna não vê bico, Pix pedido nem auxílio.**

**Trabalho e estudo**
- **I-321 · O diploma pesa na vaga da área** e é ele que explica a porta aberta.
- **I-331, I-336 e I-341 · A decisão do diploma no ano da formatura,** também para quem já trabalha; o primeiro emprego e a formatura passam na frente da agenda.
- **I-330, I-349 e I-357 · Quem herda tem uma profissão do jogo,** com salário, cargo e diploma do ano certo.
- **I-332 e I-380 · Quem tem chefe.** Dono, autônomo e aposentado não têm; o mecânico que virou dono de oficina deixa de ter (`CARGO_DE_DONO`). A cena de "seu chefe" e a proposta de emprego remoto pedem isso.
- **I-361 · A cena que oferece vaga dá um emprego de verdade** (`emprego`), com salário e profissão.
- **I-364 · O balcão do INSS aos 65** para quem nunca foi pedir.
- **I-366 · "Voltou a trabalhar" não se diz de quem nunca trabalhou** desde que você nasceu (`achou_trabalho`).
- **I-368 · A linha da profissão:** quem vive do que tem responde o que põe na ficha (`vive_do_que_tem`).
- **I-371 e I-372 · A escolha do curso no ano certo;** promoção e demissão não caem no mesmo ano.

**Quem adoece e quem morre**
- **I-322, I-323 e I-373 · O velório tem cena no ano em que acontece** (`luto.ts`), e cada um morre do que vivia. A mágoa por não visitar só nasce da promessa quebrada.
- **I-324 · Quem cria a criança que ficou sem ninguém:** ela escolhe com quem vai morar.
- **I-328 · A saúde das outras pessoas volta para a da idade.** Metade das mães morria antes dos 70.
- **I-351 · A casa de repouso deixa marca** (`ator.em_repouso`), e as cenas seguintes sabem disso.
- **I-376 · Hospital e velório não viram rotina.** Doze anos entre uma pergunta de visita e outra; a segunda perda distante fica na linha da morte. As duas coisas tinham chegado a 11% dos anos adultos.
- **I-381 · Cada visita ao túmulo traz outra lembrança.** A mesma voltava três vezes na mesma vida.
- **I-382 · O sonho que você escolheu tem a vez.** Aos 15 a vida pergunta o que você quer dela, e em oito de cada dez vidas nenhuma cena do sonho aparecia: elas disputavam o sorteio com 1.300 outras. Agora têm fila própria (uma a cada cinco anos, no máximo), e o império, a fortuna e o amor ganharam o primeiro passo, para quem ainda não chegou lá: a esquina para alugar (e a segunda chance dela), a conta no envelope, o terreno do fim da linha (e a ligação, anos depois) e quem fala dormindo.
- **I-383 · O plano dos outros não ocupa a sua vida.** Quem volta para contar como acabou o plano dele aparece uma vez a cada catorze anos, seja quem for; o plano dos outros continua na folha Família.
- **I-384 · Quem herda vive o luto.** A primeira história da vida nova é o velório de quem morreu, com a abertura de causa; a abertura só diz "junto com" quem está vivo.
- **I-385 · A demissão só cita o que pesou:** a mágoa do chefe, quando ela dobra a chance, ou a recessão. No país que cresce, sem briga, ela não tem porquê.
- **I-386 · A previdência é uma decisão com volta.** Quem começou lembra que começou, e dos 55 aos 61, com dez anos de plano, a carta pergunta se é hora de parar.
- **I-387 · A fila cede a vez.** As cenas marcadas (o luto, os filhos, as voltas) ocupavam 43% dos anos com história, e o sorteio caiu de 29% para 15%: 137 histórias não apareciam em 2.000 vidas. Depois de um ano com história da fila, a que pode esperar espera um ano, e a vida de hoje fala (`AGON.filaCede`).
- **I-388 · O remate já lido não volta.** A ação de todo ano perde, do fim para o começo, as frases que esta vida já leu (`semRemateVelho`), e o "mais um ano" conta os anos ("pelo quarto ano seguido"). De 216 para 140 frases repetidas por vida.
- **I-389 · O save guarda a opção escondida.** A escolha que não é para esta pessoa (`soSeCabe`) voltava a aparecer para quem fechava o jogo com a pergunta na tela; quem achou foi o jogador neural.
- **I-390 · O diploma velho não é novo.** As propostas de emprego de quem se formou há cinco anos ou mais dizem isso.
- **I-391 · A cena fala da pessoa que se viveu.** Lido numa vida inteira: o pai que voltou não deixa dois pratos na mesa da mãe (`pai.voltou`); quem mora na casa de repouso não morre em casa; o irmão que saiu daqui não vem "conhecer" a cidade (`ator.saiu_daqui`); a carta da convocação só chega com a guerra de pé; o namoro não esfria no ano em que a pessoa adoeceu; o sonho de amor que não veio tem outra cena para quem tem alguém; o plano de amor não manda cortar a pizza (`eu.plano_avisado`); nenhum porquê fala de você na terceira pessoa.
- **I-392 · O que toda vida lia cede a vez** (`soNova`): a máquina nova, o joelho da vizinha, o casamento do irmão e o velório de quem estava longe chegam só com a linha para quem os leu numa das três últimas vidas, e o ano fica para outra história.
- **I-393 · A dívida paga é uma ficha só:** "pagou R$ 15 mil da dívida", em vez de um gasto e uma dívida soltos.
- **I-394 · O mesmo aperto não volta no ano seguinte** (`tema`): o amigo que perdeu o emprego não bate à porta de novo com outro aperto antes de seis anos.
- **I-395 · A continuação do que você escolheu passa na frente** do que o mundo marcou, depois só da coroa e do velório.

**As outras pessoas**
- **I-343 e I-375 · Os sete pedidos da família têm resposta** (ver o mar, voltar à terra), e passam na frente do sorteio.
- **I-347 · A casa de quem ficou com o pai** (`guarda_do_pai`); **I-335 · a avó na mesa dos pais;** **I-327 · o pai ausente fora das cenas.**
- **I-353 e I-358 · O sonho perdido não volta à mesa,** o desfecho do plano diz o que a pessoa queria, e o que falhou espera doze anos.
- **I-365 · A concorrência troca de mãos** e diz para onde foi quem saiu (`rival_no_lugar`); **I-333 · o negócio de outro não leva o nome de quem joga.**
- **I-356 · O testamento só oferece quem existe.**
- **I-367 · A cena não supõe** mãe, avó, filho, carro ou chefe que a pessoa não tem.

**Ritmo e texto**
- **I-329 e I-350 · A frase inédita** (`inedito.ts`): o texto é sorteado de novo até sair um que esta vida não leu, e a mesma piada com outro nome é a mesma frase. Linhas iguais por vida: de 17,9 para 3,3.
- **I-346 · Notícia só quando é nova;** **I-354 · a etiqueta por assunto na linha do tempo.**
- **I-360 · A situação dura tem a vez** (`situacao`, `VEZ_DA_SITUACAO`): quem está sem trabalho, doente, devendo ou triste vê a cena disso antes de uma das outras mil.
- **I-370 · A história marcada tem prazo** (`vence`): o convite para a festa de três anos atrás não chega.
- **I-338 · `{faz}`,** o tempo que passou de verdade; **I-334 · um ano de cigarro não mata décadas depois.**
- **I-359 · O serviço grande de quem tem chefe** é outro do de quem trabalha por conta.
- **I-378 · O salto de faixa de riqueza é notícia** quando sobe duas ou mais de uma vez.

**Testes e segredos**
- **I-317 · Os robôs de tensão e os jogadores extremos no túnel** (`tensao.ts`): cada lei tem um robô que tenta quebrá-la.
- **I-318 · Dois segredos novos:** o exame na gaveta e o boletim na mochila.

**O que mais seis vidas inteiras mostraram (29/12)**
- **I-396 · O trecho é escolhido antes do efeito** (`fixarTrechos`): "refez as contas da aposentadoria" saía na primeira vez, porque a marca já estava lá quando o texto era montado.
- **I-397 · Ir ver quem mora longe custa a viagem de verdade** (`viagem: {perto, longe}`): a estrada para outra cidade, o avião para outro país. O amigo devolve o que levou, e o texto diz quanto (`transferir.devolve`).
- **I-398 · Direito é um curso** (era "negócios" para o advogado, o juiz e o delegado); os saves de antes passam para o curso certo.
- **I-399 · Quem está na sua vida tem a vez** (`VEZ_DAS_PESSOAS`): o pedido de padrinho, o segredo de família e a briga do casal disputavam o ano com centenas de cenas do mundo e não vinham nunca. Iniciativas com escolha por vida: de 9,2 para 11,3.
- **I-400 · Cerca de 20 palavras fora de época,** achadas por uma varredura de todas as linhas do motor.
- **I-401 · O cidadão de lá não renova visto.** Quem jurou a cidadania (ou chega com um passaporte que vale lá) tem os papéis em dia; antes, uma folha que faltava mandava embora quem já era de lá.
- **I-402 · A notícia do Brasil chega de longe** (`deLonge`, `fases › longe`): para quem mora fora, "o mercado do bairro trocou a marca do arroz" era o bairro errado.
- **I-403 · A pergunta que ficou de pé volta como foi feita,** sem outro sorteio das alternâncias: o amigo que perdeu a loja voltava, no mesmo ano, com um exame.
- **I-404 · Com duas filhas, a notícia diz qual;** os dois pais não dizem a mesma frase à mesma vizinha no mesmo ano; dois sonhos que acabam juntos são uma conversa só.
- **I-405 · A casa de repouso muda a rotina:** o filho não conserta mais a torneira de uma casa que não existe, e a prefeitura não tira o asfalto daquela rua.
- **I-406 · A segunda falta dói mais que a primeira** (`FERIDA_ABERTA`): a mágoa de quem nunca foi avisado tinha saído do jogo, e com ela sumiram o rompimento e as pazes. Agora, ferir quem ainda está ferido pesa quase o dobro. Vidas com um rompimento: de 1,3% (na versão no ar) para 0 e, com isto, 3,8%.
- **I-407 · O dia do sonho não espera na fila.** Um em cada cinco sonhos realizados morria com a cena marcada, atrás de outras histórias.
- **I-408 · A urna tem a vez no ano de eleição** (`VEZ_DA_URNA`).
- **I-409 · O primeiro elo das cadeias.** A aposta, a tatuagem, a sociedade com o amigo e a cidadania do bisavô quase não vinham, e com elas morriam as histórias que dependiam delas. O peso de cerca de 340 cenas raras foi medido em 680 vidas.
- **I-415 · A fila olha o prazo** (`diretor.ts › noUltimoAno`): quem está no último ano do prazo passa na frente e não cede a vez. Só 63% das histórias marcadas aconteciam (90% na versão no ar), e a pergunta "você vem me ver?" sumia nove em cada dez vezes. Com isto, 77%.
- **I-416 · A máquina que conversa tem época também para o conselho** (`ANO_DA_MAQUINA`): a trava só valia para a ordem de quem joga, e em 1967 o conselho descobria uma inteligência artificial.
- **I-417 · Quem reina não junta para a casa própria:** a rainha comprava a primeira casa, pedia linha de ônibus e se aposentava pelo tempo de serviço.
- **I-418 · O conselho e o bônus falam quando há novidade:** 71 linhas de "o conselho topou" e 27 de bônus em 456 de uma vida. Agora, o conselho fala de três em três anos ou quando compra uma concorrente, e o bônus só com o lucro dobrado. O porquê do bônus é a sua decisão naquela empresa, e não na última que você mexeu.
- **I-419 · A mesma crise não tira o patrimônio da mesma pessoa dois anos seguidos;** quem tem dinheiro guardado não faz bico por falta de vaga.
- **I-420 · Idade e corpo certos:** ninguém confisca o celular de quem tem 19 anos; a criança para de pedir o cachorro aos 11; a "luta longa" contra o câncer é de quem já estava mal, e quem estava bem descobre tarde.
- **I-421 · A morte de quem manda em uma linha:** eram vinte linhas iguais, uma por empresa. Agora a que mais sentiu tem nome, e o grupo vai somado.
- **I-422 · O sorteio do dia a dia de volta:** as faixas com vez própria (sonho, corpo, pessoas) e os pesos levantados tinham tirado um terço das cenas do sorteio geral (de 20,5 para 14,3 por vida), e a variedade piorou. O sonho volta a cada 9 anos, o corpo a cada 14, e os pesos levantados desceram um terço.
- **I-423 · Cada época, segunda leitura:** SAF só depois de 2021, Nafta entre 1994 e 2020, sem drone antes de 2010.
- **I-424 · Resposta que não se repete palavra por palavra:** o casamento recusado, o batizado recusado, a fofoca, o Natal e o sonho que não veio ganharam outros jeitos de contar.
- **I-425 · O diploma e a vaga:** o curso de saúde é uma área, e a vaga diz a profissão (o diploma dizia "enfermagem" e abria consultório de dentista); comunicação não vira arquiteto sem estudar mais.
- **I-426 · A experiência que falhou no laboratório do conselho** fica no relatório; na linha do tempo, só o que você escolheu ou o que funcionou.
- **I-427 · A vez própria é de quem ainda não leu:** a cena do sonho, do corpo ou de uma pessoa sua que você viveu numa das últimas vidas perde a prioridade e volta pelo sorteio; a memória entre vidas pesa o dobro. Na 5ª vida, a repetição foi de 55,5% para 51,7%; na 20ª, de 85,1% para 82,8%.
- **I-428 · Dois segredos de casa (Pheme):** a demissão escondida (sair todo dia de casa sem ter para onde ir) e o rádio da avó, com a volta dez anos depois. O segredo foi de 20% para 72% das primeiras vidas.
- **I-429 · O crime comum deixa rastro (Dike):** o contador criativo, o drible no imposto, negar o cliente preso perder a caixa do cliente, engavetar um processo, a conta lá fora, o remédio sem rótulo, a foto do paciente, a obra rachada e o resultado inventado não deixavam nada; e duas ofertas do dia a dia (o relógio da luz e os recibos do primo).
- **I-430 · A crença do país na rua (Doxa):** a vaquinha do buraco, a cor do banco da praça e o cartaz da vacina.
- **I-431 · Conhecer alguém é coisa do dia:** o encontro esperava na fila das cenas marcadas atrás do luto, do diploma e da situação difícil. O primeiro ia dos 23 para os 28 anos, e as vidas com um amor caíam de 81% para 70%. Agora ele passa na frente.
- **I-432 · A herança medida direito:** o túnel comparava pai e filho juntando os quatro jeitos de jogar, e o jeito é o mesmo nos dois. Agora compara dentro de cada jeito, e mostra os dois números.
- **I-433 · A urna e os números do país:** o voto tem a vez em 40% dos anos de eleição livres (eram 30%), com mais aberturas; o PIB recorde, a desigualdade, o IDH e o país que envelhece saem do fundo do sorteio.
- **I-434 · O bolão da firma (a sorte grande de quem não estava atrás dela):** sete cenas. Quem entra toda semana, quem entra quando tem trocado e quem explica a probabilidade vivem segundas-feiras diferentes, e o prêmio é raro (`76-bolao.json`).
- **I-435 · A cena vivida não volta com outra pessoa (feita):** o fundo da família chegou pela mãe aos 23 e, de novo, pelo pai aos 26. A cena sem data marcada passa a valer uma vez por vida, seja com quem for; o marco de cada um (o casamento de cada filho) leva `cadaUm`.
- **I-436 · A pesquisa cabe na época (feita):** o laboratório entregava um chip para IA em 2010. A linha de pesquisa passa pela mesma lei do tempo das cenas; a que já começou segue. Junto, 32 cenas que apareciam menos de 6 vezes em 10.000 vidas ganharam peso.
- **I-437 · A frase cabe em quem a lê (feita):** a vida lida até o fim dizia "voltou para o trabalho" a quem não trabalhava havia anos, "pela geladeira" sobre um amigo que não se via há 7 anos e "as crianças" a quem tem uma filha só. O casaco guardado acabava sempre com a mesma frase. Uma guarda lê todas as cenas, opções e desfechos.
- **I-438 · O que a pessoa já está fazendo conta (feita):** três vidas lidas até o fim. O plano do diploma vencia ("continua só uma ideia") no meio da faculdade, e o sonho do amor "não ficou" com a pessoa sentada na cozinha: o plano ganhou `aCaminho` (o prazo espera quem já está indo) e `vencidoSe` (o fim diz o que a vida virou). A conta do plano não chega depois que ele acabou. A crise que virava recessão por causa de um boom lá fora era contada como "a crise lá fora chegou aqui", com o boom de causa. Quem ganhava a licitação da internet recebia a cobrança de uma vala: agora vem a mulher da cadeira (`a_mulher_da_cadeira`, `a_cadeira_de_volta`). O luto deixou de ser um "dia bom" na fatura. As datas fixas ("em 2009") saíram das cenas que acontecem em qualquer século. Na bolsa, os robôs passaram a emitir ações, tentar a oferta hostil com o caixa da empresa e recomprar a maioria, para o túnel conferir o que quase nunca acontecia.
- **I-439 · O que tem ano certo acontece no ano certo (feita):** a prova da faculdade não vinha em 36% das vidas (uma cena marcada tomava os 17 anos, o primeiro emprego tomava os 18), o primeiro voto não vinha em 72%, e a festa dos oitenta, em um terço. A prova, o voto e a festa agora passam na frente do que pode esperar (`diretor.ts › PROVAS`, `SO_NESTE_ANO`). O filho se forma até os 27, e não aos 33 porque a cena ficou na fila. O filho adotado chega bebê nas duas cenas, como o jogo o trata depois. As pessoas da família tinham três começos por plano ("comprou um tênis branco e uma balança" seis vezes numa vida): agora são oito.
- **I-440 · Quem foi embora não almoça no domingo (feita):** a vida de Rondonópolis lida até o fim. O almoço de domingo e a ligação para casa aproximavam o pai que tinha ido embora, e o velório dizia "fazia 4 anos que vocês não conversavam": os efeitos de laço só valem para quem está na vida (`efeitos.ts`). A caminhada de cinco quilômetros acabava com "contou a história de novo para quem chegou atrasado": cada conquista tem o seu desfecho e a sua foto. A concorrente que era a sua ex chegava como gente nova. A segunda chance na faculdade vinha cinco anos depois. `npm run vida` imprime o que a tela mostra (`--tudo` mostra o resto). Da prova das 10.000 vidas: o trono e o mandato só balançavam uma vez por vida, e depois ninguém mais derrubava o rei; a proposta do diretor dizia "marketing" em 1910; o caso e a dívida escondida quase não nasciam, e "desabafar" não acontecia.
- **I-441 · Quem se elege governa (feita):** ser prefeito, vereador ou senador quase não tinha cena (a da obra ou hospital vinha em 0,2% das vidas; quem se elegia passava o mandato vendo a própria rua). O cargo virou uma situação com vez própria (`situacao: no_cargo`, de três em três anos), com dez cenas novas, três delas com volta anos depois: o envelope de quem saiu, a festa do buraco, a senha 214 da creche, a verba de uma obra só, a aula na calçada, a rua Projetada 4. O pronunciamento da crise só vem quando há crise.
- **I-442 · A urna chega a quem sonha com ela (feita):** quem dizia aos 15 que queria governar o país passava quarenta anos sem um convite, porque só a folha Carreira abria a candidatura; e a cena do convite do partido "elegia" vereador sem dar o cargo (o salário e o título, sem mandato, sem cena, sem fim). A eleição virou uma regra só, da folha e das cenas (`teste: { eleicao }`, `poder.ts › apurar`): a mesma chance, a posse, a frase do livro. Seis cenas novas fazem a escada (a vaga na chapa, a cadeira do prefeito, a caravana dos três carros, o palácio do estado, a faixa, mais quatro anos) e uma cobra a conta (o partido traz o cunhado). Dá para disputar outro cargo na metade do mandato, como na lei. Em 400 vidas: 67 sonharam, 66 foram chamadas, 45 se elegeram, 5 chegaram à Presidência.
- **I-451 · A causa se acha pelo número, e não pela posição no livro (feita):** as contas do ano abrem a entrada antes das notícias e a fecham depois, então a posição e o número se desencontram em toda vida. O prazo das histórias marcadas, o "faz três anos que" e a preferência pela continuação do que quem joga escolheu liam `historico[número]`, e uma em cada três caía na entrada vizinha. `entradaDe` acha pelo número, e um teste recusa o jeito antigo.
- **I-450 · A vez de quem tem empresa, e menos político de mentira (feita):** medido ano a ano, só 8% da vida adulta era sorteada entre as cenas do mundo, e quem tinha empresa passava 1% dos anos numa cena dela. As 75 cenas do negócio e as 36 das posses viraram situação (`negocio`, a cada três anos; `posses`, a cada quatro), depois do aperto e sem adiar a vez dele. E dois em cada três robôs viravam candidatos, com urna a cada quatro anos: sem o sonho, agora só um em cinco tem gosto por política.
- **I-449 · O peso de cada cena é medido, e não chutado (feita):** `npm run pesos` joga vidas de robôs com sementes que o túnel não usa e compara, cena por cena, em quantas vidas ela coube e em quantas veio. A que cabe em poucos anos (o carro dos 18, a promoção que chega com o diploma) disputava de igual para igual com as que cabem sempre, e sumia: 541 de 867 cenas sorteadas apareciam em menos de 0,5% das vidas. O programa sobe o peso dessas, baixa o das que vêm em mais de 20% das vidas e guarda a vez das que abrem uma mecânica (a lacuna do retorno, o costume que vira povo). Só mexe no número `peso`. As cenas do Demiurgo, das lacunas e do costume foram acertadas à mão depois, porque a medida não as cobre.
- **I-448 · A concorrente que muda de dono é a mesma empresa (feita):** a rival nova na vida de quem tem empresa assume a maior concorrente que ficou sem dono, com o nome e o ponto dela, em vez de abrir outra ao lado.
- **I-447 · Três frases fora de hora (feita; a quarta veio na mesma leitura: a esquina "onde ia ser a sua primeira loja", para quem abriu a loja):** o professor elogiava quem ainda não tinha escolhido o curso; o time chamava para o profissional aos 28 e a pessoa "terminava o ensino médio" (agora o convite vale cinco anos, fala certo depois dos 17 e chega também a quem entrou na base pelo sobrenome); e a filha dizia "você, que nunca fez faculdade" à mãe diretora de empresa.
- **I-446 · Quem sobe na redação deixa a prefeitura (feita):** a jornalista contratada pela assessoria da prefeitura virava âncora do jornal da noite e se aposentava como servidora, com R$ 32 mil. Promoção num ofício de mercado, para quem está no serviço público, é troca de emprego: a linha diz, e a estabilidade fica para trás.
- **I-445 · "De novo" só da segunda vez (feita):** a condição `jaViveu` diz se a história já veio num ano anterior; o texto que fala de repetição deixa de ser sorteado e passa a depender dela.
- **I-444 · O que você vem fazendo volta (feita):** a cena que lembra duas escolhas antigas de quem joga tem vez própria (35% dos anos sem nada marcado em que há duas para lembrar), em vez de disputar com o mundo inteiro.
- **I-443 · O começo da vida diz quem estava sem serviço (feita):** o pai "caminhoneiro" da primeira linha "estava sem trabalho desde que você nasceu" na terceira. A linha do nascimento diz, e quem é concursado não nasce demitido. As flores vão para quem partiu por último. Quem mora na casa do filho não ouve dele o pedido da entrada de um apartamento.

**O que já estava no ar destas semanas e faltava anotar**
- **I-410 · Uma ficha só para o balanço do ano;** a frase que não supõe o parentesco; o porquê do governo explicado (`oQueOGovernoFez`).
- **I-411 · O governo cansa** (`CANSACO_DO_GOVERNO`): cada mandato seguido do mesmo bloco tira chance do próximo.
- **I-412 · A pessoa se cuida sozinha** (`derivaDaPessoa`): a saúde das outras pessoas volta para a da idade; antes, metade das mães morria antes dos 70.
- **I-413 · O fôlego do país e a terra** (`pais.folego`, `mundo.json › terra`): a mesma seca na mesma região só volta a ser notícia oito anos depois.
- **I-414 · Quem não veio não contou** (`semContato`): deixar tocar não é falar com a pessoa.
- **I-452 · O que não existe mais não vale zero (feita):** a condição "propaganda no máximo 0" lia zero na empresa que fechou, e a melhor engenheira pedia demissão quatro anos depois de fecharem as portas. A empresa fechada só atende "não tem" (`condicoes.ts`, `valorNaCondicao`).
- **I-453 · Quem age passa pelo mesmo crivo do diretor (feita):** a iniciativa das pessoas pulava a checagem de quem foi embora e de quem mora longe. O pai sumido reclamava do seu jeito de falar aos 14, e a irmã de Genebra pedia ajuda na mudança de sábado (`familia.ts`, `personagensAgem`).
- **I-454 · Quem rompeu não manda piada no grupo (feita):** a pessoa que disse que não quer mais ver você só toma a iniciativa em cena que conta com isso (`comRompido`): a doença, a cobrança, a saudade, a tentativa de voltar a se falar. Quem mora na mesma casa continua ali.
- **I-455 · A faculdade paga pela família sai do bolso da família (feita):** a mensalidade não saía de ninguém, e a greve da federal parava quem estudava na particular. Agora os pais pagam ano a ano; se o dinheiro deles acaba, o boleto passa para quem estuda. A bolsa por nota zera a mensalidade sem trocar de faculdade.
- **I-456 · O dono fecha o negócio, não perde o emprego (feita):** a notícia fala da loja, e não do chefe. O irmão que perde o segundo emprego tinha arrumado outro, e a frase conta. O sofá é de quem perdeu dinheiro num plano grande e não tem para onde ir. O sonho da fortuna que ficou no meio do caminho fala de quem tem milhões, e não de contas em dia.
- **I-457 · O país não esquece porque alguém herdou (feita):** a conta de eleições seguidas começava do zero com quem herda, e a sexta posse do mesmo bloco era a "terceira". Pior: o cansaço de quem governa há muito tempo também zerava, e cada herança dava fôlego novo ao governo. As posses passam adiante (`posses`, `pais.ts › possesDeAgora`).
- **I-458 · Dinheiro e novidade são conversa (feita):** a mãe recebia a última parcela, contava a viagem rindo, e morria "sem que ninguém lembrasse por que vocês pararam de se falar". A quitação e o fim de um plano contado a você zeram os anos sem contato. Quem esperou uma visita que não veio não tem você na cabeceira.
- **I-459 · Quem tem dinheiro de sobra tenta de outro jeito (feita):** o milionário vendia as passagens para pagar um conserto e entrava na fila do exame do SUS. As frases de aperto (`aperto`) só servem a quem está apertado, e a família não faz vaquinha para quem já tem. Quem vive do que tem não se aposenta nem perde renda aos 68.
- **I-460 · A mesma piada, com um nome ou com dois (feita):** "sua irmã Joana passou mal na rua" e "André passou mal na rua" eram frases diferentes para a memória da vida, e saíam no mesmo ano. Mais seis jeitos de adoecer.
- **I-461 · O sonho de governar espera quem está no cargo (feita):** vencia no ano da posse como prefeita, dizendo "quarenta anos de política" a quem tinha doze.
- **I-462 · Pequenas mentiras (feita):** quem mora só não é socorrido por gente de pijama da própria casa; "com o dinheiro do partido" custava R$ 20 mil seus; quem está internado não morre cochilando na varanda; "vocês dois" para duas mulheres.
- **I-463 · O acordo da família (feita):** quem herdava com o pai ou a mãe viva ficava com 48% da holding, e o motor, que só reconhece dono com mais da metade, parava o grupo por trinta anos sem avisar: o caixa não subia, nenhuma obra era bancada. A família que junta tem a maioria assina um acordo de acionistas (o voto dela segue o de quem toca o grupo), e quando quem assinou morre as ações voltam, pagas com o que a partilha tinha passado a dinheiro. Sem maioria nem somando a família, a vida diz que você não manda (`acordo.ts`).
- **I-464 · O grupo herdado não passa de mil funcionários outra vez (feita):** os cinco marcos do grupo e três conquistas da mesma esfera saíam no primeiro ano de quem herdou. O que o grupo já tinha alcançado fica em `dinastia.marcos`, e o degrau mais alto da influência conta os de baixo.
- **I-465 · Remédio tem teto (feita):** o cuidado da velhice era 1% da fortuna e chegava a R$ 45 trilhões por ano. Para em 60 vezes o que uma pessoa produz no país: uma equipe de saúde morando em casa.
- **I-466 · A obra vale pelo que ela rende (feita):** a dupla do valor julgava a obra pela média da empresa, e a que tinha cem vezes mais pedidos do que atende ouvia "7% de retorno". A conta é a do conselho: a venda a mais que os pedidos garantem, menos o custo fixo novo (`capital.ts › retornoDaObra`).
- **I-467 · Oito unidades não são o fim da linha (feita):** no limite de unidades, a dupla mandava o dinheiro e nada era construído ("mexeu no negócio"). A empresa cheia amplia as que tem.
- **I-468 · Ninguém compra a si mesmo (feita):** a "Metalúrgica Silva" pedia para comprar a concorrente "Metalúrgica Silva". O nome novo olha também as de fora. E mais jeitos de apresentar a concorrente da vez, a festa de casamento no preço de quem tem fortuna, e o "sofá" só de quem trocaria de sofá.
- **I-469 · O mundo também tem vez (feita):** a prova das 10.000 vidas reprovou com 37 histórias que nunca apareceram, várias com o peso máximo: a de quem abdicou coube em 268 anos e não veio nenhuma vez. O peso só vale dentro da última fila, e todas as outras (as marcadas, a situação, o costume, o negócio, as pessoas) passavam na frente: uma vida adulta via 4,2 das 615 cenas do mundo. Depois de três anos sem uma, o próximo ano sem data marcada é dela (seis, para quem tem empresa com assunto): 7,6 por vida, e 375 cenas diferentes em 240 vidas, no lugar de 260 (`diretor.ts › mundoEsperando`).
- **I-470 · O par que perde o emprego (feita):** ele não é um amigo: não pede empréstimo a quem mora com ele, e em casa de fortuna o que muda é a hora de acordar.
- **I-471 · O banco não empresta três bilhões (feita):** a compra que passa do que se tem e do que o banco empresta não é opção, e o botão diz quanto falta e onde está o resto (`storylets.ts › opcoesDe`). A venda de uma empresa da holding diz numa frase só que o dinheiro foi para o caixa dela. A proposta de lançar um produto novo diz que é isso, em vez de "mexer no negócio".
- **I-472 · A história marcada tem prazo (feita):** uma em cada treze atrasava mais de cinco anos, e a sessão de terapia do luto chegava dezesseis anos depois. Com três anos de atraso ela passa na frente; com mais de sete, sai da fila (`diretor.ts`, `AGON`). Atrasos de mais de cinco anos: de 7,9% para 0,7%.
- **I-473 · O grupo só vira linha quando há o que contar (feita):** a linha das diretorias era igual todo ano, por quarenta anos. Agora ela vem quando uma empresa entra ou sai do grupo ou abre filial, ou a cada quatro anos, e diz o que foi (`formato.ts › resumirDiretorias`). O livro continua com cada decisão.
- **I-474 · A concorrente nova tem o nome que a notícia deu (feita):** a rival chegava com um nome, e a empresa dela nascia com outro; e quem tinha acabado de quebrar ganhava uma empresa nova no ano seguinte (`concorrentes.ts`).
- **I-475 · O sonho lembra do caminho feito (feita):** quem foi eleita cinco vezes ouvia, no fim do prazo, "nenhuma candidatura", porque as etapas só liam o cargo de hoje. A linha ✦ agora guarda quais etapas foram, o fim do sonho as lê, e a folha Planos diz "você já chegou aqui" (`projetos.ts › etapasContadas`). O "primeiro comício" não vem para quem já teve cargo.
- **I-476 · Ninguém se aposenta no meio do mandato (feita):** a deputada pedia o benefício aos 65 e votava no plenário aos 67. A pergunta espera o mandato acabar, e os anos de mandato contam para o INSS.
- **I-477 · A causa do ciclo é de quem governa o país (feita):** a obra da prefeita virava a causa do crescimento do Brasil. Só o presidente empurra a economia do país, e a notícia só cita empurrão com força para isso (`pais.ts › causasDaVirada`).
- **I-478 · A votação diz o que está em votação (feita):** a cena do plenário era a mesma frase em todo mandato. Agora há onze assuntos, por cargo.
- **I-479 · Quem herda diz em que trabalha (feita):** a abertura dizia idade, par e filhos, e quinze anos depois a pessoa "subia de cargo: agora é cabo". A profissão entra na primeira frase (`herdeiro.ts`).
- **I-480 · Quem mora junto não "para de marcar" (feita):** o fim devagar de um casal de anos é o sofá, a mala e a chave na geladeira. E o bico na empresa do amigo que ficou rico não apaga a profissão de quem o pegou.
- **I-481 · O nome da empresa com o artigo dela (feita):** "quer comprar o Mercadinho da Michele inteira", "o mesmo que Mercadinho vende". Trinta frases do conteúdo e cinco do motor ganharam artigo e concordância.
- **I-482 · A régua dos pesos enxerga a cadeia (feita):** a prova das 10.000 vidas de 29/12 achou onze cenas mortas. `npm run pesos` só media a cena sorteada: a que só vem marcada por outra, a que fala de quem já morreu e a de época curta ficavam de fora. Agora a cadeia seca sobe o peso da cena que a abre, e o passado tem alvo próprio (3% das vidas de lá).
- **I-483 · Lugar e gênero nas frases pequenas (feita):** visitar "a casa de" quem mora com você, a desconhecida que aparece dentro da sua cozinha, "o outro" num casal de mulheres, e o sindicato de um país de 1890. Os passeios de cada região ganharam mais variações.
- **I-484 · A vida do filho adulto (feita):** uma vida lida no navegador terminou aos 80 anos sem netos, e o filho herdou com uma filha de 11 anos. O par e a criança de quem herda eram sorteados na abertura da vida nova. Agora o filho adulto casa e tem o primeiro filho durante a vida de quem o criou: de perto como cena, de longe ou de relações cortadas como notícia, e quem herda chega com essa família e nenhuma outra. Em 260 vidas, das que tinham filho de 30 anos ou mais, viraram avós 82 de 136 (antes, 18 de 133). O namoro de até três anos ainda pode ser novidade.
- **I-485 · A cena marcada no último ano dela (feita):** em 900 vidas, 14% das cenas marcadas morriam na fila. Quem entrava no curso técnico aos 16 fazia o ENEM aos 17, e o "último ônibus da noite" nunca vinha (0 de 25); a prova do curso chegava aos 24. O curso agora se oferece dos 18 aos 34, a cena que só cabe a quem governa não espera por outra do mandato, quem está sem trabalho não passa na frente de uma cena no último ano, e o pagamento em cento e vinte dias chega antes de a rede pagar sozinha.
- **I-486 · O trabalho das cenas é o seu (feita):** numa vida lida, um mecânico atendia telefone, perdia a vaga para um robô, fazia um curso de programação e continuava mecânico. As cenas de trabalho escolhiam a pessoa pelo setor, e "serviços" vai do garçom ao advogado. Agora 17 delas pedem o ofício certo, as de empregado só chegam a quem tem chefe (o dono da loja recebia a meta do gerente), e quem muda de área muda de ofício: 24 desfechos trocavam o setor e deixavam a profissão antiga. "Aceitar o que aparecer" dá um emprego de verdade, com cargo. O validador recusa a cena que muda o setor sem dizer o ofício.
- **I-487 · Cada um quer a sua coisa (feita):** na mesma vida, sete pessoas resolveram cuidar da saúde, e a frase dos exames bons veio três vezes. O plano que alguém da roda tem, ou acabou de ter, puxa menos os outros; a regra da frase inédita passou a ver que "os exames dela" e "os exames de Daniel" são a mesma frase; e o plano da saúde ganhou dez finais. No velório de quem morava na sua cidade, ninguém chega mais de avião.
- **I-488 · A mesma frase, só uma vez (feita):** numa vida, 24 frases voltavam iguais. As cenas que mais se repetiam (o plano de cada pessoa, a visita no hospital, a demissão, o filho que se adia, o batizado, a economia que cresce, o fim do mandato, a separação) ganharam outros jeitos de ser contadas. Na mesma conta, com 80 vidas, caiu para 10 por vida, e o que sobra é quase tudo número ou nome (votos, etapas do sonho). O par só quer voltar para o Brasil se foi junto na mudança.
- **I-489 · O cargo leva o seu tempo (feita):** numa vida lida, a professora virou diretora de escola aos 28, três anos depois de efetivada, e aos 36 corrigia redação. Agora o tempo no cargo pesa na promoção (quem chegou ontem espera, quem está há anos é o próximo), menos no palco e no campo, e 44 cenas de ofício só chegam a quem ainda faz aquilo com as mãos. A escola e o hospital demitem do jeito deles, sem reunião por vídeo.
- **I-490 · O que tem data chega na data (feita):** a prova das 10.000 vidas reprovou com seis cenas que ninguém viu. O primeiro balanço na bolsa e a investigação do Cade tinham uma janela de um ano ou dois e dependiam de sorteio: agora a estreia na bolsa e o truste marcam a cena para o ano seguinte. A casa que recebeu o órfão é marcada quando ele vai morar lá. E quem está juntando para a casa própria mostra a foto da casa (`demiurgo.json`). Na mesma leitura: quem herdava a história ficava parado no cargo por décadas (39 anos, numa vida) e virava diretor aos 77; agora sobe como todo mundo, e a escada para perto da aposentadoria. O desfecho curto (`repete`) vale também quando só o nome mudou: dois velórios em dois anos traziam a mesma ligação, palavra por palavra. A pessoa não fala mais de si pelo parentesco (o pai lembrava do “trabalho do pai”); a volta a uma faixa da riqueza cita só o que veio depois da queda (citava um empréstimo de 19 anos antes); o sonho da casa cheia que acaba porque quem joga decidiu não ter filhos diz isso; a antena de Bia marca a história da fita da rádio; e o jovem dos 18 aos 24 volta a ter cenas do mundo entre a prova, o voto e o diploma. E a cena que a régua dos pesos mediu como rara tem a vez no ano em que cabe (`diretor.ts › ehRara`), uma a cada três anos no máximo, sem passar na frente do que quem joga escolheu.
- **I-491 · O que três gerações lidas inteiras mostraram (feita):** o amigo que levou R$ 9,6 mil e prometeu devolver sumia calado quando não tinha o dinheiro: agora ele responde, e o que está em jogo é o que levou (`decisao.ts › oQueLevou`). Quem concorreu três vezes e perdeu lia que não teve "nenhuma candidatura" (`poder.ts › jaConcorreu`). Quem passou no concurso aos 57 se aposentava aos 62 com a pensão de uma carreira: o que o serviço público paga a mais vem com o tempo nele, inteiro aos vinte anos. O concurso apontava o primeiro ano de estudo, aos 18: a qualidade que soma aponta a última vez. O filho formado não pede ajuda para pagar a faculdade; o dono da loja não acha a caneca de outra pessoa na própria mesa; quem enterra o par na casa dividida com amigos não volta para uma casa vazia; e a mesma pessoa não chega dois anos seguidos com a mesma foto da casa.
- **I-492 · A crise demite no ano dela (feita):** de cada 140 demissões que a regra sorteava, 84 chegavam à tela, e só 16 no mesmo ano: as outras esperavam na fila das histórias marcadas até sete anos, ou sumiam. Duas causas. O prazo da cena contava do começo da crise, e a demissão do terceiro ano já nascia vencida; e a regra demitia quem não tem chefe. Agora a demissão, o contrato que acaba lá fora e o aperto do negócio são do ano em que acontecem (`diretor.ts › DESTE_ANO`): 94 de 106 chegam no mesmo ano.
- **I-493 · O país que cansa avisa (feita):** a crença (Doxa) andava calada e aparecia em 2% das vidas. Quando ela muda de lado, vira uma linha O PAÍS, com o que mais pesou (os preços, a violência, a pobreza, quem governa, a queda de quem joga) e a causa: 83% das primeiras vidas.
- **I-494 · Mais duas gerações lidas no navegador (feita):** quatro contradições, cada uma na causa. A concorrente da empresa herdada chegava como gente nova, embora já brigasse com quem morreu; agora a notícia diz que a briga veio junto. Quem escondia que esquecia as coisas passava no exame de motorista com a melhor nota do dia. O namoro que acabava depois de uma tentativa não dizia que acabou. E o amor da velhice sumia depois de apresentado à família: ganhou a cena `a_escova_a_mais`.
- **I-495 · A urna tem data (feita):** a eleição cai num ano só, e a fila das histórias marcadas tomava o ano: quem viveu 70 anos votava 1,7 vez. Quem passa 16 anos sem ver a urna vota na próxima eleição, se o que está marcado pode esperar um ano. São 3,1 votos por vida.
- **I-496 · Da câmara ao Senado, lida inteira (feita):** dez defeitos e três achados da prova. Quem aceitou R$ 1,5 milhão de propina "devolvia tudo" com R$ 15 mil: a confissão devolve o que o crime rendeu, até onde o bolso alcança (`escala.ts`, base `crime`; `dike.ts › rendeuDosCrimes`), e quem tem cargo confessa na tribuna. Quem vendia a última empresa deixava as concorrentes congeladas, e o setor delas ficava maior que o país (`concorrentes.ts › caberNoMercado`). O marco do grupo agenda a história dele (`lugar.ts`): o sindicato dos dez mil foi de 0 para 13 em 22 vidas. Quem já tem fortuna decide se trabalha antes do primeiro emprego. A régua dos pesos reconhece a cena que só existe para quem nasceu antes de 2026.
- **I-497 · Da várzea à casa cheia de lâmpadas, duas gerações (feita):** a aposentadoria olhava só o último salário, e quem foi gerente por dezesseis anos se aposentava com o da reforma: agora sai da média de todos os anos de trabalho, refeita pelo livro (`campos.ts › mediaDosSalarios`). O golpe do gerente num negócio pequeno levava metade de uma fortuna: o que ele leva cabe em quatro anos de renda (`escala.ts`, `perdaAte`). A amiga que ficou rica aparecia sem dinheiro oito anos depois: a riqueza dela agora existe. Quem trabalha não é chamado para a casa de repouso. A obra atrasada e o negócio no aperto ganharam textos novos, e a gerente de obras não larga R$ 22 mil por mês para fazer reforma.
- **I-498 · Cada marco do grupo com a sua história (feita):** cinco dos nove marcos ainda eram só uma linha dourada. Quem passa de cem mil ou de um milhão de funcionários recebe o prefeito da cidade em que o hospital fecha antes do turno da noite (`o_hospital_que_fecha_as_seis`). Quem chega a 1% do mercado, às dez maiores ou ao primeiro lugar recebe a carta de quem ficou pequeno no mesmo ramo (`a_carta_de_quem_ficou_pequeno`). A mesma cena diz outra coisa em cada marco, e um marco sem história agora não compila (`lugar.ts › MarcoDoGrupo.historia`).
- **I-499 · A sexta leitura, de mais três gerações (feita):** catorze defeitos achados lendo vidas inteiras. A causa de cada um: a fila do emprego, o bico e as vagas em outra cidade chegavam a quem herdou milhões (faltava o teto de patrimônio); quem sonhava com um lugar no mundo e tinha o dinheiro só podia "apertar o cinto" (o efeito `comprarBem` entrega a escritura na própria cena); o olheiro anotava o nome e o telefonema não dava em nada (agora traz o teste no profissional, até os 26); o ano sabático não acabava (`o_ano_sabatico_acabou`); a concorrente levava o nome de batismo de outra pessoa ("Benedita, com Mercadinho do Daniel"); a seca começava com "A chuva passou sem parar"; "Uma concorrente fechou" enquanto a rival seguia de pé; quem trabalha por conta própria tinha "colegas" no bolão da aposentadoria; e a pasta do sonho, o primeiro ano do luto, o presente, os netos e as notícias dos planos repetiam a mesma frase de uma geração para a outra.
- **I-500 · A sétima leitura, e a vez das cenas raras (feita):** treze defeitos achados em mais três gerações lidas inteiras, e a prova das 10.000 vidas reprovada por uma cena que nunca veio. As causas: o sonho de um amor para a vida toda só se cumpria nas bodas de prata, e quem ficou até a morte do par lia que "não ficou" (agora há o fim `ateOFim`, sem festa no ano do luto); o ano sabático não deixava marca, então a cena de quem esconde a demissão vinha no meio dele, e a do fim esperava na fila até três anos (`ano_sabatico`, e a cena cai no ano certo); a riqueza de berço contava como dinheiro que quem joga perdeu (`teve_dinheiro`, a partir dos 30, quando a faixa é só dela); a mãe da mesma cidade, com o laço de pé, somava anos sem conversa até virar alguém de quem ninguém lembrava (a conta para antes do remorso); a mesma irmã perdia dois trabalhos em dois anos; a avó que criou quem joga tinha o velório de qualquer avó. A fila: a cena rara perdia a vez para toda continuação de escolha, e cenas que cabiam em dezenas de vidas não vinham em nenhuma. Agora a continuação espera um ano, uma vez só, e a cena de outra época, que cabe em poucos anos de poucas vidas, também é rara.
- **I-501 · A oitava leitura: a casa dos pais e a conversa que rendeu (feita):** três gerações lidas inteiras. A cena de sair de casa era de sorteio e veio em 1 vida de 400: 351 de 395 adultos chegavam aos 40 sem nunca ter saído da casa dos pais, e recebiam o despejo de um aluguel que não tinham. Agora ela tem hora (com salário, em qualquer ano; aos 25, vem), casar ou comprar a casa também conta, e quem mora com os pais gasta menos e não fica "três anos sem falar" com quem está na cozinha. O "marcaram de se ver de novo" da paquera volta no ano seguinte em seis de cada dez vezes. A visita aos pais é de quem mora fora da casa deles; quem mora junto tem a própria ação. A faixa de riqueza aponta o que a trouxe (a herança deste ano, o cargo que paga desde os 46), e não o que veio antes ou o dia em que o dinheiro foi aplicado. "Em Rio de Janeiro" virou "no Rio de Janeiro". O irmão não fecha a loja no ano em que abriu, a amiga doente não "some e volta", e o primeiro domingo na cidade nova não chega quatro anos depois.
- **I-502 · O ofício tem vez, e quem bate na porta também (feita):** a prova apontou uma cena morta (a janela da Europa que fecha), e a causa era maior: as cenas do ofício disputavam com o mundo inteiro e quase nunca vinham. Em 600 vidas, o plantão do médico cabia em 223 e vinha em 1; o paciente famoso, a lesão e a proposta da Europa não vinham em nenhuma. Agora o ofício tem a vez dele nos anos livres (uma história a cada cinco anos, e na frente da fila depois de oito sem nenhuma): 33, 42, 6 e 17. O mesmo com as cenas que o Demiurgo monta (de 14% para 20% das vidas) e com o costume de rua (de 7% para 14%).
- **I-503 · O negócio espera menos, a pesquisa paga do próprio bolso e a dupla cobra do lucro (feita):** o túnel achou uma empresa com caixa negativo. A última patente rendia o último real, os laboratórios trocavam de dona no meio da conta, e a verba de uma saía do caixa da outra. Na mesma vida, o honorário da dupla do valor (0,2% do valor do grupo) levava tudo o que subia para a holding, 2,7 bilhões num ano: agora nunca passa de 5% do lucro. Quem tem um império passava 57% dos anos com cenas marcadas, e a história da empresa ficava vinte anos na lista: depois de cinco anos sem nenhuma, ela tem a vez, como o ofício (oito) e o costume (catorze), sempre que houver no máximo uma marcada esperando. Sem esse limite, as marcadas que chegavam caíam de 68% para 62%; com ele, 67%. A pessoa magoada com você passou a bater na porta: de 1 para 89 vidas em cada 400.
- **I-504 · A vida lida por máquina (feita):** lendo uma vida inteira no navegador apareceu "a economia cresceu -1%" e a mesma frase de despedida duas vezes seguidas. Uma varredura de 800 vidas achou o resto: "o produto de A Batista Eventos" (690 vezes), o amigo que se mudava para longe sem cidade (e, anos depois, estava "no hospital em ."), "você mandou R$ 0", "com ela ela", "0% em pesquisa" e o amigo de 14 anos que se mudava "por causa de um emprego". Cada um foi corrigido na causa, e a varredura virou teste (`test/frases-da-vida.test.ts`).
- **I-505 · A vida do dono, lida inteira (feita):** 73 anos de um dono de clínica mostraram cinco defeitos. "Benjamin não quis vender a Instituto Araújo" (o artigo da empresa). O rival que "perdeu o lugar" e o seguinte chegando com a mesma empresa (agora ele vendeu o negócio). A explicação do banco repetida quatro vezes num ano (uma por vida; a frase com número fica). A mãe que explicava cinco respostas em quinze anos com a mesma lembrança (a já contada pesa menos, e o motivo vem sem a história). E a mãe arquiteta que "passou no vestibular".
- **I-506 · A tentação é a porta da Dike (feita):** o rastro, a intimação e a prescrição funcionavam, mas quase ninguém tinha crime para eles: o recibo falso, a carga barata e o relógio de luz vieram 0 vezes em 300 vidas, com a condição cumprida em mais de 200 delas, e dois terços dos crimes eram propina de político. Agora a tentação tem a vez nos anos em que nenhuma história marcada se perde (15% deles, para quem está limpo, uma a cada 15 anos), e o carro branco na esquina é marcado pelo rastro, com o crime que mais pesou de causa. Em 600 vidas, as que têm algum crime foram de 135 para 258, e as intimadas de 52 para 80.
- **I-507 · O que tem data não espera a vez (feita):** o túnel reprovou com três cenas mortas (o memorial da missão, a mensagem de Marte e o barco de mudança), e a causa eram duas. Quem pagava o foguete morria com o lançamento na fila: a nave agora parte no ano dela. E o filho de família muito rica só via dinheiro na herança, que passou a chegar perto dos 50 quando os pais passaram a viver o que se vive no Brasil: as jogadas de bilhões caíram de 1.897 para 1.203 em 200 vidas. O fundo "no seu nome desde que você nasceu" chegava a 5 de cada 100 herdeiros e agora abre aos 21 para todos (93). E a doação em vida (I-18) vira cena, com três respostas: assinar o que foi proposto, pedir a parte inteira (e magoar) ou esperar.
- **I-508 · O sonho anda (feita):** numa vida lida, quem sonhou em ser estrela aos 16 ouviu o microfone do bar aos 39, e a volta ao mundo, pronta aos 58, só ofereceu a passagem aos 73. Em 192 sonhos de estrela, 67 nunca tiveram a primeira chance. Agora o sonho tem um passo no ano seguinte ao da promessa e outro a cada três anos, se nada do que está marcado se perde (`diretor.ts › sonhosSemPasso`): os sem chance caem de 67 para 7, as cenas de sonho vão de 1,3 para 3,7 por vida, e os sonhos realizados, de 82 para 137 em 400 vidas. Na mesma leitura: a maior empresa do país era um instituto de idiomas (cada setor ganhou nomes de empresa grande, com artigo); a filha de 21 que mora em casa "não aparecia há anos"; furar a greve dizia dar o reajuste e não dava; o consignado do salário parcelado se pagava sozinho; quem deixou "para o ano que vem" respondia na mesma tarde; e o fim de semana no sítio, a casa de praia, a fazenda e as eleições maiores voltavam palavra por palavra.
- **I-509 · A cena que quase ninguém via (feita):** a prova das 10.000 vidas caiu por duas cenas que nunca vieram, e outras 27 estavam quase no zero. Medidas todas juntas, as causas eram três. A régua dos pesos não olhava as cenas que uma pessoa traz (`npc`) nem a que depende da marca que outra cena dá: agora mede as duas (`scripts/pesos.ts`). A cena que cabe em quase toda vida podia levar o peso das raras e tomar a vez delas na frente da fila: agora o teto dela é menor. E algumas dependiam de sorte quando tinham hora: o advogado liga no ano seguinte ao testamento do bicho; os pais que pagam o aluguel dão o apartamento dois ou três anos depois; quem vive para o trabalho também ouve que as crianças perguntam. O primeiro encontro e o telefonema de longe deixaram de contar como a vez do mundo.
- **I-510 · Quem tem muito não conta moeda (feita):** duas gerações de uma família bilionária jogadas no navegador, e duas de uma família comum, lidas inteiras. A herdeira recebeu R$ 90 milhões aos 22 e seguiu entregando pizza na chuva até os 44, porque ninguém perguntava pelo emprego: agora vem a cena do crachá e do extrato, e continuar é escolha. A conversa da casa dos pais falava de um quarto de R$ 1,2 mil a quem podia comprar o prédio: quem nasce muito rico ouve outra. O sonho da volta ao mundo acabava sem aviso para quem começava pelo Brasil, ia aos poucos ou adiava: cada um desses caminhos ganhou a continuação dele (três cenas), e quem tem dinheiro compra a passagem em vez de abrir a caixinha. O filho de quem tem uma fortuna não junta moeda para a entrada da casa (`ambicoes.ts › temQuemPague`). E as cenas que passaram a aparecer mais (I-509) mostraram o que estava escondido: a base do clube aos 23, já com diploma; o quarto "perto da faculdade" de quem já se formou; o programa habitacional, o temporal da entrega e a vaga por hora para quem tem milhões; a excursão para a cidade natal de quem nunca saiu dela; e a mesma encomenda grande duas vezes na mesma vida.
- **I-511 · Dez anos parada, e ninguém perguntou (feita):** mais uma vida inteira jogada no navegador e lida, e a prova das 10.000 que caiu por duas cenas que nunca vinham. Uma advogada passou dos 36 aos 65 sem trabalho, e a história só falava da conta de luz: em 197 vidas, 7 tinham dez anos ou mais assim. Quem está sem trabalho agora tem uma cena disso a cada dois anos, na frente da fila que pode esperar (`diretor.ts`, passo 0c), e quem tem diploma pode voltar à própria área alguns degraus abaixo: 1 em 395. O mês que não fecha entra pela mesma porta. Quando mais de uma dureza cabe, primeiro se sorteia qual, depois a cena: o aperto pesava cinquenta vezes a dívida, e a dela nunca vinha. O segredo da demissão vem à tona no ano seguinte, e não quando a fila deixa. Na mesma leitura: "Vitória Cavalcanti Cavalcanti"; a doença do amigo que a escola ainda não tinha apresentado; "voltou" para uma faixa de que ninguém contou a queda; as maiores empresas de 1848 chamadas Filmes e Ferrovia, e a lista que mudava ao reabrir o jogo; as contas do ano repetidas em toda linha (23 e 41 por vida; agora 10 e 8); o segundo dos pais que morre e a casa que só se resolvia décadas depois; o sonho de estrela sem nada entre o vídeo que viralizou e a fama (a fila do teste). O arquivo das histórias passou de 2 MiB e derrubava o jogo sem internet: agora são quatro. E o túnel ganhou o robô com vocação: metade dos arriscados ia para a saúde porque o ponto de saúde do plantão contava como risco, e havia um delegado em cada mil vidas. Agora o curso é escolhido por gosto, e cada uma das profissões tem 26 vidas de quem corre atrás dela (`robos.ts › comVocacao`), contadas só para a meta de zero cenas mortas. E o costume de rua, que devia atravessar as gerações, só tinha uma porta (a noite sem luz), aberta em 3 de cada 100 vidas: agora quem joga também pode pôr a mesa na calçada, e às vezes ninguém senta. 45% das vidas de robô começam um. O retorno também só abria a porta em 3 de cada 40 vidas, porque a cena em que alguém ajuda e some disputava o ano com o mundo inteiro: agora ela tem a vez dela uma vez por vida, depois dos 28 (35 em 120).
- **I-512 · O que se promete é o que se paga (feita):** mais duas famílias jogadas no navegador, quatro gerações lidas inteiras, e a causa de cada coisa errada. O amor da velhice não era ninguém: não tinha nome, a casa continuava "em silêncio" e outro namoro chegava por cima; agora é uma pessoa, e acaba com ela. O balcão do INSS dizia R$ 8,2 mil no botão e pagava R$ 1,7 mil. O empréstimo da mãe deixava R$ 50 devidos depois da última parcela, porque a parcela arredondava para baixo. "A dívida virou bola de neve" chegava a quem tinha um milhão aplicado: agora a cena olha a dívida que o dinheiro à mão não cobre (`divida_descoberta`). O engenheiro sênior demitido voltava como trainee recém-formado (`ja_na_area`, do livro). A rescisão "foi junto" com o negócio e continuava na conta. Dois irmãos brigavam no almoço de domingo, e um deles morava na Guiana: agora o texto conta que ele veio. Vinte anos sem ligar para a mãe doíam menos que a morte de um chefe: agora ficam como remorso. E um trecho chamado "nome" virava o nome de quem joga no lugar da frase: o validador recusa.
- **I-513 · A mãe de quem herda (feita):** uma família rica jogada no navegador, duas gerações lidas inteiras. O pai morria ao lado de uma companheira de cinco anos, e a filha de 44 começava a vida dela com essa pessoa no lugar da mãe ("metade de tudo ficou com sua mãe, Isabela"): em 400 vidas, 39 dos 206 herdeiros com alguém ao lado de quem morreu tinham a mãe ou o pai trocado. Agora o outro pai é quem teve a criança, ou quem a criou desde pequena; o par de quem morreu fica com a parte dele e com o nome certo. A faculdade a distância prometia quatro anos e entregava o diploma no ano seguinte: agora leva quatro, com a última prova. A receita do bolo de sábado voltava palavra por palavra na geração seguinte: agora há duas letras no papel. A doença do irmão, que vinha com foto do hospital e não acabava nunca, tem fim. E ninguém recebe os exames "sem susto" e morre no mesmo ano.
- **I-514 · A fortuna dos pais (feita):** uma família bilionária jogada no navegador, duas gerações lidas inteiras. Quem recusou o fundo da família lia aos 33 que "o dinheiro foi embora" e aos 42 que "voltou para o 0,01%": a faixa de riqueza guardada ainda era a da casa dos pais. Agora vale o que a pessoa tem aos 30, e aos 31 a maior faixa passa a ser a dela. O sonho realizado não é oferecido de novo (a volta ao mundo saía duas vezes, com a mesma chegada). Numa casa sem pai, não há briga de casal na cozinha, e a de madrugada é ao telefone. Os irmãos só votam a venda da holding depois que os pais morreram. O velório da mãe com quem se falava até quatro anos antes não fala de foto de dez anos. A compra paga com investimento mostra o preço, e não "resgatou". O bilhão diz de quantos bilhões se fala. A promoção em outra cidade é a do meio da carreira, e não chega a quem já é milionário. Mais frases para o dominó na calçada, a festa da cidade, o ano depois do luto e a pergunta depois do sonho. Testes em `test/a-fortuna-dos-pais.test.ts`.
- **I-516 · A cena rara tem prova própria (feita):** entre mais de 1.600 histórias, uma ou duas podem ficar de fora de 10.000 vidas só por azar, e consertar uma mudava o sorteio das outras. O dono aprovou mudar só essa meta (30/12): a cena que não apareceu é procurada em vidas jogadas do nascimento ao fim, por um robô que prefere as respostas que levam a ela (`scripts/alcance.ts`). Se uma dessas vidas chega à cena, é aviso, com a semente; se nenhuma chega em 4.000, a cena é impossível e o túnel reprova. O estado nunca é montado. A primeira cena procurada era impossível mesmo: quem contava ao par sobre a demissão chegava no mesmo ano da descoberta sozinha, que vinha antes e acabava com o segredo. Agora, quem contou chegou primeiro (`segredos.ts`).
- **I-517 · O texto que rola em 360 × 780 com letra 1,45 (feita na I-525):** a régua mede três vidas e deu 30,1% nesta versão contra 22,1% na anterior. Em doze vidas de cada uma (540 e 533 cenas), deu 30,0% e 30,8%: não piorou, e as três vidas é que tinham dado sorte. O limite é 25%, e as duas passam dele. Falta: medir com mais vidas na própria régua e encurtar as cenas que mais escondem texto (o portão da escola do bairro, as urnas de presidente, a ladeira a pé). O limite não muda.
- **I-515 · O emprego que pagou é a causa (feita):** a subida de faixa citava a última coisa do ano, e não o emprego que pagou a conta. `lugar.ts › empregosDaVida` procura o trabalho que rendeu naquela janela da vida. O plano de "ter a casa" não fica aberto para quem já mora na casa do casal. O balcão do INSS deixou de ter uma resposta sempre melhor que a outra.
- **I-518 · A cena olha a vida de agora (feita):** vinte vidas lidas por outra sessão (`docs/leitura-20-vidas.md`, no branch `claude/leitura-20-vidas`) deram vinte causas que quebram a história. Conferidas no código, uma já estava resolvida (o nome da rua, corrigido antes) e as outras dezenove tinham quatro raízes. **O tempo da pergunta:** o caçula era lido depois do parto, e o bebê perguntava por si mesmo; agora vale quem era o caçula antes da resposta. **O estado que ninguém lia:** o condenado seguia nas urnas (agora oito anos fora, na folha e na cena), a recusa na cena não valia na folha, e a adoção de quem mora fora nunca chegava. **A cena que supunha:** toda estrela cantava, todo mundo morava em prédio (`eu.em_predio`), todo namoro acabava sem filhos, e quem mora longe batia a porta da cozinha. **A marca com dois sentidos:** o erro no trabalho gravava o mesmo remorso de quem perdeu alguém (agora `culpa_do_oficio`). E o velório de quem deixa o Regime vem logo depois da resposta, no mesmo ano: a exceção que a auditoria tinha ganhado saiu.
- **I-519 · Gráficos e mapa (feita):** seis curvas da vida e do país tiradas do livro, e o mapa com a casa, as empresas e as pessoas, no menu. Só leitura. A curva só mostra uma cena como motivo quando ela mexeu naquele número; senão, a tela diz "No mesmo ano".
- **I-521 · Quem divide a casa (duas vidas jogadas no navegador):** o pai batia na porta da casa onde os dois moravam, e a esposa internada recebia "você ligou toda semana". A causa é a mesma da I-518, do outro lado: a cena olhava a distância e não o teto. A volta de quem tentou não sai para quem convive com quem joga; a doença, a fila do posto e a pelada ganharam o trecho de quem está perto, de quem tem dinheiro e de quem já joga.
- **I-522 · A frase já lida (feita):** hipótese: a repetição vinha de poucas frases do motor, e não da falta de cenas. Medida em 160 vidas: 110 frases já lidas por vida, em 960; as piores eram linhas de regra com uma redação só (a posse, a parcela, a doença). A memória do texto passou a ignorar nomes e números, e as linhas de regra ganharam mais de um jeito. Linhas inteiras repetidas sem motivo: 6,8 por vida antes, 5,7 depois; frases: 110 para 99. Ficou pouco de ganho em frases porque a maior parte do resto é repetição com sentido ("mais um ano", o cliente que paga).
- **I-523 · O motor diz o que fez (feita):** das 95 passagens que incomodavam, a raiz mais comum era uma só: a cena ou a regra supunha um caso (a loja, o homem, quem mora no Brasil, quem tem irmão) e a vida era outra. Consertos na regra quando ela falava, e trechos pelo estado quando era a cena. Duas vidas jogadas no navegador e lidas inteiras depois disso acharam mais quatro: a cena montada em que a frase do mundo tirava o sujeito do pedido, a festa de 80 anos que chegava aos 81, o bebê que falava na mesa cheia e o celular de uma criança de oito anos.
- **I-527 · Apertar a condição mata a cena em silêncio (feita):** a primeira prova desta versão reprovou. O ciúme do irmão, que vinha em 18% das vidas, caiu a zero: o prazo passou a 1 ano, e a cena é marcada para 2 anos depois. Comparada cena por cena com a versão no ar, a prova mostrou mais três quase mortas pelo mesmo tipo de aperto (a primeira semana da faculdade, 11,8% para 0,1%; o debate na TV, 13,9% para 2,6%; a roda dos tombos, 9,3% para 1,5%). Nenhuma meta acusava essas três. Em vez de a cena só caber no ano perfeito, o texto passou a dizer a verdade do ano em que ela cabe: a semana do trote de quem já é veterano, a entrevista ao vivo fora da eleição, os riscos em vez dos tombos. O validador recusa a cena marcada para depois do próprio prazo. **O que aprendi:** depois de apertar condição, comparar a frequência de cada cena com a versão anterior, e não só procurar as mortas.
- **I-528 · A que vence hoje passa na frente (feita):** quem pagava 35 milhões para virar enredo via a apuração em 33 de 191 vezes: na fila, a cena que só vale neste ano empatava com as atrasadas, e a vida de hoje perguntava se ela podia esperar sem olhar o prazo. Agora são 72 em 121; o resto perde para velório, sonho realizado e outras com data própria.
- **I-529 · A fala de época acaba quando o invento chega (feita):** a prova também achou caminhão em 1873. Procurando a causa em 2.400 vidas de época, apareceram o cinema de 1909 e o posto de 1930: a tabela tinha a tradução, mas ela acabava antes de o invento existir. Eram treze trocas assim; o validador agora recusa esse buraco. Dezessete epitáfios e descrições, que a prova não lê, também ganharam a fala da época. Medido de novo em 2.340 vidas: nenhuma frase fora do tempo.
- **I-530 · A chefia é uma pergunta (feita):** hipótese: a carreira era a frente que menos voltava (13% das escolhas citadas como causa em até 15 anos) porque o degrau que mais muda a vida era um sorteio calado. Agora a vaga de chefe chega com quem trabalha ao lado: aceitar, indicar essa pessoa ou ficar no ofício mudam cargo, salário e quem manda em quem, e cada resposta tem continuação (o corte de um nome, o reencontro, a equipe deixada, quem você indicou). O salário e o cargo sobem pela mesma conta da promoção.
- **I-531 · O ofício explica a cena do ofício (feita):** a cena que só existe porque você é enfermeira não apontava nada, porque a condição lia a profissão e a causa só olhava qualidades. Agora aponta a seleção em que se passou, o curso escolhido e o degrau que se subiu. Com a I-530, a carreira foi de 13% para 25%.
- **I-532 · O que se escolheu fora, na cidade nova e na velhice volta (feita):** dezessete continuações, cada uma marcada pela resposta que a causou. **Dois consertos de regra:** o testamento assinado na cena era só texto e agora vale para quem herda; e a língua de lá, que só mudava piadas, pesa na vaga (0,6 virou 0,77 pelo diploma não reconhecido e 0,78 pela língua que falta). Medido em 240 vidas: cidade 41% para 52%, outro país 13% para 49% (amostra pequena, 84 escolhas), faculdade 36% para 46%, velhice 42% para 52%. As cenas que abrem essas histórias eram raras demais (0,4% a 0,9% das vidas) e ganharam peso.
- **I-533 · A demissão escondida (feita):** lida numa vida jogada no navegador: sem trabalho desde os 30, ela conheceu o par aos 33 e aos 37 "escondia" dele a demissão. A cena agora pede que a demissão seja recente (`eu.anos_parado`), o namoro, mais velho que ela, e a casa, dos dois. Outras duas cenas de casa dividida também não saem para quem ainda mora com a mãe.
- **I-534 · Abrir e vender no mesmo dia dava lucro (feita):** o jogador neural achou. Na economia aquecida, quem compra paga um prêmio pelo negócio, e ele valia até para a empresa aberta naquele ano. Agora ela não tem prêmio, e o desconto da crise continua.
- **I-535 · "O patrão é um algoritmo", e havia um chefe (feita):** a entregadora de aplicativo era chamada pela colega para fraudar o contrato "da firma" e contava ao chefe. A regra dava chefe a todo mundo com salário. Quem vive por conta ou é a dona da casa agora só tem colega, e seis cenas de escritório pedem um emprego com chefia.
- **I-536 · O livro de R$ 200 não suja o nome (feita):** "o seu nome foi para o cadastro de devedores, porque aos 84 você leu um livro por mês". O porquê era a maior escolha que sacou no cheque especial, mesmo que as contas do ano fossem quase tudo. Agora só é causa a escolha que fez um quinto dos saques; sem ela, o jogo não aponta nenhuma. E as bodas de prata não dizem mais vinte e cinco para quem faz vinte e sete.
- **I-537 · Os ofícios de muita gente (feita):** hipótese: a variedade falta porque quem não estuda vira sempre a mesma pessoa. Dez profissões que empregam milhões no Brasil e não existiam no jogo: doméstica, auxiliar administrativo, caixa, caminhoneiro, motorista de ônibus, gari, costureira, cuidador, agente de saúde e feirante. Cada uma com um dilema e a continuação dele. A primeira carteira assinada abria sempre o mesmo escritório; agora sorteia treze portas, e o texto fala da que abriu.
- **I-538 · Voltar a pedir perdão não pode ser pior que nunca ter pedido (feita):** 242 recusas para 50 perdões em 200 vidas, e a chance caía a cada tentativa (38%, 23%, 9%, 4%). Duas causas: insistir pesava contra como quem pede dinheiro de novo, e a distância contava duas vezes (quem está magoado já está distante). Agora a insistência amolece e a distância pesa menos: 37%, 23%, 22%, 14%. Com mágoa acima de 45, quase ninguém perdoa, como antes. A medida do túnel contava só a cena da receita; conta o pedido de verdade.
- **I-539 · O toque que não decide nada (feita; fecha a I-526):** 24 das 151 ações da vida abriam uma lista com uma opção só, e o toque nela não escolhia nada. O botão passa a dizer qual é a ação e faz num toque, onde a frase cabe (até 22 letras) e ninguém precisa decidir nada; o pedido a alguém continua na lista, que mostra como a pessoa está, e com a letra grande o botão mostra o verbo e abre a lista, como antes. A conta do túnel cobrava abrir a folha a cada ordem; a folha fica aberta, e quem abre uma vez paga uma vez. São dois efeitos diferentes: o primeiro é toque a menos para quem joga, o segundo é conta certa.
- **I-540 · Quase ninguém casava (feita):** achada medindo a variedade. De 160 vidas que passaram dos 30, 133 namoraram e 25 casaram: a pergunta do par disputava o ano com centenas de cenas, e pedir em casamento exigia declarar um plano antes. Agora quem ama há dois anos ou mais pergunta, pela idade e pelo vínculo; quem joga pode pedir quando quiser; e o casamento entra em crise pelo que há entre os dois, e não pelo sorteio. **A primeira medida errou para o outro lado:** com todo mundo casando com o primeiro amor, as vidas com um ex caíram de 25% para 15%. Quem é jovem conhece mais gente, o namoro dessa idade acaba mais, casar pede dois anos juntos, e o casamento ruim entra mais em crise. Em 478 vidas que passaram dos 30: casaram 80% (17% antes), 5% nunca amaram ninguém (10% antes) e 20% têm um ex (23% antes).
- **I-541 · Duas causas falsas lidas jogando (feita):** aos 40, "você passou para a metade de cima do país, porque aos 25 fez concurso": o emprego durou um ano. O aumento agora conta até o ano em que se perdeu. E o veterinário recebia "um paciente famoso no plantão"; agora é o dono de um gato.
- **I-542 · O degrau que se perdia e o chefe que não existia (feita):** a primeira prova da 1.108 mostrou os bilionários feitos do zero em 1,09% (0,59% antes, limite 1%). Duas causas. **Uma é antiga:** quem recomeçava em outra cidade descia um degrau e ficava com 70% do salário do de cima; no futebol, onde cada degrau vale onze vezes o anterior, subir de novo multiplicava tudo, e um craque chegou a R$ 545 milhões por ano (a tabela vai a 36). Agora o degrau perdido leva o salário dele. **A outra veio da I-535:** o cantor e o jogador tinham um chefe que não existia, e ele segurava a subida em 15%. O chefe saiu, e o palco diz por conta própria que ninguém ali abre a porta. Medido nas mesmas vidas (quem enriquece pela estratégia, sem berço): 1,0% antes, 1,8% na primeira prova, 1,2% agora.
- **I-543 · Quem chegou neste ano ainda não ouviu a fofoca (feita):** a auditoria achou uma chefe que soube do segredo no mesmo ano em que a anterior se aposentou, e o livro guardava as duas coisas fora de ordem. A notícia passa a correr a partir do ano seguinte.
- **I-544 · Quase todo mundo termina rico (medida, só proposta):** a variedade medida não subiu com os ofícios e o casamento (cerca de 890 vidas distintas por mil, contra 900 da 1.108): "namorando" virou "casado", e a conta ficou a mesma. O que achata está em outro lugar: 82% das vidas simuladas terminam ricas ou muito ricas. De quem nasce sem fortuna, a renda mediana é de R$ 204 mil por ano aos 30, R$ 303 mil aos 45 e R$ 606 mil aos 60. Não há um defeito único: são três promoções por vida que, somadas, multiplicam a renda por vinte, e robôs que escolhem as carreiras que mais pagam. Rever a tabela de cargos mexe em toda a economia e pede a própria rodada de provas.
- **I-545 · Eleito não explica derrota (feita):** achado lendo uma vida jogada no navegador: "perdeu a eleição para deputado estadual, porque aos 30 você foi eleito vereador". O cargo explica o convite, e a derrota ficava com a mesma causa. Agora a derrota para um cargo novo não aponta o cargo antigo (há teste). E quem pula o ENEM para trabalhar recebe por diária: o texto dizia "o primeiro salário", e aos 18 a pessoa vivia de bico.
- **I-546 · A chave de Joana (feita, 1.110):** a chave do trabalho está no seu bolso e a mãe estreia no coral em 40 minutos. Fechar leva 25, o ônibus 22, o táxi 12 (R$ 18 a mais): de táxi, 3 minutos antes; de ônibus, 7 depois; ensinando quem acabou de entrar (35), 17 depois; com o colega que aceita fechar (5 para passar a chave), 13 antes; se ele recusa, 12 depois. A conta mora em `compromissos.ts › atraso`, e um teste confere o texto com ela. Vale para quem nunca teve empresa. O nome de quem aprende sai do sorteio da vida, como todo mundo: Joana já existe na história da padaria.
- **I-547 · A promessa é da pessoa, a chave é da casa (feita, 1.110):** o compromisso guarda com quem foi feito (o número da pessoa que já existe em `pessoas.ts`), onde, a entrada que o fez, o prazo e o trato. Trocar de chefe não muda a quem se deve; quem chega na vaga não herda cobrança, confiança nem segredo; quem se demite continua devendo e perde a chave na hora. A promessa só nasce da resposta registrada: a recusa não deixa dívida.
- **I-548 · O reencontro é o que aconteceu (feita, 1.110):** quem aprendeu vive a vida dela: fica na casa, vai para o concorrente, muda de cidade ou morre, com a mágoa e o afeto pesando. De 6 a 12 anos depois, a cena é a do que houve; se ninguém ensinou, é essa a história. Só pergunta do coral quem soube dele.
- **I-549 · O diretor separa as cenas uma vez só (feita, 1.110):** hipótese: guardar, para cada idade, as filas que dependem só do tipo da cena poupa tempo sem mudar nenhuma história. Alternando as duas versões na mesma máquina; se não der ganho medido, sai. Deu: 209,9 → 198,2 ms por vida (−5,6%), ganhou nas cinco rodadas, e as 150 vidas saíram idênticas. Fica.
- **I-550 · A cena que cabia e nunca vinha (feita):** a primeira prova da 1.109 reprovou por duas cenas que nenhuma das 10.000 vidas viu. O show da banda cabia em 4% das vidas, por uns catorze anos em cada uma, e só vinha por sorte: quem entra na banda não marcava nada. Agora a escolha marca o show, de seis a nove anos depois (19 de 19 vidas; antes, nenhuma). A fábrica da Zona Franca só cabe no Amazonas e não tinha a vez das cenas raras: passou a ter (17 de 233 vidas em que coube; antes, nenhuma em 17). A régua dos pesos (`scripts/pesos.ts`) tirava essa vez de cada cena rara que aparecia, e ela voltava a sumir: não tira mais, e passou a medir também as de salário curto.
- **I-551 · Sair de casa sem ninguém falar nisso (feita):** uma vida em cada três deixava a casa dos pais numa linha calada. A conversa era marcada aos 25 e perdia a vez na fila até a pessoa casar ou passar dos 30 (84 de 397 vidas). Agora ela vem no ano dela: 67% → 79% das vidas a ouvem antes dos 32. Quem casa cedo ou compra casa continua saindo sem ela.
- **I-552 · O par (1.111):** 60 pés esquerdos e 42 direitos do mesmo modelo e número são 42 pares, não 51: quem divide 102 por dois promete nove pares que não existem. O estoque de Odete vira uma conta de verdade (`pares.ts`: modelo, número e lado), e a troca põe um par no lugar do outro sem virar segunda venda.
- **I-553 · O recurso (1.111):** a remessa que deixaria três meses de folha da subsidiária sem cobertura pode ser contestada por quem dirige a empresa. Quem decide é o conselho fiscal, que não deu a ordem; sem assinatura até o prazo, o dinheiro fica onde estava. A ordem que passa sem recurso aparece antes na folha, para ninguém descobrir depois. Abaixo da controladora só: da sua empresa para a sua conta, e para baixo, nada muda (pedido do dono de 12/11).
- **I-554 · O voto (1.111):** com 4.900 votos em 10.000, comprar 101 dá a maioria (5.001); cancelar 200 empata (4.900 de 9.800), e cancelar 201 dá a maioria. A conta é a de `controle.ts`, a mesma da folha.
- **I-555 · Trinta dias para a equipe (1.111):** quem recebe uma oferta pela empresa pode dar trinta dias à equipe. Se quem aprendeu a fechar a casa com você ainda está na sua vida, é essa pessoa que pede o prazo.
- **I-556 · A crise que se finge não ver volta (feita, 1.113):** a 1.109 fez a maioria casar, e as vidas com um ex caíram de 24,9% para 20,4%. Duas causas achadas no código, a conferir com `exm.ts`: "Fingir que está tudo bem" não tem consequência (a crise do casamento vem uma vez na vida), e a terapia é uma moeda de 60%, que ignora o que há entre os dois. Hipótese: a crise fingida volta mais pesada, e a terapia é a pessoa quem decide, pelo vínculo e pela mágoa. Sem mexer em peso de cena.
- **I-557 · A verdade que custa uma amizade (feita, 1.113):** o envelope da vaquinha sumiu, e um amigo diz que viu a colega com ele. Você repassa, pergunta a ela ou guarda. No ano seguinte vem o que houve de fato, e corrigir expõe quem contou a você. O fato tem fonte, versões e uma lista de quem recebeu cada uma, pelo número da pessoa. A correção só muda quem a recebeu e continua na sua vida; quem não recebeu segue com a versão antiga; a colega que chega na vaga não ouviu nenhuma das duas; e quem recusa o pedido de desculpas encerra o assunto. Aproveita os círculos de `segredos.ts` e a opinião de `relacoes.ts`.
- **I-558 · O primeiro amor vinha aos 25 (1.113):** achado medindo as vidas com um ex. Dos 16 aos 17 a chance de alguém aparecer era de 12% por ano, e o primeiro namoro caía, na mediana, aos 25: chegava já perto do casamento, sem tempo de acabar. Com 30%, a mediana vai para 22 e um quarto das vidas namora aos 16. Em 400 vidas com as mesmas sementes, somado à crise que volta (I-556), as com um ex vão de 17,5% para 23,3% (a prova de 10.000 vidas lê uns 3 pontos a mais que a minha amostra).
- **I-559 · Por que os finais se parecem (medida, versão própria):** em 500 vidas, 84% terminam ricas ou muito ricas; as outras partes da conta variam bem mais (a origem tem 4,5 bits, a riqueza final 1,6). Mais ex e menos casados movem quase nada (468 → 469 finais distintos em 500). O que falta está no I-544: três promoções multiplicam a renda por vinte. Mexer nisso muda a economia inteira e vai numa versão só dela, com a mobilidade medida antes e depois.
- **I-560 · Quem mora com você muda de cidade sem ser ouvido (feita, 1.114):** hoje a mãe, o pai ou a avó que moram com você (`mora_junto`) vão junto na mudança por regra (`mudanca.ts`), e nenhuma cena pergunta. Na casa de portas diferentes, sem o sim da pessoa a mudança dela não acontece, e quem sai para de dividir as contas dali em diante, sem apagar o que já pagou. Feito: cada um quer cuidado, privacidade ou endereço (`portaDe`, pelo jeito e pelo corpo); a prévia da mudança diz antes quem não vai e por quê; convidar um dos pais espera o sim; o amigo que divide o aluguel (`portas.ts`) pode sair, e a outra metade passa a ser sua daquele dia em diante. Em 400 vidas: 48 têm a conversa da porta, 20 veem alguém pedir a própria casa, 10 veem a mala na sala.
- **I-561 · O domingo que ninguém vende (feita, 1.115):** alguém da sua vida pede para repetir um domingo bom, e você pode guardar o dia: para jogar, pintar ou ajudar, conforme quem chamou, ou só para descansar (`domingo.ts`). Faz bem todo ano, e quem vem pode parar de vir. A oferta de uma loja paga R$ 6 mil por uma faixa: recusar não tira nada, aceitar tira metade do bem. Vira tradição quando outra pessoa chama, e só então passa a quem herda. Se a última pessoa sai, o combinado acaba sem culpa nem mágoa. Em 400 vidas, 20 guardam o domingo (5%).
- **I-563 · O save do império (feita, 1.111):** na prova da 1.110, o maior save da amostra passou de 1 MB (1.035 KB), e a mediana ficou igual (335 KB). A causa é a vida com muitas empresas: a mesma conta aparece milhares de vezes no livro, e o número dela no dicionário era o da ordem de chegada, longo para quem chega tarde. O dicionário agora numera pelo uso (`compacto.ts`): 3% a 4% a menos nas vidas grandes, sem perder nada, e o save de antes abre do mesmo jeito.
- **I-564 · O nome de quem era (feita, 1.111):** lendo uma vida inteira na tela, três causas erradas. A ficha "vínculo do casal" aparecia com quem já era ex, e a mágoa de um amor antigo ganhava o nome do amor novo, porque a tela lia quem ocupa o papel hoje: agora lê quem ocupava na época (`pessoas.ts › nomeNaEpoca`). A faculdade a distância vinha "porque aos 11 você vendeu picolé": `trabalhou_cedo` queria dizer duas coisas, e só o caminho do ENEM a dá. E o craque de R$ 1,7 milhão por mês ouvia o preço de um quarto.
- **I-566 · Dois bolsos, duas divisões do mesmo mercado (achada na prova da 1.111, feita na 1.113):** a bancada de 100 gerações viu o dinheiro aplicado render 0,08% acima do teto (`regime-arriscada:101`, geração 78, ano 3978). A carteira calcula a parte que cabe na etapa da economia, e a holding com a dupla do valor calcula a dela depois, com o caixa que entrou no meio do ano: as duas partes somam mais que o mercado inteiro. O conserto é a holding ficar com o que sobrou do mercado naquele ano, não uma régua mais frouxa.
- **I-567 · O que o primeiro amor empurrou (feita, 1.113):** com o namoro aos 16 mais comum (I-558), dois testes de amostra falharam, e a causa era real: em 200 vidas, a conversa de sair de casa caía de 84% para 78%, e a primeira chance de quem sonha com o palco, de 59% para 46%. O namoro de escola contava como cinco anos de vida dividida, e o primeiro encontro tomava o ano do primeiro palco. Até os 25, só casar, ter filho ou comprar a casa dispensa a conversa, e o encontro espera um ano, uma vez só. Depois: 84% e 72%.
- **I-568 · A cena que dá nome à versão não vinha (feita, 1.113):** a história do envelope cabia em 142 de 150 vidas e aparecia em 2 de 400: é a mesma causa da chave de Joana (I-550), o sorteio que nunca chama a cena sem fila. Agora a vida a chama quando quem trabalha com você e a sua amizade de fora estão por perto, uma vez, sem mexer em peso: 82 de 400. Na leitura da vida inteira apareceu outra mentira: o fim do sonho do império falava da fachada e dos salários de uma empresa vendida treze anos antes; agora há um fim para quem ainda a tem e outro para quem não a tem mais. O teste dos costumes caiu no caminho, e não era piora: em 600 vidas a média é 2,15 na 1.111 e 2,11 aqui (erro de 0,07); a meta de 2 ficou, e a amostra foi de 120 para 480 vidas.
- **I-569 · A lojinha com gerente de operações (feita, 1.114):** numa vida lida inteira no navegador, uma loja que vendia R$ 9,5 mil por ano tinha gerente de operações, sala e planta de ampliação. Abaixo de R$ 1 milhão de procura, quem fala é quem trabalha com você, e o desenho é num guardanapo. Na mesma vida, a lembrança de ter indicado a colega para a chefia a chamava de "sua chefe", porque o resumo da escolha é escrito depois do efeito: diz o nome dela. Procurei as outras cenas com o mesmo par (troca de papel e {ator.quem} no resumo), e era a única.
- **I-570 · O teste que a máquina lenta reprova (feita, 1.114):** o CI do branch da 1.113 caiu em `empresa.test.ts`, que joga 180 vidas: 62,6 s, com limite de 60 s. O mesmo commit passou na `main`. Outro estava em 59,3 s. O limite só serve para pegar travamento; foi para 180 s nos testes que jogam vidas, e nenhuma conta esperada mudou.
- **I-571 · Rico em relação a quê (feita, 1.115):** a I-559 culpava a tabela de cargos. O experimento negou: derrubar a pirâmide das promoções de 0,8 para 0,6, 0,45 e 0,3 deixou os finais distintos iguais (560, 558, 560 e 561 em 600 vidas). A causa era a régua: a classe usava as faixas em reais de 2026, e o país fica 2,4 vezes mais rico até o fim da vida; a mesma vida lia "você passou para a metade de cima do país" e terminava "muito rica". A classe agora olha o que uma pessoa produz no país do ano (`classeNoPais`), como a linha do lugar já fazia; bilhão continua sendo bilhão. Em mil vidas: "muito rica" 56% → 38%, finais distintos 891 → 907. O patrimônio de ninguém mudou. A renda do trabalho ainda se multiplica por 28 em quase três promoções por vida (metade chega ao último cargo): fica medido, e não é o que achata os finais.
- **I-572 · O amor da escola respondia como um de quarenta anos (feita, 1.115):** três em cada quatro vidas tinham um amor só. Quando o namoro esfriava, quem tinha 18 anos aceitava tentar de novo com a mesma firmeza de quem tem 40. Quem começou antes dos 20 agora pesa isso até os 27, e diz: "vocês começaram cedo". Com filho ou casamento, não pesa. Em 600 vidas, as que têm um ex vão de 20,2% para 22,3%, só pelos namoros de escola.
- **I-573 · Cinco causas que a leitura de uma vida achou (feita, 1.115):** a Confeitaria da Vó Antônia abria e, no ano seguinte, chamava-se Pinto Atacado (`abrirEmpresa.nome`); a herança dos 54 levou aos 10% mais ricos, e a linha agradecia ao emprego dos 25 (`lugar.ts › aGota`: o que, sozinho e neste ano, fez passar a porta, vem primeiro); a moça do leite voltava "no fim do turno" de quem já estava aposentado; o bolo saía de uma receita "guardada de cabeça" por quem tinha guardado o caderno; e o irmão mais velho só aparecia aos nove anos, já doente (a primeira linha da vida diz quem já estava em casa).
- **I-524 · O tempo por vida (feita em parte):** hipótese: uma função só pesava mais que as outras. O perfil negou: nenhuma passa de 3,4% do tempo; o que somava era conferir as mesmas 1.700 cenas várias vezes no mesmo ano e somar o patrimônio a cada pergunta. Com o filtro barato na frente e a soma guardada enquanto nada muda, 413 ms viraram 356 na mesma máquina, alternando as duas versões, com as mesmas histórias. Filtrar as cenas do ano uma vez só no diretor foi tentado e deixou mais lento (quase todo ano só duas ou três das vinte filas são olhadas): desfeito. O limite de 30 ms é de quando o jogo tinha um décimo das histórias. **Proposta ao dono:** medir por ano vivido, com teto de 6 ms (hoje, 5); o limite não mudou.
- **I-525 · O texto que rola com letra grande (feita):** hipótese: os textos eram longos demais. A medida negou em parte: dos 167 cartões que rolavam em 540, 44 escondiam menos de uma linha. O respiro do cartão cede antes de o texto rolar: 30,9% para 15,9% (limite 25%), sem mudar a letra nem o alvo de toque. Fecha a I-517.
- **I-526 · Os toques por vida (medida, só proposta):** 519 por vida em 100 vidas: 303 nas ações do ano (151 ações, dois toques), 139 nas folhas (46 operações, três toques), 65 nas respostas e 12 no "+1 ano". O robô abre folhas em 27 anos da vida e faz 46 operações, então a conta de três toques por operação cobra a abertura da folha 19 vezes a mais. Um toque direto quando o verbo só tem uma ação economizaria 23, e esconderia o preço e a dica: não foi feito. **Proposta ao dono:** dois números, o que se toca para viver (381, teto 400) e o que se toca porque se quis mexer no dinheiro; o limite de 480 não mudou.
- **I-520 · A busca dirigida contra o acaso (experimento, só proposta):** hipótese: procurar a cena rara com um robô que escolhe o caminho dela acha mais por segundo do que jogar vidas ao acaso. Medida: as 24 cenas que menos aparecem, 50 segundos de processador cada uma. A dirigida achou 16 aparições; o acaso, no mesmo tempo, acharia cerca de 0,8 (46 aparições em 10.000 vidas de 309 ms). Mas ela só chegou a 9 das 24: as que dependem de fortuna ou de cargo, que a classe escolhida no começo aproxima. Nas outras 15 (a segunda chance, a mão na escada, o rádio, o técnico) não achou nenhuma em cerca de 70 vidas cada uma. Conclusão: não substitui a prova; serve de complemento, como já é. Proposta para depois: ensinar o robô a olhar também as condições de pessoa e de lugar, e não só as marcas, e medir de novo nas mesmas 15.
- **I-574 · As dezoito que não voltavam (feita, no ramo):** dezoito escolhas da infância só mexiam em números. Cada uma abre agora uma cena com data marcada: a moça do cadastro reconhece "a criança do fubá", o crachá que a mãe nunca usou aparece na gaveta, o olheiro senta ao lado na barraca de pastel, a plateia do chuveiro leva pipoca. São 16 cenas (`80-voltas-da-infancia.json`, desenhos em `voltaram.ts`).
- **I-575 · O segundo momento (feita, no ramo):** em 272 finais o desenho do começo e o do fim eram quase o mesmo. Passados quatro segundos, a cena muda para o que veio depois (`segundo.ts`).
- **I-576 · A mesma coisa duas vezes na vida (feita, no ramo):** a ladeira de rolimã tinha duas cenas quase iguais, e uma vida podia ter as duas. Quem já desceu não recebe a outra. A banca de doce muda de lugar conforme a idade, e o trabalho do pai é o trabalho dele: a obra, o ônibus, o caminhão, a sala de aula.
- **I-577 · A história na tela do ano (feita, no ramo):** com a letra grande, a coluna da idade comia um quinto de cada linha, e o botão do ano ocupava uma linha só dele. De 3 ou 4 linhas de história para 5 a 7.
- **I-578 · O que era só texto (feita, no ramo):** de cada 100 cenas antes dos 18, 11 não tinham desenho, e em vidas seguidas chegavam a 25. As dezenove que mais apareciam ganharam a pergunta, o ato e a consequência desenhados, e nove delas deixam alguma coisa na parede.
- **I-579 · Quem foi embora não está na sala (feita, no ramo):** o pai ausente aparecia na sala, no retrato e oferecendo a mesada. Agora só entra na cena que fala dele.
- **I-580 · Largar o emprego tem preço (feita, no ramo):** sem outro salário, a casa gasta o que guardou; abaixo de R$ 3 mil, a mãe volta a trabalhar, com a escolha de causa e o salário de antes, lido no livro. Em 1.500 infâncias por programa, sobram 9 anos de renda zero em 26.965, na casa que vive da reserva.
- **I-581 · A outra metade das voltas (feita, no ramo):** o papagaio do telefone e o balde com alça de arame: a escolha que não voltava, ou voltava com a causa de outra, ganha a própria continuação.
- **I-582 · Antes dos 18 é antes dos 18 (feita, no ramo):** aplicativo de namoro, bar da esquina e anúncio de cerveja saem do que se sorteia para quem tem 16 e 17; a briga de bar, a tatuagem e o karaokê no bar começam aos 18. Um teste barra a volta (`test/antes-dos-dezoito.test.ts`).
- **I-583 · O salário da cena é por ano (feita, no ramo):** seis escolhas (`78-liberdade`, `77-prisao`) davam por ano o que era de um mês. `renda` ganha `deAntes` (o salário perdido, lido no livro, com o cargo) e `aoMenos` (o piso, no índice de salários do país). O teste `salario-da-cena` recusa qualquer salário fixo abaixo de R$ 12 mil por ano.
- **I-584 · As histórias raras também se veem (feita, no ramo):** 97 histórias com escolha que só tinham texto ganharam a pergunta, o ato e o que veio dele. Antes, quem nascia em outra época via 94,5 de cada 100 cenas da infância com desenho; agora, 3 em 8.391 ficam sem.
- **I-585 · As 101 que faltam (ideia):** histórias de adulto que podem começar aos 16 ou 17 (a faculdade por dentro, o primeiro ano de ator, morar fora). Entram com o padrão dos 18 aos 30, quando ele for liberado.
- **I-586 · A linha que cabe no ano vazio (feita, no ramo):** a merenda e a casa cheia não têm escolha: são uma linha no ano da criança. Com a fila só das cenas desenhadas, não vinham em nenhuma de 1.200 infâncias. Agora entram no ano que ficaria sem história, em cerca de 1 em 6 infâncias, sem tirar a vez de cena nenhuma.

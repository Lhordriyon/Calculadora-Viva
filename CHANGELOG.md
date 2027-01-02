# 📜 Histórico de atualizações

Cada atualização vai ao ar inteira: jogável, medida pelo túnel de vento (10.000 vidas simuladas) e publicada no navegador e no APK. A mais nova fica no topo. As métricas de cada uma estão em [`docs/metricas.md`](docs/metricas.md) e as decisões em [`docs/decisoes.md`](docs/decisoes.md).

---

## Dos 0 aos 18 · 01/01/2027 (no ramo de trabalho)

- Revisão das 213 telas: as 169 frases dos anos sem escolha ganharam desenho (`src/arte/encena/linhas.ts`, `linhas1.ts` e `linhas2.ts`) e a aba "Este ano"; a tela do ano mostra o que aconteceu em frases inteiras (`src/ui/frases.ts`); parede e sofá com uma cor só por casa (`SOFAS`); o galo que some e a matrícula escolhida duas vezes; casamento, namoro, bebê, cartas e retratos redesenhados; nenhuma fumaça na boca de menor.
- Revisão de 02/01: a ação com sorte desenha a frase sorteada, que mora no desfecho (`tem`, em `atos.ts`, lia só o texto: o barco da Amazônia virava estrada); desenho novo para a corda de olho fechado, o mar até a cintura, o guarda-sol que voa, a audiência do rei, o aperto de mão na saída e a louça lavada de novo.
- A televisão volta quando o mês da família volta a sobrar (`aTelevisaoDaSala`), e não quando a dívida acaba; o desenho da sala segue a venda e a volta (`semTelevisao`), e não o saldo. Em 1.500 infâncias: foi embora em 197, voltou em 87 (antes, 189 e 67), e em nenhuma o dinheiro voltou sem ela.
- A tela do ano não corta frase: o marco encolhe antes de perder a borda, a notícia que sairia pela metade desce inteira, e "Suas escolhas" avisa "↓ tem mais".
- Os pesos das quatro cenas raras voltaram ao que eram; a mãe fica grisalha mais tarde; a babá tem um rosto só do começo ao fim.
- Toda história encenada da infância tem lugar, objeto, pose e reação próprios; dez que vinham só com texto ganharam desenho.
- Escolhas antigas passam na frente do que o mundo marcou até os 17, e o resultado diz "Porque aos…" na hora em que elas voltam.
- As ações do ano que começam antes dos 18 têm desenho, e o desenho lê o texto sorteado (a novela, a pescaria, o livro, o avião e o monstro do pai).
- A idade no corpo: `CRESCE` (`src/arte/gente.ts`) dá pernas, tronco e largura de cada ano dos 3 aos 17; três roupas novas (jardineira, vestidinho e jaqueta), a roupa de casa por idade e o uniforme de calça dos 12 em diante. De costas, o cabelo tem mechas e barra, e a roupa não mostra decote nem cordão; a função `costas` das cenas passou a usar o mesmo corpo das outras.
- A câmera da cena mede o corpo inteiro (`Quadro.corpos`), não só a cabeça: o braço do goleiro não sai mais pela beira.
- O rodapé das escolhas cedeu 15 px à história: com a letra em 1,45, ela volta a ter 20% da tela sem a cena baixar.
- Corrigido antes de publicar: o fundo da tela de novidades apagava o texto; "Porque aos 7… antes dos sete anos"; e a ficha da biblioteca, em que levar os livros ganhava em tudo.
- Infância rica e real: seis cenas (`src/arte/encena/ricos.ts`), a aula de etiqueta sempre vem para quem nasce no Palácio, e o texto repara quando quem é rico lava louça, descarrega caminhão ou entrega de bicicleta.
- A história de um irmão mostra esse irmão (aparecia sempre o primeiro da lista), e a sala reveza os irmãos quando são muitos.
- Notícia de casa na boca de quem a viveu; quem sarou vem contar. O cofrinho de quem é menor não perde para a inflação.
- A televisão da sala: a família que empobrece a vende diante da criança (quatro cenas novas, com a de papel na parede).
- A parede guarda a infância: cada coisa que uma escolha pendura tem o seu prego, na ordem em que chegou, e fica nele até os 21; a parede pintada continua pintada. Seis escolhas que não deixavam nada à vista ganharam a sua peça. Com a letra grande, a parede aparece até os 17.
- A câmera enquadra quem está na cena (`src/ui/Cena.tsx`): só chega perto quando todo mundo cabe, e nada importante fica embaixo da barra. A janela mostra a cidade onde se mora.
- O cabelo de quem raspou a cabeça só volta depois do barbeiro; o penteado acompanha a idade. A viagem de barco se passa no barco; o sábado sem luz, no escuro; o passeio de carrinho tem três cenas, uma para cada texto, e a pracinha também: o escorregador, o balanço e a gangorra.
- Oito cenas de volta (`src/arte/encena/devolvidas.ts`): o prato da vizinha, o risco no batente, a ficha da biblioteca, os gibis do primo, a ceia dos dois, a caixa de cartões, o segundo bolo e a janela das seis. 125 das 143 escolhas da infância deixam marca ou abrem uma história antes dos 18 (eram 113).
- No Palácio, os quadros saem de baixo da barra do nome; a mão pintada por cima deixa o prego vago, e o resto da parede não anda.
- Todas as telas de duas infâncias e as escolhas das 158 cenas estão em `lancamento/infancia/`, com a leitura do que ainda está feio, confuso ou repetido.
- O segundo momento (`src/arte/encena/segundo.ts`, com um arquivo por parte: `depois1.ts` a `depois7.ts` e `voltaram.ts`; as peças em `kit.ts`): a página vira e mostra a consequência. Os finais sem entrada ali já se transformam na própria cena.
- Dezesseis cenas de volta (`80-voltas-da-infancia.json`) para as 18 escolhas que não deixavam nada. Toda escolha encenada que se abre antes dos 15 agora deixa marca à vista ou abre uma história; a cápsula do tempo só volta depois dos 18.
- O dinheiro da família (`bolso.ts`): o mês sem salário sai do que há guardado, fora a casa. Quem nasce no Palácio não recebe bico, entrega nem concurso aos 18.
- Lugar certo (`src/arte/encena/show.ts`): o show no estádio, o comício na feira, o trabalho do pai pela profissão, a banca de doce pela idade. A ladeira de rolimã vem uma vez só.
- As ações do ano também têm segundo momento: as 81 que começam antes dos 18 (`src/arte/encena/depois7.ts`). O desenho muda com o texto sorteado e com o desfecho: pedir desculpas acaba no banco da praça, na ligação de uma hora ou em dois cafés e uma cadeira vazia.
- Dezenove histórias que eram só texto ganharam desenho: a pergunta e os dois momentos de cada final.
- Largar o emprego para criar a criança custa: a casa vive do que guardou, e quando acaba a mãe volta ao trabalho, com o salário que tinha (`voltou_pelo_mes`). Antes, a renda ficava em zero a infância inteira.
- O pai que foi embora sai da sala, da parede e das cenas que não falam dele. A avó que mora junto aparece em casa, e a aposentadoria dela entra na conta.
- Cada escolha volta com a causa certa: o papagaio que aprendeu o telefone não fala mais o palavrão, e quem puxou o balde de volta reencontra a alça, agora de arame.
- O desenho segue a frase: o rolê e o esporte pelo lugar, o curso pelo cartaz, o luto de preto, o túmulo com o retrato de quem está lá.
- Mais 97 histórias que eram só texto ganharam desenho: a pergunta e os dois momentos de cada final (`src/arte/encena/novas0.ts` a `novas10.ts`, com as peças em `novas-pecas.ts`). Entram as que só existem numa época, numa cidade ou numa família: o circo, a cheia do rio, a primeira televisão da rua, o 13 de maio, a hora da visita no hospital. Onde o texto sorteia, o desenho segue a frase.
- A merenda e a casa cheia, que são só uma linha do ano, voltam a aparecer no ano que ficaria sem história.
- O arquivo dos desenhos foi dividido em dois: inteiro, passava de 2 MB, e o jogo deixaria de abrir sem internet.
- O preço combinado com a concorrente acaba quando ela sai, e essa mudança agora está declarada no motor (`empresa.cartel`).
- A história que vem depois do 13 de maio de 1888 volta a acontecer. Ela citava uma palavra que só existe desde 1925, e por isso sumia da fila para todo mundo.
- O pedido da mãe ou do pai para assumir o negócio da família é iniciativa deles, e não mais um sorteio entre centenas de cenas: cerca de 2 vidas em 100 assumem, contra 1 em 1.000. A bolsa de estudos lá fora também volta a aparecer.
- Quem nasce antes de hoje volta a viver o que toda vida tem. Uma lista de datas deste ramo ("mensagem" só desde 1998, "crachá" só desde 1960) escondia 160 cenas, e ninguém nascido em 1940 namorava. Agora a palavra nova é dita como na época, e a cena fica. O luto e a festa de casamento, que já faltavam antes, também chegaram ao passado.
- O salário que a cena promete: seis escolhas gravavam o salário de um mês como se fosse o do ano, e quem pedia as contas e voltava caía para R$ 4.200 por ano. Agora o aumento aumenta, a volta devolve o salário e o cargo de antes (`renda: { deAntes }`), e o piso de quem começa anda com os salários do país (`renda: { aoMenos }`).
- "Isso ainda volta" só aparece quando a escolha deixou mesmo uma história marcada, e diz quando ela só chega depois dos 18. Antes, contava também o desfecho que não aconteceu.
- A televisão que sai e volta acompanha o ano: tubo até 2000, fina depois. A escolha de emoldurar a de papel só aparece para quem a desenhou.
- Corrigido na leitura das telas: a coberta que trocava de cor entre um momento e outro, a pelada de quinta à noite que acabava com o sol se pondo, dois sóis e duas luas no mesmo céu, a placa do tempo cortada na tela alta, a pipa em cima da janela, "as chaves dele" para quem é ela, e a princesa que morava em quitinete na história da galinha.
- A prova rápida do ramo (`tunel:rapido`) procura a cena que não apareceu como a inteira já fazia: a que alguma vida jogada do começo alcança é aviso; a que nenhuma alcança reprova. A procura joga todas as cenas que faltam em lotes que dobram, com o mesmo teto de 4.000 vidas por cena.
- Cada frase com o desenho dela (`src/arte/encena/conforme.ts` e `programas.ts`): as variantes sorteadas da pergunta, da resposta e da ação do ano foram postas lado a lado com o desenho, e as que não batiam ganharam o seu: a fila da padaria ou da farmácia, o primeiro ano sem quem morreu, a festa no quintal ou no salão, quem está na sombra da árvore, o primeiro encontro e o que a pessoa fez nele. Há teste.
- Na procura da cena rara, a mesma vida vale para todas as cenas que ela alcançar, e o aviso diz qual ela perseguia, para refazê-la igual. As vidas que já chegaram ficam em `scripts/chegou.json`, e a prova começa por elas.
- Dezenove histórias que eram só texto ganharam desenho (`src/arte/encena/sodotexto.ts`): a Copa, o primeiro celular, as brigas de madrugada, a festa junina, a mesada, as duas feiras de ciências, o sapato que molha e a sola de onze passos, o aniversário, a dor de barriga do domingo, a banda. Nove das escolhas delas ficam na parede de casa.
- O São João e o estudo para concurso foram refeitos (`src/arte/encena/arraial.ts`), e cada casa tem pelo menos cinco pregos (`epoca.ts › VAGAS`).
- App de teste (`.github/apk-de-teste.txt`): outro nome, outro pacote e outra chave, ao lado do jogo.
- A tela do ano mostra de 5 a 7 linhas de história, em vez de 2 ou 3 (4 quando há seis ações e o dinheiro da família quebra a linha), em 360 × 780 com a letra em 1,45.
- CI: num ramo de trabalho roda o túnel de 2.000 vidas; o de 10.000 roda na `main`, em PR e quando disparado. Nenhuma meta mudou.
- Correções: dinheiro e guarda da família, trava da terça em casa, óculos, corpos flutuando, lousa, papel de parede, nome comprido na placa.
- Antes dos 18 não há mais aplicativo de namoro, bar da esquina, anúncio de cerveja, briga de bar, tatuagem nem karaokê no bar: a mesma história vem com o aniversário, o baile da escola ou o ponto de ônibus, e três jogadas começam aos 18.

## Carne e Osso, etapa 4 · 31/12/2026

- 80 ações livres no botão Agir, a partir dos 7 anos (20 erradas, 20 arriscadas, 20 engraçadas, 20 ousadas), até três por ano. São storylets `jogada` com o campo `livre`; cada uma agenda uma cena só dela (o validador recusa a que não agenda), e a consequência cita a decisão.
- Cada ação se abre com a cena do lugar (`palco`, que também vale para qualquer cena do jogo) e, depois de feita, vira um cartão com a escolha, o efeito e o Seguir; a cena de cima vai ao lugar do que se fez.
- A cena pode dizer o ano em que passa a existir (`desde`), e a ação nunca aparece antes do mundo em que a consequência dela cabe (o validador confere).
- Os robôs da prova também dão na telha, cada um do seu jeito; a régua da tela mede os quatro grupos, a cena de cada ação e o cartão do que se fez.

## Carne e Osso, etapa 3 · 31/12/2026

- Doze momentos grandes em tela cheia, com cena animada e o rosto de quem joga: casamento, filho, formatura, posse, fama, primeiro milhão, partida, aposentadoria, falência, prisão, luto e morte. Saem da diferença entre a vida de antes e a de depois de cada passo; o motor não sabe deles.
- A prisão de verdade: a marca `na_prisao`, o mandado de quem queima os papéis da intimação, a fuga, a cela (só chega o que é de lá dentro, e a ficha do ano só tem o que se faz lá), a soltura marcada por causa (e remarcada pelo motor se a agenda a perder) e a certidão na entrevista. O golpe que falha leva à cela.
- Novidades com prévia de nove momentos com o rosto de quem joga.
- A régua da tela mede os doze momentos (tela cheia, arte em pelo menos 35% da altura, botão de 44 px dentro da tela, nada cortado).
- O bicho adotado na vida adulta grava a marca que as cenas do bicho pedem; antes de 1955, quem procura emprego leva carta de recomendação.

## Carne e Osso, etapa 2 · 31/12/2026

- **Época** (`epoca.ts`): as onze épocas do jogo (cinco de antes de 2026 e seis de depois) com aparelho, luz, céu, calçada e veículo próprios; antes de 1930, oito lugares de trabalho mudam (`lugares.ts › deAntes`).
- **O país na rua** (`mundo-na-rua.ts`, `onde.ts › sinaisDe`): a terra da região, a fase do ciclo, o ano de eleição e a guerra viram desenho na calçada.
- **A vida em casa** (`objetos.ts`, `onde.ts › naParede`): o retrato de quem se ama com o rosto da pessoa, o que se comprou na parede de cada uma das dez casas, e até dois sinais da vida no chão.
- **A placa** (`Cabecalho.tsx`): uma linha com o nome e a idade, três botões; o título de nobreza vira uma faixa de ouro.
- **Teste da arte** (`test/arte.test.ts`): os mínimos do lançamento conferidos no desenho (fases, tons, cabelos, roupas, estados, casas, cidades, trabalhos, países, épocas), no recorte que o celular mostra.

## Carne e Osso, etapa 1 · 31/12/2026

- **Cena viva** (`src/arte/`, `Cena.tsx`): pixel art desenhada por código, em camadas, para toda história do jogo. O lugar sai do texto, do trabalho, da casa, da cidade e do país; as pessoas, de quem a história cita.
- **Rosto** (`gente.ts`, `elenco.ts`): sete fases de idade, 8 tons de pele, 16 cabelos, 6 formatos, roupa pelo ofício, pela riqueza e pela época.
- **Tela nova**: a cena em cima, uma faixa com as barras e o dinheiro, e o texto com os botões embaixo. O retrato de cada um na folha Família. A capa também é desenhada.
- **Novidades** (`Novidades.tsx`): abre uma vez depois de atualizar e fica no menu.
- **Régua da tela**: a altura da cena entra na medida, e a faixa da história divide com ela o espaço que era só dela.

## Agir · 31/12/2026

- **O menu Agir** (`caminhos.ts`, `matricula.ts`, `Agir.tsx`), dos 16 anos em diante, no palco: mudar de cidade, mudar de país, trocar de trabalho, entrar na faculdade ou largar. Cada passo mostra dinheiro, tempo, pessoas e chance antes de confirmar.
- **O que cada opção rende** (`depois.ts`): a cena de curso, emprego ou mudança diz a conta embaixo do botão.
- **Mudar tem preço de verdade:** quem sai da casa dos pais vai de ônibus com a mala, e quem deixa uma casa quitada paga aluguel na cidade nova.

---

## O domingo que ninguém vende · 31/12/2026

Um dia que não se vende (I-561).

- **O domingo** (`domingo.ts`, `89-domingo.json`): descanso, esporte, arte ou voluntariado, pelo jeito de quem chamou; quem vem decide vir, e pode parar.
- **A faixa:** recusar o patrocínio deixa o bem do ano igual; aceitar corta pela metade e afasta gente.
- **A tradição:** exige que outra pessoa chame, e só então passa a quem herda e vinha.
- **Rico em relação a quê** (`campos.ts › classeNoPais`, I-571): a classe usa o tamanho do país do ano, e não os reais de 2026. O patrimônio de ninguém muda; o nome da faixa, os serviços e as cenas que dependem dela, sim.
- **O amor que começou cedo** (`decisao.ts`, I-572): quem namora desde a escola pode não querer tentar de novo, e diz por quê.
- **Cinco causas certas** (I-573): o nome da confeitaria fica; a herança explica a faixa nova que ela trouxe; a moça do leite acha quem já se aposentou; e a primeira linha da vida apresenta os irmãos que já estavam em casa.

---

## A casa de portas diferentes · 31/12/2026

Cada pessoa da casa responde por si (I-560).

- **As portas** (`portas.ts`, campo `porta`): cuidado, privacidade ou endereço, pelo jeito e pelo corpo de cada um. O convite e a mudança de cidade passam por `decidir`, e sem o sim a pessoa não vai.
- **A casa dividida** (`divide_a_casa`): o amigo paga a parte dele enquanto mora; quem sai encerra a conta futura, sem mexer no que já foi pago. Três cenas em `89-portas.json`.
- **A prévia da mudança** (`Cidade.tsx`): mostra quem não vai e por quê.
- **A lojinha não tem gerente de operações** (I-569): a cena da fila de pedidos fala do tamanho do negócio que você tem.

Na prova de 10.000 vidas, a conversa da porta aparece em 11,8% das vidas, a casa própria de quem mora com você em 3,3% e a mala na sala em 2,1%. Vidas com um ex: 21,8% → 21,7% (a meta é 25%). Finais distintos por mil: 900 → 898 (a meta é 918). Toques por vida: 488,3 → 489,0 (a meta é 480). Repetição na 20ª vida: 83,6% → 83,5%.

---

## O envelope da quadra · 31/12/2026

Um fato tem fonte, versões e quem ouviu cada uma (I-556 a I-558).

- **As versões** (`versoes.ts`, segredo `historia`): a história repassada chega a quem está na mesa, e a correção só a quem a recebe. Quem não estava guarda a versão antiga, e a colega nova não herda nenhuma. Cinco cenas em `88-versoes.json`.
- **A recusa encerra:** quem disse não ao pedido de desculpas sai das ações de pedir perdão e de fazer as pazes. Se voltar, é a pessoa que procura.
- **A crise do casamento** (I-556): fingir que está tudo bem traz `a_gaveta_vazia` de 2 a 4 anos depois, e na terapia quem decide é o par, pelo que há entre vocês, não uma moeda de 60%.
- **O primeiro amor** (I-558): aos 16 e 17, a chance de alguém aparecer vai de 12% para 30% por ano. A mediana do primeiro namoro cai de 25 para 22 anos.
- **O que ele empurrou** (I-567): o namoro da escola não tira ninguém da casa dos pais em silêncio, e o primeiro encontro cede um ano ao primeiro passo de um sonho. A chance do palco em até três anos vai de 59% para 72%.
- **A história chega** (I-568): a do envelope aparecia em 0,5% das vidas da amostra e vai a 20%. E o fim do sonho do império deixa de citar a empresa que você já vendeu.
- **Um mercado só** (I-566): a carteira de quem joga e o caixa que a dupla do valor aplica dividem o mercado uma vez por ano; antes, somavam um pouco mais que ele.

Na prova de 10.000 vidas, a história do envelope aparece em 19,8% das vidas, o envelope que reaparece em 2,7% e a gaveta vazia em 1,7%. Vidas com um ex: 20,4% → 21,8% (a meta é 25%). Finais distintos por mil: 893 → 900 (a meta é 918). Toques por vida: 489,3 → 488,3 (a meta é 480). Repetição na 20ª vida: 84,0% → 83,6%.

---

## O par, o recurso e o voto · 31/12/2026

Três contas que o jogo passa a fazer de verdade (I-552 a I-555).

- **O estoque por modelo, número e lado** (`pares.ts`, entidade `lote`): um par são dois lados do mesmo modelo e número; a troca repõe o par sem contar outra venda. Duas cenas em `87-par-e-voto.json`.
- **O save do império** (`compacto.ts`): o dicionário do livro numera os nomes pelo uso, e a vida de quem tem muitas empresas ocupa de 3% a 4% menos. Save antigo abre igual.
- **O nome de quem era** (`pessoas.ts › nomeNaEpoca`, I-564): a ficha de vínculo e de mágoa diz o nome de quem estava ali na época, e não o de quem veio depois. A faculdade a distância e a conversa de sair de casa param de dizer o que não cabe.
- **O recurso** (`recursos.ts`, entidade `rec`): a remessa de quem joga que deixa menos de três meses de folha na subsidiária fica no papel. O conselho fiscal assina se o ano cobriu a folha, nega se a empresa perdeu dinheiro, e o prazo de dois anos vence sem assinar. A folha e a estrutura do ano saem de uma conta só (`negocio.ts › folhaDoAno`), que o conselho também usa.
- **Os votos** (`votos.ts`): a conta da maioria é a mesma na folha, no conselho e na cena; autorização, ações à venda e caixa são conferidos nesta ordem, antes de qualquer pagamento.
- **Os trinta dias** (`92-empresa.json › proposta_de_compra`): a equipe compra 51% pelo preço justo, e quem jogava fica com 49%.
- **O link do app** (`android.yml`): a troca do APK apaga o antigo antes de subir o novo, e um erro 500 do GitHub no meio da 1.110 deixou a página sem arquivo. O envio agora tenta até cinco vezes.
- **A prova, antes e depois:** o maior save da amostra cai de 1.035 para 993 KB e volta ao limite de 1 MB; finais diferentes 892 → 893 por mil vidas (a meta é 918); repetição na 20ª vida 83,4% → 84,0%; vidas com um ex 20,4% → 20,4% (a meta é 25%); tempo de máquina por vida 290 → 285 ms; toques 488,9 → 489,3 (a meta é 480).

---

## A chave no seu bolso · 31/12/2026

O que se promete a uma pessoa, e o que é da casa (I-546 a I-551).

- **O compromisso** (`compromissos.ts`, entidade `cmp`): a pessoa (o número que ela já tem), a casa, a entrada que o fez, o prazo e como acabou. Trocar de chefe não o transfere, quem ocupa a vaga não o herda, e ele só nasce da resposta registrada.
- **A noite do coral** (`86-chave.json`, oito cenas): a conta dos minutos mora no motor e a tela a mostra; de 6 a 12 anos depois, uma de cinco cenas, conforme o que aconteceu com quem você ensinou ou não.
- **A conversa de sair de casa** vem no ano dela (I-551): 38,0% → 51,4% das vidas da prova.
- **O diretor separa as cenas por tipo uma vez só** (`diretor.ts › fila`, I-549): 5,6% menos conta por vida, em cinco rodadas alternadas, com as 150 vidas idênticas.
- **A prova:** 10.000 vidas nas 11 etapas, na primeira. A noite do coral vem em 4,3% das vidas. Assinaturas 895 → 892 por mil e vidas com um ex em 20,4%: as duas metas seguem abertas, e a próxima versão cuida das causas (I-556). Toques 489,4 → 488,9; votos que elegem 21,8% → 22,2%.

---

## Vidas mais diferentes · 31/12/2026

Mais variedade com os motores que já existem (I-537 a I-541).

- **Dez profissões** (`mundo.json › carreiras`, `75-oficios-da-rua.json`): vinte cenas, cada dilema com a continuação dele. A primeira carteira assinada sorteia treze portas, e o trecho que fala da profissão se decide depois do efeito (`storylets.ts › trechosDoOficio`).
- **O casamento é uma regra** (`familia.ts › querCasar`, `casamentoEmCrise`): a pergunta vem pela idade, pelo tempo e pelo vínculo; a crise, pelo vínculo e pela mágoa. Pedir em casamento não exige mais um plano. Quem é jovem conhece mais gente, e o namoro dessa idade acaba mais: o primeiro amor não é sempre o último.
- **O perdão** (`decisao.ts`): insistir amolece e a distância pesa menos. O túnel passou a contar o pedido de verdade, e não a cena da receita.
- **O verbo de uma ação só** (`Palco.tsx`) age num toque e diz o que faz, onde a frase cabe e não é um pedido a alguém. A conta de toques do túnel segue a tela: a folha aberta conta uma vez por ano.
- **As cenas montadas** (`demiurgo.json`) ganham peso, sem mudar nenhuma peça.
- **A subida explicada pelo emprego** (`lugar.ts`) só conta enquanto ele durou.
- **A derrota na urna** (`storylets.ts`) não aponta mais como causa o cargo que a pessoa já tinha (I-545).
- **Duas cenas que cabiam e nunca vinham** (I-550): o show da banda é marcado pela escolha, a Zona Franca tem a vez das raras, e `scripts/pesos.ts` não tira mais essa vez.
- **A prova:** 10.000 vidas nas 11 etapas. Toques por vida 513,0 → 489,4; V20 83,0% → 83,5%; assinaturas 902 → 895 (a meta de 918 continua aberta, I-544); vidas com ex 24,9% → 20,4%.

---

## O que você escolheu volta · 31/12/2026

As cinco frentes da vida comum (cidade, outro país, carreira, faculdade e velhice): só o que faltava, com 24 cenas de consequência (I-530 a I-532).

- **A vaga de chefe** (`carreira.ts › aCadeiraEstaVaga`, `85-chefia.json`): vira uma pergunta, uma vez por emprego, em 28 profissões. Aceitar sobe o cargo; indicar faz do colega a sua chefia, com a memória dele; ficar no ofício fecha a porta ali.
- **A cena do ofício tem causa** (`condicoes.ts › causasDe`): a profissão, o curso e o degrau apontam a escolha que os definiu.
- **A língua de lá** (`carreira.ts › faltaALingua`) pesa na vaga de quem mora fora, e a folha Carreira diz isso.
- **O testamento assinado na cena** vale de verdade, e o filho que leva tudo acha o papel na gaveta (`herdeiro.ts`).
- **Dezessete continuações** (`76-depois.json`) de outro país, da cidade nova, da faculdade e da velhice.
- **Quatro marcas que nada faziam** (joelho, catarata, praia, aposentadoria ativa) mexem um pouco no corpo e no ânimo de cada ano (`marcas.json`).
- **Achado jogando duas vidas no navegador** (I-533 a I-536): a demissão escondida de quem você ainda não conhecia; o chefe de quem trabalha por conta; o nome sujo "por causa" de um livro de R$ 200; as bodas de prata no ano errado; e abrir uma empresa e vendê-la no mesmo ano, que dava lucro.
- **Achado na prova das 10.000 vidas** (I-542 e I-543): o degrau perdido na mudança ficava com o salário do de cima, e a renda do craque se multiplicava; e a chefe recém-chegada ouvia a fofoca no ano em que a antiga saía.

---

## Cada frase no seu lugar · 30/12/2026

As 95 causas que "incomodam" da leitura de vinte vidas, juntadas pela raiz (I-522 a I-529). Sem cena nem mecânica nova.

- **A memória das frases** (`inedito.ts`): a comparação ignora nomes e números, e a frase já lida perde para a que ainda não veio.
- **O motor diz o que fez**: votos, perdão, mudança de cidade, parcela, licitação, carro, INSS e cargo de quem volta falam do que aconteceu (`decisao.ts`, `poder.ts`, `mudanca.ts`, `ambicoes.ts`). A resposta não repete a mágoa que a abertura acabou de contar.
- **Cada ramo com o seu serviço** (`ambicoes.ts`, `a_encomenda_grande`, `o_recall`, `primeiro_container`): trechos por `empresa.setor`.
- **Parente que abre negócio** deixa de estar `desempregado`, com renda nova.
- **O concurso** (`aprovado_concurso_estudo`) é marco: quem estudou anos vê o resultado.
- **O aviso da justiça** não chega depois da intimação (`dike.ts`).
- **O parentesco volta** a ser dito depois de oito anos sem a pessoa aparecer (`storylets.ts › comQuemE`).
- **Na cena montada, quem pede tem nome** (`demiurgo.json`): o mundo no meio da frase tirava o sujeito do pedido.
- **O texto do evento** (`Palco.tsx`, `estilo.css › .apertado`): com a história já fora da tela, a entrelinha e as margens cedem antes de o texto rolar. A letra não muda.
- **Tempo por vida** (`storylets.ts › comQuemCabe`, `campos.ts › comEstadoParado`): o filtro barato vem antes, e o patrimônio se soma uma vez enquanto nada muda. O livro das vidas comparadas sai igual byte a byte.
- **A cena marcada chega no ano dela** (`diretor.ts`): a que vence hoje passa na frente da atrasada, e o validador recusa a marcada para depois do próprio prazo.
- **A fala de época** (`mundo.json › antes`): treze trocas acabavam antes de o invento existir; o validador confere a tabela, e os epitáfios entraram nela.
- **O teste da tentação** joga vidas até completar a prova, em vez de 120 de uma vez, que passavam do minuto na máquina do CI.

---

## A cena olha a vida de agora · 30/12/2026

Vinte vidas lidas por outra sessão (`docs/leitura-20-vidas.md`, no branch `claude/leitura-20-vidas`), conferidas no código e consertadas pela raiz (I-515, I-518 e I-519).

- **O velório depois da resposta** (`storylets.ts › velorioDoAno`): quem herda o Regime ou a coroa responde no primeiro ano, e o velório vem em seguida, no mesmo ano. A exceção que a auditoria tinha para isso saiu.
- **Inelegível por oito anos** (`poder.ts`): vale na folha e na cena. A recusa na cena da urna também vale na folha.
- **O caçula de antes do parto** responde pela cena do novo bebê.
- **O prazo vencido não aceita resposta** (`prazos.ts`): com o silêncio na fila, a pergunta seguia aberta, e uma mãe teve um bebê aos 51.
- **Quem confessou não é descoberto depois** (`efeitos.ts`): o botão do rádio devolvido não aparece mais na terra anos mais tarde.
- **`culpa_do_oficio`** separa o erro no trabalho do remorso por quem morreu.
- **`eu.em_predio`**: o elevador e o vizinho de cima são de quem mora em prédio.
- **Quem mora longe**: pedido de desculpas, horta com o irmão, cheia, almoço de domingo e seca olham onde a pessoa está.
- **O sonho perdido** diz por que se perdeu: a fama que já veio, a viuvez, o cargo que já se tem.
- **O emprego que pagou é a causa da subida** (`lugar.ts › empregosDaVida`), e não a última coisa do ano.
- **Quem mora na mesma casa** (`ambicoes.ts`): o pai não "aparece sem avisar" na cozinha onde você também mora, e a doença do par ou do filho pequeno não se acompanha por telefone.
- **A visita ao hospital custa a viagem**, e a pelada de sábado não aproxima quem mora em outra cidade.
- **Quem tem dinheiro não espera quatro meses** na fila do posto nem no exame do par.
- **"Perdeu o emprego na loja"** agora fala de quem está sem trabalho, qualquer que tenha sido o ofício.
- **O balcão do INSS** deixou de ter uma resposta sempre melhor.
- **Gráficos e mapa** no menu (`Graficos.tsx`, `Mapa.tsx`), só leitura. "No mesmo ano" quando a cena não mexeu no número.
- **A auditoria e o túnel** acompanham duas regras: a pergunta que quem joga reabre não é cena empilhada, e a lembrança do avô que já foi vivida não volta igual.

---

## O que se promete é o que se paga · 30/12/2026

Mais quatro famílias jogadas no navegador, uma de classe média, uma pobre, uma rica e uma bilionária, oito gerações lidas inteiras (I-512 a I-514).

- **Quem herda tem a mãe de verdade** (`herdeiro.ts`, I-513): quem chegou à vida do pai cinco anos antes do fim virava "sua mãe". Acontecia com 39 de 206 herdeiros. Agora é quem teve a criança, ou quem a criou desde pequena.
- **A faculdade a distância leva os quatro anos que promete**, com a última prova. O diploma chegava no ano seguinte.
- **A receita do bolo não se repete na geração seguinte**: agora há duas letras no papel, e quem pergunta escolhe qual seguir.
- **A doença do irmão tem fim**, e ninguém recebe bons exames e morre no mesmo ano.
- **O amor da velhice é uma pessoa** (`77-velhice.json`, `pessoas.ts`): tem nome, vive com você e acaba quando ela vai embora. Antes, a casa continuava "em silêncio" e outro namoro chegava por cima.
- **A fortuna dos pais não é a sua** (`lugar.ts`, I-514): quem saía da casa rica sem levar nada ouvia que "o dinheiro foi embora", e quem ficava rico por conta própria "voltava" para onde nunca esteve.
- **O sonho realizado não volta à mesa** (`storylets.ts`): a volta ao mundo era oferecida, feita e contada duas vezes, com as mesmas palavras.
- **Sem casal, não há briga de casal**: na casa de quem cresceu só com a mãe, a briga de madrugada é ao telefone. E os irmãos só votam a venda da holding quando ela já é deles.
- **A compra mostra o preço** (`formato.ts`): o jantar pago com o que estava aplicado dizia "resgatou R$ 600"; agora diz −R$ 600.
- **O INSS paga o que está no botão**: dizia R$ 8,2 mil por mês e pagava R$ 1,7 mil.
- **A última parcela é a última** (`promissorias.ts`): o empréstimo da família deixava R$ 50 devidos para sempre, e a mãe negava ajuda por causa deles.
- **A dívida que assusta é a que você não cobre** (`campos.ts › divida_descoberta`): quem tem um milhão aplicado não ouve mais que a conta virou bola de neve, nem esconde a fatura.
- **Quem já foi engenheiro sênior não volta como trainee** (`ja_na_area`), e o negócio que fecha leva mesmo a rescisão.
- **O irmão que mora longe vem antes de sentar à mesa** (`storylets.ts`), e o primeiro domingo na cidade nova é o do ano em que se chega.
- **Vinte anos sem ligar para a mãe viram remorso**; antes, doíam menos que a morte de um chefe.
- **Mais frases** para a doença na família, a visita ao hospital e o laboratório que perde a verba. O validador recusa o trecho com nome de variável, que punha "Rita" no lugar de uma frase.

---

## Quem fechou, fechou · 30/12/2026

Cinco vidas inteiras jogadas no navegador e lidas do começo ao fim, e a causa de cada coisa errada que apareceu nelas.

- **O que não existe mais não dá notícia** (`condicoes.ts`, I-452): a engenheira da empresa que fechou não pede demissão quatro anos depois.
- **Quem foi embora foi embora** (`familia.ts`, `storylets.ts`, I-453, I-454): o pai que sumiu não reclama do seu jeito de falar, a irmã de outro país não pede ajuda na mudança de sábado, e quem rompeu com você só volta em cena que conta com o rompimento.
- **A faculdade paga pela família sai do bolso da família** (`faculdade.ts`, I-455). Quando o dinheiro deles acaba, o boleto muda de nome. A greve da federal não para a particular.
- **Quem herda manda no que herdou** (`acordo.ts`, I-463). Com 48% da holding, o grupo ficava trinta anos sem dono e sem aviso. A família assina um acordo de acionistas, e as ações voltam quando quem assinou morre. A dinastia de teste passou de lucro quase zero, aos 80 anos de quem herdou, para 0,8% do PIB por ano.
- **A obra é julgada pelo que rende, e oito unidades não são o fim** (`capital.ts`, `governanca.ts`, I-466, I-467). Em oito sorteios da mesma herança, o lucro médio do grupo subiu 22%.
- **O mundo tem a vez dele** (`diretor.ts`, I-469). As filas da urna, do sonho, do cargo e do negócio passavam todas na frente das cenas da rua. Em 360 vidas, apareceram 975 cenas diferentes; na versão anterior, 902.
- **O que o grupo já tinha feito não é conquista de quem chegou depois** (`lugar.ts`, `poder.ts`, I-464); **o cuidado da velhice tem teto** (`regras.ts`, I-465); **a concorrente não tem o nome da sua empresa** (`empresa.ts`, I-468).
- **O banco não empresta três bilhões** (`storylets.ts`, I-471): a compra que não cabe diz quanto falta e onde está o resto do dinheiro. Antes, ela ia para o cheque especial e sujava o nome de quem tinha as empresas.
- **O grupo só vira linha quando há o que contar** (`formato.ts`, I-473): uma empresa que entrou ou saiu, uma filial, ou quatro anos de rotina.
- **A história marcada tem prazo** (`diretor.ts`, I-472): as que atrasavam mais de cinco anos eram 7,9% e agora são 0,7%.
- **O dono fecha o negócio, não perde o emprego** (I-456), e quem vive do que tem não se aposenta (I-459).
- **O país não esquece porque alguém herdou** (`pais.ts`, I-457): as eleições seguidas e o cansaço do governo atravessam a herança.
- **Anos sem se falar são anos sem se falar** (I-458): receber a última parcela e contar a viagem contam como conversa.
- **Dinheiro de sobra muda a frase** (I-459): o milionário não vende a passagem para pagar o conserto nem espera quatro meses por um exame.
- **A mesma piada não sai duas vezes no mesmo ano** com nomes diferentes (`inedito.ts`, I-460).
- **A etapa do sonho cumprida fica cumprida** (`projetos.ts`, I-475): o patrimônio que caiu depois não apaga o que você já alcançou, e a folha Planos diz "você já chegou aqui".
- **Quem está no cargo não é convidado a parar** (I-476), **a verba que falta é a do cargo que você tem** (I-477), e a votação polêmica tem onze assuntos (I-478).
- **Quem herda diz em que trabalha** (`herdeiro.ts`, I-479), e o casal de anos se separa como quem mora junto (I-480).
- **O nome da empresa com o artigo dela** (I-481): trinta frases do conteúdo e cinco do motor.
- **A régua dos pesos enxerga a cadeia inteira** (`scripts/pesos.ts`, I-482): onze cenas não apareciam em dez mil vidas, porque dependiam de outra que quase não vinha, falavam de quem já morreu ou só cabiam em sete anos de um século.
- **A vida do filho adulto** (`familia.ts › vidaDoFilho`, `herdeiro.ts`, I-484): casa e tem o primeiro filho durante a vida de quem o criou, e quem herda chega com essa família. Antes, o par e a criança saíam de um sorteio na abertura da vida nova. Também: a linha do grupo diz "comprou a Metalúrgica", com artigo, e a trilionária não entra mais na fila da catarata.
- **A cena marcada no último ano dela** (`diretor.ts`, I-485): passa na frente da falta de trabalho e das outras cenas do mandato. O curso técnico se oferece depois do ENEM, e a aula da noite acontece no ano em que se estuda.
- **O trabalho das cenas é o seu** (I-486): 17 cenas pedem o ofício certo, as de empregado pedem quem tem chefe (`tem_chefe`), e o desfecho que muda o setor muda a profissão (`emprego: "o_que_aparecer"`, ou `eu.ocupacao` com o ofício que a cena mostrou). O validador recusa o contrário.
- **Cada um quer a sua coisa** (`ambicoes.ts`, `inedito.ts`, I-487): o plano que outra pessoa da roda tem puxa menos, a frase lida é reconhecida também com "ele" e "dela", e a saúde ganhou dez finais.
- **A mesma frase, só uma vez** (I-488): 24 → 10 frases repetidas por vida (80 vidas). Variantes nas cenas que mais voltavam; `o_amor_quer_voltar` só com quem se mudou junto; o mutirão da laje não chega a quem já tem R$ 250 mil.
- **O cargo leva o seu tempo** (`regras.ts › tempoNoCargo`, I-489): a chance de promoção cresce com os anos no cargo; 44 cenas de ofício ganharam o cargo máximo (`nivel`); a demissão da escola e do hospital tem texto próprio.
- **Cada marco do grupo destrava uma história** (I-498): o hospital que fecha antes do turno da noite e a carta de quem ficou pequeno no mesmo ramo.
- **O que mais três gerações lidas mostraram** (I-499): quem tem o dinheiro compra o lugar do sonho na hora, o ano sabático acaba com uma pergunta, o olheiro liga de verdade, as cenas de aperto não chegam mais a quem herdou milhões, a concorrente tem nome de empresa dela, e as frases que se repetiam entre as gerações ganharam outras.
- **O que a sétima leitura mostrou, e a vez das cenas raras** (I-500): ficar com o amor até o fim cumpre o sonho de um amor para a vida toda, mesmo sem as bodas de prata; o ano sabático acaba no ano certo; a mãe da mesma cidade não vira alguém de quem ninguém lembra; e a avó que criou você tem o velório dela. As cenas que cabem em poucas vidas, e as de outras épocas, agora têm vez (`diretor.ts`).
- **Sair da casa dos pais tem hora** (`familia.ts`, I-501): a cena vinha em 1 vida de 400, e quase todo adulto nunca tinha saído. Agora vem em quase nove de cada dez. A conversa que rendeu na paquera volta no ano seguinte, a faixa de riqueza aponta o que a trouxe, e a cidade ganhou o artigo dela ("no Rio de Janeiro").
- **A sua profissão conta a história dela** (`diretor.ts`, I-502): em 600 vidas, o paciente famoso cabia na vida de 231 médicos e não vinha em nenhuma. Agora vem em 42, e o jogador recebe a proposta da Europa em 17 de 60. Quem bate na porta com um motivo e o costume que começa na rua também aparecem mais.
- **A empresa conta a história dela** (`diretor.ts`, I-503): a fusão, a sucessora e a capa de revista ficavam vinte anos na lista sem vir. **A dupla do valor cobra do lucro** (`valor.ts`): num grupo gigante, ela levava tudo o que chegava à holding. **A pesquisa sai do caixa de quem paga** (`ciencia.ts`). **Quem você magoou vem conversar**: acontecia em 1 vida de 400, e agora em 89.
- **A vida lida por máquina** (I-504): uma varredura procura, em vidas inteiras, número que contradiz a frase, lugar vazio e artigo solto. Saíram "a economia cresceu -1%", "o produto de A Batista", o hospital "em" lugar nenhum e o empréstimo de R$ 0; a despedida de quem mora longe ganhou frases e não se repete.
- **A pessoa não repete o motivo** (`decisao.ts`, I-505): a lembrança já contada dá lugar à seguinte. A explicação da folha Dinheiro aparece uma vez por vida, e o concorrente que sai diz o que fez da empresa.
- **O crime pequeno chega a gente comum** (`diretor.ts`, `dike.ts`, I-506). Antes, dois terços dos crimes eram propina de político. Quem tem rastro percebe um carro branco na esquina antes da intimação.
- **O que tem data não espera a vez** (I-507): a nave que você pagou parte no ano dela, e o fundo da família muito rica abre aos 21. Nova cena: a doação em vida, no cartório.
- **O sonho anda** (I-508): a primeira chance vem no ano seguinte ao da promessa, e os outros passos, de três em três anos. Em 400 vidas, os sonhos realizados vão de 82 para 137. E as maiores empresas do país têm nome e tamanho de empresa grande.
- **As cenas que quase ninguém via** (`scripts/pesos.ts`, `diretor.ts`, I-509): vinte e nove histórias apareciam em cinco vidas de dez mil, ou em nenhuma. Agora a régua mede também as que uma pessoa traz e as que dependem de outra, e o apartamento que os pais dão vem depois do aluguel que eles pagam.
- **Quem tem muito não conta moeda** (`familia.ts`, `ambicoes.ts`, I-510): quem ficou rico decide se larga o emprego, quem nasceu muito rico sai de casa de outro jeito, e a volta ao mundo adiada ou começada pelo Brasil tem continuação. Seis cenas novas, e nove que não cabiam na vida de quem as recebia.
- **Quem fica sem trabalho ouve a vida perguntar** (`diretor.ts`, I-511): uma cena a cada dois anos, e quem tem diploma pode voltar à própria área. Vidas com dez anos parados caem de 7 em 197 para 1 em 395. O mês que não fecha e o segredo da demissão também têm hora.
- **Detalhes que quebravam a história** (I-511): o sobrenome repetido, a doença do amigo que você ainda não conhecia, a "volta" sem queda, as empresas de 1848 com nome de hoje e as contas do ano em toda linha.
- **Pôr a mesa na calçada** (ação nova, I-511): quem joga pode começar um costume de rua, que os filhos e os netos encontram aos 10, 30, 60 e 100 anos.
- **Voltar noutra vida** (`diretor.ts`, `retorno.ts`, I-511): a cena em que alguém ajuda você e some, que abre a porta do retorno, vem em 40% das vidas; antes, a porta abria em 3 de cada 40.
- **Cada profissão é jogada de verdade no túnel** (`robos.ts › comVocacao`, I-511): 26 vidas de quem corre atrás de cada uma, em vez de esperar um delegado em mil.
- **A aposentadoria sai da vida inteira de trabalho** (`campos.ts › mediaDosSalarios`, I-497), e não do último salário. O golpe do gerente leva no máximo quatro anos de renda, e a amiga que ficou rica fica rica de verdade.
- **Quem confessa devolve o que levou** (`escala.ts`, `dike.ts`, I-496): era R$ 15 mil para uma propina de R$ 1,5 milhão. Quem tem cargo confessa na tribuna.
- **O marco do grupo conta a história dele** (`lugar.ts`, I-496): mil funcionários, dez mil, o crachá em outra língua e o real de cada mil agendam a cena, com o marco de causa.
- **As concorrentes cabem no país depois que você vende tudo** (`concorrentes.ts`, I-496), e quem tem fortuna decide se trabalha antes do primeiro emprego.
- **A urna tem data** (`diretor.ts`, I-495): de 1,7 para 3,1 votos para presidente por vida. E o amigo que pagou o mercado no Pix passa a saber da dívida que você escondeu, e pode contar.
- **Mais duas gerações lidas** (I-494): a concorrente herdada não chega como gente nova; a memória que falha pesa no volante; o namoro que acaba diz que acabou; o amor da velhice continua depois do almoço de família.
- **A crise demite no ano dela** (`diretor.ts`, `trabalho.ts`, I-492): 94 de 106 demissões chegam no mesmo ano; eram 16 de 140, e um terço sumia.
- **O país que cansa avisa** (`doxa.ts`, I-493): a crença muda de lado e vira linha, com o que pesou e a causa. Aparecia em 2% das vidas; agora, em 83%.
- **Três gerações lidas inteiras** (I-491): o amigo que levou dinheiro responde por ele; quem concorreu e perdeu não ficou "sem candidatura"; a aposentadoria de servidor vem com o tempo de serviço; o concurso aponta o último ano de estudo; o filho formado não pede a faculdade; e a mesma cena montada não volta no ano seguinte com a mesma pessoa.
- **O que tem data chega na data** (I-490): `primeiro_balanco_na_bolsa` e `cade_investiga` são marcados pela estreia e pelo truste (`empresa.ts › marcarDaPrincipal`); `a_casa_que_te_recebeu`, por quem acolheu. Quem herda conta como tempo cheio no cargo, e `idadeDeSubir` fecha a escada dos 58 aos 65. `textoDoDesfecho` reconhece a frase já lida sem olhar o nome; `semOParentesco` (`relacoes.ts`); a causa da volta em `lugar.ts`; `mundoEsperando` espera menos dos 18 aos 24; `npm run pesos` acertou os pesos de novo (a cena que coube e nunca veio pode passar do teto comum).
- **O sonho de governar espera quem está no cargo** (I-461), e "vocês duas" é "vocês duas" (I-462).
- **Quem contou chegou primeiro** (`segredos.ts`, I-516): o amigo que sabia da sua demissão nunca conseguia contar ao seu par, porque o par sempre descobria sozinho no mesmo ano. A prova das 10.000 vidas agora separa a cena rara, que é aviso, da impossível, que reprova (`scripts/alcance.ts`).

---

## A vida lida até o fim · 29/12/2026

O dono achou incoerências jogando. Esta atualização conserta cada uma e as que apareceram na leitura de nove vidas inteiras, jogadas no navegador.

- **Morar fora é morar fora** (`la-fora.ts`, `PaisDeLa.tsx`, I-319, I-337 a I-340, I-401, I-402): o país, o governo e a economia de onde se vive, as cidades de lá, a notícia do Brasil que chega de longe e o visto que o cidadão não renova. O herdeiro abre a vida na cidade onde morava.
- **Uma regra só para pagar** (`bolso.ts`, I-320): o que se paga olha a conta e os investimentos, e a recusa diz quanto custa e onde está o dinheiro.
- **O luto tem cena** (`luto.ts`, I-324): no ano em que acontece, para quem ficou, com quem cria a criança depois.
- **Contas que se explicam** (I-325, I-355, I-369, I-379): as contas do ano saem da cena e viram uma linha própria, só quando mudam. A dívida paga é uma ficha só (I-393).
- **O diploma e o emprego** (I-321, I-331, I-336, I-341, I-361, I-398): a decisão vem no ano da formatura, o emprego oferecido numa cena é um emprego, e Direito é um curso.
- **A frase inédita** (`inedito.ts`, I-329, I-350, I-388): a vida sorteia de novo até achar uma que ainda não leu. De 216 para 140 frases repetidas por vida.
- **A situação dura e as pessoas têm a vez** (`diretor.ts`, I-360, I-386, I-399, I-407, I-408): quem está sem trabalho, doente ou devendo vê a cena disso; quem está na sua vida e resolveu agir não some entre as cenas do mundo; o dia do sonho não espera; a urna aparece no ano de eleição.
- **A segunda falta dói mais** (I-406): ferir quem ainda está ferido pesa quase o dobro. Vidas com um rompimento: de 1,3% para 3,8%.
- **As pessoas envelhecem como no Brasil de verdade** (I-412), e o governo que fica muito tempo cansa (I-411).
- **Cadeias que não morrem no primeiro elo** (I-409): o peso de cerca de 340 cenas raras, medido em 680 vidas.
- **Um robô para cada lei** (`scripts/tensao.ts`, I-317), dentro do túnel, e dois segredos novos (I-318).
- **A fila das histórias marcadas olha o prazo** (I-415): a que está no último ano passa na frente. Acontecem 77% das marcadas; sem a regra, 63%.
- **O conselho em qualquer época, sem máquina que conversa antes de 2022** (I-416), e só com novidade na linha do tempo (I-418).
- **Quem reina vive como quem reina** (I-417); idade certa em cada cena (I-420).
- **Cerca de 40 palavras fora de época** ganharam o jeito de dizer do ano.
- **O sorteio do dia a dia de volta** (I-422): as cenas com vez própria e os pesos levantados tinham deixado as vidas parecidas; a vez voltou ao tamanho certo.
- **Respostas que não se repetem palavra por palavra** (I-424): casamento e batizado recusados, fofoca, Natal, luto e sonho que não veio.
- **O diploma da saúde é da área** (I-425), e a vaga diz a profissão. A experiência que falhou no laboratório do conselho fica no relatório (I-426).
- **A mesma cena demora mais a voltar** (I-427): a que você viveu numa das últimas vidas perde a prioridade. Na 5ª vida, menos repetição que na versão anterior.
- **O curso técnico** (`85-tecnico.json`, `carreira.ts`, I-309): três cursos de dois anos, com prova final em data certa. Vale no lugar da nota exigida, pesa na vaga e define o cargo de entrada.
- **O plano espera quem está a caminho** (`projetos.ts`, `aCaminho` e `vencidoSe`, I-438): o prazo não vence no meio da faculdade, do namoro ou da empresa que cresce, e o fim diz o que a vida virou. A conta do plano não chega depois que ele acabou.
- **O que tem ano certo acontece no ano certo** (`diretor.ts`, I-439): a prova da faculdade vem em todas as vidas (era 64%), o primeiro voto em 92% (era 28%), a festa dos oitenta em 85% (era 67%), e o filho se forma até os 27.
- **Quem foi embora não almoça no domingo** (`efeitos.ts`, I-440): o laço só muda com quem está na sua vida. O trono e o mandato podem balançar mais de uma vez, cada comemoração tem o seu desfecho, e a sua ex que abre a concorrente é apresentada como sua ex.
- **Quem se elege governa** (`diretor.ts`, `99-poder.json`, I-441): o cargo tem cena própria a cada quatro anos, com dez novas: a senha 214 da fila da creche, a verba para uma obra só, o aniversário do buraco, o envelope que o antecessor deixou.
- **Cada cena tem a sua vez** (`scripts/pesos.ts`, `npm run pesos`, I-449): o peso passou a ser medido, em vez de chutado. As cenas que apareciam em menos de 0,5% das vidas caíram de 541 para 394, de 867.
- **A causa certa** (`campos.ts`, `entradaDe`, I-451): o prazo de cada história marcada, o "faz três anos que" e a continuação do que você escolheu liam o livro pela posição, e um em cada três caía na entrada vizinha.
- **A vez de quem tem empresa** (`diretor.ts`, I-450): 75 cenas do negócio e 36 das posses deixam de disputar o ano com o mundo inteiro.
- **A vida lembra o que você faz** (`diretor.ts`, I-444): a cena que cita duas escolhas suas vem quase três vezes por vida.
- **A concorrente que muda de dono é a mesma** (`concorrentes.ts`, I-448), quem sobe na redação deixa a prefeitura (I-446) e "de novo" só da segunda vez (I-445).
- **O sonho de governar tem caminho** (`poder.ts`, `99-poder.json`, I-442): o convite para a chapa, a prefeitura, a caravana, o palácio do estado e a Presidência chegam na linha do tempo, no ano da eleição, com a mesma conta da folha Carreira. A cena que "elegia" sem dar o cargo foi corrigida.
- **Oito começos por plano de cada pessoa** (`frentes.json`, I-439), eram três, e mais jeitos de contar a crise e o ano bom.
- **A crise que afrouxa não é "a crise lá fora chegou aqui"** (`pais.ts`, I-438), e a cobrança da licitação é da obra que se ganhou (duas cenas novas).
- **Os robôs usam a bolsa** (`robos.ts`, I-438): emitem ações, tentam a oferta hostil com o caixa da empresa e recompram a maioria.
- **O bolão da firma** (`76-bolao.json`, I-434): quem entrou, quem entrou quando tinha trocado e quem explicou a probabilidade vivem segundas-feiras diferentes.
- **A urna com mais jeitos de aparecer e os números do país na história** (I-433). A herança passa a ser medida dentro de cada jeito de jogar (I-432).
- **A cena vivida com uma pessoa não volta com outra** (`storylets.ts`, I-435): o fundo da família chegava pela mãe e, três anos depois, pelo pai. O marco de cada um leva `cadaUm`.
- **A frase cabe em quem a lê** (I-437): quem não tem emprego não lê mais "voltou para o trabalho", quem tem uma filha só lê o nome dela em vez de "as crianças", e o casaco guardado de quem morreu tem três fins para cada escolha.
- **A segunda vida lida até o fim** (I-437): o plano "abrir o próprio negócio" não se oferece mais a quem já tem empresa, e quem abre uma sem largar o emprego também o cumpre. "Depende de ele" virou "depende dele". A mãe do almoço de domingo não "está há 5 anos sem falar com você": vocês é que não conversam de verdade. A festa dos 80 é aos 80. Mais jeitos de contar uma despedida.
- **A pesquisa cabe na época** (`ciencia.ts`, I-436): em 2010, o laboratório não entrega mais um chip para IA. E 32 cenas quase nunca vistas ganharam peso.
- **A sua parte no grupo é uma conta só:** o conselho e a folha Dinheiro mostravam valores diferentes, porque um deles esquecia a rede de países, o espaço e as patentes.
- **Dois segredos de casa** (I-428): a demissão escondida e o rádio da avó, que volta dez anos depois.
- **O crime comum deixa rastro** (I-429) e a crença do país aparece na rua (I-430), com cinco cenas novas.

## O que funciona jogando · 28/12/2026

- **O panteão jogado:** `npm run panteao` conta em quantas vidas cada lei do jogo aparece na linha do tempo, e `npm run jogada` joga vidas na build, no navegador, e confere a tela com o livro. A decisão com prazo não aparecia em nenhuma de 393 vidas: cinco decisões comuns ganharam o pedido de tempo e o silêncio que responde (`79-prazos.json`), e ela foi a 17%. As cenas da crença no governo foram de 6% a 17%.
- **O conselho e o capital (`capital.ts`):** o caixa do ano sai do livro (a operação e o que foi para crescer), a empresa nova nasce do tamanho dos clientes que dá para disputar, a estrutura parada é vendida, o caixa que sobra sobe para a holding e desce para quem tem fila de pedidos. Num grupo de R$ 2 trilhões, o crescimento foi de 6,3% para 10,7% ao ano, e o dinheiro parado caiu de metade para pouco mais de um quarto do valor.
- **O edital reconhece a construtora lá de fora** (`estado.ts › podeDisputar`), com 8% a mais pelo consórcio; a de casa vai na frente.
- **A fila da pesquisa** termina o que está mais perto de funcionar, com as áreas se revezando, e as duas telas mostram a mesma conta (`previsaoDaCiencia`). O laboratório custa o que os passos dele gastam em dez anos; o preço em parte do PIB pedia R$ 36 trilhões por quatro passos de R$ 2,4 bilhões.
- **O segundo filho** (I-316): a regra do amor parava no primeiro filho. Com 100 vidas por robô, a média foi de 0,90 a 1,25 para 1,47 a 1,93 nos três robôs que decidem (o Brasil tem 1,6); quem fica sem filho não mudou (13% a 30%).
- **O conselho em qualquer época** (I-315): a lei do tempo prendia toda ordem `horizonte` a 2022; o controle, a prioridade, as cadeiras, a compra de ações, a fusão e o plano de filhos valem em qualquer ano (`tempo.ts › SEM_IDADE`).
- **Nenhum botão mudo** (I-314): nas folhas, `disabled` virou `aria-disabled` com o motivo, e as preferências do conselho valem com a pergunta do ano aberta (`soPreferencia`); `test/botoes.test.ts` segura.
- **As obras de uma geração** (`geracao.ts`, I-313): cinco obras de 3% a 6% do PIB, com a parcela do ano, a obra que para sem dinheiro e volta sozinha, e o país que muda a cada ano pago.
- **A gestora do patrimônio** (`gestora.ts`, I-310): uma empresa de finanças do grupo cuida dos bens e dos investimentos, com duas ordens e duas histórias novas.
- **A holding do tamanho do grupo** (I-311): entrada de R$ 10 mil (era R$ 200 mil) e estrutura de 1% do que ela junta, entre R$ 6 mil e R$ 150 mil por ano; criar já põe as empresas dentro.
- **Todo toque responde** (I-312): a ordem que não cabe mostra o motivo por cima da folha.
- **APK** com assinatura v1 e v2, e o CI reprova o arquivo sem assinatura ou com outra chave.
- **Juntar o caixa do grupo** (`capital.ts › juntarCaixa`): o caixa livre de cada empresa abaixo da que paga sobe de uma vez, com a reserva de cada uma guardada.
- **Sessenta empresas no grupo;** a filial de outro ramo leva o ramo no nome, e "no mercado de União Europeia" virou "da União Europeia".
- **A faculdade:** `eu.falta_do_curso` diz quanto falta de cada curso, o diploma aparece na Carreira, as cenas do meio do curso não são mais marco dourado, e o mesmo porquê não se repete em 12 anos.
- **O luto da avó aos 10 anos virava dívida no banco.** Até os 18, quem paga o que falta é a mãe, o pai ou a avó.
- **"Postos de saúde" não aparecem mais em 1935,** nem na conta das gerências de outros países (há teste com todas as frases, de 1880 a 2025).

## Nova Serrana · 28/12/2026

- **Nova Serrana, MG, entrou no mapa**, para nascer e para se mudar, de 1954 em diante (até ali ela tinha outro nome). A indústria abre três vezes mais vaga lá (`vagas.ts`), e quatro histórias são só dela (`79-calcado.json`).
- **Quem compra a sua operação num país tem o dinheiro:** um teste confere os 194 (a venda fica perto de 1% do PIB de cada um).

## A época da vela · 28/12/2026

- **Nascer em 1822**, com a época da vela até 1871 (`mundo.json › erasDeAntes`) e 20 histórias (`73-vela.json`), quatro delas com volta marcada anos depois.
- **A profissão tem o ano em que a mulher pôde entrar (`carreiras › mulherDesde`).** Uma recruta do Exército aparecia em 1841.
- **O país de antes de 1872** usa a renda de Maddison (1820 e 1850) e uma população estimada (`docs/paises.md`). A pobreza do país não passa mais de 100%: o teto agora é 92.
- **Cerca de 50 palavras e nomes de empresa datados**, inclusive seis cidades fundadas depois de 1840 e o ônibus que virava bonde antes do bonde.
- **A pobreza que pesa (Pênia):** 16 histórias (`78-pobreza.json`) e as marcas `soube_a_fome` e `sorriso_fechado`; quem esconde o sorriso tem 15% a menos de chance numa vaga, até a prótese.
- **O ano de aperto marca a própria cena** (`vida.ts › cenaDoAperto`): entre o namoro e a faculdade, ela nunca tinha a vez. Quem tem a casa da família por trás não conta mais como pobre só por não ter salário aos 19.
- **Trocar de época ficou de 10 a 50 vezes mais rápido** (`tempo.ts`): cada peça já traduzida fica guardada, e só muda a que tem data naquele ano. As 87 épocas saem idênticas às de antes.
- **Vinte e tantas histórias raras voltaram a ter vez.** A greve da federal aparecia em uma de cada 10.000 vidas, e o analista que critica o grupo, em nenhuma: nunca sobrava um ano para elas.
- "Deu calote em ela" virou "não pagou o que devia a ela".

## O berço e o Império · 28/12/2026

- **Nascer em 1872**, com a época do Império (`mundo.json › erasDeAntes` e `governos`, com `ate`), 16 histórias (`74-imperio.json`) e a passagem para a República em 1889, sem eleição geral antes de 1890.
- **O nascimento tem época e classe (`cloto.ts`):** irmãos, filhos e a morte no berço seguem os filhos por mulher e a mortalidade até os cinco anos (Banco Mundial desde 1960; antes, leitura do jogo). De 2026 em diante, tudo é zero e nada muda. Nove histórias (`79-berco.json`) e a marca `perdeu_crianca`.
- **O voto das mulheres (`poder.ts › oVotoDela`):** `eu.sem_voto` até 1932, lido pela candidatura e pelas histórias de eleição, com três cenas (`74-voto.json`).
- **A queda do cargo não derruba mais a monarquia nem o Regime.** A queda de quem reina é outra história, `queda_do_trono`. O túnel mostrou um príncipe sem resposta da coroa, e a causa era essa.
- **Mais de cem palavras ganharam data ou jeito antigo de dizer**, inclusive nas linhas do próprio motor. Os planos das pessoas também seguem o ano.

## Ajustes da faculdade · 28/12/2026

- **O voto aparece mais:** o primeiro voto tem a vez no ano dele, e a eleição geral pesa mais no sorteio. Em 200 vidas, de 0,3 para 1 voto por vida.
- **A primeira vez no cheque especial vira linha**, com quanto o banco cobriu. A dívida aparecia sem ninguém contar.
- A etiqueta do ano diz "no ano", para não parecer efeito da escolha ao lado. A escola assiste ao lançamento do satélite um ano depois, e o texto diz isso. O "primeiro ano" só vem aos 6 ou 7.

## A faculdade por dentro · 28/12/2026

- **As cenas do curso têm a vez (`diretor.ts › daFaculdade`)**, antes das lembranças marcadas que podem esperar, e também em ano de eleição. Em 240 vidas, de 0,75 para 2,9 cenas por curso.
- **`a_prova_de_novo`:** quem não passa no ENEM ou no vestibular tenta de novo, até os 23.
- **A renda da casa (`renda_da_casa`)** soma mãe e pai para a faculdade particular. A mensalidade da cena é a do motor (R$ 9 mil por ano).
- **Fora da faculdade:** quem trabalha na rua fica sem trabalho, e não é "demitido pela empresa"; a notícia do ano da posse fala em posse; o jeito escolhido na criação (esperta, bonita) não se perde mais no sorteio; a irmã que nasce não vira "ele".

## A época do lampião · 28/12/2026

- **Nascer em 1900**, com a época do lampião até 1929 (`mundo.json › erasDeAntes`) e dez histórias (`77-lampiao.json`).
- **O país de antes de 2026 é o de verdade (`regras.ts › GENTE_DE_ANTES` e `RENDA_DE_ANTES`):** os censos do IBGE e a renda por pessoa do Banco Mundial e de Maddison. Antes, 1900 aparecia mais rico que 1940. A saúde, a escola e a pobreza partem de mais longe (`pais.ts › atrasoDaEpoca`).
- **O próprio motor fala como a época (`tempo.ts › falarComoNaEpoca`)**, e nomes, cidades e ofícios têm data.
- **Quem nasce hoje vive a mesma vida**, byte a byte, em 40 sementes. Em 5.120 vidas nascidas em 1900, 1940, 1970 e 1990, nenhuma conta aberta; as últimas palavras fora do tempo saíram, e a prova das 10.000 vidas não achou nenhuma.
- **A receita do bolo de sábado volta a quem a escreveu**, oito anos depois, e não só a quem herda. Outras 27 histórias que quase não apareciam ganharam mais vez.

## A palavra e o prazo · 28/12/2026

- **A encomenda como contrato (I-241, `negocio.ts › aceitarEncomenda` e `receberEncomenda`):** custa 65% do que paga, e o que falta receber fica em `empresa.fatura`: vale no preço da empresa, pesa na reserva, paga imposto quando entra e, sem ninguém cobrar, chega no terceiro ano. O conteúdo usa `negocio.encomenda` e `negocio.cobrar`.
- **O conselho presta contas (I-275, `sisic.ts › prestarContas`)**, e **quem paga as ações (I-273, `controle.ts › cotar`)**.
- **Cinco histórias de países de verdade (I-248)**, a parada dos robôs (I-247) e a luz da rua de baixo (I-249).
- **A lei do tempo:** quinze palavras a mais com data (vídeo, hashtag, ressonância, ar-condicionado) e o negócio da família no jeito da época. Em 10.800 nascimentos no passado, nenhuma fora do lugar.
- **A meta da bolsa mede pela ordem dos valores (I-254)**, e o relatório mostra as duas contas.

## A época das chaminés · 28/12/2026

- **A lei do tempo (Chronos e Themis, `tempo.ts`):** `mundo.json › inventos` diz o ano de cada coisa, e o ano de uma história sai do próprio texto dela. Antes desse ano ela não acontece. O que tem outro nome no passado fala do jeito da época (`mundo.json › antes`).
- **Nascer em 1940, 1970 ou 1990** (a abertura). As folhas mostram o mundo do ano da vida, e a ordem que ainda não cabe diz por quê.
- **21 histórias novas (`75-chamines.json`)**, com `epoca`: os anos em que cabem.
- **As épocas de antes (`erasDeAntes`):** chaminés até 1989, botões até 2009. O corpo aguentava menos.
- **Duas metas novas no túnel:** 300 vidas nascidas no passado não leem nada que ainda não existia, e as contas delas fecham. A auditoria também joga dinastias que começam em 1940.
- **Quatorze histórias (`76-negocio-e-gente.json`, I-274 e I-276 a I-282):** a cisão, a descoberta aberta ou vendida, a herança recusada, a matrícula e o turno, o boato pela metade, a peça que vem de navio, o último navio e a obra prometida. As duas últimas nascem da ordem que você deu: o primeiro país da rede e a primeira licitação ganha.
- **A estreia na bolsa também precisa de quem pague (I-283):** o limite de quem compra vale para ela.
- **Oito histórias quase nunca apareciam** em 10.000 vidas, e uma não apareceu nenhuma vez. Ganharam mais vez.
- **O país da vida nova repete o da anterior (`retorno.ts › paisVivido`):** crescimento, inflação, fase e quem ganhou cada eleição, lidos do livro, até quem joga governar.
- **Quem nasce hoje vive a mesma vida de antes**, byte a byte, em 40 sementes.

## Quem continua sem você · 28/12/2026

- **O Daimon (I-289, `daimon.ts`):** uma rede pequena, treinada em 1.500 vidas (`npm run daimon`) e de pesos fixos, decide por quem herda. Cada pessoa puxa a decisão para o próprio traço. Em 240 vidas novas, vive mais que quem escolhe ao acaso (75,3 contra 72,3 anos), com mais alegria (80,5 contra 73,9) e mais laços. A vida passa no aparelho em menos de meio segundo.
- **As outras pessoas sob as mesmas regras (Mirmídones, `mirmidones.ts`):** epidemia, época, posto de saúde e aperto de dinheiro mexem com a saúde, o emprego e a morte de cada pessoa da vida.
- **Um robô por lei (`test/tensao.test.ts`):** vinte robôs forçam uma lei cada um.
- **Consertos:** a agenda guardava o papel, e a história do ex passava para o amor seguinte, ou se perdia; agora segue a pessoa. Quem herdava recebia um registro velho de quem ocupava cada papel. A alegria média de quem herda contava anos que ela não viveu.

## A porta ficou aberta · 28/12/2026

- **O retorno (I-296, Mnemósine e Psyche, `retorno.ts`):** quatro cenas em que alguém ajuda e some guardam uma lacuna. No fim da vida, o jogo oferece até três vidas nascidas antes daquele dia, e a cena do outro lado fecha o laço. A vida antiga não muda (há teste). Metade das vidas deixa uma lacuna.
- **O que se repete na família (Eco e Chronos, `eco.ts`):** cada antepassado guarda a escolha que mais mudou a vida dele e o costume; o cartão mostra. Quem herda e repete o costume ouve isso de alguém, uma vez.
- **O conflito com causa (Éris, `eris.ts`):** duas cenas com duas pessoas, sempre com o motivo de causa (o plano pago que não deu, o rompimento). A escolha mexe com as duas.
- **A previsão (Pronoia, `pronoia.ts`):** a faixa de cada plano, pelo ritmo dos últimos cinco anos do livro, e a conta que chega de dois a cinco anos antes do prazo.
- **O boato (Pheme):** depois de duas bocas, o segredo volta aumentado.
- **O povo que nasce devagar (Ethnos, `ethnos.ts`):** um costume de rua com marcos aos 10, 30, 60 e 100 anos. Atravessa as gerações e pesa na crença e no humor de quem mora perto.
- **As camadas do dinheiro (Ploutos, I-288, `camadas.ts`):** M1 a M4 saem do estado. A conta pesa na inflação; a poupança, no crédito das empresas; a procura por título, na taxa dele.
- **Conserto:** duas cenas montadas pelo Demiurgo nunca apareciam, porque só valiam para um segredo raro. Agora valem para qualquer segredo.

## A terra, a crença e o contato · 28/12/2026

- **A obra segura a terra (Gaia):** açudes, poços e drenagem entram nas licitações e no destino do título do Tesouro. Tiram até metade da chance de seca e de cheia, e nunca toda. Os postos de saúde fazem o mesmo, em menor grau, com a epidemia.
- **O país acredita ou cansa (Doxa, `doxa.ts`):** a crença em quem manda anda até 2 pontos por ano, pelo que as pessoas veem: aprovação, preços, violência, pobreza e escola. Quem já tem cargo ganha voto num país que acredita; quem vem de fora, num que cansou. Duas cenas novas.
- **Aprender com o vizinho pede contato (Métis):** cada bloco com acordo barateia em 7% a primeira geração de toda pesquisa, e cada sanção encarece em 10%.
- **Sorte contra escolha (Tyche, `npm run sorte`):** 480 vidas, 40 berços jogados de quatro jeitos. Na alegria, o jeito de jogar pesa 47% e o berço, 25%. Na idade, o jeito pesa 41%. No dinheiro, 13%, e o acaso fica com 72%.

## O panteão começa a trabalhar · 28/12/2026

- **Nunca arriscar custa (Thymos, `vida.ts › rotinaNoHumor`):** depois de três anos sem tentar nada que possa dar errado, a alegria de base cai 2 pontos por ano, até 16. Uma tentativa zera a conta. O túnel tinha achado a resposta certa do jogo: a cautelosa ganhava em idade, em dinheiro e em alegria. Duas cenas novas (`74-panteao.json`).
- **Histórias montadas (Demiurgo, `demiurgo.ts`, `demiurgo.json`):** 40 cenas que juntam o motivo de quem chega, o que o mundo vive e o pedido, cada peça de um motor diferente. Frases inteiras, escritas à mão; nenhuma regra é criada por ele.
- **O filho pega o jeito que viu (Mímesis, `mimesis.ts`):** o costume que quem joga repete em casa vira traço do filho, com as escolhas de causa.
- **O portão das histórias (Nomos, `nomos.ts`):** antes de chegar, cada história é conferida: gente viva, no papel certo, sem repetir. A que quebra uma lei é barrada e anotada.
- **O ritmo e o cansaço (Agon, `agon.ts`; Krisis, `krisis.ts`):** depois de anos parados vêm mais histórias; quem responde sem dar tempo de ler recebe menos, e as que pesam mais. O resultado de uma escolha nunca muda por isso.
- **A permissão na abertura (Aidos):** o jogo só observa o jeito de jogar se quem joga deixar, e a resposta muda no menu.
- **A lei trancada (Themis e Petra):** nove erros plantados de propósito provam que os alarmes tocam. Os arquivos da lei têm um selo, e mudar um pede o motivo escrito (`npm run selar`).
- **A medida da variedade (I-295):** o túnel conta as cenas, as versões e as combinações diferentes de verdade.
- **Consertos:** a época tem campo próprio (`pais.epoca`); com o nome de um campo antigo, ela calava "A última vaga". O último aviso da faculdade chegava numa nota e só aparecia em outra, mais baixa. Quem vai a todas as festas de calouro ganha a fama de boêmio, e com ela o happy hour.

## Prazo, justiça e terra · 28/12/2026

- **A decisão grande tem prazo (I-294, Kairós, `prazos.ts`):** seis propostas aceitam "preciso pensar". A pergunta fica no palco, com o ano em que vence, e você responde quando quiser. Se o ano chega, a vida responde sozinha, e a causa é o tempo que você pediu.
- **O que não se fez entra no cartão (Átropos):** a resposta que nunca veio e quem da família passou dez anos ou mais sem ouvir a sua voz.
- **Todo crime deixa rastro (Dike, `dike.ts`):** o rastro sobe a cada crime e a cada ano, e com ele a chance de a intimação chegar. Ela aponta o crime que mais pesou. Dá para confessar antes; depois de 15 anos sem crime novo, o rastro se apaga.
- **A terra de cada região (Gaia, `gaia.ts`):** seca, cheia, safra e epidemia, com chance própria por região. Mexem no preço da comida, na vaga do campo e no corpo. A saúde pública decide o quanto a epidemia pega. As cenas de seca e de enchente que já existiam agora só chegam quando há seca ou enchente de verdade.
- **O talento tem soma fixa (Láquesis):** quem nasce com muito de um nasce com menos de outro, também quando a origem é sorteada.
- **O poder se gasta (Kratos):** depois de quatro anos seguidos no poder, cada ano a mais tira popularidade, e a folha Carreira mostra quanto. Trocar de cargo não zera; sair zera. Coroa gasta na metade do ritmo.
- **Uma invenção vem depois da outra (Métis e Prometeu):** 123 das 300 linhas de pesquisa pedem outra pronta. A folha diz qual falta, e a linha posta na frente da fila começa por ela.
- **O save encolheu quase à metade:** o livro da vida é gravado com um dicionário de nomes (`compacto.ts`). Nada se perde, e os saves de antes continuam abrindo.
- **Conteúdo:** 20 cenas novas (`76-terra.json`, `77-justica.json`, `79-prazos.json`).

## As leis de base viram fiscais · 28/12/2026

- **A auditoria confere cada lei (I-293):** a causa de toda mudança (Logos), o dinheiro do mundo somando zero a cada ano (Ananke), a morte antes do casamento (Taxis), no máximo duas cenas que o mundo traz da mesma pessoa por ano (Nomos) e quanto tempo um atributo fica colado no limite (Nêmesis).
- **Petra, o robô que força a barra:** escolhe às cegas e aperta tudo o que há nas folhas, até oito vezes por ano. As primeiras vidas são jogadas duas vezes e têm de sair iguais. 60 vidas, nenhum problema.

## O mundo muda de época · 28/12/2026

- **As épocas (I-292, `eras.ts`):** o que o país inventa se acumula. Quando passa da marca, o mundo muda de época: das telas às máquinas que respondem, ao corpo consertado, à luz barata, às ruas quietas e ao céu habitado. O país com mais ciência chega antes, e a decisão de investir nela fica como causa.
- **O que muda:** os ofícios que têm vaga (24 deles), cinco ofícios novos que só existem depois de uma época e o quanto o corpo aguenta. A folha País diz em que época você está e em quantos anos vem a próxima.
- **Conteúdo (`78-epocas.json`, `75-oficios.json`):** sete cenas e dez linhas curtas de época, e um dilema para cada ofício novo. O que já se inventou barateia a pesquisa seguinte.

## Gente com vontade própria · 28/12/2026

- **Uma pessoa banca o plano da outra (I-292, `ambicoes.ts`):** quem tem dinheiro sobrando ajuda alguém da família, sem perguntar a você. Sai de um bolso e entra no outro.
- **O fim do plano volta:** quem conseguiu chama você; quem não conseguiu aparece no domingo e olha para o sofá. O que você faz ali volta anos depois.
- **Medida (160 vidas):** um adulto perto de você tem um plano em 25% dos anos (era 19%), e cada vida ganha umas duas cenas e meia que nascem da vontade dos outros.

## Emprego com vaga · 28/12/2026

- **Vagas por ofício e por cidade (I-292, `vagas.ts`):** cada profissão abre um tanto de vagas por ano onde você mora, pelo tamanho da cidade, pelo ramo que é forte nela e pelo desemprego do lugar. Antes o desemprego da cidade demitia, mas não atrapalhava quem procurava.
- **A fila:** quem não passa sabe em que lugar ficou, e quem tenta de novo passa na frente. Mudar de cidade recomeça a fila.
- **O concurso não abre todo ano**, e a folha Carreira diz onde o ramo é mais forte.
- **Medida (800 vidas):** quem trabalha continua em 90% dos anos, e quem tem ofício, em 62%.

## A pobreza pesa no corpo · 28/12/2026

- **O corpo de quem cresceu sem (I-292, `vida.ts › alvoDoCorpo`):** até os 25, a saúde cresce até onde a casa deixou. O pai ou a mãe sem trabalho tira mais; a saúde pública do país encolhe a diferença.
- **O ano de aperto e o ano de fome (`pobrezaNoCorpo`):** sem reserva e com renda de pobre, o corpo paga; quando falta comida, paga mais. Um salário ou uma reserva de R$ 20 mil livram.
- **Uma cena e duas mortes:** "o corpo lembra", na consulta de quem cresceu pobre, e duas causas de morte que o dinheiro explica.
- **Medida (1.200 vidas por versão, 300 por origem):** a extrema pobreza vivia 69,7 anos e a família muito rica, 70,1. Agora são 64,9 e 73,3.

## A família que cresce · 28/12/2026

- **O assunto do filho (I-292, `familia.ts › assuntoDoFilho`):** a conversa chega a quase todo casal em dez anos. Antes ela dependia de o par ganhar a vez, e um terço dos casais que diziam sim a tudo passava vinte anos sem ouvir a pergunta. A gravidez sem plano também tem chance própria.
- **De quem você gosta (`eu.gosta`):** dá para escolher na origem. Antes o par nascia homem ou mulher em cara ou coroa. O casal do mesmo gênero tem a própria conversa (adoção ou clínica) e não vê mais o teste de farmácia.
- **A árvore (`arvore.ts`):** o sobrinho nasce no ano que o livro diz, tem nome na folha Família e é a mesma pessoa no testamento. Ninguém mais inventa um sobrinho na hora da herança; sem filho nem sobrinho, o par continua a história.
- **O robô cauteloso** tem medo de perder, não de ouvir um "não": ele nunca namorava, e um quarto do túnel nunca formava família.
- **Medida (800 vidas):** quem chega aos 45 sem filho cai de 59,6% para 30,7% (18%, sem o robô que sorteia tudo; no Brasil, perto de 16%). O filho herda em 515 vidas e o sobrinho em 164 (eram 295 e 378). A partilha soma zero, com teste.

## Envelhecer com escolha · 28/12/2026

- **Onde morar na velhice (I-91):** quatro arranjos (com um filho, casa de repouso, com amigos, casa adaptada), cada um com efeito anual em saúde e felicidade (`marcas.json › porAno`), despesa própria e continuação.
- **O ritmo dos anos depois dos 65** passou de 0,52 para 0,8.
- **Os pesos das cenas** entram na escala das outras: elas não tomam a vez do voto nem das histórias do país.
- **Conteúdo (`77-velhice.json`):** 26 histórias, duas ações e 11 epitáfios. A casa adaptada decide o tombo; a memória que falha, a carteira, o namoro tardio e a cadeira na calçada têm sequência.
- **Medida (800 vidas):** anos sem nada depois dos 65 de 35,0% para 19,7% (a meta era 20%); anos com escolha de 64% para 80%. Testes em `test/velhice.test.ts`.

## A faculdade por dentro · 28/12/2026

- **As notas (`eu.notas`, 0 a 100, `faculdade.ts`):** andam todo ano para o talento, menos 12 pontos de quem trabalha junto; as escolhas e a ação de estudar mexem nelas.
- **O que elas mudam:** a chance e o nome no primeiro emprego que pede diploma (até quatro anos depois de formado), o convite para o mestrado, o último aviso da faculdade e o reencontro da turma. O estágio que ensina soma; ter colado tira.
- **A mensalidade** (R$ 9 mil por ano) sai da conta de quem estuda em faculdade paga por conta própria.
- **Voltar a estudar depois dos 30** dava o diploma na hora, sem estudar. Agora abre a matrícula, e a formatura tardia vira marco: ela quase nunca acontecia (1 em 1.600 vidas).
- **Medicina leva seis anos**, como a cena já dizia; antes, quatro.
- **Conteúdo (`76-faculdade.json`):** 24 histórias, com uma cena para cada um dos seis cursos. As cenas têm anos próprios, porque os da faculdade eram ocupados quase só por marcos de outras coisas.
- **A escala dos pesos:** as cenas de ofício e de curso pesavam o triplo das outras e tomavam a vez das histórias raras (uma delas, a da dívida contada ao par, sumiu em 10.000 vidas). Elas voltaram à escala, e 34 histórias que cabem em pouca gente ganharam peso para aparecer quando cabem. Depois, `scripts/raras.ts` mediu em quantas vidas cada história cabia e em quantas acontecia, e 200 ajustes de peso fizeram as raras aparecerem perto de quatro vezes mais (de 253 para 964 em 2.800 vidas).
- **A catraca (`scripts/catraca.json`):** a dinastia que já quebrou uma vez volta em toda auditoria.
- **Medida (1.600 vidas):** quem passa pela faculdade vive em média 3,5 histórias dela, da entrada ao reencontro. Testes em `test/faculdade.test.ts`.

## Um ofício de verdade · 28/12/2026

- **O emprego da história é profissão (I-250):** o efeito novo `emprego` põe quem joga numa das 49 carreiras, com cargo, promoção e fim. Antes, a cena só dava o salário, e 37% dos anos de trabalho não tinham profissão. São 41 desfechos corrigidos, do primeiro emprego à residência médica.
- **O nome no ofício (`eu.nome_no_oficio`, 0 a 100, começa em 50):** pesa na promoção, na demissão e na próxima vaga da mesma área; volta devagar para o meio; quem muda de área leva só 30%.
- **Todo diploma tem curso:** 31% dos formados ficavam sem curso (a cena da escolha perdia a vez) e não podiam exercer nada. A formatura agora espera a escolha, e quem herda já formado tem o curso de quem o criou, ou negócios.
- **Médico exige medicina:** bastava qualquer curso de saúde.
- **Conteúdo (`75-oficios.json`):** 49 dilemas, seis cenas de diploma, cinco do nome e do aprendiz, a ação "caprichar no que faz" e um epitáfio.
- **Os robôs têm vocação:** cada vida do teste gosta mais de umas profissões que de outras, para o túnel passar por todas.
- **Medida (400 vidas):** anos de trabalho com profissão de 62,9% para 94,8%; promoções por vida de 1,8 para 2,9. Testes em `test/oficios.test.ts`.

## Morar em outro país · 28/12/2026

- **O país é mais um destino da mesma mudança (I-23, `mudanca.ts` e `fora.ts`):** cada um dos 194 ganhou a cidade em que se mora (`docs/paises.md`). O custo de vida, o salário e o desemprego de lá saem da renda real por pessoa.
- **O visto** depende do diploma, do inglês, da idade, do dinheiro, da relação do bloco com o Brasil e de quem governa lá. O Mercosul, o passaporte europeu e a cidadania dispensam. A taxa vai para fora do país e não volta.
- **O dinheiro vem de lá:** morando fora, o salário e as despesas têm `exterior` como contraparte, sem imposto nem auxílio daqui, e andam com o câmbio. A crise do Brasil não demite; o contrato de lá acaba, mais para quem não tem os papéis em dia.
- **O que cabe onde:** o campo `onde` (`qualquer` ou `fora`) diz quais histórias, ações e linhas valem em outro país. Sem ele, a história é do Brasil. O que estava agendado espera a volta.
- **Conteúdo:** 27 histórias e uma ação (`74-outro-pais.json`), 11 linhas e 3 epitáfios. "Tentar a vida na Europa" e a proposta do clube europeu agora mudam você de país.
- **A morte de quem mora longe** não diz mais que você estava lá até o fim, nem em outra cidade do Brasil (`despedidas.de_longe`).
- **Quem herda** e vivia lá fora continua lá; a criança volta para a terra da família.
- **Causa certa na troca de empresa:** a qualidade ganha no mesmo ano em que a empresa trocava de lugar no grupo ficava sem causa.
- **Histórias raras:** 21 das que menos apareciam ganharam peso; três tinham sumido das 10.000 vidas.
- **Medida:** dois portões novos no túnel (quantos moram fora e se ir compensa) e `test/outro-pais.test.ts`.

## O que você fez volta · 28/12/2026

De 57 escolhas por vida, só 21,3% voltavam como causa de alguma coisa em até 15 anos, e 70% não gravavam nada (I-286). Agora voltam 31,7% (400 vidas, mesmas sementes).

- **O costume (`src/motor/costumes.ts`):** 360 opções dizem que jeito de viver alimentam (`costume`), e a entrada do livro guarda. Uma cena com `cobra` só chega quando há duas escolhas daquele costume, de anos e histórias diferentes, que nenhuma cena lembrou. O texto as cita (`{antes}`), e elas são a causa. Nenhum estado novo: tudo sai do livro.
- **Conteúdo:** 26 cenas que cobram (`72-costumes.json`) e 17 continuações (`73-o-que-ficou.json`), entre elas o luto adiado, a briga do biscoito, o celular confiscado, a indicação que volta e a primeira segunda-feira de aposentadoria. A medicina, a terapia, a doação de sangue e as memórias escritas ganharam cenas próprias.
- **Quem não trabalha não foge para o trabalho:** a opção do luto pede renda e não aparece para criança nem aposentado.
- **O validador** recusa costume que nenhuma cena cobra e cena que cobra costume que ninguém alimenta. `test/costumes.test.ts` confere que toda citação é verdadeira e que nenhuma se repete.

## Cada decisão com a sua causa · 28/12/2026

Correção por baixo do capô (I-285), achada numa auditoria de causas.

- **A qualidade ganha sem causa aponta a entrada que a deu (`livro.ts › lancar`):** o lobby, o produto lançado, a doença do colega, a aposentadoria do irmão e a quebra da concorrente ficavam sem origem.
- **O convite do irmão** (o casamento, o sobrinho) nasce do ano que o causou.
- **Nenhuma causa inventada:** a sede criada depois e a concorrente nova apontavam a entrada 0, o nascimento de quem joga.
- **A troca de papel leva a pessoa inteira (`pessoas.ts`):** quem vira ex, sócio ou rival leva para o livro o jeito, o trabalho e as qualidades, e não só os números.
- **Quem sai sai antes de quem chega:** o dono da concorrente trocava na ordem inversa, e o livro dizia que o novo não tinha nome de negócio.
- **A auditoria** confere, no fim de cada vida, que toda qualidade tem causa que existe e que o texto e as qualidades de cada pessoa são os do livro. `test/causa-certa.test.ts` trava os cinco casos.

## Mudar de cidade · 28/12/2026

O lugar de quem joga era fixo do nascimento à morte, e a marca `mudou_sp` fingia a mudança (I-25).

- **Uma regra só (`src/motor/mudanca.ts`):** troca a cidade inteira pelo livro (nome, estado, região, desemprego, custo de vida e marcas), com a decisão de causa. A folha usa `mudar_cidade`; as cenas usam o efeito `mudarCidade`.
- **A conta:** a despesa anda com o custo de vida; o salário, com ele elevado a 0,6. A mudança custa frete, passagem por pessoa e dois meses de despesa. Renda de concurso, empresa própria e aposentadoria não muda com a cidade.
- **As pessoas:** quem mora na casa vai junto; o par decide (`decisao.ts`, pedido `aceitar`); os outros ganham `mora_longe` e a cidade deles. O filho adulto longe também esfria mais rápido.
- **A casa:** o imóvel guarda a cidade, e só se mora nele estando nela. A casa própria sem imóvel fica em `eu.casa_em`, e a volta a devolve.
- **A herança:** quem herda e morava em outra cidade começa a vida lá, e as distâncias são refeitas a partir dela.
- **Conteúdo:** onze histórias em `71-mudanca.json`; nove cenas antigas passam a mudar a cidade; "viajar para ver" vale para mãe, pai, avó, irmão, filho e amigo que moram longe.
- **Quem compra uma empresa tem o dinheiro (I-283, `empresa.ts › semComprador`):** a bancada de 100 gerações achou "um grupo de São Paulo" pagando 1,4 PIB. Um comprador junta até 20% do PIB, e nunca mais que metade do que as empresas e as famílias têm. Acima disso, a oferta não chega, e a venda diz por que não dá.
- **Quem morreu não sente mais nada (I-284, `efeitos.ts › jaMorreu`):** o almoço de domingo e a festa da cidade subiam o vínculo com quem já tinha morrido (168 vezes em 100 vidas; agora, nenhuma). O motor pula quem morreu, o validador recusa a cena que tente, e a auditoria confere.
- **O teste do APK (`scripts/android-emulador.sh`)** comparava a tela onde ela estivesse rolada, e a mesma vida parecia outra. Agora leva a tela ao topo antes de comparar.
- **Save antigo:** abre igual. Quem tinha a marca `mudou_sp` continua com ela, e a cidade de nascimento só é guardada na primeira mudança de verdade.

## Dinheiro com dono · 28/12/2026

Uma auditoria externa da versão de 27/12 apontou 13 defeitos (D01 a D13) e 10 decisões (R01 a R10). Os 13 procediam e estão corrigidos (I-269 a I-272).

- **D01 e D04, o dinheiro preso (`campos.ts › presoDe`, `caixaSolto`):** a garantia de obra e o bônus da pesquisa entram na reserva operacional, que todo dividendo, salário, recompra e aporte já lê. As ordens diretas (mover caixa, obra, unidade, compra, quitar) leem `caixaSolto`. As contas do ano ainda podem usar a garantia.
- **D05, o bônus por empresa (`empresa.fr_bonus_ciencia`):** a reserva era uma só, no país. O save antigo continua valendo para a empresa que estava nele. Numa fusão, o bônus, os contratos e as garantias seguem com quem ficou.
- **D02, o preço de uma fração (`grupo.ts › precoDaParticipacao`):** leva as empresas de baixo, como a outra tela já fazia.
- **D03, encerrar a sócia (`societario.ts › liberarParticipadas`):** a parte dela passa a quem era dono dela.
- **D06 e D07, centavos e frações:** o dividendo chega ao centavo a cada dono, e o livro guarda a mudança pequena de participação.
- **D08 e D09, a recompra (`controle.ts`):** a remessa é recalculada a cada passo e cobre o que falta; 1% de R$ 1 milhão custa R$ 10.000, e não R$ 10.001.
- **D10 a D13, os textos:** porcentagens próximas nunca se invertem; "2 milhões", "0 pessoas" e "cem vezes" saem certos.
- **Decisões:** a rede de países só troca de empresa de graça quando não há sócio nenhum (R01); a recompra compara os dois caminhos pelo que está à venda (R02) e separa dinheiro de oferta (R03); o bônus de dono olha a melhor entre as que podem pagar (R04), com a régua antiga só para a empresa dela (R05); três editais por ano (R06); o gasto miúdo nas frentes, até um centésimo de milésimo do PIB, continua fora do teto de obras do ano: mil deles não chegam a 1% do PIB (R07); disputar tudo mostra o que ficou de fora (R08); o texto do portão das 100 subsidiárias diz "chega a 100" (R10). A R09 é uma medição e segue no túnel.
- **O inspetor** aprendeu dois erros: a ordem que gasta dinheiro preso e o singular no lugar do plural.
- **O que o Observatório achou nesta versão:** a recompra contra a oferta do fundo não dizia o preço no botão, o mural dizia "qualquer uma das 1 pessoas" e retomar o que já era seu contava como ordem. Corrigidos.
- **Tela:** com a letra em 1,45, os eventos com o texto rolando por dentro foram de 28,8% para 21,2%.
- **Teste:** `auditoria-de-dezembro.test.ts`, um caso por defeito.

## O jogo que se examina · 28/12/2026

O Observatório passa a procurar erros (I-265 a I-268).

- **O inspetor (`src/motor/inspetor.ts`):** 21 tipos de erro conferidos em cada toque e em cada ano, dos fatos (a conta que não fecha, a frase quebrada, a causa que não existe) às hipóteses (o preço escondido, a opção única, a frase que volta). Só lê: a vida inspecionada sai igual.
- **O jogador neural (`scripts/neural/jogador.ts`, `explorador.ts`, `operacoes.ts`):** duas redes pequenas aprendem com vidas observadas, geram as decisões e jogam vidas novas. O jeito curioso prefere o que quase ninguém faz e alcança quase todos os 99 tipos de operação das folhas. Com `--arquivo`, aprende a jogar como quem exportou. Também tenta comprar e vender na hora, e salvar e abrir no meio.
- **A rede do mundo (`mundo.ts`, `prova.ts`):** uma rede generativa que aprende como um ano vira o outro e aponta o ano que não geraria. A cada rodada, erros são plantados em vidas que ela nunca viu, e o relatório mostra o que ela achou ao lado do que uma régua simples acha. Imaginar décadas e comparar versões com a rede não ganhou da conta simples: saiu.
- **`--comparar=ANTES.json`:** o que mudou no jogo entre duas rodadas, com a vida como unidade.
- **Tudo roda no computador de quem desenvolve.** Nenhuma rede vai no jogo, nada é enviado. No aparelho, só o inspetor, e o que ele acha vai sem textos quando a pessoa exporta.

O que eles acharam, corrigido na causa:

- **Venda (`empresa.ts › precoSemOCaixa`):** a fase do país e a dependência mexem no preço do negócio; cada real do caixa sai por um real.
- **Patrimônio (`campos.ts › parteNasEmpresas`):** inclui a rede de países, o espaço e as patentes. A partilha e o imposto da herança também.
- **Preço no botão (`storylets.ts › precoNoBotao`):** gasto, parte da conta, empréstimo a alguém, dívida e risco.
- **Cartões de uma saída só:** oito ganharam outra opção sem condição, e o bloqueio dos pilotos diz o preço. A mesma ideia não se testa duas vezes na vida (`umaVez`).
- **Regras:** quem não tem ocupação não é demitido; cancelar o que não existe deixou de ser um toque que não faz nada; a etapa das frentes declara a dívida que escreve.
- **Textos:** "1 anos", "1 pessoas", "Cia..", o prejuízo com sinal de menos e a frase sem sujeito.
- **Teste:** `inspetor.test.ts`.

---

## O tamanho da fortuna · 27/12/2026

Os acontecimentos pequenos demais para quem tem trilhões (I-264).

- **`escala` (`src/motor/escala.ts`):** o que se paga, o mínimo na conta e os valores do texto crescem juntos acima de uma referência, até um teto por cena e nunca acima de 1% do PIB. O tamanho é fixado quando o cartão abre e vai no save (`pendente.escala`). 43 cenas antigas e 4 novas usam.
- **Preço no botão** nas cenas com escala; antes, quem escolhia só via o custo depois.
- **Limite de patrimônio** em 50 cenas do dia a dia (R$ 20 milhões) e em 3 de quem está chegando ao topo (R$ 1 bilhão). Aposta que leva metade do que se tem (moeda digital, franquia, sociedade) continua chegando a todos.
- **Dez cenas novas** em `93-tamanho-da-fortuna.json`, duas delas continuações (a caixa dos pedidos recusados e o não de Dalva).

---

## A partida observada · 27/12/2026

Uma vida observada, exportada pelo dono. É uma vida só: serve para achar defeito, não para dizer como os jogadores jogam.

- **Empregos (I-260):** a produtividade do setor anda com a fronteira do mundo (`negocio.ts › empregosDe`); vale para funcionários, empregos da cidade e unidades de apoio.
- **Fases (I-259):** com a tendência negativa, os limites de recessão e crise descem junto (`pais.ts › faseDoCrescimento`).
- **Vendas pela holding (I-261):** `empresa.ts › receberPelaVenda` paga a quem é dono; 15 opções deixaram de ser bloqueadas e o desfecho diz para onde foi o dinheiro.
- **Cenas:** a vaga em `perdeu_emprego_na_crise` e `e_agora_com_tudo` (acima de R$ 50 milhões).
- **Coroa:** quem herdou um trono responde a ele antes de tentar um golpe (`fortuna.ts`). O túnel achou o caso.
- **Assembleia:** recusar o preço da recompra leva à última página do acordo de sócios, uma cena que quase nunca aparecia.
- **Toques (I-263):** a tela aceita uma lista de ordens num toque; cada uma continua sendo um comando na gravação.
- **Observatório (I-262):** a área das frentes e do laboratório sai da ação.
- **Teste:** `vida-observada.test.ts`.
- **Metas em 10.000 vidas:** nenhuma cena morta e nenhuma conta quebrada; 16 metas no vermelho, contra 14. As duas novas ficaram por um triz: os segredos (14,8%, meta 15%) e as assinaturas (892, meta 893). O maior save caiu de 1.356 a 1.219 KB, e a descida do mais rico ao mais pobre foi de 2,6% a 2,9% (meta 3,0%). As crises (p99 de 9 anos, meta 8) e a bolsa (0,11, meta 0,2) seguem fora.

## Portas abertas · 27/12/2026

- **Conteúdo** (`59-portas-abertas.json`, 28 cenas, I-258): Odete e a escola, a chave de Lúcia, a oficina-escola e Iara, a fita da rádio, a assembleia de quem perdeu a maioria. Três delas continuam `59-o-que-fica.json`. `portas-abertas.test.ts` percorre todos os caminhos, sem dinheiro e com, salvando no meio.
- **Contas (I-257):** garantia de 5% por contrato (`frentes.ts › garantiasDe`), multa do atraso paga por caixa, fiadora e banco, nessa ordem (`estado.ts`), venda da operação por 70% da reposição (`nacoes.ts › vendaDa`), custo da postura, teto anual do que o mercado compra sem brecha nos valores pequenos.
- **Bônus:** é de quem ofereceu (`salario.ts › quemOfereceu`), o recorde é por empresa e a parte da ciência sai do caixa na hora.
- **De quem é:** a rede conta país por país, a operação vendida não volta, e o save antigo é acertado ao abrir (`dona.ts › acertarMapa`).
- **Sorteio por ramo:** cada lance, obra, país e operação das frentes sorteia do seu.
- **Causas:** a notícia cita a decisão que mexeu naquele campo (`frentes.ts › decisaoSobre`).
- **Pergunta aberta no save:** se o conteúdo mudou, ela é refeita ao abrir (`storylets.ts › refazerSeMudou`).
- **Blocos:** só a filial de verdade ganha o nome novo; empresa daqui com nome parecido fica como estava.
- **Teste:** `depois-da-entrega.test.ts`, 25 casos; 22 falhavam na versão anterior.
- **Metas em 10.000 vidas:** nenhuma cena morta e nenhuma conta quebrada; 14 metas no vermelho, como antes. As assinaturas (894) e os segredos voltaram ao verde. Foram ao vermelho a duração das crises (p99 de 9 anos, meta 8) e a bolsa que anda com o mercado (0,10, meta 0,2; a medida oscila de versão para versão, I-254). A descida do mais rico ao mais pobre foi de 2,9% a 2,6% (meta 3,0%), e o maior save, de 1.241 a 1.356 KB (a mediana, de 572 a 579 KB).

## Países de verdade · 27/12/2026

- **Os 194 países** (`frentes.json › nacoes`): nome, código ISO, artigo, população, renda, governo, religião e o que falta, com as fontes em `docs/paises.md`. Os ids continuam os mesmos.
- **Os quatro blocos** (`mundo.json › estrangeiros`): USMCA, OCX, União Europeia e Mercosul, com PIB, crescimento, preços e a parte nas vendas do Brasil de verdade. Só os 44 membros têm `bloco`; fora deles, conta a média das quatro relações, e nenhuma sanção de bloco os alcança.
- **Quem age é gente:** sanção, acordo, guerra e visita falam dos "países da OCX" e dos "vizinhos do Mercosul"; viagem, bolsa e trabalho, de uma cidade de lá.
- **A crise de fora** chega pela venda para lá ou pelo tamanho da economia deles, o maior dos dois.
- **Save antigo dos blocos** (`diplomacia.ts › batizarBlocos`): bloco, filial e cidade ganham o nome de agora; o que já foi escrito na linha do tempo fica.
- **Metas em 10.000 vidas:** nenhuma conta quebrou. Voltaram ao verde a duração das crises e a bolsa que anda com o mercado (0,27). Ficaram por um triz no vermelho os segredos (14,8% de 15%), a subida do mais rico ao mais pobre (2,9% de 3,0%) e as assinaturas (892 de 893). O maior save da amostra foi a 1.241 KB (a mediana, 572 KB, não mudou).
- **Artigo certo:** "em Portugal", "nos Estados Unidos", "pelo Japão", e o plural no verbo.
- **Governo com pouca eleição livre:** regime novo, definido por um índice do Banco Mundial.
- **Troca de governo sorteada:** só entre formas que um país de hoje adota (voto, eleição de fachada ou farda), e nunca no Vaticano.
- **Gente por extenso:** bilhões, milhões, milhares e unidades ("882 pessoas").
- **Save antigo** (`dona.ts › acertarMapa`): a rede que passou a valer menos volta em dinheiro, uma vez, com a causa.

## Uma vida inteira · 27/12/2026

- **Conteúdo novo:** `59-vida-inteira.json` (17 cenas: o degrau do ônibus, o sapato, a turma da noite, as três noites do irmão, a terça livre), `59-o-que-se-descobre.json` (23 cenas: nove descobertas em cena, os objetos de quem se foi, a foto da fila, a encomenda grande, os desafios) e 12 cenas em `91-piloto.json` (cinco testes de bairro novos).
- **A pessoa decide:** aceitar o carro, perdoar e ficar na empresa passam pelo `decide`, com o porquê.
- **Teste:** `vida-inteira.test.ts` percorre todos os caminhos com o save aberto no meio, confere as contas e garante que nenhum fim de teste de bairro trava o próximo.
- **Túnel:** `--cenas=arquivo,arquivo` mostra quantas vezes cada cena aconteceu.
- **A continuação de quem se foi** (`diretor.ts`): a agenda descartava toda cena cuja pessoa tinha morrido, mesmo quando a cena é sobre isso. Agora ela chega.
- **Cenas raras:** peso maior para catorze que quase não apareciam.

## Cada renda na empresa certa · 26/12/2026

- **A causa:** `frentes.ts › operadora` escolhia a empresa de mais caixa livre sempre que a escolhida saía do grupo, e a rede de países, o espaço e as patentes pagavam a ela.
- **Uma dona só** (`dona.ts`): o valor de cada coisa mora na empresa que montou (`empresa.fr_rede`, `fr_espaco`, `fr_patentes`) e vai com ela na venda, na fusão e na herança. Fechou ou foi vendida: os países, o espaço, as patentes, as alçadas e a verba da pesquisa saem do grupo, com a causa no livro. O que a ciência descobriu fica no país.
- **Quanto vale:** a rede, o que a venda das operações traria; o espaço, 7 anos de renda; as patentes, 4. Entra na venda inteira ou em parte, na estreia na bolsa, na recompra, na rodada, na fusão e na sobra do fechamento.
- **Trocar a empresa que paga** passa tudo; com sócios em alguma das duas, a que recebe paga o valor do caixa livre.
- **Save antigo:** fica com a empresa que já recebia. Invariante novo: uma dona só, do grupo.

## O que fica · 26/12/2026

- **Conteúdo novo:** `59-o-que-fica.json`, quinze cenas em quatro histórias (Lúcia, Bia, Ravi, Odete). Todos os caminhos são percorridos no teste, com o save aberto no meio de cada cena.
- **Preço:** `storylets.ts › custoDaEscolha` conta o que se paga num desfecho sem sorte. Uma jogada sem o dinheiro na mão fica bloqueada.
- **Causas:** a conclusão de uma pesquisa automática aponta o conselho (`conexoes.ts › pesquisar`); a ata lista cada recompra com o seu preço (`controle.ts › Compra`); o fim do programa do bairro diz o motivo que valeu (`assembleia`).
- **Cenas raras:** peso maior para as que apareciam cinco vezes ou menos em 10.000 vidas.

## O mundo inteiro · 26/12/2026

- **As frentes** (`conteudo/frentes.json`, `src/motor/frentes.ts`): um estado e um caminho só para países, pesquisa, espaço, feitos, licitações, nichos e planos das pessoas. Cada ação diz por que não dá, quem paga e o que muda no país.
- **194 países** em 9 regiões (`nacoes.ts`), com três alçadas (local, regional, global) e limite de gasto. Regimes mudam, com efeito no risco.
- **Pesquisa** (`ciencia.ts`): 300 linhas escritas, dez passos cada, verba, foco, patente ou aberto, falhas e gerações.
- **Espaço e feitos** (`alem.ts`), **ministérios e licitações** (`estado.ts`), **salário e bônus do dono** (`salario.ts`), **planos das pessoas** (`ambicoes.ts`), **96 nichos** (`negocios.ts`), **próximos passos** (`proximos.ts`).
- **Política:** blocos verde, do trabalho e dos costumes; políticas de obras, ambiente, trabalho e cultura; `60-politicas.json`.
- **Os limites da economia:** o preço das frentes anda com o que cada pessoa produz; a renda do espaço, das patentes e das operações satura numa parte do PIB; o país constrói até 20% do PIB por ano; o caixa parado acima de 35% do PIB paga imposto; escola, ciência e obra somam com retorno decrescente no crescimento; e o dinheiro que sobra ou falta só move a produção enquanto há folga (`pais.ts › moedaNaProducao`): depois vira preço. A bancada de 100 gerações voltou a zero quebras.
- **Bens:** carro, moto e cavalo acabam pela idade; imóvel e mídia não caem abaixo de um piso.
- **Telas:** Expansão, Dinheiro e Brasil em abas; explicações recolhidas a partir da terceira vida (`explicar.ts`), com chave no menu; notícia dos conselhos só quando o mapa muda ou de cinco em cinco anos.
- **Segurança:** ações do GitHub travadas por commit, atestado de origem e SHA-256 do APK, política de conteúdo no site, bibliotecas de build atualizadas, `LICENSE`, `SECURITY.md`, `CODEOWNERS` e Dependabot mensal.

## A sua partida num arquivo · 26/12/2026

- **Android:** `ArquivoPlugin.java` grava o save na pasta escolhida; a área de transferência aguenta cerca de 1 MB. O jogo só diz que guardou depois que o Android gravou.
- **Aviso da cópia** (`GuardarCopia.tsx`), só no app: volta uma vez por semana até a cópia ser guardada.
- **A troca da chave** está preparada e desligada: `scripts/assinar-android.sh`, o ensaio no workflow "App Android" e `docs/chave-do-app.md`.

## Teste antes, escale depois · 26/12/2026

- **Linha do tempo:** as entradas `conselho:decidiu` e `valor:decidiu` do mesmo ano viram uma na tela (`formato.ts` › `resumirDiretorias`), com os detalhes a um toque. O livro não muda, e vale para os saves antigos.
- **Conteúdo novo:** `91-piloto.json`, com a jogada `testar_uma_ideia` e as medidas de três testes (ônibus, escola, enfermeiras), `casamento_de_fortuna` e `demissao_com_fortuna`. Cinco histórias em que o dinheiro era o dilema agora param em R$ 20 milhões de patrimônio.
- **Números:** quatrilhões, porcentagens comparadas que não se contradizem, e a fila de pedidos em vezes.
- **Conselho:** a tela diz quem decide quando o conselho está fora, e o aviso de caixa desconta o que a holding cobre.

## A história de volta · 25/12/2026

- Parte da versão "De volta ao controle" (21/12, que não foi ao ar) e corrige os defeitos de dezembro.
- **Causa:** cada desfecho agenda só a continuação que ele torna verdadeira; a notícia cita a decisão que pesou; pedido, conversa e recusa contam como contato; Helena não começa nem acaba sem quem joga; os quatro dilemas da ciência chegam como história no ano seguinte à descoberta.
- **Sorteio por ramo:** etapa, pessoa, empresa e comando sorteiam cada um do seu. Ligar o conselho não muda mais uma herança.
- **Conselho:** três mandatos, meta de 51% (75% e 100% por escolha), ata em até três linhas, conselheiros fictícios. A holding zerada volta a receber das subsidiárias o caixa da recompra.
- **Histórias presas:** o conteúdo lia em branco a dona da empresa de quem joga, e 21 condições (`empresa.dona`) nunca eram verdade; a leitura agora diz de quem ela é.
- **Sucessão:** a resposta da coroa e do Regime passa na frente da agenda; antes esperava até quatro anos, e às vezes a vida acabava antes.
- **Salário do dono** pelo lucro que lhe cabe no grupo. Serviço novo nasce com 5% da folga da mãe. A van é paga por uma empresa que tem folga.
- **Telas:** a pesquisa substitui os painéis Horizontes, Bairro, Oficina, Mundo e Cosmos; quem manda em cada empresa em palavras; planejar um filho fica na Família. A régua da tela passou a abrir o conselho e a pesquisa.
- **Validador:** recusa nome de gente ou empresa de verdade.
- **Android:** todo push aprovado vira APK, depois de instalado por cima do publicado no emulador, com a vida conferida.

## De volta ao controle · 21/12/2026

- O SISIC procura a origem da diluição, negocia com sócios e pode comprar blocos ou recomprar e cancelar ações. A delegação geral existente passa a buscar 100% em etapas. Pausa e metas ficam na partida.
- A mesma tela mostra o valor que cabe ao dono, o controle dos votos, o custo da operação e o efeito na cadeia. Há uma rota de aporte pessoal com confirmação separada.
- A fusão interna leva dívida, caixa, recebíveis, clientes e participações. A proposta de iguais deixou de virar uma rodada de caixa. As dez maiores agora permitem propostas de união, com contrapartida em ações ou mista, custos de integração, limites de mercado e diluição visível.
- Antes das vendas, a matriz pode financiar o giro de uma operação viável. Preço, investimento, capacidade, rotas internacionais, juros e vendas previstas entram na revisão anual. Novos serviços recebem margem para operar.
- A variação do valor das participações fica registrada a cada novo fechamento. O fluxo empresarial mostra também ordens manuais. Três condições duplicadas foram corrigidas e a validação de conteúdo passou a detectar chaves repetidas.
- [Comparação com a versão anterior e revisão das propostas](docs/controle-e-resiliencia.md).

## Efeito em cadeia · 20/12/2026

- A Linha das Dez oferece três trajetos, com vagas, remuneração, panes, custos e gestão pelo conselho. Oito cenas com 18 escolhas ligam a escola de Joana e o rádio de Bia à economia do bairro.
- A capa, a padaria, a escola e a feira ganharam ilustrações originais. O painel do SISIC compara visualmente o dinheiro que entrou e o que saiu. A linha do tempo identifica a variação anual do patrimônio.
- Corrigida a contagem de atendimentos quando a assembleia aprova um programa no lugar de outro.
- A rua de Helena liga uma venda a prazo, emprego, formação profissional, reserva elétrica e missões. Um registro de datas atravessa a sucessão.
- O SISIC administra até 24 empresas, com reserva por estratégia, remuneração do dono, pesquisa, tesouraria, avaliação de aquisição parcial e revisão após a compra. Os mandatos antigos mantêm as autorizações anteriores.
- O jogador consulta entradas e saídas por empresa. Vender, receber e recolher impostos são eventos diferentes.
- A Oficina permite pesquisar 3.000 combinações. A implementação exige caixa, operação e clientes. O comércio ganhou oito destinos fictícios ligados aos blocos e a assembleia ganhou três programas.
- Cosmos recebeu sete missões anuais e ciclos de ficção posteriores. O arquivo de projeções permanece acessível.
- O acervo de histórias usa um arquivo próprio para o cache offline. Novo ícone e comparativo de telas no [relatório](docs/efeito-em-cadeia.md).
- A verificação das dinastias usa a capacidade do mercado no momento da aplicação. A publicação de Android passa pela instalação, abertura e recuperação de uma vida no emulador.

## Horizontes · 20/12/2026

- Treze projetos de pesquisa conectam vida pessoal, IA, robótica, água, biodiversidade, atendimento público, energia e órbita. Os avanços ficam no país. As escolhas de quatro projetos deixam efeitos na geração seguinte.
- O grupo pode operar quatro novos tipos de serviço. Há três planos de concierge, convites com resposta dos personagens e planejamento familiar com prazo e possibilidade de cancelamento.
- O SISIC compara risco, custo, impacto e dependências. Ciência e segurança, Experiência e inclusão e Integridade e defesa são pastas opcionais com voto e efeito operacional. Autorizações de pesquisa e de abertura de serviços são separadas.
- Os fluxos mostram protótipos, atendimento, assinaturas e licenças. Os planos pessoais não usam crédito automático. A empresa conserva sua reserva antes de financiar um ensaio.
- O mapa reúne o Brasil e os quatro blocos da partida. A maioria decide os convênios e a participação local. Sanções, incidentes de segurança e falhas de atendimento podem custar adesão.
- O futuro é uma simulação separada. Sete dilemas levam da órbita a um cenário ficcional além do último céu, seguido de outras combinações de mundos e decisões.
- Testes cobrem transações, recusas, projetos, controle de gastos, votos, herança, acesso ao futuro e continuidade após a última era. A atualização pode ser aberta em vidas já salvas.

## SISIC · 19/12/2026

- Dinheiro agora separa Pessoal, Empresas e Investir. A visão do grupo reúne caixa, vendas, resultado e pró-labore, com detalhes sob demanda.
- Uma delegação vale para as empresas atuais e futuras. O SISIC compara projetos, vota, registra o motivo e coordena reservas, dividendos e aportes. As concorrentes reagem à pressão do grupo.
- Na simulação, o pró-labore anual por controladora direta fica limitado a 8% da parcela do dono no lucro após impostos e a 15% do caixa livre. O valor sai do caixa e reduz o resultado. A gestão manual preserva as preferências individuais.
- A automação Android aguarda a validação da versão final marcada com `[apk-final]` na main. O teste manual não troca o download.

## De quem é a receita? · S6 · 14/12/2026

- Em Família, cada filho pode receber companhia, com programas próprios da idade. Dar espaço, confiscar o celular ou fazer graça aos catorze afeta a relação com aquele adolescente.
- Uma ação para ensinar bolo de fubá a um filho de 8 a 21 anos. A decisão de aceitar é dele. Os ingredientes só custam dinheiro se ele topar. A receita que veio dos avós também vale.
- Duas iniciativas de personagem a partir dos 16 anos. A banca transfere o preço da compra a quem fez o bolo. O café da praça dá destino comunitário à receita. Ambas permitem ajudar sem gastar.
- Levar o crédito pode render uma cobrança três anos depois. Devolver a autoria e receber perdão são decisões de pessoas diferentes. Oito novas opções no conjunto das três cenas.
- As gravações antigas de tempo com o filho e de cuidado com os netos preservam a referência ao primeiro filho.

## A cantiga e o bolo de sábado · S5 · 14/12/2026

- Quem teve uma criança continua com ela se herdar, inclusive quando outro filho é mais velho. O ano do nascimento determina a idade, a despesa e as datas da adolescência e da formatura.
- O primeiro neto é anunciado uma única vez. A notícia e as férias dependem da pessoa certa. O testamento pode levar a história pelo cônjuge ou pelo irmão de quem deu a notícia.
- Três cenas com seis escolhas. O cuidado diário deixa uma cantiga. Os sábados deixam uma receita. Se a família partilhar a lembrança com o bairro, a criança pode reunir uma turma dois anos depois.
- A leitura dos saves antigos recupera o primeiro anúncio quando há uma escolha registrada. Oito testes e uma conferência entre os livros de duas vidas cobrem a passagem de geração.

## A sorte grande e o efeito borboleta · S4 · 14/12/2026

- Três convites para a TV ligados aos sonhos de estrela, império e presidência. O desempenho ao vivo depende da fama, da qualidade da empresa ou da inteligência, respectivamente.
- Duas histórias voltam pela agenda. A escola pode cobrar a oficina até de quem fracassou ao vivo. A repórter que ganhou espaço pode oferecer uma entrevista anos depois. Recusar o convite encerra a oportunidade.
- O menu e o cartão mostram até três sequências do livro, com a idade e a autoria de cada passo. Abra uma cena para reler a escolha e o desfecho originais. A consulta funciona com o histórico dos saves antigos.
- Seis testes cobrem as condições, a oportunidade única, os retornos depois de salvar, o custo da oficina e as ligações entre cenas. O túnel mede a frequência, a autoria dos retornos e a cobertura do Efeito borboleta.

## 🔭 O observatório de jogadores · Etapa 03 · 17/11/2026

> [!NOTE]
> O dono pediu um sistema que observe e explique como os jogadores usam o jogo (os perfis, os extremos, o conteúdo que acaba, o incoerente), local, sem dados inventados e sem mudar a simulação.

- 🔭 **O observador que só lê** (`src/motor/observacao.ts`). Cada decisão vem com as opções na mesa, a escolhida e o que mudou; cada ano, com a foto da vida, do mundo, do dinheiro que entrou (e de onde) e das oportunidades que eram possíveis. A mesma vida, observada ou não, sai igual byte a byte.
- 🎭 **Os perfis** (`perfis.ts`): dez probabilidades por janela de dez anos, várias ao mesmo tempo, com o porquê. A herança e o percentil da família não fazem de ninguém acumulador.
- 🏔️ **Os extremos** (`extremos.ts`): dez medidas relativas, nenhuma em reais fixos. O crescimento explosivo diz de onde veio o dinheiro.
- 🧭 **A saturação** (`saturacao.ts`): o índice de cada ano e o sistema que deixa de servir. Ela lê o que era possível no ano, não o que apareceu.
- 📑 **O relatório** (`npm run observatorio` → `docs/observatorio.md`): as nove seções pedidas, com fato e hipótese separados, a confiança e a semente de cada exemplo. Com `--arquivo=`, o relatório de um arquivo exportado, com a origem de cada vida na capa.
- 📱 **No aparelho:** a vida que acaba é observada pela gravação, em pedaços, à parte do save (3 vidas inteiras e 60 resumos). No Menu, "O seu jeito de jogar" mostra os perfis e tem os botões para ligar e desligar, exportar e apagar. Sem espaço, a observação sai antes da cópia de segurança.
- 🔎 **Achados nos robôs:**
  - no 1% mais rico, a consequência das decisões grandes deixa de servir em 66% das vidas, e o salário em 53%;
  - as duas fortunas explosivas vêm da renda da coroa paga pelo Tesouro (a A-02 da etapa 01);
  - nenhuma fonte de riqueza domina com folga.
- 📊 627 testes (29 novos), auditoria e bancada sem problema, telas 58 de 58. No túnel (10.000 vidas), as métricas saíram idênticas às da etapa 02, linha a linha (V5 53,6%, assinaturas 905, toques 485,2); só a CPU por vida mudou (182 → 172 ms).

## 🧪 O universo que não explode · Etapa 02, o laboratório de longo prazo · 16/11/2026

> [!NOTE]
> Depois da auditoria da etapa 01 (`docs/auditoria-neural.md`), o dono pediu uma bancada de dinastias longas, invariantes sem folga proporcional e a economia de longo prazo corrigida, sem a rede neural ainda.

- 📏 **A bancada de dinastias** (`npm run dinastias`): a mesma família por até 100 gerações, nove cenários e sementes fixas, métricas por geração, comparação entre rodadas com a primeira geração diferente, reprodução ano a ano e onze invariantes de escala com limites absolutos. A versão curta roda no `verificar` e no CI.
- 🌍 **O país cresce para uma renda potencial** que anda com uma fronteira do mundo que desacelera (1,4% em 2026, 8,2 vezes no limite); as políticas mudam o nível, não o ritmo para sempre. A população volta a crescer abaixo do tamanho que o país já teve.
- 💵 **O salário anda com o país**: o de entrada (carreira, cargo eletivo, Casa Real, herdeiro adulto) pelo PIB per capita diante do de 2026; o de quem trabalha, pela tendência.
- 💼 **O mercado tem o tamanho do PIB** (43%), dividido entre a carteira e o caixa que a dupla aplica; o juro da parte no Tesouro é pago pelo Tesouro; o caixa parado das empresas perde a inflação.
- 🏦 **As contas do país passam a quem herda**; a folga do dinheiro do mundo é fixa (R$ 100), e todo campo em reais é conferido contra 2^53.
- 📈 **O ciclo mede contra a tendência do país** (o salário, as empresas, a aprovação, a virada de fase); a economia aquecida é crescer acima do potencial; o portão das fases é o de um Brasil que envelhece.
- 🏝️ **Nada compõe para sempre**: a ilha (a renda persegue um potencial da fronteira; a população, o espaço de um milhão), os bens (a valorização própria para acima de 4,5 vezes o preço justo), a cripto e os fundos imobiliários (até 3% do PIB por dono) e o excedente acima do mercado (perde a inflação).
- 🔧 Achados da bancada e do túnel: dois imóveis herdados com o mesmo id (o financiamento ficava sem o imóvel) e a guerra de preços contada como guerra militar.
- 📊 598 testes (16 novos), auditoria sem problema, bancada sem invariante quebrado em 100 gerações. No túnel (10.000 vidas): nenhuma história morta, nenhum portão novo falhando, V5 53,6%, assinaturas 905, toques 485,2, 182 ms por vida; as fases de uma vida ficaram em 50% normal, 27% aquecida, 18% recessão e 5% crise (antes 64/23/10/2).

## 📏 A dupla do valor, medida e destravada · 16/11/2026

- 📏 **O túnel passa pela dupla**: o robô arriscado cria a holding, põe a empresa nela e contrata a dupla (a partir dos 45); o relatório conta os anos, os pedidos, os negócios e o rendimento.
- 🛒 **Destravada**: o bom negócio comprado até o preço justo; a compra na baixa com o setor a 95%; o dinheiro da holding descendo pela cadeia de controle; a CEO só pede a compra com o preço perto do teto.
- 🔧 O valor da holding é o caixa em toda entrada do livro; a história que multiplica o valor da empresa não vale para a holding (achado da auditoria).
- 📊 **No túnel** (10.000 vidas): a dupla em 53 vidas e 532 anos, 175 negócios comprados, 32 vendidos, 9 pedidos aprovados e 66 negados. Estado, contas e dívidas sem problema; nenhuma história morta. Saturação V5 52,4%, assinaturas 904, toques 483,7.

## 📋 A dupla do valor aloca de verdade · As CEOs pedem, ela banca, compra na baixa e aplica o caixa · 15/11/2026

> [!NOTE]
> O dono testou a dupla e viu que ela só barrava: as CEOs não expandiam nem pediam nada, e o caixa da holding e das subsidiárias parava (12/11).

- 📋 **As CEOs pedem, a dupla banca** (`valor.ts › pedirADupla`): a obra, a filial e a compra são pedidas com o retorno esperado; a dupla aprova o que paga 10% (12% lá fora; a compra até 85% do justo) e manda o dinheiro da holding.
- 📉 **Comprar na baixa**: com caixa livre, a dupla põe dinheiro num negócio novo de um setor com o preço a 85% do normal ou menos.
- 💼 **O caixa aplicado**: o caixa livre da holding rende o mercado do ano (25% em ações no normal, 60% na recessão ou na crise; o resto no Tesouro).
- 📊 582 testes (sete da dupla), auditoria sem problema, túnel com as contas fechando; telas 58 de 58. Os robôs não criam holding: o túnel não mudou.

## 🧓 A dupla do valor · Investimento em valor na holding, acima das diretorias · 12/11/2026

> [!NOTE]
> O dono pediu para contratar dois investidores famosos como CEOs, com a filosofia do investimento em valor em toda a holding, acima da mesa diretora e das CEOs, e todos se reportando a eles antes (12/11). Os personagens do jogo são fictícios pela regra do dono; a dupla tem nomes originais.

- 🧓 **A dupla do valor** (`valor.ts`): a holding contrata Augusto Prudente e Benedito Lacerda por 0,2% do grupo ao ano. Eles decidem antes das diretorias: o caixa acima de três meses de custos sobe, o dinheiro vai para quem devolve 15% ou mais, a dívida é quitada, o negócio de três anos que perde mais de 5% do valor é vendido.
- 📋 **As diretorias se reportam a eles**: sem crédito, a obra só com 10% de retorno, a filial só com 12%, a compra só até 85% do justo; os vetos entram na linha do tempo.
- 🔢 O botão de mover caixa pede o valor quando nada foi digitado.
- 📊 **No túnel** (10.000 vidas): o mesmo da atualização anterior (os robôs não criam holding); o estado conferido em todos os anos, sem um problema. A dupla tem quatro testes. Telas: 58 de 58.

## 🏗️ A diretoria com poder · Constrói, abre filial e compra a concorrente sozinha · 12/11/2026

> [!NOTE]
> O dono pediu mais autoridade e liberdade para a CEO e a diretoria: construir fábricas, filiais, lojas e escritórios e comprar concorrente por conta própria, começando com autonomia total (12/11).

- 🔓 **Carta branca de saída** para toda empresa do grupo, menos a de perto e a holding.
- 🏗️ **A unidade nova** do setor, na cidade mais barata, do tamanho da fila de pedidos; **a filial lá fora** quando a empresa passa de R$ 100 milhões; **a compra da concorrente inteira** quando ela está barata e o Cade não barra. Sempre com o caixa da empresa, e assinado pela CEO na linha do tempo.
- 🤝 A diretoria não dilui sócia: o aporte de uma subsidiária com sócia e a concorrente que tem sócia ficam para quem joga.
- 📊 **No túnel** (10.000 vidas): o estado conferido em todos os anos, sem um problema; as contas e as dívidas fecharam em todas as entradas; nenhuma história morta. As diretorias construíram 5.618 unidades, abriram 83 filiais e compraram 51 concorrentes. Saturação V5 52,8%, assinaturas 905, porquê à vista 42,8%, toques 483,2, save mediano 531 KB (o maior, 1.348 KB). Telas: 58 de 58.

## 💸 O comando claro · Mover caixa, CEOs com carta branca e botões que explicam · 12/11/2026

> [!NOTE]
> O dono pediu que os botões de controle da empresa, das subsidiárias e da holding digam o que fazem, mais autonomia para os CEOs das subsidiárias e o poder de mover caixa em qualquer valor da holding para a conta dele e para as subsidiárias (12/11).

- 💸 **Mover caixa em qualquer valor** (`transferirCaixa`): da empresa que é sua direto para a sua conta, da controladora para a controlada e de volta, no valor digitado ou pelos atalhos; os sócios recebem a parte deles, e o valor da holding continua igual ao caixa.
- 🧑‍💼 **Os CEOs das subsidiárias**: cada empresa do grupo que não é a de perto tem CEO com nome, que assina as decisões; a **carta branca** (o quinto nível de autonomia) cuida também do caixa; a subsidiária nova já nasce com o dia a dia delegado.
- 📖 **Cada botão diz o que faz**: uma frase embaixo de cada botão da estrutura e de cada escolha do negócio, da autonomia e do mandato.
- ✍️ A empresa da família leva "a" (a Ribeiro Rodrigues Participações).
- 📊 **No túnel** (10.000 vidas): o estado conferido em todos os anos, sem um problema; as contas e as dívidas fecharam em todas as entradas; nenhuma história morta. As diretorias decidiram em 9.461 anos (eram 9.283). Saturação V5 52,7%, assinaturas 906, porquê à vista 42,7%, toques 483,0, save mediano 530 KB. Telas: 58 de 58.

## 🧭 O mundo à vista · O seu lugar no país, para todo jogador · 12/11/2026

> [!NOTE]
> O dono achou o grupo no mundo pouco perceptível ("quero que seja perceptível para qualquer player") e pediu que a simulação evoluísse sem ele (12/11).

- 🧭 **O lugar no país** (`lugar.ts`): a faixa da riqueza de quem joga (e da família, na juventude) na distribuição do Brasil real, que anda com o PIB por pessoa e com o Gini do país do jogo. A primeira linha da vida diz onde a família está; a partir dos 18, a faixa nova, a queda com causa e a volta viram linhas com o porquê; entrar no 1% e acima é marco dourado. A folha Dinheiro mostra o lugar; o cartão conta do berço ao fim.
- 🏭 **Os marcos do grupo na linha do tempo**: os funcionários (mil, dez mil, cem mil, um milhão), a fatia do setor no Brasil (um real de cada mil e um de cada cem), a filial com gente lá fora e a lista das 10 maiores empresas do país, cada um uma vez, com a decisão que mais fez o grupo.
- 🎭 **Dez histórias novas** que o lugar e o tamanho destravam (`93-lugar.json`) e onze epitáfios.
- 🎓 A bolsa na faculdade pesa mais: estava a um passo de nunca aparecer.

**Segunda parte, no mesmo dia: os grandes do país vivem (I-173, I-174).**

- 🏃 As 10 maiores empresas e os 10 mais ricos andam com o preço do setor deles, e o i-ésimo mais rico é dono da i-ésima; quando o primeiro lugar troca por 15% ou mais, o país conta quem passou quem, com o setor que fez a troca (no máximo uma vez a cada seis anos). Três histórias falam deles pelo nome.
- 🔎 As 42 histórias sorteadas que quase nunca apareciam pesam o triplo, e o túnel mostra a contagem das 20 que menos aparecem: quatro histórias antigas morreram por acaso nas rodadas desta missão.
- 👪 O sobrinho que herda tem pais de uma geração antes, sempre (a auditoria achou um pai de 12 anos).
- 📊 **No túnel** (10.000 vidas): o estado conferido em todos os anos, sem um problema; as contas e as dívidas fecharam em todas as entradas; nenhuma história morta. 71,0% das vidas têm alguma linha do lugar ou do grupo além do nascimento (1,56 por vida); o primeiro lugar entre os grandes trocou 1,73 vez por vida. Saturação V5 52,7%, assinaturas 906, porquê à vista 42,7%, toques 483,1, save mediano 529 KB (o maior, 1.115 KB). Telas: 58 de 58.

## 🌍 O grupo no mundo · Filiais em cada país e os mais ricos · 11/11/2026

> [!NOTE]
> O dono pediu filiais em cada país, a fatia de mercado de cada país em cada setor e no mundo, os funcionários do grupo inteiro, a riqueza da empresa diante do planeta e a posição dele entre os 10 mais ricos do país e das maiores empresas (11/11).

- 🌍 **A filial lá fora** (`mundo-das-empresas.ts`): uma subsidiária com país, que vende no mercado de lá (o tamanho de cada país é a razão do PIB dele para o do Brasil), cresce com o ciclo de lá, paga o imposto de lá, recebe e paga com o país de contraparte, ganha com o dólar alto e tem as unidades nas cidades de lá. Sob sanção, a clientela cai e o dividendo fica retido; abrir pede a relação de 30 ou mais.
- 🗺️ **O grupo no mundo**: os funcionários por país, a fatia do grupo em cada setor (em cada país e no mundo) e o peso diante do PIB do Brasil e do planeta (umas 50 vezes o Brasil), na estrutura do grupo.
- 🏆 **Os mais ricos e as maiores**: as 10 maiores fortunas e as 10 maiores empresas do país (fictícias, as mesmas na vida inteira, do tamanho do país), com você e as suas no lugar em que estão.
- 📊 **No túnel** (10.000 vidas): o estado conferido em todos os anos, sem um problema; as contas e as dívidas fecharam em todas as entradas; nenhuma história morta; 55 filiais lá fora. Saturação V5 52,7%, assinaturas 906, porquê à vista 41,8%, toques 483,1, save mediano 534 KB (o maior da amostra, 1.465 KB, passou de 1 MB nesta rodada). Telas: 58 de 58 critérios.

## 🏭 Capitalismo vivo · O grupo de empresas vira uma economia · 11/11/2026

> [!NOTE]
> O dono pediu que o sistema empresarial vire uma economia corporativa viva: pessoas jurídicas de verdade, holdings, subsidiárias, unidades, produtos, concorrentes que são empresas, mídia, poder de mercado e regulação, conselhos com autonomia, e a ligação com o PIB (11/11). A ordem foi a pedida, e cada pedido tem um teste (`docs/decisoes.md › A missão Capitalismo vivo`).

- 🏛️ **A empresa é pessoa jurídica** (`societario.ts`, `grupo.ts`): número permanente, dona (você, outra empresa, uma pessoa ou o mercado) e sócia; a holding não opera, vive dos dividendos e paga a estrutura; a subsidiária nasce com capital do caixa da controladora, recebe aporte e pode ser vendida em parte ou inteira (a vendida continua viva fora do grupo). Nenhum ciclo, as partes até 100%, sem dupla contagem no patrimônio. O grupo vai a 12 empresas.
- 🏭 **As unidades** (`unidades.ts`): a fábrica, a loja, a clínica, o laboratório e o centro de distribuição são estabelecimentos da empresa, não empresas; a capacidade é a soma das que produzem; a cidade pesa no salário e no aluguel e no desemprego dela; construir, fechar, vender funcionando e transferir entre empresas do grupo.
- 🥊 **As concorrentes de verdade** (`concorrentes.ts`): nos setores do grupo, a concorrente é uma empresa com dono, caixa, unidades e clientela, que roda o mesmo negócio, decide sozinha e reage a você (o marketing e o P&D, a guerra de preços, a concorrente nova que o lucro chama, a quebra). As partes do mercado somam 100% com o resto (os importados e os pequenos).
- 🤝 **Comprar não é fundir**: a compra leva o controle (51%, 80% ou 100%), e a comprada continua de pé, com o nome, as unidades, a marca e a clientela; o antigo dono fica com o resto como sócio. A subsidiária quebra sozinha, sem levar o grupo.
- 📈 **O PIB pelo valor adicionado** (`demonstracoes.ts`): o grupo pesa no PIB pelo que vende menos o que compra de outras empresas, e o que adiciona a mais puxa o crescimento. A demonstração consolidada tira o que uma empresa do grupo pagou a outra e separa a parte dos outros sócios.
- 📺 **A mídia vende audiência**: a empresa de cultura e internet do grupo recebe a campanha das irmãs, de caixa para caixa; quem anuncia só nela guarda o dinheiro no grupo e alcança só a audiência dela.
- 📦 **O produto envelhece**: depois de oito anos a geração perde qualidade, e lançar a nova custa do caixa.
- 🧑‍⚖️ **O conselho e o Cade** (`governanca.ts`): cada empresa pode ter o dia a dia tocado pelo conselho, no mandato conservador ou arrojado, e o que ele decide vai para a linha do tempo; a compra que concentra o mercado passa pelo Cade (livre, aprovada, com a venda de uma unidade ou barrada).
- 📱 **A folha do grupo em camadas** (`src/ui/Grupo.tsx`): a estrutura (quem é dona de quem, a consolidada, o PIB) e, em cada empresa, as unidades, o mercado, o produto e a mídia, e quem decide.
- 📊 **No túnel** (10.000 vidas): o estado conferido em todos os anos, sem um problema; o dinheiro fechou nas 4,15 milhões de entradas e as dívidas nas 4,77 milhões; nenhuma história morta (`subsidiaria_esquecida` e `conglomerado_com_desconto` passaram a ler as subsidiárias do grupo inteiro); 63,7% das vidas com empresa tiveram concorrente de verdade, 967 concorrentes quebraram, 1.560 compras preservaram a comprada, os conselhos decidiram em 9.098 anos e o maior grupo chegou a 0,52% do PIB. Saturação V5 52,8% (53,0%), assinaturas 906 (904), porquê à vista 41,8% (41,7%), patrimônio mediano da cautelosa R$ 25 milhões (26), toques 483,0 (480,3; teto 480), save mediano 535 KB (505) e máximo 863 KB (779). Telas: 58 de 58 critérios.

## 🛡️ Ascensão AAA · A simulação conferida e o Android cuidado · 10/11/2026

> [!NOTE]
> O dono pediu uma atualização grande, com prioridade para a experiência no Android e para a simulação causal, medida pela qualidade e não pelo tamanho do código (10/11). Primeiro veio a investigação; cada mudança tem a linha de base e a medida depois em `docs/decisoes.md`.

- 🔎 **A auditoria da simulação** (`npm run auditoria`, `src/motor/invariantes.ts`): o estado inteiro conferido depois de cada ano, em dinastias; o túnel passou a conferir os invariantes em toda vida e trava se achar problema. Na investigação, 5.613 vidas sem um erro de conta.
- 🧬 **O tempo das marcas pelo calendário** (`campos.ts › anosDaMarca`): na vida de quem herda, a marca herdada contava o tempo pela idade de quem morreu; 169 de 345 velórios de herdeiros vinham com 2 anos ou mais de atraso, e agora nenhum.
- 👪 **A família de quem herda** (`herdeiro.ts`, `pessoas.ts`, `origem.ts`): os pais do par e do amigo que herdam nascem uma geração antes; quem se separou do outro pai deixa o ex no lugar dele (e não um pai inventado, morto antes do irmão mais novo); o par de quem é adulto é adulto; o amigo de infância não nasce depois de quem joga.
- 🏪 **O mercado tem tamanho para todo ganho** (`negocio.ts › somarDemanda`, `espacoNoMercado`): a compra, a fusão, o contrato e a clientela da rival cabem no que sobra do mercado do setor, somando as empresas de quem joga; a folha não mostra mais 141% do mercado.
- 💔 **A viuvez de quem é** (`campos.ts › sozinho`): `pai_namorando_de_novo` e `mae_quer_morar_junto` liam a viuvez de quem joga; passam a ler a pessoa.
- 📖 **O evento se lê inteiro** (`Palco.tsx`, `estilo.css`): a história cede antes de o texto do evento rolar; com a letra 1,45, os eventos cortados caíram de 56% para 21%, e nunca com a história ainda na tela.
- 🧒 **A infância sem noticiário** (`formato.ts › naLinhaDoTempo`): até os 12, a notícia do país fica no livro e fora da linha do tempo.
- 🛟 **O jogo não cai** (`Fronteira.tsx`, `salvar.ts`, `App.tsx`): a tela de recuperação, o erro do motor que avisa, o save que libera espaço e avisa, e a cópia de segurança que só troca depois de o jogo desenhar.
- ⚡ **Abrir e tocar mais rápido**: as entradas antigas só são desenhadas perto da tela (abrir uma vida de 75 anos: −22% com a CPU 4× mais lenta).
- 📳 **O toque que se sente** (`vibrar.ts`, `Cabecalho.tsx`, `CartaoVida.tsx`): a vibração curta com chave no menu, o pulso do número que muda e a morte que chega antes do resto do cartão.
- 📱 **A casca do Android** (`android/`, `scripts/icones.ts`): o ícone, a abertura e a janela no noite e ouro; o workflow confere o APK e, no disparo manual, joga num Android emulado (`scripts/android-emulador.sh`).
- 📏 **A régua da tela** passou de 52 para 58 critérios (a leitura do evento e as falhas tratadas).
- 📊 **No túnel** (10.000 vidas): o estado conferido depois de cada um dos 778.947 anos, sem um problema; o dinheiro fechou nas 4,14 milhões de entradas e as dívidas nas 4,74 milhões; nenhuma história morta (`quem_manda_se_voce_faltar` ganhou o peso 4 da irmã, `tudo_pela_sua_mesa`); saturação V5 53,0% (53,2%), assinaturas 904 (903), porquê à vista 41,7% (41,8%), patrimônio mediano R$ 3,6 milhões (3,7), toques 480,3 (478,6; teto 480). Telas: 58 de 58 critérios.

## 🧬 S3 · O sonho que passa adiante · 07/11/2026

> [!NOTE]
> O dono pediu a próxima volta do loop (07/11) e, no meio da construção: "tem que ser divertida e legal e perceptível!".

- ✦ **O caminho do sonho à vista** (`projetos.ts › anunciarEtapas`): cada etapa nova de qualquer sonho vira uma linha na linha do tempo, com o começo do sonho de causa ("2 de 3 etapas do sonho"; na última, "agora falta só ele").
- 🧬 **O sonho passa adiante** (`herdeiro.ts`): quem morre com um sonho de pé deixa esse sonho para quem herda; o que não veio pode ser contado a um filho em vida (o efeito `passarSonho` e o campo `sonho` da pessoa), e o filho aparece com o sonho nas mãos.
- 📁 **A pasta do sonho** (`a_pasta_do_sonho`): no primeiro ano, quem herda acha as anotações de quem veio antes; quatro jeitos de recebê-la, um deles a gaveta (o efeito `largarSonhoHerdado`).
- 🪪 **De quem era:** a folha Planos, o fim do sonho e o cartão da vida dizem de quem era o sonho herdado.
- 🤖 **A régua dos dilemas** conta passar e largar o sonho como consequências próprias.
- 🗣️ **A dívida de quem é casado vai direto ao par** (o peso `aoAlvo` no tema do segredo): a revelação da dívida morria no túnel.
- 📊 **No túnel** (10.000 vidas): 48,4% das gerações herdeiras começaram com o sonho de quem veio antes, e 44 o realizaram; o porquê à vista foi de 38,6% para 41,8% dos acontecimentos; as contas fecham nas 4,13 milhões de entradas, e nenhuma estratégia domina; nenhuma história morta; saturação V5 53,2% e V20 87,1%; 903 histórias por 1.000 vidas; toques 478,6.

---

## 🌅 S2 · O segundo ato · 04/11/2026

> [!NOTE]
> O dono leu o projeto e mandou seguir (04/11): a segunda volta do loop da qualidade de jogo.

- 🌅 **O dia do sonho** (`o_dia_do_sonho_<id>`, pela agenda, com a conquista de causa): o estádio cheio, os cem milhões, a posse, a foto da família inteira e as bodas de prata, cada um com três jeitos de viver o topo; a promessa grande demais da posse é cobrada no ano seguinte.
- ❓ **O "e agora?" e "o sonho que ficou"** (`projetos.ts › terminar`): um ano depois do fim de qualquer sonho, a vida pergunta o que vem depois; as perguntas são repetíveis e oferecem os sonhos da segunda metade, cada um bloqueado com o motivo quando não faz sentido.
- 🌍 **Quatro sonhos da segunda metade** (`mundo.json › projetos`): a fortuna (R$ 50 milhões), o lugar no mundo (o sítio, a casa de praia ou a fazenda), a volta ao mundo e ver os netos crescerem, com nove cenas.
- 🎂 **A pergunta dos 50** (`a_crise_dos_cinquenta`): para quem chega lá sem sonho de pé.
- 🃏 **O cartão conta os dois atos**, com a escolha do dia do sonho na linha do sonho realizado.
- 🤖 **Os robôs:** quem sonha com o lugar no mundo compra o maior que cabe no bolso; quem sonha com o palco tenta a vaga a cada dois anos. Começar um sonho conta como consequência própria na régua dos dilemas.
- 📊 **No túnel** (10.000 vidas): os anos dos 50 em diante com um sonho de pé foram de 30% para 51,9%; o dia do sonho chegou em 98,4% dos sonhos realizados; 87,6% dos sonhos que acabaram chegaram à pergunta do que vem depois; os realizados foram de 11,3% para 19,5% dos que acabaram; as contas fecham nas 4,10 milhões de entradas, e nenhuma estratégia domina; nenhuma história morta; saturação V5 53,1% e V20 87,2%; 903 histórias por 1.000 vidas; toques 478,9; a oferta hostil caiu para 0,07% das vidas, abaixo do portão de 0,1%.

---

## ✦ S1 · O sonho · 03/11/2026

> [!NOTE]
> O pedido do dono (03/11): um loop de atualizações com foco total na qualidade de jogo, porque "o player busca o Trajetória para viver nele o que de fato quer viver".

- ✦ **O sonho dos 15 anos** (o marco `o_que_voce_quer_da_vida`): virar estrela, construir um império, governar o país, ou ainda não sei. Com o namoro, o do amor (`o_que_voce_quer_do_amor`): a casa cheia ou um amor para a vida toda.
- 🗺️ **O sonho é um plano** (`mundo.json › projetos`, `"sonho": true`; o efeito `sonhar`): as etapas são o estado (a fama até 60, a empresa até R$ 100 milhões, o cargo até o Planalto, três filhos, 25 anos de casado), o prazo vai de 30 a 40 anos, e a folha Planos marca o sonho com ✦.
- 🎬 **Quinze cenas** (`58-sonhos.json`), três por sonho, em pontos diferentes do caminho; a primeira da estrela é a porta (o microfone do bar, a câmera, a várzea com o olheiro, o teatro), e cada uma abre uma carreira de holofote.
- 💪 **A garra do sonho:** quem sonha em virar estrela sobe com o dobro da chance numa carreira de holofote (`regras.ts › GARRA_DO_SONHO`).
- 🏆 **O fim que se conta:** o sonho realizado é um marco dourado na linha do tempo, e o cartão da vida diz como cada sonho terminou (`virada.ts › sonhosDaVida`).
- 🤖 **Os robôs que sonham vão atrás do sonho:** a vaga de holofote, a eleição com chance menor, a empresa aberta.
- 🪪 **Os sonhos têm vaga própria** (dois de pé, à parte dos três planos), e o marco do sonho não toma a vaga de um ponto de virada: o cartão já conta o sonho na linha própria.
- 📏 **A régua do caminho** conta a escolha de cada ponto de virada e o arco do sonho, e mostra o caminho sem o arco, comparável com as versões de antes.
- 🏠 **A casa dos pais cabe na tela** com a letra 1,5: o texto, uma opção e os motivos dos bloqueios ficaram mais curtos (a régua da tela achou a última opção fora da tela aos 42 anos de uma das vidas de teste), e a régua passa a mostrar o começo do texto do evento quando esse critério falha. Os 52 critérios passam.
- 📊 **No túnel** (10.000 vidas): 91,0% das vidas que chegam aos 20 sonham; dos 10.850 sonhos que acabaram, 11,3% se realizaram (a casa cheia 534, o amor para a vida toda 323, a estrela 302, o império 41, o país 31); as contas fecham nas 4,10 milhões de entradas, e nenhuma estratégia domina; saturação V5 52,6% e V20 87,0%; 903 histórias por 1.000 vidas; toques 479,2; caminho 792 por 1.000 vidas (572 sem o arco do sonho, contra 650 do H7 na mesma régua) e destino 569; a oferta hostil caiu para 0,09% das vidas, abaixo do portão de 0,1%.

---

## 📈 H7 · A bolsa de verdade · 03/11/2026

> [!NOTE]
> O pedido do dono (03/11): a próxima atualização de capitalismo (o passo combinado no fim do H6).

- 📈 **Emitir ações** (`emitir`): a rodada de 15% na bolsa; o dinheiro vai para o caixa, e a parte de quem joga encolhe.
- 🔁 **Recomprar a maioria** (`recomprar`): o que falta para 51%, com 10% de prêmio a quem vende.
- 🦈 **A oferta hostil** (`opa`): a concorrente pela bolsa, sem pedir ao dono, com 35% de prêmio; a chance pelos acionistas, pela influência de negócios e pela garra do dono; a que falha custa 5% e fortalece a rival.
- 🛡️ **A oferta contra quem joga:** sem a maioria, a dona da concorrente ou um fundo de fora pode comprar o controle (pela agenda, com a diluição de causa); recomprar, vender com prêmio ou brigar no conselho.
- 🤖 **Os robôs:** a arriscada emite antes de pegar crédito e vai pela oferta hostil; a cautelosa recompra a maioria.
- 📊 **No túnel** (10.000 vidas): as contas fecham em 4,10 milhões de entradas; a oferta hostil em 0,11% das vidas, passando em 61% das 23; a oferta contra quem perdeu a maioria em 0,23% (os robôs brigam no conselho); a emissão em 0,43%; bilionário feito 0,38%; quebram 25,7% de quem abre empresa; saturação V5 52,3% e V20 87,2%; 901 histórias por 1.000 vidas; toques 477,1.

---

## 🧑‍💼 H6 · O capitalismo com rosto · 02/11/2026

> [!NOTE]
> O pedido do dono (02/11): continuar o foco no capitalismo, cada atualização melhor que a anterior.

- 🧑‍💼 **A rival tem nome e dono** (o papel `rival`): o traço dele dá a garra na briga (`negocio.ts › garraDaRival`), a guerra de preços o magoa, e ele sai quando a empresa acaba, muda de setor, chega concorrente nova ou dois anos depois da quebra.
- 💔 **O rival que você conhece:** na concorrente nova, um ex ou um amigo magoado pode ser o dono, a mesma pessoa (`pessoas.ts › levarParaAEmpresa`).
- 🤝 **Comprar a concorrente é pedir ao dono** (o pedido `aceitar`, com o porquê); quem vende pode virar o gestor.
- 🗂️ **O gestor que propõe** (o papel `gestor`, `diretoria.ts`): chega com a empresa de R$ 10 milhões e propõe a jogada do ano pelo jeito do traço (a heurística dos robôs), com o número que a justifica; o ano seguinte confere, e sem confiança ele vai para a concorrência.
- 🎭 **Oito histórias** (a proposta, a trégua e o cartel que vaza, a oferta pela empresa, o gerente roubado, o processo da marca, o dono quebrado, a festa) e a folha Dinheiro com a rival, o diretor e como o dono está para vender.
- 📊 **No túnel** (10.000 vidas): as contas fecham em 4,10 milhões de entradas; a rival pelo nome em 100% de quem abre empresa, e o rival que já era da vida em 2,6%; o gestor em 19,2%, com 51% das 1.982 propostas seguidas e sem dominar (R$ 41 milhões contra R$ 42 milhões); bilionário feito 0,40%; quebram 25,6% de quem abre empresa; saturação V5 52,3% e V20 87,2%; 901 histórias por 1.000 vidas; toques 476,9.

---

## 🌐 ★ · A influência que importa · 02/11/2026

> [!NOTE]
> O pedido do dono (02/11): o sistema de influência no centro, com as esferas pessoal, política e de negócios, que quem joga sinta que importa, e conquistas baseadas nela.

- 🌐 **Três esferas** (`influencia.ts`), tiradas do estado, sem número novo: a pessoal (6 por laço forte e 0,7 da fama), a política (o poder do cargo, 0,3 da popularidade, o lobby, a mídia própria e a linhagem) e a de negócios (o tamanho da maior empresa, o truste e as empresas a mais).
- ⚙️ **Cada uma muda uma decisão:** a vaga, a eleição e o lobby, o crédito da empresa e o preço da concorrente.
- 🏅 **Nove conquistas**, três por esfera (40, 70 e 90), uma vez só: em dourado na linha do tempo, no epitáfio e no cartão da vida, com três histórias que elas abrem (o bairro pede a sua opinião, os partidos batem na porta, os conselhos te chamam). Em 500 vidas dos robôs, o primeiro degrau vem em 28% a 33% (6% no de negócios), o segundo em 1% a 3%, e o terceiro é raro (até 0,4%).
- 🧾 **A folha Carreira** com a influência, a fama, as três esferas e a conquista que está perto.
- 📊 **No túnel** (10.000 vidas, com o H5 junto): as contas fecham em 4,10 milhões de entradas; bilionário feito 0,51%; quebram 24,7% de quem abre empresa; saturação V5 52,6% e V20 86,9%; 904 histórias por 1.000 vidas; toques 479,2.

---

## 🔗 H5 · O capitalismo integrado · 02/11/2026

> [!NOTE]
> O pedido do dono (02/11): o núcleo da nova grande atualização, o simulador de capitalismo.

- 🔗 **A cadeia de fornecimento** (`mundo.json › setores`: `insumo` e `parteDoInsumo`): cada setor compra de outro, e o preço do setor fornecedor entra no custo.
- 🏭 **A integração vertical:** com empresa no setor fornecedor, quem joga compra a preço de custo e fica fora do ciclo de lá.
- 👷 **A mão de obra:** a folha sobe 3% por ponto de desemprego abaixo do natural, e a falta de gente vira história.
- 🏛️ **O imposto pela política de impostos** de quem governa (de 0,8 a 1,25 vezes) e **o lobby** (2% do valor): pode baixar os impostos de um governo que não é o de quem joga, uma vez, com o lobby de causa e o risco do escândalo.
- 📊 Medido junto com o bloco ★, publicado na mesma atualização.

---

## 🛒 H4 · Comprar no tempo certo · 02/11/2026

> [!NOTE]
> O pedido do dono (02/11): mais melhorias para a empresa.

- 🔮 **A previsão do setor:** a folha mostra para onde o preço do setor vai no ano que vem, pela obra em andamento (o indicador antecedente do ciclo).
- 📊 **A fatia do mercado** da empresa, na folha.
- 🛒 **A concorrente pelo preço do dia** (o preço do setor vezes a força dela): barata na sobra e quando está fraca, cara na alta; o negócio entra pelo preço justo, e a concorrente perde 15 pontos. A arriscada só compra pelo justo ou abaixo.
- 📊 **No túnel** (10.000 vidas): as contas fecham em 4,09 milhões de entradas; bilionário feito 0,69%; quebram 26,6% de quem abre empresa; saturação V5 52,6% e V20 87,4%; 906 histórias por 1.000 vidas; toques 477,2.

---

## 🌀 H3 · Os mercados de cada setor · 02/11/2026

> [!NOTE]
> O pedido do dono (02/11): a simulação da empresa ainda melhor, "como um pós-doc faria".

- 🌀 **A teia de aranha** (`negocio.ts › anoDosSetores`): cada setor é uma entidade com a oferta relativa e a obra em andamento; o preço sai da oferta (elasticidade 1,5), e a onda de obras responde ao preço com inércia, com ciclos de uns oito anos.
- 💵 **O preço do setor** entra na receita de toda empresa dele e no custo da obra (comprar na baixa).
- 🥊 **A sobra tira a concorrente fraca e aperta o emprego** de quem trabalha no setor (quem joga e a família); a falta chama concorrente nova.
- 📖 **Três histórias** (o setor aquecido, o que afundou, o ramo em crise), e as folhas Dinheiro e País com o setor.
- 📊 **No túnel** (10.000 vidas): as contas fecham em 4,09 milhões de entradas; bilionário feito 0,74%; quebram 26,0% de quem abre empresa; saturação V5 52,3% e V20 87,6%; 905 histórias por 1.000 vidas; toques 477,8.

---

## 🥊 H2 · A concorrência e o banco da empresa · 02/11/2026

> [!NOTE]
> O pedido do dono (02/11): a simulação da empresa "10× melhor".

- 🥊 **A concorrente que reage** (`negocio.ts`): a demanda cresce pela atratividade de quem joga menos a força da concorrente; ela corre atrás de quem atrai muito mais, entra na guerra de preços contra quem cobra o popular, chega nova quando o lucro passa de 18% das vendas e quebra quando perde a briga (a clientela vem junto), com a decisão de preço de causa.
- 🏦 **O banco da empresa:** crédito até duas vezes o lucro mais 30% da estrutura, com dinheiro novo; o juro real da Selic sai antes do imposto, e 10% da dívida sai por ano; a dívida sai do valor.
- 📖 **Quatro histórias do mercado** e a folha Dinheiro com a disputa, a dívida e o limite do banco.
- 📊 **No túnel** (10.000 vidas): as contas fecham em 4,09 milhões de entradas; bilionário feito 0,79%; quebram 25,2% de quem abre empresa; saturação V5 52,4% e V20 87,6%; 908 histórias por 1.000 vidas; toques 477,2.

---

## 💵 $ · O dinheiro existe · 02/11/2026

> [!NOTE]
> O pedido do dono (02/11): que cada real exista de fato, com emissão monetária de fato, e que o dinheiro tenha de onde vir e para onde ir.

- 🏦 **As contas do país** (`moeda.ts`): as empresas e as famílias, os bancos, o governo, o Banco Central e lá fora são entidades com saldo. Todo dinheiro que vem de fora da vida sai de uma delas, no mesmo lançamento, e a soma de todo o dinheiro do mundo é zero (o túnel trava o contrário, entrada por entrada e no fim de cada vida).
- 🖨️ **O dinheiro nasce e morre:** o crédito dos bancos cria dinheiro, e o empréstimo que volta o destrói; o Banco Central emite para o governo ou enxuga, pela nova política da moeda (contida, regular, impressora); a inflação come o dinheiro de todo mundo e vai para quem emitiu.
- 🔥 **O dinheiro que sobra vira inflação** e aquece o crescimento do ano seguinte; o crédito desfaz metade do excesso por ano. No A/B: contida 3,5% de inflação, regular 4,9%, impressora 9,2%.
- 📖 **Três histórias do dinheiro** e a folha País com o dinheiro circulando, a emissão do ano e o que a inflação levou.
- 📊 **No túnel** (10.000 vidas): o dinheiro fecha nas 4,09 milhões de entradas, e a soma do mundo dá zero no fim de toda vida; saturação V5 52,1% e V20 87,6%; 911 histórias por 1.000 vidas; toques 478,2; CPU 130 ms por vida (eram 124).

---

## 🏭 H · A empresa de verdade · 01/11/2026

> [!NOTE]
> O pedido do dono (01/11): um simulador de negócios de verdade, com caixa, produto, mercado, e decisões que mexem na economia, nos personagens e na política.

- 💰 **O negócio** (`negocio.ts`): caixa com contraparte, clientela, estrutura com um ano de obra, preço, salário, qualidade, marca, marketing, P&D, imposto de 25% do lucro, dividendos tirados do lucro e o valor pelos fundamentos (na bolsa, com o humor do mercado).
- 📉 **A quebra por causa:** dois anos seguidos no prejuízo, com o caixa que não pagou as contas no segundo; a folha avisa no primeiro. Quebram 22,8% de quem abre empresa (eram 29%, por sorteio).
- 🌍 **O mundo reage:** os empregos no desemprego da cidade, o imposto na dívida do país, o dólar do ano no caixa, a sanção que fecha a exportação com a causa, a fama na marca; a mídia própria vende publicidade e dá influência, e o aluguel sente a vacância.
- 📖 **15 histórias do negócio**, e o valor que as antigas mexiam agora passa pelo caixa e pela estrutura; pôr dinheiro do bolso é um aporte de verdade.
- 📊 **No túnel** (10.000 vidas): as contas fecham em 4,09 milhões de entradas; bilionário feito 0,59% (era 0,81%); saturação V5 52,5% e V20 87,7%; 909 histórias por 1.000 vidas (eram 913); toques 478,6 (eram 464); CPU 124 ms por vida (eram 125).

---

## 🌱 Ω · Vidas que contam uma história · 01/11/2026

> [!NOTE]
> O pedido do dono (26/10): "faça o que for preciso e só atualize o jogo quando voltar com algo que de fato se compare com um jogo muito bem construído… me surpreenda, esse jogo está muito repetitivo". A auditoria (`docs/auditoria-omega.md`) achou o limite nas pessoas, na voz delas e na falta de vontade e de segredo; o salto veio em seis camadas, e a `main` recebe todas juntas.

- 👥 **Ω1 · A rede** (`pessoas.ts`, `relacoes.ts`, `familia.ts`):
  - a pessoa tem identidade (um número e quem ocupou cada papel desde quando): o amor que vai embora vira ex (até três), continua vivendo e pode voltar; a memória e a opinião são da pessoa;
  - os irmãos nascem com a família (os mais novos nos primeiros anos) e vivem ao fundo (o casamento, os filhos, a mudança), como convite quando estão perto e como notícia quando estão longe;
  - o colega e o chefe chegam com o emprego e saem com ele; o chefe pesa na promoção e na demissão; até três amigos, o de infância e os da vida adulta;
  - o namoro sem casamento esfria, e quem joga decide: salvar, terminar ou deixar morrer.
- 🗣️ **Ω2 · A pessoa decide** (`decisao.ts`, `promissorias.ts`):
  - quando a resposta é de uma pessoa (`"teste": { "decide": … }`), ela decide pelo vínculo, pela confiança, pela mágoa, pelo traço, pelo que acha de você, pelo que você já deu e pediu, pelo dinheiro que tem e pela distância, e o desfecho diz o porquê, apontando a entrada que pesou;
  - o empréstimo entre pessoas é uma promissória: parcela, vencimento, atraso que magoa, calote que vira a pior lembrança e quitação que vira confiança;
  - os verbos sociais: dar uma força, pedir socorro, o cupido, a mudança.
- 🎯 **Ω3 · Os planos** (`projetos.ts`, a folha Planos): nove planos como conteúdo, com etapas que são o estado da vida, o que ajuda em cada uma, a meta e o prazo; o fim vai para a linha do tempo com o começo de causa, e o mundo apoia o plano de pé com histórias próprias.
- 🤫 **Ω4 · Os segredos** (`segredos.ts`, `59-segredos.json`):
  - o caso, a dívida escondida, a festa que era estudo e o esquema por fora: o alvo leva `escondido_<tema>` e quem sabe, `sabe_<tema>`;
  - todo ano, quem sabe pode contar pelos círculos (a família e o par; os amigos, o par e os irmãos; os ex e os amigos; o colega e o chefe), e quem fica sabendo perde confiança em você;
  - a notícia que chega ao alvo vira revelação no mesmo ano, com quem contou (`{fonte}`) e o porquê; a chantagem, a confissão e o desabafo; quem sabe pesa o segredo nas decisões.
- 📖 **Ω5 · Os capítulos e o caminho não tomado** (`capitulos.ts`, `caminho.ts`):
  - a peneira reconhece seis arcos no livro (o plano, o segredo que veio à tona, o amor que voltou, o calote, o favor devolvido, as pazes), que a linha do tempo e o cartão mostram;
  - a interface grava a vida como comandos; no cartão, "E se tivesse escolhido outra coisa?" refaz a vida igual até a escolha, troca a opção e deixa um robô com o jeito de quem joga seguir dali.
- 🌬️ **Ω6 · O ritmo e a medida:** depois de um ano pesado, as histórias leves ganham a vez; o túnel mede a variedade pelo caminho (as causas dos pontos de virada e os capítulos) e os elos de causa distintos.
- 🔧 **Defeitos corrigidos:** o plano "cuidar da saúde" era impossível (2 conquistas em 3.384 tentativas) e virou 66 em oito anos; o falso dilema do casamento dos outros; a conferência das promissórias que se compensam.

---

## 👑 Bloco F · O poder que passa · 26/10/2026

> [!NOTE]
> O primeiro bloco da segunda lista do dono (26/10): "não estou herdando o regime, a monarquia ou a soberania", "não consigo dar um golpe de Estado", "não consigo governar quando sou monarca, ditador ou soberano", "quando fundo o país, continuo governando o Brasil". A ordem começa pelo que existia e não funcionava.

- 👑 **A sucessão** (`sucessao.ts`):
  - quem herda a coroa do Brasil, o Regime ou a ilha (o filho, o par, o amigo ou o sobrinho: o testamento é a lei da sucessão) entra na fila (`principe`, `herdeiro_regime`, `herdeiro_ilha`), e o motor agenda a resposta para o primeiro ano da vida nova, ou para os 18 (até lá, a regência);
  - vale também em vida: quando o pai ou a mãe que reinava morre, a resposta vem no mesmo ano (ou aos 18), com a morte de causa;
  - `sucessao_coroa` e `sucessao_regime` viram storylets agendados pelo motor; o texto diz quem morreu ou que a regência acabou, e eles pedem a monarquia (ou o Regime) que ainda existe;
  - a ilha passa sozinha, no primeiro ano ou aos 18, com a dotação e a popularidade em pelo menos 55; quem tem outro cargo deixa a ilha com o conselho.
- 🏛️ **Sem interregno:** enquanto a resposta está marcada, quem governava continua, inclusive sob o Regime; quem abdica devolve o governo no ano seguinte.
- 🗳️ **Quem governa precisa do cargo:** quem deixou o cargo no meio do ano (foi reinar na ilha, caiu, renunciou) não decide mais pelo país, e o governo de transição aponta a entrada que mudou o cargo (antes dizia "com a morte de quem governava").
- ⚔️ **O poder que se toma** (`99-tomar-o-poder.json`, jogadas com `"folha": "poder"`):
  - ficar no poder: quem é presidente fecha o Congresso (popularidade contra 60) ou muda a Constituição para mais quatro anos (influência contra 70), ou cumpre o mandato;
  - tomar o poder: com influência 60 e sem cargo, liderar os quartéis (coronel ou general; influência contra 65) ou financiar os generais (R$ 20 bilhões; influência contra 75), ou recusar e contar tudo à imprensa;
  - restaurar a monarquia: com R$ 10 bilhões e fama 50, bancar o plebiscito (R$ 5 bilhões; popularidade contra 70);
  - dá certo: o cargo vitalício, o Regime ou a monarquia, e a marca `golpista` (com epitáfio); dá errado: o impeachment ou a cadeia.
- 🌐 **O mundo reage ao golpe:** sob o Regime, quem joga governa com a postura dele lá fora (a Celeste se aproxima, a Federação esfria), e a sanção aponta o golpe.
- 🔧 **Defeitos corrigidos:**
  - a coroa vai para quem herda, seja quem for (D-01); sob o Regime não há eleição geral (D-03); quem tem cargo não é demitido nem anda com o setor, a carreira para no cargo e fica para trás com a coroa ou o Regime (D-04);
  - a popularidade de quem nasce e de quem herda começa em 50 (começava em zero, e a greve tirava a ilha do herdeiro em poucos anos); a coroa aceita soma 10 pontos de imagem (somava 60) e o Regime assumido tira 5 (somava 45);
  - a eleição de verdade do Regime vira a Presidência, com mandato (deixava o cargo de chefe do Regime num país que vota);
  - a greve da ilha que acaba no churrasco devolve 15 pontos de popularidade, e fundar um país avisa que reinar lá é deixar o cargo daqui.
- 💰 **O resgate do país vira título:** "Salvar o país da crise" compra R$ 200 bilhões em títulos do Tesouro de 10 anos (`comprarTitulo` com `valor`), que ficam no patrimônio, pagam cupom e podem levar calote; o reembolso sorteado (`o_pais_te_paga`) saiu.
- 🖥️ **Na tela:** a seção "Tomar o poder" na folha Carreira e poder, com o teste e o preço de cada opção; o cartão do Poder mostra a sucessão marcada para os 18, e a seção da ilha diz que a coroa dela chega aos 18.
- 🤖 **Os robôs:** a cautelosa recusa o golpe, a arriscada tenta, a aleatória sorteia; quem é presidente só pensa nisso no fim do mandato.
- 📏 **O túnel:** 80 dinastias que nascem na família real ou no Regime, a resposta de cada sucessão e as jogadas do poder com o desfecho; dois portões novos (a coroa passa; o poder se toma e é aposta).

**Ainda não tem:** governar a ilha e a cidade fundadas (o imposto e as obras do próprio bolso: o bloco F2), o empréstimo aos bancos como contrato (o bloco I) e os países de verdade (pedem a decisão do dono).

## 🛡️ Bloco E · Defesa · 26/10/2026

> [!NOTE]
> O quinto e último bloco da ordem do dono (19/10): "sistemas de armamento e guerra". A guerra é um processo com custo, e cada notícia dela aponta a decisão que a levou até ali.

- 🛡️ **A política "Defesa"**, a oitava da folha País, em três níveis:
  - desmobilizada (−0,3 ponto do PIB no gasto), regular e reforçada (+0,5), no primário, como a saúde e a ciência;
  - armar-se preocupa os vizinhos (a relação com os países de fora anda +2, 0 e −3), e a farda dá um pouco de voto (−1, 0 e +1);
  - cada bloco tem o seu nível: a aliança da ordem e o Regime reforçam, a frente popular desmobiliza, o bloco liberal e o centrão ficam no regular.
- 🎖️ **A capacidade das Forças Armadas** (`pais.defesa`, de 0 a 100) anda 8% por ano para onde a política (±15) e a tecnologia (0,3 por ponto acima de 50) levam. A vaga e a promoção de quem é militar andam com a verba da defesa.
- ✈️ **Os sistemas de armamento** (`mundo.json › sistemas`): caças (0,6 ponto do PIB, +6, em 3 anos), submarino (0,8, +7, em 5), defesa antiaérea (0,3, +3, em 2) e satélite militar (0,4, +4, em 3, com tecnologia 55). Quem governa encomenda um por ano pela folha País, com confirmação: a dívida sobe na hora, e a entrega soma à capacidade, com a encomenda de causa. O que ainda não chegou quando quem governava morre entra na capacidade do país herdado.
- ⚔️ **A guerra** (`guerra.ts`, a etapa nova do ano, entre o mundo lá fora e o país):
  - começa com um país que sanciona o Brasil e anda frio (relação abaixo de 25): 5% ao ano, o dobro a cada 15 pontos de capacidade abaixo de 50, até 25%. A notícia aponta a decisão que esfriou a relação e, com o quartel abaixo de 45, a que o desmobilizou;
  - cada ano dela custa 1,2 ponto de crescimento (a perda se acumula), 2 de inflação, 2 pontos do PIB de gasto, 0,1 ponto da população e aprovação; no primeiro ano, o país se une;
  - acaba a partir do segundo ano (25% ao ano, 50% depois de um pedido de paz; no oitavo, de cansaço), em vitória, derrota (com 4 pontos do PIB de reparação) ou cessar-fogo (a sanção continua), pela capacidade daqui contra a força de lá. Depois, dez anos sem outra;
  - na guerra, a sanção do inimigo não acaba, e quem governa só pode pedir a paz a ele.
- 🕊️ **O pedido de paz:** um por ano, de quem governa; a relação com o outro lado sobe 5, e a notícia aponta o começo.
- 📖 **Conteúdo** (`59-defesa.json`):
  - a convocação (servir, pedir dispensa à junta ou sumir no interior) para quem tem de 18 a 30 anos, e a do filho nessa idade, no ano em que a guerra começa;
  - o racionamento, a fábrica de munição e o simulado de abrigo da escola, nos anos de guerra, com o inimigo no texto;
  - quem voltou (a marca `veterano`, com epitáfio) e a pergunta no churrasco, anos depois;
  - o desfile de Sete de Setembro com o quartel equipado e o quartel sem verba para quem é militar;
  - ninguém morre numa história de guerra: ela mata pela estatística do país.
- 🤖 **Os robôs:** a cautelosa no poder fica no regular, pede a paz assim que pode e, com ameaça à vista, encomenda o sistema mais barato; a arriscada reforça o quartel, encomenda caças e nunca pede a paz.
- 🧭 **Uma regra geral:** `decisaoQueDeixou` acha a decisão que deixou qualquer política num nível (a reforma ou a posse de quem a manteve), para a desmobilização da guerra e para a ciência das descobertas.

**Ainda não tem:** a ocupação e o território, a mobilização da economia e a logística, as alianças militares, a guerra entre os países de fora e a reconstrução como programa.

## 🔬 Bloco D · O Estado pesquisa · 26/10/2026

> [!NOTE]
> O quarto bloco da ordem do dono (19/10): "usar o Tesouro do Estado para pagar pesquisa e desenvolvimento". A pesquisa vira cura, satélite e patente, e cada uma aponta a decisão que a pagou.

- 🔬 **A política "Ciência e tecnologia"**, a sétima da folha País, em três níveis:
  - cortada (0,3% do PIB), regular (0,5%) e prioridade (0,9%), pagos pelo Tesouro: o gasto entra no primário, e a dívida anda com ele;
  - cada bloco tem o seu nível: a frente popular e o Regime pesquisam como prioridade, o bloco liberal corta, a aliança da ordem e o centrão ficam no regular;
  - a folha País mostra a pesquisa pública em reais e, na reforma, o custo e a tecnologia antes de aprovar.
- 📈 **A tecnologia do país** (`pais.tecnologia`, de 0 a 100) anda 6% por ano para onde a ciência (±15) e a escola (0,4 por ponto acima de 50) levam. Ela volta:
  - como crescimento potencial: 0,02 ponto por ponto acima de 50;
  - como saúde pública: 0,2 no alvo por ponto;
  - como tração das empresas: 0,04 na tecnologia, 0,02 na saúde e na indústria, 0,015 no agro;
  - como a vaga e a promoção de quem é cientista: metade com a ciência cortada, 1,6 vez com a prioridade.
- 💉 **As descobertas** (`pesquisa.ts`): acima de 55 de tecnologia, a cura (+4 de saúde pública), o satélite (+3 de aprovação) e a patente (+2 de tecnologia), no máximo uma a cada 4 anos. Cada uma é uma notícia na linha do tempo e aponta a decisão que deixou a ciência como prioridade (a reforma ou a posse de quem a manteve), mesmo desfeita depois. No ano seguinte, ela chega à vida de quem joga.
- ✈️ **A fuga de cérebros:** com a ciência cortada e a tecnologia abaixo de 42, os laboratórios esvaziam (−3 de tecnologia), com o corte de causa.
- 📖 **Conteúdo** (`59-pesquisa.json`):
  - a bolsa de iniciação (que abre o caminho para ser cientista) ou a greve da federal, para quem está na faculdade;
  - o edital ou o laboratório que apaga a luz, para quem já pesquisou;
  - a olimpíada do instituto, para quem é adolescente num país de tecnologia alta;
  - a vacina no posto, o satélite na TV da escola e a empresa da patente, agendados pela descoberta;
  - a cura paga por quem é bilionário e o foguete em órbita somam ao estoque do país, e liberar a fórmula da cura soma à saúde pública.
- 🧭 **Ler uma política é consultar quem a decidiu:** o storylet que pede `pais.pol_*` aponta a posse ou a reforma que a pôs ali.
- 🤖 **Os robôs:** a cautelosa no poder põe a ciência como prioridade, e a arriscada corta.
- 💸 **O preço da ciência aparece na dívida:** a frente popular, que já gastava mais do que arrecadava, passou a pagar a ciência, e o calote foi de 1,1% para 1,9% das vidas no túnel.
- 🔧 **Um conserto:** o grupo na capa pede duas empresas, não três; ele estava à beira de sumir do jogo.

**Ainda não tem:** o orçamento do governo item por item, a pesquisa das empresas, os cientistas como pessoas e a corrida tecnológica com os países de fora.

## 👑 Bloco C · A coroa recebe · 26/10/2026

> [!NOTE]
> O terceiro bloco da ordem do dono (19/10): "por que o soberano não recebe salário, parte dos impostos ou taxa da coroa". Ele jogou uma soberana bilionária numa ilha, e a coroa não pagava nada.

- 👑 **Como a coroa recebe** (`coroa.ts`), para o monarca do Brasil e para quem é soberano da ilha:
  - o salário da Casa Real (R$ 4 milhões por ano no Brasil; R$ 500 mil na ilha);
  - a parte dos impostos (0,01% da arrecadação do Brasil, 10% da da ilha);
  - a taxa da coroa (0,1% do PIB do Brasil, 8% do PIB da ilha).
  A escolha é na folha Carreira e poder, uma vez por ano, com a dotação e o custo à vista.
- 💸 **A dotação é a renda de quem reina,** paga pelo tesouro ou pela ilha, com o rótulo "Dotação da coroa" no extrato. A regra a recalcula todo ano; quem muda a forma (a folha, uma escolha, a herança) a acerta na hora.
- 📉 **O preço:**
  - com a parte dos impostos, a aprovação anda 5 pontos para baixo; com a taxa, 15;
  - o anúncio também pesa na hora;
  - abaixo de 30, o Brasil faz o plebiscito (a queda do cargo) e a ilha entra em greve geral.
- 🏝️ **A ilha** (`ilha`, tipo `jurisdicao`):
  - nasce da jogada "fundar um país", nas duas escolhas, com o nome da cidade natal, 2.300 habitantes, R$ 80 mil de PIB por pessoa e imposto de 20%;
  - todo ano, a renda por pessoa e a população andam: o reconhecimento soma, e a taxa da coroa tira;
  - passa a quem herda, com a coroa e a forma.
- 📖 **Conteúdo:**
  - quatro histórias agendadas pela decisão, com ela de causa: a rua contra a taxa da coroa, a conta da parte dos impostos, a ilha que passou de 2.600 habitantes e o barco de mudança;
  - a greve na ilha fala da população de agora, volta quando a aprovação cai e zera a renda de quem desce do trono;
  - a proposta da concorrente, o recrutador e o trabalho remoto em dólar não chegam mais a quem tem cargo.
  - as histórias de quem reina (a assinatura, as mordomias, o jubileu e a vida depois da coroa) ganharam peso: num reinado de 30 anos, quase nunca apareciam. Cortar as mordomias não mexe mais na renda, que agora é a dotação.
  - o negócio da família que quebra na crise ganhou peso: aparecia em 0,0% das vidas e estava à beira de sumir do jogo.
- 🤖 **Os robôs:** a cautelosa fica no salário e passa à parte dos impostos com o povo do lado (popularidade 60 ou mais), de onde só volta abaixo de 40; a arriscada cobra a taxa e não recua; a aleatória troca de forma de vez em quando.

**Ainda não tem:** a legitimidade medida à parte da popularidade, o imposto da ilha como decisão, o ditador com outra regra e o reconhecimento como processo.

## 🏛️ Bloco B · O Tesouro · 25/10/2026

> [!NOTE]
> O segundo bloco da ordem do dono (19/10): a dívida do governo vira um contrato que quem joga pode comprar, com cupom, vencimento, preço de mercado e calote.

- 🏛️ **O título do Tesouro** (`tit<entrada>`, tipo `titulo`):
  - comprado pela folha Dinheiro, a partir dos 18 anos, por 5, 10 ou 20 anos;
  - a taxa fica travada na compra: o juro real do ano, mais 0,05 ponto por ano de prazo e o risco da dívida acima de 90% do PIB, menos o imposto de renda;
  - no máximo 5 títulos ao mesmo tempo, de R$ 100 para cima, e nunca mais de 30% da dívida do país.
- 💵 **O cupom e o vencimento:**
  - o cupom cai na conta todo ano, com o governo de contraparte;
  - no vencimento, o dinheiro volta numa entrada visível, que aponta a compra (ou a herança).
- 📉 **A venda antes do vencimento** sai pelo preço do dia: o valor que falta, descontado pela taxa de hoje.
- 💥 **O calote:**
  - acontece com a dívida acima de 100% do PIB, numa recessão ou numa crise (1% de chance por ponto acima de 100, até 25% ao ano);
  - quem tinha título perde 30% do valor, e a renda fixa perde 15%;
  - a dívida do país cai um quarto e a economia perde 2 pontos de crescimento no ano;
  - a Selic paga 2 pontos a mais, que somem em seis anos;
  - a notícia aponta a posse, a reforma ou o decreto que pôs a dívida para cima, e no ano seguinte vem a história do dia seguinte.
- 👪 **A herança:** o título passa a quem herda, dividido como o resto do espólio, e vence na vida nova.
- 🇧🇷 **A folha País** mostra a dívida pública em reais, quanto dela é sua e o risco de calote do ano.
- 📖 **Conteúdo:**
  - três histórias novas: o primeiro cupom, o calote no noticiário e o dia seguinte ao calote;
  - o efeito `venderTitulos` deixa uma escolha vender os títulos pelo preço do dia, e o `comprarTitulo`, comprar um;
  - "Investir no Tesouro Direto" (o primeiro investimento, a moeda do cachorrinho) compra um título de verdade, que aparece na folha e vence anos depois; a ação "investir com método", que investe pelo perfil, deixou de falar em Tesouro.
- 🤖 **Os robôs:**
  - a cautelosa empresta ao governo quando o título longo paga bem;
  - a aleatória compra e vende de vez em quando;
  - quem está devendo no banco vende o título.

**Ainda não tem:** o título comprado pela empresa (falta o caixa dela, I-11), o orçamento do governo item por item e os outros credores como personagens.

## 📏 Correção C3 · Regras que se medem direito · 25/10/2026

> [!NOTE]
> O fim do plano de correção de 20/10: quatro regras do motor de custo pequeno, cada uma medida antes e depois.

- 📏 **A régua do túnel:**
  - os dilemas se medem em três bolsos de adulto (R$ 1 mil, R$ 10 mil e R$ 50 milhões na conta);
  - o storylet que pede empresa se mede com uma empresa típica;
  - o "arriscar nunca compensa" divide pelos storylets que a conta olha (286), não por todos os que têm escolha (641);
  - no empate em tudo, o robô sorteia (a cautelosa votava 100% num bloco só).
- ⚖️ **Zero falsos dilemas** nos três bolsos (eram 7), com um teste que confere o conteúdo de verdade.
- 🏛️ **O Executivo:**
  - prefeito, governador e presidente: dois mandatos seguidos, e o terceiro aparece desabilitado com o motivo;
  - quem tem cargo, coroa ou regime não faz bico, entrega nem trabalho grande.
- 💼 **Quem vive de patrimônio:**
  - não é demitido nem nasce desempregado, e na crise perde parte do que tem;
  - a demissão de quem é rico vem com rescisão e bônus, sem cesta básica;
  - os textos das regras agora escolhem trechos pelo estado, como os storylets.
- 🔧 **A mensalidade da escola na crise** ganhou tensão: era o storylet mais raro e sumia nas 10.000 vidas.

**Ainda não tem:** o dinheiro do conteúdo que acompanha a fortuna, o risco que compensa, a conversa livre com as pessoas e o ícone novo no app Android.

## 💞 Bloco R · As pessoas da sua vida · 25/10/2026

> [!NOTE]
> Pedido do dono no meio dos blocos: relacionamento de verdade, com causa e consequência, e pessoas que parecem vivas e sabem quem você é. Tudo sai de regras e do livro-razão, sem texto gerado e sem servidor.

- 💞 **A relação com cada pessoa:**
  - o afeto, a confiança, a mágoa e os anos sem contato;
  - a mágoa passa no ritmo do perdão de cada traço;
  - a pessoa rompe a partir de 42 de mágoa, e o par faz as malas a partir de 45;
  - chegar perto zera os anos longe.
- 🧠 **A memória:**
  - a pessoa lembra da melhor e da pior coisa que você fez com ela, contada do ponto de vista dela ("de quando você levou ela para ver o mar, aos 41");
  - ela lembra também do que você deixou de fazer: quem passa um ano doente sem ver você guarda a falta.
- 🪞 **A opinião:**
  - são 14 opiniões sobre você, cada uma com o porquê;
  - elas saem do que a pessoa viu, do que todo mundo sabe e do que só quem está perto sabe;
  - o antigo pesa menos, e quem morreu não forma opinião nova;
  - a opinião muda o que a pessoa faz: quem acha você sumido procura menos, e quem acha você cabeça-quente briga mais fácil.
- 🌊 **As vontades:**
  - são nove: ver o mar, voltar à terra natal, ver o neto, casar, ter um filho, um bicho, a casa própria, a viagem com o amigo e a festa de 80;
  - realizar é uma escolha;
  - a vontade que espera cobra, e a que passa da hora vira falta;
  - a morte diz o que faltou.
- 🕯️ **O luto conta a relação:**
  - morrer magoado, longe ou com a vontade guardada deixa remorso;
  - morrer perto e em paz deixa a despedida.
- 👴 **Os filhos aprendem com você:** na velhice, o filho cuida ou some conforme o que viu.
- 🤝 **A folha Família:**
  - mostra o humor, a opinião com o porquê, a vontade, as lembranças, a confiança e a mágoa de cada um;
  - **Fazer algo com…** abre as ações com cada pessoa.
- 🧩 **Conteúdo novo:**
  - 14 storylets de relação (conversar, presentear pelo gosto, pedir desculpas, desabafar, o túmulo, a saudade, a cobrança, o rompimento, as pazes);
  - 34 storylets de quem sabe quem você é (as vontades e quem as realiza, as reações pela opinião, a falta lembrada, o par que vai embora, pedir um Pix).
- ⚙️ **Por baixo:**
  - a soma do livro fica guardada fora do estado: não há save novo;
  - as condições em campos calculados rodam por último;
  - o leilão declara as marcas que tira.

**Ainda não tem:** conversa livre com as pessoas, as relações entre os personagens, o ex que continua existindo, a correção C3 e o ícone novo no app Android.

## ✍️ Correção C2 · O texto não contradiz a vida · 25/10/2026

> [!NOTE]
> Seis consertos de texto, cada um medido em centenas de vidas antes e depois, e cada um com uma regra nova no validador para o erro não voltar.

- 🕊️ **Quem morreu não fala:**
  - o texto que cita a mãe, o pai, a avó, o amigo ou o amor sabe se a pessoa vive;
  - vivo, a fala; morto, a lembrança.
  - Em 150 vidas por estratégia, os mortos falavam em 8% a 77% delas; agora, em nenhuma.
- 👶 **Cada filho com o próprio nome:**
  - a história de "um filho" fala do filho certo;
  - o ciúme do irmão é do primogênito pequeno;
  - "mais um filho" fala do caçula.
- ✍️ **Concordância:**
  - sete modelos quebrados consertados ("inteiroa", "tioa", "rica/rico");
  - o "dele/dela" segue o amigo;
  - cerca de 80 textos sobre quem joga ganharam o gênero.
- 🧒 **Coerência:**
  - o amigo de infância é reencontrado na escola, não apresentado;
  - filho único não tem irmão;
  - o cargo não se repete entre parênteses.
- 🔁 **Repetição:**
  - o desfecho já contado volta curto;
  - as ações mais usadas ganharam variações;
  - a eleição fala em palavras e conta a vez.
- 🃏 **O cartão da vida:**
  - a mesma consequência conta uma vez;
  - pesam o marco, a eleição, a empresa, o filho, o casamento e as mortes;
  - o dinheiro pesa pelo logaritmo.
- 🔧 **Dois storylets raros** (o filho que vai morar fora e a herança do bicho) voltaram a aparecer.

**Ainda não tem:** a correção C3 (regras do motor), o ícone novo no app Android e a rosca do patrimônio.

## 📏 C0 e ajustes da C1 · A régua da tela · 20/10/2026

- 📏 **`npm run telas`:** uma régua com 52 critérios de interface, medida em sete combinações de tela e letra (do celular pequeno com a letra normal ao do dono com a letra em 1,45), nos dois temas, com seis saves guardados no repositório e oito vidas jogadas pela interface. A versão anterior à correção reprovava em 46 critérios; esta passa em todos.
- 🎴 **As opções do evento nunca saem da tela:**
  - primeiro a história cede até três linhas;
  - depois o texto do evento rola;
  - se ainda faltar espaço, a história cede o resto, só naquele evento.
- 💼 **Na tela estreita com a letra grande,** o cargo sai do cabeçalho (ele está na folha Carreira), e o dinheiro cabe.
- 📜 **O balanço do ano fica numa linha:** quando não cabe, os aluguéis saem dela e ficam no extrato da folha Dinheiro.

## 📖 Correção C1 · A história de volta ao centro · 20/10/2026

> [!NOTE]
> O dono jogou o V1 e disse que o jogo perdeu qualidade, hierarquia, dimensionamento e cuidado. Medido no celular dele (360 × 780, letra do sistema em 1,45), o cabeçalho de cartões tomava a tela, o dinheiro saía cortado, o botão dourado pulava as escolhas e o toque duplo passava o ano. O motor não mudou.

- 📖 **O cabeçalho virou uma faixa de texto:**
  - o nome divide a linha com as quatro folhas;
  - embaixo, o título, a idade e a cidade;
  - o selo da economia é um link;
  - os indicadores ficam em 2×2 com a barra fina, e o dinheiro numa linha que quebra.
  - Saíram a barra da marca, o retrato e os cartões. Com um evento na tela, ficam só o nome e o dinheiro.
- 🔠 **Um arranjo só,** sem o modo de letra grande: o que precisa ceder quebra linha. O ícone dos indicadores e dos verbos só aparece quando cabe.
- 🎴 **O cartão do evento:** o texto rola por dentro, com uma sombra quando há mais; as opções ficam sempre à vista, e a história guarda três linhas.
- 📜 **A rolagem para no começo do ano** depois do "+1 ano". O balanço do ano virou uma linha pequena e neutra.
- ⏩ **O botão do ano:**
  - com escolhas sobrando, é o secundário e diz "sobram 3";
  - sem escolhas, é o dourado;
  - o título diz "Suas escolhas · 3 este ano".
- 👆 **Toque duplo:** a carência de 450 ms vale também quando um evento fecha e quando a lista de um verbo abre ou fecha. Depois de um evento, o segundo toque passava o ano 12 vezes em 40; agora, nenhuma.
- ❌ **Folhas:**
  - o título e o X ficam fora da parte que rola;
  - o voltar do navegador e o do Android fecham a folha (no APK, o voltar fechava o app);
  - saíram a alça e o fundo desfocado.
- 👨‍👩‍👧 **Família** com os medidores de volta ("Saúde43" → "Saúde 43").
- 💼 **Carreira:**
  - o Poder vem primeiro para quem tem cargo;
  - as profissões e os cargos fechados pelo mesmo motivo viram uma linha só, com o motivo;
  - os cargos fechados passaram a dizer por quê.
- 🌙 **O ouro só onde tem papel:**
  - o marco, o ponto de novidade, o fio do evento e o botão do ano sem escolhas;
  - saiu o brilho dourado;
  - o verbo Trabalhar ficou verde, e a Felicidade, laranja.

**Ainda não tem:** as correções C2 (o texto que contradiz a vida) e C3 (regras do motor que se medem errado), o ícone novo no app Android e a rosca do patrimônio.

## 🌙 Bloco V1 · A cara nova · 19/10/2026

> [!NOTE]
> Inspirada no mockup que o dono mandou, com o acabamento do pacote visual que ele mandou depois. O motor não mudou.

- 🌙 **Tema noite e ouro:** azul-noite com ouro no escuro e papel creme com ouro velho no claro. O símbolo, os ícones do navegador e o cartão compartilhável também mudaram.
- 🏷️ **Cabeçalho novo:**
  - a barra da marca;
  - o retrato com as iniciais e a coroa (realeza, Regime, trono, bilhão);
  - o selo da economia com o ano;
  - os quatro indicadores em cartões com ícone e cor;
  - o dinheiro, o patrimônio e a renda em três cartões, com o cargo.
- 🧭 **Suas escolhas:** os verbos com ícone e cor, e o botão dourado **Viver mais 1 ano**.
- 👑 **Marco da trajetória:** o primeiro dia de escola, o ENEM, o primeiro emprego, a aposentadoria e os outros marcos ganham um cartão dourado na linha do tempo.
- 🔠 **Letra grande:** o jogo mede a fonte do celular. Quando ela está grande, troca o arranjo: indicadores numa linha, dinheiro em pílulas e verbos sem ícone, com o nome inteiro.
- ✨ **Acabamento,** comparado regra por regra com o pacote de CSS que o dono mandou:
  - o fio de ouro no cartão do evento;
  - opções mais táteis;
  - folhas com alça e fundo desfocado;
  - cartões com sombra leve;
  - avisos com borda dourada;
  - telas baixas mais justas;
  - moldura em tela larga.
- 🔧 **Correção:** os chips no cartão da morte agora são legíveis (estavam verde-claro sobre creme).

**Ainda não tem:** foto no retrato, a rosca do patrimônio, um botão para escolher o tema e o ícone novo no app Android instalado.

## 🇧🇷 Bloco A · O país em números · 19/10/2026

> [!NOTE]
> O primeiro dos blocos pequenos pedidos pelo dono. O país já tinha dez estatísticas vivas; agora tem tamanho.

- 📈 **PIB** em reais de hoje (começa em R$ 11,7 trilhões em 2026) que cresce exatamente o crescimento do ano.
- 👥 **População** (213 milhões em 2026) que sobe devagar, para de crescer por volta de 2045 e depois encolhe. Ela nasce mais quando a saúde pública melhora.
- 💰 **PIB per capita**, o PIB dividido por todo mundo.
- ⚖️ **Índice de Gini** (desigualdade), que sobe com a pobreza e cai com a educação. A violência do país passa a ler a desigualdade.
- 🎓 **IDH**, que junta saúde, educação e renda, com a faixa da ONU (baixo, médio, alto, muito alto).
- 🗂️ Folha País com a seção **Em números**: os cinco indicadores, a seta do ano e o que cada um quer dizer.
- 📰 Cinco histórias novas que leem esses números: o PIB recorde, a desigualdade no jornal, o IDH muito alto, o IDH em queda e o país que encolhe.
- 💾 O save antigo ganha os números do ano em que está, sem sorteio.

**Ainda não tem:** o Tesouro com orçamento em reais, títulos públicos que pagam juros na conta, renda para o soberano, pesquisa paga pelo Estado e forças armadas. São os blocos B a E (veja o README).

## 👨‍👩‍👧‍👦 Fatia 1.4a · Vários filhos · 19/10/2026

- Um filho novo não apaga o outro: até quatro filhos, cada um com nome, idade e vida própria.
- Sem testamento, os filhos dividem a herança, e o mais velho continua a história. O testamento escolhe qual filho herda.
- Histórias novas: mais um filho, o ciúme do irmão, a briga dos irmãos e a mesa cheia no Natal.
- O cabeçalho deixou de esconder a linha do dinheiro.

## ⚙️ Fatia 1.3 e eficiência · 18/10/2026

- O ano virou 19 etapas declaradas, cada uma dizendo o que lê e o que escreve. Um teste confere.
- O save ganhou cópia de segurança. Exportar e importar ficam no menu.
- O túnel roda um trabalhador por núcleo: de 687 s para 199 s.
- O toque no fim de uma vida longa ficou 2,8× mais rápido no celular.

## 🏦 Fatias 1.1 e 1.2 · As contas fecham · 12–13/10/2026

- Todo real tem contraparte: cada mudança de dinheiro diz de quem veio ou para quem foi. O extrato do ano e o da vida estão na folha Dinheiro.
- Toda dívida é um contrato com o banco: cheque especial, empréstimo, financiamento com garantia e acordo.
- Os contratos têm atraso, nome sujo, leilão do imóvel e dívida que caduca em cinco anos. Renegociar é uma escolha.

## 🌍 Incremento 10 · O mundo lá fora · 12/10/2026

- Quatro países fictícios, cada um com economia e relação próprias, e o dólar.
- Alinhamento, tarifa, sanções e acordos mudam o crescimento, a inflação e os setores daqui.
- Quem governa faz um ato lá fora por ano: visita de Estado, acordo ou romper relações.

## 🏢 Incremento 9 · O grupo de empresas · 11–12/10/2026

- Até cinco empresas ao mesmo tempo, com subsidiárias, fusões e abertura de capital de cada uma.
- A mesa de quem manda: o talento se divide entre as empresas que dependem dele.

## 🗳️ Incremento 8 · O país vivo · 11/10/2026

- Dez estatísticas que se causam, quatro blocos fictícios mais o Regime, e eleições.
- O voto de quem joga pesa no resultado. Quem governa muda as políticas pela folha País.

## 🍼 Incremento 7 · As crises acabam, a vida começa sua · 11/10/2026

- Criar o personagem escolhendo tudo: nome, cidade, classe, família, linhagem, irmãos, jeito e talentos.
- Primeira infância com causa e efeito: o que acontece até os 4 anos volta dos 5 aos 12.
- A crise econômica deixou de ser interminável.

## 🧭 Incremento 6 · Quem manda e o porquê · 11/10/2026

- A empresa depende de quem manda, e delegar é decisão.
- Cada acontecimento mostra, na linha do tempo, a decisão de um ano anterior que o causou.

## ✨ Incremento 5 · Brincar de deus · 08/10/2026

- Quatorze jogadas de R$ 6 milhões a R$ 500 bilhões. Entre elas: fundação, cura de doença, programa espacial, cidade nova, fundar um país e colônia em Marte.
- O mundo responde a cada uma.

## 🎭 Incremento 4 · Liberdade de verdade · 07/10/2026

- 49 profissões, 30 bens, eleições e mandatos, linhagens (inclusive a família real e o Regime) e truste.
- O testamento é escolhido em vida.
- Saiu o primeiro APK para Android.

## 🏰 Incremento 3 · Dinastia, dinheiro com escolha e empresa · 07/10/2026

- A história continua com quem herda.
- Carteira em cinco classes de investimento, padrão de vida escolhido e a empresa como entidade.

## 🌦️ Incremento 2 · O mundo reage · 06/10/2026

- Ciclo da economia, 12 setores, ENEM e curso, e herança como bifurcação.

## 🌱 Incremento 1 · Família viva · 06/10/2026

- O livro-razão causal e a família viva (mãe, pai, avó e amigo).
- A origem procedural e as fichas de ação do ano.

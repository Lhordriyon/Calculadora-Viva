# Trajetória — como trabalhar neste projeto

Simulador de vida em texto, ano a ano, jogado no celular pelo navegador (PWA). O jogador consome uma coisa só: **uma história sobre uma vida que ele mesmo causou, em poucos minutos**. A matéria-prima é texto, números e escolhas; todo o resto é embalagem e só entra se provar que aumenta essa experiência.

A visão em uma troca: o jogador pensa "eu posso tentar qualquer coisa", e o jogo responde "pode, mas o mundo vai reagir". Poucos sistemas fundamentais, milhares de combinações, interface simples (nunca 500 botões), uma vida em minutos.

## Fluxo de cada sessão

1. Leia este arquivo e o começo de `docs/roteiro.md` (o estado e a próxima fatia). Os outros docs são consulta: busque com grep a seção que a tarefa pede, não leia inteiros (`decisoes.md`, `ideias.md`, `metricas.md`, `motor.md` e `arquitetura.md` somam mais de 250 KB). Toda ideia nova entra em `docs/ideias.md` antes de entrar no código.
2. Escolha o incremento de maior impacto pelo método abaixo.
3. Ciclo curto enquanto trabalha: `npx tsc -p .`, `npx vitest run test/<arquivo>` e `npm run tunel:rapido` (2.000 vidas, cerca de 1 min, relatório em `dist-tunel.md`). Commits pequenos e descritivos. Antes de cada push, uma vez: `npm run verificar` (tipos, testes, validador, auditoria, bancada de dinastias, túnel inteiro e build). Mexeu na economia, no país ou na herança? Rode também `npm run dinastias -- --geracoes=100 --sementes=1 --comparar=docs/bancada/depois-etapa-02-100g.json` e veja a primeira geração que mudou. Se mexeu na interface, também `npm run telas` contra a build.
4. Push na `main` (o CI publica no GitHub Pages). Sem permissão, abra um PR e diga isso.
5. Atualize as Novidades do README (o que a atualização trouxe e o que não trouxe) e o `CHANGELOG.md`. Termine com: o que mudou, métricas antes e depois, o que foi decidido sozinho e por quê, link do jogo e o que jogar para testar.

Armadilhas que já custaram caro:
- `pkill -f "vite preview"` casa com o próprio shell que o roda e o mata (duas rodadas de `verificar` perdidas). Use `pkill -f "[v]ite preview"`, num comando separado.
- O túnel inteiro reescreve `docs/metricas.md` no fim: commite o resto antes e as métricas depois.
- Comando longo roda em segundo plano, e a notificação avisa quando acaba. Consultar o andamento repetidas vezes gasta contexto à toa.
- Filtre as saídas (`| tail`, `grep`): cada resposta relê o contexto inteiro.
- Interface se mede na escala do dono: 360 × 780 com a letra do sistema em 1,0, 1,15 e 1,45, nos dois temas, além de 390 × 844. O V1 foi medido só num celular comum e quebrou no aparelho dele.
- O SDK do Android não é alcançável do ambiente em nuvem (nem há emulador): a build do APK e o teste num Android emulado rodam no CI. Mexeu em `android/`? Depois do push no branch, dispare o workflow "App Android" nele (constrói, confere o APK e joga no emulador, sem publicar) antes de levar para a `main`.
- A CPU absoluta muda de máquina para máquina (depois de um reinício, a mesma versão mediu 46 e 63 ms por vida). Para saber se o código ficou mais caro, compare em A/B na mesma máquina: uma worktree da versão anterior e as duas rodadas alternadas.

## Como pensar (nesta ordem; nunca inverta)

1. **Questione cada requisito**, inclusive os daqui. Todo requisito tem dono e motivo (tabela abaixo); requisito sem motivo é suspeito, e os do agente podem ser apagados.
2. **Apague.** Peça, tela, sistema ou regra que não serve à experiência central sai. Se você nunca precisar devolver algo que cortou, cortou pouco.
3. **Simplifique** o que sobrou.
4. **Acelere o ciclo de feedback** (túnel de vento, `npm run vida`, testes).
5. **Automatize por último**, só o que já provou que funciona.

O erro mais caro é otimizar algo que nem deveria existir. Decisão sem número é palpite: use o túnel. Uma mecânica nova é pontuada em 12 critérios (liberdade, variedade, rejogabilidade, decisão, consequência, interação com outros sistemas, história emergente, fantasia de viver uma vida, diversão, compreensão, custo, reuso); entra o que pontua alto em vários. Menu decorativo, atributo que nada lê e tela de gestão não entram.

## Três invariantes

1. **Um formato de estado.** Pessoa, bicho, lugar, país e empresa são entidades com id, tipo, campos e qualidades. Condições e efeitos leem e escrevem caminhos: `mae.saude`, `lugar.desemprego`, `ator.vinculo`, `empresa.valor`.
2. **Um formato de conteúdo.** Evento (o diretor escolhe), ação (o jogador escolhe) e iniciativa de personagem (a regra do personagem escolhe) são o mesmo storylet: condições, saliência, texto com modelo, opções e efeitos. Um validador, um túnel e um grafo para os três.
3. **Uma causa por mutação.** Toda mudança de estado vai para o livro-razão com quem a causou: escolha, ação, diretor, personagem ou regra. Pontos de virada e a crônica saem dele (há teste, para toda entidade, inclusive quem chega durante a vida: começo + soma das variações = estado final).

## A física do problema

- O inimigo do gênero é a repetição. Conteúdo escrito um por um não escala; a saída é a combinatória: estado que varia de vida para vida (origem, família, traços, região), papéis (o mesmo storylet com a mãe, o pai ou a avó), trechos escolhidos pelo estado e alternâncias `[a|b]`.
- **Qualidades são a memória da vida.** Cada decisão relevante grava uma qualidade com o ano e a entrada que a causou; storylets futuros a consultam. Cadeias multiplicam histórias em vez de somar.
- Personagens têm estado próprio e agem sozinhos; o mundo reage às ações de quem joga.
- Gerar texto custa quase zero; o gargalo é a qualidade, e qualidade se mede.

## Limites que não se negociam

- Conteúdo 100% original: nenhum nome de outro jogo em nenhum arquivo, e nenhum nome de gente ou empresa de verdade (o validador recusa).
- Texto em português do Brasil, leve, às vezes irônico, com ambientação brasileira real. Personagens, partidos e eventos políticos são fictícios e genéricos (o validador recusa partido com nome próprio).
- Mobile-first: uma mão, alvos de toque ≥ 44px, tema claro e escuro, sessão curta.
- Sem backend; save no localStorage com versão de esquema. Save antigo nunca trava o jogo: migra ou recomeça a vida com aviso, mantendo a memória entre vidas.
- Motor puro e determinístico: mesma semente + mesmas decisões = mesma vida, mesmo salvando no meio (há teste).
- Nada quebrado vai para a `main`. Nada irreversível sem perguntar ao dono (apagar histórico, force push, apagar repositório ou a `main`).
- **Toda variável de estado é lida por ≥ 2 sistemas e altera ≥ 1 decisão; toda ação mexe em ≥ 2 sistemas.** O validador bloqueia o contrário (`src/motor/manifesto.ts` declara o que as regras do motor leem e escrevem; um teste joga vidas e confere que toda escrita das regras está declarada).
- O caminho padrão começa em um toque; escolher a origem é opcional.
- Expansão liberada por incremento quando o túnel cumpre os portões e o dono joga 3 vidas da nova build e reporta algo inédito na 3ª. (Em 06/10/2026 o dono autorizou seguir para o próximo nível enquanto os portões passarem, sem esperar ordem; ver `docs/roteiro.md`.)

## Critério de aceitação: o túnel

`npm run tunel` joga 10.000 vidas (4 estratégias × 125 jogadores × 20 vidas seguidas, com a memória entre vidas) e escreve `docs/metricas.md`. (Num ramo de trabalho, o CI roda o `tunel:rapido`; o inteiro, na `main`, em PR e disparado.) Falha (e trava o CI) se:

- algum storylet nunca aparece (morto) e nenhuma vida jogada atrás dele o alcança (`scripts/alcance.ts`; se alguma alcança, é aviso), ou um não-repetível se repete na mesma vida;
- uma estratégia fixa vence as outras em idade, patrimônio e felicidade ao mesmo tempo;
- o dinheiro de alguma entrada não tem contraparte (as contas não fecham), ou a dívida de quem joga não bate com os contratos (o que se deve não é o que o banco tem a receber).

E mede, com portões por incremento (`docs/decisoes.md` e `docs/roteiro.md`):

- saturação V5 e V20 (instâncias de storylet já vistas na 5ª e na 20ª vida);
- assinaturas de vida distintas por 1.000 vidas (origem, classe final, carreira, estado civil, qualidade principal, categoria da morte);
- mobilidade social (quintil de origem × quintil final: nem determinista nem aleatória);
- dispersão (patrimônio p90/p10, desvio da felicidade, % de patrimônio negativo);
- % das mudanças de estado causadas pelo jogador;
- toques e CPU por vida.

## Arquitetura

```
conteudo/              dados, nunca código
  storylets/*.json     eventos, iniciativas de personagem e ações (formato em docs/conteudo.md)
  linhas.json          linhas curtas dos anos sem storylet
  mortes.json          causas de morte (com condições e categoria)
  marcas.json          efeitos passivos e epitáfios de qualidades
  frentes.json         países, áreas e linhas de pesquisa, lugares do espaço, obras públicas, nichos e planos das pessoas
  mundo.json           nomes, cidades, classes, tipos de família, traços, setores, fases, políticas, governos, acontecimentos
src/motor/             motor puro, sem UI: roda em Node e no navegador
  vida.ts              nascer → (fichas do ano) → +1 ano (as etapas do ano, na ordem do manifesto) → escolha
  tipos.ts             estado: entidades, livro-razão (entradas e mudanças), agenda
  campos.ts            campos de cada entidade e leitura de caminhos ("mae.saude"); o dinheiro preso (`presoDe`) e o que dá para tirar do caixa (`caixaSolto`)
  livro.ts             as únicas funções que mudam o estado (cada uma anota a mudança, e o dinheiro com a contraparte)
  contas.ts            toda transferência tem dois lados: a conferência das contas e das dívidas (entrada por entrada) e o extrato
  moeda.ts             o dinheiro existe: as contas do país (o mercado, os bancos, o governo, o Banco Central, lá fora) com saldo, o lado de lá de cada real, a soma do mundo que dá zero, o crédito que cria dinheiro, a emissão e o imposto inflacionário
  contratos.ts         a dívida como contrato com o banco (cheque especial, empréstimo, financiamento, acordo): juros, saque, pagamento, limite
  dividas.ts           o ano das dívidas: parcela, atraso, nome sujo, caducar; renegociar e quitar
  tesouro.ts           o título do Tesouro: a taxa travada, o cupom, o vencimento, a venda pelo preço do dia e o calote
  coroa.ts             a coroa recebe: a forma (salário, parte dos impostos, taxa), a dotação e o preço na aprovação; a ilha que quem joga fundou
  sucessao.ts          a coroa, o Regime e a ilha passam a quem herda: a fila, a resposta agendada (agora ou aos 18, a regência) e a ilha que passa sozinha, sem interregno
  pesquisa.ts          o Estado pesquisa: o gasto da ciência em reais, a verba das carreiras, as descobertas (a cura, o satélite, a patente) e a fuga de cérebros, com a decisão de causa
  prazos.ts            a decisão grande com prazo: a escolha com `espera`, a pergunta que fica aberta na agenda, responder, e o silêncio que responde sozinho
  dike.ts              a justiça: o rastro dos crimes (`eu.rastro`), que sobe a cada ano, a chance de ser pego, a intimação e a prescrição
  gaia.ts              a terra de cada região: seca, cheia, safra e epidemia, o que fazem com o campo, o preço, a vaga e o corpo
  demiurgo.ts          as cenas montadas com peças de três motores (conteudo/demiurgo.json): o motivo, o mundo e o pedido; cria conteúdo, nunca regra
  mimesis.ts           a imitação: o filho pega o costume que quem joga repete em casa
  nomos.ts             o portão: confere cada história antes de ela chegar, e barra e anota a que quebra uma lei
  agon.ts              o ritmo: quantas histórias chegam no ano e quais ganham a vez (nunca o resultado)
  krisis.ts            o cansaço, medido pelo comportamento (a resposta sem dar tempo de ler), só com a permissão de quem joga
  doxa.ts              a crença do país em quem manda: anda devagar, pesa no voto e na epidemia
  retorno.ts           as lacunas (alguém ajuda e some) e a vida nova que as ocupa, em laço fechado: o que foi vivido não muda
  eco.ts               o que cada antepassado deixou (a escolha que mais pesou, o costume) e quem percebe a repetição
  eris.ts              a briga entre duas pessoas da vida, sempre com um motivo do livro; a cena fala de {ator} e {fonte}
  pronoia.ts           aonde o ritmo de hoje leva cada plano, em faixas, e a conta que chega antes do prazo
  ethnos.ts            o costume de rua que atravessa as gerações (`e.povo`), com marcos aos 10, 30, 60 e 100 anos
  daimon.ts            quem herda sem ninguém jogar: a rede pequena que prevê cada escolha, puxada pelo traço da pessoa (`viverSozinho`, `geracaoSozinha`); `daimon-pesos.ts` é gerado por `npm run daimon`
  mirmidones.ts        as outras pessoas sob as mesmas regras: a epidemia, a época, o posto de saúde e o aperto, com o bolso de cada uma
  camadas.ts           o dinheiro em M1 a M4, tirado do estado: o preço, o crédito das empresas e a taxa do título
  tempo.ts             a lei do tempo: o ano de cada coisa (mundo.json › inventos), o jeito de falar de antes (`antes`) o mundo como era no ano (`doTempo`) e as linhas do próprio motor ditas como na época (`falarComoNaEpoca`), para quem nasce antes de 2026 (o país de antes sai dos censos: `regras.ts › GENTE_DE_ANTES`)
  eras.ts              as épocas: o saber que se acumula, a época que ele abre (mundo.json › eras), as vagas de cada ofício nela e o corpo
  guerra.ts            a defesa: os sistemas de armamento (encomenda e entrega), a ameaça e a dissuasão, a guerra que começa, custa e acaba (vitória, derrota, cessar-fogo) e o pedido de paz
  origem.ts            origem procedural: classe × tipo de família × traços, linhagem, cidade e família (os irmãos: os mais velhos já nascidos, os mais novos agendados)
  cloto.ts             o nascimento na época: quantos irmãos e filhos, e o risco do berço, pelo ano e pela classe (zero de 2026 em diante)
  familia.ts           regras anuais dos personagens (e a relação no ano), regra do amor (e o namoro que esfria), iniciativas; a rede: a vida dos irmãos ao fundo, o colega e o chefe que vêm com o trabalho, a rival e o gestor que vêm com a empresa
  relacoes.ts          a relação com cada pessoa: o gosto, o humor, a convivência, as lembranças e o que a pessoa acha de você (do livro, somado pela pessoa que ocupava o papel)
  decisao.ts           a pessoa decide: o pedido (dinheiro, favor, perdão, outra chance, pagar, prazo, aceitar, ouvir) pelo estado e pela memória dela, e o porquê, que aponta a entrada que pesou
  compromissos.ts      o que se promete a uma pessoa (com quem, onde, a entrada que o fez, o prazo e como acabou), a chave da casa, a noite do coral e a vida de quem aprendeu
  promissorias.ts      o empréstimo entre pessoas: a promissória (quem emprestou e quem deve, pelo número da pessoa), a parcela, o atraso que magoa, a quitação, o calote e quitar pela folha
  projetos.ts          os projetos (mundo.json › projetos): o que quem joga quer, com etapas que são condições do estado; começar e desistir, o sonho que começa por uma escolha (o efeito `sonhar`) e o que passa adiante (`passarSonho`), e o fim (conquista, prazo vencido, sem tempo) com o começo de causa
  segredos.ts          os segredos (mundo.json › segredos): quem sabe e de quem é escondido, a notícia que corre pelos círculos, a revelação com quem contou ({fonte}) e o segredo que acaba calado
  capitulos.ts         os capítulos da vida: a peneira que reconhece no livro os arcos com começo e fim (o plano, o segredo que veio à tona, o amor que voltou, o calote, o favor devolvido, as pazes)
  caminho.ts           o caminho não tomado: a vida como comandos (a gravação), refeita igual; e a outra escolha num ponto de virada, com um robô do jeito de quem joga seguindo dali
  pais.ts              o país vivo: estatísticas, governos, eleição, políticas, a fase do ciclo e o país na vida
  diplomacia.ts        o mundo lá fora: os quatro blocos de verdade (USMCA, OCX, União Europeia, Mercosul), relação, sanções, acordos, o dólar e o ato de quem governa
  trabalho.ts          salário e demissão pelo setor e pela fase; a conta do padrão de vida
  pessoas.ts           criar, promover e matar personagens (luto, herança, viuvez); a identidade de pessoas (o número e quem ocupou cada papel) e a troca de papel (o amor que vira ex, o colega que vira amigo)
  storylets.ts         elegibilidade, aplicar e apresentar storylets, escolher
  costumes.ts          o costume: as escolhas pequenas que voltam (duas do livro, citadas em `{antes}` pela cena com `cobra`)
  diretor.ts           saliência e o storylet do ano: as filas na ordem (o que tem data, a situação, a urna, o negócio, o costume, as pessoas) e a vez do mundo, que nenhuma delas adia para sempre (`mundoEsperando`)
  acoes.ts             a ficha do ano: verbos e a ação de cada um
  efeitos.ts           efeitos de storylets (caminhos, transferências, personagens)
  escala.ts            o tamanho da conta: o preço de um acontecimento cresce com a fortuna ou a empresa, até o teto
  condicoes.ts         condições compiladas e causas (qualidades consultadas)
  contexto.ts          variáveis de texto lidas do estado ({mae.ocupacao}, {ator.quem}, trechos)
  economia.ts          dinheiro em reais de hoje, inflação, juros, crédito, padrão de vida, gasto da velhice
  bolso.ts             o que quem joga tem à mão (a conta e os investimentos) e a frase de quem não tem o bastante: uma regra só para tudo o que se paga
  carteira.ts          investimentos por classe, mercado do ano, perfil, operações da folha Dinheiro
  empresa.ts           o grupo de quem joga (até 60 empresas): abrir, crescer, retirar, aportar, vender, comprar a concorrente (o controle, sem fundir; o Cade), fundir, bolsa (emitir, recomprar, a oferta hostil e a oferta contra quem perdeu a maioria), a mesa de quem manda, quebrar
  votos.ts             a conta dos votos: o que comprar ou cancelar um lote faz com a sua parte, o menor lote que dá a maioria, o preço e quem autoriza (a folha, o conselho e a cena usam a mesma)
  versoes.ts           o que se conta de alguém: quem ouviu cada versão, quem recebeu a correção e quem guarda a antiga
  portas.ts            como cada pessoa quer morar, quem aceita o convite ou a mudança de cidade, e o aluguel dividido com o amigo
  domingo.ts           o domingo guardado: quem vem, o bem que faz, a faixa da loja, a tradição que passa a quem herda e o fim sem culpa
  recursos.ts          o recurso: a remessa que descobre a folha da subsidiária espera o conselho fiscal, e o prazo vencido não assina
  pares.ts             o estoque da oficina por modelo, número e lado; a troca não é venda
  societario.ts        a empresa como pessoa jurídica: o número permanente, a dona e a sócia, a parte efetiva, nenhum ciclo, os dividendos que sobem pela propriedade, a holding, a diluição pelo aporte e as participações que sobem quando a dona sai
  geracao.ts           as obras de uma geração (I-313): cinco obras de 3% a 6% do PIB, pagas ano a ano, que param sem dinheiro e passam a quem herda
  gestora.ts           a gestora do patrimônio (I-310): a empresa de finanças que aluga o imóvel parado, aplica a sobra da conta, compra para alugar com ordem e cobra o serviço
  grupo.ts             as decisões de estrutura: criar a holding, pôr uma empresa nela, fundar a subsidiária, aportar nela, mandar o lucro para cima, vender parte ou a subsidiária inteira (que continua viva fora do grupo)
  unidades.ts          as unidades operacionais (a fábrica, a loja, o laboratório, o centro de distribuição): a capacidade da empresa como soma das que produzem, a cidade, a obra, e construir, fechar, vender e transferir
  concorrentes.ts      as concorrentes de verdade nos setores do grupo: abrir, o ano delas (o mesmo negócio), as decisões (a heurística do gestor e a reação a quem joga), a guerra de preços, a quebra, as partes do mercado com o resto
  demonstracoes.ts     a demonstração individual e a consolidada (sem o que uma empresa do grupo pagou a outra), as contas nacionais pelo valor adicionado, o HHI e a análise do Cade
  governanca.ts        quem decide o dia a dia de cada empresa: a autonomia (manual, consultiva, delegada, autônoma, carta branca), o mandato (conservador, arrojado), a CEO com nome e o ano dos conselhos (o crescimento e o caixa da carta branca)
  acordo.ts            quem herda menos da metade do grupo: a família assina um acordo de acionistas (o voto dela segue o de quem toca), as ações voltam quando quem assinou morre, e quem fica sem maioria nenhuma é avisado
  valor.ts             a dupla do valor: a holding que contrata, o ano dela antes das diretorias (o caixa que sobe, a dívida, o negócio ruim vendido, o negócio comprado na baixa, o caixa aplicado em ações e no Tesouro) e o pedido das CEOs que ela aprova e banca
  mundo-das-empresas.ts o grupo no mundo: a filial lá fora (o país, o mercado de lá, o ciclo de lá), o tamanho de cada país e do planeta, as fatias de cada país, setor e do mundo, os funcionários e o grupo diante do planeta, os 10 mais ricos e as 10 maiores
  negocio.ts           o negócio de cada empresa: caixa, demanda, capacidade e obra, preço, salário, qualidade, marca, verbas; o ano (vendas, custos, imposto, dividendos, o caixa que não fecha), a concorrente que reage, o crédito do banco, os mercados de cada setor (a teia de aranha da oferta e do preço), os empregos da cidade e as decisões da folha
  bens.ts              imóveis, veículos, luxo e mídia: comprar, financiar, morar, alugar, vender; o ano dos bens
  carreira.ts          profissões (mundo.json › carreiras): vaga, cargo, promoção em pirâmide, fama; o emprego que uma cena dá (efeito `emprego`) e o nome no ofício
  vagas.ts             as vagas de cada ofício em cada cidade, a fila de quem tenta de novo e onde o ramo é mais forte
  faculdade.ts         a faculdade por dentro: as notas do ano, a mensalidade, o último aviso e o que o histórico leva para a primeira vaga
  mudanca.ts           mudar de cidade: a prévia (despesa, salário, chance, quem fica longe), a troca do lugar inteiro com a causa, o par que decide, a casa que fica e a cidade de quem herda
  fora.ts              morar em outro país: a cidade, o custo de vida, o salário e o desemprego de lá pela renda real por pessoa, o visto, a vaga na área e as marcas do lugar (`exterior`, `pais_rico`, `comunidade`, `fala_portugues`); a mudança em si é de `mudanca.ts`
  poder.ts             influência, eleições, mandato, popularidade, queda do cargo
  influencia.ts        as três esferas da influência (pessoal, política, negócios), tiradas do estado, e as nove conquistas
  arvore.ts            a árvore da família: os sobrinhos com nome, pai ou mãe e nascimento, tirados do livro
  herdeiro.ts          dinastia e testamento: partilha, quem herda (filho, sobrinho, par, amigo) e a vida nova (com o sonho que passou adiante)
  luto.ts              a doença e a morte de quem é próximo: a pergunta se você vem, o velório com cena no ano, quem cria a criança depois
  la-fora.ts           o país onde se vive, quando não é o Brasil: o ano dele (crescimento, desemprego, preços, governo), tirado do país de verdade, sem campo no save
  inedito.ts           a frase que esta vida ainda não leu (o texto se sorteia de novo) e o tema que já veio há pouco
  frase.ts             a maiúscula depois do ponto
  fortuna.ts           brincar de deus e quem manda na empresa: as jogadas (storylets "jogada") e a operação da folha
  diretoria.ts         o gestor e as jogadas do negócio: a heurística pelo jeito de quem decide (os robôs e o gestor), a proposta do ano em palavras e o efeito de seguir ou recusar
  lugar.ts             o lugar no país (a faixa da riqueza de quem joga na do Brasil real, da família na juventude, com a linha do nascimento, a faixa nova, a queda com causa e a volta), os marcos do grupo na linha do tempo (funcionários, fatia do mercado, as maiores do país) e os grandes do país (quem passou quem no primeiro lugar)
  morte.ts             morte de quem joga
  virada.ts            pontos de virada e resumo da vida a partir do livro-razão (e como terminou cada sonho)
  memoria.ts           memória do jogador entre vidas (reduz repetição)
  robos.ts             estratégias do túnel e análise de dilemas
  observacao.ts        o observador que só lê (etapa 03): o registro de cada comando (as opções na mesa, a escolhida, o que mudou, as áreas), a foto de cada ano (os bolsos, as empresas, a influência, o lugar, o mundo) e as oportunidades do ano (o que podia acontecer, não o que apareceu); não escreve no estado nem tira do sorteio
  perfis.ts            os perfis do jeito de jogar: dez probabilidades por vida e por janela de dez anos, com o porquê
  extremos.ts          os jogadores extremos, por medidas relativas (percentil, parte do PIB, fatia, anos de poder, gerações, áreas usadas)
  saturacao.ts         o índice de saturação de cada ano (escala, investimento, concorrência, objetivos, repetição, consequência, salário) e o esgotamento
  inspetor.ts          o inspetor (I-265): 22 tipos de erro conferidos em cada comando e em cada ano (fatos e hipóteses), só lendo; `juntarAchados` soma muitas vidas
  inteligencia.ts      o relatório de inteligência: fatos e hipóteses, com métrica, confiança e exemplo reproduzível
  rng.ts               o sorteio por ramo: cada etapa, pessoa, empresa e comando sorteia do seu (`comRamo`), e mexer numa área não muda o sorteio de outra
  mandato-sisic.ts     o mandato do conselho (nenhum, o dia a dia, tudo), a alçada, a reserva e o salário do dono (até 8% do lucro que lhe cabe no grupo)
  sisic.ts             o conselho das empresas: dez conselheiros fictícios que votam, o ano deles e a ata em até três linhas
  capital.ts           o capital do grupo: o caixa do ano pelo livro, o tamanho da empresa nova, a estrutura parada que se vende e o caixa que vai para quem tem fila
  controle.ts, uniao.ts a maioria (a cotação, a recompra, a meta de 51%, 75% ou 100%) e a fusão com troca de ações
  previsao.ts          a previsão de vendas de cada empresa, conferida com o que se vendeu
  laboratorio.ts, fronteiras.ts, horizontes.ts  a pesquisa das empresas: as perguntas, o ano dela, as descobertas, os serviços que nascem delas e as ordens da tela
  rede.ts              quem usa os serviços: o voto de cada lugar, a adesão, o concierge
  conexoes.ts, linha-noturna.ts, atlas.ts  a padaria de Helena, a van das dez, a oficina e a missão; `noticia` cita só a decisão que pesou
  escolhas-de-familia.ts planejar um filho; portugues.ts a concordância que o validador confere
  esquema.ts           esquemas Zod do conteúdo (só Node: validador, túnel, testes)
  leitura.ts           valida as fontes com o esquema e indexa
  conteudo.ts          indexa o conteúdo já lido, sem Zod (o navegador usa direto)
  validacao.ts         checagens além do esquema (leitores, sistemas, personagens, cadeias)
  manifesto.ts         o que as regras do motor leem e escrevem (para o validador) e as etapas do ano, cada uma com o que lê e escreve
  invariantes.ts       o que tem de valer depois de qualquer passo do motor: números finitos e nos limites, o dinheiro do mundo somando zero, as dívidas nos contratos, o tempo e a família coerentes, a clientela dentro do mercado (a auditoria, o túnel e os testes chamam; o jogo não)
  regras.ts            números de equilíbrio (ritmo, mortalidade, juros, família, amor…)
  constantes.ts        atributos, papéis, verbos, classes, tipos de família
  frentes.ts           a base das frentes (conteudo/frentes.json): quem paga, o preço pela economia, os limites (o que o mercado compra, o que o país constrói num ano, o imposto do dinheiro parado) e a notícia; `frente-operar.ts` recebe o comando e roda o ano; `proximos.ts` sugere três passos
  nacoes.ts, ciencia.ts, alem.ts os 194 países de verdade (fontes em `docs/paises.md`; as operações e as três alçadas), as 300 linhas de pesquisa, o espaço e os feitos
  dona.ts              de quem é o que as frentes rendem: a rede de países, o espaço e as patentes são da empresa que os montou, com o valor nela (`fr_rede`, `fr_espaco`, `fr_patentes`)
  estado.ts, salario.ts, negocios.ts, ambicoes.ts os ministérios e as licitações, o salário e o bônus do dono, os 96 nichos, os planos das pessoas
src/jogo/salvar.ts     save versionado no localStorage (zod/mini), com cópia de segurança (trocada só depois de o jogo desenhar) e a gravação da vida (o caminho não tomado); exportar e importar pelo menu; o save que não grava libera a cópia, tenta de novo e avisa; as saídas da tela de recuperação
src/jogo/observacao.ts a observação no aparelho, numa chave à parte do save: a vida que acabou refeita pela gravação com o observador, as últimas vidas inteiras e o resumo das antigas, ligar, apagar e exportar; `formato-da-observacao.ts` é o arquivo exportado (formato e versão, sem nomes)
src/jogo/compacto.ts   o livro no texto do save: os nomes uma vez só, num dicionário, e cada mudança como lista curta; desfaz na leitura, e o motor nunca vê
src/conteudo.ts        conteúdo embutido no bundle (já validado no CI)
src/arte/              o desenho em pixel (tela de 200 × 160, paleta de 32 cores, tudo por código): quadro.ts (o papel), gente.ts e corpo.ts (a pessoa e as juntas), elenco.ts (o rosto, a roupa e quem está em casa), casa.ts e lugares.ts (os fundos), cotidiano.ts (o que cada um faz na sala); encenar.ts liga a história ao desenho, e encena/ tem um arquivo por grupo de cenas (atos.ts e atos2.ts são as ações do ano, telhas*.ts as do Agir, ricos.ts a infância rica, mural.ts o que fica na parede; segundo.ts o segundo momento de cada final, escrito em depois1.ts a depois7.ts e voltaram.ts com as peças de kit.ts; conforme.ts e programas.ts o desenho que muda com a frase sorteada, e frase nova ali pede linha nova; show.ts o estádio, o comício e o trabalho do pai; sodotexto.ts as dezenove que eram só texto; novas0.ts a novas10.ts as outras 97, no mesmo formato (`Historia`: a pergunta, o ato e o que veio dele), com as peças em novas-pecas.ts; linhas.ts a frase do ano sem escolha, com um desenho para cada uma em linhas1.ts e linhas2.ts: frase nova antes dos 18 pede o seu; arraial.ts o São João e o concurso). Cena nova da infância só entra com desenho que mostre o ato; renderize e olhe antes
src/ui/                Preact: App, Abertura, Cabecalho, LinhaDoTempo, Palco, Familia, Dinheiro, Grupo (o grupo em camadas, dentro da folha Dinheiro), Carreira, Cidade (onde você mora, dentro da Carreira), PaisDeLa (a folha País de quem mora fora), Pais, Projetos (a folha Planos), Sisic (o conselho), Participacoes (quem manda em cada empresa), Horizontes (a pesquisa, uma tela só), PlanejarFamilia, EfeitoBorboleta, CartaoVida e cartaoImagem, Graficos e curvas (a vida e o país em curvas tiradas do livro), Mapa (com mapa-dados e mapa-contornos: a casa, as empresas e as pessoas), Observacao (o seu jeito de jogar, no menu); Folha (a folha que sobe, com o Fechar fora da rolagem), Fronteira (a tela de recuperação quando o desenho quebra), voltar.ts (o voltar fecha a folha), vibrar.ts (a vibração curta, com chave no menu), exportar.ts (o save que sai do aparelho), frases.ts (o que aconteceu, em frases inteiras), encenada.ts (quem entra na cena: a pessoa da história, com a idade do dia), explicar.ts (as explicações recolhidas para quem volta: classe `ensina`), Expansao (a folha das frentes), Estado (ministérios e licitações), Dono (salário, bônus, nichos), Fazer (o botão que diz por que não dá), Icones (SVG), estilo.css (tema noite e ouro)
scripts/               validar, tunel (orquestra as tarefas e analisa), tunel-vida (uma vida e as tarefas), tunel-trabalhador (um por núcleo), alcance (a cena que não apareceu, procurada em vidas jogadas do começo), auditoria (os invariantes ano a ano, em dinastias), dinastias (a bancada de longo prazo: até 100 gerações, invariantes de escala, comparação entre rodadas), observatorio (o relatório de inteligência das vidas observadas), neural/ (as redes do observatório, sem biblioteca: `jogador` aprende a jogar, `explorador` joga atrás de erros com `operacoes`, `mundo` e `prova` apontam o ano estranho, `comparar` diz o que mudou entre rodadas, `relatorio`), medidas, uma-vida, pesos (em quantas vidas cada cena coube e veio), icones (Node com TypeScript nativo); telas.cjs (a régua da tela); themis.ts (o selo dos arquivos da lei: `npm run selar -- "o motivo"`); assinar-android.sh (a troca da chave do app, desligada: `docs/chave-do-app.md`); android-emulador.sh e android-tela.cjs (o APK num Android emulado, no CI)
android/               app Android (Capacitor): o jogo vai dentro do APK, offline; capacitor.config.json na raiz; o ícone, a abertura e a janela no noite e ouro (res/values e values-night › fundo; os PNGs saem do `npm run icones`)
test/                  Vitest
```

Detalhes do motor em `docs/motor.md`; formato e guia de escrita em `docs/conteudo.md`; estado dos níveis em `docs/roteiro.md`; a arquitetura do universo de bolso (os 13 módulos e as fases) em `docs/arquitetura.md`, sobre a auditoria de `docs/auditoria-universo.md`. As leis do jogo, do dono, em `docs/visao/` (`constituicao.md`, `convivio.md`, `genese-e-retorno.md`, `panteao.md`, que diz o que falta, e `arquitetura.md`, que diz onde mora cada lei).

## Comandos

| Comando | O que faz |
|---|---|
| `npm run dev` | jogo local com recarga |
| `npm run verificar` | tudo que o CI roda: tipos, testes, validador, auditoria, túnel, build |
| `npm run validar` | só o conteúdo (esquema, ids, caminhos, leitores, personagens, cadeias) |
| `npm run auditoria` | a integridade da simulação: dinastias de até 4 gerações com o estado conferido depois de cada ano (os invariantes, as contas de cada entrada, o velório no tempo, quem age vivo, o livro fechando); `--dinastias=N --geracoes=G --extremos`; falha se achar problema; `--semente=N` joga outras (o caçador noturno, `.github/workflows/noite.yml`), e `scripts/catraca.json` guarda as dinastias que já quebraram |
| `npm run dinastias` | a bancada de longo prazo: a mesma família por até 100 gerações em nove cenários e sementes fixas, métricas por geração e onze invariantes de escala com limites absolutos; `--geracoes=N --sementes=S --comparar=ARQ.json --reproduzir=cenario:semente --estrito`; `dinastias:ci` (12 gerações) roda no `verificar` e no CI; as rodadas de referência ficam em `docs/bancada/` |
| `npm run observatorio` | o observatório: vidas de robôs em trilhas (comuns, ricas, dinastia de 8 gerações) observadas comando a comando → `docs/observatorio.md` (perfis, extremos, saturação, gargalos, incoerências, anomalias, com exemplos reproduzíveis); `--rapido`, `--vida=SEMENTE[:GERACAO]`, `--arquivo=OBSERVACAO.json` (o que o menu exporta → `dist-observatorio.md`), `--json=ARQ`, `--comparar=ANTES.json` (o que mudou desde outra rodada), `--sem-neural`; a seção "Erros encontrados" junta o inspetor, o jogador neural e a rede do mundo |
| `npm run daimon` | treina de novo a rede de quem herda sozinho (1.500 vidas) e escreve `src/motor/daimon-pesos.ts`; só quando as escolhas do jogo mudarem muito |
| `npm run tunel` | 10.000 vidas simuladas, um trabalhador por núcleo → `docs/metricas.md`; falha se uma meta quebrar (inclusive um invariante do estado em qualquer ano de qualquer vida) |
| `npm run tunel:rapido` | 2.000 vidas → `dist-tunel.md` (não toca nas métricas oficiais); `--paralelo=1` roda sem trabalhadores |
| `npm run vida -- 42 cautelosa` | imprime uma vida inteira (semente e estratégia) |
| `npm run telas -- URL` | a régua da tela: 58 critérios de interface (com a leitura do evento e as falhas tratadas) na matriz de telas e letras, contra a build no ar (`npx vite build && npx vite preview`); Playwright fora do `package.json` |
| `npm run panteao` | em quantas vidas cada lei do jogo aparece na linha do tempo; `--telas=PASTA` lê vidas jogadas no navegador por `npm run jogada -- URL PASTA [familias] [gerações]` |
| `npm run pesos` | mede em quantas vidas cada cena sorteada coube e em quantas veio; `--vidas=N --rodadas=R --gravar` acerta só o número `peso` da que quase nunca aparece (rode depois de escrever muitas cenas; em cerca de 5 min por 2.800 vidas) |
| `npm run sorte` | quanto do fim de uma vida é berço, jeito de jogar e acaso (os mesmos nascimentos, quatro estratégias, vários sorteios) |
| `npm run selar -- "o motivo"` | sela os arquivos da lei depois de uma mudança, com o motivo no registro |
| `npm run icones` | redesenha os PNGs do PWA e os ícones do app Android |
| `npm run build:android` | monta o jogo para o app Android (`dist-android`) e copia para `android/`; o APK sai no CI (`.github/workflows/android.yml`) |

Node 22.18+ roda os scripts TypeScript direto (sem build). Use só sintaxe apagável (sem `enum`, sem propriedades no construtor) e imports com `.ts`.

## Requisitos, com dono e motivo

Aqui ficam os do dono. Os do agente (decisões tomadas sozinho, que podem ser apagadas) estão em `docs/requisitos.md`: busque com grep a parte em que vai mexer.

| Requisito | Dono | Motivo |
|---|---|---|
| Uma história causada pelo jogador, em poucos minutos, no celular | dono | é o produto |
| "Eu posso tentar qualquer coisa / o mundo vai reagir" | dono | é a visão do life simulator |
| Três invariantes (um estado, um formato de conteúdo, uma causa por mutação) | dono | poucos sistemas que combinam, e a vida explicável |
| Conteúdo original, nenhum jogo citado; política fictícia e genérica | dono | identidade e risco legal |
| pt-BR leve e irônico, Brasil real (ENEM, CLT, Pix, SUS…) | dono | o público se reconhece |
| Mobile-first, uma mão, alvos ≥ 44px, claro e escuro | dono | é onde e como se joga |
| APK Android com link de download no topo do README, atualizado a cada push na `main` | dono | instalar no celular sem procurar |
| Sem backend; localStorage com versão de esquema; save antigo nunca trava | dono | custo zero e save que sobrevive a mudanças |
| Nada quebrado na `main`; CI roda tudo; nada irreversível sem perguntar | dono | a `main` é o que o jogador recebe |
| Vite + TS estrito + Preact + Vitest + Zod + vite-plugin-pwa; Pages via Actions | dono | pilha mínima e deploy automático |
| Motor puro e determinístico, em Node e navegador | dono | o túnel joga com o mesmo motor que o jogador |
| Conteúdo em JSON, validado (`npm run validar`) | dono | conteúdo escala sem código e sem quebrar |
| Toda variável lida por ≥ 2 sistemas e altera ≥ 1 decisão | dono | estado que nada decide é peso morto |
| Todo real tem contraparte: toda mudança de dinheiro diz de quem veio ou para quem foi, e as contas fecham entrada por entrada (o túnel trava o contrário) | dono (missão Universo de Bolso) | dívida com credor, orçamento do governo, caixa da empresa e taxa de gestor precisam de contas que fecham |
| Toda dívida é contrato com credor, saldo, parcela e atraso; o que se deve é o que o banco tem a receber (o túnel trava o contrário) | dono (missão Universo de Bolso) | parcela atrasada, nome sujo, garantia executada e renegociação precisam de um contrato por trás, não de um número |
| Túnel com metas e portões (saturação, assinaturas, mobilidade, dispersão, agência, toques) | dono | qualidade se mede |
| Caminho padrão em um toque; origem opcional | dono | começar rápido, e quem quiser escolhe |
| Criar o personagem escolhendo tudo: nome, sobrenome, gênero, cidade, classe, família, linhagem, irmãos, jeito e talentos (pontos) | dono | liberdade na criação; o que não se escolhe é sorteado |
| Primeira infância com decisões e consequências na ordem causal da vida real (quem cuida, vacina, fome, histórias, pré-escola → o que volta dos 5 aos 12) | dono | todos os começos eram iguais e as escolhas não mudavam nada |
| "Nova vida" (no menu, no palco, no cartão) abre a escolha da origem | dono | escolher como será a próxima vida, no começo, durante e depois |
| Testamento escolhido em vida (filho, par, amigo, sobrinhos, causa, bicho) | dono | decidir quem herda e com quem a história continua |
| O país vivo: estatísticas que se causam (crescimento, desemprego, inflação, juros, dívida, pobreza, violência, saúde e educação públicas, aprovação), governos fictícios que se alternam em eleição, o voto de quem joga, e quem governa muda as estatísticas pelas políticas | dono | o mundo inteiro vivo e integrado, com política e estatísticas que respondem a quem joga |
| Brincar de deus: jogadas de bilhões e trilhões (fundação, cura, foguete, cidade, presidente, salvar o país, fundar um país, Marte) e o mundo reagindo a elas | dono | riqueza extrema vira possibilidade, não só número; a causa de cada consequência fica no livro |
| Origens de realeza e de regime num Brasil fictício; profissões, imóveis, bens, eleições, truste | dono | liberdade de verdade e dinheiro que vira poder |
| Expansão por incremento: portões + 3 vidas do dono | dono | provar cada nível antes do próximo |
| Mais de uma empresa, empresa-mãe com centenas de subsidiárias, fusões; vender ou abrir o capital de cada uma | dono | "eu só posso ter uma empresa": o grupo vira história (comprar, juntar, listar, vender aos pedaços) |
| A empresa é pessoa jurídica: número permanente, dona (quem joga, outra empresa, uma pessoa ou o mercado) e uma sócia; a holding não opera e vive dos dividendos; nenhum ciclo de propriedade, as partes até 100%, o valor da holding é o caixa dela | dono (missão Capitalismo vivo, 11/11) | "holdings, subsidiárias reais com caixa e balanço próprios, participação direta e indireta, sem ciclos e sem passar de 100%" |
| Subsidiária não é unidade: a unidade (a fábrica, a loja, o laboratório) é um estabelecimento de uma empresa, sem caixa nem sócios; a capacidade da empresa é a soma das unidades que produzem (há invariante); a cidade pesa na estrutura e no desemprego da cidade | dono (missão Capitalismo vivo) | "esta distinção não pode ser violada" |
| Comprar a concorrente leva o controle (51%, 80% ou 100%) e a comprada continua de pé, com o número, o caixa, as unidades e a clientela; fundir é outra operação | dono (missão Capitalismo vivo) | "comprar participação e fazer uma fusão são operações distintas" |
| O peso do grupo no PIB é o valor adicionado dele (o que vendeu menos o que comprou de outras), não a receita; o que ele adiciona a mais puxa o crescimento pela metade | dono (missão Capitalismo vivo) | "o PIB deve usar o valor adicionado e evitar dupla contagem" |
| A mídia do grupo (cultura e internet) vende audiência: a campanha das irmãs sai do caixa de quem contrata e entra no de quem presta; a consolidada elimina o que uma empresa do grupo pagou a outra | dono (missão Capitalismo vivo) | "o orçamento deve sair da conta de quem contrata e entrar na conta de quem presta o serviço" |
| O conselho decide pela heurística que já existe, só dentro da autonomia e do mandato que quem joga deu, e o ano de decisões vai para o livro com quem delegou de causa; só o gestor tem rosto | dono (a autonomia e o mandato) e agente (os executivos sem rosto) | "evolua a mesa diretora sem duplicar o sistema de propostas"; cinco executivos com nome seriam uma tela de gestão |
| A compra que concentra o mercado passa pelo Cade, pelo HHI de antes e de depois (livre, aprovada, com a venda de uma unidade ou barrada); dominar não é infração | dono (missão Capitalismo vivo) | poder de mercado com regulador que olha a concentração que a compra cria |
| A filial lá fora é uma subsidiária com país: vende no mercado de lá, cresce com o ciclo de lá, paga o imposto de lá, recebe e paga com o país de contraparte, ganha com o dólar alto, tem as unidades e os empregos lá; a sanção corta a clientela e retém o dividendo; abrir pede a relação de 30 ou mais e nenhuma sanção | dono (11/11: "abrir filiais em cada país") | o grupo no mundo vira decisão, com o mundo lá fora reagindo |
| A fatia por país, setor e no mundo, os funcionários por país, o grupo e quem joga diante do PIB do Brasil e do planeta, e os 10 mais ricos e as 10 maiores empresas saem do estado (as listas são fictícias, as mesmas na vida inteira, do tamanho do país) | dono (11/11) e agente (as listas sem campo novo) | "quão rica é minha empresa em relação ao planeta, e quão rico sou em relação aos 10 mais ricos do país e das empresas" |
| Todo jogador vê o próprio lugar no país: a faixa da riqueza (a da família, inteira até os 21 e sumindo até os 30) na distribuição do Brasil real, que anda com o PIB per capita e o Gini; a primeira linha da vida diz onde a família está, e a faixa nova, a queda com causa e a volta viram linhas com o porquê; entrar no 1% e acima é marco dourado | dono (12/11: "perceptível para qualquer player") | o grupo no mundo e as listas viviam numa seção da folha, e quem não tinha empresa não tinha o que ver |
| Os marcos do grupo (mil, dez mil, cem mil e um milhão de funcionários; um quarto e metade de um mercado; 1% do mercado mundial; entrar na lista das 10 maiores e ser a primeira) entram na linha do tempo uma vez por vida, com a decisão que mais fez o grupo de causa, e cada um destrava uma história | dono (12/11) | o tamanho do grupo só aparecia em números de uma folha |
| O caixa anda em qualquer valor entre a empresa e quem a controla (aporte para baixo, dividendo extraordinário para cima) e da que é sua direto para a sua conta; os sócios de quem paga recebem a parte deles, e o valor da holding continua igual ao caixa | dono (12/11: "transferir caixa em qualquer valor da holding para minha conta e para as subsidiárias") | o dinheiro da holding só saía pela política de dividendos, e o aporte vinha em fatias fixas |
| Cada empresa do grupo que não é a de perto tem CEO com nome (do sorteio da vida e do número da empresa, sem campo no save); a carta branca é o quinto nível de autonomia: o negócio inteiro e o caixa (pede aporte à controladora abaixo de três meses de custos e manda para cima o que passa de um ano); a subsidiária nova nasce com o dia a dia delegado | dono (12/11: "mais autonomia para os CEOs das subsidiárias") e agente (o nome sem campo, as reservas) | quem manda numa subsidiária precisava de rosto e de alcance; um ano de reserva mínima pedia aporte todo ano |
| Toda empresa do grupo começa com carta branca (menos a de perto e a holding); com ela, a diretoria cresce sozinha com o caixa da empresa: a unidade do setor na cidade mais barata quando há fila de pedidos, a filial lá fora quando a empresa passa de R$ 100 milhões (uma por empresa) e a compra da concorrente inteira quando ela está barata e o Cade não barra; sem sócia (o aporte que diluiria alguém e a concorrente com sócia ficam para quem joga) | dono (12/11: "construir fábricas, filiais, lojas, escritórios e comprar concorrente por conta própria; já devem começar com autonomia total") e agente (o caixa da empresa, a sócia, as chances) | o dinheiro de quem joga não entra no que a diretoria decide; a compra inteira e o aporte sem sócia não diluem ninguém sem ser decisão de sócio |
| A holding pode contratar a dupla do valor (fictícia: Augusto Prudente e Benedito Lacerda), que decide antes das diretorias pelo investimento em valor e põe o capital para trabalhar: o caixa acima de três meses de custos sobe; cada CEO pede a obra, a filial ou a compra com o retorno esperado, e a dupla banca da holding o que paga 10% (12% lá fora; a compra até 85% do justo); com caixa livre, compra um negócio num setor em baixa; o resto fica aplicado em ações (mais na baixa) e no Tesouro, rendendo o mercado do ano; a dívida acaba, e o negócio de três anos que perde mais de 5% do valor é vendido | dono (12/11: "contratar [dois investidores reais] como CEOs, com value investing em toda a holding, acima da mesa diretora; todos se reportam a eles") e agente (os nomes fictícios, os números) | os personagens do jogo são fictícios pela regra do dono (risco legal); a filosofia é o que muda as decisões |
| Cada botão de estrutura e cada grupo de escolhas do negócio tem uma frase embaixo com o que acontece e o que muda | dono (12/11: "facilite o entendimento do que os botões fazem") | o botão dizia o que fazer, não o que acontecia depois |
| O país em números: PIB (que anda com o crescimento), população, PIB per capita, Gini e IDH, na folha País e no conteúdo | dono | o país vivo precisava de tamanho, não só de taxas; o dono pediu em 19/10 |
| Atualizações em blocos pequenos; o README diz o que a última trouxe e o que não trouxe, e o `CHANGELOG.md` guarda o histórico | dono | saber o que mudou sem ler o código |
| Tema noite e ouro nos dois modos; `--destaque` pinta fundos e `--destaque-forte` é o ouro de texto | dono (o mockup) | o ouro claro não tem contraste para texto no papel creme |
| Relação de verdade com cada pessoa: afeto, confiança, mágoa (que passa no ritmo do perdão do traço e rompe a partir de 42; o par faz as malas a partir de 45) e anos sem contato; a pessoa lembra da melhor e da pior coisa que você fez (do livro), magoada briga mais e ajuda menos; morrer magoado ou longe deixa remorso, perto deixa a despedida | dono (25/10) | "relacionamento de fato, inteligente, com progressão real e causalidade"; NPCs vivos e únicos, a morte que dói pela história, o peso de cada decisão |
| Cada pessoa tem opinião sobre quem joga, tirada do que ela viu no livro, do que todo mundo sabe e do que só quem está perto sabe; a opinião mostra o porquê e muda o que a pessoa faz | dono (25/10) | "NPCs que identificam a personalidade do player, lembram do que ele fez ou deixou de fazer e se comportam segundo o que sabem" |
| O título do Tesouro é um contrato com o governo: taxa travada na compra (o juro real, o prazo e o risco da dívida, sem o imposto), cupom na conta todo ano, o valor de volta no vencimento e a venda pelo preço do dia | dono (bloco B) | "o título comprado do Tesouro entra no balanço como ativo financeiro e paga cupom no caixa de quem comprou" |
| Quem tem coroa (o monarca do Brasil e quem é soberano da ilha) escolhe como ela recebe: o salário da Casa Real, uma parte dos impostos ou a taxa da coroa; a dotação é a renda de quem reina, paga pelo tesouro ou pela ilha | dono (bloco C) | "por que o soberano não recebe salário, parte dos impostos ou taxa da coroa" |
| A ilha que quem joga funda é uma entidade com população, PIB e imposto, que anda todo ano e passa a quem herda | dono (bloco C) | "a ilha soberana ganha população, PIB e imposto": o país fundado precisava existir depois da jogada |
| Quem governa decide a ciência (cortada, regular, prioridade: de 0,3% a 0,9% do PIB, pagos pelo Tesouro), e a tecnologia do país anda devagar com ela e com a escola e volta como crescimento, saúde pública, tração das empresas e a vaga de quem é cientista | dono (bloco D) | "usar o Tesouro do Estado para pagar pesquisa e desenvolvimento" |
| Quem governa decide a defesa (desmobilizada, regular, reforçada: −0,3 a +0,5 ponto do PIB) e encomenda sistemas de armamento, um por ano, que vão para a dívida na hora e chegam anos depois com a encomenda de causa; a capacidade das Forças Armadas anda com a política e a tecnologia | dono (bloco E) | "sistemas de armamento e guerra" |
| A coroa, o Regime e a ilha passam a quem continua a história, seja quem for (o filho, o par, o amigo, o sobrinho); a resposta vem no primeiro ano ou aos 18 (até lá, a regência), e também quando quem reina morre em vida; até a resposta, quem governava continua | dono (bloco F) | "não estou herdando o regime, a monarquia ou a soberania"; a sucessão sorteada podia levar décadas ou não vir, e o par e o amigo nunca se qualificavam |
| Tomar o poder: o autogolpe de quem é presidente (fechar o Congresso ou mudar a Constituição), o golpe de quem tem influência (liderar os quartéis ou financiar os generais) e a coroa restaurada no plebiscito; dá errado, cai ou vai preso | dono (bloco F) | "não consigo dar um golpe de Estado, tomar o poder ou governar vitalício" |
| Quando a resposta é de uma pessoa, ela decide (`"teste": { "decide": … }`): pelo vínculo, pela confiança, pela mágoa, pelo traço, pelo que acha de você, pelo que você já deu e já pediu a ela, pelo dinheiro que tem, pelo aperto e pela distância; o desfecho diz o porquê ({porque}) e aponta a entrada que pesou | dono (missão Ω2, I-123) | "NPCs que identificam a personalidade do player, lembram do que ele fez ou deixou de fazer e se comportam segundo o que sabem": o dado no vínculo não sabia de nada disso |
| O empréstimo entre pessoas é uma promissória: credor e devedor pela pessoa, saldo, parcela, vencimento e atraso; sem juros, fora de `eu.divida` e do nome sujo; entra no patrimônio; cada mudança de saldo com dinheiro anda com o dinheiro entre os dois, na mesma entrada (o túnel confere junto com as dívidas) | dono (missão Ω2, I-123: "o empréstimo entre pessoas é um contrato") | o Pix da mãe virava presente, e o empréstimo ao irmão voltava ou não por sorteio |
| Quem joga declara o que quer (os projetos, até três): as etapas são condições do estado e o que ajuda são verbos, ações e folhas que já existem; o fim (conquista, prazo vencido, a pessoa que morreu antes, a desistência) vai para o livro com o começo de causa | dono (missão Ω3, I-124: "o jogador não pode querer nada") | a vida era uma sequência de respostas; o projeto dá direção e um arco que o cartão conta |
| A empresa é um negócio: caixa, demanda, capacidade (com um ano de obra), preço, salário, qualidade, marca, marketing, P&D e exportação; vende o que a estrutura entrega, paga custos e imposto, distribui dividendos do lucro, e o valor segue os fundamentos | dono (bloco H, I-132) | "as empresas não têm caixa, não têm produto… eu só subo o patrimônio até o limite": um número que sobe não é um negócio |
| Os empregos das empresas mexem no desemprego da cidade, o imposto baixa a dívida do país, o dólar do ano entra no caixa (quem exporta recebe mais, quem importa paga mais) e a sanção fecha a exportação com a sanção de causa | dono (bloco H) | "que influencie a economia, as finanças, os personagens, a política, a geoeconomia e a geopolítica" |
| A mídia própria vende publicidade e dá influência a quem é dono; o aluguel sente a vacância; a fama de quem manda e a mídia puxam a marca | dono (bloco H) | "muito prédio que pode gerar renda e não gera, emissoras de TV e rádio; fama, influência e poder não mudam nada" |
| A rede de países, o espaço e as patentes são da empresa que os montou: rendem só para ela, entram no preço e vão com ela na venda, na fusão e na herança; nunca caem em outra do grupo sem ordem de quem joga | dono (26/12: "corrige a rede de países que paga à empresa errada"; "corrige também a renda do espaço e das patentes") | uma mercearia de R$ 182 mil recebeu R$ 2 bilhões da rede que outra empresa montou |
| O mundo tem 194 países além do Brasil, com regime, ideologia, religião e carências que as empresas atendem; as subsidiárias se expandem sozinhas nos níveis local, regional e global, dentro do limite que quem joga pôs | dono (26/12: "o jogo só tem míseros 4 países"; "minhas subsidiárias não podem criar novas ou expandir de forma autônoma") | o mundo grande e as empresas com hierarquia que decide |
| Os 194 países são os do mundo real, com nome, população e renda de verdade; os quatro blocos lá de fora também são reais, e só os membros têm bloco; o que é leitura do jogo (a linha do governo) está dito em `docs/paises.md` | dono (27/12: "quero que todos os 194 sejam de verdade, com nomes reais"; "troca os quatro blocos fictícios por blocos de verdade também") | os nomes e os números eram inventados |
| A pesquisa parte da ciência real, muda o país de verdade e não acaba (300 linhas, dez passos, gerações) | dono (26/12: "não podemos ter limites de pesquisa"; "tudo baseado em real ciência") | descoberta sem efeito é número sem resposta |
| O dono da empresa escolhe o próprio salário e o que faz com o bônus | dono (26/12) | a holding pagava sem perguntar |
| Cada real existe: as contas do país (as empresas e as famílias, os bancos, o governo, o Banco Central e lá fora) têm saldo; o dinheiro que vem de fora da vida sai de uma delas e o que vai para fora entra nela, no mesmo lançamento; a soma de todo o dinheiro do mundo é zero (o túnel trava o contrário, entrada por entrada e no fim de cada vida) | dono (bloco $, I-133) | "quero que cada real exista de fato, que cada uso movimente a economia, com emissão monetária de fato: dinheiro que tenha de onde vir e para onde ir" |
| A empresa disputa a clientela com uma concorrente que reage: ela corre atrás de quem atrai muito mais, entra na guerra de preços contra quem cobra o popular, chega nova quando o lucro é alto e quebra quando perde a briga (a clientela vem junto); cada notícia aponta a decisão de preço que a provocou | dono (bloco H2, I-134) | "o simulador de empresas precisa ser de verdade": sem concorrência, crescer era só somar |
| A empresa pega crédito no banco (dinheiro novo, como no bloco $), paga o juro real (Selic − inflação + 3) antes do imposto e 10% da dívida por ano do caixa; a dívida sai do valor | dono (bloco H2) | alavancagem é decisão: cresce mais rápido com o juro baixo e quebra mais rápido com o juro alto |
| O capitalismo integrado: cada setor compra insumo de outro (`mundo.json › setores`: `insumo`, `parteDoInsumo`), e o preço do fornecedor entra no custo; quem tem empresa no setor fornecedor compra a preço de custo; a folha anda 3% por ponto de desemprego abaixo do natural; o imposto da empresa segue a política de impostos de quem governa; o lobby (2% do valor) pode baixar a política de impostos de um governo que não é o de quem joga, uma vez, com o lobby de causa | dono (bloco H5, I-137: "o núcleo da nova grande atualização é o simulador de capitalismo") | a empresa deixa de ser uma ilha: o fornecedor, o trabalhador e o governo entram na conta, e quem joga pode mexer em cada um (comprar o fornecedor, pagar o salário, fazer lobby) |
| A influência tem três esferas tiradas do estado, sem número novo: a pessoal (6 por laço forte, 0,7 da fama), a política (o poder do cargo, 0,3 da popularidade, o lobby, a mídia própria, a linhagem) e a de negócios (12 por zero do valor da maior empresa acima de R$ 100 mil, o truste, as empresas a mais); cada uma muda uma coisa de verdade (a vaga; a eleição e o lobby; o crédito e a compra), e cada uma tem três conquistas (40, 70 e 90) que entram na linha do tempo em dourado, no epitáfio e no cartão da vida | dono (bloco ★, I-138: "o centro é o sistema de influências do player; ele deve sentir que a influência importa, e conquistas baseadas nela") | um número de influência que só pesava na eleição não se sentia; três esferas com uso e conquista viram objetivo de vida |
| A concorrente da empresa que quem joga cuida de perto tem nome e dono (o papel `rival`): o traço dele dá a garra na briga, a guerra de preços o magoa, e comprar a concorrente é pedir a ele (o pedido `aceitar`, com o porquê); quando ela quebra, ele pode pedir emprego | dono (bloco H6, I-139: "melhorar mais o sistema de capitalismo") | a concorrência era um número sem dono; com rosto, a briga vira história e a compra vira decisão de outra pessoa |
| Na bolsa, a empresa emite ações (15% em ações novas: o dinheiro vai para o caixa e a parte de quem joga encolhe), quem joga recompra a maioria (51%, com 10% de prêmio a quem vende), e a concorrente pode ser tomada numa oferta hostil, sem pedir ao dono: 35% de prêmio sobre o preço do dia, a chance pelos acionistas, pela influência de negócios e pela garra do dono; a que falha custa 5% em bancos e advogados, fortalece a rival (+10) e a magoa (+30); uma a cada três anos | dono (bloco H7, I-140: "próxima atualização de capitalismo") | a bolsa é onde o capitalismo vira jogo: o dinheiro sem dívida custa controle, e comprar sem pedir custa prêmio e risco |
| A vida pergunta o que quem joga quer dela: aos 15, o sonho (virar estrela, construir um império, governar o país, ou ainda não sei) e, com o namoro, o do amor (a casa cheia ou um amor para a vida toda); o sonho é um plano com etapas do estado e prazo longo, e o cartão da vida diz como cada um terminou | dono (bloco S1, I-141: "o player busca o Trajetória para viver nele o que de fato quer viver") | a vida respondia ao mundo e nunca perguntava o que quem joga queria; o sonho dá direção, cenas e um fim que se conta |
| O sonho realizado traz, no mesmo ano, o dia do sonho (a cena do topo, uma por sonho); o fim de qualquer sonho traz, no ano seguinte, o "e agora?" (depois do realizado) ou "o sonho que ficou" (depois do que não veio); os três pela agenda, com o fim de causa | dono (bloco S2, I-142: "cubra o tédio do player pela vida") | o sonho acabava aos 50 numa linha, e a segunda metade da vida ficava sem direção |
| O caminho do sonho é perceptível: cada etapa nova vira uma linha ✦ na linha do tempo (uma vez por contagem, com o começo do sonho de causa); quem herda um sonho acha a pasta do sonho no primeiro ano; a folha Planos e o fim do sonho dizem de quem ele era | dono (07/11: "tem que ser divertida e legal e perceptível!") | o progresso do sonho só aparecia na folha Planos, e o sonho herdado chegava como uma linha da abertura |
| O longo prazo se mede numa bancada de dinastias (até 100 gerações, cenários e sementes fixas, comparação entre rodadas) com invariantes de escala de limite absoluto: nenhuma folga que cresça com o tamanho do país | dono (etapa 02, 16/11) | "não utilize tolerâncias proporcionais que escondam erros crescentes"; o túnel joga uma vida, e os absurdos só aparecem em séculos |
| O PIB é gente vezes o que cada pessoa produz, e o que cada pessoa produz persegue uma renda potencial que anda com uma fronteira do mundo que desacelera (1,4% ao ano em 2026, 8,2 vezes a de 2026 no limite); as políticas, a escola, a tecnologia, a dívida e a violência mudam o nível, não o ritmo para sempre | dono (o pedido) e agente (a forma, I-183) | o PIB compunha 2% ao ano para sempre (10⁴⁰ em 100 gerações) e passava de 2^53; "sem simplesmente multiplicar o PIB por uma constante eterna" |
| O mercado comporta 43% do PIB de um dono só, dividido entre a carteira de quem joga e o caixa que a dupla do valor aplica; o juro da parte no Tesouro é o Tesouro que paga | dono (o pedido) e agente (a regra, I-186) | o caixa aplicado da holding rendia sem teto; a mesma regra para os dois bolsos do mesmo dono |
| O observatório só observa: lê o estado antes e depois de cada comando, nunca escreve nele nem tira do sorteio; a mesma vida, observada ou não, sai igual byte a byte (há teste) | dono (etapa 03) | "não permitir que a telemetria altere os resultados da simulação" |
| A observação fica no aparelho, numa chave à parte do save, sem nomes nem texto da vida; sai só quando quem joga exporta, e o menu liga, desliga e apaga; sem espaço, ela sai antes da cópia de segurança (o save passa na frente) | dono (etapa 03) e agente (a ordem do espaço) | "local, respeitando a privacidade; exportação voluntária; nada para serviços externos" |
| Os perfis são probabilidades por janela de dez anos, vários ao mesmo tempo; os extremos são relativos (percentil, parte do PIB, fatia, anos de poder, gerações); a saturação lê o que era possível no ano, não o que apareceu | dono (etapa 03) e agente (as medidas) | "perfis probabilísticos e dinâmicos"; "não usar valores monetários fixos como única definição"; "não confundir ausência de conteúdo com ausência de notificações" |
| O relatório do observatório diz no topo de quem são as vidas (robôs da bancada ou o arquivo de quem jogou), separa fato de hipótese e dá a confiança e o exemplo reproduzível | dono (etapa 03) | "não inventar dados de jogadores reais; não alegar aprendizagem coletiva sem dados coletivos" |
| Os conselheiros têm nomes fictícios, parecidos o bastante para o público reconhecer e sem marca, foto nem citação de ninguém | dono (25/12) | risco legal |
| Conteúdo que acrescenta de verdade ao jogo não sai: nem do que já está nele, nem das ideias que esperam em `docs/ideias.md`; no resto, o agente decide | dono (26/12) | "coisas boas para o Trajetória, que melhoram a qualidade do jogo e a experiência do player, você não tem permissão para tirar" |
| Corrigir a causa, não o número; o básico primeiro, para o jogo poder crescer | dono (25/12) | dezembro somou painéis em cima de contas e causas erradas |
| O que uma escolha causou é verdade: a continuação só cita o que aconteceu, e o porquê aponta a decisão que pesou (sem causa real, não inventa) | dono (25/12: "o jogo perdeu a ordem causal") | quem voltava a pé lia, dois anos depois, que a van ficou cara |

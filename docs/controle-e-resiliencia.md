# De volta ao controle

**Trajetória · revisão de 21 de dezembro de 2026 · referência 1.65, commit `07fe3536`**

## O que significam os 49%

No cartão antigo, a lista e o detalhe podiam discordar. A lista arredondava a participação efetiva de 31,36% para 31%. Ao abrir o cartão, o jogo dizia “Sua parte 64%” ao lado do valor de apenas 31,36% da empresa. Os 64% pertenciam à controladora imediata. Esse erro de apresentação coexistia com uma falha de gestão. O SISIC tinha regras para entrar em uma concorrente, mas nenhuma para comprar o restante de uma participação depois da entrada.

| A mesma partida na edição anterior | A cadeia e o custo na revisão atual |
|---|---|
| ![Lista mostra 31%, detalhe mostra 64%](controle/antes.png) | ![Origem dos 31,36% e efeito de recuperar a maioria](controle/cadeia.png) |

**Dinheiro → Empresas → Participação e controle** permite mudar a meta por empresa. A delegação geral passa a buscar 100% por etapas inclusive nas partidas antigas. Uma escolha explícita de pausa, 51%, 75% ou 100% permanece salva. Ao retomar o comando, as compras automáticas param. O SISIC tenta a primeira operação no fechamento. É possível abrir o cartão da empresa para negociar antes disso.

A participação econômica segue todos os caminhos de propriedade. Os votos seguem os elos de controle. Duas participações de 70% dão 49% do valor econômico da última empresa e preservam a maioria nos dois níveis. Já uma holding a 49% com uma subsidiária integral transmite 49% da propriedade e interrompe a maioria no topo. Se uma empresa seguinte for 64% da subsidiária, a parte final é 31,36%. Subir a primeira para 51% leva a última a 32,64%. Os 51% recuperam os votos da cadeia quando os elos seguintes também têm maioria.

A reprodução usa uma carteira construída para teste. A partida de origem não foi fornecida. O teste de escala monta 14 posições nos valores mostrados, de R$ 3,3 bilhões a R$ 3,9 trilhões. Doze têm 49% efetivos e duas têm 31,36%. Uma única operação na holding altera as 14. Também foram testadas duas camadas de 70% e uma subsidiária com 31% diretamente nas mãos da mãe.

## Quanto custa recuperar a maioria

| Recompra pela companhia | Troca de ações em uma fusão nacional |
|---|---|
| ![Cotação, caixa restante e confirmação](controle/lote.png) | ![Prévia do risco de diluição e da integração](controle/uniao.png) |

- A companhia que cancela ações diminui o total em circulação. Para ir de 49% a 51% sem mudar a quantidade de ações do dono, precisa retirar **1 − 49/51**, cerca de 3,92% do capital original. Na imagem, a avaliação soma R$ 18,64 milhões, incluindo as participações. O custo arredondado para cima é R$ 730.981. O caixa da holding cai de R$ 9 milhões para R$ 8.269.019. A compra pelo valor justo conserva o patrimônio inicial, observado o arredondamento.
- Uma controladora que compra diretamente 2 pontos percentuais desembolsa o preço desse bloco. A subsidiária mantém o caixa e a quantidade total de ações. A tesouraria compara os dois caminhos pelo avanço possível diante do orçamento de cada pagadora.
- A falta de votos na empresa superior adia a negociação das inferiores. O grupo pode trazer excedente de controladas integrais rentáveis. Um aporte de giro em troca de ações dilui proporcionalmente os demais sócios. Repasses internos saem do fluxo consolidado.
- A simulação separa reserva, dívida e risco de prejuízo. O preço incorpora o ciclo, o retorno e o conflito com uma sócia identificada. Na ausência de maioria, o cancelamento depende das condições simuladas dos demais acionistas. Sanção, falta de caixa ou pedido acima do teto podem bloquear um lote. As compras são limitadas a uma rodada por empresa e por ano. Atingir 100% pode levar muitos anos ou nunca acontecer.
- A opção de aporte pessoal para 51% exige uma confirmação própria. O conselho não resgata as aplicações pessoais para pagar as recompras. A transferência individual é uma decisão do jogador.

## Fusões, operação e caixa

A união de iguais antes injetava dinheiro como se fosse uma rodada de investimento. Agora a rival traz estrutura e pedidos sob os limites do mercado. Cada acionista anterior retém metade da fatia que tinha. Na absorção pelo menu, caixa, dívida, faturas e unidades passam à sucessora. A avaliação inclui as empresas abaixo dela e desconta a parcela da absorvida já detida pela compradora. Aportes, emissão de ações, venda parcial e recompra em bolsa também levam o valor indireto em conta.

Na negociação nacional, o jogador escolhe a emissora e uma companhia independente no ranking. A proposta mostra duas formas de pagamento, o risco de perder a maioria e o custo de integração. Uma concorrente já simulada muda de grupo com seu balanço. Uma grande que antes só existia no ranking ganha uma operação madura com capacidade, demanda e caixa estimados. Sua entrada antiga sai do ranking. O modelo recusa concentração que exige desinvestimento, falta de escala, pressão excessiva sobre a demanda ou insuficiência de caixa. O custo de integração de 1% e os limites de aceitação são hipóteses de jogo.

Antes das vendas, a diretoria estima despesas fixas, juros, amortização e margem sob demanda menor. Solicitações de giro são priorizadas pelo risco e limitadas pelo caixa da matriz. O segundo ano de perdas seguidas encerra o apoio preventivo. No fechamento, o SISIC compara preços, rotas de exportação, custo dos insumos, fila, capacidade, qualidade e projeções anteriores. O erro de previsão ajusta a demanda esperada. A direção pode amortizar parte da dívida, reduzir ociosidade ou financiar uma obra. A abertura automática de serviços deixou de investir exatamente o piso que aciona o evento de quebra.

A ata registra os lotes executados, os motivos de espera, o orçamento e as revisões de projetos. O fluxo de caixa lê também ordens manuais. A nova entrada anual guarda a variação líquida das participações durante a etapa empresarial. As compras futuras deixam de mudar esse valor. Os anos gravados nas versões antigas, sem essa medição, ainda usam uma estimativa.

## Comparação em 400 pares de partidas

As duas versões recebem as sementes de 1 a 100 em quatro cenários. Cada vida começa aos 24 anos com R$ 2,2 milhões, uma empresa de tecnologia de R$ 1,6 milhão, gestão ampla, autorização de serviços e teto de pesquisa de R$ 12 mil. O robô segue a mesma estratégia cautelosa por até 20 anos. A partida é salva e reaberta no décimo ano. Choques entram nos anos 6 a 8. O restante da economia e as histórias continuam livres para reagir.

**Valores medianos em milhões de reais do jogo.** As setas indicam edição anterior → revisão. A última coluna conta partidas pareadas em que o patrimônio final foi maior na revisão.

| Cenário | Patrimônio | Caixa do grupo | Lucro | Receita | Pares melhores |
|---|---:|---:|---:|---:|---:|
| Normal | 77,73 → 109,94 | 19,27 → 25,76 | 4,52 → 5,91 | 25,21 → 34,56 | 67/100 |
| Crédito caro | 34,63 → 39,64 | 11,01 → 9,36 | 2,06 → 2,06 | 11,51 → 12,46 | 57/100 |
| Recessão | 73,02 → 97,25 | 18,02 → 18,69 | 3,93 → 5,56 | 22,63 → 31,59 | 61/100 |
| Excesso de oferta | 75,64 → 116,99 | 16,31 → 19,73 | 3,94 → 7,21 | 20,65 → 34,85 | 65/100 |

| Cenário | Patrimônio P10 anterior → atual | Patrimônio P90 anterior → atual | Vidas com evento de quebra | Lucro final negativo |
|---|---:|---:|---:|---:|
| Normal | 22,54 → 36,33 | 259,76 → 325,53 | 74 → 0 | 1 → 2 |
| Crédito caro | 5,84 → 11,62 | 92,91 → 125,04 | 78 → 0 | 0 → 2 |
| Recessão | 19,77 → 29,62 | 268,52 → 331,11 | 71 → 0 | 1 → 0 |
| Excesso de oferta | 15,34 → 29,65 | 282,51 → 353,71 | 79 → 0 | 1 → 0 |

[Resultados de cada par de partidas](controle/partidas.csv) em reais. A versão nova terminou com patrimônio superior em 250 de 400 comparações. As primeiras 50 sementes de cada cenário serviram para ajustar a política. Nas 50 seguintes, a revisão venceu em 130 de 200 comparações. No grupo de crédito caro dessas 50 últimas, a diferença mediana foi pequena, R$ 37,69 milhões para R$ 38,09 milhões.

Na amostra toda, 302 partidas antes e nenhuma depois apresentaram `empresa_quebrou`. Esse evento também pode ser provocado por uma única unidade pequena. Ele permite intervenção do jogador. Contar eventos, perder o grupo inteiro e encerrar com prejuízo são medidas diferentes. O novo desempenho conserva riscos. O caixa recuou no crédito caro, quatro partidas terminaram com o grupo no vermelho e houve resultados individuais piores. As versões divergem depois de escolhas econômicas e eventos distintos, portanto a comparação mede o conjunto das mudanças.

## Ensaio de participação em 250 pares

Aqui o país fica sob o choque determinado durante três exercícios, seguidos de nove normais. É uma bancada da etapa empresarial, com juros, giro, salários e votações empresariais, sem a simulação da vida pessoal nem o rendimento das aplicações. O teste inicia com 49% na holding, 100% da indústria na holding e 64% da empresa de tecnologia na indústria. Há R$ 60 milhões na controladora e participações com valor suficiente para liquidar o primeiro lote. São 50 sementes por cenário.

**A maioria na holding voltou no primeiro fechamento em 250 de 250 casos, contra zero na versão anterior.** A meta posterior é 100%. Na edição anterior as fatias ficaram em 49% e 31,36% nos cinco cenários. As participações abaixo são medianas finais. O recuo mede a mediana da maior queda desde um pico durante os 12 anos.

| Cenário | Holding | Tecnologia efetiva | Patrimônio em R$ mi | Caixa em R$ mi | Recuo máximo |
|---|---:|---:|---:|---:|---:|
| Normal | 63,79% | 53,14% | 593,3 → 691,4 | 325,0 → 165,7 | 10,83% → 11,43% |
| Expansão | 62,27% | 53,61% | 666,8 → 861,4 | 392,8 → 196,1 | 3,88% → 4,87% |
| Recessão | 64,71% | 55,98% | 457,4 → 542,8 | 254,8 → 122,8 | 16,14% → 17,77% |
| Crise | 65,71% | 62,51% | 331,0 → 503,5 | 174,6 → 107,6 | 31,10% → 22,64% |
| Juros altos | 62,74% | 54,31% | 485,4 → 654,7 | 264,9 → 147,0 | 11,06% → 9,25% |

A reconquista consome dinheiro da companhia. A gestão conservou menos caixa livre nesse ensaio e sofreu quedas maiores em três dos cinco cenários. Quem prioriza liquidez pode fixar a meta em 51% e selecionar **Proteger** em Patrimônio do fundador. Os resultados valem para o modelo, as sementes e o capital descritos. Uma partida sem liquidez ou sem acordo não terá o mesmo desfecho.

## Revisão do jogo por proposta

O quadro segue as 15 seções da [direção do projeto](controle/direcao-sisic.txt). “Verificado” inclui funções já existentes. As alterações desta revisão estão nas seções anteriores.

| Frente | Evidência jogável ou técnica | Limite encontrado |
|---|---|---|
| 1. Experiência | A escolha da padaria altera a execução da linha noturna, a oficina e as possibilidades do herdeiro. Há aceite, recusa e alternativas. | O grau de diversão precisa de teste com pessoas. |
| 2. Versão existente | As mesmas sementes, o mesmo orçamento inicial e as mesmas estratégias foram executados em duas versões. | As imagens não revelam o caixa, as dívidas nem a árvore societária original. |
| 3. Causa e consequência | [Manifesto](../src/motor/manifesto.ts), [etapas anuais](../test/ano.test.ts), livro com contrapartes e repetição de comandos. Uma pane afeta viagens de um ano. Uma decisão de fornecimento pode afetar a órbita na geração seguinte. | O manifesto confere campos acessados e gravados. Uma relação declarada ainda precisa de teste de comportamento. |
| 4. Participações | Recompra, compra secundária, aporte, voto, reserva, custo, preço e efeito na cadeia têm [testes próprios](../test/controle.test.ts). | As negociações são regras de simulação. Uma holding sem caixa pode levar vários anos. |
| 5. Fusões e expansão | Nova oferta nacional, absorção interna, bloco de controle, dívida e concorrência. O limite do grupo segue em 24 companhias com operação individual. | Falta um mercado geral de pequenos blocos em qualquer rival. A restrição concorrencial da união nacional pode exigir uma reorganização prévia. |
| 6. Soluções públicas | A assembleia pode rejeitar um programa. Se aprovar, o Tesouro financia até três anos de execução. Sem fornecedor ou verba o serviço para. | A operação de um serviço não transfere autoridade pública ao fundador. |
| 7. Conselho e NPCs | Sete perspectivas e três cadeiras opcionais, revisão de compra, giro, preço, exportação, ordem de projetos e mandato revogável. A ata explica decisões. | As pessoas e os votos são simulações. Não há cópias exatas de executivos nem raciocínio humano geral em todos os cargos. |
| 8. Pesquisa e previsão | [Íris](../src/motor/previsao.ts) compara quatro previsores. O desvio entre vendas previstas e realizadas também afeta a próxima projeção empresarial. | O modelo neural é limitado à previsão. Não governa todos os agentes. |
| 9. Descobertas | O [catálogo](oficina.csv) tem 3.000 códigos. O teste percorre ensaio, requisitos e produção. Falhas têm custo e admitem nova tentativa. | São 30 linhas × 10 públicos × 10 técnicas, com efeitos compartilhados. Não são 3.000 histórias autorais independentes. |
| 10. Serviços e vida | Concierge, Assistente pessoal, Acesso cidadão e Rede de viagens têm assinaturas, custos e receita. Rotina, adoção e reprodução continuam sob decisão pessoal. | Quatro ramos. Faltam substitutos concorrentes para todas as ofertas e cobertura integral das atividades da vida. |
| 11. Países e governo | Oito mercados fictícios ligados a quatro blocos, sanção, diplomacia, impostos, crédito, emprego e orçamento votado. As rotas empresariais comparam custos e demanda. | Não foram acrescentados países soberanos nesta revisão. O mapa não simula todas as jurisdições reais. |
| 12. Cosmos | [Horizontes](../test/horizontes.test.ts) verifica o percurso até o pós-entropia. [Conexões](../test/conexoes.test.ts) testa a falta de autorização, financiamento, redundância e peças. | Sete dilemas e projeções de eras ainda abstraem a física e o tempo. A ficção não constitui descoberta científica real. |
| 13. Interface | Lista, cartão da empresa, painel de controle, custo antes de confirmar, histórico de patrimônio, fonte ampliada e lista de ações vinculada à ficha. | A revisão visual concentrou-se nas decisões econômicas e na legibilidade. |
| 14. Integridade | Dinastias, verificação de contrapartes e testes de migração, continuidade, falha de gravação e leitura sem rede. | A meta de custo de CPU do túnel permanece aberta. |
| 15. Entrega | Comparação com a referência, telas, testes locais e publicação condicionada à integração contínua e à instalação em Android emulado. | O emulador não reproduz todos os aparelhos. |

### Provas e limites

- A revisão do acervo encontrou três chaves repetidas que o leitor JSON descartava silenciosamente. Agora o carregador detecta duplicatas. As cenas corrigidas combinam as condições de propriedade, dinheiro e bolsa que antes podiam se sobrepor.
- A suíte local executou 703 testes em 70 arquivos. A validação registrou 733 eventos, 147 cenas de personagens, 122 ações, 2.141 escolhas, 239 linhas e 209 cadeias de três ou mais anos. A auditoria de 160 dinastias percorreu 462 vidas, 21.592 anos e 156.864 entradas sem inconsistência apontada. O maior resíduo monetário foi R$ 0,04.
- As nove dinastias de 100 gerações chegaram ao fim sem violar os 11 limites verificados por cenário. O túnel longo de 10.000 vidas encerrou com sucesso. Foram 113 verificações positivas, incluindo metas e indicadores auxiliares. O livro conferiu 4.263.615 entradas sem falha de contraparte.
- O túnel ainda marcou **11 indicadores auxiliares** abaixo da meta, contando repetições entre etapas. São custo de CPU, quantidade de toques, correlação alta da herança, variedade de trajetórias, frequência eleitoral, expansão de subsidiárias, uma sucessão de coroa e baixa frequência de emissões e ofertas hostis. O robô geral não percorreu a recompra da bolsa. A bancada dedicada testa a recompra do SISIC.
- A retomada de 50 partidas antigas, 31 com escolha pendente, passou por 1.374 comandos, 500 anos, 99 conversas e 149 reaberturas. As 50 comparações de repetição coincidiram. A inspeção dirigida de empresas usou 320 px com fonte de 140%, 360 px em tema escuro e 390 px em tema claro. Foram testadas compra, recusa, pausa, oferta mista e persistência. A verificação sem rede abriu o jogo e o mapa em cache.

- A primeira inspeção geral encontrou uma quebra de linha no balanço e quatro ações sem resposta. A rodada serial ainda encontrou uma interação sem resposta. Após encurtar a legenda e atrelar a lista à ficha que a abriu, a nova execução completou **251 medições com os 58 critérios aprovados**.
- O túnel inicial sob carga mediu 254,81 ms por vida. Repetindo a amostra de CPU do túnel em ordem anterior, atual, atual, anterior, com 240 vidas medidas depois do aquecimento em cada execução, as médias foram 153,25, 145,16, 172,74 e 191,02 ms. A variação entre rodadas é grande e a meta histórica de 30 ms permanece distante. Na bancada de 400 partidas, o tamanho mediano do arquivo salvo caiu de 494.097 para 404.696 bytes. Essas medidas vêm do ambiente de desenvolvimento.

## Como conferir

A partir da raiz do repositório com dependências instaladas e Node 24, execute os comandos abaixo. Para comparar com `07fe3536`, use uma cópia separada dessa referência e leve somente os dois scripts de medição para o diretório `scripts` dela. Os valores financeiros são reproduzíveis. Tempos e uso de memória variam com a máquina.

```bash
node scripts/impacto.ts 100 1 --detalhar
node scripts/crises.ts 50
node scripts/catalogo.ts --conferir
npm run checar
npm test -- --testTimeout=180000 --maxWorkers=3
npm run validar
npm run auditoria
npm run dinastias:ci
npm run dinastias -- --geracoes=100 --sementes=1 --estrito
npm run tunel -- --sem-arquivo
npm run build
```

As telas foram conferidas com Chromium e Playwright, servindo a pasta `dist` por HTTP local. Para repetir, use `npm run telas -- http://127.0.0.1:4291/ --paralelo=2` com o servidor nessa porta. A publicação do pacote Android é posterior ao sucesso da integração contínua. O fluxo verifica o pacote e os arquivos do jogo, instala em emulador, inicia uma vida e confere a retomada depois de fechar à força.

### Arquivos para inspeção

- [Cotação e liquidação](../src/motor/controle.ts), [fusão nacional](../src/motor/uniao.ts), [operações empresariais](../src/motor/empresa.ts) e [propriedade do grupo](../src/motor/grupo.ts).
- [Política do conselho](../src/motor/sisic.ts), [demonstrações](../src/motor/demonstracoes.ts), [participações na interface](../src/ui/Participacoes.tsx) e [ações da vida](../src/ui/Palco.tsx).
- [Teste de posse](../test/controle.test.ts), [ensaio sob choque](../scripts/crises.ts), [partidas completas](../scripts/impacto.ts), [teste das conexões](../test/conexoes.test.ts) e [validação de conteúdo](../scripts/disco.ts).

# O panteão: um nome para cada lei

Os nomes são apelidos de **regras e medidas do motor**. Nenhum é uma IA, e nenhum aparece no jogo. Servem para saber de que lei se fala e onde ela mora.

Estado: ✅ vale · 🟡 vale em parte · ⬜ falta.

## As leis de base

| Nome | Lei | Onde mora | |
|---|---|---|---|
| Logos | Toda mudança tem causa | `livro.ts`, `invariantes.ts` | ✅ |
| Ananke | Todo crédito tem débito; o dinheiro do mundo soma zero | `contas.ts`, `moeda.ts` | ✅ |
| Taxis | O ano tem ordem fixa; a morte vem antes do casamento | `manifesto.ts › ETAPAS_DO_ANO` | ✅ |
| Nomos | Há um teto de histórias por pessoa por ano | `diretor.ts`, `scripts/auditoria.ts` | ✅ |
| Nêmesis | O que se acumula devagar também é medido | `scripts/dinastias.ts`, `scripts/auditoria.ts` | ✅ |
| Petra | Robôs que forçam as leis até quebrar | `scripts/auditoria.ts`, `scripts/catraca.json` | ✅ |

## Os sete buracos

| Nome | Buraco | |
|---|---|---|
| Mirmídones | As pessoas do mundo agem pelo que querem; falta a rede (I-289) | 🟡 `familia.ts` |
| Ergane | Emprego sem vaga | ✅ `vagas.ts` |
| Nornas | Herança com soma zero e causa | ✅ `herdeiro.ts` |
| Nornas | Quem herda sai da árvore da família, não de um sorteio | ✅ `herdeiro.ts` |
| Cloto | Gente demais morre sem filhos | ✅ `familia.ts` |
| Chronos | O mundo não muda de época | ✅ `eras.ts` |
| Pênia | A pobreza quase não pesa na saúde nem nos anos de vida | ✅ `morte.ts` |

## O que dá vida

| Nome | Mecânica | |
|---|---|---|
| Kairós | A decisão grande tem prazo, e "não decidiu" vira causa | ✅ `prazos.ts` |
| Hermes | Mudar de cidade ou de país custa dinheiro e enfraquece laços | ✅ `mudanca.ts`, `fora.ts` |
| Ploutos | A inflação corrói o dinheiro parado | ✅ `economia.ts` |
| Philia | O vínculo sem atenção enfraquece | ✅ `relacoes.ts` |
| Dike | Todo crime deixa rastro, e a chance de ser pego sobe | ✅ `dike.ts` |
| Láquesis | O talento tem soma fixa por pessoa | ✅ `origem.ts` |
| Átropos | O epitáfio conta também o que não se fez | ✅ `virada.ts` |
| Gaia | Seca, colheita e epidemia por região, com causa | ✅ `gaia.ts` |
| Métis e Prometeu | A pesquisa acumulada libera a invenção, com pré-requisitos | ✅ `pesquisa.ts`, `ciencia.ts` |
| Kratos | O poder se gasta com o tempo | ✅ `poder.ts` |

## Ideias ligadas

- I-288 (as camadas do dinheiro) é de Ananke e Ploutos.
- I-289 (a rede dentro do jogo) é dos Mirmídones; antes dela, cada pessoa age por regra.
- I-290 (o observatório que ensina) fica sem servidor, pela lei 10.
- As frentes estão em `docs/ideias.md`, I-291 a I-294.

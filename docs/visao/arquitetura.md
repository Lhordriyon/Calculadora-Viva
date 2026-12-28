# A arquitetura: motores dentro de motores

O motor raiz é o Logos (`src/motor/vida.ts`): ele roda o ano. Cada patente é uma camada com um papel fixo, e cada entidade é um submotor com um dado que só ela escreve.

| Camada | Papel | No código |
|---|---|---|
| Primordiais | A lei: causa, soma zero, limites, ordem, tempo | `livro.ts`, `invariantes.ts`, `manifesto.ts`, `eras.ts` |
| Guardiões | O portão: nenhuma mudança entra sem passar | `condicoes.ts`, `validacao.ts`, os testes |
| Medidores | Leem e publicam números | `observacao.ts`, `saturacao.ts`, o túnel |
| Artífices | Propõem mudanças com causa | os módulos do ano e o conteúdo |
| Quem vive | As pessoas e quem joga | `pessoas.ts`, `src/ui/` |

**O ano:** as etapas de `manifesto.ts › ETAPAS_DO_ANO` rodam sempre na mesma ordem. Cada uma declara o que lê e o que escreve, e um teste joga vidas e confere. Quem propõe uma mudança passa por `livro.ts`, que grava quem agiu e a causa.

**A regra para crescer:** a entidade que já mora em um módulo fica nele. Só nasce arquivo novo para função que ninguém cobre, com um teste que falha sem ela e um número de antes e depois.

## O mapa

| Entidade | Módulo | Dona de | Conversa com |
|---|---|---|---|
| Logos | `vida.ts`, `livro.ts` | o ano que roda e o livro (`e.historico`) | todas |
| Ananke | `invariantes.ts`, `contas.ts`, `moeda.ts`, `morte.ts` | os limites, a soma do dinheiro, a morte | Logos, Nêmesis, Gaia |
| Chronos | `eras.ts` | `pais.saber`, `pais.epoca` | Métis, Ergane, Gaia |
| Kanon | `docs/visao/constituicao.md`, `CLAUDE.md` | o texto da lei | Autor, Petra |
| Taxis | `manifesto.ts` (as etapas do ano), `rng.ts` (um sorteio por etapa) | a ordem | Logos |
| Nomos | `nomos.ts`, `condicoes.ts`, `validacao.ts`, `invariantes.ts` | a licença para uma história acontecer | Logos, Nêmesis |
| Nêmesis | `scripts/dinastias.ts`, `scripts/auditoria.ts`, `saturacao.ts` | as medidas do acumulado | Nomos, Petra |
| Mnemósine | `livro.ts`, `src/jogo/salvar.ts`, `compacto.ts`, `memoria.ts`, `capitulos.ts` | o diário e a memória entre vidas | Nornas, Átropos |
| Petra | `test/`, `scripts/tunel.ts`, `scripts/catraca.json` | os testes e as vidas que já quebraram | Nomos, Nêmesis |
| Nornas | `arvore.ts`, `herdeiro.ts`, `sucessao.ts` | a árvore, a partilha e a fila de quem herda | Cloto, Mnemósine |
| Aidos | `src/ui/Abertura.tsx`, `src/jogo/observacao.ts`, `src/ui/Observacao.tsx` | a permissão de observar e de exportar | Krisis |
| Krisis | `krisis.ts`, `observacao.ts`, `perfis.ts`, `saturacao.ts` | o jeito de jogar e o cansaço | Agon, Aidos |
| Tyche | `rng.ts`, `caminho.ts` | o sorteio e o caminho não tomado | Taxis, Pronoia |
| Eco | `eco.ts`, `capitulos.ts`, `scripts/dinastias.ts` | os padrões entre gerações | Nornas, Mnemósine |
| Pronoia | `pronoia.ts`, `previsao.ts`, `caminho.ts`, `virada.ts` | a previsão conferida com o que veio | Tyche |
| Kairós | `prazos.ts` | a espera na agenda | Nomos, Átropos |
| Pheme | `segredos.ts`, `relacoes.ts` (a opinião) | quem sabe o quê | Éris, Dike, Philia |
| Lete | `relacoes.ts` | a mágoa que passa | Philia, Éris |
| Éris | `eris.ts`, `familia.ts`, `concorrentes.ts`, `guerra.ts` | o conflito e a causa dele | Lete, Pheme, Kratos |
| Hermes | `mudanca.ts`, `fora.ts` | o lugar de cada um e o custo de mudar | Ploutos, Philia, Métis |
| Ploutos | `camadas.ts`, `economia.ts`, `moeda.ts`, `carteira.ts`, `negocio.ts` | o dinheiro que circula | Ergane, Hermes, Ananke |
| Demiurgo | `demiurgo.ts`, `conteudo/demiurgo.json` | as histórias que ele montou | Nomos, Mnemósine |
| Philia | `relacoes.ts` | o vínculo | Lete, Hermes, Mímesis |
| Mímesis | `mimesis.ts` | o que se aprendeu de quem está perto | Philia, Cloto |
| Thymos | `familia.ts` (as vontades), `ambicoes.ts` | o que cada pessoa quer | Mirmídones, Philia |
| Dike | `dike.ts` | `eu.rastro` | Pheme, Kratos |
| Cloto | `cloto.ts`, `origem.ts`, `familia.ts`, `escolhas-de-familia.ts` | o nascimento | Nornas, Láquesis |
| Láquesis | `origem.ts` | a sorte dos talentos | Cloto |
| Átropos | `morte.ts`, `virada.ts` | o epitáfio e o que ficou por fazer | Mnemósine |
| Ergane | `vagas.ts`, `carreira.ts`, `trabalho.ts` | as vagas e a fila | Ploutos, Chronos, Métis |
| Pênia | `morte.ts`, `economia.ts` (a privação) | os anos de pobreza no corpo | Ananke, Ploutos |
| Prometeu | `ciencia.ts` (`faltaAntes`) | a invenção que abre | Métis, Chronos |
| Kratos | `poder.ts`, `coroa.ts`, `estado.ts` | o cargo e o desgaste | Dike, Éris, Doxa |
| Ethnos | `ethnos.ts` | os povos | Doxa, Chronos |
| Agon | `agon.ts` | o ritmo do ano | Krisis |
| Métis | `pesquisa.ts`, `ciencia.ts`, `laboratorio.ts` | a pesquisa acumulada | Prometeu, Ergane, Hermes |
| Gaia | `gaia.ts` | o clima de cada região | Ananke, Chronos, Ploutos, Kratos |
| Doxa | `doxa.ts` | a crença, com teto por geração | Ethnos, Pheme, Kratos, Philia |
| Daimon | `daimon.ts`, treinado em `scripts/neural/daimon.ts` | os pesos da rede | Mirmídones |
| Mirmídones | `mirmidones.ts`, `pessoas.ts`, `familia.ts`, `decisao.ts` | as pessoas | Thymos, Philia |
| Psyche | `retorno.ts`, `src/ui/`, `escolher` em `storylets.ts` | a escolha | ninguém decide por ela |
| Themis | `scripts/themis.ts` | o registro de quem tentou mexer na lei | Kanon, Petra |

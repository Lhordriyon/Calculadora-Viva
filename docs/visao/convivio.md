# O convívio: como as regras se organizam no código

| Regra | Como o código cumpre |
|---|---|
| Quem está embaixo não muda quem está em cima | Conteúdo é dado (`conteudo/`); a lei é código (`src/motor/`). O validador recusa conteúdo que foge do formato |
| Ninguém mexe direto no mundo | Só `livro.ts` escreve no estado. O artífice (uma história, uma regra) propõe; o guardião (`condicoes.ts`, `invariantes.ts`) confere |
| Medidor só publica número | O túnel, a auditoria e o observatório leem e não escrevem (há teste: a vida observada sai igual) |
| Cada dado tem um dono que escreve | `manifesto.ts` declara o que cada etapa lê e escreve; `test/ano.test.ts` confere jogando |
| Toda ação deixa rastro | A entrada do livro guarda quem agiu e a causa |
| Há orçamento de tempo | A meta é 30 ms por vida; hoje são cerca de 150. Quem estourar espera o ano seguinte |
| Nada decide por quem joga | O que uma pessoa ou o conselho decide cabe no que quem joga autorizou |
| Falha quieta é proibida | Invariante quebrado para o teste e o CI; no jogo, a tela de recuperação avisa |
| O passado é só leitura | Entrada escrita não muda |
| Regra nova prova que serve | Entra com um teste que falha sem ela e um número antes e depois |

# A troca da chave do app (I-204)

A chave que assina o APK e a senha dela estão no repositório público. Quem tem as duas pode assinar um app falso que se instala por cima do verdadeiro. Apagar o arquivo não resolve: ele continua no histórico. O que resolve é passar a assinar com outra chave.

## Como a troca funciona

O APK novo sai assinado pelas duas chaves, e a antiga apresenta a nova (`scripts/assinar-android.sh`). O jogador atualiza por cima, como sempre.

| Android | Atualiza por cima | Depois recusa o app assinado só com a chave antiga |
|---|---|---|
| 9 ou mais novo | sim | sim |
| 7 a 8.1 | sim | não: esses Androids não conhecem a passagem de chave |

A proteção vale para quem já instalou a versão com a chave nova. Quem ainda está na antiga, ou instala o jogo pela primeira vez por um link falso, não está protegido.

## A ordem

1. **O aviso no jogo** pede para guardar uma cópia da partida (`src/ui/GuardarCopia.tsx`). Só no app, uma vez por semana, até a cópia ser guardada.
2. **O ensaio:** o workflow "App Android" com "Ensaiar a troca da chave" ligado usa uma chave descartável e não publica. Confere a atualização por cima, a mesma vida depois dela e a recusa do app falso.
3. **O dono cria a chave nova**, no computador dele (precisa do Java):

   ```
   keytool -genkeypair -storetype PKCS12 -keystore trajetoria-nova.p12 -alias nova -keyalg RSA -keysize 4096 -validity 36500 -dname "CN=Trajetoria"
   ```

   A senha é escolhida na hora. O arquivo e a senha ficam guardados em dois lugares seguros, fora do repositório e de qualquer conversa. **Perder a chave é perder o poder de atualizar o app de todo mundo.**
4. **O dono guarda os dois segredos** no GitHub, em Settings › Secrets and variables › Actions: `CHAVE_NOVA` (o arquivo em base64: `base64 trajetoria-nova.p12`) e `CHAVE_NOVA_SENHA`.
5. **A virada:** `TROCAR_A_CHAVE: sim` em `.github/workflows/android.yml`. Sem os segredos, a publicação para e o APK do link continua o anterior.
6. Depois da virada, o aviso sai do jogo.

O passo 5 não tem volta: quem atualizar passa a aceitar só a chave nova.

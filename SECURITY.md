# Segurança

## De onde baixar

O jogo só é publicado em dois endereços:

- site: https://lhordriyon.github.io/Calculadora-Viva/
- app: https://github.com/Lhordriyon/Calculadora-Viva/releases/download/android/Trajetoria.apk

Um APK recebido por mensagem ou baixado de outro site não é o nosso.

## Como conferir o APK

- **A impressão digital:** o SHA-256 do arquivo está na [página da versão](https://github.com/Lhordriyon/Calculadora-Viva/releases/tag/android). Compare com `sha256sum Trajetoria.apk`.
- **A origem:** `gh attestation verify Trajetoria.apk --repo Lhordriyon/Calculadora-Viva` confirma que o arquivo saiu deste repositório.

## O que o jogo faz no seu aparelho

- A partida fica no aparelho. O jogo não tem servidor, conta, anúncio nem rastreador.
- O app pede duas permissões: internet (a janela do Android que mostra o jogo exige) e vibração.
- Um save importado é conferido campo por campo antes de abrir.

## Achou um problema?

Abra um aviso privado em **Security › Report a vulnerability**. Se a opção não aparecer, abra uma issue dizendo só que há um problema de segurança, sem os detalhes.

A chave que assina o app está sendo trocada: veja [`docs/chave-do-app.md`](docs/chave-do-app.md).

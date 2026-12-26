#!/usr/bin/env bash
# A troca da chave que assina o app (I-204). A chave antiga é pública; a nova vive só nos segredos do repositório.
# O APK sai com as duas: a antiga apresenta a nova (a passagem, "lineage"), e o app instalado aceita a atualização por
# cima. Do Android 9 em diante, depois de atualizar, o aparelho recusa o que vier assinado só com a antiga. Do 7 ao 8.1
# não existe passagem: o app continua atualizando pela antiga.
#
# Uso: bash scripts/assinar-android.sh APK_ASSINADO_COM_A_ANTIGA APK_DE_SAIDA
#   CHAVE_NOVA        o arquivo da chave nova (PKCS12), em base64
#   CHAVE_NOVA_SENHA  a senha dela
#   ENSAIO=sim        usa uma chave descartável, criada na hora e jogada fora (só para o teste)
set -euo pipefail
ENTRADA="${1:?o APK}"
SAIDA="${2:?o APK de saída}"
AQUI="$(cd "$(dirname "$0")" && pwd)"
ANTIGA="$AQUI/../android/app/trajetoria.keystore"
APKSIGNER="$(ls "${ANDROID_HOME:?}"/build-tools/*/apksigner | sort -V | tail -1)"
PASTA="$(mktemp -d)"
trap 'rm -rf "$PASTA"' EXIT
umask 077
export SENHA_ANTIGA=trajetoria

if [ "${ENSAIO:-}" = "sim" ]; then
  CHAVE_NOVA_SENHA="$(openssl rand -hex 16)"
  export CHAVE_NOVA_SENHA
  keytool -genkeypair -storetype PKCS12 -keystore "$PASTA/nova.p12" -alias nova -keyalg RSA -keysize 4096 -validity 36500 \
    -dname "CN=Trajetoria (ensaio)" -storepass:env CHAVE_NOVA_SENHA -keypass:env CHAVE_NOVA_SENHA 2> /dev/null
  echo "ensaio: chave descartável"
else
  if [ -z "${CHAVE_NOVA:-}" ] || [ -z "${CHAVE_NOVA_SENHA:-}" ]; then
    echo "✗ a troca está ligada, mas faltam os segredos CHAVE_NOVA e CHAVE_NOVA_SENHA no repositório"
    exit 1
  fi
  printf '%s' "$CHAVE_NOVA" | tr -d ' \r\n' | base64 -d > "$PASTA/nova.p12"
fi

# Da antiga só passa o que a atualização precisa: os dados do app e a permissão interna que ele declara (a das
# mensagens só dele). Sem a permissão, o Android recusa a atualização (INSTALL_FAILED_DUPLICATE_PERMISSION: o ensaio
# de 26/12 mostrou). Voltar para a antiga, não.
"$APKSIGNER" rotate --out "$PASTA/passagem" \
  --old-signer --ks "$ANTIGA" --ks-key-alias trajetoria --ks-pass env:SENHA_ANTIGA \
  --set-installed-data true --set-shared-uid false --set-permission true --set-rollback false --set-auth false \
  --new-signer --ks "$PASTA/nova.p12" --ks-key-alias nova --ks-pass env:CHAVE_NOVA_SENHA
"$APKSIGNER" sign --ks "$ANTIGA" --ks-key-alias trajetoria --ks-pass env:SENHA_ANTIGA \
  --next-signer --ks "$PASTA/nova.p12" --ks-key-alias nova --ks-pass env:CHAVE_NOVA_SENHA \
  --lineage "$PASTA/passagem" --rotation-min-sdk-version 28 --out "$PASTA/novo.apk" "$ENTRADA"
"$APKSIGNER" verify --verbose --print-certs "$PASTA/novo.apk" | grep -E "^Verifie|certificate (DN|SHA-256)|v[0-9.]+ scheme"
mv "$PASTA/novo.apk" "$SAIDA"
echo "✓ assinado com a passagem da chave antiga para a nova"

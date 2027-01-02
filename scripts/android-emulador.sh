#!/usr/bin/env bash
# O jogo num Android de verdade (emulado): instala o APK, abre, começa uma vida, fecha o app e abre de novo.
#
# Uso: bash scripts/android-emulador.sh CAMINHO_DO_APK [APK_ANTERIOR]
# Com o APK anterior (o publicado), começa uma vida nele, instala o novo por cima e confere que a vida é a mesma.
#
# Com FALSO=apk (o mesmo jogo assinado só com a chave antiga), confere que o aparelho o recusa depois da troca da chave.
# Com SO_ASSINATURA=sim, só instala um por cima do outro (para os Androids antigos, onde a WebView não abre o jogo).
#
# Com PACOTE=id e VIZINHO=apk (o APK de teste, ao lado do publicado): começa uma vida no publicado, joga no de teste e
# confere que a vida do publicado continua a mesma.
#
# Roda no CI (.github/workflows/android.yml, no disparo manual), numa máquina com o SDK do Android e KVM. Sem janela.
# Confere, nesta ordem, e sai com 1 no primeiro que falhar:
#   1. o APK instala e a atividade do jogo abre e fica na frente, sem exceção fatal no log;
#   2. o jogo desenhou: a tela não é uma cor só, e o ouro do botão principal está nela;
#   3. o botão "Nascer" existe na árvore de acessibilidade, e tocar nele começa uma vida ("Viver mais 1 ano" aparece);
#   4. depois de fechar o app à força e abrir de novo, a vida continua lá (o save ficou no aparelho).
# Imprime a versão do Android e da WebView em que rodou. O que ele não vê: um aparelho físico, o toque de um dedo, a
# vibração e a letra do sistema de quem joga.
set -euo pipefail

APK="${1:?diga o caminho do APK}"
ANTERIOR="${2:-}"
API="${API:-34}"
PACOTE="${PACOTE:-io.github.lhordriyon.trajetoria}"
IMAGEM="system-images;android-${API};default;x86_64"
SDK="${ANDROID_HOME:?ANDROID_HOME não está definido}"
BIN="$SDK/cmdline-tools/latest/bin"
ADB="$SDK/platform-tools/adb"
AQUI="$(cd "$(dirname "$0")" && pwd)"

echo "== o emulador (Android API $API, x86_64)"
yes | "$BIN/sdkmanager" --licenses > /dev/null 2>&1 || true
yes | timeout 900 "$BIN/sdkmanager" --install "platform-tools" "emulator" "$IMAGEM" 2>&1 | grep -v -E "^\[=*|^ *$" | tail -5 || true
if [ ! -d "$SDK/system-images/android-${API}/default/x86_64" ]; then
  echo "✗ a imagem do Android não foi instalada em $SDK/system-images/android-${API}/default/x86_64"
  exit 1
fi
# Uma pasta só para o aparelho virtual, a mesma para quem cria e para quem liga: na primeira rodada com o log, o
# avdmanager criou o aparelho numa pasta e o emulador procurou em outra ("Unknown AVD name").
export ANDROID_AVD_HOME="$PWD/avd"
mkdir -p "$ANDROID_AVD_HOME"
echo no | "$BIN/avdmanager" create avd --force -n trajetoria -k "$IMAGEM" --device "pixel_6" --path "$ANDROID_AVD_HOME/trajetoria.avd" > /dev/null
if [ ! -f "$ANDROID_AVD_HOME/trajetoria.ini" ]; then
  # O avdmanager com --path escreve a pasta do aparelho; o arquivo que o emulador procura aponta para ela.
  printf 'avd.ini.encoding=UTF-8\npath=%s\npath.rel=avd/trajetoria.avd\ntarget=android-%s\n' "$ANDROID_AVD_HOME/trajetoria.avd" "$API" > "$ANDROID_AVD_HOME/trajetoria.ini"
fi
echo "aparelhos virtuais que o emulador enxerga: $("$SDK/emulator/emulator" -list-avds | tr '\n' ' ')"
ls -l /dev/kvm || true
timeout 60 "$SDK/emulator/emulator" -accel-check 2>&1 | tail -3 || true
"$SDK/emulator/emulator" -avd trajetoria -no-window -no-audio -no-boot-anim -no-snapshot -gpu swiftshader_indirect -camera-back none -camera-front none -memory 3072 > emulador.log 2>&1 &
EMULADOR=$!
trap '"$ADB" emu kill > /dev/null 2>&1 || true; wait "$EMULADOR" 2> /dev/null || true' EXIT
# Até 8 minutos para ligar, vigiando o processo: se o emulador cai, o log dele explica por quê (antes, o script
# esperava o aparelho para sempre e o passo estourava o tempo sem dizer nada).
ligou=""
for i in $(seq 1 240); do
  if ! kill -0 "$EMULADOR" 2> /dev/null; then
    echo "✗ o emulador saiu antes de ligar; o fim do log dele:"
    tail -60 emulador.log
    exit 1
  fi
  if [ "$(timeout 10 "$ADB" shell getprop sys.boot_completed 2> /dev/null | tr -d '\r')" = "1" ]; then
    ligou=1
    echo "o emulador ligou em $((i * 2)) s"
    break
  fi
  [ $((i % 30)) -eq 0 ] && echo "… esperando o emulador ligar ($((i * 2)) s)"
  sleep 2
done
if [ -z "$ligou" ]; then
  echo "✗ o emulador não ligou em 8 minutos; o fim do log dele:"
  tail -60 emulador.log
  exit 1
fi
"$ADB" shell input keyevent 82 > /dev/null 2>&1 || true
"$ADB" shell settings put global window_animation_scale 0 > /dev/null 2>&1 || true
"$ADB" shell settings put global transition_animation_scale 0 > /dev/null 2>&1 || true
echo "Android $("$ADB" shell getprop ro.build.version.release | tr -d '\r') (API $("$ADB" shell getprop ro.build.version.sdk | tr -d '\r'))"
"$ADB" shell dumpsys webviewupdate 2> /dev/null | grep -i -m1 "Current WebView package" || true

abrir() {
  timeout 60 "$ADB" shell am start -W -n "$PACOTE/io.github.lhordriyon.trajetoria.MainActivity" > /dev/null || true
  sleep "${1:-20}"
}

# A árvore de acessibilidade da tela (a WebView entra nela quando alguém pede): tenta algumas vezes.
arvore() {
  for _ in 1 2 3 4 5 6; do
    # Sem apagar a anterior, a leitura que falha devolvia a tela de antes como se fosse a de agora.
    "$ADB" shell rm -f /sdcard/tela.xml > /dev/null 2>&1 || true
    : > tela.xml
    timeout 40 "$ADB" shell uiautomator dump /sdcard/tela.xml > leitura.txt 2>&1 || true
    timeout 20 "$ADB" exec-out cat /sdcard/tela.xml > tela.xml 2> /dev/null || true
    if grep -q -E "$1" tela.xml 2> /dev/null; then
      return 0
    fi
    sleep 4
  done
  return 1
}

# O que o teste viu quando reprova: os textos da tela, e não o começo do arquivo, que é sempre a mesma moldura do Android.
mostrar() {
  echo "a leitura da tela respondeu: $(tr '\r\n' '  ' < leitura.txt 2> /dev/null | cut -c1-200)"
  echo "os textos da tela:"
  grep -o -E '(text|content-desc)="[^"]+"' tela.xml 2> /dev/null | cut -c1-160 | head -60 || echo "(nenhum)"
  echo "a foto da tela (PNG em base64, entre as marcas):"
  echo "<<FOTO"
  timeout 30 "$ADB" exec-out screencap -p 2> /dev/null | base64 -w 1000 || true
  echo "FOTO>>"
}

# O centro do elemento com o texto dado ("x y"), pelos limites que a árvore diz.
centro() {
  node -e '
    const xml = require("node:fs").readFileSync("tela.xml", "utf8");
    const alvo = process.argv[1];
    for (const no of xml.split("<node ")) {
      if (!no.includes(`text="${alvo}`) && !no.includes(`content-desc="${alvo}`)) continue;
      const m = /bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"/.exec(no);
      if (m) { console.log(Math.round((+m[1] + +m[3]) / 2) + " " + Math.round((+m[2] + +m[4]) / 2)); process.exit(0); }
    }
    process.exit(1);
  ' "$1"
}

# A vida que está na tela, do jeito que a árvore diz: o nome, a idade e a cidade.
cabecalho() {
  node -e '
    const xml = require("node:fs").readFileSync("tela.xml", "utf8");
    const textos = [...xml.matchAll(/<node [^>]*>/g)]
      .map((m) => (/ text="([^"]*)"/.exec(m[0])?.[1] || / content-desc="([^"]*)"/.exec(m[0])?.[1] || "").trim())
      .filter(Boolean);
    // Quem é, a idade e a cidade: o resto da árvore depende de onde a rolagem parou.
    // Desde a tela com a cena viva, o desenho vem antes do nome e se descreve ("Você, Fulana, em casa: sala"). O nome
    // de antes da atualização, quando dado, é procurado na tela inteira: a versão publicada punha o nome logo depois do
    // título, e a nova o põe sobre a cena.
    const depois = textos.slice(textos.indexOf("Trajetória") + 1);
    const esperado = process.argv[1] ?? "";
    const nome = esperado && (depois.includes(esperado) || depois.join(" ").includes(esperado)) ? esperado : (depois.find((t) => !/^Você(,|$)/.test(t)) ?? "");
    // O cartão diz mais do que isso ("1 ano · 2027 · o que você faz?"), e o que ele diz a mais muda de versão para versão.
    const quando = (textos.find((t) => /^[0-9]+ anos? · /.test(t)) ?? "").split(" · ").slice(0, 2).join(" · ");
    console.log(nome && quando ? `${nome} | ${quando}` : "");
  ' "${1:-}"
}

# Leva a tela ao topo e espera o cabeçalho com a idade e a cidade. Sem isso, a rolagem decidia o que a árvore mostrava:
# a mesma vida saía com textos diferentes antes e depois de atualizar.
ao_topo() {
  for _ in 1 2 3; do
    "$ADB" shell input swipe 540 900 540 2000 200
    sleep 1
  done
  arvore '(text|content-desc)="[0-9]+ anos? · '
}

# Tocar no texto que está na tela.
tocar() {
  # shellcheck disable=SC2046
  "$ADB" shell input tap $(centro "$1")
}

# Vive até um ano que traz história: é no cartão dela que a tela escreve a idade e o ano ("1 ano · 2027"). O primeiro ano
# vem calmo em 35% das vidas do jogo publicado, e não traz cartão nenhum.
ate_a_historia() {
  for _ in 1 2 3 4 5 6; do
    tocar "Viver mais 1 ano"
    sleep 6
    if ao_topo; then return 0; fi
    grep -q 'Viver mais 1 ano' tela.xml || return 1
  done
  return 1
}

# Instalar por cima o APK assinado só com a chave antiga: o Android tem de recusar pela assinatura.
recusar_falso() {
  local resposta
  resposta="$(timeout 180 "$ADB" install -r "$FALSO" 2>&1 || true)"
  if echo "$resposta" | grep -q -E "INSTALL_FAILED_UPDATE_INCOMPATIBLE|signatures do not match"; then
    echo "✓ o app assinado só com a chave antiga foi recusado"
  else
    echo "✗ o app assinado só com a chave antiga não foi recusado: $resposta"
    exit 1
  fi
}

if [ "${SO_ASSINATURA:-}" = "sim" ]; then
  desde() { "$ADB" shell dumpsys package "$PACOTE" | grep -m1 firstInstallTime | tr -d '\r'; }
  timeout 180 "$ADB" install -r "$ANTERIOR"
  antes="$(desde)"
  sleep 5
  timeout 180 "$ADB" install -r "$APK"
  [ -n "$antes" ] && [ "$antes" = "$(desde)" ] || { echo "✗ a atualização não foi por cima"; exit 1; }
  echo "✓ a API $API atualizou por cima, sem desinstalar"
  if [ -n "${FALSO:-}" ] && [ "$API" -ge 28 ]; then recusar_falso; fi
  exit 0
fi

if [ -n "$ANTERIOR" ]; then
  echo "== 0. atualizar por cima da versão publicada"
  timeout 180 "$ADB" install -r "$ANTERIOR"
  abrir 25
  arvore '(text|content-desc)="Nascer"' || { echo "✗ a versão publicada não abriu na tela de nascer"; exit 1; }
  # shellcheck disable=SC2046
  "$ADB" shell input tap $(centro "Nascer")
  sleep 6
  arvore 'Viver mais 1 ano' || { echo "✗ a vida não começou na versão publicada"; exit 1; }
  ate_a_historia || { echo "✗ a versão publicada não mostrou a idade e a cidade"; mostrar; exit 1; }
  arvore '(text|content-desc)="Família' || { echo "✗ a vida na versão publicada não mostrou o cabeçalho"; mostrar; exit 1; }
  antes="$(cabecalho)"
  "$ADB" shell input keyevent 3
  sleep 4
  "$ADB" shell am force-stop "$PACOTE"
  timeout 180 "$ADB" install -r "$APK"
  abrir 25
  # O pedido da cópia (src/ui/GuardarCopia.tsx) abre uma vez sobre a vida: guarda o arquivo e confere que ele existe.
  if arvore '(text|content-desc)="(Guardar a cópia|Família)' && grep -q 'Guardar a cópia' tela.xml; then
    tocar "Guardar a cópia"
    arvore 'text="(SAVE|Save|SALVAR|Salvar)"' || { echo "✗ a tela de salvar do Android não abriu"; mostrar; exit 1; }
    tocar "$(grep -o -E 'text="(SAVE|Save|SALVAR|Salvar)"' tela.xml | head -1 | cut -d'"' -f2)"
    arvore 'Save guardado no arquivo' || { echo "✗ o jogo não confirmou a cópia"; mostrar; exit 1; }
    copia="$("$ADB" shell 'cat /sdcard/Download/trajetoria-save-*.txt' | head -c 12)"
    [ "${copia:0:10}" = '{"versao":' ] || { echo "✗ o arquivo guardado não é um save: $copia"; exit 1; }
    echo "✓ a cópia da partida foi guardada em Download, e é um save"
    tocar "Continuar jogando"
    sleep 3
  fi
  arvore '(text|content-desc)="Família' || { echo "✗ depois de atualizar, a vida não abriu"; mostrar; exit 1; }
  ao_topo || { echo "✗ depois de atualizar, a idade e a cidade não apareceram"; mostrar; exit 1; }
  depois="$(cabecalho "${antes%% | *}")"
  echo "antes:  $antes"
  echo "depois: $depois"
  [ -n "$antes" ] && [ "$antes" = "$depois" ] || { echo "✗ a vida mudou com a atualização"; exit 1; }
  echo "✓ a atualização instalou por cima e a vida é a mesma"
  if [ -n "${FALSO:-}" ]; then recusar_falso; fi
  "$ADB" shell pm clear "$PACOTE" > /dev/null
fi

OFICIAL="io.github.lhordriyon.trajetoria"
if [ -n "${VIZINHO:-}" ]; then
  echo "== 0. uma vida no jogo publicado, que vai ficar ao lado"
  TESTE="$PACOTE"
  PACOTE="$OFICIAL"
  timeout 180 "$ADB" install -r "$VIZINHO"
  abrir 25
  arvore '(text|content-desc)="Nascer"' || { echo "✗ o jogo publicado não abriu na tela de nascer"; exit 1; }
  tocar "Nascer"
  sleep 6
  arvore 'Viver mais 1 ano' || { echo "✗ a vida não começou no jogo publicado"; exit 1; }
  ate_a_historia || { echo "✗ o jogo publicado não mostrou a idade e a cidade"; mostrar; exit 1; }
  vizinha="$(cabecalho)"
  "$ADB" shell input keyevent 3
  sleep 4
  "$ADB" shell am force-stop "$PACOTE"
  PACOTE="$TESTE"
fi

echo "== 1. instalar e abrir"
timeout 180 "$ADB" install -r "$APK"
"$ADB" logcat -c
abrir 25
# O emulador às vezes perde a ordem de abrir logo depois de instalar ("Launch timeout"), e o processo nem nasce. Repete uma
# vez, e só se o jogo não caiu: queda (do Java ou nativa) reprova na hora.
if ! "$ADB" shell pidof "$PACOTE" > /dev/null && ! "$ADB" logcat -d -b all | grep -qE "FATAL EXCEPTION|Fatal signal|Process $PACOTE .*has died"; then
  echo "o Android não chegou a abrir o jogo; repetindo a ordem uma vez"
  abrir 25
fi
if ! "$ADB" shell pidof "$PACOTE" > /dev/null; then
  echo "✗ o processo do jogo não está de pé"
  "$ADB" logcat -d -t 200 | tail -60
  exit 1
fi
if "$ADB" logcat -d | grep -A12 "FATAL EXCEPTION" | grep -q "$PACOTE"; then
  echo "✗ exceção fatal no jogo:"
  "$ADB" logcat -d | grep -A25 "FATAL EXCEPTION" | head -60
  exit 1
fi
foco="$("$ADB" shell dumpsys activity activities | grep -E -m1 "topResumedActivity|mResumedActivity" || true)"
echo "na frente: $foco"
case "$foco" in
  *"$PACOTE"*) echo "✓ o APK instalou, o jogo abriu e ficou na frente, sem exceção fatal" ;;
  *)
    echo "✗ o jogo não está na frente"
    exit 1
    ;;
esac

echo "== 2. o jogo desenhou"
timeout 30 "$ADB" exec-out screencap > tela.raw
node "$AQUI/android-tela.cjs" tela.raw

echo "== 3. começar uma vida"
if ! arvore '(text|content-desc)="Nascer"'; then
  echo "✗ o botão Nascer não apareceu na árvore de acessibilidade da tela"
  mostrar
  exit 1
fi
echo "✓ o botão Nascer está na tela"
# shellcheck disable=SC2046
"$ADB" shell input tap $(centro "Nascer")
sleep 6
if ! arvore 'Viver mais 1 ano'; then
  echo "✗ tocar em Nascer não começou uma vida (o botão do ano não apareceu)"
  mostrar
  exit 1
fi
echo "✓ tocar em Nascer começou uma vida: o botão do ano apareceu"
# Vive um ano, para o save ter o que guardar além do nascimento.
# shellcheck disable=SC2046
"$ADB" shell input tap $(centro "Viver mais 1 ano")
sleep 4

echo "== 4. fechar à força e abrir de novo"
"$ADB" shell input keyevent 3
sleep 3
"$ADB" shell am force-stop "$PACOTE"
sleep 2
abrir 20
# A vida em andamento tem o cabeçalho com as folhas (com evento esperando ou não); a tela de nascer não tem.
if ! arvore '(text|content-desc)="(Família|Viver mais 1 ano|Guardar a cópia)'; then
  if grep -q -E '(text|content-desc)="Nascer"' tela.xml 2> /dev/null; then
    echo "✗ o jogo abriu na tela de nascer: a vida não ficou guardada"
  else
    echo "✗ o jogo não voltou para a vida em andamento"
  fi
  mostrar
  exit 1
fi
echo "✓ depois de fechar e abrir, a vida continua: o save ficou no aparelho"
if "$ADB" logcat -d | grep -A12 "FATAL EXCEPTION" | grep -q "$PACOTE"; then
  echo "✗ exceção fatal no jogo durante o teste:"
  "$ADB" logcat -d | grep -A25 "FATAL EXCEPTION" | head -60
  exit 1
fi
if [ -n "${VIZINHO:-}" ]; then
  echo "== 5. o jogo publicado, ao lado, continua como estava"
  "$ADB" shell pm list packages | tr -d '\r' | grep "$OFICIAL"
  "$ADB" shell am force-stop "$PACOTE"
  PACOTE="$OFICIAL"
  abrir 25
  ao_topo || { echo "✗ o jogo publicado não mostrou a vida"; mostrar; exit 1; }
  depois="$(cabecalho "${vizinha%% | *}")"
  echo "antes:  $vizinha"
  echo "depois: $depois"
  [ -n "$vizinha" ] && [ "$vizinha" = "$depois" ] || { echo "✗ a vida do jogo publicado mudou"; exit 1; }
  echo "✓ os dois estão instalados, e a vida do jogo publicado é a mesma"
fi
echo "== tudo certo no Android emulado"

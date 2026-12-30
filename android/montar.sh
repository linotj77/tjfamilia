#!/bin/sh
# Monta o APK em um Ubuntu ou Debian, sem Android Studio.
# Antes: sudo apt install default-jdk-headless aapt apksigner zipalign dalvik-exchange libandroid-23-java android-sdk-platform-23
# Uso: CHAVE=/caminho/chave.jks SENHA=/caminho/senha.txt sh android/montar.sh
set -e
cd "$(dirname "$0")"
JAR=${ANDROID_JAR:-/usr/lib/android-sdk/platforms/android-23/android.jar}
M=$(mktemp -d)
mkdir -p "$M/assets" "$M/classes"
cp -r ../index.html ../app.js ../aparelho.js ../dados.js ../ideias.js ../ideias2.js ../manifest.webmanifest ../fontes ../icones "$M/assets/"
javac -nowarn -source 8 -target 8 -bootclasspath "$JAR" -encoding UTF-8 -d "$M/classes" src/br/adoracaoemfamilia/*.java
dalvik-exchange --dex --min-sdk-version=24 --output="$M/classes.dex" "$M/classes"
aapt package -f -M AndroidManifest.xml -S res -A "$M/assets" -I "$JAR" -F "$M/a.apk"
(cd "$M" && aapt add a.apk classes.dex >/dev/null)
zipalign -f 4 "$M/a.apk" "$M/b.apk"
apksigner sign --ks "$CHAVE" --ks-pass "file:$SENHA" --min-sdk-version 24 --v2-signing-enabled true --v3-signing-enabled true --out ../baixar/adoracao-em-familia.apk "$M/b.apk"
echo "Pronto: baixar/adoracao-em-familia.apk"

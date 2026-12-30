#!/bin/sh
# Gera a pasta receptor/, a página que o Google Cast abre dentro da TV. Rode depois de mudar index.html, app.js, aparelho.js ou dados.js.
set -e
cd "$(dirname "$0")/.."
mkdir -p receptor
sed -e 's|<head>|<head><base href="../"><script>window.RECEPTOR=true</script><script src="https://www.gstatic.com/cast/sdk/libs/caf_receiver/v3/cast_receiver_framework.js"></script>|' \
  -e '/<script src="cast.js">/d' -e '/<script src="ideias2\{0,1\}.js">/d' -e '/rel="manifest"/d' \
  -e 's|<script src="aparelho.js">|<script src="android/antigo.js"></script><script src="receptor/aparelho.js">|' \
  -e 's|src="dados.js"|src="receptor/dados.js"|' -e 's|src="app.js"|src="receptor/app.js"|' index.html > receptor/index.html
for f in app aparelho dados; do ${ESBUILD:-npx --yes esbuild@0.25.0} --target=chrome60 --charset=utf8 --log-level=error "$f.js" --outfile="receptor/$f.js"; done
echo "Pronto: receptor/"

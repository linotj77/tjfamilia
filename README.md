# Adoração em família

Aplicativo para montar e exibir noites de estudo da Bíblia em família. Tem mais de 1.600 ideias prontas para crianças, adolescentes, casais e a família toda, com links para o jw.org e para a Biblioteca On-line.

Projeto pessoal, sem vínculo oficial com o jw.org.

## Colocar no ar (GitHub Pages)

1. Envie todos os arquivos desta pasta para a raiz do repositório, na branch `main`.
2. No GitHub, abra **Settings > Pages**.
3. Em **Source**, escolha **Deploy from a branch**, depois `main` e `/ (root)`, e salve.
4. Em alguns minutos o aplicativo abre em `https://linotj77.github.io/tjfamilia/`.

No plano gratuito do GitHub, o Pages exige repositório público.

## Instalar

- **Android:** baixe [`baixar/adoracao-em-familia.apk`](baixar/adoracao-em-familia.apk), abra o arquivo e toque em **Instalar**.
- **iPhone ou iPad:** abra no Safari, toque em **Compartilhar** e em **Adicionar à Tela de Início**.
- **Computador:** no Chrome ou Edge, clique no ícone de instalar na barra de endereço.

## Onde ficam os dados

Projetos, nomes, respostas, imagens e vídeos ficam só no aparelho. Nada é enviado para um servidor. Use **Salvar cópia** e **Receber projeto ou cópia** para trocar de aparelho. Não coloque o arquivo da cópia neste repositório: ele contém os nomes da família.

## Estudo em uma aba

**Exibir** abre só o estudo em outra aba, para transmitir à TV. No aplicativo Android, o projeto passa para o navegador na parte do endereço depois do `#`, que não é enviada a nenhum servidor. **Guardar no aplicativo** leva as respostas de volta.

## TV com Android (Mi TV Stick e outras)

1. Na TV, instale o aplicativo **Downloader** e abra nele `linotj77.github.io/tjfamilia/tv.apk`.
2. Abra o **Adoração em família** na TV e deixe na tela de espera.
3. No celular Android, abra o aplicativo, toque em **Exibir** e em **Transmitir para a TV**.

Celular e TV conversam direto pelo Wi-Fi de casa (porta 47630), sem internet e sem Chromecast. A TV só aceita conexões enquanto o aplicativo está aberto nela.

## TVs com Google Cast, pelo aplicativo Android

O aplicativo procura as TVs no Wi-Fi e abre nelas a página `receptor/`, sem passar pelo Chrome (`android/src/.../Cast.java` e `BuscaCast.java`). O Application ID fica em `Cast.java` e em `cast.js`.

## TVs com Google Cast, pelo Chrome

1. Em <https://cast.google.com/publish>, crie um **Custom Receiver** com a URL `https://linotj77.github.io/tjfamilia/receptor/` e publique.
2. Coloque o Application ID em `cast.js`.
3. Depois de mudar o aplicativo, rode `sh android/receptor.sh` para atualizar a página da TV.

## Arquivos

| Arquivo | O que faz |
|---|---|
| `index.html` | Telas e visual |
| `app.js` | Funcionamento: montar, exibir, jogos, cópia de segurança |
| `aparelho.js` | Imagens e vídeos guardados no aparelho |
| `dados.js`, `ideias.js`, `ideias2.js` | Tipos de etapa e ideias prontas |
| `sw.js` | Uso sem internet. Aumente a versão em `CACHE` a cada mudança |
| `manifest.webmanifest`, `icones/` | Instalação e ícones |
| `android/` | Código do aplicativo Android e `montar.sh`, que gera o APK |
| `baixar/` | APK pronto para instalar |
| `fontes/` | Fredoka e Nunito Sans (licença SIL Open Font) |

Para testar no computador: `python3 -m http.server` nesta pasta e abra `http://localhost:8000`.

## Atualizar o APK

Aumente `versionCode` e `versionName` em `android/AndroidManifest.xml` e rode `android/montar.sh` com a mesma chave de assinatura. A chave não fica neste repositório: sem ela, o Android não aceita atualizar por cima.

# Novenário — Dies natalis

Aplicativo web instalável (PWA) para acompanhar novenas, calendário e catálogo de santos.

## Publicar no GitHub Pages

1. Envie **todo o conteúdo desta pasta** para a raiz do repositório, preservando a pasta `retratos/`.
2. No GitHub, abra **Settings → Pages**.
3. Em **Build and deployment**, selecione **Deploy from a branch**.
4. Escolha a branch `main` e a pasta `/ (root)`, depois salve.
5. Aguarde a publicação e abra o endereço HTTPS do GitHub Pages.

## Instalar

- **Android:** abra o site no Chrome e use “Instalar aplicativo” ou “Adicionar à tela inicial”.
- **iPhone/iPad:** abra o site no Safari, toque em Compartilhar e escolha “Adicionar à Tela de Início”.

A instalação e o funcionamento offline dependem de o site estar publicado em HTTPS. Abra o aplicativo online pelo menos uma vez para que os recursos sejam armazenados para uso offline.

## Arquivos principais

- `index.html`: interface e conteúdo do aplicativo.
- `manifest.json`: nome, cores, atalhos e ícones do PWA.
- `sw.js`: cache e suporte offline.
- `icon-192.png` e `icon-512.png`: ícones do aplicativo.
- `apple-touch-icon.png`: ícone para a tela inicial do iOS.
- `favicon.svg`: ícone da aba do navegador.
- `retratos/`: imagens do catálogo.

Ao publicar uma atualização importante, altere `CACHE_VERSION` no início de `sw.js` para renovar o cache dos dispositivos.


## Versão 4 — leitura facilitada

- Tipografia ampliada e com peso maior, especialmente para leitura em telas pequenas.
- Contraste reforçado em textos, rótulos e botões.
- Espaços verticais reduzidos entre seções, cartões e títulos.
- Orações e biografias em fonte sem serifa mais nítida.
- Cache offline atualizado para todos os retratos mapeados.

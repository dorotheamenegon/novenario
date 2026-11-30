# Como preparar o NOVENÁRIO para funcionar offline

O NOVENÁRIO agora guarda no aparelho os arquivos necessários para continuar funcionando sem internet.

## Primeira preparação (obrigatória)

1. Publique o conteúdo completo deste pacote no GitHub Pages. Não renomeie `index.html`, `manifest.json`, `sw.js` ou a pasta `retratos`.
2. Abra o endereço HTTPS do GitHub Pages com Wi-Fi ou dados móveis ligados.
3. Aguarde o carregamento inicial terminar. O Service Worker baixa o aplicativo, os ícones e os 111 retratos incluídos neste pacote.
4. Feche e abra o site novamente. Se instalou o PWA, abra também pelo ícone da tela inicial.
5. Desligue Wi-Fi e dados móveis e teste: Hoje, Calendário, Santos, biografias, orações e retratos.

## O que funciona sem internet

- Tela Hoje, calendário e catálogo de santos.
- Biografias, orações e retratos que estão incluídos no pacote.
- Intenção pessoal, preferências e marcação dos dias rezados, salvos localmente neste aparelho/navegador.

## Importante

- O primeiro acesso precisa ser online. O cache não pode ser preparado se o aparelho nunca abriu o site publicado.
- O acesso deve ser por HTTPS (GitHub Pages), não abrindo o arquivo `index.html` diretamente no computador.
- Os dados salvos localmente não são sincronizados automaticamente com outros aparelhos.
- Se o navegador apagar os dados do site, o cache e os dados locais podem ser removidos; basta abrir novamente online para baixar o conteúdo.
- Quando publicar uma atualização futura, o `sw.js` deve receber uma nova versão em `CACHE_VERSION` para renovar o cache.

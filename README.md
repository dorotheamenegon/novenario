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


## Versão 5 — correções de conteúdo

- Datas corrigidas para o aniversário de morte: Francisco Spinelli, Maria da Conceição de São Jaime, Conchita Barrecheguren e Nicolò Rusca.
- Títulos atualizados: São Rafael Arnáiz, Beato Lolo, Venerável Pio XII, Venerável Luigi Rocchi, Venerável Amparo Portilla e Venerável Madre Elísea.
- Oração em cordel de Madre Escolástica substituída pela oração-modelo; as orações-modelo agora aparecem como "não oficial".
- Fichas sem dados deixam de mostrar "não confirmado" e ganham o aviso "ficha em construção".
- Leitor de tela: removido o aria-live do conteúdo inteiro. O app atualiza o dia ao voltar do segundo plano.


## Versão 6 — leitura e layout

- Botão "Aa" (topo e na oração): tema automático, claro ou noturno; tamanho e tipo de letra da oração. A escolha fica salva no aparelho.
- Tela inicial mais enxuta: introdução em uma linha, campo de intenção compacto e "Como funciona" recolhido. As novenas de hoje aparecem logo.
- Título do santo fora do nome (fica só na linha de baixo), sem cortar sobrenomes. Cruzinha removida dos retratos.
- Detalhe: botão "Rezar agora" e, com novena em andamento, a oração vem antes da biografia.
- Lista de santos ordenada pelo próximo aniversário de morte (ou A–Z); a posição da rolagem volta ao retornar do detalhe.
- Calendário com "Ir para hoje"; contagem de dias rezados na tela inicial; botão de instalar some quando o app já está instalado.
- Retratos reduzidos para no máximo 320 px (de 8,7 MB para cerca de 1 MB).
- Faltam no repositório os retratos de: Teresa Jornet, Teresa Neumann, Teresa Verzeri, Teresa Zavagli, Tibúrcio Arnáiz, Timóteo Giaccardo, Úrsula Ledóchowska, Van Thuan e Vasyl Velychkovsky.


## Versão 7 — funcionamento offline reforçado

- O Service Worker pré-carrega o HTML, o manifesto, os ícones e os 111 retratos existentes no pacote.
- As imagens usam caminhos relativos (`./retratos/...`), compatíveis com repositórios de projeto do GitHub Pages.
- A interface não depende mais de fontes do Google: usa fontes instaladas no aparelho, portanto não precisa de internet para renderizar o texto.
- Ao navegar sem conexão, o Service Worker abre a cópia local do aplicativo.
- Os nove retratos que faltavam no ZIP de origem foram recuperados do acervo anterior e incluídos novamente no pacote.

### Preparar o uso offline

1. Publique todos os arquivos na raiz do repositório, mantendo a pasta `retratos/`.
2. Abra o endereço HTTPS do GitHub Pages com internet.
3. Aguarde alguns instantes para o navegador guardar os 111 retratos e os arquivos principais. A instalação do cache só termina depois que todos forem guardados.
4. Feche e abra novamente o site ou o aplicativo instalado.
5. Faça um teste desligando Wi-Fi e dados móveis. O catálogo, as orações e os retratos devem continuar disponíveis.

O Service Worker não funciona abrindo o `index.html` diretamente como arquivo local (`file://`). É necessário acessar o site publicado em HTTPS. A intenção pessoal e os dias rezados ficam salvos no armazenamento local do navegador/aparelho; não são sincronizados automaticamente entre dispositivos.


## Versão 8 — correção dos retratos e cache offline

- Corrigida a resolução dos caminhos dos retratos em GitHub Pages, inclusive em repositórios publicados em subpastas.
- Atualizada a versão do cache para `novenario-v8`, removendo o cache anterior após ativação.
- O pré-cache de retratos agora é feito individualmente: um arquivo ausente não impede a instalação do Service Worker.
- Os 111 retratos referenciados pelo catálogo foram conferidos contra os arquivos incluídos no pacote.


## Versão 10 — revisão de dezembro — orações personalizadas

- Foram acrescentadas 81 orações originais, personalizadas a partir das biografias disponíveis.
- Cada texto é identificado no aplicativo como oração de devoção particular, não como oração oficial ou litúrgica.
- Quando existe fonte institucional consultada, o perfil apresenta um link para a biografia. Em alguns casos, também há link para oração institucional publicada pela causa ou congregação.
- O Service Worker foi atualizado para `novenario-v9`.
- `manifest.json` e `favicon.svg` foram restaurados no pacote; o núcleo PWA não depende de fontes externas do Google.
- Foram corrigidas as fichas de Maria Margherita Diomira do Verbo Encarnado, Tecla Merlo e Maria Addolorata Luciani, conforme fontes institucionais.
- Consulte `ORACOES-PERSONALIZADAS.md` e `FONTES-BIOGRAFICAS-E-NOTAS.md` para revisar os textos e as fontes.


## Revisão de dezembro (versão 10)

O calendário de dezembro foi revisto: 12 orações oficiais ou institucionais foram preservadas por meio de trechos de referência e links para os textos integrais; Maria Margherita Diomira recebeu uma oração original de devoção particular. Foram atualizados os títulos canônicos de Madre Bernarda Heimgartner, Padre Rodolfo Komorek e Padre Libério Rodrigues Moreira. Consulte `REVISAO-DEZEMBRO-2026.md` para as fontes e notas editoriais.

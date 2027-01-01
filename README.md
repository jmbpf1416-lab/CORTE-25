# Corte 25 — Estúdio 1.9.2 Resolvida · Dias de Brawl

Abra o arquivo Corte25-1.9.2.html no Chrome. Para recriá-lo a partir do código, rode `python3 portable.py`. Para servir os arquivos separados, rode `python3 -m http.server 8000 --directory dist` e abra http://localhost:8000. Mantenha a mesma origem do navegador para acessar os projetos salvos.

## Dias de Brawl

1. Selecione **Dias de Brawl** e escolha 9:16 para Shorts ou 16:9 para vídeos.
2. Em **Modelos e roteiros**, escolha o Brawler, Fute-Brawl ou Pique-Gema. Use **Usar exemplo**, ajuste as falas e monte o vídeo. Em **Cenas**, escolha o fundo da cartela.
3. Em **Pins e mapas**, filtre por modo ou procure o nome em inglês ou ID. Há versões de um mesmo mapa em vários modos, inclusive antigos. Selecione o modelo, uma vaga e o pin. Os exemplos ilustram o layout. Você decide o ranking e a equipe.
4. Salve em PNG ou insira após a cena. A imagem fica incorporada ao projeto. Para mudar a composição, crie outro cartaz.
5. A capa do canal fica em Thumbs. Os cinco efeitos ficam no banco de sons.

A biblioteca contém 3.381 pins e 1.333 mapas incorporados. As imagens desta edição estão nos pacotes pin-*.js e map-*.js de dist/brawl. A galeria funciona offline. Novos pins de atualizações futuras podem exigir internet. Ao abrir Pins e mapas, o navegador consulta a versão pública mais recente se já passaram seis horas desde a última verificação bem-sucedida. **Atualizar pins** força uma consulta. O navegador guarda os dados dos novos pins localmente. As imagens dependem de publicação no CDN. Se a fonte mudar ou ficar indisponível, use o catálogo salvo. Esta atualização não modifica a versão do editor. A gravação de exemplo jax.mp3 é opcional e não acompanha o projeto original.

## Créditos e testes

Dados de [Brawl Cosmetics](https://brawlcosmetics.com/catalog/pins.json), imagens de [BSInfo](https://github.com/lot-xq/BSInfo-CDN), mapas de [Brawlify](https://github.com/Brawlify/CDN) e [BrawlTools](https://api.brawltools.net/maps). A atualização consulta [Brawl Stars Assets](https://github.com/tailsjs/brawl-stars-assets). Brawl Stars pertence à Supercell. Este material é de fãs, sem patrocínio ou aprovação da Supercell. Consulte a [política de conteúdo de fãs](https://supercell.com/en/fan-content-policy/).

Gere o HTML antes de rodar `node tests/brawl.js` e `node tests/arena.js` e `node tests/galeria.js` com Playwright e Chromium. A segunda suíte simula uma nova versão e uma falha de conexão.

## Mídia da internet · 1.9.1

1. Em **Mídia → Da internet**, cole o endereço HTTPS direto de um arquivo autorizado e escolha **Carregar prévia**. Essa etapa transfere o arquivo inteiro pela conexão do aparelho, com limite de 80 MB e 120 segundos. A prévia mostra nome, tamanho, resolução e duração de vídeos.
2. Escolha **Baixar arquivo original** para guardar uma cópia sem recompressão. Para editar sem baixar uma segunda vez, escolha **Usar na montagem**. Você pode adicionar uma cena ou substituir a atual mantendo sua duração e legenda.
3. **Short • 9:16** e **Vídeo • 16:9** mudam o formato do projeto inteiro. O padrão mantém o formato atual. A opção **Limpar** remove apenas a prévia.
4. Nos resultados do Wikimedia Commons, escolha **Prévia e download** para obter o original. A inserção pelo resultado inclui créditos. Para links colados e arquivos locais, revise a licença e preencha os créditos manualmente.

O navegador precisa conseguir ler e decodificar a mídia. A ferramenta aceita JPG, PNG, WebP, GIF, AVIF, MP4, WebM, MOV e OGV compatíveis. O arquivo original mantém sua resolução. A resolução da exportação de vídeo do projeto permanece a do editor.

Páginas do YouTube Shorts e de outras redes sociais não são links diretos. Se o servidor bloquear o acesso por CORS ou exigir login, use a opção oficial de download quando disponível e importe a cópia autorizada em **O link não abre?**.

O navegador conecta-se ao servidor da mídia sem enviar cookies de sessão ou o endereço da página do editor. O link colado não é incluído no projeto salvo. O arquivo inserido ocupa espaço no armazenamento local ao salvar.

## Como usar

- Em **Produção**, escolha o modelo da cena ou aplique ao projeto inteiro. O modelo define paleta, fonte e estilo das legendas e dos cartões. A direção automática escolhe uma câmera por ação e número de personagens. Os controles manuais continuam disponíveis.
- Em **Cenas**, escolha um gesto. Em **Produção**, ajuste expressão, sombras e boca. A boca segue a intensidade da narração ou do trecho Jax. A palavra destacada usa o tempo da legenda dividido entre as palavras. Os dois recursos são aproximações.
- Para animar, grave dois ou mais pontos em segundos locais do clipe. O editor interpola deslocamento, escala, giro e opacidade da imagem. Títulos e legendas ficam separados.
- Gere oito compassos com estilo, andamento e instrumento principal. Ouça antes de substituir a música. No **Banco de sons**, edite as camadas dos efeitos.
- Em **Thumbs**, selecione a altura do título. A área de proteção inicial é estimada pela composição. Toque em **Marcar rosto ou objeto** e depois na imagem para ajustar. A marca só aparece na prévia.
- Em **Produção**, confira os avisos antes de exportar. A análise de textos é estimada. Para o lote, salve cada projeto, liste os salvos e marque a seleção. Deixe a aba ativa e baixe cada resultado antes de fechar. O navegador precisa suportar o formato de gravação.
- A recuperação automática guarda o último rascunho local por canal, sujeita ao espaço disponível. Para recuperá-lo, abra **Meus projetos** antes de fazer novas edições. Salve versões importantes com nomes diferentes. A memória de personagens também fica neste navegador.

## Claude

Copie o pedido de **Criar com Claude**, cole o JSON de resposta e revise a montagem. A integração funciona por texto. Exemplo de cena com opções da 1.9 em `dist/bridge.js`:

```json
{"formato":"9:16","cenas":[{"segundos":3,"visual":"Dois amigos na praça","fala":"Olha quem chegou!","acao":"Comemorar","dupla":true,"cameraAuto":true,"expressao":"Alegria","sombra":true,"forca":55,"boca":true,"modelo":true,"palavras":true,"efeito":"Vento","quadros":[{"p":0},{"p":1,"z":106}]}]}
```

## Arquivos locais

Esta cópia pública não inclui a configuração privada de hospedagem nem as mídias dist/jax.mp3, dist/hikaru.jpg e dist/blitz.webm. Para usar as falas gravadas e os dois exemplos de xadrez, restaure esses arquivos do ZIP privado. Não publique as mídias sem autorização.

## Testes

Com Node, Playwright e Chromium instalados, execute `node tests/internet.js`, `node tests/production.js` e os cinco arquivos `tests/bug-00N.js` individualmente. Cada arquivo usa uma nova página. O histórico está em [CHANGELOG.md](CHANGELOG.md).


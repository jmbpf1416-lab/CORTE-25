# Corte 25 — Estúdio 1.9

A versão 1.9 parte da 1.8.1. Para abrir o editor, execute `python3 -m http.server 8000 --directory dist` e visite `http://localhost:8000`. Projetos ficam na origem do navegador que os criou.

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

Com Node, Playwright e Chromium instalados, execute `node tests/production.js` e os cinco arquivos `tests/bug-00N.js` individualmente. Cada arquivo usa uma nova página. O histórico está em [CHANGELOG.md](CHANGELOG.md).


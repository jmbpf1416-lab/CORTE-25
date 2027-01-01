# Registro de alterações

Cada entrada informa data, autor, bug, arquivos, motivo e teste. A revisão 4 original é o commit `84e64e9`.

Testes: `node tests/bug-001.js` (um arquivo por bug; precisam do Playwright com Chromium). Para testar outra versão: `APP_DIR=/caminho/dist node tests/bug-001.js`.

## 1.9.2 Resolvida · 01/01/2027 · Dias de Brawl

A galeria mostra miniaturas dos mapas e os pins da equipe. Os 3.381 pins e 1.333 mapas estão no pacote e no HTML portátil. O teste tests/galeria.js verifica as imagens sem internet, a seleção no celular e a exportação.

## 1.9.2 · 01/01/2027 · ChatGPT — Dias de Brawl

- Sexto perfil adicionado ao fim das listas para preservar os índices dos projetos antigos. Inclui três roteiros, três fundos, modelo de legendas, capa, cinco efeitos e integração com o roteiro JSON.
- Biblioteca com busca, montagem de cartazes em quatro modelos, atualização de pins, cache do catálogo e inserção de PNG. Arquivo portátil gerado por portable.py.
- Testes em tests/arena.js e tests/brawl.js.

## 1.9.2 · 01/01/2027 · ChatGPT — BUG-006

- Em `dist/world.js`, os dois cantos da boca do rosto sorridente agora acompanham a expressão. Ficam para cima em Alegria e Do elenco, para baixo em Raiva e Tristeza e ocultos em Espanto e Sono. O brilho dos olhos fica oculto em Sono e volta ao mudar de expressão.
- O teste `node tests/bug-006.js` usa o Three.js do projeto para conferir os dois lados do rosto, as trocas de expressão sem recriar a cabeça e o retorno do brilho nos três rostos.

## 1.9.1 · 01/01/2027 · ChatGPT

Sugestão do criador do Corte 25 para baixar e usar imagens e vídeos pela conexão do próprio aparelho.

- Em dist/index.html e dist/internet.js, adicionei transferência por link HTTPS, progresso, cancelamento, validação do tamanho e formato, prévia, download do original e importação local alternativa. Para reduzir o uso de memória, adotei o limite de 80 MB da biblioteca para todos os arquivos desta ferramenta.
- Permiti escolher 9:16 para Shorts, 16:9 ou manter o formato atual. Ao substituir uma cena, o editor conserva duração e legenda. O novo arquivo começa no início e em velocidade normal.
- Em dist/library.js, incluí a opção de obter o original de um resultado do Wikimedia Commons e manter os créditos ao inserir. Em dist/editor.js, a prévia pausa ao trocar de aba ou iniciar a reprodução. Em dist/production.js, digitar links não grava rascunhos.
- tests/internet.js exercita a interface com imagens e vídeo WebM gerados localmente e respostas de rede simuladas, inclusive falhas e cancelamento. As rotinas anteriores estão preservadas.

## 1.9 · 01/01/2027 · ChatGPT

Base pública 1.8.1. Os campos de cena novos são opcionais.

- Direção, expressão e movimento. Em dist/world.js, dist/voz.js e dist/index.html, incluí sombras graduáveis de contato e de chão, cinco gestos, expressões e movimento de boca por volume. Mantive os caminhos WebGL e de desenho por software.
- Produção. Em dist/production.js, dist/library.js e dist/editor.js, incluí escolha de câmera, modelos para Blocksville, Por Dentro da Lupa, POP Story, Dias Geométricos e Mate em Mil, destaque temporizado de palavras, avisos de legenda e revisão de exportação. A memória local guarda personagens. O rascunho de cada canal fica separado dos projetos nomeados. A fila gera um link de download por gravação e restaura a edição anterior.
- Imagem. Em dist/cut.js e dist/production.js, interpolei cinco propriedades por quadro-chave e preservei os pontos ao dividir o clipe. Em dist/thumb-art.js e dist/thumbs.js, incluí posições superior e inferior e aviso de interseção com a área estimada ou marcada.
- Som. Em dist/sound-bank.js e dist/production.js, reutilizei a síntese e a codificação WAV para trilhas instrumentais locais e sete efeitos editáveis de vidro, fogo, motor, água, vento, relógio e lâmina.
- Claude. Em dist/bridge.js, ampliei o pedido e a validação de JSON com gestos, câmera, expressão, voz, sombras, modelo, palavras e quadros-chave. Os formatos anteriores continuam aceitos.
- Verificação. tests/production.js cobre montagem, campos inválidos, controles, interpolação no corte, sombras ligadas e desligadas, avisos, sons, trilha, elenco, recuperação, voz, thumbs, lote e abertura sem campos novos. Os testes BUG-001 a BUG-005 permanecem na pasta tests. O ensaio no Chromium usou o renderizador básico e áudio sintético. Mídias privadas não fazem parte do teste.

## 2026-12-25 — BUG-001: personagem some no final da cena

- **Autor:** Claude
- **Arquivos:** `dist/writer.js`, `tests/app.js`, `tests/bug-001.js`
- **Causa:** o gerador usava a ação "Sumir" sempre na 4ª cena, sem ler a fala.
- **Mudança:** "Sumir" só é usada quando a fala diz que o protagonista (ou "ele"/"ela") sumiu, em qualquer cena. Quem some é sempre o protagonista.
- **Preservado:** a ação "Sumir" manual e o sumiço dos modelos prontos.
- **Limite:** projetos já salvos mantêm as ações gravadas; troque a ação da cena, se necessário.

## 2026-12-25 — BUG-002: enquadramento

- **Autor:** Claude
- **Arquivos:** `dist/index.html`, `dist/world.js`, `dist/editor.js`, `tests/bug-002.js`
- **Causa:** a prévia ficava maior que a área da página; as câmeras ignoravam altura, pulo e colega; a Órbita chegava às árvores nos ângulos extremos.
- **Mudança:** a prévia sempre cabe na área. A câmera se afasta, uma vez por cena, só o necessário para manter os personagens no quadro. Na Órbita, o ângulo inicial é limitado a ±32°, com o mesmo movimento.
- **Novo:** opção por cena "Close mostra os dois" (campo `pair`), visível no Close com colega. Desligada, mostra só o protagonista.
- **Compatibilidade:** projetos antigos abrem com `pair: false`; Closes com colega passam a mostrar só o protagonista até a opção ser ligada.

## 2026-12-25 — BUG-003: exportação vazia em projetos sem som

- **Autor:** Claude
- **Arquivos:** `dist/editor.js`, `tests/bug-003.js`
- **Causa:** sem nenhuma fonte de áudio, a gravação não recebia dados e gerava um arquivo de 110 bytes.
- **Mudança:** uma fonte silenciosa (volume zero) mantém a faixa de áudio ativa. Arquivos de até 1000 bytes agora são informados como falha, sem botão de download.

## 2026-12-25 — BUG-004: nome errado no roteiro montado

- **Autor:** Claude
- **Arquivos:** `dist/writer.js`, `tests/bug-004.js`
- **Causa:** o roteiro usava o nome do protagonista em todas as linhas.
- **Mudança:** cada linha usa o personagem da própria cena; reaplicar o roteiro mantém o elenco.

## 2026-12-28 — BUG-005: lance errado no modelo "Garfo de cavalo"

- **Autor:** Claude
- **Arquivos:** `dist/writer.js`, `tests/bug-005.js`
- **Causa:** o texto dizia que o cavalo em d7 atacava o rei em e8 e a torre em a8, mas dali ele não ataca nenhum dos dois.
- **Mudança:** o cavalo agora sai de d5 e salta para c7, de onde ataca as duas peças.
- **Limite:** roteiros já salvos com o texto antigo não mudam.

## 1.8.1
Reintegra BUG-001, 002, 004 e 005 à 1.8 e mantém a fonte silenciosa por gravação do BUG-003. A abertura sem mídia de áudio deixa de aguardar o AudioContext. O enquadramento considera também o zoom automático do roteiro. No JSON, use dupla e closeDuplo definidos como true para o close em dupla.

# Registro de alterações

Cada entrada informa data, autor, bug, arquivos, motivo e teste. A revisão 4 original é o commit `84e64e9`.

Testes: `node tests/bug-001.js` (um arquivo por bug; precisam do Playwright com Chromium). Para testar outra versão: `APP_DIR=/caminho/dist node tests/bug-001.js`.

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

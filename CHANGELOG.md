# Registro de alterações

Cada entrada informa data, autor, bug, arquivos, motivo e teste. A revisão 4 original é o commit `84e64e9`.

Testes: `node tests/bug-001.js` (precisa do Playwright com Chromium). Para testar outra versão: `APP_DIR=/caminho/dist node tests/bug-001.js`.

## 2026-12-25 — BUG-001: personagem some no final da cena

- **Autor:** Claude
- **Arquivos:** `dist/writer.js`, `tests/app.js`, `tests/bug-001.js`
- **Causa:** o gerador usava a ação "Sumir" sempre na 4ª cena, sem ler a fala.
- **Mudança:** "Sumir" só é usada quando a fala diz que o protagonista (ou "ele"/"ela") sumiu, em qualquer cena. Quem some é sempre o protagonista.
- **Preservado:** a ação "Sumir" manual e o sumiço dos modelos prontos.
- **Limite:** projetos já salvos mantêm as ações gravadas; troque a ação da cena, se necessário.

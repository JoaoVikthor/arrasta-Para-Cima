# ERRORS_LOG

> Registro de erros para não repetir. Todo subagente lê este arquivo antes de escrever código ou rodar comandos.

### [2026-12-10] Orchestrator - Repositório sem Git
- **Causa:** Projeto criado sem `git init`; nada era versionado.
- **Regra:** Todo projeto iniciado já nasce com `git init -b main` e commit inicial.

### [2026-12-10] Orchestrator - Projeto sem skills-catalog
- **Causa:** Catálogo de skills nunca foi criado em `.opencode/skills-catalog.md`.
- **Regra:** Criar/atualizar o catálogo na primeira sessão do projeto.
- **Correção [2026-12-11]:** lacuna **falsa** — o arquivo existe desde o commit inicial (`fab0a6a`). Ver `### [2026-12-11] docs-write`.

### [2026-12-11] docs-write - Lacuna falsa reportada por pm-analysis
- **Causa:** pm-analysis registrou `.opencode/skills-catalog.md` inexistente sem checar o disco; o arquivo existia desde o commit inicial (`fab0a6a chore: commit inicial`).
- **Regra:** antes de registrar qualquer lacuna em `ERRORS_LOG.md`, verificar existência com `ls`/`glob` (e, se preciso, `git log --diff-filter=A`) — só registrar o que foi comprovadamente ausente.

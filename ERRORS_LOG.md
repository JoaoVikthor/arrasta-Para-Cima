# ERRORS_LOG

> Registro de erros para não repetir. Todo subagente lê este arquivo antes de escrever código ou rodar comandos.

### [2026-12-10] Orchestrator - Repositório sem Git
- **Causa:** Projeto criado sem `git init`; nada era versionado.
- **Regra:** Todo projeto iniciado já nasce com `git init -b main` e commit inicial.

### [2026-12-10] Orchestrator - Projeto sem skills-catalog
- **Causa:** Catálogo de skills nunca foi criado em `.opencode/skills-catalog.md`.
- **Regra:** Criar/atualizar o catálogo na primeira sessão do projeto.

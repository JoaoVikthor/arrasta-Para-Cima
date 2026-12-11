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

### [2026-12-11] qa-blind - Validação de CPF: usar ui.validarCPF, não contar dígitos
- **Causa:** `app/telas/T08.html:153` valida o CPF apenas conferindo `length === 11` após a máscara — aceita `111.111.111-11` e CPFs com DV inválido (bug médio **QA-001**); já `app/js/ui.js:76` (`validarCPF`) valida dígitos verificadores e dígitos repetidos, e T03 (RF02) usa o correto e bloqueia.
- **Regra:** todo campo CPF deve validar via `ui.validarForm(form, {campo:{tipo:'cpf'}})` / `ui.validarCPF` — nunca apenas `replace(/\D/g,'').length === 11`. Antes de reportar "app não valida CPF", checar `ui.validarCPF` (a lacuna é específica de T08).
- **Status:** QA-001 registrado em `docs/qa/relatorio-qa.md`; **não corrigido** (regra da Sprint 4: qa corrige só bugs crítico/alto). Correção pendente com `front-ui`.

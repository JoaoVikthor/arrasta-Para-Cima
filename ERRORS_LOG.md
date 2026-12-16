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
- **Status:** QA-001 registrado em `docs/qa/relatorio-qa.md`; **corrigido** — a correção entrou no commit `a62300d` (Sprint 4: `ui.validarForm(form, {cpf:{tipo:'cpf'}})` → `ui.validarCPF`, sem renomear ids) mas o status aqui não foi atualizado. **Revalidado [2026-12-16] front-ui (Etapa B1):** T08 enviando `111.111.111-11` bloqueia com "CPF inválido" (Playwright, 375/768/1024/1440); `node app/testes-smoke.js` → 0 falha.

### [2026-12-14] front-ui - `visibility` em transição atrasa 50% no Chromium
- **Causa:** `transition: visibility .3s` em dropdown/drawer faz o Chromium aplicar flip discreto aos 50% da duração (~150ms) — o elemento fica `hidden` durante o início da abertura (dropdown/gaveta "demora" a aparecer; apple-design exige resposta imediata).
- **Regra:** em elementos que alternam `visibility:hidden`, usar `visibility 0s linear <delay>` só na regra base (atrasa o ESCONDER após o fade) e `visibility 0s` no estado aberto (mostrar imediato). Ex.: `.navbar__dropdown` e `.sidebar` em `app/css/components.css`.
- **Correção [2026-12-14]:** aplicada nesta sprint; sweep Playwright 17 telas → 0 falha/0 erro de console.

### [2026-12-16] front-ui - Avatar do shell com contraste 4.41:1 (abaixo do AA)
- **Causa:** `.avatar` usava `color: #7A5A12` sobre `background: var(--c-secondary-light)` (#E8D5A3) = **4.41:1** para texto de 13px bold (WCAG 1.4.3 exige 4.5:1) — defeito herdado da Sprint 3a, mascarado pelo tema light.
- **Regra:** antes de fixar cor de texto, calcular luminância sobre a superfície **efetiva** (combinar tintas alpha com a cor de fundo); pares claro/escuro novos entram no checklist por cálculo, não "a olho". Valores `background: white` / `#E2E8F0` vindos do MASTER (specs light) devem ser traduzidos para a paleta escura antes de uso.
- **Correção [2026-12-16]:** token novo `--c-secondary-ink: #5C430D` (6.40:1) substituiu o literal; varredura de contraste por script na Sprint 6 → 26 pares / 0 falha (texto ≥4.5:1, controles ≥3:1).

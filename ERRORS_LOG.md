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

### [2026-12-17] front-ui - Tema claro: valor de spec que reprova no AA + caminho de imagem relativo ao CSS
- **Causa 1 (contraste):** no spec do tema claro `--text-muted: #7B8594` dá **3.57:1** sobre a superfície **efetiva** do card (vidro `rgba(255,255,255,.84)` composto sobre foto + overlay branco no pior caso = L 0.80) — reprovado em `.hint`, `.stat__k`, `.role`, placeholder e `.screen-foot__label`.
- **Regra:** valor de spec **não** substitui o cálculo sobre a superfície efetiva; quando reprova, corrigir o token e registrar aqui (mesma regra da Sprint 6).
- **Correção [2026-12-17]:** `--text-muted: #5D6674` (**4.70:1** no pior caso / 5.80:1 no branco); `--border-strong: #737D8B` e `--border-control: #6B7482` (**3.38:1 / 3.83:1** sobre o vidro pior caso, exigência SC 1.4.11 que os anteriores #8A94A2/#7E8896 não atingiam). Varredura por script (56 pares, foto real p50/p10) → **0 falha**.
- **Causa 2 (asset):** `url('../img/background-img.jpeg')` dentro de `app/css/components.css` resolve contra a **folha** (`app/css/`), não contra `app/index.html` → 404 `GET /app/img/background-img.jpeg` (log do servidor).
- **Correção [2026-12-17]:** caminho no CSS = `../../img/background-img.jpeg` (raiz do projeto); no `index.html` os `<img>` seguem `../img/...` (base = `app/`). Caminhos do prompt são relativos ao `index.html` — em CSS usar um nível acima.
- **Nota:** dourado (`--gold-accent`, 2.35:1 s/ branco) é usado só como **acento decorativo** (faixas, sublinhado, borda de ativo); estado sempre redundante em texto navy bold (≥12:1), então não entra como indicador SC 1.4.11.

### [2026-12-17] qa-final - Overflow-X em 375: pills da session-bar (T13/T14/T15/T17) e stats da T11
- **Causa 1:** `.session-bar__actions` (`app/css/components.css`) é `display:flex` **sem** `flex-wrap`; em ≤768 vira `width:100%` e, com as 3 pills ("Módulo: Coveiro" + "Acesso: Txx" + "Status: Sessão Ativa" ≈ 397px), estoura os ~315px de conteúdo em 375 → `documentElement.scrollWidth` 428–429 vs `innerWidth` 375 (T13/T14/T15/T17; T12/T16 não têm pills na barra — por isso passavam no mesmo teste).
- **Causa 2:** `T11.html` usa `#t11-resumo { grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)) }` → 2 colunas de 167px em 375; a pill `.stat__v--valor` ("R$ 409,70", 127px + `padding-left: 62px`) não cabe na coluna → `scrollWidth` 386.
- **Regra:** antes de fechar QA de responsive, checar `documentElement.scrollWidth > innerWidth` em 375/768 em **todas** as telas (não só as pedidas); suspeitos típicos: containers `flex` sem wrap com filhos `inline-flex` nowrap (pill/chip/badge) e grids `auto-fit` com filho largo. Medir `getBoundingClientRect()`, nunca "a olho" — T12/T16 passavam e T13/T17 reprovavam com o mesmo CSS base.
- **Correção [2026-12-17]:** **fragment-only** (nenhum css base/js tocado) — `.session-bar__actions{flex-wrap:wrap}` no `<style>` de `T13/T14/T15/T17` e `@media (max-width:480px){#t11-resumo{grid-template-columns:minmax(0,1fr)}}` em `T11`. Revalidado (Playwright): 375 → 0 overflow em T01–T17; 768 → 0; 1440 → 0; `node app/testes-smoke.js` → 0 falha.

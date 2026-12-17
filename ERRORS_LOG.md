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

### [2026-12-17] Orchestrator - PENDÊNCIAS (retomar na próxima sessão)
> Itens reportados pelo usuário em 17/12 às ~10:10 — **não implementados de propósito**; anotados para continuarmos.

1. **Background e logo da empresa não aparecem ao rodar o sistema**
   - **Causa comprovada (curl):** servidor com raiz em `app/` → `src="../img/santa_luzia_logo.jpeg"` (index.html) e `url('../../img/background-img.jpeg')` (components.css) resolvem para `http://localhost:8080/img/…` → **404** (o QA da Sprint 4 serviu da raiz do projeto, por isso viu 0 404 — falso negativo).
   - **Correção planejada:** copiar/mover `img/` para `app/img/` e padronizar todos os usos como `img/…` (relativo a `app/`, funciona em qualquer raiz de servidor e em `file://`); atualizar `app/index.html`, `app/css/components.css` e varrer `app/telas/*.html`.
   - **Regra:** ao testar assets, sempre servir pela MESMA raiz que o usuário vai usar e conferir `curl -o /dev/null -w '%{http_code}'`.
2. **Opção dia/noite não funciona**
   - O ícone de tema na topbar foi criado como **visual apenas** (Sprint 1, sem handler — spec não pedia tema escuro).
   - **Correção planejada:** implementar toggle claro↔escuro (reaproveitar os valores dark anteriores do git como tokens de tema escuro) **ou** remover o botão — decisão do usuário.
3. **Cards não estão translúcidos (glassmorphism não percebido)**
   - Provável causalidade dupla: (a) sem a foto de fundo atrás (item 1) o vidro parece branco sólido; (b) verificar se `backdrop-filter: var(--backdrop-blur)` está aplicado em `.card/.shortcut/.session-bar` e se `body::before` (overlay) não está por cima demais (opacidade efetiva do `--surface-glass` sobre a foto).
   - **Correção planejada:** reproduzir com a foto carregada, medir alpha composto e ajustar `--surface-glass`/overlay até o blur da paisagem ser visível nos cards.
4. **Remover as tags de RF da interface** (ex.: pill `RF11 • CONSULTA`, `RF14/RF15 • OPERAÇÕES`, `Perfil: Coveiro • RF11`, badges `RF11` no page-head — usuário: "tirar essas tags").
   - **Escopo planejado:** varrer `app/index.html` + `app/telas/T*.html` e remover/simplificar toda tag visível `RFxx`/`RNFxx`/`• RF…` (atalhos da T12, pills do `.page-head` de T12–T17, textos de alerta/hint que os mencionam, `screen-meta`). Manter apenas se aparecer em texto funcional de validação do JS — confirmar escopo com o usuário antes (só tags visíveis × menções em corpo de texto).
   - **Regra:** nunca tocar nos `<script>`; remoção é markup/style puro.
5. **Criar página de Perfil/Configurações (simples)** — usuário: "página de conf bem simples" para concentrar as informações de sessão hoje espalhadas nas barras (`Módulo: Coveiro`, `Acesso: Txx`, `Status: Sessão Ativa`, login/setor/cargo) + ação `Encerrar Sessão`, e a **navegação rápida**.
   - **Escopo planejado:** nova tela `T18` (perfil/config) seguindo o shell existente: `app/telas/T18.html` + entrada no `TELAS`/`MENU`/`ROTULOS`/`ICONES` do roteador em `app/index.html` (único ponto de registro — manter `?tela=T18` no mesmo padrão). Conteúdo: card de perfil (avatar, nome `Carlos Andrade Lima`/login real da sessão, cargo, setor), blocos/pills de sessão (`Módulo`, `Acesso`, `Status`), botão vinho `ENCERRAR SESSÃO` (reaproveitar `auth.logout()` + `irPara('T01')`), atalho da navegação rápida (T12–T17) e, se o toggle dia/noite for implementado (item 2), o seletor de tema aqui.
   - **Decisões a confirmar:** (a) fica acessível só no topo (engrenagem da topbar) ou também como item de menu; (b) as barras de sessão/rodapé das telas T12–T17 continuam ou passam a ser link para a página de config.
   - **Regra:** registro novo no roteador é aditivo — não alterar lógica existente de `MENU`/perfil, só acrescentar entrada dedicada; seguir o GATE de padrão das telas atuais (breadcrumb, page-head, session-bar, screen-foot).

### [2026-12-17] qa-final - Overflow-X em 375: pills da session-bar (T13/T14/T15/T17) e stats da T11
- **Causa 1:** `.session-bar__actions` (`app/css/components.css`) é `display:flex` **sem** `flex-wrap`; em ≤768 vira `width:100%` e, com as 3 pills ("Módulo: Coveiro" + "Acesso: Txx" + "Status: Sessão Ativa" ≈ 397px), estoura os ~315px de conteúdo em 375 → `documentElement.scrollWidth` 428–429 vs `innerWidth` 375 (T13/T14/T15/T17; T12/T16 não têm pills na barra — por isso passavam no mesmo teste).
- **Causa 2:** `T11.html` usa `#t11-resumo { grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)) }` → 2 colunas de 167px em 375; a pill `.stat__v--valor` ("R$ 409,70", 127px + `padding-left: 62px`) não cabe na coluna → `scrollWidth` 386.
- **Regra:** antes de fechar QA de responsive, checar `documentElement.scrollWidth > innerWidth` em 375/768 em **todas** as telas (não só as pedidas); suspeitos típicos: containers `flex` sem wrap com filhos `inline-flex` nowrap (pill/chip/badge) e grids `auto-fit` com filho largo. Medir `getBoundingClientRect()`, nunca "a olho" — T12/T16 passavam e T13/T17 reprovavam com o mesmo CSS base.
- **Correção [2026-12-17]:** **fragment-only** (nenhum css base/js tocado) — `.session-bar__actions{flex-wrap:wrap}` no `<style>` de `T13/T14/T15/T17` e `@media (max-width:480px){#t11-resumo{grid-template-columns:minmax(0,1fr)}}` em `T11`. Revalidado (Playwright): 375 → 0 overflow em T01–T17; 768 → 0; 1440 → 0; `node app/testes-smoke.js` → 0 falha.

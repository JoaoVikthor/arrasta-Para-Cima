# Histórico de Atividades — Arrasta Para Cima

> Registro cronológico do que foi feito até o momento. Atualizar a cada sprint/marco.

## Visão geral

| Marco | Data | Commit |
|---|---|---|
| Commit inicial (doc, UML, prompt, estrutura) | 2026-12-10 | `fab0a6a` |
| Sprint 2 — gate + design system + wireframes + docs | 2026-12-11 | `597e500` |
| Sprint 3 — app funcional (infra + 17 telas) | 2026-12-11 | `018fc49` |
| Sprint 4 — QA/Sec + correções + docs do gate | 2026-12-11 | `a62300d` |
| Sprint 5 — redesign navbar/hero + motion apple-design | 2026-12-14 | (commit da sprint) |
| Sprint 6 — redesign dark + skill `ui-ux-pro-max` + QA final | 2026-12-16 | (em aberto) |

## Sprint 1 — GATE `pm-analysis` (concluída)

- **Entregável:** `docs/analise-e-sprints.md`
- Validação das 10 etapas UML + cobertura RF01–RF15
- **Inventário de 17 telas** (T01 login; T02–T07 atendimento; T08–T11 financeiro; T12–T17 cemitério), cada uma com ator, RFs, elementos e navegação
- Plano das Sprints 2–4 com critérios de aceite
- Gate passou com pendências → **todas fechadas em 2026-12-11** (seção A do próprio doc)

## Sprint 2 — Wireframes + docs (concluída)

- **`front/`:** `design-system.md` (tokens + specs), `wireframes/T01–T17.html`, `prototipo/index.html` (navegável), `mapa-de-navegacao.md`
- **`README.md`:** contexto ADS/IFPI, estrutura, como abrir, status
- Correções: `UML/plan.md` (diagramas 12–14 + checklist), `ERRORS_LOG.md` (regra de comprovar lacunas com `ls`)
- **Decisões de orquestrador:** app administrativo com menu lateral (não landing page); RF07 = inativar (soft delete); T12 = dashboard com cards

## Sprint 3 — Implementação (concluída)

Stack escolhida pelo usuário: **HTML/CSS/JS puro** (sem build).

- **3a (infra):** `app/css/tokens.css` + `components.css`; `app/js/mock.js` (seed em localStorage `apc_db` + `db.*`), `auth.js` (sessão + `requirePerfil`), `ui.js` (tabela/modal/toast/validação/máscaras); `app/index.html` (roteador `?tela=Txx` + login + sidebar por perfil); skeletons T01–T17. Smoke: 111 asserções, 0 falha.
- **3b (3 agentes paralelos por módulo):**
  - T01–T07 atendimento — forms de óbito/velório/transporte/preparaçãao/procedimento gravando no mock, fluxo com "próximos passos"
  - T08–T11 financeiro — CRUD completo com modal, busca, soft delete, filtros, resumo de situação
  - T12–T17 cemitério — dashboard, reserva de cova, túmulo, busca, manutenção, exumação com regra de elegibilidade (5 anos)
- E2E independente do orquestrador: 0 console error, bloqueio de perfil OK

## Sprint 4 — QA + Sec + correções (concluída)

- **`docs/qa/`:** `matriz-testes.md` (RF01–RF15 × telas) + `relatorio-qa.md` — **60 PASS / 1 FAIL**, RF **15/15**, 0 bugs crítico/alto
- **`docs/seguranca/`:** `relatorio-seguranca.md` — 37 verificações, XSS bloqueado (~20 payloads), bypass de perfil inexistente, contraste WCAG AA calculado
- **Correções aplicadas:** QA-001 (CPF de T08 → `ui.validarCPF` + DVs do seed recalculados); contraste AA (botão dourado 2.68→4.63, placeholder 2.85→4.54, borda 1.36→4.54, foco 1.48→7.52, success 2.87→5.37); escape HTML em `formatar`/`renderTabela`
- **Gate §A fechado:** trabalho acadêmico com seções 12–14 (+225 linhas), `UML/plan.md` completo, DOCX/PDF regenerados

## Sprint 5 — Redesign "estilo completo" (concluída)

- **Login T01 → hero full-bleed** com gradiente `rgba(26,58,48,.85→.4)`, título `clamp(28–56px)`, card sobreposto, 2 colunas ≥1024px
- **`.topbar` → `.navbar`**: branca fixa 70px/60px, `rgba(255,255,255,.95)` + `blur(10px)`, encolhe + sombra no scroll
- **Navegação:** links na navbar (home + dropdowns por módulo) → hamburger + drawer off-canvas ≤768px (sidebar-coluna removida)
- **Specs do prompt:** btn `14px 32px` + hover `−2px` + press `scale(.98)` 100ms; card hover `−4px`; `.select` com seta SVG
- **Motion (`apple-design`):** spring em modais, saída interruptível, tela animada, `prefers-reduced-motion`/`reduced-transparency`
- **Arquivos:** `tokens.css`, `components.css`, `index.html`, `telas/T01.html`, `js/ui.js` (só `fecharModal` animado), `ERRORS_LOG.md`
- **Validação:** smoke `0 falha`; sweep Playwright 17 telas → 39 PASS / 0 FAIL / 0 erro de console; contraste WCAG AA 0 regressão (11 pares)
- **Desvios do prompt (justificados):** dropdowns em vez de 10–16 links inline; `:focus` do btn mantém `outline` (WCAG); input `#767676` (WCAG); hero `100vh`; login sem navbar

## Sprint 6 — Redesign dark com skill `ui-ux-pro-max` (concluída)

- **Design system:** skill `ui-ux-pro-max` (`--design-system --density 8`) → `design-system/arrasta-para-cima/MASTER.md` — padrão **App Shell** (sidebar + tabela filtrável + painel de detalhe), estilo **Dark (OLED/slate)**, paleta `#0F172A` + accent `#22C55E`, tipografia **Fira Code/Fira Sans**, density 8/10, anti-patterns e checklist de pré-entrega
- **Referência visual:** `front/reference/corbel-style.md` extraída (motion EXPO/BACK, superfícies vidro/tile, componentes) — componente React Corbel **não** integrado (stack é vanilla, decisão do usuário)
- **Etapa A (front-ui):** `app/css/tokens.css` + `components.css` reescritos (nomes de variáveis preservados; **26 pares de contraste validados**), `app/index.html` (emoji→SVG, fonts Fira, navbar/sidebar dark), `app/telas/T01.html`
- **Etapa B1 (front-ui):** T02–T09 estilizadas, emojis→SVG, 0 hex literal, smoke 0 falha; **QA-001 confirmado já corrigido** no commit `a62300d` (ERRORS_LOG atualizado)
- **Etapa B2 (front-ui):** T10–T17 estilizadas; **T15** ganhou split tabela+detalhe ≥1024px (padrão MASTER); emojis→SVG em T12/T17; smoke 0 falha
- **QA final (general):** **140/140 células OK** (18 páginas × 4 breakpoints: console, scroll-X, emoji, navbar, foco); logins dos 2 perfis OK; guards OK; contraste 50/54 → correções **P-01** (`--border-strong` #475569→#64748B, ≥3:1) e **P-02** (alias `--color-border` removido) aplicadas pelo orquestrador; **1 FAIL aceito:** preenchimento do `.chip` 1.14:1 sobre card — componente identificado pela borda (3.29:1) + rótulo (SC 1.4.11 satisfeita)
- **Smoke final:** `node app/testes-smoke.js` → **0 falha (57 PASS)**
- **Arquivos:** `design-system/arrasta-para-cima/MASTER.md`, `front/reference/corbel-style.md`, `app/css/tokens.css`, `app/css/components.css`, `app/index.html`, `app/telas/T01–T17.html`, `ERRORS_LOG.md`
- **Pendências:** P-03 (abaixo) e FAIL aceito do `.chip`

## Pendências conhecidas

1. **Backend/contrato de API** — tudo é mock em localStorage; a seed em `app/js/mock.js` serve de base
2. **Sessão forjável em localStorage** — limitação de front puro (resolve com backend)
3. Itens baixos de acessibilidade documentados no relatório sec
4. ~~Redesign "estilo completo" do prompt~~ — **concluído em 2026-12-14** (Sprint 5 acima). `docs/historico.md`/`front/design-system.md` precisam de sync (topbar→navbar): pendência docs.
5. ~~**QA-001 (CPF em T08)**~~ — **fechado:** corrigido no commit `a62300d` (`ui.validarCPF`); revalidado na Sprint 6 (T08 bloqueia `111.111.111-11` com "CPF inválido" em 4 breakpoints; ver `ERRORS_LOG.md`).
6. **P-03 (fragmentos de tela cruos)** — os arquivos `app/telas/T02–T17.html` abertos diretamente, sem o shell do roteador, disparam `ReferenceError` (dependem do bootstrap de `app/index.html`). Arquitetura desde a Sprint 3a, **não regressão** da Sprint 6; via roteador (`?tela=Txx`) não ocorre.
7. **FAIL aceito — preenchimento do `.chip` (Sprint 6)** — 1.14:1 sobre o card; componente identificado pela borda (3.29:1) + rótulo, SC 1.4.11 satisfeita. Aceito pelo orquestrador na QA final.

## Infra do orquestrador

- `.opencode/agent/front-ui.md` — agente do setor front
- `.opencode/skills-catalog.md` — catálogo atualizado (inclui `apple-design`)
- `ERRORS_LOG.md` — 6 entradas (git init, skills-catalog, lacuna falsa, validação de CPF, etc.)

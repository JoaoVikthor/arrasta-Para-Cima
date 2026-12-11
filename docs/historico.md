# Histórico de Atividades — Arrasta Para Cima

> Registro cronológico do que foi feito até o momento. Atualizar a cada sprint/marco.

## Visão geral

| Marco | Data | Commit |
|---|---|---|
| Commit inicial (doc, UML, prompt, estrutura) | 2026-12-10 | `fab0a6a` |
| Sprint 2 — gate + design system + wireframes + docs | 2026-12-11 | `597e500` |
| Sprint 3 — app funcional (infra + 17 telas) | 2026-12-11 | `018fc49` |
| Sprint 4 — QA/Sec + correções + docs do gate | 2026-12-11 | `a62300d` |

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

## Pendências conhecidas

1. **Backend/contrato de API** — tudo é mock em localStorage; a seed em `app/js/mock.js` serve de base
2. **Sessão forjável em localStorage** — limitação de front puro (resolve com backend)
3. Itens baixos de acessibilidade documentados no relatório sec
4. **Redesign "estilo completo" do prompt** — decidido pelo usuário em 2026-12-11: migrar de sidebar admin para o estilo do `Arrasta para cima(prompt).txt` (navbar branca fixa 70px com blur, login hero com gradiente, specs exatos de botões/cards/inputs) **+ skill `apple-design` instalada** para motion/gestos/materials. **Não iniciado.**

## Infra do orquestrador

- `.opencode/agent/front-ui.md` — agente do setor front
- `.opencode/skills-catalog.md` — catálogo atualizado (inclui `apple-design`)
- `ERRORS_LOG.md` — 6 entradas (git init, skills-catalog, lacuna falsa, validação de CPF, etc.)

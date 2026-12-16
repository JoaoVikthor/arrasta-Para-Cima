# Arrasta Para Cima

Sistema administrativo da **Funerária e Cemitério Particular Santa Luzia** — controle de processos funerários, cemiteriais e contratuais pelos perfis **Recepcionista** e **Coveiro**.

- **Curso:** Análise e Desenvolvimento de Sistemas (ADS) — IFPI
- **Disciplina:** Análise e Projeto de Sistemas
- **Dupla:** João Victor Peixoto Marques e Ana Luiza Silva de Paulo
- **Escopo atual:** front-end (17 telas T01–T17, RF01–RF15); backend/API ainda não definido (dados mock na Sprint 3)

## Estrutura

```text
.
├── README.md
├── ERRORS_LOG.md                 # registro de erros/regras (ler antes de agir)
├── Arrasta para cima(prompt).txt # design system de referência (paleta, tipografia)
├── docs/
│   ├── analise-e-sprints.md      # gate Sprint 1, inventário de 17 telas, sprints 2–4
│   ├── historico.md              # histórico de atividades e marcos
│   ├── qa/                       # matriz de testes + relatório QA
│   └── seguranca/                # auditoria de segurança/acessibilidade
├── UML/
│   ├── plan.md                   # plano de geração dos diagramas + checklists
│   └── projeto-arrasta-para-cima/
│       ├── diagramas/            # 10 arquivos .puml (04, 05, 07–14)
│       ├── docs/Trabalho_Arrasta_Para_Cima.md
│       └── export/               # DOCX/PDF + imagens PNG/SVG por diagrama
├── design-system/
│   └── arrasta-para-cima/
│       └── MASTER.md             # design system gerado pela skill ui-ux-pro-max (Sprint 6)
├── front/                        # design system, wireframes e protótipo (Sprint 2)
│   ├── reference/corbel-style.md # referência visual Corbel (Sprint 6)
│   └── prototipo/index.html
├── app/                          # aplicação funcional (Sprint 3–6): telas T01–T17
│   ├── index.html                # roteador + login + sidebar por perfil
│   ├── css/  js/  telas/
├── .agents/skills/               # skills instaladas (apple-design, ui-ux-pro-max)
└── .opencode/                    # skills-catalog e agentes
```

## Como abrir

```bash
python3 -m http.server 8000   # na raiz do projeto
```

- **App funcional:** http://localhost:8000/app/index.html
  - Recepcionista: `joao.rec` / `123456` → T02–T11
  - Coveiro: `carlos.cov` / `123456` → T12–T17
- **Wireframes/protótipo:** http://localhost:8000/front/prototipo/index.html

## Status das sprints

| Sprint | Escopo | Status |
|---|---|---|
| 1 | Análise + gate UML | **Concluída** (`docs/analise-e-sprints.md`, pendências §A fechadas) |
| 2 | Design system, wireframes, protótipo, docs | **Concluída** (`597e500`) |
| 3 | Implementação das 17 telas (mock/seed) | **Concluída** (`018fc49`) |
| 4 | QA/Sec, matriz de testes, correções | **Concluída** (`a62300d`) — 60 PASS, RF 15/15, 0 crítico |
| 5 | Redesign estilo prompt + skill `apple-design` | **Concluída** (2026-12-14 — navbar 70px blur, hero login, motion; ver `docs/historico.md`) |
| 6 | Redesign dark com skill `ui-ux-pro-max` + QA final | **Concluída** (2026-12-16 — design system `MASTER.md`, 17 telas dark, QA 140/140, smoke 57 PASS; ver `docs/historico.md`) |

## Referências

- [`docs/analise-e-sprints.md`](docs/analise-e-sprints.md) — gate Sprint 1, inventário T01–T17, requisitos RF01–RF15, sprints e riscos
- [`design-system/arrasta-para-cima/MASTER.md`](design-system/arrasta-para-cima/MASTER.md) — design system mestre (Sprint 6): App Shell, Dark/OLED, paleta `#0F172A` + `#22C55E`, Fira Code/Fira Sans, density 8, checklist de pré-entrega
- [`front/reference/corbel-style.md`](front/reference/corbel-style.md) — referência visual Corbel (motion EXPO/BACK, superfícies vidro/tile; componente React não integrado — stack vanilla)
- [`UML/`](UML/) — plano (`plan.md`), 10 diagramas `.puml`, trabalho acadêmico e exports (DOCX/PDF/PNG/SVG)

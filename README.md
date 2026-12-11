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
│   └── analise-e-sprints.md      # gate Sprint 1, inventário de 17 telas, sprints 2–4
├── UML/
│   ├── plan.md                   # plano de geração dos diagramas + checklists
│   └── projeto-arrasta-para-cima/
│       ├── diagramas/            # 10 arquivos .puml (04, 05, 07–14)
│       ├── docs/Trabalho_Arrasta_Para_Cima.md
│       └── export/               # DOCX/PDF + imagens PNG/SVG por diagrama
├── front/                        # design system, wireframes e protótipo (Sprint 2)
│   └── prototipo/index.html
└── .opencode/                    # skills-catalog e agentes
```

## Como abrir o protótipo

Abra `front/prototipo/index.html` direto no navegador (duplo clique) ou sirva a pasta:

```bash
cd front/prototipo && python3 -m http.server 8080   # http://localhost:8080
```

## Status das sprints

| Sprint | Escopo | Status |
|---|---|---|
| 1 | Análise + gate UML | **Concluída** (gate PASSOU COM PENDÊNCIAS — ver `docs/analise-e-sprints.md` §A) |
| 2 | Design system, wireframes, protótipo, docs | **Em curso** |
| 3 | Implementação das 17 telas (mock/seed) | Pendente |
| 4 | QA/Sec, matriz de testes, correções | Pendente |

## Referências

- [`docs/analise-e-sprints.md`](docs/analise-e-sprints.md) — gate Sprint 1, inventário T01–T17, requisitos RF01–RF15, sprints e riscos
- [`UML/`](UML/) — plano (`plan.md`), 10 diagramas `.puml`, trabalho acadêmico e exports (DOCX/PDF/PNG/SVG)

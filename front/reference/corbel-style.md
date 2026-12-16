# Referência visual — Corbel (extraído do componente `corbel-sales-dashboard.tsx`)

> Fonte: componente Corbel (Code and Chill) fornecido pelo usuário em 2026-12-16.
> Papel no projeto: **referência de estilo** para o Sprint 6 (redesign vanilla com ui-ux-pro-max).
> Não é para integrar como React — o sistema é HTML/CSS/JS puro.
> Extraído apenas a linguagem visual (lógica de negócio do dashboard de vendas é irrelevante aqui).

## 1. Motion vocabulary (o mais valioso do Corbel)

```css
/* coisas chegam rápido e assentam longo */
--ease-expo: cubic-bezier(0.16, 1, 0.3, 1);   /* EXPO: entrada/saída rápida */
--ease-in-out: cubic-bezier(0.65, 0, 0.35, 1); /* IN_OUT: movimento entre estados */
--ease-back: cubic-bezier(0.22, 1, 0.36, 1);   /* BACK: assentamento calmo, sem overshoot */
```

- Durações: entrada de card **0.6–0.9s** com stagger `0.05–0.08s` por item; micro-interações **0.2–0.45s**; exit sempre mais rápido que enter (~0.2s).
- Nunca animar `width`/`height` — animar `transform` (x/y/scale) e `opacity`.
- Count-up em números (odômetro/contador) quando o valor muda.
- `prefers-reduced-motion: reduce` desliga animações.

## 2. Superfícies (vidro + tile sólido)

| Classe | Papel |
|---|---|
| `.cb-pane` | vidro: `border-radius: 22px`, fundo translúcido, `box-shadow: inset 0 0 0 1px rim + sombra suave` |
| `.cb-tile` | **tile sólido**: re-aponta as variáveis de conteúdo (texto escuro sobre cor clara), radius 22px — usado nos KPIs |
| `.cb-well` | "poço" (fundo sutil para inputs/pills de segmento) |
| `.cb-float` | superfície elevada (popovers, sheets, toasts) com sombra `--shadow-pop` |
| Tiles de cor | `cb-sky` `cb-mint` `cb-lemon` `cb-coral` (claros) + `cb-ocean` (escuro, texto claro) |

- Mesh de fundo: 3 círculos `radial-gradient` com `filter: blur(60px)` derivando lentamente (26–32s), em `pointer-events: none`.
- Tema escuro: fundo `#0c1216`, glass `rgba(255,255,255,.05)`, linhas `rgba(255,255,255,.085)`, texto `#e8eef1`, muted `#a7b3bb`.

## 3. Tipografia

- Sans humanista (Urbanist/Avenir-like) → aqui: **Fira Sans** (corpo) + **Fira Code** (títulos/números), conforme MASTER.md.
- `font-variant-numeric: tabular-nums` em dashboards/números.
- Títulos: `font-weight: 600–700`, `letter-spacing: -0.02em … -0.035em`, line-height 1.1–1.4.
- Números grandes (KPI): 26px semibold, tracking -0.025em.

## 4. Componentes padrão

- **Botões**: pill `border-radius: 999px`, altura 40px (sm 34px), glass com rim, variação `.btn-ink` = pill sólido escuro (CTA principal), ghost sem fundo. Hover 0.2s.
- **Inputs**: radius 14px, fundo glass, `inset 0 0 0 1px` borda; focus = borda interna 1.5px no cor do texto (sem outline externo), transição 0.2s.
- **Pill tabs / segmented control**: trilho `--well` com pill que desliza em x (`transition 0.5s EXPO`), contador em badge.
- **Badges/delta**: pill 20px de altura, fundo suave do status (up/down), seta 12px.
- **Tabela**: linhas 52px, hover `background: surface-2`, borda sutil, avatar circular 28px.
- **Toast**: pill escuro, ícone check em círculo mint, entrada `y+16 scale .96`, exit rápido.
- **Sheet/modal**: drawer lateral `radius 28px` com overlay `rgba(14,24,32,.28) blur 6px`; escuro `rgba(0,0,0,.6)`.
- **Dock/sidebar**: pill escura com botões circulares 44px, tooltip ao lado, indicador de página ativa.

## 5. Cores de status (sempre com fundo suave + texto saturado)

| Status | Claro | Escuro |
|---|---|---|
| up/success | `#22735c` s/ `#d5eee4` | `#6fd3b0` s/ rgba(111,211,176,.13) |
| down/danger | `#b1412a` s/ `#f8e1da` | `#f2937c` s/ rgba(242,147,124,.13) |
| warn | `#85580a` s/ `#f5ead2` | `#e8bd62` s/ rgba(232,189,98,.13) |
| info/sea | `#1b6e78` s/ `#d3ecee` | `#6ccbd3` s/ rgba(108,203,211,.13) |

## 6. Anti-padrões do Corbel a evitar

- Sem sombras duras: sempre `inset rim` + sombra difusa grande com alpha baixo.
- Sem overshoot (`BACK` calmo, sem elastic).
- Estados de foco sempre visíveis (`outline 2px`).
- Alvo mínimo de toque ~44px (dock 44px, botões 40px+).

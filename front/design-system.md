# Design System — Arrasta Para Cima (Sprint 2 · front-ui)

Fonte: `Arrasta para cima(prompt).txt` (paleta/tipografia) + decisão do orquestrador: **app administrativo com menu lateral** (sem hero/footer de landing page).
Tokens abaixo são os únicos usados nos 17 wireframes (`front/wireframes/*.html`) e no protótipo. Cada wireframe é HTML+CSS próprio (inline, zero framework/CDN) e usa exatamente estes tokens.

## 1. Tokens de cor

### 1.1 Núcleo

| Token | HEX | Uso |
|---|---|---|
| `--c-primary` | `#2E5D4E` | Botão primário, cabeçalho de tabela, links ativos, tag de tela |
| `--c-primary-dark` | `#1A3A30` | Hover de botão primário, fundo do menu lateral, títulos fortes |
| `--c-primary-light` | `#4A8B75` | Hover sutil, focus ring, badges informativos |
| `--c-secondary` | `#C4973B` | Acentos, borda ativa do menu, marca lateral do cabeçalho da tela |
| `--c-secondary-light` | `#E8D5A3` | Fundo de avatar, bordas de badge de aviso |
| `--bg` | `#FFFFFF` | Fundo de cards, tabelas, formulários |
| `--bg-alt` | `#F5F5F0` | Fundo da área de conteúdo, rodapé de modal, hover de linha |
| `--bg-dark` | `#0D1F1A` | Topbar de contraste / modais destrutivos (uso residual) |
| `--text` | `#333333` | Texto de corpo e labels |
| `--text-muted` | `#666666` | Legendas, metadados, texto de card secundário |
| `--border` | `#DDDDDD` | Borda de input, card, tabela e separadores |

### 1.2 Estados

| Token | HEX | Uso |
|---|---|---|
| `--danger` | `#C0392B` | Erro de login, campo inválido, botão inativar/excluir |
| `--success` | `#27AE60` | Sucesso, badge "Pago"/"Disponível" |
| `--warn` | `#C4973B` | Badge "Pendente"/"Agendado" |
| `--info` | `#4A8B75` | Badge "Em atraso"/"Concluído" neutro |

Tintas de badge (fundo / texto / borda):

| Badge | Fundo | Texto | Borda |
|---|---|---|---|
| `badge--ok` (Ativo, Pago, Disponível) | `#E4F3EA` | `#1E7A45` | `#B7E0C6` |
| `badge--warn` (Pendente, Agendado, Em atraso) | `#FBF2DE` | `#8A6516` | `#E8D5A3` |
| `badge--err` (Inativo, Cancelado, Falha) | `#FBE9E7` | `#96281B` | `#EFC4BF` |
| `badge--info` (Concluído, Reservado) | `#E6F0EC` | `#2E5D4E` | `#C4DED5` |
| `badge--muted` (Rascunho, Inativo) | `#EFEFEF` | `#555555` | `#DDDDDD` |

Contraste mínimo WCAG AA verificado nos pares texto/fundo (≥ 4.5:1).

## 2. Tipografia

| Token | Valor |
|---|---|
| `--font-title` | `'Montserrat', 'Segoe UI', Arial, sans-serif` |
| `--font-body` | `'Open Sans', 'Segoe UI', Arial, sans-serif` |

| Elemento | Classe | Fonte | Tamanho | Peso | Line-height | Letter-spacing |
|---|---|---|---|---|---|---|
| H1 de tela | `.screen-head h1` | Montserrat | 24px (20px ≤480) | 700 | 1.3 | -0.01em |
| H2 de seção/card | `.card__title` | Montserrat | 20px (18px ≤480) | 600 | 1.4 | 0 |
| H3 de card atalho | `.shortcut__title` | Montserrat | 18px | 600 | 1.4 | 0 |
| Corpo | `body` | Open Sans | 16px | 400 | 1.6 | 0 |
| Texto de card/td | `.shortcut__desc`, `td` | Open Sans | 14px | 400 | 1.5 | 0 |
| Label de campo | `.label` | Montserrat | 14px | 500 | 1.4 | 0.03em |
| Legenda/hint | `.hint` | Open Sans | 13px | 400 | 1.5 | 0.02em |
| Botão/chip | `.btn`, `.chip` | Montserrat | 14px (12px `.btn--sm`) | 600 | 1 | 0.05em, `uppercase` |
| Badge | `.badge` | Montserrat | 12px | 600 | 1.2 | 0.03em |
| Cabeçalho de tabela | `.table th` | Montserrat | 13px | 600 | 1.3 | 0.04em, `uppercase` |
| Meta de tela | `.screen-meta` | Open Sans | 14px | 400 | 1.5 | 0 |

## 3. Espaçamento

Escala `4px` (usar sempre múltiplos):

| Token | Valor | Uso |
|---|---|---|
| `--sp-1` | 4px | gap interno de badge/ícone |
| `--sp-2` | 8px | gap entre botões e chips |
| `--sp-3` | 12px | padding vertical de botão pequeno, gap de grid de campos |
| `--sp-4` | 16px | margin-bottom de `.field`, padding de `td` horizontal |
| `--sp-5` | 24px | padding de card, gap de grid de atalhos, padding lateral da topbar |
| `--sp-6` | 32px | padding da área de conteúdo (≥1200) |
| `--sp-7` | 48px | espaçamento entre blocos grandes |
| `--sp-8` | 64px | altura da topbar (`--topbar-h`) |

Container: `max-width: 1200px`, centralizado, `padding` conforme breakpoint.

## 4. Breakpoints

| Breakpoint | Variável | Regra |
|---|---|---|
| 480px | `--bp-sm` | Colunas únicas, botões em coluna, padding 16px, topbar 56px, H1 20px |
| 768px | `--bp-md` | **Menu lateral vira drawer off-canvas** (transform -100%), botão hambúrguer visível, tabelas com scroll horizontal |
| 1024px | `--bp-lg` | Menu lateral fixo de 220px, grids de 2 colunas, padding 20px |
| 1200px | `--bp-xl` | Menu lateral de 248px, padding 32px, grids de 3–4 colunas (auto-fit ≥200px) |

```css
@media (max-width: 1200px) { /* --bp-xl */ }
@media (max-width: 1024px) { /* --bp-lg */ }
@media (max-width: 768px)  { /* --bp-md: drawer */ }
@media (max-width: 480px)  { /* --bp-sm */ }
```

## 5. Raio e sombra

| Token | Valor | Uso |
|---|---|---|
| `--r-sm` | 4px | inputs, botões, tag de tela |
| `--r-md` | 6px | modal, caixa de ícone, alerta |
| `--r-lg` | 8px | cards, atalhos, tabelas, cabeçalho da tela |
| `--r-pill` | 999px | badges e chips de navegação |
| `--sh-1` | `0 2px 4px rgba(0,0,0,.08)` | topbar |
| `--sh-2` | `0 4px 12px rgba(0,0,0,.08)` | card padrão |
| `--sh-3` | `0 8px 24px rgba(0,0,0,.12)` | hover de card atalho, modal |
| focus | `0 0 0 3px rgba(46,93,78,.25)` (botão) / `.15` (input) | anel de acessibilidade |

## 6. Componentes base (specs exatas)

### 6.1 Botão

| Propriedade | Primário | Secundário | Outline | Perigo |
|---|---|---|---|---|
| Classe | `.btn.btn--primary` | `.btn.btn--secondary` | `.btn.btn--outline` | `.btn.btn--danger` |
| Background | `#2E5D4E` | `#C4973B` | `#FFFFFF` | `#FFFFFF` |
| Texto | `#FFFFFF` | `#FFFFFF` | `#2E5D4E` | `#C0392B` |
| Borda | none | none | `2px solid #2E5D4E` | `2px solid #C0392B` |
| Hover | `#1A3A30` + `translateY(-2px)` | `#A67D2E` + `translateY(-2px)` | fundo `#F5F5F0` | fundo `#FBE9E7` |
| Padding | `12px 24px` | `12px 24px` | `12px 24px` | `12px 24px` |
| Altura mínima | 44px | 44px | 44px | 44px |
| Raio / Fonte | 4px · Montserrat 600 14px uppercase 0.05em | idem | idem | idem |
| Variante pequena | `.btn--sm`: padding `6px 12px`, 12px, altura 34px (ações de tabela) | | | |
| Disabled | `opacity:.5; cursor:not-allowed` | | | |
| Focus | `box-shadow: 0 0 0 3px rgba(46,93,78,.25)` | | | |

Ações em formulário ficam em `.form-actions` (`display:flex; gap:12px; flex-wrap:wrap`); empilham em coluna ≤480.

### 6.2 Input / Select / Textarea

| Propriedade | Valor |
|---|---|
| Classes | `.input`, `.select`, `.textarea` |
| Fundo / borda / raio | `#FFFFFF` / `1px solid #DDDDDD` / `4px` |
| Padding / altura | `12px 16px` / 48px (textarea `min-height:120px`, `resize:vertical`) |
| Fonte | Open Sans 14px/1.5, cor `#333333` |
| Focus | borda `2px solid #2E5D4E`, outline none, `box-shadow: 0 0 0 3px rgba(46,93,78,.15)` |
| Placeholder | `#999999` 14px |
| Erro | `.input--error`: borda `#C0392B` + `.err-msg` 13px `#C0392B` |
| Label | `.label` Montserrat 14px 500, `margin-bottom:6px`, `display:block` |
| Obrigatório | `<span class="req">*</span>` → `#C0392B` bold |
| Grid | `.grid-2` / `.grid-3` → 1 coluna ≤480, gap 16px |

### 6.3 Tabela CRUD

| Propriedade | Valor |
|---|---|
| Classe | `.table-wrap` (wrapper com `overflow-x:auto; border:1px solid #DDDDDD; radius 8px`) + `table.table` |
| Largura | `width:100%; min-width:640px` (scroll ≤768) |
| `th` | bg `#2E5D4E`, texto `#FFFFFF`, Montserrat 13px 600 uppercase, padding `12px 16px`, `white-space:nowrap` |
| `td` | padding `12px 16px`, `border-bottom:1px solid #DDDDDD`, Open Sans 14px |
| Linha | `tr:hover` bg `#F5F5F0`; última linha sem borda |
| Toolbar | `.toolbar`: busca (`.search`, max 360px) à esquerda + botão "Novo" à direita, `gap:12px`, wrap ≤480 |
| Ações | `.btn--sm` (Editar / Inativar / Reservar), gap 8px |

### 6.4 Card

| Propriedade | Valor |
|---|---|
| Classe | `.card` |
| Fundo / borda / raio | `#FFFFFF` / `1px solid #DDDDDD` / `8px` |
| Padding / sombra | `24px` / `0 4px 12px rgba(0,0,0,.08)` |
| Título | `.card__title` Montserrat 20px 600, `margin:0 0 16px` |
| Variante atalho | `.shortcut`: link em bloco, ícone 48×48 (bg `#F5F5F0`, raio 6px), hover `translateY(-4px)` + `--sh-3` + borda `#2E5D4E` |
| Variante estatística | `.stat`: padding `16px 20px`, `.stat__k` 13px uppercase `#666`, `.stat__v` Montserrat 28px 700 `#1A3A30` |
| Grid | `.shortcut-grid` / `.stats`: `repeat(auto-fit, minmax(200px, 1fr))`, gap 20px/16px |

### 6.5 Badge de status

`.badge` — padding `4px 10px`, raio 999px, Montserrat 12px 600, borda 1px, `white-space:nowrap`.
Variações: `--ok`, `--warn`, `--err`, `--info`, `--muted` (cores na seção 1.2). Uso obrigatório em coluna **Status** de toda tabela.

### 6.6 Modal

| Propriedade | Valor |
|---|---|
| Classes | `.modal` → `.modal__head` / `.modal__body` / `.modal__foot` |
| Caixa | `max-width:520px`, raio 8px, `box-shadow:0 8px 24px rgba(0,0,0,.12)`, fundo `#FFFFFF` |
| Head | bg `#2E5D4E`, texto `#FFF`, Montserrat 16px 600, padding `14px 20px`, `justify-content:space-between` |
| Body | padding 20px, Open Sans 14px |
| Foot | bg `#F5F5F0`, `border-top:1px solid #DDDDDD`, padding `16px 20px`, alinhado à direita, gap 12px |
| Overlayer | `rgba(13,31,26,.55)` em `.modal-backdrop` |

### 6.7 Menu lateral (sidebar)

| Propriedade | Valor |
|---|---|
| Classe | `.sidebar` dentro de `.shell` (`grid-template-columns: var(--sidebar-w) minmax(0,1fr)`) |
| Fundo | `#1A3A30`, texto `rgba(255,255,255,.88)` |
| Largura | 248px ≥1200 · 220px 1024–1199 · 264px drawer ≤768 |
| Item | padding `11px 24px`, 14px, `border-left:3px solid transparent`, gap de ícone 12px |
| Hover | `rgba(255,255,255,.06)` + `border-left-color:#C4973B` |
| Ativo | `.is-active`: `rgba(255,255,255,.10)`, borda esquerda `#C4973B`, peso 600 |
| Seção | `.sidebar__label` Montserrat 11px uppercase, cor `rgba(255,255,255,.55)`, padding `12px 24px 6px` |
| Separador | `.sidebar__sep` 1px `rgba(255,255,255,.12)`, margin `12px 24px` |
| Fixação | `position:sticky; top:64px; height:calc(100vh - 64px); overflow-y:auto` |
| ≤768px | `position:fixed; top:64px; left:0; bottom:0; transform:translateX(-100%); transition:.25s`; aberto por `#navtoggle:checked ~ .shell .sidebar { transform:none }` + sombra `0 0 40px rgba(0,0,0,.35)` |

### 6.8 Navbar (topbar)

| Propriedade | Valor |
|---|---|
| Classe | `.topbar` + `.menu-btn` (≤768) |
| Altura | 64px (`--topbar-h`), 56px ≤480 |
| Fundo / sombra | `#FFFFFF` / `0 2px 4px rgba(0,0,0,.08)` |
| Posição | `position:sticky; top:0; z-index:70` |
| Padding | `0 24px` |
| Marca | `.brand__mark` 36px circular bg `#2E5D4E` texto `#FFF` + nome Montserrat 16px 700 `#1A3A30` |
| Usuário | `.avatar` 36px circular bg `#E8D5A3` texto `#7A5A12` + papel (Recepcionista/Coveiro) + `.btn--sm` "Sair" |
| Hambúrguer | `.menu-btn`: 40×40, borda `1px solid #DDDDDD`, raio 4px, `display:none` → `inline-flex` ≤768; `.role` do usuário oculta ≤768 |

### 6.9 Cabeçalho de tela + navegação

| Classe | Spec |
|---|---|
| `.screen-head` | flex, wrap, gap 16px, bg `#FFF`, borda `1px #DDD` + `border-left:6px solid #C4973B`, raio 8px, padding `20px 24px`, margem inferior 24px |
| `.screen-tag` | ID da tela (T01…T17): Montserrat 20px 700, bg `#2E5D4E`, texto `#FFF`, padding `6px 14px`, raio 4px |
| `.screen-meta` | módulo · ator · **RFs** · RNF — Open Sans 14px `#666`, RFs em `b` `#1A3A30` |
| `.screen-role` | badge do ator, `margin-left:auto` |
| `.screen-foot` | `border-top:1px dashed #DDD`, padding-top 20px, chips de navegação |
| `.chip` | pill `#FFF` + borda `#DDD`, texto `#2E5D4E`, Montserrat 13px 600; hover borda `#2E5D4E` + bg `#F5F5F0` |

### 6.10 Alerta e placeholder

`.alert` padding `12px 16px`, raio 6px, 14px, borda 1px; variantes `--error` (`#FBE9E7`/`#96281B`/`#EFC4BF`), `--info` (`#E6F0EC`/`#2E5D4E`/`#C4DED5`), `--warn` (`#FBF2DE`/`#8A6516`/`#E8D5A3`).
`.ph` (placeholder de imagem/wireframe): borda tracejada `1px dashed #DDDDDD`, fundo listrado `#F5F5F0`/`#EFEFE8`, texto `#666` 13px centralizado.

## 7. Mapa tela → componentes

| Tela | Componentes |
|---|---|
| T01 | `.login-card`, input, `btn--primary`, `alert--error` |
| T02, T12 | navbar, sidebar, `.stats`, `.shortcut-grid`, chip |
| T03–T07, T14, T16, T17 | navbar, sidebar, `.card` + `.grid-2/3`, input/select/textarea, `.form-actions`, `.alert--info` |
| T08–T11, T13, T15 | navbar, sidebar, `.toolbar` + `.search`, `.table-wrap` + `.badge`, `.card` de formulário/detalhe |
| Confirmações | `.modal` + `.btn--danger` (inativar cliente, reservar cova, exumação) |

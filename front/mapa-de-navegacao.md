# Mapa de Navegação — Arrasta Para Cima (Sprint 2 · front-ui)

Fonte da coluna “Navegação”: `docs/analise-e-sprints.md` seção B. Coluna “Entradas/Saídas” = links realmente existentes nos HTML (verificados, relativos e sem quebra).

- **Protótipo:** `front/prototipo/index.html` → `../wireframes/Txx.html`
- **Wireframes:** `front/wireframes/T01.html` … `T17.html` (mesma pasta → links `Txx.html`)
- **Rota** = rota lógica prevista para a Sprint 3 (roteador). O wireframe não usa rota, usa o arquivo.

## 1. Tabela ID → rota → arquivo → entrada/saída

| ID | Tela | Rota (Sprint 3) | Arquivo | Ator | Entradas (vêm de) | Saídas (vai para) |
|---|---|---|---|---|---|---|
| T01 | Login | `/` · `/login` | `wireframes/T01.html` | Ambos | T02–T17 (botão **Sair / Encerrar sessão**) | **T02** (Recepcionista), **T12** (Coveiro) |
| T02 | Dashboard Recepção | `/recepcao` | `wireframes/T02.html` | Recepcionista | T01 (login), T03–T11 (sidebar + botões Voltar) | T01, **T03–T11** (sidebar + cards de atalho) |
| T03 | Registrar Óbito | `/recepcao/obito` | `wireframes/T03.html` | Recepcionista | T02, T04–T11 (sidebar) | T01, T02, **T04**, **T07** (próximos passos), T05, T06 |
| T04 | Registrar Velório | `/recepcao/velorio` | `wireframes/T04.html` | Recepcionista | T02, **T03**, T05–T11 (sidebar) | T01, **T02**, T03, T05 |
| T05 | Registrar Transporte | `/recepcao/transporte` | `wireframes/T05.html` | Recepcionista | T02, T03, T04, T06–T11 (sidebar) | T01, **T02**, T03, T06 |
| T06 | Registrar Preparação de Corpo | `/recepcao/preparacao` | `wireframes/T06.html` | Recepcionista | T02–T05, T07–T11 (sidebar) | T01, **T02**, T05, T07 |
| T07 | Registrar Sepultamento/Cremação | `/recepcao/procedimento-final` | `wireframes/T07.html` | Recepcionista | T02, **T03**, T04–T06, T08–T11 (sidebar) | T01, **T02**, T03, **T13** (solicitar cova) |
| T08 | Gerenciar Clientes | `/recepcao/clientes` | `wireframes/T08.html` | Recepcionista | **T02** ↔ **T08**, T03–T07, T09–T11 (sidebar) | T01, **T02**, T09, **T10** (contratos do cliente) |
| T09 | Gerenciar Planos Funerários | `/recepcao/planos` | `wireframes/T09.html` | Recepcionista | **T02** ↔ **T09**, T03–T08, T10–T11 (sidebar) | T01, **T02**, T08, **T10** |
| T10 | Gerenciar Contratos | `/recepcao/contratos` | `wireframes/T10.html` | Recepcionista | **T08**, **T09**, T02–T07, T11 (sidebar) | T01, **T02**, T08, T09, **T11** |
| T11 | Controlar Pagamentos | `/recepcao/pagamentos` | `wireframes/T11.html` | Recepcionista | **T10**, T02–T09 (sidebar) | T01, **T02**, **T10**, T09 |
| T12 | Menu Gerenciamento do Cemitério | `/cemiterio` | `wireframes/T12.html` | Coveiro | T01 (login), T13–T17 (sidebar “Menu do Coveiro”) | T01 (encerrar sessão), **T13**, **T14**, **T15**, **T16**, **T17** |
| T13 | Consultar Covas Disponíveis | `/cemiterio/covas` | `wireframes/T13.html` | Coveiro | **T12**, **T07** (solicitar cova), T14–T17 (sidebar) | T01, **T12**, **T14** (Reservar) |
| T14 | Registrar Entrada/Localização de Túmulo | `/cemiterio/tumulos/entrada` | `wireframes/T14.html` | Coveiro | **T12**, **T13**, T15–T17 (sidebar) | T01, **T12**, T13, **T15** |
| T15 | Pesquisar Registro de Túmulos | `/cemiterio/tumulos` | `wireframes/T15.html` | Coveiro | **T12**, T13, T14, T16, T17 (sidebar) | T01, **T12**, T14, **T16**, **T17** |
| T16 | Registrar Manutenção | `/cemiterio/tumulos/manutencao` | `wireframes/T16.html` | Coveiro | **T15**, T12–T14, T17 (sidebar) | T01, **T12**, **T15** |
| T17 | Registrar Exumação | `/cemiterio/tumulos/exumacao` | `wireframes/T17.html` | Coveiro | **T15**, T12–T16 (sidebar) | T01, **T12**, **T15** |

**Negrito** = navegação prevista no inventário (seção B). Demais links são o menu lateral global.

## 2. Menu lateral (transversal a todas as telas de app)

| Perfil | Itens do menu |
|---|---|
| Recepcionista (T02–T11) | Dashboard Recepção · Registrar Óbito · Velório · Transporte · Preparação · Sepultamento/Cremação · Clientes · Planos · Contratos · Pagamentos · **Sair da conta → T01** |
| Coveiro (T12–T17) | Menu do Coveiro · Covas Disponíveis · Entrada de Túmulo · Pesquisar Túmulos · Manutenção · Exumação · **Encerrar sessão → T01** |
| T01 (Login) | sem menu lateral (tela centralizada) |

Item ativo destacado com borda esquerda `#C4973B` (`.sidebar__link.is-active`).

## 3. Fluxos principais

1. **Óbito:** T01 → T02 → T03 → (T04 · T05 · T06) → T07 → **T13** (solicita cova) → T14 (Coveiro).
2. **Financeiro:** T02 → T08 / T09 → T10 → T11 → T02.
3. **Cemitério:** T01 → T12 → T13 → T14; T12 → T15 → (T16 | T17) → T12.
4. **Sessão:** qualquer tela → botão *Sair/Encerrar sessão* → T01.

## 4. Verificação executada

- 17/17 wireframes existem com `screen-tag` (ID) e `RFs:` visíveis no cabeçalho.
- Todos os `href="Txx.html"` dos 17 arquivos apontam para arquivos existentes (0 link quebrado).
- Inventário coberto: T01→T02/T12 · T02→T03–T11 · T03→T04/T07 · T04–T06→T02 · T07→T13 · T08↔T02 · T09↔T02 · T08/T09→T10→T11→T02 · T12→T13–T17 · T13→T14 · T14→T12 · T15↔T12→T16/T17 · T16/T17→T12.
- Protótipo: `front/prototipo/index.html` lista as 17 telas com links relativos `../wireframes/Txx.html`.

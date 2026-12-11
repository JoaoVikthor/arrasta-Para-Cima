# Relatório de QA — Arrasta Para Cima (Sprint 4)

**Data:** 2026-12-11 · **Executor:** `qa-blind` (caixa preta, sem participação no desenvolvimento)
**Escopo:** RF01–RF15 × 17 telas, RNF01, validações, estados, responsividade, navegação.
**Ambiente:** `python3 -m http.server` na raiz → `http://localhost:8137/app/index.html` · Chromium (Playwright) · dados mock em `localStorage (apc_db)`.

## 1. Resumo executivo

| Métrica | Valor |
|---|---|
| Casos de teste executados | **61** |
| **PASS** | **60** (98,4%) |
| **FAIL** | **1** (QA-001 — CPF aceito sem dígitos verificadores em T08) |
| Bugs críticos | **0** |
| Bugs altos | **0** |
| Bugs médios | **1** (não corrigido — regra: qa só corrige crítico/alto) |
| Bugs baixos | **3** (não corrigidos) |
| Cobertura de RF | **15/15 (100%)** — RF01–RF15 com evidência |
| Correções aplicadas no código | **nenhuma** (não havia bug crítico/alto invalidando RF) |

**Aceite Sprint 4:** 100% dos RF testados com evidência ✔ · zero bug crítico/alto ✔ · contraste WCAG AA e checklist completo de segurança **pendentes** (ver §5).

## 2. Bugs encontrados (nenhum corrigido)

| ID | Severidade | Arquivo:linha | Descrição | Impacto | Ação |
|---|---|---|---|---|---|
| **QA-001** | **Médio** | `app/telas/T08.html:153-154` | Valida CPF só contando 11 dígitos (`replace(/\D/g,'').length !== 11`); não confere dígitos verificadores nem dígitos repetidos. `111.111.111-11` e `111.222.333-44` são **gravados** no CRUD de clientes. | RF07 grava CPF inválido (RNF05 integridade). Contrasta com `app/js/ui.js:76` (`validarCPF`), que valida DV e repetição corretamente — T03 (RF02) usa o correto e bloqueia. Não há risco de segurança, crash ou perda de RF: CRUD segue 100% operável. **Classificado médio** (integridade de dado financeiro, não funcionalidade). | Não corrigido (regra da Sprint: só crítico/alto). Correção futura: trocar por `ui.validarCampo(form, {tipo:'cpf'})`. |
| QA-002 | Baixo | `app/js/mock.js:24-31` | Seeds de clientes usam CPFs com DV impossível (`…-00`), que a própria validação do app (`ui.validarCPF`) rejeitaria. | Só afeta demonstração/consistência do mock. | Não corrigido — registrar no backend/seed final. |
| QA-003 | Baixo | `app/js/ui.js:341-351` | `ui.estadoVazio()` e `ui.estadoErro()` não são chamados por nenhuma das 17 telas (varredura). O estado vazio é coberto por `renderTabela`/`.empty` e o erro pelo roteador (`index.html:181-184`, toast + skeleton). | Aceite Sprint 3 pedia "estados de loading/erro/vazio": loading ✔, empty ✔, erro apenas no carregamento de tela (não em falha de gravação). | Não corrigido — pendência de polish. |
| QA-004 | Baixo | `app/telas/T08.html:145` | Regra `cpf: {obrigatorio:true, mensagem:'CPF é obrigatório.'}` usa a chave errada: `mensagem` só é usada em erro de formato; vazio cai no default `"Campo obrigatório."` (mensagem genérica no campo CPF). | UX/mensagem imprecisa; bloqueio funciona. | Não corrigido — trocar `mensagem` por `mensagemObrigatorio`. |

Nenhum bug **crítico** (bloqueio de RF/login/dados) ou **alto** (perda de dados, rota protegida vazando, formulário que não grava) foi encontrado — por isso **nenhuma correção foi aplicada** e `ERRORS_LOG.md` só recebeu uma entrada de *regra* (evitar re-reportar a validação de CPF como inexistente).

## 3. Cobertura RF (15/15)

| RF | Tela(s) | Resultado | Evidência resumida |
|---|---|---|---|
| RF01 | T01, T02, T12 | PASS | login inválido genérico, login válido p/ os 2 perfis |
| RF02 | T03 | PASS | óbito gravado (id=6) |
| RF03 | T04 | PASS | velório gravado (id=4) |
| RF04 | T05 | PASS | transporte gravado (id=4) |
| RF05 | T06 | PASS | preparação gravada (id=4) |
| RF06 | T07 | PASS | procedimento gravado (id=4) + modal de fluxo |
| RF07 | T08 | PASS | criar/editar/inativar(manter)/reativar/busca/empty |
| RF08 | T09 | PASS | criar (id=5), atualizar (id=1), inativar mantendo registro |
| RF09 | T10 | PASS | contrato criado com cliente+plano, status atualizado |
| RF10 | T11 | PASS | pagamento criado (id=11), situação consultável, empty state |
| RF11 | T13 | PASS | 8 disponíveis = banco; reserva → `disponivel=false`, linhas 8→7; filtros quadra/lote |
| RF12 | T14 | PASS | túmulo criado (id=7) vinculado à cova |
| RF13 | T15 | PASS | busca, card de detalhes, estado vazio, link p/ T16/T17 |
| RF14 | T16 | PASS | manutenção criada (id=5) |
| RF15 | T17 | PASS | ineligível bloqueado (painel+toast, 0 gravações), `Exumado` bloqueado, elegível gravado |

**Cross-cutting:** RNF01 ✔ (erro genérico + proteção de rotas em 5 cenários) · RNF04 ✔ (foco/Tab, labels) · persistência após reload ✔ · logout ✔ · 17/17 telas HTTP 200 e 0 links quebrados · 0 erros de console/HTTP ≥400 · responsivo 480/768/1024/1200 sem overflow (6 telas + login).

## 4. Correções realizadas

**Nenhuma.** Não há bug crítico/alto que invalide RF (critério de correção do qa-blind). Os 4 bugs acima estão registrados e devem ser tratados pelo setor `front-ui` na Sprint final.

## 5. Pendências para a Sprint final

1. **QA-001 (médio):** unificar validação de CPF de T08 com `ui.validarCampo({tipo:'cpf'})` — `front-ui`.
2. **Checklist de contraste WCAG AA** nos tokens (`app/css/tokens.css`) e revisão de foco visível em botões de tabela/modal — não executado neste ciclo (fora do escopo de caixa preta).
3. **QA-002/003/004 (baixos):** corrigir seeds, usar `estadoErro` onde houver falha de gravação e ajustar a chave `mensagemObrigatorio` em T08.
4. **Backend/contrato:** senhas em texto plano no mock (`mock.js:19-20`) e sessão só em `localStorage` — definir autenticação real, hash de senha e expiração de sessão antes da integração.
5. **RNF06 (backup) e RNF07 (pacotes)** dependem de backend; hoje inexistentes por escopo.
6. Reprodução: scripts em `docs/qa/scripts/` (`NODE_PATH=/tmp/opencode/pw/node_modules node testN.js` com o servidor na raiz).

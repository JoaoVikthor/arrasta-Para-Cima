# Relatório de Segurança — Arrasta Para Cima (front estático)

> **Setor:** `sec` (`sec-audit`) · **Data:** 2026-12-11 · **Escopo:** `app/` (HTML/CSS/JS puro, mock em localStorage, sem backend)
> **Referências:** `ERRORS_LOG.md` · RNF01/RNF05 (`UML/.../Trabalho_Arrasta_Para_Cima.md`) · aceite Sprint 4 seção C (`docs/analise-e-sprints.md:70`)
> **Método:** análise estática completa de `index.html`, `js/{auth,mock,ui}.js` e as 17 `telas/*.html` + teste dinâmico com Playwright 1.65 (`NODE_PATH=/tmp/opencode/pw/node_modules`) contra `python3 -m http.server` (porta 8931).
> **Scripts:** `/tmp/opencode/sec-audit.js` (37 verificações), `/tmp/opencode/sec-audit2.js` (retestes + payload persistido).

## Resumo executivo

| Severidade | Qtd | Ocorrências |
|---|---|---|
| **Crítico** (XSS executável / bypass de perfil) | **0** | nenhum |
| **Médio** | 4 | sessão forjável (client-side), senha em texto puro no mock, contraste botão secundário 2.68:1, anel de foco de botão 1.48:1 |
| **Baixo** | 6 | placeholder 2.85:1, borda de input 1.36:1, borda `--success` 2.87:1, `formatar()` sem escape em T13, `renderTabela` confia em `col.formatar`, hint de credenciais demo no DOM |

**Correções aplicadas: nenhuma** — nenhum bug crítico foi encontrado (XSS não executável em nenhum ponto; bloqueio de perfil funciona sem forjar sessão). Nada foi editado em `app/` nem em `docs/qa/`. `ERRORS_LOG.md` não foi alterado (regra: registrar apenas correções/lacunas comprovadas).

---

## 1. Autenticação / perfis (RNF01)

| # | Verificação | Status | Evidência |
|---|---|---|---|
| 1.1 | Erro de login **genérico** (não revela se usuário existe) | **OK** | `auth.login('joao.rec','senha-errada')` e `auth.login('usuario-que-nao-existe','x')` → resposta idêntica: `"Login ou senha inválidos."` (`app/js/auth.js:53`) |
| 1.2 | Usuário **inativo** recebe a mesma mensagem genérica | **OK** | `DB.usuarios[0].ativo=false` → mesmo texto; sem flag distinta (`auth.js:54`) |
| 1.3 | Bloqueio de rota por perfil (Recepcionista ↔ Coveiro) | **OK** | logado como recepcionista, `?tela=T12` → redirect `tela=T02`; como coveiro, `?tela=T08` → redirect `tela=T12` (`index.html:220-222` → `auth.requirePerfil`) |
| 1.4 | Login válido entra na app / sem sessão volta a T01 | **OK** | teste de navegação |
| 1.5 | **Logout limpa a sessão** | **OK** | após `#btn-sair`, `localStorage.apc_session === null` (`auth.js:67`) |
| 1.6 | Sessão (`apc_session`) não guarda senha | **OK** | payload = `{id,nome,login,perfil,em}` |
| 1.7 | **Sessão forjada** (editar `apc_session` no localStorage) | **FALHA (médio · limitação estrutural)** | `{"perfil":"recepcionista"}` → T08 e T03 abrem normalmente; com `perfil:"coveiro"` → T17. A autenticação é 100% client-side e o `requirePerfil` só compara `sessao.perfil` (`auth.js:70-75`). **Não corrigível** em front puro com mock (atacante também controla `apc_db`); ver recomendações §7 |
| 1.8 | Valor de `senha` em texto puro no mock | **FALHA p/ produção · aceitável p/ demo** | `mock.js:19-20` (`senha:'123456'`), persistido em `apc_db`. Classificação: **aceitável apenas como seed de demonstração** (é o próprio dado de demonstração exibido no hint do login); inaceitável em backend real → `bcrypt`/`argon2` + salt |
| 1.9 | Perfis forjados fora do mapa (ex.: `perfil:"admin"`) | **OK** | `perfilDaTela()` (`index.html:116-121`) só aceita telas dos menus oficiais; perfil desconhecido cai em `homeDoPerfil` e é rejeitado nas telas com perfil exigido |

## 2. Vazamento de dados

| # | Verificação | Status | Evidência |
|---|---|---|---|
| 2.1 | Senha/hash no DOM | **parcial** | após login o HTML oculto do `#view-login` ainda contém o hint **intencional** de credenciais demo (`index.html:36`) — nenhum outro ponto. Recomendação: remover/condicionar em produção |
| 2.2 | Senha/hash no console | **OK** | 0 `console.log/info/warn/error` no app (só em `testes-smoke.js`, que não roda no browser); varredura de `123456|senha|123.456.789` nos logs do Playwright → 0 ocorrências |
| 2.3 | Senha indevida no localStorage | **parcial** | `apc_session` limpa ✓; `apc_db` contém `"senha":"123456"` em claro (mock — item 1.8) |
| 2.4 | CPF exposto em logs | **OK** | nenhum log; CPFs aparecem apenas em tabelas de negócio (T08/T03), exigido pelo RF07/RF02 |
| 2.5 | Chaves de storage | **OK** | apenas `apc_db` e `apc_session` |

## 3. Injeção / XSS

Payloads usados em todos os pontos:
`P1 = <img src=x onerror="window.__xss=1">` · `P2 = "><script>window.__xss2=1</script>`
Critério: dispara `dialog`/`window.__xss` → **crítico**; vira elemento no DOM → alto; vira texto → OK.

| # | Ponto de entrada | Status | Evidência |
|---|---|---|---|
| 3.1 | **T08** nome de cliente (novo + editar) | **OK** | P1 e P2 salvos e reexibidos: `imgs=0`, `x1=false`, `x2=false`, `scr=0`; HTML contém `&lt;img` (texto) |
| 3.2 | **T08** busca (mensagem de lista vazia com o termo) | **OK** | termo passa por `escapeHTML` em `renderTabela` (`ui.js:181`) |
| 3.3 | **T09** descrição do plano + serviços inclusos | **OK** | gravado e renderizado como texto |
| 3.4 | **T10** checkboxes de serviços (consome `servicosInclusos` do plano) | **OK** | `escapeHTML` em `T10.html:199-200`; nenhum elemento injetado |
| 3.5 | **T15** busca (query do usuário) | **OK** | contagem usa `textContent` (`T15.html:118`); DOM final: `0 resultados para "&lt;img src=x onerror=..."` |
| 3.6 | **T15** lista + painel de detalhes com **nome de falecido persistido** malicioso | **OK** | payload gravado via T03, pesquisado e aberto nos detalhes: `imgs=0`, sem `<img src=x>` |
| 3.7 | **T17** motivo da exumação (gravado e listado) | **OK** | elegibilidade liberada (túmulo id 3 com `dataEntrada=2015-01-01`), 2 exumações com P1/P2 gravadas; `T17.html:94-96` escapa; `imgs=0` |
| 3.8 | **T03** nome do falecido → tabela T03 | **OK** | render padrão de `renderTabela` escapa (`ui.js:201`) |
| 3.9 | **T02** dashboard (mesmo dado) | **OK** | `imgs=0` |
| 3.10 | **T04** `<select>` de óbitos com dado malicioso | **OK** | `escapeHTML` em `T04.html:113` |
| 3.11 | **T02/T11** montagem de `stat`/`bloco` | **OK** | valores estáticos/formatados; `bloco` escapa (`T11.html:156`) |
| 3.12 | `eval`/`new Function` | **OK** | só nos bootstraps de telas estáticas (`new Function(s.textContent)`), conteúdo não controlável pelo usuário |
| 3.13 | Total da bateria | **OK** | **0 `dialog`(alert), 0 `pageerror`, 0 execução** em ~20 injeções |

**Conclusão XSS: nenhum bug executável → nenhum fix aplicado.** Ponto cego de projeto (baixo): `ui.renderTabela` **não escapa** o retorno de `col.formatar` (`ui.js:197`) — hoje todos os `formatar` escapam (auditoria linha a linha), **exceto** `T13.html:65` (`return 'Quadra ' + v`), cujo valor hoje só vem do seed. Se `covas` virar entidade editável, vira XSS armazenado.

## 4. Integridade (RNF05)

| # | Verificação | Status | Evidência |
|---|---|---|---|
| 4.1 | Inativar cliente **não remove** o registro | **OK** | antes/depois: `total=8` (inalterado), `clientes[1].ativo=false`, 2 inativos; soft-delete em `mock.js:222-232` + `db.inativar` |
| 4.2 | Reservar cova não corrompe dados | **OK** | cova id 3: apenas `disponivel: true→false`; `quadra/lote/numero` intactos; `total=12` (`T13.html:126` usa `db.save` parcial) |
| 4.3 | `db.reset()` restaura seed | **OK** | após inativar cliente + reservar cova: clientes=8 (id1 ativo), inativos=1, cova3=true, cova1=false, usuários=2, óbitos=5, exumações=3 |

## 5. Acessibilidade / contraste (WCAG AA)

Razões calculadas com a fórmula WCAG 2.x (`L = 0.2126R+0.7152G+0.0722B` linearizado; `CR = (Lmaior+0.05)/(Lmenor+0.05)`).

### 5.1 Contraste de texto (limiar 4.5:1 normal / 3:1 ≥18.66px bold)

| Par | Razão | Status |
|---|---|---|
| `--text` **#333333** sobre **#FFFFFF** | **12.63** | OK (AAA) |
| **#333333** sobre `--bg-alt` **#F5F5F0** | **11.55** | OK (AAA) |
| `--text-muted` **#666666** sobre **#FFFFFF** (`.hint`, `.screen-meta`) | **5.74** | OK (AA) |
| **#666666** sobre **#F5F5F0** | **5.25** | OK (AA) |
| **#FFFFFF** sobre `--c-primary` **#2E5D4E** (botão primário, `<th>` de tabela) | **7.52** | OK (AAA) |
| **#FFFFFF** sobre `--c-primary-dark` **#1A3A30** (sidebar, toast escuro) | **12.41** | OK (AAA) |
| `--c-primary` **#2E5D4E** sobre #FFF (link, `.btn--outline`, `.screen-tag`) | **7.52** | OK (AAA) |
| `--c-primary-dark` **#1A3A30** sobre #FFF (h1–h3) | **12.41** | OK (AAA) |
| sidebar `rgba(255,255,255,.88)` s/ #1A3A30 | **9.97** | OK |
| sidebar label `rgba(255,255,255,.55)` s/ #1A3A30 | **4.91** | OK (AA) |
| badge ok **#1E7A45/#E4F3EA** · warn **#8A6516/#FBF2DE** · err **#96281B/#FBE9E7** · info **#2E5D4E/#E6F0EC** · muted **#555555/#EFEFEF** | **4.66 / 4.77 / 6.85 / 6.46 / 6.48** | OK (AA) — todos os `alert--*` e toasts usam os mesvos pares |
| `--danger` **#C0392B** sobre #FFF (`.req`, `.err-msg`, `.btn--danger`) | **5.44** | OK (AA) |
| **#FFFFFF** sobre `--c-secondary` **#C4973B** (`.btn--secondary`) | **2.68** | **FALHA (AA)** — `components.css:70` |
| placeholder **#999999** sobre #FFF (14px) | **2.85** | **FALHA (AA)** — `components.css:130` |
| `--info` **#4A8B75** sobre #FFF | **4.01** | parcial (só AA em texto ≥18.66px/14pt bold) |
| `--success` **#27AE60** sobre #FFF (borda `.input--success`) | **2.87** | parcial (borda não-texto, limiar 3:1) |

### 5.2 Contraste não-texto / foco (WCAG 1.4.11 — limiar 3:1)

| Elemento | Razão | Status |
|---|---|---|
| `:focus-visible` global → `outline: 2px solid #2E5D4E` (links, âncoras) | **7.52** | OK |
| `.input:focus` → `border: 2px solid #2E5D4E` (+ halo `.15`) | **7.52** (borda) | OK |
| `.btn:focus-visible` → `outline: none` + `box-shadow: 0 0 0 3px rgba(46,93,78,.25)` | **1.48** | **FALHA (AA)** — `components.css:63` + `tokens.css:69`; mediido em runtime: `box-shadow: rgba(46,93,78,0.25) 0 0 0 3px` |
| halo de input `rgba(46,93,78,.15)` (só halo, sem borda) | **1.26** | compensado pela borda 2px #2E5D4E |
| borda padrão de input `--border` **#DDDDDD** s/ #FFF | **1.36** | **FALHA (AA)** — `components.css:119` (limiar 3:1 p/ limite de componente) |

### 5.3 Navegação por teclado, labels e aria

| # | Verificação | Status | Evidência |
|---|---|---|---|
| 5.3.1 | Foco visível no Tab (form T17, 8 elementos) | **parcial** | links/âncoras: `outline: solid 2px` ✓; **botões `.btn`**: `outline:none` + halo 1.48:1 → abaixo do limiar (item 5.2) |
| 5.3.2 | Labels associadas a todos os inputs | **OK** | varredura nas **16 telas autenticadas** (T02–T17): 0 inputs sem `label[for]`, `aria-label` ou label wrapping |
| 5.3.3 | Nome acessível em botões/links de ícone | **OK** | 0 elementos sem texto sem `aria-label`: `#menu-btn` (`index.html:43`), `.modal__close` (`ui.js:251`), avatar `aria-hidden` |
| 5.3.4 | Estados vivos | **OK** | `aria-live="polite"` em contagens (T13/T15), `role="status"` em toasts (`ui.js:323`), `role="alert"` em erros de login/elegibilidade, `aria-invalid` em campos (`ui.js:93`) |

## 6. Robustez / roteador

| # | Verificação | Status | Evidência |
|---|---|---|---|
| 6.1 | `?tela=../../etc/passwd` (path traversal) | **OK** | `telaPedida()` só aceita chaves da whitelist `TELAS` (`index.html:123-129`); cai no fallback (home da sessão), `fetch` só é chamado com `tela` validado (`index.html:178`), 0 `pageerror` |
| 6.2 | `?tela=inexistente` | **OK** | mesmo fallback, sem erro; URL mantém o parâmetro inválido (cosmético) |
| 6.3 | Reload no meio do formulário (T08) | **OK** | após reload: `db.list('clientes').length=8`, sessão válida, tela montada, 0 erros; `apc_db` versionado (`__versao`) e re-semeado se corrompido (`mock.js:145-156`) |
| 6.4 | JSON corrompido no `apc_db`/`apc_session` | **OK** | `try/catch` nos dois loaders → fallback para seed/`null` |

**Checklist Sprint 4 seção C ("não expor senha · proteção de rotas · mensagens de erro genéricas"):** 2/3 **OK** (rotas + mensagens); "não expor senha" **parcial** (session limpa, mock em claro).

---

## 7. Recomendações para o backend futuro

1. **Autenticação server-side:** endpoint `/login` valida credenciais, devolve cookie `HttpOnly; Secure; SameSite=Strict` (ou JWT curto) — nunca confiar em `localStorage` (hoje a sessão é forjável em 5 segundos, item 1.7).
2. **Senhas:** `argon2id`/`bcrypt` (custo ≥12) + salt; nunca retornar/hash em resposta; remover o hint de credenciais do login (item 2.1).
3. **Autorização:** repetir o `requirePerfil` no servidor em **cada** rota (o front já tem o mapa `MENU` como referência: recepcionista T02–T11, coveiro T12–T17) — o front nunca é autoridade.
4. **Sessão:** expiração, invalidação no logout, opções de "logout em todos os dispositivos"; rate-limit + lockout progressivo no login (mitiga enumeração, que hoje só a mensagem genérica cobre).
5. **Input/encoding:** manter escape no render (já existe `ui.escapeHTML`) **e** adicionar escape automático em `renderTabela` para `col.formatar` + corrigir `T13.html:65` (item 3.13); no backend: validação por schema (tamanho/tipo), CSP `default-src 'self'` e cabeçalhos `X-Content-Type-Options`, `Referrer-Policy`.
6. **Dados:** CPF/óbito = PII → logar apenas metadados (sem valor), manter trilha de auditoria (quem alterou/quando), backup diário conforme RNF06.
7. **WCAG AA:** trocar `--c-secondary` em `.btn--secondary` por variante ≥4.5:1 (ou texto escuro `#1A3A30` → 8.6:1), placeholder ≥ `#767676`, borda de input ≥3:1 (ex.: `#767676`), e `.btn:focus-visible` usar `outline: 2px solid #2E5D4E` (7.52:1) em vez do halo de 1.48:1.

---
*Arquivos lidos (sem edição): `app/index.html`, `app/js/{auth,mock,ui}.js`, `app/css/{tokens,components}.css`, `app/telas/T01–T17.html`. Arquivos criados: este relatório. Nenhum código corrigido (0 bugs críticos).*

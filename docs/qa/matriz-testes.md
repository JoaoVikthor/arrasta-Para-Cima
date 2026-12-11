# Matriz de Testes — Arrasta Para Cima (Sprint 4 · QA)

- **Escopo:** RF01–RF15 × 17 telas (T01–T17) + RNF01 (mensagens genéricas), estados e responsividade.
- **Método:** caixa preta, navegador real (Playwright/Chromium) servindo `python3 -m http.server` na raiz → `http://localhost:8137/app/index.html`.
- **Perfis:** `joao.rec/123456` (Recepcionista) · `carlos.cov/123456` (Coveiro).
- **Resultado global:** **60 PASS / 1 FAIL** (61 casos). Único FAIL = QA-001 (bug médio, não corrigido por regra da Sprint).
- Scripts: `docs/qa/scripts/test1.js` (funcional), `test2.js` (estados/responsividade), `test3.js` (operabilidade complementar).

## 1. Requisitos funcionais (RF01–RF15)

| RF | Tela(s) | Passos | Esperado | Resultado | Evidência (observado) |
|---|---|---|---|---|---|
| RF01 — Autenticar com perfis | T01, T02, T12 (+T03–T11, T13–T17) | Login inválido (senha errada / usuário inexistente / vazio) → login válido Recepcionista → login válido Coveiro | Sessão criada e roteada por perfil; falha com mensagem genérica | **PASS** | Senha errada e usuário inexistente → mesma string `"Login ou senha inválidos."`; vazio → `"Informe login e senha."`; `joao.rec` → `index.html?tela=T02`; `carlos.cov` → `index.html?tela=T12`; 4 casos (RNF01-1/2, RF01-1/2) |
| RF02 — Registrar óbito | T03 | Submit vazio → submit válido (nome, CPF, data, idade, CRM) | Bloqueia vazio; grava em `db.obitos` | **PASS** | Vazio: 5 `.err-msg`, 0 gravações. Válido: óbito `id=6` gravado (6 total) |
| RF03 — Registrar velório | T04 | Selecionar óbito + data/horário/local/endereço → Salvar | Grava em `velorios` com vínculo `obitoId` | **PASS** | Velório `id=4` gravado (4 total), `obitoId=6` |
| RF04 — Registrar transporte | T05 | Óbito + origem/destino/dataHora/veículo → Salvar transporte | Grava em `transportes` | **PASS** | Transporte `id=4` gravado (4 total), `obitoId=6` |
| RF05 — Preparação de corpo | T06 | Óbito + tipo/dataHora/responsável/observações → Salvar preparação | Grava em `preparacoes` | **PASS** | Preparação `id=4` gravada (4 total), `responsavel="Equipe QA"` |
| RF06 — Sepultamento/cremação | T07 | Óbito + tipo=Cremação + status + dataHora → Salvar | Grava em `procedimentos`; abre modal de próximos passos (T13/T03/T02) | **PASS** | Procedimento `id=4` gravado (4 total), `tipo=Cremação`, `obitoId=6` |
| RF07 — Gerenciar clientes (C/U/D) | T08 | Criar → Editar → Inativar (modal) → Reativar → Busca | CRUD completo; inativar = soft-delete (registro mantido) | **PASS** | Criar `id=9`; editar nome; inativar `ativo=false` **total segue 9/9 e linha visível na tabela**; reativar `ativo=true`; busca `"Ana Luiza"` → 1 linha; busca sem resultado → `.empty` |
| RF08 — Planos (cadastrar + atualizar) | T09 | Novo plano → Editar → Inativar | Grava/atualiza; inativar mantém registro | **PASS** | Plano `id=5, valor=99,9` criado; edição `id=1` → `nome="…EDITADO"`, `valorMensal=99.9`; inativado `id=1` mantido (total 4 = antes) |
| RF09 — Contratos (criar + vincular) | T10 | Novo contrato (nº, data, cliente, plano, status, valor) → Editar → busca | Grava com vínculos `clienteId`/`planoId`; atualiza status | **PASS** | Contrato `id=7` (`cliente=1`, `plano=1`) criado; edição `id=1` → status `Concluído`; campo de busca presente |
| RF10 — Pagamentos (registrar + consultar) | T11 | Novo pagamento (data, valor, forma, status, contrato) → consulta | Grava e exibe situação (badges) | **PASS** | Pagamento `id=11, valor=100` criado; tabela exibe `Quitado/Pendente/Em atraso`; busca sem resultado → estado vazio |
| RF11 — Consultar covas disponíveis | T13 | Listar → filtro quadra/lote → Reservar (modal) | Só `disponivel=true`; reserva muda status e sai da lista | **PASS** | 8 linhas = 8 disponíveis no banco; filtro Quadra A → 3 (`"3 covas disponíveis."`), +lote 02 → 2; reservar `id=3` → `disponivel=false`, linhas 8→7 |
| RF12 — Entrada/localização de túmulo | T14 | Código + data + status + óbito + cova → Salvar entrada | Grava em `tumulos` e marca cova como ocupada | **PASS** | Túmulo `id=7, codigo=C-05-12, covaId=1` gravado (7 total) |
| RF13 — Pesquisar túmulos | T15 | Busca `"Sebastião"` → detalhes → link p/ T16/T17; busca `"ZZZQQQ"` | Resultados + card de detalhes + estado vazio | **PASS** | Busca encontra falecido; `"ZZZQQQ"` → estado vazio; detalhes `"Detalhes — A-01-01"` com Manutenções/Exumações; link T17 → `#t17-tumulo="1"` pré-selecionado |
| RF14 — Manutenção de túmulos | T16 | Data + tipo + descrição + local → Salvar manutenção | Grava em `manutencoes` | **PASS** | Manutenção `id=5` gravada (5 total) |
| RF15 — Exumação + status do túmulo | T17 | Túmulo ineligível (entrada 04/12/2026) → submit; túmulo `Exumado` → select; túmulo elegível (entrada 10/01/2018) → submit | Bloqueia ineligible; permite elegível | **PASS** | Painel `"Não elegível: entrada em 04/12/2026 (há 0 ano(s)). Mínimo de 5 anos"` + toast `"Exumação bloqueada —…"`, 0 gravações; `"Túmulo já exumado — novo registro bloqueado."`; elegível → `"✔ Elegível (há 8 anos)"` e registro `id=4` gravado |

## 2. Requisitos não funcionais e cross-cutting

| Item | Tela(s) | Passos | Esperado | Resultado | Evidência |
|---|---|---|---|---|---|
| RNF01 — erro genérico de login | T01 | Comparar mensagem p/ senha errada vs usuário inexistente | Mesma mensagem, sem revelar qual campo falhou | **PASS** | `"Login ou senha inválidos."` idêntica nos 2 cenários |
| RNF01 — proteção de rotas | T01/T02/T03/T08/T12/T13 | Coveiro → T08 e T03; Recepcionista → T13; sem sessão → T13; pós-logout → T13 | Redireciona ao menu do perfil (T12/T02) ou T01 | **PASS** | coveiro→`tela=T12`, coveiro→`tela=T12`, recep.→`tela=T02`, sem sessão→`tela=T01`, pós-logout→`tela=T01`; recepcionista em T08 liberado (T08 é tela dele) |
| RNF04 — usabilidade/foco | T01 | Tab a partir do load | Foco cai nos campos de login em ordem | **PASS** | `login-usuario` (auto-foco) → Tab → `login-senha` → Tab → `btn-entrar`; inputs do T01 todos com `<label for>` |
| RNF05 — integridade (validação) | T03, T08 | Submit vazio; CPF `"abc"`; CPF `111.111.111-11` | Bloqueia vazio e CPF inválido | **1 PASS / 1 FAIL** | T03 vazio → 5 erros, 0 gravações; T03 CPF repetido → `"CPF inválido. Confira os dígitos."` (bloqueado); T08 CPF `"abc"` → bloqueado (`"Campo obrigatório."`); **T08 CPF `111.111.111-11` → GRAVADO (bug QA-001, `T08.html:153` conta só 11 dígitos)** |
| Persistência (reload) | T17/T08 | Recarregar a página após gravações | Dados permanecem (`localStorage.apc_db`) | **PASS** | Exumações 4 após reload (mesmo nº pós-gravação); CRUD T08 sobrevive a navegação |
| Logout | T01 | Botão `Sair` → acesso direto a T13 | Volta p/ T01 e revoga acesso | **PASS** | `index.html?tela=T01` com login visível; T13 pós-logout → T01 |
| Navegação / links | T01–T17 | Fetch das 17 `telas/Txx.html`; coleta de todos os `a[href]` das 17 telas; console/HTTP | HTTP 200, sem alvo inexistente, sem erro de console | **PASS** | 17/17 HTTP 200; 16 telas distintas linkadas, 0 alvos inválidos; 0 erros de console e 0 respostas ≥400 em toda a sessão |
| Estados: loading | T08 (fetch atrasado 900 ms) | Interceptação de rede | Spinner de loading visível | **PASS** | `#main .loading` detectado durante atraso |
| Estados: error | T03 (fetch abortado) | Interceptação de rede | Toast de falha + estrutura padrão | **PASS** | `"Falha ao carregar T03; exibindo estrutura padrão."` + `.screen-head` presente |
| Estados: empty | T08, T09, T10/T11, T13, T15 | Busca sem resultado / entidade zerada | Mensagem de vazio amigável | **PASS** | `.empty` em T08 (`Nenhum cliente encontrado…`), T09 (`Nenhum plano cadastrado…`), T11, T15; `renderTabela` cobre todas as listas |
| Estados: `ui.estadoErro`/`estadoVazio` | Todas | Varredura das 17 telas | Uso onde especificado | **PASS (com ressalva)** | Nenhuma tela chama `estadoErro`/`estadoVazio` (`ui.js:341-351`) — vazio é coberto por `renderTabela` e erro pelo roteador (QA-003, baixo) |
| Responsividade | T01, T02, T08, T10, T13, T17 | 480 / 768 / 1024 / 1200 px → medir `scrollWidth` vs `innerWidth` | Sem overflow horizontal | **PASS** | 4 breakpoints × 6 telas + login 480 px: `scrollW == innerW` em todos (ex.: 480/480); screenshots em `/tmp/opencode/qa/*-480.png` |

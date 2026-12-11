# Análise e Sprints — Arrasta Para Cima (GATE Sprint 1)

Fontes: `ERRORS_LOG.md`, `UML/plan.md`, `UML/projeto-arrasta-para-cima/diagramas/*.puml` (10), `UML/projeto-arrasta-para-cima/docs/Trabalho_Arrasta_Para_Cima.md`, `Arrasta para cima(prompt).txt`.

## A. Validação do gate

| Etapa | Status | Observação |
|---|---|---|
| UML — 10 .puml existem, com `@startuml`/`@enduml` e title válidos | OK | 04, 05, 07, 08, 09, 10, 11, 12, 13, 14 |
| Casos de uso cobrem RF01–RF15 | OK | UC01–UC15, atores Recepcionista/Coveiro |
| Classes = Dicionário Único do Domínio | OK | herança, composições, multiplicidades presentes |
| Pacotes/objetos/atividades/comunicação/sequência | OK | atividades restrito ao Coveiro com as 4 ramificações |
| Estados (12), Componentes (13), Implantação (14) | OK | presentes no diretório |
| RFs mapeados a telas | OK | Seção B — RF01–RF15 + login cobertos |
| `UML/plan.md` cobre os 10 diagramas | OK | estrutura de pastas, Fase 8 e seção "Diagramas adicionais (12–14)" listam os 10 (04, 05, 07–14) — fechado em 2026-12-11 |
| `docs/Trabalho_*.md` contém os 10 diagramas | OK | seções 12 (Estados), 13 (Componentes) e 14 (Implantação) adicionadas em 2026-12-11 — cobre 4–14 |
| Checklist Fase 9 do plan.md | OK | itens 2–4 marcados com evidência em 2026-12-11 (RF01–RF15 em 04; Coveiro+4 ramificações em 09; nomes 05/08/10/11 conferidos) |
| `ERRORS_LOG.md` cumprido | OK | lacuna falsa: `.opencode/skills-catalog.md` existe desde o commit inicial `fab0a6a` (ver ERRORS_LOG 2026-12-11) |

**Gate: PASSOU (pendências fechadas em 2026-12-11)** — (1) diagramas 12–14 documentados no trabalho, (2) plan.md/checklist atualizados com evidência, (3) skills-catalog: lacuna falsa (arquivo existe desde `fab0a6a`).

## B. Inventário de telas (17)

### Módulo Autenticação
| ID | Tela | Ator | RFs | Elementos | Navegação |
|---|---|---|---|---|---|
| T01 | Login | Ambos | RF01, RNF01 | inputs login/senha, botão Entrar, erro de credenciais | Raiz → T02 (Recepcionista) / T12 (Coveiro) |

### Módulo Atendimento (Recepcionista)
| ID | Tela | Ator | RFs | Elementos | Navegação |
|---|---|---|---|---|---|
| T02 | Dashboard Recepção | Recepcionista | RF01 | cards de atalho, menu lateral, sair | T01 → T03–T11 |
| T03 | Registrar Óbito | Recepcionista | RF02 | nome, cpf, data morte, idade, CRM legista, Salvar | T02 → T04/T07 |
| T04 | Registrar Velório | Recepcionista | RF03 | data, horário, localTipo (select), endereço | T02/T03 → T02 |
| T05 | Registrar Transporte | Recepcionista | RF04 | origem, destino, dataHora, veículo | T02/T03 → T02 |
| T06 | Registrar Preparação de Corpo | Recepcionista | RF05 | tipoProcedimento, dataHora, responsável, observações | T02/T03 → T02 |
| T07 | Registrar Sepultamento/Cremação | Recepcionista | RF06 | tipo (select), dataHora, status, vínculo óbito+cova | T03 → T13 (solicita cova) |

### Módulo Financeiro (Recepcionista)
| ID | Tela | Ator | RFs | Elementos | Navegação |
|---|---|---|---|---|---|
| T08 | Gerenciar Clientes | Recepcionista | RF07 | tabela CRUD, busca, form (nome, cpf, telefone, endereço) | T02 ↔ T08 |
| T09 | Gerenciar Planos Funerários | Recepcionista | RF08 | tabela, form (nome, descrição, valorMensal, serviços) | T02 ↔ T09 |
| T10 | Gerenciar Contratos | Recepcionista | RF09 | form (nº, dataInicio, status, valorTotal), vincular serviços/plano | T08/T09 → T10 → T11 |
| T11 | Controlar Pagamentos | Recepcionista | RF10 | registrar (data, valor, forma, status), consultar situação | T10 → T11 → T02 |

### Módulo Cemitério (Coveiro)
| ID | Tela | Ator | RFs | Elementos | Navegação |
|---|---|---|---|---|---|
| T12 | Menu Gerenciamento do Cemitério | Coveiro | RF01 | 4 atalhos, encerrar sessão | T01 → T13–T17 |
| T13 | Consultar Covas Disponíveis | Coveiro | RF11 | filtros quadra/lote, tabela disponivel=true, reservar | T12 → T14 |
| T14 | Registrar Entrada/Localização de Túmulo | Coveiro | RF12 | códigoLocalizacao, dataEntrada, status, vínculo óbito/cova | T13 → T12 |
| T15 | Pesquisar Registro de Túmulos | Coveiro | RF13 | busca nome/localização, card de detalhes | T12 ↔ T15 → T16/T17 |
| T16 | Registrar Manutenção | Coveiro | RF14 | data, tipo, descrição, local | T15 → T12 |
| T17 | Registrar Exumação | Coveiro | RF15 | dataAgendada, motivo, status, verificação elegibilidade | T15 → T12 |

Cobertura: RF01→T01/T02/T12; RF02→T03; RF03→T04; RF04→T05; RF05→T06; RF06→T07; RF07→T08; RF08→T09; RF09→T10; RF10→T11; RF11→T13; RF12→T14; RF13→T15; RF14→T16; RF15→T17. RNF04 (usabilidade) guia todos os layouts; RNF01 em T01/T02/T12.

## C. Sprints de front

### Sprint 2 — Wireframes/protótipo + docs (front-ui)
Entregáveis: design system derivado do prompt (paleta #2E5D4E/#C4973B/#F5F5F0, Montserrat/Open Sans, botões/inputs/cards), wireframes das 17 telas (T01–T17), protótipo navegável, `docs/design-system.md`, `docs/mapa-de-navegacao.md`.
Critérios de aceite: 17 telas com ID/RFs/elementos; navegabilidade T01→menus→telas; tokens de cor/tipografia/espacamento documentados; responsividade 480/768/1024/1200 definida; revisão do gate aprovada antes do Sprint 3.

### Sprint 3 — Implementação (front-ui)
Entregáveis: scaffold do app (rotes T01–T17), componentes (Navbar/menu lateral, tabela CRUD, form, card, modal de confirmação, badge de status), telas com dados mock/seed, validações de formulário, controle de perfil (Recepcionista/Coveiro) por rota.
Critérios de aceite: todas as telas renderizam com o design system; RF01–RF15 operáveis com mock; CRUD completo de T08–T11; estados de loading/erro/vazio; build sem erro; responsivo nos 4 breakpoints.

### Sprint 4 — QA/Sec (qa + front-ui)
Entregáveis: matriz de testes RF01–RF15 × 17 telas, testes de navegação e validação, checklist de acessibilidade/contraste (WCAG AA nos tokens), checklist de segurança de front (não expor senha, proteção de rotas, mensagens de erro genéricas — RNF01), `docs/relatorio-qa.md`, correções.
Critérios de aceite: 100% dos RFs testados com evidência; zero bug crítico/alto; contraste e foco de teclado validados; pendências do gate (seção A) fechadas; aprovação final do orquestrador.

## D. Riscos/pendências

1. **Backend inexistente:** não há API/contrato definido — Sprints 2–3 usam mock/seed; definir contrato antes de integrar (risco médio).
2. **Design system é de site institucional:** prompt descreve landing page (hero, footer) — adaptar paleta/tipografia a app administrativo com menu lateral; decisão de UX em aberto.
3. **Exclusão em CRUD (RF07):** excluir vs inativar cliente — depende de integridade (RNF05); decidir na Sprint 2.
4. **Vínculo óbito→cova→túmulo (T07/T13/T14):** fluxo cruzado entre atores; UX do "solicita destinação" em aberto.
5. **Pendências do gate:** diagramas 12–14 ausentes no trabalho acadêmico; plan.md desatualizado; checklist Fase 9 desmarcado; `.opencode/skills-catalog.md` inexistente.
6. **Escopo do Coveiro:** menu T12 decide se vira dashboard com cards — a confirmar com o orquestrador.

# PLAN.md — Geração dos Diagramas UML e Exportação (Sistema Arrasta Para Cima)

## Contexto do Projeto
- **Curso:** Superior Tecnólogo em Análise e Desenvolvimento de Sistemas (ADS)
- **Disciplina:** Análise e Projeto de Sistemas — Professor: F Gerson Meneses
- **Dupla:** João Victor Peixoto Marques e Ana Luiza Silva de Paulo
- **Sistema:** Arrasta Para Cima (Funerária e Cemitério Particular Santa Luzia)
- **Objetivo:** Centralizar, padronizar e agilizar o controle dos processos funerários, cemiteriais e contratuais realizados pela Recepção e pelo Coveiro.

## Regras Obrigatórias para o Agente
1. **Skill ativa:** Usar a skill `documd-visuals` (motor `plantuml` / `puml`) em todos os diagramas.
2. **Idioma:** Todos os rótulos, classes, atributos, métodos, notas e títulos em português (UTF-8), corrigindo erros de digitação do rascunho original (*Funerária Santa Luzia*, *Requisitos Funcionais*, *Pesquisa de Registro de Túmulos*).
3. **Consistência absoluta:** Todos os 10 diagramas (04, 05, 07–14) devem usar exatamente os nomes definidos no **Dicionário Único do Domínio** abaixo. Não inventar classes, atores ou métodos fora do escopo.
4. **Legibilidade para A4 (DOCX/PDF):**
   - Aplicar tema limpo com fundo branco (`skinparam backgroundColor #FFFFFF`), boa legibilidade de fonte (`skinparam defaultFontName Arial`, `skinparam dpi 300`) e evitar sobreposição de setas.
   - Usar `left to right direction` em diagramas largos quando melhorar a leitura.
5. **Validação real:** Renderizar cada `.puml` com `npx @markdown-viewer/documd` e corrigir qualquer erro de sintaxe antes de avançar para a próxima etapa.

## Estrutura de Pastas a Criar
```text
projeto-arrasta-para-cima/
├── diagramas/
│   ├── 04-casos-de-uso.puml
│   ├── 05-classes.puml
│   ├── 07-pacotes.puml
│   ├── 08-objetos.puml
│   ├── 09-atividades-coveiro.puml
│   ├── 10-comunicacao.puml
│   ├── 11-sequencia.puml
│   ├── 12-estados.puml
│   ├── 13-componentes.puml
│   └── 14-implementacao.puml
├── export/
│   ├── imagens/          # PNG e SVG individuais de cada diagrama
│   ├── Trabalho_Arrasta_Para_Cima.docx
│   └── Trabalho_Arrasta_Para_Cima.pdf
└── docs/
    └── Trabalho_Arrasta_Para_Cima.md
```

## Dicionário Único do Domínio (Fonte de Verdade)

Atores: Recepcionista, Coveiro (ambos especializados a partir de Usuario — RF01 / RNF01).

Pacotes (RNF07 — modularidade):

- autenticacao: Usuario, PerfilAcesso
- recepcao.atendimento: Obito, Velorio, Transporte, PreparacaoCorpo, ProcedimentoFinal
- recepcao.financeiro: Cliente, PlanoFunerario, Contrato, Pagamento
- cemiterio: Cova, Tumulo, Manutencao, Exumacao

Entidades e atributos mínimos exigidos pelos requisitos:

- **Usuario:** id, nome, login, senhaHash, perfil | +autenticar(), +validarPermissao()
- **Recepcionista** (herda de Usuario): turno
- **Coveiro** (herda de Usuario): setorResponsavel
- **Cliente:** id, nome, cpf, telefone, endereco | +cadastrar(), +consultar(), +alterar(), +excluir() (RF07)
- **PlanoFunerario:** id, nome, descricao, valorMensal, servicosInclusos | +cadastrar(), +atualizar() (RF08)
- **Contrato:** id, numero, dataInicio, status, valorTotal | +criarContrato(), +vincularServico() (RF09)
- **Pagamento:** id, dataPagamento, valor, formaPagamento, status | +registrarPagamento(), +consultarSituacao() (RF10)
- **Obito:** id, nomeFalecido, cpfFalecido, dataMorte, idade, crmMedicoLegista | +registrarObito() (RF02)
- **Velorio:** id, data, horario, localTipo (Funerária/Residência), endereco | +registrarVelorio() (RF03)
- **Transporte:** id, origem, destino, dataHora, veiculo | +registrarTranslado() (RF04)
- **PreparacaoCorpo:** id, tipoProcedimento, dataHora, responsavel, observacoes | +registrarPreparacao() (RF05)
- **ProcedimentoFinal:** id, tipo (Sepultamento/Cremação), dataHora, status | +registrarProcedimento() (RF06)
- **Cova:** id, quadra, lote, numero, disponivel | +consultarDisponiveis(), +reservar() (RF11)
- **Tumulo:** id, codigoLocalizacao, dataEntrada, status | +registrarEntrada(), +pesquisarRegistro() (RF12, RF13)
- **Manutencao:** id, data, tipo, descricao, local | +registrarManutencao() (RF14)
- **Exumacao:** id, dataAgendada, dataRealizacao, motivo, status | +registrarExumacao(), +atualizarStatus() (RF15)

## Plano de Execução Passo a Passo

### Fase 0 — Preparação do Ambiente
- [x] Criar as pastas diagramas/, export/imagens/ e docs/.
- [x] Testar disponibilidade do CLI com npx @markdown-viewer/documd --help.

### Fase 1 — Seção 4: Diagrama de Casos de Uso (diagramas/04-casos-de-uso.puml)
- [x] Criar a fronteira rectangle "Sistema Arrasta Para Cima".
- [x] Posicionar o ator Recepcionista à esquerda ligado a:
  - Autenticar Usuário (RF01)
  - Registrar Óbito (RF02)
  - Registrar Velório (RF03)
  - Registrar Transporte (RF04)
  - Registrar Preparação de Corpos (RF05)
  - Registrar Sepultamento ou Cremação (RF06)
  - Gerenciar Clientes (RF07)
  - Gerenciar Planos (RF08)
  - Gerenciar Contratos (RF09)
  - Controlar Pagamentos (RF10)
- [x] Posicionar o ator Coveiro à direita ligado a:
  - Autenticar Usuário (RF01)
  - Consultar Covas Disponíveis (RF11)
  - Registrar Entrada e Localização de Túmulos (RF12)
  - Pesquisar Registro de Túmulos (RF13)
  - Registrar Manutenção (RF14)
  - Registrar Exumação de Corpos (RF15)
- [x] Usar relacionamentos <<include>> / <<extend>> apenas onde fizer sentido semântico (ex.: Registrar Sepultamento ou Cremação relacionando-se com Registrar Óbito; Gerenciar Contratos incluindo Controlar Pagamentos), mantendo o layout limpo e sem emaranhamento de linhas.

### Fase 2 — Seção 5: Diagrama de Classes (diagramas/05-classes.puml)
- [x] Modelar todas as entidades do Dicionário Único do Domínio com visibilidade explícita (- atributos privados, + métodos públicos), tipos de dados e multiplicidades (1, 0..1, 0..*, 1..*).
- [x] Incluir herança (Recepcionista e Coveiro herdando de Usuario), composições/agregações (ex.: Contrato composto por Pagamento; Obito associado a Velorio, Transporte, PreparacaoCorpo, ProcedimentoFinal; Tumulo associado a Cova, Obito, Manutencao e Exumacao).
- [x] Agrupar visualmente com package leves ou ordenação limpa para evitar cruzamento excessivo de setas.
- [x] Checkpoint: Após validar este arquivo, usar os nomes exatos de classes, atributos e métodos nas Fases 3, 4, 6 e 7.

### Fase 3 — Seção 7: Diagrama de Pacotes (diagramas/07-pacotes.puml)
- [x] Representar a estrutura modular exigida pelo RNF07:
  - Pacote raiz br.com.santaluzia.arrastaparacima
  - Subpacotes autenticacao, recepcao (com atendimento e financeiro), cemiterio e persistencia (backup diário / banco de dados — RNF06).
- [x] Mostrar as classes principais dentro de cada pacote e as dependências ..> : <<import>> / <<access>> entre módulos.

### Fase 4 — Seção 8: Diagrama de Objetos (diagramas/08-objetos.puml)
- [x] Criar um retrato concreto em tempo de execução coerente com a Fase 2, usando object "alias : Classe" as id com valores fictícios realistas nos atributos:
  - rec1 : Recepcionista e cov1 : Coveiro
  - cli1 : Cliente, pl1 : PlanoFunerario, ct1 : Contrato, pg1 : Pagamento
  - ob1 : Obito (com CPF fictício e CRM preenchido), vel1 : Velorio, proc1 : ProcedimentoFinal
  - cova1 : Cova (disponivel = false), tum1 : Tumulo, man1 : Manutencao
- [x] Conectar os objetos com links nomeados e compatíveis com as multiplicidades da Fase 2.

### Fase 5 — Seção 9: Diagrama de Atividades — Módulo do Coveiro (diagramas/09-atividades-coveiro.puml)
- [x] Restrição estrita do trabalho: Modelar apenas o Módulo do Coveiro (Gerenciamento do Cemitério).
- [x] Usar sintaxe moderna do PlantUML Activity Diagram com raias (swimlanes): |Coveiro| e |Sistema Arrasta Para Cima|.
- [x] Fluxo obrigatório:
  - Início (start) → Login do Coveiro (RF01) → Validação de credenciais (decisão: inválido retorna ao login; válido acessa menu Gerenciamento do Cemitério).
  - Decisão (switch / if) com as 4 ramificações exigidas:
    - Consultar Covas Disponíveis (exibe covas livres; permite opcionalmente registrar entrada/localização de túmulo — RF11/RF12);
    - Procurar Registro de Túmulos (pesquisa por nome/localização e exibe detalhes — RF13);
    - Registrar Manutenção (preenche dados de manutenção em túmulo/dependências e salva — RF14);
    - Registrar Exumação de Corpos (seleciona túmulo, verifica prazo/elegibilidade, registra exumação e atualiza status — RF15).
  - Confirmação de operação + decisão "Realizar outra operação?" (Sim retorna ao menu; Não encerra sessão e vai para stop).

### Fase 6 — Seção 11: Diagrama de Sequência (diagramas/11-sequencia.puml)
(Criar antes do Diagrama de Comunicação para travar a ordem das mensagens e os métodos exatos da Fase 2.)
- [x] Modelar o fluxo integrado crítico "Atendimento de Óbito, Contratação e Destinação de Cova" (ou 2 blocos claros com group), envolvendo Recepcionista, Coveiro, SistemaAutenticacao, Obito, Contrato, Pagamento, Cova e Tumulo.
- [x] Usar os nomes exatos dos métodos da Fase 2, barras de ativação (activate/deactivate), mensagens síncronas (->), retornos (-->) e bloco alt (ex.: [Cova disponível] vs [Sem cova disponível]).

### Fase 7 — Seção 10: Diagrama de Comunicação (diagramas/10-comunicacao.puml)
- [x] Representar o mesmo cenário (ou o fluxo principal do Módulo do Coveiro: consulta de cova, registro de entrada em túmulo e exumação) com equivalência semântica à Fase 6.
- [x] Nota técnica de sintaxe PlantUML: PlantUML não possui palavra-chave nativa communication. Construir usando objetos (object) conectados por links (--) com rótulos numerados hierarquicamente (1: autenticar() >, 2: consultarDisponiveis() >, 2.1: listaCovas <, 3: registrarEntrada() >), garantindo renderização 100% válida sem erros.

### Fase 8 — Consolidação do Documento (docs/Trabalho_Arrasta_Para_Cima.md)
- [x] Montar o arquivo Markdown completo seguindo exatamente a numeração do trabalho original:
  - Cabeçalho acadêmico (ADS, disciplina, professor, dupla, título Arrasta Para Cima)
  - 1 - Objetivo geral do sistema
  - 2 - Descrição do Estudo de Caso
  - 3 - Requisitos Funcionais (RF01–RF15) e Requisitos Não Funcionais (RNF01–RNF07)
  - 4 - Diagrama de Casos de Uso (bloco ```plantuml + explicação de 2–3 linhas)
  - 5 - Diagrama de Classes (bloco ```plantuml + explicação de 2–3 linhas)
  - 6 - Demais Diagramas (introdução breve)
  - 7 - Diagrama de Pacotes (bloco ```plantuml + explicação)
  - 8 - Diagrama de Objetos (bloco ```plantuml + explicação)
  - 9 - Diagrama de Atividades — Módulo do Coveiro (bloco ```plantuml + explicação)
  - 10 - Diagrama de Comunicação (bloco ```plantuml + explicação)
  - 11 - Diagrama de Sequência (bloco ```plantuml + explicação)
  - 12 - Diagrama de Máquina de Estados (bloco ```plantuml + explicação)
  - 13 - Diagrama de Componentes (bloco ```plantuml + explicação)
  - 14 - Diagrama de Implantação (bloco ```plantuml + explicação)

### Fase 9 — Renderização, Exportação e Validação Final
- [x] Renderizar todos os .puml individualmente em PNG e SVG para export/imagens/:
  ```bash
  for f in diagramas/*.puml; do
    base=$(basename "$f" .puml)
    npx @markdown-viewer/documd "$f" "export/imagens/${base}.png"
    npx @markdown-viewer/documd "$f" "export/imagens/${base}.svg"
  done
  ```
- [x] Exportar o documento completo para DOCX e PDF:
  ```bash
  npx @markdown-viewer/documd docs/Trabalho_Arrasta_Para_Cima.md export/Trabalho_Arrasta_Para_Cima.docx
  npx @markdown-viewer/documd docs/Trabalho_Arrasta_Para_Cima.md export/Trabalho_Arrasta_Para_Cima.pdf
  ```
- [x] Checklist de entrega:
  - [x] Todos os arquivos .puml renderizaram sem erro de sintaxe? (10 arquivos: 04, 05, 07–14 — PNG/SVG em `export/imagens/`)
  - [x] Todos os 15 RFs aparecem no Diagrama de Casos de Uso? (verificado 2026-12-11: `04-casos-de-uso.puml` contém RF01–RF15)
  - [x] O Diagrama de Atividades está restrito ao Módulo do Coveiro com as 4 funções solicitadas? (verificado 2026-12-11: raias |Coveiro| / |Sistema Arrasta Para Cima|; menu com as 4 ramificações RF11, RF13, RF14, RF15 e sub-opção RF12 em `09-atividades-coveiro.puml`)
  - [x] Os nomes de classes e métodos batem entre Classes, Objetos, Comunicação e Sequência? (verificado 2026-12-11: todos os métodos chamados em 10/11 existem em `05-classes.puml`; objetos de `08-objetos.puml` seguem a Fase 4)
  - [x] Os arquivos Trabalho_Arrasta_Para_Cima.docx e Trabalho_Arrasta_Para_Cima.pdf foram gerados e não estão vazios? (DOCX ~6,6 MB; PDF ~6,5 MB em `export/`)

---

## Diagramas adicionais (12–14)

Planejados após a Fase 8; fontes em `UML/projeto-arrasta-para-cima/diagramas/`, render em `export/imagens/` (PNG + SVG):

- [x] `12-estados.puml` — diagrama de estados (ex.: Exumacao.status, Contrato.status, Cova.disponivel)
- [x] `13-componentes.puml` — diagrama de componentes dos pacotes (RNF07)
- [x] `14-implementacao.puml` — diagrama de implantação/deploy

> Nota (atualizada em 2026-12-11): as seções 12 (Estados), 13 (Componentes) e 14 (Implantação) foram adicionadas a `docs/Trabalho_Arrasta_Para_Cima.md` — o documento agora cobre os 10 diagramas (seções 4–14). Pendência de `docs/analise-e-sprints.md` §A fechada. Os DOCX/PDF em `export/` são anteriores a essa acréscimo e devem ser regenerados para refletir as novas seções.

---

## 3. Como acionar no Claude Code

Depois de salvar o `PLAN.md` na pasta do projeto, abra o Claude Code nesse diretório e envie:

```text
Leia o arquivo PLAN.md e execute todas as fases em ordem (da Fase 0 até a Fase 9) usando a skill documd-visuals. Valide a renderização de cada arquivo .puml antes de passar para a fase seguinte e, ao final, me mostre o checklist de entrega completo e os caminhhos dos arquivos DOCX, PDF e imagens gerados.
```

Dica para manter a capa/logo original do IFPI: como você também terá todas as imagens individuais em alta resolução dentro de export/imagens/, caso queira preservar exatamente o cabeçalho com a imagem do Trabalho_Gerson.docx original, basta inserir esses arquivos PNG/SVG diretamente nas seções 4 a 14 do seu .docx e exportar para PDF no Word/LibreOffice.

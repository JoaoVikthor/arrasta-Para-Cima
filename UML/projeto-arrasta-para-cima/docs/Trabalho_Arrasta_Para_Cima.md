# Arrasta Para Cima — Sistema de Gestão Funerária e Cemiterial

**Curso:** Superior Tecnólogo em Análise e Desenvolvimento de Sistemas (ADS)
**Disciplina:** Análise e Projeto de Sistemas
**Professor:** F Gerson Meneses
**Dupla:** João Victor Peixoto Marques e Ana Luiza Silva de Paulo
**Sistema:** Arrasta Para Cima — Funerária e Cemitério Particular Santa Luzia

---

## 1 - Objetivo geral do sistema

O sistema Arrasta Para Cima tem como objetivo centralizar, padronizar e agilizar o controle dos processos funerários, cemiteriais e contratuais realizados pela Recepção e pelo Coveiro da Funerária e Cemitério Particular Santa Luzia. Por meio de módulos integrados de autenticacao, atendimento, financeiro, cemitério e persistência, o sistema elimina registros dispersos em papel e planilhas, garante rastreabilidade dos atendimentos e oferece visão consolidada dos contratos, pagamentos, sepultamentos, túmulos e serviços de manutenção.

## 2 - Descrição do Estudo de Caso

A Funerária e Cemitério Particular Santa Luzia atende famílias em momentos de grande responsabilidade: o registro de um óbito, o preparo do velório, o transporte do corpo, o sepultamento ou a cremação e a manutenção das áreas do cemitério. Hoje, essas etapas são conduzidas manualmente pela Recepção e pelo Coveiro, com planilhas e cadernos que se perdem, se duplicam e não oferecem consulta rápida.

O estudo de caso descreve a operação diária desses dois perfis. A **Recepção** recebe as famílias, registra os óbitos, organiza velórios e transportes, prepara os corpos, registra os sepultamentos ou cremações e cuida da parte financeira: clientes, planos funerários, contratos e pagamentos. O **Coveiro** responde pelo cemitério: consulta covas disponíveis, registra a entrada e a localização de túmulos, pesquisa registros de túmulos, registra manutenções e conduz exumações.

O trabalho modela o sistema em UML, cobrindo os 15 Requisitos Funcionais e os 7 Requisitos Não Funcionais definidos para o caso, com os diagramas de casos de uso, classes, pacotes, objetos, atividades, comunicação e sequência.

## 3 - Requisitos Funcionais e Requisitos Não Funcionais

### Requisitos Funcionais (RF01–RF15)

| Código | Requisito |
|---|---|
| RF01 | Autenticar usuário do sistema (login e senha) com perfis de acesso |
| RF02 | Registrar óbito (dados do falecido, data da morte, idade e CRM do legista) |
| RF03 | Registrar velório (data, horário, local — funerária ou residência — e endereço) |
| RF04 | Registrar transporte / translado (origem, destino, data/hora e veículo) |
| RF05 | Registrar preparação de corpos (tipo de procedimento, data/hora, responsável e observações) |
| RF06 | Registrar sepultamento ou cremação (tipo, data/hora e status) |
| RF07 | Gerenciar clientes: cadastrar, consultar, alterar e excluir |
| RF08 | Gerenciar planos funerários: cadastrar e atualizar |
| RF09 | Gerenciar contratos: criar contrato e vincular serviços |
| RF10 | Controlar pagamentos: registrar pagamento e consultar situação |
| RF11 | Consultar covas disponíveis |
| RF12 | Registrar entrada e localização de túmulos |
| RF13 | Pesquisar registro de túmulos |
| RF14 | Registrar manutenção de túmulos e dependências |
| RF15 | Registrar exumação de corpos e atualizar o status do túmulo |

### Requisitos Não Funcionais (RNF01–RNF07)

| Código | Requisito |
|---|---|
| RNF01 | Segurança: autenticação por login e senha com validação de permissões por perfil |
| RNF02 | Confiabilidade: consistência dos registros entre os módulos de atendimento, financeiro e cemitério |
| RNF03 | Desempenho: consultas e pesquisas de túmulos e covas com resposta em tempo hábil |
| RNF04 | Usabilidade: interface clara para a Recepção e para o Coveiro, com fluxos simples |
| RNF05 | Integridade: dados de contrato, pagamento, óbito e túmulo rastreáveis e sem duplicidade |
| RNF06 | Persistência: banco de dados com backup diário dos registros |
| RNF07 | Modularidade: organização em pacotes (autenticacao, recepcao.atendimento, recepcao.financeiro, cemiterio, persistencia) |

## 4 - Diagrama de Casos de Uso

O diagrama apresenta os dois atores do sistema — Recepcionista e Coveiro, especializados do perfil de usuário — e a fronteira do Sistema Arrasta Para Cima. A Recepcionista cobre os RF01 a RF10 e o Coveiro cobre o RF01 e os RF11 a RF15, totalizando os 15 requisitos funcionais; os relacionamentos `<<include>>` e `<<extend>>` expressam dependências semânticas como óbito como pré-condição do sepultamento e o pagamento incluído no contrato.

```plantuml
' Seção 4 — Diagrama de Casos de Uso
' Sistema Arrasta Para Cima — Funerária e Cemitério Particular Santa Luzia
skinparam backgroundColor #FFFFFF
skinparam defaultFontName Arial
skinparam dpi 300
skinparam shadowing false
skinparam ActorBackgroundColor #eef2fb
skinparam ActorBorderColor #5b6b8c
skinparam ActorFontColor #1f2937
skinparam UseCaseBackgroundColor #eef2fb
skinparam UseCaseBorderColor #5b6b8c
skinparam UseCaseFontColor #1f2937
skinparam RectangleBackgroundColor #f8fafc
skinparam RectangleBorderColor #5b6b8c
skinparam RectangleFontColor #1f2937
skinparam ArrowColor #5b6b8c
skinparam ArrowFontColor #1f2937
skinparam NoteBackgroundColor #dfe5fb
skinparam NoteBorderColor #5b6b8c
skinparam NoteFontColor #1f2937
skinparam packageStyle rectangle
skinparam linetype ortho

title Diagrama de Casos de Uso — Sistema Arrasta Para Cima\nFunerária e Cemitério Particular Santa Luzia

left to right direction

actor "Recepcionista" as rec
actor "Coveiro" as cov

rectangle "Sistema Arrasta Para Cima" as sistema {

  ' Casos de uso da Recepcionista
  usecase "Autenticar Usuário (RF01)" as UC01
  usecase "Registrar Óbito (RF02)" as UC02
  usecase "Registrar Velório (RF03)" as UC03
  usecase "Registrar Transporte (RF04)" as UC04
  usecase "Registrar Preparação de Corpos (RF05)" as UC05
  usecase "Registrar Sepultamento ou Cremação (RF06)" as UC06
  usecase "Gerenciar Clientes (RF07)" as UC07
  usecase "Gerenciar Planos (RF08)" as UC08
  usecase "Gerenciar Contratos (RF09)" as UC09
  usecase "Controlar Pagamentos (RF10)" as UC10

  ' Casos de uso do Coveiro
  usecase "Consultar Covas Disponíveis (RF11)" as UC11
  usecase "Registrar Entrada e Localização de Túmulos (RF12)" as UC12
  usecase "Pesquisar Registro de Túmulos (RF13)" as UC13
  usecase "Registrar Manutenção (RF14)" as UC14
  usecase "Registrar Exumação de Corpos (RF15)" as UC15
}

' --- Relacionamentos da Recepcionista ---
rec --> UC01
rec --> UC02
rec --> UC03
rec --> UC04
rec --> UC05
rec --> UC06
rec --> UC07
rec --> UC08
rec --> UC09
rec --> UC10

' --- Relacionamentos do Coveiro ---
cov --> UC01
cov --> UC11
cov --> UC12
cov --> UC13
cov --> UC14
cov --> UC15

' --- Relacionamentos semânticos <<include>> / <<extend>> ---
UC06 ..> UC02 : <<include>>\n(óbito é pré-condição
  do sepultamento/cremação)
UC09 ..> UC10 : <<include>>
UC07 ..> UC08 : <<extend>>
UC12 ..> UC11 : <<extend>>\n(registrar entrada de
  túmulo após consultar cova)
UC15 ..> UC13 : <<extend>>\n(exumação após pesquisar
  o registro do túmulo)

note bottom of sistema
  Os 15 Requisitos Funcionais (RF01–RF15)
  estão cobertos pelos casos de uso acima.
end note
@enduml
```

## 5 - Diagrama de Classes

O diagrama de classes materializa o Dicionário Único do Domínio: as classes Recepcionista e Coveiro herdam de Usuario, Contrato é composto por Pagamento, e Obito se associa a Velorio, Transporte, PreparacaoCorpo e ProcedimentoFinal. Os módulos ficam agrupados em packages leves (autenticacao, recepcao.atendimento, recepcao.financeiro e cemiterio), com visibilidade explícita, tipos de dados e multiplicidades em todos os relacionamentos.

```plantuml
' Seção 5 — Diagrama de Classes
' Sistema Arrasta Para Cima — fonte: Dicionário Único do Domínio
skinparam backgroundColor #FFFFFF
skinparam defaultFontName Arial
skinparam dpi 300
skinparam shadowing false
skinparam ClassBackgroundColor #eef2fb
skinparam ClassBorderColor #5b6b8c
skinparam ClassFontColor #1f2937
skinparam ClassAttributeFontColor #1f2937
skinparam ClassMethodFontColor #1f2937
skinparam PackageBackgroundColor #f8fafc
skinparam PackageBorderColor #5b6b8c
skinparam PackageFontColor #1f2937
skinparam ArrowColor #5b6b8c
skinparam ArrowFontColor #1f2937
skinparam NoteBackgroundColor #dfe5fb
skinparam NoteBorderColor #5b6b8c
skinparam NoteFontColor #1f2937
skinparam linetype ortho

title Diagrama de Classes — Sistema Arrasta Para Cima

package "autenticacao" as pacAuth {
  class "Usuario" as Usuario {
    - id : int
    - nome : String
    - login : String
    - senhaHash : String
    - perfil : String
    + autenticar() : boolean
    + validarPermissao(perfil : String) : boolean
  }

  class "PerfilAcesso" as PerfilAcesso {
    - id : int
    - descricao : String
    - permissoes : String
  }

  class "Recepcionista" as Recepcionista {
    - turno : String
  }

  class "Coveiro" as Coveiro {
    - setorResponsavel : String
  }
}

package "recepcao.atendimento" as pacAtend {
  class "Obito" as Obito {
    - id : int
    - nomeFalecido : String
    - cpfFalecido : String
    - dataMorte : Date
    - idade : int
    - crmMedicoLegista : String
    + registrarObito() : void
  }

  class "Velorio" as Velorio {
    - id : int
    - data : Date
    - horario : Time
    - localTipo : String
    - endereco : String
    + registrarVelorio() : void
  }

  class "Transporte" as Transporte {
    - id : int
    - origem : String
    - destino : String
    - dataHora : DateTime
    - veiculo : String
    + registrarTranslado() : void
  }

  class "PreparacaoCorpo" as PreparacaoCorpo {
    - id : int
    - tipoProcedimento : String
    - dataHora : DateTime
    - responsavel : String
    - observacoes : String
    + registrarPreparacao() : void
  }

  class "ProcedimentoFinal" as ProcedimentoFinal {
    - id : int
    - tipo : String
    - dataHora : DateTime
    - status : String
    + registrarProcedimento() : void
  }
}

package "recepcao.financeiro" as pacFin {
  class "Cliente" as Cliente {
    - id : int
    - nome : String
    - cpf : String
    - telefone : String
    - endereco : String
    + cadastrar() : void
    + consultar() : void
    + alterar() : void
    + excluir() : void
  }

  class "PlanoFunerario" as PlanoFunerario {
    - id : int
    - nome : String
    - descricao : String
    - valorMensal : double
    - servicosInclusos : String
    + cadastrar() : void
    + atualizar() : void
  }

  class "Contrato" as Contrato {
    - id : int
    - numero : String
    - dataInicio : Date
    - status : String
    - valorTotal : double
    + criarContrato() : void
    + vincularServico() : void
  }

  class "Pagamento" as Pagamento {
    - id : int
    - dataPagamento : Date
    - valor : double
    - formaPagamento : String
    - status : String
    + registrarPagamento() : void
    + consultarSituacao() : String
  }
}

package "cemiterio" as pacCem {
  class "Cova" as Cova {
    - id : int
    - quadra : String
    - lote : String
    - numero : int
    - disponivel : boolean
    + consultarDisponiveis() : List
    + reservar() : void
  }

  class "Tumulo" as Tumulo {
    - id : int
    - codigoLocalizacao : String
    - dataEntrada : Date
    - status : String
    + registrarEntrada() : void
    + pesquisarRegistro() : void
  }

  class "Manutencao" as Manutencao {
    - id : int
    - data : Date
    - tipo : String
    - descricao : String
    - local : String
    + registrarManutencao() : void
  }

  class "Exumacao" as Exumacao {
    - id : int
    - dataAgendada : Date
    - dataRealizacao : Date
    - motivo : String
    - status : String
    + registrarExumacao() : void
    + atualizarStatus() : void
  }
}

' --- Herança (RF01 / RNF01) ---
Usuario <|-- Recepcionista
Usuario <|-- Coveiro

' --- Perfil de acesso ---
Usuario "1" -- "1..*" PerfilAcesso : define >

' --- Atendimento de óbito ---
Obito "1" -- "0..1" Velorio : origina >
Obito "1" -- "0..*" Transporte : exige >
Obito "1" -- "0..*" PreparacaoCorpo : antecede >
Obito "1" -- "1" ProcedimentoFinal : conclui >

' --- Financeiro ---
Cliente "1" -- "0..*" Contrato : assina >
PlanoFunerario "1" -- "0..*" Contrato : detalha >
Contrato "1" *-- "1..*" Pagamento : composto por >
PlanoFunerario "1" -- "0..*" Pagamento : origina >

' --- Cemitério ---
Cova "1" -- "0..*" Tumulo : contém >
Tumulo "1" -- "0..*" Manutencao : requer >
Tumulo "1" -- "0..*" Exumacao : pode sofrer >
Tumulo "0..*" -- "0..1" Obito : recebe >

' --- Integração dos módulos ---
ProcedimentoFinal "1" -- "0..*" Cova : destina >
Coveiro "1" -- "0..*" Cova : gerencia >
Recepcionista "1" -- "0..*" Obito : registra >
Recepcionista "1" -- "0..*" Contrato : negocia >

note right of Tumulo
  Tumulo associa-se a Cova, Obito,
  Manutencao e Exumacao (RF12–RF15).
end note
@enduml
```

## 6 - Demais Diagramas

As seções 7 a 11 apresentam os diagramas estruturais e comportamentais complementares: a visão modular do sistema (pacotes), um retrato de execução (objetos), o fluxo do Módulo do Coveiro (atividades) e as duas visões de interação do fluxo crítico de atendimento de óbito, contratação e destinação de cova (comunicação e sequência).

## 7 - Diagrama de Pacotes

O diagrama de pacotes atende ao RNF07 com o pacote raiz br.com.santaluzia.arrastaparacima e seus subpacotes autenticacao, recepcao (com atendimento e financeiro), cemiterio e persistencia (RNF06 — banco de dados e backup diário). As dependências `<<import>>` e `<<access>>` mostram que todos os módulos dependem da autenticação e da persistência, e que o módulo de cemitério consulta o atendimento para a destinação das práticas finais.

```plantuml
' Seção 7 — Diagrama de Pacotes (RNF07 — modularidade; RNF06 — persistência)
skinparam backgroundColor #FFFFFF
skinparam defaultFontName Arial
skinparam dpi 300
skinparam shadowing false
skinparam PackageBackgroundColor #f8fafc
skinparam PackageBorderColor #5b6b8c
skinparam PackageFontColor #1f2937
skinparam ComponentBackgroundColor #eef2fb
skinparam ComponentBorderColor #5b6b8c
skinparam ComponentFontColor #1f2937
skinparam DatabaseBackgroundColor #eef2fb
skinparam DatabaseBorderColor #5b6b8c
skinparam DatabaseFontColor #1f2937
skinparam ArrowColor #5b6b8c
skinparam ArrowFontColor #1f2937
skinparam NoteBackgroundColor #dfe5fb
skinparam NoteBorderColor #5b6b8c
skinparam NoteFontColor #1f2937

title Diagrama de Pacotes — Sistema Arrasta Para Cima

package "br.com.santaluzia.arrastaparacima" as raiz {

  package "autenticacao" as pacAuth {
    [Usuario]
    [PerfilAcesso]
    [Recepcionista]
    [Coveiro]
  }

  package "recepcao" as pacRec {

    package "atendimento" as pacAtend {
      [Obito]
      [Velorio]
      [Transporte]
      [PreparacaoCorpo]
      [ProcedimentoFinal]
    }

    package "financeiro" as pacFin {
      [Cliente]
      [PlanoFunerario]
      [Contrato]
      [Pagamento]
    }
  }

  package "cemiterio" as pacCem {
    [Cova]
    [Tumulo]
    [Manutencao]
    [Exumacao]
  }

  package "persistencia" as pacPers {
    database "Banco de Dados" as bd
    [BackupDiario]
  }
}

' --- Dependências entre módulos ---
pacAuth ..> pacPers : <<access>>
pacRec ..> pacAuth : <<import>>
pacCem ..> pacAuth : <<import>>
pacRec ..> pacPers : <<access>>
pacCem ..> pacPers : <<access>>
pacAtend ..> pacFin : <<import>>
pacCem ..> pacAtend : <<access>>

note bottom of pacPers
  RNF06 — persistência com backup diário
  de todos os módulos.
end note

note right of pacAuth
  RNF07 — os módulos autenticacao,
  recepcao.atendimento, recepcao.financeiro
  e cemiterio cumprem a exigência de
  modularidade do sistema.
end note
@enduml
```

## 8 - Diagrama de Objetos

O diagrama de objetos mostra um retrato concreto de execução coerente com o Diagrama de Classes: a recepcionista rec1 atende a cliente cli1, que assina o contrato ct1 do plano pl1 com o pagamento pg1; o óbito ob1 originou o velório vel1 e conclui no procedimento final proc1, que destina a cova1 — já com disponivel = false — contendo o túmulo tum1 em manutenção man1. Os links e suas multiplicidades são os mesmos definidos na Fase 2.

```plantuml
' Seção 8 — Diagrama de Objetos
' Retrato concreto em tempo de execução coerente com o Diagrama de Classes
skinparam backgroundColor #FFFFFF
skinparam defaultFontName Arial
skinparam dpi 300
skinparam shadowing false
skinparam ObjectBackgroundColor #eef2fb
skinparam ObjectBorderColor #5b6b8c
skinparam ObjectFontColor #1f2937
skinparam ArrowColor #5b6b8c
skinparam ArrowFontColor #1f2937
skinparam NoteBackgroundColor #dfe5fb
skinparam NoteBorderColor #5b6b8c
skinparam NoteFontColor #1f2937
skinparam linetype ortho

title Diagrama de Objetos — Sistema Arrasta Para Cima

object "rec1 : Recepcionista" as rec1 {
  id = 101
  nome = "João Victor Peixoto Marques"
  login = "joao.rec"
  perfil = "Recepcionista"
  turno = "Manhã (08h–14h)"
}

object "cov1 : Coveiro" as cov1 {
  id = 205
  nome = "Carlos Andrade Lima"
  login = "carlos.cov"
  perfil = "Coveiro"
  setorResponsavel = "Quadra B"
}

object "cli1 : Cliente" as cli1 {
  id = 3001
  nome = "Ana Luiza Silva de Paulo"
  cpf = "123.456.789-00"
  telefone = "(94) 99999-0001"
  endereco = "Av. Santa Luzia, 1200"
}

object "pl1 : PlanoFunerario" as pl1 {
  id = 401
  nome = "Plano Santa Luzia - Padrão"
  descricao = "Sepultamento completo"
  valorMensal = 89.90
  servicosInclusos = "Transporte, velório, sepultamento"
}

object "ct1 : Contrato" as ct1 {
  id = 5001
  numero = "CTR-2026-0042"
  dataInicio = 2026-03-01
  status = "Ativo"
  valorTotal = 5394.00
}

object "pg1 : Pagamento" as pg1 {
  id = 6001
  dataPagamento = 2026-12-01
  valor = 89.90
  formaPagamento = "Pix"
  status = "Quitado"
}

object "ob1 : Obito" as ob1 {
  id = 7001
  nomeFalecido = "Sebastião Ferreira Neto"
  cpfFalecido = "987.654.321-00"
  dataMorte = 2026-12-02
  idade = 74
  crmMedicoLegista = "CRM-PA 12345"
}

object "vel1 : Velorio" as vel1 {
  id = 7101
  data = 2026-12-03
  horario = 18:00
  localTipo = "Funerária"
  endereco = "Rua da Paz, 45"
}

object "proc1 : ProcedimentoFinal" as proc1 {
  id = 7201
  tipo = "Sepultamento"
  dataHora = 2026-12-04 10:00
  status = "Agendado"
}

object "cova1 : Cova" as cova1 {
  id = 8001
  quadra = "B"
  lote = "12"
  numero = 7
  disponivel = false
}

object "tum1 : Tumulo" as tum1 {
  id = 8101
  codigoLocalizacao = "B-12-07"
  dataEntrada = 2026-12-04
  status = "Ocupado"
}

object "man1 : Manutencao" as man1 {
  id = 8201
  data = 2026-11-20
  tipo = "Reparo de jazigo"
  descricao = "Recomposição da laje"
  local = "Quadra B, lote 12"
}

' --- Links com rótulos coerentes com as multiplicidades da Fase 2 ---
rec1 "1" -- "0..*" cli1 : cadastra >
rec1 "1" -- "0..*" ct1 : negocia >
rec1 "1" -- "0..*" ob1 : registra >

cov1 "1" -- "0..*" cova1 : gerencia >

cli1 "1" -- "0..*" ct1 : assina >
ct1 "1" -- "0..*" pl1 : detalha >
ct1 "1" *-- "1..*" pg1 : composto por >

ob1 "1" -- "0..1" vel1 : origina >
ob1 "1" -- "1" proc1 : conclui >

cova1 "1" -- "0..*" tum1 : contém >
proc1 "1" -- "0..*" cova1 : destina >
tum1 "0..*" -- "0..1" ob1 : recebe >
tum1 "1" -- "0..*" man1 : requer >

note bottom of cova1
  disponivel = false porque a cova foi
  reservada para o sepultamento proc1.
end note
@enduml
```

## 9 - Diagrama de Atividades — Módulo do Coveiro

Restrito ao Módulo do Coveiro (Gerenciamento do Cemitério), o diagrama usa raias |Coveiro| e |Sistema Arrasta Para Cima|. O fluxo começa no login (RF01) com laço de reautenticação, abre o menu com as quatro operações exigidas — consultar covas disponíveis (RF11/RF12), procurar registro de túmulos (RF13), registrar manutenção (RF14) e registrar exumação (RF15, com verificação de elegibilidade) — e fecha com a confirmação da operação e a decisão "Realizar outra operação?".

```plantuml
' Seção 9 — Diagrama de Atividades — Módulo do Coveiro
' Restrição: modelar apenas o Módulo do Coveiro (Gerenciamento do Cemitério)
skinparam backgroundColor #FFFFFF
skinparam defaultFontName Arial
skinparam dpi 300
skinparam shadowing false
skinparam linetype ortho
skinparam ActivityBackgroundColor #eef2fb
skinparam ActivityBorderColor #5b6b8c
skinparam ActivityFontColor #1f2937
skinparam ActivityDiamondBackgroundColor #dfe5fb
skinparam ActivityDiamondBorderColor #5b6b8c
skinparam ActivityDiamondFontColor #1f2937
skinparam ArrowColor #5b6b8c
skinparam ArrowFontColor #1f2937
skinparam NoteBackgroundColor #dfe5fb
skinparam NoteBorderColor #5b6b8c
skinparam NoteFontColor #1f2937

title Atividades — Módulo do Coveiro (Gerenciamento do Cemitério)

|Coveiro|
start
:Login do Coveiro (RF01);
:Digita login e senha;

while (Credenciais válidas?) is (Não)
  :Exibe erro de autenticação;
  :Digita login e senha novamente;
endwhile (Sim)

repeat
  |Sistema Arrasta Para Cima|
  :Exibe menu Gerenciamento do Cemitério;

  if (Consultar Covas Disponíveis? RF11) then (Sim)
    :Lista covas com disponivel = true;
    |Coveiro|
    if (Registrar entrada de túmulo? RF12) then (Sim)
      :Preenche dados do túmulo;
      |Sistema Arrasta Para Cima|
      :registrarEntrada() e salvar;
    else (Não)
    endif
  elseif (Procurar Registro de Túmulos? RF13) then (Sim)
    |Coveiro|
    :Informa nome ou localização;
    |Sistema Arrasta Para Cima|
    :pesquisarRegistro() e exibe detalhes;
  elseif (Registrar Manutenção? RF14) then (Sim)
    |Coveiro|
    :Preenche data, tipo, descrição e local;
    |Sistema Arrasta Para Cima|
    :registrarManutencao() e salvar;
  else (Registrar Exumação — RF15)
    |Coveiro|
    :Seleciona o túmulo;
    |Sistema Arrasta Para Cima|
    :Verifica prazo e elegibilidade;
    if (Elegível para exumação?) then (Não)
      |Coveiro|
      :Exibe motivo da inelegibilidade;
      stop
    else (Sim)
    endif
    |Coveiro|
    :Confirma a exumação;
    |Sistema Arrasta Para Cima|
    :registrarExumacao() e atualizarStatus();
  endif

  :Confirma a operação realizada;
repeat while (Realizar outra operação?) is (Sim) else (Não)

|Coveiro|
:Encerra a sessão;
stop
@enduml
```

## 10 - Diagrama de Comunicação

O diagrama de comunicação percorre o mesmo cenário da Seção 11 com equivalência semântica, usando objetos conectados por links com rótulos numerados hierarquicamente (1, 1.1, 2, 2.1, …): autenticação, registro de óbito, criação do contrato com pagamento, e a consulta, reserva e registro de entrada na cova e no túmulo pelo Coveiro.

```plantuml
' Seção 10 — Diagrama de Comunicação
' Mesmo cenário da Fase 6 com equivalência semântica: objetos ligados por
' links com rótulos numerados hierarquicamente (PlantUML não tem keyword
' nativa "communication").
skinparam backgroundColor #FFFFFF
skinparam defaultFontName Arial
skinparam dpi 300
skinparam shadowing false
skinparam ObjectBackgroundColor #eef2fb
skinparam ObjectBorderColor #5b6b8c
skinparam ObjectFontColor #1f2937
skinparam ArrowColor #5b6b8c
skinparam ArrowFontColor #1f2937
skinparam NoteBackgroundColor #dfe5fb
skinparam NoteBorderColor #5b6b8c
skinparam NoteFontColor #1f2937
skinparam linetype ortho

title Comunicação — Atendimento de Óbito, Contratação e Destinação de Cova

object "rec1 : Recepcionista" as rec1
object "auth1 : SistemaAutenticacao" as auth1
object "ob1 : Obito" as ob1
object "ct1 : Contrato" as ct1
object "pg1 : Pagamento" as pg1
object "cov1 : Coveiro" as cov1
object "cova1 : Cova" as cova1
object "tum1 : Tumulo" as tum1

rec1 -- auth1 : 1: autenticar() >
auth1 -- rec1 : 1.1: perfilRecepcionista() <

rec1 -- ob1 : 2: registrarObito() >
ob1 -- rec1 : 2.1: óbito registrado (RF02) <

rec1 -- ct1 : 3: criarContrato() >
ct1 -- rec1 : 3.1: contrato criado (RF09) <
rec1 -- ct1 : 4: vincularServico() >
ct1 -- pg1 : 4.1: registrarPagamento() >
pg1 -- ct1 : 4.2: pagamento registrado (RF10) <
ct1 -- rec1 : 4.3: serviços vinculados <

rec1 -- cov1 : 5: solicita destinação de cova >
cov1 -- auth1 : 5.1: validarPermissao() >
auth1 -- cov1 : 5.2: permitido <
cov1 -- cova1 : 6: consultarDisponiveis() >
cova1 -- cov1 : 6.1: lista de covas livres (RF11) <
cov1 -- cova1 : 7: reservar() >
cova1 -- cov1 : 7.1: cova reservada <
cov1 -- tum1 : 8: registrarEntrada() >
tum1 -- cov1 : 8.1: túmulo localizado (RF12) <
cov1 -- rec1 : 9: cova e túmulo confirmados <

note bottom of cova1
  Alternativa "Sem cova disponível":
  a mensagem 6.1 retorna lista vazia e o fluxo
  termina em 9 com "sem cova disponível".
end note
@enduml
```

## 11 - Diagrama de Sequência

O diagrama de sequência modela o fluxo integrado crítico "Atendimento de Óbito, Contratação e Destinação de Cova" em três blocos (`group`), com Recepcionista, SistemaAutenticacao, Obito, Contrato, Pagamento, Coveiro, Cova e Tumulo como participantes. As mensagens usam os nomes exatos dos métodos do Diagrama de Classes, com barras de ativação, retornos e bloco `alt` distinguindo "Cova disponível" de "Sem cova disponível".

```plantuml
' Seção 11 — Diagrama de Sequência
' Fluxo integrado: Atendimento de Óbito, Contratação e Destinação de Cova
skinparam backgroundColor #FFFFFF
skinparam defaultFontName Arial
skinparam dpi 300
skinparam shadowing false
skinparam DefaultFontColor #1f2937
skinparam ArrowColor #5b6b8c
skinparam ArrowFontColor #1f2937
skinparam ParticipantBackgroundColor #eef2fb
skinparam ParticipantBorderColor #5b6b8c
skinparam ParticipantFontColor #1f2937
skinparam SequenceLifeLineBorderColor #5b6b8c
skinparam NoteBackgroundColor #dfe5fb
skinparam NoteBorderColor #5b6b8c
skinparam NoteFontColor #1f2937
skinparam BoxBackgroundColor #f8fafc
skinparam BoxBorderColor #5b6b8c

title Sequência — Atendimento de Óbito, Contratação e Destinação de Cova

actor Recepcionista as rec
participant "SistemaAutenticacao" as auth
participant "Obito" as ob
participant "Contrato" as ct
participant "Pagamento" as pg
participant "Coveiro" as cov
participant "Cova" as cova
participant "Tumulo" as tum

rec -> auth: autenticar()
activate auth
auth --> rec: perfilRecepcionista()
deactivate auth

group Bloco 1 — Registro do óbito
  rec -> ob: registrarObito()
  activate ob
  ob --> rec: óbito registrado (RF02)
  deactivate ob
end

group Bloco 2 — Contratação e pagamento
  rec -> ct: criarContrato()
  activate ct
  ct --> rec: contrato criado (RF09)
  deactivate ct
  rec -> ct: vincularServico()
  activate ct
  ct -> pg: registrarPagamento()
  activate pg
  pg --> ct: pagamento registrado (RF10)
  deactivate pg
  ct --> rec: serviços vinculados
  deactivate ct
end

group Bloco 3 — Destinação de cova e túmulo
  rec -> cov: solicita destinação de cova
  activate cov
  cov -> auth: validarPermissao()
  activate auth
  auth --> cov: permitido
  deactivate auth
  cov -> cova: consultarDisponiveis()
  activate cova
  cova --> cov: lista de covas livres (RF11)
  deactivate cova

  alt [Cova disponível]
    cov -> cova: reservar()
    activate cova
    cova --> cov: cova reservada
    deactivate cova
    cov -> tum: registrarEntrada()
    activate tum
    tum --> cov: túmulo localizado (RF12)
    deactivate tum
    cov --> rec: cova e túmulo confirmados
  else [Sem cova disponível]
    cov --> rec: sem cova disponível para destinação
  end
  deactivate cov
end

note over rec, tum
  Fluxo crítico do sistema: do registro do óbito
  à destinação da cova, com os nomes exatos
  dos métodos do Diagrama de Classes.
end note
@enduml
```

## 12 - Diagrama de Máquina de Estados

O diagrama de estados modela os ciclos de vida da Cova (Livre → Reservada → Ocupada, com manutenção e devolução à disponibilidade após a exumação), do Túmulo (Registrado → Ativo → Exumado) e do Contrato (Pendente → Ativo → Quitado ou Cancelado). As transições usam os métodos exatos do Diagrama de Classes e remetem aos RF11–RF15 (cemitério) e RF09–RF10 (financeiro).

```plantuml
' Seção 12 — Diagrama de Máquina de Estados
' Sistema Arrasta Para Cima — ciclos de vida da Cova, do Túmulo e do Contrato
' (RF11–RF15 do módulo Cemitério e RF09–RF10 do módulo Financeiro)
skinparam backgroundColor #FFFFFF
skinparam defaultFontName Arial
skinparam dpi 300
skinparam shadowing false
skinparam StateBackgroundColor #eef2fb
skinparam StateBorderColor #5b6b8c
skinparam StateFontColor #1f2937
skinparam ArrowColor #5b6b8c
skinparam ArrowFontColor #1f2937
skinparam NoteBackgroundColor #dfe5fb
skinparam NoteBorderColor #5b6b8c
skinparam NoteFontColor #1f2937

title Diagrama de Máquina de Estados — Sistema Arrasta Para Cima\nFunerária e Cemitério Particular Santa Luzia

state "Ciclo de Vida da Cova" as stCova {
  [*] --> Livre : consultarDisponiveis() [RF11]
  Livre --> Reservada : reservar()
  Reservada --> Ocupada : registrarEntrada() [RF12]
  Ocupada --> Livre : exumação realizada [RF15]
  Livre --> EmManutencao : registrarManutencao() [RF14]
  Ocupada --> EmManutencao : registrarManutencao() [RF14]
  EmManutencao --> Livre : manutenção concluída
}

state "Ciclo de Vida do Túmulo" as stTumulo {
  [*] --> Registrado : registrarEntrada() [RF12]
  Registrado --> Ativo : localização confirmada
  Ativo --> EmManutencaoT : registrarManutencao() [RF14]
  EmManutencaoT --> Ativo : manutenção concluída
  Ativo --> Exumado : registrarExumacao() [RF15]
  Exumado --> [*]
}

state "Ciclo de Vida do Contrato" as stContrato {
  [*] --> Pendente : criarContrato() [RF09]
  Pendente --> Ativo : vincularServico() [RF09]
  Pendente --> Cancelado : contrato cancelado
  Ativo --> Quitado : registrarPagamento() [RF10]
  Ativo --> Cancelado : contrato cancelado
  Quitado --> [*]
  Cancelado --> [*]
}

stCova -[hidden]down-> stTumulo
stTumulo -[hidden]down-> stContrato

note bottom of stCova
  A disponibilidade da cova (disponivel : boolean)
  é consultada pela Recepção e pelo Coveiro;
  a exumação devolve a cova ao estado Livre.
end note

note bottom of stContrato
  O status do Contrato acompanha o Pagamento:
  só vai para Quitado quando o pagamento
  é registrado (RF10).
end note
@enduml
```

## 13 - Diagrama de Componentes

O diagrama de componentes materializa o RNF07 expondo os módulos autenticacao, recepcao.atendimento, recepcao.financeiro, cemiterio e persistencia como componentes com interfaces providas (IAutenticacao, IAtendimento, IFinanceiro, ICemiterio, IPersistencia). As interfaces web da Recepção e do Coveiro consomem essas interfaces, as dependências `<<import>>`/`<<access>>` espelham o Diagrama de Pacotes e o Componente de Persistência concentra o banco e o backup diário (RNF06).

```plantuml
' Seção 13 — Diagrama de Componentes
' Sistema Arrasta Para Cima — módulos do RNF07 expostos como componentes
' com interfaces providas e requeridas.
skinparam backgroundColor #FFFFFF
skinparam defaultFontName Arial
skinparam dpi 300
skinparam shadowing false
skinparam ComponentBackgroundColor #eef2fb
skinparam ComponentBorderColor #5b6b8c
skinparam ComponentFontColor #1f2937
skinparam PackageBackgroundColor #f8fafc
skinparam PackageBorderColor #5b6b8c
skinparam PackageFontColor #1f2937
skinparam DatabaseBackgroundColor #eef2fb
skinparam DatabaseBorderColor #5b6b8c
skinparam DatabaseFontColor #1f2937
skinparam InterfaceBackgroundColor #ffffff
skinparam InterfaceBorderColor #5b6b8c
skinparam InterfaceFontColor #1f2937
skinparam ArrowColor #5b6b8c
skinparam ArrowFontColor #1f2937
skinparam NoteBackgroundColor #dfe5fb
skinparam NoteBorderColor #5b6b8c
skinparam NoteFontColor #1f2937

title Diagrama de Componentes — Sistema Arrasta Para Cima\nFunerária e Cemitério Particular Santa Luzia

package "br.com.santaluzia.arrastaparacima" as raiz {

  [Interface Web da Recepção] as uiRec
  [Interface Web do Coveiro] as uiCov

  interface "IAutenticacao" as iAuth
  interface "IAtendimento" as iAtend
  interface "IFinanceiro" as iFin
  interface "ICemiterio" as iCem
  interface "IPersistencia" as iPers

  [Componente de Autenticação] as compAuth
  [Componente de Atendimento] as compAtend
  [Componente Financeiro] as compFin
  [Componente de Cemitério] as compCem
  [Componente de Persistência] as compPers

  database "Banco de Dados" as bd
}

' Interfaces consomeadas pelas interfaces web
uiRec ..> iAuth : <<use>>
uiRec ..> iAtend : <<use>>
uiRec ..> iFin : <<use>>
uiCov ..> iAuth : <<use>>
uiCov ..> iCem : <<use>>

' Cada interface é provida pelo seu componente
iAuth -- compAuth
iAtend -- compAtend
iFin -- compFin
iCem -- compCem
iPers -- compPers

' Dependências entre componentes (espelham o Diagrama de Pacotes)
compAtend ..> compFin : <<import>>
compCem ..> compAtend : <<access>>
compAuth ..> compPers : <<access>>
compAtend ..> compPers : <<access>>
compFin ..> compPers : <<access>>
compCem ..> compPers : <<access>>
compPers ..> bd : <<connect>>

note bottom of raiz
  RNF07 — modularidade: os componentes espelham
  os pacotes autenticacao, recepcao.atendimento,
  recepcao.financeiro, cemiterio e persistencia.
end note

note right of compPers
  RNF06 — o Componente de Persistência
  concentra o acesso ao banco e o
  backup diário dos registros.
end note
@enduml
```

## 14 - Diagrama de Implantação

O diagrama de implantação descreve a topologia física do sistema: estações da Recepção e do Coveiro acessando as interfaces web por navegador, sem instalação local (RNF04), servidor de aplicação com o pacote `arrastaparacima.war` publicado em HTTPS (443) e servidor de banco de dados SQL com cópia noturna de backup (RNF06) acessado via JDBC (5432), garantindo a integridade rastreável dos dados (RNF05).

```plantuml
' Seção 14 — Diagrama de Implantação
' Sistema Arrasta Para Cima — topologia física: estações dos usuários,
' servidor de aplicação, servidor de banco de dados e backup diário (RNF06).
skinparam backgroundColor #FFFFFF
skinparam defaultFontName Arial
skinparam dpi 300
skinparam shadowing false
skinparam NodeBackgroundColor #f8fafc
skinparam NodeBorderColor #5b6b8c
skinparam NodeFontColor #1f2937
skinparam ComponentBackgroundColor #eef2fb
skinparam ComponentBorderColor #5b6b8c
skinparam ComponentFontColor #1f2937
skinparam DatabaseBackgroundColor #eef2fb
skinparam DatabaseBorderColor #5b6b8c
skinparam DatabaseFontColor #1f2937
skinparam ArrowColor #5b6b8c
skinparam ArrowFontColor #1f2937
skinparam NoteBackgroundColor #dfe5fb
skinparam NoteBorderColor #5b6b8c
skinparam NoteFontColor #1f2937

title Diagrama de Implantação — Sistema Arrasta Para Cima\nFunerária e Cemitério Particular Santa Luzia

node "Estação da Recepção" as wsRec <<device>> {
  artifact "Navegador Web (Recepção)" as navRec
}

node "Estação do Coveiro" as wsCov <<device>> {
  artifact "Navegador Web (Coveiro)" as navCov
}

node "Servidor de Aplicação" as appSrv <<executionEnvironment>> {
  artifact "Servidor Web (HTTPS :443)" as web
  artifact "arrastaparacima.war" as war
  war -down-> web
}

node "Servidor de Banco de Dados" as dbSrv <<executionEnvironment>> {
  database "Banco de Dados (SQL)" as db
  artifact "Backup Diário" as backup
  backup -right-> db : cópia noturna [RNF06]
}

wsRec -down-> appSrv : HTTPS (443)
wsCov -down-> appSrv : HTTPS (443)
war -down-> dbSrv : JDBC (5432)

note right of wsRec
  RNF04 — interface web simples,
  acessada por navegador, sem
  instalação local.
end note

note bottom of dbSrv
  RNF06 — backup diário dos registros
  de todos os módulos; RNF05 —
  integridade rastreável dos dados.
end note
@enduml
```

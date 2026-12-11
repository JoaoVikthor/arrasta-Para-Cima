/* ============================================================
   mock.js — Arrasta Para Cima (Sprint 3a · front-ui)
   Seed derivado do UML (docs/Trabalho_Arrasta_Para_Cima.md §5).
   Persistência: localStorage chave "apc_db" (com fallback em memória).
   API:  window.DB  → dados (objeto vivo)
         window.db  → list / get / save / inativar / reset / seed
   ============================================================ */
(function () {
  'use strict';

  var KEY = 'apc_db';
  var VERSAO = 1;

  /* ---------------- SEED ---------------- */
  var SEED = {
    __versao: VERSAO,

    usuarios: [
      { id: 1, nome: 'João Victor Peixoto Marques', login: 'joao.rec', senha: '123456', perfil: 'recepcionista', turno: 'Manhã (08h–14h)', ativo: true },
      { id: 2, nome: 'Carlos Andrade Lima', login: 'carlos.cov', senha: '123456', perfil: 'coveiro', setorResponsavel: 'Quadra B', ativo: true }
    ],

    clientes: [
      { id: 1, nome: 'Ana Luiza Silva de Paulo', cpf: '123.456.789-09', telefone: '(94) 99999-0001', endereco: 'Av. Santa Luzia, 1200', ativo: true },
      { id: 2, nome: 'Maria Oliveira Santos', cpf: '987.654.321-00', telefone: '(94) 98888-0002', endereco: 'Rua das Palmeiras, 45', ativo: true },
      { id: 3, nome: 'José Carlos Ferreira', cpf: '456.789.123-64', telefone: '(94) 97777-0003', endereco: 'Travessa São João, 12', ativo: true },
      { id: 4, nome: 'Sebastião Rocha Lima', cpf: '321.654.987-91', telefone: '(94) 96666-0004', endereco: 'Av. Brasil, 900', ativo: true },
      { id: 5, nome: 'Francisca Mendes Costa', cpf: '789.123.456-64', telefone: '(94) 95555-0005', endereco: 'Rua do Sol, 301', ativo: true },
      { id: 6, nome: 'Antônio Barbosa Nunes', cpf: '654.987.321-55', telefone: '(94) 94444-0006', endereco: 'Bairro Nova Esperança, 78', ativo: true },
      { id: 7, nome: 'Luciana Pereira Alves', cpf: '159.753.486-25', telefone: '(94) 93333-0007', endereco: 'Rua Tocantins, 55', ativo: true },
      { id: 8, nome: 'Ricardo Souza Machado', cpf: '753.159.864-70', telefone: '(94) 92222-0008', endereco: 'Av. Guaporé, 402', ativo: false } /* RF07 soft-delete */
    ],

    planos: [
      { id: 1, nome: 'Plano Santa Luzia – Padrão', descricao: 'Sepultamento completo', valorMensal: 89.90, servicosInclusos: 'Transporte, velório, sepultamento', ativo: true },
      { id: 2, nome: 'Plano Santa Luzia – Premium', descricao: 'Sepultamento completo + benefícios', valorMensal: 159.90, servicosInclusos: 'Transporte, velório, sepultamento, cremação, manutenção de jazigo (12 meses)', ativo: true },
      { id: 3, nome: 'Plano Crematório Essencial', descricao: 'Crematório sem féretro', valorMensal: 69.90, servicosInclusos: 'Cremação, urna, velório sem féretro', ativo: true },
      { id: 4, nome: 'Plano Família Duplo', descricao: 'Cobertura para duas pessoas', valorMensal: 179.90, servicosInclusos: '2 sepultamentos, capela privativa, traslado intermunicipal', ativo: true }
    ],

    contratos: [
      { id: 1, numero: 'CTR-2026-0042', dataInicio: '2026-03-01', status: 'Ativo', valorTotal: 5394.00, clienteId: 1, planoId: 1 },
      { id: 2, numero: 'CTR-2026-0039', dataInicio: '2026-02-10', status: 'Ativo', valorTotal: 9594.00, clienteId: 2, planoId: 2 },
      { id: 3, numero: 'CTR-2025-0198', dataInicio: '2025-11-20', status: 'Ativo', valorTotal: 4194.00, clienteId: 3, planoId: 1 },
      { id: 4, numero: 'CTR-2025-0177', dataInicio: '2025-09-05', status: 'Concluído', valorTotal: 8394.00, clienteId: 4, planoId: 4 },
      { id: 5, numero: 'CTR-2026-0051', dataInicio: '2026-06-15', status: 'Pendente', valorTotal: 2097.00, clienteId: 5, planoId: 3 },
      { id: 6, numero: 'CTR-2026-0058', dataInicio: '2026-10-01', status: 'Cancelado', valorTotal: 1079.00, clienteId: 7, planoId: 1 }
    ],

    pagamentos: [
      { id: 1, dataPagamento: '2026-12-01', valor: 89.90, formaPagamento: 'Pix', status: 'Quitado', contratoId: 1 },
      { id: 2, dataPagamento: '2026-11-01', valor: 89.90, formaPagamento: 'Pix', status: 'Quitado', contratoId: 1 },
      { id: 3, dataPagamento: '2026-11-10', valor: 159.90, formaPagamento: 'Cartão de Crédito', status: 'Quitado', contratoId: 2 },
      { id: 4, dataPagamento: '2026-12-10', valor: 159.90, formaPagamento: 'Boleto', status: 'Em atraso', contratoId: 2 },
      { id: 5, dataPagamento: '2026-11-20', valor: 89.90, formaPagamento: 'Dinheiro', status: 'Quitado', contratoId: 3 },
      { id: 6, dataPagamento: '2026-12-05', valor: 179.90, formaPagamento: 'Transferência', status: 'Pendente', contratoId: 4 },
      { id: 7, dataPagamento: '2026-11-15', valor: 69.90, formaPagamento: 'Pix', status: 'Quitado', contratoId: 5 },
      { id: 8, dataPagamento: '2026-12-15', valor: 69.90, formaPagamento: 'Pix', status: 'Pendente', contratoId: 5 },
      { id: 9, dataPagamento: '2026-10-05', valor: 89.90, formaPagamento: 'Boleto', status: 'Cancelado', contratoId: 6 },
      { id: 10, dataPagamento: '2026-12-01', valor: 179.90, formaPagamento: 'Cartão de Crédito', status: 'Quitado', contratoId: 4 }
    ],

    obitos: [
      { id: 1, nomeFalecido: 'Sebastião Ferreira Neto', cpfFalecido: '987.654.321-00', dataMorte: '2026-12-02', idade: 74, crmMedicoLegista: 'CRM-PA 12345', clienteId: 4 },
      { id: 2, nomeFalecido: 'Rosa Maria Almeida', cpfFalecido: '111.222.333-00', dataMorte: '2026-11-28', idade: 81, crmMedicoLegista: 'CRM-PA 22456', clienteId: 2 },
      { id: 3, nomeFalecido: 'Pedro Henrique Souza', cpfFalecido: '444.555.666-00', dataMorte: '2026-11-15', idade: 63, crmMedicoLegista: 'CRM-PA 33567', clienteId: 3 },
      { id: 4, nomeFalecido: 'Cláudia Beatriz Ramos', cpfFalecido: '777.888.999-00', dataMorte: '2026-10-30', idade: 45, crmMedicoLegista: 'CRM-PA 44678', clienteId: 5 },
      { id: 5, nomeFalecido: 'João Bento Carvalho', cpfFalecido: '222.333.444-00', dataMorte: '2026-10-12', idade: 90, crmMedicoLegista: 'CRM-PA 55789', clienteId: 6 }
    ],

    velorios: [
      { id: 1, data: '2026-12-03', horario: '18:00', localTipo: 'Funerária', endereco: 'Rua da Paz, 45', obitoId: 1 },
      { id: 2, data: '2026-11-29', horario: '20:00', localTipo: 'Residência', endereco: 'Rua das Palmeiras, 45', obitoId: 2 },
      { id: 3, data: '2026-11-16', horario: '09:00', localTipo: 'Funerária', endereco: 'Rua da Paz, 45', obitoId: 3 }
    ],

    transportes: [
      { id: 1, origem: 'Hospital Santa Luzia', destino: 'Funerária Santa Luzia', dataHora: '2026-12-02T22:30', veiculo: 'Van Funebre 01 (ABC-1D23)', obitoId: 1 },
      { id: 2, origem: 'Residência – Rua das Palmeiras, 45', destino: 'Funerária Santa Luzia', dataHora: '2026-11-28T23:10', veiculo: 'Van Funebre 02 (ABC-4D56)', obitoId: 2 },
      { id: 3, origem: 'UPA Central', destino: 'Cemitério Particular Santa Luzia', dataHora: '2026-11-16T07:45', veiculo: 'Ambulância 03 (ABC-7D89)', obitoId: 3 }
    ],

    preparacoes: [
      { id: 1, tipoProcedimento: 'Embalamento e higienização', dataHora: '2026-12-03T08:00', responsavel: 'Equipe de Preparação – Aline Costa', observacoes: 'Corpo em condições adequadas.', obitoId: 1 },
      { id: 2, tipoProcedimento: 'Tanatopraxia', dataHora: '2026-11-29T09:30', responsavel: 'Equipe de Preparação – Marcos Lima', observacoes: 'Uso de prótese facial.', obitoId: 2 },
      { id: 3, tipoProcedimento: 'Higienização simples', dataHora: '2026-11-16T06:20', responsavel: 'Equipe de Preparação – Aline Costa', observacoes: 'Sem intercorrências.', obitoId: 3 }
    ],

    procedimentos: [
      { id: 1, tipo: 'Sepultamento', dataHora: '2026-12-04T10:00', status: 'Concluído', obitoId: 1, covaId: 1 },
      { id: 2, tipo: 'Cremação', dataHora: '2026-11-30T14:00', status: 'Agendado', obitoId: 2, covaId: null },
      { id: 3, tipo: 'Sepultamento', dataHora: '2026-11-17T09:00', status: 'Concluído', obitoId: 3, covaId: 2 }
    ],

    covas: [
      { id: 1, quadra: 'A', lote: '01', numero: 1, disponivel: false },
      { id: 2, quadra: 'A', lote: '01', numero: 2, disponivel: false },
      { id: 3, quadra: 'A', lote: '02', numero: 3, disponivel: true },
      { id: 4, quadra: 'A', lote: '02', numero: 4, disponivel: true },
      { id: 5, quadra: 'A', lote: '03', numero: 5, disponivel: true },
      { id: 6, quadra: 'B', lote: '12', numero: 7, disponivel: false },
      { id: 7, quadra: 'B', lote: '12', numero: 8, disponivel: false },
      { id: 8, quadra: 'B', lote: '13', numero: 9, disponivel: true },
      { id: 9, quadra: 'B', lote: '13', numero: 10, disponivel: true },
      { id: 10, quadra: 'C', lote: '05', numero: 11, disponivel: true },
      { id: 11, quadra: 'C', lote: '05', numero: 12, disponivel: true },
      { id: 12, quadra: 'C', lote: '06', numero: 13, disponivel: true }
    ],

    tumulos: [
      { id: 1, codigoLocalizacao: 'A-01-01', dataEntrada: '2026-12-04', status: 'Ocupado', covaId: 1, obitoId: 1 },
      { id: 2, codigoLocalizacao: 'A-01-02', dataEntrada: '2026-11-17', status: 'Ocupado', covaId: 2, obitoId: 3 },
      { id: 3, codigoLocalizacao: 'B-12-07', dataEntrada: '2026-06-10', status: 'Em manutenção', covaId: 6, obitoId: null },
      { id: 4, codigoLocalizacao: 'B-12-08', dataEntrada: '2026-03-22', status: 'Ocupado', covaId: 7, obitoId: null },
      { id: 5, codigoLocalizacao: 'C-05-11', dataEntrada: '2026-09-05', status: 'Reservado', covaId: 10, obitoId: null },
      { id: 6, codigoLocalizacao: 'C-06-13', dataEntrada: '2025-12-01', status: 'Exumado', covaId: 12, obitoId: null }
    ],

    manutencoes: [
      { id: 1, data: '2026-11-20', tipo: 'Reparo de jazigo', descricao: 'Recomposição da laje', local: 'Quadra B, lote 12', tumuloId: 3 },
      { id: 2, data: '2026-10-08', tipo: 'Pintura de cerca', descricao: 'Pintura da cerca perimetral da Quadra A', local: 'Quadra A', tumuloId: 1 },
      { id: 3, data: '2026-08-14', tipo: 'Limpeza geral', descricao: 'Capina e limpeza de corredores', local: 'Quadra C', tumuloId: 5 },
      { id: 4, data: '2026-05-30', tipo: 'Reparo de placa', descricao: 'Substituição de placa de identificação', local: 'Quadra B, lote 13', tumuloId: 4 }
    ],

    exumacoes: [
      { id: 1, dataAgendada: '2027-01-15', dataRealizacao: null, motivo: 'Prazo contratual expirado (5 anos)', status: 'Agendada', tumuloId: 6 },
      { id: 2, dataAgendada: '2026-11-10', dataRealizacao: '2026-11-10', motivo: 'Família solicitou traslado para outro cemitério', status: 'Concluída', tumuloId: 4 },
      { id: 3, dataAgendada: '2026-12-20', dataRealizacao: null, motivo: 'Reforma da estrutura do jazigo', status: 'Cancelada', tumuloId: 3 }
    ]
  };

  /* ---------------- persistência ---------------- */
  var mem = null; /* fallback quando localStorage está indisponível */

  function storageGet() {
    try { return window.localStorage.getItem(KEY); } catch (e) { return mem; }
  }
  function storageSet(valor) {
    try { window.localStorage.setItem(KEY, valor); } catch (e) { mem = valor; }
  }

  function clone(obj) { return JSON.parse(JSON.stringify(obj)); }

  function carregar() {
    var bruto = storageGet();
    if (bruto) {
      try {
        var dados = JSON.parse(bruto);
        if (dados && dados.__versao === VERSAO && dados.usuarios) return dados;
      } catch (e) { /* seed */ }
    }
    var seed = clone(SEED);
    storageSet(JSON.stringify(seed));
    return seed;
  }

  var state = carregar();
  window.DB = state;

  function persistir() { storageSet(JSON.stringify(state)); }

  /* ---------------- api ---------------- */
  var COM_ATIVO = { clientes: true, usuarios: true, planos: true };

  function arr(entidade) {
    if (!Object.prototype.hasOwnProperty.call(state, entidade)) {
      throw new Error('Entidade desconhecida: ' + entidade);
    }
    return state[entidade];
  }

  function novoId(lista) {
    return lista.reduce(function (max, item) { return Math.max(max, Number(item.id) || 0); }, 0) + 1;
  }

  var db = {
    entidades: function () {
      return Object.keys(state).filter(function (k) { return k.indexOf('__') !== 0; });
    },

    /* lista(entidade) · lista(entidade, {ativo:true|false}) */
    list: function (entidade, opcoes) {
      var lista = arr(entidade).slice();
      if (opcoes && typeof opcoes.ativo === 'boolean') {
        lista = lista.filter(function (item) { return Boolean(item.ativo) === opcoes.ativo; });
      }
      return clone(lista);
    },

    get: function (entidade, id) {
      var achado = arr(entidade).filter(function (item) { return String(item.id) === String(id); })[0];
      return achado ? clone(achado) : null;
    },

    /* cria (sem id) ou atualiza (com id) — persiste e retorna a cópia */
    save: function (entidade, registro) {
      var lista = arr(entidade);
      var copia = clone(registro || {});
      delete copia.id;

      var idExistente = registro && registro.id != null ? registro.id : null;
      if (idExistente != null) {
        for (var i = 0; i < lista.length; i++) {
          if (String(lista[i].id) === String(idExistente)) {
            var atualizado = Object.assign({}, lista[i], copia, { id: lista[i].id });
            lista[i] = atualizado;
            if (COM_ATIVO[entidade] && typeof atualizado.ativo !== 'boolean') atualizado.ativo = true;
            persistir();
            return clone(lista[i]);
          }
        }
      }
      if (COM_ATIVO[entidade] && typeof copia.ativo !== 'boolean') copia.ativo = true;
      copia.id = novoId(lista);
      lista.push(copia);
      persistir();
      return clone(copia);
    },

    /* soft delete (RF07): marca ativo=false, nunca remove */
    inativar: function (entidade, id) {
      var lista = arr(entidade);
      for (var i = 0; i < lista.length; i++) {
        if (String(lista[i].id) === String(id)) {
          lista[i].ativo = false;
          persistir();
          return clone(lista[i]);
        }
      }
      return null;
    },

    /* restaura o seed original */
    reset: function () {
      var seed = clone(SEED);
      Object.keys(state).forEach(function (k) { delete state[k]; });
      Object.assign(state, seed); /* mantém a referência de window.DB válida */
      persistir();
      return clone(state);
    },

    seed: function () { return clone(SEED); }
  };

  window.db = db;
})();

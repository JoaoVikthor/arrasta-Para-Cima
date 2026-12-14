/* ============================================================
   ui.js — Arrasta Para Cima (Sprint 3a · front-ui)
   Helpers de UI p/ as 17 telas:
   renderTabela · abrirModal/fecharModal/confirmar · toast
   formatarData/formatarValor · máscaras CPF/telefone
   validação de campo (obrigatório, CPF) · estados
   loading/empty/error.
   ============================================================ */
(function () {
  'use strict';

  /* ---------------- utilidades ---------------- */
  /* Idempotente: desfaz APENAS as entidades que ele mesmo emitiu, para que
     escape(escape(x)) === escape(x) — permite defesa em profundidade (ex.:
     renderTabela escapar o retorno de col.formatar que já escapou) sem
     transformar "&" em "&amp;amp;". */
  var ENTIDADES_PROPRIAS = { amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'" };
  function desfazerEntidades(s) {
    return s.replace(/&(amp|lt|gt|quot|#39);/g, function (todo, chave) {
      return ENTIDADES_PROPRIAS[chave];
    });
  }

  function escapeHTML(valor) {
    if (valor === null || valor === undefined) return '';
    return desfazerEntidades(String(valor))
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function resolver(alvo) {
    if (!alvo) return null;
    if (typeof alvo === 'string') return document.querySelector(alvo);
    return alvo;
  }

  /* ---------------- formatação ---------------- */
  /* formatarData('2026-12-04') → 04/12/2026 · comHora=true → +10:00 */
  function formatarData(iso, comHora) {
    if (!iso) return '—';
    var d = null;
    if (iso instanceof Date) { d = iso; }
    else {
      var s = String(iso).trim().replace(' ', 'T');
      var m = s.match(/^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/);
      if (m) d = new Date(+m[1], +m[2] - 1, +m[3], m[4] ? +m[4] : 0, m[5] ? +m[5] : 0);
      else d = new Date(s);
    }
    if (!d || isNaN(d.getTime())) return '—';
    var dd = String(d.getDate()).padStart(2, '0');
    var mm = String(d.getMonth() + 1).padStart(2, '0');
    var out = dd + '/' + mm + '/' + d.getFullYear();
    if (comHora) out += ' ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
    return out;
  }

  /* formatarValor(89.9) → R$ 89,90 */
  function formatarValor(v) {
    var n = Number(v);
    if (v === null || v === undefined || v === '' || isNaN(n)) return '—';
    try {
      return n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    } catch (e) {
      return 'R$ ' + n.toFixed(2).replace('.', ',');
    }
  }

  /* ---------------- máscaras ---------------- */
  function mascaraCPF(v) {
    var d = String(v || '').replace(/\D/g, '').slice(0, 11);
    var out = d.slice(0, 3);
    if (d.length > 3) out += '.' + d.slice(3, 6);
    if (d.length > 6) out += '.' + d.slice(6, 9);
    if (d.length > 9) out += '-' + d.slice(9, 11);
    return out;
  }

  function mascaraTelefone(v) {
    var d = String(v || '').replace(/\D/g, '').slice(0, 11);
    if (d.length <= 2) return '(' + d;
    if (d.length <= 6) return '(' + d.slice(0, 2) + ') ' + d.slice(2);
    if (d.length <= 10) return '(' + d.slice(0, 2) + ') ' + d.slice(2, 6) + '-' + d.slice(6);
    return '(' + d.slice(0, 2) + ') ' + d.slice(2, 7) + '-' + d.slice(7);
  }

  /* ---------------- validação ---------------- */
  function validarCPF(valor) {
    var cpf = String(valor || '').replace(/\D/g, '');
    if (cpf.length !== 11) return false;
    if (/^(\d)\1{10}$/.test(cpf)) return false;
    var soma = 0, i;
    for (i = 0; i < 9; i++) soma += parseInt(cpf.charAt(i), 10) * (10 - i);
    var d1 = (soma * 10) % 11; if (d1 === 10) d1 = 0;
    if (d1 !== parseInt(cpf.charAt(9), 10)) return false;
    soma = 0;
    for (i = 0; i < 10; i++) soma += parseInt(cpf.charAt(i), 10) * (11 - i);
    var d2 = (soma * 10) % 11; if (d2 === 10) d2 = 0;
    return d2 === parseInt(cpf.charAt(10), 10);
  }

  function marcarErro(input, mensagem) {
    input.classList.add('input--error');
    input.classList.remove('input--success');
    input.setAttribute('aria-invalid', 'true');
    var campo = input.closest('.field') || input.parentElement;
    var antiga = campo.querySelector('.err-msg');
    if (antiga) antiga.remove();
    var p = document.createElement('span');
    p.className = 'err-msg';
    p.textContent = mensagem;
    campo.appendChild(p);
  }

  function limparErro(input) {
    input.classList.remove('input--error');
    input.removeAttribute('aria-invalid');
    var campo = input.closest('.field') || input.parentElement;
    var antiga = campo.querySelector('.err-msg');
    if (antiga) antiga.remove();
  }

  /*
   * validarCampo(input, regras) → boolean
   * regras: {obrigatorio, tipo:'cpf'|'email'|'numero', min, max, mensagem}
   */
  function validarCampo(input, regras) {
    regras = regras || {};
    var valor = String(input.value || '').trim();
    var msg = null;

    if (!valor) {
      if (regras.obrigatorio) msg = regras.mensagemObrigatorio || 'Campo obrigatório.';
    } else if (regras.tipo === 'cpf' && !validarCPF(valor)) {
      msg = regras.mensagem || 'CPF inválido.';
    } else if (regras.tipo === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valor)) {
      msg = regras.mensagem || 'E-mail inválido.';
    } else if (regras.tipo === 'numero' && isNaN(Number(valor.replace(',', '.')))) {
      msg = regras.mensagem || 'Informe um número válido.';
    } else if (regras.min != null && valor.length < regras.min) {
      msg = regras.mensagem || 'Informe ao menos ' + regras.min + ' caracteres.';
    } else if (regras.max != null && valor.length > regras.max) {
      msg = regras.mensagem || 'Informe no máximo ' + regras.max + ' caracteres.';
    }

    if (msg) { marcarErro(input, msg); return false; }
    limparErro(input);
    if (valor) input.classList.add('input--success');
    return true;
  }

  /*
   * validarForm(form, {campoNome: regras}) → {ok, invalidos:[inputs]}
   * Campos são localizados por [name] dentro do formulário.
   */
  function validarForm(form, regras) {
    var invalidos = [];
    Object.keys(regras || {}).forEach(function (nome) {
      var input = form.querySelector('[name="' + nome + '"]');
      if (!input) return;
      if (!validarCampo(input, regras[nome])) invalidos.push(input);
    });
    if (invalidos.length) invalidos[0].focus();
    return { ok: invalidos.length === 0, invalidos: invalidos };
  }

  /* ---------------- badge de status ---------------- */
  var MAPA_BADGE = {
    'ativo': 'ok', 'pago': 'ok', 'quitado': 'ok', 'disponível': 'ok', 'disponivel': 'ok', 'livre': 'ok', 'confirmado': 'ok',
    'pendente': 'warn', 'agendado': 'warn', 'agendada': 'warn', 'em atraso': 'warn', 'em manutenção': 'warn', 'em manutencao': 'warn', 'reservado': 'warn',
    'inativo': 'err', 'cancelado': 'err', 'cancelada': 'err', 'falha': 'err', 'recusado': 'err',
    'concluído': 'info', 'concluido': 'info', 'concluída': 'info', 'concluida': 'info', 'registrado': 'info', 'ocupado': 'info',
    'rascunho': 'muted', 'exumado': 'muted', 'encerrado': 'muted'
  };

  function badge(estado) {
    var chave = String(estado == null ? '' : estado).trim().toLowerCase();
    var tipo = MAPA_BADGE[chave] || 'muted';
    return '<span class="badge badge--' + tipo + '">' + escapeHTML(estado == null ? '—' : estado) + '</span>';
  }

  /* ---------------- tabela CRUD ----------------
   * colunas: [{chave, titulo, tipo:'texto'|'badge'|'data'|'valor', classe, html:true, formatar(v,linha)}]
   *          html:true → formatar devolve HTML intencional (badge/<b>/<br>) e NÃO é
   *          escapa; sem a flag, o retorno passa por escapeHTML (defesa em profundidade)
   * linhas : array de objetos
   * acoes  : function(linha)→HTML  |  [{rotulo, classe, tela}] (âncoras ?tela=)
   *          |  [{rotulo, classe, acao}] (botões <button data-acao data-id>)
   * opcoes : {vazio:'msg', classeLinha(linha)->'is-inativo'}
   --------------------------------------------- */
  function renderTabela(colunas, linhas, acoes, opcoes) {
    opcoes = opcoes || {};
    var vazioMsg = opcoes.vazio || 'Nenhum registro encontrado.';
    if (!linhas || !linhas.length) {
      return '<div class="empty"><span>' + escapeHTML(vazioMsg) + '</span></div>';
    }

    var html = '<div class="table-wrap"><table class="table"><thead><tr>';
    colunas.forEach(function (col) {
      html += '<th scope="col">' + escapeHTML(col.titulo || col.chave) + '</th>';
    });
    if (acoes) html += '<th scope="col" style="text-align:right">Ações</th>';
    html += '</tr></thead><tbody>';

    linhas.forEach(function (linha) {
      var classeLinha = opcoes.classeLinha ? opcoes.classeLinha(linha) : (linha.ativo === false ? 'is-inativo' : '');
      html += '<tr' + (classeLinha ? ' class="' + classeLinha + '"' : '') + '>';
      colunas.forEach(function (col) {
        var v = linha[col.chave];
        var conteudo;
        if (col.formatar) {
          conteudo = col.formatar(v, linha);
          if (col.html !== true) conteudo = escapeHTML(conteudo);
        }
        else if (col.tipo === 'badge') { conteudo = badge(v); }
        else if (col.tipo === 'data') { conteudo = escapeHTML(formatarData(v, col.comHora)); }
        else if (col.tipo === 'valor') { conteudo = escapeHTML(formatarValor(v)); }
        else { conteudo = escapeHTML(v == null || v === '' ? '—' : v); }
        html += '<td' + (col.classe ? ' class="' + col.classe + '"' : '') + '>' + conteudo + '</td>';
      });
      if (acoes) {
        html += '<td><div class="row-actions">' + (typeof acoes === 'function' ? acoes(linha) : acoesHTML(acoes, linha)) + '</div></td>';
      }
      html += '</tr>';
    });

    html += '</tbody></table></div>';
    return html;
  }

  function acoesHTML(acoes, linha) {
    return acoes.map(function (a) {
      var attrs = ' data-id="' + escapeHTML(linha.id) + '"';
      if (a.tela) {
        return '<a class="btn btn--sm ' + (a.classe || 'btn--outline') + '" href="?tela=' + encodeURIComponent(a.tela) + '"' + attrs + '>' + escapeHTML(a.rotulo) + '</a>';
      }
      return '<button type="button" class="btn btn--sm ' + (a.classe || 'btn--outline') + '" data-acao="' + escapeHTML(a.acao || '') + '"' + attrs + '>' + escapeHTML(a.rotulo) + '</button>';
    }).join('');
  }

  /* ---------------- modal ---------------- */
  var modalRaiz = null;
  var modalEsc = null;

  function raizModal() {
    if (!modalRaiz) {
      modalRaiz = document.getElementById('modal-root');
      if (!modalRaiz) {
        modalRaiz = document.createElement('div');
        modalRaiz.id = 'modal-root';
        document.body.appendChild(modalRaiz);
      }
    }
    return modalRaiz;
  }

  /* abrirModal(titulo, corpoHTML, {acoes:[{rotulo, classe, aoClicar}], fechaAoFundo:true}) */
  function abrirModal(titulo, corpo, opcoes) {
    opcoes = opcoes || {};
    fecharModal();
    var raiz = raizModal();

    var backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop';
    backdrop.innerHTML =
      '<div class="modal" role="dialog" aria-modal="true" aria-label="' + escapeHTML(titulo) + '">' +
        '<div class="modal__head"><span>' + escapeHTML(titulo) + '</span>' +
          '<button type="button" class="modal__close" aria-label="Fechar">&times;</button></div>' +
        '<div class="modal__body">' + corpo + '</div>' +
        '<div class="modal__foot"></div>' +
      '</div>';

    var foot = backdrop.querySelector('.modal__foot');
    (opcoes.acoes || []).forEach(function (acao) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn ' + (acao.classe || 'btn--primary');
      btn.textContent = acao.rotulo;
      btn.addEventListener('click', function () {
        if (acao.aoClicar) acao.aoClicar();
        if (acao.fecha !== false) fecharModal();
      });
      foot.appendChild(btn);
    });
    if (!foot.children.length) {
      var ok = document.createElement('button');
      ok.type = 'button';
      ok.className = 'btn btn--outline';
      ok.textContent = 'Fechar';
      ok.addEventListener('click', fecharModal);
      foot.appendChild(ok);
    }

    backdrop.querySelector('.modal__close').addEventListener('click', fecharModal);
    if (opcoes.fechaAoFundo !== false) {
      backdrop.addEventListener('mousedown', function (e) { if (e.target === backdrop) fecharModal(); });
    }
    modalEsc = function (e) { if (e.key === 'Escape') fecharModal(); };
    document.addEventListener('keydown', modalEsc);

    /* purga qualquer backdrop em saída (abrir tem prioridade sobre fechar) */
    Array.prototype.forEach.call(raiz.querySelectorAll('.modal-backdrop.is-closing'), function (el) { el.remove(); });
    raiz.appendChild(backdrop);
    requestAnimationFrame(function () { backdrop.classList.add('is-open'); });
    var primeiro = backdrop.querySelector('.modal__foot .btn');
    if (primeiro) primeiro.focus();
    if (opcoes.aoAbrir) opcoes.aoAbrir(backdrop);
    return backdrop;
  }

  function fecharModal() {
    if (modalEsc) { document.removeEventListener('keydown', modalEsc); modalEsc = null; }
    var atual = document.querySelector('.modal-backdrop:not(.is-closing)');
    if (!atual) return;
    /* saída animada e interrompível (apple-design §3): reversível a qualquer
       momento — um novo abrir purga este nó antes de montar o próximo */
    atual.classList.remove('is-open');
    atual.classList.add('is-closing');
    var t = setTimeout(function () { atual.remove(); }, 400);
    atual.addEventListener('transitionend', function (e) {
      if (e.target !== atual || e.propertyName !== 'opacity') return;
      clearTimeout(t);
      atual.remove();
    });
  }

  /* confirmar({titulo, mensagem, rotuloOk, aoConfirmar}) — modal destrutivo */
  function confirmar(opcoes) {
    opcoes = opcoes || {};
    return abrirModal(opcoes.titulo || 'Confirmar ação',
      '<p class="mt-0">' + escapeHTML(opcoes.mensagem || 'Deseja prosseguir?') + '</p>',
      {
        acoes: [
          { rotulo: 'Cancelar', classe: 'btn--outline' },
          { rotulo: opcoes.rotuloOk || 'Confirmar', classe: opcoes.classeOk || 'btn--danger', aoClicar: opcoes.aoConfirmar }
        ]
      });
  }

  /* ---------------- toast ---------------- */
  function toast(msg, tipo) {
    var area = document.getElementById('toast-area');
    if (!area) {
      area = document.createElement('div');
      area.id = 'toast-area';
      document.body.appendChild(area);
    }
    var mapa = { sucesso: 'ok', ok: 'ok', erro: 'erro', error: 'erro', aviso: 'aviso', warning: 'aviso', info: 'info' };
    var classe = mapa[String(tipo || 'info').toLowerCase()] || 'info';
    var el = document.createElement('div');
    el.className = 'toast toast--' + classe;
    el.setAttribute('role', 'status');
    el.innerHTML = '<span>' + escapeHTML(msg) + '</span>';
    area.appendChild(el);
    setTimeout(function () {
      el.style.transition = 'opacity .3s';
      el.style.opacity = '0';
      setTimeout(function () { el.remove(); }, 300);
    }, 3500);
    return el;
  }

  /* ---------------- estados loading / empty / error ---------------- */
  function estadoLoading(alvo, msg) {
    var el = resolver(alvo);
    if (!el) return;
    el.innerHTML = '<div class="loading"><span class="spinner" aria-hidden="true"></span><span>' + escapeHTML(msg || 'Carregando…') + '</span></div>';
  }

  function estadoVazio(alvo, msg) {
    var el = resolver(alvo);
    if (!el) return;
    el.innerHTML = '<div class="empty"><span>' + escapeHTML(msg || 'Nenhum registro encontrado.') + '</span></div>';
  }

  function estadoErro(alvo, msg) {
    var el = resolver(alvo);
    if (!el) return;
    el.innerHTML = '<div class="error-state"><strong>Não foi possível carregar</strong><span>' + escapeHTML(msg || 'Tente novamente em instantes.') + '</span></div>';
  }

  function limparEstado(alvo) {
    var el = resolver(alvo);
    if (el) el.innerHTML = '';
  }

  /* iniciais p/ avatar: 'João Victor P. Marques' → 'JM' */
  function iniciais(nome) {
    var partes = String(nome || '').trim().split(/\s+/);
    if (!partes.length || !partes[0]) return '?';
    var primeiro = partes[0];
    var ultimo = partes.length > 1 ? partes[partes.length - 1] : '';
    return (primeiro.charAt(0) + (ultimo ? ultimo.charAt(0) : '')).toUpperCase();
  }

  window.ui = {
    escapeHTML: escapeHTML,
    renderTabela: renderTabela,
    badge: badge,
    abrirModal: abrirModal,
    fecharModal: fecharModal,
    confirmar: confirmar,
    toast: toast,
    formatarData: formatarData,
    formatarValor: formatarValor,
    mascaraCPF: mascaraCPF,
    mascaraTelefone: mascaraTelefone,
    validarCPF: validarCPF,
    validarCampo: validarCampo,
    validarForm: validarForm,
    marcarErro: marcarErro,
    limparErro: limparErro,
    estadoLoading: estadoLoading,
    estadoVazio: estadoVazio,
    estadoErro: estadoErro,
    limparEstado: limparEstado,
    iniciais: iniciais
  };
})();

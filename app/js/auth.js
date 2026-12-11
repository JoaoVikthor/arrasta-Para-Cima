/* ============================================================
   auth.js — Arrasta Para Cima (Sprint 3a · front-ui)
   Sessão em localStorage (chave "apc_session") · RF01 / RNF01.
   API: login(login, senha) · logout() · getSession()
        requirePerfil('recepcionista'|'coveiro')
   Redireciona: não logado → T01; perfil errado → menu do perfil
   (T02 Recepcionista / T12 Coveiro).
   ============================================================ */
(function () {
  'use strict';

  var KEY = 'apc_session';

  function storageGet() {
    try { return window.localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function storageSet(valor) {
    try { window.localStorage.setItem(KEY, valor); } catch (e) { /* noop */ }
  }
  function storageRemove() {
    try { window.localStorage.removeItem(KEY); } catch (e) { /* noop */ }
  }

  function getSession() {
    var bruto = storageGet();
    if (!bruto) return null;
    try {
      var s = JSON.parse(bruto);
      if (s && s.login && s.perfil) return s;
    } catch (e) { /* sessão corrompida */ }
    return null;
  }

  /* home por perfil (menu do perfil) */
  function homeDoPerfil(perfil) {
    return perfil === 'coveiro' ? 'T12' : 'T02';
  }

  function irPara(tela) {
    /* relativo: funciona em http e file:// */
    window.location.href = 'index.html?tela=' + encodeURIComponent(tela);
  }

  /* login(login, senha) → {ok:true, usuario} | {ok:false, erro} */
  function login(login, senha) {
    if (!window.db) return { ok: false, erro: 'Sistema indisponível. Recarregue a página.' };
    var usuarios = window.db.list('usuarios');
    var usuario = usuarios.filter(function (u) {
      return u.login === String(login || '').trim() && u.senha === String(senha || '');
    })[0];

    /* mensagem genérica (RNF01 — não revelar qual campo falhou) */
    if (!usuario) return { ok: false, erro: 'Login ou senha inválidos.' };
    if (usuario.ativo === false) return { ok: false, erro: 'Login ou senha inválidos.' };

    var sessao = {
      id: usuario.id,
      nome: usuario.nome,
      login: usuario.login,
      perfil: usuario.perfil,
      em: new Date().toISOString()
    };
    storageSet(JSON.stringify(sessao));
    return { ok: true, usuario: sessao };
  }

  function logout() { storageRemove(); }

  /* Exige perfil; se falhar, redireciona (T01 ou menu do perfil) e retorna false. */
  function requirePerfil(perfil) {
    var sessao = getSession();
    if (!sessao) { irPara('T01'); return false; }
    if (sessao.perfil !== perfil) { irPara(homeDoPerfil(sessao.perfil)); return false; }
    return true;
  }

  window.auth = {
    login: login,
    logout: logout,
    getSession: getSession,
    requirePerfil: requirePerfil,
    homeDoPerfil: homeDoPerfil
  };
})();

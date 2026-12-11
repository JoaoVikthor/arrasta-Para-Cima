/* Smoke test Sprint 3a — node app/testes-smoke.js (sem dependências) */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const APP = path.join(__dirname);
let falhas = 0;
function ok(cond, msg) {
  if (cond) console.log('  PASS ' + msg);
  else { falhas++; console.log('  FAIL ' + msg); }
}

/* --- shims: localStorage / window / location / document --- */
function novoStorage() {
  const m = new Map();
  return {
    getItem: k => (m.has(k) ? m.get(k) : null),
    setItem: (k, v) => m.set(k, String(v)),
    removeItem: k => m.delete(k),
    clear: () => m.clear(),
    _map: m
  };
}

const storage = novoStorage();
const locationObj = { href: 'file:///x/app/index.html?tela=T08', search: '?tela=T08', hash: '', protocol: 'file:', pathname: '/x/app/index.html' };

const sandbox = {
  console,
  Date, JSON, Math, Number, String, Boolean, Object, Array, RegExp, Error, parseInt, parseFloat, isNaN, encodeURIComponent,
  localStorage: storage,
  location: locationObj,
  document: { querySelector: () => null, getElementById: () => null, createElement: () => ({ style:{}, classList:{add(){},remove(){}}, setAttribute(){}, appendChild(){}, addEventListener(){} }), body: { appendChild(){} }, addEventListener(){} },
  setTimeout,
  requestAnimationFrame: fn => fn()
};
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
vm.createContext(sandbox);

function carregar(arq) {
  const codigo = fs.readFileSync(path.join(APP, arq), 'utf8');
  vm.runInContext(codigo, sandbox, { filename: arq });
}

console.log('\n== 1. mock.js (seed + persistência) ==');
carregar('js/mock.js');
const db = sandbox.db, DB = sandbox.DB;

ok(db.entidades().length === 14, '14 entidades expostas');
ok(db.list('usuarios').length === 2, 'usuarios = 2');
ok(db.list('clientes').length === 8, 'clientes = 8');
ok(db.list('clientes', { ativo: false }).length === 1, '1 cliente inativo (RF07)');
ok(db.list('planos').length === 4, 'planos = 4');
ok(db.list('contratos').length === 6, 'contratos = 6');
ok(db.list('pagamentos').length === 10, 'pagamentos = 10');
ok(db.list('obitos').length === 5, 'obitos = 5');
ok(['velorios','transportes','preparacoes','procedimentos'].every(e => db.list(e).length === 3), 'velorios/transportes/preparacoes/procedimentos = 3 c/u');
ok(db.list('covas').length === 12 && db.list('covas').some(c => c.disponivel === true) && db.list('covas').some(c => c.disponivel === false), 'covas = 12, mistura disponivel true/false');
ok(new Set(db.list('covas').map(c => c.quadra)).size === 3, 'covas em quadras A–C');
ok(db.list('tumulos').length === 6, 'tumulos = 6');
ok(db.list('manutencoes').length === 4, 'manutencoes = 4');
ok(db.list('exumacoes').length === 3, 'exumacoes = 3');
ok(sandbox.DB === DB && DB.clientes.length === 8, 'window.DB é a referência viva');

/* persistência */
const novo = db.save('clientes', { nome: 'Teste Silva', cpf: '111.444.777-35', telefone: '(94) 91111-1111', endereco: 'Rua X, 1' });
ok(novo.id === 9 && novo.ativo === true, 'save cria com id novo e ativo:true');
ok(JSON.parse(storage.getItem('apc_db')).clientes.length === 9, 'persistido no localStorage (apc_db)');
db.save('clientes', { id: 9, nome: 'Teste Silva Editado' });
ok(db.get('clientes', 9).nome === 'Teste Silva Editado', 'save atualiza por id');
db.inativar('clientes', 9);
ok(db.get('clientes', 9).ativo === false, 'inativar = soft delete (ativo:false)');
ok(db.list('clientes', { ativo: true }).length === 7, 'list({ativo:true}) filtra inativos (7 ativos)');

db.reset();
ok(db.list('clientes').length === 8 && db.get('clientes', 9) === null, 'db.reset() restaura o seed');
ok(JSON.parse(storage.getItem('apc_db')).clientes.length === 8, 'reset persistido');
ok(sandbox.DB.clientes.length === 8, 'window.DB segue válido após reset()');

/* "outra aba" recarrega a partir do storage */
const sandbox2 = { console, Date, JSON, Math, Number, String, Boolean, Object, Array, RegExp, Error, parseInt, parseFloat, isNaN, encodeURIComponent, localStorage: storage, document: sandbox.document, setTimeout, requestAnimationFrame: f => f() };
sandbox2.window = sandbox2; vm.createContext(sandbox2);
vm.runInContext(fs.readFileSync(path.join(APP, 'js/mock.js'), 'utf8'), sandbox2, { filename: 'mock2.js' });
ok(sandbox2.db.list('clientes').length === 8, 'nova sessão lê o mesmo localStorage');

console.log('\n== 2. auth.js (sessão + requirePerfil) ==');
carregar('js/auth.js');
const auth = sandbox.auth;
const locAntes = locationObj.href;
locationObj.href = 'file:///x/app/index.html';

let r = auth.login('errado', 'errado');
ok(r.ok === false && r.erro === 'Login ou senha inválidos.', 'login inválido → erro genérico');
ok(auth.getSession() === null, 'sem sessão após login inválido');

r = auth.login('joao.rec', '123456');
ok(r.ok === true && r.usuario.perfil === 'recepcionista', 'login recepcionista OK');
ok(JSON.parse(storage.getItem('apc_session')).login === 'joao.rec', 'sessão em apc_session');
ok(auth.getSession().nome === 'João Victor Peixoto Marques', 'getSession devolve sessão');

locationObj.href = 'file:///x/app/index.html';
ok(auth.requirePerfil('recepcionista') === true, 'requirePerfil(recepcionista) = true p/ recepcionista');
ok(auth.requirePerfil('coveiro') === false && locationObj.href.includes('tela=T02'), 'requirePerfil(coveiro) → redireciona p/ menu do perfil (T02)');
ok(auth.getSession() !== null, 'sessão mantida no redirect de perfil');

locationObj.href = 'file:///x/app/index.html';
auth.logout();
ok(auth.getSession() === null, 'logout remove a sessão');
ok(auth.requirePerfil('recepcionista') === false && locationObj.href.includes('tela=T01'), 'requirePerfil sem sessão → redireciona p/ T01');

r = auth.login('carlos.cov', '123456');
ok(r.ok && r.usuario.perfil === 'coveiro', 'login coveiro OK');
ok(auth.homeDoPerfil('coveiro') === 'T12', 'home do coveiro = T12');
locationObj.href = 'file:///x/app/index.html';
ok(auth.requirePerfil('recepcionista') === false && locationObj.href.includes('tela=T12'), 'coveiro em rota de recepcionista → T12');

console.log('\n== 3. ui.js (formatação, máscara, validação, tabela) ==');
carregar('js/ui.js');
const ui = sandbox.ui;

ok(ui.formatarData('2026-12-04') === '04/12/2026', 'formatarData data curta');
ok(ui.formatarData('2026-12-04T10:00', true) === '04/12/2026 10:00', 'formatarData com hora');
ok(ui.formatarData('') === '—' && ui.formatarData('xyz') === '—', 'formatarData inválido → —');
ok(ui.formatarValor(89.9).includes('89,90') && ui.formatarValor(89.9).includes('R$'), 'formatarValor BRL');
ok(ui.formatarValor(null) === '—', 'formatarValor nulo → —');

ok(ui.mascaraCPF('12345678900') === '123.456.789-00', 'mascaraCPF');
ok(ui.mascaraTelefone('94999990001') === '(94) 99999-0001', 'mascaraTelefone 9 dígitos');
ok(ui.mascaraTelefone('9433334444') === '(94) 3333-4444', 'mascaraTelefone 8 dígitos');

ok(ui.validarCPF('529.982.247-25') === true, 'CPF válido');
ok(ui.validarCPF('111.111.111-11') === false && ui.validarCPF('123') === false && ui.validarCPF('') === false, 'CPFs inválidos');
ok(ui.validarCPF('123.456.789-00') === false, 'CPF com DV errado é rejeitado (123.456.789-00) → valida de verdade');
ok(db.list('clientes').every(function (c) { return ui.validarCPF(c.cpf); }), 'CPFs do seed (8 clientes) têm DV válido — QA-001');

const tabela = ui.renderTabela(
  [{ chave: 'nome', titulo: 'Nome' }, { chave: 'status', titulo: 'Status', tipo: 'badge' }, { chave: 'data', titulo: 'Data', tipo: 'data' }, { chave: 'valor', titulo: 'Valor', tipo: 'valor' }],
  [{ id: 1, nome: 'Ana <b>', status: 'Ativo', data: '2026-12-01', valor: 10.5 }],
  [{ rotulo: 'Editar', classe: 'btn--outline', acao: 'editar' }, { rotulo: 'Ver', classe: 'btn--outline', tela: 'T10' }]
);
ok(tabela.includes('<table class="table"') && tabela.includes('badge badge--ok'), 'renderTabela monta table + badge');
ok(tabela.includes('Ana &lt;b&gt;'), 'renderTabela escapeia HTML');
ok(tabela.includes('01/12/2026') && tabela.includes('R$'), 'renderTabela formata data/valor');
ok(tabela.includes('data-acao="editar"') && tabela.includes('?tela=T10'), 'renderTabela ações botão/âncora');
ok(ui.renderTabela([{ chave: 'n', titulo: 'N' }], []).includes('Nenhum registro encontrado.'), 'renderTabela vazio');

ok(ui.escapeHTML('<img src=x>') === '&lt;img src=x&gt;', 'escapeHTML');
ok(ui.iniciais('João Victor Peixoto Marques') === 'JM', 'iniciais avatar');
ok(ui.badge('Em atraso').includes('badge--warn') && ui.badge('Quitado').includes('badge--ok') && ui.badge('Desconhecido').includes('badge--muted'), 'badge mapeia status');

/* validarCampo exige DOM real — coberto no teste de página (jsdom/navegador) */

console.log(falhas === 0 ? '\n=== SMOKE: 0 falha ===' : '\n=== SMOKE: ' + falhas + ' FALHA(S) ===');
process.exit(falhas === 0 ? 0 : 1);

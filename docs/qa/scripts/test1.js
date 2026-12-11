/* QA funcional — Arrasta Para Cima (caixa preta) */
const { chromium } = require('playwright');

const BASE = 'http://localhost:8137/app/index.html';
const R = [];
function ok(id, pass, ev) { R.push({ id, res: pass ? 'PASS' : 'FAIL', ev: String(ev).slice(0, 300) }); }

async function db(page) {
  return page.evaluate(() => JSON.parse(localStorage.getItem('apc_db') || 'null'));
}
async function tela(page, t) {
  await page.goto(BASE + '?tela=' + t, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(500);
}
async function login(page, u, p) {
  await page.goto(BASE, { waitUntil: 'domcontentloaded' });
  await page.fill('#login-usuario', u);
  await page.fill('#login-senha', p);
  await Promise.all([page.waitForNavigation({ waitUntil: 'domcontentloaded' }).catch(() => null), page.click('#btn-entrar')]);
  await page.waitForTimeout(500);
}

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await ctx.newPage();
  const consoleErrs = [];
  page.on('console', m => { if (m.type() === 'error') consoleErrs.push(m.text()); });
  page.on('pageerror', e => consoleErrs.push('PAGEERROR: ' + e.message));
  page.on('response', r => { if (r.status() >= 400) consoleErrs.push('HTTP' + r.status() + ' ' + r.url()); });

  /* ---------- RNF01 / RF01 · login ---------- */
  await page.goto(BASE, { waitUntil: 'domcontentloaded' });
  await page.fill('#login-usuario', 'joao.rec');
  await page.fill('#login-senha', 'senhaerrada');
  await page.click('#btn-entrar');
  await page.waitForTimeout(300);
  const e1 = await page.textContent('#login-erro');
  await page.fill('#login-usuario', 'naoexiste');
  await page.fill('#login-senha', '123456');
  await page.click('#btn-entrar');
  await page.waitForTimeout(300);
  const e2 = await page.textContent('#login-erro');
  ok('RNF01-1', e1.trim() === 'Login ou senha inválidos.' && e1.trim() === e2.trim(),
    `senha errada => "${e1.trim()}" | usuário inexistente => "${e2.trim()}" (mesma msg genérica)`);

  await page.fill('#login-usuario', '');
  await page.fill('#login-senha', '');
  await page.click('#btn-entrar');
  await page.waitForTimeout(200);
  const e3 = await page.textContent('#login-erro');
  ok('RNF01-2', e3.includes('Informe login e senha'), `vazio => "${e3.trim()}"`);

  await login(page, 'joao.rec', '123456');
  ok('RF01-1', page.url().includes('tela=T02'), 'login válido redireciona p/ T02 · url=' + page.url().split('/').pop());

  /* ---------- bloqueio de perfil ---------- */
  await tela(page, 'T08');
  let url = page.url();
  ok('RNF01-3', /tela=T08/.test(url), 'recepcionista em T08 liberado · ' + url.split('?')[1]);

  await ctx.clearCookies();
  await page.evaluate(() => localStorage.clear());
  await login(page, 'carlos.cov', '123456');
  ok('RF01-2', page.url().includes('tela=T12'), 'login Coveiro → T12 · ' + page.url().split('/').pop());
  await tela(page, 'T08');
  url = page.url();
  ok('RNF01-4', /tela=T12/.test(url), 'coveiro → T08 redireciona p/ T12 · ' + url.split('?')[1]);
  await tela(page, 'T03');
  url = page.url();
  ok('RNF01-5', /tela=T12/.test(url), 'coveiro → T03 redireciona p/ T12 · ' + url.split('?')[1]);

  /* sem sessão */
  await page.evaluate(() => localStorage.clear());
  await tela(page, 'T13');
  url = page.url();
  ok('RNF01-6', /tela=T01$|T01$/.test(url) || /tela=T01/.test(url), 'sem sessão → T01 · ' + url.split('/').pop());

  /* ---------- CRUD T08 (RF07) ---------- */
  await login(page, 'joao.rec', '123456');
  await tela(page, 'T08');
  await page.waitForSelector('#t08-lista table');
  const antes = (await db(page)).clientes.length;

  await page.click('#t08-novo');
  await page.waitForSelector('#t08-form');
  await page.fill('#t08-nome', 'Cliente QA Teste');
  await page.fill('#t08-cpf', '52998224725');
  await page.fill('#t08-tel', '94999990000');
  await page.fill('#t08-end', 'Rua QA, 123 - Centro');
  await page.click('.modal__foot .btn--primary');
  await page.waitForTimeout(400);
  let d = await db(page);
  const criado = d.clientes.find(c => c.nome === 'Cliente QA Teste');
  ok('RF07-1', !!criado && d.clientes.length === antes + 1,
    `criar: ${d.clientes.length - antes} registro(s) novo(s), id=${criado && criado.id}, cpf=${criado && criado.cpf}`);

  /* editar */
  const idNovo = criado.id;
  await page.click(`#t08-lista button[data-acao="editar"][data-id="${idNovo}"]`);
  await page.waitForSelector('#t08-form');
  await page.fill('#t08-nome', 'Cliente QA Editado');
  await page.click('.modal__foot .btn--primary');
  await page.waitForTimeout(400);
  d = await db(page);
  const editado = d.clientes.find(c => c.id === idNovo);
  ok('RF07-2', editado.nome === 'Cliente QA Editado', `editar: nome="${editado.nome}"`);

  /* inativar (mantém registro) */
  await page.click(`#t08-lista button[data-acao="inativar"][data-id="${idNovo}"]`);
  await page.waitForSelector('.modal-backdrop');
  await page.click('.modal__foot .btn--danger');
  await page.waitForTimeout(400);
  d = await db(page);
  const inat = d.clientes.find(c => c.id === idNovo);
  const totalAposInativar = d.clientes.length;
  const rowInativo = await page.locator('#t08-lista tr', { hasText: 'Cliente QA Editado' }).count();
  ok('RF07-3', inat && inat.ativo === false && totalAposInativar === antes + 1 && rowInativo > 0,
    `inativar: ativo=${inat && inat.ativo}, total=${totalAposInativar} (antes ${antes + 1}), registro visível na tabela=${rowInativo > 0}`);

  /* reativar */
  await page.click(`#t08-lista button[data-acao="reativar"][data-id="${idNovo}"]`);
  await page.waitForTimeout(400);
  d = await db(page);
  const reat = d.clientes.find(c => c.id === idNovo);
  ok('RF07-4', reat.ativo === true, `reativar: ativo=${reat.ativo}`);

  /* busca / empty state */
  await page.fill('#t08-busca', 'zzzqqq');
  await page.waitForTimeout(300);
  const empty = await page.locator('#t08-lista .empty').count();
  ok('ESTADO-1', empty > 0, 'busca sem resultado exibe estado vazio (.empty)=' + (empty > 0));

  /* ---------- validações de formulário ---------- */
  // T08: CPF 'abc' (mascara remove → vazio)
  await page.fill('#t08-busca', '');
  await page.click('#t08-novo');
  await page.waitForSelector('#t08-form');
  await page.fill('#t08-nome', 'Teste Abc');
  await page.fill('#t08-cpf', 'abc');
  await page.fill('#t08-tel', '94999990001');
  await page.fill('#t08-end', 'Rua X, 1');
  await page.click('.modal__foot .btn--primary');
  await page.waitForTimeout(300);
  const errCpfAbc = await page.locator('#t08-form .err-msg').first().textContent().catch(() => null);
  const modalAberta = await page.locator('#t08-form').count();
  d = await db(page);
  const gravouAbc = d.clientes.some(c => c.nome === 'Teste Abc');
  ok('VAL-1', modalAberta > 0 && !gravouAbc, `T08 CPF "abc" → bloqueado=${modalAberta > 0}, gravação=${gravouAbc}, msg="${(errCpfAbc || '').trim()}"`);

  // T08: CPF dígitos repetidos 111.111.111-11
  await page.fill('#t08-cpf', '11111111111');
  await page.click('.modal__foot .btn--primary');
  await page.waitForTimeout(400);
  d = await db(page);
  const gravouRep = d.clientes.find(c => c.nome === 'Teste Abc');
  ok('VAL-2', !gravouRep, `T08 CPF repetido 111.111.111-11 → grava=${!!gravouRep} (esperado bloquear); comportamento atual: só conta 11 dígitos (T08.html:153)`);

  if (gravouRep) {
    // limpar registro de teste
    await db(page);
    await page.evaluate((id) => { window.db.inativar('clientes', id); }, gravouRep.id);
  }
  await page.locator('.modal__close').first().click({ timeout: 2000 }).catch(() => {});

  // T03: CPF repetido → validação completa (ui.validarCPF)
  await tela(page, 'T03');
  await page.waitForTimeout(400);
  await page.click('#form-t03 button[type="submit"]');
  await page.waitForTimeout(300);
  const nAntes3 = (await db(page)).obitos.length;
  ok('VAL-3', await page.locator('#form-t03 .err-msg').count() > 0,
    'T03 submit vazio bloqueado, erros=' + await page.locator('#form-t03 .err-msg').count() + ', óbitos gravados=' + ((await db(page)).obitos.length - nAntes3));

  await page.fill('#t03-nome', 'Falecido QA');
  await page.fill('#t03-cpf', '11111111111');
  await page.fill('#t03-data', '2026-12-01');
  await page.fill('#t03-idade', '70');
  await page.fill('#t03-crm', 'CRM-PA 99999');
  await page.click('#form-t03 button[type="submit"]');
  await page.waitForTimeout(400);
  d = await db(page);
  const obitoRep = d.obitos.some(o => o.nomeFalecido === 'Falecido QA');
  const errT03 = await page.locator('#form-t03 .err-msg').first().textContent().catch(() => null);
  ok('VAL-4', !obitoRep, `T03 CPF repetido → grava=${obitoRep} (ui.validarCPF rejeita DV repetido), msg="${(errT03 || '').trim()}"`);

  /* ---------- RF02–RF06 · submits gravam ---------- */
  await page.fill('#t03-nome', 'Falecido QA');
  await page.fill('#t03-cpf', '52998224725');
  await page.fill('#t03-data', '2026-12-01');
  await page.fill('#t03-idade', '70');
  await page.fill('#t03-crm', 'CRM-PA 99999');
  await page.click('#form-t03 button[type="submit"]');
  await page.waitForTimeout(500);
  d = await db(page);
  const ob1 = d.obitos[d.obitos.length - 1];
  ok('RF02-1', ob1 && ob1.nomeFalecido === 'Falecido QA' && ob1.crmMedicoLegista === 'CRM-PA 99999',
    `RF02: óbito id=${ob1 && ob1.id} gravado (${d.obitos.length} total)`);
  // fechar modal de próximos passos
  await page.locator('.modal__close').first().click({ timeout: 2000 }).catch(() => {});
  await page.waitForTimeout(200);

  const obitoId = ob1.id;

  await tela(page, 'T04');
  await page.waitForTimeout(400);
  await page.selectOption('#t04-obito', String(obitoId));
  await page.fill('#t04-data', '2026-12-20');
  await page.fill('#t04-horario', '19:30');
  await page.selectOption('#t04-local', 'Funerária');
  await page.fill('#t04-endereco', 'Rua QA Velório, 10');
  await page.click('#t04-salvar');
  await page.waitForTimeout(500);
  d = await db(page);
  const v1 = d.velorios[d.velorios.length - 1];
  ok('RF03-1', v1 && v1.endereco === 'Rua QA Velório, 10' && v1.obitoId === obitoId, `RF03: velório id=${v1 && v1.id} gravado (${d.velorios.length} total)`);

  await tela(page, 'T05');
  await page.waitForTimeout(400);
  await page.selectOption('#t05-obito', String(obitoId));
  await page.fill('#t05-origem', 'Hospital QA');
  await page.fill('#t05-destino', 'Funerária Santa Luzia');
  await page.fill('#t05-dataHora', '2026-12-20T21:00');
  await page.fill('#t05-veiculo', 'Van QA 01 (QAA-1B23)');
  await page.click('#t05-salvar');
  await page.waitForTimeout(500);
  d = await db(page);
  const t1 = d.transportes[d.transportes.length - 1];
  ok('RF04-1', t1 && t1.origem === 'Hospital QA' && t1.obitoId === obitoId, `RF04: transporte id=${t1 && t1.id} gravado (${d.transportes.length} total)`);

  await tela(page, 'T06');
  await page.waitForTimeout(400);
  await page.selectOption('#t06-obito', String(obitoId));
  await page.selectOption('#t06-tipo', { index: 1 }).catch(() => {});
  await page.fill('#t06-dataHora', '2026-12-20T08:00');
  await page.fill('#t06-responsavel', 'Equipe QA');
  await page.fill('#t06-obs', 'Observação QA de teste.');
  await page.click('#t06-salvar');
  await page.waitForTimeout(500);
  d = await db(page);
  const p1 = d.preparacoes[d.preparacoes.length - 1];
  ok('RF05-1', p1 && p1.responsavel === 'Equipe QA' && p1.obitoId === obitoId, `RF05: preparação id=${p1 && p1.id} gravada (${d.preparacoes.length} total)`);

  await tela(page, 'T07');
  await page.waitForTimeout(500);
  await page.selectOption('#t07-obito', String(obitoId));
  await page.selectOption('#t07-tipo', 'Cremação');
  await page.selectOption('#t07-status', 'Agendado');
  await page.fill('#t07-dataHora', '2026-12-25T14:00');
  await page.click('#t07-salvar');
  await page.waitForTimeout(500);
  d = await db(page);
  const pr1 = d.procedimentos[d.procedimentos.length - 1];
  ok('RF06-1', pr1 && pr1.tipo === 'Cremação' && pr1.obitoId === obitoId, `RF06: procedimento id=${pr1 && pr1.id} gravado (${d.procedimentos.length} total)`);
  await page.locator('.modal__close').first().click({ timeout: 2000 }).catch(() => {});

  /* ---------- RF08 · T09 plano ---------- */
  await tela(page, 'T09');
  await page.waitForTimeout(500);
  const nPlanos = (await db(page)).planos.length;
  await page.click('#t09-novo');
  await page.waitForSelector('#t09-form');
  await page.fill('#t09-nome', 'Plano QA');
  await page.fill('#t09-desc', 'Descrição QA');
  await page.fill('#t09-valor', '99,90');
  await page.fill('#t09-serv', 'Sepultamento, transporte');
  await page.click('.modal__foot .btn--primary');
  await page.waitForTimeout(400);
  d = await db(page);
  const plano = d.planos.find(p => p.nome === 'Plano QA');
  ok('RF08-1', !!plano && d.planos.length === nPlanos + 1, `RF08: plano id=${plano && plano.id}, valor=${plano && plano.valorMensal} (${d.planos.length} total)`);

  /* ---------- RF09 · T10 contrato ---------- */
  await tela(page, 'T10');
  await page.waitForTimeout(500);
  const nCtr = (await db(page)).contratos.length;
  await page.click('#t10-novo');
  await page.waitForSelector('#t10-form');
  await page.fill('#t10-num', 'CTR-2026-0099');
  await page.fill('#t10-data', '2026-12-11');
  await page.selectOption('#t10-form [name="clienteId"]', { index: 1 });
  await page.selectOption('#t10-form [name="planoId"]', { index: 1 });
  await page.selectOption('#t10-form [name="status"]', 'Ativo').catch(() => {});
  await page.fill('#t10-valor', '1200,00');
  await page.click('.modal__foot .btn--primary');
  await page.waitForTimeout(400);
  d = await db(page);
  const ctr = d.contratos.find(c => c.numero === 'CTR-2026-0099');
  ok('RF09-1', !!ctr && d.contratos.length === nCtr + 1, `RF09: contrato id=${ctr && ctr.id}, cliente=${ctr && ctr.clienteId}, plano=${ctr && ctr.planoId} (${d.contratos.length} total)`);

  /* ---------- RF10 · T11 pagamento ---------- */
  await tela(page, 'T11');
  await page.waitForTimeout(500);
  const nPg = (await db(page)).pagamentos.length;
  await page.click('#t11-novo');
  await page.waitForSelector('#t11-form');
  await page.fill('#t11-data', '2026-12-11');
  await page.fill('#t11-valor', '100,00');
  await page.selectOption('#t11-forma', 'Pix');
  await page.selectOption('#t11-status', 'Quitado');
  await page.selectOption('#t11-form [name="contratoId"]', { index: 1 });
  await page.click('.modal__foot .btn--primary');
  await page.waitForTimeout(400);
  d = await db(page);
  const pg = d.pagamentos[d.pagamentos.length - 1];
  ok('RF10-1', !!pg && d.pagamentos.length === nPg + 1 && pg.valor === 100, `RF10: pagamento id=${pg && pg.id}, valor=${pg && pg.valor} (${d.pagamentos.length} total)`);

  /* ---------- RF11 · T13 reservar cova ---------- */
  await page.evaluate(() => localStorage.removeItem('apc_session'));
  await login(page, 'carlos.cov', '123456');
  await tela(page, 'T13');
  await page.waitForSelector('#t13-tabela table, #t13-tabela .empty');
  await page.waitForTimeout(300);
  const covasAntes = (await db(page)).covas.filter(c => c.disponivel === true).length;
  const linhas13 = await page.locator('#t13-tabela tbody tr').count();
  ok('RF11-1', linhas13 === covasAntes && linhas13 > 0, `RF11: linhas=${linhas13}, covas disponíveis no banco=${covasAntes}`);
  const idCova = await page.locator('#t13-tabela tbody tr').first().getAttribute('data-id').catch(() => null);
  const idCova2 = await page.locator('#t13-tabela tbody tr [data-acao="reservar"]').first().getAttribute('data-id');
  await page.click(`#t13-tabela [data-acao="reservar"][data-id="${idCova2}"]`);
  await page.waitForSelector('.modal-backdrop');
  await page.click('.modal__foot .btn--danger');
  await page.waitForTimeout(400);
  d = await db(page);
  const cova = d.covas.find(c => String(c.id) === String(idCova2));
  const linhasDepois = await page.locator('#t13-tabela tbody tr').count();
  ok('RF11-2', cova.disponivel === false && linhasDepois === linhas13 - 1,
    `RF11: reservar cova id=${idCova2} → disponivel=${cova.disponivel}; linhas ${linhas13}→${linhasDepois}`);

  /* ---------- RF12 · T14 entrada de túmulo ---------- */
  try {
  await tela(page, 'T14');
  await page.waitForTimeout(500);
  const nTum = (await db(page)).tumulos.length;
  await page.fill('#t14-codigo', 'C-05-12');
  await page.fill('#t14-data', '2026-12-11');
  await page.selectOption('#t14-status', { index: 1 }).catch(() => {});
  await page.selectOption('#t14-obito', { index: 1 }).catch(() => {});
  await page.selectOption('#t14-cova', { index: 1 }).catch(() => {});
  await page.click('#t14-form button[type="submit"]');
  await page.waitForTimeout(500);
  d = await db(page);
  const tum = d.tumulos[d.tumulos.length - 1];
  ok('RF12-1', d.tumulos.length === nTum + 1 && tum.codigoLocalizacao === 'C-05-12',
    `RF12: túmulo id=${tum && tum.id}, codigo=${tum && tum.codigoLocalizacao}, covaId=${tum && tum.covaId} (${d.tumulos.length} total)`);
  } catch (e) { ok('RF12-1', false, 'erro no fluxo T14: ' + e.message.split('\n')[0]); }

  /* ---------- RF13 · T15 pesquisa ---------- */
  await tela(page, 'T15');
  await page.waitForTimeout(500);
  await page.fill('#t15-q', 'Sebastião');
  await page.click('#t15-busca button[type="submit"]');
  await page.waitForTimeout(500);
  const r15 = await page.locator('#t15-resultado, #t15-tabela, .table-wrap, .empty').count();
  const texto15 = await page.locator('main').innerText();
  await page.fill('#t15-q', 'ZZZQQQ');
  await page.click('#t15-busca button[type="submit"]');
  await page.waitForTimeout(500);
  const texto15b = await page.locator('main').innerText();
  ok('RF13-1', /Sebastião/.test(texto15) && /n[ãa]o|Nenhum|nenhum/i.test(texto15b),
    `RF13: busca "Sebastião" encontrou=${/Sebastião/.test(texto15)}; busca "ZZZQQQ" → estado vazio=${/n[ãa]o|nenhum/i.test(texto15b)}`);

  /* ---------- RF14 · T16 manutenção ---------- */
  try {
  await tela(page, 'T16');
  await page.waitForTimeout(500);
  const nMan = (await db(page)).manutencoes.length;
  await page.fill('#t16-data', '2026-12-11');
  await page.selectOption('#t16-tipo', { index: 1 }).catch(() => {});
  await page.fill('#t16-descricao', 'Manutenção QA de teste.');
  await page.selectOption('#t16-local', { index: 1 }).catch(() => {});
  await page.click('#t16-form button[type="submit"]');
  await page.waitForTimeout(500);
  d = await db(page);
  const man = d.manutencoes[d.manutencoes.length - 1];
  ok('RF14-1', d.manutencoes.length === nMan + 1 && man.descricao === 'Manutenção QA de teste.',
    `RF14: manutenção id=${man && man.id} gravada (${d.manutencoes.length} total)`);
  } catch (e) { ok('RF14-1', false, 'erro no fluxo T16: ' + e.message.split('\n')[0]); }

  /* ---------- RF15 · T17 elegibilidade ---------- */
  await tela(page, 'T17');
  await page.waitForTimeout(500);
  const nEx = (await db(page)).exumacoes.length;
  // túmulo ineligível (entrada 2026-12-04, id 1)
  await page.selectOption('#t17-tumulo', '1');
  await page.waitForTimeout(200);
  const painel1 = await page.locator('#t17-eleg-msg').innerText().catch(() => '');
  await page.fill('#t17-data', '2027-02-01');
  await page.selectOption('#t17-status', 'Agendada');
  await page.fill('#t17-motivo', 'Motivo QA de teste de bloqueio.');
  await page.click('#t17-salvar');
  await page.waitForTimeout(400);
  d = await db(page);
  const exBloq = d.exumacoes.length;
  const toastBloq = await page.locator('.toast').last().innerText().catch(() => '');
  ok('RF15-1', exBloq === nEx && /bloqueada|bloqueado|não elegível|Não elegível/i.test(toastBloq + painel1),
    `RF15: túmulo 1 (entrada 04/12/2026) → gravação bloqueada=${exBloq === nEx}; painel="${painel1.trim().slice(0, 120)}"; toast="${toastBloq.trim().slice(0, 80)}"`);

  // túmulo já exumado (id 6, status Exumado)
  await page.selectOption('#t17-tumulo', '6');
  await page.waitForTimeout(200);
  const painel6 = await page.locator('#t17-eleg-msg').innerText().catch(() => '');
  ok('RF15-2', /exumado/i.test(painel6), `RF15: túmulo 6 (Exumado) → "${painel6.trim().slice(0, 120)}"`);

  // túmulo elegível (injetado: entrada 2018) → grava
  await page.evaluate(() => {
    const dbRaw = JSON.parse(localStorage.getItem('apc_db'));
    dbRaw.tumulos.push({ id: 99, codigoLocalizacao: 'QA-01-99', dataEntrada: '2018-01-10', status: 'Ocupado', covaId: null, obitoId: null });
    localStorage.setItem('apc_db', JSON.stringify(dbRaw));
  });
  await tela(page, 'T17');
  await page.waitForTimeout(500);
  await page.selectOption('#t17-tumulo', '99');
  await page.waitForTimeout(200);
  const painel99 = await page.locator('#t17-eleg-msg').innerText().catch(() => '');
  await page.fill('#t17-data', '2027-03-01');
  await page.selectOption('#t17-status', 'Agendada');
  await page.fill('#t17-motivo', 'Motivo QA elegível.');
  await page.click('#t17-salvar');
  await page.waitForTimeout(400);
  d = await db(page);
  const exNova = d.exumacoes[d.exumacoes.length - 1];
  ok('RF15-3', d.exumacoes.length === nEx + 1 && exNova.tumuloId === 99,
    `RF15: túmulo elegível (entrada 10/01/2018) → "${painel99.trim().slice(0, 90)}"; gravou id=${exNova && exNova.id}`);

  /* ---------- persistência após reload ---------- */
  await tela(page, 'T17');
  await page.waitForTimeout(400);
  const nExReload = (await db(page)).exumacoes.length;
  ok('PERSIST-1', nExReload === nEx + 1, `reload mantém exumações: ${nExReload} (esperado ${nEx + 1})`);

  /* ---------- logout ---------- */
  await page.click('#btn-sair');
  await page.waitForTimeout(500);
  const urlSair = page.url();
  const verLogin = await page.locator('#view-login').isVisible();
  ok('LOGOUT-1', /tela=T01/.test(urlSair) && verLogin, `logout → ${urlSair.split('/').pop()}, login visível=${verLogin}`);
  await tela(page, 'T13');
  ok('LOGOUT-2', /tela=T01/.test(page.url()), 'pós-logout acesso direto a T13 → T01 · ' + page.url().split('/').pop());

  /* ---------- links / navegação sem 404 ---------- */
  const telas = ['T01','T02','T03','T04','T05','T06','T07','T08','T09','T10','T11','T12','T13','T14','T15','T16','T17'];
  const fetchFalhas = [];
  for (const t of telas) {
    const res = await page.request.get('http://localhost:8137/app/telas/' + t + '.html');
    if (!res.status() === 200) fetchFalhas.push(t);
    if (res.status() !== 200) fetchFalhas.push(t + ':' + res.status());
  }
  ok('NAV-1', fetchFalhas.length === 0, 'fetch das 17 telas/Txx.html → ' + (fetchFalhas.length ? 'falhas ' + fetchFalhas.join(',') : 'todas HTTP 200'));

  // links internos em todas as telas autenticadas
  await login(page, 'joao.rec', '123456');
  const alvosRuins = [];
  const alvosVistos = new Set();
  for (const t of telas.slice(1, 11)) {
    await tela(page, t);
    const hrefs = await page.$$eval('a[href]', els => els.map(e => e.getAttribute('href')));
    for (const h of hrefs) {
      const m = /tela=([A-Za-z0-9]+)/.exec(h || '');
      if (m) { alvosVistos.add(m[1].toUpperCase()); if (!telas.includes(m[1].toUpperCase())) alvosRuins.push(t + '→' + h); }
      else if (h && !h.startsWith('#') && h.startsWith('?')) alvosRuins.push(t + '→' + h);
    }
  }
  await page.evaluate(() => localStorage.removeItem('apc_session'));
  await login(page, 'carlos.cov', '123456');
  for (const t of ['T12','T13','T14','T15','T16','T17']) {
    await tela(page, t);
    const hrefs = await page.$$eval('a[href]', els => els.map(e => e.getAttribute('href')));
    for (const h of hrefs) {
      const m = /tela=([A-Za-z0-9]+)/.exec(h || '');
      if (m) { alvosVistos.add(m[1].toUpperCase()); if (!telas.includes(m[1].toUpperCase())) alvosRuins.push(t + '→' + h); }
    }
  }
  ok('NAV-2', alvosRuins.length === 0, `links internos verificados: ${alvosVistos.size} telas distintas; inválidos=${alvosRuins.length ? alvosRuins.join(',') : 'nenhum'}`);

  /* ---------- erros de console ---------- */
  ok('NAV-3', consoleErrs.length === 0, consoleErrs.length ? consoleErrs.slice(0, 6).join(' | ') : 'nenhum erro de console/HTTP ≥400 durante toda a navegação');

  console.log(JSON.stringify(R, null, 1));
  await browser.close();
})().catch(e => { console.error('FATAL', e); process.exit(1); });

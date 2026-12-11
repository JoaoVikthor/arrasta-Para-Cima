/* QA complementar — operabilidade T02, T09–T11, T12, T13, T15 + redirecionamentos */
const { chromium } = require('playwright');
const BASE = 'http://localhost:8137/app/index.html';
const R = [];
function ok(id, pass, ev) { R.push({ id, res: pass ? 'PASS' : 'FAIL', ev: String(ev).slice(0, 350) }); }
async function db(p) { return p.evaluate(() => JSON.parse(localStorage.getItem('apc_db') || 'null')); }
async function tela(p, t) { await p.goto(BASE + '?tela=' + t, { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(600); }
async function login(p, u, s) {
  await p.goto(BASE, { waitUntil: 'domcontentloaded' });
  await p.fill('#login-usuario', u); await p.fill('#login-senha', s);
  await Promise.all([p.waitForNavigation({ waitUntil: 'domcontentloaded' }), p.click('#btn-entrar')]);
  await p.waitForTimeout(500);
}

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await ctx.newPage();

  await login(page, 'joao.rec', '123456');

  /* T02 dashboard */
  await tela(page, 'T02');
  const cards = await page.locator('#main .card, #main [class*="stat"]').count();
  const textoT02 = await page.locator('main').innerText();
  ok('T02-1', cards > 0 && /Dashboard|Recep/.test(textoT02), `T02 renderiza com ${cards} cards/blocos; menu lateral itens=${await page.locator('.sidebar__link').count()}`);

  /* recepcionista → T13 (perfil Coveiro) deve redirecionar */
  await tela(page, 'T13');
  ok('RNF01-7', /tela=T02/.test(page.url()), 'recepcionista → T13 redireciona p/ T02 · ' + page.url().split('?')[1]);

  /* T09 editar plano (RF08 = cadastrar E atualizar) */
  await tela(page, 'T09');
  const btnEditar09 = page.locator('#t09-lista [data-acao="editar"]').first();
  await btnEditar09.click();
  await page.waitForSelector('#t09-form');
  await page.fill('#t09-nome', 'Plano Santa Luzia – Padrão EDITADO');
  await page.fill('#t09-valor', '99,90');
  await page.click('.modal__foot .btn--primary');
  await page.waitForTimeout(400);
  let d = await db(page);
  const planoEd = d.planos.find(p => /EDITADO/.test(p.nome));
  ok('RF08-2', !!planoEd && planoEd.valorMensal === 99.9, `RF08 atualizar: id=${planoEd && planoEd.id}, nome="${planoEd && planoEd.nome}", valor=${planoEd && planoEd.valorMensal}`);

  /* T09 inativar/reativar plano */
  const nPlanosAntes = (await db(page)).planos.length;
  await page.locator('#t09-lista [data-acao="inativar"]').first().click();
  await page.waitForSelector('.modal-backdrop');
  await page.click('.modal__foot .btn--danger');
  await page.waitForTimeout(300);
  d = await db(page);
  const inatPlano = d.planos.find(p => p.ativo === false);
  ok('RF08-3', !!inatPlano && d.planos.length === nPlanosAntes, `RF08 inativar: id=${inatPlano && inatPlano.id} mantido no banco (total=${d.planos.length} = antes ${nPlanosAntes})`);

  /* T10 editar contrato (RF09) */
  await tela(page, 'T10');
  await page.locator('#t10-lista [data-acao="editar"]').first().click();
  await page.waitForSelector('#t10-form');
  await page.selectOption('#t10-form [name="status"]', 'Concluído').catch(() => {});
  await page.click('.modal__foot .btn--primary');
  await page.waitForTimeout(400);
  d = await db(page);
  const ctrConcl = d.contratos.find(c => c.status === 'Concluído');
  ok('RF09-2', !!ctrConcl, `RF09 atualizar: contrato id=${ctrConcl && ctrConcl.id} com status "Concluído"`);

  /* T10 busca */
  const temBusca10 = await page.locator('#t10-busca, #t10-lista').count();
  await tela(page, 'T10');
  const busca10 = await page.locator('input[type="search"]').count();
  ok('RF09-3', busca10 > 0, `T10 possui campo de busca/consulta: ${busca10 > 0}`);

  /* T11 consulta de situação (RF10) */
  await tela(page, 'T11');
  const statusTxt = await page.locator('main').innerText();
  ok('RF10-2', /Quitado|Pendente|Em atraso/i.test(statusTxt), 'T11 lista situação dos pagamentos (badges de status visíveis)');
  const busca11 = await page.locator('input[type="search"]').count();
  if (busca11) {
    await page.locator('input[type="search"]').first().fill('999999');
    await page.waitForTimeout(300);
    const vazio11 = await page.locator('.empty').count();
    ok('RF10-3', vazio11 > 0, `T11 busca sem resultado → estado vazio=${vazio11 > 0}`);
  } else {
    ok('RF10-3', false, 'T11 não possui campo de busca (consulta por lista/filtro)');
  }

  /* T08 busca por nome (RF07 consultar) */
  await tela(page, 'T08');
  await page.fill('#t08-busca', 'Ana Luiza');
  await page.waitForTimeout(300);
  const linhasBusca = await page.locator('#t08-lista tbody tr').count();
  ok('RF07-5', linhasBusca === 1, `T08 busca "Ana Luiza" → ${linhasBusca} linha(s)`);

  /* ---------- Coveiro ---------- */
  await page.evaluate(() => localStorage.removeItem('apc_session'));
  await login(page, 'carlos.cov', '123456');

  /* T12 menu 4 atalhos + encerrar sessão */
  await tela(page, 'T12');
  const linksT12 = await page.$$eval('#main a[href], .sidebar__link', els => els.map(e => e.getAttribute('href')));
  const atalhos = ['T13', 'T15', 'T16', 'T17'].filter(t => linksT12.some(h => h && h.includes('tela=' + t)));
  ok('T12-1', atalhos.length === 4, `T12 atalhos p/ T13/T15/T16/T17: ${atalhos.length}/4 · encerrar sessão=${linksT12.some(h => h === '#' || (h && h.includes('T12')))} · itens=${JSON.stringify(linksT12.slice(0, 8))}`);

  /* T13 filtros quadra/lote */
  await tela(page, 'T13');
  await page.selectOption('#t13-quadra', 'A');
  await page.waitForTimeout(300);
  const linhasQA = await page.locator('#t13-tabela tbody tr').count();
  const txtContagem = await page.locator('#t13-contagem').innerText();
  await page.selectOption('#t13-lote', '02').catch(() => {});
  await page.waitForTimeout(300);
  const linhasQL = await page.locator('#t13-tabela tbody tr').count();
  ok('RF11-3', linhasQA > 0 && linhasQL <= linhasQA, `T13 filtro quadra A → ${linhasQA} linhas ("${txtContagem.trim()}"); +lote 02 → ${linhasQL}`);

  /* T15 detalhes */
  await tela(page, 'T15');
  await page.click('#t15-busca button[type="submit"]');
  await page.waitForTimeout(500);
  await page.locator('#t15-resultados [data-acao="detalhe"]').first().click();
  await page.waitForTimeout(300);
  const det = await page.locator('#t15-detalhes').innerText();
  ok('RF13-2', /Detalhes/.test(det) && /Manuten/.test(det), `T15 detalhes exibidos (RF13): "${det.split('\n').slice(0, 3).join(' | ')}"`);

  /* T15 → T17 com parâmetro pré-selecionado */
  const linkEx = await page.locator('#t15-detalhes a[href*="T17"]').count();
  if (linkEx) {
    await page.click('#t15-detalhes a[href*="T17"]');
    await page.waitForTimeout(700);
    const sel = await page.$eval('#t17-tumulo', el => el.value);
    ok('NAV-4', sel !== '', `T15 → T17 pré-seleciona túmulo: #t17-tumulo="${sel}"`);
  } else ok('NAV-4', false, 'T15 sem link para T17');

  console.log(JSON.stringify(R, null, 1));
  await browser.close();
})().catch(e => { console.error('FATAL', e); process.exit(1); });

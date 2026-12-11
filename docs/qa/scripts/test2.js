/* QA estados + responsividade — Arrasta Para Cima */
const { chromium } = require('playwright');
const BASE = 'http://localhost:8137/app/index.html';
const R = [];
function ok(id, pass, ev) { R.push({ id, res: pass ? 'PASS' : 'FAIL', ev: String(ev).slice(0, 400) }); }

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await ctx.newPage();

  /* login recepcionista */
  await page.goto(BASE, { waitUntil: 'domcontentloaded' });
  await page.fill('#login-usuario', 'joao.rec');
  await page.fill('#login-senha', '123456');
  await Promise.all([page.waitForNavigation({ waitUntil: 'domcontentloaded' }), page.click('#btn-entrar')]);
  await page.waitForTimeout(400);

  /* ---------- ESTADO: loading (fetch atrasado) ---------- */
  await page.route('**/telas/T08.html', async route => {
    await new Promise(r => setTimeout(r, 900));
    try { await route.continue(); } catch (e) { /* já tratada */ }
  });
  await page.goto(BASE + '?tela=T08', { waitUntil: 'domcontentloaded' });
  let viuLoading = false;
  for (let i = 0; i < 40; i++) {
    if (await page.locator('#main .loading').count()) { viuLoading = true; break; }
    await page.waitForTimeout(50);
  }
  ok('EST-1', viuLoading, 'loading exibido enquanto fetch de T08 atrasa 900ms: ' + viuLoading);
  await page.unroute('**/telas/T08.html');
  await page.waitForTimeout(1200);

  /* ---------- ESTADO: error (fetch falha) ---------- */
  const toastsAntes = await page.locator('.toast').count();
  await page.route('**/telas/T03.html', route => route.abort('failed'));
  await page.goto(BASE + '?tela=T03', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(800);
  const toastErr = await page.locator('.toast').allInnerTexts();
  const temSkeleton = await page.locator('#main .screen-head').count();
  ok('EST-2', toastErr.some(t => /Falha ao carregar/.test(t)) && temSkeleton > 0,
    `fetch de T03 falha → toasts=${JSON.stringify(toastErr)}, skeleton/estrutura exibida=${temSkeleton > 0}`);
  await page.unroute('**/telas/T03.html');

  /* ---------- ESTADO: empty ---------- */
  await page.goto(BASE + '?tela=T08', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(700);
  await page.fill('#t08-busca', 'naoexiste999');
  await page.waitForTimeout(300);
  const emptyT08 = await page.locator('#t08-lista .empty').count();
  ok('EST-3', emptyT08 > 0, 'T08 busca sem resultado → .empty: ' + (emptyT08 > 0));

  /* empty em tela de tabela sem filtro (T09 com banco zerado) */
  await page.evaluate(() => { const d = JSON.parse(localStorage.getItem('apc_db')); d.planos = []; localStorage.setItem('apc_db', JSON.stringify(d)); });
  await page.goto(BASE + '?tela=T09', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(700);
  const emptyT09 = await page.locator('#t09-lista .empty').count();
  const msgT09 = emptyT09 ? await page.locator('#t09-lista .empty').innerText() : '';
  ok('EST-4', emptyT09 > 0, `T09 sem planos → .empty=${emptyT09 > 0} msg="${msgT09.trim()}"`);
  await page.evaluate(() => localStorage.removeItem('apc_db'));

  /* ---------- estadoErro do ui.js: exercitado em alguma tela? ---------- */
  const usoEstadoErro = [];
  const telas = ['T01','T02','T03','T04','T05','T06','T07','T08','T09','T10','T11','T12','T13','T14','T15','T16','T17'];
  for (const t of telas) {
    const res = await page.request.get('http://localhost:8137/app/telas/' + t + '.html');
    const txt = await res.text();
    if (/estadoErro|estadoVazio\(/.test(txt)) usoEstadoErro.push(t);
  }
  ok('EST-5', true, `ui.estadoErro/estadoVazio chamados diretamente em telas: ${usoEstadoErro.length ? usoEstadoErro.join(',') : 'nenhuma (apenas .empty via renderTabela e toast de falha no roteador)'}`);

  /* ---------- responsividade ---------- */
  const larguras = [480, 768, 1024, 1200];
  const telasResp = ['T01', 'T02', 'T08', 'T10', 'T13', 'T17'];
  const problemas = [];
  const detalhes = [];
  for (const w of larguras) {
    await page.setViewportSize({ width: w, height: 900 });
    for (const t of telasResp) {
      await page.goto(BASE + '?tela=' + t, { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(700);
      const m = await page.evaluate(() => ({
        sw: document.documentElement.scrollWidth,
        bw: document.body.scrollWidth,
        iw: window.innerWidth
      }));
      const overflow = Math.max(m.sw, m.bw) > m.iw + 1;
      detalhes.push(`${w}px/${t}: scrollW=${Math.max(m.sw, m.bw)} vs inner=${m.iw}${overflow ? ' OVERFLOW' : ''}`);
      if (overflow) problemas.push(`${w}px ${t} (scrollW=${Math.max(m.sw, m.bw)} > ${m.iw})`);
      if (w === 480) await page.screenshot({ path: `/tmp/opencode/qa/${t}-480.png`, fullPage: false });
    }
  }
  ok('RESP-1', problemas.length === 0, problemas.length ? 'overflow horizontal: ' + problemas.join(' | ') : `sem overflow horizontal em ${larguras.length} breakpoints × ${telasResp.length} telas`);

  /* login (T01) em 480 */
  await page.setViewportSize({ width: 480, height: 900 });
  await page.goto(BASE, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(300);
  const mLogin = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
  ok('RESP-2', mLogin.sw <= mLogin.iw + 1, `T01 login 480px: scrollW=${mLogin.sw} inner=${mLogin.iw}`);

  /* ---------- acessibilidade básica / foco ---------- */
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.evaluate(() => localStorage.removeItem('apc_session'));
  await page.goto(BASE, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(400);
  const foco0 = await page.evaluate(() => { const a = document.activeElement; return a ? (a.id || a.tagName) : 'nenhum'; });
  await page.keyboard.press('Tab');
  const foco1 = await page.evaluate(() => { const a = document.activeElement; return a ? (a.id || a.tagName) : 'nenhum'; });
  await page.keyboard.press('Tab');
  const foco2 = await page.evaluate(() => { const a = document.activeElement; return a ? (a.id || a.tagName) : 'nenhum'; });
  ok('A11Y-1', /login-usuario/.test(foco0) && /login-senha/.test(foco1) && /btn-entrar|BUTTON/.test(foco2),
    `T01 sem sessão: foco automático=${foco0} → Tab → ${foco1} → Tab → ${foco2}`);

  const semLabel = await page.evaluate(() => {
    const inputs = Array.from(document.querySelectorAll('input, select, textarea'));
    return inputs.filter(i => !i.getAttribute('aria-label') && !document.querySelector(`label[for="${i.id}"]`)).map(i => i.id || i.name || i.type);
  });
  ok('A11Y-2', semLabel.length === 0, `inputs sem label associado no T01: ${semLabel.length ? semLabel.join(',') : 'nenhum'}`);

  console.log(JSON.stringify(R, null, 1));
  await browser.close();
})().catch(e => { console.error('FATAL', e); process.exit(1); });

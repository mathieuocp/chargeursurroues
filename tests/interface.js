// Test de l'interface (Playwright) : la formation démarre sans erreur, chaque section s'affiche, chaque quiz
// démarre, la vérification journalière se valide, et les panneaux de la vue 3D ne se chevauchent pas.
// Écrans : bureau (1920×1080, 1366×768), téléviseur (2560×1440 et 3840×2160) et iPad (1024×768, 768×1024).
// Usage : npm test   (Playwright requis : npm i --no-save playwright)
// Les captures d'écran vont dans tests/captures/ (ignoré par git).
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const URL = 'file://' + path.join(ROOT, 'index.html');
const OUT = path.join(__dirname, 'captures');
const ALL = [[1920, 1080], [1366, 768], [2560, 1440], [3840, 2160], [1024, 768, true], [768, 1024, true]];
// serveur GitHub (rendu 3D logiciel, lent) : un écran de bureau, le téléviseur 4K et l'iPad portrait
const SIZES = process.env.CI ? ALL.filter(([w, h]) => [1920, 3840, 768].includes(w)) : ALL;
fs.mkdirSync(OUT, { recursive: true });

let fails = 0;
const fail = (m) => { fails++; console.error('✖ ' + m); };
const ok = (m) => console.log('✔ ' + m);

// rectangles visibles des éléments donnés ; signale chaque paire qui se chevauche
async function overlaps(p, sels) {
  return p.evaluate((sels) => {
    const r = sels.map((s) => [s, document.querySelector(s)]).filter(([, e]) => e && getComputedStyle(e).display !== 'none' && getComputedStyle(e).visibility !== 'hidden')
      .map(([s, e]) => [s, e.getBoundingClientRect()]).filter(([, b]) => b.width > 0 && b.height > 0);
    const out = [];
    for (let i = 0; i < r.length; i++) for (let j = i + 1; j < r.length; j++) {
      const [a, A] = r[i], [b, B] = r[j];
      const w = Math.min(A.right, B.right) - Math.max(A.left, B.left), h = Math.min(A.bottom, B.bottom) - Math.max(A.top, B.top);
      if (w > 2 && h > 2) out.push(`${a} / ${b}`);
    }
    return out;
  }, sels);
}
// éléments qui dépassent de l'écran à l'horizontale (hors conteneurs qui défilent)
async function wide(p) {
  return p.evaluate(() => {
    const W = innerWidth, out = [];
    for (const el of document.querySelectorAll('body *')) {
      if (!el.offsetParent && getComputedStyle(el).position !== 'fixed') continue;
      const r = el.getBoundingClientRect();
      if (r.width < 4 || r.height < 4 || (r.right <= W + 2 && r.left >= -2)) continue;
      let q = el.parentElement, clipped = false;
      while (q) { const cs = getComputedStyle(q); if (/(auto|scroll|hidden)/.test(cs.overflowX) && q.scrollWidth > q.clientWidth + 2) { clipped = true; break; } q = q.parentElement; }
      if (!clipped) out.push(el.id ? '#' + el.id : el.tagName + '.' + String(el.className).split(' ')[0]);
    }
    return [...new Set(out)].slice(0, 5);
  });
}

(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader'] });
  for (const [W, H, touch] of SIZES) {
    const c = await b.newContext({ viewport: { width: W, height: H }, hasTouch: !!touch, isMobile: false });
    const p = await c.newPage();
    const errs = [];
    p.on('pageerror', (e) => errs.push(e.message));
    p.on('console', (m) => { if (m.type() === 'error' && !/favicon|fonts\.g|ERR_FILE_NOT_FOUND|ERR_NAME|ERR_INTERNET|net::/.test(m.text())) errs.push(m.text()); });
    await p.goto(URL);
    await p.waitForFunction(() => window.app && window.app.mode, null, { timeout: 20000 });
    // rendu logiciel (serveur sans carte graphique) : sans ombres, pour des captures rapides
    await p.evaluate(() => { app.renderer.shadowMap.enabled = false; const r = app.render.bind(app); app.render = () => { if (app.mode === 'explore') r(); }; app.renderer.setPixelRatio(1); });
    p.setDefaultTimeout(120000);
    const tag = `${W}×${H}`;
    for (const t of ['home', 'theory', 'tech', 'stab', 'dash', 'synth', 'ex', 'help']) {
      await p.evaluate((t) => app.selectTab(t), t);
      await p.waitForTimeout(250);
      await p.screenshot({ path: path.join(OUT, `${tag}-${t}.png`) });
      const wd = await wide(p);
      if (wd.length) fail(`${tag} ${t} : dépasse de l'écran : ${wd.join(', ')}`);
    }
    // vignette des signaux
    await p.evaluate(() => { app.selectTab('tech'); const i = [...document.querySelectorAll('#tech .sec-thumb[data-slide]')].findIndex((b) => /^Signaux/.test(b.title)); app.showSlide('tech', i); });
    await p.waitForTimeout(200);
    await p.screenshot({ path: path.join(OUT, `${tag}-signaux.png`) });
    ok(`${tag} : sections affichées`);
    // vue 3D : catalogue ou plein écran ; les panneaux ne se chevauchent pas
    await p.evaluate(() => app.selectTab('discover'));
    await p.waitForTimeout(500);
    for (const i of [0, 4, 10]) {
      await p.evaluate((i) => app.explorer.select(i), i);
      await p.waitForTimeout(400);
      const cat = await p.evaluate(() => document.body.classList.contains('xp-catalog'));
      const ov = await overlaps(p, cat ? ['#xp-right', '#xp-sheet', '#xp-view', '#xp-foot'] : ['#xp-right', '#xp-moves']);
      if (ov.length) fail(`${tag} pièce ${i} : panneaux superposés : ${ov.join(', ')}`);
      if (cat) {
        const inView = await p.evaluate(() => { const m = document.querySelector('#xp-moves').getBoundingClientRect(), v = document.querySelector('#xp-view').getBoundingClientRect(); return m.left >= v.left - 1 && m.right <= v.right + 1 && m.top >= v.top - 1 && m.bottom <= v.bottom + 1; });
        if (!inView) fail(`${tag} : les commandes de mouvement sortent de la vue 3D`);
      }
    }
    await p.screenshot({ path: path.join(OUT, `${tag}-chargeur.png`) });
    // mouvements : maintenir « Lever » fait monter le bras
    const lift = await p.evaluate(async () => {
      const b0 = app.explorer.pose.lift; app.explorer.anim = null; app.explorer.hold = 'up';
      await new Promise((r) => setTimeout(r, 600)); app.explorer.hold = null; return app.explorer.pose.lift - b0;
    });
    if (!(lift > 0.02)) fail(`${tag} : le bouton Lever ne fait pas monter le bras`);
    // quiz des pièces
    await p.evaluate(() => app.explorer.startQuiz());
    await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(OUT, `${tag}-quiz-pieces.png`) });
    await p.evaluate(() => app.explorer.exit('home'));
    // chaque quiz démarre et se termine
    for (const k of ['theory', 'tech', 'signals', 'stab', 'dash', 'review']) {
      const r = await p.evaluate((k) => {
        app.startQuiz(k, 'synth');
        let n = 0;
        while (app.quiz.i < app.quiz.qs.length && n < 40) { document.querySelector('#quiz-body .quiz-a button').click(); document.querySelector('#qz-next').click(); n++; }
        return { n, done: !!document.querySelector('#qz-close'), mode: app.mode };
      }, k);
      if (!r.done || r.n < 3) fail(`${tag} quiz ${k} : ${JSON.stringify(r)}`);
    }
    await p.evaluate(() => { app.startQuiz('dash', 'dash'); });
    await p.screenshot({ path: path.join(OUT, `${tag}-quiz.png`) });
    // vérification journalière : répondre à tout, valider
    const insp = await p.evaluate(() => {
      app.selectTab('ex'); app.startInspection();
      document.querySelectorAll('#insp-list .insp-card').forEach((c) => c.querySelector('[data-v="ok"]').click());
      document.querySelector('#insp-submit').click();
      return document.querySelector('#insp-result').textContent;
    });
    if (!insp) fail(`${tag} : la vérification ne donne pas de résultat`);
    await p.screenshot({ path: path.join(OUT, `${tag}-verification.png`) });
    ok(`${tag} : vue 3D, quiz et vérification`);
    if (errs.length) fail(`${tag} : erreurs JavaScript : ${errs.slice(0, 3).join(' | ')}`);
    await c.close();
  }
  await b.close();
  if (fails) { console.error(`\n${fails} problème(s). Captures : ${OUT}`); process.exit(1); }
  console.log(`\nTout est conforme. Captures : ${OUT}`);
})();

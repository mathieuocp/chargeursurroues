// Audit mobile : chaque page de la formation sur téléphone (iPhone 13), en portrait et en paysage.
// Vérifie qu'aucun élément ne dépasse de l'écran à l'horizontale et qu'il n'y a pas d'erreur JavaScript ;
// enregistre une capture de chaque page (dossier en argument, par défaut tests/captures).
// Usage : npm run build, puis npm run test:mobile (nécessite Playwright et Chromium).
const fs = require('fs');
const path = require('path');
const { chromium, devices } = require('playwright');

const out = path.resolve(process.argv[2] || path.join(__dirname, 'captures'));
fs.mkdirSync(out, { recursive: true });
const url = 'file://' + path.resolve(__dirname, '..', 'index.html');

(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader'] });
  const report = [];
  let fail = 0;
  for (const [name, dev] of [['portrait', devices['iPhone 13']], ['paysage', devices['iPhone 13 landscape']]]) {
    const c = await b.newContext({ ...dev, deviceScaleFactor: 1 });
    const p = await c.newPage();
    const errs = [];
    p.on('pageerror', (e) => errs.push(e.message));
    await p.goto(url);
    await p.waitForFunction(() => window.app && window.app.mode && window.app.ready3D, null, { timeout: 120000, polling: 250 });
    await p.evaluate(() => { window.app.renderer.shadowMap.enabled = false; const r = window.app.render.bind(window.app); window.app.render = () => { if (window.app.mode === 'explore' || window.app.mode === 'drive') r(); }; });
    p.setDefaultTimeout(120000);
    const pages = {
      accueil: () => p.evaluate(() => window.app.selectTab('home')),
      menu: () => p.evaluate(() => window.app.setNavOpen(true)),
      securite: () => p.evaluate(() => { const a = window.app; a.setNavOpen(false); a.selectTab('theory'); a.showSlide('theory', 2); }),
      chargeur: () => p.evaluate(() => window.app.selectTab('discover')),
      chargeurPiece: () => p.evaluate(() => { window.app.explorer.step(1); }),
      quizPieces: () => p.evaluate(() => { window.app.explorer.startQuiz(); }),
      poste: () => p.evaluate(() => { window.app.explorer.openDash(0); }),
      techniques: () => p.evaluate(() => { window.app.explorer.exit('theory'); const i = [...document.querySelectorAll('#theory .sec-thumb[data-slide]')].findIndex((x) => /^Rouler godet/.test(x.title)); window.app.showSlide('theory', i); }),
      signaux: () => p.evaluate(() => { const i = [...document.querySelectorAll('#theory .sec-thumb[data-slide]')].findIndex((x) => /^Suivre un seul signaleur/.test(x.title)); window.app.showSlide('theory', i); }),
      stabilite: () => p.evaluate(() => { const i = [...document.querySelectorAll('#theory .sec-thumb[data-slide]')].findIndex((x) => /^Respecter la charge nominale/.test(x.title)); window.app.showSlide('theory', i); }),
      quiz: () => p.evaluate(() => { window.app.startQuiz('dash', 'dash'); }),
      synthese: () => p.evaluate(() => window.app.backToMenu('synth')),
      conduitePage: () => p.evaluate(() => window.app.selectTab('drive')),
      conduite: () => p.evaluate(() => window.app.drive.start()),
      conduiteAide: () => p.evaluate(() => window.app.drive.action('help')),
      inspection: () => p.evaluate(() => { window.app.drive.action('help'); window.app.drive.exit(); window.app.startInspection(null); }),
      inspectionPoints: () => p.evaluate(() => { document.querySelector('#insp-submit').click(); }),
      inspectionResultat: () => p.evaluate(() => { document.querySelector('#insp-submit').click(); document.querySelector('#insp-submit').click(); }),
      outils: () => p.evaluate(() => window.app.backToMenu('help')),
    };
    for (const [k, go] of Object.entries(pages)) {
      try { await go(); } catch (e) { report.push(`${name} ${k} : ERREUR ${e.message.split('\n')[0]}`); fail++; continue; }
      await p.waitForTimeout(600);
      const info = await p.evaluate(() => {
        const W = window.innerWidth;
        const wide = [];
        for (const el of document.querySelectorAll('body *')) {
          if (!el.offsetParent && getComputedStyle(el).position !== 'fixed') continue;
          if (el.closest('.hidden')) continue;
          const r = el.getBoundingClientRect();
          if (r.width < 4 || r.height < 4) continue;
          if (r.right > W + 2 || r.left < -2) {
            let q = el.parentElement, clipped = false;
            while (q) { const cs = getComputedStyle(q); if (/(auto|scroll|hidden)/.test(cs.overflowX) && q.scrollWidth > q.clientWidth + 2) { clipped = true; break; } q = q.parentElement; }
            if (!clipped) wide.push((el.id ? '#' + el.id : el.className ? '.' + String(el.className).split(' ')[0] : el.tagName) + `[${Math.round(r.left)}..${Math.round(r.right)}]`);
          }
        }
        return { wide: [...new Set(wide)].slice(0, 6) };
      });
      if (info.wide.length) { fail++; report.push(`${name} ${k} : DÉPASSE ${info.wide.join(' ')}`); }
      else report.push(`${name} ${k} : ok`);
      await p.screenshot({ path: path.join(out, `${name}-${k}.png`) });
    }
    if (errs.length) { fail++; report.push(`${name} erreurs JavaScript : ${errs.slice(0, 3).join(' | ')}`); }
    await c.close();
  }
  console.log(report.join('\n'));
  console.log(fail ? `\n${fail} problème(s) — captures : ${out}` : `\nAucun problème — captures : ${out}`);
  await b.close();
  process.exit(fail ? 1 : 0);
})();

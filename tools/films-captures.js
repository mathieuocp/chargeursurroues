// Captures des films de Prévention (demande 283) : une image à chaque arrêt sur image (gros plan de l'élément manqué)
// et à chaque bon geste (gros plan de la bonne version), plus une image toutes les EVERY secondes si demandé.
// Usage : npm run build, puis node tools/films-captures.js [dossier] (Playwright requis).
//   FILMS=recul,ligne : seulement ces films ; EVERY=2 : une image de plus toutes les 2 s de film.
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const URL = 'file://' + path.join(ROOT, 'index.html');
const OUT = path.resolve(process.argv[2] || path.join(ROOT, 'tests', 'captures', 'films'));
fs.mkdirSync(OUT, { recursive: true });
const ONLY = process.env.FILMS ? process.env.FILMS.split(',') : null;
const EVERY = +process.env.EVERY || 0;

(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader'] });
  const c = await b.newContext({ viewport: { width: 1366, height: 768 } });
  await c.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.abort());
  const p = await c.newPage();
  const errs = [];
  p.on('pageerror', (e) => errs.push(e.message));
  await p.goto(URL);
  await p.waitForFunction(() => window.app && app.ready3D, null, { timeout: 90000 });
  await p.evaluate(() => { app.settings.narrSlides = false; app.selectTab('demo'); });
  await p.waitForTimeout(500);
  const ids = await p.evaluate(() => app.prev.constructor.FILMS.map((f) => f.id));
  for (let i = 0; i < ids.length; i++) {
    if (ONLY && !ONLY.includes(ids[i])) continue;
    await p.evaluate((i) => { const P = app.prev; P.load(i); P.play(); P.capSeen = new Set(); P.capT = 0; }, i);
    let n = 0;
    for (let guard = 0; guard < 400; guard++) {
      // avance jusqu'au prochain moment à capturer
      const ev = await p.evaluate(({ EVERY }) => {
        const P = app.prev;
        for (let k = 0; k < 30 * 120; k++) {
          if (P.ended) return { end: true };
          P.noDraw = true; P.update(1 / 30); P.noDraw = false;
          P.capT += 1 / 30;
          const key = P.shotKey && P.shotKey();
          if (key && !P.capSeen.has(key) && P.shotAge > 1.0) { P.capSeen.add(key); P.update(0.001); return { name: key }; }
          if (EVERY && P.capT >= EVERY) { P.capT = 0; P.update(0.001); return { name: `${P.kind}-${P.runTime.toFixed(1)}s` }; }
        }
        return { end: true };
      }, { EVERY });
      if (ev.end) break;
      n++;
      const file = path.join(OUT, `${String(i + 1)}-${ids[i]}-${String(n).padStart(2, '0')}-${ev.name.replace(/[^\w.-]+/g, '_')}.png`);
      await p.locator('#pv-stage').screenshot({ path: file });
      console.log(file);
    }
  }
  if (errs.length) console.error('Erreurs de page :', errs);
  await b.close();
})();

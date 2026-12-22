// Fenêtre de fin d'une démonstration (src/sim.js, demoEnd) : vrais clics sur « Revoir » et « À vous de conduire »,
// démonstration terminée ou arrêtée. Les deux boutons étaient refusés par le filtre des commandes de la démonstration.
// Usage : node tests/demo-fin.js   (Playwright requis). Petite fenêtre, qualité basse : le rendu logiciel reste rapide.
const path = require('path');
const { chromium } = require('playwright');
const ROOT = process.env.RACINE || path.resolve(__dirname, '..');
let fails = 0;
const check = (good, m) => { if (good) console.log('✔ ' + m); else { fails++; console.error('✖ ' + m); } };

(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader'] });
  const p = await b.newPage({ viewport: { width: 900, height: 600 } });
  const errs = [];
  p.on('pageerror', (e) => errs.push(e.message));
  await p.goto('file://' + path.join(ROOT, 'index.html'));
  await p.waitForFunction(() => window.app && app.ready3D, null, { timeout: 60000 });
  // le dessin 3D n'est pas utile ici : seuls l'interface et la simulation comptent
  await p.evaluate(() => { app.render = () => {}; app.selectTab('drive'); });
  for (const stopped of [false, true]) {
    const label = `démonstration ${stopped ? 'arrêtée' : 'terminée'}`;
    const open = () => p.evaluate((st) => {
      const D = app.drive, over = () => !document.querySelector('#dr-over').classList.contains('hidden');
      if (!over() || app.mode !== 'drive') {
        if (app.mode !== 'drive' || !D.auto) D.start(app.EXERCISES.find((e) => e.id === 'depart'), null, { demo: true });
        if (st) D.action('demo-stop'); else for (let n = 0; n < 300 * 30 && !over(); n++) D.update(1 / 30);
      }
      return over();
    }, stopped);
    check(await open(), `${label} : la fenêtre de fin s'ouvre`);
    await p.click('#dr-over [data-dact="demo-again"]', { timeout: 15000 });
    check(await p.evaluate(() => app.mode === 'drive' && !!app.drive.auto && !app.drive.done && document.querySelector('#dr-over').classList.contains('hidden')), `${label} : « Revoir » la relance`);
    await open();
    await p.click('#dr-over [data-dact="demo-drive"]', { timeout: 15000 });
    const r = await p.evaluate(() => ({ mode: app.mode, auto: !!app.drive.auto, ex: app.driveEx && app.driveEx.id, cls: document.body.classList.contains('auto-demo') }));
    check(['inspection', 'brief'].includes(r.mode) && r.ex === 'depart' && !r.auto && !r.cls, `${label} : « À vous de conduire » ouvre l'exercice ${JSON.stringify(r)}`);
    await p.evaluate(() => { if (app.mode === 'drive') app.drive.exit(); else app.backToMenu('drive'); });
  }
  check(!errs.length, `aucune erreur de page ${errs.join(' | ')}`);
  await b.close();
  process.exit(fails ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });

// Captures de contrôle (G1 de la signature) : accueil, menu en rail, Réglages, une fiche, le test de classement
// et la page Simulateur, dans les trois apparences (Nuit, Classique, Claire), sur quatre écrans :
// portable 1366 × 768 à 150 %, grand écran 1920 × 1080, iPhone 13 en portrait et en paysage.
// Vérifie aussi que rien ne dépasse de l'écran à l'horizontale et qu'aucune erreur JavaScript ne survient.
// Usage : npm run build, puis node tests/captures-parite.js [dossier] (par défaut tests/captures/parite, ignoré par git).
const fs = require('fs');
const path = require('path');
const { chromium, devices } = require('playwright');

const OUT = path.resolve(process.argv[2] || path.join(__dirname, 'captures', 'parite'));
fs.mkdirSync(OUT, { recursive: true });
const URL = 'file://' + path.resolve(__dirname, '..', 'index.html');
const SCREENS = [
  ['1366x768-150', { viewport: { width: 1366, height: 768 } }, '1.5'],
  ['1920x1080', { viewport: { width: 1920, height: 1080 } }, null],
  ['iphone-portrait', { ...devices['iPhone 13'], deviceScaleFactor: 1 }, null],
  ['iphone-paysage', { ...devices['iPhone 13 landscape'], deviceScaleFactor: 1 }, null],
];
const LOOKS = ['nuit', 'classique', 'clair'];

(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader'] });
  let fails = 0;
  for (const [name, ctx, scale] of SCREENS) {
    for (const look of LOOKS) {
      const c = await b.newContext(ctx);
      await c.addInitScript(([look, scale]) => {
        const s = { look, lookChosen: true, narrSlides: false };
        if (scale) s.scale = scale;
        localStorage.setItem('chargeur-settings', JSON.stringify(s));
      }, [look, scale]);
      const p = await c.newPage();
      const errs = [];
      p.on('pageerror', (e) => errs.push(e.message));
      p.setDefaultTimeout(120000);
      await p.goto(URL);
      await p.waitForFunction(() => window.app && window.app.ready3D, null, { timeout: 120000, polling: 250 });
      const phone = name.startsWith('iphone');
      const shots = [
        ['accueil', () => window.app.selectTab('home')],
        ['accueil-jutilise', () => { window.app.setLevel('experimente'); window.app.selectTab('home'); }],
        ['rail', () => { window.app.setNavRail(true, false); window.app.selectTab('theory'); window.app.showSlide('theory', 1); }],
        ['fiche', () => { window.app.setNavRail(false, false); window.app.selectTab('theory'); window.app.showSlide('theory', 1); }],
        ['reglages', () => { window.app.selectTab('help'); document.querySelectorAll('#tab-help details.set-sec').forEach((d, i) => { d.open = i < 3; }); }],
        ['test-classement', () => window.app.startQuiz('placement', 'home')],
        ['test-resultat', () => { const a = window.app; a.quiz.i = a.quiz.qs.length; a.quiz.missed = a.quiz.qs.slice(0, 3); a.quiz.good = a.quiz.qs.length - 3; a.renderQuiz(); }],
        ['simulateur', () => window.app.backToMenu('drive')],
      ];
      for (const [shot, fn] of shots) {
        if (phone && shot === 'rail') continue;   // pas de rail sur téléphone
        await p.evaluate(fn);
        await p.waitForTimeout(500);
        const over = await p.evaluate(() => {
          const W = innerWidth, out = [];
          for (const el of document.querySelectorAll('body *')) {
            if (!el.offsetParent && getComputedStyle(el).position !== 'fixed') continue;
            const r = el.getBoundingClientRect();
            if (r.width < 4 || r.height < 4 || (r.right <= W + 2 && r.left >= -2)) continue;
            let q = el.parentElement, clipped = false;
            while (q) { const cs = getComputedStyle(q); if (/(auto|scroll|hidden|clip)/.test(cs.overflowX) && (q.scrollWidth > q.clientWidth + 2 || cs.overflowX !== 'visible')) { clipped = true; break; } q = q.parentElement; }
            if (!clipped) out.push(el.id ? '#' + el.id : el.tagName.toLowerCase() + '.' + String(el.className).split(' ')[0]);
          }
          return [...new Set(out)].slice(0, 5);
        });
        if (over.length) { fails++; console.error(`✖ ${name} ${look} ${shot} : dépasse à l'horizontale : ${over.join(', ')}`); }
        await p.screenshot({ path: path.join(OUT, `${name}-${look}-${shot}.png`) });
      }
      if (errs.length) { fails++; console.error(`✖ ${name} ${look} : erreurs JavaScript : ${errs.join(' | ')}`); }
      else console.log(`✔ ${name} ${look}`);
      await c.close();
    }
  }
  await b.close();
  console.log(fails ? `\n${fails} problème(s). Captures : ${OUT}` : `\nTout est conforme. Captures : ${OUT}`);
  process.exit(fails ? 1 : 0);
})();

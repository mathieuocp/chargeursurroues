// Visite guidée de l'écran de conduite (src/tour.js) et démonstration d'une mission (src/pilote.js), demande 237.
// Usage : node tests/visite-demo.js [capture]   (Playwright requis : npm i --no-save playwright)
// - la visite s'ouvre, montre ses étapes (six au plus) et se ferme ;
// - la démonstration de chaque exercice qui en a une va jusqu'au bout, sans écart (le pilote écrit dans les
//   mêmes entrées qu'un joueur ; la simulation est accélérée : pas de 1/30 s appelés en boucle).
// Captures dans tests/captures/ (ignoré par git).
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const URL = 'file://' + path.join(ROOT, 'index.html');
const OUT = path.join(__dirname, 'captures');
fs.mkdirSync(OUT, { recursive: true });
let fails = 0;
const fail = (m) => { fails++; console.error('✖ ' + m); };
const ok = (m) => console.log('✔ ' + m);

(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader'] });
  const c = await b.newContext({ viewport: { width: 1920, height: 1080 } });
  const p = await c.newPage();
  const errs = [];
  p.on('pageerror', (e) => errs.push(e.message));
  await p.goto(URL);
  await p.waitForFunction(() => window.app && app.ready3D, null, { timeout: 60000 });

  // ---- visite guidée
  const tour = await p.evaluate(async () => {
    app.selectTab('drive'); app.drive.start();
    await new Promise((r) => setTimeout(r, 300));
    const T = app.drive.tour; T.start();
    const out = { on: T.on, n: T.list.length, titles: T.list.map((s) => s.title) };
    for (let i = 0; i < T.list.length - 1; i++) T.go(1);
    out.apr = !document.querySelector('#dr-apr').classList.contains('hidden');
    T.go(1);
    out.closed = !T.on;
    app.drive.exit();
    return out;
  });
  if (tour.on && tour.n >= 5 && tour.n <= 6 && tour.closed) ok(`visite : ${tour.n} étapes (${tour.titles.join(', ')})`); else fail('visite : ' + JSON.stringify(tour));
  if (!tour.apr) fail("visite : l'aide à l'approche n'est pas montrée à la dernière étape");

  // ---- démonstrations
  const ids = await p.evaluate(() => app.EXERCISES.map((e, i) => [e.id, i]));
  for (const [id, i] of ids) {
    const r = await p.evaluate(async ([i]) => {
      const D = app.drive, ex = app.EXERCISES[i];
      D.start(ex, null, { demo: true });
      if (!D.auto) { D.exit(); return null; }
      const dt = 1 / 30;
      let t = 0, hits = 0, maxFront = 0, maxSide = 0;
      const log = [];
      while (t < 900 && !D.done && !D.sim.tip) {
        D.update(dt); t += dt;
        maxFront = Math.max(maxFront, D.sim.stab.front); maxSide = Math.max(maxSide, D.sim.stab.side);
        if (D.sim.contact && D.sim.contact !== 'pile') hits++;
        if (Math.round(t * 30) % 60 === 0) log.push([Math.round(t), D.step, D.auto && D.auto.i, +D.sim.jx.toFixed(1), +D.sim.jz.toFixed(1), +D.sim.load.toFixed(2), +D.sim.delivered.truck.toFixed(2)]);
      }
      const res = { id: ex.id, t: Math.round(t), done: D.done, step: D.step, of: ex.steps.length, faults: Object.entries(D.faults).map(([k, f]) => `${k}×${f.n}`), score: D.score(), hits, maxFront: +maxFront.toFixed(2), maxSide: +maxSide.toFixed(2), truck: +D.sim.delivered.truck.toFixed(2), spilt: +D.sim.delivered.spilt.toFixed(2), tip: !!D.sim.tip, log: log.slice(-12) };
      res.overT = document.querySelector('#dr-over-t').textContent;
      return res;
    }, [i]);
    if (!r) continue;
    if (process.argv.includes('capture')) await p.screenshot({ path: path.join(OUT, `demo-${id}-fin.png`) });
    await p.evaluate(() => app.drive.exit());
    const good = r.done && !r.faults.length && !r.hits && !r.tip;
    if (good) ok(`démonstration « ${id} » : réussie en ${r.t} s simulées, ${r.score} points, benne ${r.truck} t, échappé ${r.spilt} t`);
    else fail(`démonstration « ${id} » : ${JSON.stringify(r)}`);
  }
  if (errs.length) fail('erreurs : ' + errs.join(' | '));
  await b.close();
  console.log(fails ? `${fails} échec(s)` : 'Visite et démonstrations : tout est correct.');
  process.exit(fails ? 1 : 0);
})();

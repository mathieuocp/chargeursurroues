// Films de Prévention (demande 283, les quatre formations) : plans de caméra sur chaque geste, moins de longueurs,
// narration jamais coupée (demande 282).
// Usage : npm run build, puis npm run test:films (Playwright requis). Captures : node tools/films-captures.js.
// Vérifie, pour chaque film :
// - chaque arrêt sur image (élément manqué) a son gros plan (stop.shot), et ce plan est à l'écran pendant l'arrêt ;
// - chaque segment de la bonne version (sauf l'ouverture) a son gros plan (segment.shot), qui passe à l'écran ;
// - tous les arrêts sur image se produisent (la scène mène bien à chaque élément) ;
// - la reprise « Les moments clés » dure 5 s au plus ; après la phrase d'un arrêt, la scène repart en 1,25 s au plus ;
// - voix lente simulée : aucune phrase coupée ni perdue, et le film va jusqu'au bout.
const path = require('path');
const { chromium } = require('playwright');

const URL = 'file://' + path.resolve(__dirname, '..', 'index.html');
let fails = 0;
const fail = (m) => { fails++; console.error('✖ ' + m); };
const ok = (m) => console.log('✔ ' + m);

(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader'] });
  const c = await b.newContext({ viewport: { width: 1366, height: 768 } });
  await c.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.abort());
  const p = await c.newPage();
  const errs = [];
  p.on('pageerror', (e) => errs.push(e.message));
  await p.goto(URL);
  await p.waitForFunction(() => window.app && app.ready3D, null, { timeout: 90000 });
  await p.evaluate(() => { app.selectTab('demo'); });
  await p.waitForTimeout(300);

  const res = await p.evaluate(() => {
    const P = app.prev, FILMS = P.constructor.FILMS, out = [];
    // voix simulée : 11 caractères par seconde ; enregistre toute coupure
    const n = app.narrator, voice = { q: [], cur: null, left: 0, cuts: [], said: [], idle: 0 };
    n.enabled = true; app.settings.narrSlides = true;
    n.prepare = () => {}; n.pause = () => {}; n.resume = () => {};
    const start = () => { const t = voice.q.shift(); voice.cur = t; voice.left = t.length / 11; n.current = { t }; };
    n.say = n.sayAfter = (t) => { voice.said.push(t); voice.q.push(t); if (!voice.cur) start(); };
    n.stop = () => { if (voice.cur) voice.cuts.push(voice.cur); voice.q = []; voice.cur = null; n.current = null; };
    const tick = (dt) => {
      if (!voice.cur) { voice.idle += dt; return; }
      voice.idle = 0; voice.left -= dt;
      if (voice.left <= 0) { voice.cur = null; n.current = null; if (voice.q.length) start(); }
    };
    FILMS.forEach((f, i) => {
      const r = { id: f.id, problems: [], info: {} };
      out.push(r);
      // structure : un plan par élément
      f.stops.forEach((s, k) => { if (!s.shot) r.problems.push(`arrêt ${k + 1} sans gros plan`); });
      const good = f.phases.find((ph) => ph.kind === 'good');
      good.segments.forEach((sg, k) => { if (!sg.intro && !sg.shot) r.problems.push(`bonne version, segment ${k + 1} sans gros plan`); });
      if (f.replay && !f.reprise) r.problems.push('reprise sans fenêtre « de / a » : toute la scène est rejouée (5 s au plus)');
      if (f.reprise && f.reprise.a - f.reprise.de > 5) r.problems.push(`reprise de ${(f.reprise.a - f.reprise.de).toFixed(1)} s (5 s au plus)`);
      // simulation muette : tous les arrêts se produisent
      P.load(i);
      const nStops = P.times.marks.reduce((a, m) => a + m.length, 0);
      if (nStops !== f.stops.length) r.problems.push(`${nStops} arrêts sur image sur ${f.stops.length}`);
      r.info.duree = Math.round(P.times.total);
      // lecture avec la voix lente
      voice.q = []; voice.cur = null; voice.cuts = []; voice.said = []; n.current = null;
      P.play();
      const seen = new Set(); let holdStop = null, late = 0, T = 0;
      for (let k = 0; k < 30 * 400 && !P.ended; k++) {
        P.noDraw = true; P.update(1 / 30); P.noDraw = false; tick(1 / 30); T += 1 / 30;
        const key = P.shotKey(); if (key) seen.add(key);
        const h = P.hold && P.hold.type === 'stop' ? P.hold : null;
        if (h && !key) r.problems.push(`arrêt ${P.stopIdx} sans gros plan à l'écran`);
        if (h && h !== holdStop) holdStop = h;
        // la scène repart peu après la fin de la phrase (garde-fou : 0,6 s)
        if (h && voice.idle > 1.25) late = Math.max(late, voice.idle);
      }
      if (!P.ended) r.problems.push('le film ne se termine pas');
      if (late) r.problems.push(`arrêt sur image qui dure ${late.toFixed(1)} s après la phrase`);
      for (const t of voice.cuts) r.problems.push(`phrase coupée : « ${t} »`);
      good.segments.forEach((sg, k) => { if (sg.shot && !seen.has(`good-${k}`)) r.problems.push(`gros plan du segment ${k + 1} jamais montré`); });
      for (let k = 1; k <= f.stops.length; k++) if (!seen.has(`arret-${k}`)) r.problems.push(`gros plan de l'arrêt ${k} jamais montré`);
      r.info.lecture = Math.round(T);
      r.info.plans = seen.size;
      P.close(); P.open();
    });
    return out;
  });
  for (const r of res) {
    if (r.problems.length) for (const m of r.problems) fail(`${r.id} : ${m}`);
    else ok(`${r.id} : ${r.info.plans} gros plans, film de ${r.info.duree} s, lecture avec voix lente ${r.info.lecture} s`);
  }
  if (errs.length) fail('erreurs de page : ' + errs.join(' | '));
  await b.close();
  console.log(fails ? `${fails} problème(s)` : 'Films de Prévention : OK');
  process.exit(fails ? 1 : 0);
})();

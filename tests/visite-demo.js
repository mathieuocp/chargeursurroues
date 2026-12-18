// Visite guidée de l'écran de conduite (src/tour.js) et démonstration d'une mission (src/pilote.js), demande 237.
// Usage : node tests/visite-demo.js [capture]   (Playwright requis : npm i --no-save playwright)
// - la visite s'ouvre, montre ses étapes (six au plus) et se ferme ;
// - la démonstration de chaque exercice qui en a une va jusqu'au bout, sans écart (le pilote écrit dans les
//   mêmes entrées qu'un joueur ; la simulation est accélérée : pas de 1/30 s appelés en boucle).
// - demande 282 : voix lente simulée (fausse narration) : la fenêtre de fin attend la fin de la dernière phrase, aucun
//   arrêt de la voix sans action du participant, Continuer ne fait pas reculer le temps ; partout (téléphone, tablette,
//   ordinateur), la phrase dite s'écrit dans le panneau « À faire maintenant » (titre « Démonstration », boutons
//   Arrêter et Continuer) et aucune carte ne couvre la scène.
// Captures dans tests/captures/ (ignoré par git) ; CAPTURES=<dossier> : captures du panneau (iPhone, iPad, 1366 × 768).
const path = require('path');
const fs = require('fs');
const { chromium, devices } = require('playwright');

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
  // ---- demande 282 : la narration se termine toujours ; Continuer ne recule pas
  {
    const r = await p.evaluate(() => {
      const D = app.drive, ex = app.EXERCISES.find((e) => e.id === 'depart') || app.EXERCISES[0], N = app.narrator;
      window.__demoVoiceTest = true;
      // fausse voix lente : chaque phrase dure 9 s de conduite (horloge de la boucle ci-dessous)
      let clock = 0, until = -1, stops = 0, said = [], cut = 0;
      const orig = { say: N.say, sayAll: N.sayAll, stop: N.stop, prepare: N.prepare };
      Object.defineProperty(N, 'speaking', { configurable: true, get: () => clock < until });
      const speakFake = (t) => { if (clock < until) cut++; said.push(t); until = clock + 9; };
      N.sayAll = (l) => speakFake(l[0]);
      N.say = (t) => { if (clock < until) { const at = until; until = at + 9; said.push(t); } else speakFake(t); };
      N.stop = () => { stops++; until = -1; };
      N.prepare = () => {};
      D.setMuted(false);
      D.start(ex, null, { demo: true });
      stops = 0;
      const dt = 1 / 30;
      let overAt = null, speakingAtOver = null, back = null, contOk = null, endedAt = null;
      const over = () => !document.querySelector('#dr-over').classList.contains('hidden');
      while (clock < 1500 && !over()) {
        // Continuer (action du participant), une fois, pendant une phrase : le temps et la machine ne reculent pas
        if (contOk === null && D.auto && D.auto.capOn && clock > 20) {
          const t0 = D.time, x0 = D.sim.jx, z0 = D.sim.jz, s0 = stops;
          D.action('demo-go');
          for (let k = 0; k < 10; k++) { D.update(dt); clock += dt; }
          back = { t0, t1: D.time, d: Math.hypot(D.sim.jx - x0, D.sim.jz - z0) };
          contOk = D.time >= t0 && back.d < 2;
          stops = s0;   // cet arrêt de la voix vient du participant
        }
        const c0 = cut;
        D.update(dt); clock += dt;
        if (D.done && endedAt === null) endedAt = clock;
        if (over()) { overAt = clock; speakingAtOver = cut > c0; }
      }
      const res = { done: D.done, endedAt, overAt, lastEnd: until, speakingAtOver, stops, cut, said: said.length, contOk, back, title: document.querySelector('#dr-over-t').textContent };
      D.exit();
      Object.assign(N, orig); delete N.speaking;
      delete window.__demoVoiceTest;
      return res;
    });
    // la fin de l'exercice arrive pendant une phrase (voix de 9 s) : la fenêtre attend, puis s'ouvre une fois la phrase finie
    const waited = r.done && r.overAt !== null && !r.speakingAtOver;
    if (waited) ok(`voix lente : fenêtre de fin après la dernière phrase (fin de l'exercice ${r.endedAt.toFixed(1)} s, fenêtre ${r.overAt.toFixed(1)} s), ${r.said} phrases`);
    else fail('voix lente : la fenêtre de fin coupe la voix : ' + JSON.stringify(r));
    if (r.stops || r.cut) fail(`voix coupée sans action du participant : ${r.stops} arrêt(s), ${r.cut} phrase(s) coupée(s)`); else ok('aucune phrase coupée sans action du participant');
    if (!r.contOk) fail('Continuer : ' + JSON.stringify(r.back)); else ok(`Continuer : aucun retour en arrière (temps ${r.back.t0.toFixed(1)} → ${r.back.t1.toFixed(1)} s)`);
  }

  // ---- demande 282 : la phrase dite s'écrit dans « À faire maintenant » ; aucune carte sur la scène
  const CAP = process.env.CAPTURES;
  if (CAP) fs.mkdirSync(CAP, { recursive: true });
  for (const [name, opts] of [['iphone-paysage', devices['iPhone 13 landscape']], ['iphone-portrait', devices['iPhone 13']], ['portable-1366', { viewport: { width: 1366, height: 768 } }], ['ipad-paysage', devices['iPad (gen 7) landscape']]]) {
    const cx = await b.newContext(opts);
    const q = await cx.newPage();
    await q.goto(URL);
    await q.waitForFunction(() => window.app && app.ready3D, null, { timeout: 60000 });
    const r = await q.evaluate(async () => {
      app.selectTab('drive');
      const D = app.drive, ex = app.EXERCISES.find((e) => e.id === 'depart') || app.EXERCISES[0];
      D.portraitPause = false;
      D.start(ex, null, { demo: true });
      await new Promise((res) => setTimeout(res, 300));
      // jusqu'à la deuxième phrase (« godet bas »), comme sur la capture du propriétaire
      let n = 0, seen = 0, last = '';
      while (n++ < 30 * 120) {
        D.update(1 / 30);
        const t = D.auto && D.auto.text;
        if (t && t !== last) { last = t; seen++; if (seen >= 2) break; }
      }
      D.auto.capEnd = D.auto.clk + 60; D.auto.capMax = D.auto.clk + 60;   // la phrase reste pour la capture
      await new Promise((res) => requestAnimationFrame(() => requestAnimationFrame(res)));
      const vis = (e) => !!e && e.offsetParent !== null && getComputedStyle(e).display !== 'none' && getComputedStyle(e).visibility !== 'hidden';
      const box = document.querySelector('#dr-goal'), g = box.getBoundingClientRect();
      const btn = (a) => { const e = box.querySelector(`[data-dact="${a}"]`); if (!vis(e)) return null; const r = e.getBoundingClientRect(); return { w: r.width, h: r.height, title: e.title, inside: r.left >= g.left - 1 && r.right <= g.right + 1 && r.top >= g.top - 1 && r.bottom <= g.bottom + 1 }; };
      // carte ou bandeau posé sur la scène : tout élément visible de #drive (hors panneaux du HUD connus) qui contient la phrase
      const cards = [...document.querySelectorAll('#drive *, body > *')].filter((e) => vis(e) && !box.contains(e) && !e.contains(box) && e.children.length < 8 && (e.textContent || '').includes(last) && last.length > 10).map((e) => e.id || e.className);
      return { W: innerWidth, H: innerHeight, text: last, now: document.querySelector('#dr-now-t').textContent, title: vis(box.querySelector('.auto-title')) ? box.querySelector('.auto-title').textContent : null,
        comm: [...box.querySelectorAll('.ptitle > span')].filter((e) => vis(e) && /Communication/.test(e.textContent)).length,
        stop: btn('demo-stop'), go: btn('demo-go'), card: !!document.querySelector('#auto-cap'), cards,
        panel: { top: g.top, bottom: g.bottom, left: g.left, right: g.right, vis: vis(box) } };
    });
    if (CAP) await q.screenshot({ path: path.join(CAP, `demo-panneau-${name}.png`) });
    await cx.close();
    if (name === 'iphone-portrait') { ok(`panneau ${name} : ${r.W} × ${r.H} (conduite en paysage)`); continue; }
    const P = r.panel;
    const errsP = [];
    if (!P.vis || P.left < 0 || P.right > r.W || P.top < 0 || P.bottom > r.H) errsP.push('panneau hors écran ou caché');
    const sp = (x) => (x || '').replace(/\s+/g, ' ').trim();
    if (sp(r.now) !== sp(r.text) || !r.text) errsP.push(`phrase absente du panneau (« ${r.now} » au lieu de « ${r.text} »)`);
    if (r.title !== 'Démonstration' || r.comm) errsP.push(`titre « ${r.title} »`);
    if (!r.stop || !r.go || !r.stop.inside || !r.go.inside || !r.stop.title || !r.go.title) errsP.push('boutons Arrêter / Continuer : ' + JSON.stringify([r.stop, r.go]));
    if (r.card || r.cards.length) errsP.push('carte sur la scène : ' + JSON.stringify(r.cards));
    if (!errsP.length) ok(`panneau ${name} : « ${r.text} » dans « À faire maintenant » (${Math.round(P.bottom - P.top)} px de haut), aucune carte sur la scène`);
    else fail(`panneau ${name} : ${errsP.join(' ; ')}`);
  }

  if (errs.length) fail('erreurs : ' + errs.join(' | '));
  await b.close();
  console.log(fails ? `${fails} échec(s)` : 'Visite et démonstrations : tout est correct.');
  process.exit(fails ? 1 : 0);
})();

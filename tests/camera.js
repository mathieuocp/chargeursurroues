// Vue Cinéma : la caméra reste à la même place quand rien ne bouge (toutes les vues), et change peu de place pendant le
// travail au tas. Usage : node tests/camera.js (Playwright requis)
const path = require('path');
const { chromium } = require('playwright');
const ROOT = process.env.RACINE || path.resolve(__dirname, '..');
let fails = 0;
const check = (good, m) => { if (good) console.log('✔ ' + m); else { fails++; console.error('✖ ' + m); } };
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader'] });
  const p = await b.newPage({ viewport: { width: 1366, height: 768 } });
  await p.goto('file://' + path.join(ROOT, 'index.html'));
  await p.waitForFunction(() => window.app && app.ready3D, null, { timeout: 60000 });
  const r = await p.evaluate(() => {
    app.render = () => {}; app.loop = () => {};
    const D = app.drive, S = D.sim, C = D.cams, cam = app.camera, out = { still: {} };
    let cur = {}; D.input.get = () => ({ throttle: 0, brake: 0, steer: 0, lift: 0, curl: 0, ...cur });
    app.selectTab('drive'); D.start(null); D.tour.close(); D.tour.maybeStart = () => {}; D.setLevel('normal');
    const run = (t, i, fn) => { cur = i; for (let k = 0; k < t * 30; k++) { D.update(1 / 30); if (fn) fn(); } };
    // rouler, s'arrêter, attendre 25 s (le piéton marche) ; un message s'affiche ; écart de la caméra après 1,5 s
    for (let i = 0; i < 5; i++) {
      D.restart(); C.obj = null; S.belt = true; S.park = false; S.gear = 'AV'; C.set(i);
      run(3, { throttle: 0.7 }); S.gear = 'N'; run(3, { brake: 1 });
      const p0 = cam.position.clone(), q0 = cam.quaternion.clone(), x0 = { ...C.off }; let d = 0, a = 0, o = 0;
      run(25, { brake: 1 }, () => { d = Math.max(d, cam.position.distanceTo(p0)); a = Math.max(a, cam.quaternion.angleTo(q0)); o = Math.max(o, Math.hypot(C.off.x - x0.x, C.off.y - x0.y)); });
      out.still[C.mode] = [d, a, o];
    }
    // travail au tas, vue Cinéma : approche, remplissage, cavage, pause de 6 s, recul
    C.set(0); D.restart(); C.obj = null; S.belt = true; S.park = false; S.x = 8; S.z = 0; S.psi = 0; S.joint(); S.lift = 0; S.curl = 0; S.gear = 'AV'; C.snap = true;
    let cuts = 0, path = 0, prev = null; const shots = [];
    const rel = () => { const f = Math.atan2(-(cam.position.z - S.jz), cam.position.x - S.jx) - S.psi; return Math.atan2(Math.sin(f), Math.cos(f)); };
    const tr = () => { const a = rel(); if (prev !== null) { const g = Math.abs(Math.atan2(Math.sin(a - prev), Math.cos(a - prev))); path += g; if (g > 0.4) cuts++; } prev = a; if (shots[shots.length - 1] !== C.shotName) shots.push(C.shotName); };
    run(6, { throttle: 0.5 }, tr); run(2, { throttle: 0.4, curl: 1 }, tr); run(6, { brake: 1 }, tr); S.gear = 'AR'; run(3, { throttle: 0.5 }, tr);
    out.work = { cuts, path, shots };
    // la caméra repart avec l'action
    D.restart(); C.obj = null; S.belt = true; S.park = false; run(10, { brake: 1 }); const c0 = cam.position.clone(); S.gear = 'AV'; run(4, { throttle: 0.8 });
    out.follow = cam.position.distanceTo(c0);
    return out;
  });
  for (const [m, [d, a, o]] of Object.entries(r.still)) check(d < 0.05 && a < 0.01 && o < 2, `vue ${m}, 25 s sans action : ${d.toFixed(2)} m, ${(a * 57.3).toFixed(1)}°, cadre ${o.toFixed(0)} px`);
  check(r.work.cuts <= 1 && r.work.path < 2.5, `travail au tas : ${r.work.cuts} coupe(s), ${(r.work.path * 57.3).toFixed(0)}° parcourus autour du chargeur (${r.work.shots.join(' → ')})`);
  check(r.follow > 2, `la caméra repart avec l'action (${r.follow.toFixed(1)} m)`);
  await b.close(); process.exit(fails ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });

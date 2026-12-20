// Captures du godet et du gravier (demande du 20 déc. 2026) : remplir à plat, déposer au sol, racler pour étendre,
// reprendre la couche, rapporter au tas. Caméra de spectateur fixe, de côté (côté du sable, z < 0), plus la vue de côté
// du godet du tableau de bord. Usage : npm run build, puis node tools/raclage-captures.js [dossier] (Playwright requis).
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const URL = 'file://' + path.join(ROOT, 'index.html') + '?capture';
const OUT = path.resolve(process.argv[2] || path.join(ROOT, 'tests', 'captures', 'raclage'));
fs.mkdirSync(OUT, { recursive: true });

(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader'] });
  const c = await b.newContext({ viewport: { width: 1366, height: 768 } });
  await c.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.abort());
  const p = await c.newPage();
  const errs = [];
  p.on('pageerror', (e) => errs.push(e.message));
  await p.goto(URL);
  await p.waitForFunction(() => window.app && app.ready3D, null, { timeout: 90000 });
  await p.evaluate(() => {
    app.settings.inspection = false;
    app.selectTab('drive'); app.drive.start();
    const D = app.drive, S = D.sim, Y = D.yard, DT = 1 / 120;
    D.portraitPause = false;
    let cur = { brake: 1 };
    D.input.get = () => ({ throttle: 0, brake: 0, steer: 0, lift: 0, curl: 0, ...cur });
    S.park = false; S.belt = true;
    const step = (secs, inp = {}, until) => { for (let t = 0; t < secs; t += DT) { S.step(DT, { throttle: 0, brake: 0, steer: 0, lift: 0, curl: 0, ...inp }); Y.update(DT); if (until && until(t)) return; } };
    const pose = (lift, curl) => {
      for (let i = 0; i < 2400; i++) {
        const dl = lift - S.lift, dc = curl - S.curl;
        if (Math.abs(dl) < 0.002 && Math.abs(dc) < 0.002) return;
        const l0 = S.lift, c0 = S.curl;
        step(DT, { brake: 1, lift: Math.max(-1, Math.min(1, dl * 20)), curl: Math.max(-1, Math.min(1, dc * 20)) });
        if (S.lift === l0 && S.curl === c0) return;
      }
    };
    const lipX = () => S.frontPt(S.bucket(1.75, -0.52).x, 0)[0];
    const drive = (gear, thr, until, max = 40) => { S.gear = gear; step(max, { throttle: thr }, until); S.gear = 'N'; step(1.5, { brake: 1 }); };
    const settle = () => { for (let i = 0; i < 600; i++) Y.update(DT); };
    // image : la machine et le décor à jour, caméra de spectateur fixe du côté du sable (z < 0), un peu en hauteur
    const shot = (name, at, opt = {}) => {
      cur = { brake: 1 }; D.update(1 / 120);
      const cam = app.camera, [x, y, z] = opt.from || [at[0] - 3, 4.2, at[2] - 10];
      cam.position.set(x, y, z); cam.up.set(0, 1, 0); cam.lookAt(at[0], at[1], at[2]); cam.fov = opt.fov || 45; cam.updateProjectionMatrix();
      app.renderer.render(app.scene, cam);
      const bk = document.querySelector('#bk-view');
      const src = app.renderer.domElement, sm = document.createElement('canvas'); sm.width = 900; sm.height = Math.round(900 * src.height / src.width);
      sm.getContext('2d').drawImage(src, 0, 0, sm.width, sm.height);
      return { name, img: src.toDataURL('image/png'), jpg: sm.toDataURL('image/jpeg', 0.72), bk: bk ? bk.toDataURL('image/png') : null, load: S.load, state: document.querySelector('#dr-curl').textContent };
    };
    window.__rac = { S, Y, step, pose, lipX, drive, settle, shot };
  });
  const shots = [];
  const run = async (fn) => { const r = await p.evaluate(fn); for (const s of [].concat(r)) shots.push(s); };
  // 1. godet à plat (angle 0), avancer dans le tas sans caver
  await run(() => { const R = window.__rac, S = R.S; R.pose(0, 0); let t0 = null; S.gear = 'AV';
    R.step(40, { throttle: 0.5 }, (t) => { if (S.inPile && t0 === null) t0 = t; return t0 !== null && t - t0 > 1.2; });
    const a = R.shot('1-a-plat-entre-dans-le-tas', [R.lipX(), 0.8, 0]);
    R.step(6, { throttle: 0.5 }); S.gear = 'N'; R.step(1, { brake: 1 });
    return [a, R.shot('1-b-a-plat-godet-rempli-sans-caver', [R.lipX(), 0.8, 0])]; });
  // 2. caver, reculer, déposer au sol vers x = 10 (5 m avant le pied du tas)
  await run(() => { const R = window.__rac, S = R.S; R.pose(0.12, 0.6); R.drive('AR', 0.4, () => R.lipX() < 10);
    R.pose(0.3, -0.8); R.step(2, { brake: 1 }); R.settle(); return R.shot('2-depose-au-sol', [10, 0.5, 0]); });
  // 3. étendre : passer au-delà de la butte, lame à 10 cm du sol, reculer
  await run(() => { const R = window.__rac, S = R.S; R.pose(0.25, 0); R.drive('AV', 0.3, () => R.lipX() > 13);
    R.pose(0, 0); for (let i = 0; i < 2000 && S.edgeHeight() < 0.1; i++) R.step(1 / 120, { brake: 1, lift: 0.3 });
    const out = [R.shot('3-a-lame-a-10-cm-derriere-la-butte', [11.5, 0.4, 0])];
    S.gear = 'AR'; R.step(40, { throttle: 0.3 }, () => R.lipX() < 9.5);
    out.push(R.shot('3-b-raclage-en-reculant', [10, 0.4, 0]));
    R.drive('AR', 0.3, () => R.lipX() < 5); R.settle();
    out.push(R.shot('3-c-couche-etendue', [10, 0, 0], { from: [6, 6.5, -8] }));
    return out; });
  // 4. reprendre la couche, godet à plat au sol, puis la rapporter au tas
  await run(() => { const R = window.__rac, S = R.S; R.pose(0.15, 0.3); R.drive('AR', 0.4, () => R.lipX() < 4); R.pose(0, 0);
    S.gear = 'AV'; R.step(20, { throttle: 0.4 }, () => R.lipX() > 9.5);
    const a = R.shot('4-a-reprise-a-plat', [9.5, 0.4, 0]);
    R.drive('AV', 0.4, () => R.lipX() > 13.5 || S.load >= S.heldMax() - 0.02); R.settle();
    const b2 = R.shot('4-b-couche-reprise', [10, 0, 0], { from: [6, 6.5, -8] });
    R.pose(0.2, 0.6); R.drive('AV', 0.4, () => R.lipX() > 16.5); R.pose(0.55, 0.6); R.pose(0.55, -0.8); R.step(2, { brake: 1 }); R.settle();
    return [a, b2, R.shot('4-c-rapporte-au-tas', [17, 1, 0])]; });
  for (const s of shots) {
    const f = path.join(OUT, s.name + '.png');
    fs.writeFileSync(f, Buffer.from(s.img.split(',')[1], 'base64'));
    if (s.bk) fs.writeFileSync(path.join(OUT, s.name + '-godet.png'), Buffer.from(s.bk.split(',')[1], 'base64'));
    if (process.env.CAPTURE_LOG) console.log(`@@IMG ${s.name} ${s.jpg.split(',')[1]}`);
    console.log(`${f} : godet ${s.load.toFixed(2)} m³, « ${s.state} »`);
  }
  if (errs.length) { console.error('Erreurs de la page :\n' + errs.join('\n')); process.exitCode = 1; }
  await b.close();
})();

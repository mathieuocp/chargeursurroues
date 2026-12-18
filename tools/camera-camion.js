// Caméraman près du camion : approche, déversement, recul depuis le camion, changement de côté imposé.
// Mesures à chaque image : plan, côté, angle ; 6 fois par seconde : part de l'écran couverte par le camion,
// part visible du chargeur (camion devant lui ?).
// Usage : node tools/camera-camion.js <sortie> [WxH ...]   (après npm run build ; règles : docs/camera-direction.md)
const path = require('path');
const fs = require('fs');
const ROOT = path.resolve(__dirname, '..');
const { chromium } = require(path.join(ROOT, 'node_modules/playwright'));
const OUT = process.argv[2];
const sizes = (process.argv.slice(3).length ? process.argv.slice(3) : ['1366x768', '1920x1080']).map((s) => s.split('x').map(Number));
fs.mkdirSync(OUT, { recursive: true });

(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader'] });
  const summary = {};
  for (const [W, H] of sizes) {
    const p = await (await b.newContext({ viewport: { width: W, height: H } })).newPage();
    const errs = [];
    p.on('pageerror', (e) => errs.push(e.message));
    await p.goto('file://' + path.join(ROOT, 'index.html'));
    await p.waitForFunction(() => window.app && app.ready3D !== undefined, null, { timeout: 60000 }).catch(() => {});
    await p.evaluate(() => { app.ensure3D && app.ensure3D(); });
    await p.waitForFunction(() => app.ready3D, null, { timeout: 60000 });
    await p.evaluate(() => {
      app.renderer.shadowMap.enabled = false; app.renderer.setPixelRatio(1);
      app.settings.inspection = false;
      app.selectTab('drive'); app.drive.start();
      const D = app.drive, S = D.sim, R = app.renderer, sc = app.scene;
      window.__upd = D.update.bind(D);
      D.update = () => { D.cams.applyOffset(); };
      let cur = {};
      D.input.get = () => ({ throttle: 0, brake: 0, steer: 0, lift: 0, curl: 0, ...cur });
      // calque 5 : camion (vert) et chargeur (rouge), rendus seuls, en couleurs pures
      const truck = D.yard.truck.g, loader = app.machine.root, swap = [];
      const paint = (root, rgb) => root.traverse((o) => {
        o.layers.enable(5);
        if (o.isMesh && o.material) {
          const m0 = o.material, m = (Array.isArray(m0) ? m0[0] : m0).clone();
          m.color && m.color.setRGB(0, 0, 0); m.emissive && m.emissive.setRGB(...rgb); m.toneMapped = false; m.fog = false; m.map = null; m.emissiveMap = null; m.transparent = false; m.opacity = 1;
          swap.push([o, m0, m]);
        }
      });
      paint(truck, [0, 1, 0]); paint(loader, [1, 0, 0]);
      const gl = R.getContext();
      const measure = () => {
        const cam = app.camera, bg = sc.background, L0 = cam.layers.mask;
        sc.background = null; R.setClearColor(0x000000, 1);
        for (const [o, , m] of swap) o.material = m;
        const w = gl.drawingBufferWidth, h = gl.drawingBufferHeight, buf = new Uint8Array(w * h * 4);
        const Z = D.cams.zone || { l: 0, r: w, t: 0, b: h };
        const count = () => { gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, buf); let r = 0, g = 0, n = 0, gz = 0, nz = 0;
          for (let y = 0; y < h; y += 3) for (let x = 0; x < w; x += 3) { const i = ((y * w) + x) * 4, inZ = x >= Z.l && x <= Z.r && (h - y) >= Z.t && (h - y) <= Z.b; n++; if (inZ) nz++;
            if (buf[i] > 140 && buf[i + 1] < 90) r++; else if (buf[i + 1] > 140 && buf[i] < 90) { g++; if (inZ) gz++; } }
          return [r / n, g / n, gz / Math.max(1, nz)]; };
        cam.layers.set(5);
        if (window.__wantMask) { truck.visible = true; R.render(sc, cam); window.__mask = R.domElement.toDataURL('image/png'); window.__wantMask = false; }
        truck.visible = false; R.render(sc, cam); const [rAlone] = count();
        truck.visible = true; R.render(sc, cam); const [rWith, g, gz] = count();
        cam.layers.mask = L0;
        for (const [o, m0] of swap) o.material = m0;
        sc.background = bg;
        R.render(sc, cam);
        return { truck: +g.toFixed(3), truckZone: +gz.toFixed(3), loaderVis: rAlone > 0.002 ? +(rWith / rAlone).toFixed(2) : 1, loaderSize: +rAlone.toFixed(3) };
      };
      window.__measure = measure; window.__log = [];
      window.__t = 0;
      window.__run = (sec, inp, until) => {
        for (let t = 0; t < sec; t += 1 / 30) {
          cur = typeof inp === 'function' ? inp() : inp; __upd(1 / 30); __t += 1 / 30;
          const s = D.cams.s, rec = { t: +__t.toFixed(3), shot: D.cams.shotName, side: s.side, a: +(s.a ?? 0).toFixed(3), cut: D.cams.cutN || 0, gear: S.gear, p: app.camera.position.toArray().map((v) => +v.toFixed(2)) };
          if (Math.round(__t * 30) % 5 === 0) Object.assign(rec, measure());
          __log.push(rec);
          if (until && until()) break;
        }
      };
      window.__mark = (name) => __log.push({ t: +__t.toFixed(3), mark: name });
      window.__steerTo = (tx, tz, thr) => () => { const [fx, fz] = S.frontPt(1.65, 0); let e = Math.atan2(-(tz - fz), tx - fx) - S.psi - S.gamma; e = Math.atan2(Math.sin(e), Math.cos(e)); return { throttle: thr, steer: Math.max(-1, Math.min(1, (Math.max(-0.69, Math.min(0.69, 1.6 * e)) - S.gamma) * 4)) }; };
      D.action('belt'); D.action('park'); D.action('gear-AV');
    });
    const tag = `${W}x${H}`;
    const shot = async (name) => {
      const info = await p.evaluate(() => { const L = __log.filter((r) => r.truck != null).slice(-1)[0] || {}; return { shot: app.drive.cams.shotName, side: app.drive.cams.s.side, a: app.drive.cams.s.a, truck: L.truck, zone: L.truckZone, vis: L.loaderVis }; });
      const f = path.join(OUT, `${tag}-${name}.png`);
      await p.screenshot({ path: f });
      if (process.env.MASK) { const u = await p.evaluate(() => { window.__wantMask = true; __measure(); return window.__mask; }); fs.writeFileSync(path.join(OUT, `mask-${tag}-${name}.png`), Buffer.from(u.split(',')[1], 'base64')); }
      console.log(tag, name, JSON.stringify(info));
    };
    // A. route vers le camion, godet levé, caméra imposée du côté de la cabine du camion (gauche du chargeur)
    await p.evaluate(() => {
      const S = app.drive.sim, D = app.drive; __run(0.5, { brake: 1 }); app.drive.yard.walker.reset();
      S.x = 9.1; S.z = -6.65; S.psi = -Math.PI / 2; S.gamma = 0; S.v = 0; S.lift = 0.3; S.curl = 0.6; S.load = 3; S.joint();
      __run(1.5, () => ({ ...__steerTo(9.1, 15, 0.7)(), lift: S.lift < 0.9 ? 1 : 0 }));
      D.cams.s.side = -1; D.cams.s.decide = true; __mark('route');
      __run(6, () => ({ ...__steerTo(9.1, 15, 0.7)(), lift: S.lift < 0.9 ? 1 : 0 }), () => D.cams.shotName === 'approche');
      __mark('approche');
    });
    // séquence du changement de côté (début du plan d'approche)
    for (const k of [0, 1, 2, 3, 4, 6]) {
      await shot(`A${k}-approche+${(k * 0.25).toFixed(2)}s`);
      await p.evaluate(() => { const S = app.drive.sim; __run(0.25, () => ({ ...__steerTo(9.1, 15, 0.4)(), lift: S.lift < 0.98 ? 1 : 0 }), () => S.overBed || S.contact); });
    }
    await p.evaluate(() => { const S = app.drive.sim; __run(15, () => ({ ...__steerTo(9.1, 15, 0.4)(), lift: S.lift < 0.98 ? 1 : 0 }), () => S.overBed || S.contact || Math.hypot(S.jx - 9.1, S.jz - 15) < 8.5); });
    await shot('B-approche-proche');
    // C. déversement (devant la benne)
    await p.evaluate(() => {
      const S = app.drive.sim; __run(1, { brake: 1 });
      S.load = Math.max(S.load, 3); S.curl = 0.6; S.lift = 1; S.psi = -Math.PI / 2; S.x = 9.1; S.z = 10.2 - 1.65; S.v = 0; S.joint();
      __mark('deversement');
      __run(1.5, { curl: -0.5, brake: 1 });
    });
    await shot('C-deversement');
    await p.evaluate(() => { __run(1.5, { curl: -0.5, brake: 1 }); });
    await shot('C2-deversement-fin');
    // D. recul depuis le camion (changement de marche), en braquant
    await p.evaluate(() => { const D = app.drive; __run(1, { curl: 1, brake: 1 }); D.action('gear-AR'); __mark('recul'); });
    for (const k of [0, 1, 2, 3, 4, 6]) {
      await p.evaluate(() => { __run(0.25, { throttle: 0.6, steer: -0.8, lift: -1 }); });
      await shot(`D${k}-recul+${((k + 1) * 0.25).toFixed(2)}s`);
    }
    await p.evaluate(() => { __run(2.5, { throttle: 0.6, steer: -0.8, lift: -1 }); });
    await shot('D9-recul-loin');
    // E. recul depuis le camion, braqué de l'autre côté
    await p.evaluate(() => {
      const S = app.drive.sim, D = app.drive; __run(1, { brake: 1 }); D.action('gear-AV'); __run(1, { brake: 1 });
      S.load = 0; S.curl = -0.5; S.lift = 1; S.psi = -Math.PI / 2; S.x = 9.1; S.z = 10.2 - 1.65; S.v = 0; S.joint(); __run(1.5, { brake: 1 });
      D.action('gear-AR'); __mark('recul2');
      __run(2.5, { throttle: 0.6, steer: 0.8, lift: -1 });
    });
    await shot('E-recul-droite');
    // F. changement de côté imposé : route le long de la clôture, puis demi-tour vers l'autre bord (marche arrière)
    await p.evaluate(() => {
      const S = app.drive.sim, D = app.drive; __run(1, { brake: 1 }); D.action('gear-AV');
      S.psi = 0; S.gamma = 0; S.x = -24; S.z = 4; S.v = 0; S.lift = 0.1; S.curl = 0.2; S.load = 0; S.joint(); __run(1.5, { brake: 1 });
      __run(4, { throttle: 0.7 }); D.cams.s.side = -1; D.cams.s.decide = true; __run(1.5, { throttle: 0.7 }); __mark('force');
      D.cams.s.side = -D.cams.s.side; D.cams.s.decide = true;
    });
    for (const k of [0, 1, 2, 3, 4, 6]) {
      await shot(`F${k}-force+${(k * 0.25).toFixed(2)}s`);
      await p.evaluate(() => { __run(0.25, { throttle: 0.7 }); });
    }
    const log = await p.evaluate(() => __log);
    fs.writeFileSync(path.join(OUT, `${tag}-log.json`), JSON.stringify(log));
    // résumé : couverture du camion et visibilité du chargeur par phase ; durée des changements de côté
    const phases = {}; let ph = 'debut';
    const sw = [];
    let prevSide = null, swStart = null, aPrev = null;
    for (const r of log) {
      if (r.mark) { ph = r.mark; continue; }
      const P = phases[ph] || (phases[ph] = { n: 0, tMax: 0, tMean: 0, zMax: 0, visMin: 1, overThird: 0 });
      if (r.truck != null) { P.n++; P.tMax = Math.max(P.tMax, r.truck); P.zMax = Math.max(P.zMax, r.truckZone); P.tMean += r.truck; P.visMin = Math.min(P.visMin, r.loaderVis); if (r.truckZone > 0.33) P.overThird++; }
      if (prevSide != null && r.side != null && r.side !== prevSide) swStart = { t: r.t, a0: aPrev, ph };
      if (swStart && aPrev != null && Math.abs(r.a - aPrev) < 0.004 && r.t - swStart.t > 0.05) { sw.push({ ph: swStart.ph, t: swStart.t, dur: +(r.t - swStart.t).toFixed(2), da: +Math.abs(r.a - swStart.a0).toFixed(2) }); swStart = null; }
      if (r.side != null) prevSide = r.side; aPrev = r.a;
    }
    for (const k in phases) { const P = phases[k]; P.tMean = +(P.tMean / Math.max(1, P.n)).toFixed(3); }
    summary[tag] = { phases, switches: sw, cuts: log.length ? log[log.length - 1].cut : 0 };
    console.log(tag, JSON.stringify(summary[tag], null, 1));
    if (errs.length) console.log('ERREURS', errs.slice(0, 5));
    await p.context().close();
  }
  fs.writeFileSync(path.join(OUT, 'summary.json'), JSON.stringify(summary, null, 1));
  await b.close();
})();

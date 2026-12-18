// npm run test:cadrage [taille] — Vue 3D des pièces (section « Le chargeur ») : pour chaque pièce et chaque
// taille d'écran, vérifie que
//  - le centre de la pièce tombe au centre de la partie visible de la zone 3D (pas sous un panneau) ;
//  - la pièce occupe une grande part de cette zone (35 à 100 % de la largeur ou de la hauteur), sans être coupée ;
//  - la pièce n'est pas masquée par une autre pièce (lancer de rayons, src/cadrage.js).
// Vues choisies dans SHOW (src/explore.js). CAPT=<dossier> : une capture de la vue de chaque pièce.
// Captures des cas fautifs : tests/captures/cadrage-<taille>-<pièce>.png
const path = require('path');
const fs = require('fs');
const { chromium, devices } = require('playwright');
const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(__dirname, 'captures');
const SIZES = [
  ['bureau-1912', { viewport: { width: 1912, height: 905 } }],
  ['bureau-1440', { viewport: { width: 1440, height: 800 } }],
  ['ipad', { ...devices['iPad (gen 7) landscape'] }],
  ['iphone-l', { ...devices['iPhone 13 landscape'] }],
];
const only = process.argv[2];
const CAPT = process.env.CAPT;
fs.mkdirSync(OUT, { recursive: true });
if (CAPT) fs.mkdirSync(CAPT, { recursive: true });

// mesure dans la page : centre et taille de la pièce dans la zone visible, part vue sans obstacle
const MEASURE = () => {
  const E = window.app.explorer, m = window.app.machine, cam = window.app.camera, f = E.framing(), Z = f.zone;
  let l = 1e9, r = -1e9, t = 1e9, b = -1e9;
  // vue combinée : la pièce et ce qu'elle fait bouger doivent rester entières dans le cadre
  for (const o of [f.id, ...(f.with || [])].flatMap((k) => m.parts[k] || [])) o.traverse((x) => {
    if (!x.isMesh || !x.geometry) return;
    const pos = x.geometry.attributes.position, step = Math.max(1, Math.floor(pos.count / 200));
    for (let i = 0; i < pos.count; i += step) {
      const v = pos.array, q = cam.position.clone().set(v[i * 3], v[i * 3 + 1], v[i * 3 + 2]).applyMatrix4(x.matrixWorld).project(cam);
      if (q.z > 1) continue;
      const sx = (q.x * 0.5 + 0.5) * Z.W, sy = (-q.y * 0.5 + 0.5) * Z.H;
      l = Math.min(l, sx); r = Math.max(r, sx); t = Math.min(t, sy); b = Math.max(b, sy);
    }
  });
  return {
    id: f.id, dx: +((f.x - Z.x) / Z.w - 0.5).toFixed(3), dy: +((f.y - Z.y) / Z.h - 0.5).toFixed(3),
    fill: +Math.max((r - l) / Z.w, (b - t) / Z.h).toFixed(2),
    out: +Math.max(0, (Z.x - l) / Z.w, (r - Z.x - Z.w) / Z.w, (Z.y - t) / Z.h, (b - Z.y - Z.h) / Z.h).toFixed(2),
    combo: !!f.combo, vis: +f.vis.toFixed(2), dist: +E.fitDist.toFixed(2), diag: +m.bounds(f.id).getSize(cam.position.clone()).length().toFixed(2),
    zone: { x: Z.x, y: Z.y, w: Z.w, h: Z.h },
  };
};

(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader'] });
  const bad = [];
  let n = 0;
  await Promise.all(SIZES.filter(([name]) => !only || name === only).map(async ([name, opt]) => {
    const ctx = await b.newContext({ ...opt, deviceScaleFactor: 1 });
    const p = await ctx.newPage();
    p.on('pageerror', (e) => bad.push({ size: name, err: e.message }));
    await p.goto('file://' + ROOT + '/index.html', { timeout: 180000 });
    await p.waitForFunction(() => window.app && window.app.ready3D, null, { timeout: 180000, polling: 250 });
    await p.evaluate(() => { const a = window.app; a.renderer.shadowMap.enabled = false; a.settings.student = false; a.inviteQuiz = () => {}; a.selectTab('discover'); a.explorer.setFilter('all'); });
    await p.waitForTimeout(800);
    const list = await p.evaluate(() => [...document.querySelectorAll('.xp-item[data-part]')].map((e) => +e.dataset.part));
    let k = 0;
    for (const i of list) {
      k++;
      await p.evaluate((i) => { const E = window.app.explorer; E.select(i); E.snap = true; for (let k = 0; k < 4; k++) E.update(1 / 30); }, i);
      const r = await p.evaluate(MEASURE);
      n++;
      const why = [];
      if (r.id !== 'chargeur') {
        if (Math.abs(r.dx) > 0.08 || Math.abs(r.dy) > 0.08) why.push('pas au centre');
        // petite pièce (gyrophare, alarme) : la distance minimale garde le contexte ; au moins 20 %
        // vue combinée (commande et ce qu'elle fait bouger, comme le chariot) : mesure sur la manette, le bras et le godet
        if (r.fill < (r.diag < 0.6 && !r.combo ? 0.2 : 0.35)) why.push('trop petite');
        if (r.out > 0.03) why.push('coupée');
        if (r.vis < 0.5) why.push('masquée');
      }
      if (CAPT && name === 'bureau-1912') {
        await p.waitForTimeout(250);
        const z = r.zone, clip = await p.evaluate(() => { const c = document.body.classList.contains('xp-catalog') ? document.querySelector('#xp-view').getBoundingClientRect() : { left: 0, top: 0 }; return [c.left, c.top]; });
        await p.screenshot({ path: path.join(CAPT, `piece-${String(k).padStart(2, '0')}-${r.id}.png`), clip: { x: clip[0] + z.x, y: clip[1] + z.y, width: z.w, height: z.h } });
        fs.appendFileSync(path.join(CAPT, 'mesures.jsonl'), JSON.stringify(r) + '\n');
      }
      if (why.length) { bad.push({ size: name, why: why.join(', '), ...r, zone: undefined }); await p.screenshot({ path: path.join(OUT, `cadrage-${name}-${r.id}.png`) }); }
      if (process.env.V) console.log(name, JSON.stringify({ ...r, zone: undefined }));
    }
    await ctx.close();
  }));
  await b.close();
  console.log(`Cadrage des pièces : ${n} vues vérifiées, ${bad.length} fautive(s)`);
  for (const x of bad) console.log(JSON.stringify(x));
  process.exit(bad.length ? 1 : 0);
})();

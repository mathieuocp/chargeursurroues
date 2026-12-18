// Images des cartes des défis (assets/cartes/ex-<id>.jpg, 800 × 550) et de la carte « 3 · Pratiquer » (assets/conduite.jpg)
// à partir de la scène 3D actuelle.
// Chaque image montre le défi pendant sa démonstration (pilote automatique), avec le décor du jour.
// À relancer après toute modification de l'environnement 3D (chantier, camion, trémie, rampe, personnages) :
// critère « Images des cartes à jour » de la grille de parité.
// Usage : npm run build && node tools/cartes.js [id …]   (Playwright requis : npm i --no-save playwright)
const path = require('path');
const http = require('http');
const fs = require('fs');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '..');

// moment de la démonstration (s) et position de la caméra (m) par rapport au chargeur :
// d = distance, h = hauteur, a = angle autour du chargeur (degrés, 0 = derrière, 90 = à sa gauche), y = hauteur visée
const PLANS = {
  depart: { t: 8, d: 12, h: 6, a: 135, y: 1.2 },
  cones: { t: 22, d: 13, h: 8, a: 150, y: 1 },
  truck: { t: 85.4, d: 14, h: 7, a: 125, y: 1.8 },
  hopper: { t: 131.5, d: 14, h: 7, a: 125, y: 2 },
  ramp: { t: 84, d: 13, h: 6.5, a: 110, y: 1.6 },
  // carte « 3 · Pratiquer » (assets/conduite.jpg, 1200 × 600) : le godet entre dans le tas, défi « Charger le camion »
  conduite: { ex: 'truck', t: 22.5, d: 9, h: 4.2, a: 125, y: 1.5, file: 'assets/conduite.jpg', w: 1200, hgt: 600 },
  pedestrian: { t: 33, d: 13, h: 7, a: 140, y: 1.2 },
};

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.glb': 'model/gltf-binary' };
const server = http.createServer((q, s) => {
  const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { s.writeHead(404); s.end(); return; }
  s.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(s);
});

(async () => {
  await new Promise((r) => server.listen(0, r));
  const url = `http://localhost:${server.address().port}/index.html`;
  const only = process.argv.slice(2);
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 800, height: 550 }, deviceScaleFactor: 1 });
  p.on('pageerror', (e) => console.error('Erreur de la page :', e.message));
  await p.addInitScript(() => { try { localStorage.setItem('chargeur-tourSeen', '1'); } catch (e) { /* */ } });
  await p.goto(url);
  await p.waitForFunction(() => window.app && window.app.ready3D && window.app.machine);
  await p.addStyleTag({ content: '#drive, #hud, #side-nav, #menu, #narr-ctl, #narr-dock, .screen, #toast, #m-tabbar, #nav-toggle, .tour-pop { display: none !important; }' });
  const ids = [...(await p.evaluate(() => app.EXERCISES.map((e) => e.id))), 'conduite'];
  for (const id of ids) {
    if (only.length && !only.includes(id)) continue;
    const pl = PLANS[id] || { t: 10, d: 12, h: 6.5, a: 130, y: 1.4 };
    await p.setViewportSize({ width: pl.w || 800, height: pl.hgt || 550 });
    await p.evaluate(({ id, pl }) => {
      const a = window.app, ex = a.EXERCISES.find((e) => e.id === (pl.ex || id));
      a.narrator.setEnabled && a.narrator.setEnabled(false);
      a.drive.start(ex, null, { demo: true });
      // la démonstration avance par pas fixes, sans attendre l'image (rendu sans écran lent)
      for (let i = 0, n = Math.round(pl.t * 60); i < n && a.mode === 'drive'; i++) a.drive.update(1 / 60);
      a.mode = 'shot';
      const root = a.machine.root, pos = root.position, yaw = root.rotation.y + (pl.a * Math.PI) / 180;
      // derrière le chargeur = −z local (avant du chargeur = +z local)
      a.camera.position.set(pos.x - Math.sin(yaw) * pl.d, pl.h, pos.z - Math.cos(yaw) * pl.d);
      a.camera.lookAt(pos.x, pl.y, pos.z);
      a.camera.aspect = innerWidth / innerHeight; a.camera.updateProjectionMatrix();
    }, { id, pl });
    await p.waitForTimeout(700);
    const file = pl.file || `assets/cartes/ex-${id}.jpg`;
    await p.screenshot({ path: path.join(ROOT, file), type: 'jpeg', quality: 84 });
    console.log('✔', file);
    await p.evaluate(() => { const a = window.app; a.mode = 'drive'; a.drive.exit && a.drive.exit(); });
  }
  await b.close();
  server.close();
})();

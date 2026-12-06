// Image de l'accueil (assets/chargeur.png) : capture du modèle 3D du chargeur.
// Usage : npm run capture (le site doit être servi sur http://localhost:8765, ex. python3 -m http.server 8765).
// Playwright : npm i --no-save playwright (version accordée au Chromium installé).
const path = require('path');
const { chromium } = require('playwright');
(async () => {
  const out = path.resolve(__dirname, '..', 'assets', 'chargeur.png');
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 1200, height: 750 }, deviceScaleFactor: 1 });
  await p.goto(process.env.URL || 'http://localhost:8765/index.html?capture');
  await p.waitForFunction(() => window.app && window.app.machine);
  await p.addStyleTag({ content: '#menu, #side-nav, #loading, #flash { display: none !important; }' });
  await p.evaluate(() => {
    const a = window.app;
    a.mode = 'shot';
    a.machine.update({ lift: 0.06, curl: 0.18, steer: 0 }, 0);
    a.camera.aspect = innerWidth / innerHeight; a.camera.fov = 32; a.camera.updateProjectionMatrix();
    a.camera.position.set(9.4, 3.4, -10.6);
    a.camera.lookAt(1.3, 1.45, 0);
  });
  await p.waitForTimeout(800);
  await p.screenshot({ path: out });
  await b.close();
  require('child_process').execFileSync('python3', ['-I', '-c', 'import sys; from PIL import Image; Image.open(sys.argv[1]).save(sys.argv[2], quality=86)', out, out.replace(/\.png$/, '.webp')]);   // version WebP servie par la page
  console.log('Image enregistrée :', out);
})();

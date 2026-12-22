// Détection de la manette (src/gamepad.js, src/sim-input.js), avec des manettes simulées : fiche de départ, visite
// guidée, deux appareils branchés, manette non standard. Usage : node tests/manette.js (Playwright requis)
const path = require('path');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '..');
let fails = 0;
const check = (good, m) => { if (good) console.log('✔ ' + m); else { fails++; console.error('✖ ' + m); } };
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader'] });
  const p = await b.newPage({ viewport: { width: 1000, height: 650 } });
  const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  await p.addInitScript(() => {
    window.PADS = [];
    navigator.getGamepads = () => window.PADS;
    window.mk = (id, index, mapping = 'standard', n = 4) => ({ id, index, mapping, connected: true, axes: Array(n).fill(0), buttons: Array.from({ length: 17 }, () => ({ pressed: false, value: 0 })) });
    window.press = (g, i, on) => { g.buttons[i] = { pressed: on, value: on ? 1 : 0 }; };
  });
  await p.goto('file://' + path.join(ROOT, 'index.html'));
  await p.waitForFunction(() => window.app && app.ready3D, null, { timeout: 60000 });
  const r = await p.evaluate(async () => {
    app.render = () => {};
    const out = {}, D = app.drive, wait = (ms) => new Promise((f) => setTimeout(f, ms));
    // fiche de départ : clavier, puis bouton de manette
    app.settings.inspection = false; app.openDrive(app.EXERCISES[0]);
    out.kb = app.briefDev;
    const X = mk('Xbox test', 1); PADS = [null, X]; press(X, 0, true); await wait(500);
    out.brief = app.briefDev; press(X, 0, false); await wait(200);
    // conduite : panneau Commandes de la manette, articulation
    D.start(app.EXERCISES[0]); D.tour.close(); await wait(300); D.tour.close(); await wait(300);
    out.cmd = document.querySelector('#dr-cmd-mode').textContent;
    // un appareil inactif, premier de la liste, ne prend pas la place
    const V = mk('Volant virtuel', 0); PADS = [V, X];
    X.axes[0] = -1; out.steer = D.input.get().steer; X.axes[0] = 0; D.input.get();
    V.axes[0] = 1; out.other = D.input.get().steer; V.axes[0] = 0;
    // manette débranchée puis rebranchée pendant la visite
    PADS = []; D.input.get(); D.setPause(false);
    D.tour.start(); PADS = [null, X]; D.update(1 / 60); D.tour.close();
    document.querySelector('#dr-msgs').innerHTML = ''; D.msgT = {}; D.msg = null; D.update(1 / 60);
    out.msg = document.querySelector('#dr-msgs').textContent;
    // Firefox : gâchettes sous forme d'axes
    const F = mk('045e-028e-Xbox', 2, '', 8); PADS = [null, null, F]; D.input.get(); F.axes[5] = 1;
    out.ff = D.input.get().throttle;
    D.exit(); return out;
  });
  check(r.kb === 'kb' && r.brief === 'pad', `fiche de départ : clavier, puis manette dès l'appui (${r.kb} → ${r.brief})`);
  check(r.cmd === 'Manette', `conduite : panneau Commandes « ${r.cmd} »`);
  check(r.steer > 0.9 && r.other < -0.9, `deux appareils : la dernière manette manipulée est utilisée (${r.steer} ; ${r.other})`);
  check(/Manette connectée/.test(r.msg), `manette branchée pendant la visite : « ${r.msg} »`);
  check(r.ff > 0.9, `manette non standard (Firefox) : accélérateur ${r.ff}`);
  check(!errs.length, `aucune erreur de page ${errs.join(' | ')}`);
  await b.close(); process.exit(fails ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });

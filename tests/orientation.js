// Test d'orientation (Playwright) : les vues, les caméras et les commandes ne sont ni inversées ni en miroir.
// Repère du modèle : x vers l'avant (godet), y vers le haut, z vers la droite de l'opérateur assis face au godet
// (porte et marches à gauche, -z). Chaque vérification projette des pièces à l'écran et compare leurs positions.
// - Pièces : vue de côté gauche = godet à GAUCHE de l'écran, marches vers la caméra ; côté droit = godet à DROITE ;
//   avant = godet vers la caméra, marches (gauche de l'opérateur) à droite de l'écran ; arrière = contrepoids vers
//   la caméra, marches à gauche ; dessus = godet à droite, marches en haut ; isométrique = avant droit ; gros plan
//   = pièce au centre.
// - Conduite : caméras arrière, cabine et dessus : godet devant, au centre ; articuler à gauche déplace le godet
//   vers la gauche de l'écran (vue cabine : le regard suit l'articulation, le godet reste au centre) ; la marche avant éloigne le chargeur vers l'avant (vers le haut en vue de dessus),
//   la marche arrière le ramène ; lever monte le godet ; caver relève la lame.
// - Commandes : clavier, manette (disposition standard), boutons à l'écran et boutons de la vue 3D.
// - Accueil : la caméra qui tourne ne donne pas une image en miroir.
// Usage : npm run test:orientation   (captures : tests/captures/orientation-*.png)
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
const check = (cond, msg, data) => (cond ? ok(msg) : fail(`${msg} ${data ? JSON.stringify(data) : ''}`));

// fonctions injectées dans la page : centre d'une pièce, projection à l'écran (x, y de −1 à 1) et distance à la caméra
const HELPERS = () => {
  const V = app.machine.root.position.constructor;
  window.__c = (id) => { app.machine.root.updateMatrixWorld(true); const b = app.machine.bounds(id); return b.getCenter(new V()); };
  window.__p = (id, cam = app.camera) => {
    cam.updateMatrixWorld(true);
    const w = __c(id), n = w.clone().project(cam);
    return { x: +n.x.toFixed(3), y: +n.y.toFixed(3), d: +w.distanceTo(cam.position).toFixed(3) };
  };
  // marches de la porte (châssis arrière, côté gauche de l'opérateur) : point du modèle, projeté à l'écran
  window.__step = (cam = app.camera) => {
    app.machine.root.updateMatrixWorld(true); cam.updateMatrixWorld(true);
    const w = new V(-0.62, 0.8, -0.98).applyMatrix4(app.machine.rear.matrixWorld), n = w.clone().project(cam);
    return { x: +n.x.toFixed(3), y: +n.y.toFixed(3), d: +w.distanceTo(cam.position).toFixed(3), z: +w.z.toFixed(3) };
  };
};

(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader'] });
  const c = await b.newContext({ viewport: { width: 1920, height: 1080 } });
  const p = await c.newPage();
  const errs = [];
  p.on('pageerror', (e) => errs.push(e.message));
  await p.goto(URL);
  await p.waitForFunction(() => window.app && window.app.mode && window.app.ready3D, null, { timeout: 120000, polling: 250 });
  await p.evaluate(() => { app.renderer.shadowMap.enabled = false; app.renderer.setPixelRatio(1); });
  p.setDefaultTimeout(120000);
  await p.evaluate(HELPERS);

  // ---------------------------------------------------------------- 1. axes du modèle
  const ax = await p.evaluate(() => {
    const m = app.machine;
    m.root.position.set(0, 0, 0); m.root.rotation.set(0, 0, 0);
    m.update({ lift: 0.08, curl: 0.25, steer: 0 }, 0);
    const g = __c('godet'), cw = __c('contrepoids'), st = __step(), gy = __c('gyrophare'), cab = __c('cabine');
    m.root.updateMatrixWorld(true);
    const det = m.root.matrixWorld.determinant();
    m.update({ lift: 0.08, curl: 0.25, steer: 0.5 }, 0); const gL = __c('godet');
    m.update({ lift: 0.08, curl: 0.25, steer: -0.5 }, 0); const gR = __c('godet');
    m.update({ lift: 1, curl: 0.25, steer: 0 }, 0); const gUp = __c('godet');
    m.update({ lift: 0.5, curl: 0.6, steer: 0 }, 0); const lameIn = __c('lame');
    m.update({ lift: 0.5, curl: -0.6, steer: 0 }, 0); const lameOut = __c('lame');
    m.update({ lift: 0.08, curl: 0.25, steer: 0 }, 0);
    return { gx: g.x, cwx: cw.x, stz: st.z, gyy: gy.y, gyz: gy.z, cabx: cab.x, det, gLz: gL.z, gRz: gR.z, gUp: gUp.y - g.y, lame: lameIn.y - lameOut.y };
  });
  check(ax.gx > 2 && ax.cwx < -2, 'modèle : godet à l\'avant (+x), contrepoids à l\'arrière (−x)', ax);
  check(ax.stz < -0.3, 'modèle : marches et porte du côté gauche de l\'opérateur (−z)', ax);
  check(ax.cabx < 0 && ax.gyy > 3, 'modèle : cabine sur le châssis arrière, gyrophare sur le toit', ax);
  check(ax.det > 0, 'modèle : pas de miroir (déterminant positif)', ax);
  check(ax.gLz < -0.3 && ax.gRz > 0.3, 'modèle : articulation + = châssis avant vers la gauche de l\'opérateur', ax);
  check(ax.gUp > 1, 'modèle : lever monte le godet', ax);
  check(ax.lame > 0.2, 'modèle : caver relève la lame, déverser l\'abaisse', ax);

  // ---------------------------------------------------------------- 2. vues des pièces
  await p.evaluate(() => { app.selectTab('discover'); app.explorer.select(0); });
  await p.waitForTimeout(500);
  const VIEWS = ['gauche', 'cote', 'face', 'arriere', 'dessus', 'iso'];
  const views = {};
  for (const v of VIEWS) {
    views[v] = await p.evaluate((v) => {
      const E = app.explorer; E.anim = null; E.pose = { lift: 0.08, curl: 0.25, steer: 0 };
      E.setView(v); E.snap = true; E.update(1 / 60); E.snap = true; E.update(1 / 60);
      return { g: __p('godet'), cw: __p('contrepoids'), st: __step(), all: __p('chargeur'), camY: app.camera.position.y };
    }, v);
    await p.waitForTimeout(1500);
    await p.screenshot({ path: path.join(OUT, `orientation-vue-${v}.png`) });
  }
  const V = views;
  check(V.gauche.g.x < V.gauche.cw.x && V.gauche.st.d < V.gauche.all.d, 'vue Côté gauche : godet à gauche de l\'écran, marches vers la caméra', V.gauche);
  check(V.cote.g.x > V.cote.cw.x && V.cote.st.d > V.cote.all.d, 'vue Côté droit : godet à droite de l\'écran, marches cachées', V.cote);
  check(V.face.g.d < V.face.cw.d && V.face.st.x > V.face.all.x, 'vue Avant : godet vers la caméra, gauche de l\'opérateur à droite de l\'écran', V.face);
  check(V.arriere.cw.d < V.arriere.g.d && V.arriere.st.x < V.arriere.all.x, 'vue Arrière : contrepoids vers la caméra, gauche de l\'opérateur à gauche de l\'écran', V.arriere);
  check(V.dessus.camY > 8 && V.dessus.g.x > V.dessus.cw.x && V.dessus.st.y > V.dessus.all.y, 'vue Dessus : vue d\'en haut, godet à droite, côté gauche en haut', V.dessus);
  check(V.iso.g.d < V.iso.cw.d && V.iso.st.d > V.iso.all.d, 'vue Isométrique : trois quarts avant droit', V.iso);
  const close = await p.evaluate(() => {
    const E = app.explorer, i = window.__parts ? 0 : [...document.querySelectorAll('.xp-item[data-part]')].findIndex((b) => /Godet/.test(b.textContent));
    E.select(+document.querySelectorAll('.xp-item[data-part]')[i].dataset.part);
    E.setView('proche'); for (let k = 0; k < 120; k++) E.update(1 / 30);
    return __p('godet');
  });
  await p.waitForTimeout(800);
  await p.screenshot({ path: path.join(OUT, 'orientation-vue-proche.png') });
  check(Math.abs(close.x) < 0.5 && Math.abs(close.y) < 0.6, 'vue Gros plan : la pièce choisie est au centre de l\'image', close);

  // boutons de mouvement de la vue 3D
  const mv = await p.evaluate(() => {
    const E = app.explorer, r = {};
    for (const [k, key] of [['left', 'steer'], ['right', 'steer'], ['up', 'lift'], ['down', 'lift'], ['curlIn', 'curl'], ['curlOut', 'curl']]) {
      E.anim = null; E.pose = { lift: 0.5, curl: 0, steer: 0 }; E.hold = k; E.animate(0.5); E.hold = null; r[k] = E.pose[key] - (key === 'lift' ? 0.5 : 0);
    }
    const lab = (k) => document.querySelector(`#xp-moves [data-mv="${k}"]`).textContent;
    return { ...r, labL: lab('left'), labR: lab('right'), labIn: lab('curlIn'), labUp: lab('up') };
  });
  check(mv.left > 0 && /Gauche/.test(mv.labL) && mv.right < 0 && /Droite/.test(mv.labR), 'vue 3D : boutons Gauche / Droite de l\'articulation', mv);
  check(mv.up > 0 && /Lever/.test(mv.labUp) && mv.down < 0 && mv.curlIn > 0 && /Caver/.test(mv.labIn) && mv.curlOut < 0, 'vue 3D : boutons Lever, Abaisser, Caver, Déverser', mv);
  // cadrage de chaque pièce : centre de la pièce dans la zone 3D visible (sous aucun panneau), pièce non masquée ;
  // après une rotation et un zoom, la pièce reste au centre (centre de rotation = centre de la pièce)
  const framing = async (page, label) => {
    const r = await page.evaluate(() => {
      const E = app.explorer, out = [];
      E.setFilter('all');
      for (const b of document.querySelectorAll('.xp-item[data-part]')) {
        E.select(+b.dataset.part); E.snap = true; for (let k = 0; k < 4; k++) E.update(1 / 30);
        const f = E.framing(), Z = f.zone;
        out.push({ id: f.id, inX: (f.x - Z.x) / Z.w, inY: (f.y - Z.y) / Z.h, vis: +f.vis.toFixed(2) });
      }
      // rotation et zoom sur le godet
      E.select([...document.querySelectorAll('.xp-item[data-part]')].findIndex((b) => /Godet/.test(b.textContent)));
      E.snap = true; E.update(1 / 30);
      E.orbit.yaw += 0.7; E.orbit.pitch += 0.2; E.orbit.dist *= 0.7; E.userZoom = true;
      for (let k = 0; k < 60; k++) E.update(1 / 30);
      const f = E.framing(), Z = f.zone;
      E.overview(); E.snap = true; E.update(1 / 30);
      return { parts: out, zoom: { inX: (f.x - Z.x) / Z.w, inY: (f.y - Z.y) / Z.h } };
    });
    const bad = r.parts.filter((q) => Math.abs(q.inX - 0.5) > 0.08 || Math.abs(q.inY - 0.5) > 0.08 || q.vis < 0.35);
    check(!bad.length, `${label} : chaque pièce (${r.parts.length}) est au centre de la zone 3D visible et non masquée`, bad);
    check(Math.abs(r.zoom.inX - 0.5) < 0.05 && Math.abs(r.zoom.inY - 0.5) < 0.05, `${label} : après rotation et zoom, la pièce reste au centre`, r.zoom);
  };
  await framing(p, 'cadrage 1920×1080');
  {
    const { devices } = require('playwright');
    const c2 = await b.newContext({ ...devices['iPhone 13 landscape'], deviceScaleFactor: 1 });
    const p2 = await c2.newPage();
    p2.on('pageerror', (e) => errs.push(e.message));
    await p2.goto(URL);
    await p2.waitForFunction(() => window.app && window.app.mode && window.app.ready3D, null, { timeout: 120000, polling: 250 });
    await p2.evaluate(() => { app.renderer.shadowMap.enabled = false; app.selectTab('discover'); });
    p2.setDefaultTimeout(120000);
    await framing(p2, 'cadrage iPhone paysage');
    await c2.close();
  }
  await p.evaluate(() => app.explorer.exit('home'));

  // ---------------------------------------------------------------- 3. accueil : caméra qui tourne
  await p.evaluate(() => app.selectTab('home'));
  await p.waitForTimeout(1500);
  const home = await p.evaluate(() => {
    const H = app.home3d; if (!H.cam || !H.center) return null;
    app.machine.update({ lift: 0.08, curl: 0.25, steer: 0 }, 0);
    const r = {};
    for (const a of [Math.PI / 2, Math.PI, 0]) {
      const C = H.center; H.cam.position.set(C.x + Math.sin(a) * 15, C.y + 4, C.z + Math.cos(a) * 15); H.cam.lookAt(C);
      r[a.toFixed(2)] = { g: __p('godet', H.cam), cw: __p('contrepoids', H.cam), st: __step(H.cam), all: __p('chargeur', H.cam) };
    }
    return r;
  });
  await p.screenshot({ path: path.join(OUT, 'orientation-accueil.png') });
  if (!home) fail('accueil : la 3D de l\'accueil ne démarre pas');
  else {
    const L = home[Math.PI.toFixed(2)], R = home['0.00'], F = home[(Math.PI / 2).toFixed(2)];
    check(L.g.x < L.cw.x && R.g.x > R.cw.x && F.st.x > F.all.x, 'accueil : même repère que la vue 3D (côté gauche : godet à gauche ; côté droit : godet à droite)', home);
  }
  // visite guidée : la caméra bouge ; en plan d'ensemble, le chargeur reste entier dans le cadre
  const tour = await p.evaluate(() => {
    const H = app.home3d; if (!H.s) return null;
    const out = { moved: 0, worst: 0, frames: 0, shots: new Set() };
    const p0 = H.cam.position.clone();
    for (let i = 0; i < 500; i++) {           // 50 s de visite, simulées par pas de 0,1 s
      H.update(0.1);
      if (H.goal && H.goal.shot) out.shots.add(H.goal.shot);
      // plan d'ensemble établi (mouvements du bras compris) : pas de plan rapproché, caméra arrivée sur sa cible
      const g = H.goal, s = H.s;
      const ov = g && !g.shot && !H.shot && Math.hypot(s.tx.x - g.target.x, s.ty.x - g.target.y, s.tz.x - g.target.z) < 0.1 && Math.abs(s.dist.x - g.dist) < 0.3;
      if (ov && i % 2 === 0) {
        const b = app.machine.bounds('chargeur'); let m = 0;
        for (const x of [b.min.x, b.max.x]) for (const y of [Math.max(0, b.min.y), b.max.y]) for (const z of [b.min.z, b.max.z]) {
          const q = b.min.clone().set(x, y, z).project(H.cam); m = Math.max(m, Math.abs(q.x), Math.abs(q.y));
        }
        out.worst = Math.max(out.worst, m); out.frames++;
      }
    }
    out.moved = H.cam.position.distanceTo(p0);
    out.shots = [...out.shots];
    return out;
  });
  if (!tour) fail('accueil : la visite guidée ne démarre pas');
  else {
    check(tour.moved > 1, 'accueil : la caméra de la visite se déplace', tour);
    check(tour.frames >= 8 && tour.worst <= 1.03, 'accueil : en plan d\'ensemble, le chargeur reste entier dans le cadre', tour);
    check(tour.shots.length >= 2, 'accueil : la visite montre des plans rapprochés', tour);
  }

  // ---------------------------------------------------------------- 4. conduite : caméras et commandes
  await p.evaluate(() => {
    app.selectTab('drive'); app.drive.start();
    const D = app.drive; window.__cur = {};
    D.__get = D.input.get.bind(D.input);
    D.input.get = () => ({ throttle: 0, brake: 0, steer: 0, lift: 0, curl: 0, ...window.__cur });
    window.__run = (sec, inp) => { for (let t = 0; t < sec; t += 1 / 30) { window.__cur = inp || {}; D.update(1 / 30); } window.__cur = {}; };
  });
  const cams = {};
  for (const [i, name] of [[1, 'arriere'], [2, 'cabine'], [4, 'dessus']]) {
    cams[name] = await p.evaluate((i) => {
      const D = app.drive, S = D.sim;
      D.restart(); S.belt = true; S.park = true; D.cams.set(i); D.cams.blend = null; D.cams.snap = true;
      __run(0.5, {});
      const a = { g: __p('godet'), j: __p('articulation'), cw: __p('contrepoids') };
      __run(1.5, { steer: 1 });
      const gamma = S.gamma;
      const b = { g: __p('godet'), j: __p('articulation'), cw: __p('contrepoids') };
      __run(3, { steer: -1 }); __run(1.5, { steer: 1 });
      return { a, b, gamma, gammaBack: S.gamma };
    }, i);
    await p.waitForTimeout(600);
    await p.screenshot({ path: path.join(OUT, `orientation-conduite-${name}.png`) });
  }
  for (const [n, C] of Object.entries(cams)) {
    check(Math.abs(C.a.g.x) < 0.3 && Math.abs(C.a.g.y) < 1 && (n !== 'dessus' || C.a.g.y > C.a.cw.y), `conduite, vue ${n} : godet devant, au centre${n === 'dessus' ? ', avant vers le haut de l\'écran' : ''}`, C.a);
    // vue de dessus : la caméra suit l'axe moyen des deux châssis. À l'arrêt, l'avant pivote à gauche et
    // l'arrière à droite (chacun environ la moitié de l'angle) : le godet et le contrepoids vont vers
    // l'intérieur du virage (à gauche) ; la caméra reste centrée sur l'articulation
    if (n === 'dessus') check(C.gamma > 0.3 && C.b.g.x < C.a.g.x - 0.03 && C.b.cw.x < C.a.cw.x - 0.01, `conduite, vue ${n} : articuler à gauche : le godet et le contrepoids vont vers la gauche (intérieur du virage)`, C);
    // vue cabine : la cabine est sur le châssis arrière et le regard suit l'articulation (vers où pointe le châssis
    // avant) : articulé à gauche, le godet reste près du centre et l'articulation (châssis arrière) glisse à droite
    else if (n === 'cabine') check(C.gamma > 0.3 && Math.abs(C.b.g.x) < 0.25 && C.b.j.x > C.a.j.x + 0.1, `conduite, vue ${n} : articuler à gauche tourne le regard à gauche (godet au centre, châssis arrière vers la droite de l'écran)`, C);
    else check(C.gamma > 0.3 && C.b.g.x < C.a.g.x - 0.05, `conduite, vue ${n} : articuler à gauche déplace le godet vers la gauche de l'écran`, C);
  }
  // Caméraman et Godet : le chargeur (godet et contrepoids) reste dans le cadre ; vue Godet : godet près du centre
  const auto = await p.evaluate(() => {
    const D = app.drive, S = D.sim, r = {};
    for (const [i, n] of [[0, 'cameraman'], [3, 'godet']]) {
      D.restart(); S.belt = true; S.park = false; D.action('gear-AV'); D.cams.set(i); D.cams.blend = null; D.cams.snap = true;
      __run(2, { throttle: 0.6 }); __run(1.5, { throttle: 0.4, steer: 1 });
      r[n] = { g: __p('godet'), cw: __p('contrepoids'), label: document.querySelector('#dr-cam').textContent };
    }
    // fondu d'une vue à l'autre : pas de saut d'image (la caméra se déplace peu en 1/30 s)
    D.cams.set(1); const p0 = app.camera.position.clone(); __run(1 / 30, {}); r.jump = app.camera.position.distanceTo(p0);
    return r;
  });
  const inFrame = (q) => Math.abs(q.x) < 1 && Math.abs(q.y) < 1;
  check(inFrame(auto.cameraman.g) && inFrame(auto.cameraman.cw) && auto.cameraman.label === 'Cinéma', 'conduite, vue Cinéma : le godet et le contrepoids restent dans le cadre', auto.cameraman);
  check(Math.abs(auto.godet.g.x) < 0.5 && Math.abs(auto.godet.g.y) < 0.6 && auto.godet.label === 'Godet', 'conduite, vue Godet : le godet est près du centre de l\'image', auto.godet);
  check(auto.jump < 1.5, 'conduite : passage d\'une vue à l\'autre en fondu (pas de saut)', auto);
  await p.screenshot({ path: path.join(OUT, 'orientation-conduite-cameraman.png') });

  // exercices notés : cartes, étapes, cibles au sol (deux au plus), plan, note
  const exr = await p.evaluate(() => {
    const D = app.drive, out = { n: app.EXERCISES.length, ex: [] };
    for (const ex of app.EXERCISES) {
      D.start(ex);
      __run(0.2, {});
      const tg = D.yard.targets.items.filter((t) => t.t.visible).length;
      const c = document.querySelector('#dr-map-c'), px = c.getContext('2d').getImageData(c.width / 2, c.height / 2, 1, 1).data[3];
      out.ex.push({ id: ex.id, title: document.querySelector('#dr-mis-t').textContent, step: document.querySelector('#dr-mis-d').textContent, tg, map: px, contact: D.sim.contact });
    }
    // exercice 1 : prêt à rouler : on passe à l'étape 2 (l'inspection avant usage se fait avant, avec les cartes)
    D.start(app.EXERCISES[0]); __run(0.2, {});
    const insp = !document.querySelector('#dr-top [data-dact="inspect"]'); D.action('belt'); D.action('park'); D.action('gear-AV'); __run(0.2, {});
    out.flow = { insp, step: D.step, score: D.score() };
    // faute : piéton heurté arrête l'exercice
    D.restart(); const W = D.yard.walker, S = D.sim; S.belt = true; S.park = false; D.action('gear-AV');
    W.wait = 99; W.x = S.frontPt(4.2, 0)[0]; W.z = S.frontPt(4.2, 0)[1]; __run(3, { throttle: 1 });
    out.ped = !document.querySelector('#dr-over').classList.contains('hidden');
    document.querySelector('#dr-over').classList.add('hidden');
    D.start(null);
    return out;
  });
  check(exr.n >= 4 && exr.n <= 8, 'exercices : entre 4 et 8 exercices notés', exr.n);
  for (const e of exr.ex) check(e.title.length > 3 && e.step.length > 10 && e.tg <= 2 && e.map > 0 && !e.contact, `exercice « ${e.id} » : consigne, au plus deux cibles, plan dessiné, départ sans contact`, e);
  check(exr.flow.insp && exr.flow.step === 1 && exr.flow.score === 100, 'exercice 1 : prêt à rouler : étape 2, note 100 ; pas d\'inspection en 3D au simulateur', exr.flow);
  check(exr.ped, 'conduite : heurter le piéton arrête la conduite (bilan)', exr);

  // tableau de bord : articulation à gauche = avant du chargeur penché vers la gauche dans le schéma Équilibre
  const dash = await p.evaluate(() => {
    const D = app.drive; D.restart(); D.sim.park = true; __run(1, { steer: 1 });
    return D.dataPanel && D.dataPanel.art;
  });
  check(dash && dash.tipX < dash.midX - 1, 'tableau de bord : articulation à gauche affichée à gauche (schéma Équilibre)', dash);
  // une capture de la vue cabine, articulée à gauche
  await p.evaluate(() => { const D = app.drive; D.restart(); D.cams.set(2); D.cams.blend = null; D.cams.snap = true; D.sim.park = true; __run(1.5, { steer: 1 }); });
  await p.waitForTimeout(500);
  await p.screenshot({ path: path.join(OUT, 'orientation-conduite-cabine-gauche.png') });
  await p.evaluate(() => { const D = app.drive; D.restart(); D.cams.set(4); D.cams.blend = null; D.cams.snap = true; D.sim.park = true; __run(1.5, { steer: 1 }); });
  await p.waitForTimeout(500);
  await p.screenshot({ path: path.join(OUT, 'orientation-conduite-dessus-gauche.png') });

  const drv = await p.evaluate(() => {
    const D = app.drive, S = D.sim, fwd = (a) => [Math.cos(a), -Math.sin(a)];
    const go = (gear, steer) => {
      D.restart(); S.belt = true; S.park = false; D.action(gear); D.cams.set(4); D.cams.blend = null; D.cams.snap = true;
      __run(0.3, {});
      const x0 = S.jx, z0 = S.jz, psi0 = S.psi, start = __p('godet');
      __run(2.5, { throttle: 0.7, steer });
      const f = fwd(psi0), along = (S.jx - x0) * f[0] + (S.jz - z0) * f[1];
      return { along, dpsi: S.psi - psi0, dhead: S.psi + S.gamma / 2 - psi0, v: S.v, aLat: S.aLat, startY: start.y };
    };
    // braquage à l'arrêt : les deux châssis pivotent autour de l'articulation, en sens inverse (moitié chacun)
    D.restart(); S.belt = true; S.park = true; __run(0.3, {});
    const ps0 = S.psi, rx0 = S.x, rz0 = S.z; __run(1.5, { steer: 1 });
    const still = { rear: S.psi - ps0, front: S.psi + S.gamma - ps0, gamma: S.gamma, moved: Math.hypot(S.x - rx0, S.z - rz0) };
    const av = go('gear-AV', 0), ar = go('gear-AR', 0), avL = go('gear-AV', 1), arL = go('gear-AR', 1);
    // vue de dessus : la marche avant monte à l'écran
    D.restart(); S.belt = true; S.park = false; D.action('gear-AV'); D.cams.set(4); D.cams.blend = null; D.cams.snap = true; __run(0.3, {});
    const m0 = __c('godet'); const V3 = m0.constructor; const s0 = m0.clone().project(app.camera);
    __run(2, { throttle: 0.7 });
    const camNow = app.camera; const s1 = __c('godet').project(camNow); const p0 = new V3(m0.x, m0.y, m0.z).project(camNow);
    // hydraulique
    D.restart(); S.park = true; S.lift = 0.3; S.curl = 0; __run(0.2, {});
    D.cams.set(2); D.cams.blend = null; D.cams.snap = true; __run(0.1, {});
    const l0 = S.lift, y0 = __c('godet').y, sy0 = __p('godet').y; __run(1.5, { lift: 1 }); const l1 = S.lift, y1 = __c('godet').y, sy1 = __p('godet').y;
    __run(1.5, { lift: -1 }); const l2 = S.lift;
    const c0 = S.curl, e0 = __c('lame').y; __run(0.8, { curl: 1 }); const c1 = S.curl, e1 = __c('lame').y; __run(1.6, { curl: -1 }); const c2 = S.curl;
    // renversement latéral en virage à gauche : la machine bascule vers l'extérieur (sa droite, +z)
    D.restart(); S.step(1 / 120, { throttle: 0, brake: 0, steer: 0, lift: 0, curl: 0 }); S.rollDir = Math.sign(avL.aLat); S.roll = 1.0; D.pose(0); app.machine.root.updateMatrixWorld(true);
    const upZ = new V3(0, 1, 0).applyQuaternion(app.machine.root.quaternion).z;
    S.roll = 0; S.tip = null; D.restart();
    return { still, av, ar, avL, arL, topMove: { before: s0.y, after: p0.y, now: s1.y }, lift: [l0, l1, l2, y1 - y0, sy1 - sy0], curl: [c0, c1, c2, e1 - e0], upZ };
  });
  check(drv.av.along > 1 && drv.av.v > 0, 'conduite : marche avant + accélérateur = le chargeur avance', drv.av);
  check(drv.ar.along < -1 && drv.ar.v < 0, 'conduite : marche arrière + accélérateur = le chargeur recule', drv.ar);
  check(drv.avL.dhead > 0.1, 'conduite : en marche avant, articuler à gauche = virage à gauche', drv.avL);
  check(drv.still.gamma > 0.3 && drv.still.front > 0.12 && drv.still.rear < -0.12 && Math.abs(drv.still.front + drv.still.rear) < 0.15 && drv.still.moved < 0.01, 'conduite : braquage à l\'arrêt, l\'avant pivote à gauche et l\'arrière à droite (environ la moitié chacun)', drv.still);
  check(drv.topMove.after < drv.topMove.now, 'conduite, vue de dessus : en marche avant, le chargeur monte à l\'écran', drv.topMove);
  check(drv.lift[1] > drv.lift[0] && drv.lift[3] > 0.3 && drv.lift[4] > 0 && drv.lift[2] < drv.lift[1], 'conduite : lever monte le godet (vue cabine : il monte à l\'écran), abaisser le descend', drv.lift);
  check(drv.curl[1] > drv.curl[0] && drv.curl[3] > 0 && drv.curl[2] < drv.curl[1], 'conduite : caver relève la lame, déverser la baisse', drv.curl);
  check(drv.avL.aLat > 0 && drv.upZ > 0.3, 'conduite : un virage à gauche trop rapide renverse le chargeur vers la droite (l\'extérieur)', drv);

  // clavier, manette et boutons à l'écran (vraie fonction get())
  const inp = await p.evaluate(async () => {
    const D = app.drive, I = D.input; D.input.get = D.__get; I.active = true; I.reset();
    const key = (code) => { dispatchEvent(new KeyboardEvent('keydown', { code, bubbles: true })); const r = I.get(); dispatchEvent(new KeyboardEvent('keyup', { code, bubbles: true })); return r; };
    const k = {};
    for (const c of ['ArrowLeft', 'KeyA', 'ArrowRight', 'KeyD', 'ArrowUp', 'KeyW', 'ArrowDown', 'KeyR', 'KeyF', 'KeyT', 'KeyG']) k[c] = key(c);
    // manette standard simulée
    const pad = (axes, buttons = {}) => {
      const gp = { id: 'Xbox test', index: 0, connected: true, mapping: 'standard', axes, buttons: Array.from({ length: 17 }, (_, i) => ({ pressed: !!buttons[i], value: buttons[i] || 0 })) };
      const old = navigator.getGamepads; navigator.getGamepads = () => [gp];
      const r = I.get(); navigator.getGamepads = old; I.padPrev = []; return r;
    };
    const g = {
      stickL_left: pad([-1, 0, 0, 0]), stickL_right: pad([1, 0, 0, 0]),
      stickR_pull: pad([0, 0, 0, 1]), stickR_push: pad([0, 0, 0, -1]),
      stickR_left: pad([0, 0, -1, 0]), stickR_right: pad([0, 0, 1, 0]),
      RT: pad([0, 0, 0, 0], { 7: 1 }), LT: pad([0, 0, 0, 0], { 6: 1 }),
    };
    // boutons à l'écran
    const hold = (h) => { const b = document.querySelector(`#dr-pad [data-hold="${h}"]`); b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 1 })); const r = I.get(); b.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 1 })); return r; };
    const pos = (h) => document.querySelector(`#dr-pad [data-hold="${h}"]`).getBoundingClientRect().left;
    const t = (h) => document.querySelector(`#dr-pad [data-hold="${h}"]`).title;
    const s = { left: hold('left'), right: hold('right'), up: hold('up'), down: hold('down'), in: hold('in'), out: hold('out'), thr: hold('thr'),
      xLeft: pos('left'), xRight: pos('right'), tLeft: t('left'), tRight: t('right'), tUp: t('up'), tIn: t('in') };
    // manche du godet à l'écran (tactile) : tirer vers soi = lever, pousser = abaisser, à gauche = caver
    document.body.classList.add('touch');
    const st = document.querySelector('#dp-stick'), sr = st.getBoundingClientRect(), cx = sr.left + sr.width / 2, cy = sr.top + sr.height / 2;
    const drag = (dx, dy) => { st.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 7, clientX: cx + dx, clientY: cy + dy })); const o = I.get(); st.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 7 })); return o; };
    s.stick = { pull: drag(0, 70), push: drag(0, -70), left: drag(-70, 0), right: drag(70, 0), size: sr.width };
    document.body.classList.remove('touch');
    // gear changes with the shoulder buttons
    D.restart(); const S = D.sim; S.gear = 'N'; pad([0, 0, 0, 0], { 5: 1 }); const rb = S.gear; I.padPrev = []; S.gear = 'N'; pad([0, 0, 0, 0], { 4: 1 }); const lb = S.gear;
    return { k, g, s, rb, lb };
  });
  const K = inp.k;
  check(K.ArrowLeft.steer === 1 && K.KeyA.steer === 1 && K.ArrowRight.steer === -1 && K.KeyD.steer === -1, 'clavier : ← et A = gauche, → et D = droite', K);
  check(K.ArrowUp.throttle === 1 && K.KeyW.throttle === 1 && K.ArrowDown.brake > 0, 'clavier : ↑ et W = accélérateur, ↓ = frein (progressif)', K);
  check(K.KeyR.lift === 1 && K.KeyF.lift === -1 && K.KeyT.curl === 1 && K.KeyG.curl === -1, 'clavier : R lever, F abaisser, T caver, G déverser', K);
  const G = inp.g;
  check(G.stickL_left.steer > 0.5 && G.stickL_right.steer < -0.5, 'manette : manche gauche à gauche = articuler à gauche', G);
  check(G.stickR_pull.lift > 0.5 && G.stickR_push.lift < -0.5 && G.stickR_left.curl > 0.5 && G.stickR_right.curl < -0.5, 'manette : manche droit tirer = lever, à gauche = caver', G);
  check(G.RT.throttle > 0.5 && G.LT.brake > 0.5, 'manette : gâchette droite = accélérateur, gauche = frein', G);
  check(inp.rb === 'AV' && inp.lb === 'AR', 'manette : bouton supérieur droit = marche avant, gauche = marche arrière', inp);
  const Sx = inp.s;
  check(Sx.left.steer === 1 && Sx.right.steer === -1 && Sx.xLeft < Sx.xRight && /gauche/.test(Sx.tLeft) && /droite/.test(Sx.tRight), 'boutons à l\'écran : ◀ (à gauche) = articuler à gauche, ▶ = à droite', Sx);
  check(Sx.up.lift === 1 && Sx.down.lift === -1 && Sx.in.curl === 1 && Sx.out.curl === -1 && Sx.thr.throttle === 1 && /Lever/.test(Sx.tUp) && /Caver/.test(Sx.tIn), 'boutons à l\'écran : Lever, Abaisser, Caver, Déverser, Accélérateur', Sx);
  const St = Sx.stick;
  check(St.size > 100 && St.pull.lift > 0.5 && St.push.lift < -0.5 && St.left.curl > 0.5 && St.right.curl < -0.5, 'manche du godet à l\'écran : tirer = lever, pousser = abaisser, à gauche = caver, à droite = déverser', St);
  // aide-mémoire : libellés des commandes
  const keys = await p.evaluate(() => [...document.querySelectorAll('#dr-help tr')].map((r) => r.textContent).join('\n'));
  const sp = (t) => new RegExp(t.replace(/ /g, '\\s*'));
  check(sp('Manche droit : tirer · pousser Lever · abaisser').test(keys) && sp('Manche droit : à gauche · à droite Caver · déverser').test(keys) && sp('Manche gauche Direction : articulation vers la gauche ou vers la droite').test(keys), 'aide-mémoire : libellés de la manette', keys);
  await p.evaluate(() => app.drive.exit());

  if (errs.length) fail(`erreurs JavaScript : ${errs.slice(0, 3).join(' | ')}`);
  await b.close();
  if (fails) { console.error(`\n${fails} problème(s) d'orientation. Captures : ${OUT}`); process.exit(1); }
  console.log(`\nOrientation conforme. Captures : ${OUT}/orientation-*.png`);
})();

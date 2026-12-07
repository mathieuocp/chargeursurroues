import * as THREE from 'three';
import { direction, distanceCadre } from './cadrage.js';

// ---------------------------------------------------------------------------
// Accueil : visite guidée lente du chargeur (page d'attente projetée en classe, comme un écran de veille).
// Un « caméraman » fait lentement le tour du chargeur (1 tour en 50 s) ; le chargeur remplit le cadre.
// Trois fois par tour, un plan rapproché d'environ 8 s (transitions comprises) : roue avant et articulation, godet et bras, cabine.
// La caméra glisse en douceur d'un plan à l'autre (ressort amorti : départ et arrivée en douceur, sur la
// position ET la cible ; vitesse de rotation limitée à 10°/s). Le tour continue dans le même sens pendant
// les plans rapprochés : jamais de coupe ni de retour en arrière.
// Pendant le plan d'ensemble, de temps en temps, un mouvement léger revient à la position de repos : le bras
// monte puis redescend, le godet cave puis déverse, la machine s'articule, le gyrophare clignote.
// L'apprenant garde la main : glisser (souris) fait tourner, molette ou pincement zoome, double-clic remet la
// taille normale. La visite reprend en douceur après 15 s sans action.
// Mouvement réduit (préférence du système ou réglage) : orbite très lente seulement.
// Le rendu utilise le moteur 3D de l'application (une seule carte graphique), sur un calque réservé
// (calque 7), dans un coin de l'image ; il est copié environ 30 fois par seconde dans le cadre de l'accueil,
// seulement quand l'accueil est affiché et l'onglet du navigateur visible.
// L'image fixe reste en dessous : elle sert si la 3D n'est pas disponible.
// ---------------------------------------------------------------------------

const LAYER = 7;
const TURN = 50;          // s pour un tour complet (plan d'ensemble)
const TURN_SLOW = 120;    // mouvement réduit
const ELEV = 0.2;         // angle de la caméra au-dessus de l'horizon (rad) : un peu au-dessus des yeux
const FOV = 30;
const FILL = 0.92;        // part du cadre occupée par le chargeur en plan d'ensemble
const IDLE = 15;          // s sans action avant la reprise de la visite
const MAXW = 10 * Math.PI / 180;   // vitesse de rotation maximale (rad/s)
const W0 = 1.3;           // raideur du suivi de la caméra (transitions d'environ 4 s)
const REST = { lift: 0.08, curl: 0.25, steer: 0 };
const TAU = Math.PI * 2;

// Plans rapprochés, dans l'ordre du tour (angle : 0 = côté droit, π/2 = avant, π = côté gauche).
// at : angle du tour où le plan commence ; d : durée (s, transitions comprises) ; drift : travelling (rad/s)
export const CLOSE = [
  { id: 'roue', at: 0.15, elev: 0.1, fill: 0.72, d: 8, drift: 0.045 },
  { id: 'godet', at: 1.75, elev: 0.3, fill: 0.78, d: 8, drift: 0.04 },
  { id: 'cabine', at: 3.3, elev: 0.2, fill: 0.66, d: 8, drift: 0.04 },
];

const ease = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

// mouvements : écart par rapport au repos, temps en secondes (départ et arrêt en douceur)
const MOVES = [
  { key: 'lift', d: 9, keys: [[0, 0], [3.5, 0.75], [5.5, 0.75], [9, 0]] },
  { key: 'curl', d: 9, keys: [[0, 0], [2, 0.4], [3.5, 0.4], [6, -0.75], [7.2, -0.75], [9, 0]] },
  { key: 'steer', d: 9, keys: [[0, 0], [2.5, 0.35], [4, 0.35], [6.5, -0.35], [7.5, -0.35], [9, 0]] },
  { key: 'beacon', d: 6 },
];

function sample(keys, t) {
  for (let i = 1; i < keys.length; i++) {
    const [t0, v0] = keys[i - 1], [t1, v1] = keys[i];
    if (t <= t1) return v0 + (v1 - v0) * ease((t - t0) / (t1 - t0));
  }
  return keys[keys.length - 1][1];
}

// ressort amorti critique vers un écart (but − valeur) : départ et arrivée en douceur, sans dépassement
function spring(s, gap, w, dt, vmax = Infinity) {
  s.v += (w * w * gap - 2 * w * s.v) * dt;
  if (Math.abs(s.v) > vmax) s.v = Math.sign(s.v) * vmax;
  s.x += s.v * dt;
}

export class HomeTurntable {
  constructor(app) {
    this.app = app;
    this.cam = new THREE.PerspectiveCamera(FOV, 1, 0.1, 80);
    this.cam.layers.set(LAYER);
    this.angle = 1.0;         // angle du tour (plan d'ensemble) : avant droit du chargeur
    this.next = 6;            // premier mouvement après 6 s
    this.move = null;
    this.order = [0, 2, 1, 3];
    this.n = 0;
    this.ready = false;
    this.failed = false;
    this.time = 0;
    this.shot = null;         // plan rapproché en cours
    this.k = 1;               // prochain plan rapproché (godet)
    this.zoom = 1;
    this.idle = 1e9;          // s depuis la dernière action de l'apprenant
    this.userYaw = null;
    this.resume = 1;
    this.tour = 0;            // s de visite depuis l'arrivée sur l'accueil
    this.s = null;            // état de la caméra (suivi en douceur) : angle, hauteur, distance, cible
    this.bindUser();
  }

  el() { return document.getElementById('home-3d'); }
  fig() { return this.el().closest('.home-fig'); }

  // visible : accueil affiché, onglet du navigateur au premier plan
  active() {
    const a = this.app, c = this.el();
    const tab = document.getElementById('tab-home');
    // après une erreur (contexte graphique perdu, par exemple) : nouvel essai 5 s plus tard
    if (this.failed && performance.now() > (this.retryAt || 0)) { this.failed = false; this.s = null; this.center = null; this.distKey = null; }
    return !this.failed && !this.lost && a.mode === 'menu' && tab && tab.classList.contains('active') && c && c.parentElement.offsetParent !== null
      && !document.hidden && !(a.vr && a.vr.active);
  }

  still() {
    return !!(this.app.settings && this.app.settings.reduceMotion) || !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  // Souris : glisser fait tourner ; molette : zoom. Tactile : un doigt fait défiler la page, deux doigts zooment.
  // Double-clic : taille normale. Chaque action suspend la visite pendant 15 s.
  bindUser() {
    const c = this.el();
    if (!c) return;
    const fig = c.closest('.home-fig'), pts = new Map();
    let drag = null, d0 = 0, z0 = 1;
    const live = () => fig.classList.contains('live');
    const touch = () => { this.idle = 0; if (this.s && this.userYaw === null) this.userYaw = this.s.yaw.x; this.shot = null; };
    const clampZ = (z) => Math.min(2.6, Math.max(0.6, z));
    fig.addEventListener('wheel', (e) => {
      if (!live() || (e.ctrlKey && !e.deltaY)) return;
      e.preventDefault();
      touch();
      this.zoom = clampZ(this.zoom * Math.exp(-e.deltaY * (e.deltaMode === 1 ? 0.05 : 0.0015)));
    }, { passive: false });
    fig.addEventListener('pointerdown', (e) => {
      if (!live()) return;
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pts.size === 2) { const [a, b] = [...pts.values()]; d0 = Math.hypot(a.x - b.x, a.y - b.y); z0 = this.zoom; drag = null; return; }
      if (e.pointerType === 'mouse' && e.button === 0) { touch(); drag = { x: e.clientX }; }
    });
    addEventListener('pointermove', (e) => {
      if (pts.has(e.pointerId)) pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pts.size === 2 && d0 > 10) {
        const [a, b] = [...pts.values()];
        touch();
        this.zoom = clampZ(z0 * Math.hypot(a.x - b.x, a.y - b.y) / d0);
        return;
      }
      if (!drag) return;
      touch();
      this.userYaw -= (e.clientX - drag.x) * 0.008;
      drag.x = e.clientX;
    });
    const up = (e) => { pts.delete(e.pointerId); if (pts.size < 2) d0 = 0; if (!pts.size) drag = null; };
    addEventListener('pointerup', up);
    addEventListener('pointercancel', up);
    fig.addEventListener('dblclick', () => { if (live()) { touch(); this.zoom = 1; } });
  }

  setup() {
    const a = this.app, m = a.machine;
    m.root.traverse((o) => o.layers.enable(LAYER));
    a.scene.traverse((o) => { if (o.isLight) o.layers.enable(LAYER); });
    // ombre douce au sol (pas de sol) : disque dégradé sous le chargeur
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const g = c.getContext('2d');
    const grd = g.createRadialGradient(64, 64, 4, 64, 64, 64);
    grd.addColorStop(0, 'rgba(0,0,0,.42)'); grd.addColorStop(0.55, 'rgba(0,0,0,.18)'); grd.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grd; g.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(c);
    this.shadow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
    this.shadow.rotation.x = -Math.PI / 2;
    this.shadow.layers.set(LAYER);
    a.scene.add(this.shadow);
    // contexte graphique perdu (pilote, mise en veille, autre onglet) : l'image fixe le remplace ; la 3D revient
    // quand le navigateur rend le contexte
    const gl = a.renderer.domElement;
    gl.addEventListener('webglcontextlost', () => {
      this.lost = true;
      const f = this.fig(), im = f.querySelector('img[data-src]');
      if (im && !im.getAttribute('src')) im.src = im.dataset.src;
      f.classList.remove('live'); f.classList.add('fallback');
    });
    gl.addEventListener('webglcontextrestored', () => { this.lost = false; });
    this.ready = true;
  }

  // centre et boîte du chargeur au repos ; boîtes des plans rapprochés
  measure() {
    const m = this.app.machine;
    m.update(REST, 0);
    m.root.updateMatrixWorld(true);
    const b = m.bounds('chargeur');
    b.min.y = Math.max(0, b.min.y);
    this.center = b.getCenter(new THREE.Vector3());
    this.box = b;
    this.size = b.getSize(new THREE.Vector3());
    const U = (...ids) => { const x = new THREE.Box3(); ids.forEach((id) => x.union(m.bounds(id))); return x; };
    const wheel = new THREE.Box3().setFromObject(m.wheels[3] || m.root);   // roue avant droite (vue du côté droit)
    this.boxes = {
      roue: wheel.union(U('articulation')),
      godet: U('godet', 'dents', 'lame', 'attache'),
      cabine: U('cabine'),
    };
  }

  // Cadrage (fonctions communes de cadrage.js), calculé une fois par taille du cadre :
  // plan d'ensemble, le chargeur occupe FILL du cadre sous chaque angle ; plans rapprochés, la partie reste
  // entière et centrée pendant tout le travelling.
  frame(w, h) {
    const key = `${w}x${h}`;
    if (this.distKey === key) return;
    this.distKey = key;
    this.cam.aspect = w / h;
    const zone = this.zone = { x: 0, y: 0, w, h, W: w, H: h };
    this.dists = [];
    for (let k = 0; k < 36; k++) {
      const dir = direction((k * TAU) / 36, ELEV);
      this.dists.push(distanceCadre(this.cam, this.box, this.center, dir, zone, FILL));
    }
    this.closeD = {};
    for (const S of CLOSE) {
      const bx = this.boxes[S.id], c = bx.getCenter(new THREE.Vector3());
      let d = 0;
      for (let k = 0; k <= 4; k++) d = Math.max(d, distanceCadre(this.cam, bx, c, direction(S.at + (k * S.d * S.drift) / 4, S.elev), zone, S.fill));
      this.closeD[S.id] = { d, c };
    }
  }
  overDist(yaw) {
    const u = ((((yaw % TAU) + TAU) % TAU) / TAU) * 36, i = Math.floor(u) % 36, f = u - Math.floor(u);
    return this.dists[i] * (1 - f) + this.dists[(i + 1) % 36] * f;
  }

  // plan voulu à cet instant : { yaw, elev, dist, target }
  director(dt) {
    const C = this.center, still = this.still();
    this.idle += dt;
    if (this.idle < IDLE && this.userYaw !== null) {
      return { yaw: this.userYaw, elev: ELEV, dist: this.overDist(this.userYaw) / this.zoom, target: C, user: true };
    }
    if (this.userYaw !== null) {   // reprise en douceur : le tour repart de là où l'apprenant l'a laissé
      this.angle = this.userYaw; this.userYaw = null; this.zoom = 1;
      this.resume = 0;
      this.k = this.nextShot(this.angle);
    }
    this.resume = Math.min(1, this.resume + dt / 4);   // vitesse du tour : reprise progressive
    this.tour += dt;
    const speed = (TAU / (still ? TURN_SLOW : TURN)) * ease(this.resume);
    if (this.shot) {
      const S = this.shot.S;
      this.shot.t += dt;
      this.shot.yaw += S.drift * dt;
      if (this.shot.t < S.d) return { yaw: this.shot.yaw, elev: S.elev, dist: this.closeD[S.id].d, target: this.closeD[S.id].c, shot: S.id };
      this.angle = this.shot.yaw; this.shot = null; this.k = (this.k + 1) % CLOSE.length;
    }
    const prev = this.angle;
    this.angle += speed * dt;
    const S = CLOSE[this.k];
    // plan rapproché quand le tour passe à son angle (jamais pendant un mouvement du bras ou de l'articulation)
    const crossed = wrap(prev - S.at) < 0 && wrap(this.angle - S.at) >= 0;
    // la visite commence par au moins 12 s de plan d'ensemble
    if (!still && crossed && !this.move && this.resume >= 1 && this.tour > 12) {
      this.shot = { S, t: 0, yaw: this.angle };
      return { yaw: this.angle, elev: S.elev, dist: this.closeD[S.id].d, target: this.closeD[S.id].c, shot: S.id };
    }
    if (crossed && !still) this.k = (this.k + 1) % CLOSE.length;   // plan manqué : on passe au suivant
    let dist = this.overDist(this.angle);
    // bras levé ou machine articulée : la caméra recule un peu dès le début du mouvement (rien n'est coupé)
    if (this.move && this.move.box) dist = Math.max(dist, distanceCadre(this.cam, this.move.box, C, direction(this.angle, ELEV), this.zone, 0.97));
    return { yaw: this.angle, elev: ELEV, dist, target: C };
  }
  nextShot(a) {
    let best = 0, bd = Infinity;
    CLOSE.forEach((S, i) => { const d = (((S.at - a) % TAU) + TAU) % TAU; if (d > 0.5 && d < bd) { bd = d; best = i; } });
    return best;
  }

  // retourne true si l'accueil a placé le chargeur (la boucle principale ne le replace pas)
  update(dt) {
    if (!this.active()) {
      if (this.posed) this.restore();
      return false;
    }
    const a = this.app, r = a.renderer;
    dt = Math.min(dt, 0.1);
    try {
      if (!this.ready) this.setup();
      if (!this.center || !Number.isFinite(this.center.x + this.center.y + this.center.z)) { this.center = null; this.distKey = null; this.measure(); }
      const cv = this.el(), box = cv.getBoundingClientRect();
      const w = Math.max(40, Math.round(box.width)), h = Math.max(40, Math.round(box.height));
      this.frame(w, h);
      // plan voulu, puis caméra qui le rejoint en douceur
      const goal = this.goal = this.director(dt);
      // valeur invalide (nombre non fini) : tout est recalculé à l'image suivante, sans dessiner un cadre vide
      if (![goal.yaw, goal.elev, goal.dist, goal.target.x, goal.target.y, goal.target.z].every(Number.isFinite) || !this.dists.every(Number.isFinite)) {
        this.center = null; this.distKey = null; this.s = null; this.shot = null; this.userYaw = null;
        return true;
      }
      // garde-fou : la caméra ne part jamais loin du chargeur. Distance bornée (1,6 fois le plan d'ensemble le
      // plus large) ; état trop loin du plan voulu : la caméra se replace aussitôt.
      const dMax = Math.max(...this.dists) * 1.6;
      if (!(goal.dist > 0.5)) goal.dist = this.overDist(goal.yaw);
      goal.dist = Math.min(goal.dist, dMax * (goal.user ? 1.7 : 1));
      const s0 = this.s;
      if (s0 && (![s0.yaw, s0.elev, s0.dist, s0.tx, s0.ty, s0.tz].every((q) => Number.isFinite(q.x) && Number.isFinite(q.v))
        || s0.dist.x > dMax * 2 || Math.hypot(s0.tx.x - this.center.x, s0.tz.x - this.center.z) > 6)) this.s = null;
      if (!this.s) {
        this.s = { yaw: { x: goal.yaw, v: 0 }, elev: { x: goal.elev, v: 0 }, dist: { x: goal.dist, v: 0 }, tx: { x: goal.target.x, v: 0 }, ty: { x: goal.target.y, v: 0 }, tz: { x: goal.target.z, v: 0 } };
      }
      const s = this.s;
      if (goal.user) { s.yaw.x = goal.yaw; s.yaw.v = 0; } else spring(s.yaw, wrap(goal.yaw - s.yaw.x), W0, dt, MAXW);
      spring(s.elev, goal.elev - s.elev.x, W0, dt, MAXW * 0.5);
      spring(s.dist, goal.dist - s.dist.x, goal.user ? 5 : W0, dt);
      spring(s.tx, goal.target.x - s.tx.x, W0, dt);
      spring(s.ty, goal.target.y - s.ty.x, W0, dt);
      spring(s.tz, goal.target.z - s.tz.x, W0, dt);
      this.animate(this.still() || this.shot ? 0 : dt);
      this.posed = true;
      // image copiée environ 30 fois par seconde : la rotation est lente, la copie coûte du temps à la carte graphique
      this.acc = (this.acc || 0) + dt;
      if (this.acc < 1 / 30 && this.fig().classList.contains('live')) return true;
      this.acc = 0;
      const pr = r.getPixelRatio();
      if (h > innerHeight || w > innerWidth) return true;
      if (cv.width !== Math.round(w * pr) || cv.height !== Math.round(h * pr)) { cv.width = Math.round(w * pr); cv.height = Math.round(h * pr); }
      const cam = this.cam;
      cam.aspect = w / h;
      const T = new THREE.Vector3(s.tx.x, s.ty.x, s.tz.x);
      cam.position.copy(T).addScaledVector(direction(s.yaw.x, s.elev.x), s.dist.x);
      cam.lookAt(T);
      cam.updateProjectionMatrix();
      const root = a.machine.root, C = this.center;
      this.shadow.position.set(root.position.x + C.x * 0.6, 0.005, root.position.z);
      this.shadow.scale.set(this.size.x * 1.25, this.size.z * 1.7, 1);
      // rendu sans décor : seuls le chargeur, son ombre et les lumières (calque réservé) ; fond = couleur de la page
      const sc = a.scene, bg = sc.background, fog = sc.fog;
      sc.background = null; sc.fog = null;
      const cc = r.getClearColor(new THREE.Color()), ca = r.getClearAlpha();
      const sh = r.shadowMap.enabled;
      r.shadowMap.enabled = false;
      r.setClearColor(this.paper(), 1);
      r.setViewport(0, 0, w, h); r.setScissor(0, 0, w, h); r.setScissorTest(true);
      r.clear();
      r.render(sc, cam);
      r.setScissorTest(false);
      r.setViewport(0, 0, innerWidth, innerHeight);
      r.setClearColor(cc, ca);
      r.shadowMap.enabled = sh;
      sc.background = bg; sc.fog = fog;
      const g = cv.getContext('2d');
      const ch = Math.round(h * pr), cw = Math.round(w * pr);
      g.drawImage(r.domElement, 0, r.domElement.height - ch, cw, ch, 0, 0, cw, ch);
      this.fig().classList.add('live');
    } catch (e) {
      console.warn('Accueil 3D indisponible', e);
      this.failed = true; this.retryAt = performance.now() + 5000;
      const cv = this.el();
      if (cv) {
        // l'image fixe remplace la 3D (jamais un cadre vide)
        const f = this.fig(), im = f.querySelector('img[data-src]');
        if (im && !im.getAttribute('src')) im.src = im.dataset.src;
        f.classList.remove('live'); f.classList.add('fallback');
      }
      return false;
    }
    return true;
  }

  // couleur du fond de l'accueil, relue une fois par seconde
  paper() {
    const now = performance.now();
    if (this.paperC && now - this.paperT < 1000) return this.paperC;
    this.paperT = now;
    let el = this.el().parentElement, col = 'rgb(255,255,255)';
    while (el) {
      const bg = getComputedStyle(el).backgroundColor;
      if (bg && !/rgba\(0, 0, 0, 0\)|transparent/.test(bg)) { col = bg; break; }
      el = el.parentElement;
    }
    const m = col.match(/[\d.]+/g) || [255, 255, 255];
    this.paperC = new THREE.Color(`rgb(${Math.round(m[0])},${Math.round(m[1])},${Math.round(m[2])})`);
    return this.paperC;
  }

  // mouvements occasionnels (plan d'ensemble seulement, jamais juste avant un plan rapproché)
  animate(dt) {
    if (!dt) { if (!this.move) this.apply({ ...REST }, false); return; }
    this.time += dt;
    if (!this.move) {
      this.next -= dt;
      const S = CLOSE[this.k], left = ((((S.at - this.angle) % TAU) + TAU) % TAU) / (TAU / TURN);
      if (this.next <= 0 && left > 11 && this.idle >= IDLE) {
        const mv = MOVES[this.order[this.n++ % this.order.length]];
        this.move = { m: mv, t: 0, box: mv.keys ? this.moveBox(mv) : null };
      }
    }
    const st = { ...REST };
    let beacon = false;
    if (this.move) {
      const { m } = this.move;
      this.move.t += dt;
      const t = this.move.t;
      if (m.key === 'beacon') beacon = true;
      else st[m.key] += sample(m.keys, t);
      if (t >= m.d) { this.move = null; this.next = 5 + Math.random() * 5; }
    }
    this.apply(st, beacon);
  }

  // boîte de tout le mouvement (poses clés), pour que la caméra recule avant que le bras monte
  moveBox(mv) {
    const m = this.app.machine, box = new THREE.Box3();
    for (const [, v] of mv.keys) {
      m.update({ ...REST, [mv.key]: REST[mv.key] + v }, this.time); m.root.updateMatrixWorld(true);
      box.union(m.bounds('chargeur'));
    }
    m.update({ ...REST }, this.time); m.root.updateMatrixWorld(true);
    box.min.y = Math.max(0, box.min.y);
    return box;
  }

  apply(st, beacon) {
    const m = this.app.machine;
    if (this.beaconSaved === undefined) this.beaconSaved = m.beaconOn;
    m.beaconOn = beacon;
    m.update(st, this.time);
  }

  // retour à la position de repos quand on quitte l'accueil
  restore() {
    const m = this.app.machine;
    this.posed = false;
    this.move = null;
    this.next = 6;
    this.tour = 0;
    if (this.beaconSaved !== undefined) { m.beaconOn = this.beaconSaved; this.beaconSaved = undefined; }
    if (this.app.mode === 'menu') m.update({ ...REST }, 0);
  }
}

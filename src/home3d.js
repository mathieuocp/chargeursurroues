import * as THREE from 'three';
import { direction, distanceCadre } from './cadrage.js';

// ---------------------------------------------------------------------------
// Accueil : le chargeur seul, en 3D, sans décor. La caméra en fait le tour comme un drone (vitesse et
// hauteur constantes). Toutes les 5 à 10 s, un mouvement léger revient à la position de repos : le bras
// monte puis redescend, le godet cave puis déverse, la machine s'articule à gauche puis à droite, le
// gyrophare clignote.
// Le rendu utilise le moteur 3D de l'application (une seule carte graphique), sur un calque réservé
// (calque 7), dans un coin de l'image ; il est copié environ 30 fois par seconde dans le cadre de l'accueil.
// L'image fixe reste en dessous : elle sert si la 3D n'est pas disponible.
// ---------------------------------------------------------------------------

const LAYER = 7;
const TURN = 40;          // s pour un tour complet
const ELEV = 0.28;        // angle de la caméra au-dessus de l'horizon (rad)
const FOV = 30;
const deg = Math.PI / 180;
const REST = { lift: 0.08, curl: 0.25, steer: 0 };

const ease = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));

// mouvements : écart par rapport au repos, temps en secondes (départ et arrêt en douceur)
const MOVES = [
  { key: 'lift', d: 9, keys: [[0, 0], [3.5, 0.75], [5.5, 0.75], [9, 0]] },
  { key: 'curl', d: 9, keys: [[0, 0], [2, 0.4], [3.5, 0.4], [6, -0.75], [7.2, -0.75], [9, 0]] },
  { key: 'steer', d: 9, keys: [[0, 0], [2.5, 0.6], [4, 0.6], [6.5, -0.6], [7.5, -0.6], [9, 0]] },
  { key: 'beacon', d: 6 },
];

function sample(keys, t) {
  for (let i = 1; i < keys.length; i++) {
    const [t0, v0] = keys[i - 1], [t1, v1] = keys[i];
    if (t <= t1) return v0 + (v1 - v0) * ease((t - t0) / (t1 - t0));
  }
  return keys[keys.length - 1][1];
}

export class HomeTurntable {
  constructor(app) {
    this.app = app;
    this.cam = new THREE.PerspectiveCamera(FOV, 1, 0.1, 80);
    this.cam.layers.set(LAYER);
    this.angle = 2.2;
    this.next = 3;          // premier mouvement après 3 s
    this.move = null;
    this.order = [0, 2, 1, 3];
    this.n = 0;
    this.ready = false;
    this.failed = false;
    this.time = 0;
  }

  el() { return document.getElementById('home-3d'); }
  fig() { return this.el().closest('.home-fig'); }

  // visible : accueil affiché, onglet du navigateur au premier plan
  active() {
    const a = this.app, c = this.el();
    const tab = document.getElementById('tab-home');
    return !this.failed && a.mode === 'menu' && tab && tab.classList.contains('active') && c && c.parentElement.offsetParent !== null
      && !document.hidden && !(a.vr && a.vr.active);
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
    this.ready = true;
  }

  // centre et rayon du chargeur au repos : la caméra tourne autour de ce point
  measure() {
    const m = this.app.machine;
    m.update(REST, 0);
    m.root.updateMatrixWorld(true);
    const b = m.bounds('chargeur');
    b.min.y = Math.max(0, b.min.y);
    const c = b.getCenter(new THREE.Vector3()), s = b.getSize(new THREE.Vector3());
    this.center = c;
    this.box = b;
    this.size = s;
    this.radius = Math.max(1.4, Math.hypot(s.x, s.z) / 2);
    this.height = s.y;
  }

  // retourne true si l'accueil a placé le chargeur (la boucle principale ne le replace pas)
  update(dt) {
    if (!this.active()) {
      if (this.posed) this.restore();
      return false;
    }
    const a = this.app, r = a.renderer;
    try {
      if (!this.ready) this.setup();
      if (!this.center) this.measure();
      const still = a.settings.reduceMotion || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
      if (!still) this.angle += dt * (Math.PI * 2 / TURN);
      this.animate(still ? 0 : dt);
      this.posed = true;
      // image copiée environ 30 fois par seconde : la rotation est lente, la copie coûte du temps à la carte graphique
      this.acc = (this.acc || 0) + dt;
      if (this.acc < 1 / 30 && this.fig().classList.contains('live')) return true;
      this.acc = 0;
      // cadre de l'accueil (taille de l'image qu'il remplace)
      const cv = this.el(), box = cv.getBoundingClientRect();
      const pr = r.getPixelRatio();
      const w = Math.max(40, Math.round(box.width)), h = Math.max(40, Math.round(box.height));
      if (h > innerHeight || w > innerWidth) return true;
      if (cv.width !== Math.round(w * pr) || cv.height !== Math.round(h * pr)) { cv.width = Math.round(w * pr); cv.height = Math.round(h * pr); }
      // caméra : tour du chargeur ; distance calculée sur la boîte du chargeur (fonction commune de cadrage) :
      // le chargeur occupe environ 86 % du cadre sous l'angle le plus large, la distance reste fixe pendant le tour
      const cam = this.cam;
      cam.aspect = w / h;
      const C = this.center;
      if (this.distKey !== `${w}x${h}`) {
        this.distKey = `${w}x${h}`;
        const zone = { x: 0, y: 0, w, h, W: w, H: h };
        let d = 0;
        for (let k = 0; k < 24; k++) d = Math.max(d, distanceCadre(cam, this.box, C, direction(k * Math.PI / 12, ELEV), zone, 0.86));
        this.dist = d;
      }
      const dist = this.dist;
      cam.position.set(C.x + Math.sin(this.angle) * Math.cos(ELEV) * dist, C.y + Math.sin(ELEV) * dist, C.z + Math.cos(this.angle) * Math.cos(ELEV) * dist);
      cam.lookAt(C.x, C.y, C.z);
      cam.updateProjectionMatrix();
      const root = a.machine.root;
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
      this.failed = true;
      const cv = this.el();
      if (cv) this.fig().classList.remove('live');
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

  // mouvements occasionnels
  animate(dt) {
    if (!dt) { this.apply({ ...REST }, false); return; }
    this.time += dt;
    if (!this.move) {
      this.next -= dt;
      if (this.next <= 0) this.move = { m: MOVES[this.order[this.n++ % this.order.length]], t: 0 };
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
    this.next = 3;
    if (this.beaconSaved !== undefined) { m.beaconOn = this.beaconSaved; this.beaconSaved = undefined; }
    if (this.app.mode === 'menu') m.update({ ...REST }, 0);
  }
}

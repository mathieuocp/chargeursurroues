// Simulateur de conduite : caméras (adaptées du simulateur de chariot élévateur, src/camera.js).
//
// - Caméraman : caméra automatique. Elle choisit son plan selon la situation :
//   en roulant, derrière et un peu de côté (plus vite = plus loin et plus haut) ;
//   en marche arrière, de trois quarts avant, elle regarde la zone où recule le chargeur ;
//   au travail (godet qui bouge, près d'un tas, du camion ou de la trémie), de côté à la hauteur du godet ;
//   à l'approche d'un tas, du camion ou de la trémie (avant le contact), de côté et vers l'avant : on voit
//   l'espace entre le godet et l'obstacle se fermer ;
//   dans la rampe, de côté (on voit la pente) ; un piéton proche : la caméra recule et le montre aussi.
//   Près du camion, le côté et l'angle se choisissent pour que le camion ne remplisse pas l'avant-plan ni ne passe
//   entre la caméra et le chargeur (côté opposé, ou vue haute par-dessus le rebord) ; changement de côté = coupe
//   franche au changement de plan ou de marche, jamais un long tour autour du chargeur.
//   Défi : la prochaine destination (cible au sol) reste dans l'image quand elle est devant (léger recul, demandes
//   273 et 277) ; les flèches et les chevrons au sol montrent le chemin, la caméra ne tourne pas vers elle.
// - Plan « Objectif » (demande 277) : au début d'un défi et à chaque nouvelle destination, en vue extérieure, un
//   plan d'environ 3 s cadre ensemble le chargeur, ce qu'il doit déplacer et la destination, dans la zone libre de
//   l'écran ; puis la caméra revient en 1 s à son plan de conduite. Toute commande de conduite l'interrompt.
// - Arrière : derrière le chargeur, dans l'axe moyen des deux châssis.
// - Cabine : œil de l'opérateur, juste derrière sa tête (poste de conduite, volant et mains visibles).
// - Godet : de côté, à la hauteur du godet (remplissage, hauteur au-dessus de la benne).
// - Dessus : vue du haut, l'avant du chargeur vers le haut de l'écran.
// Chargeur immobile et aucune commande : la caméra reste à la même place (22 déc. 2026), dans toutes les vues. Le temps du
// caméraman ralentit jusqu'à l'arrêt (settle) et repart avec l'action ; un piéton ou un message ne le fait pas bouger.
// Glisser (souris, un doigt) ou pavé directionnel ← → de la manette : tourner autour du chargeur ;
// molette ou pincer : zoom. Sans geste pendant 4 s, la caméra revient doucement à son plan.
// Mouvements amortis sans dépassement (amortissement critique) ; passage d'une vue à l'autre en fondu de 0,9 s.
import * as THREE from 'three';
import { SITE } from './sim-site.js';

export const CAMS = [['operator', 'Cinéma'], ['chase', 'Arrière'], ['cab', 'Cabine'], ['bucket', 'Godet'], ['top', 'Dessus']];
const IDLE_RETURN = 4;
const MIN_SHOT = 5;            // durée minimale d'un plan du Caméraman (s)
const UP = new THREE.Vector3(0, 1, 0);
const BLEND = 0.9;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const ease = (u) => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };
const ease5 = (u) => { u = clamp(u, 0, 1); return u * u * u * (u * (6 * u - 15) + 10); };
// au-delà de cet écart d'angle autour du chargeur (rad), un changement de pose décidé se fait par une coupe franche
const CUT_ARC = 0.75;
// plan « Objectif » : entrée en fondu (s), tenue (s), retour au plan de conduite (s)
const OBJ_IN = 0.9, OBJ_HOLD = 3, OBJ_OUT = 1;
// éléments affichés par-dessus la 3D pendant la conduite : la zone libre se calcule sur leurs rectangles réels
const COVER = '#drive .panel, #dr-top, #dr-pad > *, #dr-pad .dp-g, #hud-dash, #dr-ready, .dr-retro, #dr-bed, #tour .tour-card, #m-tabbar, #narr-dock';

// amortissement critique de s[k] vers target ; time ≈ temps de réponse (s)
function damp(s, k, target, time, dt) {
  const cur = s[k] ?? target, v = s[k + 'V'] || 0;
  const om = 2 / Math.max(1e-3, time), x = om * dt, e = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x);
  const ch = cur - target, tmp = (v + om * ch) * dt;
  s[k + 'V'] = (v - om * tmp) * e;
  s[k] = target + (ch + tmp) * e;
  return s[k];
}

// enveloppe convexe de points 2D (chaîne monotone) et aire de sa partie dans le cadre [-1, 1]²
function hull(P) {
  P = P.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo = [], up = [];
  for (const p of P) { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
  for (let i = P.length - 1; i >= 0; i--) { const p = P[i]; while (up.length > 1 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); }
  return lo.slice(0, -1).concat(up.slice(0, -1));
}
function clipArea(poly) {
  for (const [ax, sg] of [[0, 1], [0, -1], [1, 1], [1, -1]]) {
    const out = [], n = poly.length, inside = (q) => sg * q[ax] <= 1;
    for (let i = 0; i < n; i++) {
      const a = poly[i], b = poly[(i + 1) % n];
      if (inside(a)) out.push(a);
      if (inside(a) !== inside(b)) { const t = (sg - a[ax]) / (b[ax] - a[ax]); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); }
    }
    poly = out; if (poly.length < 3) return 0;
  }
  let A = 0;
  for (let i = 0; i < poly.length; i++) { const a = poly[i], b = poly[(i + 1) % poly.length]; A += a[0] * b[1] - b[0] * a[1]; }
  return Math.abs(A) / 2;
}

export class SimCamera {
  constructor(drive) {
    this.d = drive;
    this.i = 0;
    this.reset();
    const el = drive.app.renderer.domElement, ptr = new Map();
    let pinch = 0;
    el.addEventListener('pointerdown', (e) => {
      if (drive.app.mode !== 'drive') return;
      ptr.set(e.pointerId, [e.clientX, e.clientY]);
      try { el.setPointerCapture(e.pointerId); } catch (x) { /* */ }
      if (ptr.size === 2) { const [a, b] = [...ptr.values()]; pinch = Math.hypot(a[0] - b[0], a[1] - b[1]); }
    });
    el.addEventListener('pointermove', (e) => {
      if (drive.app.mode !== 'drive' || !ptr.has(e.pointerId)) return;
      const [x0, y0] = ptr.get(e.pointerId);
      ptr.set(e.pointerId, [e.clientX, e.clientY]);
      if (ptr.size === 1) this.drag(e.clientX - x0, e.clientY - y0);
      else if (ptr.size === 2) { const [a, b] = [...ptr.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) this.zoomBy(pinch / d); pinch = d; }
    });
    for (const ev of ['pointerup', 'pointercancel']) el.addEventListener(ev, (e) => { ptr.delete(e.pointerId); pinch = 0; });
    el.addEventListener('wheel', (e) => { if (drive.app.mode === 'drive') this.zoomBy(e.deltaY > 0 ? 1.1 : 0.9); }, { passive: true });
  }
  reset() { this.s = {}; this.off = null; this.gazeS = 0; this.gazeSV = 0; this.u = { yaw: 0, pitch: 0, idle: 99 }; this.zoom = 1; this.blend = null; this.snap = true; this.tour = null; this.obj = null; }
  // plan « Objectif » : pts = chargeur, objet à déplacer et destination (points du monde)
  showObjective(pts) { this.obj = pts && pts.length ? { pts, t: 0, w: 0, out: null } : null; }
  // toute commande de conduite : retour au plan de conduite (1 s, depuis la position atteinte)
  stopObjective() { const O = this.obj; if (O && !O.out) O.out = { t: 0, w: O.w }; }
  get objectiveOn() { return !!(this.obj && !this.obj.out); }
  // tour du chargeur (inspection avant usage) : dur secondes, n points nommés (onIndex), puis onEnd
  startTour(dur, onIndex, onEnd, n) {
    const cam = this.d.app.camera;
    this.blend = { t: 0, p: cam.position.clone(), q: cam.quaternion.clone(), fov: cam.fov };
    this.tour = { t: 0, dur, onIndex, onEnd, n, k: -1 };
  }
  tourShot(cam, F, dt) {
    const T = this.tour; T.t += dt;
    const u = clamp(T.t / T.dur, 0, 1), k = Math.min(T.n - 1, Math.floor(u * T.n));
    if (k !== T.k) { T.k = k; T.onIndex(k); }
    // départ à l'avant gauche (pneus, godet), puis tour complet dans le sens horaire vu du dessus
    const a = -2.4 + ease(u) * Math.PI * 2;
    const p = this.around(F, a, 8.5, F.S.y + 3.0);
    cam.fov = 50; cam.near = 0.1;
    cam.position.copy(this.keep(p)); cam.lookAt(F.c.x, F.S.y + 1.3, F.c.z);
    if (u >= 1) {
      this.tour = null;
      this.blend = { t: 0, p: cam.position.clone(), q: cam.quaternion.clone(), fov: cam.fov };
      T.onEnd();
    }
  }
  get mode() { return CAMS[this.i][0]; }
  get label() { return CAMS[this.i][1]; }
  next() { this.set((this.i + 1) % CAMS.length); }
  set(i) {
    if (i === this.i) return;
    this.obj = null;
    const cam = this.d.app.camera;
    this.blend = { t: 0, p: cam.position.clone(), q: cam.quaternion.clone(), fov: cam.fov };
    this.i = i; this.s = {}; this.u = { yaw: 0, pitch: 0, idle: 99 }; this.zoom = 1;
  }
  drag(dx, dy) { this.stopObjective(); const u = this.u; u.yaw = wrap(u.yaw - dx * 0.006); u.pitch = clamp(u.pitch + dy * 0.004, -0.5, 1.0); u.idle = 0; }
  zoomBy(k) { this.stopObjective(); this.zoom = clamp(this.zoom * k, 0.55, 1.9); this.u.idle = 0; }

  // repères du chargeur : centre (articulation), axe moyen des châssis, godet dans le monde
  frame() {
    const S = this.d.sim, H = S.psi + S.gamma / 2;
    const f = new THREE.Vector3(Math.cos(H), 0, -Math.sin(H)), r = new THREE.Vector3(Math.sin(H), 0, Math.cos(H));
    const b = S.bucket(0.9, 0.1), [bx, bz] = S.frontPt(b.x, 0);
    return { S, H, f, r, c: new THREE.Vector3(S.jx, S.y, S.jz), bk: new THREE.Vector3(bx, S.y + b.y + b.x * Math.sin(S.pitch), bz) };
  }
  // position autour du chargeur : angle a (0 = derrière, π/2 = à droite, π = devant), distance, hauteur
  around(F, a, dist, h, center = F.c) {
    return center.clone().addScaledVector(F.f, -Math.cos(a) * dist).addScaledVector(F.r, Math.sin(a) * dist).setY(h);
  }
  // pas de caméra sous le sol, dans un tas, hors de la clôture
  keep(p) {
    const Y = this.d.yard, Fn = SITE.fence;
    p.x = clamp(p.x, Fn.x0 + 1, Fn.x1 - 1); p.z = clamp(p.z, Fn.z0 + 1, Fn.z1 - 1);
    p.y = Math.max(p.y, Y.pileHeight(p.x, p.z) + 0.9, Y.ground(p.x, p.z) + 0.9, 0.9);
    return p;
  }

  // le chargeur bouge, ou on lui donne une commande (la personne ou le pilote de la démonstration)
  acting(S) {
    const I = this.d.lastInp || {};
    return Math.abs(S.v) > 0.05 || !!S.tip || S.pouring > 0.05 || ['throttle', 'steer', 'lift', 'curl'].some((k) => Math.abs(I[k] || 0) > 0.05);
  }

  update(dt) {
    const cam = this.d.app.camera, u = this.u, F = this.frame(), S = F.S, mode = this.mode;
    if (cam.aspect !== innerWidth / innerHeight) cam.aspect = innerWidth / innerHeight;
    if (this.snap) { this.s = {}; dt = 10; }
    // rien ne bouge : le temps des caméras ralentit, puis s'arrête (0,3 s d'attente, 1 s de ralenti) ; il repart en 0,4 s
    const real = Math.min(dt, 0.1), acting = this.acting(S);
    this.restT = acting || this.snap ? 0 : (this.restT || 0) + real;
    this.run = this.snap ? 1 : acting ? Math.min(1, (this.run ?? 1) + real / 0.4) : Math.min(this.run ?? 1, 1 - ease(this.restT - 0.3));
    const td = this.snap ? dt : dt * this.run;
    // retour doux au plan après 4 s sans geste (seulement quand le chargeur travaille)
    u.idle += td;
    if (u.idle > IDLE_RETURN) {
      u.yaw = damp(u, 'yawR', 0, 1.0, Math.min(td, 0.1)); u.pitch = damp(u, 'pitchR', 0, 1.0, Math.min(td, 0.1));
      this.zoom = damp(this, 'zoomR', 1, 1.2, Math.min(td, 0.1));
      if (Math.abs(u.yaw) < 0.002) u.yaw = 0;
    } else { u.yawR = u.yaw; u.pitchR = u.pitch; u.yawRV = u.pitchRV = 0; this.zoomR = this.zoom; this.zoomRV = 0; }
    const pad = this.d.input.camYaw || 0;
    if (pad) { u.yaw = wrap(u.yaw - pad * 1.6 * Math.min(dt, 0.1)); u.idle = 0; }
    const head = this.d.app.machine.driverHead;
    if (head) head.visible = mode !== 'cab';
    // regard de l'opérateur : la cabine est sur le châssis arrière ; il regarde où pointe le châssis avant, vers un
    // point à 5 m devant l'articulation dans l'axe du châssis avant (l'œil est 1,28 m derrière l'articulation),
    // un peu plus loin dans le virage en roulant. Presque sans retard (0,08 s : mal des transports).
    const gz = Math.atan2(5 * Math.sin(S.gamma), 1.28 + 5 * Math.cos(S.gamma)) * (1 + 0.15 * clamp(Math.abs(S.v) / 1.5, 0, 1));
    this.gaze = this.snap ? gz : damp(this, 'gazeS', gz, 0.08, Math.min(dt, 0.1));
    if (this.snap) this.gazeS = gz;
    // marche arrière (consigne du propriétaire, 14 déc.) : l'opérateur se tourne et regarde derrière lui, par-dessus
    // l'épaule droite (buste tourné, tête tournée) ; la vue de la cabine suit son regard. Retour vers l'avant à la marche avant.
    const backT = S.gear === 'AR' && !S.park ? 1 : 0;
    this.back = this.snap ? backT : damp(this, 'backS', backT, 0.35, Math.min(dt, 0.1));
    if (this.snap) this.backS = backT;
    const torso = this.d.app.machine.driverTorso;
    if (torso) torso.rotation.y = Math.PI / 2 - 0.55 * this.back;
    if (head) head.rotation.y = Math.PI / 2 + clamp(this.gaze, -0.9, 0.9) * (1 - this.back) - 2.2 * this.back;
    cam.up.set(0, 1, 0);
    if (this.tour) { if (head) head.visible = true; this.tourShot(cam, F, Math.min(dt, 0.1)); }
    else if (mode === 'cab') this.cab(cam, F);
    else if (mode === 'chase') this.chase(cam, F, td);
    else if (mode === 'operator') this.operator(cam, F, td);
    else if (mode === 'bucket') this.bucket(cam, F, td);
    else this.top(cam, F, td);
    // fondu de la vue précédente vers la nouvelle
    if (this.blend) {
      const B = this.blend; B.t += dt;
      const k = ease(B.t / BLEND);
      if (k >= 1 || this.snap) this.blend = null;
      else {
        cam.position.lerpVectors(B.p, cam.position, k);
        cam.quaternion.slerpQuaternions(B.q, cam.quaternion.clone(), k);
        cam.fov = lerp(B.fov, cam.fov, k);
        cam.up.set(0, 1, 0);
      }
    }
    // plan « Objectif » (vues extérieures), mêlé au plan de conduite selon son poids w
    const touring = this.d.tour && this.d.tour.on;
    const ob = this.obj && !this.tour && (mode === 'operator' || mode === 'chase') ? this.objective(cam, F, this.snap || touring ? 0 : Math.min(dt, 0.1)) : null;
    // centre optique : centre de la zone libre en vue Caméraman, centre de l'écran ailleurs (fondu)
    const A = mode === 'operator' && !this.tour ? this.zone : null;
    let ox = A ? innerWidth / 2 - A.cx : 0, oy = A ? innerHeight / 2 - A.cy : 0;
    if (ob) { ox = lerp(ox, ob.ox, ob.w); oy = lerp(oy, ob.oy, ob.w); }
    const o = this.off || (this.off = { x: ox, y: oy });
    const kk = this.snap ? 1 : 1 - Math.exp(-Math.min(dt, 0.1) / 0.3);
    o.x += (ox - o.x) * kk; o.y += (oy - o.y) * kk;
    this.snap = false;
    cam.updateProjectionMatrix();
    this.applyOffset();
  }

  // Plan « Objectif » : pose calculée une fois (plan fixe, stable), en hauteur derrière le chargeur, tournée vers
  // l'objectif ; les points tiennent dans la zone libre (mesurée sur les éléments affichés, visite guidée comprise).
  objective(cam, F, dt) {
    const O = this.obj;
    // la pose se calcule à la première image où la conduite avance (après la visite guidée et la fiche de départ)
    if (!O.pose && !dt) return null;
    if (!O.pose) {
      const A = this.freeArea(0), pts = O.pts, c = new THREE.Vector3();
      for (const q of pts) c.add(q);
      c.multiplyScalar(1 / pts.length);
      // regard horizontal : du chargeur vers le centre de l'objectif (devant lui si l'objectif est sur lui)
      const h = new THREE.Vector3(c.x - F.c.x, 0, c.z - F.c.z);
      if (h.length() < 4) h.copy(F.f); h.normalize();
      const f = h.multiplyScalar(Math.cos(0.72)).setY(-Math.sin(0.72)).normalize();
      const fov = 50, Fit = this.fit(pts, f, fov, cam.aspect, A, { fill: 0.82, dMin: 12, dMax: 75, d0: 24 });
      const p = this.keep(Fit.T.clone().addScaledVector(f, -Fit.D));
      const m = new THREE.Matrix4().lookAt(p, Fit.T, UP);
      O.pose = { p, q: new THREE.Quaternion().setFromRotationMatrix(m), fov, ox: innerWidth / 2 - A.cx, oy: innerHeight / 2 - A.cy };
    }
    O.t += dt;
    if (!O.out && O.t >= OBJ_IN + OBJ_HOLD) O.out = { t: 0, w: O.w };
    if (O.out) { O.out.t += dt; O.w = O.out.w * (1 - ease(O.out.t / OBJ_OUT)); }
    else O.w = ease(O.t / OBJ_IN);
    const P = O.pose, w = O.w;
    if (O.out && O.out.t >= OBJ_OUT) { this.obj = null; return null; }
    cam.position.lerp(P.p, w);
    cam.quaternion.slerp(P.q, w);
    cam.fov = lerp(cam.fov, P.fov, w);
    return { w, ox: P.ox, oy: P.oy };
  }

  cab(cam, F) {
    // œil juste derrière la tête de l'opérateur (tête masquée) : on voit le volant, les mains et la manette
    const root = this.d.app.machine.root;
    root.updateMatrixWorld();
    const eye = new THREE.Vector3(-1.28, 3.12, -0.26).applyMatrix4(root.matrixWorld);
    const look = new THREE.Vector3(8, 0.1, -0.05).applyMatrix4(root.matrixWorld);
    cam.fov = 75; cam.near = 0.05;
    cam.position.copy(eye); cam.lookAt(look);
    const u = this.u;
    const g = (this.gaze || 0) * (1 - (this.back || 0)) - 2.7 * (this.back || 0) + u.yaw * 1.3;
    if (g) cam.rotateOnWorldAxis(UP, g);
    if (u.pitch) cam.rotateX(-u.pitch * 0.6);
  }

  chase(cam, F, dt) {
    const s = this.s, S = F.S, u = this.u;
    const H = damp(s, 'H', s.H === undefined ? F.H : s.H + wrap(F.H - s.H), 0.45, dt);
    const f = new THREE.Vector3(Math.cos(H), 0, -Math.sin(H));
    const back = damp(s, 'back', 9.5 + 2.5 * Math.min(1, Math.abs(S.v) / 3.6), 0.7, dt) * this.zoom;
    const up = damp(s, 'up', Math.max(0, S.carryHeight() - 1.5) * 0.45, 0.7, dt);
    const tgt = F.c.clone().setY(S.y + 1.6 + up).addScaledVector(f, 2.5);
    const a = u.yaw, r = new THREE.Vector3(Math.sin(H), 0, Math.cos(H));
    const p = F.c.clone().addScaledVector(f, -Math.cos(a) * back).addScaledVector(r, Math.sin(a) * back);
    p.y = S.y + 4.6 + up * 0.5 + u.pitch * back * 0.7;
    cam.fov = 55; cam.near = 0.1;
    cam.position.copy(this.keep(p)); cam.lookAt(tgt);
  }

  // ------------------------------------------------------------- Caméraman (réalisateur automatique)
  // Règles : docs/camera-direction.md. Trois étapes à chaque image :
  // 1. situation() : ce qui se passe (marche, vitesse, commandes, but : tas, benne, trémie ou cible, piéton) ;
  // 2. choix du plan (hystérésis : un plan dure au moins MIN_SHOT s ; changement de marche = décision tout de
  //    suite ; une situation incertaine garde le plan neutre) ;
  // 3. cadrage : angle autour du chargeur et plongée du plan (amortis, vitesse limitée), puis distance et point
  //    visé calculés pour que le chargeur, le but, l'espace devant (sens de la marche) et le piéton tiennent dans
  //    la zone libre de l'écran (entre les panneaux) ; la caméra contourne ce qui cache le chargeur.

  // but du moment : cible d'exercice, sinon la benne (godet plein) ou le tas le plus proche (godet vide)
  goal(F) {
    const D = this.d, Y = D.yard, S = F.S, V = THREE.Vector3, bk = F.bk;
    const T = D.targetList && D.targetList[0];
    // cible : l'anneau au sol et son numéro (4,3 m) ; la flèche au-dessus peut sortir du cadre
    if (T && T.x != null) return { kind: 'target', x: T.x, z: T.z, pts: [new V(T.x, 0, T.z), new V(T.x, 1.8, T.z), new V(T.x, 4.6, T.z)] };
    const Tr = Y.truck;
    if ((S.load > 0.4 || S.lift > 0.55) && !Tr.away) {
      const b = Tr.bed, near = Math.sign(bk.z - b.cz) || -1, zN = b.cz + near * b.hz, zF = b.cz - near * b.hz;
      // rebord de la benne (2,45 m) du côté du chargeur, sol sous ce rebord, rebord opposé
      return { kind: 'truck', x: b.cx, z: zN, bed: b, pts: [new V(b.cx - b.hx, 2.45, zN), new V(b.cx + b.hx, 2.45, zN), new V(b.cx, 0, zN), new V(b.cx, 2.45, zF)] };
    }
    let best = null, bd = 1e9;
    for (const p of Y.piles) {
      const top = p.height(p.cx, p.cz); if (top < 0.4) continue;
      const d = Math.hypot(p.cx - bk.x, p.cz - bk.z); if (d < bd) { bd = d; best = p; }
    }
    if (!best) return null;
    // face du tas du côté du chargeur
    const dx = best.cx - bk.x, dz = best.cz - bk.z, L = Math.hypot(dx, dz) || 1;
    let fx = best.cx, fz = best.cz;
    for (let d = 0; d < L; d += 0.4) { const x = bk.x + dx / L * d, z = bk.z + dz / L * d; if (Y.pileHeight(x, z) > 0.3) { fx = x; fz = z; break; } }
    const top = best.height(best.cx, best.cz);
    return { kind: 'pile', x: fx, z: fz, pts: [new V(fx, 0, fz), new V(fx, 1.2, fz), new V(fx + dx / L * 2.5, Math.min(top, 2.2), fz + dz / L * 2.5)] };
  }

  // distance du godet à l'obstacle droit devant (tas, benne, trémie), dans un couloir de la largeur du godet
  gapAhead(F, reach) {
    const Y = this.d.yard, S = F.S, bk = F.bk, H = S.psi + S.gamma, fx = Math.cos(H), fz = -Math.sin(H);
    const T = Y.truck;
    for (let d = 0; d <= reach; d += 0.3) {
      for (const w of [0, -1.1, 1.1]) {
        const x = bk.x + fx * d - fz * w, z = bk.z + fz * d + fx * w;
        if (Y.pileHeight(x, z) > 0.25) return { d, kind: 'pile' };
        if (!T.away && T.bed.contains(x, z, 0.3)) return { d, kind: 'truck' };
        if (Math.hypot(x - SITE.hopper.x, z - SITE.hopper.z) < 2) return { d, kind: 'hopper' };
      }
    }
    return null;
  }

  // ce qui se passe : candidat de plan
  situation(F, dt) {
    const s = this.s, S = F.S, D = this.d, I = D.lastInp || {};
    const toolNow = Math.abs(I.lift || 0) > 0.05 || Math.abs(I.curl || 0) > 0.05;
    const active = toolNow || Math.abs(I.throttle || 0) > 0.05 || Math.abs(I.steer || 0) > 0.05 || Math.abs(S.v) > 0.1;
    s.idleT = active ? 0 : (s.idleT || 0) + dt;
    s.toolT = toolNow ? 2.5 : Math.max(0, (s.toolT || 0) - dt);
    const G = this.goal(F);
    const ahead = S.gear !== 'AR' ? this.gapAhead(F, 12) : null;
    const inShot = (n) => s.shot === n;
    let c = 'neutre';
    if (S.tip) c = 'large';
    else if (S.gear === 'AR' && !S.park) c = 'recul';
    else if (S.pouring > 0.05 || (S.overBed && (s.toolT > 0 || inShot('deversement')))) c = 'deversement';
    else if (S.inPile || (ahead && ahead.kind === 'pile' && ahead.d < 0.8 && s.toolT > 0)) c = 'remplissage';
    else if (ahead && ahead.d < (ahead.kind === 'truck' ? 11 : 9) + (inShot('approche') ? 2 : 0) && S.gear === 'AV') c = 'approche';
    else if (S.gear === 'AV' && !S.park && (Math.abs(S.v) > 0.2 || s.idleT < 3)) {
      c = 'route';
    } else if (s.shot) c = s.shot;   // arrêt : le plan en cours reste
    return { c, G, ahead, toolNow };
  }

  // paramètres d'un plan : angle autour du chargeur (0 = derrière, π = devant, côté choisi à part), plongée,
  // champ, points à cadrer, distances permises
  shotSpec(name, F, Sit) {
    const S = F.S, V = THREE.Vector3, Y = this.d.yard, bk = F.bk, s = this.s;
    const y0 = S.y || 0, M = this.machinePts(F), G = Sit.G, pts = M.slice();
    const H2 = S.psi + S.gamma * 1.6, sp = Math.abs(S.v);
    // espace devant (sens de la marche) : point où sera le godet dans 2 à 3 s, dans le virage
    const lead = (k) => new V(bk.x + Math.cos(H2) * k, y0, bk.z - Math.sin(H2) * k);
    const W = Y.walker, wd = Math.hypot(W.x - S.jx, W.z - S.jz);
    let o;
    switch (name) {
      case 'route': {
        pts.push(lead(3 + sp * 2.2));
        if (G && Math.hypot(G.x - bk.x, G.z - bk.z) < 28) pts.push(...G.pts);
        o = { a: 0.5 + clamp(S.gamma * 0.5, -0.3, 0.3) * (s.side || 1), pitch: 0.36, fov: 50, fill: 0.86, dMin: 9, dMax: 30 };
        break;
      }
      case 'approche': {
        const truck = Sit.ahead && Sit.ahead.kind === 'truck';
        if (G && (G.kind === Sit.ahead?.kind || G.kind === 'target')) pts.push(...G.pts);
        else pts.push(lead((Sit.ahead ? Sit.ahead.d : 3) + 0.5));
        pts.push(lead(Math.min(4, (Sit.ahead ? Sit.ahead.d : 2) + 0.6)));
        // angles voisins pour l'approche, le travail et le recul : la caméra reste presque à la même place
        // tas : trois quarts avant, bas : lèvre du godet, face du tas, articulation ;
        // benne : presque de côté, à la hauteur du rebord : hauteur du godet, rebord et espace qui reste
        o = truck ? { a: 1.95, pitch: 0.14, fov: 46, fill: 0.86, dMin: 7, dMax: 20 }
          : { a: 2.1, pitch: 0.22, fov: 46, fill: 0.86, dMin: 7, dMax: 20 };
        break;
      }
      case 'remplissage': {
        pts.length = 0;
        // avant du chargeur (godet, roues avant, articulation) et tas autour du godet
        pts.push(...M.slice(4));
        const [ax, az] = S.frontPt(0, 0); pts.push(new V(ax, y0, az), new V(ax, y0 + 2.2, az), lead(1.5), lead(2.5).setY(y0 + 1.6));
        o = { a: 2.1, pitch: 0.24, fov: 46, fill: 0.84, dMin: 6, dMax: 14 };
        break;
      }
      case 'deversement': {
        pts.length = 0; pts.push(...M.slice(4));
        if (G && G.kind === 'truck') pts.push(...G.pts);
        pts.push(bk.clone().setY(y0), bk.clone().setY(bk.y + 0.6));
        o = { a: 1.85, pitch: 0.2, fov: 46, fill: 0.84, dMin: 7, dMax: 18 };
        break;
      }
      case 'recul': {
        // devant et en hauteur : le chargeur au premier plan, la zone où il recule derrière lui
        const Hr = S.psi - S.gamma * 0.8, k = 6 + sp * 2.5, [rx, rz] = S.rearPt(-3.4, 0);
        pts.push(new V(rx - Math.cos(Hr) * k, y0, rz + Math.sin(Hr) * k), new V(rx - Math.cos(Hr) * k * 0.6, y0, rz + Math.sin(Hr) * k * 0.6));
        o = { a: 2.35, pitch: 0.46, fov: 50, fill: 0.86, dMin: 9, dMax: 26 };
        break;
      }
      case 'large': {
        if (G && Math.hypot(G.x - S.jx, G.z - S.jz) < 30) pts.push(...G.pts);
        pts.push(lead(5));
        o = { a: 0.75, pitch: 0.62, fov: 50, fill: 0.8, dMin: 14, dMax: 36 };
        break;
      }
      default: {   // neutre : trois quarts arrière, à mi-hauteur, le chargeur au centre
        pts.push(lead(3));
        o = { a: 0.55, pitch: 0.4, fov: 50, fill: 0.8, dMin: 10, dMax: 22 };
      }
    }
    // prochaine destination d'un défi (cible au sol, demande 273) : elle reste dans l'image avec le chargeur, quel que
    // soit le plan ; elle compte parmi les points essentiels et la caméra peut reculer un peu plus pour la garder
    // demande 277 : seulement quand elle est devant (dans le sens de la marche), avec au plus un léger recul ;
    // la caméra ne tourne jamais vers elle (les flèches et les chevrons montrent le chemin)
    let dest = G && G.kind === 'target' && name !== 'remplissage' && name !== 'deversement' ? Math.hypot(G.x - S.jx, G.z - S.jz) : Infinity;
    if (dest < 45) {
      const dir = S.gear === 'AR' ? -1 : 1, fwd = ((G.x - S.jx) * F.f.x + (G.z - S.jz) * F.f.z) * dir;
      if (fwd < -2) dest = Infinity;
    }
    if (dest < 45) {
      for (const q of G.pts) if (!pts.includes(q)) pts.push(q);
      // marche arrière vers la cible : la caméra monte un peu, la cible derrière le chargeur n'est pas cachée par lui
      if (name === 'recul') o.pitch = Math.max(o.pitch, 0.68);
      o.dMax = Math.max(o.dMax, Math.min(o.dMax + 8, dest + 6));
    }
    // piéton à moins de 9 m : il entre dans le cadre (machine, piéton et l'espace entre eux)
    // les points essentiels (chargeur, espace devant, piéton, destination) passent avant le but quand tout ne tient pas
    o.core = name === 'remplissage' || name === 'deversement' ? pts : [...M, ...pts.slice(M.length).filter((q) => !G || dest < 45 || !G.pts.includes(q))];
    if (wd < 9) {
      const P = [new V(W.x, 0, W.z), new V(W.x, 1.8, W.z)];
      pts.push(...P); if (o.core !== pts) o.core.push(...P);
      o.dMax += 5; o.ped = wd; o.pitch = Math.min(o.pitch, 0.34);
    }
    o.pts = pts;
    return o;
  }

  // contour du chargeur : 4 coins arrière (bas et haut), puis avant : godet (bas, haut) et roues avant
  machinePts(F) {
    const S = F.S, V = THREE.Vector3, y0 = S.y || 0, out = [];
    for (const w of [-1.3, 1.3]) { const [x, z] = S.rearPt(-3.4, w); out.push(new V(x, y0, z), new V(x, y0 + 3.3, z)); }
    // godet : lame, talon, dos et haut du dos (repère du godet), aux deux coins
    for (const [u, v] of [[1.75, -0.52], [0.32, -0.45], [0.14, -0.15], [1.05, 0.72]]) {
      const b = S.bucket(u, v), by = y0 + b.y + b.x * Math.sin(S.pitch || 0);
      for (const w of [-1.35, 1.35]) { const [x, z] = S.frontPt(b.x, w); out.push(new V(x, Math.max(y0, by), z)); }
    }
    for (const w of [-1.3, 1.3]) { const [x, z] = S.frontPt(1.65, w); out.push(new V(x, y0, z)); }
    return out;
  }

  // segment caméra → point caché par le décor (tas, camion, trémie, roulotte, blocs…)
  hidden(a, b) {
    // le point lui-même peut être sur un objet (rebord de la benne, face du tas) : on ne compte pas l'objet qui le
    // porte, ni le dernier mètre devant lui
    const Y = this.d.yard, T = Y.truck, L = [...this.boxes(), ...(T.away ? [] : T.obstacles)].filter((o) => !o.contains(b.x, b.z, 0.4));
    const len = a.distanceTo(b), tEnd = 1 - Math.min(0.5, 1 / Math.max(1, len));
    for (let k = 1; k < 16; k++) {
      const t = k / 16 * tEnd, x = a.x + (b.x - a.x) * t, y = a.y + (b.y - a.y) * t, z = a.z + (b.z - a.z) * t;
      if (y < Y.pileHeight(x, z) - 0.15) return true;
      for (const o of L) if (y < o.top && o.contains(x, z)) return true;
    }
    return false;
  }
  boxes() {
    const Y = this.d.yard;
    if (!this._boxes) this._boxes = Y.blocks.filter((o) => o.top > 1.2 && o.kind !== 'sign' && o.kind !== 'berm');
    return this._boxes;
  }
  // premier plan encombré : le camion, la roulotte, la trémie… tout près de la caméra, dans la première moitié
  // de la ligne de visée vers le chargeur q (il cacherait une grande partie de l'image)
  crowded(p, q) {
    const T = this.d.yard.truck, L = [...this.boxes(), ...(T.away ? [] : T.obstacles)];
    for (let t = 0; t <= 0.5; t += 0.1) {
      const x = p.x + (q.x - p.x) * t, y = p.y + (q.y - p.y) * t, z = p.z + (q.z - p.z) * t;
      for (const o of L) if (y < o.top + 0.8 && o.contains(x, z, 1)) return true;
    }
    return false;
  }
  // part de l'image occupée par le camion (benne et cabine) vue de p vers T (0 à 1) : contour projeté de chaque
  // boîte, rogné au cadre. Une boîte qui passe derrière la caméra (caméra contre le camion ou dedans) compte au moins
  // pour la moitié de l'image.
  truckCover(p, T, fov, aspect, A) {
    const Tr = this.d.yard.truck;
    if (Tr.away) return 0;
    const pc = this._pc || (this._pc = new THREE.PerspectiveCamera(50, 1, 0.1, 300));
    pc.fov = fov; pc.aspect = aspect; pc.updateProjectionMatrix();
    pc.position.copy(p); pc.lookAt(T); pc.updateMatrixWorld();
    const v = new THREE.Vector3();
    let sum = 0;
    for (const o of [Tr.obstacles[0], Tr.obstacles[1]]) {
      const c = Math.cos(o.ang), s = Math.sin(o.ang), pts = [];
      let behind = 0;
      for (const u of [-o.hx, o.hx]) for (const w of [-o.hz, o.hz]) for (const y of [0.3, o.top]) {
        v.set(o.cx + u * c + w * s, y, o.cz - u * s + w * c).applyMatrix4(pc.matrixWorldInverse);
        if (v.z > -0.4) { behind++; continue; }
        v.applyMatrix4(pc.projectionMatrix);
        pts.push([v.x, v.y]);
      }
      let a = pts.length >= 3 ? clipArea(hull(pts)) / 4 : 0;
      if (behind && behind < 8 && a > 0) a = Math.max(a, 0.5);
      sum += a;
    }
    // part de la zone libre (entre les panneaux), pas de tout l'écran
    return Math.min(1, A ? sum / Math.max(0.15, A.fw * A.fh) : sum);
  }

  // Poses candidates d'un plan (côté, angle, plongée) : coût de chacune. Près du camion, d'autres angles s'ajoutent
  // (plus de côté, plus haut : par-dessus le rebord de la benne) pour que le camion ne remplisse pas l'avant-plan.
  poseCost(F, o, cam, A, sd, da, dp, pref) {
    const s = this.s, S = F.S, W = this.d.yard.walker;
    const f = this.lookDir(F, sd * (o.a + da), clamp(o.pitch + dp, -0.15, 1.2));
    const Fit = this.fit(o.pts, f, o.fov, cam.aspect, A, { ...o, d0: s.d || 12 });
    const D = clamp(Fit.D * this.zoom, 4, 60), p = Fit.T.clone().addScaledVector(f, -D);
    const Fn = SITE.fence, out = p.x < Fn.x0 + 1.5 || p.x > Fn.x1 - 1.5 || p.z < Fn.z0 + 1.5 || p.z > Fn.z1 - 1.5;
    this.keep(p);
    const key = [F.bk, F.c.clone().setY((S.y || 0) + 1.5), F.c.clone().addScaledVector(F.f, -3).setY((S.y || 0) + 2.5)];
    const cover = this.truckCover(p, Fit.T, o.fov, cam.aspect, A), front = cover > 0.02 ? this.truckFront(p, F) : 0;
    let v = 2.5 * this.occlusion(p, key) + this.occlusion(p, o.pts) + (this.crowded(p, F.c) ? 1.2 : 0) + (out ? 1.5 : 0)
      + 5 * Math.max(0, cover - 0.18) + (cover > 0.33 ? 3 : 0) + 15 * cover * front + (front > 0.5 && cover > 0.1 ? 1.5 : 0)
      + 0.5 * Math.abs(da) + 0.8 * dp + (sd === pref ? 0 : 0.6);
    if (o.ped) { const wl = (W.x - S.jx) * F.r.x + (W.z - S.jz) * F.r.z; v -= Math.sign(wl) === sd ? 0.5 : 0; }
    return { sd, da, dp, v, cover };
  }
  // camion à l'avant-plan : sa partie la plus proche est plus près de la caméra que le chargeur (0 à 1)
  truckFront(p, F) {
    const T = this.d.yard.truck;
    let dT = 1e9;
    for (const o of T.obstacles) {
      const [u, w] = o.local(p.x, p.z), du = Math.max(0, Math.abs(u) - o.hx), dw = Math.max(0, Math.abs(w) - o.hz), dy = Math.max(0, p.y - o.top);
      dT = Math.min(dT, Math.hypot(du, dw, dy));
    }
    const dL = Math.hypot(p.x - F.c.x, p.y - (F.S.y || 0) - 1.5, p.z - F.c.z);
    return clamp((dL - dT) / 4, 0, 1);
  }
  truckNear(F) {
    const T = this.d.yard.truck;
    return !T.away && Math.hypot(T.bed.cx - F.c.x, T.bed.cz - F.c.z) < 22;
  }
  // choix du côté et de l'angle (règle des 180° : le côté actuel est gardé s'il est acceptable). nxt : plan qui suit
  // d'habitude (approche du camion → déversement → recul) : le côté se choisit dès l'approche pour convenir aussi au
  // plan suivant, sans changement de côté au moment de déverser.
  pickPose(F, o, cam, A, pref, nxt) {
    const near = this.truckNear(F);
    const opts = (q) => (near ? [[0, 0], [-0.4, 0], [0.4, 0], [Math.PI / 2 - q.a, 0], [Math.PI / 2 - q.a - 0.5, 0], [0, 0.3], [Math.PI / 2 - q.a, 0.3], [-0.4, 0.3], [0.75 - q.a, 0.35]] : [[0, 0]])
      .filter(([da]) => q.a + da >= 0.2 && q.a + da <= Math.PI - 0.2);
    const bestOn = (q, sd) => opts(q).map(([da, dp]) => this.poseCost(F, q, cam, A, sd, da, dp, pref)).reduce((m, c) => (c.v < m.v ? c : m));
    const per = [pref, -pref].map((sd) => {
      const c = bestOn(o, sd);
      return nxt ? { ...c, v: c.v + 0.6 * bestOn(nxt, sd).v } : c;
    });
    return per[0].v < 1.2 || per[0].v <= per[1].v ? per[0] : per[1];
  }

  // part des points importants cachés depuis la position p (0 à 1)
  occlusion(p, pts) {
    let n = 0;
    for (const q of pts) if (this.hidden(p, q)) n++;
    return n / pts.length;
  }

  // direction du regard (caméra → cible) pour un angle a autour du chargeur (0 = derrière) et une plongée
  lookDir(F, a, pitch) {
    const h = F.f.clone().multiplyScalar(Math.cos(a)).addScaledVector(F.r, -Math.sin(a));
    return h.multiplyScalar(Math.cos(pitch)).setY(-Math.sin(pitch)).normalize();
  }

  // Cadrage (repris du chariot, CamDirector.fit) : point visé T et distance D pour que les points tiennent dans
  // la zone libre A (demi-largeur fw, demi-hauteur fh en unités de l'écran normalisé), centre optique au centre
  fit(pts, f, fov, aspect, A, o) {
    const r = new THREE.Vector3().crossVectors(f, UP).normalize(), u = new THREE.Vector3().crossVectors(r, f);
    const tv = Math.tan(fov * Math.PI / 360), th = tv * aspect;
    const T = new THREE.Vector3();
    for (const p of pts) T.add(p);
    T.multiplyScalar(1 / pts.length);
    let D = o.d0 || 12;
    const rel = new THREE.Vector3(), fill = o.fill || 0.86;
    let kk = 1;
    for (let it = 0; it < 14; it++) {
      let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
      for (const p of pts) {
        rel.subVectors(p, T);
        const z = Math.max(0.4, rel.dot(f) + D);
        const sx = rel.dot(r) / (z * th), sy = rel.dot(u) / (z * tv);
        x0 = Math.min(x0, sx); x1 = Math.max(x1, sx); y0 = Math.min(y0, sy); y1 = Math.max(y1, sy);
      }
      const k = Math.max((x1 - x0) / (2 * A.fw * fill), (y1 - y0) / (2 * A.fh * fill));
      T.addScaledVector(r, (x0 + x1) / 2 * D * th).addScaledVector(u, (y0 + y1) / 2 * D * tv);
      kk = k * D;
      D = clamp(D * Math.pow(k, 0.85), o.dMin, o.dMax);
      kk /= D;
    }
    return { T, D, k: kk };
  }

  // Zone libre de la vue 3D, entre les panneaux (mesurée 4 fois par seconde, amortie) : centre (cx, cy en
  // pixels) et demi-tailles fw, fh (unités de l'écran normalisé). Panneaux : ceux de la conduite (#drive).
  freeArea(dt) {
    const W = innerWidth, H = innerHeight;
    this.faT = (this.faT || 0) - dt;
    if (this.faT <= 0 || !this.faRaw || this.faW !== W || this.faH !== H) {
      this.faT = 0.25; this.faW = W; this.faH = H;
      const boxes = [];
      document.querySelectorAll(COVER).forEach((e) => {
        if (e.classList.contains('hidden') || e.closest('.hidden')) return;
        const cs = getComputedStyle(e);
        if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0) return;
        const r = e.getBoundingClientRect();
        if (r.width > 2 && r.height > 2 && !(r.width > W * 0.7 && r.height > H * 0.6)) boxes.push(r);
      });
      let l = 0, r = W, t = 0, b = H;
      for (const q of boxes) {
        if (!(q.top < H * 0.72 && q.bottom > H * 0.3)) continue;   // colonnes : panneaux qui couvrent la bande du milieu
        if (q.right < W * 0.42) l = Math.max(l, q.right);
        else if (q.left > W * 0.58) r = Math.min(r, q.left);
      }
      if (r - l < W * 0.35) { l = 0; r = W; }
      for (const q of boxes) {
        if (q.right <= l + 20 || q.left >= r - 20) continue;
        if (q.bottom < H * 0.45) t = Math.max(t, q.bottom);
        else if (q.top > H * 0.55) b = Math.min(b, q.top);
      }
      if (b - t < H * 0.3) { t = 0; b = H; }
      // demande 277 : tout autre élément encore dans la zone (bulle de la visite guidée, message, boutons du bas…)
      // la rogne par le côté qui garde la plus grande aire (zone de 30 % × 25 % de l'écran au moins)
      for (let pass = 0; pass < 3; pass++) {
        let cut = false;
        for (const q of boxes) {
          if (q.right <= l + 2 || q.left >= r - 2 || q.bottom <= t + 2 || q.top >= b - 2) continue;
          const opts = [[q.right, r, t, b], [l, q.left, t, b], [l, r, q.bottom, b], [l, r, t, q.top]]
            .filter(([L, Rr, T, B]) => Rr - L >= W * 0.3 && B - T >= H * 0.25);
          if (!opts.length) continue;
          [l, r, t, b] = opts.reduce((m, o) => ((o[1] - o[0]) * (o[3] - o[2]) > (m[1] - m[0]) * (m[3] - m[2]) ? o : m));
          cut = true;
        }
        if (!cut) break;
      }
      this.faRaw = { l: l + 8, r: r - 8, t: t + 8, b: b - 8 };
    }
    const R = this.faRaw, S = this.faS || (this.faS = { ...R });
    const k = dt > 0 ? Math.min(1, dt * 3) : 1;
    for (const key of ['l', 'r', 't', 'b']) S[key] += (R[key] - S[key]) * k;
    return { cx: (S.l + S.r) / 2, cy: (S.t + S.b) / 2, fw: (S.r - S.l) / W, fh: (S.b - S.t) / H, l: S.l, r: S.r, t: S.t, b: S.b };
  }

  // centre optique au centre de la zone libre (Caméraman seulement ; fondu vers 0 pour les autres vues)
  applyOffset() {
    const cam = this.d.app.camera, o = this.off;
    if (!o || (Math.abs(o.x) < 0.5 && Math.abs(o.y) < 0.5)) { if (cam.view && cam.view.enabled) { cam.clearViewOffset(); cam.updateProjectionMatrix(); } return; }
    const W = innerWidth, H = innerHeight;
    cam.setViewOffset(W, H, o.x, o.y, W, H);
    cam.updateProjectionMatrix();
  }

  operator(cam, F, dt) {
    const s = this.s, S = F.S, u = this.u;
    const A = this.zone = this.freeArea(dt);
    const Sit = this.situation(F, dt);
    // ---- choix du plan (hystérésis)
    s.shotT = (s.shotT ?? 99) + dt;
    const gearChanged = s.gear !== undefined && s.gear !== S.gear;
    if (gearChanged) s.gearEv = 1.2;           // l'apprenant vient de choisir sa marche : décider maintenant
    s.gear = S.gear;
    s.gearEv = Math.max(0, (s.gearEv || 0) - dt);
    if (!s.shot) { s.shot = Sit.c; s.shotT = 0; }
    if (Sit.c !== s.shot) {
      s.candT = s.cand === Sit.c ? s.candT + dt : 0; s.cand = Sit.c;
      const urgent = Sit.c === 'large' && S.tip;
      const need = s.gearEv > 0 || urgent ? 0.25 : 0.7;
      if (s.candT >= need && (s.shotT >= MIN_SHOT || s.gearEv > 0 || urgent || this.snap)) { s.shot = Sit.c; s.shotT = 0; s.side = null; }
    } else { s.cand = null; s.candT = 0; }
    this.shotName = s.shot;
    const o = this.shotSpec(s.shot, F, Sit);
    // ---- côté et angle (règle des 180° : on garde le côté s'il est acceptable). Décidés au changement de plan (donc
    // aussi au changement de marche) : côté caché, hors de la cour, premier plan encombré, ou camion qui remplirait
    // l'avant-plan (plus du tiers de l'image) ou passerait entre la caméra et le chargeur. Près du camion, le choix
    // est revu 2 fois par seconde ; une pose mauvaise depuis 0,5 s est remplacée.
    const curA = s.a ?? 0.5, pref = s.side || (wrap(curA) < 0 ? -1 : 1);
    if (s.side == null) {
      const nxt = s.shot === 'approche' && Sit.ahead && Sit.ahead.kind === 'truck' ? this.shotSpec('deversement', F, Sit)
        : s.shot === 'deversement' ? this.shotSpec('recul', F, Sit) : null;
      const P = this.pickPose(F, o, cam, A, pref, nxt);
      s.side = P.sd; s.aOff = P.da; s.dpOff = P.dp; s.decide = true; s.chkT = 0.5; s.badT = 0;
    } else if (this.truckNear(F)) {
      s.chkT = (s.chkT ?? 0.5) - dt;
      if (s.chkT <= 0 && s.decT > 1.5) {
        s.chkT = 0.5;
        const C = this.poseCost(F, o, cam, A, s.side, s.aOff || 0, s.dpOff || 0, s.side);
        s.badT = C.cover > 0.3 || C.v > 2.4 ? (s.badT || 0) + 0.5 : 0;
        if (s.badT >= 0.5) {
          const P = this.pickPose(F, o, cam, A, s.side);
          if (P.v < C.v - 0.8 && (P.sd !== s.side || Math.abs(P.da - (s.aOff || 0)) > 0.2 || Math.abs(P.dp - (s.dpOff || 0)) > 0.1)) {
            s.side = P.sd; s.aOff = P.da; s.dpOff = P.dp; s.decide = true;
          }
          s.badT = 0;
        }
      }
    }
    // ---- angle et plongée : amortis, vitesse limitée (le caméraman marche) ; grand déplacement : il monte un peu
    const aT = s.side * (o.a + (s.aOff || 0));
    // obstacle entre la caméra et le chargeur : 5 contrôles par seconde, petit décalage d'angle ou plongée plus forte
    s.occT = (s.occT ?? 0) - dt;
    if (s.occT <= 0 || s.occ == null) {
      s.occT = 0.2;
      const dEst = s.d ?? o.dMin, key = [F.bk, F.c.clone().setY((S.y || 0) + 1.5), F.c.clone().addScaledVector(F.f, -3).setY((S.y || 0) + 2.5)];
      // le sujet (chargeur) et le piéton ; le but peut être caché un moment
      if (o.ped != null) { const W = this.d.yard.walker; key.push(new THREE.Vector3(W.x, 1.6, W.z)); }
      let best = null;
      for (const [da, dp] of [[0, 0], [s.occ ? s.occ[0] : 0, s.occ ? s.occ[1] : 0], [0.35, 0], [-0.35, 0], [0, 0.25], [0.7, 0], [-0.7, 0], [0.35, 0.3], [-0.35, 0.3], [0, 0.45], [0.7, 0.4], [-0.7, 0.4], [1.05, 0.3], [-1.05, 0.3]]) {
        const p = F.c.clone().addScaledVector(this.lookDir(F, aT + s.side * da, o.pitch + dp), -dEst);
        if (this.occlusion(p, key) === 0 && !this.crowded(p, F.c) && this.truckCover(p, F.c, o.fov, cam.aspect, A) < 0.33) { best = [da, dp]; break; }
      }
      s.occ = best || [0, 0.35];
    }
    // décision (nouveau plan, changement de marche, nouveau côté) : la caméra va tout de suite à la nouvelle pose.
    // Grand écart (plus de 0,75 rad, p. ex. changement de côté) : coupe franche, à ce moment naturel (on ne tourne
    // pas 2 s autour du chargeur, on ne passe ni dans la machine ni dans le camion). Écart moyen : déplacement
    // rapide et doux (0,55 à 0,8 s, départ et arrivée sans à-coup). Petit écart : la marche amortie habituelle.
    s.decT = (s.decT ?? 0) + dt;
    if (s.decide) {
      s.decide = false; s.decT = 0;
      delete s.oa; delete s.oaV;
      const aim = aT + s.side * s.occ[0];
      if (s.a != null) {
        const gap = Math.abs(wrap(aim - s.a));
        if (gap > CUT_ARC) {
          for (const k of ['a', 'aD', 'aDV', 'op', 'opV', 'pitch', 'pitchV', 'd', 'dV', 'tx', 'txV', 'ty', 'tyV', 'tz', 'tzV', 'fov', 'fovV']) delete s[k];
          s.move = null; this.cutN = (this.cutN || 0) + 1;
        } else if (gap > 0.2) s.move = { t: 0, from: s.a, dur: 0.45 + 0.45 * gap };
      }
    }
    const oa = damp(s, 'oa', s.occ[0], 0.9, dt), op = damp(s, 'op', s.occ[1], 0.9, dt);
    const aS = s.a ?? aT + s.side * oa, aAim = aS + wrap(aT + s.side * oa - aS);
    if (s.move) {
      const M = s.move, k0 = ease5(M.t / M.dur);
      M.t += dt;
      const to = M.from + wrap(aT + s.side * oa - M.from), k = ease5(M.t / M.dur);
      s.a = wrap(M.from + (to - M.from) * k);
      s.aDV = (to - M.from) * (k - k0) / Math.max(dt, 1e-3);
      if (M.t >= M.dur) { s.move = null; s.aD = s.a; s.aDV = 0; }
    } else {
      // le caméraman marche par le plus court chemin autour du chargeur (petits écarts : 0,6 à 1,2 rad/s)
      if (s.aD != null) s.aD = aS + wrap(s.aD - aS);
      const aD = damp(s, 'aD', aAim, 1.1, dt), rate = clamp(0.6 + 0.6 * Math.abs(aAim - aS), 0.6, 1.2);
      s.a = wrap(aS + clamp(aD - aS, -rate * dt, rate * dt));
      if (s.aD != null) s.aD = s.a + wrap(s.aD - s.a);
    }
    const swing = clamp(Math.abs(aAim - s.a) / 1.6, 0, 1);
    const pitch = damp(s, 'pitch', Math.min(o.pitch + op + (s.dpOff || 0) + swing * 0.25, o.ped != null ? 0.6 : 1.1), 1.0, dt) + u.pitch * 0.6;
    const fov = damp(s, 'fov', o.fov, 1.0, dt);
    // ---- cadrage dans la zone libre, puis amortissement de la distance et du point visé (relatif au chargeur)
    const f = this.lookDir(F, s.a + u.yaw, clamp(pitch, -0.15, 1.2));
    let Fit = this.fit(o.pts, f, fov, cam.aspect, A, { ...o, d0: s.d || 12 });
    if (Fit.k > 1.03 && o.core && o.core.length < o.pts.length) Fit = this.fit(o.core, f, fov, cam.aspect, A, { ...o, d0: s.d || 12 });
    // le cadrage dépend de l'angle (déjà amorti) : pendant que la caméra tourne, il suit de près (sinon le
    // chargeur sort de la zone libre) ; à l'arrêt de la rotation, il s'amortit davantage (changement de points)
    const tm = lerp(0.6, 0.2, clamp(Math.abs(s.aDV || 0) / 0.6, 0, 1));
    const dS = damp(s, 'd', Fit.D * this.zoom, tm * 1.5, dt);
    const tx = damp(s, 'tx', Fit.T.x - F.c.x, tm, dt), ty = damp(s, 'ty', Fit.T.y, tm, dt), tz = damp(s, 'tz', Fit.T.z - F.c.z, tm, dt);
    const T = new THREE.Vector3(F.c.x + tx, ty, F.c.z + tz);
    const p = this.keep(T.clone().addScaledVector(f, -dS));
    cam.fov = fov; cam.near = 0.1;
    cam.position.copy(p); cam.lookAt(T);
  }

  bucket(cam, F, dt) {
    // de côté (gauche), un peu en arrière du godet, à sa hauteur
    const s = this.s, u = this.u, bk = F.bk;
    const by = damp(s, 'by', bk.y, 0.25, dt);
    const ctr = new THREE.Vector3(bk.x, by, bk.z);
    const a = -1.45 + u.yaw, d = 5 * this.zoom;
    const p = this.around(F, a, d, by + 0.9 + u.pitch * 3, ctr.clone().addScaledVector(F.f, -1.4));
    cam.fov = 55; cam.near = 0.1;
    cam.position.copy(this.keep(p)); cam.lookAt(ctr.x - F.f.x * 1.0, by - 0.1, ctr.z - F.f.z * 1.0);
  }

  top(cam, F, dt) {
    const s = this.s;
    const H = damp(s, 'H', s.H === undefined ? F.H : s.H + wrap(F.H - s.H), 0.5, dt);
    const f = new THREE.Vector3(Math.cos(H), 0, -Math.sin(H));
    // à la verticale du chargeur (centré entre le contrepoids et le godet), assez bas pour voir la machine
    // et ce qui l'entoure à environ 8 m (angles morts, piétons, cônes)
    const h = 20 * this.zoom;
    cam.fov = 50; cam.near = 0.5;
    cam.position.set(F.c.x, h, F.c.z).addScaledVector(f, 1);
    cam.up.copy(f);
    cam.lookAt(F.c.x + f.x * 1, 0, F.c.z + f.z * 1);
  }
}

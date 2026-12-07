// Simulateur de conduite : caméras (adaptées du simulateur de chariot élévateur, src/camera.js).
//
// - Caméraman : caméra automatique. Elle choisit son plan selon la situation :
//   en roulant, derrière et un peu de côté (plus vite = plus loin et plus haut) ;
//   en marche arrière, de trois quarts avant, elle regarde la zone où recule le chargeur ;
//   au travail (godet qui bouge, près d'un tas, du camion ou de la trémie), de côté à la hauteur du godet ;
//   à l'approche d'un tas, du camion ou de la trémie (avant le contact), de côté et vers l'avant : on voit
//   l'espace entre le godet et l'obstacle se fermer ;
//   dans la rampe, de côté (on voit la pente) ; un piéton proche : la caméra recule et le montre aussi.
// - Arrière : derrière le chargeur, dans l'axe moyen des deux châssis.
// - Cabine : œil de l'opérateur, juste derrière sa tête (poste de conduite, volant et mains visibles).
// - Godet : de côté, à la hauteur du godet (remplissage, hauteur au-dessus de la benne).
// - Dessus : vue du haut, l'avant du chargeur vers le haut de l'écran.
// Glisser (souris, un doigt) ou pavé directionnel ← → de la manette : tourner autour du chargeur ;
// molette ou pincer : zoom. Sans geste pendant 4 s, la caméra revient doucement à son plan.
// Mouvements amortis sans dépassement (amortissement critique) ; passage d'une vue à l'autre en fondu de 0,9 s.
import * as THREE from 'three';
import { SITE } from './sim-site.js';

export const CAMS = [['operator', 'Caméraman'], ['chase', 'Arrière'], ['cab', 'Cabine'], ['bucket', 'Godet'], ['top', 'Dessus']];
const IDLE_RETURN = 4;
const BLEND = 0.9;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const ease = (u) => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };

// amortissement critique de s[k] vers target ; time ≈ temps de réponse (s)
function damp(s, k, target, time, dt) {
  const cur = s[k] ?? target, v = s[k + 'V'] || 0;
  const om = 2 / Math.max(1e-3, time), x = om * dt, e = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x);
  const ch = cur - target, tmp = (v + om * ch) * dt;
  s[k + 'V'] = (v - om * tmp) * e;
  s[k] = target + (ch + tmp) * e;
  return s[k];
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
  reset() { this.s = {}; this.u = { yaw: 0, pitch: 0, idle: 99 }; this.zoom = 1; this.blend = null; this.snap = true; this.tour = null; }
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
    const cam = this.d.app.camera;
    this.blend = { t: 0, p: cam.position.clone(), q: cam.quaternion.clone(), fov: cam.fov };
    this.i = i; this.s = {}; this.u = { yaw: 0, pitch: 0, idle: 99 }; this.zoom = 1;
  }
  drag(dx, dy) { const u = this.u; u.yaw = wrap(u.yaw - dx * 0.006); u.pitch = clamp(u.pitch + dy * 0.004, -0.5, 1.0); u.idle = 0; }
  zoomBy(k) { this.zoom = clamp(this.zoom * k, 0.55, 1.9); this.u.idle = 0; }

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

  update(dt) {
    const cam = this.d.app.camera, u = this.u, F = this.frame(), S = F.S, mode = this.mode;
    if (cam.aspect !== innerWidth / innerHeight) cam.aspect = innerWidth / innerHeight;
    if (this.snap) { this.s = {}; dt = 10; }
    // retour doux au plan après 4 s sans geste
    u.idle += dt;
    if (u.idle > IDLE_RETURN) {
      u.yaw = damp(u, 'yawR', 0, 1.0, Math.min(dt, 0.1)); u.pitch = damp(u, 'pitchR', 0, 1.0, Math.min(dt, 0.1));
      this.zoom = damp(this, 'zoomR', 1, 1.2, Math.min(dt, 0.1));
      if (Math.abs(u.yaw) < 0.002) u.yaw = 0;
    } else { u.yawR = u.yaw; u.pitchR = u.pitch; u.yawRV = u.pitchRV = 0; this.zoomR = this.zoom; this.zoomRV = 0; }
    const pad = this.d.input.camYaw || 0;
    if (pad) { u.yaw = wrap(u.yaw - pad * 1.6 * Math.min(dt, 0.1)); u.idle = 0; }
    const head = this.d.app.machine.driverHead;
    if (head) head.visible = mode !== 'cab';
    cam.up.set(0, 1, 0);
    if (this.tour) { if (head) head.visible = true; this.tourShot(cam, F, Math.min(dt, 0.1)); }
    else if (mode === 'cab') this.cab(cam, F);
    else if (mode === 'chase') this.chase(cam, F, dt);
    else if (mode === 'operator') this.operator(cam, F, dt);
    else if (mode === 'bucket') this.bucket(cam, F, dt);
    else this.top(cam, F, dt);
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
    this.snap = false;
    cam.updateProjectionMatrix();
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
    if (u.yaw || u.pitch) { cam.rotateOnWorldAxis(new THREE.Vector3(0, 1, 0), u.yaw * 1.3); cam.rotateX(-u.pitch * 0.6); }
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

  operator(cam, F, dt) {
    const s = this.s, S = F.S, u = this.u, D = this.d, Y = D.yard;
    const spd = damp(s, 'spd', Math.abs(S.v), 0.8, dt), sp = clamp(spd / 3, 0, 1);
    s.revT = S.v < -0.15 ? 1 : S.v > 0.15 ? 0 : (s.revT ?? 0);
    const I = D.lastInp || {};
    const toolNow = Math.abs(I.lift || 0) > 0.05 || Math.abs(I.curl || 0) > 0.05;
    s.toolT = toolNow ? 2.5 : Math.abs(S.v) > 1.2 ? 0 : Math.max(0, (s.toolT || 0) - dt);
    // lieux importants près du godet : tas, benne, trémie
    const bk = F.bk, near = (x, z, r) => Math.hypot(bk.x - x, bk.z - z) < r;
    const place = Y.pileHeight(bk.x, bk.z) > 0.2 || near(Y.truck.X - 0.9 + Y.truck.off, Y.truck.Z, 6.5) || near(SITE.hopper.x, SITE.hopper.z, 5.5) || S.inPile;
    // approche : un tas, le camion ou la trémie devant le godet, à moins de 1,5 m + 3,5 s de route. La caméra se
    // place de côté et vers l'avant avant le contact : on voit le godet arriver au tas ou à la benne.
    const tx = Y.truck.X - 0.9 + Y.truck.off, tz = Y.truck.Z;
    let gap = -1;
    if (S.v > -0.05 && !S.inPile) {
      const reach = 1.5 + Math.max(0, S.v) * 3.5;
      for (let d = 0; d <= reach; d += 0.3) {
        const x = bk.x + F.f.x * d, z = bk.z + F.f.z * d;
        if (Y.pileHeight(x, z) > 0.25 || Math.hypot(x - tx, z - tz) < 3.2 || Math.hypot(x - SITE.hopper.x, z - SITE.hopper.z) < 2) { gap = d; break; }
      }
    }
    const apr = damp(s, 'apr', gap >= 0 ? 1 : 0, 0.6, dt);
    if (gap >= 0) s.gap = gap;
    let wkT = Math.max(s.toolT > 0 ? 1 : 0, place && spd < 1.4 ? 1 : 0, gap >= 0 ? 1 : 0);
    if (!toolNow) wkT *= 1 - s.revT;
    const wk = damp(s, 'wk', wkT, 1.0, dt);
    const slope = damp(s, 'sl', S.onSlope || Y.ground(S.jx, S.jz) > 0.05 ? 1 : 0, 1.2, dt);
    const rev = damp(s, 'rev', s.revT * (1 - wkT), 0.9, dt);
    // piéton proche : le montrer aussi
    const W = Y.walker, pd = Math.hypot(W.x - S.jx, W.z - S.jz), ped = damp(s, 'ped', pd < 14 && pd > 0 ? 1 : 0, 1.0, dt);
    // côté : celui où se trouve déjà la caméra
    const curA = s.a ?? 0.45;
    if ((wkT > 0.05 || s.revT > 0.5 || slope > 0.5) && s.side == null) s.side = wrap(curA) < 0 ? -1 : 1;
    if (wkT < 0.02 && s.revT < 0.5 && slope < 0.05 && wk < 0.05 && rev < 0.05) s.side = null;
    const side = s.side ?? (wrap(curA) < 0 ? -1 : 1);
    const turn = clamp(-(S.gamma || 0) * 0.6, -0.4, 0.4);
    let a = lerp(lerp(lerp(lerp(side * lerp(0.55, 0.15, sp) + turn, side * (Math.PI - 0.8), rev), side * 1.5, slope), side * 1.75, wk), side * 2.05, apr);
    const aS = s.a ?? a, aD = damp(s, 'aD', a, 1.0, dt);
    s.a = aS + clamp(aD - aS, -0.9 * dt, 0.9 * dt);
    let dist = lerp(lerp(lerp(8 + spd, 9, rev), 9.5, slope), 7, wk) * this.zoom * lerp(1, 1.35, ped);
    let hgt = lerp(lerp(3.6 + spd * 0.4, 4.6, rev), clamp(bk.y + 1.6, 2.4, 6), wk) + ped * 2;
    const ahead = F.c.clone().addScaledVector(F.f, 2.5 + spd * 1.3), behind = F.c.clone().addScaledVector(F.f, -5 - spd);
    const look = ahead.clone().lerp(behind, rev).lerp(bk.clone().addScaledVector(F.f, -1.2), wk);
    look.y = lerp(lerp(S.y + 1.4, S.y + 1.0, rev), bk.y + 0.2, wk);
    if (ped > 0.01) look.lerp(new THREE.Vector3((W.x + S.jx) / 2, 1.2, (W.z + S.jz) / 2), ped * 0.45);
    // approche : regarder l'espace entre le godet et l'obstacle (le point de contact)
    const hit = bk.clone().addScaledVector(F.f, Math.min(s.gap ?? 0, 2.5) * 0.5 + 0.4);
    look.lerp(hit, apr);
    const center = F.c.clone().lerp(bk, wk * 0.5).lerp(hit, apr * 0.6);
    const yaw = s.a + u.yaw;
    hgt = Math.max(1.2, S.y + hgt + u.pitch * dist * 0.7);
    const dS = damp(s, 'd', dist, 0.6, dt), hS = damp(s, 'h', hgt, 0.7, dt);
    const cx = damp(s, 'cx', center.x, 0.5, dt), cz = damp(s, 'cz', center.z, 0.5, dt);
    const p = this.around(F, yaw, dS, hS, new THREE.Vector3(cx, 0, cz));
    const lx = damp(s, 'lx', look.x, 0.35, dt), ly = damp(s, 'ly', look.y, 0.35, dt), lz = damp(s, 'lz', look.z, 0.35, dt);
    cam.fov = 55; cam.near = 0.1;
    cam.position.copy(this.keep(p)); cam.lookAt(lx, ly, lz);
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

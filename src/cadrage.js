// Cadrage commun des vues 3D (même logique dans les 4 formations : chariot, pont roulant, chargeur, camion-grue).
// - zoneVisible() : partie de la vue 3D que les panneaux ne couvrent pas (rectangle en pixels).
// - decaler() : la caméra vise le centre de cette zone (setViewOffset) : le point visé reste le centre de rotation
//   et il apparaît au centre de la zone visible, pas au centre du canevas.
// - distanceCadre() : distance pour que la boîte occupe la fraction « fill » de la zone (calcul exact, coins projetés).
// - frameObject() : place la caméra (et la cible des commandes d'orbite) sur une boîte.
// - masquage() : part des points de la pièce vus sans obstacle depuis une position de caméra (lancer de rayon).
import * as THREE from 'three';

const _v = new THREE.Vector3(), _f = new THREE.Vector3(), _r = new THREE.Vector3(), _u = new THREE.Vector3();

// Direction caméra ← cible à partir d'un angle horizontal (yaw : 0 = +z, π/2 = +x) et d'un angle au-dessus de l'horizon.
export function direction(yaw, pitch, out = new THREE.Vector3()) {
  return out.set(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch));
}

// full : { x, y, w, h } (pixels, repère de la page) ; covers : rectangles (DOMRect ou { left, top, right, bottom }).
// Chaque panneau qui touche la zone la coupe du côté qui garde la plus grande surface.
export function zoneVisible(full, covers) {
  let z = { l: full.x, t: full.y, r: full.x + full.w, b: full.y + full.h };
  const list = covers.filter((c) => c && c.right - c.left > 2 && c.bottom - c.top > 2)
    .sort((a, b) => (b.right - b.left) * (b.bottom - b.top) - (a.right - a.left) * (a.bottom - a.top));
  for (const c of list) {
    if (c.right <= z.l || c.left >= z.r || c.bottom <= z.t || c.top >= z.b) continue;
    const opts = [
      { ...z, l: Math.max(z.l, c.right) }, { ...z, r: Math.min(z.r, c.left) },
      { ...z, t: Math.max(z.t, c.bottom) }, { ...z, b: Math.min(z.b, c.top) },
    ].filter((o) => o.r - o.l > 40 && o.b - o.t > 40);
    if (!opts.length) continue;
    opts.sort((a, b) => (b.r - b.l) * (b.b - b.t) - (a.r - a.l) * (a.b - a.t));
    z = opts[0];
  }
  return { x: z.l - full.x, y: z.t - full.y, w: z.r - z.l, h: z.b - z.t, W: full.w, H: full.h };
}

// zone (relative au canevas, avec W et H) : la caméra vise le centre de la zone.
export function decaler(camera, zone) {
  const { W, H } = zone;
  if (!(W > 0 && H > 0)) { camera.clearViewOffset(); return; }
  const ox = W / 2 - (zone.x + zone.w / 2), oy = H / 2 - (zone.y + zone.h / 2);
  camera.setViewOffset(W, H, ox, oy, W, H);
}

// Distance minimale pour que la boîte, vue depuis la direction dir (cible → caméra) et centrée sur center,
// occupe au plus la fraction fill de la zone visible (largeur et hauteur).
export function distanceCadre(camera, box, center, dir, zone, fill = 0.7) {
  const tv = Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2);
  const aspect = zone.W && zone.H ? zone.W / zone.H : camera.aspect;
  const fx = fill * tv * aspect * (zone.W ? zone.w / zone.W : 1), fy = fill * tv * (zone.H ? zone.h / zone.H : 1);
  _f.copy(dir).normalize().negate();
  _r.crossVectors(_f, camera.up).normalize();
  if (_r.lengthSq() < 1e-6) _r.set(1, 0, 0);
  _u.crossVectors(_r, _f);
  let d = 0;
  for (let i = 0; i < 8; i++) {
    _v.set(i & 1 ? box.max.x : box.min.x, i & 2 ? box.max.y : box.min.y, i & 4 ? box.max.z : box.min.z).sub(center);
    const z = _v.dot(_f);
    d = Math.max(d, Math.abs(_v.dot(_r)) / fx - z, Math.abs(_v.dot(_u)) / fy - z);
  }
  return d;
}

// Place la caméra sur la boîte. opts : { dir, zone, fill, min, eye (hauteur des yeux), inside (vue en cabine :
// la caméra est en opts.eyePos, regard vers la pièce) }. controls : OrbitControls ou objet avec target (facultatif).
export function frameObject(camera, controls, box, opts = {}) {
  const center = opts.center || box.getCenter(new THREE.Vector3());
  let pos;
  if (opts.inside && opts.eyePos) pos = opts.eyePos.clone();
  else {
    const dir = (opts.dir || direction(0.9, 0.3)).clone().normalize();
    const zone = opts.zone || { x: 0, y: 0, w: 1, h: 1, W: 1, H: 1 };
    const d = Math.max(opts.min || 0, distanceCadre(camera, box, center, dir, zone, opts.fill || 0.7));
    pos = center.clone().addScaledVector(dir, d);
  }
  if (opts.zone) decaler(camera, opts.zone);
  camera.position.copy(pos);
  camera.lookAt(center);
  camera.updateProjectionMatrix();
  if (controls && controls.target) { controls.target.copy(center); if (controls.update) controls.update(); }
  return { center, position: pos, dist: pos.distanceTo(center) };
}

// Points pris sur la pièce elle-même (sommets des maillages, un peu vers l'intérieur) : servent au test de masquage.
export function pointsDe(objs, n = 30) {
  const meshes = [];
  objs.forEach((o) => o.traverse((x) => { if (x.isMesh && x.geometry && x.geometry.attributes.position) meshes.push(x); }));
  const pts = [], per = Math.max(2, Math.ceil(n / Math.max(1, meshes.length)));
  for (const m of meshes) {
    const pos = m.geometry.attributes.position, c = new THREE.Vector3();
    m.geometry.computeBoundingBox(); m.geometry.boundingBox.getCenter(c);
    const cw = c.clone().applyMatrix4(m.matrixWorld);
    pts.push(cw);
    const step = Math.max(1, Math.floor(pos.count / per));
    for (let i = 0; i < pos.count && pts.length < n * 3; i += step) {
      pts.push(new THREE.Vector3().fromBufferAttribute(pos, i).applyMatrix4(m.matrixWorld).lerp(cw, 0.15));
    }
  }
  return pts;
}

// Part des points visibles depuis pos sans obstacle. meshes : objets testés ; own : objets de la pièce
// (un rayon qui touche d'abord la pièce compte comme vu).
export function masquage(pos, pts, meshes, own) {
  const rc = new THREE.Raycaster(), dir = new THREE.Vector3();
  let seen = 0;
  for (const p of pts) {
    const len = dir.copy(p).sub(pos).length();
    rc.set(pos, dir.normalize()); rc.far = len + 0.05;
    const hit = rc.intersectObjects(meshes, false)[0];
    if (!hit || own.has(hit.object) || hit.distance > len - 0.05) seen++;
  }
  return pts.length ? seen / pts.length : 1;
}

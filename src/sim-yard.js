// Simulateur de conduite : la cour de travail.
// Repère du monde : x vers l'avant du chargeur au départ, y vers le haut, z vers la droite de l'opérateur
// au départ (même repère que le modèle, src/loader.js). Le chargeur part de l'origine, face à +x.
// Contenu : sol de gravier, tas de gravier (grille de hauteurs qui se creuse et s'éboule), aire de dépôt
// (grille de hauteurs qui reçoit le matériau), camion à benne, cônes.
import * as THREE from 'three';
import { coneQC } from './signalisation-qc.js';
import { buildSite, rampHeight } from './sim-site.js';
import { buildCamion } from './camion-modele.js';

export const DENSITY = 1.8;          // t/m³ (gravier) ; chaque tas a sa densité (Heightfield.material)
const REPOSE = Math.tan(36 * Math.PI / 180);   // pente maximale par défaut (angle de talus naturel)

// grain du gravier compacté (bruit doux, 4 m par motif) : le sol et les tas ne sont plus d'une seule teinte
let grainCanvas = null;
export function gravelTex(repeat) {
  if (!grainCanvas) {
    grainCanvas = document.createElement('canvas'); grainCanvas.width = grainCanvas.height = 256;
    const x = grainCanvas.getContext('2d'), im = x.createImageData(256, 256);
    let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (let i = 0; i < 256 * 256; i++) { const v = 200 + rnd() * 55 - (rnd() < 0.05 ? 60 : 0); im.data.set([v, v, v * 0.98, 255], i * 4); }
    x.putImageData(im, 0, 0);
  }
  const t = new THREE.CanvasTexture(grainCanvas);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

// Grille de hauteurs : centre (cx, cz), côté size (m) et n cellules par côté ; ou rectangle sx × sz (m), cellules de
// cell m (raclage : la grille du gravier déborde du tas pour garder le matériau déposé ou étendu autour)
export class Heightfield {
  constructor(scene, { cx, cz, size, n, sx, sz, color, floor, init }) {
    sx = sx || size; sz = sz || size;
    const cell = sx / (n || Math.round(sx / 0.25));
    const nx = Math.round(sx / cell), nz = Math.round(sz / cell);
    Object.assign(this, { cx, cz, sx, sz, nx, nz, cell });
    this.w = nx + 1;
    this.h = new Float32Array((nx + 1) * (nz + 1));
    if (init) for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) this.h[j * this.w + i] = init(this.x(i) - cx, this.z(j) - cz);
    this.initial = this.h.slice();
    this.repose = REPOSE; this.density = DENSITY;
    const g = new THREE.PlaneGeometry(sx, sz, nx, nz);
    g.rotateX(-Math.PI / 2);
    this.geo = g;
    // couleur par sommet : sol à plat (floor), matériau dès qu'il y en a (color)
    this.cFloor = new THREE.Color(floor); this.cMat = new THREE.Color(color);
    g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 3), 3));
    // grain aligné sur celui du sol (4 m par motif, sol de 140 m centré sur l'origine) : pas de raccord visible au bord
    const tex = gravelTex(sx / 4), fr = (v) => v - Math.floor(v);
    tex.repeat.set(sx / 4, sz / 4); tex.offset.set(fr((cx - sx / 2 + 70) / 4), fr((70 - cz - sz / 2) / 4));
    this.mesh = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: 1, map: tex }));
    this.mesh.position.set(cx, 0, cz);
    this.mesh.receiveShadow = true; this.mesh.castShadow = true;
    scene.add(this.mesh);
    this.dirty = true;
    this.active = 0;      // images restantes d'éboulement
    this.sync();
  }
  x(i) { return this.cx - this.sx / 2 + i * this.cell; }
  z(j) { return this.cz - this.sz / 2 + j * this.cell; }
  reset() { this.setWall(null); this.h.set(this.initial); this.dirty = true; this.sync(); }
  // matériau du tas : densité (t/m³) et angle de talus naturel (degrés). La forme de départ est éboulée
  // jusqu'à cet angle (aucun éboulement au début de la conduite).
  material({ name, density, repose, color }) {
    Object.assign(this, { name, density, color });
    this.repose = Math.tan(repose * Math.PI / 180);
    for (let i = 0; i < 600; i++) { this.active = 1; if (this.relax() < 1e-4) break; }
    this.active = 0; this.initial = this.h.slice(); this.dirty = true; this.sync();
    return this;
  }
  inside(x, z, m = 0) { return Math.abs(x - this.cx) < this.sx / 2 - m && Math.abs(z - this.cz) < this.sz / 2 - m; }
  // hauteur interpolée au point (x, z) du monde
  height(x, z) {
    const nx = this.nx, nz = this.nz, fx = (x - this.cx + this.sx / 2) / this.cell, fz = (z - this.cz + this.sz / 2) / this.cell;
    if (fx < 0 || fz < 0 || fx > nx || fz > nz) return 0;
    const i = Math.min(nx - 1, Math.floor(fx)), j = Math.min(nz - 1, Math.floor(fz)), u = fx - i, v = fz - j, H = this.h, w = this.w;
    return (H[j * w + i] * (1 - u) + H[j * w + i + 1] * u) * (1 - v) + (H[(j + 1) * w + i] * (1 - u) + H[(j + 1) * w + i + 1] * u) * v;
  }
  // volume total (m³)
  volume() { let v = 0; for (const x of this.h) v += x; return v * this.cell * this.cell; }
  // cellules de la grille dans le rectangle [x0, x1] × [z0, z1] du monde : fn(k, x, z, bord)
  each(x0, x1, z0, z1, fn) {
    const c = this.cell, ox = this.cx - this.sx / 2, oz = this.cz - this.sz / 2;
    const i0 = Math.max(0, Math.ceil((x0 - ox) / c)), i1 = Math.min(this.nx, Math.floor((x1 - ox) / c));
    const j0 = Math.max(0, Math.ceil((z0 - oz) / c)), j1 = Math.min(this.nz, Math.floor((z1 - oz) / c));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) fn(j * this.w + i, ox + i * c, oz + j * c, i === 0 || j === 0 || i === this.nx || j === this.nz);
  }
  // retire du matériau au-dessus du niveau y, dans les cellules pour lesquelles test(x, z) est vrai ; au plus vol m³
  take(test, y, vol) {
    const w = this.w, A = this.cell * this.cell, list = [];
    let E = 0;
    for (let j = 0; j <= this.nz; j++) for (let i = 0; i <= this.nx; i++) {
      const k = j * w + i, e = this.h[k] - y;
      if (e > 0 && test(this.x(i), this.z(j))) { list.push([k, e]); E += e * A; }
    }
    if (E <= 0 || vol <= 0) return 0;
    const t = Math.min(vol, E), f = t / E;
    for (const [k, e] of list) this.h[k] -= e * f;
    this.dirty = true; this.active = 90;
    return t;
  }
  // ajoute vol m³ autour du point (x, z), en cloche de rayon r
  add(x, z, vol, r = 0.7) {
    const A = this.cell * this.cell, cells = [];
    let W = 0;
    this.each(x - r, x + r, z - r, z + r, (k, cx, cz, edge) => {
      const dx = cx - x, dz = cz - z, q = 1 - (dx * dx + dz * dz) / (r * r);
      if (q > 0 && !edge) { cells.push([k, q]); W += q; }
    });
    if (!W) return false;
    for (const [k, q] of cells) this.h[k] += vol * q / W / A;
    this.dirty = true; this.active = 120;
    return true;
  }
  // cellules occupées par le godet : l'éboulement ne traverse pas ses côtés ni son dos ; il passe par l'ouverture
  // (mouth : cellules devant la lame)
  setWall(list, mouth = []) {
    if (!list && !this.walled) return;
    this.wall = this.wall || new Uint8Array(this.h.length);
    const old = this.walled || [];
    let left = false;
    this.wall.fill(0);
    for (const k of list || []) this.wall[k] = 1;
    for (const k of mouth) this.wall[k] = 2;
    for (const k of old) if (this.wall[k] !== 1) { left = true; break; }
    this.walled = list && list.length ? list : null;
    if (left) this.active = Math.max(this.active, 120);   // le godet se retire : le tas s'éboule dans l'espace libre
  }
  // éboulement : le matériau trop pentu glisse vers la cellule voisine (angle de talus naturel)
  relax() {
    if (this.active <= 0) return;
    this.active--;
    const nx = this.nx, nz = this.nz, w = this.w, H = this.h, lim = this.repose * this.cell;
    let moved = 0;
    for (let pass = 0; pass < 2; pass++) {
      for (let j = 1; j < nz; j++) for (let i = 1; i < nx; i++) {
        const k = j * w + i;
        for (const d of [1, w, -1, -w]) {
          if (this.walled && this.wall[k] + this.wall[k + d] === 1) continue;   // paroi : godet (1) contre extérieur (0)
          const diff = H[k] - H[k + d];
          if (diff > lim) { const m = (diff - lim) * 0.25; H[k] -= m; H[k + d] += m; moved += m; }
        }
      }
    }
    // bords : le matériau qui atteint le bord reste à plat (pas de mur)
    if (moved > 1e-4) this.dirty = true; else this.active = 0;
    return moved;
  }
  sync() {
    if (!this.dirty) return;
    this.dirty = false;
    const pos = this.geo.attributes.position, w = this.w;
    // PlaneGeometry tournée : sommets rangés en lignes de z croissant, colonnes de x croissant
    const col = this.geo.attributes.color, c = new THREE.Color();
    for (let j = 0; j <= this.nz; j++) for (let i = 0; i <= this.nx; i++) {
      const k = j * w + i, h = this.h[k];
      pos.setY(k, Math.max(0.012, h));
      c.copy(this.cFloor).lerp(this.cMat, Math.min(1, h / 0.12));
      col.setXYZ(k, c.r, c.g, c.b);
    }
    pos.needsUpdate = true; col.needsUpdate = true;
    this.geo.computeVertexNormals();
    this.geo.computeBoundingSphere();
  }
}

// rectangle orienté (obstacle) : centre, demi-longueurs, angle (autour de y), hauteur du dessus
// chemin de sortie du camion (sim-yard.js, setTruckOffset) ; le portail de la clôture est en face (sim-site.js)
export const TRUCK_PATH = { L1: 4, R: 7 };
const ROLL_Y = 0.75;   // hauteur du centre de roulis du camion (m)

export class Box2 {
  constructor(cx, cz, hx, hz, ang, top) { Object.assign(this, { cx, cz, hx, hz, ang, top }); }
  local(x, z) { const dx = x - this.cx, dz = z - this.cz, c = Math.cos(this.ang), s = Math.sin(this.ang); return [dx * c - dz * s, dx * s + dz * c]; }
  contains(x, z, m = 0) { const [u, v] = this.local(x, z); return Math.abs(u) < this.hx + m && Math.abs(v) < this.hz + m; }
}

export class Yard {
  constructor(scene) {
    this.g = new THREE.Group(); this.g.visible = false; scene.add(this.g);
    const g = this.g;
    const M = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: o.r ?? 0.9, metalness: o.m ?? 0 });
    const box = (w, h, d, mat, x, y, z, parent = g) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m; };
    // sol : grande aire de gravier compacté, allée de départ marquée
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(140, 140), new THREE.MeshStandardMaterial({ color: 0x978d7b, roughness: 1, map: gravelTex(35) }));
    ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; g.add(ground);
    const paint = M(0xf2f2ee, { r: 0.8 });
    const line = (x, z, w, d) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), paint); m.rotation.x = -Math.PI / 2; m.position.set(x, 0.01, z); g.add(m); };
    // case de départ (stationnement)
    line(-5, -2.2, 10, 0.12); line(-5, 2.2, 10, 0.12); line(-10, 0, 0.12, 4.5);
    // tas de gravier : devant le chargeur (x ≈ 22). Grille de 32 m × 18 m (x de 7 à 39) : le matériau déposé au sol ou
    // étendu autour du tas reste là et se reprend (raclage). Les grilles du sable et de la pierre la bordent (z = ±9).
    this.pile = new Heightfield(g, { cx: 23, cz: 0, sx: 32, sz: 18, n: 128, color: 0x7a6f5f, floor: 0x978d7b,
      init: (dx, dz) => { const r = Math.hypot(dx, dz * 1.15); const t = Math.max(0, 1 - r / 6.2); return Math.min(2.9, 3.6 * t) + (t > 0 ? 0.05 * Math.sin(dx * 3.1) * Math.sin(dz * 2.7) : 0); } });
    // aire de dépôt : à gauche du départ (côté -z), bordée de blocs de béton
    this.zone = new Heightfield(g, { cx: 8, cz: -17, size: 9, n: 36, color: 0x7a6f5f, floor: 0x8a8170, init: () => 0 });
    const conc = M(0xc9c6bd, { r: 0.95 });
    for (let i = 0; i < 6; i++) box(1.5, 0.75, 0.75, conc, 8 - 3.75 + i * 1.5, 0.375, -21.9);
    for (const x of [3.1, 12.9]) for (let i = 0; i < 3; i++) box(0.75, 0.75, 1.5, conc, x, 0.375, -20.5 + i * 1.5);
    line(8, -12.6, 9.6, 0.15);
    this.zoneBox = new Box2(8, -17.3, 4.4, 4.4, 0, 0);
    this.blocks = [new Box2(8, -21.9, 4.6, 0.4, 0, 0.75), new Box2(3.1, -19, 0.4, 2.3, 0, 0.75), new Box2(12.9, -19, 0.4, 2.3, 0, 0.75)];
    this.blocks.forEach((b) => { b.kind = 'block'; });
    this.piles = [this.pile];
    // camion à benne : à droite du départ (côté +z), de côté, cabine vers +x
    this.truck = this.buildTruck(M, box);
    // cônes : sortie de la case de départ
    this.cones = [];
    for (const [x, z] of [[0.5, -3.6], [3, -3.6], [0.5, 3.6], [3, 3.6]]) this.addCone(x, z);
    // panneaux d'aire (poteaux) pour se repérer
    const post = M(0x2b7399, { r: 0.6 });
    box(0.12, 2.2, 0.12, post, 2.6, 1.1, -12.8); box(1.4, 0.6, 0.06, M(0x1e516d), 2.6, 2.3, -12.8);
    { const b = new Box2(2.6, -12.8, 0.2, 0.2, 0, 2.6); b.kind = 'sign'; this.blocks.push(b); }
    // chantier : autres tas, trémie, rampe, roulotte, zone piétonne, clôture, panneaux, piéton, cibles
    buildSite(this, { Heightfield, Box2 });
  }

  addCone(x, z) {
    const c = new THREE.Group(); c.position.set(x, 0, z); this.g.add(c);
    c.add(coneQC());   // cône de chantier québécois : bout arrondi, deux bandes réfléchissantes
    this.cones.push({ g: c, x, z, down: false, x0: x, z0: z });
  }
  // hauteur du sol (rampe) ; tas : voir pileAt
  ground(x, z) { return rampHeight(x, z); }
  // tas sous le point (x, z) : celui qui est le plus haut à cet endroit
  pileAt(x, z) {
    let best = null, h = -1;
    for (const p of this.piles) if (p.inside(x, z)) { const v = p.height(x, z); if (v > h) { h = v; best = p; } }
    return best;
  }
  pileHeight(x, z) { let h = 0; for (const p of this.piles) h = Math.max(h, p.height(x, z)); return h; }

  buildTruck(M, box) {
    const t = new THREE.Group(); this.g.add(t);
    const X = 10, Z = 15;          // centre de la benne
    t.position.set(X, 0, Z);
    const red = M(0xb5322c, { r: 0.6 });
    // porteur : cabine, châssis et roues du modèle commun (src/camion-modele.js), cabine 0,65 m plus en avant
    const porteur = buildCamion({ cab: 0xd8d4ca, tandem: [-2.05, -3.4], rear: -4.6, tank: -0.95 });
    porteur.position.x = 0.65; t.add(porteur);
    // benne (intérieur : 5,4 m × 2,3 m, fond à 1,35 m, rebords à 2,45 m)
    box(5.6, 0.12, 2.5, red, -0.9, 1.29, 0, t);
    box(5.6, 1.15, 0.1, red, -0.9, 1.9, -1.25, t); box(5.6, 1.15, 0.1, red, -0.9, 1.9, 1.25, t);
    box(0.1, 1.15, 2.5, red, -3.7, 1.9, 0, t); box(0.12, 1.9, 2.5, red, 1.9, 2.25, 0, t);
    box(0.6, 0.12, 2.5, red, 2.2, 3.1, 0, t);   // pare-cabine (au-dessus de l'arrière du toit)
    // repère au sol, du côté du chargeur : arrêtez les roues avant sur cette ligne pour déverser
    const stop = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 0.3), M(0xf2c200, { r: 0.8 }));
    stop.rotation.x = -Math.PI / 2; stop.position.set(X - 0.9, 0.012, Z - 1.3 - 0.9); this.g.add(stop);
    // matériau dans la benne
    const load = new THREE.Mesh(new THREE.BoxGeometry(5.3, 1, 2.3), M(0x7a6f5f, { r: 1 }));
    load.position.set(-0.9, 1.35, 0); load.visible = false; load.castShadow = true; t.add(load);
    // partie suspendue (demande 227) : benne, matériau, cabine et châssis ; les roues et les essieux (y = 0,528)
    // restent au sol. La partie suspendue roule autour de l'axe long du camion (x local du groupe du camion, qui
    // tourne avec lui), à la hauteur du centre de roulis, et s'enfonce sur ses ressorts.
    const roll = new THREE.Group(); roll.position.y = ROLL_Y; t.add(roll);
    const body = new THREE.Group(); body.position.y = -ROLL_Y; roll.add(body);
    for (const c of [...t.children]) if (c !== porteur && c !== roll) body.add(c);
    const cab = new THREE.Group(); cab.position.x = porteur.position.x; body.add(cab);
    for (const c of [...porteur.children]) if (Math.abs(c.position.y - 0.528) > 1e-3) cab.add(c);
    const T = {
      g: t, load, X, Z, vol: 0, cap: 9,          // 9 m³ ≈ 15 t
      sprung: roll, sway: { phi: 0, dphi: 0, h: 0, dh: 0, fresh: 0, zc: 0 }, rho: 1700, sink: 0,
      bed: new Box2(X - 0.9, Z, 2.7, 1.15, 0, 1.35),
      // obstacles : benne (dessus à 2,45 m), cabine et capot (3,1 m), pare-cabine (3,16 m)
      obstacles: [new Box2(X - 0.9, Z, 2.85, 1.3, 0, 2.5), new Box2(X + 3.79, Z, 1.6, 1.3, 0, 3.1), new Box2(X + 2.2, Z, 0.35, 1.3, 0, 3.16)],
      away: null, off: 0,
    };
    T.base = [T.bed, ...T.obstacles].map((b) => b.cx);
    return T;
  }

  // benne pleine : le camion part par le chemin libre (demande 222) : 4 m vers l'avant (+x), virage de 7 m de rayon
  // vers la clôture du fond (+z), entre les tas, puis sortie par le portail ouvert ; un camion vide revient en
  // reculant par le même chemin. off = distance parcourue le long du chemin (m).
  truckLeave() { const T = this.truck; if (!T.away) T.away = { t: 0, back: false }; }
  truckPose(s) {
    const T = this.truck, L1 = TRUCK_PATH.L1, R = TRUCK_PATH.R, arc = Math.PI / 2 * R;
    if (s <= L1) return [T.X + s, T.Z, 0];
    if (s <= L1 + arc) { const f = (s - L1) / R; return [T.X + L1 + R * Math.sin(f), T.Z + R - R * Math.cos(f), -f]; }
    return [T.X + L1 + R, T.Z + R + (s - L1 - arc), -Math.PI / 2];
  }
  setTruckOffset(off) {
    const T = this.truck;
    T.off = off;
    const [x, z, a] = this.truckPose(off), c = Math.cos(a), s = Math.sin(a);
    T.g.position.set(x, 0, z); T.g.rotation.y = a;
    [T.bed, ...T.obstacles].forEach((b, i) => { const o = T.base[i] - T.X; b.cx = x + o * c; b.cz = z - o * s; b.ang = a; });
  }

  // Réaction du camion au matériau versé (demande 227) : roulis amorti autour de l'axe long du camion et
  // enfoncement de la suspension. pour = { at: [x, y, z] du jet, rho: kg/m³ } pendant le versement, sinon null.
  // Modèle : ressort amorti du second ordre sur l'angle de roulis φ et sur l'enfoncement h.
  //  - couple de roulis = (g · m_frais + débit · v_chute) · z_c, où z_c = position du jet en travers du camion
  //    (z local du camion ; dans la cour, le chargeur arrive du côté -z) ; m_frais = matériau qui vient de tomber de ce côté, il s'étale
  //    ensuite vers le milieu de la benne (constante de 0,5 s : à la fin du versement, la cible revient vite au
  //    milieu et la benne dépasse un peu de l'autre côté, d'où le balancement de gauche à droite) ; v_chute = √(2 g × hauteur de chute).
  //  - signe : rotation.x = φ ; un point à z_c monte de −z_c · sin φ. Le côté qui reçoit la charge (z_c < 0)
  //    descend donc pour φ < 0 : φ cible = + couple / raideur (même signe que z_c).
  //  - raideur de roulis choisie pour être visible : 1 t posée à 1 m du milieu penche la benne d'environ 1,2°.
  //    Fréquence propre 1,1 Hz, amortissement 18 % : deux ou trois oscillations, puis la benne se stabilise.
  //  - enfoncement : 15 t (benne pleine) enfoncent la suspension de 8 cm, plus le choc du jet ; 1,6 Hz, 25 %.
  truckSway(dt, pour) {
    const T = this.truck, W = T.sway, G = 9.81;
    const dV = T.vol - (W.vol ?? T.vol); W.vol = T.vol;
    let flow = 0;
    if (pour && dV > 0 && dt > 0) {
      if (pour.rho) T.rho = pour.rho;
      const ang = T.g.rotation.y, dx = pour.at[0] - T.g.position.x, dz = pour.at[2] - T.g.position.z;
      const m = dV * T.rho, zc = Math.max(-1.15, Math.min(1.15, dx * Math.sin(ang) + dz * Math.cos(ang)));   // z local (Box2.local)
      W.zc = W.fresh > 1 ? (W.zc * W.fresh + zc * m) / (W.fresh + m) : zc;
      W.fresh += m;
      const fall = Math.max(0.2, pour.at[1] - (1.35 + T.load.scale.y));
      flow = m / dt * Math.sqrt(2 * G * fall);           // force du jet (N)
    }
    W.fresh *= Math.exp(-dt / 0.5);
    const Kphi = 9810 / (1.2 * Math.PI / 180), Kh = 15000 * G / 0.08;
    const phiT = (G * W.fresh + flow) * W.zc / Kphi;
    const hT = (G * T.vol * T.rho + flow) / Kh;
    const wp = 2 * Math.PI * 1.1, zp = 0.18, wh = 2 * Math.PI * 1.6, zh = 0.25, n = Math.max(1, Math.ceil(dt / 0.005)), h = dt / n;
    for (let i = 0; i < n; i++) {
      W.dphi += (wp * wp * (phiT - W.phi) - 2 * zp * wp * W.dphi) * h; W.phi += W.dphi * h;
      W.dh += (wh * wh * (hT - W.h) - 2 * zh * wh * W.dh) * h; W.h += W.dh * h;
    }
    T.sprung.rotation.x = W.phi;
    T.sprung.position.y = ROLL_Y - W.h;
    T.sink = W.h;
  }

  // matériau versé dans la benne
  setTruckLoad(vol, color) {
    const T = this.truck;
    if (color !== undefined && vol > T.vol) T.load.material.color.setHex(color);
    T.vol = vol;
    const h = Math.min(1.25, vol / (5.3 * 2.3));
    T.load.visible = vol > 0.02;
    T.load.scale.y = Math.max(0.02, h);
    T.load.position.y = 1.35 + T.load.scale.y / 2;
  }

  reset() {
    for (const p of this.piles) p.reset();
    Object.assign(this.truck.sway, { phi: 0, dphi: 0, h: 0, dh: 0, fresh: 0, vol: 0 });
    this.zone.reset(); this.setTruckLoad(0); this.hopper.vol = 0; this.walker.reset(); this.targets.set([]); this.truck.away = null; this.setTruckOffset(0);
    for (const c of this.cones) { c.down = false; c.x = c.x0; c.z = c.z0; c.g.position.set(c.x0, 0, c.z0); c.g.rotation.set(0, 0, 0); }
  }

  // occupied(pts) : points du chargeur (x, z) ; le camion vide ne recule pas sur le chargeur : il attend
  update(dt = 0, machinePts = null, pour = null) {
    const T = this.truck;
    this.truckSway(dt, pour);
    if (T.away) {
      const A = T.away, D = 45;
      const hits = (off) => {
        if (!machinePts) return false;
        const old = T.off; this.setTruckOffset(off);
        const pts = machinePts(), h = T.obstacles.some((o) => pts.some(([x, z]) => o.contains(x, z, 0.6)));
        this.setTruckOffset(old); return h;
      };
      const t0 = A.t;
      A.t += dt;
      if (A.t < 5) this.setTruckOffset(D * (A.t / 5) ** 2);                         // départ : accélère
      else if (A.t < 11) {
        if (!A.back) { A.back = true; this.setTruckLoad(0); }
        const k = (A.t - 5) / 6, off = D * (1 - k) ** 2;                          // camion vide : recule et ralentit
        if (hits(off)) { A.t = Math.max(5, t0); A.waiting = true; }              // chargeur dans sa place : il attend
        else { A.waiting = false; this.setTruckOffset(off); }
      } else if (hits(0)) { A.t = 11 - 1e-3; A.waiting = true; }
      else { this.setTruckOffset(0); T.away = null; A.done = true; this.truckBack = true; }
    }
    for (const hf of [...this.piles, this.zone]) { hf.relax(); hf.sync(); }
  }
}

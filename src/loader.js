// Modèle 3D du chargeur sur roues articulé (environ 18 t, godet de 3,1 m³), par pièces nommées.
// Axes : x vers l'avant (depuis l'axe de l'articulation centrale), y vers le haut, z vers la droite
// de l'opérateur (le côté gauche, -z, porte la porte de la cabine et les marches).
// Dimensions : empattement 3,30 m, voie 2,25 m, pneus de 1,60 m, longueur hors tout environ 8,4 m
// (godet au sol), axe du godet à environ 4,3 m bras levé, articulation jusqu'à 40°.
// Chaque pièce nommée (PARTS de data.js) est enregistrée dans this.parts[id] : liste de maillages.
// Mouvements : lift (0 = godet au sol, 1 = bras levé), curl (radians, + = cavé), steer (radians).
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
// Logos intégrés au paquet (data URL), comme le chariot : Pavillon de l'Avenir (version foncée, lisible sur le
// jaune) et SAE (Service aux entreprises, qui offre la formation), comme sur le chariot élévateur
import { gravelTex } from './sim-yard.js';
import { makeHead, makeTorse, matPerso } from './personnage.js';
import logoPavillon from './decal-pavillon-fonce.webp';
import logoCss from './decal-css.webp';         // Centre de services scolaire de Kamouraska–Rivière-du-Loup
import logoSae from './decal-sae-blanc.webp';   // version blanche : sur le contrepoids noir

const C = { yel: 0xe0a80d, dark: 0x2e3237, grey: 0x5b6168, steel: 0x9aa0a6, rod: 0xdfe3e6, tire: 0x1c1e21, glass: 0x9fc4d6,
  red: 0xd0302f, orange: 0xff8a1a, black: 0x141618, seat: 0x33373c, light: 0xf4f1e0 };

export const WHEEL_BASE = 3.3, HALF_TRACK = 1.12, WHEEL_R = 0.8;
// vérins de levage : axe inférieur sur le châssis avant, tête de tige sous le bras (distance le long du bras, décalage)
// bras baissé : environ 1,4 m ; bras levé : environ 2,5 m (course plausible pour un corps de 1,3 m)
const LIFT_BASE = [0.75, 1.3], LIFT_ROD = [1.7, -0.4];
// vérins de direction : à l'extérieur des flasques des deux châssis, sous les supports des vérins de levage ;
// fond sur le châssis arrière, tige sur le châssis avant (x, y, |z|)
const STEER_REAR = [-1.05, 1.0, 0.66], STEER_FRONT = [0.45, 1.0, 0.66];
// timonerie en Z des chargeurs récents (demande 223, photos de référence du propriétaire) : un seul vérin de
// cavage, presque horizontal godet au sol, au-dessus des bras ; fond sur le nez de la tour du châssis avant ;
// levier sur une chape haute, au milieu du bras (axe à LEVER le long du bras) ;
// bras du levier : r1 vers la biellette (en bas), r2 vers le vérin (en haut) ; biellette de longueur fixe LINK ;
// axe de la biellette sur le godet : BUCKET_K. Proportions des chargeurs à timonerie en Z (brevet US 8 662 816) :
// levier au milieu du bras (environ 55 % depuis l'axe du châssis), biellette d'environ 35 % de la longueur du bras.
// Géométrie vérifiée à toute pose (levée 0 à 1, cavage −0,85 à 0,7) : le levier trouve sa position, le vérin sort
// pour caver (longueur 1,16 à 1,79 m), et le vérin, la tige, le levier et la biellette restent à au moins 0,19 m
// du godet (demande : la tige traversait le godet cavé, bras baissé ; le levier, trop près du godet, entrait dedans)
const TILT_BASE = [1.18, 2.395], LEVER = [1.58, 0.61], LINK = 1.005, BUCKET_K = [-0.056, 0.535];
const LEVER_R = [0.931, 0.561];
// manette du bras et du godet : pivot à la base de la tige (repère de la cabine), inclinaison au plus JOY_TILT rad
const JOY_PIVOT = [-0.812, 2.045, 0.5], JOY_TILT = 0.32;
// petites pièces mises en évidence par un liseré lumineux (vue des pièces)
const HALO = new Set(['manette']);
export const ARM = { px: 0.9, py: 2.2, len: 2.85, a0: -35.4 * Math.PI / 180, a1: 48 * Math.PI / 180 };
const WB = 1.65, TR = 1.12, RW = 0.8;   // demi-empattement, demi-voie, rayon de la roue

export class Loader {
  constructor(scene) {
    this.parts = {};
    this.wheels = [];          // groupes des 4 roues (rotation pendant la conduite)
    this.root = new THREE.Group();
    scene.add(this.root);
    this.rear = new THREE.Group(); this.root.add(this.rear);
    this.front = new THREE.Group(); this.root.add(this.front);
    this.state = { lift: 0.08, curl: 0.25, steer: 0 };
    this.buildRear();
    this.buildFront();
    this.buildArm();
    this.buildBucket();
    this.buildLinkage();
    this.buildSteering();
    this.beaconOn = true;
    this.update(this.state, 0);
  }

  // ---------------------------------------------------------- outils de construction
  mat(color, o = {}) {
    return new THREE.MeshStandardMaterial({ color, roughness: o.roughness ?? 0.62, metalness: o.metalness ?? 0.15, transparent: !!o.transparent, opacity: o.opacity ?? 1, emissive: o.emissive ?? 0x000000, side: o.side || THREE.FrontSide, depthWrite: o.depthWrite ?? true });
  }
  // autocollant plat (logo) : image transparente, léger décalage de profondeur (pas de scintillement sur la tôle)
  // ratio : hauteur / largeur de l'image ; rotY : orientation (0 : face au côté droit +z)
  decal(url, ratio, w, part, parent, x, y, z, rotY) {
    const tex = new THREE.TextureLoader().load(url);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;   // net même vu de biais
    const mat = new THREE.MeshStandardMaterial({ map: tex, transparent: true, alphaTest: 0.05, roughness: 0.5, polygonOffset: true, polygonOffsetFactor: -2 });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w * ratio), mat);
    m.position.set(x, y, z);
    m.rotation.y = rotY;
    m.receiveShadow = true;
    m.userData.decal = true;
    parent.add(m); this.reg(part, m);
    return m;
  }
  reg(id, ...meshes) { if (id) (this.parts[id] = this.parts[id] || []).push(...meshes); }
  add(geo, color, part, parent, x = 0, y = 0, z = 0, o = {}) {
    const m = new THREE.Mesh(geo, this.mat(color, o));
    m.position.set(x, y, z);
    m.castShadow = o.shadow !== false; m.receiveShadow = true;
    parent.add(m); this.reg(part, m);
    return m;
  }
  // boîte : arêtes arrondies (comme le chariot) dès que la pièce a de l'épaisseur ; tôles et filets minces : arêtes nettes
  box(w, h, d, color, part, parent, x, y, z, o = {}) {
    const m = Math.min(w, h, d), r = o.r ?? Math.min(0.04, m * 0.22);
    const geo = o.sharp || m < 0.07 ? new THREE.BoxGeometry(w, h, d) : new RoundedBoxGeometry(w, h, d, 2, r);
    return this.add(geo, color, part, parent, x, y, z, o);
  }
  cyl(r, len, color, part, parent, x, y, z, axis = 'y', o = {}) {
    const m = this.add(new THREE.CylinderGeometry(o.r2 ?? r, r, len, o.seg || 20), color, part, parent, x, y, z, o);
    if (axis === 'x') m.rotation.z = Math.PI / 2;
    if (axis === 'z') m.rotation.x = Math.PI / 2;
    return m;
  }
  // plaque profilée (profil dans le plan xy, épaisseur selon z)
  // bord arrondi (o.bevel, en m) : les arêtes ne sont pas vives, la plaque garde ses dimensions
  plate(pts, thick, color, part, parent, z, o = {}) {
    const sh = new THREE.Shape(pts.map(([a, b]) => new THREE.Vector2(a, b)));
    const bv = Math.min(o.bevel ?? Math.min(0.03, thick * 0.22), thick * 0.45);
    const depth = thick - 2 * bv;
    const g = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: bv > 0.002, bevelThickness: bv, bevelSize: bv, bevelOffset: -bv, bevelSegments: 2 });
    g.translate(0, 0, -depth / 2);
    return this.add(g, color, part, parent, 0, 0, z, o);
  }
  // plaque entre deux points du profil (tôle du godet), largeur w selon z
  strip(a, b, w, t, color, part, parent) {
    const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy);
    const m = this.box(L + 0.02, t, w, color, part, parent, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0);
    m.rotation.z = Math.atan2(dy, dx);
    return m;
  }
  // vérin : corps fixé en a, tige qui sort vers b ; set(a, b) dans le repère du parent
  cylinder(rb, rr, lmin, part, parent, color = C.yel) {
    const g = new THREE.Group(); parent.add(g);
    const bl = lmin * 0.92, rl = lmin * 0.92;
    const barrel = this.cyl(rb, bl, color, part, g, 0, bl / 2, 0);
    const rod = this.cyl(rr, rl, C.rod, part, g, 0, 0, 0, 'y', { metalness: 0.7, roughness: 0.28 });
    const eye1 = this.cyl(rb * 0.9, rb * 1.6, C.dark, part, g, 0, 0, 0, 'z');
    const eye2 = this.cyl(rr * 1.3, rb * 1.4, C.dark, part, g, 0, 0, 0, 'z');
    const up = new THREE.Vector3(0, 1, 0), dir = new THREE.Vector3();
    return {
      g,
      set(a, b) {
        dir.set(b.x - a.x, b.y - a.y, b.z - a.z);
        const d = dir.length(); dir.normalize();
        g.position.copy(a);
        g.quaternion.setFromUnitVectors(up, dir);
        // tige : son bout intérieur reste dans le corps, même vérin très allongé (demande 242 : la tige
        // du vérin de direction sortait du corps en braquage maximal) ; la partie cachée s'allonge au besoin
        const len = Math.max(rl, d - bl + 0.15);
        rod.scale.y = len / rl; rod.position.y = d - len / 2; eye2.position.y = d;
        eye1.rotation.set(Math.PI / 2, 0, 0); eye2.rotation.set(Math.PI / 2, 0, 0);
      },
    };
  }
  // Pneu (géométrie commune aux 4 roues) : profil arrondi (flancs bombés, épaule ronde, bande de roulement
  // légèrement bombée) ; crampons en chevron qui épousent la courbure de la bande et de l'épaule.
  tireGeos() {
    if (this.tireG) return this.tireG;
    const rc = 0.6, a = 0.17, b = 0.33, n = 3.4;   // centre du profil, hauteur de l'arrondi, demi-largeur, rondeur
    const R = (y) => rc + a * Math.max(0, 1 - Math.min(1, Math.abs(y) / b) ** n) ** (1 / n);
    const prof = [new THREE.Vector2(0.47, -0.27), new THREE.Vector2(0.52, -0.305), new THREE.Vector2(0.57, -0.325)];
    for (let i = 0; i <= 24; i++) {
      const t = -Math.PI / 2 + (i / 24) * Math.PI, c = Math.cos(t), sn = Math.sin(t);
      prof.push(new THREE.Vector2(rc + a * Math.abs(c) ** (2 / n), b * Math.sign(sn) * Math.abs(sn) ** (2 / n)));
    }
    prof.push(new THREE.Vector2(0.57, 0.325), new THREE.Vector2(0.52, 0.305), new THREE.Vector2(0.47, 0.27));
    const tire = new THREE.LatheGeometry(prof, 40);
    tire.rotateX(Math.PI / 2);
    const lugs = [], N = 18, h = 0.08;
    for (let i = 0; i < N; i++) for (const sd of [-1, 1]) {
      const g = new THREE.BoxGeometry(1, 1, 1, 1, 1, 5), p = g.attributes.position;
      const th0 = ((i + (sd > 0 ? 0.5 : 0)) / N) * Math.PI * 2;
      for (let k = 0; k < p.count; k++) {
        const u = p.getX(k), v = p.getY(k) + 0.5, w = p.getZ(k) + 0.5;
        const lat = sd * (0.035 + w * 0.285), r = R(lat) - 0.012 + v * h * (1 - 0.35 * w);
        const th = th0 + Math.abs(lat) * 0.95 + (u * 0.17 * (1 - 0.25 * w)) / r;
        p.setXYZ(k, Math.cos(th) * r, Math.sin(th) * r, lat);
      }
      g.deleteAttribute('uv');
      lugs.push(g);
    }
    const lug = mergeGeometries(lugs);
    lug.computeVertexNormals();
    // jante : rebord et fond en cuvette (vus par l'extérieur), voile plat, moyeu
    const rim = new THREE.LatheGeometry([[0.505, -0.285], [0.47, -0.265], [0.445, -0.235], [0.44, -0.2], [0.44, 0.2], [0.445, 0.235], [0.47, 0.265], [0.505, 0.285]].map(([x, y]) => new THREE.Vector2(x, y)), 40);
    rim.rotateX(Math.PI / 2);
    this.tireG = { tire, lug, rim };
    return this.tireG;
  }
  wheel(parent, x, z) {
    const g = new THREE.Group(); g.position.set(x, RW, z); parent.add(g);
    this.wheels.push(g);
    const G = this.tireGeos(), side = Math.sign(z) || 1;
    this.add(G.tire, C.tire, 'roues', g, 0, 0, 0, { roughness: 0.9 });
    this.add(G.lug, C.tire, 'roues', g, 0, 0, 0, { roughness: 0.95 });
    this.add(G.rim, C.yel, 'roues', g, 0, 0, 0, { side: THREE.DoubleSide, metalness: 0.25, roughness: 0.5 });
    this.cyl(0.442, 0.04, C.yel, 'roues', g, 0, 0, side * 0.06, 'z', { seg: 40 });                 // voile de la jante
    this.add(new THREE.TorusGeometry(0.43, 0.018, 6, 40), C.yel, 'roues', g, 0, 0, side * 0.085);   // soudure du voile
    this.cyl(0.2, 0.2, C.dark, 'roues', g, 0, 0, side * 0.13, 'z', { seg: 24 });                  // moyeu
    this.cyl(0.12, 0.06, C.grey, 'roues', g, 0, 0, side * 0.25, 'z', { seg: 20, metalness: 0.5 });
    for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2; this.cyl(0.022, 0.05, C.steel, 'roues', g, Math.cos(a) * 0.29, Math.sin(a) * 0.29, side * 0.09, 'z', { seg: 6, metalness: 0.6 }); }
    return g;
  }

  // ---------------------------------------------------------- châssis arrière, moteur, cabine
  buildRear() {
    const R = this.rear;
    // longerons du châssis arrière
    for (const z of [-0.45, 0.45]) this.plate([[-3.15, 0.55], [-0.15, 0.75], [-0.15, 1.35], [-3.15, 1.15]], 0.1, C.yel, 'chassisAr', R, z);
    this.box(0.9, 0.12, 1.0, C.dark, 'chassisAr', R, -0.55, 1.36, 0);
    // capot du moteur, grilles et portes
    const hood = this.plate([[-3.12, 1.1], [-1.4, 1.2], [-1.4, 2.05], [-1.6, 2.28], [-2.95, 2.25], [-3.12, 2.05]], 1.56, C.yel, 'capot', R, 0, { bevel: 0.08 });
    void hood;
    for (const z of [-0.79, 0.79]) for (let i = 0; i < 4; i++) this.box(0.8, 0.025, 0.02, C.dark, 'capot', R, -1.95, 1.42 + i * 0.13, z);
    // logos sur les deux flancs du capot, à l'arrière de la roue (partie toujours visible) : Pavillon de l'Avenir,
    // et juste en dessous, même centre, Centre de services scolaire (comme sur le chariot élévateur)
    for (const s of [-1, 1]) {
      const ry = s > 0 ? 0 : Math.PI;
      this.decal(logoPavillon, 355 / 900, 0.5, 'capot', R, -2.8, 1.98, s * 0.783, ry);
      this.decal(logoCss, 344 / 871, 0.34, 'capot', R, -2.8, 1.77, s * 0.783, ry);
    }
    this.box(0.04, 0.7, 1.2, C.dark, 'capot', R, -3.13, 1.65, 0);
    for (let i = 0; i < 6; i++) this.box(0.05, 0.03, 1.1, C.grey, 'capot', R, -3.15, 1.38 + i * 0.11, 0);
    // contrepoids
    this.plate([[-3.42, 0.42], [-3.05, 0.42], [-3.05, 1.35], [-3.25, 1.4], [-3.42, 1.25]], 2.1, C.dark, 'contrepoids', R, 0, { roughness: 0.75, bevel: 0.1 });
    // logo SAE (blanc) au centre de l'arrière du contrepoids, bien visible de l'arrière
    this.decal(logoSae, 201 / 1024, 0.9, 'contrepoids', R, -3.423, 0.86, 0, -Math.PI / 2);
    this.box(0.05, 0.12, 0.3, C.red, 'contrepoids', R, -3.44, 1.05, -0.85);
    this.box(0.05, 0.12, 0.3, C.red, 'contrepoids', R, -3.44, 1.05, 0.85);
    // alarme de recul
    this.box(0.1, 0.14, 0.2, C.black, 'alarmeRecul', R, -3.47, 0.62, 0.45);
    this.cyl(0.05, 0.02, C.grey, 'alarmeRecul', R, -3.53, 0.62, 0.45, 'x');
    // échappement et préfiltre
    this.cyl(0.07, 0.75, C.black, 'echappement', R, -2.55, 2.62, 0.38, 'y', { metalness: 0.4 });
    this.cyl(0.12, 0.35, C.dark, 'echappement', R, -2.05, 2.42, -0.38);
    this.cyl(0.14, 0.05, C.black, 'echappement', R, -2.05, 2.62, -0.38);
    // garde-boue arrière et mains courantes du capot
    for (const s of [-1, 1]) {
      this.box(1.7, 0.08, 0.74, C.yel, 'chassisAr', R, -WB, 1.78, s * TR);
      this.box(0.08, 0.45, 0.74, C.yel, 'chassisAr', R, -WB - 0.85, 1.55, s * TR);
      this.cyl(0.02, 1.2, C.yel, 'marchepied', R, -2.3, 2.38, s * 0.72, 'x');
      for (const x of [-2.85, -1.75]) this.cyl(0.02, 0.12, C.yel, 'marchepied', R, x, 2.32, s * 0.72);
    }
    // essieu arrière oscillant
    const ax = new THREE.Group(); ax.position.set(-WB, RW, 0); R.add(ax); this.rearAxle = ax;
    this.cyl(0.17, 2.0, C.dark, 'essieuAr', ax, 0, 0, 0, 'z');
    this.box(0.5, 0.42, 0.55, C.dark, 'essieuAr', ax, 0, 0.02, 0);
    this.cyl(0.11, 0.9, C.grey, 'essieuAr', R, -WB, 1.12, 0, 'x', { metalness: 0.5 });
    this.wheel(ax, 0, -TR).position.y = 0; this.wheel(ax, 0, TR).position.y = 0;
    // cabine ROPS et FOPS
    const cab = new THREE.Group(); R.add(cab);
    this.box(1.5, 0.12, 1.5, C.dark, 'cabine', cab, -0.82, 1.44, 0);
    // montants : minces à l'avant (vision vers le godet), plus forts à l'arrière
    for (const z of [-0.7, 0.7]) this.box(0.09, 1.95, 0.09, C.dark, 'cabine', cab, -1.5, 2.47, z);
    for (const z of [-0.7, 0.7]) this.box(0.055, 1.95, 0.055, C.dark, 'cabine', cab, -0.14, 2.47, z);
    // pas de montant milieu : la porte s'appuie sur le montant arrière (regard libre à gauche)
    this.box(1.62, 0.24, 1.6, C.yel, 'cabine', cab, -0.82, 3.46, 0, { r: 0.05 });
    this.box(1.48, 0.06, 1.48, C.dark, 'cabine', cab, -0.82, 3.32, 0);
    const glass = { transparent: true, opacity: 0.32, roughness: 0.1, metalness: 0.1, depthWrite: false, shadow: false };
    // pare-brise bombé d'un montant à l'autre, du plancher au toit (comme les cabines récentes)
    const ws = new THREE.CylinderGeometry(1.6, 1.6, 1.85, 24, 1, true, Math.PI / 2 - 0.45, 0.9);
    this.add(ws, C.glass, 'cabine', cab, -0.14 - Math.sqrt(1.6 * 1.6 - 0.7 * 0.7) + 0.0, 2.47, 0, { ...glass, side: THREE.DoubleSide });
    this.box(0.02, 1.85, 1.36, C.glass, 'cabine', cab, -1.52, 2.47, 0, glass);
    this.box(1.34, 1.85, 0.02, C.glass, 'cabine', cab, -0.82, 2.47, 0.7, glass);
    this.box(1.34, 1.85, 0.02, C.glass, 'cabine', cab, -0.82, 2.47, -0.7, glass);
    this.box(0.04, 0.04, 0.3, C.dark, 'cabine', cab, -0.55, 2.4, -0.73);   // poignée de porte
    // poste de conduite : siège à suspension, volant sur colonne, tableau de bord, pédales,
    // console de droite avec la manette du bras et du godet, conducteur assis (ceinture bouclée)
    this.box(0.36, 0.36, 0.4, C.dark, 'cabine', cab, -1.0, 1.7, 0);                   // socle du siège (suspension)
    this.box(0.52, 0.14, 0.52, C.seat, 'cabine', cab, -1.0, 1.96, 0);                 // assise
    this.box(0.14, 0.78, 0.52, C.seat, 'cabine', cab, -1.28, 2.38, 0).rotation.z = -0.14;   // dossier
    this.box(0.1, 0.18, 0.3, C.seat, 'cabine', cab, -1.36, 2.86, 0);                  // appui-tête
    for (const s of [-1, 1]) this.box(0.34, 0.06, 0.08, C.seat, 'cabine', cab, -0.98, 2.22, s * 0.3);   // accoudoirs
    // tableau de bord devant le volant, écran incliné, colonne et volant
    // console du tableau de bord en haut, plancher libre dessous pour les pieds et les pédales ; tablier vertical à l'avant
    // console basse et étroite (regard libre vers le bas du godet) ; écran sur le montant avant droit
    this.box(0.22, 0.18, 0.8, C.dark, 'cabine', cab, -0.26, 1.82, 0);
    this.box(0.04, 0.3, 1.1, C.dark, 'cabine', cab, -0.17, 1.65, 0);
    const scr = this.box(0.04, 0.2, 0.28, C.black, 'cabine', cab, -0.22, 2.3, 0.55); scr.rotation.set(0, 0.5, 0.25);
    this.box(0.01, 0.15, 0.22, 0x3d6f8f, 'cabine', cab, -0.245, 2.3, 0.538, { emissive: 0x1b3a4f }).rotation.set(0, 0.5, 0.25);
    const col = this.cyl(0.045, 0.62, C.black, 'cabine', cab, -0.46, 2.12, 0); col.rotation.z = 0.55;
    // volant perpendiculaire à la colonne : la colonne monte vers le conducteur, le volant est presque à plat,
    // son bord avant plus haut que son bord arrière (face tournée vers le conducteur et vers le haut)
    const colDir = new THREE.Vector3(-Math.sin(0.55), Math.cos(0.55), 0);
    // volant : couronne, deux branches et une boule (pommeau), dans un groupe qui tourne autour de la colonne
    const swG = this.steerWheel = new THREE.Group();
    swG.position.set(-0.63, 2.4, 0); swG.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), colDir); cab.add(swG);
    this.swBase = swG.quaternion.clone();
    this.add(new THREE.TorusGeometry(0.19, 0.028, 8, 24), C.black, 'cabine', swG, 0, 0, 0);
    this.box(0.36, 0.035, 0.03, C.black, 'cabine', swG, 0, 0, 0);
    this.box(0.035, 0.17, 0.03, C.black, 'cabine', swG, 0, -0.09, 0);
    this.add(new THREE.SphereGeometry(0.03, 10, 8), C.black, 'cabine', swG, 0.13, 0.13, 0.04);
    const hub = this.cyl(0.035, 0.06, C.black, 'cabine', cab, -0.63, 2.4, 0);       // moyeu du volant, dans l'axe de la colonne
    hub.rotation.z = 0.55;
    // pédales : frein (gauche) et accélérateur (droite), plaques inclinées comme sur un vrai engin : le haut
    // penche vers l'avant (loin du conducteur), la face regarde le conducteur et le haut ; la semelle s'y appuie
    for (const [z, w] of [[-0.135, 0.14], [0.135, 0.12]]) { const p = this.box(0.04, 0.24, w, C.black, 'cabine', cab, -0.355, 1.638, z); p.rotation.z = -0.7; }
    // console de droite : manette du bras et du godet, levier de direction et commandes
    this.box(0.55, 0.5, 0.2, C.dark, 'cabine', cab, -0.95, 1.75, 0.5);
    this.box(0.4, 0.05, 0.22, C.grey, 'cabine', cab, -0.9, 2.02, 0.5);
    // manette du bras et du godet (pièce « manette ») : tige et poignée dans un groupe qui pivote à la base de la tige.
    // Comme sur un vrai chargeur : tirer vers soi = lever le bras, pousser = l'abaisser ; à gauche = caver, à droite = déverser
    const joyG = this.joy = new THREE.Group();
    joyG.position.set(JOY_PIVOT[0], JOY_PIVOT[1], JOY_PIVOT[2]); cab.add(joyG);
    const joy = this.cyl(0.02, 0.16, C.black, 'manette', joyG, -0.8 - JOY_PIVOT[0], 2.12 - JOY_PIVOT[1], 0); joy.rotation.z = -0.15;
    this.add(new THREE.SphereGeometry(0.04, 12, 9), C.black, 'manette', joyG, -0.79 - JOY_PIVOT[0], 2.21 - JOY_PIVOT[1], 0);   // poignée de la manette
    this.joyPos = { lift: 0, curl: 0 };   // inclinaison actuelle (−1 à 1) : lift + = tirée (lever), curl + = à gauche (caver)
    for (const z of [0.44, 0.56]) this.box(0.05, 0.03, 0.04, z < 0.5 ? C.red : C.yel, 'cabine', cab, -1.02, 2.06, z);
    this.buildDriver(cab);
    // marches (côté gauche) et mains courantes de la porte
    for (let i = 0; i < 3; i++) this.box(0.42, 0.04, 0.2, C.dark, 'marchepied', R, -0.62, 0.42 + i * 0.36, -0.98);
    for (const x of [-0.85, -0.38]) this.box(0.04, 1.1, 0.04, C.dark, 'marchepied', R, x, 0.88, -0.98);
    this.cyl(0.02, 1.1, C.yel, 'marchepied', cab, -1.55, 2.45, -0.75);
    this.cyl(0.02, 1.1, C.yel, 'marchepied', cab, -0.08, 2.45, -0.78);
    // rétroviseurs : un de chaque côté, au bout d'un bras fixé au montant avant de la cabine. La glace est
    // tournée vers l'opérateur et orientée pour montrer l'arrière et le côté de la machine (en vue Cabine,
    // sim-retro.js y dessine l'image réfléchie)
    this.mirrors = [];
    const eye = new THREE.Vector3(-1.28, 3.12, -0.26);
    for (const s of [-1, 1]) {
      this.cyl(0.018, 0.76, C.black, 'retros', cab, -0.06, 3.3, s * 1.06, 'z');   // bras sous le toit, au-dessus du regard
      this.cyl(0.018, 0.2, C.black, 'retros', cab, -0.06, 3.2, s * 1.43);
      const m = new THREE.Vector3(-0.04, 2.92, s * 1.44);
      const n = eye.clone().sub(m).normalize().add(new THREE.Vector3(-1, -0.2, s * 0.02).normalize()).normalize();   // réglé pour voir le flanc et le sol derrière
      const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), n);
      const hous = this.box(0.26, 0.4, 0.06, C.black, 'retros', cab, m.x - n.x * 0.035, m.y - n.y * 0.035, m.z - n.z * 0.035);
      hous.quaternion.copy(q);
      const glass = this.add(new THREE.PlaneGeometry(0.23, 0.36), 0x9fb4c0, 'retros', cab, m.x + n.x * 0.002, m.y, m.z + n.z * 0.002);
      glass.quaternion.copy(q);
      glass.material = new THREE.MeshBasicMaterial({ color: 0xa9bcc8 });
      this.mirrors.push({ glass, s, m, n });
    }
    // phares de travail (toit, avant et arrière) et feux arrière
    for (const s of [-1, 1]) {
      this.box(0.12, 0.12, 0.2, C.black, 'phares', cab, -0.05, 3.5, s * 0.6);
      this.box(0.01, 0.09, 0.16, C.light, 'phares', cab, 0.015, 3.5, s * 0.6, { emissive: 0x666655 });
      this.box(0.12, 0.12, 0.2, C.black, 'phares', cab, -1.6, 3.5, s * 0.6);
      this.box(0.01, 0.09, 0.16, C.light, 'phares', cab, -1.665, 3.5, s * 0.6, { emissive: 0x666655 });
      this.box(0.05, 0.12, 0.2, C.light, 'phares', R, -3.15, 2.0, s * 0.62, { emissive: 0x444433 });
    }
    // gyrophare
    this.cyl(0.09, 0.05, C.black, 'gyrophare', cab, -0.95, 3.6, -0.45);
    this.beacon = this.cyl(0.075, 0.15, C.orange, 'gyrophare', cab, -0.95, 3.7, -0.45, 'y', { transparent: true, opacity: 0.9 });
    this.beaconLight = new THREE.PointLight(0xff8a2a, 0, 6);
    this.beaconLight.position.set(-0.95, 3.85, -0.45); cab.add(this.beaconLight);
    // barre de verrouillage de l'articulation (rangée le long du châssis arrière, côté gauche)
    this.cyl(0.035, 0.85, C.red, 'barreArt', R, -0.62, 1.22, -0.53, 'x');
    for (const x of [-1.0, -0.24]) this.cyl(0.05, 0.08, C.red, 'barreArt', R, x, 1.22, -0.53, 'z');
    // chapes des fonds des vérins de direction (côté extérieur des flasques)
    for (const s of [-1, 1]) { this.box(0.22, 0.2, 0.16, C.yel, 'verinsDir', R, STEER_REAR[0], STEER_REAR[1], s * 0.58); this.cyl(0.035, 0.26, C.steel, 'verinsDir', R, STEER_REAR[0], STEER_REAR[1], s * STEER_REAR[2]); }
    // articulation centrale : chapes du châssis arrière
    for (const y of [0.78, 1.38]) this.box(0.34, 0.08, 0.6, C.yel, 'articulation', R, -0.08, y, 0);
  }

  // Conducteur assis : buste et tête du personnage commun des formations (src/personnage.js).
  // Repère de la cabine : +x vers l'avant, +z à droite. Main gauche au volant, main droite sur la manette.
  buildDriver(cab) {
    const g = this.driver = new THREE.Group(); cab.add(g);
    const M = (c, o = {}) => this.mat(c, { roughness: o.r ?? 0.7, emissive: o.e });
    const skin = matPerso('peau'), shirt = matPerso('chemise'), pants = matPerso('pantalon'), boot = matPerso('botte');
    const rbx = (w, h, d, r, mat) => { const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, r), mat); m.castShadow = true; g.add(m); return m; };
    // membre entre deux points (a → b), section w × w
    const seg = (a, b, w, mat) => {
      const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b);
      const m = rbx(w, w, A.distanceTo(B) + w * 0.6, w * 0.4, mat);
      m.position.copy(A).add(B).multiplyScalar(0.5);
      m.lookAt(m.position.clone().add(B.clone().sub(A)));
      return m;
    };
    const ball = (p, r, mat) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 9), mat); m.position.set(...p); m.castShadow = true; g.add(m); return m; };
    rbx(0.26, 0.16, 0.4, 0.06, pants).position.set(-1.0, 2.11, 0);                 // bassin
    // buste et tête du personnage commun (src/personnage.js), tournés vers l'avant de la cabine (+x)
    const torso = makeTorse(0xff7a00); torso.position.set(-1.09, 2.17, 0); torso.rotation.set(-0.06, Math.PI / 2, 0, 'YXZ'); g.add(torso);
    this.driverTorso = torso;
    rbx(0.05, 0.06, 0.44, 0.02, M(C.red)).position.set(-0.93, 2.16, 0);           // ceinture de sécurité bouclée
    const head = new THREE.Group(); head.position.set(-1.0, 2.82, 0); head.rotation.y = Math.PI / 2; g.add(head);
    head.add(makeHead(0.12));
    this.driverHead = head;
    // jambes pliées, pieds sur les pédales
    for (const s of [-1, 1]) {
      // proportions du cariste du chariot : cuisse 0,42 m, tibia 0,40 m ; genou calculé (plié vers le haut)
      const hip = [-0.95, 2.1, s * 0.11], ankle = [-0.44, 1.7, s * 0.14];
      const H = new THREE.Vector3(...hip), A = new THREE.Vector3(...ankle), v = A.clone().sub(H);
      const d = Math.min(v.length(), 0.81), ka = (0.42 * 0.42 - 0.4 * 0.4 + d * d) / (2 * d), kh = Math.sqrt(Math.max(0, 0.42 * 0.42 - ka * ka));
      const dir = v.normalize(), up = new THREE.Vector3(-dir.y, dir.x, 0);
      if (up.y < 0) up.negate();
      const knee = H.clone().addScaledVector(dir, ka).addScaledVector(up, kh).toArray();
      knee[2] = s * 0.14;
      // cuisse d'une seule pièce, plus large à la hanche (cylindre effilé, bouts arrondis)
      const K = new THREE.Vector3(...knee), dk = K.clone().sub(new THREE.Vector3(...hip));
      const th = new THREE.Mesh(new THREE.CylinderGeometry(0.066, 0.08, dk.length(), 16), pants);
      th.position.copy(K).add(new THREE.Vector3(...hip)).multiplyScalar(0.5);
      th.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dk.normalize());
      th.castShadow = true; g.add(th);
      ball(hip, 0.08, pants);
      seg(knee, ankle, 0.115, pants);
      ball(knee, 0.068, pants);
      const b = rbx(0.18, 0.07, 0.11, 0.025, boot); b.position.set(-0.39, 1.68, s * 0.14); b.rotation.z = 0.7;
    }
    // bras : épaule → coude → main
    const arm = (sh, el, hand) => { seg(sh, el, 0.085, shirt); const fore = seg(el, hand, 0.075, shirt); ball(el, 0.045, shirt); const h = ball(hand, 0.045, skin); h.scale.set(1, 1.2, 1); return { fore, hand: h }; };
    arm([-1.04, 2.6, -0.24], [-0.86, 2.34, -0.3], [-0.6, 2.5, -0.16]);    // main gauche sur le volant
    // main droite sur la manette : elle suit la poignée quand la manette s'incline (avant-bras recalculé dans moveJoy)
    const R = arm([-1.04, 2.6, 0.24], [-0.98, 2.3, 0.38], [-0.79, 2.24, 0.48]);
    const el = new THREE.Vector3(-0.98, 2.3, 0.38), h0 = new THREE.Vector3(-0.79, 2.24, 0.48);
    this.rHand = { ...R, el, len0: h0.distanceTo(el), d0: h0.clone().sub(el).normalize(), q0: R.fore.quaternion.clone(),
      local: h0.clone().sub(new THREE.Vector3(...JOY_PIVOT)) };   // main dans le repère de la manette
  }

  // ---------------------------------------------------------- châssis avant
  buildFront() {
    const F = this.front;
    // tour basse (comme les chargeurs récents) : le haut des flasques reste juste au-dessus des axes des bras ;
    // un nez à l'avant porte le fond du vérin de cavage, au-dessus des bras
    for (const z of [-0.45, 0.45]) this.plate([[0.05, 0.78], [2.25, 0.72], [2.45, 0.95], [2.4, 1.12], [1.5, 1.2], [1.32, 2.3], [1.26, 2.5], [1.08, 2.5], [0.98, 2.35], [0.66, 2.35], [0.45, 2.2], [0.45, 1.5], [0.05, 1.4]], 0.1, C.yel, 'chassisAv', F, z);
    this.box(0.3, 0.1, 0.9, C.yel, 'chassisAv', F, 2.3, 1.08, 0);
    this.box(0.28, 0.18, 0.9, C.yel, 'chassisAv', F, 0.6, 2.05, 0);
    this.box(0.2, 0.16, 0.9, C.yel, 'chassisAv', F, 1.2, 2.3, 0);   // traverse du nez de la tour
    // chape du fond du vérin de cavage (deux oreilles de part et d'autre de l'œil)
    for (const s of [-1, 1]) this.box(0.28, 0.3, 0.05, C.yel, 'chassisAv', F, TILT_BASE[0], TILT_BASE[1] - 0.06, s * 0.15);
    this.cyl(0.045, 0.34, C.steel, 'chassisAv', F, TILT_BASE[0], TILT_BASE[1], 0, 'z', { metalness: 0.6 });
    this.box(1.6, 0.08, 0.8, C.dark, 'chassisAv', F, 1.2, 0.8, 0);
    // chapes des tiges des vérins de direction (côté extérieur des flasques)
    for (const s of [-1, 1]) { this.box(0.22, 0.2, 0.16, C.yel, 'verinsDir', F, STEER_FRONT[0], STEER_FRONT[1], s * 0.58); this.cyl(0.035, 0.26, C.steel, 'verinsDir', F, STEER_FRONT[0], STEER_FRONT[1], s * STEER_FRONT[2]); }
    // chapes de l'articulation et axes verticaux
    for (const y of [0.86, 1.3]) this.box(0.34, 0.08, 0.5, C.yel, 'articulation', F, 0.12, y, 0);
    for (const y of [0.82, 1.34]) this.cyl(0.1, 0.24, C.steel, 'articulation', F, 0, y, 0, 'y', { metalness: 0.6 });
    // essieu avant, différentiel
    this.cyl(0.18, 2.0, C.dark, 'chassisAv', F, WB, RW, 0, 'z');
    this.box(0.55, 0.5, 0.6, C.dark, 'chassisAv', F, WB, RW, 0);
    this.wheel(F, WB, -TR); this.wheel(F, WB, TR);
    // garde-boue avant
    for (const s of [-1, 1]) {
      // garde-boue avant cintré : suit la roue du dessus vers l'arrière
      const arc = new THREE.CylinderGeometry(0.93, 0.93, 0.74, 22, 1, true, Math.PI / 2 + 0.35, 1.85); arc.rotateX(Math.PI / 2);
      this.add(arc, C.yel, 'chassisAv', F, WB, RW, s * TR, { side: THREE.DoubleSide });
      this.add(new THREE.TorusGeometry(0.93, 0.025, 6, 22, 1.85), C.yel, 'chassisAv', F, WB, RW, s * (TR + 0.37)).rotation.z = 0.35;   // bord roulé, côté extérieur
      this.box(0.4, 0.05, 0.12, C.yel, 'chassisAv', F, WB - 0.3, 1.6, s * 0.86);   // support, à l'extérieur du vérin de levage
    }
    // supports des vérins de levage : chapes boulonnées sur les flasques du châssis avant, derrière l'essieu
    for (const s of [-1, 1]) this.box(0.3, 0.3, 0.12, C.yel, 'chassisAv', F, LIFT_BASE[0], LIFT_BASE[1], s * 0.53);
  }

  // ---------------------------------------------------------- bras de levage (2 bras reliés par un tube)
  buildArm() {
    const g = this.armG = new THREE.Group();
    g.position.set(ARM.px, ARM.py, 0);
    this.front.add(g);
    const L = ARM.len;
    for (const s of [-1, 1]) {
      // bras courbé (bombé vers le haut au milieu), comme les chargeurs récents
      this.plate([[-0.18, -0.2], [0.4, -0.22], [1.5, -0.16], [2.3, -0.15], [L - 0.2, -0.18], [L + 0.12, -0.08], [L + 0.12, 0.1], [L - 0.2, 0.16], [2.3, 0.3], [1.5, 0.44], [0.5, 0.32], [-0.18, 0.2]], 0.12, C.yel, 'bras', g, s * 0.62);
      this.cyl(0.11, 0.16, C.steel, 'bras', g, 0, 0, s * 0.62, 'z', { metalness: 0.6 });
      // chape sous le bras : tête de tige du vérin de levage (le vérin reste sous le bras, sans le traverser)
      this.plate([[LIFT_ROD[0] - 0.2, -0.1], [LIFT_ROD[0] + 0.2, -0.1], [LIFT_ROD[0] + 0.1, LIFT_ROD[1] - 0.1], [LIFT_ROD[0] - 0.1, LIFT_ROD[1] - 0.1]], 0.12, C.yel, 'bras', g, s * 0.62);
      this.cyl(0.05, 0.16, C.dark, 'bras', g, LIFT_ROD[0], LIFT_ROD[1], s * 0.62, 'z');
    }
    // tube transversal entre les bras, sous le levier, en deux moitiés soudées aux chapes : le levier et la
    // biellette passent entre les chapes, au milieu, sans toucher le tube
    for (const s of [-1, 1]) this.cyl(0.12, 0.42, C.yel, 'bras', g, LEVER[0], 0, s * 0.36, 'z');
    for (const s of [-1, 1]) this.plate([[LEVER[0] - 0.24, -0.1], [LEVER[0] + 0.24, -0.1], [LEVER[0] + 0.1, LEVER[1] + 0.07], [LEVER[0] - 0.1, LEVER[1] + 0.07]], 0.06, C.yel, 'timonerie', g, s * 0.13);  // chapes hautes du levier
  }

  // ---------------------------------------------------------- godet (repère : axe inférieur à l'origine)
  buildBucket() {
    const b = this.bucketG = new THREE.Group();
    this.front.add(b);
    const W = 3.0, P0 = [[0.70, 1.05], [0.36, 0.95], [0.18, 0.62], [0.12, 0.2], [0.14, -0.15], [0.32, -0.45], [0.7, -0.5], [1.52, -0.52]];
    const curve = new THREE.CatmullRomCurve3(P0.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, 'centripetal');
    const P = curve.getPoints(18).map((v) => [v.x, v.y]);
    this.bucketProfile = P;   // profil intérieur de la coque (repère du godet), lu par tests/timonerie-godet.js
    // coque continue (dessus, dos, fond jusqu'à la lame), épaisseur vers l'extérieur : le godet est fermé
    const IN = [0.95, 0.35], T = 0.06, out = P.map((p, i) => {
      const a = P[Math.max(0, i - 1)], c = P[Math.min(P.length - 1, i + 1)];
      let nx = -(c[1] - a[1]), ny = c[0] - a[0]; const L = Math.hypot(nx, ny) || 1; nx /= L; ny /= L;
      if ((p[0] - IN[0]) * nx + (p[1] - IN[1]) * ny < 0) { nx = -nx; ny = -ny; }
      return [p[0] + nx * T, p[1] + ny * T];
    });
    this.plate([...P, ...out.reverse()], W, C.yel, 'godet', b, 0, { bevel: 0.012 });
    const outline = [...P, [1.6, -0.48], [0.9, 0.95]];
    for (const s of [-1, 1]) this.plate(outline, 0.05, C.yel, 'godet', b, s * (W / 2), { bevel: 0.015 });
    this.cyl(0.05, W + 0.04, C.yel, 'godet', b, 0.7, 1.05, 0, 'z', { seg: 14 });   // lèvre supérieure roulée (pare-déversement)
    // renforts du dos
    for (const z of [-0.9, 0, 0.9]) this.strip([0.08, -0.2], [0.12, 0.62], 0.08, 0.1, C.yel, 'godet', b);
    // lame d'usure (boulonnée sous le bord) et dents
    this.strip([1.36, -0.545], [1.68, -0.53], W - 0.04, 0.04, C.grey, 'lame', b);
    for (let i = 0; i < 8; i++) {
      const z = -1.31 + i * (2.62 / 7);
      // dent vue de côté : s'amincit vers l'avant et finit par un bout arrondi (pas une pointe)
      const nose = [];
      for (let k = 0; k <= 6; k++) { const a = Math.PI / 2 - k * Math.PI / 6; nose.push([1.935 + 0.032 * Math.cos(a), -0.522 + 0.032 * Math.sin(a)]); }
      this.plate([[1.64, -0.455], [1.8, -0.475], ...nose, [1.8, -0.57], [1.64, -0.585]], 0.11, C.grey, 'dents', b, z, { metalness: 0.4, bevel: 0.025 });
      this.box(0.18, 0.06, 0.1, C.grey, 'dents', b, 1.62, -0.5, z);
    }
    // attache rapide : cadre, crochets et axes de verrouillage
    this.box(0.08, 1.1, 1.36, C.dark, 'attache', b, 0.04, 0.38, 0);
    for (const s of [-1, 1]) {
      this.box(0.18, 0.2, 0.08, C.dark, 'attache', b, 0.0, 0.0, s * 0.62);
      this.box(0.2, 0.2, 0.06, C.dark, 'attache', b, BUCKET_K[0] - 0.02, BUCKET_K[1], s * 0.11);
      this.cyl(0.04, 0.2, C.red, 'attache', b, 0.02, -0.1, s * 0.4, 'z');
    }
    this.cyl(0.07, 1.4, C.steel, 'attache', b, 0, 0, 0, 'z', { metalness: 0.6 });
    this.cyl(0.05, 0.3, C.steel, 'attache', b, BUCKET_K[0], BUCKET_K[1], 0, 'z', { metalness: 0.6 });
    this.K = new THREE.Vector2(BUCKET_K[0], BUCKET_K[1]);   // axe de la biellette sur le godet
    // matériau dans le godet (simulateur) : profil extrudé, recalculé par paliers de remplissage
    this.heapMat = this.mat(0x8a7d68, { roughness: 1 });
    this.heapGeo = new Map();
    this.heap = new THREE.Mesh(new THREE.BufferGeometry(), this.heapMat);
    this.heap.castShadow = true; this.heap.visible = false; b.add(this.heap);
  }

  // remplissage du godet : 0 = vide, 1 = plein à ras (plan de raclage : de la lame au bord du dos),
  // jusqu'à 1,1 = comble. Comme dans un vrai godet, le matériau en plus forme un dôme arrondi
  // au-dessus du bord (pente naturelle d'environ 2 pour 1, norme ISO 7546 / SAE J742).
  // La surface monte de la lame vers le dos, jusqu'à la pente naturelle du matériau s'il le faut : godet à plat, la charge
  // indiquée par la jauge se voit dans le godet. Quand le godet bascule pour déverser, le matériau
  // glisse vers la lame et sort entre les dents ; il ne reste pas collé au plan d'ouverture du godet.
  // Géométries calculées une fois par palier (5 % de remplissage, 2° d'angle), puis réutilisées.
  // color : teinte du tas d'où vient le matériau (gravier, sable, pierre)
  setFill(f, color) {
    const h = this.heap;
    h.visible = f > 0.01;
    if (!h.visible) return;
    if (!this.heapMat.map) { this.heapMat.map = gravelTex(1); this.heapMat.needsUpdate = true; }
    this.heapMat.color.setHex(color === undefined ? 0x8a7d68 : color);
    const i = Math.max(1, Math.min(22, Math.round(f * 20)));
    // verticale du monde dans le repère du godet : angle du godet par rapport à l'horizontale
    this.bucketG.updateWorldMatrix(true, false);
    const q = this.bucketG.getWorldQuaternion(new THREE.Quaternion()).invert();
    const up = new THREE.Vector3(0, 1, 0).applyQuaternion(q);
    const ai = Math.round(Math.atan2(up.x, up.y) / (2 * Math.PI / 180));
    const key = i * 1000 + ai;
    let g = this.heapGeo.get(key);
    if (!g) {
      if (this.heapGeo.size > 600) { for (const [k, v] of this.heapGeo) if (v !== h.geometry) v.dispose(); this.heapGeo.clear(); }
      g = Loader.heapGeometry(i / 20, ai * 2 * Math.PI / 180);
      // grain du matériau (4 m par motif, comme les tas)
      const p = g.attributes.position;
      if (p) { const uv = new Float32Array(p.count * 2); for (let k = 0; k < p.count; k++) { uv[k * 2] = (p.getX(k) - p.getY(k)) / 4; uv[k * 2 + 1] = p.getZ(k) / 4; } g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); }
      this.heapGeo.set(key, g);
    }
    h.geometry = g;
  }

  // f : remplissage ; a : angle de la verticale dans le repère du godet (0 = godet à plat ; < 0 = déversé)
  static heapGeometry(f, a = 0) {
    const W = 2.84, BLADE = [1.58, -0.49], LIP = [0.74, 1.0];
    // dos du godet : suit le profil intérieur de la coque (buildBucket, P0), qui se recourbe vers l'avant en
    // haut ; marge de 4 cm : le matériau ne traverse pas la tôle
    const BACK = [[-0.45, 0.32], [-0.15, 0.14], [0.2, 0.12], [0.62, 0.18], [0.95, 0.36], [1.05, 0.7]];
    const back = (y) => {
      for (let k = 1; k < BACK.length; k++) if (y <= BACK[k][0]) { const [y0, x0] = BACK[k - 1], [y1, x1] = BACK[k]; return x0 + (x1 - x0) * (y - y0) / (y1 - y0) + 0.02; }
      return BACK[BACK.length - 1][1];
    };
    // coupe du godet plein à ras : dos (de haut en bas), fond, lame, plan de raclage jusqu'au bord
    const sec = [];
    for (let k = 0; k <= 8; k++) { const y = LIP[1] - k * (LIP[1] + 0.44) / 8; sec.push([back(y) + 0.02, y]); }
    sec.push([1.55, -0.5], BLADE, LIP);
    // surface du matériau : coupe limitée au demi-plan n·p ≤ niveau (n = verticale du monde, puis inclinée : voir plus bas)
    let n = [Math.sin(a), Math.cos(a)], dn = (p) => p[0] * n[0] + p[1] * n[1];
    const clip = (poly, lim) => {
      const out = [];
      for (let k = 0; k < poly.length; k++) {
        const p = poly[k], q = poly[(k + 1) % poly.length], ina = dn(p) <= lim, inb = dn(q) <= lim;
        if (ina) out.push(p);
        if (ina !== inb) { const t = (lim - dn(p)) / (dn(q) - dn(p)); out.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]); }
      }
      return out;
    };
    const area = (P) => { let A = 0; for (let k = 0; k < P.length; k++) { const p = P[k], q = P[(k + 1) % P.length]; A += p[0] * q[1] - q[0] * p[1]; } return Math.abs(A) / 2; };
    // godet cavé (transport) : le matériau comble tient en dôme (pente naturelle) ; godet à plat ou déversé :
    // le dôme s'aplatit et le niveau ne dépasse pas la lame
    const ux = LIP[0] - BLADE[0], uy = LIP[1] - BLADE[1], L = Math.hypot(ux, uy);
    const nx = uy / L, ny = -ux / L;                       // normale au plan de raclage, vers le haut et l'avant
    const tilt = Math.max(0, Math.min(1, (nx * n[0] + ny * n[1] - 0.1) / 0.4));
    const fl = Math.min(1, f / 0.8), A0 = area(sec);
    // le matériau déborde par-dessus la lame, entre les dents (bord avant de la lame) : niveau au plus haut. Une surface
    // horizontale n'y suffit pas (godet à plat) : elle s'incline, du bord vers le dos, jusqu'à 45° (matériau tassé)
    let hMin, hMax, hCap;
    for (let sl = 0; sl <= 45; sl += 3) {
      n = [Math.sin(a + sl * Math.PI / 180), Math.cos(a + sl * Math.PI / 180)];
      const ds = sec.map(dn); hMin = Math.min(...ds); hMax = Math.max(...ds);
      hCap = Math.min(hMax, dn([1.8, -0.47]));
      if (area(clip(sec, hCap)) >= A0 * fl) break;
    }
    let poly = sec;
    if (fl < 1 || (tilt < 1 && hCap < hMax - 1e-4)) {
      const target = Math.min(A0 * fl, area(clip(sec, hCap)));
      let lo = hMin, hi = hCap;
      for (let k = 0; k < 24; k++) { const m = (lo + hi) / 2; if (area(clip(sec, m)) < target) lo = m; else hi = m; }
      poly = clip(sec, hi);
      if (poly.length < 3) return new THREE.BufferGeometry();
    }
    const shape = new THREE.Shape(poly.slice().reverse().map(([x, y]) => new THREE.Vector2(x, y)));
    const body = new THREE.ExtrudeGeometry(shape, { depth: W, bevelEnabled: false });
    body.translate(0, 0, -W / 2);
    // dôme : surface au-dessus du plan de raclage, nulle sur les bords, arrondie, avec de petites bosses ;
    // il s'aplatit quand le godet bascule vers l'avant (le matériau en trop glisse vers la lame)
    const H = poly === sec && f > 0.8 ? Math.min(1, (f - 0.8) / 0.3) * 0.5 * tilt : 0;
    if (H <= 0.01) return body;
    const NS = 14, NW = 22, pos = [], idx = [];
    for (let a = 0; a <= NS; a++) {
      const sa = a / NS;
      for (let b = 0; b <= NW; b++) {
        const w = b / NW * 2 - 1;
        const bump = 1 + 0.06 * Math.sin(sa * 9.1 + w * 5.3) * Math.sin(w * 7.7 + 1.3);
        const hh = H * Math.pow(Math.sin(Math.PI * sa), 0.75) * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(w), 3)), 0.7) * bump;
        pos.push(BLADE[0] + ux * sa + nx * hh, BLADE[1] + uy * sa + ny * hh, w * W / 2 * 0.99);
      }
    }
    for (let a = 0; a < NS; a++) for (let b = 0; b < NW; b++) {
      const p0 = a * (NW + 1) + b, p1 = p0 + 1, p2 = p0 + NW + 1, p3 = p2 + 1;
      idx.push(p0, p2, p1, p1, p2, p3);
    }
    const dome = new THREE.BufferGeometry();
    dome.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    dome.setIndex(idx);
    dome.computeVertexNormals();
    body.deleteAttribute('uv');
    const merged = mergeGeometries([body.toNonIndexed(), dome.toNonIndexed()]);
    merged.computeVertexNormals();
    return merged;
  }

  // point du godet (repère du godet : bx, by) dans le repère du châssis avant, pour une pose donnée
  static bucketPoint(lift, curl, bx, by) {
    const a = ARM.a0 + (ARM.a1 - ARM.a0) * Math.max(0, Math.min(1, lift));
    const px = ARM.px + ARM.len * Math.cos(a), py = ARM.py + ARM.len * Math.sin(a);
    const c = Math.cos(curl), s = Math.sin(curl);
    return { x: px + bx * c - by * s, y: py + bx * s + by * c };
  }

  // rotation des roues : d = distance parcourue (m)
  roll(d) { for (const w of this.wheels) w.rotation.z -= d / RW; }

  // Conduite : chaque roue tourne selon son propre déplacement au sol (centre de la roue, projeté sur
  // l'axe avant de son châssis). En virage ou en articulant sur place, les roues d'un même essieu ne
  // roulent donc pas de la même distance, et elles roulent même quand la machine ne fait que plier.
  rollFromWorld(reset) {
    this.root.updateMatrixWorld(true);
    const p = new THREE.Vector3(), q = new THREE.Quaternion(), f = new THREE.Vector3();
    for (const w of this.wheels) {
      w.getWorldPosition(p);
      if (!reset && w.userData.prev && p.distanceTo(w.userData.prev) < 1) {
        w.parent.getWorldQuaternion(q);
        f.set(1, 0, 0).applyQuaternion(q);
        w.rotation.z -= p.clone().sub(w.userData.prev).dot(f) / RW;
      }
      w.userData.prev = p.clone();
    }
  }

  // Articulation, machine arrêtée (vue des pièces) : les deux châssis pivotent autour des axes de
  // l'articulation, chacun de la moitié de l'angle, en sens contraires. Les roues roulent : sur un essieu,
  // la roue à l'extérieur du virage avance et l'autre recule ; à l'arrière, c'est l'inverse de l'avant.
  articulateInPlace(steer) {
    const d = steer - (this.inPlace || 0);
    this.inPlace = steer;
    this.root.rotation.y = -steer / 2;
    for (const w of this.wheels) {
      const dth = w.parent === this.front ? d / 2 : -d / 2;    // rotation du châssis de la roue
      w.rotation.z -= w.position.z * dth / RW;                 // déplacement du contact au sol ÷ rayon
    }
  }

  // ---------------------------------------------------------- timonerie en Z et vérins
  buildLinkage() {
    const F = this.front;
    this.crank = new THREE.Group(); F.add(this.crank);
    [this.r1, this.r2] = LEVER_R; this.Lk = LINK;
    this.box(this.r1 + this.r2 + 0.16, 0.18, 0.12, C.yel, 'timonerie', this.crank, (this.r1 - this.r2) / 2, 0, 0);
    this.cyl(0.07, 0.3, C.steel, 'timonerie', this.crank, 0, 0, 0, 'z', { metalness: 0.6 });
    this.link = this.box(1, 0.11, 0.1, C.yel, 'timonerie', F, 0, 0, 0);
    this.liftCyl = [-1, 1].map((s) => ({ s, c: this.cylinder(0.11, 0.06, 1.3, 'verinLevage', F) }));
    this.tiltCyl = this.cylinder(0.1, 0.06, 1.15, 'verinCavage', F);   // corps plus court que le vérin rentré (1,16 m)
  }
  buildSteering() {
    this.steerCyl = [-1, 1].map((s) => ({ s, c: this.cylinder(0.08, 0.045, 0.95, 'verinsDir', this.root) }));
  }

  // ---------------------------------------------------------- mise à jour
  armPoint(d, off) {
    const a = this.armG.rotation.z;
    return new THREE.Vector2(ARM.px + d * Math.cos(a) - off * Math.sin(a), ARM.py + d * Math.sin(a) + off * Math.cos(a));
  }
  update(st, t = 0) {
    this.state = st;
    const lift = Math.max(0, Math.min(1, st.lift));
    const a = ARM.a0 + (ARM.a1 - ARM.a0) * lift;
    this.armG.rotation.z = a;
    const B = this.armPoint(ARM.len, 0);
    this.bucketG.position.set(B.x, B.y, 0);
    this.bucketG.rotation.z = st.curl;
    // levier (timonerie en Z) : la biellette garde sa longueur ; des deux positions possibles du levier, celle
    // dont le bout de la biellette est sous le bras (l'autre croiserait le bras)
    const Cp = this.armPoint(LEVER[0], LEVER[1]);
    const cb = Math.cos(st.curl), sb = Math.sin(st.curl);
    const K = new THREE.Vector2(B.x + this.K.x * cb - this.K.y * sb, B.y + this.K.x * sb + this.K.y * cb);
    const d = Math.hypot(K.x - Cp.x, K.y - Cp.y), r1 = this.r1, Lk = this.Lk;
    let phi = this.phi ?? 0;
    if (d < r1 + Lk && d > Math.abs(r1 - Lk)) {
      const base = Math.atan2(K.y - Cp.y, K.x - Cp.x), al = Math.acos((r1 * r1 + d * d - Lk * Lk) / (2 * r1 * d));
      const nx = -Math.sin(a), ny = Math.cos(a), off = (p) => Math.cos(p) * nx + Math.sin(p) * ny;   // côté du bras
      phi = off(base - al) <= off(base + al) ? base - al : base + al;
    }
    this.phi = phi;
    this.crank.position.set(Cp.x, Cp.y, 0);
    this.crank.rotation.z = phi;
    const low = new THREE.Vector2(Cp.x + r1 * Math.cos(phi), Cp.y + r1 * Math.sin(phi));
    const upEnd = new THREE.Vector3(Cp.x - this.r2 * Math.cos(phi), Cp.y - this.r2 * Math.sin(phi), 0);
    this.link.position.set((low.x + K.x) / 2, (low.y + K.y) / 2, 0);
    this.link.scale.x = Math.hypot(K.x - low.x, K.y - low.y);
    this.link.rotation.z = Math.atan2(K.y - low.y, K.x - low.x);
    this.tiltCyl.set(new THREE.Vector3(TILT_BASE[0], TILT_BASE[1], 0), upEnd);
    for (const { s, c } of this.liftCyl) {
      const p = this.armPoint(LIFT_ROD[0], LIFT_ROD[1]);
      c.set(new THREE.Vector3(LIFT_BASE[0], LIFT_BASE[1], s * 0.62), new THREE.Vector3(p.x, p.y, s * 0.62));
    }
    // articulation
    this.front.rotation.y = st.steer;
    // volant : environ 4 tours d'une butée à l'autre (±40°) ; vers la gauche = sens antihoraire vu du conducteur
    if (this.steerWheel) this.steerWheel.quaternion.copy(this.swBase).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), st.steer * 18));
    // accueil, vue des pièces, démonstrations : machine arrêtée, les deux châssis pivotent (le simulateur
    // déplace lui-même la machine : il met showcase à false)
    if (this.showcase !== false) this.articulateInPlace(st.steer);
    const rot = (x, y, z) => new THREE.Vector3(x * Math.cos(st.steer) + z * Math.sin(st.steer), y, -x * Math.sin(st.steer) + z * Math.cos(st.steer));
    for (const { s, c } of this.steerCyl) c.set(new THREE.Vector3(STEER_REAR[0], STEER_REAR[1], s * STEER_REAR[2]), rot(STEER_FRONT[0], STEER_FRONT[1], s * STEER_FRONT[2]));
    this.moveJoy(st, t);
    // gyrophare
    const on = this.beaconOn && Math.floor(t * 3) % 2 === 0;
    this.beacon.material.emissive.setHex(on ? 0xff6a00 : 0x000000);
    this.beaconLight.intensity = on ? 2.5 : 0;
  }

  // Manette du bras et du godet : inclinaison selon la commande donnée (joyCmd : { lift, curl } de −1 à 1, posé
  // par la vue des pièces avant chaque appel), sinon selon le mouvement en cours (écart de pose entre deux images, lissé). Seuls les
  // appels où le temps avance comptent (les poses d'essai du cadrage, au temps 0, ne bougent pas la manette).
  // Au repos, la manette revient au centre. La main droite du conducteur suit la poignée.
  moveJoy(st, t) {
    if (!this.joy) return;
    const J = this.joyPos, last = this.joyLast, cmd = this.joyCmd;
    if (last && t === last.t) return;   // même instant : pose d'essai du cadrage, ou appel répété
    this.joyCmd = null;   // commande valable pour cet appel seulement (la vue des pièces la repose à chaque image)
    const dt = last ? t - last.t : 0;
    // premier appel, temps remis à zéro ou longue pause : nouveau point de départ
    if (!(dt > 0 && dt < 0.5)) { this.joyLast = { t, lift: st.lift, curl: st.curl }; return; }
    let goal;
    if (cmd) goal = cmd;
    else {
      const k = 1 / Math.max(dt, 1e-3);
      // vitesses pleines : bras environ 0,2 par seconde, godet environ 0,6 rad/s
      goal = { lift: Math.max(-1, Math.min(1, (st.lift - last.lift) * k / 0.15)), curl: Math.max(-1, Math.min(1, (st.curl - last.curl) * k / 0.4)) };
    }
    const a = Math.min(1, Math.max(dt, 1 / 120) * 10);
    J.lift += (goal.lift - J.lift) * a; J.curl += (goal.curl - J.curl) * a;
    if (Math.abs(J.lift) < 1e-3) J.lift = 0;
    if (Math.abs(J.curl) < 1e-3) J.curl = 0;
    this.joyLast = { t, lift: st.lift, curl: st.curl };
    // tirée (lever) : le haut va vers le conducteur (−x) ; à gauche (caver) : le haut va vers −z
    this.joy.rotation.set(-J.curl * JOY_TILT, 0, J.lift * JOY_TILT);
    const H = this.rHand;
    if (!H) return;
    this.joy.updateMatrix();
    const hand = H.local.clone().applyMatrix4(this.joy.matrix);
    H.hand.position.copy(hand);
    const v = hand.clone().sub(H.el), len = v.length();
    H.fore.position.copy(H.el).add(hand).multiplyScalar(0.5);
    H.fore.quaternion.setFromUnitVectors(H.d0, v.normalize()).multiply(H.q0);
    H.fore.scale.z = (len + 0.045) / (H.len0 + 0.045);
  }

  // ---------------------------------------------------------- mise en évidence (vue 3D des pièces)
  highlight(id) {
    // petite pièce (HALO) : liseré lumineux autour de sa silhouette, en plus de la teinte (faces arrière d'une copie gonflée)
    for (const h of this.halos || []) { h.parent.remove(h); }
    this.halos = [];
    if (HALO.has(id)) {
      this.haloMat = this.haloMat || new THREE.MeshBasicMaterial({ color: 0x7fd0ff, side: THREE.BackSide });
      for (const m of this.parts[id] || []) {
        const g = m.geometry;
        if (!g.boundingBox) g.computeBoundingBox();
        const sz = g.boundingBox.getSize(new THREE.Vector3()), w = 0.012;
        const h = new THREE.Mesh(g, this.haloMat);
        h.scale.set((sz.x + 2 * w) / sz.x, (sz.y + 2 * w) / sz.y, (sz.z + 2 * w) / sz.z);
        h.raycast = () => {}; h.castShadow = false; h.userData.halo = true;
        m.add(h); this.halos.push(h);
      }
    }
    for (const [pid, list] of Object.entries(this.parts)) for (const m of list) {
      const mt = m.material;
      if (!mt || !mt.emissive) continue;
      if (mt.userData.base === undefined) mt.userData.base = mt.emissive.getHex();
      const on = id && id !== 'chargeur' && pid === id;
      mt.emissive.setHex(on ? 0x2b7fd0 : mt.userData.base);
      mt.emissiveIntensity = on ? 0.6 : 1;
    }
  }
  bounds(id) {
    const box = new THREE.Box3();
    const list = id === 'chargeur' ? [this.root] : (this.parts[id] || []);
    list.forEach((m) => box.expandByObject(m));
    return box;
  }
  partCenter(id) { const b = this.bounds(id); return b.isEmpty() ? new THREE.Vector3(0, 1.8, 0) : b.getCenter(new THREE.Vector3()); }
  partSize(id) { const b = this.bounds(id); return b.isEmpty() ? 6 : b.getSize(new THREE.Vector3()).length(); }
}

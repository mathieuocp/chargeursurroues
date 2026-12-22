// Section 3, Prévention : lecteur des films de démonstration (comme la page Prévention du chariot élévateur).
// Page : cartes des films en haut, le film (cour du simulateur, vrai modèle, vraie physique), la légende (étape du
// film et phrase en cours), puis le lecteur : une seule ligne du temps (barre rouge « Situation dangereuse », points
// rouges des moments clés, barre verte « Méthode sécuritaire », libellés au-dessus), boutons Revoir, Précédent,
// Lecture / Pause, Suivant, et le temps.
// Données des films : src/films.js. Le film est dessiné par le moteur 3D de l'application dans un coin de l'image,
// puis copié dans le cadre de la page (comme l'accueil 3D, src/home3d.js).
import * as THREE from 'three';
import { FILMS, FILM_VOICE, filmOpenVoice, retenirVoice, filmSource, LINE, wireHeight, LOCKOUT } from './films.js';
import { buildLot } from './film-lieux.js';
import { Walker } from './sim-site.js';
import { ILLUS } from './illustrations.js';
import { Personnage, DIM } from './personnage.js';

const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const H = 1 / 120;
// demande 283 (comme le chariot) : après la phrase d'un arrêt sur image, la scène repart 1 s plus tard s'il y a un gros
// plan (le temps de le voir), sinon 0,6 s ; fondu entre deux plans : 0,9 s
export const STOP_TAIL = 1.0, STOP_TAIL_WIDE = 0.6, FADE = 0.9;
const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s) % 60).padStart(2, '0')}`;
const nf0 = (n) => n.toLocaleString('fr-CA', { maximumFractionDigits: 1 });
// arc électrique : durée (s) et brèves coupures (vacillement)
const ARC_DUR = 2.0, ARC_GAPS = [[0.5, 0.6], [1.1, 1.18], [1.6, 1.66]];
const nf = (n) => n.toLocaleString('fr-CA', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const BADGE = { bad: 'Situation dangereuse', key: 'Les moments clés', good: 'Méthode sécuritaire', ret: 'À retenir' };
const SVG = {
  replay: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M4 4v5h5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5v14M19 5 9 12l10 7z" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
  next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 5v14M5 5l10 7-10 7z" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
  play: '<svg class="pv-i-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>',
  pause: '<svg class="pv-i-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>',
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 5 5 9-10" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};

// ---------------------------------------------------------------- travailleur qui descend du chargeur (film 4, bonne version)
// Personnage commun (src/personnage.js), posé par cinématique inverse : chaque pied vers un point d'appui (siège et
// pédales, plancher, marches, sol), chaque main vers une main courante. Sur la machine, il est dans le repère du
// châssis arrière (x vers l'avant, z vers la droite ; il suit la machine) ; au sol, dans le repère de la cour.
const LEG1 = DIM.cuisse, LEG2 = DIM.tibia, HIP = DIM.hanche, ANK = DIM.hanche - DIM.cuisse - DIM.tibia;
class Operator {
  constructor(app) {
    this.app = app;
    this.fig = new Personnage({ role: 'operateur' });
    this.g = this.fig.g; this.g.visible = false;
    this.hand = [null, null];
  }
  show(on) {
    const m = this.app.machine;
    this.g.visible = on;
    if (m.driver) m.driver.visible = !on;
    if (!on && this.g.parent) this.g.parent.remove(this.g);
    this.hand = [null, null];
  }
  frame(world) {
    const p = world ? this.app.drive.yard.g : this.app.machine.rear;
    if (this.g.parent !== p) p.add(this.g);
  }
  // point du parent → repère du personnage (rotation autour de y seulement)
  local(p) {
    const g = this.g, h = g.rotation.y, dx = p[0] - g.position.x, dy = p[1] - g.position.y, dz = p[2] - g.position.z;
    const c = Math.cos(h), s = Math.sin(h);
    return [dx * c - dz * s, dy, dx * s + dz * c];
  }
  // jambe i (0 = droite, côté −x du personnage) : cheville vers le point a (repère du personnage)
  leg(i, a) {
    const F = this.fig, dy = HIP - a[1], dz = a[2];
    const d = Math.min(LEG1 + LEG2 - 1e-4, Math.max(0.25, Math.hypot(dy, dz)));
    const phi = Math.atan2(dz, dy);
    const al = Math.acos(Math.min(1, Math.max(-1, (LEG1 * LEG1 + d * d - LEG2 * LEG2) / (2 * LEG1 * d))));
    const be = Math.acos(Math.min(1, Math.max(-1, (LEG1 * LEG1 + LEG2 * LEG2 - d * d) / (2 * LEG1 * LEG2))));
    F.legs[i].rotation.set(-(phi + al), 0, 0);
    F.knees[i].rotation.set(Math.PI - be, 0, 0);
  }
  // pose : pos (pieds, repère du parent), h (cap), feet [droit, gauche] (semelles, repère du parent),
  // hands [droite, gauche] (points du parent, ou null : bras le long du corps), smooth (lissage des mains, 0 à 1)
  set({ world = false, pos, h, feet, hands = [null, null], smooth = 1 }) {
    this.frame(world);
    const g = this.g, F = this.fig;
    g.position.set(...pos); g.rotation.set(0, h, 0); g.quaternion.setFromEuler(g.rotation);
    F.repos();
    feet.forEach((f, i) => { const a = this.local([f[0], f[1] + ANK, f[2]]); a[2] -= 0.0; this.leg(i, a); });
    hands.forEach((t, i) => {
      if (!t) { this.hand[i] = null; return; }
      const prev = this.hand[i], k = prev ? smooth : 1;
      const p = prev ? prev.map((v, j) => v + (t[j] - v) * k) : t.slice();
      this.hand[i] = p;
      const l = this.local(p);
      F.atteindre(i, new THREE.Vector3(...l));
    });
  }
  // marche au sol (repère de la cour)
  walk(x, z, h, phase) {
    this.frame(true);
    const g = this.g, F = this.fig;
    F.repos(); this.hand = [null, null];
    g.position.set(x, 0, z); g.rotation.set(0, h, 0);
    F.marche(phase, Math.min(1, Math.abs(Math.sin(phase)) * 3));
  }
}

export class Prevention {
  static FILMS = FILMS;   // tests et captures (tools/films-captures.js, tests/films.js)
  constructor(app) {
    this.app = app;
    this.idx = 0;
    this.active = false;
    this.paused = true;
    this.seen = app.store.get('films', {}) || {};
    this.buildPage();
  }

  // ------------------------------------------------------------- page
  buildPage() {
    const strip = $('#pv-strip');
    strip.innerHTML = FILMS.map((f, i) => `<button type="button" class="pv-card" data-film="${i}" aria-label="Film ${i + 1} : ${esc(f.title)}. Risque : ${esc(f.risk)}. ${esc(filmSource(f))}">
      <span class="pv-pic" aria-hidden="true">${ILLUS[f.ill] ? ILLUS[f.ill]() : ''}</span>
      <span class="pv-word"><b>${i + 1}</b> ${esc(f.title)}</span><span class="pv-risk">Risque : ${esc(f.risk)}</span>
      <i class="pv-seen" aria-hidden="true">${SVG.check}</i></button>`).join('')
      // tuile Quiz au bout des cartes (comme le pont roulant et le camion-grue)
      + `<button type="button" class="pv-card pv-quiz" title="Quiz de prévention"><span class="pv-ico" aria-hidden="true"><svg class="sec-ico big"><use href="#ic-quiz"/></svg></span><span class="pv-word">Quiz</span></button>`;
    strip.querySelector('.pv-quiz').addEventListener('click', () => { this.app.narrator.stop(); this.close(); this.app.startQuiz('demo', 'demo'); });
    strip.querySelectorAll('[data-film]').forEach((b) => b.addEventListener('click', () => { this.app.narrator.stop(); this.load(+b.dataset.film); this.play(); }));
    $('#pv-tl').innerHTML = `<span class="pv-trans">
        <button type="button" class="pv-btn" data-pv="replay" title="Revoir le film depuis le début" aria-label="Revoir depuis le début">${SVG.replay}</button>
        <button type="button" class="pv-btn" data-pv="prev" title="Étape précédente" aria-label="Étape précédente">${SVG.prev}</button>
        <button type="button" class="pv-btn pv-play" data-pv="play" title="Lecture ou pause (barre d'espacement)" aria-label="Lecture ou pause">${SVG.play}${SVG.pause}</button>
        <button type="button" class="pv-btn" data-pv="next" title="Étape suivante" aria-label="Étape suivante">${SVG.next}</button></span>
      <div class="pv-track" id="pv-track"></div><span class="pv-time" id="pv-time">0:00 / 0:00</span>`;
    $('#pv-tl').addEventListener('click', (e) => {
      const b = e.target.closest('[data-pv]'); if (!b) return;
      const a = b.dataset.pv;
      if (a === 'play') { if (this.ended) this.restart(); else this.setPaused(!this.paused); }
      else if (a === 'replay') this.restart();
      else if (a === 'prev') this.stepTo(-1);
      else if (a === 'next') this.stepTo(1);
      b.blur();
    });
    $('#pv-go').addEventListener('click', () => this.play());
    $('#pv-end').addEventListener('click', (e) => {
      const b = e.target.closest('[data-pe]'); if (!b) return;
      const a = b.dataset.pe;
      if (a === 'again') this.restart();
      else if (a === 'next') { this.load(this.idx + 1); this.play(); }
      else if (a === 'quiz') { this.close(); this.app.startQuiz('demo', 'demo'); }
    });
    // la ligne du temps : un clic place le film à cet endroit
    $('#pv-track').addEventListener('pointerdown', (e) => {
      const seg = e.target.closest('.pv-seg'); if (!seg || !this.times) return;
      const r = seg.getBoundingClientRect(), k = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
      const run = +seg.dataset.run;
      this.app.narrator.stop();
      this.seek(this.times.starts[run] + k * this.times.durs[run]);
    });
    addEventListener('keydown', (e) => {
      if (!this.active || /INPUT|TEXTAREA|SELECT/.test((e.target && e.target.tagName) || '')) return;
      if (e.code === 'Space' && !(e.target && e.target.closest && e.target.closest('button'))) { e.preventDefault(); if (this.ended) this.restart(); else this.setPaused(!this.paused); }
    });
    this.syncStrip();
  }
  syncStrip() {
    $$('#pv-strip [data-film]').forEach((b) => { const f = FILMS[+b.dataset.film]; b.classList.toggle('on', +b.dataset.film === this.idx); b.classList.toggle('read', !!this.seen[f.id]); });
  }
  allSeen() { return FILMS.every((f) => this.seen[f.id]); }

  // ------------------------------------------------------------- scène 3D
  setupScene() {
    if (this.ready) return;
    const app = this.app, d = app.drive;
    this.cam = new THREE.PerspectiveCamera(42, 16 / 9, 0.1, 200);
    // ligne électrique (film 3) : deux poteaux de bois, une traverse, trois fils qui pendent un peu
    const g = this.line = new THREE.Group(); d.yard.g.add(g); g.visible = false;
    const wood = new THREE.MeshStandardMaterial({ color: 0x6b4f36, roughness: 0.9 }), steel = new THREE.MeshStandardMaterial({ color: 0x8c939a, roughness: 0.5, metalness: 0.4 });
    const wireM = new THREE.MeshStandardMaterial({ color: 0x23272b, roughness: 0.5 }), ins = new THREE.MeshStandardMaterial({ color: 0x5e8a6a, roughness: 0.4 });
    for (const z of [LINE.z0, LINE.z1]) {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, LINE.top + 0.4, 12), wood); p.position.set(LINE.x, (LINE.top + 0.4) / 2, z); p.castShadow = true; g.add(p);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.12, 0.12), steel); arm.position.set(LINE.x, LINE.top - 0.05, z); g.add(arm);
      for (const dx of LINE.wires) { const i = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.22, 10), ins); i.position.set(LINE.x + dx, LINE.top + 0.06, z); g.add(i); }
    }
    for (const dx of LINE.wires) {
      const pts = []; for (let k = 0; k <= 24; k++) { const z = LINE.z0 - 6 + (LINE.z1 - LINE.z0 + 12) * k / 24; pts.push(new THREE.Vector3(LINE.x + dx, wireHeight(Math.max(LINE.z0, Math.min(LINE.z1, z))), z)); }
      const w = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, 0.025, 6), wireM); g.add(w);
    }
    // distance minimale d'approche (LINE.min, 3 m) : enveloppe en transparence autour des trois fils (tout point à moins
    // de 3 m d'un fil) ; coupe en « stade » (rectangle entre les fils extérieurs, demi-cercles de 3 m), le long des fils.
    // Son bord du bas est tracé : c'est la limite que le godet ne doit pas franchir.
    {
      const R = LINE.min, half = (LINE.wires[LINE.wires.length - 1] - LINE.wires[0]) / 2, cx = LINE.x + (LINE.wires[0] + LINE.wires[LINE.wires.length - 1]) / 2;
      const ring = []; const NA = 16;
      for (let k = 0; k <= NA; k++) { const a = -Math.PI / 2 + Math.PI * k / NA; ring.push([half + R * Math.cos(a), R * Math.sin(a)]); }
      for (let k = 0; k <= NA; k++) { const a = Math.PI / 2 + Math.PI * k / NA; ring.push([-half + R * Math.cos(a), R * Math.sin(a)]); }
      const NZ = 40, za = LINE.z0 - 6, zb = LINE.z1 + 6, pos = [], idx = [], bottom = [];
      for (let j = 0; j <= NZ; j++) {
        const z = za + (zb - za) * j / NZ, y0 = wireHeight(Math.max(LINE.z0, Math.min(LINE.z1, z)));
        for (const [dx, dy] of ring) pos.push(cx + dx, y0 + dy, z);
        bottom.push(new THREE.Vector3(cx, y0 - R, z));
      }
      const n = ring.length;
      for (let j = 0; j < NZ; j++) for (let k = 0; k < n - 1; k++) { const a = j * n + k, b = a + n; idx.push(a, b, a + 1, a + 1, b, b + 1); }
      const zg = new THREE.BufferGeometry(); zg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); zg.setIndex(idx);
      // une seule épaisseur, vue de l'extérieur (les faces regardent vers l'intérieur : BackSide)
      this.zone = new THREE.Mesh(zg, new THREE.MeshBasicMaterial({ color: 0xff6a3d, transparent: true, opacity: 0.07, depthWrite: false, side: THREE.BackSide }));
      this.zone.renderOrder = 4; g.add(this.zone);
      // contour de la zone tous les 3,5 m (coupes en travers des fils)
      const ringM = new THREE.LineBasicMaterial({ color: 0xff6a3d, transparent: true, opacity: 0.45 });
      for (let z = LINE.z0 + 1; z < LINE.z1; z += 3.5) {
        const y0 = wireHeight(z), pts = ring.map(([dx, dy]) => new THREE.Vector3(cx + dx, y0 + dy, z));
        g.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), ringM));
      }
      this.zoneEdge = new THREE.Line(new THREE.BufferGeometry().setFromPoints(bottom), new THREE.LineDashedMaterial({ color: 0xff6a3d, dashSize: 0.5, gapSize: 0.3, transparent: true, opacity: 0.9 }));
      this.zoneEdge.computeLineDistances(); g.add(this.zoneEdge);
    }
    // arc électrique : éclair bleu-blanc du point du fil le plus proche au point du godet le plus proche (tube refait
    // 20 fois par seconde), lueurs aux deux bouts, lumière qui flashe
    const arc = this.arc = new THREE.Group(); arc.visible = false; d.yard.g.add(arc);
    this.boltCore = new THREE.MeshBasicMaterial({ color: 0xf2f8ff, toneMapped: false });
    this.boltGlow = new THREE.MeshBasicMaterial({ color: 0x6fb8ff, transparent: true, opacity: 0.5, depthWrite: false, toneMapped: false });
    this.bolt = []; this.boltKey = null;
    this.arcCore = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 8), new THREE.MeshBasicMaterial({ color: 0xe6f3ff, toneMapped: false }));
    this.arcGlow = new THREE.Mesh(new THREE.SphereGeometry(0.09, 14, 10), new THREE.MeshBasicMaterial({ color: 0x5aaeff, transparent: true, opacity: 0.45, depthWrite: false }));
    this.arcGlow2 = this.arcGlow.clone();
    this.arcLight = new THREE.PointLight(0xa8d8ff, 0, 14);
    arc.add(this.arcCore, this.arcGlow, this.arcGlow2, this.arcLight);
    // distance entre le godet et la ligne : trait (rouge sous 3 m, vert au-delà)
    const lg = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]);
    this.gapLine = new THREE.Line(lg, new THREE.LineDashedMaterial({ color: 0xda3a42, dashSize: 0.18, gapSize: 0.12, depthTest: false }));
    this.gapLine.renderOrder = 5; this.gapLine.visible = false; d.yard.g.add(this.gapLine);
    // film 4 : travailleur qui descend ; porte de la cabine sur charnière (montant arrière gauche)
    this.op = new Operator(app);
    this.door = this.doorHinge(app.machine);
    // morceaux qui tombent (huile qui s'échappe du boyau, film 4)
    this.debris = []; this.debGeo = new THREE.DodecahedronGeometry(0.09, 0); this.debMat = new THREE.MeshStandardMaterial({ color: 0x7a6f5f, roughness: 1 });
    this.oilGeo = new THREE.SphereGeometry(0.03, 8, 6); this.oilMat = new THREE.MeshStandardMaterial({ color: 0x3b2a12, roughness: 0.2, metalness: 0.1 });
    // film 1 : stationnement enneigé d'un commerce (src/film-lieux.js) et préposé aux paniers (sans casque)
    this.lotSet = buildLot(d.yard.g);
    {
      const w = this.lotW = new Walker(this.lotSet.g, [[0, 0]]);
      this.lotSet.g.remove(w.g);
      w.fig = new Personnage({ role: 'pieton', casque: false }); w.g = w.fig.g; w.legs = w.fig.legs; w.arms = w.fig.arms;
      this.lotSet.g.add(w.g); w.sync();
    }
    // film 4 : point de coupure cadenassé (boîtier, cadenas, étiquette rouge), sur le flanc gauche du contrepoids
    {
      const g = this.lock = new THREE.Group(); g.visible = false; app.machine.rear.add(g);
      g.position.set(...LOCKOUT);
      const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: o.r ?? 0.6, metalness: o.m ?? 0 });
      const add = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); g.add(o); return o; };
      add(new THREE.BoxGeometry(0.24, 0.26, 0.05), M(0xf2c200), 0, 0, -0.02);
      add(new THREE.BoxGeometry(0.06, 0.12, 0.03), M(0x2a2d31), 0, 0.03, -0.055);
      add(new THREE.BoxGeometry(0.1, 0.09, 0.04), M(0xd22630), 0, -0.1, -0.06);
      const sh = add(new THREE.TorusGeometry(0.03, 0.008, 6, 12, Math.PI), M(0xc0c5ca, { r: 0.3, m: 0.8 }), 0, -0.055, -0.06); void sh;
      add(new THREE.BoxGeometry(0.08, 0.13, 0.005), M(0xd22630), 0.02, -0.21, -0.07);
      add(new THREE.BoxGeometry(0.06, 0.03, 0.006), M(0xffffff), 0.02, -0.19, -0.074);
    }
    this.ray = new THREE.Raycaster();
    this.ready = true;
  }
  // lieu du film (film 1) : quand il est visible, le décor de la cour est caché (le simulateur n'est pas touché)
  setLot(on) {
    const L = this.lotSet, Y = this.app.drive.yard; if (!L) return;
    if (on && !L.g.visible) {
      this.hidden = Y.g.children.filter((o) => o !== L.g && o !== this.arc && o !== this.gapLine && o !== this.line && o.visible);
      this.hidden.forEach((o) => { o.visible = false; });
    } else if (!on && L.g.visible) { (this.hidden || []).forEach((o) => { o.visible = true; }); this.hidden = null; }
    L.g.visible = on;
  }
  // porte gauche de la cabine (vitre et poignée) : pivot sur le montant arrière, ouverture vers l'extérieur
  doorHinge(m) {
    let glass = null, handle = null;
    m.rear.traverse((o) => {
      if (!o.isMesh || !o.geometry || !o.geometry.parameters) return;
      const P = o.geometry.parameters, q = o.position;
      if (Math.abs(q.x + 0.82) < 0.01 && Math.abs(q.z + 0.7) < 0.01 && Math.abs(q.y - 2.47) < 0.01 && P.depth < 0.05) glass = o;
      if (Math.abs(q.x + 0.55) < 0.01 && Math.abs(q.z + 0.73) < 0.01 && Math.abs(q.y - 2.4) < 0.01) handle = o;
    });
    if (!glass) return null;
    const piv = new THREE.Group(); piv.position.set(-1.5, 2.47, -0.7); glass.parent.add(piv);
    for (const o of [glass, handle]) if (o) { o.parent.remove(o); o.position.sub(piv.position); piv.add(o); }
    return piv;
  }
  setDoor(a) { if (this.door) this.door.rotation.y = a; }
  clearDebris() { const sc = this.app.drive.yard.g; for (const g of this.debris || []) sc.remove(g); this.debris = []; this.seed = 7; }
  rnd() { this.seed = (this.seed * 16807) % 2147483647; return this.seed / 2147483647; }
  // hauteur où se pose un morceau en (x, z) : toit ou capot du camion, matériau de la benne, sol
  restHeight(x, z) {
    const T = this.app.drive.yard.truck;
    if (T.bed.contains(x, z)) return { y: 1.4 + T.load.scale.y, bed: true };
    T.g.updateMatrixWorld(true);
    this.ray.set(new THREE.Vector3(x, 8, z), new THREE.Vector3(0, -1, 0));
    const hit = this.ray.intersectObject(T.g, true)[0];
    return hit ? { y: hit.point.y, roof: hit.point.y > 2.2 } : { y: 0 };
  }
  // morceau de gravier lâché en p (monde), vitesse v
  dropChunk(p, v, kind) {
    const oil = kind === 'oil', g = new THREE.Mesh(oil ? this.oilGeo : this.debGeo, oil ? this.oilMat : this.debMat);
    g.position.set(...p); g.scale.setScalar(0.7 + this.rnd() * 0.9); g.castShadow = !oil;
    const t = Math.max(0.1, Math.sqrt(Math.max(0, 2 * p[1] / 9.81)));
    g.userData = { v: v.slice(), rest: this.restHeight(p[0] + v[0] * t, p[2] + v[2] * t) };
    this.app.drive.yard.g.add(g); this.debris.push(g);
  }
  debrisStep(h) {
    const ctx = this.ctx, S = ctx.S;
    // jet du godet qui se vide dans la benne
    if (S.pouring > 0.05 && S.pourAt && this.film.debris) {
      this.pourAcc = (this.pourAcc || 0) + h * Math.min(40, S.pouring * 14);
      const a = S.psi + S.gamma, [du, dy] = S.pourDir || [0, -1];
      while (this.pourAcc >= 1) {
        this.pourAcc -= 1;
        const w = (this.rnd() - 0.5) * 2.3, sp = 0.5 + this.rnd() * 0.6, [x, y, z] = S.pourAt;
        this.dropChunk([x + Math.sin(a) * w, y, z + Math.cos(a) * w], [Math.cos(a) * Math.max(0, du) * sp * 0.4, Math.min(0, dy * sp), -Math.sin(a) * Math.max(0, du) * sp * 0.4]);
        // versé dans la benne (la simulation l'a compté dans la benne) : il se pose sur le matériau de la benne
        if (S.pourInto === 'truck') this.debris[this.debris.length - 1].userData.rest = { y: 1.4 + this.app.drive.yard.truck.load.scale.y, bed: true };
      }
    }
    for (let i = this.debris.length - 1; i >= 0; i--) {
      const g = this.debris[i], u = g.userData;
      if (u.done) continue;
      u.v[1] -= 9.81 * h;
      g.position.x += u.v[0] * h; g.position.y += u.v[1] * h; g.position.z += u.v[2] * h;
      if (g.position.y <= u.rest.y + 0.05) {
        g.position.y = u.rest.y + 0.05; u.done = true;
        if (u.rest.roof) ctx.state.roofHits = (ctx.state.roofHits || 0) + 1;
        if (u.rest.bed) { this.app.drive.yard.g.remove(g); this.debris.splice(i, 1); }
      }
    }
  }
  // scène du simulateur pour le film ; à la sortie, la scène de l'accueil revient (comme Drive.exit)
  enterScene() {
    const app = this.app, d = app.drive, m = app.machine;
    this.setupScene();
    m.showcase = false; m.inPlace = 0;
    for (const w of m.wheels) w.userData.prev = null;
    app.site.visible = false; d.yard.g.visible = true;
    if (d.blind) d.blind.mesh.visible = false;
    m.root.rotation.order = 'YXZ';
  }
  leaveScene() {
    const app = this.app, d = app.drive, m = app.machine;
    if (!this.ready) return;
    this.line.visible = false; this.arc.visible = false; this.gapLine.visible = false;
    this.setLot(false); this.lotSet.zone.visible = false; this.plowOn = false; this.lock.visible = false; this.reachPts = null;
    this.op.show(false); this.setDoor(0); this.clearDebris();
    const W = d.yard.walker; W.g.quaternion.identity(); W.g.visible = true; W.reset();
    d.yard.g.visible = false; app.site.visible = true;
    d.sim.reset(); d.yard.reset();
    m.showcase = true; m.inPlace = 0;
    m.root.position.set(0, 0, 0); m.root.rotation.set(0, 0, 0); m.setFill(0);
    if (m.driverHead) { m.driverHead.visible = true; m.driverHead.rotation.y = Math.PI / 2; }
    if (m.driverTorso) m.driverTorso.rotation.y = Math.PI / 2;
    this.fadeT = 0; this.vKey = null;
    d.sunFollow(false);
    m.update({ lift: 0.08, curl: 0.25, steer: 0 }, 0);
  }

  // ------------------------------------------------------------- ouvrir, fermer la page
  open() {
    this.app.ensure3D();
    this.active = true;
    this.enterScene();
    this.load(this.pick ?? FILMS.findIndex((f) => !this.seen[f.id]) ?? 0);
    this.pick = null;
  }
  close() {
    if (!this.active) return;
    this.active = false;
    this.paused = true;
    this.hold = null;
    this.app.narrator.stop();
    this.leaveScene();
  }

  // contexte passé aux films (src/films.js)
  makeCtx() {
    const d = this.app.drive, S = d.sim, W = this.film && this.film.lot ? this.lotW : d.yard.walker, self = this;
    return {
      S, Y: d.yard, W, state: {}, time: 0,
      jump: (id) => this.jump(id),
      horn: (t) => { this.hornUntil = this.runTime + t; },
      alarm: (t) => { this.alarmUntil = this.runTime + t; },   // essai de l'alarme de recul, machine arrêtée
      person(on, x, z) {
        W.g.visible = on; W.g.quaternion.identity(); self.fall = null;
        if (on) { W.x = x; W.z = z; W.h = 0; W.phase = 0; W.sync(); }
      },
      powerLine(on) { if (self.line) self.line.visible = on; self.arcAt = null; },
      lot(on) { self.setLot(on); },                  // stationnement enneigé (film 1)
      zone(on) { self.lotSet.zone.visible = on; },   // balises de la zone de déneigement (film 1, bonne version)
      // neige poussée devant le godet (film 1)
      plow(on) { self.plowOn = on; const b = self.lotSet.blob; b.visible = on; b.scale.set(0.3, 0.15, 0.3); b.position.set(0, -1, 0); self.plowLen = 0; },
      driver(on) { const m = self.app.machine; if (m.driver) m.driver.visible = on; },   // personne aux commandes
      padlock(on) { self.lock.visible = on; },       // cadenas au point de coupure (film 4)
      // mains de la personne vers des points du monde (fonctions du contexte), ou null
      reach(pts) { self.reachPts = pts; self.wiggle = 0; },
      reachWiggle(a) { self.wiggle = a; },
      // la personne est écrasée sur place (film 4) : elle plie dans le sens dir (monde), au plus de maxAng
      crush(dir, maxAng) {
        if (this.state.frozen) return;
        this.state.frozen = true;
        self.knock([dir[0] * 0.3, dir[1] * 0.3], maxAng); self.fall.slide = 0.15;
        self.jump('impact');
      },
      // tête de l'opérateur assis : 0 = regarde devant ; + = tournée vers la gauche et l'arrière (rad)
      look(a) { self.headTurn = a; },
      // point du visage de l'opérateur assis (monde), pour les gros plans
      headPos() { const h = self.app.machine.driverHead; if (!h) return [S.jx, S.y + 2.8, S.jz]; h.updateMatrixWorld(true); const v = new THREE.Vector3(); h.getWorldPosition(v); return [v.x, v.y + 0.12, v.z]; },
      // camion : avance de off mètres sur son chemin de sortie (film de la ligne électrique)
      truckAt(off) { d.yard.setTruckOffset(off); },
      op: this.op,                                   // travailleur qui descend (film 4)
      door: (a) => this.setDoor(a),
      chunk: (p, v, kind) => this.dropChunk(p, v, kind),   // morceau qui tombe ; kind 'oil' : goutte d'huile (film 4)
      rnd: () => this.rnd(),
      contact(p) { if (self.arcAt) return; self.arcAt = p; self.arcT0 = self.runTime; this.state.frozen = true; S.v = 0; if (!self.silent) self.zap(); self.jump('contact'); },
      // la personne est heurtée par la machine : elle part et tombe dans le sens de la vitesse du point qui la touche
      // contact : point de la machine qui touche (x, z) et normale n (de la machine vers la personne)
      // room(dir) : place libre (m) devant la personne dans le sens de la chute ; elle bute contre ce qui l'arrête
      strike(x, z, n, room) {
        if (this.state.frozen) return;
        this.state.frozen = true;
        const dx = x - S.jx, dz = z - S.jz, c = Math.cos(S.psi), s = Math.sin(S.psi);
        self.knock(self.bodyVel(x, z, dx * c - dz * s > 0), undefined, n);
        const F = self.fall;
        if (F && room) {
          const d = room(F.dir);
          if (d < 1.9) { F.slide = 0; F.max = Math.min(F.max, Math.asin(Math.min(1, Math.max(0.1, (d - 0.2) / 1.5)))); }
        }
        self.jump('impact');
      },
    };
  }

  // vitesse (m/s, monde) du point de la machine situé en (x, z) : châssis avant (front) ou arrière
  bodyVel(x, z, front) {
    const S = this.app.drive.sim, P = this.prevPose;
    if (!P) return [0, 0];
    const a1 = S.psi + (front ? S.gamma : 0), a0 = P.psi + (front ? P.gamma : 0);
    // coordonnées du point dans le repère du châssis, aujourd'hui ; position du même point au pas précédent
    const dx = x - S.jx, dz = z - S.jz, c = Math.cos(a1), s = Math.sin(a1), u = dx * c - dz * s, w = dx * s + dz * c;
    const c0 = Math.cos(a0), s0 = Math.sin(a0), x0 = P.jx + u * c0 + w * s0, z0 = P.jz - u * s0 + w * c0;
    return [(x - x0) / H, (z - z0) / H];
  }
  // personne poussée : elle part et tombe dans le sens de la vitesse reçue (max : angle final)
  // n : normale du contact (de la machine vers la personne). La poussée suit la normale (le frottement est négligé) :
  // vitesse du point qui frappe, projetée sur la normale.
  knock(v, maxAng = Math.PI / 2 - 0.05, n = null) {
    if (n) { const vn = Math.max(0.3, v[0] * n[0] + v[1] * n[1]); v = [n[0] * vn, n[1] * vn]; }
    const sp = Math.hypot(v[0], v[1]);
    const dir = sp > 1e-4 ? [v[0] / sp, v[1] / sp] : [0, 0];
    this.fall = { dir, ang: 0, w: Math.max(0.6, sp * 0.9), slide: sp, max: maxAng };
  }

  // ------------------------------------------------------------- film : chargement, passages
  load(i) {
    this.idx = Math.max(0, Math.min(FILMS.length - 1, i));
    this.film = FILMS[this.idx];
    const f = this.film, bad = f.phases.findIndex((p) => p.kind === 'bad'), good = f.phases.findIndex((p) => p.kind === 'good');
    this.runs = [{ ph: bad, kind: 'bad' }];
    if (f.replay) this.runs.push({ ph: bad, kind: 'replay' });
    this.runs.push({ ph: good, kind: 'good' });
    this.ended = false; this.retenir = false; this.hold = null; this.paused = true; this.armed = true;
    this.times = this.measure();
    this.startRun(0, true);
    this.syncStrip();
    $('#pv-end').classList.add('hidden');
    $('#pv-go').classList.remove('hidden');
    $('#pv-title').textContent = `${this.idx + 1}. ${f.title}`;
    $('#pv-risk').innerHTML = `Risque : <b>${esc(f.risk)}</b>`;
    $('#pv-src').textContent = filmSource(f);
    this.caption = { badge: 'bad', text: f.phases[bad].segments[0].cap };
    this.buildTrack();
    this.syncSide();
    this.syncBar(true);
    this.camSnap = true;
    if (this.app.settings.narrSlides) this.app.narrator.prepare(this.voices());
  }
  voices() {
    const f = this.film;
    return [filmOpenVoice(f, this.idx), ...Object.values(FILM_VOICE), ...f.stops.map((s) => s.say), retenirVoice(f), ...f.phases.find((p) => p.kind === 'good').segments.map((s) => s.cap).filter(Boolean)];
  }
  stopsIn(run) { return run.kind === 'replay' || (run.kind === 'bad' && !this.film.replay); }

  // durée de chaque passage (simulation muette) et instants des moments clés
  measure() {
    const durs = [], marks = [];
    this.runs.forEach((run, r) => {
      this.startRun(r, true);
      let n = 0;
      while (!this.runDone && n++ < 120 * 60) this.simStep();
      durs.push(this.runTime - this.t0);
      marks.push(this.stopsIn(run) ? this.stopTimes.map((t) => t - this.t0) : []);
    });
    const starts = []; let t = 0;
    durs.forEach((d) => { starts.push(t); t += d; });
    return { durs, marks, starts, total: t };
  }

  startRun(r, silent = false) {
    this.silent = silent;
    this.r = r;
    const run = this.runs[r], ph = this.film.phases[run.ph];
    this.phase = ph; this.kind = run.kind;
    this.ctx = this.makeCtx();
    this.fall = null; this.arcAt = null; this.headTurn = 0; this.curStop = null; this.runSnap = true;
    this.op.show(false); this.setDoor(0); this.clearDebris(); this.pourAcc = 0;
    ph.setup(this.ctx);
    this.prevPose = null;
    this.segIdx = 0;
    // reprise : l'ouverture est sautée, sauf si la scène en dépend (reprise.intro : temps compté depuis l'ouverture)
    if (run.kind === 'replay' && !(this.film.reprise && this.film.reprise.intro)) while (ph.segments[this.segIdx] && ph.segments[this.segIdx].intro) this.segIdx++;
    this.runTime = 0; this.segT = 0; this.runDone = false; this.hornUntil = -1; this.alarmUntil = -1;
    this.stopIdx = 0; this.stopTimes = []; this.stopsSeen = 0;
    this.hold = null; this.mark = null;
    this.startSeg();
    this.camSnap = true;
    // reprise (demande 213) : seulement la fenêtre utile ; la scène avance sans image jusqu'à 0,4 s avant « de »
    this.t0 = 0; this.tEnd = Infinity;
    const W = this.film.reprise;
    if (run.kind === 'replay' && W) {
      const was = this.silent; this.silent = true;
      let n = 0;
      while (this.runTime < Math.max(0, W.de - 0.4) && !this.runDone && n++ < 120 * 60) this.simStep();
      this.silent = was; this.runDone = false;
      this.t0 = this.runTime; this.tEnd = W.a;
      this.stopTimes = []; this.stopsSeen = 0; this.hold = null;
      if (!was) { const sg = this.seg(); if (sg) { this.camDef = sg.cam || this.phase.cam; if (sg.cap) this.caption = { badge: 'key', text: sg.cap }; } }
      this.camSnap = true;
    }
  }
  seg() { return this.phase.segments[this.segIdx]; }
  startSeg() {
    const sg = this.seg(); if (!sg) return;
    this.segT = 0; this.ctx.time = 0;
    if (sg.at) sg.at(this.ctx);
    this.camDef = sg.cam || this.phase.cam;
    this.camSnap = true;
    if (this.silent) return;
    if (sg.cap) this.caption = { badge: this.badge(), text: sg.cap };
    if (this.kind === 'good' && sg.cap) this.say(sg.cap);
    this.syncSide();
  }
  badge() { return this.retenir ? 'ret' : this.kind === 'good' ? 'good' : this.kind === 'replay' || (this.stopsIn(this.runs[this.r]) && this.stopsSeen) ? 'key' : 'bad'; }
  jump(id) {
    const i = this.phase.segments.findIndex((s) => s.id === id);
    if (i < 0 || i === this.segIdx) return;
    this.segIdx = i;
    this.startSeg();
  }
  segEnd() {
    const sg = this.seg(), next = this.phase.segments[this.segIdx + 1];
    const advance = () => { this.segIdx++; if (this.seg()) this.startSeg(); else this.endRun(); };
    if (!this.silent) {
      const spoken = (sg.intro && this.kind !== 'replay') || (this.kind === 'good' && sg.cap && (!next || next.cap));
      const read = sg.intro && this.kind === 'bad' ? Math.max(0, (filmOpenVoice(this.film, this.idx).length + 30) / 15 - sg.d) : (this.kind === 'good' && sg.cap ? Math.max(0, sg.cap.length / 15 - sg.d) : 0);
      if (spoken && (this.voiceBusy() || (!this.voiceOn() && read > 0))) { this.wait('voice', this.voiceOn() ? 0 : read, advance); return; }
    }
    advance();
  }
  endRun() {
    if (this.silent) { this.runDone = true; return; }
    const next = this.runs[this.r + 1];
    const go = () => {
      if (!next) { this.startRetenir(); return; }
      this.say(next.kind === 'replay' ? FILM_VOICE.toReplay : FILM_VOICE.toGood);
      this.startRun(this.r + 1);
      if (next.kind === 'replay') { this.caption = { badge: 'key', text: FILM_VOICE.toReplay }; this.syncSide(); if (!this.voiceOn()) this.wait('voice', 3, null); }
    };
    if (this.voiceBusy()) this.wait('voice', 0, go); else go();
  }
  startRetenir() {
    this.retenir = true;
    this.caption = { badge: 'ret', text: this.film.retenir };
    this.say(retenirVoice(this.film));
    this.syncSide();
    this.wait('voice', Math.max(3, this.film.retenir.length / 15), () => this.endFilm(), 1.2);
  }
  endFilm() {
    const f = this.film;
    this.ended = true; this.paused = true; this.hold = null; this.mark = null;
    this.seen[f.id] = true; this.app.store.set('films', this.seen);
    this.app.syncSteps();
    this.syncStrip();
    const last = this.idx >= FILMS.length - 1;
    // carte de fin : titre et « À retenir » à gauche, explications à droite (une colonne si le cadre est étroit)
    $('#pv-end').innerHTML = `<div class="pv-end-card"><div class="pv-end-main"><p class="pv-end-n">Film ${this.idx + 1} sur ${FILMS.length}</p><h3>${esc(f.title)}</h3>
      <p class="pv-end-ret">${esc(f.retenir)}</p>${filmSource(f) ? `<p class="pv-end-src">${esc(filmSource(f))}</p>` : ''}</div><div class="pv-end-more">${(f.lesson || []).map((t) => `<p>${esc(t)}</p>`).join('')}</div>
      <div class="pv-end-act"><button type="button" data-pe="again">${SVG.replay} Revoir</button>${this.allSeen() ? '<button type="button" data-pe="quiz">Quiz des films</button>' : ''}${last ? '' : `<button type="button" class="primary" data-pe="next">Film suivant ${SVG.next}</button>`}</div></div>`;
    $('#pv-end').classList.remove('hidden');
    this.fit();
    const act = $('#pv-end .pv-end-act'); if (act && act.scrollIntoView) act.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    this.syncBar(true);
  }

  // ------------------------------------------------------------- un pas de 1/120 s
  simStep() {
    const ctx = this.ctx, S = ctx.S, sg = this.seg();
    if (!sg) { this.endRun(); return; }
    const raw = typeof sg.in === 'function' ? sg.in(ctx) : sg.in || {};
    let inp = { throttle: 0, brake: 0, steer: 0, lift: 0, curl: 0, ...raw };
    if (ctx.state.frozen) inp = { throttle: 0, brake: 1, steer: 0, lift: 0, curl: 0 };
    this.prevPose = { jx: S.jx, jz: S.jz, psi: S.psi, gamma: S.gamma };
    S.step(H, inp);
    S.events.length = 0; S.impacts.length = 0;
    this.runTime += H; this.segT += H; ctx.time += H;
    if (sg.every) sg.every(ctx, H);
    this.personStep();
    this.debrisStep(H);
    if (this.plowOn) this.plowStep();
    // arrêts sur image (moments clés)
    if (this.stopsIn(this.runs[this.r])) this.checkStop();
    if (this.hold) return;
    if (this.runTime >= this.tEnd - 1e-9) { this.tEnd = Infinity; this.endRun(); return; }
    const cur = this.seg();
    if (cur === sg && (this.segT >= sg.d - 1e-9 || (sg.end && sg.end(ctx)))) this.segEnd();
  }
  // contact avec la personne (film du recul) ; chute de la personne poussée
  personStep() {
    const ctx = this.ctx, S = ctx.S, W = ctx.W;
    if (W.g.visible && this.phase.onContact && !ctx.state.hit && Math.abs(S.v) > 0.05) {
      // le corps (rayon 0,25 m) touche le contour de la machine
      const R = 0.25, pts = [[0, 0], ...Array.from({ length: 8 }, (_, k) => [Math.cos(k * Math.PI / 4) * R, Math.sin(k * Math.PI / 4) * R])];
      const touch = pts.find(([dx, dz]) => S.insideMachine(W.x + dx, W.z + dz));
      if (touch) {
        ctx.state.hit = true;
        // poussée : vitesse du point de la machine qui touche la personne (châssis avant ou arrière)
        const x = W.x + touch[0], z = W.z + touch[1], tl = Math.hypot(touch[0], touch[1]);
        const dx = x - S.jx, dz = z - S.jz, c = Math.cos(S.psi), s = Math.sin(S.psi);
        this.knock(this.bodyVel(x, z, dx * c - dz * s > 0), undefined, tl > 0 ? [-touch[0] / tl, -touch[1] / tl] : null);
        ctx.state.frozen = true; S.v = 0;
        this.phase.onContact(ctx);
      }
    }
    const F = this.fall;
    if (F) {
      // corps raide qui pivote sur ses pieds (pendule inversé), glissement freiné au sol
      if (F.ang < F.max) { F.w += 1.5 * 9.81 / 1.7 * Math.sin(Math.max(0.05, F.ang)) * H; F.ang = Math.min(F.max, F.ang + F.w * H); }
      F.slide = Math.max(0, F.slide - 6 * H);
      W.x += F.dir[0] * F.slide * H; W.z += F.dir[1] * F.slide * H;
      W.phase *= 0.9;
    }
  }
  // neige poussée (film 1) : la bosse suit la lame du godet pendant la poussée et grossit ; elle reste en place au recul
  plowStep() {
    const S = this.ctx.S, b = this.lotSet.blob;
    if (S.gear !== 'AV' || S.v < 0.05 || S.bucketLow(S.lift, S.curl) > 0.15) return;
    this.plowLen += S.v * H;
    const r = Math.min(1.15, 0.35 + this.plowLen * 0.09), e = S.bucket(1.97, -0.52), [x, z] = S.frontPt(e.x + r * 0.55, 0);
    b.position.set(x, 0, z); b.rotation.y = S.psi + S.gamma; b.scale.set(r * 0.8, r * 0.62, 1.55);
  }
  checkStop() {
    const st = this.film.stops[this.stopIdx];
    if (!st) return;
    const c = this.ctx, sg = this.seg();
    const due = st.when ? st.when(c) : st.seg ? (sg && sg.id === st.seg && this.segT >= st.after) : this.runTime >= st.t;
    if (!due) return;
    this.stopIdx++;
    this.stopTimes.push(this.runTime);
    this.stopsSeen++;
    if (this.silent) return;
    this.mark = st.target; this.curStop = st;
    this.caption = { badge: 'key', text: st.say, n: this.stopIdx, cons: st.kind === 'consequence' };
    this.say(st.say);
    this.syncSide();
    const tail = st.shot ? STOP_TAIL : STOP_TAIL_WIDE;
    this.wait('stop', this.voiceOn() ? tail : Math.max(2.5, st.say.length / 15), () => { this.mark = null; this.curStop = null; this.caption = { badge: this.badge(), text: (this.seg() || {}).cap || st.say }; this.syncSide(); }, tail);
  }

  // ------------------------------------------------------------- attentes, voix
  voiceOn() { return !!this.app.settings.narrSlides && this.app.narrator.enabled; }
  voiceBusy() { return this.voiceOn() && !!this.app.narrator.current; }
  // la phrase s'ajoute après celle qui se dit : rien n'est coupé ni perdu (demande 282)
  say(t) { if (this.silent || !this.voiceOn()) return; const n = this.app.narrator; if (n.sayAfter) n.sayAfter(t); else n.say(t); }
  wait(type, min, then, minVoice = 0) { this.hold = { type, t: 0, min: Math.max(min, this.voiceOn() ? minVoice : 0), then }; }

  // ------------------------------------------------------------- lecture
  play() {
    if (!this.active) return;
    if (this.ended) { this.restart(); return; }
    if (this.armed) {
      this.armed = false;
      $('#pv-go').classList.add('hidden');
      this.app.narrator.stop();
      this.startRun(0);
      this.say(filmOpenVoice(this.film, this.idx));
      this.say(FILM_VOICE.observe);
    }
    this.setPaused(false);
  }
  restart() {
    this.app.narrator.stop();
    $('#pv-end').classList.add('hidden');
    this.ended = false; this.retenir = false; this.armed = true;
    this.play();
  }
  setPaused(p) {
    if (!p && this.armed) { this.play(); return; }
    this.paused = p;
    const n = this.app.narrator;
    if (p) n.pause(); else n.resume();
    this.syncBar(true);
  }
  pos() {
    if (!this.times) return 0;
    if (this.ended || this.retenir) return this.times.total;
    return this.times.starts[this.r] + Math.min(this.runTime - (this.t0 || 0), this.times.durs[this.r]);
  }
  // place le film au temps T (s) de la ligne du temps : le passage reprend, simulé sans image jusqu'à T
  seek(T) {
    const { starts, durs, total } = this.times;
    T = Math.max(0, Math.min(total - 0.05, T));
    let r = 0; while (r < starts.length - 1 && T >= starts[r + 1]) r++;
    $('#pv-end').classList.add('hidden'); $('#pv-go').classList.add('hidden');
    this.armed = false; this.ended = false; this.retenir = false;
    this.startRun(r, true);
    let n = 0;
    while (this.runTime - this.t0 + 1e-6 < T - starts[r] && !this.runDone && n++ < 120 * 60) this.simStep();
    this.silent = false;
    this.hold = null; this.mark = null;
    const sg = this.seg() || {};
    this.camDef = sg.cam || this.phase.cam; this.camSnap = true; this.runSnap = true; this.curStop = null;
    this.caption = { badge: this.badge(), text: sg.cap || (this.caption && this.caption.text) || '' };
    if (this.runDone) { this.runDone = false; this.endRun(); }
    this.syncSide();
    this.syncBar(true);
    void durs;
  }
  // étape précédente ou suivante : début d'un passage ou moment clé
  stepTo(d) {
    if (!this.times) return;
    const { starts, marks, total } = this.times, pts = [];
    starts.forEach((t0, r) => { pts.push(t0); for (const t of marks[r]) pts.push(t0 + Math.max(0, t - 0.05)); });
    pts.sort((a, b) => a - b);
    const p = this.pos();
    this.app.narrator.stop();
    if (d > 0) { const t = pts.find((x) => x > p + 0.15); if (t == null) { this.seek(total - 0.05); return; } this.seek(t); }
    else { const t = [...pts].reverse().find((x) => x < p - 0.6); this.seek(t == null ? 0 : t); }
    if (this.paused) this.setPaused(false);
  }

  // ------------------------------------------------------------- boucle (appelée par main.js)
  update(dt) {
    if (!this.active) return;
    dt = Math.min(dt, 0.1);
    if (!this.paused && !this.armed && !this.ended) {
      const h = this.hold;
      if (h) {
        h.t += dt;
        // l'étape suivante attend la fin de la phrase dite (demande 269) ; garde-fou : 25 s
        if (h.t >= h.min && (!this.voiceBusy() || h.t > 25)) { this.hold = null; if (h.then) h.then(); }
      } else {
        this.acc = (this.acc || 0) + dt;
        let n = 0;
        while (this.acc >= H && n++ < 24 && !this.hold && !this.ended) { this.simStep(); this.acc -= H; }
        if (n >= 24) this.acc = 0;
      }
      this.sound(dt);
    }
    this.trackView(dt);
    if (this.noDraw) { this.fadePending = false; this.fadeT = 0; return; }   // tests : le film avance sans image
    this.fit();
    this.draw(dt);
    this.syncBar();
  }
  // tests et captures : avance le film de t secondes (pas de 1/30 s), puis dessine une image
  advance(t) {
    this.noDraw = true;
    for (let i = 0; i < Math.round(t * 30) && !this.ended; i++) this.update(1 / 30);
    this.noDraw = false;
    this.update(0.001);
  }

  // hauteur du film : ce qui reste de la fenêtre sous les cartes, la légende et le lecteur (la page ne défile pas
  // sur un écran normal) ; au plus 16:9 ; au moins 180 px (petit écran : la page défile)
  fit() {
    const st = $('#pv-stage'); if (!st || !st.offsetWidth) return;
    const r = st.getBoundingClientRect(), z = r.width / st.offsetWidth || 1;
    // 1/3 – 2/3 (20 déc. 2026) : le texte et les commandes sont à gauche de la scène ; la scène prend alors toute la hauteur
    const side = $('#pv-side'), beside = !!side && side.getBoundingClientRect().right <= r.left + 1;
    const cap = beside ? 0 : $('#pv-cap').getBoundingClientRect().height, tl = beside ? 0 : $('#pv-tl').getBoundingClientRect().height;
    const main = st.closest('.menu-main'), top = r.top + (main ? main.scrollTop : 0);
    const avail = (innerHeight - top - cap - tl - 16 * z - 14 * z) / z;
    const w = st.offsetWidth;
    let h = Math.round(Math.max(180, Math.min(w * 9 / 16, avail)));
    // carte de fin : le cadre la contient toujours en entier (elle ne défile pas) ; sur petit écran, la page défile
    const end = $('#pv-end'), card = end && !end.classList.contains('hidden') && end.querySelector('.pv-end-card');
    if (card) h = Math.max(h, Math.ceil(card.offsetHeight + 2 * (parseFloat(getComputedStyle(end).paddingTop) || 0)) + 2);
    if (Math.abs(st.offsetHeight - h) > 1) st.style.height = `${h}px`;
  }

  sound(dt) {
    const d = this.app.drive, S = d.sim;
    if (this.hold || this.silent) return;
    if (this.runTime < this.hornUntil) { this.hornT = (this.hornT || 0) - dt; if (this.hornT <= 0) { d.beep(330, 0.45, 0.1); this.hornT = 0.5; } }
    const alarm = this.phase.alarm !== false && ((S.gear === 'AR' && Math.abs(S.v) > 0.05 && !this.ctx.state.frozen) || this.runTime < (this.alarmUntil || 0));
    if (alarm) { this.bk = (this.bk || 0) + dt; if (this.bk > 0.9) { this.bk = 0; d.beep(1250, 0.45, 0.05); } } else this.bk = 0.8;
  }
  // éclair entre a (fil) et b (godet) : ligne brisée (graine = step), tube blanc et halo bleu ; une petite branche
  makeBolt(a, b, step) {
    for (const m of this.bolt) { this.arc.remove(m); m.geometry.dispose(); }
    this.bolt = [];
    let seed = (step * 9301 + 49297) % 233280; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280 - 0.5;
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), L = A.distanceTo(B), N = 9, J = Math.max(0.08, L * 0.32);
    const pts = [];
    for (let k = 0; k <= N; k++) {
      const p = A.clone().lerp(B, k / N);
      if (k > 0 && k < N) p.add(new THREE.Vector3(rnd() * J, rnd() * J, rnd() * J));
      pts.push(p);
    }
    const add = (P, r1, r2) => {
      const c = new THREE.CatmullRomCurve3(P, false, 'catmullrom', 0.1);
      const core = new THREE.Mesh(new THREE.TubeGeometry(c, P.length * 3, r1, 6), this.boltCore);
      const glow = new THREE.Mesh(new THREE.TubeGeometry(c, P.length * 3, r2, 8), this.boltGlow);
      core.renderOrder = glow.renderOrder = 6;
      this.arc.add(core, glow); this.bolt.push(core, glow);
    };
    add(pts, 0.02, 0.06);
    const i0 = 3 + Math.floor((rnd() + 0.5) * 3), br = [pts[i0]];
    for (let k = 1; k <= 3; k++) br.push(pts[i0].clone().add(new THREE.Vector3(rnd() * J * k, (rnd() - 0.3) * J * k, rnd() * J * k)));
    add(br, 0.007, 0.028);
  }
  zap() { const d = this.app.drive; d.beep(70, 1.2, 0.12); d.beep(2600, 0.35, 0.03); }

  // ------------------------------------------------------------- plans (demande 283)
  // Gros plan en cours : celui de l'arrêt sur image (stop.shot, pendant l'arrêt), sinon celui du segment
  // (segment.shot = { cam, at, d } : de at à at + d secondes dans le segment). Retour à la vue du segment ensuite.
  shot() {
    if (this.retenir || this.ended) return null;
    if (this.hold && this.hold.type === 'stop' && this.curStop && this.curStop.shot) return { key: `arret-${this.stopIdx}`, cam: this.curStop.shot };
    const sg = this.seg(), sh = sg && sg.shot;
    if (!sh || this.kind === 'replay') return null;
    const at = sh.at || 0;
    if (this.segT + 1e-9 < at || this.segT >= at + (sh.d ?? Infinity)) return null;
    return { key: `${this.kind}-${this.segIdx}`, cam: sh.cam || sh };
  }
  shotKey() { const s = this.shot(); return s ? s.key : null; }
  // vue en cours (gros plan ou vue du segment) : un changement de vue se fait en fondu, sauf au début d'un passage
  viewKey() {
    const s = this.shot(); if (s) return s.key;
    const c = this.camDef; if (!c) return null;
    if (!this.camIds) { this.camIds = new WeakMap(); this.camN = 0; }
    if (!this.camIds.has(c)) this.camIds.set(c, ++this.camN);
    return `vue-${this.camIds.get(c)}`;
  }
  trackView(dt) {
    const k = this.viewKey();
    if (k !== this.vKey) {
      if (this.vKey != null && !this.runSnap) this.fadePending = true;
      this.vKey = k; this.shotAge = 0; this.camSnap = true;
    } else this.shotAge = (this.shotAge || 0) + dt;
    this.runSnap = false;
    if (this.fadeT > 0) this.fadeT = Math.max(0, this.fadeT - dt);
  }

  // ------------------------------------------------------------- image
  draw(dt) {
    const app = this.app, d = app.drive, S = d.sim, m = app.machine, r = app.renderer, cv = $('#pv-canvas');
    if (!cv) return;
    const box = cv.getBoundingClientRect();
    const w = Math.max(40, Math.round(box.width)), h = Math.max(40, Math.round(box.height));
    if (w > innerWidth || h > innerHeight || !box.width) return;
    // machine : pose, articulation, basculement (comme le simulateur)
    m.update({ lift: S.lift, curl: S.curl, steer: S.gamma }, app.clock.elapsedTime);
    m.setFill(S.load / 3.1, S.mat ? S.mat.color : undefined);
    const over = d.over; d.over = () => {}; d.pose(dt); d.over = over;
    m.rollFromWorld();
    // tête (et un peu le buste) de l'opérateur assis : regarde devant ou se tourne vers l'arrière
    const ht = this.headTurn || 0;
    if (m.driverHead) m.driverHead.rotation.y = Math.PI / 2 + ht;
    if (m.driverTorso) m.driverTorso.rotation.y = Math.PI / 2 + ht * 0.3;
    // personne : chute dans le sens de la poussée (axe horizontal perpendiculaire à la poussée)
    const W = this.ctx.W;
    if (W.g.visible) {
      W.g.rotation.set(0, 0, 0);   // repart de la personne debout (sinon la chute s'ajoute à chaque image)
      W.sync();
      // mains vers un point (film 4 : le boyau) ; petit geste de dévissage
      if (this.reachPts) {
        W.g.updateMatrixWorld(true);
        const wg = this.wiggle && !this.fall ? this.wiggle * Math.sin(this.runTime * 9) : 0;
        this.reachPts.forEach((P, i) => { const p = P(this.ctx); W.fig.atteindre(i, W.g.worldToLocal(new THREE.Vector3(p[0] + (i ? 0.08 : -0.08), p[1] - 0.06 + (i ? wg : -wg), p[2]))); });
      }
      if (this.fall) {
        const F = this.fall, ax = new THREE.Vector3(F.dir[1], 0, -F.dir[0]);
        if (ax.lengthSq() > 1e-6) W.g.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(ax.normalize(), F.ang));
      }
    }
    // arc électrique (film 3) : bref (ARC_DUR), qui vacille ; figé avec « Figer les animations »
    const still = !!(app.settings.stillIllus || app.settings.reduceMotion);
    const A = this.arcAt && this.ctx.state.arc, ta = A ? this.runTime - (this.arcT0 || 0) : 0;
    const arcOn = !!A && ta < ARC_DUR && (still || !ARC_GAPS.some(([a, b]) => ta >= a && ta < b));
    this.arc.visible = arcOn;
    if (arcOn) {
      const step = still ? 0 : Math.floor(this.runTime * 20), key = `${step}|${A.p.join()}|${A.from.join()}`;
      if (key !== this.boltKey) { this.boltKey = key; this.makeBolt(A.p, A.from, step); }
      const f = still ? 1 : 0.7 + 0.6 * Math.abs(Math.sin(step * 2.3));
      this.arcCore.position.set(...A.from); this.arcGlow.position.set(...A.from); this.arcGlow2.position.set(...A.p);
      this.arcGlow.scale.setScalar(f); this.arcGlow2.scale.setScalar(f * 0.8);
      this.arcLight.position.set(...A.p.map((v, i) => (v + A.from[i]) / 2));
      this.arcLight.intensity = 160 * f;
    }
    // enveloppe de la distance minimale : plus marquée quand le godet y entre
    if (this.zone) this.zone.material.opacity = this.ctx.state.gap && this.ctx.state.gap.inside ? 0.14 : 0.07;
    // distance godet – ligne : trait du point du godet le plus proche au point du fil le plus proche
    const gp = this.film.showGap && this.ctx.state.gap;
    const lab = $('#pv-dist');
    this.gapLine.visible = !!gp && !this.arcAt;
    if (gp && !this.arcAt) {
      const pa = this.gapLine.geometry.attributes.position;
      pa.setXYZ(0, ...gp.from); pa.setXYZ(1, ...gp.p); pa.needsUpdate = true;
      this.gapLine.computeLineDistances();
      this.gapLine.material.color.setHex(gp.d < LINE.min ? 0xda3a42 : 0x2e7d4f);
    }
    d.sunFollow();
    // caméra
    const cam = this.cam, sh0 = this.shot();
    cam.aspect = w / h;
    this.camera(dt);
    cam.updateProjectionMatrix();
    const cd = (sh0 && sh0.cam) || this.camDef;
    if (m.driverHead) m.driverHead.visible = !(cd && cd.mode === 'cab');
    // rendu dans un coin de l'image, puis copie dans le cadre de la page
    const pr = r.getPixelRatio();
    if (cv.width !== Math.round(w * pr) || cv.height !== Math.round(h * pr)) { cv.width = Math.round(w * pr); cv.height = Math.round(h * pr); }
    r.setViewport(0, 0, w, h); r.setScissor(0, 0, w, h); r.setScissorTest(true);
    r.render(app.scene, cam);
    r.setScissorTest(false); r.setViewport(0, 0, innerWidth, innerHeight);
    const g = cv.getContext('2d'), ch = Math.round(h * pr), cw = Math.round(w * pr);
    // fondu (demande 283) : l'image précédente reste par-dessus et s'efface en 0,9 s
    if (this.fadePending) {
      this.fadePending = false;
      const f = this.fadeCv || (this.fadeCv = document.createElement('canvas'));
      if (f.width !== cv.width || f.height !== cv.height) { f.width = cv.width; f.height = cv.height; }
      f.getContext('2d').drawImage(cv, 0, 0);
      this.fadeT = this.app.settings.stillIllus ? 0 : FADE;
    }
    g.drawImage(r.domElement, 0, r.domElement.height - ch, cw, ch, 0, 0, cw, ch);
    if (this.fadeT > 0 && this.fadeCv) { g.globalAlpha = Math.min(1, this.fadeT / FADE); g.drawImage(this.fadeCv, 0, 0); g.globalAlpha = 1; }
    // repère rouge de l'arrêt sur image ; étiquette de la distance
    const zw = cv.offsetWidth || w, zh = cv.offsetHeight || h;
    const proj = (p) => { const v = new THREE.Vector3(...p).project(cam); return v.z < 1 ? [(v.x + 1) / 2 * zw, (1 - v.y) / 2 * zh] : null; };
    const mk = $('#pv-mark'), tg = this.hold && this.hold.type === 'stop' && this.mark ? proj(this.mark(this.ctx)) : null;
    mk.classList.toggle('hidden', !tg);
    if (tg) {
      mk.style.left = `${tg[0]}px`; mk.style.top = `${tg[1]}px`;
      // gros plan : l'anneau entoure le détail sans le cacher
      const big = sh0 ? `${Math.round(Math.min(zh * 0.62, zw * 0.4))}px` : '';
      if (mk.style.width !== big) { mk.style.width = big; mk.style.height = big; }
    }
    $('#pv-stage').classList.toggle('pv-holding', !!(this.hold && this.hold.type === 'stop'));
    // distance réelle entre la tôle du godet et le fil le plus proche, et la distance minimale d'approche (LINE.min) ;
    // arrondie vers le bas : 2,96 m s'affiche 2,9 m, sous 3 m comme le moment clé (pas 3,0 m)
    if (gp && !this.arcAt) {
      const q = proj([(gp.from[0] + gp.p[0]) / 2, (gp.from[1] + gp.p[1]) / 2, (gp.from[2] + gp.p[2]) / 2]);
      lab.classList.toggle('hidden', !q);
      if (q) { lab.style.left = `${q[0]}px`; lab.style.top = `${q[1]}px`; lab.innerHTML = `${nf(Math.max(0, Math.floor(gp.d * 10 + 1e-6) / 10))} m<small>minimum ${nf0(LINE.min)} m</small>`; lab.classList.toggle('far', gp.d >= LINE.min); }
    } else lab.classList.add('hidden');
  }

  camera(dt) {
    const sh = this.shot(), c = (sh && sh.cam) || this.camDef || {}, cam = this.cam, S = this.app.drive.sim;
    let pos, look, fov = 42;
    const rp = (u, y, w) => { const [x, z] = S.rearPt(u, w); return new THREE.Vector3(x, S.y + y, z); };
    if (c.mode === 'follow') { pos = rp(...c.off); look = rp(...c.look); fov = c.fov || fov; }
    // gros plan sur un point (at(ctx) : point du monde) vu d'un point du châssis arrière (from : [u, y, w]) ou du monde (pos)
    else if (c.mode === 'aim') { look = new THREE.Vector3(...c.at(this.ctx)); pos = c.from ? rp(...c.from) : new THREE.Vector3(...(typeof c.pos === 'function' ? c.pos(this.ctx) : c.pos)); fov = c.fov || fov; }
    // travelling de côté : la caméra garde sa hauteur et sa distance, et suit la machine le long de x
    else if (c.mode === 'track') { pos = new THREE.Vector3(S.jx + c.off[0], c.off[1], c.off[2]); look = new THREE.Vector3(S.jx + c.look[0], S.y + c.look[1], S.jz + c.look[2]); }
    else if (c.mode === 'cab') {
      const root = this.app.machine.root; root.updateMatrixWorld();
      pos = new THREE.Vector3(-1.28, 3.12, -0.26).applyMatrix4(root.matrixWorld);
      look = (c.back ? new THREE.Vector3(...(c.dir || [-12, 0.6, -2.5])) : new THREE.Vector3(8, 0.1, -0.05)).applyMatrix4(root.matrixWorld);
      fov = 70;
    } else { pos = new THREE.Vector3(...(c.pos || [10, 6, 10])); look = new THREE.Vector3(...(c.look || [0, 1, 0])); fov = c.fov || fov; }
    // vue imposée par les tests (captures de dessus et de côté)
    if (this.camForce) { pos = new THREE.Vector3(...this.camForce.pos); look = new THREE.Vector3(...this.camForce.look); fov = this.camForce.fov || 42; this.camSnap = true; }
    // suivi doux (sauf au changement de plan)
    const k = this.camSnap || c.mode === 'cab' ? 1 : 1 - Math.exp(-dt / 0.25);
    this.cp = this.cp && !this.camSnap ? this.cp.lerp(pos, k) : pos.clone();
    this.cl = this.cl && !this.camSnap ? this.cl.lerp(look, k) : look.clone();
    this.camSnap = false;
    // films en 1/3 – 2/3 : la scène est plus étroite que 16:9 ; le champ vertical s'élargit pour garder le champ horizontal
    // d'un écran 16:9 (plafonné à 75°), sinon la machine, l'opérateur et l'élément nommé sortent des côtés
    const nw = (16 / 9) / (cam.aspect || 16 / 9);
    if (nw > 1 && !this.camForce) fov = Math.max(fov, Math.min(75, THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(fov) / 2) * nw))));
    cam.fov = fov; cam.near = 0.05;
    cam.position.copy(this.cp); cam.up.set(0, 1, 0); cam.lookAt(this.cl);
  }

  // ------------------------------------------------------------- légende et lecteur
  syncSide() {
    const c = this.caption || {}, b = $('#pv-badge'), t = $('#pv-text');
    if (!b) return;
    b.textContent = BADGE[c.badge] || BADGE.bad;
    $('#pv-cap').className = 'pv-cap ' + (c.badge || 'bad') + (c.cons ? ' cons' : '');
    t.innerHTML = `${c.n ? `<i class="pv-n">${c.n}</i>` : ''}${esc(c.text || '')}`;
  }
  buildTrack() {
    const { durs, marks } = this.times, el = $('#pv-track');
    const lab = { bad: BADGE.bad, replay: BADGE.key, good: BADGE.good };
    const stops = (r) => {
      if (!marks[r].length) return '';
      return marks[r].map((t, i) => `<b class="pv-stop${i === marks[r].length - 1 ? ' cons' : ''}" style="left:${(100 * Math.min(1, t / Math.max(0.01, durs[r]))).toFixed(1)}%"></b>`).join('');
    };
    // les moments clés (reprise) prennent une petite place fixe : la ligne montre les points, pas la durée
    el.innerHTML = `<div class="pv-segs">${this.runs.map((run, r) => `<div class="pv-seg ${run.kind}" data-run="${r}" style="flex:${run.kind === 'replay' ? Math.max(4, durs[r] * 0.35).toFixed(2) : durs[r].toFixed(2)}"><span>${lab[run.kind]}</span><i>${stops(r)}</i></div>`).join('')}</div><b class="pv-knob" id="pv-knob"></b>`;
  }
  syncBar(force = false) {
    if (!this.times) return;
    const { durs, starts, total } = this.times, p = this.pos();
    const t = `${mmss(p)} / ${mmss(total)}`, el = $('#pv-time');
    if (el.textContent !== t) el.textContent = t;
    // bouton de la poignée : dans la barre du passage en cours
    const segs = $$('#pv-track .pv-seg'), knob = $('#pv-knob');
    let r = 0; while (r < starts.length - 1 && p >= starts[r + 1] - 1e-6) r++;
    const sg = segs[r];
    if (sg && knob) {
      const k = Math.max(0, Math.min(1, (p - starts[r]) / Math.max(0.01, durs[r])));
      const left = sg.offsetLeft + k * sg.offsetWidth;
      knob.style.left = `${left}px`;
      segs.forEach((s, i) => { s.classList.toggle('on', i === r && !this.armed); s.classList.toggle('done', i < r || this.ended); s.style.setProperty('--k', i < r || this.ended ? 1 : i === r ? k : 0); });
    }
    const st = `${this.paused}|${this.armed}|${this.ended}`;
    if (force || st !== this.barSt) {
      this.barSt = st;
      $('#pv-tl').classList.toggle('paused', this.paused || this.armed || this.ended);
    }
  }
}

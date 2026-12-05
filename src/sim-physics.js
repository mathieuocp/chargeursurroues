// Simulateur de conduite : physique simplifiée du chargeur sur roues articulé (lisible et stable).
//
// Direction articulée : le châssis avant et le châssis arrière tournent autour de l'articulation centrale.
// Modèle cinématique (roues sans glissement) : l'essieu arrière roule dans l'axe du châssis arrière,
// l'essieu avant dans l'axe du châssis avant. Avec Lf = Lr = L (distance articulation – essieu) :
//   vitesse de lacet du châssis arrière  ψ' = (v · sin γ + L · γ') / (L · cos γ + L)
// où v est la vitesse de l'essieu arrière, γ l'angle d'articulation (+ = avant tourné vers la gauche).
// À l'arrêt, tourner le volant fait pivoter les deux châssis (chacun environ la moitié de l'angle).
// En virage, l'arrière balaie vers l'extérieur.
//
// Repère du monde : y vers le haut ; cap ψ = rotation du châssis arrière autour de y ; direction de
// marche (cos ψ, 0, −sin ψ). ψ augmente quand le chargeur tourne à gauche (vu de la cabine).
//
// Stabilité (schéma de principe, valeurs de la fiche type STAB_EXAMPLE) :
//  - avant : moment de la charge (et du freinage) par rapport à l'essieu avant, divisé par le moment
//    de basculement (charge de basculement × bras de référence, articulation comprise) ;
//  - côté : accélération latérale × hauteur du centre de gravité / (g × demi-base utile). L'essieu
//    arrière oscillant réduit la base utile : la machine se renverse plus tôt qu'une machine rigide.
import { Loader, ARM, WHEEL_R } from './loader.js';
import { DENSITY } from './sim-yard.js';
import { STAB_EXAMPLE } from './data.js';

const L = 1.65;                       // articulation – essieu (m)
const G = 9.81;
const DEG = Math.PI / 180;
export const GAMMA_MAX = 40 * DEG;    // articulation maximale
export const SPEEDS = [0, 7, 13];     // vitesse maximale par rapport (km/h)
const BUCKET_CAP = STAB_EXAMPLE.godet;  // m³ à ras (3,1 m³)
const EDGE = [1.75, -0.52];           // lame (repère du godet)
const HEEL = [0.32, -0.45], BACK = [0.14, -0.15];
const LOAD_CG = [0.85, 0.05];         // centre de gravité du matériau (repère du godet)
const H_MACHINE = 1.25;               // hauteur du centre de gravité de la machine vide (m)
const B_SIDE = 0.55;                  // demi-base utile sur le côté (essieu arrière oscillant)
// bras de levier de référence de la charge de basculement : bras horizontal, godet à plat
const LIFT_REF = -ARM.a0 / (ARM.a1 - ARM.a0);
const REF_ARM = Loader.bucketPoint(LIFT_REF, 0, ...LOAD_CG).x - L;

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const approach = (v, t, d) => (v < t ? Math.min(t, v + d) : Math.max(t, v - d));

export class LoaderSim {
  constructor(yard) {
    this.yard = yard;
    this.reset();
  }

  reset() {
    this.x = -4.5; this.z = 0;          // position de l'essieu arrière
    this.psi = 0;                       // cap du châssis arrière
    this.gamma = 0;                     // articulation
    this.v = 0;                         // vitesse (m/s), + = marche avant
    this.gear = 'N'; this.range = 1;    // sélecteur de marche (AV, N, AR), rapport 1 ou 2
    this.park = true; this.belt = false;
    this.lift = 0.06; this.curl = 0.2;  // bras et godet (pose de transport)
    this.load = 0;                      // matériau dans le godet (m³)
    this.delivered = { truck: 0, zone: 0, spilt: 0 };
    this.stab = { front: 0, side: 0 };
    this.tip = null;                    // renversement en cours : { kind, t, dir }
    this.events = [];                   // messages pour l'interface
    this.contact = null;
    this.dist = 0;
    this.aLong = 0; this.aLat = 0;
    this.pileDepth = 0;
    this.joint();
  }

  // position de l'articulation et des essieux
  joint() {
    const c = Math.cos(this.psi), s = Math.sin(this.psi);
    this.jx = this.x + L * c; this.jz = this.z - L * s;
  }
  // point du châssis avant (u vers l'avant depuis l'articulation, w vers la droite) dans le monde
  frontPt(u, w) {
    const a = this.psi + this.gamma, c = Math.cos(a), s = Math.sin(a);
    return [this.jx + u * c + w * s, this.jz - u * s + w * c];
  }
  rearPt(u, w) {
    const c = Math.cos(this.psi), s = Math.sin(this.psi);
    return [this.jx + u * c + w * s, this.jz - u * s + w * c];
  }
  bucket(bx, by, lift = this.lift, curl = this.curl) { return Loader.bucketPoint(lift, curl, bx, by); }
  // point le plus bas du godet (m au-dessus du sol)
  bucketLow(lift, curl) { return Math.min(...[EDGE, HEEL, BACK].map((p) => this.bucket(p[0], p[1], lift, curl).y)); }
  edgeHeight() { return this.bucket(...EDGE).y; }
  // hauteur du godet (point le plus bas), pour l'affichage
  carryHeight() { return Math.max(0, this.bucketLow(this.lift, this.curl)); }
  // contenance retenue selon l'angle du godet : à plat, le matériau déborde ; cavé, le godet est comble
  heldMax(curl = this.curl) { return BUCKET_CAP * 1.15 * clamp((curl + 0.45) / 0.7, 0, 1); }
  loadMass() { return this.load * DENSITY * 1000; }

  say(id, text, level = 'warn') { this.events.push({ id, text, level }); }

  // ----------------------------------------------------------------- un pas de simulation
  // inp : { throttle 0..1, brake 0..1, steer −1..1 (vitesse d'articulation), lift −1..1, curl −1..1 }
  step(dt, inp) {
    if (this.tip) { this.tip.t += dt; return; }
    const Y = this.yard;
    // ---- hydraulique : bras et godet ; le godet ne peut pas descendre sous le sol
    const lr = inp.lift > 0 ? 0.18 : 0.27, cr = 0.65;
    const nl = clamp(this.lift + inp.lift * lr * dt, 0, 1), nc = clamp(this.curl + inp.curl * cr * dt, -0.85, 0.7);
    const curlRate = (nc - this.curl) / dt;
    if (this.bucketLow(nl, this.curl) > -0.03 || nl > this.lift) this.lift = nl;
    if (this.bucketLow(this.lift, nc) > -0.03 || this.bucketLow(this.lift, nc) > this.bucketLow(this.lift, this.curl)) this.curl = nc;
    // ---- direction articulée
    const gRate = 34 * DEG;                       // environ 2,4 s d'une butée à l'autre
    const ng = clamp(this.gamma + inp.steer * gRate * dt, -GAMMA_MAX, GAMMA_MAX);
    const dGamma = (ng - this.gamma) / dt;
    // ---- traction et freins
    const dir = this.gear === 'AV' ? 1 : this.gear === 'AR' ? -1 : 0;
    const vmax = SPEEDS[this.range] / 3.6;
    // convertisseur de couple : en prise, le chargeur avance doucement même sans accélérateur (environ 1,5 km/h) ;
    // l'accélérateur règle la vitesse visée jusqu'à la vitesse maximale du rapport
    let a = 0;
    if (dir && !this.park) {
      const thr = inp.throttle;
      if (this.v * dir < -0.05) a = dir * 2.2 * (0.3 + 0.7 * thr);          // inversion en marche : la transmission freine
      else {
        const vt = dir * (0.42 + thr * (vmax - 0.42)), dv = vt - this.v;
        a = Math.sign(dv) * Math.min(Math.abs(dv) * 1.6, dv * dir > 0 ? 1.4 * (0.35 + 0.65 * thr) : 0.8);
      }
    }
    const resist = dir ? 0.1 : 0.25;                                        // roulement
    const brake = inp.brake * 3.8 + (this.park ? 5 : 0);
    // résistance du tas sur le godet (le godet pousse dans le matériau)
    const pileRes = this.v > 0 ? this.pileDepth * (this.load >= this.heldMax() - 0.02 ? 1.4 : 0.45) : 0;
    const stop = resist + brake + pileRes;
    if (Math.abs(this.v) > 1e-3) {
      const vs = Math.sign(this.v);
      let nv = this.v + a * dt;
      nv -= vs * stop * dt;
      if (Math.sign(nv) !== vs && Math.abs(a) < stop) nv = 0;
      this.v = nv;
    } else {
      this.v = Math.abs(a) > stop ? Math.sign(a) * (Math.abs(a) - stop) * dt : 0;
    }
    const decel = -(this.v - (this.vPrev ?? this.v)) / dt * Math.sign(this.v || 1);
    this.vPrev = this.v;
    // ---- cinématique articulée
    const c0 = Math.cos(ng);
    const psiRate = (this.v * Math.sin(ng) + L * dGamma) / (L * c0 + L);
    const save = [this.x, this.z, this.psi, this.gamma];
    this.x += this.v * Math.cos(this.psi) * dt;
    this.z -= this.v * Math.sin(this.psi) * dt;
    this.psi += psiRate * dt;
    this.gamma = ng;
    this.joint();
    // ---- obstacles : camion, blocs, tas (roues avant), cônes
    const hit = this.collide();
    if (hit) {
      [this.x, this.z, this.psi, this.gamma] = save; this.joint();
      if (Math.abs(this.v) > 0.7) this.say('hit-' + hit, { truck: 'Contact avec le camion. Reculez, puis approchez lentement, en ligne droite.', block: 'Contact avec les blocs de béton. Reculez et reprenez l\'approche.', pile: 'Les roues avant montent sur le tas. Ne montez pas sur le tas : reculez.' }[hit], 'bad');
      this.v = 0;
    }
    this.contact = hit;
    this.dist += this.v * dt;
    // décélération (pour le basculement vers l'avant) : freinage seulement, pas l'arrêt brusque d'un contact
    this.aLong = hit ? 0 : clamp(decel, 0, 6); this.aLat = this.v * psiRate;
    // ---- godet dans le tas : remplissage
    this.scoop(dt, curlRate);
    // ---- déversement : le matériau qui dépasse la contenance retenue s'écoule par la lame
    this.spill(dt);
    // ---- stabilité
    this.stability();
  }

  collide() {
    const Y = this.yard, T = Y.truck;
    const low = this.carryHeight();
    // contour de la machine : châssis arrière et avant (roues), godet (avec sa hauteur)
    const body = [[-3.5, -1.25], [-3.5, 1.25], [-1.7, -1.45], [-1.7, 1.45], [0, -1.3], [0, 1.3], [1.65, -1.45], [1.65, 1.45]].map(([u, w]) => (u <= 0 ? this.rearPt(u, w) : this.frontPt(u, w)));
    const bx = this.bucket(...EDGE).x;
    const bk = [[bx, -1.5], [bx, 0], [bx, 1.5], [bx - 1.2, -1.5], [bx - 1.2, 1.5]].map(([u, w]) => this.frontPt(u, w));
    for (const o of T.obstacles) {
      if (body.some(([x, z]) => o.contains(x, z))) return 'truck';
      if (low < o.top && bk.some(([x, z]) => o.contains(x, z))) return 'truck';
    }
    for (const o of Y.blocks) {
      if (body.some(([x, z]) => o.contains(x, z))) return 'block';
      if (low < o.top && bk.some(([x, z]) => o.contains(x, z))) return 'block';
    }
    // roues avant dans le tas
    for (const w of [-1.12, 1.12]) { const [x, z] = this.frontPt(1.65 + 0.6 * Math.sign(this.v || 1), w); if (Y.pile.height(x, z) > 0.75 && this.v > 0) return 'pile'; }
    // cônes : renversés au contact
    for (const c of Y.cones) {
      if (c.down) continue;
      const pts = [...body, ...bk];
      if (pts.some(([x, z]) => Math.hypot(x - c.x, z - c.z) < 0.45) || this.insideMachine(c.x, c.z)) {
        c.down = true;
        const a = Math.atan2(c.z - this.jz, c.x - this.jx);
        c.g.rotation.set(Math.sin(a) * 1.4, 0, -Math.cos(a) * 1.4);
        c.g.position.y = 0.18;
        this.say('cone', 'Cône renversé. Gardez une distance avec les obstacles. Regardez dans la direction de la marche.', 'bad');
      }
    }
    return null;
  }
  insideMachine(x, z) {
    // point dans le rectangle du châssis arrière ou avant (godet compris)
    const loc = (px, pz, a) => { const dx = px - this.jx, dz = pz - this.jz, c = Math.cos(a), s = Math.sin(a); return [dx * c - dz * s, dx * s + dz * c]; };
    const [u1, w1] = loc(x, z, this.psi); if (u1 > -3.5 && u1 < 0 && Math.abs(w1) < 1.3) return true;
    const [u2, w2] = loc(x, z, this.psi + this.gamma); if (u2 > 0 && u2 < this.bucket(...EDGE).x && Math.abs(w2) < 1.5) return true;
    return false;
  }

  scoop(dt, curlRate) {
    const P = this.yard.pile;
    const e = this.bucket(...EDGE), ey = e.y;
    let depth = 0;
    const room = this.heldMax() - this.load;
    for (let k = -3; k <= 3; k++) {
      const [x, z] = this.frontPt(e.x + 0.15, k * 0.43);
      depth += clamp(P.height(x, z) - ey, 0, 1.3);
    }
    depth /= 7;
    this.pileDepth = depth;
    this.inPile = depth > 0.05;
    if (!this.inPile) return;
    // volume balayé : pénétration (vitesse d'avance) + rotation du godet vers l'arrière (cavage) + levage
    const sweep = Math.max(0, this.v) + Math.max(0, curlRate) * 0.9;
    if (room <= 0.01) {
      if (this.v > 0.2) this.say('full', this.load > BUCKET_CAP * 0.95 ? 'Le godet est plein. Cavez le godet, levez-le un peu, puis reculez.' : 'Le matériau déborde : le godet est trop à plat. Cavez le godet pour le remplir.', 'info');
      return;
    }
    if (sweep <= 0) return;
    const want = Math.min(room, depth * 2.9 * sweep * dt);
    const a = this.psi + this.gamma, c = Math.cos(a), s = Math.sin(a);
    // bande de matériau juste devant la lame, sur la largeur du godet
    const test = (x, z) => { const dx = x - this.jx, dz = z - this.jz, u = dx * c - dz * s, w = dx * s + dz * c; return u > e.x - 0.9 && u < e.x + 0.7 && Math.abs(w) < 1.5; };
    this.load += P.take(test, ey + 0.02, want);
  }

  spill(dt) {
    const max = this.heldMax();
    if (this.load <= max + 1e-4) { this.pouring = 0; return; }
    const q = Math.min(this.load - max, 1.8 * dt);
    this.load -= q;
    this.pouring = q / dt;
    const lip = this.bucket(...EDGE);
    const [x, z] = this.frontPt(lip.x + 0.25, 0);
    this.pourAt = [x, lip.y, z];
    const Y = this.yard, T = Y.truck;
    if (T.bed.contains(x, z, 0.2) && lip.y > 2.2) {
      const room = Math.max(0, T.cap * 1.15 - T.vol), put = Math.min(q, room);
      Y.setTruckLoad(T.vol + put);
      this.delivered.truck += put * DENSITY;
      if (put < q) this.delivered.spilt += (q - put) * DENSITY;
      if (T.vol >= T.cap && !(T.leave > 0)) { T.leave = 4; this.say('truck-full', 'La benne est pleine. Le camion part, puis un camion vide le remplace.', 'good'); }
      this.pourInto = 'truck';
    } else if (T.obstacles.some((o) => o.contains(x, z, 0.3))) {
      this.delivered.spilt += q * DENSITY; this.pourInto = 'spill';
      this.say('spill-truck', 'Le matériau tombe à côté de la benne. Centrez le godet au-dessus de la benne avant de déverser.', 'bad');
    } else if (Y.zone.inside(x, z, 0.8)) {
      Y.zone.add(x, z, q); this.delivered.zone += q * DENSITY; this.pourInto = 'zone';
    } else if (Y.pile.inside(x, z, 0.8)) {
      Y.pile.add(x, z, q); this.pourInto = 'pile';
      if (!this.inPile) this.say('spill-pile', 'Le matériau retombe sur le tas.', 'info');
    } else {
      this.delivered.spilt += q * DENSITY; this.pourInto = 'spill';
      if (this.v !== 0 || this.load > 0.3) this.say('spill', 'Matériau renversé hors de l\'aire de dépôt. Gardez le godet cavé pendant le transport.', 'bad');
    }
  }

  stability() {
    const m = this.loadMass(), M = STAB_EXAMPLE.masse;
    const cg = this.bucket(...LOAD_CG);
    const tipLoad = STAB_EXAMPLE.baseLigne + (STAB_EXAMPLE.baseBraq - STAB_EXAMPLE.baseLigne) * Math.abs(this.gamma) / GAMMA_MAX;
    const lever = cg.x - L;
    const h = (M * H_MACHINE + m * Math.max(0.5, cg.y)) / (M + m);
    const brakeMoment = this.v > 0.1 ? Math.max(0, this.aLong) * (M + m) * h : 0;
    const front = (m * G * lever + brakeMoment) / (tipLoad * G * REF_ARM);
    const side = Math.abs(this.aLat) * h / (G * B_SIDE);
    // filtre (la machine réagit avec un peu de retard)
    const k = 0.12;
    this.stab.front += (front - this.stab.front) * k;
    this.stab.side += (side - this.stab.side) * k;
    this.cgH = h;
    if (this.stab.side >= 1) this.tip = { kind: 'side', t: 0, dir: Math.sign(this.aLat) };
    else if (this.stab.front >= 1) this.tip = { kind: 'front', t: 0, dir: 1 };
  }

  // vitesse en km/h
  kmh() { return this.v * 3.6; }
  articulationDeg() { return this.gamma / DEG; }
}

export { WHEEL_R };

// Simulateur de conduite : physique simplifiée du chargeur sur roues articulé (lisible et stable).
//
// Direction articulée : le châssis avant et le châssis arrière tournent autour de l'articulation centrale.
// Modèle cinématique (roues sans glissement) : l'essieu arrière roule dans l'axe du châssis arrière,
// l'essieu avant dans l'axe du châssis avant. Avec Lf = Lr = L (distance articulation – essieu) :
//   vitesse de lacet du châssis arrière  ψ' = (v · sin γ − L · γ') / (L · cos γ + L)
// où v est la vitesse de l'essieu arrière, γ l'angle d'articulation (+ = avant tourné vers la gauche).
// À l'arrêt, tourner le volant fait pivoter les deux châssis autour de l'articulation, en sens inverse l'un de
// l'autre (chacun environ la moitié de l'angle) : le vérin pousse un châssis et tire l'autre. En roulant, l'essieu
// arrière suit la trace de l'essieu avant.
// En virage, l'arrière balaie vers l'extérieur.
//
// Repère du monde : y vers le haut ; cap ψ = rotation du châssis arrière autour de y ; direction de
// marche (cos ψ, 0, −sin ψ). ψ augmente quand le chargeur tourne à gauche (vu de la cabine).
//
// Stabilité (schéma de principe, valeurs de la fiche type STAB_EXAMPLE) : voir src/sim-balance.js (masses,
// centres de gravité, triangle de stabilité ; l'articulation tourne le châssis avant, le godet et la charge).
//  - avant : moment de la charge, du freinage et de la pente par rapport à l'essieu avant, divisé par le
//    moment de la machine qui la retient (plus petit au braquage maximal) ;
//  - côté : marge entre le centre de gravité (déplacé par la force centrifuge) et les côtés du triangle.
import { Loader, ARM, WHEEL_R } from './loader.js';
import { DENSITY } from './sim-yard.js';
import { makeBalance } from './sim-balance.js';
import { STAB_EXAMPLE } from './data.js';
import { SITE } from './sim-site.js';
import { Tires } from './sim-pneus.js';

const L = 1.65;                       // articulation – essieu (m)
const G = 9.81;
const DEG = Math.PI / 180;
export const GAMMA_MAX = 40 * DEG;    // articulation maximale
export const SPEEDS = [0, 7, 13];     // vitesse maximale par rapport (km/h) ; rapport 2 : réglable (Outils)
export const MAX_KMH = [10, 13, 16, 20];   // choix de la vitesse maximale du rapport 2 (km/h)
const BUCKET_CAP = STAB_EXAMPLE.godet;  // m³ à ras (3,1 m³)
const EDGE = [1.75, -0.52];           // lame (repère du godet)
const POUR_EDGE = [1.84, -0.46];      // bord avant du dessus de la lame, entre les dents : le matériau sort là
const HEEL = [0.32, -0.45], BACK = [0.14, -0.15];
const LOAD_CG = [0.7, 0.1];           // centre de gravité du matériau (repère du godet)
// position de référence de la charge de basculement (ISO 14397-1) : bras horizontal, godet cavé à fond
const LIFT_REF = -ARM.a0 / (ARM.a1 - ARM.a0), CURL_REF = 0.7;
export const BALANCE = makeBalance(Loader.bucketPoint, [ARM.px, ARM.py], LOAD_CG, LIFT_REF, STAB_EXAMPLE.baseLigne, CURL_REF);

// messages de contact, selon l'obstacle
const HIT_MSG = {
  truck: 'Le chargeur touche le camion. Reculez {Q}, puis approchez lentement, en ligne droite.',
  block: 'Le chargeur touche les blocs de béton. Reculez {Q} et reprenez l\'approche.',
  pile: 'Les roues avant montent sur le tas. Reculez {Q} et gardez les roues au pied du tas.',
  'pile-rear': 'L\'arrière du chargeur touche le tas. Avancez {E}. Avant de reculer, regardez derrière vous.',
  hopper: 'Le chargeur touche la trémie. Reculez {Q}, puis arrêtez les roues avant à la ligne jaune.',
  trailer: 'Le chargeur touche la roulotte. Reculez {Q} et gardez une distance avec les bâtiments.',
  barrier: 'Le chargeur touche la glissière de la zone piétonne. Reculez {Q} et reprenez l\'approche.',
  booth: 'Le chargeur touche l\'abri du signaleur. Reculez {Q}.',
  sign: 'Le chargeur touche un panneau. Reculez {Q} et regardez dans la direction de la marche.',
  ramp: 'Le chargeur touche le muret de la rampe. Entrez dans la rampe en ligne droite, par le bout.',
  berm: 'Le chargeur touche le merlon au fond de la cour. Reculez.',
  fence: 'Le chargeur touche la clôture du chantier. Reculez.',
  'ramp-bucket': 'Le godet touche la rampe. Levez un peu le godet {R}.',
};
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// Basculement (comme le chariot élévateur) : la machine pivote sur une ligne d'appui au sol. Équation du
// mouvement d'un corps qui pivote sur une arête : d = distance horizontale du centre de gravité à l'arête (côté
// intérieur), h = hauteur du centre de gravité, a = accélération d'inertie qui pousse vers l'arête, k = rayon
// de giration. Retourne θ'' (rad/s²). θ'' > 0 : la machine se soulève ; elle retombe si θ'' < 0.
export function pivotAccel(theta, d, h, a, k) {
  const c = Math.cos(theta), s = Math.sin(theta);
  return (a * (d * s + h * c) - G * (d * c - h * s)) / (k * k + d * d + h * h);
}
const K_ROLL = 1.1, K_PITCH = 2.2;   // rayons de giration (m) : roulis, tangage
export const AXLE_STOP = 10 * DEG;   // oscillation de l'essieu arrière jusqu'à la butée
const ROLL_GROUND = 1.45;            // couché sur le côté (rad)
const approach = (v, t, d) => (v < t ? Math.min(t, v + d) : Math.max(t, v - d));

export class LoaderSim {
  constructor(yard) {
    this.yard = yard;
    this.reset();
  }

  // niveau Initiation : vitesse réduite, rapport 1 seulement, fenêtre de la benne plus large
  setLevel(lv) { this.level = lv; if (lv === 'initiation') this.range = 1; }
  initiation() { return this.level !== 'normal'; }

  reset() {
    this.x = -4.5; this.z = 0;          // position de l'essieu arrière
    this.psi = 0;                       // cap du châssis arrière
    this.gamma = 0;                     // articulation
    this.v = 0;                         // vitesse (m/s), + = marche avant
    this.gear = 'N'; this.range = 1;    // sélecteur de marche (AV, N, AR), rapport 1 ou 2
    this.park = true; this.belt = false;
    this.lift = 0.06; this.curl = 0.2;  // bras et godet (pose de transport)
    this.load = 0;                      // matériau dans le godet (m³)
    this.delivered = { truck: 0, zone: 0, hopper: 0, spilt: 0 };
    this.stab = { front: 0, side: 0 };
    this.tip = null;                    // renversement en cours : { kind, t, dir }
    this.roll = 0; this.rollVel = 0; this.rollDir = 1;   // roulis : roues avant du côté opposé soulevées
    this.pitchTip = 0; this.pitchVel = 0;                // tangage : roues arrière soulevées
    this.liftWarned = false; this.rearWarned = false;
    this.tires = new Tires();           // pneus : ressort et amortisseur (sim-pneus.js)
    this.events = [];                   // messages pour l'interface
    this.contact = null;
    this.impacts = [];         // chocs à faire entendre : { kind, v } (vidé par le son)
    this.dist = 0;
    this.aLong = 0; this.aLat = 0;
    this.pileDepth = 0;
    this.pouring = 0; this.pourInto = null; this.inPile = false;
    this.scraping = false;              // le godet pousse ou traîne du matériau (raclage)
    this.overBed = false;               // godet au-dessus de la benne (aide visuelle)
    this.y = 0; this.pitch = 0;         // hauteur de l'articulation et tangage (rampe)
    this.mat = null;                    // tas d'où vient le matériau du godet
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
  // contenance retenue selon l'angle du godet : à plat, le godet retient presque sa contenance à ras (2,8 m³) ; cavé,
  // il est comble ; lame vers le bas, le matériau glisse dehors (vide à −0,45 rad, fond incliné d'environ 29°).
  // comble : 3,1 m³ × 1,1 = 3,4 m³ ; de gravier (1,8 t/m³) : 6,1 t, soit 105 % de la charge nominale (5 841 kg).
  // À ras (3,1 m³ : 5,6 t, 96 %), le godet est permis : la balance et un message signalent la surcharge.
  heldMax(curl = this.curl) { return BUCKET_CAP * 1.1 * clamp((curl + 0.45) / 0.55, 0, 1); }
  // densité du matériau dans le godet (t/m³) : celle du tas d'où il vient
  density() { return (this.mat && this.mat.density) || DENSITY; }
  loadMass() { return this.load * this.density() * 1000; }

  say(id, text, level = 'warn') { this.events.push({ id, text, level }); }
  // le godet appuie sur le sol (il ne passe jamais au travers) : après un court moment, un message dit quoi faire
  groundMsg(dt) {
    this.groundT = (this.groundT || 0) + dt;
    if (this.groundT > 0.6) { this.groundT = 0; this.say('bucket-ground', 'Le godet touche le sol et reste à cette hauteur. Pour déverser au sol, levez un peu le bras {R}. Pour transporter, cavez le godet {T}.', 'info'); }
  }

  // godet (contour à sa hauteur) dans un obstacle : benne, cabine du camion, blocs de béton
  bucketHit(lift = this.lift, curl = this.curl) {
    const Y = this.yard, low = this.bucketLow(lift, curl);
    const xs = [EDGE, HEEL, BACK].map((p) => this.bucket(p[0], p[1], lift, curl).x);
    const bx = Math.max(...xs), bb = Math.min(...xs);
    const pts = [[bx, -1.5], [bx, 0], [bx, 1.5], [bb, -1.5], [bb, 1.5], [(bx + bb) / 2, -1.5], [(bx + bb) / 2, 1.5]].map(([u, w]) => this.frontPt(u, w));
    for (const o of Y.truck.obstacles) if (low < o.top && pts.some(([x, z]) => o.contains(x, z))) return 'truck';
    for (const o of Y.blocks) if (low < o.top && pts.some(([x, z]) => o.contains(x, z))) return o.kind || 'block';
    return null;
  }

  // ----------------------------------------------------------------- un pas de simulation
  // inp : { throttle 0..1, brake 0..1, steer −1..1 (vitesse d'articulation), lift −1..1, curl −1..1 }
  step(dt, inp) {
    // renversement : la machine est couchée, plus rien ne bouge ni ne coule
    if (this.tip) { this.tip.t += dt; this.v = 0; this.pouring = 0; this.fall(dt); return; }
    const Y = this.yard;
    // camion qui part ou qui revient : pas de déversement près de la benne
    if (Y.truck.away && inp.curl < 0 && this.load > 0.05 && Math.hypot(this.jx - Y.truck.X, this.jz - Y.truck.Z) < 11) {
      inp = { ...inp, curl: 0 };
      this.say('truck-wait', 'Attendez le camion vide avant de déverser.', 'info');
    }
    // ---- hydraulique : bras et godet ; le godet ne peut pas descendre sous le sol ni entrer dans le camion
    const lr = inp.lift > 0 ? 0.18 : 0.27, cr = 0.65;
    const nl = clamp(this.lift + inp.lift * lr * dt, 0, 1), nc = clamp(this.curl + inp.curl * cr * dt, -0.85, 0.7);
    const curl0 = this.curl, lift0 = this.lift;
    const hit0 = this.bucketHit();
    const blocked = (l, c) => { const h = this.bucketHit(l, c); return h && (!hit0 || this.bucketLow(l, c) < this.bucketLow() - 1e-4); };
    if (nl !== this.lift) {
      if ((this.bucketLow(nl, this.curl) > -0.03 || nl > this.lift) && !blocked(nl, this.curl)) this.lift = nl;
      else if (nl < this.lift && this.bucketHit(nl, this.curl)) {
        if (!hit0) this.impacts.push({ kind: 'truck', v: 0.6 });     // le godet frappe la benne en descendant
        this.say('bucket-' + this.bucketHit(nl, this.curl), 'Le godet touche le camion. Levez le bras {R}, puis reculez.', 'bad');
      }
      else if (nl < this.lift && this.lift > 0.02) this.groundMsg(dt);
    }
    if (nc !== this.curl) {
      if ((this.bucketLow(this.lift, nc) > -0.03 || this.bucketLow(this.lift, nc) > this.bucketLow(this.lift, this.curl)) && !blocked(this.lift, nc)) this.curl = nc;
      else if (nc < this.curl && !blocked(this.lift, nc)) this.groundMsg(dt);
    }
    const curlRate = (this.curl - curl0) / dt, liftRate = (this.lift - lift0) / dt;
    // ---- direction articulée
    const gRate = 34 * DEG;                       // environ 2,4 s d'une butée à l'autre
    const ng = clamp(this.gamma + inp.steer * gRate * dt, -GAMMA_MAX, GAMMA_MAX);
    const dGamma = (ng - this.gamma) / dt;
    // ---- traction et freins
    const dir = this.gear === 'AV' ? 1 : this.gear === 'AR' ? -1 : 0;
    const vmax = (this.initiation() ? 6 : this.range === 2 ? (this.maxKmh || SPEEDS[2]) : SPEEDS[this.range]) / 3.6;
    // convertisseur de couple : en prise, le chargeur avance doucement même sans accélérateur (environ 1,5 km/h) ;
    // l'accélérateur règle la vitesse visée jusqu'à la vitesse maximale du rapport
    let a = 0;
    if (dir && !this.park) {
      const thr = inp.throttle;
      if (this.v * dir < -0.05) a = dir * 2.2 * (0.3 + 0.7 * thr);          // inversion en marche : la transmission freine
      else {
        const vt = dir * (0.42 + thr * (vmax - 0.42)), dv = vt - this.v;
        a = Math.sign(dv) * Math.min(Math.abs(dv) * 1.6, dv * dir > 0 ? (this.inPile && dir > 0 ? 2.6 : 1.4) * (0.35 + 0.65 * thr) : 0.8);   // dans le tas : le convertisseur multiplie le couple
      }
    }
    // pente : la gravité tire vers le bas ; en prise, la transmission (convertisseur) garde la vitesse visée
    // (montée : plus de couple ; descente : frein moteur). Au point mort, le chargeur roule.
    if (!(dir && !this.park)) a -= G * Math.sin(this.pitch);
    const resist = dir ? 0.1 : 0.25;                                        // roulement
    const brake = inp.brake * 3.8 + (this.park ? 5 : 0);
    // résistance du tas sur le godet (le godet pousse dans le matériau)
    // godet plein : le matériau ne peut plus entrer, la résistance monte ; entrée rapide : le tas freine sans à-coup
    const pileRes = this.v > 0 ? this.pileDepth * ((this.load >= this.heldMax() - 0.02 ? 1.9 : 0.45) + 1.2 * Math.max(0, this.v - 1.1)) : 0;
    // godet au sol (demande 226) : dents plantées (godet piqué vers le bas) : la résistance dépasse la poussée du
    // convertisseur au ralenti, le chargeur s'arrête ; avec l'accélérateur, il racle lentement (résistance plus forte
    // si le godet est plus piqué ou appuyé sur le sol). Godet à plat : petite résistance de raclage seulement.
    const fwd = this.v > 1e-3 || (Math.abs(this.v) <= 1e-3 && dir > 0);
    const onGround = this.edgeHeight() < 0.04 || this.bucketLow(this.lift, this.curl) < 0.02;
    let digRes = 0;
    this.dug = false;
    if (onGround && !this.inPile) {
      const press = Math.max(0, -(inp.lift || 0));
      if (fwd && this.curl < -0.08 && this.edgeHeight() < 0.04) {
        digRes = Math.min(1.15, 0.55 + 0.8 * clamp((-this.curl - 0.08) / 0.4, 0, 1) + 0.3 * press) + 1.5 * Math.max(0, this.v);
        this.dug = true;
      } else if (Math.abs(this.v) > 1e-3 || dir) digRes = 0.12 + 0.15 * press;     // raclage, nivellement
    }
    // matériau poussé ou traîné par la lame (raclage) : il freine un peu le chargeur
    if (this.scrapeRate && !this.inPile) digRes += Math.min(0.35, this.scrapeRate * 0.15);
    this.digRes = digRes;
    // en reculant dans un tas : l'arrière s'enfonce un peu, puis le tas arrête le chargeur (une couche étendue se franchit)
    const rearRes = this.v < 0 ? Math.max(0, this.rearPile() - 0.3) * 5 : 0;
    const stop = resist + brake + pileRes + digRes + rearRes;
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
    const psiRate = (this.v * Math.sin(ng) - L * dGamma) / (L * c0 + L);
    const save = [this.x, this.z, this.psi, this.gamma];
    this.x += this.v * Math.cos(this.psi) * dt;
    this.z -= this.v * Math.sin(this.psi) * dt;
    this.psi += psiRate * dt;
    this.gamma = ng;
    this.joint();
    this.groundPose();
    // ---- obstacles : camion, blocs, tas (roues avant), cônes
    // si la machine touchait déjà un obstacle avant ce pas (camion revenu, par exemple), elle peut s'en dégager
    let hit = this.collide();
    if (hit) {
      const now = [this.x, this.z, this.psi, this.gamma];
      [this.x, this.z, this.psi, this.gamma] = save; this.joint(); this.groundPose();
      const before = this.collide(true);
      if (before && before === hit && !hit.startsWith('pile') && this.v < 0) { [this.x, this.z, this.psi, this.gamma] = now; this.joint(); this.groundPose(); hit = null; }
      else {
        if (hit !== this.contact && !hit.startsWith('pile') && Math.abs(this.v) > 0.1) { this.impacts.push({ kind: hit, v: Math.abs(this.v) }); this.tires.kick(-Math.sign(this.v) * Math.min(0.25, Math.abs(this.v) * 0.08)); }
        if (Math.abs(this.v) > 0.7) this.say('hit-' + hit, HIT_MSG[hit] || 'Le chargeur touche un obstacle. Reculez et reprenez l\'approche.', 'bad');
        // roues avant au pied du tas, à basse vitesse : le chargeur s'arrête, le message dit pourquoi
        else if (hit === 'pile-rear') this.say('pile-rear', HIT_MSG[hit], 'info');
        else if (hit === 'pile') this.say('pile-wheels', 'Les roues avant touchent le tas, et le chargeur s\'arrête. Cavez et levez le godet, puis reculez.', 'info');
        else if (hit === 'truck' && this.bucketHit() === 'truck') this.say('bucket-truck', 'Le godet touche le camion. Levez le bras {R}, puis reculez.', 'bad');
        this.v = 0;
      }
    }
    if (!hit) this.cones();
    this.contact = hit;
    this.dist += this.v * dt;
    // décélération (pour le basculement vers l'avant) : freinage seulement, pas l'arrêt brusque d'un contact
    // filtrées (≈ 0,3 s) : le transfert de masse passe par l'écrasement des pneus, il n'est pas instantané
    const kf = 1 - Math.exp(-dt / 0.3);
    this.aLong += ((hit ? 0 : clamp(decel, 0, 6)) - this.aLong) * kf; this.aLat += (this.v * psiRate - this.aLat) * kf;
    // ---- godet dans le tas : remplissage
    this.scoop(dt, curlRate, liftRate, inp, dir);
    this.carve(dt, curlRate, liftRate);
    this.blade(dt);
    this.stuck(dt, inp, dir, hit);
    // ---- déversement : le matériau qui dépasse la contenance retenue s'écoule par la lame
    this.spill(dt);
    // ---- stabilité
    this.stability(dt);
    this.tires.step(dt, this);
  }

  // contour de la machine : châssis arrière (contrepoids), roues (bande de roulement : rayon 0,8 m devant et
  // derrière chaque essieu) et châssis avant
  bodyPts() {
    const R = 0.8;
    return [[-3.5, -1.25], [-3.5, 1.25], [-1.65 - R, -1.4], [-1.65 - R, 1.4], [-1.7, -1.45], [-1.7, 1.45], [0, -1.3], [0, 1.3],
      [1.65 - R, -1.45], [1.65 - R, 1.45], [1.65, -1.45], [1.65, 1.45], [1.65 + R, -1.4], [1.65 + R, 1.4], [1.65 + R, 0]].map(([u, w]) => (u <= 0 ? this.rearPt(u, w) : this.frontPt(u, w)));
  }
  // hauteur de matériau derrière les roues arrière et sous le contrepoids (m)
  rearPile() {
    return Math.max(...[[-2.25, -1.12], [-2.25, 1.12], [-3.5, -1.1], [-3.5, 0], [-3.5, 1.1]].map(([u, w]) => this.yard.pileHeight(...this.rearPt(u, w))));
  }
  collide(pure = false) {
    const Y = this.yard, T = Y.truck;
    const body = this.bodyPts();
    for (const o of T.obstacles) if (body.some(([x, z]) => o.contains(x, z))) return 'truck';
    for (const o of Y.blocks) if (body.some(([x, z]) => o.contains(x, z))) return o.kind || 'block';
    const F = SITE.fence;
    if (body.some(([x, z]) => x < F.x0 + 0.3 || x > F.x1 - 0.3 || z < F.z0 + 0.3 || z > F.z1 - 0.3)) return 'fence';
    const bh = this.bucketHit(); if (bh) return bh;
    // roues avant dans le tas
    for (const w of [-1.12, 1.12]) { const [x, z] = this.frontPt(1.65 + 0.6 * Math.sign(this.v || 1), w); if (Y.pileHeight(x, z) > 0.75 && this.v > 0) return 'pile'; }
    // marche arrière : roues arrière ou contrepoids dans le tas
    if (this.v < 0 && this.rearPile() > 0.7) return 'pile-rear';
    // godet dans la surface de la rampe (passage du sol plat à la pente)
    // (lame et talon du godet, dans le repère incliné de la machine)
    if (this.v > 0) {
      const sp = Math.sin(this.pitch), cp = Math.cos(this.pitch);
      for (const pt of [EDGE, HEEL]) {
        const e = this.bucket(...pt), [x, z] = this.frontPt(e.x * cp - e.y * sp, 0), gh = Y.ground(x, z);
        if (gh > 0.05 && gh > this.y + e.x * sp + e.y * cp + 0.05) return 'ramp-bucket';
      }
    }
    return null;
  }
  // cônes : renversés au contact
  cones() {
    const Y = this.yard;
    const bx = this.bucket(...EDGE).x;
    const bk = [[bx, -1.5], [bx, 0], [bx, 1.5], [bx - 1.2, -1.5], [bx - 1.2, 1.5]].map(([u, w]) => this.frontPt(u, w));
    const pts = [...this.bodyPts(), ...bk];
    for (const c of Y.cones) {
      if (c.down) continue;
      if (pts.some(([x, z]) => Math.hypot(x - c.x, z - c.z) < 0.45) || this.insideMachine(c.x, c.z)) {
        c.down = true;
        this.impacts.push({ kind: 'cone', v: Math.abs(this.v) });
        const a = Math.atan2(c.z - this.jz, c.x - this.jx);
        c.g.rotation.set(Math.sin(a) * 1.4, 0, -Math.cos(a) * 1.4);
        c.g.position.y = 0.18;
        this.say('cone', 'Un cône est renversé. Gardez une distance avec les obstacles et regardez dans la direction de la marche.', 'bad');
      }
    }
  }
  insideMachine(x, z) {
    // point dans le rectangle du châssis arrière ou avant (godet compris)
    const loc = (px, pz, a) => { const dx = px - this.jx, dz = pz - this.jz, c = Math.cos(a), s = Math.sin(a); return [dx * c - dz * s, dx * s + dz * c]; };
    const [u1, w1] = loc(x, z, this.psi); if (u1 > -3.5 && u1 < 0 && Math.abs(w1) < 1.3) return true;
    const [u2, w2] = loc(x, z, this.psi + this.gamma); if (u2 > 0 && u2 < this.bucket(...EDGE).x && Math.abs(w2) < 1.5) return true;
    return false;
  }

  // Remplissage : la quantité dépend de la technique (le godet pousse dans le tas avec la force de traction, et il
  // cave), pas de la vitesse d'entrée. Godet à plat, pousser dans le tas suffit : le godet se remplit jusqu'à ce qu'il
  // retient à cet angle (presque à ras) ; caver en poussant le remplit plus vite et le rend comble.
  scoop(dt, curlRate, liftRate, inp, dir) {
    const e = this.bucket(...EDGE), ey = e.y;
    const P = this.yard.pileAt(...this.frontPt(e.x + 0.15, 0)) || this.yard.pile;
    let depth = 0;
    const room = this.heldMax() - this.load;
    for (let k = -3; k <= 3; k++) {
      const [x, z] = this.frontPt(e.x + 0.15, k * 0.43);
      depth += clamp(P.height(x, z) - ey, 0, 1.3);
    }
    depth /= 7;
    this.pileDepth = depth;
    const was = this.inPile;
    this.inPile = depth > 0.05;
    this.scraping = false;
    if (!this.inPile) return;
    // entrée dans le tas trop rapide : choc, conseil
    if (!was && this.v > 4 / 3.6) { this.say('pile-fast', 'Approchez le tas lentement, en ligne droite.', 'warn'); }
    // poussée : marche avant engagée, frein relâché (même si le chargeur est presque arrêté par le tas)
    const push = dir > 0 && !this.park && inp.brake < 0.3 ? 0.55 + 0.45 * inp.throttle : 0;
    const curl = Math.max(0, curlRate), up = Math.max(0, liftRate) * 4;   // lever dans le tas remplit aussi
    if (room <= 0.01) {
      if (push > 0 && this.v < 0.3) this.say('full', this.load > BUCKET_CAP * 0.95 ? 'Le godet est plein. Cavez le godet {T}, levez-le un peu {R}, puis reculez {Q}.' : 'Le godet est plein pour cet angle. Cavez le godet {T} pour le remplir davantage.', 'info');
      return;
    }
    // caver ou lever en poussant : la lame arrache une bande étroite juste devant elle (le reste entre par l'avance : carve)
    const sweep = curl * 0.9 + (push > 0 ? up * 0.8 : 0);
    if (sweep <= 0) return;
    const want = Math.min(room, depth * 3.2 * sweep * dt);
    const a = this.psi + this.gamma, c = Math.cos(a), s = Math.sin(a);
    const test = (x, z) => { const dx = x - this.jx, dz = z - this.jz, u = dx * c - dz * s, w = dx * s + dz * c; return u > e.x - 0.1 && u < e.x + 0.45 && Math.abs(w) < 1.5; };
    // lame au sol : les dents raclent jusqu'au sol, il ne reste pas de couche sous le godet
    const got = P.take(test, ey < 0.06 ? 0.005 : ey + 0.02, want);
    if (got > 0) { if (this.load < 0.05) this.mat = P; this.load += got; }
  }

  // Place du godet dans le matériau : sur sa largeur, de la lame au talon, rien ne dépasse le fond du godet. Ce qui s'y
  // trouve entre dans le godet (il avance, cave ou lève) ; ce qui dépasse la charge (elle monte de la lame vers le dos) est
  // poussé devant la lame. Les côtés et le dos retiennent le tas ; l'ouverture laisse le matériau s'ébouler vers la lame.
  carve(dt, curlRate, liftRate) {
    const e = this.bucket(...EDGE), t = this.bucket(...HEEL), [mx, mz] = this.frontPt(e.x, 0);
    const P = this.yard.pileAt(mx, mz), low = Math.min(e.y, t.y);
    for (const q of this.yard.piles) if (q !== P) q.setWall(null);
    if (!P) return;
    // en reculant, godet peu chargé, la lame traîne le matériau (raclage) : pas de parois
    if (low > 1.5 || this.y > 0.03 || Math.abs(this.pitch) > 0.01 || (this.v < -0.01 && (!this.inPile || this.load < 0.5 * this.heldMax()))) { P.setWall(null); return; }
    const a = this.psi + this.gamma, c = Math.cos(a), s = Math.sin(a), W = 1.5, A = P.cell * P.cell, H = P.h;
    const floor = (u) => { const y = t.y + (e.y - t.y) * clamp((u - t.x) / Math.max(0.05, e.x - t.x), 0, 1); return y < 0.06 ? 0.005 : y; };
    const room = Math.max(0, this.heldMax() - this.load), heap = 0.45 * clamp(this.load / Math.max(0.1, this.heldMax()), 0, 1);
    const fills = this.v > 0.01 || (this.v > -0.01 && (curlRate > 0 || liftRate > 0));
    const R = e.x + 1.2 + W, cells = [], front = [], wall = [], mouth = [];
    let vol = 0, Wt = 0;
    P.each(this.jx - R, this.jx + R, this.jz - R, this.jz + R, (k, x, z, edge) => {
      const dx = x - this.jx, dz = z - this.jz, u = dx * c - dz * s, w = dx * s + dz * c;
      if (Math.abs(w) > W || u < t.x || u > e.x + 1.5) return;
      if (u > e.x) { if (u < e.x + 0.4) mouth.push(k); if (u > e.x + 0.1 && !edge) { const q = e.x + 1.6 - u; front.push([k, q]); Wt += q; } return; }
      wall.push(k);
      const ex = H[k] - floor(u) - heap * (e.x - u);
      if (ex > 0.004) { cells.push([k, ex]); vol += ex * A; }
    });
    const back = this.v < -0.01;
    P.setWall(wall, back ? [] : mouth);
    if ((!fills && !back) || vol <= 1e-5) return;
    // en reculant, le matériau éboulé contre la charge reste au tas (déplacé peu à peu, sans saut)
    const inB = back ? 0 : Math.min(vol, room), push = Wt ? (vol - inB) * (back ? Math.min(1, 4 * dt) : 1) : 0, f = (inB + push) / vol;
    if (f <= 1e-6) return;
    for (const [k, ex] of cells) H[k] -= ex * f;
    if (push > 0) for (const [k, q] of front) H[k] += push * q / Wt / A;
    if (inB > 0) { if (this.load < 0.05) this.mat = P; this.load += inB; }
    P.dirty = true; P.active = Math.max(P.active, 60);
  }

  // Raclage (demande du 20 déc. 2026) : le godet bas déplace le matériau qui dépasse sa lame, sur sa largeur (3 m).
  //  - en marche avant, le matériau coupé entre dans le godet tant qu'il a de la place ; le reste (godet plein, ou lame
  //    vers le bas : le godet retient peu) est poussé devant la lame ; en marche arrière, la lame le traîne vers le chargeur ;
  //  - derrière la lame, il reste une couche à la hauteur de la lame : lame au sol, la surface est raclée ; lame
  //    levée de 10 cm, le matériau s'étend en couche de 10 cm. L'éboulement (angle de talus) étale le bourrelet.
  //  - au-delà de 1,2 m au-dessus de la lame (le tas), le matériau résiste : le godet se remplit en poussant et en cavant
  //    (scoop), et le tas arrête le chargeur, comme avant.
  blade(dt) {
    const v = this.v, ds = Math.abs(v) * dt;
    if (ds < 1e-4 || this.y > 0.03 || Math.abs(this.pitch) > 0.01) { this.scrapeRate = 0; return; }
    const e = this.bucket(...EDGE), lvl = e.y < 0.06 ? 0.005 : e.y + 0.01;
    if (lvl > 1.0) { this.scrapeRate = 0; return; }
    const sg = Math.sign(v);
    const a = this.psi + this.gamma, c = Math.cos(a), s = Math.sin(a), W = 1.5;
    const loc = (x, z) => { const dx = x - this.jx, dz = z - this.jz; return [dx * c - dz * s, dx * s + dz * c]; };
    // bande coupée (balayée par la lame pendant ce pas) et bande où le matériau s'accumule, dans le sens de la marche
    const cut = sg > 0 ? [e.x - 0.05, e.x + 0.05 + ds] : [e.x - 0.05 - ds, e.x + 0.05];
    const put = sg > 0 ? [cut[1], cut[1] + 0.6] : [cut[0] - 0.6, cut[0]];
    const reach = Math.max(Math.abs(cut[0]), Math.abs(put[1]), Math.abs(put[0])) + W + 0.5;
    const P = this.yard.pileAt(...this.frontPt(e.x, 0));
    this.scrapeRate = 0;
    if (!P) return;
    const A = P.cell * P.cell, H = P.h, from = [], to = [];
    let vol = 0, Wt = 0;
    P.each(this.jx - reach, this.jx + reach, this.jz - reach, this.jz + reach, (k, x, z, edge) => {
      const [u, w] = loc(x, z);
      if (Math.abs(w) > W) return;
      if (u >= cut[0] && u <= cut[1]) {
        const ex = H[k] - lvl;
        if (ex > 0.005 && ex < 1.2) { from.push([k, ex]); vol += ex * A; }
      } else if (u > put[0] && u < put[1] && !edge) {
        const q = 1 - Math.abs(u - (put[0] + put[1]) / 2) / 0.3 * 0.5;
        to.push([k, q]); Wt += q;
      }
    });
    if (vol <= 1e-5) return;
    // en marche avant, le godet prend ce que la lame coupe tant qu'il a de la place (godet à plat ou cavé : couche
    // étendue, petite butte) ; il pousse seulement le reste devant lui
    const room = sg > 0 ? Math.max(0, this.heldMax() - this.load) : 0;
    const inB = Math.min(vol, room), push = Wt ? vol - inB : 0, f = (inB + push) / vol;
    if (f <= 1e-6) return;
    for (const [k, ex] of from) H[k] -= ex * f;
    if (push > 0) for (const [k, q] of to) H[k] += push * q / Wt / A;
    if (inB > 0) { if (this.load < 0.05) this.mat = P; this.load += inB; }
    P.dirty = true; P.active = Math.max(P.active, 60);
    this.scraping = push > 1e-5; this.scrapeRate = push / dt;
  }

  // godet enfoncé dans le tas : la résistance du matériau arrête le chargeur (pas plein, pas de contact des
  // roues). Un message par arrêt.
  stuck(dt, inp, dir, hit) {
    // dents plantées dans le sol, chargeur arrêté : un message dit quoi faire
    if (this.dug && dir > 0 && !this.park && Math.abs(this.v) < 0.05) {
      this.dugT = (this.dugT || 0) + dt;
      if (this.dugT > 1.2 && !this.dugSaid) { this.dugSaid = true; this.say('dug-in', 'Les dents du godet sont plantées dans le sol : le chargeur s\'arrête. Remettez le godet à plat {T}.', 'info'); }
    } else { this.dugT = 0; if (!this.dug) this.dugSaid = false; }
    const pushing = dir > 0 && !this.park && inp.brake < 0.3 && this.inPile && !hit;
    if (!pushing || this.v > 0.3) { this.stuckT = 0; if (!this.inPile || this.v > 0.3) this.stuckSaid = false; return; }
    const filling = (this.load - (this.stuckLoad ?? this.load)) / dt > 0.08; this.stuckLoad = this.load;
    if (Math.abs(this.v) > 0.05 || filling || this.load >= this.heldMax() - 0.02) { this.stuckT = 0; return; }
    this.stuckT = (this.stuckT || 0) + dt;
    if (this.stuckT > 1 && !this.stuckSaid) {
      this.stuckSaid = true;
      this.say('pile-stuck', 'Le tas résiste : le godet est enfoncé. Cavez {T} et levez un peu le godet {R} en poussant, ou appuyez plus sur l\'accélérateur {W}.', 'info');
    }
  }

  // position d'un point dans le repère du camion : u le long du camion, w en travers (+ = côté opposé au chargeur)
  truckLocal(x, z) {
    const T = this.yard.truck, [u, w] = T.bed.local(x, z), [, wj] = T.bed.local(this.jx, this.jz);
    return [u, wj < 0 ? w : -w];
  }

  spill(dt) {
    const max = this.heldMax();
    const Y = this.yard, T = Y.truck;
    const ini = this.initiation(), margin = ini ? 0.6 : 0.3, minH = ini ? 2.0 : 2.2;
    // aide : le point de versement serait au-dessus de la benne
    {
      const lip = this.bucket(...EDGE), [x, z] = this.frontPt(lip.x - 0.1, 0);
      this.overBed = !T.away && T.bed.contains(x, z, margin) && lip.y > minH;
    }
    if (this.load <= max + 1e-4) { this.pouring = 0; return; }
    const q = Math.min(this.load - max, 1.8 * dt);
    this.load -= q;
    this.pouring = q / dt;
    // le matériau quitte la lame et tombe juste en dessous
    const lip = this.bucket(...EDGE);
    const [x, z] = this.frontPt(lip.x - 0.1, 0);
    // jet visible : il sort par-dessus le bord avant de la lame, entre les dents (repère du godet : suit
    // l'angle du godet et la hauteur du bras), et part dans le sens du fond du godet
    const out = this.bucket(...POUR_EDGE), inb = this.bucket(1.3, -0.5), [ox, oz] = this.frontPt(out.x, 0);
    const dl = Math.hypot(out.x - inb.x, out.y - inb.y) || 1;
    this.pourAt = [ox, out.y, oz];
    this.pourDir = [(out.x - inb.x) / dl, (out.y - inb.y) / dl];
    const [tu, tw] = this.truckLocal(x, z);
    const nearTruck = !T.away && Math.abs(tu) < T.bed.hx + 1.5 && Math.abs(tw) < T.bed.hz + 2.5;
    if (!T.away && T.bed.contains(x, z, margin) && lip.y > minH) {
      const room = Math.max(0, T.cap * 1.15 - T.vol), put = Math.min(q, room);
      Y.setTruckLoad(T.vol + put, this.mat && this.mat.color);
      this.delivered.truck += put * this.density();
      if (put < q) this.delivered.spilt += (q - put) * this.density();
      if (T.vol >= T.cap && !T.away) { Y.truckLeave(); this.say('truck-full', 'La benne est pleine. Le camion part, puis un camion vide recule à sa place.', 'good'); }
      this.pourInto = 'truck';
    } else if (nearTruck) {
      this.delivered.spilt += q * this.density(); this.pourInto = 'spill';
      if (T.bed.contains(x, z, margin + 0.4) && lip.y <= minH) this.say('spill-low', 'Le godet est trop bas. Levez le godet plus haut que les rebords de la benne {R}.', 'bad');
      else if (Math.abs(tu) > T.bed.hx + margin) this.say('spill-end', 'Le matériau tombe au bout de la benne. Placez le godet au-dessus du centre de la benne.', 'bad');
      else if (tw > 0) this.say('spill-over', 'Le matériau passe par-dessus la benne. Reculez un peu, puis déversez.', 'bad');
      else this.say('spill-short', 'Le matériau tombe avant la benne. Avancez un peu plus, godet levé.', 'bad');
    } else if (Y.hopper.bed.contains(x, z, margin * 0.5) && lip.y > Y.hopper.top + 0.15) {
      Y.hopper.vol += q; this.delivered.hopper = (this.delivered.hopper || 0) + q * this.density(); this.pourInto = 'hopper';
    } else if (Y.hopper.bed.contains(x, z, 1.2)) {
      this.delivered.spilt += q * this.density(); this.pourInto = 'spill';
      this.say(lip.y <= Y.hopper.top + 0.15 ? 'hopper-low' : 'hopper-off', lip.y <= Y.hopper.top + 0.15 ? 'Le godet est trop bas. Levez le godet plus haut que le bord de la trémie {R}.' : 'Le matériau tombe à côté de la trémie. Placez le godet au-dessus du centre de la trémie.', 'bad');
    } else if (Y.zone.inside(x, z, 0.8)) {
      Y.zone.add(x, z, q); this.delivered.zone += q * this.density(); this.pourInto = 'zone';
    } else if (Y.pileAt(x, z) && Y.pileAt(x, z).inside(x, z, 0.8)) {
      // autour du tas, le matériau reste au sol : on peut l'étendre (raclage) ou le reprendre
      const P = Y.pileAt(x, z), onPile = P.height(x, z) > 0.6;
      P.add(x, z, q); this.pourInto = 'pile';
      if (Math.abs(this.v) > 0.3) this.say('spill', 'Du matériau tombe du godet pendant le déplacement. Gardez le godet cavé pendant le transport {T}.', 'bad');
      else if (this.inPile) { /* déversé dans le tas */ }
      else if (onPile) this.say('spill-pile', 'Le matériau retombe sur le tas.', 'info');
      else this.say('drop-ground', 'Le matériau est déposé au sol. Pour l\'étendre, reculez lame au sol {Q}. Pour le reprendre, avancez dedans godet à plat {W}.', 'info');
    } else {
      this.delivered.spilt += q * this.density(); this.pourInto = 'spill';
      if (Math.abs(this.v) > 0.3) this.say('spill', 'Du matériau tombe du godet pendant le déplacement. Gardez le godet cavé pendant le transport {T}.', 'bad');
      else if (this.load > 0.3) this.say('spill-ground', 'Déversez seulement dans la benne du camion ou dans l\'aire de dépôt.', 'bad');
    }
  }

  stability(dt) {
    const b = BALANCE.compute({ lift: this.lift, curl: this.curl, gamma: this.gamma, loadKg: this.loadMass(),
      aLong: this.aLong, aLat: this.aLat, pitch: this.pitch, forward: this.v > 0.1 });
    this.bal = b;
    // filtre (la machine réagit avec un peu de retard)
    const k = 0.12;
    this.stab.front += (b.front - this.stab.front) * k;
    this.stab.side += (b.side - this.stab.side) * k;
    this.cgH = b.cg.h;
    this.tipDyn(dt, b);
  }

  // Roulis : la machine pivote d'abord sur un côté du triangle (roue avant – axe d'oscillation de l'essieu
  // arrière) : la roue avant du côté opposé se soulève. Après 10°, l'essieu arrière arrive en butée : elle pivote
  // sur la ligne roue avant – roue arrière, plus large. Passé le point de non-retour (centre de gravité au-dessus
  // de cette ligne), elle se renverse. Avant ce point, si l'opérateur ralentit ou redresse, elle retombe sur ses
  // roues. Tangage : la machine pivote sur l'essieu avant, les roues arrière se soulèvent ; le godet au sol
  // l'arrête.
  tipDyn(dt, b) {
    const h = Math.max(0.5, b.cg.h), Ln = b.lines;
    // accélération d'inertie vers une ligne : déplacement du centre de gravité × g / h
    const acc = (dd, th, kk) => pivotAccel(th, dd[0], h, G * (dd[0] - dd[1]) / h, kk);
    // ---- côté
    if (this.pitchTip <= 0) {
      if (this.roll <= 0) {
        const dir = b.sideDir;
        if (acc(Ln[dir].tri, 0, K_ROLL) > 0) { this.rollDir = dir; this.roll = 1e-4; this.rollVel = 0; }
      }
      if (this.roll > 0) {
        const L2 = Ln[this.rollDir], st = AXLE_STOP;
        const a1 = acc(L2.tri, Math.min(this.roll, st), K_ROLL);
        let a;
        if (this.roll < st) a = a1;
        else {
          const a2 = acc(L2.quad, this.roll - st, K_ROLL);
          // appuyé sur la butée : il y reste tant que l'inertie le tient penché, sinon il revient
          if (this.roll <= st + 1e-4 && a2 <= 0 && this.rollVel <= 0) { a = a1 > 0 ? 0 : a1; if (a1 > 0) this.rollVel = 0; } else a = a2;
        }
        const before = this.roll;
        this.rollVel += a * dt;
        this.rollVel *= Math.exp(-0.6 * dt);      // pneus et essieu : un peu d'amortissement
        this.roll += this.rollVel * dt;
        if (before < st && this.roll >= st && this.rollVel > 0) {
          // arrivée sur la butée : choc amorti par la roue arrière extérieure
          this.rollVel *= 0.35;
          if (acc(L2.quad, 0, K_ROLL) <= 0 && this.rollVel < 0.25) { this.roll = st; this.rollVel = 0; }
          this.impacts.push({ kind: 'stop', v: 0.6 });
        }
        if (this.roll <= 0) {
          if (this.rollVel < -0.25) { this.impacts.push({ kind: 'drop', v: -this.rollVel * 3 }); this.tires.kick(0); }
          this.roll = 0; this.rollVel = 0; this.liftWarned = false;
        }
        if (this.roll > 0.02 && !this.liftWarned) {
          this.liftWarned = true;
          this.say('wheel-lift', 'Une roue avant quitte le sol : le chargeur commence à se renverser. Ralentissez {S}, redressez l\'articulation et abaissez le godet {F}.', 'bad');
        }
        const noReturn = st + Math.atan2(Math.max(0, L2.quad[0]), h);
        if (!this.tip && this.roll > noReturn) this.tip = { kind: 'side', t: 0, dir: this.rollDir, h, d: L2.quad[0] };
      }
    }
    // ---- avant (sur l'essieu avant)
    if (this.roll <= 0) {
      const F = Ln.front, ap = acc(F, this.pitchTip, K_PITCH);
      if (this.pitchTip > 0 || ap > 0) {
        // le godet touche le sol : la machine s'appuie dessus
        const lip = this.bucket(...EDGE), maxP = clamp(Math.atan2(Math.max(0, this.bucketLow() + 0.05), Math.max(0.6, lip.x - L)), 0.02, 0.6);
        this.pitchVel += ap * dt;
        this.pitchVel *= Math.exp(-0.6 * dt);
        this.pitchTip += this.pitchVel * dt;
        if (this.pitchTip >= maxP) {
          if (this.pitchVel > 0.3) this.impacts.push({ kind: 'drop', v: this.pitchVel * 3 });
          this.pitchTip = maxP; this.pitchVel = Math.min(0, this.pitchVel);
          if (maxP >= 0.55 && !this.tip) this.tip = { kind: 'front', t: 0, dir: 1, h, d: F[0] };
        }
        if (this.pitchTip <= 0) {
          if (this.pitchVel < -0.25) { this.impacts.push({ kind: 'drop', v: -this.pitchVel * 3 }); this.tires.kick(0.05); }
          this.pitchTip = 0; this.pitchVel = 0; this.rearWarned = false;
        }
        if (this.pitchTip > 0.02 && !this.rearWarned) {
          this.rearWarned = true;
          this.say('rear-lift', 'Les roues arrière quittent le sol : le chargeur bascule vers l\'avant. Abaissez le godet au sol {F}.', 'bad');
        }
      }
    }
  }

  // après le point de non-retour : la machine finit de tomber (pesanteur seule)
  fall(dt) {
    const T = this.tip, k = T.kind === 'side' ? K_ROLL : K_PITCH;
    if (T.kind === 'side') {
      if (this.roll >= ROLL_GROUND) { T.down = (T.down || 0) + dt; return; }
      this.rollVel += Math.max(0.5, pivotAccel(this.roll - AXLE_STOP, T.d, T.h, 0, k)) * dt;
      this.roll = Math.min(ROLL_GROUND, this.roll + this.rollVel * dt);
      if (this.roll >= ROLL_GROUND) this.impacts.push({ kind: 'drop', v: 8 });
    } else {
      T.down = (T.down || 0) + dt;
    }
  }

  // hauteur et tangage sur la rampe : hauteur du sol sous l'essieu arrière et sous l'essieu avant
  groundPose() {
    const Y = this.yard, [xr, zr] = this.rearPt(-L, 0), [xf, zf] = this.frontPt(L, 0);
    const hr = Y.ground(xr, zr), hf = Y.ground(xf, zf);
    this.pitch = Math.atan2(hf - hr, 2 * L);
    this.y = (hr + hf) / 2;
    this.onSlope = Math.abs(this.pitch) > 0.03;
  }

  // vitesse en km/h
  kmh() { return this.v * 3.6; }
  articulationDeg() { return this.gamma / DEG; }
}

export { WHEEL_R };

// Simulateur de conduite : aide à l'approche (comme l'aide à l'approche des palettes du chariot élévateur).
//
// Quand le godet arrive près d'un tas, de la benne du camion ou de la trémie, un panneau s'ouvre à droite :
//  - une petite vue de côté, à la hauteur du godet : on voit le godet et le bord du tas ou de la benne ;
//  - des repères : distance, hauteur du godet par rapport au bord, angle du godet, vitesse.
// Dans la réalité, l'opérateur n'a pas ces repères : ils montrent ce qu'il doit surveiller pendant l'approche.
// Le panneau reste 1,5 s après la perte de la cible (pas de clignotement). Coût : une image de 320 × 180 px
// par image du simulateur, seulement quand le panneau est ouvert.
import * as THREE from 'three';
import { SITE } from './sim-site.js';
import { bucketState } from './sim-godet-view.js';

const BED_TOP = 2.45;       // bord de la benne du camion (m)
const nf = (v, d = 1) => v.toFixed(d).replace('.', ',');
const cm = (m) => Math.max(1, Math.round(Math.abs(m) * 100));
const NAME = { pile: 'Tas', truck: 'Benne du camion', hopper: 'Trémie' };
const MAT = { gravier: 'gravier', sable: 'sable', pierre: 'pierre concassée' };

export class Approach {
  constructor(drive) {
    this.d = drive;
    this.el = document.getElementById('dr-apr');
    this.view = this.el && this.el.querySelector('.apr-view');
    this.cam = new THREE.PerspectiveCamera(42, 16 / 9, 0.1, 120);
    this.T = null; this.hold = 0; this.html = '';
  }

  // cible devant le godet : tas, benne ou trémie, à moins de 1,5 m + 3,5 s de route (même règle que la caméra)
  detect() {
    const S = this.d.sim, Y = this.d.yard;
    if (S.v < -0.05) return null;
    const a = S.psi + S.gamma, fx = Math.cos(a), fz = -Math.sin(a);
    const b = S.bucket(1.75, -0.52), [bx, bz] = S.frontPt(b.x, 0);
    const H = SITE.hopper;
    const reach = 2.5 + Math.max(0, S.v) * 3.5;
    for (let d = -0.6; d <= reach; d += 0.2) {
      const x = bx + fx * d, z = bz + fz * d;
      if (Y.pileHeight(x, z) > 0.25) return { kind: 'pile', gap: Math.max(0, d), x, z, fx, fz, bx, bz };
      if (Y.truck.bed.contains(x, z, 0.15)) return { kind: 'truck', gap: Math.max(0, d), x, z, fx, fz, bx, bz };
      if (Math.abs(x - H.x) < H.half + 0.2 && Math.abs(z - H.z) < H.half + 0.2) return { kind: 'hopper', gap: Math.max(0, d), x, z, fx, fz, bx, bz };
    }
    if (S.inPile) return { kind: 'pile', gap: 0, x: bx, z: bz, fx, fz, bx, bz };
    return null;
  }

  // visite guidée de l'écran (src/tour.js) : le panneau s'affiche avec un exemple (un tas à 2 m devant le godet)
  demo(on) {
    this.demoOn = !!on;
    if (!on) { this.hold = 0; this.on = false; if (this.el) this.el.classList.add('hidden'); }
  }
  example() {
    const S = this.d.sim, a = S.psi + S.gamma, fx = Math.cos(a), fz = -Math.sin(a);
    const b = S.bucket(1.75, -0.52), [bx, bz] = S.frontPt(b.x, 0);
    return { kind: 'pile', gap: 2, x: bx + fx * 2, z: bz + fz * 2, fx, fz, bx, bz };
  }

  update(dt, playing) {
    if (!this.el) return;
    const T = this.demoOn ? this.example() : playing ? this.detect() : null;
    this.hold = T ? 1.5 : Math.max(0, this.hold - dt);
    if (T) this.T = T;
    const on = (playing || this.demoOn) && (!!T || this.hold > 0) && !!this.T;
    this.el.classList.toggle('hidden', !on);
    this.on = on;
    if (!on) { this.cover(false); return; }
    this.place();
    const S = this.d.sim, A = this.T, kmh = Math.abs(S.kmh()), low = S.carryHeight(), bs = bucketState(S);
    // Pas de distance ni d'état du godet ici (demande 230) : la vue du godet, juste à côté, donne la distance
    // (pneu ou godet ↔ camion, en couleur) et l'état du godet. Ici : seulement les points à vérifier.
    const chips = [];
    if (A.kind === 'pile') {
      chips.push(low < 0.15 ? ['ok', 'Godet', '✓ Au sol'] : ['bad', 'Godet · abaissez', `↓ ${cm(low)} cm`]);
      chips.push(bs.kind === 'flat' || bs.kind === 'pile' ? ['ok', 'Angle', bs.kind === 'pile' ? '✓ Dans le tas' : '✓ À plat'] : ['warn', 'Angle · mettez à plat', bs.txt]);
      chips.push(kmh <= 5 ? ['ok', 'Vitesse', '✓ Lente'] : ['bad', 'Vitesse · ralentissez', `${Math.round(kmh)} km/h`]);
    } else {
      const top = A.kind === 'truck' ? BED_TOP : SITE.hopper.top, m = low - top;
      chips.push(m > 0.1 ? ['ok', 'Hauteur', `✓ ${cm(m)} cm au-dessus`] : ['bad', 'Hauteur · levez', `↑ ${cm(0.1 - m)} cm`]);
      // godet chargé, pas assez cavé, avant d'être au-dessus de la benne : le matériau tomberait en levant
      if (S.load > 0.05 && S.curl < 0.15 && !S.overBed && !(S.pouring > 0)) chips.push(['warn', 'Godet', 'Cavez avant de lever']);
      chips.push(kmh <= 3 ? ['ok', 'Vitesse', '✓ Très lente'] : ['bad', 'Vitesse · ralentissez', `${Math.round(kmh)} km/h`]);
    }
    const html = chips.map(([c, k, v]) => `<div class="ap-chip ${c}"><small>${k}</small><b>${v}</b></div>`).join('');
    if (html !== this.html) { this.html = html; this.el.querySelector('.apr-chips').innerHTML = html; }
    const pl = A.kind === 'pile' && this.d.yard.pileAt ? this.d.yard.pileAt(A.x, A.z) : null;
    const nm = A.kind === 'pile' ? `Tas${pl && pl.name ? ' de ' + (MAT[pl.name] || pl.name) : ''}` : NAME[A.kind];
    const t = this.el.querySelector('.apr-name'); if (t.textContent !== nm) t.textContent = nm;
  }

  // sous le plan du chantier ; s'il manque de place au-dessus des commandes du bas, à gauche du plan. Là aussi, il
  // reste au-dessus des commandes (téléphone : le manche et les pédales) : son image se réduit, les pastilles restent
  // entières (demande 237).
  place() {
    const el = this.el, par = el.offsetParent, map = document.getElementById('dr-map'), v = this.view;
    if (!par || !map || map.offsetParent === null) return;
    const P = par.getBoundingClientRect(), m = map.getBoundingClientRect(), w = el.offsetWidth;
    const vNat = Math.round(v.offsetWidth * 9 / 16), h = el.offsetHeight - v.offsetHeight + vNat;   // hauteur avec l'image entière
    const floor = (l, r) => (this.d.floorUnder ? this.d.floorUnder(l, r) + 10 : innerHeight);
    let top = m.bottom + 8, right = P.right - m.right, vh = '';
    // ordinateur (layoutDesk, src/sim.js) : colonne de droite, sous le plan, même largeur ; s'il manque de place,
    // l'image se réduit, puis le plan se retire le temps de l'aide (comme le chariot)
    if (this.d.deskWas) {
      const lim = floor(m.left, m.right) - 8, cover = top + h - (vNat - 48) > lim;
      if (cover) top = m.top;
      if (top + h > lim) vh = `${Math.max(48, vNat - (top + h - lim))}px`;
      this.cover(cover);
    } else if (top + h > floor(m.right - w, m.right) - 8) {
      top = m.top; right = P.right - m.left + 8;
      const room = floor(P.right - right - w, P.right - right) - 8 - top;
      if (h > room) vh = `${Math.max(48, vNat - (h - room))}px`;
    }
    if (v.style.height !== vh) v.style.height = vh;
    const css = { top: `${Math.round(top - P.top)}px`, right: `${Math.round(right)}px` };
    for (const k in css) if (el.style[k] !== css[k]) el.style[k] = css[k];
  }

  // plan retiré le temps de l'aide (ordinateur, hauteur insuffisante)
  cover(on) {
    const map = document.getElementById('dr-map');
    if (map && map.classList.contains('apr-cover') !== on) map.classList.toggle('apr-cover', on);
  }

  // vue de côté (côté gauche de l'opérateur), à la hauteur du godet, vers l'espace godet ↔ cible
  draw(r) {
    if (!this.on || !this.view) return;
    const b = this.view.getBoundingClientRect();
    if (b.width < 20 || b.height < 20) return;
    const S = this.d.sim, A = this.T, c = this.cam;
    const g = Math.min(A.gap, 2.5);
    const mx = A.bx + A.fx * g * 0.5, mz = A.bz + A.fz * g * 0.5;   // milieu godet ↔ cible
    const bk = S.bucket(0.9, 0.1), y = Math.max(0.6, S.y + bk.y);
    const side = -1, dist = 5.2;
    c.position.set(mx - A.fz * side * -dist - A.fx * 1.2, y + 1.3, mz + A.fx * side * -dist - A.fz * 1.2);
    c.lookAt(mx + A.fx * 0.4, y - 0.2, mz + A.fz * 0.4);
    c.aspect = b.width / b.height; c.updateProjectionMatrix();
    const H = innerHeight, x = Math.round(b.left), yy = Math.round(H - b.bottom), w = Math.round(b.width), h = Math.round(b.height);
    const auto = r.autoClear;
    r.setViewport(x, yy, w, h); r.setScissor(x, yy, w, h); r.setScissorTest(true);
    r.autoClear = true;
    r.render(this.d.app.scene, c);
    r.setScissorTest(false); r.setViewport(0, 0, innerWidth, H); r.autoClear = auto;
  }
}

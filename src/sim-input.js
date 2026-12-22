// Simulateur de conduite : entrées. Clavier, manette (Gamepad API, disposition standard Xbox, voir
// gamepad.js) et commandes à l'écran (souris et tactile : boutons maintenus).
// Sortie de get() : { throttle 0..1, brake 0..1, steer −1..1 (+ = vers la gauche), lift −1..1
// (+ = lever), curl −1..1 (+ = caver) }. Les actions ponctuelles (sélecteur de marche, frein de stationnement,
// caméra…) passent par onAction(nom).
import { findGamePad } from './gamepad.js';

const KEY_ACTIONS = {
  KeyE: 'gear-AV', KeyX: 'gear-N', KeyQ: 'gear-AR', Digit1: 'range-1', Digit2: 'range-2', Numpad1: 'range-1', Numpad2: 'range-2',
  KeyP: 'park', KeyB: 'belt', KeyC: 'camera', KeyH: 'horn', Tab: 'help', Escape: 'esc', KeyM: 'mute',
};
// boutons de la manette (disposition standard) : action au moment de l'appui.
// Affichage ⧉ (8) = aide-mémoire ; Menu ☰ (9) = pause (jamais « quitter » d'un seul bouton)
const PAD_ACTIONS = { 0: 'horn', 1: 'belt', 2: 'park', 3: 'camera', 4: 'gear-down', 5: 'gear-up', 8: 'help', 9: 'pause', 12: 'range-2', 13: 'range-1' };

export class SimInput {
  constructor() {
    this.keys = new Set();
    this.hold = {};
    this.handlers = [];
    this.padPrev = [];
    this.active = false;
    this.lastDevice = null;   // 'clavier', 'manette', 'tactile' ou 'souris' : rien avant le premier geste (dev() suit alors l'écran)
    this.stick = { lift: 0, curl: 0 };   // manche du godet à l'écran (tactile)
    this.kbBrake = 0; this.kbT = 0;
    this.padId = null;
    addEventListener('keydown', (e) => {
      if (!this.active) return;
      if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(e.code)) e.preventDefault();
      if (!e.repeat && KEY_ACTIONS[e.code]) this.fire(KEY_ACTIONS[e.code]);
      this.keys.add(e.code);
      this.lastDevice = 'clavier';
    });
    addEventListener('keyup', (e) => this.keys.delete(e.code));
    addEventListener('blur', () => { this.keys.clear(); this.hold = {}; });
  }
  onAction(fn) { this.handlers.push(fn); }
  fire(a) { for (const h of this.handlers) h(a); }
  reset() { this.keys.clear(); this.hold = {}; this.stick.lift = 0; this.stick.curl = 0; this.kbBrake = 0; }

  // hors conduite (fiche de départ) : la manette dont on se sert devient l'appareil affiché ; aucune action n'est lancée
  sense() {
    const gp = findGamePad();
    if (gp && (gp.buttons.some((x) => x && x.pressed) || gp.axes.some((v) => Math.abs(v) > 0.5))) this.lastDevice = 'manette';
    return gp;
  }

  // manette : manches avec courbe progressive (petit mouvement = petite commande)
  pad() {
    const gp = findGamePad();
    // manette branchée ou débranchée : l'interface affiche un message (et met en pause au débranchement)
    const id = gp ? gp.id : null;
    if (id !== this.padId) { const was = this.padId; this.padId = id; if (id) { this.lastDevice = 'manette'; this.fire('pad-on'); } else if (was) this.fire('pad-off'); }
    if (!gp) return null;
    const b = gp.buttons.map((x) => !!(x && x.pressed));
    b.forEach((on, i) => { if (on && !this.padPrev[i] && PAD_ACTIONS[i]) this.fire(PAD_ACTIONS[i]); });
    this.padPrev = b;
    const prog = (v, k = 1.6) => { const a = Math.abs(v || 0); return a < 0.15 ? 0 : Math.sign(v) * ((a - 0.15) / 0.85) ** k; };
    const r = {
      steer: -prog(gp.axes[0]),                       // manche gauche : à gauche = articuler vers la gauche
      throttle: (gp.buttons[7]?.value || 0) ** 1.4,   // gâchette droite
      brake: gp.buttons[6]?.value || 0,               // gâchette gauche
      lift: prog(gp.axes[3], 1.2),                    // manche droit : tirer vers soi = lever, pousser = abaisser
      curl: -prog(gp.axes[2], 1.2),                   // manche droit : à gauche = caver, à droite = déverser
    };
    if (Object.values(r).some((v) => Math.abs(v) > 0.05) || b.some(Boolean)) this.lastDevice = 'manette';
    // pavé directionnel ← → : tourner la caméra autour du chargeur
    r.camYaw = (b[14] ? -1 : 0) + (b[15] ? 1 : 0);
    return r;
  }

  get() {
    const k = this.keys, h = this.hold, any = (...c) => c.some((x) => k.has(x));
    // frein au clavier ou au bouton : progressif (0,35 tout de suite, puis 1 en 0,4 s), pour freiner sans à-coup
    const now = performance.now(), dts = Math.min(0.1, (now - (this.kbT || now)) / 1000); this.kbT = now;
    const kb = any('KeyS', 'ArrowDown', 'Space') || h.brake;
    this.kbBrake = kb ? Math.min(1, Math.max(0.35, this.kbBrake + dts * 1.6)) : 0;
    const r = {
      throttle: any('KeyW', 'ArrowUp') || h.thr ? 1 : 0,
      brake: this.kbBrake,
      steer: (any('KeyA', 'ArrowLeft') || h.left ? 1 : 0) - (any('KeyD', 'ArrowRight') || h.right ? 1 : 0),
      lift: (any('KeyR', 'PageUp') || h.up ? 1 : 0) - (any('KeyF', 'PageDown') || h.down ? 1 : 0),
      curl: (any('KeyT') || h.in ? 1 : 0) - (any('KeyG') || h.out ? 1 : 0),
    };
    if (!r.lift) r.lift = this.stick.lift;
    if (!r.curl) r.curl = this.stick.curl;
    const p = this.active ? this.pad() : null;
    // caméra : J · L (clavier), pavé directionnel ← → (manette)
    this.camYaw = this.active ? (any('KeyJ') ? -1 : 0) + (any('KeyL') ? 1 : 0) : 0;
    if (p) {
      if (p.camYaw) this.camYaw = p.camYaw;
      r.throttle = Math.max(r.throttle, p.throttle);
      r.brake = Math.max(r.brake, p.brake);
      if (!r.steer) r.steer = p.steer;
      if (!r.lift) r.lift = p.lift;
      if (!r.curl) r.curl = p.curl;
    }
    if (!this.active) for (const x in r) r[x] = 0;
    return r;
  }

  // manche du godet à l'écran (tactile) : tirer vers soi (vers le bas) = lever, pousser = abaisser,
  // à gauche = caver, à droite = déverser (comme le manche droit de la manette et le levier d'un vrai chargeur)
  bindStick(el) {
    if (!el) return;
    const knob = el.querySelector('.dp-knob');
    let id = null;
    const move = (e) => {
      const r = el.getBoundingClientRect(), R = r.width / 2 - 8;
      let dx = (e.clientX - (r.left + r.width / 2)) / R, dy = (e.clientY - (r.top + r.height / 2)) / R;
      const m = Math.hypot(dx, dy); if (m > 1) { dx /= m; dy /= m; }
      const ax = (v) => { const a = Math.abs(v); return a < 0.12 ? 0 : Math.sign(v) * ((a - 0.12) / 0.88) ** 1.3; };
      this.stick.lift = ax(dy); this.stick.curl = -ax(dx);
      if (knob) knob.style.transform = `translate(${dx * R}px, ${dy * R}px)`;
    };
    const end = () => { id = null; this.stick.lift = 0; this.stick.curl = 0; el.classList.remove('on'); if (knob) knob.style.transform = ''; };
    el.addEventListener('pointerdown', (e) => { e.preventDefault(); id = e.pointerId; el.classList.add('on'); this.lastDevice = e.pointerType === 'touch' ? 'tactile' : 'souris'; try { el.setPointerCapture(id); } catch (x) { /* */ } move(e); });
    el.addEventListener('pointermove', (e) => { if (e.pointerId === id) move(e); });
    for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(ev, (e) => { if (e.pointerId === id) end(); });
    el.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  // boutons maintenus à l'écran (souris et tactile) : data-hold="thr|brake|left|right|up|down|in|out"
  bindHolds(root) {
    root.querySelectorAll('[data-hold]').forEach((b) => {
      const key = b.dataset.hold;
      const stop = () => { this.hold[key] = false; b.classList.remove('on'); };
      b.addEventListener('pointerdown', (e) => {
        e.preventDefault(); this.hold[key] = true; b.classList.add('on'); this.lastDevice = e.pointerType === 'touch' ? 'tactile' : 'souris';
        try { b.setPointerCapture(e.pointerId); } catch (x) { /* */ }
      });
      for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(ev, stop);
      b.addEventListener('contextmenu', (e) => e.preventDefault());
    });
  }
}

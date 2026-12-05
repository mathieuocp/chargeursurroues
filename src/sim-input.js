// Simulateur de conduite : entrées. Clavier, manette (Gamepad API, disposition standard Xbox, voir
// gamepad.js) et commandes à l'écran (souris et tactile : boutons maintenus).
// Sortie de get() : { throttle 0..1, brake 0..1, steer −1..1 (+ = vers la gauche), lift −1..1
// (+ = lever), curl −1..1 (+ = caver) }. Les actions ponctuelles (sélecteur de marche, frein de stationnement,
// caméra…) passent par onAction(nom).
import { findGamePad } from './gamepad.js';

const KEY_ACTIONS = {
  KeyE: 'gear-AV', KeyX: 'gear-N', KeyQ: 'gear-AR', Digit1: 'range-1', Digit2: 'range-2', Numpad1: 'range-1', Numpad2: 'range-2',
  KeyP: 'park', KeyB: 'belt', KeyC: 'camera', KeyH: 'horn', Tab: 'help', Escape: 'quit', KeyM: 'mute',
};
// boutons de la manette (disposition standard) : action au moment de l'appui
const PAD_ACTIONS = { 0: 'horn', 1: 'belt', 2: 'park', 3: 'camera', 4: 'gear-down', 5: 'gear-up', 8: 'quit', 9: 'help', 12: 'range-2', 13: 'range-1' };

export class SimInput {
  constructor() {
    this.keys = new Set();
    this.hold = {};
    this.handlers = [];
    this.padPrev = [];
    this.active = false;
    this.lastDevice = 'clavier';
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
  reset() { this.keys.clear(); this.hold = {}; }

  // manette : manches avec courbe progressive (petit mouvement = petite commande)
  pad() {
    const gp = findGamePad();
    if (!gp) return null;
    const b = gp.buttons.map((x) => !!(x && x.pressed));
    b.forEach((on, i) => { if (on && !this.padPrev[i] && PAD_ACTIONS[i]) this.fire(PAD_ACTIONS[i]); });
    this.padPrev = b;
    const prog = (v) => { const a = Math.abs(v || 0); return a < 0.15 ? 0 : Math.sign(v) * ((a - 0.15) / 0.85) ** 1.6; };
    const r = {
      steer: -prog(gp.axes[0]),                       // manche gauche : à gauche = articuler vers la gauche
      throttle: (gp.buttons[7]?.value || 0) ** 1.4,   // gâchette droite
      brake: gp.buttons[6]?.value || 0,               // gâchette gauche
      lift: prog(gp.axes[3]),                         // manche droit : tirer vers soi = lever, pousser = abaisser
      curl: -prog(gp.axes[2]),                        // manche droit : à gauche = caver, à droite = déverser
    };
    if (Object.values(r).some((v) => Math.abs(v) > 0.05) || b.some(Boolean)) this.lastDevice = 'manette';
    return r;
  }

  get() {
    const k = this.keys, h = this.hold, any = (...c) => c.some((x) => k.has(x));
    const r = {
      throttle: any('KeyW', 'ArrowUp') || h.thr ? 1 : 0,
      brake: any('KeyS', 'ArrowDown', 'Space') || h.brake ? 1 : 0,
      steer: (any('KeyA', 'ArrowLeft') || h.left ? 1 : 0) - (any('KeyD', 'ArrowRight') || h.right ? 1 : 0),
      lift: (any('KeyR', 'PageUp') || h.up ? 1 : 0) - (any('KeyF', 'PageDown') || h.down ? 1 : 0),
      curl: (any('KeyT') || h.in ? 1 : 0) - (any('KeyG') || h.out ? 1 : 0),
    };
    const p = this.active ? this.pad() : null;
    if (p) {
      r.throttle = Math.max(r.throttle, p.throttle);
      r.brake = Math.max(r.brake, p.brake);
      if (!r.steer) r.steer = p.steer;
      if (!r.lift) r.lift = p.lift;
      if (!r.curl) r.curl = p.curl;
    }
    if (!this.active) for (const x in r) r[x] = 0;
    return r;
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

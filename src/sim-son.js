// Son du moteur du chargeur (Web Audio, sans fichier) : adapté du moteur du chariot élévateur.
// Diesel plus gros : son plus grave. Le régime suit l'accélérateur (convertisseur de couple : le moteur
// monte dans les tours même quand le chargeur pousse dans le tas sans avancer) et la pompe hydraulique
// (bras et godet). Un sifflement léger accompagne les mouvements hydrauliques.
export class EngineSound {
  constructor() { this.ctx = null; this.rpm = 0; this.failed = false; }

  // à appeler sur un geste de l'utilisateur (règle des navigateurs) ; sans son, la conduite continue
  init(ctx) {
    if (this.ctx || this.failed) return;
    try {
      const c = this.ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      this.out = c.createGain(); this.out.gain.value = 0; this.out.connect(c.destination);
      // moteur : dent de scie grave + sinus une octave plus bas, filtrés, avec pulsation des cylindres
      this.o1 = c.createOscillator(); this.o1.type = 'sawtooth';
      this.o2 = c.createOscillator(); this.o2.type = 'sine';
      this.flt = c.createBiquadFilter(); this.flt.type = 'lowpass'; this.flt.Q.value = 0.7;
      this.pulse = c.createGain(); this.pulse.gain.value = 1;
      this.lfo = c.createOscillator(); this.lfoG = c.createGain(); this.lfoG.gain.value = 0.3;
      this.lfo.connect(this.lfoG); this.lfoG.connect(this.pulse.gain);
      this.o1.connect(this.flt); this.o2.connect(this.flt); this.flt.connect(this.pulse); this.pulse.connect(this.out);
      // grondement : bruit filtré très bas
      const n = c.sampleRate * 2, buf = c.createBuffer(1, n, c.sampleRate), d = buf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < n; i++) { last = 0.97 * last + 0.03 * (Math.random() * 2 - 1); d[i] = last * 3; }
      this.noise = c.createBufferSource(); this.noise.buffer = buf; this.noise.loop = true;
      this.nf = c.createBiquadFilter(); this.nf.type = 'lowpass'; this.nf.frequency.value = 140;
      this.ng = c.createGain(); this.ng.gain.value = 0.6;
      this.noise.connect(this.nf); this.nf.connect(this.ng); this.ng.connect(this.out);
      // pompe hydraulique : sifflement doux
      this.hyd = c.createOscillator(); this.hyd.type = 'triangle';
      this.hydG = c.createGain(); this.hydG.gain.value = 0; this.hyd.connect(this.hydG); this.hydG.connect(c.destination);
      for (const o of [this.o1, this.o2, this.lfo, this.noise, this.hyd]) o.start();
      // contexte créé hors d'un geste : il reprend à la première touche ou au premier clic
      const wake = () => { if (c.state === 'suspended') c.resume().catch(() => {}); };
      for (const ev of ['pointerdown', 'keydown', 'touchstart']) addEventListener(ev, wake, { capture: true, passive: true });
    } catch (e) { this.failed = true; this.ctx = null; }
  }

  // s : { on, throttle 0..1, v (m/s), hyd 0..1 (bras et godet en mouvement), load 0..1 (effort dans le tas), muted }
  update(s, dt) {
    const c = this.ctx;
    if (!c) return;
    if (c.state === 'suspended') c.resume().catch(() => {});
    const now = c.currentTime;
    const on = s.on && !s.muted;
    const target = 0.12 + 0.55 * (s.throttle || 0) + 0.15 * Math.min(1, Math.abs(s.v || 0) / 5) + 0.25 * (s.hyd || 0) + 0.1 * (s.load || 0);
    this.rpm += (Math.min(1.05, target) - this.rpm) * Math.min(1, dt * 2.5);
    const r = this.rpm;
    this.o1.frequency.setTargetAtTime(24 + r * 38, now, 0.1);
    this.o2.frequency.setTargetAtTime(12 + r * 19, now, 0.1);
    this.flt.frequency.setTargetAtTime(150 + r * 420 + 120 * (s.load || 0), now, 0.12);
    this.lfo.frequency.setTargetAtTime(6 + r * 12, now, 0.15);
    this.out.gain.setTargetAtTime(on ? 0.06 + r * 0.06 : 0, now, 0.2);
    this.hyd.frequency.setTargetAtTime(150 + r * 90, now, 0.1);
    this.hydG.gain.setTargetAtTime(on ? 0.018 * (s.hyd || 0) : 0, now, 0.08);
  }

  // Choc : coup sourd (masse de la machine), plus un son selon l'obstacle : métal (camion, trémie, glissière,
  // panneau), béton ou bois (blocs, roulotte, abri), plastique (cône). La force suit la vitesse au moment du choc.
  impact(kind, v, muted) {
    const c = this.ctx;
    if (!c || muted) return;
    const t = c.currentTime, f = Math.min(1, 0.25 + v / 2.5);
    const env = (node, peak, dur) => { const gn = c.createGain(); gn.gain.setValueAtTime(0.0001, t); gn.gain.exponentialRampToValueAtTime(peak, t + 0.008); gn.gain.exponentialRampToValueAtTime(0.0001, t + dur); node.connect(gn); gn.connect(c.destination); return gn; };
    const noise = (dur) => { const n = Math.ceil(c.sampleRate * dur), b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; const s = c.createBufferSource(); s.buffer = b; return s; };
    const cone = kind === 'cone';
    // coup sourd
    if (!cone) {
      const o = c.createOscillator(); o.type = 'sine';
      o.frequency.setValueAtTime(90, t); o.frequency.exponentialRampToValueAtTime(38, t + 0.25);
      env(o, 0.5 * f, 0.35); o.start(t); o.stop(t + 0.4);
    }
    // bruit de l'impact, filtré selon la matière
    const n = noise(cone ? 0.12 : 0.3), bp = c.createBiquadFilter();
    bp.type = 'bandpass'; bp.frequency.value = cone ? 1400 : 380; bp.Q.value = cone ? 2.5 : 0.9;
    n.connect(bp); env(bp, (cone ? 0.25 : 0.4) * f, cone ? 0.12 : 0.28); n.start(t);
    // métal : quelques partiels inharmoniques qui résonnent
    if (/truck|hopper|barrier|sign/.test(kind)) {
      for (const [fr, a] of [[310, 0.09], [523, 0.07], [847, 0.05], [1290, 0.03]]) {
        const o = c.createOscillator(); o.type = 'triangle'; o.frequency.value = fr * (0.97 + Math.random() * 0.06);
        env(o, a * f, 0.9); o.start(t); o.stop(t + 1);
      }
    }
  }

  stop() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    this.out.gain.setTargetAtTime(0, now, 0.1);
    this.hydG.gain.setTargetAtTime(0, now, 0.05);
  }
}

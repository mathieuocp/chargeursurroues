// Visite guidée de l'écran de conduite (modèle : src/tour.js du chariot élévateur, demande 81 ; demande 237 ici).
// Au lancement d'une conduite (conduite libre ou exercice), sauf si la personne a coché « Ne plus afficher » :
// chaque panneau s'éclaire à tour de rôle et la voix d'un formateur le présente. Chaque élément nommé par la voix
// s'éclaire à son tour (repère secondaire). La carte montre un titre et une image (ou une ligne) ; la voix porte
// le reste. La conduite attend pendant la visite.
// La visite parle toujours, quel que soit le réglage de la narration des pages. Le bouton Son de la carte est le
// bouton Son de la conduite (#mute-btn, touche M) : il coupe ou remet les bruits et la voix.
// Suivant : bouton, Entrée ou flèche droite. Passer : bouton ou Échap. Case « Ne plus afficher » : mémorisée
// (store 'tourOff'). La visite se revoit depuis la pause (bouton « Visite de l'écran »).
import { fnIcon } from './manette.js';
import { clean } from './voice-text.js';

// ------------------------------------------------------------------ étapes
// Étape : { id, title, text (ligne de la carte), img, sel (panneau éclairé ; tableau = plusieurs zones), segs }.
// Segment : { hl, say, need, lit } : hl = ce qui s'éclaire pendant la phrase (sélecteur, tableau ; null = le
// panneau seul ; '=' = le repère précédent reste) ; need = la phrase n'est dite que si cet élément est à l'écran ;
// lit = panneaux éclairés pendant la phrase (absent : ceux de l'étape).
// Le texte dit est pur (sans DOM) : tourTexts() le donne à l'enregistrement des voix (tools/narration-texts.mjs).
const S = (hl, say, o) => ({ hl, say, ...o });
const GO = 'Choisissez Commencer.';
// tous les panneaux de la conduite (ouverture de la visite)
const ALL = ['#dr-goal', '#dr-col', '#dr-cmd', '#dr-map', '#hud-dash', '#dr-top', '#dr-pad .dp-drive', '#dr-pad .dp-tool'];

export function tourSteps(dev) {
  const kb = dev === 'kb', pad = dev === 'pad', touch = dev === 'touch';
  const steps = [];
  // 1. À faire maintenant (ouverture : tous les panneaux s'éclairent)
  steps.push({ id: 'now', title: 'À faire maintenant', text: '', img: 'plan', sel: '#dr-goal', segs: [
    S(null, 'Ces panneaux s\'affichent pendant la conduite.', { lit: ALL }),
    S('#dr-goal .dr-now', "En haut à gauche, ce panneau indique l'action à faire maintenant."),
  ] });
  // 2. Commandes (écran tactile : les commandes à l'écran)
  if (touch) {
    steps.push({ id: 'ctrl', title: 'Commandes', text: 'Articulation, pédales, bras et godet.', img: null, sel: ['#dr-pad .dp-drive', '#dr-pad .dp-tool'], segs: [
      S(['#dr-pad .dp-steer', '#dr-pad .dp-pedals', '#dr-pad .dp-bucket', '#dp-stick'], "Les commandes sont à l'écran : l'articulation à gauche, les pédales et le godet à droite."),
    ] });
  } else {
    steps.push({ id: 'ctrl', title: 'Commandes', text: kb ? '' : 'La commande à utiliser clignote.', img: kb ? 'keys' : null, sel: '#dr-cmd', segs: [
      S(null, "Sous l'action à faire, le panneau Commandes montre les commandes de l'exercice."),
      S('#dr-cmd-body .crow.hl', pad ? 'Le bouton à utiliser maintenant clignote.' : 'La touche à utiliser maintenant clignote.', { need: '#dr-cmd-body .crow.hl' }),
      ...(kb ? [S('=', 'Pour rouler, utilisez les flèches du clavier. Pour le bras et le godet, utilisez les touches R, F, T et G.')] : []),
    ] });
    // petit écran : le panneau Commandes est retiré ; le bouton Commandes du haut l'affiche
    steps.push({ id: 'ctrl', title: 'Commandes', text: '', img: kb ? 'keys' : null, sel: '#dr-top .dt-help', segs: [
      S(null, 'En haut à droite, le bouton Commandes affiche les commandes du chargeur.'),
      ...(kb ? [S('=', 'Pour rouler, utilisez les flèches du clavier. Pour le bras et le godet, utilisez les touches R, F, T et G.')] : []),
    ] });
  }
  // 3. Godet et équilibre (état de la machine)
  steps.push({ id: 'eq', title: 'Godet et équilibre', text: 'Aide de formation.', img: 'tri', sel: '#dr-col', segs: [
    S('#dr-col .dc-bk', touch ? "Sous l'action à faire, le panneau Godet montre la hauteur du godet et ce qu'il y a devant lui."
      : "En bas à gauche, le panneau Godet montre la hauteur du godet et ce qu'il y a devant lui."),
    S('#bk-gauge', 'La jauge pèse la charge du godet. Restez à 100 % ou moins.', { need: '#bk-gauge' }),
    S('#dd-view', 'Le panneau Équilibre montre le triangle de stabilité du chargeur.', { need: '#dd-view' }),
    S('=', "Le point montre le centre de gravité. S'il sort du triangle, le chargeur se renverse.", { need: '#dd-view' }),
    S(null, 'Ces instruments servent à la formation. Consultez-les quand vous levez le godet ou que vous tournez.'),
  ] });
  // 4. Console et démarrage
  steps.push({ id: 'dash', title: 'Console', text: '', img: 'start', sel: '#hud-dash', segs: [
    S(null, "En bas, la console montre l'état du chargeur."),
    S('#dr-ready', 'Le bouton Prêt à rouler boucle la ceinture, desserre le frein de stationnement et choisit la marche avant.', { need: '#dr-ready' }),
    touch ? S(['#dv-belt', '#dv-park', '#hud-dash .dd-gear'], 'Vous pouvez aussi toucher la ceinture, le frein P et la marche avant.')
      : S(['#dv-belt', '#dv-park', '#hud-dash .dd-gear'], pad ? 'Pour partir, utilisez la manette ou cliquez sur la ceinture, le frein P et la marche avant.' : 'Pour partir, cliquez sur la ceinture, le frein P et la marche avant.'),
    S(['#hud-dash .dd-speed', '#hud-dash .dd-wheel'], "La console affiche aussi la vitesse et l'angle d'articulation."),
  ] });
  // 5. Plan et boutons du haut
  steps.push({ id: 'map', title: 'Plan', text: 'Les cibles numérotées montrent où aller.', img: null, sel: ['#dr-map', '#dr-top'], segs: [
    S('#dr-map-c', 'À droite, le plan montre le chargeur, le piéton et les prochaines cibles.'),
    S('#dr-top .dt-pause', 'La pause donne le bilan : les écarts et les conseils.'),
  ] });
  // 6. Aide à l'approche (montrée avec un exemple pendant la visite : Approach.demo)
  steps.push({ id: 'ap', title: "Aide à l'approche", text: 'Hauteur, angle, vitesse.', img: null, sel: '#dr-apr', segs: [
    S(null, "Près d'un tas, de la benne ou de la trémie, l'aide à l'approche s'ouvre à droite."),
    S('#dr-apr .apr-chips', 'Elle montre les points à vérifier : la hauteur du godet, son angle et la vitesse.'),
    S('=', GO),
  ] });
  return steps;
}

// ------------------------------------------------------------------ images des cartes
const svgI = (d, cls = '') => `<svg class="ti-i ${cls}" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
// panneaux de l'écran de conduite (la carte de la visite n'en couvre aucun s'il existe une place libre)
const PANELS = ['#dr-goal', '#dr-col', '#dr-cmd', '#dr-map', '#dr-apr', '#hud-dash', '#dr-top', '#dr-pad .dp-drive', '#dr-pad .dp-tool'];
// plan miniature de l'écran : les panneaux numérotés dans l'ordre de la visite
const PLAN = [['#dr-goal'], ['#dr-cmd', '#dr-pad .dp-drive', '#dr-pad .dp-tool'], ['#dr-col'], ['#hud-dash'], ['#dr-map'], ['#dr-apr']];
function imgPlan(tour) {
  const W = innerWidth, H = innerHeight;
  let n = 0;
  const boxes = PLAN.map((sels) => {
    const rs = sels.flatMap((s) => tour.rectsOf(s));
    return rs.length ? { rs, n: ++n } : null;
  }).filter(Boolean);
  const r = boxes.map(({ rs, n: k }) => rs.map((b, j) => `<rect x="${b.left}" y="${b.top}" width="${b.width}" height="${b.height}" rx="${W / 160}"/>${j ? '' : `<circle cx="${b.left + b.width / 2}" cy="${b.top + b.height / 2}" r="${W / 46}"/><text x="${b.left + b.width / 2}" y="${b.top + b.height / 2}" font-size="${W / 30}" dy=".35em">${k}</text>`}`).join('')).join('');
  return `<svg class="ti-plan" viewBox="0 0 ${W} ${H}" role="img" aria-label="Plan de l'écran : les panneaux, dans l'ordre de la visite">${r}</svg>`;
}
const ARROW = svgI('<path d="M4 12h14M13 6l6 6-6 6"/>');
const IMG = {
  plan: (t) => imgPlan(t),
  // point dans le triangle, près du bord, puis dehors
  tri: () => {
    const one = (x, px, py, c) => `<g transform="translate(${x} 0)"><path d="M10 92H90L50 12Z" fill="${c}22" stroke="${c}" stroke-width="4" stroke-linejoin="round"/><circle cx="${px}" cy="${py}" r="9" fill="${c}" stroke="#16181b" stroke-width="2.5"/></g>`;
    return `<svg class="ti-tri" viewBox="0 0 330 104" role="img" aria-label="Point dans le triangle, près du bord, puis dehors">${one(0, 50, 64, '#1f9d55')}${one(115, 70, 56, '#d9a400')}${one(230, 92, 40, '#da3a42')}</svg>`;
  },
  // partir : les gestes dans l'ordre
  start: () => {
    const items = [['belt', 'Ceinture'], ['park', 'Frein P'], [null, 'AV'], ['horn', 'Klaxon'], ['thr', 'Avancer']];
    return `<div class="ti-onoff ti-start" role="img" aria-label="${items.map(([, l]) => l).join(', ')}">${items.map(([i, l]) => `<span class="ti-dv">${i ? fnIcon(i) : '<b class="ti-av">AV</b>'}<small>${l}</small></span>`).join(ARROW)}</div>`;
  },
  // clavier : flèches pour rouler, R F T G pour le bras et le godet
  keys: () => `<div class="ti-keys" role="img" aria-label="Flèches du clavier pour rouler ; touches R, F, T et G pour le bras et le godet"><div class="kb-arrows">${['↑', '←', '↓', '→'].map((k) => `<kbd>${k}</kbd>`).join('')}</div><div class="kb-arrows ti-rftg">${['R', 'F', 'T', 'G'].map((k) => `<kbd>${k}</kbd>`).join('')}</div></div>`,
};

const ICO_ON = '<path d="M3 9.5h4l6-5v15l-6-5H3z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>';
const ICO_OFF = '<path d="M3 9.5h4l6-5v15l-6-5H3z"/><path d="M16.5 9.5l5 5M21.5 9.5l-5 5"/>';
const reduced = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

export class GuidedTour {
  // drive : la conduite (src/sim.js)
  constructor(drive) {
    this.d = drive; this.app = drive.app; this.store = drive.app.store; this.i = 0; this.on = false;
    this.holes = [];
    const el = this.el = document.createElement('div');
    el.id = 'tour'; el.className = 'screen hidden'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-labelledby', 'tour-t');
    el.innerHTML = `<svg class="tour-dim" aria-hidden="true"><path fill-rule="evenodd"/></svg><div class="tour-rings" aria-hidden="true"></div><div class="tour-hls" aria-hidden="true"></div>
      <div class="tour-card">
        <div class="tour-top"><span class="tour-n" id="tour-n"></span>
          <button type="button" id="tour-voice" class="tour-voice" aria-pressed="true"><svg viewBox="0 0 24 24" aria-hidden="true"></svg><span>Son</span></button></div>
        <h3 id="tour-t"></h3>
        <div id="tour-img" class="tour-img"></div>
        <p id="tour-p"></p>
        <div class="tour-acts">
          <button type="button" id="tour-prev">Précédent</button>
          <button type="button" id="tour-next" class="primary">Suivant</button>
        </div>
        <div class="tour-foot">
          <label class="tour-off"><input type="checkbox" id="tour-off"> Ne plus afficher</label>
          <button type="button" id="tour-skip" class="tour-skip">Passer la visite</button>
        </div>
      </div>`;
    document.body.appendChild(el);
    el.querySelector('#tour-next').addEventListener('click', () => this.go(1));
    el.querySelector('#tour-prev').addEventListener('click', () => this.go(-1));
    el.querySelector('#tour-skip').addEventListener('click', () => this.close());
    el.querySelector('#tour-voice').addEventListener('click', () => this.toggleSound());
    el.querySelector('#tour-off').addEventListener('change', (e) => this.store.set('tourOff', e.target.checked));
    // clavier : la conduite écoute aussi les touches (src/sim-input.js) ; la visite les arrête ici
    addEventListener('keydown', (e) => {
      if (!this.on) return;
      const k = e.key;
      if (k === 'ArrowRight' || (k === 'Enter' && !(e.target && e.target.closest && e.target.closest('#tour button, #tour input')))) { e.preventDefault(); this.go(1); }
      else if (k === 'ArrowLeft') { e.preventDefault(); this.go(-1); }
      else if (k === 'Escape') { e.preventDefault(); this.close(); }
      else if (e.code === 'KeyM') { e.preventDefault(); this.toggleSound(); }
      else return;
      e.stopImmediatePropagation();
    }, true);
    window.addEventListener('resize', () => { if (this.on) { this.place(); this.mark(this.seg || 0, true); } });
    this.syncVoice();
  }

  // zones visibles d'un repère : sélecteur (tous les éléments qui correspondent), tableau, fonction, élément
  rectsOf(spec) {
    if (!spec || spec === '=') return [];
    if (typeof spec === 'function') return this.rectsOf(spec(this.d));
    if (Array.isArray(spec)) return spec.flatMap((s) => this.rectsOf(s));
    if (spec instanceof Element) return this.visRect(spec);
    let els = [];
    try { els = [...document.querySelectorAll(spec)]; } catch { return []; }
    return els.flatMap((t) => this.visRect(t));
  }

  visRect(t) {
    if (!t || (t.offsetParent === null && getComputedStyle(t).position !== 'fixed')) return [];
    if (t.closest('[hidden], .hidden')) return [];
    const cs = getComputedStyle(t);
    if (cs.visibility === 'hidden' || +cs.opacity === 0) return [];
    const b = t.getBoundingClientRect();
    if (b.right < 0 || b.bottom < 0 || b.left > innerWidth || b.top > innerHeight) return [];
    return b.width >= 6 && b.height >= 6 ? [{ left: b.left, top: b.top, width: b.width, height: b.height }] : [];
  }

  union(rs) {
    if (!rs.length) return null;
    const l = Math.min(...rs.map((r) => r.left)), t = Math.min(...rs.map((r) => r.top));
    const r = Math.max(...rs.map((x) => x.left + x.width)), b = Math.max(...rs.map((x) => x.top + x.height));
    return { left: l, top: t, right: r, bottom: b, width: r - l, height: b - t };
  }

  // étapes dont le panneau est à l'écran ; phrases liées à un élément absent retirées
  steps() {
    const seen = new Set();
    // ordinateur : chaque étape déplie le panneau qu'elle présente (Commandes, Godet et Équilibre : layoutDesk,
    // src/sim.js) ; ses éléments sont donc cherchés avec la mise en page de l'étape
    const list = tourSteps(this.d.dev()).filter((st) => this.panel(st.id) && (!st.sel || this.rectsOf(st.sel).length))
      .filter((st) => !seen.has(st.id) && seen.add(st.id))   // une seule étape par élément (la première visible)
      .map((st) => (this.panel(st.id), { ...st, segs: st.segs.filter((s) => !s.need || this.rectsOf(s.need).length) }));
    this.panel(null);
    // aide à l'approche absente : « Choisissez Commencer » passe à la dernière étape affichée
    const last = list[list.length - 1];
    if (last && !list.some((st) => st.segs.some((s) => s.say === GO))) last.segs = [...last.segs, S('=', GO)];
    return list;
  }

  // panneau présenté par l'étape : la colonne de gauche de l'ordinateur lui laisse la place (toujours vrai)
  panel(id) {
    const D = this.d;
    D.tourPanel = id; D.deskKey = null;
    try { if (D.fitPanels) D.fitPanels(); } catch (e) { /* placés au prochain pas */ }
    return true;
  }

  // au début d'une conduite : seulement si la personne ne l'a pas désactivée (jamais pendant les tests automatiques)
  maybeStart() {
    if (this.store.get('tourOff', false) || navigator.webdriver) return;
    this.start();
  }

  start() {
    const D = this.d;
    if (this.app.mode !== 'drive' || D.auto) return;
    D.input.reset();
    // panneaux dessinés et placés avant de les éclairer
    try { D.sync(0); D.fitDash(); D.fitPanels(); } catch (e) { /* dessinés au prochain pas */ }
    this.on = true;
    // l'aide à l'approche s'affiche à sa place, avec un exemple, pendant toute la visite
    try { if (!D.apr) D.camera(0); D.apr.demo(true); D.camera(0); } catch (e) { /* aide absente : l'étape est retirée */ }
    this.list = this.steps();
    this.i = 0;
    if (D.apr) D.apr.demo(false);   // montrée seulement à sa propre étape (elle couvre les Commandes)
    // aucun panneau à l'écran (téléphone en portrait : la conduite attend que l'appareil soit tourné) : la visite
    // de la carte « Découverte du simulateur » commence dès que les panneaux s'affichent
    if (!this.list.length) {
      this.on = false;
      if (this.app.discovery) setTimeout(() => { if (this.app.mode === 'drive' && this.app.discovery && !this.on) this.start(); }, 800);
      return;
    }
    document.body.classList.add('tour-on');   // un seul bouton Son à l'écran : celui de la carte
    this.el.classList.remove('hidden');
    this.el.querySelector('#tour-off').checked = !!this.store.get('tourOff', false);
    if (this.app.narrator) this.app.narrator.prepare(this.list.flatMap((st) => st.segs.map((s) => s.say)));
    this.syncVoice();
    this.show();
  }

  go(d) {
    const n = this.i + d;
    if (n < 0) return;
    if (n >= this.list.length) {
      // visite écoutée jusqu'au bout : crochet sur la carte « Découverte du simulateur » ; lancée par cette carte,
      // elle ouvre ensuite le premier défi (comme le chariot, demande 58)
      this.store.set('tourSeen', true);
      document.querySelectorAll('.discover-card').forEach((c) => c.classList.add('seen'));
      const first = !!this.app.discovery;
      this.close();
      if (first && this.app.openFirstChallenge) this.app.openFirstChallenge();
      return;
    }
    this.i = n; this.show();
  }

  show() {
    const st = this.list[this.i], last = this.i === this.list.length - 1, el = this.el;
    el.querySelector('#tour-n').textContent = `${this.i + 1} / ${this.list.length}`;
    el.querySelector('#tour-t').textContent = st.title;
    el.querySelector('#tour-p').textContent = st.text;
    el.querySelector('#tour-p').hidden = !st.text;
    const box = el.querySelector('#tour-img');
    box.innerHTML = st.img && IMG[st.img] ? IMG[st.img](this) : '';
    box.hidden = !box.innerHTML;
    box.className = `tour-img tim-${st.img || 'none'}`;
    el.querySelector('#tour-prev').disabled = this.i === 0;
    el.querySelector('#tour-next').textContent = last ? 'Commencer' : 'Suivant';
    const A = this.d.apr;
    if (A) { A.demo(st.id === 'ap'); if (st.id === 'ap') try { A.update(0, false); } catch (e) { /* dessinée au prochain pas */ } }
    this.panel(st.id);
    this.place();
    requestAnimationFrame(() => setTimeout(() => {
      const c = el.querySelector('.tour-card');
      if (this.on && this.placed && (Math.abs(c.offsetWidth - this.placed.w) > 2 || Math.abs(c.offsetHeight - this.placed.h) > 2)) this.place();
    }, 60));
    el.querySelector('#tour-next').focus({ preventScroll: true });
    this.play(0);
  }

  // ---------------------------------------------------------------- narration et repères
  segs() { return this.list && this.list[this.i] ? this.list[this.i].segs : []; }

  hlOf(k) {
    const sg = this.segs();
    for (let j = Math.min(k, sg.length - 1); j >= 0; j--) if (sg[j].hl !== '=') return sg[j].hl;
    return null;
  }

  mark(k, now) {
    this.seg = k;
    this.lit(k);
    const box = this.el.querySelector('.tour-hls');
    const rs = this.rectsOf(this.hlOf(k));
    while (box.children.length < rs.length) box.appendChild(document.createElement('i'));
    [...box.children].forEach((e, j) => {
      const r = rs[j];
      e.classList.toggle('on', !!r);
      if (!r) return;
      const m = 4;
      if (now) e.style.transition = 'none';
      Object.assign(e.style, { left: `${r.left - m}px`, top: `${r.top - m}px`, width: `${r.width + 2 * m}px`, height: `${r.height + 2 * m}px` });
      if (now) { void e.offsetWidth; e.style.transition = ''; }
    });
  }

  // lit les phrases de l'étape, une à la fois ; voix coupée : même rythme, sans voix. Rien ne passe à l'étape
  // suivante tout seul.
  async play(from) {
    const tok = this.tok = {};
    const N = this.app.narrator, segs = this.segs();
    if (N) N.stop();
    const alive = () => this.tok === tok && this.on;
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    this.mark(from, from === 0);
    for (let k = from; k < segs.length && alive(); k++) {
      this.mark(k);
      const say = segs[k].say, t0 = performance.now();
      const est = Math.max(1200, (clean(say).length / 14) * 1000 / ((N && N.rate) || 1));
      const active = !navigator.userActivation || navigator.userActivation.hasBeenActive;
      if (this.voice && N && N.available && active) {
        N.sayAll([say]);
        while (alive() && (N.current || N.paused)) await wait(100);
        if (alive() && performance.now() - t0 < 400) await wait(est);
      } else await wait(est);
      if (k + 1 < segs.length && alive()) await wait(segs[k + 1].hl === '=' ? 200 : 600);
    }
  }

  // voix de la visite = son de la conduite (bouton Son, touche M)
  get voice() { return !this.d.muted; }

  toggleSound() {
    this.d.setMuted(!this.d.muted);
    this.soundChanged();
  }

  soundChanged() {
    this.syncVoice();
    if (!this.on) return;
    if (this.voice) this.play(this.seg || 0);
    else { if (this.app.narrator) this.app.narrator.stop(); this.play(Math.min((this.seg || 0) + 1, Math.max(0, this.segs().length - 1))); }
  }

  syncVoice() {
    const b = this.el.querySelector('#tour-voice');
    b.setAttribute('aria-pressed', String(this.voice));
    b.classList.toggle('off', !this.voice);
    b.title = this.voice ? 'Couper le son et la voix (M)' : 'Remettre le son et la voix (M)';
    b.querySelector('svg').innerHTML = this.voice ? ICO_ON : ICO_OFF;
  }

  // ---------------------------------------------------------------- projecteur et carte
  holesOf(sel) {
    const m = 8, sels = sel ? (Array.isArray(sel) ? sel : [sel]) : [];
    return sels.map((s) => this.union(this.rectsOf(s))).filter(Boolean)
      .map((r) => ({ x: r.left - m, y: r.top - m, w: r.width + 2 * m, h: r.height + 2 * m }));
  }

  lit(k) {
    const st = this.list && this.list[this.i];
    if (!st) return;
    const sg = st.segs[k];
    const sel = sg && sg.lit !== undefined ? sg.lit : st.sel;
    const key = `${this.i}|${JSON.stringify(sel)}`;
    if (key === this.litKey && this.holes && this.holes.length) return;
    this.litKey = key;
    this.setHoles(this.holesOf(sel));
  }

  // la carte se place à côté des panneaux éclairés, sans en couvrir un s'il existe une place libre
  place() {
    const st = this.list[this.i], card = this.el.querySelector('.tour-card');
    const W = innerWidth, H = innerHeight, m = 8;
    card.style.left = card.style.top = card.style.width = '';
    this.unhide();
    const holes = this.holesOf(st.sel);
    this.litKey = null;
    const r = this.union(holes.map((h) => ({ left: h.x + m, top: h.y + m, width: h.w - 2 * m, height: h.h - 2 * m })));
    this.el.classList.toggle('center', !r);
    if (!r) { this.placed = { w: card.offsetWidth, h: card.offsetHeight }; return; }
    const lit = holes.map((h) => ({ l: h.x, t: h.y, r: h.x + h.w, b: h.y + h.h }));
    const others = PANELS.flatMap((sel) => this.rectsOf(sel)).map((b) => ({ l: b.left - 6, t: b.top - 6, r: b.left + b.width + 6, b: b.top + b.height + 6 }))
      .filter((o) => !lit.some((h) => o.l >= h.l - 8 && o.r <= h.r + 8 && o.t >= h.t - 8 && o.b <= h.b + 8));
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const hit = (a, x, y, w, h) => x < a.r && x + w > a.l && y < a.b && y + h > a.t;
    const inside = (a, x, y, w, h) => a.l >= x && a.r <= x + w && a.t >= y && a.b <= y + h;
    // mode 0 = ne touche rien ; mode 1 = couvre des panneaux non éclairés en entier ; mode 2 = le moins de surface
    const scan = (w, h, mode) => {
      let best = null;
      const stepX = Math.max(6, W / 90), stepY = Math.max(6, H / 70);
      for (let y = 8; y + h <= H - 8 + 0.5; y += stepY) {
        for (let x = 8; x + w <= W - 8 + 0.5; x += stepX) {
          if (lit.some((a) => hit(a, x, y, w, h))) continue;
          if (mode < 2 && others.some((a) => hit(a, x, y, w, h) && (mode === 0 || !inside(a, x, y, w, h)))) continue;
          const area = (a) => Math.max(0, Math.min(a.r, x + w) - Math.max(a.l, x)) * Math.max(0, Math.min(a.b, y + h) - Math.max(a.t, y));
          const d = Math.hypot(x + w / 2 - cx, y + h / 2 - cy) + (mode === 1 ? others.filter((a) => hit(a, x, y, w, h)).length * 4000 : 0)
            + (mode === 2 ? others.reduce((n, a) => n + (inside(a, x, y, w, h) ? 0 : area(a)), 0) : 0);
          if (!best || d < best.d) best = { x, y, d, mode };
        }
      }
      return best;
    };
    card.classList.remove('tight');
    let cw = card.offsetWidth, ch = card.offsetHeight;
    const w0 = cw;
    const fit = (mode, min = 260) => {
      for (let w = w0; w >= min; w -= 10) {
        card.style.width = w === w0 ? '' : `${w}px`; cw = card.offsetWidth; ch = card.offsetHeight;
        if (w < w0 && (card.scrollHeight > card.clientHeight + 1 || card.scrollWidth > card.clientWidth + 1)) break;
        const sp = scan(cw, ch, mode);
        if (sp) return sp;
      }
      return null;
    };
    let spot = fit(0);
    if (!spot) { card.classList.add('tight'); spot = fit(0) || fit(1); }
    if (!spot) spot = fit(2, 230);
    let x, y;
    if (spot) ({ x, y } = spot);
    else { x = r.right + 14; y = r.top; }
    x = Math.max(8, Math.min(W - cw - 8, x)); y = Math.max(8, Math.min(H - ch - 8, y));
    card.style.left = `${Math.round(x)}px`; card.style.top = `${Math.round(y)}px`;
    this.placed = { w: cw, h: ch };
    if (spot && spot.mode === 2) this.hideUnder(lit);
  }

  // petit écran : un panneau non éclairé que la carte couvre en partie s'efface pendant l'étape
  hideUnder(lit) {
    const c = this.el.querySelector('.tour-card').getBoundingClientRect();
    PANELS.forEach((sel) => document.querySelectorAll(sel).forEach((e) => {
      const b = e.getBoundingClientRect();
      if (b.width < 2 || !(b.left < c.right && b.right > c.left && b.top < c.bottom && b.bottom > c.top)) return;
      if (lit.some((h) => b.left >= h.l - 8 && b.right <= h.r + 8 && b.top >= h.t - 8 && b.bottom <= h.b + 8)) return;
      if (b.left >= c.left && b.right <= c.right && b.top >= c.top && b.bottom <= c.bottom) return;
      e.classList.add('tour-hid');
    }));
  }

  unhide() { document.querySelectorAll('.tour-hid').forEach((e) => e.classList.remove('tour-hid')); }

  setHoles(to) {
    const path = this.el.querySelector('.tour-dim path'), rings = this.el.querySelector('.tour-rings');
    const W = innerWidth, H = innerHeight;
    const draw = (hs) => {
      path.setAttribute('d', `M0 0H${W}V${H}H0Z` + hs.map(({ x, y, w, h }) => {
        const k = Math.max(0, Math.min(14, w / 2, h / 2));
        return `M${x + k} ${y}H${x + w - k}A${k} ${k} 0 0 1 ${x + w} ${y + k}V${y + h - k}A${k} ${k} 0 0 1 ${x + w - k} ${y + h}H${x + k}A${k} ${k} 0 0 1 ${x} ${y + h - k}V${y + k}A${k} ${k} 0 0 1 ${x + k} ${y}Z`;
      }).join(''));
      while (rings.children.length < hs.length) rings.appendChild(document.createElement('i'));
      [...rings.children].forEach((e, j) => {
        const h = hs[j]; e.hidden = !h;
        if (h) Object.assign(e.style, { left: `${h.x}px`, top: `${h.y}px`, width: `${h.w}px`, height: `${h.h}px` });
      });
    };
    const from = this.holes || [];
    this.holes = to;
    cancelAnimationFrame(this.holeRaf);
    if (reduced() || !from.length || from.length !== to.length) { draw(to); return; }
    const t0 = performance.now(), D = 350;
    const step = () => {
      const u = Math.min(1, (performance.now() - t0) / D), e = 1 - (1 - u) ** 3;
      draw(to.map((h, j) => { const f = from[j]; return { x: f.x + (h.x - f.x) * e, y: f.y + (h.y - f.y) * e, w: f.w + (h.w - f.w) * e, h: f.h + (h.h - f.h) * e }; }));
      if (u < 1) this.holeRaf = requestAnimationFrame(step);
    };
    step();
  }

  close() {
    if (!this.on) return;
    this.on = false; this.tok = null;
    this.app.discovery = false;
    document.body.classList.remove('tour-on');
    this.el.classList.add('hidden');
    this.unhide();
    this.setHoles([]);
    if (this.d.apr) this.d.apr.demo(false);
    this.panel(null);
    if (this.app.narrator) this.app.narrator.stop();
    this.d.input.reset();
  }
}

// toutes les phrases dites par la visite, tous appareils (enregistrement des voix, relecture)
export const tourTexts = () => [...new Set(['kb', 'pad', 'touch'].flatMap((d) => tourSteps(d).flatMap((st) => st.segs.map((s) => s.say))))];

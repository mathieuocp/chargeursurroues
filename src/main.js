// Formation : conduite sécuritaire du chargeur sur roues (Pavillon de l'Avenir, Service aux entreprises
// Kamouraska–Rivière-du-Loup).
// Application : menus et étapes, vignettes de sécurité et de techniques de travail, signaux à bras,
// chargeur en 3D (explore.js), module de stabilité, poste de conduite (symboles), quiz, révision,
// inspection avant usage (dans le simulateur). Même interface que la formation chariot élévateur (app/style-chariot.css).
import { findGamePad } from './gamepad.js';
import { NOUVEAUTES } from './nouveautes.js';
import * as THREE from 'three';
import { coneQC, baliseQC } from './signalisation-qc.js';
import { installPhoneUI } from './phone-ui.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { VERSION } from './version.js';
import { Loader } from './loader.js';
import { Explorer } from './explore.js';
import { Drive, driveKeysHTML, driveTouchHTML } from './sim.js';
import { padIconsSVG, padCardHTML } from './manette.js';
import { EXERCISES, exercisePlanSVG } from './sim-exercises.js';
import { hasDemo } from './pilote.js';
import { HomeTurntable } from './home3d.js';
import { Prevention } from './prevention.js';
import { inspectionArt } from './inspection-art.js';
import { controlsArt } from './commandes-art.js';
import { clean as cleanVoice, forVoice } from './voice-text.js';
import { Narrator } from './narrator.js';
import { startTypo } from './typo.js';
import { PROCEDURES } from './procedures.js';
import { ILLUS, signalSVG, symbolSVG, stabSide, stabRear, loaderSide, ground } from './illustrations.js';
import {
  STEPS, THEORY_STEPS, stepOf, THEME_OF, THEME_MERGED, themeOfCard, SAFETY, SAFETY_GROUPS, DASH_VOICE, SIGNALS, QUIZ, QUIZ_INVITE, VOICE_ESSAI, GOLDEN_RULES, READY, NEXT_PATH, INSPECTION, INSPECTION_CATS,
  WELCOME_VOICE, HOME_MARKS, WELCOME_CHOICES, WELCOME_CHOICES_CLASSE, DASH_GROUPS, SYMBOLS, symVoice, STAB_EXAMPLE, TOOL_RATIO, STAB_TEXT, STAB_VOICE, DENSITY, WEIGHT_TEXT,
  LEVELS, levelOf, PARTS, slideVoiceParts, STAB_NOTES, SLIDE_NEXT,
  DUREES, dureeTxt, dureeTotal,
} from './data.js';

// icône « retourner la carte » (cartes de l'inspection, comme le chariot)
const FLIP = '<svg class="flip-ico" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 0 0-14.3-4.9L4 8"/><path d="M4 3v5h5"/><path d="M4 13a8 8 0 0 0 14.3 4.9L20 16"/><path d="M20 21v-5h-5"/></g></svg>';
const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const strong = (t) => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const shuffle = (a) => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const kg = (n) => `${Math.round(n).toLocaleString('fr-CA')} kg`;
const store = {
  get(k, d) { try { const v = localStorage.getItem('chargeur-' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('chargeur-' + k, JSON.stringify(v)); } catch (e) { /* stockage indisponible */ } },
};
// texte lu à l'ouverture d'une étape (narration des pages)
export const pageVoice = (t) => (t === 'home' ? WELCOME_VOICE : (stepOf(t) || {}).voice);
// voix d'une page, en parties (accueil : présentation, puis les deux choix)
// accueil : la 2e phrase dépend du mode (individuel : les deux choix ; classe : WELCOME_CHOICES_CLASSE, demande 238)
const pageVoices = (t, solo = true) => (t === 'home' ? [WELCOME_VOICE, solo ? WELCOME_CHOICES : WELCOME_CHOICES_CLASSE] : [pageVoice(t)]);
// paliers de la taille du texte (boutons A− / A+ de la barre du haut)
const UI_STEPS = [0.8, 0.9, 1, 1.15, 1.3, 1.5];   // 150 % au plus (comme le chariot)
const NAV_BIG = 1.15;   // menu de gauche : une seule taille pour 130 % et 150 % (il ne grossit pas avec le contenu)
const NARR_RATES = [0.8, 1, 1.15, 1.3, 1.5];        // vitesses de la narration (bouton 1×)
// Étoiles des défis (comme le chariot, demande 123) : d'après la meilleure note de l'exercice (store 'driveEx') ;
// 3 étoiles à 95 et plus, 2 à 75 et plus, 1 pour un défi fait, 0 jamais fait. Pas de seuil de réussite (demande 275) ;
// étoiles en mode Individuel seulement (demande 276 : en classe, seulement le crochet du défi fait, store 'driveDone').
const starsFor = (score) => (score >= 95 ? 3 : score >= 75 ? 2 : 1);
const defiStars = (id) => { const v = (store.get('driveEx', {}) || {})[id]; return typeof v === 'number' ? starsFor(v) : 0; };
const defiDone = (id) => !!(store.get('driveDone', {}) || {})[id] || defiStars(id) > 0;
const starRow = (k) => [0, 1, 2].map((i) => `<i class="${i < k ? 'on' : 'off'}">★</i>`).join('');
const icon = (n) => `<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;
// texte d'une fiche (Sécurité, Techniques) : titre, danger, alinéas
// data-pt = numéro du point (0 = le risque, puis chaque alinéa) ; th-risk = risque d'une fiche regroupée dans le thème (⚠, sans lettre)
const isRisk = (s, i) => !!(s.risk && s.risk.includes(i));
// Mode participant (téléphone ou iPad à la verticale, un point par écran) : glisser la fiche vers la gauche ou
// la droite passe au point suivant ou précédent (comme le chariot élévateur). Bords de l'écran laissés au geste
// « retour » de Safari ; boutons, champs et outils interactifs gardent leurs propres gestes.
const swipePoints = (el, step) => {
  let t0 = null;
  el.addEventListener('touchstart', (e) => {
    const x = e.touches.length === 1 ? e.touches[0].clientX : -1;
    t0 = x > 24 && x < innerWidth - 24 && !e.target.closest('button, a, input, select, canvas, .cg-tool') ? { x, y: e.touches[0].clientY } : null;
  }, { passive: true });
  el.addEventListener('touchend', (e) => {
    if (!t0) return;
    const t = e.changedTouches && e.changedTouches[0], dx = t ? t.clientX - t0.x : 0, dy = t ? t.clientY - t0.y : 0;
    t0 = null;
    if (Math.abs(dx) < 50 || Math.abs(dx) < 1.5 * Math.abs(dy) || !matchMedia('(orientation: portrait) and (max-width: 1000px)').matches) return;
    step(dx < 0 ? 1 : -1);
  }, { passive: true });
  el.addEventListener('touchcancel', () => { t0 = null; }, { passive: true });
};
const slideTextHtml = (s) => `<h3>${esc(s.t)}</h3><p class="th-danger" data-pt="0"><span class="th-warn" aria-label="Important">⚠</span> <span>${strong(s.d)}</span></p><ul>${s.p.map((p, i) => (isRisk(s, i) ? `<li class="th-risk" data-pt="${i + 1}"><span class="th-warn" aria-label="Important">⚠</span> ${strong(p)}</li>` : `<li data-pt="${i + 1}">${strong(p)}</li>`)).join('')}</ul>`;
// point k d'un thème : fiche d'origine (part) et rang du point dans cette fiche (0 = son risque)
const pointPart = (s, k) => {
  if (!s.parts || !k) return { part: 0, local: k | 0 };
  const part = s.g[k - 1];
  const start = part ? s.risk[part - 1] + 1 : 0;
  return { part, local: k - start };
};
const COLOR_NAME = { rouge: 'Rouge', jaune: 'Jaune', vert: 'Vert', bleu: 'Bleu', cmd: 'Commande' };

// fiches de la section 1 (Sécurité) : règles de sécurité, stabilité et techniques de travail (comme le chariot)
const DECKS = {
  // quatre groupes (SAFETY_GROUPS, champ grp de chaque fiche), chacun avec un court quiz ; le quiz de la section à la fin
  theory: { slides: SAFETY, quiz: 'quiz-theory', key: 'theoryRead', groups: SAFETY_GROUPS },
};

// ----------------------------------------------------------------- application
class App {
  constructor() {
    this.settings = Object.assign({ quality: 'high', scale: 'auto', narrSlides: false, readFocus: true, student: false, maxKmh: 13, inspection: true, sound: true, look: 'nuit' }, store.get('settings', {}));
    // apparence : Nuit par défaut ; seule une apparence choisie dans les Réglages (lookChosen) est gardée (comme le chariot)
    if (!this.settings.lookChosen) this.settings.look = 'nuit';
    this.store = store;
    this.mode = 'menu';
    this.progress = store.get('progress', {}) || {};
    this.read = { theory: Object.assign({}, store.get('techRead', {}) || {}, store.get('theoryRead', {}) || {}) };
    if (Object.keys(store.get('techRead', {}) || {}).length) { store.set('theoryRead', this.read.theory); store.set('techRead', {}); }   // une seule série
    this.deckIdx = { theory: 0 };
    // fiches regroupées en thèmes : un thème est lu quand toutes ses anciennes fiches l'étaient
    { const R = this.read.theory; let ch = false;
      for (const th of SAFETY) if (!R[th.t] && th.src.length && th.src.every((x) => R[x])) { R[th.t] = true; ch = true; }
      for (const [t, old] of Object.entries(THEME_MERGED)) if (!R[t] && old.every((x) => R[x])) { R[t] = true; ch = true; }
      if (ch) store.set('theoryRead', R); }
    this.migrateTodo();
    this.clock = new THREE.Clock();
    this.narrator = new Narrator();
    this.narrator.setEnabled(true);
    this.bindUI();
    this.applyLook();
    this.applyTouch();
    this.buildMenu();
    // téléphone : barre d'application, onglets en bas, feuilles, commande de la narration au même endroit (comme le chariot)
    this.phone = installPhoneUI(this, { kicker: "Chargeur sur roues", title: "Conduite sécuritaire du chargeur sur roues", machine: 'discover', machineLabel: 'Le chargeur', practice: 'drive', practiceTabs: ['drive'],
      slide: (d) => { const k = this.currentTab; if (this.mode === 'menu' && DECKS[k]) { this.deckUser = true; this.showSlide(k, this.deckIdx[k] + d); } } });
    this.applyLook();
    $('#loading').classList.add('hidden');
    this.syncNav();
    // la 3D se prépare après le premier affichage de l'accueil (page visible plus tôt) ; une action de
    // l'utilisateur (toucher, clic, touche) termine la préparation d'un coup avant d'être traitée
    const early = () => this.ensure3D();
    for (const ev of ['pointerdown', 'mousedown', 'touchstart', 'keydown', 'click', 'wheel']) addEventListener(ev, early, { capture: true, passive: true });
    this.dropEarly = () => { for (const ev of ['pointerdown', 'mousedown', 'touchstart', 'keydown', 'click', 'wheel']) removeEventListener(ev, early, { capture: true }); };
    requestAnimationFrame(() => setTimeout(() => this.ensure3D(), 0));
    setTimeout(() => this.ensure3D(), 250);   // filet : onglet en arrière-plan (pas d'image affichée)
    this.initHistory();
  }

  // moteur 3D, cour, chargeur, catalogue des pièces, accueil 3D et simulateur : une seule fois
  ensure3D() {
    if (this.ready3D) return;
    this.ready3D = true;
    if (this.dropEarly) this.dropEarly();
    try {
      this.initRenderer();
    } catch (e) {
      const l = $('#loading'); l.textContent = "La 3D n'est pas disponible dans ce navigateur (WebGL). Mettez le navigateur à jour ou essayez un autre navigateur."; l.classList.remove('hidden');
      throw e;
    }
    this.buildSite();
    this.machine = new Loader(this.scene);
    this.explorer = new Explorer(this);
    this.home3d = new HomeTurntable(this);
    this.drive = new Drive(this);
    this.syncSteps();
    this.loop();
  }

  // ------------------------------------------------------------- historique du navigateur (comme le chariot, demande 290)
  // Chaque section, et chaque fenêtre qui couvre la page (quiz, inspection, fiche de départ, conduite, quiz des pièces,
  // feuilles du téléphone, texte de la narration), ajoute une entrée d'historique : le bouton Précédent du navigateur
  // (ou le geste de retour du téléphone) ferme la fenêtre ou revient à la section précédente, au lieu de quitter la
  // formation. La section est aussi dans l'adresse (#theory…) : un rechargement y revient.
  histState() {
    const b = document.body.classList, m = this.mode;
    let ov = '';
    if (m === 'quiz') ov = 'quiz';
    else if (m === 'proc') ov = 'proc';
    else if (m === 'inspection' || m === 'brief' || m === 'drive') ov = 'drive';
    else if (m === 'explore' && b.contains('xp-quiz')) ov = 'xq';
    else if (b.contains('phone-ui') && b.contains('nav-open')) ov = 'nav';
    else if (b.contains('sheet-open')) ov = 'more';
    else if (this.narrSheetEl && !this.narrSheetEl.classList.contains('hidden')) ov = 'narr';
    const tab = m === 'explore' ? 'discover' : (this.currentTab || 'home');
    return { tab, ov };
  }
  initHistory() {
    this.hist = null;
    this.histBusy = false;
    this.narrSheetEl = $('#narr-sheet');
    const want = (location.hash || '').slice(1);
    if (want && want !== 'home' && $('#tab-' + want) && this.unlocked(want)) this.selectTab(want);
    this.hist = this.histState();
    try { history.replaceState(this.hist, '', '#' + this.hist.tab); } catch (e) { /* adresse non modifiable */ }
    addEventListener('popstate', (e) => this.histPop(e.state));
    // avant la 3D, la boucle ne tourne pas encore : un sondage léger suit les changements de page
    this.histTimer = setInterval(() => { if (this.ready3D && this.looping) { clearInterval(this.histTimer); return; } this.histSync(); }, 200);
  }
  histSync() {
    if (!this.hist || this.histBusy) return;
    const w = this.histState(), h = this.hist;
    if (w.tab === h.tab && w.ov === h.ov) return;
    try {
      if (h.ov && !w.ov) {
        // fenêtre fermée par son propre bouton : on retire son entrée (sinon Précédent ne ferait rien)
        this.histBusy = true;
        history.back();
        setTimeout(() => { if (this.histBusy) { this.histBusy = false; this.hist = this.histState(); history.replaceState(this.hist, '', '#' + this.hist.tab); } }, 600);
        return;
      }
      if (h.ov && w.ov) history.replaceState(w, '', '#' + w.tab);
      else history.pushState(w, '', '#' + w.tab);
    } catch (e) { /* historique indisponible */ }
    this.hist = w;
  }
  histPop(st) {
    if (this.histBusy) {
      // retour lancé par histSync : la section a peut-être changé en même temps (ex. quiz → section)
      this.histBusy = false;
      this.hist = st || { tab: 'home', ov: '' };
      this.histSync();
      return;
    }
    const to = st || { tab: 'home', ov: '' }, cur = this.histState();
    this.hist = to;   // pendant les changements ci-dessous, aucune nouvelle entrée
    this.histBusy = true;
    try {
      if (cur.ov && cur.ov !== to.ov) {
        const d = this.drive;
        if (cur.ov === 'drive' && this.mode === 'drive' && d && !d.paused && $('#dr-over').classList.contains('hidden')) {
          // pendant la conduite : Précédent fait comme le bouton Pause (le parcours n'est pas perdu)
          if (d.tour && d.tour.on) d.tour.close();
          d.setPause(true);
          this.histBusy = false;
          try { history.pushState(cur, '', '#' + cur.tab); } catch (e) { /* */ }
          this.hist = cur;
          return;
        }
        this.closeOverlay(cur.ov);
      }
      if (this.mode === 'menu' || this.mode === 'explore') {
        const t = to.tab || 'home';
        if (t !== this.histState().tab && $('#tab-' + t) && this.unlocked(t)) this.selectTab(t);
      }
    } finally {
      this.histBusy = false;
      this.hist = this.histState();
      try { history.replaceState(this.hist, '', '#' + this.hist.tab); } catch (e) { /* */ }
    }
  }
  closeOverlay(ov) {
    if (ov === 'nav') this.setNavOpen(false);
    else if (ov === 'more') { if (this.phone) this.phone.setSheet(false); }
    else if (ov === 'narr') this.closeNarrSheet();
    else if (ov === 'quiz') this.backToMenu(this.quizFrom === 'home' ? 'home' : this.quizFrom || 'synth');
    else if (ov === 'xq') this.explorer.start(null);
    else if (ov === 'proc') this.closeProcedure();
    else if (ov === 'drive') {
      // pause (Quitter), bilan, fiche de départ ou inspection : retour à la page Simulateur
      if (this.mode === 'drive') this.drive.exit();
      else this.backToMenu('drive');
    }
  }

  // ------------------------------------------------------------- rendu 3D
  initRenderer() {
    const r = this.renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: /[?&]capture/.test(location.search) });
    r.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    r.setSize(innerWidth, innerHeight);
    r.shadowMap.enabled = this.settings.quality !== 'low';
    r.shadowMap.type = THREE.PCFSoftShadowMap;
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.1;
    $('#app').appendChild(r.domElement);
    const s = this.scene = new THREE.Scene();
    s.background = new THREE.Color(0xc9d3dd);
    s.fog = new THREE.Fog(0xc9d3dd, 50, 120);
    const pm = new THREE.PMREMGenerator(r);
    s.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    s.environmentIntensity = 0.8;
    s.add(new THREE.HemisphereLight(0xffffff, 0x7a8088, 1.0));
    const sun = this.sun = new THREE.DirectionalLight(0xffffff, 1.7);
    sun.position.set(9, 18, 7); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -12, right: 12, top: 10, bottom: -10, near: 1, far: 50 });
    sun.shadow.bias = -0.0006;
    s.add(sun); s.add(sun.target);
    this.camera = new THREE.PerspectiveCamera(45, innerWidth / innerHeight, 0.05, 200);
    this.camera.position.set(9, 4, 9);
    this.camera.lookAt(0, 1.6, 0);
    addEventListener('resize', () => {
      r.setSize(innerWidth, innerHeight);
      this.camera.aspect = innerWidth / innerHeight; this.camera.updateProjectionMatrix();
      if (this.settings.scale === 'auto') this.applyLook();
      this.fitHome();
      this.fitSlideText();
      this.fitPage();
      if (this.mode === 'inspection') this.fitInsp();
      if (this.mode === 'brief') this.fitBrief();
    });
  }

  // cour de gravier : sol, tas de gravier, cônes
  buildSite() {
    const s = this.site = new THREE.Group();
    this.scene.add(s);
    const ground = new THREE.Mesh(new THREE.CircleGeometry(60, 48), new THREE.MeshStandardMaterial({ color: 0xa9a294, roughness: 0.95 }));
    ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; s.add(ground);
    const pad = new THREE.Mesh(new THREE.CircleGeometry(9, 40), new THREE.MeshStandardMaterial({ color: 0x9b9384, roughness: 1 }));
    pad.rotation.x = -Math.PI / 2; pad.position.y = 0.005; pad.receiveShadow = true; s.add(pad);
    const pile = new THREE.Mesh(new THREE.ConeGeometry(4.2, 2.6, 28, 1, false), new THREE.MeshStandardMaterial({ color: 0x8c8577, roughness: 1, flatShading: true }));
    pile.position.set(10.5, 1.3, -6); pile.scale.set(1, 1, 0.8); pile.castShadow = true; pile.receiveShadow = true; s.add(pile);
    const cone = (x, z) => {
      const c = coneQC(); c.position.set(x, 0, z); s.add(c);
    };
    cone(-6.5, 4); cone(-6.5, -4);
    for (const [x, z] of [[6.5, 5], [5.5, 6.5]]) { const b = baliseQC(); b.position.set(x, 0, z); s.add(b); }
  }

  // ------------------------------------------------------------- boucle
  loop() {
    requestAnimationFrame(() => this.loop());
    this.looping = true;
    this.histSync();
    this.menuEl = this.menuEl || $('#menu');
    const dt = Math.min(0.05, this.clock.getDelta());
    const t = this.clock.elapsedTime;
    if (this.mode !== 'explore' && this.camera.view && this.camera.view.enabled) this.camera.clearViewOffset();
    if (this.mode === 'explore') this.explorer.update(dt);
    else if (this.mode === 'drive') this.drive.update(dt);
    else if (this.mode === 'brief') this.briefPad();
    else if (this.mode !== 'shot') { if (!this.home3d.update(dt)) this.machine.update(this.machine.state, t); this.idleCamera(t); }
    // Prévention : le film est dessiné dans le cadre de la page (src/prevention.js)
    if (this.prev && this.prev.active && this.mode === 'menu' && this.currentTab === 'demo' && this.menuEl && !this.menuEl.classList.contains('hidden')) this.prev.update(dt);
    // pages du menu : le menu couvre toute la fenêtre, la vue 3D plein écran n'est pas dessinée (l'accueil dessine
    // son chargeur lui-même) ; moins de travail pour la carte graphique, surtout sur un grand écran
    if (this.mode === 'menu' && this.menuEl && !this.menuEl.classList.contains('hidden')) return;
    this.render();
  }

  render() {
    const r = this.renderer;
    if (this.mode === 'explore' && document.body.classList.contains('xp-catalog')) {
      const el = $('#xp-view').getBoundingClientRect();
      const H = innerHeight;
      r.setScissorTest(false); r.setViewport(0, 0, innerWidth, H);
      r.setClearColor(document.body.classList.contains('theme-nuit') ? 0x12161c : 0xf6f5f1, 1); r.clear();   // marges du catalogue : couleur de la page
      this.camera.aspect = el.width / el.height; this.camera.updateProjectionMatrix();
      r.setViewport(el.left, H - el.bottom, el.width, el.height); r.setScissor(el.left, H - el.bottom, el.width, el.height); r.setScissorTest(true);
      r.render(this.scene, this.camera);
      r.setScissorTest(false); r.setViewport(0, 0, innerWidth, H);
      return;
    }
    if (this.camera.aspect !== innerWidth / innerHeight) { this.camera.aspect = innerWidth / innerHeight; this.camera.updateProjectionMatrix(); }
    r.render(this.scene, this.camera);
    if (this.afterRender) this.afterRender(r);   // simulateur : rétroviseurs en vue Cabine
  }

  // menu : la caméra tourne lentement autour du chargeur (arrière-plan des pages)
  idleCamera(t) {
    const a = 0.8 + t * 0.05;
    this.camera.position.set(Math.sin(a) * 11, 4.2, Math.cos(a) * 11);
    this.camera.lookAt(0.4, 1.6, 0);
  }

  // ------------------------------------------------------------- interface : écrans, navigation
  showScreen(sel) {
    $$('.screen').forEach((s) => s.classList.add('hidden'));
    if (sel) $(sel).classList.remove('hidden');
    this.syncNav();
  }
  syncNav() {
    const drv = this.mode === 'drive';
    // inspection et fiche de départ d'un exercice : plein écran, sans le menu (comme le chariot)
    document.body.classList.toggle('with-nav', !drv && this.mode !== 'brief' && this.mode !== 'inspection');
    document.body.classList.toggle('in-play', drv);
    document.body.classList.toggle('driving', drv);
    document.body.classList.remove('demo');
    // accessibilité (demande 196) : on peut agrandir les pages avec deux doigts, sauf pendant la conduite
    // (le geste gênerait les commandes tactiles)
    const vp = document.querySelector('meta[name="viewport"]');
    if (vp) vp.content = `width=device-width, initial-scale=1${drv ? ', maximum-scale=1, user-scalable=no' : ''}, viewport-fit=cover`;
  }
  navWidth() {
    if (!document.body.classList.contains('with-nav') || document.body.classList.contains('phone-ui')) return 0;
    return $('#side-nav').getBoundingClientRect().right;
  }

  // Réglages › Avancé : nouveautés (src/nouveautes.js, produit par « npm run build » à partir du README ; comme le chariot)
  loadChangelog() {
    if (this.chgDone) return;
    this.chgDone = true;
    $('#chg-ver').textContent = VERSION;
    const esc2 = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const html = (t) => esc2(t).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/`([^`]+)`/g, '<code>$1</code>');
    const block = (e) => `<p class="chg-v"><b>${e.v}</b></p><ul>${e.t.map((p) => `<li>${html(p)}</li>`).join('')}</ul>`;
    const L = NOUVEAUTES.list || [];
    if (!L.length) { $('#chg-now').textContent = 'Liste des changements : voir le fichier README du projet.'; return; }
    $('#chg-now').innerHTML = block(L[0]);
    const old = L.slice(1, 3);
    if (old.length) { $('#chg-old .chg-text').innerHTML = old.map(block).join(''); $('#chg-old').classList.remove('hidden'); }
  }

  // Réglages › Avancé : manettes détectées (celle que le simulateur utilise est marquée)
  padPanel() {
    const el = $('#pad-panel'); if (!el) return;
    // boutons enfoncés et manches, en direct : on voit tout de suite si le navigateur reçoit les gestes
    const live = (g) => { const b = [...g.buttons].flatMap((x, i) => (x.pressed || x.value > 0.1 ? [i] : [])); return `Boutons : ${b.join(', ') || 'aucun'} · Manches : ${[...g.axes].map((v) => v.toFixed(1).replace('.', ',').replace('-0,0', '0,0')).join(' ; ')} · Disposition ${g.mapping === 'standard' ? 'standard' : 'non standard'}`; };
    const draw = () => {
      const all = [...(navigator.getGamepads ? navigator.getGamepads() : [])].filter((g) => g && g.connected);
      const used = findGamePad();
      el.innerHTML = all.length
        ? `<ul class="rules-list">${all.map((g) => `<li><span>${esc(g.id)}${used && used.index === g.index ? ' : <b>utilisée par le simulateur</b>' : /pupitre/i.test(g.id) ? ' : pupitre (non utilisé ici)' : ''}<br><small>${live(g)}</small></span></li>`).join('')}</ul>`
        : '<p class="note">Aucune manette détectée. Branchez-la, puis appuyez sur un de ses boutons.</p>';
    };
    draw();
    if (!this.padWatch) { this.padWatch = true; addEventListener('gamepadconnected', draw); addEventListener('gamepaddisconnected', draw); setInterval(() => { if (el.offsetParent) draw(); }, 150); }
  }

  selectTab(t) {
    // Outils et paramètres (engrenage) : on retient d'où l'on vient pour le bouton ✕ Retour
    if (t === 'help' && (this.currentTab !== 'help' || this.mode !== 'menu')) {
      const xp = this.mode === 'explore';
      this.helpFrom = { tab: xp ? 'discover' : (this.currentTab || 'home'), xpIdx: xp && this.explorer ? this.explorer.idx : -1 };
    }
    if (t === 'help') { this.loadChangelog(); this.padPanel(); }
    if (t === 'discover' || t === 'demo') this.ensure3D();
    if (!this.unlocked(t)) {
      const i = STEPS.findIndex((s) => s.tab === t);
      const prev = STEPS.slice(1, i).find((s) => !this.stepReq(s.tab).done);
      if (prev) { this.flash(`${stepOf(t).practice ? 'Pratique verrouillée' : 'Section verrouillée'}. Terminez d'abord la section ${prev.n}, ${prev.title} : ${this.stepReq(prev.tab).text}.`); return; }
    }
    this.setNavOpen(false);
    this.closeQuizInvite();
    if (this.prev && t !== 'demo') this.prev.close();
    if (t === 'discover') {
      $$('.tabs button[data-tab]').forEach((b) => b.classList.toggle('active', b.dataset.tab === t));
      this.syncNavToggle();
      this.currentTab = t;
      if (this.mode !== 'explore') this.explorer.start(null);
      this.enterStep(t);
      return;
    }
    if (this.mode === 'explore') this.explorer.exit(null);
    this.mode = 'menu';
    this.showScreen('#menu');
    this.currentTab = t;
    $$('.tabs button[data-tab]').forEach((b) => b.classList.toggle('active', b.dataset.tab === t));
    this.syncNavToggle();
    $$('.tab').forEach((s) => s.classList.toggle('active', s.id === 'tab-' + t));
    const main = $('.menu-main');
    if (main) main.scrollTop = 0;
    this.fitHome();
    this.enterStep(t);
    if (t === 'demo' && this.prev) this.prev.open();
    if (t === 'drive') this.markDefis();
    requestAnimationFrame(() => { if (DECKS[t]) this.fitSlideText(); this.fitPage(); });
  }
  enterStep(t) {
    const st = stepOf(t);
    this.stepsSeen = this.stepsSeen || store.get('stepsSeen', {});
    if (st && st.n) { this.stepsSeen[t] = true; store.set('stepsSeen', this.stepsSeen); }
    if (t === 'discover') this.todoClear('discover');
    this.syncSteps();
    this.narrator.stop();
    if (st) this.speakPage(...pageVoices(t, !!this.settings.student));
  }
  setNavOpen(on) {
    document.body.classList.toggle('nav-open', on);
    const tg = $('#nav-toggle'); if (tg) tg.setAttribute('aria-expanded', String(on));
  }
  syncNavToggle() { const cur = $('#nav-toggle .nt-cur'), act = $('.tabs button.active'); if (cur && act) cur.innerHTML = act.innerHTML; }

  // Mode individuel : chaque étape s'ouvre quand la précédente est terminée
  stepReq(tab) {
    const p = this.progress;
    const allRead = (k) => DECKS[k].slides.every((s) => this.read[k][s.t]);
    // J'utilise déjà : le test de classement fait remplace la lecture complète des sections
    if (this.usesAlready() && p.placement && tab !== 'drive') return { done: true, text: '' };
    if (tab === 'theory') return { done: allRead('theory') && !!p.theoryQuiz, text: 'voir toutes les vignettes et faire le quiz de sécurité' };
    if (tab === 'discover') return { done: this.explorer && this.explorer.allKeySeen() && !!p.partsQuiz, text: 'voir les pièces clés et faire le quiz des pièces' };
    if (tab === 'demo') return { done: !!(this.prev && this.prev.allSeen()), text: 'regarder tous les films' };
    if (tab === 'synth') {
      // comme le chariot : le quiz de révision, ou toutes les procédures remises en ordre
      const np = PROCEDURES.filter((pr) => p.procs && p.procs[pr.id]).length;
      return { done: !!p.review || np >= PROCEDURES.length, text: `faire le quiz de révision ou remettre en ordre les étapes des ${PROCEDURES.length} tâches (${np}/${PROCEDURES.length})` };
    }
    if (tab === 'drive') return { done: !!p.drive, text: 'charger le camion au simulateur' };
    return { done: true, text: '' };
  }
  unlocked(tab) {
    if (!this.settings.student) return true;
    // J'utilise déjà : les sections sont ouvertes ; le simulateur s'ouvre après le test, quand les notions à revoir sont revues
    if (this.usesAlready()) return tab !== 'drive' || (!!this.progress.placement && !this.todoList().length);
    const i = STEPS.findIndex((s) => s.tab === tab);
    if (i < 0) return true;
    return STEPS.slice(1, i).every((s) => this.stepReq(s.tab).done);
  }
  progressSet(k) { if (!k) return; this.progress[k] = true; store.set('progress', this.progress); this.syncSteps(); }
  usesAlready() { return ['experimente', 'connais'].includes(this.settings.level); }
  syncSteps() {
    this.syncTodo();   // fiches « À revoir »
    for (const st of STEPS) {
      const b = $(`.tabs button[data-tab="${st.tab}"]`);
      if (!b) continue;
      // Simulateur (pratique) : coché quand l'exercice est fait, dans les deux modes
      const done = st.n && st.tab !== 'home' && (this.settings.student || st.practice ? this.stepReq(st.tab).done : (this.stepsSeen || {})[st.tab]);
      b.classList.toggle('done', !!done);
      b.classList.toggle('visited', !!done);
      b.classList.toggle('locked', !this.unlocked(st.tab));
      const li = $(`#course-path li[data-step="${st.tab}"]`);
      if (li) { li.classList.toggle('done', !!done); li.classList.toggle('visited', !!done); li.classList.toggle('locked', !this.unlocked(st.tab)); }
    }
    document.body.classList.toggle('student', !!this.settings.student);
    if ($('#level-go')) this.syncLevel();   // bouton de l'accueil : « Reprendre la section… »
  }

  flash(t) {
    let el = $('#flash');
    if (!el) { el = document.createElement('div'); el.id = 'flash'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
    el.textContent = t; el.classList.add('on');
    clearTimeout(this.flashT); this.flashT = setTimeout(() => el.classList.remove('on'), 4200);
  }

  // Pendant la narration d'une page, l'élément que la voix nomme s'éclaire (classe narr-hl, comme le chariot,
  // demande 243) ; le contenu affiché ne change pas. Moment estimé par N.progress(), jusqu'au mot repère suivant.
  // Accueil (demandes 114 et 142 du chariot, 234) : la section nommée s'éclaire dans le menu de gauche (téléphone :
  // seulement si le menu déroulant est ouvert). Sécurité : chaque thème nommé dans la présentation de la section
  // éclaire sa vignette (.sec-thumb, mot écrit sous la vignette). Révision : la règle d'or lue s'éclaire (.gold).
  watchNarrHL() {
    clearInterval(this.narrHLT);
    const off = (keep) => $$('.narr-hl').forEach((e) => { if (e !== keep) e.classList.toggle('narr-hl', false); });
    const home = cleanVoice(WELCOME_VOICE), hv = forVoice(home).toLowerCase();
    const marks = HOME_MARKS.map(([w, tab]) => ({ at: hv.indexOf(w), tab })).filter((m) => m.at >= 0);
    const endAt = (M, k, txt) => (k + 1 < M.length ? M[k + 1].at : (txt.indexOf('.', M[k].at) + 1 || txt.length));
    // Sécurité : les mots des vignettes, cherchés dans l'ordre après « vignettes du haut »
    const theory = cleanVoice(stepOf('theory').voice), tv = forVoice(theory).toLowerCase();
    const tmarks = [];
    let from = tv.indexOf('vignettes du haut');
    if (from >= 0) {
      SAFETY.forEach((s, i) => {
        const at = s.w ? tv.indexOf(s.w.toLowerCase(), from) : -1;
        if (at >= 0) { tmarks.push({ at, i }); from = at + s.w.length; }
      });
    }
    const golds = GOLDEN_RULES.map((g) => cleanVoice(g.v));
    const hl = { k: -1, t: 0, tab: '' };
    // une section ou un thème nommé en fin de phrase reste éclairé au moins 1,5 s (le temps de le voir)
    const hold = (k, tab) => {
      if (k >= 0 && (k !== hl.k || tab !== hl.tab)) { hl.k = k; hl.tab = tab; hl.t = Date.now(); return k; }
      if (k < 0 && hl.k >= 0 && hl.tab === tab && Date.now() - hl.t < 1500) return hl.k;
      return k;
    };
    this.narrHLT = setInterval(() => {
      const N = this.narrator, b = document.body, txt = N.current && N.curClean;
      let el = null;
      if (txt && txt === home && (!this.currentTab || this.currentTab === 'home')
        && !(b.classList.contains('phone-ui') && !b.classList.contains('nav-open'))) {
        const pos = N.progress() * hv.length;
        const k = hold(marks.findIndex((m, j) => pos >= m.at - 2 && pos < endAt(marks, j, hv)), 'home');
        if (k >= 0) el = $(`#side-nav .tabs button[data-tab="${marks[k].tab}"]`);
      } else if (txt && txt === theory && this.currentTab === 'theory' && tmarks.length) {
        const pos = N.progress() * tv.length;
        const k = hold(tmarks.findIndex((m, j) => pos >= m.at - 2 && pos < endAt(tmarks, j, tv)), 'theory');
        if (k >= 0) el = $(`#theory .sec-thumb[data-slide="${tmarks[k].i}"]`);
      } else if (txt && this.currentTab === 'synth') {
        const g = golds.indexOf(txt);
        if (g >= 0) el = $(`#gold-grid .gold[data-gold="${g}"]`);
      }
      off(el);
      if (el) el.classList.add('narr-hl');
      if (!N.current && !N.paused) { off(null); clearInterval(this.narrHLT); }
    }, 100);
  }

  // narration des pages (option) : la voix lit la page affichée
  speakPage(...texts) {
    const list = texts.filter(Boolean);
    if (!this.settings.narrSlides || !list.length) return;
    const active = !navigator.userActivation || navigator.userActivation.hasBeenActive;
    if (!active) return;   // la voix ne démarre qu'après une première action (règle des navigateurs)
    this.narrator.prepare(list);
    this.narrator.sayAll(list);
    this.watchNarrHL();
  }
  // ce que la voix lit pour la page affichée (bouton lecture quand rien n'est dit)
  speakCurrent() {
    const t = this.mode === 'explore' ? 'discover' : this.currentTab || 'home';
    if (DECKS[t] && this.mode === 'menu') { this.speakPage(...this.slideVoice(t, this.deckIdx[t])); return; }
    this.speakPage(...pageVoices(t, !!this.settings.student));
  }
  setNarrSlides(on) {
    this.settings.narrSlides = on; store.set('settings', this.settings);
    const c = $('#opt-narr-slides'); if (c) c.checked = on;
    this.syncVoiceBtn();
    if (!on) this.narrator.stop(); else this.speakCurrent();
  }
  narrToggle() {
    const n = this.narrator;
    if (n.current) { if (n.paused) n.resume(); else n.pause(); return; }
    if (!this.settings.narrSlides) { this.setNarrSlides(true); return; }
    this.speakCurrent();
  }
  narrStep(d) {
    const n = this.narrator, k = this.currentTab;
    if (d < 0) { n.go(-1); return; }
    if (n.hasNext) { n.go(1); return; }
    // fin du texte de la fiche : fiche suivante (Sécurité)
    if (this.mode === 'menu' && DECKS[k] && this.deckIdx[k] < DECKS[k].slides.length - 1) { this.deckUser = true; this.showSlide(k, this.deckIdx[k] + 1); }
  }
  syncVoiceInfo() {
    const n = this.narrator, el = $('#voice-info');
    if (!el) return;
    el.textContent = n.kind === 'appareil' ? "La voix de l'appareil lit toutes les phrases."
      : n.recordedCount ? `${n.recordedCount} phrases sont préenregistrées en français du Québec. La voix de l'appareil lit les autres.`
        : "La voix de l'appareil lit les phrases. Les enregistrements en français du Québec s'ajoutent à chaque publication.";
  }
  setNarrVol(v) {
    this.settings.narrVol = clamp(v, 0, 1);
    this.narrator.setVolume(this.settings.narrVol);
    store.set('settings', this.settings);
    this.syncNarrVol();
  }
  syncNarrVol() {
    const pct = Math.round((this.settings.narrVol ?? 1) * 100);
    const vp = $('#vol-pop .vp-pct'); if (vp) vp.textContent = `${pct} %`;
    $$('.nci-vol-in').forEach((r) => { if (document.activeElement !== r) r.value = String(pct); });
    $$('.nci-vol').forEach((l) => { l.title = `Volume de la narration : ${pct} %`; l.classList.toggle('mute', pct === 0); });
  }
  // Porte-voix du menu : au survol, pendant la narration, une réglette règle le volume (la molette aussi)
  initVolPop() {
    const btn = $('#voice-btn');
    if (!btn) return;
    const pop = document.createElement('div');
    pop.id = 'vol-pop'; pop.className = 'nci-vol hidden';
    pop.setAttribute('role', 'group'); pop.setAttribute('aria-label', 'Volume de la narration');
    pop.innerHTML = '<svg class="i" aria-hidden="true"><use href="#i-volume"/></svg><input type="range" class="nci-vol-in" min="0" max="100" step="5" value="100" aria-label="Volume de la narration"><span class="vp-pct">100 %</span>';
    document.body.appendChild(pop);
    let timer = 0;
    const active = () => !btn.classList.contains('off') && !document.body.classList.contains('phone-ui') && btn.offsetParent !== null;
    const show = () => {
      clearTimeout(timer);
      if (!active()) return;
      const r = btn.getBoundingClientRect();
      pop.classList.toggle('hidden', false);
      const nav = btn.closest('aside') || btn;
      pop.style.left = `${Math.round(Math.max(r.right, nav.getBoundingClientRect().right) + 10)}px`;
      pop.style.top = `${Math.round(r.top + r.height / 2 - pop.offsetHeight / 2)}px`;
    };
    const hide = () => { clearTimeout(timer); timer = setTimeout(() => pop.classList.add('hidden'), 350); };
    for (const el of [btn, pop]) { el.addEventListener('pointerenter', show); el.addEventListener('pointerleave', hide); }
    btn.addEventListener('click', () => requestAnimationFrame(() => { if (!active()) pop.classList.add('hidden'); }));
    for (const el of [btn, pop]) el.addEventListener('wheel', (e) => {
      if (pop.classList.contains('hidden')) return;
      e.preventDefault();
      this.setNarrVol((this.settings.narrVol ?? 1) + (e.deltaY < 0 ? 0.05 : -0.05));
    }, { passive: false });
  }
  setNarrRate(r) {
    this.settings.narrRate = r; store.set('settings', this.settings);
    this.narrator.setRate(r);
    const sel = $('#opt-narr-rate');
    if (sel) { if (![...sel.options].some((o) => +o.value === r)) sel.add(new Option(`${String(r).replace('.', ',')}×`, String(r))); sel.value = String(r); }
    const txt = `${String(r).replace('.', ',')}×`;
    $$('.nci-rate').forEach((b) => { b.textContent = txt; b.title = `Vitesse de la narration : ${txt}. Cliquez pour changer la vitesse.`; });
  }
  syncVoiceBtn() {
    // accueil : invitation à écouter la narration (demande 255, comme le pont) : visible, sans obligation ; une touche l'active ou la coupe
    const hv = document.getElementById('home-voice');
    if (hv) {
      const on = !!this.settings.narrSlides;
      hv.classList.toggle('off', !on);
      hv.setAttribute('aria-pressed', String(on));
      hv.querySelector('span').textContent = on ? 'Narration activée' : 'Écouter la narration';
      hv.title = on ? 'La voix lit chaque page. Touchez pour la couper.' : 'Une voix lit chaque page. Vous pouvez la couper à tout moment.';
    }
    const b = $('#voice-btn');
    if (b) {
      const on = !!this.settings.narrSlides;
      b.classList.toggle('off', !on);
      b.setAttribute('aria-pressed', String(on));
      b.title = on ? 'Narration activée : la voix lit les pages et les vignettes. Cliquez pour la couper.' : 'Narration coupée : cliquez pour que la voix lise les pages et les vignettes.';
    }
    if (this.narrator) this.syncNarrCtl();
  }

  // ------------------------------------------------------------- construction du menu
  buildMenu() {
    $$('.app-version').forEach((e) => { e.textContent = `v${VERSION}`; });
    const ico = (id) => `<svg class="sec-ico" aria-hidden="true"><use href="#ic-${id}"/></svg>`;
    $('#level-row').innerHTML = LEVELS.filter((l) => !l.hidden).map((l) => `<button type="button" class="level-btn" role="radio" aria-checked="false" data-level="${l.id}"><b><i class="lv-badge" aria-hidden="true">${l.badge}</i>${esc(l.t)}</b><span>${esc(l.d)}</span></button>`).join('');
    document.querySelectorAll('#level-row [data-level]').forEach((b) => b.addEventListener('click', () => this.setLevel(b.dataset.level)));
    this.syncLevel();
    // accueil : image fixe seulement si la 3D est impossible ou trop lente (comme le chariot)
    setTimeout(() => { const f = $('#home-fig'); if (f && !f.classList.contains('live')) { const im = f.querySelector('img[data-src]'); if (im && !im.getAttribute('src')) im.src = `${im.dataset.src}?v=${VERSION}`; f.classList.add('fallback'); } }, 15000);
    // accueil : durée estimée de chaque section et total (demande 290)
    { const L = STEPS.filter((st) => DUREES[st.tab]), tot = L.reduce((n, st) => n + DUREES[st.tab], 0);
      $('#home-durs').innerHTML = `<b class="hd-tot">${dureeTotal(tot)}</b>` + L.map((st) => `<span class="hd-sec">${st.practice ? '' : `<i>${st.n}</i> `}${esc(st.title)} <span class="hd-min">${dureeTxt(DUREES[st.tab])}</span></span>`).join(''); }
    for (const st of STEPS) {
      const head = $(`#tab-${st.tab} .sec-head`);
      if (!head) continue;
      const num = st.practice ? '' : `<span class="step-num" aria-hidden="true">${String(st.n).padStart(2, '0')}</span>`;
      const extra = DECKS[st.tab] ? `<div class="sec-tools"><button class="sec-reset" aria-label="Tout décocher" data-reset="${st.tab}" title="Pour un nouveau groupe, remettre toutes les vignettes à « non consultée »"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M3 4v5h5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>Tout décocher</button></div>` : '';
      head.classList.toggle('teal', !!st.n && st.n % 2 === 0);
      head.classList.toggle('slim', !!st.practice);
      head.innerHTML = `${ico(st.icon)}${num}<div><h2 class="tab-title">${st.head || st.title}</h2><p class="lead">${st.lead}</p></div>${extra}`;
    }
    $$('[data-reset]').forEach((b) => b.addEventListener('click', () => this.resetDeck(b.dataset.reset)));
    for (const k of Object.keys(DECKS)) this.buildDeck(k);
    this.buildDash();
    this.buildDrive();
    this.buildSynth();
    this.prev = new Prevention(this);
    this.syncSteps();
    this.syncVoiceBtn();
    this.selectTab('home');
  }

  // ------------------------------------------------------------- vignettes (étapes 1 et 3)
  buildDeck(k) {
    const D = DECKS[k], R = this.read[k];
    const thumb = (s, i) => `<button class="sec-thumb${R[s.t] ? ' read' : ''}" role="tab" data-slide="${i}" title="${esc(s.t)}">
        <span class="th-mini">${ILLUS[s.ill] ? ILLUS[s.ill]() : ''}</span><span class="th-word">${esc(s.w)}</span><i class="seen" aria-hidden="true">${icon('check')}</i></button>`;
    $('#' + k).innerHTML = `<div class="sec-deck">
      <div class="sec-strip${D.groups ? ' sec-grouped' : ''}" role="tablist">${D.groups ? D.groups.map((name, g) => {
        const items = D.slides.map((s, i) => [s, i]).filter(([s]) => s.grp === g + 1);
        return `<div class="sec-grp" style="--n:${items.length}"><div class="sec-grp-h"><span>${esc(name)}</span><button type="button" class="sec-grp-quiz" data-act="${D.quiz}" data-grp="${g + 1}" data-from="${k}" title="Court quiz : ${esc(name)}">Quiz</button></div>
          <div class="sec-grp-row">${items.map(([s, i]) => thumb(s, i)).join('')}</div></div>`;
      }).join('') : D.slides.map((s, i) => thumb(s, i)).join('')}
        <button class="sec-thumb sec-quiz" data-act="${D.quiz}" data-from="${k}" title="Quiz de la section"><span class="th-mini"><svg class="sec-ico" aria-hidden="true"><use href="#ic-quiz"/></svg></span><span class="th-word">Quiz</span><i class="seen" aria-hidden="true">${icon('check')}</i></button></div>
      <div class="sec-slide" id="${k === 'theory' ? 'sec-slide' : 'sec-slide-' + k}"></div>
      <div class="sec-foot"${k === 'theory' ? ' id="sec-foot"' : ''}>
        <button type="button" class="sf-btn sf-prev" aria-label="Point précédent" title="Point précédent (flèche gauche)">${icon('back')}</button>
        <div class="sf-body"><div class="sf-pos"></div><p class="sf-text" aria-live="polite"></p></div>
        <button type="button" class="sf-btn sf-next primary" aria-label="Point suivant" title="Point suivant (flèche droite)">${icon('forward')}</button>
      </div>
    </div>`;
    $(`#${k} .sf-prev`).addEventListener('click', () => this.deckStep(k, -1));
    $(`#${k} .sf-next`).addEventListener('click', () => this.deckStep(k, 1));
    swipePoints($(`#${k} .sec-slide`), (d) => this.deckStep(k, d));
    $$(`#${k} .sec-thumb[data-slide]`).forEach((b) => b.addEventListener('click', () => { this.deckUser = true; this.showSlide(k, +b.dataset.slide); }));
    // toucher un point : il est mis en évidence, le dessin montre sa scène ; la narration lit à partir de ce point
    $(`#${k} .sec-slide`).addEventListener('click', (e) => {
      const p = e.target.closest('.sec-text [data-pt]');
      if (!p) return;
      const n = +p.dataset.pt;
      this.setPoint(k, n, { mark: true });
      if (this.settings.narrSlides) this.speakPage(...this.slideVoice(k, this.deckIdx[k]).slice(n));
    });
    // la personne fait défiler le texte elle-même : tout le texte reprend le même éclairage (comme le chariot)
    const unfocus = () => { if (!this.slideFocus) return; this.slideFocus = false; const t = $(`#${k} .sec-text`); if (t) t.classList.remove('reading'); };
    ['wheel', 'touchmove'].forEach((ev) => $(`#${k}`).addEventListener(ev, (e) => { if (e.target.closest('.sec-slide')) unfocus(); }, { passive: true }));
    this.showSlide(k, 0, true);
  }
  resetDeck(k) {
    this.read[k] = {}; store.set(DECKS[k].key, {});
    $$(`#${k} .sec-thumb[data-slide]`).forEach((x) => x.classList.remove('read'));
    this.showSlide(k, this.deckIdx[k]);
  }
  showSlide(k, i, silent = false, pt = 0) {
    const slides = DECKS[k].slides, n = slides.length;
    i = (i + n) % n;
    this.deckIdx[k] = i;
    const s = slides[i], box = $(`#${k} .sec-slide`);
    box.innerHTML = `<figure class="th-fig"></figure><div class="sec-text">${slideTextHtml(s)}</div>`;
    this.figPart = null;
    const p0 = pt < 0 ? s.p.length : pt;
    this.setPoint(k, p0, { open: true, mark: p0 > 0 });
    $$(`#${k} .sec-thumb[data-slide]`).forEach((b) => { const on = +b.dataset.slide === i; b.classList.toggle('on', on); b.setAttribute('aria-selected', String(on)); });
    const th = $(`#${k} .sec-thumb[data-slide="${i}"]`);
    if (th && !silent) th.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    if (!silent) this.markRead(k, s);
    requestAnimationFrame(() => this.fitSlideText());
    if (this.deckUser && !silent) this.speakPage(...this.slideVoice(k, i).slice(p0));
  }
  // Barre du bas (comme le chariot) : point suivant / précédent ; au bout de la fiche, premier point de la
  // suivante (dernier point de la précédente)
  deckStep(k, d) {
    const D = DECKS[k];
    if (!D) return;
    const i = this.deckIdx[k], s = D.slides[i], n = (this.slidePt || 0) + d;
    this.deckUser = true;
    if (n >= 0 && n <= s.p.length) {
      this.setPoint(k, n, { mark: true });
      if (this.settings.narrSlides) this.speakPage(...this.slideVoice(k, i).slice(n));
      return;
    }
    const j = i + d;
    if (j < 0 || j >= D.slides.length) return;
    this.showSlide(k, j, false, d > 0 ? 0 : -1);
  }
  // ouvre le thème d'une ancienne fiche (titre d'origine), au premier point de cette fiche (tests, liens)
  openCard(t) {
    const r = themeOfCard(t), k = 'theory';
    if (!r) return false;
    const i = DECKS[k].slides.indexOf(r.s);
    this.showSlide(k, i, true);
    this.setPoint(k, r.part ? r.s.risk[r.part - 1] + 1 : 0, { mark: !!r.part });
    return true;
  }
  // Dessin d'une fiche d'origine du thème : dessin animé (ill), schéma à régler (fig) ou grille des signaux, et sa légende
  partHTML(P, j) {
    const cap = P.img ? `<figcaption>${esc(P.img)}</figcaption>` : '';
    if (P.ill === 'signaux') return this.signalsHTML().replace('<div class="th-fig sig-fig">', `<div class="th-fig sig-fig" data-part="${j}">`);
    if (P.fig) return `<figure class="th-fig lab-fig" data-part="${j}">${this.stabFig(P.fig)}${cap}</figure>`;
    return `<figure class="th-fig" data-part="${j}" data-ill="${esc(P.ill || '')}">${ILLUS[P.ill] ? ILLUS[P.ill]() : ''}${cap}</figure>`;
  }
  // Point k de la fiche affichée (0 = le risque) : mis en évidence ; le dessin montre la fiche d'origine de ce point
  // (dessin, schéma ou signaux) et la scène de ce point (data-pt = rang du point dans la fiche d'origine).
  setPoint(k, n, { open = false, mark = false } = {}) {
    const s = DECKS[k] && DECKS[k].slides[this.deckIdx[k]], box = $(`#${k} .sec-slide`);
    if (!s || !box) return;
    n = clamp(n | 0, 0, s.p.length);
    this.slidePt = n;
    // lecture guidée : un point choisi, parcouru (barre du bas) ou lu par la narration reste net, les autres pâlissent
    this.slideFocus = !!mark;
    { const t = box.querySelector('.sec-text'); if (t) t.classList.toggle('reading', !!mark && this.settings.readFocus !== false); }
    box.querySelectorAll('.sec-text [data-pt]').forEach((e) => {
      const on = mark && +e.dataset.pt === n;
      e.classList.toggle('pt-on', on);
      e.classList.toggle('pt-cur', +e.dataset.pt === n);   // point en cours, même sans lecture guidée (mode participant)
      if (on) requestAnimationFrame(() => requestAnimationFrame(() => {
        const t = box.querySelector('.sec-text'), eb = e.getBoundingClientRect(), tb = t.getBoundingClientRect();
        // la page défile (Claire, fiche empilée) : le point reste visible au-dessus de la barre du bas, collée en bas (comme le chariot)
        if (t.scrollHeight <= t.clientHeight + 1 && !document.body.classList.contains('phone-ui')) {
          const f = $(`#${k} .sec-foot`);
          e.style.scrollMarginBottom = ((f ? f.offsetHeight : 0) + 16) + 'px';
          e.style.scrollMarginTop = '16px';
          e.scrollIntoView({ block: 'nearest' });
        } else if (eb.top < tb.top || eb.bottom > tb.bottom) e.scrollIntoView({ block: 'nearest' });
      }));
    });
    const foot = $(`#${k} .sec-foot`);
    if (foot) {
      const N = s.p.length + 1, i = this.deckIdx[k];
      foot.querySelector('.sf-pos').innerHTML = `<b>${esc(s.t)}</b><span>${n + 1}&nbsp;/&nbsp;${N}</span>`;
      // phrase clé du thème (comme le chariot : champ r), sinon le point lu
      foot.querySelector('.sf-text').innerHTML = strong(s.r || (n ? s.p[n - 1] : s.d));
      foot.querySelector('.sf-prev').disabled = i === 0 && n === 0;
      foot.querySelector('.sf-next').disabled = i === DECKS[k].slides.length - 1 && n === N - 1;
    }
    const { part, local } = pointPart(s, n), P = s.parts ? s.parts[part] : s;
    let fig = box.querySelector(':scope > .th-fig'), fresh = false;
    if (this.figPart !== part || !fig || fig.dataset.part === undefined) {
      const was = this.figPart;
      this.figPart = part;
      const tmp = document.createElement('div');
      tmp.innerHTML = this.partHTML(P, part);
      const nf = tmp.firstElementChild;
      if (fig) fig.replaceWith(nf); else box.prepend(nf);
      fig = nf; fresh = was !== null || open;
      box.classList.toggle('sig-slide', P.ill === 'signaux');
      box.classList.toggle('lab-slide', !!P.fig);
      if (P.fig) this.bindStab(box);
      if (P.ill === 'signaux') this.bindSignals(box);
      if (!open) requestAnimationFrame(() => this.fitSlideText());
    }
    if (fig.dataset.pt !== String(local) || fresh) {
      fig.dataset.pt = String(local);
      if (!fig.dataset.tap && fig.querySelector('.th-svg') && !P.fig && P.ill !== 'signaux') {
        fig.dataset.tap = '1'; fig.title = 'Toucher l\'image pour revoir l\'animation';
        fig.addEventListener('click', () => this.runIllus(fig, true));
      }
      this.runIllus(fig, false, open);
    }
  }
  // Animations des illustrations (comme le chariot, demandes 162 et 168) : dessin immobile d'abord (3 s à l'ouverture
  // de la fiche, 0,8 s à un nouveau point), puis l'animation du point lu joue une fois (deux au plus), finit son cycle
  // et s'arrête. Toucher l'image la rejoue (force). « Figer les animations » (body.still-illus) : aucune animation.
  runIllus(fig, force = false, open = false) {
    if (!fig || !fig.getAnimations) return;
    const known = this.illusIt || (this.illusIt = new WeakMap());
    requestAnimationFrame(() => {
      const mine = fig.illusAnims || (fig.illusAnims = new Set());
      const all = fig.getAnimations({ subtree: true });
      const an = force ? [...new Set([...all, ...[...mine].filter((a) => a.playState !== 'idle' && a.effect && fig.contains(a.effect.target))])] : all.filter((a) => !known.has(a));
      all.forEach((a) => mine.add(a));
      for (const a of this.illusPend || []) if (a.playState === 'paused' && a.effect && fig.contains(a.effect.target) && !an.includes(a)) an.push(a);
      if (!an.length) return;
      this.illusPend = an;
      clearTimeout(this.illusT); clearTimeout(this.illusGo);
      const wait = force ? 0 : open ? 3000 : 800;
      let T = 0;
      for (const a of an) {
        if (!known.has(a)) known.set(a, a.effect.getTiming().iterations);
        const it = known.get(a), t = a.effect.getTiming();
        a.effect.updateTiming({ iterations: it });
        a.currentTime = 0;
        if (wait) a.pause(); else a.play();
        T = Math.max(T, (t.delay || 0) + (+t.duration || 0) * (it === Infinity ? 1 : it));
      }
      const go = () => {
        if (wait) an.forEach((a) => { if (a.playState === 'paused') a.play(); });
        // boucles : après le temps prévu, chacune termine le cycle en cours et s'arrête (fin de cycle = dessin au repos)
        this.illusT = setTimeout(() => {
          for (const a of fig.getAnimations({ subtree: true })) {
            if (known.get(a) !== Infinity || a.playState !== 'running') continue;
            a.effect.updateTiming({ iterations: (a.effect.getComputedTiming().currentIteration || 0) + 1 });
          }
        }, Math.max(T, 5000));
      };
      if (wait) this.illusGo = setTimeout(go, wait); else go();
    });
  }
  // narration d'une fiche : titre et risque, chaque alinéa, puis « Pour continuer… » (sauf la dernière fiche)
  slideVoice(k, i) {
    const slides = DECKS[k].slides;
    return [...slideVoiceParts(slides[i]), ...(i < slides.length - 1 ? [SLIDE_NEXT] : [])];
  }
  // Texte des fiches aussi gros que possible sans défiler (comme le chariot) : image dans le tiers de gauche,
  // texte dans les deux tiers de droite ; toutes les fiches d'une série ont la même taille de texte, celle de
  // la plus longue (mesurée une fois pour chaque taille de fenêtre et de texte). L'image rapetisse d'abord.
  fitSlideText() {
    for (const k of Object.keys(DECKS)) {
      const sl = $(`#${k} .sec-slide`), t = sl && sl.querySelector('.sec-text');
      if (!t || t.offsetParent === null) continue;
      const tab = $('#tab-' + k);
      const ft = $(`#${k} .sf-text`);
      const unfit = () => { tab.classList.remove('sec-tight', 'sec-tight2'); if (ft) ft.style.minHeight = ''; t.style.fontSize = ''; t.style.removeProperty('--read'); sl.classList.remove('fit-fig', 'sec-hug'); const c = sl.querySelector('figcaption'); if (c) c.style.fontSize = ''; const g = sl.querySelector('.th-svg'); if (g) g.style.maxHeight = ''; };
      if (sl.classList.contains('sig-slide')) requestAnimationFrame(() => this.fitSignals(sl));
      if (innerWidth <= 1000) { document.body.classList.remove('sec-stack'); unfit(); continue; }
      const z0 = this.uiScale || 1;
      document.body.classList.remove('sec-stack');
      sl.classList.remove('sec-hug');
      if (innerWidth / z0 <= 700) { document.body.classList.add('sec-stack'); unfit(); continue; }
      const fig = sl.querySelector('.th-fig'), cap = fig && fig.querySelector('figcaption'), svg = fig && !fig.classList.contains('sig-fig') && fig.querySelector('.th-svg');
      sl.classList.add('fit-fig');
      const room = () => { const cs = getComputedStyle(sl); return sl.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom); };
      const fitFig = () => {
        if (!svg) return;
        svg.style.maxHeight = '';
        const over = fig.scrollHeight - room();
        if (over > 0) svg.style.maxHeight = Math.max(80, svg.getBoundingClientRect().height / (sl.getBoundingClientRect().height / (sl.offsetHeight || 1) || 1) - over) + 'px';
      };
      const fits = () => t.scrollHeight <= t.clientHeight + 1;
      const setAll = (z) => { t.style.fontSize = z.toFixed(2) + 'em'; t.style.setProperty('--read', (18 * z).toFixed(1) + 'px'); if (cap) cap.style.fontSize = (18 * 0.88 * Math.min(1, z + 0.1)).toFixed(1) + 'px'; fitFig(); };
      const key = `${innerWidth}x${innerHeight}@${z0}`;
      // barre du bas (comme le chariot) : hauteur du point le plus long de la série (elle ne saute pas d'un point à l'autre)
      const footFit = () => {
        if (!ft) return;
        if (ft.offsetParent === null) { ft.style.minHeight = ''; return; }
        const fk = `${key}:${document.body.className}:${tab.className}`;
        this.secFoot = this.secFoot || {};
        if (!this.secFoot[k] || this.secFoot[k].key !== fk) {
          const keep = ft.innerHTML;
          ft.style.minHeight = '';
          let h = 0;
          for (const x of DECKS[k].slides) for (const q of (x.r ? [x.r] : [x.d, ...x.p])) { ft.innerHTML = strong(q); h = Math.max(h, ft.scrollHeight); }
          ft.innerHTML = keep;
          this.secFoot[k] = { key: fk, h };
        }
        const mx = parseFloat(getComputedStyle(ft).maxHeight);
        ft.style.minHeight = (mx > 0 ? Math.min(this.secFoot[k].h, mx) : this.secFoot[k].h) + 'px';
      };
      this.secFit = this.secFit || {};
      if (!this.secFit[k] || this.secFit[k].key !== key) {
        const keep = t.innerHTML, slides = DECKS[k].slides.filter((x) => x.ill !== 'signaux');
        const need = () => { let z = 1; setAll(1); while (!fits() && z - 0.04 >= this.slideZMin()) { z -= 0.04; setAll(z); } return z; };
        const each = () => Math.min(...slides.map((x) => { t.innerHTML = slideTextHtml(x); return need(); }));
        // fenêtre basse, par paliers (comme le chariot) : 1) en-tête et vignettes aplatis ; 2) seulement si la fiche
        // garde moins de la moitié de la hauteur : la barre du bas garde la navigation (le point se lit, surligné, dans la liste)
        const deck = sl.parentElement;
        let tight = 0, z = 1;
        for (; tight <= 2; tight++) {
          tab.classList.toggle('sec-tight', tight >= 1); tab.classList.toggle('sec-tight2', tight >= 2);
          footFit(); z = each();
          if (z >= 1 || (tight === 1 && sl.offsetHeight >= deck.clientHeight * 0.5)) break;
        }
        tight = Math.min(tight, 2);
        t.innerHTML = keep;
        this.secFit[k] = { key, z, tight };
      }
      tab.classList.toggle('sec-tight', this.secFit[k].tight >= 1);
      tab.classList.toggle('sec-tight2', this.secFit[k].tight >= 2);
      footFit();
      let z = this.secFit[k].z;
      setAll(z);
      while (!fits() && z - 0.04 >= this.slideZMin()) { z -= 0.04; setAll(z); }
      // la fiche tient : le cadre se resserre sur son contenu ; sinon la liste défile (la barre du bas reste visible)
      sl.classList.toggle('sec-hug', fits());
    }
  }
  // Vignette « Signaux » : la grille des signaux se réduit pour tenir dans la fiche
  fitSignals(sl) {
    const g = sl.querySelector('.sig-grid');
    if (!g) return;
    g.style.zoom = '';
    if (innerWidth <= 1000) return;
    const f = sl.querySelector('.sig-fig'), over = () => f.scrollHeight > f.clientHeight + 1;
    let z = 1;
    while (over() && z > 0.5) { z -= 0.05; g.style.zoom = String(z); }
  }
  markRead(k, s) {
    const D = DECKS[k], R = this.read[k];
    const before = D.slides.every((x) => R[x.t]);
    R[s.t] = true;
    store.set(D.key, R);
    const th = $(`#${k} .sec-thumb[data-slide="${D.slides.indexOf(s)}"]`);
    if (th) th.classList.add('read');
    if (this.settings.student) this.syncSteps();
    this.todoClear(`${k}:${s.t}`);
    if (!before && D.slides.every((x) => R[x.t])) this.inviteQuiz($(`#${k} .sec-slide .th-fig`) || $(`#${k} .sec-slide`), D.quiz, k);
  }
  inviteQuiz(host, act, from) {
    if (!host) return;
    this.closeQuizInvite();
    const el = document.createElement('div');
    el.className = 'quiz-invite';
    el.setAttribute('role', 'dialog');
    el.innerHTML = `<div class="qi-card"><p class="qi-t">✔ Vous avez tout consulté.</p><p class="qi-q">${esc(QUIZ_INVITE)}</p>
      <div class="qi-acts"><button class="primary" data-act="${act}" data-from="${from}">Commencer le quiz</button><button class="qi-later">Plus tard</button></div></div>`;
    el.addEventListener('click', (e) => {
      const a = e.target.closest('[data-act]');
      if (a && a.dataset.act === 'xq-start') { this.closeQuizInvite(); this.explorer.startQuiz(); return; }
      if (a || e.target.closest('.qi-later')) this.closeQuizInvite();
    });
    host.appendChild(el);
    // image trop petite (téléphone) : la carte s'affiche au centre de l'écran, entière
    const card = el.querySelector('.qi-card');
    if (card && card.scrollHeight + 24 > el.clientHeight) el.classList.add('qi-fixed');
    // l'invitation se dit après la phrase en cours (la fiche qui vient de s'ouvrir), sans la couper (demande 282)
    setTimeout(() => { if (el.isConnected && this.settings.narrSlides && (!navigator.userActivation || navigator.userActivation.hasBeenActive)) this.narrator.sayAfter(QUIZ_INVITE); }, 0);
  }
  closeQuizInvite() { $$('.quiz-invite').forEach((e) => e.parentNode.removeChild(e)); }

  // Signaux à bras : cartes (illustration, nom, description) dans la vignette « Signaux »
  signalsHTML() {
    return `<div class="th-fig sig-fig"><div class="sig-grid">${SIGNALS.map((g) => `<button class="gold sig" data-sig="${g.id}" title="${esc(g.d)}"><span class="gold-pic">${signalSVG(g.id)}</span><span class="gold-r">${esc(g.t)}</span></button>`).join('')}
      <button class="gold sig sig-quiz" data-act="quiz-signals" data-from="theory"><span class="gold-pic"><svg class="sec-ico big" aria-hidden="true"><use href="#ic-quiz"/></svg></span><span class="gold-r">Quiz des signaux</span></button></div><p class="sig-desc">Touchez un signal pour lire sa description.</p></div>`;
  }
  bindSignals(box) {
    box.querySelectorAll('[data-sig]').forEach((b) => b.addEventListener('click', () => {
      box.querySelectorAll('[data-sig]').forEach((x) => x.classList.toggle('on', x === b));
      const g = SIGNALS.find((x) => x.id === b.dataset.sig);
      box.querySelector('.sig-desc').innerHTML = `<b>${esc(g.t)} :</b> ${esc(g.d)}`;
      this.speakPage(`${g.t}. ${g.d}`);
    }));
  }

  // ------------------------------------------------------------- vignettes du poste de conduite
  // Comme la section Sécurité : une rangée de vignettes (dessin + mot), la vignette Quiz à la fin, puis la
  // page choisie qui remplit le reste de l'écran (sans ascenseur : elle se réduit juste assez).
  // pages : [{ w : mot de la vignette, art : dessin SVG, html : contenu, voice : texte lu }]
  buildPages(k, pages, quiz, from = k, qword = 'Quiz') {
    this.pages = this.pages || {};
    this.pages[k] = pages;
    const seen = store.get('pagesSeen-' + k, {}) || {};
    $('#' + k).innerHTML = `<div class="sec-deck pg-deck">
      <div class="sec-strip" role="tablist">${pages.map((p, i) => `<button class="sec-thumb${seen[i] ? ' read' : ''}" role="tab" data-page="${i}" title="${esc(p.t || p.w)}">
        <span class="th-mini">${p.art}</span><span class="th-word">${esc(p.w)}</span><i class="seen" aria-hidden="true">${icon('check')}</i></button>`).join('')}
        <button class="sec-thumb sec-quiz" data-act="${quiz}" data-from="${from}" title="Quiz de la section"><span class="th-mini"><svg class="sec-ico" aria-hidden="true"><use href="#ic-quiz"/></svg></span><span class="th-word">${esc(qword)}</span><i class="seen" aria-hidden="true">${icon('check')}</i></button></div>
      <div class="sec-slide pg-slide" id="sec-slide-${k}"><div class="pg-in">${pages.map((p, i) => `<div class="pg-page" data-page="${i}" hidden>${p.html}</div>`).join('')}</div></div>
    </div>`;
    $$(`#${k} .sec-thumb[data-page]`).forEach((b) => b.addEventListener('click', () => this.showPage(k, +b.dataset.page, true)));
    this.showPage(k, 0);
  }
  showPage(k, i, user = false) {
    const pages = this.pages[k];
    this.pageIdx = this.pageIdx || {};
    this.pageIdx[k] = i;
    $$(`#${k} .pg-page`).forEach((d) => { d.hidden = +d.dataset.page !== i; });
    $$(`#${k} .sec-thumb[data-page]`).forEach((b) => { const on = +b.dataset.page === i; b.classList.toggle('on', on); b.setAttribute('aria-selected', String(on)); });
    if (pages[i].show) pages[i].show();
    if (user) {
      const seen = store.get('pagesSeen-' + k, {}) || {};
      seen[i] = true;
      store.set('pagesSeen-' + k, seen);
      const th = $(`#${k} .sec-thumb[data-page="${i}"]`);
      if (th) { th.classList.add('read'); th.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
      this.todoClear(`${k}:${pages[i].w}`);
      if (k === 'dash') this.todoClear('dash');
      if (pages[i].voice) this.speakPage(...[].concat(pages[i].voice));
    }
    requestAnimationFrame(() => this.fitPage());
  }

  // ------------------------------------------------------------- fiches de stabilité (section Sécurité)
  // Le schéma remplace le dessin de la fiche : réglages, schéma et résultat (une seule fiche affichée à la fois).
  stabFig(kind) {
    const E = STAB_EXAMPLE;
    if (kind === 'side') return `<div class="stab-panel lab-panel">
      <div class="stab-ctl">
        <label>Outil <select id="st-tool">${TOOL_RATIO.map((t) => `<option value="${t.id}">${esc(t.n)}</option>`).join('')}</select></label>
        <label>Braquage <select id="st-art"><option value="ligne">En ligne droite</option><option value="braq" selected>Maximal (40°)</option></select></label>
        <label class="st-range">Charge dans l'outil <span><input type="range" id="st-load" min="0" max="${Math.round(E.baseLigne * 1.15 / 100) * 100}" step="100" value="4000"><b id="st-load-t"></b></span></label>
      </div>
      <div class="stab-fig" id="st-side"></div><div class="stab-out" id="st-side-out"></div></div>`;
    if (kind === 'rear') return `<div class="stab-panel lab-panel">
      <div class="stab-ctl">
        <label class="st-range">Hauteur du godet <span><input type="range" id="st-h" min="0" max="1" step="0.05" value="0.1"><b id="st-h-t"></b></span></label>
        <label class="st-range">Pente transversale <span><input type="range" id="st-sl" min="0" max="35" step="1" value="5"><b id="st-sl-t"></b></span></label>
      </div>
      <div class="stab-fig" id="st-rear"></div><div class="stab-out" id="st-rear-out"></div></div>`;
    if (kind === 'weight') return this.weightHTML();
    return '';
  }
  bindStab(box) {
    const E = STAB_EXAMPLE;
    const side = () => {
      if (!$('#st-tool')) return;
      const tool = TOOL_RATIO.find((t) => t.id === $('#st-tool').value), art = $('#st-art').value;
      const tip = art === 'ligne' ? E.baseLigne : E.baseBraq, rated = tip * tool.pct / 100, load = +$('#st-load').value;
      $('#st-load-t').textContent = kg(load);
      $('#st-side').innerHTML = stabSide({ load, tip, rated });
      const lvl = load > tip ? 'bad' : load > rated ? 'warn' : 'good';
      const msg = { good: '✔ Charge permise : elle respecte la charge nominale.', warn: '⚠ La charge dépasse la charge nominale : la marge prévue pour les bosses, les freinages et les virages diminue. Réduisez la charge.', bad: '✖ Les roues arrière quittent le sol : la machine bascule vers l\'avant.' }[lvl];
      $('#st-side-out').innerHTML = `<div class="calc-key"><span>Charge de basculement (${art === 'ligne' ? 'en ligne droite' : 'en braquage maximal'})</span><b>${kg(tip)}</b></div>
        <div class="calc-key"><span>Charge nominale : ${tool.pct} % (${esc(tool.n.toLowerCase())})</span><b>${kg(rated)}</b></div>
        <p class="${lvl === 'good' ? 'good' : lvl === 'warn' ? 'warn-t' : 'bad'}"><b>${msg}</b></p>`;
    };
    const rear = () => {
      if (!$('#st-h')) return;
      const h = +$('#st-h').value, sl = +$('#st-sl').value;
      $('#st-h-t').textContent = h < 0.2 ? 'bas' : h < 0.6 ? 'mi-hauteur' : 'haut';
      $('#st-sl-t').textContent = `${sl}°`;
      const r = stabRear({ height: h, slope: sl });
      $('#st-rear').innerHTML = r.svg;
      $('#st-rear-out').innerHTML = r.tips ? '<p class="bad"><b>✖ Le centre de gravité passe au-delà de la ligne de basculement : la machine se renverse.</b></p>'
        : r.margin < 0.35 ? '<p class="warn-t"><b>⚠ La marge est très faible : abaissez le godet et sortez de la pente.</b></p>'
          : '<p class="good"><b>✔ Le centre de gravité reste du bon côté de la ligne de basculement.</b></p>';
    };
    const up = () => { side(); rear(); };
    if (!box.dataset.stab) { box.dataset.stab = '1'; box.addEventListener('input', up); box.addEventListener('change', up); }
    up();
  }

  // Poids du godet plein : volume × densité, comparé à la charge nominale (godet, braquage maximal)
  weightHTML() {
    const E = STAB_EXAMPLE, rated = E.baseBraq * TOOL_RATIO[0].pct / 100, vol = String(E.godet).replace('.', ',');
    const rows = DENSITY.map((m) => {
      const w = Math.round(E.godet * m.v * 10) * 100, okW = w <= rated;
      return `<div class="calc-key"><span>${esc(m.n)} : ${vol} m³ × ${String(m.v).replace('.', ',')} t/m³</span><b class="${okW ? 'good' : 'bad'}">${kg(w)} ${okW ? '✔ permis' : '✖ trop lourd'}</b></div>`;
    }).join('');
    return `<div class="stab-panel stab-weight lab-panel"><div class="calc-key calc-head"><span>Godet de ${vol} m³ plein</span><b>Charge nominale : ${kg(rated)}</b></div>
      <div class="stab-out">${rows}</div></div>`;
  }

  // ------------------------------------------------------------- étape 5 : poste de conduite
  buildDash() {
    const legend = '<div class="dash-legend"><span class="lg rouge">Rouge : arrêtez la machine en lieu sûr</span><span class="lg jaune">Jaune : corrigez le problème bientôt</span><span class="lg vert">Vert ou bleu : fonction en marche</span></div>';
    const NOTE = "Ces dessins s'inspirent de la norme ISO 6405. La forme, la couleur et la place des symboles changent selon le fabricant : vérifiez-les dans le manuel de votre machine.";
    const pages = DASH_GROUPS.map((g, gi) => {
      const list = SYMBOLS.filter((x) => x.g === gi);
      return { w: g, art: `<span class="dash-art">${list.slice(0, 4).map((x) => `<span class="c-${x.c}">${symbolSVG(x.id)}</span>`).join('')}</span>`,
        html: `<div class="dash-wrap"><div class="dash-left">${legend}<div class="sym-grid">${list.map((x) => `<button class="sym-btn c-${x.c}" data-sym="${x.id}" title="${esc(x.n)}">${symbolSVG(x.id)}<span>${esc(x.n)}</span></button>`).join('')}</div><p class="note pg-note">${NOTE}</p></div>
          <aside class="dash-detail" aria-live="polite"></aside></div>`,
        show: () => show(list[0].id, gi) };
    });
    this.buildPages('dash', pages, 'quiz-dash', 'dash', 'Quiz du poste');
    function show(id, gi) {
      const s = SYMBOLS.find((x) => x.id === id);
      $$('#dash [data-sym]').forEach((b) => b.classList.toggle('on', b.dataset.sym === id));
      const box = $(`#dash .pg-page[data-page="${gi ?? s.g}"] .dash-detail`);
      if (!box) return s;
      box.innerHTML = `<div class="dd-pic c-${s.c}">${symbolSVG(s.id)}</div><span class="dd-col c-${s.c}">${COLOR_NAME[s.c]}</span><h3>${esc(s.n)}</h3><p>${strong(s.d)}</p><p class="dd-act"><b>Quoi faire :</b> ${strong(s.act)}</p>`;
      return s;
    }
    $('#dash').addEventListener('click', (e) => { const b = e.target.closest('[data-sym]'); if (b) this.speakPage(symVoice(show(b.dataset.sym))); });
  }

  // ------------------------------------------------------------- pratique : inspection avant usage (dans le simulateur)
  // Comme le chariot : avant chaque activité du simulateur (conduite libre ou exercice), l'inspection en pages :
  // Pourquoi inspecter ? → Tour visuel → Essais au poste → Résultat, puis la conduite. Réglage : Outils.
  openDrive(ex = null) {
    this.ensure3D();
    this.driveEx = ex;
    if (this.settings.inspection !== false) this.startInspection(ex);
    else { this.insp = null; this.showBrief(); }
  }
  startInspection(ex) {
    if (ex !== undefined) this.driveEx = ex;
    this.narrator.stop();
    this.closeQuizInvite();
    if (this.mode === 'explore') this.explorer.exit(null);
    this.mode = 'inspection';
    this.showScreen('#inspection');
    // une défectuosité cachée dans un point, ou aucune
    const defect = Math.random() < 0.75 ? INSPECTION[Math.floor(Math.random() * INSPECTION.length)].k : null;
    // chaque carte montre un de ses dessins, tiré au hasard (conforme, ou la défectuosité cachée)
    const v = {};
    for (const p of INSPECTION) v[p.k] = Math.floor(Math.random() * p.art.length);
    this.insp = { defect, v, answers: {}, page: 0, done: false };
    this.renderInspection();
  }
  inspPages() { return ['Pourquoi inspecter ?', ...INSPECTION_CATS.map((c) => c.t), 'Résultat']; }
  renderInspection() {
    const I = this.insp, pages = this.inspPages(), last = pages.length - 1;
    $('#insp-steps').innerHTML = pages.map((t, k) => `<li class="${k === I.page ? 'on' : k < I.page ? 'done' : ''}"><span>${k + 1}</span>${esc(t)}</li>`).join('');
    $('#insp-result').classList.add('hidden');
    let html = '';
    if (I.page === 0) {
      html = `<div class="ex-intro insp-why">
        <figure class="th-fig ex-fig">${ILLUS.manuel()}</figure>
        <div><p class="insp-lead">Avant chaque quart de travail, <b>inspectez le chargeur</b> : vous utilisez seulement un chargeur en bon état.</p>
        <ul>
          <li><b>Ordre de l'inspection :</b> faites d'abord le <b>tour visuel</b> du chargeur, moteur arrêté, godet au sol. Ensuite, vérifiez les <b>instruments et les commandes</b>, moteur en marche.</li>
          <li><b>Si un point est défectueux</b>, notez la défectuosité dans le registre et avisez votre superviseur. Le chargeur reste arrêté jusqu'à la réparation.</li>
          <li>La <b>liste du fabricant</b> (manuel de l'opérateur) reste la référence. Elle peut contenir d'autres points.</li>
        </ul>
        <div class="insp-how"><b>Utilisation des cartes</b>
          <ol>
            <li>Chaque carte montre <b>le dessin</b> d'un des ${INSPECTION.length} points à vérifier, tel que vous le voyez sur la machine.</li>
            <li>Regardez le dessin de près : <b>il montre chaque défectuosité</b>. Sous la carte, choisissez <b class="good">${icon('check')} Conforme</b> ou <b class="bad">${icon('x')} Non conforme</b>.</li>
            <li>Si le dessin vous semble flou, <b>cliquez sur la carte</b> pour lire le constat écrit au verso. Cliquez de nouveau pour revenir au dessin.</li>
          </ol>
        </div>
        <p class="note">Dans ce simulateur, une défectuosité est parfois cachée dans un point. Parfois, tous les points sont conformes. L'inspection faite ici vaut pour toute l'activité du simulateur.</p></div>
      </div>`;
    } else if (I.page < last) {
      const cat = INSPECTION_CATS[I.page - 1], items = INSPECTION.filter((p) => p.cat === cat.k);
      // cartes : dessin au recto (la défectuosité est dessinée, pas nommée), constat écrit au verso
      // cartes à la taille de celles du chariot, en rangées pleines ou équilibrées (4 → 4, 6 → 3 + 3, 8 → 4 + 4)
      const n = items.length, cols = n <= 4 ? n : n % 4 === 0 ? 4 : n % 3 === 0 ? 3 : 4;
      html = `<p class="insp-lead">${esc(cat.lead)} Regardez chaque dessin. Ensuite, choisissez <b>Conforme</b> ou <b>Non conforme</b>.</p>
        <p class="flip-hint">${FLIP}<span><b>Cliquez sur une carte pour la retourner.</b> Le verso donne le constat écrit.</span></p>
        <div class="ic-grid${this.inspFlipped ? '' : ' hint'}" style="--ic-cols:${cols}" data-cols="${cols}">${items.map((p) => {
        const a = I.answers[p.k], bad = p.k === I.defect, n = `${INSPECTION.indexOf(p) + 1}. ${esc(p.t)}`;
        return `<div class="ic${a ? ' answered' : ''}" data-k="${p.k}">
          <div class="ic-flip" role="button" tabindex="0" title="Cliquer pour retourner la carte" aria-label="${esc(p.t)} : retourner la carte"><div class="ic-in">
            <div class="ic-face ic-front">${inspectionArt(p.art[I.v[p.k]], bad)}<b>${n}</b><span class="ic-turn">${FLIP}Retourner</span></div>
            <div class="ic-face ic-back"><b>${n}</b><p>${esc(bad ? p.bad[I.v[p.k]] : p.ok)}</p><span class="ic-turn">${FLIP}Voir le dessin</span></div>
          </div></div>
          <div class="choice"><button data-v="ok" class="${a === 'ok' ? 'sel-ok' : ''}">${icon('check')} Conforme</button><button data-v="bad" class="${a === 'bad' ? 'sel-bad' : ''}">${icon('x')} Non conforme</button></div></div>`;
      }).join('')}</div>`;
    } else {
      html = this.inspResultHtml();
    }
    $('#insp-list').innerHTML = html;
    $$('#insp-list .ic').forEach((row) => {
      row.querySelectorAll('.choice button').forEach((b) => b.addEventListener('click', () => {
        if (I.done) return;
        I.answers[row.dataset.k] = b.dataset.v;
        row.classList.add('answered');
        row.querySelectorAll('.choice button').forEach((x) => x.classList.remove('sel-ok', 'sel-bad'));
        b.classList.add(b.dataset.v === 'ok' ? 'sel-ok' : 'sel-bad');
      }));
      // carte : un clic (ou Entrée, Espace) la retourne
      const flip = row.querySelector('.ic-flip');
      if (!flip) return;
      const turn = () => { row.classList.toggle('flipped'); this.inspFlipped = true; $$('#insp-list .ic-grid.hint').forEach((g) => g.classList.remove('hint')); };
      flip.addEventListener('click', turn);
      flip.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); turn(); } });
    });
    $('#inspection .insp-modal').classList.toggle('insp-intro', I.page === 0 || I.page === last);
    $('#insp-submit').innerHTML = `${I.page === 0 ? 'Commencer l\'inspection' : I.page === last ? (this.driveEx ? 'Suivant' : 'Prendre les commandes') : I.page === last - 1 ? 'Voir le résultat' : 'Suivant'} ${icon('forward')}`;
    $('#insp-cancel').innerHTML = I.page === 0 || I.page === last ? 'Menu' : `${icon('back')} Retour`;
    $('#insp-list').scrollTop = 0;
    this.fitInsp();
    requestAnimationFrame(() => this.fitInsp());
  }
  // chaque page tient dans la fenêtre, sans ascenseur (bureau, téléviseur) : le contenu est réduit juste assez
  fitInsp() {
    const m = $('#inspection .insp-modal'), list = $('#insp-list');
    if (!m || !list) return;
    list.style.zoom = '';
    const g = list.querySelector('.ic-grid');
    if (g) g.style.setProperty('--ic-cols', g.dataset.cols);
    if (m.offsetParent === null || window.innerWidth <= 800 || document.body.classList.contains('mobile')) return;
    const fits = () => m.scrollHeight <= m.clientHeight + 1;
    if (fits()) return;
    // 6 points : toujours 3 + 3 (demande 278) ; les cartes sont déjà petites, le contenu se réduit au besoin
    // le dessin reste lisible : réduit de 15 % au plus ; sinon la fenêtre défile (boutons toujours visibles)
    const FLOOR = 0.85;
    let lo = FLOOR, hi = 1;
    list.style.zoom = String(FLOOR);
    if (!fits()) return;
    for (let k = 0; k < 6; k++) { const z = (lo + hi) / 2; list.style.zoom = String(z); if (fits()) lo = z; else hi = z; }
    list.style.zoom = String(lo);
  }
  // bouton principal : page suivante, puis résultat, puis la conduite
  submitInspection() {
    const I = this.insp, last = this.inspPages().length - 1;
    if (I.page === last) { this.showBrief(); return; }
    I.page++;
    if (I.page === last) this.gradeInspection();
    this.renderInspection();
  }
  backInspection() {
    const I = this.insp;
    if (!I || I.page === 0 || I.page === this.inspPages().length - 1) { this.backToMenu('drive'); return; }
    I.page--;
    this.renderInspection();
  }
  gradeInspection() {
    const I = this.insp;
    I.done = true;
    I.missed = I.defect && I.answers[I.defect] !== 'bad' ? INSPECTION.find((p) => p.k === I.defect) : null;
    I.falsePos = INSPECTION.filter((p) => p.k !== I.defect && I.answers[p.k] === 'bad');
    I.skipped = INSPECTION.filter((p) => !I.answers[p.k]).length;
    if (!I.missed && !I.falsePos.length && !I.skipped) this.progressSet('inspection');
  }
  // résultat transmis au simulateur : inspection faite, défectuosité manquée, points signalés à tort
  inspOutcome() {
    const I = this.insp;
    return I && I.done ? { done: true, missed: I.missed ? I.missed.t : null, falsePos: I.falsePos.length } : null;
  }
  inspResultHtml() {
    const I = this.insp, def = INSPECTION.find((p) => p.k === I.defect), defBad = def ? def.bad[I.v[def.k]] : '';
    let msg;
    if (def && !I.missed) msg = `<div class="insp-verdict good"><b>${icon('check')} Défectuosité détectée :</b> « ${esc(defBad)} »<br>Notez-la dans le registre et avisez votre superviseur. Le chargeur reste arrêté jusqu'à la réparation. Pour la conduite, vous utilisez un autre chargeur, conforme.</div>`;
    else if (def) msg = `<div class="insp-verdict bad"><b>${icon('x')} Défectuosité non détectée :</b> « ${esc(defBad)} »<br>Ce chargeur devait rester arrêté. Pour la conduite, vous utilisez un chargeur conforme.</div>`;
    else msg = `<div class="insp-verdict good"><b>${icon('check')} Le chargeur est conforme aujourd'hui.</b> Vous pouvez l'utiliser.</div>`;
    const fp = I.falsePos.length;
    if (fp) msg += `<p class="note">${fp > 1 ? `${fp} points conformes signalés comme non conformes` : '1 point conforme signalé comme non conforme'}.</p>`;
    if (I.skipped) msg += `<p class="note">${I.skipped} ${I.skipped > 1 ? 'points non vérifiés' : 'point non vérifié'}.</p>`;
    let recap = '';
    for (const cat of INSPECTION_CATS) {
      recap += `<div class="insp-cat">${esc(cat.t)}</div><ul class="insp-recap">`;
      for (const p of INSPECTION.filter((x) => x.cat === cat.k)) {
        const isBad = p.k === I.defect, said = I.answers[p.k];
        const right = (isBad && said === 'bad') || (!isBad && said === 'ok');
        recap += `<li class="${right ? 'ok' : 'ko'}"><span>${icon(right ? 'check' : 'x')}</span>${esc(p.t)}<em>${said === 'bad' ? 'non conforme' : said === 'ok' ? 'conforme' : 'non vérifié'}${isBad ? ' · défectuosité' : ''}</em></li>`;
      }
      recap += '</ul>';
    }
    return msg + `<div class="insp-recap-cols">${recap}</div>`;
  }

  // ------------------------------------------------------------- page Simulateur (comme le chariot, demande 266)
  // En haut, 4 cartes : Regarder d'abord (démonstration), 1 · Découvrir (visite de l'écran), 2 · Apprendre (défis),
  // 3 · Pratiquer (conduite libre). Dessous, les défis (exercices notés) regroupés par niveau, avec leurs étoiles.
  // Aucun long texte sur la page : les consignes d'un exercice sont dans sa fiche de départ (showBrief).
  buildDrive() {
    const dk = $('#drive-keys'); if (dk) dk.innerHTML = driveKeysHTML();
    const dt = $('#drive-touch'); if (dt) dt.innerHTML = driveTouchHTML();
    // fin de la liste des défis : « Comment les défis sont évalués » (comme le chariot ; écarts d'après src/sim.js : over(), GRAVE, DANGER)
    const er = $('#ex-rules');
    if (er) {
      const ul = (a) => `<ul class="rules-list">${a.map((t) => `<li><span>${t}</span></li>`).join('')}</ul>`;
      er.innerHTML = `<p>Un bilan s'affiche à la fin : la liste <b>À améliorer</b>, avec le bon geste pour chaque écart.</p>
      <p class="ex-grave"><b>⚠ Écarts majeurs :</b> heurter un piéton · renverser le chargeur sur le côté · le faire basculer vers l'avant. Un écart majeur arrête le défi.</p>
      <details class="fold ex-pts"><summary>Écarts importants : notés au bilan (5)</summary>${ul(['Arrêtez-vous quand un piéton est à moins de 3,5 m.', 'Arrêtez-vous au passage pour piétons et laissez passer la personne.', 'Regardez derrière avant de reculer : un piéton peut être dans l\'angle mort.', 'Gardez une distance avec les obstacles, le camion et les cônes.', 'Approchez le godet de la benne sans la toucher.'])}</details>
      <details class="fold ex-pts"><summary>Conseils (6)</summary>${ul(['Bouclez la ceinture avant de rouler.', 'Desserrez le frein de stationnement et choisissez une marche avant de rouler.', 'Roulez à 10 km/h au plus sur le chantier.', 'Transportez la charge avec le godet bas.', 'Ralentissez avant les virages.', 'Remplissez le godet sans le surcharger.'])}<p class="note">Un conseil s'affiche une seule fois par parcours. Les répétitions sont comptées dans le bilan.</p></details>`;
    }
    // manette dessinée (demande 224) : Réglages et aide-mémoire de la conduite
    for (const id of ['drive-pad', 'dr-help-pad']) { const el = document.getElementById(id); if (el) el.innerHTML = padIconsSVG() + padCardHTML(); }
    const won = (ex) => defiStars(ex.id);
    const card = (ex, i) => `<button class="card vcard defi-card${defiDone(ex.id) ? ' seen' : ''}" data-act="drive-ex" data-ex="${i}">
      <span class="vcard-pic"><img class="vcard-img" src="assets/cartes/ex-${ex.id}.jpg?v=${VERSION}" alt="" loading="lazy"><span class="defi-stars" aria-label="${won(ex)} étoile${won(ex) > 1 ? 's' : ''} sur 3">${starRow(won(ex))}</span><span class="seen-mark" aria-label="Défi fait">✓</span></span>
      <h3>${esc(ex.t)}</h3>
      <span class="meta"><span class="tag">${esc(ex.dur)}</span></span></button>`;
    const choice = (attrs, img, kick, title, d, go, cls = '') => `<button class="card vcard choice-card ${cls}" ${attrs}>
        <span class="vcard-pic"><img class="vcard-img" src="${img}?v=${VERSION}" alt="" loading="lazy"><span class="seen-mark" aria-label="Visite faite">✓</span></span>
        <span class="free-txt"><span class="free-kick">${kick}</span><h3>${title}</h3>
        <span class="free-d">${d}</span><span class="free-go">${go} ${icon('forward')}</span></span></button>`;
    const di = EXERCISES.findIndex((e) => hasDemo(e));
    $('#ex-free').innerHTML = `<div class="choice3${di >= 0 ? ' choice4' : ''}">
      ${di >= 0 ? choice('data-act="mission-demo"', `assets/cartes/ex-${EXERCISES[di].id}.jpg`, 'Regarder d\'abord', 'Démonstration d\'une mission', 'Le pilote automatique conduit. La voix explique chaque geste.', 'Regarder', 'auto-card') : ''}
      ${choice('data-act="discover-sim"', 'assets/cartes/commandes.svg', '1 · Découvrir', 'Découverte du simulateur', "L'écran et les commandes.", 'Faire la visite', `discover-card${store.get('tourSeen', false) ? ' seen' : ''}`)}
      ${choice('data-act="goto-defis"', 'assets/cartes/ex-truck.jpg', '2 · Apprendre', 'Défis', 'Du plus simple au plus difficile.', 'Voir les défis')}
      ${choice('data-act="drive-start"', 'assets/conduite.jpg', '3 · Pratiquer', 'Conduite libre', 'Cycles de chargement du camion. Bilan à la fin.', 'Simulateur')}
    </div>`;
    // défis, par niveau (voir defiGroups)
    const group = (cls, t, n, w, html) => `<div class="lvl-group${n && w === n && this.settings.student ? ' lvl-full' : ''}"><h4 class="lvl-t ${cls}">${t}${n ? `<span>★ ${w} / ${n}</span>` : ''}</h4><div class="cards">${html}</div></div>`;
    $('#ex-list').innerHTML = this.defiGroups().map((g) => group(`lvl-${g.k}`, g.t, g.items.length * 3, g.items.reduce((t, [ex]) => t + won(ex), 0), g.items.map(([ex, i]) => card(ex, i)).join(''))).join('');
  }
  // Défis (exercices notés), dans l'ordre de EXERCISES, regroupés par niveau : Débutant, Intermédiaire, Avancé
  defiGroups() {
    return ['Débutant', 'Intermédiaire', 'Avancé'].map((lv, k) => ({
      t: lv, k: k + 1, items: EXERCISES.map((ex, i) => [ex, i]).filter(([ex]) => ex.level === lv),
    })).filter((g) => g.items.length);
  }
  // étoiles et crochets des défis, mis à jour sans reconstruire la liste (retour au menu après un exercice)
  markDefis() {
    $$('#ex-list .defi-card').forEach((b) => {
      const id = (EXERCISES[+b.dataset.ex] || {}).id, k = defiStars(id);
      b.classList.toggle('seen', defiDone(id));
      const st = b.querySelector('.defi-stars'); if (st) { st.innerHTML = starRow(k); st.setAttribute('aria-label', `${k} étoile${k > 1 ? 's' : ''} sur 3`); }
    });
    $$('#ex-list .lvl-group').forEach((g) => {
      const cards = [...g.querySelectorAll('.defi-card')], n = cards.length * 3;
      const w = cards.reduce((t, b) => t + defiStars((EXERCISES[+b.dataset.ex] || {}).id), 0);
      const sp = g.querySelector('.lvl-t span'); if (sp) sp.textContent = `★ ${w} / ${n}`;
      g.classList.toggle('lvl-full', n > 0 && w === n && !!this.settings.student);
    });
    $$('.discover-card').forEach((c) => c.classList.toggle('seen', !!store.get('tourSeen', false)));
  }
  // carte « 2 · Apprendre » : la liste des défis, au premier défi
  gotoDefis() {
    const f = $('#ex-list .defi-card');
    (f ? f.closest('.lvl-group') : $('#ex-defis')).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    if (f) setTimeout(() => f.focus({ preventScroll: true }), 400);
  }
  // carte « Regarder d'abord » : démonstration du premier exercice (pilote automatique), sans inspection ;
  // à la fin, « À vous de conduire » ouvre le même exercice (inspection, puis fiche de départ)
  startMissionDemo() {
    const ex = EXERCISES.find((e) => hasDemo(e));
    if (!ex) return;
    this.ensure3D(); this.insp = null; this.discovery = false;
    this.drive.start(ex, null, { demo: true });
  }
  // carte « 1 · Découvrir » : conduite libre, sans inspection, avec la visite guidée de l'écran (src/tour.js) ;
  // la visite écoutée jusqu'au bout ouvre le premier défi (comme le chariot, demande 58)
  startDiscovery() {
    this.ensure3D(); this.insp = null; this.driveEx = null;
    this.drive.start(null, null, { tour: true });
    this.discovery = true;
  }
  openFirstChallenge() {
    this.discovery = false;
    if (this.drive) this.drive.exit();
    this.openDrive(EXERCISES[0]);
  }

  // Fiche de départ d'un exercice, en images (demande 270, comme le chariot et le pont) : à gauche l'image du défi,
  // le plan de la cour, la consigne courte et les rappels ; à droite les commandes de l'appareil utilisé, dessinées
  // (src/commandes-art.js). Pas de tableau de touches ni de score (demande 271). Puis Commencer (ou Démonstration).
  // Affichée après l'inspection (si elle est activée).
  showBrief() {
    const ex = this.driveEx;
    if (!ex) { this.drive.start(null, this.inspOutcome()); return; }
    this.mode = 'brief';
    this.showScreen('#brief');
    $('#brief-title').textContent = ex.t;
    $('#brief-meta').textContent = `Niveau : ${ex.level} · Durée : ${ex.dur}`;
    $('#brief-img').src = `assets/cartes/ex-${ex.id}.jpg?v=${VERSION}`;
    $('#brief-plan').innerHTML = exercisePlanSVG(ex);
    $('#brief-text').innerHTML = strong(ex.d);
    const notes = ex.notes || [];
    $('#brief-goals').innerHTML = notes.map((g) => `<li>${strong(g)}</li>`).join('');
    $('#brief-goals').hidden = $('#brief-goals-t').hidden = !notes.length;
    if (this.drive && this.drive.input.sense() && !document.body.classList.contains('touch') && !this.drive.input.lastDevice) this.drive.input.lastDevice = 'manette';
    this.briefKeys();
    $('#brief-demo').hidden = !hasDemo(ex);
    $('#brief-go').focus({ preventScroll: true });
    requestAnimationFrame(() => this.fitBrief());
  }
  // commandes dessinées de l'appareil utilisé ; une manette branchée ou touchée pendant la fiche s'affiche aussitôt
  briefKeys() {
    this.briefDev = this.drive ? this.drive.dev() : document.body.classList.contains('touch') ? 'touch' : 'kb';
    $('#brief-keys').innerHTML = controlsArt(this.briefDev);
  }
  briefPad() {
    this.drive.input.sense();
    if (this.drive.dev() !== this.briefDev) { this.briefKeys(); this.fitBrief(); }
  }
  // tout tient dans la fenêtre, sans ascenseur (bureau, téléviseur), comme au chariot
  // la fiche tient dans la fenêtre : le contenu se réduit un peu (15 % au plus), sinon la fiche défile (boutons visibles)
  fitBrief() {
    const m = $('#brief .modal'), body = $('#brief .pb-body');
    if (!m || !body) return;
    body.style.zoom = '';
    if (m.offsetParent === null || window.innerWidth <= 800 || document.body.classList.contains('mobile')) return;
    const fits = () => m.scrollHeight <= m.clientHeight + 1;
    if (fits()) return;
    let lo = 0.85, hi = 1;
    body.style.zoom = '0.85';
    if (!fits()) return;
    for (let k = 0; k < 6; k++) { const z = (lo + hi) / 2; body.style.zoom = String(z); if (fits()) lo = z; else hi = z; }
    body.style.zoom = String(lo);
  }
  briefGo(demo = false) {
    const ex = this.driveEx;
    if (!ex) return;
    if (demo) { this.drive.start(ex, null, { demo: true }); return; }
    this.drive.start(ex, this.inspOutcome());
  }

  buildSynth() {
    $('#gold-grid').innerHTML = GOLDEN_RULES.map((g, i) => `<button class="gold" data-gold="${i}"><span class="gold-pic">${ILLUS[g.art] ? ILLUS[g.art]() : ''}</span><span class="gold-n">${i + 1}</span><span class="gold-r">${esc(g.r)}</span></button>`).join('');
    $$('#gold-grid .gold').forEach((b) => b.addEventListener('click', () => {
      $$('#gold-grid .gold').forEach((x) => x.classList.toggle('on', x === b));
      this.speakPage(GOLDEN_RULES[+b.dataset.gold].v);
    }));
    const ready = store.get('ready', {}) || {};
    $('#ready-list').innerHTML = READY.map((r, i) => `<li><button class="ready${ready[i] ? ' yes' : ''}" data-ready="${i}" aria-pressed="${!!ready[i]}"><span class="box"></span>${esc(r.s)}</button><button class="ready-back" data-goto-step="${r.tab}">Revoir</button></li>`).join('');
    $$('#ready-list .ready').forEach((b) => b.addEventListener('click', () => {
      const i = +b.dataset.ready; ready[i] = !ready[i];
      b.classList.toggle('yes', ready[i]); b.setAttribute('aria-pressed', String(ready[i])); store.set('ready', ready);
    }));
    $$('#ready-list [data-goto-step]').forEach((b) => b.addEventListener('click', () => this.selectTab(b.dataset.gotoStep)));
    $('#next-path').innerHTML = NEXT_PATH.map((n) => `<li><b>${esc(n.t)}</b><span>${esc(n.d)}</span></li>`).join('');
    // Remettre les étapes en ordre (demande 290, comme le chariot) : une carte par tâche, avec le dessin de la fiche
    $('#proc-list').innerHTML = PROCEDURES.map((pr, i) => `<button class="card vcard proc-card" data-proc="${i}">
      <span class="vcard-pic proc-pic gold-pic">${ILLUS[pr.ill] ? ILLUS[pr.ill]() : ''}</span>
      <h3>${esc(pr.title)}</h3>
      <span class="meta"><span class="tag">${esc(pr.duration)}</span><span class="tag">${pr.steps.length} étapes</span></span></button>`).join('');
    $$('[data-proc]').forEach((b) => b.addEventListener('click', () => this.startProcedure(PROCEDURES[+b.dataset.proc])));
    this.syncProcs();
  }
  syncProcs() {
    const P = this.progress.procs || {};
    $$('#proc-list [data-proc]').forEach((b) => b.classList.toggle('done', !!P[PROCEDURES[+b.dataset.proc].id]));
  }

  // ------------------------------------------------------------- Remettre les étapes en ordre (page Révision)
  // Comme le chariot (startProcedure, renderProcedure, chooseProcedure) : le panneau à droite, le chargeur 3D derrière.
  startProcedure(pr) {
    this.ensure3D();
    this.narrator.stop();
    this.closeQuizInvite();
    const opts = shuffle([...pr.steps.map((s, i) => ({ ...s, i, kind: 'step' })), ...pr.traps.map((s, i) => ({ ...s, i, kind: 'trap' }))]);
    this.proc = { pr, opts, done: [], traps: new Set(), order: 0, trapErr: 0, fb: { cls: 'info', html: esc(pr.intro) } };
    this.mode = 'proc';
    this.showScreen('#proc');
    this.renderProcedure();
  }
  renderProcedure() {
    const P = this.proc, pr = P.pr;
    const finished = P.done.length === pr.steps.length;
    const body = $('#proc-body');
    const seq = P.done.map((i) => `<li>${esc(pr.steps[i].t)}</li>`).join('');
    const head = `<div class="proc-head"><h2>${esc(pr.title)}</h2></div>`;
    if (finished) {
      // évaluation formative (demande 275) : aucun seuil ni verdict ; « À améliorer » dit ce qui reste à travailler
      this.progress.procs = Object.assign({}, this.progress.procs, { [pr.id]: true });
      store.set('progress', this.progress);
      this.syncSteps(); this.syncProcs();
      const fix = [P.order ? `Étapes choisies hors séquence : ${P.order}. Suivez l'ordre de la procédure complète ci-dessous.` : '',
        P.trapErr ? `Gestes à risque choisis : ${P.trapErr}. Relisez les étapes : chacune protège contre un risque.` : ''].filter(Boolean);
      body.innerHTML = `${head}
        <div class="proc-sub">Procédure terminée</div>
        ${fix.length ? `<div class="proc-fix"><b>À améliorer</b><ul>${fix.map((t) => `<li>${t}</li>`).join('')}</ul></div>` : '<p class="good">Toutes les étapes sont dans l\'ordre, sans geste à risque.</p>'}
        <div class="proc-sub">Procédure complète</div><ol class="proc-seq">${seq}</ol>
        <div class="modal-actions"><button id="pr-again">Recommencer</button><button id="pr-close" class="primary">Terminer</button></div>`;
      $('#pr-again').onclick = () => this.startProcedure(pr);
      $('#pr-close').onclick = () => this.closeProcedure();
      $('#pr-close').focus({ preventScroll: true });
      return;
    }
    const left = P.opts.filter((o) => !(o.kind === 'step' && P.done.includes(o.i)));
    body.innerHTML = `${head}
      <div class="proc-fb ${P.fb.cls}" aria-live="polite">${P.fb.html}</div>
      ${seq ? `<div class="proc-sub">Étapes faites (${P.done.length} sur ${pr.steps.length})</div><ol class="proc-seq">${seq}</ol>` : ''}
      <div class="proc-sub">Choisissez la prochaine étape</div>
      <div class="proc-opts">${left.map((o) => { const hit = o.kind === 'trap' && P.traps.has(o.i); return `<button data-k="${o.kind}" data-i="${o.i}" class="${hit ? 'trap-hit' : ''}" ${hit ? 'disabled' : ''}>${esc(o.t)}</button>`; }).join('')}</div>
      <div class="modal-actions"><button id="pr-quit">Quitter</button></div>`;
    $('#pr-quit').onclick = () => this.closeProcedure();
    body.querySelectorAll('.proc-opts button').forEach((b) => b.addEventListener('click', () => this.chooseProcedure(b.dataset.k, +b.dataset.i)));
    const seqEl = body.querySelector('.proc-seq'); if (seqEl) seqEl.scrollTop = seqEl.scrollHeight;
  }
  chooseProcedure(kind, i) {
    const P = this.proc, pr = P.pr;
    if (kind === 'trap') {
      P.traps.add(i); P.trapErr++;
      P.fb = { cls: 'bad', html: `<b class="bad">Geste à risque.</b> ${esc(pr.traps[i].why)}` };
    } else {
      const s = pr.steps[i];
      const minRank = Math.min(...pr.steps.filter((_, j) => !P.done.includes(j)).map((x) => x.r));
      if (s.r === minRank) {
        P.done.push(i);
        P.fb = { cls: 'good', html: `<b class="good">Bonne étape.</b> ${esc(s.why)}` };
      } else {
        P.order++;
        P.fb = { cls: 'bad', html: '<b class="bad">Cette étape vient trop tôt.</b> Une autre étape la précède : relisez la situation et trouvez la première étape.' };
      }
    }
    this.renderProcedure();
  }
  closeProcedure() {
    if (this.mode !== 'proc') return;
    this.proc = null;
    this.mode = 'menu';
    this.showScreen('#menu');
    this.selectTab('synth');
  }

  // ------------------------------------------------------------- liaisons
  bindUI() {
    document.addEventListener('click', (e) => {
      const g = e.target.closest('[data-goto]');
      if (g) { this.selectTab(g.dataset.goto); return; }
      const t = e.target.closest('.tabs button[data-tab]');
      if (t) { this.selectTab(t.dataset.tab); return; }
      const a = e.target.closest('[data-act]');
      if (a && !a.closest('#xp-side') && !a.closest('#xp-foot') && !a.closest('#xp-moves')) this.uiAct(a.dataset.act, a);
    });
    addEventListener('keydown', (e) => {
      if (e.target.closest && e.target.closest('input, select, textarea')) return;
      if (e.key === 'Escape') { this.setNavOpen(false); this.closeNarrSheet(); if (this.mode === 'proc') this.closeProcedure(); return; }
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      const d = e.key === 'ArrowLeft' ? -1 : 1;
      if (this.mode === 'explore' && !this.explorer.quiz) { this.explorer.step(d); return; }
      if (this.mode === 'menu' && DECKS[this.currentTab]) { e.preventDefault(); this.deckStep(this.currentTab, d); }
    });
    $('#nav-toggle').addEventListener('click', () => this.setNavOpen(!document.body.classList.contains('nav-open')));
    this.narrator.onchange = () => { this.syncNarrCtl(); this.syncReading(); };
    $('#nc-toggle').addEventListener('click', () => this.narrToggle());
    $('#nc-stop').addEventListener('click', () => this.setNarrSlides(false));
    const nci = $('#nc-inline');
    if (nci) {
      nci.querySelector('.nci-toggle').addEventListener('click', () => this.narrToggle());
      nci.querySelector('.nci-stop').addEventListener('click', () => this.setNarrSlides(false));
      $$('.nci-prev').forEach((b) => b.addEventListener('click', () => this.narrStep(-1)));
      $$('.nci-next').forEach((b) => b.addEventListener('click', () => this.narrStep(1)));
      const nextRate = () => { const i = NARR_RATES.indexOf(this.settings.narrRate || 1); this.setNarrRate(NARR_RATES[(i + 1) % NARR_RATES.length]); };
      $$('.nci-rate').forEach((b) => b.addEventListener('click', nextRate));
    }
    this.setNarrRate(this.settings.narrRate || 1);
    this.narrator.setVolume(this.settings.narrVol ?? 1);
    this.initVolPop();
    $$('.nci-vol-in').forEach((r) => r.addEventListener('input', () => this.setNarrVol(+r.value / 100)));
    this.syncNarrVol();
    const S = this.settings, save = () => store.set('settings', S);
    $('#opt-look').value = S.look;
    $('#opt-look').onchange = (e) => { S.look = e.target.value; S.lookChosen = true; save(); this.applyLook(); };
    $('#nav-fold').addEventListener('click', () => this.setNavRail(!document.body.classList.contains('nav-rail')));
    this.setNavRail(!!store.get('navRail', false), false);
    $('#opt-narr-rate').onchange = (e) => this.setNarrRate(+e.target.value);
    // lecture guidée (comme le chariot) : le paragraphe lu ou choisi reste net, les autres pâlissent
    $('#opt-focus').checked = S.readFocus !== false;
    $('#opt-focus').onchange = (e) => { S.readFocus = e.target.checked; save(); const t = $('#theory .sec-text'); if (t) t.classList.toggle('reading', e.target.checked && !!this.slideFocus); };
    $('#opt-still').checked = !!S.stillIllus;
    document.body.classList.toggle('still-illus', !!S.stillIllus);
    $('#opt-still').onchange = (e) => { S.stillIllus = e.target.checked; document.body.classList.toggle('still-illus', S.stillIllus); save(); };
    $('#opt-sound').checked = S.sound !== false;
    $('#opt-sound').onchange = (e) => { S.sound = e.target.checked; if (this.drive) this.drive.muted = !S.sound; save(); };
    $('#opt-scale').value = S.scale; $('#opt-scale').onchange = (e) => { S.scale = e.target.value; this.applyLook(); save(); };
    // vitesse maximale du rapport 2 (le rapport 1 reste à 7 km/h ; niveau Initiation : 6 km/h)
    $('#opt-maxkmh').value = String(S.maxKmh || 13);
    $('#opt-maxkmh').onchange = (e) => { S.maxKmh = +e.target.value; if (this.drive) this.drive.sim.maxKmh = S.maxKmh; save(); };
    $('#opt-quality').value = S.quality; $('#opt-quality').onchange = (e) => { S.quality = e.target.value; this.renderer.shadowMap.enabled = S.quality !== 'low'; save(); };
    $('#opt-narr-slides').checked = S.narrSlides; $('#opt-narr-slides').onchange = (e) => this.setNarrSlides(e.target.checked);
    $$('input[name="opt-mode"]').forEach((r) => { r.checked = (r.value === 'student') === !!S.student; r.onchange = () => this.setStudent(r.value === 'student'); });
    // choix de la voix (comme le chariot) : une seule voix est enregistrée ici (femme), sinon la voix de l'appareil
    // voix par défaut : homme, vitesse 1× (demande 259, comme le chariot) ; un choix fait dans les Réglages est gardé
    if (!S.voixChosen) S.voix = 'homme';
    this.narrator.setVoice(S.voix);
    $('#opt-voix').value = this.narrator.kind;
    $('#opt-voix').onchange = (e) => { S.voix = e.target.value; S.voixChosen = true; save(); this.narrator.setVoice(S.voix); this.syncVoiceInfo(); this.narrator.say(VOICE_ESSAI, true); };
    $('#opt-voix-test').onclick = () => this.narrator.say(VOICE_ESSAI, true);
    this.syncVoiceInfo();
    this.syncMode();
    $('#insp-cancel').onclick = () => this.backInspection();
    $('#brief-go').onclick = () => this.briefGo();
    $('#brief-demo').onclick = () => this.briefGo(true);
    $('#brief-back').onclick = () => this.backToMenu('drive');
    $('#insp-submit').onclick = () => this.submitInspection();
    // inspection avant usage au début de chaque activité du simulateur (comme le chariot)
    $('#opt-inspection').checked = S.inspection !== false; $('#opt-inspection').onchange = (e) => { S.inspection = e.target.checked; save(); };
    $('#narr-sheet').addEventListener('click', (e) => { if (e.target.id === 'narr-sheet') this.closeNarrSheet(); });
    this.syncFullscreenBtn();
    document.addEventListener('fullscreenchange', () => this.syncFullscreenBtn());
    document.addEventListener('pleinecran', () => this.syncFullscreenBtn());   // app/plein-ecran.js (iPhone, écran d'accueil)
  }
  syncMode() {
    const m = $('#mode-badge'), st = !!this.settings.student;
    if (m) {
      // En classe (le formateur présente) · Individuel (l'élève seul, section par section)
      const ico = st
        ? '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.6"/><path d="M5 20c0-3.9 3.1-6.5 7-6.5s7 2.6 7 6.5"/></svg>'
        : '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7.5" r="3"/><circle cx="5" cy="10" r="2.3"/><circle cx="19" cy="10" r="2.3"/><path d="M7 20c0-3.3 2.2-5.6 5-5.6s5 2.3 5 5.6M1.5 19c0-2.6 1.5-4.4 3.5-4.4 1 0 1.8.3 2.5.9M22.5 19c0-2.6-1.5-4.4-3.5-4.4-1 0-1.8.3-2.5.9"/></svg>';
      m.innerHTML = `${ico}<span>${st ? 'Individuel' : 'En classe'}</span>`;
      m.title = st ? 'Mode individuel : le participant ouvre les sections dans l\'ordre. Cliquez pour passer en mode en classe.' : 'Mode en classe : toutes les sections sont ouvertes. Cliquez pour passer en mode individuel.';
      m.classList.toggle('student', st);
    }
    this.syncSteps();
  }
  // pendant la lecture et, dans les pages, tant que la narration est activée (lecture de la page affichée)
  syncNarrCtl() {
    const n = this.narrator, playing = !!n.current && !n.paused;
    const on = !!n.current || n.paused || ((this.mode === 'menu' || this.mode === 'explore') && !!this.settings.narrSlides);
    $('#narr-ctl').classList.add('hidden');
    const inl = $('#nc-inline');
    if (inl) { inl.classList.toggle('hidden', !on); inl.classList.toggle('paused', !playing); }
    $$('.voice-btn, .ab-voice').forEach((b) => b.classList.toggle('speaking', playing));
    const tip = n.paused ? 'Reprendre la voix' : n.current ? 'Mettre la voix en pause' : 'Lire la page';
    $$('.nci-toggle, #nc-toggle').forEach((t) => { t.title = tip; t.setAttribute('aria-label', n.paused ? 'Reprendre' : n.current ? 'Pause' : 'Lire'); });
    $$('.nci-prev').forEach((x) => { x.disabled = !n.hasPrev; });
    const k = this.currentTab, more = n.hasNext || (this.mode === 'menu' && DECKS[k] && this.deckIdx[k] < DECKS[k].slides.length - 1);
    $$('.nci-next').forEach((x) => { x.disabled = !more; });
  }
  // Fiches : l'alinéa lu par le narrateur est mis en évidence et amené au centre du cadre (le texte monte)
  syncReading() {
    const k = this.currentTab, D = DECKS[k], box = D && $(`#${k} .sec-text`), N = this.narrator;
    let el = null;
    if (box && this.settings.narrSlides && N.current && !N.paused && this.mode === 'menu') {
      const parts = slideVoiceParts(D.slides[this.deckIdx[k]]).map((x) => this.narrator.clean(x));
      const i = parts.indexOf(N.list[N.idx]);
      if (i > 0) el = box.querySelectorAll('ul > li')[i - 1] || null;
      if (i >= 0 && (i !== this.slidePt || !this.slideFocus)) this.setPoint(k, i, { mark: true });
    }
    $$('.sec-text .reading').forEach((e) => { if (e !== el) e.classList.remove('reading'); });
    if (el && !el.classList.contains('reading')) {
      el.classList.add('reading');
      requestAnimationFrame(() => {
        const bb = box.getBoundingClientRect(), eb = el.getBoundingClientRect();
        const z = bb.height / (box.clientHeight || 1) || 1;
        const mid = (eb.top + eb.height / 2 - bb.top) / z;
        const top = clamp(box.scrollTop + mid - box.clientHeight / 2, 0, box.scrollHeight - box.clientHeight);
        if (Math.abs(top - box.scrollTop) > 2) box.scrollTo({ top, behavior: 'smooth' });
      });
    }
  }
  syncFullscreenBtn() {
    const pe = window.pleinEcran, on = pe ? pe.actif : !!document.fullscreenElement;
    const svg = (paths) => `<svg class="fs-ico" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square">${paths.map((d, i) => `<path class="c${i}" d="${d}"/>`).join('')}</svg>`;
    $$('.fs-btn').forEach((b) => {
      b.innerHTML = on ? svg(['M9 4v5H4', 'M20 9h-5V4', 'M15 20v-5h5', 'M4 15h5v5']) : svg(['M4 9V4h5', 'M15 4h5v5', 'M20 15v5h-5', 'M9 20H4v-5']);
      b.title = on ? 'Quitter le plein écran' : pe && pe.aideSeulement ? 'Plein écran : ajouter la formation à l\'écran d\'accueil' : 'Plein écran (F11)';
    });
  }
  // Taille du texte (comme le chariot) : 150 % sur les écrans de 1800 px et plus, 85 % sous 1300 px ou sur écran
  // tactile, sinon 90 %. big-ui (> 100 %), ui-xl (≥ 130 %), ui-xxl (≥ 150 % : menu plus large), compact.
  // taille réelle (px à l'écran) des titres du menu de gauche : plancher du texte des pages
  navTextPx() {
    const b = $('#side-nav .tabs button[data-tab]');
    if (!b || b.offsetParent === null) return 0;
    return parseFloat(getComputedStyle(b).fontSize) * (b.currentCSSZoom || this.navScale || 1);
  }
  // plus petite réduction du texte d'une fiche : jamais sous la taille du menu (sinon, la fiche défile)
  slideZMin() { return Math.max(0.62, this.navTextPx() / (18 * (this.uiScale || 1))); }

  // Apparence : Nuit (par défaut), Classique ou Claire (app/theme-nuit.css, app/theme-clair.css), comme le chariot.
  // La vue 3D et le simulateur ne changent pas.
  applyLook() {
    const look = this.settings.look;
    document.body.classList.add('theme-cahier', 'theme-sae');
    document.body.classList.toggle('theme-clair', look === 'clair');
    document.body.classList.toggle('theme-nuit', look === 'nuit');
    document.documentElement.style.colorScheme = look === 'nuit' ? 'dark' : '';
    let k = parseFloat(this.settings.scale);
    if (k > 1.5) { k = 1.5; this.settings.scale = '1.5'; }   // ancien palier 175 % retiré
    const coarse = matchMedia && matchMedia('(pointer: coarse)').matches;
    if (!(k > 0) && document.body.classList.contains('phone-ui')) k = 1;
    if (!(k > 0)) k = innerWidth >= 1800 ? 1.5 : (innerWidth < 1300 || coarse) ? 0.85 : 0.9;
    document.body.classList.toggle('compact', innerWidth < 1300 || coarse);
    const R = document.documentElement.style;
    R.setProperty('--ui-scale', k);
    R.setProperty('--hud-scale', Math.min(k, 1.15));   // conduite : tableau de bord plafonné à 115 %
    R.setProperty('--page-scale', k);                  // menu de gauche : taille de la page, même en conduite
    // menu de gauche : 100 % jusqu'à 115 % (plus petit si l'écran l'exige), puis une seule taille à 130 % et 150 %
    this.navScale = k < 1 ? k : k < 1.29 ? 1 : NAV_BIG;
    R.setProperty('--nav-scale', this.navScale);
    document.body.classList.toggle('big-ui', k > 1.01);
    document.body.classList.toggle('ui-xl', k >= 1.29);
    document.body.classList.toggle('ui-xxl', k >= 1.45);
    this.uiScale = k;
    requestAnimationFrame(() => this.fitNav && this.fitNav());
    const pct = $('#nav-tools .tt-pct');
    if (pct) {
      pct.innerHTML = `${Math.round(k * 100)}&nbsp;%`;
      pct.classList.toggle('manual', parseFloat(this.settings.scale) > 0);
      $('#nav-tools .tt-a-down').disabled = k <= UI_STEPS[0] + 0.001;
      $('#nav-tools .tt-a-up').disabled = k >= UI_STEPS[UI_STEPS.length - 1] - 0.001;
    }
  }

  // Pages à vignettes (poste de conduite) : le texte garde toujours sa taille de lecture (aucune réduction) ;
  // seuls les schémas se limitent à la hauteur du cadre (--pg-h). Si une page dépasse quand même, son cadre
  // défile. Les autres pages (Conduite, Outils) gardent leur taille et défilent au besoin.
  fitPage() {
    $$('.pg-in').forEach((x) => { x.style.zoom = ''; x.style.removeProperty('--pg-h'); });
    const tab = $('.menu-main > .tab.active');
    if (!tab) return;
    const B = document.body.classList;
    if (innerWidth <= 1000 || innerHeight <= 500 || B.contains('mobile') || B.contains('phone-ui') || B.contains('sec-stack')) return;
    const pg = tab.querySelector('.pg-slide');
    if (!pg || pg.offsetParent === null) return;
    // place qui reste sous les vignettes, dans la fenêtre (unités de la page agrandie)
    const inn = pg.querySelector('.pg-in'), main = $('.menu-main'), z = this.uiScale || 1;
    const room = (main.getBoundingClientRect().bottom - pg.getBoundingClientRect().top) / z - 60;
    inn.style.setProperty('--pg-h', `${Math.max(180, Math.floor(room))}px`);
  }

  // Menu de gauche escamotable : rentré, il reste un rail étroit avec les dessins des sections (infobulle = nom).
  // Le même bouton, au même endroit (coin haut gauche), le ressort. Choix mémorisé sur le poste.
  setNavRail(on, save = true) {
    document.body.classList.toggle('nav-rail', on);
    const btn = $('#nav-fold'), lbl = on ? 'Ouvrir le menu' : 'Rentrer le menu';
    btn.setAttribute('aria-expanded', String(!on)); btn.setAttribute('aria-label', lbl); btn.title = lbl;
    $$('#side-nav .tabs button[data-tab]').forEach((t) => {
      const name = [...t.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join('').trim();
      if (on) t.title = name; else t.removeAttribute('title');
    });
    requestAnimationFrame(() => this.fitNav());
    if (!save) return;
    store.set('navRail', on);
    clearTimeout(this.railT);
    this.railT = setTimeout(() => window.dispatchEvent(new Event('resize')), 200);
  }

  // Menu de gauche : s'il dépasse la hauteur de la fenêtre (texte agrandi), les cases se resserrent par paliers
  fitNav() {
    const nav = $('#side-nav'), B = document.body.classList, tiers = ['nav-tight', 'nav-tight2', 'nav-tight3'];
    tiers.forEach((c) => B.toggle(c, false));
    if (!nav || nav.offsetParent === null) return;
    B.toggle('nav-tags', false);
    for (const c of tiers) { if (nav.scrollHeight <= nav.clientHeight + 1) break; B.toggle(c, true); }
    // « Formation offerte par » et « En collaboration avec » : remis s'il reste de la place
    if (B.contains('nav-tight3')) { B.toggle('nav-tags', true); if (nav.scrollHeight > nav.clientHeight + 1) B.toggle('nav-tags', false); }
    this.fitNavLabels();
  }

  // Menu de gauche : les noms des sections tiennent tous à gauche de la colonne des crochets (même taille
  // pour tous, réduite seulement si le plus long ne tient pas)
  fitNavLabels() {
    const L = $$('#side-nav .tabs button[data-tab]').filter((b) => b.offsetParent !== null);
    L.forEach((b) => { b.style.fontSize = ''; });
    // téléphone, menu rentré en rail (noms cachés) : rien à ajuster
    if (!L.length || document.body.classList.contains('phone-ui') || document.body.classList.contains('nav-rail')) return;
    let fs = parseFloat(getComputedStyle(L[0]).fontSize);
    const over = () => L.some((b) => {
      const t = [...b.childNodes].reverse().find((n) => n.nodeType === 3 && n.textContent.trim());
      if (!t) return false;
      const rg = document.createRange(); rg.selectNodeContents(t);
      const br = b.getBoundingClientRect(), z = br.width / (b.offsetWidth || 1);
      return rg.getBoundingClientRect().right > br.right - parseFloat(getComputedStyle(b).paddingRight) * z + 1;
    });
    for (let n = 0; n < 16 && over(); n++) { fs -= 0.5; L.forEach((b) => { b.style.fontSize = fs + 'px'; }); }
  }

  // Accueil : tient dans la fenêtre sans ascenseur ; s'il dépasse, tout l'accueil se réduit (zoom) juste assez
  fitHome() {
    this.fitNav();
    const main = $('.menu-main'), home = $('#tab-home.active');
    const t = $('#tab-home'); if (t && t !== home) t.style.zoom = '';
    if (!home || !main || main.offsetParent === null) return;
    home.style.zoom = '';
    if (innerWidth <= 800 || innerHeight <= 500 || document.body.classList.contains('mobile')) return;
    const fits = () => main.scrollHeight <= main.clientHeight + 1;
    if (fits()) return;
    let lo = Math.min(1, (this.navScale || 1) / (this.uiScale || 1)), hi = 1;   // jamais plus petit que le menu
    for (let k = 0; k < 7; k++) { const z = (lo + hi) / 2; home.style.zoom = String(z); if (fits()) lo = z; else hi = z; }
    home.style.zoom = String(lo);
  }

  // Boutons A− / A+ : taille du texte de toute l'interface, par paliers ; dir = 0 : taille automatique
  stepScale(dir) {
    const k = this.uiScale || 1;
    let v = 'auto';
    if (dir > 0) v = String(UI_STEPS.find((x) => x > k + 0.001) ?? UI_STEPS[UI_STEPS.length - 1]);
    else if (dir < 0) v = String([...UI_STEPS].reverse().find((x) => x < k - 0.001) ?? UI_STEPS[0]);
    this.settings.scale = v;
    store.set('settings', this.settings);
    const sel = $('#opt-scale');
    if (sel) {
      if (![...sel.options].some((o) => o.value === v)) sel.add(new Option(`${Math.round(parseFloat(v) * 100)} %`, v));
      sel.value = v;
    }
    this.applyLook();
    this.fitHome();
    this.fitNav();
    requestAnimationFrame(() => { this.fitSlideText(); this.fitPage(); });
  }

  // ------------------------------------------------------------- niveaux d'expérience (accueil)
  // Deux choix, comme le chariot : Je découvre (sections dans l'ordre) et J'utilise déjà (test de classement, puis
  // seulement les notions à revoir). Le choix du formateur (« enseignant ») se fait dans les Réglages (mode En classe).
  setLevel(id) {
    if (!levelOf(id)) return;
    this.settings.level = id;
    this.settings.student = id !== 'enseignant';
    store.set('settings', this.settings);
    $$('input[name="opt-mode"]').forEach((r) => { r.checked = (r.value === 'student') === this.settings.student; });
    this.syncMode();
    this.syncLevel();
  }
  // bouton « En classe / Individuel » et choix des Réglages : garde le niveau cohérent
  setStudent(on) {
    const lv = this.settings.level;
    if (!on) this.setLevel('enseignant');
    else this.setLevel(lv && lv !== 'enseignant' ? lv : 'decouvre');
  }
  syncLevel() {
    const lv = this.settings.level || (this.settings.student ? '' : 'enseignant'), l = levelOf(lv);
    const pick = lv === 'connais' ? 'experimente' : lv;
    $$('#level-row [data-level]').forEach((b) => { const on = b.dataset.level === pick; b.classList.toggle('on', on); b.setAttribute('aria-checked', String(on)); });
    this.placeN = this.placeN || this.quizBase('placement').length;
    const p = $('#level-path'), go = $('#level-go');
    // reprise (progression mémorisée sur le poste) : première section pas encore terminée
    const r = this.resumeStep(), a = this.afterPlacement();
    // mode classe (demande 238) : les deux choix sont désactivés ; une mention dit comment passer au mode individuel
    const cls = !this.settings.student;
    $$('#level-row [data-level]').forEach((b) => { b.disabled = cls; b.setAttribute('aria-disabled', String(cls)); });
    $$('.level-pick').forEach((e) => e.classList.toggle('lv-class', cls));
    if (p && cls) p.innerHTML = '<b>Mode classe activé.</b> Toutes les sections sont ouvertes. Le mode individuel suit la progression de chaque participant. <button type="button" class="lv-link" data-act="mode-toggle" title="Aussi dans le menu : bouton En classe">Passer au mode individuel</button>';
    else if (p) p.textContent = a ? a.sum : l ? '' : 'Choisissez votre parcours.';  // le parcours choisi n'est pas répété sous les cartes (consigne du propriétaire, 14 déc.)
    if (go) go.textContent = a ? a.text : r ? `Reprendre la section ${r.n} : ${r.title}` : l ? l.start : 'Débuter';
    document.body.dataset.level = lv || '';
  }
  resumeStep() {
    if (!this.settings.student) return null;
    const p = this.progress || {};
    if (this.usesAlready() && !p.placement) return null;   // J'utilise déjà : le test d'abord
    // la première fiche s'affiche à l'ouverture : la reprise commence après une deuxième fiche ou un quiz
    const started = Object.keys(p).some((k) => k !== 'todo') || Object.keys(this.read.theory || {}).length > 1;
    if (!started) return null;
    return STEPS.find((st) => st.n && !st.practice && !this.stepReq(st.tab).done) || null;
  }
  // J'utilise déjà, test fait : les pièces (partie 2), puis les notions à revoir, puis le Simulateur
  afterPlacement() {
    const p = this.progress || {};
    if (!this.settings.student || !this.usesAlready() || !p.placement) return null;
    if (!p.partsQuiz) return { sum: 'Questions terminées. Il reste 10 pièces du chargeur à nommer.', text: 'Partie 2 : les pièces', go: () => { this.placeParts = true; this.ensure3D(); this.backToMenu('discover'); requestAnimationFrame(() => this.explorer.startQuiz()); } };
    const t = this.todoList();
    const n = t.length, sum = n ? `Test terminé : ${n} notion${n > 1 ? 's' : ''} à revoir.` : 'Test terminé : aucune notion à revoir.';
    if (n) return { sum, text: `Revoir les notions manquées (${n})`, go: () => this.openTodo(t[0]) };
    return { sum, text: 'Ouvrir le Simulateur', go: () => this.selectTab('drive') };
  }
  levelGo() {
    if (!this.settings.student) { this.selectTab('theory'); return; }
    if (!this.settings.level) this.setLevel('decouvre');
    const a = this.afterPlacement();
    if (a) { a.go(); return; }
    const r = this.resumeStep();
    if (r) { this.selectTab(r.tab); return; }
    if (this.usesAlready()) this.startQuiz('placement', 'home');
    else this.selectTab('theory');
  }

  // ------------------------------------------------------------- texte de la narration
  narrSheet() {
    const t = this.mode === 'explore' ? 'discover' : this.currentTab || 'home', st = stepOf(t) || {};
    const sec = [];
    const pv = pageVoice(t);
    if (pv) sec.push({ h: st.title || 'Accueil', p: pageVoices(t, !!this.settings.student) });
    if (DECKS[t]) DECKS[t].slides.forEach((x) => sec.push({ h: x.t, p: [x.d, ...x.p] }));
    if (t === 'discover') PARTS.forEach((x) => sec.push({ h: x.n, p: [x.d, x.r] }));
    if (t === 'discover') { sec.push({ h: 'Poste de conduite', p: [DASH_VOICE] }); SYMBOLS.forEach((x) => sec.push({ h: x.n, p: [x.d, x.act] })); }
    if (t === 'synth') sec.push({ h: "Les 10 règles d'or", p: GOLDEN_RULES.map((g) => g.v) });
    return { title: st.n && !st.practice ? `${st.n}. ${st.title}` : (st.title || 'Accueil'), sections: sec };
  }
  openNarrSheet() {
    const { title, sections } = this.narrSheet();
    $('#ns-sub').textContent = title;
    const html = sections.length ? sections.map((sc) => `<section class="ns-sec"><h3>${esc(sc.h)}</h3>${sc.p.map((x) => `<p>${strong(x)}</p>`).join('')}</section>`).join('') : "<p>Cette page est sans narration.</p>";
    const body = $('#ns-body'), len = html.replace(/<[^>]+>/g, '').length, wide = innerWidth > 800;
    body.className = 'ns-body';
    body.innerHTML = `<div class="ns-flow">${html}</div>`;
    body.querySelector('.ns-flow').style.columnCount = !wide ? '1' : len > 2600 ? '3' : len > 900 ? '2' : '1';
    $('#narr-sheet').classList.remove('hidden');
    body.scrollTop = 0;
    $('#narr-sheet .ns-close').focus();
  }
  closeNarrSheet() { $('#narr-sheet').classList.add('hidden'); }
  applyTouch() {
    const coarse = matchMedia && matchMedia('(pointer: coarse)').matches;
    document.body.classList.toggle('touch', coarse);
    const ua = navigator.userAgent || '';
    document.body.classList.toggle('mobile', /Android.+Mobile|iPhone|iPod|Windows Phone|Mobile Safari|Opera Mini/i.test(ua) || (coarse && Math.min(screen.width, screen.height) <= 600));
  }

  uiAct(act, el) {
    const from = el.dataset.from;
    switch (act) {
      case 'quiz-theory': case 'quiz-tech': case 'quiz-stab': case 'quiz-dash': case 'quiz-review': case 'quiz-signals':
        this.startQuiz(act.slice(5) + (el.dataset.grp ? '-' + el.dataset.grp : ''), from); break;
      case 'inspection': this.ensure3D(); this.startInspection(null); break;
      case 'drive-start': this.discovery = false; this.openDrive(null); break;
      case 'drive-ex': this.discovery = false; this.openDrive(EXERCISES[+el.dataset.ex]); break;
      case 'mission-demo': this.startMissionDemo(); break;
      case 'discover-sim': this.startDiscovery(); break;
      case 'goto-defis': this.gotoDefis(); break;
      case 'drive-demo': this.ensure3D(); this.insp = null; this.drive.start(EXERCISES[+el.dataset.ex], null, { demo: true }); break;
      case 'level-go': this.levelGo(); break;
      case 'font-up': this.stepScale(1); break;
      case 'font-down': this.stepScale(-1); break;
      case 'font-reset': this.stepScale(0); break;
      case 'narr-text': this.openNarrSheet(); break;
      case 'narr-text-close': this.closeNarrSheet(); break;
      case 'voice': this.setNarrSlides(!this.settings.narrSlides); break;
      case 'fullscreen': if (window.pleinEcran) window.pleinEcran.basculer(); else if (document.fullscreenElement) document.exitFullscreen(); else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {}); break;
      case 'mode-toggle': this.setStudent(!this.settings.student); break;
      case 'slide-next': case 'slide-prev': {
        const k = this.currentTab;
        if (DECKS[k]) { this.deckUser = true; this.showSlide(k, Math.max(0, Math.min(DECKS[k].slides.length - 1, this.deckIdx[k] + (act === 'slide-next' ? 1 : -1)))); }
        break;
      }
      case 'help-back': {
        const f = this.helpFrom || { tab: 'home' };
        this.selectTab(f.tab === 'help' ? 'home' : f.tab);
        if (f.tab === 'discover' && f.xpIdx >= 0 && this.explorer && this.explorer.select) this.explorer.select(f.xpIdx);
        break;
      }
      case 'reset-all':
        // bouton ↺ à côté d'Accueil : nouveau groupe, ou l'élève recommence la formation au début
        if (window.confirm('Recommencer la formation ?\n\nLa progression revient à zéro : sections consultées, pièces vues, résultats des quiz et liste « Suis-je prêt ? ».')) {
          this.uiAct('reset-progress', el);
          store.set('ready', {});
          $$('#ready-list .ready').forEach((c) => { c.classList.remove('yes'); c.setAttribute('aria-pressed', 'false'); });
          this.setNavOpen(false); this.selectTab('home');
        }
        break;
      case 'reset-progress': this.placeParts = false; this.progress = {}; store.set('progress', {}); this.stepsSeen = {}; store.set('stepsSeen', {}); for (const k of Object.keys(DECKS)) this.resetDeck(k); store.set('partsSeen', []); store.set('films', {}); if (this.prev) { this.prev.seen = {}; this.prev.syncStrip(); } if (this.explorer) this.explorer.seen = new Set(); this.syncSteps(); this.flash('Progression effacée.'); break;
      default: break;
    }
  }

  // ------------------------------------------------------------- quiz en classe
  quizBase(kind) {
    const sigQ = () => SIGNALS.map((g) => ({ q: 'Quel est ce signal ?', r: 'theory:' + THEME_OF['Suivre un seul signaleur'], ro: 'theory:Suivre un seul signaleur', svg: signalSVG(g.id), a: [g.t, ...shuffle(SIGNALS.filter((x) => x !== g)).slice(0, 3).map((x) => x.t)], c: 0, e: g.d }));
    const symQ = () => SYMBOLS.filter((s) => s.c !== 'cmd').map((s) => ({ q: 'Que signale ce symbole ?', r: 'dash', svg: symbolSVG(s.id, 'quiz-sym c-' + s.c), a: [s.n, ...shuffle(SYMBOLS.filter((x) => x !== s && x.c !== 'cmd')).slice(0, 3).map((x) => x.n)], c: 0, e: `${s.d} ${s.act}` }));
    const of = (s) => QUIZ.filter((q) => q.s === s);
    if (kind === 'placement') {
      // test de classement (J'utilise déjà) : toute la matière. 2 questions par fiche de sécurité, 1 par fiche des
      // techniques et par page de la stabilité, 2 sur le poste de conduite, 1 signal et 1 symbole ; les pièces suivent (quiz 3D)
      const per = (s, n) => { const by = {}; of(s).forEach((q) => { const r = q.ro || q.r; (by[r] = by[r] || []).push(q); }); return Object.values(by).flatMap((qs) => shuffle(qs).slice(0, n)); };
      return [...per('theory', 2), ...per('tech', 1), ...per('stab', 1), ...shuffle(of('dash')).slice(0, 2), ...shuffle(sigQ()).slice(0, 1), ...shuffle(symQ()).slice(0, 1)];
    }
    // court quiz d'un groupe de la Sécurité (theory-1 à theory-4) : les questions de ses fiches, 4 au plus
    const gq = /^theory-(\d)$/.exec(kind);
    if (gq) { const ts = new Set(SAFETY.filter((s) => s.grp === +gq[1]).map((s) => s.t)); return shuffle(QUIZ.filter((q) => ['theory', 'stab', 'tech'].includes(q.s) && q.r && ts.has(THEME_OF[q.r.slice(7)] || q.r.slice(7)))).slice(0, 4); }
    if (kind === 'theory') return [...shuffle(of('theory')).slice(0, 7), ...shuffle(of('stab')).slice(0, 3), ...shuffle(of('tech')).slice(0, 3), ...shuffle(sigQ()).slice(0, 1)];
    if (kind === 'tech') return [...shuffle(of('tech')), ...shuffle(sigQ()).slice(0, 3)];
    if (kind === 'signals') return sigQ();
    if (kind === 'stab') return of('stab');
    if (kind === 'demo') return of('demo');
    if (kind === 'dash') return [...of('dash'), ...shuffle(symQ()).slice(0, 5)];
    return [...shuffle(of('theory')).slice(0, 3), ...shuffle(of('discover')).slice(0, 2), ...shuffle(of('tech')).slice(0, 2), ...shuffle(of('stab')).slice(0, 2), ...shuffle(of('dash')).slice(0, 1), ...shuffle(symQ()).slice(0, 1), ...shuffle(sigQ()).slice(0, 1), ...shuffle(of('demo')).slice(0, 2)];
  }
  nextSection(tab) {
    if (tab === 'dash') tab = 'discover';
    const i = STEPS.findIndex((s) => s.tab === tab);
    return i >= 0 && STEPS[i + 1] ? STEPS[i + 1] : null;
  }
  startQuiz(kind, from) {
    this.narrator.stop();   // un quiz commence : la narration de la page se tait
    this.closeQuizInvite();
    this.quizFrom = from || this.currentTab; this.quizKind = kind;
    const base = this.quizBase(kind);
    const qs = shuffle(base).slice(0, kind === 'placement' ? base.length : 12).map((q) => ({ ...q, order: shuffle(q.a.map((_, i) => i)) }));
    this.quiz = { qs, i: 0, good: 0, missed: [] };
    if (this.mode === 'explore') this.explorer.exit(null);
    this.mode = 'quiz';
    this.showScreen('#quiz');
    this.renderQuiz();
  }
  renderQuiz() {
    const Q = this.quiz, body = $('#quiz-body');
    if (Q.i >= Q.qs.length) {
      const from = this.quizFrom || 'synth', grpQuiz = /^theory-\d$/.test(this.quizKind || '');
      // court quiz d'un groupe : on revient aux fiches, sans proposer la section suivante
      const nextSt = grpQuiz || from === 'synth' || from === 'home' ? null : this.nextSection(from);
      // un quiz ne bloque jamais (A4) : fait = étape franchie ; une question manquée ajoute la notion « À revoir »
      this.progressSet({ theory: 'theoryQuiz', tech: 'techQuiz', stab: 'stabQuiz', dash: 'dashQuiz', review: 'review', demo: 'demoQuiz', signals: 'signalsQuiz', placement: 'placement' }[this.quizKind]);
      const keys = [...new Set(Q.missed.map((m) => m.r).filter(Boolean))];
      this.todoAdd(keys);
      if (this.quizKind === 'placement') { this.placementResult(Q, keys); return; }
      // évaluation formative (demande 275) : pas d'objectif ni de verdict ; le résultat (N / M) en mode Individuel
      // seulement (demande 276) : en classe, aucun point, seulement les notions à revoir
      const st = !!this.settings.student;
      body.innerHTML = `<h2>${st ? 'Votre résultat' : 'Quiz terminé'}</h2>${st ? `<div class="rep-score">${Q.good}<small> / ${Q.qs.length}</small></div>` : ''}
        <p>${keys.length ? `Les notions manquées sont marquées « À revoir » dans les sections. ${st ? 'Revoyez-les' : 'Revoyez-les ensemble'}, puis refaites le quiz.` : 'Toutes les réponses sont bonnes.'}</p>
        ${Q.missed.length ? `<h4>À revoir</h4><ul class="quiz-missed">${Q.missed.map((m) => `<li><b>${esc(m.q === 'Quel est ce signal ?' ? 'Signal : ' + m.a[m.c] : m.q === 'Que signale ce symbole ?' ? 'Symbole : ' + m.a[m.c] : m.q)}</b><br>${strong(m.e || '')}</li>`).join('')}</ul>` : ''}
        <div class="modal-actions"><button id="qz-again">Recommencer</button>${nextSt ? `<button id="qz-close">Terminer</button><button id="qz-nextsec" class="primary">Section suivante : ${esc(nextSt.title)} ${icon('forward')}</button>` : '<button id="qz-close" class="primary">Terminer</button>'}</div>`;
      $('#qz-again').onclick = () => this.startQuiz(this.quizKind, this.quizFrom);
      $('#qz-close').onclick = () => this.backToMenu(this.quizFrom === 'home' ? 'home' : this.quizFrom || 'synth');
      if ($('#qz-nextsec')) $('#qz-nextsec').onclick = () => this.backToMenu(nextSt.tab);
      return;
    }
    const q = Q.qs[Q.i];
    body.innerHTML = `<div class="note">Question ${Q.i + 1} sur ${Q.qs.length}</div>${q.svg ? `<div class="quiz-sig">${q.svg}</div>` : ''}<div class="quiz-q">${esc(q.q)}</div>
      <div class="quiz-a">${q.order.map((k) => `<button data-k="${k}">${esc(q.a[k])}</button>`).join('')}</div>
      <div id="qz-e"></div>
      <div class="modal-actions"><button id="qz-quit">Quitter</button><button id="qz-next" class="primary hidden">Suivante ▶</button></div>`;
    $('#qz-quit').onclick = () => this.backToMenu(this.quizFrom === 'home' ? 'home' : this.quizFrom || 'synth');
    body.querySelectorAll('.quiz-a button').forEach((b) => b.addEventListener('click', () => {
      if (Q.answered === Q.i) return;
      Q.answered = Q.i;
      const k = +b.dataset.k, ok = k === q.c;
      if (ok) Q.good++; else Q.missed.push(q);
      body.querySelectorAll('.quiz-a button').forEach((x) => { if (+x.dataset.k === q.c) x.classList.add('right'); });
      if (!ok) b.classList.add('wrong');
      body.querySelector('.quiz-a').classList.add('answered');
      $('#qz-e').innerHTML = `<div class="quiz-e">${ok ? '<b class="good">Bonne réponse.</b> ' : '<b class="bad">Réponse inexacte.</b> '}${strong(q.e)}</div>`;
      $('#qz-next').classList.remove('hidden');
    }));
    $('#qz-next').onclick = () => { Q.i++; this.renderQuiz(); };
  }
  // Résultat du test de classement : pas d'échec ; la liste des notions à revoir, puis la partie 2 (les pièces)
  placementResult(Q, keys) {
    const body = $('#quiz-body');
    body.innerHTML = `<h2>Résultat du test</h2><div class="rep-score">${Q.good}<small> / ${Q.qs.length}</small></div>
      <p>${keys.length ? `Notions à revoir : ${keys.length}. Elles sont marquées « À revoir » dans les sections.` : 'Toutes vos réponses sont bonnes.'}</p>
      ${this.todoHTML(keys)}
      <div class="modal-actions"><button id="qz-close">Accueil</button><button id="qz-parts" class="primary">Partie 2 : les pièces ${icon('forward')}</button></div>`;
    this.bindTodo(body);
    $('#qz-close').onclick = () => this.backToMenu('home');
    $('#qz-parts').onclick = () => { this.placeParts = true; this.backToMenu('discover'); requestAnimationFrame(() => this.explorer.startQuiz()); };
    this.speakPage(keys.length ? `${Q.good} sur ${Q.qs.length}. Notions à revoir : ${keys.length}.` : `${Q.good} sur ${Q.qs.length}. Toutes vos réponses sont bonnes.`);
  }
  // ------------------------------------------------------------- notions à revoir (questions manquées)
  // clés : « theory:<titre> » (fiches de Sécurité), « dash » (poste de conduite), « discover », « part:<id> » (pièces)
  todoList(prefix) {
    const T = (this.progress && this.progress.todo) || {};
    return Object.keys(T).filter((k) => T[k] && (!prefix || k.startsWith(prefix)));
  }
  todoAdd(keys) {
    if (!keys || !keys.length) return;
    this.progress.todo = this.progress.todo || {};
    keys.forEach((k) => { this.progress.todo[k] = true; });
    store.set('progress', this.progress);
    this.syncSteps();
  }
  todoClear(key) {
    const T = this.progress && this.progress.todo;
    if (!T || !T[key]) return;
    delete T[key];
    store.set('progress', this.progress);
    if (this.usesAlready() && this.progress.placement && !this.todoList().length) this.flash('Vous avez revu toutes les notions : le simulateur est maintenant ouvert.');
    this.syncSteps();
  }
  todoName(k) {
    const [sec, rest] = [k.split(':')[0], k.slice(k.indexOf(':') + 1)];
    if (sec === 'part') return (PARTS.find((x) => x.id === rest) || {}).n || rest;
    if (sec === 'dash') return 'Poste de conduite';
    if (sec === 'discover') return 'Pièces du chargeur';
    return rest;
  }
  todoHTML(keys) {
    return keys.length ? `<div class="quiz-todo"><b>À revoir</b><div class="qt-row">${keys.map((k) => `<button type="button" data-todo="${esc(k)}">${esc(this.todoName(k))}</button>`).join('')}</div></div>` : '';
  }
  bindTodo(root) { root.querySelectorAll('[data-todo]').forEach((b) => b.addEventListener('click', () => this.openTodo(b.dataset.todo))); }
  // ouvre la fiche, la page ou la pièce d'une notion à revoir
  openTodo(k) {
    const sec = k.split(':')[0], rest = k.slice(k.indexOf(':') + 1);
    const xp = this.mode === 'explore' && this.explorer;
    if (xp && this.explorer.quiz) this.explorer.endQuiz();
    if (sec === 'part' && xp) {
      const i = PARTS.findIndex((x) => x.id === rest);
      this.explorer.overview();
      if (i >= 0) requestAnimationFrame(() => this.explorer.select(i));
      return;
    }
    if (xp) this.explorer.exit(null);
    if (DECKS[sec]) {
      const i = DECKS[sec].slides.findIndex((x) => x.t === rest);
      this.backToMenu(sec); this.deckUser = true; if (i >= 0) this.showSlide(sec, i);
    } else if (sec === 'dash') this.backToMenu('dash');
    else if (sec === 'part') {
      this.backToMenu('discover');
      const i = PARTS.findIndex((x) => x.id === rest);
      if (i >= 0) requestAnimationFrame(() => this.explorer.select(i));
    } else this.backToMenu('discover');
  }
  syncTodo() {
    const T = (this.progress && this.progress.todo) || {};
    for (const k of Object.keys(DECKS)) $$(`#${k} .sec-thumb[data-slide]`).forEach((b) => { const sl = DECKS[k].slides[+b.dataset.slide]; b.classList.toggle('todo', !!(sl && T[`${k}:${sl.t}`])); });
    $$('#dash .sec-thumb.sec-quiz').forEach((b) => b.classList.toggle('todo', !!T.dash));
  }
  backToMenu(tab) {
    // poste de conduite : panneau de la section 2 (Le chargeur)
    if (tab === 'dash') { this.openDash(); return; }
    this.mode = 'menu';
    this.showScreen('#menu');
    this.selectTab(tab);
  }
  // ouvre les voyants et les commandes du poste de conduite, dans la vue des pièces (section 2)
  openDash(gi) {
    if (!this.unlocked('discover')) { this.selectTab('discover'); return; }
    this.ensure3D();
    if (this.mode !== 'explore') { this.mode = 'menu'; this.showScreen('#menu'); this.selectTab('discover'); }
    if (this.explorer) this.explorer.openDash(gi);
  }
  // anciennes notions à revoir (sections Techniques et Stabilité) : elles deviennent des fiches de Sécurité
  migrateTodo() {
    const T = this.progress && this.progress.todo;
    if (!T) return;
    const STAB = { Basculement: 'Connaître la charge de basculement', 'Vue de côté': 'Respecter la charge nominale', 'Vue arrière': 'Garder le godet bas dans les virages et les pentes', 'Poids du godet': 'Calculer le poids du godet plein' };
    let ch = false;
    for (const k of Object.keys(T)) {
      let n = k.startsWith('tech:') ? 'theory:' + k.slice(5) : k.startsWith('stab:') ? 'theory:' + (STAB[k.slice(5)] || k.slice(5)) : k;
      // fiches regroupées en thèmes : la notion à revoir devient le thème
      if (n.startsWith('theory:') && THEME_OF[n.slice(7)] && THEME_OF[n.slice(7)] !== n.slice(7)) n = 'theory:' + THEME_OF[n.slice(7)];
      if (n !== k) { if (T[k]) T[n] = true; delete T[k]; ch = true; }
    }
    if (ch) store.set('progress', this.progress);
  }
}

addEventListener('DOMContentLoaded', () => {
  try {
    window.app = new App();
    window.app.EXERCISES = EXERCISES;   // tests automatiques
    startTypo();
  } catch (e) {
    console.error(e);
    document.getElementById('loading').textContent = 'Erreur : impossible de démarrer la formation. La formation exige WebGL. ' + e.message;
  }
});

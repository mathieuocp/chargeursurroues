// Pratique · Conduite libre : simulateur du chargeur sur roues dans une cour de gravier.
// - sim-yard.js : la cour (tas qui se creuse, aire de dépôt, camion, cônes) ;
// - sim-physics.js : direction articulée, traction, bras et godet, remplissage, stabilité ;
// - sim-input.js : clavier, manette, commandes à l'écran.
// Ce module relie le tout : pas fixe de 1/120 s, caméras (arrière, cabine, dessus), tableau de bord,
// tableau Équilibre, messages de sécurité, renversement.
import * as THREE from 'three';
import { Yard, DENSITY } from './sim-yard.js';
import { LoaderSim } from './sim-physics.js';
import { SimInput } from './sim-input.js';
import { DRIVE_KEYS } from './data.js';

const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const nf = (n, d = 1) => n.toLocaleString('fr-CA', { minimumFractionDigits: d, maximumFractionDigits: d });
const STEP = 1 / 120;
const CAMS = [['chase', 'Arrière'], ['cab', 'Cabine'], ['top', 'Dessus']];
const GEAR_NAME = { AV: 'Marche avant', N: 'Point mort', AR: 'Marche arrière' };

export class Drive {
  constructor(app) {
    this.app = app;
    this.yard = new Yard(app.scene);
    this.sim = new LoaderSim(this.yard);
    this.input = new SimInput();
    this.cam = 0;
    this.msgT = {};
    this.acc = 0;
    this.time = 0;
    this.camState = null;
    this.grains = [];
    this.input.onAction((a) => this.action(a));
    $('#drive').addEventListener('click', (e) => { const b = e.target.closest('[data-dact]'); if (b) this.action(b.dataset.dact); });
    this.input.bindHolds($('#dr-pad'));
    const rows = DRIVE_KEYS.map(([k, p, a]) => `<tr><td>${k.split(/(, | ou | · )/).map((x) => (/^(, | ou | · )$/.test(x) ? esc(x) : `<kbd>${esc(x)}</kbd>`)).join('')}</td><td>${esc(p)}</td><td>${esc(a)}</td></tr>`).join('');
    const head = '<tr><th>Clavier</th><th>Manette</th><th>Action</th></tr>';
    $('#dr-help-t').innerHTML = head + rows;
    const dk = $('#drive-keys'); if (dk) dk.innerHTML = head + rows;
  }

  // ------------------------------------------------------------- entrer / sortir
  start() {
    const app = this.app;
    app.closeQuizInvite && app.closeQuizInvite();
    if (app.mode === 'explore') app.explorer.exit(null);
    app.narrator.stop();
    app.mode = 'drive';
    app.showScreen(null);
    $('#drive').classList.remove('hidden');
    app.site.visible = false;
    this.yard.g.visible = true;
    this.restart();
    this.input.active = true;
    this.input.reset();
    this.camState = null;
    this.say('start', 'Bouclez la ceinture (B). Desserrez le frein de stationnement (P). Choisissez la marche avant (E).', 'info', 0);
  }
  exit() {
    const app = this.app, m = app.machine;
    this.input.active = false;
    $('#drive').classList.add('hidden');
    $('#dr-msgs').innerHTML = '';
    this.yard.g.visible = false;
    app.site.visible = true;
    m.root.position.set(0, 0, 0); m.root.rotation.set(0, 0, 0); m.setFill(0);
    m.update({ lift: 0.08, curl: 0.25, steer: 0 }, 0);
    app.camera.up.set(0, 1, 0); app.camera.fov = 45; app.camera.near = 0.05; app.camera.updateProjectionMatrix();
    this.clearGrains();
    app.backToMenu('drive');
  }
  restart() {
    this.sim.reset();
    this.yard.reset();
    this.time = 0; this.acc = 0;
    this.msgT = {};
    this.doneSaid = false;
    $('#dr-over').classList.add('hidden');
    $('#dr-msgs').innerHTML = '';
    this.app.machine.root.rotation.set(0, 0, 0);
    this.app.machine.root.rotation.order = 'YXZ';
    this.clearGrains();
    this.camState = null;
    this.sync(0);
  }

  action(a) {
    const S = this.sim;
    if (this.app.mode !== 'drive') return;
    switch (a) {
      case 'gear-AV': case 'gear-N': case 'gear-AR': this.setGear(a.slice(5)); break;
      case 'gear-up': this.setGear(S.gear === 'AR' ? 'N' : 'AV'); break;
      case 'gear-down': this.setGear(S.gear === 'AV' ? 'N' : 'AR'); break;
      case 'range-1': case 'range-2': S.range = +a.slice(6); this.say('range', `Rapport ${S.range} : ${S.range === 1 ? 7 : 13} km/h au plus.`, 'info', 1); break;
      case 'park': S.park = !S.park; if (S.park && Math.abs(S.v) > 1) this.say('park-moving', 'Le frein de stationnement ne sert pas à freiner en marche. Utilisez le frein de service.', 'bad'); break;
      case 'belt': S.belt = !S.belt; break;
      case 'camera': this.cam = (this.cam + 1) % CAMS.length; this.camState = null; break;
      case 'horn': this.beep(330, 0.35, 0.18); break;
      case 'help': $('#dr-help').classList.toggle('hidden'); break;
      case 'restart': this.restart(); break;
      case 'quit': if (!$('#dr-help').classList.contains('hidden')) $('#dr-help').classList.add('hidden'); else this.exit(); break;
      case 'mute': this.muted = !this.muted; break;
      default: break;
    }
  }
  setGear(g) {
    const S = this.sim;
    if (g !== S.gear && g !== 'N' && S.gear !== 'N' && Math.abs(S.v) > 0.3) this.say('reverse-moving', 'Arrêtez le chargeur avant de changer de sens de marche.', 'bad');
    S.gear = g;
    if (g === 'AR') this.say('reverse', 'Marche arrière : regardez derrière vous et dans les rétroviseurs. L\'alarme de recul sonne.', 'info', 30);
  }

  // ------------------------------------------------------------- messages de sécurité
  // id : un message par sujet ; cd : délai (s) avant de répéter le même message
  say(id, text, level = 'warn', cd = 7) {
    const now = this.time;
    if (this.msgT[id] !== undefined && now - this.msgT[id] < cd) return;
    this.msgT[id] = now;
    const box = $('#dr-msgs');
    const el = document.createElement('div');
    el.className = `dr-msg m-${level}`;
    el.textContent = text;
    box.prepend(el);
    while (box.children.length > 3) box.lastChild.remove();
    setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 600); }, level === 'info' ? 6000 : 7500);
  }

  // ------------------------------------------------------------- boucle
  update(dt) {
    const S = this.sim;
    this.acc += dt;
    let n = 0;
    const inp = this.input.get();
    while (this.acc >= STEP && n < 12) {
      const d0 = S.dist;
      S.step(STEP, inp);
      this.app.machine.roll(S.dist - d0);
      this.acc -= STEP; n++;
    }
    if (n >= 12) this.acc = 0;
    if (!S.tip) this.time += dt;
    this.yard.update(dt);
    for (const e of S.events.splice(0)) this.say(e.id, e.text, e.level);
    if (!this.doneSaid && S.delivered.truck >= 5) {
      this.doneSaid = true;
      this.app.progressSet('drive');
      this.say('done', 'Objectif atteint : plus de 5 t dans le camion. Continuez, ou quittez la conduite (Échap).', 'good', 0);
    }
    this.rules(inp, dt);
    this.sync(dt);
    this.updateGrains(dt);
    this.sound(dt);
    this.camera(dt);
  }

  // conseils de sécurité selon la conduite
  rules(inp, dt) {
    const S = this.sim, kmh = Math.abs(S.kmh());
    if (S.tip) return;
    if (inp.throttle > 0.2) {
      if (S.park) this.say('park', 'Le frein de stationnement est serré. Desserrez-le (P).', 'warn');
      else if (S.gear === 'N') this.say('neutral', "Le sélecteur de marche est au point mort. Choisissez la marche avant (E) ou la marche arrière (Q).", 'warn');
    }
    if (kmh > 1 && !S.belt) this.say('belt', 'Bouclez la ceinture (B). En cas de renversement, elle vous garde dans la cabine.', 'bad', 12);
    // godet levé pendant le déplacement
    this.raisedT = kmh > 3.5 && S.carryHeight() > 1.0 ? (this.raisedT || 0) + dt : 0;
    if (this.raisedT > 1.2) this.say('raised', 'Godet levé pendant le déplacement. Abaissez le godet à environ 40 cm du sol : le chargeur reste stable et vous voyez devant.', 'warn', 10);
    if (S.stab.side > 0.6) this.say('turn-fast', 'Virage trop rapide : ralentissez avant de tourner, surtout avec le godet chargé.', 'bad', 5);
    if (S.stab.front > 0.75) this.say('front', 'Le chargeur est près de basculer vers l\'avant. Abaissez le godet et freinez doucement.', 'bad', 5);
    if (S.v < -0.3 && !this.backOk) { this.backOk = true; this.say('back-look', 'En marche arrière, regardez derrière vous.', 'info', 30); }
    if (S.v > 0) this.backOk = false;
  }

  // ------------------------------------------------------------- affichage : machine et tableau de bord
  sync(dt) {
    const S = this.sim, m = this.app.machine;
    m.update({ lift: S.lift, curl: S.curl, steer: S.gamma }, this.app.clock.elapsedTime);
    m.setFill(S.load / 3.1);
    this.pose(dt);
    // tableau de bord
    const kmh = S.kmh();
    $('#dr-v').textContent = nf(Math.abs(kmh), 0);
    const g = $('#dr-gear'); g.textContent = S.gear; g.title = GEAR_NAME[S.gear]; g.className = 'dr-gear g-' + S.gear;
    $('#dr-range').textContent = String(S.range);
    $("#dr-park").classList.toggle("lit", S.park);
    $('#dr-belt').classList.toggle('on', S.belt); $('#dr-belt').classList.toggle('bad', !S.belt);
    const deg = S.articulationDeg();
    $('#dr-art').textContent = Math.abs(deg) < 1 ? 'droit' : `${nf(Math.abs(deg), 0)}° ${deg > 0 ? 'à gauche' : 'à droite'}`;
    $('#dr-art-front').setAttribute('transform', `rotate(${(-deg).toFixed(1)})`);
    const h = S.carryHeight();
    $('#dr-h').textContent = `${nf(h)} m`;
    const hb = $('#dr-hbar'); hb.style.height = `${Math.min(100, h / 4.3 * 100)}%`; hb.classList.toggle('warn', h > 1.0);
    $('#dr-curl').textContent = S.curl > 0.35 ? 'cavé' : S.curl > -0.15 ? 'à plat' : 'déversé';
    const t = S.load * DENSITY;
    $('#dr-load').textContent = S.load < 0.05 ? 'vide' : `${nf(S.load)} m³ · ${nf(t)} t`;
    // équilibre
    const bar = (id, v) => {
      const p = Math.max(0, Math.min(1.2, v));
      const el = $('#' + id); el.style.width = `${Math.min(100, p * 100)}%`;
      el.className = p >= 0.85 ? 'bad' : p >= 0.6 ? 'warn' : 'good';
      $(`#${id}-t`).textContent = `${Math.round(p * 100)} %`;
    };
    bar('eq-front', S.stab.front); bar('eq-side', S.stab.side);
    const D = S.delivered;
    $('#dr-truck').textContent = `${nf(D.truck)} t`; $('#dr-zone').textContent = `${nf(D.zone)} t`; $('#dr-spilt').textContent = `${nf(D.spilt)} t`;
    const sec = Math.floor(this.time);
    $('#dr-time').textContent = `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
    $('#dr-cam').textContent = CAMS[this.cam][1];
    $$('#dr-pad [data-dact^="gear-"]').forEach((b) => b.classList.toggle('on', b.dataset.dact === 'gear-' + S.gear));
    $$('#dr-pad [data-dact^="range-"]').forEach((b) => b.classList.toggle('on', b.dataset.dact === 'range-' + S.range));
    $('#dr-pad .dp-park').classList.toggle('on', S.park);
    $('#dr-pad .dp-belt').classList.toggle('on', S.belt);
  }

  // position du modèle ; renversement : rotation autour de la ligne des roues (côté) ou de l'essieu avant
  pose(dt) {
    const S = this.sim, root = this.app.machine.root;
    root.rotation.order = 'YXZ';
    let roll = 0, pitch = 0, piv = null;
    if (S.tip) {
      const k = Math.min(1, S.tip.t / 1.4), e = k * k;
      if (S.tip.kind === 'side') { roll = S.tip.dir * e * 1.45; piv = new THREE.Vector3(0, 0, S.tip.dir * 1.4); } else { pitch = -e * 0.32; piv = new THREE.Vector3(1.65, 0, 0); }
      if (S.tip.t > 1.6 && $('#dr-over').classList.contains('hidden')) this.over(S.tip.kind);
    }
    const yaw = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), S.psi);
    root.rotation.set(roll, S.psi, pitch);
    root.position.set(S.jx, 0, S.jz);
    if (piv) {
      // garder le point d'appui (roues du côté bas ou essieu avant) immobile
      const q = new THREE.Quaternion().setFromEuler(root.rotation);
      const a = piv.clone().applyQuaternion(yaw), b = piv.clone().applyQuaternion(q);
      root.position.add(a.sub(b));
    }
  }

  over(kind) {
    const T = { side: ['Le chargeur se renverse sur le côté', "La vitesse en virage était trop grande pour la hauteur de la charge. Avec le godet levé et chargé, le centre de gravité monte : le chargeur se renverse plus facilement. Ralentissez avant le virage. Transportez la charge avec le godet bas. Si le chargeur se renverse, restez dans la cabine, ceinture bouclée."],
      front: ['Le chargeur bascule vers l\'avant', "Les roues arrière quittent le sol. La charge était trop loin devant, ou le freinage trop brusque avec le godet levé. Gardez la charge près de la machine et basse. Freinez doucement."] }[kind];
    $('#dr-over-t').textContent = T[0];
    $('#dr-over-p').textContent = T[1] + (this.sim.belt ? '' : ' Votre ceinture n\'était pas bouclée : l\'opérateur peut être éjecté et écrasé par la cabine.');
    $('#dr-over').classList.remove('hidden');
  }

  // ------------------------------------------------------------- matériau qui tombe du godet
  updateGrains(dt) {
    const S = this.sim, scene = this.app.scene;
    if (S.pouring > 0.05 && S.pourAt) {
      this.grainMat = this.grainMat || new THREE.MeshStandardMaterial({ color: 0x8f8574, roughness: 1 });
      this.grainGeo = this.grainGeo || new THREE.DodecahedronGeometry(0.09, 0);
      const k = Math.min(6, Math.ceil(S.pouring * 3));
      for (let i = 0; i < k && this.grains.length < 160; i++) {
        const g = new THREE.Mesh(this.grainGeo, this.grainMat);
        const [x, y, z] = S.pourAt, a = S.psi + S.gamma, w = (Math.random() - 0.5) * 2.6;
        g.position.set(x + Math.sin(a) * w + (Math.random() - 0.5) * 0.3, y, z + Math.cos(a) * w + (Math.random() - 0.5) * 0.3);
        g.userData.v = -Math.random() * 0.5;
        g.scale.setScalar(0.6 + Math.random() * 0.9);
        scene.add(g); this.grains.push(g);
      }
    }
    const T = this.yard.truck;
    for (let i = this.grains.length - 1; i >= 0; i--) {
      const g = this.grains[i];
      g.userData.v -= 9.81 * dt;
      g.position.y += g.userData.v * dt;
      const floor = T.bed.contains(g.position.x, g.position.z) ? 1.4 + T.load.scale.y : Math.max(this.yard.pile.height(g.position.x, g.position.z), this.yard.zone.height(g.position.x, g.position.z));
      if (g.position.y < floor) { scene.remove(g); this.grains.splice(i, 1); }
    }
  }
  clearGrains() { for (const g of this.grains) this.app.scene.remove(g); this.grains = []; }

  // ------------------------------------------------------------- sons : klaxon et alarme de recul
  beep(f, d, vol = 0.12) {
    if (this.muted) return;
    try {
      this.ac = this.ac || new (window.AudioContext || window.webkitAudioContext)();
      const o = this.ac.createOscillator(), g = this.ac.createGain(), t = this.ac.currentTime;
      o.type = 'square'; o.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + d);
      o.connect(g).connect(this.ac.destination); o.start(t); o.stop(t + d + 0.02);
    } catch (e) { /* son indisponible */ }
  }
  sound(dt) {
    const S = this.sim;
    if (S.gear === 'AR' && !S.park && !S.tip) {
      this.bk = (this.bk || 0) + dt;
      if (this.bk > 0.9) { this.bk = 0; this.beep(1250, 0.45, 0.05); }
    } else this.bk = 0.8;
  }

  // ------------------------------------------------------------- caméras
  camera(dt) {
    const S = this.sim, cam = this.app.camera, mode = CAMS[this.cam][0];
    const fwd = (a) => new THREE.Vector3(Math.cos(a), 0, -Math.sin(a));
    if (cam.aspect !== innerWidth / innerHeight) { cam.aspect = innerWidth / innerHeight; }
    if (mode === 'cab') {
      // œil de l'opérateur : sur le châssis arrière, regard dans l'axe du châssis arrière
      const root = this.app.machine.root;
      root.updateMatrixWorld();
      const eye = new THREE.Vector3(-1.12, 3.02, 0).applyMatrix4(root.matrixWorld);
      const look = new THREE.Vector3(8, 0.9, 0).applyMatrix4(root.matrixWorld);
      cam.up.set(0, 1, 0); cam.fov = 70; cam.near = 0.05;
      cam.position.copy(eye); cam.lookAt(look);
    } else if (mode === 'chase') {
      // derrière le chargeur, dans l'axe du châssis arrière (lissé)
      const c = this.camState || (this.camState = { psi: S.psi });
      let d = S.psi - c.psi; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
      c.psi += d * Math.min(1, dt * 2.5);
      const f = fwd(c.psi), tgt = new THREE.Vector3(S.jx, 1.6, S.jz).addScaledVector(f, 2.5);
      cam.up.set(0, 1, 0); cam.fov = 55; cam.near = 0.1;
      cam.position.set(S.jx, 6.2, S.jz).addScaledVector(f, -12.5);
      cam.lookAt(tgt);
    } else {
      // vue de dessus : l'avant du chargeur vers le haut de l'écran (la gauche reste à gauche)
      const c = this.camState || (this.camState = { psi: S.psi });
      let d = S.psi - c.psi; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
      c.psi += d * Math.min(1, dt * 2);
      const f = fwd(c.psi);
      cam.fov = 50; cam.near = 0.5;
      cam.position.set(S.jx, 40, S.jz).addScaledVector(f, 7);
      cam.up.copy(f);
      cam.lookAt(S.jx + f.x * 7, 0, S.jz + f.z * 7);
    }
    cam.updateProjectionMatrix();
  }
}

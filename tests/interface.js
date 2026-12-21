// Test de l'interface (Playwright) : la formation démarre sans erreur, chaque section s'affiche, chaque quiz
// démarre, l'inspection avant usage (pages avant la conduite) se fait, et les panneaux de la vue 3D ne se chevauchent pas.
// Écrans : bureau (1920×1080, 1366×768), téléviseur (2560×1440 et 3840×2160) et iPad (1024×768, 768×1024).
// Usage : npm test   (Playwright requis : npm i --no-save playwright)
// Les captures d'écran vont dans tests/captures/ (ignoré par git).
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const URL = 'file://' + path.join(ROOT, 'index.html');
const OUT = path.join(__dirname, 'captures');
const ALL = [[1920, 1080], [1366, 768], [911, 512], [2560, 1440], [3840, 2160], [1024, 768, true], [768, 1024, true]];
// serveur GitHub (rendu 3D logiciel, lent) : un écran de bureau, le téléviseur 4K et l'iPad portrait
const SIZES = process.env.CI ? ALL.filter(([w, h]) => [1920, 3840, 768].includes(w)) : ALL;
fs.mkdirSync(OUT, { recursive: true });

let fails = 0;
const fail = (m) => { fails++; console.error('✖ ' + m); };
const ok = (m) => console.log('✔ ' + m);

// rectangles visibles des éléments donnés ; signale chaque paire qui se chevauche
async function overlaps(p, sels) {
  return p.evaluate((sels) => {
    const r = sels.map((s) => [s, document.querySelector(s)]).filter(([, e]) => e && getComputedStyle(e).display !== 'none' && getComputedStyle(e).visibility !== 'hidden')
      .map(([s, e]) => [s, e.getBoundingClientRect()]).filter(([, b]) => b.width > 0 && b.height > 0);
    const out = [];
    for (let i = 0; i < r.length; i++) for (let j = i + 1; j < r.length; j++) {
      const [a, A] = r[i], [b, B] = r[j];
      const w = Math.min(A.right, B.right) - Math.max(A.left, B.left), h = Math.min(A.bottom, B.bottom) - Math.max(A.top, B.top);
      if (w > 2 && h > 2) out.push(`${a} / ${b}`);
    }
    return out;
  }, sels);
}
// éléments qui dépassent de l'écran à l'horizontale (hors conteneurs qui défilent)
async function wide(p) {
  return p.evaluate(() => {
    const W = innerWidth, out = [];
    for (const el of document.querySelectorAll('body *')) {
      if (!el.offsetParent && getComputedStyle(el).position !== 'fixed') continue;
      const r = el.getBoundingClientRect();
      if (r.width < 4 || r.height < 4 || (r.right <= W + 2 && r.left >= -2)) continue;
      let q = el.parentElement, clipped = false;
      while (q) { const cs = getComputedStyle(q); if (/(auto|scroll|hidden)/.test(cs.overflowX) && q.scrollWidth > q.clientWidth + 2) { clipped = true; break; } q = q.parentElement; }
      if (!clipped) out.push(el.id ? '#' + el.id : el.tagName + '.' + String(el.className).split(' ')[0]);
    }
    return [...new Set(out)].slice(0, 5);
  });
}

(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader'] });
  for (const [W, H, touch] of SIZES) {
    const c = await b.newContext({ viewport: { width: W, height: H }, hasTouch: !!touch, isMobile: false });
    const p = await c.newPage();
    const errs = [];
    p.on('pageerror', (e) => errs.push(e.message));
    p.on('console', (m) => { if (m.type() === 'error' && !/favicon|fonts\.g|ERR_FILE_NOT_FOUND|ERR_NAME|ERR_INTERNET|net::/.test(m.text())) errs.push(m.text()); });
    await p.goto(URL);
    await p.waitForFunction(() => window.app && window.app.mode && window.app.ready3D, null, { timeout: 120000, polling: 250 });
    // rendu logiciel (serveur sans carte graphique) : sans ombres, pour des captures rapides
    await p.evaluate(() => { app.renderer.shadowMap.enabled = false; const r = app.render.bind(app); app.render = () => { if (app.mode === 'explore' || app.mode === 'drive') r(); }; app.renderer.setPixelRatio(1); });
    p.setDefaultTimeout(120000);
    const tag = `${W}×${H}`;
    for (const t of ['home', 'theory', 'demo', 'synth', 'drive', 'help']) {
      await p.evaluate((t) => app.selectTab(t), t);
      await p.waitForTimeout(250);
      await p.screenshot({ path: path.join(OUT, `${tag}-${t}.png`) });
      const wd = await wide(p);
      if (wd.length) fail(`${tag} ${t} : dépasse de l'écran : ${wd.join(', ')}`);
    }
    // films en 1/3 – 2/3 (20 déc. 2026) : à l'horizontale, le texte à gauche, la scène à droite, sans chevauchement
    const pv = await p.evaluate(() => { app.selectTab('demo'); const a = document.querySelector('#pv-side').getBoundingClientRect(), b = document.querySelector('#pv-stage').getBoundingClientRect(); return { side: [a.left, a.right, a.width], stage: [b.left, b.right, b.width], land: innerWidth > innerHeight }; });
    if (pv.land && !(pv.side[1] <= pv.stage[0] + 1 && pv.stage[2] > pv.side[2] * 1.6)) fail(`${tag} films : le texte n'est pas à gauche de la scène en 1/3 – 2/3 : ${JSON.stringify(pv)}`);
    // fiches de la section Sécurité : signaux, puis les fiches de stabilité (schémas à régler)
    await p.evaluate(() => { app.selectTab('theory'); app.openCard('Suivre un seul signaleur'); });
    await p.waitForTimeout(200);
    await p.screenshot({ path: path.join(OUT, `${tag}-signaux.png`) });
    for (const w of ['Respecter la charge nominale', 'Garder le godet bas dans les virages et les pentes', 'Calculer le poids du godet plein']) {
      const ok2 = await p.evaluate((w) => { if (!app.openCard(w)) return false; return !!document.querySelector('#theory .lab-fig'); }, w);
      if (!ok2) fail(`${tag} : fiche de stabilité absente ou sans schéma : ${w}`);
      await p.waitForTimeout(200);
      const wd = await wide(p);
      if (wd.length) fail(`${tag} fiche « ${w} » : dépasse de l'écran : ${wd.join(', ')}`);
    }
    await p.screenshot({ path: path.join(OUT, `${tag}-stabilite.png`) });
    ok(`${tag} : sections affichées`);
    // vue 3D : catalogue ou plein écran ; les panneaux ne se chevauchent pas
    await p.evaluate(() => app.selectTab('discover'));
    await p.waitForTimeout(500);
    for (const i of [0, 4, 10]) {
      await p.evaluate((i) => app.explorer.select(i), i);
      await p.waitForTimeout(400);
      const cat = await p.evaluate(() => document.body.classList.contains('xp-catalog'));
      const ov = await overlaps(p, cat ? ['#xp-right', '#xp-sheet', '#xp-view', '#xp-foot'] : ['#xp-right', '#xp-moves']);
      if (ov.length) fail(`${tag} pièce ${i} : panneaux superposés : ${ov.join(', ')}`);
      if (cat) {
        const inView = await p.evaluate(() => { const m = document.querySelector('#xp-moves').getBoundingClientRect(), v = document.querySelector('#xp-view').getBoundingClientRect(); return m.left >= v.left - 1 && m.right <= v.right + 1 && m.top >= v.top - 1 && m.bottom <= v.bottom + 1; });
        if (!inView) fail(`${tag} : les commandes de mouvement sortent de la vue 3D`);
      }
    }
    await p.screenshot({ path: path.join(OUT, `${tag}-chargeur.png`) });
    // poste de conduite (section 2) : panneau à la place de la vue 3D, dans l'écran
    await p.evaluate(() => app.explorer.openDash(0));
    await p.waitForTimeout(400);
    const dsh = await p.evaluate(() => { const r = document.querySelector('#tab-dash').getBoundingClientRect(); return { vis: !document.querySelector('#tab-dash').hidden && r.width > 200 && r.height > 150, n: document.querySelectorAll('#dash .sym-btn').length }; });
    if (!dsh.vis || dsh.n < 3) fail(`${tag} : poste de conduite mal affiché : ${JSON.stringify(dsh)}`);
    const wdd = await wide(p);
    if (wdd.length) fail(`${tag} poste de conduite : dépasse de l'écran : ${wdd.join(', ')}`);
    await p.screenshot({ path: path.join(OUT, `${tag}-dash.png`) });
    await p.evaluate(() => app.explorer.overview());
    // mouvements : maintenir « Lever » fait monter le bras
    const lift = await p.evaluate(() => {
      const E = app.explorer; E.anim = null; E.pose.lift = 0.1; E.hold = 'up';
      E.animate(0.5); E.hold = null; return E.pose.lift - 0.1;
    });
    if (!(lift > 0.02)) fail(`${tag} : le bouton Lever ne fait pas monter le bras`);
    // quiz des pièces
    await p.evaluate(() => app.explorer.startQuiz());
    await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(OUT, `${tag}-quiz-pieces.png`) });
    await p.evaluate(() => app.explorer.exit('home'));
    // chaque quiz démarre et se termine
    for (const k of ['theory', 'tech', 'signals', 'stab', 'dash', 'review']) {
      const r = await p.evaluate((k) => {
        app.startQuiz(k, 'synth');
        let n = 0;
        while (app.quiz.i < app.quiz.qs.length && n < 40) { document.querySelector('#quiz-body .quiz-a button').click(); document.querySelector('#qz-next').click(); n++; }
        return { n, done: !!document.querySelector('#qz-close'), mode: app.mode };
      }, k);
      if (!r.done || r.n < 3) fail(`${tag} quiz ${k} : ${JSON.stringify(r)}`);
    }
    // Sécurité en quatre groupes : un titre et un court quiz par groupe, 13 fiches
    const grp = await p.evaluate(() => { app.selectTab('theory'); return { h: document.querySelectorAll('#theory .sec-grp-h').length, q: document.querySelectorAll('#theory .sec-grp-quiz').length, t: document.querySelectorAll('#theory .sec-thumb[data-slide]').length }; });
    if (grp.h !== 4 || grp.q !== 4 || grp.t !== 13) fail(`${tag} Sécurité en groupes : ${JSON.stringify(grp)}`);
    for (const g of [1, 2, 3, 4]) {
      const r = await p.evaluate((g) => {
        document.querySelector(`#theory .sec-grp-quiz[data-grp="${g}"]`).click();
        let n = 0;
        while (app.quiz.i < app.quiz.qs.length && n < 10) { document.querySelector('#quiz-body .quiz-a button').click(); document.querySelector('#qz-next').click(); n++; }
        return { n, done: !!document.querySelector('#qz-close'), next: !!document.querySelector('#qz-nextsec') };
      }, g);
      if (!r.done || r.n < 1 || r.n > 4 || r.next) fail(`${tag} court quiz du groupe ${g} : ${JSON.stringify(r)}`);
    }
    await p.evaluate(() => { app.startQuiz('dash', 'dash'); });
    await p.screenshot({ path: path.join(OUT, `${tag}-quiz.png`) });
    // inspection avant usage, dans le simulateur (comme le chariot) : Pourquoi inspecter ? → Tour visuel →
    // Essais au poste → Résultat, puis la conduite commence (inspection faite)
    const shot = (n) => p.screenshot({ path: path.join(OUT, `${tag}-inspection-${n}.png`) });
    await p.evaluate(() => { app.selectTab('drive'); document.querySelector('#ex-free [data-act="drive-start"]').click(); });
    await p.waitForTimeout(300);
    const i0 = await p.evaluate(() => ({ mode: app.mode, steps: document.querySelectorAll('#insp-steps li').length, page: app.insp && app.insp.page }));
    if (i0.mode !== 'inspection' || i0.steps !== 4 || i0.page !== 0) fail(`${tag} : l'inspection ne s'ouvre pas avant la conduite : ${JSON.stringify(i0)}`);
    await shot(1);
    for (const n of [2, 3]) {
      const k = await p.evaluate(() => {
        document.querySelector('#insp-submit').click();
        const cards = [...document.querySelectorAll('#insp-list .ic')];
        cards.forEach((c) => c.querySelector(c.dataset.k === app.insp.defect ? '[data-v="bad"]' : '[data-v="ok"]').click());
        return cards.length;
      });
      if (!k) fail(`${tag} : page ${n} de l'inspection sans carte`);
      await p.waitForTimeout(200);
      await shot(n);
    }
    const res = await p.evaluate(() => { document.querySelector('#insp-submit').click(); return { t: document.querySelector('#insp-list .insp-verdict')?.textContent || '', n: document.querySelectorAll('#insp-list .insp-recap li').length, bad: document.querySelectorAll('#insp-list .insp-recap li.ko').length }; });
    if (!res.t || res.n !== 10 || res.bad) fail(`${tag} : résultat de l'inspection : ${JSON.stringify(res)}`);
    await p.waitForTimeout(200);
    await shot(4);
    const go = await p.evaluate(() => { document.querySelector('#insp-submit').click(); const r = { mode: app.mode, insp: !!(app.drive.preInsp && app.drive.preInsp.done) }; app.drive.exit(); return r; });
    if (go.mode !== 'drive' || !go.insp) fail(`${tag} : après l'inspection, la conduite ne commence pas : ${JSON.stringify(go)}`);
    // réglage : sans inspection, la conduite commence tout de suite
    const skip = await p.evaluate(() => { app.settings.inspection = false; app.openDrive(null); const m = app.mode; app.drive.exit(); app.settings.inspection = true; return m; });
    if (skip !== 'drive') fail(`${tag} : réglage « sans inspection » : mode ${skip}`);
    // page Simulateur (demande 266, comme le chariot) : 4 cartes (démonstration, découverte, défis, conduite libre),
    // défis par niveau avec étoiles ; un défi ouvre sa fiche de départ, puis l'exercice
    const pg = await p.evaluate(() => {
      const keep = localStorage.getItem('chargeur-driveEx');
      localStorage.setItem('chargeur-driveEx', JSON.stringify({ depart: 96, cones: 60 }));
      const wasSt = app.settings.student;
      // mode Classe (demande 276) : aucune étoile ni compte affiché
      app.settings.student = false; document.body.classList.remove('student'); app.selectTab('drive');
      const vis = (el) => !!el && getComputedStyle(el).display !== 'none';
      const clsStars = vis(document.querySelector('#ex-list .defi-stars')) || vis(document.querySelector('#ex-list .lvl-t span'));
      // mode Individuel : étoiles (1 pour un défi fait, sans seuil, demande 275)
      app.settings.student = true; document.body.classList.add('student'); app.selectTab('drive');
      const q = (s) => document.querySelector(s);
      const r = { cards: document.querySelectorAll('#ex-free .choice-card').length, groups: [...document.querySelectorAll('#ex-list .lvl-t')].map((h) => h.firstChild.textContent.trim()),
        defis: document.querySelectorAll('#ex-list .defi-card').length, stars: [...document.querySelectorAll('#ex-list .defi-card')].slice(0, 2).map((c) => c.querySelectorAll('.defi-stars i.on').length),
        count: q('#ex-list .lvl-t span') && q('#ex-list .lvl-t span').textContent, clsStars };
      app.settings.student = wasSt; document.body.classList.toggle('student', !!wasSt); app.selectTab('drive');
      if (keep === null) localStorage.removeItem('chargeur-driveEx'); else localStorage.setItem('chargeur-driveEx', keep);
      app.settings.inspection = false;
      q('#ex-list .defi-card[data-ex="2"]').click();
      r.brief = app.mode; r.title = q('#brief-title').textContent; r.plan = !!q('#brief .ex-plan'); r.demoBtn = !q('#brief-demo').hidden;
      q('#brief-go').click(); r.go = app.mode; r.ex = app.drive.ex && app.drive.ex.id; app.drive.exit();
      q('#ex-free [data-act="mission-demo"]').click(); r.demo = !!app.drive.auto && app.drive.ex && app.drive.ex.id; app.drive.exit();
      app.settings.inspection = true;
      q('#ex-free [data-act="discover-sim"]').click(); r.disc = app.mode === 'drive' && !app.drive.ex && !!app.discovery;
      return r;
    });
    await p.waitForFunction(() => app.drive.tour.on, null, { timeout: 8000 }).catch(() => {});
    // portrait étroit : la conduite attend que l'appareil soit tourné, la visite aussi
    pg.tour = await p.evaluate(() => { const on = !!app.drive.tour.on || (innerWidth <= 800 && innerHeight > innerWidth); app.drive.exit(); return on; });
    if (pg.cards !== 4 || pg.groups.join() !== 'Débutant,Intermédiaire,Avancé' || pg.defis !== 6 || pg.stars.join() !== '3,1' || pg.count !== '★ 4 / 6' || pg.clsStars
      || pg.brief !== 'brief' || pg.title !== 'Charger le camion' || !pg.plan || !pg.demoBtn || pg.go !== 'drive' || pg.ex !== 'truck' || pg.demo !== 'depart' || !pg.disc || !pg.tour) fail(`${tag} : page Simulateur : ${JSON.stringify(pg)}`);
    ok(`${tag} : vue 3D, quiz et inspection avant usage`);
    // conduite libre : le simulateur démarre, le chargeur roule et tourne à gauche, le godet se remplit au tas
    // et se vide dans la benne ; les panneaux du tableau de bord ne se chevauchent pas
    const drv = await p.evaluate(() => {
      app.selectTab('drive'); app.drive.start();
      const D = app.drive, S = D.sim;
      D.portraitPause = false;   // iPad en portrait : l'invitation à tourner l'appareil met la conduite en pause
      let cur = {};
      D.input.get = () => ({ throttle: 0, brake: 0, steer: 0, lift: 0, curl: 0, ...cur });
      const run = (sec, inp, until) => { for (let t = 0; t < sec; t += 1 / 30) { cur = typeof inp === 'function' ? inp() : inp; D.update(1 / 30); if (until && until()) break; } cur = {}; };
      // vers le centre du tas : articulation proportionnelle à l'écart de cap du châssis avant
      const toPile = () => { const [fx, fz] = S.frontPt(1.65, 0); let e = Math.atan2(-(0 - fz), 23 - fx) - S.psi - S.gamma; e = Math.atan2(Math.sin(e), Math.cos(e)); return { throttle: 0.6, steer: Math.max(-1, Math.min(1, (Math.max(-0.69, Math.min(0.69, 1.6 * e)) - S.gamma) * 4)) }; };
      D.action('belt'); D.action('park'); D.action('gear-AV');
      run(2, { lift: -1, curl: -1 }, () => S.curl < 0.03);
      run(1.5, { throttle: 0.8 });
      // cap de la machine = axe moyen des deux châssis (l'arrière suit la trace de l'avant)
      const head0 = S.psi + S.gamma / 2;
      run(1, { throttle: 0.5, steer: 1 });
      const left = S.psi + S.gamma / 2 > head0 + 0.05 && S.frontPt(1.65, 0)[1] < 0;   // essieu avant à gauche
      run(1, { throttle: 0.5, steer: -1 });
      run(30, toPile, () => S.inPile && S.v < 0.05);
      const load = S.load;
      // godet plein (simulé), levé au-dessus de la benne, puis déversé
      D.restart(); S.park = false; S.belt = true; S.load = 3; S.curl = 0.6; S.lift = 1;
      S.psi = -Math.PI / 2; S.x = 9.1; S.z = 10.2 - 1.65; S.joint();
      run(3, { curl: -1, brake: 1 });
      return { left, load, truck: S.delivered.truck, err: S.contact };
    });
    if (!drv.left) fail(`${tag} : conduite : articuler à gauche ne fait pas tourner le chargeur à gauche`);
    if (!(drv.load > 1)) fail(`${tag} : conduite : le godet ne se remplit pas au tas (${drv.load})`);
    if (!(drv.truck > 3)) fail(`${tag} : conduite : le godet ne se vide pas dans la benne (${JSON.stringify(drv)})`);
    await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(OUT, `${tag}-conduite.png`) });
    // (ordinateur : les Commandes sont dans la colonne de gauche, #dr-left ; vérifiées une à une ci-dessous)
    const ovd = await overlaps(p, ['#dr-left', '#dr-top', '#dr-map', ...(touch ? ['#dr-cmd'] : []), '#hud-dash', '#dr-pad .dp-drive', '#dr-pad .dp-tool']);
    if (ovd.length) fail(`${tag} conduite : panneaux superposés : ${ovd.join(', ')}`);
    // panneaux un à un (colonne de gauche comprise), aide à l'approche (ouverte près de la benne) et messages
    const ovd2 = await overlaps(p, ['#dr-goal', '#dr-cmd', '#dr-col', '#dr-top', '#dr-map:not(.apr-cover)', '#dr-apr', '#dr-msgs', ...(touch ? ['#hud-dash', '#dr-pad .dp-drive', '#dr-pad .dp-tool'] : ['#dr-pad'])]);
    if (ovd2.length) fail(`${tag} conduite : panneaux superposés : ${ovd2.join(', ')}`);
    // ordinateur (point C3 du guide de la signature) : deux colonnes de même largeur, min(342 px, 27 %) ; à gauche,
    // « À faire maintenant », les Commandes, puis le Godet et l'Équilibre ; à droite, le plan ; rien hors de l'écran
    if (!touch) {
      const col = await p.evaluate(() => {
        const r = (s) => { const e = document.querySelector(s); if (!e || e.offsetParent === null || e.classList.contains('hidden')) return null; const b = e.getBoundingClientRect(); return { l: b.left, r: b.right, t: b.top, b: b.bottom, w: b.width }; };
        const out = { desk: document.querySelector('#drive').classList.contains('desk'), want: Math.round(Math.min(342, innerWidth * 0.27)), W: innerWidth, H: innerHeight };
        for (const s of ['#dr-left', '#dr-goal', '#dr-cmd', '#dr-col', '#dr-map', '#dr-apr']) out[s] = r(s);
        out.cmdIn = !!document.querySelector('#dr-left > #dr-cmd');
        out.title = document.querySelector('#dr-goal .ptitle .dr-goal-h').textContent;
        return out;
      });
      const errs2 = [];
      if (!col.desk || !col.cmdIn) errs2.push('mise en page d\'ordinateur absente');
      for (const s of ['#dr-left', '#dr-map', '#dr-apr']) if (col[s] && Math.abs(col[s].w - col.want) > 1.5) errs2.push(`${s} : ${Math.round(col[s].w)} px au lieu de ${col.want}`);
      const L = col['#dr-left'], G = col['#dr-goal'], C = col['#dr-cmd'], Q = col['#dr-col'];
      if (!L || !G || !C || !Q || !(G.b <= C.t + 1 && C.b <= Q.t + 1)) errs2.push('ordre de la colonne de gauche');
      for (const s of ['#dr-goal', '#dr-cmd', '#dr-col', '#dr-map', '#dr-apr']) { const b = col[s]; if (b && (b.l < -1 || b.t < -1 || b.r > col.W + 1 || b.b > col.H + 1)) errs2.push(`${s} hors de l'écran`); }
      if (L && col['#dr-map'] && Math.abs((L.l) - (col.W - col['#dr-map'].r)) > 1.5) errs2.push('marges des colonnes inégales');
      if (!/^À faire maintenant/.test(col.title)) errs2.push(`titre « ${col.title} »`);
      if (errs2.length) fail(`${tag} conduite (deux colonnes) : ${errs2.join(' ; ')}`);
    }
    await p.evaluate(() => app.drive.exit());
    ok(`${tag} : conduite libre (direction, remplissage, déversement)`);
    // nouvelle destination (demande 281) : aucun plan « Objectif » (la caméra ne bouge pas) ; à la place, un message
    // avec le pictogramme de la cible, la cible du plan qui pulse plus fort (destCue) et la consigne mise en évidence
    const dst = await p.evaluate(() => {
      app.settings.inspection = false;
      document.querySelector('#ex-list .defi-card[data-ex="2"]').click(); document.querySelector('#brief-go').click();
      const D = app.drive; app.settings.inspection = true;
      if (D.tour && D.tour.on) D.tour.close();
      D.portraitPause = false;
      const ex = D.ex, start = !!D.cams.obj;
      const sigAt = (i) => { for (let k = i; k < ex.steps.length; k++) if (ex.steps[k].dest) { const d = ex.steps[k].dest(D); return `${d.x},${d.z}`; } return null; };
      let i = 0; while (i < ex.steps.length - 1 && sigAt(i) === sigAt(i + 1)) i++;
      D.cams.obj = null; D.step = i; D.destLast = D.destSig(); D.destCue = 0;
      const chk = ex.steps[i].check; ex.steps[i].check = () => true;
      try { D.exercise(); } finally { ex.steps[i].check = chk; }
      const m = document.querySelector('#dr-msgs .dr-msg');
      const r = { start, step: D.step, obj: !!D.cams.obj, msg: m ? m.textContent : '', ico: !!(m && m.querySelector('svg.m-ico')),
        now: document.querySelector('#drive .dr-now').classList.contains('dest-new'), cue: D.destCue > performance.now() };
      return r;
    });
    if (!dst.start || dst.obj || !/^Prochaine destination : /.test(dst.msg) || !dst.ico || !dst.now || !dst.cue) fail(`${tag} : nouvelle destination (demande 281) : ${JSON.stringify(dst)}`);
    await p.evaluate(() => app.drive.exit());
    ok(`${tag} : nouvelle destination sans plan de caméra (message, plan, consigne)`);
    if (errs.length) fail(`${tag} : erreurs JavaScript : ${errs.slice(0, 3).join(' | ')}`);
    await c.close();
  }
  // Mode participant (téléphone à la verticale, comme le chariot) : un seul point de la fiche visible, le dessin au-dessus du texte
  {
    const c = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 });
    const p = await c.newPage();
    await p.goto(URL, { timeout: 180000 }); await p.waitForTimeout(1500);
    const r = await p.evaluate(() => {
      const a = window.app; a.mode = 'menu'; a.showScreen('#menu'); a.selectTab('theory'); a.showSlide('theory', 1);
      const box = document.querySelector('#sec-slide');
      const vis = () => [...box.querySelectorAll('.sec-text [data-pt]')].filter((e) => e.offsetParent !== null).map((e) => +e.dataset.pt);
      const fig = box.querySelector('.th-fig'), txt = box.querySelector('.sec-text');
      const o = { v0: vis(), above: !!fig && fig.getBoundingClientRect().bottom <= txt.getBoundingClientRect().top + 1 };
      a.deckStep('theory', 1); o.v1 = vis(); return o;
    });
    if (r.v0.join() !== '0' || r.v1.join() !== '1' || !r.above) fail(`iPhone à la verticale : mode participant (${JSON.stringify(r)})`); else ok('iPhone à la verticale : mode participant, un point par écran, dessin au-dessus');
    await c.close();
  }
  await b.close();
  if (fails) { console.error(`\n${fails} problème(s). Captures : ${OUT}`); process.exit(1); }
  console.log(`\nTout est conforme. Captures : ${OUT}`);
})();

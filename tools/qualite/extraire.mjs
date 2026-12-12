// Extraction de tous les textes vus ou entendus par le participant (demande 152, docs/qualite/processus.md).
// Sortie JSON : [{ "id": "fichier:clé lisible", "texte": "…" }] ; l'id dit où corriger.
//   node tools/qualite/extraire.mjs > /tmp/textes.json
//   node tools/qualite/extraire.mjs --tout > /tmp/textes.json   (ajoute titres, libellés et choix de réponse courts)
// Par défaut, les titres, mots de vignette et libellés (nominaux par règle, grille B1) sont laissés de côté :
// ils feraient baisser la longueur moyenne des phrases sans être des phrases.
// Sources : src/data.js (importé), puis les chaînes rédigées de src/main.js, src/explore.js, src/sim*.js et
// index.html (lues comme du texte : ces fichiers importent three.js et le DOM).
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import * as D from '../../src/data.js';

const TOUT = process.argv.includes('--tout');
const root = fileURLToPath(new URL('../../', import.meta.url));
const out = [];
const add = (id, texte, titre = false) => {
  if (!texte || (titre && !TOUT)) return;
  out.push({ id, texte: String(texte) });
};

// ------------------------------------------------------------------ src/data.js
D.STEPS.forEach((s) => { add(`data.js:STEPS.${s.tab}.title`, s.title, true); add(`data.js:STEPS.${s.tab}.goal`, s.goal, true); add(`data.js:STEPS.${s.tab}.lead`, s.lead); add(`data.js:STEPS.${s.tab}.voice`, s.voice); });
D.LEVELS.forEach((l) => { add(`data.js:LEVELS.${l.id}.t`, l.t, true); add(`data.js:LEVELS.${l.id}.d`, l.d); add(`data.js:LEVELS.${l.id}.path`, l.path); add(`data.js:LEVELS.${l.id}.start`, l.start, true); });
add('data.js:WELCOME_VOICE', D.WELCOME_VOICE);
for (const [nom, deck] of [['THEORY', D.THEORY], ['TECH', D.TECH]]) {
  deck.forEach((s, i) => {
    add(`data.js:${nom}.${i}.t`, s.t, true); add(`data.js:${nom}.${i}.w`, s.w, true);
    add(`data.js:${nom}.${i}.d`, s.d);
    s.p.forEach((p, k) => add(`data.js:${nom}.${i}.p.${k}`, p));
    add(`data.js:${nom}.${i}.img`, s.img);
  });
}
D.SIGNALS.forEach((g) => { add(`data.js:SIGNALS.${g.id}.t`, g.t, true); add(`data.js:SIGNALS.${g.id}.d`, g.d); });
D.PART_GROUPS.forEach((g, i) => add(`data.js:PART_GROUPS.${i}`, g, true));
D.PARTS.forEach((p) => { add(`data.js:PARTS.${p.id}.n`, p.n, true); add(`data.js:PARTS.${p.id}.d`, p.d); add(`data.js:PARTS.${p.id}.r`, p.r); });
D.DASH_GROUPS.forEach((g, i) => add(`data.js:DASH_GROUPS.${i}`, g, true));
D.SYMBOLS.forEach((s) => { add(`data.js:SYMBOLS.${s.id}.n`, s.n, true); add(`data.js:SYMBOLS.${s.id}.d`, s.d); add(`data.js:SYMBOLS.${s.id}.act`, s.act); });
add('data.js:STAB_NOTES.side', D.STAB_NOTES.side); add('data.js:STAB_NOTES.rear', D.STAB_NOTES.rear);
D.TOOL_RATIO.forEach((t) => { add(`data.js:TOOL_RATIO.${t.id}.n`, t.n, true); add(`data.js:TOOL_RATIO.${t.id}.d`, t.d); });
D.STAB_TEXT.forEach((b, i) => { add(`data.js:STAB_TEXT.${i}.t`, b.t, true); add(`data.js:STAB_TEXT.${i}.d`, b.d); });
D.WEIGHT_TEXT.forEach((t, i) => add(`data.js:WEIGHT_TEXT.${i}`, t));
add('data.js:STAB_VOICE', D.STAB_VOICE);
D.QUIZ.forEach((q, i) => {
  const k = `data.js:QUIZ.${i}(${q.s})`;
  add(`${k}.q`, q.q);
  q.a.forEach((a, j) => add(`${k}.a.${j}`, a, a.split(/\s+/).length < 4));
  add(`${k}.e`, q.e);
});
add('data.js:QUIZ_INVITE', D.QUIZ_INVITE);
D.GOLDEN_RULES.forEach((g, i) => add(`data.js:GOLDEN_RULES.${i}`, g.r));
D.READY.forEach((r, i) => add(`data.js:READY.${i}`, r.s));
D.NEXT_PATH.forEach((n, i) => { add(`data.js:NEXT_PATH.${i}.t`, n.t, true); add(`data.js:NEXT_PATH.${i}.d`, n.d); });
D.INSPECTION_CATS.forEach((c) => { add(`data.js:INSPECTION_CATS.${c.k}.t`, c.t, true); add(`data.js:INSPECTION_CATS.${c.k}.lead`, c.lead); });
D.INSPECTION.forEach((p) => { add(`data.js:INSPECTION.${p.k}.t`, p.t, true); add(`data.js:INSPECTION.${p.k}.ok`, p.ok); add(`data.js:INSPECTION.${p.k}.bad`, p.bad); });
D.DRIVE_RULES.forEach((r, i) => add(`data.js:DRIVE_RULES.${i}`, r));
D.DRIVE_KEYS.forEach((k, i) => add(`data.js:DRIVE_KEYS.${i}`, k[2], true));
D.DRIVE_TOUCH.forEach((k, i) => add(`data.js:DRIVE_TOUCH.${i}`, k[1], k[1].split(/\s+/).length < 6));
D.DRIVE_MISSIONS.forEach((m) => { add(`data.js:DRIVE_MISSIONS.${m.id}.t`, m.t, true); add(`data.js:DRIVE_MISSIONS.${m.id}.d`, m.d); add(`data.js:DRIVE_MISSIONS.${m.id}.ok`, m.ok, true); });

// ------------------------------------------------------------------ chaînes rédigées des autres fichiers
// Une chaîne est retenue si elle ressemble à une phrase française (majuscule, au moins 4 mots, une minuscule
// accentuée ou un mot courant). Les commentaires, sélecteurs, classes et balises sont retirés avant.
const PHRASE = /^[«A-ZÀ-ÖØ-Þ✔⚠✖…][^<>{}=;]*$/;
const FR = /\b(le|la|les|un|une|des|du|de|vous|votre|est|sont|au|aux|et|pour|avec|dans)\b/i;
// libellé : court et sans ponctuation finale (titre, bouton, infobulle, étiquette de schéma)
const libelle = (t) => t.split(' ').length < 7 && !/[.!?:]$/.test(t.trim());
const sansCommentaires = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:'"`\\])\/\/[^\n]*/g, '$1');
const deJeton = (s) => s.replace(/\$\{[^}]*\}/g, '…');
function chaines(fichier) {
  const src = sansCommentaires(readFileSync(root + fichier, 'utf8'));   // les commentaires de ligne gardent leur saut de ligne
  const res = [];
  const re = /(['"`])((?:\\.|(?!\1)[^\\\n])*)\1/g;
  let m;
  while ((m = re.exec(src))) {
    const brut = m[2].replace(/\\'/g, "'").replace(/\\"/g, '"');
    // morceaux de texte entre balises HTML (chaînes de gabarit)
    // morceaux = éléments de bloc ; les balises en ligne (b, em, span…) sont retirées sans couper la phrase
    const morceaux = brut.includes('<') ? deJeton(brut).split(/<\/?(?:div|p|li|ul|ol|h\d|figure|figcaption|aside|button|label|select|option|table|tr|td|th|svg|br)\b[^>]*>/) : [brut];
    for (const mc of morceaux) {
      const t = deJeton(mc).replace(/<[^>]*>/g, '').replace(/\{[A-Za-z]+\}/g, '').replace(/\\n/g, ' ').replace(/\s+/g, ' ').replace(/\s+([.,])/g, '$1').trim();
      if (t.split(' ').length < 4 || !PHRASE.test(t) || !FR.test(t)) continue;
      const ligne = src.slice(0, m.index).split('\n').length;
      // clé lisible : id du message (say('id', …)) ou clé d'objet (id: 'x' … text: '…'), sinon le numéro de ligne
      const avant = src.slice(Math.max(0, m.index - 160), m.index);
      const say = avant.match(/say\(\s*'([^']+)'[^()]*$/);
      const cle = avant.match(/(?:id|k)\s*:\s*'([^']+)'[^\n]*$/) || avant.match(/\b([a-zA-Z_-]+)\s*:\s*\[?\s*$/);
      res.push({ id: `${fichier.replace('src/', '')}:${say ? 'say.' + say[1] : cle ? cle[1] + '@' + ligne : 'l' + ligne}`, texte: t });
    }
  }
  return res;
}
for (const f of ['src/explore.js', 'src/main.js', 'src/sim.js', 'src/sim-physics.js', 'src/sim-exercises.js', 'src/sim-guide.js', 'src/sim-balance-view.js', 'src/illustrations.js', 'src/phone-ui.js']) {
  for (const x of chaines(f)) add(x.id, x.texte, libelle(x.texte));
}

// ------------------------------------------------------------------ index.html (texte visible)
{
  let s = readFileSync(root + 'index.html', 'utf8');
  const vide = (x) => x.replace(/[^\n]/g, '');   // garde les numéros de ligne
  s = s.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<svg[\s\S]*?<\/svg>|<!--[\s\S]*?-->/g, vide);
  const ent = (t) => t.replace(/&nbsp;|&#160;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&rsquo;/g, '’');
  // un bloc = un élément de texte (p, li, td, h*, label, span de légende…)
  // éléments feuilles seulement (pas de div : ils contiennent d'autres blocs)
  const re = /<(p|li|td|th|h[1-6]|label|figcaption|summary|option|button|dt|dd)\b[^>]*>((?:(?!<(?:p|li|td|div|ul|ol|table|h[1-6])\b)[\s\S])*?)<\/\1>/g;
  let m;
  const vus = new Set();
  while ((m = re.exec(s))) {
    const t = ent(m[2].replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').replace(/\s+([.,])/g, '$1').trim();
    if (t.split(' ').length < 4 || vus.has(t)) continue;
    vus.add(t);
    const ligne = s.slice(0, m.index).split('\n').length;
    const idm = m[0].match(/\bid="([^"]+)"/);
    add(`index.html:${idm ? '#' + idm[1] : 'l' + ligne}`, t, libelle(t));
  }
}

// doublons exacts (même texte à deux endroits) : gardés une fois
const seen = new Set();
const final = out.filter((x) => { const k = x.texte; if (seen.has(k)) return false; seen.add(k); return true; });
process.stdout.write(JSON.stringify(final, null, 1));

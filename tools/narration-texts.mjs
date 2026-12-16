// Liste des phrases dites par la narration, avec leur clé d'enregistrement (assets/voix/<clé>.mp3).
// Sortie JSON : [{ key, text }]. Lu par tools/gen-voices.py (voir .github/workflows/narration.yml).
// Doit suivre les appels à speakPage() de src/main.js et src/explore.js.
import { STEPS, WELCOME_VOICE, WELCOME_CHOICES, WELCOME_CHOICES_CLASSE, slideVoiceParts, SIGNALS, QUIZ_INVITE, GOLDEN_RULES, PARTS, SYMBOLS, symVoice, SAFETY, DASH_VOICE, SLIDE_NEXT, VOICE_ESSAI } from '../src/data.js';
import { partVoice, touchVoice } from '../src/explore.js';
import { clean, forVoice, voiceKey } from '../src/voice-text.js';
import { filmTexts } from '../src/films.js';
import { tourTexts } from '../src/tour.js';
import { pilotTexts } from '../src/pilote.js';

const texts = [
  WELCOME_VOICE,
  WELCOME_CHOICES,
  WELCOME_CHOICES_CLASSE,
  ...STEPS.map((s) => s.voice),
  // section 1 : fiches de sécurité, de stabilité et des techniques de travail (main.js, slideVoice)
  ...SAFETY.flatMap(slideVoiceParts),
  ...SIGNALS.map((g) => `${g.t}. ${g.d}`),
  QUIZ_INVITE,
  VOICE_ESSAI,   // Réglages : essai du choix de la voix
  SLIDE_NEXT,   // fin de fiche : « Pour continuer, appuyez sur la flèche de droite, sous la fiche. »
  ...GOLDEN_RULES.map((g) => g.v),
  ...PARTS.map(partVoice),
  ...PARTS.filter((p) => p.s && p.id !== 'chargeur').map(touchVoice),
  // section 2 : poste de conduite (explore.js, openDash) et symboles
  DASH_VOICE,
  ...SYMBOLS.map(symVoice),
  // section 3 : films de la prévention (prevention.js)
  ...filmTexts(),
  // conduite : visite guidée de l'écran (tour.js) et démonstration des exercices (pilote.js)
  ...tourTexts(),
  ...pilotTexts(),
].filter(Boolean);

const seen = new Map();
for (const t of texts) {
  const key = voiceKey(t);
  if (!seen.has(key)) seen.set(key, { key, text: forVoice(clean(t)) });
}
process.stdout.write(JSON.stringify([...seen.values()], null, 1));

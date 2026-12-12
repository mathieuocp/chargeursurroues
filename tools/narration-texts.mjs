// Liste des phrases dites par la narration, avec leur clé d'enregistrement (assets/voix/<clé>.mp3).
// Sortie JSON : [{ key, text }]. Lu par tools/gen-voices.py (voir .github/workflows/narration.yml).
// Doit suivre les appels à speakPage() de src/main.js et src/explore.js.
import { STEPS, WELCOME_VOICE, WELCOME_CHOICES, THEORY, TECH, slideVoiceParts, SIGNALS, QUIZ_INVITE, GOLDEN_RULES, PARTS, SYMBOLS, symVoice, STAB_VOICE, STAB_TEXT, STAB_NOTES, WEIGHT_TEXT, SLIDE_NEXT } from '../src/data.js';
import { partVoice } from '../src/explore.js';
import { clean, forVoice, voiceKey } from '../src/voice-text.js';

const texts = [
  WELCOME_VOICE,
  WELCOME_CHOICES,
  ...STEPS.map((s) => (s.tab === 'stab' ? `${s.voice} ${STAB_VOICE}` : s.voice)),
  ...THEORY.flatMap(slideVoiceParts),
  ...TECH.flatMap(slideVoiceParts),
  ...SIGNALS.map((g) => `${g.t}. ${g.d}`),
  QUIZ_INVITE,
  SLIDE_NEXT,   // fin de fiche : « Appuyez sur Suivant pour continuer. »
  ...GOLDEN_RULES.map((g) => g.v),
  ...PARTS.map(partVoice),
  ...SYMBOLS.map(symVoice),
  // section 4 : vignettes (main.js, buildStab)
  ...STAB_TEXT.map((b) => `${b.t}. ${b.d}`), STAB_NOTES.side, STAB_NOTES.rear, ...WEIGHT_TEXT,
].filter(Boolean);

const seen = new Map();
for (const t of texts) {
  const key = voiceKey(t);
  if (!seen.has(key)) seen.set(key, { key, text: forVoice(clean(t)) });
}
process.stdout.write(JSON.stringify([...seen.values()], null, 1));

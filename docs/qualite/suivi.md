# Suivi de la qualité des textes — formation chargeur sur roues

Demande 152 du propriétaire. Processus : `docs/qualite/processus.md` ; grille : `docs/qualite/grille.md`.

## Reprise

**Pour reprendre : lire ce fichier en entier, puis reprendre au lot marqué ▶** (sans refaire les lots cochés).
Avant : relire `CLAUDE.md` (dépôt), `processus.md`, `grille.md`, et la section « Écriture des textes » du `CLAUDE.md`
du chariot (`/home/user/chariotelevateur/CLAUDE.md`).

Mesure :

```
node tools/qualite/extraire.mjs > /tmp/textes.json          # textes rédigés (sans titres ni libellés)
node tools/qualite/extraire.mjs --tout > /tmp/textes-tout.json   # avec titres, libellés, choix courts
python3 tools/qualite/analyse.py /tmp/textes.json [--details]
```

Après chaque lot : `npm run build`, `node tools/narration-texts.mjs > /dev/null`, mesure A, mise à jour de ce fichier,
commit, `git -c push.negotiate=true push -u origin claude/qualite-textes`. Branche : `claude/qualite-textes`
(pas de pull request, pas de fusion : la direction s'en charge).

## Lots

| Lot | Section | Fichiers et clés | État |
|---|---|---|---|
| 1 | Accueil, parcours, interface | `data.js` : STEPS (lead, voice), LEVELS, WELCOME_VOICE, QUIZ_INVITE ; `index.html` (accueil, mode, guide de séance, narration, rotation) ; `main.js` (infobulles, niveau, confirmations) ; `phone-ui.js` | réécrit |
| 2 | 1. Sécurité | `data.js` : THEORY (d, p, img), QUIZ s:'theory' | ▶ en cours |
| 3 | 2. Le chargeur | `data.js` : PARTS (d, r), QUIZ s:'discover' ; `explore.js` : INTRO ; `index.html` #xp-* | à faire |
| 4 | 3. Techniques de travail | `data.js` : TECH, SIGNALS, QUIZ s:'tech' | à faire |
| 5 | 4. Stabilité et charge | `data.js` : STAB_NOTES, TOOL_RATIO.d, STAB_TEXT, WEIGHT_TEXT, STAB_VOICE, QUIZ s:'stab' ; `main.js` buildStab, weightHTML ; `illustrations.js` (étiquettes) | à faire |
| 6 | 5. Poste de conduite | `data.js` : SYMBOLS (d, act), QUIZ s:'dash' ; `main.js` buildDash | à faire |
| 7 | 6. Révision | `data.js` : GOLDEN_RULES, READY, NEXT_PATH ; `index.html` #ready-list, quiz de révision | à faire |
| 8 | Inspection avant usage | `data.js` : INSPECTION_CATS, INSPECTION ; `main.js` renderInspection, inspResultHtml | à faire |
| 9 | Conduite libre (simulateur) | `data.js` : DRIVE_RULES, DRIVE_TOUCH, DRIVE_MISSIONS ; `sim.js` (say, bilan, over) ; `sim-physics.js` (HIT_MSG, say) ; `sim-exercises.js` ; `main.js` buildDrive ; `index.html` aide de la conduite | à faire |

États : `à faire` → `▶ en cours` → `réécrit` → `critiqué (note)` → `corrigé` → `validé`.

## Notes

| Tour | Date | Textes | Phrases | Moyenne (mots) | A1 | A2 | A3 | A4 | A5 | A /40 | B /60 | Total |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Départ | 2026-12-12 | 831 | 1305 | 8,9 | 7,7 | 7,1 | 5,4 | 3,9 | 5,7 | **29,9** | — | — |

| Lot 1 | 2026-12-12 | 831 | 1303 | 8,9 | 7,9 | 7,2 | 5,5 | 3,9 | 5,8 | 30,3 | — | — |

(Avec `--tout`, départ : 1066 textes, moyenne 8,2 mots, A = 29,2.)

## Décisions

- **Extraction** : par défaut, les titres, mots de vignette, libellés de bouton et choix de réponse de moins de 4 mots
  sont exclus de la mesure (nominaux par règle, grille B1). `--tout` les ajoute. Les doublons exacts sont comptés une fois.
- **Signalements gardés (faux positifs de `analyse.py`)** : « point mort » (position du sélecteur de marche, terme du métier,
  repéré comme « mort ») ; « terrain accidenté » (repéré comme « accident ») ; « flottement », « échappement »,
  « avertissement », « roulement » (noms, pas des adverbes) ; « AVERTISSEMENT » (mot-indicateur ISO 3864-2).

- **Présentation des sections** : les « Objectif : … » deviennent des phrases au futur (« Vous apprendrez à… »),
  comme le veut la compétence `redaction-formation-fr` pour présenter une section.
- **« formateur » et « participant »** (consigne du propriétaire, CLAUDE.md du chariot) : « Outils de l'animateur »
  devient « Outils du formateur » ; « l'élève » devient « le participant » (index.html, main.js, phone-ui.js).
  Le mot « Individuel » du badge de mode reste : `phone-ui.js` le lit (`/Individuel/`).
- **Typographie** : `src/typo.js` ajoute déjà l'espace insécable avant « : » et dans « » à l'affichage ;
  `analyse.py` (version du 12 décembre, corrigée par la direction) ne signale aucune faute.
- **Terminologie** (direction) : « chargeur sur roues » reste, même si le GDT donne « chargeuse ». « Opérateur » reste
  le terme du dépôt (liste des termes en tête de `src/data.js`) ; voir les points ouverts.

## Points ouverts pour le propriétaire

1. **Nom de la machine** : le GDT (fiche 1199824) privilégie « chargeuse » ; la formation dit « chargeur sur roues ».
   Gardé tel quel (décision de la direction) ; à trancher par le propriétaire.
2. **« Opérateur »** : le GDT déconseille « opérateur de chariot élévateur » (calque) ; pour le chargeur, la formation dit
   « l'opérateur ». Gardé (terme du dépôt, utilisé partout) ; « conducteur » ou « la personne aux commandes » possibles.

# Suivi de la qualité des textes — formation chargeur sur roues

Demande 152 du propriétaire. **Cible (demande 154) : 90 / 100, aucun critère du jury sous 8 / 10.** Processus : `docs/qualite/processus.md` ; grille : `docs/qualite/grille.md`.

## Reprise

**Pour reprendre : lire ce fichier en entier, puis reprendre au lot marqué ▶** (sans refaire les lots cochés).

**État au 12 décembre : les 9 lots sont réécrits (premier passage). Prochaine étape : critique du jury (partie B), puis corrections.**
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
| 2 | 1. Sécurité | `data.js` : THEORY (d, p, img), QUIZ s:'theory' | réécrit |
| 3 | 2. Le chargeur | `data.js` : PARTS (d, r), QUIZ s:'discover' ; `explore.js` : INTRO ; `index.html` #xp-* | réécrit |
| 4 | 3. Techniques de travail | `data.js` : TECH, SIGNALS, QUIZ s:'tech' | réécrit |
| 5 | 4. Stabilité et charge | `data.js` : STAB_NOTES, TOOL_RATIO.d, STAB_TEXT, WEIGHT_TEXT, STAB_VOICE, QUIZ s:'stab' ; `main.js` buildStab, weightHTML ; `illustrations.js` (étiquettes) | réécrit |
| 6 | 5. Poste de conduite | `data.js` : SYMBOLS (d, act), QUIZ s:'dash' ; `main.js` buildDash | réécrit |
| 7 | 6. Révision | `data.js` : GOLDEN_RULES, READY, NEXT_PATH ; `index.html` #ready-list, quiz de révision | réécrit |
| 8 | Inspection avant usage | `data.js` : INSPECTION_CATS, INSPECTION ; `main.js` renderInspection, inspResultHtml | réécrit |
| 9 | Conduite libre (simulateur) | `data.js` : DRIVE_RULES, DRIVE_TOUCH, DRIVE_MISSIONS ; `sim.js` (say, bilan, over) ; `sim-physics.js` (HIT_MSG, say) ; `sim-exercises.js` ; `main.js` buildDrive ; `index.html` aide de la conduite | réécrit |

États : `à faire` → `▶ en cours` → `réécrit` → `critiqué (note)` → `corrigé` → `validé`.

## Notes

| Tour | Date | Textes | Phrases | Moyenne (mots) | A1 | A2 | A3 | A4 | A5 | A /40 | B /60 | Total |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Départ | 2026-12-12 | 831 | 1305 | 8,9 | 7,7 | 7,1 | 5,4 | 3,9 | 5,7 | **29,9** | — | — |
| Lot 1 | 2026-12-12 | 831 | 1303 | 8,9 | 7,9 | 7,2 | 5,5 | 3,9 | 5,8 | 30,3 | — | — |
| Lot 2 | 2026-12-12 | 831 | 1285 | 9,2 | 8,0 | 7,3 | 5,3 | 4,9 | 6,2 | 31,6 | — | — |
| Lot 3 | 2026-12-12 | 831 | 1282 | 9,3 | 8,0 | 7,3 | 5,3 | 5,4 | 6,4 | 32,3 | — | — |
| Lot 4 | 2026-12-12 | 831 | 1262 | 9,5 | 8,0 | 7,2 | 5,1 | 5,4 | 6,6 | 32,3 | — | — |
| Lot 5 | 2026-12-12 | 831 | 1263 | 9,6 | 8,0 | 7,1 | 5,2 | 5,4 | 6,7 | 32,4 | — | — |
| Lot 6 | 2026-12-12 | 831 | 1245 | 9,8 | 8,0 | 7,1 | 5,1 | 5,4 | 6,8 | 32,4 | — | — |
| Lot 7 | 2026-12-12 | 831 | 1245 | 9,8 | 8,0 | 7,1 | 5,1 | 5,4 | 6,8 | 32,5 | — | — |
| Lot 8 | 2026-12-12 | 831 | 1244 | 9,8 | 8,0 | 7,1 | 4,8 | 5,5 | 6,9 | 32,4 | — | — |
| Lot 9 | 2026-12-12 | 831 | 1234 | 10,0 | 8,0 | 7,1 | 4,5 | 6,1 | 7,1 | 32,8 | — | — |
| Critique initiale (direction, avant réécriture) | 2026-12-12 | | | | | | | | | 28,5 | 34 (B1 6, B2 6, B3 4, B4 6, B5 6, B6 6) | **62,5** |

(Avec `--tout`, départ : 1066 textes, moyenne 8,2 mots, A = 29,2.)

## Décisions

- **Extraction** : par défaut, les titres, mots de vignette, libellés de bouton et choix de réponse de moins de 4 mots
  sont exclus de la mesure (nominaux par règle, grille B1). `--tout` les ajoute. Les doublons exacts sont comptés une fois.
- **Signalements gardés (faux positifs de `analyse.py`)** : « point mort » (position du sélecteur de marche, terme du métier,
  repéré comme « mort ») ; « terrain accidenté » (repéré comme « accident ») ; « flottement », « échappement »,
  « avertissement », « roulement » (noms, pas des adverbes) ; « AVERTISSEMENT » (mot-indicateur ISO 3864-2).
  Passifs d'état gardés dans les légendes d'image (« le frein est serré », « la clé est retirée ») : ils décrivent
  ce que l'image montre ; « est sous tension », « est le côté lourd » sont des attributs, pas des passifs.
- **Présentation des sections** : les « Objectif : … » deviennent des phrases au futur (« Vous apprendrez à… »),
  comme le veut la compétence `redaction-formation-fr` pour présenter une section.
- **« formateur » et « participant »** (consigne du propriétaire, CLAUDE.md du chariot) : « Outils de l'animateur »
  devient « Outils du formateur » ; « l'élève » devient « le participant » (index.html, main.js, phone-ui.js).
  Le mot « Individuel » du badge de mode reste : `phone-ui.js` le lit (`/Individuel/`).
- **Typographie** : `src/typo.js` ajoute déjà l'espace insécable avant « : » et dans « » à l'affichage ;
  `analyse.py` (version du 12 décembre, corrigée par la direction) ne signale aucune faute.
- **Terminologie** (direction) : « chargeur sur roues » reste, même si le GDT donne « chargeuse ». « Opérateur » reste
  le terme du dépôt (liste des termes en tête de `src/data.js`) ; voir les points ouverts.

- **Mots-indicateurs** (lot 2, critique n° 3) : les définitions « cause la mort ou une blessure grave » (ANSI Z535.4)
  deviennent une gradation : « niveau de risque le plus élevé », « risque élevé », « risque de blessure légère ou modérée »,
  « dommage à la machine seulement ». L'ordre et la couleur des niveaux ne changent pas. Voir point ouvert 3.
- **« Opérateur » → « la personne aux commandes » ou « vous »** (arbitrage de la direction : calque selon l'OQLF ;
  écriture épicène). « Manuel de l'opérateur » reste : c'est le nom que les fabricants donnent au document.
- **ROPS et FOPS** : présentés comme « la structure ROPS de la cabine » avec ce qu'elle protège ; `forVoice` garde
  ROPS et FOPS en majuscules (épelés) au lieu de les lire comme des mots.
- **Lignes électriques** (critique n° 14) : une phrase par seuil, « volts » écrit en toutes lettres dans le texte lu.
- **Titres de vignettes** : le titre nomme le geste quand il nommait le risque (« Démarrer assis, ceinture bouclée »,
  « Rester attaché dans la cabine », « Pentes : côté lourd en haut ») ; les titres de thème neutres restent.

- **« Pièces essentielles » → « pièces principales »** (lot 3) : « essentiel » est un mot d'emphase (filtre style IA) ;
  ici c'est le nom d'une catégorie (★), donc remplacé partout (data.js, explore.js, main.js).
- **Angles et volumes dits** : « 40 degrés », « 3,1 mètres cubes » écrits en toutes lettres dans les textes lus
  (`forVoice` ne convertit ni ° ni m³).

- **Camion placé « de côté »** (critique B6) : « Demandez au chauffeur de placer le camion de côté par rapport au tas. »
- **Signaux** (critique B1) : chaque description a un sujet visible (« Le signaleur tend les deux bras… »).
- **Étiquette de l'image du camion** (`illustrations.js`) : « Jamais au-dessus de la cabine » reste, car elle
  accompagne le symbole ✗ du mauvais exemple dessiné ; le texte de la vignette donne le geste positif.

- **Lot 9 (conduite)** : messages du simulateur en phrases complètes à sujet visible (« Le chargeur touche le camion. »,
  « Le godet est levé pendant le déplacement. ») ; « Bon travail » retiré des messages (gabarit « message neutre ») ;
  « Le chargeur a heurté un piéton » devient « a touché » ; la fin de partie sans ceinture ne parle plus d'éjection.
  Les identifiants des messages (`say('id', …)`) et les jetons `{B}`, `{P}`… ne changent pas.
- **Passifs signalés restants (≈ 85)** : presque tous des attributs d'état (« le frein est serré », « le godet est
  chargé », « le sol est sous tension », constats de l'inspection). Gardés : ce sont des descriptions de ce qu'on voit.
  Vrais passifs corrigés quand c'était possible. A3 reste donc vers 4,5 / 8 ; le jury jugera sur B1.
- **« mort » restant (14)** : « point mort » (position du sélecteur, terme du métier) et « angles morts ».
- **Unités à l'écran** (km/h, t/m³, kg) : gardées dans les textes affichés seulement (consigne du chariot :
  « À l'écran, les unités restent abrégées ») ; `forVoice` les dit en toutes lettres.

## Critique initiale du 12 décembre : les 15 défauts

Source : `/home/user/chariotelevateur/docs/qualite/critiques/2026-12-12-initiale.md`, section 3.

| N° | Défaut | Traitement |
|---|---|---|
| 1 | « Une personne dans l'articulation centrale est écrasée. » | Traité (lot 2) : l'espace se ferme ; « restez hors de l'espace entre les châssis ». |
| 2 | « peut avancer et écraser une personne » | Traité (lot 2) : « peut avancer vers une personne » ; « Démarrez seulement assis ». |
| 3 | Mots-indicateurs lus mot pour mot (mort, blessure grave) | Traité (lot 2) : gradation des niveaux de risque. Point ouvert 3. |
| 4 | « Les chutes… sont fréquentes. » | Traité (lot 2) : « Une chute peut arriver quand vous montez… ». |
| 5 | « Ne sautez jamais. » en série | Traité (lot 2) : « Descendez marche par marche jusqu'au sol. » |
| 6 | Godet au-dessus de la cabine du camion : interdit sans geste | Traité (lot 4) : « Passez le godet à côté de la cabine du camion et loin des personnes. » |
| 7 | Titre « Pentes et renversement » | Traité (lot 2) : « Pentes : côté lourd en haut ». |
| 8 | « Amortit les mouvements… » (sans sujet) | Traité (lot 6) : « La suspension de confort amortit les mouvements du bras… » ; interrupteurs : « Cet interrupteur commande… ». |
| 9 | « Masse de fonte à l'arrière. » | Traité (lot 3) : « Le contrepoids est une masse de fonte à l'arrière. » ; toutes les fiches de pièces suivent le gabarit « Le/La [pièce] [verbe]… ». |
| 10 | « Cabine rops et fops » (sigles lus comme des mots) | Traité (lot 2) : titre « Rester attaché dans la cabine », « la structure ROPS », `forVoice` épelle. Fiche de pièce (lot 3) : « La cabine protège… : c'est la structure ROPS. » |
| 11 | « 3,1 m³ », « × » lus | Traité (lot 5) : « mètres cubes » dans les textes lus ; « multipliez le volume du godet par la densité du matériau ». Le × reste dans les calculs affichés (non lus). |
| 12 | « démarrage (II) » et parenthèses lues | Traité (lot 6) : « La clé de contact a trois positions : arrêt, contact et démarrage. » ; sélecteur : lettres F, N, R dites dans une phrase à part. |
| 13 | Parenthèse lue (position de flottement) | Traité (lot 4) : « Si la machine en a une, utilisez la position de flottement. » (phrase à part). |
| 14 | Quatre seuils de tension dans une phrase | Traité (lot 2) : une phrase par seuil. |
| 15 | « la machine perd le contrôle » | Traité (lot 4) : « la machine devient difficile à maîtriser » ; « un godet mal rempli demande plus de voyages ». |

## Points ouverts pour le propriétaire

1. **Nom de la machine** : le GDT (fiche 1199824) privilégie « chargeuse » ; la formation dit « chargeur sur roues ».
   Gardé tel quel (décision de la direction) ; à trancher par le propriétaire.
2. **« Opérateur »** : le GDT déconseille « opérateur de chariot élévateur » (calque) ; pour le chargeur, la formation dit
   « l'opérateur ». Arbitrage de la direction : remplacé par « vous » ou « la personne aux commandes ». « Manuel de
   l'opérateur » reste (nom du document chez les fabricants) : à confirmer.
3. **Mots-indicateurs** : la norme ANSI Z535.4 définit DANGER et AVERTISSEMENT par « la mort ou une blessure grave ».
   Le texte donne maintenant une gradation sans ces mots. Si le formateur veut la définition exacte de la norme
   (examen, référence), la remettre dans cette seule fiche.

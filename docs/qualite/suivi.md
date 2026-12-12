# Suivi de la qualité des textes — formation chargeur sur roues

Demande 152 du propriétaire. **Cible (demande 154) : 90 / 100, aucun critère du jury sous 8 / 10.** Processus : `docs/qualite/processus.md` ; grille : `docs/qualite/grille.md`.

## Reprise

**Pour reprendre : lire ce fichier en entier, puis reprendre au lot marqué ▶** (sans refaire les lots cochés).

**État : tour 1 critiqué (81,2). Corrections du tour 1 en cours : voir la section « Tour 1 — corrections » en fin de fichier.**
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

## Tour 1 — corrections (critique du 12 décembre : 81,2 / 100, refusé)

Source : `docs/qualite/critiques/tour-1.md` (B4 = 7, B5 = 7 ; barrières 1 et 4 non levées ; 69 corrections).
Fichiers communs recopiés du chariot (version à jour) : `grille.md`, `decisions.md` (D1 à D16), `references-oqlf.md`,
`tools/qualite/analyse.py` (D15 : passif compté à moitié). Mesure A avec ce barème, avant corrections : **35,9 / 40**.

**Reprise : reprendre au premier point marqué « à faire ».**

### Barrières

| Point | Objet | État |
|---|---|---|
| Barrière 1 | Mots-indicateurs DANGER / AVERTISSEMENT (THEORY.1.p.0, p.1, QUIZ.2.e, QUIZ.3.a.2/a.3) : critère ANSI Z535 rétabli | fait : critère ANSI Z535.4 rétabli. DANGER : « si personne n'évite la situation, une blessure grave arrive à coup sûr » ; AVERTISSEMENT : « … peut arriver ». « Blessure grave » gardé (terme de la norme ; la norme dit « la mort ou une blessure grave » : « la mort » est omis selon la règle « doux et positif », le critère qui distingue les deux mots — certain / possible — est exact). QUIZ.2.e idem ; QUIZ.3.a.2/a.3 : « Un risque possible / certain de blessure sérieuse » (distracteurs du critique, ils ne définissent pas la norme). Coût : 2 signalements A4 justifiés. |
| Barrière 4a | D8 « pièces clés » (10 endroits) | fait : « pièces clés » (data.js 2, explore.js 7, main.js 1, commentaires 2) |
| Barrière 4b | D2 guide de séance à l'impératif (index.html l194–l200) | fait : six lignes à l'impératif, l199 reconstruite |
| Barrière 4c | D3 « Un opérateur d'expérience » | fait : « Une personne d'expérience, à votre choix » |
| Barrière 4d | Touches R, F, T, G nommées dans une phrase (index.html l361) | fait : gardé, au format « les touches R, F, T et G » (décision du propriétaire, demande 70 du chariot : la voix nomme la touche ; arbitrage de la direction). Le CLAUDE.md du dépôt dit encore « Pas de noms de touches dans une phrase » : point ouvert 4. |

### Corrections P1 à P3

| N° | id | État |
|---|---|---|
| 1 | D8 « pièces clés » | fait (voir barrière 4a) |
| 2 | THEORY.1.p.0 | fait (barrière 1) |
| 3 | THEORY.1.p.1 | fait (barrière 1) |
| 4 | QUIZ.2.e | fait (barrière 1) |
| 5 | QUIZ.3.a.2/a.3 | fait (barrière 1) |
| 6 | Guide de séance à l'impératif | fait (barrière 4b) |
| 7 | index.html l199 | fait (barrière 4b) |
| 8 | QUIZ.1.a.3 | fait, « Une personne d'expérience » (consigne de la direction) plutôt que « Un conducteur » |
| 9 | 19 titres de vignettes | fait : 19 titres au bon geste ; adaptés : « Rester hors de l'articulation », « Rester loin des lignes électriques ». Aucun cas suivi d'une question (D13 sans objet) |
| 10 | THEORY.3.p.2 | fait |
| 11 | THEORY.5.p.1, PARTS.cabine.d | fait (THEORY.5.p.1 et PARTS.cabine.d) |
| 12 | THEORY.11.p.3/p.4 | fait : p.4 « Si le site demande de laisser le moteur en marche, suivez sa consigne. » |
| 13 | LEVELS.*.start « Débuter » | à faire |
| 14 | « espace de survie » | à faire |
| 15 | WELCOME_VOICE | à faire |
| 16 | THEORY.9.p.5 | à faire |
| 17 | DRIVE_RULES.5 | à faire |
| 18 | index.html l366 (105 %) | à faire |
| 19 | QUIZ.24.e | à faire |
| 20 | « De plus » en boucle | à faire |
| 21 | QUIZ.35.e | à faire |
| 22 | QUIZ.27.e | à faire |
| 23 | TECH.3.p.2 | à faire |
| 24 | TECH.8.p.3 | à faire |
| 25 | Titres du bilan (sim.js) | à faire |
| 26 | QUIZ.36.a.0 | à faire |
| 27 | QUIZ.47.a.0 | à faire |
| 28 | QUIZ.33.a.3 | à faire |
| 29 | QUIZ.18.e | à faire |
| 30 | QUIZ.31.e | à faire |
| 31 | QUIZ.36.e | à faire |
| 32 | QUIZ.28.e | à faire |
| 33 | PARTS.echappement.r | à faire |
| 34 | PARTS.godet.r | à faire |
| 35 | PARTS.timonerie.d | à faire |
| 36 | TECH.6.p.2 (linguet) | à faire |
| 37 | index.html l182 | à faire |
| 38 | illustrations.js l427 | à faire |
| 39 | main.js warn | à faire |
| 40 | SYMBOLS.kickdown.d | à faire |
| 41 | Nombres de zéro à neuf en lettres | à faire |
| 42 | Épicène fluide | à faire |
| 43 | « manuel de l'opérateur » | à faire |
| 44 | CNESST expliquée | à faire |
| 45 | « s'éclaire » → « s'allume » | à faire |
| 46 | main.js l845 (texte de remplacement) | à faire |
| 47 | index.html l370 | à faire |
| 48 | STEPS.drive.lead | à faire |
| 49 | sim.js l779 | à faire |
| 50 | STAB_NOTES.side | à faire |
| 51 | TOOL_RATIO.fourche(2).d | à faire |
| 52 | QUIZ.29.e | à faire |
| 53 | index.html l140 | à faire |
| 54 | index.html l369 | à faire |
| 55 | STAB_TEXT.0.d | à faire |
| 56 | STAB_TEXT.1.d | à faire |
| 57 | STAB_NOTES.rear | à faire |
| 58 | PARTS.roues.d | à faire |
| 59 | main.js l601 (lest) | à faire |
| 60 | main.js l652 (en deçà) | à faire |
| 61 | index.html l365 | à faire |
| 62 | SYMBOLS.huileMoteur.act | à faire |
| 63 | SYMBOLS.cle.act | à faire |
| 64 | sim-exercises.js d@31 | à faire |
| 65 | sim-exercises.js text@89 | à faire |
| 66 | TECH.5.p.0, QUIZ.40.e (permet) | à faire |
| 67 | Virgule devant « et » | à faire |
| 68 | illustrations.js l303 | à faire |
| 69 | DRIVE_KEYS.10 | à faire |
| Hors liste | sim.js say.range « 7 km/h » contre Initiation 6 km/h | fait : le simulateur plafonne le rapport 1 à 6 km/h au niveau Initiation (sim-physics.js l195) et à 7 km/h au niveau Normal ; le message « range » dit 6 ou 7 selon le niveau ; infobulle du bouton 1 et aide (DRIVE_KEYS) : « 7 km/h au plus, 6 km/h au niveau Initiation ». Aucune valeur du simulateur changée. |

### Décisions du tour 1

- **D12 appliquée** (direction) : la vue « Caméraman » devient « Cinéma » (`sim-camera.js` CAMS, aide des commandes),
  test `tests/orientation.js` ajusté au nouveau nom. Correction 69 traitée ainsi.
- **D11** : « manuel de l'opérateur » reste (nom du document chez les fabricants) ; la correction 43 est refusée pour cette raison.

### Points ouverts ajoutés au tour 1

4. **Touches dans une phrase** : le `CLAUDE.md` de ce dépôt dit « Pas de noms de touches dans une phrase » ; la direction
   applique la décision du propriétaire du chariot (demande 70 : la voix nomme la touche). À harmoniser dans le `CLAUDE.md`.

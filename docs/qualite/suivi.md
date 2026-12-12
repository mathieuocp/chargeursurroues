# Suivi de la qualité des textes — formation chargeur sur roues

Demande 152 du propriétaire. **Cible (demande 154) : 90 / 100, aucun critère du jury sous 8 / 10.** Processus : `docs/qualite/processus.md` ; grille : `docs/qualite/grille.md`.

## Reprise

**Pour reprendre : lire ce fichier en entier, puis reprendre au lot marqué ▶** (sans refaire les lots cochés).

**État : tour 2 critiqué (86,0, refusé : B5 = 7). Corrections du tour 2 en cours : reprendre au premier point « à faire »
de la section « Tour 2 — corrections » (en fin de fichier).**
Avant : relire `CLAUDE.md` (dépôt), `processus.md`, `grille.md`, et la section « Écriture des textes » du `CLAUDE.md`
du chariot (`/home/user/chariotelevateur/CLAUDE.md`).

Mesure :

```
node tools/qualite/extraire.mjs > /tmp/textes.json          # textes rédigés (sans titres ni libellés)
node tools/qualite/extraire.mjs --tout > /tmp/textes-tout.json   # avec titres, libellés, choix courts
python3 tools/qualite/analyse.py /tmp/textes.json [--details]
python3 tools/qualite/balayage.py /tmp/textes-tout.json .   # rien ne doit échapper : 0 attendu
```

Le balayage se fait sur l'extraction `--tout` : les libellés et titres sont extraits (donc relus), mais laissés hors de
la mesure A (nominaux par règle).

Après chaque lot : `npm run build`, `node tools/narration-texts.mjs > /dev/null`, mesure A, mise à jour de ce fichier,
commit, `git -c push.negotiate=true push -u origin claude/qualite-textes`. Branche : `claude/qualite-textes`
(pas de pull request, pas de fusion : la direction s'en charge).

## Lots

| Lot | Section | Fichiers et clés | État |
|---|---|---|---|
| 1 | Accueil, parcours, interface | `data.js` : STEPS (lead, voice), LEVELS, WELCOME_VOICE, QUIZ_INVITE ; `index.html` (accueil, mode, guide de séance, narration, rotation) ; `main.js` (infobulles, niveau, confirmations) ; `phone-ui.js` | critiqué (81,2), corrigé |
| 2 | 1. Sécurité | `data.js` : THEORY (d, p, img), QUIZ s:'theory' | critiqué (81,2), corrigé |
| 3 | 2. Le chargeur | `data.js` : PARTS (d, r), QUIZ s:'discover' ; `explore.js` : INTRO ; `index.html` #xp-* | critiqué (81,2), corrigé |
| 4 | 3. Techniques de travail | `data.js` : TECH, SIGNALS, QUIZ s:'tech' | critiqué (81,2), corrigé |
| 5 | 4. Stabilité et charge | `data.js` : STAB_NOTES, TOOL_RATIO.d, STAB_TEXT, WEIGHT_TEXT, STAB_VOICE, QUIZ s:'stab' ; `main.js` buildStab, weightHTML ; `illustrations.js` (étiquettes) | critiqué (81,2), corrigé |
| 6 | 5. Poste de conduite | `data.js` : SYMBOLS (d, act), QUIZ s:'dash' ; `main.js` buildDash | critiqué (81,2), corrigé |
| 7 | 6. Révision | `data.js` : GOLDEN_RULES, READY, NEXT_PATH ; `index.html` #ready-list, quiz de révision | critiqué (81,2), corrigé |
| 8 | Inspection avant usage | `data.js` : INSPECTION_CATS, INSPECTION ; `main.js` renderInspection, inspResultHtml | critiqué (81,2), corrigé |
| 9 | Conduite libre (simulateur) | `data.js` : DRIVE_RULES, DRIVE_TOUCH, DRIVE_MISSIONS ; `sim.js` (say, bilan, over) ; `sim-physics.js` (HIT_MSG, say) ; `sim-exercises.js` ; `main.js` buildDrive ; `index.html` aide de la conduite | critiqué (81,2), corrigé |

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
| Tour 1 (critique) | 2026-12-12 | 831 | 1234 | 10,0 | 8,0 | 7,1 | 4,5 | 8,0 | 7,1 | 34,7 | 46,5 (B1 8, B2 8, B3 8,5, B4 7, B5 7, B6 8) | **81,2** |
| Tour 1, corrections (A recalibré, D15) | 2026-12-12 | 831 | 1255 | 10,0 | 8,0 | 7,6 | 5,8 | 7,6 | 7,0 | **36,0** | à noter | — |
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
- **Étiquette de l'image du camion** (`illustrations.js`) : devenue « Godet à côté de la cabine » avec le repère vert (tour 1, correction 68).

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
| 13 | LEVELS.*.start « Débuter » | fait (data.js 4, main.js, index.html) |
| 14 | « espace de survie » | fait |
| 15 | WELCOME_VOICE | fait |
| 16 | THEORY.9.p.5 | fait |
| 17 | DRIVE_RULES.5 | fait |
| 18 | index.html l366 (105 %) | fait : « Un godet de gravier rempli en dôme porte 105 % de la charge nominale. » (valeur inchangée) |
| 19 | QUIZ.24.e | fait |
| 20 | « De plus » en boucle | fait (4 textes, « aussi ») |
| 21 | QUIZ.35.e | fait |
| 22 | QUIZ.27.e | fait (« Cette eau abîmerait… ») |
| 23 | TECH.3.p.2 | fait |
| 24 | TECH.8.p.3 | fait |
| 25 | Titres du bilan (sim.js) | fait : titres « Arrêtez-vous près des piétons », « Ralentissez avant le virage, godet bas », « Gardez la charge basse et près de la machine » ; le fait ouvre le texte du bilan |
| 26 | QUIZ.36.a.0 | fait |
| 27 | QUIZ.47.a.0 | fait |
| 28 | QUIZ.33.a.3 | fait |
| 29 | QUIZ.18.e | fait |
| 30 | QUIZ.31.e | fait |
| 31 | QUIZ.36.e | fait |
| 32 | QUIZ.28.e | fait |
| 33 | PARTS.echappement.r | fait |
| 34 | PARTS.godet.r | fait |
| 35 | PARTS.timonerie.d | fait |
| 36 | TECH.6.p.2 (linguet) | fait |
| 37 | index.html l182 | fait |
| 38 | illustrations.js l427 | fait |
| 39 | main.js warn | fait |
| 40 | SYMBOLS.kickdown.d | fait |
| 41 | Nombres de zéro à neuf en lettres | fait : 11 textes (« trois points d'appui », « deux mains et un pied… », « quatre roues », « deux sorties », « trois mouvements »). Le mot de vignette « 3 points » (étiquette courte) reste |
| 42 | Épicène fluide | fait (4 textes) |
| 43 | « manuel de l'opérateur » | refusé : D11 (décision commune) garde « manuel de l'opérateur », nom du document chez les fabricants |
| 44 | CNESST expliquée | fait, en deux phrases : « Au Québec, la CNESST est l'organisme public de santé et de sécurité du travail. Elle fait respecter… » (une incise aurait donné une phrase de 30 mots) |
| 45 | « s'éclaire » → « s'allume » | fait |
| 46 | main.js l845 (texte de remplacement) | fait |
| 47 | index.html l370 | fait |
| 48 | STEPS.drive.lead | fait |
| 49 | sim.js l779 | fait (avec la correction 25) |
| 50 | STAB_NOTES.side | fait |
| 51 | TOOL_RATIO.fourche(2).d | fait (fourche et fourche2) |
| 52 | QUIZ.29.e | fait |
| 53 | index.html l140 | fait (coupée en deux phrases) |
| 54 | index.html l369 | fait |
| 55 | STAB_TEXT.0.d | fait |
| 56 | STAB_TEXT.1.d | fait |
| 57 | STAB_NOTES.rear | fait |
| 58 | PARTS.roues.d | fait |
| 59 | main.js l601 (lest) | fait |
| 60 | main.js l652 (en deçà) | fait |
| 61 | index.html l365 | fait |
| 62 | SYMBOLS.huileMoteur.act | fait |
| 63 | SYMBOLS.cle.act | fait |
| 64 | sim-exercises.js d@31 | fait : « Stationnez ensuite : godet au sol, frein serré, sélecteur au point mort. » (ce que vérifient les étapes PARK de l'exercice) |
| 65 | sim-exercises.js text@89 | fait |
| 66 | TECH.5.p.0, QUIZ.40.e (permet) | fait (« à la largeur de la charge » ; « tant que les freins répondent ») |
| 67 | Virgule devant « et » | fait : 14 textes (les 13 cités et THEORY.6.p.4) ; virgule gardée quand le premier membre contient déjà une énumération |
| 68 | illustrations.js l303 | fait : repère vert `ok()` et « Godet à côté de la cabine » (le dessin montre le cycle en V qui mène le godet à la benne, à côté de la cabine) |
| 69 | DRIVE_KEYS.10 | fait selon D12 : « Vue : cinéma, arrière, cabine, godet, dessus » ; le bouton de vue dit « Cinéma » |
| Hors liste | sim.js say.range « 7 km/h » contre Initiation 6 km/h | fait : le simulateur plafonne le rapport 1 à 6 km/h au niveau Initiation (sim-physics.js l195) et à 7 km/h au niveau Normal ; le message « range » dit 6 ou 7 selon le niveau ; infobulle du bouton 1 et aide (DRIVE_KEYS) : « 7 km/h au plus, 6 km/h au niveau Initiation ». Aucune valeur du simulateur changée. |

### Décisions du tour 1

- **D12 appliquée** (direction) : la vue « Caméraman » devient « Cinéma » (`sim-camera.js` CAMS, aide des commandes),
  test `tests/orientation.js` ajusté au nouveau nom. Correction 69 traitée ainsi.
- **D11** : « manuel de l'opérateur » reste (nom du document chez les fabricants) ; la correction 43 est refusée pour cette raison.

### Points ouverts ajoutés au tour 1

4. **Touches dans une phrase** : le `CLAUDE.md` de ce dépôt dit « Pas de noms de touches dans une phrase » ; la direction
   applique la décision du propriétaire du chariot (demande 70 : la voix nomme la touche). À harmoniser dans le `CLAUDE.md`.

### Autres retouches du tour 1 (hors liste, même règle)

- Virgule devant « et » retirée aussi dans `SYMBOLS.freinStat.act` et `DRIVE_TOUCH.6` ; `DRIVE_RULES.2` finit sur le geste
  (« Un godet trop à plat laisse déborder le matériau. Dans le tas, cavez donc le godet… »).
- **Référence corrigée, avec source** : le cadenassage n'est plus aux articles 188.1 à 188.13 du RSST (« Remplacé »,
  D. 1112-2023) ; il est à la sous-section « § 4. — Cadenassage et autres méthodes de contrôle des énergies », **art. 195 à 207**
  (texte de LégisQuébec, `chariotelevateur/docs/sources/RSST-S-2.1-r13.txt`). `THEORY.12.p.0` et `QUIZ.18.e` disent
  maintenant « (RSST, art. 195 à 207) ». À signaler aux autres formations qui citent 188.1 à 188.13.

### Règles de sécurité touchées au tour 1 : sources (consigne de la direction)

Sources : `/home/user/chariotelevateur/docs/sources/` (CNESST, « Fiche explicative des risques – chargeuse en cour d'usine »,
ci-dessous **Fiche chargeuse** ; RSST et LSST de LégisQuébec).

| Texte | Règle | Source |
|---|---|---|
| THEORY.3, QUIZ.4, GOLDEN_RULES.1 | Trois points d'appui pour monter et descendre | Fiche chargeuse, p. 21 (mesure 11) |
| THEORY.4, bilans | Ceinture bouclée | Fiche chargeuse, p. 21 (mesure 16) |
| QUIZ.31.e, DRIVE_RULES, titres « godet bas » | Godet le plus bas possible | Fiche chargeuse, p. 21 (mesure 6) |
| PARTS.echappement.r | Laisser refroidir avant de toucher | Fiche chargeuse, p. 9 (mesure 2 : travailler quand les pièces ou les fluides ont atteint une température tempérée) |
| THEORY.12.p.0, QUIZ.18.e | Cadenassage avant l'entretien | RSST, art. 195 à 207 ; Fiche chargeuse, p. 17 et 18 |
| TECH.6.p.2 | Crochets munis d'un linguet de sécurité | RSST, art. 255, 8° ; *Gréage et levage – guide de sécurité* |
| THEORY.0.p.0 | La CNESST fait respecter la LSST ; arrêt des travaux | LSST, art. 186 (texte vérifié) |
| THEORY.1, QUIZ.2, QUIZ.3 | Définition des mots-indicateurs | ANSI Z535.4 (absente du dossier des sources ; libellé de la norme : *will / could result in death or serious injury*) |
| THEORY.3.p.2 | Mains libres : objets passés une fois assis | aucune page trouvée ; correction de logique demandée par le critique (l'ancien texte disait « passez-le ») |
| QUIZ.18.e | Godet levé retenu par le support du fabricant | aucune page trouvée dans les sources ; règle déjà présente (« un levier ne suffit pas »), dite en positif |
| THEORY.11.p.4, TECH.8.p.3 | Arrêt du moteur sauf consigne du site ; commandes verrouillées | cohérence interne (THEORY.11, GOLDEN_RULES.9) ; aucune règle nouvelle |

**Point de vigilance** : la Fiche chargeuse, p. 3 (mesure 3), demande d'« éviter de laisser le véhicule tourner au ralenti
lorsqu'il est à l'arrêt » (émissions). `THEORY.11.p.3` dit « Laissez tourner le moteur au ralenti quelques minutes, puis
arrêtez-le » (refroidissement du moteur, pratique des fabricants). Texte gardé (préexistant) : point ouvert 5.

### Points ouverts ajoutés (suite)

5. **Ralenti avant l'arrêt** : voir le point de vigilance ci-dessus ; à trancher par le formateur (manuel du fabricant).

## Tour 2 — corrections (critique du 12 décembre : 86,0 / 100, refusé)

Source : `docs/qualite/critiques/tour-2.md` (B5 = 7 ; barrières levées, réserve sur la barrière 4 ; 68 corrections P1 à P3).
Fichiers communs recopiés du chariot (version à jour) : `grille.md` (section « Ton de la CNESST », demande 157),
`decisions.md` (D1 à D20), `processus.md` (étape « Balayage »), `tools/qualite/analyse.py`, `tools/qualite/balayage.py`.
Règle de la demande 157 : chaque raison technique ajoutée vient des sources (`chariotelevateur/docs/sources/`), du manuel
de fabricant déjà cité, ou d'un fait déjà présent dans la formation ; la source est notée dans le tableau des raisons.

**Reprise : reprendre au premier point marqué « à faire ».**

### Hors liste (outils, décisions)

| Point | Objet | État |
|---|---|---|
| H1 | Balayage : extraction complète (`extraire.mjs`, dont `sim.js` l189 et l428) | à faire |
| H2 | D19 : `CLAUDE.md` du dépôt (touches nommées dans une phrase, demande 70) ; point ouvert 4 | à faire |
| H3 | D20 : « faute » → « écart » (sim.js l474, l428, l189 et ailleurs) ; piéton (sim.js l778) | à faire |
| H4 | `forVoice` : LSST épelé ; vérifier RSST, CSTC, CNESST, ROPS, FOPS, ANSI, ISO | à faire |
| H5 | Les trois défauts nés du tour 1 (n° 34, 46, 55) | à faire |
| H6 | Textes nouvellement couverts par l'extraction : relus selon la grille | à faire |

### Corrections P1 à P3 (numéros de la critique)

| N° | Priorité | id | État |
|---|---|---|---|
| 1 | P1 | `THEORY.0.p.3` | à faire |
| 2 | P1 | `THEORY.1.p.4` | à faire |
| 3 | P1 | `THEORY.2.p.1` | à faire |
| 4 | P1 | `THEORY.3.p.3` | à faire |
| 5 | P1 | `THEORY.3.p.4` | à faire |
| 6 | P1 | `THEORY.4.p.2` | à faire |
| 7 | P1 | `THEORY.4.p.3` | à faire |
| 8 | P1 | `THEORY.4.p.4` | à faire |
| 9 | P1 | `THEORY.6.p.1` | à faire |
| 10 | P1 | `THEORY.6.p.3` | à faire |
| 11 | P1 | `THEORY.6.p.4` | à faire |
| 12 | P1 | `THEORY.8.p.2` | à faire |
| 13 | P1 | `THEORY.8.p.5` | à faire |
| 14 | P1 | `THEORY.9.p.4` | à faire |
| 15 | P1 | `THEORY.10.p.3` | à faire |
| 16 | P1 | `THEORY.11.p.3` | à faire |
| 17 | P1 | `THEORY.12.p.2` | à faire |
| 18 | P1 | `TECH.0.p.2` | à faire |
| 19 | P1 | `TECH.1.p.0` | à faire |
| 20 | P1 | `TECH.2.p.3` | à faire |
| 21 | P1 | `TECH.3.p.3` | à faire |
| 22 | P1 | `TECH.3.p.4` | à faire |
| 23 | P1 | `TECH.4.p.2` | à faire |
| 24 | P1 | `TECH.5.p.1` | à faire |
| 25 | P1 | `TECH.5.p.4` | à faire |
| 26 | P1 | `TECH.6.p.0` | à faire |
| 27 | P1 | `TECH.6.p.3` | à faire |
| 28 | P1 | `TECH.6.p.4` | à faire |
| 29 | P1 | `TECH.7.p.0` | à faire |
| 30 | P1 | `TECH.8.p.1` | à faire |
| 31 | P1 | `TECH.8.p.2` | à faire |
| 32 | P1 | `PARTS.attache.r` | à faire |
| 33 | P1 | `SYMBOLS.freinStat.act` | à faire |
| 34 | P1 | `SYMBOLS.phareRoute.act` | à faire |
| 35 | P1 | `SYMBOLS.pharesTravail.act` | à faire |
| 36 | P1 | `SYMBOLS.suspension.act` | à faire |
| 37 | P1 | `SYMBOLS.kickdown.act` | à faire |
| 38 | P1 | `SYMBOLS.avar.act` | à faire |
| 39 | P1 | `SYMBOLS.tempMoteur.act` | à faire |
| 40 | P1 | `SYMBOLS.filtreAir.act` | à faire |
| 41 | P1 | `DRIVE_RULES.4` | à faire |
| 42 | P1 | `DRIVE_RULES.6` | à faire |
| 43 | P2 | `THEORY.8.p.0` | à faire |
| 44 | P2 | `PARTS.godet.r` | à faire |
| 45 | P2 | `SYMBOLS.levage.act` | à faire |
| 46 | P2 | `SYMBOLS.retourCreusage.d` | à faire |
| 47 | P2 | `SYMBOLS.avar.d` | à faire |
| 48 | P2 | `TECH.6.d` | à faire |
| 49 | P2 | `STAB_TEXT.0.d` | à faire |
| 50 | P2 | `STAB_VOICE` | à faire |
| 51 | P2 | `STAB_NOTES.rear` | à faire |
| 52 | P2 | `PARTS.cabine.d` | à faire |
| 53 | P2 | `STEPS.drive.voice (« que »)` | à faire |
| 54 | P2 | `THEORY.5.p.3` | à faire |
| 55 | P2 | `THEORY.9.d` | à faire |
| 56 | P2 | `sim.js:l778 (piéton)` | à faire |
| 57 | P2 | `sim.js:l474 (×2, « faute »)` | à faire |
| 58 | P2 | `sim.js:l428, l189` | à faire |
| 59 | P2 | `THEORY.5.p.0 / p.1 (ROPS, FOPS développés)` | à faire |
| 60 | P3 | `main.js:l845 (« On voit »)` | à faire |
| 61 | P3 | `THEORY.12.p.3` | à faire |
| 62 | P3 | `QUIZ.3(theory).a.2/a.3` | à faire |
| 63 | P3 | `STEPS.drive.voice (phrase longue)` | à faire |
| 64 | P3 | `THEORY.11.p.1` | à faire |
| 65 | P3 | `QUIZ.31(stab).e` | à faire |
| 66 | P3 | `main.js:l601` | à faire |
| 67 | P3 | `index.html:l368` | à faire |
| 68 | P3 | `STEPS.discover.voice` | à faire |

# Suivi de la qualité des textes — formation chargeur sur roues

Demande 152 du propriétaire. **Cible (demande 154) : 90 / 100, aucun critère du jury sous 8 / 10.** Processus : `docs/qualite/processus.md` ; grille : `docs/qualite/grille.md`.

## Reprise

**Pour reprendre : lire ce fichier en entier, puis reprendre au lot marqué ▶** (sans refaire les lots cochés).

**État : tour 3 corrigé ; vérification finale indépendante : 90,3 / 100, cible atteinte (`critiques/verification-finale.md`). Avant : tour 3 critiqué (89,3) et corrigé (BL1 à BL7 faits ; P1 à P16 faits, P17 et P18
refusés). Prochaine étape : publication (demande 154).**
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
| Tour 2 (critique) | 2026-12-12 | 831 | 1255 | 10,0 | 8,0 | 7,6 | 5,8 | 7,6 | 7,0 | 36,0 | 50 (B1 9, B2 8, B3 9, B4 9, B5 7, B6 8) | **86,0** |
| Tour 2, corrections (extraction complète) | 2026-12-12 | 863 | 1359 | 9,9 | 8,0 | 7,9 | 5,8 | 7,5 | 7,1 | **36,3** | à noter | — |
| Tour 3 (critique) | 2026-12-12 | 863 | 1359 | 9,9 | 8,0 | 7,9 | 5,8 | 7,5 | 7,1 | 36,3 | 53 (B1 9, B2 9, B3 9, B4 9, B5 8, B6 9) | **89,3** |
| Tour 3, corrections | 2026-12-12 | 863 | 1379 | 9,9 | 8,0 | 7,9 | 5,8 | 7,5 | 7,1 | **36,3** (36,32) | à noter | — |
| Vérification finale (jury indépendant) | 2026-12-12 | 863 | 1379 | 9,9 | 8,0 | 7,9 | 5,8 | 7,5 | 7,1 | 36,3 | 54 (B1 9, B2 9, B3 9, B4 9, B5 9, B6 9) | **90,3** |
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

4. ~~**Touches dans une phrase**~~ : **fermé au tour 2** (D19) : le `CLAUDE.md` du dépôt est corrigé.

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
| H1 | Balayage : extraction complète (`extraire.mjs`, dont `sim.js` l189 et l428) | fait — `extraire.mjs` lit tous les fichiers de `src/` avec un lecteur de littéraux (commentaires et expressions régulières sautés), les gabarits imbriqués, les attributs `title`, `aria-label`, `alt`, les fragments en minuscule (libellés) et les phrases courtes (« Aucun écart jusqu'ici. ») ; `DRIVE_KEYS` et `DRIVE_TOUCH` en entier. Balayage (`balayage.py` commun, sur `--tout`) : **155 → 1**. Exclusion justifiée : `voice-text.js:17` (expression régulière de `forVoice`, du code, jamais affichée). Textes mesurés : 831 → 863 |
| H2 | D19 : `CLAUDE.md` du dépôt (touches nommées dans une phrase, demande 70) ; point ouvert 4 | fait — `CLAUDE.md` (section Images d'abord) : la voix et l'aide nomment la touche dans une phrase (D19, demande 70) ; point ouvert 4 fermé |
| H3 | D20 : « faute » → « écart » (sim.js l474, l428, l189 et ailleurs) ; piéton (sim.js l778) | fait — sim.js l474 (×2), l428, l427 (« Écarts graves »), l189 ; main.js l825 et l854 (« Chaque écart retire des points ») ; sim.js l778 (piéton). Les identifiants de code (`faults`, `dr-faults`) ne changent pas |
| H4 | `forVoice` : LSST épelé ; vérifier RSST, CSTC, CNESST, ROPS, FOPS, ANSI, ISO | fait — `forVoice` garde LSST, CSTC, ANSI et SAE en majuscules (épelés) ; RSST, CNESST, ROPS, FOPS, CSA, SIMDUT déjà gardés. ISO reste dit « iso » (usage courant en français). Les références entre parenthèses (RSST, LSST, ISO, ANSI, EN, art.) restent retirées de la voix |
| H5 | Les trois défauts nés du tour 1 (n° 34, 46, 55) | fait — n° 34 (PARTS.godet.r), n° 46 (texte de l'image de la conduite), n° 55 (STAB_TEXT.0.d) |
| H6 | Textes nouvellement couverts par l'extraction : relus selon la grille | fait — textes nouvellement couverts relus : main.js l652 (« la marge diminue » → « ce point s'approche alors vite de la ligne de basculement »), l722 (inspection : « une défectuosité est parfois cachée dans un point. Parfois, tous les points sont conformes. »), l843 (phrases coupées, « Ensuite, vous conduirez un vrai chargeur… »), index.html (infobulles « de l'opérateur » → « du chargeur », « Articuler vers la gauche », « Outils du formateur », « quatre noms »), explore.js l151 (« quatre noms ») |

### Corrections P1 à P3 (numéros de la critique)

| N° | Priorité | id | État |
|---|---|---|---|
| 1 | P1 | `THEORY.0.p.3` | fait — raison : fait de la formation (THEORY.0.d, « Chaque modèle a ses commandes ») |
| 2 | P1 | `THEORY.1.p.4` | fait — raison : fait de la formation (THEORY.1.d, les autocollants signalent les dangers) |
| 3 | P1 | `THEORY.2.p.1` | fait — « protègent les yeux, les mains et l'ouïe contre les poussières, les produits et le bruit du moteur » : Fiche chargeuse p. 3-4 (produits, poussières ; mesure 13 : gants, protection oculaire), p. 10 (bruit des moteurs ; mesure 7 : protecteurs auditifs) |
| 4 | P1 | `THEORY.3.p.3` | fait — Fiche chargeuse p. 19-21 (sol mouillé, gelé ; mesure 9 : marchepieds antidérapants) |
| 5 | P1 | `THEORY.3.p.4` | fait — « Le volant tourne sous la main, et un levier peut faire bouger le bras » : fait de la formation (PARTS.verinsDir.r, SYMBOLS.levage) |
| 6 | P1 | `THEORY.4.p.2` | fait — CSTC art. 3.10.12 1° (avertisseur sonore) ; fait de la formation (SYMBOLS.klaxon.d, THEORY.6.d zones cachées) |
| 7 | P1 | `THEORY.4.p.3` | fait — fait de la formation (THEORY.4.d : la machine peut avancer) |
| 8 | P1 | `THEORY.4.p.4` | refusé — aucune source pour « l'huile froide rend le bras plus lent » (ni CNESST, ni RSST, ni CSTC, ni manuel cité) : point ouvert 6 |
| 9 | P1 | `THEORY.6.p.1` | fait — CSTC art. 3.10.12 2° et 3° (alarme de recul, pointée vers l'arrière, plus forte que le bruit) |
| 10 | P1 | `THEORY.6.p.3` | fait — « vous voyez mieux les piétons » : CSTC art. 3.10.10 2° a) (meilleure visibilité possible) ; THEORY.6.d |
| 11 | P1 | `THEORY.6.p.4` | fait — RSST art. 282 (un siège et une ceinture par personne) ; Fiche chargeuse p. 20-21 (chute ; mesure 3 : pas de levage de personnes) |
| 12 | P1 | `THEORY.8.p.2` | fait — CSTC art. 3.15.1 (canalisations souterraines à localiser avant le creusement) |
| 13 | P1 | `THEORY.8.p.5` | fait — fait de la formation (QUIZ.10.e : deux points de tension différente) |
| 14 | P1 | `THEORY.9.p.4` | fait — fait de la formation (THEORY.9.d : en travers d'une pente, le chargeur peut se renverser) ; Fiche chargeuse p. 21 (mesure 6 : godet bas) |
| 15 | P1 | `THEORY.10.p.3` | fait — RSST art. 51 (vapeurs inflammables, interdiction de fumer) et art. 336 (arrêt des moteurs au plein) ; Fiche chargeuse p. 22 (mesure 11 : extincteurs) |
| 16 | P1 | `THEORY.11.p.3` | fait en partie — clé : « la machine reste arrêtée jusqu'à votre retour » (THEORY.11.d) ; ralenti : aucune raison ajoutée (aucune source ; Fiche chargeuse p. 3, mesure 3, dit d'éviter le ralenti) : point ouvert 5 |
| 17 | P1 | `THEORY.12.p.2` | fait — fait de la formation (PARTS.verinsDir.r, THEORY.7.d) ; Fiche chargeuse p. 18 (mesure 2 : dispositifs qui limitent les mouvements intempestifs) |
| 18 | P1 | `TECH.0.p.2` | fait — fait de la formation (DRIVE_RULES.5) ; Fiche chargeuse p. 20 (changement de direction) |
| 19 | P1 | `TECH.1.p.0` | fait — fait de la formation (QUIZ.20.e) |
| 20 | P1 | `TECH.2.p.3` | fait — « fatigue le bras et le godet » : fait de la formation (TECH.2.d : « Ce choc fatigue la machine ») ; consigne dite en positif |
| 21 | P1 | `TECH.3.p.3` | fait — fait du simulateur (mission « Charger le camion », contact avec le camion, « Déversez seulement dans la benne ») |
| 22 | P1 | `TECH.3.p.4` | fait, en positif (« Ainsi, le godet dégage le rebord de la benne ») — même source que 21 |
| 23 | P1 | `TECH.4.p.2` | fait — fait de la formation (TECH.4.p.1 : abattre à partir du haut, godet levé) |
| 24 | P1 | `TECH.5.p.1` | fait — fait de la formation (TECH.5.d : charge loin du talon ou levée haut = moins stable) |
| 25 | P1 | `TECH.5.p.4` | fait — CNESST, *Sécurité des chariots élévateurs*, p. 8 (pièce réparée : sécurité équivalente) et p. 13 (soudure sans l'accord du fabricant) ; TECH.5.d (une fourche peut casser) |
| 26 | P1 | `TECH.6.p.0` | fait — CSTC art. 3.10.3.2 a) (équipement conçu par le fabricant) et 3.10.3.3 (tableau de charges) ; TECH.6.d |
| 27 | P1 | `TECH.6.p.3` | fait — RSST art. 255 4° (câbles de guidage contre le déplacement et la rotation) ; TECH.6.img |
| 28 | P1 | `TECH.6.p.4` | fait — RSST art. 255 2° (levée verticale) ; TECH.6.d (une charge suspendue balance) |
| 29 | P1 | `TECH.7.p.0` | fait — « des signaux clairs, sans contradiction » : RSST art. 253 2° (code de signaux bien établi et uniforme) |
| 30 | P1 | `TECH.8.p.1` | fait — Fiche chargeuse p. 21 (mesures 7 et 9 : marchepieds, éclairage) ; CSTC art. 3.10.10 2° a) |
| 31 | P1 | `TECH.8.p.2` | fait — Fiche chargeuse p. 3 et p. 16 (« rapporter les défectuosités détectées ») |
| 32 | P1 | `PARTS.attache.r` | fait — Fiche chargeuse p. 17 (basculement d'un accessoire) et p. 19 (chute d'un équipement) |
| 33 | P1 | `SYMBOLS.freinStat.act` | refusé — aucune source pour « un frein serré chauffe et s'use » : point ouvert 6 |
| 34 | P1 | `SYMBOLS.phareRoute.act` | refusé — aucune source pour l'éblouissement (le Code de la sécurité routière n'est pas dans les sources) : point ouvert 6 |
| 35 | P1 | `SYMBOLS.pharesTravail.act` | refusé — même raison que 34 : point ouvert 6 |
| 36 | P1 | `SYMBOLS.suspension.act` | fait — fait de la formation (SYMBOLS.suspension.d : elle amortit les mouvements du bras) |
| 37 | P1 | `SYMBOLS.kickdown.act` | fait en partie — raison tirée de SYMBOLS.kickdown.d (« plus de force dans le tas ») ; « à basse vitesse » reste sans raison (aucune source) : point ouvert 6 |
| 38 | P1 | `SYMBOLS.avar.act` | fait — Fiche chargeuse p. 20 (chute d'une charge : freinage brusque, changement de direction) |
| 39 | P1 | `SYMBOLS.tempMoteur.act` | fait — Fiche chargeuse p. 8 (liquides chauds, brûlures) et p. 9 (mesure 2) |
| 40 | P1 | `SYMBOLS.filtreAir.act` | refusé — aucune source pour « un filtre bouché fait perdre de la puissance » : point ouvert 6 |
| 41 | P1 | `DRIVE_RULES.4` | fait — fait du simulateur (« Le chargeur est près de basculer vers l'avant… freinez doucement ») ; Fiche chargeuse p. 20 (freinage brusque) |
| 42 | P1 | `DRIVE_RULES.6` | fait — Fiche chargeuse p. 20 ; phrase coupée (« Sinon, la charge peut tomber du godet. ») |
| 43 | P2 | `THEORY.8.p.0` | fait — quatre seuils dans le même moule, bornes du CSTC art. 5.2.1 (« De 125 000 à 250 000 volts… Au-delà de 550 000 volts ») ; valeurs inchangées |
| 44 | P2 | `PARTS.godet.r` | fait (défaut n° 34 du tour 1 corrigé) |
| 45 | P2 | `SYMBOLS.levage.act` | fait |
| 46 | P2 | `SYMBOLS.retourCreusage.d` | fait |
| 47 | P2 | `SYMBOLS.avar.d` | fait |
| 48 | P2 | `TECH.6.d` | fait (« Le bras porte la charge loin devant les roues » : légende TECH.6.img) |
| 49 | P2 | `STAB_TEXT.0.d` | fait (défaut n° 55 du tour 1) : ligne de basculement et braquage maximal définis une seule fois ici ; « braquage maximal » dit deux fois (terme puis définition) au lieu de trois ; phrase de 22 mots coupée |
| 50 | P2 | `STAB_VOICE` | fait (« machine pliée au maximum ») |
| 51 | P2 | `STAB_NOTES.rear` | fait : « Sur le côté, la ligne de basculement est donc oblique. Elle va de la roue avant du côté bas jusqu'à l'axe de l'essieu arrière. » |
| 52 | P2 | `PARTS.cabine.d` | fait (« Elle protège aussi… » ; troisième phrase gardée « La cabine a deux sorties » : « permettent » relevé par l'outil) |
| 53 | P2 | `STEPS.drive.voice (« que »)` | fait |
| 54 | P2 | `THEORY.5.p.3` | fait |
| 55 | P2 | `THEORY.9.d` | fait |
| 56 | P2 | `sim.js:l778 (piéton)` | fait selon D20 : « Le piéton était dans la zone de travail du chargeur. » |
| 57 | P2 | `sim.js:l474 (×2, « faute »)` | fait (D20 : « écart ») |
| 58 | P2 | `sim.js:l428, l189` | fait (« Aucun écart jusqu'ici. », « point conforme signalé comme défectueux » ; aussi main.js l825 et le titre « Écarts graves ») |
| 59 | P2 | `THEORY.5.p.0 / p.1 (ROPS, FOPS développés)` | fait (ROPS et FOPS nommés par leur fonction à la première mention) |
| 60 | P3 | `main.js:l845 (« On voit »)` | fait (défaut n° 46 du tour 1) : positions vérifiées sur `assets/conduite.jpg` |
| 61 | P3 | `THEORY.12.p.3` | fait |
| 62 | P3 | `QUIZ.3(theory).a.2/a.3` | fait (« blessure grave » ×2 de plus : terme de la norme, justifié) |
| 63 | P3 | `STEPS.drive.voice (phrase longue)` | fait |
| 64 | P3 | `THEORY.11.p.1` | fait (deux phrases) |
| 65 | P3 | `QUIZ.31(stab).e` | fait (16 mots : « …se renverse facilement en pente ou en virage ») |
| 66 | P3 | `main.js:l601` | fait (« Ils donnent sa charge de basculement et sa charge nominale réelles ») |
| 67 | P3 | `index.html:l368` | fait |
| 68 | P3 | `STEPS.discover.voice` | fait |

### Points ouverts ajoutés au tour 2

6. **Raisons sans source** (demande 157) : six consignes gardent leur forme sans raison technique, car aucune source du dossier
   ni aucun fait de la formation ne la donne. À fournir par le formateur (manuel du fabricant) :
   `THEORY.4.p.4` (réchauffer l'huile par temps froid), `SYMBOLS.freinStat.act` (rouler frein desserré),
   `SYMBOLS.phareRoute.act` et `SYMBOLS.pharesTravail.act` (éblouissement), `SYMBOLS.filtreAir.act` (filtre colmaté),
   `SYMBOLS.kickdown.act` (« à basse vitesse », fait en partie). Raisons proposées par le critique, à confirmer : « l'huile froide rend le bras
   et la direction plus lents » ; « un frein serré chauffe et s'use » ; « les feux de route éblouissent l'autre conducteur » ;
   « un filtre bouché fait perdre de la puissance au moteur » ; « à vitesse élevée, le passage au premier rapport secoue la machine ».

### Décisions du tour 2

- **Balayage** : fait sur l'extraction `--tout` (les libellés sont extraits et relus, mais restent hors de la mesure A).
  `balayage.py` est la version commune du chariot (copiée telle quelle).
- **Raisons techniques** : une phrase courte après la consigne, au sujet visible ; quand la phrase dépassait 20 mots,
  la raison suit un deux-points ou commence une phrase (« Ainsi, … », « Sinon, … »). Aucune règle nouvelle.
- **« Blessure grave »** : 5 occurrences (critère de la norme ANSI Z535.4, et QUIZ.3 aligné sur la fiche, n° 62).

### Mesure après les corrections du tour 2

| Textes | Phrases | Moyenne | A1 | A2 | A3 | A4 | A5 | A /40 |
|---|---|---|---|---|---|---|---|---|
| 863 | 1359 | 9,9 | 8,0 | 7,9 | 5,8 | 7,5 | 7,1 | **36,3** |

## Tour 3 — corrections (critique du 12 décembre : 89,3 / 100, refusé)

Source : `docs/qualite/critiques/tour-3.md` (barrière 1 non levée : une interdiction absolue devenue « Évitez de… » ;
B5 = 8). Décisions de la direction pour ce tour : BL1 à BL7 tous appliqués ; BL4 aligné sur « Arrêtez » (règle du
simulateur et de `DRIVE_RULES`) ; P17 non ajouté ; aucune valeur ni référence de loi changée.

### Bloquants

| N° | id | État |
|---|---|---|
| BL1 | `THEORY.8.p.4` | fait — « Ne touchez **jamais** la machine et le sol en même temps : le courant passerait par votre corps. Ne descendez donc pas par les marches. » Source : *Gréage et levage* p. 144 (`guide-greage-levage.txt` l. 6647-6650 : « Il ne doit jamais en descendre par les marches afin de ne pas toucher au sol alors qu'une autre partie de son corps est encore en contact ») ; D21 |
| BL2 | `THEORY.8.p.5` ; `QUIZ.10(theory).a.0` et `.e` ; `README.md` | fait — « Éloignez-vous ensuite lentement, à **petits pas**, pieds rapprochés, sur au moins **10 m**. À grands pas, vos pieds touchent deux points de tension différente. » ; quiz : « Sauter pieds joints, puis marcher à petits pas » ; explication : « Éloignez-vous donc lentement, à petits pas, sur au moins 10 m. » Source : *Gréage et levage* p. 145 (l. 6665-6672 : « traverser lentement et à petits pas », pas de « longues enjambées ») ; D21. **« 10 m » : valeur ancienne (déjà dans `origin/main`), non changée, mais sans source dans le dossier** (ni le guide de la CNESST ni le CSTC ne donnent de distance) : à confirmer par le propriétaire (Hydro-Québec), point ouvert 7 |
| BL3 | `THEORY.6.p.4` | fait — « Ne levez **jamais** une personne dans le godet : elle peut tomber ou rester coincée. » Sources : Fiche chargeuse, mesure 3 (`Chargeuse_cour_usine.txt` l. 801 : « Interdire l'utilisation de la chargeuse pour effectuer du levage de personnes ») ; CSTC art. 2.15.1 3° a) (`CSTC-S-2.1-r4.txt` l. 578). Référence gardée au suivi, pas dans le texte : le CSTC permet une exception (usage prévu par le fabricant, art. 3.10.7) que la formation ne traite pas |
| BL4 | `SYMBOLS.avar.act` | fait — « Arrêtez la machine avant de changer de sens. Sinon, la transmission subit un choc, et la charge peut tomber du godet. » Même règle que `DRIVE_RULES.6` et `sim.js:say.reverse-moving` (« Arrêtez le chargeur… »). Raison : fait physique (choc dans la transmission) ; chute de la charge : Fiche chargeuse p. 20 (l. 781 : « Freinage brusque, changement de direction »). Aucune autre occurrence de « Ralentissez avant de changer de sens » |
| BL5 | n° 8 `THEORY.4.p.4` | fait — « L'huile froide est épaisse : le bras et la direction répondent plus lentement. » (fait physique ; aucune durée de réchauffage) |
| BL5 | n° 33 `SYMBOLS.freinStat.act` | fait — « Un frein serré pendant la marche chauffe et s'use. Il retient ensuite moins bien la machine à l'arrêt. » (fait physique ; `QUIZ.16.e`) |
| BL5 | n° 34 `SYMBOLS.phareRoute.act` | fait — « Les feux de route éblouissent l'autre conducteur. » (aucune distance du Code de la sécurité routière) |
| BL5 | n° 35 `SYMBOLS.pharesTravail.act` | fait — « Allumez-les quand la lumière baisse. Éteignez-les sur la route, car ils éblouissent les autres conducteurs. » |
| BL5 | n° 40 `SYMBOLS.filtreAir.act` | fait — « Un filtre bouché laisse passer moins d'air, et le moteur perd de la puissance. » La méthode reste « selon le manuel » (nettoyage ou remplacement : propre au modèle) |
| BL5 | n° 16 `THEORY.11.p.3` | fait — « … au ralenti quelques minutes : le ralenti laisse refroidir le moteur. Arrêtez-le ensuite et retirez la clé. Sans la clé, personne d'autre ne peut démarrer la machine. » (`SYMBOLS.tempMoteur.act`). « Quelques minutes » : texte ancien, inchangé ; aucune durée ajoutée |
| BL5 | n° 37 `SYMBOLS.kickdown.act` | fait — « Utilisez-le en entrant dans le tas à basse vitesse. Le premier rapport donne plus de force, et la basse vitesse évite le choc. » (`QUIZ.20.e`, `TECH.2.d`) |
| BL6 | `SYMBOLS.flottement.act` | fait — « Avec le godet levé, le bras descendrait seul, car les vérins le laissent libre. » (même raison que `QUIZ.37.e`) ; « seulement avec le godet au sol » gardé |
| BL7 | `SYMBOLS.huileMoteur.act` | fait — « Sans pression d'huile, les pièces du moteur frottent et s'abîment en peu de temps. » (fait physique) |

Points ouverts 5 et 6 (raisons sans source) : fermés par BL5 (faits physiques simples, sans durée ni méthode propre au modèle).

### Finition

| N° | id | État |
|---|---|---|
| P1 | « Ainsi, » (11 → 6 dans `data.js`) | fait — `TECH.3.p.4` « Sinon, le godet accroche le rebord de la benne. » ; `TECH.3.p.3` « Le godet passe alors… » ; `TECH.8.p.2` « La personne du quart suivant connaît alors… » ; `THEORY.4.p.3` « Le chargeur reste alors immobile… » ; `THEORY.6.p.3` « … : vous voyez alors mieux… » ; `THEORY.12.p.2` « La barre garde l'articulation ouverte… » ; `THEORY.11.p.3` (BL5). Plus de « Ainsi, … Ainsi, … » de suite |
| P2 | `QUIZ.32(stab).e` | fait — « … plus près du centre : sur le côté, la machine bascule plus facilement. » |
| P3 | `explore.js:l337` | fait — « À quoi sert cette pièce » |
| P4 | `phone-ui.js:l123` ; `index.html:title@105` | fait — « vignettes » partout |
| P5 | `index.html:l366` ; `QUIZ.34(stab).q` | fait — vérifié dans le code : 3,1 m³ = godet **à ras** (`sim-physics.js:34`, `BUCKET_CAP`) ; godet **comble** = à ras × 1,1 = 3,4 m³ (`sim-physics.js:134`, `sim.js:678`) ; gravier comble : 105 %, gravier à ras : 96 %. Texte aligné sur le code et sur les termes de l'ISO 7546 (à ras, comble) : « Un godet comble de gravier porte 105 % de la charge nominale. » ; quiz : « si le godet est plein à ras » (sinon le gravier comble dépasserait aussi, et la réponse serait fausse). Aucune valeur changée. **Écart signalé au propriétaire** : selon l'ISO 7546, la capacité d'une fiche technique est la capacité comble ; le code traite 3,1 m³ comme une capacité à ras (point ouvert 8) |
| P6 | `STAB_TEXT.0.d` | fait — « La charge de basculement est alors la plus petite. Cette valeur sert à calculer la charge nominale. » |
| P7 | `THEORY.10.p.4` | fait — « Enlevez la paille, le papier et l'huile accumulés autour du moteur et de l'échappement. Les pièces chaudes peuvent les enflammer. » (`THEORY.10.d`) |
| P8 | `QUIZ.11(theory).a.0` | fait — « En marche arrière, godet bas, en ligne droite » ; distracteur parallèle « En marche avant, godet bas, en ligne droite » ; `.e` : « Le godet chargé est le côté lourd » (attribut en tête retiré, B1) |
| P9 | `main.js:warn@639` | fait — « … la marge prévue pour les bosses, les freinages et les virages diminue. » (`STAB_TEXT.1.d`) |
| P10 | `SYMBOLS.carburant.act` | fait — « Une panne sèche fait entrer de l'air dans le circuit de carburant. Le moteur redémarre alors difficilement. » |
| P11 | `PARTS.contrepoids.r` ; `QUIZ.45(discover).e` | fait — « Un poids ajouté charge davantage les essieux et les freins. » |
| P12 | `SYMBOLS.tempTrans.act` | fait — « … : une huile trop chaude protège mal les pièces de la transmission. » |
| P13 | `SYMBOLS.prechauffage.act` | fait — « Le moteur froid démarre alors plus facilement. » |
| P14 | `THEORY.5.p.3` | fait — « Votre corps reste alors dans l'espace protégé de la cabine. » (`THEORY.5.img`) |
| P15 | `THEORY.3.img` | fait — « À gauche, le saut barré montre le geste interdit. » (vérifié : `illustrations.js` `troisPoints`, personne et « Ne sautez pas » à x = 40, machine à droite) |
| P16 | `PARTS.bras.r`, `PARTS.verinLevage.r`, `TECH.3.p.1`, `THEORY.11.p.4` | fait — « Ne passez **jamais** sous le bras levé, car il peut descendre. » ; « Ne passez donc **jamais** sous un godet levé. » ; « Passez le godet **à côté** de la cabine du camion. Ne le passez **jamais** au-dessus d'une personne : du matériau peut tomber. » (geste gardé en tête) ; « Arrêtez toujours le moteur avant de quitter la cabine, sauf si la procédure du site demande le contraire. » (règle par défaut, dite au positif). Source : CSTC art. 3.10.3.2 b), 3.10.3.3 a) |
| P17 | `TECH.6.p.2` (élingue aux dents du godet, CSTC art. 3.10.3.3) | refusé pour ce tour (décision de la direction) — ajout d'une règle nouvelle : suggestion au propriétaire, point ouvert 9 |
| P18 | `QUIZ.24(tech).e` | refusé — gardé tel quel : le chiffre (environ 20 % de capacité en moins) exige l'ISO 5057, absente du dossier des sources |

Retouches pour garder la mesure A (négations remplacées par une phrase positive, même sens) : `THEORY.7.p.2`
« Sinon, la barre bloque la direction. » ; `QUIZ.35(stab).e` « À basse vitesse, ce poids reste le même » ;
`QUIZ.38(dash).e` « Ce voyant resterait donc éteint en cas de problème » ; `main.js:l1158` « Cette page est sans narration. »

### Points ouverts ajoutés au tour 3

7. **Distance de 10 m pour s'éloigner d'une machine sous tension** (`THEORY.8.p.5`, `QUIZ.10.e`) : valeur ancienne, gardée,
   sans source dans le dossier. À confirmer auprès d'Hydro-Québec ou à retirer.
8. **Capacité du godet** : la formation présente 3,1 m³ comme la capacité d'une fiche technique type ; le simulateur la traite
   comme une capacité à ras (comble = 3,4 m³). Selon l'ISO 7546, la capacité d'une fiche est comble. Valeurs non changées :
   le propriétaire choisit (garder, ou recalculer le simulateur avec 3,1 m³ comble).
9. **Élingue accrochée aux dents du godet** (CSTC art. 3.10.3.3, P17) : règle sourcée proposée par le critique, non ajoutée.
   Suggestion au propriétaire : « Ne levez jamais une charge avec une élingue accrochée aux dents du godet. Les dents ne sont
   pas conçues pour retenir une charge. »

### Mesure après les corrections du tour 3

| Textes | Phrases | Moyenne | A1 | A2 | A3 | A4 | A5 | A /40 |
|---|---|---|---|---|---|---|---|---|
| 863 | 1379 | 9,9 | 8,0 | 7,9 | 5,8 | 7,5 | 7,1 | **36,3** (36,317 ; avant : 36,318) |

Contrôles : `npm run build` ; `node tools/narration-texts.mjs` (réussi) ; balayage `--tout` : 1 (`voice-text.js:17`,
exclusion justifiée, H1) ; `npm run test:interface` : tout conforme.

# Conduite sécuritaire du chargeur sur roues

Formation interactive pour le Pavillon de l'Avenir, offerte par le **Service aux entreprises
Kamouraska–Rivière-du-Loup**. Elle reprend la structure, le style et les principes du **simulateur de chariot
élévateur** ([mathieuocp/simulateur-chariot-elevateur](https://github.com/mathieuocp/simulateur-chariot-elevateur)).

Site : <https://mathieuocp.github.io/chargeursurroues/>

Ouvrez `index.html` dans un navigateur récent (Chrome, Edge, Firefox ou Safari). La formation exige WebGL.
Aucune installation n'est requise : la page fonctionne aussi hors ligne, depuis le disque.

> Cet outil est complémentaire. Il ne remplace pas la formation et la supervision que l'employeur doit donner
> (LSST, art. 51), ni le manuel de l'opérateur de la machine. Validez le contenu avec la politique de
> l'établissement et les textes officiels. Le contenu a été élaboré avec l'aide de l'intelligence artificielle.

## Contenu (environ 4 h 10 en classe)

| Étape | Section | Contenu |
|---|---|---|
| 1 | **Sécurité** | 13 vignettes illustrées : formation et manuel, messages de sécurité, ÉPI, 3 points d'appui, ceinture, renversement (ROPS et FOPS), piétons et angles morts, articulation centrale, lignes électriques, pentes, circuit hydraulique, stationnement, entretien et cadenassage. Quiz de l'étape. |
| 2 | **Le chargeur** | Modèle 3D d'un chargeur articulé d'environ 18 t : 25 pièces (17 essentielles) avec leur rôle et leur règle de sécurité. Boutons pour lever et abaisser le bras, caver et déverser le godet, tourner l'articulation. Quiz « nommer la pièce ». |
| 3 | **Techniques de travail** | 9 vignettes : transport, travail au tas, nivellement, chargement d'un camion, surplomb, fourches, bras de manutention, signaux du signaleur (8 signaux), plein de carburant. Quiz de l'étape et quiz des signaux. |
| 4 | **Stabilité et charge** | Charge de basculement et charge nominale (ISO 14397-1 : 50 % godet ; fourches 80 % ou 60 %, ISO 14397-1 et EN 474-3 selon la fiche technique). Schéma de côté interactif (outil, articulation, charge), schéma arrière (hauteur du godet, pente, ligne de basculement de l'essieu oscillant) et poids du godet plein (volume × densité, godet de 3,1 m³). Quiz. |
| 5 | **Poste de conduite** | 28 symboles : voyants d'alerte, témoins et interrupteurs, commandes. Couleur, fonction et quoi faire. Quiz (symbole → fonction). |
| 6 | **Révision** | Quiz de révision (12 questions mêlées, objectif 80 %), 10 règles d'or, « Suis-je prêt ? », la suite. |
| Pratique | **Vérification journalière** | 16 points à vérifier ; une défectuosité est parfois cachée. |
| Pratique | **Conduite libre** | Simulateur : cour de gravier avec un tas, un camion à benne, une aire de dépôt et des cônes. Remplir le godet au tas, le transporter bas, le vider dans la benne. Tableau Équilibre (avant et côté), conseils de sécurité, renversement. |

À l'accueil, **Votre expérience** adapte le parcours : *Je découvre* (étapes dans l'ordre), *Je connais déjà*
(chaque étape commence par son quiz), *Je suis expérimenté* (quiz de révision d'abord), *Je suis formateur*
(tout est ouvert). La barre du haut règle la **taille du texte** (A− / A+) et affiche le **texte de la
narration** de la page.

### Conduite libre : commandes

| Clavier | Manette (disposition Xbox standard) | Action |
|---|---|---|
| W ou ↑ | Gâchette droite (RT) | Accélérateur |
| S, ↓ ou Espace | Gâchette gauche (LT) | Frein de service |
| A, D ou ←, → | Manche gauche | Direction (articulation) |
| E · X · Q | Bouton supérieur droit (RB) : un cran vers l'avant · bouton supérieur gauche (LB) : un cran vers l'arrière | Sélecteur de marche : marche avant · point mort · marche arrière |
| 1 · 2 | Pavé directionnel ↓ · ↑ | Rapport 1 (7 km/h) · rapport 2 (13 km/h) |
| R · F | Manche droit : tirer · pousser | Lever · abaisser le bras |
| T · G | Manche droit : à gauche · à droite | Caver · déverser le godet |
| P · B · H · C | Bouton X · bouton B · bouton A · bouton Y | Frein de stationnement · ceinture · klaxon · vue (arrière, cabine, dessus) |
| Tab · Échap | Bouton Menu ☰ · bouton Affichage ⧉ | Aide-mémoire · quitter |

Les mêmes commandes sont à l'écran (souris et tactile : maintenir le bouton). Sur téléphone, la conduite se
fait à l'horizontale.

Physique (simplifiée, lisible) : direction articulée (modèle cinématique : les deux châssis tournent autour de
l'articulation, l'arrière balaie vers l'extérieur du virage) ; convertisseur de couple (le chargeur avance
doucement en prise) ; bras et godet hydrauliques ; remplissage selon la pénétration dans le tas et le cavage,
débordement si le godet est trop à plat ; le tas se creuse et s'éboule (angle de talus) ; stabilité avant
(moment de la charge et du freinage / charge de basculement de la fiche type) et sur le côté (accélération
en virage × hauteur du centre de gravité).

Les **Outils** (roue dentée) contiennent le mode (en classe ou individuel), la narration, le guide de séance et
les réglages. En mode individuel, chaque étape s'ouvre quand la précédente est terminée.

## Identité visuelle

Couleurs du Service aux entreprises, reprises du chariot (`app/style-chariot.css`, variables `--sae-marine` #1E516D, `--sae-bleu`
#2B7399, `--sae-bleu-moyen` #4590B7, `--sae-bleu-clair` #78B9D9, `--sae-rouge` #DA3A42, `--sae-gris` #BABBBD,
`--pavillon-rouge` #D61822). Le bleu clair remplace le jaune du chariot. Logos du Pavillon de l'Avenir, du SAE
et du Centre de services scolaire dans la barre latérale ; mention du SAE à l'accueil.
Thème clair du chariot : menu sur papier, boutons blancs à contour bleu, filets bleus SAE aux points
d'accent. `app/style.css` n'ajoute que les numéros d'étape en bleu SAE et les encadrés de danger en rouge.

## Le style vient du simulateur de chariot

La feuille de style du chariot est copiée **telle quelle** dans `app/style-chariot.css`. Les ajouts propres au
chargeur sont dans `app/style.css`, chargé après. **Ne modifiez pas `app/style-chariot.css`** : chaque
synchronisation l'écrase. Le flux `.github/workflows/style-chariot.yml` vérifie chaque jour si le style du
chariot a changé (`npm run style:check`, `npm run style:sync`, rapport `docs/synchro-style.md`).

## Développement

```bash
npm install
npm run build                # src/*.js → app/chargeur.js (esbuild)
npm run watch                # reconstruit à chaque modification
npm i --no-save playwright@1.63.0 && npm test   # compilation + interface + orientation + audit mobile (captures dans tests/captures/)
npm run test:orientation     # vues, caméras et commandes : gauche = gauche de l'opérateur, rien en miroir
npm run capture              # image d'accueil assets/chargeur.png (site servi sur le port 8765)
npm run version:bump         # numéro de version (?v= dans index.html et src/version.js)
```

| Fichier | Rôle |
|---|---|
| `src/data.js` | Textes : étapes, vignettes, signaux, pièces, symboles, stabilité, quiz, règles d'or, vérification. |
| `src/illustrations.js` | Illustrations SVG (style dessin technique) : vignettes, signaux, symboles, schémas de stabilité. |
| `src/loader.js` | Modèle 3D du chargeur articulé (pièces nommées, levage, cavage, articulation). |
| `src/explore.js` | Catalogue 3D des pièces, boutons de mouvement, quiz des pièces. |
| `src/home3d.js` | Accueil : le chargeur seul en 3D, caméra en orbite, mouvements occasionnels. |
| `src/main.js` | Application : menus, étapes, vignettes, stabilité, poste de conduite, quiz, vérification, niveaux d'expérience, taille du texte, texte de la narration. |
| `src/sim.js` | Conduite libre : boucle à pas fixe, caméras (arrière, cabine, dessus), tableau de bord, Équilibre, messages. |
| `src/sim-physics.js` | Physique du chargeur : direction articulée, traction, hydraulique, remplissage, déversement, stabilité. |
| `src/sim-yard.js` | La cour : tas et aire de dépôt (grilles de hauteurs), camion à benne, cônes. |
| `src/sim-input.js`, `src/gamepad.js` | Clavier, manette (Gamepad API, repris du chariot), commandes à l'écran. |
| `src/narrator.js`, `src/voice-text.js` | Narration (enregistrements fr-CA ou voix de l'ordinateur). |

### Narration

Les phrases dites par la voix sont listées par `tools/narration-texts.mjs`. À chaque changement de `src/` sur
`main`, le flux `.github/workflows/narration.yml` génère les enregistrements MP3 (voix fr-CA) dans
`assets/voix/`. Sans enregistrement, la voix de l'ordinateur lit le texte.

### Rédaction

Les textes suivent le français du Québec et les règles de rédaction simplifiée de la compétence
`.claude/skills/ste100-writer` : phrases courtes, impératif, une idée par phrase, la raison avant l'action.

## Sources

- Loi sur la santé et la sécurité du travail (LSST), art. 49 et 51.
- Règlement sur la santé et la sécurité du travail (RSST), art. 188.1 à 188.13 (cadenassage).
- Code de sécurité pour les travaux de construction, art. 5.2.1 (distances des lignes électriques).
- ISO 3471 (structures de protection au retournement, ROPS) et ISO 3449 (protection contre les chutes
  d'objets, FOPS).
- ISO 14397-1 (chargeuses : charge nominale) ; EN 474-3 (fourches, selon la fiche technique) ; ISO 6405 (symboles
  des commandes et des voyants).
- ISO 3864-2 et ANSI Z535.4 (mots-indicateurs DANGER, AVERTISSEMENT, ATTENTION, AVIS).
- Hydro-Québec, sécurité près du réseau (conduite à tenir après un contact avec une ligne).
- Manuels d'opérateur et fiches techniques types de chargeurs sur roues de 15 à 20 t.
- Info-Excavation (localisation des réseaux souterrains avant de creuser).

## Nouveautés

### 0.4.0

- **Sécurité** : pentes, le côté lourd reste du côté du haut (godet chargé : godet en haut ; godet vide : arrière
  en haut, montée en marche arrière). Lignes électriques : 3 m seulement sous 125 000 V, mêmes distances hors
  chantier, conduite complète après un contact (911 et Hydro-Québec, saut pieds joints, petits sauts sur 10 m).
  Stationnement : commandes hydrauliques verrouillées, cales en pente. Mots-indicateurs : ATTENTION corrigé,
  AVIS ajouté.
- **Le chargeur** : pneus (pas de soudage ni de chauffage d'une jante avec le pneu monté, position pendant le
  gonflage). Godet de 3,1 m³ partout. Termes uniformes : sélecteur de marche, point mort, alarme de recul.
- **Stabilité** : poids du godet plein (volume × densité) avec un tableau de densités ; ligne de basculement
  de l'essieu oscillant dans le schéma arrière ; mention EN 474-3 pour les fourches.
- **Révision** : règles d'or 7, 9 et 10 corrigées. **Vérification** : jantes, alarme de recul.
- **Quiz** réécrits (48 questions) : choix de réponse plausibles et de longueur semblable, 7 nouvelles mises en
  situation (contact électrique, stationnement en pente, jante, vue cachée, matériau plus dense, direction de
  secours), explications qui donnent la raison.

### 0.3.0

- Style et navigation du simulateur de chariot 1.86.0. Téléphone (iPhone et Android, portrait et paysage) : barre
  du haut mince (titre de la section, « Étape n sur N », fine barre de progression, bouton du narrateur en un
  toucher, bouton ⋯), barre d'onglets en bas (Accueil, Cours, Le chargeur, Pratique, Plus), feuille « Parcours de
  formation » et feuille d'options (narration, texte de la narration, taille du texte, mode En classe / Individuel,
  réglages et aide) qui se ferment en les glissant vers le bas.
- Plus de défilement de côté sur téléphone : les zones de la page ne défilent plus qu'à la verticale. Fiches :
  glisser du doigt pour passer à la suivante.
- Commande de la narration à une seule place, en haut à droite ; la barre flottante du bas est retirée. Icônes au
  trait uniques (lecture, pause, précédente, suivante, coche…) au lieu des symboles ◀ ▶ ⏸ 🎥.
- Allure plus légère : cartes blanches, filets fins, boutons d'au moins 44 px, texte à 100 % sur téléphone.
  Ordinateur, téléviseur et iPad : menu de gauche et barre d'outils inchangés.

### 0.2.2

- Accueil : bouton **Conduite libre au simulateur** à côté de « Commencer l'étape 1 », et le texte d'accueil
  présente le simulateur. Avant, on le trouvait seulement dans le menu, sous Pratique.

### 0.2.1

- Style repris du chariot (version 1.85) : **thème clair**. Menu sur papier, section active sur fond blanc avec
  un filet bleu, boutons blancs à contour bleu, filets bleus SAE sous les titres et sur les cartes. Le menu
  garde ses neuf entrées et le logo à l'écran d'un portable (1366 × 768).
- Les copies provisoires du style du chariot (niveaux d'expérience, barre du haut, texte de la narration)
  sont retirées : la synchronisation les apporte.
- Nouveau test **Orientation** (`npm run test:orientation`) : chaque vue des pièces (côté gauche : godet à
  gauche de l'écran ; côté droit : godet à droite ; avant, arrière, dessus, isométrique, gros plan), l'accueil
  3D, les caméras de conduite (arrière, cabine, dessus) et le sens de chaque commande (clavier, manette,
  boutons à l'écran, tableau de bord). Aucune inversion trouvée.

### 0.2.0

- **Pratique · Conduite libre** : simulateur du chargeur sur roues dans une cour de gravier (tas, camion à
  benne, aire de dépôt, cônes). Direction articulée, sélecteur de marche, rapports, frein de service et de
  stationnement, ceinture, bras et godet. Le godet se remplit au tas et se vide dans la benne ou l'aire de
  dépôt (tonnes livrées). Tableau Équilibre (avant et côté), conseils de sécurité, renversement en virage
  rapide avec le godet levé. Clavier, manette Xbox, souris et tactile. Vues arrière, cabine et dessus.
- Accueil : choix **Votre expérience** (quatre parcours).
- Barre du haut : **taille du texte** (A− / A+) et **texte de la narration**.
- Vue 3D des pièces : vues **Côté gauche** (porte et marches) et **Côté droit** au lieu d'un seul « Côté ».
- Mode individuel : la vérification journalière et la conduite libre comptent dans la progression.
- Accueil : le chargeur en **3D tourne** lentement et fait de temps en temps un mouvement (bras, godet,
  articulation, gyrophare). L'image fixe reste si la 3D n'est pas disponible ; arrêt si l'appareil demande moins d'animations.
- Vue 3D des pièces : la pièce choisie est **centrée** dans la partie visible du cadre et l'occupe à environ 80 %.


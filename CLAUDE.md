# Formation chargeur sur roues — consignes pour les agents

Formation interactive « Conduite sécuritaire du chargeur sur roues » (Pavillon de l'Avenir, offerte par le
Service aux entreprises Kamouraska–Rivière-du-Loup) : vignettes de sécurité, chargeur articulé en 3D (pièces
nommées, levage, cavage, articulation), techniques de travail et signaux, stabilité et charge nominale, poste
de conduite (voyants et commandes), quiz, vérification journalière. Site statique publié par GitHub Pages
depuis `main`. Elle reprend la structure et le style du **simulateur de chariot élévateur**
(`mathieuocp/simulateur-chariot-elevateur`) : en cas de doute sur une interface, faire comme le chariot.
Le propriétaire dicte souvent ses retours à la voix (fautes de transcription possibles) : interpréter le sens.

## Structure

- `index.html` : toute la structure de la page (mêmes ID et classes que le chariot).
- `app/style-chariot.css` : **copie exacte** du style du chariot. Ne jamais la modifier à la main :
  `npm run style:sync` l'écrase. Les ajouts propres au chargeur et les couleurs SAE vont dans `app/style.css`
  (chargé après ; variables `--sae-marine`, `--sae-bleu`, `--sae-bleu-clair`, etc. ; classe `theme-sae`).
- `app/style-tech.css` : **généré** par `tools/style-tech.mjs` (lancé par `npm run build` et `npm run style:sync`) :
  les règles de la section Sécurité du chariot (`#tab-theory`, `#theory`, `#sec-slide`) recopiées pour les
  sections à vignettes du chargeur (Techniques `#tab-tech`, Stabilité `#tab-stab`, Le poste `#tab-dash`).
  Ne pas le modifier à la main.
- Pages à vignettes (sections 4 et 5) : `buildPages(k, pages, quiz)` dans `src/main.js` (rangée de vignettes,
  vignette Quiz, page choisie réduite par `fitPage` pour tenir sans ascenseur).
- `app/chargeur.js` : paquet **généré** par `npm run build` à partir de `src/*.js` (ne jamais le modifier à
  la main, mais le valider).
- `src/data.js` (tous les textes : étapes, vignettes, signaux, pièces, symboles, stabilité, quiz, règles d'or,
  vérification), `src/illustrations.js` (SVG des vignettes, des signaux, des symboles et des schémas de
  stabilité), `src/loader.js` (modèle 3D, pièces nommées ; arêtes arrondies par `box()` et `plate()`, pneus arrondis partagés par
  `tireGeos()`, logos `decal()` : images `src/decal-*.webp` intégrées au paquet en data URL), `src/explore.js` (catalogue 3D, vue choisie de chaque pièce dans `SHOW` vérifiée par `npm run test:cadrage`, boutons de
  mouvement, quiz des pièces, vue « à hauteur des yeux » de chaque pièce), `src/cadrage.js` (fonction commune aux
  4 formations : zone 3D visible sous les panneaux, `setViewOffset` pour centrer la pièce dans cette zone, distance
  d'après la boîte, lancer de rayons contre le masquage ; la cible d'orbite = centre de la pièce), `src/home3d.js` (accueil : visite guidée lente
  sur le calque 7, copiée dans `#home-3d` : orbite de 50 s, plans rapprochés `CLOSE`, caméra suivie par ressort amorti,
  10°/s au plus ; l'image `assets/chargeur.webp`, refaite par `tools/capture-chargeur.js`, reste dessous en secours), `src/main.js` (application), `src/narrator.js`, `src/voice-text.js`, `src/typo.js`.
- Conduite libre (simulateur) : `src/sim.js` (boucle à pas fixe 1/120 s, caméras, tableau de bord, Équilibre,
  messages), `src/sim-physics.js` (direction articulée, traction, hydraulique, remplissage, stabilité), `src/sim-balance.js` (masses, centres de gravité, triangle de stabilité ; schéma `src/sim-balance-view.js`),
  `src/sim-yard.js` (cour, tas et aire de dépôt en grilles de hauteurs, camion), `src/sim-input.js` (clavier,
  manette, commandes à l'écran, manche tactile du godet), `src/gamepad.js` (repris du chariot). Messages : un seul
  emplacement (`Drive.say`) ; textes avec jetons `{B}`, `{P}`, `{E}`, `{R}`… remplacés selon l'appareil (aucun nom de
  touche sur écran tactile). Niveaux Initiation / Normal, missions (`DRIVE_MISSIONS`), pause et bilan dans `src/sim.js`. Monde : même repère que le modèle ; cap
  ψ + = virage à gauche. Toute nouvelle commande : clavier, manette, boutons à l'écran, `DRIVE_KEYS`
  (`src/data.js`, aide-mémoire et Outils) et README. Vérifier le sens (gauche = gauche de l'opérateur) par
  captures : `tests/interface.js` conduit le chargeur et vérifie le virage à gauche, le remplissage et le
  déversement.
  `tests/orientation.js` (`npm run test:orientation`, compris dans `npm test`) vérifie par projection à l'écran
  chaque vue des pièces (côté gauche = godet à gauche de l'écran), l'accueil, les trois caméras de conduite
  et le sens de chaque commande (clavier, manette, boutons). Toute nouvelle vue ou commande : l'y ajouter.
- Axes du modèle 3D : x vers l'avant (origine à l'articulation centrale), y vers le haut, z vers la droite de
  l'opérateur (porte et marches à gauche, -z). Pose : `lift` 0 à 1, `curl` en radians (+ = cavé), `steer` en radians.
- Image d'accueil `assets/chargeur.png` : `npm run capture` (site servi sur le port 8765), puis la convertir en
  `assets/chargeur.webp` (c'est le WebP qui est affiché ; logos aussi en WebP). Polices Barlow dans `assets/polices/`.
- Démarrage : `App` construit d'abord l'interface, puis la 3D (`ensure3D()`) après la première image ou à la
  première action. Toute fonction qui touche `app.machine`, `app.drive`, `app.explorer` hors d'un clic : appeler
  `ensure3D()` d'abord. Les tests attendent `app.ready3D`.
- Thème : classes `theme-cahier theme-sae` sur `body`. Classes d'état : `mobile`, `touch`, `with-nav`,
  `nav-open`, `compact`, `xp-catalog`, `xp-quiz`, `student`.

## Contenu

- Le PowerPoint de l'enseignant sert **seulement de plan des sujets** : ne pas en copier les images ni les
  erreurs. Les illustrations sont dessinées (SVG) ou tirées du modèle 3D.
- Références utilisées : LSST (art. 49, 51), RSST (art. 188.1 à 188.13, cadenassage), Code de sécurité pour
  les travaux de construction (art. 5.2.1, lignes électriques), ISO 3471 (ROPS), ISO 3449 (FOPS),
  ISO 14397-1 (charge nominale des chargeuses), ISO 6405 (symboles). Ne pas citer un article sans l'avoir vérifié.
- Valeurs numériques de stabilité : fiche technique type (`STAB_EXAMPLE`), à présenter comme exemple.

## Style partagé avec le chariot

1. `npm run style:check` (code 1 si le style du chariot a changé).
2. Si le style a changé : `npm run style:sync`, puis lire `docs/synchro-style.md` et reprendre les nouvelles
   classes dans `index.html` et `src/main.js`. Vérifier les captures de `npm test`.

Le flux `.github/workflows/style-chariot.yml` fait cette vérification chaque jour.

## Après chaque modification

1. `npm run build`.
2. `npm test` : compilation + test de l'interface (bureau, téléviseur, iPad : sections, vue 3D, quiz,
   vérification, panneaux sans chevauchement) + audit mobile (iPhone portrait et paysage). Playwright :
   `npm i --no-save playwright@1.63.0`. Regarder les captures `tests/captures/*.png` des pages touchées.
3. Si le modèle 3D change : vérifier les poses extrêmes (bras levé, godet déversé, articulation à 40°) et
   refaire l'image d'accueil (`npm run capture`).

## Publier (le propriétaire veut que chaque modification soit publiée)

Utiliser la commande `/publier` (`.claude/skills/publier/SKILL.md`) : version (`npm run version:bump`), tests,
commit, push, pull request vers `main`, **fusion**, puis vérification du déploiement GitHub Pages.

## Narration

Enregistrements MP3 dans `assets/voix/`, générés par `narration.yml` après chaque fusion dans `main`.
`tools/narration-texts.mjs` doit lister toutes les phrases passées à `speakPage()`.
`forVoice` ne lit pas les références entre parenthèses (LSST, RSST, ISO…).

## Ton et rédaction (français du Québec)

Règles de création : `/formation-ecran`. Pour tout texte destiné à l'apprenant, appliquer `/ste100-writer`
(`.claude/skills/ste100-writer/`, `references/francais-quebec.md`).
- Professionnel, bref ; vouvoiement ; s'adresse à l'apprenant (« Abaissez le godet au sol »).
- Le **pourquoi**, puis l'**action**. Mots clés en gras (`**…**`) dans les vignettes.
- Un terme pour une chose (liste en tête de `src/data.js`) : caver, déverser, godet, bras de levage…
- **Loi 101** : noms de touches et de commandes en français.

## Contraintes de l'environnement cloud

- GitHub : seulement `gh api` (REST). Pas de `gh pr`, pas de GraphQL.
- Si un heredoc est bloqué par le vérificateur (`.remove(`, `$$`), écrire le script dans un fichier puis l'exécuter.

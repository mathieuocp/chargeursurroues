# Formation chargeur sur roues — consignes pour les agents

Formation interactive « Conduite sécuritaire du chargeur sur roues » (Pavillon de l'Avenir, offerte par le
Service aux entreprises Kamouraska–Rivière-du-Loup) : vignettes de sécurité, chargeur articulé en 3D (pièces
nommées, levage, cavage, articulation), techniques de travail et signaux, stabilité et charge nominale, poste
de conduite (voyants et commandes), quiz, vérification journalière. Site statique publié par GitHub Pages
depuis `main`. Elle reprend la structure et le style du **simulateur de chariot élévateur**
(`mathieuocp/chariotelevateur`) : en cas de doute sur une interface, faire comme le chariot.
Le propriétaire dicte souvent ses retours à la voix (fautes de transcription possibles) : interpréter le sens.

## Structure

- `index.html` : toute la structure de la page (mêmes ID et classes que le chariot).
- `app/style-chariot.css` : **copie exacte** du style du chariot. Ne jamais la modifier à la main :
  `npm run style:sync` l'écrase. Les ajouts propres au chargeur et les couleurs SAE vont dans `app/style.css`
  (chargé après ; variables `--sae-marine`, `--sae-bleu`, `--sae-bleu-clair`, etc. ; classe `theme-sae`).
- `app/style-tech.css` : **généré** par `tools/style-tech.mjs` (lancé par `npm run build` et `npm run style:sync`) :
  les règles de la section Sécurité du chariot (`#tab-theory`, `#theory`, `#sec-slide`) recopiées pour le
  panneau du poste de conduite (`#tab-dash`, dans la vue des pièces). Ne pas le modifier à la main.
- **Sections, comme le chariot** (décision du propriétaire, lot 2) : 1 Sécurité, 2 Le chargeur, 3 Prévention, 4 Révision,
  puis le Simulateur.
  - **Prévention** (`#tab-demo`, comme les démonstrations du chariot) : films joués avec le vrai modèle et la vraie physique
    dans la cour du simulateur. Données et scripts : `src/films.js` (`FILMS` : segments, arrêts sur image, bon geste,
    « À retenir » ; `filmTexts()` pour la narration) ; lecteur : `src/prevention.js` (rendu dans `#pv-canvas`, ligne du
    temps, voix ; `advance(t)` et `camForce` servent aux tests). Une personne heurtée part et tombe dans le sens de la
    poussée : vitesse du point qui frappe, projetée sur la normale du contact (`knock`, demande 212) ; elle bute contre
    ce qui l'arrête (`roomBehind`). Films vus : `store 'films'` ; le quiz des films (`demo`) s'ouvre quand tous sont vus.
  - **Sécurité** = `SAFETY` (`src/data.js`) : cadre légal (`THEORY[0]`), fiches de stabilité (`STAB_SLIDES`, après le
    cadre légal comme Stabilité et Centre de gravité au chariot), règles (`THEORY`), techniques de travail (`TECH`, signaux
    compris), regroupées en 13 fiches de 5 points au plus (`fiche()`), dans quatre groupes (`SAFETY_GROUPS`, champ `grp`,
    titre et court quiz `theory-1` à `theory-4` par groupe, comme le camion-grue ; plan du 19 déc. 2026). Une fiche avec `fig` (vue de côté, vue arrière, poids du godet) montre un schéma à régler à la place du dessin
    (`stabFig`, `bindStab` dans `src/main.js`). Clés « À revoir » : `theory:<titre>` ; les anciennes `tech:` et `stab:`
    sont converties au chargement (`migrateTodo`). Quiz de la section : règles, stabilité, techniques et un signal.
  - **Le chargeur** : pièces 3D, puis la catégorie **Poste de conduite** (`#tab-dash` dans `#explore`, `openDash()` dans
    `src/explore.js` et `src/main.js` ; `buildPages('dash', …)`), à la place de la vue 3D ; quiz du poste dans le panneau.
    Comme le chariot : bouton de remise à zéro des pièces (`resetSeen`), « Quiz : nommer la pièce » et « Quiz 3D :
    trouver la pièce » (`startQuiz(true)`, `touchAnswer`). Hors catalogue (ordinateur étroit), la barre des mouvements
    se place en bas de la zone 3D et se cache s'il manque de place (`fitMoves`) ; l'aide du bas aussi (`fitHelp`).
  - **Révision** (comme le chariot) : le quiz de révision en haut, puis les dépliants « Suis-je prêt ? », « Les 10 règles
    d'or » (lues à l'ouverture), « Et après ? ».
- **Personnages** (demande 214) : `src/personnage.js` = copie exacte de celui du chariot (personnage commun, casque CSA Z94.1 avec visière, bandeau et serre-nuque). Ne pas le modifier ici : le changer au chariot, puis le recopier. Galerie : https://mathieuocp.github.io/chariotelevateur/partage/galerie.html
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
- Simulateur (conduite) : `src/sim.js` (boucle à pas fixe 1/120 s, caméras, tableau de bord, Équilibre,
  messages), `src/sim-physics.js` (direction articulée, traction, hydraulique, remplissage, stabilité), `src/sim-balance.js` (masses, centres de gravité, triangle de stabilité ; schéma `src/sim-balance-view.js`),
  `src/sim-yard.js` (cour, tas et aire de dépôt en grilles de hauteurs, camion), `src/sim-input.js` (clavier,
  manette, commandes à l'écran, manche tactile du godet), `src/gamepad.js` (repris du chariot). Messages : un seul
  emplacement (`Drive.say`) ; textes avec jetons `{B}`, `{P}`, `{E}`, `{R}`… remplacés selon l'appareil (aucun nom de
  touche sur écran tactile). Niveaux Initiation / Normal, missions (`DRIVE_MISSIONS`), pause et bilan dans `src/sim.js`. Monde : même repère que le modèle ; cap
  ψ + = virage à gauche. Toute nouvelle commande : clavier, manette, boutons à l'écran, `DRIVE_KEYS`
  (`src/data.js`, aide-mémoire et Outils) et README. Vérifier le sens (gauche = gauche de l'opérateur) par
  captures : `tests/interface.js` conduit le chargeur et vérifie le virage à gauche, le remplissage et le
  déversement.
- **Godet et gravier** (demande du 20 déc. 2026) : godet à plat, entrer dans le tas suffit à remplir le godet
  (`heldMax` : presque à ras à plat, comble cavé, vide lame vers le bas) ; `blade()` de `src/sim-physics.js` : en marche
  avant, ce que la lame coupe entre dans le godet tant qu'il a de la place, le reste est poussé devant la lame ; en marche
  arrière, la lame traîne le matériau et laisse une couche à sa hauteur (raclage, étendre). La grille du gravier fait
  32 m × 18 m (x de 7 à 39) : le matériau déposé ou étendu autour du tas reste au sol et se reprend à plat (hors des
  grilles, il disparaît encore : « renversé »). Test sans navigateur : `npm run test:raclage` (`tests/raclage.js`) ;
  captures : `npm run captures:raclage` (`tools/raclage-captures.js`, aussi en CI dans `tests/captures/raclage`).
  `tests/orientation.js` (`npm run test:orientation`, compris dans `npm test`) vérifie par projection à l'écran
  chaque vue des pièces (côté gauche = godet à gauche de l'écran), l'accueil, les trois caméras de conduite
  et le sens de chaque commande (clavier, manette, boutons). Toute nouvelle vue ou commande : l'y ajouter.
- Critères de parité 269 à 273 (déc. 2026) : démonstrations (films de Prévention, `src/pilote.js`) qui attendent la fin de la
  phrase dite (garde-fou 25 s), sans ralenti ; inspection en cartes dessinées (rangées pleines ou équilibrées : 4, 3 + 3) et
  fiche de départ d'un défi en images (`showBrief` : image, plan, consigne, commandes dessinées de `src/commandes-art.js`) ;
  **aucun score affiché** au simulateur (la note de `score()` reste interne : étoiles des défis en mode Individuel seulement, demande 276 ; le bilan n’a pas de verdict, il donne la liste « À améliorer », demande 275) ;
  la prochaine destination reste dans l'image (`shotSpec`, `src/sim-camera.js`) avec sa flèche et 3 chevrons au sol (`Targets`).
- **Édition 1.0 bêta** (demande 290, comme le chariot) : historique du navigateur (`initHistory()`, `histState()`, `histSync()`,
  `histPop()` de `src/main.js` : section dans l'adresse, Précédent ferme la fenêtre ouverte, met la conduite en pause) ; lecture
  guidée (`settings.readFocus`, `#opt-focus`, classe `reading` sur `.sec-text`) ; panneau Commandes en pictogrammes groupés par
  couleur (`KB_ROWS` de `src/sim-guide.js`) ; Révision : « Remettre les étapes en ordre » (`src/procedures.js`, source de chaque
  procédure en commentaire ; `startProcedure()`, écran `#proc`) ; durées des sections à l'accueil (`DUREES` de `src/data.js`,
  calculées par `node tools/durees.mjs`).
- **Narration toujours complète** (demande 282, les quatre) : rien d'automatique ne coupe une phrase (étape, phase, fenêtre
  « Démonstration terminée », invitation au quiz : `narrator.sayAfter`) ; la suite attend la fin de la voix (garde-fou selon la
  longueur et la vitesse). Seule une action du participant (Continuer, Arrêter, pause, Suivant, changement de page) coupe la voix.
  Démonstration : temps propre au pilote (`clk`, figé en pause), Continuer repart sans retour en arrière ; aucune consigne
  « appuyez sur Continuer ». Partout (téléphone, tablette, ordinateur), la phrase dite s'écrit dans le panneau « À faire
  maintenant » (`#dr-goal`, titre « Démonstration », petits boutons Arrêter et Continuer en pictogrammes avec infobulle ;
  `caption()` de `src/pilote.js`, `Pilot.text` lu par `syncNow()`), comme au pont roulant : aucune carte sur la scène.
  Test : `tests/visite-demo.js` (voix lente simulée ; phrase dans le panneau, aucune carte : iPhone, iPad, 1366).
- **Prévention : mises en situation crédibles et gros plan sur chaque geste** (demande 283, les quatre ; modèle : `src/demos.js`
  du chariot) : la cause vient d'une tâche normale (chargement, trajet d'un piéton d'un lieu de travail à un autre), jamais d'un
  geste « fait exprès ». Chaque arrêt sur image (élément manqué) a son `shot`, montré pendant l'arrêt ; chaque segment de la bonne
  version (sauf l'ouverture) a son `shot: { cam, at, d }` (bon geste). Caméras `near(at, from)` / `view(at, pos)` de
  `src/films.js` ; visage de l'opérateur : `FACE`, tête tournée par `ctx.look(a)`. Fondu de 0,9 s entre deux vues (`FADE`) ;
  la scène repart 1 s après la phrase d'un arrêt avec gros plan, 0,6 s sinon ; reprise de 5 s au plus. Test : `tests/films.js`
  (`npm run test:films`) ; captures : `node tools/films-captures.js <dossier>`.
- Conduite sur ordinateur (point C3 du guide de la signature ; `layoutDesk()` de `src/sim.js`, modèle du chariot et du pont) :
  deux colonnes de même largeur (`COL_MAX` 342 px au plus, `COL_PCT` 27 %, variable `--col-w`, classe `#drive.desk`). Gauche :
  « À faire maintenant » (`#dr-goal` : objectif, étapes faites cochées `#dr-log`, étape en cours), Commandes de l'exercice
  (`#dr-cmd`, déplacé dans `#dr-left` ; lignes filtrées par `exerciseTokens()` de `src/sim-guide.js`), Godet et Équilibre en bas.
  Droite : boutons, plan, aide à l'approche (`Approach.place`). Hauteur insuffisante : liste des étapes réduite, Commandes qui
  défilent, Équilibre caché, puis Commandes repliées d'elles-mêmes ; la visite guidée déplie le panneau qu'elle présente
  (`tourPanel`). Écran tactile et téléphone : `fitLeft` et `fitCmd`. Test : `tests/interface.js`.
- Plan « Objectif » (demande 277 ; `objective()` dans `src/sim.js`, `showObjective` dans `src/sim-camera.js`) : **une seule
  fois, au départ du défi** (pose calculée après la visite guidée ; toute commande l'interrompt). À chaque nouvelle destination
  (demande 281), la caméra ne bouge pas : `cueDest()` affiche « Prochaine destination : … » avec le pictogramme de la cible
  (`say(…, ico)`), la cible du plan pulse plus fort 3 s (`destCue`, `Minimap`) et la consigne « À faire maintenant » s'allume
  une fois (`.dr-now.dest-new` ; `.dest-still` si les animations sont réduites ou figées). Test : `tests/interface.js`.
- Textes (guide de la signature, F12) : `npm run textes` écrit `docs/textes-formation.md` (tous les textes, règles d'écriture en tête, mots à surveiller). Relancer après tout changement de texte.
- Images des cartes des défis (`assets/cartes/ex-<id>.jpg`, demande 286, les quatre) : rendues depuis la démonstration de chaque défi par `npm run cartes` (avec `assets/conduite.jpg`, carte « 3 · Pratiquer ») (`tools/cartes.js`, moment et caméra dans `PLANS`). À relancer après toute modification du décor 3D (chantier, camion, trémie, rampe, personnages, modèle du chargeur `src/loader.js` ; refaire aussi `npm run capture` et `npm run icones`) : critère « Images des cartes à jour » de la grille de parité.
- Plein écran et application web (demande 284, les quatre) : `app/plein-ecran.js` = **module commun**, copie exacte dans les
  quatre (le modifier dans une formation, puis le recopier dans les quatre ; il ne lit que le document : titre, icône, variables des thèmes).
  Ordinateur, Android, iPad : API plein écran ; iPhone : le bouton plein écran (`.fs-btn`) ouvre l'aide en images « Sur l'écran
  d'accueil » (téléphone : aussi la ligne « Plein écran » de la feuille Options, `.pe-row`, ajoutée par le module) ; lancée depuis l'icône (`app.webmanifest`, `display: fullscreen`), le bouton est caché. Icônes `assets/app/`
  (`npm run icones`, `tools/icones-app.js`, rendu de l'accueil 3D). Test : `npm run test:plein-ecran` (`tests/plein-ecran.js`).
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
- Références utilisées : LSST (art. 49, 51), RSST (art. 195 à 207, cadenassage), Code de sécurité pour
  les travaux de construction (art. 5.2.1, lignes électriques), ISO 3471 (ROPS), ISO 3449 (FOPS),
  ISO 14397-1 (charge nominale des chargeuses), ISO 6405 (symboles). Ne pas citer un article sans l'avoir vérifié.
- Valeurs numériques de stabilité : fiche technique type (`STAB_EXAMPLE`), à présenter comme exemple.

## Parité avec le chariot (lot 1, décembre 2026)

- **Apparences** Nuit (par défaut), Classique, Claire : `settings.look`, `settings.lookChosen`, `applyLook()` (classes
  `theme-nuit` / `theme-clair` sur `body`). Fichiers : `app/theme-clair.css` et `app/theme-nuit.css` (copies du chariot,
  `npm run style:sync`), `app/style-tech-themes.css` (généré par `tools/style-tech.mjs`), `app/theme-nuit-chargeur.css`
  (première partie générée par `npm run theme:nuit` = `tools/theme-nuit.cjs` à partir de `app/style.css` ; retouches à la
  main en fin de fichier). La 3D et la conduite (HUD) ne changent pas. Toute modification de style se vérifie dans les trois.
- **Accueil** : `LEVELS` (`src/data.js`) : « Je découvre », « J'utilise déjà » (test de classement `quizBase('placement')`,
  puis quiz des pièces ; `placementResult()`), formateur dans Réglages (`setStudent`). `resumeStep()` : « Reprendre la section… ».
- **À revoir** : `progress.todo` ; clés `theory:<titre>`, `tech:<titre>`, `stab:<page>`, `dash`, `discover`, `part:<id>`
  (champ `r` des questions de `QUIZ`). Quiz non bloquants (`renderQuiz`, quiz des pièces dans `src/explore.js`).
- **Rail** : `#nav-fold`, `body.nav-rail`, `setNavRail()` (mémorisé sous `navRail`). **Téléphone** : `src/phone-ui.js`
  (barre du bas Cours, Simulateur, Narration, Options). **Réglages** : six `details.set-sec` dans `#tab-help`.
- Fiches : `SLIDE_NEXT` dit à la fin de chaque fiche sauf la dernière (listé dans `tools/narration-texts.mjs`).
- Captures de contrôle : `npm run test:parite` (`tests/captures-parite.js`, 4 écrans × 3 apparences, dans
  `tests/captures/parite/`).
- Sections regroupées comme le chariot (demande 13, décision du propriétaire) : voir « Sections, comme le chariot ».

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
   Timonerie du godet (vérin, levier, biellette) : `npm run test:timonerie` (`tests/timonerie-godet.js`, sans navigateur)
   parcourt toutes les poses et vérifie que rien n'entre dans le godet (marge 0,1 m) ; à garder vert après toute retouche.

## Publier (le propriétaire veut que chaque modification soit publiée)

Utiliser la commande `/publier` (`.claude/skills/publier/SKILL.md`) : version (`npm run version:bump`), tests,
commit, push, pull request vers `main`, **fusion**, puis vérification du déploiement GitHub Pages.

**Homogénéité des quatre formations** (demandes 198 et 199 du chariot) : regrouper les petites corrections et publier une seule fois par série. À la fin de chaque série, faire le tour des demandes marquées « les quatre » ou « toutes » dans le registre du chariot (mathieuocp/chariotelevateur, messagerie/demandes.md ; copie locale /home/user/chariotelevateur) et appliquer ici celles qui ne le sont pas encore.

## Narration

Enregistrements MP3 dans `assets/voix/`, générés par `narration.yml` après chaque fusion dans `main`.
`tools/narration-texts.mjs` doit lister toutes les phrases passées à `speakPage()`.
`forVoice` ne lit pas les références entre parenthèses (LSST, RSST, ISO…).

## Compétences communes aux quatre formations (compte claude.ai)

Les règles d'écriture et de création communes au chariot élévateur, au pont roulant, au chargeur sur roues
et au camion-grue sont dans un seul module, `redaction-formation-fr`, enregistré dans les compétences du
compte claude.ai (une seule source, mise à jour une fois pour les quatre dépôts) :
- **`/redaction-formation-fr`** : à appeler pour tout texte de formation (fiche, narration, quiz, bilan,
  consigne, légende, accueil), qu'on le crée ou qu'on le révise ;
- **`/formation-ecran`** (du même module) : pour concevoir ou mettre en page une section, une démonstration,
  un modèle 3D ou une nouvelle formation.

Ce dépôt garde seulement ce qui lui est propre : la terminologie de la machine (`/ste100-writer`,
`references/francais-quebec.md`), `/publier`, `docs/qualite/suivi.md` et `tools/qualite/extraire.mjs`.
En cas de différence, ce CLAUDE.md l'emporte.

## Ton et rédaction (français du Québec)

Terminologie de la machine : `/ste100-writer` (`.claude/skills/ste100-writer/`, `references/francais-quebec.md`).
- **Priorité : la qualité des textes, égale dans les quatre formations** (demande 200). Le propriétaire est satisfait du ton actuel : on le garde, sans changer le vocabulaire pour rien. Le but : un texte facile à comprendre, qui a du sens, cohérent avec les images et la narration, et branché sur le marché du travail. L'**intention** est bienveillante, pas le ton : les consignes restent directes. La conversation « Qualité rédactionnelle » veille à cette qualité dans les quatre formations. On ne passe plus par Copilot ni par les fichiers Excel de textes.
- **Ton de la CNESST, adressé au participant** (demande 157) : le ton des guides de la CNESST (`docs/sources/`), neutre, factuel,
  précis, mais avec « vous » et l'impératif (« Vérifiez l'angle… »), jamais l'infinitif. **Chaque consigne est suivie de sa raison
  technique** : « Gardez l'élingue loin des coins vifs. Un coin vif coupe les fibres. » Le risque se nomme avec le mot exact
  (renversement, coincement, rupture, chute de la charge, électrisation), comme un fait, sans dramatiser ; pas de « mort », « décès »,
  « accident mortel », ni de récit à sensation.
- Professionnel, bref ; vouvoiement ; s'adresse au participant (« Abaissez le godet au sol »).
- Le **pourquoi**, puis l'**action**. Mots clés en gras (`**…**`) dans les vignettes.
- Un terme pour une chose (liste en tête de `src/data.js`) : caver, déverser, godet, bras de levage…
- **Loi 101** : noms de touches et de commandes en français.
- **Chaque fait vient d'une source consultée** (demande 187 du chariot, les quatre formations) : une exigence, une valeur, une fréquence ou un article se vérifie dans docs/sources/ (titre et page) ou dans le texte officiel. Sans source, on ne l'écrit pas comme une exigence : on dit qui décide (l'employeur, le fabricant) ou on le retire. Les textes suivent aussi les consignes du formateur, transmises par le propriétaire.

## Contraintes de l'environnement cloud

- GitHub : seulement `gh api` (REST). Pas de `gh pr`, pas de GraphQL.
- Si un heredoc est bloqué par le vérificateur (`.remove(`, `$$`), écrire le script dans un fichier puis l'exécuter.

## Taille du texte (A− / A+) : le menu ne grossit pas avec le contenu (consigne du propriétaire)

Les boutons A− / A+ agrandissent le **contenu** des pages, pas le menu de gauche.

- **Menu de gauche, deux paliers seulement** : taille normale (100 %) jusqu'au palier suivant inclus (115 %) ;
  plus petit seulement si l'écran l'exige (taille automatique sous 100 %). À 130 % et à 150 %, le menu a
  **une seule et même taille**, un peu plus grande (115 %). Il ne suit jamais le pourcentage au-delà.
- **Le contenu grossit à chaque palier** (titres, paragraphes, fiches, cartes, images).
- **Le texte du contenu n'est jamais plus petit que celui du menu.** Une page qui se réduit pour tenir dans
  l'écran (accueil, fiches) s'arrête à la taille du menu ; s'il manque de place, la page défile.
- Vérifier à 100 % et à 150 %, sur un grand écran (1920 × 1080) et un petit portable (1366 × 768) :
  mesurer la taille réelle du texte (taille de police × zoom) du menu et des pages.
- Style du menu : simple, carré, clair, sans effet à la mode (l'instructeur le veut ainsi).
- Ici : `applyLook()` (`src/main.js`) fixe `--ui-scale` (contenu) et `--nav-scale` (menu, `NAV_BIG` = 1,15) ;
  `#side-nav` prend `--ui-scale: var(--nav-scale)` (`app/style.css`) ; `navTextPx()` et `slideZMin()` donnent le plancher
  de `fitHome()` et de l'ajustement des fiches.

## Images d'abord (consigne du propriétaire, prioritaire)

Une image claire vaut mille mots, et c'est un langage universel. Les participants ne lisent pas tous bien
le français ; certains ont des difficultés en lecture. La formation est utilisée dans une école : elle
enseigne (enseignement explicite), ce n'est pas un simple mode d'emploi.

- **L'image remplace le texte** partout où elle peut le faire : interface, fiches, consignes, commandes,
  bilans. Le texte reste pour ce qui ne se dessine pas (articles de loi, normes, définitions).
- **Une image qui démontre** quelque chose : la situation, le geste, la pièce, le bon et le mauvais
  exemple. Jamais un logo générique ni une icône décorative.
- **Commandes** : montrer le dessin de la commande (manette, clavier, pupitre) avec la fonction dessinée
  sur chaque bouton. Au clavier, la voix et l'aide nomment aussi la touche dans une phrase (« Le moteur, touche M. »,
  « les touches R, F, T et G ») : un repère pour la mémoriser (demande 70 du chariot, décision commune D19).
- **À l'écran, seulement l'essentiel** : pas de remplissage, pas de mots superflus (« Aide du
  simulateur », « Voici… »), pas de notes de programmeur ni de reprise des consignes du propriétaire.
  Le titre d'une fiche = le titre de ce qu'elle montre.
- Avant de publier, relire chaque texte affiché : peut-il devenir une image ? peut-il perdre la moitié
  de ses mots ?

## Corrections de texte des formateurs (demande 274, les quatre formations)

`app/correcteur.js` : **copie exacte** du module du chariot (le modifier au chariot, puis le recopier dans les quatre). Réglages › Avancé
(camion : Réglages) › « Corriger les textes » : le formateur touche un texte, le corrige, puis exporte un fichier
`corrections-<dépôt>-<version>-<date>.md` (formation, version, endroit, Avant, Après ; mêmes données en JSON à la fin).
Pour appliquer un fichier reçu : chercher chaque texte « Avant » dans `src/` (ou `index.html`) ; s'il a changé depuis la version
indiquée, ajuster la correction au texte actuel (garder l'intention du formateur) ; respecter les règles de rédaction ; puis
`npm run build`, tests, textes et narration, et publier. Signaler au propriétaire toute correction non appliquée et pourquoi.

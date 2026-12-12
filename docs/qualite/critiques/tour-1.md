# Critique du tour 1 — chargeur sur roues (branche `claude/qualite-textes`)

Critique indépendant (jury). Angle du tour : **phrase et norme** (construction, cohésion, OQLF) ; toute la grille est notée.
Textes : `node tools/qualite/extraire.mjs` (831 textes) et `--tout` (1 067). Mesure : `analyse.py` du chariot (dernière version).
Comparaison avant/après : `git diff origin/main...HEAD -- src index.html` (9 fichiers, 386 lignes changées) et extraction de
`origin/main` mise en regard, texte par texte.

Note : `docs/qualite/suivi.md` n'a pas pu être lu après la notation (lecture refusée par l'environnement). Les décisions de
l'auteur n'ont donc pas été confrontées à ses raisons ; chaque point ci-dessous se juge sur le texte seul.

## 1. Notes

| Critère | Note | Commentaire bref |
|---|---|---|
| A1 Longueur moyenne | 8,0 / 8 | 10,0 mots par phrase, écart-type 4,3 |
| A2 Phrases longues | 7,1 / 8 | 2 % au-delà de 20 mots (20 phrases) |
| A3 Tournures | 4,5 / 8 | 87 passifs probables (surtout des états décrits, souvent justifiés), 222 « nominalisations » (beaucoup de faux positifs : *la ceinture*, *l'articulation*) |
| A4 Ton | 8,0 / 8 | aucun mot alarmiste ni de reproche |
| A5 Forme | 7,1 / 8 | 13 négations, 14 symboles (×, =, t/m³ dans le quiz) |
| **A** | **34,7 / 40** | |
| B1 Phrase complète | 8 / 10 | |
| B2 Cohésion | 8 / 10 | |
| B3 Ton de manuel | 8,5 / 10 | |
| B4 Langue et norme | 7 / 10 | |
| B5 Pédagogie de sécurité | 7 / 10 | |
| B6 Écoute | 8 / 10 | |
| **B** | **46,5 / 60** | |
| **Total** | **81,2 / 100** | cible 90 ; deux critères B sous 8 (B4, B5) |

### Justification des notes B (citations exactes)

**B1 — 8.** Le travail de fond est fait : les fiches de symboles, l'inspection et les signaux sont devenus des phrases complètes
au sujet visible.
- Réussi : `SIGNALS.lever.d` « Le signaleur lève l'avant-bras à la verticale, index vers le haut, et fait de petits cercles avec la main. »
- Réussi : `SYMBOLS.cavage.d` « Le levier de cavage a trois positions : caver vers l'arrière, neutre et déverser vers l'avant. »
- Reste télégraphique : `index.html:l199` « Quiz de révision : réponse seul, discussion en groupe, puis la réponse. Objectif : 80 %. »
- Phrase incomplète : `QUIZ.36(dash).a.0` « J'arrête la machine en lieu sûr et j'avise » (aviser qui ?).

**B2 — 8.** Les liens sont presque toujours justes (*puis, ensuite, donc, alors*) et les paragraphes se lisent d'un trait.
Trois défauts récurrents : une formule en boucle, deux charnières mal choisies, une suite illogique.
- Boucle : `THEORY.10.d`, `TECH.1.d`, `TECH.5.d`, `TECH.6.d` ouvrent tous leur 2e phrase par « De plus, ».
- Charnière fausse : `QUIZ.35(stab).e` « Ainsi, 3,1 m³ de sable mouillé pèsent environ 6,5 t » (*ainsi* annonce une conséquence, ici c'est un exemple) ; `QUIZ.27(tech).e` « Or, l'eau abîme le système d'injection. » (*or* : mot rare, ton de démonstration).
- Suite illogique : `THEORY.11.p.3` « …puis arrêtez-le et retirez la **clé**. » suivi de `THEORY.11.p.4` « Arrêtez le moteur avant de quitter la cabine, sauf si… » (le moteur est déjà arrêté).

**B3 — 8,5.** Ton neutre, vouvoiement, aucune alarme ; les reformulations positives sont naturelles.
- Réussi : `THEORY.6.p.4` « Circulez **seul** dans la cabine, et réservez le godet aux matériaux. »
- Réussi : `sim.js:l781` « La ceinture n'était pas bouclée. Bouclez-la avant de rouler : elle vous garde dans l'espace protégé de la cabine. »
- Écart : `THEORY.5.img` et `QUIZ.5(theory).e` « espace de survie » (évoque la mort, alors que `THEORY.5.d` dit « espace protégé »).
- Écart : titres de bilan `sim.js:pedestrian@778` « Le chargeur a touché un piéton », `side@778` « Le chargeur se renverse sur le côté » : le titre nomme l'incident.

**B4 — 7.** Peu de fautes, mais plusieurs écarts de norme et de décisions communes.
- D8 non respectée : `STEPS.discover.lead` « …nommer les pièces principales du chargeur… » ; `READY.1` « Je nomme les pièces principales… » ; bouton `explore.js` « ★ Principales ».
- D3 non respectée : `QUIZ.1(theory).a.3` « Un opérateur d'expérience, à votre choix ».
- *Débuter* transitif (critiqué ; design.quebec : *débuter une tâche → commencer*) : `LEVELS.decouvre.start` « Débuter la section 1 ».
- Virgule devant *et* entre deux impératifs courts : `TECH.0.p.2` « Adaptez la vitesse au terrain, et ralentissez avant les virages. » (même tour dans une douzaine de textes, liste en P3).
- Nombres de zéro à neuf : la règle n'est pas tenue (OQLF : « adopter une règle et s'y tenir ») : `THEORY.3.p.0` « 2 mains et 1 pied » mais `THEORY.3.img` « trois points d'appui » ; `PARTS.essieuAr.d` « les 4 roues » mais `PARTS.roues.d` « quatre grandes roues ».
- `illustrations.js:l427` « ligne de basculement (roue avant à axe de l'essieu arrière) » : articles manquants.

**B5 — 7.** Le corps des vignettes suit bien risque → gestes, et les gestes positifs sont précis. Mais le gabarit « titre = le bon
geste » n'est appliqué qu'à 3 vignettes sur 22, et quelques textes finissent sur le mécanisme ou sur le risque.
- Titre-notion : `THEORY.10.t` « Hydraulique, chaleur et incendie » ; `TECH.1.t` « Chargement au tas » ; `TECH.4.t` « Front de taille et surplomb ».
- Bon modèle à généraliser : `THEORY.4.t` « Démarrer assis, ceinture bouclée » ; `THEORY.9.t` « Pentes : côté lourd en haut ».
- Fin sur le mécanisme : `THEORY.9.p.5` « …Au **point mort**, ce frein moteur disparaît. » ; fin sur le risque : `DRIVE_RULES.5` « …peut renverser le chargeur sur le côté. »
- Chiffre détaché de sa grandeur : `index.html:l366` « Un godet comble de gravier pèse 105 % » ; `QUIZ.24(tech).e` « Une lame usée de 10 % ».

**B6 — 8.** Mots courants, termes du métier gardés et souvent expliqués (« **Cavez** le godet, c'est-à-dire roulez-le vers l'arrière »).
Restent des pronoms ambigus et quelques mots rares non expliqués.
- Pronom ambigu : `THEORY.5.p.1` « La structure **FOPS** de la cabine la protège contre la chute d'objets » (*la* = la cabine ou la personne ?).
- Pronom sans antécédent : `WELCOME_VOICE` « Vous y verrez les règles de sécurité… » (*y* suit « Le chargeur est une machine lourde… »).
- Mot rare non expliqué : `PARTS.timonerie.d` « Cette timonerie donne une grande force d'arrachement. » ; `TECH.6.p.2` « crochets avec linguet ».
- Distracteur obscur : `QUIZ.33(stab).a.3` « Je garde la charge du sol plat ».

## 2. Barrières

| # | Barrière | Verdict | Détail |
|---|---|---|---|
| 1 | Valeur, référence légale, règle de sécurité | **NON LEVÉE (1 point)** | Toutes les valeurs et références sont intactes (comparaison des nombres et des références avant/après : aucune perte ; « 0, I, II » de la clé retiré, sans effet : le dessin ne les montre pas). **Mais** la définition normative des mots-indicateurs (ISO 3864-2, ANSI Z535.4, cités dans `THEORY.1.d`) a perdu son critère : DANGER = la blessure arrive si la situation n'est pas évitée ; AVERTISSEMENT = elle **peut** arriver. Nouveau texte : `THEORY.1.p.0` « ce mot signale le niveau de risque le plus élevé », `THEORY.1.p.1` « ce mot signale un risque élevé ». Le participant ne peut plus distinguer les deux. Même perte dans `QUIZ.2(theory).e` et `QUIZ.3(theory).a.2` / `a.3`. Correction P1-2. |
| 2 | Terme du métier | levée | Aucun terme perdu. *opérateur* → *personne aux commandes* (D3) ; *cabine ROPS* → *structure ROPS de la cabine* (plus juste). Godet, bras de levage, vérin de cavage, timonerie, essieu oscillant, contrepoids, flottement : gardés. |
| 3 | Texte ≠ image | levée | Vérifié dans `src/illustrations.js` : `troisPoints` (deux mains sur la main courante, cercles 1-2-3) ↔ `THEORY.3.img` ; `angleMort` (zone arrière la plus grande : environ 33 unités contre 15 à l'avant) ↔ `THEORY.6.img` ; `camion` (cycle en V, godet à côté de la cabine) ↔ `TECH.3.img` ; `ceinture` (F/N/R, P) ↔ `THEORY.4.img`. Une incohérence logique, pas d'image : `THEORY.3.p.2` (P1-6). |
| 4 | Consignes du propriétaire et décisions communes | **NON LEVÉE (3 points)** | (a) **D8** : « pièces principales » au lieu de « pièces clés », 10 endroits (`data.js:21`, `data.js:525`, `explore.js:126, 127, 131, 154, 182, 215, 589`, `main.js:272`) ; (b) **D2** : guide de séance à l'infinitif (`index.html` l194–l200 : « Présenter une vignette à la fois. Faire décrire l'image… ») ; (c) **D3** : `QUIZ.1(theory).a.3` « Un opérateur d'expérience ». Préexistant, hors diff : `index.html:l361` nomme des touches dans une phrase (« la main gauche sur R, F, T et G »), contraire au CLAUDE.md du dépôt (« Pas de noms de touches dans une phrase ») ; à signaler, la phrase est dans l'aide-mémoire du clavier. |
| — | Chaînes utilisées comme clés | levée | Les identifiants de `say()` sont inchangés ; aucun test ne vérifie un texte modifié ; les illustrations sont liées par `ill`, pas par le titre ; `forVoice` ajoute ROPS et FOPS aux sigles gardés (lecture épelée, voulue). Les enregistrements se refont seuls (clé = empreinte du texte). |

## 3. Corrections nécessaires pour atteindre 90

Estimation : P1 + P2 → B ≈ 53 à 54 ; A ≈ 35,5 à 36,5 avec P3 (phrases longues, « permet », « procédure ») → total ≈ 89 à 91.
Les P3 sont donc nécessaires aussi. Les ids sont ceux de `extraire.mjs`.

### Priorité 1 — barrières et défauts qui coûtent le plus (12)

| # | id | Phrase actuelle | Réécriture proposée | Critère |
|---|---|---|---|---|
| 1 | `data.js:21` (`STEPS.discover.lead`), `data.js:525` (`READY.1`), `explore.js` l126, l127, l131, l154, l182, l215, l589, `main.js:272` ; commentaires `explore.js:2`, `data.js:344` | « pièces principales », « ★ Principales », « Pièce principale », « principales vues » | « pièces clés », « ★ Pièces clés », « Pièce clé », « pièces clés vues » ; `READY.1` : « Je nomme les pièces clés du chargeur et j'explique leur rôle. » ; `index.html:l195` « Insister sur les pièces ★ » → « Insistez sur les pièces clés ★. » | Barrière 4 (D8), B4 |
| 2 | `THEORY.1.p.0` | « **DANGER** (rouge) : ce mot signale le niveau de risque le plus élevé pour une personne. » | « **DANGER** (rouge) : ce mot signale le risque le plus élevé. La personne se blesse si elle reste dans cette situation. » | Barrière 1, B5 |
| 3 | `THEORY.1.p.1` | « **AVERTISSEMENT** (orange) : ce mot signale un risque élevé pour une personne. » | « **AVERTISSEMENT** (orange) : ce mot signale un risque élevé. La personne peut se blesser si elle reste dans cette situation. » | Barrière 1 |
| 4 | `QUIZ.2(theory).e` | « DANGER signale le niveau de risque le plus élevé pour une personne. AVERTISSEMENT vient ensuite, puis ATTENTION, qui signale un risque de blessure légère ou modérée. » | « Avec DANGER, la blessure arrive si la situation reste la même. Avec AVERTISSEMENT, elle peut arriver. ATTENTION signale un risque de blessure légère ou modérée. » | Barrière 1 |
| 5 | `QUIZ.3(theory).a.2`, `a.3` | « Un risque élevé pour une personne » ; « Le niveau de risque le plus élevé » | « Un risque possible de blessure sérieuse » ; « Un risque certain de blessure sérieuse » (distracteurs alignés sur le critère rétabli) | Barrière 1, B6 |
| 6 | `index.html` l194–l200 (guide de séance) | « Présenter une vignette à la fois. Faire décrire l'image avant de lire le texte. Quand toutes les vignettes sont vues, faire le quiz de la section. » (et l195–l200, même tour) | « Présentez une vignette à la fois. Faites décrire l'image avant de lire le texte. Quand le groupe a vu toutes les vignettes, faites le quiz de la section. » Même passage à l'impératif pour l195 (« Faites nommer la pièce allumée… »), l196, l197, l198, l200 (« Faites l'inspection avant usage en groupe… Rappelez que la pratique se fait ensuite sur un vrai chargeur. ») | Barrière 4 (D2), B1 |
| 7 | `index.html:l199` | « Quiz de révision : réponse seul, discussion en groupe, puis la réponse. Objectif : 80 %. » | « Chaque personne répond seule, puis le groupe discute avant de voir la réponse. Visez 80 %. » | Barrière 4 (D2), B1, B4 |
| 8 | `QUIZ.1(theory).a.3` | « Un opérateur d'expérience, à votre choix » | « Un conducteur d'expérience, à votre choix » | Barrière 4 (D3), B4 |
| 9 | Titres des vignettes `THEORY.*.t` et `TECH.*.t` (19 titres-notions) | « Formation et manuel de l'opérateur » ; « Messages de sécurité » ; « Équipements de protection » ; « Monter et descendre de la cabine » ; « Piétons et angles morts » ; « Articulation centrale » ; « Lignes électriques et terrain » ; « Hydraulique, chaleur et incendie » ; « Stationnement et arrêt » ; « Entretien, graissage et cadenassage » ; « Position de transport » ; « Chargement au tas » ; « Creusage et nivellement » ; « Chargement d'un camion » ; « Front de taille et surplomb » ; « Travail avec des fourches » ; « Bras de manutention » ; « Signaux du signaleur » ; « Fin de quart et ravitaillement » | « Connaître sa machine et son manuel » ; « Lire les autocollants de sécurité » ; « Porter l'équipement de protection » ; « Monter et descendre face à la machine » ; « Garder les piétons hors du rayon d'action » ; « Rester hors de l'articulation, moteur en marche » ; « Garder ses distances des lignes électriques » ; « Chercher une fuite avec un carton » ; « Stationner godet au sol, clé retirée » ; « Cadenasser avant l'entretien » ; « Rouler godet bas et cavé » ; « Entrer dans le tas en ligne droite » ; « Creuser et niveler par petits mouvements » ; « Charger à côté de la cabine du camion » ; « Abattre un surplomb à partir du haut » ; « Charge contre le talon, fourches basses » ; « Lever à la verticale, loin des personnes » ; « Suivre un seul signaleur » ; « Faire le plein en fin de quart ». Le mot de vignette (`w`) ne change pas. | B5 (gabarit « titre = bon geste »), B3 |
| 10 | `THEORY.3.p.2` | « Gardez les mains libres : placez vos objets dans la cabine avant de monter. » | « Gardez les mains libres : faites-vous passer vos objets une fois assis dans la cabine. » (on ne peut pas poser un objet dans la cabine avant d'y monter ; l'ancien texte disait « passez-le ») | B1, B5 (fait juste) |
| 11 | `THEORY.5.p.1` ; `PARTS.cabine.d` | « La structure **FOPS** de la cabine la protège contre la chute d'objets (ISO 3449). » ; « Elle la protège aussi contre la chute d'objets : c'est la structure FOPS. » | « La structure **FOPS** de la cabine protège aussi cette personne contre la chute d'objets (ISO 3449). » ; « La cabine protège aussi cette personne contre la chute d'objets : c'est la structure FOPS. » | B6 (pronom ambigu), B1 |
| 12 | `THEORY.11.p.3` + `p.4` | « Laissez tourner le moteur au ralenti quelques minutes, puis arrêtez-le et retirez la **clé**. » / « Arrêtez le moteur avant de quitter la cabine, sauf si la procédure du site prévoit une autre façon de faire. » | p.3 : « Laissez tourner le moteur au ralenti quelques minutes, puis arrêtez-le et retirez la **clé**. » p.4 : « Si la procédure du site demande de laisser le moteur en marche, suivez cette procédure. » | B2 (suite illogique) |

### Priorité 2 — norme, cohésion, pédagogie (33)

| # | id | Phrase actuelle | Réécriture proposée | Critère |
|---|---|---|---|---|
| 13 | `LEVELS.decouvre.start`, `connais.start`, `experimente.start` | « Débuter la section 1 » ; « Débuter le quiz Sécurité » ; « Débuter le quiz de révision » | « Commencer la section 1 » ; « Commencer le quiz Sécurité » ; « Commencer le quiz de révision » | B4 (*débuter* transitif critiqué) |
| 14 | `THEORY.5.img` ; `QUIZ.5(theory).e` | « La structure ROPS garde un espace de survie autour du siège… » ; « La structure ROPS garde un espace de survie autour du siège… » | « La structure ROPS garde un espace protégé autour du siège… » (même mot que `THEORY.5.d`) | B3, B6 (un concept = un mot) |
| 15 | `WELCOME_VOICE` | « Vous y verrez les règles de sécurité, les pièces du chargeur, les techniques de travail et la stabilité. » | « Dans cette formation, vous verrez les règles de sécurité, les pièces du chargeur, les techniques de travail et la stabilité. » | B6 (pronom sans antécédent) |
| 16 | `THEORY.9.p.5` | « En descente, gardez une marche **engagée** : le frein moteur retient la machine. Au **point mort**, ce frein moteur disparaît. » | « Au **point mort**, le frein moteur ne retient plus la machine. En descente, gardez donc une marche **engagée**. » | B5 (le geste à la fin) |
| 17 | `DRIVE_RULES.5` | « Ralentissez **avant** le virage. Un virage rapide avec le godet levé peut renverser le chargeur sur le côté. » | « Un virage rapide avec le godet levé peut renverser le chargeur sur le côté. Ralentissez **avant** le virage. » | B5 |
| 18 | `index.html:l366` | « Un godet comble de gravier pèse 105 % : la marge prévue par le fabricant pour les bosses, les freinages et les virages diminue alors. » | « Un godet rempli en dôme de gravier porte 105 % de la charge nominale. La marge prévue pour les bosses, les freinages et les virages diminue alors. » | B5 (chiffre attaché), B6 (*comble*), A2 |
| 19 | `QUIZ.24(tech).e` | « Une lame usée de 10 % perd une grande partie de sa résistance. » | « Une lame qui a perdu 10 % de son épaisseur perd une grande partie de sa résistance. » | B5 (chiffre attaché) |
| 20 | `THEORY.10.d`, `TECH.1.d`, `TECH.5.d`, `TECH.6.d` | « De plus, les pièces du moteur… » ; « De plus, un godet mal rempli… » ; « De plus, une fourche usée… » ; « De plus, une charge suspendue… » | Garder « De plus » une fois au plus. `THEORY.10.d` : « Les pièces du moteur sont aussi assez chaudes pour enflammer… » ; `TECH.1.d` : « Un godet mal rempli demande aussi plus de voyages. » ; `TECH.5.d` : « Une fourche usée peut aussi **casser**. » ; `TECH.6.d` : « Une charge suspendue **balance** aussi. » | B2 (boucle) |
| 21 | `QUIZ.35(stab).e` | « Ainsi, 3,1 m³ de sable mouillé pèsent environ 6,5 t, soit plus que la charge nominale. Rouler lentement laisse le godet trop lourd. » | « Par exemple, 3,1 m³ de sable mouillé pèsent environ 6,5 t, soit plus que la charge nominale. Rouler lentement ne change pas ce poids : remplissez moins le godet. » | B2 (charnière), B5 (geste final) |
| 22 | `QUIZ.27(tech).e` | « Un réservoir plein contient peu d'air humide, donc il se forme moins d'eau pendant la nuit. Or, l'eau abîme le système d'injection. » | « Un réservoir plein contient peu d'air humide : il se forme donc moins d'eau pendant la nuit. Cette eau abîmerait le système d'injection. » | B2, B6 (*or*) |
| 23 | `TECH.3.p.2` | « Le chauffeur reste **dans sa cabine** ou hors de la zone de chargement. » | « Demandez au chauffeur de rester **dans sa cabine** ou hors de la zone de chargement. » | B5 (consigne à l'impératif), D2 |
| 24 | `TECH.8.p.3` | « Stationnez selon la procédure : godet au sol, frein serré, clé retirée. » | « Stationnez selon la procédure : godet au sol, frein serré, commandes verrouillées, clé retirée. » (même liste que `GOLDEN_RULES.9`) | Cohérence, B5 |
| 25 | `sim.js:pedestrian@778`, `side@778`, `front@779` (titres du bilan) | « Le chargeur a touché un piéton » ; « Le chargeur se renverse sur le côté » ; « Le chargeur bascule vers l'avant » | « Arrêtez-vous près des piétons » ; « Ralentissez avant le virage, godet bas » ; « Gardez la charge basse et près de la machine ». Le fait (« Le chargeur a touché un piéton. ») ouvre le texte du bilan. | B5 (titre = geste), B3 |
| 26 | `QUIZ.36(dash).a.0` | « J'arrête la machine en lieu sûr et j'avise » | « J'arrête la machine en lieu sûr et j'avise le mécanicien » | B1 |
| 27 | `QUIZ.47(discover).a.0` | « Je l'arrête : le pneu peut exploser » | « Je lui demande d'arrêter : le pneu peut exploser » | B6 (*l'arrête* : la personne ?), B3 |
| 28 | `QUIZ.33(stab).a.3` | « Je garde la charge du sol plat » | « Je garde la même charge que sur un sol plat » | B6, B1 |
| 29 | `QUIZ.18(theory).e` | « Pour retenir un godet levé, un levier ne suffit pas. » | « Un godet levé se retient avec le support du fabricant, pas avec un levier. » | B5 (formulation positive), A5 |
| 30 | `QUIZ.31(stab).e` | « Plus le centre de gravité est haut, plus une petite pente ou un virage peut renverser la machine sur le côté. » | « Plus le centre de gravité est haut, plus une petite pente ou un virage peut renverser la machine sur le côté. Transportez donc le godet bas. » | B5 (geste final) |
| 31 | `QUIZ.36(dash).e` | « Un voyant jaune demande une correction prochaine. » | « Un voyant jaune demande de corriger le problème bientôt. » | B1, A3 (nominalisation) |
| 32 | `QUIZ.28(stab).e` | « La charge permise au travail, la charge nominale, est plus petite. » | « La charge permise au travail s'appelle la charge nominale. Elle est plus petite. » | B1 (incise), B6 |
| 33 | `PARTS.echappement.r` | « Le tuyau devient très chaud. Videz le préfiltre selon le manuel. » | « Le tuyau devient très chaud : laissez-le refroidir avant de le toucher. Videz le préfiltre selon le manuel. » | B5 (geste lié au risque) |
| 34 | `PARTS.godet.r` | « Un godet plus gros que prévu dépasse la charge nominale. » | « Plein, un godet plus gros que prévu dépasse la charge nominale. » | B1 (sujet exact), B5 |
| 35 | `PARTS.timonerie.d` | « Cette timonerie donne une grande force d'arrachement. » | « Cette timonerie donne une grande force pour arracher le matériau du tas. » | B6 (jargon) |
| 36 | `TECH.6.p.2` | « Utilisez des **élingues** et des crochets avec linguet en bon état. » | « Utilisez des **élingues** et des crochets en bon état, munis d'un linguet de sécurité qui ferme le crochet. » | B6 (terme expliqué une fois) |
| 37 | `index.html:l182` | « En classe : le formateur présente. Toutes les sections sont ouvertes, dans l'ordre de son choix. » | « En classe : toutes les sections sont ouvertes, et le formateur les présente dans l'ordre de son choix. » | B1 (logique) |
| 38 | `illustrations.js:l427` | « Tirets rouges : ligne de basculement (roue avant à axe de l'essieu arrière) » | « Tirets rouges : ligne de basculement, de la roue avant à l'axe de l'essieu arrière » | B4 |
| 39 | `main.js:warn@639` | « ⚠ La charge dépasse la charge nominale : la marge de sécurité disparaît. » | « ⚠ La charge dépasse la charge nominale : la marge de sécurité disparaît. Réduisez la charge. » | B5 (geste final) |
| 40 | `SYMBOLS.kickdown.d` (lu à voix haute) | « Ce bouton sur le levier fait passer la transmission au 1er rapport, pour donner plus de force dans le tas. » | « Ce bouton sur le levier fait passer la transmission au premier rapport. Il donne ainsi plus de force dans le tas. » | B4 (nombre sous dix en lettres), B6 |
| 41 | Nombres de zéro à neuf hors unité : `THEORY.3.p.0`, `THEORY.11.p.5`, `PARTS.marchepied.d`, `PARTS.essieuAr.d`, `PARTS.cabine.d`, `explore.js:l65`, `QUIZ.4(theory).a.0`, `QUIZ.4(theory).e`, `QUIZ.46(discover).a.0`, `QUIZ.46(discover).e`, `GOLDEN_RULES.1` | « 2 mains et 1 pied, ou 2 pieds et 1 main » ; « 3 points d'appui » ; « les 4 roues » ; « 2 sorties » ; « 3 mouvements de travail » | « deux mains et un pied, ou deux pieds et une main » ; « trois points d'appui » ; « les quatre roues » ; « deux sorties » ; « trois mouvements de travail » (la formation écrit déjà « trois points d'appui », « quatre grandes roues », « Deux vérins ») | B4 (OQLF : une règle, tenue) |
| 42 | `STEPS.synth.voice` ; `index.html:l171` ; `QUIZ.9(theory).e` ; `LEVELS.experimente.t` | « Vérifiez ensuite si vous êtes prêt. » ; « Réfléchissez d'abord seul » ; « vous êtes protégé » ; « Je suis expérimenté » | « Vérifiez ensuite la liste « Suis-je prêt ? ». » ; « Réfléchissez d'abord chacun de votre côté » ; « la cabine vous protège » ; « J'ai de l'expérience » | B3 (épicène fluide) |
| 43 | `THEORY.0.t`, `THEORY.0.p.2`, `THEORY.0.img`, `index.html:l140` | « manuel de l'opérateur » | « manuel d'utilisation » (D3). À confirmer avec le propriétaire si le document du fabricant porte ce nom sur le terrain ; sinon noter l'exception au suivi. | B4 (D3) |
| 44 | `THEORY.0.p.0` (lu à voix haute) | « Au Québec, la **CNESST** fait respecter… » | « Au Québec, la **CNESST**, l'organisme public de santé et de sécurité du travail, fait respecter… » (première mention d'un sigle lu) | B6 (R5 : sigle expliqué) |
| 45 | `explore.js:l584` | « Vous pouvez aussi cliquer sur une pièce du chargeur : elle s'éclaire. » | « Vous pouvez aussi cliquer sur une pièce du chargeur : elle s'allume. » (même verbe que `STEPS.discover.voice`) | B6 (un concept = un mot) |

### Priorité 3 — longueur (A2), tournures (A3), finition (24)

| # | id | Phrase actuelle | Réécriture proposée | Critère |
|---|---|---|---|---|
| 46 | `main.js:l845` (texte de remplacement) | « Le chargeur dans la cour du chantier : le tas de gravier et son panneau, le tas de pierre, le camion à benne à droite, le passage pour piétons » (28 mots) | « Le chargeur est dans la cour du chantier. On voit le tas de gravier, le tas de pierre, le camion à benne à droite et le passage pour piétons. » | A2, B1 |
| 47 | `index.html:l370` | « Zone piétons (bouton en haut) : la bande au sol montre la zone interdite aux piétons, à 3,5 m autour du chargeur et du godet. » | « Zone piétons (bouton en haut) : la bande au sol montre la zone interdite aux piétons. Elle s'étend à 3,5 m autour du chargeur et du godet. » | A2 |
| 48 | `STEPS.drive.lead` | « Ensuite, vous pratiquerez au simulateur le cycle de travail : remplir le godet au tas, le transporter bas et le vider dans le camion. » | « Ensuite, vous pratiquerez le cycle de travail au simulateur. Vous remplirez le godet au tas, le transporterez bas et le viderez dans le camion. » | A2 |
| 49 | `sim.js:l779` | « Les roues arrière ont quitté le sol, car la charge était trop loin devant ou le freinage trop brusque avec le godet levé. » | « Les roues arrière ont quitté le sol. La charge était trop loin devant, ou le freinage trop brusque avec le godet levé. » | A2 |
| 50 | `STAB_NOTES.side` | « Cet exemple montre un chargeur de 18 724 kg, avec un godet de 3,1 mètres cubes, d'après une fiche technique type. » | « Cet exemple vient d'une fiche technique type. Le chargeur pèse 18 724 kg et son godet contient 3,1 mètres cubes. » | A2, B1 (incises) |
| 51 | `TOOL_RATIO.fourche.d`, `TOOL_RATIO.fourche2.d` | « La charge nominale égale 80 % de la charge de basculement en braquage maximal, selon la fiche technique (ISO 14397-1 et EN 474-3). » | « La charge nominale égale 80 % de la charge de basculement en braquage maximal. Cette valeur vient de la fiche technique (ISO 14397-1 et EN 474-3). » (60 % pour `fourche2`) | A2 |
| 52 | `QUIZ.29(stab).e` | « Pour des fourches, elle égale 80 % sur un sol ferme et plat, et 60 % sur un terrain accidenté, selon la fiche technique. » | « Pour des fourches, la fiche technique donne 80 % sur un sol ferme et plat. Sur un terrain accidenté, elle donne 60 %. » | A2 |
| 53 | `index.html:l140` | « Le contenu s'appuie sur la LSST, le RSST, le Code de sécurité pour les travaux de construction et les normes ISO citées. » | Garder (liste de sources, 22 mots) ou couper : « Le contenu s'appuie sur la LSST et le RSST. Il s'appuie aussi sur le Code de sécurité pour les travaux de construction et sur les normes ISO citées. » | A2 |
| 54 | `index.html:l369` | « Console (en bas, au centre) : elle affiche les voyants ronds de la ceinture, du moteur, du gyrophare et du frein de stationnement. » | « Console (en bas, au centre) : elle affiche quatre voyants ronds. Ils montrent la ceinture, le moteur, le gyrophare et le frein de stationnement. » | A2 |
| 55 | `STAB_TEXT.0.d` | « Le fabricant la mesure deux fois : machine **en ligne droite**, puis machine **en braquage maximal**, c'est-à-dire pliée au maximum à l'articulation. » | « Le fabricant la mesure deux fois : machine **en ligne droite**, puis machine **en braquage maximal**. En braquage maximal, la machine est pliée au maximum à l'articulation. » | A2, B1 |
| 56 | `STAB_TEXT.1.d` | « Le reste forme une **marge** pour les bosses, les freinages et les virages. » | « Les 50 % qui restent forment une **marge** pour les bosses, les freinages et les virages. » | B1 (sujet concret) |
| 57 | `STAB_NOTES.rear` | « Levez le godet, puis augmentez la pente transversale. » | « Levez le godet, puis augmentez la pente sur le côté. » | B6 (mot rare) |
| 58 | `PARTS.roues.d` | « La pression des pneus influe sur la stabilité. » | « Une pression de pneus mal réglée rend le chargeur moins stable. » | B6, B1 (sujet visible) |
| 59 | `main.js:l601` (NOTE) | « Ces valeurs changent avec l'outil, les pneus, le lest et les options. » | « Ces valeurs changent avec l'outil, les pneus, le poids ajouté et les options. » | B6 (*lest*) |
| 60 | `main.js:l652` | « ✔ Le centre de gravité reste en deçà de la ligne de basculement. » | « ✔ Le centre de gravité reste du bon côté de la ligne de basculement. » | B6 (*en deçà*) |
| 61 | `index.html:l365` | « Le pointillé jaune prolonge le fond du godet. Comparez-le avec le sol : il montre si le godet est cavé, à plat ou lame vers le bas. » | « Le pointillé jaune prolonge le fond du godet. Comparez ce pointillé avec le sol : il montre si le godet est cavé, à plat ou lame vers le bas. » | B6 (pronoms) |
| 62 | `SYMBOLS.huileMoteur.act` | « Arrêtez la machine en lieu sûr, puis arrêtez le moteur immédiatement. Avisez ensuite le mécanicien. » | « Immobilisez la machine en lieu sûr et arrêtez aussitôt le moteur. Avisez ensuite le mécanicien. » | B2 (répétition « arrêtez… arrêtez ») |
| 63 | `SYMBOLS.cle.act` | « Au contact, tous les voyants s'allument quelques secondes : c'est le test des voyants. » | « Au contact, tous les voyants s'allument quelques secondes : c'est le test des voyants. Vérifiez que chacun s'allume. » | B5 (geste final) |
| 64 | `sim-exercises.js:d@31` | « Arrêtez ensuite le chargeur selon la procédure. » | « Stationnez ensuite : godet au sol, frein serré, sélecteur au point mort. » | B6 (*procédure* vague), A3 |
| 65 | `sim-exercises.js:text@89` | « Le godet chargé reste du côté haut de la pente. » | « Le godet chargé reste du côté du haut de la pente. » (même tour que `THEORY.9`) | B6 (constance) |
| 66 | `TECH.5.p.0` ; `QUIZ.40(dash).e` | « …et écartez les fourches autant que la charge le permet. » ; « Arrêtez-vous tant que la pression permet de freiner… » | « …et écartez les fourches à la largeur de la charge. » ; « Arrêtez-vous pendant que les freins fonctionnent encore… » ou « tant que les freins répondent » | A3 (*permet*) |
| 67 | Virgule devant *et* entre deux consignes courtes : `THEORY.4.p.1`, `TECH.0.p.2`, `TECH.5.p.0`, `TECH.6.p.4`, `PARTS.phares.r`, `SYMBOLS.pharesTravail.act`, `SYMBOLS.suspension.act`, `QUIZ.45(discover).e`, `QUIZ.48(discover).e`, `sim-physics.js:pile@47`, `trailer@49`, `sign@52`, `say.cone` | ex. « Adaptez la vitesse au terrain, et ralentissez avant les virages. » ; « Reculez, et gardez les roues au pied du tas. » | Retirer la virgule : « Adaptez la vitesse au terrain et ralentissez avant les virages. » ; « Reculez et gardez les roues au pied du tas. » (garder la virgule seulement quand le premier membre contient déjà *et* ou une énumération, ex. `THEORY.1.p.4`, `TECH.6.p.3`) | B4 (ponctuation) |
| 68 | `illustrations.js:l303` | « Jamais au-dessus de la cabine » (avec la croix rouge) | « Godet à côté de la cabine » avec le repère vert `ok()` au lieu de `no()` | B3 (formulation positive) |
| 69 | `DRIVE_KEYS.10` | « Vue : Caméraman, arrière, cabine, godet, dessus » | « Vue : caméraman, arrière, cabine, godet, dessus » (minuscule dans une énumération) | B4 |

Hors texte, à signaler (préexistant, non noté) : `index.html:l361` nomme les touches R, F, T et G dans une phrase ;
le message `sim.js:say.range` annonce « Rapport 1 : 7 km/h au plus » alors que le niveau Initiation plafonne à 6 km/h
(`index.html:l410`). À trancher avec le propriétaire.

Total : **P1 = 12**, **P2 = 33**, **P3 = 24** corrections (69).

## 4. Ce qui est réussi (à garder)

- Les fiches de symboles, d'inspection et de signaux sont devenues des phrases complètes au sujet visible, sans alourdir.
- Les « Ne… jamais » sont presque tous devenus des gestes positifs exacts (`PARTS.contrepoids.r`, `THEORY.12.p.1`, `TECH.6.p.4`).
- Les messages du simulateur décrivent le fait, puis le geste (`sim-physics.js:say.wheel-lift`).
- Aucune valeur ni référence perdue ; les unités dites sont en toutes lettres (`THEORY.8.p.0` « Sous 125 000 volts »).

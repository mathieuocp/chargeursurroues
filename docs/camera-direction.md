# Réalisation automatique de la caméra (vue « Caméraman »)

Règles suivies par la caméra automatique du simulateur de conduite (`src/sim-camera.js`, `operator()`), tirées
de la littérature sur la cinématographie virtuelle et les caméras de jeux vidéo. Même principe que le
« Caméraman » du simulateur de chariot élévateur (`src/camera.js`, `CamDirector.operator()`).

## Sources

1. L.-w. He, M. F. Cohen, D. H. Salesin, « The Virtual Cinematographer: A Paradigm for Automatic Real-Time
   Camera Control and Directing », SIGGRAPH 1996. Idiomes de plans par situation, machine à états finis,
   plans de durée minimale, règle des 180°.
2. M. Christie, P. Olivier, J.-M. Normand, « Camera Control in Computer Graphics », Computer Graphics Forum
   27(8), 2008. Revue : contraintes de cadrage (visibilité, taille à l'écran, angle de vue), optimisation,
   lissage des trajectoires.
3. C. Lino, M. Christie, « Intuitive and Efficient Camera Control with the Toric Space », ACM TOG 34(4),
   SIGGRAPH 2015. Cadrer deux sujets à des positions d'écran données ; l'angle de vue autour de la paire
   est un paramètre libre.
4. M. Haigh-Hutchinson, *Real-Time Cameras: A Guide for Game Designers and Developers*, Morgan Kaufmann, 2009.
   Caméra de suivi, anticipation (« look-ahead »), amortissement critique, évitement des obstacles, pas de
   transition plus rapide que l'œil ne peut suivre.
5. J. Nesky, « 50 Game Camera Mistakes », GDC 2014. Ne pas faire bouger la caméra sans raison, ne pas
   réagir à chaque petit mouvement (zones mortes), ne pas laisser un objet passer devant le sujet, rendre
   la main à la caméra automatique doucement après un geste du joueur.
6. Unity Cinemachine (documentation des composants *Composer*, *Framing Transposer*, *Group Framing*) :
   zone morte et zone souple, amortissement par axe, anticipation, cadrage d'un groupe de cibles, *Deoccluder*.
7. Règles classiques du cadrage (cinéma, télévision) : règle des 180°, espace devant le sujet (« lead room »),
   règle des tiers, plan d'ensemble / plan moyen / gros plan, vue de profil pour juger une distance.

## Principes retenus

- **La caméra montre ce que l'apprenant doit juger** (sources 1, 2) : le godet et le tas ou la benne quand il
  travaille ; l'espace où il va quand il roule ou recule ; un piéton proche.
- **Situation → plan** (source 1) : une machine à états choisit un plan ; chaque plan a son angle autour du
  chargeur, sa plongée, son champ et ses points à cadrer.
- **Durée minimale d'un plan (hystérésis)** (sources 1, 5) : un plan dure au moins 3,5 s ; une nouvelle
  situation doit durer 0,7 s avant d'être retenue. Exceptions : changement de marche (l'apprenant vient de
  décider : la caméra décide aussi, en 0,25 s) et renversement.
- **Doute → plan neutre** : arrêt, point mort, frein serré : trois quarts arrière, mi-hauteur, chargeur au centre.
- **Règle des 180°** (sources 1, 7) : la caméra garde son côté du chargeur. Elle change de côté seulement si ce
  côté est caché (tas, camion, roulotte), encombré au premier plan, hors de la clôture, ou si un piéton est de
  l'autre côté.
- **Pas de saut** (sources 4, 5) : la caméra marche autour du chargeur par le plus court chemin, à vitesse limitée
  (0,6 à 1,8 rad/s selon le chemin à faire) ; amortissement critique (sans dépassement) de l'angle, de la
  plongée, de la distance et du point visé. Pendant un grand déplacement, elle monte un peu (passe au-dessus).
- **Espace devant le sujet** (« lead room », sources 4, 6, 7) : le cadrage comprend le point où sera le godet
  dans 2 à 3 s (dans le virage) ; en marche arrière, la zone où va l'arrière.
- **Cadrage d'un groupe dans la zone libre** (sources 3, 6) : les points à montrer (contour du chargeur avec le
  godet, but, espace devant, piéton) doivent tenir dans la partie de l'écran entre les panneaux ; le centre
  optique est placé au centre de cette zone (`setViewOffset`) et la distance est calculée (comme `fit()` du
  chariot). Si tout ne tient pas, le chargeur et le piéton passent avant le but.
- **Visibilité** (sources 2, 4, 6) : 5 fois par seconde, on vérifie que le chargeur (et le piéton) ne sont pas
  cachés ; sinon la caméra tourne un peu ou monte. Pas d'objet (camion, roulotte, trémie) dans la première
  moitié de la ligne de visée : premier plan encombré.
- **Vue de côté pour juger une distance** (source 7) : pour juger l'écart entre deux objets, on les regarde
  perpendiculairement à la ligne qui les relie. Approche du camion, déversement, piéton proche : la caméra se
  place de côté.
- **Variété** (source 1) : plan large de quelques secondes pendant une longue route ; gros plan au travail.
- **Le joueur garde la main** (sources 5, 6) : glisser tourne autour du chargeur ; après 4 s sans geste, la
  caméra revient doucement à son plan.

## Situations et plans

| Situation | Plan | Angle (0 = derrière, 180° = devant) | Hauteur | Points cadrés |
|---|---|---|---|---|
| Rouler en marche avant | Route | ≈ 30° (trois quarts arrière), un peu vers l'extérieur du virage | moyenne | chargeur, espace devant, but s'il est à moins de 28 m |
| Longue route (> 14 s) | Large (6 s) | ≈ 45° | haute | chargeur, but, espace devant |
| Tas devant à moins de 9 m | Approche du tas | ≈ 135° (**trois quarts avant, 45° de l'avant**) | basse | lèvre du godet, face du tas, articulation |
| Benne devant à moins de 11 m | Approche du camion | ≈ 115° (presque de côté) | à hauteur du rebord | godet, rebord de la benne, espace qui reste |
| Godet dans le tas | Remplissage | ≈ 120° | basse | avant du chargeur, godet, tas autour |
| Godet au-dessus de la benne, déversement | Déversement | ≈ 105° (de côté) | à hauteur du rebord | godet, rebords de la benne |
| Marche arrière | Recul | ≈ 150° (devant, en hauteur) | haute | chargeur et zone où il recule (dans la courbe) |
| Arrêt, point mort, frein serré | Neutre | ≈ 30° | moyenne | chargeur au centre |
| Arrêt prolongé (> 4 s), renversement | Large | ≈ 45° | haute | chargeur, but |
| Piéton à moins de 14 m (tous plans) | + piéton | tourne vers la vue de côté de la ligne chargeur–piéton | plongée ≤ 20° | piéton ajouté |
| Défi : destination devant (tous plans sauf remplissage et déversement) | + destination | aucun changement d'angle | — | cible ajoutée, recul de 8 m au plus ; destination derrière : rien |

## Plan « Objectif » (demande 277)

Au début d'un défi et à chaque étape qui donne une nouvelle destination, en vue Caméraman ou Arrière : un plan fixe
en hauteur, derrière le chargeur et tourné vers l'objectif, cadre ensemble le chargeur, ce qu'il doit déplacer (le tas
à prendre, ou le godet chargé) et la destination (benne, trémie, aire, case). Fondu d'entrée 0,9 s, tenue 3 s, retour
en 1 s au plan de conduite. Toute commande de conduite (et tout geste sur la caméra) l'interrompt : retour en 1 s.
Il attend la fin de la visite guidée et ne joue pas si la personne conduit déjà au changement d'étape.

Zone libre (`freeArea`) : rectangles réels de tous les éléments affichés (panneaux, boutons, messages, console,
bulle de la visite guidée, légende de la démonstration, barre du téléphone). Après les colonnes de gauche et de
droite, chaque élément qui reste dans la zone la rogne par le côté qui garde la plus grande aire.

## Transitions

- Changement de marche : nouveau plan tout de suite (0,25 s), sans attendre la durée minimale.
- Autre changement : la situation doit durer 0,7 s et le plan en cours au moins 3,5 s.
- Changement de vue (bouton Caméra) : fondu de 0,9 s.

## Vue Cabine

La cabine est sur le châssis arrière ; le chargeur tourne par son articulation. La vue Cabine regarde vers un
point à 5 m devant l'articulation dans l'axe du châssis avant (l'œil est 1,28 m derrière l'articulation),
un peu plus loin dans le virage en roulant (+15 %). Amortissement 0,08 s, presque sans retard : un retard
entre le mouvement de la machine et la vue donne le mal des transports. Le regard à la souris ou à la manette
s'ajoute et revient après 4 s. La tête du conducteur, dans les vues extérieures, tourne de la même façon.

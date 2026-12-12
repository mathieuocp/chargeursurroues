# Critique du tour 2 — chargeur sur roues (jury indépendant)

Date : 2026-12-12. Branche `claude/qualite-textes` (commit 57157e6). Le critique n'a écrit aucun texte et n'a pas fait le tour 1.
Angle du tour : **l'oreille**. Chaque texte a été lu tel que la voix le dit : `forVoice(clean(texte))` appliqué aux 831 textes
extraits, et la liste réelle des phrases enregistrées (`node tools/narration-texts.mjs`, 213 phrases, titres compris).
Grille : `grille.md` complète, **y compris la section « Ton de la CNESST » (demande 157)** reçue pendant le tour :
consigne + raison technique, risque nommé par son mot exact, « Ne… jamais » permis pour une interdiction absolue.
Le suivi et la critique du tour 1 ont été lus **après** la notation (section 4).

## 0. Note

| A1 | A2 | A3 | A4 | A5 | **A /40** | B1 | B2 | B3 | B4 | B5 | B6 | **B /60** | **Total** |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 8,0 | 7,6 | 5,8 | 7,6 | 7,0 | **36,0** | 9 | 8 | 9 | 9 | **7** | 8 | **50** | **86,0** |

**Verdict : cible non atteinte** (86,0 < 90 ; B5 = 7, sous le plancher de 8). Barrières : 1, 2, 3 levées ; 4 levée avec une
réserve (touches nommées, point ouvert 4). La perte de points vient surtout de la nouvelle règle de la demande 157 :
une quarantaine de consignes n'ont pas leur raison technique (B5), et une quinzaine de phrases se comprennent mal à la
première écoute (B6, B2).

Mesure A : `python3 /home/user/chariotelevateur/tools/qualite/analyse.py` — 831 textes, 1255 phrases, moyenne 10,0 mots,
9 phrases de plus de 20 mots (aucune de plus de 25), 3 « blessure grave » (A4, justifiés : critère de la norme, et la
demande 157 permet de nommer le risque exact), 1 « On voit » (familier).

## 1. Partie B — notes justifiées

**B1 Phrase complète — 9.** Presque tout est en phrases sujet-verbe-complément au sujet visible : `SIGNALS.urgence.d` « Le
signaleur tend les deux bras sur les côtés, paumes vers le bas, et les bouge vite de l'avant à l'arrière. » ;
`PARTS.contrepoids.d` « Le contrepoids est une masse de fonte à l'arrière. » ; `INSPECTION.freins.bad` « La machine avance
lentement alors que le frein de stationnement est serré. » Restes : `main.js:l845` « On voit le tas de gravier et son
panneau, le tas de pierre, le camion à benne à droite et le passage pour piétons. » (24 mots, sujet indéfini) ;
`TECH.5.p.3` « Vérifiez les fourches : fissures, talon tordu, lame usée. » (liste nominale après le verbe, acceptable).

**B2 Cohésion — 8.** Les charnières sont justes (`THEORY.9.p.5` « Au point mort, le frein moteur ne retient plus la machine.
En descente, gardez donc une marche engagée. » ; `TECH.3.p.0` « Faites ensuite un cycle en V »). Mais trois textes lus
butent : `STAB_TEXT.0.d` répète trois fois « braquage maximal » en trois phrases (« …puis machine en braquage maximal. En
braquage maximal, la machine est pliée… En braquage maximal, la valeur est plus petite… ») ; `PARTS.cabine.d` ouvre trois
phrases de suite par « La cabine » ; `THEORY.8.p.0` change de moule au troisième seuil (« restez à 3 m ou plus… restez à
5 m ou plus… la distance passe à 8 m, puis à 12 m au-delà »). La page Stabilité fait dire deux fois les mêmes définitions
(`STEPS.stab.voice` + `STAB_VOICE`, puis `STAB_TEXT` à la première vignette).

**B3 Ton — 9.** Ton de manuel, sobre, vouvoiement, risque nommé sans dramatiser, conforme à la demande 157 :
`THEORY.7.d` « Une personne placée à cet endroit reste prise entre les châssis. » ; `THEORY.10.d` « Un jet d'huile sous
pression peut percer la peau. » ; `THEORY.1.p.0` (critère de la norme, exact). Restes de jugement : `sim.js:l474` « Le
bilan montre les points retirés pour chaque faute. » et « Lisez le bilan pour voir les fautes » ; `sim.js:l189`
« point conforme signalé à tort » ; `sim.js:l428` « Aucune faute jusqu'ici. » (ces deux derniers ne sont pas extraits par
`extraire.mjs`) ; `sim.js:l778` « Le piéton était trop près de la machine. » (la faute passe au piéton).

**B4 Langue — 9.** Aucun calque relevé ; nombres sous dix en lettres ; typographie correcte (« 2,1 t/m³ », « 5 841 kg ») ;
loi 101 tenue (« Bouton de rétrogradation », « Vue : cinéma »). Restes : `THEORY.12.p.3` « elle pousse alors la vieille
graisse sale dehors » (familier) ; `QUIZ.3(theory).a.2`/`a.3` « blessure sérieuse » alors que la fiche dit « blessure
grave » (un concept, un mot) ; `SYMBOLS.avar.d` « Il porte les lettres F, N et R. » (le marquage n'est pas rattaché au
nom français de chaque position).

**B5 Pédagogie de sécurité — 7.** Titres au bon geste partout (`THEORY.12.t` « Cadenasser avant l'entretien », `TECH.4.t`
« Abattre un surplomb à partir du haut ») ; chiffres attachés (`QUIZ.24.e` « Une lame qui a perdu 10 % de son
épaisseur… »). Mais la règle de la demande 157 (consigne + raison technique) n'est pas tenue : environ 40 consignes
n'ont aucune raison à l'écran, ex. `THEORY.6.p.4` « Circulez seul dans la cabine et réservez le godet aux matériaux. » ;
`TECH.3.p.4` « Reculez avant d'abaisser le godet. » ; `DRIVE_RULES.4` « Godet levé, freinez en douceur. » ;
`SYMBOLS.freinStat.act` « Desserrez le frein au moment de partir et roulez toujours frein desserré. » Liste complète
en section 5, P1.

**B6 Écoute et lecture difficile — 8.** Unités dites en toutes lettres (« 40 centimètres », « 125 000 volts »), « plus »
comparatif bien corrigé (« plu loin », « le plu bas »), termes du métier expliqués (`TECH.0.p.1` « Cavez le godet,
c'est-à-dire roulez-le vers l'arrière »). À la première écoute, on bute sur : `THEORY.8.p.0` « …puis à 12 mètres
au-delà » (au-delà de quoi ?) ; `PARTS.godet.r` « Plein, un godet plus gros que prévu dépasse la charge nominale. »
(l'attribut en tête) ; `SYMBOLS.levage.act` « Quand vous le relâchez, le levier revient au neutre… » (pronom avant son
nom) ; `TECH.6.d` « Près de la machine, un petit mouvement devient un grand mouvement au bout du bras. » (quel
mouvement ? de quoi ?) ; `STAB_VOICE` « …en braquage maximal » dit avant toute définition ; `STAB_TEXT.2.d` « la ligne de
basculement » jamais définie avant ; `STEPS.drive.voice` « sur un vrai chargeur, que vous ferez avec votre formateur »
(« que » renvoie au chargeur ?). ROPS et FOPS sont dits comme sigles anglais, jamais développés.

## 2. Barrières

| # | Barrière | Verdict | Détail |
|---|---|---|---|
| 1 | Valeur, référence légale, règle | **levée** | Comparaison des nombres et des références entre `origin/main` et la branche (même extracteur, 831 textes des deux côtés) : seuls changent les chiffres passés en lettres (« 3 points » → « trois points », « 4 roues » → « quatre roues », « 1er rapport » → « premier rapport »), « 0, I, II » de la clé (le dessin `cle` de `illustrations.js:380` ne les montre pas) et « art. 188.1 à 188.13 » → « art. 195 à 207 ». Vérifié dans les sources : **RSST** art. 188.1 « (Remplacé) » (l. 1220), art. 195 à 207 = cadenassage et contrôle des énergies (l. 1274-1334) ; **LSST** art. 49 (2° protéger sa santé, 3° celle des autres), art. 51 9° (formation, entraînement et supervision), art. 186 (suspension des travaux) ; **CSTC** art. 5.2.1 (tableau : moins de 125 000 V → 3 m ; 125 000 à 250 000 → 5 m ; 250 000 à 550 000 → 8 m ; plus de 550 000 → 12 m), conforme à `THEORY.8.p.0`, `QUIZ.8.e`, `GOLDEN_RULES.8`. Normes ISO 3471, 3449, 3864-2, 6405, 14397-1, EN 474-3, ANSI Z535.4 : inchangées (absentes du dossier des sources, non modifiées). Valeurs internes concordantes : 40 cm, 3,5 m, 18 724 kg ≈ 18 t, 3,1 m³, 5 841 kg, 50 / 80 / 60 %, 10 %, 10 m. |
| 2 | Terme du métier | **levée** | Godet, bras de levage, vérin de cavage, timonerie en Z, essieu oscillant, contrepoids, flottement, cavage, signaleur, linguet, charge nominale, charge de basculement : gardés. *Opérateur* → *personne aux commandes* (D3, D11) ; « manuel de l'opérateur » gardé (D11). |
| 3 | Texte = image | **levée** (échantillon) | `cle` (aucun marquage 0/I/II), `illustrations.js:303` « Godet à côté de la cabine » avec repère vert = `TECH.3.img` ; `illustrations.js:427` (ligne de basculement de la roue avant à l'axe arrière) = `STAB_NOTES.rear` et `QUIZ.32.a.0`. |
| 4 | Consignes du propriétaire, décisions communes | **levée, avec une réserve** | D2 (impératif), D3, D8 (« pièces clés »), D11, D12 (« cinéma »), D14 (toute phrase passée à `speakPage` est dans `narration-texts.mjs` : vérifié, y compris `SIGNALS`, `symVoice`, `STAB_NOTES`, `WEIGHT_TEXT`), D18 (cadenassage) : respectées. Clés de code : identifiants `say()` et jetons `{B}`, `{P}`… inchangés ; `sim.js:side@778` disparaît de l'extraction au profit de `front@779` (titres du bilan devenus des gestes : clés de tableau inchangées). **Réserve** : `index.html:l361` « …la main gauche sur les touches R, F, T et G » contredit le `CLAUDE.md` du dépôt (« Pas de noms de touches dans une phrase ») ; la direction l'a gardé (demande 70 du chariot). Tant que le `CLAUDE.md` n'est pas harmonisé (point ouvert 4), la contradiction reste écrite. |

Hors texte, à signaler : `forVoice` met en minuscules tout sigle absent de sa liste ; **LSST** devient « lsst »
(`QUIZ.0.e`, `index.html:l140` ; textes non enregistrés aujourd'hui, mais à ajouter à la liste si la voix les lit un
jour). `extraire.mjs` manque deux textes affichés : `sim.js:l189` et `sim.js:l428`.

## 3. Lecture à l'oreille : constats d'ensemble

- Aucun symbole lu dans les 213 phrases enregistrées, sauf « % » (dit « pour cent » par la synthèse, acceptable).
- Les mots-indicateurs sont dits en minuscules (« danger (rouge) : … ») : correct à l'oreille.
- Les titres de vignette sont dits avant le texte (« Pentes : côté lourd en haut. ») : ils sont courts et clairs.
- Les phrases de description de schéma (`STAB_NOTES.rear`, `STAB_TEXT.0.d`) restent les plus difficiles : suites de
  compléments (« sur une ligne qui va de la roue avant, du côté bas, jusqu'à l'axe de l'essieu arrière »).

## 4. Vérification du tour 1 (après notation)

Échantillon de **40 points** sur 69 + 4 barrières, comparés au texte actuel :

| Points vérifiés | Verdict |
|---|---|
| Barrière 1 (P1-2 à 5 : `THEORY.1.p.0`, `p.1`, `QUIZ.2.e`, `QUIZ.3.a.2/a.3`) | fait (critère certain / possible rétabli) ; défaut résiduel : « blessure sérieuse » ≠ « blessure grave » |
| Barrière 4a (D8, « pièces clés ») | fait : plus aucun « principal » dans les textes (`grep`) |
| Barrière 4b (guide de séance l194-l200 à l'impératif) | fait |
| Barrière 4c (`QUIZ.1.a.3`) | fait |
| Barrière 4d (touches R, F, T, G) | gardé par décision ; réserve maintenue (section 2) |
| 9 (19 titres au bon geste) | fait (vérifié dans la liste de la voix) |
| 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24 | faits |
| 25 (titres du bilan) | fait |
| 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36 | faits (34 a créé un défaut d'écoute : « Plein, un godet… ») |
| 40, 41, 42 (`LEVELS.experimente.t`, `QUIZ.9.e`, `index.html:l171`), 45 | faits |
| 46 | fait, mais la phrase proposée par le tour 1 (« On voit… ») est familière et dépasse 20 mots |
| 50, 51, 52, 55, 57, 62, 63, 64, 65, 66, 67 (échantillon), 68, 69 | faits ; 55 a créé la répétition « En braquage maximal » ×3 |
| 43 | refusé, justifié par D11 |
| Hors liste : D18 cadenassage | fait, vérifié dans le RSST |

**Résultat : tous les points « fait » de l'échantillon le sont vraiment.** Trois corrections du tour 1 ont produit un
nouveau défaut (34, 46, 55) : repris ci-dessous.

## 5. Corrections nécessaires pour atteindre 90

Estimation : P1 + P2 → B5 9, B6 9, B2 9 (B ≈ 54) ; P3 (phrases longues, familier, « fautes ») → A ≈ 36,5. Total ≈ 90,5.
Toutes les priorités sont donc nécessaires.

### Priorité 1 — consignes sans raison technique (B5, demande 157)

La raison suit la consigne, dans le même point, en une phrase courte au sujet visible. Les raisons proposées viennent
des textes du dépôt ou de la pratique courante ; celles marquées † sont à confirmer dans le manuel type ou les sources.

| # | id | Phrase actuelle | Réécriture proposée |
|---|---|---|---|
| 1 | `THEORY.0.p.3` | Avant le travail, essayez **toutes les commandes** dans un endroit dégagé. | … dans un endroit dégagé. Chaque modèle place ses commandes autrement. |
| 2 | `THEORY.1.p.4` | Gardez les autocollants **propres et lisibles**, et remplacez tout autocollant abîmé ou manquant. | … Un autocollant illisible ne signale plus le danger. (garder la consigne telle quelle avant) |
| 3 | `THEORY.2.p.1` | Selon la tâche, ajoutez des **lunettes**, des **gants** et des **protecteurs auditifs**. | … Ils protègent contre la poussière, les éclats, les coupures et le bruit du moteur. |
| 4 | `THEORY.3.p.3` | Gardez les marches **propres** : enlevez la boue, la glace et l'huile. | … Sur une marche sale, le pied glisse. |
| 5 | `THEORY.3.p.4` | Pour monter, tenez les mains courantes plutôt que le volant ou un levier de commande. | … Le volant et les leviers bougent sous la main. |
| 6 | `THEORY.4.p.2` | Avant de démarrer, vérifiez que la zone autour de la machine est **libre**, puis **klaxonnez**. | … Le klaxon avertit les personnes que vous ne voyez pas. |
| 7 | `THEORY.4.p.3` | Vérifiez aussi que le **frein de stationnement** est serré et que le **sélecteur de marche** est au **point mort**. | … Ainsi, le chargeur reste immobile au démarrage. |
| 8 | `THEORY.4.p.4` | Par temps froid, laissez le moteur et l'huile hydraulique **se réchauffer** avant un travail lourd. | … L'huile froide rend le bras et la direction plus lents. † |
| 9 | `THEORY.6.p.1` | … Vérifiez aussi que l'**alarme de recul** sonne. | … Elle avertit les piétons derrière la machine. |
| 10 | `THEORY.6.p.3` | Gardez les vitres, les rétroviseurs et la caméra **propres**. | … Une vitre sale agrandit les zones cachées. |
| 11 | `THEORY.6.p.4` | Circulez **seul** dans la cabine et réservez le godet aux matériaux. | … Le siège et la ceinture protègent une seule personne. Dans le godet, une personne peut tomber. |
| 12 | `THEORY.8.p.2` | Avant de creuser, faites localiser les **conduites souterraines** par Info-Excavation. | … Une conduite de gaz ou un câble électrique peut passer sous le sol. |
| 13 | `THEORY.8.p.5` | Éloignez-vous ensuite à **petits sauts**, pieds joints, sur au moins **10 m**. | … Ainsi, vos deux pieds restent au même point de tension. (raison donnée seulement au `QUIZ.10.e`) |
| 14 | `THEORY.9.p.4` | Gardez le godet **bas** et tournez seulement sur un sol plat. | … Un virage dans une pente met la machine en travers. |
| 15 | `THEORY.10.p.3` | Faites le plein **moteur arrêté**, sans fumer, et gardez un **extincteur** dans la machine. | … Les vapeurs de carburant s'enflamment facilement. |
| 16 | `THEORY.11.p.3` | Laissez tourner le moteur au ralenti quelques minutes, puis arrêtez-le et retirez la **clé**. | … Le ralenti laisse refroidir le moteur. La clé retirée empêche un démarrage par une autre personne. † (point ouvert 5) |
| 17 | `THEORY.12.p.2` | Installez la **barre de verrouillage de l'articulation**. | … Ainsi, l'articulation reste ouverte si quelqu'un tourne le volant. |
| 18 | `TECH.0.p.2` | Adaptez la vitesse au terrain et ralentissez avant les virages. | … Un virage rapide peut renverser le chargeur sur le côté. |
| 19 | `TECH.1.p.0` | Approchez le tas **en ligne droite**, le godet **à plat** et près du sol. | … En ligne droite, la machine reste stable et pousse avec toute sa force. (texte du `QUIZ.20.e`) |
| 20 | `TECH.2.p.3` | Servez-vous du godet pour creuser et ramasser, pas pour **frapper** le sol ou un objet. | « Servez-vous du godet pour creuser et ramasser. Un coup de godet abîme le godet, le bras et leurs axes. » |
| 21 | `TECH.3.p.3` | Levez le godet **avant** d'arriver au camion, puis videz-le lentement au **centre** de la benne. | … Ainsi, le godet passe au-dessus du rebord, et le matériau reste dans la benne. |
| 22 | `TECH.3.p.4` | Reculez avant d'abaisser le godet. | « Reculez avant d'abaisser le godet. Sinon, le godet accroche le rebord de la benne. » |
| 23 | `TECH.4.p.2` | Gardez la hauteur du tas **sous la hauteur** que le godet peut atteindre. | « Gardez le tas **plus bas** que le godet levé au maximum. Ainsi, vous pouvez toujours abattre le haut du tas. » (aussi B6) |
| 24 | `TECH.5.p.1` | Pour rouler, **inclinez** les fourches vers l'arrière et gardez la charge **basse**. | … La charge reste ainsi appuyée contre le talon. |
| 25 | `TECH.5.p.4` | Remplacez une fourche abîmée plutôt que de la réparer par **soudage**. | … La chaleur du soudage affaiblit l'acier de la fourche. † |
| 26 | `TECH.6.p.0` | Utilisez seulement un bras **homologué** par le fabricant, avec sa **table de charge**. | … La table donne la charge permise à chaque portée. |
| 27 | `TECH.6.p.3` | … et guidez-la avec un **câble guide**. | … Vos mains restent ainsi loin de la charge. |
| 28 | `TECH.6.p.4` | Passez la charge **loin des personnes** et levez-la toujours à la verticale. | … Une charge tirée en biais balance dès qu'elle quitte le sol. |
| 29 | `TECH.7.p.0` | Une **seule personne** donne les signaux, et elle reste dans votre champ de vision. | … Deux signaleurs peuvent donner des signaux contraires. |
| 30 | `TECH.8.p.1` | Nettoyez les marches, les vitres et les feux. | … Le quart suivant commence ainsi avec des marches sûres et une bonne vue. |
| 31 | `TECH.8.p.2` | Notez les **défectuosités** dans le registre, puis avisez votre superviseur. | … La personne du quart suivant connaît ainsi l'état de la machine. |
| 32 | `PARTS.attache.r` | Vérifiez que les axes sont verrouillés, puis pressez l'outil contre le sol avant le travail. | … Un outil mal verrouillé peut se détacher et tomber. |
| 33 | `SYMBOLS.freinStat.act` | Desserrez le frein au moment de partir et roulez toujours frein desserré. | … Un frein serré chauffe et s'use pendant la marche. |
| 34 | `SYMBOLS.phareRoute.act` | Passez aux feux de croisement devant un autre véhicule. | … Les feux de route éblouissent l'autre conducteur. |
| 35 | `SYMBOLS.pharesTravail.act` | Allumez-les quand la lumière baisse et éteignez-les sur la route. | … Sur la route, ils éblouissent les autres conducteurs. |
| 36 | `SYMBOLS.suspension.act` | Activez-la pour rouler et désactivez-la pour un travail précis près du sol. | … Avec la suspension, le bras bouge un peu sous la charge. |
| 37 | `SYMBOLS.kickdown.act` | Utilisez-le à l'entrée du tas, à basse vitesse. | … À vitesse élevée, le passage au premier rapport secoue la machine. † |
| 38 | `SYMBOLS.avar.act` | Ralentissez avant de changer de sens. … | « Ralentissez avant de changer de sens : un changement brusque secoue la charge et la transmission. … » |
| 39 | `SYMBOLS.tempMoteur.act` | … Attendez que le radiateur refroidisse avant d'ouvrir son bouchon. | … Le liquide chaud est sous pression et peut jaillir. |
| 40 | `SYMBOLS.filtreAir.act` | Faites nettoyer ou remplacer le filtre selon le manuel. | … Un filtre bouché fait perdre de la puissance au moteur. |
| 41 | `DRIVE_RULES.4` | … Godet levé, freinez en douceur. | « … Godet levé, freinez en douceur : un freinage brusque peut faire basculer le chargeur vers l'avant. » |
| 42 | `DRIVE_RULES.6` | Arrêtez le chargeur avant de **changer de sens de marche**. | … Un changement de sens en marche secoue la charge et la transmission. |

Les règles d'or (`GOLDEN_RULES`) restent sans raison : format de liste, les raisons sont sur les vignettes.

### Priorité 2 — écoute, cohésion, ton (B6, B2, B3)

| # | id | Phrase actuelle | Réécriture proposée | Critère |
|---|---|---|---|---|
| 43 | `THEORY.8.p.0` | Jusqu'à 550 000 volts, la distance passe à **8 m**, puis à **12 m** au-delà. | « Jusqu'à 550 000 volts, restez à **8 m** ou plus. Au-delà, restez à **12 m** ou plus. » | B6, B2 (même moule) |
| 44 | `PARTS.godet.r` | Plein, un godet plus gros que prévu dépasse la charge nominale. | « Un godet plus gros que prévu dépasse la charge nominale quand il est plein. » | B6 |
| 45 | `SYMBOLS.levage.act` | Quand vous le relâchez, le levier revient au neutre, sauf en position de flottement. | « Le levier revient au neutre quand vous le relâchez, sauf en position de flottement. » | B6 (cataphore) |
| 46 | `SYMBOLS.retourCreusage.d` | Cette fonction ramène seule le godet à plat, prêt à entrer dans le tas. | « Cette fonction ramène le godet à plat automatiquement. Le godet est alors prêt à entrer dans le tas. » | B6 (« seule » ambigu) |
| 47 | `SYMBOLS.avar.d` | … Il porte les lettres F, N et R. | « … La lettre F indique la marche avant, N le point mort et R la marche arrière. » | B6, B4 (loi 101 : marquage rattaché au nom français) |
| 48 | `TECH.6.d` | Près de la machine, un petit mouvement devient un **grand mouvement** au bout du bras. | « Le bras porte la charge loin devant les roues. Un petit mouvement du bras devient un **grand mouvement** de la charge. » | B6 |
| 49 | `STAB_TEXT.0.d` | … puis machine **en braquage maximal**. En braquage maximal, la machine est pliée au maximum à l'articulation. En braquage maximal, la valeur est plus petite : c'est elle qui sert à calculer la charge nominale. | « La machine pivote alors sur l'**essieu avant** : c'est la ligne de basculement. Le fabricant mesure cette charge deux fois : machine **en ligne droite**, puis machine **en braquage maximal**, c'est-à-dire pliée au maximum. La seconde valeur est la plus petite. Elle sert à calculer la charge nominale. » | B2, B6 (répétition, « la » ; définit la ligne de basculement) |
| 50 | `STAB_VOICE` | La charge nominale d'un godet est la moitié de la charge de basculement en braquage maximal. | « La charge nominale d'un godet est la moitié de la charge de basculement, machine pliée au maximum. » | B6 (terme non défini à l'écoute) |
| 51 | `STAB_NOTES.rear` | La machine bascule donc sur une ligne qui va de la roue avant, du côté bas, jusqu'à l'axe de l'essieu arrière. | « La machine bascule donc sur une ligne oblique. Cette ligne va de la roue avant du côté bas jusqu'à l'axe de l'essieu arrière. » | B6, A2 |
| 52 | `PARTS.cabine.d` | La cabine protège… La cabine protège aussi cette personne… La cabine a deux sorties, la porte et une sortie de secours. | « … c'est la structure ROPS. Elle protège aussi cette personne contre la chute d'objets : c'est la structure FOPS. Deux sorties permettent de quitter la cabine : la porte et une sortie de secours. » | B2 |
| 53 | `STEPS.drive.voice` | Le simulateur vous prépare à la pratique sur un vrai chargeur, que vous ferez avec votre formateur. | « Le simulateur vous prépare à la pratique. Ensuite, vous conduirez un vrai chargeur avec votre formateur. » | B6 (« que » ambigu) |
| 54 | `THEORY.5.p.3` | … penchez-vous à l'opposé du point de chute. | « … penchez-vous du côté opposé au renversement. » | B6 |
| 55 | `THEORY.9.d` | Si le **côté lourd** est en bas, la machine peut aussi basculer vers le bas. | « Si le **côté lourd** est en bas, la machine peut aussi basculer vers le bas de la pente. » | B6 |
| 56 | `sim.js:l778` | Le chargeur a touché un piéton. Le piéton était trop près de la machine. | « Le chargeur a touché un piéton. Le chargeur s'est approché trop près de lui. » | B3 (la faute ne passe pas au piéton) |
| 57 | `sim.js:l474` (×2) | Le bilan montre les points retirés pour chaque faute. / Lisez le bilan pour voir les fautes, puis recommencez l'exercice. | « Le bilan montre les points retirés pour chaque écart. » / « Lisez le bilan pour voir les écarts, puis recommencez l'exercice. » | B3 (D17 : sans reproche) |
| 58 | `sim.js:l428`, `sim.js:l189` (non extraits) | Aucune faute jusqu'ici. / Inspection avant usage : point conforme signalé à tort. | « Aucun écart jusqu'ici. » / « Inspection avant usage : point conforme signalé comme défectueux. » | B3 |
| 59 | `THEORY.5.p.0` (première mention dite de ROPS) | La structure **ROPS** de la cabine protège la personne aux commandes si la machine se renverse. | « La cabine a une structure de protection contre le renversement, la structure **ROPS**. Elle protège la personne aux commandes si la machine se renverse. » (même tour pour FOPS en `THEORY.5.p.1` : « la structure de protection contre la chute d'objets, ou FOPS ») | B6 (R5 : sigle expliqué à la première mention) |

### Priorité 3 — finition (A2, A4, B4)

| # | id | Phrase actuelle | Réécriture proposée | Critère |
|---|---|---|---|---|
| 60 | `main.js:l845` | On voit le tas de gravier et son panneau, le tas de pierre, le camion à benne à droite et le passage pour piétons. | « Le tas de gravier et son panneau sont devant. Le tas de pierre, le camion à benne et le passage pour piétons sont à droite. » (vérifier la position réelle dans la scène) | A2, A4, B1 |
| 61 | `THEORY.12.p.3` | … elle pousse alors la vieille graisse sale dehors. | « … elle chasse alors la vieille graisse sale. » | B4 |
| 62 | `QUIZ.3(theory).a.2`, `a.3` | Un risque possible / certain de blessure sérieuse | « Un risque possible / certain de blessure grave » | B4, B6 (un concept, un mot) |
| 63 | `STEPS.drive.voice` | Transportez la charge avec le godet bas, puis videz le godet dans la benne du camion ou dans l'aire de dépôt. | « Transportez la charge avec le godet bas. Videz-le ensuite dans la benne du camion ou dans l'aire de dépôt. » | A2 |
| 64 | `THEORY.11.p.1` | Déposez le godet à plat au sol, mettez le sélecteur de marche au point mort, puis serrez le frein de stationnement. | Garder (consigne en trois gestes ordonnés, 21 mots) ou « … au point mort. Serrez ensuite le frein de stationnement. » | A2 |
| 65 | `QUIZ.31(stab).e` | Plus le centre de gravité est haut, plus une petite pente ou un virage peut renverser la machine sur le côté. | « Plus le centre de gravité est haut, plus le chargeur se renverse facilement sur le côté, en pente ou en virage. » | A2 |
| 66 | `main.js:l601` | Pour votre machine, consultez sa fiche technique et son manuel : ils donnent la charge de basculement et la charge nominale réelles. | « Consultez la fiche technique et le manuel de votre machine. Ils donnent ses vraies charges de basculement et nominale. » | A2 |
| 67 | `index.html:l368` | En virage ou en articulant avec le godet plein, regardez la roue avant à l'extérieur : elle porte presque tout le poids. | « Godet plein, en virage, regardez la roue avant à l'extérieur. Elle porte presque tout le poids. » | A2 |
| 68 | `STEPS.discover.voice` | Vous apprendrez à nommer les pièces du chargeur sur roues… | « … les pièces clés du chargeur sur roues… » (même mot que `STEPS.discover.lead`, D8) | B4 |

Hors texte (code) : ajouter **LSST** à la liste des sigles gardés de `forVoice` (`src/voice-text.js`) ; ajouter
`sim.js:l189` et `sim.js:l428` à `extraire.mjs` ; harmoniser le `CLAUDE.md` du dépôt sur les touches nommées (point ouvert 4).

## 6. Les cinq corrections les plus importantes

1. **Raisons techniques** des consignes (P1, 42 points) : seule voie pour remonter B5 au-dessus de 8.
2. `STAB_TEXT.0.d` + `STAB_VOICE` + `STAB_NOTES.rear` (49, 50, 51) : définir « ligne de basculement » et « braquage
   maximal » une fois, sans triple répétition.
3. `THEORY.8.p.0` (43) : quatre seuils dans le même moule, sans « au-delà » orphelin.
4. Pronoms et attributs en tête (44, 45, 46, 48, 53) : chaque phrase se comprend à la première écoute.
5. Ton du bilan (56, 57, 58) : « écart » au lieu de « faute », et la faute ne passe pas au piéton.

## 7. Ce qui est réussi (à garder)

- Toutes les phrases dites sont sans symbole, avec unités et nombres en toutes lettres.
- Titres de vignette au bon geste, risques nommés par leur mot exact sans dramatiser (déjà conforme à la demande 157).
- Références légales justes et vérifiées (cadenassage corrigé selon D18).

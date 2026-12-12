# Critique du tour 3 — chargeur sur roues (jury indépendant, dernier tour)

Date : 2026-12-12. Branche `claude/qualite-textes` (commit a4cbc3c). Le critique n'a écrit aucun texte et n'a fait ni le
tour 1 ni le tour 2. Le suivi et les deux critiques précédentes ont été lus avant la lecture, comme demandé.

Angle du tour : **deux lecteurs simulés**. Chaque texte (1 271 textes extraits avec `--tout`) a été lu deux fois :

- **Lecteur 1** : conducteur de chargeuse d'expérience, 50 ans, qui lit difficilement et entend la narration une fois.
  Chaque phrase se comprend-elle à la première écoute ? Un passage est-il condescendant ou évident ?
- **Lecteur 2** : inspecteur ou formateur de la CNESST. Les valeurs, les références de loi et les termes du métier
  sont-ils exacts et sourcés ? Chaque consigne porte-t-elle sa raison technique ? Le ton est-il neutre et factuel,
  comme les guides de la CNESST, avec « vous » et l'impératif ?

Sources consultées : `chariotelevateur/docs/sources/` (INDEX, `Chargeuse_cour_usine.txt`, `RSST-S-2.1-r13.txt`,
`CSTC-S-2.1-r4.txt`, `guide-greage-levage.txt`, `securite-des-chariots-elevateurs.txt`). Comparaison avant / après :
même extracteur appliqué à `origin/main` et à la branche (1 273 et 1 271 textes), sur les nombres et sur les mots qui
fixent la force d'une règle (jamais, toujours, seulement, évitez, ne…).

## 0. Note

| A1 | A2 | A3 | A4 | A5 | **A /40** | B1 | B2 | B3 | B4 | B5 | B6 | **B /60** | **Total** |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 8,0 | 7,9 | 5,8 | 7,5 | 7,1 | **36,3** | 9 | 9 | 9 | 9 | **8** | 9 | **53** | **89,3** |

**Verdict : cible non atteinte.** Le total est de 89,3, sous 90. Aucun critère B n'est sous 8. **La barrière 1 n'est
pas levée** : une interdiction absolue de la section des lignes électriques est devenue « Évitez de… » (section 2).

Mesure A : `python3 /home/user/chariotelevateur/tools/qualite/analyse.py`, sur l'extraction par défaut (méthode du
suivi : 863 textes rédigés, sans titres ni libellés) : 1 359 phrases, moyenne 9,9 mots, 2 phrases de 21 mots, aucune
de plus de 25 → **36,3**. Pour information, sur l'extraction `--tout` (1 271 textes, titres et libellés compris) :
1 739 phrases, moyenne 8,8 mots → 35,9. Signalements justifiés : « blessure grave » ×5 (critère de la norme) ; passifs
d'état des légendes et de l'inspection (D15) ; « point mort », « flottement », « échappement » (D9).

Balayage (`balayage.py`, sur `--tout`) : **1 texte** hors extraction, `voice-text.js:17` (expression régulière de
`forVoice`, du code jamais affiché) : exclusion justifiée, déjà notée au suivi (H1).

## 1. Partie B — notes justifiées

**B1 Phrase complète — 9.** Le texte est fait de phrases sujet-verbe-complément, au sujet visible :
`TECH.6.d` « Le bras porte la charge loin devant les roues. Un petit mouvement du bras devient un grand mouvement de la
charge. » ; `INSPECTION.freins.bad` « La machine avance lentement alors que le frein de stationnement est serré. » ;
`THEORY.8.p.0` (quatre seuils, même moule). Les restes nominaux sont des listes après un deux-points, acceptables :
`TECH.5.p.3` « Vérifiez les fourches : fissures, talon tordu, lame usée. » ; `TECH.8.p.3` « Stationnez selon la
procédure : godet au sol, frein serré… ». Attribut en tête encore présent : `QUIZ.11.e` « Chargé, le godet est le côté
lourd ».

**B2 Cohésion — 9.** Les défauts du tour 2 sont corrigés (`STAB_TEXT.0.d`, `PARTS.cabine.d`, `THEORY.8.p.0`). Les liens
disent le vrai rapport : `THEORY.9.p.5` « Au point mort, le frein moteur ne retient plus la machine. En descente, gardez
donc une marche engagée. » Nouveau moule mécanique, né des raisons ajoutées : « Ainsi, … » revient **13 fois**, deux fois
de suite dans `TECH.3.p.3` / `TECH.3.p.4` et dans `TECH.8.p.1` / `TECH.8.p.2`. À l'écoute de la vignette Camion, le
lecteur 1 entend « Ainsi, … Ainsi, … ». `STAB_TEXT.0.d` : « Cette seconde valeur » arrive après une phrase qui parle de
la machine pliée, pas d'une valeur.

**B3 Ton — 9.** Ton sobre et factuel, risque nommé par son mot exact, sans drame : `THEORY.7.d` « Une personne placée à
cet endroit reste prise entre les châssis. » ; `QUIZ.13.e` « Un jet fin d'huile sous pression traverse un gant et la
peau. » ; bilan sans reproche (D20) : `sim.js:l474` « Le bilan montre les points retirés pour chaque écart. » Le
lecteur 1 ne trouve rien de condescendant ; quelques raisons frôlent l'évidence sans gêner (`THEORY.6.p.3` « Ainsi,
vous voyez mieux les piétons autour de la machine. »). Le lecteur 2 relève une perte d'autorité : les rédactions
successives ont changé presque toutes les interdictions absolues en gestes positifs (« Ne passez jamais sous le bras
levé » → « Restez hors de l'espace sous le bras levé »). La demande 157 permet « Ne… jamais » pour une interdiction
absolue, comme dans les guides de la CNESST ; ici, deux de ces changements affaiblissent la règle (section 4, BL1 et BL3).

**B4 Langue — 9.** Aucun calque, typographie correcte, loi 101 tenue (`DRIVE_KEYS`, « Bouton supérieur droit (RB) »).
Restes : `QUIZ.32(stab).e` « la marge est plus petite qu'elle en a l'air » (tour familier ; la forme soignée est
« qu'elle n'en a l'air ») ; `explore.js:l337` « À quoi ça sert » (familier, titre de bloc) ; un concept, deux mots :
« diapositives » (`phone-ui.js:l123`, `index.html:title@105`) et « vignettes » partout ailleurs ; « rempli en dôme »
(`index.html:l366`) et « comble » (`index.html:title@322`).

**B5 Pédagogie de sécurité — 8.** Nette progression : la grande majorité des consignes portent leur raison, au sujet
visible et sourcée : `THEORY.10.p.3` « Faites le plein moteur arrêté et sans fumer : les vapeurs de carburant peuvent
prendre feu. » (RSST, art. 51) ; `TECH.6.p.3` « Le câble retient la rotation de la charge, et vos mains restent loin. »
(RSST, art. 255) ; `DRIVE_RULES.4`. Titres au bon geste partout. Ce qui retient la note à 8 :
- `THEORY.8.p.4` : « Évitez de toucher la machine et le sol en même temps. » La source et D21 disent « jamais »
  (barrière 1).
- `THEORY.8.p.5` et `QUIZ.10` : « petits sauts, pieds joints » ; la source (*Gréage et levage*, p. 145) et D21 disent
  « à petits pas » (pieds rapprochés).
- `THEORY.6.p.4` : « Réservez le godet aux matériaux, car une personne peut en tomber » remplace « Ne levez jamais une
  personne dans le godet » ; la Fiche chargeuse (mesure 3, p. 20-21) dit « Interdire… le levage de personnes ».
- Règle contradictoire : `SYMBOLS.avar.act` « **Ralentissez** avant de changer de sens » ; `DRIVE_RULES.6` et
  `sim.js:say.reverse-moving` « **Arrêtez** le chargeur avant de changer de sens de marche ».
- Encore une dizaine de consignes sans raison : les 5 refus et 2 corrections partielles du tour 2, puis
  `SYMBOLS.flottement.act`, `SYMBOLS.huileMoteur.act`, `SYMBOLS.tempTrans.act`, `PARTS.contrepoids.r`.

**B6 Écoute et lecture difficile — 9.** Unités en toutes lettres à la voix (« 10 mètres », « 125 000 volts ») ; « plu »
bien prononcé dans « ne… plus » et « plus bas » ; ROPS et FOPS expliqués par leur fonction ; aucune parenthèse de loi lue.
Le lecteur 1 bute encore sur : `QUIZ.11(theory).a.0` « En marche arrière, godet bas, du côté du haut » (« bas » et
« haut » dans le même choix) ; `STAB_TEXT.0.d` « Cette seconde valeur » ; `QUIZ.32.e` « qu'elle en a l'air » ;
`THEORY.10.p.4` « (paille, papier, huile) » lu entre parenthèses, et l'huile n'est pas un débris.

## 2. Barrières

| # | Barrière | Verdict | Détail |
|---|---|---|---|
| 1 | Valeur, référence légale, règle de sécurité | **NON LEVÉE** | Valeurs et références : inchangées ou passées en lettres (« 3 points » → « trois points », « 40° » → « 40 degrés », « 3,1 m³ » → « 3,1 mètres cubes ») ; RSST art. 195 à 207 (D18) ; CSTC art. 5.2.1 (3, 5, 8, 12 m) conforme au tableau (`CSTC-S-2.1-r4.txt` l. 2954-2965). Force des règles : **`THEORY.8.p.4`** dit maintenant « **Évitez** de toucher la machine et le sol en même temps » ; `origin/main` disait « Ne touchez **jamais**… », comme la source (*Gréage et levage* p. 144 : « Il ne doit jamais en descendre par les marches ») et D21 (« sans jamais toucher la machine et le sol en même temps »). Une interdiction absolue est devenue un conseil, sans source. Deuxième affaiblissement, moins grave : `THEORY.6.p.4` (levage de personnes, voir BL3). Les autres passages de « Ne… jamais » au positif gardent le sens (`PARTS.bras.r`, `THEORY.7.p.0`, `TECH.4.p.0`, `PARTS.roues.r`…). |
| 2 | Terme du métier | **levée** | Godet, bras de levage, vérin de cavage, timonerie en Z, essieu oscillant, contrepoids, flottement, cavage, linguet, attache rapide, lame d'usure, charge nominale, charge de basculement, ligne de basculement : gardés. « Opérateur » seulement dans « manuel de l'opérateur » (D11). |
| 3 | Texte = image | **levée** | `troisPoints` (personne face à la machine, trois appuis numérotés, saut barré « Ne sautez pas ») = `THEORY.3.img` ; `cle` sans marquage 0/I/II = `SYMBOLS.cle.d` ; `illustrations.js:l303` « Godet à côté de la cabine » = `TECH.3.img` ; `ligne` « 3 m ou plus », « < 125 000 V » = `THEORY.8.img` ; `ceinture` (F, N, R ; P rouge) = `THEORY.4.img`, `SYMBOLS.avar.d`. Réserve mineure : `THEORY.3.img` ne nomme pas le saut barré que le dessin montre (P15). |
| 4 | Consignes du propriétaire | **levée** | D2, D3, D8, D11, D12, D14, D18, D19, D20 respectées ; `CLAUDE.md` du dépôt harmonisé (touches nommées, D19). **D21** (décision de la direction, « et chargeur si une ligne est évoquée ») n'est pas appliquée : petits sauts au lieu de petits pas ; voir BL2. Si la direction tient D21 pour une consigne inscrite, cette barrière tombe aussi. |

Contrôles techniques :
- `node tools/narration-texts.mjs > /dev/null` : **réussi** (code 0, 212 phrases ; aucun symbole lu ; « % » dit « pour cent »).
- `npm run build` : **réussi** (`app/chargeur.js` 1 023,5 ko, `style-tech.css` 309 règles) ; arbre de travail propre
  après la compilation (rien à commettre).

## 3. Vérification du tour 2 (échantillon de 40 points sur 68, plus H1 à H6)

| Points vérifiés dans le texte actuel | Verdict |
|---|---|
| 1, 2, 3, 4, 5, 6, 7, 9, 10, 12, 14, 15, 17, 18, 19, 20, 21, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 36, 38, 39, 41 | faits ; raisons courtes, au sujet visible, sources du suivi plausibles (RSST art. 51, 253, 255, 282 et CSTC art. 3.10.12, 3.15.1 vérifiés dans le texte) |
| 11 (`THEORY.6.p.4`) | fait pour le passager (RSST art. 282, exact) ; **le godet est affaibli** (BL3) |
| 13 (`THEORY.8.p.5`) | fait, mais la technique (« petits sauts ») contredit la source et D21 (BL2) |
| 22 (`TECH.3.p.4`) | fait ; crée la répétition « Ainsi, … Ainsi, … » avec 21 (P1) |
| 42 (`DRIVE_RULES.6`) | fait ; contredit `SYMBOLS.avar.act` (BL4, défaut ancien, présent dans `origin/main`) |
| 43, 44, 45, 46, 47, 48, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68 | faits |
| 49 (`STAB_TEXT.0.d`) | fait ; reste « Cette seconde valeur » au référent éloigné (P6) |
| H1 (extraction complète), H2 (D19), H3 (« écart »), H4 (sigles de `forVoice`), H5, H6 | faits ; balayage à 1 (justifié) ; « LSST » épelé |

**Résultat : tous les points marqués « fait » le sont vraiment.** Deux corrections ont porté un défaut voisin (11, 13).

### Les 5 refus et les 2 corrections partielles

Une raison n'a pas besoin d'un document quand c'est un fait physique simple qu'un mécanicien confirme. Sur ce critère,
**les 7 raisons peuvent être ajoutées maintenant**. Le manuel du fabricant reste nécessaire seulement pour les durées, les
vitesses et les méthodes propres au modèle.

| N° | id | Verdict | Raison proposée (fait physique ou fait déjà dans la formation) | Ce qui exige le manuel |
|---|---|---|---|---|
| 8 | `THEORY.4.p.4` | refus **non justifié** | « L'huile froide est épaisse : le bras et la direction répondent plus lentement. » (fait physique) | la durée et le régime de réchauffage |
| 33 | `SYMBOLS.freinStat.act` | refus **non justifié** | « Serré pendant la marche, le frein chauffe et s'use. Il retient ensuite moins bien la machine à l'arrêt. » (fait physique ; la formation dit déjà « Le frein de stationnement sert à l'arrêt », `sim.js:say.park-moving`, et « les freins peuvent chauffer », `QUIZ.16.e`) | rien |
| 34 | `SYMBOLS.phareRoute.act` | refus **non justifié** | « Les feux de route éblouissent l'autre conducteur. » (fait d'usage courant) | rien (la distance du Code de la sécurité routière n'est pas à donner) |
| 35 | `SYMBOLS.pharesTravail.act` | refus **non justifié** | « Sur la route, ils éblouissent les autres conducteurs. » | rien |
| 40 | `SYMBOLS.filtreAir.act` | refus **non justifié** | « Un filtre bouché laisse passer moins d'air, et le moteur perd de la puissance. » (fait physique) | la méthode : nettoyage permis ou remplacement seulement (élément de sécurité) |
| 16 | `THEORY.11.p.3` | partiel **à compléter** | Ralenti : « Le ralenti laisse refroidir le moteur avant l'arrêt. » La formation le dit déjà (`SYMBOLS.tempMoteur.act` : « laissez le moteur au ralenti pour le refroidir »). Clé : la raison actuelle (« la machine reste arrêtée jusqu'à votre retour ») est faible ; la vraie raison est « Sans la clé, personne d'autre ne peut démarrer la machine. » La Fiche chargeuse (mesure 3) vise le ralenti prolongé à l'arrêt (gaz d'échappement) : pas de contradiction avec un refroidissement court. | la durée (« quelques minutes ») |
| 37 | `SYMBOLS.kickdown.act` | partiel **à compléter** | « À basse vitesse, la machine entre dans le tas sans choc. » La formation le dit déjà (`QUIZ.20.e` : « la vitesse réduite évite le choc et le patinage » ; `TECH.2.d` : le choc fatigue la machine). | si la transmission refuse la rétrogradation au-dessus d'une vitesse (propre au modèle) |

## 4. Problèmes restants

### Bloquants (barrière ou cible)

| id | Endroit | Texte actuel | Problème et règle | Réécriture proposée |
|---|---|---|---|---|
| **BL1** | `data.js:THEORY.8.p.4` | S'il y a un feu, **sautez** loin de la machine, **pieds joints**. Évitez de toucher la machine et le sol en même temps. | Barrière 1 : une interdiction absolue devient un conseil. Source : *Gréage et levage* p. 144 ; D21. Demande 157 : « Ne… jamais » pour une interdiction absolue, suivi de sa raison. | « S'il y a un feu, **sautez** loin de la machine, **pieds joints**. Ne touchez **jamais** la machine et le sol en même temps : le courant passerait par votre corps. Ne descendez pas par les marches. » |
| **BL2** | `data.js:THEORY.8.p.5` ; `QUIZ.10(theory).a.0` et `.e` | Éloignez-vous ensuite à **petits sauts**, pieds joints, sur au moins **10 m**. Pieds joints, vos deux pieds restent à la même tension. … / « Sauter pieds joints, puis faire de petits sauts » / « Faites donc de petits sauts sur au moins 10 m. » | Décision D21 et source (*Gréage et levage* p. 145 : « traverser lentement et à petits pas la zone sous tension », pas de longues enjambées) non appliquées. Le lecteur 2 relève l'écart avec le guide de la CNESST. « 10 m » : valeur ancienne (déjà dans `origin/main`), absente du dossier des sources ; à confirmer (Hydro-Québec) ou à garder avec la mention au suivi. | `THEORY.8.p.5` : « Éloignez-vous ensuite lentement, à **petits pas**, pieds rapprochés, sur au moins **10 m**. À grands pas, vos deux pieds touchent deux points de tension différente. Attendez l'accord d'Hydro-Québec avant de revenir. » ; `QUIZ.10.a.0` : « Sauter pieds joints, puis marcher à petits pas » ; `QUIZ.10.e`, dernière phrase : « Éloignez-vous donc lentement, à petits pas, sur au moins 10 m. » (les distracteurs « grands pas », « courir », « ramper » restent) |
| **BL3** | `data.js:THEORY.6.p.4` | Circulez **seul** dans la cabine : le siège et la ceinture protègent une seule personne. Réservez le godet aux matériaux, car une personne peut en tomber. | Le lecteur 2 lit un conseil là où la source interdit : Fiche chargeuse, mesure 3 (« Interdire l'utilisation de la chargeuse pour effectuer du levage de personnes ») ; CSTC art. 2.15.1 3° a). Raison incomplète (chute **et** coincement). | « Circulez **seul** dans la cabine : le siège et la ceinture protègent une seule personne. Ne levez **jamais** une personne dans le godet : elle peut tomber ou rester coincée. » |
| **BL4** | `data.js:SYMBOLS.avar.act` (et `DRIVE_RULES.6`, `sim.js:say.reverse-moving`) | Ralentissez avant de changer de sens : un changement brusque peut faire tomber la charge du godet. … | Contrôle de cohérence de la grille : la même règle dit « ralentissez » ici et « arrêtez » dans les règles de conduite et dans le simulateur. Le lecteur 2 demande laquelle vaut. | Aligner sur la règle que le simulateur applique : « Arrêtez la machine avant de changer de sens : un changement brusque peut faire tomber la charge du godet. Pour démarrer et pour stationner, mettez le sélecteur au point mort. » (décision de la direction à noter au suivi) |
| **BL5** | les 7 consignes de la section 3 (n° 8, 16, 33, 34, 35, 37, 40) | voir section 3 | B5, demande 157 : consigne sans raison technique. Les raisons sont des faits physiques simples ou des faits déjà dans la formation. | voir section 3 ; texte complet : `THEORY.4.p.4` « … avant un travail lourd. L'huile froide est épaisse : le bras et la direction répondent plus lentement. » ; `SYMBOLS.freinStat.act` « Desserrez le frein de stationnement avant de partir. Serré pendant la marche, il chauffe et s'use. » ; `SYMBOLS.phareRoute.act` « Passez aux feux de croisement devant un autre véhicule. Les feux de route éblouissent l'autre conducteur. » ; `SYMBOLS.pharesTravail.act` « Allumez-les quand la lumière baisse. Éteignez-les sur la route, car ils éblouissent les autres conducteurs. » ; `SYMBOLS.filtreAir.act` « Faites nettoyer ou remplacer le filtre selon le manuel. Un filtre bouché laisse passer moins d'air, et le moteur perd de la puissance. » ; `THEORY.11.p.3` « Laissez tourner le moteur au ralenti quelques minutes : il refroidit avant l'arrêt. Arrêtez-le ensuite et retirez la **clé**. Sans la clé, personne d'autre ne peut démarrer la machine. » ; `SYMBOLS.kickdown.act` « Utilisez-le en entrant dans le tas à basse vitesse. Le premier rapport donne plus de force, et la basse vitesse évite le choc. » |
| **BL6** | `data.js:SYMBOLS.flottement.act` | Utilisez-la pour niveler en marche arrière, et seulement avec le godet au sol. | B5 : la raison de « seulement godet au sol » manque ici. Elle est dans `QUIZ.37.e`. | « Utilisez-la pour niveler en marche arrière, godet au sol. Godet levé, le bras descendrait seul, car les vérins le laissent libre. » |
| **BL7** | `data.js:SYMBOLS.huileMoteur.act` | Immobilisez la machine en lieu sûr et arrêtez aussitôt le moteur. Avisez ensuite le mécanicien. | B5 : le « aussitôt » n'a pas sa raison (fait physique). | « … et arrêtez aussitôt le moteur. Sans pression d'huile, les pièces du moteur frottent et s'abîment en peu de temps. Avisez ensuite le mécanicien. » |

Estimation : BL1 à BL7 → barrière 1 levée, B5 = 9, B = 54, total ≈ **90,3**. Les corrections de finition P1, P2, P6 et P8
consolident B2 et B6.

### Finition (à faire si possible dans le même lot)

| id | Endroit | Texte actuel | Problème et règle | Réécriture proposée |
|---|---|---|---|---|
| P1 | `TECH.3.p.4` ; `TECH.8.p.2` | Ainsi, le godet dégage le rebord de la benne. / Ainsi, la personne du quart suivant connaît l'état de la machine. | B2 : « Ainsi, » deux fois de suite (13 fois en tout) | « Reculez avant d'abaisser le godet. Sinon, le godet accroche le rebord de la benne. » / « … puis avisez votre superviseur. La personne du quart suivant connaît alors l'état de la machine. » |
| P2 | `QUIZ.32(stab).e` | … et la marge est plus petite qu'elle en a l'air. | B4, B6 : tour familier, sujet abstrait | « La ligne de basculement passe donc plus près du centre : sur le côté, la machine bascule plus facilement. » |
| P3 | `explore.js:l337` | À quoi ça sert | B4 : registre familier (« ça ») | « À quoi sert cette pièce » |
| P4 | `phone-ui.js:l123` ; `index.html:title@105` | Une voix lit les pages et les diapositives. | B4 : un concept, un mot (« vignettes » ailleurs) | « Une voix lit les pages et les vignettes. » |
| P5 | `index.html:l366` | Un godet de gravier rempli en dôme porte 105 % de la charge nominale. | B4 : « comble » dans l'infobulle `title@322`. Lecteur 2 : selon ISO 7546, la capacité donnée par la fiche technique est la capacité **comble** ; le simulateur traite 3,1 m³ comme un godet **ras** (`sim-physics.js:34`). À vérifier sur la fiche type. | « Un godet comble de gravier porte 105 % de la charge nominale. » (et vérifier ras / comble) |
| P6 | `STAB_TEXT.0.d` | … puis machine **en braquage maximal**. Au braquage maximal, la machine est pliée au maximum à l'articulation. Cette seconde valeur est la plus petite. | B6 : référent éloigné | « … puis machine **en braquage maximal**, c'est-à-dire pliée au maximum à l'articulation. La valeur en braquage maximal est la plus petite. Elle sert à calculer la charge nominale. » |
| P7 | `THEORY.10.p.4` | Enlevez les **débris** (paille, papier, huile) autour du moteur et de l'échappement. | B6 : parenthèse lue ; l'huile n'est pas un débris ; raison seulement dans `.d` | « Enlevez la paille, le papier et l'huile accumulés autour du moteur et de l'échappement. Les pièces chaudes peuvent les enflammer. » |
| P8 | `QUIZ.11(theory).a.0` | En marche arrière, godet bas, du côté du haut | B6 : « bas » et « haut » se mêlent à l'écoute | « En marche arrière, godet bas et tourné vers le haut » |
| P9 | `main.js:warn@639` | ⚠ La charge dépasse la charge nominale : la marge de sécurité disparaît. | Lecteur 2 : inexact ; au-dessus de 100 %, la marge diminue (elle disparaît à la charge de basculement) ; `index.html:l366` dit « diminue » | « ⚠ La charge dépasse la charge nominale : la marge prévue pour les bosses et les freinages diminue. Réduisez la charge. » |
| P10 | `SYMBOLS.carburant.act` | … une panne sèche peut faire entrer de l'air dans le circuit. | B6 : quel circuit ? quel effet visible ? | « … une panne sèche fait entrer de l'air dans le circuit de carburant, et le moteur peut refuser de redémarrer. » |
| P11 | `PARTS.contrepoids.r` ; `QUIZ.45.e` | Ajoutez du poids seulement avec l'accord du fabricant. | B5 : raison absente (fait physique) | « … seulement avec l'accord du fabricant. Un poids ajouté charge davantage les essieux et les freins. » |
| P12 | `SYMBOLS.tempTrans.act` | Réduisez la charge de travail. Si le voyant reste allumé, … | B5 : raison absente (fait physique) | « Réduisez la charge de travail : une huile trop chaude protège mal les pièces de la transmission. Si le voyant reste allumé, … » |
| P13 | `SYMBOLS.prechauffage.act` | Attendez que le témoin s'éteigne, puis démarrez. | B5 : raison absente | « … puis démarrez. Le moteur froid démarre alors plus facilement. » |
| P14 | `THEORY.5.p.3` | Tenez fermement le volant et penchez-vous du côté opposé au renversement. | B5 : raison absente (fait physique, déjà dans `THEORY.5.img`) | « … Votre corps reste ainsi dans l'espace protégé de la cabine. » |
| P15 | `THEORY.3.img` | Le corps fait face à la machine et garde trois points d'appui. Les mains tiennent les mains courantes. | Barrière 3 (réserve) : le dessin montre aussi un saut barré « Ne sautez pas » que la légende ne nomme pas | « … Les mains tiennent les mains courantes. À gauche, le saut barré montre le geste interdit. » |
| P16 | `PARTS.bras.r`, `PARTS.verinLevage.r`, `TECH.3.p.1`, `THEORY.11.p.4` | Restez hors de l'espace sous le bras levé. / Passez le godet à côté de la cabine… / Si le site demande de laisser le moteur en marche, suivez sa consigne. | Lecteur 2 : interdictions absolues des guides et du CSTC (art. 3.10.3.2 b, 3.10.3.3 a : personne sous les bras de levage ni sous la charge) ; demande 157 les permet. `THEORY.11.p.4` ne dit plus la règle par défaut. | « Ne passez **jamais** sous le bras levé. » ; « Ne passez **jamais** le godet au-dessus d'une personne ni de la cabine du camion : du matériau peut tomber. » ; « Ne quittez pas la cabine moteur en marche, sauf si la procédure du site le demande. » |
| P17 | `TECH.6` (bras de manutention) | — | Lecteur 2, point de vigilance terrain (grille, consigne 4) : le CSTC art. 3.10.3.3 limite le levage avec une chargeuse, sur un chantier de construction, aux travaux d'égouts, d'aqueducs, de ponceaux et de sautage, selon une méthode écrite de l'employeur ; il interdit l'élingue accrochée aux dents du godet. Ajout d'une règle sourcée : décision de la direction. | Ajouter à `TECH.6.p.2` : « Ne levez **jamais** une charge avec une élingue accrochée aux dents du godet (CSTC, art. 3.10.3.3). Les dents ne sont pas conçues pour retenir une charge. » |
| P18 | `QUIZ.24(tech).e` | … perd une grande partie de sa résistance. | Lecteur 2 : imprécis ; un chiffre (la capacité baisse d'environ 20 %) exige une source (ISO 5057), absente du dossier | garder tel quel, ou ajouter le chiffre seulement avec sa source |

## 5. Ce qui est réussi (à garder)

- Les raisons techniques ajoutées au tour 2 sont presque toutes justes, courtes et sourcées. Le lecteur 2 reconnaît
  le ton des guides de la CNESST (`THEORY.10.p.3`, `TECH.6.p.3`, `TECH.7.p.0`, `THEORY.12.p.2`).
- Références de loi exactes et vérifiées dans le texte : LSST art. 49, 51, 186 ; RSST art. 51, 195 à 207, 253, 255, 282 ;
  CSTC art. 3.10.12, 3.15.1, 5.2.1.
- Le lecteur 1 comprend tout à la première écoute, sauf les quelques phrases citées en B6. Aucun texte n'est
  condescendant, aucun sigle n'est lu sans explication.
- Bilan du simulateur sans reproche (D20), titres au bon geste, vocabulaire du métier intact.

## 6. Conclusion pour la direction

Le texte est à **89,3**, à moins d'un point de la cible. Après trois tours, les gains de style sont faits. Ce qui reste
touche l'**exactitude** : une interdiction affaiblie (BL1, barrière), la technique d'éloignement d'une machine sous tension
(BL2, D21), le levage de personnes (BL3) et une règle contradictoire (BL4). Les raisons manquantes (BL5 à BL7) sont des
faits physiques simples ; elles n'ont pas besoin du manuel. Avec BL1 à BL7, la formation atteint la cible (≈ 90,3, aucun
critère sous 8, aucune barrière). La direction tranche BL4 (« arrêtez » ou « ralentissez ») et P17 (ajout d'une règle du CSTC).

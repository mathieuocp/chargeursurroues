# Vérification finale — chargeur sur roues (contrôle indépendant des corrections du tour 3)

Date : 2026-12-12. Branche `claude/qualite-textes`, commit `fed2a3d`. Le vérificateur n'a écrit aucun texte et n'a vu
aucune correction avant ce contrôle. Lus : `grille.md`, `decisions.md` (D1 à D21), `critiques/tour-3.md` (89,3, barrière 1
non levée, BL1 à BL7 bloquants), `suivi.md` (section « Tour 3 — corrections »).

Méthode : extraction selon le suivi (`extraire.mjs` et `extraire.mjs --tout`) ; `analyse.py --details` ; `balayage.py` ;
comparaison texte par texte de l'extraction `--tout` entre `8762195` (critique du tour 3) et `fed2a3d` (1 200 textes de
part et d'autre, 45 textes changés, tous lus) ; `git diff 8762195` sur `index.html`, `README.md`, `explore.js`, `main.js`,
`phone-ui.js` ; captures Playwright (1366 × 768) des vignettes changées ; contrôle des sources dans
`chariotelevateur/docs/sources/`.

## 0. Note

| A1 | A2 | A3 | A4 | A5 | **A /40** | B1 | B2 | B3 | B4 | B5 | B6 | **B /60** | **Total** |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 8,0 | 7,9 | 5,8 | 7,5 | 7,1 | **36,3** | 9 | 9 | 9 | 9 | 9 | 9 | **54** | **90,3** |

**Verdict : cible atteinte.** 90,3 ≥ 90 ; aucun critère B sous 8 ; aucune barrière.

Mesure A (863 textes, 1 379 phrases, moyenne 9,9 mots, écart-type 4,0) : 2 phrases de 21 mots (`SIGNALS.urgence.d`,
`index.html:l365`, descriptions, sous 25), aucune de plus de 25. Signalements justifiés : « blessure grave » ×5 (définition
des mots-indicateurs de la norme) ; « procédure » ×3 (nom du document) ; passifs d'état (D15) ; « flottement »,
« échappement » (D9). Les nouvelles négations sont des interdictions absolues voulues (demande 157).
Balayage `--tout` : 1 texte hors extraction, `voice-text.js:17` (expression régulière de `forVoice`, jamais affichée) :
exclusion justifiée (H1).

## 1. Bloquants BL1 à BL7

| N° | Texte actuel | Verdict |
|---|---|---|
| BL1 `THEORY.8.p.4` | « S'il y a un feu, **sautez** loin de la machine, **pieds joints**. Ne touchez **jamais** la machine et le sol en même temps : le courant passerait par votre corps. Ne descendez donc pas par les marches. » | **fait.** Conforme à *Gréage et levage* p. 144 (`guide-greage-levage.txt` l. 6647-6650) et à D21. Raison technique présente. |
| BL2 `THEORY.8.p.5`, `QUIZ.10` | « Éloignez-vous ensuite lentement, à **petits pas**, pieds rapprochés, sur au moins **10 m**. À grands pas, vos pieds touchent deux points de tension différente. » ; choix « Sauter pieds joints, puis marcher à petits pas » ; distracteur « … à grands pas » | **fait.** Conforme à la p. 145 (l. 6665-6672 : « traverser lentement et à petits pas », pas de « longues enjambées »). Aucune autre mention de « petits sauts » (`README.md` corrigé aussi). « 10 m » : valeur inchangée depuis `origin/main`, sans source au dossier, notée au point ouvert 7 : pas de barrière (rien n'a changé). |
| BL3 `THEORY.6.p.4` | « Ne levez **jamais** une personne dans le godet : elle peut tomber ou rester coincée. » | **fait.** Fiche chargeuse, mesure 3 (`Chargeuse_cour_usine.txt` l. 801) ; CSTC art. 2.15.1 3° a) (l. 578). |
| BL4 `SYMBOLS.avar.act` | « Arrêtez la machine avant de changer de sens. Sinon, la transmission subit un choc, et la charge peut tomber du godet. » | **fait.** Même règle que `DRIVE_RULES.6` et le simulateur ; plus aucune occurrence de « Ralentissez avant de changer de sens ». |
| BL5 (7 consignes) | `THEORY.4.p.4` huile froide épaisse ; `SYMBOLS.freinStat.act` frein qui chauffe et s'use ; `phareRoute`, `pharesTravail` éblouissement ; `filtreAir` puissance ; `THEORY.11.p.3` ralenti et clé ; `kickdown` force et choc | **faits.** Faits physiques simples, sans durée ni méthode propre au modèle. |
| BL6 `SYMBOLS.flottement.act` | « … seulement avec le godet au sol. Avec le godet levé, le bras descendrait seul, car les vérins le laissent libre. » | **fait** (même raison que `QUIZ.37.e`). |
| BL7 `SYMBOLS.huileMoteur.act` | « Sans pression d'huile, les pièces du moteur frottent et s'abîment en peu de temps. » | **fait.** |

## 2. Finition P1 à P16 (P17 et P18 refusés par la direction, refus justifiés)

| N° | Verdict |
|---|---|
| P1 | fait : « Ainsi, » passe de 13 à 6, dispersés ; plus deux fois de suite (`TECH.3.p.3`/`p.4`, `TECH.8.p.1`/`p.2` vérifiés). |
| P2 | fait : « … sur le côté, la machine bascule plus facilement. » (sujet visible, tour familier retiré). |
| P3 | fait : « À quoi sert cette pièce ». |
| P4 | fait : « vignettes » dans `phone-ui.js` et l'infobulle de `index.html` ; « diapositives » ne reste que dans un commentaire d'outil. |
| P5 | fait : « Un godet comble de gravier porte 105 % » ; quiz : « plein à ras ». Calcul vérifié : gravier à ras 3,1 × 1,8 = 5,58 t = 96 % (permis) ; comble × 1,1 = 6,14 t = 105 % ; sable mouillé à ras 6,5 t (dépasse). La bonne réponse du quiz reste juste. Aucune valeur changée. |
| P6 | fait : « La charge de basculement est alors la plus petite. Cette valeur sert à calculer… » (référent proche). |
| P7 | fait : parenthèse retirée, raison ajoutée (« Les pièces chaudes peuvent les enflammer. ») ; accord « la paille, le papier et l'huile accumulés » correct. |
| P8 | fait : « En marche arrière, godet bas, en ligne droite » ; distracteur parallèle ; `.e` « Le godet chargé est le côté lourd ». |
| P9 | fait : « la marge prévue pour les bosses, les freinages et les virages diminue » (exact, comme `index.html:l366`). |
| P10 à P14 | faits : raisons physiques courtes, sujet visible. |
| P15 | fait ; capture : le saut barré est bien à gauche du dessin (`troisPoints`). |
| P16 | fait : « Ne passez **jamais** sous le bras levé, car il peut descendre. » ; « Ne passez donc **jamais** sous un godet levé. » ; `TECH.3.p.1` garde le geste en tête puis l'interdiction ; `THEORY.11.p.4` redit la règle par défaut (CSTC art. 3.10.3.2 b), 3.10.3.3 a)). |

Retouches hors liste (mesure A) : `THEORY.7.p.2`, `QUIZ.35.e`, `QUIZ.38.e`, `main.js:l1158` : même sens, phrases positives.

### Défauts voisins recherchés

Les 45 textes changés ont été relus dans leur vignette, avec le paragraphe d'avant et d'après.

- **Aucun défaut de sens ni de cohérence créé.** Les règles concordent d'un écran à l'autre (changer de sens, petits pas,
  levage de personnes, bras levé).
- Deux lourdeurs mineures, sans effet sur la note :
  - `THEORY.11.p.3` répète deux mots dans la même phrase : « Laissez tourner le moteur au ralenti quelques minutes : le ralenti
    laisse refroidir le moteur. » Forme plus légère : « … au ralenti quelques minutes : il refroidit avant l'arrêt. »
  - `THEORY.11.p.4` suit `p.3`, qui arrête déjà le moteur. Le point sert surtout à l'exception (procédure du site). C'est une
    redite légère, acceptable comme rappel.

## 3. Barrières

| # | Barrière | Verdict | Détail |
|---|---|---|---|
| 1 | Valeur, référence légale, règle de sécurité | **levée** | Diff des textes depuis `8762195` : aucun nombre changé (3,1 m³, 5 841 kg, 105 %, 10 m, 3/5/8/12 m, 125 000 à 550 000 volts identiques) ; aucune référence de loi changée (CSTC art. 5.2.1 conforme au tableau). Les règles touchées sont **renforcées** et sourcées : BL1 et BL2 (*Gréage et levage* p. 144-145, D21) ; BL3 (Fiche chargeuse mesure 3, CSTC 2.15.1 3° a)) ; P16 (CSTC 3.10.3.2 b), 3.10.3.3 a)) ; BL4 aligné sur la règle du simulateur. « À ras / comble » : termes alignés sur le code (`sim-physics.js`), sans changer de valeur ; l'écart avec l'ISO 7546 est signalé au propriétaire (point ouvert 8). |
| 2 | Terme du métier | **levée** | Godet, bras, vérins, flottement, kickdown, charge de basculement, ligne de basculement, barre de verrouillage de l'articulation : gardés. « Débris » remplacé par la liste exacte (paille, papier, huile) : plus précis, pas plus vague. |
| 3 | Texte = image | **levée** | Captures : `THEORY.8` (dessin « < 125 000 V », « 3 m ou plus », légende conforme) ; `THEORY.3` (saut barré à gauche, légende conforme) ; `TECH.3` (« Godet à côté de la cabine ») ; `THEORY.11` (godet au sol, frein, clé retirée) ; `THEORY.6`, `THEORY.10`. Aucune erreur JavaScript. |
| 4 | Consignes du propriétaire | **levée** | D21 appliquée (pieds joints, jamais machine et sol à la fois, pas de descente par les marches, petits pas). D2, D11, D18 à D20 tenues. |

Contrôles techniques : `npm run build` réussi, arbre propre après compilation (le paquet commis est à jour) ;
`node tools/narration-texts.mjs` réussi (code 0), les nouvelles phrases y figurent (D14).

## 4. Partie B — notes justifiées (texte complet)

**B1 Phrase complète — 9.** Sujet-verbe-complément partout, sujet visible : `SYMBOLS.huileMoteur.act` « Sans pression
d'huile, les pièces du moteur frottent et s'abîment en peu de temps. » ; `PARTS.contrepoids.r` « Un poids ajouté charge
davantage les essieux et les freins. » L'attribut en tête de `QUIZ.11.e` est retiré. Restent des listes après deux-points
(`TECH.8.p.3`), acceptables.

**B2 Cohésion — 9.** Le moule « Ainsi, … Ainsi, … » a disparu ; les liens disent le vrai rapport (« Sinon, le godet accroche
le rebord », « Ne descendez donc pas par les marches »). Retient le 10 : la redite `THEORY.11.p.3` / `p.4` et la répétition
« ralenti … ralenti … moteur … moteur » dans `THEORY.11.p.3`.

**B3 Ton — 9.** Ton des guides de la CNESST : risque nommé par son mot exact, sans drame (« elle peut tomber ou rester
coincée ») ; les interdictions absolues retrouvent leur force (« Ne passez **jamais** sous le bras levé, car il peut
descendre. »), chacune suivie de sa raison. Bilan sans reproche (D20). Quelques raisons restent proches de l'évidence
(« Les feux de route éblouissent l'autre conducteur. »), sans condescendance.

**B4 Langue — 9.** Tours familiers retirés (« ça », « qu'elle en a l'air ») ; un concept, un mot (« vignettes ») ; termes
normalisés « à ras » et « comble » ; typographie correcte ; loi 101 tenue. Retient le 10 : petites redites de mots d'un champ à
l'autre (`SYMBOLS.kickdown.d` et `.act` disent tous deux « plus de force » ; `THEORY.11.p.3`).

**B5 Pédagogie de sécurité — 9.** Les quatre défauts d'exactitude du tour 3 sont corrigés (BL1 à BL4) ; les consignes
relevées ont maintenant leur raison technique (BL5 à BL7, P10 à P14). Titres au bon geste ; structure geste – risque – geste.
Retient le 10 : la distance de 10 m n'a pas de source au dossier (point ouvert 7), et la règle du CSTC sur l'élingue aux
dents du godet (P17) n'est pas encore enseignée.

**B6 Écoute — 9.** Les phrases qui faisaient buter le lecteur 1 sont réglées (« godet bas, en ligne droite » ; « La charge
de basculement est alors la plus petite » ; parenthèse de débris retirée). Unités en lettres à la voix, aucune référence de
loi lue. Retient le 10 : quelques longues listes de distances (`THEORY.8.p.0`, quatre seuils) demandent une écoute attentive.

## 5. Conclusion

BL1 à BL7 et P1 à P16 sont réellement faits, sans défaut nouveau de sens ; deux lourdeurs mineures restent dans
`THEORY.11` (section 2). Valeurs et références de loi inchangées et vérifiées dans les sources (CNESST, RSST, CSTC).
**Note : 90,3 / 100 (A 36,3 ; B 54), aucun critère sous 8, aucune barrière : la formation atteint la cible (demande 154) et
peut être publiée.**

Points ouverts pour le propriétaire (sans effet sur la publication) : 7 (source de la distance de 10 m), 8 (capacité de
godet à ras ou comble selon l'ISO 7546), 9 (règle de l'élingue aux dents du godet, CSTC art. 3.10.3.3).

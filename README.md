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

## Contenu (environ 3 h 40 en classe)

| Étape | Section | Contenu |
|---|---|---|
| 1 | **Sécurité** | 13 vignettes illustrées : formation et manuel, messages de sécurité, ÉPI, 3 points d'appui, ceinture, renversement (ROPS et FOPS), piétons et angles morts, articulation centrale, lignes électriques, pentes, circuit hydraulique, stationnement, entretien et cadenassage. Quiz de l'étape. |
| 2 | **Le chargeur** | Modèle 3D d'un chargeur articulé d'environ 18 t : 25 pièces (17 essentielles) avec leur rôle et leur règle de sécurité. Boutons pour lever et abaisser le bras, caver et déverser le godet, tourner l'articulation. Quiz « nommer la pièce ». |
| 3 | **Techniques de travail** | 9 vignettes : transport, travail au tas, nivellement, chargement d'un camion, surplomb, fourches, bras de manutention, signaux du signaleur (8 signaux), plein de carburant. Quiz de l'étape et quiz des signaux. |
| 4 | **Stabilité et charge** | Charge de basculement et charge nominale (ISO 14397-1 : 50 % godet ; fourches 80 % ou 60 %, ISO 14397-1 et EN 474-3 selon la fiche technique). Schéma de côté interactif (outil, articulation, charge), schéma arrière (hauteur du godet, pente, ligne de basculement de l'essieu oscillant) et poids du godet plein (volume × densité, godet de 3,1 m³). Quiz. |
| 5 | **Poste de conduite** | 28 symboles : voyants d'alerte, témoins et interrupteurs, commandes. Couleur, fonction et quoi faire. Quiz (symbole → fonction). |
| 6 | **Révision** | Quiz de révision (12 questions mêlées, objectif 80 %), 10 règles d'or, « Suis-je prêt ? », la suite. |
| Pratique | **Vérification journalière** | 16 points à vérifier ; une défectuosité est parfois cachée. |

Les **Outils** (roue dentée) contiennent le mode (en classe ou individuel), la narration, le guide de séance et
les réglages. En mode individuel, chaque étape s'ouvre quand la précédente est terminée.

## Identité visuelle

Couleurs du Service aux entreprises dans `app/style.css` (variables `--sae-marine` #1E516D, `--sae-bleu`
#2B7399, `--sae-bleu-moyen` #4590B7, `--sae-bleu-clair` #78B9D9, `--sae-rouge` #DA3A42, `--sae-gris` #BABBBD,
`--pavillon-rouge` #D61822). Le bleu clair remplace le jaune du chariot. Logos du Pavillon de l'Avenir, du SAE
et du Centre de services scolaire dans la barre latérale ; mention du SAE à l'accueil.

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
npm i --no-save playwright@1.63.0 && npm test   # compilation + interface + audit mobile (captures dans tests/captures/)
npm run capture              # image d'accueil assets/chargeur.png (site servi sur le port 8765)
npm run version:bump         # numéro de version (?v= dans index.html et src/version.js)
```

| Fichier | Rôle |
|---|---|
| `src/data.js` | Textes : étapes, vignettes, signaux, pièces, symboles, stabilité, quiz, règles d'or, vérification. |
| `src/illustrations.js` | Illustrations SVG (style dessin technique) : vignettes, signaux, symboles, schémas de stabilité. |
| `src/loader.js` | Modèle 3D du chargeur articulé (pièces nommées, levage, cavage, articulation). |
| `src/explore.js` | Catalogue 3D des pièces, boutons de mouvement, quiz des pièces. |
| `src/main.js` | Application : menus, étapes, vignettes, stabilité, poste de conduite, quiz, vérification. |
| `src/narrator.js`, `src/voice-text.js` | Narration (enregistrements fr-CA ou voix de l'ordinateur). |

### Narration

Les phrases dites par la voix sont listées par `tools/narration-texts.mjs`. À chaque changement de `src/` sur
`main`, le flux `.github/workflows/narration.yml` génère les enregistrements MP3 (voix fr-CA) dans
`assets/voix/`. Sans enregistrement, la voix de l'ordinateur lit le texte.

### Rédaction

Les textes suivent le français du Québec et les règles de rédaction simplifiée de la compétence
`.claude/skills/ste100-writer` : phrases courtes, impératif, une idée par phrase, la raison avant l'action.

## Historique des versions

### Non publié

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

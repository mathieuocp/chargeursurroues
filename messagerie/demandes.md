# Registre des demandes du propriétaire (chargeur sur roues)

Chaque demande y est notée dès qu'elle arrive, dans les mots du propriétaire résumés. Une demande n'est jamais retirée : on change son état.

États :
- **à faire** ;
- **en cours** ;
- **prête** : faite et testée, pas en ligne ;
- **en ligne** ;
- **vérifiée** : le contrôleur de qualité l'a confirmée sur des captures ;
- **en attente** : on attend une réponse du propriétaire ou d'une autre personne.

Avant chaque demande de publication, un contrôleur de qualité indépendant reprend les demandes « prêtes » une par une. Il compare la demande à des captures fraîches et signale ce qui manque.

Lot 1 de parité avec le chariot : `docs/qualite/parite-2026-12-12.md` et `docs/signature-formation.md` du dépôt du chariot.

| # | Reçue | Demande | Où | État | Version |
|---|---|---|---|---|---|
| 1 | 12 déc. | Accueil : deux choix « Je découvre » / « J'utilise déjà » ; le choix formateur passe dans les Réglages ; phrase d'accueil comme au chariot, la voix dit le texte affiché (A1) | chargeur | prête | — |
| 2 | 12 déc. | Test de classement pour « J'utilise déjà » : toute la matière, puis les pièces ; la suite liste les notions manquées (A3) | chargeur | prête | — |
| 3 | 12 déc. | Quiz qui ne bloquent pas : les réponses manquées vont dans « À revoir » (A4) | chargeur | prête | — |
| 4 | 12 déc. | « Reprendre la section… » à l'accueil (A6) | chargeur | prête | — |
| 5 | 12 déc. | « Conduire » devient « Simulateur » ; titre « Simulateur de conduite sécuritaire » (A7) | chargeur | prête | — |
| 6 | 12 déc. | Trois apparences : Nuit (par défaut), Classique, Claire ; 3D et conduite inchangées (B2, D7) | chargeur | prête | — |
| 7 | 12 déc. | Menu escamotable en rail étroit, choix mémorisé (B3) | chargeur | prête | — |
| 8 | 12 déc. | Téléphone : pas de barre du haut, barre du bas Cours, Simulateur, Narration, Options (B4) | chargeur | prête | — |
| 9 | 12 déc. | Réglages en six sections repliables : Séance, Narration et son, Affichage, Aides au simulateur, Commandes, Avancé (B5) | chargeur | prête | — |
| 10 | 12 déc. | Note sur les dessins faits avec l'IA et lien Code source à l'accueil (B6) | chargeur | prête | — |
| 11 | 12 déc. | Fin de fiche : « Appuyez sur Suivant » ; règles de prononciation reprises du chariot (D4, D8) | chargeur | prête | — |
| 12 | 12 déc. | Créer ce registre (G3) | chargeur | prête | — |
| 13 | 12 déc. | Sections « Techniques », « Stabilité », « Le poste » : les garder telles quelles ou les regrouper comme au chariot ? | chargeur | réglée : regroupement choisi (demande 14) | — |
| 14 | 12 déc. | Regrouper comme le chariot : 1 Sécurité (avec la stabilité et les techniques en fiches), 2 Le chargeur (avec le poste de conduite), Révision, Simulateur ; Prévention viendra avec les films | chargeur | prête | — |
| 15 | 12 déc. | Parcourir tout le site (100 % et 150 %, trois écrans, trois apparences, menu ouvert et en rail) ; la taille du menu ne change jamais d'une page à l'autre | chargeur | prête | — |
| 16 | 12 déc. | Second contrôle : Guide de séance, barre des mouvements à 911 px, Quiz 3D, résumé après le test, accueil à 150 %, textes de l'accueil, « Coincement », Nuit en 3D, résultat du test visible ; cartes, icônes, Révision et version comme le chariot | chargeur | prête | — |
| 17 | 12 déc. | Sécurité regroupée comme le chariot : les 26 fiches deviennent 11 thèmes aux points a, b, c… ; rien n'est retiré ; titre = le bon geste | chargeur | en ligne | 0.9.1 |
| 18 | 12 déc. | Illustrations de la Sécurité (chariot 162, 168) : le dessin suit le point lu, reste immobile 3 s (0,8 s à un nouveau point), joue une fois, toucher l'image la rejoue ; réglage « Figer les animations » | chargeur | en ligne | 0.9.1 |
| 19 | 12 déc. | Lecteur des films de Prévention (chariot 165) : pas de section Prévention pour l'instant, à reprendre avec les films | chargeur | en ligne | section Prévention (6 films, src/films.js) |
| 20 | 12 déc. | Vue 3D des pièces (chariot 164) : commande et effet dans la même image ; aucune commande n'est une pièce 3D ici (le poste de conduite est en dessins) | chargeur | en attente | — |
| 21 | 12 déc. | Badge de l'accueil : « Révisé et approuvé par un formateur » | chargeur | en ligne | 0.9.1 |
| 22 | 12 déc. | Sécurité en 9 thèmes au lieu de 11 : fusionner les thèmes les plus proches, retirer les répétitions, ne rien perdre | chargeur | en ligne | 0.9.3 |
| 23 | 18 déc. | Depuis le 12 déc., les demandes communes aux quatre formations sont suivies dans le registre du chariot (mathieuocp/chariotelevateur, messagerie/demandes.md, colonne « les quatre ») ; versions du chargeur dans le README | chargeur | en ligne | — |
| 24 | 18 déc. | Écarts au guide de la signature du chariot (audit du 18 déc.) : A7 titre « Simulateur de conduite sécuritaire » ; C4 « Comment les défis sont évalués » ; extincteur (entretien périodique) ; question du quiz sur DANGER reformulée (définitions officielles gardées) ; README (crédits, licence, nom du dépôt du chariot) ; registre et passation ; style du chariot ; E3 reprises courtes et F12 textes (0.9.52) ; B5 Réglages Avancé, tactile et manette (0.9.53) ; C3 écran de conduite en deux colonnes (0.9.54) ; B10 manette du bras et du godet en 3D (0.9.55). En suspens : E1, D4 | chargeur | en ligne | 0.9.51 à 0.9.55 |

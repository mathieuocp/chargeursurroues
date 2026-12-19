// ---------------------------------------------------------------------------
// Révision : « Remettre les étapes en ordre » (demande 290, comme src/procedures.js du chariot). Le participant
// remet les étapes d'une tâche dans le bon ordre et écarte les gestes à risque (pièges). Chaque étape a un rang :
// les étapes de même rang se font dans n'importe quel ordre.
// Rédaction : les étapes et les pièges sont des libellés de boutons mélangés : ils gardent la même forme
// (infinitif, verbe en tête), comme au chariot. L'explication (why) suit le ton des guides de la CNESST :
// « vous », l'impératif, la raison technique.
// Aucune étape sans source. Sources (docs/sources/ du chariot) :
//  - F24 : « 24Formation Chargeur sur pneus.pdf » (document de formation : en cas d'écart, la CNESST et les
//    règlements priment), numéro de page ;
//  - RSST : Règlement sur la santé et la sécurité du travail (RSST-S-2.1-r13.txt), articles 196, 197 et 201
//    (contrôle des énergies et cadenassage) ;
//  - CSTC : Code de sécurité pour les travaux de construction (CSTC-S-2.1-r4.txt), art. 3.10.4 ;
//  - fiches de la section Sécurité (src/data.js), déjà appuyées sur ces sources.
// ---------------------------------------------------------------------------

export const PROCEDURES = [
  // Sources : F24 p. 10 et 11 (inspection visuelle, vérification journalière, alarme de marche arrière),
  // p. 15, 23 et 24 (marches propres, vitres, trois points d'appui, face à la machine), p. 16 (démarrer du poste de
  // conduite seulement, ceinture en tout temps), p. 26 et 28 (voyant rouge : arrêter ; ne pas partir avant que les
  // voyants s'éteignent), p. 27 (ceinture, personne au voisinage, frein de stationnement, godet et bras, sens de
  // marche) ; fiche « Démarrer assis, ceinture bouclée » (frein serré et point mort avant de démarrer, zone libre, klaxon).
  {
    id: 'depart',
    title: 'Départ en début de quart',
    ill: 'ceinture',
    duration: '5 min',
    intro: "Début du quart : vous prenez le chargeur pour la journée. Vérifiez la machine, montez dans la cabine, puis démarrez sans risque pour vous et pour les autres.",
    steps: [
      { r: 1, t: "Faire le tour de la machine : pneus, fuites d'huile, godet et articulation", why: "Un pneu abîmé ou une fuite se voit mieux au sol, avant le départ. Signalez toute défectuosité à votre superviseur." },
      { r: 1, t: 'Nettoyer les marches et les vitres', why: "Une marche boueuse ou glacée fait glisser. Des vitres sales cachent les personnes autour de la machine." },
      { r: 2, t: "Monter face à la machine, avec trois points d'appui", why: "Deux mains et un pied, ou deux pieds et une main, vous retiennent si un pied glisse." },
      { r: 3, t: 'Boucler la ceinture de sécurité', why: "Si la machine se renverse, la ceinture vous garde dans la cabine, sous la protection de la structure ROPS." },
      { r: 4, t: 'Vérifier que le frein de stationnement est serré et que le sélecteur de marche est au point mort', why: "Le chargeur reste alors immobile au démarrage." },
      { r: 5, t: 'Démarrer le moteur, assis au poste de conduite', why: "Démarrez seulement du poste de conduite. Vous avez alors les freins et les commandes sous la main." },
      { r: 6, t: "Attendre que tous les voyants s'éteignent", why: "Un voyant rouge signale un défaut. S'il reste allumé, arrêtez la machine et faites corriger le défaut avant de partir." },
      { r: 6, t: 'Vérifier que la zone autour de la machine est libre, puis klaxonner', why: "Une personne près de la machine peut être heurtée au premier mouvement. Le klaxon avertit les personnes que vous ne voyez pas." },
      { r: 7, t: 'Desserrer le frein de stationnement et vérifier son fonctionnement', why: "Si le frein ne retient pas la machine, signalez-le avant de commencer le travail." },
      { r: 7, t: 'Lever le godet du sol et vérifier le bras et le godet', why: "Une commande qui répond mal se découvre ici, loin du tas et du camion." },
      { r: 8, t: 'Choisir le sens de marche et vérifier que la machine répond', why: "Le chargeur doit partir dans le sens choisi. En marche arrière, vérifiez aussi l'alarme de recul." },
    ],
    traps: [
      { t: 'Démarrer le moteur debout, en se penchant dans la cabine', why: "Démarrez seulement du poste de conduite. Debout à côté de la machine, vous ne pouvez pas freiner si elle bouge." },
      { t: 'Partir avec un voyant rouge allumé, pour finir la tâche', why: "Un voyant rouge signale un défaut. Arrêtez la machine et faites corriger le défaut." },
      { t: 'Monter en tirant sur le volant', why: "Le volant tourne sous la main. Tenez les mains courantes." },
      { t: 'Laisser la ceinture détachée pour un court trajet', why: "Portez la ceinture en tout temps. Si la machine se renverse, la personne détachée peut sortir de l'espace protégé de la cabine." },
    ],
  },
  // Sources : fiche « Stationner godet au sol, clé retirée » (sol plat et ferme, cales en pente, godet à plat au sol,
  // point mort, frein, commandes verrouillées, moteur arrêté, clé retirée) ; F24 p. 31 (ne jamais quitter la machine
  // sélecteur en marche AV ou AR, moteur tournant) ; CSTC art. 3.10.4, par. 5 (commandes jamais laissées avec une charge
  // levée) ; F24 p. 15 et 24 et fiche « Monter et descendre face à la machine » (trois points d'appui, ne pas sauter).
  {
    id: 'arret',
    title: 'Arrêt et stationnement',
    ill: 'stationnement',
    duration: '5 min',
    intro: "La tâche est finie : vous devez quitter le chargeur. Laissez-le immobile, pour que personne ne puisse le faire bouger ni le démarrer.",
    steps: [
      { r: 1, t: 'Conduire le chargeur sur un sol plat et ferme, loin de la circulation', why: "Sur un sol plat, la machine ne roule pas. Loin de la circulation, aucun véhicule ne la heurte. En pente, placez des cales sous les roues, du côté du bas." },
      { r: 2, t: 'Déposer le godet à plat au sol', why: "Un godet levé peut descendre près d'une personne. Posé au sol, il reste en place." },
      { r: 3, t: 'Mettre le sélecteur de marche au point mort', why: "Moteur en marche et sélecteur en marche avant ou arrière, le chargeur peut avancer seul." },
      { r: 4, t: 'Serrer le frein de stationnement', why: "Le frein de stationnement retient la machine à l'arrêt." },
      { r: 5, t: 'Verrouiller les commandes hydrauliques', why: "Ainsi, un geste involontaire sur un levier reste sans effet sur le bras." },
      { r: 6, t: 'Arrêter le moteur et retirer la clé', why: "Sans la clé, personne d'autre ne peut démarrer la machine. Si le manuel le demande, laissez d'abord le moteur refroidir au ralenti." },
      { r: 7, t: "Détacher la ceinture, puis descendre face à la machine, avec trois points d'appui", why: "Face à la machine, vous gardez trois points d'appui sur les marches et les mains courantes. Descendez marche par marche." },
    ],
    traps: [
      { t: 'Laisser le moteur tourner, sélecteur en marche avant, pour revenir plus vite', why: "Ne quittez jamais la machine avec le sélecteur en marche avant ou arrière, moteur en marche : le chargeur peut avancer seul." },
      { t: 'Laisser le godet levé pour le voir de loin', why: "Un godet levé peut descendre près d'une personne. Déposez-le à plat au sol." },
      { t: 'Sauter de la dernière marche pour descendre plus vite', why: "Un saut peut blesser une cheville ou un genou. Descendez marche par marche, face à la machine." },
      { t: 'Laisser la clé dans le contact, la porte de la cabine ouverte', why: "Avec la clé dans le contact, n'importe qui peut démarrer la machine. Retirez la clé." },
    ],
  },
  // Sources : fiche « Charger à côté de la cabine du camion » (chauffeur dans sa cabine ou hors de la zone, godet levé
  // avant le camion, à côté de la cabine, vidé lentement au centre, dos au vent, reculer avant d'abaisser) ; CSTC
  // art. 3.10.4, par. 4 (aucune charge au-dessus des travailleurs) ; F24 p. 51 (godet parallèle au sol, pénétrer
  // franchement dans le tas), p. 49, 50 et 52 (godet chargé près du sol, environ 40 cm, cavé contre les butées),
  // p. 53 (hauteur atteinte sans ralentir, vider au centre de la benne), p. 48 (vider dos au vent), p. 54 (avant
  // d'abaisser le godet, s'assurer que l'engin de transport n'est plus dessous) ; fiche « Entrer dans le tas en ligne droite ».
  {
    id: 'camion',
    title: "Chargement d'un camion",
    ill: 'camion',
    duration: '5 min',
    intro: "Un camion attend, de côté par rapport au tas. Remplissez la benne sans faire passer de matériau au-dessus d'une personne.",
    steps: [
      { r: 1, t: 'Demander au chauffeur de rester dans sa cabine ou hors de la zone de chargement', why: "Ainsi, personne ne se trouve sur le trajet du chargeur ni sous le godet." },
      { r: 2, t: 'Entrer dans le tas en ligne droite, le godet à plat au sol', why: "En ligne droite, la machine reste stable et pousse avec toute sa force. Le godet à plat pénètre franchement dans le tas." },
      { r: 3, t: 'Caver le godet, puis reculer avec le godet à environ 40 cm du sol', why: "Godet bas et cavé, la machine reste stable, le matériau reste dans le godet et vous voyez devant vous." },
      { r: 4, t: "Lever le godet avant d'arriver au camion", why: "Le godet atteint la hauteur de la benne sans ralentir près du camion, puis il passe au-dessus du rebord." },
      { r: 5, t: 'Passer le godet à côté de la cabine du camion', why: "Du matériau peut tomber d'un godet chargé. Ne passez jamais le godet au-dessus d'une personne." },
      { r: 6, t: 'Vider le godet lentement au centre de la benne, dos au vent', why: "Au centre, le matériau reste dans la benne. Dos au vent, la poussière s'éloigne de la cabine et vous gardez la vue sur la benne." },
      { r: 7, t: 'Reculer, puis abaisser le godet', why: "Avant d'abaisser le godet, vérifiez que le camion n'est plus dessous. Sinon, le godet accroche le rebord de la benne." },
    ],
    traps: [
      { t: 'Passer le godet au-dessus de la cabine, car le chauffeur est assis', why: "Du matériau peut tomber sur la cabine du camion. Passez le godet à côté de la cabine." },
      { t: 'Rouler vers le camion avec le godet levé haut', why: "Un godet levé cache la route et rend la machine moins stable. Levez le godet seulement près du camion." },
      { t: 'Abaisser le godet au-dessus de la benne avant de reculer', why: "Le godet accroche le rebord de la benne. Reculez d'abord, puis abaissez le godet." },
      { t: "Vider le godet d'un coup, face au vent", why: "La poussière revient vers la cabine et cache la benne. Videz lentement, dos au vent." },
    ],
  },
  // Sources : RSST art. 196 (cadenassage avant tout travail d'entretien dans la zone dangereuse), art. 197 (chaque
  // personne qui a accès à la zone dangereuse cadenasse), art. 201 (1° arrêt complet ; 2° énergie résiduelle ou
  // emmagasinée ; 3° cadenassage des points de coupure ; 4° vérification du cadenassage) ; fiche « Cadenasser avant
  // l'entretien » (godet au sol, support du fabricant sous un godet levé, barre de verrouillage de l'articulation) ;
  // fiche « Chercher une fuite avec un carton » (relâcher la pression selon le manuel, jet d'huile qui perce la peau) ;
  // F24 p. 12 (pas de fuite cherchée à main nue), p. 33, autocollant 5 (coincement à l'articulation).
  {
    id: 'cadenas',
    title: "Cadenassage avant l'entretien",
    ill: 'entretien',
    duration: '5 min',
    intro: "Vous devez graisser les articulations du chargeur. Pendant l'entretien, vous êtes près des pièces mobiles : contrôlez d'abord les énergies de la machine.",
    steps: [
      { r: 1, t: 'Déposer le godet à plat au sol et serrer le frein de stationnement', why: "Godet au sol, le bras ne peut plus descendre sur vous." },
      { r: 2, t: 'Arrêter le moteur et retirer la clé', why: "La machine est complètement arrêtée, et personne ne peut la démarrer avec la clé." },
      { r: 3, t: "Installer la barre de verrouillage de l'articulation", why: "La barre garde l'articulation ouverte si quelqu'un tourne le volant. Elle évite le coincement entre les deux châssis." },
      { r: 3, t: 'Relâcher la pression hydraulique selon le manuel', why: "Une pression qui reste dans le circuit peut faire bouger le bras ou projeter un jet d'huile." },
      { r: 4, t: "Poser son propre cadenas au point de coupure prévu par la procédure de l'employeur", why: "Chaque personne qui travaille sur la machine pose son cadenas. Personne ne peut alors la remettre en marche." },
      { r: 5, t: 'Vérifier que la machine ne peut pas démarrer', why: "La vérification confirme que le cadenassage fonctionne, avant que vous entriez dans la zone dangereuse." },
    ],
    traps: [
      { t: "Retenir le godet levé avec le levier pendant qu'un collègue travaille dessous", why: "Un levier ne retient pas un godet levé. Pour travailler sous un godet levé, bloquez le bras avec le support du fabricant." },
      { t: "Poser un seul cadenas pour toute l'équipe", why: "Chaque personne qui a accès à la zone dangereuse pose son propre cadenas." },
      { t: 'Chercher une fuite hydraulique avec la main', why: "Un jet d'huile sous pression peut percer la peau. Passez un carton près des raccords." },
      { t: 'Laisser le moteur tourner au ralenti pour graisser plus vite', why: "Moteur en marche, une commande touchée par erreur fait bouger la machine. Arrêtez le moteur et cadenassez." },
    ],
  },
];

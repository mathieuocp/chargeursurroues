// Contenu de la formation : étapes, fiches de sécurité, techniques de travail, pièces du chargeur,
// poste de conduite, questionnaires, règles d'or et vérification journalière.
// Rédaction : français du Québec, règles STE (voir .claude/skills/ste100-writer).
// Le PowerPoint de l'enseignant sert seulement de plan des sujets : le contenu est rédigé à partir
// des lois et normes citées (LSST, RSST, Code de sécurité pour les travaux de construction, ISO) et
// des manuels d'opérateur types.
// Termes retenus (un terme pour une chose) : chargeur (chargeur sur roues), opérateur, cabine, godet,
// bras de levage, vérin de levage, vérin de cavage, caver (rouler le godet vers l'arrière), déverser
// (vider le godet vers l'avant), articulation centrale, châssis avant, châssis arrière, contrepoids,
// levier de commande, frein de stationnement, charge nominale, charge de basculement, signaleur, piéton.

export const COURSE_TITLE = 'Conduite sécuritaire du chargeur sur roues';

// ------------------------------------------------------------------ Étapes de la formation
export const STEPS = [
  { tab: 'home', n: 0, title: 'Accueil', icon: 'accueil', goal: 'Situer la formation', lead: '' },
  { tab: 'theory', n: 1, title: 'Sécurité', icon: 'securite', goal: 'Reconnaître les risques', min: 45,
    lead: 'Objectif : reconnaître les situations à risque et appliquer les règles de sécurité.',
    voice: "Section 1 : la sécurité. Vous y verrez vos droits et vos obligations, puis les règles à suivre avant, pendant et à la fin du travail. Les vignettes du haut de l'écran forment quatre groupes. Le premier, Droits, présente vos droits et vos obligations. Avant de commencer, il y a Machine, Monter, Ceinture et Charge. Pendant le travail, il y a Rouler, Piétons, Électricité, Au tas, Camion et Manutention. À la fin du travail, il y a Stationner et Entretien. Un court quiz termine chaque groupe." },
  { tab: 'discover', n: 2, title: 'Le chargeur', icon: 'chargeur', goal: 'Connaître ses pièces', min: 30,
    lead: 'Objectif : identifier les pièces du chargeur et leur rôle dans la sécurité.',
    voice: "Section 2 : le chargeur. Objectif : identifier les pièces du chargeur et leur rôle dans la sécurité. Vous apprendrez aussi à lire les voyants et les commandes du poste de conduite. Pour passer d'une pièce à l'autre, utilisez les boutons **Précédente** et **Suivante**, en bas à droite. La pièce choisie s'allume sur le chargeur. Les boutons sous la vue font bouger le bras, le godet et l'articulation." },
  { tab: 'demo', n: 3, title: 'Prévention', icon: 'demos', goal: 'Retenir les bons gestes', min: 20,
    lead: 'Objectif : reconnaître une situation dangereuse, puis retenir la méthode de travail sécuritaire.',
    voice: "Section 3 : la prévention. Objectif : reconnaître une situation dangereuse, puis retenir la méthode de travail sécuritaire. Chaque film se déroule en 3 temps : la situation dangereuse, les moments clés, puis la méthode sécuritaire. Choisissez un film parmi les cartes du haut." },
  { tab: 'synth', n: 4, title: 'Révision', icon: 'synthese', goal: 'Réviser et se préparer', min: 25,
    lead: 'Objectif : vérifier vos connaissances et vous préparer à la pratique supervisée.',
    voice: "Section 4 : la révision. Objectif : vérifier vos connaissances et vous préparer à la pratique supervisée. Faites d'abord le quiz de révision. Remettez ensuite dans l'ordre les étapes de quatre tâches, puis relisez les dix règles d'or. Vérifiez ensuite la liste « Suis-je prêt ? ». La suite se passe sur un vrai chargeur, avec votre formateur." },
  { tab: 'drive', n: 5, title: 'Simulateur', head: 'Simulateur de conduite sécuritaire', icon: 'conduite', practice: true, goal: 'Inspecter, puis pratiquer le cycle de chargement', min: 45,
    lead: 'Objectif : appliquer les règles de sécurité dans des situations de travail.',
    voice: "Simulateur de conduite sécuritaire. Objectif : appliquer les règles de sécurité dans des situations de travail. La conduite d'un vrai chargeur s'apprend en pratique supervisée, avec votre formateur. Regardez d'abord la démonstration d'une mission : le pilote automatique conduit, et la voix explique chaque geste. Faites ensuite la Découverte du simulateur : elle présente l'écran et les commandes, puis vous mène aux défis. Faites les défis dans l'ordre, du plus simple au plus difficile. Vous pouvez aussi passer à la conduite libre. La conduite libre présente un bilan à la fin." },
];

// Niveaux d'expérience (choix à l'accueil) : deux choix, comme le chariot. Le contenu est le même pour tous :
// seuls le chemin et l'ordre changent. « connais » (ancien choix) suit « J'utilise déjà » ; « enseignant » (formateur)
// se choisit dans les Réglages (mode En classe). {n} : nombre de questions du test de classement (main.js).
export const LEVELS = [
  { id: 'decouvre', t: 'Je découvre', d: 'Commencez par la section 1, une section à la fois.', badge: '1',
    path: "Les sections se suivent dans l'ordre. Chaque section s'ouvre quand la précédente est terminée.",
    start: 'Débuter' },
  { id: 'experimente', t: "J'utilise déjà", d: 'Commencez par le test de classement.', badge: '✓',
    path: 'Un test couvre toute la matière : {n} questions, puis 10 pièces du chargeur. Vous revoyez ensuite seulement les notions manquées.',
    start: 'Débuter le test' },
  { id: 'connais', hidden: true, t: "J'utilise déjà", d: '', path: 'Un test couvre toute la matière : {n} questions, puis 10 pièces du chargeur. Vous revoyez ensuite seulement les notions manquées.', start: 'Débuter le test' },
  { id: 'enseignant', hidden: true, t: 'Je suis formateur', d: "J'anime la formation en classe.",
    path: 'Toutes les sections sont ouvertes.',
    start: 'Débuter' },
];
export const levelOf = (id) => LEVELS.find((l) => l.id === id) || null;
export const THEORY_STEPS = 3;
// narration d'une fiche : titre et danger, puis chaque alinéa (l'alinéa lu est mis en évidence)
export const slideVoiceParts = (s) => [`${s.t}. ${s.d}`, ...s.p];
// fin d'une fiche (sauf la dernière de la série) : la voix invite à passer à la suivante (bouton Suivant)
export const SLIDE_NEXT = 'Pour continuer, appuyez sur la flèche de droite, sous la fiche.';
export const stepOf = (tab) => STEPS.find((s) => s.tab === tab);

// Durées estimées pour le participant (demande 290, même méthode et même libellé dans les quatre formations), en minutes.
// Calcul (tools/durees.mjs) : mots narrés de la section ÷ 130 mots par minute, plus la durée des films (temps des
// scènes), plus 30 s par question de quiz ; Simulateur : somme des durées des défis (EXERCISES). Arrondi à 5 min.
// Le 20 déc. 2026 : Sécurité en quatre groupes, 2186 mots (17 min) + quiz de 12 questions (6 min) + 4 courts quiz,
// 14 questions (7 min) = 30 min (avant : 3431 mots + 12 questions = 32 min) ; Le chargeur 2087 mots + quiz des pièces (10)
// et du poste (12) = 27 min ; Prévention (19 déc. 2026, 4 films) 3 min de scènes + 835 mots + quiz des films = 10 min ; Révision 172 mots +
// quiz de 12 questions + 31 étapes à remettre en ordre (30 s chacune, comme une question) = 23 min ;
// Simulateur 3 + 3 + 5 + 5 + 5 + 4 = 25 min. Relancer le calcul après un gros changement.
// Participants qui lisent en langue seconde (demande du propriétaire, 20 déc. 2026, les quatre formations) : les valeurs
// ci-dessus valent pour une lecture dans sa langue ; lecture, écoute et quiz sont comptés une fois et demie plus lents.
// Le simulateur garde sa durée. Arrondi à 5 min.
const DUREES_BASE = { theory: 30, discover: 25, demo: 10, synth: 25, drive: 25 }, LENT = 1.5;
export const DUREES = Object.fromEntries(Object.entries(DUREES_BASE).map(([k, v]) => [k, k === 'drive' ? v : Math.round((v * LENT) / 5) * 5]));
// libellés communs (comme le chariot 1.99.85) : « ≈ 25 min » ou « ≈ 1 h 50 » sur chaque section, « Environ 3 h 35 » pour le total
export const dureeTxt = (m) => (m < 60 ? `≈ ${m} min` : `≈ ${Math.floor(m / 60)} h${m % 60 ? ' ' + String(m % 60).padStart(2, '0') : ''}`);
export const dureeTotal = (m) => (m < 60 ? `Environ ${m} min` : `Environ ${Math.floor(m / 60)} h${m % 60 ? ' ' + String(m % 60).padStart(2, '0') : ''}`);

// voix d'accueil = le titre, puis le texte affiché sur la page d'accueil (index.html), comme le chariot
export const WELCOME_VOICE = "Conduite sécuritaire du chargeur sur roues. Le chargeur sur roues est une machine lourde et articulée. Son godet lève plusieurs tonnes. Cette formation présente les lois et les règlements, les concepts de stabilité et les techniques de travail. Elle présente ensuite les pièces du chargeur et le poste de conduite. Des films montrent une situation dangereuse, puis la méthode de travail sécuritaire. Des quiz vérifient vos apprentissages. À la fin, vous appliquerez ces notions au simulateur : vous remplirez le godet au tas, puis vous chargerez un camion.";
// Accueil (demande 234, comme le chariot) : pendant la présentation lue, chaque section nommée s'éclaire dans le menu
// (mot repère du texte → onglet), dans l'ordre du texte.
export const HOME_MARKS = [['lois', 'theory'], ['pièces', 'discover'], ['films', 'demo'], ['quiz', 'synth'], ['simulateur', 'drive']];
// seconde partie de la voix d'accueil : les deux choix (comme le chariot). 33 = quizBase('placement').length ;
// 10 = pièces du test (explore.js) : changer ces nombres si le test change.
export const WELCOME_CHOICES = "La formation s'adapte à votre expérience. « Je découvre » présente toute la formation, une section à la fois. « J'utilise déjà » commence par un test de classement : 33 questions, puis 10 pièces du chargeur. Vous revoyez ensuite seulement les notions manquées.";
// mode classe (demande 238) : remplace la phrase précédente ; les deux choix sont alors désactivés
export const WELCOME_CHOICES_CLASSE = "Le mode classe est activé : toutes les sections sont ouvertes. Le mode individuel suit la progression de chaque participant. Pour l'activer, touchez le bouton En classe, dans le menu.";

// ------------------------------------------------------------------ Étape 1 : fiches de sécurité
// t : titre ; w : mot de la vignette ; ill : illustration (illustrations.js) ; d : le risque ;
// p : les règles ; img : légende de l'image.
export const THEORY = [
  {
    t: 'Connaître sa machine et son manuel', w: 'Formation', ill: 'manuel',
    d: "Chaque modèle de chargeur a ses commandes et ses limites. Apprenez celles du modèle que vous conduisez : vous éviterez une **erreur de commande**.",
    p: [
      "L'employeur doit vous **former** et vous **superviser** avant de vous confier le chargeur (LSST, art. 51).",
      "Suivez aussi les **règles de votre employeur** et celles du chantier. La loi vous demande de protéger votre santé et celle des autres (LSST, art. 49).",
      "Ne conduisez **jamais** sous l'effet de l'**alcool**, de **médicaments** ou de **drogues**. Ils réduisent vos réflexes et votre jugement (LSST, art. 49.1).",
      "Lisez le **manuel de l'opérateur** du modèle que vous conduisez, puis gardez-le dans la cabine.",
      "Avant le travail, essayez **toutes les commandes** dans un endroit dégagé. Chaque modèle place ses commandes à sa façon.",
      "Obtenez l'accord du **fabricant** avant de modifier la machine, car sa stabilité peut changer.",
      "Au Québec, la **CNESST** est l'organisme public de santé et de sécurité du travail. Elle fait respecter la **Loi sur la santé et la sécurité du travail** (LSST) et ses règlements (RSST, CSTC). Ses inspecteurs peuvent **arrêter des travaux** dangereux (LSST, art. 186).",
    ],
    img: "Le manuel de l'opérateur reste dans la cabine. Il décrit les commandes, les limites et l'entretien du modèle.",
  },
  {
    t: 'Lire les autocollants de sécurité', w: 'Symboles', ill: 'symboles',
    d: "Les autocollants de la machine signalent les **dangers** à des endroits précis : articulation, ventilateur, pièces chaudes, système sous pression. Le **mot-indicateur** donne le niveau du danger (ISO 3864-2 ; ANSI Z535.4).",
    p: [
      "**DANGER** (rouge) : si personne n'évite la situation, une blessure grave arrive à coup sûr.",
      "**AVERTISSEMENT** (orange) : si personne n'évite la situation, une blessure grave peut arriver.",
      "**ATTENTION** (jaune) : ce mot signale un risque de blessure légère ou modérée.",
      "**AVIS** (bleu) : ce mot signale seulement un risque de dommage à la machine.",
      "Gardez les autocollants **propres et lisibles**, et remplacez tout autocollant abîmé ou manquant. Un autocollant illisible ne signale plus le danger.",
    ],
    img: "Les mots-indicateurs vont du plus grave au moins grave : DANGER, AVERTISSEMENT, ATTENTION. AVIS signale seulement un risque de dommage à la machine.",
  },
  {
    t: "Porter l'équipement de protection", w: 'ÉPI', ill: 'epi',
    d: "Hors de la cabine, vous devenez un **piéton** sur le chantier. Vous pouvez alors glisser, recevoir un objet ou vous trouver sur le chemin d'un véhicule.",
    p: [
      "Portez les **équipements de protection** exigés sur le site : casque, bottes de sécurité et vêtement haute visibilité.",
      "Selon la tâche, ajoutez des **lunettes**, des **gants** et des **protecteurs auditifs**. Ils protègent les yeux, les mains et l'ouïe contre les poussières, les produits et le bruit du moteur.",
      "Portez des vêtements ajustés et retirez vos bijoux, car ils peuvent s'accrocher aux commandes ou aux poignées.",
    ],
    img: "Sur un chantier, l'équipement de base comprend le casque, le vêtement haute visibilité et les bottes de sécurité. Selon la tâche, ajoutez les lunettes, les gants et les protecteurs auditifs.",
  },
  {
    t: 'Monter et descendre face à la machine', w: '3 points', ill: 'troisPoints',
    d: "Une **chute** peut arriver quand vous montez dans la machine ou quand vous en descendez. Un saut de la dernière marche peut blesser une cheville ou un genou.",
    p: [
      "Gardez **trois points d'appui** : deux mains et un pied, ou deux pieds et une main.",
      "**Faites face** à la machine et utilisez les **marches** et les **mains courantes**.",
      "Pour monter, tenez les mains courantes plutôt que le volant ou un levier de commande. Le volant tourne sous la main, et un levier peut faire bouger le bras.",
      "**Descendez marche par marche** jusqu'au sol. Gardez les mains libres : faites-vous passer vos objets une fois assis dans la cabine.",
      "Gardez les marches **propres** : enlevez la boue, la glace et l'huile. Sur une marche boueuse ou glacée, le pied peut glisser.",
    ],
    img: "Le corps fait face à la machine et garde trois points d'appui. Les mains tiennent les mains courantes. À gauche, le saut barré montre le geste interdit.",
  },
  {
    t: 'Démarrer assis, ceinture bouclée', w: 'Ceinture', ill: 'ceinture',
    d: "Si le moteur démarre alors que le siège est vide, le chargeur peut **avancer** vers une personne.",
    p: [
      "Bouclez la **ceinture de sécurité** avant de démarrer et gardez-la bouclée pendant tout le travail.",
      "Démarrez le moteur **seulement assis** dans le siège.",
      "Avant de démarrer, vérifiez que le **frein de stationnement** est serré et que le **sélecteur de marche** est au **point mort**. Le chargeur reste alors immobile au démarrage.",
      "Vérifiez aussi que la zone autour de la machine est **libre**, puis **klaxonnez**. Le klaxon avertit les personnes que vous ne voyez pas.",
      "Par temps froid, laissez le moteur et l'huile hydraulique **se réchauffer** avant un travail lourd. L'huile froide est épaisse : le bras et la direction répondent plus lentement.",
    ],
    img: "La ceinture est bouclée et le frein de stationnement est serré. Le sélecteur de marche est au point mort : la machine est prête à démarrer.",
  },
  {
    t: 'Rester attaché dans la cabine', w: 'Cabine', ill: 'rops',
    d: "Si le chargeur se renverse, la cabine protège la personne attachée à son siège. Restez **attaché** : hors de cet espace protégé, le corps peut se retrouver sous la machine.",
    p: [
      "La cabine a une structure de protection contre le renversement, la structure **ROPS** (ISO 3471). Si la machine se renverse, elle protège la personne aux commandes qui a **bouclé sa ceinture**.",
      "Si la machine se renverse, **restez dans la cabine**. Tenez fermement le volant et penchez-vous du côté opposé au renversement. Votre corps reste alors dans l'espace protégé de la cabine.",
      "Gardez la cabine intacte : un trou, une soudure ou une modification lui fait perdre sa résistance.",
      "La cabine a aussi une structure de protection contre la chute d'objets, la structure **FOPS** (ISO 3449).",
      "Repérez les **issues de secours** de la cabine : la porte et, selon votre machine, une fenêtre ouvrable. En cas d'urgence, vous sortez sans chercher.",
      "Pendant la conduite, gardez la **porte fermée** ou **bloquée en position ouverte**. Une porte libre peut battre et vous blesser.",
    ],
    img: "La machine est renversée sur le côté. La structure ROPS garde un espace protégé autour du siège, et la ceinture garde la personne dans cet espace.",
  },
  {
    t: "Garder les piétons hors du rayon d'action", w: 'Piétons', ill: 'angleMort',
    d: "Le godet, la cabine et le capot cachent de **grandes zones** autour du chargeur. En marche arrière, un piéton est donc difficile à voir.",
    p: [
      "Gardez les **piétons** hors du rayon d'action. Si une personne entre dans la zone, **arrêtez** la machine.",
      "Avant de reculer, regardez **derrière vous** et dans les **rétroviseurs**. Vérifiez aussi que l'**alarme de recul** sonne : elle avertit les piétons derrière la machine.",
      "Ne levez **jamais** une personne dans le godet : elle peut tomber ou rester coincée.",
      "Si vous voyez mal, travaillez avec un **signaleur** et gardez le contact visuel avec lui.",
      "Gardez les vitres, les rétroviseurs et la caméra **propres** : vous voyez alors mieux les piétons autour de la machine.",
      "Circulez **seul** dans la cabine : le siège et la ceinture protègent une seule personne.",
    ],
    img: "Vue de dessus : de son siège, la personne aux commandes ne voit pas les zones en rouge. La zone cachée la plus grande est derrière le chargeur.",
  },
  {
    t: "Rester hors de l'articulation", w: 'Articulation', ill: 'articulation',
    d: "Quand le chargeur tourne, les deux châssis se rapprochent et l'espace de l'**articulation centrale** se ferme. Une personne placée à cet endroit reste prise entre les châssis.",
    p: [
      "Quand le moteur tourne, restez **hors de l'espace** entre le châssis avant et le châssis arrière.",
      "Pour l'entretien, le remorquage ou le transport, installez la **barre de verrouillage de l'articulation**.",
      "Avant de déplacer la machine, **retirez** la barre et rangez-la. Sinon, la barre bloque la direction.",
    ],
    img: "Vue de dessus : en virage, l'espace entre les châssis se ferme. Pendant l'entretien, la barre de verrouillage bloque ce mouvement.",
  },
  {
    t: 'Rester loin des lignes électriques', w: 'Électricité', ill: 'ligne',
    d: "Un godet levé près d'une **ligne électrique** peut créer un arc. Le courant passe alors dans la machine et dans le sol autour d'elle.",
    p: [
      "Respectez la **distance d'approche minimale** (Code de sécurité pour les travaux de construction, art. 5.2.1). Sous 125 000 volts, restez à **3 m** ou plus. De 125 000 à 250 000 volts, restez à **5 m** ou plus. De 250 000 à 550 000 volts, restez à **8 m** ou plus. Au-delà de 550 000 volts, restez à **12 m** ou plus.",
      "Ces distances s'appliquent aux chantiers de construction. Ailleurs, par exemple en carrière, au déneigement ou à la ferme, respectez les **mêmes distances**.",
      "Si la machine touche une ligne, **restez dans la cabine**. Gardez les personnes **loin de la machine, du godet et des câbles**. Appelez ou faites appeler le **911** et **Hydro-Québec**.",
      "S'il y a un feu, **sautez** loin de la machine, **pieds joints**. Ne touchez **jamais** la machine et le sol en même temps : le courant passerait par votre corps. Ne descendez donc pas par les marches.",
      "Éloignez-vous ensuite lentement, à **petits pas**, pieds rapprochés. À grands pas, vos pieds touchent deux points de tension différente. Attendez l'accord d'Hydro-Québec avant de revenir.",
      "Avant de creuser, faites localiser les **conduites souterraines** par Info-Excavation. Des conduites de gaz, d'eau ou d'électricité peuvent passer sous le sol.",
    ],
    img: "Le godet levé reste à 3 m ou plus d'une ligne de moins de 125 000 V. Plus la tension est haute, plus la distance est grande.",
  },
  {
    t: 'Pentes : côté lourd en haut', w: 'Pentes', ill: 'pente',
    d: "En **travers d'une pente** ou avec le godet levé, le chargeur peut **se renverser** sur le côté. Si le **côté lourd** est en bas, la machine peut aussi basculer vers le bas de la pente.",
    p: [
      "Gardez toujours le **côté lourd** de la machine du côté du haut de la pente.",
      "**Godet chargé** : le godet est le côté lourd. Montez en **marche avant**. Descendez en **marche arrière**.",
      "**Godet vide** : l'arrière est le côté lourd. Montez en **marche arrière**. Descendez en **marche avant**.",
      "Montez et descendez les pentes **en ligne droite**, dans le sens de la pente.",
      "Tournez seulement sur un sol plat. En pente, un virage met la machine en travers, et elle peut se renverser.",
      "Au **point mort**, le frein moteur ne retient plus la machine. En descente, gardez donc une marche **engagée**.",
    ],
    img: "Le côté lourd reste du côté du haut. Godet chargé : le godet est en haut. Godet vide : l'arrière est en haut.",
  },
  {
    t: 'Chercher une fuite avec un carton', w: 'Hydraulique', ill: 'hydraulique',
    d: "Un jet d'huile sous pression peut **percer la peau**. Les pièces du moteur sont aussi **assez chaudes** pour enflammer l'huile, le carburant ou les débris.",
    p: [
      "Pour chercher une fuite, passez un **carton** ou une planche près des raccords, et gardez la **main loin** du jet.",
      "Si de l'huile entre sous la peau, allez **immédiatement** à l'urgence.",
      "Avant de travailler sur l'hydraulique, abaissez le godet au sol, puis **relâchez la pression** selon le manuel.",
      "Enlevez la paille, le papier et l'huile accumulés autour du moteur et de l'échappement. Les pièces chaudes peuvent les **enflammer**.",
      "Si la machine a un **extincteur**, vérifiez qu'il est **en place, bien fixé**, et que l'aiguille du manomètre est **dans le vert**. Hors du vert, l'extincteur n'est pas assez chargé. S'il est absent, mal fixé ou vide, **signalez-le** à votre superviseur (LSST, art. 49). L'employeur le fait **inspecter chaque mois** et remplir après usage (RSST, art. 37 ; norme NFPA 10).",
    ],
    img: "Pour chercher une fuite, passez un carton près des raccords. La main reste loin du jet.",
  },
  {
    t: 'Stationner godet au sol, clé retirée', w: 'Stationnement', ill: 'stationnement',
    d: "Un chargeur laissé moteur en marche peut **bouger**, et un godet levé peut **descendre** près d'une personne.",
    p: [
      "**Déposez le godet à plat au sol** et mettez le sélecteur de marche au **point mort**. Serrez ensuite le **frein de stationnement**.",
      "**Verrouillez les commandes hydrauliques** : ainsi, un geste involontaire sur un levier reste sans effet sur le bras.",
      "Arrêtez le moteur et retirez la **clé** avant de quitter la cabine : sans la clé, personne d'autre ne peut démarrer la machine. Si le manuel du fabricant le demande, laissez d'abord le moteur tourner au ralenti pour qu'il refroidisse.",
      "Stationnez sur un sol **plat et ferme**, loin de la circulation. Si la machine est en pente, placez des **cales** sous les roues, du côté du bas.",
    ],
    img: "Le godet est à plat au sol, le frein est serré et les commandes sont verrouillées. Le moteur est arrêté et la clé est retirée : la machine reste immobile.",
  },
  {
    t: "Cadenasser avant l'entretien", w: 'Entretien', ill: 'entretien',
    d: "Pendant l'entretien, le travailleur est près des pièces mobiles. Un godet qui descend ou une machine qui démarre peut alors le **coincer**.",
    p: [
      "Avant l'entretien, appliquez la procédure de **cadenassage** de l'employeur (RSST, art. 195 à 207).",
      "**Déposez le godet au sol.** Pour travailler sous un godet levé, bloquez d'abord le bras avec le support du fabricant.",
      "Installez la **barre de verrouillage de l'articulation**. La barre garde l'articulation ouverte si quelqu'un tourne le volant.",
      "Graissez les articulations selon le **manuel**. Pompez jusqu'à ce que la **graisse propre** sorte : elle chasse alors la vieille graisse sale.",
    ],
    img: "Le godet est au sol, la barre d'articulation est en place, la clé est retirée et le cadenas est posé. L'entretien peut commencer.",
  },
];

// ------------------------------------------------------------------ Section 1 : techniques de travail (fiches après les règles de sécurité)
export const TECH = [
  {
    t: 'Rouler godet bas et cavé', w: 'Transport', ill: 'transport',
    d: "Un godet levé **cache la route** et monte le **centre de gravité**. Le chargeur devient alors moins stable.",
    p: [
      "Pendant les déplacements, gardez le godet **bas**, juste assez haut pour franchir les obstacles.",
      "**Cavez** le godet, c'est-à-dire roulez-le vers l'arrière, pour garder le matériau.",
      "Adaptez la vitesse au terrain et ralentissez avant les virages. Un virage rapide peut renverser le chargeur sur le côté.",
      "Si la charge cache la vue, roulez en **marche arrière** ou travaillez avec un signaleur.",
    ],
    img: "Le godet bas et cavé laisse voir la route, garde le centre de gravité bas et retient le matériau.",
  },
  {
    t: 'Entrer dans le tas en ligne droite', w: 'Au tas', ill: 'tas',
    d: "Si les roues **patinent**, les pneus s'usent vite et la machine devient difficile à maîtriser. Un godet mal rempli demande aussi plus de voyages.",
    p: [
      "Approchez le tas **en ligne droite**, le godet **à plat** et près du sol. En ligne droite, la machine reste stable et pousse avec toute sa force.",
      "Entrez dans le tas à vitesse réduite. Quand la machine ralentit, **levez** un peu le bras.",
      "**Cavez** le godet par petits coups pour le remplir, sans faire patiner les roues.",
      "Reculez en ligne droite, le godet cavé, puis abaissez-le en position de transport.",
    ],
    img: "Le godet entre à plat dans le tas. Ensuite, le bras monte et le godet se cave pendant que la machine avance lentement.",
  },
  {
    t: 'Creuser et niveler par petits mouvements', w: 'Nivellement', ill: 'nivellement',
    d: "Un godet trop incliné **pique dans le sol** et arrête la machine d'un coup. Ce choc fatigue la machine et la personne aux commandes.",
    p: [
      "Pour **creuser**, inclinez légèrement le godet vers l'avant, puis avancez lentement.",
      "Pour garder une coupe **à niveau**, levez ou abaissez le bras par petits mouvements.",
      "Pour **niveler**, reculez avec le godet **à plat** sur le sol. Si la machine en a une, utilisez la position de flottement.",
      "Servez-vous du godet pour creuser et ramasser. Un coup de godet sur le sol ou sur un objet fatigue le bras et le godet.",
    ],
    img: "Pour niveler, le godet repose à plat. La machine recule et le bord du godet lisse le sol.",
  },
  {
    t: 'Charger à côté de la cabine du camion', w: 'Camion', ill: 'camion',
    d: "Un godet qui passe au-dessus de la **cabine du camion** peut échapper du matériau sur le chauffeur.",
    p: [
      "Passez le godet **à côté** de la cabine du camion. Ne le passez **jamais** au-dessus d'une personne : du matériau peut tomber.",
      "Demandez au chauffeur de rester **dans sa cabine** ou hors de la zone de chargement.",
      "Demandez au chauffeur de placer le camion **de côté** par rapport au tas. Faites ensuite un cycle en **V** : reculez du tas, tournez, puis avancez vers le camion.",
      "Levez le godet **avant** d'arriver au camion, puis videz-le lentement au **centre** de la benne. Le godet passe alors au-dessus du rebord, et le matériau reste dans la benne.",
      "Reculez avant d'abaisser le godet. Sinon, le godet accroche le rebord de la benne.",
      "Déversez **dos au vent**. La poussière s'éloigne alors de la cabine et du moteur, et vous gardez la vue sur la benne et les personnes.",
    ],
    img: "Vu de dessus, le cycle en V mène le chargeur du tas au camion en deux lignes courtes. Le godet passe à côté de la cabine du camion.",
  },
  {
    t: 'Abattre un surplomb à partir du haut', w: 'Surplomb', ill: 'surplomb',
    d: "Si vous creusez au **pied d'un tas**, le haut forme un **surplomb**. Le matériau peut alors tomber sur le godet et sur la cabine.",
    p: [
      "Gardez la machine **hors de la zone** située sous un surplomb.",
      "Faites tomber le matériau en surplomb **à partir du haut**, godet levé, en restant à distance.",
      "Gardez le tas **plus bas** que le godet levé au maximum. Ainsi, vous pouvez toujours abattre le haut du tas.",
      "Restez loin du **bord d'une excavation**, car le sol peut s'affaisser.",
    ],
    img: "Le tas creusé à la base forme un surplomb au-dessus de la machine. Le matériau peut tomber sur la cabine.",
  },
  {
    t: 'Charge contre le talon, fourches basses', w: 'Fourches', ill: 'fourches',
    d: "Une charge loin du talon des fourches ou levée haut rend le chargeur **moins stable**. Une fourche usée peut aussi **casser**.",
    p: [
      "Placez la charge **contre le talon** des fourches et écartez les fourches à la largeur de la charge.",
      "Respectez la **charge nominale** des fourches indiquée par le fabricant.",
      "Pour rouler, **inclinez** les fourches vers l'arrière et gardez la charge **basse**. Ainsi, la charge reste contre le talon, et le chargeur reste stable.",
      "Vérifiez les fourches : fissures, talon tordu, lame usée. Retirez du service une fourche dont la lame a perdu **10 %** de son épaisseur.",
      "Remplacez une fourche abîmée plutôt que de la réparer par **soudage**. Une fourche soudée sans l'accord du fabricant peut casser.",
    ],
    img: "La charge est contre le talon, les fourches sont inclinées vers l'arrière et la charge reste basse.",
  },
  {
    t: 'Lever à la verticale, loin des personnes', w: 'Bras', ill: 'bras',
    d: "Le bras porte la charge loin devant les roues. Un petit mouvement du bras devient un **grand mouvement** de la charge. Une charge suspendue **balance** aussi.",
    p: [
      "Ne transportez **jamais** une personne avec le bras de manutention. Elle peut tomber de l'outil ou de la charge.",
      "Passez la charge **loin des personnes** et levez-la toujours à la verticale. Une charge levée en biais balance quand elle quitte le sol.",
      "Utilisez seulement un bras **homologué** par le fabricant, avec sa **table de charge**. Cette table donne la charge permise selon la portée du bras.",
      "Vérifiez le **verrouillage** de l'outil en le pressant contre le sol avant le travail.",
      "Utilisez des **élingues** et des crochets en bon état, munis d'un linguet de sécurité qui ferme le crochet.",
      "Déplacez la charge **lentement**, le plus **bas** possible, et guidez-la avec un **câble guide**. Le câble retient la rotation de la charge, et vos mains restent loin.",
      "Si le vent fait balancer la charge, **attendez** avant de lever.",
    ],
    img: "Le bras de manutention porte la charge loin devant les roues avant. Le câble guide contrôle la rotation à distance.",
  },
  {
    t: 'Suivre un seul signaleur', w: 'Signaux', ill: 'signaux',
    d: "Un signal mal compris entraîne un **mauvais mouvement**, et le godet peut alors atteindre le signaleur.",
    p: [
      "Une **seule personne** donne les signaux, et elle reste dans votre champ de vision. Deux signaleurs pourraient donner des signaux contraires.",
      "**Toute personne** peut donner le signal d'**arrêt** : arrêtez alors immédiatement.",
      "Si vous perdez le signaleur de vue ou si un signal est imprécis, **arrêtez**.",
      "Avant le travail, convenez des **signaux** avec le signaleur.",
    ],
    img: 'Ces dessins montrent les signaux de bras courants. Touchez un signal pour lire sa description.',
  },
  {
    t: 'Faire le plein en fin de quart', w: 'Fin de quart', ill: 'plein',
    d: "Dans un réservoir à moitié vide, de l'eau se **condense** pendant la nuit. Cette eau abîme ensuite le système d'injection.",
    p: [
      "Notez les **défectuosités** dans le registre, puis avisez votre superviseur. La personne du quart suivant connaît alors l'état de la machine.",
      "Faites le **plein** à la fin du quart, **moteur arrêté** et **sans fumer**. Les vapeurs de carburant peuvent prendre feu.",
      "Nettoyez les marches, les vitres et les feux. Une marche boueuse fait glisser, et des vitres ou des feux sales réduisent la visibilité.",
    ],
    img: "Le réservoir plein contient peu d'air : il se forme donc peu d'eau de condensation.",
  },
];

// ------------------------------------------------------------------ Signaux de bras (vignette Signaux)
export const SIGNALS = [
  { id: 'stop', t: 'Arrêt', d: "Le signaleur tend un bras sur le côté, paume vers le bas, et le bouge de l'avant à l'arrière." },
  { id: 'urgence', t: "Arrêt d'urgence", d: "Le signaleur tend les deux bras sur les côtés, paumes vers le bas, et les bouge vite de l'avant à l'arrière." },
  { id: 'lever', t: 'Lever le godet', d: "Le signaleur lève l'avant-bras à la verticale, index vers le haut, et fait de petits cercles avec la main." },
  { id: 'baisser', t: 'Abaisser le godet', d: 'Le signaleur baisse le bras, index vers le bas, et fait de petits cercles avec la main.' },
  { id: 'avancer', t: 'Avancer vers moi', d: 'Le signaleur tend les deux bras devant lui, paumes vers lui, et replie les avant-bras vers son corps plusieurs fois.' },
  { id: 'reculer', t: "Reculer, s'éloigner", d: "Le signaleur tend les deux bras devant lui, paumes vers l'extérieur, et pousse les avant-bras vers l'avant plusieurs fois." },
  { id: 'distance', t: 'Distance restante', d: "Le signaleur place les deux mains devant lui, paumes face à face. L'écart entre les mains montre la distance qui reste." },
  { id: 'fin', t: 'Tout arrêter', d: "Le signaleur joint les mains devant le corps. Tous les mouvements restent arrêtés jusqu'au prochain signal." },
];

// ------------------------------------------------------------------ Étape 2 : pièces du chargeur (3D)
// g : groupe ; s : pièce clé ; n : nom ; d : à quoi elle sert ; r : règle de sécurité ;
// anim : mouvement montré quand la pièce est choisie (lift, curl, steer ; cmd : la manette lève le bras, puis cave et déverse le godet).
// ordre d'importance (demande 264) : vue d'ensemble, puis ce qui protège la personne (cabine), l'équipement de travail
// (zones d'écrasement), puis la structure ; dans chaque groupe, ce qui protège la vie d'abord
export const PART_GROUPS = ["Vue d'ensemble", 'Cabine et sécurité', 'Équipement de travail', 'Châssis et roues'];
export const PARTS = [
  { id: 'chargeur', g: 0, s: true, n: 'Chargeur sur roues', d: "Le chargeur sur roues est une machine articulée. Il creuse, ramasse, transporte et charge des matériaux avec son godet. Le modèle présenté pèse environ 18 tonnes. Les textes officiels l'appellent aussi chargeuse ou chargeuse frontale.", r: "La machine est haute et large : elle cache de grandes zones autour d'elle. Gardez les piétons hors du rayon d'action." },
  { id: 'cabine', g: 1, s: true, n: 'Cabine ROPS et FOPS', d: "La cabine protège la personne aux commandes si la machine se renverse : c'est la structure ROPS. Elle protège aussi cette personne contre la chute d'objets : c'est la structure FOPS. Ses sorties sont la porte et, selon le modèle, une sortie de secours.", r: "Bouclez la ceinture. Gardez la cabine intacte, sans trou ni modification." },
  { id: 'alarmeRecul', g: 1, s: true, n: 'Alarme de recul', d: "L'alarme de recul sonne quand le sélecteur de marche est en marche arrière.", r: "Vérifiez qu'elle sonne avant le quart. En plus de l'alarme, regardez derrière vous avant de reculer." },
  { id: 'retros', g: 1, s: true, n: 'Rétroviseurs', d: "Les rétroviseurs montrent les côtés et l'arrière de la machine.", r: "Réglez et nettoyez les rétroviseurs avant le quart. Avant de reculer, regardez aussi derrière vous." },
  { id: 'marchepied', g: 1, s: true, n: 'Marches et mains courantes', d: "Les marches et les mains courantes servent à monter et à descendre avec trois points d'appui.", r: "Faites face à la machine, gardez les marches propres et descendez marche par marche." },
  { id: 'gyrophare', g: 1, s: true, n: 'Gyrophare', d: "Le gyrophare signale la machine aux piétons et aux autres véhicules.", r: "Allumez le gyrophare pendant le travail, selon les règles du site." },
  { id: 'manette', g: 1, s: true, n: 'Manette du bras et du godet', d: "La manette de droite commande le bras et le godet. Tirez-la vers vous pour lever le bras, poussez-la pour l'abaisser. Poussez-la à gauche pour caver le godet, à droite pour le déverser.", r: "Une manette touchée par mégarde fait bouger le bras. Avant de quitter le siège, posez le godet au sol et verrouillez les commandes hydrauliques.", anim: 'cmd' },
  { id: 'phares', g: 1, s: false, n: 'Phares de travail', d: "Les phares éclairent la zone de travail à l'avant et à l'arrière.", r: "Allumez les phares quand la lumière baisse et gardez les lentilles propres." },
  { id: 'echappement', g: 1, s: false, n: 'Échappement et préfiltre à air', d: "Le tuyau d'échappement évacue les gaz du moteur. Le préfiltre retient les grosses poussières avant le filtre à air.", r: "Le tuyau devient très chaud : laissez-le refroidir avant de le toucher. Videz le préfiltre selon le manuel." },
  { id: 'bras', g: 2, s: true, n: 'Bras de levage', d: "Le bras de levage relie le châssis avant au godet. Il monte et descend le godet.", r: "Ne passez **jamais** sous le bras levé, car il peut descendre. Pour l'entretien, déposez le godet au sol ou bloquez le bras avec le support du fabricant.", anim: 'lift' },
  { id: 'verinLevage', g: 2, s: true, n: 'Vérins de levage', d: "Deux vérins hydrauliques poussent le bras de levage vers le haut. Pour descendre, le bras utilise son propre poids.", r: "Si la pression baisse, le bras descend. Ne passez donc **jamais** sous un godet levé.", anim: 'lift' },
  { id: 'godet', g: 2, s: true, n: 'Godet', d: "Le godet ramasse, transporte et déverse le matériau. Le fabricant donne sa capacité en mètres cubes.", r: "Un godet plus gros que prévu dépasse la charge nominale quand il est plein. Utilisez le godet prévu pour le matériau.", anim: 'curl' },
  { id: 'attache', g: 2, s: true, n: 'Attache rapide', d: "L'attache rapide sert à changer d'outil : godet, fourches ou bras de manutention.", r: "Vérifiez que les axes sont verrouillés, puis pressez l'outil contre le sol avant le travail. Un outil mal verrouillé peut se détacher et tomber." },
  { id: 'verinCavage', g: 2, s: true, n: 'Vérin de cavage', d: "Le vérin de cavage fait pivoter le godet : il le cave vers l'arrière ou le déverse vers l'avant.", r: "Un godet levé et trop cavé peut verser le matériau vers la cabine. Surveillez l'angle du godet pendant la levée.", anim: 'curl' },
  { id: 'timonerie', g: 2, s: false, n: 'Timonerie en Z', d: "Le levier et la biellette transmettent la force du vérin de cavage au godet. Cette timonerie donne une grande force pour arracher le matériau du tas.", r: "Les mains peuvent rester prises entre le levier, la biellette et le godet. Gardez-les loin pendant les essais.", anim: 'curl' },
  { id: 'dents', g: 2, s: false, n: 'Dents', d: "Les dents pénètrent dans les matériaux durs ou compactés.", r: "Une dent cassée ou une goupille manquante peut tomber dans le matériau. Vérifiez les dents chaque jour." },
  { id: 'lame', g: 2, s: false, n: "Lame d'usure", d: "La lame d'usure est boulonnée sous le bord du godet. Elle s'use à la place du godet.", r: "Remplacez la lame usée. Avant ce travail, cadenassez la machine et déposez le godet." },
  { id: 'articulation', g: 3, s: true, n: 'Articulation centrale', d: "Deux axes verticaux relient le châssis avant au châssis arrière. Le chargeur tourne en pliant au centre, jusqu'à environ 40 degrés de chaque côté.", r: "En virage, l'espace entre les châssis se ferme. Quand le moteur tourne, restez hors de cet espace.", anim: 'steer' },
  { id: 'barreArt', g: 3, s: true, n: "Barre de verrouillage de l'articulation", d: "La barre rouge relie les deux châssis et bloque l'articulation.", r: "Installez-la pour l'entretien, le remorquage et le transport. Retirez-la et rangez-la avant de conduire." },
  { id: 'verinsDir', g: 3, s: true, n: 'Vérins de direction', d: "Deux vérins hydrauliques, un de chaque côté de l'articulation, plient le chargeur quand le volant tourne.", r: "Moteur en marche, les vérins bougent dès que quelqu'un tourne le volant. Pour l'entretien, installez la barre de verrouillage.", anim: 'steer' },
  { id: 'roues', g: 3, s: true, n: 'Roues et pneus', d: "Le chargeur a quatre grandes roues motrices, avec des pneus à crampons. Une pression de pneus mal réglée rend le chargeur moins stable.", r: "Vérifiez chaque jour la pression et l'état des pneus. Avant de souder ou de chauffer une jante, faites démonter le pneu, car il peut exploser. Faites gonfler le pneu dans une cage, par une personne formée. Pendant le gonflage, tenez-vous à côté de la bande de roulement, à l'écart de la jante." },
  { id: 'essieuAr', g: 3, s: false, n: 'Essieu arrière oscillant', d: "L'essieu arrière pivote autour d'un axe central. Ainsi, les quatre roues restent au sol sur un terrain inégal.", r: "L'essieu oscillant retient peu la machine sur le côté. En travers d'une pente, le chargeur peut basculer : roulez dans le sens de la pente." },
  { id: 'contrepoids', g: 3, s: true, n: 'Contrepoids', d: "Le contrepoids est une masse de fonte à l'arrière. Il équilibre le poids du godet chargé, placé devant l'essieu avant.", r: "Gardez le contrepoids en place. Ajoutez du poids seulement avec l'accord du fabricant. Un poids ajouté charge davantage les essieux et les freins." },
  { id: 'chassisAv', g: 3, s: true, n: 'Châssis avant', d: "Le châssis avant porte l'essieu avant, le bras de levage, les vérins et le godet.", r: "Pour tourner, le châssis avant et le châssis arrière pivotent tous les deux à l'articulation. Restez donc hors de la trajectoire de l'avant et de l'arrière.", anim: 'steer' },
  { id: 'chassisAr', g: 3, s: false, n: 'Châssis arrière', d: "Le châssis arrière porte la cabine, le moteur, la transmission, le réservoir et le contrepoids.", r: "Le moteur et l'échappement deviennent chauds. Enlevez les débris qui peuvent prendre feu." },
  { id: 'capot', g: 3, s: false, n: 'Capot du moteur', d: "Le capot protège le moteur, le radiateur et le filtre à air. Ses portes donnent accès aux points de vérification.", r: "Arrêtez le moteur avant d'ouvrir le capot, car le ventilateur peut tourner et les pièces sont chaudes." },
];

// ------------------------------------------------------------------ Section 2 : poste de conduite
// Symboles dessinés dans illustrations.js (SYM). g : groupe ; c : couleur du voyant (rouge, jaune,
// vert, bleu) ou commande (cmd) ; act : quoi faire.
export const DASH_GROUPS = ["Voyants d'alerte", 'Témoins et interrupteurs', 'Commandes'];
export const SYMBOLS = [
  { id: 'freinPression', g: 0, c: 'rouge', n: 'Pression de freinage', d: "La pression dans le circuit de freinage est trop basse : les freins peuvent manquer d'efficacité.", act: "Arrêtez immédiatement la machine en lieu sûr et serrez le frein de stationnement. Gardez la machine arrêtée jusqu'à la réparation." },
  { id: 'directionSecours', g: 0, c: 'rouge', n: 'Direction de secours', d: "La pompe de direction principale ne donne plus de pression, et la pompe de secours a pris le relais.", act: "Arrêtez la machine en lieu sûr : la direction de secours fonctionne seulement pendant un temps court." },
  { id: 'alarme', g: 0, c: 'rouge', n: 'Alarme centrale', d: "Le système a détecté un défaut grave, et le panneau d'information affiche son code.", act: "Arrêtez la machine en lieu sûr, lisez le message et suivez le manuel." },
  { id: 'huileMoteur', g: 0, c: 'rouge', n: "Pression d'huile du moteur", d: "La pression d'huile du moteur est trop basse.", act: "Immobilisez la machine en lieu sûr et arrêtez aussitôt le moteur. Sans pression d'huile, les pièces du moteur frottent et s'abîment en peu de temps. Avisez ensuite le mécanicien." },
  { id: 'tempMoteur', g: 0, c: 'rouge', n: 'Température du moteur', d: "Le liquide de refroidissement est trop chaud.", act: "Arrêtez le travail et laissez le moteur au ralenti pour le refroidir, puis arrêtez-le. Attendez que le radiateur refroidisse avant d'ouvrir son bouchon : le liquide chaud peut jaillir et brûler." },
  { id: 'hydro', g: 0, c: 'jaune', n: 'Huile hydraulique', d: "Le niveau d'huile hydraulique est bas, ou l'huile est trop chaude.", act: "Arrêtez le travail. Vérifiez le niveau, moteur arrêté et godet au sol, puis cherchez une fuite avec un carton." },
  { id: 'tempTrans', g: 0, c: 'jaune', n: 'Température de la transmission', d: "L'huile de la transmission est trop chaude.", act: "Réduisez la charge de travail : une huile trop chaude protège mal les pièces de la transmission. Si le voyant reste allumé, arrêtez la machine et avisez le mécanicien." },
  { id: 'batterie', g: 0, c: 'jaune', n: 'Charge de la batterie', d: "L'alternateur ne charge plus la batterie.", act: "Terminez la tâche en cours et avisez le mécanicien, car la machine peut s'arrêter quand la batterie est vide." },
  { id: 'carburant', g: 0, c: 'jaune', n: 'Réserve de carburant', d: "Le réservoir contient peu de carburant.", act: "Faites le plein dès que possible, moteur arrêté. Une panne sèche fait entrer de l'air dans le circuit de carburant. Le moteur redémarre alors difficilement." },
  { id: 'filtreAir', g: 0, c: 'jaune', n: 'Filtre à air colmaté', d: "Le filtre à air du moteur est bouché.", act: "Faites nettoyer ou remplacer le filtre selon le manuel. Un filtre bouché laisse passer moins d'air, et le moteur perd de la puissance." },
  { id: 'ceinture', g: 1, c: 'rouge', n: 'Ceinture de sécurité', d: "La ceinture de la personne aux commandes n'est pas bouclée.", act: "Bouclez la ceinture avant de conduire." },
  { id: 'freinStat', g: 1, c: 'rouge', n: 'Frein de stationnement serré', d: "Le frein de stationnement est serré.", act: "Desserrez le frein au moment de partir et roulez toujours frein desserré. Un frein serré pendant la marche chauffe et s'use. Il retient ensuite moins bien la machine à l'arrêt." },
  { id: 'verrouHydro', g: 1, c: 'jaune', n: 'Verrouillage des commandes hydrauliques', d: "Les leviers de commande du bras et du godet sont verrouillés.", act: "Verrouillez les commandes pour rouler sur la route et avant de quitter le siège." },
  { id: 'flottement', g: 1, c: 'vert', n: 'Position de flottement', d: "En position de flottement, le bras suit le sol sous son propre poids : les vérins de levage le laissent libre.", act: "Utilisez-la pour niveler en marche arrière, et seulement avec le godet au sol. Avec le godet levé, le bras descendrait seul, car les vérins le laissent libre." },
  { id: 'gyro', g: 1, c: 'jaune', n: 'Gyrophare', d: "Cet interrupteur commande le gyrophare.", act: "Allumez le gyrophare pendant le travail, selon les règles du site." },
  { id: 'pharesTravail', g: 1, c: 'vert', n: 'Phares de travail', d: "Cet interrupteur commande les phares de travail avant et arrière.", act: "Allumez-les quand la lumière baisse. Éteignez-les sur la route, car ils éblouissent les autres conducteurs." },
  { id: 'essuie', g: 1, c: 'vert', n: 'Essuie-glace', d: "Cet interrupteur commande l'essuie-glace et le lave-glace.", act: "Gardez les vitres propres pour bien voir autour de la machine." },
  { id: 'suspension', g: 1, c: 'vert', n: 'Suspension de confort', d: "La suspension de confort amortit les mouvements du bras pendant les déplacements. Ainsi, le godet chargé balance moins.", act: "Activez-la pour rouler. Désactivez-la pour un travail précis près du sol, car elle laisse le bras bouger un peu." },
  { id: 'retourCreusage', g: 1, c: 'vert', n: 'Retour au creusage', d: "Cette fonction ramène le godet à plat automatiquement. Le godet est alors prêt à entrer dans le tas.", act: "Vérifiez la position du godet avant d'entrer dans le tas." },
  { id: 'clignotants', g: 1, c: 'vert', n: 'Clignotants', d: "Les clignotants sont en marche.", act: "Signalez vos virages sur la route et sur le chantier." },
  { id: 'phareRoute', g: 1, c: 'bleu', n: 'Feux de route', d: "Les feux de route sont allumés.", act: "Passez aux feux de croisement devant un autre véhicule. Les feux de route éblouissent l'autre conducteur." },
  { id: 'prechauffage', g: 1, c: 'jaune', n: 'Préchauffage du moteur', d: "Les bougies de préchauffage chauffent le moteur froid.", act: "Attendez que le témoin s'éteigne, puis démarrez. Le moteur froid démarre alors plus facilement." },
  { id: 'avar', g: 2, c: 'cmd', n: 'Sélecteur de marche', d: "Le sélecteur de marche choisit le sens de marche : marche avant, point mort ou marche arrière. La lettre F indique la marche avant, N le point mort et R la marche arrière.", act: "Ralentissez et relâchez l'accélérateur avant de changer de sens. Un changement brusque secoue la machine, et la charge peut tomber du godet. Pour démarrer et pour stationner, mettez le sélecteur au point mort." },
  { id: 'levage', g: 2, c: 'cmd', n: 'Levier de levage', d: "Le levier de levage a quatre positions : lever, neutre, abaisser et flottement.", act: "Le levier revient au neutre quand vous le relâchez, sauf en position de flottement." },
  { id: 'cavage', g: 2, c: 'cmd', n: 'Levier de cavage', d: "Le levier de cavage a trois positions : caver vers l'arrière, neutre et déverser vers l'avant.", act: "Déversez lentement : un godet levé et trop cavé peut verser le matériau vers la cabine." },
  { id: 'klaxon', g: 2, c: 'cmd', n: 'Klaxon', d: "Le klaxon avertit les personnes autour de la machine.", act: "Klaxonnez avant de démarrer et avant de bouger près des piétons." },
  { id: 'cle', g: 2, c: 'cmd', n: 'Clé de contact', d: "La clé de contact a trois positions : arrêt, contact et démarrage.", act: "Au contact, tous les voyants s'allument quelques secondes : c'est le test des voyants. Vérifiez que chacun s'allume." },
  { id: 'kickdown', g: 2, c: 'cmd', n: 'Bouton de rétrogradation', d: "Ce bouton sur le levier fait passer la transmission au premier rapport. Il donne ainsi plus de force dans le tas.", act: "Utilisez-le en entrant dans le tas à basse vitesse, pour éviter un choc." },
];
export const symVoice = (s) => `${s.n}. ${s.d} ${s.act}`;

// ------------------------------------------------------------------ Section 1 : stabilité (exemple)
// Exemple : chargeur d'environ 18,7 t, godet de 3,1 m³ (valeurs d'une fiche technique type de
// fabricant). Les valeurs réelles sont sur la fiche technique et dans le manuel de votre machine.
export const STAB_EXAMPLE = { masse: 18724, baseLigne: 13586, baseBraq: 11682, godet: 3.1 };
// Section 4, vignettes « Vue de côté » et « Vue arrière » : consigne affichée et lue par la narration
export const STAB_NOTES = {
  side: `Cet exemple vient d'une fiche technique type. Le chargeur pèse ${Math.round(STAB_EXAMPLE.masse).toLocaleString('fr-CA')} kg et son godet contient ${String(STAB_EXAMPLE.godet).replace('.', ',')} mètres cubes. Choisissez l'outil et l'articulation, puis augmentez la charge.`,
  rear: "Ce schéma de principe montre la machine vue de l'arrière. L'essieu arrière oscille. Sur le côté, la ligne de basculement est donc oblique. Elle va de la roue avant du côté bas jusqu'à l'axe de l'essieu arrière. Levez le godet, puis augmentez la pente sur le côté.",
};
export const TOOL_RATIO = [
  { id: 'godet', n: 'Godet', pct: 50, d: "La charge nominale égale 50 % de la charge de basculement en braquage maximal (ISO 14397-1)." },
  { id: 'fourche', n: 'Fourches, sol ferme et plat', pct: 80, d: "La charge nominale égale 80 % de la charge de basculement en braquage maximal. Cette valeur vient de la fiche technique (ISO 14397-1 et EN 474-3)." },
  { id: 'fourche2', n: 'Fourches, terrain accidenté', pct: 60, d: "La charge nominale égale 60 % de la charge de basculement en braquage maximal. Cette valeur vient de la fiche technique (ISO 14397-1 et EN 474-3)." },
];
export const STAB_TEXT = [
  { t: 'Charge de basculement', d: "La **charge de basculement** est la charge, au bout de l'outil, qui soulève les roues arrière du sol. La machine pivote alors sur l'**essieu avant** : c'est la **ligne de basculement**. Le fabricant mesure cette charge deux fois : machine **en ligne droite**, puis machine **en braquage maximal**. Au braquage maximal, la machine est pliée au maximum à l'articulation. La charge de basculement est alors la plus petite. Cette valeur sert à calculer la charge nominale." },
  { t: 'Charge nominale', d: "La **charge nominale** est la charge permise au travail. Pour un godet, elle égale **50 %** de la charge de basculement. Les 50 % qui restent forment une **marge** pour les bosses, les freinages et les virages." },
  { t: 'Ce qui réduit la stabilité', d: "Un **virage** rapproche le contrepoids de la ligne de basculement, et un **godet levé** monte le centre de gravité. Une **pente**, un **sol mou ou accidenté** et une **vitesse** trop grande rendent aussi le chargeur moins stable. Un outil plus lourd que prévu a le même effet." },
];
// Poids d'un godet plein : volume du godet × densité du matériau, comparé à la charge nominale.
// Densités moyennes de matériaux en vrac (t/m³) : la densité réelle change avec l'humidité et la granulométrie.
export const DENSITY = [
  { n: 'Neige mouillée', v: 0.6 },
  { n: 'Terre', v: 1.6 },
  { n: 'Sable sec', v: 1.6 },
  { n: 'Pierre concassée', v: 1.7 },
  { n: 'Gravier', v: 1.8 },
  { n: 'Sable mouillé', v: 2.1 },
];
export const WEIGHT_TEXT = [
  "Pour connaître le poids du godet plein, multipliez le **volume du godet** par la **densité du matériau**. Comparez ensuite ce poids à la **charge nominale** du godet.",
  "Un même godet peut convenir à un matériau et être trop lourd avec un autre. Si le matériau est lourd, remplissez moins le godet ou prenez un godet plus petit.",
];
// Fiches de stabilité de la section Sécurité (comme le chariot : Stabilité et Centre de gravité après le cadre légal).
// ill : dessin de la vignette (illustrations.js) ; fig : schéma à régler (vue de côté, vue arrière) ou tableau des poids,
// qui remplace le dessin dans la fiche (main.js, stabFig).
// w : mot de la vignette (aussi la clé des anciennes notions « stab:<w> » à revoir).
export const STAB_SLIDES = [
  { t: 'Connaître la charge de basculement', w: 'Basculement', ill: 'stabBascule',
    d: "Une charge plus lourde que la charge de basculement soulève les roues arrière : la machine **bascule vers l'avant**.",
    p: [STAB_TEXT[0].d, STAB_TEXT[1].d,
      "Consultez la **fiche technique** et le **manuel** de votre machine. Ils donnent sa charge de basculement et sa charge nominale réelles. Ces valeurs changent avec l'outil, les pneus, le poids ajouté et les options."],
    img: 'La charge de basculement soulève les roues arrière. La charge nominale garde une marge.' },
  { t: 'Respecter la charge nominale', w: 'Vue de côté', ill: 'stabCote', fig: 'side',
    d: "Une charge au-dessus de la charge nominale réduit la **marge** prévue pour les bosses, les freinages et les virages.",
    p: ["Si la charge dépasse la charge nominale, **réduisez la charge**.",
      "Pour des **fourches**, la charge nominale égale **80 %** de la charge de basculement sur un sol ferme et plat, et **60 %** sur un terrain accidenté. Ces valeurs viennent de la fiche technique (ISO 14397-1 et EN 474-3)."],
    img: STAB_NOTES.side },
  { t: 'Garder le godet bas dans les virages et les pentes', w: 'Vue arrière', ill: 'stabArriere', fig: 'rear',
    d: "Si le centre de gravité passe au-delà de la ligne de basculement, la machine **se renverse** sur le côté.",
    p: [STAB_TEXT[2].d,
      "Dans une pente, le centre de gravité d'un **godet levé** s'approche vite de la ligne de basculement.",
      "Si la marge est très faible, **abaissez le godet** et sortez de la pente."],
    img: STAB_NOTES.rear },
  { t: 'Calculer le poids du godet plein', w: 'Poids du godet', ill: 'stabPoids', fig: 'weight',
    d: "Un godet plein d'un matériau lourd peut **dépasser la charge nominale**.",
    p: WEIGHT_TEXT,
    img: `Cet exemple utilise un godet de ${String(STAB_EXAMPLE.godet).replace('.', ',')} m³. En braquage maximal, sa charge nominale est de ${(Math.round(STAB_EXAMPLE.baseBraq * 0.5)).toLocaleString('fr-CA')} kg. Les densités sont des moyennes : la densité réelle change avec l'humidité.` },
];
// Section 1 au complet, en quatre groupes (plan du 19 déc. 2026, les quatre formations) : Vos droits et obligations,
// Avant de commencer, Pendant le travail, À la fin du travail (SAFETY_GROUPS, champ grp de chaque fiche).
// Chaque fiche reprend une à trois fiches d'origine (cadre légal, stabilité, règles, techniques, signaux) : leurs
// dessins, leurs schémas à régler et leurs clés (« À revoir », fiches lues, questions des quiz) restent. Le texte est
// réécrit : 5 points au plus par fiche, sans doublons (101 points avant, 64 après).
// d : risque de la fiche ; pts : [fiche d'origine, alinéa] ; ds : risque court des fiches d'origine suivantes,
// affiché comme un alinéa marqué ⚠ (risk : index dans p). g : fiche d'origine de chaque alinéa (son dessin, sa
// légende, son schéma à régler : le dessin suit le point lu). parts : dessin (ill), schéma (fig), légende (img).
const ALL_CARDS = [...THEORY, ...STAB_SLIDES, ...TECH];
export const SAFETY_GROUPS = ['Vos droits et obligations', 'Avant de commencer', 'Pendant le travail', 'À la fin du travail'];
// r : phrase clé de la fiche, affichée dans la barre du bas (comme le champ r des fiches du chariot)
const fiche = (grp, t, w, titles, d, pts, r, ds = []) => {
  const cs = titles.map((x) => { const c = ALL_CARDS.find((y) => y.t === x); if (!c) throw new Error('Fiche inconnue : ' + x); return c; });
  const p = [], g = [], risk = [];
  let cur = 0;
  pts.forEach(([i, x]) => {
    if (i < cur) throw new Error('Points dans le désordre : ' + t);
    while (cur < i) { cur += 1; risk.push(p.length); p.push(ds[cur] || cs[cur].d); g.push(cur); }
    p.push(x); g.push(i);
  });
  if (cur !== cs.length - 1) throw new Error('Fiche d\'origine sans point : ' + t);
  return { grp, t, w, r, d, p, g, risk, ill: cs[0].ill, img: cs[0].img, fig: cs[0].fig,
    parts: cs.map((c) => ({ t: c.t, ill: c.ill, fig: c.fig, img: c.img })), src: titles };
};
export const SAFETY = [
  // 1. Vos droits et obligations
  fiche(1, 'Vos droits et vos obligations', 'Droits', ['Connaître sa machine et son manuel'],
    "Au Québec, la **Loi sur la santé et la sécurité du travail** (LSST) donne des obligations à l'employeur et au travailleur.",
    [[0, "**L'employeur** vous forme et vous supervise avant de vous confier le chargeur (LSST, art. 51)."],
      [0, "**Vous** suivez les règles de l'employeur et du chantier. La loi vous demande de protéger votre santé et celle des autres (LSST, art. 49)."],
      [0, "Ne conduisez **jamais** sous l'effet de l'**alcool**, de **médicaments** ou de **drogues**. Ils réduisent vos réflexes et votre jugement (LSST, art. 49.1)."],
      [0, "**Droit de refus** : si un travail présente un danger, arrêtez-le et avisez tout de suite votre supérieur immédiat (LSST, art. 12 et 15)."],
      [0, "La **CNESST** fait respecter la loi et ses règlements (RSST, CSTC). Ses inspecteurs peuvent **arrêter des travaux** dangereux (LSST, art. 186)."]],
    "Suivez les règles de l'employeur et arrêtez le travail devant un danger."),
  // 2. Avant de commencer
  fiche(2, 'Connaître sa machine et ses autocollants', 'Machine', ['Lire les autocollants de sécurité'],
    "Chaque modèle de chargeur a ses commandes et ses limites. Ses autocollants signalent les **dangers** à des endroits précis.",
    [[0, "Lisez le **manuel de l'opérateur** du modèle que vous conduisez, puis gardez-le dans la cabine."],
      [0, "Avant le travail, essayez **toutes les commandes** dans un endroit dégagé. Chaque modèle place ses commandes à sa façon."],
      [0, "Le **mot-indicateur** donne le niveau du danger : **DANGER**, **AVERTISSEMENT**, puis **ATTENTION**. **AVIS** signale seulement un risque de dommage à la machine (ISO 3864-2 ; ANSI Z535.4)."],
      [0, "Gardez les autocollants **propres et lisibles**. Un autocollant illisible ne signale plus le danger."],
      [0, "Obtenez l'accord du **fabricant** avant de modifier la machine, car sa stabilité peut changer."]],
    "Lisez le manuel, essayez les commandes et respectez les autocollants."),
  fiche(2, "S'équiper et monter face à la machine", 'Monter', ["Porter l'équipement de protection", 'Monter et descendre face à la machine'],
    "Hors de la cabine, vous êtes un **piéton** sur le chantier. Vous pouvez glisser, recevoir un objet ou croiser un véhicule.",
    [[0, "Portez le **casque**, les **bottes de sécurité** et le **vêtement haute visibilité**. Selon la tâche, ajoutez des **lunettes**, des **gants** et des **protecteurs auditifs**."],
      [0, "Portez des vêtements ajustés, sans bijoux : ils peuvent s'accrocher aux commandes ou aux poignées."],
      [1, "Gardez **trois points d'appui**, face à la machine. Tenez les **mains courantes** plutôt que le volant ou un levier : un levier peut faire bouger le bras."],
      [1, "**Descendez marche par marche** jusqu'au sol. Faites-vous passer vos objets une fois assis dans la cabine."],
      [1, "Gardez les marches **propres** : sur la boue, la glace ou l'huile, le pied glisse."]],
    "Portez votre équipement et gardez trois points d'appui, face à la machine.",
    [, "Une **chute** peut arriver quand vous montez dans la machine ou quand vous en descendez."]),
  fiche(2, 'Démarrer assis et rester attaché', 'Ceinture', ['Démarrer assis, ceinture bouclée', 'Rester attaché dans la cabine'],
    "Si le moteur démarre alors que le siège est vide, le chargeur peut **avancer** vers une personne.",
    [[0, "Bouclez la **ceinture de sécurité** avant de démarrer et gardez-la bouclée pendant tout le travail."],
      [0, "Démarrez **seulement assis**, le **frein de stationnement** serré et le **sélecteur de marche** au **point mort**."],
      [0, "Vérifiez que la zone est **libre**, puis **klaxonnez** : le klaxon avertit les personnes que vous ne voyez pas."],
      [1, "La cabine **ROPS** protège contre le renversement, et la cabine **FOPS** contre la chute d'objets (ISO 3471 et 3449). Un trou ou une soudure lui fait perdre sa résistance."],
      [1, "Si la machine se renverse, **restez dans la cabine**. Tenez le volant et penchez-vous du côté opposé au renversement."]],
    "Démarrez assis, ceinture bouclée, et restez dans la cabine si la machine se renverse.",
    [, "Si le chargeur se **renverse**, la cabine protège seulement la personne attachée à son siège."]),
  fiche(2, 'Respecter la charge nominale', 'Charge', ['Connaître la charge de basculement', 'Respecter la charge nominale', 'Calculer le poids du godet plein'],
    "Une charge plus lourde que la charge de basculement soulève les roues arrière : la machine **bascule vers l'avant**.",
    [[0, "La **charge de basculement** soulève les roues arrière du sol. Elle est la plus petite quand la machine est pliée au maximum à l'articulation."],
      [0, "La **charge nominale** d'un godet égale **50 %** de la charge de basculement. L'autre moitié forme une **marge** pour les bosses, les freinages et les virages."],
      [0, "La **fiche technique** et le **manuel** de votre machine donnent ses valeurs réelles. Elles changent avec l'outil, les pneus et les options."],
      [1, "Pour des **fourches**, la charge nominale égale **80 %** de la charge de basculement sur un sol ferme et plat, et **60 %** sur un terrain accidenté (ISO 14397-1 et EN 474-3)."],
      [2, "Le poids du godet plein égale le **volume du godet** multiplié par la **densité du matériau**. Si ce poids dépasse la charge nominale, remplissez moins le godet ou prenez un godet plus petit."]],
    "Restez sous la charge nominale : calculez le poids du godet plein.",
    [, "Une charge au-dessus de la charge nominale réduit la **marge** prévue pour les bosses, les freinages et les virages.",
      "Un godet plein d'un matériau lourd peut **dépasser la charge nominale**."]),
  // 3. Pendant le travail
  fiche(3, 'Rouler godet bas, côté lourd en haut', 'Rouler', ['Rouler godet bas et cavé', 'Pentes : côté lourd en haut', 'Garder le godet bas dans les virages et les pentes'],
    "Un godet levé **cache la route** et monte le **centre de gravité**. Le chargeur devient alors moins stable.",
    [[0, "Roulez le godet **bas** et **cavé**, juste assez haut pour franchir les obstacles. Si la charge cache la vue, roulez en **marche arrière**."],
      [0, "Adaptez la vitesse au terrain et ralentissez avant les virages. Un virage rapide peut renverser le chargeur sur le côté."],
      [1, "Gardez le **côté lourd** en haut de la pente. Godet chargé : montez en **marche avant** et descendez en **marche arrière**. Godet vide : faites l'inverse."],
      [1, "Montez et descendez **en ligne droite**, une marche **engagée**, et tournez seulement sur un sol plat."],
      [2, "Un **godet levé**, une **pente**, un **sol mou** ou une **vitesse** trop grande réduisent la marge. Si la marge est faible, **abaissez le godet** et sortez de la pente."]],
    "Roulez godet bas, gardez le côté lourd en haut et tournez sur un sol plat.",
    [, "En **travers d'une pente**, le chargeur peut **se renverser** sur le côté.",
      "Si le centre de gravité passe au-delà de la ligne de basculement, la machine **se renverse** sur le côté."]),
  fiche(3, "Garder les piétons hors du rayon d'action", 'Piétons', ["Garder les piétons hors du rayon d'action", "Rester hors de l'articulation", 'Suivre un seul signaleur'],
    "Le godet, la cabine et le capot cachent de **grandes zones** autour du chargeur. En marche arrière, un piéton est donc difficile à voir.",
    [[0, "Gardez les **piétons** hors du rayon d'action. Si une personne entre dans la zone, **arrêtez** la machine."],
      [0, "Avant de reculer, regardez **derrière vous** et dans les **rétroviseurs**, et vérifiez l'**alarme de recul**. Gardez les vitres et la caméra **propres**."],
      [0, "Circulez **seul** dans la cabine, et ne levez **jamais** une personne dans le godet."],
      [1, "Quand le moteur tourne, restez **hors de l'espace** entre le châssis avant et le châssis arrière."],
      [2, "Suivez **un seul signaleur**, qui reste dans votre champ de vision. Si vous le perdez de vue ou si une personne donne le signal d'**arrêt**, arrêtez."]],
    "Gardez les piétons hors du rayon d'action et restez hors de l'articulation.",
    [, "Quand le chargeur tourne, l'**articulation** se ferme. Une personne placée entre les châssis reste prise.",
      "Un signal mal compris entraîne un **mauvais mouvement**, et le godet peut atteindre le signaleur."]),
  fiche(3, 'Rester loin des lignes électriques', 'Électricité', ['Rester loin des lignes électriques'],
    "Un godet levé près d'une **ligne électrique** peut créer un arc. Le courant passe alors dans la machine et dans le sol autour d'elle.",
    [[0, "Respectez la **distance d'approche minimale** : **3 m** sous 125 000 volts, **5 m** jusqu'à 250 000, **8 m** jusqu'à 550 000, et **12 m** au-delà (CSTC, art. 5.2.1). Ces distances valent aussi hors des chantiers."],
      [0, "Si la machine touche une ligne, **restez dans la cabine**. Gardez les personnes **loin** de la machine, et faites appeler le **911** et **Hydro-Québec**."],
      [0, "S'il y a un feu, **sautez pieds joints**, loin de la machine. Si vous touchez la machine et le sol en même temps, le courant passe par votre corps."],
      [0, "Éloignez-vous à **petits pas**, pieds rapprochés, et attendez l'accord d'Hydro-Québec avant de revenir."],
      [0, "Avant de creuser, faites localiser les **conduites souterraines** par Info-Excavation."]],
    "Gardez la distance minimale des lignes électriques ; après un contact, restez dans la cabine."),
  fiche(3, 'Remplir le godet au tas', 'Au tas', ['Entrer dans le tas en ligne droite', 'Creuser et niveler par petits mouvements', 'Abattre un surplomb à partir du haut'],
    "Si les roues **patinent**, les pneus s'usent vite et la machine devient difficile à maîtriser.",
    [[0, "Approchez le tas **en ligne droite**, le godet **à plat** et près du sol. La machine reste stable et pousse avec toute sa force."],
      [0, "Entrez lentement, **levez** un peu le bras, puis **cavez** le godet par petits coups, sans faire patiner les roues."],
      [1, "Pour creuser ou niveler, bougez le bras par **petits mouvements**. Pour niveler, reculez avec le godet **à plat** sur le sol."],
      [2, "Restez **hors de la zone** sous un surplomb, et faites tomber le surplomb **à partir du haut**, godet levé."],
      [2, "Gardez le tas **plus bas** que le godet levé au maximum, et restez loin du **bord d'une excavation**."]],
    "Entrez dans le tas en ligne droite et abattez les surplombs à partir du haut.",
    [, "Un godet trop incliné **pique dans le sol** et arrête la machine d'un coup.",
      "Un tas creusé à sa base forme un **surplomb** : le matériau peut tomber sur la cabine."]),
  fiche(3, 'Charger le camion à côté de la cabine', 'Camion', ['Charger à côté de la cabine du camion'],
    "Un godet qui passe au-dessus de la **cabine du camion** peut échapper du matériau sur le chauffeur.",
    [[0, "Passez le godet **à côté** de la cabine, jamais au-dessus d'une personne. Le chauffeur reste **dans sa cabine** ou hors de la zone."],
      [0, "Demandez que le camion soit placé **de côté** par rapport au tas, puis faites un cycle en **V**."],
      [0, "Levez le godet **avant** d'arriver au camion, puis videz-le lentement au **centre** de la benne."],
      [0, "Reculez **avant** d'abaisser le godet. Sinon, le godet accroche le rebord de la benne."],
      [0, "Déversez **dos au vent** : la poussière s'éloigne de la cabine, et vous gardez la vue sur la benne."]],
    "Passez le godet à côté de la cabine du camion, jamais au-dessus d'une personne."),
  fiche(3, 'Garder la charge basse, sur fourches ou au bras', 'Manutention', ['Charge contre le talon, fourches basses', 'Lever à la verticale, loin des personnes'],
    "Une charge loin du talon des fourches ou levée haut rend le chargeur **moins stable**.",
    [[0, "Placez la charge **contre le talon**, fourches écartées à sa largeur, et respectez la **charge nominale** des fourches."],
      [0, "Pour rouler, **inclinez** les fourches vers l'arrière et gardez la charge **basse**."],
      [0, "Retirez du service une fourche **fissurée**, tordue ou usée de **10 %**. Ne la réparez pas par soudage."],
      [1, "Ne transportez **jamais** une personne. Utilisez seulement un bras **homologué**, avec sa **table de charge**, et vérifiez le **verrouillage** de l'outil."],
      [1, "Levez **à la verticale**, loin des personnes, puis déplacez la charge **lentement** et **bas**, avec un **câble guide**. Si le vent fait balancer la charge, attendez."]],
    "Gardez la charge basse et loin des personnes ; ne transportez jamais une personne.",
    [, "Au bout du bras, un petit mouvement devient un **grand mouvement** de la charge, et une charge suspendue **balance**."]),
  // 4. À la fin du travail
  fiche(4, 'Stationner et faire le plein', 'Stationner', ['Stationner godet au sol, clé retirée', 'Faire le plein en fin de quart'],
    "Un chargeur laissé moteur en marche peut **bouger**, et un godet levé peut **descendre** près d'une personne.",
    [[0, "**Déposez le godet à plat au sol**, mettez le sélecteur au **point mort**, serrez le **frein de stationnement** et **verrouillez les commandes**."],
      [0, "Arrêtez le moteur et retirez la **clé**. Stationnez sur un sol **plat et ferme** ; en pente, placez des **cales** du côté du bas."],
      [1, "Notez les **défectuosités** dans le registre et avisez votre superviseur. La personne du quart suivant connaît alors l'état de la machine."],
      [1, "Faites le **plein** en fin de quart, **moteur arrêté** et **sans fumer**. Un réservoir plein forme peu d'eau de condensation."]],
    "Stationnez godet au sol, clé retirée, et faites le plein moteur arrêté.",
    [, "Les vapeurs de carburant peuvent **prendre feu**."]),
  fiche(4, "Cadenasser avant l'entretien", 'Entretien', ["Cadenasser avant l'entretien", 'Chercher une fuite avec un carton'],
    "Pendant l'entretien, un godet qui descend ou une machine qui démarre peut **coincer** le travailleur.",
    [[0, "Appliquez la procédure de **cadenassage** de l'employeur (RSST, art. 195 à 207)."],
      [0, "**Déposez le godet au sol** et relâchez la pression selon le manuel. Pour travailler sous un godet levé, bloquez le bras avec le support du fabricant."],
      [0, "Installez la **barre de verrouillage de l'articulation**, puis retirez-la avant de déplacer la machine."],
      [1, "Cherchez une fuite avec un **carton**, la main loin du jet. Si de l'huile entre sous la peau, allez **immédiatement** à l'urgence."],
      [1, "Enlevez les débris autour du moteur, et vérifiez que l'**extincteur** est en place, chargé (aiguille dans le vert)."]],
    "Cadenassez avant l'entretien et cherchez les fuites avec un carton.",
    [, "Un jet d'huile sous pression peut **percer la peau**."]),
];
// anciens thèmes (9 thèmes avant le 19 déc. 2026) et anciennes fusions : nouvelle fiche ← anciens titres
// (clés « À revoir », fiches lues)
export const THEME_MERGED = {
  'Vos droits et vos obligations': ['Connaître sa machine et son manuel'],
  "S'équiper et monter face à la machine": ["Porter l'ÉPI et monter face à la machine", 'Monter face à la machine et rester attaché'],
  'Rester loin des lignes électriques': ['Rester loin des lignes électriques et des surplombs'],
  'Charger le camion à côté de la cabine': ['Charger en ligne droite, à côté de la cabine'],
  'Stationner et faire le plein': ["Stationner godet au sol et cadenasser avant l'entretien"],
};
// ancienne fiche → thème (clés « À revoir », fiches lues, questions des quiz)
export const THEME_OF = {};
SAFETY.forEach((s) => s.src.forEach((x) => { THEME_OF[x] = s.t; }));
Object.entries(THEME_MERGED).forEach(([t, old]) => old.forEach((x) => { THEME_OF[x] = t; }));
{ const left = ALL_CARDS.filter((c) => !THEME_OF[c.t]); if (left.length) throw new Error('Fiches sans thème : ' + left.map((c) => c.t).join(', ')); }
// thème et point (index de la fiche d'origine) d'une ancienne fiche
export const themeOfCard = (t) => { const s = SAFETY.find((x) => x.src.includes(t)); return s ? { s, part: s.src.indexOf(t) } : null; };
// Poste de conduite (dans la section 2, Le chargeur) : phrase lue à l'ouverture des voyants et des commandes
export const DASH_VOICE = "Le poste de conduite. Vous apprendrez à reconnaître les voyants, les interrupteurs et les commandes. Vous saurez aussi quoi faire quand un voyant s'allume. Touchez un symbole pour lire sa fonction.";
export const STAB_VOICE = "La charge de basculement est la charge qui soulève les roues arrière du sol. La charge nominale d'un godet est la moitié de la charge de basculement, machine pliée au maximum. Un virage, un godet levé, une pente ou un sol mou rendent le chargeur moins stable. Pour connaître le poids du godet plein, multipliez le volume du godet par la densité du matériau. Comparez ensuite ce poids à la charge nominale.";

// ------------------------------------------------------------------ Questionnaires
// s : étape ; c : index de la bonne réponse (les choix sont mélangés à l'affichage).
// Distracteurs : erreurs plausibles, de longueur semblable à la bonne réponse ; e explique pourquoi.
export const QUIZ = [
  // ---- Section 3 : prévention (films ; r : thème de la section Sécurité à revoir)
  { s: 'demo', r: "theory:Garder les piétons hors du rayon d'action", q: 'Un chargeur déneige un stationnement. Comment protéger les personnes qui ramassent les paniers ?', a: ['Les tenir hors de la zone de déneigement balisée', "Compter sur l'alarme de recul pour les avertir", 'Leur demander de rester derrière le chargeur', 'Reculer plus lentement près des paniers'], c: 0, e: "La zone cachée la plus grande est derrière le chargeur. L'employeur sépare les piétons de la zone de déneigement. Avant de reculer, l'opérateur regarde derrière lui et dans les rétroviseurs." },
  { s: 'demo', r: "theory:Garder les piétons hors du rayon d'action", q: 'Que faites-vous avant de reculer ?', a: ["Je vérifie que l'alarme de recul sonne, puis je regarde derrière moi", "Je recule lentement : l'alarme de recul suffit", 'Je regarde derrière moi seulement si je vois un piéton', 'Je recule en regardant devant, vers le godet'], c: 0, e: "L'alarme de recul avertit les piétons derrière la machine. La zone cachée la plus grande est derrière le chargeur : regardez derrière vous et dans les rétroviseurs." },
  { s: 'demo', r: 'theory:Rester loin des lignes électriques et des surplombs', q: 'Le godet de votre chargeur touche une ligne électrique. Que faites-vous ?', a: ['Je reste dans la cabine et je garde les personnes loin', 'Je descends par les marches et je cours chercher de l\'aide', 'Je saute et je reviens chercher la machine', 'Je demande à un collègue de tenir la porte'], c: 0, e: "Restez dans la cabine : le sol autour de la machine est sous tension. Gardez les personnes loin de la machine, du godet et des câbles. Appelez ou faites appeler le 911 et Hydro-Québec." },
  { s: 'demo', r: 'theory:Rouler godet bas et cavé', q: 'Votre godet chargé est levé et cache le sol devant vous. Un piéton peut passer. Que faites-vous ?', a: ['J\'abaisse le godet et je roule lentement', 'Je klaxonne et je garde le godet levé', 'Je roule plus vite pour libérer le passage', 'Je me penche pour regarder sous le godet'], c: 0, e: "Un godet levé cache le sol et les personnes devant le chargeur. Roulez avec le godet bas et cavé, lentement. Si la charge cache la vue, roulez en marche arrière ou travaillez avec un signaleur." },
  { s: 'demo', r: "theory:Cadenasser avant l'entretien", q: 'Vous devez remplacer un boyau hydraulique du bras de levage. Que faites-vous avant ?', a: ['Godet au sol, moteur arrêté, clé retirée, pression relâchée, cadenas posé', 'Je lève le bras pour mieux voir le boyau, moteur en marche', 'Je retiens le bras levé avec le levier de levage', 'Je demande à un collègue de rester aux commandes'], c: 0, e: "Un boyau dévissé laisse tomber la pression : le bras levé descend. Posez le godet au sol, arrêtez le moteur, retirez la clé, relâchez la pression selon le manuel et cadenassez. Si le bras doit rester levé, bloquez-le avec le support du fabricant." },
  // ---- Étape 1 : sécurité
  { s: 'theory', r: 'theory:Connaître sa machine et son manuel', q: "Au Québec, quel organisme a le mandat de faire respecter la LSST et ses règlements ?", a: ["La CNESST", "La Régie du bâtiment du Québec", "Le ministère des Transports du Québec", "L'association patronale du secteur"], c: 0, e: "La CNESST fait respecter la LSST et ses règlements (RSST, CSTC). Ses inspecteurs visitent les lieux de travail et peuvent arrêter des travaux dangereux (LSST, art. 186)." },
  { s: 'theory', r: 'theory:Connaître sa machine et son manuel', q: 'Qui doit vous former et vous superviser avant que vous conduisiez un chargeur ?', a: ["L'employeur qui vous confie la machine", 'Le fabricant, à la livraison de la machine', 'Le concessionnaire qui vend la machine', "Une personne d'expérience, à votre choix"], c: 0, e: "La loi oblige l'employeur à former et à superviser le travailleur (LSST, art. 51). Le fabricant et le concessionnaire donnent de l'information, mais cette tâche reste celle de l'employeur." },
  { s: 'theory', r: 'theory:Lire les autocollants de sécurité', q: 'Quel mot-indicateur signale le danger le plus grave ?', a: ['DANGER', 'AVERTISSEMENT', 'ATTENTION', 'AVIS'], c: 0, e: "DANGER est le plus haut niveau : si personne n'évite la situation, la blessure arrive à coup sûr. Avec AVERTISSEMENT, elle peut arriver. ATTENTION signale un risque de blessure légère ou modérée." },
  { s: 'theory', r: 'theory:Lire les autocollants de sécurité', q: 'Un autocollant AVIS est sur le capot. Que signale-t-il ?', a: ['Un risque de dommage à la machine', 'Un risque de blessure légère ou modérée', 'Un risque possible de blessure grave', 'Un risque certain de blessure grave'], c: 0, e: "AVIS signale seulement un risque de dommage à la machine. Pour un risque de blessure légère ou modérée, le mot-indicateur est ATTENTION." },
  { s: 'theory', r: 'theory:Monter et descendre face à la machine', q: 'Comment descendre de la cabine ?', a: ["Face à la machine, avec trois points d'appui", 'Dos à la machine, la main sur la rampe', 'Face à la machine, la main sur le volant', 'Dos à la machine, en sautant la dernière marche'], c: 0, e: "Face à la machine, vous gardez trois points d'appui sur les marches et les mains courantes. Le volant peut tourner sous la main, et un saut peut blesser une cheville ou un genou." },
  { s: 'theory', r: 'theory:Rester attaché dans la cabine', q: 'Le chargeur commence à se renverser. Que faites-vous ?', a: ['Je reste attaché et je tiens le volant', 'Je saute du côté du haut, loin de la machine', 'Je détache la ceinture pour sortir vite', "J'ouvre la porte et je saute du côté du bas"], c: 0, e: "La structure ROPS garde un espace protégé autour du siège, et la ceinture vous garde dans cet espace. Hors de la cabine, le corps peut se retrouver sous la machine." },
  { s: 'theory', r: 'theory:Rester attaché dans la cabine', q: 'Contre quel risque la cabine FOPS protège-t-elle ?', a: ["La chute d'objets sur la cabine", 'Le renversement de la machine', 'Le bruit et la poussière du moteur', 'Le choc avec un autre véhicule'], c: 0, e: "La structure FOPS protège contre la chute d'objets (ISO 3449). La structure ROPS protège en cas de renversement (ISO 3471). Une même cabine peut avoir les deux protections." },
  { s: 'theory', r: "theory:Rester hors de l'articulation", q: 'Pourquoi rester hors de l\'espace entre les châssis, moteur en marche ?', a: ["L'espace se ferme en virage et coince la personne", "Le moteur et l'échappement y sont assez chauds pour brûler", 'Le contrepoids peut tomber pendant le travail', 'Un flexible hydraulique y éclate souvent'], c: 0, e: "En virage, les deux châssis se rapprochent et l'espace se ferme en une seconde. Pour l'entretien, installez la barre de verrouillage de l'articulation." },
  { s: 'theory', r: 'theory:Rester loin des lignes électriques', q: "Quelle distance minimale garder d'une ligne électrique de moins de 125 000 V ?", a: ['3 m', '1,5 m', '2 m', '5 m'], c: 0, e: 'La distance minimale est de 3 m sous 125 000 V (Code de sécurité pour les travaux de construction, art. 5.2.1). Au-dessus, elle passe à 5 m, 8 m ou 12 m selon la tension.' },
  { s: 'theory', r: 'theory:Rester loin des lignes électriques', q: "Le bras touche une ligne électrique. Il n'y a pas de feu. Que faites-vous ?", a: ['Je reste dans la cabine et je fais appeler Hydro-Québec', "Je descends vite par les marches et je m'éloigne en courant", 'Je saute de la cabine et je cours loin de la machine', 'Je baisse le bras et je sors voir la ligne'], c: 0, e: "La cabine vous protège, alors que le sol autour de la machine est sous tension. Restez assis, gardez les personnes loin de la machine, du godet et des câbles, et faites appeler le 911 et Hydro-Québec." },
  { s: 'theory', r: 'theory:Rester loin des lignes électriques', q: 'Après un contact avec une ligne, la machine prend feu. Comment vous éloigner ?', a: ['Sauter pieds joints, puis marcher à petits pas', 'Descendre par les marches, puis courir', 'Sauter pieds joints, puis marcher à grands pas', 'Descendre par les marches, puis ramper'], c: 0, e: "Le sol autour de la machine est sous tension. À grands pas, vos pieds touchent deux points de tension différente, et le courant passe dans votre corps. Éloignez-vous donc lentement, à petits pas." },
  { s: 'theory', r: 'theory:Pentes : côté lourd en haut', q: 'Le godet est chargé. Comment descendre une pente ?', a: ['En marche arrière, godet bas, en ligne droite', 'En marche avant, godet bas, en ligne droite', 'En marche avant, godet levé pour mieux voir', 'En marche arrière, en diagonale dans la pente'], c: 0, e: 'Le godet chargé est le côté lourd : il reste donc du côté du haut. Montez en marche avant et descendez en marche arrière, en ligne droite.' },
  { s: 'theory', r: 'theory:Pentes : côté lourd en haut', q: 'Le godet est vide. Comment monter une pente ?', a: ["En marche arrière : l'arrière reste en haut", 'En marche avant : le godet reste en haut', 'En marche avant, godet levé pour voir loin', 'En marche arrière, en diagonale dans la pente'], c: 0, e: "Quand le godet est vide, le contrepoids rend l'arrière plus lourd. Gardez ce côté lourd en haut : montez en marche arrière et descendez en marche avant." },
  { s: 'theory', r: 'theory:Chercher une fuite avec un carton', q: "Comment chercher une fuite d'huile hydraulique ?", a: ['Avec un carton passé près des raccords', 'Avec la main, protégée par un gant épais', 'Avec un chiffon serré autour du raccord', 'De près, avec le moteur au ralenti'], c: 0, e: "Un jet fin d'huile sous pression traverse un gant et la peau. Le carton, lui, montre la fuite sans contact avec le jet. Si l'huile entre sous la peau, allez à l'urgence." },
  { s: 'theory', r: 'theory:Stationner godet au sol, clé retirée', q: 'Avant de quitter le chargeur, où placer le godet ?', a: ['À plat au sol', 'Levé à environ 40 cm', 'Cavé, à mi-hauteur', 'Appuyé contre le tas'], c: 0, e: 'Un godet posé au sol reste en place. Serrez aussi le frein, verrouillez les commandes, arrêtez le moteur et retirez la clé.' },
  { s: 'theory', r: 'theory:Stationner godet au sol, clé retirée', q: 'Vous devez stationner dans une pente légère. Que faites-vous de plus ?', a: ['Je place des cales sous les roues, du côté du bas', 'Je laisse le sélecteur de marche en marche avant', 'Je laisse le godet levé pour le voir de loin', 'Je laisse le moteur tourner pour garder les freins'], c: 0, e: 'En pente, le frein de stationnement peut manquer de force. Les cales retiennent alors la machine. Déposez aussi le godet au sol.' },
  { s: 'theory', r: 'theory:Pentes : côté lourd en haut', q: 'En descente, pourquoi garder une marche engagée plutôt que le point mort ?', a: ['Le frein moteur retient la machine', 'La direction reste légère et précise', 'Le godet reste à la même hauteur', 'La transmission reste froide'], c: 0, e: 'Au point mort, seul le frein de service retient la machine. La vitesse augmente alors vite, et les freins peuvent chauffer.' },
  { s: 'theory', r: "theory:Garder les piétons hors du rayon d'action", q: "Un piéton entre dans votre rayon d'action. Que faites-vous ?", a: ["J'arrête jusqu'à ce qu'il sorte de la zone", 'Je klaxonne et je continue lentement près de lui', 'Je continue : il voit le gyrophare', 'Je recule pour garder la distance'], c: 0, e: "Le chargeur a de grands angles morts : un piéton peut disparaître de votre vue en une seconde. Restez arrêté tant qu'une personne est dans la zone." },
  { s: 'theory', r: "theory:Cadenasser avant l'entretien", q: "Que faites-vous avant l'entretien du chargeur ?", a: ["Godet au sol, barre d'articulation, cadenassage", 'Godet levé et retenu par le levier, clé retirée', 'Moteur au ralenti, frein de stationnement serré', 'Godet au sol et clé retirée, sans cadenas'], c: 0, e: "Le cadenassage empêche un démarrage imprévu (RSST, art. 195 à 207), et la barre garde l'articulation ouverte. Un godet levé se retient avec le support du fabricant, pas avec un levier." },
  // ---- Section 1 : techniques de travail (s : ancienne section, pour le dosage des quiz)
  { s: 'tech', r: 'theory:Rouler godet bas et cavé', q: 'À quelle hauteur transporter un godet chargé ?', a: ['Bas, juste assez pour franchir les obstacles', 'À mi-hauteur, pour mieux voir les roues', 'À la hauteur de la cabine, pour voir loin', 'Au ras du sol, pour baisser le centre de gravité'], c: 0, e: "Un godet bas, juste assez haut pour franchir les obstacles, garde le centre de gravité bas et laisse voir la route. Au ras du sol, il accroche les obstacles." },
  { s: 'tech', r: 'theory:Entrer dans le tas en ligne droite', q: 'Comment entrer dans un tas de matériau ?', a: ['En ligne droite, godet à plat, à vitesse réduite', 'En ligne droite, godet cavé, à pleine vitesse', 'En léger virage, godet à plat, à vitesse réduite', 'En ligne droite, godet levé à mi-hauteur'], c: 0, e: "En ligne droite, la machine reste stable et pousse avec toute sa force. Le godet à plat entre bien dans le tas, et la vitesse réduite évite le choc et le patinage." },
  { s: 'tech', r: 'theory:Charger à côté de la cabine du camion', q: "Pendant le chargement d'un camion, où reste le chauffeur ?", a: ['Dans sa cabine ou hors de la zone de chargement', 'À côté de la benne, pour guider le chargeur', 'Derrière le camion, en contact visuel avec vous', 'Sur le marchepied, pour surveiller la charge'], c: 0, e: "Du matériau peut tomber du godet. C'est pourquoi le godet passe à côté de la cabine du camion et loin des personnes." },
  { s: 'tech', r: 'theory:Rouler godet bas et cavé', q: 'Le godet chargé cache la vue devant vous. Que faites-vous ?', a: ['Je roule en marche arrière ou avec un signaleur', 'Je lève le godet pour voir sous la charge', 'Je roule en marche avant, très lentement', 'Je klaxonne souvent et je roule en avant'], c: 0, e: 'Un godet levé rend la machine moins stable. En marche arrière, vous voyez le chemin ; sinon, un signaleur vous guide.' },
  { s: 'tech', r: 'theory:Abattre un surplomb à partir du haut', q: 'Le tas forme un surplomb au-dessus de la machine. Que faites-vous ?', a: ['Je fais tomber le surplomb à partir du haut', 'Je creuse vite sous le surplomb et je recule', 'Je continue : la cabine FOPS me protège', 'Je creuse le côté du tas, sous le surplomb'], c: 0, e: "Le surplomb peut tomber d'un coup et couvrir la machine. La structure FOPS protège contre des objets qui tombent, mais pas contre une grande masse de matériau." },
  { s: 'tech', r: 'theory:Charge contre le talon, fourches basses', q: 'Quand faut-il retirer une fourche du service ?', a: ['Quand la lame a perdu 10 % de son épaisseur', 'Quand la lame a perdu 25 % de son épaisseur', 'Quand une fissure dépasse 10 mm de long', 'Quand la pointe est usée de plus de 10 mm'], c: 0, e: 'Une lame qui a perdu 10 % de son épaisseur perd une grande partie de sa résistance. Une fissure, même petite, retire aussi la fourche du service. Remplacez la fourche plutôt que de la souder.' },
  { s: 'tech', r: 'theory:Lever à la verticale, loin des personnes', q: 'Un collègue vous demande de le monter sur un toit avec le bras de manutention. Que faites-vous ?', a: ['Je refuse : le bras ne transporte jamais de personne', "J'accepte s'il s'attache au crochet", "J'accepte si je lève lentement", "J'accepte s'il porte un casque"], c: 0, e: "Le bras de manutention lève seulement du matériel. Une personne sur l'outil ou sur la charge peut tomber. Le transport de personnes avec le bras est défendu." },
  { s: 'tech', r: 'theory:Lever à la verticale, loin des personnes', q: 'Une charge suspendue au bras de manutention balance au vent. Que faites-vous ?', a: ["J'attends, ou je dépose la charge", 'Je lève plus haut pour passer vite', 'Je guide la charge avec la main', 'Je roule plus vite pour finir'], c: 0, e: "Une charge qui balance déplace le centre de gravité et peut atteindre une personne. Guidez toujours la charge avec un câble guide, à distance." },
  { s: 'tech', r: 'theory:Suivre un seul signaleur', q: 'Vous perdez le signaleur de vue. Que faites-vous ?', a: ["J'arrête la manœuvre", 'Je continue au ralenti', 'Je klaxonne et je continue', 'Je suis le dernier signal'], c: 0, e: "Le contact visuel vous montre où se trouve le signaleur. Hors de votre vue, il peut être dans votre angle mort. Restez arrêté jusqu'à ce que vous le voyiez de nouveau." },
  { s: 'tech', r: 'theory:Faire le plein en fin de quart', q: 'Pourquoi faire le plein à la fin du quart ?', a: ["Pour limiter l'eau de condensation", 'Pour garder le carburant chaud la nuit', 'Pour éviter le gel du filtre à air', 'Pour vérifier le niveau moteur chaud'], c: 0, e: "Un réservoir plein contient peu d'air humide : il se forme donc moins d'eau pendant la nuit. Cette eau abîmerait le système d'injection." },
  // ---- Section 1 : stabilité
  { s: 'stab', r: 'theory:Connaître la charge de basculement', q: "Qu'est-ce que la charge de basculement ?", a: ['La charge qui soulève les roues arrière du sol', 'La charge maximale permise pendant le travail', 'La charge qui fait patiner les roues avant', 'La charge qui arrête le bras en position haute'], c: 0, e: "À la charge de basculement, la machine pivote sur l'essieu avant. La charge permise au travail s'appelle la charge nominale. Elle est plus petite." },
  { s: 'stab', r: 'theory:Connaître la charge de basculement', q: 'Pour un godet, la charge nominale est égale à quel pourcentage de la charge de basculement (braquage maximal) ?', a: ['50 %', '60 %', '80 %', '100 %'], c: 0, e: 'Pour un godet, la charge nominale égale 50 % de la charge de basculement (ISO 14397-1). Pour des fourches, la fiche technique donne 80 % sur un sol ferme et plat. Sur un terrain accidenté, elle donne 60 %.' },
  { s: 'stab', r: 'theory:Respecter la charge nominale', q: 'Pourquoi la charge de basculement baisse-t-elle quand le chargeur est articulé ?', a: ['Le contrepoids se rapproche de la ligne de basculement', "Le godet s'éloigne de l'essieu avant et pèse plus", "Les pneus du côté intérieur s'aplatissent sous le poids", 'Le bras de levage monte moins haut en virage'], c: 0, e: 'En virage, le châssis arrière pivote : le contrepoids est moins loin de la ligne de basculement. Il équilibre donc moins bien la charge.' },
  { s: 'stab', r: 'theory:Garder le godet bas dans les virages et les pentes', q: 'Pourquoi transporter un godet chargé en position basse ?', a: ['Le centre de gravité reste bas et la marge reste grande', 'Le godet laisse voir la route, sans autre effet', 'Le godet pèse moins quand il est bas', 'Les vérins de levage gardent leur pression'], c: 0, e: 'Plus le centre de gravité est haut, plus le chargeur se renverse facilement en pente ou en virage. Transportez donc le godet bas.' },
  { s: 'stab', r: 'theory:Garder le godet bas dans les virages et les pentes', q: "L'essieu arrière oscille. Sur quelle ligne la machine bascule-t-elle sur le côté ?", a: ["De la roue avant du côté bas à l'axe de l'essieu arrière", 'De la roue avant à la roue arrière du côté bas', "De l'articulation centrale à la roue arrière du côté bas", "Du godet à l'axe de l'essieu arrière"], c: 0, e: "L'essieu arrière pivote autour de son axe : il retient peu la machine sur le côté. La ligne de basculement passe donc plus près du centre : sur le côté, la machine bascule plus facilement." },
  { s: 'stab', r: 'theory:Connaître la charge de basculement', q: 'Que faites-vous sur un terrain accidenté ?', a: ['Je réduis la charge et la vitesse', 'Je gonfle les pneus au maximum', 'Je lève le godet pour mieux voir', 'Je garde la même charge que sur un sol plat'], c: 0, e: 'Les charges nominales valent pour un sol ferme et plat. Sur les bosses, la charge bouge : réduisez donc la charge et la vitesse.' },
  { s: 'stab', r: 'theory:Calculer le poids du godet plein', q: 'Le godet de 3,1 m³ a une charge nominale de 5 841 kg. Quel matériau dépasse cette charge si le godet est plein à ras ?', a: ['Le sable mouillé (2,1 t/m³)', 'Le gravier (1,8 t/m³)', 'La pierre concassée (1,7 t/m³)', 'La terre (1,6 t/m³)'], c: 0, e: 'Le poids égale le volume multiplié par la densité. Sable mouillé : 3,1 × 2,1 = 6,5 t, soit plus que 5 841 kg. Gravier : 3,1 × 1,8 = 5,6 t, donc permis.' },
  { s: 'stab', r: 'theory:Calculer le poids du godet plein', q: 'Vous passez du gravier au sable mouillé avec le même godet. Que faites-vous ?', a: ['Je remplis moins le godet : le sable est plus lourd', 'Je garde le même remplissage : le volume est égal', 'Je cave plus le godet pour retenir le sable', 'Je roule plus lentement, godet plein comme avant'], c: 0, e: 'À volume égal, un matériau plus dense rend le godet plein plus lourd. Par exemple, 3,1 m³ de sable mouillé pèsent environ 6,5 t, soit plus que la charge nominale. À basse vitesse, ce poids reste le même : remplissez moins le godet.' },
  // ---- Section 2 : poste de conduite
  { s: 'dash', r: 'dash', q: "Un voyant rouge s'allume pendant le travail. Que faites-vous ?", a: ["J'arrête la machine en lieu sûr et j'avise le mécanicien", "Je finis la tâche, puis j'avise le mécanicien", 'Je note le code et je finis le quart', 'Je réduis la vitesse et je continue'], c: 0, e: 'Un voyant rouge demande un arrêt immédiat, en lieu sûr. Un voyant jaune demande de corriger le problème bientôt. Un voyant vert ou bleu montre une fonction en marche.' },
  { s: 'dash', r: 'dash', q: 'À quoi sert la position de flottement ?', a: ['Laisser le godet suivre le sol pour niveler', 'Abaisser le bras plus vite vers le sol', 'Garder le bras en haut sans pression', 'Amortir le bras pendant les déplacements'], c: 0, e: "En flottement, les vérins laissent le bras libre : il suit le sol sous son poids. Avec le godet levé, le bras descendrait donc seul. Pour amortir le bras pendant les déplacements, utilisez plutôt la suspension de confort." },
  { s: 'dash', r: 'dash', q: "Au contact, tous les voyants s'allument quelques secondes. Pourquoi ?", a: ["C'est le test des voyants", 'La machine a plusieurs défauts', 'La batterie est trop faible', 'Le préchauffage est en marche'], c: 0, e: "Si un voyant reste éteint pendant le test, son ampoule ou son capteur est défectueux. Ce voyant resterait donc éteint en cas de problème : avisez le mécanicien." },
  { s: 'dash', r: 'dash', q: 'Quand verrouiller les commandes hydrauliques ?', a: ['Pour rouler sur la route et avant de quitter le siège', 'Pendant le chargement au tas, pour plus de force', 'Pendant le nivellement, pour garder le godet à plat', 'Seulement pendant le remorquage de la machine'], c: 0, e: 'Quand les commandes sont verrouillées, un geste involontaire reste sans effet sur le bras et le godet.' },
  { s: 'dash', r: 'dash', q: "Le voyant de pression de freinage s'allume. Que faites-vous ?", a: ["J'arrête en lieu sûr et je serre le frein de stationnement", "Je roule lentement jusqu'au garage, puis j'avise", 'Je pompe la pédale de frein et je continue le travail', 'Je freine avec le godet au sol et je continue le travail'], c: 0, e: 'Les freins peuvent cesser de fonctionner. Arrêtez-vous tant que les freins répondent, puis gardez la machine arrêtée.' },
  { s: 'dash', r: 'dash', q: "Le voyant de direction de secours s'allume en déplacement. Que faites-vous ?", a: ["J'arrête la machine en lieu sûr, sans attendre", "Je continue : la pompe de secours suffit", "Je finis le voyage, puis j'avise le mécanicien", 'Je tourne plus lentement et je continue'], c: 0, e: 'La pompe de secours fonctionne seulement pendant un temps court. Ensuite, la direction devient très dure : arrêtez donc la machine en lieu sûr.' },
  // ---- Étape 2 : le chargeur
  { s: 'discover', r: 'discover', q: 'Quelle pièce relie le châssis avant au châssis arrière ?', a: ["L'articulation centrale", "L'essieu arrière oscillant", 'La timonerie en Z', "L'attache rapide"], c: 0, e: "Le chargeur tourne en pliant à l'articulation centrale. L'essieu oscillant, lui, est sous le châssis arrière." },
  { s: 'discover', r: 'discover', q: 'Quelle pièce fait pivoter le godet ?', a: ['Le vérin de cavage', 'Les vérins de levage', 'Les vérins de direction', "L'attache rapide"], c: 0, e: 'Le vérin de cavage, par la timonerie en Z, cave ou déverse le godet. Les vérins de levage montent et descendent le bras.' },
  { s: 'discover', r: 'discover', q: "Quelle pièce empêche l'articulation de bouger pendant l'entretien ?", a: ["La barre de verrouillage de l'articulation", 'Le frein de stationnement serré', 'Le verrouillage des commandes hydrauliques', 'Les cales placées sous les roues'], c: 0, e: "La barre rouge relie les deux châssis. Le verrouillage des commandes bloque le bras et le godet, pas la direction. Retirez la barre avant de conduire." },
  { s: 'discover', r: 'discover', q: 'À quoi sert le contrepoids ?', a: ["Équilibrer le godet chargé devant l'essieu avant", "Protéger le moteur et le radiateur contre les chocs arrière", "Augmenter l'adhérence des roues avant", 'Baisser le centre de gravité de la cabine'], c: 0, e: "Le contrepoids équilibre la charge de l'autre côté de l'essieu avant. Gardez-le en place et ajoutez du poids seulement avec l'accord du fabricant. Un poids ajouté charge davantage les essieux et les freins." },
  { s: 'discover', r: 'discover', q: "Pourquoi l'essieu arrière oscille-t-il ?", a: ['Pour garder les quatre roues au sol sur un sol inégal', 'Pour empêcher le renversement dans une pente', 'Pour réduire le rayon de braquage du chargeur', 'Pour amortir les chocs du godet chargé'], c: 0, e: "L'oscillation garde les quatre roues au sol pour l'adhérence. Sur le côté, elle retient peu la machine : en travers d'une pente, la marge est donc plus petite." },
  { s: 'discover', r: 'discover', q: 'Une jante est fissurée, pneu monté. Un collègue veut la souder. Que faites-vous ?', a: ["Je lui demande d'arrêter : le pneu peut exploser", 'Je le laisse souder, pneu dégonflé à moitié', 'Je le laisse souder avec un écran facial', 'Je le laisse souder si le pneu est froid'], c: 0, e: 'La chaleur augmente la pression et peut enflammer les gaz dans le pneu, qui peut alors exploser. Faites démonter le pneu par une personne formée.' },
  { s: 'discover', r: 'discover', q: "Pendant le gonflage d'un pneu, où devez-vous vous tenir ?", a: ['À côté de la bande de roulement', 'Devant la jante, près du manomètre', 'Accroupi près de la valve', 'Devant le flanc du pneu, à 1 m'], c: 0, e: "Si la jante ou le pneu cède, les pièces partent vers l'extérieur, devant le flanc. Faites le gonflage dans une cage et restez à côté de la bande de roulement." },
];
// questions des fiches regroupées : r = thème ; ro = fiche d'origine (le test de classement en garde une ou deux par fiche)
QUIZ.forEach((q) => { if (q.r && q.r.startsWith('theory:')) { const o = q.r.slice(7); q.ro = q.r; q.r = 'theory:' + (THEME_OF[o] || o); } });

// phrase d'essai du choix de la voix (Réglages, bouton Écouter)
export const VOICE_ESSAI = 'Bienvenue dans cette formation sur l\'utilisation sécuritaire du chargeur sur roues.';
export const QUIZ_INVITE = 'Vous avez vu toutes les vignettes de la section. Faites maintenant le quiz pour vérifier ce que vous avez retenu.';

// ------------------------------------------------------------------ Étape 6 : règles d'or
// dans l'ordre de la journée de travail (demande 265) : vérification, montée, démarrage, travail, stationnement
// art : illustration déjà vue (illustrations.js)
export const GOLDEN_RULES = [
  { r: 'Faites la vérification journalière avant chaque quart', art: 'manuel' },
  { r: "Montez et descendez face à la machine, avec trois points d'appui", art: 'troisPoints' },
  { r: 'Bouclez la ceinture avant de démarrer', art: 'ceinture' },
  { r: "Gardez les piétons hors du rayon d'action", art: 'angleMort' },
  { r: "Moteur en marche, restez hors de l'articulation centrale", art: 'articulation' },
  { r: 'Roulez avec le godet bas', art: 'transport' },
  { r: 'En pente, roulez en ligne droite, le côté lourd du côté du haut', art: 'pente' },
  { r: "Respectez la charge nominale de l'outil", art: 'stabBascule' },
  { r: 'Restez à 3 m ou plus des lignes électriques, et plus loin si la tension dépasse 125 000 volts', art: 'ligne' },
  { r: 'Au stationnement : godet au sol, frein serré, commandes verrouillées, clé retirée', art: 'stationnement' },
].map((g, i) => ({ ...g, v: `Règle ${i + 1}. ${g.r}.` }));

export const READY = [
  { s: "Je reconnais les risques du chargeur et j'applique les règles de prévention.", tab: 'theory' },
  { s: "J'explique la charge de basculement et la charge nominale.", tab: 'theory' },
  { s: 'Je connais les méthodes de travail avec le godet, les fourches et le bras.', tab: 'theory' },
  { s: "Je nomme les pièces clés du chargeur et j'explique leur rôle.", tab: 'discover' },
  { s: "Je sais quoi faire quand un voyant rouge ou jaune s'allume.", tab: 'discover' },
  { s: 'Je fais la vérification journalière au complet.', tab: 'drive' },
  { s: 'Je transporte la charge avec le godet bas et je vide le godet au-dessus de la benne.', tab: 'drive' },
];

export const NEXT_PATH = [
  { t: 'Vérification journalière', d: "Vous faites l'inspection avant usage au début de chaque activité du simulateur, puis sur un vrai chargeur." },
  { t: 'Simulateur', d: 'Au simulateur, vous pratiquez le cycle de chargement, du tas au camion.' },
  { t: 'Pratique supervisée', d: 'Vous conduisez un vrai chargeur avec votre formateur, dans une zone dégagée.' },
  { t: 'Évaluation', d: "Le formateur évalue l'inspection, les manœuvres et le stationnement." },
  { t: "Autorisation de l'employeur", d: "L'employeur vous autorise à conduire les machines de son milieu." },
  { t: 'Mise à jour', d: "Vous suivez une formation de rappel selon la politique de l'employeur, et quand la machine change." },
];

// ------------------------------------------------------------------ Vérification journalière (inspection avant usage)
// Faite dans le simulateur, avant la conduite (pages : Pourquoi inspecter ?, Tour visuel, Essais au poste, Résultat).
// 10 points (demande 186 : 16 points regroupés là où ils se vérifient au même endroit, sans en perdre aucun).
// ok : le point est conforme ; bad : les défectuosités qui peuvent y être cachées (une seule à la fois) ;
// art : un dessin par défectuosité (src/inspection-art.js), le même dessin conforme quand le point est conforme ;
// cat : page de l'inspection (tour : tour visuel, moteur arrêté ; poste : essais au poste, moteur en marche).
export const INSPECTION_CATS = [
  { k: 'tour', t: 'Tour visuel', lead: 'Faites le tour du chargeur, moteur arrêté, godet au sol.' },
  { k: 'poste', t: 'Essais au poste', lead: 'Assoyez-vous au poste de conduite et bouclez la ceinture. Ensuite, moteur en marche, vérifiez les instruments et les commandes.' },
];
export const INSPECTION = [
  { k: 'fuites', cat: 'tour', t: 'Fuites, vérins et flexibles', art: ['tour', 'hydro'],
    ok: "Le dessous et les abords de la machine sont dégagés, sans trace d'huile. Les vérins sont sans fuite, et les flexibles sont sans usure ni pli.",
    bad: ["Une flaque d'huile fraîche est sous le châssis avant.", "Un flexible du vérin de cavage est usé jusqu'à la tresse d'acier."] },
  { k: 'moteur', cat: 'tour', t: 'Niveaux, radiateur et filtre à air', art: ['niveaux', 'radiateur'],
    ok: "L'huile moteur, le liquide de refroidissement et l'huile hydraulique sont au bon niveau. Le radiateur est propre, et l'indicateur du filtre à air est au vert.",
    bad: ["Le niveau d'huile hydraulique est sous le repère minimal.", 'Le radiateur est bouché par de la paille et de la poussière.'] },
  { k: 'pneus', cat: 'tour', t: 'Pneus et roues', art: ['pneus'],
    ok: 'La pression est correcte, les pneus sont sans coupure et tous les écrous sont en place. Les jantes sont sans fissure ni soudure.',
    bad: ['Un pneu avant a une coupure profonde sur le flanc.'] },
  { k: 'godet', cat: 'tour', t: 'Godet et attache rapide', art: ['godet', 'attache'],
    ok: 'La lame est boulonnée, et les dents et leurs goupilles sont en place. Les deux axes de verrouillage de l\'attache rapide sont sortis et engagés.',
    bad: ['Une dent manque et sa goupille est absente.', "Un axe de verrouillage n'est pas engagé dans l'outil."] },
  { k: 'articulation', cat: 'tour', t: 'Articulation et barre de verrouillage', art: ['articulation'],
    ok: 'Les axes sont graissés et la barre de verrouillage est rangée.',
    bad: ['La barre de verrouillage reste installée entre les châssis.'] },
  { k: 'acces', cat: 'tour', t: 'Marches, vitres et rétroviseurs', art: ['acces', 'cabine'],
    ok: 'Les marches sont propres et les mains courantes sont solides. Les vitres sont propres et les rétroviseurs sont réglés.',
    bad: ['Une marche est couverte de glace et de boue.', 'Le rétroviseur gauche est cassé.'] },
  { k: 'ceinture', cat: 'poste', t: 'Ceinture de sécurité', art: ['ceinture'],
    ok: 'La ceinture se boucle et se rétracte bien.',
    bad: ['La sangle de la ceinture est coupée.'] },
  { k: 'voyants', cat: 'poste', t: 'Voyants, klaxon, feux et alarme de recul', art: ['voyants', 'feux', 'recul'],
    ok: "Au contact, tous les voyants s'allument, puis ils s'éteignent quand le moteur tourne. Le klaxon, les phares et le gyrophare fonctionnent. L'alarme sonne en marche arrière.",
    bad: ['Le voyant de pression de freinage reste allumé, moteur en marche.', "Le gyrophare ne s'allume pas.", "L'alarme reste muette en marche arrière."] },
  { k: 'freins', cat: 'poste', t: 'Freins et direction', art: ['freins'],
    ok: 'Les freins de service et de stationnement retiennent la machine. La direction répond.',
    bad: ['La machine avance lentement alors que le frein de stationnement est serré.'] },
  { k: 'commandes', cat: 'poste', t: 'Bras et godet', art: ['commandes'],
    ok: 'Le bras et le godet bougent sans à-coup. Le verrouillage des commandes fonctionne.',
    bad: ['Le godet levé descend seul alors que le levier est au neutre.'] },
];

// ------------------------------------------------------------------ Pratique : conduite libre (simulateur)
// commandes : [clavier, manette (disposition Xbox standard), action]
export const DRIVE_KEYS = [
  ['W ou ↑', 'Gâchette droite (RT)', 'Accélérateur'],
  ['S, ↓ ou Espace', 'Gâchette gauche (LT)', 'Frein de service (progressif)'],
  ['A, D ou ←, →', 'Manche gauche', 'Direction : articulation vers la gauche ou vers la droite'],
  ['E · X · Q', "Bouton supérieur droit (RB) : un cran vers l'avant · bouton supérieur gauche (LB) : un cran vers l'arrière", 'Sélecteur de marche : marche avant · point mort · marche arrière'],
  ['1 · 2', 'Pavé directionnel ↓ · ↑', 'Rapport 1 (7 km/h au plus, 6 km/h au niveau Initiation) · rapport 2 (13 km/h au plus, niveau Normal)'],
  ['R · F', 'Manche droit : tirer · pousser', 'Lever · abaisser le bras'],
  ['T · G', 'Manche droit : à gauche · à droite', 'Caver · déverser le godet'],
  ['P', 'Bouton gauche (X)', 'Frein de stationnement'],
  ['B', 'Bouton droit (B)', 'Ceinture'],
  ['H', 'Bouton du bas (A)', 'Klaxon'],
  ['C', 'Bouton du haut (Y)', 'Vue : cinéma, arrière, cabine, godet, dessus'],
  ['J · L, glisser la souris, molette', 'Pavé directionnel ← →', 'Tourner la caméra autour du chargeur · zoom. Sans geste, la caméra revient seule après 4 s.'],
  ['Tabulation', 'Bouton Affichage ⧉', 'Aide-mémoire des commandes'],
  ['Échap', 'Bouton Menu ☰', 'Pause : reprendre, recommencer, changer de niveau, quitter'],
  ['M', '—', 'Couper ou remettre le son (klaxon, alarme de recul, moteur), comme le bouton Son'],
];
// commandes à l'écran (tactile) : [commande, action]
export const DRIVE_TOUCH = [
  ['◀ ▶ (pouce gauche)', "Ces boutons plient le chargeur vers la gauche ou vers la droite. Maintenez le bouton enfoncé."],
  ['Console (en bas, au centre)', 'Voyants ronds : ceinture et frein de stationnement (touchez pour les changer), vitesse, marche, rapport, articulation'],
  ['AR · N · AV', 'Sélecteur de marche, dans la console : marche arrière, point mort, marche avant'],
  ['P', 'Frein de stationnement, dans la console'],
  ['Prêt à rouler', 'Ce bouton boucle la ceinture, desserre le frein de stationnement et choisit la marche avant (niveau Initiation).'],
  ['Frein · Accél. (pouce droit)', "Ces boutons commandent le frein de service et l'accélérateur. En marche avant ou arrière, le chargeur avance lentement même sans accélérateur."],
  ['Manche du godet (pouce droit)', 'Tirez le manche vers vous pour lever et poussez-le pour abaisser. Poussez-le à gauche pour caver et à droite pour déverser.'],
  ['Caméra', 'Vue : cinéma, arrière, cabine, godet, dessus'],
  ['Glisser un doigt sur la vue · pincer', 'Tourner la caméra autour du chargeur · zoom'],
  ['Pause', 'Reprendre, aide-mémoire, recommencer, changer de niveau, quitter'],
  ['Son', 'Couper ou remettre le son (klaxon, alarme de recul, moteur)'],
];
// missions courtes de la conduite libre (dans l'ordre)
export const DRIVE_MISSIONS = [
  { id: 'ready', t: 'Prêt à rouler', d: 'Bouclez la ceinture {B}. Desserrez le frein de stationnement {P}. Choisissez la marche avant {E}.', ok: 'Prêt à rouler.' },
  { id: 'fill', t: 'Remplir le godet', d: 'Entrez dans le tas {W}, godet à plat au sol {F}, puis cavez le godet en poussant {T}.', ok: 'Le godet est rempli.' },
  { id: 'truck', t: 'Charger le camion', d: 'Reculez {Q}. Près du camion, levez le godet {R}, avancez {E} jusqu\'à la ligne jaune, puis déversez dans la benne {G}.', ok: 'Le premier godet est dans la benne.' },
  { id: 'five', t: 'Charger 5 t', d: 'Continuez les cycles entre le tas et le camion. Pendant le transport, gardez le godet bas {F}.', ok: '5 t sont dans le camion.' },
  { id: 'full', t: 'Remplir la benne', d: 'Remplissez la benne, soit environ 15 t. Le camion part ensuite, et un camion vide prend sa place.', ok: 'La benne est pleine : les 5 missions sont faites.' },
];


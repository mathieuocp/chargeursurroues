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
    lead: 'Objectif : reconnaître les risques liés au chargeur sur roues et appliquer les règles de prévention.',
    voice: "Étape 1 : la sécurité. Objectif : reconnaître les risques liés au chargeur sur roues, et appliquer les règles de prévention. Chaque vignette présente un risque, puis les règles. Regardez l'image : elle montre la situation." },
  { tab: 'discover', n: 2, title: 'Le chargeur', icon: 'chargeur', goal: 'Connaître ses pièces', min: 30,
    lead: 'Objectif : nommer les pièces essentielles du chargeur sur roues et savoir à quoi elles servent.',
    voice: "Étape 2 : le chargeur. Objectif : nommer les pièces du chargeur sur roues, et savoir à quoi elles servent. Choisissez une pièce dans la liste : elle s'allume sur le chargeur. Les boutons sous la vue font bouger le bras, le godet et l'articulation." },
  { tab: 'tech', n: 3, title: 'Techniques de travail', icon: 'godet', goal: 'Travailler avec méthode', min: 45,
    lead: 'Objectif : appliquer les méthodes de travail sécuritaires avec le godet, les fourches et le bras de manutention.',
    voice: "Étape 3 : les techniques de travail. Objectif : appliquer les méthodes de travail sécuritaires avec le godet, les fourches et le bras de manutention. Chaque vignette présente une tâche courante et la bonne méthode." },
  { tab: 'stab', n: 4, title: 'Stabilité et charge', icon: 'balance', goal: 'Respecter la charge nominale', min: 30,
    lead: 'Objectif : expliquer la charge de basculement et la charge nominale, et reconnaître ce qui réduit la stabilité.',
    voice: "Étape 4 : la stabilité et la charge nominale. Objectif : expliquer la charge de basculement et la charge nominale, et reconnaître ce qui réduit la stabilité. Changez les réglages des schémas et observez le résultat." },
  { tab: 'dash', n: 5, title: 'Poste de conduite', icon: 'tableau', goal: 'Lire les voyants et les commandes', min: 30,
    lead: "Objectif : reconnaître les voyants, les interrupteurs et les commandes du poste de conduite, et savoir quoi faire quand un voyant s'allume.",
    voice: "Étape 5 : le poste de conduite. Objectif : reconnaître les voyants, les interrupteurs et les commandes, et savoir quoi faire quand un voyant s'allume. Touchez un symbole pour lire sa fonction." },
  { tab: 'synth', n: 6, title: 'Révision', icon: 'synthese', goal: 'Réviser et se préparer', min: 25,
    lead: "Objectif : réviser toute la matière et retenir les règles d'or avant la pratique. Seuil de réussite : 80 %.",
    voice: "Étape 6 : la révision. Faites le quiz de révision. Ensuite, relisez les dix règles d'or. Vérifiez si vous êtes prêt, et voyez la suite : la pratique sur un vrai chargeur, avec votre formateur." },
  { tab: 'ex', n: 7, title: 'Vérification journalière', icon: 'inspection', practice: true, goal: 'Inspecter avant le quart', min: 15,
    lead: 'Objectif : faire le tour du chargeur avant le quart de travail et reconnaître une défectuosité.',
    voice: "La vérification journalière. Avant chaque quart de travail, faites le tour du chargeur. Pour chaque point, lisez le constat et décidez s'il est conforme ou défectueux. Un chargeur défectueux ne doit pas être utilisé." },
  { tab: 'drive', n: 8, title: 'Conduite libre', icon: 'conduite', practice: true, goal: 'Pratiquer le cycle de chargement', min: 30,
    lead: 'Objectif : pratiquer au simulateur le cycle de travail : remplir le godet au tas, le transporter bas, le vider dans le camion.',
    voice: "La conduite libre. Dans la cour, remplissez le godet au tas de gravier. Transportez la charge avec le godet bas. Videz le godet dans la benne du camion ou dans l'aire de dépôt. Le tableau Équilibre montre la stabilité du chargeur. Le simulateur ne remplace pas la pratique sur un vrai chargeur, avec votre formateur." },
];

// Niveaux d'expérience (choix à l'accueil). Le contenu est le même pour tous : seuls le chemin et
// l'ordre changent.
export const LEVELS = [
  { id: 'decouvre', t: 'Je découvre', d: "Je n'ai jamais conduit de chargeur sur roues.", student: true,
    path: "Faites les étapes dans l'ordre. Chaque étape s'ouvre quand la précédente est terminée.",
    start: "Commencer l'étape 1" },
  { id: 'connais', t: 'Je connais déjà', d: "J'ai déjà conduit un chargeur ou une autre machine lourde.", student: true,
    path: "Chaque étape commence par son quiz. Si vous manquez des questions, consultez les vignettes de l'étape, puis refaites le quiz.",
    start: "Faire le quiz de l'étape 1" },
  { id: 'experimente', t: 'Je suis expérimenté', d: 'Je conduis un chargeur depuis plusieurs années.', student: false,
    path: "Faites d'abord le quiz de révision sur toute la matière. Ensuite, revoyez les étapes où vous avez fait des erreurs.",
    start: 'Faire le quiz de révision' },
  { id: 'enseignant', t: 'Je suis formateur', d: "J'anime la formation en classe.", student: false,
    path: "Toutes les étapes sont ouvertes. Les outils de l'animateur sont dans le menu ⚙.",
    start: "Ouvrir l'étape 1" },
];
export const levelOf = (id) => LEVELS.find((l) => l.id === id) || null;
export const THEORY_STEPS = 6;
export const stepOf = (tab) => STEPS.find((s) => s.tab === tab);

export const WELCOME_VOICE = "Bienvenue dans la formation sur la conduite sécuritaire du chargeur sur roues. Le chargeur est lourd, articulé, et son godet peut lever plusieurs tonnes. La formation présente les règles de sécurité, les pièces du chargeur, les techniques de travail, la stabilité, le poste de conduite et la vérification journalière. Elle vous prépare à la pratique sur un vrai chargeur, avec votre formateur.";

// ------------------------------------------------------------------ Étape 1 : fiches de sécurité
// t : titre ; w : mot de la vignette ; ill : illustration (illustrations.js) ; d : le risque ;
// p : les règles ; img : légende de l'image.
export const THEORY = [
  {
    t: "Formation et manuel de l'opérateur", w: 'Formation', ill: 'manuel',
    d: "Un opérateur qui ne connaît pas la machine fait des **erreurs de commande**. Chaque modèle a ses commandes et ses limites.",
    p: [
      "L'employeur doit vous **former** et vous **superviser** avant de vous confier le chargeur (LSST, art. 51).",
      "Lisez le **manuel de l'opérateur** du modèle que vous conduisez. Il doit rester dans la cabine.",
      "Avant le travail, essayez **toutes les commandes** dans un endroit dégagé.",
      "Suivez aussi les **règles de votre employeur** et du chantier. Vous devez protéger votre santé et celle des autres (LSST, art. 49).",
    ],
    img: "Le manuel de l'opérateur reste dans la cabine. Il donne les commandes, les limites et l'entretien du modèle.",
  },
  {
    t: 'Messages de sécurité', w: 'Symboles', ill: 'symboles',
    d: "Les autocollants de la machine montrent les **dangers** à des endroits précis : articulation, ventilateur, pièces chaudes, système sous pression.",
    p: [
      "**DANGER** (rouge) : danger qui cause la mort ou une blessure grave si vous ne l'évitez pas.",
      "**AVERTISSEMENT** (orange) : danger qui **peut** causer la mort ou une blessure grave.",
      "**ATTENTION** (jaune) : danger qui peut causer une blessure mineure, ou un dommage à la machine.",
      "Gardez les autocollants **propres et lisibles**. Remplacez un autocollant abîmé ou manquant.",
    ],
    img: "Les trois mots-indicateurs, du plus grave au moins grave : DANGER, AVERTISSEMENT, ATTENTION.",
  },
  {
    t: 'Équipements de protection', w: 'ÉPI', ill: 'epi',
    d: "Hors de la cabine, l'opérateur est un **piéton** sur le chantier. Il peut tomber, recevoir un objet ou être heurté par un véhicule.",
    p: [
      "Portez les **équipements de protection** exigés sur le site : casque, bottes de sécurité, vêtement haute visibilité.",
      "Selon la tâche, ajoutez des **lunettes**, des **gants** et des **protecteurs auditifs**.",
      "Ne portez pas de vêtements amples ni de bijoux : ils peuvent s'accrocher aux commandes ou aux poignées.",
    ],
    img: "Équipement de base sur un chantier : casque, vêtement haute visibilité, bottes de sécurité. Ajoutez lunettes, gants et protecteurs auditifs selon la tâche.",
  },
  {
    t: 'Monter et descendre de la cabine', w: '3 points', ill: 'troisPoints',
    d: "Les **chutes** en montant ou en descendant de la machine sont fréquentes. Un saut de la dernière marche peut blesser une cheville ou un genou.",
    p: [
      "Gardez **3 points d'appui** : 2 mains et 1 pied, ou 2 pieds et 1 main.",
      "**Faites face** à la machine. Utilisez les **marches** et les **mains courantes**.",
      "**Ne sautez jamais.** Ne tenez pas d'objet dans les mains : passez-le avant de monter.",
      "Gardez les marches **propres** : enlevez la boue, la glace et l'huile.",
      "Ne vous tenez jamais au volant ni à un levier de commande pour monter.",
    ],
    img: "Trois points d'appui, le corps face à la machine. La main ne tient jamais le volant ni un levier.",
  },
  {
    t: 'Démarrage et ceinture', w: 'Ceinture', ill: 'ceinture',
    d: "Un chargeur démarré hors du poste de conduite peut **avancer** et écraser une personne.",
    p: [
      "Démarrez le moteur **seulement assis** dans le siège de l'opérateur.",
      "Bouclez la **ceinture de sécurité** avant de démarrer. Gardez-la bouclée pendant tout le travail.",
      "Avant de démarrer, vérifiez que **personne** n'est près de la machine. **Klaxonnez.**",
      "Vérifiez que le **frein de stationnement** est serré et que le sélecteur de marche est au **neutre**.",
      "Par temps froid, laissez le moteur et l'huile hydraulique **se réchauffer** avant un travail lourd.",
    ],
    img: "Ceinture bouclée, sélecteur de marche au neutre, frein de stationnement serré : la machine est prête à démarrer.",
  },
  {
    t: 'Cabine ROPS et FOPS', w: 'Renversement', ill: 'rops',
    d: "Si le chargeur se renverse, l'opérateur qui **saute** de la cabine peut être **écrasé** par la machine.",
    p: [
      "La cabine **ROPS** protège l'opérateur si la machine se renverse (ISO 3471).",
      "La cabine **FOPS** protège l'opérateur contre la chute d'objets (ISO 3449).",
      "La cabine vous protège seulement si vous **bouclez la ceinture**.",
      "Si la machine se renverse : **ne sautez pas**. Tenez fermement le volant et penchez-vous à l'opposé du point de chute.",
      "Ne percez pas, ne soudez pas et ne modifiez pas la cabine : elle perd sa résistance.",
    ],
    img: "La cabine ROPS garde un espace de survie autour du siège. La ceinture garde l'opérateur dans cet espace.",
  },
  {
    t: 'Piétons et angles morts', w: 'Piétons', ill: 'angleMort',
    d: "Le godet, la cabine et le capot cachent de **grandes zones** autour du chargeur. En marche arrière, l'opérateur voit mal un piéton.",
    p: [
      "Gardez les **piétons** hors du rayon d'action. Si une personne entre dans la zone, **arrêtez**.",
      "Avant de reculer, regardez **derrière vous** et dans les **rétroviseurs**. Vérifiez l'**avertisseur de recul**.",
      "Si vous ne voyez pas bien, utilisez un **signaleur**. Gardez le contact visuel avec lui.",
      "Gardez les vitres, les rétroviseurs et la caméra **propres**.",
      "Ne transportez **jamais de passager**. Ne levez jamais une personne dans le godet.",
    ],
    img: "Vue de dessus : zones que l'opérateur ne voit pas (en rouge) autour du chargeur. Le recul est la manœuvre la plus risquée.",
  },
  {
    t: 'Articulation centrale', w: 'Articulation', ill: 'articulation',
    d: "Quand le chargeur tourne, les deux châssis se rapprochent. Une personne dans l'**articulation centrale** est **écrasée**.",
    p: [
      "Ne vous tenez **jamais** entre les châssis avant et arrière quand le moteur tourne.",
      "Pour l'entretien, le remorquage ou le transport, installez la **barre de verrouillage de l'articulation**.",
      "Avant de déplacer la machine, **retirez** la barre et rangez-la. Sinon, vous ne pouvez pas tourner.",
    ],
    img: "Vue de dessus : en virage, l'espace entre les châssis se ferme. La barre de verrouillage empêche ce mouvement pendant l'entretien.",
  },
  {
    t: 'Lignes électriques et terrain', w: 'Électricité', ill: 'ligne',
    d: "Un godet levé près d'une **ligne électrique** peut créer un arc. Le courant passe dans la machine et dans le sol autour.",
    p: [
      "Respectez la **distance d'approche minimale** : **3 m** pour une tension de moins de 125 000 V (Code de sécurité pour les travaux de construction, art. 5.2.1).",
      "Cette distance est de **5 m** jusqu'à 250 000 V, de **8 m** jusqu'à 550 000 V et de **12 m** au-dessus de 550 000 V.",
      "Avant de creuser, faites localiser les **conduites souterraines** (Info-Excavation).",
      "Restez loin du **bord d'une excavation** et des sols mous : le sol peut s'affaisser sous le poids du chargeur.",
      "Si la machine touche une ligne : **restez dans la cabine** et éloignez les personnes. Sortez seulement en cas de feu, en sautant pieds joints, sans toucher la machine et le sol en même temps.",
    ],
    img: "Le godet levé reste à plus de 3 m d'une ligne de moins de 125 000 V. Le bord de l'excavation est à éviter.",
  },
  {
    t: 'Pentes et renversement', w: 'Pentes', ill: 'pente',
    d: "En **travers d'une pente** ou avec le godet levé, le chargeur peut **se renverser** sur le côté.",
    p: [
      "Montez et descendez les pentes **en ligne droite**. Ne roulez pas en travers d'une pente.",
      "Avec un godet chargé, gardez le **godet du côté du haut** de la pente : montez en **marche avant**, descendez en **marche arrière**.",
      "Gardez le godet **bas** pendant les déplacements. Ne tournez pas dans une pente.",
      "En descente, ne mettez **jamais** le sélecteur au **neutre** : vous perdez le frein moteur.",
      "Adaptez la **vitesse** au terrain. Ralentissez avant de tourner.",
    ],
    img: "Chargé, le godet reste du côté du haut de la pente : montée en marche avant, descente en marche arrière.",
  },
  {
    t: 'Hydraulique, chaleur et incendie', w: 'Hydraulique', ill: 'hydraulique',
    d: "Un jet d'huile sous pression peut **percer la peau**. Les pièces du moteur sont **assez chaudes** pour enflammer l'huile, le carburant ou les débris.",
    p: [
      "Ne cherchez **jamais une fuite avec la main**. Utilisez un **carton** ou une planche.",
      "Si de l'huile entre sous la peau, allez **immédiatement** à l'urgence.",
      "Avant de travailler sur l'hydraulique, abaissez le godet au sol et **relâchez la pression** selon le manuel.",
      "Faites le plein **moteur arrêté**. Ne fumez pas. Gardez un **extincteur** dans la machine.",
      "Enlevez les **débris** (paille, papier, huile) autour du moteur et de l'échappement.",
    ],
    img: "Pour chercher une fuite, passez un carton près des raccords. La main reste loin du jet.",
  },
  {
    t: 'Stationnement et arrêt', w: 'Stationnement', ill: 'stationnement',
    d: "Un chargeur laissé en marche ou le godet levé peut **bouger** ou **descendre** quand une personne est proche.",
    p: [
      "Stationnez sur un sol **plat et ferme**, loin de la circulation.",
      "**Déposez le godet à plat au sol.** Mettez le sélecteur au **neutre**.",
      "Serrez le **frein de stationnement**. Laissez tourner le moteur au ralenti quelques minutes, puis arrêtez-le.",
      "Retirez la **clé**. Descendez avec 3 points d'appui.",
      "Ne quittez **jamais** la cabine si le moteur tourne et si le sélecteur est en **marche avant** ou en **marche arrière**.",
    ],
    img: "Godet à plat au sol, frein serré, moteur arrêté, clé retirée : la machine ne peut pas bouger.",
  },
  {
    t: 'Entretien, graissage et cadenassage', w: 'Entretien', ill: 'entretien',
    d: "Un godet qui descend ou une machine qui démarre pendant l'entretien **écrase** le travailleur.",
    p: [
      "Avant l'entretien, appliquez la procédure de **cadenassage** de l'employeur (RSST, art. 188.1 à 188.13).",
      "**Déposez le godet au sol.** Ne travaillez jamais sous un godet levé et non bloqué.",
      "Installez la **barre de verrouillage de l'articulation**.",
      "Graissez les articulations selon le **manuel**. Pompez jusqu'à ce que la **graisse propre** sorte : la vieille graisse sale est poussée dehors.",
      "Ne modifiez pas la machine sans l'accord du **fabricant** : la stabilité peut changer.",
    ],
    img: "Godet au sol, barre d'articulation en place, clé retirée et cadenas posé : la machine est sécuritaire pour l'entretien.",
  },
];

// ------------------------------------------------------------------ Étape 3 : techniques de travail
export const TECH = [
  {
    t: 'Position de transport', w: 'Transport', ill: 'transport',
    d: "Un godet levé **cache la route** et monte le **centre de gravité**. Le chargeur devient moins stable.",
    p: [
      "Pendant les déplacements, gardez le godet **bas** : juste assez haut pour franchir les obstacles (environ **40 cm**).",
      "**Cavez** le godet (roulez-le vers l'arrière) pour garder le matériau.",
      "Roulez à une vitesse adaptée au terrain. Ralentissez avant les virages.",
      "Si la charge cache la vue, roulez en **marche arrière** ou utilisez un signaleur.",
    ],
    img: "Godet bas et cavé : bonne visibilité, centre de gravité bas, matériau retenu dans le godet.",
  },
  {
    t: 'Chargement au tas', w: 'Au tas', ill: 'tas',
    d: "Si les roues **patinent**, les pneus s'usent vite et la machine perd le contrôle. Un godet mal rempli double les voyages.",
    p: [
      "Approchez le tas **en ligne droite**, le godet **à plat** et proche du sol.",
      "Entrez dans le tas à vitesse réduite. Quand la machine ralentit, **levez** le bras un peu.",
      "**Cavez** le godet par petits coups pour le remplir. Ne faites pas patiner les roues.",
      "Reculez en ligne droite, le godet cavé, puis abaissez-le en position de transport.",
    ],
    img: "Le godet entre à plat dans le tas. Le bras monte et le godet se cave pendant que la machine avance lentement.",
  },
  {
    t: 'Creusage et nivellement', w: 'Nivellement', ill: 'nivellement',
    d: "Un godet trop incliné **pique dans le sol** et arrête la machine d'un coup. Le choc fatigue la machine et l'opérateur.",
    p: [
      "Pour **creuser**, inclinez légèrement le godet vers l'avant. Avancez lentement.",
      "Gardez une coupe **à niveau** : levez ou abaissez le bras par petits mouvements.",
      "Pour **niveler**, reculez avec le godet **à plat** sur le sol (position de flottement si la machine en a une).",
      "N'utilisez pas le godet pour **frapper** le sol ou un objet.",
    ],
    img: "Pour niveler, le godet repose à plat. La machine recule et le bord du godet lisse le sol.",
  },
  {
    t: "Chargement d'un camion", w: 'Camion', ill: 'camion',
    d: "Un godet qui passe au-dessus de la **cabine du camion** peut échapper du matériau sur le chauffeur.",
    p: [
      "Placez le camion **de côté**. Faites un cycle en **V** : reculez du tas, tournez, puis avancez vers le camion.",
      "Ne passez **jamais** le godet au-dessus de la cabine du camion ni au-dessus d'une personne.",
      "Le chauffeur reste **dans sa cabine** ou hors de la zone de chargement.",
      "Levez le godet **avant** d'arriver au camion. Videz au **centre** de la benne, lentement.",
      "Reculez avant d'abaisser le godet.",
    ],
    img: "Cycle en V vu de dessus : le chargeur va du tas au camion en deux lignes courtes. Le godet ne passe pas au-dessus de la cabine du camion.",
  },
  {
    t: 'Front de taille et surplomb', w: 'Surplomb', ill: 'surplomb',
    d: "Si vous creusez au **pied d'un tas**, le haut forme un **surplomb**. Le matériau peut tomber sur le godet et la cabine.",
    p: [
      "Ne creusez **jamais sous un surplomb**.",
      "Faites tomber le matériau en surplomb **à partir du haut**, avec le godet levé, en restant à distance.",
      "Gardez la hauteur du tas **sous la hauteur** que le godet peut atteindre.",
    ],
    img: "Le tas creusé à la base forme un surplomb au-dessus de la machine. Le matériau peut tomber sur la cabine.",
  },
  {
    t: 'Travail avec des fourches', w: 'Fourches', ill: 'fourches',
    d: "Une charge loin du talon des fourches ou levée haut **réduit la stabilité**. Une fourche usée peut **casser**.",
    p: [
      "Placez la charge **contre le talon** des fourches. Écartez les fourches le plus possible pour la largeur de la charge.",
      "**Inclinez** les fourches vers l'arrière pour rouler. Gardez la charge **basse**.",
      "Respectez la **charge nominale** des fourches indiquée par le fabricant.",
      "Vérifiez les fourches : fissures, talon tordu, lame usée. Une lame usée de **10 %** de son épaisseur est retirée du service.",
      "Ne réparez jamais une fourche par **soudage**.",
    ],
    img: "Charge contre le talon, fourches inclinées vers l'arrière, charge basse : la charge reste stable.",
  },
  {
    t: 'Bras de manutention', w: 'Bras', ill: 'bras',
    d: "Un petit mouvement près de la machine devient un **grand mouvement** au bout du bras. Une charge suspendue **balance**.",
    p: [
      "Utilisez seulement un bras **homologué** par le fabricant, avec sa **table de charge**.",
      "Vérifiez le **verrouillage** de l'outil : pressez-le contre le sol avant le travail.",
      "Utilisez des **élingues** et des crochets avec linguet en bon état.",
      "Déplacez la charge **lentement**, le plus **bas** possible. Guidez-la avec un **câble guide**.",
      "Ne passez **jamais** une charge au-dessus d'une personne. Ne tirez pas une charge de côté.",
      "Si le vent fait balancer la charge, **ne levez pas**.",
    ],
    img: "Bras de manutention : la charge pend loin devant les roues avant. Le câble guide contrôle la rotation à distance.",
  },
  {
    t: 'Signaux du signaleur', w: 'Signaux', ill: 'signaux',
    d: "Si vous comprenez mal un signal, vous faites le **mauvais mouvement**. Le godet peut frapper le signaleur.",
    p: [
      "Une **seule personne** donne les signaux. Elle reste dans votre champ de vision.",
      "Avant le travail, convenez des **signaux** avec le signaleur.",
      "**Toute personne** peut donner le signal d'**arrêt**. Arrêtez immédiatement.",
      "Si vous perdez le signaleur de vue ou si un signal n'est pas clair : **arrêtez**.",
    ],
    img: 'Signaux de bras courants. Touchez un signal pour lire sa description.',
  },
  {
    t: 'Fin de quart et ravitaillement', w: 'Fin de quart', ill: 'plein',
    d: "Un réservoir à moitié vide **condense** de l'eau pendant la nuit. L'eau dans le carburant abîme le système d'injection.",
    p: [
      "Faites le **plein** à la fin du quart, moteur arrêté. Ne fumez pas.",
      "Nettoyez les marches, les vitres et les feux.",
      "Notez les **défectuosités** dans le registre et avisez votre superviseur.",
      "Stationnez selon la procédure : godet au sol, frein serré, clé retirée.",
    ],
    img: "Plein à la fin du quart : le réservoir plein laisse peu d'air, donc peu d'eau de condensation.",
  },
];

// ------------------------------------------------------------------ Signaux de bras (vignette Signaux)
export const SIGNALS = [
  { id: 'stop', t: 'Arrêt', d: "Bras tendu sur le côté, paume vers le bas. Le bras bouge de l'avant à l'arrière." },
  { id: 'urgence', t: "Arrêt d'urgence", d: "Les deux bras tendus sur les côtés, paumes vers le bas. Les bras bougent de l'avant à l'arrière, vite." },
  { id: 'lever', t: 'Lever le godet', d: 'Avant-bras vertical, index vers le haut. La main fait de petits cercles.' },
  { id: 'baisser', t: 'Abaisser le godet', d: 'Bras vers le bas, index vers le bas. La main fait de petits cercles.' },
  { id: 'avancer', t: 'Avancer vers moi', d: 'Les deux bras devant, paumes vers soi. Les avant-bras se replient vers le corps plusieurs fois.' },
  { id: 'reculer', t: "Reculer, s'éloigner", d: "Les deux bras devant, paumes vers l'extérieur. Les avant-bras poussent vers l'avant plusieurs fois." },
  { id: 'distance', t: 'Distance restante', d: "Les deux mains devant, paumes face à face. L'écart des mains montre la distance qui reste." },
  { id: 'fin', t: 'Fin du travail', d: 'Les deux mains jointes devant la poitrine.' },
];

// ------------------------------------------------------------------ Étape 2 : pièces du chargeur (3D)
// g : groupe ; s : pièce essentielle ; n : nom ; d : à quoi elle sert ; r : règle de sécurité ;
// anim : mouvement montré quand la pièce est choisie (lift, curl, steer).
export const PART_GROUPS = ["Vue d'ensemble", 'Châssis et roues', 'Équipement de travail', 'Cabine et sécurité'];
export const PARTS = [
  { id: 'chargeur', g: 0, s: true, n: 'Chargeur sur roues', d: "Machine articulée qui creuse, ramasse, transporte et charge des matériaux avec un godet. Le modèle présenté pèse environ 18 t.", r: "Le poids et la taille de la machine cachent de grandes zones. Gardez les piétons hors du rayon d'action." },
  { id: 'chassisAv', g: 1, s: true, n: 'Châssis avant', d: "Le châssis avant porte l'essieu avant, le bras de levage, les vérins et le godet.", r: 'Le châssis avant pivote pour tourner. Restez hors de sa trajectoire.', anim: 'steer' },
  { id: 'chassisAr', g: 1, s: false, n: 'Châssis arrière', d: 'Le châssis arrière porte la cabine, le moteur, la transmission, le réservoir et le contrepoids.', r: "Le moteur et l'échappement sont chauds. Enlevez les débris qui peuvent prendre feu." },
  { id: 'articulation', g: 1, s: true, n: 'Articulation centrale', d: "Deux axes verticaux relient le châssis avant au châssis arrière. Le chargeur tourne en pliant au centre, jusqu'à environ 40° de chaque côté.", r: "Zone d'écrasement. Ne vous tenez jamais entre les châssis quand le moteur tourne.", anim: 'steer' },
  { id: 'verinsDir', g: 1, s: true, n: 'Vérins de direction', d: "Deux vérins hydrauliques, un de chaque côté de l'articulation, plient le chargeur quand l'opérateur tourne le volant.", r: "Les vérins bougent dès que quelqu'un tourne le volant, moteur en marche. Installez la barre de verrouillage pour l'entretien.", anim: 'steer' },
  { id: 'barreArt', g: 1, s: true, n: "Barre de verrouillage de l'articulation", d: "La barre rouge relie les deux châssis. Elle empêche l'articulation de bouger.", r: "Installez-la pour l'entretien, le remorquage et le transport. Retirez-la et rangez-la avant de conduire." },
  { id: 'essieuAr', g: 1, s: false, n: 'Essieu arrière oscillant', d: "L'essieu arrière pivote autour d'un axe central. Les 4 roues restent au sol sur un terrain inégal.", r: "L'essieu qui oscille ne protège pas contre le renversement. En travers d'une pente, la machine peut basculer." },
  { id: 'roues', g: 1, s: true, n: 'Roues et pneus', d: 'Quatre grandes roues motrices avec des pneus à crampons. La pression des pneus change la stabilité.', r: "Vérifiez la pression et l'état des pneus chaque jour. Le gonflage se fait dans une cage, par une personne formée." },
  { id: 'contrepoids', g: 1, s: true, n: 'Contrepoids', d: "Masse de fonte à l'arrière. Il équilibre le poids du godet chargé devant l'essieu avant.", r: "Ne retirez jamais le contrepoids. N'ajoutez pas de poids sans l'accord du fabricant." },
  { id: 'capot', g: 1, s: false, n: 'Capot du moteur', d: 'Le capot protège le moteur, le radiateur et le filtre à air. Des portes donnent accès aux points de vérification.', r: 'Arrêtez le moteur avant d\'ouvrir le capot. Le ventilateur peut tourner et les pièces sont chaudes.' },
  { id: 'bras', g: 2, s: true, n: 'Bras de levage', d: 'Le bras de levage relie le châssis avant au godet. Il monte et descend le godet.', r: "Ne passez jamais sous le bras levé. Pour l'entretien, déposez le godet au sol ou bloquez le bras avec le support du fabricant.", anim: 'lift' },
  { id: 'verinLevage', g: 2, s: true, n: 'Vérins de levage', d: 'Deux vérins hydrauliques poussent le bras de levage vers le haut. Le poids du bras le fait descendre.', r: 'Si la pression baisse, le bras descend. Ne vous placez jamais sous un godet levé.', anim: 'lift' },
  { id: 'verinCavage', g: 2, s: true, n: 'Vérin de cavage', d: "Le vérin de cavage fait pivoter le godet : il le cave (vers l'arrière) ou le déverse (vers l'avant).", r: 'Un godet levé et trop cavé peut verser le matériau vers la cabine.', anim: 'curl' },
  { id: 'timonerie', g: 2, s: false, n: 'Timonerie en Z', d: 'Le levier et la biellette transmettent la force du vérin de cavage au godet. Cette timonerie donne une grande force d\'arrachement.', r: "Points d'écrasement entre le levier, la biellette et le godet. Gardez les mains loin pendant les essais.", anim: 'curl' },
  { id: 'attache', g: 2, s: true, n: 'Attache rapide', d: "L'attache rapide permet de changer d'outil : godet, fourches, bras de manutention.", r: "Vérifiez que les axes sont verrouillés. Pressez l'outil contre le sol avant le travail." },
  { id: 'godet', g: 2, s: true, n: 'Godet', d: 'Le godet ramasse, transporte et déverse le matériau. Sa capacité est donnée en mètres cubes.', r: 'Un godet plus gros que prévu dépasse la charge nominale. Utilisez le godet prévu pour le matériau.', anim: 'curl' },
  { id: 'lame', g: 2, s: false, n: "Lame d'usure", d: "La lame boulonnée sous le bord du godet s'use à la place du godet.", r: 'Remplacez la lame usée. Cadenassez la machine et déposez le godet avant le travail.' },
  { id: 'dents', g: 2, s: false, n: 'Dents', d: 'Les dents pénètrent les matériaux durs ou compactés.', r: 'Une dent cassée ou une goupille manquante peut tomber dans le matériau. Vérifiez les dents chaque jour.' },
  { id: 'cabine', g: 3, s: true, n: 'Cabine ROPS et FOPS', d: "La cabine protège l'opérateur contre le renversement (ROPS) et contre la chute d'objets (FOPS). Elle a 2 sorties : la porte et une sortie de secours.", r: 'Bouclez la ceinture. Ne percez pas et ne modifiez pas la cabine.' },
  { id: 'marchepied', g: 3, s: true, n: 'Marches et mains courantes', d: "Les marches et les mains courantes servent à monter et à descendre avec 3 points d'appui.", r: 'Faites face à la machine. Gardez les marches propres. Ne sautez jamais.' },
  { id: 'retros', g: 3, s: true, n: 'Rétroviseurs', d: "Les rétroviseurs montrent les côtés et l'arrière de la machine.", r: 'Réglez et nettoyez les rétroviseurs avant le quart. Regardez aussi derrière vous avant de reculer.' },
  { id: 'phares', g: 3, s: false, n: 'Phares de travail', d: "Les phares éclairent la zone de travail à l'avant et à l'arrière.", r: 'Allumez les phares par faible lumière. Gardez les lentilles propres.' },
  { id: 'gyrophare', g: 3, s: true, n: 'Gyrophare', d: 'Le gyrophare signale la machine aux piétons et aux autres véhicules.', r: 'Allumez le gyrophare pendant le travail, selon les règles du site.' },
  { id: 'alarmeRecul', g: 3, s: true, n: 'Avertisseur de recul', d: "L'avertisseur sonne quand le sélecteur est en marche arrière.", r: "Vérifiez qu'il sonne avant le quart. Il ne remplace pas votre regard vers l'arrière." },
  { id: 'echappement', g: 3, s: false, n: 'Échappement et préfiltre à air', d: "Le tuyau d'échappement sort les gaz du moteur. Le préfiltre retient les grosses poussières avant le filtre à air.", r: 'Le tuyau est très chaud. Videz le préfiltre selon le manuel.' },
];

// ------------------------------------------------------------------ Étape 5 : poste de conduite
// Symboles dessinés dans illustrations.js (SYM). g : groupe ; c : couleur du voyant (rouge, jaune,
// vert, bleu) ou commande (cmd) ; act : quoi faire.
export const DASH_GROUPS = ["Voyants d'alerte", 'Témoins et interrupteurs', 'Commandes'];
export const SYMBOLS = [
  { id: 'huileMoteur', g: 0, c: 'rouge', n: "Pression d'huile du moteur", d: "La pression d'huile du moteur est trop basse.", act: 'Arrêtez la machine en lieu sûr et arrêtez le moteur immédiatement. Avisez le mécanicien.' },
  { id: 'tempMoteur', g: 0, c: 'rouge', n: 'Température du moteur', d: 'Le liquide de refroidissement est trop chaud.', act: "Arrêtez le travail. Laissez le moteur au ralenti pour le refroidir, puis arrêtez-le. N'ouvrez pas le bouchon du radiateur chaud." },
  { id: 'freinPression', g: 0, c: 'rouge', n: 'Pression de freinage', d: 'La pression dans le circuit de freinage est trop basse. Les freins peuvent ne pas fonctionner.', act: 'Arrêtez la machine immédiatement, en lieu sûr. Serrez le frein de stationnement. Ne conduisez pas.' },
  { id: 'directionSecours', g: 0, c: 'rouge', n: 'Direction de secours', d: 'La pompe de direction principale ne donne plus de pression. La pompe de secours est en marche.', act: 'Arrêtez la machine en lieu sûr. La direction de secours fonctionne seulement pour un temps court.' },
  { id: 'alarme', g: 0, c: 'rouge', n: 'Alarme centrale', d: "Un défaut grave est détecté. Le panneau d'information donne le code.", act: 'Arrêtez la machine en lieu sûr. Lisez le message et suivez le manuel.' },
  { id: 'batterie', g: 0, c: 'jaune', n: 'Charge de la batterie', d: "L'alternateur ne charge plus la batterie.", act: "Terminez la tâche en cours. Avisez le mécanicien. La machine peut s'arrêter quand la batterie est vide." },
  { id: 'filtreAir', g: 0, c: 'jaune', n: 'Filtre à air colmaté', d: 'Le filtre à air du moteur est bouché.', act: 'Faites nettoyer ou remplacer le filtre selon le manuel.' },
  { id: 'tempTrans', g: 0, c: 'jaune', n: 'Température de la transmission', d: "L'huile de la transmission est trop chaude.", act: 'Réduisez la charge de travail. Si le voyant reste allumé, arrêtez et avisez le mécanicien.' },
  { id: 'hydro', g: 0, c: 'jaune', n: 'Huile hydraulique', d: "Le niveau d'huile hydraulique est bas, ou l'huile est trop chaude.", act: 'Arrêtez le travail. Vérifiez le niveau, moteur arrêté et godet au sol. Cherchez une fuite avec un carton.' },
  { id: 'carburant', g: 0, c: 'jaune', n: 'Réserve de carburant', d: 'Il reste peu de carburant.', act: "Faites le plein dès que possible, moteur arrêté. Une panne sèche peut faire entrer de l'air dans le circuit." },
  { id: 'freinStat', g: 1, c: 'rouge', n: 'Frein de stationnement serré', d: 'Le frein de stationnement est serré.', act: 'Desserrez le frein seulement quand vous êtes prêt à partir. Ne roulez jamais frein serré.' },
  { id: 'prechauffage', g: 1, c: 'jaune', n: 'Préchauffage du moteur', d: 'Les bougies de préchauffage chauffent le moteur froid.', act: "Attendez que le témoin s'éteigne, puis démarrez." },
  { id: 'ceinture', g: 1, c: 'rouge', n: 'Ceinture de sécurité', d: "La ceinture de l'opérateur n'est pas bouclée.", act: 'Bouclez la ceinture avant de conduire.' },
  { id: 'clignotants', g: 1, c: 'vert', n: 'Clignotants', d: 'Les clignotants sont en marche.', act: 'Signalez vos virages sur la route et sur le chantier.' },
  { id: 'phareRoute', g: 1, c: 'bleu', n: 'Feux de route', d: 'Les feux de route sont allumés.', act: 'Passez aux feux de croisement devant un autre véhicule.' },
  { id: 'pharesTravail', g: 1, c: 'vert', n: 'Phares de travail', d: 'Interrupteur des phares de travail avant et arrière.', act: 'Allumez-les par faible lumière. Éteignez-les sur la route.' },
  { id: 'gyro', g: 1, c: 'jaune', n: 'Gyrophare', d: 'Interrupteur du gyrophare.', act: 'Allumez le gyrophare pendant le travail, selon les règles du site.' },
  { id: 'essuie', g: 1, c: 'vert', n: 'Essuie-glace', d: "Interrupteur de l'essuie-glace et du lave-glace.", act: 'Gardez les vitres propres pour bien voir autour de la machine.' },
  { id: 'suspension', g: 1, c: 'vert', n: 'Suspension de confort', d: 'Amortit les mouvements du bras pendant les déplacements. Le godet chargé balance moins.', act: 'Activez-la pour rouler. Désactivez-la pour un travail précis près du sol.' },
  { id: 'flottement', g: 1, c: 'vert', n: 'Position de flottement', d: 'Le bras suit le sol sous son propre poids. Les vérins de levage ne poussent plus et ne retiennent plus.', act: 'Utilisez-la pour niveler en marche arrière. Ne l\'utilisez jamais avec le godet levé.' },
  { id: 'retourCreusage', g: 1, c: 'vert', n: 'Retour au creusage', d: 'Le godet revient seul à plat, prêt à entrer dans le tas.', act: "Vérifiez la position du godet avant d'entrer dans le tas." },
  { id: 'verrouHydro', g: 1, c: 'jaune', n: 'Verrouillage des commandes hydrauliques', d: 'Les leviers de commande du bras et du godet sont verrouillés.', act: 'Verrouillez les commandes pour rouler sur la route et avant de quitter le siège.' },
  { id: 'levage', g: 2, c: 'cmd', n: 'Levier de levage', d: 'Quatre positions : lever, neutre, abaisser, flottement.', act: 'Le levier revient au neutre quand vous le relâchez, sauf en position de flottement.' },
  { id: 'cavage', g: 2, c: 'cmd', n: 'Levier de cavage', d: "Trois positions : caver (vers l'arrière), neutre, déverser (vers l'avant).", act: 'Déversez lentement. Un godet levé et trop cavé peut verser le matériau vers la cabine.' },
  { id: 'kickdown', g: 2, c: 'cmd', n: 'Bouton de rétrogradation', d: 'Un bouton sur le levier fait descendre la transmission au 1er rapport, pour plus de force dans le tas.', act: "Utilisez-le à l'entrée du tas, à basse vitesse." },
  { id: 'avar', g: 2, c: 'cmd', n: 'Sélecteur de marche', d: 'Choisit le sens de marche : marche avant (F), neutre (N), marche arrière (R).', act: 'Ralentissez avant de changer de sens. Au neutre pour démarrer et pour stationner.' },
  { id: 'klaxon', g: 2, c: 'cmd', n: 'Klaxon', d: 'Avertit les personnes autour de la machine.', act: 'Klaxonnez avant de démarrer et avant de bouger près des piétons.' },
  { id: 'cle', g: 2, c: 'cmd', n: 'Clé de contact', d: 'Positions : arrêt (0), contact (I), démarrage (II).', act: "Au contact, tous les voyants s'allument quelques secondes : c'est le test des voyants." },
];
export const symVoice = (s) => `${s.n}. ${s.d} ${s.act}`;

// ------------------------------------------------------------------ Étape 4 : stabilité (exemple)
// Exemple : chargeur d'environ 18,7 t, godet de 3,1 m³ (valeurs d'une fiche technique type de
// fabricant). Les valeurs réelles sont sur la fiche technique et dans le manuel de votre machine.
export const STAB_EXAMPLE = { masse: 18724, baseLigne: 13586, baseBraq: 11682, godet: 3.1 };
export const TOOL_RATIO = [
  { id: 'godet', n: 'Godet', pct: 50, d: "50 % de la charge de basculement, articulation complète (ISO 14397-1)." },
  { id: 'fourche', n: 'Fourches, sol ferme et plat', pct: 80, d: '80 % de la charge de basculement, articulation complète (ISO 14397-1).' },
  { id: 'fourche2', n: 'Fourches, terrain accidenté', pct: 60, d: '60 % de la charge de basculement, articulation complète (ISO 14397-1).' },
];
export const STAB_TEXT = [
  { t: 'Charge de basculement', d: "La **charge de basculement** est la charge, au bout de l'outil, qui soulève les roues arrière du sol. La machine pivote alors sur l'**essieu avant**. Le fabricant la mesure avec la machine en ligne droite et avec l'**articulation complète**." },
  { t: 'Charge nominale', d: "La **charge nominale** est la charge permise au travail. Elle est une fraction de la charge de basculement : **50 %** pour un godet. Le reste est une **marge** pour les bosses, les freinages et les virages." },
  { t: 'Ce qui réduit la stabilité', d: "Un **virage** (le contrepoids se rapproche de la ligne de basculement), un **godet levé** (le centre de gravité monte), une **pente**, un **sol mou ou accidenté**, une **vitesse** trop grande et un outil plus lourd que prévu." },
];
export const STAB_VOICE = "La charge de basculement est la charge qui soulève les roues arrière du sol. La charge nominale d'un godet est la moitié de la charge de basculement, avec l'articulation complète. Un virage, un godet levé, une pente ou un sol mou réduisent la stabilité.";

// ------------------------------------------------------------------ Questionnaires
// s : étape ; c : index de la bonne réponse (les choix sont mélangés à l'affichage).
export const QUIZ = [
  { s: 'theory', q: 'Qui doit vous former et vous superviser avant que vous conduisiez un chargeur ?', a: ["L'employeur", 'Le fabricant de la machine', 'Un autre opérateur, au choix', 'Personne : le permis de conduire suffit'], c: 0, e: "L'employeur doit former et superviser le travailleur (LSST, art. 51)." },
  { s: 'theory', q: 'Quel mot-indicateur signale le danger le plus grave ?', a: ['DANGER', 'AVERTISSEMENT', 'ATTENTION', 'AVIS'], c: 0, e: "DANGER (rouge) : la mort ou une blessure grave si le danger n'est pas évité." },
  { s: 'theory', q: 'Comment descendre de la cabine ?', a: ["Face à la machine, avec 3 points d'appui", 'Dos à la machine, en sautant la dernière marche', 'En tenant le volant', 'Avec un objet dans une main'], c: 0, e: "3 points d'appui, face à la machine. Ne sautez jamais." },
  { s: 'theory', q: 'Le chargeur commence à se renverser. Que faites-vous ?', a: ['Je reste dans la cabine, ceinture bouclée, et je tiens le volant', 'Je saute du côté du haut', 'Je saute du côté du bas', "J'ouvre la porte pour sortir vite"], c: 0, e: "La cabine ROPS protège seulement l'opérateur qui reste attaché dans la cabine." },
  { s: 'theory', q: 'Que protège la cabine FOPS ?', a: ["La chute d'objets sur la cabine", 'Le renversement seulement', 'Le bruit du moteur', 'Les vibrations du siège'], c: 0, e: "FOPS : protection contre la chute d'objets (ISO 3449). ROPS : protection en cas de renversement (ISO 3471)." },
  { s: 'theory', q: 'Pourquoi est-il interdit de se tenir entre les châssis avant et arrière ?', a: ["L'articulation se ferme quand la machine tourne et écrase la personne", 'Le moteur y est trop bruyant', 'Le contrepoids peut tomber', "L'huile hydraulique y est trop chaude"], c: 0, e: "L'articulation centrale est une zone d'écrasement. Installez la barre de verrouillage pour l'entretien." },
  { s: 'theory', q: "Quelle distance minimale garder d'une ligne électrique de moins de 125 000 V ?", a: ['3 m', '1 m', '5 m', 'Aucune si le godet est vide'], c: 0, e: '3 m pour moins de 125 000 V (Code de sécurité pour les travaux de construction, art. 5.2.1). La distance augmente avec la tension.' },
  { s: 'theory', q: 'Le godet chargé, comment descendre une pente ?', a: ['En marche arrière, godet bas et du côté du haut', 'En marche avant, godet levé', 'En travers de la pente', 'Au neutre, pour aller plus doucement'], c: 0, e: 'Chargé : le godet reste du côté du haut. Montée en marche avant, descente en marche arrière.' },
  { s: 'theory', q: "Comment chercher une fuite d'huile hydraulique ?", a: ['Avec un carton ou une planche', 'Avec la main, en gants', 'Avec le doigt sur le raccord', 'Moteur à plein régime, en regardant de près'], c: 0, e: "Un jet fin d'huile sous pression peut percer la peau. Si l'huile entre sous la peau, allez à l'urgence." },
  { s: 'theory', q: 'Avant de quitter le chargeur, où placer le godet ?', a: ['À plat au sol', 'Levé, pour le voir de loin', 'Cavé à mi-hauteur', 'Sur le tas de matériau'], c: 0, e: 'Un godet au sol ne peut pas descendre. Serrez aussi le frein, arrêtez le moteur et retirez la clé.' },
  { s: 'theory', q: 'En descente, pourquoi ne pas mettre le sélecteur au neutre ?', a: ['Le frein moteur ne retient plus la machine', 'La direction se bloque', 'Le godet monte seul', 'Le klaxon ne fonctionne plus'], c: 0, e: 'Au neutre, seul le frein de service retient la machine. La vitesse peut augmenter vite.' },
  { s: 'theory', q: "Un piéton entre dans votre rayon d'action. Que faites-vous ?", a: ["J'arrête la machine jusqu'à ce qu'il sorte de la zone", 'Je klaxonne et je continue', 'Je lève le godet pour passer au-dessus', 'Je recule plus vite'], c: 0, e: 'Le chargeur a de grands angles morts. Arrêtez tant qu\'une personne est dans la zone.' },
  { s: 'theory', q: "Avant l'entretien du chargeur, que faut-il faire ?", a: ["Déposer le godet, installer la barre d'articulation et cadenasser", 'Laisser le moteur au ralenti', 'Lever le godet pour avoir de la place', 'Seulement retirer la clé'], c: 0, e: 'Le cadenassage empêche un démarrage imprévu (RSST, art. 188.1 à 188.13).' },
  { s: 'tech', q: 'À quelle hauteur transporter un godet chargé ?', a: ['Bas, juste assez pour franchir les obstacles', 'Le plus haut possible', 'À la hauteur de la cabine', 'Au ras du sol, en le traînant'], c: 0, e: 'Un godet bas garde le centre de gravité bas et laisse voir la route.' },
  { s: 'tech', q: 'Comment entrer dans un tas de matériau ?', a: ['En ligne droite, godet à plat, à vitesse réduite', 'En virage, godet levé', 'À pleine vitesse, pour remplir d\'un coup', 'En faisant patiner les roues'], c: 0, e: 'Entrée droite et lente, puis levage et cavage par petits coups. Les roues ne patinent pas.' },
  { s: 'tech', q: "Pendant le chargement d'un camion, où reste le chauffeur ?", a: ['Dans sa cabine ou hors de la zone', 'À côté de la benne, pour guider', 'Sur le marchepied du camion', 'Devant le chargeur'], c: 0, e: "Le godet ne passe jamais au-dessus d'une personne ni de la cabine du camion." },
  { s: 'tech', q: 'Le tas forme un surplomb au-dessus de la machine. Que faites-vous ?', a: ['Je fais tomber le surplomb à partir du haut, à distance', 'Je creuse sous le surplomb', 'Je pousse le tas avec la cabine', 'Je continue : la cabine FOPS me protège'], c: 0, e: 'Ne creusez jamais sous un surplomb : le matériau peut tomber sur la machine.' },
  { s: 'tech', q: 'Quand faut-il retirer une fourche du service ?', a: ['Quand la lame a perdu 10 % de son épaisseur', 'Seulement si elle casse', 'Quand la peinture est usée', 'Après 1 000 heures, même en bon état'], c: 0, e: 'Une lame usée de 10 % perd beaucoup de résistance. Ne la réparez jamais par soudage.' },
  { s: 'tech', q: 'Une charge suspendue au bras de manutention balance au vent. Que faites-vous ?', a: ['Je ne lève pas, ou je dépose la charge', 'Je lève plus haut pour passer', 'Je roule plus vite', 'Je retiens la charge avec la main'], c: 0, e: 'Une charge qui balance réduit la stabilité et peut frapper une personne.' },
  { s: 'tech', q: 'Vous perdez le signaleur de vue. Que faites-vous ?', a: ["J'arrête la manœuvre", 'Je continue lentement', 'Je klaxonne et je continue', 'Je devine le signal suivant'], c: 0, e: 'Sans contact visuel avec le signaleur, arrêtez.' },
  { s: 'tech', q: 'Pourquoi faire le plein à la fin du quart ?', a: ["Pour limiter l'eau de condensation dans le réservoir", 'Parce que le moteur est encore chaud', 'Pour réchauffer le moteur', 'Pour vider le filtre à air'], c: 0, e: "Un réservoir plein contient peu d'air humide : il se forme moins d'eau la nuit." },
  { s: 'stab', q: "Qu'est-ce que la charge de basculement ?", a: ['La charge qui soulève les roues arrière du sol', 'La charge maximale permise au travail', 'Le poids du godet vide', 'Le poids de la machine'], c: 0, e: "À la charge de basculement, la machine pivote sur l'essieu avant. On ne travaille jamais près de cette valeur." },
  { s: 'stab', q: "Pour un godet, la charge nominale est égale à quel pourcentage de la charge de basculement (articulation complète) ?", a: ['50 %', '80 %', '100 %', '25 %'], c: 0, e: 'ISO 14397-1 : godet, 50 % de la charge de basculement avec l\'articulation complète.' },
  { s: 'stab', q: 'Pourquoi la charge de basculement baisse-t-elle quand le chargeur est articulé ?', a: ['Le contrepoids se rapproche de la ligne de basculement', 'Le godet devient plus léger', 'Les pneus se gonflent', 'Le moteur tourne moins vite'], c: 0, e: 'En virage, le châssis arrière pivote : le contrepoids est moins loin de la ligne de basculement.' },
  { s: 'stab', q: 'Pourquoi un godet chargé levé haut est-il dangereux en déplacement ?', a: ['Le centre de gravité monte : la machine bascule plus facilement sur le côté', 'Le godet se vide seul', 'Le moteur chauffe', 'La direction devient plus dure'], c: 0, e: 'Plus le centre de gravité est haut, plus une petite pente ou un virage peut renverser la machine.' },
  { s: 'stab', q: 'Que faut-il faire sur un terrain accidenté ?', a: ['Réduire la charge et la vitesse', 'Augmenter la pression des pneus au maximum', 'Lever le godet pour mieux voir', 'Garder la même charge que sur un sol plat'], c: 0, e: 'Les charges nominales sont données pour un sol ferme et plat. Sur un mauvais terrain, réduisez la charge.' },
  { s: 'dash', q: "Un voyant rouge s'allume pendant le travail. Que faites-vous ?", a: ["J'arrête la machine en lieu sûr et je règle le problème", "Je termine ma journée et j'avise ensuite", "Je l'ignore s'il n'y a pas de bruit", "J'accélère pour finir la tâche"], c: 0, e: 'Rouge : arrêt immédiat. Jaune : réparation à prévoir. Vert ou bleu : fonction en marche.' },
  { s: 'dash', q: 'À quoi sert la position de flottement ?', a: ['Laisser le godet suivre le sol pour niveler', 'Lever le godet plus vite', 'Bloquer le bras en haut', 'Freiner la machine'], c: 0, e: 'En flottement, le bras suit le sol sous son poids. Jamais avec le godet levé.' },
  { s: 'dash', q: "Au contact, tous les voyants s'allument quelques secondes. Pourquoi ?", a: ["C'est le test des voyants", 'La machine a plusieurs défauts', 'La batterie est faible', 'Le frein est desserré'], c: 0, e: "Si un voyant ne s'allume pas au test, l'ampoule ou le capteur est défectueux : avisez le mécanicien." },
  { s: 'dash', q: 'Quand verrouiller les commandes hydrauliques ?', a: ['Pour rouler sur la route et avant de quitter le siège', 'Pendant le chargement au tas', 'Seulement la nuit', 'Jamais'], c: 0, e: 'Commandes verrouillées : un geste involontaire ne fait pas bouger le bras ni le godet.' },
  { s: 'dash', q: "Le voyant de pression de freinage s'allume. Que faites-vous ?", a: ["J'arrête immédiatement en lieu sûr et je serre le frein de stationnement", 'Je roule plus doucement jusqu\'au garage', 'Je pompe la pédale et je continue', "Je l'ignore : c'est un témoin"], c: 0, e: 'Les freins peuvent ne plus fonctionner. Ne conduisez pas la machine.' },
  { s: 'discover', q: 'Quelle pièce relie le châssis avant au châssis arrière ?', a: ["L'articulation centrale", 'Le vérin de cavage', 'Le contrepoids', "L'attache rapide"], c: 0, e: "Le chargeur tourne en pliant à l'articulation centrale." },
  { s: 'discover', q: 'Quelle pièce fait pivoter le godet ?', a: ['Le vérin de cavage', 'Les vérins de levage', 'Les vérins de direction', "L'essieu oscillant"], c: 0, e: 'Le vérin de cavage, par la timonerie en Z, cave ou déverse le godet.' },
  { s: 'discover', q: "Quelle pièce empêche l'articulation de bouger pendant l'entretien ?", a: ["La barre de verrouillage de l'articulation", 'Le frein de stationnement', 'Le vérin de levage', "La lame d'usure"], c: 0, e: 'La barre rouge relie les deux châssis. Retirez-la avant de conduire.' },
  { s: 'discover', q: 'À quoi sert le contrepoids ?', a: ["Équilibrer le godet chargé devant l'essieu avant", 'Protéger le moteur des chocs seulement', 'Augmenter la vitesse', 'Ranger les outils'], c: 0, e: "Ne retirez jamais le contrepoids et n'ajoutez pas de poids sans l'accord du fabricant." },
  { s: 'discover', q: "Pourquoi l'essieu arrière oscille-t-il ?", a: ['Pour garder les 4 roues au sol sur un terrain inégal', 'Pour tourner plus court', 'Pour lever le godet plus haut', 'Pour freiner'], c: 0, e: "L'oscillation garde l'adhérence. Elle ne protège pas contre le renversement en pente." },
];

export const QUIZ_INVITE = "Toutes les vignettes de l'étape sont vues. Faites le quiz de l'étape pour vérifier ce que vous avez retenu.";

// ------------------------------------------------------------------ Étape 6 : règles d'or
// art : illustration déjà vue (illustrations.js)
export const GOLDEN_RULES = [
  { r: 'Faites la vérification journalière avant chaque quart', art: 'manuel' },
  { r: "Montez et descendez avec 3 points d'appui, sans sauter", art: 'troisPoints' },
  { r: 'Bouclez la ceinture avant de démarrer', art: 'ceinture' },
  { r: "Gardez les piétons hors du rayon d'action", art: 'angleMort' },
  { r: "Ne vous tenez jamais dans l'articulation centrale", art: 'articulation' },
  { r: 'Roulez avec le godet bas', art: 'transport' },
  { r: 'Montez et descendez les pentes en ligne droite, godet du côté du haut', art: 'pente' },
  { r: "Respectez la charge nominale de l'outil", art: 'fourches' },
  { r: 'Restez à 3 m ou plus des lignes électriques', art: 'ligne' },
  { r: 'Au stationnement : godet au sol, frein serré, clé retirée', art: 'stationnement' },
].map((g, i) => ({ ...g, v: `Règle ${i + 1}. ${g.r}.` }));

export const READY = [
  { s: 'Je reconnais les risques du chargeur et les règles de prévention.', tab: 'theory' },
  { s: 'Je nomme les pièces essentielles du chargeur et leur fonction.', tab: 'discover' },
  { s: 'Je connais les méthodes de travail avec le godet, les fourches et le bras.', tab: 'tech' },
  { s: "J'explique la charge de basculement et la charge nominale.", tab: 'stab' },
  { s: "Je sais quoi faire quand un voyant rouge ou jaune s'allume.", tab: 'dash' },
  { s: 'Je fais la vérification journalière sans oublier de point.', tab: 'ex' },
  { s: 'Je transporte la charge avec le godet bas et je vide le godet au-dessus de la benne.', tab: 'drive' },
];

export const NEXT_PATH = [
  { t: 'Vérification journalière', d: "L'exercice de la section Pratique, puis sur un vrai chargeur." },
  { t: 'Conduite libre', d: 'Au simulateur : le cycle de chargement, du tas au camion.' },
  { t: 'Pratique supervisée', d: 'Sur un vrai chargeur, avec votre formateur, dans une zone dégagée.' },
  { t: 'Évaluation', d: "Le formateur évalue l'inspection, les manœuvres et le stationnement." },
  { t: "Autorisation de l'employeur", d: "L'employeur autorise l'opérateur pour les machines de son milieu." },
  { t: 'Mise à jour', d: "Formation de rappel selon la politique de l'employeur et les changements de machine." },
];

// ------------------------------------------------------------------ Vérification journalière
// ok : le point est conforme ; bad : la défectuosité qui peut être cachée à sa place.
export const INSPECTION = [
  { k: 'tour', t: 'Tour de la machine', ok: 'Aucune personne ni objet sous la machine ou autour.', bad: "Une flaque d'huile fraîche est sous le châssis avant." },
  { k: 'pneus', t: 'Pneus et roues', ok: 'Pression correcte, aucune coupure, tous les écrous en place.', bad: 'Un pneu avant a une coupure profonde sur le flanc.' },
  { k: 'godet', t: 'Godet, lame et dents', ok: 'Lame boulonnée, dents et goupilles en place.', bad: 'Une dent manque et sa goupille est absente.' },
  { k: 'attache', t: 'Attache rapide', ok: 'Les deux axes de verrouillage sont sortis et engagés.', bad: "Un axe de verrouillage n'est pas engagé dans l'outil." },
  { k: 'hydro', t: 'Vérins et flexibles', ok: 'Aucune fuite, flexibles sans usure ni pli.', bad: "Un flexible du vérin de cavage est usé jusqu'à la tresse d'acier." },
  { k: 'articulation', t: 'Articulation et barre de verrouillage', ok: 'Axes graissés. La barre est rangée.', bad: 'La barre de verrouillage est encore installée entre les châssis.' },
  { k: 'niveaux', t: 'Niveaux', ok: 'Huile moteur, liquide de refroidissement et huile hydraulique au bon niveau.', bad: "Le niveau d'huile hydraulique est sous le repère minimal." },
  { k: 'radiateur', t: 'Radiateur et filtre à air', ok: "Radiateur propre, indicateur du filtre à air au vert.", bad: 'Le radiateur est bouché par de la paille et de la poussière.' },
  { k: 'acces', t: 'Marches et mains courantes', ok: 'Marches propres, mains courantes solides.', bad: 'Une marche est couverte de glace et de boue.' },
  { k: 'cabine', t: 'Cabine, vitres et rétroviseurs', ok: 'Vitres propres, rétroviseurs réglés, extincteur chargé.', bad: 'Le rétroviseur gauche est cassé.' },
  { k: 'ceinture', t: 'Ceinture de sécurité', ok: 'La ceinture se boucle et se rétracte bien.', bad: 'La sangle de la ceinture est coupée.' },
  { k: 'voyants', t: 'Voyants et instruments', ok: "Au contact, tous les voyants s'allument. Moteur en marche, ils s'éteignent.", bad: 'Le voyant de pression de freinage reste allumé, moteur en marche.' },
  { k: 'feux', t: 'Klaxon, feux et gyrophare', ok: 'Le klaxon, les phares et le gyrophare fonctionnent.', bad: "Le gyrophare ne s'allume pas." },
  { k: 'recul', t: 'Avertisseur de recul', ok: "L'avertisseur sonne en marche arrière.", bad: "L'avertisseur ne sonne pas en marche arrière." },
  { k: 'freins', t: 'Freins et direction', ok: 'Les freins de service et de stationnement retiennent la machine. La direction répond.', bad: 'La machine avance lentement, frein de stationnement serré.' },
  { k: 'commandes', t: 'Bras et godet', ok: 'Le bras et le godet bougent sans à-coup. Le verrouillage des commandes fonctionne.', bad: 'Le godet levé descend seul, levier au neutre.' },
];

// ------------------------------------------------------------------ Pratique : conduite libre (simulateur)
// Règles affichées avant la conduite et rappelées par les messages du simulateur.
export const DRIVE_RULES = [
  "Avant de rouler, bouclez la **ceinture**. Desserrez le **frein de stationnement**, puis choisissez le sens de marche.",
  "Approchez le tas **en ligne droite**, le godet **à plat** au sol, à basse vitesse.",
  "Dans le tas, **cavez** le godet par petits coups pour le remplir. Le godet trop à plat laisse déborder le matériau.",
  "Transportez la charge avec le godet **bas**, à environ 40 cm du sol : le centre de gravité reste bas et vous voyez devant.",
  "Levez le godet **seulement près du camion**, chargeur arrêté ou à très basse vitesse. Ne freinez pas brusquement avec le godet levé.",
  "Ralentissez **avant** le virage. Un virage rapide avec le godet levé peut renverser le chargeur sur le côté.",
  "Arrêtez le chargeur avant de **changer de sens de marche**. En marche arrière, regardez derrière vous.",
];
// commandes : [clavier, manette (disposition Xbox standard), action]
export const DRIVE_KEYS = [
  ['W ou ↑', 'Gâchette droite (RT)', 'Accélérateur'],
  ['S, ↓ ou Espace', 'Gâchette gauche (LT)', 'Frein de service'],
  ['A, D ou ←, →', 'Manche gauche', 'Direction : articulation vers la gauche ou vers la droite'],
  ['E · X · Q', "Bouton supérieur droit (RB) : un cran vers l'avant · bouton supérieur gauche (LB) : un cran vers l'arrière", 'Inverseur : marche avant · point mort · marche arrière'],
  ['1 · 2', 'Pavé directionnel ↓ · ↑', 'Rapport 1 (7 km/h au plus) · rapport 2 (13 km/h au plus)'],
  ['R · F', 'Manche droit : tirer · pousser', 'Lever · abaisser le bras'],
  ['T · G', 'Manche droit : à gauche · à droite', 'Caver · déverser le godet'],
  ['P', 'Bouton X', 'Frein de stationnement'],
  ['B', 'Bouton B', 'Ceinture'],
  ['H', 'Bouton A', 'Klaxon'],
  ['C', 'Bouton Y', 'Vue : arrière, cabine, dessus'],
  ['Tab', 'Bouton Menu ☰', 'Aide-mémoire des commandes'],
  ['Échap', 'Bouton Affichage ⧉', 'Quitter la conduite'],
];

import type { BuildText } from "./data";

/* French text for the build page. File names, commands, code and
   product names (GitHub, Google Drive, VS Code) stay as they are. */
export const fr: BuildText = {
  header: "Projet · The Last Mile",
  status: {
    notStarted: "Pas commencé",
    inProgress: "En cours",
    submitted: "Rendu",
    graded: "Évalué",
  },
  markRead: "Marquer comme lu",
  markedRead: "Lu",
  copy: "Copier",
  copied: "Copié",
  navLabel: "Sections",
  sections: {
    prerequisites: { navLabel: "Prérequis", title: "Avant de commencer" },
    "the-brief": { navLabel: "Le cahier des charges", title: "Le cahier des charges de Kestrel Parcels" },
    "project-files": { navLabel: "Récupérer le code", title: "Récupérer le code" },
    codebase: { navLabel: "Le code", title: "Où se trouvent les éléments et où écrire votre code" },
    submission: { navLabel: "Rendu", title: "Rendre votre travail" },
  },
  prerequisites: {
    intro:
      "Il vous faut quatre outils sur votre ordinateur. Chacun s’installe en quelques minutes. Si vous les avez déjà, lancez les commandes de vérification et passez à la suite.",
    items: {
      git: { name: "Git", why: "Pour récupérer le code et publier votre travail terminé sur GitHub" },
      node: { name: "Node.js 22 ou version ultérieure", why: "Le projet fonctionne avec" },
      editor: { name: "Un éditeur de code", why: "Nous utilisons VS Code dans les démonstrations ; n’importe quel éditeur convient" },
      github: { name: "Un compte GitHub", why: "Votre dépôt terminé y sera hébergé ; c’est votre portfolio" },
    },
    video:
      "Il vous faudra aussi un moyen d’enregistrer une vidéo de vous de deux minutes. Un téléphone, la webcam d’un ordinateur portable ou un logiciel d’enregistrement d’écran conviennent. Détails en section 5.",
  },
  memo: {
    from: "De : Opérations régionales, Kestrel Parcels",
    paragraphs: [
      "Kestrel exploite quatre dépôts à Harrowgate. Chaque dépôt a du stock, mais pas le même : certains articles ne se trouvent que dans un seul dépôt, et les quantités varient. Chaque matin, une flotte de camionnettes quitte les dépôts pour livrer des commandes à des adresses dans toute la ville, chacune avec un créneau de livraison promis au client.",
      "Aujourd’hui, le plan est fait à la main, et il n’est pas bon. Des camionnettes traversent la ville pour un seul colis. Deux camionnettes passent dans la même rue à une heure d’intervalle. Quand un pont est fermé, les chauffeurs le découvrent en y arrivant. Quand une commande arrive après le départ des camionnettes, elle attend le lendemain.",
      "Nous voulons un algorithme qui fait trois choses. Décider quelle camionnette prend quelle livraison, en respectant ce que chaque dépôt a réellement en stock et ce que chaque camionnette peut transporter. Décider de l’ordre des arrêts et des routes entre eux, en tenant compte du trafic observé, pas de la limitation de vitesse. Et quand quelque chose change dans la journée, un embouteillage, une route fermée, une commande tardive, une camionnette immobilisée, modifier le plan sans repartir de zéro.",
      "Nous mesurons une chose avant tout : les colis livrés dans leur créneau. Ensuite, les kilomètres parcourus. Un plan qui enfreint les règles, en chargeant du stock qu’un dépôt n’a pas ou en surchargeant une camionnette, n’est pas un plan.",
    ],
    after:
      "Voilà toute la mission. Le reste de cette page vous donne une simulation fonctionnelle de Harrowgate pour construire et tester votre algorithme sur des journées réalistes, y compris les mauvaises.",
    scoringTitle: "À quoi ressemble un bon résultat",
    columns: { measure: "Critère", weight: "Pondération", why: "Pourquoi" },
    scoring: [
      { measure: "Colis à l’heure", weight: "100 × la part de colis à l’heure", note: "Le cœur du score" },
      { measure: "Kilomètres parcourus", weight: "moins 0,02 par km", note: "L’efficacité, après la fiabilité" },
      { measure: "Colis non livrés", weight: "moins 10 × la part de colis non livrés", note: "Un colis manqué coûte plus cher qu’un colis en retard" },
      { measure: "Infractions aux règles", weight: "moins 25 s’il y en a", note: "Un stock fantôme ou une camionnette surchargée invalide le plan" },
    ],
    scoringNote:
      "La formule figure dans le README du starter et dans src/sim/scoring.ts. Vous optimisez quelque chose que vous pouvez lire.",
  },
  getCode: {
    intro:
      "Trois étapes. Créez votre propre copie du starter sur GitHub, téléchargez cette copie sur votre ordinateur, puis lancez-la. À la fin, la simulation tourne en local, dans un dépôt qui vous appartient, et c’est ce dépôt que vous rendrez en section 5.",
    starterDescription: "Une journée de livraison simulée pour Kestrel Parcels à Harrowgate, avec un planificateur naïf à remplacer",
    viewRepoLink: "Jeter d’abord un œil au starter",
    forkTitle: "Étape 1 · Créer votre propre copie sur GitHub",
    forkBody:
      "Cliquez sur le bouton ci-dessous. GitHub ouvre une page intitulée Create a new fork ; cliquez sur le bouton vert Create fork de cette page et patientez un instant. Vous avez maintenant votre propre copie du starter, avec tous ses fichiers, à l’adresse github.com/your-username/omo-last-mile-starter. Tout ce que vous ferez ensuite se passe dans votre copie.",
    forkButton: "Créer un fork sur GitHub",
    cloneTitle: "Étape 2 · Télécharger votre copie sur votre ordinateur",
    cloneBody:
      "Ouvrez un terminal dans le dossier où vous rangez vos projets et lancez ces deux commandes, en remplaçant your-username par votre nom d’utilisateur GitHub. La première télécharge votre copie dans un nouveau dossier appelé omo-last-mile-starter ; la seconde vous place dans ce dossier.",
    cloneTip:
      "Vous n’êtes pas sûr de l’adresse ? Sur la page GitHub de votre fork, cliquez sur le bouton vert Code ; l’adresse affichée est celle à cloner.",
    runTitle: "Étape 3 · Lancer le projet",
    runBody:
      "Toujours dans ce dossier, lancez ces deux commandes. La première installe les paquets du projet et prend une minute ; la seconde démarre la visionneuse de la journée de livraison et affiche une adresse locale à ouvrir dans votre navigateur.",
    viewerCaption:
      "La visionneuse sur le scénario Journée calme : quatre dépôts, des camionnettes qui partent avec leurs itinéraires en pointillés, des portes qui passent au vert pour une livraison à l’heure et au rouge pour un retard. Une seconde réelle correspond à une minute simulée.",
    scoreTitle: "Calculer le score",
    scoreNote:
      "C’est votre point de départ. Il obtient environ 60 sur une journée calme et s’effondre sur les autres. Votre mission est de le battre, puis de continuer à le battre.",
    scenariosTitle: "Ce que la simulation vous réserve",
    columns: { scenario: "Scénario", vans: "Camionnettes", deliveries: "Livraisons", character: "Particularité" },
    scenarios: {
      s01: { name: "Journée calme", character: "Rien ne se passe mal. Si vous ne marquez pas de points ici, corrigez d’abord l’itinéraire" },
      s02: { name: "Journée chargée", character: "Du volume. Des créneaux serrés et le trafic des heures de pointe" },
      s03: { name: "Déviations", character: "Des ponts ferment en milieu de matinée. Le planificateur naïf fait la queue devant" },
      s04: { name: "Commandes tardives", character: "Trente commandes arrivent alors que les camionnettes sont déjà parties" },
      s05: { name: "Stress", character: "Tout à la fois, plus une panne et un stock limité" },
    },
    eventsTitle: "Quatre choses peuvent arriver dans une journée",
    events: [
      { name: "Trafic", plain: "certaines routes ralentissent pendant un moment" },
      { name: "Déviation", plain: "certaines routes ferment complètement, puis rouvrent" },
      { name: "Commande", plain: "une nouvelle livraison apparaît après le départ des camionnettes" },
      { name: "Panne", plain: "une camionnette s’arrête pendant un moment" },
    ],
  },
  codebase: {
    tags: { edit: "À MODIFIER", readonly: "LECTURE SEULE" },
    treeHint:
      "Utilisez les flèches pour vous déplacer. Droite ouvre un dossier, gauche le referme ou remonte au dossier parent. Début et Fin vont aux extrémités, et taper une lettre mène au prochain nom qui commence par celle-ci.",
    files: {
      "src/planner/": "À vous. Les trois fonctions que l’évaluation copie sur une version neuve du projet",
      "index.ts": "Exporte l’objet planificateur ; câblage, rarement modifié",
      "assign.ts": "Quelle camionnette prend quelle livraison",
      "route.ts": "L’ordre des arrêts et le chemin entre eux",
      "replan.ts": "Que faire quand un événement survient",
      "README.md": "Le contrat, les faiblesses du planificateur naïf, les règles",
      "src/sim/": "Le système de l’entreprise : le monde, l’horloge, le score",
      "graph.ts": "Le réseau routier : nœuds, arêtes, voisins, distances",
      "travelTime.ts": "Les minutes en temps réel par arête : zones, bruit, trafic",
      "clock.ts": "La journée simulée, minute par minute",
      "events.ts": "Trafic, déviations, commandes tardives, pannes",
      "world.ts": "L’état actuel : camions, livraisons, dépôts, compteurs",
      "executor.ts": "Fait rouler les camionnettes selon vos plans et applique les règles",
      "scoring.ts": "La formule. Lisez-la ; c’est elle que vous optimisez",
      "types.ts": "Toutes les structures mentionnées par le contrat",
      "src/viewer/": "La carte que vous regardez. Se recharge à chaque enregistrement",
      "main.ts": "Lance un scénario et déroule la journée",
      "map.ts": "Dessine Harrowgate, les camionnettes et les portes",
      "ui.ts": "Commandes, score en direct, panneaux de détail",
      "data/": "Harrowgate et les cinq journées de scénario",
      "city/harrowgate.json": "Le graphe routier, les dépôts et les données de dessin",
      "scenarios/": "De s01 calme à s05 stress, graines comprises",
      "tests/": "Gardez-les au vert ; l’évaluation refuse une suite en échec",
      "planner/planner.test.ts": "Aucune infraction sur s01, chemins connectés, replanification en moins de 200 ms",
      "scripts/": "Les générateurs de ville et de scénarios, et l’outil d’évaluation lui-même",
    },
  },
  simFiles: {
    title: "Le système de l’entreprise",
    intro: "Dans l’ordre du déroulement d’une journée :",
    files: {
      "graph.ts":
        "Contient le réseau routier et répond aux questions dont l’itinéraire a besoin : les voisins d’un nœud, l’arête entre deux nœuds, la distance à vol d’oiseau.",
      "travelTime.ts":
        "Convertit une arête en minutes à l’instant présent : limitation de vitesse, facteur de zone, bruit aléatoire reproductible et tout événement de trafic en cours.",
      "clock.ts": "Fait avancer la journée d’une minute simulée à la fois et déclenche ce qui est prévu.",
      "events.ts":
        "Injecte le trafic, les déviations, les commandes tardives et les pannes du scénario à leur heure, puis transmet chacun à votre replan.",
      "world.ts":
        "L’instantané en lecture seule que reçoivent vos fonctions : camions, livraisons, dépôts, stock et compteurs, figés au moment de l’appel.",
      "executor.ts":
        "Fait rouler chaque camionnette sur vos itinéraires, contrôle le chargement, les créneaux et les fermetures, et appelle vos fonctions aux moments prévus par le contrat.",
      "scoring.ts":
        "Fait le bilan de la journée avec les pondérations affichées. Rien de caché ; les tranches de notes figurent à côté de la formule.",
    },
  },
  contract: {
    title: "Vos trois fonctions",
    labels: { when: "Quand", receives: "Reçoit", returns: "Renvoie", stub: "La version de départ" },
    functions: {
      assign: {
        when: "Une fois, au début de la journée.",
        receives: "L’instantané du monde : les dépôts et leur stock, les camions et leur capacité, chaque livraison en attente.",
        returns: "Une table qui associe chaque identifiant de livraison à un identifiant de camion, ou null pour en laisser une sans affectation.",
        stub: "Distribue les livraisons à tour de rôle au dépôt actif le plus proche. Elle ne regarde jamais les créneaux, le stock ni la capacité, ce qui explique les infractions pour stock fantôme et les camionnettes surchargées sur s05.",
        prompts: [
          "Quel dépôt a réellement en stock la référence de chaque livraison, et combien chaque camionnette peut-elle transporter ?",
          "Des livraisons proches les unes des autres vont sans doute dans la même camionnette. Que veut dire proche sur un réseau routier ?",
        ],
      },
      route: {
        when: "Pour chaque camion après l’affectation, puis à nouveau après toute replanification qui a modifié ses livraisons.",
        receives: "Le camion, ses livraisons et le monde, y compris les temps de trajet en temps réel par arête.",
        returns:
          "Les arrêts dans l’ordre de desserte, plus un chemin de nœuds connectés qui part de la position actuelle du camion. Un arrêt au dépôt sans livraison est un point de rechargement.",
        stub: "Visite les arrêts dans l’ordre d’affectation et trouve chaque tronçon par un parcours en largeur : le moins d’arêtes, pas le moins de minutes, en plein dans le centre lent.",
        prompts: [
          "Vous avez comparé cinq algorithmes dans la tâche 1. La version de départ utilise le premier. Lequel avez-vous jugé être le bon compromis, et de quoi a-t-il besoin dans le monde pour fonctionner ?",
          "Les créneaux ne sont pas facultatifs. Quel ordre respecte le plus de créneaux, et non la boucle la plus courte ?",
          "world.travelTimeMin(edgeId) dit la vérité sur une arête à l’instant présent. La limitation de vitesse, non.",
        ],
      },
      replan: {
        when: "Chaque fois qu’un événement survient dans la journée.",
        receives: "L’événement, le plan actuel et le monde en temps réel.",
        returns: "null pour continuer, ou un plan avec de nouvelles affectations ou de nouveaux itinéraires pour les seuls camions que vous modifiez.",
        stub: "Renvoie null dans tous les cas : les camionnettes font la queue devant les ponts fermés, les commandes tardives ne sont jamais récupérées, une camionnette en panne garde ses colis.",
        prompts: [
          "Quels camions cet événement touche-t-il réellement ? La plupart des événements n’en touchent aucun.",
          "Pour un camion concerné, son chemin restant passe-t-il vraiment par les arêtes ralenties ou fermées, ou passe-t-il seulement à proximité ?",
          "Suffit-il de changer d’itinéraire, ou faut-il confier des livraisons à un autre camion ? Les colis déjà chargés ne peuvent pas changer de camion.",
        ],
      },
    },
  },
  rules: {
    title: "Règles",
    rules: [
      "Ne modifiez rien en dehors de src/planner/. L’évaluation exécute votre planificateur avec le simulateur et les données d’origine : les modifications ailleurs sont ignorées.",
      "Vous pouvez ajouter des fichiers dans src/planner/.",
      "Vous pouvez ajouter ces dépendances, et aucune autre : lodash, heap-js, tinyqueue.",
      "Gardez npm test au vert. L’évaluation refuse une suite en échec.",
    ],
  },
  ai: {
    title: "Utiliser l’IA",
    text: "Utilisez-la. Demandez-lui d’expliquer le simulateur, de proposer des approches, de relire votre code. Ne collez pas le cahier des charges pour rendre ce qu’elle vous renvoie. Dans votre vidéo, vous expliquerez chaque décision, et on ne peut pas expliquer une décision qu’on n’a pas prise.",
  },
  submission: {
    intro:
      "Deux liens. Votre dépôt, parce que votre GitHub est votre portfolio et que ce projet doit y figurer. Et une vidéo de deux minutes où vous parlez du projet, parce que c’est ainsi que vous en parlerez en entretien.",
    repoTitle: "Votre dépôt",
    repoSteps: [
      "Vérifiez que npm test et npm run check réussissent.",
      "Rédigez dans le README une section intitulée My approach : cinq à dix phrases sur ce que vous avez fait pour assign, route et replan, et sur ce que vous feriez ensuite.",
      "Poussez votre travail vers un dépôt public de votre propre compte GitHub.",
      "Copiez l’URL.",
    ],
    repoNote: "C’est le fork que vous avez créé en section 3. Vérifiez qu’il est public, poussez votre dernier travail et rendez son URL.",
    videoTitle: "Votre vidéo",
    videoRequirements: [
      "Deux minutes, à 20 secondes près.",
      "Vous à l’écran au moins une partie du temps ; le reste peut montrer votre écran.",
      "Pas besoin de diapositives.",
      "Pas de montage pour couper les pauses. Nous n’évaluons pas la finition.",
    ],
    videoPromptsTitle: "Ce qu’il faut aborder",
    videoPrompts: [
      "Le problème, en une phrase.",
      "L’approche choisie pour les itinéraires et pourquoi, en vous appuyant sur la tâche 1.",
      "Ce que vous avez fait quand une route fermait ou qu’une commande arrivait en retard.",
      "Ce que vous amélioreriez avec une semaine de plus.",
    ],
    videoHosting: "Mettez-la en ligne sur Google Drive, réglez le partage sur « Tous les utilisateurs disposant du lien » et rendez ce lien.",
    assessment: {
      title: "Comment c’est évalué",
      project:
        "Projet : noté sur le respect des exigences du cahier des charges et sur les choix de conception, en se servant des scores des scénarios comme éléments de preuve, et non comme note finale.",
      video: "Vidéo : notée sur la clarté de vos explications techniques, votre concision et la manière dont vous vous présentez.",
      criteria: "Les critères sont définis par les responsables des opérations du partenaire.",
      line: "Personne n’est refusé à la participation. Tout le monde ne réussit pas.",
    },
    form: {
      repoLabel: "URL du dépôt",
      repoPlaceholder: "https://github.com/you/your-repo",
      videoLabel: "URL de la vidéo",
      videoPlaceholder: "https://drive.google.com/…",
      ownWork: "Ce travail est le mien et je peux en expliquer chaque partie",
      submit: "Rendre",
      deadlinePrefix: "Date limite",
      countdownTemplate: "{hours} heures restantes",
      closedTemplate: "Les rendus ont été clôturés le {date}",
      errors: {
        repoPattern: "Saisissez l’URL d’un dépôt GitHub au format https://github.com/owner/repo.",
        repoIsStarter: "C’est le starter OMO lui-même. Rendez votre propre dépôt.",
        repoUnreachable: "GitHub ne trouve pas ce dépôt. Vérifiez l’URL et assurez-vous que le dépôt est public.",
        videoPattern: "Saisissez un lien Google Drive qui commence par https://drive.google.com/.",
        ownWork: "Confirmez qu’il s’agit de votre propre travail avant de le rendre.",
        saveFailed: "Votre rendu n’a pas été enregistré. Vérifiez votre connexion et réessayez.",
      },
      successTitle: "Rendu",
      successBody: "Nous l’évaluerons sur les cinq scénarios, plus deux scénarios cachés. Vous aurez un retour sous {n} jours.",
      resubmitNote:
        "Un nouveau rendu avant la date limite remplace celui-ci. Une fois que OMO a commencé à l’évaluer, les liens sont définitifs.",
      feedbackTitle: "Retour d’OMO",
      scoreTemplate: "Score : {score}",
    },
  },
};

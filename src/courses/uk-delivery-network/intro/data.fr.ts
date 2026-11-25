/* French text for the intro page. Structure (ids, answers, flashcards)
   comes from data.ts; options are in the English order. */

import type { IntroText } from "./data";

export const fr: IntroText = {
  glossary: {
    "fulfilment-centre": {
      front: "Centre de distribution",
      inline: "centre de distribution",
      back: "L’entrepôt du commerçant, où la marchandise est stockée et où les commandes sont préparées, emballées et étiquetées. Il ne fait pas partie du réseau du transporteur.",
    },
    depot: {
      front: "Dépôt",
      inline: "dépôt",
      back: "Le bâtiment local d’un transporteur. Les colis entrent dans le réseau ici (injection) et en sortent ici (mise en livraison).",
    },
    hub: {
      front: "Hub",
      inline: "hub",
      back: "Un grand centre de tri automatisé, généralement situé dans les Midlands, qui reçoit les camions de tous les dépôts et trie les colis par dépôt de destination pendant la nuit.",
    },
    linehaul: {
      front: "Transport de ligne (linehaul)",
      inline: "transport de ligne",
      back: "Les trajets de camions programmés entre les dépôts et les hubs. On parle aussi de trunking. C’est l’étape la moins chère par colis.",
    },
    "last-mile": {
      front: "Dernier kilomètre",
      inline: "dernier kilomètre",
      back: "La dernière étape, du dépôt local jusqu’à l’adresse du destinataire. Ce n’est pas littéralement un kilomètre. C’est l’étape la plus chère par colis.",
    },
    "cut-off": {
      front: "Heure limite (cut-off)",
      inline: "heure limite",
      back: "L’heure la plus tardive à laquelle une commande peut être passée tout en restant promise pour un jour de livraison donné. Le commerçant la fixe en fonction de l’heure d’enlèvement du transporteur.",
    },
    "service-level": {
      front: "Niveau de service",
      inline: "niveau de service",
      back: "La promesse de livraison attachée à un colis : livraison le lendemain, sous 48 heures, sur créneau horaire, etc. Elle détermine la priorité du colis à chaque tri.",
    },
    wms: {
      front: "WMS",
      inline: "WMS",
      back: "Warehouse management system, ou système de gestion d’entrepôt. Le logiciel qui connaît l’emplacement du stock et transforme une commande en instruction de préparation.",
    },
    "pick-path": {
      front: "Parcours de préparation",
      inline: "parcours de préparation",
      back: "L’itinéraire qu’un préparateur suit dans l’entrepôt pour rassembler un lot de commandes en marchant le moins possible.",
    },
    "first-mile": {
      front: "Premier kilomètre",
      inline: "premier kilomètre",
      back: "L’enlèvement chez le commerçant et le transport jusqu’au dépôt local du transporteur.",
    },
    induction: {
      front: "Injection",
      inline: "injection",
      back: "Le premier scan dans le réseau du transporteur, généralement associé à une pesée et à une mesure automatiques.",
    },
    exceptions: {
      front: "Anomalies",
      inline: "anomalies",
      back: "Les colis qui échouent à un contrôle : étiquette illisible, poids incorrect, colis endommagé ou interdit. Ils sont retirés de la ligne pour être traités par une personne.",
    },
    wave: {
      front: "Vague de tri",
      inline: "vague",
      back: "Un créneau pendant lequel le hub trie les colis d’un groupe de destinations. Manquer la vague, c’est manquer la journée.",
    },
    trunk: {
      front: "Navette",
      inline: "navette",
      back: "Un trajet unique de transport de ligne, par exemple « la navette de 23 h 40 pour Rugby ».",
    },
    "tilt-tray": {
      front: "Trieur à plateaux basculants",
      inline: "plateaux basculants",
      back: "Une boucle de petits plateaux qui transportent chacun un colis et basculent pour le déposer dans la bonne goulotte. Il trie des milliers de colis par heure.",
    },
    "sort-wave": {
      front: "Vague de tri",
      inline: "vague de tri",
      back: "Un créneau pendant lequel le hub trie les colis d’un groupe de destinations. Manquer la vague, c’est manquer la journée.",
    },
    chute: {
      front: "Goulotte",
      inline: "goulotte",
      back: "La sortie d’un trieur pour une destination. Les colis y glissent jusqu’à une cage ou un sac.",
    },
    route: {
      front: "Tournée",
      inline: "tournée",
      back: "L’ensemble des arrêts d’un chauffeur pour la journée, dans une zone géographique fixe.",
    },
    sequencing: {
      front: "Séquencement",
      inline: "séquencement",
      back: "Ordonner les arrêts d’une tournée pour que la camionnette soit chargée en commençant par le dernier arrêt et que le chauffeur n’ait jamais à chercher un colis.",
    },
    "stem-time": {
      front: "Temps d’approche (stem time)",
      inline: "temps d’approche",
      back: "Le temps passé à rouler du dépôt jusqu’au premier arrêt, puis du dernier arrêt jusqu’au dépôt. Un coût pur : aucune livraison n’a lieu pendant ce temps.",
    },
    "first-attempt-rate": {
      front: "Taux de livraison au premier passage",
      inline: "taux de livraison au premier passage",
      back: "La part des livraisons réussies dès le premier passage. Le chiffre le plus important du dernier kilomètre.",
    },
    "proof-of-delivery": {
      front: "Preuve de livraison",
      inline: "preuve de livraison",
      back: "Le scan, la signature ou la photo qui clôt le parcours du colis et arrête le chronomètre du niveau de service.",
    },
  },

  sections: {
    "a-country-that-moves-parcels": {
      heading: "Chaque jour, le Royaume-Uni achemine environ 11 millions de colis que vous ne voyez jamais",
      body: [
        "L’an dernier, les habitants du Royaume-Uni ont envoyé et reçu environ 4,2 milliards de colis. Cela représente à peu près 11,5 millions par jour, tous les jours, dimanches compris. Presque tous restent invisibles pour ceux qui les ont commandés, jusqu’au moment où ils arrivent sur le paillasson.",
        "Derrière ce moment se trouve un réseau physique : des {{term:fulfilment-centre:centres de distribution}} où les marchandises sont stockées, des {{term:depot:dépôts}} où les colis entrent dans le système et en sortent, des {{term:hub:hubs}} où ils sont triés à grande échelle, des camions de {{term:linehaul:transport de ligne}} qui les déplacent d’une ville à l’autre pendant la nuit, et les camionnettes du {{term:last-mile:dernier kilomètre}} qui terminent le travail.",
        "Dans les prochaines minutes, vous allez suivre un colis à travers ce réseau. Ensuite, vous vous attaquerez à la partie qui coûte le plus cher.",
      ],
      question: {
        prompt: "Combien de colis le Royaume-Uni traite-t-il au cours d’une journée type ?",
        options: ["Environ 1 million", "Environ 4 millions", "Environ 11 millions", "Environ 40 millions"],
        explanation:
          "Environ 4,2 milliards par an, soit environ 11,5 millions par jour. Les volumes continuent d’augmenter, et ce sont les importations des places de marché étrangères qui progressent le plus vite.",
      },
    },
    "the-order": {
      heading: "Mardi, 21 h 14. Amira clique sur « Commander »",
      body: [
        "Amira habite à Sheffield. Elle commande une paire de baskets chez Northline Outfitters, un commerçant en ligne doté d’un seul entrepôt, à Milton Keynes, 210 kilomètres plus au sud. Le site promet une livraison le lendemain, car elle a commandé avant l’{{term:cut-off:heure limite}} de 22 h.",
        "Rien n’a encore bougé physiquement. Ce qui a bougé, ce sont des données : son adresse, l’article, le niveau de service qu’elle a choisi et une promesse de livraison que le commerçant vient de faire au nom de Kestrel Parcels. Kestrel n’a pas encore vu le colis et lui doit déjà un créneau de livraison.",
        "Avant toute autre chose, le système du commerçant vérifie l’adresse. Environ une adresse sur cinq saisie lors du paiement contient une erreur. Un code postal erroné à ce stade devient un échec de livraison trois jours plus tard.",
      ],
      question: {
        prompt: "Parmi ces étapes, laquelle a déjà eu lieu au moment où Amira voit la confirmation de commande ?",
        options: [
          "Ses baskets ont été prélevées en rayon",
          "Une promesse de livraison a été faite et son adresse a été validée",
          "Une camionnette a été affectée à sa rue",
          "Le colis a été scanné dans le réseau de Kestrel",
        ],
        explanation:
          "Seules des données ont bougé. La préparation, le scan et la camionnette viennent plus tard. Mais la promesse, et le risque d’une adresse erronée, sont déjà fixés.",
      },
    },
    "pick-pack-label": {
      heading: "Milton Keynes, 21 h 15. La commande arrive à l’entrepôt",
      body: [
        "La commande arrive dans le {{term:wms:WMS}} de Northline. Elle est regroupée avec des centaines d’autres à destination de la même région, puis transmise à un préparateur sous forme d’itinéraire dans les rayonnages : allée, travée, étagère, bac.",
        "Les baskets sont prélevées, scannées, mises en carton et pesées. Une étiquette s’imprime avec un code-barres qui contient le code postal de destination, le niveau de service et un numéro de suivi unique. Ce code-barres est l’identité du colis pour le reste de son parcours. Chaque machine et chaque chauffeur le liront.",
        "Le lendemain à 18 h, des milliers de colis étiquetés attendent sur des palettes et dans des cages au quai de chargement, triés grossièrement par transporteur et par service. La camionnette d’enlèvement de Kestrel est attendue.",
      ],
      question: {
        prompt: "À quoi sert réellement le code-barres de l’étiquette ?",
        options: [
          "Il indique au client quand le colis arrivera",
          "Il contient la destination et le service, pour que chaque point de scan puisse acheminer le colis sans décision humaine",
          "Il prouve que le commerçant a été payé",
          "Il enregistre le poids du colis",
        ],
        explanation:
          "Le code-barres est le mode d’emploi du colis. Les trieurs, les scanners et les chauffeurs le lisent ; dans un hub, personne ne lit l’adresse à l’œil nu.",
      },
    },
    "into-the-network": {
      heading: "Enlèvement et injection",
      body: [
        "À 18 h 10, une camionnette d’enlèvement Kestrel quitte Northline avec 640 colis et se rend au dépôt Kestrel de Milton Keynes. C’est le {{term:first-mile:premier kilomètre}}.",
        "Au dépôt, chaque colis passe par l’{{term:induction:injection}} : il est scanné, puis passe dans un portique de mesure et de pesée. Si le commerçant a déclaré 1,2 kg et que la balance affiche 2,6 kg, Kestrel requalifie le tarif du colis et facture la différence. Les colis aux étiquettes illisibles sont envoyés vers un poste de traitement des anomalies.",
        "Le colis est ensuite trié par zone de code postal de destination et par service. Les colis à livrer le lendemain dans le nord partent ce soir en cages vers le hub national. Tout ce qui est destiné à la zone locale reste sur place.",
      ],
      question: {
        prompt: "Pourquoi le dépôt pèse-t-il et mesure-t-il un colis que le commerçant a déjà pesé ?",
        options: [
          "Pour vérifier que le commerçant n’a pas menti et facturer correctement selon la taille",
          "Pour décider dans quelle camionnette il part",
          "Parce que la loi l’exige",
          "Pour imprimer une seconde étiquette",
        ],
        explanation:
          "Les transporteurs facturent au poids et au volume. L’injection est le moment où le réseau compare le colis déclaré au colis réel.",
      },
    },
    "the-trunk": {
      heading: "23 h 40. Sur la M1, dans la nuit",
      body: [
        "Un semi-remorque quitte le dépôt de Milton Keynes avec environ 4 000 colis, la plupart destinés au nord de l’Angleterre et à l’Écosse. C’est l’un des dizaines de trajets de {{term:linehaul:transport de ligne}} que Kestrel effectue chaque nuit. Le transport de ligne est la partie la moins chère du parcours par colis, car le coût d’un camion et d’un chauffeur est réparti sur des milliers d’articles.",
        "Il se dirige vers le hub national de Kestrel près de Rugby, à environ 90 kilomètres. Presque tous les transporteurs nationaux ont leur hub dans les Midlands pour la même raison : la région se trouve à moins de quatre heures de route d’environ 90 % de la population britannique.",
        "Tout est une question de timing. Le hub fonctionne selon un planning de vagues. Un camion qui arrive avec 40 minutes de retard peut manquer la vague de tri de sa région, et alors chaque colis à bord manque la livraison du lendemain.",
      ],
      question: {
        prompt: "Pourquoi le milieu du parcours est-il la partie la moins chère par colis ?",
        options: [
          "Le carburant est moins cher la nuit",
          "Un seul véhicule et un seul chauffeur servent des milliers de colis à la fois",
          "Les autoroutes sont gratuites",
          "Les colis sont plus légers après le tri",
        ],
        explanation:
          "Le transport de ligne regroupe. Le dernier kilomètre fait l’inverse : un chauffeur, une camionnette, et chaque arrêt est une adresse différente.",
      },
    },
    "the-hub": {
      heading: "1 h 10. Douze mille colis par heure",
      body: [
        "Dans le hub, les colis sont déversés sur des convoyeurs et des caméras lisent chaque code-barres sur six faces. Chaque colis est placé sur un trieur à {{term:tilt-tray:plateaux basculants}}, une boucle de petits plateaux qui avance au pas, puis il est déposé dans la goulotte de son dépôt de destination. Les baskets d’Amira tombent dans la goulotte marquée S, pour Sheffield.",
        "Un hub comme celui-ci traite des centaines de milliers de colis par nuit avec quelques centaines de personnes. Presque personne ne touche un colis entre le point de déversement et la cage de départ.",
        "À 3 h 30, la cage pour Sheffield est scellée et chargée dans un second camion en route vers le nord.",
      ],
      question: {
        prompt: "Au hub, qui décide dans quelle goulotte va le colis d’Amira ?",
        options: [
          "Un superviseur qui lit l’adresse",
          "Le chauffeur du camion qui arrive",
          "Une caméra qui lit le code-barres, et une table d’acheminement",
          "Le commerçant, au moment d’imprimer l’étiquette",
        ],
        explanation:
          "L’étiquette code la destination ; la table d’acheminement du hub associe les zones de code postal aux goulottes. Aucune décision humaine n’intervient pour un colis sans anomalie.",
      },
    },
    "the-last-mile": {
      heading: "6 h 45. Dépôt de Sheffield. La partie coûteuse commence",
      body: [
        "La navette arrive au dépôt Kestrel de Sheffield. Les colis sont scannés à l’arrivée, triés par {{term:route:tournée}} de livraison et {{term:sequencing:séquencés}} pour que chaque camionnette soit chargée dans l’ordre inverse : le dernier arrêt au fond, le premier près de la porte. Un chauffeur a généralement entre 120 et 180 arrêts.",
        "C’est le {{term:last-mile:dernier kilomètre}}, et c’est là que part l’argent. Selon le réseau, il représente entre 40 et 55 % du coût total d’acheminement d’un colis, car l’efficacité du camion a disparu : un chauffeur, une camionnette, une adresse à la fois, avec la circulation, le stationnement, les escaliers et les personnes absentes.",
        "À 14 h 52, la camionnette arrive dans la rue d’Amira. Elle est absente. Le chauffeur laisse le colis à un voisin, photographie le pas de porte et la remise, et l’application envoie un message à Amira. Livraison réussie au premier passage. En cas d’échec, le colis aurait coûté à Kestrel environ 13 £ de plus, et c’est l’image de Northline qui en aurait souffert aux yeux d’Amira, pas celle de Kestrel.",
      ],
      question: {
        prompt: "Quelle part approximative du coût total d’un colis représente le dernier kilomètre ?",
        options: ["5 à 10 %", "15 à 25 %", "40 à 55 %", "80 à 90 %"],
        explanation:
          "Les estimations vont d’environ 41 à 53 %. Toutes les améliorations qui en valent la peine dans cet OMOship se trouvent ici.",
      },
    },
    "what-you-will-fix": {
      heading: "Vous connaissez maintenant le réseau. Voici le problème",
      body: [
        "Le dépôt Kestrel de Sheffield n’atteint pas son niveau de service pour la livraison le lendemain. Il devrait livrer à l’heure 97 % des colis du lendemain. Le mois dernier, il en a livré 91,4 %. Le responsable du dépôt pense que c’est un problème de chauffeurs. Le directeur régional pense que c’est un problème de tournées. Personne n’a vraiment analysé les données.",
        "Vous recevrez une semaine de données opérationnelles du dépôt et un brief de l’équipe des opérations. Vous trouverez où passe le temps, puis vous concevrez et recommanderez une solution.",
        "Tout ce que vous venez de parcourir, c’est la carte. À partir de maintenant, vous travaillez sur un seul carré de celle-ci.",
      ],
    },
  },

  closingStats: [
    { value: "4,2 Md", label: "colis par an" },
    { value: "~4,7 M", label: "camionnettes immatriculées en Grande-Bretagne" },
    { value: "78 %", label: "des destinataires satisfaits des sociétés de livraison" },
    { value: "40 à 55 %", label: "du coût dans le dernier kilomètre" },
  ],

  copy: {
    pageTitle: "Comment fonctionne le réseau de livraison britannique",
    railLabel: "Sections de l’introduction",
    stageLabel:
      "Carte animée du Royaume-Uni qui suit un colis depuis une commande passée à Sheffield, vers le sud jusqu’à un entrepôt de Milton Keynes, puis à travers des dépôts, une navette de nuit et le hub national, jusqu’à une porte de Sheffield.",
    questionLabel: "Question {n}",
    optionLetters: ["A", "B", "C", "D"],
    flashcardsLabel: "Termes de cette section",
    flashcardHint: "Sélectionnez une carte pour la retourner",
    startButton: "Commencer la tâche suivante",
    startDisabled: "Répondez aux questions restantes pour continuer",
    remainingTemplate: "questions restantes : {count}",
    correctLabel: "Correct.",
    incorrectLabel: "Pas tout à fait.",
  },

  stage: {
    events: [
      { title: "Commande passée", body: "Northline Outfitters, 1 article, livraison le lendemain" },
      { title: "Commande reçue", body: "Centre de distribution de Milton Keynes" },
      { title: "Préparé et emballé", body: "Étiquette imprimée, 1,2 kg déclarés" },
      { title: "Enlevé", body: "640 colis, dépôt Kestrel de MK" },
      { title: "Tarif requalifié", body: "La balance affiche 2,6 kg, facturé 2,6 kg" },
      { title: "Navette partie", body: "De MK au hub national, 4 000 colis" },
      { title: "Trié", body: "Goulotte S, cage pour Sheffield scellée" },
      { title: "En cours de livraison", body: "Tournée R5, arrêt 41 sur 142" },
      { title: "Livré", body: "Laissé à un voisin, photo prise" },
    ],
    stats: [
      { value: "4 000", label: "colis dans la navette de nuit" },
      { value: "2,6 kg", label: "facturés, 1,2 kg déclarés" },
      { value: "12 000 / h", label: "triés au hub national" },
      { value: "142", label: "arrêts sur la tournée R5" },
    ],
  },
};

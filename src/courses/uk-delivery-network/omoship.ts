/* The Last Mile OMOship: its copy in every site language, its stages in order
   and where its pages are. Everything a page shows about the course is read
   from here, never hard-coded in JSX. Registered in courses/index.ts. */

import type { Translations } from "../../a11y/i18n";
import type { ComponentType } from "react";
import { Omoship, type CoursePages, type TileArtProps } from "../core/Omoship";
import { BuildStage, InterludeStage, IntroStage, OverviewStage, TaskStage, WelcomeStage, type StageCopy } from "../core/Stage";
import type { OmoshipCopy, OmoshipStatus } from "../types";
import TileMap from "./tile/TileMap.jsx";

const en: OmoshipCopy = {
  sector: "Logistics",
  eyebrow: "OMOship",
  title: "The Last Mile: Inside the UK Delivery Network",
  strapline: "Real operational problems. Your work, graded.",
  partner: { name: "Partner employer to be confirmed", anonymised: true },
  stats: [
    { label: "Commitment", value: "5 to 7 hours" },
    { label: "Format", value: "Remote, part-time compatible" },
    { label: "Outcome", value: "A project on your CV that employers actually value" },
  ],
  description: [
    "Every day the UK moves tens of millions of parcels through a network most people never see: sortation hubs, line-haul trunking, regional depots, and the final drive to the doorstep. The last mile is the most expensive and least predictable part of that journey, and it is where the best operators earn their margin.",
    "In this OMOship you will access the experience of work remotely inside a delivery network. You will follow one parcel through the real UK network, learn how a van finds its way through a city, then take a brief from the operations team at Kestrel Parcels: replace their hand-made delivery plan with an algorithm that decides which van takes which parcel, the roads between stops, and what to do when a road closes or an order arrives late.",
    "Your submissions are graded by OMO against the partner’s own criteria. Strong performers are shortlisted to the partner’s early careers team.",
  ],
  weeksHeading: "What you will do",
  weeks: [
    {
      label: "Part 1",
      title: "Learn the network",
      tasks: [
        "Follow a parcel from an order in Sheffield through a fulfilment centre, two depots, the night trunk and the national hub to the doorstep, answering a question at each stage",
        "Watch five pathfinding algorithms search a city map, explain each one step by step, and sort their strengths and weaknesses",
      ],
    },
    {
      label: "Part 2",
      title: "Build the planner",
      tasks: [
        "Take a brief from Kestrel Parcels, a delivery company whose vans are planned by hand: parcels delivered late, two vans on the same street an hour apart, drivers finding out about a closed bridge when they reach it",
        "Get a working code project from us on GitHub. It recreates a day of deliveries across a city, with the planning part left for you to write: which van takes which parcel, in what order, by which roads, and what to do when a road closes or an order arrives late",
        "Run your plan against realistic days, including the bad ones, and watch your score: parcels delivered on time first, then kilometres driven",
        "Submit a link to your finished GitHub repository and a Google Drive link to a two-minute video of you talking through what you built",
      ],
    },
  ],
  enrol: {
    buttonLabel: "Enrol on this OMOship",
    waitlistLabel: "Cohort full. Join the waitlist",
    continueLabel: "Continue",
    errorMessage: "Something went wrong and your enrolment was not saved. Check your connection and try again.",
  },
  sidebar: { title: "The Last Mile", subtitle: "Inside the UK Delivery Network" },
};

const copy: Translations<OmoshipCopy> = {
  en,
  fr: {
    sector: "Logistique",
    eyebrow: "OMOship",
    title: "The Last Mile : au cœur du réseau de livraison britannique",
    strapline: "De vrais problèmes opérationnels. Votre travail, évalué.",
    partner: { name: "Employeur partenaire à confirmer", anonymised: true },
    stats: [
      { label: "Engagement", value: "5 à 7 heures" },
      { label: "Format", value: "À distance, compatible avec un temps partiel" },
      { label: "Résultat", value: "Un projet sur votre CV que les employeurs apprécient vraiment" },
    ],
    description: [
      "Chaque jour, le Royaume-Uni achemine des dizaines de millions de colis à travers un réseau que la plupart des gens ne voient jamais : centres de tri, transport longue distance, dépôts régionaux et dernier trajet jusqu’à la porte. Le dernier kilomètre est la partie la plus coûteuse et la moins prévisible de ce parcours, et c’est là que les meilleurs opérateurs font leur marge.",
      "Dans cet OMOship, vous vivrez l’expérience du travail à distance au sein d’un réseau de livraison. Vous suivrez un colis à travers le véritable réseau britannique, découvrirez comment une camionnette trouve son chemin dans une ville, puis recevrez un cahier des charges de l’équipe des opérations de Kestrel Parcels : remplacer leur plan de livraison fait à la main par un algorithme qui décide quelle camionnette prend quel colis, quelles routes relient les arrêts et que faire lorsqu’une route est fermée ou qu’une commande arrive en retard.",
      "Vos rendus sont évalués par OMO selon les propres critères du partenaire. Les meilleurs profils sont présélectionnés pour l’équipe débuts de carrière du partenaire.",
    ],
    weeksHeading: "Ce que vous allez faire",
    weeks: [
      {
        label: "Partie 1",
        title: "Découvrir le réseau",
        tasks: [
          "Suivre un colis depuis une commande passée à Sheffield, en passant par un centre de distribution, deux dépôts, le transport de nuit et le hub national, jusqu’à la porte du client, en répondant à une question à chaque étape",
          "Observer cinq algorithmes de recherche de chemin explorer le plan d’une ville, expliquer chacun étape par étape, puis classer leurs forces et leurs faiblesses",
        ],
      },
      {
        label: "Partie 2",
        title: "Construire le planificateur",
        tasks: [
          "Recevoir un cahier des charges de Kestrel Parcels, une entreprise de livraison dont les tournées sont planifiées à la main : colis livrés en retard, deux camionnettes dans la même rue à une heure d’intervalle, chauffeurs qui découvrent un pont fermé en arrivant devant",
          "Recevoir de notre part un projet de code fonctionnel sur GitHub. Il reproduit une journée de livraisons dans une ville et vous laisse écrire la partie planification : quelle camionnette prend quel colis, dans quel ordre, par quelles routes, et que faire lorsqu’une route est fermée ou qu’une commande arrive en retard",
          "Tester votre plan sur des journées réalistes, y compris les plus difficiles, et suivre votre score : d’abord les colis livrés à l’heure, ensuite les kilomètres parcourus",
          "Envoyer le lien de votre dépôt GitHub terminé et un lien Google Drive vers une vidéo de deux minutes où vous présentez ce que vous avez construit",
        ],
      },
    ],
    enrol: {
      buttonLabel: "S’inscrire à cet OMOship",
      waitlistLabel: "Promotion complète. Rejoindre la liste d’attente",
      continueLabel: "Continuer",
      errorMessage: "Un problème est survenu et votre inscription n’a pas été enregistrée. Vérifiez votre connexion et réessayez.",
    },
    sidebar: { title: "The Last Mile", subtitle: "Au cœur du réseau de livraison britannique" },
  },
  de: {
    sector: "Logistik",
    eyebrow: "OMOship",
    title: "The Last Mile: Einblick in das britische Liefernetz",
    strapline: "Echte betriebliche Probleme. Ihre Arbeit, bewertet.",
    partner: { name: "Partnerunternehmen wird noch bekannt gegeben", anonymised: true },
    stats: [
      { label: "Zeitaufwand", value: "5 bis 7 Stunden" },
      { label: "Format", value: "Remote, auch neben Studium oder Job machbar" },
      { label: "Ergebnis", value: "Ein Projekt im Lebenslauf, das Arbeitgeber wirklich schätzen" },
    ],
    description: [
      "Jeden Tag bewegt Großbritannien zig Millionen Pakete durch ein Netz, das die meisten Menschen nie sehen: Sortierzentren, Hauptlauftransporte, regionale Depots und die letzte Fahrt bis zur Haustür. Die letzte Meile ist der teuerste und am wenigsten planbare Teil dieser Reise, und genau dort verdienen die besten Betreiber ihre Marge.",
      "In diesem OMOship erleben Sie die Arbeit in einem Liefernetz aus der Ferne. Sie verfolgen ein Paket durch das echte britische Netz, lernen, wie ein Lieferwagen seinen Weg durch eine Stadt findet, und erhalten dann einen Auftrag vom Betriebsteam von Kestrel Parcels: ihren von Hand erstellten Lieferplan durch einen Algorithmus zu ersetzen, der entscheidet, welcher Wagen welches Paket übernimmt, welche Straßen zwischen den Stopps gefahren werden und was zu tun ist, wenn eine Straße gesperrt wird oder eine Bestellung spät eingeht.",
      "Ihre Abgaben werden von OMO nach den eigenen Kriterien des Partners bewertet. Besonders starke Teilnehmende kommen in die engere Auswahl für das Early-Careers-Team des Partners.",
    ],
    weeksHeading: "Das erwartet Sie",
    weeks: [
      {
        label: "Teil 1",
        title: "Das Netz kennenlernen",
        tasks: [
          "Ein Paket von einer Bestellung in Sheffield über ein Fulfillment-Center, zwei Depots, den Nachttransport und den nationalen Hub bis zur Haustür verfolgen und an jeder Station eine Frage beantworten",
          "Fünf Wegfindungsalgorithmen bei der Suche auf einem Stadtplan beobachten, jeden Schritt für Schritt erklären und ihre Stärken und Schwächen einordnen",
        ],
      },
      {
        label: "Teil 2",
        title: "Den Planer bauen",
        tasks: [
          "Einen Auftrag von Kestrel Parcels übernehmen, einem Lieferunternehmen, dessen Touren von Hand geplant werden: verspätete Pakete, zwei Wagen im Abstand von einer Stunde in derselben Straße, Fahrer, die erst vor Ort von einer gesperrten Brücke erfahren",
          "Von uns ein lauffähiges Codeprojekt auf GitHub erhalten. Es bildet einen Liefertag in einer Stadt nach, und den Planungsteil schreiben Sie selbst: welcher Wagen welches Paket übernimmt, in welcher Reihenfolge, über welche Straßen und was zu tun ist, wenn eine Straße gesperrt wird oder eine Bestellung spät eingeht",
          "Ihren Plan an realistischen Tagen testen, auch an den schwierigen, und Ihre Punktzahl verfolgen: zuerst pünktlich zugestellte Pakete, dann gefahrene Kilometer",
          "Einen Link zu Ihrem fertigen GitHub-Repository und einen Google-Drive-Link zu einem zweiminütigen Video einreichen, in dem Sie erklären, was Sie gebaut haben",
        ],
      },
    ],
    enrol: {
      buttonLabel: "Für dieses OMOship anmelden",
      waitlistLabel: "Kohorte voll. Auf die Warteliste setzen",
      continueLabel: "Weiter",
      errorMessage: "Etwas ist schiefgelaufen und Ihre Anmeldung wurde nicht gespeichert. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.",
    },
    sidebar: { title: "The Last Mile", subtitle: "Einblick in das britische Liefernetz" },
  },
  ar: {
    sector: "الخدمات اللوجستية",
    eyebrow: "OMOship",
    title: "The Last Mile: داخل شبكة التوصيل في المملكة المتحدة",
    strapline: "مشكلات تشغيلية حقيقية. عملك يُقيَّم.",
    partner: { name: "سيتم تأكيد جهة العمل الشريكة لاحقًا", anonymised: true },
    stats: [
      { label: "الالتزام", value: "من 5 إلى 7 ساعات" },
      { label: "الصيغة", value: "عن بُعد، ويناسب الدوام الجزئي" },
      { label: "النتيجة", value: "مشروع في سيرتك الذاتية يقدّره أصحاب العمل فعلًا" },
    ],
    description: [
      "تنقل المملكة المتحدة كل يوم عشرات الملايين من الطرود عبر شبكة لا يراها معظم الناس: مراكز الفرز، والنقل بين المدن، والمستودعات الإقليمية، ثم الرحلة الأخيرة حتى باب المنزل. الميل الأخير هو الجزء الأعلى تكلفة والأقل قابلية للتنبؤ في هذه الرحلة، وفيه يحقق أفضل المشغّلين أرباحهم.",
      "في هذا الـ OMOship ستعيش تجربة العمل عن بُعد داخل شبكة توصيل. ستتبع طردًا عبر شبكة المملكة المتحدة الحقيقية، وتتعلم كيف تجد شاحنة التوصيل طريقها داخل المدينة، ثم تتسلّم مهمة من فريق العمليات في Kestrel Parcels: استبدال خطة التوصيل التي يعدّونها يدويًا بخوارزمية تقرر أي شاحنة تأخذ أي طرد، والطرق بين نقاط التوقف، وما العمل عند إغلاق طريق أو وصول طلب متأخر.",
      "تُقيِّم OMO أعمالك المسلَّمة وفق معايير الشريك نفسه. ويُرشَّح أصحاب الأداء القوي لفريق بدايات المسار المهني لدى الشريك.",
    ],
    weeksHeading: "ما الذي ستقوم به",
    weeks: [
      {
        label: "الجزء 1",
        title: "تعرّف على الشبكة",
        tasks: [
          "تتبّع طردًا من طلب في Sheffield مرورًا بمركز تجهيز الطلبات ومستودعين والنقل الليلي والمركز الوطني حتى باب المنزل، مع الإجابة عن سؤال في كل مرحلة",
          "شاهد خمس خوارزميات لإيجاد المسار وهي تبحث في خريطة مدينة، واشرح كل واحدة خطوة بخطوة، ثم صنّف نقاط قوتها وضعفها",
        ],
      },
      {
        label: "الجزء 2",
        title: "ابنِ أداة التخطيط",
        tasks: [
          "تسلّم مهمة من Kestrel Parcels، وهي شركة توصيل تُخطَّط رحلات شاحناتها يدويًا: طرود تصل متأخرة، وشاحنتان في الشارع نفسه بفارق ساعة، وسائقون لا يعلمون بإغلاق جسر إلا عند وصولهم إليه",
          "احصل منّا على مشروع برمجي جاهز للعمل على GitHub. يحاكي يومًا من التوصيل في مدينة، ويترك لك كتابة جزء التخطيط: أي شاحنة تأخذ أي طرد، وبأي ترتيب، وعبر أي طرق، وما العمل عند إغلاق طريق أو وصول طلب متأخر",
          "شغّل خطتك على أيام واقعية، بما فيها الأيام الصعبة، وتابع نتيجتك: أولًا الطرود المسلَّمة في موعدها، ثم الكيلومترات المقطوعة",
          "أرسل رابط مستودع GitHub المكتمل ورابط Google Drive لفيديو مدته دقيقتان تشرح فيه ما بنيته",
        ],
      },
    ],
    enrol: {
      buttonLabel: "سجّل في هذا الـ OMOship",
      waitlistLabel: "اكتمل العدد. انضم إلى قائمة الانتظار",
      continueLabel: "متابعة",
      errorMessage: "حدث خطأ ولم يُحفظ تسجيلك. تحقق من اتصالك وحاول مرة أخرى.",
    },
    sidebar: { title: "The Last Mile", subtitle: "داخل شبكة التوصيل في المملكة المتحدة" },
  },
  "zh-Hans": {
    sector: "物流",
    eyebrow: "OMOship",
    title: "The Last Mile：走进英国配送网络",
    strapline: "真实的运营问题。你的作品，正式评分。",
    partner: { name: "合作雇主待确认", anonymised: true },
    stats: [
      { label: "投入时间", value: "5 至 7 小时" },
      { label: "形式", value: "远程，可兼顾兼职" },
      { label: "收获", value: "一个真正受雇主认可的简历项目" },
    ],
    description: [
      "英国每天有数千万件包裹在一个大多数人从未见过的网络中流转：分拣中心、干线运输、区域配送站，以及送到家门口的最后一程。最后一公里是整段旅程中成本最高、最难预测的部分，也是优秀运营方赚取利润的地方。",
      "在这个 OMOship 中，你将远程获得在配送网络中工作的体验。你将跟随一件包裹走过真实的英国配送网络，了解一辆货车如何在城市中找到路线，然后接手 Kestrel Parcels 运营团队的任务：用一个算法取代他们手工制定的配送计划，由算法决定哪辆车配送哪件包裹、站点之间走哪些道路，以及遇到道路封闭或订单延迟时该怎么办。",
      "你提交的作品由 OMO 按照合作方自己的标准评分。表现出色者将被推荐给合作方的早期职业团队。",
    ],
    weeksHeading: "你将完成的内容",
    weeks: [
      {
        label: "第 1 部分",
        title: "了解配送网络",
        tasks: [
          "跟随一件包裹，从 Sheffield 的一笔订单出发，经过履约中心、两个配送站、夜间干线和全国枢纽，最终送到家门口，并在每个环节回答一个问题",
          "观看五种寻路算法在城市地图上搜索，逐步讲解每一种算法，并归纳它们的优点和缺点",
        ],
      },
      {
        label: "第 2 部分",
        title: "构建调度程序",
        tasks: [
          "接手 Kestrel Parcels 的任务。这家配送公司的车辆仍靠人工排班：包裹送达延误，两辆货车相隔一小时出现在同一条街，司机开到桥边才发现桥已封闭",
          "从我们这里获取一个可运行的 GitHub 代码项目。它模拟一座城市一整天的配送，调度部分留给你来编写：哪辆车送哪件包裹、按什么顺序、走哪些道路，以及遇到道路封闭或订单延迟时如何应对",
          "在贴近真实的日子里运行你的方案，包括情况糟糕的日子，并查看你的得分：首先看准时送达的包裹，其次看行驶的公里数",
          "提交你完成的 GitHub 仓库链接，以及一个 Google Drive 链接，内含一段两分钟的视频，讲解你构建的内容",
        ],
      },
    ],
    enrol: {
      buttonLabel: "报名参加这个 OMOship",
      waitlistLabel: "名额已满。加入候补名单",
      continueLabel: "继续",
      errorMessage: "出现问题，你的报名未能保存。请检查网络连接后重试。",
    },
    sidebar: { title: "The Last Mile", subtitle: "走进英国配送网络" },
  },
};

/* ---- How the sections sidebar names this course's own stages ---- */

const introCopy: Translations<StageCopy> = {
  en: { label: "The delivery network", hint: "The guided tour of a delivery day" },
  fr: { label: "Le réseau de livraison", hint: "La visite guidée d’une journée de livraison" },
  de: { label: "Das Liefernetz", hint: "Die geführte Tour durch einen Liefertag" },
  ar: { label: "شبكة التوصيل", hint: "جولة إرشادية في يوم توصيل" },
  "zh-Hans": { label: "配送网络", hint: "配送一日的导览" },
};

const pathfindingCopy: Translations<StageCopy> = {
  en: { label: "Task: pathfinding", hint: "Watch, explain and sort the algorithms" },
  fr: { label: "Tâche : recherche de chemin", hint: "Observer, expliquer et classer les algorithmes" },
  de: { label: "Aufgabe: Wegfindung", hint: "Algorithmen beobachten, erklären und einordnen" },
  ar: { label: "مهمة: إيجاد المسار", hint: "شاهد الخوارزميات واشرحها وصنّفها" },
  "zh-Hans": { label: "任务：寻路", hint: "观看、讲解并归类各种算法" },
};

const buildCopy: Translations<StageCopy> = {
  en: { label: "Build: the project", hint: "The brief, the starter and your submission" },
  fr: { label: "Construire : le projet", hint: "Le cahier des charges, le projet de départ et votre rendu" },
  de: { label: "Bauen: das Projekt", hint: "Der Auftrag, das Startprojekt und Ihre Abgabe" },
  ar: { label: "البناء: المشروع", hint: "المهمة والمشروع الأولي وتسليمك" },
  "zh-Hans": { label: "构建：项目", hint: "任务说明、起步项目和你的提交" },
};

export class LastMileOmoship extends Omoship {
  readonly slug = "uk-delivery-network";
  readonly capacity = 20;
  readonly status: OmoshipStatus = "open";
  readonly feedbackDays = 5;
  readonly tools = [
    { name: "Git", icon: "git" },
    { name: "GitHub", icon: "github" },
    { name: "Node.js", icon: "node" },
    { name: "TypeScript", icon: "typescript" },
  ];

  /* The task ids and addresses are stored against every student already on the course
     and in links they may have kept, so they stay as they are. */
  readonly stages = [
    new OverviewStage(),
    new WelcomeStage(),
    /* Seven questions on the parcel's journey through the network */
    new IntroStage({ copy: introCopy, questionCount: 7 }),
    new TaskStage({ id: "pathfinding", segment: "week-1/pathfinding", taskId: "week-1-pathfinding", copy: pathfindingCopy }),
    new InterludeStage({ segment: "week-1/interlude" }),
    new BuildStage({ segment: "week-1/build", taskId: "week-1-build", copy: buildCopy }),
  ];

  /* The UK delivery map, cropped to the Midlands and the North */
  readonly TileArt = TileMap as ComponentType<TileArtProps>;

  protected readonly translations = copy;

  protected importPages(): Promise<{ default: CoursePages }> {
    return import("./pages");
  }
}

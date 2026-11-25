/* Copy for the CV preview on the course overview: two ready-to-paste entries
   for the finished project, one written for software roles and one for data
   roles, in each site language. Bracketed parts are for the student to fill in. */

import type { Translations } from "../../../a11y/i18n";

export interface CvTemplate {
  id: "software" | "data";
  tab: string;
  heading: string;
  subheading: string;
  bullets: ReadonlyArray<string>;
}

export interface CvCopy {
  trigger: string;
  title: string;
  lead: string;
  copy: string;
  copied: string;
  close: string;
  tablist: string;
  templates: ReadonlyArray<CvTemplate>;
}

export const cvCopy: Translations<CvCopy> = {
  en: {
    trigger: "See this on your CV",
    title: "How this looks on your CV",
    lead: "Two versions of the finished project, written the way a CV entry reads. Pick the one closer to the roles you want, copy it, and swap the bracketed parts for your own. Keep only the bullets that are true of what you built.",
    copy: "Copy this entry",
    copied: "Copied",
    close: "Close",
    tablist: "CV versions",
    templates: [
      {
        id: "software",
        tab: "Software engineering",
        heading: "Delivery Route Planner, OMOship with One Million Opportunities",
        subheading: "Brief set by Kestrel Parcels · [Month Year] · github.com/[your-username]/omo-last-mile-starter",
        bullets: [
          "Built a delivery planning algorithm in TypeScript for a simulated city with four depots and a fleet of vans: assigning parcels to vans under depot stock and van capacity constraints, sequencing stops, and routing between them on a road network with live traffic costs",
          "Implemented graph search over the city network (Dijkstra and A*) and a replanning step that reacts to road closures and late orders during the day",
          "Optimised against a published scoring formula (on-time deliveries, kilometres driven, undelivered parcels, rule violations) and iterated the planner across five test scenarios from a quiet day to a stress day",
          "Shipped as a public GitHub repository with a passing test suite and a README on the approach, and presented the work in a two-minute recorded walkthrough",
        ],
      },
      {
        id: "data",
        tab: "Data and analytics",
        heading: "Last-Mile Delivery Optimisation, OMOship with One Million Opportunities",
        subheading: "Brief set by Kestrel Parcels · [Month Year] · github.com/[your-username]/omo-last-mile-starter",
        bullets: [
          "Modelled a day of last-mile deliveries across four depots as a combined assignment and routing problem, with constraints on depot stock and van capacity and an objective weighted towards on-time delivery",
          "Compared five shortest-path algorithms (breadth-first, Dijkstra, greedy best-first, A*, weighted A*) on nodes explored, path cost and runtime, and chose the heuristic search for the planner",
          "Evaluated the planner across five scenarios including road closures and late orders, tracking on-time rate, kilometres per parcel and undelivered parcels against the baseline plan",
          "Documented method and results in a public GitHub repository and a two-minute recorded summary",
        ],
      },
    ],
  },
  fr: {
    trigger: "Voir le rendu sur votre CV",
    title: "Comment cela apparaît sur votre CV",
    lead: "Deux versions du projet terminé, rédigées comme une ligne de CV. Choisissez celle qui correspond le mieux aux postes qui vous intéressent, copiez-la et remplacez les parties entre crochets par vos propres informations. Ne gardez que les points qui décrivent vraiment ce que vous avez construit.",
    copy: "Copier cette entrée",
    copied: "Copié",
    close: "Fermer",
    tablist: "Versions du CV",
    templates: [
      {
        id: "software",
        tab: "Génie logiciel",
        heading: "Planificateur de tournées de livraison, OMOship avec One Million Opportunities",
        subheading: "Cahier des charges de Kestrel Parcels · [Mois Année] · github.com/[votre-identifiant]/omo-last-mile-starter",
        bullets: [
          "Conception en TypeScript d’un algorithme de planification des livraisons pour une ville modélisée avec quatre dépôts et une flotte de camionnettes : affectation des colis aux camionnettes selon les stocks des dépôts et la capacité des véhicules, ordonnancement des arrêts et calcul des itinéraires sur un réseau routier avec des coûts de trafic en temps réel",
          "Mise en œuvre d’une recherche dans le graphe du réseau urbain (Dijkstra et A*) et d’une étape de replanification qui réagit aux fermetures de routes et aux commandes tardives en cours de journée",
          "Optimisation selon une formule de score publiée (livraisons à l’heure, kilomètres parcourus, colis non livrés, infractions aux règles) et amélioration itérative du planificateur sur cinq scénarios de test, d’une journée calme à une journée sous tension",
          "Livraison sous forme de dépôt GitHub public avec une suite de tests validée et un README expliquant l’approche, et présentation du travail dans une vidéo commentée de deux minutes",
        ],
      },
      {
        id: "data",
        tab: "Données et analyse",
        heading: "Optimisation de la livraison du dernier kilomètre, OMOship avec One Million Opportunities",
        subheading: "Cahier des charges de Kestrel Parcels · [Mois Année] · github.com/[votre-identifiant]/omo-last-mile-starter",
        bullets: [
          "Modélisation d’une journée de livraisons du dernier kilomètre sur quatre dépôts comme un problème combiné d’affectation et de routage, avec des contraintes de stock et de capacité des véhicules et un objectif pondéré en faveur des livraisons à l’heure",
          "Comparaison de cinq algorithmes de plus court chemin (parcours en largeur, Dijkstra, meilleur d’abord glouton, A*, A* pondéré) selon les nœuds explorés, le coût du chemin et le temps d’exécution, et choix de la recherche heuristique pour le planificateur",
          "Évaluation du planificateur sur cinq scénarios incluant des fermetures de routes et des commandes tardives, en suivant le taux de livraison à l’heure, les kilomètres par colis et les colis non livrés par rapport au plan de référence",
          "Documentation de la méthode et des résultats dans un dépôt GitHub public et dans une synthèse vidéo de deux minutes",
        ],
      },
    ],
  },
  de: {
    trigger: "So sieht es im Lebenslauf aus",
    title: "So erscheint das Projekt in Ihrem Lebenslauf",
    lead: "Zwei Fassungen des fertigen Projekts, formuliert wie ein Eintrag im Lebenslauf. Wählen Sie die Fassung, die besser zu den Stellen passt, die Sie anstreben, kopieren Sie sie und ersetzen Sie die Teile in eckigen Klammern durch Ihre eigenen Angaben. Behalten Sie nur die Punkte, die auf das zutreffen, was Sie gebaut haben.",
    copy: "Diesen Eintrag kopieren",
    copied: "Kopiert",
    close: "Schließen",
    tablist: "Fassungen für den Lebenslauf",
    templates: [
      {
        id: "software",
        tab: "Softwareentwicklung",
        heading: "Tourenplaner für Zustellungen, OMOship mit One Million Opportunities",
        subheading: "Auftrag von Kestrel Parcels · [Monat Jahr] · github.com/[ihr-benutzername]/omo-last-mile-starter",
        bullets: [
          "Entwicklung eines Algorithmus zur Lieferplanung in TypeScript für eine modellierte Stadt mit vier Depots und einer Lieferwagenflotte: Zuordnung von Paketen zu Fahrzeugen unter Berücksichtigung von Depotbestand und Ladekapazität, Reihenfolge der Stopps und Routenplanung in einem Straßennetz mit aktuellen Verkehrskosten",
          "Umsetzung der Graphsuche im Stadtnetz (Dijkstra und A*) sowie eines Neuplanungsschritts, der im Tagesverlauf auf Straßensperrungen und späte Bestellungen reagiert",
          "Optimierung anhand einer veröffentlichten Bewertungsformel (pünktliche Zustellungen, gefahrene Kilometer, nicht zugestellte Pakete, Regelverstöße) und schrittweise Verbesserung des Planers in fünf Testszenarien, von einem ruhigen Tag bis zu einem Spitzentag",
          "Veröffentlichung als öffentliches GitHub-Repository mit erfolgreicher Testsuite und einer README zum Vorgehen sowie Vorstellung der Arbeit in einem zweiminütigen aufgezeichneten Rundgang",
        ],
      },
      {
        id: "data",
        tab: "Daten und Analyse",
        heading: "Optimierung der Zustellung auf der letzten Meile, OMOship mit One Million Opportunities",
        subheading: "Auftrag von Kestrel Parcels · [Monat Jahr] · github.com/[ihr-benutzername]/omo-last-mile-starter",
        bullets: [
          "Modellierung eines Zustelltags auf der letzten Meile über vier Depots als kombiniertes Zuordnungs- und Routingproblem, mit Nebenbedingungen zu Depotbestand und Ladekapazität und einer Zielfunktion mit Schwerpunkt auf pünktlicher Zustellung",
          "Vergleich von fünf Kürzeste-Wege-Algorithmen (Breitensuche, Dijkstra, gierige Bestensuche, A*, gewichtetes A*) nach untersuchten Knoten, Pfadkosten und Laufzeit sowie Auswahl der heuristischen Suche für den Planer",
          "Bewertung des Planers in fünf Szenarien mit Straßensperrungen und späten Bestellungen, gemessen an Pünktlichkeitsquote, Kilometern pro Paket und nicht zugestellten Paketen im Vergleich zum Ausgangsplan",
          "Dokumentation von Methode und Ergebnissen in einem öffentlichen GitHub-Repository und einer zweiminütigen aufgezeichneten Zusammenfassung",
        ],
      },
    ],
  },
  ar: {
    trigger: "شاهد كيف يبدو في سيرتك الذاتية",
    title: "كيف يظهر هذا في سيرتك الذاتية",
    lead: "نسختان من المشروع المكتمل، مكتوبتان بأسلوب بنود السيرة الذاتية. اختر النسخة الأقرب إلى الوظائف التي تريدها، وانسخها، واستبدل الأجزاء بين القوسين المعقوفين بمعلوماتك. احتفظ فقط بالنقاط التي تصف ما بنيته فعلًا.",
    copy: "انسخ هذا البند",
    copied: "تم النسخ",
    close: "إغلاق",
    tablist: "نسخ السيرة الذاتية",
    templates: [
      {
        id: "software",
        tab: "هندسة البرمجيات",
        heading: "مخطِّط مسارات التوصيل، OMOship مع One Million Opportunities",
        subheading: "مهمة من Kestrel Parcels · [الشهر السنة] · github.com/[اسم-المستخدم]/omo-last-mile-starter",
        bullets: [
          "بناء خوارزمية لتخطيط التوصيل بلغة TypeScript لمدينة نموذجية فيها أربعة مستودعات وأسطول من الشاحنات: توزيع الطرود على الشاحنات وفق مخزون المستودعات وسعة الشاحنات، وترتيب نقاط التوقف، وتحديد المسارات بينها على شبكة طرق بتكاليف مرور لحظية",
          "تنفيذ البحث في مخطط شبكة المدينة (Dijkstra و A*) وخطوة لإعادة التخطيط تستجيب لإغلاق الطرق والطلبات المتأخرة خلال اليوم",
          "التحسين وفق معادلة تقييم منشورة (التوصيل في الموعد، والكيلومترات المقطوعة، والطرود غير المسلَّمة، ومخالفة القواعد) وتطوير المخطِّط تدريجيًا عبر خمسة سيناريوهات اختبار من يوم هادئ إلى يوم مزدحم",
          "نشر العمل في مستودع GitHub عام مع مجموعة اختبارات ناجحة وملف README يشرح المنهجية، وعرضه في فيديو مسجَّل مدته دقيقتان",
        ],
      },
      {
        id: "data",
        tab: "البيانات والتحليلات",
        heading: "تحسين توصيل الميل الأخير، OMOship مع One Million Opportunities",
        subheading: "مهمة من Kestrel Parcels · [الشهر السنة] · github.com/[اسم-المستخدم]/omo-last-mile-starter",
        bullets: [
          "نمذجة يوم من توصيل الميل الأخير عبر أربعة مستودعات كمسألة مركّبة من التوزيع وتحديد المسارات، مع قيود على مخزون المستودعات وسعة الشاحنات وهدف يُعطي الأولوية للتوصيل في الموعد",
          "مقارنة خمس خوارزميات لأقصر مسار (البحث بالعرض أولًا، وDijkstra، والبحث الجشع بالأفضل أولًا، وA*، وA* الموزون) من حيث العُقد المستكشَفة وتكلفة المسار وزمن التشغيل، واختيار البحث الاستدلالي للمخطِّط",
          "تقييم المخطِّط عبر خمسة سيناريوهات تشمل إغلاق الطرق والطلبات المتأخرة، مع تتبّع نسبة التوصيل في الموعد والكيلومترات لكل طرد والطرود غير المسلَّمة مقارنة بالخطة الأساسية",
          "توثيق المنهجية والنتائج في مستودع GitHub عام وملخص مسجَّل مدته دقيقتان",
        ],
      },
    ],
  },
  "zh-Hans": {
    trigger: "看看写进简历的样子",
    title: "这段经历在简历上的呈现",
    lead: "以下是已完成项目的两个版本，按简历条目的写法撰写。选择更贴近你目标职位的版本，复制后把方括号中的内容换成你自己的信息。只保留与你实际完成内容相符的要点。",
    copy: "复制此条目",
    copied: "已复制",
    close: "关闭",
    tablist: "简历版本",
    templates: [
      {
        id: "software",
        tab: "软件工程",
        heading: "配送路线规划器，与 One Million Opportunities 合作的 OMOship",
        subheading: "任务由 Kestrel Parcels 提出 · [年 月] · github.com/[你的用户名]/omo-last-mile-starter",
        bullets: [
          "使用 TypeScript 为一座设有四个配送站和一支货车车队的模拟城市构建配送规划算法：在配送站库存和车辆容量的约束下把包裹分配给货车，安排停靠顺序，并在带有实时交通成本的道路网络上规划路线",
          "在城市路网上实现图搜索（Dijkstra 和 A*），并加入重新规划步骤，以应对当天的道路封闭和延迟订单",
          "依据公开的评分公式（准时送达、行驶公里数、未送达包裹、违规次数）进行优化，并在从平稳日到高压日的五个测试场景中迭代改进规划器",
          "以公开的 GitHub 仓库形式交付，附带全部通过的测试和说明思路的 README，并录制了两分钟的讲解视频展示成果",
        ],
      },
      {
        id: "data",
        tab: "数据与分析",
        heading: "最后一公里配送优化，与 One Million Opportunities 合作的 OMOship",
        subheading: "任务由 Kestrel Parcels 提出 · [年 月] · github.com/[你的用户名]/omo-last-mile-starter",
        bullets: [
          "将四个配送站一天的最后一公里配送建模为分配与路径规划的组合问题，考虑配送站库存和车辆容量约束，并以准时送达为主要优化目标",
          "从探索节点数、路径成本和运行时间三方面比较五种最短路径算法（广度优先、Dijkstra、贪心最佳优先、A*、加权 A*），并为规划器选用启发式搜索",
          "在包含道路封闭和延迟订单的五个场景中评估规划器，对照基准方案跟踪准时率、每件包裹公里数和未送达包裹数",
          "在公开的 GitHub 仓库和一段两分钟的录制总结中记录方法与结果",
        ],
      },
    ],
  },
};

/* The entry as plain text, for the clipboard */
export function cvPlainText(t: CvTemplate): string {
  return [t.heading, t.subheading, ...t.bullets.map((b) => `• ${b}`)].join("\n");
}

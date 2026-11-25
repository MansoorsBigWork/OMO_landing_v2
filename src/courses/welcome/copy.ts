/* Copy for the welcome slideshow, shared across all OMOships, in each site
   language. Per-OMOship values (title, sector, tools) are read from the
   OMOship's own data file and resolved into {{omoship.title}} style
   placeholders at render. */

import type { Translations } from "../../a11y/i18n";

export type WelcomeVisual = "timeline" | "repo" | "companies" | "tools" | "assessment";
export type WelcomeSlideId = "welcome" | "github-project" | "real-problems" | "industry-tools" | "how-it-works";

export interface WelcomeSlide {
  id: WelcomeSlideId;
  eyebrow: string;
  title: string;
  body: string;
  visual: WelcomeVisual;
}

/* The slides in order, with their visual; the words are in welcomeCopy */
export const slideOrder: ReadonlyArray<{ id: WelcomeSlideId; visual: WelcomeVisual }> = [
  { id: "welcome", visual: "timeline" },
  { id: "github-project", visual: "repo" },
  { id: "real-problems", visual: "companies" },
  { id: "industry-tools", visual: "tools" },
  { id: "how-it-works", visual: "assessment" },
];

/* Slide 3. Names may only be listed once confirmed for this context;
   none are confirmed, so the list is empty and the slide shows no
   company row. */
export const companies: string[] = [];

/* The example repository on slide 2: a name and file list, the same in every language */
export const repoExample = {
  name: "last-mile-depot-analysis",
  commits: 34,
  files: ["README.md", "analysis/", "recommendation.md"],
};

export interface WelcomeCopy {
  slides: Record<WelcomeSlideId, { eyebrow: string; title: string; body: string }>;
  timelineLabel: string;
  companiesKicker: string;
  repo: {
    commitsLabel: string;
    checks: string;
    /* {name} and {count} are filled in */
    description: string;
  };
  assessment: {
    cards: ReadonlyArray<{ title: string; body: string }>;
    note: string;
  };
  ui: {
    skip: string;
    next: string;
    start: string;
    dotLabel: string;
    liveRegion: string;
    slideLabel: string;
    carouselLabel: string;
  };
}

export const welcomeCopy: Translations<WelcomeCopy> = {
  en: {
    slides: {
      welcome: {
        eyebrow: "You’re enrolled",
        title: "Welcome to {{omoship.title}}",
        body: "You’ll work on a real problem, build something you can show, and get honest feedback on it. Here’s what you’ll walk away with.",
      },
      "github-project": {
        eyebrow: "What you’ll get",
        title: "A finished project on your GitHub",
        body: "Not a certificate. A repository with real commits, a README, and a recommendation you can defend in an interview. Employers can read the code, not just the badge.",
      },
      "real-problems": {
        eyebrow: "What you’ll get",
        title: "Built on problems companies actually have",
        body: "Every OMOship starts from conversations with the teams who live with these problems. This one comes from how delivery networks lose time and money in the last mile.",
      },
      "industry-tools": {
        eyebrow: "What you’ll learn",
        title: "Tools you’ll use on the job",
        body: "You’ll work the way teams work: version control, a shared repository, and the same runtime and libraries used in production. No toy sandbox.",
      },
      "how-it-works": {
        eyebrow: "Before you start",
        title: "Two things get assessed",
        body: "You’ll build the project, then record a short video explaining what you built and why. Both are scored against criteria set by the partner’s own managers. Strong work gets shortlisted.",
      },
    },
    timelineLabel: "A two week timeline, day one highlighted",
    companiesKicker: "Shaped by conversations with teams at",
    repo: {
      commitsLabel: "commits",
      checks: "All checks passed",
      description: "A repository named {name} with {count} commits and its key files",
    },
    assessment: {
      cards: [
        { title: "Project", body: "Scored on meeting the requirements and design decisions" },
        { title: "Video", body: "Scored on how clearly and succinctly you explain the technical detail" },
      ],
      note: "No one is rejected from taking part. Not everyone passes.",
    },
    ui: {
      skip: "Skip",
      next: "Next",
      start: "Start the course",
      dotLabel: "Go to slide {n}: {title}",
      liveRegion: "Slide {n} of {total}: {title}",
      slideLabel: "{n} of {total}",
      carouselLabel: "What you’ll get out of this OMOship",
    },
  },
  fr: {
    slides: {
      welcome: {
        eyebrow: "Votre inscription est confirmée",
        title: "Bienvenue dans {{omoship.title}}",
        body: "Vous allez travailler sur un vrai problème, construire quelque chose que vous pourrez montrer et recevoir un retour honnête. Voici ce que vous en retirerez.",
      },
      "github-project": {
        eyebrow: "Ce que vous obtiendrez",
        title: "Un projet terminé sur votre GitHub",
        body: "Pas un certificat. Un dépôt avec de vrais commits, un README et une recommandation que vous saurez défendre en entretien. Les employeurs peuvent lire le code, pas seulement un badge.",
      },
      "real-problems": {
        eyebrow: "Ce que vous obtiendrez",
        title: "Fondé sur des problèmes que les entreprises rencontrent vraiment",
        body: "Chaque OMOship naît d’échanges avec les équipes qui vivent ces problèmes au quotidien. Celui-ci part de la façon dont les réseaux de livraison perdent du temps et de l’argent sur le dernier kilomètre.",
      },
      "industry-tools": {
        eyebrow: "Ce que vous apprendrez",
        title: "Les outils que vous utiliserez en poste",
        body: "Vous travaillerez comme travaillent les équipes : gestion de versions, dépôt partagé, et les mêmes environnements d’exécution et bibliothèques qu’en production. Pas de bac à sable pour faire semblant.",
      },
      "how-it-works": {
        eyebrow: "Avant de commencer",
        title: "Deux éléments sont évalués",
        body: "Vous construirez le projet, puis enregistrerez une courte vidéo expliquant ce que vous avez construit et pourquoi. Les deux sont notés selon des critères définis par les responsables du partenaire. Les meilleurs travaux sont présélectionnés.",
      },
    },
    timelineLabel: "Un calendrier de deux semaines, avec le premier jour mis en évidence",
    companiesKicker: "Conçu à partir d’échanges avec les équipes de",
    repo: {
      commitsLabel: "commits",
      checks: "Toutes les vérifications ont réussi",
      description: "Un dépôt nommé {name} avec {count} commits et ses fichiers principaux",
    },
    assessment: {
      cards: [
        { title: "Projet", body: "Noté sur le respect des exigences et les choix de conception" },
        { title: "Vidéo", body: "Notée sur la clarté et la concision avec lesquelles vous expliquez les détails techniques" },
      ],
      note: "Personne n’est refusé à l’inscription. Tout le monde ne réussit pas.",
    },
    ui: {
      skip: "Passer",
      next: "Suivant",
      start: "Commencer le cours",
      dotLabel: "Aller à la diapositive {n} : {title}",
      liveRegion: "Diapositive {n} sur {total} : {title}",
      slideLabel: "{n} sur {total}",
      carouselLabel: "Ce que cet OMOship va vous apporter",
    },
  },
  de: {
    slides: {
      welcome: {
        eyebrow: "Sie sind angemeldet",
        title: "Willkommen bei {{omoship.title}}",
        body: "Sie arbeiten an einem echten Problem, bauen etwas, das Sie vorzeigen können, und erhalten ehrliches Feedback dazu. Das nehmen Sie mit.",
      },
      "github-project": {
        eyebrow: "Was Sie bekommen",
        title: "Ein fertiges Projekt auf Ihrem GitHub",
        body: "Kein Zertifikat. Ein Repository mit echten Commits, einer README und einer Empfehlung, die Sie im Vorstellungsgespräch vertreten können. Arbeitgeber können den Code lesen, nicht nur ein Abzeichen.",
      },
      "real-problems": {
        eyebrow: "Was Sie bekommen",
        title: "Aufgebaut auf Problemen, die Unternehmen wirklich haben",
        body: "Jedes OMOship entsteht aus Gesprächen mit den Teams, die täglich mit diesen Problemen zu tun haben. Dieses geht darauf zurück, wie Liefernetze auf der letzten Meile Zeit und Geld verlieren.",
      },
      "industry-tools": {
        eyebrow: "Was Sie lernen",
        title: "Werkzeuge, die Sie im Job nutzen",
        body: "Sie arbeiten so, wie Teams arbeiten: mit Versionskontrolle, einem gemeinsamen Repository und denselben Laufzeitumgebungen und Bibliotheken wie im Produktivbetrieb. Keine Spielwiese.",
      },
      "how-it-works": {
        eyebrow: "Bevor Sie beginnen",
        title: "Zwei Dinge werden bewertet",
        body: "Sie bauen das Projekt und nehmen dann ein kurzes Video auf, in dem Sie erklären, was Sie gebaut haben und warum. Beides wird nach Kriterien bewertet, die die Führungskräfte des Partners festgelegt haben. Starke Arbeiten kommen in die engere Auswahl.",
      },
    },
    timelineLabel: "Ein Zeitplan über zwei Wochen, der erste Tag hervorgehoben",
    companiesKicker: "Entstanden aus Gesprächen mit Teams bei",
    repo: {
      commitsLabel: "Commits",
      checks: "Alle Prüfungen bestanden",
      description: "Ein Repository namens {name} mit {count} Commits und seinen wichtigsten Dateien",
    },
    assessment: {
      cards: [
        { title: "Projekt", body: "Bewertet nach Erfüllung der Anforderungen und den Designentscheidungen" },
        { title: "Video", body: "Bewertet danach, wie klar und knapp Sie die technischen Details erklären" },
      ],
      note: "Niemand wird von der Teilnahme ausgeschlossen. Nicht alle bestehen.",
    },
    ui: {
      skip: "Überspringen",
      next: "Weiter",
      start: "Kurs starten",
      dotLabel: "Zu Folie {n}: {title}",
      liveRegion: "Folie {n} von {total}: {title}",
      slideLabel: "{n} von {total}",
      carouselLabel: "Was Ihnen dieses OMOship bringt",
    },
  },
  ar: {
    slides: {
      welcome: {
        eyebrow: "لقد سجّلت",
        title: "مرحبًا بك في {{omoship.title}}",
        body: "ستعمل على مشكلة حقيقية، وتبني شيئًا يمكنك عرضه، وتحصل على ملاحظات صريحة عليه. إليك ما ستخرج به.",
      },
      "github-project": {
        eyebrow: "ما ستحصل عليه",
        title: "مشروع مكتمل على حسابك في GitHub",
        body: "ليست شهادة. بل مستودع فيه عمليات حفظ حقيقية وملف README وتوصية يمكنك الدفاع عنها في المقابلة. يستطيع أصحاب العمل قراءة الكود، لا مجرد شارة.",
      },
      "real-problems": {
        eyebrow: "ما ستحصل عليه",
        title: "مبني على مشكلات تواجهها الشركات فعلًا",
        body: "يبدأ كل OMOship من حوارات مع الفرق التي تعيش هذه المشكلات يوميًا. وهذا الـ OMOship ينطلق من الطريقة التي تخسر بها شبكات التوصيل الوقت والمال في الميل الأخير.",
      },
      "industry-tools": {
        eyebrow: "ما ستتعلمه",
        title: "أدوات ستستخدمها في العمل",
        body: "ستعمل كما تعمل الفرق: التحكم في الإصدارات، ومستودع مشترك، وبيئة التشغيل والمكتبات نفسها المستخدمة في الإنتاج. لا بيئة تجريبية للعب.",
      },
      "how-it-works": {
        eyebrow: "قبل أن تبدأ",
        title: "أمران يخضعان للتقييم",
        body: "ستبني المشروع، ثم تسجّل فيديو قصيرًا تشرح فيه ما بنيته ولماذا. ويُقيَّم الاثنان وفق معايير وضعها مديرو الشريك أنفسهم. ويُرشَّح العمل القوي للقائمة المختصرة.",
      },
    },
    timelineLabel: "جدول زمني لمدة أسبوعين مع تمييز اليوم الأول",
    companiesKicker: "صُمّم من خلال حوارات مع فرق في",
    repo: {
      commitsLabel: "عملية حفظ",
      checks: "نجحت جميع الفحوصات",
      description: "مستودع باسم {name} فيه {count} عملية حفظ وملفاته الرئيسية",
    },
    assessment: {
      cards: [
        { title: "المشروع", body: "يُقيَّم على تلبية المتطلبات وقرارات التصميم" },
        { title: "الفيديو", body: "يُقيَّم على مدى وضوح شرحك للتفاصيل التقنية وإيجازه" },
      ],
      note: "لا يُرفض أحد من المشاركة. لكن لا ينجح الجميع.",
    },
    ui: {
      skip: "تخطي",
      next: "التالي",
      start: "ابدأ الدورة",
      dotLabel: "انتقل إلى الشريحة {n}: {title}",
      liveRegion: "الشريحة {n} من {total}: {title}",
      slideLabel: "{n} من {total}",
      carouselLabel: "ما الذي ستحصل عليه من هذا الـ OMOship",
    },
  },
  "zh-Hans": {
    slides: {
      welcome: {
        eyebrow: "你已报名",
        title: "欢迎来到 {{omoship.title}}",
        body: "你将解决一个真实的问题，做出可以展示的成果，并获得坦诚的反馈。以下是你将收获的内容。",
      },
      "github-project": {
        eyebrow: "你将获得",
        title: "GitHub 上一个完整的项目",
        body: "不是一张证书，而是一个包含真实提交记录、README 和一份你能在面试中阐述的建议的仓库。雇主可以直接阅读代码，而不只是看一枚徽章。",
      },
      "real-problems": {
        eyebrow: "你将获得",
        title: "基于企业真实面临的问题",
        body: "每个 OMOship 都源自与亲历这些问题的团队的交流。这一个聚焦于配送网络如何在最后一公里损失时间和金钱。",
      },
      "industry-tools": {
        eyebrow: "你将学到",
        title: "工作中真正会用到的工具",
        body: "你将按照团队的方式工作：版本控制、共享仓库，以及与生产环境相同的运行时和库。没有玩具式的沙盒。",
      },
      "how-it-works": {
        eyebrow: "开始之前",
        title: "评估两项内容",
        body: "你将完成项目，然后录制一段短视频，讲解你做了什么以及为什么这样做。两者都按照合作方经理制定的标准评分。表现出色的作品将进入候选名单。",
      },
    },
    timelineLabel: "为期两周的时间线，第一天已高亮",
    companiesKicker: "源自与以下公司团队的交流",
    repo: {
      commitsLabel: "次提交",
      checks: "全部检查已通过",
      description: "名为 {name} 的仓库，包含 {count} 次提交及其主要文件",
    },
    assessment: {
      cards: [
        { title: "项目", body: "根据是否满足需求以及设计决策评分" },
        { title: "视频", body: "根据你讲解技术细节是否清晰简洁评分" },
      ],
      note: "每个人都可以参加。但不是每个人都能通过。",
    },
    ui: {
      skip: "跳过",
      next: "下一步",
      start: "开始课程",
      dotLabel: "前往第 {n} 张幻灯片：{title}",
      liveRegion: "第 {n} 张，共 {total} 张：{title}",
      slideLabel: "第 {n} 张，共 {total} 张",
      carouselLabel: "这个 OMOship 能带给你什么",
    },
  },
};

/* The slides in the given language's copy, in order */
export function slidesFor(copy: WelcomeCopy): ReadonlyArray<WelcomeSlide> {
  return slideOrder.map(({ id, visual }) => ({ id, visual, ...copy.slides[id] }));
}

export function resolvePlaceholders(text: string, omoship: { title: string; sector: string }): string {
  return text
    .replaceAll("{{omoship.title}}", omoship.title)
    .replaceAll("{{omoship.sector}}", omoship.sector);
}
